/* D81: all writable beta data lives in one isolated generation at a time. */
(() => {
  const policy=globalThis.GeremPwaPolicy??{};
  const beta=/^https?:$/.test(location.protocol)&&location.pathname.replace(/index\.html$/,'')===policy.betaPath;
  const expected=globalThis.GeremPwaBuild;
  const scope=beta?new URL(policy.betaPath,location.origin).href:null;
  const prefix=beta?'geremia:beta:v1:'+encodeURIComponent(policy.betaPath)+':':null;
  const marker=prefix&&prefix+'release';
  const legacyArchive='geremia.f4.v1';
  const legacyKeys=Object.freeze([
    legacyArchive,legacyArchive+'.idb-migrated','geremia.f6c.jokes.v1','geremia.f6.language-mode.v1',
    'geremia:d23:quiet','geremia:d23:opened','geremia:f4c:mute','geremia:f4c:theme','geremia:f4c:effects'
  ]);
  let generation=expected, bootState='not-beta';
  const tag=()=>beta?prefix+'data:'+generation+':':'';
  const archiveKey=()=>tag()+legacyArchive;
  function local(){return window.localStorage;}
  const mapped=k=>!beta||k.startsWith(tag())?k:tag()+k;
  const storage=Object.freeze({getItem:k=>local().getItem(mapped(k)),
    setItem:(k,v)=>local().setItem(mapped(k),v),removeItem:k=>local().removeItem(mapped(k))});
  const valid=s=>typeof s==='string'&&/^[a-f0-9]{64}$/.test(s);
  function journal(){
    const raw=local().getItem(marker);
    if(!raw)return null;
    let j;try{j=JSON.parse(raw);}catch{throw Error('Marcatore della beta non leggibile. Nessun dato cancellato.');}
    if(!valid(j.version)||!valid(j.generation))throw Error('Marcatore della beta non valido. Nessun dato cancellato.');
    if(j.pending&&(!valid(j.pending.target)||!Array.isArray(j.pending.generations)||j.pending.generations.some(x=>!valid(x))||
       typeof j.pending.legacy!=='boolean'))throw Error('Azzeramento non verificabile. Nessun dato cancellato.');
    return j;
  }
  function save(j){local().setItem(marker,JSON.stringify(j));}
  function dropDatabase(name){
    return new Promise((ok,fail)=>{
      const req=indexedDB.deleteDatabase(name);
      const timer=setTimeout(()=>fail(Error('Chiudi le altre schede di GeremIA per completare l’aggiornamento.')),8000);
      req.onsuccess=()=>{clearTimeout(timer);ok();};
      req.onerror=()=>{clearTimeout(timer);fail(req.error??Error('Archivio della beta non disponibile.'));};
    });
  }
  async function legacyShared(){
    const all=await navigator.serviceWorker.getRegistrations();
    return all.some(r=>r.scope!==scope&&/\/GeremIA\/$/i.test(new URL(r.scope).pathname));
  }
  async function finishPending(j){
    const target=j.pending.target;
    if(target!==expected)throw Error('Aggiornamento della beta non ancora completato. Riapri GeremIA.');
    for(const g of j.pending.generations){
      const p=prefix+'data:'+g+':';
      await dropDatabase(p+legacyArchive+'.archive');
      await dropDatabase(p+legacyArchive+'.f10-access'); // F10-B: erase remembered access with its beta generation.
      // Exact namespace, not an origin-wide browser clear.
      for(let i=local().length-1;i>=0;i--){
        const key=local().key(i);if(key?.startsWith(p))local().removeItem(key);
      }
    }
    let shared=false;
    if(j.pending.legacy){
      shared=await legacyShared();
      if(!shared){
        await dropDatabase(legacyArchive+'.archive');
        for(const key of legacyKeys)local().removeItem(key);
      }
    }
    generation=target;
    save({version:target,generation,reset:true,sharedLegacy:shared});
    bootState=shared?'reset-shared-legacy':'reset';
  }
  // Release policy: persist a single, scoped archive generation even on the
  // first (uncontrolled) visit. F11 only wrote its release marker after a
  // verified SW navigation; a missing marker could orphan the existing data
  // on the next release. Discover namespaces without reading/copying contents.
  async function existingGenerations(){
    const candidates=new Set(), head=prefix+'data:';
    function detect(key){
      if(typeof key!=='string'||!key.startsWith(head))return;
      const g=key.slice(head.length,head.length+64);
      if(valid(g)&&key[head.length+64]===':')candidates.add(g);
    }
    for(let i=0;i<local().length;i++)detect(local().key(i));
    // IndexedDB is the authoritative chat store, including DB-only histories.
    if(typeof globalThis.indexedDB?.databases==='function'){
      let databases;try{databases=await indexedDB.databases();}catch{throw Error('Impossibile verificare gli archivi beta già presenti. Riapri quando il browser può leggere IndexedDB: nessun dato è stato cancellato.');}
      for(const row of databases)detect(row.name);
    }
    return candidates;
  }
  async function preserve(meta,verified){
    let j=journal();
    if(!j){
      const generations=await existingGenerations();
      // A different tab may have created the marker while DB enumeration ran.
      j=journal();
      if(!j){
        if(generations.size>1)throw Error('Sono presenti più archivi beta senza un marcatore valido. Nessun dato cancellato: occorre recuperare la generazione originale prima di continuare.');
        const previous=verified&&valid(meta.previous)&&meta.previous!==expected&&meta.previousLegacy===false?meta.previous:null;
        generation=generations.size===1?[...generations][0]:(previous??expected);
        j={version:verified?expected:generation,generation,reset:false};
        save(j);
        bootState=verified?(generation===expected?'fresh':'preserved'):'unverified';
        return;
      }
    }
    generation=j.generation;
    // An uncontrolled or stale document may keep using the same profile, but
    // must not declare itself the current verified release. Do not execute a
    // pending destructive action left by an older development policy.
    if(!verified){bootState='unverified';return;}
    bootState=j.version===expected&&!j.pending?'unchanged':'preserved';
    if(j.version!==expected||j.pending)save({version:expected,generation,reset:false});
  }
  async function prepare(meta){
    if(!beta)return;
    const verified=meta?.version===expected&&meta?.scope===scope&&meta?.complete===true;
    const apply=async()=>{
      if(!policy.resetOnUpdate)return preserve(meta,verified);
      const j=journal();
      if(!verified){
        if(j?.pending||j&&j.version!==expected)throw Error('Versione della beta non verificata. Riapri la pagina senza cancellare i dati.');
        generation=j?.generation??expected;bootState='unverified';return;
      }
      if(j?.pending){
        if(!policy.resetOnUpdate){generation=j.generation;save({version:expected,generation,reset:false});bootState='preserved';return;}
        await finishPending(j);return;
      }
      if(j?.version===expected){generation=j.generation;bootState='unchanged';return;}
      const predecessor=!j&&valid(meta.previous)&&meta.previous!==expected;
      const legacy=predecessor&&meta.previousLegacy!==false;
      const changed=Boolean(j&&j.version!==expected||predecessor);
      if(legacy&&policy.resetOnUpdate&&meta.legacyWindows>0)
        throw Error('Chiudi le vecchie schede di GeremIA Beta, poi riapri la beta. Non ho ancora azzerato nessun dato.');
      if(!changed||!policy.resetOnUpdate){
        generation=j?.generation??(predecessor&&!legacy?meta.previous:expected);
        save({version:expected,generation,reset:false});
        bootState=changed?'preserved':'fresh';return;
      }
      // A pending marker is saved BEFORE any deletion. App boot is blocked
      // until all scoped deletions complete. Retry is idempotent.
      const prev=j??{version:meta.previous,generation:meta.previous};
      const next={...prev,pending:{target:expected,generations:j?[j.generation]:predecessor&&!legacy?[meta.previous]:[],legacy}};
      save(next);
      await finishPending(next);
    };
    if(navigator.locks?.request)return navigator.locks.request(marker,apply);
    // Keep an installed version usable without Web Locks; never perform a
    // concurrent destructive transition on unsupported browsers.
    const j=journal();
    if(j?.pending&&policy.resetOnUpdate||verified&&policy.resetOnUpdate&&(j&&j.version!==expected||!j&&valid(meta.previous)&&meta.previous!==expected))
      throw Error('Aggiornamento sospeso: il browser non può coordinare l’azzeramento della beta.');
    return apply();
  }
  globalThis.GeremPwaStorage=storage;
  globalThis.GeremPwaProfile=Object.freeze({beta,archiveKey,prepare,state:()=>bootState});
})();
