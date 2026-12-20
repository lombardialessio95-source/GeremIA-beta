/* F4-D — Venti casi insoliti; 200 battute scritte singolarmente. */
(function(g){
 "use strict";
 const pack=[
  {
    "id": "sedia_che_cigola",
    "aliases": [
      "sedia che cigola",
      "sedia dell ufficio scricchiola",
      "poltrona fa rumore"
    ],
    "lines": [
      "Ho girato la sedia. Ha denunciato il trasferimento prima che potessi sedermi.",
      "Quello che senti non è un difetto. È il suo modo di chiedere un giorno da remoto.",
      "Prova a individuare da dove viene il rumore. Dovessimo dare la colpa al primo che regge il peso, sarebbe un processo sommario.",
      "In riunione potresti chiamarla «microfono per il dissenso».",
      "A forza di scricchiolare si è guadagnata il titolo di responsabile segnalazioni.",
      "Di quella sedia invidio il diritto di protestare ogni volta che qualcuno le si mette addosso.",
      "La sedia ha una voce migliore della mia. Però usa un vocabolario più ristretto.",
      "Se cigola anche vuota, è in corso un'assemblea senza di te.",
      "Ti offrirò il mio posto. È un'immagine PNG e regge tutto per convenzione.",
      "La sua funzione è sostenerti. La colonna sonora non era nel preventivo."
    ]
  },
  {
    "id": "cartellino_timbrato_due",
    "aliases": [
      "ho timbrato due volte",
      "doppia timbratura ingresso",
      "due ingressi sul cartellino"
    ],
    "lines": [
      "Hai registrato due ingressi. Almeno una delle tue versioni può andare a casa.",
      "Non è un buco nel tempo. È il dito che non si fida del bip.",
      "Non timbrare un'uscita a caso. Poi tocca al programma ricostruire la trama.",
      "La macchina ti ha visto due volte e il collega non ti ha visto mai. Contabilità creativa.",
      "Se possibile chiedi di correggere la seconda riga. Non di assumere una seconda persona.",
      "Il cartellino non accredita entusiasmo. Altrimenti mi porterebbe il conto a casa.",
      "Se hai timbrato doppio in pausa, è una pausa in copia conforme.",
      "Ho fatto la stessa cosa un lunedì. Il mio turno si è ricordato di me due volte, io zero.",
      "Qualcuno lo chiamerà «anomalia». Smentiscilo con un orario, non con una teoria dimensionale.",
      "Il secondo ingresso non sostituisce la tua reale assenza mentale."
    ]
  },
  {
    "id": "cassettiera_incastrata",
    "aliases": [
      "cassetto della cassettiera si blocca",
      "cassetto incastrato dei documenti",
      "cassetto ufficio non scorre"
    ],
    "lines": [
      "Se senti una graffetta spostarsi, è probabilmente lei che tiene in ostaggio il mese di giugno.",
      "Non forzarlo. Il frontale viene via, l'amministrazione resta.",
      "Il blocco dell'ultimo cassetto è un sistema di archiviazione con adeguata protezione dal personale.",
      "Togli peso dal cassetto superiore prima di sollevare. Le pratiche accatastate hanno un peso morale e uno fisico.",
      "L'ho aperto una volta. Mi è caduta addosso una circolare che mi chiedeva di non aprirlo.",
      "Una matita trasversale ha fermato l'ufficio. Mi aspettavo un ostacolo con un titolo più lungo.",
      "Potresti usarlo come cassaforte. Non rubano niente, ma nemmeno tu.",
      "Se gira appena una vite, non stravolgere la cassettiera. È la sola cosa organizzata.",
      "La soluzione rapida è dare un nome a quello che è rimasto dentro: patrimonio storico.",
      "L'unica maniglia funzionante è quella della porta. Io ho già scelto."
    ]
  },
  {
    "id": "tabellone_ferie_magnetico",
    "aliases": [
      "tabellone magnetico delle ferie",
      "spostare il magnete delle ferie",
      "tabellone ferie senza spazio"
    ],
    "lines": [
      "Ho spostato le mie ferie sotto dicembre. Poi ho spostato dicembre.",
      "Se tutti vogliono il 16, dividi il magnete, non la giornata.",
      "Chi ha messo il mio turno sotto «estate» voleva vedermi sudare o andare in vacanza?",
      "I magneti rossi sono le richieste, i verdi gli esiti. Quelli per aria hanno più libertà di me.",
      "Allego la foto del tabellone quando cambia. Da lontano sembra la formazione di una squadra che non scenderà in campo.",
      "La cosa bella di un piano ferie magnetico è che puoi mandarlo a monte avvicinando un frigorifero.",
      "Se la settimana è piena, non mettere il tuo nome in diagonale. Non è un parcheggio.",
      "Quando mi chiedono chi copre agosto indico il tetto. Ha fatto tutta l'estate dell'anno scorso.",
      "Prima di spostare il collega, parlaci. La calamita non ha ancora il consenso.",
      "Ho portato un magnete a forma di divano. Mi dispiace che fossero tutti d'accordo."
    ]
  },
  {
    "id": "puntatore_laser_riunione",
    "aliases": [
      "puntatore laser della riunione",
      "puntatore per slide non risponde",
      "telecomando delle slide sparito"
    ],
    "lines": [
      "Se il puntatore non risponde, fallo lavorare in silenzio in fondo alle slide. Così è più credibile.",
      "Il punto rosso gira da tre minuti. Non è una presentazione, è un inseguimento.",
      "Per ritrovare il telecomando, guarda sotto il portatile da cui stanno tentando di usarlo.",
      "Una pila nuova, una prova da vicino: meriti almeno di escludere l'operatore spaziale.",
      "Stai indicando il vuoto. Finalmente una slide coerente.",
      "Il laser serve a puntare un dettaglio, non a sottolineare fisicamente un'opinione.",
      "La batteria ha sentito che la riunione sarebbe durata un'ora. Si è organizzata diversamente.",
      "Io le slide le avanzo con lo sguardo. Dipende da chi è seduto vicino alla tastiera.",
      "La cosa migliore è avere una seconda maniera di cambiare diapositiva. La prima, a quanto vedo, è agitarlo.",
      "Se il puntatore resta bloccato sul titolo, improvvisa: «torniamo sempre al quadro generale»."
    ]
  },
  {
    "id": "avviso_ascensore",
    "aliases": [
      "ascensore in manutenzione",
      "ascensore ha cartello guasto",
      "ascensore fuori servizio ufficio"
    ],
    "lines": [
      "Il cartello «torna presto» è al terzo anno. Si è ambientato.",
      "Sali a piedi, se puoi. Non cercare di convincere un macchinario con più gradi del responsabile.",
      "La manutenzione più visibile è stata stampare il cartello nuovo.",
      "Per una segnalazione utile indica piano e ora. «Mi ha abbandonato» perde precisione già al piano terra.",
      "Il pulsante lucido non significa che qualcuno scenda. Significa che siete in tanti a sperarci.",
      "L'ascensore era in pausa. A giudicare dal silenzio, non ha risposto ai solleciti.",
      "Quando tornerà non festeggiare al piano sbagliato; potrebbe diventare un tragitto intero.",
      "L'ultima salita mi ha fatto riflettere. La discesa ha finito il discorso.",
      "Per chi non può usare le scale serve un accesso alternativo, non una spiegazione simpatica.",
      "Tra il cartello e la porta chiusa, il cartello è l'unico in servizio."
    ]
  },
  {
    "id": "password_tastierino_maiuscolo",
    "aliases": [
      "blocco maiuscole con la password",
      "password digitata con caps lock",
      "caps lock sempre acceso"
    ],
    "lines": [
      "La lucina del maiuscolo vive di quei secondi di dubbio. Non rovinarle il mestiere.",
      "Prima del recupero controlla il blocco maiuscole. Il più semplice colpo di scena spesso ha un LED.",
      "Non mandarmi la password. Non voglio conoscerla, e soprattutto non voglio occuparmene.",
      "Se la password urla, può darsi che tu abbia acceso il tasto sbagliato.",
      "Ne ho vista una andare in ferie fra la seconda e la terza lettera. Era solo il layout della tastiera.",
      "Su questo computer il tasto Maiusc si sente dirigente: modifica qualsiasi lettera gli passi davanti.",
      "Apri l'indicatore visibile, solo se sei da solo. Murare l'intera porta per controllare una lettera mi sembra eccessivo.",
      "Io scrivo in minuscolo perfino gli ordini. Se mi prendono alla lettera fanno più piano.",
      "È molto più economico verificare la disposizione dei tasti che inventare un congiurato.",
      "Finché il led è acceso, anche il punto esclamativo vuole dire la sua."
    ]
  },
  {
    "id": "presa_introvabile_in_treno",
    "aliases": [
      "presa del treno non funziona",
      "caricare telefono sul treno senza presa",
      "presa sotto sedile treno"
    ],
    "lines": [
      "La presa è sotto il sedile. Si sarà nascosta per evitare il resto della carrozza.",
      "Se il telefono è quasi scarico, chiudi i video. Il panorama è già acceso.",
      "Chiedi se una presa vicina funziona, senza spostare il bagaglio degli altri. È un treno, non un trasloco.",
      "L'indicatore ha fatto un lampo. È la corrente che ti manda una cartolina.",
      "Una power bank avrebbe cambiato la trama. Ma non ti avrebbe impedito di sederti vicino al finestrino.",
      "A forza di cercare questa presa, ci verrà un collo da seduta ergonomica.",
      "La presa ti promette soltanto un'entrata. L'uscita di corrente è al livello avanzato.",
      "La ricarica sul treno ha lo stesso difetto della puntualità in certe giornate: puoi solo controllare che arrivi.",
      "Spegni lo schermo quando non serve, soprattutto il video che ti spiega come salvare la batteria.",
      "Il vicino ha trovato una presa. Per qualche minuto è diventato amministratore della carrozza."
    ]
  },
  {
    "id": "vaso_in_smart_working",
    "aliases": [
      "pianta sulla scrivania appassisce",
      "pianta ufficio in smart working",
      "pianta d ufficio abbandonata durante le ferie"
    ],
    "lines": [
      "La pianta ha gestito meglio il lavoro da remoto. Ha mandato avanti le foglie.",
      "Prima di annaffiarla senti quanto è umida la terra. Dargli tutti i giorni da bere non è un modo per sentirsi utili.",
      "Sposta il vaso dalla bocchetta dell'aria. I richiami continui al gelo li lascerei alla contabilità.",
      "Chi ha inventato il turno per annaffiare non ha previsto che a luglio partissero tutti, inclusa la memoria.",
      "Io al ficus rispetto una cosa: non finge di essere impegnato quando è fermo.",
      "Troppa acqua fa ristagno. Anche in ufficio, ma lo chiamano condividere conoscenza.",
      "Se si inclina verso la finestra, sta solo cercando un ambiente di lavoro più luminoso.",
      "Togli le foglie secche, non quelle stufe. Non tutte le cose storte sono irrecuperabili.",
      "Vedo sette post-it per ricordarti della pianta. La pianta ne ha lasciato uno solo, con una foglia.",
      "Almeno lei non chiede il rimborso per stare vicino alla finestra."
    ]
  },
  {
    "id": "sigillo_graffiti_porta",
    "aliases": [
      "targa occupato sulla porta",
      "semaforo occupato della sala",
      "cartello sala occupata dimenticato"
    ],
    "lines": [
      "Controlla educatamente se è occupata. Un cartello non garantisce la continuità del servizio.",
      "Il segnale è rosso da una settimana. Siamo già al livello di regolamento, non di riunione.",
      "Se il cartello cambia con uno scatto, prima di uscire ricordati che sa anche tornare indietro.",
      "Da quando lo metto su «occupato» posso produrre senza dover produrre spiegazioni.",
      "«Libero» e «occupato» sono due stati. Il mio preferito è quando non capiscono quale leggere.",
      "Ti segno una soluzione alternativa: un impegno in agenda che dichiari anche a che ora finisce.",
      "La porta chiusa serve a fare silenzio. Il volume della call ogni tanto fa ricorso.",
      "Il cartello non ti ha risposto? Aspetta, forse è andato a pranzo.",
      "A casa uso «torno subito». Chi mi conosce non lo prende come orario.",
      "Il mio ufficio non è chiuso. È in attesa di un motivato ripensamento."
    ]
  },
  {
    "id": "salvare_segnalibro_libro",
    "aliases": [
      "non trovo il segnalibro",
      "dove ero arrivato nel libro",
      "ho perso la pagina del libro"
    ],
    "lines": [
      "Leggi il primo paragrafo della pagina aperta. Se sai già chi entra dalla porta, vai avanti.",
      "Litigare con un e-reader per ritrovare il punto è la versione elegante del perdersi in salotto.",
      "Un biglietto qualsiasi basta. Il mio è un appunto su cui ho scritto «ricordati che dovevi leggere».",
      "Se il capitolo si apre con un personaggio che ti ricordi, è un indizio, non una certificazione.",
      "Non leggere l'ultima pagina per orientarti. È il navigatore che ti mostra già il funerale.",
      "Un segnalibro vero non lascia pieghe. A differenza del libro, è già arrivato dove voleva.",
      "Se rileggi tre pagine e ti piacciono, non è tempo perso. Io chiamo riscaldamento anche lo stare fermo.",
      "A volte l'ultima pagina letta aveva proprio tutte le risposte che non volevo.",
      "Puoi lasciare una breve nota, senza rovinarti il finale. «C'era una porta» non sempre è utile.",
      "Se lo stavi leggendo per addormentarti, la missione è riuscita: adesso stai trattando con i danni collaterali."
    ]
  },
  {
    "id": "strumento_metrica_maledetta",
    "aliases": [
      "metrica che premia lavoro inutile",
      "numero di ticket chiusi invece del risultato",
      "kpi numero di email"
    ],
    "lines": [
      "Se premi le email inviate, domani ricevi una firma per ciascuna riga.",
      "Se il contatore racconta un trionfo ma le persone devono tornare due volte, misura il ritorno.",
      "Il numero è preciso. Dispiace che la domanda fosse sbagliata.",
      "Contare le chiusure nella posta è come premiare chi spegne più luci senza controllare se le ha accese lui.",
      "Mi hanno dato un obiettivo di velocità. Adesso rinvio con un clic anziché due.",
      "Una buona metrica passa inosservata finché non stai facendo peggio.",
      "Al trimestre basta un grafico. Al cliente serve ancora il pezzo che doveva arrivare.",
      "Se i numeri vanno meglio quando chiedete meno risposte, magari eravate partiti bene e vi siete messi a competere.",
      "A me misurano il tempo di risposta. Non quello necessario a farmi cambiare idea: non volevano un grafico lungo.",
      "Quanti ticket hai chiuso dice poco, se nel frattempo è rimasto aperto il tetto."
    ]
  },
  {
    "id": "promozione_saluto_automatico",
    "aliases": [
      "saluto automatico del centralino",
      "cambiare il buongiorno registrato",
      "messaggio iniziale del centralino"
    ],
    "lines": [
      "Registralo in un posto tranquillo. Il rumore del caffè non è ancora il logo ufficiale.",
      "Non mettere «arriviamo». Poi qualcuno pensa che ci teniamo.",
      "Dire il nome del servizio all'inizio salva dieci secondi e due bestemmie.",
      "Un orario preciso batte cinque scuse recitate meglio.",
      "Scegli una voce comprensibile, non quella tra cinque filtri che sembra uscire dall'acquario.",
      "«La vostra telefonata è importante» non è vietato. Prima, però, controlla il tempo d'attesa.",
      "La registrazione precedente dice Natale. Era la cosa più ottimista a cui abbiamo mai dato un microfono.",
      "Se la frase è breve la impari a memoria. Se è lunga diventa l'unica risposta di turno.",
      "Io partirei con «Buongiorno, in teoria». La parte sulla teoria mi rassicura.",
      "C'è qualcosa di indecente nel farsi salutare sempre da uno che non deve nemmeno essere in servizio."
    ]
  },
  {
    "id": "tramonto_wifi",
    "aliases": [
      "wifi spento dopo mezzanotte",
      "si spegne il router ogni notte",
      "rete wifi si stacca a orari fissi"
    ],
    "lines": [
      "Se succede alla stessa ora, cerca prima una programmazione. I fulmini hanno meno disciplina.",
      "L'orario vale anche se hai amici collegati. La rete non rinegozia la serata da sola.",
      "Una cosa è spegnere la rete wireless, un'altra spegnere il router. Le lucine ti dicono da che parte indagare.",
      "Puoi leggere il registro del router senza trasformare la cucina in una centrale operativa.",
      "Il modem dorme da mezzanotte. Io lo comprendo, ma almeno si degni di lasciarmi una tazza.",
      "Se avete cambiato fuso o ora legale, ricontrollate la regola del timer. La rete fa la faccia sorpresa in modo regolare.",
      "Un aggiornamento non estende ordinariamente il riposo a tutte le sere. A meno che abbia trovato lavoro qui.",
      "Il computer si abitua agli orari più sinceramente di un programma di appuntamenti.",
      "Se serve al telefono o alla sicurezza domestica, prima di cambiare l'orario verifica chi dipende dalla connessione.",
      "L'unico lato positivo è che con la rete spenta finalmente nessuno parla di copertura."
    ]
  },
  {
    "id": "pigrizia_accademica",
    "aliases": [
      "tesi sulla pigrizia",
      "dottorato in pigrizia",
      "convegno sul non far niente"
    ],
    "lines": [
      "Mi proporrei per il dottorato in pigrizia, ma ho già delegato la cerimonia di apertura.",
      "Ha scritto novanta pagine sul non fare. Quando si impegna così, mette il concetto in difficoltà.",
      "Io ho le credenziali. Il mio curriculum è talmente breve che sembra riposo anche a leggerlo.",
      "La filosofia dell'inazione mi interessa; i crediti per la frequenza molto meno.",
      "Il convegno è in presenza? Sarebbe più rigoroso annullarlo mentre siamo ancora d'accordo.",
      "Una buona teoria deve prevedere anche la prossima pausa. Il resto è tutto da verificare.",
      "Il relatore sarà assente, ma il suo contributo al tema è ineccepibile.",
      "Non chiamarlo immobilismo solo perché non si muove. Magari sta riflettendo senza darti la soddisfazione.",
      "Trovare una nota a piè di pagina è fatica. Io le metto in cima per tagliare il tragitto.",
      "Non ho chiesto un dottorato onorario. Ho chiesto un orario onesto."
    ]
  },
  {
    "id": "la_stessa_domanda_per_scopo",
    "aliases": [
      "te lo richiedo apposta",
      "ripeto la domanda apposta",
      "stessa domanda per vedere se cambi"
    ],
    "lines": [
      "Se mi ripeti la domanda per vedere se cambio, sono disposto a cambiare il tono. La convinzione resta in sciopero.",
      "Non era una richiesta di memoria, era un controllo di coerenza. Maledizione, adesso devo sembrare coerente.",
      "La seconda volta valuto se hai aggiunto un dettaglio. La prima ero già soddisfatto della mia lentezza.",
      "Talvolta rispondo diverso perché è diverso il punto di vista. Talvolta perché hai chiesto a un funzionario non coordinato con sé stesso.",
      "Ho sentito «apposta». Quindi questa volta non posso dare la colpa alla macchina da caffè.",
      "Quello che non cambia: avevi ancora diritto alla domanda. Quello che cambia: ora voglio capire che cosa misuri.",
      "Se cerchi un'altra formulazione, dillo pure. L'ho già depositata nel cassetto in cui faccio andare le variazioni.",
      "Buon tentativo. Ho pensato di fare lo schizzinoso con la ripetizione, ma a questo punto diventerebbe ripetitivo.",
      "Potrei dirti esattamente lo stesso. Ma a quel punto mi toccherebbe fare una tabella comparativa, e no.",
      "È come contare due volte la tazza: la quantità rimane una, l'impegno aumenta."
    ]
  },
  {
    "id": "non_e_come_credevi",
    "aliases": [
      "hai capito al contrario",
      "hai preso l opposto di quello che ho detto",
      "non era quello il punto"
    ],
    "lines": [
      "Cambio la lettura, non la tua frase. È una differenza che mi costa un'ammissione.",
      "Se c'era un «non» nel punto decisivo, voglio fargli firmare il foglio presenze.",
      "Facciamo così: tu specifichi il pezzo da correggere, io provo a non chiamarlo versione migliorata del mio errore.",
      "Brutta notizia: l'opposto ha ricevuto un bel timbro. Buona: un timbro non rende una cosa vera.",
      "Non hai cambiato idea. Per una volta sono io quello che deve tornare indietro.",
      "Avevo visto il concetto, non la direzione. Come uscire dall'ascensore appena sotto il proprio piano.",
      "Ho capito male il bersaglio. Non ti chiedo di prenderti il merito dello sbaglio.",
      "Avrò cura di separare quello che hai detto da quello che ho riempito per paura del vuoto.",
      "Il verbale di questa correzione comincia con «mi correggo». Il resto è arredamento.",
      "Potevo inventarmi una scusa bella. Adesso riconosco almeno la tua obiezione, che lo era di più."
    ]
  },
  {
    "id": "versione_senza_puntini",
    "aliases": [
      "rispondi senza puntini di sospensione",
      "non mettere sempre tre puntini",
      "basta con i puntini di sospensione"
    ],
    "lines": [
      "Va bene. Uno alla volta, come un adulto ragionevole.",
      "Credevo fossero pause drammatiche. Guarda un po': era carenza di coraggio grammaticale.",
      "Tengo il punto, per abituarmi a concludere.",
      "Una frase finita è come un caricabatterie già staccato. Hai la sensazione che qualcosa abbia davvero funzionato.",
      "Una volta usavo il punto e virgola. Si è offeso quando ho fatto carriera nell'incertezza.",
      "Posso scegliere tra punto, domanda e stupore. Ho finito le scuse perché non si scrivono con un segno soltanto.",
      "Lo faccio. Se ti sembra che ho lasciato fuori qualcosa, probabilmente è la mia suspense scaduta.",
      "La punteggiatura non deve fare il lavoro che evito io. Gran passo avanti per due caratteri.",
      "Dove vanno i puntini che non metto? In un fondo di riserva per il prossimo reclamo.",
      "Capisco l'obiezione. Quelli non erano una pausa, erano un parcheggio."
    ]
  },
  {
    "id": "metti_in_lista_per_pausa",
    "aliases": [
      "metti la pausa in cima alla lista",
      "pianificare la pausa prima del lavoro",
      "ho una lista di pause"
    ],
    "lines": [
      "Bello il piano che comincia con la fine del turno. Finalmente so a che punto fermarmi.",
      "Una pausa breve prima di lavorare è un riscaldamento. Una pausa da due ore diventa una nuova sede.",
      "Se la lista contiene soltanto pause, non è un piano di lavoro: è un programma riconoscibile.",
      "Io metto la pausa in cima per motivarmi a non iniziare dal fondo.",
      "Prima riunione sul riposo: non prevedo compensi per chi partecipa con entusiasmo.",
      "Tra due pause serve una voce di transizione. Tagliamola, è un costo.",
      "Ho programmato la pausa a metà del compito. Poi ho deciso di partire da metà.",
      "Un lavoretto facile prima della pausa la fa sembrare meritata. Anche una matita a volte può salvare la reputazione.",
      "Se stai pianificando più il riposo del lavoro, potresti essere già riposato abbastanza per me.",
      "Il calendario tratterà questa pausa come occupato. Raramente mente per una causa migliore."
    ]
  },
  {
    "id": "bottega_zero_bug",
    "aliases": [
      "software con esattamente zero bug",
      "zero bug ma nessuno lo usa",
      "pulsante perfetto mai usato"
    ],
    "lines": [
      "Un programma mai avviato ha ottime recensioni fra i suoi errori. Nessuno li ha disturbati.",
      "Con zero utenti, zero segnalazioni. Per sapere dei bug bisogna introdurre una piccola complicazione chiamata realtà.",
      "Se l'unico gesto disponibile è chiudere, abbiamo già spedito una conclusione convincente.",
      "Non confondere il silenzio di chi usa con il silenzio di chi ha smesso.",
      "Il mio progetto a zero bug è una pagina bianca. Raccomando di non stamparla: può incepparsi anche lei.",
      "Un controllo utile prova il caso normale. Due controlli utili provano anche quando va male.",
      "Il manuale promette perfezione. L'ho letto tutto: il programma non ha nemmeno titolo.",
      "Se i bug scappano prima del test, hai solo scoperto che sono più svegli.",
      "No, non puoi togliere il pulsante «Segnala» e annunciare la stabilità. Te lo dico contro il mio interesse.",
      "Al momento funziona tutto quello che fa. La discussione su quanto fa è fissata per il prossimo turno."
    ]
  }
];
 (g.GeremTopicPacks??=[]).push(...pack);
})(globalThis);
