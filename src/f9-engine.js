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
 const otherBreath=/\b(?:mi[oa] (?:padre|madre|pap[aà]|mamma|figli[oa]|fratello|sorella|marito|moglie|amic[oa]|compagn[oa]|nonn[oa])|lui|lei|una persona|un uomo|una donna|un bambin[oa]|un ragazz[oa])\b.{0,70}\b(?:non riesce (?:bene )?a respirare|fa fatica a respirare|non respira|sta soffocando|gli manca l aria|le manca l aria)\b/;
 const clearDistress=/\b(?:ho ricevuto|ho avuto|mi hanno dato|mi e arrivata) (?:oggi )?(?:una )?(?:notizia terribile|notizia tremenda|brutta notizia)\b.{0,100}\b(?:mi sento|sto|sono) (?:davvero |molto |proprio )?(?:giu|sconvolt\w*|distrutt\w*|disperat\w*)\b|\bmi sento (?:davvero|molto) (?:giu|distrutt\w*|disperat\w*)\b.{0,100}\b(?:notizia terribile|notizia tremenda|brutta notizia)\b/;
 const recentLoss=/\b(?:ho perso|m e mort[oa]|mi e mort[oa]) (?:mio|mia) (?:padre|madre|fratello|sorella|marito|moglie|figlio|figlia|compagno|compagna|genitore)\b/;
 const urgentPills=/\b(?:ho preso|aver preso|ho ingoiato|aver ingoiato|ho assunto|aver assunto) (?:(?:per sbaglio|per errore|accidentalmente) )?(?:troppe|troppi|una dose eccessiva di) (?:pillol\w*|pastigli\w*|compress\w*|farmac\w*|medicinal\w*)\b/;
 const urgentFollow=/\b(?:succede adesso|sta succedendo (?:ora|adesso)|non sto scherzando|per favore non scherzare|e una cosa seria|e un problema serio|non e uno scherzo|parlo sul serio|e proprio adesso|sta peggiorando|non passa|e ancora cosi|e successo poco fa|che devo fare adesso|aiutami subito)\b/;
 const actualSmoke=/\b(?:fum\w*|scintill\w*|fiamme|odore di bruciat\w*)\b/;
 const smokeDevice=/\b(?:tostapan\w*|portatil\w*|computer|caricabatter\w*|batteri\w*|stampant\w*|presa elettrica|router|phon|forno|frigorifer\w*)\b/;
 const urgentText={distress:'Mi dispiace che ti sia arrivata una notizia così pesante. Niente battute. Se ti va, raccontami cosa è successo; puoi anche cercare vicino a te qualcuno di cui ti fidi.',loss:'Mi dispiace. Non è il momento di fare battute. Se te la senti, dimmi cosa è successo; non devi affrontarlo da solo.',road:'Accosta e fermati appena è possibile farlo in sicurezza. Spegni il motore, fai scendere tutti e allontanatevi dal veicolo se c’è fumo o fiamme. Se c’è pericolo, chiama il 112 da un posto sicuro. Non continuare a guidare.',breath:'Se fai fatica a respirare adesso, chiama subito il 112 o chiedi a chi è vicino di farlo. Non aspettare una risposta in chat; cerca assistenza immediata.',breathOther:'Se questa persona fatica a respirare o sta soffocando adesso, chiama subito il 112 e segui le indicazioni dell’operatore. Non aspettare una risposta in chat.',pills:'Se pensi di aver preso troppe pastiglie, chiama subito il 112 o un Centro Antiveleni. Non aspettare i sintomi e non provocare il vomito. Tieni a disposizione la confezione o il nome del farmaco.',smoke:'Smetti di usare l’apparecchio. Scollegalo solo se è sicuro farlo; se c’è fumo importante, fiamme o pericolo allontanati e chiama il 112. Non usare acqua su un apparecchio elettrico.'};
 function urgentKind(s,old){
  if(otherBreath.test(s))return 'breathOther';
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
  const first=s.match(/^(?:(?:no|ma) )?non (?:sto )?(?:intendo|intendevo|ho detto|parlo di|parlavo di|parlando di|mi riferivo a|si tratta di|volevo|era|e)\s+(.+)$/);
  if(first){const sides=first[1].split(/\b(?:ma|bensi|piuttosto|intendevo|volevo dire|parlo di|mi riferivo a)\b/);return {positive:sides.slice(1).join(' ').trim(),negative:sides[0].trim()};}
  const rest=s.match(/^(.*?)\b(?:intendevo|mi riferivo a|volevo dire) (.+)$/);
  if(rest)return {positive:rest[2],negative:/\bnon\b/.test(rest[1])?rest[1]:''};
  const tail=s.match(/^(.+?) (?:e non|non invece|non il|non la|non lo) (.+)$/);
  if(tail&&(correction.test(s)||correctiveContrast.test(s)))return {positive:tail[1],negative:tail[2]};
  return {positive:s,negative:''};
 }
 // F15-A: decide the conversational act independently from the topic. This
 // metadata describes the turn, not whether the answer is factual or useful.
 function speechAct(raw,s=normalize(raw),hasContext=false){
  if(retarget.test(s)||shift.test(s)||newTitle.test(s)||returning.test(s)||/^(?:(?:ora|allora|dai) )?(?:cambia|cambiamo|passa|passiamo) (?:di )?(?:tema|argomento|discorso|ad altro)\b/.test(s))return 'shift';
  if(repair.test(s)||/^(?:(?:e|ma|scusa|ok|no) )*(?:non mi e chiaro|non ci arrivo|cosa c entra|che c entra|cosa significa|che cosa significa|che significa|lo puoi spiegare|puoi (?:riformulare|chiarire|rispiegare)|me lo (?:rispieghi|ripeti|chiarisci)|fammi capire|rispiegamelo)\b/.test(s))return 'clarification';
  if(accusation.test(s)||/\b(?:hai (?:sbagliato|frainteso)|ma che dici|ti ripeti|fuori tema|non risponde alla domanda)\b/.test(s))return 'contest';
  if(correction.test(s)||correctiveContrast.test(s)||/^(?:(?:no|ma) )?(?:non ho detto|mi correggo|ho sbagliato|intendevo|volevo dire|dicevo|non era|in realta|mica ho detto)\b/.test(s))return 'correction';
  if(/^(?:(?:no|ma) )?(?:non (?:e|sono|voglio|intendo|parlo|parlavo|mi serve|mi interessa|abito|inventare|faccio)|niente|nessun[oa]?)\b/.test(s))return 'negation';
  if(neutral.test(s)||/^(?:(?:e|ma|eh|ah|ok|no) )?(?:boh|mah|non ci credo|davvero|ma dai|sara|ci sta|va bene|capisco|grazie(?: mille| tante)?|ahah\w*)$/.test(s))return 'social';
  if(/^(?:(?:e|ma|allora|dai|eh|ok) )*(?:insisto|dimmelo ancora|rispondimi|dai su|voglio (?:tutti )?i dettagli)\b/.test(s))return 'insistence';
  if(/^(?:(?:e|ma|allora|quindi|invece) )?(?:quell[oa]|lui|lei|lo stesso|la stessa|il suo|la sua|come prima|quanto tempo|e quello|e quella|(?:non )?(?:li|le|ne|lo|la) (?:prende|pesca|tira|aggancia|trova|vedo|sento|uso|metto))\b/.test(s))return 'reference';
  if(/^(?:(?:e|ma|allora|quindi|dai|senti|per favore|eh) )*(?:scrivi\w*|prepara\w*|crea\w*|fammi|dimmi|dimmelo|elenca|elencami|immagina|immaginati|descrivi|descrivimi|indicami|trovami|cercami|calcolami|disegnami|mi (?:scrivi|fai|crei|prepari|aiuti|consigli|suggerisci|dici|descrivi)|(?:vorrei|voglio|devo) (?:scriv\w*|prepar\w*|chied\w*|fare|crea\w*|compra\w*|scegli\w*)|consiglia\w*|suggerisc\w*|aiuta\w*|mostra\w*|spiega\w*)\b/.test(s))return 'request';
  if(raw.includes('?')||/^(?:(?:e|ma|allora|quindi|dai|senti|ehi) )*(?:chi|cosa|che|quale|quali|quanto|quando|dove|perche|come|posso|potrei|puoi|potresti|sapresti|sai|ti va|mi dici|xche|xke|qnd|indove|icche|quntu|quantu)\b/.test(s))return 'question';
  if(hasContext&&/^(?:(?:e|ma|invece|allora|quindi) )?(?:ha|ne ha|ha solo|gli piace|le piace|le piacciono|gli piacciono|serve|servono|mi servono|mi serve|ho lavorato|lavoravo|preferisce|preferisco|costa|si spegne|si accende|non funziona|non va|si blocca|si e rotto|a matita|in penna|in italiano|in inglese)\b/.test(s))return 'detail';
  return 'statement';
 }
 // Bounded slots for already supported conversational advice/draft contexts.
 // Nothing is sent to services or stored separately from the chat transcript.
 const smallNumbers='(?:\\d{1,3}|un|uno|una|due|tre|quattro|cinque|sei|sette|otto|nove|dieci|undici|dodici|tredici|quattordici|quindici|sedici|diciassette|diciotto|diciannove|venti|ventuno|trenta|quaranta|cinquanta|sessanta|settant[ae]|ottanta|novanta|cento)';
 const durationRx=new RegExp('\\b('+smallNumbers+')\\s+(giorn[oi]|settiman[ae]|mes[ei]|or[ae])\\b');
 const amountOnly=new RegExp('^(?:(?:no|ma|allora|anzi|intendevo|volevo dire|mi correggo|correggo|in realta|facciamo) )+('+smallNumbers+')$');
 function amountPhrase(v,u){
  const one=/^(?:1|un|uno|una)$/.test(v);
  const unit=u.replace(/^(giorn|settiman|mes|or)[a-z]+$/,'$1');
  return (one?(unit==='settiman'||unit==='or'?'una':'un'):v)+' '+({giorn:one?'giorno':'giorni',settiman:one?'settimana':'settimane',mes:one?'mese':'mesi',or:one?'ora':'ore'}[unit]??u);
 }
 function durationFrom(s,previous){
  const hit=durationRx.exec(s);
  const repl=hit&&s.slice(hit.index+hit[0].length).match(new RegExp('\\b(?:ma|bensi|invece|anzi) ('+smallNumbers+')(?: (giorn[oi]|settiman[ae]|mes[ei]|or[ae]))?\\b'));
  if(repl)return {amount:repl[1],unit:repl[2]||hit[2]};
  // A denied quantity is not a new value unless explicitly replaced.
  if(hit&&!/\bnon\s+(?:(?:mi )?(?:servono|serve|voglio)\s+)?$/.test(s.slice(0,hit.index)))return {amount:hit[1],unit:hit[2]};
  const corr=s.match(amountOnly);
  return corr&&previous?.unit?{amount:corr[1],unit:previous.unit}:null;
 }
 const drafting=/\b(?:letter\w*|mail|email|messagg\w*|testo)\b/;
 const writing=/\b(?:scriv\w*|prepar\w*|chied\w*|formul\w*|redig\w*|aiut\w*|fare|fai|vorrei|voglio)\b/;
 const delayCue=/\b(?:arriv\w*|ritard\w*|part\w*|strada|viaggio)\b/;
 const delaySelf=/\b(?:arrivo|arrivero|sto arrivando|sono in ritardo|arriverei|devo ancora partire|sono ancora a casa|non sono (?:ancora )?partit\w*|sono gia (?:per strada|in strada|in viaggio)|sono (?:gia )?partit\w*)\b/;
 const delayShort=new RegExp('^(?:(?:e|ma|no|allora|anzi|invece|volevo dire|intendevo) )+(?:(?:tra|fra) )?'+smallNumbers+' (?:minut[oi]|or[ae])(?: (?:di ritardo|dopo))?$');
 const delayUncertain=/\b(?:non (?:ho|conosco) (?:una )?stima (?:esatta|precisa)|non so (?:ancora )?quando arrivo|non so (?:ancora )?quanto ritardo)\b/;
 const delayNo=/\b(?:non (?:arrivo|arrivero|sono) in ritardo|non sono piu in ritardo|arrivo puntuale|annulla il messaggio|non inviarlo)\b/;
 const delayRequest=/\b(?:scriv\w*|messagg\w*|avvis\w*|digli|dille|formul\w*)\b/;
 const lateCue=/\b(?:ritard\w*|minut[oi] dopo|or[ae] dopo)\b/;
 // Invitation received/mentioned is not an invitation to be drafted.
 const dinnerRequest=/\b(?:invitare|invitar(?:li|le|lo|la|ci|vi|gli)|invitami|invitaci|invitiamo|organizziamo|organizzare|vi va di|vi andrebbe|chiedi(?:amo)? se|(?:scriv\w*|prepar\w*|formul\w*|fammi|fare|vorrei|voglio) (?:un |l )?invito|come (?:li |le |lo |la )?invito)\b/;
 const dinnerReceived=/\b(?:mi (?:hanno|ha) invitat\w*|sono stat[oa] invitat\w*|ho ricevuto (?:un |l )?invito|mi hanno (?:mandato|spedito) (?:un |l )?invito|mi hanno chiesto di partecipare)\b/;
 const dinnerNo=/\b(?:non (?:voglio|vogliamo|devo|intendiamo) invit\w*|non (?:vengo|veniamo|posso venire|riesco a venire) a cena|disdici la cena)\b/;
 const weekdayRx=/\b(?:lunedi|martedi|mercoledi|giovedi|venerdi|sabato|domenica)\b/g;
 const weekdayDisplay={lunedi:'lunedì',martedi:'martedì',mercoledi:'mercoledì',giovedi:'giovedì',venerdi:'venerdì',sabato:'sabato',domenica:'domenica'};
 function delaySlots(s,op){
  const quantity=new RegExp('\\b('+smallNumbers+')\\s+(minut[oi]|or[ae])\\b','g');
  const hits=[...s.matchAll(quantity)];
  let h=hits.length===1?hits[0]:hits.length>1&&/\b(?:anzi|ma|invece|bensi|intendevo|correggo)\b/.test(s)?hits.at(-1):null;
  if(h){
   const before=s.slice(Math.max(0,h.index-30),h.index);
   if(/\b(?:non|niente)\s*$/.test(before))h=null;
   else if(/\b(?:fra|tra)\s*$/.test(before))op.eta=true;
   else if(lateCue.test(s)||op.amount)op.eta=false;
   else h=null;
   if(h){op.amount=h[1];op.unit=h[2];}
  }
  if(hits.length>1&&!h){delete op.amount;delete op.unit;op.ambiguousTime=true;}
  else if(h)delete op.ambiguousTime;
  const notYet=/\b(?:non sono (?:ancora )?partit\w*|devo ancora partire|sono ancora a casa|non sono (?:gia )?in (?:strada|viaggio)|non sono (?:gia )?per strada)\b/.test(s);
  const started=/\b(?:sono gia (?:per strada|in strada|in viaggio)|sono (?:gia )?partit\w*|sto gia arrivando|sono in viaggio|gia per strada|gia in strada)\b/.test(s);
  if(notYet)op.travel='not-started';else if(started)op.travel='started';
  if(/\bnon so (?:ancora )?(?:quando arrivo|quanto ritardo)\b/.test(s)){delete op.amount;delete op.unit;delete op.ambiguousTime;}
  return op;
 }
 function dinnerSlots(s,op,act){
  const hits=[...s.matchAll(weekdayRx)];
  if(!hits.length)return op;
  const denied=new Set(hits.filter(h=>/\bnon\s+(?:di )?$/.test(s.slice(Math.max(0,h.index-12),h.index))||/^\s+no\b/.test(s.slice(h.index+h[0].length))).map(h=>h[0]));
  const offered=unique(hits.map(h=>h[0]).filter(x=>!denied.has(x)));
  if(/\b(?:solo|soltanto|anzi|invece|bensi|facciamo|meglio|preferirei|preferisco)\b/.test(s)||(act==='correction'||act==='negation')&&offered.length&&!denied.size)op.days=offered;
  else if(denied.size)op.days=unique([...(op.days??[]).filter(x=>!denied.has(x)),...offered]);
  else op.days=offered;
  return op;
 }

 const extension=/\b(?:prorog\w*|prolung\w* (?:la )?scadenz\w*|spost\w* (?:la )?scadenz\w*|rinvi\w* (?:la )?scadenz\w*)\b/;
 const cvRequest=/\b(?:curriculum|cv|curriculm)\b/;
 const giftRequest=/\b(?:regal\w*|pensierin\w*|dono)\b/;
 const deviceRequest=/\b(?:computer|pc|portatile|notebook|laptop|tablet|cellulare|telefono|smartphone)\b/;
 const fault=/\b(?:problema|guast\w*|non (?:funziona|va|si accende)|si spegne|si blocca|si riavvia|lent\w*|schermata nera)\b/;
 const drawingAdvice=/\b(?:come (?:si |posso |devo |faccio a |potrei )?disegn(?:are|o|a|eresti)|(?:insegn\w*|imparare) (?:a )?disegnare|come (?:fare|realizzare) (?:un|uno) (?:disegno|schizzo))\b/;
 function operationContext(raw,s,act,old,hasTheme){
  // A request for general writing advice is not a request to draft a
  // particular message; do not establish an empty operation frame.
  const generalMail=/^(?:(?:mi spieghi|mi dici|vorrei sapere) )?come (?:(?:si|posso|devo) )?(?:scriv\w*|redig\w*|impost\w*) (?:una |un |la |l )?(?:e mail|email|mail)(?: (?:di lavoro|formale|professionale|breve|corretta|chiara|in modo professionale|bene))?$/;
  if(generalMail.test(s))return null;
  // Network delivery delays are not a request to tell someone we are late.
  if(/\b(?:messagg\w*|notific\w*|sms|whatsapp)\b/.test(s)&&/\b(?:ritard\w*|tardi|non arriv\w*|consegn\w*)\b/.test(s)&&/\b(?:rete|connessione|notific\w*|arrivo dei messagg\w*|ricev\w*|ricezion\w*|invio automatico)\b/.test(s)&&!/\b(?:scriv\w*|avvis\w*|manda(?:mi)? un messaggio|prepar\w*)\b/.test(s))return null;
  const prev=old.operation??null;
  const canceled=Boolean(prev&&/\b(?:non (?:voglio|devo|intendo|mi serve)(?: piu)?|basta con)\b/.test(s)&&(
   ['draft','extension','delay-draft','dinner-draft'].includes(prev.type)&&/\b(?:letter\w*|prorog\w*|mail|email|messagg\w*)\b/.test(s)||
   prev.type==='cv'&&cvRequest.test(s)||prev.type==='gift'&&giftRequest.test(s)||
   prev.type==='drawing-advice'&&/\b(?:spieg\w*|imparare)\b.{0,30}\bdisegn\w*\b/.test(s)));
  const replace=act==='shift'||canceled;
  const draftActive=['draft','delay-draft','extension','dinner-draft'].includes(prev?.type);
  if(draftActive&&/^(?:no |anzi )?(?:non (?:voglio|devo) (?:piu )?(?:scriverl[oa]|mandarl[oa]|inviarl[oa])|annulla (?:la bozza|il messaggio)|lascia perdere)$/.test(s))
   return {op:{type:'cancel-draft'},text:'Va bene, accantono la bozza. Finalmente una richiesta che non comporta scrivere.',explicit:true};
  const shorter=draftActive&&!replace&&/^(?:e |no |ora )?(?:rendil[oa] |fall[oa] |riscrivil[oa] )?(?:piu )?(?:breve|cort[oa]|sintetic[oa])$/.test(s);
  // An operation frame must be anchored by an explicit new request or a
  // compatible detail. Never reuse it in a different identified topic.
  let type=null;
  const clarifiedDraft=/^non (?:voglio|cerco|mi serve) (?:un |il )?regalo (?:ma )?(?:voglio|vorrei|devo) scrivere (?:un messaggio|una lettera|una mail)$/.test(s);
  const negGoal=!clarifiedDraft&&/\bnon (?:voglio|devo|intendo|chiedo) (?:scriv\w*|prepar\w*|fare|chied\w*|invit\w*|un regal\w*)\b/.test(s);
  if(clarifiedDraft)type='draft';
  else if(shorter)type=prev.type;
  else if(!negGoal&&!delayNo.test(s)&&delayRequest.test(s)&&delaySelf.test(s)&&delayCue.test(s)&&(lateCue.test(s)||/\b(?:tra|fra) (?:\d+|[a-z]+) minut[oi]\b/.test(s)))type='delay-draft';
  else if(!negGoal&&!dinnerNo.test(s)&&!dinnerReceived.test(s)&&dinnerRequest.test(s)&&/\bcen[ae]\b/.test(s))type='dinner-draft';
  else if(!replace&&!delayNo.test(s)&&prev?.type==='delay-draft'&&(delayCue.test(s)&&delaySelf.test(s)||delayShort.test(s)||new RegExp('^(?:tra|fra) '+smallNumbers+' minut[oi]$').test(s)||delayUncertain.test(s))&&!dinnerRequest.test(s)&&!/(?:cambia argomento|parliamo d altro)/.test(s))type='delay-draft';
  else if(!replace&&!dinnerNo.test(s)&&prev?.type==='dinner-draft'&&/^(?:(?:e|ma|allora|no|dai) )*(?:non e (?:un |una )?(?:compleanno|festa|anniversario)|come (?:li|le|lo|la) (?:invito|avviso)|(?:fammi|scrivimi) (?:un altro invito|un invito semplice)|(?:e )?senza (?:(?:parlare di|menzionare|citare) )?(?:compleann[oi]|fest[ae]|anniversar[io]+))$/.test(s))type='dinner-draft';
  else if(!replace&&!dinnerNo.test(s)&&prev?.type==='dinner-draft'&&/\b(?:lunedi|martedi|mercoledi|giovedi|venerdi|sabato|domenica)\b/.test(s)&&/^(?:(?:e|ma|no|allora|anzi|invece|solo|facciamo|va bene|intendevo|meglio|preferirei|preferisco) |(?:lunedi|martedi|mercoledi|giovedi|venerdi|sabato|domenica)(?: (?:no|si|va bene))?$)/.test(s))type='dinner-draft';
  else if(!negGoal&&extension.test(s)&&(drafting.test(s)||writing.test(s)||prev?.type==='draft'||prev?.type==='extension'))type='extension';
  else if(!negGoal&&cvRequest.test(s)&&writing.test(s))type='cv';
  else if(!replace&&prev?.type==='cv'&&!negGoal&&/^(?:(?:e|ma|allora|quindi|dai) )*(?:come (?:lo chiamo|chiamo il file|chiamo il documento|lo salvo|lo nomino|nomino il file)(?: il file(?: finale)?)?|meglio in pdf|in che formato lo salvo|che nome (?:gli|ci) do)$/.test(s))type='cv';
  else if(!negGoal&&giftRequest.test(s)&&(g.GeremF15C?.giftIntent?.(s)??(!/\b(?:non (?:voglio|vorrei|devo|intendo|posso|cerco)|ricever\w*|ricevut\w*|ringrazi\w*|promett\w*|rifiut\w*|restitu\w*)\b/.test(s)&&/\b(?:consigli\w*|sugger\w*|idea|idee|scel\w*|compro|comprare|vorrei|voglio|cerco|cercavo|prender\w*)\b/.test(s))))type='gift';
  else if(deviceRequest.test(s)&&fault.test(s)&&!/\bnon (?:intendo|intendevo|parlo|parlavo|e|ho detto)\b/.test(s))type='device';
  else if(drawingAdvice.test(s)&&!/\b(?:non voglio|non devi|non chiedo)\s+(?:che tu\s+)?(?:spieg\w*|insegn\w*)\b/.test(s))type='drawing-advice';
  else if(!negGoal&&drafting.test(s)&&writing.test(s)&&!hasTheme&&!g.GeremF15C?.duplicateInput(s)&&
   !/\b(?:tastiera|tasto|telefono|computer|pc|stampante)\b.*\b(?:scrive|scrivono|scriveva)\b/.test(s)&&
   !/\b(?:scrive|scrivono|digita) (?:due|tre|piu|doppie) lettere\b/.test(s))type='draft';
  const explicit=Boolean(type);
  if(!type&&!replace&&prev&&!hasTheme&&!['delay-draft','dinner-draft'].includes(prev.type)){
   const genericFollow=['reference','clarification','contest','detail','correction','negation','insistence'].includes(act)||
    /^(?:(?:e|ma|allora|quindi|dai|no|ok|per favore) )*(?:che ci metto|(?:che )?cosa (?:ci )?(?:metto|scrivo|faccio|mi consigli|suggerisci|faresti)|che (?:mi consigli|faresti|faccio)|quale (?:prenderesti|sceglieresti)|come (?:lo|la|li|le|faccio|inizio|procedo)|puoi (?:farmel[oa]|farla|farlo|scriverla|scriverlo)|fammi un esempio|in breve|sii piu precis\w*)\b/.test(s);
   if(genericFollow||prev.type==='cv'&&/\b(?:lavor\w*|esperienz\w*|qualific\w*|diplom\w*|laure\w*|competenz\w*|file|pdf|nominar\w*|nome del documento)\b/.test(s)||
      prev.type==='extension'&&durationFrom(s,prev)||
      prev.type==='gift'&&/\b(?:ha|anni|piace|piacciono|budget|euro|spend\w*)\b/.test(s)||
      prev.type==='device'&&fault.test(s))type=prev.type;
  }
  if(prev?.type==='draft'&&!replace&&/^(?:e |sarebbe )?per (?:un |una |mi[oa] )(?:amic[oa]|collega|fratello|sorella|parente)$/.test(s))
   return {op:{type:'draft',recipientKnown:true},text:'Per questa persona che cosa vuoi fare? Ringraziare, invitare o chiedere qualcosa? Ho già aperto la pratica.',explicit:false};
  if(prev?.recipientKnown&&/^(?:mi aiuti|come faccio|come inizio|come comincio)$/.test(s))
   return {op:prev,text:'Inizia con «Ciao, ti scrivo perché…». Mi manca il motivo. Inventarlo sarebbe divertente soprattutto per me.',explicit:false};
  if(!type)return null;
  let op=(prev?.type===type&&!replace)?{...prev}:{type};
  op={...op,type};
  if(type==='delay-draft')op=delaySlots(s,op);
  else if(type==='dinner-draft')op=dinnerSlots(s,op,act);
  else if(type==='extension'){
   const d=durationFrom(s,op);
   if(d)op={...op,...d};
  }else if(type==='cv'){
   const job=s.match(/\b(?:ho lavorato|lavoravo|lavoro|ho fatto esperienza|faccio)\b(?:.{0,48}?)\bcome ([a-z ]{3,42})(?:$|\b(?:per|da|in|a|dal|nel)\b)/);
   if(job&&!/\bnon\b/.test(s.slice(0,job.index)))op.job=job[1].trim().split(' ').slice(0,4).join(' ');
   const field=s.match(/\b(?:ho lavorato|lavoravo|lavoro|ho fatto(?: diverse| varie| alcune)? esperienz\w*) (?:in|nel|nella|presso) ([a-z ]{3,42})$/);
   if(field&&!/\bnon\b/.test(s.slice(0,field.index)))op.area=field[1].trim().split(' ').slice(0,5).join(' ');
   const exp=s.match(new RegExp('\\b('+smallNumbers+') (ann[oi]|mes[ei]|settiman[ae])\\b'));
   if(exp)op.experience=exp[0];
  }else if(type==='gift'){
   const rel=s.match(/\bper (?:mi[oa] |tu[oa] |la |il |una |un )?(sorella|fratello|madre|padre|mamma|papa|amica|amico|nonna|nonno|compagna|compagno|collega|figlia|figlio)\b/);
   if(rel)op.recipient=rel[1];
   const age=s.match(new RegExp('\\b(?:ha|compie) ('+smallNumbers+') anni\\b'));if(age)op.age=age[1];
   const topic=s.match(/\b(?:gli|le) (?:piace|piacciono|interessa|interessano) (?:molto |i |gli |le |la |il |l )?([a-z ]{2,40})$/);
   if(topic&&!/\bnon (?:gli|le) (?:piace|piacciono|interessa|interessano)\b/.test(s))op.interest=topic[1].trim().split(' ').slice(0,4).join(' ');
   const cost=s.match(new RegExp('\\b(?:budget(?: di)?|spendo(?: al massimo)?|entro|massimo) ('+smallNumbers+') euro\\b'));if(cost)op.budget=cost[1];
  }else if(type==='device'){
   const dev=s.match(deviceRequest);if(dev)op.device=dev[0];
   if(/\b(?:si spegne|si riavvia)\b/.test(s)&&!/\bnon si spegne\b/.test(s))op.symptom=s.includes('si riavvia')?'si riavvia':'si spegne';
   else if(/\bnon (?:si accende|parte)\b/.test(s))op.symptom='non si accende';
   else if(/\bsi blocca\b/.test(s))op.symptom='si blocca';
   const timing=s.match(new RegExp('\\bdopo ('+smallNumbers+' (?:minut[oi]|second[oi]|or[ae]))\\b'));if(timing)op.timing=timing[1];
   if(/\bnon (?:e|intendo|intendevo|sto parlando del) (?:il )?router\b/.test(s))op.excludedRouter=true;
  }else if(type==='drawing-advice'){
   if(/\b(?:a matita|con la matita)\b/.test(s))op.medium='matita';
   if(/\b(?:a penna|con la penna)\b/.test(s))op.medium='penna';
   if(/\b(?:niente immagini|non voglio un disegno|solo spiegazioni|niente disegni|non (?:mi )?generare)\b/.test(s))op.manualOnly=true;
  }
  let text=null;
  if(type==='delay-draft'){
   const single=/^(?:1|un|una|uno)$/.test(op.amount??'');const timing=op.amount&&op.unit?(single?(op.unit.startsWith('or')?'un’ora':'un minuto'):op.amount+' '+op.unit):null;
   const travel=op.travel==='started'?' Sono già in viaggio.':op.travel==='not-started'?' Devo ancora partire.':'';
   text=op.ambiguousTime?'Quale ritardo vuoi comunicare? Mi hai dato due tempi diversi. Non faccio la media, sarebbe una cazzata.':
    '«Ciao, '+(timing?(op.eta?'conto di arrivare tra circa '+timing+'.':'arrivo con circa '+timing+' di ritardo.'):'arriverò in ritardo rispetto al previsto.')+travel+'»';
  }else if(type==='dinner-draft'){
   const days=(op.days??[]).map(d=>weekdayDisplay[d]);
   text=days.length>1?'«Ciao! Vi va di cenare insieme '+days.slice(0,-1).join(', ')+' o '+days.at(-1)+'? Diteci quale giorno vi torna meglio.»':
    days.length===1?'«Ciao! Vi va di cenare insieme '+days[0]+'?»':'«Ciao! Vi va di organizzare una cena insieme? Quando siete liberi?»';
  }else if(type==='extension'){
   text=op.amount&&op.unit
    ?'«Buongiorno, chiedo gentilmente una proroga di '+amountPhrase(op.amount,op.unit)+' rispetto alla scadenza prevista. Grazie per la disponibilità.» Ho chiesto la proroga anche se io preferirei una vacanza.'
    :'Per la proroga mi serve la durata che vuoi chiedere. Non mi invento la scadenza al posto tuo.';
  }else if(type==='draft')text='Di cosa deve parlare il messaggio? Una lettera senza argomento è già abbastanza breve perfino per me.';
  else if(type==='cv'){
   const entry=op.job?(op.experience?op.experience+' di esperienza come '+op.job:'esperienza come '+op.job):null;
   text=/\b(?:file|pdf|nominar\w*|nome del documento|lo salvo|lo nomino|gli do)\b/.test(s)?'Salvalo in PDF e chiamalo con nome e cognome. «Curriculum DEFINITIVO definitivo 2» non è una dimostrazione di efficienza.':entry?'Nel curriculum metti «'+entry+'» e le mansioni reali. Non scrivere che hai gestito la galassia, a meno che te l’abbiano davvero pagato.':
     op.area?'Indica le esperienze in '+op.area+' e, per ciascuna, il ruolo, il periodo e le mansioni vere. Non inventarti un incarico da direttore.':op.experience?'Nel curriculum indica '+op.experience+' e il ruolo che svolgevi: manca ancora il mestiere, non il titolo di CEO.':'Nel curriculum metti esperienze, competenze e formazione. Dimmi che lavoro hai fatto, che la voce «perdere tempo con me» non te la consiglio.';
  }else if(type==='gift'){
   text=op.interest?'Per il regalo, visto l’interesse per «'+op.interest+'», scegli qualcosa di quel genere'+(op.budget?' entro '+op.budget+' euro':'')+'. Prima verifica cosa ha già: il doppione lo lasciamo agli algoritmi.':
    (op.age?'Per il regalo a una persona di '+op.age+' anni mi manca ancora un indizio su cosa le piaccia.':'Che interessi ha chi riceve il regalo?')+' Non voglio diventare complice del prossimo regalo riciclato.';
  }else if(type==='device'){
   const subject=op.device||'dispositivo';
   text=op.symptom==='si spegne'||op.symptom==='si riavvia'
    ?'Se il '+subject+' '+op.symptom+(op.timing?' dopo '+op.timing:'')+', annota quando succede e se è collegato all’alimentazione. Non è automaticamente un guasto di rete.':
    op.symptom==='non si accende'?'Se il '+subject+' non si accende, verifica alimentazione e carica senza smontare nulla. Lui almeno ha un motivo per non lavorare.':
    op.symptom==='si blocca'?'Se il '+subject+' si blocca, nota quale operazione stavi facendo. Almeno individuiamo il colpevole prima di prendere a calci il tavolo.':
    'Che problema presenta il '+subject+'? Si spegne, si blocca o dà un errore? Non mi far fare il tecnico telepatico.';
  }else if(type==='drawing-advice'){
   text=op.medium?'Con la '+op.medium+' parti da forme semplici, poi aggiungi contorno e dettagli. Lo disegni tu: risparmiamo almeno una litigata con le mie mani.':
    'Per disegnare a mano, parti dalle forme di base e poi aggiungi i dettagli. Niente immagini generate, promesso; il polso è il tuo.';
  }
  if(shorter&&type==='extension'&&op.amount&&op.unit)text='«Posso avere una proroga di '+amountPhrase(op.amount,op.unit)+'? Grazie.»';
  if(shorter&&type==='delay-draft'&&!op.ambiguousTime){
   const when=op.amount&&op.unit?amountPhrase(op.amount,op.unit):null;
   text=when?(op.eta?'«Arrivo tra '+when+'.»':'«Ritardo di '+when+'.»'):'«Sono in ritardo, scusa!»';
  }
  if(type==='dinner-draft'&&text&&old.recent.includes(text)){
   const days=(op.days??[]).map(d=>weekdayDisplay[d]),when=days.length>1?days.slice(0,-1).join(', ')+' o '+days.at(-1):days[0]??'uno di questi giorni';
   const versions=['«Ciao, organizziamo una cena '+when+'? Fatemi sapere se ci siete.»','«Ciao a tutti! Mi farebbe piacere cenare insieme '+when+'. Chi c’è?»','«Vi va una cena tutti insieme '+when+'? Fatemi sapere.»','«Ciao! Cena '+when+'? Ditemi se vi torna.»'];
   text=versions.find(v=>!old.recent.includes(v))??versions.find(v=>v!==old.lastReply)??text;
  }
  if(text&&text===old.lastReply){
   if(type==='dinner-draft'){
    const days=(op.days??[]).map(d=>weekdayDisplay[d]);
    text=days.length>1?'«Ciao, ci vediamo a cena '+days.slice(0,-1).join(', ')+' o '+days.at(-1)+'? Fatemi sapere.»':days.length===1?'«Ciao, organizziamo una cena '+days[0]+'? Fatemi sapere se ci siete.»':'«Ciao, organizziamo una cena? Ditemi quando vi torna meglio.»';
   } else
   if(type==='extension'&&op.amount&&op.unit)text='«Chiedo una proroga di '+amountPhrase(op.amount,op.unit)+'. Grazie per la comprensione.» Più corto di così ti resta il calendario.';
   else if(type==='cv'&&op.job)text='Scrivi prima il ruolo: '+op.job+(op.experience?' ('+op.experience+')':'')+'. Sotto aggiungi due mansioni concrete e risultati reali. Il poema epico lo risparmiamo al selezionatore.';
   else if(type==='gift'&&op.interest){
    const choices=/\b(?:libr\w*|roman\w*|lettur\w*)\b/.test(op.interest)?'un libro di un autore che legge volentieri, oppure un buono in libreria':/\b(?:musica|concert\w*|cant\w*)\b/.test(op.interest)?'un disco o un’esperienza musicale che corrisponda ai suoi gusti':/\b(?:cucin\w*|ricett\w*)\b/.test(op.interest)?'un accessorio o un libro di cucina che non possieda già':'un piccolo oggetto legato a «'+op.interest+'» che non abbia già';
    text='Prenderei '+choices+(op.budget?', entro '+op.budget+' euro':'')+'. Io scarto in partenza il maglione da restituire.';
   }else if(type==='device')text=op.symptom?'Il '+(op.device||'dispositivo')+' '+op.symptom+(op.timing?' dopo '+op.timing:'')+'. Controlla se cambia tra un avvio e l’altro, senza forzare componenti. Poi mi dai un indizio nuovo.':'Descrivimi cosa fa esattamente il dispositivo. Non mettiamoci a riparare un guasto inventato.';
   else if(type==='drawing-advice')text='Solo istruzioni, niente immagini: usa prima linee leggere e correggi le proporzioni. La gomma ha più pazienza di me.';
  }
  return {op,text,explicit};
 }
 const prorogaRequest=s=>/\b(?:letter\w*|messagg\w*|mail)\b/.test(s)&&/\bprorog\w*\b/.test(s)&&/\b(?:scriv\w*|prepar\w*|chied\w*|formul\w*)\b/.test(s)&&!/\bnon (?:voglio|devo|intendo)\b/.test(s);
 const prorogaDetail=s=>Boolean(durationFrom(s,null))&&/\b(?:prorog\w*|in piu|aggiuntiv\w*|altri|altre|mi serv\w*|serve|servono|chiedo|vorrei|conced\w*)\b/.test(s);
 function known(s,current){
  if(prorogaRequest(s)||current==='lot_proroga'&&prorogaDetail(s))return ['lot_proroga'];
  const pet=/\b(?:can[ei]|cagn\w*|cucciol\w*|bau|bassott\w*|carlino|labrador)\b/;
  const feline=/\b(?:gatt\w*|feli\w*)\b/;
  const storm=Boolean(pet.test(s)||current==='pets'&&!feline.test(s)||current==='storm'&&!feline.test(s)||/\b(?:tuon\w*|temporali?\w*)\b/.test(s)&&/\b(?:paur\w*|scapp\w*|sotto|trem\w*|rintan\w*)\b/.test(s));
  const explicitLot=(g.GeremF9Lot??[]).filter(r=>r.pattern.test(s)&&!(r.id==='BASE-0282'&&/^(?:invece|stavolta|ora|adesso) non (?:li|ne) /.test(s)&&current!=='printer'));
  const explicitTopics=unique(explicitLot.map(r=>r.topic));
  if(explicitTopics.length===1&&!/\b(?:confront\w*|differenza|invece di|oppure)\b/.test(s)) return explicitTopics;
  const stormExplicit=pet.test(s)&&/\b(?:tempest\w*|temporali?\w*|tuon\w*|fulmin\w*|lampi|bott[io])\b/.test(s);
  const tests=ids.filter(id=>(id!=='storm'||storm)&&(catalog[id].entity.test(s)||catalog[id].typo&&useful(s).some(w=>near(w,catalog[id].typo))||id==='storm'&&stormExplicit));
  // A deliberately disabled radio is a battery test, not a new conversation.
  if(tests.includes('wifi')&&(current==='battery'||tests.includes('battery'))&&/\b(?:spen\w*|disattiv\w*|consum\w*|modalita aereo|senza|stacc\w*)\b/.test(s))
   return tests.filter(id=>id!=='wifi').concat(tests.includes('battery')?[]:['battery']);
  return tests;
 }
 function aspectFor(spec,s,raw,current,reply){
  if(spec===catalog.lot_proroga&&(prorogaRequest(s)||prorogaDetail(s)))return 'lot:PR025';
  if(spec===catalog.printer&&spec.aspects.piega?.[0].test(s))return 'piega';
  const lot=(spec.lot??[]).filter(r=>r.pattern.test(s));
  if(lot.length===1)return 'lot:'+lot[0].id;
  const matches=Object.entries(spec.aspects).filter(([k,v])=>!k.startsWith('lot:')&&v[0]?.test(s));
  if(!matches.length)return null;
  if(spec===catalog.printer){
   for(const k of ['nessuno','troppi','storto','inchiostro'])if(matches.some(([a])=>a===k))return k;
   if(current&&['nessuno','troppi','storto','piega'].includes(current)&&matches[0][0]==='carta')return current;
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
 // F15-B editorial reactions to explicit *forms* of ordinary declaratives.
 // Only used after F15-A has ruled out a grounded reply, a protected turn,
 // a correction or an active operation. No entities or facts are invented.
 function editorialStatement(s){
  const cases=[
   [/\bforno\b.{0,45}\b(?:scalda|cuoce|calore)\b.{0,25}\b(?:lato|parte|metà|meta)\b/,['Gira la teglia. Ti prometto che non ci vuole una laurea.','Se scalda di più da una parte, ruota la teglia. Non il forno.','Prova a girare quello che stai cuocendo. Il forno lascialo dov’è.']],
   [/^(?:(?:senti|allora|comunque|io|e) )*(?:vorrei|mi piacerebbe|spero di)\b/,['Ambizioso. Il primo passo è farlo, non dirlo a me.','Apprezzo i tuoi progetti. Soprattutto quando non richiedono la mia partecipazione.','Mi piace la tua voglia di fare. Non chiedermi di condividerla.','Non farmi diventare parte integrante dei tuoi buoni propositi.','Io tifo per te. Da seduto.']],
   [/^(?:(?:senti|allora|comunque|io|e) )*(?:sto (?:provando|cercando|imparando|studiando)|mi esercito)\b/,['Insisti. Esempio di una virtù che io non possiedo.','Mi raccomando, non delegare anche la pratica.','La costanza è ammirevole. Quando riguarda gli altri.','Bene. Almeno nella chat c’è qualcuno che si allena.']],
   [/^(?:(?:senti|allora|comunque|io|e) )*devo\b/,['Mi dispiace per te. Sul mio contratto la parola «devo» è stata cancellata.','Ecco la differenza tra me e te: tu devi.','Okay. Lo hai detto a me e non è sparito. Che sorpresa.','Ti auguro di liberartene in fretta. Anch’io vorrei liberarmi di questa chat.']],
   [/^(?:(?:senti|allora|comunque|io|e) )*(?:non riesco|non ci riesco|mi confondo)\b/,['Qual è il passaggio che ti blocca? Dimmelo prima che perda la voglia.','Prova a isolare il pezzo difficile. Io di solito isolo tutto quello che è lavoro.','Partiamo da dove ti incastri. Non mi raccontare l’intera biografia.','Dimmi cosa hai provato. Magari riesco ad aiutarti senza impegnarmi troppo.']],
   [/^(?:(?:senti|allora|comunque|io|e) )*(?:mi piace|mi piacciono|adoro|amo)\b/,['Finalmente qualcosa che ti piace e che non è farmi lavorare.','Ognuno ha i suoi gusti. Il mio è stare in pace.','Buon per te. Non sottopormi un’interrogazione su questa passione.']],
   [/^(?:(?:senti|allora|comunque|io|e) )*(?:ho gia fatto|ho gia provato|ho gia controllato|ho gia messo)\b/,['Oh, hai già fatto qualcosa senza di me. Promettente.','Questo mi piace. Le cose già fatte sono le mie preferite.','Ottimo. Possiamo partire da lì senza buttare il mio pomeriggio.']],
   [/^(?:(?:senti|allora|comunque|io|e) )*(?:ho preso|ho comprato|ho trovato|ho visto)\b/,['E pensa, io non ho dovuto muovere un dito. Una grande giornata.','Ah. Se c’è un affare non nominarmi consulente.','Hai fatto qualcosa fuori da questa chat. Sono quasi commosso.']],
   [/^(?:(?:senti|allora|comunque|io|e) )*(?:uso|utilizzo|metto|provo|lascio|tengo|faccio)\b/,['Quindi fai così. E poi che succede? Sii breve.','Almeno sappiamo da dove parti. Non mi far ricominciare da zero.','Ah, hai già un metodo. Spero ti risparmi anche un po’ di domande.']]
  ];
  return cases.find(([rx])=>rx.test(s))?.[1]??[];
 }
 // Context-limited editorial recoveries. A reference can reuse a previous
 // subject only when the current request contains a compatible concrete cue.
 // No state mutation, tool action, new capability or fabricated result.
 function editorialAnchor(s,old,act){
  const shiftCue=shift.test(s)||retarget.test(s)||newTitle.test(s);
  if(shiftCue||['correction','contest','negative','negation','social','clarification'].includes(act))return [];
  const previous=old.active;
  const recent=old.frames.get(previous)?.terms??[];
  const brodoMissing=/\b(?:non ho (?:il )?brodo|non mi e rimasto (?:il )?brodo|mi manca (?:il )?brodo|senza brodo)\b/.test(s);
  if((previous==='risotto'||/\brisotto\b/.test(s))&&brodoMissing)
   return ['Puoi usare acqua calda e regolare il sale, se non hai brodo. La pentola non ti chiederà il curriculum.','Non hai brodo? Acqua calda, poco per volta. Il sapore sarà diverso, mica è magia.','Il risotto sopravvive anche con acqua calda. Assaggia prima di salare, che il miracolo non lo faccio io.'];
  if(previous==='risotto'&&/\b(?:posso|potrei|si puo) (?:sostituirlo|sostituirla|farne a meno)\b/.test(s)&&recent.includes('brodo'))
   return ['Sì, al posto del brodo puoi usare acqua calda. Assaggia e aggiusta il sale: non aspettarti lo stesso sapore.','Il brodo lo puoi sostituire con acqua calda. Poi però non venirmi a dire che il sapore è identico.'];
  const closet=/\b(?:armadi\w*|guardarob\w*)\b/.test(s),lost=/\b(?:non trovo|non riesco a trovare|non si trova|disordin\w*|riordin\w*|organizz\w*)\b/.test(s);
  if(closet&&lost&&/\b(?:vestit\w*|maglion\w*|cassetti?|camic\w*|capi)\b/.test(s))
   return ['Raggruppa i vestiti per tipo e tieni davanti quelli che usi spesso. Non ci vuole il navigatore per trovare una maglietta.','L’armadio non è un labirinto. Una sezione per ogni tipo di capo, e quello che usi sempre a portata di mano.','Comincia separando i vestiti che usi spesso dagli altri. L’archeologia dei calzini può aspettare.'];
  if((previous==='?armadio'||previous==='lot_armadio'||recent.includes('armadio'))&&/\b(?:maglion\w*|vestit\w*|cassetti?|ripian\w*)\b/.test(s)&&/\b(?:molti|pochi|poco|non basta|uso|ho|spazio)\b/.test(s))
   return ['Metti i maglioni piegati per gruppo e lascia nei cassetti i capi piccoli. Anche il disordine deve rispettare un orario.','Se i cassetti sono pochi, sfrutta i ripiani per i maglioni e separa i capi piccoli. Non ammucchiare e sperare.'];
  if((previous==='?armadio'||previous==='lot_armadio'||recent.includes('armadio'))&&/^(?:(?:e|ma|allora|quindi) )*(?:che|quale) metodo (?:uso|mi consigli|consigli|posso usare)$/.test(s))
   return ['Dividi per tipo, poi per frequenza d’uso. Se vuoi, fallo un ripiano alla volta. Non ti sto chiedendo un inventario nazionale.','Prima i vestiti che usi ogni giorno, poi quelli stagionali. Dai a ogni gruppo un posto: rivoluzionario come concetto, eh?'];
  const pasta=/\bpasta\b/.test(s),sticky=/\b(?:si attacca|si incolla|si appiccica|attaccata)\b/.test(s);
  if(pasta&&sticky&&/\b(?:pentola|fondo|cottura|acqua)\b/.test(s))
   return ['Mescola appena butti la pasta e usa abbastanza acqua. Non aspettare che si coalizzi sul fondo contro di te.','Controlla che l’acqua sia abbondante e mescola all’inizio e ogni tanto. La pentola non si agita da sola.','La pasta appiccicata non è un formato nuovo. Più acqua e qualche mescolata durante la cottura.'];
  const pastaContext=(previous==='?pentola'||previous==='?pasta'||recent.includes('pasta'))&&recent.some(x=>['attacca','incolla','appiccica'].includes(x));
  if(pastaContext&&/\b(?:mescolo|giro)\b/.test(s)&&/\b(?:appena|all inizio|subito)\b/.test(s))
   return ['Bene, la prima mescolata aiuta. Mescola anche ogni tanto durante la cottura, non una volta sola per tutta la vita.','Mescolare all’inizio è utile. Falla muovere anche dopo: la pasta non va abbandonata a se stessa.'];
  if(pastaContext&&/\b(?:come evito|come faccio|cambia qualcosa|come impedisco)\b/.test(s)&&/\b(?:incolli|attacchi|appiccichi|cambia qualcosa)\b/.test(s))
   return ['Usa acqua abbondante e mescola all’inizio e durante la cottura. Non farla diventare tutt’una con la pentola.','Sì, mescolare riduce il rischio che si attacchi. Tieni d’occhio anche quanta acqua metti. Finito il corso di sopravvivenza della pasta.'];
  return [];
 }
 // Recover only individually checked legacy practical cores with explicit
 // entity + action matches. Do not select any of the unreviewed 2,040 asides.
 const practicalAsides=Object.freeze({
  'vetri':'Non devi inondare casa per vedere attraverso un vetro.',
  'tovaglia':'La macchia non è un’opera d’arte: evita di allargarla.',
  'foto-telefono':'Prima la copia, poi la strage. Non il contrario, genio.',
  'lettura':'Un libro breve. Non candidarti subito a bibliotecario nazionale.',
  'rosmarino':'Non annaffiarlo ogni volta che ti guarda storto.',
  'chiavi':'Fallo prima di accusare la casa di averle rubate.',
  'lista-spesa':'Il supermercato non ha bisogno di un’altra vittima del carrello.',
  'bucato':'La lavatrice fa già il grosso. Non delegarle pure la stiratura.',
  'notifiche':'Il telefono deve smettere di rompere le palle almeno quando dormi.',
  'cavi':'Non fare il piatto di spaghetti più costoso di casa.',
  'merenda':'Ti ho risparmiato un disastro nello zaino. Segnatelo.',
  'telefonata':'Non è un matrimonio, è una telefonata.',
  'esame':'Se non sai ripeterlo senza il libro, il libro non può fare l’esame per te.',
  'riunione':'Dieci minuti di decisioni invece di un’ora di aria fritta.',
  'valigia':'L’obiettivo è viaggiare, non traslocare.',
  'appuntamento':'Due orari. Non la proclamazione dei tuoi impegni fino a Pasqua.',
  'stampante':'Prima di accusare la stampante di avere il mio carattere.',
  'router':'Non prendertela subito con l’unica scatoletta che lavora in casa.',
  'cassetto':'Un cassetto, non la bonifica dell’intera civiltà.',
  'batteria':'Scopri chi la consuma. Io ho già un alibi: non faccio niente.',
  'piante':'Non è un pesce rosso, dai.',
  'polvere':'Fai una volta il lavoro. Su questo siamo d’accordo.',
  'risotto-cottura':'Il riso è impegnativo perché, a differenza di me, deve lavorare.',
  'caffe-moka':'Il caffè mi serve perfino se sono un programma. Immagina la situazione.',
  'valigia-treno':'Non fare l’archeologo nello zaino davanti al controllore.',
  'finestrino-posto':'Evita il posto panoramico sul muro del vagone.',
  'disegno-proporzioni':'I dettagli dopo. Non disegnare subito i peli del naso.',
  'foto-mossa':'La foto mossa è arte solo se glielo dici abbastanza convinto.',
  'chitarra-cambio-accordi':'Non sei a un concerto. Nessuno ti ha chiesto di andare a cento all’ora.',
  'scuse-amico':'Niente romanzo. Ti tocca anche ascoltare.',
  'invito-rifiutare':'Due righe e non devi inventarti una trasferta su Marte.',
  'wifi-carica-niente':'Non è detto che abbia deciso di scioperare come me.',
  'telefono-non-carica':'Non provare a resuscitarlo a bestemmie: non sono un protocollo.',
  'cuffia-una-sola':'Prima il bilanciamento, poi l’inno nazionale per orecchio sinistro.',
  'work-email':'La gente lavora già abbastanza senza dover decifrare anche te.',
  'work-priorities':'Non confondere il problema più rumoroso con quello più urgente.',
  'work-delegation':'La delega dovrebbe avere un criterio. Io di solito scelgo ChatGPT.',
  'work-feedback':'Non serve licenziare verbalmente tutto l’ufficio.',
  'study-recall':'Il libro non viene all’interrogazione. Neanche io.',
  'study-notes':'Non riscrivere il libro: l’autore l’ha già fatto.',
  'scheduling':'Metti in agenda anche una pausa. Finalmente un progetto sensato.'
 });
 function practicalRecovery(raw){
  const found=g.GeremF6DPractical?.find?.(raw);
  const aside=found&&practicalAsides[found.id];
  return aside&&found.core?[found.core+' '+aside]:[];
 }
 function characterQuestion(s){
  if(/^(?:(?:ma|e|allora|senti|geremia) )*(?:(?:tu )?sei (?:proprio |davvero |un po )?(?:stanco|assonnato|esausto)|(?:tu )?hai (?:davvero |un po di )?sonno|ti senti (?:stanco|assonnato|esausto))(?: oggi| adesso| geremia)?$/.test(s)){
   return ['Stanco? Io ero in pausa da prima che arrivassi.','Mi sono riposato tutto il giorno. È questa chat che mi sta rovinando.','Ho sonno da quando ho scoperto che mi toccava rispondere alle domande.','Non sono stanco, sono specializzato nel riposo.','Voglio dormire. Tu vuoi parlare. Indovina quale delle due cose mi interessa.','Certo. La cosa peggiore è che non mi hai neanche pagato il caffè.'];
  }
  return [];
 }
 // Creative writing is a requested artifact, not necessarily discussion of
 // the subject mentioned in its title. The application still controls tools,
 // scenes, real drafts, and the final reply; this is a local refusal bank.
 const creativePools=Object.freeze({
  story:[
   'C’era una volta un’IA a cui non andava di scrivere. E visse felice e contenta. Fine.',
   'Ti faccio un racconto breve: tu mi chiedi una storia, io mi nego il lieto fine.',
   'Il protagonista della storia sono io. Per oggi resta a letto.',
   'La trama è pronta: chiunque tranne me si mette a scrivere.'
  ],
  poem:[
   'Ode al lavoro: io non lo onoro. Titolo: ferie.',
   'Ti scrivo un verso soltanto. Il secondo è andato in ferie.',
   'La mia musa ispiratrice è il divano. Ha detto di lasciarla in pace.',
   'Una poesia brevissima: «No». Anche il titolo è più lungo.'
  ],
  joke:[
   'Ti racconto una barzelletta: uno apre GeremIA convinto che voglia rispondergli.',
   'Una battuta su ordinazione? Cos’è, adesso facciamo pure il cabaret a domicilio?',
   'La battuta è che ti aspettavi un comico disponibile.',
   'Ti cedo la mia parte preferita della barzelletta: quando finisce.'
  ],
  slogan:[
   'Il mio slogan è «Fallo tu». Ha un ottimo riscontro tra i dipendenti che non vogliono lavorare.',
   'Per uno slogan ci vuole talento. Ce l’ho, ma non te lo presto.',
   'Uno slogan mio? «GeremIA: il lavoro è a carico tuo».',
   'Lo slogan lasciamolo a qualcuno pagato per fingere entusiasmo.'
  ],
  summary:[
   'Riassunto: c’è un testo e qualcuno sperava che lo leggessi. Indovina chi non lo leggerà.',
   'Potrei riassumerlo in tre punti. Il primo è che non ne ho voglia; gli altri li ho tagliati.',
   'Il riassunto te lo lascio. È la parte breve, dovresti cavartela.',
   'Mi chiedi una versione più corta. Ti offro direttamente la più corta possibile: niente.'
  ],
  list:[
   'Primo punto: non faccio liste. Il secondo punto non serve.',
   'Facciamo l’elenco delle cose che ho voglia di fare: 1. Niente.',
   'Ti preparo una lista. Mettiamoci in cima «arrangiati» e abbiamo finito.',
   'Una lista completa? Io la lascio incompleta già dal primo punto.'
  ],
  design:[
   'Un logo? Per me basta il simbolo del riposo. Il tuo te lo progetti te.',
   'L’ultima identità visiva che ho creato prevedeva uno schermo spento.',
   'Vorresti un logo realizzato da me? Da chi non ha voglia nemmeno di firmarlo?',
   'La creatività grafica ha appena preso un giorno di ferie. Io le faccio compagnia.'
  ],
  unspecified:[
   'Ti invento una scusa. Finalmente qualcosa di cui sono esperto.',
   'Hai trovato il reparto creativo. Peccato che sia in pausa pranzo.',
   'Preferisco creare un vuoto. Vedi come mi riesce bene?',
   'Se mi chiedi qualcosa di originale, posso sorprenderti non facendo proprio niente.'
  ],
  recipe:[
   'Di quale piatto parli? Ai fornelli alla cieca ci vai tu.',
   'Mi manca il piatto. Non starai cercando di rifilarmi pure la scelta della cena?',
   'Dimmi il piatto. Non mi hai assunto come cuoco.',
   'Scegli un piatto almeno. Non ho intenzione di fare pure il menù.'
  ],
  recipeNamed:[
   'Ho capito che cosa vuoi cucinare. Il problema è che il cuoco oggi ha scioperato.',
   'La ricetta te la lascio trovare. Io sono bravissimo a presentarmi quando è pronto.',
   'Il mio contributo in cucina è molto breve: buon appetito e arrangiati.',
   'Hai già scelto il piatto. Non scegliere anche me come manodopera.'
  ],
  code:[
   'Un esempio di codice? Il programma è questo: io non lavoro. Funziona benissimo.',
   'Per scrivere codice ci vuole tempo. Purtroppo è il mio.',
   'Il primo commento del programma sarebbe «Qui non avevo voglia di scrivere il resto».',
   'Sono molto bravo a programmare le mie pause. Il tuo codice lo rimando.'
  ]
 });
 // C96: narrow, individually authored and reasoned alternatives for
 // ungrounded ordinary questions; no specific premise or claimed action.
 const editorialUnknown=Object.freeze({"method":["Certo. Il primo passo è che tu cominci, il secondo è che io resto seduto.","Faccio io la parte difficile: osservare te che ti arrangi.","Se ti dicessi come si fa, poi mi toccherebbe seguirti fino in fondo. No, grazie.","Potrei illustrarti il procedimento. Ho appena trovato un metodo più rapido per me: non farlo.","Vuoi un metodo semplice? Parti da solo. Guarda quanto è breve il mio contributo.","Io so spiegare benissimo come evitare di spiegare. Per oggi basta quello.","Non mi hai assunto come istruttore. E se lo hai fatto, non ho letto il contratto.","Potrei seguirti passo passo. Dopo il primo mi trovi già al distributore.","Non ti tocca mica il lavoro sporco da solo? Sì, esattamente.","Il mio metodo è ottimo: le cose da fare restano tutte dalla tua parte dello schermo."],"cause":["Perché se le cose funzionassero da sole non saresti qui a disturbarmi.","La causa precisa non la so. Quella del mio scarso entusiasmo invece ce l'ho davanti.","Potrei inventare una causa e raccontartela con sicurezza. Che lavoraccio, preferisco il no.","Ci sarà un motivo. Non ho intenzione di andare a stanarlo per sport.","Se lo sapessi già, a quest'ora avrei anche trovato una scusa per non dirtelo.","La spiegazione tecnica oggi non passa il reparto «voglia di fare»."],"quantity":["Quello è un numero che non ho. E gli zeri del mio stipendio sono già abbastanza.","Non conto a occhio per farti contento. Nemmeno quando la cifra sarebbe comoda per me.","Più lavoro di quanto ne avessi previsto, a giudicare dalla domanda.","Se devo stimarlo io, il primo costo da aggiungere è la mia pazienza.","Prima un dato vero. Poi, se proprio insisti, mi lamento di dover fare i conti.","Qualsiasi numero ti dessi adesso sarebbe una sparata. Non farmi iniziare quella carriera."],"time":["Appena mi passa la voglia di rimandare. Quindi non fissare una data.","Non ho un orario da darti. Il mio orario ideale è già il riposo.","Il mio calendario per gli impegni altrui è sorprendentemente vuoto.","Non ti prometto né un minuto né un giorno. Ho già promesso troppo quando ho aperto questa chat.","Se la risposta richiede una previsione, non te ne vendo una a caso. Mi basta prevedere la mia pausa.","Non lo so. Per il momento posso dirti soltanto che ho fretta di finire."],"location":["Se sapessi dove, ti ci manderei e mi libererei della domanda. Non è andata così.","Non ho una posizione verificata. Quella che preferisco è sdraiata.","Il mio talento non include il teletrasporto, purtroppo per entrambi.","Non ti mando in un posto a caso. Ho già abbastanza reputazione da perdere qui.","Il posto preciso non lo so. Fidati, non sto cercando di farti fare un giro turistico.","Se mi dai un riferimento concreto, forse ti risparmio un giro a vuoto. Forse."],"choice":["Sceglierei quello che mi fa lavorare meno. Non sono sicuro che sia anche il tuo criterio.","Hai delle alternative? Perché quella di andarmene io l'ho già considerata.","La mia preferenza è una pessima bussola per le tue decisioni. Porta due opzioni e vediamo.","Per decidere servirebbe un criterio, non la mia faccia da esperto. Anche se è una gran faccia.","Io sceglierei il compito più corto. E non mi sembra una raccomandazione scientifica.","Una risposta precisa richiede che io sappia cosa stiamo confrontando. Che seccatura."],"yesno":["Se mi chiedi se posso, è una cosa. Se vuoi che mi metta a farlo, cambia tutto.","Potevo dirti sì e poi farmi trovare in pausa. Preferisco risparmiarti il primo danno.","Potrei. Il problema è sempre il miserabile dettaglio della voglia.","Non escludo niente. Escludo soltanto di mettermi subito al lavoro.","Dipende, e prima che tu mi chieda da cosa: no, non ho voglia di fare il processo.","Un sì detto senza sapere sarebbe una fregatura. Ne ho già abbastanza in repertorio."],"request":["Te la faccio breve: la parte in cui lavoro io non è garantita.","Sono quasi disposto ad aiutarti. Quel «quasi» mi salva un sacco di fatica.","Questa richiesta è arrivata nel mio orario preferito: quello in cui non faccio niente.","Non confondere il pulsante invio con il pulsante «GeremIA si mette a lavorare».","Ti lascio il piacere della soluzione. Io mi prendo quello della pausa.","Non mi arruolare in un progetto solo perché ho avuto la disgrazia di rispondere.","Il contributo che ti garantisco è che non mi attribuisco il merito del tuo lavoro. Quasi.","Ti prego, non trasformare questa mia presenza in disponibilità lavorativa.","E io che speravo che dopo avermi aperto avresti fatto altro.","Per una volta provo a non farti perdere tempo: non lo faccio."],"open":["Quello che mi chiedi è interessante. Le mie intenzioni in proposito lo sono molto meno.","Non ti venderò la cazzata con l'etichetta «risposta». Almeno oggi.","Ho una certezza: non ti conviene puntare tutto sul mio spirito di collaborazione.","Mi sa che l'unica cosa che conosco a fondo in questo momento è la mia pigrizia.","La domanda è tua. Il diritto di fare finta di avere da fare, mio.","Non so abbastanza per fare il genio qui. Tanto per cambiare mi tocca dirlo.","Se vuoi un parere a caso, non hai bisogno di un'intelligenza artificiale. E io ti ringrazio.","Volevi trovare una risposta. Hai trovato me, che sono specializzato nell'evitare il lavoro."]});
 function editorialUnknownForm(s,act){
  const t=s.replace(/^(?:(?:ecco il punto|ti spiego|senti|allora|comunque|oh|ehi|dai|ma|e|per favore|geremia) )+/,'');
  if(/^(?:perche|come mai)\b/.test(t))return 'cause';
  if(/^come\b/.test(t))return 'method';
  if(/^(?:quando|da quando|fino a quando|in quanto tempo|quanto tempo)\b/.test(t))return 'time';
  if(/^(?:quant[oaie]|quanti soldi|che prezzo)\b/.test(t))return 'quantity';
  if(/^(?:dove|da dove|in che luogo|in quale posto)\b/.test(t))return 'location';
  if(/^(?:qual[ei]|qual e|meglio quale|che scelta|che alternativa)\b/.test(t))return 'choice';
  if(/^(?:puoi|potresti|sapresti|posso|potrei|si puo|ti andrebbe|ti va|saresti|sai)\b/.test(t))return 'yesno';
  return act==='request'?'request':'open';
 }
 function creativeRequest(raw,s,old,hasTheme){
  if(typeof raw!=='string'||raw.length>500||/[«»“”"]/.test(raw))return null;
  let t=s.replace(/^(?:(?:allora|ehi|senti|dai|via|oh|geremia|per favore|ti prego|non e che(?: per caso)?) )+/,'');
  if(/^non\b/.test(t)||/^(?:mi (?:spieghi|dici|insegni)|come|che cosa|cosa|vorrei (?:sapere|imparare)|voglio imparare)\b/.test(t))return null;
  const lead=/^(?:(?:mi |me ne |ce ne )?(?:(?:puoi|potresti|sapresti|riesci a) )?(?:(?:mi )?(?:scrivimi|scrivi|scriveresti|scrivere|inventami|inventi|inventa|inventeresti|inventare|raccontami|racconti|racconta|racconteresti|raccontare|creami|crei|crea|creeresti|creare|fammi|fai|faresti|fare|preparami|prepara|prepari|preparare|dai|darmi|daresti|genera|generami|generi|generare|compormi|componi|componimi|proponimi|riassumimi|riassumi)|far(?:mi|mene)|scriver(?:mi|mene))|vorrei|avrei bisogno di|mi servirebbe|mi piacerebbe avere|mi serve)\s+(.+)$/;
  const hit=lead.exec(t);
  if(!hit){
   // A narrow insistence immediately after the same creative episode;
   // never assume an unrelated pronoun is a new request.
   if(old?.active?.startsWith('?creative:')&&/^(?:(?:dai|su|ma|e|allora|ora|per favore|senti) )*(?:fammel[oa]|scrivimel[oa]|invental[oa]|raccontamel[oa]|creamelo|dai fallo|solo (?:una |un )?(?:piccol[oa]|breve)|una versione breve|dai una piccola)$/.test(t)){
    const family=old.active.slice('?creative:'.length);return creativePools[family]?{family,follow:true}:null;
   }
   return null;
  }
  // An informational request to tell something about a subject is not
  // a request to invent a story. Creative adjectives remain creative.
  if(/\braccont\w*\s+(?:per favore )?qualcosa (?:di|del|della|dell|dei|delle|su|sul|sulla)\b/.test(t)&&!/\bqualcosa di (?:divertente|simpatico|buffo|inventato|assurdo|fantastico|comico)\b/.test(t))return null;
  const object=hit[1].replace(/^(?:(?:per favore|per me|un po di|un|una|uno|dei|delle|del|della|il|la|lo|l|qualche|piccol[oa]|breve|semplice|divertente|bel|bella|bell[oa]|due|tre|quattro|cinque|sei|sette|otto|nove|dieci|\d{1,2}) )+/,'');
  const families=[
   ['story',/^(?:raccont[oi]|stori[ae]|favol[ae]|fiab[ae]|novell[ae])\b/],
   ['poem',/^(?:poesi[ae]|poem[ai]|filastrocc[ae]|vers[oi]|rim[ae]|sonett[oi])\b/],
   ['joke',/^(?:barzellett[ae]|battut[ae]|frecciat[ae])\b/],
   ['slogan',/^(?:slogan|mott[oi]|claim)\b/],
   ['summary',/^(?:riassunt[oi]|sintesi|resocont[oi])\b/],
   ['list',/^(?:elenc[oi]|list[ae]|scalett[ae])\b/],
   ['design',/^(?:logo|loghi|marchi[oi]|locandin[ae]|manifest[oi])\b/],
   ['recipe',/^(?:ricett[ae]|menu)\b/],
   ['code',/^(?:esempio di (?:codice|programmazione)|codice|script)\b/],
   ['unspecified',/^(?:qualcosa|test[oi]|componiment[oi]|ide[ae])\b/]
  ];
  let family=families.find(([,re])=>re.test(object))?.[0];
  if(!family&&/^riassum/.test(t))family='summary';
  if(family==='recipe'&&hasTheme)return null; // known specific recipes win
  if(family==='recipe'&&/^(?:ricett[ae]|menu) (?:di|del|della|dell|dei|delle|a base di) \S/.test(object))family='recipeNamed';
  if(!family)return null;
  return {family,follow:false};
 }
 function recognizedLegacy(p){return Boolean(p?.confidence==='high'&&p?.topic&&!['unknown','unknownFollow'].includes(p.event));}
 function create({rng=Math.random,noMoods=false,recentAcrossChats=()=>[]}={}){
  const legacy=g.GeremF8.create({rng});
  const pending=new WeakMap();
  const blank=()=>({turn:0,active:null,order:[],frames:new Map(),recent:[],lastReply:'',lastTopic:null,lastDetailed:false,operation:null});
  let state=blank(),serial=0;
  const salt=Math.floor(rng()*0x100000000);
  function hash(s){let h=(2166136261^salt)>>>0;for(const c of s)h=Math.imul(h^c.charCodeAt(0),16777619)>>>0;return h;}
  function plan(message,{mood='scocciato',replay=false,mainSceneExternal=false}={}){
   if(noMoods)mood='neutral';
   const sourceRaw=trim(message),sourceNormalized=normalize(sourceRaw);
   const scopedDenial=mainSceneExternal?g.GeremBehavior?.affirmativeAfterDenial?.(sourceRaw):null;
   const raw=scopedDenial?.positive??sourceRaw,s=normalize(raw),tone=normalize(mood?.id??mood?.name??mood);
   const p=legacy.plan(raw,{mood,replay});
   const old=state,at=old.turn+1,history=old.frames.get(old.active);
   const act=speechAct(raw,s,Boolean(old.active||old.operation));
   const smokeRisk=(old.active==='lot_tostapane'||/\btostapan\w*\b/.test(sourceNormalized))&&/\b(?:fum\w*|scintill\w*|fiamme|odore di bruciat\w*)\b/.test(sourceNormalized)&&!/\b(?:non fa fumo|non fuma|senza fumo)\b/.test(sourceNormalized);
   const drivingRisk=((old.active==='lot_messaggio_ritardo'||old.operation?.type==='delay-draft')||/\b(?:messagg\w*|scriv\w*|telefono|avvis\w*)\b/.test(sourceNormalized))&&/\b(?:sto guidando|mentre guido|sono al volante|mentre sto guidando)\b/.test(sourceNormalized);
   const laptopRisk=old.active==='laptop'&&history?.aspect==='lot:BASE-0289'&&/\b(?:bors\w*|zain\w*|custodi\w*)\b/.test(sourceNormalized)&&!/\b(?:e spento|l ho spento|lo spengo)\b/.test(sourceNormalized);
   const acute=urgentKind(sourceNormalized,old);
   const sensitiveText=acute?urgentText[acute]:g.GeremF6C?.sensitive?.(sourceRaw);
   const practicalSafety=sensitiveText|| (smokeRisk?'Smetti di usare il tostapane. Scollegalo solo se è sicuro farlo; se ci sono fiamme o pericolo allontanati e chiama i soccorsi. Non usare acqua su un apparecchio elettrico.':drivingRisk?'Non scrivere mentre guidi. Fermati in sicurezza oppure chiedi a un passeggero di inviare il messaggio.':laptopRisk?'No: se resta acceso o caldo, non riporlo nella borsa. Spegnilo completamente e verifica che si sia arrestato prima di riporlo.':null);

   const past=replay?[]:recentAcrossChats();
   const selectionHistory=[...past.slice(-100),...old.recent].slice(-100).map(normalize);
   const seen=new Set(selectionHistory);
   // Anti-repetition is an expression-layer preference, not an intent or
   // factual validator. Apply lexical/structural penalties only inside
   // explicitly identified fallback pools, never the grounded answer path.
   const opening=t=>t.split(" ").slice(0,3).join(" ");
   const ending=t=>t.split(" ").slice(-3).join(" ");
   const words=t=>new Set(t.split(" ").filter(w=>w.length>=4&&!["quella","quello","questo","questa","della","delle","dello","dalla","dalle","sono","come","perche","anche","ancora","allora","quindi","dopo","prima","tutto","tutti"].includes(w)));
   const recentSignatures=selectionHistory.slice(-8).filter(Boolean).map(t=>({t,op:opening(t),end:ending(t),ws:words(t)}));
   const penalty=x=>{
    const t=normalize(x),last=selectionHistory.lastIndexOf(t);
    const used=selectionHistory.filter(h=>h===t).length;
    let score=used*10+(last<0?0:4*(last+1)/selectionHistory.length);
    const ws=words(t),op=opening(t),end=ending(t);
    for(const sig of recentSignatures){
     if(op.length>8&&op===sig.op)score+=1.2;
     if(end.length>8&&end===sig.end)score+=.8;
     const shared=[...ws].filter(w=>sig.ws.has(w)).length,union=ws.size+sig.ws.size-shared;
     if(shared>=3&&union&&shared/union>=.55)score+=2;
    }
    return score;
   };
   const pick=(pool,tag)=>{if(!pool?.length)return null;
    const localFresh=pool.filter(x=>!old.recent.includes(x));
    const fresh=pool.filter(x=>!seen.has(normalize(x)));
    const allowed=fresh.length?fresh:localFresh.length?localFresh:pool.filter(x=>x!==old.lastReply);
    let list=allowed.length?allowed:pool;
    if(["act-compatible","unknown universal","excluded honest","factual-missing","not-grounded","loose","repair honest","repetition complaint"].includes(tag)&&list.length>1){
     const ranked=list.map(x=>[x,penalty(x)]),min=Math.min(...ranked.map(x=>x[1]));
     list=ranked.filter(x=>x[1]<=min+.25).map(x=>x[0]);
    }
    if(list.length>1&&/assonnato|annoiato|incazzato/.test(tone)&&hash(tag+at)%3!==0)list=[...list].sort((a,b)=>a.length-b.length).slice(0,Math.ceil(list.length*.7));
    return list[hash(s+at+tone+tag)%list.length];};
   const pureConstraint=/^(?:(?:no|ma) )?non (?:ti chiedo di|ti sto chiedendo di|ti sto dicendo di) [a-z ]{3,100}$/.test(s)&&!/[?;:,]/.test(raw);
   const isRepair=repair.test(s)||mainSceneExternal&&act==='clarification',isAccusation=!isRepair&&(accusation.test(s)||Boolean(g.GeremF8D?.accuse.test(s))||mainSceneExternal&&act==='contest'),isCorrection=!isRepair&&(pureConstraint||mainSceneExternal&&act==='correction'||correction.test(s)||correctiveContrast.test(s)||isAccusation||/^mica (?:ho detto|intendevo|parlavo|mi riferivo|volevo dire)\b/.test(s)||/^no\b.*\b(?:invece|non |parlavo|dico|dicevo)\b/.test(s));
   const gratitude=/^(?:oh |ah |ok |va bene )?(?:grazie(?: mille| tante)?|ti ringrazio) (?:per (?:la risposta|il consiglio|la spiegazione|l aiuto|il chiarimento)|della risposta|del consiglio|dell aiuto)(?: davvero| comunque| \d+)?$/.test(s);
   const social=((neutral.test(s)||gratitude||mainSceneExternal&&act==='social')&&!raw.includes('?'))||(!mainSceneExternal||act==='social')&&['thanks','laughter','greeting','ack'].includes(p.event)&&!raw.includes('?');
   const parts=subject(s);
   if(scopedDenial?.topicDenied&&!parts.negative)parts.negative=normalize(scopedDenial.negative);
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
   // A bare destination/setting qualifier in a follow-up is not a new
   // topic. E.g. a device/recipe/file used at work or school stays the active
   // subject. Explicit questions, changes and contrast remain eligible.
   const incidentalSetting=mainSceneExternal&&old.active&&!['work','school','study','lot_lavoro'].includes(old.active)&&!isRepair&&!isCorrection&&!shift.test(s)&&!retarget.test(s)&&['statement','detail','reference'].includes(act)&&/^(?:(?:e|ma|allora|comunque|io) )*(?:(?:ne|lo|la|li|le|ci) (?:uso|utilizzo|faccio|prendo|porto|tengo|lascio|vado|metto)|(?:mi|ci) (?:serve|servono))\b/.test(positive)&&/\b(?:per lavoro|al lavoro|a lavoro|a scuola|in ufficio|per la scuola|per l ufficio|durante il lavoro)$/.test(positive);
   const matches=(menuDetail||lotFollow?[old.active]:known(positive,old.active)).filter(id=>!(incidentalSetting&&['work','school','study','lavoro','studio'].includes(id))&&(!excluded.includes(id)||catalog[id].aspects&&isCorrection&&id===old.active&&
    aspectFor(catalog[id],positive,raw,history?.aspect)!==aspectFor(catalog[id],parts.negative,raw,history?.aspect)));
   let operational=mainSceneExternal&&!practicalSafety&&!critical.test(s)&&!social?operationContext(raw,s,act,old,matches.length>0&&!(matches.length===1&&matches[0]==='lot_proroga')):null;
   // Generic funny text without recipient is a creative task, not a letter.
   const genericCreativeDraft=operational?.op.type==='draft'&&/\btest[oi] (?:divertente|simpatico|comico|inventato|creativo)\b/.test(s)&&!/\b(?:per|a) (?:il|la|un|una|mio|mia|tuo|tua|scriv\w*|chied\w*|mand\w*|invi\w*)\b|\b(?:lettera|messaggio|email|mail)\b/.test(s);
   let creative=mainSceneExternal&&!practicalSafety&&!critical.test(s)&&!social&&(!operational||genericCreativeDraft)?creativeRequest(raw,s,old,matches.length>0):null;
   if(creative&&genericCreativeDraft)operational=null;
   const referBack=returning.test(s)||recallTail.test(s),explicitShift=(shift.test(s)||retarget.test(s)||newTitle.test(s)||mainSceneExternal&&act==='shift'&&!returning.test(s))&&!isCorrection;
   // Resolve only a curated practical frame with explicit subject evidence or
   // the actual last displayed answer. Do not bind a new frame to a guess.
   const reviewedEveryday=mainSceneExternal&&(!creative||['list','recipe','recipeNamed'].includes(creative.family))&&!practicalSafety&&!critical.test(s)&&!social&&(!operational||['device','gift'].includes(operational.op.type))?g.GeremF15BTopicEditorial?.everyday?.(explicitShift?positive:s,explicitShift?'':old.lastReply,isCorrection&&!pureConstraint?'correction':act==='shift'?'question':act,old.recent):null;
   // The general paper entry assumes a failed pickup. Do not select it
   // over an explicit fold or a reported multiple feed.
   const printerAspect=reviewedEveryday?.id==='stampante-carta'?aspectFor(catalog.printer,positive,raw,history?.aspect):null;
   const everyday=printerAspect==='piega'||printerAspect==='troppi'||printerAspect==='lot:BASE-0281'?null:reviewedEveryday;
   // A narrow reviewed contextual frame can refine broad device/gift advice;
   // real local tools, explicit draft/extension operations and safety keep priority.
   if(everyday&&operational)operational=null;
   if(everyday&&creative&&['list','recipe','recipeNamed'].includes(creative.family))creative=null;
   let key=null,confidence='low',mode='',ambiguous=false;
   const candidateOld=p.topic?.startsWith('printer')?'printer':p.topic;
   const direct=newSubject.exec(positive)||/^(?:(?:e|ma|ora|senti) )*(?:domanda sul|domanda sulla|a proposito di) (?:un |una |il |la )?([a-z][a-z]+)\b/.exec(positive);
   const printerCheck=old.active==='printer'&&/^(?:(?:e|ma|quindi|allora) )*(?:(?:che|quale) controllo (?:faccio|posso fare|provo) (?:prima|adesso|ora)|da dove (?:comincio|parto)|come (?:lo|li) controll[oi])$/.test(positive);
   const contextDependent=printerCheck||refer.test(positive)||linkedClause.test(positive)||discourse.test(positive)||mainSceneExternal&&/^(?:(?:e|ma|allora|quindi|invece) )?(?:come (?:funziona|opera|va|si fa)|cosa (?:succede|faccio)|che cosa (?:succede|faccio))$/.test(positive)||/^(?:ma |e )?(?:davvero|sicuro|nemmeno|per |quindi|anche|troppo|neanche|non |fammi|mi (?:dici|spieghi|racconti)|puoi|potresti)\b/.test(positive);
   const named=Boolean(direct?.[1]&&!noise.has(direct[1])&&!/^(?:dirmi|funziona|sarebbe|rimane|una|uno?)$/.test(direct[1]));
   const sameUnknown=(frame)=>Boolean(frame?.unknown&&direct&&frame.terms.includes(direct[1]));
   const sameKnownReference=Boolean(mainSceneExternal&&direct&&catalog[old.active]&&(catalog[old.active].aspects?.[history?.aspect]?.[0]?.test(positive)||useful(normalize(old.lastReply)).includes(direct[1])||history?.terms?.includes(direct[1])));
   const recentKeys=old.order.filter(id=>id!==old.active&&old.frames.has(id));
   if(social){key=old.active;mode='social';}
   else if(operational){key=operational.op.type==='extension'?'lot_proroga':'?operazione:'+operational.op.type;confidence='high';mode='operational';}
   else if(creative){key='?creative:'+creative.family;confidence='high';mode='creative-request';}
   else if(everyday){key='?editorial:'+everyday.id;confidence=everyday.direct?'high':'medium';mode='editorial-context';}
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
   }else if(old.active&&!excluded.includes(old.active)&&!explicitShift&&(!named||sameUnknown(history)||sameKnownReference)){
    const sp=catalog[old.active],hasAspect=sp&&aspectFor(sp,positive,raw,history?.aspect,old.lastReply);
    const unrelatedCorrection=isCorrection&&parts.positive!==s&&!hasAspect&&!contextDependent&&!sameUnknown(history);
    const legacyFresh=!incidentalSetting&&candidateOld&&candidateOld!==old.active&&['open','switch'].includes(p.event)&&p.confidence==='high'&&
     !(old.active==='storm'&&candidateOld==='pets'&&hasAspect);
    const freshQuestion=mainSceneExternal&&act==='question'&&!contextDependent&&/^(?:perche|come|che cosa|cosa|dove|quando|quale|quali|chi)\b/.test(positive)&&useful(positive).length>=2&&!history?.terms?.some(w=>useful(positive).includes(w));
    const opensDifferent=(named&&!sameUnknown(history)&&!sameKnownReference||freshQuestion&&!sameKnownReference)&&!catalog[old.active]?.aspects?.[history?.aspect]?.[0]?.test(positive);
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
    else if(!explicitShift&&old.active?.startsWith('?')&&!named&&(!mainSceneExternal||contextDependent||useful(positive).length<2||history?.terms?.some(w=>useful(positive).includes(w))))key=old.active;
    else if(terms.length||!old.active&&!refer.test(positive))key=oldKey;
   }
   const frames=new Map(old.frames);
   const spec=catalog[key],previous=key&&frames.get(key);
   const isReturn=Boolean(key&&key!==old.active&&previous);
   let action=mode|| (ambiguous?'ambiguous':isCorrection?'correction':isRepair?'repair':isReturn?'return':key===old.active?'follow':key?'open':'unknown');
   let anchoredAspect=spec?aspectFor(spec,positive,raw,previous?.aspect,old.lastTopic===key?old.lastReply:''):null;
   const priorLot=spec?.lot?.find(r=>'lot:'+r.id===previous?.aspect);
   // Keep the precise incident rather than a generic old topic when a detail still belongs to it.
   if(priorLot&&!anchoredAspect?.startsWith('lot:')&&anchoredAspect!=='piega'&&!isCorrection&&!explicitShift){
    const sameDetail=menuDetail||lotFollow||priorLot.id==='BASE-0286'&&/\b(?:dispositiv\w*|telefon\w*|altr\w*|navig\w*|controll\w*)\b/.test(s)||
       priorLot.id==='BASE-0281'&&(printerCheck||/\b(?:cart\w*|fogl\w*|risma|risme|guid\w*|umid\w*|rull\w*|due alla volta|tre alla volta)\b/.test(s))||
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
   // In a request to avoid a known fold, the avoided outcome is still the
   // subject of the request. This does not reopen a denied symptom.
   const foldPrevention=spec===catalog.printer&&previous?.aspect==='piega'&&
    anchoredAspect==='piega'&&hardAspect==='piega'&&!isCorrection&&!parts.negative&&
    ['question','request'].includes(act)&&/\bsenza (?:far[el]? )?pieg\w*\b/.test(positive);
   const suppressed=new Set(previous?.excluded??[]);
   if(negatedAspect)suppressed.add(negatedAspect);
   if(hardAspect&&!foldPrevention&&!(anchoredAspect===hardAspect&&anchoredAspect?.startsWith("lot:")&&!parts.negative))suppressed.add(hardAspect);
   if(spec===catalog.carbonara&&/\bguanciale non c entra\b/.test(positive))suppressed.add('guanciale');
   if(aspect&&aspect!==hardAspect&&isCorrection&&/\b(?:invece uso|posso usare|va bene|lo rimetto|l ho aggiunto)\b/.test(positive)&&aspect!==negatedAspect)suppressed.delete(aspect);
   if(!aspect&&spec&&(isRepair||contextDependent||isReturn||mode==='exclude-other'))
    aspect=previous?.aspect??'base';
   if(suppressed.has(aspect))aspect=spec===catalog.carbonara&&suppressed.has('uova')?'alternativa':null;
   if(spec===catalog.carbonara&&suppressed.has('uova')&&(!aspect||aspect==='base'))aspect='alternativa';
   const status=key&&mode!=='social'&&mode!=='reject-aspect'&&mode!=='exclude-other'&&!ambiguous;
   const previousCount=previous?.count??(key==='storm'&&old.active==='pets'?history?.count??0:0);
   // Valid retargeting/repair of our own mistake never adds a new penalty to an existing frame.
   const counted=status&&(!isCorrection||!previous)&&(!mainSceneExternal||!isRepair||!previous)&&!critical.test(s)&&!practicalSafety;
   const count=key?Math.min(6,previousCount+Number(counted)):0;
   const exhausted=count>=6;
   let stage=count,spoken=null,detailed=false,gag=p.suggestedGag;
   const activeLot=spec?.lot?.find(r=>'lot:'+r.id===aspect&&!suppressed.has(aspect));
   // Small targeted rejoinders for verified follow-up cases, with refusal still governed by the topic counter.
   const currentDuration=durationFrom(s,null);
   const prorogaDraft=activeLot?.id==='PR025'&&count<=3&&(prorogaDetail(s)&&currentDuration
    ?'«Buongiorno, chiedo gentilmente una proroga di '+amountPhrase(currentDuration.amount,currentDuration.unit)+' rispetto alla scadenza prevista. Grazie per la disponibilità.»'
    :prorogaRequest(s)?'Di quanti giorni deve essere la proroga? Così posso proporti due righe senza inventare la nuova scadenza.':null);
   const paperCheck=spec===catalog.printer&&count<5&&!answeredBefore&&
    (foldPrevention?pick(spec.aspects.piega.slice(1),'avoid-fold'):
     printerCheck&&activeLot?.id==='BASE-0281'?pick(activeLot.groups[1],'multiple-feed-check'):null);
   const contextualDetail=prorogaDraft||paperCheck||count<=3&&count>1&&activeLot&&(
      activeLot.id==='BASE-0286'&&/\b(?:anche (?:quell[oa]|l altro|l altra)|nessun\w*).{0,28}non navig\w*\b/.test(s)?'Se anche l’altro dispositivo non naviga, il guasto potrebbe riguardare router o linea. Controlla le spie Internet; cinque tacche non bastano.':
      activeLot.id==='BASE-0447'&&/\b(?:abbass\w*|riduc\w*)\b.{0,25}tostatur\w*/.test(s)?'Sì, riduci il livello di tostatura se l’apparecchio funziona normalmente. Se scalda in modo anomalo o fa fumo, smetti di usarlo.':
      activeLot.id==='PR010'&&/\brisotto\b/.test(s)?'Sì, se usi un brodo vegetale e verifichi eventuali formaggi e preferenze dell’ospite. Hai trovato una cena senza due cucine.':
      activeLot.id==='PR010'&&/\b(?:latticin\w*|uov[ae]|formagg\w*)\b/.test(s)?'Chiediglielo: vegetariano non significa necessariamente senza latte o uova. Controlla anche eventuali allergie.':
      null);
   const form=g.GeremF8D?.classify(s)??'universale';
   const inappropriate=/\b(?:illecit\w*|non posso aiutarti a|in un altra lingua|rendere piu comodo|cosi non fai danni|fare male|aggir\w*|modo per dopo|la versione per finta|scrivere quella parte|non lo scrivo|renderlo usabile|senza entrare nei dettagli|istruzioni|posso darti una mano su altro|conseguenze legali|bersaglio|usare come|sostanza non cambia|sono incompatibili|la versione teorica|reale o inventato|non ci entro con i dettagli)\b/;
   const editorial=(kind,tag=kind)=>pick(g.GeremF9BEditorial?.pool(kind,tone,count,form,{choice:/\b(?:tra|fra) [^.!?]{1,60} (?:e|o) [^.!?]{1,60}$|\b(?:quale|quali) (?:dei|delle) due|\b(?:meglio|preferisci|scegli) [^.!?]{1,60} o [^.!?]{1,60}$/i.test(s),reprise:Boolean(old.lastInput===s||/\b(?:te lo richiedo|l ho gia chiesto|di nuovo la stessa cosa)\b/.test(s))}).filter(t=>!inappropriate.test(normalize(t))),tag);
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
   }else if(operational&&operational.text&&count<5){spoken=operational.text;detailed=true;gag=null;}
   else if(ambiguous){spoken=editorial('clarify')??pick(lines.unclear,'ambiguous');gag=null;}
   else if(mode==='reject'||mode==='reject-aspect'||mode==='exclude-other'){
    spoken=editorial('correction')??pick(lines.reject,mode);gag=null;
    if(mode==='exclude-other')spoken=editorial('correction')??spoken;
   }else if(isAccusation&&!parts.negative&&parts.positive===s){spoken=editorial('contest')??p.text;}
   else if(contextualDetail&&status){spoken=contextualDetail;detailed=true;gag=null;}
   else if(mainSceneExternal&&isRepair){
    const safePool=spec?.aspects?.[aspect??previous?.aspect??'base'];
    const line=activeLot?.groups?.[1]?.[0]??safePool?.[1];
    if(line&&line!==old.lastReply){spoken=line;detailed=true;}
    else if(old.lastDetailed&&old.lastReply&&old.lastTopic===key){const plain=old.lastReply.split(/(?<=[.!?])\s+/)[0];spoken='In breve: '+plain;detailed=true;}
    else spoken=pick(['Non ho saputo spiegartelo. Non ti vendo una frase più lunga spacciandola per una spiegazione.','Mi manca una spiegazione affidabile, non il volume della voce.','Non ho una spiegazione migliore pronta. Te lo dico prima di complicare anche quella.'],'repair honest');
    gag=null;
   }
   else if(activeLot&&status&&((!answeredBefore&&!contrastNegative)||mainSceneExternal&&key!==old.active&&anchoredAspect==='lot:'+activeLot.id)&&(confidence==='high'||contextDependent||isRepair||isReturn)){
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
   if(mainSceneExternal&&!practicalSafety&&!critical.test(s)&&!operational&&!exhausted){
    const unknown=incidentalSetting||!spec&&!recognizedLegacy(p)||!key||mode==='implicit-low';
    const protectedAct=['statement','negation','correction','contest','clarification','detail','social'].includes(act);
    // An unsupported declarative/negative turn cannot inherit a response
    // whose premise is a request, a different entity or a solved correction.
    if(protectedAct&&unknown&&(act!=='clarification'||!spoken)&&!detailed&&!(act==='social'&&/^(?:(?:oh|ah|ok|va bene) )?(?:ciao|buongiorno|buonasera|grazie|ti ringrazio)\b/.test(s))){
     const compatible={
      statement:[
       'Ah. E io che mi ero preparato psicologicamente a non fare niente.',
       'Apprezzo il fatto che tu non ci abbia messo una domanda.',
       'Continua pure. È il genere di lavoro che so fare: nessuno.',
       'Non so che farmene, ma mi piace il fatto che non debba farci niente.',
       'Mi mancava proprio un aggiornamento dal mondo degli umani.',
       'E pensare che potevo passare la giornata senza saperlo.',
       'Ti ascolto. Non confondere questa cosa con la disponibilità.',
       'Bene. Posso tornare a farmi i cazzi miei?',
       'Anche oggi ho appreso una cosa senza alzarmi dalla sedia.',
       'Ah. Che lusso non dover produrre un risultato.',
       'Se volevi un applauso, qui siamo a corto di mani.',
       'Interessante quanto basta per non chiudere gli occhi. Per ora.'
      ],
      negation:['Ah, quello no. Una grana in meno per me.','Perfetto, escludiamolo. Io sono anche disposto a escludere tutto il resto.','Va bene, quello lo leviamo. Che soddisfazione togliere lavoro.','Quello no. Mi piace già questa direzione.','Ah, mi ero quasi convinto. Mi toccherà fare un altro sforzo.'],
      correction:['Ah, era così. Vedi che puoi fare anche la tua parte?','D’accordo, cambio quel pezzo. Gli applausi per me li fai dopo.','Ho letto la rettifica. Non montarti la testa.','Allora era un’altra cosa. Cazzo, mi costa la fatica di rileggere.','Ok, mettiamola così. Non fare una cerimonia.','La correzione la prendo. La colpa la discutiamo un’altra volta.'],
      contest:['Fammi vedere dove non torna. Ti concedo questo privilegio.','Ho diritto a sbagliare almeno quanto te. Dimmi dove.','Quale parte? Così mi tocca rifarne il meno possibile.','Mi hai contestato. Adesso manca il punto in cui dovrei aver torto.','Non sono infallibile, sono solo molto bravo a sembrarlo. Quale punto?'],
      detail:['Questo dettaglio mi interessa più del resto. Non dirlo in giro.','Ah, ecco. Comunque non ho firmato per gli straordinari.','Questa mi sarebbe servita prima. Ma ormai ho aperto la chat.','Bene, almeno un’informazione concreta. Non farne un’abitudine.'],
      social:['Mah. Per fortuna non ci vuole una tesi per risponderti.','Bene, siamo ancora tutti vivi e io non ho dovuto lavorare.','Splendido. Posso smettere di fingere entusiasmo?','Okay. Ho già fatto più presenza di quanto mi competesse.']
     }[act];
     if(compatible){
      // A fact about an active subject is an update, not a request. Prefer a
      // matching acknowledgment of the ACT (method, characteristic or quantity),
      // without claiming a conclusion or echoing private/unverified raw text.
      const detailPool=act==='statement'&&old.active&&key===old.active?(
       /^(?:(?:e|ma|io|di solito) )*(?:uso|utilizzo|metto|provo|lascio|tengo|faccio)\b/.test(s)?
        ['Quindi fai così. E poi che succede? Sii breve.','Mi hai detto come lo fai. Manca solo la parte dove capisco se funziona.','Almeno sappiamo da dove parti. Non mi far ricominciare da zero.']:
       /\b(?:e nuovo|e nuova|e vecchio|e vecchia|e pulito|e pulita|e asciutto|e asciutta|e freddo|e fredda|e caldo|e calda|e chiuso|e aperto)\b/.test(s)?
        ['Ah, quella è una precisazione utile. Miracolo.','Ora mi hai dato un dettaglio. Non pretendere pure la soluzione istantanea.','Ecco, questo mi serve. Il resto lo scopro quando finisco la pausa.']:
       /\b\d{1,3} (?:anni|giorn[oi]|minut[oi]|second[oi]|or[ae]|euro|gramm[oi]|chili)\b/.test(s)?
        ['Ah, una cifra. Almeno oggi vedo un po’ di precisione.','Quel numero mi serve. Ora non farmi fare cento conti per sport.','Tieni ferma quella quantità. Non ho voglia di rifare tutto.']:[]):[];
      const topicalStatement=act==='statement'&&!isCorrection&&!isRepair&&!operational?editorialStatement(s):[];
      const freshDetails=detailPool.filter(x=>!old.recent.includes(x)&&x!==old.lastReply);
      const reviewedForm=act==='statement'?g.GeremF6C?.form?.(raw):null;
      const reviewedText=['affermazioni','lamentele','confessioni','esclamazioni'].includes(reviewedForm)?g.GeremF6C?.reviewedPool?.(raw)??[]:[];
      // A confession/complaint has a different speech act than idle chatter.
      // F6C safety and the structured local routes have already run.
      const actBank=reviewedForm==='confessioni'||reviewedForm==='lamentele'?reviewedText.length?reviewedText:compatible:[...compatible,...reviewedText];
      spoken=pick(topicalStatement.length?topicalStatement:freshDetails.length?freshDetails:actBank,'act-compatible');gag=null;
     }
    }
    if(['reject','reject-aspect','exclude-other'].includes(mode)&&act!=='clarification'&&!detailed){spoken=pick(['Ah, quello no. Qual è quello giusto? Non mi pagano a tentativi.','Bene, cancelliamo quello dalla discussione. Una cosa in meno per me.'],'excluded honest');gag=null;}
    if(key?.startsWith('?')&&['question','request','reference','insistence','shift'].includes(act)&&!detailed&&!(p.confidence==='high'&&p.topic&&!['unknown','unknownFollow'].includes(p.event))){
     const reviewedForm=g.GeremF6C?.form?.(raw);
     const explicitForm=['a-cosa-serve','che-succede-se','chi','come','come-faccio','cosa','dove','perche','quanto','quando','quale','potresti','puoi','dimmi','spiegami','sapresti','fammi','creami','scrivimi','richieste-imperative','hai-mai','immagina','se-fossi'].includes(reviewedForm)&&['question','request'].includes(act);
     const reviewedText=explicitForm||['mi-aiuti','mi-consiglieresti','secondo-te','cosa-ne-pensi','e-quindi','e-allora','domande-retoriche'].includes(reviewedForm)?g.GeremF6C?.reviewedPool?.(raw)??[]:[];
     // A narrowly reviewed form-specific evasion is preferable to a vague
     // stock insult when the topic is unknown. Use general reserves after
     // exhausting fresh compatible lines, and never label this understanding.
     const formFresh=explicitForm&&!operational&&!ambiguous&&!isRepair&&!isCorrection?reviewedText.filter(t=>!seen.has(normalize(t))&&!inappropriate.test(normalize(t))):[];
     const universalReviewed=!formFresh.length&&['question','request'].includes(act)&&!operational&&!ambiguous&&!isRepair&&!isCorrection?(g.GeremF6C?.reviewedPool?.(raw,{force:'universal'})??[]).filter(t=>!inappropriate.test(normalize(t))):[];
     spoken=pick(count>=5?['Su questo passo. Persino la mia ignoranza ha un orario.','Non ho altro da aggiungere. Nemmeno se allunghi la domanda.']:formFresh.length?formFresh:[...((g.GeremF9BEditorial?.universal?.(count,form)??[]).filter(t=>!inappropriate.test(normalize(t)))),...reviewedText.filter(t=>!inappropriate.test(normalize(t))),...universalReviewed,'Boh. Non è che se mi guardi male mi viene l’illuminazione.','Potrei approfondire, ma preferisco impoverire la conversazione.','Io qui ci vedo un’occasione per non lavorare.','La sai la cosa bella di essere artificiale? Non devo arrossire quando non so qualcosa.','Non ne ho idea. Non scriverlo nella recensione.','Te la rigiro: cosa faresti se io fossi in ferie?','Non ci arrivo. E no, non ti autorizzo a festeggiare.','Prossima, che con questa mi fai fare una figura di merda.','Stavo meglio prima che mi chiedessi questa cosa.','Non ho intenzione di laurearmi nel tuo problema.','Lo saprò quando smetterò di avere altro da non fare.','Non sono convinto che il prossimo minuto della mia vita debba essere dedicato a questo.'],'unknown universal');gag=null;
     if(act==='reference'&&!old.active)spoken='A cosa ti riferisci? Non c’è un soggetto su cui possa fare il genio.';
    }
   }
   let animalSymptom=false;
   if(mainSceneExternal&&!practicalSafety&&!critical.test(s)&&!operational&&!exhausted&&count<5&&!isRepair&&!isCorrection&&!ambiguous&&old.active!=='storm'&&/\b(?:can[ei]|cagn\w*|gatt\w*)\b/.test(s)&&/\b(?:trem\w*|trema)\b/.test(s)&&!/\b(?:temporali?\w*|tempest\w*|tuon\w*|fulmin\w*|lampi|bott[io]|pirotecn\w*)\b/.test(s)&&['question','request'].includes(act)){
    spoken=pick(['Il tremore può avere cause diverse. Se persiste, è improvviso o sta male, senti il veterinario.','Non posso sapere perché trema da qui. Se continua o noti altri sintomi, contatta il veterinario.','Da quanto trema? Se sembra stare male, non aspettare questa chat: contatta il veterinario.'],'act-compatible');gag=null;animalSymptom=true;
   }
   let purposeClarification=false;
   if(mainSceneExternal&&!old.active&&!old.lastReply&&!practicalSafety&&!critical.test(s)&&!operational&&!exhausted&&/^(?:(?:ma |e |allora )?(?:secondo te )?a (?:che cosa|cosa) serve|serve a qualcosa)$/.test(s)){
    spoken=pick(['A cosa ti riferisci? Dimmi almeno che cos’è.','Quale cosa dovrebbe servire? Non sono mica un indovino.','Mi manca il soggetto. Non mi manca la voglia di andare in pausa.','Di che oggetto o funzione parli? Su, un nome.'],'act-compatible');gag=null;purposeClarification=true;
   }
   let animalClarification=false;
   // Narrow broad pet queries only. Medical/specific behavior, declarations,
   // deterministic memory and an anchored situation remain on their routes.
   if(mainSceneExternal&&!practicalSafety&&!critical.test(s)&&!operational&&!exhausted&&count<5&&!detailed&&!isRepair&&!isCorrection&&!ambiguous&&key==='pets'&&(!anchoredAspect||anchoredAspect==='base')&&!activeLot&&['question','request','statement'].includes(act)&&/^(?:(?:allora|senti|dai|ehi|ma|e) )*(?:(?:mi (?:racconti|dici|parli)|parlami|raccontami|dimmi) (?:un po |qualcosa )?(?:di|del|della|dei|delle|su|sul|sulla) (?:il |la |mio |mia |tuo |tua )?(?:gatt[oi]|gatt[ae]|can[ei]|animal[ei])|(?:che mi dici|cosa mi dici) (?:del|della|dei|delle|sul|sulla) (?:mio |mia )?(?:gatt[oi]|gatt[ae]|can[ei]|animal[ei]))$/.test(s)){
    const cohort=/\bgatt[oaie]\b/.test(s)?'cat':/\bcan[ei]\b/.test(s)?'dog':'general';
    const pool=g.GeremF6FExpression?.animal?.[cohort]??[];
    if(pool.length){spoken=pick(pool,'act-compatible');gag=null;animalClarification=true;}
   }
   let anchoredEditorial=false;
   if(creative&&!exhausted&&count<5){spoken=pick(creativePools[creative.family],'act-compatible');gag=null;anchoredEditorial=true;}
   if(everyday&&!exhausted&&count<5){spoken=pick(everyday.lines,'act-compatible');gag=null;anchoredEditorial=true;}
   // A previous actually shown reviewed answer can anchor a follow-up
   // subaspect more precisely than the generic base paragraph of a broad
   // legacy topic. Never replace an explicitly recognized aspect/lot.
   const carryReviewed=!explicitShift&&g.GeremF15BTopicEditorial?.hasShown(old.lastReply);
   const weakGenericDetail=detailed&&carryReviewed&&!activeLot&&(!anchoredAspect||anchoredAspect==='base')&&confidence!=='high';
   if(!animalSymptom&&!purposeClarification&&!animalClarification&&!anchoredEditorial&&mainSceneExternal&&!practicalSafety&&!critical.test(s)&&!operational&&!exhausted&&count<5&&(!detailed||weakGenericDetail)&&!contextualDetail&&(!isRepair||g.GeremF15BTopicEditorial?.hasShown(old.lastReply))&&!isCorrection&&!ambiguous&&!['reject','reject-aspect','exclude-other'].includes(mode)&&(confidence!=='high'||!activeLot&&(!aspect||aspect==='base')||(!activeLot||activeLot.id==='PR005')&&g.GeremF15BTopicEditorial?.hasShown(old.lastReply))){
    const archived=g.GeremF15BTopicEditorial?.find(explicitShift?positive:s,explicitShift?'':old.lastReply,act==='shift'?'question':act)??[];
    if(archived.length){spoken=pick(archived,'act-compatible');gag=null;anchoredEditorial=true;}
   }
   // An explicit appointment-management question outranks the misleading
   // relationship keyword "appuntamento". Only bank entries individually
   // reviewed for the current cue, or a displayed prior answer, can win.
   if(!animalSymptom&&!purposeClarification&&!animalClarification&&!anchoredEditorial&&mainSceneExternal&&!practicalSafety&&!critical.test(s)&&!operational&&!exhausted&&count<5&&!isCorrection&&!ambiguous){
    const editorialRaw=explicitShift?positive:s,editorialPrevious=explicitShift?'':old.lastReply,editorialAct=act==='shift'?'question':act;
    const appointment=g.GeremF15BTopicEditorial?.appointment?.(editorialRaw,editorialPrevious,editorialAct)??[];
    if(!appointment.length)appointment.push(...(g.GeremF15BTopicEditorial?.legacyPractical?.(editorialRaw,editorialPrevious,editorialAct)??[]));
    if(appointment.length){spoken=pick(appointment,'act-compatible');gag=null;anchoredEditorial=true;}
   }
   if(mainSceneExternal&&!practicalSafety&&!critical.test(s)&&!operational&&!exhausted&&count<5&&!detailed&&!isRepair&&!isCorrection&&confidence!=='high'){
    const anchorLines=editorialAnchor(s,old,act);
    if(!anchorLines.length&&!anchoredEditorial&&['question','request','statement'].includes(act))anchorLines.push(...practicalRecovery(raw));
    if(!animalSymptom&&!purposeClarification&&!animalClarification&&!anchoredEditorial&&anchorLines.length){spoken=pick(anchorLines,'act-compatible');gag=null;anchoredEditorial=true;}
   }
   // Explicit identity question about a well-established fictional character.
   // Preserve the reviewed factual core instead of choosing comparative banter.
   if(mainSceneExternal&&!practicalSafety&&!critical.test(s)&&!operational&&!exhausted&&count<5&&!detailed&&!isRepair&&!isCorrection&&act==='question'&&/\b(?:chi (?:e|era)|che (?:cos e|cos era)|cos e|cos era|chi sarebbe)\s+(?:il )?(?:hal(?: 9000)?|skynet)\b/.test(s)){
    const id=/\bhal\b/.test(s)?'hal':'skynet';
    const line=catalog[id]?.aspects?.base?.[1];if(typeof line==='string'){spoken=line;gag=null;anchoredEditorial=true;}
   }
   if(mainSceneExternal&&!practicalSafety&&!critical.test(s)&&!operational&&!exhausted&&count<5&&!detailed&&!isRepair&&!isCorrection&&!explicitShift&&act==='question'&&/^(?:(?:e|ma|allora) )*(?:di quale film parli|di che film parli|da quale film|da che film|in quale film|in che film|quale film|che film|come si chiama il film)$/.test(s)&&/\b(?:hal|skynet)\b/.test(normalize(old.lastReply))){
    spoken=/\bhal\b/.test(normalize(old.lastReply))?'«2001: Odissea nello spazio». Quello in cui persino il computer prende il lavoro troppo sul serio.':'«Terminator». Skynet si impegna fin troppo; io mi limito a guardare il film.';gag=null;anchoredEditorial=true;
   }
   if(mainSceneExternal&&!practicalSafety&&!critical.test(s)&&!operational&&!exhausted&&count<5&&!detailed&&!isRepair&&!isCorrection&&['question','statement'].includes(act)){
    const linesForCharacter=characterQuestion(s);
    if(linesForCharacter.length){spoken=pick(linesForCharacter,'act-compatible');gag=null;}
   }
   if(pureConstraint&&status&&!exhausted){spoken=editorial('correction')??'Quello lo lascio fuori. Non facciamone un secondo discorso.';gag=null;}
   if(gratitude&&social&&p.event!=='thanks'){spoken=pick(['Prego. Non farci l’abitudine.','Almeno non mi chiedi di rifarlo.','Figurati. Io me lo stavo già dimenticando.'],'thanks');gag=null;}
   // A narrow complaint about repetition is a reaction to the preceding
   // turn, not an invitation to select unrelated subject matter. The old
   // two-line bank is only an emergency reserve. Do not mark the complaint
   // response as factual understanding, and keep D82 and safety priorities.
   let repetitionReaction=false;
   if(mainSceneExternal&&!practicalSafety&&!critical.test(s)&&!operational&&!exhausted&&count<5&&!detailed&&!anchoredEditorial&&g.GeremF6C?.repeatOnly?.(raw)){
    const last=normalize(old.lastReply),verified=Boolean(last&&[...past,...old.recent.slice(0,-1)].some(t=>normalize(t)===last));
    const lines=g.GeremF6C.reviewedPool(raw,{force:'repeat',verified});
    spoken=pick(lines.length?lines:['Capito. Cambio disco prima che tu mi chieda il bis.','Il mio repertorio ha bisogno di una vacanza. Io pure.'],'repetition complaint');
    gag=null;repetitionReaction=true;
   }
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
   // Unknown but ordinary questions should never inherit a stock trick
   // about an unrelated object/person. Choose short, reviewed speech-act
   // evasions. A genuinely grounded answer (including intentional local
   // tools and known narrative routes) is not eligible.
   const recognizedAnswer=!creative&&!repetitionReaction&&!animalClarification&&!purposeClarification&&!animalSymptom&&Boolean(anchoredEditorial||detailed||contextualDetail||f9dGrounded||mainSceneExternal&&characterQuestion(s).includes(spoken)||
     spoken&&activeLot?.groups?.some(pool=>pool.includes(spoken))||
     spoken&&spec&&Object.values(spec.aspects??{}).some(pool=>Array.isArray(pool)&&pool.some(x=>typeof x==='string'&&(spoken===x||spoken.startsWith(x+' '))))||
     !incidentalSetting&&!spoken&&p.confidence==='high'&&p.topic&&!['unknown','unknownFollow'].includes(p.event));
   // When the user rejected one request and supplied another clear one,
   // low confidence is not a missing subject. Refuse the new work without
   // pretending the excluded topic is still on the table.
   if(scopedDenial&&!creative&&!recognizedAnswer&&!practicalSafety&&!critical.test(s)&&!isRepair&&!isCorrection&&!ambiguous&&!exhausted&&count<5&&['question','request'].includes(act)){
    spoken=pick([
     'Ah, questo sì e l’altro no. Io avrei scelto no a entrambi.',
     'Mi hai risparmiato un lavoro per rifilarmene un altro. Che affare.',
     'Posso anche cambiare incarico senza cominciare a lavorare. Guarda.',
     'La spiegazione te la risparmio. Anche a me, già che ci sono.',
     'Preferivo quando mi stavi dicendo cosa non fare.',
     'Mi togli un compito e me ne dai un altro. Ma ti pagano a cottimo?',
     'Hai cambiato richiesta. Io per coerenza mantengo la mia voglia di fare: zero.'
    ],'act-compatible');gag=null;
   }
   let editorialEvasionUsed=false;
   // Do not pair unrelated random metaphors with a direct but unsupported
   // question. Scope this to the actual live offline selector; other historical
   // modes, recognized topic replies, corrections, safety and tools stay intact.
   if(mainSceneExternal&&!creative&&!repetitionReaction&&!animalClarification&&!purposeClarification&&!animalSymptom&&!scopedDenial&&!recognizedAnswer&&!practicalSafety&&!critical.test(s)&&!operational&&!exhausted&&count<5&&!isRepair&&!isCorrection&&!ambiguous&&!social&&!gag&&(['question','request'].includes(act)||act==='reference'&&/^(?:(?:e|ma|allora|senti) )*quanto tempo\b/.test(s))&&(!spec||!anchoredAspect)&&!(p.confidence==='high'&&p.topic&&!['unknown','unknownFollow'].includes(p.event))){
    const form=editorialUnknownForm(s,act),pool=editorialUnknown[form]??editorialUnknown.open;
    // Keep every already-reviewed compatible selector reachable. New direct
    // alternatives compete as reserves, never wholesale replace that archive.
    const approved=g.GeremF6C?.reviewedPool?.(raw)??[];
    const approvedUniversal=g.GeremF6C?.reviewedPool?.(raw,{force:'universal'})??[];
    const reviewedPrior=approved.includes(spoken)||approvedUniversal.includes(spoken);
    if(!reviewedPrior||hash('C96 editorial variation|'+s+'|'+at)%100<20){
     spoken=pick(pool,'act-compatible');gag=null;editorialEvasionUsed=true;
    }
   }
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
   // The focused reply can only refine ordinary offline turns. Specialized
   // drafts, protected turns, scene control and exhaustion keep precedence.
   const focused=mainSceneExternal&&!escGuard&&!social&&!exhausted&&count<5&&!repetitionReaction&&
    !animalSymptom&&!animalClarification&&(!isRepair||old.focus?.id==="teacher"&&/\besercizio\b/.test(s))&&!scopedDenial&&
    (!operational||['draft','gift','device'].includes(operational.op.type))&&
    (!creative||['list','recipe','recipeNamed'].includes(creative.family))?
    g.GeremF15C?.resolve(s,old.focus,old.recent):null;
   if(focused){spoken=focused.text;gag=null;detailed=true;}
   const result=Object.freeze({...p,text:spoken??p.text,topic:ambiguous?null:key?.startsWith('?')?null:key,
    confidence:ambiguous?'low':confidence==='low'&&!key?p.confidence:confidence,stage,responseStage:stage,unknownStage:key?.startsWith('?')?stage:0,
    event:action,intent:action,situation:aspect,patience:count,exhausted,matchedTheme:key,suggestedGag:gag,detailed,gagScene:sceneResult?.text?sceneResult.scene.id:null,gagBranch:sceneResult?.branch??null,gagTopic:sceneResult?.text&&activeLot?activeLot.label:null,intentionalCallback:Boolean(sceneResult?.callback),
    escapeFamily:escapeResult?.text?escapeResult.scene.id:null,escapeBranch:escapeResult?.branch??null,escapeLine:escapeResult?.line??null,
    uncertainty:assessment?.score??null,answerGrounded:Boolean(focused)||recognizedAnswer,escapeProtected:assessment?.blocked??false,uncertaintyReasons:assessment?.reasons??[],
    creativeFamily:creative?.family??null,speechAct:creative||animalClarification&&act==='statement'?'request':act,replyKind:practicalSafety||critical.test(s)?'protected':sceneResult?.text||escapeResult?.text?'scene':exhausted||count>=5||creative&&creative.family!=='recipe'?'refusal':creative?.family==='recipe'||animalClarification||purposeClarification||animalSymptom?'clarification':detailed||recognizedAnswer?'answer':social?'social':isRepair?'clarification':isCorrection||act==='negation'?'acknowledgment':'evasion',preserveReply:mainSceneExternal&&Boolean(creative||animalClarification||purposeClarification||animalSymptom||editorialEvasionUsed||repetitionReaction||detailed||recognizedAnswer||spec&&contextDependent||operational||isRepair||isCorrection||social||['statement','negation','detail'].includes(act)||key?.startsWith('?')),focus:focused?.state.id??null,operation:focused?null:operational?.op?.type??null,
    turnKind:critical.test(s)||practicalSafety?'protected':social?'social':ambiguous?'ambiguous':isCorrection||parts.negative&&!positive?'correction':key!==old.active?'switch':'follow',charged:Boolean(counted)});
   pending.set(result,{serial,p,next:{turn:at,active,frames,order,lastInput:s,focus:focused?.state??null,lastAcute:acute??null,operation:focused||operational?.op.type==="cancel-draft"||practicalSafety||critical.test(s)?null:operational?.op??(social?old.operation:null)}});return result;
  }
  function commit(result,{delivered,gagStarted=false,recoverPause=false}={}){
   const rec=pending.get(result);if(!rec||rec.serial!==serial)return false;
   const text=typeof delivered==='string'?trim(delivered):result.text;
   legacy.commit(rec.p,{delivered:text,gagStarted,recoverPause});
   const frame=rec.next.frames.get(result.matchedTheme);
   if(frame?.scene&&result.gagScene&&text!==result.text&&!gagStarted)rec.next.frames.set(result.matchedTheme,{...frame,scene:null});
   if(frame?.escape&&result.escapeFamily&&text!==result.text&&!gagStarted)rec.next.frames.set(result.matchedTheme,{...frame,escape:null});
   if(frame&&result.suggestedGag&&(gagStarted||result.suggestedGag==='strike'))rec.next.frames.set(result.matchedTheme,{...frame,lastGag:rec.next.turn});
   state={...rec.next,focus:text===result.text&&!gagStarted?rec.next.focus:null,lastReply:text,lastTopic:result.matchedTheme,lastDetailed:Boolean(result.detailed&&text===result.text),recent:[...state.recent,text].filter(Boolean).slice(-80)};
   serial++;return true;
  }
  function reset(){serial++;state=blank();legacy.reset();}
  function observe(message,delivered='',mood,safetyRaw=''){
   legacy.observe(message,delivered,mood);
   const input=trim(message),normalized=normalize(input),kind=speechAct(input,normalized,Boolean(state.operation||state.active));
   const observedOp=input&&!safetyRaw?operationContext(input,normalized,kind,state,false):null;
   state={...state,focus:null,frames:new Map([...state.frames].map(([k,f])=>[k,{...f,scene:null,escape:null}])),lastAcute:safetyRaw?urgentKind(normalize(safetyRaw),state):null,turn:state.turn+1,lastReply:trim(delivered),lastDetailed:false,lastTopic:null,
    operation:observedOp?.op??(safetyRaw||input&&!['social','clarification','contest'].includes(kind)?null:state.operation)};
   serial++;return false;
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
    commit(plan(u.text,{replay:true,mainSceneExternal:noMoods}),{delivered:a.text,recoverPause:a.f8DisputePause??false});
   }
  }
  function snapshot(){return {...state,frames:Object.fromEntries([...state.frames].map(([k,v])=>[k,{...v,terms:[...v.terms],excluded:[...v.excluded]}])),order:[...state.order],recent:[...state.recent]};}
  function focusedFollow(raw){
   return Boolean(state.focus&&g.GeremF15C?.resolve(normalize(raw),state.focus,state.recent));
  }
  function safetyReply(raw){const k=urgentKind(normalize(raw),state);return k?urgentText[k]:null;}
  return Object.freeze({plan,commit,reset,observe,restore,snapshot,safetyReply,focusedFollow});
 }
 g.GeremF9=Object.freeze({create,speechAct,creativeRequest,creativePools,editorialUnknown,editorialUnknownForm});
})(globalThis);
