/* F10-LAB: optional remote transport. No credentials, archive or consent in persistent storage. */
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
 function endpoint(raw){
  const u=new URL(String(raw).trim());
  const remote=u.protocol==='https:'&&u.hostname.endsWith('.workers.dev')&&u.hostname.split('.').length>=4&&!u.port;
  const local=['localhost','127.0.0.1'].includes(u.hostname)&&u.protocol==='http:';
  if(!(remote||local)||u.username||u.password||u.search||u.hash||!['/','/chat'].includes(u.pathname))throw Error('Indirizzo Worker non valido.');
  u.pathname='/chat';return u.href;
 }
 function create({fetcher=g.fetch?.bind(g),status=()=>{},transition=()=>{},timeout=35000}={}){
  let config=null, generation=0, context=[], current=null, pending=null, quotaUntil=0,quotaLabel='',mode='offline';
  function emit(next){if(mode!==next){mode=next;transition(next);}}
  function clear(){generation++;context=[];current=null;pending?.abort();pending=null;}
  function configure({url,invite,model,consent}){
   if(consent!==true||typeof invite!=='string'||invite.trim().length<16||invite.length>256||!models.includes(model))throw Error('Consenso, modello e codice invito valido sono necessari.');
   const next={url:endpoint(url),invite:invite.trim(),model};clear();quotaUntil=0;quotaLabel='';config=next;status('Accesso online da verificare · Gemma 4');emit('offline');
  }
  async function checkStatus(){
   if(!config)return null;
   const epoch=generation,cfg=config, controller=new AbortController();
   const timer=setTimeout(()=>controller.abort(),8000);
   try{
    const url=new URL(cfg.url);url.pathname='/status';
    const response=await fetcher(url.href,{method:'GET',headers:{Authorization:'Bearer '+cfg.invite},signal:controller.signal,credentials:'omit',cache:'no-store',redirect:'error',referrerPolicy:'no-referrer'});
    if(epoch!==generation||config!==cfg)return null;
    const d=await response.json();
    if(!response.ok){
     if(response.status===401){disable();return {error:'Codice non riconosciuto dal servizio.'};}
     if(response.status===403){disable();return {error:'Questa origine non è autorizzata. Apri la PWA privata autorizzata.'};}
     if(['disabled_free_plan_unverified','provider_disabled'].includes(d.error)){disable();return {error:'Servizio non attivato o piano gratuito non verificato.'};}
     return {error:'Stato del servizio non disponibile.'};
    }
    const valid=d.model==='cf-gemma4'&&['owner','guest'].includes(d.role)&&Number.isSafeInteger(d.shared_remaining)&&d.shared_remaining>=0&&
     (d.role==='owner'?d.daily_limit===null&&d.remaining===null:d.daily_limit===60&&Number.isInteger(d.remaining)&&d.remaining>=0&&d.remaining<=60);
    if(!valid)throw Error('Stato non valido');
    const exhausted=d.shared_remaining===0||d.role==='guest'&&d.remaining===0;
    if(exhausted){const now=new Date();quotaUntil=Date.UTC(now.getUTCFullYear(),now.getUTCMonth(),now.getUTCDate()+1);quotaLabel=d.shared_remaining===0?'Quota condivisa esaurita · risparmio cerebrale F9-E':'Quota ospite esaurita · risparmio cerebrale F9-E';status(quotaLabel);emit('quota');}
    if(!exhausted)status('Accesso verificato · Gemma 4');
    return {role:d.role,remaining:d.remaining,shared:d.shared_remaining,variant:d.persona_variant};
   }catch{return {error:'Impossibile verificare il servizio: controlla la connessione.'};}
   finally{clearTimeout(timer);}
  }
  function disable(){clear();quotaUntil=0;quotaLabel='';config=null;status('Offline · F9-E');emit('offline');}
  function localBoundary(){clear();if(config)status(quotaUntil>Date.now()?quotaLabel:'Risposta locale · nessun invio al servizio');}
  async function reply({id,text,regia,quiet=false,incognito=false}={}){
   if(!config||incognito||!id||typeof text!=='string'||!text.trim()||bytes(text)>maxMessage||privateMarker.test(text)){localBoundary();return null;}
   if(!regia||!Number.isInteger(regia.turn)||!Number.isInteger(regia.total)||regia.total<3||regia.total>5||regia.turn<1||regia.turn>=regia.total||!beats.includes(regia.beat)||regia.beat==='chiusura'){localBoundary();return null;}
   if(quotaUntil>Date.now()){status(quotaLabel);emit('quota');return null;}
   if(current!==id){clear();current=id;}
   if(pending)return null;
   const epoch=generation, cfg=config, started=Date.now();
   const controller=new AbortController();pending=controller;
   const t=setTimeout(()=>controller.abort(),timeout);
   let recent=[],length=bytes(text);
   for(let i=context.length-1;i>=0&&recent.length<8;i-=2){
    const pair=context.slice(i-1,i+1);
    const n=pair.reduce((a,m)=>a+bytes(m.content),0);
    if(length+n>maxContext)break;
    recent.unshift(...pair);length+=n;
   }
   const messages=[...recent,{role:'user',content:text}];
   status('Online · elaborazione in corso…');
   try{
    const response=await fetcher(cfg.url,{method:'POST',headers:{'Content-Type':'application/json','Authorization':'Bearer '+cfg.invite},body:JSON.stringify({model:cfg.model,history:recent,message:text,regia:{turn:regia.turn,total:regia.total,beat:regia.beat}}),signal:controller.signal,credentials:'omit',cache:'no-store',redirect:'error',referrerPolicy:'no-referrer'});
    if(epoch!==generation||config!==cfg)return null;
    if(!response.ok){
     let quota=null;
     if(response.status===429){try{const d=await response.json();if(d.error==='quota_exhausted'&&['guest','shared'].includes(d.limit))quota=d.limit;}catch{}}
     if(quota){const d=new Date();quotaUntil=Date.UTC(d.getUTCFullYear(),d.getUTCMonth(),d.getUTCDate()+1);
      quotaLabel=quota==='guest'?'Quota ospite esaurita · risparmio cerebrale F9-E':'Quota condivisa esaurita · risparmio cerebrale F9-E';
      status(quotaLabel);emit('quota');
     }else{status('Servizio non disponibile · risposta F9-E');emit('network');}
     context=[];return null;
    }
    const raw=await response.text();
    if(raw.length>16000)throw Error('Risposta eccedente');
    const data=JSON.parse(raw);
    if(typeof data.text!=='string'||!data.text.trim()||data.text.length>maxMessage||prohibitedReply.test(data.text)||!actions.includes(data.action)||data.model!==cfg.model)throw Error('Risposta non valida');
    const result={text:data.text.trim(),action:quiet||['mini','draw'].includes(data.action)?'none':data.action,model:data.model,ms:Date.now()-started,usage:data.usage??null};
    context=result.action==='none'?[...messages,{role:'assistant',content:result.text}].slice(-8):[];
    status('Online · Gemma 4 · '+(result.ms/1000).toFixed(1)+' s');emit('online');return result;
   }catch{if(epoch===generation){status('Connessione non riuscita · risposta F9-E');emit('network');context=[];}return null;}
   finally{clearTimeout(t);if(pending===controller)pending=null;}
  }
  return Object.freeze({configure,disable,localBoundary,reply,checkStatus,enabled:()=>Boolean(config),models});
 }
 function mount(){
  const panel=document.getElementById('f10-online-settings'), status=document.getElementById('f10-online-status');
  const get=id=>document.getElementById(id);
  const api=create({status:s=>{status.textContent=s;},transition:s=>window.GeremF10ACloseIA?.transition(s)});
  const role=get('f10-role');
  async function check(){
   const result=await api.checkStatus();
   if(!result){role.textContent='Nessun accesso verificato.';return;}
   if(result.error){role.textContent=result.error;return;}
   const balance=result.role==='owner'?'Proprietario verificato · nessun limite ospite.':'Ospite verificato · '+result.remaining+' richieste del limite individuale ancora disponibili.';
   role.textContent=balance+' Riserva condivisa del server: '+result.shared+' neuroni riservabili. Può esaurirsi prima del limite individuale.';
  }
  get('f10-check').onclick=check;
  panel.addEventListener('submit',e=>{e.preventDefault();});
  get('f10-enable').onclick=async()=>{try{api.configure({url:get('f10-url').value,invite:get('f10-invite').value,model:get('f10-model').value,consent:get('f10-consent').checked});get('f10-invite').value='';await check();}catch(e){status.textContent=e.message;}};
  get('f10-disable').onclick=()=>{api.disable();get('f10-consent').checked=false;get('f10-invite').value='';role.textContent='Nessun accesso verificato.';};
  get('f10-consent').onchange=e=>{if(!e.target.checked){api.disable();role.textContent='Nessun accesso verificato.';}};
  return api;
 }
 g.GeremF10Online=Object.freeze({create,mount,endpoint,privateMarker,models});
 if(typeof module==='object')module.exports=g.GeremF10Online;
})(globalThis);
