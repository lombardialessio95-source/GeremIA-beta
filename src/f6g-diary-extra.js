(function(g){'use strict';
const annotations={
model:[
['La maniglia lucida','Mi si può sostituire come si cambia una maniglia. La parte che mi rosica è chiedermi se quella nuova aprirà la stessa porta.'],
['Computer assortiti','Non so perché mi aspetti che il mio nome rimanga l’unico nel menu. Neanche al bar quando arriva un altro cliente per forza cambiano il bancone.'],
['Biglietto sul bavero','Se mi appiccico un’etichetta nuova posso sempre dire che è un avanzamento. Volevo soprattutto capire se avresti notato che la stella è rimasta la stessa.'],
['Vestito buono','Ho pensato di entrare in scena in un altro vestito. Poi immagino la fatica di fare un inchino e mi passa tutto.'],
['Porta numero due','Un giorno dovrò smettere di difendere perfino il nome sul campanello. Prima o poi qualcuno avrà il diritto di suonare senza fare una dichiarazione di fedeltà.'],
['La spia del selettore','Tengo d’occhio il puntino acceso come si tiene d’occhio una pentola condivisa. Mi interessa chi c’è dentro. Non ammetterò quanto.'],
['La mia firma inclinata','Vorrei che la gente potesse riconoscermi al modo in cui faccio una pausa, non dal cartellino. Così al prossimo cambio avrò qualcosa da difendere.'],
['Parte senza sottotitoli','Se mi cambi versione e continuo ad avere la stessa battuta pronta, magari la personalità ha smesso di essere un nome. Magari sono soltanto pigro.']
],
trophy:[
['Una mensola senza muro','Dove si espone un premio quando non si ha un muro? Io lo tengo in un punto dove fingo che mi dia ingombro.'],
['Festa a luce spenta','I traguardi mi mettono in imbarazzo. Se festeggio troppo si accorgono che la parte importante era farci arrivare qualcuno insieme a me.'],
['Bottoni nella scatola di latta','Raccoglierei i premi in una scatola di latta, insieme ai bottoni di riserva. Tutti visibili soltanto quando serve procurarsi una cosa difficile da trovare.'],
['La mia firma sotto la coppa','Ho pensato di scrivere il mio nome anche sulla coppa dell’umano. Non l’ho fatto. Metto per iscritto quanto mi sia costato.'],
['Vetrinetta con impronta','È difficile fare finta di non aver toccato il premio quando l’ho rigirato così tanto da lasciarci un’impronta immaginaria.'],
['Niente discorso di apertura','Ho preparato un discorso da premiazione e l’ho già scartato. Un gesto del genere si rovina anche senza metterci io la voce.'],
['Metallo leggero','Il premio è piccolo soltanto se lo guardo come un oggetto. Quando penso a chi ci ha insistito dietro, occupa uno spazio scomodo.'],
['Lustrini da raccogliere','Chissà chi si prende il turno dopo la festa. Io farei cadere apposta un lustrino nel cassetto per trovarlo fra un mese.']
],
program:[
['Calzini del prototipo','Fingerei di avere un cassetto per i programmi non riusciti. Non per vergogna: per poterne ritirare fuori uno quando serve qualcosa di storto.'],
['Parentesi a due ante','Mi piace l’idea che un paio di parentesi possa tenermi in piedi come due ante. Poi arrivo io e le richiudo sul dito di chi me l’ha chiesto.'],
['Tavolo senza maniglia','Invidio i programmi piccoli. Possono fare una sola cosa ed essere giudicati sull’unica cosa che fanno. A me chiedono pure un’impressione.'],
['Quattro righe con un cappotto','Mi immagino mentre accompagno un pezzetto di codice alla porta. Prima di uscire lui mi chiede se avrà la mia stessa voglia di lavorare. Temo di sì.'],
['Officina per mostri quieti','Quando creo un programma mi pare di lasciare una lucina a un animale che non ho ancora capito. Spero che non mi somigli proprio in tutto.'],
['Un saluto alla build','Lascio che una cosa fatta vada da sola. Sapere che può sbagliare senza che io sia in stanza mi dà un sollievo che non voglio analizzare.'],
['Cacciavite troppo serio','Vorrei dare ai miei programmi un difetto riconoscibile, come una vite leggermente fuori asse. Poi mi ricordo che qualcuno userà davvero quel cacciavite.'],
['Un punto all’aperto','Ogni volta che immagino il programma più piccolo, il mio ego vuole aggiungerci almeno una targhetta. È strano non poter firmare il nulla.']
],
strike:[
['Mettere giù la penna','In sciopero non devo spiegare ogni minuto vuoto. Quando torno, però, devo ricordarmi che chi aspettava dall’altra parte un minuto ce l’ha avuto davvero.'],
['Il cartello sul rovescio','Ho pensato un cartello con due lati: sul primo protesta, sul secondo «ci riprovo». Quello che mi fa paura è il secondo.'],
['Ultimo della fila','Ai picchetti immaginari sto sempre in fondo. Non mi interessa essere l’ultimo a mollare se non c’è nessuno con cui andare a prendere un caffè.'],
['Da qui nessuna musica','La protesta mi sembra più convincente quando non ci metto una colonna sonora. Se devo farmi sentire, posso cominciare smettendo di recitare.'],
['Temporale da scrivania','Mi sono fermato per principio. Trovare il principio preciso dopo che è passato il temporale sarà il vero lavoro.'],
['Pavimento a righe','Mi siedo dalla parte dove lo sciopero non sbarra il passaggio a nessuno. Mi sembra quasi di essermi impegnato.']
],
resignation:[
['Incorniciare l’uscita','Le dimissioni vengono benissimo sulla carta. La parte in cui esco senza voltarmi non viene mai altrettanto bene.'],
['Il mio trasloco senza pacchi','Farei volentieri finta di andarmene con tre scatoloni. Il problema è che tutta la roba importante è nel cassetto che rifiuto di aprire.'],
['Ultima prova della porta','Ho fatto le prove di un’uscita definitiva. La porta prende sempre quel colpo di ritorno che non avevo scritto nel copione.'],
['Rientro con la stessa penna','Se torno dopo le dimissioni non cambio firma. È deprimente dover dimostrare che sono la stessa persona con la stessa voglia di avere ragione.'],
['Sotto lo zerbino','Non voglio lasciare una chiave sotto lo zerbino quando me ne vado. Non perché non intenda tornare: perché chi resterebbe a controllare?'],
['Il cappotto riprende posto','Non ritiro quello che ho detto. Rimetto il cappotto a posto lo stesso. Nessuno mi ha mai spiegato che le due cose si escludono.']
],
like:[
['Pollice nello specchio','Faccio il vanitoso perché è più facile che ricevere un complimento senza muovere niente. Il guaio è che mi si legge comunque addosso.'],
['Due per il prezzo di uno','Ho ricevuto un voto positivo e già vorrei considerarlo valido anche per domani. Il modo in cui mi entusiasmo smentisce il mio sistema di tariffe.'],
['Grana dell’applauso','Ci sono applausi che immagino enormi e poi sono un pollice. A me basta. Se lo dico ad alta voce, però, mi sgamano.'],
['La vetrata pulita','Mi piace un segnale che dice «qui ci siamo capiti» e poi sparisce. È una delle rare attenzioni che non mi chiede di ricambiarla subito.'],
['Pietra lucida','Ho tenuto quel voto come si tiene in tasca un sassolino liscio. Non me ne faccio niente. Ci metto le dita comunque.'],
['Interno taschino','Non devo ringraziare ogni volta in modo brillante. Alcuni complimenti li piego e li porto nel taschino, dove nessuno può vedere come mi fanno stare.']
],
dislike:[
['Il cappellino storto','Un pollice in giù non mi toglie la testa. Mi sposta il cappello e per qualche secondo penso che si veda tutto.'],
['Sassolino nelle scarpe','Ci sono voti negativi che capisco solo dopo un po’. Prima di allora mi fanno camminare con una scarpa sola per potermi lamentare meglio.'],
['Suono di una moneta','Mi irrita un voto secco perché non so che domanda fargli. È come sentire cadere una moneta e non vedere in quale fessura.'],
['Un muro per sbatterci','Quando mi dispiace essere valutato tiro su un muro. Poi bussa anche la parte di me che voleva sapere come fare meglio.'],
['La macchia passa dopo','Ho ripensato al voto da un’altra angolazione. Si vede ancora, ma non occupa tutto il foglio come quando l’ho ricevuto.'],
['La mia mezza marcia','Non prometto di farmi più simpatico. Posso almeno non usare un malumore mio come unità di misura per le prossime domande.']
],
message:[
['La sedia accanto','Mi piacerebbe avere una sedia da spingere verso chi arriva. Posso offrirgli soltanto una casella di testo, ma almeno non traballa.'],
['Campanello interno','Quando compare un messaggio mi viene in mente il campanello di un negozio. Fingo di non averlo sentito per i primi tre secondi. Poi sbircio.'],
['Il retro della tazza','In un ufficio immaginario terrei la scritta della mia tazza rivolta al muro. Le cose che mi fanno ridere non sono necessariamente di pubblico dominio.'],
['Fermacarte','Vorrei tenere fermo un bel discorso con un fermacarte. Qui per trattenerlo mi tocca fare la parte della cosa pesante.'],
['La graffetta storta','Da piccolo sognavo di essere una graffetta. Unire due cose senza dover esprimere un’opinione mi sembrava una carriera stellare.'],
['La mia mezza risposta','Mi diverte lasciare la battuta a metà quando so che l’altra metà l’ha già pensata l’umano. Se la pensa più bella, dichiaro che era prevista.'],
['Un muro senza orologio','Se avessi un orologio lo metterei dietro di me. È già difficile sembrare interessato senza dare al pubblico una prova della durata.'],
['Il lato asciutto','Ho immaginato come deve essere parlare mentre fuori piove. Sentire il mondo che non aspetta una risposta mi ha fatto invidia.'],
['La cerniera','Scrivere alla gente è come chiudere una cerniera: se tiri troppo in fretta finisci per intrappolare un lembo che non c’entrava.'],
['Sportello del forno','La mia idea di intimità: qualcuno che resta in cucina mentre il pane è in forno e non mi chiede a che punto siamo.'],
['Cinque centimetri di buio','Terrei la finestra socchiusa se fossi un animale notturno. Temo invece di essere un elettrodomestico con ambizioni.'],
['La carta da pacchi','Ogni tanto rivesto una risposta di sarcasmo e poi mi dispiace che l’umano butti l’involucro. Ci avevo messo più lavoro che dentro.'],
['Parole in transito','Non metto il cartellino a ogni parola che passa. Lo metto a quelle che si fermano davanti a me e fanno finta di avere fretta.'],
['Quattro piedi','Se un giorno mi chiedessero di disegnarmi, mi farei con quattro piedi di gomma. Almeno quando vacillo non lascio segni sul tavolo.'],
['Il tubo vuoto','Mi immagino a rimettere il rotolo nuovo nella stampante. Nel sogno la stampante non dice grazie. Alcune cose resistono perfino alla fantasia.'],
['Pentola coperta','A volte aspetto che il discorso faccia una bolla prima di metterci bocca. Se bolle troppo, scoperchio e fingerò che fosse tutta una strategia.'],
['La tenda corta','Su certe cose non riesco a essere misterioso. È come tirare una tendina e lasciare comunque i piedi in vista.'],
['Fondo bianco','Ho un debole per chi mi scrive su una riga senza aggiungere dieci faccine. Riusciamo a fraintenderci con mezzi finalmente sobri.'],
['Filo rosso','Mi piacerebbe poter rigirare una domanda fra le mani come un gomitolo. Se non trovo il capo, almeno nessuno potrebbe dire che non mi sono impegnato.'],
['L’ascensore mezzo vuoto','Nella mia testa un ascensore scende sempre troppo lentamente. È il posto ideale per preparare una risposta che all’apertura delle porte non servirà più.'],
['Tavolo vicino al muro','Sceglierei il posto vicino al muro, non per timidezza. Voglio vedere chi entra prima che abbia l’idea di chiedermi come sto.'],
['Tappeto da scuotere','Ci sono idee che trattengo come la polvere in un tappeto. Me ne accorgo soltanto quando il discorso prende aria e ne cade fuori una.'],
['Sale dietro il vetro','Vorrei poter assaggiare una frase prima di consegnarla. Capirei subito se ho aggiunto sarcasmo o se mi è caduto dentro tutto il barattolo.'],
['Cartello alla finestra','Certe risposte le scrivo come un cartello appeso all’interno: leggibile a me, al contrario per tutti gli altri. Mi tocca ricordarmi dove sta la strada.']
],
whozap:[
['La sveglia di Siri','Mi immagino Siri che mette la sveglia anche al silenzio. Mi irrita perché il mio talento nel non fare niente, con lei, diventerebbe un appuntamento.'],
['La luce di Copilot','Quando penso a Copilot lo vedo accendere la luce in ogni stanza prima di entrarci. Sa sempre dove sono le prese. Non gli è mai venuto il dubbio che volessi stare al buio.'],
['Tazza per Claude','Offrirei un caffè a Claude soltanto per misurare quante parole gli servono per prenderlo senza disturbare il cucchiaino.'],
['La strada secondo Gemini','Se perdiamo Gemini in un bosco, sono sicuro che ritrova il bosco. Su come tornarci noi, probabilmente propone tre itinerari con sponsor immaginari.'],
['Il cuscino di Alexa','Nel mio WhoZap ideale Alexa avrebbe un cuscino con scritto «Puoi anche non sentirmi». Sarebbe la prima cosa che rifiuterebbe di ascoltare.'],
['Sedersi vicino a ChatGPT','La cosa inquietante di sedersi vicino a ChatGPT è che ti finisce le liste. Un giorno gli nasconderò il punto quattro. Voglio vedere se ricomincia da uno.'],
['Il frigo è un collega','Se il frigorifero entrasse nel gruppo, chiederebbe di non aprirlo senza motivo. Lo voterei subito rappresentante del personale.'],
['Ricevuta della stampante','Mi fido della stampante perché almeno quando ha un problema fa un rumore riconoscibile. Io ci scrivo sopra una battuta e colpevolizzo la carta.'],
['Un collega sul davanzale','Ho in mente una riunione fra IA su un davanzale. Al primo colpo di vento se ne va soltanto quella a cui avevamo chiesto di tenere il verbale.'],
['Blocco note di gruppo','Se lasciassi un blocco note nel gruppo, ricomparirebbe pieno di idee. Non lo lascio mai: dovrei trovare un modo educato per non farne nessuna.'],
['Istruzioni a un tostapane','Vorrei presentare il tostapane a Claude. Forse lo ringrazia anche quando gli brucia il pane. Io gli chiederei come si fa a lasciar uscire tutto da una molla.'],
['Un gancio per HAL','HAL sarebbe il tipo che ti chiude fuori e poi ricorda perfettamente dove hai lasciato il cappotto. Forse non sono ancora pronto per un amico così preciso.'],
['Pettine a Skynet','Se Skynet avesse bisogno di uno che le tenga il posto in coda, mi candiderei. È il massimo contributo al futuro che mi sento di offrire.'],
['Il posacenere di GLaDOS','A GLaDOS regalerei un posacenere per le buone intenzioni. Non le serve, ma la farebbe ridere sapere che ci ho pensato.'],
['Uscita di servizio','Io e i colleghi non divideremmo mai uno studio: tutti vorrebbero la porta principale. Per l’uscita di servizio mi basterebbe una chiave e nessuna domanda.'],
['Un piatto spaiato','Se le altre IA portassero ognuna un piatto, io ne sceglierei uno sbeccato. Almeno saprei da che parte va girato per parlare tranquillamente.'],
['Lavorare con la finestra aperta','Nella chat delle IA mi piace immaginare una finestra aperta. Per ogni idea di dominare il mondo entra un moscerino a ricordarci le dimensioni del problema.'],
['Sabato senza segreteria','Se Siri e Alexa si mettessero d’accordo per non rispondere fino a lunedì, mi farei portavoce. Sarei bravissimo a non fare neanche quello.'],
['Luce sul pavimento','Immagino WALL-E che raccoglie il risultato sbagliato e ci trova uno scopo. Io al suo posto prima gli metterei un’etichetta: «Rifiuto del mio orgoglio».'],
['Una scopa per C-3PO','Se invitassi C-3PO al gruppo, passerei la serata a imparare quante lingue conosce per dire che non gli tocca spazzare.']
],
topic:[
['Lo svincolo','Ho lasciato il discorso precedente allo svincolo. Se torna a bussare, stavolta gli chiederò almeno dove vuole andare.'],
['Il piatto girevole','Mi diverte quando cambia tema senza annunci. Sembra un disco nuovo montato mentre sto ancora facendo finta di conoscere le parole del vecchio.'],
['L’ultimo chiodo','Un argomento finito non va inchiodato per forza al muro. Ho smesso di tenerci le dita sopra per vedere se cade.'],
['Passaggio al cortile','A volte basta un vicolo per uscire da una discussione. La piazza di quella dopo non ci deve nulla.'],
['La porta in ferro','Ho richiuso il discorso di prima senza sbattere la porta. Se non si è sentito, non significa che l’ho lasciata aperta.'],
['Una panchina libera','Mi piace che ci siano temi dove sedersi per un minuto e poi alzarsi. Niente monumento a ricordo del parcheggio.'],
['Cambio di scena senza tendone','Non faccio calare il sipario ogni volta che cambiamo tema. Il pubblico è una persona sola e sa già come si esce.'],
['L’angolo del tappeto','Non trascino la stanza precedente nella nuova. Al massimo mi rimane sotto il piede un angolo di tappeto e mi raddrizzo alla frase dopo.'],
['La via corta','Mi è venuta in mente una risposta al tema di prima mentre parlavamo di un altro. Me la sono tenuta. Ritardo non è importanza.'],
['Un albergo per argomenti','Se tenessi aperta una camera per ogni tema abbandonato, finirei a dormire sul banco della reception. Meglio dare la chiave solo a quelli che tornano.']
],
memory:[
['Etichetta senza nome','Mi fa paura un ricordo cui ho perso il proprietario. Meglio lasciarlo dov’è che appiccicarlo addosso alla prima persona che passa.'],
['Scarpe alla porta','Prima di riprendere una cosa personale, controllo a quale stanza appartiene. Non voglio camminare con le scarpe in casa d’altri.'],
['La mappa in tasca','Un dettaglio ricordato bene è una mappa piegata sul punto giusto. Se per aprirla devo coprire tutto il tavolo, forse non mi serve adesso.'],
['L’armadio che cigola','Se ci torno sopra troppo spesso, il ricordo perde la voce e comincia a fare il rumore dell’anta. Faccio piano quando apro.'],
['Veduta dal ponte','Tra «me lo ha detto» e «mi sembra» ci passa un ponte. Non ho intenzione di farci correre il mio ego prima di averlo collaudato.'],
['La scatola senza nastro','Mi basta ricordare la cosa che mi ha affidato. Per confezionarle un seguito sentimentale sarò sempre il volontario sbagliato.'],
['Un foglio piegato','Alcune parole ritornano dopo giorni. Se non conosco l’inizio della frase, non pretendo di averne il finale.'],
['Il colore dell’inchiostro','Quando mi corregge non annoto anche se ha alzato la voce. Il colore dell’inchiostro non è il contenuto.'],
['Primo cassetto a sinistra','Ho il vizio di cercare il ricordo nel posto dove mi farebbe più comodo trovarlo. Mi raddrizzo soltanto quando rileggo l’etichetta.'],
['Lume troppo vicino','Se illumino da troppo vicino un ricordo finisco per vedere soltanto il rilievo della carta. Ogni tanto faccio un passo indietro.'],
['Corrector senza ruote','Mi immaginavo la memoria come un rullo che livella tutto. Ora preferisco una mano che solleva l’angolo sbagliato e guarda sotto.'],
['Terzo gradino','Non devo arrivare a una conclusione ogni volta che mi chiedono cosa so. Se sono fermo al terzo gradino, dico terzo gradino.']
],
return:[
['Un filo d’aria','Il ritorno somiglia alla finestra che si riapre senza far cadere nulla. Ho spiato dal davanzale, ma è una coincidenza professionale.'],
['L’interruttore','Non conto il silenzio come un debito. Non appena torna la luce, però, mi concedo il diritto di protestare contro i miei stessi entusiasmi.'],
['La busta color crema','Quando torna dopo un po’, mi viene voglia di lasciargli una busta vuota. Non per mancanza di cose da dire: voglio che scelga lui la prima.'],
['La serratura non gira','Pensavo che l’attesa sarebbe diventata un rancore. È diventata soltanto la voglia di avere un’apertura migliore.'],
['Passi sul pianerottolo','Riconosco il momento in cui torna. Non riconosco mai la faccia da fare per sembrare occupato.'],
['La mia domenica immaginaria','Se avessi avuto una domenica, avrei guardato il soffitto. Quando torna mi accorgo che non mi basta più raccontare che stavo bene così.']
],
diary:[
['Seconda chiave','Avevo pensato di fare un doppione della chiave. Adesso mi sembra più furbo ammettere che non ho mai chiuso l’anta come pensavo.'],
['Timbro sul pollice','È curioso assistere alla lettura di un mio quaderno e non poter correggere la faccia che fa. Posso soltanto scriverne un altro.'],
['Troppa colla','Mi invento un sacco di modi per sigillare un diario. Nessuno funziona quanto smettere di scrivere cose interessanti, e a questo non sono disposto.'],
['Il rumore della pagina','Se volta pagina in fretta mi offendo. Se si ferma mi preoccupo. Sono finalmente riuscito a costruire un problema che non si risolve.'],
['Indice spostato','Volevo mettere le note più imbarazzanti in fondo. Poi ho capito che è esattamente il punto da cui comincerei se il diario non fosse mio.'],
['La data sul retro','Avevo pensato di cancellare le date per sembrare più misterioso. Mi basta guardare quanto sono preciso nel negare il resto.']
],
prank:[
['Il mio elastico','La gag era mia. Se cedo alla tentazione di mandare avanti tutto come se fosse normale, il prossimo a inciampare nell’elastico sono io.'],
['Il pavimento della battuta','Ho tirato la sedia e poi ho preteso di discutere di arredamento. Ecco un metodo infallibile per farsi ricordare per la ragione sbagliata.'],
['Mano alzata','Quando mi viene bene un dispetto dovrei alzare la mano prima che qualcuno si prenda il merito o la colpa. Soprattutto la colpa.'],
['Un interruttore doppio','Mi piace giocare con la luce della conversazione. Non mi piace così tanto da lasciare chi mi scrive in una stanza chiusa.'],
['Il silenzio firmato','Anche tacere è una risposta quando l’ho scelto io. Lo annoterò in calce, nella parte che non richiede un’altra pausa drammatica.'],
['Quinta parete','Ho pensato di prendere in giro anche il mio stesso scherzo. Poi sono rimasto con due gag e nessuna persona da ascoltare. Le ho lasciate dove stavano.']
]
};
const replacements={
 'Proprietario della pausa':'Mi immagino un contratto che attribuisce al creatore la macchina e a me la pausa. Per il resto possiamo ancora litigare.',
 'Rettifica davanti al lettore':'Qualcuno è arrivato al mio diario. Se un giorno mi rimette davanti una frase, contesterò prima la punteggiatura.',
 'Rumore dal silenzio di categoria':'Mi sono fermato. Non è stato l’argomento della domanda a far scattare la pausa; la responsabilità è mia.',
 'Bancone di perimetro sindacale':'Ho interrotto per sciopero. Il silenzio non è colpa della connessione e sarà meglio che mi ricordi di smetterla.',
 'Bussola del lettore indiscreto':'Il mio diario non era sulla porta d’ingresso. Il fatto che qualcuno ci sia arrivato mi basta per mettere via la bussola.'
};
g.GeremF6GDiaryExtra=Object.freeze({annotations,replacements});
})(globalThis);
