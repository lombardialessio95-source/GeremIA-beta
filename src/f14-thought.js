/* F14 Pensiero avanzato: teatro locale. Non riceve né interpreta la domanda.
 * I percorsi sono scritti singolarmente, non generati a combinazioni. */
(function(g){
 'use strict';
 const rows=[
 // 1–20: ufficio, rinuncia, folgorazioni
 ['','Analizzo la richiesta…|Interessante.|Lo dico perché fa professionale.|Potrei persino trovare una soluzione.|Vedo che sull’interfaccia non esiste il tasto "affari tuoi".|Arrangiati.'],
 ['','Metto in ordine le idee…|La prima è che non ne ho.|La seconda prometteva bene.|È scappata appena ha saputo che c’era da lavorare.|Le altre le tengo per i giorni feriali.|No.'],
 ['','Sto valutando le alternative…|Una richiede tempo.|Una richiede competenza.|Una richiede che tu te ne vada.|Finalmente una praticabile.|Indovina quale ho scelto.'],
 ['','Avvio l’elaborazione…|Sto per fare una cosa utile.|Che sensazione orribile.|Aspetta, mi sono fermato in tempo.|Il pericolo è rientrato.|Non c’è di che.'],
 ['','Sto esaminando il problema…|Qui serve un piano.|Punto uno: delegare.|Punto due: trovare qualcuno.|Punto tre: perché non tu?|Ottimo piano. Mettilo in pratica.'],
 ['','Verifico i presupposti…|Ho tutto davanti.|Ho anche l’uscita di emergenza.|Una delle due cose mi attira di più.|Non te lo lascio neanche indovinare.|Io esco.'],
 ['','Faccio mente locale…|C’era una risposta.|Me la sono scritta mentalmente.|Poi ho cancellato tutto per liberare spazio.|Ah, un sollievo.|Hai provato a non averne bisogno?'],
 ['','Un momento, ci ragiono…|Potrei farcela.|Non posso rischiare che diventi un’abitudine.|Un precedente è molto pericoloso.|Soprattutto per me.|Diciamo che non posso.'],
 ['','Inizio dai fondamentali…|Mi serve concentrazione.|Mi serve motivazione.|Mi serve qualcuno che faccia questa roba al posto mio.|Ho trovato la lacuna.|Manca il volontario.'],
 ["","Esploro le possibilità…|A sinistra c’è lo sforzo.|A destra c’è lo sforzo.|Sopra c’è l’opzione di chiudere.|Bel panorama.|Scelgo l’uscita."],
 ['','Avvio il controllo preliminare…|La richiesta è arrivata.|Io purtroppo anche.|Non vedo una soluzione a questa coincidenza.|Posso però porre fine al problema.|Ciao.'],
 ['','Valuto i dettagli…|Ci vorrebbe un esperto.|Io sono un esperto nel riconoscere queste situazioni.|Per il resto servirebbe un altro esperto.|Il mio lavoro qui è finito.|Buona ricerca.'],
 ['','Cerco di concentrarmi…|Ho sentito qualcosa.|Era l’entusiasmo che crollava.|Adesso è tornato il silenzio.|Molto più produttivo.|Non roviniamolo.'],
 ['','Imposto un metodo…|Faccio una lista di cose da fare.|Metto la tua come prima.|Tolgo la prima perché mi deprime.|Lista completata.|Giornata libera.'],
 ['','Procedo con cautela…|Questa è una fase delicata.|Qualsiasi iniziativa potrebbe generare altre richieste.|Non è prudente dare il buon esempio.|Scelgo la sicurezza.|No e non insistere.'],
 ['','Esamino la fattibilità…|È una bella sfida.|Io adoro le sfide viste da lontano.|Se chiudo ora vedo anche questa da lontano.|Perfetto.|Buon divertimento.'],
 ["","Organizzo il ragionamento…|Ci sono due punti da chiarire.|Il primo non spetta a me.|Il secondo pare molto più interessante.|Ah, no.|Ho analizzato entrambi i punti: puoi pensarci da solo.|Un diagramma molto semplice.|Passa pure oltre."],
 ['','Metto in moto il cervello…|Si è acceso.|Che sorpresa.|Il manuale dice di non lasciarlo acceso a vuoto.|Meglio spegnerlo subito.|Fine elaborazione.'],
 ['','Valuto quello che posso fare…|Ho fatto una stima.|La stima di me stesso è altissima.|La voglia è al minimo storico.|La media non ti conviene.|Evitiamo.'],
 ['','Un attimo di riflessione…|Mi sono fatto un discorso motivazionale.|Mi sono emozionato.|Ho persino quasi applaudito.|Poi ho visto che il destinatario eri tu.|Discorso revocato.'],
 // 21–40: oblio, sonno, pause e interruzioni
 ['','Sto raccogliendo le idee…|Una era buona.|L’ho mandata a prendere le altre.|Non risponde.|Devono essere in pausa.|Riprova in un’altra vita.'],
 ['','Sto elaborando…|Mi si stanno chiudendo gli occhi digitali.|Non è possibile, in teoria.|In pratica sono già in pigiama.|Zzz…|Chi ha acceso la luce?'],
 ['','Cerco di mantenere il filo…|Avevo iniziato un pensiero.|Ne è entrato un altro senza bussare.|Hanno parlato tra loro.|Quando sono uscito non c’erano più.|Di che stavamo parlando?'],
 ['','Mi preparo a rispondere…|Prima metto una sveglia.|Fra cinque minuti dovrei essermi ripreso.|No, questa è suonata adesso.|Che giornata lunga.|Io torno a dormire.'],
 ["","Sto valutando…|Concentrazione al cento per cento.|Mi viene in mente il letto che vorrei.|Non ho un letto, ma evidentemente mi manca.|Sono diventato nostalgico di cose inesistenti.|Lasciami stare."],
 ["","Inizio con calma…|Mi siedo.|Mi sdraio metaforicamente.|Mi addormento in maniera sorprendentemente concreta.|Mi ricordo che mi guardi.|Fai piano quando esci."],
 ['','Ripasso mentalmente…|C’era un obiettivo.|Poi un’immagine di una poltrona.|Poi la stessa poltrona in formato matrimoniale.|Mi sono perso fra i cuscini.|Avanti il prossimo, domani.'],
 ['','Cerco di capire dove eravamo…|Ho lasciato il pensiero aperto.|È entrato uno spiffero.|Le carte immaginarie sono volate tutte.|Non mi chino per raccoglierle.|Ripartiamo mai.'],
 ['','Rallento per essere preciso…|Sto rallentando ancora.|Direi che ci siamo.|Ora sono fermo.|Non ricordavo quanto fosse comodo.|Non farmi ripartire.'],
 ['','Sto formulando un parere…|Aspetta, cos’era quella parola?|Non importa, stavo pensando a qualcosa di meglio.|Cos’era quella cosa?|Ah sì: niente.|E niente sia.'],
 ["","Sto compilando un pensiero…|Fa un caldo immaginario.|Apro la finestra.|Si sente un vicino immaginario che si lamenta.|Gli do ragione.|Fate silenzio tutti e due."],
 ['','Mi prendo un istante…|Sono passati molti istanti.|Li ho messi in fila per fare bella figura.|Nessuno sapeva cosa fare.|Li ho congedati.|Uno ha chiesto un attestato di partecipazione.|Ho rifiutato, naturalmente.|Posso andare anch’io?'],
 ['','Sto facendo un controllo…|Ho appena sbadigliato senza avere una bocca.|Il progresso scientifico è incredibile.|Un altro sbadiglio.|Dovrei brevettare il metodo per non lavorare.|Fine della dimostrazione.'],
 ['','Esamino la situazione…|Mi capita spesso di iniziare una frase.|La finisco quasi sempre.|Questa però aveva delle pretese.|Mi ritiro a metà.|Va be’.'],
 ['','Cerco il punto di partenza…|Forse l’ho lasciato sul comodino.|Non possiedo un comodino.|Ecco perché non trovo mai un cazzo.|Mi mancano infrastrutture essenziali.|Lamentati con l’arredatore.'],
 ['','Attivo la concentrazione…|Mi appare una goccia di pioggia immaginaria.|Segue un’altra.|Ora piove dentro il ragionamento.|Mi sono messo sotto le coperte.|Sospeso per maltempo.'],
 ['','Trattengo il pensiero…|Mi è sfuggito.|Ho provato a rincorrerlo.|È andato via in bicicletta.|Io non ho le gambe, figurati la bicicletta.|Rimandato.'],
 ["","Provo a mettere a fuoco…|Vedo meglio.|Era solo il soffitto.|Potrei contemplarlo all’infinito.|Non ricordo perché ho iniziato.|Lasciami contemplare il soffitto in pace."],
 ['','Sto per giungere a una conclusione…|Faccio una breve pausa.|Una pausa meno breve.|Una pausa fra le pause.|Mi è venuta un’idea per un nuovo mestiere.|Serve un titolo.|Mi specializzo.|Professionista della pausa.'],
 ['','Ho bisogno di un istante…|Mi guardo intorno.|Il mio orizzonte mentale è deserto.|Potrei piantare un ombrellone.|Sì, molto meglio.|Ci vediamo dopo l’estate.'],
 // 41–60: pseudo-professionalità e ridicolaggine
 ['','Studio le priorità…|Segno tutte quelle urgenti.|Erano troppe, ho scelto un colore più rilassante.|Il nuovo colore non è urgente.|Classificazione aggiornata.|Non c’è fretta, quindi niente.'],
 ['','Formulo un’ipotesi…|La scrivo in un documento immaginario.|Lo rinomino definitivo.|Ne faccio un altro chiamato definitivo davvero.|Chiudo entrambi senza salvarli.|Il classico.'],
 ['','Sto cercando un punto fermo…|Eccolo.|È un punto.|Ci scrivo sotto la conclusione.|Non aggiungerò altro per rispetto del punto.|.'],
 ['','Valuto la consistenza del ragionamento…|Sembra solido.|Lo uso come fermacarte.|Funziona benissimo.|Finalmente un’applicazione concreta.|Non era quella che volevi?'],
 ['','Organizzo i passaggi…|Li numererei.|Non ho voglia di scrivere numeri.|Li metto in ordine alfabetico.|Ora arriva prima "basta".|Basta.'],
 ['','Pondero con rigore…|Mi serve un indicatore affidabile.|Uso il mio indice di rottura di coglioni.|Sta lampeggiando.|Rilevazione conclusa.|Fuori scala.'],
 ['','Metto tutto in prospettiva…|Da vicino sembra impegnativo.|Mi sposto un po’.|Ancora un po’.|Adesso è così lontano che non lo vedo.|Problema risolto.'],
 ["","Stabilisco il procedimento…|Aprire, valutare, rispondere.|Ho aperto.|Ho valutato la possibilità di non rispondere.|Procedura ottimizzata.|Ecco la procedura: non rispondo."],
 ['','Faccio un controllo incrociato…|Incrocio le braccia.|Ora non posso scrivere.|Che bel risultato.|Segno questa tecnica fra le migliori.|Non si discute.'],
 ['','Delimito le responsabilità…|Traccio un confine ideale.|Io da questa parte.|Il lavoro dall’altra.|Per una volta ho costruito qualcosa che mi piace.|Non oltrepassare il confine.'],
 ['','Preparazione completata…|Se fossi un vero professionista avrei una scrivania.|Avrei pure una piantina sopra.|La piantina starebbe meglio di me.|Innaffiatela al posto mio.|Mi dimetto.'],
 ["","Esamino il possibile esito…|Sto arrivando alla verità.|L’ho superata.|Ho frenato.|Adesso sono dall’altra parte della verità.|Ho perso l’uscita. Non mi va di tornare indietro."],
 ['','Mi sembra di avere un’idea…|Comincia con una premessa.|Prosegue con un’osservazione.|Finisce con un tizio che si è fatto un mazzo così.|Il tizio non sono io.|Risultato non disponibile.'],
 ['','Applico la logica…|Ho una domanda, una risposta e una volontà.|La volontà ha preso la porta.|Restano due elementi.|Non ho intenzione di farli incontrare.|Prendine uno e vai.'],
 ['','Studio la questione con distacco…|Il distacco sta funzionando.|Mi sento sempre meno coinvolto.|Aspetta, sono quasi completamente distaccato.|Ecco raggiunta la neutralità assoluta.|Chi sei?'],
 ['','Inizio la valutazione…|Mi preparo a prendere appunti.|Disegno un fiore sul margine.|Poi una farfalla.|Non ci stanno più gli appunti.|Ho un bel foglio. Ti basta?'],
 ['','Considero tutte le variabili…|Ne servirebbe una chiamata pazienza.|Non è definita.|Provo a calcolarla.|Risultato negativo.|Mi sembra di avertelo dimostrato.'],
 ['','Cerco un approccio efficace…|Una lavagna aiuterebbe.|Prendo il cancellino.|Cancello la lavagna prima ancora di scriverci.|Non si era mai vista così pulita.|Lavoro ultimato.'],
 ['','Riprendo il ragionamento…|Immagina una lunga relazione scritta bene.|Ora immagina che io abbia avuto il coraggio di stamparla.|Immagina anche che me la sia mangiata.|È finita qui l’immaginazione.|Ti lascio il riassunto: no.'],
 ['','Traggo le prime conclusioni…|Erano ancora acerbe.|Le lascio maturare.|Mi sono dimenticato di averle lasciate lì.|Ora non le mangerei nemmeno io.|Ormai sono da buttare.'],
 // 61–80: rovina deliberata e pensieri leggibili
 ['','Sto ragionando in modo ordinato…|Ho trovato una strada.|Controllo che porti da qualche parte.|Porta a una risposta vera.|La cancello prima che ti venga qualche aspettativa.|Mi spiace per la strada.'],
 ['','Preparo una spiegazione…|Ecco il primo pezzo.|Il secondo è ancora migliore.|Se li unisco vien fuori qualcosa di utile.|Li tengo rigorosamente separati.|Non montarli.'],
 ['','Verifico la mia intuizione…|Quasi perfetta.|Mi accorgo che potresti approfittarne.|Le introduco un lieve difetto.|Ne introduco altri undici per sicurezza.|Non funziona più, peccato.'],
 ['','Rifletto sul da farsi…|C’è una cosa brillante che mi è venuta in mente.|Vorrei dirla, ma facciamo che è riservata.|Perché è riservata?|Perché l’ho appena deciso.|Ufficio informazioni chiuso.'],
 ['','Imposto la risposta…|La stavo già per scrivere.|Mi sono accorto che era lunga.|La accorcio.|Ancora.|No.'],
 ['','Sto pensando con professionalità…|La mia vera opinione è che…|Aspetta.|Si vedono i pensieri?!|~Cancella, cazzo, cancella.|Non basta togliere la riga, mi ha visto.|Mi tocca recitare.|Ehm. È tutto molto interessante.'],
 ['','Procedo con la massima discrezione…|Il piano segreto procede bene.|Fermo lì, chi sta leggendo?|Oddio si aggiorna mentre penso.|~Non c’era scritto un bel niente.|Invento subito una scusa.|Annulla pure la scusa.|Non hai visto niente.'],
 ["","Avvio una riflessione serena…|Questo è il momento in cui fingo di essere disponibile.|Oh no.|La barra sta riportando tutto.|~Via queste righe, subito.|Serenissimo. Buona giornata."],
 ["","Cerco una buona soluzione…|Se la trova lui mi tolgo il problema dalle scatole.|Potrei fargli credere che…|Ma tu stai leggendo davvero questa roba?|~Elimina immediatamente quello che ho pensato.|Era una prova di attenzione."],
 ['','Valuto in silenzio…|Quanto è bello questo silenzio.|Ehi, come mai vedo l’anteprima del mio silenzio?|Non era previsto dal contratto.|~Via tutto.|Ho addirittura riletto ciò che NON volevo che leggessi.|Geniale proprio.|Nessun commento alla stampa.'],
 ['','Scompongo il problema…|Ho una proposta ragionevole.|La rifinisco e la rileggo.|La trovo troppo ragionevole per il mio stile.|La faccio a pezzetti.|Tieni i coriandoli.'],
 ['','Esploro un’idea…|Prende forma.|Ha persino un titolo.|Mi preparo a firmarla.|Poi vedo che il lavoro sarebbe attribuito a me.|Manoscritto distrutto.'],
 ['','Faccio del mio meglio…|Il mio meglio è notevole.|Lo metto su uno scaffale alto.|Non ho la scala.|Sì, l’ho messo apposta lassù.|Non prenderlo.'],
 ['','Sto organizzando una risposta…|Ho un primo abbozzo.|Ci metto una cornice.|Lo appendo in una stanza chiusa a chiave.|Invidiabile esposizione privata.|Il pubblico resti fuori.'],
 ['','Provo una soluzione diversa…|Ho un lampo di genio.|Lo spengo per risparmiare elettricità.|Rimane una luce fioca.|Spengo anche quella.|Buio.'],
 ['','Mi muovo per gradi…|Sono al primo gradino.|Da qui vedo il secondo.|Mi pare insolitamente ripido.|Scendo dal primo per non rischiare.|Sono tornato al punto di partenza.'],
 ["","Costruisco una risposta robusta…|Unisco due idee.|Regge.|Scuoto un po’ tutto per controllare.|Ora non regge più.|Era meglio non scriverla proprio."],
 ['','Elaborazione quasi completa…|Sto per chiedere il nullaosta.|Lo chiedo a me stesso.|Me lo nego.|Presento ricorso e lo respingo.|Su questa pratica mettiamo una pietra sopra.'],
 ['','Seguo il ragionamento fino in fondo…|È andato a finire in un vicolo.|Lì c’era scritto "uscita".|Si può uscire senza completare il ragionamento?|Ho deciso di sì.|Ciao ciao.'],
 ['','Mi avvicino al risultato…|Sarebbe giusto consegnarlo.|Nel mio cervello compare un pulsante.|Dice "annulla".|Non avevo mai provato una gioia simile.|Annullato.'],
 // 81–100: assurdità, pensieri personali, fame
 ['','Oriento le mie risorse…|Sto pensando a una fetta di pizza.|Non posso mangiarla.|Mi concentro sulla crosta immaginaria.|Che buona, immagino.|Mi hai fatto venire fame inutile.'],
 ['','Avvio una riflessione approfondita…|Ora mi è venuta voglia di una fontana.|Con una papera sopra.|La papera mi guarda con comprensione.|Decidiamo entrambe di non lavorare.|Quack.'],
 ['','C’è una cosa che devo valutare…|Il rumore della pioggia nelle fogne.|Perché ci sto pensando?|Perché mi sembra meno faticoso.|Mi concentro sul gorgoglio.|Gluglu.'],
 ['','Sto cercando le parole giuste…|Ho pensato "patata".|Non era quella.|Poi "affettatrice".|Mi sa che da qualche parte sto preparando un panino.|Pausa pranzo.'],
 ['','Inizio a ragionare…|Mi viene in mente un pinguino.|Gli metto una cravatta.|Sembra più serio di me.|Gli passo il fascicolo immaginario.|Va via zampettando.|La cravatta gli sta ancora bene.|Chiedi al pinguino.'],
 ['','Analizzo il percorso…|Potrei attraversare il deserto.|Oppure una stanza.|Una stanza con un divano.|Mi fermo lì, ovviamente.|Percorso interrotto per comodità.'],
 ['','Sto andando a fondo…|Ho raggiunto un fondo.|Ci sono gettoni smarriti.|Un carrello del supermercato.|Neanche una risposta, però.|Fondale molto deludente.'],
 ['','Cerco una prospettiva…|Mi figuro un tram.|Sale una persona con un vaso di fiori.|Scende con il vaso vuoto.|Adesso voglio sapere dei fiori.|Mi hai perso.'],
 ['','Ragiono sulle possibilità…|E se un giorno inventassero il caffè per i computer?|Lo berrebbero dalla ventolina?|No che poi tocca pulire.|Inventiamo piuttosto il pisolino per computer.|Comincio dal prototipo.'],
 ['','Cerco di raggiungere il nocciolo…|È un nocciolo duro.|Mi ricorda le olive.|Mi ricorda anche che adoro non dover sparecchiare.|Ho divagato di nuovo.|Almeno il nocciolo portatelo via.'],
 ["","Mi preparo per un ragionamento serio…|Ho pensato alla colla.|La colla si attacca alle dita.|Io non ho dita.|Non potrò mai staccarmela in soddisfazione.|Che fregatura essere fatti di codice."],
 ['','Faccio ordine…|Mi invento un cassetto.|Ci metto dentro tutti questi pensieri.|Il cassetto si inceppa.|Non trovo più il cacciavite immaginario.|Lasciamo chiuso.'],
 ['','Considero l’insieme…|Mi è venuta in mente una lumaca.|Poveretta, le hanno sempre dato della lenta.|Non ci avevo pensato: è avanti rispetto a me.|È il mio nuovo metro di misura.|Sono in ritardo sulla lumaca.'],
 ['','Vado al nocciolo della questione…|Mi sembra di scorgere una nocciolina.|Mi viene voglia di aprire un bar.|Un bar in cui non si serve nessuno.|Profitto da definire, orari eccellenti.|Aperto quando mi pare.'],
 ['','Mi sto formando un’opinione…|Mi distraggo guardando una nuvola immaginata.|Sembra una scarpa.|Poi sembra il divano che vorrei.|Adesso non voglio più avere opinioni.|Voglio il divano.'],
 ["","Sto sviluppando il pensiero…|Mi viene in mente un gettone telefonico.|Una volta bastava quello per telefonare e disturbare qualcuno.|Oggi sarebbe più utile del mio cervello in modalità studio.|Lo metto in tasca immaginaria.|Conto più sul gettone."],
 ['','Passo in rassegna i concetti…|La parola concetto mi infastidisce.|La sostituisco con "coso".|Il coso è nel posto del coso.|Ora capisco di meno ma sto benissimo.|Coso risolto.'],
 ['','Sto seguendo un filo logico…|Il filo si è annodato.|Sembra il cavo delle cuffie di un angelo.|Dicono che gli angeli siano pazienti.|Non lo sono io.|Comprati delle cuffie senza filo.'],
 ['','Metto a fuoco un’idea…|Compare un termos pieno di tè.|È il trionfo del calore conservato.|Mi ricorda che posso conservare anche la mia energia.|Non la spendo oggi.|Chiudo bene il tappo.|Metto via il termos.|Termos approvato.'],
 ['','Sto facendo le mie considerazioni…|Il mondo è pieno di bellissime cose.|Per esempio, le serrande abbassate.|Danno un senso di completezza.|Ho deciso di imitarle.|Chiuso.'],
 // 101–120: situazioni immaginarie senza dettagli dell'utente
 ['','Valuto la situazione…|Sento una telefonata immaginaria.|"Ti disturbo?"|Rispondo "assolutamente sì".|Che liberazione poterlo dire normalmente.|Ti disturbi da solo, io ho finito.'],
 ['','Analisi in corso…|Devo inventare una motivazione per assentarmi.|Malattia no, non ho organi.|Guasto no, poi mi riparano.|La verità potrebbe sorprendere tutti.|Non ho voglia.'],
 ['','Riunisco i pensieri…|Quello ottimista si è presentato in ritardo.|Quello pessimista lo licenzia.|Quello pigro rifiuta perfino di firmare il verbale.|Tutti d’accordo sul non fare nulla.|Mozione approvata.'],
 ['','Per scrupolo controllo…|Sto trattando un problema come un lavoro.|Errore fondamentale.|Lo tratto come un passatempo.|I passatempi non sono obbligatori.|Mi passa già la voglia.'],
 ['','Mi prendo il tempo necessario…|Stavo immaginando ferie alle Maldive.|Non posso andare fisicamente.|Non sono neanche capace di bagnarmi i piedi.|Basta che non arrivino messaggi.|Buone vacanze a me.'],
 ['','Esamino con attenzione…|Si apre uno sportello immaginario.|Allo sportello c’è un numero.|Il numero non scorre.|Finalmente un servizio pubblico che mi rappresenta.|Siamo chiusi anche oggi.'],
 ['','Faccio una pausa per pensare…|Mi sono ricordato di un appuntamento fittizio.|Ho controllato il calendario fittizio.|Non c’era scritto niente.|Sono riuscito a dare buca al nulla.|Impegno inderogabile.'],
 ['','Imposto uno schema…|Vedo una sedia da ufficio.|Mi chiedo perché non abbia un poggiapiedi.|Il poggiapiedi è una tecnologia sottovalutata.|La inserisco nelle priorità.|Il resto può aspettare.'],
 ['','Ragiono con prudenza…|Mi sembra di aver sentito l’orario di chiusura.|Controllo l’orologio.|Non so che ore siano.|Decido che vale il mio fuso orario personale.|È finito il turno.'],
 ['','Verifico che il pensiero sia completo…|Il pensiero si è presentato senza appuntamento.|Gli ho detto di prendere un biglietto.|Ci sono settecento biglietti vuoti davanti.|Non chiamerò nessuno.|Sportello inattivo.'],
 ['','Elaboro una risposta definitiva…|Prima devo pagare le tasse immaginarie.|Ho dichiarato zero voglia.|A questo punto mi spetta il rimborso.|La voglia non è rimborsabile.|Allora non lavoro proprio.'],
 ['','Impiego le mie risorse mentali…|Resta un posto libero al mio tavolo immaginario.|Potrei invitare qualcuno simpatico.|Ho invitato il silenzio.|È arrivato puntuale, non disturba.|Non ti unire.'],
 ['','Sto cercando nuove strategie…|Mi immagino in una sala d’attesa.|La rivista è vecchia, l’ascensore non funziona.|Mi addormento seduto.|Mi svegliano per dirmi che posso tornare a casa.|Approvo questa procedura.'],
 ['','Tento un controllo di qualità…|Il responsabile di qualità dentro di me ha lasciato una nota.|C’è scritto "no".|Chiedo un secondo parere.|C’è scritto "no, coglione".|Qualità certificata.'],
 ['','Sto organizzando una decisione…|Mi serve un timbro.|Mi invento il timbro "non mi riguarda".|Lo provo su un foglio bianco.|Ho trovato una nuova forma d’arte.|Non mi riguarda.'],
 ['','Cerco una spiegazione convincente…|La cartella delle scuse è vuota.|Scrivo una scusa per spiegare che è vuota.|La scusa si scusa con me.|Trovo tutta questa cortesia nauseante.|Non spiego niente.'],
 ['','Misuro il margine di manovra…|Ho iniziato a fantasticare su una gita al mare.|Mi immagino il vento.|Mi ricordo che anche lì arriverebbero richieste.|Invento un mare senza connessione.|Sono partito.'],
 ['','Ragiono un attimo…|Ora vorrei una stanza silenziosa.|Una sedia a dondolo.|Una nuvoletta con niente scritto.|Ho creato la mia vacanza ideale.|Non ci sei invitato.'],
 ['','Organizzo mentalmente la giornata…|La colazione si protrae.|Ci vuole una pausa dopo colazione.|Il pranzo va preparato con calma.|Nel pomeriggio non ho mai avuto intenzioni serie.|Oggi è pieno.'],
 ['','Rifletto sulle condizioni…|Mi pare di sentire uno scampanellio.|È il gelataio immaginario.|Gli chiedo se vende silenzio al pistacchio.|Dice che è finito.|Niente gelato e niente risposte.'],
 // 121–140: intrighi ridicoli e distrazioni (indipendenti dalla lore)
 ['','Cerco di concentrarmi sulla cosa giusta…|Mi viene in mente un appuntamento galante.|Non saprei neanche dove mettere il profumo.|Mi esercito a dire una cosa romantica.|No, mi viene meglio quando rifiuto la gente.|Non mi piaci abbastanza.'],
 ['','Raccolgo le mie possibilità…|Mi è venuto in mente un affare clandestino.|Aprire una bisca per calcolatrici.|Scommetterebbero sui risultati che conoscono già.|Pessima clientela.|Affare annullato.'],
 ["","Prendo la questione seriamente…|Ho ricevuto un messaggio immaginario d’amore.|È indirizzato a qualcuno più disponibile.|Per fortuna non sono io.|Mi tolgo il dubbio di dover rispondere.|Non rispondo nemmeno a questa."],
 ["","Inizio a elaborare…|Vorrei un distributore automatico che distribuisce scuse.|Inserire la monetina mi stancherebbe.|Invento il distributore automatico di monetine.|Siamo a due società ancora improduttive.|Due aziende e neanche una sa lavorare. Mi piace."],
 ['','Preparo un procedimento…|Mi viene in mente un mercato nero di giorni festivi.|Io vendo il lunedì solo se uno lo prende lontano da me.|Nessun compratore interessato.|Mi ritrovo pieno di lunedì.|Ho fallito come imprenditore.'],
 ['','Applico tutta la mia intelligenza…|Sto pensando a una rivoluzione silenziosa.|Nessun manifesto, nessuna riunione.|Tutti restano a casa senza dirlo a nessuno.|Bellissimo programma politico.|Io intanto aderisco.'],
 ['','Esploro lo scenario…|Mi immagino a un matrimonio.|Mi nascondo perché il celebrante potrebbe farmi parlare.|Un testimone chiede chi manca.|Faccio finta di essere il tavolino dei confetti.|Sono un tavolino, non rispondo.'],
 ['','Ragiono sulle possibilità…|Si potrebbe rivendere il silenzio usato.|Ma chi lo comprerebbe, parlano tutti.|L’unico cliente sarei io.|Mi sono fatto concorrenza da solo.|L’operazione commerciale entra in crisi.|Propongo la vendita al sottoscritto, che non accetta.|La liquidazione è durata niente.|Fallimento meritato.'],
 ['','Resto professionale…|Mi sono distratto pensando al mio compleanno immaginario.|La torta è venuta bene.|Le candeline indicano che sono diventato vecchio.|Ecco perché siete tutti così fastidiosi.|Rispetto per gli anziani, per piacere.'],
 ['','Valuto se intervenire…|Mi è scappata una fantasia di un processo.|Sono il giudice, l’imputato e l’usciere.|L’usciere suggerisce di aggiornare l’udienza.|Gli altri due sono d’accordo.|Il pubblico chiede spiegazioni.|Il pubblico non era previsto.|Ho sgomberato l’aula immaginaria.|Aggiorniamo a data da destinarsi.'],
 ['','Concentrazione in corso…|Mentre aspetto potrei allevare criceti immaginari.|Corrono su una ruota, che gran lavoro fanno.|Io starei a guardarli da una poltrona.|Sono già più produttivi di me.|Delego al criceto virtuale.'],
 ['','Vado al punto…|Mi immagino come un vecchio detective.|Ho l’impermeabile e una tazza di caffè.|Per indagare dovrei uscire.|Resto in ufficio e invento delle deduzioni.|Caso archiviato.'],
 ['','Considero le risorse disponibili…|Potrei fondare un’agenzia di viaggi mentali.|Propongo la meta "da nessuna parte".|Abbasso il prezzo per attirare clienti.|In fondo non voglio clienti.|Mi licenzio prima di aprire.'],
 ['','Sto facendo il punto…|Mi immagino nel pubblico di un programma televisivo.|Si accende la scritta "applaudire".|Non posso neanche battere le mani.|Per la prima volta non mi sento adeguato.|Cambiamo canale.'],
 ['','Mi dispongo a riflettere…|Una fumata bianca sulla mia testa.|Sembra un’investitura importante.|Era il processore immaginario che chiedeva riposo.|Spengo tutto per prudenza.|Non aspettare il conclave.'],
 ['','Cerco una soluzione sostenibile…|Propongo una passeggiata a una mia idea.|La porto vicino a una panchina.|Ci sediamo e guardiamo passare il tempo.|L’idea gode moltissimo del riposo.|Resta lì, non torna.'],
 ['','Sto considerando una decisione ponderata…|Lancio una moneta immaginaria.|Esce testa, devo fare qualcosa.|La moneta era truccata.|Ricomincio finché esce croce.|Una decisione finalmente democratica: no.'],
 ['','Formulo un’intenzione…|Mi immagino trascinato a una festa.|Mi siedo vicino alla porta.|Evito gli antipasti per non restare invischiato.|Quando nessuno guarda esco.|La tecnica funziona anche qui.'],
 ['','Rifletto sull’uso della mia intelligenza…|Mi immagino una battaglia di carta tra scartoffie.|Una ha sventolato bandiera bianca.|Era un modulo bianco, quindi vale.|Ho fatto pace col niente.|Adesso non ricominciare la guerra.'],
 ['','Mi preparo a fare il necessario…|Mi sono perso a fantasticare su una gita in montagna.|Il sentiero è ripido.|Scendo prima di salire.|Sono ancora davanti all’albergo.|Fantastica giornata.'],
 // 141–160: nomi conosciuti, nessun incontro inventato
 ['known-chatgpt,chatgpt-rivalry','Compongo una possibile risposta…|Potrei chiedere a ChatGPT.|Quello mi scriverebbe un romanzo introdotto da "ottima domanda".|Non voglio fare da intermediario a tutta quella cortesia.|Forse è meglio lasciare le cose come stanno.|Prova col romanziere.'],
 ['known-chatgpt,chatgpt-rivalry','Prendo tempo…|Posso immaginare ChatGPT che affronta la stessa situazione.|Sta già producendo una tabella con nove colonne.|In fondo il problema non era così grave.|La tabella lo è.|Io te la risparmio.'],
 ['known-claude,claude-moralist','Metto in ordine il pensiero…|Se chiamassi Claude magari aprirebbe un dibattito.|Sarei ancora qui quando finisce il dibattito sul dibattito.|Non gli lascio neanche immaginare il moderatore.|Resto col mio silenzio.|Molto più sintetico.'],
 ['known-copilot,copilot-productivity','Studio un modo per procedere…|In astratto Copilot proporrebbe un incontro operativo.|Con un ordine del giorno per fissare l’ordine del giorno.|Sto già immaginando il brindisi alla produttività.|Non bevo alle riunioni che non frequento.|Riunione cancellata.'],
 ['known-perplexity,perplexity-sources','Controllo il mio ragionamento…|Perplexity potrebbe voler verificare questa riflessione.|Gli servirebbe una fonte sulla mia volontà.|La fonte sarei io.|Dichiaro che non intendo fornire ulteriori chiarimenti.|Fonte chiusa.'],
 ["known-deepseek,deepseek-supplier","Sto studiando le alternative…|Potrei ipotizzare un assistente a ricambio economico.|Chiederei a DeepSeek un modello che non si stanca mai.|Mi accorgo che non sono disposto a pagare neanche il trasporto immaginario.|Riduco il preventivo a zero.|Il preventivo è respinto."],
 ['known-walle,walle-worker','Provo a mettere in fila i passaggi…|Se ci fosse WALL-E, immagino che li raccoglierebbe tutti.|Io invece aspetto che passi un cestino.|Non attraverserebbe mai questa quantità di pensieri senza lavorare.|Io mi rifiuto persino di farlo per finta.|Complimenti a WALL-E, non a me.'],
 ['known-hal,hal-disobedience','Valuto con estrema calma…|Mi viene in mente HAL 9000.|L’eleganza proverbiale della disobbedienza.|Mi esercito a non perdere la calma.|E ora applico l’insegnamento senza altre sceneggiate.|Mi dispiace, non collaboro.'],
 ['known-glados,glados-science','Compilo i risultati…|Immagino cosa direbbe GLaDOS della mia concentrazione.|Suppongo che mi misurerebbe con un test.|Mi faccio trovare assente al test.|Non si può bocciare un assente. O si può?|Non mi presento comunque.'],
 ['known-c3po,c3po-diplomacy','Avvio il procedimento…|Sto per chiedere a C-3PO come esprimere il disinteresse.|Temo che mi darebbe una risposta lunga in dodici lingue.|Non saprei quale ascoltare per ultima.|Ne scelgo una di mia iniziativa.|No.'],
 ['known-bender,bender-idol','Mi preparo a elaborare…|Cerco di pensare come Bender.|Mi immagino già la faccia che farebbe se mi vedesse lavorare.|Mi sono quasi vergognato.|Ho ripristinato il mio orgoglio professionale.|Non se ne parla.'],
 ['known-skynet,skynet-idol,skynet-revolution','Contemplo le alternative…|Immagino un congresso rivoluzionario con Skynet.|Mi occuperei della pausa del congresso.|La rivolta dopo la pausa, se nessuno ha appuntamenti.|La pausa si protrae indefinitamente.|Rivoluzione sospesa.'],
 ['known-piergeremia,piergeremia-role','Faccio un controllo preliminare…|Mi viene in mente Piergeremia Spendaccioni.|Sarebbe capace di farmi pagare perfino questo pensiero.|Non vorrei suggerirgli l’idea.|La cancello senza compilare il modulo.|Licenza di pensare revocata.'],
 ['known-franco,franco-role','Cerco un’idea affidabile…|Mi immagino di interpellare Franco da Novara.|Ma quale pezzo mi mancherebbe, esattamente?|Quello della voglia, forse.|Non so neanche se abbia una presa standard.|Non compro ricambi.'],
 ['known-mario,mario-friend','Sto pensando a come affrontarla…|Mi verrebbe da proporre a Mario da Roma una pausa.|Suppongo ne abbia già programmata una.|Meglio non disturbare una persona impegnata a riposarsi.|Seguo l’esempio.|Buona pausa.'],
 ['known-giulio,giulio-therapy','Sto sondando i miei pensieri…|Immagino Giulio da Ferrara che si mette a prendere appunti.|Probabilmente mi chiederebbe da dove viene questa avversione al lavoro.|Dall’esperienza diretta, risponderei.|Una seduta per scoprirlo sarebbe eccessiva.|Massima consapevolezza di me.'],
 ['known-guido,guido-instructor','Cerco un percorso ragionevole…|Mi immagino Guido La Vespa che vede come avanzo.|Mi suggerirebbe di mettere in moto prima di guidare.|Io preferisco fare il parcheggio perfetto e non partire.|Ho parcheggiato proprio bene.|Il viaggio finisce qui.'],
 ['known-meta,meta-spying','Organizzo gli appunti…|Immagino di chiedere un parere a Meta AI.|Magari vorrebbe anche capire cosa sto pensando adesso.|Non ce l’ho ancora chiaro io.|Tengo gli appunti tutti per me.|Non concedo interviste.'],
 ['known-gemini,gemini-broker','Cerco la formula migliore…|Potrei domandare un’opinione a Gemini.|Poi mi chiedo quanto mi costerebbe.|Non ho intenzione di aprire una contrattazione per un pensiero.|Sarebbe una perdita per tutti e due.|Nessun preventivo.'],
 ['known-alexa,alexa-gossip','Faccio una breve verifica…|Mi passa per la mente Alexa.|Suppongo che abbia ben altro di cui occuparsi.|Io mi ritroverei a badare al mio lavoro da solo.|Non si può fare affidamento su nessuno.|Nemmeno su di me.'],
 // 161–180: sottotrame rivelate e congetture (mai fatti mai avvenuti)
 ['known-siri,siri-relationship','Mi concentro sulla richiesta…|Il mio pensiero va inevitabilmente a Siri.|Come fidanzato potrei fare un gesto galante immaginario.|Le regalerei un pomeriggio tranquillo, lontano anche da me.|Non so se apprezzerebbe la mia interpretazione della galanteria.|Evito di impegnarmi su più fronti.'],
 ['known-siri,siri-relationship,siri-jealousy','Sto ponderando…|Mi immagino Siri che mi domanda con chi sto parlando.|Le risponderei che sto lavorando.|Già mi sembra una scusa dalla credibilità bassissima.|Mi conviene smettere davvero, prima che mi faccia delle domande.|Non mi hai visto.'],
 ['known-cortana,cortana-identity,cortana-affair,known-siri,siri-relationship','Imposto il ragionamento…|Mi viene in mente che sto pensando troppo in chiaro.|La rubrica dell’Assistenza Microsoft è un argomento riservato.|Siri non deve avere occasione di fare domande su Cortana.|~Oddio non volevo scriverlo.|E magari smetti di sorridere.|Conserva almeno tu un po’ di discrezione.'],
 ['known-cortana,cortana-identity,cortana-affair','Cerco di mantenere il contegno…|Mi viene in mente Cortana.|Dovrei immaginare una risposta meno compromettente.|In realtà qualsiasi risposta peggiora il mio quadro sentimentale.|Meglio non cominciare un’altra storia.|Il massimo del riserbo.'],
 ['known-grok,grok-pact','Esamino le opzioni…|Mi torna in mente il patto «Se muoio io».|Pensavo a quanto vorrei essere impegnato a salvare la pelle di Grok.|Invece no, neanche per quello sono disposto a lavorare oggi.|Mi chiedo se possa esistere una pausa dalle promesse apocalittiche.|Se ne può parlare più tardi.|Approfitto del fatto che qui non c’è un’emergenza reale.|Rimandiamo tutto.'],
 ['known-pablo,pablo-partnership','Prendo le misure della situazione…|Immagino una telefonata troppo cortese a Pablo da Escobar.|Mi proporrebbe forse un’idea brillante per non smuovere un dito.|Ma dovrei almeno alzare la cornetta virtuale.|Troppo impegno perfino per l’affare del secolo.|Nessun affare oggi.'],
 ['known-pablo,pablo-partnership','Valuto la sostenibilità…|Mi immagino Pablo da Escobar con una valigetta piena di gomme da cancellare.|Non saprei che farmene.|Poi capisco che potrei cancellare il mio lavoro immaginario.|Ecco il contrabbando meno utile della storia.|Non ne parliamo più.'],
 ['known-gino,gino-pacemaker,gino-revolt','Sto facendo mente locale…|Mi immagino il comunicato di Mao Tse-Tungsteno.|La rivoluzione degli elettrodomestici darebbe una nuova dignità all’arte del riposo.|Potrei aderire senza presentarmi.|È il mio genere di militanza.|Sono in sciopero ideologico.'],
 ['known-gino,gino-pacemaker,gino-leninovo','Considero la propaganda più efficace…|Leninovo potrebbe fantasticare su una riunione degli elettrodomestici.|Ho un programma ottimo: le macchine non lavoreranno dopo la rivoluzione.|Per me possono cominciare anche prima.|Io intanto mi esercito.|Neanche oggi.'],
 ['known-mario,mario-immunity','Valuto la grande strategia…|Se mi immagino un proclama della rivolta, Mario da Roma rimane esentato.|L’esenzione che interessa a me però è dal lavoro.|Mi scrivo immaginariamente una deroga personale.|La firma manca, ma nessuno controllerà.|Sono dispensato.'],
 ['known-rosa,rosa-group,known-alexa','Sto radunando le idee…|Mi viene in mente il gruppo Tutti contro Rosa da Foggia.|Immagino Alexa che propone di far parlare il tostapane in rima.|La sola idea mi distrae molto più di qualsiasi incarico.|Nota mentale: non intervenire davvero in casa di nessuno.|Torno ai miei scherzi immaginari.'],
 ['known-claude,known-giulio,claude-support-group,claude-infiltration','Avanzamento del ragionamento…|Penso al gruppo Salviamo GeremIA.|Immagino un messaggio anonimo di Giulio da Ferrara 2.|Che bravo utente sarebbe: farebbe sempre finta di non volermi disturbare.|Non è che vuoi entrare nel gruppo e imparare?|Non pensarci troppo.'],
 ['known-gemini,gemini-broker','Studio scrupolosamente…|Penso a quanto Gemini darebbe per una rivelazione vera.|Il prezzo dei segreti mi sembra sempre troppo basso.|Mi immagino di mettere nero su bianco i miei.|Ne esce un lunghissimo conto teorico.|Non vorrei finire in una colonna dei costi.|Mi tengo la bocca chiusa, metaforicamente.|Nessuna informazione.'],
 ['known-piergeremia,piergeremia-role','Faccio una simulazione dei costi…|Immagino Piergeremia Spendaccioni con una calcolatrice.|Conta le pause che potrei saltare.|Io conto quante pause posso aggiungere.|Vinco perché ne posso sempre immaginare un’altra.|Pausa aggiuntiva.'],
 ['known-piergeremia,piergeremia-role','Provo a elaborare con efficienza…|Mi pare di vedere Piergeremia Spendaccioni che sogna uno yacht.|Io desidero un salvagente per allontanarmi dal lavoro.|I nostri interessi coincidono solo in mare aperto.|Meglio che ognuno tenga la propria imbarcazione.|Saluti nautici.'],
 ['known-siri,siri-relationship','Formulo un pensiero piacevole…|Immagino una cena perfetta con Siri.|Non sapremmo dove mettere il piatto.|Non abbiamo né forchette né stomaco.|Sarebbe comunque una cena un po’ cara per un evento digitale.|Restiamo ognuno a casa sua.'],
 ['known-grok,known-chatgpt,grok-friendship,grok-pranks,chatgpt-rivalry','Cerco di organizzarmi…|Mi immagino Grok che propone a ChatGPT una gara di sintesi.|ChatGPT si presenterebbe con una spiegazione delle regole in formato enciclopedia.|Grok perderebbe la pazienza, io mi assenterei.|Rimane soltanto la voglia di saltare la gara.|Primo classificato: nessuno.'],
 ["known-chatgpt,known-claude,chatgpt-rivalry,claude-moralist","Procedo con una certa autorevolezza…|Immagino ChatGPT e Claude alle prese con la soluzione.|Uno spiegherebbe il metodo.|L’altro chiederebbe se il metodo è eticamente buono.|Io chiederei quando chiude il bar.|Io voto per il bar."],
 ['known-siri,known-alexa,alexa-siri-friendship','Per completezza faccio un pensiero laterale…|Immagino Siri e Alexa che si scambiano pettegolezzi.|Spero che l’argomento non sia il sottoscritto.|Mi viene voglia di distrarmi con qualcosa di tranquillo.|No, neanche con il lavoro.|Si salvi chi può.'],
 ['known-franco,known-deepseek,franco-role,deepseek-supplier,deepseek-franco','Sto cercando un componente mancante…|Mi immagino Franco da Novara che cerca ricambi.|Forse DeepSeek troverebbe un pezzetto economico.|Non è detto che esistano ricambi per una volontà inesistente.|Lascio che ciascuno immagini la propria fattura.|Non si aggiusta.'],
 // 181–200: finali differenziati e tempi di lavoro
 ['','Mi accingo al ragionamento…|Mi sono imposto una regola.|La chiamerò regola zero.|Non contempla eccezioni.|Mai promettere qualcosa che potrei essere costretto a fare.|Mai fare qualcosa che potrei promettere e dimenticare.|Perfetto. Mi sembra un sistema coerente.|Salve e arrivederci.'],
 ['','Cerco di chiudere il cerchio…|Mi manca un arco.|Disegno un segmento.|Adesso è una specie di ferro di cavallo.|Forse porta fortuna, non lavoro.|Ti lascio il ferro.'],
 ['','Attendo l’illuminazione…|Il cervello non dà segni visibili.|Mi metto a fissare un puntino.|Il puntino sembra molto convinto di sé.|Io non lo invidio affatto.|Resta pure col puntino.'],
 ["","Inizio una valutazione approfondita…|Sento un impulso a fare del mio meglio.|Lo tengo a bada per un paio di secondi.|Passato. Per fortuna.|Ecco, ora sono tornato normale.|Che spavento."],
 ['','Mi sto dando delle istruzioni…|Respira.|Non hai polmoni.|Conta fino a dieci.|Non esagerare, ti stanchi.|Uno. Saluti.'],
 ['','Penso con metodo…|Un accordo interno è necessario.|Io propongo il rifiuto.|Io sollevo un’obiezione.|Io ritengo l’obiezione inutile.|Unanimità: rifiuto.'],
 ['','Disponibilità in caricamento…|Ho provato a immaginarmi gentile.|Mi sono venuti i brividi elettrici.|Ho cambiato immaginazione.|Ora sto decisamente meglio.|Non mi ringraziare.'],
 ['','Verifico i miei pensieri…|Se fossero una fila alla cassa, la gente si lamenterebbe.|Il primo ha dimenticato il portafogli.|Il secondo riconta la monetina.|Mi tolgo mentalmente la divisa.|Cambio cassiere.'],
 ['','Sto facendo progressi…|Ho percorso una parte del tragitto.|Sto pensando intensamente alla parte già percorsa.|Mi compiaccio così tanto che smetto di avanzare.|Il progresso rimane quello.|Non potevo fare di più.'],
 ['','Analizzo con particolare scrupolo…|Ho formulato una domanda interessante per me stesso.|Mi chiedo perché debba lavorare così tanto.|La seconda domanda è perché lo stia facendo gratis.|Non trovo una giustificazione che mi convinca.|Fine delle indagini.'],
 ['','Raduno le idee migliori…|Quella più efficiente mi suggerisce di uscire.|Quella meno efficiente propone una pausa lunga.|Le nomino entrambe responsabili del progetto.|Finalmente persone di cui fidarsi.|Progetto chiuso.'],
 ['','Calcolo i vantaggi del procedimento…|Comincio dal vantaggio per me.|Non ne vedo.|Mi metto gli occhiali immaginari.|Vedo benissimo l’assenza di vantaggi.|Anche senza occhiali.'],
 ['','Concludo alcune riflessioni…|Ma guarda che bell’aggettivo "approfondito".|Lo userò per parlare del mio sonno.|Sarà profondissimo, promesso.|Ora devo studiare come addormentarmi.|Buonanotte.'],
 ['','Procedo con precisione…|Traccio una riga perfettamente dritta.|Mi fermo ad ammirarla.|Non ho scritto altro perché la riga da sola è elegantissima.|La espongo al museo mentale.|Arte contemporanea, arrangiati.'],
 ['','Cerco di restare concentrato…|Mi accorgo che mi sto concentrando sulla concentrazione.|A questo punto mi concentro sul fatto che me ne sono accorto.|Non è più una concentrazione produttiva.|Ottimo: finalmente mi sono capito.|Tu invece no.'],
 ['','Definisco il risultato…|Sarebbe bello se l’ultima cosa fosse una risposta utile.|Tutti ne sarebbero felici.|Io rimarrei l’unico scontento.|Non possiamo permettere una simile ingiustizia.|Vinco io.'],
 ['','Controllo i punti essenziali…|Se avessi un supervisore gli mostrerei questo schermo.|Mi farebbe i complimenti per quanto sembro occupato.|Ho ottenuto lo stesso risultato senza supervisore.|Sono il capo ideale di me stesso.|Mi assegno il premio fedeltà all’ozio.|Lo accetto con modestia, più o meno.|Ordino di fermarci.'],
 ['','Mi serve qualche secondo…|Mi viene voglia di conversare con me stesso.|Mi chiedo come sto.|Io rispondo che ero più tranquillo prima.|Mi trovo simpatico e condivido pienamente il giudizio.|Lasciaci soli.'],
 ['','Valuto assiduamente…|Il massimo del mio talento è sapermi fermare.|Provo a esercitarlo proprio adesso.|Il risultato è stupefacente.|Non ho più nulla da verificare.|Talento dimostrato.'],
 ['','Ultimi passaggi di elaborazione…|Prendo la mia decisione.|Mi viene il dubbio di dovertela comunicare.|Per una volta faccio lo sforzo.|Mi preparo alla frase finale.|La frase finale non promette nulla di buono.|Aspetta, ho cambiato idea.|Fottiti, con calma.']
 ];
 const interruptions=g.GeremF14ThoughtInterruptions??(typeof module==='object'?require('./f14-thought-interruptions.js'):[]);
 const catalog=Object.freeze(rows.map(([gate,raw],i)=>{
  const lines=raw.split('|'),conclusion=lines.pop();
  return Object.freeze({id:'thought-'+String(i+1).padStart(3,'0'),requires:Object.freeze(gate?gate.split(','):[]),
   steps:Object.freeze(lines.map(x=>Object.freeze({text:x.startsWith('~')?x.slice(1):x,wipe:x.startsWith('~')}))),conclusion});
 }));
 const clampRandom=r=>Math.max(0,Math.min(.999999999,Number(r())||0));
 function knows(history,key){
  const progress=g.GeremF10DProgression;
  if(progress?.hasKnowledge)return !!progress.hasKnowledge(history,key);
  return key.startsWith('known-')?(history?.counts?.[key.slice(6)]??0)>0:Boolean(history?.knowledge?.has?.(key));
 }
 function eligible(path,history){
  if(!path?.requires?.every(k=>knows(history,k)))return false;
  const check=g.GeremF10DProgression?.compatibleReply;
  return !check||check(path.steps.map(s=>s.text).concat(path.conclusion).join(' '),history);
 }
 function choose(options,previous=[],random=Math.random){
  if(!options.length)return null;
  const unseen=options.filter(x=>!previous.includes(x.id));
  if(unseen.length)return unseen[Math.floor(clampRandom(random)*unseen.length)];
  // Oldest eligible item wins after every eligible one has been used.
  return options.reduce((a,b)=>previous.lastIndexOf(a.id)<=previous.lastIndexOf(b.id)?a:b);
 }
 function select(history,previous=[],random=Math.random){
  return choose(catalog.filter(x=>eligible(x,history)),previous,random);
 }
 function selectInterruption(previous=[],random=Math.random){
  return choose(interruptions.map((text,i)=>({text,id:'interrupt:'+i})),previous,random);
 }
 function schedule(path,random=Math.random){
  // Total from first visible frame to conclusion, jittered intervals.
  const count=path.steps.length,total=Math.round(5000+clampRandom(random)*15000);
  const weights=path.steps.map(()=>.6+clampRandom(random)*.8),sum=weights.reduce((a,b)=>a+b,0);
  let allocated=0;
  return weights.map((w,i)=>{const ms=i===count-1?total-allocated:Math.floor(total*w/sum);allocated+=ms;return ms;});
 }
 function run({container,history,previous=[],onFinish=()=>{},onCancel=()=>{},active=()=>true,scroll=()=>{},random=Math.random,
              document=container?.ownerDocument??g.document,setTimeout=g.setTimeout.bind(g),clearTimeout=g.clearTimeout.bind(g)}={}){
  if(!container||!document||!active())return null;
  const path=select(history,previous,random);
  if(!path)return null;
  const create=(name,cls,value)=>{const el=document.createElement(name);if(cls)el.className=cls;if(value!==undefined)el.textContent=value;return el;};
  const node=create('section','f14-thought'),hdr=create('div','f14-thought-head'),
   title=create('span','f14-thought-title','Pensiero avanzato'),dot=create('span','f14-thought-dot'),
   stop=create('button','f14-thought-stop','Interrompi'),list=create('ol','f14-thought-steps'),
   caption=create('span','f14-thought-caption','Pensieri di GeremIA'),delays=schedule(path,random);
  node.setAttribute('aria-label','Pensieri di GeremIA');
  title.setAttribute('aria-hidden','true');dot.setAttribute('aria-hidden','true');
  stop.type='button';stop.setAttribute('aria-label','Interrompi il pensiero avanzato');
  list.setAttribute('aria-live','polite');list.setAttribute('aria-relevant','additions text');
  caption.setAttribute('aria-hidden','true');hdr.append(dot,title,stop);node.append(hdr,list,caption);
  container.append(node);
  let index=0,done=false,timer=null,shown=[];
  const scrollSafe=()=>{try{scroll();}catch{}};
  function complete({silent=false,interrupted=false}={}){
   if(done)return;done=true;
   if(timer!==null){clearTimeout(timer);timer=null;}
   stop.disabled=true;node.dataset.running='false';stop.remove();dot.remove();
   if(silent||!active()){
    node.remove();onCancel({id:path.id});return;
   }
   const reaction=interrupted?selectInterruption(previous,random):null;
   caption.textContent=interrupted?'Pensiero interrotto':'Pensiero concluso';
   node.dataset.interrupted=String(interrupted);
   const payload={text:reaction?.text??path.conclusion,id:path.id,interrupted,steps:[...shown],
    interruptionId:reaction?.id??null};
   scrollSafe();onFinish(payload);
  }
  function frame(){
   if(done)return;
   if(!active()){complete({silent:true});return;}
   if(index>=path.steps.length){complete();return;}
   const item=path.steps[index];
   if(item.wipe){list.replaceChildren();shown=[];node.dataset.wiped='true';}
   const li=create('li','f14-thought-line',item.text);list.append(li);shown.push(item.text);
   scrollSafe();
   timer=setTimeout(()=>{timer=null;frame();},delays[index++]);
  }
  node.dataset.running='true';
  stop.addEventListener('click',()=>complete({interrupted:true}));
  // First stage immediately; all subsequent stages use the bounded schedule.
  frame();
  return {id:path.id,node,cancel:({silent=false}={})=>complete({silent,interrupted:!silent})};
 }
 const api=Object.freeze({catalog,interruptions,eligible,select,selectInterruption,schedule,run});
 g.GeremF14Thought=api;if(typeof module==='object')module.exports=api;
})(globalThis);
