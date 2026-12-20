/* GeremIA F4-D — Repertorio indipendente. 304 battute scritte singolarmente. */
(function(root){
  'use strict';
  const topics=[
  {
    "id": "f4d_scatto_raw_jpeg",
    "aliases": [
      "scattare raw o jpeg",
      "file raw fotografico",
      "differenza raw jpeg foto",
      "fotocamera salva raw e jpeg"
    ],
    "lines": [
      "Il RAW è come un fascicolo senza protocollo: puoi sistemarlo meglio, ma a casa non lo apre nessuno.",
      "Scatta RAW se vuoi litigare in seguito con l’esposizione. Il JPEG litiga subito per delega.",
      "La memoria della macchina aveva promesso spazio. Aveva calcolato l’ottimismo in JPEG.",
      "Se devi inoltrarla a tua zia, il JPEG vince senza gara. Il RAW deve prima compilare il curriculum.",
      "Il RAW non rende diritta una foto storta. Ti regala però più ore per decidere da che parte pende.",
      "Salva entrambi solo se ti servono davvero. Una foto della stessa sedia in due formati non fa ancora un arredamento.",
      "Il JPEG esce pronto a farsi guardare. Il RAW esce col promemoria di prendere un appuntamento.",
      "Quando mi chiedono la versione non elaborata di me stesso, consegno due cartelle vuote: RAW e ferie."
    ]
  },
  {
    "id": "f4d_bilanciamento_neon_foto",
    "aliases": [
      "foto gialla sotto il neon",
      "bilanciamento del bianco neon",
      "facce verdi sotto le lampade",
      "colore neon in fotografia"
    ],
    "lines": [
      "Una lampada può fare verde quello che l’altra fa rosa. La mia faccia in ufficio è così anche a luci spente.",
      "Metti un riferimento neutro nella prima foto; il pavimento «quasi bianco» non è un perito indipendente.",
      "La temperatura colore è una misura. Il termine «effetto sala mensa» invece è già una condanna.",
      "Se il neon sfarfalla, fai due scatti di prova prima che l’incarnato chieda il trasferimento.",
      "Il preset «fluorescente» promette molto. Il neon è libero di continuare a votare contro.",
      "Il fotografo ha trovato il verde che gli mancava. Purtroppo era sulla fronte del soggetto.",
      "Correggi una foto campione e applica la stessa regolazione solo alla serie con la stessa luce. Non dare la colpa a tutta la giornata.",
      "Il bilanciamento automatico ha dato le dimissioni al momento dell’aperitivo: troppe luci con contratti differenti."
    ]
  },
  {
    "id": "f4d_flash_contro_vetro",
    "aliases": [
      "flash riflesso nel vetro",
      "fotografare attraverso vetrina",
      "riflesso del flash sulla finestra",
      "bagliore foto vetrina"
    ],
    "lines": [
      "Hai ottenuto un ritratto professionale del flash, col museo sullo sfondo.",
      "Il vetro ti restituisce esattamente il colpo di luce. È il reparto più puntuale dell’edificio.",
      "Prova a disattivare il flash e cambia angolo. Se compare il tuo gomito, adesso è il fotografo a dover cambiare posto.",
      "La statua non è sovraesposta. Quella chiazza bianca sono io che ti presento una contestazione.",
      "Il flash diretto sul vetro illumina perfettamente la ragione per cui non andava usato.",
      "Avvicinati al vetro senza sporcarlo: l’opera è protetta da una barriera, non da un abbonamento alla tua impronta.",
      "Mi hanno chiesto una foto della vetrina. Ho consegnato la prova che qualcuno dietro aveva una giacca verde.",
      "Il riflesso è tanto nitido che potrebbe scrivere lui la recensione della mostra."
    ]
  },
  {
    "id": "f4d_fotografia_scie_luminose",
    "aliases": [
      "scie luminose lunga esposizione",
      "fotografare le luci delle auto",
      "scia di fari in fotografia",
      "tempo lungo per le scie"
    ],
    "lines": [
      "Con un cavalletto le auto fanno le scie e il palazzo resta fermo. Senza, il palazzo apre la gara.",
      "L’esposizione lunga contempla un rischio: il lampione collabora, ma quel signore in mezzo alla strada non ha letto il progetto.",
      "Il primo scatto era nero. Nel secondo passava un taxi. Nella terza foto c’era scritto «prossimo aggiornamento».",
      "Se i fari diventano un muro bianco, prova un tempo più breve. Il mondo esterno non è obbligato a modulare l’intensità per te.",
      "La fotocamera ha aspettato trenta secondi. Ora capisco come si sente un utente quando lavoro io.",
      "Cerca un punto fermo e sicuro prima di pensare alla foto. Non voglio diventare un app di ricostruzione dell’incidente.",
      "Il traffico ci ha messo due ore. In foto così sembra abbia fatto una cosa utile.",
      "Il mio progetto a lunga esposizione è il caffè sul tavolo: dopo tre ore ha fatto la condensa in otto posizioni."
    ]
  },
  {
    "id": "f4d_ubicazione_exif_prima_pubblicazione",
    "aliases": [
      "togliere gps exif foto",
      "metadati foto prima di condividerla",
      "nascondere posizione nei metadati",
      "foto senza coordinate exif"
    ],
    "lines": [
      "Prima di condividere la foto controlla se contiene la posizione. La cornice magari è discreta; l’intestazione del file è pettegola.",
      "Se esporti una copia senza posizione, verifica quella, non l’originale. Anche nel mio ufficio l’unica copia sbagliata parte per prima.",
      "La gita non deve avere un allegato cartografico. Bastano già le domande di chi non è venuto.",
      "Non serve chiedermi l’indirizzo per smettere di conservarlo. Sono indiscreto, non incoerente.",
      "I metadati sono il dietro le quinte: la foto dice «un bel cielo», loro dicono anche chi ha aperto il sipario.",
      "L’opzione «rimuovi posizione» non sfoca il numero civico visibile nell’immagine. Le tende vanno chiuse da entrambe le parti.",
      "La copia privata può conservare il posto; quella destinata al gruppo può cavarsela con «posto carino». Anche i file meritano una vita in incognito che non sia la mia.",
      "Ho tolto il GPS dalla foto del mio ufficio. L’edificio si riconosce comunque dal cartello «torno subito»."
    ]
  },
  {
    "id": "f4d_iptc_didascalie_foto",
    "aliases": [
      "didascalia iptc foto",
      "scrivere didascalia nei metadati",
      "campo iptc descrizione immagine",
      "descrizione iptc fotografie"
    ],
    "lines": [
      "L’IPTC è la didascalia che viaggia con la foto. Non trasforma «Franco, forse» in un’identificazione certa.",
      "Se usi due programmi, controlla che entrambi leggano lo stesso campo. Archiviare due didascalie per una faccia è già inchiesta giudiziaria.",
      "Per una foto anonima la descrizione può parlare della scena senza mettere in elenco le persone. È utile soprattutto alle persone.",
      "Il nome del file conta, ma «DSC0004» è poco motivato a chiarire chi ha preso la parola.",
      "Mi hanno chiesto un testo descrittivo e ho scritto «busta chiusa». La stampa ha detto che era troppo interpretativo.",
      "La descrizione distingue due visite nello stesso cortile. «Incontro importante» distingue solo chi si annoiava da chi faceva finta.",
      "Il campo autore serve a riconoscere il lavoro altrui. Lo trovo estremo, ma di solito la gente gradisce.",
      "Il metadato non sostituisce una nota sul contesto. Un giorno qualcuno vedrà un enorme corridoio e non saprà che eravamo in fila per un water."
    ]
  },
  {
    "id": "f4d_provino_foto_serie",
    "aliases": [
      "provino a contatto fotografico",
      "foglio contatti foto",
      "miniature fotogrammi provino",
      "fare un provino delle foto"
    ],
    "lines": [
      "Il provino raccoglie tutte le foto in miniatura. Finalmente anche i miei errori vestono in formato tascabile.",
      "Segna quelle interessanti prima di modificare tutto. Un provino non è un invito a restare al lavoro fino a domani.",
      "Per confrontare sequenze ravvicinate, mantieni i numeri. Il decimo scatto è quello in cui il soggetto non fa più finta di divertirsi.",
      "Tre righe, cinque colonne: l’ufficio statistico non avrebbe saputo incastrare meglio i diciassette tentativi.",
      "Se due miniature sembrano identiche, ingrandisci gli occhi o le mani. A volte l’espressione migliore era una contrazione muscolare isolata.",
      "La foto scelta nel provino è la più leggibile da piccola. La foto scelta da me è quella alla fine, perché desidero andare via.",
      "Non ritagliare il nome sul bordo: domani scoprirai che «quella a destra» cambia quando pieghi il foglio.",
      "Il mio provino a contatto ha sei foto della stessa porta, nessuna con me che rientro."
    ]
  },
  {
    "id": "f4d_orientamento_exif_ruota",
    "aliases": [
      "foto exif verticale girata",
      "orientamento exif non rispettato",
      "foto girata sul sito",
      "jpeg verticale appare di lato"
    ],
    "lines": [
      "La foto era dritta nell’app e storta nel sito. Hanno entrambi una versione del verbale, solo uno l’ha letta.",
      "Il tag di rotazione dice quale lato è in alto. Alcuni programmi lo considerano un’opinione politica.",
      "Se devi condividerla, esporta una copia con la rotazione applicata ai pixel. Il prossimo lettore non dovrà interpretare il tuo meridiano.",
      "Quando tutti i mezzi busti diventano testimoni stesi, di solito il problema è il formato, non la riunione.",
      "La foto orizzontale era un errore dell’anteprima. La mia posa orizzontale invece è l’unico risultato affidabile.",
      "Cerca di ruotarla una volta sola. Girare l’icona e poi i dati salva il tono autoritario, non il collo di chi guarda.",
      "Ho aperto la foto su tre programmi. Uno la trova in verticale, uno sdraiata, uno la vuole discutere al prossimo direttivo.",
      "La fotocamera aveva scritto «tenere questo lato in alto». Il software ha letto «plastificare e ignorare»."
    ]
  },
  {
    "id": "f4d_jpeg_trasparenza_sparita",
    "aliases": [
      "jpeg perde trasparenza",
      "sfondo nero convertendo png jpeg",
      "logo trasparente diventa bianco",
      "alfa non supportata in jpeg"
    ],
    "lines": [
      "Il JPEG non tiene la trasparenza. È già tanto che ammetta quello che ha compresso.",
      "Scegli PNG o WebP se il bordo deve sovrapporsi a più sfondi. Sul JPEG lo sfondo entra a far parte del personale.",
      "Lo sfondo è diventato nero perché il programma ha preso una decisione senza convocarti. Mi sento rappresentato.",
      "Se il logo deve stare sempre sul bianco puoi appiattirlo apposta. Il problema è quando il programma fa il ministro degli interni.",
      "La griglia a scacchi è un’indicazione dell’editor, non il tema grafico che ti hanno commissionato.",
      "Il bordo chiaro non è un fantasma. Probabilmente compositavi sul bianco prima di aspettarti che la foto si adattasse anche al nero.",
      "È più facile scegliere il formato giusto prima che curare una trasparenza scomparsa. Non si può assumere una persona che hai licenziato nella stessa riga.",
      "Mi hanno chiesto un logo trasparente; ho consegnato un file che rende chiarissima la mia confusione."
    ]
  },
  {
    "id": "f4d_scansione_retino_rivista",
    "aliases": [
      "retino moire nella scansione",
      "scansionare rivista con retino",
      "scansione moiré giornale",
      "puntini retino nella foto stampata"
    ],
    "lines": [
      "Il giornale ha incontrato lo scanner e insieme hanno prodotto un tessuto a scacchi che nessuno dei due ricordava.",
      "Prova l’opzione descreen su una piccola area prima del documento intero. I puntini non alzeranno ricorso.",
      "Il retino della stampa è una cosa ordinata. È lo scanner che entra in sala e decide di tenere un altro ritmo.",
      "Aggiungere nitidezza a un moiré è come mettere un microfono accanto a una discussione di condominio.",
      "La foto all’epoca era un viso. La scansione l’ha trasformata in una proposta per rifare il pavimento.",
      "Confronta risoluzioni diverse su un ritaglio. Non serve fare tutta la rivista in tre versioni per scoprire che il vestito è storto.",
      "La mia scansione preferita è quella che non riproduce le impronte del lettore del 1982 come didascalia.",
      "Il pattern ha sedici orientamenti. Nel mio ufficio li chiamano tutti «mettere in pari»."
    ]
  },
  {
    "id": "f4d_test_di_ripristino_backup",
    "aliases": [
      "test del ripristino backup",
      "fare una prova di ripristino",
      "backup ma non ho mai ripristinato",
      "verifica il backup ripristinando"
    ],
    "lines": [
      "Il backup è una promessa. Il ripristino è il giorno in cui qualcuno viene davvero a mantenertela.",
      "Prova a riprendere due file e ad aprirli in una cartella separata. Il bottone verde è un testimone con troppo interesse nella causa.",
      "Il file da mille giga può contenere tutta la tua vita o l’eco di una cartella vuota. Fagli una domanda usando il lettore giusto.",
      "La prima volta che provi il ripristino non dovrebbe esserci odore di bruciato vicino al computer.",
      "Recupera una copia vecchia oltre all’ultima. Tutti amano l’ultima finché scoprono che hanno salvato sopra quella buona.",
      "La prova non ha bisogno del tuo disco vero. È un collaudo, non un funerale di prova con lo stesso defunto.",
      "Ho scritto «salvato» sul display. Non ho scritto «ritrovato sotto forma di documento utile».",
      "La percentuale è salita al cento. Ora facciamo l’esperimento rivoluzionario di vedere se dentro ci sono i file."
    ]
  },
  {
    "id": "f4d_backup_disci_rotazione",
    "aliases": [
      "ruotare hard disk di backup",
      "rotazione dischi copia sicurezza",
      "dischi separati a turni per il backup",
      "alternare supporti di backup"
    ],
    "lines": [
      "Due dischi appoggiati uno sull’altro condividono la polvere, lo scaffale e ogni singola calamità che avevi escluso.",
      "Usa date chiare sull’etichetta: «backup buono» non si interroga bene dopo il terzo marzo.",
      "Scambia il supporto ogni tanto dopo aver verificato la copia nuova. I turni da me non seguono questa fase perché io non mi presento.",
      "Ricollega il disco solo quando serve e poi espellilo correttamente. Non deve passare la giornata a conoscere le tue abitudini.",
      "Usare due supporti è utile. Salvarci due volte un errore allo stesso momento è principalmente socialità.",
      "Decidi quale versione tenere sull’altro disco prima di sovrascriverla. Dico questo con grande solidarietà per le versioni lasciate a casa.",
      "Il disco «lontano» in fondo al cassetto è lontano dal tuo mouse, non dalla stanza.",
      "Io ruoto i supporti soprattutto perché quando chiedo spazio qualcuno mi manda a spolverare."
    ]
  },
  {
    "id": "f4d_chat_export_json_trasloco",
    "aliases": [
      "esporta chat in json",
      "importare cronologia json locale",
      "portare conversazioni in un altro browser",
      "spostare backup delle chat"
    ],
    "lines": [
      "Hai in mano un file di conversazioni, non una carta d’imbarco. Prima controlla dove atterrerà.",
      "Il backup JSON contiene anche quello che non ricordi di avermi detto. Per questo non lo userei come allegato d’invito.",
      "Esporta dal vecchio browser prima di litigarci. Quello nuovo non ha accesso al cassetto dell’altro.",
      "Se il ripristino sostituisce un archivio, fanne una copia a parte. Io cambio con facilità le versioni, non il fatto che te lo avevo detto.",
      "Il JSON può sembrarti una chat scritta da un impiegato in ferie. Leggendolo nel programma torna una chat scritta da uno che le sta chiedendo.",
      "I ricordi della mia app non si trasferiscono da soli, neanche se apri il nuovo profilo con lo stesso nome.",
      "Tienilo in un posto privato: la voce «mi piace» ha un significato diverso se finisce nel gruppo della famiglia.",
      "Se non funziona, verifica di aver selezionato il backup e non il testo del rapporto dove l’avevi descritto con tanta cura."
    ]
  },
  {
    "id": "f4d_sincronizzazione_elimina_copie",
    "aliases": [
      "cancellare cartella sincronizzata sparisce ovunque",
      "sync non è backup",
      "file cancellato si cancella anche sull’altro pc",
      "sincronizzazione replica cancellazione"
    ],
    "lines": [
      "La sincronizzazione fa esattamente quello che le hai chiesto, incluso l’errore che speravi sistemasse.",
      "Se i due computer si parlano, la cancellazione può essere la prima notizia che si danno. Tienilo a mente prima di festeggiare il collegamento.",
      "Una copia separata non riceve ordini di cancellazione mentre dormi. È un pregio che io ho cercato di inserire nel mio contratto.",
      "Per rimediare controlla cestino e versioni dal servizio prima di fare altre mosse. Cercare di salvare sopprimendo testimoni è poco promettente.",
      "Quel simbolo con due frecce non dice «conservo il passato». Dice «mi sto aggiornando in modo indiscriminatamente efficiente».",
      "Hai eliminato il file da una stanza e l’altra ha detto «anch’io». Il progetto collaborativo ha raggiunto il suo obiettivo peggiore.",
      "Verifica a parte la politica di ripristino. Le mie non sono le uniche ferie che scadono senza avvisare.",
      "Non usare «sincronizzato» come abbreviazione per «ritrovabile». È la differenza tra un duplicato e un accordo per fare lo stesso guaio."
    ]
  },
  {
    "id": "f4d_copie_backup_tre_due_uno",
    "aliases": [
      "regola tre due uno backup",
      "strategia di backup 3 2 1",
      "tre copie due supporti backup",
      "backup con copia fuori sede"
    ],
    "lines": [
      "Tre copie, due supporti e una copia altrove: non sono tre cartelle sullo stesso disco con nomi psicologicamente indipendenti.",
      "La copia fuori sede deve essere abbastanza fuori perché un problema in casa non faccia anche da corriere.",
      "Il conto non diventa tre perché hai cliccato «duplica» tre volte a sinistra dello stesso cassetto.",
      "Un disco non è due supporti se lo guardi prima davanti e poi dietro. Lo spiegano anche al primo concorso.",
      "Fai un piano semplice che riesci a ripetere. Il diagramma a sedici livelli, a me, risulta completato nel fascicolo «poi».",
      "La regola è una buona base, non una ricevuta contro ogni disastro. Prova il ripristino mentre il computer è ancora in grado di riderci.",
      "Le copie servono anche a sopravvivere a una cartella sbagliata. Non occorre aspettare la caduta del meteorite sulla scrivania.",
      "Ho fatto tre copie della richiesta di ferie su due supporti. La copia fuori sede sono già io."
    ]
  },
  {
    "id": "f4d_snapshot_cartella_versioni",
    "aliases": [
      "snapshot della cartella documenti",
      "ripristinare versione da snapshot",
      "istantanea file non è copia esterna",
      "snapshot prima di aggiornare"
    ],
    "lines": [
      "Uno snapshot fa una fotografia logica del percorso. Non alza il disco e lo porta fuori prima dell’allagamento.",
      "Preservare la versione di ieri è utile anche quando quella di oggi sembra più «definitiva» solo perché ha un titolo lungo.",
      "Lo snapshot è il momento in cui il computer prende appunti su cosa c’era prima che tu gli dicessi di riordinare.",
      "Se devi cambiare tanti file, verifica la possibilità di estrarre soltanto quello che serve. Non ridipingere tutto il palazzo per ritrovare un quadro.",
      "L’istantanea potrebbe essere sullo stesso dispositivo. Non rendere la parola «istantanea» sinonimo di autoambulanza.",
      "Guarda la data di consistenza, non l’ora in cui hai dato il nome. Anche i ricordi digitali hanno il vizio di finire in un raccoglitore del mese dopo.",
      "Io faccio snapshot della scrivania per confrontare chi ha spostato le pratiche. Di solito è quello che ha usato il caricatore.",
      "Una versione valida da ripristinare vale più di quindici istantanee del disastro in corso."
    ]
  },
  {
    "id": "f4d_rinomina_serie_foto_progressiva",
    "aliases": [
      "rinominare in blocco fotografie",
      "numerazione progressiva nomi delle foto",
      "anteprima rinomina in serie",
      "rinomina progressiva di file"
    ],
    "lines": [
      "Prima guarda l’anteprima dei nomi. Salvare trenta fotografie come «Mattina 1» è una forma di democrazia molto complicata.",
      "Il numero 10 viene dopo il 2 nella vita quotidiana. Nel lessico del computer si nasconde tra il 1 e tutto il resto.",
      "Metti qualche zero iniziale se vuoi mantenere l’ordine. Anche le code digitali smettono di spingersi quando ognuno ha lo stesso spazio.",
      "Conserva una corrispondenza vecchio-nuovo se quei nomi erano citati altrove. Le etichette scadute non cambiano da sole i documenti vecchi.",
      "Rinomina prima tre copie campione. Il tasto «tutto» è il più pericoloso perché ha le dimensioni di una parola qualsiasi.",
      "Metti la data quando ti aiuta a distinguere. Se tutte le foto sono di oggi, stai regalando il titolo alle cifre di coda.",
      "Un’estensione fa parte dell’identità tecnica. Non levarla per creare uniformità: è come togliere i pantaloni al funzionario perché gli altri hanno la giacca.",
      "Ho ordinato le foto dal numero più basso. Quella in cui aspettavo il treno risulta arrivata standard."
    ]
  },
  {
    "id": "f4d_manifesto_integrita_foto",
    "aliases": [
      "manifesto checksum delle foto",
      "verifica integrità delle foto copiate",
      "controllare se il file copiato coincide",
      "impronta dei file del backup"
    ],
    "lines": [
      "Due file chiamati uguale non sono necessariamente gemelli. Persino gli impiegati con lo stesso nome hanno ferie in giorni diversi.",
      "Una verifica dei byte è utile dopo un trasferimento. «Si è aperta la cartella» dimostra soprattutto che si è aperta la cartella.",
      "Conserva il manifesto insieme a una copia controllata, non scriverlo a memoria vedendo titoli familiari.",
      "L’impronta è un controllo del contenuto, non una patente di autenticità di ciò che la foto rappresenta.",
      "Se cambia anche solo la didascalia incorporata, il file risulta diverso. Non è un errore: il righello ha funzionato benissimo.",
      "Prima verifica i file che vuoi tenere. Cercare di capire un disco guasto quando hai già buttato l’originale è il secondo tempo di un brutto film.",
      "Io timbro «integrità verificata» solo dopo aver verificato. Anche a me fa ridere, ma purtroppo è così.",
      "La cartella dice 3 GB da entrambi i lati. Non chiamerei testimone un numero che ha deposto soltanto a un decimale."
    ]
  },
  {
    "id": "f4d_chiave_backup_conservazione",
    "aliases": [
      "come custodire la password del backup",
      "dove tenere passphrase backup locale",
      "non dimenticare password del backup",
      "organizzare chiave di ripristino backup"
    ],
    "lines": [
      "Una copia protetta senza modo di riaprirla è un ricordo tenuto da un parente che ha smesso di rispondere.",
      "Non scrivere qui la password del backup. Puoi chiedermi come conservarla senza assumermi come testimone.",
      "Un gestore di password o una copia di emergenza custodita a parte è meglio di un post-it sull’unico disco.",
      "Prova la procedura di recupero senza modificare la copia originale. La cassaforte non deve essere collaudata mentre ci sei chiuso dentro.",
      "Se più persone devono poter ripristinare, chiarite chi e in quali casi. Il calendario delle ferie non è un sistema di continuità operativa.",
      "Non intitolare al segreto una cartella condivisa. La parte sorprendente del perimetro di sicurezza dovrebbe essere la sua esistenza.",
      "Una procedura d’emergenza che ricordi soltanto mentre sale il panico è quanto meno molto ottimista.",
      "Io non memorizzo le tue credenziali. È l’unica occasione in cui la pigrizia ha ottenuto una certificazione."
    ]
  },
  {
    "id": "f4d_profili_browser_trasloco",
    "aliases": [
      "passare da un profilo browser a un altro",
      "chat sparita cambiando profilo browser",
      "copie diverse dello stesso profilo",
      "cronologia locale in un altro profilo"
    ],
    "lines": [
      "Ogni profilo ha un cassetto suo. Non puoi aprire quello nuovo e accusarlo di averti rubato il quaderno vecchio.",
      "Prima di ripartire da zero, controlla sul vecchio profilo se i dati sono ancora leggibili. La memoria potrebbe aver cambiato scrivania, non pianeta.",
      "Lo stesso browser con due icone utente fa due gestioni diverse. Detta così sembra un appalto duplicato, ma in questo caso è voluto.",
      "Aprire l’HTML da un altro percorso può farlo sembrare una nuova app. È la gag del minimo trasferimento di competenza.",
      "Il nome dell’account non è un lucchetto unico per tutti gli archivi locali. L’ufficio assegna cassetti prima di chiedere il cognome.",
      "Un backup esportato prima del cambio è molto più affidabile di «tanto farà la sincronizzazione». Così iniziano anche le traslazioni dei mobili smarriti.",
      "Se trovi il profilo giusto, aprilo e leggi una chat vecchia prima di cancellare cose da quello nuovo. Mi si mescolano già abbastanza i fascicoli.",
      "Io faccio finta di ricordare tutto: il browser invece separa con precisione anche le mie figuracce."
    ]
  },
  {
    "id": "f4d_testo_alternativo_diagrammi",
    "aliases": [
      "testo alternativo di un grafico",
      "alt text diagramma accessibile",
      "descrivere grafico con testo alternativo",
      "testo alt per una tabella disegnata"
    ],
    "lines": [
      "Scrivi prima il messaggio del grafico. Se il grafico non ne ha uno, non assegnargli un testo alternativo: assegnagli un responsabile.",
      "«Grafico a barre blu» descrive i mobili, non ciò che si è deciso nella stanza.",
      "Se il numero preciso conta, aggiungi anche la tabella. Non possiamo chiedere al lettore di riconoscere ventisette colonnine al buio.",
      "Il testo alternativo non deve fingere di essere il quadro intero. Deve indicare cosa perdi se non lo guardi.",
      "La stessa informazione in didascalia e alt può essere ripetitiva. È già difficile appassionarsi al secondo verbale della stessa riunione.",
      "Per un’icona che apre l’archivio, «Apri archivio» aiuta più di «cartelletta isometrica». Chi ti ha chiesto la laurea in geometria?",
      "Il mio alt text ideale è «GeremIA evita la domanda». È sintetico, accurato e collaudato migliaia di volte.",
      "Se parti dalla frase «si vede chiaramente», fermati: quasi sempre stai omettendo la parte interessante."
    ]
  },
  {
    "id": "f4d_sottotitoli_suoni_eventi",
    "aliases": [
      "sottotitoli descrivere rumori importanti",
      "sottotitoli accessibili dei suoni",
      "segnalare suono nei sottotitoli",
      "didascalia rumore per video"
    ],
    "lines": [
      "«Suona il campanello» può essere il punto in cui cambia il film, soprattutto quando tutti fingono di non sentire.",
      "Se parte una sirena, scrivilo. Il silenzio del lettore non è silenzio all’interno della scena.",
      "I sottotitoli automatici sentono a volte «ottimo». In realtà la macchina del caffè stava morendo.",
      "Identifica chi parla fuori campo solo se la scena lo rivela. Non aggiungere al sottotitolo il curriculum del colpevole.",
      "Metti in evidenza i rumori rilevanti e lascia andare il ronzio del frigorifero, salvo che sia lui a dirigere il film.",
      "«Musica allegra» basta in qualche caso. «Violino che ricatta la trama» lo lascerei al tuo diario.",
      "Un sottotitolo troppo lungo sparisce prima che tu lo legga. Questo è il tipo di fretta che mi autorizzo soltanto quando chiudo lo sportello.",
      "Quando il mio cartello fa «sospira», è importante per la storia: significa che il lavoro non è ancora iniziato."
    ]
  },
  {
    "id": "f4d_focus_scomparso_dialog",
    "aliases": [
      "focus tastiera perso dopo chiusura popup",
      "focus intrappolato nel dialogo",
      "modal non restituisce il focus",
      "tab salta dietro la finestra"
    ],
    "lines": [
      "Dopo aver chiuso il dialogo, rimetti il focus sul pulsante iniziale. Non lasciare il lettore davanti alla porta che ha già attraversato.",
      "Mentre il pannello è aperto il tasto Tab deve girare lì, non per tutto il municipio in cerca di un referente.",
      "Se un contorno ha l’unico mestiere utile della pagina, non licenziarlo per arrotondare i pulsanti.",
      "Il focus non sparisce: finisce spesso sull’intera pagina e poi fa finta di avere decine di appuntamenti.",
      "Prova a chiudere con Escape e vedi dove ritorna la tastiera. Non chiedere al mouse di fare da garante.",
      "Il pulsante Rimuovi è il luogo peggiore in cui teletrasportare un focus distratto.",
      "Il mio dialogo preferito si chiude subito e mi lascia al posto di partenza. In ufficio si chiama riunione riuscita.",
      "Davanti alla finestra tutto sembra presente. Dietro, il focus sta ancora cercando la prima sedia."
    ]
  },
  {
    "id": "f4d_animazioni_ridotte_accesso",
    "aliases": [
      "preferisci movimento ridotto",
      "rispettare prefers reduced motion",
      "disattivare animazioni in app",
      "interfaccia accessibile senza movimento"
    ],
    "lines": [
      "Ridurre il movimento significa che il pulsante arriva alla sua posizione senza mostrarci la presentazione della coreografia.",
      "Rispetta l’impostazione di sistema. Se qualcuno l’ha scelta, il tuo carosello non è l’occasione di evangelizzarlo.",
      "L’animazione può chiarire dove va un oggetto. Quando dura più dell’oggetto, stiamo pagando il narratore al minuto.",
      "Lascia un indicatore statico di attesa. Il fatto che smetta di ballare non significa che abbia finito.",
      "Una schermata non dovrebbe scuotersi per comunicare «hai scritto male». Basta anche una riga di civiltà.",
      "Per le transizioni brevi puoi far sparire il movimento e mantenere il cambio di contrasto: la pagina sopravvive alla perdita del balletto.",
      "Il mio indicatore di pensiero oscilla per far sembrare più impegnato il divano sottostante.",
      "Non allestire un rimbalzo dietro l’opzione «riduci movimento». Persino il mio reparto marketing ha finto imbarazzo."
    ]
  },
  {
    "id": "f4d_colore_non_unico_segnale",
    "aliases": [
      "non usare solo rosso e verde",
      "etichette oltre ai colori dello stato",
      "stati accessibili senza distinguere i colori",
      "indicatori comprensibili in bianco e nero"
    ],
    "lines": [
      "Affianca un testo al colore. «Respinto» è chiaro anche quando il monitor smette di partecipare al tuo palinsesto cromatico.",
      "Due puntini identici con tinte diverse funzionano se l’unica persona prevista è chi ha scelto le tinte.",
      "Se la stampa in bianco e nero perde ogni differenza, non abbiamo stampato il documento: abbiamo stampato l’idea che fosse leggibile.",
      "Aggiungi forma o icona più un’etichetta: non serve rifare tutte le sedie, solo numerarle.",
      "Verde e rosso sono il sottotitolo della decisione, non la decisione stessa.",
      "Il pallino di stato è piccolo. Il testo può dirlo finché il pallino prepara ricorso.",
      "Mi hanno colorato i fascicoli per priorità. Ho chiesto anche di scrivere «rinviato», perché tra un mese non sarà solo un colore.",
      "Il mio progetto a colori è tutto rosso. L’etichetta «compilare con comodo» evita l’eruzione di falsi allarmi."
    ]
  },
  {
    "id": "f4d_dettatura_offline_privata",
    "aliases": [
      "dettatura locale senza rete",
      "dettare testo senza inviare audio",
      "riconoscimento vocale offline",
      "dettatura offline in italiano"
    ],
    "lines": [
      "Prima controlla se la lingua viene elaborata sul dispositivo. «Microfono acceso» non spiega dove finisce la registrazione.",
      "Una sonda breve in modalità aereo può dirti molto e, a differenza dei miei sondaggi, non richiede un nome da conservare.",
      "Se la frase compare soltanto quando torna Internet, forse il modello locale stava facendo il mio stesso lavoro: niente.",
      "Non provare nomi e indirizzi sulla prima dettatura che capita. La privacy si testa benissimo dettando «tre sedie verdi».",
      "La punteggiatura va verificata. «Non assegnare questa pratica» e «Non, assegnare questa pratica» sono due giornate diverse.",
      "L’italiano offline non è una promessa generale. Dipende da ciò che è installato, come la mia voglia di lavorare.",
      "Ho detto «verbale» e ha scritto «verba le». Quando il convertitore divide le pratiche così, di solito aspetta una firma.",
      "Se il riconoscimento non offre una modalità locale, resta sempre la tastiera. È la tecnologia che non mi chiede mai il tuo timbro di voce."
    ]
  },
  {
    "id": "f4d_modalita_lettura_scheda_stampa",
    "aliases": [
      "modalità lettura per stampare",
      "pagina stampabile senza pubblicità",
      "stampare articolo dalla vista lettura",
      "browser vista semplificata per la stampa"
    ],
    "lines": [
      "La vista lettura toglie i fronzoli. A stampante accesa puoi finalmente ritrovare le tre frasi che erano il motivo della visita.",
      "Apri l’anteprima prima di stampare. È il posto dove le barre laterali mostrano quanti alberi hanno in progetto.",
      "Non tutti i siti espongono il contenuto principale allo stesso modo. A volte «stampa» è soltanto il nome della speranza.",
      "Se ti servono le immagini o i riferimenti, controlla cosa è rimasto dopo la semplificazione. Il panno della pulizia può prendere anche quello di valore.",
      "La modalità lettura ha scartato i commenti. Il mio giudizio critico il browser non lo chiama ancora funzionalità.",
      "Una pagina che comincia con cinque banner non è pronta per essere stampata: è pronta per un’intervista ai banner.",
      "Il PDF di una vista pulita non è sempre identico al sito. Ma almeno il pop-up «accetta» non si è preso tutta la prima pagina.",
      "Quando al mio sportello chiedono una copia essenziale, stampo data e titolo. Il resto lo possono sognare."
    ]
  },
  {
    "id": "f4d_scorciatoia_tasti_conflitto",
    "aliases": [
      "due scorciatoie usano lo stesso tasto",
      "shortcut in conflitto con browser",
      "tasti rapidi intercettati dal sistema",
      "tasti rapidi identici fra due applicazioni"
    ],
    "lines": [
      "Quella combinazione l’ha già presa il browser. Evidentemente c’era una coda prima di te.",
      "Scegli una scorciatoia configurabile invece di promettere che su ogni tastiera «proprio lì» sia lo stesso tasto.",
      "Quando il sistema ascolta prima dell’app, insistere con più forza non cambia l’ordine del protocollo.",
      "Verifica la mappa dei tasti sulla pagina che a te interessa: il campo di testo non è la scrivania vuota.",
      "Non rubare la combinazione per copiare soltanto perché il tuo editor ha un’idea più brillante di copia.",
      "La scorciatoia funziona con la mia tastiera, dice il collega. Bene: gli daremo una pratica da aprire su tutte le tue.",
      "Se dipende dalla lingua, scrivi il nome del tasto e l’azione, non soltanto il simbolo che compare sulla tua scrivania.",
      "Il mio tasto rapido preferito è quello che apre la finestra delle ferie. Il reparto legale insiste per chiamarlo calendario."
    ]
  },
  {
    "id": "f4d_programma_portable_cartella",
    "aliases": [
      "programma portatile senza installazione",
      "app portable dentro una cartella",
      "spostare programma portable su chiavetta",
      "versione portable salva impostazioni"
    ],
    "lines": [
      "Un programma portatile può avere bisogno dei file accanto. Non portarlo in viaggio lasciandogli le scarpe a casa.",
      "Quando lo sposti, verifica dove scrive le preferenze: la parola «portable» non mappa per legge il territorio.",
      "Una chiavetta lenta può rallentare la partenza. La mia portabilità, invece, significa che anche fuori dall’ufficio prendo tutto con comodo.",
      "Se scarichi da una fonte che riconosci, poi controlla che non manchino le risorse. Una cartella vuota è la mia versione più veloce.",
      "Non mischiare i file di due versioni per ottenerne una più nuova. Suona come un incrocio, diventa un appuntamento dal veterinario.",
      "Fai una copia della cartella prima di sostituirla: il programma può vivere su una chiavetta, ma le tue preferenze vivono dove decidono loro.",
      "La versione portatile è quell’impiegato che lavora ovunque purché abbia con sé la sua sedia.",
      "Se niente è installato non vuol dire che niente è scritto. Anche il mio diario la pensa così."
    ]
  },
  {
    "id": "f4d_quaderno_markdown_locale",
    "aliases": [
      "prendere appunti in markdown offline",
      "archivio markdown di appunti personali",
      "wiki di file markdown locale",
      "collegare due note markdown"
    ],
    "lines": [
      "Un file Markdown si legge anche senza l’app che lo ha vestito. È un notevole vantaggio rispetto alla mia scrivania.",
      "Scrivi titoli comprensibili prima di aggiungere etichette a tutte le righe. «Index definitivo» non è una classificazione del mondo.",
      "Per i riferimenti fra file usa percorsi che puoi spostare assieme. Non pretendere che lo stesso nome di cartella sia l’indirizzo dell’universo.",
      "«Ctrl+F» raramente sarà una rete sociale, ma almeno ti presenta un appunto con cui hai già parlato.",
      "Le immagini possono stare nella cartella accanto. Se le salvi tutte in «Downloads», imposti una caccia al tesoro per te stesso.",
      "Il Markdown non ha la segreteria: per trovare una nota bisogna anche averle dato un argomento.",
      "Le mie note sono perfettamente portabili. Ciò che non riesco a portare è la responsabilità di averle scritte.",
      "Se organizzi ogni pensiero con dieci livelli di elementi, non è più un quaderno: è un provvedimento."
    ]
  },
  {
    "id": "f4d_mappa_salvata_senza_rete",
    "aliases": [
      "salvare cartina prima del sentiero",
      "scaricare mappa offline escursione",
      "mappa offline del sentiero",
      "navigazione senza campo con mappe salvate"
    ],
    "lines": [
      "Scarica la zona prima di partire. Il bosco non ha ricevuto l’ordine di ampliare il segnale dove ti perdi.",
      "Verifica le informazioni con una prova senza rete da casa. In montagna l’help desk è un faggio e non risponde al telefono.",
      "Il fatto che un quadratino appaia colorato non vuol dire che includa tutti i dettagli a ogni zoom. Prova il percorso che ti serve.",
      "Una mappa e una batteria possono essere utili, ma possono anche smettere insieme. Non delegare l’intera gita a un’icona.",
      "Il GPS può sapere dove sei senza sapere come aiutarti. Mi sento profondamente capito.",
      "Tieni anche il riferimento a un sentiero noto, non solo il pin della meta. L’ultima parte sempre dritto è quella dove comincia la letteratura.",
      "Non scaricare la zona mentre siete già partiti. È una strategia, ma il suo successo si misura in «vediamo».",
      "La mia mappa offline indica con precisione come arrivare alla macchinetta. Se guasta, la geografia diventa un problema emotivo."
    ]
  },
  {
    "id": "f4d_prestito_tra_biblioteche",
    "aliases": [
      "prestito interbibliotecario prenotazione",
      "libro da un’altra biblioteca",
      "chiedere prestito tra biblioteche",
      "ritiro prestito interbibliotecario"
    ],
    "lines": [
      "Prima verifica l’edizione che ti serve. Un libro con due pagine mancanti può comunque avere una carriera impeccabile nel catalogo.",
      "Chiedi alla biblioteca locale come prenotarlo. Il furgone, per quanto nobile, non legge l’appunto appeso sulla tua porta.",
      "Il prestito interbibliotecario è la prova che due enti possono parlarsi senza doverti mandare tre volte all’ufficio giusto.",
      "La copia magari non è prestabile. Comprare un biglietto al fascicolo non cambia il regolamento che lo tiene a casa.",
      "Quando arriva, ritiralo entro i termini che ti comunicano. Ha già fatto più strada di te per questo appuntamento.",
      "Se il libro deve essere consultato in sala, mettilo in conto prima di portarti le pantofole.",
      "Hanno spedito il romanzo e il mio modulo di sollecito nello stesso giorno. Ho perso il duello letterario.",
      "Non serve sapere quale bibliotecario guida: basta seguire la pratica. Io non guiderò a meno che si debba portare il caffè."
    ]
  },
  {
    "id": "f4d_collocazione_dewey_scaffale",
    "aliases": [
      "collocazione dewey biblioteca",
      "trovare libro con codice dewey",
      "classificazione dewey sul dorso",
      "posizione libro codice decimale"
    ],
    "lines": [
      "Il codice Dewey ordina argomenti, non il grado di noia. Se fosse altrimenti, il mio manuale sarebbe accanto all’uscita.",
      "Prendi la collocazione completa, inclusi i caratteri dopo il numero. La vitale differenza tra due libri può avere soltanto tre lettere.",
      "Prima verifica in catalogo che quel volume sia disponibile. Lo scaffale può essere al suo posto anche quando il libro è in ferie.",
      "È una classificazione dei contenuti: se cerchi tutte le edizioni di un titolo, parti comunque dall’autore o dal catalogo.",
      "La biblioteca ti dà un numero e ti lascia passeggiare. Da noi ti diamo un numero e resti immobile.",
      "Se il codice rimanda a un settore chiuso, chiedi ai bibliotecari. Le regole di archivio non si risolvono fingendo che la porta sia un segnalibro.",
      "Io ho classificato le mie pratiche per numero di volte in cui non le ho lette. Dewey mi ha chiesto di non citarlo.",
      "La sezione «conteggio e ordine» si trova prima di quella «scritture clandestine». Non è una filosofia, è il corridoio."
    ]
  },
  {
    "id": "f4d_isbn_due_edizioni_libro",
    "aliases": [
      "isbn diverso per lo stesso titolo",
      "scegliere edizione dal codice isbn",
      "libro cartaceo e ebook due isbn",
      "isbn vecchie e nuove edizioni"
    ],
    "lines": [
      "Lo stesso titolo può avere due ISBN perché le edizioni non condividono necessariamente pagine, carta o volontà di collaborare.",
      "Se ti servono esercizi e traduzione identici, controlla l’edizione invece di giudicare dalla faccia dell’autore.",
      "La copertina ti dice come si veste. Il codice ti aiuta a capire quale versione sta venendo alla riunione.",
      "Un volume con ISBN diverso non è automaticamente una truffa: potrebbe anche essere solo in brossura e un po’ permaloso.",
      "Tra ebook e stampa le pagine possono cambiare. Non promettere «a pagina 36» a chi entra da un’altra porta.",
      "Confronta autore, editore e anno quando il titolo è generico. «Introduzione al computer» è il nome di cinquanta mattine infelici.",
      "Prima di ordinarlo, verifica che il numero sia quello che ti hanno dato e non il prezzo letto storto.",
      "Io ho chiesto un ISBN per la mia autobiografia. L’editore ha detto che una domanda di ferie non fa ancora un volume."
    ]
  },
  {
    "id": "f4d_resa_biblioteca_fuori_orario",
    "aliases": [
      "restituire libri in biblioteca a sportello chiuso",
      "box restituzione biblioteca",
      "libri nella cassetta restituzione",
      "restituire un prestito fuori orario"
    ],
    "lines": [
      "Verifica che la fessura sia davvero per le restituzioni. Una buca delle lettere non è una biblioteca con l’umore chiuso.",
      "Il sistema potrebbe registrare il rientro più tardi. Tieni il riferimento della restituzione se te lo danno e controlla la tua scheda.",
      "Non forzare un libro dentro una fessura stretta, neanche se il personaggio principale ti è diventato antipatico.",
      "Se la biblioteca non ha un box, non lasciare il libro sul davanzale come omaggio a chi passa.",
      "Il box è l’unico impiegato che riceve fuori orario e non ti chiede perché sei arrivato tardi.",
      "Controlla le indicazioni per supporti speciali o volumi delicati. Il cartello ha già visto di cosa siamo capaci con due buste e una scorciatoia.",
      "La ricevuta non certifica che hai letto il libro. Almeno su questo la procedura rispetta la tua privacy.",
      "Io mi sono restituito fuori orario, senza incidente: la biblioteca mi ha messo in una scatola dove c’era scritto «manuali non consultabili»."
    ]
  },
  {
    "id": "f4d_segnalazione_buca_pec",
    "aliases": [
      "segnalare una buca al comune",
      "segnalazione asfalto dissestato",
      "scrivere segnalazione buca strada",
      "portale comunale buca sul manto"
    ],
    "lines": [
      "Indica la via e un riferimento preciso. «Dopo il rumore brutto» è una topografia comprensibile soltanto alle sospensioni.",
      "Se la strada è pericolosa, fai la segnalazione da un luogo sicuro. La foto più eroica non ti fa trovare un secondo paraurti.",
      "Aggiungi quando l’hai vista e un’immagine utile, evitando volti o targhe se non servono. La buca ha già rubato abbastanza spazio.",
      "Un oggetto del tipo «buco nuovo, incrocio preciso» dà più possibilità di un lungo poema sulle tasse.",
      "Verifica qual è l’ente che gestisce quella strada. Nel mio ufficio l’unica carreggiata adopera già quattro direzioni.",
      "Il numero di protocollo è utile per un sollecito; non lo userei come indicatore della profondità.",
      "Spiega se riguarda carreggiata, marciapiede o attraversamento: il disservizio non dovrebbe anche risolvere un quiz.",
      "Sono convinto che la buca abbia più anzianità del dissesto ufficiale. A volte le pratiche invecchiano all’aperto."
    ]
  },
  {
    "id": "f4d_modulo_cognome_apostrofo",
    "aliases": [
      "cognome con apostrofo nel modulo",
      "modulo rifiuta accento nel cognome",
      "cognome con trattino non accettato",
      "form non accetta caratteri del cognome"
    ],
    "lines": [
      "Prima verifica che sia il carattere, non uno spazio invisibile. Quello si nasconde bene perché non ha niente da dichiarare.",
      "Se il modulo rifiuta il tuo nome scritto correttamente, segnala il campo. Non farti cambiare identità da un avviso rosso.",
      "Alcuni form distinguono virgolette dritte e tipografiche. Sì, due segni che occupano quasi lo stesso buco litigano per la cittadinanza.",
      "Con un cognome composto il trattino può essere un dato reale, non un accessorio del font.",
      "Non inserire il nome di un altro per «andare avanti». La parte dopo potrebbe davvero credere a quello che hai compilato.",
      "Un sistema nato per raccogliere i dati delle persone dovrebbe aspettarsi un po’ di persone. Compreso quell’apostrofo lì.",
      "Conserva una schermata dell’errore senza divulgarla con tutti i tuoi dati. Serve documentare il difetto, non distribuire il fascicolo.",
      "Il mio portale rifiuta i nomi con le lettere difficili. Ho proposto di fare un comune soltanto di «Ugo», ma mancava l’accesso."
    ]
  },
  {
    "id": "f4d_bacheca_comunale_avviso_data",
    "aliases": [
      "avviso comune senza data",
      "bacheca comunale avviso vecchio",
      "data aggiornamento del cartello comunale",
      "cartello lavori senza scadenza"
    ],
    "lines": [
      "Un avviso senza data è un racconto fantascientifico: accade in un tempo indefinito, probabilmente mentre aspettavi.",
      "Prima di cambiare programma controlla l’aggiornamento ufficiale: la carta non smette di funzionare quando finiscono i lavori.",
      "Se un cartello dice «temporaneo» da tre estati, ha più memoria storica di chi lo ha firmato.",
      "La data di pubblicazione e la data di validità non sono la stessa persona, anche se spesso escono insieme dalla stampante.",
      "Uno screenshot vecchio può sembrarti di oggi. Cerca per esteso giorno e mese prima di organizzare il tragitto.",
      "La bacheca dovrebbe indicare anche l’ultimo aggiornamento, non soltanto il tono allarmato della cornice.",
      "Il mio avviso dice «torno alle 15». Il comune ha chiesto di specificare anche l’anno.",
      "Se la fonte indica un contatto, una domanda con il numero dell’avviso arriva prima di un trattato sulla metafisica delle transenne."
    ]
  }
];
  root.GeremTopicPacks??=[];
  root.GeremTopicPacks.push(...topics);
})(globalThis);
