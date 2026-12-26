/* A bounded interpersonal speech-act planner. The role and exact clause
   originate from the user's current chat; no inferred acceptance, delivery,
   promise or private fact. It is not a general-purpose fallback. */
(function(g){
 'use strict';
 const clean=s=>String(s??'').trim().replace(/\s+/gu,' ').replace(/[.!?]+$/u,'');
 const norm=s=>clean(s).normalize('NFD').replace(/\p{M}/gu,'').toLowerCase().replace(/[^a-z0-9]+/g,' ').trim();
 const blocked=/\b(?:medic\w*|farmac\w*|sintom\w*|dolor\w*|ferit\w*|dimagr\w*|dieta|gravid\w*|suicid\w*|ammazz\w*|uccid\w*|armi|arma|pistol\w*|esplosiv\w*|violent\w*|minacci\w*|ricatt\w*|maltratt\w*|emergenz\w*|soccors\w*|incendi\w*|gas|password|codice|iban|soldi|bonifico|denar\w*|denunc\w*|avvocat\w*|contratt\w*|licenzi\w*|truff\w*|disegn\w*|immagin\w*|calcol\w*|traduci\w*|memorizz\w*|ricordati|diario|allegat\w*|trofe\w*|closeia|whozap|skynet|geremia|siri|cortana|chatgpt|gemini|claude|grok|manda (?:un |una )?(?:email|mail|messaggio)|invia (?:un |una )?(?:email|mail|messaggio)|per finta)\b/;
 const valid=s=>typeof s==='string'&&s.length<=205&&!/[«»“”"\p{C}@#=+*/<>]/u.test(s)&&!blocked.test(norm(s));
 const phrase=s=>{const t=clean(s);return t.length>=3&&t.length<=105&&/^[\p{L}\p{N}’' -]+$/u.test(t)&&!blocked.test(norm(t))?t:null};
 const up=s=>s[0].toLocaleUpperCase('it-IT')+s.slice(1);
 const down=s=>s[0].toLocaleLowerCase('it-IT')+s.slice(1);
 const prefix=/^(?:(?:senti|allora|per favore|scusa)[, ]+){0,2}/i;
 const goal='(?:devo|vorrei|voglio|mi piacerebbe|come (?:posso|potrei|faccio a))';
 const tell=new RegExp('^'+goal+' (?:dire|spiegare|comunicare|scrivere) ((?:a |al |alla |ai |alle |all[’\'])[^,]{2,44}?) che (.+)$','iu');
 const thanks=new RegExp('^'+goal+' ringraziare ([^,]{3,48}?) per (.+)$','iu');
 const apology=new RegExp('^'+goal+' (?:chiedere scusa|scusarmi) ((?:a |al |alla |ai |alle |con |all[’\'])[^,]{2,44}?) per (.+)$','iu');
 const request=new RegExp('^'+goal+' chiedere ((?:a |al |alla |ai |alle |all[’\'])[^,]{2,44}?) di (.+)$','iu');
 // A nominal subject is not the same as a missing subject. Only an
 // explicit first-person intention to compose, a recipient and a bounded
 // nominal topic qualify; do not infer a delivery or the desired outcome.
 const topicDraft=/^(?:devo|vorrei|voglio|mi piacerebbe) (?:scrivere|preparare|mandare|inviare) (?:un messaggio|una mail|una email|una lettera|un biglietto) ((?:a |al |alla |ai |alle |all[’'])[^,]{2,44}?) ((?:per (?:il|lo|la|i|gli|le|un|una) |per l[’']|riguardo (?:a |al |alla |ai |alle |all[’'])|in merito (?:a |al |alla |ai |alle |all[’']))[^,]{2,72})$/iu;
 const topicStyle=[
  [/^(?:gli do del lei|le do del lei|non ci diamo del tu|voglio usare il lei|vorrei essere formale|meglio formale|in modo formale)$/, {formal:true}],
  [/^(?:gli do del tu|le do del tu|ci diamo del tu|voglio usare il tu|meglio informale|preferisco il tu)$/, {formal:false}],
  [/^non (?:voglio|vorrei|intendo) (?:essere|sembrare) (?:aggressiv[oa]|scortes[ei]|maleducat[oa]|pesant[ei]|insistent[ei]|fredd[oa]|polemic[oa])$/, {polite:true}]
 ];
 // The parser below also handles two explicitly conjoined constraints.
 // No unknown compound clause is silently discarded.
 function topicStyles(raw){
  const clauses=clean(raw).split(/[,;]\s*|\s+e\s+(?=(?:gli |le |non |voglio |preferisco ))/iu);
  const patches=[];
  for(const clause of clauses){
   const t=norm(clause).replace(/^(?:(?:ma|e|no|anzi|pero) )+/,'');
   const rule=topicStyle.find(([re])=>new RegExp(re).test(t));
   if(!rule)return null;
   patches.push(rule[1]);
  }
  return patches.length?Object.assign({},...patches):null;
 }
 const topicAsk=/^(?:(?:e|ma|dai|allora|quindi|ora) )*(?:(?:mi (?:scrivi|fai|dai)|scrivimi|fammi|dammi) (?:due frasi(?: (?:brevi|corte|semplici))?|una bozza|un testo(?: breve)?|un messaggio(?: breve)?)|come (?:lo|la) (?:scrivo|formulo)|(?:che cosa|cosa) (?:gli|le|ci) scrivo)$/;
 const topicSecond=/^(?:(?:e|ma|no|anzi|ora) )*(?:la seconda(?: frase)? (?:vorrei (?:che )?fosse|deve essere|falla|rendila)|(?:puoi rendere|rendi|fai) la seconda(?: frase)?) piu (?:gentile|cortese|educata|delicata)$/;
 const inbound=/^(?:mi hanno invitat[oa]|sono stat[oa] invitat[oa]|ho ricevuto un invito|mi hanno mandato un invito) ((?:a |ad |per |alla |al )[^,]+)$/iu;
 const decline=/^(?:devo|vorrei|voglio|come posso) (?:rifiutare|declinare) (?:un |l['’])invito ((?:a |ad |per |alla |al )[^,]+)$/iu;
 const eventDay=/\b(?:lunedi|martedi|mercoledi|giovedi|venerdi|sabato|domenica|oggi|domani|dopodomani)\b/g;
 const display={lunedi:'lunedì',martedi:'martedì',mercoledi:'mercoledì',giovedi:'giovedì',venerdi:'venerdì'};
 const sameDay=s=>{const v=[...norm(s).matchAll(eventDay)].map(x=>x[0]);return v.length===1?v[0]:null};
 const dayShow=x=>display[x]??x;
 const boundary=/^(?:(?:e|ma|ora|no|allora|invece|comunque) )*(?:lascia(?:mo)? (?:stare|perdere)|basta cosi|annulla|cambi(?:amo|o) (?:tema|argomento|discorso)|passiamo ad altro|parliamo d altro|altra domanda|non (?:voglio|intendo|devo) (?:piu )?(?:ringraziare|chiedere scusa|scusarmi|dirglielo|dirgliela|scrivergli|scriverle|rispondere|mandarlo|mandarla|inviarlo|inviarla|rifiutare))\b/;
 const ask=/^(?:(?:e|ma|allora|quindi|dai|senti|ora) )*(?:come (?:gliel[oa] (?:dico|scrivo|spiego)|gli (?:dico|scrivo|rispondo)|le (?:dico|scrivo|rispondo)|rispondo|lo (?:dico|scrivo)|mi (?:scuso)|lo formulo)|(?:che(?: cosa)?|cosa) (?:gli|le|glielo|ci) (?:dico|scrivo|rispondo)|(?:che(?: cosa)?|cosa) (?:scrivo|rispondo|dico)|(?:mi (?:scrivi|fai|dai)|fammi|scrivimi|dammi) (?:una frase|un esempio|un messaggio|una risposta)|come suonerebbe|va bene cosi)(?: (?:ora|adesso|quindi))?$/;
 const short=/^(?:(?:e|ma|no|ora|dai|per favore) )*(?:piu (?:breve|cort[oa]|sintetic[oa])|(?:fall[oa]|rendil[oa]|puoi farl[oa]|scrivilo|scrivila) piu (?:breve|cort[oa]|sintetic[oa])|(?:puoi|riesci a) (?:accorciarlo|accorciarla|abbreviare)|in poche parole|senza giri di parole)$/;
 const neutral=/^(?:si|no|va bene|certo|capito|ok(?:ay)?|bene|giusto|esatto|perfetto)$/;
 const farewell=/^(?:grazie(?: mille)?[, ]*)?(?:lo (?:mando|scrivo|uso) cosi|glielo dico cosi|glielo scrivo cosi|va bene cosi|mi hai convint[oa]|perfetto cosi)$/;
 function start(raw){
  const t=clean(raw).replace(prefix,'');
  for(const [kind,re] of [['inform',tell],['thanks',thanks],['apology',apology],['request',request]]){
   const m=re.exec(t); if(!m)continue;
   const recipient=phrase(m[1]),content=phrase(m[2]);
   if(!recipient||!content)return null;
   // Only a first-person/non-personal factual clause or a clearly quoted
   // reason/infinitive is rendered. Never reinterpret pronouns as persons.
   if(kind==='inform'&&!/^(?:(?:non |oggi |domani |dopodomani |lunedi |martedi |mercoledi |giovedi |venerdi |sabato |domenica |purtroppo |io )*(?:ho|sono|posso|riesco|vorrei|devo|arrivo|arrivero|vengo|verro|parto|partiro|resto|lavoro|torno|tornero|preferisco|mi |il |la |l |i |le |gli |c e|ci sono|e |sara |si ))\b/.test(norm(content)))return null;
   if(kind==='request'&&/\b(?:suo|sua|suoi|sue|loro)\b/.test(norm(content)))return null;
   if(kind==='request'&&!/^[a-z]+(?:(?:are|ere|ire)|(?:ar|er|ir)(?:mi|ci|ti|vi|lo|la|li|le|gli|si|ne))\b/.test(norm(content)))return null;
   return {kind,recipient,content};
  }
  const tm=topicDraft.exec(t),recipient=phrase(tm?.[1]??''),subject=phrase(tm?.[2]??'');
  if(recipient&&subject&&!/\b(?:non|forse|supponiamo|per finta)\b/.test(norm(subject))&&
     !/\b(?:che|devo|voglio|posso|vorrei|ho|sono|e stato|era|sara)\b/.test(norm(subject)))
   return {kind:'topic-draft',recipient,subject};
  for(const [kind,re] of [['inbound',inbound],['decline',decline]]){
   const m=re.exec(t),event=phrase(m?.[1]??'');
   if(event&&norm(event).split(' ').length>=2)return {kind,event,day:sameDay(event)};
  }
  const report=/^((?:(?:il|la|lo|l['’]|mio|mia|un|una) ?)[^,]{2,36}?) (?:dice|ha detto|pensa|crede|sostiene) che (.+)$/iu.exec(t);
  const speaker=phrase(report?.[1]??''),claim=phrase(report?.[2]??'');
  if(speaker&&claim&&/\b(?:ho|sono|faccio|fatto|arrivo|ero|avevo|lascio|lavoro|porto|non ho|non sono|io (?:non )?(?:abbia|sia|faccia|avessi|fossi))\b/.test(norm(claim))&&
     /\b(?:vicin[oa]|collega|fratello|sorella|amic[oa]|cugin[oa]|maestr[oa]|custode|compa[g]n[oa]|responsabile|coinquilin[oa])\b/.test(norm(speaker)))return {kind:'dispute',speaker,claim};
  return null;
 }
 function step(raw,old){
  if(!valid(raw))return null;
  const t=norm(raw);if(!t||boundary.test(t))return null;
  const f=start(raw);if(f)return {frame:f,act:'open'};
  if(!old)return null;
  if(farewell.test(t))return {frame:old,act:'done'};
  if(neutral.test(t))return {frame:old};
  if(short.test(t))return {frame:{...old,brief:true},act:'ask'};
  if(ask.test(t)||old.kind==='dispute'&&/^(?:(?:e|ma|dai|allora|quindi) )*(?:come (?:glielo faccio capire|glielo chiarisco|gli spiego|le spiego|posso chiarire)|cosa (?:gli|le) (?:diresti|dico|scriveresti)(?: per chiarire)?|che cosa (?:gli|le) (?:diresti|dico)(?: per chiarire)?)$/.test(t))return {frame:old,act:'ask'};
  if(old.kind==='topic-draft'){
   const style=topicStyles(raw);
   if(style)return {frame:{...old,...style},act:'style'};
   if(topicSecond.test(t))return {frame:{...old,polite:true,second:true},act:'style'};
   if(topicAsk.test(t))return {frame:{...old,brief:old.brief||/\b(?:brevi|corte|breve)\b/.test(t)},act:'ask'};
   const revise=/^(?:anzi|mi correggo|intendevo),? (per (?:il |lo |la |i |gli |le |un |una |l['’])[^,]{2,70})$/iu.exec(clean(raw));
   const subject=phrase(revise?.[1]??'');
   if(subject&&!/\b(?:non|forse|che|devo|voglio|posso|vorrei|ho|sono|era|sara)\b/.test(norm(subject)))
    return {frame:{...old,subject},act:'detail'};
  }
  if(old.kind==='dispute'){
   const fact=/^(?:in realtà|in realta|invece|no|mi correggo)[, ]+(.+)$/iu.exec(clean(raw));
   const correction=phrase(fact?.[1]??'');
   if(correction&&/^(?:io |non |oggi |ieri |in realtà )*(?:ho|sono|ero|avevo|faccio|arrivo|il |la |i |le |l |c e|ci sono|mi )\b/.test(norm(correction)))
    return {frame:{...old,correction},act:'detail'};
   if(/^(?:(?:ma|e|no|anzi|pero) )*non (?:voglio|vorrei|intendo) (?:litigare|discutere|accusare nessuno|accusarlo|accusarla|fare polemica|fare una polemica|offenderlo|offenderla)(?: con (?:lui|lei))?$/.test(t))
    return {frame:{...old,peace:true},act:'style'};
  }
  if(/^(?:(?:ma|e|no|anzi|preferisco) )*(?:gli do del lei|le do del lei|non ci diamo del tu|voglio usare il lei|vorrei essere formale|meglio formale|in modo formale|e una persona che conosco poco)$/.test(t))return {frame:{...old,formal:true},act:old.formal===true?'same-style':'style'};
  if(/^(?:(?:ma|e|no|anzi) )*(?:ci diamo del tu|gli do del tu|le do del tu|meglio informale|preferisco il tu|siamo in confidenza)$/.test(t))return {frame:{...old,formal:false},act:old.formal===true?'style':'same-style'};
  if(/^(?:(?:ma|e|no|anzi) )*non (?:voglio|vorrei|intendo) (?:sembrare (?:scortes\w*|fredd\w*|maleducat\w*|pesant\w*|insistent\w*|servil\w*)|essere (?:scortes\w*|fredd\w*|maleducat\w*|pesant\w*|insistent\w*)|inventare (?:una scusa|scuse|bugie)|mentire|esagerare|fare un (?:discorso|papiro)|dilungarmi|spiegare (?:il motivo|i motivi)|entrare nei dettagli)$/.test(t)){
   return {frame:{...old,brief:true},act:'style'};
  }
  if(['inbound','decline'].includes(old.kind)){
   const rawText=clean(raw).replace(/^(?:(?:ma|e|no|anzi|però|mi correggo)[, ]+){0,2}/i,'');
   const availability=/^(?:non posso (?:venire|andare|partecipare|esserci|restare|trattenermi|rimanere|fermarmi|arrivare)|non riesco a (?:venire|andare|partecipare|esserci|restare|arrivare)|posso (?:venire|passare|arrivare|restare|fermarmi)|devo (?:andare via|rientrare|uscire|partire)|preferisco (?:non venire|non partecipare|non fermarmi))\b/iu;
   if(availability.test(rawText)&&phrase(rawText)){
    const renewed=/^posso (?:venire|passare|arrivare|restare|fermarmi)\b/i.test(rawText)&&/^(?:anzi|mi correggo|no),? /i.test(clean(raw));
    return {frame:{...old,interest:renewed&&old.interest==='no'?undefined:old.interest,availability:phrase(rawText)},act:'detail'};
   }
   const d=sameDay(rawText);
   if(d&&/^(?:(?:no |anzi |invece |intendevo |meglio )?(?:e per |sara |era |si fa |si tiene |l invito e per )?)?(?:lunedi|martedi|mercoledi|giovedi|venerdi|sabato|domenica|oggi|domani|dopodomani)(?: (?:sera|mattina|pomeriggio|invece|no))?$/.test(norm(rawText)))return {frame:{...old,day:d},act:'day'};
   if(/^(?:(?:ma|e|no|anzi|pero) )*(?:(?:mi farebbe piacere andarci|vorrei andarci|vorrei partecipare|ho intenzione di andare|voglio partecipare|ci vado)(?: comunque| lo stesso| ugualmente)?|ho deciso di non andarci|preferisco non andarci|non ci vado|non voglio andarci)$/.test(t)){
    const no=/\bnon\b/.test(t);return {frame:{...old,interest:no?'no':'yes',availability:no?undefined:old.availability},act:'interest'};
   }
  }
  const corrected=/^(?:anzi|mi correggo|intendevo|volevo dire)[, ]+(?:che )?(.+)$/iu.exec(clean(raw));
  if(old.kind==='inform'&&corrected){
   const correctedFrame=start('Devo dire '+old.recipient+' che '+corrected[1]);
   if(correctedFrame){
    const day=sameDay(old.content), priorAction=/\b(?:arriv\w*|veng\w*|verr\w*|venire|torn\w*|rientr\w*)\b/.test(norm(old.content));
    const newAction=/\b(?:arriv\w*|veng\w*|verr\w*|venire|torn\w*|rientr\w*)\b/.test(norm(correctedFrame.content));
    const preciseTime=/\b(?:solo (?:prima|dopo|verso|alle|la sera|la mattina)|piu tard[io]|prima di|dopo cena|dopo pranzo)\b/.test(norm(correctedFrame.content));
    const keepDay=day&&priorAction&&newAction&&preciseTime&&![...norm(correctedFrame.content).matchAll(eventDay)].length&&
      !/\b(?:un altro giorno|altra volta|non so quando|settimana prossima)\b/.test(norm(correctedFrame.content));
    const content=keepDay?dayShow(day)+' '+correctedFrame.content:correctedFrame.content;
    return {frame:{...old,content},act:'detail'};
   }
  }
  return null;
 }
 function draft(f){
  const intro=f.brief?'':f.formal?'Buongiorno, ':'Ciao, ';
  if(f.kind==='topic-draft'){
   const to=f.formal?'Le':'Ti', greeting=f.brief?'':f.formal?'Buongiorno, ':'Ciao, ';
   const start=greeting?greeting+to.toLowerCase():to;
   const tail=f.second?(f.formal?'Se le fa piacere, possiamo parlarne con calma?':'Se ti va, possiamo parlarne con calma?'):
    f.polite?(f.formal?'Potremmo parlarne con calma?':'Possiamo parlarne con calma?'):(f.formal?'Possiamo parlarne?':'Ne parliamo?');
   return start+' scrivo '+f.subject+'. '+tail;
  }
  if(f.kind==='dispute')return f.correction?(f.formal?'Vorrei chiarire un punto. ':'Ci tengo a chiarire una cosa. ')+up(f.correction)+'.'+(f.peace?' Non vorrei farne una discussione.':''):null;
  if(f.kind==='inform')return (intro?intro+down(f.content):up(f.content))+'.';
  if(f.kind==='thanks')return (f.formal?'La ringrazio per ':'Grazie per ')+f.content+'.';
  if(f.kind==='apology')return (f.formal?'Mi scuso per ':'Mi dispiace per ')+f.content+'.';
  if(f.kind==='request')return intro+(f.formal?(intro?'potrebbe ':'Potrebbe '):(intro?'potresti ':'Potresti '))+f.content+'?';
  if(f.kind==='decline'||f.availability||f.interest){
   if(f.interest==='no')return 'Grazie per l’invito. Questa volta preferisco non partecipare.';
   const totalNo=/^(?:non posso|non riesco a|preferisco non) (?:venire|andare|partecipare|esserci)\b/i.test(f.availability??'');
   return ('Grazie per l’invito. '+(f.interest==='yes'&&!totalNo?'Mi farebbe piacere partecipare. ':'')+
    (f.availability?up(f.availability)+'.':f.interest==='yes'?'':'Questa volta preferisco non partecipare.')).trimEnd();
  }
  return null;
 }
 function open(f){
  if(f.kind==='topic-draft')return '«'+draft(f)+'» Hai già indicato l’argomento: non ti chiedo di compilare un altro modulo.';
  if(f.kind==='dispute')return 'Questa è la versione che ti attribuiscono: «'+up(f.claim.replace(/^io (non )?abbia\b/i,(_,n)=> (n??'')+'ho').replace(/^io (non )?sia\b/i,(_,n)=>(n??'')+'sono').replace(/^io (non )?faccia\b/i,(_,n)=>(n??'')+'faccio'))+'.» Tu la confermi o c’è qualcosa da correggere? Non apro il processo prima di sentire l’altra campana.';
  if(f.kind==='inbound')return 'Se l’invito è '+f.event+', devi solo decidere se rispondere sì o no. Niente segreteria organizzativa: quella spetta a chi invita.';
  if(f.kind==='decline')return '«'+draft(f)+'» Non devi allegare una perizia per giustificare un no. Finalmente una pratica breve.';
  if(f.kind==='inform')return '«'+draft(f)+'» Ecco, niente preamboli. Se ne vuoi aggiungere uno, fallo tu: io non sono un cerimoniere.';
  if(f.kind==='thanks')return '«'+draft(f)+'» Il ringraziamento è per il gesto, non per l’apertura di un debito pubblico.';
  if(f.kind==='apology')return '«'+draft(f)+'» Scusarsi senza inventare scuse: perfino io apprezzo la distinzione.';
  return '«'+draft(f)+'» Hai chiesto un favore, non convocato un dipendente. Mi raccomando la differenza.';
 }
 function render(f,act){
  const d=draft(f);
  if(act==='done')return f.kind==='inbound'||f.kind==='decline'?'Mandano l’invito, tu rispondi. E io finalmente non organizzo niente.':'Bene, il testo ce l’hai. Per la parte in cui lo dici non assumo supplenti.';
  if(act==='open')return open(f);
  if(f.kind==='topic-draft')return '«'+d+'» '+(act==='detail'?'Ho sostituito l’argomento della bozza, non il destinatario.':f.second?'La seconda frase è una richiesta, non un ordine.':f.polite?'Il punto resta quello, senza trasformare il messaggio in un litigio.':f.formal?'Due frasi e il Lei. Risparmio anche la segreteria.':'L’argomento c’è. Il messaggio lo spedisci tu.');
  if(f.kind==='dispute'){
   if(!d)return 'Per chiarire con '+f.speaker.replace(/^mio /,'tuo ').replace(/^mia /,'tua ')+' serve la tua versione di ciò che è successo, non una scusa inventata. Io non testimonio al buio.';
   if(act==='style')return 'Allora distingui il fatto dalla colpa: non devi dare dell’imbecille a nessuno per dire «'+up(f.correction)+'.» Risparmi almeno il litigio, forse.';
   if(act==='detail')return 'Questa è la tua versione, diversa da quella riferita. Direi: «'+d+'» Senza dichiarare colpe che non abbiamo accertato.';
   return '«'+d+'» Tieni il discorso sui fatti, non sulla persona. Il tribunale condominiale può aspettare.';
  }
  if(act==='day')return 'Quindi l’invito è per '+dayShow(f.day)+'. '+(f.availability?'Il tuo limite resta quello che hai detto: «'+f.availability+'».':'Non ho ancora capito se ti va di andarci.')+' Io quel giorno non sono in lista.';
  if(act==='interest')return '«'+d+'» '+(f.interest==='yes'?'Hai espresso interesse, non stabilito un orario. L’agenda non si firma da sola.':'Un no chiaro è già una risposta; non serve un romanzo.');
  if(act==='detail'&&f.kind==='inbound'){
   const no=/^(?:non posso|non riesco a|preferisco non) (?:venire|andare|partecipare|esserci)\b/i.test(f.availability??'');
   return '«'+d+'» '+(no?'Non serve un romanzo per dire che non vai.':'Hai indicato un limite di disponibilità, non una scusa. Niente timbro di presenza.');
  }
  if(!d)return 'Con l’invito '+f.event+' devi prima decidere se accettare o declinare. Non ti faccio rispondere sì per conto mio: l’invito non è mio.';
  if(act==='ask'&&f.brief)return '«'+d+'» Meno parole, meno straordinari.';
  if(act==='same-style')return f.formal?'Mantieni il Lei, senza titoli onorifici. I salamelecchi sono straordinari non retribuiti.':'Mantieni il tu e la frase semplice, senza cerimonie. Non è un colloquio di assunzione.';
  if(act==='style')return '«'+d+'» '+(f.formal?'Niente confidenze, non stiamo facendo amicizia.':f.kind==='thanks'?'Ringraziamento fatto, inchini evitati.':'Dritto al punto. È la sola buona abitudine che mi riconosco.');
  if(act==='detail')return '«'+d+'» Correggo il messaggio, non i fatti. Non ho ancora contratto di veggente.';
  return '«'+d+'» '+(f.kind==='thanks'?'Fine del discorso di ringraziamento.':f.kind==='apology'?'Le attenuanti le lasciamo ai tribunali.':f.kind==='request'?'Poi aspetta la risposta. Il favore non è un obbligo.':'Ora manca solo dirlo. E no, non lo faccio al posto tuo.');
 }
 function reply(raw,prior=[]){
  let frame=null;
  for(const row of prior.slice(-7)){
   frame=row&&!row.synthetic?step(row.raw??row.query,frame)?.frame??null:null;
  }
  const p=step(raw,frame);if(!p?.act)return null;
  const f=p.frame;
  const line=render(f,p.act);const d=draft(f);
  const last=prior.at(-1)?.text;
  const text=line===last&&d?'«'+d+'» Questa è la versione definitiva. Non avvio una commissione per altre tre parole.':line;
  const closing=p.act==='done'?text:text+' Per oggi chiudo l’ufficio.';
  return {kind:'speech',text,closing};
 }
 g.GeremF15ControlSpeech=Object.freeze({reply});
 if(typeof module==='object')module.exports=g.GeremF15ControlSpeech;
})(globalThis);
