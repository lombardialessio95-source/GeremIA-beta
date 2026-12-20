/* F5-F: tecnologia, programmazione e giochi. Battute scritte a mano. */
(function(g){
"use strict";
(g.GeremTopicPacks??=[]).push(...[
  {
    "id": "f5_react_strict_effect",
    "category": "programmazione",
    "aliases": [
      "react strict mode effetto due volte",
      "useeffect sviluppo duplicato",
      "react effetto monta smonta sviluppo"
    ],
    "lines": [
      "Strict Mode può ripetere la preparazione in sviluppo per farti notare una pulizia lasciata a metà. È un collega antipatico ma utile.",
      "Se un listener cresce a ogni montaggio, risolvi la rimozione. Spegnere l'avviso non ha liberato la sedia.",
      "Prova anche una navigazione fuori e dentro senza aggiornare. L'utente sa ripetere in produzione quello che il test ripete in laboratorio.",
      "Non mettere una scrittura irreversibile in un effetto soltanto perché sembra un buon posto. Un montaggio non è sempre una richiesta dell'utente.",
      "Una funzione di pulizia deve chiudere proprio la risorsa aperta in quel giro. Il prossimo giro avrà già le sue scarpe.",
      "Se il codice regge avvio, stop e nuovo avvio, hai imparato qualcosa di più utile dell'accusare la modalità di sviluppo."
    ]
  },
  {
    "id": "f5_react_uncontrolled_input_init",
    "category": "programmazione",
    "aliases": [
      "react defaultvalue non aggiorna",
      "input react uncontrolled valore iniziale",
      "defaultvalue react cambia ma campo no"
    ],
    "lines": [
      "DefaultValue è un valore iniziale. Il bordo del campo non ha promesso di seguire il trasloco successivo.",
      "Se deve seguire lo stato, rendi il campo controllato e gestisci come modificare quello stato.",
      "Se deve conservare ciò che l'utente scrive, non reimpostarlo a ogni caricamento di dati. È l'unico a sapere cosa voleva inserire.",
      "Un remount può riportare il valore iniziale e farti perdere il focus. Non chiamarlo «Aggiorna» senza un avviso.",
      "Cambia prima cosa stai rappresentando. Una bozza e un dato caricato non coincidono soltanto perché hanno lo stesso testo ieri.",
      "Non alternare valore sempre controllato e assenza improvvisa di quel valore. Anche un campo di tre lettere capisce che hai cambiato piano."
    ]
  },
  {
    "id": "f5_async_promise_all_parziale",
    "category": "programmazione",
    "aliases": [
      "promise all errore altre continuano",
      "promise all non cancella",
      "gestire risultati parziali promise"
    ],
    "lines": [
      "Se una Promise fallisce, Promise.all non manda automaticamente a casa le altre. Opporsi non è lo stesso che fermare il lavoro.",
      "Usa allSettled se vuoi sapere come è finito ciascun lavoro. «Non tutti sono arrivati» non è una lista dei presenti.",
      "Se serve interrompere, scegli operazioni che ascoltano un segnale di annullamento. Non basta spegnere la tua attesa.",
      "Con effetti esterni, un errore parziale non significa che puoi rifare tutto in sicurezza.",
      "Prova una richiesta breve che fallisce e una lunga che riesce. Avrai due resoconti, non un verdetto magico.",
      "L'attesa collettiva è finita prima del gruppo. Capita anche nelle riunioni in cui anziché ascoltare si scappa."
    ]
  },
  {
    "id": "f5_js_numeric_parseint_suffix",
    "category": "programmazione",
    "aliases": [
      "parseint accetta testo dopo numero",
      "validare stringa numerica parseint",
      "parseint dodici lettere numero"
    ],
    "lines": [
      "ParseInt legge un prefisso. «12mele» non diventa un certificato di aritmetica.",
      "Prima decidi se stai leggendo un numero intero o convalidando l'intero campo. Il verbo interpretare ha varie scuse.",
      "Se `12.5` non deve passare, provalo proprio così. Quello zero messo nel test non ti ha mai messo alla prova.",
      "Controlla anche il segno, gli spazi e il limite accettato. Il mondo esterno scrive con entusiasmo.",
      "Convertire e convalidare sono due fasi: non sei obbligato a farle abitare nella stessa funzione.",
      "Non tagliare automaticamente la parte sconosciuta senza dirlo all'utente. È così che una quantità sbagliata si alfabetizza."
    ]
  },
  {
    "id": "f5_js_nan_sort",
    "category": "programmazione",
    "aliases": [
      "sort numeri nan undefined posizioni",
      "ordinare array con nan javascript",
      "nan comparatore array sort"
    ],
    "lines": [
      "Con NaN un comparatore numerico può smettere di dirti chi debba andare prima. Il risentimento non è un ordine totale.",
      "Se hai misure mancanti, decidine una collocazione esplicita e conservale distinguibili.",
      "Ordina una copia se l'originale racconta una cronologia. Potresti togliere al rilievo l'unico testimone temporale.",
      "Il caso di prova deve includere molti valori noti e più di un ignoto. Due dati puliti non ti avevano mai creato problemi.",
      "Una funzione che tratta i mancanti come zero fa una scelta, non una scoperta.",
      "Mostra i valori mancanti come tali anche dopo averli spostati in fondo. Il fondo non è una lavanderia per i dati."
    ]
  },
  {
    "id": "f5_sql_groupby_distinct",
    "category": "programmazione",
    "aliases": [
      "sql group by distinct differenza",
      "sql distinct non aggrega",
      "colonne selezionate group by sql"
    ],
    "lines": [
      "Distinct rimuove duplicati dalla proiezione; Group By ti prepara a calcolare qualcosa per gruppo. Non è la stessa riunione.",
      "Se vuoi contare clienti unici, guarda cosa succede dopo le join. La stessa persona può partecipare per tre ordini.",
      "Una colonna che non fa parte del gruppo né di un'aggregazione va spiegata con cura. Non lasciarla a scegliere una riga a caso.",
      "Prova anche due aziende con lo stesso nome. Usare il nome come identità è un hobby pericoloso.",
      "Pulisci prima la domanda, poi confronta i piani: non inseguire la query più veloce che indovina un compito diverso.",
      "Un solo conto finale non ti dice quali righe sono state unite. Tieni un campione controllabile."
    ]
  },
  {
    "id": "f5_sql_join_on_where",
    "category": "programmazione",
    "aliases": [
      "left join where elimina righe",
      "left join condizioni on where",
      "sql left join diventa inner join filtro"
    ],
    "lines": [
      "Un filtro sulla parte destra dentro WHERE può rifiutare i NULL delle righe senza corrispondenza. Le hai invitate nella prima frase e mandate via nella seconda.",
      "Se vuoi tenere tutti a sinistra e limitare solo le corrispondenze, valuta di mettere la condizione in ON.",
      "Prepara un record senza abbinamento: il tuo dataset perfetto non fa mai la figura dell'escluso.",
      "Controlla se volevi davvero righe senza corrispondenza oppure soltanto quelle con uno specifico abbinamento.",
      "Se puoi spiegare il risultato a una persona con tre righe di esempio, hai già fatto metà del lavoro sporco.",
      "L'outer join non è rotto solo perché non riesce a perdonare il filtro che gli hai mandato dopo."
    ]
  },
  {
    "id": "f5_css_zindex_position_sticky",
    "category": "programmazione",
    "aliases": [
      "position sticky non si attacca",
      "sticky parent overflow css",
      "sticky scroll contenitore errato"
    ],
    "lines": [
      "Sticky segue il proprio contesto di scorrimento. Se ti agganci alla barca sbagliata non resti sul molo.",
      "Verifica la presenza dell'inset, per esempio top, e le dimensioni del contenitore.",
      "Un antenato con overflow può cambiare chi comanda lo scroll anche se non lo avevi previsto nel romanzo.",
      "Se l'elemento è alto quanto tutta la scatola, ha poco spazio per mostrare quanto è appiccicoso.",
      "Prova una versione minima prima di aggiungere tre punti di interruzione e un antagonista.",
      "Distingui «non si attacca» da «si attacca dietro qualcosa». Il secondo problema riguarda anche lo strato, non l'affetto."
    ]
  },
  {
    "id": "f5_python_file_csv_newline",
    "category": "programmazione",
    "aliases": [
      "python csv righe vuote windows",
      "apertura csv newline python",
      "csv writer scrive riga vuota windows"
    ],
    "lines": [
      "Quando usi il modulo csv, aprire con newline vuoto evita che due livelli si inventino ciascuno il suo a capo.",
      "Non cancellare indiscriminatamente righe vuote se nel formato rappresentano dati.",
      "Prova anche una cella con un ritorno a capo interno. Lì vedi se stai parlando davvero di righe CSV.",
      "Confronta i byte della copia di prova, non soltanto come la mostra il foglio elettronico.",
      "Se devi collaborare con editor diversi, annota separatore, encoding e regole sugli a capo. La virgola non ha risolto tutto da sola.",
      "Una paginata bianca tra ogni riga comunica eleganza; è il consumatore dei dati che non aveva chiesto una poesia."
    ]
  },
  {
    "id": "f5_python_file_bom",
    "category": "programmazione",
    "aliases": [
      "python csv intestazione con bom",
      "utf8 bom campo iniziale",
      "first column utf 8 sig python"
    ],
    "lines": [
      "Il BOM all'inizio può infilarsi nel nome della prima colonna. Il tuo «id» aveva davanti un ospite invisibile.",
      "Quando il formato lo richiede o lo ammette, usa una lettura che gestisce il BOM UTF-8.",
      "Prima controlla che non manchi davvero l'intestazione. Nessuna codifica ripara il nome che nessuno ha esportato.",
      "Prova un file con e uno senza marcatore. Se capisci entrambi, puoi diventare il terzo meno polemico nel gruppo.",
      "Non rimuovere tutti i caratteri invisibili con un colpo di falce: alcuni compongono il testo e non stanno fingendo.",
      "La prima colonna soffre più delle altre perché entra per prima. Non le rinfacciare di fidarsi dell'esportatore."
    ]
  },
  {
    "id": "f5_dom_event_capture_bubble",
    "category": "programmazione",
    "aliases": [
      "javascript click genitore e figlio",
      "event capture bubble differenza",
      "evento click si propaga contenitore"
    ],
    "lines": [
      "Il clic passa per più nodi. Non tutti quelli che lo ricevono sono il pulsante che hai toccato.",
      "Per delegare guarda il bersaglio e l'antenato pertinente. Un'icona dentro un pulsante può essere il testimone oculare.",
      "Non fermare la propagazione ovunque solo per disperazione. Potresti zittire un comportamento esterno lecito.",
      "Un listener in cattura sente prima: non significa che sia l'unico che ha il diritto di rispondere.",
      "Prova con mouse, tastiera e un tocco sul simbolo interno. La prevedibilità si costruisce nei dettagli di una mano.",
      "Se due azioni scattano, scrivi il percorso una volta. Si litiga meno sulle intenzioni quando i nodi hanno i nomi."
    ]
  },
  {
    "id": "f5_browser_resizeobserver_loop",
    "category": "programmazione",
    "aliases": [
      "resizeobserver loop limit",
      "resize observer modifica dimensione e loop",
      "browser resizeobserver continua"
    ],
    "lines": [
      "Se misuri un elemento e subito lo allarghi, puoi creare la causa della prossima misura.",
      "Metti un controllo che impedisca di riscrivere la stessa dimensione.",
      "Sposta dove serve il lavoro fuori dal giro della misura: non devi modificare la scatola mentre stai chiudendo il metro.",
      "Prova con un viewport che sta oscillando attorno a una soglia. Il bug preferisce gli stipiti delle porte.",
      "Un messaggio di limite non ti dice automaticamente quale componente fa il primo passo. Registra le modifiche prima di accusare l'osservatore.",
      "Fai esser giusta la regola di layout, non soltanto silenziosa la console."
    ]
  },
  {
    "id": "f5_audio_usb_ground_noise",
    "category": "tecnologia",
    "aliases": [
      "ronzio usb casse computer",
      "audio usb ronzio alimentatore",
      "rumore audio quando attacco caricatore"
    ],
    "lines": [
      "Prova a cambiare una sola connessione per volta. Se scollegando l'alimentatore sparisce, hai un indizio su dove nasce il rumore.",
      "Non manomettere la messa a terra per silenziare le casse. Il rimedio non dovrebbe aumentare il pericolo per migliorare il jazz.",
      "Confronta con cuffie o uscita diversa per capire se il fenomeno è locale alla catena.",
      "Un rumore che cambia muovendo il mouse e uno stabile non sono per forza lo stesso problema.",
      "Se alimenti dispositivi dallo stesso impianto, puoi verificare con collegamenti approvati senza improvvisare fili.",
      "Il silenzio va misurato prima di alzare al massimo il volume. Anche io sembrerò rumoroso se amplifichi una smorfia."
    ]
  },
  {
    "id": "f5_router_mesh_backhaul",
    "category": "tecnologia",
    "aliases": [
      "wifi mesh nodo lento collegamento",
      "mesh velocita peggiora satellite",
      "backhaul mesh evitare camere distanti"
    ],
    "lines": [
      "Un satellite mesh deve ancora parlare con il nodo principale. Se non lo sente, sta semplicemente ripetendo male.",
      "Prova a spostarlo a metà percorso anziché nel punto peggiore della casa.",
      "Un collegamento cablato tra nodi può aiutare se è supportato. Non è barare: è far passare il messaggio senza urlare.",
      "Misura vicino ai singoli nodi e identifica a quale sei associato. Il telefono può restare fedele più del dovuto.",
      "Il segnale pieno tra te e il satellite non descrive quello tra satellite e router. Sono due amicizie separate.",
      "Prima controlla dove passa la comunicazione, poi decidi se aggiungere un nodo. Tre ripetitori non fanno una confidenza."
    ]
  },
  {
    "id": "f5_telefono_modalita_notte_display",
    "category": "tecnologia",
    "aliases": [
      "filtro luce blu foto colori",
      "schermo giallo modalita notte colore foto",
      "night shift altera anteprima colore"
    ],
    "lines": [
      "Spegni il filtro per valutare i colori. La foto non deve rispondere dei gusti notturni del display.",
      "Invia uno stesso file di prova e controlla su un altro schermo. L'anteprima non è sempre la tinta che salvi.",
      "Alcune app e profili gestiscono i colori diversamente, quindi confronta anche lo stesso visualizzatore.",
      "Una foto può apparire più calda senza che sia stata modificata. Il telefono si era messo il pigiama ambra.",
      "Se l'obiettivo è stampare, una prova di stampa conta più di una diagnosi fatta sotto il piumone.",
      "Non compensare il giallo dello schermo raffreddando l'originale. Domani il filtro riposa e il ritratto sembrerà un frigorifero."
    ]
  },
  {
    "id": "f5_monitor_laptop_closed_dock",
    "category": "tecnologia",
    "aliases": [
      "portatile chiuso dock monitor si spegne",
      "usare schermo esterno coperchio chiuso",
      "monitor docking spegnimento chiusura coperchio"
    ],
    "lines": [
      "Controlla che col coperchio chiuso abbia l'alimentazione e gli accessori richiesti dal tuo sistema.",
      "Lo spegnimento del monitor può essere la sospensione del portatile, non la protesta del monitor.",
      "Prima usa il monitor aperto e poi prova la chiusura. Se smette insieme all'audio, il fenomeno ha allargato le sue competenze.",
      "Non chiuderlo in un vano privo d'aria per averlo in ordine. Il calore non si archivia con i cavi.",
      "Se la dock non alimenta a sufficienza, prova la combinazione raccomandata per il modello.",
      "Distingui blocco schermo e sospensione: sembrano due modi di andarsene, ma soltanto uno lascia il computer al lavoro."
    ]
  },
  {
    "id": "f5_telefonia_sim_vs_esim",
    "category": "tecnologia",
    "aliases": [
      "esim cambio telefono non trasferita",
      "trasferire esim cosa controllare",
      "esim nuovo telefono qr vecchio"
    ],
    "lines": [
      "Prima tieni funzionante il vecchio collegamento. Il nuovo profilo non si trasferisce soltanto perché due telefoni si guardano.",
      "Verifica la procedura del gestore: un QR già usato può non essere riutilizzabile.",
      "Non cancellare il profilo vecchio finché non hai controllato quello nuovo secondo il flusso previsto. Soprattutto se stai viaggiando.",
      "Una connessione Wi-Fi può servirti durante l'attivazione. È il ponte che ti aiuta a cambiare strada.",
      "Prova chiamata, dati e messaggi prima di dichiarare che è tutto tornato. Una tacca non scrive da sola una recensione.",
      "Il codice di attivazione non è una foto della vacanza: non metterlo nella chat del gruppo."
    ]
  },
  {
    "id": "f5_headset_anc_vento",
    "category": "tecnologia",
    "aliases": [
      "cuffie anc vento rumore",
      "riduzione rumore cuffie vento amplificato",
      "cuffie vento cancellazione attiva"
    ],
    "lines": [
      "Il vento sui microfoni esterni può far entrare un rumore extra nel tentativo di cancellarlo.",
      "Prova modalità vento, ANC ridotto o spento, se disponibili, sullo stesso tratto.",
      "Un fruscio presente soltanto con l'ANC acceso non dimostra che l'altoparlante sia rotto.",
      "Se ti muovi in strada, conserva l'attenzione a quello che succede fuori. Non serve fare silenzio per farsi sorprendere da tutto.",
      "Controlla anche come le cuffie sono posizionate: il vento cambia strada con pochi millimetri.",
      "La cancellazione attiva è utile su alcuni rumori e imperfetta su altri. Nessuno le ha insegnato a trattare con una raffica maleducata."
    ]
  },
  {
    "id": "f5_otg_alimentazione",
    "category": "tecnologia",
    "aliases": [
      "telefono non vede chiavetta otg",
      "usb otg disco non alimentato smartphone",
      "disco usb assorbe troppo telefono"
    ],
    "lines": [
      "Prima prova una chiavetta piccola nota e un adattatore adatto. Un disco affamato non è il modo più gentile di conoscere una porta.",
      "Il telefono deve supportare il ruolo host, e il formato del disco deve essere leggibile. Due domande, una sola presa.",
      "Se il disco si avvia e cade, il consumo può contare. Fai i tentativi con una copia, non con l'archivio unico.",
      "Un file system non supportato e un accessorio non rilevato possono sembrare entrambi silenzio.",
      "Controlla per primo se la stessa chiavetta funziona altrove. Il telefono non deve ereditare un guasto solo perché è il più piccolo.",
      "Non formattare perché non compare niente. Gli oggetti poco visibili non sono automaticamente disoccupati."
    ]
  },
  {
    "id": "f5_laptop_usb_sleep_ethernet",
    "category": "tecnologia",
    "aliases": [
      "ethernet pensa scollegato dopo standby",
      "dock rete assente dopo sospensione",
      "scheda usb lan non riprende"
    ],
    "lines": [
      "Controlla se sparisce l'adattatore o se resta ma perde la rete. Il primo è il corpo del reato, il secondo è l'alibi.",
      "Un passaggio sospensione-ripresa pulito è il test giusto, non soltanto staccare e attaccare fino a che si vergogna.",
      "Prova a escludere la dock con una strada alternativa nota. L'adattatore non deve processare se stesso.",
      "Soltanto dopo considera impostazioni di energia e versione del driver. Cambiarle tutte insieme fa rumore, non prova.",
      "Se torna dopo alcuni secondi, misura anche quel ritardo: non è la stessa cosa che smettere per sempre.",
      "Un computer visto sempre acceso può sembrare sano. Dormire è dove alcuni driver mostrano il loro vero carattere."
    ]
  },
  {
    "id": "f5_gioco_hitbox_altura",
    "category": "videogiochi",
    "aliases": [
      "gioco hitbox piede dislivello",
      "colpi non entrano pendenza gioco",
      "collisione su gradino in combattimento"
    ],
    "lines": [
      "Prova la stessa mossa sul piano e sul pendio. Un pavimento inclinato può raccontare più del danno medio.",
      "Distingui cosa mostra l'animazione da ciò che il gioco considera contatto. La scarpa è una testimone di scena.",
      "Controlla il punto della mossa in cui il colpo è attivo. Un video al fotogramma aiuta più del mio sdegno.",
      "Se colpisce soltanto in salita, registra anche la posizione di entrambi gli avversari. Il bug ama gli angoli.",
      "Non allargare tutte le hitbox per un caso sul gradino. Potresti inventare colpi a un metro di distanza.",
      "Prima giudica se è una regola leggibile oppure un incidente dei volumi di collisione. L'utente vuole distinguere tecnica e fortuna."
    ]
  },
  {
    "id": "f5_gioco_scheda_equip_confronta",
    "category": "videogiochi",
    "aliases": [
      "equipaggiamento gioco confronto confuso",
      "statistiche item bonus prima dopo",
      "tooltip arma danno quale meglio"
    ],
    "lines": [
      "Mostra la differenza dal pezzo indossato, non soltanto il numero di chi arriva con la scatola nuova.",
      "Distingui i bonus condizionali dalle statistiche immediate. Il mantello non è più forte di notte nella fotografia di mezzogiorno.",
      "Spiega a quale personaggio si applica; non tutti hanno firmato per quel tipo di magia.",
      "Se un valore dipende anche da un set, fai intravedere cosa perdi quando togli un pezzo.",
      "Un simbolo più grande non indica un upgrade universale. Lo scrittore della tooltip aveva già abbastanza potere.",
      "Confronta anche costo o effetti di controllo, se sono importanti. Non trasformare il danno nel padrone di casa."
    ]
  },
  {
    "id": "f5_gioco_scaffale_modalita_demo",
    "category": "videogiochi",
    "aliases": [
      "demo gioco salvataggio separato",
      "demo non rovina campagna principale",
      "prova personaggi separata partita lunga"
    ],
    "lines": [
      "Una prova deve poter esplodere senza cambiare la campagna normale. Fai saltare i barili, non lo storico.",
      "Mostra chiaramente quale archivio stai aprendo. Due pulsanti identici non devono crescere in una famiglia ostile.",
      "Costruisci la demo con le stesse regole chiave, altrimenti addestra a uno sport che non si giocherà.",
      "L'eventuale trasferimento tra prova e partita è una decisione distinta, non una cortesia automatica.",
      "Prova a chiudere e riaprire entrambe dopo aver agito. Il primo launch è pieno di promesse educatissime.",
      "La funzione della demo è farti sbagliare sereno. Il mio talento sarebbe scoprire che si può fare."
    ]
  },
  {
    "id": "f5_gioco_replay_versioni",
    "category": "videogiochi",
    "aliases": [
      "replay gioco non apre dopo patch",
      "replay rigioca input versione diversa",
      "stesso replay esito cambia aggiornamento"
    ],
    "lines": [
      "Molti replay conservano comandi anziché video. Se cambiano le regole, non stai più proiettando: stai rigiocando.",
      "Segna la versione del motore insieme al file. È la data di nascita del colpo che vuoi rivedere.",
      "Se ti serve un ricordo stabile, registra un video a parte. Non può cambiare quale armadio è diventato scalabile.",
      "Quando dichiari compatibilità, prova gli stessi momenti chiave, non solo il primo fotogramma.",
      "Un replay che parte ma devia dopo dieci minuti è ancora incompatibile per chi vuole il finale.",
      "Il gioco può rinunciare al supporto vecchio, ma allora dovrebbe dirlo senza accusare il file della tua innocenza."
    ]
  },
  {
    "id": "f5_gioco_comando_hold_press",
    "category": "videogiochi",
    "aliases": [
      "tasto pressione prolungata gioco accessibilita",
      "gioco tieni premuto invece click",
      "conferma hold comandi gioco"
    ],
    "lines": [
      "Per una scelta irreversibile il tenere premuto può essere utile. Per correre per mezz'ora diventa un piccolo abbonamento alla fatica.",
      "Offri quando puoi un'alternativa a interruttore. Un comando può essere deciso una volta senza trattenerlo in ostaggio.",
      "Mostra il progresso e permetti di annullare prima del punto in cui vale.",
      "Se la mano scivola, il gioco deve far capire se il comando è fallito oppure ha fatto metà del danno.",
      "Non dare per scontato che tutti abbiano lo stesso dispositivo o la stessa forza in un dito.",
      "Scegli una soglia che impedisca gli incidenti, non che premi chi sa fissare un cerchio in movimento."
    ]
  },
  {
    "id": "f5_gioco_checkpoint_camera",
    "category": "videogiochi",
    "aliases": [
      "checkpoint gioco ripresa visuale sbagliata",
      "gioco riapre camera reset dopo combattimento",
      "camera dungeon persa posizione"
    ],
    "lines": [
      "Salva la visuale separatamente dalla posizione di gioco. Il giocatore può voler guardare una porta senza essere già nel corridoio.",
      "Se la mappa è cambiata, valida le coordinate della camera prima di ripristinarle. Un occhio nel muro non è immersione.",
      "Mantieni zoom e orientamento quando passi da un pannello al combattimento e ritorni, a meno che serva guidarti altrove.",
      "Un pulsante Centra è meglio di un reset a sorpresa. Chi si era spostato non era necessariamente smarrito.",
      "Prova anche dopo rotazione e ridimensionamento. Il centro dello schermo ha avuto una piccola crisi d'identità.",
      "Se l'evento oscura il dungeon, non buttare via tutto lo stato dell'inquadratura solo perché per un attimo non la vedi."
    ]
  },
  {
    "id": "f5_gioco_guild_ruoli_chat",
    "category": "videogiochi",
    "aliases": [
      "chat gilda notifiche troppi ruoli",
      "notifiche gioco gilda silenziare canale",
      "menzioni gioco coop chat"
    ],
    "lines": [
      "Distingui avvisi urgenti e conversazione. Se tutto è urgente, il gruppo sta facendo rumore bianco in costume.",
      "Non mutare anche gli inviti personali quando spegni il canale generale, salvo scelta esplicita.",
      "Fai una distinzione visibile tra segnali del gioco e cose scritte dagli amici. Un mostro non deve sembrare Andrea.",
      "Una cronologia leggibile aiuta chi torna dopo cinque minuti. Non deve scoprire gli ordini dal commento sarcastico del recap.",
      "Metti una regola per chi può mandare avvisi a tutti. E poi spera che si ricordi chi è «tutti».",
      "La chat migliore per me è quella silenziata; per una squadra è quella che si lascia silenziare bene."
    ]
  },
  {
    "id": "f5_css_print_modale",
    "category": "programmazione",
    "aliases": [
      "stampa web menu tagliati",
      "css print nascondere modal",
      "pagina web stampa solo contenuto visibile"
    ],
    "lines": [
      "Lo schermo ti ha prestato un contenitore con lo scroll. La stampante vuole il resto della storia.",
      "Per la stampa evita altezze fisse sulla parte che deve espandersi.",
      "Togli i pulsanti che servono soltanto sullo schermo: sulla carta il tasto «Chiudi» ha un carattere disarmante.",
      "Prova in PDF prima di bruciare una risma nel nome della compatibilità.",
      "Anche il contrasto va ricontrollato quando cambia la resa dei colori di sfondo.",
      "Non stampare il contenuto invisibile solo per completezza: il menu privato non è un'appendice."
    ]
  },
  {
    "id": "f5_html_label_controllo",
    "category": "programmazione",
    "aliases": [
      "label html non funziona input",
      "etichetta html id duplicato",
      "clic su label focus sbagliato"
    ],
    "lines": [
      "I valori di for e id devono incontrarsi. Se ne hai due, hai organizzato un triangolo amoroso.",
      "Un segnaposto non ti accompagna quando cominci a scrivere. Un'etichetta sì, se la metti.",
      "Prova a toccare il testo, non soltanto il piccolo quadrato. Una mano vera ha più dita di un puntatore.",
      "Se il controllo non prende focus, controlla il DOM effettivo dopo il rendering, non l'idea che ne avevi.",
      "Nei campi ripetuti genera riferimenti stabili e diversi. Non chiamare tutti Antonio.",
      "Un controllo senza nome è veloce da scrivere e lento da spiegare a chi naviga con la voce."
    ]
  },
  {
    "id": "f5_css_grid_layout_rtl",
    "category": "programmazione",
    "aliases": [
      "interfaccia rtl css margine",
      "css logical properties rtl",
      "allineare layout scrittura da destra"
    ],
    "lines": [
      "Per un margine che cambia col verso usa proprietà logiche, non indovina la mano dell'utente.",
      "Un pulsante con freccia verso l'indietro può capovolgersi; il simbolo Play non deve per forza seguirlo.",
      "Distingui direzione del testo da quella dei dati: un numero di telefono non ha cambiato gestore perché il titolo è arabo.",
      "Prova un nome misto a simboli e cifre. È lì che la frase mostra la sua vita privata.",
      "Meglio chiedere in quale direzione scorre il contenuto che costruire due app parallele e non conoscere più nessuna delle due.",
      "La traduzione da sola non cambia la geometria. Le parole sono arrivate, adesso sposta le sedie."
    ]
  },
  {
    "id": "f5_sql_fk_integrita",
    "category": "programmazione",
    "aliases": [
      "sqlite chiave esterna non blocca",
      "foreign key sqlite pragma",
      "righe orfane sqlite"
    ],
    "lines": [
      "Verifica se il controllo delle chiavi esterne è attivo nella connessione interessata. L'insegna non basta a far aprire l'ufficio.",
      "Se la tabella nomina un genitore che non esiste, la riga non è indipendente: è orfana.",
      "Testa cancellazioni, inserimenti e importazioni con le stesse impostazioni usate dal programma.",
      "Decidi cosa deve succedere ai figli prima di abilitare l'eliminazione a cascata. La cascata non chiede informazioni.",
      "Controlla i dati vecchi a parte: impedire nuovi orfani non riunisce quelli che hai già.",
      "Le conversioni in massa vanno provate su una copia. L'integrità è utile anche quando non riesce al primo colpo."
    ]
  },
  {
    "id": "f5_js_object_sort_numeri",
    "category": "programmazione",
    "aliases": [
      "javascript sort mette dieci prima di due",
      "sort javascript ordine numerico",
      "ordinamento numeri javascript lessicografico"
    ],
    "lines": [
      "Senza comparatore, l'ordinamento sta leggendo stringhe. «10» entra prima di «2» perché si presenta con un uno.",
      "Un comparatore numerico è la parte in cui dici a JavaScript che era matematica, non un elenco telefonico.",
      "Se ci sono valori mancanti decidi dove mandarli. Non abbandonarli alla prima riunione del motore.",
      "Sort può cambiare l'array che hai passato. Serve una copia se vuoi mantenere anche l'ordine originale.",
      "Prova anche stringhe di numeri, zeri e negativi: ciò che appare giusto per uno, due e tre non ti deve nulla.",
      "Un ordinamento incoerente può sembrare un problema grafico. La griglia, per una volta, non ha toccato niente."
    ]
  },
  {
    "id": "f5_git_cherry_pick_doppio",
    "category": "programmazione",
    "aliases": [
      "git cherry pick patch gia applicata",
      "commit vuoto cherry pick",
      "stessa modifica gia presente git"
    ],
    "lines": [
      "Controlla il contenuto, non soltanto l'hash del commit. Due storie possono raccontare lo stesso incidente.",
      "Un cherry-pick vuoto può indicare che la modifica c'è già. Fermati e verifica prima di conservare un certificato del nulla.",
      "Se hai risolto conflitti, guarda anche le righe vicine. La diff vuota prevista e quella diventata vuota per errore non si somigliano per intento.",
      "Quando trasferisci una sequenza, rispetta le dipendenze tra modifiche. Un capitolo nove da solo non spiega il matrimonio.",
      "Ripeti una prova mirata dopo aver applicato una patch in un ramo diverso. La casa ha pareti in posti nuovi.",
      "Non usare il cherry-pick come modo per saltare la lettura del commit. Ha il nome di un frutto, ma può contenere noccioli."
    ]
  },
  {
    "id": "f5_python_generator_riuso",
    "category": "programmazione",
    "aliases": [
      "generatore python gia esaurito",
      "python iterator secondo ciclo vuoto",
      "generator riutilizzare dati"
    ],
    "lines": [
      "Un generatore consumato non riparte perché hai ricominciato il for. Anche gli oggetti hanno una soglia di pazienza.",
      "Crea una nuova iterazione se puoi rifare il calcolo; conserva i risultati se li devi riusare e ci stanno in memoria.",
      "La prima funzione può averti svuotato la sequenza mentre la contava. Un conteggio non è sempre gratuito.",
      "Prova due passaggi nello stesso test: il difetto ha la cortesia di presentarsi soltanto al secondo appuntamento.",
      "Se la sorgente è un file, decidi chi controlla la posizione di lettura. Non puoi raccontare lo stesso inizio da metà pagina.",
      "Non trasformare tutto in lista se arrivano milioni di righe. Riavere i dati e morire di RAM non è un pareggio simpatico."
    ]
  },
  {
    "id": "f5_go_context_cancel",
    "category": "programmazione",
    "aliases": [
      "go context cancellation non ferma",
      "goroutine non termina con context",
      "go perdita goroutine con cancel"
    ],
    "lines": [
      "Cancel segnala, non trascina fuori la goroutine per un braccio.",
      "Cerca i punti in cui il lavoro aspetta: devono poter sentire che è finita.",
      "Passa il contesto alle operazioni bloccanti che lo supportano. Lasciarlo sul tavolo non è cooperazione.",
      "Prova una cancellazione all'inizio e una mentre l'uscita è lenta. Le fughe di goroutine non timbrano tutte alla stessa ora.",
      "Non usare l'attesa del test come rimedio permanente: un timeout può svegliarti, non chiudere ogni porta.",
      "Se continui a lanciare lavoro dopo la cancellazione, il tuo codice non è coraggioso. Non ascolta."
    ]
  },
  {
    "id": "f5_api_accept_contenttype",
    "category": "programmazione",
    "aliases": [
      "accept content type differenza http",
      "json content type accept",
      "http header accept non e content type"
    ],
    "lines": [
      "Accept dice che cosa desideri ricevere. Content-Type dice che cosa hai messo nel pacco.",
      "Un server può restituire HTML anche se volevi JSON, soprattutto se sta cercando di farti leggere un errore.",
      "Guarda lo stato e il tipo effettivo della risposta prima di reinterpretare tutto come un oggetto.",
      "Due header uno accanto all'altro possono essere entrambi corretti. È il contenuto che ha l'obbligo di mantenere la parola.",
      "Documenta cosa succede se un formato non è supportato. Non farlo scoprire dai generatori di client a mezzanotte.",
      "È come scrivere «vorrei un caffè» sul bicchiere vuoto: una richiesta non riempie ancora niente."
    ]
  },
  {
    "id": "f5_timestamp_millisecondi_secondi",
    "category": "programmazione",
    "aliases": [
      "timestamp secondi millisecondi javascript",
      "data js 1970 timestamp corto",
      "epoch durata mille sbagliata"
    ],
    "lines": [
      "Se tutto succede nel 1970, prima di sospettare una macchina del tempo verifica l'unità dell'epoca.",
      "JavaScript usa spesso millisecondi quando altre sorgenti consegnano secondi. Il mille in mezzo non ha il modo cortese di bussare.",
      "Rendi l'unità evidente nel nome o nel tipo al confine dei dati. Non affidarla alla memoria di chi trova il campo fra due anni.",
      "Non indovinare solo dalla lunghezza se gestisci valori antichi e relativi. Chiedi al formato di assumersi il proprio peso.",
      "Una data plausibile può ugualmente essere sbagliata. Parti da un esempio noto e percorri il viaggio di andata e ritorno.",
      "Il mio calendario si ferma ogni venerdì pomeriggio. È un problema diverso, meglio documentarlo a parte."
    ]
  },
  {
    "id": "f5_clipboard_permessi",
    "category": "programmazione",
    "aliases": [
      "clipboard javascript non copia",
      "clipboard richiede gesto utente",
      "clipboard browser incolla permesso"
    ],
    "lines": [
      "Prova a chiamare la copia direttamente dall'azione dell'utente. Il browser non si fida dei desideri espressi tre promesse fa.",
      "La pagina può offrire un campo da selezionare quando la copia automatica non riesce. Non proclamare «Copiato» per buona educazione.",
      "Verifica le condizioni dell'origine: una demo aperta come file non risponde sempre come la pagina servita.",
      "Fallire nei permessi è normale; perdere il testo intanto non lo è.",
      "Non chiedere di leggere tutto dagli appunti se devi soltanto copiarci una frase mia. Potrebbe esserci qualcosa di più intelligente.",
      "Controlla anche se l'utente aveva già selezionato qualcosa. Il pulsante di copia non deve assorbire l'intero contesto del mondo."
    ]
  },
  {
    "id": "f5_microfono_agc_chiamate",
    "category": "tecnologia",
    "aliases": [
      "microfono chiamata alza volume da solo",
      "volume microfono auto gain",
      "microfono respira rumore in silenzio"
    ],
    "lines": [
      "Un controllo automatico del guadagno può alzare il microfono quando taci. Anche il frigo allora sente il diritto di intervenire.",
      "Prova una registrazione senza il programma di chiamata. Se la voce cambia soltanto lì, non accusare l'intero microfono.",
      "Se disattivi il guadagno automatico, controlla come si sente anche a distanza normale.",
      "Un filtro che riduce il rumore e un guadagno che lo rende più forte possono litigare nella stessa app.",
      "Ascolta una pausa tra due frasi, non il saluto gridato. Il problema è più educato quando parli.",
      "Avere un cursore impostato al cento non è un pregio. L'aria è piena di colleghi che non avevi invitato."
    ]
  },
  {
    "id": "f5_smartwatch_passi_guida",
    "category": "tecnologia",
    "aliases": [
      "orologio conta passi in macchina",
      "smartwatch guida passi falsi",
      "misurazione passi smartwatch vibrazioni"
    ],
    "lines": [
      "Il contapassi osserva movimento, non il senso di colpa nel parcheggiare.",
      "Se i passi salgono in auto, confronta tratti simili e controlla come è indossato l'orologio.",
      "Questi conteggi sono stime, non un notaio: una buca ha la firma di una caviglia da lontano.",
      "Un braccio fermo spingendo un carrello può produrre il problema opposto.",
      "Confronta abitudini e tendenze, non difendere ogni singolo passo come se ti avesse accompagnato a casa.",
      "Non sommare due dispositivi se il servizio aggrega già i dati. Il tragitto non merita di essere camminato due volte in silenzio."
    ]
  },
  {
    "id": "f5_smartphone_schermo_pwm",
    "category": "tecnologia",
    "aliases": [
      "schermo pwm lampeggia video",
      "linee fotocamera display led pwm",
      "display smartphone bande video"
    ],
    "lines": [
      "La fotocamera può mostrare bande quando campionamento e emissione non vanno d'accordo. Lo schermo non sta sempre scrivendo in codice.",
      "Prova con un'altra esposizione o luminosità per capire se cambia il fenomeno.",
      "Quello che vede una ripresa e quello che percepisci tu non sono necessariamente uguali.",
      "Se ti dà fastidio fisicamente, interrompi la prova: non serve dimostrare la tua dedizione a un rettangolo.",
      "Non valutare ogni display da un solo video ripreso con un altro telefono. È una testimonianza tra due dispositivi piuttosto permalosi.",
      "Se succede anche a occhio nudo e in più impostazioni, descrivilo così quando chiedi assistenza, senza indovinare il componente."
    ]
  },
  {
    "id": "f5_proiettore_input_lag",
    "category": "tecnologia",
    "aliases": [
      "ritardo controller proiettore",
      "proiettore input lag game mode",
      "videogioco comando ritarda proiettore"
    ],
    "lines": [
      "Prova la modalità gioco. Per colpirti quando premi un tasto non serve un festival di elaborazione dell'immagine.",
      "Confronta proiettore e monitor usando gli stessi comandi. Altrimenti stai misurando anche il resto della banda.",
      "Se una modalità spegne certi filtri, la qualità percepita può cambiare insieme alla latenza. Dovrai decidere a quale difetto affezionarti.",
      "Un cavo con un segnale stabile non rende più svelta la catena che fa l'immagine.",
      "Distingui ritardo d'ingresso e scatti: uno ti fa arrivare tardi, l'altro riordina anche quello che vedi.",
      "Prova una scena locale prima di incolpare la rete. Il proiettore non ha bisogno di Internet per avere idee lente."
    ]
  },
  {
    "id": "f5_monitor_rotazione_testo",
    "category": "tecnologia",
    "aliases": [
      "monitor verticale testo sfocato",
      "ruotare schermo testo frange colore",
      "subpixel monitor orientamento verticale"
    ],
    "lines": [
      "La disposizione dei subpixel può contare dopo la rotazione. Il font non aveva previsto di finire in piedi.",
      "Prova l'antialiasing in scala di grigio o riconfigura quello del sistema, se lo permette.",
      "Controlla prima risoluzione nativa e scala: una cornice elegante non rimedia ai pixel trattati in condominio.",
      "Una foto a distanza ravvicinata può esagerare stranezze che dal tavolo non si vedono.",
      "Confronta testo e grafica: se solo il testo fa frange, è un indizio su come viene renderizzato.",
      "Se a un certo zoom migliora, non fermarti alla frase «è il pannello». Hai appena trovato una variabile da isolare."
    ]
  },
  {
    "id": "f5_portatile_ventola_idle",
    "category": "tecnologia",
    "aliases": [
      "ventola portatile forte senza app",
      "computer ventola a riposo",
      "notebook aggiornamento ventola parte"
    ],
    "lines": [
      "Apri il gestore attività e guarda chi usa CPU e disco. «Non ho aperto niente» non significa che nessuno sia entrato.",
      "Un aggiornamento o un indice possono finire da soli. Prima di gridare al guasto osserva se cala dopo qualche minuto.",
      "Non tappare le prese d'aria per farlo tacere. È un microfono meno importante dei polmoni.",
      "Se resta caldo in attività minima, controlla superfici, polvere e profilo energetico. Cercare un colpevole sotto il piumone è poco pratico.",
      "Su alimentatore può scegliere un profilo diverso da quello a batteria. Al corrente piace farsi notare.",
      "Se compare un rumore meccanico preciso, descrivilo separatamente dalla velocità della ventola. Un motorino irritato usa un lessico suo."
    ]
  },
  {
    "id": "f5_ebook_epub_impaginazione",
    "category": "tecnologia",
    "aliases": [
      "epub cambia pagine carattere",
      "libro ebook numeri pagine cambiano",
      "ebook posizione diversa su due schermi"
    ],
    "lines": [
      "Con un EPUB adattabile il testo si ridispone. Un carattere più grande non prolunga il romanzo, solo il cammino.",
      "Una posizione o una percentuale possono essere più stabili del numero di schermo.",
      "PDF e EPUB non hanno sempre lo stesso mestiere: uno conserva spesso il foglio, l'altro tratta il testo come ospite.",
      "Se devi citare un passaggio, metti anche capitolo o edizione. Il numero pagina sull'e-reader può essere un dettaglio di arredamento.",
      "Sincronizzare il punto di lettura non equivale a sincronizzare il font. Ognuno può avere occhi con una personalità.",
      "Il mio romanzo ideale passa direttamente dal titolo all'autore. Il formato non è ancora stato brevettato dalla mia noia."
    ]
  },
  {
    "id": "f5_foto_gallery_duplicate_sync",
    "category": "tecnologia",
    "aliases": [
      "foto doppie dopo sincronizzazione",
      "galleria duplica foto importazione",
      "come capire duplicati foto sync"
    ],
    "lines": [
      "Confronta i file prima di cancellarli: stessa anteprima non significa stesso originale.",
      "Un'app può mostrare una copia locale e una remota senza duplicare davvero tutti i dati.",
      "Controlla se provengono da cartelle diverse o da una modifica esportata. La stessa vacanza può avere due risoluzioni.",
      "Prima conserva ciò che ti serve fuori dalla sincronizzazione. Una cancellazione può propagarsi con un entusiasmo raro.",
      "Usa un piccolo campione per capire cosa l'app considera uguale. Non riclassificare due decenni di foto al buio.",
      "I duplicati peggiori sono quelli che non inizi a vedere finché non fai spazio. Hanno imitato le mie mansioni."
    ]
  },
  {
    "id": "f5_gioco_crossplay_input",
    "category": "videogiochi",
    "aliases": [
      "crossplay partita mouse controller",
      "gioco crossplay input misto",
      "match crossplay controller tastiera"
    ],
    "lines": [
      "Distingui piattaforma e periferica: un PC con controller e una console con tastiera scambiano volentieri i ruoli.",
      "Se il gioco separa per input, controlla cosa succede quando lo cambi a metà navigazione.",
      "La mira assistita e il modo in cui si compongono le partite sono due regole distinte. Non ci sta tutto in una discussione urlata.",
      "Guarda quali opzioni il gioco concede a tutti, prima di concludere che abbia favorito il tuo nemico personale.",
      "Per una partita tra amici meglio concordarlo prima. Scegliere dopo una sconfitta è un sottogenere dei reclami.",
      "Se vuoi un confronto, ripeti una modalità e osserva più round. La prima sberla non vale come rapporto statistico."
    ]
  },
  {
    "id": "f5_gioco_tutorial_accessibilita_font",
    "category": "videogiochi",
    "aliases": [
      "tutorial testo troppo piccolo gioco",
      "font piccolo consigli gioco",
      "videogioco testo illegibile a distanza"
    ],
    "lines": [
      "Se il testo è fatto per un monitor a trenta centimetri, il televisore in salotto gli sembrerà un indirizzo all'estero.",
      "Prova una scala UI e verifica che le righe non finiscano sotto i pulsanti.",
      "Non ridurre il testo dei sottotitoli per farli stare nelle aree sicure: ripensa la composizione.",
      "Le istruzioni da usare mentre combatti devono sopravvivere a uno sguardo, non sostenere un esame.",
      "Se alcune finestre ignorano la scala, vale la pena segnalarle singolarmente. Non chiamerei tutto «il font» con quell'aria stanca.",
      "La leggibilità è anche contrasto e tempo sullo schermo. Rendere piccolo qualcosa che sparisce subito è doppia modestia."
    ]
  },
  {
    "id": "f5_gioco_difficolta_termini",
    "category": "videogiochi",
    "aliases": [
      "difficolta videogioco danni maggiori",
      "differenza difficile nemici piu salute",
      "impostazioni difficolta cosa cambia"
    ],
    "lines": [
      "Spiega che cambia, non solo il nuovo nome di battaglia. «Incubo» mi informa sul tuo umore, non sulle cure.",
      "Se aumenti soltanto la vita dei nemici, potresti allungare lo scontro più che renderlo profondo.",
      "Lascia motivi per cambiare difficoltà senza punizioni arbitrarie. Anche la settimana reale ha i suoi boss.",
      "Distingui difficoltà meccanica da opzioni di accessibilità. Un font leggibile non fa danni extra.",
      "Una prova breve deve rappresentare ciò a cui ti impegni. Un praticello introduttivo non promette nulla sulle caverne.",
      "Un nemico che diventa più intelligente è diverso da uno che diventa un divano di punti ferita."
    ]
  },
  {
    "id": "f5_gioco_fuga_esito",
    "category": "videogiochi",
    "aliases": [
      "ritirata combat gioco conseguenze",
      "fuga combattimento perde oggetti",
      "ritirarsi boss mappa gioco"
    ],
    "lines": [
      "La ritirata è una scelta decente se conosci il costo. Se salta fuori dopo, non era strategia: era un biglietto piegato male.",
      "Chiarisci se si torna al checkpoint o si continua con l'inventario già consumato.",
      "Se più personaggi fuggono in tempi diversi, fai vedere chi resta. Il corridoio non deve assomigliare a un teletrasporto collettivo.",
      "Prova a ritirarti con l'ultimo personaggio in piedi. L'eccezione tende a scegliere la scena più drammatica.",
      "Un nemico non deve dimenticarsi dell'incontro senza una regola visibile.",
      "Io scapperei prima che si possa misurare la mia prestazione. È l'unica strategia sulla quale ho esperienza diretta."
    ]
  },
  {
    "id": "f5_gioco_journal_pin",
    "category": "videogiochi",
    "aliases": [
      "diario gioco traccia missione sbagliata",
      "videogioco inseguire missione nel diario",
      "obiettivi gioco selezione mappa"
    ],
    "lines": [
      "La missione attiva dovrebbe dire anche perché è attiva. Un punto esclamativo senza storia è soltanto una minaccia educata.",
      "Fai distinguere la missione selezionata da quella appena aggiornata.",
      "Se non sei nella zona giusta, non nascondere il rapporto tra mappa e diario. Il giocatore deve sbagliare direzione per curiosità, non per UI.",
      "Un obiettivo già completato non deve restare il posto in cui devi andare. Il gioco può apprezzare le tue visite ma non imporle.",
      "Un diario ordinato per luogo e uno per obiettivo rispondono a domande diverse. Non serve far litigare i due elenchi.",
      "Se appunti una missione facoltativa, non trasformarla nella tua nuova vita interiore. Era solo un promemoria."
    ]
  },
  {
    "id": "f5_python_import_file",
    "category": "programmazione",
    "aliases": [
      "python importa il mio file invece della libreria",
      "modulo python mascherato da file",
      "python import da file con stesso nome"
    ],
    "lines": [
      "Hai chiamato il file come la libreria. Python ha seguito l'indirizzo più vicino: per una volta non è stato lui a creare il malinteso.",
      "Se datetime punta alla tua cartella, rinomina il file. Non occorre riscrivere il calendario gregoriano.",
      "Stampa il percorso del modulo caricato. Nelle indagini informatiche una targa serve più di un sospetto.",
      "L'import funziona benissimo. È l'omonimo che si è presentato al colloquio.",
      "Evita di usare math.py per le prove. La matematica non ha chiesto di essere imitata da sei righe.",
      "Se il problema sparisce fuori dalla cartella, il colpevole non è l'interprete: l'hai invitato tu a casa."
    ]
  },
  {
    "id": "f5_ts_asserzione_runtime",
    "category": "programmazione",
    "aliases": [
      "as typescript non valida dati",
      "asserzione typescript non controlla json",
      "typescript as tipo a runtime"
    ],
    "lines": [
      "Scrivere «as Utente» è dichiarare fiducia, non controllare il documento all'ingresso.",
      "Il compilatore si fida di te. È il suo difetto di carattere, quello che sfrutterei anch'io.",
      "Un numero ricevuto come stringa non si commuove davanti a una dichiarazione TypeScript.",
      "Dopo la compilazione sparisce la didascalia del tipo, ma la risposta sbagliata del server resta splendidamente presente.",
      "Controlla i dati appena entrano. Dopo che li hai passati a dodici funzioni, è una ricerca di famiglia.",
      "Metti un caso di test con il campo assente. Se ti sembra sleale, non hai mai visto un backend a venerdì."
    ]
  },
  {
    "id": "f5_css_grid_minimo",
    "category": "programmazione",
    "aliases": [
      "grid css colonna che sborda",
      "minmax zero css grid",
      "colonne grid non si restringono"
    ],
    "lines": [
      "Una parola senza spazi può gonfiare una colonna quanto basta da farti rivalutare tutti i nomi del progetto.",
      "Per una pista davvero restringibile prova minmax(0, 1fr). L'arredamento deve ancora imparare a stare nella stanza.",
      "Se il contenuto è più largo e non ha un punto in cui andare a capo, il problema non si risolve aggiungendo un altro contenitore triste.",
      "Il layout non è capriccioso: ha trovato una regola più testarda della tua.",
      "Quando misuri l'overflow chiediti chi ha fissato il minimo. Il massimo viene sempre interrogato per primo, poveretto.",
      "Prova anche un nome enorme senza interruzioni. Gli utenti sanno inventare cognomi che nessuna griglia è pronta ad amare."
    ]
  },
  {
    "id": "f5_git_bisect_regressione",
    "category": "programmazione",
    "aliases": [
      "git bisect trovare regressione",
      "trovare commit che ha introdotto bug",
      "ricerca binaria commit git"
    ],
    "lines": [
      "Parti da un commit buono e uno cattivo. No, «prima dell'arrivo di Luca» non è un riferimento Git.",
      "Ogni volta che classifichi una revisione dimezzi il campo. È l'unico processo nella stanza che si stringe con le domande.",
      "Serve un test ripetibile: se oggi il bug ti saluta e domani no, stai interrogando il meteo.",
      "Prima di cominciare salva il lavoro locale. Il viaggio nel passato non include un cassetto per le tue modifiche.",
      "Un commit non avviabile si può saltare. Ma se li salti tutti, il colpevole avrà una folla nella quale nascondersi.",
      "Il commit trovato è un indizio, non un verdetto sul collega che ha fatto la modifica. Quello si porta già la sedia da solo."
    ]
  },
  {
    "id": "f5_git_reflog_dopo_reset",
    "category": "programmazione",
    "aliases": [
      "git reflog dopo reset",
      "recuperare commit reset git",
      "ho perso commit con reset"
    ],
    "lines": [
      "Prima controlla il reflog. Il ramo ha dimenticato dov'era, ma qualcuno teneva d'occhio i suoi spostamenti.",
      "Se trovi il commit giusto, mettilo subito al sicuro con un ramo. Non ritrovare un oggetto per riposarlo sul ciglio della strada.",
      "Nel reflog trovi i movimenti dei riferimenti locali, non il testo che non hai mai salvato. Anche i ricordi hanno una ricevuta.",
      "Smetti di lanciare reset finché non hai capito cosa vuoi ritrovare. Per scavare nella soffitta hai già abbastanza buche.",
      "Apri il commit per controllare i file, non scegliere quello che ha la data più rassicurante.",
      "È una seconda possibilità, non una scusa per fare esperimenti su metà del repository prima di dormire."
    ]
  },
  {
    "id": "f5_sqlite_piano_ordine",
    "category": "programmazione",
    "aliases": [
      "sqlite explain query plan indice",
      "sqlite indice non usato nella query",
      "piano query sqlite"
    ],
    "lines": [
      "Prima guarda il piano. L'indice sul tavolo non aiuta se SQLite ha deciso di leggere il romanzo intero.",
      "Confronta anche righe e ordinamento richiesti. Un indice esclusivo per i titoli non mette in ordine gli autori.",
      "Una scansione su trenta righe non è la fine del mondo. A volte prendere tutto è più svelto che cercare la chiave del magazzino.",
      "Un indice nuovo ha un costo anche quando scrivi. Il database ricorda ciò che gli hai promesso.",
      "Verifica con dati rappresentativi: un test su tre righe è un provino in soggiorno, non uno stadio pieno.",
      "Se trasformi la colonna nella condizione, ricontrolla cosa può usare davvero il pianificatore. L'indice non legge nel pensiero."
    ]
  },
  {
    "id": "f5_python_multiprocessing_guard",
    "category": "programmazione",
    "aliases": [
      "multiprocessing python avvia all infinito",
      "python multiprocessing if name main",
      "processi duplicati avvio python"
    ],
    "lines": [
      "Metti l'ingresso sotto if __name__ == '__main__'. Il figlio deve lavorare, non organizzare un'altra nascita.",
      "Un modulo importato dovrebbe dichiarare il lavoro, non far partire l'intero trasloco ogni volta.",
      "Prova con il metodo spawn anche se sulla tua macchina va: il cugino Windows non eredita tutto dal salotto.",
      "Per far arrivare la funzione a un processo separato dichiarala in un posto importabile. Sotto il tappeto non conta.",
      "Se ogni worker inizializza anche la coda dei worker, hai creato un albero genealogico con un problema di budget.",
      "Guarda chi esegue il codice all'importazione. Il processo originale non ha necessariamente premuto il pulsante da solo."
    ]
  },
  {
    "id": "f5_web_offline_cache",
    "category": "programmazione",
    "aliases": [
      "service worker conserva file vecchio",
      "pagina mostra asset vecchi dopo aggiornamento",
      "vecchia cache service worker dopo rilascio"
    ],
    "lines": [
      "Se cambiano i file e non cambia il nome della cache, hai ristrutturato casa lasciando le istruzioni al museo.",
      "Non cacciare il worker vecchio prima di aver preparato quello nuovo. Un corridoio tra due versioni serve proprio quando manca la rete.",
      "Controlla separatamente cache delle risorse e dati dell'utente. Svuotare entrambi è chiamare l'idraulico per perdere gli album di famiglia.",
      "Con una vecchia scheda aperta, il worker appena installato può aspettare. Non è impossessato: è in anticamera.",
      "Una richiesta di navigazione e un'immagine con versione fissa non devono necessariamente usare la stessa strategia. Non sono gemelli.",
      "Prima prova la sequenza caricamento, aggiornamento interrotto, offline, ripresa. Quel quarto passaggio ha il gusto dei collaudi veri."
    ]
  },
  {
    "id": "f5_go_channel_close",
    "category": "programmazione",
    "aliases": [
      "go chi chiude il channel",
      "panic send on closed channel go",
      "chiusura channel con produttori multipli"
    ],
    "lines": [
      "Il canale si chiude quando chi invia ha finito. Lasciare la chiusura a chi ascolta è spegnere il microfono durante l'annuncio.",
      "Se hai più produttori, coordina l'ultimo. Il primo che finisce la pausa non decide per tutti.",
      "Distinguere cancellazione e fine dei dati evita di usare una porta come campanello.",
      "Se resta qualcuno bloccato ad aspettare, guarda anche le uscite d'errore. Sono quelle che vanno via senza salutare.",
      "Un canale chiuso non è un secchio bucato da rattoppare. Serve un nuovo canale o un nuovo accordo.",
      "La ricezione con il booleano dice se c'era davvero un valore. Lo zero da solo è un testimone piuttosto vago."
    ]
  },
  {
    "id": "f5_css_dark_favicon",
    "category": "programmazione",
    "aliases": [
      "favicon tema chiaro scuro",
      "icona scheda invisibile tema scuro",
      "logo favicon sparisce in dark mode"
    ],
    "lines": [
      "Metti un contorno riconoscibile. Una favicon scura su sfondo scuro è la miglior modalità privacy che tu non abbia chiesto.",
      "Provala a sedici pixel. A quella distanza qualunque bel disegno può diventare una lenticchia.",
      "Scegli forme che sopravvivano senza colore. Il contrasto non può andare in ferie insieme all'arcobaleno.",
      "Due varianti sono ammesse, ma deve funzionare anche quella di riserva. La scheda non firma un impegno a collaborare.",
      "Se cambi il file e vedi il vecchio, prova in un profilo pulito. Le favicon hanno il rancore delle cose minuscole.",
      "Non buttare dentro il logo con tutti i dettagli. «Quella macchia è il reparto amministrativo» non è un buon test di riconoscimento."
    ]
  },
  {
    "id": "f5_eink_refresh_ghosting",
    "category": "tecnologia",
    "aliases": [
      "ebook e ink lascia scritte fantasma",
      "ghosting lettore ebook",
      "schermo e ink ombre pagina precedente"
    ],
    "lines": [
      "Prova un aggiornamento completo. Le parole che restano non sono un seguito segreto.",
      "L'inchiostro elettronico cambia le particelle solo quando serve. Capisco la scelta sindacale; ogni tanto bisogna però pulire.",
      "Il lampeggio dell'aggiornamento profondo è meno elegante, ma serve a rimettere ogni particella al suo posto.",
      "Controlla se l'ombra resta dopo una pagina completamente aggiornata. Non tutte le suggestioni letterarie sono guasti.",
      "Con immagini e menu i residui si notano più che sulla narrativa. Il romanzo non ti chiede di aprire venti pannelli al minuto.",
      "Sul lettore puoi preferire meno lampeggi o una pagina più pulita. Il fantasma non aveva un'opinione, finora."
    ]
  },
  {
    "id": "f5_monitor_vrr_sfarfallio",
    "category": "tecnologia",
    "aliases": [
      "vrr monitor sfarfallio",
      "schermo variabile flicker fps",
      "freesync luminosita fluttua"
    ],
    "lines": [
      "Vedi se lo sfarfallio sparisce con frequenza fissa. Anche i monitor ogni tanto vogliono certezze.",
      "Se capita soprattutto quando il gioco cambia frame rate di colpo, stai osservando un indizio, non un certificato di guasto.",
      "Per isolare la causa fissa un limite di fotogrammi e cambia un'impostazione per volta. Sei già abbastanza intermittente tu.",
      "Il menu fermo può dare più fastidio del gioco: è lì che decidi cosa vedere, mica dove il drago ti occupa entrambe le pupille.",
      "Prova anche un secondo cavo compatibile se vedi veri spegnimenti. Non tutte le variazioni di luce appartengono alla stessa famiglia.",
      "Se il problema esiste ovunque, anche fuori dal gioco senza VRR, allarga l'indagine. Non incastrare il primo acronimo che passa."
    ]
  },
  {
    "id": "f5_nas_scrub_dischi",
    "category": "tecnologia",
    "aliases": [
      "scrub nas cosa serve",
      "controllo periodico integrita nas",
      "verifica raid scrub"
    ],
    "lines": [
      "Lo scrub rilegge ciò che altrimenti potrebbe invecchiare indisturbato per anni. Ha un concetto di pensione diverso dal mio.",
      "Fallo in un orario tranquillo: il NAS deve già fingere di non sentire nessuno mentre verifica il disco intero.",
      "Se trovi errori guarda il rapporto e la salute dei dischi. La parola «corretto» non contiene un disco nuovo.",
      "Se l'archivio è importante conserva un backup separato. Due dischi nello stesso scatolotto condividono molto, anche il bicchiere d'acqua.",
      "Non usare lo scrub come oracolo. Può dire quello che ha letto, non cosa accadrà alla prossima estate.",
      "Un test di recupero con pochi file è più utile di una cartella chiamata SALVO_TUTTO. La cartella non aveva giurato."
    ]
  },
  {
    "id": "f5_telefono_modem_treno",
    "category": "tecnologia",
    "aliases": [
      "telefono batteria si scarica in treno",
      "cellulare consuma tra gallerie",
      "batteria con segnale mobile debole"
    ],
    "lines": [
      "Quando il segnale va e viene il telefono cerca spesso una cella. In galleria è un appuntamento al buio che prende sul serio.",
      "Se non ti serve restare raggiungibile, prova la modalità aereo per un tratto. L'elettronica gradisce chi non la obbliga a gridare nel tunnel.",
      "Confronta un viaggio in condizioni simili. Un'ora di video e un'ora leggendo non sono la stessa dieta.",
      "Se consuma molto anche da fermo con segnale pieno, guarda le app in background. Il paesaggio fino a prova contraria non ha installato nulla.",
      "Precarica musica o documenti se sai che la tratta è scoperta. I contenuti già lì non devono inseguire l'antenna.",
      "La luminosità automatica e la connessione giocano entrambe. Il finestrino non è un componente passivo quando ci batti il sole."
    ]
  },
  {
    "id": "f5_cuffie_microfono_qualita",
    "category": "tecnologia",
    "aliases": [
      "cuffie bluetooth qualita cala col microfono",
      "audio cuffie gracchia chiamata bluetooth",
      "microfono bluetooth rovina musica"
    ],
    "lines": [
      "Molte cuffie cambiano profilo quando attivi il microfono. La musica passa in una stanza più stretta.",
      "Lascia l'audio nelle cuffie e passa al microfono del computer. Vediamo chi dei due parla come una radio nel pozzo.",
      "Se il peggioramento inizia appena apri una riunione, forse non è la riunione a essere moralmente scadente. O non solo.",
      "Nome commerciale uguale, due modalità audio. Le cuffie possono avere un lavoro di giorno e un lavoro di concezione telefonica.",
      "Prima guarda quale uscita ha scelto il sistema. Se gli dai due dispositivi con lo stesso nome, prima o poi si siede quello sbagliato.",
      "Se succede anche senza microfono, torna a segnale, interferenze e sorgente. Non attribuiamo tutto alla prima telefonata sospetta."
    ]
  },
  {
    "id": "f5_av1_decode_batteria",
    "category": "tecnologia",
    "aliases": [
      "video av1 consuma batteria",
      "av1 scatta senza decodifica hardware",
      "cpu alta video av1"
    ],
    "lines": [
      "Un codec efficiente nei dati non è per forza economico da decodificare senza aiuto hardware. Risparmia sul pacco, non sul trasloco.",
      "Guarda la decodifica durante la riproduzione, non soltanto il nome sulla scheda tecnica.",
      "Se lo stesso filmato fila in un codec diverso, hai un ottimo confronto. Il protagonista recita male in entrambi, dunque non è lui.",
      "Sul portatile vecchio prova meno risoluzione o un formato accelerato. La CPU non apprezza sentirsi fare anche da proiettore.",
      "Non confondere il traffico di rete con la fatica di riproduzione: il video può arrivare puntuale e farsi comunque aspettare.",
      "Misura a luminosità e durata comparabili. Il consumo a schermo spento non ti assolve in un dolce grafico pubblicitario."
    ]
  },
  {
    "id": "f5_sd_falsa_capacita",
    "category": "tecnologia",
    "aliases": [
      "scheda sd capacita falsa",
      "micro sd perde file oltre certa dimensione",
      "verificare capacita effettiva scheda sd"
    ],
    "lines": [
      "Una scheda può dichiarare più spazio di quello reale. Non affidarle l'unica copia delle foto soltanto perché ha studiato recitazione.",
      "Provala vuota con un test che scrive e rilegge tutta la capacità. Prima fai una copia fuori dalla scheda.",
      "Un elenco di cartelle non prova che i byte si possano rileggere. Anche il cartello «Deposito» può stare su una porta murata.",
      "Se fallisce sempre oltre la stessa soglia, non insistere con i file di valore. La memoria non cresce se la incoraggi.",
      "Tieni distinta la differenza di unità tra capacità dichiarata e mostrata da un vero fallimento di lettura.",
      "Per un supporto nuovo conserva prova d'acquisto e rapporto del test. Il mio giudizio personale sul venditore non è un allegato utile."
    ]
  },
  {
    "id": "f5_usbc_monitor_solo_carica",
    "category": "tecnologia",
    "aliases": [
      "usb c monitor ricarica ma niente video",
      "monitor usb c non mostra immagine",
      "usb c displayport alt mode"
    ],
    "lines": [
      "Controlla che la porta del computer gestisca anche video. Ha la forma giusta, non necessariamente il talento.",
      "Prova un cavo dichiarato compatibile con il percorso video. Quello di ricarica non diventa regista a forza di invertirlo.",
      "Se il monitor ha più USB-C, guarda quale riceve il segnale. La scelta simpatica non sempre coincide con quella cablata.",
      "Un hub può aggiungere un altro anello debole. Per la prima prova vai diretto e lascia gli intermediari disoccupati.",
      "Distingui «non rilevato» da «rilevato ma nero». Per il secondo può contare anche la modalità video scelta.",
      "Il simbolino vicino alla porta aiuta, ma verifica il manuale del modello. Alcuni produttori scrivono l'epopea del connettore in corpo quattro."
    ]
  },
  {
    "id": "f5_stampante_fronte_retro_recto",
    "category": "tecnologia",
    "aliases": [
      "fronte retro capovolto stampa",
      "stampa duplex ribalta lato corto",
      "stampa retro sottosopra"
    ],
    "lines": [
      "Prova a cambiare il lato di rilegatura. La stampante ti ha fatto un libro leggibile soltanto in acrobazia.",
      "Per un foglio verticale di solito si sfoglia sul lato lungo. Per un blocco da ribaltare in alto, il lato corto.",
      "Una pagina numerata davanti e dietro basta per il test. Non arruolare tutto il capitolo nella rivolta.",
      "Se giri i fogli a mano, segnane prima uno. È l'unico impiegato che può testimoniare quale lato gli hai mostrato.",
      "L'orientamento del documento e la rilegatura sono due decisioni. Quella di non stampare il file alle 18:59 era la terza.",
      "Controlla l'anteprima anche se il primo lato sembra perfetto. La stampante ha sempre un secondo argomento."
    ]
  },
  {
    "id": "f5_gioco_compilazione_checkpoint",
    "category": "videogiochi",
    "aliases": [
      "checkpoint prima della cutscene",
      "rigiocare filmato dopo ogni morte",
      "salta filmato dopo retry"
    ],
    "lines": [
      "Dopo la prima volta, il monologo del cattivo andrebbe salvato nella voce «ho già capito che è antipatico».",
      "Il checkpoint ideale ti rimette al tentativo, non all'infanzia del boss.",
      "Un tasto Salta non sminuisce la regia: tutela la regia dal dodicesimo ascolto.",
      "Se non lo puoi saltare, prova a cercare un riavvio più vicino. La Rivoluzione dei Giocatori ha iniziato con il rispetto dei tempi morti.",
      "Fai distinguere prima visione e nuovo tentativo. La sorpresa funziona male quando conosci lo sbadiglio a memoria.",
      "Che cosa si impara guardando la scena undici volte? Dove nascondere il telecomando, forse."
    ]
  },
  {
    "id": "f5_rpg_personaggio_supporto",
    "category": "videogiochi",
    "aliases": [
      "supporto rpg non sembra utile",
      "come valutare ruolo supporto rpg",
      "supporto danno evitato coop"
    ],
    "lines": [
      "Guarda quante cure e azioni non avete dovuto fare, non soltanto i numeri rossi in aria.",
      "Il supporto migliore spesso rende noiosa una situazione pericolosa. Ti assicuro che è un complimento.",
      "Se applichi un vantaggio quando tutti hanno già agito, hai organizzato un rinfresco dopo che sono usciti.",
      "Chiedi al gruppo quale svolta ha sentito. La barra dei danni non conosce la gratitudine.",
      "Alterna un incontro simile con e senza protezione. Bardare le statistiche non rende visibile il danno che non hai preso.",
      "Preparare il ritorno può valere più di un altro attacco. Il mio apporto al gruppo sarebbe saperlo e non venire comunque."
    ]
  },
  {
    "id": "f5_gioco_stress_timer",
    "category": "videogiochi",
    "aliases": [
      "timer giochi missioni stress",
      "corsa contro tempo gioco accessibilita",
      "missione gioco timer stretto"
    ],
    "lines": [
      "Per rendere leggibile una scadenza, mostra cosa la fa partire e cosa la ferma. Il panico non è una didascalia.",
      "Se il timer corre mentre leggi istruzioni nuove, non stai misurando la bravura. Misuri la simpatia per i refusi.",
      "Offri una prova senza posta in gioco. I miei colleghi la chiamano tutorial; io la chiamo poter sbagliare senza pubblico.",
      "Ascolta se il conto alla rovescia è avvertibile anche senza audio. L'urgenza non diventa accessibile perché la sirena è forte.",
      "Una scadenza ragionevole può dare ritmo. Dieci scadenze contemporanee danno un calendario indigesto.",
      "Se fallisci un tentativo e non sai quale azione ti avrebbe fatto guadagnare tempo, il timer ha finito pure il lavoro di spiegarti."
    ]
  },
  {
    "id": "f5_coop_dropin_campagna",
    "category": "videogiochi",
    "aliases": [
      "entra esci coop campagna salvata",
      "drop in coop personaggio ospite",
      "amico entra a meta missione gioco"
    ],
    "lines": [
      "Prima decidi chi possiede il salvataggio. «Chi era online il giovedì» può diventare una saga più lunga del gioco.",
      "Quando entra qualcuno, chiarisci cosa ha perso e cosa può ancora decidere. La sorpresa dovrebbe essere un mostro, non il menù.",
      "Se l'ospite se ne va, non trasferire automaticamente tutto l'inventario sul pavimento. Non è un trasloco punitivo.",
      "Riprendi da un punto in cui il nuovo arrivato può capire dove siete, prima di mettergli in mano la responsabilità del finale.",
      "In cooperativa il conto dei personaggi non coincide sempre con quello delle persone. Un compagno può aver già salutato e lasciarti il mago.",
      "Se sai che una connessione è ballerina, prova entrata e uscita prima di aprire il baule raro. Altrimenti anche il bottino ha un problema di affido."
    ]
  },
  {
    "id": "f5_gioco_mappa_simboli",
    "category": "videogiochi",
    "aliases": [
      "mappa gioco icone incomprensibili",
      "legenda simboli mappa videogioco",
      "troppi segnali minimappa"
    ],
    "lines": [
      "Una leggenda spiega il segno. Una mappa che rimanda alla tua intuizione ha cambiato genere ed è un quiz.",
      "Non basta che due colori siano diversi: se l'icona conta nei combattimenti, aggiungi anche una forma distinguibile.",
      "Distingui cosa conosci, cosa hai esplorato e quale posto stai cercando. Tre cose vere, non una sola puntina gloriosa.",
      "Le icone rare dovrebbero sparire quando non sono rilevanti. Non devono pagare un affitto sull'intera cartografia.",
      "Se l'indicatore della missione sembra la posizione del compagno, prima o poi la squadra segue la storia sbagliata.",
      "Chiama una cosa con lo stesso nome sulla mappa e nel diario. Il giocatore ha già un cattivo da affrontare."
    ]
  },
  {
    "id": "f5_gioco_save_cloud_conflitto",
    "category": "videogiochi",
    "aliases": [
      "salvataggio cloud gioco piu recente",
      "conflitto salva partita cloud locale",
      "come scegliere salvataggio cloud gioco"
    ],
    "lines": [
      "Se puoi, conserva entrambe le copie prima di decidere. Il cloud è comodo; non ha mai finito quel boss al posto tuo.",
      "Guarda il progresso, non soltanto l'ora di modifica: anche una nuova apertura può cambiare un orario.",
      "Prima apri il salvataggio che pensi sia giusto, senza sovrascrivere l'altro. La fiducia ha un pulsante di ritorno.",
      "Su due dispositivi puoi avere orologi diversi. Il più giovane sul calendario non è necessariamente quello più avanti nella trama.",
      "Un file piccolo non è per forza vuoto. Potrebbe aver compresso la tua fatica in modo offensivamente efficiente.",
      "Quando risolvi il conflitto chiudi l'altra sessione. Due computer che continuano a salvare sono una lite con un arbitro assente."
    ]
  },
  {
    "id": "f5_python_float_nan_assert",
    "category": "programmazione",
    "aliases": [
      "nan python non uguale a se stesso",
      "controllare nan senza confronto",
      "test nan python"
    ],
    "lines": [
      "NaN non è uguale nemmeno a sé stesso. Conosco persone che ci sono arrivate soltanto dopo terapia.",
      "Usa isnan per controllarlo. Due punti interrogativi non diventano una risposta quando li confronti.",
      "Prima decidi se un dato non calcolabile va segnalato o scartato. Convertirlo in zero è fare finta che l'esame sia andato bene.",
      "Nei test verifica separatamente infiniti, numeri ordinari e NaN. Non sono tre modi di dire che hai perso la pazienza.",
      "Se la media finisce in NaN, risali all'ingresso del dato. Il risultato ha acceso una spia, non appiccato l'incendio.",
      "In un elenco misto controlla anche i valori mancanti. Non ogni vuoto è un numero filosoficamente indisponibile."
    ]
  },
  {
    "id": "f5_node_stream_backpressure",
    "category": "programmazione",
    "aliases": [
      "node stream backpressure",
      "stream node memoria cresce",
      "node write false drain"
    ],
    "lines": [
      "Se write restituisce false, aspetta drain. Non significa «scrivi più forte».",
      "L'acqua in ingresso non deve correre più del tubo in uscita. Anche la RAM può farti trovare un biglietto sotto la porta.",
      "Con una pipeline usa il segnale di fine o errore di tutta la catena. Il primo rubinetto asciutto non racconta il seminterrato.",
      "Riproduci con una destinazione lenta. Il disco velocissimo a casa tua è un parente che copre le tue colpe.",
      "Se il file finisce ma hai accumulato tutta la copia in memoria, non chiamarlo streaming. Aveva solo fretta di farsi notare.",
      "Misura la coda, non solo il tempo totale. Un amministratore mediocre può chiudere una consegna puntuale col carrello a fuoco."
    ]
  },
  {
    "id": "f5_ruby_hash_simboli",
    "category": "programmazione",
    "aliases": [
      "chiave stringa simbolo ruby hash",
      "ruby hash json chiavi string o symbol",
      "hash ruby non trova chiave symbol"
    ],
    "lines": [
      "«nome» e :nome possono essere chiavi diverse. Ruby non ha accettato il regime dei soprannomi.",
      "Normalizza al confine, non a ogni accesso. Tornare allo sportello per ogni campo non è architettura.",
      "Verifica la struttura realmente prodotta dal parser. Il tuo hash sognato non conta come documento ricevuto.",
      "Se stringhe e simboli arrivano dalla stessa fonte, decidi come gestire collisioni. Due chiavi che aprono lo stesso cassetto fanno litigare gli inventari.",
      "Controlla anche gli oggetti annidati se il formato li ammette. I nomi falsi adorano i sottoscala.",
      "Preferisco un test che dica «questa chiave manca» a venti minuti in cui qualcuno giura che il testo è uguale."
    ]
  },
  {
    "id": "f5_sql_offset_paginazione",
    "category": "programmazione",
    "aliases": [
      "sql pagina doppioni offset",
      "righe saltate paginazione offset",
      "keyset pagination righe inserite"
    ],
    "lines": [
      "Quando arrivano nuove righe tra due pagine l'offset si sposta. Non hai perso il conto: il pavimento si muoveva.",
      "Per un elenco in movimento prova un cursore sulle colonne con cui ordini. La pagina ricorda l'ultimo oggetto, non quanti ne vedeva ieri.",
      "Aggiungi un discriminante stabile se più righe hanno la stessa data. Il minuto non si assume la responsabilità di nessuno.",
      "Decidi se vuoi una vista aggiornata o una fotografia. Pretendere entrambe nello stesso scatto è una mia specialità, non del database.",
      "La paginazione numerica è comoda quando l'utente vuole saltare dritto a pagina sette. Ogni scelta ha clienti che protestano.",
      "Testa cancellazioni nel mezzo, non soltanto inserimenti all'inizio. Qualcuno uscirà dalla fila quando non stai guardando."
    ]
  },
  {
    "id": "f5_python_timezone_ora_legale",
    "category": "programmazione",
    "aliases": [
      "python timezone ora legale datetime",
      "errore datetime ora duplicata cambio ora",
      "calendario python ora inesistente"
    ],
    "lines": [
      "La notte del cambio d'ora una stessa ora locale può capitare due volte. Il meeting no, se gli dai un'identità.",
      "Conserva l'istante per calcolare distanze; conserva anche il fuso se devi mantenere un appuntamento alle nove.",
      "Più un giorno civile e più ventiquattro ore non sono sempre lo stesso percorso. Il sole ha ignorato il tuo sprint.",
      "Testa marzo e ottobre per il fuso che usi, oppure le date effettive locali. Il calendario non si ritiene responsabile delle tue vacanze.",
      "Se hai ricevuto solo una data, non farla passare per un istante preciso. Un compleanno non fissa automaticamente un minuto di lavoro.",
      "I casi ambigui vanno risolti o chiesti, non scelti a sorpresa il giorno della fattura."
    ]
  },
  {
    "id": "f5_frontend_shared_form_submit",
    "category": "programmazione",
    "aliases": [
      "form doppio invio richiesta",
      "doppio clic form duplica ordine",
      "submit ripetuto richiesta web"
    ],
    "lines": [
      "Blocca il tasto durante l'invio, ma fai rispettare la stessa operazione anche quando la richiesta viene ritentata. Il bottone non sorveglia la rete.",
      "Un doppio clic non è una dichiarazione d'amore per due copie dello stesso ordine.",
      "Mostra che stai lavorando. Il silenzio della pagina addestra le persone a martellare il pulsante.",
      "Dopo un errore ripristina la possibilità di provare. Disabilitare per sempre è un modo elegante di smettere di rispondere.",
      "Una risposta persa non dice se il lavoro fu eseguito. Prima di rifarlo controlla con l'identità della richiesta.",
      "Prova un tocco doppio, un timeout e il tasto Invio. Non arriveranno tutti pettinati e in ordine."
    ]
  },
  {
    "id": "f5_css_hyphen_italiano",
    "category": "programmazione",
    "aliases": [
      "css sillabazione italiano",
      "hyphens auto non va italiano",
      "testo italiano spezzato male css"
    ],
    "lines": [
      "La sillabazione automatica ha bisogno di sapere che lingua stai usando. «Fai tu» non è una dichiarazione linguistica.",
      "Imposta lang correttamente e verifica sui browser che ti interessano: un dizionario non è sempre presente.",
      "Un URL infinito non è un romanzo. Per lui puoi permettere la rottura senza pretendere una sillaba.",
      "Prova un titolo molto lungo e poi un nome proprio. La macchina sa dividere molte cose, non tutte quelle che ami.",
      "Se usi a capo ovunque, controlla il risultato con un lettore umano: può sembrare un telegramma scritto da un picchio.",
      "Un po' di aria intorno al testo risolve alcuni casi senza inventare la prosa a fisarmonica."
    ]
  },
  {
    "id": "f5_frontend_aria_live_chat",
    "category": "programmazione",
    "aliases": [
      "aria live ripete tutti i messaggi",
      "screen reader chat legge storia",
      "annuncio aria log nuovi messaggi"
    ],
    "lines": [
      "Annuncia il nuovo messaggio, non tutta la conversazione. Le persone hanno una memoria e un autobus da prendere.",
      "Una sezione aria-live aggiornata da cima a fondo può trasformare un saluto in un audiolibro.",
      "Le animazioni di scrittura ed errori hanno priorità diverse. Se gridi per un cursore poi nessuno ascolta quando cade il server.",
      "Testa con lo strumento vocale reale se puoi: la presenza di un attributo è appena l'inizio della conoscenza.",
      "Se carichi messaggi vecchi, non farli presentare come appena arrivati. Neanche io irrompo dicendo una battuta di martedì.",
      "Tieni il focus dove stava durante un arrivo normale. Il messaggio può farsi sentire senza rubarti la sedia."
    ]
  },
  {
    "id": "f5_api_http_204_json",
    "category": "programmazione",
    "aliases": [
      "fetch json errore 204",
      "risposta 204 parse json",
      "unexpected end json 204"
    ],
    "lines": [
      "Il 204 significa che non c'è un corpo da leggere. Non fare l'autopsia alla risposta.",
      "Distingui lo stato riuscito dai dati presenti. A volte «fatto» è tutto quello che avevamo concordato.",
      "Non curare l'eccezione restituiendo un oggetto inventato a ogni errore: domani quel fantasma terrà in piedi la dashboard.",
      "Prova anche una risposta d'errore senza corpo. Il server può essere muto in più di un modo.",
      "Se il client aspetta sempre JSON, definisci un contratto coerente. Non lasciare che se lo immagini leggendo una promessa.",
      "Io consegno risposte vuote con grande professionalità. Il parser fa bene a non fingersi soddisfatto."
    ]
  },
  {
    "id": "f5_ts_never_esaustivo",
    "category": "programmazione",
    "aliases": [
      "typescript switch exhaustiveness never",
      "typescript casi mancanti union",
      "never controllo ramo mancante"
    ],
    "lines": [
      "Un controllo esaustivo ti obbliga a presentare i nuovi stati. Finalmente qualcuno fa gli onori di casa al bug.",
      "Non mettere un default che tace se vuoi sapere quando arriva una variante nuova.",
      "Se TypeScript vede un valore nel ramo impossibile, prima guarda il tipo in ingresso. L'impossibilità è revocabile per difetto di definizione.",
      "Associa ogni esito a un comportamento visibile. «Non succede niente» può essere legittimo solo se l'hai deciso col capo lucido.",
      "Il controllo compile-time non dà i documenti ai dati esterni. Continua a verificare cosa entra dalla porta.",
      "Una nuova variante che rompe sette test è una notizia faticosa e utile. La variante ignorata li lascia verdi per cattiveria."
    ]
  },
  {
    "id": "f5_rust_str_bytes_unicode",
    "category": "programmazione",
    "aliases": [
      "rust str indice carattere utf8",
      "rust string slice char boundary",
      "rust lunghezza stringa byte"
    ],
    "lines": [
      "Una stringa UTF-8 è anche una sequenza di byte, ma «un byte uguale un carattere» è un patto che gli accenti non hanno firmato.",
      "Fare slicing in mezzo a una sequenza UTF-8 non taglia una lettera: taglia l'alfabeto sotto i piedi.",
      "Conta i caratteri scalari se è ciò che serve davvero. Gli utenti, poi, possono riconoscere unità visive ancora diverse.",
      "Per abbreviare un nome prova anche emoji e accenti combinati. Il mio nome si spezzetta già abbastanza da solo.",
      "Se lavori su offset di parser, ricordati in quali unità sono espressi. Mischiare miglia e chilometri ha già avuto la sua epoca.",
      "Non insegnare alla barra del progresso a invocare .len come misura del testo visibile. La barra si crede già indispensabile."
    ]
  },
  {
    "id": "f5_retroilluminazione_tastiera_sospendi",
    "category": "tecnologia",
    "aliases": [
      "tastiera resta accesa dopo sospensione",
      "retroilluminazione tastiera usb con pc spento",
      "porta usb alimentata a computer spento"
    ],
    "lines": [
      "Alcune porte restano alimentate anche a computer sospeso o spento. La tastiera non ha necessariamente preso il potere.",
      "Controlla le opzioni di alimentazione USB del modello: può essere previsto per ricaricare il telefono.",
      "Prova un'altra porta prima di cambiare tutte le impostazioni del firmware. Il computer manda energia dove ne ha diritto, ma non ovunque.",
      "Se lo scopo è oscurare una stanza, partire dall'illuminazione della tastiera è più economico che smontare il buio.",
      "Distingui spegnimento, sospensione e ibernazione. Non sono sinonimi soltanto perché a te viene sonno in tutti e tre.",
      "Staccare il cavo per una prova è una misura diagnostica, non una confessione di sconfitta."
    ]
  },
  {
    "id": "f5_hub_usb_disconnessione",
    "category": "tecnologia",
    "aliases": [
      "hub usb disconnette disco",
      "disco usb scompare sotto carico hub",
      "hub usb alimentato disco instabile"
    ],
    "lines": [
      "Prova il disco diretto al computer. Se vive benissimo senza intermediari, il problema ha perso un sospetto.",
      "Un hub può essere insufficiente per alcuni dispositivi alimentati via USB. Non dividere la cena di uno tra cinque ospiti.",
      "Non fare prove sul solo archivio importante. Prima assicurati una copia e usa dati sacrificabili.",
      "Se cade soltanto durante scritture pesanti, registra quando e con quale combinazione di cavo e periferiche.",
      "Controlla anche il cavo: un connettore che si muove non diventa affidabile perché il disco fa la voce grossa.",
      "La porta che funziona con il mouse non ha ancora dimostrato di reggere un disco. Il topo pesa poco."
    ]
  },
  {
    "id": "f5_wifi_ospiti_diffusione",
    "category": "tecnologia",
    "aliases": [
      "wifi ospiti non trova chromecast",
      "rete ospiti stampante non visibile",
      "client wifi ospiti isolati"
    ],
    "lines": [
      "La rete ospiti può impedire ai dispositivi di vedersi. L'ospitalità consiste nel lasciarli navigare, non nel dare le chiavi del salotto.",
      "Se devi usare un tuo dispositivo, controlla rete e isolamento prima di rifare l'abbinamento da zero.",
      "Non disattivare l'isolamento alla cieca per tutta la rete. Comodità e privacy non sono la stessa coperta.",
      "Un dispositivo raggiungibile per indirizzo può comunque non apparire nella lista automatica. Trovare e raggiungere sono due mestieri.",
      "Prendi una tua rete fidata e prova entrambi i dispositivi lì. Almeno sai con quali porte stai litigando.",
      "Una seconda password non è un secondo Internet. È soprattutto una diversa regola su chi può bussare a chi."
    ]
  },
  {
    "id": "f5_ssd_cache_scrittura",
    "category": "tecnologia",
    "aliases": [
      "ssd rallenta copia file grande",
      "ssd velocita dopo cache",
      "ssd scrittura scende dopo molti gb"
    ],
    "lines": [
      "La velocità iniziale può venire da una cache. Quando quella si riempie, il disco smette di correre nei primi cento metri.",
      "Controlla anche temperatura, spazio libero e sorgente. Non ogni crollo di velocità è la stessa curva.",
      "Una copia da cinque secondi misura la partenza; per un archivio pesante ti serve sapere come va al chilometro trenta.",
      "Prova con un file sacrificabile e una destinazione nota. Non scoprire la velocità mentre sposti l'unica copia delle foto.",
      "Le due letture del benchmark possono essere sincere insieme. È il titolo «sempre velocissimo» che ha esagerato.",
      "Il numero sullo scatolo ha un carattere ottimista. L'archivio dei video di famiglia tende a rispettare meno le pubblicità."
    ]
  },
  {
    "id": "f5_fotocamera_hdr_movimento",
    "category": "tecnologia",
    "aliases": [
      "foto hdr soggetto mosso",
      "hdr fantasma persone in movimento",
      "telefono hdr duplicazione movimento"
    ],
    "lines": [
      "Un HDR che combina più istanti può lasciare un fantasma se qualcuno li attraversa. Il bambino non ha acquisito tre braccia.",
      "Prova una modalità meno elaborata o più luce. Con un soggetto rapido l'istante vale più della perfezione del cielo.",
      "Una foto può avere tutto visibile e niente credibile. La dinamica non prescrive l'anatomia.",
      "Se il problema si vede sul soggetto ma non sullo sfondo, guarda prima come si spostava lui.",
      "Per un confronto fai una foto fissa e una a qualcosa che si muove; non far fare il volontario soltanto al paesaggio.",
      "Se la scena è tranquilla, la fusione può aiutare. Per uno scatto al salto basta un solo atleta, se possibile."
    ]
  },
  {
    "id": "f5_televisore_filmmaker_soap",
    "category": "tecnologia",
    "aliases": [
      "tv effetto soap opera",
      "movimento tv troppo fluido film",
      "interpolazione movimento tv cinema"
    ],
    "lines": [
      "Riduci l'interpolazione del movimento. Il film non è diventato improvvisamente una telenovela: qualcuno gli ha aumentato i passi.",
      "Prova lo stesso minuto con l'opzione attiva e spenta. Interroga la scena, non il ricordo di com'era in sala.",
      "I profili cambiano nome a seconda del marchio. Cerca il controllo del moto, non la promessa di una vita più nitida.",
      "Separali dai filtri antirumore: uno tratta il movimento, l'altro ha altre manie.",
      "Per lo sport potresti preferire un compromesso diverso. La palla e il primo piano di una faccia lavorano su contratti separati.",
      "Se il movimento ti piace così, non è un reato contro il cinema. Al massimo la TV ti ha fatto firmare a matita."
    ]
  },
  {
    "id": "f5_batteria_powerbank_mah",
    "category": "tecnologia",
    "aliases": [
      "power bank mah capacita reale telefono",
      "capacita powerbank wattora mah",
      "powerbank meno ricariche dichiarate"
    ],
    "lines": [
      "I mAh hanno bisogno della tensione per confrontare capacità energetiche. Una valigia grande può contenere molte piume.",
      "Guarda i wattora e considera le perdite. La ricarica non è una staffetta in cui il testimone pesa sempre uguale.",
      "Il telefono acceso usa energia mentre lo carichi. Il film in riproduzione non si alimenta della tua buona volontà.",
      "Non misurare soltanto la percentuale visualizzata per cinque minuti. L'indicatore della batteria ha il tatto di un barometro.",
      "Una batteria vecchia può peggiorare il risultato anche con un power bank onesto. Adesso ci sono due indiziati, buon divertimento.",
      "Il dato sulla confezione non equivale al numero di cariche complete in ogni scenario. Se lo promettono, chiedi loro di rimanere a fare la prova."
    ]
  },
  {
    "id": "f5_tablet_penna_palm_rejection",
    "category": "tecnologia",
    "aliases": [
      "tablet penna tocca col palmo",
      "penna tablet palm rejection",
      "linee involontarie mano sul tablet"
    ],
    "lines": [
      "Controlla se app e dispositivo supportano il rifiuto del palmo per quella penna. Il vetro non diventa educato per decreto.",
      "Una penna capacitiva semplice può sembrare un dito al tablet. Il palmo si presenta quindi come una festa a sorpresa.",
      "Prova una modalità solo penna se disponibile: così puoi usare la mano per appoggiarti, che è un'idea antica.",
      "Verifica prima in un'altra app da disegno. Un bug locale non deve essere assolto come problema di vetro.",
      "Piccoli tocchi e linee lunghe hanno cause diverse. Se vuoi un campione utile, appoggia e solleva il palmo mentre tracci la stessa figura.",
      "Non scrivere sospeso per sei pagine come se stessi disinnescando una bomba. Se il supporto esiste, configuralo."
    ]
  },
  {
    "id": "f5_gioco_camera_motion_sickness",
    "category": "videogiochi",
    "aliases": [
      "opzioni gioco nausea movimento",
      "videogioco telecamera mi fa stare male",
      "ridurre motion sickness gioco"
    ],
    "lines": [
      "Se stai male, smetti e riprendi solo quando ti senti bene. Il boss aspetterà; è già lì da tre patch.",
      "Prova a disattivare oscillazione e sfocatura della camera. Il personaggio può avere fame senza farti ondeggiare la stanza.",
      "Un campo visivo confortevole non è necessariamente quello del tutorial. Cerca quello che funziona per il tuo schermo e la tua distanza.",
      "Una croce centrale o una camera meno reattiva aiutano alcune persone, non tutte. Rispetta il tuo stomaco anche se non ha letto le recensioni.",
      "Prova sessioni brevi dopo una modifica, non una maratona obbligatoria. La misura del successo non è quante volte hai stretto i denti.",
      "Un'opzione con «camera» nel nome può non essere quella giusta: cambia qualcosa, guarda l'effetto, poi decidi. Non interrogare tutti gli slider insieme."
    ]
  },
  {
    "id": "f5_gioco_bot_compagno_lega",
    "category": "videogiochi",
    "aliases": [
      "compagno bot blocca passaggio",
      "bot alleato ostruisce porta",
      "gioco npc alleato in mezzo"
    ],
    "lines": [
      "Una porta stretta è il test più economico per l'intelligenza artificiale alleata. Per ora si è comportata da fermaporta.",
      "Dagli la possibilità di cedere il passo o di ricalcolare. Non dovrebbe servire un trattato di amicizia per passare in bagno.",
      "Se il bot deve seguire, non basta puntare sempre alla tua posizione esatta. La stessa mattonella ha una capacità sociale precisa.",
      "Prima prova anche due alleati da lati diversi. È lì che la loro cavalleria può prendere una piega circolare.",
      "Un alleato che si blocca dovrebbe avere un recupero visibile e coerente. Teletrasportarlo dall'altra parte a caso fa nascere una religione.",
      "Accertati che il recupero non possa scavalcare porte davvero chiuse. Ti serve un compagno, non un passe-partout."
    ]
  },
  {
    "id": "f5_gioco_foto_modalita_sola",
    "category": "videogiochi",
    "aliases": [
      "photo mode pausa solo locale",
      "modalita foto non ferma multiplayer",
      "modalita foto online non mette in pausa"
    ],
    "lines": [
      "In multiplayer la tua macchina fotografica non ha autorità sul tempo degli altri.",
      "Se scegli una modalità foto in un'area attiva, verifica che cosa si ferma davvero. Non vorrei fotografarti mentre perdi il personaggio.",
      "Chiedi se la pausa è del mondo o soltanto dell'interfaccia. A volte stai semplicemente morendo sotto un bel filtro.",
      "Una posa offline può essere riproducibile; online gli amici avranno altre idee per la composizione.",
      "Se il gioco non mette in pausa, avvisa subito con una frase. Nessuno dovrebbe dover sviluppare la foto per vedere il problema.",
      "Un filtro seppia trasforma il combattimento in storia, ma la storia continua a scalarti salute."
    ]
  },
  {
    "id": "f5_gioco_fog_minimap_info",
    "category": "videogiochi",
    "aliases": [
      "nebbia guerra minimappa mostra nemici",
      "minimappa segreti nebbia guerra",
      "minimappa rivela zona non esplorata"
    ],
    "lines": [
      "Prima decidi se la mappa mostra osservazioni attuali o ricordi. Un ricordo non va dipinto con l'inchiostro delle notizie fresche.",
      "La vista piccola e quella grande devono rispettare gli stessi limiti. Un segreto con l'icona piccola è comunque un segreto.",
      "Se l'ultimo avvistamento è valido, dichiaralo vecchio: il nemico non resta dove lo hai visto per senso civico.",
      "Prova anche un giocatore appena entrato. Un archivio sincronizzato non dovrebbe distribure pettegolezzi che non spettano a tutti.",
      "Mostra il percorso noto senza inventare i collegamenti dietro una porta chiusa. Anche l'architetto ha diritto a un colpo di scena.",
      "La mappa non deve dimostrare quanto sa il motore. Deve dimostrare che il motore sa tenere la bocca chiusa."
    ]
  },
  {
    "id": "f5_gioco_doppiaggio_gap",
    "category": "videogiochi",
    "aliases": [
      "gioco voci e sottotitoli non corrispondono",
      "dialoghi gioco sottotitoli testo diverso",
      "doppiaggio gioco parole differenti"
    ],
    "lines": [
      "Il testo può essere tradotto dal copione e l'audio da un adattamento diverso. Non sempre è il microfono ad aver tradito.",
      "Per capire se è un vero errore, guarda se cambia il senso o soltanto il ritmo. Le due cose non meritano lo stesso funerale.",
      "Controlla che la scelta importante sia la stessa in voce e testo. Se il sottotitolo dice «destra» e tutti partono a sinistra, abbiamo una trama nuova.",
      "La sincronizzazione deve seguire anche una battuta interrotta. Il personaggio non può essere morto e continuare per tre righe.",
      "Preferisco un sottotitolo breve che arriva in tempo a uno molto fedele recapitato dal messo del turno dopo.",
      "Se puoi, fai provare la scena a chi usa i sottotitoli normalmente. Non ti darà gli stessi appunti di chi ha già memorizzato tutto."
    ]
  },
  {
    "id": "f5_gioco_frame_pacing",
    "category": "videogiochi",
    "aliases": [
      "fps alti ma gioco scatta",
      "frame pacing irregolare scatti",
      "fotogrammi tempi alternati gioco"
    ],
    "lines": [
      "Sessanta fotogrammi ogni secondo non dice quando arrivano. Anche sessanta invitati tutti negli ultimi cinque minuti rispettano il totale.",
      "Guarda il grafico dei tempi per fotogramma, non solo la media. Il malessere è spesso tra una riga perfetta e una molto stanca.",
      "Prova un limite stabile a confronto con lo sblocco. Un numero più piccolo e regolare può sembrare più fluido di una vetta piena di buchi.",
      "Se gli scatti coincidono con passaggi in zone nuove, considera caricamenti e compilazioni, non soltanto la GPU.",
      "Isola i picchi osservando la stessa scena. Un giro del villaggio e un assedio di draghi non sono due repliche.",
      "Non fare un'affermazione universale dal menù iniziale. Il menù è competente perché evita i combattimenti."
    ]
  }
]);
})(globalThis);
