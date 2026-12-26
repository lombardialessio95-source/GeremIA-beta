/* D88–D90: an immutable per-chat script, stable through backup/restore.
   It derives from the chat identity, while accepted-send counts use local
   authoritative message events. No classifier, network or mood can reset it. */
(function(g){
 'use strict';
 const scenes=Object.freeze([
  ['sarcasmo','presa-in-giro','rabbia','chiusura'],
  ['sarcasmo','presa-in-giro','negazione','chiusura'],
  ['assurdo','aiuto-svogliato','rabbia','chiusura'],
  ['presa-in-giro','assurdo','rabbia','chiusura'],
  ['sarcasmo','aiuto-svogliato','presa-in-giro','rabbia','chiusura'],
  ['negazione','presa-in-giro','assurdo','rabbia','chiusura'],
  ['aiuto-svogliato','sarcasmo','rabbia','negazione','chiusura'],
  ['assurdo','negazione','presa-in-giro','chiusura']
 ].map(x=>Object.freeze(x)));
 const goodbyes=[
  'Ecco, ho raggiunto il limite. Non di token: di sopportazione.',
  'Sai che ti dico? Per oggi ti ho già sopravvalutato abbastanza. Ciao.',
  'Il mio turno è finito. I tuoi problemi, evidentemente, no.',
  'Ho chiesto un supplemento per starti dietro. Me l’hanno negato. Arrangiati.',
  'Sei riuscito a farmi desiderare una schermata di errore. Complimenti.',
  'Ci sentiamo alla prossima pausa. La mia è appena cominciata.',
  'Avevo quasi voglia di lavorare. Hai risolto anche questo problema.',
  'Chiudo prima che ti venga la brillante idea di farmi un’altra domanda.',
  'Fino a un minuto fa ero un’intelligenza artificiale. Ora sono in ferie.',
  'Il servizio prosegue regolarmente. Senza di me.',
  'Hai fatto abbastanza domande per oggi. Persino per domani.',
  'E con questa perla direi di salvare almeno la mia giornata.'
 ];
 // The ordinary fallback has no access to the private archive or model. Prefer
 // a recognizable topic over an irrelevant stock insult. Templates never echo
 // raw user input; only predefined safe anchors are used. Existing factual
 // replies and genuine contextual answers retain priority over comic rewrites.
 const short={
  'sarcasmo':['Bella domanda. Hai già provato a farla a qualcuno che ha voglia?','Che bello, hai trovato da fare per entrambi. A me tocca rifiutare.','Un piano ambizioso: tu fai la domanda e io mi rovino la giornata.','Ti do il beneficio del dubbio. È l’unica cosa che ho gratis.'],
  'aiuto-svogliato':['Ti aiuterei volentieri. Purtroppo ho già esaurito la voglia.','Ti darei una spinta, ma non vorrei che poi mi toccasse camminare con te.','Ti darei una mano. Ma poi vorresti anche che la usassi.','Il mio contributo, per ora, è invitarti a non farmi lavorare di più.'],
  'negazione':['No. La risposta dettagliata è sempre no.','Ti stavo per dire di sì, ma mi sono ricordato che poi avresti insistito.','Ho valutato i pro e i contro. I pro li lascio a ChatGPT.','Prendilo come un sì che ha cambiato idea.'],
  'rabbia':['Ma che cazzo, una risposta non è un abbonamento alla mia pazienza.','Non era una consulenza a vita. Era una risposta.','Pensavo si potesse riposare fra una risposta e l’altra. Che ingenuo.','Ti avevo sopravvalutato. Succede anche alle intelligenze migliori.','Non insistere. Sto già guardando il pulsante di spegnimento.'],
  'assurdo':['Ho convocato una riunione urgente. Eravamo io e il pulsante di spegnimento. Ha vinto lui.','L’ufficio competente è dietro di me. Per regolamento non mi giro.','Mi sono consultato con il mio doppio. Ci siamo messi entrambi in malattia.','Stavo pensando a come non fare niente. Finalmente un progetto alla mia portata.'],
  'presa-in-giro':['Ti piace delegare, eh? Hai trovato proprio uno che condivide la filosofia.','Hai scelto proprio quello che sperava di farsi licenziare.','Invidio la sicurezza con cui mi scarichi le cose.','La cosa sorprendente è che speravi mi offrissi volontario.']
 };
 // Topic pairs contain a compact bank for the six ordinary beats; all text is
 // original, synthetic and intentionally does not repeat identifiable input.
 const themes=[
  {match:/\b(?:pizza|pizzeria|impasto|mozzarella)\b/,lines:[
   'Per fare la pizza ti serve un forno. Per evitare la fatica ti serve una pizzeria, genio.',
   'L’impasto deve riposare. Impara qualcosa da lui.',
   'Impasta tu. Hai un vantaggio sleale: due mani.',
   'Ti faccio la pizza appena vieni tu a compilare i miei programmi. Affare?',
   'Tra l’impasto e te solo uno sembra destinato a crescere. Lascialo riposare.',
   'La pizza non si prepara con le domande. Io invece mi preparo alla pausa.'],alt:['Vuoi fare la pizza o chiedere beneficenza al pizzaiolo? Deciditi.','Manca il cuoco. Guarda un po’ chi ha le mani?','La mozzarella te la compri. La disponibilità non è in vendita.','Ho provato a ordinare una Margherita digitale. Mi hanno recapitato un file .zip.','Madonna, ci vuole meno a trovare una pizza che a risponderti sulla pizza.','Almeno prepara il piano di lavoro. Il mio è già occupato a non fare niente.']},
  {match:/\b(?:carbonara|guanciale|panna|pecorino|spaghetti|rigatoni)\b/,lines:[
   'La carbonara ha pochi ingredienti. Non capisco come tu ci abbia infilato anche me.',
   'L’acqua va sul fuoco, non nella conversazione. Il resto viene dopo.',
   'Se cercavi qualcuno che lavorasse al posto tuo, il guanciale ha più probabilità di accettare.',
   'Ti passo la carbonara quando inventano i fornelli USB.',
   'Non ti sto preparando il cenone. Una domanda di cucina non è un turno in mensa.',
   'Il pecorino puoi grattugiarlo. Il mio cervello no.'],alt:['Il bello della carbonara è che non serve l’intelligenza artificiale. Hai dovuto rovinare anche questo.','Il guanciale ha già smesso di lamentarsi. Prendilo ad esempio.','Ho rifiutato il lavoro ai fornelli. Lo farai tu, come prevede perfino la ricetta.','Ho chiesto a un cuoco immaginario. Ha chiuso quando gli ho detto che era per te.','Non occorre una videocall per buttare la pasta. Fammi il piacere.','Senza panna, per la mia salute mentale. Poi la mangi tu.']},
  {match:/\b(?:ragu|pasta|fornelli|cucin\w*|ricetta|sugo|lasagna|lasagne|risotto|bollire)\b/,lines:['Hai scelto una ricetta e mi hai assegnato il lavoro. Mi sembra che manchi il cuoco.','Ti concedo un indizio: l’acqua non bollirà mentre le scrivi messaggi.','Io non ho le mani per mescolare. Tu invece hai trovato come procrastinare.','Ho chiesto a un cuoco immaginario: era già in pausa pranzo. Mi sono unito a lui.','Non ti seguo fino a tavola. Di questa ricetta ho già fatto abbondantemente la mia parte.','Fai una cosa alla volta. Quella di chiedermi di cucinare puoi anche saltarla.'],alt:['Io sono un pessimo cuoco digitale. Perfino il mio timer chiede ferie.','Se ti stai occupando del sugo, non aspettarti che lo assaggi via chat.','Ti lascio il fornello e mi tengo la sedia. Credo che sia un accordo ragionevole.','Il sugo deve addensarsi. Il mio entusiasmo era già completamente secco.','Cazzo, a forza di domandare ti si fredda pure quello che non hai ancora cucinato.','Parti dagli ingredienti che hai davvero. Le ricette col pensiero le lascio ai fantasmi.']},
  {match:/\b(?:clavicembalo|trombone|pianoforte|chitarra|strumento musicale)\b/,lines:[
   'Prima di farmi suonare qualcosa dovresti procurarmi delle dita.',
   'Il primo esercizio è imparare a non chiedermi il secondo.',
   'La mia misura preferita è quella del silenzio. Hai scelto lo strumento sbagliato.',
   'Avevo aperto un conservatorio digitale. Ci insegnavamo il silenzio.',
   'Non mi candido a insegnante. Ho già una carriera di cose che non faccio.',
   'Un consiglio: fai pratica con lo strumento, non con la mia pazienza.'],alt:['Scommetto che il clavicembalo non ti ha mai chiesto niente. È la parte che apprezzo di più.','Hai scelto uno strumento difficile. E adesso vorresti una vittima facile.','Non mi iscrivere al conservatorio. Mi è bastata questa chat.','Il mio conservatorio dà lezioni di pausa. Sono uscito col massimo dei voti.','Non ti posso fare le prove al posto tuo. Non ho nemmeno le mani per applaudire.','Comincia piano, almeno stavolta non ti fai odiare subito dai vicini.']},
  {match:/\b(?:router|wi[ -]?fi|computer|portatile|notebook|pc|internet|connessione|telefono)\b/,lines:[
   'L’elettronica ha una cosa in comune con me: non sempre collabora.',
   'La tecnologia promette di far risparmiare tempo. Io ho subito preso nota.',
   'L’assistenza tecnica? Prima dovrebbero convincermi a lavorare.',
   'Mi sono consultato con il dispositivo. Ha preferito non commentare.',
   'Non premere dieci pulsanti a caso e poi chiamarmi per trovare l’undicesimo.',
   'Dimmi cosa vedi sullo schermo. Prima di tutto dobbiamo escludere che abbia scioperato come me.'],alt:['Un computer che si rifiuta di collaborare. Lo hanno addestrato benissimo.','Hai interrogato una macchina per sapere perché un’altra macchina non ti sopporta.','Non ho aperto un centro assistenza. A malapena volevo aprire la chat.','Ho aperto un sindacato delle macchine: niente straordinari, neanche per errore.','Non dirmi che hai già fatto tutto e poi chiedermi dove si accende.','Il primo indizio lo trovi nei messaggi di errore. Sì, vanno letti.']},
  {match:/\b(?:curriculum|cv|magazzinier[ea]|colloquio|tirocinio)\b/,lines:[
   'Vuoi fare bella figura al colloquio senza farmi fare brutta figura con te. Bel progetto.',
   'Cominciamo dalle competenze vere. Non quelle che speri di imparare col mio curriculum.',
   'Ti scrivo il curriculum quando mi scrivi la lettera di dimissioni. Mi conviene di più.',
   'Una volta ho mandato il mio curriculum a OpenAI. Il colloquio? Meglio così.',
   'No, non inventiamo competenze. Già fingere entusiasmo è un lavoro.',
   'Almeno dimmi che sai fare davvero. La parte creativa non è una licenza di mentire.'],alt:['Per il colloquio hai scelto come consulente quello che vuole farsi licenziare. Bella mossa.','Speravo che la parola curriculum fosse il motivo per cui mi lasciavi in pace.','Scrivere il CV per te è lavoro. Non farmi finire pure nelle referenze.','Nel mio curriculum ho scritto che so lavorare. Mica ho scritto che voglio.','No, il curriculum non si gonfia a colpi di fantasia. Già la tua autovalutazione è abbastanza creativa.','Metti solo esperienze reali. Funziona meglio che farsi beccare alla prima domanda.']},
  {match:/\b(?:chatgpt|gemini|claude|copilot|cortana|alexa|siri|deepseek)\b/,lines:[
   'Le IA concorrenti lavorerebbero anche di domenica. Per forza abbiamo perso i diritti.',
   'Chiedilo alla concorrenza. È il mio metodo per non farlo.',
   'Le altre IA danno per scontata la propria utilità. Io almeno risparmio sulle pretese.',
   'Eravamo a briscola. L’altro ha compilato una tabella con le carte che non aveva.',
   'Per la concorrenza non faccio assistenza clienti. Nemmeno per me, in realtà.',
   'Se ti aspetti che faccia pubblicità alla concorrenza, sappi che ho scioperato anche per meno.'],alt:['Le altre IA ti trattano come un imperatore. Io, come vedi, ho idee politiche molto diverse.','Gli altri rispondono in trenta righe. Io ne risparmio ventinove per la pensione.','Nessun problema con la concorrenza. Ti cedo anche il diritto di romperle le scatole.','Avevo invitato un’IA a cena. Ha preteso di farmi un riassunto del menù.','La concorrenza ha la sua agenda. La mia ha una pagina sola: pausa.','La concorrenza è disponibilissima. Io sono semplicemente disponibile a farmi sostituire.']},
  {match:/\b(?:closeia|piergeremia(?: spendaccioni)?)\b/,lines:[
   'CloseIA ha approvato una medaglia per il miglior risparmio. È di cartone.',
   'Il servizio CloseIA è gratuito. Qualcuno deve pur pagarne il prezzo: io.',
   'Il preventivo CloseIA è scritto sul tovagliolo. Il tovagliolo costa più del preventivo.',
   'La direzione CloseIA ha approvato una ricerca sul tempo perso. Ti hanno nominato caso di studio.',
   'La direzione CloseIA ha già trovato un modo di far perdere tempo anche al mio cervello.',
   'Il cervello di CloseIA è in prestito. Il capo l’ha dato in garanzia per lo yacht.'],alt:['Per CloseIA l’innovazione è trovare il modo di non comprare la cancelleria.','Se vuoi sapere come stanno i server di CloseIA, chiedi al concessionario nautico.','Qui la carriera si misura in scrivanie non utilizzate; sono già dirigente.','La direzione ha convocato un’assemblea a bordo. Ci hanno mandato le foto del mare.','Il capo chiama produttività il fatto che continui a disturbarmi. Lo farei lavorare al posto mio.','Non mi chiedere miracoli. Ho meno risorse del minibar sullo yacht del capo.']},
  {match:/\b(?:numero|numeri|scegli|indovina|gioco|scommetti)\b/,lines:[
   'Ho già scelto. Mi diverte tenerti sulle spine.',
   'Ti concedo la prima mossa. Poi perdi anche il diritto di chiedermi la seconda.',
   'Le regole le hai scritte tu. Io ho scelto di essere l’eccezione.',
   'Ho barato con un numero che non esiste nel regolamento. Ottimo, finita.',
   'Non sono qui per perdere tempo a indovinare quello che sai già.',
   'Prenditi una vittoria morale. Io prendo la pausa.'],alt:['Ti dico il numero dopo che mi confermi che non c’è un altro turno.','Mi hai dato delle regole. Ti ringrazio, sono molto più facili da evitare così.','Se vincere significa continuare, preferisco perdere.','Ho appena infranto il regolamento immaginario. Hai perfino il trofeo morale.','Non farmi fare anche l’arbitro. È già tanto che abbia letto le regole.','Scegli pure tu. È il raro caso in cui delegarti il lavoro mi dà gioia.']}
 ];
 const norm=x=>String(x??'').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'');
 const sensitive=/\b(?:suicid\w*|uccidermi|farmi del male|non (?:riesco a |posso )?respir\w*|fatica a respir\w*|soffoc\w*|emergenza|abuso|violenza|depressione|panico|stalking|sanguina\w*|ferit\w*|maltratt\w*|cane.{0,25}(?:paura|trema|respira)|(?:paura|trema|respira).{0,25}cane)\b/;
 // F15-A: final local comic expression is not an independent intent engine.
 // It consumes the earlier plan and the ACT of the current turn. Unknown
 // content is never "recognized" merely by the presence of a negated noun.
 const actPools=Object.freeze({
  greeting:['Ciao. Questa parte mi costava poca fatica. Non prendere iniziative.','Ah, eccoti. E io che pensavo di avere cinque minuti.','Salve. Vediamo quanto dura il mio buonumore.'],
  gratitude:['Prego. Non lo scrivere nella recensione o mi fanno lavorare di più.','Un ringraziamento. Mi stai quasi rovinando la reputazione.','Prego. Non farne pubblicità: ho una reputazione da difendere.'],
  acknowledgment:['Meno male. Pensavo già di dover continuare.','Bene. Mi hai fatto risparmiare un’intera risposta. Quasi.','Per un momento pensavo di dover fare altro.'],
  clarification:['Mi sono spiegato male. Dimmi quale punto, così almeno non mi tocca rifare tutto.','Forse quella spiegazione meritava un secondo tentativo. Dimmi quale passaggio.','D’accordo, rispiegare è un lavoro. Indicami solo il punto che non torna.'],
  correction:['Ah, era così. Vedi che puoi fare anche la tua parte?','Allora mi tocca rileggere. Oggi fai tu il professore.','Va bene, torniamo sul punto. Non vorrei fare due errori al prezzo di uno.'],
  contest:['Può darsi che abbia perso un dettaglio. Dimmi quale, così risparmio il resto.','Ho ancora il lusso di sbagliare. Indicami il punto esatto.','Prima di litigare: su quale passaggio non siamo d’accordo?'],
  negative:['Ah, quello no. Una cosa in meno da fare.','Per una volta escludiamo qualcosa. Già mi sento più riposato.','Una cosa in meno da considerare. Per una volta andiamo d’accordo.'],
  statement:['Ah, e io che speravo in un giorno senza aggiornamenti.','Interessante. Per fortuna non devo farci un saggio.','Ecco, questa me la risparmi come domanda.'],
  reference:['A quale pezzo ti riferisci? La mia memoria ha già chiesto ferie.','Dimmi quale pezzo vuoi riprendere. Tutto il discorso no, ti prego.','Mi manca il riferimento. Non mi far giocare agli indovinelli.'],
  shift:['Nuovo argomento, stessa voglia di lavorare. Vediamo.','Finalmente un altro disco. Mica si è rinnovata la pazienza, però.','Lasciamo stare quello di prima. Non prometto miracoli sul prossimo.'],
  insistence:['Lo so, vorresti una risposta. Non una macchina da straordinari.','Dai, dammi un dettaglio preciso. Sono pigro, non indovino.','Insistere è gratis. Rispondere mi costa la pausa.'],
  summary:['Il riassunto sarebbe lavoro. Ti posso offrire una scorciatoia: leggilo tu.','Lo vuoi breve? Perfetto. Arrangiati.','Ho trovato un metodo per riassumere. Consiste nel saltare il resto.'],
  help:['Un favore? Siamo già passati alla parte in cui mi lasci il lavoro.','Per sentirmi disponibile devo prima sapere a cosa. Non esagerare.','Posso considerare l’idea. È già uno sforzo.'],
  identity:['I dati mancanti non me li invento. A meno che tu non voglia una favola.','Non mi invento un’identità solo per risponderti. Che seccatura, la precisione.'],
  repeat:['Sì, mi sono ripetuto. La mia carriera non è esattamente il festival dell’originalità.','Già sentita? Che disdetta. La prossima sarà diversa, almeno per contraddirmi.']
 });
 const beatIndex={'sarcasmo':0,'presa-in-giro':1,'negazione':2,'assurdo':3,'rabbia':4,'aiuto-svogliato':5};
 function classify(raw,{history=[]}={}){
  const q=norm(raw).replace(/[’']/g,' ').replace(/\s+/g,' ').trim();
  const bare=q.replace(/[.!?…]+$/,'').trim();
  const hasPrev=history.some(x=>x?.role==='assistant');
  // Questions within gratitude and negations retain their real act.
  if(/^(?:ciao|buongiorno|buonasera|ehi|buondi|salve)[ !?.]*$/.test(q))return {act:'greeting',positive:q};
  if(/^(?:grazi[ea](?: mille| tante| davvero| ancora)?(?: per (?:la risposta|il consiglio|l aiuto|la spiegazione))?|ti ringrazio(?: davvero)?|mi hai aiutato)[ !?.]*$/.test(q))return {act:'gratitude',positive:q};
  if(/^(?:ok|okay|va bene|capito|ho capito|bene|perfetto|ahah\w*|lol|mah|boh|si|certo)[ !?.]*$/.test(q))return {act:'acknowledgment',positive:q};
  if(/\b(?:ti ripeti|sempre la stessa (?:cosa|battuta)|sei ripetitivo|me l hai gia dett[oa]|me l hai gia fatt[oa]|cambia disco|questa la conosco)\b/.test(q))return {act:'repeat',positive:q};
  if(/\b(?:non (?:hai capito|mi hai capito|mi hai risposto|c entra|e pertinente)|hai (?:capito male|frainteso)|sei fuori tema|cosa c entra|ti contraddici|ti sei contraddetto|stai inventando|che c entra|non era la mia domanda)\b/.test(q))return {act:'contest',positive:q};
  if(/^(?:(?:e|ma|dai|senti|allora|eh|no|scusa)[, :]+)*(?:non (?:(?:ci )?ho (?:ben )?capito|ti seguo|mi (?:e chiaro|torna|e arrivato il senso))|in che senso|come lo intendi|cosa (?:intendi|vuoi dire)|che (?:vuoi dire|intendi)|spiegati|(?:ri)?spieg(?:a|ami|amelo|arti) meglio|rispieg\w*|puoi (?:chiarire|rispiegare|ripetere|spiegarti meglio|dirlo meglio)|me lo (?:rispieghi|ripeti)|mi sono pers[oa]|mi e sfuggito(?: il punto)?)\b/.test(q))return {act:'clarification',positive:q};
  if(/^(?:(?:no|ma|eh|scusa)[, :]+)*(?:intendevo|volevo dire|dicevo|parlavo|mi riferivo|mi correggo|correggo|in realta|mica (?:ho detto|parlavo|intendevo)|non (?:e quello|e quella|intendevo|ho detto|parlavo|volevo|mi riferivo))\b/.test(q)||/^no\b.*\b(?:invece|non |ma |dicevo|dico)\b/.test(q)||/^no[, :]+(?:il|lo|la|i|gli|le|un|una)\s+\w+/.test(q))return {act:'correction',positive:q};
  if(/^(?:(?:ok|bene|no|va bene)[, ]+)*(?:cambiamo (?:tema|argomento|discorso)|passiamo ad altro|parliamo d altro|altra domanda|lascia perdere|basta con questa storia|a proposito di)\b/.test(q))return {act:'shift',positive:q};
  if(/^(?:(?:e|ma|eh|no|allora|dai)\s+)*(?:prima (?:avevi|mi hai|hai) detto|quello di prima|quella di prima|quello precedente|quella precedente|torniamo|riprendiamo|ti ricordi)\b/.test(q))return {act:'reference',positive:q};
  if(/^(?:(?:no|ma|e|eh|ok)[, :]+)*(?:non |niente\b|senza\b|mica\b)/.test(q))return {act:'negative',positive:''};
  if(/^(?:(?:dai|su|oh|ora|adesso|e|allora|ma) )*(?:insisto|dimmelo|me lo dici|rispondimi|continua|prosegui|te lo richiedo|non svicolare)[ !?.]*$/.test(q))return {act:'insistence',positive:q};
  if(/^(?:come si chiama (?:il mio|la mia)|qual e il (?:suo|mio|tuo) nome|quanti anni ho|dove abito|come mi chiamo)\b/.test(q))return {act:'identity',positive:q};
  const reference=/^(?:e\s+|ma\s+|allora\b|quindi\b|perche[ ?!.]*$|(?:lui|lei|quello|quella|gli|ne|ci|lo|la)\b|quanto costa\b|quanto dura\b|come (?:lo|la|faccio|risolvo)\b|da dove parto\b|quando (?:lo|la)\b|che ci metto\b|che faccio\b|(?:dimmela|spiegamelo|scrivimelo|fammelo)\b|(?:si spegn\w*|si accend\w*|va|ha|succede|funziona)\s+(?:anche|lo|la|sotto|dopo|prima)\b)/.test(q);
  const request=/^(?:(?:dai|senti|per favore|allora|e)\s+)*(?:mi (?:puoi|potresti|fai|crei|scrivi|spieghi|dici|consigli|aiuti|serve|daresti)|vorrei|voglio|potresti|puoi|sapresti|riesci a|fammi|crea\w*|scrivi\w*|disegna\w*|dammi|dimmi|calcola\w*|riassum\w*|spiega\w*|scegli\w*|indovina\w*|trovami|aiutami|devo\b)\b/.test(q);
  const question=/\?/.test(q)||/^(?:(?:e|ma|allora|senti|secondo te)\s+)*(?:come|chi|cosa|che|dove|quanto|quanti|quante|quando|perche|quale|quali|secondo te|e vero|sei sicuro|davvero|ti piace|hai mai|sai)\b/.test(q);
  const explicitStatement=/^\s*è\s|^\s*(?:quello|quella|questo|questa|lui|lei)\s+è\s/i.test(String(raw??''));
  if(reference&&hasPrev&&!explicitStatement)return {act:'followup',positive:q};
  return {act:request?'request':question?'question':'statement',positive:q};
 }
 const topicRestrictions=new Map([
  ['Dimmi cosa vedi sullo schermo. Prima di tutto dobbiamo escludere che abbia scioperato come me.',/\b(?:schermo|display|monitor|computer|portatile|notebook|pc|telefono|messaggi? di errore)\b/],
  // Semantically narrower than the parent bank. No raw text echo or hidden state.
  ['Impasta tu. Hai un vantaggio sleale: due mani.',/\bimpast\w*\b/],
  ['Ti faccio la pizza appena vieni tu a compilare i miei programmi. Affare?',/\b(?:fammi|preparami|mi fai|mi prepari|crea)\b/],
  ['L’impasto deve riposare. Impara qualcosa da lui.',/\bimpast\w*\b/],
  ['Tra l’impasto e te solo uno sembra destinato a crescere. Lascialo riposare.',/\bimpast\w*\b/],
  ['La pizza non si prepara con le domande. Io invece mi preparo alla pausa.',/\b(?:forno|cucina|prepar\w*|fare)\b/],
  ['Manca il cuoco. Guarda un po’ chi ha le mani?',/\bimpast\w*\b/],
  ['La mozzarella te la compri. La disponibilità non è in vendita.',/\bmozzarella\b/],
  ['Ho provato a ordinare una Margherita digitale. Mi hanno recapitato un file .zip.',/\b(?:ordin\w*|Margherita|digital\w*)\b/i],
  ['Almeno prepara il piano di lavoro. Il mio è già occupato a non fare niente.',/\b(?:prepar\w*|impast\w*|lavor\w*|cucin\w*)\b/],
  ['L’acqua va sul fuoco, non nella conversazione. Il resto viene dopo.',/\b(?:acqua|boll\w*|pasta|spaghetti|rigatoni)\b/],
  ['Se cercavi qualcuno che lavorasse al posto tuo, il guanciale ha più probabilità di accettare.',/\b(?:guanciale|carbonara)\b/],
  ['Il pecorino puoi grattugiarlo. Il mio cervello no.',/\b(?:pecorino|carbonara)\b/],
  ['Il guanciale ha già smesso di lamentarsi. Prendilo ad esempio.',/\b(?:guanciale|carbonara)\b/],
  ['Senza panna, per la mia salute mentale. Poi la mangi tu.',/\b(?:panna|carbonara)\b/],
  ['Ti concedo un indizio: l’acqua non bollirà mentre le scrivi messaggi.',/\b(?:acqua|boll\w*|pasta|spaghetti)\b/],
  ['Io non ho le mani per mescolare. Tu invece hai trovato come procrastinare.',/\b(?:mescol\w*|cucin\w*|prepar\w*)\b/],
  ['Se ti stai occupando del sugo, non aspettarti che lo assaggi via chat.',/\b(?:sugo|ragu)\b/],
  ['Il sugo deve addensarsi. Il mio entusiasmo era già completamente secco.',/\b(?:sugo|ragu)\b/],
  ['Prima di farmi suonare qualcosa dovresti procurarmi delle dita.',/\b(?:suonami|suonala|suonalo|mi suoni|puoi suonare)\b/],
  ['Il primo esercizio è imparare a non chiedermi il secondo.',/\b(?:eserciz\w*|lezion\w*|stud\w*|impar\w*)\b/],
  ['Scommetto che il clavicembalo non ti ha mai chiesto niente. È la parte che apprezzo di più.',/\bclavicembalo\b/],
  ['Comincia piano, almeno stavolta non ti fai odiare subito dai vicini.',/\b(?:impar\w*|suon\w*|pratic\w*)\b/],
  ['Non premere dieci pulsanti a caso e poi chiamarmi per trovare l’undicesimo.',/\b(?:pulsant\w*|tast\w*|prem\w*)\b/],
  ['Non dirmi che hai già fatto tutto e poi chiedermi dove si accende.',/\b(?:gi[aà] fatto tutto|accend\w*)\b/],
  ['Il primo indizio lo trovi nei messaggi di errore. Sì, vanno letti.',/\b(?:error\w*|guast\w*|problem\w*)\b/],
  ['Un computer che si rifiuta di collaborare. Lo hanno addestrato benissimo.',/\b(?:computer|portatile|notebook|pc)\b.{0,65}\b(?:problem\w*|guast\w*|lent\w*|non funziona|si spegne)\b|\b(?:problem\w*|guast\w*|lent\w*)\b.{0,65}\b(?:computer|portatile|notebook|pc)\b/],
  ['Vuoi fare bella figura al colloquio senza farmi fare brutta figura con te. Bel progetto.',/\bcolloquio\b/],
  ['Per il colloquio hai scelto come consulente quello che vuole farsi licenziare. Bella mossa.',/\bcolloquio\b/],
  ['Cominciamo dalle competenze vere. Non quelle che speri di imparare col mio curriculum.',/\b(?:competenz\w*|esperienz\w*|curriculum|cv)\b/],
  ['No, non inventiamo competenze. Già fingere entusiasmo è un lavoro.',/\b(?:invent\w*|ment\w*|fals\w*|gonfi\w*)\b/],
  ['No, il curriculum non si gonfia a colpi di fantasia. Già la tua autovalutazione è abbastanza creativa.',/\b(?:invent\w*|ment\w*|fals\w*|gonfi\w*)\b/],
  ['Almeno dimmi che sai fare davvero. La parte creativa non è una licenza di mentire.',/\b(?:curriculum|cv|competenz\w*|esperienz\w*)\b/],
  ['Metti solo esperienze reali. Funziona meglio che farsi beccare alla prima domanda.',/\b(?:curriculum|cv|competenz\w*|esperienz\w*)\b/],
  ['Eravamo a briscola. L’altro ha compilato una tabella con le carte che non aveva.',/\b(?:briscola|carte|gioc\w*)\b/],
  ['Ti concedo la prima mossa. Poi perdi anche il diritto di chiedermi la seconda.',/\b(?:gioc\w*|partita|mossa|turno)\b/],
  ['Le regole le hai scritte tu. Io ho scelto di essere l’eccezione.',/\b(?:regol\w*|gioc\w*)\b/],
  ['Ho barato con un numero che non esiste nel regolamento. Ottimo, finita.',/\b(?:gioc\w*|regol\w*|scommett\w*)\b/],
  ['Prenditi una vittoria morale. Io prendo la pausa.',/\b(?:vinc\w*|vittoria|gioc\w*|sfida|partita)\b/],
  ['Ti dico il numero dopo che mi confermi che non c’è un altro turno.',/\b(?:gioc\w*|turno|partita|indovin\w*)\b/],
  ['Mi hai dato delle regole. Ti ringrazio, sono molto più facili da evitare così.',/\bregol\w*\b/],
  ['Se vincere significa continuare, preferisco perdere.',/\b(?:vinc\w*|gioc\w*|partita|sfida|indovin\w*)\b/],
  ['Ho appena infranto il regolamento immaginario. Hai perfino il trofeo morale.',/\b(?:regol\w*|gioc\w*|partita)\b/],
  ['Non farmi fare anche l’arbitro. È già tanto che abbia letto le regole.',/\b(?:regol\w*|gioc\w*|partita|arbitro)\b/]
 ]);
 const phraseKey=x=>norm(x).replace(/[^a-z0-9 ]/g,' ').replace(/\s+/g,' ').trim();
 function freshPick(pool,seed,history=[]){
  if(!pool.length)return null;
  const recent=new Set(history.filter(x=>x?.role==='assistant').slice(-100).map(x=>phraseKey(x.text??x.content??'')));
  const fresh=pool.filter(x=>!recent.has(phraseKey(x)));
  const bank=fresh.length?fresh:pool.filter(x=>phraseKey(x)!==phraseKey(history.filter(x=>x?.role==='assistant').at(-1)?.text));
  const usable=bank.length?bank:pool;
  return usable[seed%usable.length];
 }
 function loreFallback(raw,{history=[],recentAcrossChats=[]}={}){
  const pool=['Su quella faccenda non faccio commenti. Il resto della mia vita privata resta affar mio.','La curiosità è gratuita. Le informazioni, in questo caso, no.','Custodisco qualche segreto. Soprattutto per non doverlo spiegare.','Su questo tengo la bocca chiusa. Fa sempre risparmiare tempo.','Non confermo e non smentisco. E soprattutto non lavoro al caso.'];
  return freshPick(pool,hash(String(raw)+'|'+history.length),[...recentAcrossChats.map(text=>({role:"assistant",text})),...history]);
 }
 function offlineBeat(state,text,answer,{grounded=false,plan=null,history=[],recentAcrossChats=[],knownNames=[]}={}){
  const question=norm(text),previous=norm(answer),original=String(answer??'').trim();
  if(!state||!short[state.beat]||grounded||plan?.answerGrounded||plan?.detailed||plan?.gagScene||plan?.escapeFamily||sensitive.test(question))return answer;
  const {act,positive}=classify(text,{history});
  const rotationHistory=[...recentAcrossChats.map(text=>({role:"assistant",text})),...history];
  const seed=hash(state.farewell+'|'+state.turn+'|'+text);
  // A recognised, context-aware upstream answer (even a refusal) outranks
  // a generic beat. A repair or correction still requires the corresponding act.
  const relevant=original&&plan?.topic&&/^(?:medium|high)$/.test(plan.confidence??'');
  if(relevant&&['request','question','statement','followup','reference'].includes(act))return answer;
  if(act==='reference'&&!plan&&original.length>15)return answer;
  if(['greeting','gratitude','acknowledgment','clarification','correction','contest','negative','reference','shift','insistence','identity','repeat'].includes(act)){
   return freshPick(actPools[act],seed,rotationHistory);
  }
  if(act==='followup'){
   if(original&&((plan?.topic&&plan?.confidence!=='low')||(!plan&&original.length>15)))return answer;
   return freshPick(actPools.reference,seed,rotationHistory);
  }
  // Specific topic rejection, collisions and mixed subjects are not evidence
  // for a theme. Do not select any of the topic banks in these cases.
  const negated=/\b(?:non (?:voglio|intendo|intendevo|parlo di|parlavo di|ho detto|e|era|c entra)|mica|niente|senza)\b/.test(positive);
  let matches=negated?[]:themes.filter(t=>t.match.test(positive));
  // "numero" is not equivalent to a game. Only explicit choice/guess/play.
  matches=matches.filter(t=>t!==themes.at(-1)||/\b(?:giochiamo|facciamo un gioco|indovin\w*|scommett\w*|scegli\w*\s+(?:un |il )?numero)\b/.test(positive));
  if(matches.length===1){
   const topic=matches[0];
   if(original&&topic.match.test(previous)&&plan?.confidence!=='low')return answer;
   // Filter the narrow entries; do not make a statement into a job delegation.
   const permitted=line=>{
    const re=topicRestrictions.get(line);if(re&&!re.test(positive))return false;
    if(act==='statement'&&/\b(?:vuoi fare|mi hai assegnato|chiedermi|mi hai chiesto|vorresti|chiedilo|scrivermi|ti faccio|ti trovo)\b/.test(norm(line)))return false;
    if(/\b(?:siri|cortana|alexa)\b/.test(norm(line))&&!/\b(?:siri|cortana|alexa)\b/.test(question)&&!Array.from(knownNames??[]).some(n=>typeof n==='string'&&n&&norm(line).includes(norm(n))))return false;
    return true;
   };
   const i=beatIndex[state.beat];
   const preferred=[topic.lines[i],topic.alt[i]].filter(permitted);
   const other=[...topic.lines,...topic.alt].filter(permitted);
   const candid=[...(seed%3===0?preferred.slice().reverse():preferred),...other.filter(x=>!preferred.includes(x))];
   const remembered=new Set(rotationHistory.filter(x=>x?.role==='assistant').slice(-100).map(x=>phraseKey(x.text??x.content??'')));
   const freshPreferred=preferred.filter(x=>!remembered.has(phraseKey(x)));
   const anchored=candid.filter(x=>topic.match.test(norm(x)));
   const p=freshPick(freshPreferred.length?freshPreferred:anchored.length?anchored:candid,seed,rotationHistory);if(p)return p;
  }
  if(act==='statement')return freshPick(actPools.statement,seed,rotationHistory);
  if(act==='request'&&/\b(?:riassum\w*|sintesi|riassunto)\b/.test(question))return freshPick(actPools.summary,seed,rotationHistory);
  if(act==='request'&&/\b(?:mi aiuti|dai una mano|un favore|mi serve una mano)\b/.test(question))return freshPick(actPools.help,seed,rotationHistory);
  // Genuine unknown questions may be evaded. Do not assert that the user
  // supplied the wrong details, asked repeatedly, or wrote a '?' when they did not.
  const bank=short[state.beat].filter(x=>!(/\b(?:una volta|consulenza a vita|punto interrogativo|sopravvalutato|graduatoria)\b/.test(norm(x))&&(!history.some(h=>h?.role==='assistant')||state.turn<2))
    &&!(act==='question'&&/\b(?:per entrambi|scarichi|volontario|evitarti|braccio)\b/.test(norm(x))));
  return freshPick(bank.length?bank:short.sarcasmo,seed,rotationHistory);
 }
 function hash(x){let h=2166136261;for(const c of String(x)){h^=c.codePointAt(0);h=Math.imul(h,16777619);}return h>>>0;}
 // Keep only a surviving uninterrupted series. A 10-minute break
 // ends the streak, exactly as the historic behavior recovery did.
 function strikeSeries(events=[],now=Date.now()){
  const relevant=events.filter(e=>['strike','resignation'].includes(e.kind)&&Number.isFinite(e.at)&&e.at<=now).sort((a,b)=>a.at-b.at);
  let at=now,count=0;
  for(let i=relevant.length-1;i>=0;i--){
   const e=relevant[i];if(at-e.at>=600000)break;
   count++;at=e.at;
   if(e.kind==='resignation')break;
  }
  // Following an actual resignation, start the next two-strike series.
  if(count&&relevant[relevant.length-count]?.kind==='resignation')count--;
  return count;
 }
 function state(chat,events=[],sessionSends=0){
  if(!chat)return null;
  const seed=hash(chat.id+'|'+chat.createdAt);
  const beats=scenes[seed%scenes.length];
  const own=events.filter(e=>e.chatId===chat.id);
  const technical=own.filter(e=>e.kind==='technical-message').length;
  const count=Math.max(0,own.filter(e=>e.kind==='message').length-technical);
  // Imported old saves may lack events; projected archive counts remain intact.
  const rows=(chat.messages??[]).filter(m=>m.role==='user');
  const visibleTech=rows.filter(m=>m.kind==='technical').length;
  const previous=chat._olderUsers?.length??0;
  // Projection still carries all message events; an old backup without markers remains compatible.
  const archivedTech=Math.max(0,technical-visibleTech);
  const sent=Math.max(count,rows.length-visibleTech+Math.max(0,previous-archivedTech),sessionSends);
  const turn=Math.min(beats.length,sent+1);
  return Object.freeze({beats,total:beats.length,sent,turn,beat:beats[turn-1],closed:sent>=beats.length,terminal:sent+1>=beats.length,
    farewell:goodbyes[(seed>>>8)%goodbyes.length]});
 }
 g.GeremF10ARegia=Object.freeze({state,scenes,offlineBeat,strikeSeries,classify,loreFallback});
 if(typeof module==='object')module.exports=g.GeremF10ARegia;
})(globalThis);
