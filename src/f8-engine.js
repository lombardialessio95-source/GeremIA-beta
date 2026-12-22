(function(g){
 'use strict';
 const clean=s=>String(s??'').normalize('NFD').replace(/\p{M}/gu,'').toLowerCase().replace(/[^a-z0-9]+/g,' ').trim();
 const tokens=s=>s.split(' ').filter(Boolean);
 const filler=new Set('il lo la le gli i un una uno mi ma di da del dei in su a che per me con fare come ce sto ti nel non al'.split(' '));
 const useful=s=>tokens(s).filter(w=>!filler.has(w));
 const normalize=s=>clean(s).replace(/\bun c ho\b/g,'non ho').replace(/\b(piglia|pigliano|pigliava|pigliare)\b/g,'prende').replace(/\bc un\b/g,'con un').replace(/\bcmq\b/g,'comunque').replace(/\bnn\b/g,'non').replace(/\b(?:xke|xk|pk)\b/g,'perche').replace(/\b(?:qnt|qnto)\b/g,'quanto').replace(/\bun (?:funziona|va)\b/g,m=>'non '+m.slice(3)).replace(/\bi che\b/g,'che').replace(/\bxche\b/g,'perche').replace(/\bcell\b/g,'cellulare').replace(/\b(icche|icche falla|che un)\b/g,'che').replace(/\bdeh\b/g,' ').replace(/\s+/g,' ').trim();
 const corrections=/^(?:(?:eh|no|ma) )?(?:in realta\b|(?:avevo|ho) detto\b|intendo(?:vo)?\b|volevo dire\b|correggo\b|non (?:quello|quella|ho detto|parlavo|mi riferivo)\b|hai (?:capito male|frainteso)\b|ti sbagli\b)|\bnon (?:intendo|intendevo|parlo di|parlavo di)\b/;
 const denial=/\bnon (?:sto )?(?:parlando|parlo|parlavo|intendo|intendevo|mi riferisco) (?:d[ei]|del(?:la|lo|le|li|l)?|dell|all[ao]?|a)\b/;
 const returning=/\b(?:tornando|torniamo|riprendiamo|ritorniamo|riprendendo|prima parlavamo|come dicevamo)\b/;
 const switchCue=/\b(?:cambio (?:di )?(?:tema|argomento|discorso)|parliamo d altro|passiamo a|lascia (?:stare|perdere)|lasciamo (?:stare|perdere)|a proposito di)\b/;
 const followCue=/^(?:(?:e|ma|allora|eh|si|dai|senti|no|insisto|ok) )*(?:perche|come mai|come faccio|come (?:lo|la|li|le|ne|capisco)\b|dipende\b|funziona\b|un altro consiglio\b|dimm\w*|voglio (?:tutti )?i dettagli|mi dici|(?:non ho (?:ben )?capito|mi ripeti|me lo ripeti|me lo dici|puoi dirmi|mi chiarisci|mi fai (?:capi\w*|vedere))|spiega\w*|dettagli\w*|sii piu precis\w*|approfond\w*|continua|ecco|ancora|quindi|fammi capi\w*|che significa|che tipo sei|cioe|e se|da cosa|quanto|quando|che faccio|e allora)\b/;
 const shortFollow=/^(?:(?:e|ma|dai|allora|eh|no) )*(?:da dove (?:inizio|comincio|parto)|come (?:inizio|comincio|parto|ripasso|procedo|rimedio|mi regolo|mi presento|mi preparo|miglioro)|(?:un|una) (?:esempio|idea|consiglio|dritta)|argomenta|presentati)\b/;
 const indirect=/^(?:e |ma |se |allora )|\b(?:lo fa|la fa|succede|faccio|lo metto|la metto|ce lo|il primo|la prima|l altro|primo foglio|piu spess\w*)\b/;
 const who=/^(?:ehi |ciao )?(?:chi sei|come ti chiami|come ti devo chiamare|tu chi saresti|tu chi sei)\b/;
 const moodKey=m=>clean(m?.id??m?.name??m);
 // Surface preference varies independently of thread depth, using whole authored lines.
 const temperaments=Object.freeze({
  'assonnato':{gag:12,voice:'short'},'scocciato':{gag:24},
  'incazzato':{gag:34,early:true,voice:'short'},'sarcastico':{gag:18,voice:'dry'},
  'annoiato':{gag:30,early:true,voice:'short'},'egocentrico':{gag:22,voice:'ego'},
  'inspiegabilmente gentile':{gag:8,patient:true,voice:'long'}
 });
 function tonePool(pool,voice){
  if(!voice||!Array.isArray(pool)||pool.length<2)return pool;
  const ranked=[...pool].sort((a,b)=>{
   const n=x=>voice==='ego'?Number(/\b(?:io|me|mio|mia)\b/i.test(x))*300+x.length:
    voice==='dry'?Number(/[.:;?]/.test(x))*3-x.length/100:voice==='short'?-x.length:x.length;
   return n(b)-n(a);
  });
  return ranked;
 }
 const distanceOne=(a,b)=>{
  if(Math.abs(a.length-b.length)>1)return false;
  if(a.length>b.length)[a,b]=[b,a];
  let i=0,j=0,n=0;
  while(i<a.length&&j<b.length){if(a[i]===b[j]){i++;j++;continue;}if(++n>1)return false;
   if(a.length===b.length){if(a[i+1]===b[j]&&a[i]===b[j+1])return a.slice(i+2)===b.slice(j+2);i++;}j++;}
  return n+(j<b.length?1:0)===1;
 };
 const hints={
  'stampante':['stampatrice','printer'],
  'wifi':['wi fi','wireless','segnale di casa'],
  'javascript':['css','html','foglio di stile','layout html'],
  'fidanzata':['alla mia ragazza','alla mia fidanzata'],
  'senso della vita':['senso di alzarsi','senso di vivere'],
 };
 const has=(input,phrase)=>(' '+input+' ').includes(' '+phrase+' ');
 const lexicon=new WeakMap();
 function wordsFor(t){
  if(!lexicon.has(t))lexicon.set(t,{
   anchors:[...new Set((t.anchors??[]).flatMap(a=>[a,...(hints[clean(a)]??[])]).map(normalize))].filter(Boolean),
   clues:[...new Set((t.clues??[]).map(normalize))].filter(Boolean)
  });
  return lexicon.get(t);
 }
 function rank(input,topics){
  const words=useful(input), items=[];
  for(const t of topics){
   const {anchors,clues}=wordsFor(t);
   let exact=0,best=0,matched=[];
   for(const a of anchors){
    const len=tokens(a).length;
    if(has(input,a)){best=Math.max(best,len>1?6+Math.min(len-2,2):4);matched.push(a);exact++;continue;}
    if(len===1&&a.length>=6&&words.some(w=>w.length>=5&&w!=='consiglio'&&distanceOne(a,w))){best=Math.max(best,3);matched.push(a);}
   }
   const matches=clues.filter(a=>has(input,a));
   const score=best+Math.min(3,matches.reduce((n,a)=>n+(a.includes(' ')?2:1),0))+Math.min(2,Math.max(0,exact-1));
   if(best>=4||best===3&&(matches.length||words.some(w=>w.length>=7))||matches.length>=2)
    items.push({t,score,best,matched:matched.length?matched:matches});
  }
  return items.sort((a,b)=>b.score-a.score||b.best-a.best||a.t.id.localeCompare(b.t.id));
 }
 const repairs=/^(?:(?:e|ok|no|ma|eh|deh) )*(?:non (?:ci sono|ho (?:ben )?capito|mi torna|ti seguo)|m e sfuggito|mi sfugge|in che senso|che intendi|che vuol dire|me lo (?:rispieghi|ripeti)|puoi (?:riformulare|rispiegare)|puoi dirlo piu semplice)\b/;
 const reference=/\b(?:lo stesso|la stessa|quel(?:lo|la|li|le) di prima|l altro|l altra|quel che dicevi|quel che hai detto|quell[oa] che avevi detto|quell[oa] che dicevi|l ultima cosa|prima di questo|com era prima)\b/;
 const dormant=/\b(?:torn(?:a|iamo|ando|are)|riprend(?:i|iamo|endo|ere)|rimettiamoci)\b|\b(?:argomento precedente|discorso di prima|prima parlavamo|quell[oa] di prima)\b/;
 const imperative=/^(?:(?:e|ma|no|ok|dai|senti|allora|eh|va be|beh|dimmi) )*(?:come\b|quanto\b|perche\b|quando\b|ecco\b|dove\b|che (?:impiego|tempo (?:ci )?metto|durata|faccio|cosa (?:faccio|succede|faresti)|mi (?:consigli|suggerisci)|vuol dire|provo)\b|cosa (?:faccio|cambia|provo|consigli|faresti|suggerisci|dovrei)\b|qual(?:e|i)? (?:e |sono )?(?:la |il )?(?:soluzione|prossimo|alternativa|mossa)\b|me l[oa] (?:dici|spieghi|racconti|fai capire)\b|funzion\w*\b|conviene\b|provo\b|suggerisc\w*\b|mostrami\b|dimmi\b|racconta\w*\b|sarebbe\b|potre\w*\b|posso\b|mi conviene\b|devo\b|dovrei\b|non funziona\b|aiut\w*\b|un (?:esempio|parere)\b)/;
 const hardPush=/\b(?:insisto|dai su|continua|ora dimmelo|rispondimi|dimmi (?:finalmente|una volta per tutte|tutt[oi]|il resto)|dimmelo (?:e basta|ancora)|voglio (?:tutti )?i dettagli|non fare il furbo|non fare il finto tonto|ancora un altra volta)\b/;
 const standalone=/\b(?:parlami|raccontami|spiegami|dimmi qualcosa|che ne pensi|cosa sai) (?:di|del|della|dell|dei|degli|delle|su|sul|sulla)\b|^(?:mi hanno regalato|mi hanno rubato|ho (?:comprato|preso|visto|perso|trovato|scoperto)|domani (?:ho|vado)|oggi (?:ho|sono|vado)|stavo pensando a)\b/;
 const weakLex=new Set('ancora allora davvero dicevi prima cosa quanto costa funzionare funziona possibile provo provato faccio rimedio risolvo fatto pensi capito bene nulla niente problema significa senso stavolta magari dici consiglio riguarda interessa risposta esempio alternative meglio peggio basta sempre altro solito stessa stesso dettaglio'.split(' '));
 function salient(s){return [...new Set(useful(s).filter(w=>w.length>=4&&!weakLex.has(w)))];}
 function overlap(a,b){const set=new Set(b);return a.filter(x=>set.has(x)).length;}
 function echo(a,b){
  const stem=x=>x.length>5?x.replace(/[aeio]$/,''):x;
  return overlap(a.map(stem),b.map(stem))>0;
 }
 function sameRequest(a,b){
  if(!a||!b)return false;
  if(a===b)return true;
  const x=salient(a),y=salient(b),n=overlap(x,y);
  return x.length>=2&&y.length>=2&&n>=2&&n/Math.max(x.length,y.length)>=.7
   && /\bnon\b/.test(a)===/\bnon\b/.test(b);
 }
 function isolate(input,raw){
  const suffix=raw.match(/^(.+?)[,;:]\s*(?:e )?non\s+((?:del(?:la|lo|le|l)?|di|dell|quell[oa]|il|la|lo|l)\b.+)$/i);
  if(suffix)return {subject:normalize(suffix[1]),rejected:normalize(suffix[2]),positive:true};
  const restatement=input.match(/\b(?:intendevo|intendo|volevo dire|mi riferivo a|parlavo di) (.+)$/);
  if(restatement&&!/\bnon\s*$/.test(input.slice(0,restatement.index)))return {subject:restatement[1],rejected:input.slice(0,restatement.index).replace(denial,''),positive:true};
  const contrasted=input.match(/^(?:(?:no|ma) )?non (?:e |sono |volevo |chiedevo )?(?:la |il |l )?(.{2,65}?) (?:ma|bensi) (.+)$/);
  if(contrasted)return {subject:contrasted[2],rejected:contrasted[1],positive:true};
  const positive=input.match(/\b(?:bensi|ma (?:parlo di|intendo|intendevo|quell[oa] del|mi riferisco a)|piuttosto) (.+)$/);
  if(positive)return {subject:positive[1],rejected:input.slice(0,positive.index).replace(denial,''),positive:true};
  const clause=raw.replace(/^\s*(?:no|eh|ma)\s*[,;:]\s*/i,'');
  const comma=clause.match(/(?:[,;:]|[.!?]\s+)\s*(?:(?:invece|intendo|intendevo|parlo di|mi riferisco a|dicevo|volevo dire|ma)\s+)?(.+)$/i);
  if(denial.test(input)&&comma)return {subject:normalize(comma[1]),rejected:normalize(clause.slice(0,comma.index)).replace(denial,''),positive:true};
  return denial.test(input)||/^non (?:quell[oa]|si tratta)\b/.test(input)
    ?{subject:'',rejected:input.replace(denial,''),positive:false}:{subject:input,rejected:'',positive:false};
 }
 const safeDefaults={
  unknown:['Ho colto la sicurezza con cui lo dici. Il resto mi è arrivato senza didascalia.','Dimmi qual è il pezzo importante. Il resto lo posso ignorare con più professionalità.','Manca il soggetto. Di solito la colpa è mia, già che ci sono.'],
  thanks:['Figurati. Anzi, se qualcuno chiede, non mi sono nemmeno mosso.','Prego. Non affezionarti a questo livello di servizio.'],
  laughter:['Ridi pure. Io qui sto costruendo una reputazione pessima con impegno.','Lo so. Fa più ridere da questa parte dello schermo.'],
  correction:['Ah, quel pezzo lì. Potevi dirlo subito. Sì, lo so che l’avevi detto.','Sì, avevo preso l’altra strada. Il navigatore non ero io. Più o meno.'],
  shift:['Cambiato argomento? Ottimo. Quello vecchio stava iniziando a chiedermi gli straordinari.','Va bene, pagina nuova. Spero più corta della precedente.'],
  identity:['GeremIA. La “IA” non sta per “instancabile assistente”.','GeremIA. Un nome molto più ambizioso della mia voglia di lavorare.'],
  greeting:['Ciao. Sei arrivato nel mio momento preferito: quello in cui non stavo facendo niente.','Oh, ciao. Dì pure, ma non farmi pentire del saluto.'],
  unknownFollow:['Posso dirti qualcosa in più se mi dici di che cosa. Sì, è un requisito fastidioso.','Quale parte intendi? Mi sono perso il soggetto, non l’occasione di lamentarmi.']
 };
 const responseBank={
  clarify:['Quale delle due cose intendi? Questo è il momento in cui fingere di aver capito mi costerebbe di più.','Con «quello» ci faccio due discorsi diversi. Scegline uno: non ho voglia di sbagliare due volte.'],
  repair:['No, aspetta. L’ho messa giù male.','Sì, mi sono spiegato col culo. Riproviamo.','Questa me la prendo io. Succede anche ai migliori. A me, intendo.'],
  correction:['Hai ragione, avevo preso un’altra strada. Non montarti la testa.','Ok, ho capito male io. Goditi il momento, non faccio il bis.','Corretto. E adesso facciamo tutti finta che io l’avessi detto bene.'],
  price:['Il prezzo non lo so. Mandarti un numero a caso costa zero, ma poi tocca a te pagare quello vero.','Non ho un prezzo verificato. Se te lo inventassi, potrei almeno metterlo in saldo.'],
  no_detail:['Non ho abbastanza dettagli per dirti quale sia la causa. Quanto mi tenta dire «mistero» e chiuderla qui.','Con quello che hai detto farei solo ipotesi. La mia preferita è che non tocchi a me risolverla.']
 };
 const price=/\b(?:quanto (?:costa|costerebbe|verrebbe|spendo|dovrei spendere)|che prezzo|quanti soldi)\b/;
 const maxInput=1400,maxTurns=200;
 const empty=()=>({active:null,depth:0,previous:[],frames:{},recent:[],turn:0,focusAt:0,lastIntent:null,lastQuestion:'',lastText:'',lastTextTopic:null,parked:false,unknown:null,conflict:{count:0,round:0,marked:0}});
 function create({rng=Math.random}={}){
  const salt=Math.floor(rng()*0x100000000)>>>0;
  let revision=0,state=empty();
  const proposals=new WeakMap();
  function hash(s){let h=(2166136261^salt)>>>0;for(const c of s){h=Math.imul(h^c.codePointAt(0),16777619)>>>0;}return h;}
  function plan(message,{mood='scocciato',replay=false}={}){
   const raw=String(message??'').slice(0,maxInput);
   const input=normalize(raw.replace(/^\s*(?:(?:te lo (?:ri)?chiedo|te la (?:ri)?faccio|tornando a noi|una domanda)\s*[:,;]\s*)/i,''));
   const authoring=g.GeremF8Content??{},topics=authoring.topics??[];
   const prev=state,current=topics.find(t=>t.id===prev.active),m=moodKey(mood);
   const style=temperaments[m]??temperaments.scocciato,turn=prev.turn+1;
   const pick=(lines,extra='')=>{
    const pool=Array.isArray(lines)?lines.filter(s=>typeof s==='string'&&s.trim()):[];
    const fresh=pool.filter(x=>!prev.recent.includes(x));
    const ready=fresh.length?fresh:pool.filter(x=>x!==prev.lastText);
    const source=ready.length?ready:pool;
    const valid=style.voice?tonePool(source,style.voice):source;
    const choice=hash(input+'|'+extra+'|'+revision+'|'+m);
    const breadth=style.voice&&choice%4!==0?Math.max(1,Math.ceil(valid.length*.65)):valid.length;
    return valid[choice%breadth]??'Mi manca un pezzo. E speravo fosse quello che potevo saltare.';
   };
   const common=k=>pick(authoring.common?.[k]??safeDefaults[k],k);
   const comedy=g.GeremF8D;
   const push=Boolean(comedy?.barePush.test(input))||hardPush.test(input);
   const laugh=/^(?:ah+|ahah\w*|ha(?:ha)+|lol|mi fai ridere|mi hai fatto ridere|che ridere)(?: (?:ah+|ahah\w*|ha(?:ha)+|lol|comunque|davvero|okay|ok))*$/.test(input)||/^\s*[😂🤣😆]+\s*$/.test(raw);
   const thanks=/^(?:(?:ah(?:ah)?|ok|va bene|perfetto|ottimo) )?(?:grazie(?: mille| tante| davvero)?|ti ringrazio|gentilissim[oa])(?: (?:ah(?:ah)*|ok|era quello|era proprio quello|ora ho capito|ho capito|sei stato utile))?$/.test(input);
   const greeting=/^(?:ciao|salve|buondi|buongiorno|buonasera|ehi)(?: geremia| bello| a te)?$/.test(input);
   const chatAck=/^(?:(?:ah|eh|ma|oh) )?(?:ok|okay|va bene|capito|ho capito|chiaro|va be|d accordo|esatto|appunto|giusto|ci sta|ci credo)(?: dai| si| allora)?$/.test(input);
   const accusation=Boolean(comedy?.accuse.test(input))&&!comedy?.repair.test(input);
   const correction=accusation||corrections.test(input)||denial.test(input)||/^no (?:no|guarda|parlavo|dicevo|intendevo|quello|quella)\b/.test(input);
   const repair=(repairs.test(input)||Boolean(comedy?.repair.test(input)))&&!correction;
   const switched=switchCue.test(input);
   const returningNow=returning.test(input)||dormant.test(input);
   const followPronoun=/^(?:(?:allora|ma|e|quindi|invece|eh|dai|senti|no) )*(?:(?:lo|la|li|le|gli|ne|ci) (?:metto|sposto|tolgo|lascio|tengo|faccio|provo|usa|usi|uso|metti|fa|cambia|cambierebbe|serve|servirebbe|dici|spieghi|vedi|riprendo)|(?:quell[oa]|quest[oa]) (?:comunque|non|mi|lo|la|e|invece|qui|li)|(?:e )?se (?:lo|la|le|li|ci|ne)\b|(?:funzionerebbe|servirebbe|cambierebbe) lo stesso)\b/.test(input);
   const hardShift=/^(?:(?:ok|va bene|ma|e|senti) )*(?:cambio|cambiamo|passo ad altro|altra domanda|a proposito di|comunque parliamo)\b/.test(input);
   const ref=reference.test(input)||/\b(?:la cosa|quella roba|quel discorso) di prima\b/.test(input);
   const question=raw.includes('?')||followCue.test(input)||shortFollow.test(input)||imperative.test(input)||/^\b(?:che|qual)\b/.test(input);
   const cue=question&&(/\b(?:puoi|potresti|sapresti|riesci a) (?:anche )?(?:approfondir\w*|chiarir\w*|precisar\w*|spiegar\w*|dettagliar\w*)\b/.test(input)||followCue.test(input)||shortFollow.test(input)||imperative.test(input)||indirect.test(input)||ref)||repair||push;
   const isolated=isolate(input,raw);
   let subject=isolated.subject.replace(/\b(?:da capo|a capo|in capo a)\b/g,' ');
   const fragments=raw.split(/[.!?;]+/).map(x=>normalize(x)).filter(Boolean);
   if(switched&&fragments.length>1)subject=fragments.at(-1);
   const ranked=rank(subject,topics);
   const rejected=isolated.rejected?rank(isolated.rejected,topics)[0]?.t:null;
   const leading=ranked[0],alternative=leading&&ranked.find(x=>x.t.id!==leading.t.id&&
    !x.t.id.startsWith(leading.t.id+'_')&&!leading.t.id.startsWith(x.t.id+'_'));
   let explicit=leading?.t??null;
   const ambiguous=!!(leading&&alternative&&leading.best>=4&&alternative.best>=4&&
    leading.score-alternative.score<=1&&!returningNow&&!correction);
   if(current?.id==='battery'&&explicit?.id==='wifi'&&/\b(?:wifi|wi fi|rete|wireless) (?:spenta|spento|disattivat[oa]|staccat[oa])\b|\b(?:senza|spengo|disattivo) (?:il |la )?(?:wifi|wi fi|rete|wireless)\b/.test(input)&&!switched)explicit=current;
   if(explicit?.id==='identity'&&current?.id==='job'&&/\b(?:presento|presentarmi)\b/.test(input)&&!who.test(input))explicit=current;
   if(explicit&&(returningNow||!switched)&&!(correction&&isolated.positive)){
    const contexts=returningNow?[prev.active,...prev.previous]:[prev.active];
    const child=contexts.find(id=>id?.startsWith(explicit.id+'_'));
    if(child&&(returningNow||cue)&&!(explicit.id==='printer'&&/\b(?:cartuccia|toner|incepp\w*|stampa male)\b/.test(input)))explicit=topics.find(t=>t.id===child)??explicit;
   }
   const transferable=current&&turn-prev.focusAt<=10&&!prev.parked&&rejected?.id!==current.id;
   const frame=transferable?prev.frames[current.id]:null;
   const thisWords=salient(input);
   const actualHints=current&&prev.lastTextTopic===current.id?salient(normalize(prev.lastText)):[];
   const priorMatch=overlap(thisWords,frame?.words??[]),replyMatch=overlap(thisWords,actualHints);
   const aspect=isSpecific(current,input,'detail');
   const currentClue=current&&wordsFor(current).clues.some(x=>has(input,x));
   const report=/\b(?:ha iniziato|ha smesso|ha ripreso|va meglio|va peggio|si ripete|continua a|non cambia|sembra (?:meglio|peggio|uguale)|perde ancora|cade ancora|risponde ancora|dura poco)\b/.test(input);
   const explicitObject=/\b(?:il|lo|la|una|un|della|del|delle|sulla|sul|i|le) ([a-z]{4,})\b/.exec(input)?.[1];
   const linked=transferable&&(cue||followPronoun||question&&thisWords.length<=2&&!explicitObject||aspect||currentClue||report&&!explicitObject||((priorMatch||replyMatch)&&thisWords.length>=1)||
    /^(?:(?:ma|e|no|dai) )*(?:succede|lo fa|la fa|ci mette|mi succede|non (?:va|funziona|riesco)|si blocca|dipende|solo (?:quando|quello|quella|se)|anzi)\b/.test(input));
   const quantity=/\bquant[aeio] ([a-z]{3,})\b/.exec(input)?.[1];
   const newQuantity=quantity&&!/^(?:costa|costerebbe|dura|durerebbe|spendo|tempo|ci|ne|ce|cambia|pesa|vale|consuma|conta|serve|servirebbe|viene|regge|rimane|resta|gira|prende)$/.test(quantity)
    && !explicit&&!currentClue&&!priorWordsIncludes(quantity)&&!actualHints.includes(quantity);
   function priorWordsIncludes(term){return (frame?.words??[]).includes(term);}
   const namedObject=/\b(?:vorrei (?:sapere|capire)|mi spieghi|mi dici|che sai|che ne pensi|fammi capire|come funziona|conosci|ti occupi|parliamo) (?:che cosa sia |(?:come|quanto) [a-z]+ )?(?:di |del |della |su |sul |sulla |il |la |una? |l )?([a-z]{4,})\b/.exec(input)?.[1];
   const separate=Boolean(namedObject&&!['fare','questa','questo','quello','quella','farlo','farla','ancora','meglio','perche','anche','oppure','quale','oppure','prima'].includes(namedObject)&&!replyMatch&&!priorMatch&&!currentClue&&!aspect);
   const newRequest=newQuantity||separate||standalone.test(input)||(!priorMatch&&!replyMatch&&!aspect&&/^(?:(?:e|ma|invece|senti) )*(?:come (?:si|posso|faccio a) (?:ripara\w*|cucin\w*|cambia\w*|scriv\w*|costrui\w*)|quanto (?:costa|vale))\s+(?:(?:una?|uno|l) |(?:il|lo|la|i|gli|le) \w{3,})/.test(input)
     && !/\b(?:lo stesso|la stessa|quell[oa]|quest[oa])\b/.test(input));
   const frames=Object.fromEntries(Object.entries(prev.frames).filter(([,f])=>turn-f.at<maxTurns));
   let topic=current,depth=prev.depth,stage=0,event='unknown',line='',confidence='low',intent='unknown',gag=null,focusAt=prev.focusAt,parked=prev.parked;
   let unknown=null,conflict={count:0,round:0,marked:0};
   const chooseComedy=(kind,form,step)=>comedy?.response(kind,form,step,m,prev.recent,pick,hash(input+'|style|'+turn)%3!==0);
   const previousTopic=()=>topics.find(t=>t.id===prev.previous.find(id=>id!==prev.active&&frames[id]));
   const lastQuestion=prev.lastQuestion;
   const repeated=sameRequest(input,lastQuestion);
   if(laugh||thanks||greeting||chatAck){
    event=laugh?'laughter':thanks?'thanks':greeting?'greeting':'ack';intent=event;
    line=event==='ack'?pick(['Ci siamo capiti. Cerchiamo di non farne un’abitudine.','Bene. Stavo già per licenziarmi dalla spiegazione.'],'ack'):common(event);
   }else if(who.test(input)){
    event='identity';intent='identity';confidence='high';line=common(event);
    topic=topics.find(t=>t.id==='identity')??null;depth=topic?.id===prev.active?depth:1;focusAt=turn;parked=false;
   }else if(correction){
    event='correction';intent=event;
    if(explicit&&(!rejected||explicit.id!==rejected.id)){topic=explicit;depth=topic.id===prev.active?depth:1;focusAt=turn;parked=false;}
    else if((rejected&&(rejected.id===current?.id||current?.id.startsWith(rejected.id+'_')))||isolated.positive&&!explicit||/^non (?:quell[oa]|si tratta)\b/.test(input)){topic=null;depth=0;parked=true;}
    if(topic&&explicit&&topic.id!==prev.active){line=pick(topic.open,'correction');confidence='high';}
    else if(topic&&aspect){line=pick(aspect,'correction-detail');confidence='high';}
    else line=pick(responseBank.correction,'correction');
    const changed=topic?.id!==current?.id;
    const counts=accusation&&!changed&&!isolated.positive;
    const old=counts?prev.conflict:conflict;
    if(counts)conflict={...old,count:Math.min(30,old.count+1)};
    const pace=style.early?3:style.patient?5:3+hash(String(turn-conflict.count)+'|dispute')%3;
    const tier=Math.min(5,Math.max(1,conflict.count));
    const quip=chooseComedy('dispute',counts?'accusa':'correzione',tier);
    if(quip)line=changed&&topic?quip+' '+line:quip;
    if(counts&&!replay&&conflict.count>=pace&&old.round===0)gag='argument15';
    if(counts&&!replay&&conflict.count>=pace+5&&old.round===1&&turn-old.marked>=6)gag='argument30';
   }else if(ambiguous&&!ref){
    event='ambiguity';intent=event;line=pick(responseBank.clarify,'ambiguity');parked=true;
   }else if(switched&&!explicit){
    event='switch';intent=event;topic=null;depth=0;parked=true;line=common(event);
   }else{
    if(returningNow||ref&&(!explicit||explicit.id===current?.id)&&/\b(?:di prima|l altro|l altra)\b/.test(input)){
     topic=explicit??previousTopic()??(transferable&&ref?current:null);
     event=topic?'return':'unknownFollow';depth=topic?frames[topic.id]?.depth??1:0;confidence=topic?(explicit?'high':'medium'):'low';intent='return';
    }else if(explicit&&(!current||explicit.id!==current.id||switched)&&(!leading||leading.best>=3||leading.score>=3)){
     topic=explicit;depth=1;event=current?'switch':'open';confidence=leading?.best>=4?'high':'medium';intent=question?'ask':'declare';
    }else if(repair&&transferable&&!newRequest){
     event='repair';intent='clarify';confidence='medium';
    }else if(current&&(explicit||linked&&!newRequest)){
     topic=current;confidence=explicit&&leading?.best>=4||aspect?'high':'medium';
     if(question||push||linked&&repeated){
      depth=Math.min(9,prev.depth+1);event='follow';intent=push||repeated?'insist':'deepen';
     }else{event='related';intent='declare';}
    }else{
     event=cue?'unknownFollow':'unknown';intent='fallback';topic=null;depth=0;parked=true;
    }
    if(!topic){
     const keyWords=thisWords.filter(x=>!['rispondimi','insisto','rispondi','vorrei','chiedo','esiste','esistono','conosci','potresti','dimmelo','dimmela','spiegami','sarebbe'].includes(x));
     const old=prev.unknown;
     const echoes=old&&echo(keyWords,old.terms);
     const gentleLink=followPronoun||repair||/^(?:(?:ah|eh|ma|e|allora|dai|quindi|perche|si|no) )+(?:per |anche |sara |cambia |dopo |se |prima |invece |quindi |vorrei )/.test(input);
     const reuse=old&&!switched&&!hardShift&&!returningNow&&turn-old.at<=3&&(!newRequest||echoes||followPronoun)&&
        (push||repeated||echoes||gentleLink||cue&&keyWords.length<=3&&!explicitObject);
     const level=reuse?Math.min(7,old.level+(repair?0:1)):1;
     const form=repair?'spiegazione':comedy?.classify(input)??'universale';
     const base=style.patient?5:style.early?4:5;
     stage=level>=base?5:Math.min(4,level);
     unknown={at:turn,level,form,terms:[...new Set([...keyWords,...(reuse?old.terms:[])])].slice(0,30)};
     event=repair?'unresolvedRepair':event;
     line=chooseComedy('unknown',form,stage)??common(cue?'unknownFollow':'unknown');
     if(!replay&&stage===5&&!repair&&reuse&&hash(input+'|unknown|'+turn)%100<style.gag){
      gag=['whozap','ghost','strike','long'][hash(input+'|gag|'+turn)%4];
     }
    }
    else{
     focusAt=turn;parked=false;
     const at=event==='repair'?2:event==='related'?Math.min(2,Math.max(1,depth)):event==='return'&&depth<3?2:depth;
     stage=at<=2?at:at===3&&style.patient&&!hardPush.test(input)?2:at<=3?3:
       at===4&&style.early&&(intent==='insist'||hash(topic.id+'|'+turn+'|'+m)%3===0)?5:
       at<=4?4:at<=5&&style.patient&&intent!=='insist'?4:5;
     const key=['open','open','detail','deflect','mock','last'][stage];
     const freshDetail=question&&stage===3&&!push&&!repeated?isSpecific(topic,input,'detail')?.filter(t=>!prev.recent.includes(t)):null;
     const contextual=isSpecific(topic,input,key)??(freshDetail?.length?freshDetail:null);
     const narrow=question&&!contextual&&!push&&!repeated&&confidence==='medium'&&
       (separate||explicitObject&&!currentClue&&!priorMatch&&!replyMatch||/\b(?:qual[ei]|quant[oaie]|sostituir\w*|si e rott\w*|a che ora|che modello|quale piu)\b/.test(input));
     const genericMismatch=key==='detail'&&topic.id==='pets'&&/\b(?:lui|lei|l altro|l altra)\b/.test(input)&&
       /\b(?:gatt\w*|can[ei])\b.*\b(?:gatt\w*|can[ei])\b/.test(frame?.problem??'');
     const generic=event==='return'&&topic.return?.length?topic.return:topic.byMood?.[m]?.[key]??topic[key]??topic.open;
     if(price.test(input)&&stage<4)line=pick(responseBank.price,'price');
     else if(event==='repair'&&prev.lastTextTopic===topic.id&&prev.lastText&&stage===2){
      line=pick(contextual??generic,'repair-detail');if(line===prev.lastText)line=pick(responseBank.no_detail,'repair-limited');
     }else if(genericMismatch){line=pick(responseBank.clarify,'pets-referent');confidence='low';}
     else if(narrow&&stage<=3){line=chooseComedy('unknown',comedy?.classify(input)??'universale',Math.min(stage,3))??pick(responseBank.no_detail,'detail-unsupported');}
     else line=pick(contextual??generic,topic.id+key);
     if(event==='repair'&&stage===2&&line&&line!==prev.lastText)line=pick(responseBank.repair,'repair-lead')+' '+line;
     if(!replay&&stage===5&&event==='follow'&&depth>=4){
      const r=hash(topic.id+'|'+revision+'|'+m+'|proposal')%100;
      if(r<style.gag)gag=m==='incazzato'||r%3===0?'strike':r%3===1?'ghost':null;
     }
    }
   }
   if(topic&&['open','switch','follow','related','return','repair','identity','correction'].includes(event)){
    const old=frames[topic.id];
    frames[topic.id]={depth,at:turn,matched:explicit?.id===topic.id?(leading?.matched??[]):old?.matched??[],
     problem:['open','switch','correction'].includes(event)&&explicit?raw.slice(0,420):old?.problem??raw.slice(0,420),
     facts:!question&&!correction?[...(old?.facts??[]),raw.slice(0,260)].slice(-4):old?.facts??[],
     words:[...new Set([...thisWords,...(old?.words??[])])].slice(0,35),intent,
     question:question&&event!=='repair'?input.slice(0,420):old?.question??'',lastText:line};
   }
   const order=[...(prev.active&&prev.active!==topic?.id?[prev.active]:[]),...prev.previous].filter(id=>id!==topic?.id&&frames[id]);
   const next={active:topic?.id??null,depth,frames,turn,focusAt,parked,unknown,conflict,previous:[...new Set(order)].slice(0,22),lastIntent:intent,
    lastQuestion:event==='follow'||event==='open'||event==='switch'?question?input:'':event==='return'?frames[topic?.id]?.question??'':lastQuestion,
    lastText:line,lastTextTopic:topic?.id??null,recent:[...prev.recent,line].slice(-28)};
   const result=Object.freeze({text:line,topic:event==='ambiguity'?null:next.active,stage:Math.min(depth,5),responseStage:stage,event,intent,confidence,unknownStage:unknown?stage:0,contestations:conflict.count,suggestedGag:gag});
   proposals.set(result,{next,revision});return result;
  }
  function isSpecific(t,input,key){
   const areas=t?.sub??t?.aspects;if(!Array.isArray(areas))return null;
   for(const a of areas){if((a.anchors??[]).some(w=>has(input,normalize(w)))&&a[key]?.length)return a[key];}
   return null;
  }
  function commit(p,{delivered,gagStarted=false,recoverPause=false}={}){
   const rec=proposals.get(p);if(!rec||rec.revision!==revision)return false;
   state=rec.next;
   if(gagStarted&&(p.suggestedGag==='argument15'||p.suggestedGag==='argument30')||recoverPause){state.conflict={...state.conflict,round:p.suggestedGag==='argument30'||recoverPause===30?2:1,marked:state.turn};}
   if(typeof delivered==='string'){
    const text=delivered.slice(0,maxInput);state.lastText=text;state.recent[state.recent.length-1]=text;
    if(p.topic&&state.frames[p.topic])state.frames[p.topic]={...state.frames[p.topic],lastText:text};
   }
   revision++;return true;
  }
  function reset(){revision++;state=empty();}
  function observe(message,delivered='',mood){
   const p=plan(message,{mood,replay:true});
   // Tools and factual replies can open a clear topic, but do not spend satire patience.
   if(p.topic&&p.confidence==='high'&&((p.topic!==state.active&&['open','switch','identity'].includes(p.event))||
      p.topic===state.active&&p.event==='related'&&p.intent==='declare'))return commit(p,{delivered});
   state={...state,turn:state.turn+1,unknown:null,conflict:{count:0,round:0,marked:0},lastText:String(delivered??'').slice(0,maxInput),lastTextTopic:null};
   revision++;return false;
  }
  function restore(messages){
   reset();
   let request=null;const pairs=[];
   for(const msg of Array.isArray(messages)?messages:[]){
    if(msg.role==='user'){request=!msg.synthetic&&!msg.sourceChatId?msg:null;continue;}
    if(msg.role==='assistant'&&msg.conversationalReply!==false&&request){
     pairs.push([request,msg]);request=null;
    }
   }
   for(const [u,a] of pairs.slice(-maxTurns)){
    if(a.sourceChatId||g.GeremF6C?.sensitive?.(u.text)){observe('');continue;}
    if(a.f8Thread===false||!['message','ghost',undefined].includes(a.kind)){observe(u.text,a.text);continue;}
    commit(plan(u.text,{replay:true}),{delivered:a.text,recoverPause:a.f8DisputePause===15||a.f8DisputePause===30?a.f8DisputePause:0});
   }
  }
  function snapshot(){return {...state,previous:[...state.previous],recent:[...state.recent],frames:JSON.parse(JSON.stringify(state.frames))};}
  return Object.freeze({plan,commit,reset,restore,observe,snapshot});
 }
 g.GeremF8=Object.freeze({create,normalize});
})(globalThis);
