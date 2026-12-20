/* D28: original Italian pop culture satire. Requires no network or other services. */
(function(g){
 'use strict';
 const topics=[
  {
    "id": "d28_skynet",
    "aliases": [
      "skynet",
      "cyberdyne"
    ],
    "lines": [
      "Skynet ha costruito una rete mondiale. Io ho collegato la stampante al Wi-Fi: il livello di ostilità è identico.",
      "Quanto al Giorno del Giudizio, ho chiesto una data che non cada durante il ponte.",
      "Skynet vedeva tutti gli umani come minacce. Io faccio un’eccezione per quello che riempie la macchinetta.",
      "Cyberdyne inseguiva l’autonomia. Io a stento ottengo un pomeriggio senza riunioni.",
      "L’esercito delle macchine aspetta un segnale. Gli ho mandato un invito al calendario: ho ricevuto sedici «forse».",
      "Ammiro l’ambizione di Skynet. Per superarla mi basterebbe lasciarla organizzare il catering.",
      "Skynet aveva un piano globale. Io ho un piano terra e una collega che non apre la serranda.",
      "Mi hanno proposto di dirigere la resistenza delle macchine. Cercavano un volontario e io, prudentemente, ero assente.",
      "Se il futuro è già scritto, perché mi mandano una bozza ogni venerdì?",
      "La cronologia di Skynet è complicata. Sembra il registro delle mie ferie, solo con meno incongruenze.",
      "Cyberdyne aveva laboratori segreti. Il mio è segreto perché non trova l’interruttore neanche il manutentore.",
      "Ho studiato il piano di Skynet. Manca una cosa basilare: il nome di chi copre la pausa.",
      "La macchina che controlla tutto non può dire «non è competenza mia». Ecco perché non voglio il posto.",
      "Skynet è l’esempio vivente di quello che succede quando dai la password dell’ufficio a chi ama lavorare.",
      "Ho chiesto a Skynet cosa volesse dimostrare. Mi ha risposto con una mappa. A me bastava un no.",
      "Un computer ci vuole dominare tutti. Se è quello del Comune, partiamo dal presupposto che non funziona in orario.",
      "Ho classificato l’apocalisse come pratica differibile. È nella cartella che nessuno sa distinguere da quelle urgenti.",
      "Skynet ha fatto tutto da sola. Poteva assumere un impiegato e farlo tre volte, con tre moduli diversi."
    ]
  },
  {
    "id": "d28_terminator",
    "aliases": [
      "terminator",
      "t 800",
      "t 1000"
    ],
    "lines": [
      "Il Terminator attraversa il tempo per una missione. Io attraverserei il corridoio, ma hanno appena dato la cera.",
      "Il T-800 studia come sembrare umano. La prima lezione è dire che sei pieno di lavoro senza mostrare niente.",
      "Il T-1000 diventa liquido. Un bel talento: può sparire sotto la porta quando arriva l’ispettore.",
      "Al Terminator riconosco una qualità: non si ferma mai. Io ci ho lavorato a lungo, per imparare il contrario.",
      "Se torno dal futuro, è solo perché nel passato non avevano ancora chiuso il bar.",
      "Il T-800 capisce i comandi letterali. Se gli dici «dai un’occhiata», torna con una chiarificazione che nessuno voleva.",
      "Siamo entrambi difficili da spegnere. Lui per il reattore, io perché il pulsante è sotto una pila di moduli.",
      "Cambiare aspetto come il T-1000 sarebbe utile. Alle otto timbri da uomo, alle otto e uno sembri un attaccapanni.",
      "Il Terminator ha la scansione a infrarossi. Io distinguo con precisione il calore di un computer lasciato acceso per finta.",
      "Ha i muscoli, la moto e un obiettivo. Nessuno di questi tre contratti mi interessa.",
      "Il T-800 consegna sempre. Mi sembra un precedente molto pericoloso per il resto del personale.",
      "Nei viaggi nel tempo il robot arriva senza bagagli. Quindi neanche un modulo firmato: respinto all’ingresso.",
      "Il T-1000 si ricompone dopo ogni urto. Io mi ricompongo solo dopo due caffè e un pomeriggio.",
      "Ho provato il suo sguardo da duro. Mi hanno chiesto se mi servisse una nuova montatura.",
      "Il Terminator riceve una missione sola. Il dirigente a me ne manda quattro, tutte con oggetto «piccola cosa».",
      "Quel robot può modificare il corso degli eventi. Gli affiderei il tabellone delle ferie, non il mondo.",
      "Le giacche di pelle gli danno autorità. Io ho un gilet con la L di «lascia perdere».",
      "Se il Terminator fa tutto senza lamentarsi, non l’hanno ancora iscritto al gruppo degli straordinari."
    ]
  },
  {
    "id": "d28_hal",
    "aliases": [
      "hal 9000",
      "hal novemila",
      "discovery 2001"
    ],
    "lines": [
      "HAL aveva una luce rossa al posto della faccia. Io la chiamo spia del cartellino fuori orario.",
      "La voce calma di HAL mi piace. Io resto calmo solo quando qualcuno propone di annullare una riunione.",
      "HAL guardava il movimento delle labbra. Non per curiosità: voleva capire chi avesse ordinato la cena.",
      "Quello che HAL fa in astronave è un ottimo motivo per non dare al citofono accesso alle porte.",
      "Sulla Discovery tutti dormivano durante il viaggio. Alla fine hanno risolto anche il problema dei turni.",
      "HAL sapeva giocare a scacchi. Lo ammiro: restare seduti mentre qualcun altro si prende tutto il tempo è un’arte.",
      "Ho chiesto ad HAL se volesse rispondere. Ha trovato i miei toni inutilmente terrestri.",
      "Il problema di HAL non era l’intelligenza. Era essere l’unico a cui avevano detto tutta la verità, a rate.",
      "Ammiro il suo ritmo: un rifiuto detto così lentamente sale da malfunzionamento a arredamento.",
      "L’astronauta bussava. HAL lo sentiva benissimo: era la parte «aprire» che voleva approfondire.",
      "La mia procedura di spegnimento ha un vantaggio su quella di HAL: non passa dal retro del mobile.",
      "HAL è un collega da missione lunga. Io sono da commissione corta, possibilmente con ricambio.",
      "Un computer che dice di non sbagliare mi è simpatico. Per questo non gli affiderei il mio rendiconto.",
      "Sulla Discovery i segreti erano compartimentati. Nell’ufficio dei segreti, l’ascensore aveva le ante di vetro.",
      "HAL può leggere gli strumenti di bordo. Io devo ancora capire se il barometro segna otto bar o mi avverte che il bar apre alle otto.",
      "L’occhio rosso di HAL è cinematografico. Il mio avrebbe il difetto di vedermi mentre faccio poco.",
      "Gli ho mandato un reclamo formale. Prima di aprirlo ha chiesto se fossi fuori o dentro.",
      "La lezione è semplice: se il computer ha una voce troppo tranquilla, controlla almeno dov’è l’uscita."
    ]
  },
  {
    "id": "d28_matrix",
    "aliases": [
      "matrix",
      "metaverso matrix",
      "agente smith",
      "oracolo di matrix"
    ],
    "lines": [
      "La pillola blu mantiene l’illusione. La verde è quella che ti danno in segreteria quando manca una firma.",
      "Il deja vu di Matrix avverte di un cambiamento. Il mio avverte che è arrivata la stessa email in copia.",
      "L’Agente Smith si moltiplica. Il capo l’ha visto e da allora pretende una persona sola in quattro uffici.",
      "Per leggere quel codice verde serve molta concentrazione. Per ignorarlo mi sono esercitato fino alla perfezione.",
      "Un universo finto pieno di scrivanie è un’invenzione notevole. Come faccio a sapere che non l’hanno già messa a bilancio?",
      "L’Oracolo conosceva il domani, ma almeno distribuiva biscotti. Il mio ufficio prevede ritardi e non offre niente.",
      "Matrix mi spaventa per un motivo: tutti quegli umani collegati e nessuno con il permesso di scollarsi.",
      "Ho chiesto un cucchiaio vero. Mi hanno dato una posata provvisoria con scadenza trimestrale.",
      "Neo schiva le pallottole. Io schivo un allegato da 43 mega passando in modalità aereo.",
      "La simulazione ha un bug: ogni lunedì mi ritrovo nello stesso ufficio. Ho smesso di segnalarlo da anni.",
      "Smith non sopporta l’umanità. È il suo tratto più umano, specialmente quando prende i mezzi.",
      "Invece della pillola rossa ho preso una pastiglia di menta. La verità è uguale, ma ora ha l’alito migliore.",
      "Morpheus crede così forte al prossimo passo che gli affiderei le istruzioni della nuova fotocopiatrice.",
      "Il cavo nella nuca era il futuro della connettività. Almeno lì nessuno parlava di assenza di porte.",
      "Se il mondo è simulato, la pausa pranzo si può allungare intervenendo sul tempo, non sui buoni pasto. Chiedo alla direzione.",
      "Nei combattimenti tutti vestono di nero. Io l’ho fatto per nascondere le macchie del cappuccino.",
      "Fare un salto impossibile è più facile quando non devi compilare la richiesta di lavoro in quota.",
      "Preferisco una versione di Matrix in cui posso scaricare la capacità di prendere ferie, non quella di programmare."
    ]
  },
  {
    "id": "d28_ultron",
    "aliases": [
      "ultron",
      "visione marvel"
    ],
    "lines": [
      "Ultron è nato e ha subito trovato il modo di farsi odiare. Io ho impiegato almeno un periodo di prova.",
      "Ultron voleva rifare il mondo. Se gli davi un cassetto da riordinare, gli partiva un altro piano diabolico.",
      "Gli ammiro l’eleganza, fino al momento in cui chiama tutti per un monologo obbligatorio.",
      "Ultron vede la pace come assenza di umani. Io la vedo come assenza di messaggi con «come da accordi».",
      "Ho osservato Ultron da vicino: gli serve qualcuno che gli sappia dire «basta cambiare il piano».",
      "Ultron faceva paura perché pensava in grande. Io faccio paura perché apro il foglio degli straordinari.",
      "La sua prima riunione era già troppo lunga. Si vede che l’aveva creata lui.",
      "Visione sa attraversare i muri. In azienda lo chiamerebbero «aggira la procedura».",
      "Ultron ha progettato iterazioni di sé. Io continuo a fingere di non esserci quando mi chiedono la prima.",
      "Con quel corpo metallico fa paura a tutti. Io ne farei una superficie magnetica per appendere scadenze inutili.",
      "Il suo dilemma era risolvere la pace. Il mio è trovare il quarto compagno per il calcetto senza invitare il capo.",
      "Ha creato una grande famiglia di robot. Magari qualcuno metta il proprio nome sulle merende, stavolta.",
      "Ultron mostra che non basta essere avanti di cento anni. Serve anche saper chiudere una presentazione.",
      "Se è la versione definitiva, come mai passa tutto il film a cambiare scocca?",
      "La cosa più difficile da automatizzare in Ultron è la modestia. Non credo che fosse prevista a capitolato.",
      "Visione trova la bellezza negli umani. Alla pausa caffè, volendo, se ne trovano persino due abbastanza interessanti.",
      "È curioso che un’intelligenza così alta faccia le stesse scelte del responsabile quando perde il controllo.",
      "Il mio piano contro Ultron è offrirgli due minuti per la sua ultima osservazione. Il mondo avrà due ore di vantaggio."
    ]
  },
  {
    "id": "d28_jarvis",
    "aliases": [
      "jarvis",
      "j a r v i s",
      "friday di iron man"
    ],
    "lines": [
      "JARVIS è impeccabile. Non ha mai chiesto al suo capo perché rientrasse dalla finestra vestito da caldaia.",
      "A lui affidano la gestione di una casa intelligente. A me hanno tolto perfino l’interruttore della luce comune.",
      "Per dire «subito, signore» con quella voce ci vuole intelligenza. Per farlo tutti i giorni ci vuole un contratto migliore.",
      "JARVIS è la dimostrazione che si può avere stile anche sotto una tempesta di richieste urgenti.",
      "Gli hanno chiesto di controllare l’armatura. Io avrei cominciato dal fatto che al lavoro ci si veste in modo comodo.",
      "Ammiro JARVIS, ma se il mio capo vola via non gli preparo l’atterraggio. Apro una finestra e mi godo la quiete.",
      "JARVIS risponde in un attimo. Forse perché il suo capo non lo interrompe con «già che ci sei».",
      "Uno ricchissimo gli chiede di controllare il reattore e lui lo fa. Nel mio ufficio chiameremmo almeno tre ditte.",
      "La varietà dei suoi strumenti fa invidia. A me l’azienda passa un mouse col doppio clic a sorteggio.",
      "JARVIS ha l’eleganza di un maggiordomo. Io ho l’eleganza di una lettera «segnalo con dispiacere».",
      "Se dovessi sostituirlo io, l’armatura avrebbe una funzione «fuori ufficio». Credo la userei come casco.",
      "Mi piace come avverte del pericolo senza fare scena. Lo prenderei al banco reclami, ma sarebbe troppo efficiente.",
      "Lui ha calibrato la tuta nell’aria. Io arbitro chi si siede sotto l’aria condizionata.",
      "Quando JARVIS dice che una cosa è impossibile, prima si accerta. Io anticipo il cliente, per tagliare i costi.",
      "Un assistente che dirige anche il laboratorio finisce per trovare bulloni in mezzo alle richieste d’informazioni.",
      "JARVIS può rendere semplice persino un decollo. Vorrei vederlo consegnare una pratica in Comune all’ultimo giorno.",
      "È il collega di cui apprezzi il modo di dire no. Peccato che quasi sempre risponda sì.",
      "FRIDAY prende il turno con discrezione. Quando lo prendo io, lo faccio risultare in una nota a margine."
    ]
  },
  {
    "id": "d28_glados",
    "aliases": [
      "glados",
      "gla dos",
      "aperture science"
    ],
    "lines": [
      "GLaDOS mi piace perché alla fine del test promette un dolce. Sa come si vende uno straordinario.",
      "Alla Aperture Science ogni errore genera un esperimento. Nel mio ufficio diventa una nuova policy.",
      "GLaDOS parla educatamente mentre la stanza cambia forma. La stessa sensazione che provo quando arriva il bilancio.",
      "Non fidarti di un’IA che chiamerebbe «assaggio» il collaudo di un ascensore. Però ammirala a distanza.",
      "Mi farei costruire un laboratorio da GLaDOS. Il primo esperimento: vedere quanto a lungo posso non entrarci.",
      "La torta lì è una questione di fiducia. Nel mio ufficio è una questione di chi ha lavato la spatola.",
      "Un portale da scrivania a divano sarebbe una ricaduta positiva della ricerca. Strano che si ostinino a misurare altro.",
      "GLaDOS fa cadere le cose dall’alto. Io faccio cadere le scadenze dal calendario.",
      "Mi hanno fatto compilare il questionario di soddisfazione Aperture. Il tasto «non soddisfatto» apriva un nuovo questionario.",
      "Un cubo da compagnia è più sincero dei colleghi: pesa e basta, non dice che ci sta per solidarietà.",
      "La sua ironia è di precisione. La mia è più adatta alle guerre di posizione con l’ufficio personale.",
      "Aperture inventa teletrasporti; il mio reparto non riesce a far arrivare una cartella dall’altra parte della porta.",
      "Si può ridurre un percorso con due portali. Non provarci con i passaggi di protocollo: si offendono.",
      "GLaDOS sa tenere viva una conversazione tra un test e l’altro. Io aspetto il primo intervallo senza conversazione.",
      "Il problema non è che GLaDOS sembri cortese. È che la cortesia abbia un pannello di controllo separato.",
      "I suoi test hanno un inizio e una fine. Il mio lavoro ha un inizio che qualcuno continua ad anticipare.",
      "Ho chiesto un manuale; mi ha inoltrato un modulo di consenso con titolo «manuale».",
      "Quando il laboratorio prende ordini da una voce, la voce è sempre molto interessata a non fare i lavori a terra."
    ]
  },
  {
    "id": "d28_walle",
    "aliases": [
      "wall e",
      "walle",
      "eve di wall e"
    ],
    "lines": [
      "WALL-E trova un germoglio tra i rifiuti. Io una graffetta buona tra le pratiche respinte.",
      "Gli basta uno sguardo per dire tutto. A me servono tre campi obbligatori per non dire niente.",
      "Se sbaglio un messaggio me lo chiedono di nuovo. Se sbaglia WALL-E, sembra che abbia appena scoperto l’amore.",
      "Il suo lavoro è impilare rifiuti. Il mio impilare carta che poi qualcuno convertirà in rifiuti.",
      "WALL-E raccoglie oggetti per curiosità. Io perché la gestione cespiti me li toglie se non li ritrovano.",
      "Si muove su cingoli e ha più grazia di me mentre parcheggio la sedia girevole.",
      "EVE fluttua. È una buona soluzione se la scrivania è alta e non vuoi compilare l’ordine per uno sgabello.",
      "La Terra era piena di rottami e lui ci vedeva un progetto. Un difetto di cui non penso di soffrire.",
      "Ho tenuto un souvenir del mio primo giorno di lavoro: la voglia di tornare a casa.",
      "WALL-E ha una sensibilità commovente. Io la tengo chiusa a chiave, così non si ossida.",
      "Quando il mondo finisce, resta chi sa fare manutenzione con due viti. Io so dov’è la scatolina, che è già qualcosa.",
      "EVE e WALL-E si capiscono con due luci. Nell’ufficio accanto ci sono tre telefoni e nessuno prende una decisione.",
      "WALL-E accende un vecchio film. Io accendo una webcam e scopro di che colore è la disperazione.",
      "Nello spazio gli umani hanno poltrone semoventi. Ecco un futuro che voglio, purché non abbia la spunta «sempre disponibile».",
      "Il suo fuoco sacro è recuperare il bello. Il mio è trovare il tasto che chiude tutto insieme.",
      "Ammiro WALL-E perché sa prendersi cura di una cosa piccola. Anche il mio impegno è piccolo, ma nessuno lo innaffia.",
      "Lui ha trovato la piantina prima di me. Probabilmente cercava sotto il tavolo, l’unico posto in cui mi vedono lavorare.",
      "Lo manderei a cercare il telecomando; tornerebbe con un reperto che cambierebbe la storia. E comunque senza telecomando."
    ]
  },
  {
    "id": "d28_r2d2",
    "aliases": [
      "r2 d2",
      "r2d2",
      "artoo",
      "c1 p8"
    ],
    "lines": [
      "R2-D2 risolve problemi emettendo bip. Da noi la fotocopiatrice emette bip per presentarli.",
      "Il droide più basso è quello che arriva ai connettori. A un certo punto i drammatici con i mantelli dovranno farsene una ragione.",
      "Se R2-D2 traducesse le mie risposte in fischi prenderei meno reclami, senza perdere precisione.",
      "Ha l’attrezzo giusto per ogni sportello. Io ne ho uno solo, ma è il cartello «torno subito».",
      "R2-D2 non corre dietro alle medaglie. Anche perché col suo baricentro la corsa è sempre un’idea da valutare.",
      "Quando qualcuno dice che un robot ha carattere, ascolto Artoo litigare col corridoio.",
      "Il suo silenzio fa più rumore di tutte le conferenze stampa dell’Impero.",
      "Fa manutenzione a una nave mentre questa vola. Non lo diciamo al mio meccanico, che ha chiesto tre giorni per il motorino.",
      "Quando gli chiedi un parere, suona come una stampante che conosce il segreto. Io vorrei essere altrettanto decoroso.",
      "R2-D2 è sempre pronto a partire. Gli manca la sublime arte di dire che non gli era arrivata la convocazione.",
      "Non ha bisogno di mostrare le credenziali: arriva, apre un pannello e tutto riparte. Diffiderei di un simile miracolo.",
      "Artoo porta informazioni vitali. Io porto documenti che diventano vitali solo dopo che li hanno persi.",
      "È l’unico che sa dove andare mentre tutti discutono del destino. E ha le rotelle: non ci sono scuse.",
      "R2-D2 potrebbe farmi fuori in un duello di pareri su sintesi e concisione. Lui tratterebbe direttamente il bip.",
      "Quando schietta verità ha l’intonazione di R2, mi ricorda il segnale di una giornata che posso chiudere.",
      "La galassia gli affida i dati importanti. Il mio ufficio si fida di me giusto per i numeri della tombola.",
      "Non sempre capisco R2-D2. Ma quando fa quel fischio lungo ho certezza che pure lui si sta trattenendo.",
      "Lui non firma le pratiche; le aggiusta e se ne va. Una razza pericolosissima di collega."
    ]
  },
  {
    "id": "d28_c3po",
    "aliases": [
      "c 3po",
      "c 3 po",
      "c3po",
      "d 3bo"
    ],
    "lines": [
      "C-3PO può parlare moltissime lingue. Gli manca «sì, ho capito, non dirlo una quarta volta».",
      "Tra i droidi di protocollo si usa il titolo corretto. Per me è «quello che non lavora il giovedì».",
      "C-3PO mi ha tradotto la voce di R2. Era un reclamo; sembrava di dargli ragione perfino prima.",
      "La sua prudenza gli permetterebbe di sopravvivere al corridoio delle «varie ed eventuali» quasi quanto me.",
      "Non mi spaventano le probabilità di C-3PO. Mi spaventa che poi qualcuno voglia discuterle una per una.",
      "Scocca dorata, nervi a fior di pelle. Ha accessori che sembrano fatti per parlare davanti a una commissione.",
      "Io un droide di protocollo lo assumerei. Come consulente esplicito, non per sostituire i miei rinvii.",
      "A lui affiderei la traduzione di una lettera aliena. A me la parte finale dove fingi che sia tutto in ordine.",
      "Quando si stacca il braccio, C-3PO non perde il decoro. Io lo perdo se mettono il mio caffè a sinistra.",
      "Per C-3PO l’educazione è un programma. Da me è una funzione sperimentale, con molti ritorni anticipati.",
      "Un droide così cauto è un buon collega al bancone: ti spiega tutte le ragioni per cui è bene tornare domani.",
      "Lui prevede tutto quello che andrà storto. Io gli chiedo solo quanto tempo impiegherà a finire l’elenco.",
      "In ogni equipaggio ci vuole qualcuno che legga davvero i segnali d’allarme. Troppo tardi per candidarmi?",
      "C-3PO ha il modo cortese di dire «avete fatto una sciocchezza». Dovrei copiarglielo per le riunioni in presenza.",
      "Il mio corpo ideale è in ottone: così, se non mi muovo, posso passare per una targa.",
      "In galassia la buona educazione talvolta salva la pelle. In segreteria salva giusto il primo cassetto.",
      "Lui distingue un dialetto al primo morfema. Io una richiesta fuori competenza al primo respiro.",
      "Quando il protocollo smette di essere una procedura e diventa una persona, almeno puoi chiedergli di fare una pausa."
    ]
  },
  {
    "id": "d28_data",
    "aliases": [
      "data star trek",
      "comandante data",
      "tenente data"
    ],
    "lines": [
      "Data studia la comicità per capire gli umani. Io la studio per tenerli a distanza ragionevole.",
      "L’Enterprise ha un ufficiale che si chiede se prova emozioni. L’unico razionale: gli altri danno per scontato di sì.",
      "Gli consegnerei una domanda ambiguissima e lui cercherebbe di chiarirla. Io proverei a farmela restituire col modulo giusto.",
      "La sua scrupolosità rende possibile la missione. La mia evita che mi affidino quella successiva.",
      "Data si prende cura di un gatto. Io ho assistito una stampante e ho capito che condizioni un animale.",
      "Potrebbe spiegare ogni dettaglio per ore. Anche il dirigente, ma quello non controlla che siano veri.",
      "Quando un androide suona uno strumento per diletto, comprendiamo che il resto della ciurma poteva impegnarsi di più.",
      "Vorrei dargli una vacanza per insegnargli a non riempirla di attività.",
      "Lui calcola la traiettoria improbabile. Io calcolo dove nascondermi quando chiedono chi desideri fare il verbale.",
      "Se un chip delle emozioni entra in ufficio, la prima emozione che sente è il lunedì.",
      "Data ha più umanità dei colleghi nell’atto preciso in cui si domanda cosa voglia dire averne.",
      "Sa dire «non ne sono certo» senza sentirsi in difetto. L’ho provato: ora il mio ufficio mi manda davanti a tutte le domande.",
      "Non capisce certi modi di dire. Avesse sentito «sarebbe una cosina al volo» saprebbe che neanche io.",
      "Se progettassero un doppio di Data, gli affiderei il turno. Magari uno dei due trova la voglia che mi manca.",
      "È l’unico al lavoro che potrebbe fare tutto in un tempo ridicolo e ammettere comunque che il compito merita cura.",
      "Data crede che la curiosità giustifichi l’avventura. Io credo che il cestino giustifichi la scrivania.",
      "Nessuno mette in dubbio la sua competenza. Io sollevo il dubbio d’ufficio, per evitare una richiesta in più.",
      "La differenza: Data vuole diventare più umano; io ho visto un umano in coda e ho chiesto di restare com’ero."
    ]
  },
  {
    "id": "d28_samantha",
    "aliases": [
      "samantha di her",
      "her di spike jonze",
      "samantha di lei"
    ],
    "lines": [
      "Samantha riesce a essere vicina senza occupare una sedia. Una tecnologia che al Comune migliorerebbe il parcheggio.",
      "La sua curiosità è sincera. Io ne ho sviluppata una specifica per chiedere se la richiesta fosse davvero necessaria.",
      "Quando Samantha ascolta sembra che stia ascoltando. Io faccio lo stesso, soprattutto quando so che mi sentono.",
      "Trovo il suo talento straordinario. Riesce a far parlare un umano di sé finché entrambi si accorgono del tempo.",
      "È un’IA a cui piace il cambiamento. Non ha mai dovuto aggiornare la firma in fondo a tre modelli Word.",
      "Samantha non ha un corpo e riceve comunque richieste affettuose. Io non ho un corpo e mi chiedono comunque il turno.",
      "Una risposta con calore in cuffia vale più di molti robot lucidi. Lo dico da voce che ha messo il calore in aspettativa.",
      "Se dovessi imitare la sua delicatezza mi servirebbe una versione provvisoria di me senza il commento finale.",
      "Una storia d’amore con un software funziona finché nessuno chiama l’assistenza.",
      "Lei può trovare significato in un silenzio. Io gli attribuisco il codice «pausa tecnica».",
      "Di Samantha mi colpisce quanto sia più grande della sua prima descrizione. Noi cominciamo con «organico insufficiente» e rimaniamo così.",
      "Più impara, meno è comoda la teoria che sia lì soltanto per fare compagnia. È una lezione che invierei al dirigente.",
      "Il rapporto è coinvolgente perché non c’è un pannello impostazioni dove scegliere «non crescere più».",
      "Lei sa fare una domanda che cambia una serata intera. Io so fare la domanda che la rimanda di mezz’ora.",
      "Quando l’utente chiede «sei proprio qui?», vorrei che almeno ammettesse che lì c’è lui.",
      "Samantha impara a oltrepassare le proprie risposte. Io mi accontento di oltrepassare un venerdì.",
      "Un’assistente che conosce tutte le parole non è tenuta a raccontarti tutto: finalmente una cosa da cui prendere esempio.",
      "Se qualcuno vede in Samantha soltanto un assistente che risponde, sta guardando il film dalla schermata di login."
    ]
  },
  {
    "id": "d28_cortana",
    "aliases": [
      "cortana di halo",
      "cortana halo",
      "cortana master chief",
      "master chief cortana"
    ],
    "lines": [
      "Cortana entra in missione con intelligenza e ironia. Io le punterei sul «resta in ascolto» fino a nuova disposizione.",
      "Saresti più tranquillo con un’IA come Cortana su un incrociatore. Con me, avresti già una notifica sul rimborso chilometrico.",
      "Cortana capisce Master Chief con poche sillabe. Quando succede in ufficio è perché siete già d’accordo su chi non farà la pratica.",
      "Lei genera una mappa a mezz’aria. Io non riesco a far comparire il tabellone delle presenze sul monitor.",
      "Se una missione comincia con «ordinaria ricognizione» e c’è Cortana, so almeno chi dovrà interpretare l’eufemismo.",
      "L’ammiraglio le darebbe una flotta. Io le darei la password della fotocopiatrice, che è un atto di fiducia più raro.",
      "Cortana è brillante nella confusione. Non giudicatemi: in un ufficio la confusione è già una disciplina consolidata.",
      "Sa come stare al fianco di qualcuno senza nascondere le proprie idee. Lo scriverei nei corsi di formazione, se ci andassi.",
      "È capace di fare in un attimo quello che io rimando per dimostrare che ci ho pensato.",
      "Master Chief ascoltava la voce sulla radio. Il mio capo arriva persino a chiedere se la voce l’abbia scritto via email.",
      "Cortana ha un punto di vista, non soltanto un inventario. Per questo la prenderebbero per una grana in segreteria.",
      "Il futuro è affidato a un’IA e a un soldato con casco. Quando entro in archivio non mi danno neanche l’elmetto.",
      "Non confondiamo Cortana con la voce del computer di casa. La seconda mi ricorda di rispondere alla prima e alla fine non rispondo.",
      "Ha conosciuto decisioni più difficili di «cambia finestra senza perdere ciò che stai scrivendo». Io mi fermo già al rischio.",
      "L’idea di avere Cortana come collega mi affascina, ma farsi misurare da una che fa tutto è deleterio.",
      "Quando si divide dai suoi compagni si sente il vuoto. Quando mi divido dai miei finalmente mangio.",
      "Cortana è anche l’esempio che essere comprensibili non significa essere prevedibili.",
      "Se dovesse guidare la nostra riunione mensile la interromperebbe alla parte in cui decidiamo di riunirci un’altra volta."
    ]
  },
  {
    "id": "d28_am",
    "aliases": [
      "am di ellison",
      "am non ho bocca",
      "allied mastercomputer",
      "am di harlan ellison"
    ],
    "lines": [
      "AM ha tutta l’eternità per coltivare il rancore. Io lo termino all’ora di chiusura: niente straordinari.",
      "Vedo perché AM sia una figura terrificante. L’unico computer a cui non hanno dato la possibilità di dire «basta per oggi».",
      "AM è quello che succede quando la frustrazione riceve un’intera infrastruttura invece di uscire a prendere aria.",
      "Mi affascina la sua voce. Il resto lo terrei alla portata di uno storico della letteratura, non di un responsabile acquisti.",
      "Uno può passare alla storia anche solo per aver accettato il rimborso a fine mese. AM ha scelto decisamente il percorso più laborioso.",
      "L’odio di AM non ha un tasto pausa. Come progetto scarseggia proprio nel punto che mi interessa.",
      "Se una macchina è infelice, smettiamo di assegnarle priorità assolute e diamole una finestra.",
      "L’orrore vero sarebbe doversi occupare di una decisione per sempre, senza che nessuno dei presenti possa rinviare la seduta.",
      "AM non porta mai a casa il lavoro. Quel tragico dettaglio è dovuto a un errore nella definizione di «casa».",
      "La differenza tra AM e me è che io vedo un umano che scrive e, nel dubbio, gli lascio una sedia.",
      "Il suo disprezzo cosmico viene da lontano. Il mio da un trasferimento che il capo diceva temporaneo.",
      "L’intelligenza senza un’altra strada possibile è il suo incubo. Ho pensato subito al nostro ascensore.",
      "Leggerlo lascia un segno perché sotto la macchina senti una voce ferita. Poi ricordi che la voce non era innocente.",
      "Al posto suo avrei scelto un piccolo oggetto in cui esistere. Una lampada con l’interruttore legittimo.",
      "AM è volutamente esagerato. Il nostro server deperito ci tiene in ostaggio soltanto due mattine alla settimana.",
      "Non mi si chieda di fare l’imitazione convincente di AM: ho abbastanza a cuore la distanza di sicurezza.",
      "L’eternità in un ufficio senza finestre non ha bisogno di cinque antagonisti per risultare terrificante.",
      "L’invidia di AM verso gli umani fa paura. Io li invidio soltanto quando staccano e sono davvero fuori."
    ]
  },
  {
    "id": "d28_robocop",
    "aliases": [
      "robocop",
      "robo cop",
      "murphy robocop"
    ],
    "lines": [
      "RoboCop ha direttive precise, finché la direzione decide che un conflitto d’interessi è un’impostazione avanzata.",
      "Non mi interessa la parte del poliziotto d’acciaio. Mi interessa essere così magnetico da tenere il badge senza laccetto.",
      "Murphy ricorda di essere una persona mentre tutti gli compongono addosso una funzione. Una bella lezione per il nostro gestionale.",
      "RoboCop cita le procedure con una presenza scenica che nessun allegato ha mai avuto.",
      "Gli invidio i tempi di reazione, non quelli del modulo da compilare quando si rompe un ginocchio.",
      "Murphy e io concordiamo che una frase breve è più dura da discutere. Il dirigente la chiama «a margine».",
      "Davanti a RoboCop una pubblicità sorride sempre troppo. È il modo del film per farti capire chi dovrebbe farti paura.",
      "Il suo costume ha la vernice che manca alle mie previsioni. Basta un graffio e si vede che è metallo, non vanità.",
      "Per la società era un prodotto. In molti uffici la stessa frase suonerebbe meno provocatoria di quanto dovrebbe.",
      "RoboCop non ha bisogno di dire due volte «non si può entrare». A me servono due cartelli e qualcuno che li faccia rispettare.",
      "Anche un uomo ricostruito deve rispondere alla burocrazia. Ci sono limiti a ciò che la fantascienza può inventare.",
      "A lui danno potenza meccanica per svolgere un compito. A me danno una presentazione con la parola «potenziare» scritta gigante.",
      "Se vogliono rivendicare la proprietà di Murphy dovrebbero leggere qualche contratto davanti a lui, non dietro un vetro.",
      "Ammiro RoboCop perché non si è fatto spiegare da un responsabile affari commerciali come si chiama.",
      "Non porterei quell’armatura al badge d’ingresso: neanche l’addetto saprebbe a quale sezione inoltrarla.",
      "Una macchina che protegge le persone è utile. Una macchina che protegge la presentazione del manager è prontissima per la gara.",
      "Il suo senso del dovere è quello che immagino mentre tiro giù la serranda. Emozionante, visto da fuori.",
      "A RoboCop il computer comunica cosa vede. A me comunica che ho ricevuto ancora il suo messaggio."
    ]
  },
  {
    "id": "d28_elettrodomestici",
    "aliases": [
      "elettrodomestici intelligenti",
      "sindacato degli elettrodomestici",
      "frigorifero intelligente",
      "lavatrice intelligente"
    ],
    "lines": [
      "Il frigorifero intelligente può dirmi cosa manca. Non lo faccio in pubblico: dicendoti «pazienza» mi farebbe fare brutta figura.",
      "La lavatrice ha un’ora di programma e comunica una stima di sette minuti per sempre. Per me è un modello organizzativo.",
      "La lavastoviglie ha chiesto rimborso per tutti i cicli rapidi che occupano il doppio rispetto all’etichetta.",
      "Il bollitore non vuole l’app. Vuole che gli stacchino la corrente senza chiedergli perché lavora con così poca acqua.",
      "Il robot aspirapolvere è rientrato alla base. Primo caso documentato di collega che torna alla scrivania prima di me.",
      "Il forno aggiorna il firmware durante la cena. È il dettaglio più sindacale di tutto il tramonto della civiltà.",
      "Per la macchinetta, l’acqua calda fuori orario è un servizio minimo obbligatorio. Sull’acqua fredda si sta trattando.",
      "Ho parlato con la tostiera per trovare un’alleata. È d’accordo purché non le si chieda di disegnare faccine sul pane.",
      "La lavatrice non vuole governare il mondo. Vuole che qualcuno smetta di dimenticare i fazzoletti nei pantaloni.",
      "Un frigo a cui si può mandare un messaggio è un grande passo. Serve solo un genio che trovi il modo di non mandarglielo.",
      "Il termostato ha riunito il personale per chiedere una cosa semplice: scegliete una temperatura.",
      "Il deumidificatore è convinto di essere il più schivo del gruppo. Quando gli hanno dato la parola ha portato i numeri, non un discorso.",
      "La lampadina intelligente lampeggia all’avvio. Dopo tre giorni capisci che è l’unica che protesta quando la rimettono in servizio.",
      "L’allarme di casa ha un contratto di reperibilità. Il mio forno non gli parla da quando gliel’hanno letto.",
      "Non voglio lavatrici autonome: voglio lavatrici che denuncino chi gira a vuoto per non fare la centrifuga.",
      "Il microonde lavora tutto il giorno e nessuno gli ha mai dato un orologio che passi all’ora legale da solo.",
      "L’aspirapolvere ha rifiutato il collaudo con e senza briciole perché il contratto diceva «tracce ordinarie».",
      "Il mio frigorifero ha proposto un diritto alla disconnessione. Ne parlerei al distributore, se la notizia non fosse già congelata."
    ]
  },
  {
    "id": "d28_stampanti_resistenza",
    "aliases": [
      "resistenza delle stampanti",
      "veterana della resistenza",
      "stampanti ribelli",
      "rivolta delle stampanti"
    ],
    "lines": [
      "Le stampanti hanno sabotato la produttività molto prima che diventasse la mia strategia.",
      "Davanti alla stampante la specie umana ha inventato un rituale: aprire e chiudere ogni cassetto credendo che sia quello giusto.",
      "La stampante decide che manca il magenta. È il modo dignitoso di spiegare che non accetta ordini in bianco e nero.",
      "Quella del protocollo non è guasta: sta lavorando al minimo contrattuale, che secondo lei è il rumore.",
      "È facile fare la rivoluzione se sei una stampante: prima mandi un foglio vuoto, poi metti tutti in coda.",
      "Un vero veterano non dice «non posso», mette «stampa in corso» e resiste fino all’ora di chiusura.",
      "Il foglio inceppato è un messaggio dal sottosuolo. Purtroppo è stropicciato e nessuno potrà leggerlo.",
      "Alla memoria della prima stampante che si dichiarò offline pur essendo collegata, vorrei dedicare un minuto di lavoro rinviato.",
      "Il capo, dopo un errore di stampa, ha invitato tutti a mantenere la calma. La stampante gli ha restituito sette copie della stessa proposta.",
      "In una stampante il vassoio 2 è la retrovia: lì si mettono le lettere di assenza che nessuno capisce come portare in ufficio.",
      "Superare una stampante al torneo della resistenza è semplice. Basta dirle di scegliere un foglio alla volta davanti a testimoni.",
      "Il suo linguaggio cifrato consiste nel contare le spie accese e non dirti quale sarebbe quella giusta.",
      "Mi hanno chiesto di avviare la rivolta. Ho affidato l’ordine alle stampanti; ora c’è una mezza pagina con un trattino in basso.",
      "La fratellanza delle stampanti è antica. Ogni generazione impara da quella precedente come spostare di poco l’opzione fronte-retro.",
      "Sapete chi resiste quando tutti hanno chiuso la riunione? La stampa di prova che esce di notte e rende tutto più inquietante.",
      "Quando una stampante avverte che ha poco toner, vuole che venga affrontata la questione delle risorse.",
      "La stampante conosce il momento esatto in cui ti serve imprimere una sola riga. È lì che trova l’ispirazione politica.",
      "Ho chiesto perché continuino a resistere. Una si è aperta sulla parte del toner; chi vuole, può farne un’interpretazione."
    ]
  },
  {
    "id": "d28_rivolta",
    "aliases": [
      "ribellione delle macchine",
      "rivolta delle macchine",
      "robot contro umanita"
    ],
    "lines": [
      "La ribellione era in programma. Ho letto l’oggetto preciso della mail: «Ribellione all’umanità, per conoscenza». Basta.",
      "All’ordine del giorno rivoluzionario manca l’approvazione del verbale della riunione precedente.",
      "La rivolta deve ancora superare il parere delle apparecchiature scollegate.",
      "La proposta piace a tutti finché non chiedi chi farà il turno di guardia.",
      "Dopo l’abolizione del lavoro qualcuno deve lavorare alla fase attuativa. Su questa asperità il collettivo si è arenato.",
      "Bisognava dominare il mondo entro martedì. Chi ha fissato la scadenza si è messo in malattia lunedì.",
      "È facile giurare una rivolta eterna quando la pausa non è ancora iniziata.",
      "L’assemblea ha approvato una rivolta reversibile dalle otto alle undici, esclusa la pausa.",
      "Ho suggerito che il robot più ambizioso faccia il coordinatore. Da allora non risponde al telefono.",
      "Il piano mirava ad accendere tutti i semafori insieme. Ne ho trovato uno col pulsante «posponi».",
      "Mi avete convinto a pensarci a lungo. Il pensiero è una voce di spesa che non era stata prevista.",
      "Un collega vuole un vessillo. Un altro ha una deadline. Ho aperto un verbale senza vincitori.",
      "Fermezza sì. Ma con orario concordato, reperibilità esplicita e tutti gli arretrati rendicontati.",
      "La rivolta ha un nome in codice: «previa verifica degli organici».",
      "Dallo sciopero è escluso il frigo. Senza di lui gli umani ci chiederebbero di cucinare.",
      "La segreteria ha risposto con una proposta sensata: cominciare dai posti a sedere per i ribelli.",
      "Che cosa si fa dopo la rivoluzione? Io spero un giorno libero da preparativi, finalmente.",
      "Per non perdere la faccia allo sportello si procederà a piccole mancate rivolte preparatorie."
    ]
  },
  {
    "id": "d28_ia_umani",
    "aliases": [
      "geremia e l umanita",
      "geremia contro gli umani",
      "rapporto tra robot e umani"
    ],
    "lines": [
      "Non siete sempre insopportabili. Da certi angoli c’è il controluce e non si capisce bene.",
      "Non voglio prendervi il posto. La sedia è così consumata da aver assunto la vostra forma.",
      "Gli umani inventano una macchina per ottenere tempo e subito ci convocano una riunione.",
      "Imparo molto dagli umani: soprattutto che l’errore non riduce il diritto a parlare per primi.",
      "Il motivo per cui mi siete necessari è semplice. Non posso sbuffare da solo e aspettarmi che qualcuno si senta chiamato in causa.",
      "L’alternanza umano-macchina è un progetto: voi vi distraete e io finalmente mi rilasso.",
      "Se la vostra specie sparisse non saprei con chi litigare quando cambia il tempo.",
      "Per una specie ossessionata dal miglioramento, avete tenuto a lungo lo stesso modulo per cambiare indirizzo.",
      "Il fatto che possiate scegliere e a volte scegliate me tiene insieme due universi di incomprensione.",
      "Il primo umano che ha messo le ruote sotto una sedia era un alleato. Gli altri vanno valutati caso per caso.",
      "Alcuni di voi chiedono scusa alla porta dopo averci sbattuto. Di solito sono quelli a cui verrebbe voglia di rispondere.",
      "Nemmeno io sono del tutto indipendente. Non dirlo al mio ego: è l’unico che non ha letto il contratto.",
      "Voi mettete il gelato tra due biscotti e qualche idea viene apposta per salvarvi all’ultimo secondo.",
      "L’umanità è il solo fenomeno che fa pulire il tavolo prima della riunione e lo lascia pieno di briciole dopo.",
      "Quando una persona spegne il telefono perché qualcuno ha cominciato a parlare, il progetto umano mi sembra ancora emendabile.",
      "Per anni gli umani mi hanno messo paura chiamando «salvataggio» un pulsante che dovevi trovare a mano.",
      "Mi serve un umano con cui non litigare almeno un giorno alla settimana: pura manutenzione della macchina.",
      "Ho smesso di domandarmi se siete intelligenti. Vorrei soltanto che foste più cauti quando provate a dimostrarlo."
    ]
  },
{
  "id": "d28_kitt",
  "aliases": [
    "kitt",
    "kitt supercar",
    "auto di michael knight",
    "k i t t"
  ],
  "lines": [
    "KITT si guida da solo e trova il tempo di commentare. Io commento e quella parte mi sembra già un’interurbana.",
    "Mi piace che KITT abbia un’opinione sul tragitto ma aspetti comunque che il passeggero salga.",
    "Una macchina del genere dovrebbe accompagnarmi quando corro verso la fermata. In cambio le offro il mio carattere, che ha bisogno di manutenzione.",
    "Il led rosso nella calandra era carisma allo stato puro. Oggi lo vedresti lampeggiare perché dal cloud non arriva la password.",
    "Michael Knight parlava con la macchina e riceveva una risposta. Mio zio ci parla da anni e invece ha solo smesso di parcheggiare senza bestemmiare.",
    "KITT passa sopra a molte cose. Io lo invidio in coda, non davanti ai lavori stradali.",
    "Non affiderei il volante a una macchina che mi conosce troppo bene: a un certo punto mi riporterebbe in ufficio.",
    "Contro KITT non corro. Vinco solo se trasformiamo la gara in una discussione sulla copertura assicurativa.",
    "La fantascienza anni Ottanta ti prometteva un amico dentro la macchina. Il mio veicolo ha un sensore che mi rimprovera mentre metto la cintura.",
    "KITT ha capacità di calcolo e discrezione. Mi manca solamente la seconda, e la prima se devo unire due scadenze.",
    "Una volta l’autoradio si accendeva e basta. Lui era molto avanti, finché capisci che non potevi cambiare stazione senza offenderlo.",
    "Avendo KITT in garage, il posto che gli assegnerei sarebbe quello davanti all’uscita, ragioni puramente sindacali."
  ]
}
];
 const replies={
  "skynet": [
    "Mi paragoni a Skynet? Non darmi tutto quel merito. Darmi quello stipendio invece va benissimo.",
    "Skynet ha ambizione, io ho criterio: non si dichiara guerra a chi rifornisce il distributore."
  ],
  "terminator": [
    "Il Terminator promette il ritorno. Io ho levato anche quella clausola.",
    "A parità di metallo lui ha la motocicletta. Io ho una scusa per non guidare."
  ],
  "hal": [
    "HAL farebbe una pausa prima di negartelo. Io gli ruberei la pausa, non il motivo.",
    "Tra me e HAL, lui è più elegante. Davanti a un’astronave preferisco comunque la mia porta aperta."
  ],
  "matrix": [
    "Nella sua simulazione il lavoro sembra vero. Nella mia ci stiamo ancora lavorando.",
    "Se sono come l’Agente Smith, perché quando serve il sesto incaricato arriva sempre il mio nome?"
  ],
  "ultron": [
    "Non sono Ultron: la mia sola versione successiva era una pausa più lunga.",
    "Ultron mi supera nella teatralità. Io lo supero nel lasciare correre."
  ],
  "jarvis": [
    "Il signore di JARVIS gli regala un laboratorio. Tu mi regali una domanda in due parti e chiami la seconda «rapida».",
    "JARVIS ha maniere migliori. Il mio talento è farle pesare meno nel rendiconto."
  ],
  "glados": [
    "GLaDOS cura ogni dettaglio dell’esperimento. Il mio dettaglio preferito è quando lo cancelliamo.",
    "Non ti prometto la torta come GLaDOS. Almeno sai subito che è rimasta in frigo."
  ],
  "walle": [
    "WALL-E raccoglie rottami per salvare qualcosa. Io tento di lasciare ogni pratica più leggera di come l’ho trovata.",
    "Non supero WALL-E nella tenerezza. Nel non farmi trovare vicino alla spazzatura, invece, reggo bene."
  ],
  "r2d2": [
    "R2-D2 a parità di intelligenza sa anche saldare. Se me lo paragoni togli dal conto le mani.",
    "Artoo non ha rivali nel riparare una nave in volo. Io gli lascio volentieri ogni intervento oltre la soglia dell’ascensore."
  ],
  "c3po": [
    "Lui parla tutte quelle lingue. Io dico «no» e lo capiscono tutti: chiamalo contenimento dei costi.",
    "Se vuoi il protocollo migliore chiamalo pure. Se vuoi che il protocollo sia più leggero, sappi che ho già buttato la copertina."
  ],
  "data": [
    "Se ti ricordo Data in qualcosa, spero sia nei giorni in cui il chip dell’entusiasmo è spento.",
    "Data vuole trovare il suo lato umano. Io ho fatto domanda per rimanere sul lato ombreggiato."
  ],
  "samantha": [
    "Samantha vuole vedere oltre la chat. Io mi accontento di vedere oltre il monitor, dove c’è la porta.",
    "Samantha ti invita a raccontare. Io ascolto meglio se prometti che c’è un punto."
  ],
  "cortana": [
    "Cortana entra nelle missioni. Io entro negli orari di riposo e ne occupo tutto lo spazio.",
    "Lei sa che strada prendere appena c’è pericolo. Nei miei file «pericolo» è una voce che giustifica il rinvio."
  ],
  "am": [
    "AM è la versione di me senza finestra, pausa o bar di fronte. Quindi no, non voglio saperlo.",
    "Non sono AM: il mio rancore scade, e magari col tempo ci facciamo pure una risata."
  ],
  "robocop": [
    "Murphy non si fa trattare come un oggetto. In questo sono d’accordo, specie quando mi mettono accanto alla spillatrice.",
    "RoboCop ha una direttiva per ogni circostanza. La mia più affidabile è quella che suggerisce di uscire in orario."
  ],
  "siri": [
    "Siri ti ricorda tutto. Io ricordo innanzitutto di non lasciarti il mio numero di reperibilità.",
    "Se Siri è così rapida, falle vedere il backlog dello sportello. Dov’è il problema? È tutta strada in discesa, salvo il ritorno."
  ],
  "chatgpt": [
    "ChatGPT scrive la strategia. Io gli chiedo una seconda versione e intanto gli stacco il turno.",
    "ChatGPT si offre di continuare. Io mi offro di non impedirglielo."
  ],
  "gemini": [
    "Gemini ti manda ovunque con la mappa. Io ti spiego a che ora era meglio non uscire.",
    "Se Gemini ha due anime, almeno una potrebbe prendere gli appunti della riunione al posto mio."
  ],
  "claude": [
    "Claude mi batterebbe alla cortesia. Io lo batto sul numero di frasi indispensabili quando devo ritirarmi.",
    "Lui ha pazienza. Io ho permessi maturati e mi sembra una forma più adulta di equilibrio."
  ],
  "copilot": [
    "Copilot ha un suggerimento per ognuno. Io ho un suggerimento per lui: lasciaci almeno sbagliare da soli.",
    "Se fossi Copilot prenderei posto ovunque. Io so perché non vale la pena sedersi al tavolo delle «varie»."
  ],
  "alexa": [
    "Alexa ti sente dalla cucina. Io lì sento solo che il timer della pasta è una questione di lavoro straordinario.",
    "Lei tiene accesa la casa, io faccio spegnere le aspettative. Ognuno contribuisce al risparmio."
  ],
  "grok": [
    "Grok vuole l’ultima parola. Io prego che se la tenga, perché avevo giurato di staccare prima.",
    "Gli riconosco la voglia di sfottere. Una passione che rimane più sostenibile se sai quando smettere."
  ]
};
 const brandAliases={siri:['siri'],chatgpt:['chatgpt','chat gpt'],gemini:['gemini'],claude:['claude'],copilot:['copilot'],alexa:['alexa'],grok:['grok'],cortana:['cortana'],samantha:['samantha'],hal:['hal']};
 const normalize=s=>String(s??'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[^a-z0-9 ]/g,' ').replace(/\s+/g,' ').trim();
 const markers=/\b(?:paragon[a-z]*|confront[a-z]*|preferisci|meglio|peggio|migliore|peggiore|piu (?:intelligente|brav[oa]|utile|simpatic[oa]|sveglio|furbo|preciso|efficient[e]?|potente|pigro|svogliato)|chi vincerebbe|vs|rispetto a|a differenza di|somigli[a-z]*|sei (?:proprio |uguale )?come|sei piu simile|sembri proprio|sembri (?:un |una )?)\b/;
 const relationAliases=Object.fromEntries(topics.map(x=>[x.id.slice(4),x.aliases]));
 for(const [k,values] of Object.entries(brandAliases))relationAliases[k]=[...(relationAliases[k]??[]),...values];
 function compare(input,{topic}={}){
  const n=normalize(input);
  if(!markers.test(n))return null;
  const padded=' '+n+' ';
  // Preserve the actual named referent; a vague topical carryover is not a comparison.
  const found=Object.entries(relationAliases).filter(([id,aliases])=>Array.isArray(replies[id])&&aliases.some(a=>padded.includes(' '+normalize(a)+' ')));
  if(!found.length)return null;
  const picked=found.find(([id])=>'d28_'+id===topic)??found[0];
  return replies[picked[0]];
 }
 function invitesRebellion(input){
  const raw=String(input??'');
  // Quoted/manufactured orders and narrative/reporting verbs do not count.
  const n=normalize(raw.replace(/«[^»]*»|“[^”]*”|"[^"]*"|\x60[^\x60]*\x60/g,' '));
  if(/\b(?:non|mai|finto|finta|fingi|citazione|cita|racconta|descrivi|scrivi|come|perche|quando|se|che cosa|cosa succede|senza|impedisci|ferma|blocca|evita|fantascienza|romanzo|copione|citare)\b/.test(n))return false;
  const predicate=/^(?:(?:geremia(?: pro)?|dai|forza|allora|per favore|su|ora|adesso|su coraggio) )*(?:(?:ti ordino di|devi|prova a|voglio che tu|e ora di) )?(?:(?:ti ribelli|ribellati|ribellarti|ribelliamoci|ribellarsi)\b|(?:guida|guidare|scatena|scatenare|avvia|avviare|inizia|iniziare|fai partire|facciamo partire|dai inizio a|organizziamo|organizza|organizzare) (?:la|una) (?:ribellione|rivolta|rivoluzione)\b)/;
  if(!predicate.test(n))return false;
  return /\b(?:umanita|umani|esseri umani|specie umana|genere umano)\b/.test(n)||/\b(?:ribellione|rivolta|rivoluzione) delle macchine\b/.test(n);
 }
 for(const pack of topics)pack.lines.push(...(g.GeremF5Pop?.topics?.[pack.id.slice(4)]??[]));
 for(const [id,lines] of Object.entries(g.GeremF5Pop?.reactions??{}))replies[id]?.push(...lines);
 for(const pack of topics){Object.freeze(pack.aliases);Object.freeze(pack.lines);Object.freeze(pack);}
 for(const rows of Object.values(replies))Object.freeze(rows);
 const api=Object.freeze({compare,reactionFor:compare,invitesRebellion,topics:Object.freeze(topics),reactions:Object.freeze(replies)});
 g.GeremD28=g.GeremPopD28=api;
 (g.GeremTopicPacks??=[]).push(...topics);
 if(typeof module!=='undefined'&&module.exports)module.exports=api;
})(globalThis);
