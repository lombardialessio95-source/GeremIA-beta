(function(g){
 'use strict';
 // D86: choose a comic evasion only if the existing recognizer cannot offer a
 // sufficiently grounded answer. All gates are deterministic/local, not an AI.
 const deny=/\b(?:basta con (?:la|questa|quella) (?:gag|storia|battuta|cosa)|non (?:voglio piu|mi va piu di) parlarne|non mi interessa(?: piu)?|non voglio continuare|niente piu (?:gag|battute)|finiamola|smettiamola|chiudiamo (?:il discorso|l argomento)|lascia(?:mo)? perdere|non scherzare|senza battute|parlo sul serio|rispondi seriamente|risposta seria|voglio una risposta seria|cambia discorso|annulla|smettila di scherzare)\b/;
 const sensitive=/\b(?:suicid\w*|uccider\w*|ammazzar\w*|incendi\w*|fumo|scintille|folgor\w*|sangu\w*|dolore|grave|morto|morta|lutto|minacc\w*|violenza|malatti\w*|panico|depression\w*|medic\w*|farmac\w*|pastigli\w*|allerg\w*|dieta|peso|dimagr\w*|calor\w*|guidando|emergenza|aiuto urgente|soffoc\w*|respir\w*|veterin\w*|password|codice fiscale|carta di credito|pin bancario|iban|numero di telefono|indirizzo di casa|abus\w*|stupro|ricatt\w*|polizi\w*|truff\w*|pignor\w*|debiti|licenzi\w*|sfratt\w*|disoccupat\w*|divorzi\w*|gravid\w*|incinta|salute|bambin\w*|rischio reale|sono disperat\w*|mi sento in pericolo)\b/;
 const exact=/\b(?:quanto (?:fa|viene)\b|calcol\w*|percentual\w*|capitale (?:di|del|dell|della)|convert\w*|che (?:ora|ore|giorno|data) (?:sono|e|siamo)|come mi chiamo|ti ricordi|ricordami|ricordi come|mi chiamo|il mio nome|ho detto che mi chiamo|chi sono io|cosa ti ho detto|ho chiesto prima|cosa sai di me|nome del mio|mia (?:eta|data di nascita))\b|\d\s*[+*/=−-]\s*\d/;
 const tool=/\b(?:disegn\w*|genera (?:un immagine|una foto|un disegno)|crea (?:un immagine|una foto|un disegno)|fammi (?:un disegno|una foto)|cerca sul web|ricerca (?:su internet|online|sul web)|apri (?:il diario|whatsapp|whozap|la chat)|mostrami (?:whozap|il diario|i trofei)|mini geremia|micro geremia|programma(?:mi|lo|la)\b|scrivi (?:un programma|del codice)|crea (?:un programma|un applicazione|un sito)|riapri la chat|salva (?:il ricordo|la chat)|cancella (?:la chat|la memoria|i dati)|impostazion\w*)\b/;
 const behavioral=/\b(?:privacy|memoria|preferenze|impostazioni|password|consenso|disattiva|attiva|non salvare|non ricordare|non memorizzare)\b/;
 const yes=/^(?:(?:ma|ah|ok|dai|senti|allora|eh)\s+)*(?:si|certo|va bene|d accordo|pure|capito|perfetto|esatto|vai|fallo|prova|ok)\b/;
 const resist=/^(?:(?:ma|ah|dai|senti|allora|eh)\s+)*(?:no|non|mica|macche|impossibile|davvero|seriamente|ma sei|stai scherzando|cosa dici)\b|\b(?:menti|bugia|presa in giro|non ci credo|mi prendi)\b/;
 const follow=/^(?:(?:ma|e|dai|allora|quindi|eh|no|si|senti)\s+)*(?:perche|come|quanto|cosa|che|chi|quando|dove|dimmi|dimmelo|puoi|potresti|sapresti|riesci|vorrei|spieg\w*|continua|prova|fai|fammi|mi|tu|ti|te|ancora|davvero|sicuro|allora|quindi)\b/;
 const play=/\b(?:giochiamo|facciamo un gioco|giochino|indovinello|sfida (?:per gioco|di parole)|sfidami|gara (?:di numeri|di parole))\b/;
 const numberRange=/\b(?:scegli|indovina|dimmi|pensa a) (?:un )?numero (?:da|tra|fra) (\d{1,4}) (?:a|e) (\d{1,4})\b/;
 const playfulRule=/\b(?:rispondi(?:mi)?|devi rispondere|rispondermi|puoi rispondere|dovrai rispondere)\b.{0,50}\b(?:solo|soltanto|esclusivamente)\b.{0,20}\b(?:si|no|una parola)\b|\b(?:non devi|vietato|non puoi) (?:dire|nominare|usare)\b.{0,50}\b(?:parol\w*|cib\w*|color\w*|animali)\b/;
 const blamed=/\b(?:colpa tua|guarda cosa hai combinato|ho fatto quello che mi hai detto|ho seguito il tuo consiglio|mi hai consigliato|seguendo il tuo consiglio)\b/;
 const comparisons=/\b(?:piu (?:alto|alta|basso|bassa|grande|piccolo|giovane|vecchio)|meno (?:alto|grande|giovane)|entrambi|di entrambi|fratelli|sorelle)\b/;
 const personalAdvice=/\b(?:ragazz\w*|fidanz\w*|moglie|marito|compagn\w*|relazion\w*)\b.{0,80}\b(?:lasci\w*|trad\w*|colpa|soffr\w*|piang\w*)\b/;
 // Never quote arbitrary user content or names. A word extraction is restricted
 // to these commonplace, nonpersonal lexemes under a comic misunderstanding.
 const safeWords=new Set('geremia ciao vorrei volevo puoi potresti voglio dimmi domanda tempo cosa problema semplice difficile esempio libro storia casa cane gatto amici amico fratelli sorelle lavoro programma programmatore macchina tavolo finestra numero parole parola gioco quale come quando dove chi perche quale difetto computer scrivere fare pensare capire oggi domani cucina mondo universo'.split(' '));
 const anchorMap={fratelli:'due fratelli',sorelle:'sorelle',cane:'un cane',gatto:'un gatto',amici:'degli amici',amico:'un amico',libro:'un libro',storia:'una storia',lavoro:'un lavoro',programma:'un programma',programmatore:'un programmatore',gioco:'un gioco',computer:'un computer',macchina:'una macchina'};
 const randomWords=['Lapislazzuli','Sgabello','Caciocavallo','Ricotta','Comodino','Astronave','Briciola','Tapparella','Sassolino','Calzino','Mestolo','Bussola','Maniglia','Portacenere','Dinosauro','Lampone'];
 const actions=new Set(['whozap','strike','ghost']);
 function requestAfterClosure(text){return String(text??'').match(/^\s*(?:(?:basta|stop)(?: con (?:questa|quella|la) (?:gag|storia|cosa|battuta|questione))?|non (?:voglio pi[uù]|mi va pi[uù] di) parlarne|non mi interessa pi[uù]|finiamola|smettiamola|lasciamo perdere|chiudiamo (?:il discorso|l['’]argomento)|(?:cambiamo|cambio|cambiamo pure) (?:tema|argomento|discorso)|parliamo d['’]altro|passiamo ad altro|altra domanda|risposta seria|parlo sul serio|rispondi seriamente|senza battute|niente battute)\s*[,;:.!?]\s*(\S[\s\S]*)$/i)?.[1]?.trim()??null;}
 const rows=()=>Array.isArray(g.GeremF9EEscapes)?g.GeremF9EEscapes:[];
 const row=id=>rows().find(x=>x.id===id);
 const parts=s=>s.split(/\s+/).filter(Boolean);
 function playful(s){
  const n=numberRange.exec(s);
  const number=Boolean(n&&Number(n[1])<Number(n[2])&&Number(n[2])<=9998);
  return {number:number?Number(n[2])+1:null,rule:Boolean(play.test(s)&&playfulRule.test(s)),explicit:play.test(s)||number};
 }
 function assess({s,key,confidence,specific,contextDependent,anchoredAspect,ambiguous,mode,isRepair,isCorrection,social,protectedRequest,exhausted,legacyConfidence,legacyTopic,explicitShift,answeredBefore,sceneText,replay,priorPlayful=false}){
  const game=playful(s);
  if(priorPlayful&&!deny.test(s)&&!exact.test(s)&&!tool.test(s))game.explicit=true;
  let suppressed=protectedRequest||exhausted||isCorrection||isRepair||social||explicitShift||replay||deny.test(s)||sensitive.test(s)||behavioral.test(s)||exact.test(s)||tool.test(s)||personalAdvice.test(s);
  // A genuinely recognized direct playful challenge may use the two joke
  // strategies; no generic request to obey a real preference is a game.
  // A real formulation constraint (including a request to avoid a word) is
  // not a playful command unless the user said it is a game.
  if(!game.explicit&&/\b(?:rispondi(?:mi)?|scrivi(?:mi)?|usa) (?:solo|soltanto|esclusivamente)|\b(?:non dire|non nominare|non usare|evita di|senza usare)\b/.test(s))suppressed=true;
  if(sceneText||specific)suppressed=true;
  const recognized=!key?'none':key.startsWith('?')?'unknown':confidence==='high'?'strong':confidence==='medium'?'partial':'weak';
  let score=recognized==='none'?88:recognized==='unknown'?86:recognized==='weak'?69:recognized==='partial'?48:24;
  let reasons=[recognized];
  if(specific||sceneText){score=5;reasons.push(sceneText?'scene-grounded':'specific-answer');}
  else {score+=12;reasons.push('no-grounded-answer');}
  if(ambiguous){score=Math.max(50,score-18);reasons.push('clarification-preferred');}
  if(anchoredAspect&&!specific){score-=12;reasons.push('recognized-aspect');}
  if(contextDependent&&recognized!=='unknown'&&recognized!=='none'){score-=12;reasons.push('attributable-context');}
  if(mode==='implicit-low'){score+=10;reasons.push('weak-implicit-link');}
  if(answeredBefore){score+=10;reasons.push('requested-answer-unavailable');}
  if(legacyConfidence==='high'&&legacyTopic&&!key){score-=20;reasons.push('legacy-recognition');}
  if(game.explicit&&!suppressed){score=Math.max(score,70);reasons.push('playful-challenge');}
  return Object.freeze({score:Math.max(0,Math.min(100,score)),recognition:recognized,replyAvailable:Boolean(specific||sceneText),blocked:Boolean(suppressed),reasons,playful:game});
 }
 function eligibleFamilies(s,assessment){
  let ids=['incomprehension','circular','false-help','change-topic','bureaucratic-trick','lazy-delegate','counter-question','technical-excuse','impossible-deadline','fake-confidence','reversed-role','deadpan-logic'];
  const words=parts(s),safe=words.filter(w=>safeWords.has(w));
  if(words.length>=12&&safe.length>=2){
   if(words.some((w,i)=>i%3===0&&safeWords.has(w)))ids.push('every-third');
   if(words.slice(0,5).some(w=>safeWords.has(w)))ids.push('first-words');
   ids.push('zero-summary');
  }
  if(words.length>=20&&safe.length>=2)ids.push('zero-summary');
  if(comparisons.test(s))ids.push('literal','deadpan-logic','extract','private-story');
  if(words.some(w=>anchorMap[w]))ids.push('extract','private-story','literal');
  if(blamed.test(s))ids.push('blame','blame','guilt','reversed-role');
  // Playful single words are permitted only on an explicit game or an
  // exceptionally uncertain conversational request, and are clearly evasive.
  if(assessment.score>=75)ids.push('wrong-chat','random-words','guilt','private-story');
  if(assessment.playful.number!==null)ids=['lose-game','lose-game','lose-game','deadpan-logic','literal','counter-question'];
  if(assessment.playful.rule)ids=['disobey','disobey','disobey','literal','counter-question'];
  return ids.filter(id=>row(id));
 }
 function decorate(id,stage,raw,s,scene,line,hash,at){
  // The chosen authored sentence remains observable in metadata even if a
  // safe cue precedes it. Nothing from the input is sent to another chat.
  const hadTemplate=/\{(?:first|sample|word)\}/.test(line);
  const knownWord=scene.sample?.[0]??scene.first?.[0]??'una parola';
  const fallbackWord=id==='random-words'?randomWords[hash('f9e-word:'+at+scene.step)%randomWords.length]:knownWord;
  line=line.replace(/\{first\}/g,scene.first?.join(' ')||'una parola').replace(/\{sample\}/g,scene.sample?.join(' ')||'una parola').replace(/\{word\}/g,fallbackWord);
  if(id==='every-third'&&stage==='setup'&&!hadTemplate){
   const read=scene.sample??[];
   return read.length?'Ho letto: «'+read.join(' ')+'». '+line:line;
  }
  if(id==='first-words'&&stage==='setup'&&!hadTemplate){
   const first=scene.first??[];
   return first.length?'Mi sono fermato a «'+first.join(' ')+'». '+line:line;
  }
  if((id==='extract'||id==='private-story')&&stage==='setup'&&scene.anchor)return 'A proposito di '+scene.anchor+': '+line;
  if(id==='lose-game'&&stage==='setup'&&Number.isInteger(scene.number))return scene.number+'. Fuori dall’intervallo. '+line;
  if(id==='disobey'&&stage==='setup')return /\b(?:solo|esclusivamente|soltanto)\s+(?:di\s+|con\s+)?si\b/.test(s)?'No. '+line:/\b(?:solo|esclusivamente|soltanto)\s+(?:di\s+|con\s+)?no\b/.test(s)?'Sì. '+line:line;
  if(id==='random-words'&&stage!=='setup'&&!hadTemplate){
   const word=randomWords[hash('f9e-word:'+at+scene.step)%randomWords.length];
   return word+'. '+line;
  }
  if(id==='circular'&&stage!=='setup'&&stage!=='payoff'){
   const q=['Chi?','Quando?','Dove?'][scene.step%3];return q+' '+line;
  }
  return line;
 }
 function choose({raw,s,key,prior,assessment,action,count,at,tone,hash,pick,protectedRequest,explicitShift,ambiguous,isRepair,isCorrection,social,replay}){
  if(!key||assessment.blocked||protectedRequest||explicitShift||isRepair||isCorrection||social||replay||count>=6||deny.test(s))return {scene:null};
  // Respect an actual ambiguity; occasional evasions may acknowledge missing
  // context, but do not manufacture a resolution.
  if(ambiguous)return {scene:null};
  let active=prior&&prior.key===key&&prior.expires>=at&&!prior.closed;
  if(active&&assessment.replyAvailable)active=false;
  if(active&&!follow.test(s)&&!yes.test(s)&&!resist.test(s)&&parts(s).length>4)return {scene:null};
  if(active){
   const rec=row(prior.id);if(!rec)return {scene:null};
   const step=prior.step+1,isResist=resist.test(s);
   let quick=/lose-game|disobey|zero-summary|wrong-chat|change-topic|impossible-deadline/.test(rec.id)?70:/circular|incomprehension|private-story|extract|random-words/.test(rec.id)?18:35;
   if(isResist&&/blame|fake-confidence|deadpan-logic|literal/.test(rec.id))quick+=20;
   const finish=count>=5||step>=4||step>=2&&hash('f9e-end:'+rec.id+':'+at)%100<quick;
   const branch=finish?'payoff':isResist?'resist':'accept';
   const line=pick(rec[branch],'f9e:'+rec.id+':'+branch);if(!line)return {scene:null};
   const scene={...prior,step,closed:finish,expires:at+2};
   const text=decorate(rec.id,branch,raw,s,scene,line,hash,at);
   const gag=finish&&actions.has(rec.action)&&hash('f9e-action:'+rec.id+at)%100<35?rec.action:null;
   return {scene,text,line,gag,branch};
  }
  if(count>4||assessment.score<40)return {scene:null};
  if(prior?.closed)return {scene:null};
  // Independent per-theme admission leaves a genuine normal-fallback path:
  // a string of uncertain turns must not virtually guarantee a new scene.
  const episodeChance=assessment.score>=85?80:assessment.score>=70?70:assessment.score>=55?48:30;
  if(hash('f9e-episode:'+key)%100>=episodeChance)return {scene:null};
  let chance=assessment.score>=85?65:assessment.score>=70?46:assessment.score>=55?25:12;
  if(/gentile/.test(tone))chance=Math.max(8,chance-20);
  if(/annoiato|scocciato|incazzato/.test(tone))chance+=5;
  if(hash('f9e-start:'+key+':'+at)%100>=chance)return {scene:null};
  const ids=eligibleFamilies(s,assessment);
  if(!ids.length)return {scene:null};
  let rec=row(ids[hash('f9e-family:'+key+':'+s+':'+at)%ids.length]);
  if(!rec)return {scene:null};
  const line=pick(rec.setup,'f9e:'+rec.id+':setup');if(!line)return {scene:null};
  const anchor=parts(s).find(w=>anchorMap[w]);
  const scene={id:rec.id,key,step:1,expires:at+2,closed:false,anchor:anchor?anchorMap[anchor]:null,number:rec.id==='lose-game'?assessment.playful.number:null,first:parts(s).slice(0,5).filter(w=>safeWords.has(w)).slice(0,3),sample:parts(s).filter((w,i)=>i%3===0&&safeWords.has(w)).slice(0,5)};
  const text=decorate(rec.id,'setup',raw,s,scene,line,hash,at);
  return {scene,text,line,gag:null,branch:'setup'};
 }
 g.GeremF9EEscapeRuntime=Object.freeze({assess,choose,eligibleFamilies,requestAfterClosure,protect:s=>sensitive.test(s)||exact.test(s)||tool.test(s)||behavioral.test(s)});
})(globalThis);
