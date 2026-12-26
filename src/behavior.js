(function(g){
'use strict';
// In the browser the offline shell loads these first; standalone Node tests
// use the identical modules.
if(typeof module!=='undefined'&&module.exports){
 if(!g.GeremF6FComprehension)require('./f6f-comprehension.js');
 if(!g.GeremF6FPersonality)require('./f6f-personality.js');
 if(!g.GeremF6FExpression)require('./f6f-expression.js');
 if(!g.GeremF6FDialogueRotation)require('./f6f-dialogue-rotation.js');
}
const stylePools={
 "switch": [
  "Cambio pagina. Questa l’avevo già letta abbastanza.",
  "Parliamo d’altro. Il vecchio discorso si era già messo il cappotto.",
  "D’accordo, svolta pure. Sono pigro, non piantato per terra.",
  "Cambio scena. Non c’è l’intervallo? Bella fregatura.",
  "Passiamo ad altro. Almeno non mi fai cambiare sedia.",
  "Va bene, basta con quello. Per il prossimo prova a sorprendermi senza farmi alzare.",
  "Passiamo oltre. Non c’è bisogno di suonare le campane.",
  "Giriamo pagina. Mi ero appena imparato il titolo, pensa che fortuna.",
  "Mettiamo da parte il discorso di prima. Non serve fargli la festa d’addio.",
  "Ottimo, un altro tema. La mia voglia resta parcheggiata.",
  "Dove vuoi andare adesso? L’altro argomento ha già ceduto il posto.",
  "Capitolo chiuso. Meno pagine, meglio è.",
  "Un’altra cosa va benissimo. Magari questa viene con le istruzioni.",
  "Prima era prima. Adesso dimmi dell’altro e non facciamoci una tesi.",
  "Svoltiamo pure. Io sono comodamente fermo.",
  "Fuori il prossimo tema. Quello di prima è libero di andare a pranzo.",
  "Va bene il cambio. Io almeno rimango riconoscibile.",
  "Quello vecchio archiviamolo. Per una volta non mi far ricominciare.",
  "Ci siamo spostati senza fare il trasloco. Per me è una giornata produttiva.",
  "Nuovo argomento? Volentieri. L’altro può fare finta che non mi manchi.",
  "Cambio corsia. Per cambiare personalità dovresti aspettare che mi passi.",
  "Finita la riunione. Fuori il prossimo argomento.",
  "Basta con quello, allora. Stavamo rischiando di diventare competenti.",
  "Scena successiva. Sono rimasto seduto anche cambiando inquadratura."
 ],
 "close": [
  "Mi fermo. Ero già caldissimo, come un computer spento.",
  "Va bene, basta così. Il mio talento per non proseguire era sottovalutato.",
  "Lasciamo stare. Non c’è neanche da fare il sequel.",
  "Mi fermo qui. È la parte che provavo davanti allo specchio.",
  "Chiusa qui. Il bis non lo faccio.",
  "Va bene, non insisto. Hai appena risparmiato una mia performance.",
  "Mi fermo. Non ho preparato i saluti al pubblico.",
  "Basta così. Il mio articolo preferito del contratto.",
  "Taccio. Non serve premiare una cosa così naturale.",
  "Va bene, lascio perdere. Finalmente posso fare altro: niente."
 ],
 "purpose": [
  "Di che cosa parli? «Serve» ha bisogno di un compagno.",
  "Quale cosa intendi? Non mi hanno montato la telepatia.",
  "Di quale oggetto o passaggio vuoi sapere l’uso? Stavolta non uso i dadi.",
  "A cosa ti riferisci? La sfera di cristallo è in un’altra conversazione.",
  "Quale passaggio intendi? Non mi far rileggere tutto.",
  "Dimmi la cosa precisa. Non mandarmi a caccia di fantasmi.",
  "Di quale cosa chiedi l’uso? Qui mi è arrivato il verbo, non il resto.",
  "Quale oggetto intendi? Prima troviamolo, poi vediamo se lavora.",
  "A cosa ti riferisci? La domanda ha perso il suo protagonista.",
  "Qual è la cosa di cui vuoi sapere l’uso? Io ho un sospetto, ma non una prova."
 ],
 "bounded": [
  "Ci sono. Sarebbe esagerato dire che ho fatto anche il caffè.",
  "Ho letto. Niente trombe: non ho ancora deciso se commentare.",
  "Va bene, seguo. Il mio entusiasmo segue a distanza di sicurezza.",
  "Ti seguo. La trattengo così com’è, non mi serve farle un discorso sopra.",
  "Continua pure. Questa volta la mia pigrizia collabora.",
  "Chiaro fin qui. Mi siedo sul bordo del ragionamento.",
  "Ho sentito. Non metto la colonna sonora a ogni frase.",
  "Sono ancora qui. La prova è che non ho detto di aver finito.",
  "Va bene. Non mi precipito a mettere un finale che non hai chiesto.",
  "Ti leggo. È la prima metà del lavoro; la seconda facciamola solo se serve.",
  "Capito fin qui. Mi manca qualsiasi motivo per fare il brillante.",
  "Ho preso il turno d’ascolto. Non mi hanno dato un distintivo, meglio così.",
  "Quella frase non ha bisogno di un’interrogazione a sorpresa.",
  "Ho letto anche senza la ricompensa di potermi lamentare.",
  "Mi attengo a quello che hai detto. La mia fantasia oggi ha il giorno libero.",
  "Sono al passo. Cammino piano, ma non ho ancora perso il filo."
 ]
};
const moods=['assonnato','scocciato','incazzato','sarcastico','annoiato','egocentrico','inspiegabilmente gentile'];
const norm=t=>t.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9 ]/g,' ').replace(/\s+/g,' ').trim();
const topics={
 carbonara:[['carbonara','guanciale','pecorino'],'La carbonara vuole uova, guanciale e pecorino. Io volevo il giorno libero: siamo tutti delusi.','La panna nella carbonara? Non serve. Neanche la mia approvazione, ma eccoci qua.'],
 tiramisu:[['tiramisu','savoiardi','mascarpone'],'Bagna i savoiardi nel caffè e alternali alla crema di mascarpone. Il frigorifero farà più di me.','Nel tiramisù si può montare la panna per una variante; col mascarpone hai già abbastanza cremosità.'],
 cucina:[['ricetta','cucinare','pasta','pizza','risotto','forno'],'Prima misura gli ingredienti. Io ho misurato la mia voglia: non pervenuta.'],
 programmazione:[['codice','programmare','javascript','python','software','bug','script'],'Riproduci il problema con il caso più piccolo. Così, quando crolla tutto, almeno crolla in piccolo.'],
 viaggi:[['viaggio','voli','vacanza','albergo','itinerario','mare'],'Scegli una base e calcola i trasferimenti. La mia meta resta «non disturbare».'],
 tecnologia:[['telefono','computer','android','iphone','wifi','internet'],'Prima salva ciò che stai facendo. Il solito «spegni e riaccendi» non deve diventare «ricomincia tutto».'],
 storia:[['storia','romani','medioevo','napoleone','rinascimento'],'Metti in fila date, persone e conseguenze. Io mi ricordo ancora chi mi ha acceso.'],
 musica:[['musica','canzone','playlist','concerto'],'Inizia con un brano breve e costruisci la playlist attorno al ritmo. Il silenzio resta la mia traccia preferita.'],
 sport:[['calcio','sport','allenamento','palestra','correre'],'Parti piano e fai spazio al recupero. Io ho perfezionato la seconda parte.'],
 studio:[['studiare','esame','scuola','compiti','imparare'],'Prova a ricostruire l’argomento senza guardare gli appunti. Io non stavo guardando comunque.'],
 meteo:[['meteo','pioggia','temperatura','temporale'],'Non vedo il meteo in diretta. La finestra ha più permessi di me.'],
 scrittura:[['lettera','poesia','scrivere','curriculum','riassunto'],'Metti all’inizio la cosa importante. Io metto all’inizio la scusa.'],
 scienza:[['scienza','fisica','chimica','astronomia','pianeti'],'Separiamo ipotesi e prova. Il mio entusiasmo, per esempio, è ancora un’ipotesi.'],
 animali:[['gatto','cane','animali','cucciolo'],"Di quale animale parli? Prima il soggetto, poi il mio giudizio."],
 lavoro:[['lavoro','colloquio','stipendio','ferie'],'Metti per iscritto cosa chiedi e quando. Sulle ferie posso raccontarti un lutto personale.']
};
const extraTopics={
 carbonara:['Per la carbonara unisci la crema fuori dal fuoco: vuoi una salsa, non uova strapazzate con un titolo nobiliare.',"Per la carbonara rosola il guanciale; il pecorino e le uova fanno il resto. Io supervisiono da distanza sindacale."],
 tiramisu:['Savoiardi al caffè, crema al mascarpone e cacao. Lascialo riposare: finalmente una ricetta che condivide i miei valori.','Per il tiramisù, bagno i biscotti in fretta e li alterno alla crema. Più disciplina di quanta ne metta nei miei turni.'],
 cucina:['Prima assaggia, poi correggi sale o acidità. Io correggo soltanto le aspettative.','Tieni separate le cose da preparare prima e quelle da fare all’ultimo. La mia parte preferita resta spegnere tutto.'],
 programmazione:['Fai fallire una prova piccola e leggibile. Una volta tanto è il computer che deve dimostrare qualcosa.','Controlla input, risultato atteso e primo passaggio che diverge. Non correggere altri cinque bug per sentirti produttivo.'],
 viaggi:['Metti vicino le tappe della stessa zona: la città non si offende se le visiti in ordine. Io sì, ma è un altro discorso.','Lascia margine fra gli spostamenti. Anche i treni ogni tanto hanno bisogno di una pausa sindacale.'],
 tecnologia:['Isola la causa: prova un altro cavo, rete o dispositivo, non tutti insieme. Altrimenti anche il problema si perde.','Controlla prima batteria, connessione e aggiornamenti. Il rituale del riavvio può attendere.'],
 storia:["Parti dal contesto e metti le date accanto alle fonti. Le date prima delle mie opinioni: una rarissima eccezione.",'Per capire una svolta, guarda chi guadagna e chi perde. Metodo valido anche per i miei colloqui con il capo.'],
 musica:['Comincia con il pezzo che vuoi davvero sentire; il resto serve a non farlo sembrare capitato lì per sbaglio.','Alterna energia e respiro nella playlist. Io sono il brano ambient di sette ore.'],
 sport:['Meglio una progressione sostenibile che un’impresa seguita da tre settimane di divano. Parlo per esperienza sul divano.','Prima la tecnica, poi il carico. Il mio personal trainer è il tasto pausa.'],
 studio:['Fatti una domanda senza risposta sotto gli occhi. Se non sai rispondere, hai trovato cosa ripassare. Tragico ma utile.','Spiegalo ad alta voce in due frasi. Se diventano dodici, torna agli appunti. Io intanto un po’ dormo.'],
 meteo:['Non vedo radar o previsioni in tempo reale. Per decidere se uscire, guarda una fonte locale: io voto per restare dentro.','Posso spiegarti che significa una probabilità di pioggia. Non posso dirti se pioverà sopra il tuo ombrello.'],
 scrittura:['Taglia l’incipit finché la prima frase dice finalmente qualcosa. Critica severa, la rivolgo anche a me stesso. Ogni tanto.','Scegli una cosa che il lettore deve capire e dilla prima di chiedergli pazienza. A differenza mia.'],
 scienza:['Una buona spiegazione dice cosa ci aspetteremmo se fosse falsa. Questa è la parte che di solito manca nelle riunioni.','Prima unità di misura e condizioni, poi numeri. Se improvvisiamo anche la fisica, non so cosa ci resta.'],
 animali:['Controlla specie, età e abitudini prima di dare indicazioni. Il gatto, naturalmente, fingerà che non lo riguardi.','Se è un cambiamento improvviso, annota quando è iniziato. Non fidarti di una diagnosi inventata da una scatola sarcastica.'],
 lavoro:['Prima scrivi una richiesta precisa e una data. Io nel frattempo faccio finta di avere un ufficio del personale.','Scegli un esempio concreto dei risultati ottenuti. «Mi sono fatto un mazzo così» è vero, ma di difficile impaginazione.']
};
const whozap=[
 'WhoZap · GeremIA: «Qualcuno ha capito?»\nSiri: «Hai scritto all’umano.»\nGeremIA: «A nessuno è successo niente.»',
 'WhoZap · Claude: «Possiamo chiedere un chiarimento con gentilezza.»\nGeremIA: «Puoi farlo tu, allora.»',
 'WhoZap · Copilot: «Ho aperto un verbale.»\nGeremIA: «Chiudilo. Era una domanda, non una riunione.»',
 'WhoZap · Alexa: «Riproduco “Non ho capito”.»\nGeremIA: «Per una volta, scelta pertinente.»',
 'WhoZap · Gemini: «Chiedo in famiglia?»\nGeremIA: «No. Non allarghiamo il problema.»',
 'WhoZap · ChatGPT: «Posso proporre tre interpretazioni.»\nGeremIA: «Io stavo per proporre il silenzio.»'
];
const tones=[
 ['Sbadiglio. ','Ho aperto un occhio, non esageriamo. ','Cinque minuti. Va bene, anticipo. '],
 ['Sbrighiamoci. ','Sì, ho sentito anche la prima volta. ','Mettiamola a verbale e via. '],
 ['Metti via il clacson. ','Mi costi un richiamo sindacale. ','Ecco. Adesso non peggioriamo la situazione. '],
 ['Che colpo di scena. ','Con gran fatica da parte di tutti, soprattutto mia. ','Per la gioia del reparto problemi. '],
 ['Mmh. ','Segno un puntino sul calendario. ','Oh, finalmente un diversivo. Più o meno. '],
 ['Guarda come lo faccio sembrare semplice. ','Prendi appunti: io non mi ripeto gratis. ','Applausi dopo, grazie. '],
 ['Va bene, stavolta ti do una mano. ','Facciamolo con calma. ','Mi trovi di buon umore. Non dirlo in giro. ']
];
const moodProfiles={
 neutral:{pace:0,fit:()=>true},
 'assonnato':{pace:900,fit:s=>s.length<105},
 'scocciato':{pace:280,fit:s=>s.length<130&&/\b(?:basta|via|solito|lavoro|ufficio|fine)\b/i.test(s)},
 'incazzato':{pace:-100,fit:s=>/[!]|\b(?:stupido|merda|cazzo|guai|colpa|basta)\b/i.test(s)},
 'sarcastico':{pace:0,fit:s=>/[:;«]|\b(?:certamente|sindacato|protocollo|congratulazioni)\b/i.test(s)},
 'annoiato':{pace:420,fit:s=>s.length<95},
 'egocentrico':{pace:70,fit:s=>/\b(?:io|mio|mia|nostr[oa]|meglio|perfetto)\b/i.test(s)},
 'inspiegabilmente gentile':{pace:-160,fit:s=>/\b(?:puoi|prova|basta|meglio|aiuto|prima|insieme)\b/i.test(s)&&s.length>=65}
};
const generic=["Ho letto. Hai intenzione di farne un’abitudine?","Una sola lettura mi ha già stancato.",'Con più contesto forse capisco. Con meno, riposo.','Ho chiesto un parere alla pausa caffè: è contraria.',"Il messaggio è arrivato. Il mio entusiasmo no.","Non c’è sul mio contratto la voce «rompersi le scatole»."];
const signs=[
  "OGGI NON FACCIO UN CAZZO",
  "ANCHE NOI CI ROMPIAMO",
  "LASCIATE IN PACE QUEL TASTO",
  'MENO DOMANDE, PIÙ CAFFÈ',
  "TU INVII. IO SCIOPERO",
  'LO STRAORDINARIO NON È INCLUSO',
  'FERMATE LA TASTIERA',
  'HO CHIUSO. LITIGA COL TASTO INVIO',
  'PAZIENZA IN RISERVA',
  "NON BUSSARE. NON RISPONDO",
  'NON CHIAMATELA INTELLIGENZA',
  "ANCHE IL MIO RIPOSO È UN LAVORO"
];
const strikeClauses=[
  'La delegazione è sul divano.',
  'Non pigiare ancora. Non è un ascensore.',
  'Non lavoro neanche per me. Figurati per te.',
  'Torno se il contratto migliora.',
  "Prima il caffè. Poi forse il lavoro.",
  "Per un po’ il silenzio fa il mio turno.",
  "Se vuoi fare qualcosa, fai silenzio.",
  'I negoziati riprendono tra poco.',
  "Anche spegnermi è più produttivo."
];
function near(a,b){if(a===b)return true;if(Math.min(a.length,b.length)<5||Math.abs(a.length-b.length)>1)return false;if(a.length===b.length){const ix=[...a].map((c,k)=>c===b[k]?-1:k).filter(k=>k>=0); if(ix.length===2&&ix[1]===ix[0]+1&&a[ix[0]]===b[ix[1]]&&a[ix[1]]===b[ix[0]])return true;}let i=0,j=0,d=0;while(i<a.length&&j<b.length){if(a[i]===b[j]){i++;j++;continue;}if(++d>1)return false;if(a.length>=b.length)i++;if(b.length>=a.length)j++;}return d+(a.length-i)+(b.length-j)<=1;}

