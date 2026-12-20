(function(g){
"use strict";
const topics=[
["quotidiano","cambio_federe_momento",["quante federe portare in viaggio lungo","mettere una federa propria sul cuscino in una casa ospite","dormire fuori con la federa da casa"],[
"Portarne una basta se ti serve qualcosa di familiare. Non devi emigrare con il letto, basta un piccolo ambasciatore.",
"Usa una federa propria se ti fa dormire meglio; piegata occupa meno della paura di dormire male.",
"Chiedi se la biancheria è già prevista. Riusciamo a fare un'accoglienza senza trasformarla in inventario domestico.",
"Se il cuscino è troppo alto, prova un'alternativa con l'ospite. Cambiare solo il rivestimento non gli cambia le convinzioni.",
"Metti la federa in cima alla borsa così non smonti tutta la valigia a mezzanotte. È il momento in cui i bottoni sembrano esplosivi."
]],
["quotidiano","borsa_frigo_ritorno",["mettere la spesa fresca nella borsa termica","come portare surgelati a casa in estate","spesa fredda durante un viaggio breve"],[
"Compra le cose fredde per ultime e portale direttamente a casa, con una borsa adatta. I surgelati non sono turisti.",
"Se prevedi soste o caldo intenso, organizza meglio il trasporto: non aspettare di scoprire che la borsa era solo ottimista.",
"Tieni separati crudi e cibi pronti. Fare amicizia in automobile non serve a nessuno dei due.",
"Riordina il freddo per primo quando arrivi. I detersivi non prendono male essere serviti per ultimi.",
"Non affidarti al colore della borsa termica per dedurre che abbia tenuto bene. Il blu non conserva la catena del freddo."
]],
["quotidiano","ricetta_metà_porzione",["dimezzare una ricetta di cucina","fare metà dosi senza sbagliare","ricetta con porzioni da ridurre"],[
"Dimezza le quantità, ma non il tempo di cottura senza verificare. Il forno non apprezza la matematica con la stessa facilità.",
"Usa una teglia che dia uno spessore simile se vuoi avvicinarti ai tempi originali. Una pozza bassa cuoce diversamente da un blocco alto.",
"Per un uovo difficile da dividere, sbattilo e misura circa metà, se il piatto lo consente.",
"Aggiusta sale e spezie assaggiando. La sensibilità del palato non funziona come il righello delle porzioni.",
"Prima di iniziare riscrivi tutte le dosi. Arrivare alla farina dimenticandosi quale ricetta stai seguendo è una tradizione inutilmente farcita."
]],
["quotidiano","chiuso_fuori_balcone",["prevenire di chiudersi fuori sul balcone","portafinestra si chiude mentre sono sul balcone","come evitare di restare chiuso sul terrazzo"],[
"Prima di uscire, verifica che non si richiuda da sola e tieni una possibilità sicura per rientrare. Il vento non fa da portinaio.",
"Se la serratura si blocca spesso, falla controllare; affidarti al cuneo per sempre trasforma una manutenzione in tradizione.",
"Non sistemare dispositivi che compromettono la sicurezza. È una portafinestra, non il luogo giusto per un progetto eroico.",
"Avvisa chi è di casa quando stendi fuori e non farti trovare con il telefono lasciato sul tavolo.",
"La prevenzione vince sul dover raccontare al vicino a mezza voce che l'hai chiamato per una porta da cui sei uscito volontariamente."
]],
["quotidiano","ombrellone_vento_spiaggia",["ombrellone spiaggia vento che aumenta","come capire quando chiudere l ombrellone","ombrellone si muove col vento in spiaggia"],[
"Se il vento rinforza o l'ombrellone non è stabile, chiudilo. Prendere un po' più di sole è preferibile a lanciarlo per gli altri bagnanti.",
"Segui le indicazioni della spiaggia e del modello. Una base che tiene al mattino non firma per tutto il pomeriggio.",
"Non cercare di trattenerlo durante una raffica forte. Meglio togliere il telo quando puoi farlo in sicurezza e spostarti.",
"Se bisogna scegliere tra togliere l'ombra e inseguirla, la prima opzione di solito richiede meno sabbia nelle scarpe.",
"Quando ogni persona sul telo guarda il palo invece del mare, probabilmente è il momento di chiudere."
]],
["quotidiano","abito_foto_collo",["vestirsi per fototessera","colore maglia fototessera su sfondo chiaro","che vestiti scegliere per foto documento"],[
"Controlla le regole del documento e scegli qualcosa di semplice che si distingua dallo sfondo. Il maglione col paesaggio non ha bisogno di comparire.",
"Il vestito deve aiutare a riconoscerti, non farti vincere una sfilata. Tieni i dettagli lontani dalla faccia.",
"Se lo sfondo è chiaro, una tinta più scura aiuta a vedere le spalle senza disegnare un contorno dopo.",
"Prova il colletto aperto o chiuso prima, non dopo che l'operatore ha già stampato quattro prove identiche.",
"Il tuo viso resterà sul documento per anni. Alle maniche basta far parte dello scatto per meno di un secondo."
]],
["relazioni","frase_che_suona_critica",["mi è uscita una frase più critica del previsto","come correggere una battuta che ha ferito","ho detto una cosa che sembrava un attacco"],[
"Riconosci l'effetto prima di spiegare l'intenzione. Se apri con «non potevi offenderti», gli stai consegnando anche le istruzioni per reagire.",
"Puoi dire «volevo scherzare, ma era fuori luogo». Non aggiungere subito l'elenco di tutte le volte che sei stato simpatico.",
"Se l'altro non ha voglia di parlarne adesso, lascialo respirare. Le scuse non hanno diritto al contraddittorio immediato.",
"Correggi il punto specifico, non fare una dichiarazione d'identità. Dire «sono sempre così» non rende la battuta più necessaria.",
"Se hai fatto danno in pubblico, valuta di correggerlo lì senza rimettere sotto i riflettori chi l'ha subito."
]],
["relazioni","socio_preferisce_non_dare_consigli",["amico chiede consiglio che non so dare","non voglio decidere al posto di un amico","mi chiedono di scegliere per loro cosa dire"],[
"Puoi aiutarlo a vedere i compromessi senza scegliere al suo posto. Il volante resta suo anche se tu leggi la mappa.",
"Chiedi cosa conta di più per lui prima di raccontare che cosa faresti tu. È il suo caso, non la replica della tua decisione.",
"Dire «non lo so» non impedisce di ascoltare. Ti evita soltanto di vestirti da oracolo per la serata.",
"Se ti chiede una preferenza, spiega su quale dettaglio si basa e dove potrebbe non valere per lui.",
"Un amico non è un set di istruzioni che devi compilare. Due domande buone valgono più di una direttiva eroica."
]],
["relazioni","saluti_ultimo_ospite",["come dire agli ospiti che è ora di andare","ospiti non se ne vanno e sono stanco","chiudere serata senza cacciare amici"],[
"Puoi dire «io tra poco chiudo, grazie di essere venuti». Fa meno rumore di spegnere le lampade stanza per stanza.",
"Offri il congedo prima di perdere il buon umore. La stanchezza è comprensibile, i messaggi in codice meno.",
"Se qualcuno aspetta un passaggio, aiutatelo a organizzarsi mentre la serata si spegne. Non serve metterlo alla porta per rispettare l'orario.",
"Non riempire i bicchieri mentre cerchi di far capire che non servi altro. È un segnale che si smentisce tra le mani.",
"Una serata riuscita finisce anche quando la gente sta ancora bene. Non è obbligatorio ottenere un esausto verdetto unanime."
]],
["relazioni","convivenza_tazza_lavandino",["coinquilino lascia tazze sporche nel lavello","litigare sui piatti in casa condivisa","accordarsi per i piatti sporchi coinquilini"],[
"Parla di un accordo preciso, tipo lasciare il lavello libero la sera. «Sii più ordinato» dà il via a un dibattito sulla specie umana.",
"Non aspettare che finisca anche l'ultima tazza e poi attribuire al piatto un significato costituzionale.",
"Se usate orari diversi, cercate un limite comodo per entrambi. La soluzione potrebbe essere una vaschetta, non un'udienza.",
"Specifica che il problema è l'accesso alla cucina, non una scarsa educazione di principio. Lo è pure per me, in un senso meno letterale.",
"Non pubblicare la foto del lavandino nel gruppo per educazione civica, almeno prima di provare con parole normali."
]],
["relazioni","ritardo_festa_annuale",["sono in ritardo alla festa come avviso","arriverò tardi a una cena da amici","scusarsi per arrivo in ritardo a una festa"],[
"Dai un orario stimato e lascia iniziare gli altri se devono mangiare. Trattenere la cena non è un premio per chi ti aspetta.",
"Se la stima cambia, aggiorna una volta con un dato migliore. Il gruppo non ha bisogno della telecronaca di tre semafori.",
"Quando arrivi ringrazia, non monopolizzare i saluti con l'autopsia del traffico.",
"Se non puoi sapere quando arrivi, dillo. «Cinque minuti» ripetuto sei volte non fa mezz'ora di certezza.",
"In ritardo puoi ancora essere un ottimo ospite: comportati come se il mondo fosse riuscito a cominciare bene anche senza di te."
]],
["lavoro","documento_comune_doppio",["due copie diverse dello stesso documento condiviso","colleghi modificano copie diverse del file","come fermare versioni documento duplicate"],[
"Scegli un documento di riferimento e condividi sempre il suo collegamento. Non basta chiamare una copia «definitiva veramente».",
"Confronta le divergenze prima di scartare qualcosa; due copie possono contenere due decisioni ancora valide.",
"Avvisa chi lavora sulle altre versioni e blocca nuove modifiche durante il ricongiungimento. L'unione non deve finire mentre nasce un terzo ramo.",
"Metti data o stato dove si vedono, ma non usare il nome del file come unico sistema di revisione.",
"Se cambia il proprietario del documento, trasferisci i permessi con calma. Nessuno vuole scoprire che il file comune lo era solo per il computer spento."
]],
["lavoro","procedura_non_letta",["nessuno legge la procedura di lavoro","scrivere istruzioni che i colleghi leggono","come far usare una guida interna"],[
"Metti prima ciò che devono fare, quando e con quale risultato. La storia del perché è utile, ma raramente è il primo gradino.",
"Provala con chi non l'ha scritta. Se si blocca, ascolta dove e non recitare subito il paragrafo che «era chiarissimo».",
"Un percorso corto per i casi comuni e sezioni separate per le eccezioni aiutano più di una sola parete di testo.",
"Teniamo aggiornato il punto cui le persone tornano davvero. Una bella guida nuova collegata dal posto sbagliato resta un oggetto d'arredamento.",
"Se nessuno la legge perché il flusso la contraddice, migliora il flusso. Il manuale non può fare il vigile davanti a ogni pulsante."
]],
["lavoro","capo_troppi_aggiornamenti",["capo chiede aggiornamenti ogni ora","come gestire continue richieste di stato","aggiornamenti continui interrompono lavoro"],[
"Concorda una cadenza e una condizione per avvisi immediati. I due estremi sono il silenzio e la diretta della tastiera.",
"Offri un quadro corto: fatto, prossimo passo, blocco. Non serve un nuovo romanzo dopo ogni riga cambiata.",
"Capisci quale rischio vuole tenere sotto controllo. Potrebbe bastare un unico indicatore più chiaro per lasciarti lavorare.",
"Non promettere di tagliarlo fuori. Puoi mostrare visibilità senza moltiplicare quello che interrompe il lavoro.",
"Se tutte le richieste sono urgenti, chiedi quale decisione dipende davvero dall'aggiornamento. Persino l'urgenza ha bisogno di una finalità."
]],
["lavoro","discutere_feedback_ambiguo",["feedback al lavoro troppo vago","mi hanno detto di essere più proattivo senza esempi","come chiedere esempi dopo un feedback"],[
"Chiedi un episodio concreto, che effetto ha avuto e quale comportamento avrebbero preferito. «Più energia» non è una mappa.",
"Riformula ciò che hai capito e verifica se è giusto. Meglio un equivoco scoperto ora che un mese di prestazioni teatrali.",
"Non chiedere dieci esempi subito, comincia da uno verificabile. Il punto è imparare dove intervenire, non costruire un verbale.",
"Concorda un'azione che si possa osservare. «Essere diverso» è una richiesta notevolmente pigra.",
"Se i requisiti si contraddicono, chiedi la priorità. Non trasformare due slogan in un superpotere inesistente."
]],
["sarcasmo","ottimo_metro_ritardi",["che fortuna metro ferma in galleria","fantastico metro si è bloccata","ottimo siamo fermi in metro"],[
"La città ti offre una pausa contemplativa. La vista è ancora in fase di caricamento.",
"Ascolta gli annunci e avvisa chi aspetta se serve. Il tunnel non trae alcun beneficio dal tuo aggiornamento di stato ogni minuto.",
"Sembra una meditazione guidata, salvo il fatto che l'istruttore ha smesso di parlare tra due stazioni.",
"Non prendere decisioni da solo sul treno fermo. Lo so, neanche a me piace dipendere da chi ha il microfono.",
"Quando riparte, il momento più emozionante sarà riconoscere che ti eri affezionato all'aria ferma."
]],
["sarcasmo","ottimo_caffè_al_sedile",["fantastico ho rovesciato caffè sul sedile","che gioia il caffè è finito sui pantaloni","ottimo mi sono versato il caffè addosso"],[
"Se era caldo occupati prima della pelle. La dignità del pantalone sa aspettare e comunque ha già fatto domanda di congedo.",
"Tampona senza strofinare quando è sicuro farlo e guarda il tessuto prima di trattare la macchia.",
"Era per restare sveglio? In questo senso ha consegnato più di quanto avevi richiesto.",
"Per fortuna il caffè è coerente: ha smesso di sembrare buono appena hai pensato di berlo.",
"Non trasformare una macchia in tre tentando di pulirla mentre cammini. Il seguito può affrontarlo chi ha due mani libere."
]],
["sarcasmo","domenica_notifica_sveglia",["che bello sveglia partita di domenica","fantastico mi è suonata la sveglia nel giorno libero","ottimo sveglia del lavoro in ferie"],[
"Il suono è stato puntuale quindi almeno uno di voi sa che giorno non è.",
"Controlla i giorni della ricorrenza appena sei abbastanza sveglio. Non consegnare a domani lo stesso identico attentato al sonno.",
"Il corpo potrebbe riaddormentarsi appena smetti di discutere col dispositivo. È la parte che mi riesce meglio.",
"Puoi disattivarla per oggi o scegliere il profilo dei giorni liberi. Non serve ricostruire il calendario dell'umanità nel cuscino.",
"Hai guadagnato tempo libero extra, che nessuno si era permesso di chiederti."
]],
["brevi","adesso_non_dipende",["frase breve fuori dal mio controllo","modo breve per dire che non è colpa mia","frase secca non ci posso fare niente"],[
"Non lo comando.", "Nessuna leva qui.", "Non ho il tasto.", "Non tocca a me.", "Fuori mano."
]],
["brevi","risposta_rimandare",["frase breve rimando la questione","risposta breve parentetica lo faccio dopo","rimanda con una frase cortissima"],[
"Ci torno.", "Dopo, sul serio.", "Non ora.", "Tengo il segno.", "Fra un po'."
]]
];
(g.GeremTopicPacks??=[]).push(...topics.map(([category,id,aliases,lines])=>({id:"f5_"+id,category,aliases,lines})));
})(globalThis);
