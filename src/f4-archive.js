/* F4-C: local, versioned IndexedDB archive. No network. The previous revision
 * remains durable on transaction failure. Synchronous staging is only a UI
 * bridge; flush() confirms a durable commit. */
(function(root){
  'use strict';
  const FORMAT='geremia.local.archive', VERSION=2, HEAD='!head', LIMIT=100_000_000;
  const encoder=new TextEncoder();
  const fail=(code,message)=>Object.assign(new Error(message||({
    corrupt:'L’archivio non è leggibile. Nessun dato è stato sovrascritto.',
    storage:'Il browser non permette di salvare in IndexedDB.',
    unavailable:'Il browser non permette a questo file di aprire IndexedDB.',
    quota:'Spazio locale esaurito. I dati precedenti sono intatti.',
    conflict:'L’archivio è cambiato in un’altra scheda. Riprova.',
    input:'Backup non valido. L’archivio precedente è intatto.'
  })[code]||code),{code});
  const translate=e=>e?.code&&typeof e.code==='string'?e:fail(e?.name==='QuotaExceededError'?'quota':'storage');
  function seal(x){
    if(x&&typeof x==='object'&&!Object.isFrozen(x)){
      for(const v of Object.values(x))seal(v);
      Object.freeze(x);
    }
    return x;
  }
  const bytes=s=>encoder.encode(s).length;
  // Detect accidental truncation or modification in storage. Not authentication.
  function fingerprint(s){
    let h=2166136261;
    for(let i=0;i<s.length;i++)h=Math.imul(h^s.charCodeAt(i),16777619);
    return h>>>0;
  }
  const pack=(id,data)=>{
    const text=JSON.stringify(data);
    return {id,data,size:bytes(text),check:fingerprint(text)};
  };
  function good(row){
    if(!row||typeof row.id!=='string')return false;
    const text=JSON.stringify(row.data);
    return typeof text==='string'&&row.size===bytes(text)&&row.check===fingerprint(text);
  }
  function same(a,b){
    return a===b || (Array.isArray(a)&&Array.isArray(b)&&a.length===b.length&&a.every((x,i)=>x===b[i]));
  }
  function layout(s,oldRows){
    const rows=new Map();
    function add(id,data,comparison=same){
      const prior=oldRows.get(id);
      rows.set(id,prior&&comparison(prior.data,data)?prior:pack(id,data));
    }
    const manifest=[];
    const chunks=(prefix,values,page)=>{
      for(let pos=0;pos<values.length;pos+=page)add(prefix+pos,values.slice(pos,pos+page));
    };
    for(const c of s.chats){
      const {messages,...meta}=c;
      manifest.push([c.id,messages.length]);
      add('c:'+c.id,meta,(a,b)=>Object.keys(a).length===Object.keys(b).length&&Object.keys(b).every(k=>a[k]===b[k]));
      chunks('m:'+c.id+':',messages,32);
    }
    chunks('e:',s.events,128);
    chunks('f:',s.facts,128);
    add('meta',{version:s.version,seq:s.seq,activeId:s.activeId,memoryEnabled:s.memoryEnabled,
      progress:s.progress, manifest, e:s.events.length, f:s.facts.length});
    return rows;
  }
  async function getRows(db){
    return new Promise((resolve,reject)=>{
      const tx=db.transaction('rows','readonly');
      const req=tx.objectStore('rows').getAll();
      tx.oncomplete=()=>resolve(req.result);
      tx.onabort=()=>reject(translate(tx.error||req.error));
    });
  }
  async function getHead(db){
    return new Promise((resolve,reject)=>{
      const tx=db.transaction('rows','readonly');
      const req=tx.objectStore('rows').get(HEAD);
      tx.oncomplete=()=>{
        if(req.result&&!good(req.result))reject(fail('corrupt'));
        else resolve(req.result?.data??0);
      };
      tx.onabort=()=>reject(translate(tx.error||req.error));
    });
  }
  function readRows(list,decode){
    if(!list.length)return {revision:0, state:seal(decode(null)),rows:new Map(),used:0};
    try {
      const byId=new Map(list.map(row=>[row.id,row]));
      let used=0;
      const take=id=>{
        const row=byId.get(id);
        if(!good(row))throw fail('corrupt');
        byId.delete(id);
        if(id!==HEAD)used+=row.size;
        return row.data;
      };
      const revision=take(HEAD);
      if(!Number.isSafeInteger(revision)||revision<1)throw fail('corrupt');
      const {manifest,e,f,...s}=take('meta');
      const values=(prefix,count,page)=>{
        if(!Number.isSafeInteger(count)||count<0||count>10_000_000)throw fail('corrupt');
        const result=[];
        for(let pos=0;pos<count;pos+=page){
          const chunk=take(prefix+pos);
          if(!Array.isArray(chunk)||chunk.length!==Math.min(page,count-pos))throw fail('corrupt');
          result.push(...chunk);
        }
        return result;
      };
      if(!Array.isArray(manifest))throw fail('corrupt');
      s.chats=manifest.map(([id,n])=>({...take('c:'+id),messages:values('m:'+id+':',n,32)}));
      s.events=values('e:',e,128);s.facts=values('f:',f,128);
      if(byId.size)throw fail('corrupt');
      // The decoder validates cross references and gives old v1 states their
      // baseline normalization. It must not clone data when passed an object.
      const state=seal(decode(s));
      // Reusing the disk rows also gives changes reference-based comparisons.
      const rows=new Map(list.filter(v=>v.id!==HEAD).map(v=>[v.id,v]));
      return {revision,state,rows,used};
    } catch (_) { throw fail('corrupt'); }
  }
  function connect(indexedDB,name){
    if(!indexedDB) return Promise.reject(fail('unavailable'));
    return new Promise((resolve,reject)=>{
      let abandoned=false;
      let req;
      try{req=indexedDB.open(name,1);}catch(e){reject(e?.name==='SecurityError'?fail('unavailable'):translate(e));return;}
      req.onupgradeneeded=()=>req.result.createObjectStore('rows',{keyPath:'id'});
      req.onerror=()=>reject(req.error?.name==='SecurityError'?fail('unavailable'):translate(req.error));
      req.onblocked=()=>{abandoned=true;reject(fail('storage','Archivio bloccato da un’altra scheda. Chiudila e riprova.'));};
      req.onsuccess=()=>{if(abandoned)req.result.close();else resolve(req.result);};
    });
  }
  function commit(db,revision,previous,rows){
    return new Promise((resolve,reject)=>{
      let tx;
      try{tx=db.transaction('rows','readwrite',{durability:'strict'});}
      catch(e){
        if(e instanceof TypeError)tx=db.transaction('rows','readwrite');
        else throw translate(e);
      }
      const st=tx.objectStore('rows');
      const gate=st.get(HEAD);
      let issue;
      tx.oncomplete=()=>resolve(revision+1);
      tx.onabort=()=>reject(issue||translate(tx.error||gate.error));
      gate.onsuccess=()=>{
        if(gate.result&&!good(gate.result)){issue=fail('corrupt');tx.abort();return;}
        if((gate.result?.data??0)!==revision){issue=fail('conflict');tx.abort();return;}
        for(const [id,v] of rows)if(v!==previous.get(id))st.put(v);
        for(const id of previous.keys())if(!rows.has(id))st.delete(id);
        st.put(pack(HEAD,revision+1));
      };
    });
  }
  async function open(options={}){
    const {key='geremia.f4.v1',decode,maxBytes=LIMIT}=options;
    if(typeof decode!=='function')throw fail('input');
    const local=options.localStorage??(()=>{try{return root.localStorage;}catch(_){return null;}})();
    const marker=key+'.idb-migrated';
    const idb=options.indexedDB??root.indexedDB;
    const readLegacy=()=>{try{return local?.getItem(key)??null;}catch(_){return null;}};
    const db=await connect(idb,key+'.archive');
    const get=async()=>readRows(await getRows(db),decode);
    let durable;
    try{
      durable=await get();
      if(!durable.revision){
        if((()=>{try{return local?.getItem(marker);}catch(_){return null;}})())throw fail('corrupt','L’archivio IndexedDB non è disponibile. Importa una copia su un profilo funzionante; non ho creato un archivio vuoto.');
        const legacy=readLegacy();
        if(legacy!==null){
          const source=seal(decode(legacy)), rows=layout(source,new Map());
          try{await commit(db,0,new Map(),rows);}
          catch(e){if(e.code!=='conflict')throw e;}
          durable=await get();
          if(durable.rows.size===rows.size&&[...rows].every(([id,v])=>{
            const saved=durable.rows.get(id);return saved?.size===v.size&&saved.check===v.check;
          })&&readLegacy()===legacy){
            try{local.setItem(marker,'1');local.removeItem(key);}catch(_){/* retain the fallback copy if cleanup fails */}
          }
        }
      }
      if(durable.revision)try{local?.setItem(marker,'1');}catch(_){}
    }catch(e){db.close();throw translate(e);}
    let staged=durable.state, pending=null, issue=null, runner=null, closed=false, estimate=null, dirty=false;
    const observers=new Set();
    function status(){
      const available=estimate?Math.max(0,estimate.quota-estimate.usage):null;
      return {ok:!issue,issue,backend:'IndexedDB',pending:dirty,bytes:durable.used,maxBytes,
        available,warn:durable.used>=maxBytes*.8 || (available!==null&&available<Math.max(1_000_000,estimate.quota*.1))};
    }
    function emit(type,error){
      const event={type,error,status:status()};
      for(const fn of observers)try{fn(event);}catch(_){}
    }
    async function estimateSpace(){
      try{
        const v=await root.navigator.storage.estimate();
        if(Number.isFinite(v?.quota)&&Number.isFinite(v?.usage)){estimate=v;emit('space');}
      }catch(_){}
    }
    function queue(payload){
      if(closed)throw fail('storage');
      staged=seal(payload);
      pending=staged;
      issue=null;dirty=true;
      if(!runner){
        runner=(async()=>{
          await Promise.resolve();
          try{
            while(pending){
              const state=pending;pending=null;
              const rows=layout(state,durable.rows);
              const used=[...rows.values()].reduce((acc,r)=>acc+r.size,0);
              if(used>maxBytes&&used>=durable.used)throw fail('quota');
              const revision=await commit(db,durable.revision,durable.rows,rows);
              durable={revision,state,rows,used};
            }
            dirty=false;runner=null;emit('committed');
            void estimateSpace();
          }catch(cause){
            const error=translate(cause);
            if(error.code==='conflict')try{durable=await get();}catch(_){}
            staged=durable.state;pending=null;issue=error.code;dirty=false;
            runner=null;emit('rollback',error);
            throw error;
          }
        })();
        // Background writes don't generate unhandled rejections; flush still
        // rejects from the underlying promise or the last issue.
        void runner.catch(()=>{});
      }
      emit('pending');
    }
    async function flush(){
      while(runner)await runner;
      if(issue)throw fail(issue);
    }
    async function latest(){
      // A quiet tab may lag behind another tab. Refresh only if the head
      // actually changed; do not rehydrate a large archive for usual exports.
      const sampled=durable;
      const head=await getHead(db);
      if(head===sampled.revision)return;
      if(head<sampled.revision)throw fail('corrupt');
      const verified=await get();
      if(durable===sampled&&!runner&&verified.revision>sampled.revision){
        durable=verified;staged=verified.state;emit('reloaded');
      }
    }
    const serialize=()=>backupString(durable.state);
    async function backup(){
      await flush();
      await latest();
      return serialize();
    }
    async function exportRecovery(){
      // If the last attempted write rolled back, export only the last
      // confirmed durable snapshot; never include pending/staged changes.
      try{await flush();}catch(_){}
      try{await latest();}catch(_){/* keep the last verified copy from this tab */}
      return serialize();
    }
    async function replace(text){
      if(typeof text!=='string'||text.length>maxBytes*1.1)throw fail('input');
      const state=parseBackup(text,decode,maxBytes);
      // A failure from an earlier, already rolled-back save must not prevent
      // importing a valid backup. A new error during import rejects the import.
      if(runner)await runner;
      queue(state);
      await flush();
    }
    db.onversionchange=()=>{
      db.close();closed=true;
      const error=fail('storage');
      issue=error.code;emit('rollback',error);
    };
    const api=Object.freeze({
      readState:()=>staged,
      writeState:queue,
      getItem:id=>id===key?JSON.stringify(staged):null,
      setItem(id,text){if(id!==key)throw fail('input');queue(decode(text));},
      removeItem(id){if(id!==key)throw fail('input');queue(decode(null));},
      replace,backup,exportRecovery,status,flush,
      subscribe(fn){observers.add(fn);return ()=>observers.delete(fn);},
      close(){closed=true;db.close();},
    });
    void estimateSpace();
    return api;
  }
  function backupString(state){
    const snapshot=JSON.stringify(state);
    const envelope=JSON.stringify({format:FORMAT,version:VERSION,check:fingerprint(snapshot)});
    return envelope.slice(0,-1)+',"snapshot":'+snapshot+'}';
  }
  function parseBackup(text,decode,maxBytes){
    try{
      if(typeof text!=='string'||text.length>maxBytes*1.1||bytes(text)>maxBytes+1_000_000)throw fail('input');
      const data=JSON.parse(text);
      if(data?.format!==undefined&&(data.format!==FORMAT||![1,VERSION].includes(data.version)))throw fail('input');
      const snapshot=data?.format===FORMAT?data.snapshot:data;
      if(!snapshot||typeof snapshot!=='object'||Array.isArray(snapshot))throw fail('input');
      if(data.format===FORMAT&&data.version===VERSION&&data.check!==fingerprint(JSON.stringify(snapshot)))throw fail('input');
      return decode(snapshot);
    }catch(_){throw fail('input');}
  }
  // An opaque local attachment can be allowed to run JS but denied disk
  // storage. Do not copy/migrate any previous archive into volatile storage.
  function temporary({decode,maxBytes=5_000_000}={}){
    let state=seal(decode(null)),used=0;
    const observers=new Set();
    function status(){return {ok:true,issue:null,backend:'Solo per questa apertura',pending:false,bytes:used,maxBytes,warn:used>maxBytes*.8,volatile:true};}
    function writeState(next){
      const size=bytes(JSON.stringify(next));
      if(size>maxBytes&&size>=used)throw fail('quota');
      state=seal(next);used=size;
      for(const observer of observers)try{observer({type:'committed',status:status()});}catch(_){}
    }
    const backup=async()=>backupString(state);
    return Object.freeze({readState:()=>state,writeState,status,backup,exportRecovery:backup,flush:async()=>{},
      replace:async text=>writeState(parseBackup(text,decode,maxBytes)),
      subscribe(fn){observers.add(fn);return ()=>observers.delete(fn);}});
  }

  /* F4-D — the index contains only small derived metadata. Chat texts remain
   * in the existing fixed-size pages. Only requested pages reach JS on open. */
  const PAGE=32;
  const messageKey=(id,pos)=>'m:'+id+':'+pos;
  const normalized=s=>String(s??'').normalize('NFD').replace(/\p{M}/gu,'').toLowerCase().replace(/[’']/g,"'").replace(/\s+/g,' ').trim();
  function tokensOf(q){
    const hits=new Set();
    for(let i=0;i<q.length-2;i++){
      const n=(q.charCodeAt(i)*1619 ^ q.charCodeAt(i+1)*41011 ^ q.charCodeAt(i+2)*67003) & 511;
      hits.add(n);
      if(hits.size===512)break;
    }
    return hits;
  }
  function nextRole(m){
    if(m.role==='user')return m.synthetic?'s':'u';
    if(m.role!=='assistant'||m.synthetic||m.conversationalReply===false)return '-';
    if(m.conversationalReply===true)return 'm';
    return ['message','program','ghost',undefined].includes(m.kind)?'a':'-';
  }
  function describe(row){
    const d={n:row.data.length,b:row.size,h:row.check,g:Array(16).fill(0),roles:'',users:[],src:[]};
    for(const m of row.data){
      d.roles+=nextRole(m);
      if(m.role==='user')d.users.push([m.at,m.remembered===true?1:0]);
      if(m.sourceChatId&&!d.src.includes(m.sourceChatId))d.src.push(m.sourceChatId);
      for(const token of tokensOf(normalized(m.text)))d.g[token>>>5]|=(1<<(token&31));
    }
    return d;
  }
  function archivedMeta(s,manifest,dir){return {version:s.version,seq:s.seq,activeId:s.activeId,memoryEnabled:s.memoryEnabled,
    progress:s.progress,manifest,e:s.events.length,f:s.facts.length,_f4dDirectory:dir};}
  function projectedMeta(m){const {messages,_olderUsers,_offset,_messageCount,...c}=m;return c;}
  const ask=request=>new Promise((resolve,reject)=>{
    request.onsuccess=()=>resolve(request.result);request.onerror=()=>reject(translate(request.error));
  });
  const changing=(db,mode)=>{try{return db.transaction('rows',mode,mode==='readwrite'?{durability:'strict'}:undefined);}
    catch(e){if(e instanceof TypeError)return db.transaction('rows',mode);throw e;}};
  async function atomic(db,mode,fn){
    const tx=changing(db,mode),st=tx.objectStore('rows');
    const done=new Promise((resolve,reject)=>{
      tx.oncomplete=resolve;tx.onabort=()=>reject(translate(tx.error)); 
    });
    void done.catch(()=>{});
    try{const value=await fn(st);await done;return value;}
    catch(e){try{tx.abort();}catch(_){}try{await done;}catch(_){}throw e;}
  }
  async function demand(st,id){
    const row=await ask(st.get(id));if(!good(row))throw fail('corrupt');return row;
  }
  async function readRevision(st){
    const row=await ask(st.get(HEAD));
    if(row&&(!good(row)||!Number.isSafeInteger(row.data)||row.data<=0))throw fail('corrupt');
    return row?.data??0;
  }
  function segments(manifest){
    const keys=[];
    if(!Array.isArray(manifest))throw fail('corrupt');
    for(const entry of manifest){
      if(!Array.isArray(entry)||!/^c[0-9]+$/.test(entry[0])||!Number.isSafeInteger(entry[1])||entry[1]<0||entry[1]>10_000_000)throw fail('corrupt');
      keys.push(entry);
    }
    return keys;
  }
  async function throughCursor(st,predicate){
    await new Promise((resolve,reject)=>{
      const req=st.openCursor();
      req.onerror=()=>reject(translate(req.error));
      req.onsuccess=()=>{
        const c=req.result;
        if(!c){resolve();return;}
        try{predicate(c.value);c.continue();}catch(e){reject(e);}
      };
    });
  }
  async function initializeDirectory(db,local,key,marker,decode){
    await atomic(db,'readwrite',async st=>{
      const rev=await readRevision(st);
      if(!rev){
        let old,known;
        try{known=local?.getItem(marker);old=local?.getItem(key);}catch(_){}
        if(known)throw fail('corrupt');
        if(old==null)return;
        const s=decode(old),rows=layout(s,new Map()),descriptors={};
        for(const [id,row] of rows){
          if(id.startsWith('m:'))descriptors[id]=describe(row);
          else if(id!=='meta')st.put(row);
        }
        st.put(pack('meta',archivedMeta(s,rows.get('meta').data.manifest,descriptors)));
        st.put(pack(HEAD,1));
        return;
      }
      const meta=(await demand(st,'meta')).data;
      if(meta._f4dDirectory)return;
      const expected=new Map();
      for(const [id,n] of segments(meta.manifest))for(let i=0;i<n;i+=PAGE)expected.set(messageKey(id,i),Math.min(PAGE,n-i));
      const d={};
      await throughCursor(st,row=>{
        if(!row.id.startsWith('m:'))return;
        if(!good(row)||!Array.isArray(row.data)||row.data.length!==expected.get(row.id))throw fail('corrupt');
        d[row.id]=describe(row);expected.delete(row.id);
      });
      if(expected.size)throw fail('corrupt');
      st.put(pack('meta',{...meta,_f4dDirectory:d}));
      st.put(pack(HEAD,rev+1));
    });
  }
  function directoryMatch(row,d){
    if(!d||d.n!==row.data.length||d.b!==row.size||d.h!==row.check)throw fail('corrupt');
    return row.data;
  }
  // Old user timestamps preserve absence counters and the diary without
  // retaining any older personal text in the process.
  function abovePrefix(dir,id,end){
    const a=[];
    for(let i=0;i<end;i+=PAGE)for(const item of dir[messageKey(id,i)]?.users??[])a.push(item);
    return a;
  }
  async function loadView(db,decode){
    return atomic(db,'readonly',async st=>{
      const revision=await readRevision(st);
      if(!revision)return {revision,view:seal(decode(null)),used:0,dir:{},counts:{}};
      const metaRow=await demand(st,'meta');
      const {_f4dDirectory:dir,manifest,e,f,...s}=metaRow.data;
      if(!dir||typeof dir!=='object')throw fail('corrupt');
      let used=metaRow.size;
      const lists=segments(manifest), counts={};
      const getAllSmall=async(prefix,count,size)=>{
        if(!Number.isSafeInteger(count)||count<0||count>10_000_000)throw fail('corrupt');
        const a=[];
        for(let i=0;i<count;i+=size){
          const row=await demand(st,prefix+i);used+=row.size;
          if(!Array.isArray(row.data)||row.data.length!==Math.min(size,count-i))throw fail('corrupt');
          a.push(...row.data);
        }
        return a;
      };
      s.chats=[];
      for(const [id,n] of lists){
        const row=await demand(st,'c:'+id); used+=row.size;
        const offset=s.activeId===id?Math.max(0,Math.floor((n-120)/PAGE)*PAGE):n;
        const messages=[];
        for(let i=0;i<n;i+=PAGE){
          const key=messageKey(id,i),desc=dir[key];
          if(desc?.n!==Math.min(PAGE,n-i)||typeof desc.roles!=='string'||desc.roles.length!==desc.n||!Array.isArray(desc.users))throw fail('corrupt');
          used+=desc.b;
          if(i>=offset)messages.push(...directoryMatch(await demand(st,key),desc));
        }
        counts[id]=n;
        s.chats.push({...row.data,messages,_offset:offset,_messageCount:n,_olderUsers:abovePrefix(dir,id,offset)});
      }
      s.events=await getAllSmall('e:',e,128);s.facts=await getAllSmall('f:',f,128);
      // Chat body and summaries have their own integrity checks; validate the
      // visible state without replaying v1 historical repairs on partial rows.
      const validate=root.GeremF4Storage?.validate;
      if(validate&&!validate(s))throw fail('corrupt');
      return {revision,view:seal(s),used,dir,counts};
    });
  }
  function chooseTransformation(ops,src){
    let out=src;
    for(const op of ops){
      if(op.type==='deleteChat'&&out.sourceChatId===op.id)return null;
      if((op.type==='clearMemory'||op.type==='deleteUse'&&op.day===civilDay(out.at))&&out.remembered!==undefined){
        const {remembered,...remaining}=out;out=remaining;
      }
    }
    return out;
  }
  function civilDay(at){
    const d=new Date(at);return d.getFullYear()+'/'+(d.getMonth()+1)+'/'+d.getDate();
  }
  async function writeView(db,base,s,ops,maxBytes,{replacement=false}={}){
    return atomic(db,'readwrite',async st=>{
      const revision=await readRevision(st);
      if(revision!==base.revision)throw fail('conflict');
      const dir=replacement?{}:{...base.dir}, kept=new Set(s.chats.map(c=>c.id)), manifest=[];
      let old=base.revision?(await demand(st,'meta')).data:null;
      const oldChats=Object.keys(base.counts);
      for(const id of oldChats)if(replacement||!kept.has(id)){
        st.delete('c:'+id);
        for(let i=0;i<base.counts[id];i+=PAGE){const k=messageKey(id,i);st.delete(k);delete dir[k];}
      }
      let used=0;
      for(const c of s.chats){
        const oldChat=!replacement&&base.view.chats.find(x=>x.id===c.id);
        const oldCount=replacement?0:base.counts[c.id]??0;
        const offset=replacement?0:c._offset??0;
        if(offset>oldCount)throw fail('corrupt');
        const relevant=ops.filter(op=>op.type!=='deleteUse'||op.id===c.id);
        let rewrite=false;
        for(let i=0;i<offset;i+=PAGE){
          const d=dir[messageKey(c.id,i)];if(!d)throw fail('corrupt');
          if(relevant.some(o=>o.type==='deleteChat'&&d.src.includes(o.id)||
              (o.type==='clearMemory'||o.type==='deleteUse')&&d.users.some(([at,f])=>f&&(!o.day||civilDay(at)===o.day))))rewrite=true;
        }
        const unchanged=!replacement&&!rewrite&&oldChat?.messages===c.messages&&offset+(c.messages?.length??0)===oldCount;
        const meta=pack('c:'+c.id,projectedMeta(c));used+=meta.size;
        const prefixSave=Math.floor(offset/PAGE)*PAGE;
        let n=oldCount;
        if(!unchanged){
          // The optimistic draft shares the unchanged message objects
          // of the prior window. Skip complete matching pages instead of
          // rehashing megabytes from the beginning of that window per send.
          let skip=0;
          if(!rewrite&&!replacement&&oldChat?._offset===offset&&offset%PAGE===0){
            const max=Math.min(oldChat.messages.length,c.messages.length);
            while(skip+PAGE<=max){
              let equal=true;
              for(let j=skip;j<skip+PAGE;j++)if(oldChat.messages[j]!==c.messages[j]){equal=false;break;}
              if(!equal)break;
              skip+=PAGE;
            }
          }
          let pos=rewrite?0:prefixSave+skip, buffer=[];
          const push=m=>{
            if(m)buffer.push(m);
            if(buffer.length===PAGE){
              const key=messageKey(c.id,pos), row=pack(key,buffer);
              if(!dir[key]||dir[key].b!==row.size||dir[key].h!==row.check){dir[key]=describe(row);st.put(row);}
              pos+=PAGE;buffer=[];
            }
          };
          const start=rewrite?0:prefixSave+skip;
          for(let i=start;i<offset;i+=PAGE){
            const key=messageKey(c.id,i),before=directoryMatch(await demand(st,key),base.dir[key]);
            for(const row of before.slice(0,Math.min(PAGE,offset-i)))push(chooseTransformation(relevant,row));
          }
          for(let j=skip;j<(c.messages?.length??0);j++)push(c.messages[j]);
          if(buffer.length){
            const key=messageKey(c.id,pos),row=pack(key,buffer);
            if(!dir[key]||dir[key].b!==row.size||dir[key].h!==row.check){dir[key]=describe(row);st.put(row);}
          }
          n=pos+buffer.length;
          for(let i=Math.ceil(n/PAGE)*PAGE;i<oldCount;i+=PAGE){const key=messageKey(c.id,i);st.delete(key);delete dir[key];}
        }
        // Tiny metadata writes are affordable even as the chat payload grows.
        if(!oldChat||JSON.stringify(projectedMeta(oldChat))!==JSON.stringify(meta.data))st.put(meta);
        manifest.push([c.id,n]);
        for(let i=0;i<n;i+=PAGE)used+=dir[messageKey(c.id,i)].b;
      }
      const small=(values,prefix,count,previous)=>{
        for(let i=0;i<values.length;i+=128){
          const chunk=values.slice(i,i+128), row=pack(prefix+i,chunk);used+=row.size;
          if(replacement||!same(previous.slice(i,i+128),chunk))st.put(row);
        }
        for(let i=Math.ceil(values.length/128)*128;i<count;i+=128)st.delete(prefix+i);
      };
      small(s.events,'e:',old?.e??0,base.view.events);
      small(s.facts,'f:',old?.f??0,base.view.facts);
      const meta=pack('meta',archivedMeta(s,manifest,dir));used+=meta.size;
      if(used>maxBytes&&used>=base.used)throw fail('quota');
      st.put(meta); st.put(pack(HEAD,revision+1));
      return {revision:revision+1,dir,counts:Object.fromEntries(manifest),used};
    });
  }
  async function repairNamesOnDisk(db,base,maxBytes){
    const storage=root.GeremF4Storage, person=root.GeremiaPersonal;
    if(!base.revision||!person?.callAdjunct||typeof storage?.repairLegacyCallbackNames!=='function')return base;
    const suspicious=base.view.facts.filter(f=>f.kind==='name'&&person.callAdjunct.test(person.norm(f.value)));
    if(!suspicious.length)return base;
    const badId=new Set(suspicious.map(f=>f.id));
    const patch=await atomic(db,'readonly',async st=>{
      if(await readRevision(st)!==base.revision)throw fail('conflict');
      const chats=[];
      for(const field of suspicious){
        const id=field.chatId,n=base.counts[id]??0,refs=[];
        const read=async i=>{
          const k=messageKey(id,i);return directoryMatch(await demand(st,k),base.dir[k]);
        };
        const candidates=async at=>{
          const found=[];
          for(let i=0;i<n;i+=PAGE){
            const d=base.dir[messageKey(id,i)];
            if(!d.users.some(u=>u[0]===at))continue;
            for(const m of await read(i))if(m.role==='user'&&!m.synthetic&&m.at===at)found.push(m);
            if(found.length>1)break;
          }
          return found;
        };
        const sourceRows=await candidates(field.at);
        refs.push(...sourceRows);
        const source=sourceRows.length===1?sourceRows[0]:null;
        const raw=source?.text.trim().replace(/[.!]+$/,'').match(/^(?:(?:ciao|ehi),?\s+)?(?:puoi chiamarmi|chiamami)\s+(.+)$/iu)?.[1];
        // Without exact evidence at the previous timestamp there is nothing
        // to repair. Do not fetch any other archived personal text.
        if(raw?.normalize('NFC').trim().replace(/\s+/g,' ')===field.value){
          const seq=Number(field.id.slice(1)), events=base.view.events;
          const marks=events.filter(e=>e.chatId===id&&e.kind==='message'&&
            (+e.id.slice(1)===seq-1||+e.id.slice(1)===seq-2&&events.some(u=>u.id==='e'+(seq-1)&&u.kind==='use'&&u.chatId===id&&u.at===e.at)));
          if(marks.length===1&&marks[0].at<source.at){
            const at=marks[0].at, originRows=await candidates(at);
            refs.push(...originRows);
            if(originRows.length===1&&originRows[0].remembered===true&&!originRows[0].sourceChatId&&storage.explicitFact(originRows[0].text)?.kind==='name'){
              let best=originRows[0];
              for(let i=Math.floor((n-1)/PAGE)*PAGE;i>=0;i-=PAGE){
                const d=base.dir[messageKey(id,i)];
                if(!d.users.some(([t,f])=>f&&t>best.at&&t<source.at))continue;
                for(const m of await read(i)){
                  if(m.role==='user'&&!m.synthetic&&m.remembered===true&&!m.sourceChatId&&m.at>best.at&&m.at<source.at&&storage.explicitFact(m.text)?.kind==='name')best=m;
                }
              }
              if(best.at!==at)refs.push(best);
            }
          }
        }
        chats.push({id,messages:refs});
      }
      const state={facts:suspicious,events:base.view.events,chats};
      storage.repairLegacyCallbackNames(state);
      return state.facts;
    });
    if(patch.length===suspicious.length&&patch.every((v,i)=>v===suspicious[i]))return base;
    const facts=[...base.view.facts.filter(f=>!badId.has(f.id)),...patch].sort((a,b)=>+a.id.slice(1)-+b.id.slice(1));
    await writeView(db,base,{...base.view,facts},[],maxBytes);
    return loadView(db,storage.decode);
  }
  async function openSelective(options={}){
    const {key='geremia.f4.v1',decode,maxBytes=LIMIT}=options;
    const local=options.localStorage??(()=>{try{return root.localStorage;}catch(_){return null;}})();
    const marker=key+'.idb-migrated',db=await connect(options.indexedDB??root.indexedDB,key+'.archive');
    let durable;
    try{
      const legacy=(()=>{try{return local?.getItem(key);}catch(_){return null;}})();
      const previousRev=await getHead(db);
      await initializeDirectory(db,local,key,marker,decode);
      durable=await loadView(db,decode);
      try{durable=await repairNamesOnDisk(db,durable,maxBytes);}catch(e){if(e.code!=='conflict'&&e.code!=='quota')throw e;durable=await loadView(db,decode);}
      if(durable.revision){
        try{
          local?.setItem(marker,'1');
          // Remove the previous raw copy only after all stored pages were
          // accepted and the migration won the initial revision.
          if(previousRev===0&&durable.revision===1&&legacy!=null&&local?.getItem(key)===legacy)local.removeItem(key);
        }catch(_){}
      }
    }catch(e){db.close();throw translate(e);}
    let staged=durable.view, runner=null, queued=null, pendingOps=[], issue=null, closed=false, exclusive=false, estimate=null, checkedPages=0;
    // Revision hints only. No chat identifiers or contents leave IndexedDB.
    let channel=null, refreshing=null;
    try{if(typeof root.BroadcastChannel==='function')channel=new root.BroadcastChannel(key+'.archive.revision');}catch(_){}
    function advertise(){try{channel?.postMessage(durable.revision);}catch(_){}}
    function refresh(){
      if(closed)return Promise.resolve(false);
      if(!refreshing){
        refreshing=query((_,base)=>base.revision)
          .finally(()=>{refreshing=null;});
      }
      return refreshing;
    }
    if(channel)channel.onmessage=({data})=>{
      if(Number.isSafeInteger(data)&&data>durable.revision)void refresh().catch(()=>{});
    };
    const listeners=new Set();
    const status=()=>{
      const available=estimate?Math.max(0,estimate.quota-estimate.usage):null;
      return {ok:!issue,issue,backend:'IndexedDB',selective:true,pending:!!runner,exclusive,bytes:durable.used,maxBytes,available,
        loadedMessages:staged.chats.reduce((n,c)=>n+c.messages.length,0),pagesRead:checkedPages,
        warn:durable.used>=maxBytes*.8||(available!==null&&available<Math.max(1_000_000,estimate.quota*.1))};
    };
    const emit=(type,error)=>{for(const cb of listeners)try{cb({type,error,status:status()});}catch(_){}};
    const estimateSpace=async()=>{try{estimate=await root.navigator.storage.estimate();emit('space');}catch(_){}};
    function stage(s,op){
      if(closed)throw fail('storage');
      if(exclusive)throw fail('busy','Attendi la conclusione della modifica dell’archivio.');
      if(op){exclusive=true;pendingOps.push(op);}
      staged=seal(s);queued=staged;issue=null;
      if(!runner){
        runner=(async()=>{
          await Promise.resolve();
          try{
            while(queued){
              const payload=queued, ops=pendingOps;queued=null;pendingOps=[];
              const confirmed=await writeView(db,durable,payload,ops,maxBytes);
              if(queued){
                // Future drafts share the prefix of this exact optimistic
                // view. Destructive edits block new writes until confirmed.
                durable={...confirmed,view:payload};
              }else if(ops.length||payload.activeId!==durable.view.activeId){
                durable=await loadView(db,decode);
              }else{
                const chats=payload.chats.map(c=>{
                  const n=confirmed.counts[c.id];
                  const offset=payload.activeId===c.id?Math.max(0,Math.floor((n-120)/PAGE)*PAGE):n;
                  const messages=c.messages.slice(Math.max(0,offset-(c._offset??0)));
                  return {...c,messages,_offset:offset,_messageCount:n,_olderUsers:abovePrefix(confirmed.dir,c.id,offset)};
                });
                durable={...confirmed,view:seal({...payload,chats})};
              }
            }
            staged=durable.view;runner=null;exclusive=false;emit('committed');advertise();void estimateSpace();
          }catch(cause){
            const error=translate(cause);
            try{durable=await loadView(db,decode);}catch(_){}
            staged=durable.view;queued=null;pendingOps=[];issue=error.code;runner=null;exclusive=false;emit('rollback',error);throw error;
          }
        })();
        void runner.catch(()=>{});
      }
      emit('pending');
    }
    async function flush(){while(runner)await runner;if(issue)throw fail(issue);}
    async function latest(){
      await flush();
      const sampled=durable;
      const head=await getHead(db);
      if(head===sampled.revision)return;
      if(head<sampled.revision)throw fail('corrupt');
      const changed=await loadView(db,decode);
      if(!runner&&durable===sampled&&changed.revision>sampled.revision){durable=changed;staged=changed.view;emit('reloaded');}
    }
    async function query(fn){
      try{await flush();}catch(_){/* read only committed state after rollback */}
      for(let attempt=0;;attempt++){
        const base=durable;
        try{
          return await atomic(db,'readonly',async st=>{
            if(await readRevision(st)!==base.revision)throw fail('conflict');
            const read=async(id,i)=>{const key=messageKey(id,i);checkedPages++;return directoryMatch(await demand(st,key),base.dir[key]);};
            return fn(st,base,read);
          });
        }catch(e){
          if(e.code!=='conflict'||attempt>=1)throw e;
          const fresh=await loadView(db,decode);
          if(!runner&&durable===base&&fresh.revision>base.revision){durable=fresh;staged=fresh.view;emit('reloaded');}
        }
      }
    }
    async function page(id,end,limit=120){
      return query(async (_,base,read)=>{
        const n=base.counts[id]??0, stop=Math.min(n,Math.max(0,end??n)), start=Math.max(0,stop-Math.min(240,Math.max(1,limit)));
        const messages=[];
        for(let i=Math.floor(start/PAGE)*PAGE;i<stop;i+=PAGE)messages.push(...(await read(id,i)).slice(Math.max(0,start-i),stop-i));
        return {start,total:n,messages};
      });
    }
    async function context(id,limit=200){
      return query(async (_,base,read)=>{
        const n=base.counts[id]??0, wanted=new Map(), pairs=[];
        let reply=null;
        const add=(i,j)=>{if(!wanted.has(i))wanted.set(i,new Set());wanted.get(i).add(j);};
        for(let i=Math.floor((n-1)/PAGE)*PAGE;i>=0&&pairs.length<limit;i-=PAGE){
          const roles=base.dir[messageKey(id,i)].roles;
          for(let j=roles.length-1;j>=0&&pairs.length<limit;j--){
            if(roles[j]==='m'||roles[j]==='a'&&reply?.[2]!=='m')reply=[i,j,roles[j]];
            if(roles[j]==='u'&&reply){add(i,j);add(reply[0],reply[1]);pairs.push([i,j]);}
            if(roles[j]==='u'||roles[j]==='s')reply=null;
          }
        }
        const result=[];
        for(const [i,indexes] of [...wanted].sort((a,b)=>a[0]-b[0])){
          const rows=await read(id,i);
          for(const j of [...indexes].sort((a,b)=>a-b))result.push(rows[j]);
        }
        return result;
      });
    }
    // Bounded, read-only history for anti-repetition. Inactive conversations in
    // the selective view carry metadata only; use the verified durable pages.
    async function recentAssistantTexts(id,limit=100){
      const cap=Math.min(100,Math.max(1,Number(limit)||100));
      return query(async (_,base,read)=>{
        const own=base.view.chats.find(c=>c.id===id);
        if(!base.view.memoryEnabled||!own||own.incognito)return [];
        const result=[];
        const chats=base.view.chats.filter(c=>c.id!==id&&!c.incognito)
          .sort((a,b)=>b.updatedAt-a.updatedAt).slice(0,100);
        for(const c of chats){
          const n=base.counts[c.id]??0;
          // Four recent pages per chat at most. Do not hydrate entire archives.
          for(let i=Math.floor((n-1)/PAGE)*PAGE, pages=0;i>=0&&pages<4&&result.length<cap;i-=PAGE,pages++){
            const rows=await read(c.id,i);
            for(let j=rows.length-1;j>=0&&result.length<cap;j--){
              const m=rows[j];
              if(m.role==='assistant'&&!m.sourceChatId&&!m.synthetic&&typeof m.text==='string')result.push(m.text);
            }
          }
          if(result.length>=cap)break;
        }
        return result.reverse();
      });
    }
    async function search(q){
      const needle=normalized(q), t=tokensOf(needle);
      return query(async (_,base,read)=>{
        const found=[];
        for(const c of base.view.chats){
          if(!needle||normalized(c.title).includes(needle)){found.push(c);continue;}
          for(let i=0;i<(base.counts[c.id]??0);i+=PAGE){
            const d=base.dir[messageKey(c.id,i)];
            if([...t].some(token=>!(d.g[token>>>5]&(1<<(token&31)))))continue;
            if((await read(c.id,i)).some(m=>normalized(m.text).includes(needle))){found.push(c);break;}
          }
        }
        return found.sort((a,b)=>b.updatedAt-a.updatedAt);
      });
    }
    async function buildBackup(){
      return query(async(st,base,read)=>{
        const state=base.view, sink=[];
        let hash=2166136261;
        const feed=part=>{
          for(let i=0;i<part.length;i++)hash=Math.imul(hash^part.charCodeAt(i),16777619);
          sink.push(part);
        };
        feed(JSON.stringify({version:state.version,seq:state.seq,activeId:state.activeId,memoryEnabled:state.memoryEnabled,progress:state.progress}).slice(0,-1)+',"chats":[');
        for(let j=0;j<state.chats.length;j++){
          const c=state.chats[j];if(j)feed(',');
          feed(JSON.stringify(projectedMeta(c)).slice(0,-1)+',"messages":[');
          const n=base.counts[c.id]??0;
          for(let i=0;i<n;i+=PAGE){
            if(i)feed(',');
            // Encode one page at a time; the browser owns the resultant Blob,
            // not a fully hydrated JS object graph of every chat.
            const part=JSON.stringify(await read(c.id,i));
            feed(part.slice(1,-1));
            if(sink.length>128){const packed=new Blob(sink);sink.length=0;sink.push(packed);}
          }
          feed(']}');
        }
        feed('],"events":'+JSON.stringify(state.events)+',"facts":'+JSON.stringify(state.facts)+'}');
        return new Blob(['{"format":'+JSON.stringify(FORMAT)+',"version":'+VERSION+',"check":'+(hash>>>0)+',"snapshot":',...sink,'}'],{type:'application/json'});
      });
    }
    async function backupBlob(){await latest();return buildBackup();}
    async function exportRecoveryBlob(){
      // A reported rollback leaves a verified durable revision. Do not mix
      // uncommitted changes into recovery, but permit exporting that revision.
      try{await flush();}catch(_){}
      const prior=issue;issue=null;
      try{await latest();return await buildBackup();}finally{if(!runner&&!issue)issue=prior;}
    }
    async function replace(text){
      const state=parseBackup(text,decode,maxBytes);
      while(runner)await runner;
      if(exclusive)throw fail('busy','Attendi la conclusione della modifica dell’archivio.');
      exclusive=true;
      try{
        await writeView(db,durable,state,[],maxBytes,{replacement:true});
        durable=await loadView(db,decode);staged=durable.view;issue=null;emit('committed');advertise();
      }finally{exclusive=false;}
    }
    db.onversionchange=()=>{closed=true;channel?.close();db.close();issue='storage';emit('rollback',fail('storage'));};
    const api={selective:true,readState:()=>staged,writeState:stage,flush,page,context,recentAssistantTexts,search,status,refresh,
      backupBlob,exportRecoveryBlob,backup:async()=> (await backupBlob()).text(),
      exportRecovery:async()=> (await exportRecoveryBlob()).text(),replace,
      getItem:id=>id===key?JSON.stringify(staged):null,
      removeItem(id){if(id!==key)throw fail('input');stage(decode(null));},
      subscribe(cb){listeners.add(cb);return ()=>listeners.delete(cb);},close(){closed=true;channel?.close();db.close();}};
    void estimateSpace();return Object.freeze(api);
  }

  const api=Object.freeze({open:options=>options?.selective?openSelective(options):open(options),openSelective,temporary,FORMAT,VERSION,LIMIT});
  root.GeremF4Archive=api;
  if(typeof module!=='undefined'&&module.exports)module.exports=api;
})(globalThis);

