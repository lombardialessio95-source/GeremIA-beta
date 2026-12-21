/* F6-H: replies on low-stakes science, history, and fiction editing. */
(function(g){'use strict';
const topics=[
  {
    "id": "f6h_wz_cur_clessidra_sabbia",
    "aliases": [
      "funzionamento della clessidra a sabbia",
      "come misura il tempo la clessidra",
      "granelli nella clessidra"
    ],
    "lines": [
      "Misura un intervallo, non sa che ore sono. Puoi aspettare il tè, ma non chiederle se sei in ritardo.",
      "Il collo stretto limita il numero di granelli che passano alla volta. Se si incastrano, il tempo non si ferma: si ferma l'attrezzo.",
      "Un granello, da solo, scende in un istante. Mettine tanti nello stesso posto e ottieni l'antica invenzione della fila.",
      "Per controllarla serve un riferimento indipendente. Due clessidre che si danno ragione potrebbero essere soltanto della stessa marca.",
      "Se la giri a metà, dai all'intervallo un inizio impreciso. È un ottimo strumento, ma non gestisce i pentimenti.",
      "L'umidità può far aderire i granelli. Il tempo atmosferico entra così in concorrenza diretta con quello che stavi misurando.",
      "La durata dipende dalla struttura e dalla sabbia. Raddoppiare l'altezza del vetro non è come chiedere un giorno in più.",
      "La misura non ha bisogno di lancette, ma di gravità. È una delle poche collaborazioni che non richiede convocazione."
    ]
  },
  {
    "id": "f6h_wz_cur_meridiana_portatile",
    "aliases": [
      "perché meridiana fa ombra",
      "funzionamento meridiana solare",
      "leggere orologio solare"
    ],
    "lines": [
      "L'ombra cambia direzione via via che il Sole sembra muoversi nel cielo. L'indice sta fermo e può assumersene tutto il merito.",
      "Una meridiana va orientata e progettata per il suo luogo. Portarsela in valigia è più facile che convincerla al nuovo indirizzo.",
      "Il mezzogiorno solare è quando il Sole culmina, non l'istante deciso dall'orologio del telefono.",
      "Non tutte le linee devono avere la stessa distanza sul quadrante. La geometria ha respinto la richiesta di essere ordinata a colpo d'occhio.",
      "Il tempo solare apparente e quello civile possono divergere. Non è il muro che è in ritardo: ha scelto un altro riferimento.",
      "Un'ombra netta si legge bene. Una nuvola invece archivia provvisoriamente la procedura.",
      "La lunghezza dell'ombra cambia anche con la stagione. Un dito sul quadrante non è un sostituto della latitudine.",
      "Una meridiana notturna, con buona visibilità, indica che questa era proprio una cattiva domanda."
    ]
  },
  {
    "id": "f6h_wz_cur_stenografia_scopo",
    "aliases": [
      "perché si usava la stenografia",
      "a cosa serve la stenografia",
      "scrittura stenografica rapida"
    ],
    "lines": [
      "Abbrevia quello che scrivi per seguire il parlato. Non è una licenza per consegnare a chiunque un foglio illeggibile.",
      "Molti sistemi rappresentano suoni o sequenze frequenti. Una lingua diversa può richiedere scorciatoie diverse, non soltanto una penna più nervosa.",
      "La rapidità vale poco se nessuno riesce a rileggere. Anche gli appunti più veloci devono ricordarsi dove abitano.",
      "In alcuni lavori serviva raccogliere un intervento senza interromperlo. Immagina la democrazia mentre cinque persone dettano lentamente ogni vocale.",
      "La carta non corregge da sola i segni ambigui. Il contesto è un collega utile, se gli lasci abbastanza frase.",
      "Oggi audio e strumenti digitali offrono altre strade. Prendere nota in tempo resta utile quando vuoi già orientarti nel discorso.",
      "Non confonderla con il semplice usare iniziali: i sistemi danno criteri stabili a segni e combinazioni.",
      "Se la studi per curiosità, trascrivi prima una frase breve e rileggila domani. Il giudice più severo è te stesso fuori contesto."
    ]
  },
  {
    "id": "f6h_wz_cur_carta_carbone",
    "aliases": [
      "come funzionava la carta carbone",
      "duplicare con carta carbone",
      "foglio copiativo a carbone"
    ],
    "lines": [
      "La pressione trasferisce uno strato pigmentato al foglio sotto. Scrivere la stessa lettera due volte era considerato eccesso di zelo.",
      "Il lato colorato deve guardare il foglio da copiare. Al contrario firmi il retro dell'originale e perdi anche il piacere della scoperta.",
      "Più fogli impili, meno arriva la pressione in fondo. L'ultima copia è quella che è presente senza aver capito bene.",
      "Una macchina per scrivere esercita colpi regolari; con una penna leggera certi tratti spariscono dalle copie.",
      "Non è una fotocopia: nasce nello stesso gesto con cui scrivi l'originale. I due documenti non hanno avuto tempo di litigare.",
      "Prima di riprovare, metti via il foglio già segnato. Una scritta indecifrabile in trasparenza non è un sistema di archiviazione.",
      "Una piega sotto il foglio può diventare una bella riga indipendente. La carta non distingue fra intenzione e incidente.",
      "Per capire l'effetto prova a scrivere su più fogli e guarda l'impronta. L'impronta senza pigmento è la versione che si è dimenticata del vestito."
    ]
  },
  {
    "id": "f6h_wz_cur_manoscritto_palinsesto",
    "aliases": [
      "perché si cancellavano i palinsesti",
      "manoscritto palinsesto significato",
      "pergamena riutilizzata palinsesto"
    ],
    "lines": [
      "Un palinsesto è materiale scritto riutilizzato dopo aver rimosso o attenuato il testo precedente. Lo scaffale apprezzava; l'autore forse no.",
      "La pergamena era preziosa. Prima di comprare un altro foglio potevi chiedere a quello sotto di avere meno ambizioni.",
      "Il testo più recente non è necessariamente quello che interessa di più agli studiosi. Il passato non si dispone per qualità di calligrafia.",
      "I segni restano in misura variabile. Non provare a leggere ogni macchia come se un intero libro aspettasse di tornare in servizio.",
      "Tecniche di acquisizione a diverse lunghezze d'onda possono aiutare a distinguere tracce sovrapposte, senza dover strappare via alcunché.",
      "È una testimonianza non solo di cosa si scriveva, ma di cosa valeva la pena riutilizzare. L'economia può lasciare margini molto affollati.",
      "Uno strato non contraddice automaticamente l'altro. La stessa pagina può contenere due secoli che non sapevano di condividere il tavolo.",
      "La parola si usa anche in altri sensi: l'idea comune è una struttura organizzata con tracce o parti sovrapposte."
    ]
  },
  {
    "id": "f6h_wz_cur_scacchiera_citta_romana",
    "aliases": [
      "cardo e decumano",
      "strade romane a griglia città",
      "urbanistica romana cardo decumano"
    ],
    "lines": [
      "Cardo e decumano erano assi di riferimento in molti impianti romani. Non ogni vicolo vecchio ne riceve automaticamente una quota.",
      "Una griglia organizza spazi e itinerari. Può essere utile anche a chi voleva andare al mercato senza passare tre volte davanti al vicino.",
      "La topografia può cambiare il piano. I monti non accettavano correzioni urbane al margine.",
      "Talvolta gli allineamenti storici rimangono in strade o confini molto successivi. Non significa che ogni lastra abbia conosciuto gli stessi sandali.",
      "Orientamenti e usi reali variano, quindi non basta sapere che due strade si incrociano per avere una prova archeologica.",
      "Una pianta può essere più facile da difendere o da espandere, ma prima bisogna capire dove passano acqua e traffico.",
      "Il nome moderno di una via può ricordare un asse antico o una ricostruzione erudita. I cartelli stradali non testimoniano sotto giuramento.",
      "Quando osservi una mappa, prova a distinguere l'impianto originario dagli aggiustamenti. Anche le città vecchie si sono cambiate d'abito."
    ]
  },
  {
    "id": "f6h_wz_cur_fontana_citta_antica",
    "aliases": [
      "fontane pubbliche città antiche",
      "ruolo delle fontane in città antica",
      "perché fontane erano importanti anticamente"
    ],
    "lines": [
      "Una fontana pubblica poteva essere un punto d'acqua, non solo il posto dove oggi conviene fare la foto.",
      "Distanza e accesso cambiavano la giornata di chi doveva trasportare acqua. La storia era anche quanta ne entrava nel recipiente.",
      "Non tutte usavano lo stesso sistema: acquedotti, sorgenti e riserve locali dipendevano dall'ambiente e dalle risorse.",
      "La manutenzione del flusso conta quanto il monumento. Una bella iscrizione non riempie la brocca.",
      "Alcune fontane ostentavano risorse e potere cittadino. Un getto alto faceva propaganda senza saper pronunciare una parola.",
      "Una fonte a cui si accede spesso crea incontri. Conviene immaginare anche la coda, che raramente ha avuto uno scultore.",
      "Nel descriverne una, separa struttura originale e restauri. Molta storia dell'acqua è stata ristrutturata per non farla passare dal bagno del vicino.",
      "Se cerchi chi la usava, guarda percorso, quota e accessi. Una didascalia sugli amministratori è raramente tutto il quartiere."
    ]
  },
  {
    "id": "f6h_wz_cur_banconota_filonigrana",
    "aliases": [
      "perché le banconote hanno filigrana",
      "filigrana nella carta moneta",
      "motivo della filigrana carta"
    ],
    "lines": [
      "La filigrana nasce dalle differenze di struttura o spessore della carta. Non è semplicemente un disegno stampato in superficie.",
      "In controluce certe zone lasciano passare più luce. Il foglio mostra una seconda faccia senza essere costretto a voltarsi.",
      "Anche alcune carte non monetarie hanno filigrane. Metterci un marchio non significa dichiararle mezzo di pagamento.",
      "È un elemento di riconoscimento, non l'unico controllo. Il foglio ha diritto di non sostenere da solo l'intera economia.",
      "Si possono trovare segni simili su documenti storici. Associare con certezza una data richiede più lavoro di guardare un simbolo.",
      "La luce riflessa e quella trasmessa non mettono in risalto le stesse cose. Il foglio non ha imbroccato un turno segreto di notte.",
      "Non confonderla col filo di sicurezza, che è un elemento distinto. A un portafoglio non interessa; al tecnico sì.",
      "Prima delle immagini digitali era già possibile inserire identità e marca nella carta stessa. Il supporto non si accontentava di restare bianco."
    ]
  },
  {
    "id": "f6h_wz_cur_conchiglia_orecchio",
    "aliases": [
      "perché nella conchiglia si sente il mare",
      "suono conchiglia orecchio",
      "rumore del mare nella conchiglia"
    ],
    "lines": [
      "La conchiglia modifica il rumore che la circonda e favorisce alcune frequenze. Non si è portata dietro un'onda.",
      "Prova con una tazza vuota senza serrare l'orecchio. Sentirai qualcosa di simile e risparmierai al mare un viaggio.",
      "Movimenti dell'aria e rumori locali forniscono ciò che la cavità rende più percepibile. Il silenzio perfetto metterebbe in difficoltà il racconto.",
      "Forme diverse danno rumori diversi. È uno dei pochi casi in cui è ragionevole chiedere alla tazza come suona.",
      "La forma non genera un archivio di acqua, genera risonanze. È più fisica che nostalgia.",
      "Avvicinando e allontanando la cavità si cambia il suono. La spiaggia, almeno stavolta, è rimasta dov'era.",
      "La somiglianza con le onde è una lettura plausibile del cervello. Non serve crederci per ascoltarla volentieri.",
      "Soffiare nella conchiglia è un'altra azione: stai fornendo anche tu un flusso. Il mare si dissocia da quel che ne verrà fuori."
    ]
  },
  {
    "id": "f6h_wz_cur_odore_pioggia_terra",
    "aliases": [
      "odore di pioggia sulla terra",
      "cos'è il petricore",
      "perché la pioggia profuma sul secco"
    ],
    "lines": [
      "Il petricore è legato a sostanze del suolo e delle piante che la pioggia contribuisce a diffondere nell'aria. Non tutte le pozzanghere firmano la stessa fragranza.",
      "La geosmina può dare la nota terrosa. Un nome da astronave per qualcosa che preferisce il terreno.",
      "In certe condizioni l'impatto delle gocce può liberare minuscole particelle nell'aria. Da lontano ti arriva l'annuncio prima del manifesto.",
      "Gli odori di un temporale non sono sempre gli stessi. Il terreno secco, una strada e un bosco hanno repertori diversi.",
      "Se l'odore compare prima che le gocce arrivino da te, potrebbero stare già cadendo nelle vicinanze. L'aria è famosa per non aspettare.",
      "Il naso riconosce in fretta certi odori terrosi anche a concentrazioni molto basse. È un senso che si fa pagare poco per essere teatrale.",
      "Prova a confrontare un prato e un marciapiede dopo la pioggia. La differenza ricorda che l'acqua porta fuori soprattutto ciò che trova.",
      "Il nome tecnico è utile; non obbliga a presentare il profumo del giardino con la cravatta."
    ]
  },
  {
    "id": "f6h_wz_cur_ghiaccio_galleggia",
    "aliases": [
      "perché il ghiaccio galleggia",
      "densità del ghiaccio nell'acqua",
      "cubetti ghiaccio non affondano"
    ],
    "lines": [
      "L'acqua solida ordinaria è meno densa dell'acqua liquida. Organizzandosi per bene, le molecole si prendono più spazio.",
      "Non confonderlo con «tutti i solidi galleggiano». L'ufficio delle eccezioni lavora meno dell'acqua.",
      "Il ghiaccio contiene la stessa massa d'acqua di prima, ma occupa più volume. Il bicchiere può dissentire senza cambiare la misura.",
      "Un cubetto ha spesso una parte sommersa grande. Galleggiare non richiede affacciarsi tutto per farsi vedere.",
      "Su un lago, un primo strato superficiale può schermare l'acqua sotto. Non è una coperta comoda, ma almeno si trova già lì.",
      "Nel ghiaccio, il legame tra le molecole favorisce una struttura più aperta. Altri materiali, quando solidificano, non arredano così largamente.",
      "Se aggiungi sale cambiano le proprietà del liquido, ma il principio continua a dipendere da quanta massa c'è per unità di volume.",
      "La domanda importa anche fuori dal bicchiere. È un effetto semplice che in natura ha ottenuto un posto molto grande."
    ]
  },
  {
    "id": "f6h_wz_cur_poggia_luna_orientata",
    "aliases": [
      "perché luna mostra stessa faccia",
      "rotazione sincrona della luna",
      "lato visibile della luna sempre uguale"
    ],
    "lines": [
      "La Luna ruota su se stessa nello stesso tempo che impiega a girare intorno alla Terra. È coordinazione, non immobilità.",
      "Se non ruotasse, nel corso dell'orbita dalla Terra vedremmo anche le altre facce. È una prova che si può fare con un amico e un pennarello.",
      "Fatti girare intorno a qualcuno mostrandogli sempre il viso: rispetto alla stanza, avrai fatto un giro.",
      "Piccole oscillazioni apparenti fanno vedere nel tempo un po' oltre metà della superficie. Il sipario non è enorme, ma nemmeno millimetrico.",
      "Il lato non visibile da Terra non è sempre al buio. Il Sole non ha sottoscritto lo stesso contratto.",
      "La rotazione sincrona è collegata alle interazioni mareali, non a un'inquadratura che il cielo ha scelto per simpatia.",
      "Riconosci le macchie sulla faccia visibile perché sono stabili. Non le hanno inchiodate al finestrino.",
      "Su una mappa, «vicino» e «lontano» dipendono dalla prospettiva terrestre; sulla Luna non devi girarti per capire a quale Stato appartieni."
    ]
  },
  {
    "id": "f6h_wz_cur_stella_tremola",
    "aliases": [
      "perché stelle scintillano",
      "stelle che tremano in cielo",
      "scintillio stelle atmosfera"
    ],
    "lines": [
      "L'aria in movimento devia e varia il passaggio della luce. La stella non sta facendo prove con l'interruttore.",
      "Una stella è spesso praticamente puntiforme da qui. Le perturbazioni dell'aria saltano all'occhio proprio perché c'è un punto solo.",
      "I pianeti hanno un disco apparente più esteso e spesso scintillano meno, ma «spesso» non è una carta d'identità infallibile.",
      "Vicino all'orizzonte la luce attraversa più atmosfera. È il posto dove lo spettacolo arriva con più intermediari.",
      "Lo stesso fenomeno disturba i telescopi. Gli astronomi non possono chiedere al cielo di stare giovane e fermo per la foto.",
      "Senza atmosfera terrestre, il tremolio che vediamo normalmente sparirebbe in gran parte. Le stelle non andrebbero a chiudere per protestare.",
      "Il colore può sembrare variare perché deviazioni e composizione della luce non si sommano sempre nello stesso modo.",
      "Se osservi a lungo, distingui lo scintillio dal movimento vero attraverso il cielo. Una luce nervosa non fa per forza strada."
    ]
  },
  {
    "id": "f6h_wz_cur_tramonto_rosso",
    "aliases": [
      "perché il cielo è rosso al tramonto",
      "luce rossa al tramonto",
      "colore tramonto atmosfera"
    ],
    "lines": [
      "Quando il Sole è basso la luce percorre più aria. Una parte maggiore delle componenti blu viene diffusa fuori dalla linea diretta.",
      "Il rosso arriva più facilmente fino a te da quella direzione. Non ha sorpassato in corsia d'emergenza: ha incontrato ostacoli diversi.",
      "Le particelle e le nubi possono cambiare saturazione e forma. Non ogni tramonto ha ricevuto lo stesso pacchetto di colori.",
      "Il cielo lontano dal Sole può rimanere blu o virare in altri toni. Non basta aver tolto il blu da una sola direzione per ordinare il resto.",
      "I colori cambiano rapidamente perché cambia l'angolo. Se devi andare a prendere il telefono, il Sole non ti aspetta.",
      "La luce al mattino può fare qualcosa di simile. La sera ha più pubblico, non il monopolio della fisica.",
      "Una nuvola alta può restare illuminata dopo che il Sole è scomparso alla tua vista. Lei ha l'ultimo turno e lo si vede.",
      "La spiegazione non richiede guardare il Sole direttamente. Puoi capire i colori senza dare lavoro inutile agli occhi."
    ]
  },
  {
    "id": "f6h_wz_cur_arco_riflessi",
    "aliases": [
      "come nasce l'arcobaleno doppio",
      "secondo arco dopo la pioggia",
      "colori invertiti secondo arcobaleno"
    ],
    "lines": [
      "Il secondo arco nasce da un percorso con due riflessioni interne nelle gocce. Il colore esce con l'ordine invertito.",
      "L'intero effetto dipende dalla posizione di Sole, gocce e osservatore. Il vicino non sta necessariamente vedendo lo stesso identico arco.",
      "Il secondo è spesso più debole: lungo il percorso non tutta la luce rimane a disposizione. La doppia strada ha i suoi pedaggi.",
      "Dal suolo vediamo normalmente un arco, non un cerchio intero. Il terreno è un elemento scenografico che occupa parecchio campo.",
      "Se cerchi il punto in cui tocca terra, lo sposterai man mano che cammini. Il premio finale ha ottime ragioni per non farsi trovare.",
      "Aspetta la pioggia davanti e prova a tenere il Sole alle spalle. Non è una formula magica; è geometria da giardino.",
      "Se riconosci due archi, prova a confrontare il rosso. È più utile che discutere a memoria quanti colori abbiano un nome.",
      "L'arcobaleno non è un oggetto sospeso in cielo che puoi appendere a un albero. Per quanto l'albero si impegni."
    ]
  },
  {
    "id": "f6h_wz_cur_piume_uccelli_struttura",
    "aliases": [
      "perché piume vengono iridescenti",
      "colore strutturale piume",
      "piume cambiano colore secondo luce"
    ],
    "lines": [
      "Alcuni effetti vengono da strutture minuscole che interagiscono con la luce. Non è tutta vernice sparsa con generosità.",
      "Cambiando angolo cambia ciò che torna verso l'osservatore. La piuma non si è presa il tempo necessario per tingersi.",
      "I pigmenti e la struttura possono lavorare insieme. È raro che la natura scelga l'unico reparto come principio di produzione.",
      "Non tutte le piume azzurre o lucide funzionano allo stesso modo. Prima di assegnare un processo chiedi almeno quale uccello.",
      "La fotocamera e l'illuminazione cambiano la resa. Una foto piatta non dimostra che l'animale abbia finito i colori.",
      "Per osservare il fenomeno non serve prendere piume a un uccello. Basta cambiare posizione con educazione.",
      "Il colore strutturale compare anche in altri organismi. Le piume non hanno brevettato il rimando ottico.",
      "Se due persone si mettono in punti diversi, potrebbero avere ragione entrambe sulla tinta che vedevano."
    ]
  },
  {
    "id": "f6h_wz_cur_semi_vento_volo",
    "aliases": [
      "come volano semi di acero",
      "perché semi acero girano",
      "seme di acero elicottero"
    ],
    "lines": [
      "L'ala e la distribuzione della massa fanno ruotare il seme mentre cade. L'acero ci è arrivato prima del modellismo.",
      "Cadere più lentamente aiuta il trasporto da parte del vento. Non decide però dove finire come un controllore con la tabella.",
      "Il seme non gira con un motore sulla cima. L'aria è un collaboratore che fa il turno senza firma.",
      "L'ala allungata non serve a tenere su l'albero. Una volta staccato, il frutto può permettersi una geometria indipendente.",
      "La portata dipende anche da altezza e vento. Uno stesso seme può ottenere un viaggio o un confine condominiale.",
      "Un modello di carta imita il principio variando la forma. Non serve convincerlo a diventare un albero per farlo ruotare.",
      "Nel linguaggio botanico questi frutti alati sono samare. In cortile «elicotteri» resta una descrizione abbastanza onesta.",
      "Una forma efficace non garantisce di germogliare. Dopo il volo, il terreno ha comunque il diritto dell'ultima scelta."
    ]
  },
  {
    "id": "f6h_wz_cur_curvatura_piante_luce",
    "aliases": [
      "pianta cresce verso la luce",
      "fototropismo delle piante",
      "pianta piegata verso finestra"
    ],
    "lines": [
      "Molti germogli crescono in modo asimmetrico in risposta alla luce, così si orientano verso di essa. Non stanno tentando la fuga dal vaso.",
      "Il risultato si accumula lungo la crescita. Se giri il vaso non si raddrizza tutto come la lancetta di un orologio.",
      "La risposta dipende dalla specie e dalle condizioni. Cambiare luce non cura automaticamente tutte le foglie.",
      "La direzione dello stimolo importa. Una finestra a lato non offre lo stesso scenario di una luce diffusa.",
      "Osserva le parti nuove e non cercare di correggere a forza il fusto. Una pianta non è una matita piegata.",
      "Non confondere il movimento dell'acqua o del terreno con una crescita orientata. L'inclinazione appena comparsa va letta prima di darle un nome.",
      "La luce aiuta a crescere, ma non per tutti la luce diretta intensa è adatta. Per controllare una specie, serve sapere qual è.",
      "Puoi segnare la disposizione e guardarla da più lati dopo qualche giorno. Finalmente una cosa per cui aspettare non è svogliatezza."
    ]
  },
  {
    "id": "f6h_wz_cur_foglie_autunno_colori",
    "aliases": [
      "perché foglie cambiano colore in autunno",
      "foglie gialle e rosse autunnali",
      "colori autunno clorofilla"
    ],
    "lines": [
      "Quando cala la clorofilla, pigmenti prima mascherati possono diventare più visibili. Il verde ha smesso di monopolizzare la finestra.",
      "Alcune specie producono anche pigmenti rossi in certe condizioni. Il giallo non è semplicemente un rosso che si è pentito.",
      "Temperatura, luce, specie e condizioni cambiano la resa. Due alberi vicini possono avere motivi per non vestirsi uguali.",
      "Le foglie secche non sono tutte in una fase equivalente. Quella che diventa marrone prima non per forza ha cominciato il processo prima.",
      "Nei sempreverdi il ricambio può essere meno vistoso e distribuito. Non hanno abolito i cambi d'abito: li fanno senza riunione generale.",
      "Il colore non dice da solo lo stato di salute. Contesto, stagione e distribuzione dei sintomi contano più di una foto presa al volo.",
      "Se vuoi osservare, torna sullo stesso ramo a distanza di giorni. Il mosaico sotto albero mescola già storie diverse.",
      "L'autunno sembra un effetto scenografico, ma è anche una riorganizzazione delle risorse. Su questo, almeno, sono meno pigri di me."
    ]
  },
  {
    "id": "f6h_wz_cur_lucertola_coda",
    "aliases": [
      "perché lucertole perdono la coda",
      "ricrescita coda lucertola",
      "autotomia coda lucertole"
    ],
    "lines": [
      "Alcune lucertole possono staccare la coda come difesa. Non hanno bisogno di provare l'esercizio quando le incontriamo.",
      "Il movimento della coda persa può distrarre un predatore. È una diversione proprio nel senso spaziale del termine.",
      "Ricrescere ha un costo e la struttura nuova può essere diversa. Il ricambio non esce dal catalogo perfettamente identico.",
      "Non tutte le specie lo fanno nello stesso modo, e non qualunque perdita produce una coda nuova.",
      "Non è una buona idea afferrarle per la coda. La dimostrazione che stavi cercando era già scritta nella domanda.",
      "Il distacco è una risorsa d'emergenza, non un modo di fare la muta o cambiare silhouette.",
      "Se osservi una coda più liscia o con colore diverso, una ricrescita è una possibilità, non una diagnosi fatta dal sentiero.",
      "La difesa offre tempo per allontanarsi. «Rimanere per assistere al proprio effetto speciale» non è nella parte raccomandata del manuale."
    ]
  },
  {
    "id": "f6h_wz_cur_lumaca_guscio_cresce",
    "aliases": [
      "come cresce guscio lumaca",
      "guscio chiocciola cresce",
      "lumaca cambia guscio"
    ],
    "lines": [
      "La chiocciola produce il proprio guscio man mano che cresce. Non entra ogni primavera in un negozio di monolocali.",
      "L'accrescimento si vede soprattutto vicino all'apertura. È il punto in cui il vecchio guscio fa spazio al nuovo senza scomparire.",
      "Il guscio fa parte dell'animale: non provare a separarlo per controllare chi ha pagato l'affitto.",
      "Il materiale comprende carbonato di calcio. Una scelta pratica per chi vive in una struttura che deve portarsi dietro.",
      "Non confonderla con il paguro che usa un guscio altrui. Si assomigliano da lontano soprattutto quando hai fretta.",
      "I segni di crescita possono riflettere condizioni diverse; non sono automaticamente un calendario con una riga per compleanno.",
      "Le forme variano molto tra specie. Un guscio a spirale non è sempre la stessa casa con un'altra mano di colore.",
      "Si difende ritirandosi, anche se non tutti i gusci si chiudono con lo stesso sistema. La porta è una questione di arredamento evolutivo."
    ]
  },
  {
    "id": "f6h_wz_cur_cicale_canto",
    "aliases": [
      "come cantano le cicale",
      "da dove viene suono delle cicale",
      "perché cicale fanno rumore"
    ],
    "lines": [
      "In molte cicale il canto dei maschi deriva dalla vibrazione di membrane apposite. Non stanno grattando due posate una contro l'altra.",
      "Il canto serve fra l'altro alla riproduzione e cambia tra specie. Se ti sembra sempre uguale, non sei il suo pubblico di riferimento.",
      "Il corpo può contribuire alla risonanza. Avere l'amplificatore portatile paga durante il turno diurno.",
      "Temperatura e specie influenzano il momento dell'attività. Non hanno tutte firmato per urlare nello stesso pomeriggio.",
      "Riconoscere il tipo di canto è possibile, ma lo stesso suono può sembrarti diverso a seconda della distanza.",
      "I grilli spesso producono suono con meccanismi differenti. Chiamare tutto «frinire» è più comodo che attribuire gli strumenti.",
      "Non toccarle per localizzare la fonte. La soluzione più cortese è fare due passi e usare le orecchie.",
      "Il rumore copre a volte interi tratti di paesaggio. È il più ambizioso sistema di annunci senza nominare niente."
    ]
  },
  {
    "id": "f6h_wz_cur_ragno_resistenza_filo",
    "aliases": [
      "perché seta ragno resistente",
      "resistenza filo di ragno",
      "fili diversi nella ragnatela"
    ],
    "lines": [
      "Resistenza ed elasticità non sono la stessa qualità. La seta può sfruttare entrambe per sopportare sollecitazioni senza rompersi subito.",
      "La prestazione dipende da quale seta consideri. Il ragno non ha messo tutta la fibra nello stesso cassetto.",
      "Una ragnatela lavora come struttura, non solo come filo singolo. Ogni dettaglio redistribuisce un po' della notizia quando arriva un insetto.",
      "Non tutti i fili sono appiccicosi. Avere una passerella compatibile è un notevole vantaggio per chi vive lì.",
      "Paragonarla all'acciaio senza dire per peso, sezione o proprietà è una scorciatoia. Anche il ragno chiederebbe le unità.",
      "La produzione biologica orienta molecole e strati. Replicarla non è come ordinare del nylon con un nome più interessante.",
      "La rugiada mostra un filo, ma non ne misura la resistenza. Il mattino non ha scritto un rapporto tecnico.",
      "Osservando una ragnatela puoi notare quali fili portano la forma e quali catturano. Il ragno non ti chiede di recensirla."
    ]
  },
  {
    "id": "f6h_wz_cur_pietra_pomice_galleggia",
    "aliases": [
      "perché pietra pomice galleggia",
      "pomice buchi vulcanica",
      "sassolino pomice sull'acqua"
    ],
    "lines": [
      "La pomice ha tanti pori lasciati da bolle di gas. Di fatto una roccia può portarsi dietro molto meno materiale di quanto prometta la sagoma.",
      "La galleggiabilità dipende dalla densità complessiva e da quanta acqua entra nei pori. Non tutti i pezzi rimangono a galla allo stesso modo.",
      "La sua origine è legata a processi vulcanici. Le bolle non sono state aggiunte per migliorare il trasporto.",
      "Non confonderla con una pietra qualunque che non hai ancora lasciato abbastanza in acqua.",
      "Un campione può essere leggero da asciutto e cambiare comportamento col tempo. La schiuma minerale non ha sigillato tutto.",
      "Dire «una pietra galleggia» non contraddice la fisica. È la tua abitudine alle pietre compatte che deve aggiornarsi.",
      "Osserva i pori senza ridurla in polvere. Il pavimento non ha richiesto la versione dimostrativa del vulcano.",
      "La vista è una guida, non una diagnosi: esistono altri materiali forati, naturali e non, che possono somigliarle."
    ]
  },
  {
    "id": "f6h_wz_cur_rocce_strati",
    "aliases": [
      "perché roccia ha strati",
      "come si formano strati sedimentari",
      "leggere rocce a strati"
    ],
    "lines": [
      "In molti casi ogni strato deriva da un episodio o una condizione di deposizione diversa. Non hanno segnato il cambio turno sul bordo.",
      "Le parti più vecchie sono spesso in basso, se la sequenza non è stata rovesciata o disturbata. La geologia muove tutto il mobile.",
      "Cambi di colore e tessitura possono indicare materiali o ambienti diversi. La tinta da sola non testimonia.",
      "Uno strato sottile può essersi depositato in fretta o molto lentamente; misura e tempo non sono la stessa cosa.",
      "Le superfici tra strati possono segnare anche intervalli mancanti. Capita che il libro abbia perso pagine senza finire.",
      "Alcune rocce mostrano bande per altri processi. Non tutte le righe nascono da un mucchio di sedimento paziente.",
      "Per capire l'orientamento è meglio guardare un affioramento intero, da un luogo sicuro. Il singolo sassolino ha perso il contesto.",
      "Un fossile può aiutare a confrontare strati, ma non serve bussare alla roccia per farne uscire un calendario."
    ]
  },
  {
    "id": "f6h_wz_cur_lago_azzurro_roccia",
    "aliases": [
      "perché laghi glaciali sono turchesi",
      "colore turchese laghi delle montagne",
      "acqua lago azzurra ghiacciaio"
    ],
    "lines": [
      "Particelle molto fini sospese possono diffondere la luce e contribuire al turchese. La montagna firma senza usare inchiostro.",
      "La farina glaciale è roccia ridotta in parti minute, non un ingrediente che il rifugio ha sbagliato a versare.",
      "Colore apparente e composizione dipendono anche da luce, profondità e sospensioni. Non ogni lago dipinto di turchese ha la stessa storia.",
      "Il ghiacciaio può macinare il materiale mentre si muove. Un motorino sarebbe molto più veloce e molto meno efficace su quel paesaggio.",
      "In giornate diverse lo stesso lago può apparire diverso. Prima di dar colpa alle foto, guarda il cielo e dove ti trovi.",
      "L'acqua non diventa potabile perché il colore è bello: l'estetica non ha un laboratorio analisi.",
      "Una particella più grande precipita più facilmente. Quelle finissime possono rimanere in giro abbastanza da farsi vedere tutte insieme.",
      "La tonalità lattiginosa e quella intensa possono coesistere. Non sono due vernici in guerra, sono due modi di guardare acqua e luce."
    ]
  },
  {
    "id": "f6h_wz_cur_calendario_bisestile",
    "aliases": [
      "perché esistono anni bisestili",
      "a cosa serve il 29 febbraio",
      "regola anni bisestili"
    ],
    "lines": [
      "Un anno civile di 365 giorni è un'approssimazione. Il calendario aggiunge ogni tanto un giorno per non lasciare scappare le stagioni.",
      "Nel gregoriano la regola dei quattro anni ha eccezioni: i secoli non bastano da soli, salvo quelli divisibili per 400.",
      "Il 1900 e il 2000 mostrano bene la differenza. L'ultimo è bisestile; numeri rotondi, caratteri opposti.",
      "Non equivale a mettere a posto ogni singolo giorno astronomico. È una correzione media distribuita nel tempo.",
      "Un compleanno il 29 rimane un compleanno. L'amministrazione di una festa in un altro giorno è affare degli invitati.",
      "Un secondo intercalare è un'altra idea e risponde a un'altra misura. A fine febbraio non stiamo sincronizzando un pendolo.",
      "Altri calendari aggiustano il rapporto fra ciclo e stagioni in modi diversi, anche con mesi aggiuntivi.",
      "Il giorno in più sembra un premio finché non noti che febbraio glielo presta soltanto ogni tanto."
    ]
  },
  {
    "id": "f6h_wz_cur_titoli_di_capitolo",
    "aliases": [
      "trovare titoli per capitoli romanzo",
      "titolare capitoli di un racconto",
      "scegliere titolo capitolo narrativa"
    ],
    "lines": [
      "Il titolo può evocare una cosa senza dirne il destino. «La chiave» lascia più spazio di «La chiave che perdeva tutte le porte».",
      "Controlla se tutti i capitoli possono usare lo stesso criterio. Un orario in mezzo a dieci nomi di fiori non è un difetto se ha un motivo riconoscibile.",
      "Se il libro ha molti capitoli brevi, prova titoli brevi. Il lettore non deve fare un nuovo indice a ogni cambio di pagina.",
      "Tieni il titolo provvisorio finché durante la revisione non scopri di che cosa parlava davvero il capitolo.",
      "Cerca davanti e dietro nel manoscritto per vedere se una formula si ripete senza vantaggio. Il lettore può credere a un motivo pure dove c'era fretta.",
      "Un titolo può funzionare una seconda volta a lettura finita. Prima fa una promessa, dopo cambia il modo di sentirla.",
      "Se appena titoli un capitolo ti accorgi che ha quattro nuclei incompatibili, non correggere solo il nome.",
      "Leggi i titoli in fila. Dovrebbero far sentire un ritmo, non l'elenco di tutte le cose trovate in una borsa."
    ]
  },
  {
    "id": "f6h_wz_cur_dialogo_sottotesto",
    "aliases": [
      "scrivere dialoghi con sottotesto",
      "dialogo narrativa senza dire tutto",
      "migliorare sottotesto dialogo"
    ],
    "lines": [
      "Fai parlare i personaggi di un oggetto mentre litigano per la fiducia. Il lettore sente entrambe le cose se l'oggetto rimane concreto.",
      "La battuta evita il tema dove la persona ha qualcosa da perdere. Se tace soltanto per tenere il pubblico all'oscuro, si vede il copione dietro.",
      "Una risposta troppo rapida può fare il lavoro di tre ammissioni. Conta anche ciò che non lascia dire al compagno.",
      "Dai a ciascuno un obiettivo diverso nella conversazione. Parlare bene non significa risolvere la stessa domanda.",
      "Il sottotesto deve diventare leggibile grazie a reazioni e conseguenze. Non è un patto per restare oscuri.",
      "Taglia la frase in cui un personaggio manda a verbale quello che entrambi sanno. Chissà perché non gli hanno fatto pagare il verbale.",
      "Non ogni pausa significa segreto. A volte una pausa lascia esistere la risposta prima che arrivi un'altra.",
      "Prova a rendere letterale il dialogo per controllo, poi recupera le omissioni utili. È prova costumi; non devi andare in scena in vestaglia."
    ]
  },
  {
    "id": "f6h_wz_cur_narratore_inaffidabile",
    "aliases": [
      "scrivere narratore inaffidabile",
      "come capire narratore inaffidabile",
      "racconto narratore non affidabile"
    ],
    "lines": [
      "Non deve mentire sempre. È più convincente quando racconta bene le cose sulle quali non ha niente da proteggere.",
      "Offri tracce leggibili prima della rivelazione. Altrimenti non è il narratore che depista: è l'autore con il grembiule.",
      "Il motivo per alterare il racconto può essere paura, memoria o desiderio. Non affibbiargli tre diagnosi per non scrivere una scelta.",
      "Distingui i fatti accessibili dalle versioni dei personaggi. Anche una protagonista in errore può ricordare un dettaglio vero.",
      "Una contraddizione più piccola, che non riguarda l'esito principale, può insegnare al lettore come leggere le altre.",
      "Lascia che provi a convincere qualcuno in particolare. Le giustificazioni genericamente sospette sembrano preparate al buio.",
      "Quando emerge la verità, il narratore può capirla oppure no. Quella differenza fa più male di un ultimo «non credermi».",
      "Rileggi cercando punti in cui non poteva sapere ciò che dice. A volte è una scelta e a volte hai regalato un binocolo alla voce sbagliata."
    ]
  },
  {
    "id": "f6h_wz_cur_tagliare_scena_ridondante",
    "aliases": [
      "tagliare scena inutile da romanzo",
      "scena ridondante da eliminare",
      "riconoscere scena inutile narrativa"
    ],
    "lines": [
      "Prova a rimuoverla da una copia e leggila da una scena prima. Se nessuno inciampa all'uscita, forse l'hai già salutata.",
      "Chiediti cosa cambia alla fine: un rapporto, un fatto, una speranza o il tono. Anche il riposo è progresso, ma non per otto scene uguali.",
      "Spesso una scena contiene un dettaglio necessario e dieci minuti no. Trasferisci il dettaglio e lascia al resto l'onore del silenzio.",
      "Distingui «mi diverte» da «serve a questo punto». Puoi salvare il pezzo in un file separato senza condannarlo alla ristampa.",
      "Una scena può essere lunga ma indispensabile. Non stiamo passando il manoscritto per una fessura da distributore.",
      "Guarda se ripete la funzione di una scena vicina. Se entrambe raccontano che due persone non si fidano, almeno una deve peggiorare la faccenda.",
      "Fai leggere la versione senza quella scena a qualcuno che non conosce il taglio. La prima reazione tua sarà cercare l'oggetto che hai appena spostato.",
      "Ciò che manca potrebbe essere una transizione, non tutta la scena. A volte una frase regge il ponte senza volere il pedaggio."
    ]
  },
  {
    "id": "f6h_wz_cur_cambio_punto_vista",
    "aliases": [
      "cambiare punto di vista nel romanzo",
      "passaggio di focalizzazione narrativa",
      "alternare voci personaggi romanzo"
    ],
    "lines": [
      "Dichiara il cambio con una scelta formale riconoscibile. Il lettore non dovrebbe capirlo soltanto quando trova nella frase un pensiero impossibile.",
      "Nuova prospettiva vuol dire accesso a nuovi limiti, non semplicemente a un diverso nome nelle intestazioni.",
      "Se una scena cambia voce, chiediti cosa possiamo vedere da lì che prima mancava. Una finestra in più non obbliga a descrivere ancora lo stesso prato.",
      "Alternare sempre con lo stesso ritmo può rendere prevedibile il giro. La coerenza non richiede un calendario ferroviario.",
      "Non consegnare a tutti le stesse metafore. Chi ripara orologi nota cose diverse da chi detesta quanto durano le mattine.",
      "Se due persone ricordano un fatto, lascia che divergano su qualcosa di plausibile. Altrimenti sembrano aver letto la stessa deposizione.",
      "Quando riprendi un punto di vista dopo molto tempo, dai al lettore un dettaglio che lo agganci. Un nome da solo può essere una maniglia senza porta.",
      "Tieni una mappa di cosa ciascuno sa e quando. È l'unica occasione in cui consiglio veramente un foglio di lavoro."
    ]
  },
  {
    "id": "f6h_wz_cur_descrizione_senza_aggettivi",
    "aliases": [
      "descrivere senza troppi aggettivi",
      "togliere aggettivi dalla narrativa",
      "migliorare descrizione romanzo aggettivi"
    ],
    "lines": [
      "Prova un nome più preciso prima di cancellare tutto. «Sedia» e «sgabello» fanno già litigare due posture diverse.",
      "Un aggettivo funziona quando sceglie, non quando applausi e avverbi lo devono accompagnare nella stanza.",
      "Mostra la cosa sotto l'effetto che conta. Una porta che non chiude è più utile, in quella scena, di una porta «sgradevole».",
      "Non bandire l'aggettivo che produce contrasto. «Vetro tiepido» può fare di più di tre righe sul caldo.",
      "Sostituire tutti gli aggettivi con azioni crea un paragrafo atletico. Lascia riposare ciò che non sta cambiando.",
      "Troppi dettagli sullo stesso oggetto possono avere un motivo: chi guarda potrebbe star evitando il resto. Faglielo pagare con una conseguenza.",
      "Confronta le descrizioni del personaggio a inizio e fine. Una parola diversa al momento giusto può mostrare come guarda.",
      "Scrivi una versione molto semplice e rimetti soltanto i dettagli che cambiano l'immagine o il sentimento. Il resto non ha perso un lavoro: non l'aveva."
    ]
  },
  {
    "id": "f6h_wz_cur_descrivere_spazio_lettore",
    "aliases": [
      "orientare lettore nello spazio scena",
      "descrivere posizione personaggi in stanza racconto",
      "geografia della scena narrativa"
    ],
    "lines": [
      "Dai due punti fermi prima di far muovere qualcuno. Altrimenti il lettore ricostruirà la stanza nel momento più scomodo.",
      "Non serve descrivere tutte le pareti. Serve sapere dove sono porta e finestra se il personaggio passerà da una delle due.",
      "Una pianta disegnata per te ti aiuta a evitare teletrasporti gratuiti. Non occorre consegnare al lettore la pratica edilizia.",
      "Rimetti un riferimento vicino a ogni movimento importante. Se lo spazio è buio, suoni e contatti possono dare coordinate.",
      "Quando i personaggi escono, ricorda se erano rivolti verso l'interno. Anche una svolta piccola può rendere leggibile la fuga.",
      "Il dettaglio che torna più tardi deve comparire quando ancora non sembra un cartello con scritto «useranno questo».",
      "Se tutti guardano un punto diverso, chiarisci chi vede cosa. La telepatia è facoltativa; il tavolo no.",
      "Una scena d'azione confusa non diventa dinamica perché tutte le frasi corrono. Prima ordina il terreno, poi accelera i passi."
    ]
  },
  {
    "id": "f6h_wz_cur_capitolo_apertura",
    "aliases": [
      "apertura del primo capitolo",
      "come aprire romanzo primo capitolo",
      "rivedere inizio di un racconto"
    ],
    "lines": [
      "Offri una situazione abbastanza concreta perché il lettore possa orientarsi. Non serve mettergli in mano tutti gli atlanti familiari.",
      "Una domanda implicita può trascinare meglio di un mistero urlato. «Perché nessuno si toglie il cappotto?» costa poco e rimane lì.",
      "Non chiederci di voler bene al protagonista prima di averlo visto fare almeno una scelta.",
      "Se cominci con un'azione, falla contare. Correre verso un treno non dice molto se poi non cambia niente che perda il treno.",
      "La voce conta quanto le informazioni. Un narratore che descrive la notte in modo proprio può permettersi una trama ancora tutta da arrivare.",
      "Se non sai dove cominciare, prova a partire a metà della prima scena e reinserire il minimo indispensabile. I convenevoli sono i primi a potersi alzare.",
      "Dai uno o due dettagli ancorati al luogo. L'intero inventario della cucina può riposare finché non cade qualcosa.",
      "La prima pagina deve contenere almeno un motivo per passare alla seconda. Non è obbligata a firmare l'intero contratto."
    ]
  },
  {
    "id": "f6h_wz_cur_punteggiatura_diretta",
    "aliases": [
      "punteggiatura nei dialoghi romanzo",
      "come mettere virgolette nel dialogo",
      "punteggiare discorso diretto narrativa"
    ],
    "lines": [
      "Scegli una convenzione e tienila. Caporali, virgolette o lineette possono funzionare; non a turno durante la stessa chiacchierata.",
      "Distinguere chi parla spesso richiede più cura di dove cade una virgola. Il lettore non dovrebbe indagare sulla voce ogni volta.",
      "Controlla come tratti il verbo dichiarativo rispetto a un'azione successiva. «Disse» è legato alla battuta, «si alzò» è una cosa che accade.",
      "Se un personaggio interrompe l'altro, scegli un segno adatto alla tua convenzione. I puntini di sospensione non fanno per forza lo stesso mestiere.",
      "Non mettere sempre un commento dopo ogni replica. Le voci devono poter stare in piedi da sole per almeno due gradini.",
      "Per un testo destinato a un editore segui le sue norme, quando ci sono. L'arbitro del dettaglio cambia tavolo da casa a casa.",
      "Un capoverso nuovo quando cambia chi parla aiuta spesso più di quattro «disse». Non devi fargli portare il cartellino ovunque.",
      "Leggi il dialogo a voce. I segni che ti mandano fuori tempo possono servire, ma devi scegliere chi volevi interrompere."
    ]
  },
  {
    "id": "f6h_wz_cur_salto_temporale",
    "aliases": [
      "fare salto temporale in un racconto",
      "cambiare anno nella narrativa",
      "passaggio di tempo romanzo"
    ],
    "lines": [
      "Fai sapere al lettore che è passato tempo prima che scambi un cambiamento per una svista.",
      "Non è sempre necessario scrivere la data. Un gesto abituale che non c'è più può dare la misura del periodo.",
      "Spiega gli eventi intervenuti quando diventano rilevanti. Un fiume di riassunto può spostare la storia al tempo della sua lettura.",
      "Scegli cosa fare vedere prima e dopo. Il salto vuol dire che il mezzo non ha il diritto automatico alla scena.",
      "Se torni molto indietro, chiarisci quale momento è il riferimento. Il calendario nella testa del lettore non ha la tua rubrica.",
      "Un passaggio può interrompere un'azione, ma chiediti perché. Lasciare in sospeso un tuffo per tre capitoli ha un costo.",
      "Racconta cosa è rimasto e cosa è cambiato. Solo «dieci anni dopo» non dà alla stanza niente da indossare.",
      "Usa un salto temporale per concentrare la pressione o confrontare due stati, non perché sei rimasto senza lunedì."
    ]
  },
  {
    "id": "f6h_wz_cur_transizione_emotiva",
    "aliases": [
      "mostrare cambio emotivo in un racconto",
      "passaggio emotivo del personaggio",
      "emozione cambia troppo in narrativa"
    ],
    "lines": [
      "A volte una persona si calma prima fuori che dentro. Mostra la differenza in ciò che fa appena gli altri distolgono lo sguardo.",
      "Un'emozione ha bisogno di un motivo credibile, anche se il personaggio lo capisce tardi. Tre punti esclamativi non sono un motivo.",
      "Non sostituire ogni stato con la scena del respiro corto. Puoi mostrare un'urgenza cambiando decisioni, parole o silenzi.",
      "Un passaggio netto è plausibile sotto pressione. Se nessuno ha cambiato argomento, gesto o rischio, il lettore ne chiederà il conto.",
      "Usa un'impressione fisica precisa che si occupi di quel momento. Altrimenti ogni delusione ti diventa un nodo standard in gola.",
      "Fai vedere quello che il personaggio si aspetta dopo la svolta. Se si comporta uguale, magari stai cambiando solo l'etichetta.",
      "Un'altra persona non deve diagnosticare tutto. Può notare il modo in cui hanno smesso di discutere e lasciare il resto al lettore.",
      "Se una reazione contraddittoria è voluta, dagli un gancio. Ridere quando ti offendi è umano; ridere quando l'autore ha finito lo spazio si vede."
    ]
  },
  {
    "id": "f6h_wz_cur_ritmo_periodi",
    "aliases": [
      "migliorare ritmo frasi in narrativa",
      "alternare periodi lunghi e brevi in un racconto",
      "ritmo della prosa"
    ],
    "lines": [
      "Una frase breve dopo una lunga può chiudere una pressione. Se le fai tutte brevi, cominciano a fare rumore in corridoio.",
      "Il ritmo dipende anche da dove finisce l'informazione cruciale. Metterla in mezzo a tre incisi è nasconderle il cappotto.",
      "Leggilo a voce senza cercare una dizione perfetta. Il punto in cui perdi energia può dire più del contatore delle parole.",
      "Alterna tipi di frase per effetto, non a scacchiera. Il romanzo non ha sottoscritto il contratto corto-lungo-corto-lungo.",
      "Una domanda retorica può invitare il lettore o offrirgli una risposta preconfezionata. Senti come la pronuncia il personaggio.",
      "Se l'azione è veloce ma la prosa rallenta, può essere utile quando stai mostrando cosa si accorge di perdere.",
      "Togli alcune parole astratte prima di sostituire l'intero periodo. In certi casi è solo un cappotto messo addosso alla stessa frase.",
      "Un periodo lungo vive se trasporta qualcuno e non lo lascia al primo svincolo. Metti il verbo prima che diventi la destinazione misteriosa."
    ]
  },
  {
    "id": "f6h_wz_cur_ultimo_gesto",
    "aliases": [
      "chiudere scena con un gesto",
      "gesto finale della scena narrativa",
      "gesto anziché spiegazione finale"
    ],
    "lines": [
      "Scegli un gesto che abbia senso anche materialmente. Una chiave lasciata sul tavolo deve almeno poterci stare.",
      "Può rovesciare un gesto visto prima: chi riapriva sempre la porta questa volta la lascia chiusa.",
      "Non spiegare subito il simbolo. Se lo lasci respirare, si sente meglio quando il lettore ci torna.",
      "A volte il gesto conta perché è mancato. Una stretta di mano che non avviene può essere un finale senza toccare niente.",
      "Cerca qualcosa che il personaggio farebbe davvero, non l'oggetto più ovvio per il manifesto del romanzo.",
      "Il gesto può essere letto in due modi senza diventare vago. Devi far vedere entrambe le possibilità da qualche parte.",
      "Se un dettaglio era soltanto decorativo, preparalo meglio prima di farlo chiudere la scena. Un vaso non deve diventare importante all'ultima maniglia.",
      "Prova a togliere tutto ciò che viene dopo. Se non capiamo la scena, forse manca un'informazione prima, non un discorso dopo."
    ]
  }
];
(g.GeremTopicPacks??=[]).push(...topics);
})(typeof globalThis!=='undefined'?globalThis:window);
