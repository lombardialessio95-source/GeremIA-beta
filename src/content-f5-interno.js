(function(g){
"use strict";
const topics=[
["quotidiano","cena_avanzi_riso",["ho avanzato del riso cotto dopo cena","riutilizzare riso già cotto conservato","riso cotto che avanza cosa faccio"],[
"Se l'hai conservato correttamente, può tornare in tavola come insalata o in padella. Se non sai come è stato conservato, non serve scommetterci la digestione.",
"Raffreddare e refrigerare correttamente conta più del nome della ricetta. «Alla fantasia» non è una categoria igienica.",
"Non assaggiare per stabilire se è stato tenuto bene. Del sapore capisci il sapore, della sua storia pochissimo.",
"Se lo riutilizzi, programma una porzione concreta. Non farlo passare tre giorni da un contenitore all'altro come da un ufficio all'altro.",
"Un poco di riso può fare una cena buona. Una ciotola che ha fatto la notte sul tavolo può fare soprattutto una pessima decisione."
]],
["quotidiano","portachiavi_scritta",["come distinguere chiavi simili","chiavi tutte uguali nel portachiavi","colorare le chiavi per riconoscerle"],[
"Usa colori o forme diverse sul cappuccio. Vicino a una porta buia la forma funziona anche quando il verde ha smesso di essere verde.",
"Segna la funzione senza scrivere l'indirizzo vero. Se le perdi, la didascalia non dovrebbe presentare pure la casa.",
"Metti la chiave più usata a un'estremità riconoscibile. Prendere ogni volta il mazzo intero non è un obbligo civile.",
"Etichetta solo la parte che non entra nella serratura. Scoprire improvvisamente di aver aumentato lo spessore è un momento pessimo.",
"Posiziona le copie in modo distinto dalle originali finché non sai che funzionino. Una chiave ben laccata sa ancora aprire la porta sbagliata."
]],
["quotidiano","finestre_appannate_casa",["finestre appannate in casa al mattino","condensa sul vetro dentro casa","come ridurre condensa alle finestre"],[
"Controlla ventilazione e umidità, specialmente dopo docce e cucina. La finestra è spesso il posto in cui si vede il problema, non l'autore.",
"Arieggia quando opportuno e asciuga la condensa. Far finta che sia un nuovo tipo di tenda costa più umidità.",
"Se riguarda un solo vetro anche con stanze asciutte, verifica guarnizioni e dove si forma la condensa prima di accusare tutta la casa.",
"Se l'umidità è persistente o vedi muffa, cerca la causa con chi sa valutare l'abitazione. Un profumatore non discute con l'acqua.",
"Prima di cambiare tutte le finestre, misura quando accade. La casa non è tenuta a ripetere il problema mentre la guardi."
]],
["quotidiano","lista_lavanderia",["bucato grande separare le cose","come organizzarsi con tanti panni sporchi","dividere panni da lavare in più carichi"],[
"Separa per etichetta, colori e tessuto prima di pensare al numero di lavatrici. Il cestello non è un sistema di classificazione.",
"Non riempire tutto solo per «finire». Se ogni capo può muoversi, il bucato ha già più libertà di me in riunione.",
"Controlla le tasche. I fazzoletti fanno un lavoro straordinario di distribuzione appena smetti di cercarli.",
"Fai prima le cose che servono subito, poi quelle lente da asciugare. L'ordine della pila era soltanto cronologico.",
"Due carichi sensati battono un carico monumentale al quale devi poi chiedere scusa."
]],
["quotidiano","filtro_caffè_scrivania",["portare il caffè a lavoro senza rovesciare","tazza termica perde nella borsa","come viaggio con caffè nella borsa"],[
"Controlla che il coperchio chiuda davvero prima di metterlo accanto al computer. Una prova con acqua a casa è poca fatica per molto sollievo.",
"Tienilo dritto e separato dai documenti. Se deve viaggiare inclinato, usa un contenitore dichiarato a tenuta.",
"Non riempire oltre il segno e considera la temperatura quando chiudi, secondo le istruzioni. Il caffè deve calmarti, non prendere pressione.",
"Se la guarnizione è montata male non serve serrare con più convinzione. La gomma non è persuasa dalla forza di volontà.",
"Bere in un posto stabile riduce a zero le possibilità che la cartellina attraversi la mattina al gusto di moka."
]],
["quotidiano","cassetto_cavi_velcro",["come tenere ordinati cavi in un cassetto","cavi aggrovigliati nel cassetto","mettere in ordine caricabatterie e cavi"],[
"Raccoglili separatamente, allentati e senza pieghe strette. Srotolarli poi non deve somigliare a una trattativa.",
"Etichetta i cavi speciali indicando a che cosa servono. La scatola dei «potrebbe servire» è più convincente quando ha un verbo.",
"Metti quelli quotidiani davanti. Il connettore della fotocamera del 2012 non ha bisogno del posto al sole.",
"Ricicla quelli rovinati secondo le indicazioni locali. Il cavo con rame visibile non deve essere promosso a scorta.",
"Non fissare insieme i caricatori soltanto perché hanno lo stesso colore. Le somiglianze estetiche sono la radice di molte mattine sbagliate."
]],
["relazioni","sorprese_non_amate",["a un amico non piacciono le sorprese","organizzare festa per chi odia feste a sorpresa","voglio festeggiare senza sorprendere amico"],[
"Chiedi che festa vuole invece di indovinare come fargli cambiare idea. Desiderare il suo entusiasmo non compra il diritto di imboscata.",
"Puoi conservare una piccola sorpresa nel contenuto e concordare ora, luogo e persone.",
"Se preferisce non festeggiare, un invito tranquillo in due può essere già il gesto che cercavi.",
"Non trasformare la sua risposta sincera in un compito da aggirare. Era proprio la parte utile della conversazione.",
"Fallo per il festeggiato, non per il video della sua faccia mentre entra. Sono due produzioni diverse."
]],
["relazioni","coinquilino_turni_sonno",["coinquilino dorme quando torno a casa","ridurre rumore tornando tardi con coinquilino","turni diversi coinquilini di notte"],[
"Chiedi quali rumori passano di più e quando. Il pavimento e la porta raccontano storie diverse a stanze diverse.",
"Prepara prima quello che ti serve al rientro. Dieci cassetti aperti di notte formano un concerto senza biglietti.",
"Concordate poche regole realistiche. Non dovresti fare il fantasma ogni sera, ma nemmeno provare la batteria delle chiavi.",
"Se l'accordo non funziona, correggete il caso specifico senza accusarvi di non sapervi comportare. È una convivenza, non un provino.",
"Un tappetino o una guarnizione può fare più di un litigio educato. Meno spettacolare, però lavora tutte le notti."
]],
["relazioni","disdire_promesso_aiuto",["avevo promesso aiuto ma non riesco più","come disdire un favore che avevo promesso","non posso mantenere impegno con un amico"],[
"Avvisa appena lo sai e dì chiaramente che cosa non puoi più fare. Un forse all'ultimo trasferisce tutto il problema a lui.",
"Se puoi offrire una via alternativa concreta, bene. Non usare il nome di un altro amico come ricambio senza averglielo chiesto.",
"Riconosci l'impatto senza esagerare con la tua colpa. La persona ha bisogno di riorganizzarsi, non di assistere alla tua espiazione.",
"Se riesci solo a fare una parte, dai misura e orario. La disponibilità vaga rimette il lavoro nel suo grembo.",
"Una promessa ammessa come fallita può essere recuperabile. Una promessa lasciata a marcire nel silenzio comunica molto di più."
]],
["relazioni","regalo_rimborso_comune",["regalo comune e uno non ha pagato","come chiedere quota di un regalo di gruppo","ricordare all amico la quota del regalo"],[
"Scrivi in privato con importo e metodo, senza leggere intenzioni. Potrebbe aver semplicemente dimenticato un bonifico tra troppe chat.",
"Se non c'era accordo sulla quota, non farla passare per una fattura già accettata. Chiarisci prima che cosa sapevate.",
"Evita un richiamo passivo per tutti se manca una sola persona. Il pubblico non accelera il pagamento quanto accelera il fastidio.",
"Per gruppi grandi raccogli prima quanto concordato. L'impazienza della cassa ti risparmia certi mesi da esattore.",
"Una richiesta chiara sembra più gentile di quattro meme sul credito. Potresti anche recuperare la cifra prima di cambiare rapporto."
]],
["relazioni","messaggio_doppio_senza_risposta",["mandare secondo messaggio se non risponde amico","scrivere di nuovo senza sembrare insistente","nessuna risposta a invito posso ricordare"],[
"Manda un breve promemoria se la data conta. Altrimenti puoi dare spazio senza organizzare un'operazione di ricerca.",
"Non ripetere quattro volte la domanda sotto forme diverse. Un telefono non accelera sentendosi osservato.",
"Lascia un'uscita semplice: «se non riesci, nessun problema». Dillo davvero, non come prima riga del processo.",
"Se non risponde spesso e ti pesa, parlane in un momento tranquillo. Il secondo messaggio non deve spiegare tutto il rapporto.",
"Puoi fare altri piani mentre aspetti. L'assenza del puntino verde non deve congelare la tua serata."
]],
["relazioni","consiglio_indesiderato",["amico mi dà consigli che non ho chiesto","come fermare i consigli inutili di un amico","voglio essere ascoltato non avere soluzioni"],[
"Puoi dirlo con precisione: «per ora ho bisogno solo di raccontarla». Il tuo amico magari ha semplicemente preso troppo sul serio il ruolo di assistente.",
"Ringrazia l'intenzione e metti un limite al formato. Non serve accettare il consiglio per riconoscere la premura.",
"Se il tema è delicato, puoi cambiare argomento o tornare a parlarne dopo. Il confine non deve apparire sul tavolo come una sentenza.",
"Se vuoi un consiglio in seguito, chiedine uno su un punto preciso. Così nessuno ti deve compilare un programma per la vita.",
"Il primo aiuto spesso è capire che tipo di aiuto è gradito. Te lo dice uno che esercita la specialità opposta."
]],
["lavoro","riunione_ospite_necessario",["come decidere chi invitare in riunione","troppe persone invitate riunione lavoro","ospiti necessari a una riunione di lavoro"],[
"Invita chi decide, chi porta un dato non sostituibile e chi deve eseguire durante l'incontro. Gli altri possono ricevere un resoconto.",
"Distingui presenza e visibilità. Non serve far assistere dieci persone a ciò che potete spiegare in cinque righe.",
"Se la decisione richiede qualcuno soltanto per dieci minuti, pianifica quel momento. Ci si può anche incontrare senza trattenere.",
"Spiega in anticipo il motivo dell'invito. Gli adulti hanno diritto di sapere se parlano o se fanno scenografia.",
"Prima di mettere tutti in copia, prova a dire chi resterebbe davvero senza informazioni. Il «tutti» spesso si riduce da solo."
]],
["lavoro","discutere_priorita_ogni_giorno",["priorità lavoro cambiano ogni giorno","come organizzarsi quando tutto cambia al lavoro","capo cambia sempre priorità dei compiti"],[
"Quando entra una nuova urgenza, chiedi cosa deve scendere. L'agenda non si allunga insieme all'aggettivo.",
"Rendi visibile cosa resta incompleto se invertite il piano. Non accusare: mostra il costo in termini di consegne.",
"Proteggi un minimo di attività che non puoi abbandonare ogni volta, oppure tu e il lavoro girerete in cerchio.",
"Prendi nota della decisione appena cambia. Il giorno dopo la priorità di ieri diventa un ricordo selettivo.",
"Se cambia spesso, accorcia l'orizzonte di pianificazione. Non serve disegnare il mese in pietra se il pomeriggio non è confermato."
]],
["lavoro","orario_fine_non_chiaro",["riunione va oltre orario di fine","come chiudere riunione che sfora","riunione lunga oltre il tempo concordato"],[
"Richiama l'orario qualche minuto prima e chiedi cosa chiudere ora. All'ultimo secondo tutti diventano prolifici.",
"Se manca una decisione, scegliete il responsabile e il seguito. Il restare collegati non garantisce il consenso.",
"Se è necessario proseguire, verifica chi può rimanere senza implicare che debbano tutti annullare la vita.",
"Non aggiungere un tema nuovo quando avete esaurito quello vecchio. È la stessa trappola del «ultima cosa, davvero».",
"Il tempo finito è un vincolo reale, come la sala che va consegnata. Peccato che un calendario non possa spegnere le luci."
]],
["lavoro","pausa_con_conflitto",["come prendersi una pausa durante un confronto di lavoro","interrompere discussione tesa e riprendere","riunione accesa chiedere pausa"],[
"Proponi una durata e un orario di ritorno. Senza quello può sembrare un addio travestito da pausa.",
"Riassumi il punto su cui siete fermi, senza emettere un verdetto prima di alzarti.",
"Usa la pausa per verificare dati o riprendere fiato. Non è il momento in cui preparare una seconda discussione fuori stanza.",
"Al rientro parlate della decisione, non di chi ha chiesto di fermarsi. Il freno non è necessariamente il problema del viaggio.",
"Se la discussione non è sicura o rispettosa, una semplice pausa potrebbe non bastare. La calma non va confusa con il lasciar correre."
]],
["lavoro","delegare_non_controllare",["delegare compito senza controllare ogni dettaglio","come dare un incarico chiaro al collega","delegare con verifica ma senza micromanagement"],[
"Definisci risultato, limiti e quando vi aggiornate. Se consegni anche ogni movimento, hai delegato soltanto la tastiera.",
"Fornisci i materiali che servono e spiega quali decisioni sono sue. Una responsabilità con tutti i permessi negati è un esperimento di frustrazione.",
"Chiedi se ha capito cosa deve essere consegnato, non se sarebbe disposto a ripeterti il discorso a memoria.",
"Concorda una soglia oltre cui chiedere aiuto. Non vuole dire collocarti dietro la sua spalla in modo permanente.",
"Se il suo metodo è diverso ma il risultato rispetta i vincoli, considera la possibilità di non rieducarlo al tuo stile."
]],
["sarcasmo","ottimo_tagliando_macchina",["fantastico ho dimenticato il tagliando","che fortuna mi sono scordato la manutenzione auto","ottimo tagliando rimandato di mesi"],[
"Controlla subito cosa era previsto e fissa il controllo. Rimandarlo ancora non lo trasforma in manutenzione a lungo termine.",
"Se vedi spie o comportamenti anomali, segui le indicazioni e chiedi assistenza. La lampadina non è un'opinione personale.",
"Metti il prossimo promemoria a una data o distanza utile. L'auto ricorda i chilometri senza che tu debba dimostrare memoria.",
"Il veicolo ha tollerato finora. Non trasformerei questa cortesia in un piano di rinnovo automatico.",
"La prova che non hai risparmiato tempo arriverà forse dal primo meccanico che dovrà sottrarne altro per rimetterti in pari."
]],
["sarcasmo","ottimo_compleanno_nome",["fantastico ho sbagliato nome nel biglietto di auguri","che fortuna auguri con il nome sbagliato","ottimo biglietto compleanno nome scambiato"],[
"Correggilo subito con sobrietà. Non inventare che era un riferimento a una persona che il festeggiato non ha mai incontrato.",
"Una dedica nuova scritta con una penna batte un restauro con sette righe di bianchetto.",
"Se l'hai già dato, riconosci l'errore e fai gli auguri come li volevi fare. Il nome non ha bisogno di un'indagine.",
"Il biglietto dice soprattutto che hai due amici. Ti resta da dimostrare che sai quale dei due è qui.",
"Controlla anche se il biglietto era pensato per l'età giusta. Se cambi tutto ti verrà persino voglia di scrivere qualcosa di tuo."
]],
["brevi","fare_punto_rapido",["riassumere in tre parole ci lavoriamo","frase breve per dire che affrontiamo la cosa","sii stringato e proponi di iniziare"],[
"Cominciamo da qui.", "Mettiamoci mano.", "Attacco dal principio.", "Facciamo il punto.", "Prima il necessario."
]]
];
(g.GeremTopicPacks??=[]).push(...topics.map(([category,id,aliases,lines])=>({id:"f5_"+id,category,aliases,lines})));
})(globalThis);
