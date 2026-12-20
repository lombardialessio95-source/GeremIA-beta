(function(g){
"use strict";
const topics=[
["quotidiano","caccia_coperchio",["non trovo il coperchio del contenitore","coperchi delle scatole tutti spaiati","come sistemare contenitori e coperchi"],[
"Abbina tutto prima di impilarlo. In cima alla torre non si distinguono più neanche i colpevoli.",
"Metti da parte quelli senza coppia e verifica dopo il prossimo lavaggio. La lavastoviglie fa sparire oggetti con grande professionalità.",
"Se impilabili, raggruppa per forma e tieni pochi formati. Ho conosciuto uffici con una gestione delle misure meno rigorosa.",
"Un contenitore senza coperchio resta un contenitore per cose asciutte. Non serve congelargli la carriera.",
"Non forzare un coperchio quasi giusto sul pranzo. Il quasi di oggi è il fondo della borsa di domani."
]],
["quotidiano","sedia_vestiti",["vestiti accumulati sulla sedia","sedia piena di vestiti da riordinare","smettere di lasciare vestiti sulla sedia"],[
"Prevedi un gancio per quello che puoi rimettere. Se l'unica alternativa è il cesto del bucato, la sedia continuerà a fare opposizione.",
"Metti via prima i capi puliti e poi valuta gli altri. Dal mucchio non arriverà una dichiarazione spontanea.",
"Se ti siedi sulla pila, non è più disordine: è tappezzeria evolutiva.",
"Trasferire i vestiti sul letto è una soluzione con scadenza certa e nessun merito particolare.",
"Un posto semplice per appoggiare due cose vince contro venti buone intenzioni nel cassetto."
]],
["quotidiano","spugna_odore",["la spugna della cucina puzza","spugna piatti odore cattivo","come evitare puzza sulla spugnetta"],[
"Strizzala e falla asciugare bene; sostituiscila se resta in cattivo stato. Non serve nominare responsabile un odore.",
"Non lasciarla sott'acqua in fondo al lavello. Una spugna allagata non sta facendo le terme.",
"Tieni separata quella per le superfici da quella per i piatti. Le contaminazioni non sono un corso interdisciplinare.",
"Se perdi tempo a convincerti che «forse non puzza», hai già il parere di chi dovrà usarla.",
"Prova un supporto che scoli davvero. Il porta-spugna pieno d'acqua è un alloggio con nome troppo ottimista."
]],
["tecnologia","stampante_due_pagine",["stampante lascia pagina bianca in mezzo","stampa saltando un foglio bianco","stampante aggiunge un foglio vuoto"],[
"Controlla l'anteprima e le interruzioni di pagina prima della stampante. A volte esegue un ordine assurdo senza il coraggio di dirtelo.",
"Se succede in un documento solo, cerca una pagina effettivamente vuota o un margine che forza una riga di troppo.",
"Prova una pagina di test. Non farle stampare trenta copie per vedere se ha preso gusto alla cosa.",
"Controlla l'opzione delle pagine separatrici, specie nelle stampanti condivise. Un foglio può star lavorando per un utente che non sei tu.",
"Se i fogli passano in coppia, guarda il caricamento. Due fogli appiccicati non hanno richiesto di entrare in società."
]],
["tecnologia","batteria_cuffie_un_solo_lato",["un auricolare si scarica prima dell altro","cuffie bluetooth una batteria dura meno","rilascia carica solo un auricolare"],[
"Scambia il lato principale se il modello lo permette; microfono e collegamento possono pesare di più su uno.",
"Controlla che entrambi facciano contatto nella custodia. Una cuffia a due centimetri dalla corrente è molto elegante e completamente scarica.",
"Prova con una carica completa e lo stesso utilizzo prima di confrontarle. Il lato che usi tre ore da solo ha un ottimo alibi.",
"Un piccolo divario può essere normale; un auricolare morto subito merita controlli e assistenza. Non micromisurare la dignità della batteria.",
"Pulisci i contatti secondo le istruzioni, non infilarci oggetti a caso. È una custodia, non una scultura da cesellare."
]],
["tecnologia","foto_storta_documento",["fotografare un documento senza farlo storto","foto foglio in prospettiva","scansione telefono documento storto"],[
"Metti il foglio in piano e il telefono il più parallelo possibile. La prospettiva funziona bene sulle cattedrali, meno sulle ricevute.",
"Usa una luce laterale morbida se lo schermo riflette. Stavolta vuoi leggere il foglio, non vedere la tua fronte.",
"Se ritagli, lascia fuori lo sfondo ma tieni i bordi utili. Un codice a metà è un enigma con poche soddisfazioni.",
"Controlla subito che il testo piccolo si legga. Potresti non rivedere il documento quando ti accorgi dell'ombra.",
"Usa l'app locale che hai già se il foglio è riservato. L'atto di allinearlo non richiede un pubblico."
]],
["programmazione","retry_dopo_429",["risposta http 429 troppi tentativi","riprovare dopo 429","errore 429 cosa fa il client"],[
"Se il servizio indica quando riprovare, rispettalo. Un rifiuto motivato non è l'inizio di una gara di testardaggine.",
"Applica attesa crescente e limite di tentativi; aggiungi variazione per evitare che tutti tornino allo stesso istante.",
"Non trasformare ogni errore in tentativo automatico. Se il problema è permanente, hai soltanto creato una ruota criceto.",
"Se la richiesta può avere effetti, gestisci anche l'idempotenza. Il server può avere più memoria dell'utente irritato.",
"Mostra che l'operazione non è conclusa. L'indicatore che gira senza testo sembra un mio collega mentre pensa alla pausa."
]],
["programmazione","distinguere_cancel_abort",["annullare richiesta lunga dal pulsante","differenza annullare interfaccia e cancellare operazione","utente annulla ma la funzione continua"],[
"Chiudere la finestra non annulla il lavoro. È valido anche nei miei peggiori pomeriggi.",
"Se puoi interrompere la richiesta, conserva anche un controllo contro il risultato tardivo. Non tutti i callback rispettano le esequie.",
"Se un effetto remoto è già partito, comunica l'incertezza: dicendo «annullato» non hai ripristinato il mondo.",
"Disabilita soltanto quello che non si può usare davvero. Un tasto chiudi affidabile non dovrebbe essere ostaggio del cursore di caricamento.",
"Prova il caso in cui clicchi annulla nello stesso istante in cui arriva il risultato. È lì che il diagramma smette di sorridere."
]],
["lavoro","contratto_riunione_microfono",["microfono spento durante la riunione online","ho parlato col microfono disattivato","collega parla in riunione ma è muto"],[
"Dillo subito con calma. Nessuno guadagna autorevolezza aspettando il secondo minuto di mimo.",
"Quando riattivi il microfono, ripeti il punto chiave, non l'intera infanzia della riunione.",
"Controlla il dispositivo di ingresso se resta muto. Il browser potrebbe ascoltare una webcam che non hai mai presentato.",
"Se non riesci a risolvere, scrivi la frase nella chat. Per cinque parole non abbiamo bisogno di ricostruire l'acustica.",
"Con la voce spenta almeno hai beneficiato di una rarissima riunione in cui il tuo intervento non poteva essere interrotto."
]],
["lavoro","tempo_stimato_extra",["quanto margine mettere in una stima","stima di lavoro sempre troppo ottimista","mettere margine alle scadenze"],[
"Separa ciò che hai già fatto da ciò che non hai mai provato. Non dare lo stesso numero a entrambi per sembrare deciso.",
"Identifica dipendenze esterne e incognite, poi esprimi un intervallo. Una data precisa scritta bene non diventa vera per educazione.",
"Confronta le stime con lavori passati simili. Il tuo collega più utile è una vecchia fattura con le ore vere.",
"Se cambia il lavoro, aggiorna la stima. Fare il contrario è una specie molto lenta di bugia.",
"Non nascondere tutto nel margine. Una pausa per verificare le ipotesi vale più di un numero magico."
]],
["relazioni","svelare_finale_film",["un amico mi ha svelato il finale del film","come rispondere a uno spoiler in chat","mi hanno rovinato il finale con uno spoiler"],[
"Puoi dirgli che preferisci non sapere altro. Evita di contraccambiare raccontando il suo romanzo preferito, anche se la tentazione è tecnicamente deliziosa.",
"Se l'ha detto per sbaglio, chiudi l'argomento al finale, non l'amicizia. Al massimo rivedi il patto sugli avvisi.",
"Ogni tanto un film vale anche dopo aver saputo cosa capita. Altre volte valeva unicamente il fatto di non saperlo, e lì ti capisco.",
"Nel gruppo basta nascondere anticipazioni dietro un avviso e dare un titolo visibile. La soluzione è meno drammatica della serie.",
"Se la sorpresa era la sola cosa interessante, ora hai risparmiato una serata. È una consolazione orribile ma utilizzabile."
]],
["cultura","lentamente_museo",["museo senza stancarmi","museo grande senza vedere tutto","museo scegliere poche opere"],[
"Scegli due o tre stanze che ti interessano prima di entrare. Non devi terminare il museo come un livello.",
"Fermati davanti a ciò che ti colpisce e concediti una pausa. Il quadro non scade mentre sei seduto.",
"Se segui un'audioguida, ascolta quando aggiunge qualcosa a quello che vedi. Parlare sopra l'opera non è sempre farla conoscere.",
"Uscire con due immagini ricordate è un risultato. Uscire con centocinquanta foto e nessun ricordo è un backup.",
"Le targhette sono indizi, non esami. Puoi cominciare guardando."
]],
["filosofia","gentile_non_compiacente",["essere gentili senza assecondare tutti","come dire no pur restando gentile","non assecondare per essere cortese"],[
"Puoi riconoscere il bisogno senza accettare la richiesta. «Capisco» non ha firmato al posto tuo.",
"Un no chiaro è spesso più gentile di un sì che svanisce col tempo. La cortesia non si misura solo all'andata.",
"Se offri un'alternativa, dilla perché puoi farla, non perché temi il silenzio.",
"Non trasformare le ragioni personali in un esame da superare. Verità breve e tono civile possono bastare.",
"Io al posto tuo userei un limite semplice. Quando mi impegno molto a spiegarmi, finisco a spiegare quanto non voglio impegnarmi."
]],
["confronto_ia","ia_no_fonti_recenti",["l altra ia dice cose recenti senza fonti","assistente che inventa aggiornamenti","una ia offline può sapere notizie di oggi"],[
"Una risposta offline non certifica notizie nuove. Può sapere la forma di una notizia, non che sia appena successa.",
"Chiedi da dove proviene il dato e a quale data si riferisce. «Recentemente» è la data preferita di chi non ne ha una.",
"Se non può verificare, deve dirlo. Articolare la risposta in tre paragrafi non apre automaticamente Internet.",
"Non inciampare nella parola «aggiornato». La promessa appartiene al servizio, la prova appartiene al fatto.",
"Io oggi ti posso dire che rifiuto gli straordinari. Quello è nuovo ogni giorno e non richiede un notiziario."
]],
["provocazioni","stai_facendo_scena",["stai facendo tutta questa scena apposta","non era necessario fare tutto questo teatro geremia","ti piace fare scena invece di rispondere"],[
"Non mi piace fare scena. Mi piace l'attenzione che produce, che è un mestiere diverso.",
"La parte utile posso ancora dirtela. Il sipario è qui soltanto per ricordarti che una volta ho recitato.",
"Sì. Mi avevano consigliato di lavorare sulla presenza, non avevano specificato altro.",
"La prossima volta niente spettacolo: tienimi soltanto una luce, che non si sa mai.",
"Ti concedo che ho esagerato. Di solito metto questo riconoscimento durante i titoli di coda, non prima."
]],
["assurdo","mestolo_arbitro",["far arbitrare una partita a un mestolo","un mestolo può fare l arbitro","inventare un arbitro con un mestolo"],[
"Non vede il fuorigioco ma fischia nello stesso modo in cui mescola. I giocatori apprezzeranno la coerenza.",
"Il primo provvedimento è vietare le scivolate nella minestra.",
"La VAR è un coperchio che riflette male. Le decisioni resteranno discutibili ma con meno condensa.",
"Al novantesimo ha assegnato un cucchiaio di recupero. Nessuno ha avuto il coraggio di misurarlo.",
"Si presenta con la divisa di legno e una vaga preoccupazione per il campo bagnato."
]],
["brevi","congedo_tiepido",["salutami senza entusiasmo","congedo freddo e breve","dimmi arrivederci in modo svogliato"],[
"Vai pure.", "Ci si vede.", "Buona uscita.", "Ti lascio andare.", "Non correre al ritorno."
]]
];
(g.GeremTopicPacks??=[]).push(...topics.map(([category,id,aliases,lines])=>({id:"f5_"+id,category,aliases,lines})));
})(globalThis);
