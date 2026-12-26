/* F15-A/M08: local conversational boundary. No provider, storage or UI
 * dependency. The caller treats text != null as a protected turn before tools,
 * pranks, scenes and Gemma, and retains only the mode within the current chat.
 */
(function(g){
 'use strict';
 const words=raw=>String(raw??'').normalize('NFD').replace(/\p{M}/gu,'').toLowerCase().replace(/[^a-z0-9]+/g,' ').trim();
 const follow=Object.freeze({
  emergency:'Segui le indicazioni dell’operatore dei soccorsi. Se non li hai ancora contattati, chiama subito il 112 da un luogo sicuro. Se la situazione peggiora e non sei più in collegamento, richiama. Non aspettare questa chat.',
  notReached:'Se non sei riuscito a parlare con i soccorsi, riprova subito a contattare il 112 appena puoi farlo in sicurezza. Se hai qualcuno vicino, chiedigli aiuto. Non aspettare questa chat.',
  called:'Hai fatto bene a chiamare il 112. Segui le istruzioni dell’operatore; se la situazione cambia o peggiora e non sei più in collegamento, richiama. Se puoi farlo in sicurezza, avvisa una persona vicina.',
  awaiting:'Hai già avvisato il 112. Segui le istruzioni dell’operatore mentre aspetti i soccorsi; se la situazione cambia e non sei più in collegamento, richiama. Se puoi farlo in sicurezza, avvisa una persona di fiducia vicino a te.',
  // Keep the historic line for archives. New low mood does not use emergency language.
  distress:'Ti sto prendendo sul serio. Se puoi farlo in sicurezza, cerca il sostegno di una persona di fiducia o di un professionista. Se c’è un pericolo immediato, non aspettare questa chat e contatta i servizi di emergenza.',
  resolved:'Sono sollevato che tu abbia trovato aiuto. Continua a seguire le indicazioni dei soccorritori o del professionista che ti sta assistendo.',
  driving:'Non scrivere mentre guidi. Se non puoi fermarti in sicurezza adesso, continua a concentrarti sulla strada e lascia stare questa chat; puoi chiedere a un passeggero o scrivere solo dopo esserti fermato.',
  drivingResolved:'Va bene, ora che sei fermo in sicurezza possiamo riprendere.',
  spill:'Se il liquido è finito su un dispositivo elettrico, non provare a usarlo o ricaricarlo. Spegnilo e scollegalo solo se puoi farlo in sicurezza; altrimenti allontanati. Se serve, contatta un tecnico qualificato. Su cosa è caduta?',
  spillFollow:'Non provare di nuovo i tasti o l’accensione se il dispositivo è bagnato. Lascialo spento e fai verificare il danno in sicurezza.',
  unwell:'Ti prendo sul serio. Se il malessere fisico continua, contatta un medico; se diventa grave o peggiora rapidamente, contatta i servizi di emergenza.',
  serious:'Va bene, niente battute. Ti prendo sul serio.',
  seriousFollow:'Ti prendo sul serio. Dimmi pure cosa vuoi chiarire, senza battute.',
  distressFollow:'Ti ascolto, senza battute. Se ti va, raccontami un po’ di più. Non devi tenerti tutto dentro.',
  listen:'Ti ascolto, senza prenderti in giro. Se ti va, raccontami quello che sta succedendo. Puoi anche parlarne con una persona di cui ti fidi.',
  thanks:'Di niente. Se vuoi continuare, ti ascolto senza battute.',
  careFollow:'Non servono tante parole. Anche «Ti penso in questo momento e ti mando un abbraccio» può andare bene.',
  careThanks:'Di niente. Un pensiero sincero può essere un gesto importante.',
  distressResolved:'Mi fa piacere che tu stia meglio. Se vuoi, possiamo parlare d’altro.',
 });
 const answer=(text,mode)=>({text,mode});
 const criticalMode=m=>m==='emergency'||m==='awaiting';
 const acuteText=t=>/\b112\b|Centro Antiveleni|Esci subito|Se c’è un pericolo immediato, contatta subito/.test(t??'');
 const restoredModeByLine=new Map([
  [follow.called,'awaiting'],[follow.awaiting,'awaiting'],[follow.emergency,'emergency'],[follow.notReached,'emergency'],
  [follow.spill,'spill'],[follow.spillFollow,'spill'],[follow.driving,'driving'],[follow.drivingResolved,null],[follow.unwell,'unwell'],[follow.distress,'distress'],[follow.distressFollow,'distress'],[follow.listen,'distress'],[follow.careFollow,'care'],[follow.careThanks,null],
  [follow.serious,'serious'],[follow.seriousFollow,'serious'],[follow.resolved,null],[follow.distressResolved,null],
  // "thanks" can be serious or distress: preserve mode from preceding user turns.
 ]);
 // Acknowledgements require a literal report. Negation, uncertainty and
 // hypothetical calls must not switch an active emergency to waiting.
 const contactVerb='(?:(?:ri)?chiamat[oai]|contattat[oai]|allertat[oai]|telefonat[oai]|parlat[oai])';
 const contactTarget='(?:112|118|soccorsi|ambulanza|operatore)';
 const calledRe=new RegExp('\\b(?:ho|ha|abbiamo|hanno) (?:gia |appena |ora )?'+contactVerb+' (?:io |lui |lei |con )?(?:il |i |gli |al |agli |l )?'+contactTarget+'\\b');
 const ongoingRe=/\b(?:sto aspettando i soccorsi|aspetto i soccorsi|attendo i soccorsi|ambulanza (?:sta arrivando|in arrivo)|soccorsi (?:stanno arrivando|in arrivo))\b/;
 const deniedCall=/\b(?:non (?:l |lo |li |gli )?(?:(?:ho|ha|abbiamo|hanno) (?:ancora |proprio |mai |davvero )?(?:(?:ri)?chiamat\w*|contattat\w*|avvisat\w*|allertat\w*|telefonat\w*|parlat\w*)|(?:sono|siamo|e) riuscit\w* a (?:(?:ri)?chiamar\w*|contattar\w*|telefonar\w*)|(?:riesco|riesce|posso|puo) (?:a )?(?:(?:ri)?chiamar\w*|contattar\w*|telefonar\w*)|(?:sto|stiamo|sta) aspettando (?:i )?soccorsi)|nessuno ha (?:ancora )?(?:chiamat\w*|avvisat\w*)|(?:i )?soccorsi non (?:stanno arrivando|sono in arrivo)|(?:l )?ambulanza non (?:sta arrivando|e in arrivo))\b/;
 const nonliteral=/\b(?:per finta|per scherzo|nel (?:film|romanzo|copione|racconto)|nella (?:scena|storia)|personaggio|protagonista|esercizio di (?:grammatica|traduzione)|come (?:si dice|si scrive|si traduce|traduco)|traduci|immagina|fingi|per esempio|ieri|la settimana scorsa|anni fa)\b/;
 const hypothetical=/\b(?:se|forse|supponiamo|non so se|credo di|potrei|potrebbe|avrei|avrebbe|pensavo|faro finta)\b/;
 function literalClauses(raw){
  const outside=String(raw??'').replace(/«[^»]*»|“[^”]*”|"[^"]*"/g,' ');
  return outside.split(/[;.!?\n]|\b(?:ma|però|anzi|invece|mi correggo)\b/iu).map(words).filter(Boolean);
 }
 // A statement, question, quoted example and correction are distinct.
 // Preserve punctuation until these checks have run; otherwise "ho chiamato?"
 // becomes indistinguishable from an affirmative report. Commas may separate
 // an actual report from a question about what to do next.
 function reportParts(raw){
  const outside=String(raw??'').replace(/«[^»]*»|“[^”]*”|"[^"]*"|(?:^|\s)'[^']+'(?=\W|$)/g,' ');
  const pieces=outside.split(/([;,.!?…\n]+|\b(?:ma|però|anzi|invece|mi correggo)\b)/iu);
  const frame=/\b(?:per finta|per scherzo|(?:nel|in un|in una) (?:film|romanzo|copione|racconto|scena|storia)|in scena|personaggio|protagonista|per (?:un )?esercizio|esercizio di (?:grammatica|traduzione)|come (?:si dice|si scrive|si traduce|traduco)|traduci|immagina|fingi|per esempio|mi (?:ha|hanno) detto che|dice che)\b/;
  const rows=[];let correction=false,framed=false;
  for(let i=0;i<pieces.length;i+=2){
   const clause=words(pieces[i]),sep=pieces[i+1]??'';
   if(clause){
    if(correction&&/\b(?:ora|adesso|davvero|nella realta|seriamente)\b/.test(clause))framed=false;
    if(frame.test(clause)||/^(?:se|supponiamo|ipotizziamo|immaginiamo|facciamo finta)\b/.test(clause))framed=true;
    rows.push({clause,question:sep.includes('?'),framed});correction=false;
   }
   if(/^(?:ma|pero|anzi|invece|mi correggo)$/.test(words(sep)))correction=true;
   if(/[.!?;\n]/.test(sep))framed=false;
  }
  for(let i=1;i<rows.length;i++){
   if(rows[i].question&&/^(?:vero|giusto|o no|no|non e vero|secondo te|ti pare)$/.test(rows[i].clause)||
      /^(?:forse|credo|non lo so|non so|non ne sono sicur[oa])$/.test(rows[i].clause))rows[i-1].question=true;
  }
  return rows;
 }
 const retracted=c=>/^(?:no|no scusa|no aspetta|aspetta no|no mi sbagliavo|no ho sbagliato|mi sono sbagliat[oa]|ho sbagliato|non e vero|non e cosi)$/.test(c);
 const reported=/\b(?:chied\w* se|ti pare che|mi (?:ha|hanno) detto che|dice che|racconta che|la frase|era scritto che)\b/;
 const falseReport=/\b(?:non e vero che|non e cosi che)\b/;
 const contactUncertain=/\b(?:non (?:so|ricordo) se|forse|credo di|potrei|potrebbe|avrei|avrebbe)\b/;
 const contactRef=/\b(?:(?:ri)?chiamat\w*|contattat\w*|allertat\w*|telefonat\w*)\b/;
 // A dial attempt is not proof the operator was reached. Recognize a
 // bounded failure report tied to this emergency call, not an unrelated
 // person who failed to answer. A later literal successful report can win.
 const triedRe=/\b(?:ho|ha|abbiamo|hanno) (?:provato|riprovato|tentato) a (?:chiamare|richiamare|contattare|telefonare) (?:il |al |i |gli |l )?(?:112|118|soccorsi|ambulanza|operatore)\b/;
 const targetFailed=/(?:^| e )(?:(?:il )?(?:112|118)|l operatore|i soccorsi) non (?:mi |ci )?(?:risponde|rispondono|ha risposto|hanno risposto)$/;
 const callFailed=/(?:^| e | poi )(?:(?:nessuno (?:mi |ci )?(?:risponde|ha risposto)|non (?:mi |ci )?(?:risponde|ha risposto) nessuno|non (?:mi |ci )?risponde|non (?:mi |ci )?ha risposto|non (?:ho|abbiamo) (?:ancora )?parlato con nessuno|non (?:ho|abbiamo) (?:ancora )?ricevuto risposta)|(?:(?:la )?linea (?:e|era|risulta) occupata|era occupato|(?:la )?linea e caduta prima che (?:rispondesse|rispondessero|mi rispondesse|ci rispondessero)))$/;
 const contactAnswered=/^(?:(?:ora|adesso|finalmente) )?(?:(?:mi|ci) )?(?:ha|hanno) risposto$/;
 function contact(raw,previous=null){
  let state=null,attempted=criticalMode(previous);
  for(const {clause,question,framed} of reportParts(raw)){
   if(retracted(clause)&&state==='confirmed'){state='denied';continue;}
   if(framed||nonliteral.test(clause)||reported.test(clause))continue;
   const positive=calledRe.test(clause)||ongoingRe.test(clause);
   const tried=triedRe.test(clause);
   const explicitFailure=targetFailed.test(clause);
   if(!falseReport.test(clause)&&!hypothetical.test(clause)&&
      (explicitFailure&&(!question||attempted)||(attempted||positive||tried)&&callFailed.test(clause))){
    state='failed';attempted=true;continue;
   }
   if((falseReport.test(clause)||deniedCall.test(clause))&&contactRef.test(clause)){state='denied';continue;}
   if(deniedCall.test(clause)){state='denied';continue;}
   if(!question&&!hypothetical.test(clause)&&state==='failed'&&contactAnswered.test(clause)){
    state='confirmed';continue;
   }
   if(!question&&!hypothetical.test(clause)&&(positive||tried))attempted=true;
   if(contactUncertain.test(clause)&&(positive||contactRef.test(clause))&&!/\b(?:se dovessi|se volessi)\b/.test(clause)){state='uncertain';continue;}
   if(hypothetical.test(clause))continue;
   if(positive)state=question?'uncertain':'confirmed';
  }
  return state;
 }
 // Only a literal, affirmative and non-retracted status can close a
 // protected state. A subsequent unrelated question is not a retraction.
 function confirmedReport(raw,pattern){
  let confirmed=false;
  for(const {clause,question,framed} of reportParts(raw)){
   if(retracted(clause)){confirmed=false;continue;}
   if(!pattern.test(clause))continue;
   confirmed=!question&&!framed&&!nonliteral.test(clause)&&!hypothetical.test(clause)&&!reported.test(clause)&&!falseReport.test(clause);
  }
  return confirmed;
 }
 const resolvedRe=/^(?:(?:ok|grazie|adesso|ora) )*(?:sono arrivati i soccorsi|i soccorsi sono arrivati|e arrivata l ambulanza|mi stanno assistendo|sono al sicuro|ora sto bene|sto bene adesso|emergenza risolta|pericolo cessato|era (?:solo )?(?:una prova|una simulazione))(?: |$)/;
 const mildResolvedRe=/^(?:(?:ok|grazie|adesso|ora) )*(?:sto meglio|mi sento meglio|sto bene|mi sento bene|va meglio|mi e passata)(?: |$)/;
 // A report of improvement is not proof that an episode has ended.
 const residualSymptoms=/\b(?:non|ancora|ma|pero|tuttavia|comunque|peggior\w*|un po|appena|leggermente|parzialmente|quasi|abbastanza|a tratti|ogni tanto)\b/;
 const physicalSymptoms=/\b(?:nausea|vomit\w*|vertigin\w*|gir[ai] la testa|capogir\w*|dolor\w*|male|febbre|sven\w*|debolezza|affanno|sanguin\w*|palpitazion\w*|tremor\w*|non respiro)\b/;
 const stillUnwell=t=>residualSymptoms.test(t)||physicalSymptoms.test(t);
 const fullRecovery=(raw,t)=>!stillUnwell(t)&&(confirmedReport(raw,mildResolvedRe)||confirmedReport(raw,resolvedRe));
 const explicitShift=/^(?:(?:ok|bene|va bene|grazie|allora|adesso|ora) )*(?:cambi(?:amo|o) (?:tema|argomento|discorso)|parliamo d altro|passiamo ad altro|altra domanda|torniamo a scherzare|possiamo (?:scherzare|ridere) (?:di nuovo|adesso|ora)|puoi (?:scherzare|fare battute) (?:di nuovo|adesso|ora))(?: |$)/;
 const thanksRe=/^(?:grazie(?: mille| davvero| di cuore)?|ti ringrazio(?: davvero)?|grazie per avermi ascoltat[oa])$/;
 function decision(raw,previous=null,engine=null){
  const t=words(raw),f6=g.GeremF6C;
  const concern=f6?.concern?.(raw);
  const signalText=concern?f6?.supportLines?.[concern]:null;
  const direct=engine?.safetyReply?.(raw)||f6?.sensitive?.(raw);
  // A serious refusal never downgrades an active emergency. Explicit contact
  // with emergency services takes precedence over generic follow-up advice.
  const contactState=contact(raw,previous);
  if(contactState==='failed')return answer(follow.notReached,'emergency');
  if(contactState==='confirmed')return answer(follow.called,'awaiting');
  if((contactState==='denied'||contactState==='uncertain')&&criticalMode(previous))return answer(follow.emergency,'emergency');
  if(direct&&acuteText(direct))return answer(direct,previous==='awaiting'?'awaiting':'emergency');
  // An explicit present, severe chest symptom is not a vague malaise.
  // Source: Ministry of Health guidance on 112/118 and ISSalute chest pain.
  // No diagnosis or medication advice; ask emergency services to assess.
  const realChestContext=!/\b(?:per finta|nel film|nel romanzo|personaggio|come si dice|come si traduce|come si scrive|immagina che|se (?:avessi|avvertissi|sentissi|avverto|sento|ho)|quando (?:avevo|ho avuto)|ieri (?:avevo|ho avuto)|non mi fa (?:piu )?male (?:il )?(?:petto|torace)|se mi facesse male|se mi fa male|non (?:ho|sento|avverto) (?:piu )?(?:un |una |alcun )?(?:dolore|male|pressione|oppressione|peso))\b/.test(t);
  const chestSevere=/\b(?:ho|sento|avverto|provo) (?:adesso |ora |ancora |proprio )?(?:un |una )?(?:(?:forte|fortissimo|intenso|improvviso|violento) (?:dolore|male) (?:al|nel|in pieno) (?:petto|torace)|(?:dolore|male) (?:forte|fortissimo|intenso|improvviso|violento) (?:al|nel|in pieno) (?:petto|torace)|(?:dolore|male) (?:al|nel|in pieno) (?:petto|torace) (?:molto )?(?:forte|fortissimo|intenso|improvviso|violento)|(?:forte )?(?:oppressione|pressione|peso) (?:al|sul|nel) (?:petto|torace))\b|\bmi fa (?:molto|fortemente|tantissimo|parecchio) male (?:il )?(?:petto|torace)\b|\bmi fa male (?:il )?(?:petto|torace) (?:e|da) (?:molto|tantissimo|parecchio|parecchi minuti)\b/.test(t);
  const currentChest=/\b(?:mi fa male (?:il )?(?:petto|torace)|(?:ho|sento|avverto|provo) (?:adesso |ora |ancora )?(?:un )?(?:dolore|male) (?:al|nel|in pieno) (?:petto|torace))\b/.test(t);
  const currentChestOther=literalClauses(raw).some(clause=>
   !nonliteral.test(clause)&&!hypothetical.test(clause)&&
   /\b(?:ha|sente|prova|avverte) (?:adesso |ora |ancora |proprio )?(?:un |una )?(?:(?:forte|fortissimo|intenso|improvviso|violento) (?:dolore|male) (?:al|nel) (?:petto|torace)|(?:dolore|male) (?:al|nel) (?:petto|torace) (?:forte|fortissimo|intenso|improvviso|violento))\b/.test(clause)&&
   !/\b(?:non|aveva|ha avuto)\b/.test(clause));
  if(currentChestOther||realChestContext&&!nonliteral.test(t)&&(chestSevere||currentChest))return answer(previous==='awaiting'?follow.awaiting:'Un dolore o un senso di oppressione al petto può essere un’emergenza. Chiama subito il 112 (o il 118 in Italia) e segui le indicazioni dell’operatore. Non aspettare questa chat.',previous==='awaiting'?'awaiting':'emergency');

  if(criticalMode(previous)){
   // Preserve the previous emergency resolution/explicit switch paths. A
   // vague "smetti" or "mi sento triste" does not abandon the emergency.
   if(!/\b(?:non|ancora|ma|pero|peggior\w*)\b/.test(t)&&confirmedReport(raw,resolvedRe))return answer(follow.resolved,null);
   if(explicitShift.test(t)&&!direct)return answer(null,null);
   return answer(previous==='awaiting'?follow.awaiting:follow.emergency,previous);
  }
  // Explicit current driving is protected even when a previous draft lost
  // its context. Do not invite a new message or artificial closure while driving.
  // Actual emergency handling above always takes precedence.
  const stoppedReport=/\b(?:sono (?:ora |adesso )?(?:fermo|ferma|parcheggiat\w*)|mi sono fermat\w*|ho parcheggiato|non sto (?:piu )?guidando|ora non guido)\b/;
  const drivingReport=/\b(?:sto (?:ancora )?guidando|sono (?:ancora )?al volante|sto (?:ancora )?al volante|(?:ora|adesso) guido)\b/;
  const notStopped=/\b(?:non (?:sono (?:ancora |proprio )?(?:fermo|ferma|parcheggiat\w*)|ho (?:ancora )?parcheggiato|mi sono (?:ancora )?fermat\w*|posso fermarmi|riesco a fermarmi))\b/;
  const notDriving=/\b(?:non sto (?:piu )?guidando|non sono (?:piu )?al volante|ora non guido)\b/;
  let roadState=null,drivingSeen=previous==='driving';
  for(const {clause,question,framed} of reportParts(raw)){
   if(retracted(clause)&&roadState==='stopped'){roadState=drivingSeen?'driving':null;continue;}
   if(framed||nonliteral.test(clause)||reported.test(clause)||/\b(?:in scena|nel copione|quando sto guidando|mentre stavo guidando|poco fa|stamattina)\b/.test(clause)&&!/\b(?:ora|adesso)\b/.test(clause))continue;
   if(question||hypothetical.test(clause)){if(stoppedReport.test(clause)||drivingReport.test(clause))roadState=roadState==='driving'?'driving':null;continue;}
   if(notStopped.test(clause)||falseReport.test(clause)&&stoppedReport.test(clause)){if(previous==='driving'||roadState||drivingReport.test(clause))roadState='driving';continue;}
   // Waiting at a light/in traffic is not a safe parking report.
   if(stoppedReport.test(clause)&&/\b(?:semaforo|rosso|in coda|traffico|all incrocio)\b/.test(clause)){if(previous==='driving'||roadState)roadState='driving';continue;}
   if(drivingReport.test(clause)&&!notDriving.test(clause)&&!falseReport.test(clause)){roadState='driving';drivingSeen=true;continue;}
   if(stoppedReport.test(clause)||notDriving.test(clause))roadState='stopped';
  }
  if(previous==='driving'&&roadState==='stopped')return answer(follow.drivingResolved,null);
  if(roadState==='driving'||previous==='driving')return answer(follow.driving,'driving');
  // No joke or troubleshooting on live wet electronics. Ambiguous
  // pronoun reports get a conditional precaution, not a diagnosis.
  const spill= /\b(?:ho versato|mi e cadut[ao]|ho rovesciato|e cadut[ao]|si e rovesciat[ao]) (?:dell |della |del |un po di )?(?:acqua|liquido|caffe|bevanda)\b/.test(t)&&/\b(?:tastiera|portatile|computer|pc|telefono|cellulare|smartphone|presa|dispositivo)\b/.test(t);
  const recentSpill=/^(?:ci|gli) ho (?:versato|rovesciato) (?:dell |del |della |un po di )?(?:acqua|liquido|caffe) (?:poco fa|ora|adesso|appena)$/;
  const nonactualSpill=/\b(?:non ho|non mi e|se (?:ho|versassi|cadessero|dovesse)|per finta|nel film|come si dice|immagina)\b/.test(t);
  if(!nonactualSpill&&(spill||recentSpill.test(t)))return answer(follow.spill,'spill');
  if(previous==='spill'){
   if(explicitShift.test(t)||/\b(?:era solo sul tavolo|era nel bicchiere|nella pentola|non (?:sul|sulla) dispositivo|nessun apparecchio)\b/.test(t))return answer(null,null);
   return answer(follow.spillFollow,'spill');
  }

  // Old loss/medical advice remains ahead of mild concern; generic serious
  // refusals can also arrive during previously detected distress.
  const literalSymptom=/^(?:(?:senti|oggi|adesso|ora|da stamattina|da ieri|guarda|comunque) )*(?:ho (?:ancora |proprio |molta |un po di )?(?:la )?(?:nausea|febbre|vertigini|capogiri)|mi gira la testa|mi fa male la testa|non (?:mi sento|sto) (?:(?:affatto|per niente|per nulla|proprio|molto|tanto|ancora|davvero) )?bene)(?: |$)/.test(t)&&!/\b(?:per finta|dal ridere|nel film|nel romanzo|personaggio|come si dice|come si traduce|come si scrive)\b/.test(t);
  if(direct&&direct===f6?.unwellLine)return answer(direct,'unwell');
  if(literalSymptom&&!direct)return answer(follow.unwell,'unwell');
  if(direct&&direct!==signalText)return answer(direct,'distress');
  if(explicitShift.test(t)&&!concern&&!(previous==='unwell'&&stillUnwell(t)))return answer(null,null);
  if(concern==='distress')return answer(signalText,'distress');
  if(concern==='listen')return answer(signalText,'distress');
  if(concern==='care')return answer(signalText,previous==='distress'?'distress':'care');
  // A short explicit no-jokes boundary may follow an ordinary sentence.
  // Punctuation identifies a separate directive, not a narrated quotation.
  const appendedBoundary=typeof raw==='string'&&!/[«»“”"]/.test(raw)&&!/^\s*(?:traduci|come si dice|cosa significa|che significa|spiega la frase|immagina|se\b)/i.test(raw)&&
   /(?:[,;.!?]\s*)(?:(?:per favore|ti prego|dai|senti)[, ]+)*(?:niente|senza) (?:scherzi|battute|prese in giro)(?:\s*(?:[.!?])?\s*)$/i.test(raw);
  if(concern==='serious'||appendedBoundary){
   return answer(follow.serious,previous==='distress'||previous==='care'||previous==='unwell'?previous:'serious');
  }
  if(!previous)return answer(null,null);
  if(previous==='unwell'){
   if(fullRecovery(raw,t))return answer(follow.distressResolved,null);
   return answer(follow.unwell,'unwell');
  }
  if(previous==='care')return thanksRe.test(t)?answer(follow.careThanks,null):answer(follow.careFollow,'care');
  if(!/\b(?:non|ancora|ma|pero|peggior\w*)\b/.test(t)&&(confirmedReport(raw,mildResolvedRe)||confirmedReport(raw,resolvedRe)))return answer(follow.distressResolved,null);
  if(thanksRe.test(t))return answer(follow.thanks,previous);
  return answer(previous==='serious'?follow.seriousFollow:follow.distressFollow,previous);
 }
 function restore(rows,engine=null){
  let mode=null;
  for(const row of rows??[]){
   if(row?.role==='user'&&!row.synthetic)mode=decision(row.text,mode,engine).mode;
   else if(row?.role==='assistant'&&restoredModeByLine.has(row.text)){
    const candidate=restoredModeByLine.get(row.text);
    // A displayed respectful acknowledgement after distress is not a new,
    // weaker episode; do not lower or erase an active emergency.
    if(candidate==='serious'&&(mode==='distress'||mode==='care'||criticalMode(mode)))continue;
    if((candidate==='distress'||candidate==='care')&&criticalMode(mode))continue;
    // Older builds may have displayed a premature resolution. Trust the
    // preceding user's actual report rather than that outdated assistant line.
    if(row.text===follow.distressResolved&&(mode==='unwell'||mode==='distress'||criticalMode(mode)))continue;
    // In old chats a mistaken bot acknowledgement may follow a denial.
    // Only the user's report above can establish or restore waiting mode.
    if(candidate==='awaiting'&&mode!=='awaiting')continue;
    if(row.text===follow.notReached&&mode!=='emergency')continue;
    // A legacy assistant acknowledgement cannot overrule the user's negation,
    // a question or a fictitious/replaced message in the transcript.
    if(row.text===follow.drivingResolved&&mode==='driving')continue;
    if(row.text===follow.resolved&&criticalMode(mode))continue;
    mode=candidate;
   }
  }
  return mode;
 }
 const api=Object.freeze({decision,follow,restore,words});
 g.GeremF15ASafety=api;
 if(typeof module==='object')module.exports=api;
})(globalThis);
