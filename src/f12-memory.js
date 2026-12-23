/* F12 — Personal memory is an opt-in local projection of surviving sources.
 * No generated claim is stored as a fact; no raw messages leave this module. */
(function(g){
 'use strict';
 const norm=s=>String(s??'').normalize('NFD').replace(/\p{M}/gu,'').toLowerCase().replace(/[’']/g,' ').replace(/[^\p{L}\p{N}\s]/gu,' ').replace(/\s+/g,' ').trim();
 const safeFacts=new Set(['name','nickname','food','drink','music','hobby','preference','pet']);
 const kinds={dislike:'grudge',model:'grudge',insult:'grudge',compliment:'compliment',like:'compliment',absence:'return','f12-hide':'hidden'};
 const label={dislike:'dislike',model:'cambio di modello',insult:'provocazione',compliment:'complimento',like:'like',absence:'ritorno dopo un’assenza','f12-hide':'conversazione rimossa dalla lista'};
 const sensitivity=t=>Boolean(g.GeremF6C?.sensitive?.(t)||g.GeremF10Online?.privateMarker?.test?.(t)||/\b(?:salute|malattia|violenz|suicid|diagnosi|password|codice fiscale|indirizzo|iban|telefono|email|trauma|abuso|morte|lutto|religion|politic|sessual|disabil)\w*/i.test(String(t)));
 const hash=s=>{let h=2166136261;for(const c of String(s)){h^=c.codePointAt(0);h=Math.imul(h,16777619);}return h>>>0;};
 const valid=(snapshot,chatId=null)=>snapshot?.memoryEnabled!==false&&snapshot?.chats?.some(c=>c.id===chatId&&!c.incognito);
 const bank=k=>g.GeremF12Content?.[k]??[];
 function pick(k,key){const rows=bank(k);return rows.length?rows[hash(key+'|'+k)%rows.length]:null;}
 function projection(s,chatId=null){
  if(!s||s.memoryEnabled===false||chatId&&!valid(s,chatId))return {events:[],facts:[],counts:{},nickname:null};
  const ids=new Set((s.chats??[]).filter(c=>!c.incognito).map(c=>c.id));
  const events=(s.events??[]).filter(e=>ids.has(e.chatId)&&(!e.sourceChatId||ids.has(e.sourceChatId))&&Object.hasOwn(kinds,e.kind)&&e.at>=(s.progress?.f12MemoryEpoch??0));
  const facts=(s.facts??[]).filter(f=>ids.has(f.chatId)&&safeFacts.has(f.kind)&&!sensitivity(f.value));
  const counts={};for(const e of events)counts[e.kind]=(counts[e.kind]??0)+1;
  const name=facts.filter(f=>f.kind==='nickname'||f.kind==='name').sort((a,b)=>b.at-a.at)[0];
  const nickname=name?.kind==='nickname'?name.value:counts.dislike>=3?'Pollice ribelle':counts.model>=3?'Turista dei modelli':counts.compliment>=3?'Sponsor dell’ego':counts.insult>=3?'Reclamo ambulante':null;
  return {events,facts,counts,nickname};
 }
 function read(s,chatId,raw,{turn=0}={}){
  if(!valid(s,chatId)||sensitivity(raw))return null;
  const p=projection(s,chatId),q=norm(raw),history=p.events.filter(e=>e.chatId!==chatId);
  let group=null,kind=null;
  if(/\b(?:ti ricordi|ricordi|ricordavi|cosa ricordi|che cosa sai|che sai)\b/.test(q)){
   if(/\b(?:dislike|pollice giu|critiche|mi odi|insult|modello|tradit)\w*/.test(q))group='grudge';
   else if(/\b(?:like|complimenti|complimento|apprezz)\w*/.test(q))group='compliment';
   else if(/\b(?:chat|conversazion)\w*.*\b(?:nascost|rimoss|archiviat)\w*/.test(q))group='hidden';
   else if(/\b(?:soprannome|come mi chiami)\b/.test(q))group='nickname';
   else if(/\b(?:prima|passat|ieri|altre chat|precedent|di me)\w*/.test(q))group='fact';
  }
  if(!group&&/\b(?:che soprannome|dammi un soprannome|come mi chiameresti|come mi chiami)\b/.test(q))group='nickname';
  if(!group&&/^(?:ciao|eccomi|sono tornat[oa]|buongiorno|buonasera)$/.test(q)&&history.length){
   const last=history.at(-1),draw=hash(chatId+'|'+turn+'|'+last.id)%100;
   if(Date.now()-last.at>3*86400000)group='return';
   else if(draw<20&&history.some(e=>kinds[e.kind]==='grudge'))group='grudge';
   else if(draw>=20&&draw<30&&history.some(e=>kinds[e.kind]==='compliment'))group='compliment';
  }
  if(!group&&/\b(?:sei ripetitivo|ti ripeti|sempre le stesse|me l hai gia detto)\b/.test(q)){
   const seen=new Map();for(const c of s.chats.filter(c=>!c.incognito))for(const m of c.messages??[]){if(m.role!=='assistant'||m.synthetic||m.at<(s.progress?.f12MemoryEpoch??0)||sensitivity(m.text)||norm(m.text).length<8)continue;const n=norm(m.text);if(seen.has(n)){const line=pick('repeat',chatId+turn+n);return line?{text:line,sourceChatId:seen.get(n),group:'repeat'}:null;}seen.set(n,c.id);}
  }
  if(!group)return null;
  if(group==='nickname'){
   const f=p.facts.filter(f=>f.kind==='nickname').at(-1);if(f)return {text:'Mi hai chiesto di chiamarti '+f.value+'. '+(pick('nickname',chatId+turn)||'Non farmelo ripetere.'),sourceChatId:f.chatId,group};
   if(!p.nickname)return null;const source=p.events.filter(e=>kinds[e.kind]==='grudge'||kinds[e.kind]==='compliment').at(-1);
   return source?{text:'Ti battezzo '+p.nickname+'. '+(pick('nickname',chatId+turn)||'Non farmelo ripetere.'),sourceChatId:source.chatId,group}:null;
  }
  if(group==='fact'){
   const f=p.facts.filter(f=>f.chatId!==chatId).at(-1);if(!f)return null;
   const field={name:'nome',nickname:'soprannome',food:'cibo',drink:'bevanda',music:'musica',hobby:'passatempo',preference:'preferenza',pet:'animale'}[f.kind];
   return {text:'Ho conservato un ricordo dichiarato: '+field+' — '+f.value+'. '+(pick('fact',chatId+turn)||'Non dirmi che lo hai dimenticato tu.'),sourceChatId:f.chatId,group};
  }
  const eligible=group==='return'||group==='repeat'?history:history.filter(e=>kinds[e.kind]===group);
  const e=eligible.at(-1);if(!e)return null;
  const line=pick(group,chatId+'|'+turn+'|'+e.id);
  if(!line)return null;
  return {text:'Ricordo '+label[e.kind]+' del '+new Date(e.at).toLocaleDateString('it-IT')+'. '+line,sourceChatId:e.chatId,group};
 }
 function dossier(s){
  const p=projection(s),rows=p.events.slice().reverse().slice(0,100);
  return rows.map(e=>({id:e.id,chatId:e.chatId,at:e.at,trace:label[e.kind],note:pick('dossier',e.id+'|'+e.kind)??'Ho preso nota. Non significa che mi interessi.'}));
 }
 function safeContext(s,chatId){
  if(!valid(s,chatId))return '';
  const p=projection(s,chatId),prior=p.events.filter(e=>e.chatId!==chatId),groups=new Set(prior.map(e=>kinds[e.kind]));
  // Only booleans about application interactions, never raw personal facts, counts or quotes.
  const allowed=['grudge','compliment','return'].filter(k=>groups.has(k));
  return allowed.length?'Interazioni pregresse nell’app (solo categorie, non fatti personali): '+allowed.map(k=>({grudge:'critiche',compliment:'apprezzamenti',return:'ritorni'}[k])).join(', ')+'. Non inventare eventi.':'';
 }
 g.GeremF12Memory=Object.freeze({projection,read,dossier,safeContext,pick,sensitivity});
 if(typeof module==='object')module.exports=g.GeremF12Memory;
})(globalThis);
