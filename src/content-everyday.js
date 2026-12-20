/* F4-AB-C — ampliamento editoriale. Le battute sono scritte una per una. */
(function(g){
 'use strict';
 const stories = [
  [
    "manutenzione_moka",
    [
      "fondo della moka",
      "caffettiera che borbotta",
      "moka sul fornello",
      "moca",
      "caffettiera",
      "caffettiera moka"
    ],
    [
      "Il borbottio finale della moka è il segnale di spegnere, non un invito a litigarci.",
      "Non pressare il caffè nella moka. Stai facendo colazione, non compattando il fascicolo del personale.",
      "Usa una fiamma bassa: la moka apprezza il passo lento. Finalmente un elettrodomestico allineato al mio contratto.",
      "Se il gusto è amaro, spegni prima e prova una macinatura adatta alla moka. Non aggiungere una riunione di verifica.",
      "Un pennellino e un risciacquo aiutano più dei grandi discorsi sul caffè. Peccato, avevo già stampato le slide."
    ]
  ],
  [
    "valigia_leggera",
    [
      "valigia leggera",
      "bagaglio per un weekend",
      "fare i bagagli",
      "borsone per un weekend",
      "fare la valigia",
      "bagaglio leggero da cabina"
    ],
    [
      "Prepara i vestiti per abbinamenti, non per singole catastrofi meteorologiche.",
      "Un cambio già nella borsa piccola vale più di tre maglie in fondo alla valigia che fa un viaggio per conto suo.",
      "Le scarpe occupano spazio anche dentro: gli abiti non hanno ancora votato contro l’uso dei calzini come riempitivo.",
      "Controlla peso e dimensioni dal vettore prima di riempire il bagaglio. È il metro, non io, quello che non perdona.",
      "Prova a camminare con la valigia per un minuto. Se a casa ti pesa, sulle scale della stazione non diventa poetica."
    ]
  ],
  [
    "regali_senza_dramma",
    [
      "regalo di compleanno",
      "pensierino di compleanno",
      "regalo per un amico",
      "idee per un regalo",
      "regalo last minute",
      "regalo dell ultimo minuto"
    ],
    [
      "Pensa a qualcosa che la persona usa già, ma in una versione che si concederebbe di rado. Io, per esempio, un pomeriggio senza notifiche.",
      "Regala un’esperienza con data flessibile: il calendario non deve diventare il secondo destinatario del regalo.",
      "La dedica dice che ci hai pensato. La ricevuta nel pacchetto dice esattamente quando.",
      "Se non conosci taglia o gusti, evita di indovinarli: tira a sorte il colore soltanto quando il colore è irrilevante.",
      "Un oggetto piccolo e preciso batte un cesto generico enorme. Questo vale anche per le scuse."
    ]
  ],
  [
    "bici_catena",
    [
      "catena della bici",
      "catena della bicicletta",
      "catenaccio della bicicletta",
      "foratura bicicletta",
      "gomma della bici bucata",
      "manutenzione della bici"
    ],
    [
      "Prima di lubrificare la catena togli il vecchio sporco. Cementarlo con altro olio è una specialità amministrativa.",
      "Una gomma bucata non si risolve gonfiandola più convinti. Tocca trovare il foro, anche a me dispiace.",
      "Fai girare la ruota a bici sollevata. Se la senti strusciare, non serve un altro chilometro per confermarlo.",
      "Segna la posizione del foro rispetto alla valvola: quel sassolino ha lasciato un indirizzo.",
      "Asciuga la catena e togli l’olio in eccesso. Se qualche goccia voleva restare per gli straordinari, la congediamo."
    ]
  ],
  [
    "stendino_eroico",
    [
      "bucato che puzza",
      "panni umidi",
      "lavatrice che puzza",
      "stendere il bucato",
      "stendere i panni",
      "detersivo lavatrice"
    ],
    [
      "I panni asciugano meglio se distanziati. Il mio ufficio l’ha scoperto durante una riunione particolarmente affollata.",
      "Più detersivo non è sempre meglio: se resta schiuma dopo il risciacquo, hai organizzato un bagno termale involontario.",
      "Non lasciare il bucato bagnato nel cestello. Lì dentro l’unica cosa che fa gli straordinari è l’odore.",
      "Lascia asciugare oblò e guarnizione dopo il lavaggio. Nemmeno alla lavatrice piace stare chiusa con i propri pensieri.",
      "Leggi l’etichetta prima di lavare il maglione. Altrimenti potresti regalare un capo nuovo a un bambino di quattro anni."
    ]
  ],
  [
    "file_foto_ordinati",
    [
      "organizzare le foto",
      "riordinare le fotografie",
      "foto duplicate",
      "archivio foto",
      "backup delle foto",
      "gestire tante foto"
    ],
    [
      "Organizza prima per anno e per evento. Se ordini tutto per nome del file, il protagonista del tuo matrimonio diventa IMG_3842.",
      "Fai una copia prima di cancellare i duplicati. Un doppione è fastidioso; un ricordo eliminato con sicurezza è peggio.",
      "Non scambiare foto quasi uguali per copie identiche. A volte una contiene l’unico sorriso non negoziato.",
      "Rinomina a gruppi con una data. Eviterai di riaprire Novellino_finale_definitivo_VERAMENTE.",
      "Per un backup conta anche provare a recuperare un file. Sulla carta pure io risulto reperibile."
    ]
  ],
  [
    "audio_riunione",
    [
      "microfono che non va",
      "microfono non funziona",
      "audio della videochiamata",
      "microfono spento",
      "cuffie non si sentono",
      "problema microfono"
    ],
    [
      "Controlla microfono selezionato e autorizzazione del sito. La mia parte preferita è quando basta togliere il muto.",
      "Registra cinque secondi in locale: se la voce c’è, il microfono ha un alibi e tocca alla videochiamata.",
      "Con cuffie Bluetooth, controlla separatamente ingresso e uscita. Non tutti i dispositivi accettano la doppia mansione.",
      "Se c’è eco, prova una sola sorgente audio nella stanza. Le casse non sono tenute a ripetere il verbale.",
      "Prima del prossimo colloquio fai una prova con una persona, non con venti testimoni."
    ]
  ],
  [
    "maltempo_piante_casa",
    [
      "pianta con foglie gialle",
      "pianta da appartamento",
      "innaffiare le piante",
      "piante da interno",
      "terriccio sempre umido",
      "rinvasare una pianta"
    ],
    [
      "Il terriccio sempre bagnato è un indizio, non una richiesta di rabbocco. Toccalo prima di innaffiare.",
      "Prima di rinvasare controlla che il vaso abbia fori. Anche le piante hanno diritto a una via di fuga.",
      "Spostala vicino alla luce gradualmente. Non serve passare dall’angolo del soggiorno a tre ore di sole all’improvviso.",
      "Le foglie vecchie possono ingiallire da sole. Se diventano tutte gialle insieme, la pianta ha convocato un’assemblea.",
      "Prova un cambiamento per volta. Altrimenti la foglia guarisce e il terriccio si prende il merito per nepotismo."
    ]
  ],
  [
    "libri_incompiuti",
    [
      "libro lasciato a metà",
      "leggere più libri",
      "blocco del lettore",
      "riprendere a leggere",
      "club del libro",
      "gruppo di lettura"
    ],
    [
      "Leggi due pagine prima di decidere se continuare. È una prova breve, non un giuramento sul catalogo.",
      "Puoi abbandonare un libro. L’autore non riceve la notifica e io non scrivo il verbale.",
      "Per un gruppo di lettura scegli un capitolo con una domanda aperta. Eviterai quaranta minuti di «bello, però».",
      "Riprova in un momento diverso della giornata. A me, per esempio, alle sette non piace neanche una scritta sul citofono.",
      "Non contare soltanto le pagine. Se l’ultima frase ti ha fatto chiudere il libro per pensarci, hai comunque letto."
    ]
  ],
  [
    "scadenze_realistiche",
    [
      "pianificare la settimana",
      "organizzare la giornata",
      "agenda settimanale",
      "troppe scadenze",
      "scadenze sovrapposte",
      "gestire le priorità"
    ],
    [
      "La settimana non è tutta libera solo perché le caselle sono bianche. Ci devi infilare anche il tempo per arrivare da una all’altra.",
      "Metti in agenda l’inizio della cosa, non solo il giorno in cui il ritardo diventa pubblico.",
      "Scrivi un’azione precisa: «chiamare Marco» si fa, «sistemare tutto» resta a prendere polvere.",
      "Quando due scadenze litigano, chiedi quale può slittare invece di abbassare il sonno. Il sonno non era nemmeno in copia.",
      "Lascia una casella libera per l’imprevisto. Anch’io mi presento sempre senza convocazione."
    ]
  ],
  [
    "salvadanaio",
    [
      "mettere soldi da parte",
      "bilancio domestico",
      "spese di casa",
      "risparmiare sulle spese",
      "tenere traccia delle spese",
      "spese mensili"
    ],
    [
      "Prima fai un mese di fotografia delle spese. Chiudendo gli occhi sul totale non ottieni uno sconto.",
      "Separa spese ricorrenti e sorprese. La bolletta annuale non è una sorpresa: è solo puntuale in un posto che non guardi.",
      "Registra pochi gruppi che puoi davvero cambiare. Separare tutti i tipi di merendine è un hobby, non una delega al bilancio.",
      "Decidi quanto mettere da parte dopo aver contato l’essenziale. Il resto non può essere tutto «poi vediamo».",
      "I piccoli importi ripetuti contano, ma guarda anche i contratti grossi. Non colpevolizzare il caffè per un abbonamento mai aperto."
    ]
  ],
  [
    "dormire_bene",
    [
      "fatica ad addormentarmi",
      "non riesco a dormire",
      "ritmo del sonno",
      "coricarsi presto",
      "riposare meglio",
      "andare a letto tardi"
    ],
    [
      "Abbassa luci e stimoli prima di coricarti. Il cervello non ha un interruttore, anche se io ne abuso.",
      "Prova un orario di risveglio abbastanza regolare. Il lunedì continuerà a esistere, ma almeno non arriverà travestito.",
      "Se l’insonnia continua o rovina le giornate, parlane con un professionista: il mio diploma è stato stampato su un promemoria.",
      "Se usi il letto come cinema, ufficio e mensa, non stupirti se il cervello non indovina a quale funzione sei andato.",
      "Tieni le preoccupazioni su un foglio e il foglio fuori dal letto. Non è un incantesimo, è smistamento pratiche."
    ]
  ],
  [
    "piatti_in_avanzo",
    [
      "avanzi di cena",
      "riutilizzare gli avanzi",
      "avanzi in frigorifero",
      "cibo avanzato",
      "cena con gli avanzi",
      "recuperare gli avanzi"
    ],
    [
      "Controlla come e da quanto tempo sono conservati. Una cena d’avanzi non deve diventare archeologia.",
      "Una verdura già cotta può finire in una frittata; non chiamarla reinvenzione se stai soltanto salvando la ciotola.",
      "Scalda solo la porzione che mangerai. L’altra non ha chiesto di essere convocata più volte.",
      "Segna la data sui contenitori. La forma della vaschetta non indica se dentro ci sia il pranzo di ieri.",
      "Usa consistenze a contrasto: se hai solo una crema avanzata, un’aggiunta croccante è più utile di un titolo francese."
    ]
  ],
  [
    "foto_con_luce",
    [
      "ritratto fotografico",
      "fotografare le persone",
      "luce del ritratto",
      "foto in controluce",
      "ritratto in casa",
      "luci per le foto"
    ],
    [
      "Mettiti vicino a una finestra di lato. È lo studio fotografico che la casa stava già pagando.",
      "Fai un passo indietro invece di infilare il telefono in faccia: un naso può essere protagonista anche senza invadere il set.",
      "Abbassa l’inquadratura all’altezza degli occhi. Dall’alto perfino un dirigente sembra un bambino richiamato.",
      "Controlla lo sfondo prima dello scatto. La lampada che spunta dalla testa non se ne va col filtro.",
      "Chiedi di fare qualcosa di semplice invece di dire «sii naturale». Quell’ordine ha rovinato più sorrisi di me."
    ]
  ],
  [
    "fila_sportello",
    [
      "fare la fila",
      "fila allo sportello",
      "numero allo sportello",
      "prendere il numerino",
      "coda al comune",
      "aspettare il turno"
    ],
    [
      "Il numerino è una promessa, non un orario. Non ho mai visto un display impegnarsi per iscritto.",
      "Tieni pronti documento e richiesta. Alla frase «allora, praticamente…» la coda inizia una seconda volta.",
      "Controlla se c’è una prenotazione prima di uscire. È lecito saltare la fila solo quando la fila ti ha dato appuntamento.",
      "Se il display avanza di quattro numeri in un minuto non esultare: sono quelli che avevano già rinunciato.",
      "Lo sportello sbagliato si riconosce dalla frase «deve rifare la fila», pronunciata con sollievo."
    ]
  ],
  [
    "parlare_in_pubblico",
    [
      "parlare in pubblico",
      "discorso in pubblico",
      "presentare un progetto",
      "paura di presentare",
      "preparare un discorso",
      "intervento davanti a persone"
    ],
    [
      "Apri con la frase che vuoi far ricordare. «Buongiorno, mi sentite?» è una prova tecnica, anche se la applaudono.",
      "Prova il discorso ad alta voce con un timer. È la parte in cui scopri che ogni inciso ha avuto tre figli.",
      "Non imparare tutto a memoria: tieni una scaletta di passaggi. Se salti una parola, il pubblico non ha il copione per chiamare i carabinieri.",
      "Se perdi il filo, fai una pausa e torna al punto successivo. Lo faccio da anni e nessuno mi ha mai accusato di parlare troppo in fretta.",
      "Una foto e una frase leggibile battono una diapositiva che richiede gli occhiali di una persona diversa in ogni fila."
    ]
  ],
  [
    "messaggio_difficile",
    [
      "chiedere scusa",
      "messaggio di scuse",
      "scrivere scuse",
      "fare pace",
      "dire che mi dispiace",
      "scusarmi con un amico"
    ],
    [
      "Comincia da quello che hai fatto tu, non da come l’altro l’ha presa. Ti risparmi il capolavoro «mi dispiace se».",
      "Proponi una riparazione concreta e poi lascia spazio alla risposta. Le scuse non sono un ordine di riappacificazione.",
      "Se devi fare una precisazione, falla dopo aver detto chiaramente che ti dispiace. La nota a piè di pagina non può essere tutto il documento.",
      "Un messaggio breve può aprire il dialogo; non cercare di vincere la discussione dentro le parentesi.",
      "Se hai chiesto scusa, non pretendere il rimborso dell’imbarazzo. Fa parte del prezzo, l’ho controllato."
    ]
  ],
  [
    "biblioteca_ricerca",
    [
      "fonti da cercare",
      "fatti in un articolo",
      "verificare una citazione",
      "fonte storica",
      "fonti affidabili",
      "bibliografia di una ricerca"
    ],
    [
      "Per una citazione cerca testo, pagina ed edizione. Il mio «l’ho letto da qualche parte» non fa bibliografia.",
      "Due siti che si copiano non sono due fonti: sono una riga contata con entusiasmo.",
      "Guarda la data di pubblicazione e quella del fatto. Anche le notizie vecchie sanno vestirsi da novità.",
      "Una fonte primaria può sbagliare e una secondaria può spiegare bene. Prima guarda come lo sanno, poi il titolo.",
      "Segna anche la fonte che smentisce il dato. Altrimenti stai collezionando conferme, un hobby a cui tengo molto."
    ]
  ],
  [
    "manuale_lenzuola",
    [
      "montare un mobile",
      "istruzioni del mobile",
      "libretto di montaggio",
      "mobile da montare",
      "viti di un mobile",
      "assemblare una libreria"
    ],
    [
      "Prima conta pezzi e viti. Scoprire l’assenza del fianco destro al punto 46 è un genere narrativo a sé.",
      "Non stringere tutte le viti subito. Lascia un filo di gioco finché i pannelli non decidono di allinearsi.",
      "Usa il cartone dell’imballo sotto ai pannelli. Il pavimento non ha firmato per fare da banco di lavoro.",
      "Controlla il verso dei pezzi prima del passo successivo. Il mobile non colloquia: se sbagli, te lo dice al contrario.",
      "Se il libretto raccomanda due persone, non contare me. Posso offrirti al massimo un coro di obiezioni."
    ]
  ],
  [
    "posta_spedizione",
    [
      "preparare un pacco",
      "spedire un pacco",
      "etichetta del pacco",
      "imballare un regalo",
      "imballaggio di un pacco",
      "ritiro del pacco"
    ],
    [
      "La scatola non deve essere né un vestito attillato né un monolocale vuoto. Riempi gli spazi liberi.",
      "Scrivi destinatario e mittente in modo leggibile. Una sola delle due persone ha voglia di ricevere il pacco.",
      "Le vecchie etichette vanno tolte. Il lettore ottico non è addestrato a interpretare la tua fase della vita precedente.",
      "Una foto del contenuto e dell’imballo può aiutare se serve un reclamo. La foto del corriere triste meno.",
      "Controlla il limite di peso prima di chiudere tutto. Riaprire un pacco nastrato è una disciplina, ma non dà medaglie."
    ]
  ]
];
 (g.GeremTopicPacks??=[]).push(...stories.map(([id,aliases,lines])=>({id,aliases,lines})));
})(globalThis);
