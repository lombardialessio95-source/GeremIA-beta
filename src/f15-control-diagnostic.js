/* Local troubleshooting: a bounded symptom frame, reconstructed from actual
   adjacent turns, not from assumptions or the assistant's own suggestions.
   No device control, repair execution, or permanent memory. */
(function(g){
 'use strict';
 const norm=s=>String(s??'').normalize('NFD').replace(/\p{M}/gu,'').toLowerCase().replace(/[^a-z0-9]+/g,' ').trim();
 const domains={
  audio:/\b(?:cuffie|cuffiette|auricolari|cuffia|auricolare)\b/,
  pointer:/\b(?:mouse|trackpad|touchpad)\b/,
  lock:/\b(?:lucchetto|serratura)\b/,
 };
 const bad=/\b(?:traduci\w*|citazione|per finta|nel romanzo|nel film|come si dice|cambia(?:mo)? (?:tema|argomento)|lascia(?:mo)? (?:perdere|stare)|annulla|basta cosi|non parlo di|non sto parlando|non e un problema|non ha problemi|non voglio consigli)\b/;
 const risky=/\b(?:scassin\w*|bypass\w*|forzare (?:una |la )?(?:serratura|porta)|senza (?:la )?chiave|non e mi[oa]|altrui|rubat\w*|entrar\w* di nascosto|aprir\w* di nascosto)\b/;
 const symptom={
  audio:t=>/\b(?:perd\w* (?:(?:l|il) )?(?:audio|suono)|non (?:si )?sent\w*|smette di (?:suonare|funzionare)|audio (?:sparisce|va e viene|salta|intermittente)|(?:suona|funziona|sento) solo da (?:un lato|destra|sinistra)|(?:a|da) (?:destra|sinistra) (?:non|muto)|frusci\w*|gracchi\w*|si interromp\w*|fa contatto)\b/.test(t),
  pointer:t=>/\b(?:puntatore|cursore)\b.*\b(?:salt\w*|bloc\w*|ferm\w*|scatt\w*|inchiod\w*)\b|\b(?:si blocca|non risponde|non si muove|va a scatti|si scollega|non funziona|non prende i clic|perde colpi)\b/.test(t),
  lock:t=>/\b(?:sbloccar\w*|blocc\w*|incastr\w*|non (?:si )?apre|non (?:si )?chiude|(?:quasi )?non gira|fatica a girare|difficile da aprire|duro da girare|si impunta|fa fatica)\b/.test(t),
 };
 const sourceCompared=/\b(?:anche|pure|identico|uguale|stesso problema|non cambia)\b.*\b(?:altr[oa]|divers[oa]|second[oa]) (?:telefono|computer|pc|dispositivo|lettore|presa|uscita)\b/;
 const charged=/\b(?:appena (?:ricaricat[oa]|caricat[oa]|cambiat[oa])|caric[ao] (?:al massimo|completamente)|(?:batteria|pila) (?:e )?(?:nuova|carica|piena)|(?:100|cento) (?:per cento|percento))\b/;
 const conditional=/\b(?:quando|se|solo|soprattutto|capita|succede|peggio|meglio|di piu|di meno|appoggiat\w*|cambi\w*)\b/;
 const variable={
  audio:t=>/\b(?:cavo|filo|spin[ao]|jack|connettore)\b/.test(t)&&/\b(?:muov\w*|toc\w*|pieg\w*|vicino|all altezza|spost\w*|posizione|inclin\w*|ruot\w*)\b/.test(t)?'lead':
    /\b(?:stesso|altr[oa]|divers[oa]|second[oa]) (?:telefono|computer|pc|dispositivo|lettore|presa|uscita)\b/.test(t)?'source':null,
  pointer:t=>/\b(?:tavolo|tavolino|tappetino|superficie|vetro|lucid\w*|scrivania)\b/.test(t)&&(conditional.test(t)||/^(?:sul|sulla|su|sui|sulle) /.test(t))?'surface':
    /\b(?:batteri\w*|pila|pile|ricaric\w*|carica|wireless|bluetooth|senza fili|ricevitore)\b/.test(t)?'power':
    /\b(?:porta usb|cavo|connettore|altro pc|altro computer)\b/.test(t)?'connection':null,
  lock:t=>/\bchiave\b/.test(t)&&/\b(?:entra|gir\w*|impunt\w*|pieg\w*|consum\w*|rovina\w*|danneggi\w*)\b/.test(t)?'key':null,
 };
 const ask=/^(?:(?:e|ma|allora|poi|quindi|in pratica) )*(?:che (?:prova|controllo|test) (?:faccio|posso fare)|come (?:faccio(?: a capir\w*)?|lo capisco|la capisco|lo verifico|la verifico|verifico|controllo|procedo|capisco|posso provare|distinguo)|da dove (?:comincio|parto|inizio)|cosa (?:faccio|posso fare|controllo|provo)|qual(?:e|i) (?:prova|controllo|test) (?:faccio|consigli|mi consigli|posso fare))(?: (?:adesso|ora|prima|per prima|per primo|per capirlo|per capirla|senza (?:comprare|spendere|forzare|smontare) (?:altro|nulla|niente)))?$/;
 const constraint=t=>/\b(?:senza (?:compra\w*|spende\w*|smonta\w*|forza\w*|aprir\w*)|non (?:voglio|vorrei|posso|intendo|desidero) (?:compra\w*|spende\w*|smonta\w*|forza\w*|aprir\w*)|non ho (?:un |una |delle |delle altre |altr[oaie] )?(?:ricambi|alternative|altr[oaie] cuffie|un altro dispositivo|tappetino|pezzi|chiavi di scorta|attrezzi|soldi))\b/.test(t);
 const resolved=/\b(?:ora funziona|ha ripreso a funzionare|non lo fa piu|risolto|non (?:perde|salta|si blocca) piu)\b/;
 const neg=t=>/\b(?:non (?:e|era|penso (?:che )?sia) (?:il |la |un |una )?(?:cavo|filo|spina|batteria|superficie|chiave)|non succede (?:piu|quando)|ora funziona|ha ripreso a funzionare|non lo fa piu|risolto|non (?:perde|salta|si blocca) piu)\b/.test(t);
 const same=/^(?:(?:e|ma|pero|anzi|no|invece) )*(?:lo fa|la fa|(?:mi |ti |gli |le )?succede|(?:mi |ti |gli |le )?capita|si blocca|si sente|si interrompe|non cambia|non succede|sembra|quando|solo quando|anche quando|con|su|sul|sulla|sui|sulle|ho provato|ho gia provato|ho controllato|ho notato|mi sembra|la chiave|il cavo|il puntatore|il cursore|vorrei capire|voglio capire|mi interessa capire|penso che|puo essere)\b/;
 const thin=/^(?:si|no|ok|va bene|certo|capito|perfetto|bene|esatto|grazie(?: mille)?)$/;
 function output(f,act){
  const v=f.variable;
  if(f.id==='audio'){
   if(act==='correction')return 'Va bene, il cavo non è più un indiziato certo. Capisci se il difetto riguarda un solo lato e se cambia passando a un’altra sorgente che hai già.';
   if(act==='open'&&!v)return f.side?'Il lato '+f.side+' perde il suono. Succede sempre o soltanto quando sposti le cuffie? Prima gli indizi, poi il funerale delle cuffie.':'Da un lato o da entrambi? E il suono sparisce sempre o solo quando sposti le cuffie? Prima gli indizi, poi il funerale delle cuffie.';
   if(act==='detail'&&v==='lead')return 'Se il suono cambia muovendo il cavo, il contatto è sospetto, non ancora condannato. Controlla se ricompare quando tutto resta fermo.';
   if(act==='detail'&&v==='source'&&f.sourceCompared)return 'Se succede anche con una sorgente diversa, le cuffie diventano più sospette. Non ripeterei la stessa prova: concentrati sul singolo lato o sul collegamento.';
   if(act==='detail'&&v==='source')return 'Se cambia con la sorgente, controllerei prima quella. Se il difetto resta identico, diventano più sospette le cuffie. Sentenza rinviata.';
   if(act==='limit'&&f.sourceCompared)return 'Niente acquisti: hai già provato a cambiare sorgente. Controlla se perde sempre lo stesso lato, senza smontare nulla. Il reparto spese resta chiuso.';
   if(act==='limit')return v==='lead'?'Non comprarne altre. A volume basso ascolta prima col cavo fermo e verifica se il difetto si ripete senza piegarlo o tirarlo.':'Usa soltanto ciò che hai: stesso brano, stesso volume, una condizione alla volta. Se hai un’altra sorgente compatibile, confrontala.';
   if(f.sourceCompared)return 'Ascolta un brano noto a volume basso e controlla se il canale difettoso è sempre lo stesso. Se sì, anche con sorgenti diverse, è un indizio sulle cuffie, non una sentenza.';
   return v==='lead'?'Tieni ferma la sorgente e ascolta a volume basso. Controlla se il canale intermittente torna col cavo a riposo; se cambia già in uso normale, non insistere.':'Prova lo stesso brano a volume basso su un’altra sorgente compatibile, se disponibile. Se il difetto resta con le cuffie, è un indizio; non una diagnosi.';
  }
  if(f.id==='pointer'){
   if(act==='correction')return 'Escludiamo quell’ipotesi per ora. Dimmi se il puntatore si ferma proprio oppure continua a muoversi ma a scatti.';
   if(act==='open'&&!v)return 'Il puntatore si ferma del tutto, va a scatti o sono i clic a mancare? Sono difetti diversi. Il mouse non ha ancora presentato le dimissioni ufficiali.';
   if(act==='detail'&&v==='surface')return 'Se cambia con la superficie, il sensore è un sospetto ragionevole. Prova lo stesso movimento su una zona opaca e pulita.';
   if(act==='detail'&&v==='power'&&f.charged)return 'Se la carica è recente, non darei subito la colpa alla batteria scarica. Verifica se il mouse risulta ancora connesso quando non risponde.';
   if(act==='detail'&&v==='power')return 'Alimentazione o collegamento possono interrompere il puntatore. Guarda se resta connesso durante il blocco, prima di dare la colpa al sensore.';
   if(act==='detail'&&v==='connection')return 'Se il problema coincide col collegamento, verifica se il dispositivo risulta ancora connesso. Non sappiamo ancora se sia il mouse o il computer.';
   if(act==='limit'&&f.charged)return 'Non sostituirlo ancora: la carica è già verificata. Guarda se perde il collegamento durante il blocco, senza cambiare altre impostazioni.';
   if(act==='limit')return v==='surface'?'Non serve un tappetino nuovo: prova su un piano asciutto, opaco e pulito che hai già.':'Niente ricambi per ora. Verifica le indicazioni di connessione e, se presente, il livello di carica.';
   if(v==='surface')return 'Fai due movimenti uguali su due superfici, senza cambiare impostazioni. Se gli scatti compaiono solo su una, hai isolato un indizio utile.';
   if(v==='power'&&f.charged)return 'Quando si blocca, guarda se il dispositivo risulta ancora collegato. Se resta collegato, prova un movimento controllato su un piano opaco: separi connessione e sensore.';
   if(v==='power')return 'Osserva se il blocco coincide con una disconnessione o un’indicazione di carica bassa. Se no, verifica la risposta su una superficie opaca.';
   return 'Ripeti lo stesso movimento e osserva se perde la connessione oppure solo il movimento. Cambia una sola condizione alla volta, mica tutto l’inventario.';
  }
  if(act==='correction')return 'Se non è la chiave, non indovino il guasto del meccanismo. Non forzare nulla e fallo controllare da chi ne è responsabile.';
  if(act==='open'&&!v)return 'La chiave entra normalmente o la difficoltà è già lì? Non forzarla. Il reparto chiavi spezzate ha chiuso.';
  if(act==='detail'&&v==='key')return 'Se entra ma fatica a girare, non aumentare la forza. Potrebbe essere la chiave o il meccanismo: una descrizione non basta per distinguerli.';
  if(act==='limit')return 'Fai bene a fermarti. Guarda soltanto se la tua chiave presenta pieghe o danni evidenti; se oppone resistenza, lascia il controllo a un professionista.';
  return 'Controlla a vista la chiave, senza forzarla e senza smontare nulla. Se è integra ma il problema persiste, chiedi una verifica al proprietario o a un fabbro. Meglio della chiave spezzata.';
 }
 function step(raw,prior){
  if(typeof raw!=='string'||raw.length>260||/[«»“”"]/.test(raw))return null;
  const t=norm(raw);if(!t||bad.test(t)||risky.test(t))return null;
  if(prior&&thin.test(t))return {frame:prior};
  const hits=Object.keys(domains).filter(d=>domains[d].test(t));
  if(hits.length>1)return null;
  const hit=hits[0];
  const fresh=hit&&hit!==prior?.id;
  if(fresh&&!symptom[hit](t))return null;
  if(!prior&&!fresh)return null;
  const f=fresh?{id:hit}: {...prior};
  const v=variable[f.id](t);
  let act;
  if(fresh)act='open';
  else if(resolved.test(t))return {frame:null,text:'Allora per ora il difetto è sparito. Non è detto che sia risolto definitivamente, ma non farei altre prove inutili. Finalmente una pausa.'};
  else if(neg(t)){act='correction';delete f.variable;}
  else if(constraint(t))act='limit';
  else if(ask.test(t))act='test';
  else if((hit||same.test(t))&&(v||symptom[f.id](t)))act='detail';
  else return null;
  if(v&&act!=='correction')f.variable=v;
  if(act==='limit')f.constrained=true;
  if(f.id==='audio'&&sourceCompared.test(t))f.sourceCompared=true;
  if(f.id==='pointer'&&charged.test(t))f.charged=true;
  if(f.id==='audio'){
   const side=t.match(/\b(?:a|da|lato) (sinistra|destra)\b/);
   if(side)f.side=side[1]==='sinistra'?'sinistro':'destro';
  }
  const text=output(f,act==='open'&&v?'detail':act);
  return {frame:f,text};
 }
 function reply(raw,prior=[]){
  let frame=null;
  for(const row of prior.slice(-8)){
   if(!row||row.synthetic){frame=null;continue;}
   frame=step(row.raw??row.query,frame)?.frame??null;
  }
  const plan=step(raw,frame);
  if(!plan?.text)return null;
  if(prior.slice(-5).some(row=>row?.text===plan.text)&&plan.frame){
   const f=plan.frame;
   const alternative=f.id==='pointer'&&f.variable==='surface'?'Se il puntatore cambia comportamento solo sul piano lucido, hai un indizio sulla superficie. Usane una opaca e verifica se gli scatti spariscono: almeno il mouse non deve cambiare casa.':output(f,'test');
   if(alternative!==plan.text&&!prior.slice(-5).some(row=>row?.text===alternative))return {kind:'diagnostic',text:alternative};
   return null;
  }
  return {kind:'diagnostic',text:plan.text};
 }
 g.GeremF15ControlDiagnostic=Object.freeze({reply});
 if(typeof module==='object')module.exports=g.GeremF15ControlDiagnostic;
})(globalThis);
