/* F14-B: public G.E.M.M.A. with per-device consent; owner authorization is separate. */
(function(g){
 'use strict';
 const models=['cf-gemma4'];
 const beats=['sarcasmo','aiuto-svogliato','presa-in-giro','assurdo','negazione','rabbia','chiusura'];
 const actions=['none','whozap','strike','ignore','mini','draw'];
 const maxMessage=1200, maxContext=1800;
 const bytes=s=>new TextEncoder().encode(s).length;
 const privateMarker=/(?:act|sess)_[A-Za-z0-9_-]{43}|\b(?:password|codice fiscale|iban|numero di carta|pin della carta|token segreto|chiave api|diario segreto|ricordi salvati|backup)\b|\b[A-Z]{6}\d{2}[A-Z]\d{2}[A-Z]\d{3}[A-Z]\b|[\w.+-]+@[\w.-]+\.[a-z]{2,}/i;
 // Defense in depth: only common severe constructions; not a guarantee of semantic moderation.
 const prohibitedReply=/\b(?:figlio di puttana|figlia di puttana|handicappat[oa]|mongoloide|frocio|negro|negra|ucciditi|ammazzati|meriti di morire)\b/i;
 // Candidate is intentionally isolated. Only an authorized release may set this exact HTTPS origin.
 const RELEASE_WORKER_ORIGIN='https://geremia-f13-private.lombardialessio95.workers.dev';
 const DEFAULT_ENDPOINT=RELEASE_WORKER_ORIGIN?RELEASE_WORKER_ORIGIN+'/chat':'http://127.0.0.1:8787/chat';
 const credential=s=>typeof s==='string'&&/^sess_[A-Za-z0-9_-]{43}$/.test(s);
 const activationCode=s=>typeof s==='string'&&/^act_[A-Za-z0-9_-]{43}$/.test(s.trim());
 const randomId=()=>Array.from(g.crypto.getRandomValues(new Uint8Array(24)),b=>b.toString(16).padStart(2,'0')).join('');
 const loopback=hostname=>hostname==='localhost'||hostname==='127.0.0.1';
 const localApp=()=>g.location?.protocol==='http:'&&loopback(g.location.hostname);
 function endpoint(raw=DEFAULT_ENDPOINT){
  const u=new URL(String(raw||DEFAULT_ENDPOINT).trim());
  const remote=Boolean(RELEASE_WORKER_ORIGIN&&u.origin===RELEASE_WORKER_ORIGIN&&u.protocol==='https:');
  // Development test server only. Never send a remembered credential to one.
  const local=(localApp()||!g.document)&&loopback(u.hostname)&&u.protocol==='http:';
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
  const aad=()=>enc.encode(name()+'|'+DEFAULT_ENDPOINT+'|cf-gemma4|session-v2');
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
  return Object.freeze({capable,name,save:session=>{const before=forgotten();return queue(async()=>{
   if(!capable()||!credential(session))throw Error('Accesso non ricordabile.');
   const key=await host.crypto.subtle.generateKey({name:'AES-GCM',length:256},false,['encrypt','decrypt']);
   const iv=host.crypto.getRandomValues(new Uint8Array(12));
   const cipher=await host.crypto.subtle.encrypt({name:'AES-GCM',iv,additionalData:aad()},key,enc.encode(session));
   await transaction('readwrite',store=>store.put({v:2,key,iv,cipher,consent:true,endpoint:DEFAULT_ENDPOINT,model:'cf-gemma4'},'current'));
   if(forgotten()!==before){await remove();throw Error('Accesso dimenticato durante la registrazione.');}
   tombstone(null);
  });},load:()=>queue(async()=>{
   if(!capable())return null;
   if(forgotten()){try{await remove();}catch{}return null;}
   const item=await transaction('readonly',store=>store.get('current'));
   if(!item)return null;
   try{
    if(item.v!==2||item.consent!==true||item.endpoint!==DEFAULT_ENDPOINT||item.model!=='cf-gemma4'||item.key?.extractable!==false||
       item.key?.algorithm?.name!=='AES-GCM'||item.key.algorithm.length!==256||item.iv?.byteLength!==12)throw Error('Dati di accesso non validi.');
    const session=decoder.decode(await host.crypto.subtle.decrypt({name:'AES-GCM',iv:item.iv,additionalData:aad()},item.key,item.cipher));
    if(!credential(session))throw Error('Codice non valido.');
    return {session,url:DEFAULT_ENDPOINT,model:'cf-gemma4',consent:true};
   }catch{await remove();return null;}
  }),clear:()=>{try{storage()?.removeItem(name()+':paused');}catch{}const token=String(Date.now())+':'+Math.random();tombstone(token);return queue(async()=>{if(capable())await remove();});}});
 }
 const usage=raw=>raw&&typeof raw==='object'?Object.fromEntries(['input_tokens','output_tokens','total_tokens'].filter(k=>Number.isSafeInteger(raw[k])&&raw[k]>=0&&raw[k]<=10000000).map(k=>[k,raw[k]])):null;
 function create({fetcher=g.fetch?.bind(g),status=()=>{},transition=()=>{},onInvalid=()=>{},onAccess=()=>{},onQuota=()=>{},onState=()=>{},vault=null,requireVerified=true,requirePublicApi=true,timeout=35000,clock=()=>Date.now(),schedule=(f,t)=>setTimeout(f,t),cancel=t=>clearTimeout(t),online=()=>g.navigator?.onLine!==false,visible=()=>g.document?.visibilityState!=='hidden'}={}){
  let attempted=false,lastUsage=null,lastLatency=null,lastError=null,lastNeurons=null,lastNeuronsEstimated=null,latestCall=null;
  let config=null,consented=false,paused=false,providerReady=false,adminSession=null,knownRole=null,generation=0,context=[],current=null,pending=null,statusPending=null,activationPending=null,verified=false,quota=null,quotaUntil=0,cooldownUntil=0,mode='offline',renewTimer=null,provisional=null;
  let state='red',statusText='Ignoranza Artificiale',deviceId=null;
  const opaque=new Map(),now=()=>clock();
  const nextUTC=()=>{const d=new Date(now());return Date.UTC(d.getUTCFullYear(),d.getUTCMonth(),d.getUTCDate()+1);};
  const requestOpts=(method,headers,body,signal)=>({method,headers,...(body===undefined?{}:{body:JSON.stringify(body)}),signal,credentials:'omit',cache:'no-store',redirect:'error',referrerPolicy:'no-referrer'});
  const urlFor=(base,path)=>{const u=new URL(base);u.pathname=path;return u.href;};
  const validQuota=q=>q&&q.limit===10000&&Number.isFinite(q.used)&&q.used>=0&&Number.isFinite(q.remaining)&&q.remaining>=0&&q.remaining<=10000&&Number.isFinite(q.reserved)&&q.reserved>=0&&q.reserved<=10000&&(q.available===undefined||Number.isFinite(q.available)&&q.available>=0&&q.available<=10000)&&typeof q.exhausted==='boolean'&&Number.isFinite(Date.parse(q.reset_at));
  const quotaText='Piergeremia ha chiuso i rubinetti.';
  const diagnostics=()=>({state,status:statusText,lastError,quota:quota?{...quota}:null,lastLatency,lastUsage:lastUsage?{...lastUsage}:null,lastAttempted:attempted,lastNeurons,lastNeuronsEstimated,lastCall:latestCall?{...latestCall,usage:latestCall.usage?{...latestCall.usage}:null}:null,providerEnabled:providerReady,verified,consent:consented&&!paused,role:knownRole});
  function update(s,label,error){state=s;statusText=label;if(error!==undefined)lastError=error;status(label);onState(diagnostics());}
  function emit(next){if(mode!==next){mode=next;transition(next);}}
  function reflect(){
   if(!consented||paused){update('red','Ignoranza Artificiale');emit('offline');return;}
   if(!online()){update('red','Ignoranza Artificiale · offline','Connessione assente.');emit('offline');return;}
   if(quotaUntil>now()){update('quota',quotaText);emit('quota');return;}
   if(verified&&providerReady&&!quotaUntil&&now()>=cooldownUntil){update('green','G.E.M.M.A.™ disponibile');emit('online');return;}
   update('yellow',statusPending?'G.E.M.M.A.™ · verifica in corso':'G.E.M.M.A.™ temporaneamente non disponibile');
  }
  function clearDialogue(){generation++;context=[];current=null;provisional=null;pending?.abort();pending=null;}
  function clearChecks(){statusPending?.abort();statusPending=null;activationPending?.abort();activationPending=null;cancel(renewTimer);renewTimer=null;}
  function access(next){knownRole=next;onAccess(next==='owner'&&adminSession?{request:adminRequest,isOwner:true}:null);}
  function clientId(){if(!deviceId)deviceId=randomId();return deviceId;}
  function setClientId(id){if(typeof id==='string'&&/^[A-Za-z0-9_-]{32,128}$/.test(id))deviceId=id;}
  function configure({url=DEFAULT_ENDPOINT,session=null,model='cf-gemma4',consent,client_id=null}={}){
   if(consent!==true||session!=null&&!credential(session)||!models.includes(model))throw Error('Consenso e modello validi sono necessari.');
   const next={url:endpoint(url),model};clearDialogue();clearChecks();opaque.clear();verified=false;access(null);quotaUntil=0;quota=null;cooldownUntil=0;config=next;consented=true;paused=false;providerReady=!requireVerified;adminSession=session;lastError=null;lastUsage=null;lastLatency=null;lastNeurons=null;lastNeuronsEstimated=null;latestCall=null;
   if(typeof client_id==='string'&&/^[A-Za-z0-9_-]{32,128}$/.test(client_id))deviceId=client_id;
   reflect();
  }
  function ensureConfig(){if(!config)config={url:endpoint(DEFAULT_ENDPOINT),model:'cf-gemma4'};return config;}
  function scheduleRecovery(delay=30000){
   cancel(renewTimer);renewTimer=null;
   if(!config||!consented||paused)return;
   const target=quotaUntil>now()?Math.max(500,quotaUntil-now()+500):Math.max(500,delay);
   renewTimer=schedule(async()=>{renewTimer=null;if(!config||!consented||paused)return;if(!online()||!visible()){scheduleRecovery(60000);return;}await checkStatus();},target);renewTimer?.unref?.();
  }
  function applyQuota(q){
   if(!validQuota(q))return false;
   if(quota){const oldReset=Date.parse(quota.reset_at),newReset=Date.parse(q.reset_at);if(newReset<oldReset||newReset===oldReset&&(quota.provider_exhausted===true&&q.provider_exhausted!==true||quota.provider_disabled===true&&q.provider_disabled!==true))return false;}
   quota=q;
   if(q.provider_disabled===true)providerReady=false;
   if(q.exhausted)quotaUntil=Math.max(now()+1000,Math.min(nextUTC()+5000,Date.parse(q.reset_at)));
   else quotaUntil=0;
   onQuota(q,knownRole??'guest',providerReady);
   return true;
  }
  function fail(message,{delay=30000,next='network',invalidate=true}={}){
   if(invalidate){providerReady=false;verified=false;}
   cooldownUntil=now()+delay;lastError=message;
   if(quotaUntil>now())reflect();else if(!online())reflect();else if(consented&&!paused){update('yellow','G.E.M.M.A.™ temporaneamente non disponibile',message);emit(next);}else reflect();
   scheduleRecovery(delay);
   return {error:message};
  }
  async function checkStatus({admin=false,force=false}={}){
   if(!config||(!consented||paused)&&!(admin&&adminSession))return null;
   if(!online()){reflect();return {error:'Dispositivo offline.'};}
   if(consented&&!paused&&quotaUntil>now()&&!admin&&!force){reflect();scheduleRecovery();return {role:knownRole??'guest',quota,provider_enabled:providerReady};}
   if(statusPending)return {error:'Verifica già in corso.'};
   const cfg=config,session=adminSession,controller=new AbortController();statusPending=controller;
   if(consented&&!paused&&state!=='green')update('yellow','G.E.M.M.A.™ · verifica in corso');
   const timer=setTimeout(()=>controller.abort(),8000);
   try{
    const headers={};if(session)headers.Authorization='Bearer '+session;
    const response=await fetcher(urlFor(cfg.url,'/status'),requestOpts('GET',headers,undefined,controller.signal));
    if(config!==cfg||statusPending!==controller||session!==adminSession)return null;
    if(response.status===401||response.status===403){
     if(session){adminSession=null;access(null);onInvalid('Sessione amministrativa non valida o revocata.');statusPending=null;if(consented&&!paused)return await checkStatus();reflect();return {error:'Sessione amministrativa non valida.'};}
     return fail('Servizio pubblico non ancora disponibile.');
    }
    const d=await response.json();if(config!==cfg||statusPending!==controller||session!==adminSession)return null;
    if(!response.ok)return fail(['disabled_free_plan_unverified','provider_disabled'].includes(d.error)?'Servizio disattivato: protezione del piano gratuito.':'Impossibile verificare il servizio.');
    if(d.model!=='cf-gemma4'||!['owner','guest'].includes(d.role)||!validQuota(d.quota)||requirePublicApi&&d.public_access!==true)return fail('Servizio pubblico non ancora aggiornato o risposta non valida.');
    // Never trust an unauthenticated upstream claim of ownership. Legacy
    // remembered guest sessions are discarded after consent migration.
    if(session&&d.role!=='owner'){adminSession=null;onInvalid('Il vecchio codice utente non è più necessario.');}
    access(d.role==='owner'&&session?'owner':'guest');
    verified=true;const previousProvider=providerReady;providerReady=d.provider_enabled===true&&d.provider_available!==false;cooldownUntil=0;
    if(!applyQuota(d.quota))providerReady=previousProvider;
    if(!providerReady&&!quotaUntil)lastError=d.provider_enabled!==true?'Servizio non abilitato dal fornitore.':'Servizio temporaneamente non disponibile.';
    const retry=Date.parse(d.retry_at);
    reflect();scheduleRecovery(providerReady?60000:Number.isFinite(retry)&&retry>now()?Math.min(60000,retry-now()+500):30000);
    return {role:knownRole,quota:quota??d.quota,provider_enabled:providerReady,variant:d.persona_variant,public_access:d.public_access===true};
   }catch{return config===cfg&&statusPending===controller?fail('Impossibile verificare il servizio: controlla la connessione.'):null;}
   finally{clearTimeout(timer);if(statusPending===controller)statusPending=null;}
  }
  async function activate({url=DEFAULT_ENDPOINT,code,model='cf-gemma4',consent=consented}={}){
   if(!activationCode(code)||!models.includes(model))throw Error('Inserisci il codice amministrativo valido.');
   if(!config){config={url:endpoint(url),model};consented=consent===true;}
   if(config.url!==endpoint(url))throw Error('Origine amministrativa non valida.');
   clearChecks();access(null);adminSession=null;
   const cfg=config,controller=new AbortController();activationPending=controller;const timer=setTimeout(()=>controller.abort(),8000);
   try{
    const response=await fetcher(urlFor(cfg.url,'/activate'),requestOpts('POST',{'Content-Type':'application/json','X-Geremia-Client':clientId()},{code:code.trim()},controller.signal));
    if(config!==cfg||activationPending!==controller)return null;
    const d=await response.json();if(config!==cfg||activationPending!==controller)return null;
    if(!response.ok||!credential(d.session)||d.role!=='owner')return {error:response.status===429?'Troppi tentativi. Riprova più tardi.':'Codice amministrativo non valido o servizio non disponibile.'};
    adminSession=d.session;return await checkStatus({admin:true,force:true});
   }catch{return config===cfg?{error:'Accesso amministrativo non riuscito. Controlla la connessione.'}:null;}
   finally{clearTimeout(timer);if(activationPending===controller)activationPending=null;if(consented&&!paused&&!renewTimer)scheduleRecovery();}
  }
  function disable(){clearDialogue();clearChecks();opaque.clear();consented=false;paused=false;verified=false;quotaUntil=0;quota=null;cooldownUntil=0;config=null;providerReady=false;adminSession=null;deviceId=null;access(null);lastError=null;lastUsage=null;lastLatency=null;lastNeurons=null;lastNeuronsEstimated=null;latestCall=null;reflect();}
  function pause(){clearDialogue();clearChecks();paused=true;verified=false;providerReady=false;lastError=null;reflect();}
  async function resume(){ensureConfig();consented=true;paused=false;cooldownUntil=0;reflect();return checkStatus();}
  function connectivity(available){if(!available){generation++;pending?.abort();pending=null;statusPending?.abort();statusPending=null;verified=false;providerReady=false;cancel(renewTimer);renewTimer=null;reflect();return;}if(consented&&!paused){cooldownUntil=0;reflect();void checkStatus();}}
  async function remember(){if(!vault?.capable()||!config||knownRole!=='owner'||!credential(adminSession)||config.url!==DEFAULT_ENDPOINT)throw Error('Verifica prima l’accesso amministrativo.');await vault.save(adminSession);}
  async function adminRequest(path,{method='GET',body}={}){
   if(!(config&&credential(adminSession)&&knownRole==='owner')||path!=='/admin/stats'||method!=='GET')throw Error('Operazione amministrativa non autorizzata.');
   const cfg=config,session=adminSession,controller=new AbortController(),timer=setTimeout(()=>controller.abort(),12000);
   try{
    const response=await fetcher(urlFor(cfg.url,path),requestOpts(method,{'Content-Type':'application/json',Authorization:'Bearer '+session},body,controller.signal));
    if(config!==cfg||adminSession!==session||knownRole!=='owner')throw Error('Sessione non più disponibile.');
    const d=await response.json();if(response.status===401||response.status===403){adminSession=null;access(null);onInvalid('Sessione amministrativa revocata o scaduta.');}
    if(!response.ok)throw Object.assign(Error('Operazione amministrativa non riuscita.'),{code:d.error,status:response.status});return d;
   }finally{clearTimeout(timer);}
  }
  function dropOwner(){adminSession=null;access(null);statusPending?.abort();statusPending=null;activationPending?.abort();activationPending=null;if(consented&&!paused)scheduleRecovery();}
  async function revoke(){
   const cfg=config,session=adminSession;dropOwner();
   if(!cfg||!session||!online())return false;
   const controller=new AbortController(),timer=setTimeout(()=>controller.abort(),4000);
   try{const response=await fetcher(urlFor(cfg.url,'/logout'),requestOpts('POST',{Authorization:'Bearer '+session,'Content-Type':'application/json'},{},controller.signal));return response.ok;}
   catch{return false;}finally{clearTimeout(timer);}
  }
  function restoreOwner(session){if(!credential(session))return null;ensureConfig();adminSession=session;return checkStatus({admin:true,force:true});}
  function localBoundary(){clearDialogue();attempted=false;lastUsage=null;lastLatency=null;lastNeurons=null;lastNeuronsEstimated=null;onState(diagnostics());}
  function readCharge(d){if(typeof d?.usage_cost_neurons==='number'&&Number.isFinite(d.usage_cost_neurons)&&d.usage_cost_neurons>=0&&d.usage_cost_neurons<=10000&&typeof d.usage_cost_estimated==='boolean'){lastNeurons=d.usage_cost_neurons;lastNeuronsEstimated=d.usage_cost_estimated;}}
  const safeLine=s=>typeof s==='string'&&s.trim()&&bytes(s)<=maxMessage&&!privateMarker.test(s)&&!(adminSession&&s.includes(adminSession));
  function recordVisiblePair({id,user,assistant}={}){
   if(!consented||paused||!id||!safeLine(user)||!safeLine(assistant)){clearDialogue();return;}
   if(current!==id){clearDialogue();current=id;}
   if(provisional&&provisional.id===id&&provisional.user===user)context.splice(-2);
   provisional=null;context=[...context,{role:'user',content:user},{role:'assistant',content:assistant}].slice(-8);
  }
  async function reply({id,text,regia,quiet=false,incognito=false,sceneContext=null,memoryContext=null}={}){
   attempted=false;lastUsage=null;lastLatency=null;lastNeurons=null;lastNeuronsEstimated=null;
   const narrative=typeof sceneContext==='string'&&sceneContext.length>0;
   const sceneSafe=narrative&&bytes(sceneContext)<=800&&!privateMarker.test(sceneContext)&&!(adminSession&&sceneContext.includes(adminSession));
   if(narrative&&!sceneSafe||!config||!consented||paused||incognito||!id||!safeLine(text)){localBoundary();return null;}
   if(!regia||!Number.isInteger(regia.turn)||!Number.isInteger(regia.total)||regia.total<3||regia.total>5||regia.turn<1||regia.turn>=regia.total||!beats.includes(regia.beat)||regia.beat==='chiusura'){localBoundary();return null;}
   if(!online()){reflect();return null;}
   if(quotaUntil){reflect();if(quotaUntil<=now()&&!statusPending){void checkStatus();}else if(!renewTimer)scheduleRecovery();return null;}
   if(now()<cooldownUntil)return null;
   if(requireVerified&&!verified||!providerReady){if(!statusPending&&!renewTimer)void checkStatus();return null;}
   if(current!==id){clearDialogue();current=id;}
   if(pending)return null;
   const epoch=generation,cfg=config,started=now(),controller=new AbortController();pending=controller;const t=setTimeout(()=>controller.abort(),timeout);
   let recent=[],length=bytes(text);
   for(let i=narrative?-1:context.length-1;i>=0&&recent.length<8;i-=2){const pair=context.slice(i-1,i+1);const n=pair.reduce((a,m)=>a+bytes(m.content),0);if(length+n>maxContext)break;recent.unshift(...pair);length+=n;}
   const messages=[...recent,{role:'user',content:text}];
   try{
    if(!opaque.has(id)){if(opaque.size>=256)opaque.delete(opaque.keys().next().value);opaque.set(id,randomId());}
    const request_id=randomId(),conversation_id=opaque.get(id),headers={'Content-Type':'application/json','X-Geremia-Client':clientId()};
    // No owner credentials are sent to the ordinary conversation endpoint.
    attempted=true;
    const response=await fetcher(cfg.url,requestOpts('POST',headers,{request_id,conversation_id,model:cfg.model,history:recent,message:text,context:narrative?sceneContext:'Conversazione ordinaria. Niente scene narrative autonome, mantieni il filo della richiesta.'+(typeof memoryContext==='string'&&bytes(memoryContext)<=220&&!privateMarker.test(memoryContext)&&!(adminSession&&memoryContext.includes(adminSession))?' '+memoryContext:''),regia:{turn:regia.turn,total:regia.total,beat:regia.beat}},controller.signal));
    if(epoch!==generation||config!==cfg)return null;
    lastLatency=Math.max(0,now()-started);
    if(!response.ok){
     let d={};try{d=await response.json();}catch{}if(epoch!==generation||config!==cfg)return null;
     lastUsage=usage(d.usage??d.metrics?.usage);readCharge(d);applyQuota(d.quota);
     if(response.status===429&&d.error==='quota_exhausted'&&d.limit==='shared'){
      if(!quotaUntil)quotaUntil=nextUTC();lastError='Quota giornaliera esaurita.';reflect();scheduleRecovery();
     }else if(response.status===429&&['quota_busy','quota_insufficient','rate_limited','busy','concurrent_limit','provider_busy'].includes(d.error)){
      if(quotaUntil>now()){reflect();scheduleRecovery();return null;}
      fail('Risorse temporaneamente insufficienti. Riprovo automaticamente.',{delay:Math.max(3,Math.min(60,Number(d.retry_after)||10))*1000,next:'busy'});
     }else if(response.status===503&&['disabled_free_plan_unverified','provider_disabled'].includes(d.error)){fail('Servizio disattivato: protezione del piano gratuito.');}
     else {const retry=Date.parse(d.retry_at);fail(response.status===401||response.status===403?'Servizio pubblico non disponibile.':'Errore temporaneo del servizio.',{delay:Number.isFinite(retry)&&retry>now()?Math.max(3000,Math.min(60000,retry-now()+500)):30000});}
     return null;
    }
    const raw=await response.text();if(epoch!==generation||config!==cfg)return null;if(raw.length>16000)throw Error('Risposta eccedente');
    const data=JSON.parse(raw);lastUsage=usage(data.usage);readCharge(data);if(typeof data.provider_enabled==='boolean')providerReady=data.provider_enabled&&data.provider_available!==false;applyQuota(data.quota);
    if(typeof data.text!=='string'||!data.text.trim()||data.text.length>maxMessage||privateMarker.test(data.text)||prohibitedReply.test(data.text)||(adminSession&&data.text.includes(adminSession))||!actions.includes(data.action)||data.model!==cfg.model)throw Error('Risposta non valida');
    if(g.GeremF10DLore&&!g.GeremF10DLore.modelCompatible(data.text,narrative?sceneContext:null))throw Error('Risposta narrativa non compatibile.');
    const result={text:data.text.trim(),action:narrative||quiet||['mini','draw'].includes(data.action)?'none':data.action,model:data.model,ms:lastLatency,usage:lastUsage};
    context=!narrative&&result.action==='none'?[...messages,{role:'assistant',content:result.text}].slice(-8):[];
    provisional=!narrative&&result.action==='none'?{id,user:text}:null;
    reflect();scheduleRecovery(providerReady?60000:15000);return result;
   }catch{if(epoch===generation){lastLatency=Math.max(0,now()-started);fail('Connessione non riuscita o risposta non valida.');}return null;}
   finally{clearTimeout(t);if(pending===controller)pending=null;if(epoch===generation&&attempted){latestCall={latency:lastLatency,usage:lastUsage?{...lastUsage}:null,neurons:lastNeurons,estimated:lastNeuronsEstimated};}onState(diagnostics());}
  }
  return Object.freeze({configure,setClientId,activate,disable,pause,resume,paused:()=>paused,revoke,dropOwner,restoreOwner,localBoundary,reply,checkStatus,remember,connectivity,recordVisiblePair,diagnostics,lastAttempted:()=>attempted,lastUsage:()=>lastUsage,available:()=>Boolean(config&&consented&&!paused&&online()&&providerReady&&(!requireVerified||verified)&&!quotaUntil&&now()>=cooldownUntil),verified:()=>verified,isOwner:()=>knownRole==='owner',enabled:()=>Boolean(config&&consented&&!paused),models});
 }
 function mount(){
  const get=id=>document.getElementById(id),panel=get('f10-online-settings'),status=get('f10-online-status'),role=get('f10-role'),consent=get('f10-consent'),remember=get('f10-remember'),forget=get('f10-forget'),ownerCode=get('f10-owner-code'),ownerLogin=get('f10-owner-login'),help=get('f10-remember-help');
  const dialog=get('f14b-consent-prompt')??get('f14b-consent-dialog'),diag=get('f14b-diagnostics'),indicator=get('f14b-engine-status');
  const vault=createVault();let rev=0,choice=null,savedOwner=false,pendingOwner=null,channel=null,ready=false,diagnosticsOn=false,lastRefresh=0;
  const st=()=>g.GeremPwaStorage??g.localStorage,key=s=>vault.name()+':f14b:'+s,read=k=>{try{return st()?.getItem(k)??null;}catch{return null;}},write=(k,v)=>{try{if(v===null)st()?.removeItem(k);else st()?.setItem(k,v);return true;}catch{return false;}};
  const display=(node,value)=>{if(node)node.textContent=value;};
  const notify=()=>{try{g.dispatchEvent(new CustomEvent('gerem-engine-status',{detail:{...api.diagnostics(),diagnosticsEnabled:diagnosticsOn}}));}catch{}};
  function render(d){
   display(status,d.status);if(indicator){indicator.dataset.state=d.state;indicator.textContent=d.state==='green'?'G.E.M.M.A.™ disponibile':d.state==='yellow'?(d.status.includes('verifica in corso')?'G.E.M.M.A.™ · verifica':'G.E.M.M.A.™ · non disponibile'):d.state==='quota'?'Piergeremia ha chiuso i rubinetti.':'Ignoranza Artificiale';indicator.title=d.status;indicator.setAttribute('aria-label',d.status);}
   const n=x=>Number.isFinite(x)?x.toLocaleString('it-IT',{maximumFractionDigits:3}):'—',q=d.quota;
   display(get('f14b-quota'),q?`${n(q.remaining)} / ${n(q.limit)} neuroni${q.usage_estimated?' (stima)':''}`:'Non verificata');
   const recent=d.lastCall??{usage:d.lastUsage,neurons:d.lastNeurons,estimated:d.lastNeuronsEstimated,latency:d.lastLatency};
   const haveTokens=recent.usage&&Object.keys(recent.usage).length>0;
   const tokens=haveTokens?Object.entries(recent.usage).map(([k,v])=>`${({input_tokens:'ingresso',output_tokens:'uscita',total_tokens:'totale'})[k]} ${n(v)}`).join(' · ')+' token (fornitore)':'Token non disponibili';
   const usageText=recent.neurons==null?tokens:`${n(recent.neurons)} neuroni (${recent.estimated?'stima':haveTokens?'conteggio da token del fornitore':'contabilità del Worker'}) · ${tokens}`;
   display(get('f14b-last-consumption'),usageText);display(get('f14b-last-latency'),recent.latency==null?'—':(recent.latency/1000).toFixed(2)+' s');display(get('f14b-last-error'),d.lastError??'Nessuno');
   display(get('f14b-diagnostic-status'),`${d.status}. ${q?`Quota: ${n(q.remaining)} / ${n(q.limit)} neuroni${q.usage_estimated?' (stima)':''}. `:''}${recent.latency!=null?'Ultima chiamata: '+(recent.latency/1000).toFixed(2)+' s. ':''}${recent.neurons!=null?'Consumo: '+n(recent.neurons)+' neuroni'+(recent.estimated?' (stima). ':haveTokens?' (da token del fornitore). ':' (contabilità del Worker). '):''}${d.lastError?'Ultimo errore: '+d.lastError:''}`);
   if(get('f14b-diagnostic-status'))get('f14b-diagnostic-status').hidden=!diagnosticsOn;document.documentElement?.classList.toggle('f14b-diagnostics-on',diagnosticsOn);
   display(role,d.role==='owner'?'Proprietario verificato (amministrazione, nessuna priorità).':choice==='yes'?'Accesso pubblico consentito. Nessun codice necessario.':'Ignoranza Artificiale.');
   notify();
  }
  function forgetOwner(message='Sessione amministrativa dimenticata.',broadcast=true){savedOwner=false;pendingOwner=null;write(key('owner-remembered'),null);if(remember)remember.checked=false;display(help,message);if(ownerCode)ownerCode.value='';if(broadcast)try{channel?.postMessage({type:'admin-forgotten'});}catch{}void vault.clear().catch(()=>display(help,'Impossibile svuotare l’archivio cifrato.'));}
  const api=create({vault,requireVerified:true,requirePublicApi:true,onState:render,transition:s=>g.GeremF10ACloseIA?.transition(s),onInvalid:message=>forgetOwner(message),onAccess:access=>g.GeremF13Admin?.setAccess(access)});
  function closePrompt(){if(!dialog)return;if(dialog.open&&typeof dialog.close==='function')dialog.close();else dialog.hidden=true;}
  function showPrompt(){if(!dialog||choice!==null)return;dialog.hidden=false;try{if(!dialog.open&&dialog.showModal)dialog.showModal();}catch{}}
  function ensureClient(){let id=read(key('client'));if(!/^[A-Za-z0-9_-]{32,128}$/.test(id??'')){id=randomId();write(key('client'),id);}return id;}
  function markOwnerRemembered(){savedOwner=true;write(key('owner-remembered'),'1');if(remember)remember.checked=true;display(help,'Sessione amministrativa ricordata e cifrata su questo dispositivo.');}
  async function verifyRemembered({consented=false}={}){const candidate=pendingOwner;if(!candidate)return null;pendingOwner=null;let result;
   if(consented){api.configure({...candidate,client_id:ensureClient(),consent:true});result=await api.checkStatus({admin:true});}
   else result=await api.restoreOwner(candidate.session);
   if(result&&api.isOwner())markOwnerRemembered();else if(result?.error&&!(result.error.includes('revocata')||result.error.includes('non valida'))){display(help,'Sessione amministrativa da verificare. Riprova quando torna il servizio.');}return result;
  }
  function applyChoice(next,{persist=true,broadcast=true}={}){
   rev++;choice=next;if(consent)consent.checked=choice==='yes';if(choice!==null)closePrompt();
   if(persist)write(key('consent'),choice);
   if(broadcast)try{channel?.postMessage({type:'consent',choice});}catch{}
   if(choice==='yes'){
    api.setClientId(ensureClient());if(pendingOwner)void verifyRemembered({consented:true});else if(!api.enabled()||!api.verified())void api.resume();
   }else api.pause();
   render(api.diagnostics());
  }
  if(consent){consent.checked=false;consent.onchange=()=>applyChoice(consent.checked?'yes':'no');}
  get('f10-enable')?.addEventListener('click',()=>applyChoice('yes'));
  get('f10-disable')?.addEventListener('click',()=>applyChoice('no'));
  get('f14b-consent-accept')?.addEventListener('click',()=>applyChoice('yes'));
  get('f14b-consent-decline')?.addEventListener('click',()=>applyChoice('no'));
  dialog?.addEventListener('cancel',e=>{e.preventDefault();applyChoice('no');});
  if(diag)diag.onchange=()=>{diagnosticsOn=diag.checked;write(key('diagnostics'),diagnosticsOn?'1':null);render(api.diagnostics());};
  get('f10-check')?.addEventListener('click',()=>{if(api.enabled())void api.checkStatus({force:true});else if(api.isOwner())void api.checkStatus({admin:true,force:true});});
  panel?.addEventListener('submit',e=>e.preventDefault());
  async function login(){
   const code=ownerCode?.value??'';if(ownerCode)ownerCode.value='';if(!code){if(pendingOwner){await verifyRemembered({consented:choice==='yes'});return;}const resumed=await api.checkStatus({admin:true,force:true});if(resumed&&api.isOwner()){display(help,'Accesso amministrativo verificato.');return;}if(resumed?.error){display(help,resumed.error);return;}}if(!activationCode(code)){display(help,'Inserisci un codice amministrativo valido.');return;}
   if(ownerLogin)ownerLogin.disabled=true;const mark=rev,wantsRemember=Boolean(remember?.checked);
   try{const result=await api.activate({code,consent:choice==='yes'});if(mark!==rev)return;if(!result||result.error||!api.isOwner()){display(help,result?.error??'Sessione amministrativa non verificata.');return;}
    display(help,'Accesso amministrativo verificato. Nessuna priorità di consumo.');if(wantsRemember){await api.remember();markOwnerRemembered();}
   }catch{display(help,'Accesso amministrativo non riuscito o non ricordabile.');}finally{if(ownerLogin)ownerLogin.disabled=false;}
  }
  ownerLogin?.addEventListener('click',login);
  forget?.addEventListener('click',async()=>{if(!g.confirm('Revocare e dimenticare questa sessione amministrativa?'))return;await api.revoke();forgetOwner();render(api.diagnostics());});
  if(remember){remember.disabled=!vault.capable();remember.onchange=async()=>{if(!remember.checked){savedOwner=false;pendingOwner=null;write(key('owner-remembered'),null);try{await vault.clear();display(help,'Sessione amministrativa non ricordata.');}catch{display(help,'Impossibile cancellare l’archivio cifrato.');}}else if(api.isOwner()){try{await api.remember();markOwnerRemembered();}catch{remember.checked=false;}}};}
  g.addEventListener('online',()=>api.connectivity(true));g.addEventListener('offline',()=>api.connectivity(false));
  document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='visible'&&api.enabled()&&Date.now()-lastRefresh>15000){lastRefresh=Date.now();void api.checkStatus();}});
  g.addEventListener('storage',e=>{if(!ready||!e.key)return;if(e.key===key('consent')||e.key.endsWith(key('consent'))){const v=read(key('consent'));if(v!==choice&&['yes','no'].includes(v))applyChoice(v,{persist:false,broadcast:false});else if(v===null&&choice!==null){api.disable();choice=null;if(consent)consent.checked=false;render(api.diagnostics());showPrompt();}}});
  void (async()=>{
   try{await g.GeremPwaBoot;const mark=rev;ready=true;
    diagnosticsOn=read(key('diagnostics'))==='1';if(diag)diag.checked=diagnosticsOn;
    if(typeof BroadcastChannel==='function'){channel=new BroadcastChannel(vault.name()+':f14b');channel.onmessage=e=>{if(e.data?.type==='consent'&&['yes','no'].includes(e.data.choice)&&e.data.choice!==choice)applyChoice(e.data.choice,{persist:false,broadcast:false});if(e.data?.type==='consent'&&e.data.choice==='reset'){api.disable();choice=null;if(consent)consent.checked=false;diagnosticsOn=false;if(diag)diag.checked=false;render(api.diagnostics());showPrompt();}if(e.data?.type==='admin-forgotten'){api.dropOwner();forgetOwner(undefined,false);}};}
    const prior=read(key('consent')),wasPaused=read(vault.name()+':paused')==='1';const restored=await vault.load().catch(()=>null);if(mark!==rev)return;
    const initial=['yes','no'].includes(prior)?prior:wasPaused?'no':restored?.consent===true?'yes':null;
    if(restored)pendingOwner=restored;
    if(initial!==null)applyChoice(initial,{broadcast:false});else showPrompt();
    // Legacy paused access is not a request to contact the server. Keep the
    // encrypted record intact until affirmative consent or explicit owner login.
    if(initial!=='yes'&&pendingOwner){if(read(key('owner-remembered'))==='1')await verifyRemembered();else display(help,'Accesso precedente conservato. Per verificarlo come amministratore, premi Accedi senza inserire un nuovo codice.');}
    render(api.diagnostics());
   }catch{render(api.diagnostics());showPrompt();}
  })();
  return Object.freeze({...api,diagnosticsEnabled:()=>diagnosticsOn,disable:()=>{rev++;api.disable();choice=null;write(key('consent'),null);write(key('diagnostics'),null);write(key('client'),null);diagnosticsOn=false;try{channel?.postMessage({type:'consent',choice:'reset'});}catch{}if(diag)diag.checked=false;if(consent)consent.checked=false;forgetOwner();render(api.diagnostics());showPrompt();}});
 }
 g.GeremF10Online=Object.freeze({create,mount,endpoint,privateMarker,models,DEFAULT_ENDPOINT,createVault});
 if(typeof module==='object')module.exports=g.GeremF10Online;
})(globalThis);