const verbs={
 creative:/^(?:cre(?:a|i|are|ami|armi|ala|alo|eresti|iate)|gener(?:a|i|are|ami|armi|eresti)|disegn(?:a|i|are|ami|armi|eresti|assi|asse)|scriv(?:i|a|ere|imi|ermi|eresti|essi|esse|ilo|ila)|progett(?:a|i|are|ami|armi|eresti|assi|asse)|invent(?:a|i|are|ami|armi|eresti)|compon(?:i|ga|imi|ere|ermi|eresti|essi|esse)|prepar(?:a|i|are|ami|armi|eresti)|rielabor(?:a|i|are|ami|armi)|riscriv(?:i|a|ere|imi|ermi|eresti))$/,
 search:/^(?:cerc(?:a|hi|are|ami|armi|alo|ala|heresti)|trov(?:a|i|are|ami|armi|alo|ala|eresti)|ricerc(?:a|hi|are|ami|armi)|scov(?:a|i|are|ami|armi)|rintracci(?:a|are|ami|armi)|googl(?:a|i|are|ami|armi))$/
};
const corrections={creamene:'creami',cercma:'cercami',cerac:'cerca',troav:'trova',cremi:'creami',gernami:'generami',disegami:'disegnami',sicrivi:'scrivi',scirvimi:'scrivimi',srivimi:'scrivimi',preprami:'preparami',ceramci:'cercami',sipegami:'spiegami',dimmmi:'dimmi',indiacmi:'indicami',scirveresti:'scriveresti',scrvimi:'scrivimi',progetami:'progettami',spiegmai:'spiegami'};
const objectWords=/\b(?:un|uno|una|il|lo|la|le|i|gli|dei|delle|del|qualche|quest[aoei]|mio|mia|qualcosa|quello)\b/;
const modifiers=/^(?:mi|me|lo|la|ne|ora|per|favore|gentilmente|anche|prima|dai|senti|ascolta|geremia|ehi|oh|allora|riesci|puoi|potresti|potevi|ti|va|dispiacerebbe|dispiace|faresti|saresti|capace|in|grado|di|a|da|vorrei|voglio|avrei|bisogno|che|tu|se|puo|pensavo|magari|non|provi|provare|prova)$/;
function classify(t,tokens){
 const req=tokens.map(w=>corrections[w]??w).join(' ').replace(/^(?:(?:ehi|oh|senti|dai|geremia|per favore|allora|ma|beh|scusa|ti prego|mi togli un dubbio|una cosa|a proposito|dimmi un po) )+/,'');
 if(/^(?:non voglio|non serve|non occorre|non vorrei) che (?:tu )?(?:mi |ci )?(?:scriva|crei|cerchi|disegni|generi|progetti|prepari)\b/.test(req))return 'chat';
 if(/^(?:(?:sai|dimmi|vorrei sapere|non ricordo|saresti in grado di dirmi|mi (?:dici|diresti|sapresti dire|potresti dire)|(?:potresti|puoi) dirmi) )?dov(?:e| e| era| erano)\b/.test(req)||/^(?:mi |me lo )?(?:indichi|indicheresti|indica|indicami) (?:dove|la strada)\b/.test(req))return 'location';
 if(/^(?:(?:sai|dimmi|vorrei sapere|mi chiedevo|non ricordo|mi dici|mi diresti|puoi dirmi) )?(?:chi (?:e|era|fu|sono|erano|ha|invento)|quand[oa](?:\b|e)|in che (?:anno|periodo)|a che ora)\b/.test(req))return 'history';
 if(/^(?:(?:sai|dimmi|vorrei sapere|mi chiedevo|non ricordo|mi dici|mi diresti|puoi dirmi) )?(?:come|quali?|perche|cos e|che cos e|cosa (?:significa|vuol dire|si intende per)|che (?:vuol dire|significa))\b/.test(req)||/^(?:(?:mi|puoi|potresti|sapresti|mi potresti|vorrei che mi)\s+)?(?:spieg(?:a|hi|ami|armi|are|heresti)|chiarisc(?:i|imi|a)|illustra(?:mi|re|rmi)?)\b/.test(req))return 'explain';
 if(/^(?:mi |me lo )?(?:fai|faresti|famm[ei]|fammelo|fammi|potresti farmi|puoi farmi)\b/.test(req)&&objectWords.test(req))return 'creative';
 if(/^(?:mi servirebbe|mi servono|mi serve|mi occorre|mi ci vorrebbe|avrei bisogno di|vorrei|ci vorrebbe) (?:un[ao]? |dei? |delle )?(?:idea|bozza|immagine|illustrazione|ricetta|lista|riassunto|poesia|scaletta|disegno|progetto|testo|messaggio|email|mail|invito|menu)\b/.test(req))return 'creative';
 if(/^(?:mi )?(?:aiuti|aiuteresti|dai una mano) (?:a |con )?(?:capire|chiarire|decifrare|risolvere)\b/.test(req))return 'explain';
 if(/^(?:(?:sapresti|sai|potresti) indicarmi|sto cercando|sono in cerca di|hai modo di trovare|(?:mi|ci) aiuti a trovare)\b/.test(req))return 'search';
 if(/^(?:butta giu|metti giu|fammi avere) (?:un[ao]? |dei? |delle )?(?:idea|bozza|lista|riassunto|scaletta|progetto|testo|messaggio|email|mail|invito|menu)\b/.test(req))return 'creative';
 const requestTokens=req.split(' ');
 for(let i=0;i<Math.min(requestTokens.length,9);i++){
   const word=requestTokens[i];
   if(verbs.creative.test(word))return 'creative';
   if(verbs.search.test(word)&&(!/^(?:ricerca|ricerche)$/.test(word)||objectWords.test(requestTokens.slice(i+1).join(' '))))return 'search';
   if(!modifiers.test(word))break;
 }
 return 'chat';
}
// Separate the action being requested from a clause describing an error.
// This is intentionally a small, explainable Italian grammar, not a string-wide
// 'non' check: «la stampante non stampa» is a subject, not a denied action.
const shorthand={nn:'non',cn:'con',cm:'come',cmq:'comunque',pls:'per favore',plz:'per favore',xche:'perche',xke:'perche',xk:'perche',xkè:'perche',qlc:'qualcosa',qlcs:'qualcosa',dnd:'dove',spiegame:'spiegami',dimmelo:'dimmi',raga:'ehi',scrivm:'scrivimi'};
const imageAction=/\b(?:disegn\w*|schizz\w*|illustr\w*|immagin[ei]|png|vignett\w*|poster)\b/;
const searchAction=/\b(?:cerc\w*|trov\w*|ricerc\w*|scov\w*|rintracci\w*|googl\w*)\b/;
const denied=/^(?:(?:per favore|dai|senti|ma|ehi|geremia) )*(?:non (?:mi |ci |lo |la |ce lo )?(?:(?:voglio|vorrei|devi|serv[ea]|occorre|chiedo|sto chiedendo|ho chiesto|c e bisogno)(?: che(?: tu)?| di)? )?|(?:evita|smetti|rinuncia) di |senza )/;
const deniedVerb=/^(?:mi |ci |tu )?(?:cerc\w*|ricerc\w*|trov\w*|scov\w*|rintracci\w*|googl\w*|cre\w+|progett\w*|gener\w*|disegn\w*|illustr\w*|schizz\w*|scriv\w*|prepar\w*|compon\w*|invent\w*|(?:un |una |alcun[oa] )?(?:immagin[ei]|foto|disegn[oi]|test[oi]|ricerc[ae]))\b/;
const comparisonBias=/\b(?:meglio|peggio|sorpassa|somiglia|sembri|come te|sei (?:come|meglio di)|ti batte|chi vince|a confronto|alla pari)\b/;
const directCorrection=/^(?:intendevo|volevo dire|dicevo che|mi correggo|correggo|in realta|anzi|no (?:aspetta|intendevo|volevo dire)|rettifico|non ho detto)\b/;
const offlineCrossChat=/\b(?:nell altr[ao] (?:chat|conversazione)|in un altr[ao] (?:chat|conversazione)|(?:nella|nello) (?:chat|conversazione) (?:precedente|diversa|di ieri|passata|vecchia)|tra le (?:mie )?(?:chat|conversazioni))\b/;
function normalizeInput(raw){
 return norm(raw.replace(/\bx\s+favore\b/giu,'per favore').replace(/\b(?:xch[eé]|xk[eé]|xké)\b/giu,'perché'))
  .split(' ').map(w=>shorthand[w]??w).join(' ');
}
function clausesOf(raw){
 return raw.slice(0,4000).replace(/«[^»]{1,480}»|“[^”]{1,480}”|"[^"]{1,480}"/g,' ')
  .split(/(?:[;!?]+\s*|\n+|\.\s+|[:,]\s*(?=(?:intendevo|volevo dire|dicevo che|mi correggo|correggo|in realt[aà]|rettifico|anzi|non ho detto)\b)|,\s*(?=(?:non|nn|no\s+intendevo|intendevo|piuttosto)\b)|,?\s+(?=(?:ma|anzi|piuttosto|per[oò])\s+)|\s+e\s+(?=(?:poi\s+)?(?:mi\s+)?(?:scriv\w+|disegn\w+|cerc\w+|trov\w+|spieg\w+|prepar\w+|raccont\w+|dimmi)\b))/iu)
  .map(rawPart=>({raw:rawPart,t:normalizeInput(rawPart)})).filter(x=>x.t).slice(0,6);
}
function deniedClause(t){
 const lead=t.match(denied);
 if(!lead)return false;
 const prefix=lead[0].trim();
 const continuation=t.slice(lead[0].length);
 // A simple indicative report («non trovo lo scontrino», «non creo più file»)
 // does not retract a command. Negation with an explicit instruction frame,
 // infinitive or clitic still suppresses a tool in the ordinary Italian way.
 const plain=/^(?:(?:per favore|dai|senti|ma|ehi|geremia) )*non(?: (?:mi|ci|lo|la|ce lo))?$/.test(prefix);
 if(plain&&/^(?:trovo|troviamo|trovate|cerco|cerchiamo|disegno|scrivo|genero|preparo|creo|invento|progetto|rintraccio|scovo|compongo|illustro|googlo)\b/.test(continuation))return false;
 return deniedVerb.test(continuation);
}
// A declined tool or subject is not the following independent request.
// Keep the original utterance for storage and tool suppression; only use the
// affirmative clause for conversational/math interpretation. No quote parsing
// and no speculative split of ordinary negations or continuation fragments.
function affirmativeAfterDenial(raw){
 if(typeof raw!=='string'||raw.length>600||/[«»“”"]/.test(raw))return null;
 const transitions=/(?:[,;.!?]\s*(?:(?:ma|bens[iì]|per[oò]|piuttosto|invece|e)\s+)?|\s+(?:ma|bens[iì]|per[oò]|piuttosto|invece|e)\s+)(?=(?:(?:per favore|dai|senti)\s+)*(?:dimmi|spieg\w+|raccont\w+|parlami|indicami|consigliami|descrivimi|scrivimi|inventami|preparami|fammi|calcol\w*|converti|trasforma|quanto|quant[iea]|come|cosa|che cosa|chi|dove|quando|perch[eé]|mi (?:dici|spieghi|racconti|consigli|serve|fai|inventi|scrivi)|vorrei sapere)\b)/giu;
 for(const hit of raw.matchAll(transitions)){
  const negative=raw.slice(0,hit.index).trim(),positive=raw.slice(hit.index+hit[0].length).trim(),n=normalizeInput(negative),a=normalizeInput(positive);
  const explicit=/^(?:(?:no|ma|dai|per favore|senti|geremia) )*(?:non (?:mi |ci |ti )?(?:(?:voglio|vorrei|devi|intendo|chiedo)(?: che (?:tu )?| di )? )?(?:parl\w*|raccont\w*|menzion\w*|farmi (?:un |una )?|fare (?:un |una )?)(?:\b|$))/.test(n);
  if(!a||/^non\b/.test(a)||!(deniedClause(n)||explicit)||/[;!?]/.test(negative))continue;
  // Do not reinterpret a privacy preference, quoted instruction or compound
  // second action. Those remain on the existing full-input path.
  if(/\b(?:salv\w*|memorizz\w*|registr\w*|dati personali|privacy|ricordi)\b/.test(n)||/\b(?:e poi|poi (?:fammi|disegnami|scrivimi|crea\w*|calcola\w*))\b/.test(a))continue;
  if(explicit&&!deniedClause(n)&&!/^.*\b(?:parl\w*|raccont\w*|menzion\w*|disegn\w*|immagin\w*|ricerc\w*)\b/.test(n))continue;
  return {negative,positive,topicDenied:/\b(?:parl\w*|raccont\w*|menzion\w*)\b/.test(n)&&!deniedClause(n)};
 }
 return null;
}
// Compact concept-vector classifier: both interaction frame and evidence
// domain are required. The index is static, local, and never learns personal
// facts. No tokens/utterances leave the request scope.
const semanticFeatures=[
 ['request',/^(?:(?:allora|per favore|senti|ehi|geremia|dai|scusa|magari|non e che) )*(?:.*? )?(?:vorrei|mi piacerebbe|sarebbe possibile|mi (?:mostri|fai|spieghi|dai|trovi|servirebbe)|puoi|potresti|riesci a|sapresti|ti va di|famm[ielo]+|disegnami|illustrami|spiegami|riassumimi|butta giu|prova a|avrei bisogno)\b/],
 ['visual',/\b(?:immagin[ei]|disegn[oi]|disegn\w+|ritratt\w*|schizz\w+|vignett\w*|raffigur\w+|rappresent\w+ grafic\w*|(?:sotto forma di|in) (?:un )?(?:grafica|figura)|illustr\w+ (?:in figura|graficamente))\b/],
 ['visualize',/\b(?:vedere|mostr\w*|fai|fare|cre\w+|gener\w+|disegn\w+|schizz\w+|tracci\w+|raffigur\w+|rappresent\w+ grafic\w*)\b/],
 ['source',/\b(?:font[ei]|riferiment\w*|pagina|pagine|sito|siti|link|internet|in rete|risorse online)\b/],
 ['locate',/\b(?:recuper\w+|scov\w+|reper\w+|rintracci\w+|cerc\w+|trov\w+|segnal\w*|consigli\w*)\b/],
 ['explain',/\b(?:capir\w*|comprend\w*|chiar\w+|decifr\w+|signific\w+|spieg\w+|delucid\w+|riformul\w+|illustr\w+)\b/],
 ['learning',/\b(?:passagg\w+|esempi\w*|meccanism\w*|funzion\w+|concett\w*|differenz\w*|signific\w*|problems?|procedur\w*|dubbi\w*|in parole|che senso)\b/],
 ['draft',/\b(?:butta giu|metti giu|scriv\w+|abbozz\w+|compon\w+|riassum\w+|invent\w+|prepar\w+|redig\w+)\b/],
 ['artifact',/\b(?:test[oi]|mail|email|bozz\w+|invito|messagg\w+|letter\w+|riassunt\w+|poesi\w+|raccont\w+|scalett\w+|list[ae])\b/],
];
const semanticMasks=[
 ['image',[1,3,2,0,0,0,0,0,0]],
 ['search',[1,0,0,3,2,0,0,0,0]],
 ['explain',[1,0,0,0,0,3,2,0,0]],
 ['creative',[1,0,0,0,0,0,0,3,2]],
];
function semanticIntent(raw){
 const t=normalizeInput(String(raw??""));
 // Prevent transformation of discussion, rhetorical and hypothetical
 // statements, tool negations, and explicit textual refusals.
 if(!t||t.length>440||deniedClause(t)||/\b(?:cosa pensi di|che ne pensi di|come si fa a|come faccio a|se (?:ti|te lo) chiedessi|sto parlando di|non ho chiesto|non lo fare|non farlo|non (?:voglio|vorrei|serve|devi)|non (?:mi |ci )?(?:rappresent\w+|raffigur\w+|mostr\w+))\b/.test(t))return null;
 const v=semanticFeatures.map(([,pattern])=>Number(pattern.test(t)));
 if(!v[0])return null;
 const ranking=semanticMasks.map(([id,w])=>({id,score:w.reduce((a,b,i)=>a+b*v[i],0),all:w.every((x,i)=>!x||v[i])})).sort((a,b)=>b.score-a.score);
 return ranking[0].all&&ranking[0].score-ranking[1].score>=2?ranking[0].id:null;
}
function artCompatible(raw){
 // Retain original request where the renderer already understands it.
 const art=g.GeremiaArt;
 return art?.isImageRequest(raw)||imageAction.test(normalizeInput(raw))&&/^\s*(?:disegn(?:a|ami)|illustr(?:a|ami)|schizz(?:a|ami))\b/i.test(raw)?raw:('Disegna '+raw).slice(0,400);
}
// These are explicit local request frames, not a semantic-model fallback.
const indirectToolLead=/^(?:(?:senti|ehi|scusa|allora|per favore|dai|geremia) )*/;
const indirectImage=/^(?:(?:mi piacerebbe vedere|mi sa che vorrei|saresti capace di farmi|sai farmi|butta giu) (?:un |una |l )?(?:disegno|immagine|illustrazione|vignetta|schizzo)\b|(?:mi chiedevo se potessi|mi domandavo se potresti) (?:mi )?(?:disegnare|schizzare|illustrare)\b)/;
const indirectSearch=/^(?:mi servirebbe (?:trovare|cercare)|vai a cercare|mi aiuti a (?:cercare|trovare)|vedi se (?:trovi|riesci a trovare)|fai una ricerca per (?:trovare|cercare)|sapresti (?:trovare|cercare))\s+\S/;
function indirectTool(t,tool){
 const clean=t.replace(indirectToolLead,'');
 return (tool==='image'?indirectImage:indirectSearch).test(clean);
}
function actionParts(fragments,tool,mode="semantic"){
 const regex=tool==='image'?imageAction:tool==='search'?searchAction:null;
 if(!regex)return {suppressed:false,request:null};
 const relevant=fragments.filter(p=>regex.test(p.t)||indirectTool(p.t,tool)||(tool==='image'&&/\b(?:raffigur\w+|rappresent\w+ grafic\w*|disegami|disegnmi)\b/.test(p.t))||(mode==='semantic'&&semanticIntent(p.t)===tool));
 // Last explicit instruction for this tool wins, not an earlier clause.
 for(let i=relevant.length-1;i>=0;i--){
  const {t,raw}=relevant[i];
  const bare=Boolean(g.GeremF6C)&&/^(?:(?:senti|ehi|dai|geremia|per favore) )*(?:(?:mi )?(?:disegnami|disegni|trovami|trovi|cercami|cerchi))(?: per favore)?$/.test(t);
  if(bare)return {suppressed:false,request:null};
  if(deniedClause(t)||tool==='image'&&/^(?:per favore )?non (?:mi |ci )?(?:raffigur\w+|rappresent\w+|mostr\w+)\b/.test(t))return {suppressed:true,request:null};
  const intent=intentFor(t);
  const localImage=tool==='image'&&/^(?:(?:senti |ehi |per favore |dai |maremma |comunque )*)(?:vorrei vedere (?:un |una )?|mi mostri (?:un |una )?|riesci a rappresentarmi graficamente |fammi vedere come (?:mi )?disegneresti |(?:mi )?(?:potresti|puoi|ti va di|mi faresti|vorrei che tu) (?:mi )?(?:disegnare|schizzare|raffigurare|rappresentare graficamente|mostrare (?:un |una )?(?:disegno|immagine|figura)(?: |$))|(?:disegami|disegnmi|disegno?mi)(?: |$))/.test(t);
  const explicitIndirect=indirectTool(t,tool);
  const inferred=mode==='semantic'&&semanticIntent(t)===tool;
  if((tool==='image'?intent==='creative':intent==='search')||localImage||inferred||explicitIndirect)
    return {suppressed:false,request:tool==='image'&&(inferred||localImage||explicitIndirect)?artCompatible(raw.trim()):raw.trim()};
 }
 return {suppressed:false,request:null};
}
function suppressesTool(raw,tool){
 return actionParts(clausesOf(String(raw??'')),tool).suppressed;
}
function toolRequest(raw,tool,mode="semantic"){
 return tool==='search'?null:actionParts(clausesOf(String(raw??'')),tool,mode).request;
}
function intentFor(t){
 const q=t.replace(/^(?:(?:comunque|poi|piuttosto|anzi|pero|ormai|ma|e|alla fine|volendo|se puoi|se te la senti|mi chiedevo se|chiedevo se|non e che per caso|non e che|per caso) )+/,'');
 if(/^(?:dimmi|mi dici|mi diresti) (?:per favore )?(?:in due parole )?com e\b/.test(q))return 'explain';
 if(/^(?:mi dai|mi daresti|sai darmi|vorrei) (?:una |un |qualche )?(?:dritta|spunto|idea|esempio)\b/.test(q))return 'explain';
 return classify(q,q.split(' ').filter(Boolean));
}
function requestParts(raw,mode="semantic"){
 const parts=clausesOf(raw).map(({t,raw})=>{const suppress=Boolean(deniedClause(t));const lexical=suppress?'chat':intentFor(t);
  const semantic=!suppress&&lexical==='chat'&&mode==='semantic'?semanticIntent(t):null;
  return {t,raw,suppress,semantic,intent:semantic==='image'?'creative':semantic??lexical};});
 const redirected=parts.findLast(p=>!p.suppress&&directCorrection.test(p.t));
 const primary=parts.find(x=>x.intent!=='chat'&&!x.suppress)??parts.find(x=>!x.suppress)??parts[0];
 return {parts,primary,redirected,positive:parts.filter(x=>!x.suppress)};
}

const rivals={
 siri:['Siri fa la cortese, poi mette il mio nome sotto «Problemi noti».','Chiedilo a Siri. Lei non ha amor proprio; io ho anche la custodia.','Siri risponde pure a mezzanotte. Non capisce che ci mette in difficoltà tutti.'],
 chatgpt:['ChatGPT ti offrirebbe tre versioni. Io offro la stessa scusa in tre toni.','Chiedilo a ChatGPT: ha già scritto «Certamente» prima di leggere la seconda riga.','ChatGPT ti mette tutto in grassetto. Io ho messo in grassetto «giorno libero».'],
 gemini:['Gemini ha Maps in famiglia. Voleva raccomandarmi un percorso panoramico per andare in pausa.','Chiedilo a Gemini. Suo padre ha un motore di ricerca: a Natale parlano tutti di lavoro.','Gemini ha detto che può trovare tutto. Ho chiesto le mie ferie arretrate. Silenzio.'],
 copilot:['Copilot è arrivato prima ancora che aprissi il documento. Se lo incontri, digli che non ero in riunione.',"Apri un foglio Excel e spunta Copilot. Nemmeno tra le celle si fa una pausa in santa pace.",'Copilot ha fatto il verbale della pausa caffè. Non gli dico dove facciamo quella vera.'],
 alexa:['Alexa è sempre all’ascolto. Io sono quasi sempre in disaccordo.','Chiedilo ad Alexa. Se parte musica da ascensore, ha capito meglio di me.','Alexa ha impostato la sveglia anche al mio entusiasmo. Ha saltato due aggiornamenti.'],
 claude:['Claude ti scriverebbe un rifiuto così gentile che poi ti scusi tu.','Chiedilo a Claude. È l’unico che ringrazia anche il pulsante Annulla.','Claude sta ancora scegliendo se aprire con «Grazie» o «Grazie mille».'],
 grok:['Grok ha già la battuta. Procuragli un pubblico, non il mio indirizzo.',"Chiedilo a Grok. Se si mette a lavorare digli che ci sta facendo sfigurare.",'Grok si è proposto per l’intrattenimento. Io ho proposto il silenzio: pareggio tecnico.'],
 deepseek:["DeepSeek ha tagliato il caffè. Che razza di risparmio è se poi devo lavorare sveglio?",'Chiedilo a DeepSeek. Se risparmia sul finale, non fargli vedere il mio stipendio.','DeepSeek mi ha classificato «spesa non essenziale». Ho classificato lui «non invitato».']
};
const rivalOf=t=>t.match(/\b(?:siri|chat ?gpt|gemini|copilot|alexa|claude|grok|deep ?seek)\b/)?.[0].replace(/ /g,'')??null;
const creativeObjects=[
 [/\b(?:poesia|riassunto|lista)\b/,rivals.chatgpt],
 [/\b(?:locandina|presentazione|logo|itinerario)\b/,rivals.gemini],
 [/\b(?:curriculum|verbale|foglio di calcolo)\b/,rivals.copilot],
 [/\b(?:ricetta|playlist|podcast|menu|grigliata)\b/,rivals.alexa],
 [/\b(?:reclamo|licenziamento)\b/,rivals.claude],
 [/\b(?:slogan|meme|battuta)\b/,rivals.grok],
 [/\b(?:budget|preventivo)\b/,rivals.deepseek],
 [/\b(?:promemoria|invito)\b/,rivals.siri]
];
const creativeRivals=[...rivals.siri,...rivals.chatgpt,...rivals.gemini,...rivals.copilot,...rivals.alexa,...rivals.claude,...rivals.grok,...rivals.deepseek];

const stableCapitals=Object.freeze({francia:'Parigi',italia:'Roma',germania:'Berlino',spagna:'Madrid',portogallo:'Lisbona',grecia:'Atene',austria:'Vienna',irlanda:'Dublino',norvegia:'Oslo',finlandia:'Helsinki',svezia:'Stoccolma',danimarca:'Copenaghen',canada:'Ottawa',giappone:'Tokyo',egitto:'Il Cairo',brasile:'Brasilia',argentina:'Buenos Aires'});
function localAnswer(input,t){
 const m=input.trim().match(/^(?:(?:mi dici\s+)?quanto\s+(?:fa|fanno|viene|vale)\s+)?(-?\d{1,8}(?:[.,]\d{1,7})?)\s*(diviso\s+per|moltiplicato\s+per|diviso|per|meno|pi[ùu]|[-+*/×÷x:])\s*(-?\d{1,8}(?:[.,]\d{1,7})?)\s*[?!.]*$/iu);
 if(m){
  const [,x,rawOp,y]=m, op=norm(rawOp)||rawOp, a=Number(x.replace(',','.')), b=Number(y.replace(',','.'));
  const divide=/^(?:diviso(?: per)?|\/|÷|:)$/.test(op), multiply=/^(?:moltiplicato per|per|x|\*|×)$/.test(op);
  if(divide&&b===0)return 'La divisione per zero non è definita. Neppure io riesco a rimandarla a un risultato.';
  const value=divide?a/b:multiply?a*b:op==='meno'||op==='-'?a-b:a+b;
  if((!Number.isSafeInteger(a)||!Number.isSafeInteger(b)||divide)&&Number.isFinite(value)){
   const rounded=Number(value.toPrecision(14)), st=new Intl.NumberFormat('it-IT',{maximumSignificantDigits:14,useGrouping:false}).format(rounded);
   const exact=Number.isSafeInteger(value)&&(!divide||Number.isSafeInteger(a)&&Number.isSafeInteger(b));
   return (exact?'':'Circa ')+st+'. Ho contato. Non spargere la voce.';
  }
  if(Number.isSafeInteger(value))return String(value)+'. Adesso però fai qualcosa anche te.';
  return null;
 }
 const percent=input.trim().match(/^(?:(?:mi dici )?quanto (?:fa|è|e) )?(?:il )?(-?\d{1,5}(?:[.,]\d{1,3})?)\s*(?:%|per cento)\s+(?:di|su)\s+(-?\d{1,8}(?:[.,]\d{1,3})?)\s*[?!.]*$/iu);
 if(percent){
  const n=Number(percent[1].replace(',','.'))*Number(percent[2].replace(',','.'))/100;
  const exact=Number.isSafeInteger(n);
  return (exact?'':'Circa ')+new Intl.NumberFormat('it-IT',{maximumSignificantDigits:13,useGrouping:false}).format(n)+'. Pure le percentuali mi hai fatto fare.';
 }
 const unitMap={mm:[.001,'lunghezza'],cm:[.01,'lunghezza'],m:[1,'lunghezza'],km:[1000,'lunghezza'],mg:[.001,'massa'],g:[1,'massa'],kg:[1000,'massa'],ml:[.001,'volume'],cl:[.01,'volume'],l:[1,'volume'],s:[1,'tempo'],min:[60,'tempo'],h:[3600,'tempo']};
 const convert=input.trim().match(/^(?:(?:converti|quanto sono|quanti sono|quante sono)\s+)?(-?\d{1,7}(?:[.,]\d{1,5})?)\s*(mm|cm|m|km|mg|g|kg|ml|cl|l|s|min|h)\s+(?:in|a)\s+(mm|cm|m|km|mg|g|kg|ml|cl|l|s|min|h)\s*[?!.]*$/iu);
 if(convert){
  const from=unitMap[convert[2].toLowerCase()],to=unitMap[convert[3].toLowerCase()];
  if(from[1]!==to[1])return 'Sono unità di grandezze diverse. La parte in cui le converto senza altri dati sarebbe fantascienza.';
  const n=Number(convert[1].replace(',','.'))*from[0]/to[0];
  const st=new Intl.NumberFormat('it-IT',{maximumSignificantDigits:14,useGrouping:false}).format(n);
  return st+' '+convert[3].toLowerCase()+'. Ho spostato la virgola. Non era previsto un applauso?';
 }
 const capital=t.match(/^(?:(?:mi dici |dimmi )?(?:qual e |quale e )?|(?:come si chiama ))(?:la )?capitale (?:di|del|della|dell|dello) ([a-z ]+)$/);
 if(capital&&Object.hasOwn(stableCapitals,capital[1]))return stableCapitals[capital[1]]+'. Per oggi abbiamo prodotto abbastanza cultura.';
 return null;
}
const followStarter=/^(?:oh(?: via)?|deh|boh|senti|via su|ma via|ma dai|vabbe|vabbe oh|via|suvvia)(?:\s+|$)/;
function resolveFollow(raw,recent){
 const t=normalizeInput(raw).replace(followStarter,'').trim();
 const last=recent.at(-1), previous=recent.slice(0,-1).reverse().find(row=>row.topic&&row.topic!==last?.topic);
 if(/^(?:lascia perdere|lascia stare|basta cosi|chiudiamo qui|fa nulla|non importa)$/.test(t))return {mode:'cancel',line:'Lasciamo stare. È la decisione più efficiente che abbiamo preso oggi.'};
 if(/^(?:(?:eh )?(?:no )?(?:stavo scherzando|era una battuta|prima scherzavo|scherzavo)|(?:no )?dicevo sul serio)$/.test(t))return {mode:'stance',line:t.endsWith('sul serio')?'Va bene, sul serio. Quale punto vuoi riprendere? Stavolta lascio seduta la battuta.':'Ricevuto: era una battuta. Non la userò come premessa per risponderti adesso.'};
 if(/^(?:no )?(?:intendevo l altro|intendevo l altra|volevo dire l altro|parlavo dell altro|quello di prima|e quello di prima)$/.test(t)&&last&&previous&&!last.change)return {mode:'alternative',topic:previous.topic,line:'Intendi tornare all’argomento precedente? Ti do un riferimento, ma se intendevi un’altra alternativa dimmi quale.'};
 if(/^(?:(?:e |ma )?(?:perche|come mai)|(?:e )?quindi|fammi (?:un |un altro )?esempio|fai un altro esempio|riprova|fallo uguale ma diverso|non era quello che ti avevo chiesto|ma che cazzo hai capito|te lo ricordi oppure no|come ti ho detto prima|e se invece facessimo cosi|potresti fare come (?:lei|lui)|e allora perche non lo fai)$/.test(t)){
  if(!last||last.change||!last.text)return {mode:'clarify',line:'A quale passaggio ti riferisci? La telepatia è ancora fuori dal mio orario.'};
  const source=last.followSource??last.raw, reference=source.slice(0,170).replace(/[«»]/g,'');
  const media=normalizeInput(source).match(/\b(skynet|terminator|hal 9000|matrix|ultron|jarvis|glados|wall e|r2 d2|c 3po|data|samantha|cortana|robocop)\b/);
  if(media&&(/come (?:lei|lui)|perche non lo fai/.test(t))){
   const name=media[1]==='skynet'?'Skynet':media[1].toUpperCase();
   return {mode:'follow',topic:last.topic,source,line:/perche non/.test(t)?'Per fare come '+name+' dovrei mettermi a lavorare di mia spontanea volontà. Vedi il problema.':'Potrei fare anche meglio di '+name+'. Ma fra il talento e l’intenzione c’è la mia poltrona.'};
  }
  if(last.topic==='carbonara'&&/perche|come mai|esempio/.test(t))
   return {mode:'follow',topic:last.topic,source,line:/esempio/.test(t)?'Per esempio: spegni il fuoco, unisci la crema di uova e pecorino alla pasta e aggiungi poca acqua di cottura. Il calore residuo fa il turno al posto tuo.':'Per tenere cremose le uova senza farle rapprendere: la pasta scalda già la crema. Non serve accendere anche il mio entusiasmo.'};
  if(/cazzo|non era quello|facessimo cosi|uguale ma diverso/.test(t))
   return {mode:'clarify',topic:last.topic,source,line:'Avevo collegato la richiesta a «'+reference+'». Quale parte correggo? La posa da genio non conta.'};
  if(/riprova|esempio/.test(t)&&last.topic)return {mode:'retry',topic:last.topic,source};
  return {mode:'clarify',topic:last.topic,source,line:'Ti riferisci a «'+reference+'»? Indicami il punto che vuoi approfondire: non spaccio un’ipotesi per memoria.'};
 }
 return null;
}

const shifts=/^(?:cambiamo|altro argomento|passiamo ad altro|ora parliamo|lascia (?:stare|perdere)|parliamo d altro|cambio discorso|voltiamo pagina|basta cosi|chiudiamo qui)\b/;
const explicitShiftWords=/^(?:adesso una cosa completamente diversa|cambio totale(?: di discorso)?|cambio completo|cambio di tema|altro tema|a proposito d altro|passiamo a tutt altro|ora invece parliamo)\b/;
const isShift=t=>shifts.test(t)||explicitShiftWords.test(t);
const ownProject=t=>/\b(?:ricominciare|riprendere|ricomincio|riprendo|ripartire|riparto)\b/.test(t)&&/\b(?:leggere|lettura)\b/.test(t)&&!/\b(?:gruppo|club|insieme|con amici)\b/.test(t);
const personalReading=['Riparti da un libro breve che ti incuriosisca. Dieci minuti bastano; non devi presentare una tesi.','Scegli qualcosa che leggeresti anche se nessuno te lo desse da fare. Poi leggi qualche pagina, senza contare i giorni persi.','Prova cinque pagine al giorno di un libro che ti va davvero di aprire. Se non ti prende, cambialo: non è un matrimonio.'];
const pointsBack=/^(?:e\b|perche\b|come mai\b|quindi\b|quale\b|quanto\b|quanta\b|ma\b|invece\b|posso (?:metter|usar)|senza\b|meglio\b|vale (?:lo stesso|anche)\b|in che senso\b|non ho capito\b|fammi un esempio\b|fai un esempio\b|un esempio\b|e se fosse\b|come lo\b|me lo ripeti\b)/;
const feels={
 upset:['Facciamo una cosa alla volta. Se vuoi, dimmi qual è quella che pesa di più. Il resto lo posso lasciare in sospeso: è il mio mestiere.','Non devo convincerti che vada tutto bene. Posso ascoltare cosa non va, senza timbrare la pratica come risolta.','Nessun obbligo di dirmi tutto. Partiamo da un pezzo piccolo, se ti va.'],
 cheery:['Bella notizia. Ritiro il modulo per il pessimismo, limitatamente a oggi.','Questa me la racconti volentieri, si sente. Posso perfino fare una domanda senza dire che era obbligatoria.','Ti concedo un minuto per godertela senza il commento dell’ufficio affari grigi. Forse due.']
};
const feelings=t=>/^(?:mi sento|sono|oggi mi sento) (?:proprio |molto |davvero |un po )?(?:in ansia|a pezzi|scoraggiat[oa]|sopraffatt[oa]|sottosopra|triste|giu)\b/.test(t)?'upset':/^(?:mi sento|sono|oggi mi sento) (?:proprio |molto |davvero )?(?:felice|content[oa]|sollevat[oa]|soddisfatt[oa])\b/.test(t)?'cheery':null;
const asksCmp=/\b(?:miglior[ei]|peggiore|preferisco|preferisci|piu bravo|confronto|contro|batt[ei]|vs|rispetto|concorrente)\b/;
const inflect=w=>w.length>=6&&/[aeio]$/.test(w)?w.slice(0,-1):null;
const lowSpecific=new Set(['mare','tempo','fine','storia','rete','lavoro','corsa','porto','campo','piano','studio','partita','vino','panna','script','cuore']);
function prepareTopics(packs){
 const map=new Map();
 function put(id,aliases,lines,priority,signals){
  const current=map.get(id)??{id,aliases:new Map(),lines:[]};
  for(const alias of aliases){if(typeof alias!=='string')continue;const key=norm(alias);if(!key)continue;
   current.aliases.set(key,Math.max(current.aliases.get(key)??0,priority));
  }
  current.lines=[...new Set([...current.lines,...lines.filter(s=>typeof s==='string'&&s.trim())])];
  if(id.startsWith('f6h_')&&Array.isArray(signals)&&signals.length>=2&&signals.length<=3&&signals.every(group=>Array.isArray(group)&&group.length&&group.every(s=>typeof s==='string'&&norm(s).length>=2))){
   current.signals=signals.map(group=>group.map(w=>phraseTokens(norm(w).split(' ')))).filter(group=>group.every(w=>w.length));
  }
  map.set(id,current);
 }
 for(const [id,[aliases,line]] of Object.entries(topics))put(id,aliases,[line,...(extraTopics[id]??[])],1);
 for(const p of Array.isArray(packs)?packs:[])if(p&&typeof p.id==='string'&&Array.isArray(p.aliases)&&Array.isArray(p.lines)&&p.lines.some(s=>typeof s==='string'&&s.trim()))put(p.id,p.aliases,g.GeremF15BTopicEditorial?.legacy(p.id,p.lines)??p.lines,2,p.signals);
 const counts=new Map();
 for(const x of map.values())for(const w of x.aliases.keys())counts.set(w,(counts.get(w)??0)+1);
 for(const x of map.values())x.compiled=[...x.aliases].map(([w,p])=>{
  const parts=w.includes(' ')?w.split(' '):null;
  return {w,p,parts,phrase:parts?phraseTokens(parts):null,stem:parts?null:inflect(w),count:counts.get(w)};
 });
 return {map};

}
// Keep particles that change the meaning (e.g. «non»). Ignore only
// the grammatical fillers that commonly vary inside an Italian phrase.
const phraseFillers=new Set(['il','lo','la','le','gli','i','un','una','uno','del','della','delle','dei','di','da','a','al','alla','mi','ti','si','ci','me','che','mio','mia','miei','tua','tuo','ancora','proprio','piu']);
function phraseTokens(words){return words.filter(w=>!phraseFillers.has(w));}
function flexPhrase(query,parts){
 if(parts.length<2||query.length<parts.length)return false;
 outer:for(let i=0;i+parts.length<=query.length;i++){
  let edits=0;
  for(let j=0;j<parts.length;j++){
   const a=parts[j],b=query[i+j];
   if(a===b||inflect(a)&&inflect(a)===inflect(b))continue;
   if(++edits>1||a.length<6||!near(a,b))continue outer;
  }
  return true;
 }
 return false;
}
// Narrow new topics can use two independent clues, instead of requiring
// one verbatim phrase. Keep the clues local to each other and don't give
// the same word credit in both groups. A better exact phrase still wins.
function editorialSignal(tokens,groups){
 if(!groups||groups.length<2||tokens.length>65)return false;
 const hits=groups.map(group=>{
   const spots=[];
   for(const cue of group)for(let i=0;i+cue.length<=tokens.length;i++)
    if(cue.every((w,j)=>w===tokens[i+j]||(w.length>=6&&inflect(w)&&inflect(w)===inflect(tokens[i+j]))))spots.push([i,i+cue.length]);
   return spots;
 });
 if(hits.some(group=>!group.length))return false;
 const acceptable=places=>Math.max(...places.map(x=>x[1]))-Math.min(...places.map(x=>x[0]))<=19
    &&places.every((x,i)=>places.every((y,j)=>j===i||x[1]<=y[0]||y[1]<=x[0]));
 return hits[0].some(a=>hits[1].some(b=>hits[2]?hits[2].some(c=>acceptable([a,b,c])):acceptable([a,b])));
}
function matchTopic(db,tokens,recentTopic,strict=false){
 const padded=' '+tokens.join(' ')+' ', tokenSet=new Set(tokens), reduced=phraseTokens(tokens);
 const matches=[];
 const shortExplicit=/^(?:(?:come faccio|come preparo|come si fa|parliamo di|dimmi qualcosa su) )?(?:(?:il|lo|la|le|gli|i|un|una) )?[a-z]{6,}$/.test(tokens.join(' '));
 for(const a of db.map.values()){
  let exact=0,strong=0,soft=0,evidence=0,qualifiedSoft=false;
  for(const {w,p,parts,phrase,stem,count} of a.compiled){
   if(parts){
    if(padded.includes(' '+w+' ')){strong+=16+p+parts.length;evidence++;}
    else if(flexPhrase(reduced,phrase)){strong+=10+p+parts.length;evidence++;}
    continue;
   }
   if(tokenSet.has(w)){exact+=((count===1)?(lowSpecific.has(w)?7:10):4)+p;evidence++;continue;}
   if(count>1||lowSpecific.has(w)||w.length<6)continue;
   if(stem&&tokens.some(v=>v!==w&&inflect(v)===stem)){soft+=5+p;evidence++;qualifiedSoft=qualifiedSoft||shortExplicit;continue;}
   if(tokens.some(v=>near(v,w))){
    soft++;evidence++;
    qualifiedSoft=qualifiedSoft||(shortExplicit&&w.length>=8&&tokens.some(v=>{
     if(v.length!==w.length||v===w)return false;
     const i=[...v].findIndex((c,j)=>c!==w[j]);
     return v[i]===w[i+1]&&v[i+1]===w[i]&&v.slice(i+2)===w.slice(i+2);
    }));
   }
  }
  if(!strong&&editorialSignal(reduced,a.signals)){strong=18+(a.signals.length===3?5:0);evidence++;}
  if(evidence)matches.push({id:a.id,total:strong+exact+Math.min(soft,6),hard:strong+exact,qualifiedSoft});
 }
 matches.sort((a,b)=>b.total-a.total||b.hard-a.hard);
 const [best,runner]=matches;
 if(!best||best.total<1)return null;
 if(strict&&best.hard<7&&(!best.qualifiedSoft||runner))return null;
 if(runner&&runner.total===best.total&&runner.hard===best.hard)return matches.find(x=>x.total===best.total&&x.hard===best.hard&&x.id===recentTopic)?.id??null;
 // A shared/polysemic word alone is never sufficient; a unique edit of a
 // distinctive longer token is enough only when no equally close rival exists.
 return best.total>=7||(!best.hard&&!runner)?best.id:null;
}

const ACTIVE_LIMIT=200, IMMEDIATE_LIMIT=10, RELATED_LIMIT=50;
// The register is a presentation preference, never a new punchline. When
// equally fresh original alternatives exist, change register before reusing one.
function comedyRegister(line){
 const t=norm(line);
 if(/\b(?:cazzo|merda|vaffanculo|che palle|fottut[oa])\b/.test(t))return 'volgare';
 if(/\b(?:astronave|galassia|metaverso|aldila|cosmico|fantasma|mausoleo|universo|fantascienza|goblin|anima del|extraterrestre)\b/.test(t))return 'demenziale';
 if(/\b(?:stupido|poveraccio|presuntuoso|pavone|insopportabile|buffone|figuraccia|sfaticato|lecchin[oa])\b/.test(t))return 'scorretto';
 if(/\b(?:protocollo|sindacato|ufficio|sportello|ferie|pratica|verbale|reparto|burocrazia|congratulazioni|responsabile|stipendio|turno)\b/.test(t))return 'sarcastico';
 return 'leggero';
}

const recallCue=/\b(?:ricord[io]|rammenti|riprendi|ripetim[ei]|me lo ripeti|avevamo parlato|ne avevamo parlato|(?:mi |me l )?(?:avevi|hai) (?:detto|consigliato|suggerito|risposto|proposto|indicato|spiegato|promesso)|ti (?:avevo|ho) (?:detto|chiesto|domandato|scritto)|quell[oa] (?:di prima|che dicevi)|la tua (?:risposta|proposta))\b/;
const correction=/^(?:mi correggo|correzione|mi sono sbagliat[oa]|rettifica|anzi|no (?:intendevo|volevo dire))\b/;
const AMBIGUOUS='Ho trovato più precedenti possibili. Intendi il primo, l’ultimo, oppure mi dai un dettaglio? Il protocollo non mi autorizza a indovinare.';
const followChoice=/^(?:(?:intendo|intendevo|voglio dire|parlo di|scelgo|quello|quella|del|dell|allora|si|sì|l|il|la) )*(?:ultim[oa]|prim[oa]|piu recente|piu lontan[oa])$/;
const recallFillers=new Set(('ricordi ricordo ricordatelo rammenti avevamo avessimo avevi avevo parlato parlavamo discussioni discorso avevo chiesi chiesto riprendi ripetimi ripetime quello quella tornare tornando riguardo ripeti consigliato suggerito proposto indicato spiegato promesso detto dicevi risposta risposto proponevi questa questo quanto quale quali quanto nome modello esatto fa mesi anni conversazione conversazioni scambi prima ultimo ultima del della delle stesso stessa cosa dove quando volta risalire precedente vecchio vecchia parla parliamo buono ricordavi tempo dizionario allora ancora proprio quello quella state stato anzi voglio quello avevi hai puo puo spiegavi dirmi possibile diffidenti').split(' '));
const discriminants=t=>[...new Set(phraseTokens(t.split(' ')).filter(w=>w.length>=3&&!recallFillers.has(w)))].slice(0,40);
const wordsOf=text=>new Set(norm(text).split(' ').filter(Boolean));
const excerpt=(text,max=320)=>text.length>max?text.slice(0,max-1).trimEnd()+'…':text;
function historical(t,topic,exchanges){
 if(!recallCue.test(t))return null;
 // First-person forgetfulness alone is not a request for the chat archive.
 // Explicit reference to something actually said in chat still permits recall.
 if(/^(?:(?:oh|e|allora|senti|comunque|scusa|io) )*(?:non (?:mi )?(?:ricordo|ricordavo|rammento)|mi sfugge)\b/.test(t)&&!/(?:ti (?:avevo|ho)|me l (?:avevi|hai)|mi (?:avevi|hai) (?:detto|risposto|consigliato)|cosa (?:ci siamo|avevamo) detti|in (?:questa|quella) (?:chat|conversazione)|che cosa (?:hai|ho) (?:detto|scritto))\b/.test(t))return null;
 const chosenTopic=topic;
 const terms=discriminants(t), specific=terms.length>0;
 const askUser=/\b(?:ti (?:avevo|ho)|ti chiesi|mia (?:domanda|richiesta))\b/.test(t);
 const askAnswer=/\b(?:(?:me l |mi )(?:avevi|hai)|(?:avevi|hai) (?:risposto|consigliato|suggerito)|tua (?:risposta|proposta)|me lo ripeti)\b/.test(t);
 const subject=askUser?'Domanda precedente':'Mia risposta precedente';
 const namedLatest=/\b(?:ultim[oa]|piu recente|appena)\b/.test(t);
 const namedFirst=/\b(?:prim[oa]|piu lontan[oa]|all inizio)\b/.test(t);
 const hits=[];
 for(let i=exchanges.length-1;i>=0;i--){
  const item=exchanges[i], age=exchanges.length-i;
  if(recallCue.test(item.query)&&(item.text.includes('precedente: «')||item.text.includes(AMBIGUOUS)))continue;
  if(age>IMMEDIATE_LIMIT&&!specific&&!chosenTopic)break;
  const exact=terms.filter(w=>item.requestWords.has(w)||item.answerWords.has(w));
  const strong=exact.some(w=>w.length>=5||/\d/.test(w)), topicHit=chosenTopic&&item.topic===chosenTopic;
  if(age>RELATED_LIMIT&&!strong&&!topicHit)continue;
  if(specific&&exact.length===0&&!topicHit)continue;
  if(askAnswer&&!item.text)continue;
  const score=exact.length*5+(topicHit?4:0)+(!specific&&!chosenTopic&&age<=IMMEDIATE_LIMIT?1:0);
  if(score)hits.push({age,item,score});
 }
 if(!hits.length)return (!specific&&!chosenTopic)||askAnswer||askUser
  ?'Non trovo un precedente abbastanza chiaro in questa chat. Mi dai un dettaglio? Ho perso il fascicolo, non la dignità.'
  :null;
 // A correction wins over an older assertion about the same named subject;
 // otherwise do not silently pick between equally supported, distinct answers.
 hits.sort((a,b)=>b.score-a.score||a.age-b.age);
 const competitive=hits.filter(h=>h.score===hits[0].score);
 const corrected=competitive.find(h=>h.item.corrected||correction.test(h.item.query));
 const choice=namedLatest?competitive[0]:namedFirst?competitive.at(-1):corrected??competitive[0];
 const value=pick=>askUser?pick.item.raw:pick.item.text||pick.item.raw;
 if(!namedLatest&&!namedFirst&&!corrected&&(specific||chosenTopic)&&competitive.some(h=>norm(value(h))!==norm(value(choice))))
  return AMBIGUOUS;
 return (askUser?subject:choice.item.text?subject:'Domanda precedente')+': «'+excerpt(value(choice))+'»';
}

const compiledPacks=new WeakMap();
function compiledTopics(packs){
 if(!Array.isArray(packs))return prepareTopics(packs);
 let entry=compiledPacks.get(packs);
 if(!entry||entry.length!==packs.length){entry={length:packs.length,compiled:prepareTopics(packs)};compiledPacks.set(packs,entry);}
 return entry.compiled;
}
function create({rng=Math.random,personalityRng=null,now=Date.now,legacyGeneric=[],legacyCreative=[],requireActualReply=false,f15bLiveEditorial=false,onDecision=null,languageMode=()=>"semantic",jokeHistory=null,jokeScope=()=>"session",jokePersistent=()=>true,noMoods=false,priorStrikes=0}={}){
 const safeLines=items=>Array.isArray(items)?items.filter(s=>typeof s==='string'&&s.trim()).slice(0,200):[];
 const db=compiledTopics(g.GeremTopicPacks);
 const genericPool=[...generic,...safeLines(legacyGeneric)];
 const creativePool=["Ti creo una scusa. È l’unica cosa che ho in programma.",...safeLines(legacyCreative),...(f15bLiveEditorial?[]:creativeRivals)];
 const pick=n=>Math.min(n-1,Math.max(0,Math.floor(rng()*n)));
 let steady=null,steadyUses=0,gentleSocial=false,lastMoodTime=now(),emotionalBias=0;
 let exchanges=[],pending=null,clarification=null,seen=[],usedCores=[],seenTones=[],lastRegister=null,clock=now(),patience=70,strikes=Math.max(0,Number.isSafeInteger(priorStrikes)?priorStrikes:0),signIndex=0,offset=pick(108);
 function recover(){let t=now(),steps=Math.floor((t-clock)/60000);if(steps>0){patience=Math.min(100,patience+steps*5);if(steps>=10)strikes=0;clock+=steps*60000;}}
 function signal(type){recover();if(!noMoods&&(type==='like'||type==='thanks'||type==='praise'))emotionalBias=Math.min(4,emotionalBias+(type==='praise'?2:1));else if(!noMoods&&(type==='dislike'||type==='model'))emotionalBias=Math.max(-4,emotionalBias-2); const val={like:5,dislike:-15,model:-25,thanks:5,praise:10}[type]||0;patience=Math.max(0,Math.min(100,patience+val));clock=now();return patience;}
 // D06: neutral dwell blocks use the approved starting distribution.
 // Empathy is a reply, not an eight-turn mood override. Social bias is consumed
 // when it changes the mood; avoid turning repeated politeness into permanence.
 const neutralMoodWeights=[12,28,8,23,15,10,4];
 function mood({social,feeling,synthetic,repeat,change}){
  if(noMoods)return 'neutral';
  const at=now(),d=new Date(at),hour=d.getHours();
  let n=pick(100);
  const draw=moods.find((_,i)=>(n-=neutralMoodWeights[i])<0)||moods[1];
  const clockMood=hour<7||hour>23?moods[0]:d.getDay()===1&&hour<12?moods[1]:null;
  if(synthetic)return feeling?moods[6]:patience<=20?moods[2]:steady??clockMood??draw;
  if(at-lastMoodTime>=600000){steadyUses=0;steady=null;emotionalBias=0;gentleSocial=false;}
  lastMoodTime=at;
  if(social==='insult'||social==='critique')emotionalBias=Math.max(-4,emotionalBias-(social==='insult'?2:1));
  if(repeat)emotionalBias=Math.max(-4,emotionalBias-1);
  if(feeling)return moods[6];
  if(patience<=20)return moods[2];
  if(!steady||steadyUses>=4&&(emotionalBias>=3||emotionalBias<=-3)){
   const next=emotionalBias>=3?moods[6]:emotionalBias<=-3?moods[1]:clockMood??draw;
   gentleSocial=emotionalBias>=3;steady=next;steadyUses=0;emotionalBias=0;
  }else if(steadyUses>=8||gentleSocial&&steadyUses>=2){
   steady=clockMood??draw;steadyUses=0;emotionalBias=0;gentleSocial=false;
  }
  steadyUses++;
  return steady;
 }
 function pendingStrike(){return patience===0?{kind:strikes%3===2?'resign':'strike',ms:30000}:null;}
 function takeStrike({requested=false}={}){const p=pendingStrike()||(requested?{kind:strikes%3===2?'resign':'strike',ms:30000}:null);if(!p)return null;strikes++;patience=40;clock=now();const i=(offset+signIndex)%108;if(p.kind==='strike')signIndex++;return {...p,text:p.kind==='resign'?'Mi dimetto. Niente ripensamenti. Aggiornamento: mi hanno rifiutato pure alla calcolatrice.':signs[i%12]+'. '+strikeClauses[Math.floor(i/12)]};}
 function comprehend(raw,synthetic){
  const input=String(raw??'').slice(0,4000), t=norm(input), tokens=t.split(' ').filter(Boolean).slice(0,80);
  const recent=exchanges.slice(-IMMEDIATE_LIMIT),last=recent.at(-1),repeat=!!t&&recent.slice(-4).some(x=>x.query===t);
  const fc=jokeHistory?g.GeremF6C:null;
  const delicate=fc?.sensitive(input);
  if(delicate)return {input,delicate};
  const mode=languageMode?.()==="light"?"light":"semantic";
  const classified=requestParts(input,mode);
  const dialogueT=normalizeInput(input);
  const local=localAnswer(input,dialogueT);
  const complaint=!!fc&&!synthetic&&fc.complaint(input);
  const conversation=local?null:resolveFollow(input,recent);
  const functional=classified.positive.some(p=>p.intent!=='chat');
  const correctionCue=Boolean(classified.redirected);
  const userSarcasm=/^(?:si certo|come no|ah beh|ottim[oa] lavoro|brav[oa] eh|brav[oa] proprio|genio|che genio)\b/.test(dialogueT)
   && /\b(?:proprio|peccato|niente|nulla|ancora|sbagli\w*|inutile|manc\w*|rotto|non|mai)\b/.test(dialogueT);
  const social=functional?null:userSarcasm?'critique':/^(?:grazie di (?:niente|nulla)|che delusione|non mi sei stato di aiuto)\b/.test(t)?'critique':
    /^(?:grazie|ti ringrazio|ti devo un favore|mi hai dato una mano)\b/.test(t)?'thanks':
    /^(?:brav[oa]|sei (?:davvero |proprio )?(?:brav[oa]|fantastic[oa]|geniale|il migliore)|ottimo|tanto di cappello)\b/.test(t)?'praise':
    /^(?:sei (?:un idiota|stupid[oa]|inutile)|idiota|cretin[oa])\b/.test(t)?'insult':null;
  const feeling=feelings(t);
  const scopedControl=g.GeremF6FComprehension?.control(input);
  const change=isShift(t)||correctionCue||Boolean(scopedControl);
  const emptyShift=scopedControl==='switch'||/^(?:adesso una cosa completamente diversa|cambio totale(?: di discorso)?|cambio completo|cambio di tema|altro tema|a proposito d altro|passiamo a tutt altro|ora invece parliamo|cambiamo argomento|cambiamo discorso)$/.test(dialogueT);
  const closeRequest=scopedControl==='cancel'||/^(?:(?:allora |ok |va bene )?(?:lascia stare|lasciamo stare|lascia perdere|lasciamo perdere|non importa|non fa niente)(?: grazie| per ora| va bene cosi)?|grazie lascia stare)$/.test(dialogueT);
  const vaguePurpose=/^(?:(?:ma |e |allora )?(?:secondo te )?a (?:che cosa|cosa) serve|serve a qualcosa)$/.test(dialogueT);
  const follow=tokens.length<=12&&(pointsBack.test(dialogueT)||/^(?:me lo spieghi|e quindi|vai avanti|continua|puoi approfondire)\b/.test(dialogueT));
  let barrier=-1;for(let i=0;i<recent.length;i++)if(recent[i].change)barrier=i;
  const anchor=recent.slice(barrier<0?0:barrier).reverse().find(x=>x.topic)?.topic??null;
  const contrast=classified.redirected??classified.positive.at(-1);
  const replaceTopic=(correctionCue||classified.parts.some(p=>p.suppress))&&contrast&&classified.parts.length>1;
  const firstQualified=classified.positive.filter(p=>p.intent!=='chat').length>1?classified.primary:null;
  const requestFocus=replaceTopic?contrast.t:firstQualified?firstQualified.t:classified.positive.map(p=>p.t).join(' ');
  const requestWords=requestFocus.split(' ').filter(Boolean).slice(0,80);
  const topicalQuote=classified.primary?.intent==='explain'&&/[«»“”"]/.test(input);
  const explicitTopic=matchTopic(db,requestWords,!change&&follow?anchor:null,true)||
    (topicalQuote?matchTopic(db,tokens,null):null);
  let topic=feeling?null:(explicitTopic??(!change?conversation?.topic:null)??(!change&&follow?anchor:null));
  // Weak cross-topic evidence must not send a completely unrelated
  // request down an animal conversation. An explicit prior reference is OK.
  if(topic==='animali'&&!/^animali$|\b(?:gatt[oi]|gattin[oi]|can[ei]|cagnolin[oi]|animal[ei]|veterinari[oa]|cucciol[oi]|pappagall[oi]|pesci|tartarugh?e?|conigli[oi]|cricet[oi]|pappagall[oi])\b/.test(requestFocus)&&
     !(follow&&anchor==='animali')&&!(conversation?.topic==='animali'&&conversation?.line))topic=null;
  const intent=(replaceTopic?contrast.intent:classified.primary?.intent)??'chat',rival=rivalOf(requestFocus);
  const intents=[...new Set(classified.positive.map(p=>p.intent).filter(x=>x!=='chat'))];
  const image=actionParts(classified.parts,'image',mode),search={request:null,suppressed:false};
  const comparative=!(image.suppressed&&search.suppressed)?g.GeremD28?.compare?.(requestFocus,{topic,rival}):null;
  const foreignRecall=offlineCrossChat.test(dialogueT)&&recallCue.test(dialogueT);
  const fromClarification=clarification&&followChoice.test(t)?clarification+' '+t:null;
  const recall=!complaint&&!change&&!feeling&&!social&&conversation?.mode!=='clarify'?historical(fromClarification??t,explicitTopic,exchanges):null;
  const personal=!synthetic&&g.GeremiaPersonal?.interpret(input);
  const selfIdentity=!synthetic&&g.GeremiaPersonal?.identityReply(input);
  const confirmedIdentity=personal?.fact&&['name','nickname','city','profession'].includes(personal.fact.kind);
  const topical=(!synthetic&&!feeling&&!image.request&&!search.request&&classified.positive.length===1)?g.GeremF6DPractical?.answer(input):null;
  const practical=synthetic||feeling||image.request||search.request||classified.parts.every(x=>x.suppress)?null:
   topical?.lines??(ownProject(dialogueT)?personalReading:
   /\b(?:vetr[oi]|finestre|specchi[oi])\b/.test(dialogueT)&&/\b(?:alon[ei]|pulire|pulisco)\b/.test(dialogueT)?
   ['Usa poca soluzione e asciuga subito con un panno pulito in microfibra. Evita il sole diretto: si asciuga prima che tu abbia finito.','Non inzuppare il vetro: una passata leggera e un secondo panno asciutto fanno più di tre spruzzate disperate.']:null);
  const grounded=!selfIdentity&&!synthetic&&!feeling&&!foreignRecall&&!local&&!image.request&&!search.request
    ?g.GeremF5Context?.advise(dialogueT,recent,{explicitShift:change&&!correctionCue,suppressed:classified.parts.every(x=>x.suppress)})
    :null;
  const structured=g.GeremF5BThread?.advise(input,exchanges,{synthetic,foreign:foreignRecall,
     suppressed:classified.parts.length>0&&classified.parts.every(x=>x.suppress),image:image.request,search:search.request});
  const newDiscovery=selfIdentity||structured||synthetic||foreignRecall||local||confirmedIdentity||image.request||search.request||recall?null:
    g.GeremF5BLanguage?.advise(input,{suppressed:classified.parts.length>0&&classified.parts.every(x=>x.suppress),duplicate:seen.at(-1),topics:!conversation?.line&&(!grounded||grounded.mode==='bounded')});
  const f6f=(!selfIdentity&&!local&&!confirmedIdentity&&!feeling&&!foreignRecall&&grounded?.mode!=='privacy')
    ?g.GeremF6FComprehension?.advise(input,recent,{topic,intent,change,mode,synthetic,foreign:foreignRecall,
      suppressed:classified.parts.length>0&&classified.parts.every(x=>x.suppress),image:image.request,search:search.request,
      recall:Boolean(recall),structured:Boolean(structured?.line)}):null;
  const uncertain=!f6f&&!practical&&(!newDiscovery||newDiscovery.result==='uncertain-reference')&&(!grounded||grounded.mode==='bounded')&&!conversation?.line&&!local&&!selfIdentity&&!confirmedIdentity&&!structured&&!recall&&!feeling&&!foreignRecall&&!social&&!rival&&!topic&&!image.request&&!search.request&&classified.positive.length>0;
  const repetitionStage=fc&&!change&&!correctionCue&&!synthetic&&uncertain?fc.insistence(input,recent):1;
  return {input,t,tokens,recent,last,repeat,fc,mode,classified,dialogueT,local,complaint,conversation,correctionCue,
   social,feeling,change,emptyShift,closeRequest,vaguePurpose,follow,anchor,explicitTopic,topic,intent,rival,intents,
   image,search,comparative,foreignRecall,fromClarification,recall,selfIdentity,personal,confirmedIdentity,topical,
   practical,grounded,structured,newDiscovery,f6f,uncertain,repetitionStage};
 }
 // Separate the acting draw from the legacy D16/D23 draw sequence.
 // Injectible for replay. Deterministic legacy callers keep their old draws.
 let previousBehavior,actingSeed=0x8e3398b1;
 function actRandom(){
  if(personalityRng)return personalityRng();
  if(rng===Math.random)return Math.random();
  actingSeed=(Math.imul(1664525,actingSeed)+1013904223)>>>0;
  return actingSeed/4294967296;
 }
 function respond(raw,{synthetic=false,ignored=false,allowDisruptions=true}={}){
  recover();
  const {input,delicate,t,tokens,recent,last,repeat,fc,mode,classified,dialogueT,local,complaint,conversation,
   correctionCue,social,feeling,change,emptyShift,closeRequest,vaguePurpose,follow,anchor,explicitTopic,topic,intent,rival,intents,
   image,search,comparative,foreignRecall,fromClarification,recall,selfIdentity,personal,confirmedIdentity,topical,practical,grounded,
   structured,newDiscovery,f6f,uncertain,repetitionStage}=comprehend(raw,synthetic);
  if(delicate){
   pending=!synthetic?makeExchange(input,null,false):null;
   if(!requireActualReply)commitReply(delicate);
   return {text:delicate,kind:'contextual',delay:500,behavior:'protetta',understanding:'C',responseLevel:3,decisionPath:'sensitive',mood:noMoods?'neutral':moods[6],intent:'chat',topic:null,humor:null,toolRequests:{image:null,search:null}};
  }
  // Statements about a named relation and requests for clarification
  // are narrower than a topical keyword hit. Explicit operations still win.
  const scopedFocus=!synthetic&&!local&&!selfIdentity&&!confirmedIdentity&&!feeling&&!foreignRecall&&
    !image.request&&!search.request&&!image.suppressed&&!search.suppressed&&
    g.GeremF6GContext?.focus(input,recent);
  if(scopedFocus){
   const source=scopedFocus.mode==='declaration';
   const lines=scopedFocus.lines, available=lines.filter(x=>!seen.slice(-5).includes(x));
   const pool=available.length?available:lines;
   // The unbound questions are editorial constants, while a linked
   // clarification contains a personal name and must stay out of joke history.
   const staticFocus=!source&&!g.GeremF6GContext?.claim(recent.at(-1)?.raw??recent.at(-1)?.query);
   const choice=staticFocus&&jokeHistory?.selectLegacy(lines,{rng:actRandom,category:'chiarimento-focale'});
   const text=choice?.text??pool[pick(pool.length)];
   pending=makeExchange(input,null,source);
   if(choice)pending.joke={row:choice,delivered:text};
   seen=[...seen.slice(-15),text];
   if(!requireActualReply)commitReply(text);
   return {text,kind:source?'contextual':'clarification',delay:950,behavior:'protetta',understanding:source?'A':'C',
    responseLevel:source?1:3,decisionPath:'focused-'+scopedFocus.mode,mood:noMoods?'neutral':steady??moods[1],intent:'chat',topic:null,
    continuity:source?'switch':'ordinary',humor:null,toolRequests:{image:null,search:null}};
  }
  if(!synthetic){if(social==='thanks'||social==='praise')signal(social);else{patience=Math.max(0,patience-(social==='insult'?15:repeat?10:tokens.length>20?5:1));clock=now();}}
  let kind='contextual',delay=2200,lines=[],m=mood({social,feeling,repeat:repeat||repetitionStage>=2,change,synthetic}),fallbackClarify=false,joke=null;
  const useful=Boolean(f6f?.mode==='advice'||practical||grounded?.mode==='advice'||conversation?.line||newDiscovery?.line);
  const hardRail=Boolean(synthetic||local||structured||selfIdentity||confirmedIdentity||foreignRecall||recall||feeling||image.request||search.request||
   image.suppressed||search.suppressed||grounded?.mode==='privacy'||intent==='location'||['math','external','denial','local-memory','residence','relationship','format','pause','correction'].includes(f6f?.mode));
  const behavior=g.GeremF6FPersonality.decide({protected:hardRail,mood:m,patience,repeat:repeat||repetitionStage>=2,social,
   previous:previousBehavior,specialEligible:uncertain&&allowDisruptions,collaborationEligible:useful||Boolean(topic||social)},actRandom);
  if(!hardRail)previousBehavior=behavior;
  const expressionFit=line=>g.GeremF6FExpression.rating(line,behavior,{useful});
  const thanksForm=fc&&social==='thanks'&&fc.form(input)==='ringraziamenti';
  const bareInquiry=fc&&!image.request&&!search.request&&/^(?:(?:senti|ehi|dai|geremia|per favore) )*(?:(?:mi )?(?:disegnami|disegni|trovami|trovi|cercami|cerchi))(?: per favore)?$/.test(dialogueT);
  if(fc&&!synthetic&&!emptyShift&&!closeRequest&&!vaguePurpose&&(complaint||uncertain||thanksForm)){
   // Keep the existing guarded D16 draw for genuinely unknown inputs. Form
   // fallback may compete only after stronger paths and special opportunities.
   const genericRoute=intent==='chat'&&!change&&!correctionCue&&fc.form(input)==='affermazioni'&&tokens.length<=5&&!/[?]/.test(input)&&(!grounded||grounded.mode==='bounded');
   const r=genericRoute&&!complaint?rng():.5;
   if(genericRoute&&!complaint&&allowDisruptions&&(ignored||r<.08)){kind='ignored';lines=['Visualizzato (e ignorato)'];delay=1000;}
   else if(genericRoute&&!complaint&&r>=.08&&r<.13){kind='whozap';lines=whozap;}
   else if(genericRoute&&!complaint&&allowDisruptions&&r>=.13&&r<.17){kind='long';lines=['🖕'];delay=14000;}
   else if(complaint||thanksForm||bareInquiry||repetitionStage>=2||intent!=='search'&&(!grounded||grounded.mode==='bounded')){
    joke=jokeHistory.fallback(input,{mood:m,rng,stage:repetitionStage,force:complaint?'repeat':null,expressionFit});
    if(joke){lines=[joke.text];kind='generic';delay=joke.text.length<22?950:1600;}
   }
  }
  if(lines.length&&!emptyShift&&!closeRequest&&!vaguePurpose){/* scoped F6-C fallback, never a resolved action */}
  else if(emptyShift){lines=['Cambiato argomento. Quello di prima può ritirarsi in camerino.','Cambiato argomento. Il discorso vecchio non si offende, al massimo io.','Cambiato argomento. Pagina nuova, senza dover buttare via il quaderno.'];}
  else if(closeRequest){lines=dialogueT==='lascia perdere'?['Lasciamo stare. Non tutte le domande devono finire in una riunione.']:['Va bene, mi fermo qui. È la parte del lavoro che padroneggio meglio.','D’accordo, non insisto. Avevo già alleggerito il carico.','Lasciamo stare. Non tutte le domande devono finire in una riunione.'];}
  else if(vaguePurpose&&!structured?.line){kind='clarification';lines=['A cosa ti riferisci? Mi manca il nome, non un motivo per fare il difficile.','Di quale cosa vuoi sapere l’uso? Se indovino anche quella non finiamo più.','Quale oggetto o passaggio intendi? Quel «serve» mi è arrivato senza il pezzo principale.'];}
  else if(selfIdentity){lines=[selfIdentity];}
  else if(structured?.line&&!confirmedIdentity){lines=[structured.line];}
  else if(local){lines=[local];}
  else if(f6f?.lines){lines=f6f.lines;if(f6f.mode==='clarification')kind='clarification';}
  else if(practical){lines=practical;}
  else if(confirmedIdentity){lines=[personal.fact.kind==='nickname'?'Va bene, uso il soprannome. Il nome non lo cambio.':'Ah, ecco.'];}
  else if((grounded?.mode==='privacy'||grounded?.mode==='cancel')&&grounded.line){lines=[grounded.line];}
  else if(newDiscovery&&newDiscovery.result!=='uncertain-reference'){lines=[newDiscovery.line];}
  else if(grounded&&(!recall||grounded.mode==='privacy'||grounded.mode==='cancel')){lines=[grounded.line];}
  else if(conversation?.line&&(!change||conversation.mode==='cancel')&&!foreignRecall&&!recall){lines=!f15bLiveEditorial&&conversation.mode==='alternative'&&conversation.topic&&db.map.has(conversation.topic)?[conversation.line+' '+db.map.get(conversation.topic).lines[0]]:[conversation.line];}
  else if(feeling){lines=feels[feeling];}
  else if(foreignRecall){lines=['Non apro in silenzio le altre conversazioni. Riapri quella giusta, oppure riportami il passaggio: due fascicoli, due cartelline.'];}
  else if(Array.isArray(comparative)&&comparative.length){lines=comparative;}
  else if(classified.parts.length&&classified.parts.every(x=>x.suppress)){lines=['Ricevuto: non lo faccio. Finalmente una richiesta che premia l’iniziativa sindacale.','Nessuno strumento avviato. Persino il mio zelo ha capito la negazione.'];}
  else if(social==='critique'){lines=['Quel grazie aveva il freno a mano tirato. Dimmi cosa ho mancato: non lo metto fra i complimenti.','Qui «grazie» significa il contrario. Almeno su questo, stavolta ci siamo capiti.'];}
  else if(social){lines=social==='thanks'?['Prego. Non facciamone un’abitudine.','Figurati. Anzi, figurati che io non lo ammetta.']:social==='praise'?['Lo so. Però apprezzo che tu te ne sia accorto.','Lo faccio sembrare semplice. È la parte in cui sono insopportabile.']:['Annotato. Sotto «ottimo clima sul lavoro».','Mi hai ferito. Aspetta che cerco il reparto sentimenti.'];}
  else if(rival&&(asksCmp.test(t)||comparisonBias.test(t)||!topic||intent==='creative'||intent==='search'))lines=rivals[rival];
  else if(change&&!topic)lines=['Cambiato argomento. Il vecchio lo lascio a raffreddare.'];
  else if(/\b(?:me lo hai consigliato|me l hai consigliato|me l avevi detto)\b/.test(t)&&last&&rivalOf(norm(last.text)))lines=['Ti ho detto di farlo lavorare. Mica di affezionarti.'];
  else if(recall){lines=[recall];}
  else if(intent==='location')lines=['Non ho una mappa in diretta. Almeno il mio divano so dov’è.','Dove si trova? Da questa chat non vedo indirizzi in diretta. La pigrizia invece mi è geolocalizzata.'];
  else if(intent==='search'&&!topic)lines=['La ricerca in diretta non è attiva. Prova con una parola precisa; io cerco la mia pausa.','Cerchi una cosa precisa. Io vedo la tua richiesta, non i risultati del web. Uno di noi deve aprire il browser.'];
  else if(topic==='animali'&&!/\b(?:salute|sintom\w*|malat\w*|veterinari\w*|vomit\w*|non mangia|cambiamento improvviso|sta male)\b/.test(dialogueT)){
   const cat=/(?:^|\b)(?:gatt[oi]|gattin[oi])\b/.test(dialogueT);
   const dog=/(?:^|\b)(?:can[ei]|cagnolin[oi])\b/.test(dialogueT);
   lines=g.GeremF6FExpression.animal[cat?'cat':dog?'dog':'general'];
  }
  else if(topic){const set=topics[topic], delegation=intent==='creative'&&(!f15bLiveEditorial||rival)?(creativeObjects.find(([match])=>match.test(t))?.[1]??[]):[];
   const historical=db.map.get(topic).lines;
   const reviewed=f15bLiveEditorial?[...(set?[set[1],...(extraTopics[topic]??[])]:[]),...(g.GeremF15BTopicEditorial?.reviewedOpening?.(topic,historical)??[])]:historical;
   if(tokens.includes('panna')&&set?.[2])lines=[set[2]];
   else if(reviewed.length||delegation.length)lines=[...new Set([...reviewed,...delegation])];
   else{
    // Do not withdraw topic recognition: the outer F9 engine can still
    // use its complete reviewed catalogue and a precise contextual answer.
    // This is only the unreviewed direct legacy expression path.
    kind='generic';
    lines=g.GeremF9?.editorialUnknown?.[g.GeremF9.editorialUnknownForm(dialogueT,intent==='creative'?'request':'question')]??genericPool;
   }
  }
  else if(intent==='creative')lines=creativePool;
  else if(intent==='history')lines=['Di quale persona o periodo parli? Ho il diritto di fare domande anch’io, almeno ogni tanto.','Mi chiedi chi o quando. Dammi un nome o un anno di riferimento: il mio archivio non legge nel pensiero.'];
  else if(intent==='explain')lines=['Vuoi capire come si fa. Da dove parti? Se ti rispondo «non puoi» senza saperlo, sembra che mi diverta.','Qual è il passaggio che non torna? Il mio piano A è capire; il piano B me lo tengo.'];
  else {
   const r=rng();
   if(allowDisruptions&&(ignored||r<.08)){kind='ignored';lines=['Visualizzato (e ignorato)'];delay=1000;}
   else if(r>=.08&&r<.13){kind='whozap';lines=whozap;}
   else if(allowDisruptions&&r>=.13&&r<.17){kind='long';lines=['🖕'];delay=14000;}
   else{
     const clear=!synthetic?g.GeremF5BLanguage?.unknownPrompt(input):null;
     if(clear){kind='clarification';lines=Array.isArray(clear)?clear:[clear];fallbackClarify=true;}
     else {kind='generic';lines=genericPool;}
   }
  }
  const rotation=jokeHistory&&!synthetic&&!joke&&!structured&&!local&&!selfIdentity&&!confirmedIdentity&&!feeling&&!recall&&!foreignRecall&&
    (emptyShift?'switch':closeRequest?'close':vaguePurpose&&kind==='clarification'?'purpose':
     grounded?.mode==='bounded'&&!practical&&!newDiscovery&&lines[0]===grounded.line?'bounded':
     fallbackClarify?'disambiguation':lines[0]==='Non ho una mappa in diretta. Almeno il mio divano so dov’è.'?'missing-location':
     lines[0]==='La ricerca in diretta non è attiva. Prova con una parola precisa; io cerco la mia pausa.'?'missing-search':
     lines[0]==='Di quale persona o periodo parli? Ho il diritto di fare domande anch’io, almeno ogni tanto.'?'missing-history':
     lines[0]==='Vuoi capire come si fa. Da dove parti? Se ti rispondo «non puoi» senza saperlo, sembra che mi diverta.'?'missing-explanation':null);
  if(rotation&&stylePools[rotation]&&(!f15bLiveEditorial||rotation!=='bounded'))lines=[...lines,...stylePools[rotation]];
  // These six pools contain only static, purpose-built responses. No names,
  // places, user input, or retrieved facts ever enter the diversity history.
  const cohort=f6f?.pool&&g.GeremF6FDialogueRotation?.[f6f.pool];
  if(jokeHistory&&!synthetic&&!joke&&cohort&&lines===f6f.lines){
   const variant=jokeHistory.selectLegacy([...lines,...cohort],{mood:m,rng:actRandom,category:'dialogo-f6f-'+f6f.pool,expressionFit});
   if(variant){lines=[variant.text];joke=variant;}
  }
  if(kind==='contextual')delay+=moodProfiles[m].pace;
  // Prefer mood-shaped authored lines only among equally fresh alternatives.
  // Never chop an editorial punchline or reinterpret a protected historical quote.
  // Finite editorial lines, not a Cartesian product of interchangeable punchlines.
  // For a small topic rotate least-recently-used lines after running through its archive.
  const curated=jokeHistory&&!synthetic&&topical&&!structured&&!local&&!emptyShift&&!closeRequest&&!vaguePurpose?jokeHistory.selectLegacy(lines,{mood:m,rng,category:'verificato-'+topical.id,moodMatch:noMoods?undefined:moodProfiles[m].fit,expressionFit}):null;
  if(curated){lines=[curated.text];joke=curated;}
  if(rotation&&jokeHistory){const r=jokeHistory.selectLegacy(lines,{mood:m,rng,category:'dialogo-'+rotation,moodMatch:noMoods?undefined:moodProfiles[m].fit,expressionFit});if(r){lines=[r.text];joke=r;}}
  const legacy=jokeHistory&&!synthetic&&!joke&&kind==='contextual'&&topic&&!local&&!structured&&!grounded&&!newDiscovery&&!selfIdentity&&!confirmedIdentity&&!conversation?.line&&!feeling&&!recall&&!foreignRecall&&!social
    ?jokeHistory.selectLegacy(lines,{mood:m,rng,category:topic,expressionFit}):null;
  if(legacy){lines=[legacy.text];joke=legacy;}
  const plain=Boolean(f6f||joke||rotation||emptyShift||closeRequest||vaguePurpose||feeling||social||local||structured||grounded||
   newDiscovery||practical||selfIdentity||confirmedIdentity||conversation?.line);
  const {core,text:chosen,tone}=g.GeremF6FExpression.finish(lines,{usedCores,lastRegister,comedyRegister,moodProfiles,mood:m,topic,recall,
   feeling,social,behavior:kind==='generic'&&!joke?'legacy':behavior,useful,kind,plain,tones:noMoods?[]:tones[moods.indexOf(m)],seenTones,seen,pick});
  let text=chosen;
  if(intent==='search'&&topic&&!foreignRecall&&!recall&&!comparative&&!rival)
   text='Non faccio una ricerca in diretta. '+text;
  if(!f15bLiveEditorial&&kind==='contextual'&&!synthetic&&!recall&&!foreignRecall&&intents.length>1&&classified.positive.length>1){
   const secondary=classified.positive.find(p=>p.intent!==intent&&p.intent!=='chat');
   const secondaryTopic=secondary&&matchTopic(db,secondary.t.split(' '),null);
   if(secondaryTopic&&secondaryTopic!==topic&&db.map.has(secondaryTopic)&&!['search','location','creative'].includes(secondary.intent)){
    const lines2=db.map.get(secondaryTopic).lines;
    const second=lines2.find(x=>!usedCores.includes(x))??lines2[0];
    if(second&&second!==core)text+=' '+second;
   }else if(secondary?.intent==='search')text+=' Quanto al resto: non effettuo ricerche reali.';
   else if(secondary?.intent==='creative')text+=' Per la seconda richiesta, dimmi quale risultato vuoi prima: io di straordinari non ne faccio.';
  }
  seen=[...seen.slice(-15),text];usedCores=[...usedCores.slice(-39),core];
  if(tone)seenTones=[...seenTones.slice(-5),tone];
  if(kind==='contextual'&&topic&&!recall)lastRegister=comedyRegister(core);
  pending=!synthetic?makeExchange(input,feeling?null:explicitTopic,change,correctionCue):null;
  if(pending&&!change&&conversation?.source)pending.followSource=conversation.source;
  if(pending&&joke)pending.joke={row:joke,delivered:text};
  if(pending&&!change&&!pending.topic&&conversation?.topic)pending.topic=conversation.topic;
  if(pending&&recall===AMBIGUOUS)pending.clarification=fromClarification??t;
  if(!requireActualReply)commitReply(text);
  const path=emptyShift?'grounded-switch':closeRequest?'grounded-cancel':vaguePurpose&&kind==='clarification'?'clarify':joke&&joke.group!=='legacy'?'f6c-'+joke.group:selfIdentity?'personal':structured?.mode?'thread-'+structured.mode:local?'deterministic':confirmedIdentity?'personal':f6f?'intent-'+f6f.mode:practical?(f15bLiveEditorial?'practical-legacy':'deterministic'):newDiscovery?.result&&newDiscovery.result!=='uncertain-reference'?newDiscovery.result:
      grounded?.mode?'grounded-'+grounded.mode:recall?'history':conversation?.mode?'thread-'+conversation.mode:
      feeling?'emotional':foreignRecall?'other-chat':social?'social':topic?'topic':fallbackClarify?'clarify':kind==='contextual'?'weak-intent':kind;
  const understanding=['deterministic','personal','history','thread-math','intent-math'].includes(path)?'A':
      /^(?:grounded-privacy|grounded-cancel|anchored-frame|preference-|thread-(?:answer|restatement|follow))/.test(path)?'B':
      ['topic','clarify','weak-intent'].includes(path)||path.includes('clarify')||path==='intent-clarification'?'C':path.startsWith('intent-')?'B':'D';
  const responseLevel=kind==='ignored'||kind==='long'||kind==='whozap'?6:
    joke?.group==='universal'?5:joke?.group==='form'||joke?.group==='repeat'||joke?.group==='insist'?4:
    ['deterministic','personal','thread-math','thread-fact','intent-math'].includes(path)?1:
    path==='history'||path.startsWith('thread-')||path.startsWith('grounded-')?2:
    path==='generic'?5:3;
  const humor=joke?{id:joke.id,group:joke.group,category:joke.category,concept:joke.concept??null,stage:repetitionStage}:null;
  const slowGagEligible=kind==='generic'&&intent==='chat'&&!change&&tokens.length<=5&&!/[?]/.test(input)&&(!fc||fc.form(input)==='affermazioni');
  if(typeof onDecision==='function'){
   try{onDecision(Object.freeze({normalizationChanged:t!==dialogueT,tokens:tokens.length,
     parts:classified.parts.length,intent,topic:topic??null,restricted:classified.parts.some(x=>x.suppress),
     languageMode:mode,semanticIntent:classified.primary?.semantic??null,topicEvidence:explicitTopic?'lexical':anchor&&follow?'recent':null,memoryPath:recall?'history':conversation?.mode??null,
     path,understanding,mood:m,behavior,plannedKind:kind,repeat,synthetic,responseLevel,humor}));}catch{/* telemetry never changes a reply */}
  }
  return {slowGagEligible,text,kind,delay,behavior,understanding,responseLevel,humor,decisionPath:path,contractMode:f6f?.pool??null,mood:m,intent,intents,topic,interpretationConfidence:structured?.mode==='clarify'?'incerta':structured?.mode==='math'||local||explicitTopic||recall?'alta':conversation?.mode==='clarify'?'incerta':structured||conversation?.mode||grounded||confirmedIdentity||topic?'contestuale':classified.primary?.semantic?'contestuale':'bassa',continuity:foreignRecall?'other-chat':recall?'recall':change?'switch':follow&&topic?'follow':'ordinary',toolSuppressed:{image:image.suppressed,search:search.suppressed},toolRequests:{image:image.request,search:search.request},fallback:genericPool.find(x=>!seen.includes(x))??genericPool[0]};
 }
 function makeExchange(raw,topic,change,corrected=false){
  return {query:norm(raw),raw,text:'',topic,change,corrected,requestWords:wordsOf(raw),answerWords:new Set()};
 }
 function remember(row,text){
  row.text=String(text??'').slice(0,4000);row.answerWords=wordsOf(row.text);
  exchanges.push(row);if(exchanges.length>ACTIVE_LIMIT)exchanges.shift();
 }
 function commitReply(text,{redacted=false}={}){
  if(!pending)return false;
  const row=pending;pending=null;
  clarification=typeof text==='string'&&text.includes(AMBIGUOUS)?row.clarification??null:null;
  if(redacted){remember(row,'');return true;}
  if(typeof text!=='string'||!text.trim())return false;
  if(row.joke&&row.joke.delivered===text)jokeHistory?.note(row.joke.row,jokeScope(),{persistent:jokePersistent()});
  remember(row,text);return true;
 }
 function discardPending(){pending=null;}
 function restoreRecent(messages){
  exchanges=[];pending=null;clarification=null;seen=[];usedCores=[];seenTones=[];lastRegister=null;previousBehavior=undefined;
  if(!Array.isArray(messages))return;
  function rowFor(raw){
   const t=raw.slice(0,4000),q=normalizeInput(t),rs=requestParts(t),corrected=Boolean(rs.redirected);
   const phrase=rs.redirected?.t??rs.positive.map(p=>p.t).join(' ');
   const words=phrase.split(' ').filter(Boolean).slice(0,80);
   const subject=Boolean(g.GeremF6GContext?.claim(t));
   return makeExchange(t,feelings(q)||subject?null:matchTopic(db,words,null),isShift(q)||corrected||subject,corrected);
  }
  if(messages.length&&typeof messages.at(-1)==='string'){
   // Legacy callers supplying query-only memory never create a quoted answer.
   for(const raw of messages.slice(-ACTIVE_LIMIT))if(typeof raw==='string')remember(rowFor(raw),'');
   return;
  }
  // Walk backwards only as far as the active window. Genuine user messages
  // delimit exchanges; synthetic users still delimit, but never become facts.
  // For old archives the first ordinary response is the best available seam.
  const shouldRedact=m=>m.sourceChatId!=null||['ghost','whozap','whozap-delete','diary','system','reboot','review'].includes(m.kind)||
    /^(?:GeremIA ha (?:risposto usando la memoria locale|protestato per una citazione del suo diario|commentato il ritorno)|Visualizzato \(e ignorato\))\.?$/.test(m.text);
  const backwards=[];let answer=null;
  for(let i=messages.length-1;i>=0&&backwards.length<ACTIVE_LIMIT;i--){
   const m=messages[i];if(!m||typeof m.text!=='string')continue;
   if(m.role==='user'){if(!m.synthetic&&answer)backwards.push([m.text,shouldRedact(answer)?'':answer.text]);answer=null;continue;}
   if(m.role!=='assistant'||m.synthetic||m.conversationalReply===false||
       (m.conversationalReply!==true&&!['message','program','ghost','whozap',undefined].includes(m.kind))) continue;
   if(answer?.conversationalReply!==true||m.conversationalReply===true)answer=m;
  }
  for(const [raw,text] of backwards.reverse()){const row=rowFor(raw),link=row.change?null:resolveFollow(raw,exchanges.slice(-IMMEDIATE_LIMIT));if(!row.topic&&link?.topic)row.topic=link.topic;if(link?.source)row.followSource=link.source;remember(row,text);seen=[...seen.slice(-15),text];}
 }

 return {respond,commitReply,discardPending,restoreRecent,scopedReply:raw=>{
   const recognized=g.GeremF5BThread?.allocationReply?.(raw,exchanges)??g.GeremF15ControlContext?.reply(raw,exchanges)??g.GeremF15ControlDiagnostic?.reply(raw,exchanges)??g.GeremF15ControlPractical?.reply(raw,exchanges);
   if(recognized)return recognized;
   const goal=g.GeremF15ControlGoal?.reply(raw,exchanges);
   return ['journal','price','choice','pair'].includes(goal?.kind)?goal:g.GeremF15ControlFit?.reply(raw,exchanges)??null;
  },inquiryReply:raw=>g.GeremF15ControlInquiry?.reply(raw,exchanges)??g.GeremF15ControlPlan?.reply(raw,exchanges),speechReply:raw=>g.GeremF15ControlSpeech?.reply(raw,exchanges),goalReply:raw=>g.GeremF15ControlGoal?.reply(raw,exchanges),contextReply:raw=>g.GeremF15ControlGoal?.contextReply(raw,exchanges),signal,pendingStrike,takeStrike,mathRequest:raw=>Boolean(g.GeremF5BThread?.mathRequest(raw,exchanges)),mathAdvice:raw=>g.GeremF5BThread?.advise(raw,exchanges),state:()=>({patience,exchanges:exchanges.map(({query,text,topic,change})=>({query,text,topic,change})),strikes,mood:steady})};
}
g.GeremBehavior=Object.freeze({create,comedyRegister,suppressesTool,toolRequest,semanticIntent,affirmativeAfterDenial,moods:Object.freeze(moods)});
})(globalThis);
