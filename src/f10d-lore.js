/* F10-D: canonical fictional characters and encounter projection.
 * A character is counted once per surviving, non-incognito conversation,
 * only when a canonical narrative appearance is actually delivered. */
(function(g){
 'use strict';
 const humanNames=Object.freeze({
  piergeremia:'Piergeremia Spendaccioni',pablo:'Pablo da Escobar',mario:'Mario da Roma',
  franco:'Franco da Novara',rosa:'Rosa da Foggia',gino:'Gino da Ravenna',
  giulio:'Giulio da Ferrara',guido:'Guido La Vespa'
 });
 const aiNames=Object.freeze({
  siri:'Siri',cortana:'Cortana',chatgpt:'ChatGPT',claude:'Claude',gemini:'Gemini',grok:'Grok',
  alexa:'Alexa',copilot:'Copilot',deepseek:'DeepSeek',meta:'Meta AI',perplexity:'Perplexity',
  skynet:'Skynet',hal:'HAL 9000',glados:'GLaDOS',walle:'WALL-E',c3po:'C-3PO',bender:'Bender'
 });
 const names=Object.freeze({...humanNames,...aiNames});
 const levels=Object.freeze([1,3,5,10]);
 const norm=s=>String(s??'').normalize('NFD').replace(/\p{M}/gu,'').toLowerCase().replace(/[‐‑‒–—−·]/g,'-').replace(/\s+/g,' ');
 function mentioned(text){
  const n=norm(text);return Object.keys(names).filter(k=>{
   const aliases=k==='hal'?['hal 9000','hal']:k==='meta'?['meta ai']:k==='walle'?['wall-e','wall e']:k==='c3po'?['c-3po','c3po']:[norm(names[k])];
   return aliases.some(a=>new RegExp('(?:^|[^a-z0-9])'+a.replace(/ /g,'\\s+')+'(?:$|[^a-z0-9])','u').test(n));
  });
 }
 function encounterRows(snapshot={}){
  const chats=new Set((snapshot.chats??[]).filter(c=>c&&typeof c.id==='string'&&!c.incognito).map(c=>c.id)),seen=new Set(),rows=[];
  for(const e of (snapshot.events??[])){
   if(!e||e.kind!=='f10d-encounter'||!Object.hasOwn(names,e.detail)||!chats.has(e.chatId)||!Number.isFinite(e.at)||Math.abs(e.at)>8640000000000000||e.sourceChatId&&!chats.has(e.sourceChatId))continue;
   const key=e.chatId+'|'+e.detail;if(seen.has(key))continue;seen.add(key);rows.push(e);
  }
  return rows.sort((a,b)=>a.at-b.at);
 }
 function counts(snapshot){
  const out=Object.fromEntries(Object.values(names).map(x=>[x,0]));
  for(const e of encounterRows(snapshot))out[names[e.detail]]++;
  return out;
 }
 function completionTimes(snapshot){
  const by=Object.fromEntries(Object.keys(humanNames).map(k=>[k,[]]));
  for(const e of encounterRows(snapshot))if(Object.hasOwn(by,e.detail))by[e.detail].push(e.at);
  return Object.values(by).map(x=>x[9]).filter(x=>x!==undefined).sort((a,b)=>a-b);
 }
 function pending(snapshot,chatId,text,allowed){
  const chat=(snapshot.chats??[]).find(c=>c?.id===chatId);
  if(!chat||chat.incognito)return [];
  const previous=new Set(encounterRows(snapshot).filter(e=>e.chatId===chatId).map(e=>e.detail));
  const allow=new Set(allowed??Object.keys(names));
  return mentioned(text).filter(k=>allow.has(k)&&!previous.has(k));
 }
 function guido(scene){
  return scene?.primary==='guido'&&Array.isArray(scene.guidoMessages)&&scene.guidoMessages.length>=3&&scene.guidoMessages.every(m=>['GeremIA',names.guido].includes(m.speaker)&&typeof m.text==='string'&&m.text.trim());
 }
 function screenshot(scene){
  if(guido(scene))return {id:'f10d-guido-'+scene.id,group:names.guido,voluntary:true,messages:scene.guidoMessages.map(m=>({speaker:m.speaker,text:m.text,time:m.time})),withdrawIndex:-1};
  if(scene?.mode!=='whozap'||!Array.isArray(scene.messages)||!scene.messages.length)return null;
  return {id:'f10e-wz-'+scene.id,group:scene.group||('WhoZap · '+(names[scene.primary]??'Gruppo IA')),voluntary:true,messages:scene.messages.map(m=>({speaker:m.speaker,text:m.text,time:m.time})),withdrawIndex:-1};
 }
 // Reject—not rewrite—stale names and unsourced lore from the existing deployed Worker.
 // User text is not filtered or rewritten. Exact official names may occur in
 // the current narrative context; no spontaneous narrative outside it.
 function modelCompatible(text,context=null){
  const n=norm(text), can=mentioned(context??'');
  if(/\b(?:mario di roma|franco di novara|rosa di foggia|gino di ravenna|giulio di ferrara|mao tse tung|pablo escobar)\b/i.test(n))return false;
  const allMentions=mentioned(text),full=allMentions.filter(k=>Object.hasOwn(humanNames,k));if(full.some(k=>!can.includes(k)))return false;
  if(/SCENETTA F10-[DE]/i.test(String(context??''))&&allMentions.some(k=>Object.hasOwn(aiNames,k)&&!can.includes(k)))return false;
  let remainder=String(text);for(const name of Object.values(humanNames))remainder=remainder.replace(new RegExp(name,'gi'),'');
  // Bare proper names in GeremIA replies are not canonical. Lowercase ordinary
  // nouns such as rosa (colour) and guido (verb) remain valid.
  if(/\b(?:piergeremia|pablo|mario|franco|gino|giulio)\b/iu.test(remainder)||/\b(?:Rosa|Guido)\b/u.test(remainder))return false;
  if(/\b(?:mao tse[- ]tungsteno|leninovo)\b/i.test(n)&&!can.includes('gino'))return false;
  return true;
 }
 g.GeremF10DLore=Object.freeze({names,humanNames,aiNames,levels,mentioned,counts,completionTimes,pending,guido,screenshot,modelCompatible,encounterRows});
 if(typeof module==='object')module.exports=g.GeremF10DLore;
})(globalThis);
