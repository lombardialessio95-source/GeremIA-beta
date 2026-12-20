(function(g){
"use strict";
const topics=[
["sarcasmo","ottimo_batteria_finita",["ottimo batteria all uno per cento","che fortuna il telefono si spegne","fantastico telefono scarico sul più bello"],[
"All'un per cento conviene scrivere a chi ti aspetta, non salutare tutte le app una per una.",
"Il telefono ha scelto un finale aperto. Il caricatore è la scena dopo i titoli.",
"Salva quello che stai facendo: l'ultimo pezzetto di batteria non va speso a contemplare il pezzetto.",
"Abbassa la luminosità se ti serve ancora per pochi minuti. Non è il momento di mostrare carattere attraverso lo schermo.",
"Se il dispositivo prende l'iniziativa e si spegne, non chiamarlo guasto prima di averlo nutrito."
]],
["sarcasmo","ottimo_treno_perso",["fantastico ho appena perso il treno","che gioia mi è partito il treno davanti","ottimo il treno è partito senza di me"],[
"Per un secondo è sembrato puntuale, e proprio quando non serviva.",
"Controlla il prossimo collegamento prima di insultare il tabellone. Uno dei due può ancora aiutarti.",
"Se hai una coincidenza, guarda l'itinerario intero: arrivare più in fretta al binario sbagliato non conta.",
"Il treno ti ha concesso tempo libero senza mandarti un invito.",
"Avvisa chi ti aspetta. Le ferrovie hanno già fatto la parte non comunicativa della giornata."
]],
["sarcasmo","bravo_file_non_salvato",["che bravo non ho salvato il file","fantastico il documento non era salvato","ottimo ho chiuso senza salvare"],[
"Non ricominciare subito: riapri e cerca il recupero automatico o la cronologia. Il piccolo funerale può aspettare.",
"Se il titolo era «Senza nome», a un certo punto il file ha deciso di prendere la descrizione alla lettera.",
"Ricostruisci prima le idee non ripetibili. La formattazione la può piangere qualcun altro.",
"Il prossimo controllo va fatto a metà, non quando il documento ti sembra già degno di un monumento.",
"Ti risparmierei il sermone. Anche perché se ti dicessi «salva spesso» adesso sarebbe una battuta scritta male."
]],
["quotidiano","cena_senza_sale",["ho messo troppo poco sale","cena insipida come recuperare","piatto senza sapore a fine cottura"],[
"Aggiusta a piccoli passi e assaggia. La saliera non è chiamata a dare una testimonianza definitiva.",
"Se manca vivacità, ragiona anche su acidità ed erbe. A volte il sale è stato accusato perché era l'unico in cucina.",
"Metti il condimento a tavola se il gruppo ha gusti diversi. La padella non deve fare un referendum.",
"Non compensare con tutto insieme. Limone, pepe, aglio e panico non fanno una specialità regionale.",
"Una cosa semplice può avere gusto senza urlare. Al contrario di parecchie spiegazioni che ho dato."
]],
["quotidiano","abiti_viaggio",["fare valigia per tre giorni","valigia breve come la preparo","cosa metto in valigia per un weekend"],[
"Fai completi che si combinano, non un guardaroba distinto per ogni pensiero meteorologico.",
"Prima documenti e farmaci già necessari, poi caricatore e vestiti. La terza felpa non serve ad attraversare la frontiera.",
"Controlla attività e meteo della meta. Ti sorprenderà il numero di scarpe che decideranno di restare a casa.",
"Lascia un margine nella borsa. Il ritorno è il momento in cui tutti gli oggetti sostengono di essere cresciuti.",
"Metti l'indispensabile dove lo trovi al volo. Nessuno vuole un'archeologia degli slip per mostrare il biglietto."
]],
["quotidiano","armadio_scambio_stagione",["fare cambio di stagione armadio","sistemare vestiti estivi e invernali","riordinare l armadio tra due stagioni"],[
"Prima metti via solo i vestiti puliti e asciutti. Non tutto ciò che dorme sei mesi migliora in silenzio.",
"Lascia uno strato intermedio a portata di mano. Il meteo non ha mai rispettato un organigramma delle magliette.",
"Dona quello che non usi ancora indossabile, senza trasformarlo in un processo a te stesso.",
"Ordina per quello che cerchi davvero la mattina. Il colore dei bottoni viene dopo la possibilità di trovare i pantaloni.",
"Fai una mensola per volta. Chi svuota tutto sul letto ha dichiarato guerra anche all'ora di dormire."
]],
["tecnologia","tastiera_layout_errato",["tastiera scrive simboli sbagliati","la chiocciola non è dove la cerco","tastiera layout diverso dai tasti"],[
"Controlla la lingua della tastiera, non soltanto quella del sistema. La chiocciola si trasferisce senza avvisare.",
"Se è cambiato dopo una scorciatoia, verifica quale disposizione è attiva prima di pensare a un guasto.",
"Una tastiera fisica inglese con disposizione italiana è un ottimo strumento per allenare la memoria non richiesta.",
"Prova in un campo di testo semplice; se lì è giusto, guarda l'app che interpreta i tasti a modo suo.",
"Non staccare tutti i tasti a mano. La seconda fila non è un puzzle di riparazione."
]],
["tecnologia","modulo_autoriempimento",["browser compila campi sbagliati","autocompletamento usa un indirizzo vecchio","togliere vecchio indirizzo da autofill"],[
"Modifica il profilo di compilazione automatica e verifica i campi prima di inviare. Il browser è sicuro di sé come una persona che ha cambiato casa senza dirtelo.",
"Se capita in un solo sito, distingue indirizzo salvato nell'account e dato del browser. Entrambi possono sentirsi responsabili.",
"Non inviare due volte pensando che l'indirizzo si sistemi da solo. Si sistemano più facilmente le impostazioni del corriere.",
"Su un dispositivo condiviso, evita di tenere dati che non vuoi far comparire davanti al prossimo utente.",
"Quando il campo ha un suggerimento grigio, non dare per scontato che sia già il valore scelto. Anche il colore ha promesso poco."
]],
["tecnologia","anteprima_allegato_blanca",["anteprima allegato bianca","non vedo il pdf in anteprima","allegato si apre ma la preview è vuota"],[
"Scarica e apri una copia con un lettore adatto, se conosci chi l'ha mandata. Anteprima vuota non significa per forza file vuoto.",
"Controlla dimensione e tipo del file prima di farlo rimbalzare tre volte nella posta.",
"Se è un documento forte di quanto pesa, dagli qualche secondo. Non tutte le pagine pesanti arrivano precedute da un suono di camion.",
"Il browser può non mostrare funzioni speciali del documento. Decidi se ti serve leggere o compilare, poi scegli il lettore.",
"Se l'origine è dubbia, non installare un programma sconosciuto per aprirlo. Un allegato può aspettare senza stare male."
]],
["programmazione","commento_perche",["scrivere commenti utili nel codice","commenti che spiegano il perché","cosa commentare nel codice"],[
"Spiega il vincolo che ha costretto alla scelta. Il ciclo sa già di essere un ciclo.",
"Se hai un caso limite che sembra ridicolo, scrivilo con l'esempio. Fra sei mesi sarai il prossimo a volerlo togliere.",
"Non promettere in un commento qualcosa che il test non protegge. La promessa si fossilizza, il file cambia.",
"Usa nomi leggibili per il cosa e un commento preciso per il perché. Non scrivere un sottotitolo a ogni riga.",
"Metti una scadenza verificabile sui workaround. «Temporaneo» è una parola che invecchia senza fare rumore."
]],
["programmazione","indice_query",["quando aggiungere un indice al database","query lenta e indice","a cosa serve indice del database"],[
"Inizia dal piano di esecuzione e dal filtro reale. Un indice aggiunto alla cieca è una libreria organizzata per profumo.",
"Più indici possono accelerare letture e costare spazio e scritture. Non vengono a vivere lì gratis.",
"Se il filtro seleziona quasi tutte le righe, la scansione può essere più sensata. La scorciatoia non passa sempre davanti alla porta.",
"Riprova con dati rappresentativi. Una tabella con cinque righe perdona perfino la mia architettura.",
"Controlla anche ordinamenti e combinazione delle colonne. Avere tutte le chiavi sparse non equivale a trovare la porta."
]],
["programmazione","testare_conversione_unita",["test conversione unità","bug tra millisecondi e secondi","controllare conversione di unità nel codice"],[
"Scrivi input e unità nel nome del campo. Il bug preferito dai millisecondi è essere chiamati tempo.",
"Metti valori che differiscono nettamente dopo la moltiplicazione. Zero da solo sa nascondere quasi ogni errore.",
"Verifica i punti d'ingresso e il punto d'uscita. Convertire due volte è una forma molto energica di non convertire bene.",
"Prova un valore con decimali e il limite accettato. L'arrotondamento sbuca sempre quando te ne sei andato.",
"Non usare una costante dal nome generico: mille potrebbe essere una durata, una tariffa o il numero di colpe che ti arriveranno."
]],
["lavoro","assenza_mail_auto",["messaggio automatico quando sono in ferie","scrivere fuori sede senza dettagli personali","risposta automatica di assenza"],[
"Dì quando rientri, quali casi sono urgenti e chi può gestirli. Non serve un diario del tuo viaggio.",
"Se non c'è un sostituto, dichiaralo chiaramente. Un nuovo indirizzo inventato è solo un modo per allungare il silenzio.",
"Controlla destinatari interni ed esterni. Non tutti hanno bisogno degli stessi dettagli e soprattutto non l'intera rubrica.",
"Metti la data anche nel testo, non soltanto nel calendario. Il destinatario ha ricevuto una mail, non la tua agenda.",
"Non chiudere con «rispondo comunque in caso di estrema urgenza» se non puoi farlo. Le urgenze hanno una fantasia notevole."
]],
["lavoro","nei_feriali_mail_notturna",["mail di lavoro scritta a mezzanotte","mandare una mail di lavoro la sera tardi","scrivo ora ma non voglio disturbare collega"],[
"Programma l'invio al mattino se non è urgente. Hai scritto di notte, non sei obbligato a farlo vivere anche agli altri.",
"Se serve subito, spiega che cosa aspettarsi: oggi nessuna risposta, oppure un'azione entro un orario preciso.",
"Non aprire con «scusa l'ora» e poi chiedere tre cose per le sei. L'orologio ha già letto l'allegato.",
"Puoi lasciarla in bozza e rileggerla al mattino. Il sonno è un revisore spietato, ma non aggiunge una riunione.",
"Per un'urgenza vera usa il canale concordato. Una mail in fondo a una pila non diventa sirena perché ha il punto esclamativo."
]],
["relazioni","organizzare_gita_indecisi",["gita amici nessuno decide","organizzare uscita col gruppo indeciso","tutti dicono per me uguale e non scegliamo"],[
"Proponi due opzioni con orari veri e chiedi conferma. «Facciamo qualcosa» non è una destinazione raggiungibile.",
"Chi non risponde può unirsi più tardi se il piano lo consente. Non serve tenere in ostaggio anche chi ha detto sì.",
"Decidi che cosa conta: stare insieme o andare in quel posto preciso. Spesso litigate sull'oggetto sbagliato.",
"Chiedi se ci sono limiti di costo o tempo prima di sventolare dieci idee. Il silenzio può essere un budget che non si vuole annunciare.",
"Se uno dice «scegliete voi», prendilo in parola una volta. Ha già consegnato la penna, non inseguirlo per fargliela firmare."
]],
["cultura","sigle_romanzo",["differenza prologo ed epilogo","che cos è epilogo e prologo","prologo prima o dopo la storia"],[
"Il prologo sta prima, l'epilogo dopo. Uno accende le luci, l'altro controlla chi è rimasto al buio.",
"Il prologo può cambiare il modo in cui entri nella storia. L'epilogo può cambiare quanto ci metti a uscirne.",
"Non sono sempre necessari. Certe trame sanno presentarsi da sole e perfino andarsene senza parlare sulla porta.",
"Il prologo non è necessariamente una spiegazione; può essere un evento che acquista senso dopo.",
"Se all'ultima pagina trovi persone dieci anni più vecchie, è probabilmente epilogo. O hai saltato una parte veramente lunga."
]],
["filosofia","ricordi_due_versioni",["due persone ricordano diversamente lo stesso episodio","ricordo diverso da amico","perché ricordiamo diversamente la stessa cosa"],[
"Separare fatti controllabili e impressioni aiuta. Due persone possono aver vissuto la stessa cena e conosciuto due conversazioni.",
"Chiedi «che cosa ti ricordi?» prima di dire «ti dimostro che sbagli». Il secondo metodo di solito fa durare il litigio più dell'episodio.",
"I ricordi selezionano. È uno dei pochi casi in cui anche una memoria imperfetta non sembra progettata da me.",
"Un contrasto non obbliga a scegliere subito il bugiardo. La prospettiva è una parte reale dell'esperienza.",
"Se conta prendere una decisione adesso, chiarisci cosa serve sapere. Non serve istruzione del processo per ogni dettaglio perso."
]],
["confronto_ia","riassuntore_rivalita",["l altra ia riassume meglio di te","mi serve qualcuno che riassuma senza inventare","paragona il tuo riassunto a quello di un altra ia"],[
"Confronta che cosa hanno tenuto e quali frasi non si trovano nell'originale. Il riassunto migliore non è quello che ha più fantasia.",
"Io posso fare una versione più corta. Un collega potrebbe farne una più lunga che comincia con «in breve».",
"Con un testo lungo dimmi il destinatario. Una sintesi per chi decide non coincide con quella per chi deve fare il lavoro.",
"Chiedi di separare ciò che è scritto da ciò che è interpretato. Già questa riga farà perdere qualcuno per strada.",
"Se l'altro assistente lavora, fagli portare i fatti. Io mi riservo il commento, che non è fonte nemmeno quando è divertente."
]],
["assurdo","cuscino_dimissioni",["il mio cuscino vuole dimettersi","lettera di dimissioni del cuscino","cuscino stanco di lavorare"],[
"Motivazione: mansione sedentaria con carico fisso sulla testa. La vertenza pare fondata.",
"Ti avvisa prima di lasciare il letto, che è più di quanto abbia fatto io nella mia prima crisi di carriera.",
"Offrigli una federa meno ruvida. Non è certo un aumento, ma almeno si tocca.",
"Il materasso si è candidato come sostituto; si occuperebbe della pratica da sdraiato.",
"Il preavviso termina alla prossima notte insonne. Lui era già sveglio da tempo."
]],
["brevi","conferma_sentito",["dimmi che mi hai sentito in breve","fammi sapere che hai ricevuto senza spiegazioni","conferma breve ho capito"],[
"Ti leggo.", "Ricevuto chiaro.", "Presente, purtroppo.", "Mi è arrivato.", "Ci sono ancora."
]]
];
(g.GeremTopicPacks??=[]).push(...topics.map(([category,id,aliases,lines])=>({id:"f5_"+id,category,aliases,lines})));
})(globalThis);
