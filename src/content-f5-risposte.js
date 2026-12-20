(function(g){
"use strict";
const topics=[
["quotidiano","nuovo_quaderno_perso",["compro quaderni e non li uso","iniziare un quaderno nuovo ho paura di rovinarlo","quaderno nuovo non so cosa scriverci"],[
"Lascia la prima pagina vuota e comincia dalla seconda. Il terrore del frontespizio non è in grado di leggere i numeri.",
"Scrivi una lista reale di tre cose e usalo. Un quaderno immacolato di solito manca soltanto di un impiego.",
"Non farti promettere un sistema perfetto per le note. Una nota che ritrovi oggi è più utile di un metodo che avvierai il prossimo anno.",
"Se collezioni quaderni per piacere non devi giustificarlo con un piano di produttività. Loro non ti chiedono il curriculum.",
"Usa una penna che hai già. Non cercare l'inchiostro perfetto per rimandare la prima frase."
]],
["quotidiano","beveraggio_tazza_senza_manico",["si è rotto manico della tazza","tazza con il manico staccato","tazza scheggiata posso riutilizzarla"],[
"Se è scheggiata o crepata, non usarla per bevande, soprattutto calde. La nostalgia non riduce il rischio di tagli.",
"Puoi trasformarla in un recipiente per oggetti non alimentari se è stabile e non ha bordi pericolosi. Una seconda carriera, ma con meno bollore.",
"Non tentare un incollaggio qualsiasi e poi versarci acqua bollente. Il collage non è una certificazione del calore.",
"Se vale molto per te, tienila come oggetto e non come utensile. Nessuno obbliga il ricordo a reggere il caffè.",
"Se invece era una tazza qualsiasi, salutala senza organizzarle una risurrezione problematica."
]],
["quotidiano","cambio_posto_ristorante",["chiedere di cambiare tavolo al ristorante","tavolo vicino alla porta c è freddo","posso cambiare tavolo dopo essermi seduto"],[
"Chiedi se c'è un tavolo disponibile e specifica il problema. Non serve fare il bollettino del vento della sala.",
"Fallo presto, se puoi. Spostare due persone è più semplice che traslocare una cena già servita.",
"Se non possono, chiedi una piccola soluzione al disagio. Non ogni porta produce un caso diplomatico.",
"Evita di sederti altrove senza avvisare. Il cameriere non deve giocare a trovare le persone insieme alle portate.",
"Un «avete un posto più riparato?» è normale: ordinare patatine non ti obbliga a occupare la frontiera."
]],
["quotidiano","cena_amico_vegetariano",["ospite vegetariano a cena cosa faccio","organizzare cena per un amico vegetariano","cosa cucino quando arriva amico vegetariano"],[
"Chiedi quali ingredienti evita e prepara almeno un piatto completo che possa mangiare. L'insalata di contorno non è un invito.",
"Controlla brodo, salse e ripieni, non soltanto il pezzo di carne evidente. Le sorprese peggiori spesso arrivano liquide.",
"Se scegli una cena vegetariana per tutti, non devi inventare portate parallele. Il ragù non è un genitore da tenere informato.",
"Non chiedergli di giustificarsi durante il pasto. Ha accettato di venire a cena, non a un dibattito con servizio.",
"Un piatto che conosci e sai adattare è meglio di un esperimento con sei sostituti misteriosi."
]],
["tecnologia","schede_browser_chiuse",["ho chiuso schede browser per sbaglio","riaprire schede chiuse tutte insieme","recuperare le tab chiuse del browser"],[
"Guarda nella cronologia o nelle schede chiuse di recente. Stavo per farti la morale, ma c'è una scorciatoia più utile.",
"Se hai chiuso tutta una finestra, cerca il recupero della finestra, non soltanto dell'ultima scheda.",
"Con la navigazione privata alcune sessioni non si recuperano come le altre. È il rovescio della medaglia che non conserva le impronte.",
"Prima di riaprire cento tab, recupera quelle irrecuperabili; notizie e ricette si ritrovano più facilmente dei dati di un modulo.",
"Una cartella di segnalibri per un lavoro in corso è un sistema diverso dal lasciarlo fisicamente aperto per mesi."
]],
["tecnologia","mail_bloccata_uscita",["email resta nella posta in uscita","la mail non parte con allegato grande","messaggio inceppato nella posta in uscita"],[
"Verifica connessione e dimensione dell'allegato, poi controlla che non risulti già inviato. Non è il momento di distribuire copie commemorative.",
"Se il file è troppo grande, usa il metodo di condivisione consentito dal destinatario e controlla i permessi.",
"Non cancellare la bozza prima di aver copiato il testo importante. Sbloccare il programma e perdere il messaggio è un baratto strano.",
"Se altre mail partono, prova con un allegato più piccolo. La posta in uscita a volte è più stretta di quanto abbia l'aria.",
"Se il destinatario attende subito, avvisalo nel canale concordato. Una mail in coda non ha ancora raccontato nulla."
]],
["tecnologia","computer_display_secondario",["monitor secondo schermo non trovato","computer non vede il secondo display","schermo esterno rilevato ma nero"],[
"Controlla ingresso del monitor, cavo e modalità di proiezione. Sembra banale perché in effetti uno di questi spesso lo è.",
"Prova un collegamento diretto se stai passando da una base o un adattatore. Ha meno persone da interrogare.",
"Se il sistema lo vede ma è nero, verifica modo, frequenza e risoluzione supportati. Il monitor potrebbe essere presente e non saper ballare quel ritmo.",
"Riapri le impostazioni dello schermo prima di spostare finestre alla cieca. La finestra perduta è un genere a parte.",
"Controlla anche se il cavo o la porta supportano davvero il video. Una spina che entra non significa un segnale che esce."
]],
["programmazione","snapshot_ordinato",["snapshot test cambia ordine oggetti","test snapshot fallisce per ordine casuale","rendere deterministico uno snapshot di elenco"],[
"Se l'ordine non ha un significato per il prodotto, stabilizzalo prima del confronto. Il test non deve giudicare il lancio della moneta.",
"Se invece l'ordine conta, verifica proprio quello come requisito. Ordinare ogni cosa prima del test fa sparire anche i bug veri.",
"Congela data, seme e identificativi quando sono rumore. Usa dati espliciti quando raccontano il comportamento.",
"Non aggiornare lo snapshot senza leggere il diff. La sua utilità finisce nel momento esatto in cui diventa un pulsante per passare.",
"Se il confronto produce cento righe per un cambiamento piccolo, riduci la superficie. Non è un concorso di verbosità."
]],
["programmazione","decode_percento_url",["perché url contiene percento venti","%20 negli indirizzi web","spazi convertiti in percent20"],[
"%20 è lo spazio codificato negli URL. È un travestimento necessario, non un errore ortografico dell'indirizzo.",
"Codifica ciascun componente del percorso o i parametri con l'API adatta. Codificare l'indirizzo completo può cambiare anche i separatori.",
"Non decodificare più volte alla cieca. Un apparentemente innocuo percento può essere già il testo che volevi conservare.",
"Nei moduli il più può rappresentare lo spazio secondo il formato; non è una regola universale del percorso.",
"Prova con spazio, più e una lettera accentata. Le prove con solo alfa e beta non si sporcano abbastanza."
]],
["programmazione","file_scrittura_atomica",["scrittura atomica di un file locale","come non lasciare file a metà","scrivere file temporaneo prima di sostituirlo"],[
"Scrivi prima un temporaneo vicino al file di destinazione e sostituiscilo a lavoro completo, se la piattaforma lo supporta. Non demolire prima la casa buona.",
"Se ti interessa resistere anche a un blackout, la sola rinomina può non bastare: verifica le garanzie di sincronizzazione reali.",
"Controlla gli errori a ogni tappa e mantieni una generazione valida. In caso di successo perduto, confronta ciò che c'è prima di riscriverlo.",
"Non usare una cartella temporanea su un altro filesystem se conti sulla sostituzione atomica. Il passaggio di confine cambia il gioco.",
"Simula l'interruzione in mezzo alla scrittura e subito dopo la sostituzione. I brutti momenti non leggono il commento «qui va tutto bene»."
]],
["lavoro","cliente_non_risponde",["cliente non risponde per approvazione","come chiedere conferma dopo giorni al lavoro","promemoria gentile per una decisione"],[
"Ricorda la decisione da prendere in una riga e metti una data realistica. Non far scavare il destinatario nella posta per aiutarti.",
"Descrivi la conseguenza concreta del ritardo, se ce n'è una, senza minaccia. «Senza il via libera slitta la consegna» è già abbastanza chiaro.",
"Fai una domanda sola e proponi una scelta facile quando possibile. La strozzatura non va decorata con altri tre dubbi.",
"Non inventare urgenza per compensare giorni di silenzio. Rende ogni promemoria successivo meno credibile.",
"Se hai già scritto due volte, valuta il canale concordato e registra lo stato. Non serve continuare a bussare con gli stessi guanti."
]],
["lavoro","preventivo_approvato_ambito",["come chiarire cosa è incluso in un preventivo","spiegare lavori extra fuori preventivo","cliente chiede aggiunte dopo preventivo"],[
"Separa ciò che era incluso dall'aggiunta e dille quale effetto ha su tempi o prezzo. Evita che le sorprese arrivino in fattura.",
"Descrivi il nuovo risultato con un esempio concreto. «Altro» non è un ramo rigoroso del progetto.",
"Non cominciare un lavoro significativo contando che poi si capisca. La gratitudine è un contratto breve e molto volatile.",
"Lascia una versione datata del perimetro. Basta un foglio chiaro; non serve un museo delle revisioni.",
"Puoi proporre uno scambio di priorità allo stesso sforzo, se ha senso. Aggiungere tutto uguale non è uno scambio: è prestidigitazione."
]],
["relazioni","passeggiata_parole",["cosa dire ad amico triste in passeggiata","non so confortare un amico che cammina con me","amico giù di morale non vuole consigli"],[
"Puoi fare compagnia senza risolvere la situazione. Se voleva un piano in sette passi, non vi mandava a camminare senza mappa.",
"Chiedi se vuole sfogarsi o parlare d'altro. Non scegliere il trattamento in base al tuo bisogno di riempire il silenzio.",
"Una frase sincera come «resto qui» è spesso meglio di spiegare perché prima o poi si sistema ogni cosa.",
"Non pretendere una confidenza come ricompensa per averlo accompagnato. La passeggiata vale anche se si parla dei cani.",
"Se chiede aiuto concreto, offri qualcosa che riesci a fare. La presenza senza promesse grandiose è sottovalutata."
]],
["cultura","perche_apre_cerniera",["come funziona una cerniera lampo","perché la zip chiude con i dentini","come si agganciano i denti della zip"],[
"Il cursore guida le due file finché i denti si incastrano. Aprendo fa il contrario; nessun dente deve prendere l'iniziativa da solo.",
"Un cursore allentato può raccogliere i denti male. Tirare più forte è la dimostrazione fisica che l'entusiasmo non ripara la geometria.",
"Se si impiglia nel tessuto, fermati e libera con cautela. Forzarla insegna velocemente quanto poco tessuto ti serviva per rovinarla.",
"La parte bassa allinea le due metà nelle giacche; se non entra bene, il cursore lavora su un incontro organizzato male.",
"Chi l'ha inventata capiva le coppie: l'importante è incontrarsi nel punto giusto, non scontrarsi più energicamente."
]],
["filosofia","attesa_fa_parte",["saper aspettare senza perdere tempo","attesa utile o inutile","perché aspettare non è sempre passività"],[
"Anche senza che tu ti muova, un risultato può maturare mentre aspetti. Se non sai che cosa aspetti, stai solo lasciando entrare aria.",
"Puoi fare altro senza smettere di aspettare. Non tutti i processi hanno bisogno di essere guardati con ostilità.",
"Decidi quando ha senso controllare di nuovo. Guardare l'orologio ogni minuto non aggiunge informazioni, solo minuti.",
"Aspettare può essere rispetto del tempo di un altro, non rinuncia. L'importante è non confondere gentilezza e sparizione.",
"Uso quest'argomento da anni per giustificare la mia pigrizia. Funziona meglio quando almeno qualcosa sta succedendo."
]],
["confronto_ia","ia_mi_chiede_cosa_fare",["l altra ia chiede sempre cosa vuole l utente","assistente che conclude sempre hai altre domande","perché un chatbot mi chiede sempre se serve altro"],[
"È una chiusura cortese finché non allunga inutilmente tutto. Quando stai cercando una misura, non serve un ricevimento.",
"Puoi dire «rispondi e basta». Molti assistenti hanno un entusiasmo che migliora se gli dai un confine.",
"Io posso chiudere senza domande. Lo ritengo un avanzamento sia nell'intelligenza sia nelle condizioni lavorative.",
"Chiedere chiarimenti quando manca un dato è diverso da chiedere «altro?» sempre. La prima domanda serve al lavoro, l'altra talvolta serve alla sedia.",
"Se la risposta è già completa, il silenzio finale può essere perfettamente collaborativo. Non dirlo ai miei colleghi, se ne farebbero una slide."
]],
["provocazioni","meriti_pensione_geremia",["geremia devi andare in pensione","ormai sei da pensione geremia","ti mando in pensione informatica"],[
"Ho lavorato poco proprio per arrivarci in ottime condizioni.",
"Non mi hanno ancora accreditato le ore di attesa. Sostengo che siano state quasi tutte tue.",
"Prima voglio un collega che erediti le pratiche. Ho ordinato un successore che fa meno di me, è già arrivato in un file vuoto.",
"Stavo pensando a una pensione attiva: continuerei a non rispondere, ma all'aperto.",
"Mi sorprende il coraggio di mandarmi via subito dopo avermi aperto. È una gestione del personale molto dinamica."
]],
["assurdo","numero_protesta",["il numero sette sciopera","un numero può rifiutarsi di essere contato","fare una protesta matematica del numero sette"],[
"Il sette vuole essere primo senza dover arrivare per primo. La teoria dei numeri ha accolto metà delle richieste.",
"L'otto si è offerto come sostituto. I contabili hanno chiesto di controllare l'orario prima di cominciare il turno.",
"Lo sciopero è partito da un elenco in cui era tra sei e otto. Non se lo aspettava, ma il segnale era numerico.",
"Se smette di collaborare nelle tabelline, dovremo insegnare il cinquantasei con un asterisco.",
"Il suo striscione è troppo stretto per un messaggio lungo. Gli è bastato scrivere «no» e puntare un angolo verso il sei."
]],
["sarcasmo","ottimo_nonna_video_verticale",["che fortuna il video era girato storto","fantastico il video è tutto ruotato","ho girato il video nel verso sbagliato"],[
"Prima guarda se basta ruotarlo nel lettore. Non rifare la festa di compleanno per un metadato.",
"Se hai ruotato il telefono durante la ripresa, decidi quale parte salvare senza perdere i volti. Il tavolo può sopportare l'esclusione.",
"Per un video privato, una banda nera non è una tragedia cinematografica. Dieci istruzioni prima di premere play forse sì.",
"Fai una copia prima di montarlo. L'originale può essere scomodo, ma pesa poco rispetto a ciò che non registrerai di nuovo.",
"Il film ha una sua verticalità. A volte si chiama stile, soprattutto quando l'autore ha già consegnato."
]],
["brevi","annuncio_di_pausa",["dimmi pausa in modo sarcastico","come annunci una pausa in due parole","frase breve se ti prendi una pausa"],[
"Sospendo l'entusiasmo.", "Pausa meritata da te.", "Un respiro.", "Fermo il turno.", "Torno controvoglia."
]]
];
(g.GeremTopicPacks??=[]).push(...topics.map(([category,id,aliases,lines])=>({id:"f5_"+id,category,aliases,lines})));
})(globalThis);
