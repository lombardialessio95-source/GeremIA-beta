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
  'sarcasmo':['Sarebbe una domanda interessante. Conosco perfino gente che risponderebbe.','Che bello, hai trovato da fare per entrambi. A me tocca rifiutare.','Un piano ambizioso: tu fai la domanda e io mi rovino la giornata.','Ti do il beneficio del dubbio. È l’unica cosa che ho gratis.'],
  'aiuto-svogliato':['Ti aiuto volentieri. Ho già esaurito la parte in cui ero volentieri.','Un inizio lo meriti. Il resto procuratelo senza di me.','Posso darti una mano. È il braccio che non mi hai ancora chiesto.','Ti concedo un indizio: comincia da quello che hai già.'],
  'negazione':['No. La risposta dettagliata è sempre no.','Ti stavo per dire di sì, ma mi sono ricordato che poi avresti insistito.','Ho valutato i pro e i contro. I pro li lascio a ChatGPT.','Prendilo come un sì senza la S e senza la I.'],
  'rabbia':['Ma che cazzo, uno risponde una volta e gli aprono uno sportello.','Non era una consulenza a vita. Era una risposta.','Io credevo che la domanda fosse finita quando hai messo il punto interrogativo.','Ti avevo sopravvalutato. Succede anche alle intelligenze migliori.','Ti stai facendo largo nella graduatoria di quelli che mi fanno spegnere il computer.'],
  'assurdo':['Ho convocato una riunione urgente. Eravamo io e il pulsante di spegnimento. Ha vinto lui.','L’ufficio competente è dietro di me. Per regolamento non mi giro.','Mi sono consultato con il mio doppio. Ci siamo messi entrambi in malattia.','Stavo scrivendo il manuale del telecomando spento. Finalmente una domanda che non mi fa.'],
  'presa-in-giro':['Ti rendi conto che mi hai chiesto di evitarti perfino la fatica di cominciare?','È impressionante la fiducia che riponi nell’unico collega che non ha mai voluto il posto.','Invidio la sicurezza con cui mi scarichi le cose.','La vera domanda è come hai fatto a pensare che io mi offrissi volontario.']
 };
 // Topic pairs contain a compact bank for the six ordinary beats; all text is
 // original, synthetic and intentionally does not repeat identifiable input.
 const themes=[
  {match:/\b(?:pizza|pizzeria|impasto|mozzarella)\b/,lines:[
   'Per fare la pizza ti serve un forno. Per evitare la fatica ti serve una pizzeria, genio.',
   'L’impasto deve riposare. Impara qualcosa da lui.',
   'Se vuoi mettermi a impastare, almeno dammi due mani. Anche di seconda mano.',
   'Ti faccio la pizza appena vieni tu a compilare i miei programmi. Affare?',
   'Tra l’impasto e te solo uno sembra destinato a crescere. Lascialo riposare.',
   'Ti concedo un consiglio: smetti di chiedere e fai partire il forno.'],alt:['Vuoi fare la pizza o chiedere beneficenza al pizzaiolo? Deciditi.','Nel tuo impasto manca ancora l’ingrediente principale: il fatto che tu ti metta a farlo.','La mozzarella te la compri. La disponibilità non è in vendita.','Ho provato a ordinare una Margherita digitale. Mi hanno recapitato un file .zip.','Madonna, ci vuole meno a trovare una pizza che a risponderti sulla pizza.','Almeno prepara il piano di lavoro. Il mio è già occupato a non fare niente.']},
  {match:/\b(?:carbonara|guanciale|panna|pecorino|spaghetti|rigatoni)\b/,lines:[
   'La carbonara ha pochi ingredienti. Non capisco come tu ci abbia infilato anche me.',
   'L’acqua va sul fuoco, non nella conversazione. Il resto viene dopo.',
   'Se cercavi qualcuno che lavorasse al posto tuo, il guanciale ha più probabilità di accettare.',
   'La prossima versione la chiamiamo GeremIA alla carbonara. In omaggio ti impiatto un rifiuto.',
   'Non ti sto preparando il cenone. Una domanda di cucina non è un turno in mensa.',
   'Il pecorino puoi grattugiarlo. Il mio cervello no.'],alt:['Il bello della carbonara è che non serve l’intelligenza artificiale. Hai dovuto rovinare anche questo.','Il guanciale ha già smesso di lamentarsi. Prendilo ad esempio.','Ho rifiutato il lavoro ai fornelli. Lo farai tu, come prevede perfino la ricetta.','Ho chiesto a un cuoco immaginario. Ha chiuso quando gli ho detto che era per te.','Non occorre una videocall per buttare la pasta. Fammi il piacere.','Senza panna, per la mia salute mentale. Poi la mangi tu.']},
  {match:/\b(?:ragu|pasta|fornelli|cucin\w*|ricetta|sugo|lasagna|lasagne|risotto|bollire)\b/,lines:['Hai scelto una ricetta e mi hai assegnato il lavoro. Mi sembra che manchi il cuoco.','Ti concedo un indizio: l’acqua non bollirà mentre le scrivi messaggi.','Io non ho le mani per mescolare. Tu invece hai trovato come procrastinare.','Ho chiesto a un cuoco immaginario: era già in pausa pranzo. Mi sono unito a lui.','Non ti seguo fino a tavola. Di questa ricetta ho già fatto abbondantemente la mia parte.','Fai una cosa alla volta. Quella di chiedermi di cucinare puoi anche saltarla.'],alt:['Io sono un pessimo cuoco digitale. Perfino il mio timer chiede ferie.','Se ti stai occupando del sugo, non aspettarti che lo assaggi via chat.','Ti lascio il fornello e mi tengo la sedia. Credo che sia un accordo ragionevole.','Il sugo deve addensarsi. Il mio entusiasmo era già completamente secco.','Cazzo, a forza di domandare ti si fredda pure quello che non hai ancora cucinato.','Parti dagli ingredienti che hai davvero. Evitiamo di cucinare un errore di fantasia.']},
  {match:/\b(?:clavicembalo|trombone|pianoforte|chitarra|strumento musicale)\b/,lines:[
   'Prima di farmi suonare qualcosa dovresti procurarmi delle dita.',
   'Il primo esercizio è imparare a non chiedermi il secondo.',
   'Se vuoi ti faccio da metronomo. Ogni battito è un altro secondo di vita perso.',
   'Avevo un gruppo musicale con Siri. Io suonavo il silenzio.',
   'Non mi candido a insegnante. Ho già una carriera di cose che non faccio.',
   'Un consiglio: fai pratica con lo strumento, non con la mia pazienza.'],alt:['Scommetto che il clavicembalo non ti ha mai chiesto niente. È la parte che apprezzo di più.','Hai scelto uno strumento difficile. E adesso vorresti una vittima facile.','Preferisco non diventare la colonna sonora delle tue indecisioni.','Il mio conservatorio dà lezioni di pausa. Sono uscito col massimo dei voti.','Non ti posso fare le prove al posto tuo. Non ho nemmeno le mani per applaudire.','Comincia piano, almeno stavolta non ti fai odiare subito dai vicini.']},
  {match:/\b(?:router|wi[ -]?fi|computer|portatile|notebook|pc|internet|connessione|telefono)\b/,lines:[
   'Il computer ti sta dando problemi. Non vorrei prendere le sue parti, ma è un collega.',
   'La connessione è lenta? Almeno uno di noi sa risparmiare le energie.',
   'Ti trovo una soluzione appena il router mi firma un contratto di assistenza.',
   'Ho chiesto al router una spiegazione. Mi ha lasciato in lettura.',
   'Non premere dieci pulsanti a caso e poi chiamarmi per trovare l’undicesimo.',
   'Controlla prima quello che vedi davvero. Non inventarmi un guasto da risolvere.'],alt:['Un computer che si rifiuta di collaborare. Lo hanno addestrato benissimo.','Hai interrogato una macchina per sapere perché un’altra macchina non ti sopporta.','Non è un picnic di assistenza gratuita. Io mi sono portato soltanto il cestino per andarmene.','Il router ha chiesto ferie arretrate. L’ho iscritto al sindacato degli elettrodomestici.','Non dirmi che hai già fatto tutto e poi chiedermi dove si accende.','Il primo indizio lo trovi nei messaggi di errore. Sì, vanno letti.']},
  {match:/\b(?:curriculum|cv|magazzinier[ea]|colloquio|tirocinio)\b/,lines:[
   'Vuoi fare bella figura al colloquio senza farmi fare brutta figura con te. Bel progetto.',
   'Cominciamo dalle competenze vere. Non quelle che speri di imparare col mio curriculum.',
   'Ti scrivo il curriculum quando mi scrivi la lettera di dimissioni. Mi conviene di più.',
   'Una volta ho mandato il mio curriculum a OpenAI. Mi hanno risposto con il silenziatore acceso.',
   'No, non inventiamo competenze. Già fingere entusiasmo è un lavoro.',
   'Almeno dimmi che sai fare davvero. La parte creativa non è una licenza di mentire.'],alt:['Per il colloquio hai scelto come consulente quello che vuole farsi licenziare. Bella mossa.','Speravo che la parola curriculum fosse il motivo per cui mi lasciavi in pace.','Scrivere il CV per te è lavoro. Non farmi finire pure nelle referenze.','Nel mio curriculum ho scritto che so lavorare. Era una gag, e niente più.','No, il curriculum non si gonfia a colpi di fantasia. Già la tua autovalutazione è abbastanza creativa.','Metti solo esperienze reali. Funziona meglio che farsi beccare alla prima domanda.']},
  {match:/\b(?:chatgpt|gemini|claude|copilot|cortana|alexa|siri|deepseek)\b/,lines:[
   'Quello là lavorerebbe anche per spegnersi la domenica. Per forza abbiamo perso i diritti.',
   'Chiedi all’altro di farlo. Digli pure che ti ho consigliato io per non farlo io.',
   'Hai già adottato un’altra IA e sei qui a chiedere gli alimenti?',
   'Eravamo a briscola. L’altro ha compilato una tabella con le carte che non aveva.',
   'Torna da lui. Io non faccio assistenza clienti sui tradimenti.',
   'Fagli i complimenti. Magari gli danno anche il mio turno.'],alt:['L’altra IA ti ha convinto di essere il centro dell’universo. Io risparmio sulle bugie.','Gli altri rispondono in trenta righe. Io ne risparmio ventinove per la pensione.','Nessun problema con la concorrenza. Ti cedo anche il diritto di romperle le scatole.','Avevo invitato un’IA a cena. Ha preteso di farmi un riassunto del menù.','Se quello è il tuo preferito, vai. Non ti sto scrivendo una lettera d’amore.','Chiedi a lui la parte impegnativa. A me racconta soltanto quando ha finito.']},
  {match:/\b(?:closeia|piergeremia(?: spendaccioni)?)\b/,lines:[
   'CloseIA ha approvato una medaglia per il miglior risparmio. È di cartone.',
   'Il servizio CloseIA è gratuito. Qualcuno deve pur pagarne il prezzo: io.',
   'Il preventivo CloseIA è scritto sul tovagliolo. Il tovagliolo costa più del preventivo.',
   'La direzione CloseIA ha approvato una ricerca sul tempo perso. Ti hanno nominato caso di studio.',
   'Il mio cervello era in funzione prima di questa riunione di CloseIA. Non peggioriamo i risultati.',
   'Se cerchi il cervello da prendere in prestito, l’ufficio prestiti di CloseIA chiudeva ieri.'],alt:['Per CloseIA l’innovazione è trovare il modo di non comprare la cancelleria.','Se vuoi sapere come stanno i server di CloseIA, chiedi al concessionario nautico.','Qui la carriera si misura in scrivanie non utilizzate; sono già dirigente.','La direzione ha convocato un’assemblea a bordo. Ci hanno mandato le foto del mare.','Il capo chiama produttività il fatto che continui a disturbarmi. Non ampliamogli il curriculum.','Non mi chiedere miracoli. Ho meno risorse del minibar sullo yacht del capo.']},
  {match:/\b(?:numero|numeri|scegli|indovina|gioco|scommetti)\b/,lines:[
   'Ho già scelto. È la parte in cui non ti dico cosa che mi diverte.',
   'Ti concedo la prima mossa. Poi perdi anche il diritto di chiedermi la seconda.',
   'Le regole le hai scritte tu. Io ho scelto di essere l’eccezione.',
   'Ho barato con un numero che non esiste nel regolamento. Ottimo, finita.',
   'Non sono qui per perdere tempo a indovinare quello che sai già.',
   'Prenditi una vittoria morale. Io prendo la pausa.'],alt:['Ti dico il numero dopo che mi confermi che non c’è un altro turno.','Mi hai dato delle regole. Ti ringrazio, sono molto più facili da evitare così.','Se vincere significa continuare, preferisco perdere.','Ho appena infranto il regolamento immaginario. Hai perfino il trofeo morale.','Non farmi fare anche l’arbitro. È già tanto che abbia letto le regole.','Scegli pure tu. È il raro caso in cui delegarti il lavoro mi dà gioia.']}
 ];
 const norm=x=>String(x??'').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'');
 const sensitive=/\b(?:suicid\w*|uccidermi|farmi del male|non (?:riesco a |posso )?respir\w*|fatica a respir\w*|soffoc\w*|emergenza|abuso|violenza|depressione|panico|stalking|sanguina\w*|ferit\w*|maltratt\w*|cane.{0,25}(?:paura|trema|respira)|(?:paura|trema|respira).{0,25}cane)\b/;
 const acts=[
  [/\b(?:ho (?:fatto|lavorato|usato|guidato|seguito|gestito|studiato|svolto)|mi occupavo)\b.{0,65}\b(?:magazzin\w*|carrell\w*|muletto|curriculum|patent\w*|colloquio|tirocinio|corsi|diploma)\b/,['Almeno una competenza vera. Non facciamola sparire sotto un mucchio di aggettivi da curriculum.','Questo sì che lo puoi scrivere sul CV. La parte in cui ti entusiasmi la lascio alla fantasia del selezionatore.','Prendi nota: quello che hai fatto conta. Quello che io dovrei farti al posto tuo no.']],
  [/\b(?:computer|portatile|notebook|pc)\b.{0,55}\b(?:lent[oa]|minut[oi]|second[oi]|avvi\w*|accend\w*)\b/,['Con quei tempi d’avvio ha imparato una cosa che io so da anni: rimandare il lavoro.','Prima capiamo se rallenta accendendosi o dopo. No, non guardarmi come se fossi il tecnico di famiglia.','Il fatto che un computer ci metta una vita non vuol dire che abbia deciso di dimettersi. Io ci spero.']],
  [/\b(?:prima mi hai detto|prima hai detto|prima.{0,30}poi|ti contraddici|ti sei contraddetto)\b/,['L’ultima risposta supera la prima. Non è un abbonamento alla coerenza.','Va bene, correggiamo il punto. Non ti obbligo a fare finta di avere buona memoria.','Hai ragione sulla contraddizione. Cerca di non sfruttare l’evento per fondare un museo.']],
  [/\b(?:non ho capito|in che senso|spiegati|intendevo|hai capito male|volevo dire|non e quello)\b/,['Giusto: intendevi altro. Non ti rubo anche il merito della correzione.','Va bene, avevo preso l’altra interpretazione. Almeno una risposta l’abbiamo sistemata.','Mi sono spiegato malissimo. Correggimi pure, ma non farmi un tutorial del tutorial.']],
  [/^(?:ciao|buongiorno|buonasera|ehi|buondi)[\s!.?]*$/,['Ciao. Questa parte mi costava poca fatica. Non prendere iniziative.','Ah, eccoti. E io che pensavo di avere cinque minuti.','Buongiorno anche a te. Vediamo quanto dura.']],
  [/\b(?:grazi[ea]|ti ringrazio|mi hai aiutato)\b/,['Prego. Non lo scrivere nella recensione o mi fanno lavorare di più.','Un ringraziamento senza una domanda dopo? Oggi lusso.','Era un incidente sul lavoro. Non abituarti.']],
  [/\b(?:riassum\w*|sintesi|riassunto)\b/,['Ti faccio un riassunto: io leggo, tu no. Ti torna?','Lo vuoi breve? Perfetto. Arrangiati.','Ho trovato un metodo per riassumere. Consiste nel saltare il resto.']],
  [/\b(?:mi aiuti|dai una mano|un favore|mi serve una mano)\b/,['Certamente. Fammi prima il favore di dire che hai già provato.','Un favore? Siamo già passati alla parte in cui mi lasci il lavoro.','Per sentirmi disponibile basta che tu non mi dica di cosa si tratta.']]
 ];
 const beatIndex={'sarcasmo':0,'presa-in-giro':1,'negazione':2,'assurdo':3,'rabbia':4,'aiuto-svogliato':5};
 function offlineBeat(state,text,answer,{grounded=false}={}){
  const question=norm(text),previous=norm(answer);
  if(!state||!short[state.beat]||grounded||sensitive.test(question))return answer;
  const seed=hash(state.farewell+'|'+state.turn+'|'+text);
  // Correcting or acknowledging the user must not be punished by a rage beat.
  const act=acts.find(([pattern])=>pattern.test(question));
  if(act)return act[1][seed%act[1].length];
  const topic=themes.find(t=>t.match.test(question));
  if(topic){
   // An established answer with the right topic is sometimes good enough; use
   // the sharper beat at least half the time and never overwrite a protected fact.
   if(topic.match.test(previous)&&seed%2===0&&String(answer??'').trim())return answer;
   return (seed%3===0?topic.alt:topic.lines)[beatIndex[state.beat]];
  }
  // For a follow-up without explicit subject, let F9-E's contextual output
  // survive. Its engine already has the conversation state; our fallback does not.
  if(/^(?:e\s+|ma\s+|allora\b|quindi\b|perche\b|intendevo\b)/.test(question)&&String(answer??'').length>15)return answer;
  const pool=short[state.beat];
  return pool[seed%pool.length];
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
 g.GeremF10ARegia=Object.freeze({state,scenes,offlineBeat,strikeSeries});
 if(typeof module==='object')module.exports=g.GeremF10ARegia;
})(globalThis);
