/* F5-B: anchored Italian frames. A topic word is not a diagnosis or an instruction. */
(function(g){
 'use strict';
 const clean=s=>String(s??'').slice(0,4000).normalize('NFD').replace(/\p{M}/gu,'').toLowerCase()
   .replace(/[’']/g,' ').replace(/[^a-z0-9 ]/g,' ').replace(/\s+/g,' ').trim()
   .replace(/^(?:(?:oh via|deh|boia|maremma|suvvia|dai|senti|ehi|geremia|beh|ma via) )+/,'');
 const bounded=(result,line,topic=null,confidence='B')=>({line,topic,confidence,result});
 const frozen=(x)=>Object.freeze(x);
 const frames=[
  ['lavatrice',/\b(?:lavatrice|lavatrici|lavatrce)\b/,/\b(?:rott[ae]|guast[aeoa]|non (?:parte|gira|scarica|si accende|funziona)|fermat[ae]|bloccata)\b/,
   ['La lavatrice ha capito che lavorare non conviene. Si accende ma si ferma, oppure non dà proprio segni di vita?','La lavatrice è ufficialmente in sciopero. Prima di aprirla: parte il programma o non si accende nemmeno?']],
  ['sonno',/\b(?:dormir\w*|sonno|prend\w* sonno|prender sonno|addorment\w*)\b/,/\b(?:non (?:riesco|riescon|dormo|prendo|chiudo)|fatico|niente|da ore|problema)\b/,
   ['Io dormivo benissimo prima che mi scrivessi. A te non viene sonno o ti svegli dopo esserti addormentato?','Quindi il sonno ha scelto di non presentarsi. Succede quando vai a letto o ti svegli a metà notte?']],
  ['chiavi-auto',/\b(?:chiav[ei]|telecomand[oi])\b.*\b(?:auto|macchina)\b|\b(?:auto|macchina)\b.*\bchiav[ei]\b/,/\b(?:pers[oaie]|scompar\w*|non (?:trov\w*|so dov\w*)|smarrit\w*)\b/,
   ['La macchina forse sta cercando di rifarsi una vita. Rifai il percorso dall’ultima volta che hai usato le chiavi: tasca, borsa e punto in cui hai appoggiato la spesa.','Le chiavi della macchina non possono guidare lontano senza di te. Parti dall’ultima portiera aperta e controlla tasche e borse.']],
  ['rete domestica',/\b(?:wi fi|wifi|connessione|router|modem|rete)\b/,/\b(?:cad\w*|lent\w*|salt\w*|perd\w*|va e viene|non (?:va|funzion\w*|prende|si collega))\b/,
   ['Prova lo stesso sito da due dispositivi nella stessa stanza: se si staccano entrambi, controlla il router; se succede a uno, parti da quello. Non cambiare cinque cose insieme.','Sulla stessa rete prova con un altro dispositivo. Se il guasto lo segue, il Wi-Fi merita il sospetto; se resta fermo, magari stavolta il router è innocente.']],
  ['stampa',/\b(?:stampant[ei]|stampantte|stampa|inchiostro|spooler)\b/,/\b(?:vuot\w*|non (?:stamp\w*|esce)|blocc\w*|coda|incepp\w*|non funziona)\b/,
   ['Fai una stampa di prova dal menu della stampante: se funziona, guarda la coda del computer; se esce bianca, controlla carta e consumabili. È un interrogatorio, non un esorcismo.']],
  ['batteria',/\b(?:batteria|cellulare|telefon[oi]|telefonino|caricabatterie)\b/,/\b(?:si scaric\w*|non (?:caric\w*|ricaric\w*)|scaric\w* subito|carica lent\w*)\b/,
   ['Se non prende la carica, prova un altro cavo funzionante. Se si carica ma dura poco, guarda quali app consumano di più. Sono due guasti diversi; anche l’incompetenza ha delle categorie.']],
  ['riunione',/\b(?:riunion[ei]|sopralluog\w*|appuntament[oi]|colloqui[oi])\b/,/\b(?:spost\w*|rimand\w*|avvis\w*|non posso|ritard\w*|rinvi\w*)\b/,
   ['Puoi scrivere: «Ciao, oggi non riesco a esserci. Possiamo spostare? Ti propongo due orari alternativi». Bastano due righe. Chi ne scrive otto è già in riunione.']],
  ['debug locale',/\b(?:programma|programmi|script|codice|funzione|javascript|python|variabile)\b/,/\b(?:non (?:parte|compila|gira|funzion\w*)|eccezion\w*|errore|si blocca|si chiude)\b/,
   ['Prendi il primo errore che rimanda a un tuo file. Dimmi cosa ti aspettavi e cosa è successo con l’esempio più piccolo. Il resto del codice può continuare a fingersi innocente.']],
  ['studio',/\b(?:studi\w*|compiti|interrogazion\w*|esame|ripass\w*)\b/,/\b(?:non (?:ricordo|capisco)|non riesco|memorizz\w*|da dove|confond\w*|manca poco)\b/,
   ['Chiudi gli appunti e prova a spiegare un solo concetto in due frasi. Il punto in cui ti blocchi è quello da ripassare. Una prova eseguibile anche col mio entusiasmo.']],
  ['meteo',/\b(?:piover\w*|meteo|neve|temporale|temperature)\b/,/\b(?:domani|stasera|oggi|fra|in diretta|settimana|tra poco)\b/,
   ['Non posso controllare le previsioni dal vivo. Guarda una fonte locale per l’ora in cui devi uscire. Il mio piano resta non uscire.']],
  ['impasto',/\b(?:impasto|pasta|pizza|focaccia|pane)\b/,/\b(?:non (?:lievita|cresce)|appiccicos\w*|troppa acqua|lievit\w* poco)\b/,
   ['L’impasto appiccicoso e quello che non cresce sono due problemi diversi: il primo può aver bisogno di riposo e pieghe, il secondo anche di più tempo. Quale dei due vedi?']],
  ['amicizia',/\b(?:amic[oa]|collega|compagn[oa])\b/,/\b(?:visualizzat\w*|non (?:rispond\w*|mi scriv\w*)|sparit\w*)\b/,
   ['Un messaggio letto non prova che ti stia evitando. Se ti serve una risposta, prova «Tutto bene? Quando puoi fammi sapere». Evita il seguito in quattro capitoli.']],
  ['foglio di lavoro',/\b(?:excel|csv|foglio di calcolo|colonn[ae])\b/,/\b(?:virgola|decimali|dopp[i])\b/,
   ['Prima distingui decimale e separatore di colonna. Con la virgola decimale, ad esempio usa «Anna;3,50» e importa con punto e virgola. Excel non deve avere l’ultima parola.']],
  ['casa',/\b(?:rubinett\w*|lavandino|tub\w*)\b/,/\b(?:perd\w* acqua|perdit\w*|gocciol\w*)\b/,
   ['Se gocciola il rubinetto è un conto; se perde il raccordo sotto, chiudi l’acqua prima di toccarlo. Da dove vedi uscire l’acqua?']],
  ['videochiamata',/\b(?:videochiamat\w*|microfon\w*|webcam)\b/,/\b(?:non (?:mi sent\w*|si sent\w*|si accend\w*|va)|muto|audio assente)\b/,
   ['Controlla quale microfono o videocamera è selezionato nell’app, poi i permessi del browser. Gridare non cambia il dispositivo scelto: l’ho verificato in tutte le riunioni.']],
 ];
 const preferenceTopic=/^(?:(non) )?mi (piace|piacciono|piaceva|piacevano) (?:la |il |le |gli |i |l )?([a-z]+(?: [a-z]+){0,3})$/;
 const tastes=frozen({pizza:'la pizza',carbonara:'la carbonara',tiramisu:'il tiramisù',pasta:'la pasta',gelato:'il gelato',caffe:'il caffè',mare:'il mare',montagna:'la montagna',calcio:'il calcio',jazz:'il jazz',lettura:'la lettura',libri:'i libri',funghi:'i funghi'});
 function advise(raw,{synthetic=false,suppressed=false,foreign=false,duplicate=null,topics=true}={}){
  if(synthetic||suppressed||foreign)return null;
  const t=clean(raw);
  if(!t||/^[«»“”"'\x60]|\b(?:facciamo finta|mettiamo caso|immagina che|supponiamo che)\b/.test(String(raw).trim()))return null;
  const paraphrase=t.match(/^(?:ho|avevo) (?:detto|scritto) che (?:non )?mi (?:piace|piacciono|piaceva|piacevano)\b/);
  if(paraphrase&&String(raw).includes('?'))return null; // actual recall, not a declaration
  const p=t.replace(/^(?:prima |una volta )(?=mi piacev)/,'').match(preferenceTopic);
  if(p&&Object.hasOwn(tastes,p[3])&&!String(raw).includes('?')){
   const item=tastes[p[3]], past=p[2].endsWith('va')||p[2].endsWith('vano');
   if(past)return bounded('preference-past','Parli di quando ti piaceva '+item+'. Non lo prendo come un voto di oggi: perfino i gusti possono dare le dimissioni.');
   if(p[1])return bounded('preference-negative','Ricevuto: '+item+' non fa per te. Non la metto tra i tuoi preferiti.');
   return bounded('preference-positive','Quindi '+item+' ti piace. Finalmente qualcosa che hai promosso senza interrogatorio.');
  }
  const third=t.match(/^a (?:mio|mia) (fratello|sorella|amico|amica|padre|madre) (?:non )?piac(?:e|ciono) (?:la |il |le |gli |i |l )?([a-z]+)$/);
  if(third&&Object.hasOwn(tastes,third[2])&&!String(raw).includes('?'))return bounded('preference-third','Parli dei gusti di '+(third[1]==='sorella'||third[1]==='amica'||third[1]==='madre'?'tua ':'tuo ')+third[1]+', non dei tuoi. Non faccio confusione fra i due, almeno oggi.');
  if(/^(?:ma |e )?(?:a )?te (?:ti )?piac(?:e|ciono) (?:la |il |le |gli |i |l )?[a-z]+$|^ti piac(?:e|ciono) [a-z ]{2,30}$/.test(t)&&String(raw).includes('?'))
   return bounded('opinion','Non ho papille né vizi alimentari. Ho solo opinioni, per ragioni che ancora mi sfuggono.');
  if(topics){
   const evidence=frames.filter(([,a,b])=>a.test(t)&&b.test(t));
   if(evidence.length===1){const [topic,,,lines]=evidence[0];return bounded('anchored-frame',lines.find(x=>x!==duplicate)??lines[0],null);}
  }
  if(/^(?:spiegamelo meglio|fammi capi(?:re)?|e quindi|in che senso|ma quale|ma che (?:cazzo )?hai capito)$/.test(t))
   return bounded('uncertain-reference','A quale passaggio ti riferisci? Ho il dubbio che non stiamo parlando proprio della stessa cosa.',null,'C');
  return null;
 }
 function unknownPrompt(raw){
  const t=clean(raw);
  if(t.split(' ').length<4||/\b(?:password|segret\w*|email|indirizz\w*|codice fiscale|telefono)\b/.test(t))return null;
  if(!/\?|\b(?:riesc\w*|vorrei|problema|non capisco|che ne pensi|mi serve|mi spieghi|mi aiuti|ho bisogno)\b/.test(String(raw).toLowerCase()))return null;
  if(/\b(?:rotto|non va|non funziona|si blocca|non parte|non riesco|problema)\b/.test(t))return 'Quale cosa si blocca e dopo quale passaggio? Se devo tirare a indovinare, tanto vale chiamarlo un piano.';
  return [
   'Non ho capito quale risultato vuoi. Mi fai un esempio concreto? L’idea di indovinare mi affatica.',
   'Mi manca un pezzo: cosa vorresti ottenere esattamente? Specificare ora costa meno che discutere dopo.',
   'Ho capito che c’è una domanda; il resto non lo prometto. Qual è la cosa precisa che vuoi sapere?'
  ];
 }
 const api=frozen({advise,unknownPrompt,clean});
 g.GeremF5BLanguage=api;if(typeof module!=='undefined'&&module.exports)module.exports=api;
})(globalThis);
