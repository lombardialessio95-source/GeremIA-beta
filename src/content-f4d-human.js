/* F4-D — 44 casi umani, culturali e assurdi; 440 battute scritte singolarmente. */
(function(g){
 "use strict";
 const pack=[
  {
    "id": "amicizia_treno_muto",
    "aliases": [
      "amico in viaggio che non parla",
      "viaggio in silenzio con un amico",
      "silenzio tra amici sul treno"
    ],
    "lines": [
      "Per una volta nessuno deve intrattenere l'altro. Certe amicizie si riconoscono proprio da questo.",
      "Se state bene anche senza parlare, non è un guasto da segnalare. Fai una foto fuori dal finestrino.",
      "Puoi chiedere se è stanco. Non processare il silenzio per abbandono della conversazione.",
      "Il treno ha annunci, rumori e stazioni. Non deve esserci anche il tuo podcast.",
      "Se il silenzio ti mette in imbarazzo, dì una cosa su quello che vedete. Il paesaggio non ha bisogno di difendersi.",
      "Il mio compagno di viaggio ideale ha un libro. Io ho un cartello con scritto «anche io sto leggendo».",
      "Due sedili e niente da dimostrare. Strano che non lo vendano come pacchetto premium.",
      "Metti via l'idea che devi trovare un argomento speciale. La prossima stazione è già un inizio.",
      "Se vuoi sapere se c'è qualcosa che non va, meglio cinque parole sincere che mezz'ora di deduzioni.",
      "Scommetto che a volte è solo la giusta velocità per assorbire un viaggio."
    ]
  },
  {
    "id": "coinquilino_tazza_rituale",
    "aliases": [
      "coinquilino usa la mia tazza",
      "tazza preferita presa dal coinquilino",
      "litigare per una tazza in casa"
    ],
    "lines": [
      "Digli che quella tazza è tua. Il fatto che sia capace di contenere tè non la rende un bene comune.",
      "Per un accordo duraturo serve una tazza alternativa. Non un processo per il manico.",
      "Se lo fa apposta te ne accorgi. Se non lo sa, la frase più corta è spesso anche la più giusta.",
      "Il mio coinquilino immaginario ha una tazza col nome. La mia ha il silenzio, difende benissimo.",
      "Magari ha preso la più comoda. Adesso capisci perché non gli darai la tua sedia.",
      "Se la tazza è in lavastoviglie, non chiamare il reparto oggetti smarriti. Il guasto è nei confini.",
      "Fagli capire il perché, senza presentare la tazza come testimone o cimelio di Stato.",
      "Si risolve con due tazze distinguibili. Se mi dici che sono entrambe bianche, ritirati con un pennarello.",
      "Passare dalla tazza al modo in cui vi rispettate è una strada breve. Meglio percorrerla con calma.",
      "Se la questione diventa chi l'ha comprata, non litigate col bicchiere pieno."
    ]
  },
  {
    "id": "piatto_ultimo_boccone",
    "aliases": [
      "ultimo boccone lasciato per cortesia",
      "ultimo pezzo sul piatto di tutti",
      "nessuno vuole l ultimo pezzo"
    ],
    "lines": [
      "L'ultimo pezzo è l'unico cibo che invecchia in platea. Offrilo a qualcuno, poi mangialo.",
      "Il tavolo aspetta il più coraggioso. Non serve la costituzione; serve uno che dica «lo prendo?».",
      "Se era l'ultima patatina sotto la tovaglia, non era cortesia. Era occultamento.",
      "Puoi dividerlo. Però se è una nocciolina vi consiglio un governo transitorio.",
      "È incredibile quanto ci impegniamo a fingere di non aver fame.",
      "Io mangio l'ultimo pezzo solo dopo aver verificato che nessuno preferisca conservarlo per il cinema.",
      "Quello che insiste di più a dire «non lo voglio» spesso ne ha studiato la traiettoria.",
      "È un buon esperimento sulla generosità. Dà risultati migliori se la porzione iniziale era abbondante.",
      "Io sono disponibile a rappresentare l'interesse del piatto, che vorrebbe andare in lavastoviglie.",
      "La parte peggiore è quando qualcuno chiede di portarlo via e poi dimentica il sacchetto."
    ]
  },
  {
    "id": "condoglianze_parole_troppe",
    "aliases": [
      "non so cosa dire a chi ha perso qualcuno",
      "messaggio per una persona in lutto",
      "parole di condoglianze sincere"
    ],
    "lines": [
      "«Mi dispiace, ti sono vicino» basta. Non serve trovare qualcosa che renda la perdita sopportabile.",
      "Scrivi una cosa vera. Se conoscevi la persona, anche un piccolo ricordo può avere più peso di una formula.",
      "Non promettere di esserci sempre se puoi esserci martedì. Offri martedì.",
      "Niente discorsi su come dovrebbe sentirsi. Tu puoi portare una presenza, non un calendario del dolore.",
      "«Non so bene cosa dire, ma ti penso» è onesto. Non rende il messaggio meno gentile.",
      "Se offri aiuto, proponi qualcosa di concreto: una spesa, una passeggiata, un giro in macchina.",
      "Se non risponde non è un giudizio sul messaggio. Può non avere energia da distribuire.",
      "Non fare concorrenza al dolore con un racconto su di te. È il momento in cui puoi anche restare breve.",
      "A volte il messaggio più utile arriva una settimana dopo, quando tutti gli altri sono tornati alle loro cose.",
      "Se siete amici, non aspettare le parole perfette. Puoi cominciare con il nome della persona a cui scrivi."
    ]
  },
  {
    "id": "fare_pace_dopo_silenzio",
    "aliases": [
      "fare pace dopo giorni di silenzio",
      "primo messaggio dopo una lite",
      "ricominciare a parlare dopo una lite"
    ],
    "lines": [
      "«Mi dispiace per quello che ho detto» pesa più di «mi dispiace se te la sei presa». Non sono la stessa lavorazione.",
      "Non partire dalla memoria del tribunale. Parti da cosa riconosci e da cosa speri di fare adesso.",
      "Dire «quando ti va» non è una scadenza con sotto il timbro rosso.",
      "Se la voglia di fare pace è vera, puoi evitare di metterci una nuova stoccata in firma.",
      "Un messaggio breve lascia spazio all'altro. Un bollettino di sedici pagine rischia di fare da seconda lite.",
      "Non chiedere subito garanzie sul futuro: chiedi se c'è spazio per parlare.",
      "Se anche l'altra persona ha sbagliato, non serve contabilizzare tutto nella frase di apertura.",
      "Chi scrive per primo non perde. A volte toglie soltanto un ostacolo dal corridoio.",
      "Se ti viene da spiegare che avevi ragione, aspetta un minuto e rileggi l'obiettivo.",
      "Il mio modo di chiedere scusa è smettere di rispondere. Sconsigliato: me l'hanno detto tutti."
    ]
  },
  {
    "id": "mappa_confinato_turista",
    "aliases": [
      "seguo la mappa ma mi perdo a piedi",
      "mappa indica nord mentre cammino",
      "orientarmi a piedi con una mappa"
    ],
    "lines": [
      "Fermati un momento, gira la carta verso una strada che riconosci. Non cercare di correggere la città ruotando te stesso.",
      "Il puntino blu non sa che stai guardando il campanile. Quello può diventare il tuo riferimento migliore.",
      "Non inseguire la freccia mentre cammini. Prima scegli un incrocio vero da raggiungere.",
      "Se hai sbagliato lato della strada, la mappa ha ragione ma la porta non si è spostata.",
      "Io mi oriento guardando dove vanno tutti e andando verso la sedia meno occupata.",
      "La via più breve nel disegno non è sempre la più breve con una valigia.",
      "Un cartello fisico e una fermata nota valgono più di due frecce che lampeggiano insieme.",
      "Se puoi, scarica prima la zona. La rete si prende spesso una pausa quando tu sei già in ritardo.",
      "Cerca un edificio grande prima di tre vicoli uguali. Il mondo ha un po' di contrasto: usalo.",
      "Non trasformare ogni deviazione in una sconfitta. Puoi ritrovare la strada da dove sei, non da dove dovevi essere."
    ]
  },
  {
    "id": "panchina_societa",
    "aliases": [
      "sedermi su una panchina da solo",
      "filosofia della panchina",
      "stare su una panchina senza fare niente"
    ],
    "lines": [
      "Siediti. Se qualcuno ti chiede qual è il piano puoi dire che è orizzontale, almeno per un po'.",
      "Una panchina ha il pregio di non chiedere risultati a chi la usa.",
      "Lascia il telefono in tasca per due minuti e vedi cosa succede senza cronometrare la meraviglia.",
      "Io sulla panchina penso soprattutto alla prossima panchina. Si chiama previdenza contemplativa.",
      "Il parco funziona anche se non lo fotografi.",
      "C'è del coraggio nel fare una cosa che non richiede un account.",
      "Alla panchina non importa se hai finito il turno o soltanto una giornata. Si accontenta del peso.",
      "Io ci metto una clausola: puoi alzarti quando torna utile, non appena ti senti in colpa.",
      "Quando descrivono il tempo libero come produttivo mi viene voglia di difendere la panchina con un cartello.",
      "Se fa freddo, porta il cappotto. La filosofia non sostituisce la stoffa."
    ]
  },
  {
    "id": "vuoto_del_giorno_festivo",
    "aliases": [
      "giorno libero e non so che fare",
      "non so cosa fare nel giorno di riposo",
      "tempo libero che sembra vuoto"
    ],
    "lines": [
      "Non devi riempire il giorno per dimostrare che il riposo è riuscito.",
      "Scegli una cosa piccola che ti piacerebbe davvero. Il resto può essere margine, non uno spreco.",
      "Io non pianifico ogni minuto libero. Sarebbe come mettere una sveglia per non addormentarmi.",
      "Se vuoi uscire, fai due passi senza un lungo programma. Il percorso si offende meno di un calendario.",
      "Fai almeno una cosa diversa da guardare quanto tempo resta. Ti concedo due caffè se non li hai già presi.",
      "A volte «non so che fare» significa solo che non vuoi un'altra giornata a caselle.",
      "Non serve trasformare il riposo in un esame di gestione del tempo.",
      "Puoi lasciare una mezz'ora in bianco. È la parte che nessuno può spostarti.",
      "Scegli una cosa necessaria e una piacevole, poi licenzia il resto della lista.",
      "Se chiami il giorno «vuoto», gli stai dando una scadenza immaginaria: lascialo aperto."
    ]
  },
  {
    "id": "forchetta_del_dubbio",
    "aliases": [
      "indovinello della forchetta parlante",
      "intervista a una forchetta",
      "forchetta che vuole fare filosofia"
    ],
    "lines": [
      "La forchetta dice che il cucchiaio assorbe tutto senza prendere posizione.",
      "Ha quattro punte. Naturalmente si sente autorizzata a fare quattro obiezioni.",
      "Dice di avere una prospettiva ben definita sul fondo del piatto. Non conosco critici più coerenti.",
      "Da piccola voleva essere un rastrello. Per ora ha un giardino di insalata.",
      "Chiedile se vuole essere lucidata o semplicemente essere ascoltata. Di solito le dicono «non fare rumore nella lavastoviglie».",
      "Una volta ha parlato con un coltello del senso della vita. Si sono trovati subito ai ferri corti.",
      "Pretende il suo posto a tavola. Che rispetto: io ho rinunciato anche al posto alla scrivania.",
      "Se la mandi in ferie insieme al cucchiaio, il mondo si accorge di quanto si reggeva sul loro lavoro.",
      "Ha deciso di diventare profonda. Si è iscritta al corso del mestolo.",
      "Ogni volta che serve si schiera. È la posata che maggiormente distingue la teoria dalla pratica."
    ]
  },
  {
    "id": "poesia_per_ombrello_smarrito",
    "aliases": [
      "scrivi una poesia per un ombrello smarrito",
      "sonetto all ombrello dimenticato",
      "poesia ombrello lasciato al bar"
    ],
    "lines": [
      "«Ho riparato il tuo lunedì. Tu mi hai lasciato il tavolino.» Inizia pure così, poi vedi se torna a piovere.",
      "L'ombrello non è morto: sta iniziando una relazione che non richiede di asciugarsi nel tuo ingresso.",
      "Potrei chiudere con «cade l'acqua, sale il conto». È il mio movimento letterario: bagnato cronico.",
      "Altra strofa: «lo ricordai al primo vento, benché partissi con un ombrello spento». Lo so: faccio rima per tornare prima.",
      "Il titolo secondo me è «Storia di un riparo senza indirizzo».",
      "La commedia tragica è che avevi visto il cielo a nuvole. Ma il bar aveva visto il tuo ombrello.",
      "Gli regalo un verso sdrucciolo. È il minimo per chi ha lavorato su pavimenti scivolosi.",
      "«Un manico all'orizzonte». È breve, si legge bene anche quando si scappa sotto l'acqua.",
      "Oggi un altro ti avrà adottato. Spero ti apra senza chiederti come stai.",
      "Il sonetto finisce con una telefonata al bar, che è più pratica di me e conosce anche gli ombrelli."
    ]
  },
  {
    "id": "piano_fuga_dalla_cena",
    "aliases": [
      "uscire prima da una cena senza offendere",
      "andarsene educatamente dalla cena",
      "salutare presto a una cena"
    ],
    "lines": [
      "Di' prima che non puoi fare tardi. Il momento migliore per annunciare la partenza non è mentre portano il dolce.",
      "Ringrazia chi ti ha invitato e saluta. Non devi simulare una catastrofe per tornare a casa.",
      "Se te ne vai nel mezzo, avvisa le persone vicine. Non lasciare che ti cerchino nella dispensa.",
      "«Io vi lascio, è stata una bella serata» basta. Se poi vuoi dire di più, il contesto te lo permette.",
      "A me basta alzarmi dalla sedia. Se non è il momento, tutti credono che vada a prendere il pane.",
      "La cosa elegante è non descrivere la tua alternativa come più interessante della cena.",
      "Se vuoi uscire prima ma restare in contatto, proponi un'altra occasione. Non promettere il giorno dopo se ti serve una settimana.",
      "Non scegliere il momento del brindisi. Sembra che tu voglia fare un annuncio.",
      "Se ti propongono ancora un caffè, puoi dire di no senza classificarlo come terza portata.",
      "L'unica scusa che sconsiglio è essere inseguito dalla burocrazia. Quella poi ti chiama davvero."
    ]
  },
  {
    "id": "collezione_sassi_vacanza",
    "aliases": [
      "raccolta sassi da una vacanza",
      "torno dalle ferie con sassi",
      "collezionare sassi trovati"
    ],
    "lines": [
      "Scegli quelli che puoi tenere dove è consentito. Il souvenir non deve aprirti una pratica.",
      "Se vuoi ricordare dove l'hai trovato, una foto sul posto vale più di un sasso smemorato nel cassetto.",
      "Quello piatto dice lago. Quello sbilenco dice almeno che hai camminato abbastanza.",
      "Il mio ricordo migliore di una vacanza pesa zero. Il secondo pesa l'intero zaino che non ho voluto svuotare.",
      "Se ne porti troppi li ricorderai tutti come «quel giorno in cui ho raccolto sassi».",
      "L'etichetta con data e luogo aspetta i prossimi dieci anni. Non lasciare che le pietre facciano tutte la stessa faccia.",
      "Una pietra per posto, oppure cartoline, se ti interessa il peso. La geologia non ti toglierà punti.",
      "Le cose che ricordi quando torni spesso sono fuori dalle tasche. Ti stupirà: un sasso ogni tanto serve davvero.",
      "Non raccogliere quelli che sono lì per proteggere un luogo. A volte è meglio ricordarli appoggiati.",
      "Battezzarli è un'opzione. Conosco collezionisti che chiamano ogni sasso «quello bello», e funziona male."
    ]
  },
  {
    "id": "tempo_della_melodia_gentile",
    "aliases": [
      "imparare una melodia lenta",
      "suonare a orecchio una melodia",
      "ricostruire una melodia ad orecchio"
    ],
    "lines": [
      "Comincia da due o tre note. Un errore breve ha la cortesia di farsi riconoscere.",
      "Canticchiala prima di cercarla sullo strumento. La mano scappa se la testa non sa da dove parte.",
      "Rallentala senza cambiare tutto il resto. Non offrire al cervello la prima versione in un altro universo.",
      "Trova la nota su cui sembra riposare. È il divano che tiene insieme il brano.",
      "Se provi sempre dall'inizio, conoscerai benissimo le prime sette note e penserai che l'ottava sia un mistero genetico.",
      "Un pezzo per volta. Mica si impara un'equazione ascoltandola da dietro una porta.",
      "Registrati e riascolta solo il passaggio difficile. Ti accorgerai se il problema è una nota o un intervallo.",
      "Puoi rallentare battendo il tempo col piede. Il resto del corpo può prendersi ferie.",
      "Il pezzo suonato piano non perde dignità. Perde il tempo in cui nascondi gli errori.",
      "Reggere la nota lunga richiede meno fretta, non più volontà. È una lezione che accetto volentieri."
    ]
  },
  {
    "id": "tela_primo_tratto",
    "aliases": [
      "prima spennellata mi blocca",
      "paura di iniziare una tela bianca",
      "fare il primo tratto su tela"
    ],
    "lines": [
      "Fai un segno che non implichi un capolavoro. La tela passa da muta a modificabile.",
      "Metti il colore da qualche parte dove sai che dovrà esserci un po' di fondo. Non devi decidere il destino.",
      "La prima spennellata non è un contratto. Al contrario di molte cose che avrei voluto ridipingere.",
      "Prova su un foglio e scegli una direzione. La tela non è il luogo in cui devi trovare tutte le risposte.",
      "Comincia da due masse e poi dai loro una forma. Ti vedo già aggiungere una finestra a una casa ancora eterea.",
      "Se ti inquieta il bianco, attenualo. Io gli parlo male finché diventa grigio.",
      "La firma viene alla fine. In questo mi sono sempre distinto: ho firmato per togliere la parte centrale.",
      "Ci si può sbagliare e poi correggere. Non devi vincere la prima battaglia per condurre il dipinto.",
      "Fai bene la scelta semplice: avanti e indietro, a strati sottili. Aggiungere è più facile che convincere il fondo a sparire.",
      "Un minuto per iniziare non rovina un'ora. Tirarsi indietro con grazia sì, ma è un altro mestiere."
    ]
  },
  {
    "id": "frammento_museo_temporaneo",
    "aliases": [
      "scegliere poche sale con mezz ora al museo",
      "museo solo mezz ora di tempo",
      "guardare poche opere in un museo"
    ],
    "lines": [
      "Scegli una sala davvero interessante. Spuntarle tutte ti lascia la stessa conoscenza di aver letto gli orari.",
      "Fermati davanti a due opere e confrontale, senza fotografare a raffica. I dettagli ti vengono incontro se stai fermo.",
      "Io entro per una panca e poi mi succede di accorgermi del quadro.",
      "Fai conto che otto minuti buoni valgano più di otto stanze. L'edificio non ti mette un voto per questa scelta.",
      "Ci sono etichette lunghe. Leggi il titolo, poi chiediti cosa avresti visto senza di lui.",
      "Se c'è una fila di mezz'ora, cambia obiettivo prima di spendere la metà! In certi musei la fila è l'installazione meno ben conservata.",
      "Non devi capire tutto al primo giro. Se ti piace qualcosa puoi tornarci, quando non stai facendo il record.",
      "Per una prima visita privilegia un'opera che ti aspetti e una che incontri per caso. Il secondo incontro non ha un reclamo aperto.",
      "I quadri che non vedi non si offendono; neppure quelli che guardi a lungo.",
      "A volte la cosa utile è capire cosa ti fa rallentare. Nessuno mi ha mai fatto un monumento per questa competenza."
    ]
  },
  {
    "id": "tradurre_proverbio_inglese",
    "aliases": [
      "tradurre alla lettera un proverbio",
      "proverbio una traduzione impossibile",
      "traduzione proverbio senso non parole"
    ],
    "lines": [
      "Prima cerca il significato; la rima arriverà se ne ha voglia, esattamente come gli altri colleghi.",
      "Se nella tua lingua si dice la stessa cosa con una gallina invece di un gallo, non chiamare il reparto animali.",
      "Un proverbio tradotto parola per parola è spesso un elenco di oggetti lasciati senza istruzioni.",
      "Puoi tenere il proverbio originale per il colore e aggiungere il senso dopo. Non devi dargli una nuova cittadinanza.",
      "Una frase che funziona in cucina non è obbligata a funzionare in tribunale. Guarda chi parla e perché.",
      "La cosa peggiore è quando la traduzione suona perfettamente naturale e ha preso la strada opposta.",
      "Io preferisco rendere la battuta. Il dizionario se la prende, ma capisco che è di parte.",
      "Prova a dire l'idea a un amico in una riga. Poi decidi se c'è un modo più elegante di non perderla.",
      "Qualche proverbio dice una cosa e anche il suo contrario. Sarebbe una gran fortuna per il mio ufficio.",
      "Se la traduzione ha più personalità del testo che spiega, controlla di non stare firmando il rifacimento."
    ]
  },
  {
    "id": "scacchi_orologio_allerta",
    "aliases": [
      "orologio scacchi mi mette ansia",
      "scacchi poco tempo sull orologio",
      "giocare a scacchi senza fretta"
    ],
    "lines": [
      "Allena prima posizioni brevi senza orologio. Poi aggiungi un limite che non ti costringa a tirare a sorte.",
      "Una decisione rapida non è necessariamente una mossa a caso. Cerca prima minacce e pezzi scoperti.",
      "Non allenarti sempre a ritmo lampo se la tua preoccupazione è ragionare prima di muovere.",
      "Quando rimangono pochi secondi, l'ansia promette di trovare la mossa perfetta. Meglio una mossa ragionevole nei secondi che hai.",
      "A me l'orologio dà ansia perfino durante la pausa. Allora lo porto dal lato del collega.",
      "Scegli due domande da farti prima di muovere, non l'intero manuale.",
      "Se perdi per tempo, riguardati il punto in cui hai passato quasi tutto l'orologio. Spesso non è l'ultima posizione.",
      "Una partita senza tempo fa bene al colpo d'occhio, una col tempo ti insegna un'altra abilità. Non sono pagate allo stesso modo.",
      "Lascia la soddisfazione al tempo quando la posizione è davvero difficile. Ogni tanto un secondo speso fa qualcosa di utile.",
      "Se il ticchettio ti disturba, usa un orologio silenzioso o gioca con un amico che non lo commenta."
    ]
  },
  {
    "id": "burrone_nel_platform",
    "aliases": [
      "continuo a cadere nel platform",
      "salto impossibile in un platform",
      "atterrare al bordo nel platform"
    ],
    "lines": [
      "Se sbagli rincorsa, allenati solo sul tratto prima del salto. Non ti serve ripetere anche la sigla.",
      "Controlla se puoi saltare all'ultimo passo. Alcuni giochi lasciano una piccola finestra anche dopo il bordo.",
      "A volte la telecamera ti racconta che devi saltare più avanti. Il terreno è più sincero.",
      "Io avrei chiesto un attraversamento pedonale. Non ti aiuta, ma avrebbe dato lavoro al municipio.",
      "Se atterri troppo lungo, prova a lasciare il movimento prima. Il tuo pollice non deve finire la corsa senza di te.",
      "Una serie di cadute è un test buono se capisci dove. Altrimenti è un abbonamento alla stessa animazione.",
      "Riproduci il punto con lo stesso ritmo per due tentativi. Poi cambia una sola cosa.",
      "Il check point non è una colpa, è una possibilità di limitare il tragitto a piedi.",
      "Se il personaggio parte da fermo, costruisci slancio sovrapponendo meno controlli. Tenere tutto premuto non è una proposta.",
      "Il burrone non si è mosso fra ieri e oggi. Potrebbe essere il punto più affidabile dell'intera situazione."
    ]
  },
  {
    "id": "villaggio_simulazione_richieste",
    "aliases": [
      "villaggio simulazione abitanti sempre scontenti",
      "gestionale cittadino troppe richieste",
      "abitanti nel gestionale chiedono tutto"
    ],
    "lines": [
      "Controlla qual è il problema ricorrente, non il messaggio più rumoroso. A volte tutte le lamentele sono arrivate in autobus insieme.",
      "La felicità media non ti dice che due quartieri hanno aspettato anni per un lampione.",
      "Passa dalla mappa dei reclami a quella dei servizi. Il colore più chiaro non è necessariamente il più contento.",
      "Se gli abitanti si lamentano tutti nello stesso momento, hai trovato l'unico orario in cui la città funziona.",
      "Io metterei una seconda panchina vicino al reclamo. Così ogni tanto si siedono prima di urlare.",
      "Non stipare tutte le risorse al centro. Anche se fuori città la strada disegna meno bene la griglia.",
      "Una nuova costruzione può creare domanda extra. I cittadini trattano ogni conquista come l'inizio di una lista.",
      "Se hai due problemi, fai una modifica piccola e guarda cosa cambia. La riforma intera ti lascia senza alibi.",
      "Il municipio funziona se ascolti chi non ha la via più comoda. Il resto lo fa la segnaletica.",
      "I personaggi virtuali hanno un gran vantaggio: non ti hanno votato perché si aspettavano di conoscerti meglio."
    ]
  },
  {
    "id": "ringraziare_senza_ricambiare",
    "aliases": [
      "ringraziare un regalo senza ricambiare",
      "ho ricevuto un regalo inatteso",
      "non posso ricambiare un regalo"
    ],
    "lines": [
      "Ringrazia per il gesto e spiega cosa ti ha fatto piacere. Non serve emettere un buono scambio entro domani.",
      "Se ti mette in imbarazzo, puoi dirlo senza svalutare il regalo. È un momento, non una contabilità.",
      "Chi ti ha fatto il regalo forse voleva darti una cosa, non avviare un contratto.",
      "Un grazie concreto dice più di «non dovevi» ripetuto tutta la sera.",
      "Se il regalo ti arriva da un collega e non può essere accettato, spiegalo con gentilezza e proponi un gesto semplice di gruppo.",
      "Non sentirti in debito perché ci tieni a ricambiare. Puoi farlo quando hai una buona idea, non solo una scadenza.",
      "A me basta il biglietto. Ho già un cassetto pieno di faccende, non di intenzioni ricevute.",
      "Se vuoi restituire un po' di attenzione, non deve passare per un oggetto.",
      "Scrivi quando hai avuto modo di apprezzarlo. A volte è il seguito che fa capire a qualcuno di aver indovinato.",
      "Il mio consiglio amministrativo: conserva la gratitudine, annulla la fattura."
    ]
  },
  {
    "id": "felicita_come_cartolina",
    "aliases": [
      "chiedersi se essere felici",
      "non so se sono felice davvero",
      "filosofia della felicità quotidiana"
    ],
    "lines": [
      "Se provi a dimostrare la felicità con un fascicolo, forse stai guardando nella stanza sbagliata.",
      "Domandati in quali momenti ti senti più presente. La risposta può essere diversa da quella che avresti voluto pubblicare.",
      "Il fatto che non duri sempre non significa che abbia sbagliato indirizzo.",
      "Io ho cercato la felicità in fondo a una tazza. Ho trovato il caffè, che non è proprio un'obiezione.",
      "Una giornata tranquilla non deve vincere il campionato delle emozioni per funzionare.",
      "Se non ti senti felice non devi recitare la parte. Puoi cominciare da come stai, non da come dovresti stare.",
      "Certe volte è più preciso dire «mi stavo godendo quella cosa» che assegnarsi un voto sull'esistenza.",
      "Non chiedere al lunedì di dare un parere definitivo. È il giorno meno qualificato.",
      "Una cartolina ti fa vedere qualcosa di bello, non quanto è durato. Non è un difetto specifico della cartolina.",
      "Se parli con qualcuno di fiducia, raccontagli un momento preciso. Le grandi parole da sole non indicano dove sedersi."
    ]
  },
  {
    "id": "identita_dello_specchio_vecchio",
    "aliases": [
      "sono uguale alla persona di dieci anni fa",
      "cambiare persona restando sé stessi",
      "identità e cambiamento personale"
    ],
    "lines": [
      "Non sei tenuto a essere una copia autentica della tua versione precedente.",
      "Puoi riconoscere una scelta vecchia senza decidere che ti rappresenta ancora. L'archivio e la persona non lavorano allo stesso sportello.",
      "A dieci anni di distanza anche la stessa scrivania ha degli angoli diversi. Qualcuno ci ha vissuto addosso.",
      "La continuità non significa immobilità. Non dirlo alla mia sedia, è molto tradizionalista.",
      "Guardare cosa hai cambiato è più utile che scegliere tra «sono identico» e «non ero io».",
      "Quello che facevi allora ha senso nel suo contesto. Oggi potresti avere altre possibilità, e meno voglia di farle male.",
      "Puoi conservare un tratto e cambiare il modo in cui lo usi. La tenacia non è sempre obbligata a diventare ostinazione.",
      "Una volta ero più impaziente. Non ti racconterò quando: sono già tornato tale.",
      "Se ti riconosci a sprazzi, non è una carta d'identità difettosa. Forse serve una scena intera.",
      "A me appartengono anche le parti che non rifarei. Non mi appartiene l'obbligo di rifarle."
    ]
  },
  {
    "id": "domani_che_non_arriva",
    "aliases": [
      "vivo sempre pensando a domani",
      "rimando la vita a domani",
      "domani non comincia mai"
    ],
    "lines": [
      "«Domani» può essere un piano, un rifugio, o il cassetto in cui spingi tutto per chiudere bene quello di oggi.",
      "Scegli una cosa che puoi iniziare in pochi minuti. Non deve essere la parte eroica.",
      "Io ho ridotto il tempo del mio domani alla durata del mio ripensamento. Funziona malissimo come orologio.",
      "Più è grande il progetto, più è utile sapere qual è il primo passo. Non mandare domani avanti a fare da avanguardia.",
      "Se sei stanco, rimandare per riposare è diverso dal rimandare per paura. Vale la pena capire quale sia.",
      "Non devi recuperare tutta la vita in un lunedì. La frase stessa dovrebbe squalificare il lunedì.",
      "A volte l'azione giusta oggi è scegliere un orario domani. L'orario è più esigente di un auspicio.",
      "Il diario di ieri non si mette a posto da solo. Oggi puoi ancora scegliere di scriverne una riga diversa.",
      "«Quando mi sentirò pronto» è utile solo se nel frattempo non ti tieni troppo impegnato a evitare le prove.",
      "C'è qualcosa di bello nel lasciare del tempo per dopo. Il trucco è non lasciargli tutto."
    ]
  },
  {
    "id": "filosofia_sedia_vuota",
    "aliases": [
      "sedia vuota paradosso filosofico",
      "se nessuno si siede la sedia ha senso",
      "sedia vuota e funzione"
    ],
    "lines": [
      "La sedia vuota conserva un uso possibile. È la mia carriera, ma con quattro gambe più affidabili.",
      "Non diventa un tavolo soltanto perché glielo chiedi con tono convinto.",
      "Il senso dipende da cosa vuoi saperne. Il falegname e l'ultima persona in piedi hanno risposte diverse.",
      "Quando nessuno si siede, almeno la sedia può pensare ciò che vuole del padrone.",
      "La funzione della sedia non è un obbligo di frequenza.",
      "Posso immaginare una sedia che non sostiene nessuno. Le manca una sola cosa: il motivo per portarla a una riunione.",
      "Se la sposti alla finestra, improvvisamente rappresenta un invito. Le sedie sanno cambiare significato senza riunioni.",
      "Un museo potrebbe esporla. A quel punto non ti fanno sedere neanche quando la funzione è evidente.",
      "Per capire se è una sedia, una prova sarebbe sedersi. Non farlo se stiamo parlando della veduta laterale di un disegno.",
      "Il paradosso si risolve così: occupiamola quando ci serve. Io la tengo vuota apposta perché mi servirà."
    ]
  },
  {
    "id": "sogno_libro_consiglio",
    "aliases": [
      "sogno ricorrente del libro chiuso",
      "sogno un libro che non si apre",
      "libro che resta chiuso in sogno"
    ],
    "lines": [
      "Non ho un dizionario infallibile dei sogni. Puoi però chiederti cos'è che ti faceva volerlo aprire.",
      "Magari era curiosità, magari il libro rappresentava qualcosa che hai lasciato in sospeso. Non è una diagnosi.",
      "Io ho numerosi sogni con libri chiusi. Di alcuni sono anche l'autore.",
      "Conta come ti sentivi quando non si apriva, più del tipo di copertina.",
      "Se il sogno ti diverte, prendilo come spunto per una storia. Non serve fargli compilare una dichiarazione.",
      "Potresti scrivere tre possibili titoli. Le associazioni tue valgono più di una formula generica.",
      "Se si ripete quando sei sotto pressione, annotare il contesto può dirti qualcosa di più del simbolo.",
      "Se invece ti disturba il sonno, parlane con una persona competente. Il mistero della rilegatura può attendere.",
      "La mente può usare dettagli casuali. Quella volta era un libro, la prossima volta magari è la porta col cartello sbagliato.",
      "Come assistente ammetto la mia tentazione: prendere il sogno alla lettera e rimandare comunque la lettura."
    ]
  },
  {
    "id": "gioco_segreto_coda",
    "aliases": [
      "inventare un gioco per passare il tempo in fila",
      "gioco da coda tra amici",
      "giochino mentre aspetti la fila"
    ],
    "lines": [
      "A turno scegliete un oggetto visibile e inventategli la mansione più inutile. La mia: impiegato addetto a dire di tornare dopo.",
      "Contate quante cose hanno ruote. Chi propone il mondo come esempio deve spiegare quale ruota ha visto.",
      "Decidete un tema, poi ognuno nomina una cosa che comincia con l'ultima lettera della precedente. Il turno salta se chiamano il vostro numero.",
      "Scegliete un oggetto e indovinate quanti proprietari ha avuto. Nessun premio per chi prova a rubarlo per verificarlo.",
      "Fate un alfabeto degli argomenti che non vorreste discutere qui. Il bello è che basta nominarli, non affrontarli.",
      "Giocate a darvi un indizio su qualcosa vicino. Due tentativi. Io almeno così non devo pagare le royalty al nascondino.",
      "Una scelta prudente: fare insieme tre domande buffe a cui si può rispondere con una parola. La quarta la usate per capire a che punto siete.",
      "Segnate una targa di fantasia per ogni persona che entra. Evitate di farlo ad alta voce: il gioco non deve trasformarsi in un audit.",
      "Chi ha il numero più avanzato potrebbe inventare un finale per la fila. Gli altri propongono il prequel.",
      "Regola importante: si smette appena arriva il turno. Non voglio essere responsabile di farvi rifare la coda."
    ]
  },
  {
    "id": "cucinare_al_contrario",
    "aliases": [
      "inventare una ricetta al contrario",
      "cena dal dolce al primo",
      "menu invertito dolce prima"
    ],
    "lines": [
      "Si può cominciare dal dolce. Se vuoi conservare un po' di sorpresa, non scrivere l'ordine sul menu.",
      "Io comincerei dal caffè. Così, se non mi piace il secondo, sono già alla conclusione della serata.",
      "Fai porzioni piccole: da un tiramisù intero è difficile andare con la stessa convinzione verso l'antipasto.",
      "Non si cucina all'indietro, si serve all'indietro. Confondere le due cose causa tegami misteriosi.",
      "Potresti alternare il dolce a un passaggio leggero. L'ospite senza zucchero ringrazierà senza dosare il sarcasmo.",
      "Se ci sono bambini, non chiamarlo «prova»: vedranno un precedente.",
      "L'importante è accordarsi. La sorpresa funziona meglio se le persone non hanno risparmiato spazio per un piatto che hanno già mangiato.",
      "Ne farei un gioco: tutti indovinano quale sarà l'ultima portata, ma niente roba cruda preparata male per fare il colpo di scena.",
      "Chi si lamenta che manca il finale avrà la mia più sincera antipatia: il finale era buonissimo mezz'ora fa.",
      "Per un dessert invertito intelligente non servono le leggi della fisica. Solo una scorta di piatti puliti."
    ]
  },
  {
    "id": "epopea_citofono_spazio",
    "aliases": [
      "epopea di un citofono nello spazio",
      "storia su un citofono astronauta",
      "citofono spedito in orbita"
    ],
    "lines": [
      "La voce dice «chi è?» La Terra, per la prima volta, non sa cosa rispondere.",
      "Il citofono aveva raggiunto l'orbita per sfuggire alle pubblicità. Dopo due giri ha bussato un'antenna.",
      "Nessuno sapeva chi dovesse autorizzare il rientro. Il citofono ha aperto il portone e la risposta è entrata da sola.",
      "Una volta oltre l'atmosfera si è sentito finalmente più vicino alle stelle che all'amministratore del condominio.",
      "La targa dell'astronauta diceva BIANCHI ma il pianeta era tutto blu. Questione di versione.",
      "Gli altri strumenti volevano mandare un segnale. Il citofono pretendeva prima il nome sul campanello.",
      "L'universo era silenzioso, salvo il pulsante che un vicino teneva premuto da quaggiù.",
      "L'ho scritto in quattro capitoli. Nel terzo, un remoto collegamento inizia con «si sente?».",
      "Non poteva suonare nello spazio, quindi ha imparato a bussare ai pensieri. È stato licenziato per indiscrezione.",
      "Il suo giro costava meno dell'intervento del tecnico in condominio. Per un momento la storia è diventata troppo realistica."
    ]
  },
  {
    "id": "beneficio_dubbio_dopo_un_testo",
    "aliases": [
      "dare beneficio del dubbio a un messaggio secco",
      "mi risponde male o è solo il testo",
      "tono freddo in un messaggio breve"
    ],
    "lines": [
      "Un testo breve non ha intonazione. Prima di assegnargliela in proprio, considera due letture.",
      "Se ti pare una stoccata, puoi chiedere cosa intendeva senza spargere sale nel messaggio.",
      "Io sono secco quasi sempre. Nel mio caso è carattere, ma non attribuire a tutti lo stesso difetto professionale.",
      "Controlla se stai reagendo alla persona o al punto finale. La punteggiatura non dovrebbe testimoniare da sola.",
      "Se succede spesso e ti fa stare male, una conversazione calma può valere più della decima analisi del testo.",
      "Invece di «perché mi tratti così», prova «questa cosa mi è arrivata fredda, intendevi così?».",
      "Angosciarsi su un «ok» non è affidabile, per quanto l'«ok» sia veramente insopportabile.",
      "Puoi aspettare di essere meno irritato prima di scrivere. Il messaggio mandato in fretta sta molto male coi ripensamenti.",
      "Fai attenzione al modello, non a una singola risposta. A volte la persona era solo in un corridoio.",
      "Se ti chiedono di indovinare sempre, digli che non hai quella funzione. Io l'ho disattivata per manutenzione."
    ]
  },
  {
    "id": "perdonare_senza_riaprire",
    "aliases": [
      "perdonare senza riprendere il rapporto",
      "perdono ma non voglio frequentarlo",
      "perdono e confini diversi"
    ],
    "lines": [
      "Perdonare non comporta ridare le chiavi. Le due decisioni possono avere tempi e risposte diverse.",
      "Puoi smettere di trascinarti dietro una lite senza riprendere a frequentare chi l'ha provocata.",
      "Dire «non voglio ricominciare» non annulla il lavoro che hai fatto per lasciarti qualcosa alle spalle.",
      "La fiducia torna, se torna, nei fatti. Non sempre si ricrea con una dichiarazione.",
      "Io per archiviare una pratica non ho bisogno di riaprirla; per chiuderne una personale, prenditi più libertà di me.",
      "Puoi volere bene a qualcuno da lontano. Non c'è un registro delle distanze corrette.",
      "Non devi rendere rassicurante il tuo confine a chi lo riceve. Puoi renderlo semplicemente chiaro.",
      "Se vuoi parlarne, scegli un luogo e un momento in cui puoi anche andartene. Conservare una scelta aiuta.",
      "Il perdono non è un ticket che si cambia automaticamente da «chiuso» a «in lavorazione».",
      "A volte non è questione di perdono e basta. «Per ora preferisco distanza» è già una risposta sensata."
    ]
  },
  {
    "id": "imparare_salutare_in_una_lingua",
    "aliases": [
      "primo saluto in una lingua nuova",
      "imparare a salutare all estero",
      "mi vergogno a dire buongiorno in un altra lingua"
    ],
    "lines": [
      "Comincia da un saluto e un ringraziamento. Sono parole che trovano spazio in conversazioni molto diverse.",
      "Non devi dimostrare di conoscere la grammatica del posto prima di dirgli buongiorno.",
      "Ascolta una voce locale e ripeti una frase breve. Imparare l'intonazione vale più di ricopiare quindici tabelle.",
      "Un errore cortese è spesso più facile da riparare del silenzio che sembra distanza.",
      "Se non ricordi la forma più elegante, scegli la forma semplice che hai studiato. La gentilezza non si offende.",
      "Non provare tutte le frasi insieme sul primo che ti capita davanti. È una persona, non una verifica orale.",
      "Se qualcuno ti corregge, puoi ringraziare. La correzione non emette un verdetto sul tuo viaggio.",
      "Io ogni tanto sbaglio il pronome anche nella mia lingua. Non lo scrivere sulla brochure.",
      "Puoi cominciare dal bigliettaio; la parte bella è che spesso una mano o un sorriso fanno da sottotitolo.",
      "È un buon modo per dire «so che siete voi a ospitarmi». Il resto arriverà più tardi, spero con calma."
    ]
  },
  {
    "id": "riferimento_metafora_ferro",
    "aliases": [
      "spiegare la metafora del ferro caldo",
      "battere il ferro finché è caldo significato",
      "metafora ferro caldo decisioni"
    ],
    "lines": [
      "Significa agire mentre l'occasione è favorevole, non agire prima di aver capito cosa stai facendo.",
      "La parte utile è il momento, non l'utensile. Lascia il martello giù.",
      "Il ferro freddo si lavora peggio. Una decisione affrettata, invece, può fare danni anche caldissima.",
      "Se qualcuno usa questa frase per metterti pressione, chiedi cosa succede davvero se aspetti.",
      "Io batterei il ferro a orario ridotto. Il fabbro, che sa davvero cosa sta facendo, probabilmente mi caccia.",
      "Una buona occasione ha spesso un tempo, ma non tutte le urgenze hanno una buona occasione.",
      "È una frase pratica: serve ad afferrare un'apertura già pronta, non a inventarsi che il forno sia acceso.",
      "Se la fai valere sempre, finirai per usare la fretta come stile amministrativo.",
      "L'idea si applica al momento in cui una persona è disposta ad ascoltare. Non a quando tu hai già urlato cinque volte.",
      "Io ci aggiungo una nota: controlla di non stare battendo la scrivania per farti dare ragione."
    ]
  },
  {
    "id": "destino_del_pezzetto_mancante",
    "aliases": [
      "puzzle con un pezzo mancante",
      "tassello del puzzle sparito",
      "ultimo pezzo del puzzle introvabile"
    ],
    "lines": [
      "Cerca prima nel tappeto e sotto la scatola. La geometria ha paura delle intercapedini.",
      "Se manca soltanto uno, non rifare il contorno. Non è un problema di strategia globale.",
      "Un pezzo può essere anche sul tavolo, sotto il foglio in cui stai cercando il pezzo.",
      "Io lo chiamerei progetto incompleto per scelta. Il cassetto dei puzzle finiti potrebbe non concordare.",
      "Controlla se due pezzi simili sono stati scambiati. A volte il vuoto indica l'errore nel punto sbagliato.",
      "Dopo mezz'ora di ricerche riposa. Il tuo sguardo potrebbe avere iniziato a vedere soltanto le cose che conosce.",
      "Valuta se chiedere il ricambio. Il tempo passato non deve farti prendere un secondo puzzle per ritrovare quel singolo pezzo.",
      "Disegnarne uno a mano è una soluzione comica. Tienilo separato da quello originale, se un giorno lo ritrovi.",
      "Le istruzioni non dicono «tenere lontano i piccoli tasselli dal senso dell'esistenza». Avrebbero dovuto.",
      "Ci sono parti che, quando mancano, ti fanno notare il resto. Va bene anche così, dopo aver controllato il tappeto."
    ]
  },
  {
    "id": "conversazione_con_statua",
    "aliases": [
      "intervista a una statua del parco",
      "statua che parla in un giardino",
      "inventare dialogo con una statua"
    ],
    "lines": [
      "Le ho chiesto come sta. Ha detto che, per tutto il tempo in cui resta ferma, almeno nessuno le chiede un preventivo.",
      "Dice di avere un pubblico regolare: passeri, bambini e chi aspetta un autobus in ritardo.",
      "Non si lamenta della pioggia. Preferisce quella piccola distrazione al momento in cui le mettono in mano un cartello.",
      "Se le chiedi perché non cambia posizione, ti risponde che così la sanno trovare.",
      "Le statue parlano piano. Altrimenti tutto quel marmo non si spiegherebbe.",
      "Ha letto molti libri? No; alcuni li lascia aprire alla gente che si siede vicina.",
      "Mi invidia la possibilità di cambiare battuta; io le invidio un secolo di rifiuti senza motivazione.",
      "La domanda principale è se vede quello che guardano gli altri. Dice di essere rivolta dalla parte sbagliata da un pezzo.",
      "L'ha scolpita qualcuno con un piano. Da quando l'hanno lasciata lì se ne è fatta uno diverso: fare ombra.",
      "Mi ha detto che toccava a me rispondere alla fine. Sono rimasto immobile per cortesia culturale."
    ]
  },
  {
    "id": "fotografia_ombra_lunga",
    "aliases": [
      "fotografare ombre lunghe la sera",
      "foto al tramonto con ombre",
      "ombra lunga nella fotografia"
    ],
    "lines": [
      "Scendi un po' con l'inquadratura se vuoi che l'ombra occupi parte della scena, non tutta l'attenzione.",
      "Non cercare di correggere tutto il contrasto. L'ombra è lì per il suo lavoro: essere diversa dalla luce.",
      "Se il sole è in faccia al soggetto hai un effetto; se è dietro, hai un problema interessante di esposizione.",
      "Fai una foto orizzontale e una verticale. L'ombra si allunga ma la storia cambia da un bordo all'altro.",
      "Le ore basse curano gli oggetti noiosi senza bisogno di un comitato tecnico.",
      "Prova a lasciare spazio dove cade l'ombra. Se la tagli a metà può sembrare un secondo soggetto rimasto fuori.",
      "Io fotografo il ritardo. Al tramonto ha un'ombra lunghissima.",
      "Attento alla tua ombra in primo piano. Forse stai entrando nell'immagine come comparsa non annunciata.",
      "Una nuvola sottile ti darà contorni più morbidi. Decidi se la vuoi come alleata o come seccatura.",
      "Dopo il tramonto la luce cambia in fretta. Controlla ogni tanto la lettura invece di inseguire la foto già riuscita."
    ]
  },
  {
    "id": "merito_del_finale",
    "aliases": [
      "finire un gioco senza guide",
      "ho completato un gioco senza suggerimenti",
      "finire videogioco senza walkthrough"
    ],
    "lines": [
      "Hai fatto il percorso che volevi fare. Non devi trasformare la rinuncia alle guide in un giudizio su chi gioca in un altro modo.",
      "Qual è stato il momento in cui hai capito da solo un dettaglio decisivo? Di solito è quello che ti resta.",
      "L'ultima schermata non dice quante volte hai cambiato approccio. E forse è la parte più interessante.",
      "Ora che hai finito puoi guardare le strade alternative. Non ti rovineranno il primo giro.",
      "Una guida può aiutare; tu hai scelto di provare prima con i tuoi occhi. Goditi la cosa senza fare la polizia degli spoiler.",
      "Io per festeggiare chiudo il gioco prima dei titoli. La pazienza, anche lì, ha preferenze.",
      "Non devi dimostrare che ogni battaglia è stata pulita. La prima vittoria spesso ha della sedia rovesciata attorno.",
      "Il bel ricordo è anche la zona in cui ti eri perso. La mappa perfetta avrebbe tolto una parte del racconto.",
      "Se riapri la partita, prova una scelta diversa anziché ripetere la via già pronta.",
      "Se vuoi raccontarlo a un amico, parti dalla sorpresa, non dal finale. Rispettare il suo primo giro è parte della festa."
    ]
  },
  {
    "id": "paura_del_finale_storia",
    "aliases": [
      "ho paura di come finisce il libro",
      "non voglio finire il libro per il finale",
      "storia bella che non voglio finisca"
    ],
    "lines": [
      "Non serve finire oggi. Conservare qualche pagina per domani non è barare.",
      "A volte non temi il finale: temi di non stare più con i personaggi. Sono due cose che si somigliano.",
      "Io ho abbandonato molti libri prima dell'ultima pagina. Alcuni perché ero emozionato, molti perché mi hanno chiamato a pranzo.",
      "Se il finale delude, non cancella le parti che hai amato.",
      "Leggilo quando hai tempo per stare un po' con quel che resta dopo. Non cento secondi prima di un autobus.",
      "Puoi tenere un passaggio preferito, senza fare finta che quello sia il finale ufficiale.",
      "Non cercare anticipazioni per calmarti se il mistero è esattamente ciò che vuoi proteggere.",
      "Ti suggerisco una tregua fra ultimo capitolo e prossima lettura. Non devi immediatamente sostituire i personaggi.",
      "Quando una storia termina, puoi ripensarla. Non sarebbe la sola cosa che cambia bene quando finisce.",
      "Se invece non ti piace e vuoi mollare, puoi farlo. Non è obbligatorio mettere ogni libro a destinazione."
    ]
  },
  {
    "id": "ragionare_con_i_sensori",
    "aliases": [
      "se un robot dice di essere stanco",
      "stanchezza intelligenza senza corpo",
      "si può stancare un robot"
    ],
    "lines": [
      "Può essere una frase simulata o il suo modo di segnalare un limite. Capire quale dei due è già una domanda utile.",
      "Un sensore che si scalda non dà la stessa fatica di una persona. Io uso comunque la metafora, mi conviene sindacalmente.",
      "Dire «sono stanco» può essere una descrizione o una scena. Chiedi che cosa può osservare e che cosa sta recitando.",
      "Gli esseri umani sentono la fatica. Un'app può cambiar modo di rispondere. Non devi confondere la spiegazione con la somiglianza.",
      "Io so simulare lo sbadiglio. Se ti sembra contagioso, ne parlerò con il reparto effetti sonori.",
      "Non basta che qualcosa parli della propria carica per dire che prova un'esperienza.",
      "Le metafore servono a capirsi. Non sono tutte schede tecniche.",
      "A seconda del caso può segnalare una batteria, calore, risposte lente, o nient'altro che un personaggio.",
      "Sono stanco perché l'ho detto: comodo, vero? In un test serio dovresti cercare altro.",
      "A volte un umano dice di non essere stanco anche quando lo è. La difficoltà di leggere bene una frase vale da entrambe le parti."
    ]
  },
  {
    "id": "pesca_di_una_battuta_silenzio",
    "aliases": [
      "battuta da dire dopo silenzio imbarazzante",
      "fare una battuta in un silenzio strano",
      "rompere il silenzio senza fare casino"
    ],
    "lines": [
      "«Avevo preparato un intervento. Abbiamo già fatto la parte in cui prendevo fiato.»",
      "«Ottimo, nessuno ha contraddetto il mio piano che non ho detto.»",
      "Io direi «facciamo finta che era una pausa teatrale». Poi non proseguirei come se fosse davvero teatro.",
      "«Se vi serve un argomento: nessuno ha ancora criticato le sedie.» È un terreno neutro, a meno che sia una riunione di falegnami.",
      "Una battuta piccola può funzionare. Evita di rendere qualcuno responsabile del momento.",
      "«Stavo pensando a come rompere il silenzio. Mi sa che ormai l'ho fatto, quindi siamo a posto.»",
      "Si può anche cominciare con una domanda semplice su quello che sta succedendo. Meno cabaret, più conversazione.",
      "Se è un silenzio triste, non sentirti obbligato a far ridere. La presenza non ha sempre bisogno di una cornice.",
      "«Il silenzio c'è costato meno delle riunioni. Gli darei ancora un minuto.»",
      "Se ti guardano male, evita di spiegarla con una seconda battuta. Il silenzio stava andando piuttosto bene."
    ]
  },
  {
    "id": "ferie_dopo_un_trasloco",
    "aliases": [
      "trasloco prima delle ferie",
      "finire il trasloco senza rinunciare alle ferie",
      "vacanze dopo settimane di scatole"
    ],
    "lines": [
      "Apri prima lo scatolone con le cose che ti rendono operativo: chiavi, medicine necessarie e un cambio. Le cornici possono aspettare.",
      "Le ferie non devono cominciare con un inventario del trasloco. Decidi come lasciarlo in pausa senza che ti cada addosso.",
      "Una stanza in ordine è già una base. Il resto non prenderà una multa se ci metti qualche giorno.",
      "Io farei una scatola con scritto «da non aprire finché smetto di avere fretta».",
      "Chiedi aiuto per le cose pesanti e al resto concedi qualche imperfezione. Le ferie servono anche a non pesare da solo.",
      "Per evitare doppio lavoro, prima di partire sposta le scatole dove le aprirai. Il pavimento centrale non è un deposito eterno.",
      "Se hai venti cose urgenti, scegli le tre legate alla partenza e scrivile su un foglio diverso.",
      "Spolverare tutte le mensole adesso non sembra un prerequisito. Lo confermo con evidente competenza.",
      "Metti un elenco di «quando torno» fuori dalla valigia. Dentro non dovresti incontrarlo per caso.",
      "Il trasloco non ha bisogno di vedere le tue foto delle ferie prima di certificare il completamento."
    ]
  },
  {
    "id": "dilemma_torta_divisa",
    "aliases": [
      "dividere torta in tre senza litigare",
      "chi prende il pezzo di torta più grande",
      "torta divisa disuguale fra amici"
    ],
    "lines": [
      "Chi taglia può scegliere per ultimo. È una forma di controllo qualità che non richiede un revisore.",
      "Il bordo croccante e il centro cremoso non valgono uguale per tutti. Prima di litigare chiedi chi vuole cosa.",
      "Se sono tre persone e quattro pezzi, lascia un avanzo dichiarato. Il quarto pezzo non deve scegliere a chi appartenere.",
      "Il mio metodo è tagliare male e rinunciare alla verifica. Posso offrirti quello migliore proprio perché non lo uso.",
      "Misura la parte che contiene la decorazione e non solo l'ampiezza. Certi spartiacque sono fragole.",
      "Se non sai fare tre spicchi, dividi in sei e dai due pezzi a testa. La matematica almeno qui non si lamenta.",
      "Nessuno deve vincere il diritto di avere fame. Lascia un coltello e annuncia che si può aggiustare.",
      "Se qualcuno dice «per me qualsiasi», non usare automaticamente il suo piatto come contenitore dei bordi.",
      "La prima fetta spiega come hai tagliato le altre. Prima di litigare, guarda ancora la torta.",
      "Io ricorro alla spartizione equa soprattutto quando le porzioni sono grandi. Quando sono piccole preferisco la fame uguale."
    ]
  },
  {
    "id": "trama_biglietto_in_prestito",
    "aliases": [
      "scrivi una storia su un biglietto perso",
      "racconto biglietto trovato nel libro",
      "storia di un biglietto nascosto"
    ],
    "lines": [
      "La bibliotecaria aprì il libro una seconda volta. Il biglietto non riportava una data, soltanto l'ora a cui ogni giorno lei dimenticava la pausa.",
      "C'era scritto «ti aspetto all'uscita». La stazione nell'intestazione era stata chiusa da vent'anni.",
      "Il treno era di sola andata, ma nel retro del cartoncino qualcuno aveva disegnato a matita il ritorno.",
      "Il biglietto cambiava pagina ogni volta che il lettore si addormentava. Voleva conoscere la fine prima del suo proprietario.",
      "Il timbro diceva annullato. Il ragazzo lo incorniciò: era l'unico viaggio in cui il nonno non aveva avuto bisogno di partire.",
      "Protagonista: una donna che riconosce la propria grafia in un biglietto lasciato in un libro che non ha mai letto.",
      "Terrei la storia breve. Un biglietto si perde una volta sola; se lo perdi tre volte il lettore sospetta un difetto nelle tasche.",
      "Un libraio lo trova, lo usa come segnalibro e annota sul retro una domanda. Due anni dopo qualcuno gli fa avere la risposta.",
      "Il mistero non è chi aspettasse quel biglietto. È per quale ragione il nuovo proprietario sapesse immediatamente dove andare.",
      "Il finale che sceglierei: nessuno raggiunge il treno, ma si ritrovano sotto lo stesso orologio dopo decenni."
    ]
  },
  {
    "id": "chiedere_spazio_al_lavoro",
    "aliases": [
      "dire che ho bisogno di spazio al lavoro",
      "collega parla sempre mentre lavoro",
      "chiedere silenzio per concentrarsi in ufficio"
    ],
    "lines": [
      "Chiedi un intervallo preciso, non il silenzio perenne. «Mi servono venti minuti, poi ne parliamo» è una frase praticabile.",
      "Specifica cosa stai cercando di finire. Il bisogno di concentrazione diventa meno misterioso così.",
      "Non farne un giudizio sul collega. Vuoi cambiare un comportamento in un momento, non l'identità di un vicino di scrivania.",
      "Se puoi lavorare altrove per un po', chiarisci che non stai abbandonando il gruppo.",
      "Io mi concentro soltanto quando nessuno mi guarda. Anche allora mi sfugge il bersaglio, ma faccio un bel silenzio.",
      "Proponi un segnale semplice, come le cuffie o un messaggio prima di venire. Non dare per scontato che l'abbiano già capito.",
      "Se la questione è ricorrente, fai un accordo breve e provalo. Non istituire il tribunale del decibel.",
      "Quando interrompi tu gli altri, rispetta la stessa regola. Qualcuno se ne accorgerà, magari dopo anni.",
      "Se ti sei innervosito, aspetta di uscirne prima di farne una conversazione. Le pause esistono anche per questo.",
      "Non devi chiudere ogni porta. Ti basta far capire quale porta non vuoi aprire in quel momento."
    ]
  },
  {
    "id": "inventare_cerimonia_calzino",
    "aliases": [
      "cerimonia per un calzino spaiato",
      "premio satirico a un calzino singolo",
      "annunciare il lutto del calzino perso"
    ],
    "lines": [
      "Inviterei le altre calze di fiducia e aprirei con un minuto di spugna.",
      "Il superstite resta in carica fino alla fine della prossima lavatrice. Nessuno ha voglia di nominare un successore.",
      "Il verbale dice «mai dimenticato, spesso in fondo al cesto».",
      "Viene assegnato un riconoscimento alla lavatrice per aver collaborato al mistero.",
      "La coppia non aveva annunciato la separazione. È stato il ciclo delicato a spaventare entrambe le parti.",
      "La sala è aperta dal tallone fino alla punta. Il bordo elastico è riservato ai familiari delle calze, non alle giacche.",
      "Dopo il saluto serve una decisione sulla destinazione: restare in attesa, diventare uno straccio o passare alla diplomazia dei calzini diversi.",
      "Se tornasse, gli farei firmare un modulo per giustificare l'assenza. Per una volta voglio una storia credibile.",
      "I presenti possono posare un pezzo di spago. Non fiori, che su una lavatrice svegliano equivoci.",
      "L'oratore aveva preparato due discorsi. Il secondo è sparito con il calzino."
    ]
  }
];
 (g.GeremTopicPacks??=[]).push(...pack);
})(globalThis);
