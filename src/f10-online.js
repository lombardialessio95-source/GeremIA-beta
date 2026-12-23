/* F10-B: optional remote transport; separately encrypted, opt-in and revocable access. */
(function(g){
 'use strict';
 const models=['cf-gemma4'];
 const beats=['sarcasmo','aiuto-svogliato','presa-in-giro','assurdo','negazione','rabbia','chiusura'];
 const actions=['none','whozap','strike','ignore','mini','draw'];
 const maxMessage=1200, maxContext=1800;
 const bytes=s=>new TextEncoder().encode(s).length;
 const privateMarker=/\b(?:password|codice fiscale|iban|numero di carta|pin della carta|token segreto|chiave api|diario segreto|ricordi salvati|backup)\b|\b[A-Z]{6}\d{2}[A-Z]\d{2}[A-Z]\d{3}[A-Z]\b|[\w.+-]+@[\w.-]+\.[a-z]{2,}/i;
 // Defense in depth: only common severe constructions; not a guarantee of semantic moderation.
 const prohibitedReply=/\b(?:figlio di puttana|figlia di puttana|handicappat[oa]|mongoloide|frocio|negro|negra|ucciditi|ammazzati|meriti di morire)\b/i;
 const DEFAULT_ENDPOINT='https://geremia-f10-private.lombardialessio95.workers.dev/chat';
 const loopback=hostname=>hostname==='localhost'||hostname==='127.0.0.1';
 const localApp=()=>g.location?.protocol==='http:'&&loopback(g.location.hostname);
 function endpoint(raw=DEFAULT_ENDPOINT){
  const u=new URL(String(raw||DEFAULT_ENDPOINT).trim());
  const remote=u.protocol==='https:'&&u.hostname===new URL(DEFAULT_ENDPOINT).hostname&&!u.port;
  // Development test server only. Never send a remembered credential to one.
  const local=localApp()&&loopback(u.hostname)&&u.protocol==='http:';
  if(!(remote||local)||u.username||u.password||u.search||u.hash||!['/','/chat'].includes(u.pathname))throw Error('Indirizzo Worker non valido.');
  u.pathname='/chat';return u.href;
 }
 function vaultName(){
  if(g.GeremPwaProfile?.beta)return g.GeremPwaProfile.archiveKey()+'.f10-access';
  // Isolate releases and installations on a shared GitHub Pages origin.
  const path=g.location?.pathname?.replace(/index\.html$/i,'')??'/';
  return 'geremia:f10-access:v1:'+encodeURIComponent(path);
 }
 function createVault({host=g,name=vaultName}={}){
  const capable=()=>Boolean(host.isSecureContext===true&&host.indexedDB&&host.crypto?.subtle&&host.crypto?.getRandomValues&&
   (host.location?.protocol==='https:'||host.location?.protocol==='http:'&&loopback(host.location.hostname)));
  const enc=new TextEncoder(),decoder=new TextDecoder('utf-8',{fatal:true});
  const aad=()=>enc.encode(name()+'|'+DEFAULT_ENDPOINT+'|cf-gemma4|v1');
  function open(){
   return new Promise((resolve,reject)=>{
    if(!capable())return reject(Error('Accesso ricordato non disponibile su questo browser.'));
    let timed=false,req;
    const timer=setTimeout(()=>{timed=true;reject(Error('Archivio accesso non disponibile.'));},4000);
    try{req=host.indexedDB.open(name(),1);}catch(e){clearTimeout(timer);return reject(e);}
    req.onupgradeneeded=()=>{if(!req.result.objectStoreNames.contains('access'))req.result.createObjectStore('access');};
    req.onsuccess=()=>{clearTimeout(timer);if(timed){req.result.close();return;}req.result.onversionchange=()=>req.result.close();resolve(req.result);};
    req.onerror=()=>{clearTimeout(timer);reject(req.error);};
   });
  }
  async function transaction(mode,operation){
   const db=await open();
   try{return await new Promise((resolve,reject)=>{
    const tx=db.transaction('access',mode),req=operation(tx.objectStore('access'));
    let result;
    req.onsuccess=()=>{result=req.result;};
    tx.oncomplete=()=>resolve(result);
    tx.onerror=()=>reject(tx.error??Error('Operazione archivio non riuscita.'));
    tx.onabort=()=>reject(tx.error??Error('Operazione archivio annullata.'));
   });}finally{db.close();}
  }
  // Serialize mutations and reads per tab; no plaintext credential anywhere on disk.
  let serial=Promise.resolve();
  function queue(task){const next=serial.then(()=>host.navigator?.locks?.request?host.navigator.locks.request(name()+':lock',task):task());serial=next.catch(()=>{});return next;}
  const remove=()=>transaction('readwrite',store=>store.delete('current'));
  // If IndexedDB deletion ever fails, this nonsecret tombstone prevents
  // automatic restore. The scoped beta storage is erased by D81.
  const marker=()=>name()+':forgotten';
  const storage=()=>host.GeremPwaStorage??host.localStorage;
  function tombstone(value){try{const st=storage();if(value)st?.setItem(marker(),value);else st?.removeItem(marker());}catch{}}
  function forgotten(){try{return storage()?.getItem(marker())??null;}catch{return null;}}
  return Object.freeze({capable,name,save:invite=>{const before=forgotten();return queue(async()=>{
   if(!capable()||typeof invite!=='string'||invite.trim().length<16||invite.length>256)throw Error('Accesso non ricordabile.');
   const key=await host.crypto.subtle.generateKey({name:'AES-GCM',length:256},false,['encrypt','decrypt']);
   const iv=host.crypto.getRandomValues(new Uint8Array(12));
   const cipher=await host.crypto.subtle.encrypt({name:'AES-GCM',iv,additionalData:aad()},key,enc.encode(invite));
   await transaction('readwrite',store=>store.put({v:1,key,iv,cipher,consent:true,endpoint:DEFAULT_ENDPOINT,model:'cf-gemma4'},'current'));
   if(forgotten()!==before){await remove();throw Error('Accesso dimenticato durante la registrazione.');}
   tombstone(null);
  });},load:()=>queue(async()=>{
   if(!capable())return null;
   if(forgotten()){try{await remove();}catch{}return null;}
   const item=await transaction('readonly',store=>store.get('current'));
   if(!item)return null;
   try{
    if(item.v!==1||item.consent!==true||item.endpoint!==DEFAULT_ENDPOINT||item.model!=='cf-gemma4'||item.key?.extractable!==false||
       item.key?.algorithm?.name!=='AES-GCM'||item.key.algorithm.length!==256||item.iv?.byteLength!==12)throw Error('Dati di accesso non validi.');
    const invite=decoder.decode(await host.crypto.subtle.decrypt({name:'AES-GCM',iv:item.iv,additionalData:aad()},item.key,item.cipher));
    if(invite.trim().length<16||invite.length>256)throw Error('Codice non valido.');
    return {invite,url:DEFAULT_ENDPOINT,model:'cf-gemma4',consent:true};
   }catch{await remove();return null;}
  }),clear:()=>{const token=String(Date.now())+':'+Math.random();tombstone(token);return queue(async()=>{if(capable())await remove();});}});
 }
 const usage=raw=>raw&&typeof raw==='object'?Object.fromEntries(['input_tokens','output_tokens','total_tokens'].filter(k=>Number.isSafeInteger(raw[k])&&raw[k]>=0&&raw[k]<=10000000).map(k=>[k,raw[k]])):null;
 function create({fetcher=g.fetch?.bind(g),status=()=>{},transition=()=>{},onInvalid=()=>{},vault=null,requireVerified=false,timeout=35000}={}){
  let attempted=false,lastUsage=null;
  let config=null, generation=0, context=[], current=null, pending=null,statusPending=null,verified=false,quotaUntil=0,quotaLabel='',mode='offline';
  function emit(next){if(mode!==next){mode=next;transition(next);}}
  function clear(auth=false){generation++;context=[];current=null;pending?.abort();pending=null;if(auth){statusPending?.abort();statusPending=null;}}
  function configure({url,invite,model,consent}){
   if(consent!==true||typeof invite!=='string'||invite.trim().length<16||invite.length>256||!models.includes(model))throw Error('Consenso, modello e codice invito valido sono necessari.');
   const next={url:endpoint(url),invite:invite.trim(),model};clear(true);verified=false;quotaUntil=0;quotaLabel='';config=next;status('Accesso online da verificare · Gemma 4');emit('offline');
  }
  async function checkStatus(){
   if(!config)return null;
   if(requireVerified&&g.navigator?.onLine===false){status('Offline · F9-E');return {error:'Accesso non verificato: dispositivo offline.'};}
   statusPending?.abort();
   const cfg=config, controller=new AbortController();statusPending=controller;
   const timer=setTimeout(()=>controller.abort(),8000);
   try{
    const url=new URL(cfg.url);url.pathname='/status';
    const response=await fetcher(url.href,{method:'GET',headers:{Authorization:'Bearer '+cfg.invite},signal:controller.signal,credentials:'omit',cache:'no-store',redirect:'error',referrerPolicy:'no-referrer'});
    if(config!==cfg||statusPending!==controller)return null;
    if(response.status===401)return invalid('Codice non riconosciuto dal servizio.');
    if(response.status===403)return invalid('Questa origine non è autorizzata. Apri la PWA privata autorizzata.');
    const d=await response.json();
    if(config!==cfg||statusPending!==controller)return null;
    if(!response.ok){
     if(['disabled_free_plan_unverified','provider_disabled'].includes(d.error))return invalid('Servizio non attivato o piano gratuito non verificato.');
     return {error:'Stato del servizio non disponibile.'};
    }
    const valid=d.model==='cf-gemma4'&&['owner','guest'].includes(d.role)&&Number.isSafeInteger(d.shared_remaining)&&d.shared_remaining>=0&&
     (d.role==='owner'?d.daily_limit===null&&d.remaining===null:d.daily_limit===60&&Number.isInteger(d.remaining)&&d.remaining>=0&&d.remaining<=60);
    if(!valid)throw Error('Stato non valido');
    verified=true;
    const exhausted=d.shared_remaining===0||d.role==='guest'&&d.remaining===0;
    if(exhausted){const now=new Date();quotaUntil=Date.UTC(now.getUTCFullYear(),now.getUTCMonth(),now.getUTCDate()+1);quotaLabel=d.shared_remaining===0?'Quota condivisa esaurita · risparmio cerebrale F9-E':'Quota ospite esaurita · risparmio cerebrale F9-E';status(quotaLabel);emit('quota');}
    if(!exhausted)status('Accesso verificato · Gemma 4');
    return {role:d.role,remaining:d.remaining,shared:d.shared_remaining,variant:d.persona_variant};
   }catch{return config===cfg&&statusPending===controller?{error:'Impossibile verificare il servizio: controlla la connessione.'}:null;}
   finally{clearTimeout(timer);if(statusPending===controller)statusPending=null;}
  }
  function disable(){clear(true);verified=false;quotaUntil=0;quotaLabel='';config=null;status('Offline · F9-E');emit('offline');}
 function invalid(message){disable();onInvalid(message);return {error:message};}
 async function remember(){
  if(!vault?.capable()||!config||!verified||config.url!==DEFAULT_ENDPOINT)throw Error('Verifica prima un accesso valido al Worker previsto.');
  await vault.save(config.invite);
 }
  function localBoundary(){clear();if(config)status(quotaUntil>Date.now()?quotaLabel:'Risposta locale · nessun invio al servizio');}
  async function reply({id,text,regia,quiet=false,incognito=false,sceneContext=null}={}){
   attempted=false;lastUsage=null;
   const narrative=typeof sceneContext==='string'&&sceneContext.length>0;
   const sceneSafe=narrative&&bytes(sceneContext)<=800&&!privateMarker.test(sceneContext)&&(!config||!sceneContext.includes(config.invite));
   if(narrative&&!sceneSafe||!config||incognito||!id||typeof text!=='string'||!text.trim()||bytes(text)>maxMessage||privateMarker.test(text)||text.includes(config.invite)){localBoundary();return null;}
   if(!regia||!Number.isInteger(regia.turn)||!Number.isInteger(regia.total)||regia.total<3||regia.total>5||regia.turn<1||regia.turn>=regia.total||!beats.includes(regia.beat)||regia.beat==='chiusura'){localBoundary();return null;}
   if(requireVerified&&(!verified||g.navigator?.onLine===false)){localBoundary();status('Offline · accesso non verificato');emit('network');return null;}
   if(quotaUntil>Date.now()){status(quotaLabel);emit('quota');return null;}
   if(current!==id){clear();current=id;}
   if(pending)return null;
   const epoch=generation, cfg=config, started=Date.now();
   const controller=new AbortController();pending=controller;
   const t=setTimeout(()=>controller.abort(),timeout);
   let recent=[],length=bytes(text);
   for(let i=narrative?-1:context.length-1;i>=0&&recent.length<8;i-=2){
    const pair=context.slice(i-1,i+1);
    const n=pair.reduce((a,m)=>a+bytes(m.content),0);
    if(length+n>maxContext)break;
    recent.unshift(...pair);length+=n;
   }
   const messages=[...recent,{role:'user',content:text}];
   status('Online · elaborazione in corso…');
   try{
    attempted=true;
    const response=await fetcher(cfg.url,{method:'POST',headers:{'Content-Type':'application/json','Authorization':'Bearer '+cfg.invite},body:JSON.stringify({model:cfg.model,history:recent,message:text,context:narrative?sceneContext:'Conversazione ordinaria. Niente scene narrative autonome, mantieni il filo della richiesta.',regia:{turn:regia.turn,total:regia.total,beat:regia.beat}}),signal:controller.signal,credentials:'omit',cache:'no-store',redirect:'error',referrerPolicy:'no-referrer'});
    if(epoch!==generation||config!==cfg)return null;
    if(response.status===401){invalid('Codice non riconosciuto dal servizio.');return null;}
    if(response.status===403){invalid('Questa origine non è autorizzata. Apri la PWA privata autorizzata.');return null;}
    if(!response.ok){
     let errorBody={};try{errorBody=await response.json();}catch{}
     if(epoch!==generation||config!==cfg)return null;
     lastUsage=usage(errorBody.usage??errorBody.metrics?.usage);
     let quota=null;
     if(response.status===429&&errorBody.error==='quota_exhausted'&&['guest','shared'].includes(errorBody.limit))quota=errorBody.limit;
     if(response.status===503){
      const disabled=['disabled_free_plan_unverified','provider_disabled'].includes(errorBody.error);
      if(epoch!==generation||config!==cfg)return null;
      if(disabled){invalid('Servizio non attivato o piano gratuito non verificato.');return null;}
     }
     if(epoch!==generation||config!==cfg)return null;
     if(quota){const d=new Date();quotaUntil=Date.UTC(d.getUTCFullYear(),d.getUTCMonth(),d.getUTCDate()+1);
      quotaLabel=quota==='guest'?'Quota ospite esaurita · risparmio cerebrale F9-E':'Quota condivisa esaurita · risparmio cerebrale F9-E';
      status(quotaLabel);emit('quota');
     }else{status('Servizio non disponibile · risposta F9-E');emit('network');}
     context=[];return null;
    }
    const raw=await response.text();
    if(epoch!==generation||config!==cfg)return null;
    if(raw.length>16000)throw Error('Risposta eccedente');
    const data=JSON.parse(raw);
    if(typeof data.text!=='string'||!data.text.trim()||data.text.length>maxMessage||prohibitedReply.test(data.text)||data.text.includes(cfg.invite)||!actions.includes(data.action)||data.model!==cfg.model)throw Error('Risposta non valida');
    lastUsage=usage(data.usage);
    if(g.GeremF10DLore&&!g.GeremF10DLore.modelCompatible(data.text,narrative?sceneContext:null))throw Error('Risposta narrativa non compatibile.');
    const result={text:data.text.trim(),action:narrative||quiet||['mini','draw'].includes(data.action)?'none':data.action,model:data.model,ms:Date.now()-started,usage:lastUsage};
    context=!narrative&&result.action==='none'?[...messages,{role:'assistant',content:result.text}].slice(-8):[];
    status('Online · Gemma 4 · '+(result.ms/1000).toFixed(1)+' s');emit('online');return result;
   }catch{if(epoch===generation){status('Connessione non riuscita · risposta F9-E');emit('network');context=[];}return null;}
   finally{clearTimeout(t);if(pending===controller)pending=null;}
  }
  return Object.freeze({configure,disable,localBoundary,reply,checkStatus,remember,lastAttempted:()=>attempted,lastUsage:()=>lastUsage,available:()=>Boolean(config&&(!requireVerified||verified&&g.navigator?.onLine!==false)&&Date.now()>=quotaUntil),verified:()=>verified,enabled:()=>Boolean(config),models});
 }
 function mount(){
  const panel=document.getElementById('f10-online-settings'), status=document.getElementById('f10-online-status');
  const get=id=>document.getElementById(id);
  const role=get('f10-role'),url=get('f10-url'),invite=get('f10-invite'),consent=get('f10-consent'),remember=get('f10-remember'),forget=get('f10-forget');
  const help=get('f10-remember-help'),vault=createVault();
  let rev=0,channel=null,saved=false;
  url.value=DEFAULT_ENDPOINT;url.readOnly=!localApp();
  // Do not save an access code via the browser password-manager form machinery.
  invite.value='';consent.checked=false;if(remember)remember.checked=false;
  function showRemember(message=''){
   if(help&&message)help.textContent=message;
   if(remember){remember.disabled=!vault.capable();remember.checked=saved||remember.checked;}
   if(forget)forget.hidden=false;
  }
  function forgetAccess({message='Nessun accesso verificato.',notify=true,clear=true}={}){
   const mark=++rev;api.disable();invite.value='';consent.checked=false;saved=false;if(remember)remember.checked=false;
   role.textContent=message;
   if(notify)try{channel?.postMessage({type:'forget'});}catch{}
   if(clear)void vault.clear().then(()=>{if(mark===rev&&help)help.textContent='Codice dimenticato. Per riattivare, inseriscilo e acconsenti.';},()=>{if(mark===rev&&help)help.textContent='Sessione chiusa, ma non ho potuto cancellare l’archivio cifrato: rimuovi i dati del sito dal browser prima di riaprire.';});
  }
  const api=create({vault,requireVerified:true,status:s=>{status.textContent=s;},transition:s=>window.GeremF10ACloseIA?.transition(s),onInvalid:message=>forgetAccess({message})});
  async function check(mark=rev){
   const result=await api.checkStatus();
   if(mark!==rev)return null;
   if(!result){role.textContent='Nessun accesso verificato.';return null;}
   if(result.error){role.textContent=result.error;return null;}
   const balance=result.role==='owner'?'Proprietario verificato · nessun limite ospite.':'Ospite verificato · '+result.remaining+' richieste del limite individuale ancora disponibili.';
   role.textContent=balance+' Riserva condivisa del server: '+result.shared+' neuroni riservabili. Può esaurirsi prima del limite individuale.';
   return result;
  }
  async function saveAccess(mark){
   try{
    await api.remember();
    if(mark!==rev)return;saved=true;if(remember)remember.checked=true;showRemember('Accesso cifrato ricordato su questo dispositivo. Puoi dimenticarlo quando vuoi.');
   }catch{if(mark!==rev)return;saved=false;if(remember)remember.checked=false;showRemember('Non è stato possibile ricordare il codice. Vale soltanto per questa sessione.');}
  }
  url.onchange=()=>{
   if(remember){let available=false;try{available=endpoint(url.value)===DEFAULT_ENDPOINT&&vault.capable();}catch{}
    remember.disabled=!available;if(!available)remember.checked=false;}
  };
  get('f10-check').onclick=async()=>{const mark=rev;if(await check(mark)&&mark===rev&&remember?.checked&&!saved)await saveAccess(mark);};
  panel.addEventListener('submit',e=>{e.preventDefault();});
  get('f10-enable').onclick=async()=>{
   try{
    api.configure({url:url.value,invite:invite.value,model:get('f10-model').value,consent:consent.checked});
    const mark=++rev,wantsRemember=Boolean(remember?.checked)&&url.value===DEFAULT_ENDPOINT;
    invite.value='';saved=false;
    // Replace the previous saved access before verifying a different invite.
    let eraseOk=true;
    try{await vault.clear();}catch{eraseOk=false;if(remember)remember.checked=false;showRemember('Archivio accesso non disponibile: sessione soltanto.');}
    if(mark!==rev)return;
    const result=await check(mark);
    if(mark===rev&&result&&eraseOk&&wantsRemember&&remember?.checked)await saveAccess(mark);
   }catch(e){status.textContent=e.message;}
  };
  get('f10-disable').onclick=()=>forgetAccess();
  consent.onchange=()=>{if(!consent.checked)forgetAccess();};
  if(forget)forget.onclick=()=>forgetAccess();
  if(remember)remember.onchange=async()=>{
   if(!remember.checked){
    rev++;saved=false;try{await vault.clear();showRemember('Accesso non ricordato. La sessione corrente resta attiva fino alla chiusura.');}
    catch{forgetAccess({message:'Sessione chiusa: impossibile cancellare l’accesso ricordato.'});}
   }else if(api.verified())await saveAccess(rev);
  };
  window.addEventListener('online',()=>{if(api.enabled())void check(rev);});
  showRemember(vault.capable()?'Ricorda solo se il dispositivo è tuo: codice cifrato nel browser, fuori dal backup. Gli aggiornamenti beta che azzerano i dati azzerano anche l’accesso. La cifratura non protegge da chi controlla il browser.':'Memorizzazione sicura non disponibile: sessione soltanto.');
  void (async()=>{
   try{
    await window.GeremPwaBoot;
    const mark=rev;
    if(vault.capable()&&typeof BroadcastChannel==='function'){
     channel=new BroadcastChannel(vault.name());
     channel.onmessage=e=>{if(e.data?.type==='forget')forgetAccess({notify:false});};
    }
    const restored=await vault.load();
    if(!restored||mark!==rev||api.enabled())return;
    api.configure(restored);saved=true;consent.checked=true;if(remember)remember.checked=true;showRemember('Accesso cifrato ricordato su questo dispositivo. Puoi dimenticarlo quando vuoi.');
    await check(mark);
   }catch{showRemember('Il codice non è stato recuperato. Accedi manualmente.');}
  })();
  return api;
 }
 g.GeremF10Online=Object.freeze({create,mount,endpoint,privateMarker,models,DEFAULT_ENDPOINT,createVault});
 if(typeof module==='object')module.exports=g.GeremF10Online;
})(globalThis);
