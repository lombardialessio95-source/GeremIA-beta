/* F13 optional G.E.M.M.A. transport: activation exchanges single-use codes for revocable sessions. */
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
 function create({fetcher=g.fetch?.bind(g),status=()=>{},transition=()=>{},onInvalid=()=>{},onAccess=()=>{},onQuota=()=>{},vault=null,requireVerified=false,timeout=35000,clock=()=>Date.now(),schedule=(f,t)=>setTimeout(f,t),cancel=t=>clearTimeout(t)}={}){
  let attempted=false,lastUsage=null;
  let config=null,paused=false,providerReady=false,knownRole=null,generation=0,context=[],current=null,pending=null,statusPending=null,activationPending=null,verified=false,role=null,quota=null,quotaUntil=0,providerDisabledUntil=0,cooldownUntil=0,mode='offline',renewTimer=null;
  const opaque=new Map();
  const now=()=>clock();
  const nextUTC=()=>{const d=new Date(now());return Date.UTC(d.getUTCFullYear(),d.getUTCMonth(),d.getUTCDate()+1);};
  const requestOpts=(method,headers,body,signal)=>({method,headers,...(body===undefined?{}:{body:JSON.stringify(body)}),signal,credentials:'omit',cache:'no-store',redirect:'error',referrerPolicy:'no-referrer'});
  const urlFor=(base,path)=>{const u=new URL(base);u.pathname=path;return u.href;};
  const validQuota=q=>q&&q.limit===10000&&Number.isFinite(q.used)&&q.used>=0&&Number.isFinite(q.remaining)&&q.remaining>=0&&q.remaining<=10000&&Number.isFinite(q.reserved)&&q.reserved>=0&&q.reserved<=10000&&(q.available===undefined||Number.isFinite(q.available)&&q.available>=0&&q.available<=10000)&&typeof q.exhausted==='boolean'&&Number.isFinite(Date.parse(q.reset_at));
  const quotaText='Quota condivisa esaurita · Ignoranza Artificiale';
  function emit(next){if(mode!==next){mode=next;transition(next);}}
  function clear(auth=false){generation++;context=[];current=null;pending?.abort();pending=null;if(auth){statusPending?.abort();statusPending=null;activationPending?.abort();activationPending=null;cancel(renewTimer);renewTimer=null;opaque.clear();}}
  function access(next){role=next;if(next)knownRole=next;onAccess(next==='owner'?{request:adminRequest,isOwner:true}:null);}
  function configure({url,session,model,consent}){
   if(consent!==true||!credential(session)||!models.includes(model))throw Error('Consenso, modello e sessione valida sono necessari.');
   const next={url:endpoint(url),session,model};clear(true);verified=false;access(null);quotaUntil=0;providerDisabledUntil=0;quota=null;cooldownUntil=0;config=next;paused=false;providerReady=!requireVerified;knownRole=null;status('Accesso G.E.M.M.A.™ da verificare');emit('offline');
  }
  function scheduleRenew(delay=0){
   cancel(renewTimer);renewTimer=null;
   const renewAt=Math.max(quotaUntil,providerDisabledUntil);
   if(!config||paused||!renewAt)return;
   renewTimer=schedule(async()=>{renewTimer=null;if(!config||paused)return;
    if(g.navigator?.onLine===false){scheduleRenew(60000);return;}
    const result=await checkStatus();if(config&&(quotaUntil||providerDisabledUntil)&&(!result||result.error))scheduleRenew(60000);
   },Math.max(delay,renewAt-now()+500,500));
   renewTimer?.unref?.();
  }
  function applyQuota(q){
   if(!validQuota(q))return false;
   // An in-flight status/response from before the provider's final signal
   // cannot undo that day's confirmed exhaustion or paid-plan refusal.
   if(quota){
    const oldReset=Date.parse(quota.reset_at),newReset=Date.parse(q.reset_at);
    if(newReset<oldReset||newReset===oldReset&&(quota.provider_exhausted===true&&q.provider_exhausted!==true||quota.provider_disabled===true&&q.provider_disabled!==true))return false;
   }
   quota=q;
   const renewAt=Math.max(now()+1000,Math.min(nextUTC()+5000,Date.parse(q.reset_at)));
   if(q.provider_disabled===true){providerReady=false;providerDisabledUntil=renewAt;}
   else providerDisabledUntil=0;
   onQuota(q,role,providerReady);
   if(q.exhausted){quotaUntil=renewAt;status(quotaText);emit('quota');}
   else if(quotaUntil){quotaUntil=0;if(providerReady){status('Quota ripristinata · G.E.M.M.A.™');emit('online');}}
   if(quotaUntil||providerDisabledUntil)scheduleRenew();
   else{cancel(renewTimer);renewTimer=null;}
   return true;
  }
  async function activate({url,code,model='cf-gemma4',consent}={}){
   if(consent!==true||!activationCode(code)||!models.includes(model))throw Error('Inserisci il codice aziendale e acconsenti al trattamento online.');
   const base=endpoint(url);clear(true);verified=false;access(null);quota=null;quotaUntil=0;providerDisabledUntil=0;cooldownUntil=0;config=null;
   const epoch=generation,controller=new AbortController();activationPending=controller;const timer=setTimeout(()=>controller.abort(),8000);
   status('Attivazione G.E.M.M.A.™…');
   try{
    const response=await fetcher(urlFor(base,'/activate'),requestOpts('POST',{'Content-Type':'application/json'},{code:code.trim()},controller.signal));
    if(epoch!==generation||activationPending!==controller)return null;
    const d=await response.json();if(epoch!==generation||activationPending!==controller)return null;
    if(!response.ok||!credential(d.session)||!['owner','guest'].includes(d.role))return {error:response.status===429?'Troppi tentativi. Riprova più tardi.':response.status===401||response.status===403?'Codice non valido, già utilizzato o servizio non autorizzato.':'Attivazione non riuscita. Verifica il codice e il servizio.'};
    configure({url:base,session:d.session,model,consent:true});return await checkStatus();
   }catch{return epoch===generation?{error:'Attivazione non riuscita. Controlla la connessione o chiedi un codice sostitutivo.'}:null;}
   finally{clearTimeout(timer);if(activationPending===controller)activationPending=null;}
  }
  async function checkStatus(){
   if(!config||paused)return null;
   if(g.navigator?.onLine===false){status('Offline · Ignoranza Artificiale');return {error:'Dispositivo offline.'};}
   if(statusPending)return {error:'Verifica già in corso.'};
   const cfg=config,controller=new AbortController();statusPending=controller;
   const timer=setTimeout(()=>controller.abort(),8000);
   try{
    const response=await fetcher(urlFor(cfg.url,'/status'),requestOpts('GET',{Authorization:'Bearer '+cfg.session},undefined,controller.signal));
    if(config!==cfg||statusPending!==controller)return null;
    if(response.status===401||response.status===403)return invalid('Sessione revocata, scaduta o non autorizzata. Richiedi un nuovo codice.');
    const d=await response.json();if(config!==cfg||statusPending!==controller)return null;
    if(!response.ok){
     if(['disabled_free_plan_unverified','provider_disabled'].includes(d.error)){providerReady=false;if(quota&&role)onQuota(quota,role,false);status('Ignoranza Artificiale · servizio disattivato');emit('network');return {error:'Servizio non abilitato. Sessione conservata.'};}
     return {error:'Stato del servizio non disponibile.'};
    }
    if(d.model!=='cf-gemma4'||!['owner','guest'].includes(d.role)||!validQuota(d.quota))throw Error('Stato non valido');
    verified=true;const previousProvider=providerReady;providerReady=d.provider_enabled===true;cooldownUntil=0;access(d.role);if(!applyQuota(d.quota))providerReady=previousProvider;
    if(!providerReady){status('Ignoranza Artificiale · servizio disattivato');emit('network');}
    else if(!quotaUntil){status('Accesso verificato · G.E.M.M.A.™');emit('online');}
    return {role:d.role,quota:quota??d.quota,provider_enabled:providerReady,variant:d.persona_variant};
   }catch{return config===cfg&&statusPending===controller?{error:'Impossibile verificare il servizio: controlla la connessione.'}:null;}
   finally{clearTimeout(timer);if(statusPending===controller)statusPending=null;}
  }
  function disable(){clear(true);verified=false;access(null);quotaUntil=0;providerDisabledUntil=0;quota=null;cooldownUntil=0;config=null;paused=false;providerReady=false;knownRole=null;status('Offline · Ignoranza Artificiale');emit('offline');}
  function pause(){if(!config)return;clear(true);paused=true;verified=false;access(null);status('Offline · Ignoranza Artificiale');emit('offline');}
  async function resume(){if(!config)return null;paused=false;return checkStatus();}
  function invalid(message){disable();onInvalid(message);return {error:message};}
  async function remember(){
   if(!vault?.capable()||!config||!verified||config.url!==DEFAULT_ENDPOINT)throw Error('Verifica prima un accesso valido al Worker previsto.');
   await vault.save(config.session);
  }
  async function adminRequest(path,{method='GET',body}={}){
   if(!(verified&&config&&role==='owner')||!['/admin/stats','/admin/invites','/admin/invites/replace','/admin/invites/revoke','/admin/sessions/revoke'].includes(path)||!['GET','POST','DELETE'].includes(method))throw Error('Operazione amministrativa non autorizzata.');
   if(path==='/admin/invites'&&typeof body?.nickname==='string'&&/(?:act|sess)_[A-Za-z0-9_-]{43}/i.test(body.nickname))throw Error('Non inserire un codice aziendale nel soprannome.');
   const cfg=config,controller=new AbortController(),timer=setTimeout(()=>controller.abort(),12000);
   try{
    const response=await fetcher(urlFor(cfg.url,path),requestOpts(method,{'Content-Type':'application/json',Authorization:'Bearer '+cfg.session},body,controller.signal));
    if(config!==cfg||!verified||role!=='owner')throw Error('Sessione non più disponibile.');
    const d=await response.json();if(response.status===401)invalid('Sessione revocata o scaduta.');
    if(!response.ok)throw Object.assign(Error('Operazione amministrativa non riuscita.'),{code:d.error,status:response.status});return d;
   }finally{clearTimeout(timer);}
  }
  async function revoke(){
   const cfg=config;disable();if(!cfg||g.navigator?.onLine===false)return false;
   const controller=new AbortController(),timer=setTimeout(()=>controller.abort(),4000);
   try{const response=await fetcher(urlFor(cfg.url,'/logout'),requestOpts('POST',{Authorization:'Bearer '+cfg.session,'Content-Type':'application/json'},{},controller.signal));return response.ok;}
   catch{return false;}finally{clearTimeout(timer);}
  }
  function localBoundary(){clear();if(config&&!paused)status(quotaUntil?quotaText:'Risposta locale · nessun invio al servizio');}
  async function reply({id,text,regia,quiet=false,incognito=false,sceneContext=null,memoryContext=null}={}){
   attempted=false;lastUsage=null;
   const narrative=typeof sceneContext==='string'&&sceneContext.length>0;
   const sceneSafe=narrative&&bytes(sceneContext)<=800&&!privateMarker.test(sceneContext)&&(!config||!sceneContext.includes(config.session));
   if(narrative&&!sceneSafe||!config||paused||incognito||!id||typeof text!=='string'||!text.trim()||bytes(text)>maxMessage||privateMarker.test(text)||text.includes(config.session)){localBoundary();return null;}
   if(!regia||!Number.isInteger(regia.turn)||!Number.isInteger(regia.total)||regia.total<3||regia.total>5||regia.turn<1||regia.turn>=regia.total||!beats.includes(regia.beat)||regia.beat==='chiusura'){localBoundary();return null;}
   if(requireVerified&&(!verified||g.navigator?.onLine===false)){localBoundary();status('Offline · accesso non verificato');emit('network');return null;}
   if(!providerReady){status('Ignoranza Artificiale · servizio disattivato o non verificato');return null;}
   if(quotaUntil){status(quotaText);if(now()>=quotaUntil&&!statusPending&&!renewTimer)scheduleRenew();return null;}
   if(now()<cooldownUntil)return null;
   if(current!==id){clear();current=id;}
   if(pending)return null;
   const epoch=generation,cfg=config,started=now(),controller=new AbortController();pending=controller;
   const t=setTimeout(()=>controller.abort(),timeout);
   let recent=[],length=bytes(text);
   for(let i=narrative?-1:context.length-1;i>=0&&recent.length<8;i-=2){const pair=context.slice(i-1,i+1);const n=pair.reduce((a,m)=>a+bytes(m.content),0);if(length+n>maxContext)break;recent.unshift(...pair);length+=n;}
   const messages=[...recent,{role:'user',content:text}];status('G.E.M.M.A.™ · elaborazione in corso…');
   try{
    if(!opaque.has(id)){if(opaque.size>=256)opaque.delete(opaque.keys().next().value);opaque.set(id,randomId());}
    const request_id=randomId(),conversation_id=opaque.get(id);
    attempted=true;
    const response=await fetcher(cfg.url,requestOpts('POST',{'Content-Type':'application/json','Authorization':'Bearer '+cfg.session},{request_id,conversation_id,model:cfg.model,history:recent,message:text,context:narrative?sceneContext:'Conversazione ordinaria. Niente scene narrative autonome, mantieni il filo della richiesta.'+(typeof memoryContext==='string'&&bytes(memoryContext)<=220&&!privateMarker.test(memoryContext)&&!memoryContext.includes(cfg.session)?' '+memoryContext:''),regia:{turn:regia.turn,total:regia.total,beat:regia.beat}},controller.signal));
    if(epoch!==generation||config!==cfg)return null;
    if(response.status===401||response.status===403){invalid('Sessione revocata, scaduta o non autorizzata.');return null;}
    if(!response.ok){
     let d={};try{d=await response.json();}catch{}if(epoch!==generation||config!==cfg)return null;
     lastUsage=usage(d.usage??d.metrics?.usage);
     if(response.status===503&&['disabled_free_plan_unverified','provider_disabled'].includes(d.error)){providerReady=false;if(!applyQuota(d.quota)&&quota&&role)onQuota(quota,role,false);status('Ignoranza Artificiale · servizio disattivato');emit('network');return null;}
     if(response.status===429&&d.error==='quota_exhausted'&&d.limit==='shared'){
      if(!applyQuota(d.quota)||!quotaUntil){quotaUntil=nextUTC();status(quotaText);emit('quota');scheduleRenew();}
     }else if(response.status===429&&['quota_busy','quota_insufficient'].includes(d.error)){
      applyQuota(d.quota);if(quotaUntil)return null;cooldownUntil=now()+Math.max(3,Math.min(60,Number(d.retry_after)||10))*1000;
      status('Risorse temporaneamente insufficienti · risposta locale');emit('busy');
     }else{applyQuota(d.quota);if(quotaUntil)return null;cooldownUntil=now()+15000;status('Servizio temporaneamente non disponibile · risposta locale');emit('network');}
     context=[];return null;
    }
    const raw=await response.text();if(epoch!==generation||config!==cfg)return null;if(raw.length>16000)throw Error('Risposta eccedente');
    const data=JSON.parse(raw);lastUsage=usage(data.usage);applyQuota(data.quota);
    if(typeof data.text!=='string'||!data.text.trim()||data.text.length>maxMessage||privateMarker.test(data.text)||prohibitedReply.test(data.text)||data.text.includes(cfg.session)||!actions.includes(data.action)||data.model!==cfg.model)throw Error('Risposta non valida');
    if(g.GeremF10DLore&&!g.GeremF10DLore.modelCompatible(data.text,narrative?sceneContext:null))throw Error('Risposta narrativa non compatibile.');
    const result={text:data.text.trim(),action:narrative||quiet||['mini','draw'].includes(data.action)?'none':data.action,model:data.model,ms:now()-started,usage:lastUsage};
    context=!narrative&&result.action==='none'?[...messages,{role:'assistant',content:result.text}].slice(-8):[];
    if(!quotaUntil){if(providerReady){status('G.E.M.M.A.™ · '+(result.ms/1000).toFixed(1)+' s');emit('online');}else{status('Ignoranza Artificiale · servizio disattivato');emit('network');}}return result;
   }catch{if(epoch===generation){context=[];if(!quotaUntil){cooldownUntil=now()+15000;status('Connessione non riuscita · risposta locale');emit('network');}}return null;}
   finally{clearTimeout(t);if(pending===controller)pending=null;}
  }
  return Object.freeze({configure,activate,disable,pause,resume,paused:()=>paused,revoke,localBoundary,reply,checkStatus,remember,lastAttempted:()=>attempted,lastUsage:()=>lastUsage,available:()=>Boolean(config&&!paused&&providerReady&&(!requireVerified||verified&&g.navigator?.onLine!==false)&&!quotaUntil&&now()>=cooldownUntil),verified:()=>verified,isOwner:()=>knownRole==='owner',enabled:()=>Boolean(config&&!paused),models});
 }
 function mount(){
  const panel=document.getElementById('f10-online-settings'),status=document.getElementById('f10-online-status'),get=id=>document.getElementById(id);
  const role=get('f10-role'),url=get('f10-url'),invite=get('f10-invite'),consent=get('f10-consent'),remember=get('f10-remember'),forget=get('f10-forget');
  const help=get('f10-remember-help'),vault=createVault();let rev=0,channel=null,saved=false,lastRefresh=0;
  const setPaused=x=>{try{const st=g.GeremPwaStorage??g.localStorage;if(x)st.setItem(vault.name()+':paused','1');else st.removeItem(vault.name()+':paused');}catch{}};
  const isPaused=()=>{try{return (g.GeremPwaStorage??g.localStorage).getItem(vault.name()+':paused')==='1';}catch{return false;}};
  function modeLabel(s){if(/^Risposta locale|^G\.E\.M\.M\.A\.™ · elaborazione/.test(s))return;const base=get('model-select')?.querySelector('option[value=base]');if(base)base.textContent=/^G\.E\.M\.M\.A|^Accesso verificato|^Quota ripristinata/.test(s)?'G.E.M.M.A.™':'Ignoranza Artificiale';}
  url.value=DEFAULT_ENDPOINT;url.readOnly=!localApp();invite.value='';consent.checked=false;if(remember)remember.checked=false;
  let configured=true;try{endpoint(url.value);}catch{configured=false;}
  modeLabel('offline');
  if(!configured){get('f10-enable').disabled=true;get('f10-check').disabled=true;status.textContent='Ignoranza Artificiale · gateway F13 non configurato';}
  function showRemember(message=''){if(help&&message)help.textContent=message;if(remember){remember.disabled=!vault.capable()||!configured;remember.checked=saved||remember.checked;}if(forget)forget.hidden=false;}
  function forgetAccess({message='Modalità Ignoranza Artificiale attiva.',notify=true,revoke=false}={}){
   const mark=++rev;const remote=revoke?api.revoke():Promise.resolve(false);if(!revoke)api.disable();invite.value='';consent.checked=false;saved=false;if(remember)remember.checked=false;
   setPaused(false);role.textContent=message;if(notify)try{channel?.postMessage({type:'forget'});}catch{}
   void vault.clear().then(async()=>{const revoked=await remote;if(mark===rev&&help)help.textContent=revoked?'Sessione revocata e dimenticata. Richiedi un nuovo codice.':'Accesso dimenticato su questo dispositivo. L’amministratore può revocare le sessioni residue.';},()=>{if(mark===rev&&help)help.textContent='Sessione chiusa, ma non ho potuto cancellare l’archivio cifrato: rimuovi i dati del sito dal browser prima di riaprire.';});
  }
  const api=create({vault,requireVerified:true,status:s=>{status.textContent=s;modeLabel(s);},transition:s=>window.GeremF10ACloseIA?.transition(s),onInvalid:message=>forgetAccess({message}),onAccess:access=>window.GeremF13Admin?.setAccess(access),onQuota:(quota,role,provider_enabled)=>{if(role)describe({role,quota,provider_enabled});}});
  function describe(result){
   if(!result)return; if(result.error){role.textContent=result.error;return;}
   const q=result.quota,fmt=v=>v.toLocaleString('it-IT',{maximumFractionDigits:3}),identity=result.role==='owner'?'Proprietario verificato (amministrazione, nessuna priorità).':'Invitato verificato.';
   role.textContent=identity+' Quota unica: '+fmt(q.remaining)+' neuroni residui su '+fmt(q.limit)+'; '+fmt(q.reserved)+' riservati alle richieste in corso. '+(q.usage_estimated?'Conteggio prudenziale stimato. ':'')+(result.provider_enabled?'':'Servizio non abilitato: sessione conservata. ')+'Rinnovo alle 00:00 UTC.';
  }
  async function check(mark=rev,{force=false}={}){
   if(!api.enabled()||!configured)return null;
   if(!force&&Date.now()-lastRefresh<15000)return null;
   lastRefresh=Date.now();const result=await api.checkStatus();if(mark!==rev)return null;describe(result);return result?.error?null:result;
  }
  async function saveAccess(mark){
   try{await api.remember();if(mark!==rev)return;saved=true;if(remember)remember.checked=true;showRemember('Accesso cifrato ricordato su questo dispositivo. Puoi revocarlo quando vuoi.');}
   catch{if(mark!==rev)return;saved=false;if(remember)remember.checked=false;showRemember('Non è stato possibile ricordare la sessione. Vale soltanto fino alla chiusura.');}
  }
  url.onchange=()=>{if(remember){let available=false;try{available=endpoint(url.value)===DEFAULT_ENDPOINT&&vault.capable();}catch{}remember.disabled=!available;if(!available)remember.checked=false;}};
  get('f10-check').onclick=async()=>{const mark=rev;if(await check(mark,{force:true})&&mark===rev&&remember?.checked&&!saved)await saveAccess(mark);};
  panel.addEventListener('submit',e=>e.preventDefault());
  get('f10-enable').onclick=async()=>{
   const code=invite.value;invite.value='';
   if(!code&&api.paused()&&consent.checked){setPaused(false);const result=await api.resume();describe(result);return;}
   if(!configured||!activationCode(code)||!consent.checked){status.textContent='Codice aziendale valido e consenso necessari.';return;}
   setPaused(false);const mark=++rev,wantsRemember=Boolean(remember?.checked)&&url.value===DEFAULT_ENDPOINT;get('f10-enable').disabled=true;saved=false;
   // Clear previous local vault; never store the activation code.
   let eraseOk=true;try{await vault.clear();}catch{eraseOk=false;if(remember)remember.checked=false;showRemember('Archivio accesso non disponibile: sessione soltanto.');}
   try{if(mark!==rev)return;const result=await api.activate({url:url.value,code,model:get('f10-model').value,consent:consent.checked});if(mark!==rev)return;describe(result);if(result?.error)status.textContent=result.error;if(result&&!result.error&&eraseOk&&wantsRemember&&remember?.checked)await saveAccess(mark);}
   catch(e){if(mark===rev)status.textContent=e.message;}
   finally{get('f10-enable').disabled=!configured;}
  };
  get('f10-disable').onclick=()=>{api.pause();setPaused(true);role.textContent='Ignoranza Artificiale attiva. Premi ATTIVA G.E.M.M.A.™ per riutilizzare la sessione.';};consent.onchange=()=>{if(!consent.checked)forgetAccess();};if(forget)forget.onclick=()=>{if(!g.confirm('Revocare e dimenticare questa sessione? Per rientrare occorrerà un nuovo codice. Le sessioni amministrative richiedono la procedura di recupero.'))return;forgetAccess({revoke:true});};
  if(remember)remember.onchange=async()=>{if(!remember.checked){rev++;saved=false;try{await vault.clear();showRemember('Accesso non ricordato. La sessione corrente resta attiva fino alla chiusura.');}catch{forgetAccess({message:'Sessione chiusa: impossibile cancellare l’accesso ricordato.'});}}else if(api.verified())await saveAccess(rev);};
  window.addEventListener('online',()=>{lastRefresh=0;if(api.enabled())void check(rev,{force:true});});
  document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='visible'&&api.enabled())void check(rev);});
  showRemember(vault.capable()?'Ricorda solo se il dispositivo è tuo: la sessione è cifrata nel browser, fuori dal backup. Gli aggiornamenti conservano l’accesso. La cifratura non protegge da chi controlla il browser.':'Memorizzazione sicura non disponibile: sessione soltanto.');
  void (async()=>{
   try{await window.GeremPwaBoot;const mark=rev;
    if(vault.capable()&&typeof BroadcastChannel==='function'){channel=new BroadcastChannel(vault.name());channel.onmessage=e=>{if(e.data?.type==='forget')forgetAccess({notify:false});};}
    const restored=await vault.load();if(!restored||mark!==rev||api.enabled()||!configured)return;
    api.configure(restored);saved=true;consent.checked=true;if(remember)remember.checked=true;showRemember('Accesso cifrato ricordato su questo dispositivo. Puoi revocarlo quando vuoi.');if(isPaused()){api.pause();role.textContent='Ignoranza Artificiale attiva. Premi ATTIVA G.E.M.M.A.™ per riutilizzare la sessione.';}else await check(mark,{force:true});
   }catch{showRemember('La sessione non è stata recuperata. Richiedi un nuovo codice aziendale.');}
  })();return api;
 }
 g.GeremF10Online=Object.freeze({create,mount,endpoint,privateMarker,models,DEFAULT_ENDPOINT,createVault});
 if(typeof module==='object')module.exports=g.GeremF10Online;
})(globalThis);
