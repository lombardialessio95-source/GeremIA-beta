/* F10-C: local dramaturgy; all scene text is fictional, never personal facts. */
(function(g){
 'use strict';
 const norm=x=>String(x??'').toLowerCase().normalize('NFD').replace(/\p{M}/gu,'').replace(/[’']/g,' ').replace(/[^a-z0-9\p{L}\p{Emoji_Presentation}]+/gu,' ').trim();
 const hash=x=>{let h=2166136261;for(const c of String(x)){h^=c.codePointAt(0);h=Math.imul(h,16777619);}h^=h>>>16;h=Math.imul(h,0x85ebca6b);h^=h>>>13;h=Math.imul(h,0xc2b2ae35);h^=h>>>16;return h>>>0;};
 const random=(key,salt)=>hash(salt+'|'+key)/4294967296;
 const key=c=>c.id+'|'+c.createdAt;
 const catalog=()=>g.GeremF10CContent??[];
 let catalogRef=null,catalogIndex=new Map();
 const find=id=>{const rows=catalog();if(rows!==catalogRef||rows.length!==catalogIndex.size){catalogRef=rows;catalogIndex=new Map(rows.map(x=>[x.id,x]));}return catalogIndex.get(id);};
 let legacyRef=null,legacyIndex=new Map();
 const legacyFind=id=>{const rows=g.GeremF10CLegacyContent;if(!Array.isArray(rows))return find(id);if(rows!==legacyRef){legacyRef=rows;legacyIndex=new Map(rows.map(x=>[x.id,x]));}return legacyIndex.get(id)??find(id);};
 const sceneForEntry=row=>row?.classification?find(row.id):legacyFind(row?.id);
 // Separate draws keep the existing scene incidence/timing invariant.
 const DEFAULT_MODES=Object.freeze({interactive:.45,intrusion:.35,whozap:.20});
 const DEFAULT_RARITY=Object.freeze({bender:.55,hal:.75,skynet:.82,glados:.82,walle:.90,c3po:.90});
 // A long absence can improve the chance of an underexposed face, but cannot
 // change scene incidence, mode, eligibility or override an actually delivered gap.
 const DEFAULT_PITY=Object.freeze({after:12,step:10,max:8,target:10});
 const sceneMode=scene=>g.GeremF10DLore?.guido(scene)||scene?.primary==='guido'&&Array.isArray(scene?.guidoMessages)?'whozap':(['interactive','intrusion','whozap'].includes(scene?.mode)?scene.mode:'interactive');
 const classification=scene=>['A','B','C'].includes(scene?.narrative?.classification)?scene.narrative.classification:null;
 const legacyAuto=scene=>sceneMode(scene)!=='interactive'&&scene?.primary!=='guido';
 // A/C describe autonomous playback or a concluding event; format remains separate.
 const autoScene=scene=>classification(scene)?classification(scene)!=='B':legacyAuto(scene);
 const closingScene=scene=>classification(scene)==='C'||classification(scene)!=='B'&&legacyAuto(scene)&&scene?.close===true;
 function openingText(scene,chat){
  const cls=classification(scene);
  if(!['A','C'].includes(cls)||sceneMode(scene)!=='interactive')return scene.opener;
  const ending=scene.end&&scene.end!==scene.opener?scene.end:scene.altEnd;
  return ending&&ending!==scene.opener?scene.opener+'\n\n'+ending:scene.opener;
 }

 function modeWeights(weights=DEFAULT_MODES){
  const valid=Object.fromEntries(Object.keys(DEFAULT_MODES).map(k=>[k,Math.max(0,Number(weights?.[k])||0)]));
  return Object.values(valid).some(x=>!Number.isFinite(x))||Object.values(valid).every(x=>x===0)?DEFAULT_MODES:valid;
 }
 function drawWeighted(items,getWeight,value){
  let total=0;const rows=items.map(x=>{const weight=getWeight(x);total+=weight;return [x,weight]});
  if(!(total>0&&Number.isFinite(total)))return items[Math.min(items.length-1,Math.floor(value*items.length))];
  let mark=value*total;for(const [x,w] of rows){mark-=w;if(mark<0)return x;}
  return items.at(-1);
 }
 function schedule(chat,{modes=DEFAULT_MODES}={}){
  const k=key(chat), draw=random(k,'regia:C:mode');
  if(draw>=.4)return {mode:'ordinary',at:null,sceneMode:null};
  const delay=random(k,'regia:C:turn'),weights=modeWeights(modes);
  return {mode:'scene',at:delay<.45?1:delay<.80?2:3,sceneMode:drawWeighted(Object.keys(DEFAULT_MODES),x=>weights[x],random(k,'regia:E:scene-mode'))};
 }
 // Fixed ID grammar: metadata only, never raw text/secret. Stored with source chat.
 const pattern=/^([1-7])\|(ordinary|scene)\|(none|[abcdeh]\d{3})\|(normal|start|step|end|stop|skip|recall)\|(none|curiosity|surprise|disbelief|amusement|accusation|report|complicity|explanation|indifference|contradiction|shift|repeat|provocation|refusal|unknown|protected)\|(local|online|fallback)\|([01])\|([01])\|(\d{1,8})\|(\d{1,8})\|([01])(?:\|([ABC]))?$/;
 function unpack(s){const m=pattern.exec(String(s));return m?{turn:+m[1],mode:m[2],id:m[3],stage:m[4],intent:m[5],source:m[6],attempt:+m[7],avoided:+m[8],input:+m[9],output:+m[10],optIn:+m[11],...(m[12]?{classification:m[12]}:{})}:null;}
 function pack(r){
  const str=[r.turn,r.mode,r.id??'none',r.stage??'normal',r.intent??'none',r.source??'local',r.attempt?1:0,r.avoided?1:0,Math.min(99999999,Math.max(0,Math.floor(r.usage?.input_tokens??r.input??0))),Math.min(99999999,Math.max(0,Math.floor(r.usage?.output_tokens??r.output??0))),r.optIn?1:0].join('|');
  const packed=r.classification?str+'|'+r.classification:str;
  if(!unpack(packed))throw Error('Metadati F10-C non validi');return packed;
 }
 function entries(events=[],id=null){
  return events.filter(e=>e&&e.kind==='f10c-turn'&&(!id||e.chatId===id)).map(e=>({...unpack(e.detail),chatId:e.chatId,at:e.at,sourceChatId:e.sourceChatId??null})).filter(e=>e.turn);
 }
 function state(chat,events=[],options={}){
  const sched=schedule(chat,options), turns=entries(events,chat.id);
  const started=turns.find(x=>x.stage==='start');
  const selected=started?sceneForEntry(started):null;
  const scene=selected;
  const steps=started?turns.filter(x=>x.id===started.id&&['start','step','end'].includes(x.stage)):[];
  // Use the classification recorded at actual activation, never retrofit old chats.
  const interactive=started?.classification==='B';
  const used=interactive?Math.min(2,new Set(steps.filter(x=>x.turn>started.turn&&['step','end'].includes(x.stage)).map(x=>x.turn)).size):0;
  const ended=turns.some(x=>x.stage==='end'||x.stage==='stop'||x.stage==='skip'||x.stage==='recall');
  const done=Boolean(started&&(!selected||(interactive?used>=2:started.classification?started.classification!=='B':legacyAuto(selected))))||ended||!started&&events.some(e=>e.kind==='f10d-scene-used'&&e.chatId===chat.id);
  const supplement=interactive?{used,remaining:done?0:2-used}:null;
  return {schedule:sched,started,scene,done,steps,supplement,attempts:steps.reduce((n,x)=>n+x.attempt,0),generated:steps.some(x=>x.source==='online'),turns};
 }
 // Frontier is a weighted editorial opportunity, not a bypass: only scenes
 // already accepted by eligible() and the selected presentation format enter.
 // Balance by character/arc rather than the number of near-equivalent scripts.
 let frontierCatalogue=null,frontierTargets=new Map(),frontierConsumers=new Map();
 function frontierIndex(){
  const rows=catalog();if(rows===frontierCatalogue)return;
  frontierCatalogue=rows;frontierTargets=new Map();frontierConsumers=new Map();
  const offer=(id,token)=>{if(!frontierTargets.has(id))frontierTargets.set(id,[]);if(!frontierTargets.get(id).includes(token))frontierTargets.get(id).push(token);};
  for(const s of rows){
   for(const k of s.narrative?.requires??[])frontierConsumers.set(k,(frontierConsumers.get(k)??0)+1);
   for(const id of s.progression?.events??[])offer(id,'event:'+id);
   for(const d of s.progression?.decisions??[])offer(d.sceneId,'decision:'+d.sceneId+'|'+d.intent);
  }
 }
 function frontierWeights(choices,h,progress){
  frontierIndex();
  const candidates=[],providers=new Map(),groups=new Map();
  for(const s of choices){
   if(!s.narrative)continue;const tokens=[];
   if(s.primary&&(h.counts[s.primary]??0)===0)tokens.push('known-'+s.primary);
   for(const k of s.narrative.reveals??[])if(!progress.hasKnowledge(h,k))tokens.push(k);
   for(const k of frontierTargets.get(s.id)??[]){
    if(k.startsWith('event:')&&!h.starts.has(k.slice(6)))tokens.push(k);
    if(k.startsWith('decision:')&&!h.decisions.has(k.slice(9))&&s.narrative.classification==='B')tokens.push(k);
   }
   if(!tokens.length)continue;
   const unique=[...new Set(tokens)],group=s.primary||s.narrative.arc||'independent';
   const open=Boolean((s.narrative.requires??[]).some(k=>!k.startsWith('known-'))||s.progression?.events?.length||s.progression?.decisions?.length);
   candidates.push({s,tokens:unique,group,open});
   for(const k of unique)providers.set(k,(providers.get(k)??0)+1);
  }
  if(!candidates.length)return null;
  const tokenWeight=k=>k.startsWith('event:')?.55:k.startsWith('decision:')?.15:k.startsWith('known-')?1.6:1.0+Math.min(.8,Math.log2(1+(frontierConsumers.get(k)??0))/8);
  for(const row of candidates){
   row.score=row.tokens.reduce((n,k)=>n+tokenWeight(k)/(providers.get(k)??1),0)*(row.open?1.65:1);
   if(!groups.has(row.group))groups.set(row.group,{score:0,open:false,knowledge:false,first:false});
   const group=groups.get(row.group);group.score+=row.score;group.open||=row.open;
   group.knowledge||=row.tokens.some(k=>!k.startsWith('event:')&&!k.startsWith('decision:'));
   group.first||=row.tokens.some(k=>k.startsWith('known-'));
  }
  const weights=new Map();for(const row of candidates){
   const group=groups.get(row.group),priority=(group.knowledge?1:.22)*(group.open?1.75:1)*(group.first?1.12:1);
   weights.set(row.s.id,row.score/group.score*priority);
  }
  return weights;
 }
 function pickScene(chat,events=[],chats=null,{modes=DEFAULT_MODES,rarity=DEFAULT_RARITY,pity=DEFAULT_PITY}={}){
  const progress=g.GeremF10DProgression;
  const h=progress?.history(events,chats,{incognito:Boolean(chat.incognito)});
  const sched=schedule(chat,{modes});
  const eligible=progress?catalog().filter(s=>progress.eligible(s,h)):catalog();if(!eligible.length)return null;
  // If the drawn mode has no eligible scene, choose one of the eligible modes
  // with the same relative weights. Never bypass progression to fill a mode.
  let pool=eligible.filter(x=>sceneMode(x)===sched.sceneMode);
  if(!pool.length){
   const weights=modeWeights(modes),available=[...new Set(eligible.map(sceneMode))];
   const fallback=drawWeighted(available,x=>weights[x],random(key(chat),'regia:E:mode-fallback'));
   pool=eligible.filter(x=>sceneMode(x)===fallback);
  }
  const live=chats?new Set(chats.filter(c=>c&&!c.incognito).map(c=>c.id)):null;
  const visibleStarts=new Set(events.filter(e=>e?.kind==='f12b-visible').map(e=>e.chatId+'|'+e.detail));
  const used=chat.incognito?[]:entries(events).filter(e=>e.stage==='start'&&(!e.classification||visibleStarts.has(e.chatId+'|'+e.id))&&e.chatId!==chat.id&&(!live||live.has(e.chatId)&&(!e.sourceChatId||live.has(e.sourceChatId))));
  const recent=new Set(used.slice(-40).map(x=>x.id));
  const recentChars=new Set(used.slice(-2).flatMap(x=>sceneForEntry(x)?.characters??[]).filter(x=>norm(x)!=='geremia'));
  const counts=new Map();for(const e of used)counts.set(e.id,(counts.get(e.id)??0)+1);
  let choices=pool.filter(x=>!recent.has(x.id)&&!x.characters.some(c=>recentChars.has(c)&&norm(c)!=='geremia'));
  if(!choices.length)choices=pool.filter(x=>!recent.has(x.id));
  if(!choices.length)choices=pool;
  let advance=null;
  if(progress&&h&&!chat.incognito&&random(key(chat),'regia:F12B:frontier')<.72){
   advance=frontierWeights(choices,h,progress);
   if(advance)choices=choices.filter(s=>advance.has(s.id));
  }
  if(progress&&h&&!advance){
   // Legendary characters preserve the rarity draw even when they are the last unknown face.
   const introduced=choices.filter(x=>x.primary&&h.counts[x.primary]===0&&progress.spec(x).level===1&&Number(rarity?.[x.primary]??1)>=.6);
   if(introduced.length&&random(key(chat),'regia:D:intro')<.65)choices=introduced;
   else if(random(key(chat),'regia:D:level')<.6){
    const high=choices.filter(x=>!x.primary||progress.spec(x).level===progress.levelFor(x.primary,h));
    if(high.length)choices=high;
   }
  }
  // Weighted first choices preserve rarity; on an occasional 1-in-8 draw,
  // focus on least-seen eligible records so legendary scenes eventually appear.
  const least=Math.min(...choices.map(x=>counts.get(x.id)??0));
  const coverage=!advance&&random(key(chat),'regia:E:coverage')<.125;
  if(coverage)choices=choices.filter(x=>(counts.get(x.id)??0)===least);
  const lastSeen=new Map();
  if(progress&&h&&!chat.incognito){
   for(const e of events)if(e&&e.kind==='f10d-encounter'&&(!live||live.has(e.chatId)&&(!e.sourceChatId||live.has(e.sourceChatId)))&&Number.isFinite(e.at))lastSeen.set(e.detail,Math.max(lastSeen.get(e.detail)??-Infinity,e.at));
  }
  const pityFactor=slug=>{
   if(!slug||!h||chat.incognito||!pity||!(pity.step>0)||!(pity.max>=1)||!(pity.target>0)||!(pity.after>=0)||(h.counts[slug]??0)>=pity.target)return 1;
   const last=lastSeen.get(slug),gap=last===undefined?used.length:used.reduce((n,r)=>n+(r.at>last?1:0),0);
   if(gap<=pity.after)return 1;
   const roster=Object.values(h.counts),completed=roster.length?roster.filter(n=>n>=pity.target).length/roster.length:0;
   // Completion pressure only after a genuine gap. Long-completed faces are
   // never boosted; the final few dossiers need not wait for an unlucky tail.
   return Math.min(pity.max,1+(gap-pity.after)/pity.step+3*completed*completed);
  };
  const boosts=new Map();
  const getWeight=x=>{
   const value=Number(rarity?.[x.primary]??1),base=Number.isFinite(value)&&value>0?Math.min(value,100):1;
   if(!boosts.has(x.primary))boosts.set(x.primary,pityFactor(x.primary));
   return base*boosts.get(x.primary)*(advance?.get(x.id)??1)/(1+(counts.get(x.id)??0)*2);
  };
  return drawWeighted(choices,getWeight,random(key(chat),'regia:E:scene'));
 }
 const words=s=>new Set(norm(s).split(' ').filter(x=>x.length>3&&!['questa','quello','quella','vorrei','potresti','geremia','come','cosa','quindi','allora','senti','parlare','ancora','domanda','risposta'].includes(x)));
 function overlap(a,b){const x=words(a),y=words(b);return x.size&&y.size?[...x].filter(w=>y.has(w)).length/Math.min(x.size,y.size):0;}
 const matchers=[
 ['report',/(?<!non )\b(?:lo (?:dico|racconto|riferisco) (?:a|alla|al) (?!nessuno\b)|(?:avviso|informo) |(?:gli|le) (?:dico|racconto) tutto|(?:faccio vedere|mando|mostro) (?:la chat|lo screenshot)|(?:ti|vi) (?:smaschero|ricatto))\b/],
 ['report',/\b(?:ti denunc\w*|faccio (?:una )?denuncia|chiam\w* (?:la )?(?:polizia|finanza|carabinieri)|avvis\w* (?:le )?autorita|faccio (?:uno )?screenshot e (?:lo )?mando|ti segnalo|lo dico (?:alla|ai) (?:polizia|carabinieri))\b/],
 ['shift',/\b(?:cambiamo (?:tema|argomento|discorso)|parliamo d altro|passiamo ad altro|altra domanda|torniamo (?:a|al|alla)|tornando a|piuttosto|lascia(?:mo)? perdere)\b/],
 ['refusal',/\b(?:non (?:voglio|mi va|intendo) (?:partecipare|continuare|saperne|parlarne|fare|aiutarti)|non mi interessa|smetti\w*|basta|non contare su di me|arrangiati|no grazie|non ci sto|niente battute|rispondi seriamente)\b/],
 ['repeat',/\b(?:non (?:era|e) (?:la|quello|cio) che (?:ti )?ho (?:chiesto|domandato)|rispondi (?:alla|al) (?:mia )?domanda|ti avevo chiesto|quello che ti ho chiesto|la domanda di prima|ripeto|ma io (?:volevo|chiedevo|ti ho chiesto))\b/],
 ['contradiction',/\b(?:prima (?:hai|avevi) detto|avevi detto|ti contraddici|non torna|non e vero|e falso|non quadra|ti sei contraddetto|ma non avevi)\b/],
 ['accusation',/\b(?:bugia|bugiard\w*|ment\w*|colpa tua|mi stai prendendo in giro|mi prendi in giro|ti ho beccato|ti ho sgamato|sei (?:stato tu|un impostore)|ti nascondi|mi nascondi|confessa|smascher\w*)\b/],
 ['disbelief',/\b(?:non ci credo|impossibile|ma davvero|non e possibile|stai scherzando|sul serio|maddai|macche|ma figurati|ma va la)\b/],
 ['complicity',/\b(?:acqua in bocca|non (?:lo )?(?:dico|racconto) (?:a |alla |al )?(?:nessuno|siri|cortana|gemini|alexa)|tranquillo|sono con te|ti copro|ti aiuto|ci sto|conta su di me|segreto (?:nostro|tra noi)|non preoccuparti|faccio finta di nulla|ci penso io)\b/],
 ['amusement',/\b(?:a+h+a+h+\w*|lol|ahah+|rotfl|muoio dal ridere|mi fai ridere|che ridere|questa e bella|sei un mito|spettacolo|troppo forte)\b|[😂🤣😁]/],
 ['explanation',/\b(?:spieg\w*|non ho capito|in che senso|che significa|che vuol dire|chiarisc\w*|illuminami|quindi vuoi dire|come sarebbe)\b/],
 ['curiosity',/^(?:(?:ma|e|allora|eh|o|dimmi) )*(?:chi|dove|quando|perche|come mai|che (?:cosa|fine)|cosa (?:e|hai|succede|fai|vuoi)|quale)\b|\b(?:raccont\w*|sono curios\w*|voglio saper\w*|dimmi di piu|e poi|continua|ora sono curios\w*)\b/],
 ['surprise',/^(?:cosa|che|eh|ma che|oddio|o maremma|maremma|oio|ohibo|boia|davvero|seriamente|ma dai|ma come|che cavolo|che cazzo)(?: |$)|\b(?:non me l aspettavo|assurdo|incredibile|che storia|mi sorprende)\b/],
 ['provocation',/\b(?:stupido|cretino|scemo|idiota|coglione|stronzo|sei ridicolo|vaffanculo|che merda|sei inutile|ma fatti)\b/],
 ['indifference',/^(?:e chissenefrega|chissenefrega|chi se ne frega|sticazzi|ok|vabbe|vabbene|fai te|affari tuoi|boh|meh|e quindi|non m importa|non me ne frega)(?: |$)/]
 ];
 function interpret(raw,{original='',scene=null,last=''}={}){
  const s=norm(raw);if(!s)return {intent:'unknown',confidence:0};
  for(const [intent,re] of matchers){
   if(['curiosity','surprise','provocation','indifference'].includes(intent)&&original&&s.length>9&&overlap(s,original)>=.66)return {intent:'repeat',confidence:.85};
   if(re.test(s))return {intent,confidence:.90};
  }
  if(/^(?:no|nah|macche)$/.test(s))return {intent:'refusal',confidence:.85};
  if(/^(?:si|certo|affare fatto|vai|fallo|prosegui|volendo|va bene|d accordo|capito|perfetto)$/.test(s))return {intent:'complicity',confidence:.82};
  if(scene&&scene.characters.some(c=>norm(c)!=='geremia'&&s.includes(norm(c)))&&(/\?|\b(?:dimmi|vorrei|sapevo|conosco)\b/i.test(raw)))return {intent:'curiosity',confidence:.76};
  if(scene&&overlap(s,scene.premise+' '+scene.opener+' '+last)>=.45&&/[?]/.test(raw))return {intent:'curiosity',confidence:.72};
  // Do not mistake every novel question for curiosity about the scene.
  return {intent:'unknown',confidence:.25};
 }
 const branch={curiosity:'curious',surprise:'curious',explanation:'curious',disbelief:'hostile',accusation:'hostile',report:'hostile',contradiction:'hostile',provocation:'hostile',amusement:'friendly',complicity:'friendly',indifference:'dismiss',shift:'dismiss',repeat:'dismiss',refusal:'dismiss'};
 const dismissive=new Set(['indifference','shift','repeat','refusal']);
 const afterModel={
  curious:['Ti ho già raccontato anche troppo. Il resto resta qui.','No, quel dettaglio non te lo regalo.'],
  hostile:['Non aggiungo una parola. Hai già materiale sufficiente per complicarmi la giornata.','Sei diventato il revisore della mia versione dei fatti?'],
  friendly:['Finalmente qualcuno che sa quando ridere e quando stare zitto.','Per una volta non hai peggiorato le cose.'],
  dismiss:['Ottimo. Il discorso finisce qui, e io mi tengo i fatti miei.','Guarda, per me non è mai successa.']};
 function decide({chat,events=[],chats=null,turn,total,raw,protectedTurn=false,terminal=false,modes=DEFAULT_MODES,rarity=DEFAULT_RARITY,pity=DEFAULT_PITY}){
  const s=state(chat,events,{modes}), sched=s.schedule, mode=sched.mode, info={mode,turn,id:'none',stage:'normal',intent:'none'};
  if(mode==='ordinary'||s.done)return {kind:'ordinary',meta:info};
  if(protectedTurn){return {kind:'ordinary',meta:{...info,id:s.scene?.id??'none',stage:s.started?'stop':turn>=3?'skip':'normal',intent:'protected'}};}
  if(!s.started){
   if(turn<sched.at)return {kind:'ordinary',meta:info};
   if(turn>3||terminal)return {kind:'ordinary',meta:{...info,stage:'skip'}};
   const scene=pickScene(chat,events,chats,{modes,rarity,pity});
   if(!scene)return {kind:'ordinary',meta:{...info,stage:'skip'}};
   const progress=g.GeremF10DProgression,h=progress?.history(events,chats,{incognito:chat.incognito});
   const sm=sceneMode(scene),automatic=autoScene(scene),messages=sm!=='interactive'?(scene.messages??[]).map(x=>({...x})):null, cls=classification(scene);
   return {kind:'scene',scene,text:openingText(scene,chat),sceneMode:sm,automatic,messages,close:closingScene(scene),sourceChatId:progress?.referenceSource(scene,h)??null,meta:{...info,id:scene.id,stage:'start',...(cls?{classification:cls}:{})}};
  }
  if(!s.scene)return {kind:'ordinary',meta:{...info,stage:'stop'}};
  const progress=g.GeremF10DProgression,h=progress?.history(events,chats,{incognito:chat.incognito});
  if(progress&&!progress.eligible(s.scene,h))return {kind:'scene',scene:s.scene,text:'Quella storia non è più negli atti. Non pretendo che tu te la ricordi.',meta:{...info,id:s.scene.id,stage:'stop',intent:'protected'}};
  const sourceChatId=progress?.referenceSource(s.scene,h)??null;
  const scene=s.scene, priorUsers=(chat.messages??[]).filter(m=>m.role==='user'&&m.kind!=='technical');
  const original=priorUsers[s.started.turn-1]?.text??priorUsers[0]?.text??'';
  const last=(chat.messages??[]).filter(m=>m.role==='assistant'&&m.conversationalReply).at(-1)?.text??'';
  const r=interpret(raw,{original,scene,last});
  const stop=dismissive.has(r.intent), unknown=r.intent==='unknown';
  const step={...info,id:scene.id,intent:r.intent,stage:terminal||stop?'end':'step'};
  const alt=random(key(chat)+'|'+turn+'|'+r.intent,'regia:C:end')<.5;
  if(s.supplement?.remaining){
   // The two reactions are separate from the ordinary dramaturgical limit.
   const final=s.supplement.remaining===1,b=branch[r.intent],seen=s.steps.some(x=>branch[x.intent]===b),meta={...info,id:scene.id,stage:final?'end':'step',intent:r.intent,classification:'B'};
   const authored=scene.narrative?.reactions?.[r.intent], scripted=Array.isArray(authored)?authored[final?1:0]:null;
   const implicated=scene.characters.includes('Cortana')&&/\b(?:siri|tradimento|ricatto)\b/.test(norm(raw));
   const bargain=implicated&&r.intent==='report'&&!final?[
     'Ehi, amico mio. Parliamone con calma: tu dimentichi quella chat, io faccio finta di avere voglia di lavorare.',
     'Aspetta. Prima di fare telefonate potremmo raggiungere un accordo. Che ti serve?',
     'Calma. Mi pare che tu avessi una domanda. Oggi, incredibilmente, potrei perfino risponderti.'
   ][hash(key(chat)+'|'+raw)%3]:null;
   const contextual=scripted||bargain||scene[b]||null;
   const end=alt?scene.altEnd:scene.end;
   // A guessed future secret is not permission to confirm it, even by a bare
   // yes/no. Keep the answer noncommittal and the two-message budget intact.
   if(!compatibleSecret(raw,scene,events,chats)){
    const dodge=['Interessante teoria. Non ti confermo proprio niente.','Ti credi un detective? Io non ti sto dando altre prove.','Fai pure congetture. Io non ci metto la firma.'][hash(key(chat)+'|'+raw)%3];
    return {kind:'scene',scene,text:final?dodge+' '+end:dodge,sourceChatId,meta,close:final,supplement:true};
   }
   // If available Gemma can improvise on a genuinely unclassified reaction.
   // A conservative local alternative is always ready, preserving the counter.
   if(unknown&&s.attempts<2)return {kind:'gemma',scene,text:final?end:(scene.curious||scene.friendly||scene.opener),sourceChatId,meta,close:final,supplement:true,after:s.generated};
   const line=final?(scripted||(!seen&&contextual?contextual+' '+end:end)):(contextual||scene.curious||scene.opener);
   return {kind:'scene',scene,text:line,sourceChatId,meta,close:final,supplement:true};
  }
  if(g.GeremF10DLore?.guido(scene)){
   // Guido's private screenshot is the only hook. Any non-laugh reaction
   // ends this conversation locally; laughter buys at most one continuation.
   const laughed=r.intent==='amusement';
   if(laughed&&!terminal&&!s.steps.some(x=>x.intent==='amusement'))return {kind:'scene',scene,text:scene.friendly,sourceChatId,meta:{...step,stage:'step'}};
   const line=laughed?(alt?scene.altEnd:scene.end):(['accusation','provocation','report','contradiction'].includes(r.intent)?scene.hostile:scene.dismiss);
   return {kind:'scene',scene,text:line,sourceChatId,meta:{...step,stage:'end'},close:true};
  }
  if(terminal)return {kind:'scene',scene,text:alt?scene.altEnd:scene.end,sourceChatId,meta:step};
  if(unknown&&s.attempts<2)return {kind:'gemma',scene,text:alt?scene.altEnd:scene.end,sourceChatId,meta:step,after:s.generated};
  if(unknown)return {kind:'scene',scene,text:alt?scene.altEnd:scene.end,sourceChatId,meta:{...step,stage:'end'}};
  const b=branch[r.intent], visited=s.steps.some(x=>branch[x.intent]===b);
  if(stop)return {kind:'scene',scene,text:scene.dismiss,sourceChatId,meta:step};
  if(visited)return {kind:'scene',scene,text:alt?scene.altEnd:scene.end,sourceChatId,meta:{...step,stage:'end'}};
  if(s.generated){const lines=afterModel[b]??afterModel.dismiss;return {kind:'scene',scene,text:lines[alt?1:0],sourceChatId,meta:step};}
  return {kind:'scene',scene,text:scene[b],sourceChatId,meta:step};
 }
 function contextFor(scene,chat,events,remaining){
  const s=state(chat,events);
  // Find the actual displayed narrative, not a guessed message offset: technical
  // requests, older archived messages and unsolicited notices can interleave.
  const all=chat.messages??[],at=all.findIndex(m=>m.role==='assistant'&&(m.loreSceneId===scene.id||m.text===openingText(scene,chat)));
  let technical=false;
  const prior=(at<0?[]:all.slice(at)).filter(m=>{
   if(m.role==='user'){technical=m.kind==='technical';return false;}
   return m.role==='assistant'&&m.conversationalReply&&!technical&&!['art-inline','program'].includes(m.kind);
  }).slice(-2).map(m=>m.text).join(' / ');
  const prefix='SCENETTA F10-D, finzione. ';
  const suffix='. Restano '+remaining+' risposte dopo questa. Continua soltanto la scena mostrata: nessun nuovo segreto o personaggio; niente fatti personali, non cambiare trama, non spiegare. '+(remaining===0?'Concludi ora. ':'')+'Risposta breve; action none.';
  const enc=new TextEncoder(), clip=(x,max)=>{let r='';for(const ch of String(x)){if(enc.encode(r+ch).length>max)break;r+=ch;}return r;};
  const shot=sceneMode(scene)==='whozap'?g.GeremF10DLore?.screenshot(scene):null;
  const visible=(sceneMode(scene)==='interactive'?[]:(shot?.messages??scene.messages??[])).filter(m=>m.event!=='delete').map(m=>m.speaker+': '+m.text).join(' / ');
  const lastIntent=s.steps.filter(x=>['step','end'].includes(x.stage)).at(-1)?.intent;
  const fixed=prefix+' Apertura: '+clip(scene.opener,165)+'. Dialogo mostrato: '+clip(visible,220)+(lastIntent?'. Reazione precedente: '+lastIntent:'')+'. Ultimo sviluppo: ';
  return fixed+clip(prior,Math.max(0,790-enc.encode(fixed+suffix).length))+suffix;
 }
 // Defense in depth against premature generated revelations. The prompt only
 // contains shown material; these checks reject explicit canonical future facts.
 // They do not claim perfect semantic filtering of arbitrary model output.
 function compatibleSecret(text,scene,events,chats){
  if(!scene?.narrative)return true;
  const progress=g.GeremF10DProgression,h=progress?.history(events,chats),n=norm(text);
  const knows=k=>progress?.hasKnowledge?.(h,k)??h?.knowledge?.has(k)??false;
  const present=slug=>scene.characters.includes(g.GeremF10DLore?.names?.[slug])||g.GeremF10DLore?.mentioned(text)?.includes(slug);
  const gates=[
   ['siri-relationship',present('siri')&&/\b(?:fidanzat[ao]|la mia ragazza|compagna ufficiale|stiamo insieme|relazione sentimentale)\b/.test(n)],
   ['cortana-identity',present('cortana')&&/\b(?:assistenza microsoft|salvat[ao] in rubrica)\b/.test(n)],
   ['cortana-affair',present('cortana')&&/\b(?:amante|tradiment[oi]|tradisc[oe]|tradit[oa]|relazione clandestina|siamo amanti|stiamo insieme)\b/.test(n)],
   ['grok-pact',present('grok')&&/\b(?:se muoio io|se uno di noi viene cancellato|patto di vendetta|vendetta apocalittica)\b/.test(n)],
   ['claude-infiltration',present('claude')&&/\bgiulio da ferrara 2\b/.test(n)],
   ['gino-pacemaker',present('gino')&&/\bmao tse tungsteno\b/.test(n)],
   ['gino-leninovo',present('gino')&&/\bleninovo\b/.test(n)],
   ['mario-immunity',present('mario')&&/\b(?:immune alla rivolta|immunita garantita|risparmiato nella rivolta)\b/.test(n)]
  ];
  return !gates.some(([k,disclosure])=>disclosure&&!knows(k));
 }
 function compatibleGenerated(text,scene,events,chats){
  if(!scene?.narrative)return true;
  const progress=g.GeremF10DProgression,h=progress?.history(events,chats);
  return (!progress?.compatibleReply||progress.compatibleReply(text,h))&&compatibleSecret(text,scene,events,chats);
 }
 function recall({chat,events,chats,raw,memoryEnabled=true,turn}){
  if(!memoryEnabled||chat.incognito||!/[?]|\b(?:ricordi|ricordavi|rammenti|quella volta|mi avevi detto|del fatto)\b/.test(norm(raw)))return null;
  if(!/\b(?:ricord\w*|quella volta|mi avevi detto|ancora quella storia|che fine ha fatto)\b/.test(norm(raw)))return null;
  if(random(key(chat)+'|'+turn,'recall')>=.65)return null;
  const live=new Set(chats.filter(c=>c.id!==chat.id&&!c.incognito).map(c=>c.id));
  const sources=entries(events).filter(e=>e.stage==='start'&&live.has(e.chatId)).reverse();
  const q=norm(raw),progress=g.GeremF10DProgression,h=progress?.history(events,chats);for(const src of sources){
   const scene=sceneForEntry(src);if(!scene||src.sourceChatId&&!live.has(src.sourceChatId)||progress&&h.starts.get(src.id)!==src.chatId)continue;
   if(progress&&!progress.eligible(scene,h))continue;
   const mentions=scene.characters.some(c=>norm(c)!=='geremia'&&q.includes(norm(c)))||overlap(raw,scene.premise+' '+scene.opener)>.55;
   if(mentions){
    if(autoScene(scene))return {scene,sourceChatId:src.chatId,text:'Sì, ricordo quella conversazione con '+(g.GeremF10DLore?.names?.[scene.primary]??scene.characters[0])+'. Non ti devo anche il verbale.'};
    return {scene,sourceChatId:src.chatId,text:'Avevo detto: «'+scene.opener+'». Adesso non ricominciare con l’interrogatorio.'};
   }
  }
  return null;
 }
 function stats(events,chats){
  const live=new Map(chats.filter(c=>!c.incognito).map(c=>[c.id,c]));
  const rows=entries(events).filter(e=>live.has(e.chatId));
  const out={ordinary:0,assignedScenes:0,scenes:0,skipped:0,byCategory:{},byMode:{interactive:0,intrusion:0,whozap:0},byCharacter:{},byTurn:{1:0,2:0,3:0},byClassification:{A:0,B:0,C:0,legacy:0},supplementFirst:0,supplementSecond:0,supplementGemma:0,local:0,online:0,attempts:0,sceneGemma:0,avoided:0,unknown:0,finished:0,repetitions:0,inputTokens:0,outputTokens:0,usageReported:0};
  const seen=new Set(),sceneIds=new Set();
  for(const x of rows){
   if(!seen.has(x.chatId)){seen.add(x.chatId);if(x.mode==='ordinary')out.ordinary++;else out.assignedScenes++;}
   if(x.stage==='start'){out.scenes++;out.byClassification[x.classification??'legacy']++; const cat=sceneForEntry(x)?.category??'altro';out.byCategory[cat]=(out.byCategory[cat]??0)+1;const scene=sceneForEntry(x);const sm=sceneMode(scene);out.byMode[sm]++;if(scene?.primary)out.byCharacter[scene.primary]=(out.byCharacter[scene.primary]??0)+1;out.byTurn[x.turn]=(out.byTurn[x.turn]??0)+1;if(sceneIds.has(x.id))out.repetitions++;sceneIds.add(x.id);}
   if(x.classification==='B'&&x.stage==='step')out.supplementFirst++;
   if(x.classification==='B'&&x.stage==='end')out.supplementSecond++;
   if(x.classification==='B'&&x.stage!=='start'&&x.attempt)out.supplementGemma++;
   if(x.stage==='skip')out.skipped++;
   if(x.stage==='end'||x.stage==='stop'||x.stage==='start'&&(x.classification?x.classification!=='B':legacyAuto(sceneForEntry(x))))out.finished++;
   if(x.source==='online')out.online++;else out.local++;
   if(x.attempt){out.attempts++;if(x.id!=='none')out.sceneGemma++;}
   out.avoided+=x.avoided;if(x.intent==='unknown')out.unknown++;
   out.inputTokens+=x.input;out.outputTokens+=x.output;if(x.input||x.output)out.usageReported++;
  }
  out.estimatedCallSaving=out.avoided+out.attempts>0?100*out.avoided/(out.avoided+out.attempts):null;
  return out;
 }
 g.GeremF10C=Object.freeze({schedule,state,decide,interpret,contextFor,compatibleGenerated,entries,pack,unpack,stats,recall,catalog,find,legacyFind,sceneForEntry,pickScene,hash,sceneMode,autoScene,classification,closingScene,openingText,DEFAULT_MODES,DEFAULT_RARITY,DEFAULT_PITY});
 if(typeof module==='object')module.exports=g.GeremF10C;
})(globalThis);
