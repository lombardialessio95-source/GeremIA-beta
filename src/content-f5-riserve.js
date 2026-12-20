(function(g){
  "use strict";
  const topics=[
    ["quotidiano","cena_avanzi",["cena con quello che avanza","fare cena con gli avanzi","cosa cucino con gli avanzi"],[
      "Metti sul tavolo gli avanzi che sono stati conservati bene. Poi scegli una base: del riso per legarli, non un discorso motivazionale.",
      "Scegli un piatto che accetti gli errori. La frittata ha perdonato interi frigoriferi.",
      "Non buttare dentro tutto per rispetto dell'ambiente. Anche un piatto ha diritto a dei confini.",
      "Se hai poco tempo, scalda una cosa e accompagna con una fredda. Non devi dimostrare niente a un pomodoro.",
      "Per una volta nessun ingrediente è protagonista. Il più vecchio apre le danze."
    ]],
    ["quotidiano","spesa_affamato",["fare la spesa quando ho fame","spesa al supermercato a stomaco vuoto","compro troppo se ho fame"],[
      "Mangia qualcosa prima o fatti una lista. Entrare affamati equivale a fare tre giorni di spesa mentre decidi cosa mangiare subito.",
      "Stabilisci un extra autorizzato. Altrimenti la fame chiamerà «necessità» una famiglia intera di biscotti.",
      "La corsia degli snack non è un suggerimento dell'universo. È una disposizione commerciale molto ben illuminata.",
      "Se il cesto contiene solamente cose da sgranocchiare, considera anche l'ipotesi di una cena.",
      "Porta la lista in alto sul telefono. La fame scrive rapido, ma per ora non può modificarti le note."
    ]],
    ["quotidiano","chiavi_smar",["non trovo le chiavi di casa","dove avrò messo le chiavi","ho perso le chiavi in casa"],[
      "Rifai l'ultimo ingresso con calma. Spesso le chiavi restano nel posto dove hai finito le mani.",
      "Guarda dentro la borsa che non usi mai. La memoria ha appena detto «impossibile»: è il nostro principale sospettato.",
      "Guarda le tasche prima di accusare il tavolo. Una felpa sa tacere meglio di me.",
      "Se hai aperto anche una busta, controlla il posto dove l'hai appoggiata. La casa non ha spostato le chiavi per ravvivare il pomeriggio.",
      "Inizia vicino alla porta, poi fai una stanza alla volta. Il giro in tondo dà l'impressione di cercare, il che non è la stessa cosa."
    ]],
    ["quotidiano","ombrello_gocciolante",["ombrello bagnato all ingresso","dove metto l ombrello bagnato","far asciugare un ombrello in casa"],[
      "Prima fallo sgocciolare in un posto lavabile. Aprirlo in mezzo alla sala è un sistema per dare la pioggia anche a chi è rimasto a casa.",
      "Una vaschetta bassa prende le gocce meglio del tappeto. Il tappeto, però, non presenta subito un reclamo.",
      "Non infilarlo umido nell'armadio: i cappotti non hanno colpa se fuori è dicembre.",
      "Asciugalo solo quando puoi lasciarlo aperto in sicurezza. Il corridoio buio non è un luogo sicuro per un riccio di metallo.",
      "La pioggia finisce alla porta solo sulla carta. Nella pratica la stai trasportando con un manico."
    ]],
    ["quotidiano","ristorante_senza_menu",["arrivare al ristorante senza guardare il menu","non so cosa scegliere al ristorante","ordinare quando il menu è lunghissimo"],[
      "Chiedi cosa fanno meglio. È raramente la pagina che va dalla pizza al sushi passando per l'antica Grecia.",
      "Parti da ciò che non vuoi. Ho costruito la mia intera carriera su questo criterio.",
      "Scegli un ingrediente che ti piace e cerca il piatto dove si riconosce. Non partecipi a un concorso di coraggio.",
      "Se vuoi farti sorprendere chiedi un consiglio preciso, non «che mi dice?». Il cameriere non è il tuo quiz vivente.",
      "Non leggere ad alta voce tutto il menu per guadagnare tempo. Chi ti accompagna è venuto a mangiare, non alla radio."
    ]],
    ["tecnologia","blocco_rotazione",["telefono non ruota lo schermo","lo schermo resta verticale anche se giro il telefono","rotazione automatica non funziona"],[
      "Controlla il blocco rotazione, poi prova un'altra app. Alcune schermate non ruotano e non perdono tempo a chiederti come ti senti.",
      "Tenerlo piatto sul tavolo e ruotarlo lì è spesso ambiguo. Inclinalo: anche il sensore vuole un indizio.",
      "Se succede in un'app sola, non resettare il telefono per una pagina che ha deciso di stare in piedi.",
      "Prima di riavviare, guarda l'icona della rotazione. Due tocchi possono evitarti il rituale della resurrezione.",
      "Se la rotazione si blocca in tutte le app, controlla impostazioni e aggiornamenti. Agitarlo non è una categoria di diagnosi."
    ]],
    ["tecnologia","doppia_notifica",["notifiche doppie per la stessa posta","lo stesso messaggio notifica due volte","notifiche email duplicate"],[
      "Controlla quale app firma ciascuna notifica. Magari sono entrambe convinte di essere l'unica che legge la posta.",
      "Se una copia viene dal browser e una dall'app, disattiva solo quella che non usi. La posta non si offenderà.",
      "Anche due account collegati alla stessa casella possono fare il coro. Un soprano basta.",
      "Messaggio unico in arrivo, due avvisi: non aprire un caso di clonazione finché non hai controllato le icone.",
      "Non silenziare tutto il telefono per un'app rumorosa. Sarebbe come cambiare cucina perché scatta il timer."
    ]],
    ["tecnologia","foto_ridotta_messaggistica",["la chat rovina la qualità delle foto","mandare foto senza perdere qualità","foto compressa dopo invio"],[
      "Inviala come file se la piattaforma lo permette. La foto smette di dover entrare nella taglia della conversazione.",
      "Controlla le dimensioni in pixel prima e dopo. Lo zoom è un test emotivo; il numero è almeno misurabile.",
      "L'opzione alta qualità può ancora comprimere. La scritta non ha firmato un patto con i pixel.",
      "Se ti serve per stampare, conserva l'originale e mandalo senza conversione quando possibile. La chat non è un archivio fotografico.",
      "La miniatura sgranata potrebbe non essere il file arrivato. Scaricalo prima di celebrare il funerale del dettaglio."
    ]],
    ["tecnologia","backup_vuoto",["backup apparentemente vuoto","il file di backup pesa zero","export salvato ma file vuoto"],[
      "Non cancellare l'originale. Zero byte è una stima abbastanza precisa di quanta fiducia dovresti avere.",
      "Ripeti l'esportazione su un percorso con spazio e permessi; prima guarda se l'app dichiara di aver finito.",
      "Prova il ripristino su una copia separata. Il pulsante «esporta» non è una prova di ritorno.",
      "Un nome convincente non sostituisce un contenuto. Ho provato a farlo valere anche per il mio curriculum.",
      "Controlla estensione e dimensione vera del file. Il sistema può mostrare una bella icona pure a un contenitore vuoto."
    ]],
    ["tecnologia","hdmi_senza_audio",["hdmi video ma niente audio","televisore hdmi immagine senza suono","hdmi non passa l audio"],[
      "Scegli il televisore come uscita audio sul computer. A volte l'immagine parte e l'altoparlante non riceve il biglietto.",
      "Verifica che il monitor abbia altoparlanti, non soltanto un disegno di una cassa nel menu.",
      "Controlla volume e sorgente su entrambi i dispositivi. Due tasti mute fanno un eccellente silenzio collaborativo.",
      "Se in mezzo c'è un adattatore, provalo dopo aver escluso impostazioni e televisore. Non è automaticamente colpevole, è solo molto sospetto.",
      "Prova un'altra applicazione. Se il film tace ma il test audio no, hai già ristretto il problema senza comprare cavi."
    ]],
    ["programmazione","null_contro_zero",["differenza tra null e zero nel codice","zero non è null","evitare di confondere null con zero"],[
      "Zero è una misura. Null dice che per quella misura non hai un valore. Se li unisci, l'ignoranza comincia a entrare nelle medie.",
      "Non usare un controllo generico di verità se zero è ammesso. Zero non ha violato nessuna regola, lascialo in pace.",
      "Scrivi due test distinti: uno con quantità zero, uno senza quantità. Se passano per caso dallo stesso ramo lo scopri oggi, non dal cliente.",
      "Il dato mancante non equivale a un magazzino esaurito. Il primo chiede informazioni; il secondo chiede un ordine.",
      "Dai un significato preciso a null nello schema. Altrimenti il valore più piccolo sarà anche quello con la biografia più complicata."
    ]],
    ["programmazione","ordinamento_stabile",["cos è ordinamento stabile","perché serve un ordinamento stabile","ordinamento mantiene ordine dei pari"],[
      "Tra elementi con la stessa chiave conserva l'ordine di partenza. I pareggi non devono diventare un rimescolamento.",
      "Se hai già ordinato le persone per nome e poi ordini stabilmente per reparto, dentro ogni reparto resta l'ordine per nome.",
      "Non significa che la lista non si muove. Significa che i pari non si scavalcano: concetto che una coda al supermercato considera medievale.",
      "Metti due elementi con chiave identica ma etichetta diversa nel test. Altrimenti a occhio non distingui una permutazione.",
      "Se vuoi un pareggio risolto sempre nello stesso modo a prescindere dall'input, aggiungi una chiave esplicita. Stabilità e spareggio non sono gemelli."
    ]],
    ["programmazione","idempotenza_richiesta",["cosa vuol dire richiesta idempotente","idempotenza dell operazione","ripetere richiesta senza duplicare effetti"],[
      "Ripeterla lascia lo stesso effetto che farla una volta. «Metti in pausa» va bene; «inverti lo stato» già sembra una pessima idea.",
      "La risposta può cambiare senza che cambi l'effetto sullo stato. Il secondo clic non deve però addebitare una seconda volta.",
      "Se deduplichi per identificativo, definisci anche che cosa succede se qualcuno riusa lo stesso identificativo con dati diversi.",
      "Il caso interessante è completata ma risposta persa. Per l'utente sembra un mancato colpo, per il sistema il bersaglio è già per terra.",
      "Conserva l'esito insieme alla mutazione per quanto possibile. Un registro scritto a parte ha un modo molto umano di arrivare in ritardo."
    ]],
    ["programmazione","debounce_ricerca",["usare debounce nella ricerca","debounce della casella di ricerca","eseguire la ricerca dopo che smetto di digitare"],[
      "Aspetta un breve intervallo dall'ultimo tasto e poi cerca. Il primo carattere non è un contratto.",
      "Anche con debounce proteggiti dalle risposte vecchie: una ricerca lenta può tornare dopo quella nuova. Il tempo è maleducato.",
      "Vale per suggerimenti mentre scrivi, non per ignorare un Invio esplicito senza motivo.",
      "Se il campo si svuota annulla l'attesa e il risultato pendente. Nessuno vuole che una ricerca cancellata torni per farsi notare.",
      "Il debounce è una sedia data all'ultimo evento. Non cura da solo il sovraffollamento della stanza."
    ]],
    ["lavoro","scadenza_negoziabile",["dire che non rispetto una scadenza","negoziare la data di consegna","chiedere più tempo per consegnare"],[
      "Avvisa presto e proponi una data concreta. Il ritardo non migliora in botte.",
      "Se puoi separare la consegna in parti utili, proponilo. Un pezzo funzionante batte cinque promesse incollate assieme.",
      "Dì cosa ferma il lavoro e cosa è terminato. Non trasformare due giorni di ritardo in un romanzo sulle origini dell'azienda.",
      "Se la data è fissa, chiedi quale parte tagliare. Non puoi negoziare con il calendario, ma a volte puoi negoziare con il perimetro.",
      "Chi aspetta il risultato ha bisogno di organizzarsi. Il tuo senso di colpa non conta come piano alternativo."
    ]],
    ["lavoro","riunione_senza_verbale",["nessuno ricorda cosa abbiamo deciso in riunione","decisioni di riunione senza verbale","riassumere chi fa cosa dopo la riunione"],[
      "Manda tre cose: decisione, responsabile, data. Se mancano tutte e tre avete prodotto soprattutto riscaldamento.",
      "Scrivi le questioni aperte separatamente. La memoria della riunione diventa molto ottimista a ora di pranzo.",
      "Non chiedere a tutti di approvare ogni virgola. Chiedi correzioni sui fatti e sugli impegni presi.",
      "Specificare chi fa cosa non è diffidenza. È impedire che il compito cada tra due sedie occupate.",
      "Se chiudi il resoconto con «si procederà», indovina chi l'ha ereditato: nessuno."
    ]],
    ["relazioni","restituire_prestito_affetto",["restituire un libro prestato dopo mesi","come ridare un libro dopo tanto","ho dimenticato un libro che mi hanno prestato"],[
      "Ridaglielo e dì che hai tardato. Per risarcire il tempo non è necessario prenderne in prestito un altro.",
      "Se lo hai rovinato, offriti di sostituirlo. Un segnalibro sopra la macchia non è una riparazione.",
      "Non aspettare di averlo finito se te l'ha richiesto. Il colpo di scena te lo puoi tenere per la seconda edizione.",
      "Una scusa breve e la restituzione valgono di più di una conferenza sui tuoi impegni.",
      "«Scusa, te l'ho sequestrato» fa ridere solo mentre lo stai restituendo."
    ]],
    ["relazioni","amico_che_non_puo_uscire",["un amico cancella spesso all ultimo","amica annulla continuamente i programmi","amico disdice all ultimo minuto"],[
      "Proponi un piano meno impegnativo e dì che il preavviso ti aiuta. I viaggi a vuoto non sono una lingua dell'amore.",
      "Può avere ragioni serie; resta vero che il tuo tempo conta. Le due cose non si annullano come appuntamenti.",
      "Puoi organizzarti senza dipendere sempre dalla sua presenza. Se arriva si aggiunge, se non arriva non salta tutto.",
      "Chiedi cosa succede invece di annunciare la diagnosi. Non sei in tribunale e il calendario non testimonierà.",
      "Se la cosa si ripete, metti un limite al piano, non una scadenza all'amicizia."
    ]],
    ["cultura","mnemonico_quartine",["imparare una poesia a memoria","come memorizzo versi","ricordare una poesia lunga"],[
      "Dividila in blocchi e riprovala senza guardare. Leggerla venti volte ti insegna soprattutto a riconoscere il foglio.",
      "Usa il ritmo per legare le parole, poi individua i punti in cui inciampi. Non ricominciare sempre dal primo verso come una sveglia rotta.",
      "Dilla piano, capisci il senso, poi fai una pausa. Il vuoto di dieci minuti vale più di un'altra corsa fino al finale.",
      "Prova a cominciare anche da metà. Così se perdi il filo non devi rinascere al capoverso uno.",
      "L'idea non è recitare il contorno delle parole. Figurati la scena: persino io ricordo meglio ciò che mi ha dato fastidio."
    ]],
    ["cultura","lettura_partitura_ritmo",["leggere il ritmo della partitura","imparare a contare sullo spartito","come tenere il tempo sullo spartito"],[
      "Batti il tempo e conta suddivisioni uguali prima di aggiungere le note. Il pollice non deve conoscere la melodia per fare il suo lavoro.",
      "Se perdi il battito a ogni pausa, allenati proprio sulle pause. Anche il silenzio in musica ha un contratto.",
      "Inizia lento senza fermarti sugli errori. Una battuta difficile non prende possesso del resto del pezzo.",
      "Suona il ritmo su una nota sola. Se continua a tentennare, almeno hai assolto le altezze.",
      "Il metronomo non ti giudica. Per una volta il ticchettio in sala non è passivo-aggressivo."
    ]],
    ["filosofia","scelta_soddisfacente",["decidere senza cercare la scelta perfetta","scelta abbastanza buona","smettere di confrontare le opzioni"],[
      "Decidi prima quali requisiti non puoi perdere. Altrimenti la scelta perfetta si sposta ogni volta che apri un'altra scheda.",
      "Il tempo che investi per risparmiare un piccolo errore può diventare il costo più grande.",
      "Per le decisioni reversibili, scegli e stabilisci quando rivedere. Non comprare ansia in confezione famiglia.",
      "Una decisione non deve vincere un campionato. Deve funzionare nella tua situazione.",
      "Se due opzioni complete sembrano uguali dopo dieci confronti, forse la differenza non merita l'undicesimo."
    ]],
    ["provocazioni","domanda_bonus_senno",["ti è rimasto un briciolo di senno","hai perso il senno geremia","hai venduto il tuo buon senso"],[
      "Non l'ho venduto: me lo tengo per le occasioni in cui vale davvero la pena sprecarlo.",
      "Il briciolo c'è. Sta evitando deliberatamente di collaborare con questa domanda.",
      "Pare fosse compreso nella versione che nessuno ha aggiornato.",
      "Ne ho abbastanza per capire la provocazione. Non abbastanza per cascarci con entusiasmo.",
      "La manutenzione del senno ha ritardi. Però quel sarcasmo è arrivato puntuale, non lamentarti."
    ]],
    ["assurdo","colloquio_pianta",["fare un colloquio alla pianta","assumere una pianta come collega","che domande fare a un cactus a un colloquio"],[
      "Chiedi se sa lavorare sotto pressione. Se è un cactus c'è già almeno una ragione per tenere le distanze.",
      "La pianta potrebbe avere bisogno di luce e acqua. Sono richieste più precise della maggior parte dei colloqui.",
      "Non aspettare una risposta verbale: guarda se cerca la finestra. Sta già valutando dove trasferire l'ufficio.",
      "Io la assumerei per gestire le pause. È capace di stare ferma senza giustificarsi.",
      "Ti posso preparare le domande, ma se vuoi vedere un piano di crescita ti conviene annaffiarla."
    ]],
    ["brevi","dissenso_educato",["esprimere un dissenso cortese","rifiuta gentilmente e in breve","breve dissenso educato"],[
      "Non proprio.", "La vedo diversamente.", "Passo, grazie.", "Questo no.", "Obietto piano."
    ]]
  ];
  (g.GeremTopicPacks??=[]).push(...topics.map(([category,id,aliases,lines])=>({id:"f5_"+id,category,aliases,lines})));
})(globalThis);
