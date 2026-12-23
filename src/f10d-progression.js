/* F10-D narrative progression. Pure, local, data-driven prerequisites.
 * Future characters can extend GeremF10DLore.names and the canonical schema;
 * the selection/validation logic does not hard-code eight personalities. */
(function(g){
 'use strict';
 const LEVELS=Object.freeze(['Presentazione','Familiarità','Complicità','Veterano']);
 const MIN=Object.freeze([0,1,3,5]);
 const KEY=/^[a-z][a-z0-9-]{0,40}$/;
 const intents=new Set(['curiosity','surprise','disbelief','amusement','accusation','report','complicity','explanation','indifference','contradiction','shift','repeat','provocation','refusal']);
 const names=()=>g.GeremF10DLore?.names??{};
 const empty=()=>({level:1,known:[],familiarity:{},events:[],secrets:[],decisions:[]});
 const spec=scene=>scene?.progression??empty();
 function history(events=[],chats=null,{incognito=false}={}){
  const validIds=chats?new Set(chats.filter(c=>c&&typeof c.id==='string'&&!c.incognito).map(c=>c.id)):null;
  const counts=Object.fromEntries(Object.keys(names()).map(k=>[k,0])),met=new Set(),starts=new Map(),decisions=new Map(),secrets=new Map();
  if(incognito)return {counts,starts,decisions,secrets};
  const rows=events.filter(e=>e&&typeof e.chatId==='string'&&Number.isFinite(e.at)&&Math.abs(e.at)<=8640000000000000&&(!validIds||validIds.has(e.chatId)&&(!e.sourceChatId||validIds.has(e.sourceChatId))));
  const liveSceneByChat=new Map();
  for(const e of rows){
   if(e.kind==='f10d-encounter'&&Object.hasOwn(counts,e.detail)){
    const k=e.chatId+'|'+e.detail;if(!met.has(k)){met.add(k);counts[e.detail]++;}
   }else if(e.kind==='f10c-turn'){
    const a=g.GeremF10C?.unpack(e.detail);if(!a||a.id==='none'||a.mode!=='scene'||!g.GeremF10C?.find(a.id))continue;
    if(a.stage==='start'&&!liveSceneByChat.has(e.chatId)){
      const scene=g.GeremF10C.find(a.id);
      if(!eligible(scene,{counts,starts,decisions,secrets}))continue;
      liveSceneByChat.set(e.chatId,{id:a.id,turn:a.turn,at:e.at,done:Boolean(g.GeremF10C?.autoScene?.(scene))});starts.set(a.id,e.chatId);
    }else{
      const previous=liveSceneByChat.get(e.chatId);
      if(!previous||previous.done||previous.id!==a.id||a.turn<=previous.turn||e.at<previous.at)continue;
      if(['step','end'].includes(a.stage)&&intents.has(a.intent))decisions.set(a.id+'|'+a.intent,e.chatId);
      if(['step','end','stop'].includes(a.stage)){previous.turn=a.turn;previous.at=e.at;previous.done=a.stage!=='step';}
    }
   }else if(e.kind==='f10d-secret'){
    const match=/^([a-z][a-z0-9-]{0,40}):(5|10)$/.exec(String(e.detail));
    if(match){const [,slug,raw]=match,at=Number(raw);
      if(Object.hasOwn(counts,slug)&&counts[slug]>=at&&met.has(e.chatId+'|'+slug))secrets.set(slug+':'+at,e.chatId);
    }
   }
  }
  return {counts,starts,decisions,secrets};
 }
 function levelFor(slug,h){
  const n=h?.counts?.[slug]??0;return n>=5?4:n>=3?3:n>=1?2:1;
 }
 function eligible(scene,h){
  if(!scene||!h||!scene.progression)return false;const r=spec(scene),p=scene.primary;
  if(!Number.isInteger(r.level)||r.level<1||r.level>4)return false;
  if(p&&(!Object.hasOwn(h.counts,p)||h.counts[p]<MIN[r.level-1]))return false;
  if(!(r.known??[]).every(k=>(h.counts[k]??0)>=1))return false;
  if(!Object.entries(r.familiarity??{}).every(([k,n])=>Object.hasOwn(h.counts,k)&&h.counts[k]>=n))return false;
  if(!(r.events??[]).every(id=>h.starts.has(id)))return false;
  if(!(r.decisions??[]).every(x=>h.decisions.has(x.sceneId+'|'+x.intent)))return false;
  if(!(r.secrets??[]).every(x=>h.secrets.has(x.slug+':'+x.at)))return false;
  return true;
 }
 function referenceSource(scene,h){
  const r=spec(scene);for(const d of r.decisions??[]){const source=h.decisions.get(d.sceneId+'|'+d.intent);if(source)return source;}
  for(const e of r.events??[]){const source=h.starts.get(e);if(source)return source;}
  for(const x of r.secrets??[]){const source=h.secrets.get(x.slug+':'+x.at);if(source)return source;}
  return null;
 }
 function knownSecret(snapshot,slug,at){
  if(!Object.hasOwn(names(),slug)||![5,10].includes(at))return null;
  const rows=g.GeremF10DLore?.encounterRows(snapshot).filter(e=>e.detail===slug)??[];
  if(rows.length<at)return null;
  const h=history(snapshot.events,snapshot.chats);
  if(h.secrets.has(slug+':'+at))return null;
  return rows[at-1].chatId;
 }
 function eligibleWhoZap(id,h){
  const required=g.GeremF10DLoreStories?.characterByWhoZap?.[id]??[];
  // Auxiliary leaks must not introduce a human character before a proper
  // presentation. Independent IA groups retain their previous behavior.
  return required.every(slug=>(h?.counts?.[slug]??0)>=1);
 }
 function validateGraph(catalog){
  const map=new Map(catalog.map(x=>[x.id,x])),errors=[],graph=new Map(),registry=names();
  const validSlug=k=>typeof k==='string'&&KEY.test(k)&&Object.hasOwn(registry,k);
  for(const s of catalog){
   const r=s.progression;
   if(!r||!Number.isInteger(r.level)||r.level<1||r.level>4){errors.push(s.id+': level');continue;}
   if(!Array.isArray(r.known)||!r.known.every(validSlug)||!r.familiarity||typeof r.familiarity!=='object'||
     !Object.entries(r.familiarity).every(([k,n])=>validSlug(k)&&Number.isSafeInteger(n)&&n>=0&&n<=100)||
     !Array.isArray(r.events)||!Array.isArray(r.secrets)||!Array.isArray(r.decisions)){errors.push(s.id+': schema');continue;}
   if(s.primary&&(!validSlug(s.primary)||(r.familiarity[s.primary]??0)<MIN[r.level-1]))errors.push(s.id+': primary minimum');
   const refs=[];
   for(const id of r.events){if(!map.has(id)||id===s.id||map.get(id)?.progression?.level>=r.level)errors.push(s.id+': event dependency '+id);else refs.push(id);}
   for(const d of r.decisions){if(!d||!map.has(d.sceneId)||d.sceneId===s.id||map.get(d.sceneId)?.progression?.level>=r.level||!intents.has(d.intent)||g.GeremF10C?.autoScene?.(map.get(d.sceneId))||g.GeremF10DLore?.guido(map.get(d.sceneId))&&d.intent!=='amusement')errors.push(s.id+': decision dependency '+JSON.stringify(d));else refs.push(d.sceneId);}
   for(const x of r.secrets){if(!x||!validSlug(x.slug)||![5,10].includes(x.at)||r.level<3)errors.push(s.id+': secret dependency');}
   graph.set(s.id,refs);
  }
  const done=new Set(),visiting=new Set();
  function dfs(id){if(visiting.has(id)){errors.push('cycle '+id);return;}if(done.has(id))return;visiting.add(id);for(const j of graph.get(id)??[])dfs(j);visiting.delete(id);done.add(id);}
  for(const id of graph.keys())dfs(id);
  for(const k of Object.keys(registry)){
   const introductions=catalog.filter(s=>s.primary===k&&s.progression?.level===1&&eligible(s,history([])));
   if(!introductions.length)errors.push(k+': no introduction reachable from empty history');
  }
  return {ok:errors.length===0,errors};
 }
 g.GeremF10DProgression=Object.freeze({LEVELS,MIN,spec,history,eligible,levelFor,referenceSource,knownSecret,eligibleWhoZap,validateGraph});
 if(typeof module==='object')module.exports=g.GeremF10DProgression;
})(globalThis);
