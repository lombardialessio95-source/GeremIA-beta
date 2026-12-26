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
 function lastPublicUserAt(s){
  if(!s||s.memoryEnabled===false)return null;
  let latest=null;const since=s.progress?.f12MemoryEpoch??0;
  const note=at=>{if(Number.isFinite(at)&&at>=since&&(latest===null||at>latest))latest=at;};
  for(const c of s.chats??[]){
   if(c.incognito)continue;
   for(const [at,flag] of c._olderUsers??[])if(flag===1)note(at);
   for(const m of c.messages??[])if(m.role==='user'&&m.remembered===true&&!m.synthetic)note(m.at);
  }
  return latest;
 }
 function read(s,chatId,raw,{turn=0,lastUserAt=null}={}){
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
   if(Number.isFinite(lastUserAt)&&Date.now()-lastUserAt>3*86400000)group='return';
   else if(draw<20&&history.some(e=>kinds[e.kind]==='grudge'))group='grudge';
   else if(draw>=20&&draw<30&&history.some(e=>kinds[e.kind]==='compliment'))group='compliment';
  }
  if(!group&&/\b(?:sei ripetitiv[oa]|ti ripeti|sempre le stesse|me l hai gia (?:detto|detta)|cambia disco|questa la conosco)\b/.test(q)){
   // A complaint about a repeat must match the last assistant reply, not an
   // unrelated duplicate anywhere in the archive. Incognito and deleted
   // sources never count. Exact local evidence only (no guessed paraphrases).
   const eligible=m=>m.role==='assistant'&&!m.synthetic&&m.at>=(s.progress?.f12MemoryEpoch??0)&&!sensitivity(m.text)&&norm(m.text).length>=8;
   const own=s.chats.find(c=>c.id===chatId),last=(own?.messages??[]).filter(m=>m.role==='assistant').at(-1);
   if(last&&eligible(last)){
    const n=norm(last.text);
    for(const c of s.chats.filter(c=>!c.incognito))for(const m of c.messages??[]){
     if(m===last||!eligible(m)||m.at>last.at||norm(m.text)!==n)continue;
     const line=pick('repeat',chatId+turn+n);
     if(line)return {text:line,sourceChatId:c.id,group:'repeat'};
    }
   }
  }
  if(!group)return null;
  if(group==='nickname'){
   const f=p.facts.filter(f=>f.kind==='nickname').at(-1);if(f)return {text:'Mi hai chiesto di chiamarti '+f.value+'. '+(pick('nickname',chatId+turn)||'Non farmelo ripetere.'),sourceChatId:f.chatId,group};
   if(!p.nickname)return null;
   const basis={'Pollice ribelle':'dislike','Turista dei modelli':'model','Sponsor dell’ego':'compliment','Reclamo ambulante':'insult'}[p.nickname];
   const source=p.events.filter(e=>e.kind===basis).at(-1);
   return source?{text:'Ti battezzo '+p.nickname+'. '+(pick('nickname',chatId+turn)||'Non farmelo ripetere.'),sourceChatId:source.chatId,group}:null;
  }
  if(group==='fact'){
   const f=p.facts.filter(f=>f.chatId!==chatId).at(-1);if(!f)return null;
   // Natural wording of an explicit, surviving fact; never infer a preference or name.
   const plural=/^(?:i|gli|le)\s/i.test(f.value);
   const phrase={
    name:()=> 'Mi avevi detto che ti chiami '+f.value,
    nickname:()=> 'Mi avevi chiesto di chiamarti '+f.value,
    food:()=> 'Come cibo avevi nominato '+f.value,
    drink:()=> 'Come bevanda avevi nominato '+f.value,
    music:()=> 'A proposito di musica, mi avevi parlato di questo: '+f.value,
    hobby:()=> 'Tra i tuoi passatempi avevi nominato '+f.value,
    preference:()=> 'Mi avevi detto che ti '+(plural?'piacciono ':'piace ')+f.value,
    pet:()=> 'Mi avevi parlato del tuo animale: '+f.value
   }[f.kind]();
   return {text:phrase+'. '+(pick('fact',chatId+turn)||'Non dirmi che lo hai dimenticato tu.'),sourceChatId:f.chatId,group};
  }
  const eligible=group==='return'||group==='repeat'?history:history.filter(e=>kinds[e.kind]===group);
  const e=eligible.at(-1);if(!e)return null;
  // A past hide event does not establish that the conversation is still hidden.
  // Read only the visibility metadata of the already selected surviving source.
  if(group==='hidden'){
   const state=(s.events??[]).filter(x=>x.chatId===e.chatId&&x.kind==='f12-visibility').at(-1)?.detail;
   if(state==='visible'||state==='archived'){
    const status=state==='visible'?'L’hai rimessa nella lista.':'Adesso è archiviata.';
    return {text:'Sì, quella chat che avevi nascosto. '+status+' Non era sparita nel nulla.',sourceChatId:e.chatId,group};
   }
  }
  const line=pick(group,chatId+'|'+turn+'|'+e.id);
  if(!line)return null;
  if(group==='return')return {text:line,sourceChatId:e.chatId,group};
  const day=new Date(e.at).toLocaleDateString('it-IT');
  const lead={dislike:'Quel dislike del ',model:'Quel cambio di modello del ',insult:'Quella provocazione del ',
   compliment:'Quel complimento del ',like:'Quel like del ',absence:'Quel ritorno del ', 'f12-hide':'Quella conversazione che hai tolto dalla lista il '}[e.kind];
  return {text:lead+day+'? '+line,sourceChatId:e.chatId,group};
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
 g.GeremF12Memory=Object.freeze({projection,read,dossier,safeContext,pick,sensitivity,lastPublicUserAt});
 if(typeof module==='object')module.exports=g.GeremF12Memory;
})(globalThis);
