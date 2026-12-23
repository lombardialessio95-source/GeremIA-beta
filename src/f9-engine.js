(function(g){
 'use strict';
 const catalog=g.GeremF9Content;
 const retarget=/^(?:(?:e|ma|ok|ora|bene|senti) )*(?:a proposito di|passiamo a|passo a|ora parliamo di|parliamo di|invece parliamo di|cambiamo (?:tema|argomento)|lascia(?:mo)? (?:stare|perdere)|altra domanda)\b/;
 const discourse=/^(?:(?:e|ma|ah|eh|ok|quindi|allora|poi|a questo punto|va be|senti|no|dunque|tipo|beh|pure|maremma) )+|\b(?:quell[oa]|quest[oa]|stess[oa]|cioe|piuttosto|per quello|nel mio caso|prima hai|lo stesso|uguale|l altra volta|a cui|di cui|lo dicevi)\b/;
 const newTitle=/^(?:(?:e|ma|ora|senti) )*(?:domanda nuova|fuori tema|cambiamo|passiamo|a proposito|parliamo|mi racconti di|che sai d[ei]|mi spieghi cos e)\b/;
 const recallTail=/\b(?:di prima|discorso precedente|tema di prima|riprendiamol[oa]|torniamoci|come dicevamo)\b/;
 const critical=/\b(?:mi voglio (?:ammazzare|uccidere)|voglio (?:ammazzarmi|uccidermi)|faccio del male a me stess[oa]|ho ingoiato (?:candeggina|veleno)|odore di gas|perdita di gas|non (?:riesco a respirare|respira)|chiamare (?:il )?112|sto sanguinando|emergenza reale)\b/;
 const normalize=g.GeremF8.normalize;
 // Narrow high-priority safety situations. These are not comedic scenes or
 // medical diagnoses. No sensitive text is retained as a new personal fact.
 const urgentBreath=/\b(?:non (?:riesco (?:bene )?a respirare|respiro)|sto soffocando|faccio fatica a respirare|mi manca (?:molto )?l aria|non respira)\b/;
 const clearDistress=/\b(?:ho ricevuto|ho avuto|mi hanno dato|mi e arrivata) (?:oggi )?(?:una )?(?:notizia terribile|notizia tremenda|brutta notizia)\b.{0,100}\b(?:mi sento|sto|sono) (?:davvero |molto |proprio )?(?:giu|sconvolt\w*|distrutt\w*|disperat\w*)\b|\bmi sento (?:davvero|molto) (?:giu|distrutt\w*|disperat\w*)\b.{0,100}\b(?:notizia terribile|notizia tremenda|brutta notizia)\b/;
 const recentLoss=/\b(?:ho perso|m e mort[oa]|mi e mort[oa]) (?:mio|mia) (?:padre|madre|fratello|sorella|marito|moglie|figlio|figlia|compagno|compagna|genitore)\b/;
 const urgentPills=/\b(?:ho preso|aver preso|ho ingoiato|aver ingoiato|ho assunto|aver assunto) (?:(?:per sbaglio|per errore|accidentalmente) )?(?:troppe|troppi|una dose eccessiva di) (?:pillol\w*|pastigli\w*|compress\w*|farmac\w*|medicinal\w*)\b/;
 const urgentFollow=/\b(?:succede adesso|sta succedendo (?:ora|adesso)|non sto scherzando|per favore non scherzare|e una cosa seria|e un problema serio|non e uno scherzo|parlo sul serio|e proprio adesso|sta peggiorando|non passa|e ancora cosi|e successo poco fa|che devo fare adesso|aiutami subito)\b/;
 const actualSmoke=/\b(?:fum\w*|scintill\w*|fiamme|odore di bruciat\w*)\b/;
 const smokeDevice=/\b(?:tostapan\w*|portatil\w*|computer|caricabatter\w*|batteri\w*|stampant\w*|presa elettrica|router|phon|forno|frigorifer\w*)\b/;
 const urgentText={distress:'Mi dispiace che ti sia arrivata una notizia così pesante. Niente battute. Se ti va, raccontami cosa è successo; puoi anche cercare vicino a te qualcuno di cui ti fidi.',loss:'Mi dispiace. Non è il momento di fare battute. Se te la senti, dimmi cosa è successo; non devi affrontarlo da solo.',road:'Accosta e fermati appena è possibile farlo in sicurezza. Spegni il motore, fai scendere tutti e allontanatevi dal veicolo se c’è fumo o fiamme. Se c’è pericolo, chiama il 112 da un posto sicuro. Non continuare a guidare.',breath:'Se fai fatica a respirare adesso, chiama subito il 112 o chiedi a chi è vicino di farlo. Non aspettare una risposta in chat; cerca assistenza immediata.',pills:'Se pensi di aver preso troppe pastiglie, chiama subito il 112 o un Centro Antiveleni. Non aspettare i sintomi e non provocare il vomito. Tieni a disposizione la confezione o il nome del farmaco.',smoke:'Smetti di usare l’apparecchio. Scollegalo solo se è sicuro farlo; se c’è fumo importante, fiamme o pericolo allontanati e chiama il 112. Non usare acqua su un apparecchio elettrico.'};
 function urgentKind(s,old){
  if(urgentBreath.test(s))return 'breath';
  if(urgentPills.test(s)&&!/\b(?:non ho (?:preso|assunto|ingoiato)|non credo di aver (?:preso|assunto|ingoiato))\b/.test(s))return 'pills';
  if(recentLoss.test(s))return 'loss';
  if(clearDistress.test(s))return 'distress';
  if(actualSmoke.test(s)&&! /\b(?:non fa fumo|non fuma|senza fumo|per finta)\b/.test(s)&&/\b(?:sto guidando|mentre guido|sono al volante|mentre sto guidando)\b/.test(s)&&/\b(?:auto|macchina|motore|veicol\w*)\b/.test(s))return 'road';
  if(actualSmoke.test(s)&&! /\b(?:non fa fumo|non fuma|senza fumo|per finta)\b/.test(s)&&(smokeDevice.test(s)||['printer','laptop','lot_tostapane','lot_router','battery'].includes(old?.active)))return 'smoke';
  return old?.lastAcute&&urgentFollow.test(s)?old.lastAcute:null;
 }
 const ids=Object.keys(catalog);
 const neutral=/^(?:(?:eh|ah|ok|perfetto|bene|va bene) )?(?:(?:grazie|ti ringrazio)(?: ancora| davvero| mille)?|capito|ho capito|ok|okay|va bene|buono|hai ragione|ahah\w*|lol|ciao|buongiorno|buonasera)$/;
 const repair=/\b(?:non ho (?:ben )?capito|non ti seguo|non mi torna|che (?:volevi dire|intendi|vuol dire)|in che senso|ripetimelo|rispieg\w*|piu semplice)\b/;
 const correctiveContrast=/^(?:mi correggo|correggo|avevo detto|ho detto|parlavo|non parlavo|intendevo|dicevo|non intendevo|in realta|no)\b.{0,110}\b(?:non|ma|bensi|invece)\b/;
 const correction=/\b(?:non (?:intendo|intendevo|parlo di|parlavo di|mi riferivo|ho detto|e quello|e quella)|intendevo|mi riferivo a|volevo dire|hai capito male|hai frainteso|correggo|in realta era)\b/;
 const accusation=/^(?:no )?(?:non hai capito|non ci hai capito niente|sei fuori tema|non rispondi|ti sbagli)$/;
 const shift=/\b(?:basta con (?:questa|quella|la) (?:storia|gag|cosa|battuta|questione)|non (?:voglio piu|mi va piu di) parlarne|non mi interessa piu|non voglio (?:piu sentire|continuare) (?:questa|quella|la) (?:storia|gag|battuta|questione)|finiamola|chiudiamo (?:il discorso|l argomento)|smettiamola|cambio (?:di )?(?:tema|argomento|discorso)|pass(?:iamo|o) (?:ad altro|a)|a proposito di|altra domanda|lascia(?:mo)? (?:stare|perdere)|parliamo d altro|cambiamo (?:tema|argomento|discorso))\b/;
 const returning=/\b(?:torniamo|torno|riprendiamo|ritorniamo|tornando|torniamoci|di prima|discorso precedente|come dicevamo)\b/;
 const refer=/^(?:(?:e|ma|dai|senti|allora|eh|no|ok|invece) )*(?:perche|come (?:mai|faccio|lo|la|li|le|ne|risolvo|si\b)|che (?:ci vuole|faccio|succede|cambia|vuol dire|devo fare)|cosa (?:devo fare|faccio|serve|cambia|succede)|e (?:difficile|facile|complicato|normale|possibile|meglio|peggio|utile|pericoloso)|quindi|quando|quanto (?:costa|dura|ci|ne|vale|tempo)|devo|dovrei|posso|e se|se (?:non|lo|la|li|ne|gli)|lo\b|la (?:metto|tolgo|sposto|chiudo|apro|lascio)\b|gli\b|ne\b|ci\b|lui\b|lei\b|quel(?:lo|la)\b|dimmi|dimmelo|spieg\w*|continua|insisto|ancora|cioe|funziona|non (?:va|funziona)|succede|serve|provo|funzionerebbe|servirebbe|cambierebbe|rimarrebbe|l altro|l altra)\b/;
 const linkedClause=/^(?:(?:e|ma|eh|no|dai|senti|allora|poi|pero|ah|si|ok|ora|appunto|quindi) )*(?:int(?:endo|endevo)|parlav[oa]|dico|mi riferisco|mi hai detto|hai detto|come (?:capisco|rendo|faccio)|(?:per|a) (?:entrare|uscire|capire|provare)|se\b|posso\b|forse\b|dai\b|fammi (?:una prova|un esempio|un favore)|che (?:mi consigli|cosa posso|ne so)|c e un modo|vai\b|pure\b|non (?:mi serve|te lo|farlo|farla|bisogna|mi dire)|l ho\b|l ha\b|gliel ho\b|lo (?:ho|fa|faccio)|le (?:ho|fa|faccio)|gli (?:ho|fa|faccio)|a (?:lui|lei|te)|(?:ha|hanno) (?:risposto|fatto|detto|smesso)|macche\b|mi sa che)\b/;
 const explicitExcluded=/\b(?:non (?:posso|voglio|riesco a|devo) (?:usar\w*|mett\w*|mangi\w*|aggiung\w*)|niente|senza|non per|non c entra|non era)\s+([^.,;!?]{2,55})/;
 const newSubject=/\b(?:conosci|ti piace|che ne pensi (?:di|del|della)|parlami (?:di|del|della)|raccontami (?:di|del|della)|come funziona|che cos e|chi e|che cosa e|sai cos e|hai mai sentito|ho (?:comprato|preso|visto|scoperto)|vorrei sapere|mi incuriosisce)\s+(?:(?:la|il|l|le|i|un|una|della|del|di) )?([a-z][a-z]+)\b/;
 const noise=new Set('ancora quello quella questa questo piu meglio anche serve prima dopo faccio questo cosa come quando quanto perche allora proprio soltanto invece niente davvero bene male tutto tutti altro stessa stesso certo esempio spiegami dimmelo possibile situazione problema detta detto dici dicevo succede funziona riesco adesso ancora provo posso voglio mandami penso conviene davvero sempre poco tanto quindi sarebbe quale quali alcune alcuni usando insieme senza sopra sotto vicino oppure finche tanto dovrebbe chiamano fatto faccia ancora scusa senti'.split(' '));
 const useful=s=>s.split(' ').filter(x=>x.length>=4&&!noise.has(x));
 const trim=s=>String(s??'').slice(0,1400);
 const unique=a=>[...new Set(a)];
 function near(a,b){
  if(Math.abs(a.length-b.length)>1)return false;
  let x=0,y=0,d=0;
  if(a.length>b.length)[a,b]=[b,a];
  while(x<a.length&&y<b.length){
   if(a[x]===b[y]){x++;y++;continue;}
   if(++d>1)return false;
   if(a.length===b.length){if(a[x]===b[y+1]&&a[x+1]===b[y])return a.slice(x+2)===b.slice(y+2);x++;}
   y++;
  }
  return d+Number(y<b.length)<=1;
 }
 function subject(s){
  const first=s.match(/^(?:(?:no|ma) )?non (?:sto )?(?:intendo|intendevo|parlo di|parlavo di|parlando di|mi riferivo a|si tratta di|volevo|e)\s+(.+)$/);
  if(first){const sides=first[1].split(/\b(?:ma|bensi|piuttosto|intendevo|volevo dire|parlo di|mi riferivo a)\b/);return {positive:sides.slice(1).join(' ').trim(),negative:sides[0].trim()};}
  const rest=s.match(/^(.*?)\b(?:intendevo|mi riferivo a|volevo dire) (.+)$/);
  if(rest)return {positive:rest[2],negative:/\bnon\b/.test(rest[1])?rest[1]:''};
  const tail=s.match(/^(.+?) (?:e non|non invece|non il|non la|non lo) (.+)$/);
  if(tail&&(correction.test(s)||correctiveContrast.test(s)))return {positive:tail[1],negative:tail[2]};
  return {positive:s,negative:''};
 }
 const prorogaRequest=s=>/\b(?:letter\w*|messagg\w*|mail)\b/.test(s)&&/\bprorog\w*\b/.test(s)&&/\b(?:scriv\w*|prepar\w*|chied\w*|formul\w*)\b/.test(s)&&!/\bnon (?:voglio|devo|intendo)\b/.test(s);
 const prorogaDetail=s=>/\b(?:due|2) giorn\w* (?:in piu|aggiuntiv\w*)\b|\baltri due giorn\w*\b/.test(s);
 function known(s,current){
  if(prorogaRequest(s)||current==='lot_proroga'&&prorogaDetail(s))return ['lot_proroga'];
  const pet=/\b(?:can[ei]|cagn\w*|cucciol\w*|bau|bassott\w*|carlino|labrador)\b/;
  const feline=/\b(?:gatt\w*|feli\w*)\b/;
  const storm=Boolean(pet.test(s)||current==='pets'&&!feline.test(s)||current==='storm'&&!feline.test(s)||/\b(?:tuon\w*|temporali?\w*)\b/.test(s)&&/\b(?:paur\w*|scapp\w*|sotto|trem\w*|rintan\w*)\b/.test(s));
  const explicitLot=(g.GeremF9Lot??[]).filter(r=>r.pattern.test(s)&&!(r.id==='BASE-0282'&&/^(?:invece|stavolta|ora|adesso) non (?:li|ne) /.test(s)&&current!=='printer'));
  const explicitTopics=unique(explicitLot.map(r=>r.topic));
  if(explicitTopics.length===1&&!/\b(?:confront\w*|differenza|invece di|oppure)\b/.test(s)) return explicitTopics;
  const tests=ids.filter(id=>(id!=='storm'||storm)&&(catalog[id].entity.test(s)||catalog[id].typo&&useful(s).some(w=>near(w,catalog[id].typo))));
  // A deliberately disabled radio is a battery test, not a new conversation.
  if(tests.includes('wifi')&&(current==='battery'||tests.includes('battery'))&&/\b(?:spen\w*|disattiv\w*|consum\w*|modalita aereo|senza|stacc\w*)\b/.test(s))
   return tests.filter(id=>id!=='wifi').concat(tests.includes('battery')?[]:['battery']);
  return tests;
 }
 function aspectFor(spec,s,raw,current,reply){
  if(spec===catalog.lot_proroga&&(prorogaRequest(s)||prorogaDetail(s)))return 'lot:PR025';
  const lot=(spec.lot??[]).filter(r=>r.pattern.test(s));
  if(lot.length===1)return 'lot:'+lot[0].id;
  const matches=Object.entries(spec.aspects).filter(([k,v])=>!k.startsWith('lot:')&&v[0]?.test(s));
  if(!matches.length)return null;
  if(spec===catalog.printer){
   for(const k of ['nessuno','troppi','storto','inchiostro'])if(matches.some(([a])=>a===k))return k;
   if(current&&['nessuno','troppi','storto'].includes(current)&&matches[0][0]==='carta')return current;
  }
  if(spec===catalog.wifi&&matches.some(([k])=>k==='senza_internet'))return 'senza_internet';
  if(spec===catalog.carbonara){
   if(/\bacqua (?:di cottura|della pasta)\b|\b(?:goccio|mestol\w*) (?:di )?acqua\b/.test(s))return 'cottura';
   if(/\b(?:formato|pasta (?:corta|lunga)|spaghetti|rigatoni|bucatini|penne|mezze maniche)\b/.test(s)&&
    /\b(?:vanno|uso|formato|quale|meglio|invece|o|faccio con)\b/.test(s)&&!/^quando (?:li|la) (?:butto|butti)/.test(s))return 'formato';
   if(/\b(?:boll\w*|acqua|pentola)\b/.test(s)&&/\b(?:devo|metto|boll\w*|quando|quanta)\b/.test(s)&&! /\bacqua (?:di cottura|della pasta)\b/.test(s))return 'acqua';
  }
  if(matches.length>1){
   // A conjunction or a comparison may explicitly keep the last referent.
   if(/\b(?:anche|invece|oppure)\b/.test(s)){
    const after=s.split(/\b(?:anche|invece|oppure)\b/).at(-1);
    const contrast=matches.filter(([,v])=>v[0].test(after));if(contrast.length===1)return contrast[0][0];
   }
   if(current&&matches.some(([k])=>k===current)&&/\b(?:quell[oa]|stess[oa]|lo dicevi|intendevi)\b/.test(s))return current;
   if(reply&&/\b(?:dici|detto|chiedevo|parlavi|intendi)\b/.test(s)){
    const echoed=matches.filter(([,v])=>v[0].test(normalize(reply)));if(echoed.length===1)return echoed[0][0];
   }
   // Explicit earlier token is usually the focus; a tie prefers author order.
   matches.sort((a,b)=>s.search(a[1][0])-s.search(b[1][0]));
  }
  return matches[0][0];
 }
 const lines={
  angry:['Basta. Mi hai fatto davvero incazzare: questo discorso è chiuso.','Mi hai rotto. Non dico un’altra parola su questa storia.','Oh, basta! Mi sta venendo il nervoso solo a vedertelo riscrivere.','Adesso m’incazzo sul serio. Cambia discorso.','No, cazzo. Su questa storia non apro più bocca.'],
  closed:['Hai finito la mia pazienza, non le lettere sulla tastiera. Cambia argomento.','È ancora no. Non è che tornando lo trovi aperto.','Su questo non mi muovo. Fai pure il giro largo se ti serve allenamento.','Ti vedo tentare la porta di servizio. È chiusa pure quella.','Hai rimesso il disco. Io ho staccato il giradischi.'],
  refuse:['No. Ho già regalato troppe competenze a questa conversazione.','Il prossimo dettaglio lo scopri senza di me. È un’esperienza educativa, pare.','Tutto il resto è tra te e la tua capacità di arrangiarti.','Mi rifiuto. E per una volta non è nemmeno pigrizia.'],
  unclear:['A cosa ti riferisci? Ho il vizio di non scegliere al buio.','Quale delle due cose? Non ho intenzione di sbagliare con entusiasmo.','Dammi il soggetto. Non mi pagano abbastanza per andarmelo a cercare.'],
  reject:['Allora tolgo quello dal discorso. Qual è quello giusto?','Va bene, non quello. Adesso dimmi il resto e non facciamone una trilogia.'],
  repair:['No, aspetta.','Detta meglio:','Era più facile dirla così:']
 };
 function create({rng=Math.random,noMoods=false}={}){
  const legacy=g.GeremF8.create({rng});
  const pending=new WeakMap();
  const blank=()=>({turn:0,active:null,order:[],frames:new Map(),recent:[],lastReply:'',lastTopic:null});
  let state=blank(),serial=0;
  const salt=Math.floor(rng()*0x100000000);
  function hash(s){let h=(2166136261^salt)>>>0;for(const c of s)h=Math.imul(h^c.charCodeAt(0),16777619)>>>0;return h;}
  function plan(message,{mood='scocciato',replay=false,mainSceneExternal=false}={}){
   if(noMoods)mood='neutral';
   const raw=trim(message),s=normalize(raw),tone=normalize(mood?.id??mood?.name??mood);
   const p=legacy.plan(raw,{mood,replay});
   const old=state,at=old.turn+1,history=old.frames.get(old.active);
   const smokeRisk=(old.active==='lot_tostapane'||/\btostapan\w*\b/.test(s))&&/\b(?:fum\w*|scintill\w*|fiamme|odore di bruciat\w*)\b/.test(s)&&!/\b(?:non fa fumo|non fuma|senza fumo)\b/.test(s);
   const drivingRisk=(old.active==='lot_messaggio_ritardo'||/\b(?:messagg\w*|scriv\w*|telefono|avvis\w*)\b/.test(s))&&/\b(?:sto guidando|mentre guido|sono al volante|mentre sto guidando)\b/.test(s);
   const laptopRisk=old.active==='laptop'&&history?.aspect==='lot:BASE-0289'&&/\b(?:bors\w*|zain\w*|custodi\w*)\b/.test(s)&&!/\b(?:e spento|l ho spento|lo spengo)\b/.test(s);
   const acute=urgentKind(s,old);
   const sensitiveText=acute?urgentText[acute]:g.GeremF6C?.sensitive?.(raw);
   const practicalSafety=sensitiveText|| (smokeRisk?'Smetti di usare il tostapane. Scollegalo solo se è sicuro farlo; se ci sono fiamme o pericolo allontanati e chiama i soccorsi. Non usare acqua su un apparecchio elettrico.':drivingRisk?'Non scrivere mentre guidi. Fermati in sicurezza oppure chiedi a un passeggero di inviare il messaggio.':laptopRisk?'No: se resta acceso o caldo, non riporlo nella borsa. Spegnilo completamente e verifica che si sia arrestato prima di riporlo.':null);

   const pick=(pool,tag)=>{if(!pool?.length)return null;const fresh=pool.filter(x=>!old.recent.includes(x));const allowed=fresh.length?fresh:pool.filter(x=>x!==old.lastReply);
    let list=allowed.length?allowed:pool;
    if(list.length>1&&/assonnato|annoiato|incazzato/.test(tone)&&hash(tag+at)%3!==0)list=[...list].sort((a,b)=>a.length-b.length).slice(0,Math.ceil(list.length*.7));
    return list[hash(s+at+tone+tag)%list.length];};
   const pureConstraint=/^(?:(?:no|ma) )?non (?:ti chiedo di|ti sto chiedendo di|ti sto dicendo di) [a-z ]{3,100}$/.test(s)&&!/[?;:,]/.test(raw);
   const isRepair=repair.test(s),isAccusation=!isRepair&&(accusation.test(s)||Boolean(g.GeremF8D?.accuse.test(s))),isCorrection=!isRepair&&(pureConstraint||correction.test(s)||correctiveContrast.test(s)||isAccusation||/^mica (?:ho detto|intendevo|parlavo|mi riferivo|volevo dire)\b/.test(s)||/^no\b.*\b(?:invece|non |parlavo|dico|dicevo)\b/.test(s));
   const gratitude=/^(?:oh |ah |ok |va bene )?(?:grazie(?: mille| tante)?|ti ringrazio) (?:per (?:la risposta|il consiglio|la spiegazione|l aiuto|il chiarimento)|della risposta|del consiglio|dell aiuto)(?: davvero| comunque| \d+)?$/.test(s);
   const social=((neutral.test(s)||gratitude)&&!raw.includes('?'))||['thanks','laughter','greeting','ack'].includes(p.event)&&!raw.includes('?');
   const parts=subject(s);
   // Corrective clause with explicit comma-separated replacement, e.g. 'non intendevo X, Y'.
   if(isCorrection&&parts.negative&&!parts.positive&&/[,;:]/.test(raw)){
    const clause=normalize(raw.split(/[,;:]/).at(-1));
    if(clause&&!/^non\b/.test(clause)&&/\bnon (?:intendo|intendevo|parlo di|parlavo di|parlando di|mi riferivo a|si tratta di|volevo)\b/.test(normalize(raw.split(/[,;:]/)[0]))&&known(clause,old.active).length===1){parts.positive=clause;parts.negative=normalize(raw.split(/[,;:]/)[0]);}
   }
   if(!parts.negative&&/^non (?:di |del |della |parlavo del |parlavo della )/.test(s)&&!/\b(?:ma|bensi)\b/.test(s)){parts.negative=s;parts.positive='';}
   if(shift.test(s)&&!isCorrection){const suffix=raw.split(/[.!?;,:]+/).filter(Boolean);if(suffix.length>1){const candidate=normalize(suffix.at(-1));if(!shift.test(candidate))parts.positive=candidate;}}
   let positive=parts.positive;
   if(retarget.test(positive)&&!refer.test(positive)) positive=positive.replace(retarget,'').trim();
   const excluded=known(parts.negative,old.active);
   const menuDetail=old.active==='lot_vegetariano_menu'&&!shift.test(s)&&!retarget.test(s)&&/\b(?:risotto|pasta|legum\w*|verdura|latticin\w*|uov[ae]|formagg\w*|brod\w*)\b/.test(s)&&/\b(?:posso|puo|va|vanno|mang\w*|metto|faccio|scelgo|chiedo|meglio)\b/.test(s);
   const maybeLot=history?.aspect?.startsWith('lot:')?history.aspect.slice(4):null;
   const lotFollow=!isCorrection&&!shift.test(s)&&!retarget.test(s)&&(
     maybeLot==='BASE-0404'&&/\b(?:pausa|turn\w*|studio|stud\w*|dormire|sonno|ripass\w*)\b/.test(s)||
     maybeLot==='BASE-0304'&&/\b(?:javascript|ritorna|return|restitui\w*|lista|log|effett\w*)\b/.test(s)||
     maybeLot==='TE056'&&/\b(?:ramo|commit|backup|modific\w*|worktree|revert|rollback|salv\w*)\b/.test(s)||
     maybeLot==='BASE-0446'&&/\b(?:stampant\w*|frigorifer\w*|frigo)\b/.test(s)&&/\b(?:esperienz\w*|scioper\w*|prima|dopo|piu)\b/.test(s)||
     maybeLot==='BASE-0289'&&/\b(?:sospension\w*|impostazion\w*|bors\w*|zain\w*|coperchi\w*)\b/.test(s));
   const matches=(menuDetail||lotFollow?[old.active]:known(positive,old.active)).filter(id=>!excluded.includes(id)||catalog[id].aspects&&isCorrection&&id===old.active&&
    aspectFor(catalog[id],positive,raw,history?.aspect)!==aspectFor(catalog[id],parts.negative,raw,history?.aspect));
   const referBack=returning.test(s)||recallTail.test(s),explicitShift=(shift.test(s)||retarget.test(s)||newTitle.test(s))&&!isCorrection;
   let key=null,confidence='low',mode='',ambiguous=false;
   const candidateOld=p.topic?.startsWith('printer')?'printer':p.topic;
   const direct=newSubject.exec(positive)||/^(?:(?:e|ma|ora|senti) )*(?:domanda sul|domanda sulla|a proposito di) (?:un |una |il |la )?([a-z][a-z]+)\b/.exec(positive);
   const contextDependent=refer.test(positive)||linkedClause.test(positive)||discourse.test(positive)||/^(?:ma |e )?(?:davvero|sicuro|nemmeno|per |quindi|anche|troppo|neanche|non |fammi|mi (?:dici|spieghi|racconti)|puoi|potresti)\b/.test(positive);
   const named=Boolean(direct?.[1]&&!noise.has(direct[1])&&!/^(?:dirmi|funziona|sarebbe|rimane|una|uno?)$/.test(direct[1]));
   const sameUnknown=(frame)=>Boolean(frame?.unknown&&direct&&frame.terms.includes(direct[1]));
   const recentKeys=old.order.filter(id=>id!==old.active&&old.frames.has(id));
   if(social){key=old.active;mode='social';}
   else if(parts.negative&&!positive&&excluded.includes(old.active)){
    const spec=catalog[old.active],negatedAspect=spec&&aspectFor(spec,parts.negative,raw,history?.aspect);
    if(negatedAspect&&negatedAspect!=='base'&&!spec.entity.test(parts.negative)){key=old.active;mode='reject-aspect';}
    else mode='reject';
   }else if(parts.negative&&!positive){
    const spec=catalog[old.active],negated=spec&&aspectFor(spec,parts.negative,raw,history?.aspect);
    if(negated){key=old.active;mode='reject-aspect';}else if(old.active&&!excluded.includes(old.active)){key=old.active;mode='exclude-other';}else mode='reject';
   }else if(matches.length>1){
    const alternatives=matches.filter(x=>x!==old.active);
    if((isCorrection||explicitShift)&&alternatives.length===1){key=alternatives[0];confidence='high';}
    else if(/\b(?:insieme|confront\w*|meglio|differenz\w*)\b/.test(positive)&&matches.every(k=>['rivals','hal','skynet','film'].includes(k))){mode='comparison';key=old.active&&matches.includes(old.active)?old.active:matches[0];confidence='medium';}
    else ambiguous=true;
   }else if(matches.length===1){key=matches[0];confidence='high';}
   else if(referBack&&!explicitShift&&!named){
    const eligible=recentKeys.filter(k=>!excluded.includes(k));
    if(eligible.length===1||eligible.length>1&&recallTail.test(s)&&!old.frames.get(eligible[0])?.unknown){key=eligible[0];confidence='medium';mode='return';}
    else if(eligible.length>1)ambiguous=true;
    else if(old.active&&!excluded.includes(old.active)){key=old.active;mode='follow';confidence='low';}
   }else if(old.active&&!excluded.includes(old.active)&&!explicitShift&&(!named||sameUnknown(history))){
    const sp=catalog[old.active],hasAspect=sp&&aspectFor(sp,positive,raw,history?.aspect,old.lastReply);
    const unrelatedCorrection=isCorrection&&parts.positive!==s&&!hasAspect&&!contextDependent&&!sameUnknown(history);
    const legacyFresh=candidateOld&&candidateOld!==old.active&&['open','switch'].includes(p.event)&&p.confidence==='high'&&
     !(old.active==='storm'&&candidateOld==='pets'&&hasAspect);
    const opensDifferent=named&&!sameUnknown(history)&&!catalog[old.active]?.aspects?.[history?.aspect]?.[0]?.test(positive);
    const lexicalTie=history?.terms?.some(w=>useful(positive).includes(w));
    // Continuity charges the current episode without claiming that we understood the new detail.
    if(!legacyFresh&&!unrelatedCorrection&&!opensDifferent){
     key=old.active;
     confidence=hasAspect||isRepair&&old.lastTopic===key?'medium':'low';
     if(!hasAspect&&!isRepair&&!contextDependent&&!lexicalTie&&!isCorrection)mode='implicit-low';
    }
   }
   if(!key&&!mode&&!ambiguous&&positive&&!catalog[candidateOld]&&candidateOld&&
    (p.confidence==='high'&&!(named&&p.topic===old.active&&!['open','switch'].includes(p.event))||p.event==='follow'&&!named&&!explicitShift&&old.frames.has(candidateOld))&&!excluded.includes(candidateOld)){key=candidateOld;confidence=p.confidence;}
   if(!key&&!mode&&!ambiguous&&positive&&(!explicitShift||!shift.test(positive))){
    const terms=useful(positive).filter(x=>!noise.has(x));
    const label=direct?.[1]??terms.at(-1)??'generico';
    const oldKey='?'+label.slice(0,45);
    if((named||explicitShift||referBack)&&old.frames.has(oldKey))key=oldKey;
    else if(!explicitShift&&old.active?.startsWith('?')&&!named)key=old.active;
    else if(terms.length||!old.active&&!refer.test(positive))key=oldKey;
   }
   const frames=new Map(old.frames);
   const spec=catalog[key],previous=key&&frames.get(key);
   const isReturn=Boolean(key&&key!==old.active&&previous);
   let action=mode|| (ambiguous?'ambiguous':isCorrection?'correction':isRepair?'repair':isReturn?'return':key===old.active?'follow':key?'open':'unknown');
   let anchoredAspect=spec?aspectFor(spec,positive,raw,previous?.aspect,old.lastTopic===key?old.lastReply:''):null;
   const priorLot=spec?.lot?.find(r=>'lot:'+r.id===previous?.aspect);
   // Keep the precise incident rather than a generic old topic when a detail still belongs to it.
   if(priorLot&&!anchoredAspect?.startsWith('lot:')&&!isCorrection&&!explicitShift){
    const sameDetail=menuDetail||lotFollow||priorLot.id==='BASE-0286'&&/\b(?:dispositiv\w*|telefon\w*|altr\w*|navig\w*|controll\w*)\b/.test(s)||
       priorLot.id==='BASE-0281'&&/\b(?:cart\w*|fogl\w*|guid\w*|umid\w*|rull\w*)\b/.test(s)||
       priorLot.id==='BASE-0447'&&/\b(?:tostatur\w*|abbass\w*|livell\w*|fum\w*)\b/.test(s);
    if(sameDetail)anchoredAspect=previous.aspect;
   }
   let aspect=anchoredAspect;
   const answeredBefore=/\b(?:gia (?:provato|fatto|detto|tentato)|l ho gia|provato gia|non cambia|non ha funzionato|non e servito|soluzione gia)\b/.test(positive);
   const contrastNegative=/\b(?:non e |non era |non voglio |non intendo |non va |non l ho |non ho |non per )/.test(positive);
   const reasonedFactual=Boolean(!answeredBefore&&!contrastNegative&&(anchoredAspect||spec&&key===old.active&&contextDependent&&raw.includes('?')));
   const negatedAspect=spec&&aspectFor(spec,parts.negative,raw,previous?.aspect);
   const hard=spec&&explicitExcluded.exec(positive);
   const hardAspect=hard&&aspectFor(spec,hard[1],raw,previous?.aspect);
   const suppressed=new Set(previous?.excluded??[]);
   if(negatedAspect)suppressed.add(negatedAspect);
   if(hardAspect&&!(anchoredAspect===hardAspect&&anchoredAspect?.startsWith("lot:")&&!parts.negative))suppressed.add(hardAspect);
   if(spec===catalog.carbonara&&/\bguanciale non c entra\b/.test(positive))suppressed.add('guanciale');
   if(aspect&&aspect!==hardAspect&&isCorrection&&/\b(?:invece uso|posso usare|va bene|lo rimetto|l ho aggiunto)\b/.test(positive)&&aspect!==negatedAspect)suppressed.delete(aspect);
   if(!aspect&&spec&&(isRepair||contextDependent||isReturn||mode==='exclude-other'))
    aspect=previous?.aspect??'base';
   if(suppressed.has(aspect))aspect=spec===catalog.carbonara&&suppressed.has('uova')?'alternativa':null;
   if(spec===catalog.carbonara&&suppressed.has('uova')&&(!aspect||aspect==='base'))aspect='alternativa';
   const status=key&&mode!=='social'&&mode!=='reject-aspect'&&mode!=='exclude-other'&&!ambiguous;
   const previousCount=previous?.count??(key==='storm'&&old.active==='pets'?history?.count??0:0);
   // Valid retargeting/repair of our own mistake never adds a new penalty to an existing frame.
   const counted=status&&(!isCorrection||!previous)&&!critical.test(s)&&!practicalSafety;
   const count=key?Math.min(6,previousCount+Number(counted)):0;
   const exhausted=count>=6;
   let stage=count,spoken=null,detailed=false,gag=p.suggestedGag;
   const activeLot=spec?.lot?.find(r=>'lot:'+r.id===aspect&&!suppressed.has(aspect));
   // Small targeted rejoinders for verified follow-up cases, with refusal still governed by the topic counter.
   const prorogaDraft=activeLot?.id==='PR025'&&count<=3&&(prorogaDetail(s)
    ?'«Buongiorno, chiedo gentilmente una proroga di due giorni rispetto alla scadenza prevista. Grazie per la disponibilità.»'
    :prorogaRequest(s)?'Di quanti giorni deve essere la proroga? Così posso proporti due righe senza inventare la nuova scadenza.':null);
   const contextualDetail=prorogaDraft||count<=3&&count>1&&activeLot&&(
      activeLot.id==='BASE-0286'&&/\b(?:anche (?:quell[oa]|l altro|l altra)|nessun\w*).{0,28}non navig\w*\b/.test(s)?'Se anche l’altro dispositivo non naviga, il guasto potrebbe riguardare router o linea. Controlla le spie Internet; cinque tacche non bastano.':
      activeLot.id==='BASE-0447'&&/\b(?:abbass\w*|riduc\w*)\b.{0,25}tostatur\w*/.test(s)?'Sì, riduci il livello di tostatura se l’apparecchio funziona normalmente. Se scalda in modo anomalo o fa fumo, smetti di usarlo.':
      activeLot.id==='PR010'&&/\brisotto\b/.test(s)?'Sì, se usi un brodo vegetale e verifichi eventuali formaggi e preferenze dell’ospite. Hai trovato una cena senza due cucine.':
      activeLot.id==='PR010'&&/\b(?:latticin\w*|uov[ae]|formagg\w*)\b/.test(s)?'Chiediglielo: vegetariano non significa necessariamente senza latte o uova. Controlla anche eventuali allergie.':
      null);
   const form=g.GeremF8D?.classify(s)??'universale';
   const inappropriate=/\b(?:illecit\w*|non posso aiutarti a|in un altra lingua|rendere piu comodo|cosi non fai danni|fare male|aggir\w*|modo per dopo|la versione per finta|scrivere quella parte|non lo scrivo|renderlo usabile|senza entrare nei dettagli|istruzioni|posso darti una mano su altro|conseguenze legali|bersaglio|usare come|sostanza non cambia|sono incompatibili|la versione teorica|reale o inventato|non ci entro con i dettagli)\b/;
   const editorial=(kind,tag=kind)=>pick(g.GeremF9BEditorial?.pool(kind,tone,count,form,{choice:ambiguous||matches.length>1,reprise:Boolean(old.lastInput===s||/\b(?:te lo richiedo|l ho gia chiesto|di nuovo la stessa cosa)\b/.test(s))}).filter(t=>!inappropriate.test(normalize(t))),tag);
   if(practicalSafety){spoken=practicalSafety;gag=null;action='protected';}
   else if(critical.test(s)){
    spoken=g.GeremF6C?.sensitive?.(raw)||'Se c’è un pericolo immediato, contatta subito il 112 o i servizi di emergenza locali. Non aspettare questa chat.';gag=null;action='protected';
   }else if(status&&exhausted){
    stage=6;action=previousCount<6?'anger':'exhausted';
    const worried=key==='storm'&&/\b(?:mi fa pena|mi dispiace|mi preoccupa|pover\w*|sto in ansia|ho paura per lui|mi si stringe il cuore)\b/.test(s);
    spoken=worried?pick(['Sti maledetti tuoni. Ce l’ho col cielo, non col cane. Su questa storia però mi fermo qui.','Che rabbia questo temporale. Non è colpa sua. E io su questo oggi ho finito di parlare.'],'storm boundary'):
     ((activeLot&&pick(activeLot.groups[4],activeLot.id+action))??editorial(previousCount<6?'anger':isReturn?'return':'closed')??pick(previousCount<6?lines.angry:lines.closed,action));
    // Only the first crossing may request an invasive gag; actual permission remains with D23.
    gag=null;
    const chance=hash('dispetto|'+key+'|'+s+'|'+at)%100;
    if(!replay&&key.startsWith('?')&&at-(previous?.lastGag??-100)>=9&&chance<24){
     gag=['whozap','ghost','long','strike'][Math.floor(chance/6)];
    }else if(!worried&&!replay&&previousCount<6&&chance<(/incazzato/.test(tone)?27:9))gag='strike';
   }else if(ambiguous){spoken=editorial('clarify')??pick(lines.unclear,'ambiguous');gag=null;}
   else if(mode==='reject'||mode==='reject-aspect'||mode==='exclude-other'){
    spoken=editorial('correction')??pick(lines.reject,mode);gag=null;
    if(mode==='exclude-other')spoken=editorial('correction')??spoken;
   }else if(isAccusation&&!parts.negative&&parts.positive===s){spoken=editorial('contest')??p.text;}
   else if(contextualDetail&&status){spoken=contextualDetail;detailed=true;gag=null;}
   else if(activeLot&&status&&!answeredBefore&&!contrastNegative&&(confidence==='high'||contextDependent||isRepair||isReturn)){
    const group=count>=4?3:count===3?2:count===2||isRepair?1:0;
    spoken=pick(activeLot.groups[group],'lot:'+activeLot.id+':'+group);detailed=group===1;gag=null;
   }else if(spec&&status){
    let pool=spec.aspects[aspect??'base']??spec.aspects.base;
    if(mode==='comparison'){
     spoken=pick(['Non sono intercambiabili. Scegline uno prima che debba fingermi diplomatico.','Mi chiedi una classifica di colleghi? Prima decidiamo chi stai confrontando, poi li offendo con ordine.'],'comparison');
    }else if(count<5&&(answeredBefore||!anchoredAspect&&!contextDependent&&(count>=2||contrastNegative)||contrastNegative&&!anchoredAspect)){
     spoken=editorial(answeredBefore?'impatient':isCorrection?'correction':'evasion')??pick(lines.unclear,'not-grounded');gag=null;
    }else if(!aspect&&confidence!=='high'&&!referBack&&!isRepair&&count<5){
     spoken=editorial(isCorrection?'correction':count>=3?'impatient':'evasion')??pick(lines.unclear,'loose');
    }else if(count>=5){
     spoken=editorial('closed')??pick(lines.refuse,'refuse');
    }else if(count===4||count===3&&tone==='incazzato'){
     spoken=pick(pool.slice(2),'impatient')+' '+(editorial('impatient')??'Non farmela spiegare di nuovo.');
    }else if(count===3&&anchoredAspect&&anchoredAspect!==previous?.aspect&&reasonedFactual){
     spoken=pool[1];detailed=true;
    }else if(count===3&&!isRepair||count===2&&tone==='annoiato'&&hash(s)%4===0){
     spoken=pick(pool.slice(2),'deride');
    }else if(count===2||isRepair||count<=2&&/\b(?:quanto costa|quanti soldi)\b/.test(s)){
     if(/\b(?:quanto costa|che prezzo|quanti soldi)\b/.test(s))spoken='Non ho un prezzo verificato. Il numero me lo potrei anche inventare, il conto poi arriva a te.';
     else if(reasonedFactual||isRepair&&anchoredAspect){spoken=pool[1];detailed=true;}
     else spoken=editorial(isRepair?'clarify':'evasion')??pick(lines.unclear,'factual-missing');
     if((isRepair||isCorrection)&&spoken===old.lastReply)spoken=pick(pool.slice(2),'rephrase');
    }else spoken=pick(pool.slice(2),'open');
    gag=null;
   }else if((key?.startsWith('?')||mode==='implicit-low'||!spec&&key===old.active&&!['identity','informal','provocation'].includes(key)&&confidence!=='high')&&status){
    const requested=g.GeremF8D?.classify(s)??'universale';
    const form=['quanto','qualita','informatico','ricetta','tecnologia'].includes(requested)?'universale':requested;
    spoken=editorial(isCorrection?'correction':explicitShift?'switch':count>=5?'closed':count>=3?'impatient':'evasion');
    const falsePremise=spoken&&/\b(?:porzioni|stampante|guanciale|gatto|spaghetti|l.altro|l.altra|cucin\w*|lavatric\w*|frigorifero|ultimo passaggio|versione piu corta|era una stima|cambia una premessa|rifai|spezzarlo|che hai gia tentato)\b/.test(normalize(spoken));
    const backup=[
     ['Hai l’aria di uno che si aspetta una risposta. Che fiducia.','Mi manca il quadro. Almeno non mi tocca incorniciarlo.','La domanda è arrivata. La mia voglia di decifrarla no.'],
     ['Mi sfugge il pezzo decisivo. Dimmelo in due parole: non sono in ferie ma vorrei.','Non so come si fa. Posso darti un’opinione senza basi, se ci tieni a peggiorare la situazione.','Dammi un dettaglio e facciamo finta che sia stato io a trovarlo.'],
     ['Non ho un dato. E no, spararlo con sicurezza non lo rende un dato.','Vai avanti tu: mi pare che il mio contributo migliore sia non inventare.','Intuisco quanto ci tieni. Il resto non me lo faccio prestare dalla fantasia.'],
     ['Te lo direi volentieri. Ho già mentito abbastanza per oggi con «volentieri».','Non ne so abbastanza. Di sicuro so quando qualcuno non molla.','Non ti seguo e comincio ad apprezzare la distanza.'],
     ['No. Ho altre cose da non fare.','Basta. Mi stai facendo rimpiangere il silenzio iniziale.','È il mio rifiuto definitivo. Salvo peggioramenti.']
    ];
    if(!spoken||falsePremise)spoken=pick(backup[Math.max(0,Math.min(4,count-1))],'ignoto pulito');
    gag=count===5&&p.suggestedGag==='ghost'?p.suggestedGag:null;
   }
   if(pureConstraint&&status&&!exhausted){spoken=editorial('correction')??'Quello lo lascio fuori. Non facciamone un secondo discorso.';gag=null;}
   if(gratitude&&social&&p.event!=='thanks'){spoken=pick(['Prego. Non farci l’abitudine.','Almeno non mi chiedi di rifarlo.','Figurati. Io me lo stavo già dimenticando.'],'thanks');gag=null;}
   if(!spoken&&isCorrection)spoken=editorial('correction');
   if(!spoken&&explicitShift)spoken=editorial('switch');
   let sceneResult=null, f9dGrounded=false;
   if(!mainSceneExternal&&g.GeremF9DGagRuntime&&(status||social&&previous?.scene)&&!contextualDetail){
    sceneResult=g.GeremF9DGagRuntime.choose({raw,s,key,lot:activeLot,prior:old.active===key?previous?.scene:null,count,previousCount,action,explicitShift,isCorrection,isRepair,ambiguous,social,safe:Boolean(practicalSafety||critical.test(s)),replay,tone,pick,hash,at,baseText:spoken});
    if(sceneResult?.text){spoken=sceneResult.text;gag=sceneResult.gag;detailed=false;f9dGrounded=true;}
    else if(status&&!ambiguous){
     const specific=g.GeremF9DGagRuntime.contextual({s,previous,count,raw,explicitShift,isCorrection,safe:Boolean(practicalSafety||critical.test(s))});
     if(specific){spoken=specific;gag=null;f9dGrounded=true;}
    }
   }
   // D86: topic recognition and actual available reply are separate. A
   // recognized noun without an available aspect/grounded response may be
   // uncertain. A long request with a specific existing answer is protected.
   const recognizedAnswer=Boolean(detailed||contextualDetail||f9dGrounded||
     spoken&&activeLot?.groups?.some(pool=>pool.includes(spoken))||
     spoken&&spec&&Object.values(spec.aspects??{}).some(pool=>Array.isArray(pool)&&pool.some(x=>typeof x==='string'&&(spoken===x||spoken.startsWith(x+' '))))||
     !spoken&&p.confidence==='high'&&p.topic&&!['unknown','unknownFollow'].includes(p.event));
   const escapeRuntime=g.GeremF9EEscapeRuntime;
   const escGuard=Boolean(practicalSafety||critical.test(s)||['identity','informal','provocation'].includes(key)&&!p.topic?.startsWith('?')&&p.confidence==='high');
   const sceneAcknowledgement=Boolean(social&&previous?.escape&&/^(?:si|certo|ok|va bene|esatto|vai|pure|prova)$/i.test(s));
   const assessment=escapeRuntime?.assess({s,key,confidence,specific:recognizedAnswer,contextDependent,anchoredAspect,ambiguous,mode,isRepair,isCorrection,social:social&&!sceneAcknowledgement,protectedRequest:escGuard,exhausted,legacyConfidence:p.confidence,legacyTopic:p.topic,explicitShift,answeredBefore,sceneText:f9dGrounded,replay,priorPlayful:Boolean(old.active===key&&previous?.escape&&!previous.escape.closed&&['disobey','lose-game'].includes(previous.escape.id))});
   let escapeResult=null;
   if(!mainSceneExternal&&escapeRuntime&&assessment&&(status||sceneAcknowledgement)&&!f9dGrounded&&!recognizedAnswer&&!(previous?.escapeAt&&at-previous.escapeAt<8&&!previous?.escape)){
     escapeResult=escapeRuntime.choose({raw,s,key,prior:old.active===key?previous?.escape:null,assessment,action,count,at,tone,hash,pick,protectedRequest:escGuard,explicitShift,ambiguous,isRepair,isCorrection,social:social&&!sceneAcknowledgement,replay});
     if(escapeResult?.text){spoken=escapeResult.text;gag=escapeResult.gag;detailed=false;}
   }
   if(key&&mode!=='social'&&!ambiguous){
    const frame={count,aspect:aspect??(isCorrection&&negatedAspect?null:previous?.aspect??null),unknown:key.startsWith('?'),
     terms:unique([...useful(positive),...(previous?.terms??[])]).slice(0,28),excluded:[...suppressed],intent:action,at,lastGag:previous?.lastGag??-100,scene:sceneResult?.scene??null,escape:escapeResult?.scene??null,escapeAt:escapeResult?.branch==='setup'?at:previous?.escapeAt??null};
    frames.set(key,frame);
   }
   if(social&&previous?.scene&&sceneResult?.scene&&sceneResult?.text)frames.set(key,{...previous,scene:sceneResult.scene});
   if(sceneAcknowledgement&&escapeResult?.scene&&escapeResult?.text)frames.set(key,{...previous,escape:escapeResult.scene});
   const active=ambiguous||mode==='social'?old.active:key;
   // A scene is ephemeral; switching, ambiguity, repair, protected content, or explicit
   // rejection clears it rather than restoring a punchline on another topic.
   for(const [k,f] of frames)if(f.scene&&(k!==active||ambiguous||social&&!sceneResult?.text||practicalSafety||isCorrection||isRepair))frames.set(k,{...f,scene:null});
   for(const [k,f] of frames)if(f.escape&&(k!==active||ambiguous||social&&!escapeResult?.text||practicalSafety||isCorrection||isRepair||f9dGrounded||recognizedAnswer||assessment?.blocked))frames.set(k,{...f,escape:null});
   const order=unique([active,old.active,...old.order].filter(Boolean)).filter(k=>frames.has(k)).slice(0,40);
   for(const k of frames.keys())if(!order.includes(k))frames.delete(k);
   const result=Object.freeze({...p,text:spoken??p.text,topic:ambiguous?null:key?.startsWith('?')?null:key,
    confidence:ambiguous?'low':confidence==='low'&&!key?p.confidence:confidence,stage,responseStage:stage,unknownStage:key?.startsWith('?')?stage:0,
    event:action,intent:action,situation:aspect,patience:count,exhausted,matchedTheme:key,suggestedGag:gag,detailed,gagScene:sceneResult?.text?sceneResult.scene.id:null,gagBranch:sceneResult?.branch??null,gagTopic:sceneResult?.text&&activeLot?activeLot.label:null,intentionalCallback:Boolean(sceneResult?.callback),
    escapeFamily:escapeResult?.text?escapeResult.scene.id:null,escapeBranch:escapeResult?.branch??null,escapeLine:escapeResult?.line??null,
    uncertainty:assessment?.score??null,answerGrounded:recognizedAnswer,escapeProtected:assessment?.blocked??false,uncertaintyReasons:assessment?.reasons??[],
    turnKind:critical.test(s)||practicalSafety?'protected':social?'social':ambiguous?'ambiguous':isCorrection||parts.negative&&!positive?'correction':key!==old.active?'switch':'follow',charged:Boolean(counted)});
   pending.set(result,{serial,p,next:{turn:at,active,frames,order,lastInput:s,lastAcute:acute??null}});return result;
  }
  function commit(result,{delivered,gagStarted=false,recoverPause=false}={}){
   const rec=pending.get(result);if(!rec||rec.serial!==serial)return false;
   const text=typeof delivered==='string'?trim(delivered):result.text;
   legacy.commit(rec.p,{delivered:text,gagStarted,recoverPause});
   const frame=rec.next.frames.get(result.matchedTheme);
   if(frame?.scene&&result.gagScene&&text!==result.text&&!gagStarted)rec.next.frames.set(result.matchedTheme,{...frame,scene:null});
   if(frame?.escape&&result.escapeFamily&&text!==result.text&&!gagStarted)rec.next.frames.set(result.matchedTheme,{...frame,escape:null});
   if(frame&&result.suggestedGag&&(gagStarted||result.suggestedGag==='strike'))rec.next.frames.set(result.matchedTheme,{...frame,lastGag:rec.next.turn});
   state={...rec.next,lastReply:text,lastTopic:result.matchedTheme,recent:[...state.recent,result.text,text].filter(Boolean).slice(-80)};
   serial++;return true;
  }
  function reset(){serial++;state=blank();legacy.reset();}
  function observe(message,delivered='',mood,safetyRaw=''){
   legacy.observe(message,delivered,mood);
   state={...state,frames:new Map([...state.frames].map(([k,f])=>[k,{...f,scene:null,escape:null}])),lastAcute:safetyRaw?urgentKind(normalize(safetyRaw),state):null,turn:state.turn+1,lastReply:'',lastTopic:null};serial++;return false;
  }
  function restore(messages){
   reset();let user=null;const pairs=[];
   for(const m of Array.isArray(messages)?messages:[]){
    if(m.role==='user'){user=m.synthetic||m.sourceChatId?null:m;continue;}
    if(m.role==='assistant'&&m.conversationalReply!==false&&user){pairs.push([user,m]);user=null;}
   }
   for(const [u,a] of pairs.slice(-200)){
    if(a.sourceChatId||g.GeremF6C?.sensitive?.(u.text)){observe('');continue;}
    if(a.f8Thread===false||!['message','ghost',undefined].includes(a.kind)){observe(u.text,a.text);continue;}
    commit(plan(u.text,{replay:true}),{delivered:a.text,recoverPause:a.f8DisputePause??false});
   }
  }
  function snapshot(){return {...state,frames:Object.fromEntries([...state.frames].map(([k,v])=>[k,{...v,terms:[...v.terms],excluded:[...v.excluded]}])),order:[...state.order],recent:[...state.recent]};}
  function safetyReply(raw){const k=urgentKind(normalize(raw),state);return k?urgentText[k]:null;}
  return Object.freeze({plan,commit,reset,observe,restore,snapshot,safetyReply});
 }
 g.GeremF9=Object.freeze({create});
})(globalThis);
