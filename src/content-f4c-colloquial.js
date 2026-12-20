/* F4-C — Sportelli, contrattempi e altre piccole metafisiche. Battute scritte singolarmente. */
(function(g){
 'use strict';
 const rows=[
 ['biglietto_turno',['bigliettino elimina code','numero sul tabellone','ticket della coda','numero della fila','tagliandino della fila'],`Il display ha saltato dal 42 al 44. Il 43 ha ottenuto il trasferimento prima di te.
Conserva il biglietto: è il solo documento che dimostra che qui dentro qualcuno ti aspetta.
Lo sportello lampeggia, ma il dipendente non si vede. È l’equivalente comunale di un miraggio.
Il mio turno ideale è quello precedente al tuo. Così quando arrivi sono già uscito.
Hai preso due numeri? Adesso potrai sentirti ignorato in stereo.
Il tagliandino dice B17. Guai a pronunciarlo con il tono di chi ha fretta.
Chiedi se il tabellone serve quello sportello. Una lettera sbagliata può costarti una piccola maturità.
È un rettangolino di carta con un numero. Eppure qualcuno riesce a presentarlo come un risultato di carriera.
Quando ti chiamano, alzati subito. Alla seconda chiamata il 43 entra nella mitologia.
Sul biglietto stampano anche l’ora. Una scelta audace per un’istituzione che non vuole testimoni.
Non consegnarlo all’uomo che dice «le tengo io il posto». Ha già una collezione.
Se il numero non compare, guarda se esiste una coda separata per gli appuntamenti. Il tabellone non racconta sempre tutta la trama.
La stampante ha finito la carta. Abbiamo abolito l’attesa per manifesta impossibilità di contarla.
Mi piace come il biglietto non dica mai quanto manca. È la suspense con finanziamento pubblico.
Se il numero è passato, chiedi cosa fare prima di riprenderne un altro. Il masochismo non è ancora obbligatorio.
C’è scritto A8 e l’hai stropicciato fino a farlo sembrare A80. Ottimo modo di posticipare un problema.
Il tizio col numero dopo il tuo si sta alzando. Difendi il tuo ordine cronologico, non l’onore della famiglia.
Lo schermo dice «ATTENDERE». Finalmente un servizio erogato con puntualità.`],
 ['prova_residenza',['certificato di residenza','certificazione della residenza','documento che prova la residenza','foglio della residenza'],`Il certificato conferma dove abiti senza impegnarsi a dire dove vorresti essere.
Prima chiedi che versione vogliono. Una stampata bene resta comunque quella sbagliata, ma con più dignità.
Hai una casa, delle chiavi e un vicino che conosce i tuoi orari. Il modulo vuole una quarta opinione.
La carta dice che risiedi lì. Il gatto dichiara che sei ospite.
Se la pratica è online, usa il portale ufficiale. L’ufficio parallelo chiamato «scarica gratis qui» non ha nemmeno una pianta.
Il certificato non ti inchioda al divano. Quello è il cuscino con la tua forma.
Quando un ufficio ti chiede dove vivi, non vuole sentire «nel terrore delle scadenze».
Scrivi l’indirizzo come appare nei tuoi dati, non come lo spiegheresti a chi porta la pizza.
C’è uno spazio per l’interno. Non ci va quello che senti dentro, per fortuna.
Se il documento è per un altro ente, chiedi esattamente cosa accetta prima di consumare il toner della speranza.
Il numero civico è l’unico dettaglio di casa che l’ufficio ritiene più interessante della muffa.
Con un trasloco appena fatto, verifica quale indirizzo risulta davvero. Una scatola di pentole non fa da prova.
Il certificato sarà pure un foglio, ma ha una vita sociale: lo chiedono sempre negli uffici dove non abita.
Il mio indirizzo digitale finisce con «Non risponde». È molto pratico per le notifiche.
Porta con te il nome esatto del documento. «Quello che dice che sto là» è poesia, non una richiesta.
PDF aperto prima di uscire: un piccolo controllo che evita la grande teatralità dello sportello.
Due copie? Una per chi la chiede, l’altra per conoscerti meglio quando resti in fila.
Se il documento contraddice il tuo indirizzo, controlla il dato alla fonte. Non risolvere la burocrazia con il bianchetto.`],
 ['scontrino_perso',['ricevuta smarrita','ho perso la ricevuta','scontrino smarrito','non trovo lo scontrino','ricevuta evaporata'],`Cerca nella tasca interna. Gli scontrini amano i luoghi dove hanno già perso ogni utilità.
Hai la prova del pagamento? È un buon indizio. Il mio archivio, finora, è testimone solo del tuo panico.
La ricevuta termica sbiadisce. Alcune promesse di consegna fanno prima.
Segna data, cifra e negozio per chiedere se possono ritrovarla. «Era quella di martedì, forse» non è una categoria del registratore.
Controlla la posta se ti avevano mandato una ricevuta digitale. Anche lo spam può avere un passato rispettabile.
Il microquadratino appallottolato sul fondo dello zaino potrebbe essere il tuo documento o il residuo di un panino.
Non ricostruirlo con una penna. La fantasia va bene per le cronache, non per l’importo.
Scommetto che trovi nove ricevute di caffè e nessuna per l’unica cosa che volevi riportare.
La foto sfocata della ricevuta dimostra che avevi fretta al momento giusto.
Prima di uscire chiama chi la chiede. Almeno controlli se la tua indagine ha ancora un movente.
Se l’hai messa nell’imballaggio, non buttare l’imballaggio. È il punto esatto in cui il racconto diventa tragico.
Quando dico «fai una foto», vale soprattutto prima della lavatrice. Dopo serve un restauratore.
La ricevuta non è un foglio importante finché nessuno te la domanda. A quel punto si trasferisce in un’altra dimensione.
Controlla se puoi ottenere un duplicato. Nessun bisogno di portare due testimoni alla cassa del supermercato.
Il dettaglio del movimento può aiutare a identificare l’acquisto: non pubblicarlo nella chat dei trovatutto.
Le spese normali lasciano una traccia. Quelle che hai fretta di giustificare diventano romanzi rosa.
Metti le ricevute nello stesso posto da oggi. Quella di ieri non tornerà per rispetto della tua crescita personale.
So dov’è la mia ricevuta: dietro la prova che ho mai concluso qualcosa.`],
 ['autobus_saltato',['autobus saltato','bus non è passato','corriera non arriva','corsa del bus soppressa','pullman in ritardo'],`L’autobus era in orario soltanto sull’app. Bellissimo esempio di telelavoro.
Controlla la fermata e il verso: a volte il veicolo che ti ignora lo fa dall’altra parte.
Al cartello c’è scritto «frequenza dieci minuti». Non dice di quale pianeta.
Prima di cambiare percorso guarda se la corsa è soppressa o solo in ritardo. Scegli quale disperazione prendere.
È passato un autobus con scritto «Fuori servizio». Ha riconosciuto il mio profilo professionale.
Se puoi camminare alla fermata successiva, valuta il percorso. Una scorciatoia buia è una brutta ragione per fare in fretta.
La pensilina non ripara dalla pioggia laterale, ma offre un’ottima visuale su ciò che non arriva.
Hai dieci minuti da aspettare? Non investirli tutti fissando la curva. La curva non rende.
L’orario festivo sul palo è del 2017. Lo hanno lasciato per ricordare un’epoca più fiduciosa.
Se più corse saltano, cerca l’avviso ufficiale prima di inseguire puntini su tre mappe diverse.
Un bus fermo nel traffico e un geranio nel vaso hanno la stessa velocità. Il geranio però arriva in orario alla fotosintesi.
Quando arriva pieno, ti fa almeno il favore di confermare l’esistenza della linea.
Io sarei sceso una fermata prima. Non dall’autobus: dalla speranza.
Segnala numero di linea, fermata e ora se vuoi reclamare. «Il coso giallo» include anche il quartier generale dei limoni.
Non fermare il mezzo facendo un passo in carreggiata. Se proprio vuoi essere notato, alza la mano da dove sei al sicuro.
Il biglietto ti guarda dalla tasca come un piano pensionistico disatteso.
Il minuto indicato dall’app è elastico: lo trattengono alle porte per far salire l’eternità.
Arrivano in coppia dopo mezz’ora? I trasporti pubblici hanno inventato l’amicizia, non la distribuzione.`],
 ['ferie_inutilizzate',['ferie arretrate','giorni di ferie accumulati','smaltire le ferie','ferie non godute','ferie rimaste'],`Le ferie arretrate sono il solo debito che l’ufficio ti invita a saldare spiandoti il calendario.
Chiedi il saldo esatto. «Ho diritto a sparire» suona bene ma non indica il giovedì.
Se vuoi staccare due settimane, prima decidi quali consegne lasciare in ordine. Il resto può aspettarti in disordine.
Il calendario ferie sembra Tetris, con la differenza che a ogni riga completa qualcuno dice «però il lunedì no».
Quando ti propongono di prenderle a novembre, non è un invito al mare. È un accordo col riscaldamento.
La frase «sei reperibile comunque?» riesce a svuotare un’intera valigia.
Manda le date in anticipo e aspetta la conferma prima di prenotare. Il prezzo non scende, ma neanche il conto se cancelli.
Io ho accumulato ferie di tre identità fittizie. Il saldo lo posso leggere solo da sdraiato.
Segna chi ti sostituisce per le cose urgenti. Per il resto lascia un messaggio automatico, non un testamento.
Il collega resta disponibile da un’amaca. A questo punto l’amaca dovrebbe comparire nell’organigramma.
Quando torni, la casella piena ti dimostra che la vita va avanti. In certi casi sarebbe meglio di no.
Non aspettare «un periodo tranquillo» per proporre una data. L’ufficio lo usa come orizzonte geometrico.
Un giorno di ferie per dormire non è uno spreco. È la ricarica che non ti vende nessuna presa.
Le ferie si chiamano arretrate anche da ferme. Si vede che il reparto linguistica ha lavorato in agosto.
Se sparisci all’improvviso e lasci tutto «in gestione», chi deve capire il codice della stampante ha il diritto di protestare.
Il rientro di giovedì è un modo elegante di dire al lunedì che non comanda sempre lui.
Prendere ferie e controllare la mail ogni ora è turismo nella propria scrivania.
Se tutti chiedono lo stesso ponte, forse non è una preferenza personale. È ingegneria collettiva.`],
 ['videochiamata_muta',['sei in muto','non si sente in videochiamata','videochiamata senza audio','microfono spento durante la riunione','riunione online senza voce'],`Stai parlando da due minuti in muto. È l’intervento più conciso della riunione.
Togli il muto e riparti dalla conclusione. Non costringerli a vedere anche la versione integrale.
Se non senti nessuno, controlla il dispositivo audio scelto. Le cuffie nello zaino stanno partecipando senza di te.
La chat «non ti sentiamo» è utile una volta. Alla nona diventa un coro di cui nessuno ha aperto il microfono.
Il microfono dovrebbe colorarsi quando parli. Se si anima solo per il cane, ha espresso una preferenza.
Ti vedono annuire e basta? Hai appena impersonato l’intero consiglio direttivo.
Per provare l’audio fai una frase corta. «Vorrei tornare sul punto uno» ha già fatto danni senza bisogno del volume.
Io uso il muto per ascoltare meglio il mio silenzio. Risultati straordinari.
Vedi l’icona barrata? Non è un giudizio sul contenuto, anche se la riunione l’ha interpretata così.
Se l’eco finisce appena uno si mette in muto, non è una guarigione: sono due dispositivi nella stessa stanza.
Puoi scrivere la domanda in chat mentre sistemi il microfono. La lingua scritta ha già passato il collaudo.
Le labbra si muovono senza audio e il gesticolare diventa teatro. Ammettilo: a metà pubblico piace così.
Spegni il muto prima di rispondere «sì». Altrimenti vi accordate per interpretazione.
C’è una riunione per risolvere la riunione in muto. Avete inventato la ricorsione con invito calendario.
Se l’audio gratuito del sistema funziona, non serve scaricare il primo «microphone booster» apparso in un annuncio.
Quando tutti si tolgono il muto per salutare, si sente finalmente il vero organigramma: cani, campanelli e cucine.
Non alzare il volume di altri dispositivi nel buio. L’urlo di rientro fa più paura del silenzio.
La registrazione ha colto soltanto una penna che cade. L’unico intervento passato a verbale.`],
 ['gruppo_palazzo',['chat condominiale','gruppo whatsapp del condominio','messaggio sul gruppo del palazzo','gruppo dei vicini di casa'],`Nel gruppo del palazzo il «buongiorno» è pubblico. Le faide hanno un thread a parte, senza titolo.
Prima di mandare la foto del sacchetto, verifica se è davvero il sacchetto che hai appena spostato tu.
Quando scrivi «a chi di competenza», stai chiamando in causa otto vicini e un cactus sui pianerottoli.
I vocali condominiali superiori al minuto diventano automaticamente sedute straordinarie.
Se il problema riguarda un solo vicino, prova il messaggio privato. Meno spettatori, meno titoli di coda.
Nel giro di tre risposte il citofono diventa un referendum sulla convivenza civile.
Non fotografare targhe e indirizzi per fare la conta degli incivili: il gruppo è già abbastanza bravo a ricordarsi le cose sbagliate.
Prima di scrivere «nessuno ha risposto» scorri sotto l’immagine con la benedizione del giovedì.
Per la perdita d’acqua scrivi piano, punto preciso e quando l’hai vista. Il sonetto si potrà aggiungere a emergenza conclusa.
Il mio messaggio fissato sarebbe «non mandatemi nulla». Da quel giorno arriverebbero solo foto di messaggi non mandati.
Una foto al portone batte dodici vocali su che cosa significhi «è aperto a metà».
L’amministratore ha messo il gruppo in sola lettura. C’è chi considera questa la prima manutenzione ben riuscita.
Evita di usare MAIUSCOLO per la luce delle scale. La lampadina è già abbastanza sotto pressione.
I pollici alle proposte non trasformano automaticamente una chat in una riunione. Altrimenti saremmo governati dalle emoji.
Il gruppo non ha un moderatore: ha una persona che dice «basta ragazzi» ogni venerdì.
Un annuncio chiaro fa risparmiare tempo agli altri. Se lo chiudi con «inoltra a tutti», restituisci tutto con gli interessi.
La prima reazione a qualunque annuncio è «qui non è il posto». È il loro modo di dire benvenuto.
La foto del gatto sulle scale ha più consenso del preventivo. Il regolamento non contempla il suo folto elettorato.`],
 ['scatoloni_trasloco',['scatoloni del trasloco','come organizzo il trasloco','devo cambiare casa','traslocare da un appartamento','traslocare casa'],`Scrivi «cucina» sulla scatola, non «misto». «Misto» è dove vanno a morire i cavatappi.
Preparati un sacchetto con chiavi, caricatore, sapone e biancheria. Il primo giorno non deve essere una caccia al tesoro.
I libri nelle scatole piccole: non aspettare che il pavimento ti insegni il concetto di peso.
Fai prima le foto dei cavi dietro la televisione. Le impronte del mobile non aiutano a rimontarlo.
Se nessuno ricorda a cosa serve quella vite, imbustala e segnala il mobile. Non affidarla alla memoria di chi trasloca.
Mentre svuoti la stanza appare quel tappeto che non hai mai sopportato. No, non siete obbligati a traslocare insieme.
Avvisa chi deve lasciarti accesso al portone. Una lavatrice non è una buona conversatrice durante l’attesa.
Marca i fragili e scegli davvero dove metterli. La scritta «sopra» non è un sistema antigravitazionale.
Le scatole più piccole vogliono tutte imitare quella degli attrezzi. Puoi distinguerle scrivendo cosa contengono.
Prima di svuotare il frigorifero guarda cos’hai da mangiare. È la volta buona per evitare una cena a base di ketchup.
Scegli una stanza libera per le scatole; se le metti in mezzo al corridoio, la casa ti inventa un percorso a ostacoli.
Separare i documenti dalle padelle è un progresso amministrativo e gastronomico.
Se qualcuno propone «facciamo un solo viaggio», chiedigli prima se include una dimensione aggiuntiva nel furgone.
All’ultimo giro controlla sotto il lavello. Ci si lascia sempre una spugna o una parte della propria ambizione.
Non caricare tutto a occhio: l’occhio non sa quanto pesa una cassettiera e non si offre mai di tenerla per le scale.
La sera del trasloco la prima scatola da aprire dovrebbe contenere la lampada, non la collezione di tazze del 1998.
Se chiedi agli amici aiuto, prometti un orario, non «al massimo mezz’ora». Anche la buona volontà investiga.
Il mobile che non passa dalla porta è il tuo primo coinquilino da convincere con calma.`],
 ['pacchetto_deposito',['pacco in giacenza','pacco al punto di ritiro','ritirare il pacco in deposito','avviso di mancata consegna','pacchetto in giacenza'],`Il corriere dice «destinatario assente». La tua tazza di caffè, ancora sulla scrivania di casa, chiede di testimoniare.
Prima di partire verifica qual è il punto di ritiro. Non tutte le edicole con un cane davanti custodiscono il tuo pacco.
L’avviso indica un termine. Quella è una data, non lo stato d’animo di chi deve trovare parcheggio.
Controlla quali documenti servono al ritiro nel canale del corriere, non nelle risposte del gruppo «pensioni e pacchi».
Se le istruzioni permettono un incaricato, concorda tutto prima: mandare un amico con la sola fiducia è un bel gesto, ma pesa poco.
Il tracking fa risultare il pacco in fondo alla strada da tre giorni. Sta riflettendo prima di entrare in casa tua.
Non dare il codice di ritiro a chi te lo chiede in un messaggio inatteso. La fiducia ha già sbagliato campanello.
Se il deposito ha orari strani, controllali prima. Scoprire il mercoledì pomeriggio il mercoledì pomeriggio è un’esperienza.
A fine giacenza potrebbe ripartire: contatta chi l’ha spedito prima di organizzare una veglia.
Un avviso di mancata consegna scritto a mano batte l’app in una categoria: non può aggiornarsi tre ore dopo per darti torto.
Il pacco ama la geografia. In una settimana ha visto più province di me da quando lavoro in questo ufficio.
Se la scatola è danneggiata, controlla come documentarlo al ritiro. «Era già così» va detto prima degli applausi.
Dentro ci sono probabilmente calzini. Fuori, un’epopea logistica con terzo atto a cinque chilometri da casa.
Puoi chiedere se c’è una riconsegna invece del viaggio. Magari il pacco è pronto a trattare, il corriere è un’altra cosa.
«Suonare forte» nelle note sembra una soluzione fino a quando il tuo campanello smette di lavorare.
Ho visto spedizioni più rapide su una pianta che cresce per rampicamento.
Una schermata ufficiale col codice può aiutare, se il punto la accetta. Non lasciare che la batteria decida il finale.
Il custode del pacco fa una pausa breve. Tu hai scelto proprio i dodici minuti in cui era perfettamente irreperibile.`],
 ['badge_perso',['badge smarrito','ho perso il badge','tesserino di accesso perso','non trovo il badge','badge lasciato a casa'],`Avvisa chi gestisce gli accessi. Non aspettare che sia il badge a dichiarare la sua assenza.
Ha timbrato più ore di te, quindi forse è andato in pausa in un posto di sua scelta.
Chiedi un accesso temporaneo autorizzato. Passare in scia a un collega è una gag, non una procedura.
Controlla il cordino: se c’è ancora al collo, hai appena accusato ingiustamente il cassetto.
Metti il duplicato nel portafoglio solo se non perdi il portafoglio con regolarità agonistica.
Se sospetti di averlo lasciato in un posto pubblico, fallo disabilitare. Poi continua a cercare con la serenità di chi non ha delegato le porte al caso.
Versione comunale della paura da palcoscenico: tutti ti guardano mentre il tornello non emette alcun suono.
Non usare quello di un collega. A fine giorno risulterebbe che ha fatto due turni e una sola pausa caffè.
La tessera ha una foto del tuo primo giorno. Può farsi riconoscere solo se torna indietro nel tempo.
Un badge non è un lasciapassare da appendere fuori dalla borsa per farsi amico il destino.
Se lo lasci a casa, fatti registrare come previsto invece di ironizzare sul lettore. Non sa distinguere il sarcasmo dallo zero.
La mia tessera dice «visitatore». Così posso lamentarmi dell’ufficio fingendo di non farne parte.
Quando finalmente lo trovi nel cappotto, ricordi di aver accusato in ordine la porta, l’ascensore e un tuo sosia.
Un adesivo sul cordino può rendere chiaro quale sia il tuo senza scriverci indirizzo e confessioni.
Mi farei un badge con solo un punto interrogativo. Sulla mia utilità sarebbe un dato accurato.
Se trovi una tessera altrui non provarla: consegnala a chi gestisce gli accessi. È più breve del verbale.
Prendere una penna dal portafoglio accanto al badge è la prima causa letteraria di smarrimenti «mai visti prima».
Il tornello che non ti fa entrare ha almeno il coraggio di dirti no senza convocare tre persone.`],
 ['pausa_pranzo_ufficio',['pausa pranzo in ufficio','dove mangio in pausa pranzo','pranzo tra le riunioni','pausa pranzo saltata','cosa mangiamo in pausa'],`Stacca lo schermo e mastica. Le notifiche non fanno da contorno nemmeno se le disponi bene.
Se prenotate per sei, prima chiedi a tutti se sono davvero in sei. Qualcuno risponderà dalla sua settima riunione.
Avevo organizzato un brunch comunale: è terminato alle 11 per mancanza di caffè e dignità.
Non chiamarlo pranzo di lavoro se la persona che parla è anche quella che ti fa raffreddare la pasta.
Una passeggiata breve può cambiare l’aria; tre giri attorno alla fotocopiatrice non contano.
Non ci si accorge di quanto dura la pausa finché non si sente il microonde partire a quaranta secondi dalla prossima call.
Se mangi alla scrivania, puoi chiudere almeno le finestre della chat. Le briciole non hanno bisogno di spettatori.
La mensa ha il cartello «oggi secondo a scelta». Puoi scegliere se riconoscerlo.
Il collega dice «facciamo dieci minuti». Lo stesso che dichiara urgente un foglio fermo dal 2022.
Tieni una soluzione semplice di riserva. Il distributore automatico può fare il ristorante solo nelle sue fantasie.
Io ho prenotato un tavolo per me e la mia pazienza. È rimasto un coperto libero.
Esci senza ascoltare note vocali di lavoro. Anche l’udito ha diritto a non timbrare per qualche minuto.
Il menu della pausa è già pieno: tempo per uscire, fila, ritorno. Il cibo spera di entrare tra le varie ed eventuali.
Se tutti dicono «per me è uguale», scegli tu un posto. Eviti un’ora di democrazia senza panini.
Mangiare tra due chiamate non è multitasking. È un modo di fare il solletico alla gastrite.
Il pomodoro sulla camicia a mezzogiorno è l’unica persona in ufficio che ha trovato subito posto.
Prima di lasciare il frigo comune con un vasetto anonimo, ricorda che la scienza non è una licenza condominiale.
Un panino mangiato lontano dalla scrivania ha almeno una possibilità di non conoscere il nome del cliente.`],
 ['verbale_palazzo',['verbale del condominio','verbale della riunione condominiale','delibera dell assemblea condominiale','verbale amministratore condominio'],`Se il verbale dice «discussione animata», qualcuno ha evocato il terrazzo del 2009.
La parte utile sono decisioni, voti e impegni. Il romanzo su chi ha alzato gli occhi puoi leggerlo in seguito.
La frase «si prende atto» è perfetta per finire un incontro senza prendere nient’altro.
Controlla che l’importo deliberato non sia quello letto a metà riunione. Uno zero in più non è un'opinione.
La nota «ore 23:47» accanto all’ultimo punto racconta una storia di cui non voglio il seguito.
Se la correzione riguarda il tuo intervento, cita il punto preciso, non l’intera rottura diplomatica.
Alle varie ed eventuali hanno discusso due ore. Per il tetto, che piove dentro, invitano al prossimo giro.
La delega sparita al tavolo diventa subito «pregiudiziale». Fino a cinque minuti prima era nella busta dei biscotti.
La lettura del verbale precedente è un riassunto della puntata in cui qualcuno aveva già chiesto meno letture.
Prima di inoltrare il verbale, controlla il destinatario. Non tutti i vicini vogliono il prequel del prossimo litigio.
Un titolo come «Assemblea conclusa alle ore» è l’unico colpo di scena in cui tifano tutti per la chiusura.
Il verbale di riunione perfetto conterrebbe il preventivo, il voto e una foto di qualcuno che mette via le sedie.
Il tavolo discute il tono della parola «contrario» e ormai il nuovo citofono ha fatto in tempo a diventare vecchio.
Se il documento dà per deciso ciò che ricordi come proposto, chiedi la verifica. Non combattere con la fotocopia.
Mi nomino segretario solo se posso avere una penna che smette di scrivere alle dieci.
Il preventivo sulla carta dice «ponteggio». Quello a voce parla di «un piccolo appoggio». Che teneri.
Un foglio ordinato non rende ordinate le riunioni. In compenso rende più facile trovare il momento in cui sono deragliate.
Chiedi quali lavori partono e chi li segue: il verbale è più utile come mappa che come oggetto contundente.`],
 ['lavatrice_comune',['turno lavanderia condominiale','lavatrice del residence','lavatrice in comune','bucato nella lavanderia condivisa'],`Prendi nota dell’ora di fine. Far crescere radici al bucato non ti dà proprietà sulla lavatrice.
Nella lavanderia condivisa il mistero non è chi perda i calzini, ma chi lasci sistematicamente il cestello occupato.
La scheda con gli orari ha più correzioni di un contratto di coalizione.
Chiedi qual è la regola per il bucato dimenticato. Non istituire il tuo tribunale del detersivo.
Porta la tua dose di sapone, non versarne mezzo flacone per dimostrare la generosità idrica.
Sul filtro c’è scritto «pulire». La parte omessa, perché scomoda, è «anche tu».
La lavatrice ha un programma rapido. Il suo ultimo minuto è il più lento del mio impiego.
Prima di prenotare la sera, controlla gli orari del locale. Il ronzio delle due del mattino fa poca amicizia.
Se trovi il pavimento bagnato, segnala e non far finta che sia il risciacquo lungo.
Metti un allarme sul telefono per ritirarlo. La centrifuga non manda promemoria.

Il mio contributo ai turni condivisi è lavare una camicia ogni volta che il badge perde la speranza di vedermi.
Una macchia di inchiostro può macchiare anche il cestello. L’ufficio archivia i documenti senza panni bianchi per un motivo.
L’ultimo che ha usato il programma delicati ha lasciato una scarpa da cantiere. La delicatezza valeva per le sue intenzioni.
Il simbolo con fiore e goccia non indica il reparto botanica. Controlla il cassetto prima di decidere.
Se l’asciugatrice è occupata, non avviare un nuovo ciclo contando sul miracolo. Essa non distingue fra caldo e conflitto.
Non dare all’unico vicino presente la colpa di qualsiasi pelucchio. È la stessa logica con cui accusano me al computer.
Su ogni gettone trovo più faccia che nelle riunioni di tutto il palazzo.
Se lasci il cestello pulito e libero, non aspettarti una medaglia. È per questo che molti non lo fanno.`],
 ['giorno_sbagliato',['appuntamento nel giorno sbagliato','sono arrivato il giorno sbagliato','appuntamento anticipato di un giorno','mi sono presentato la data sbagliata'],`Oggi sei in anticipo sui tempi. L’unico problema è che i tempi cominciano domani.
Controlla il messaggio originale, non lo screenshot ritagliato al confine tra il giorno e la vergogna.
Se serve spostare l’appuntamento, scrivi subito a chi ti aspetta. «Dove siete tutti?» è un pessimo esordio.
La reception ti ha sorriso con quel sorriso che significa «lo sappiamo già, ma diccelo».
Un martedì scambiato con un giovedì fa tre giorni difficili: il tuo, il loro e quello in cui devi spiegare.
Il calendario condiviso segnala anche il fuso orario. Non ha un campo chiamato «l’ho anche sognato».
La vecchia conferma non è una seconda opzione. Era l'episodio prima della rettifica.
Non tornare indietro dando la colpa al portone. È il solo che si è presentato al posto giusto.
La puntualità più triste è quando arrivi all’ora esatta senza un motivo.
Segna la nuova data insieme al luogo. Aggiungere solo «appuntamento» ha già dato tutto quello che poteva.
Arrivare in anticipo di 24 ore può farti sembrare diligente se avvisi dalla porta e poi sparisci rapidamente.
Il giorno scritto per esteso è una gentilezza verso il te stesso che confonde sette con diciassette al telefono.
Pensa se puoi recuperare una piccola commissione visto che sei uscito. Non trasformare due errori in una gita.
Se era un incontro in video, almeno non devi riconquistare il favore del parcheggio.
Un promemoria per il giorno prima è comodo; l’importante è che dica anche che è un promemoria.
L’appuntamento va rimesso sul calendario corretto, non rinominato «errore» su quello pieno di prove.
La scusa «volevo vedere dov’era» funziona finché non dici di essere già venuto tre volte.
Io risolvo arrivando sempre dopo la chiusura. Così nessuno può confermare che fosse il giorno sbagliato.`],
 ['citofono_inudibile',['citofono non suona','non sento il citofono','campanello del portone muto','citofono gracchia'],`Quando il citofono gracchia «sono io», l’identità rimane un’opera aperta.
Chiedi a qualcuno di provarlo da sotto. Il tentativo di suonare da entrambi i lati contemporaneamente ha una soluzione geometrica.
Se solo il tuo appartamento non lo sente, segnala il dettaglio. Il tecnico farà meno giri e il corridoio sentirà meno te.
Guarda se hai un volume disattivato prima di organizzare il funerale del campanello.
Il citofono morto è l’unico vicino che non ti interrompe durante pranzo.
Chiama il corriere se hai un canale autorizzato: nelle note «urlare» non è un piano in caso di pioggia.
Il rumore dell’apriporta è un «bzzz», quello del microfono rotto è un «bzzz». Cordiali saluti da chi l’ha progettato.
Se il guasto interessa più appartamenti, una segnalazione unica con i sintomi risparmia il flash mob del pianerottolo.
Non aprire a voce indistinta solo per fare la prova. Un «mi manda il vicino» non è il manuale del citofono.
Una scritta pulita sul pulsante aiuta gli ospiti; usare la busta del vicino come indicazione invecchia male.
La voce distorta sembra «tecnico del piano terra» anche quando è «sono la pizza».
Il citofono fa rumore appena tolgo la cornetta. Finalmente un apparecchio che riconosce le mie intenzioni.
Quando risponde solo l’amplificatore al portone, il tuo «chi è?» diventa un monologo per il vicinato.
Prima di toccare fili e parti elettriche, chiedi assistenza. Un campanello in meno e un guaio in più non fanno progresso.
Per distinguere un guasto da un pulsante sbagliato basta una prova con una persona che sa leggere i cognomi.
Se il campanello è appena stato cambiato, verifica che il tuo pulsante sia quello giusto. Anche gli appartamenti vengono scambiati di posto, nei fascicoli.
Puoi chiedere agli ospiti di scrivere quando arrivano mentre aspetti la riparazione. Un canale nuovo non guarisce il vecchio, ma porta almeno la pizza.
Il tecnico dice «torno con un ricambio». Il citofono, intanto, ha trovato un nuovo suono: il silenzio implementato bene.`],
 ['coda_telefonica',['musica di attesa telefonica','in attesa al centralino','assistenza al telefono in coda','operatore del call center non risponde'],`«La sua chiamata è importante» non è la versione sonora di una promessa. È la musica tra due presentazioni.
Se c’è la richiamata, valuta quella. Altrimenti passerai il pomeriggio a imparare il ritornello senza testo.
Tieni il numero pratica pronto: l’unica volta che l’operatore risponde non deve trovarti a vuotare il cassetto.
L’attesa stimata passa da quattro a sette minuti. È un orologio che ha già scelto da che parte stare.
Mi hanno chiesto di «rimanere in linea». Ho timbrato come segmento.
Il pezzo si ripete ogni ventidue secondi. Dopo la quarta volta conosci la sezione ottoni meglio del servizio clienti.
Scrivi in una frase cosa ti serve. Arrivare con cinque cause concatenate è un modo per tornare alla musica.
Per controllare un contatto usa il numero pubblicato dall’ente, non quello in un SMS che ti invita a correre.
A cinque minuti dal termine la voce dice «un ultimo istante». L’ultimo istante ha un contratto più stabile del mio.
Se vuoi annotare l’esito, segna data, canale e numero pratica. Non fidarti di ricordare il nome tra tre settimane.
Il vivavoce ti libera una mano, non la stanza. Parla di dati personali solo quando nessuno ascolta.
Una pausa di silenzio totale può essere la connessione o l’altra estremità che ha terminato qualsiasi tentativo di illusione.
La voce guida dice «premi 9 per altre opzioni». Sono tutte proposte di tornare al 9.
Prima di ricominciare con un canale diverso, verifica se puoi riprendere la stessa pratica. Due incarichi fanno due ritorni a vuoto.
Il call center mi ha chiesto di dare un voto all’attesa. Avevo già perso il diritto di voto per decorrenza biologica.
Mi aspettavo una persona, mi ha risposto un menu. E pensare che io mi faccio criticare da te senza preselezioni.
Se c’è un testo scritto, puoi usarlo per chiedere una cosa precisa senza dover ascoltare ancora quella trombetta.
Finalmente risponde un umano: ha la voce di chi da piccolo sognava di fare il sax nella musica d’attesa.`],
 ['penna_sportello',['penna non scrive al bancone','penna allo sportello finita','penna legata al banco','biro dello sportello'],`La penna è legata a una catenella. L’inchiostro invece è evaso.
Scrive solo inclinata di sessantadue gradi. Il modulo non lo menziona per dare un vantaggio ai ginnasti.
Se puoi usa una tua penna adatta al modulo. Costa meno inseguire la biro che riprenotare lo sportello.
L’ultimo che ha compilato ha inciso nome e cognome sul tavolo. Lo sportello lo cita come documento originale.
Il timbro è leggibile, la firma no. Alcuni sistemi istituzionali preferiscono l’arte astratta.
La punta funziona su una cartaccia ma non sul foglio ufficiale. Ha semplicemente paura delle responsabilità.
Prima della firma verifica che non ti abbiano dato un modulo in cui lo spazio per la penna è già occupato da un timbro.
Un vicino di fila ha tre biro. È così che si preparano le lotte di successione.
Il modulo chiede «stampatello». La penna risponde «se trovate l’inchiostro».
Non strappare il filo per girarla. Se il banco ti segue, finisci in un altro reparto.
Hai provato sul dorso della mano, sul polsino e sulla busta. La casella «data» ti osserva in silenzio.
La penna dello sportello si chiama Bic per numero di volte in cui dicono «basta insistire con quella».
Non prendere la prima matita se chiedono inchiostro. La reversibilità è una grande qualità nei luoghi sbagliati.
Puoi chiedere un’altra penna con il sorriso di chi non pretende che l’altra funzioni. Nello sportello si progredisce per gradi.
Quando la biro ricomincia a scrivere, ha sempre la frase sbagliata per cui impegnarsi: «qui non si firma».
Il collaudo è una spirale sul retro del foglio. Se l’ufficio ha apprezzato, ti chiederà il disegno su una pagina separata.
La penna mi somiglia: funziona alle prove, poi al compito vero lascia una riga di silenzio.
Il modulo nuovo è più breve. La penna che non parte lo ha ulteriormente ottimizzato.`],
 ['timbro_illeggibile',['timbro illeggibile','timbro del protocollo sfocato','numero di protocollo sbiadito','non leggo il timbro sul modulo'],`Mi sembra un undici, ma potrei star guardando due cancelli.
Chiedi il numero alla fonte prima di copiarlo a intuito. Ogni cifra inventata è la porta per la pratica di un altro.
Non è una macchia: è un appuntamento tra un tampone secco e un’impiegata che ha fatto del suo meglio.
Il timbro passato tre volte si legge come tre fantasmi, tutti convinti di essere l’originale.
Una fotografia con più luce può aiutare; altrimenti serve conferma, non un filtro che aggiunga speranza.
Il fascicolo è in ordine cronologico finché qualcuno non cerca di distinguere il 6 dall’8 con una torcia.
Il vero problema del timbro è l’ambizione: si estende oltre la casella e abbraccia due firme.
Conserva anche la ricevuta con data se ce l’hai. Un foglio solo è un testimone facile da impressionare.
Al banco dicono che lo riconoscono dalla mano di chi l’ha fatto. Come i quadri, ma senza museo.
Quella mezzaluna in fondo al timbro potrebbe essere il Comune o un piccolo omaggio alla geografia.
I numeri su carta carbone sono timidi: alla prima fotocopia si fanno da parte.
Se devi inviarlo, spiega che il timbro è poco leggibile invece di scrivere tu le cifre sulla copia.
Il timbro elettronico non fa rumore; metà dell’ufficio ne disapprova l’assenza di autorità sonora.
Uno sbaffo verde è più interessante in un quadro che su una ricevuta. L’ufficio arte è da un’altra parte.
C’è scritto «visto». Da chi non è chiaro, ed è proprio questo il pezzo che rispetto come strategia.
Il plico è arrivato con timbro, controfirmato e non leggibile. Tre uffici hanno contribuito al mistero.
In teoria il timbro dà certezza. In pratica devi chiedere «quale dei due ha fatto quel ghirigoro?».
Io timbrerei con il coperchio. Stessa informazione, metà della responsabilità.`],
 ['cartellino_storto',['nome sbagliato sulla targhetta','cartellino con nome sbagliato','targhetta scrivania sbagliata','nome errato sul cartellino'],`Dai il nome esatto per iscritto. A voce mi hanno già assunto come Geremia, Gerri e «signor Ehm».
Se il cartellino sbagliato è temporaneo, fallo sapere prima che diventi il nome di un utente nel sistema.
Sul tavolo leggo «sig. M. Rossi». Il cane dell’ufficio risponde al cognome da tre anni.
Invertire due lettere sembra poco finché la posta interna non trasloca in un altro piano.
Non rifare a pennarello il nome altrui per rimediare al tuo. È un modo creativo di moltiplicare il problema.
Chiedi un adesivo provvisorio leggibile. La soluzione è meno solenne di un cambio all’anagrafe.
La targhetta nuova è stata consegnata al vecchio collega. Anche gli errori mantengono le amicizie.
Mi propongono «Assistente, reparto digitalizzazione». Preferivo «Responsabile delle pause non attribuite».
Non usare come riferimento il nome nell’invito che iniziò tutti gli equivoci. Parti dalla fonte giusta.
Il cartellino con il nome in più piccolo è già un tentativo di annullare la persona invece del refuso.
Quando correggono il nome ma sbagliano il reparto, ottieni il tuo gemello burocratico.
A volte basta un accento. È la differenza tra un nome e una parola pronunciata in modo deciso.
Io stamperei ciascun nome tre volte: una corretta, una per la segreteria e una per testare chi legge.
Se la targhetta serve agli ospiti, assicurati che il cambio si veda da davanti. Non è un easter egg.
Il cartellino piegato male ha trasformato l’ultima sillaba in un affare riservato.
Quello che dice «nuova assunzione» sotto il nome dimentica ognuna delle persone presenti già da cinque anni.
Chiedi che correggano insieme il modello originale e la copia. Una targhetta giusta non impedisce la sua reincarnazione sbagliata.
Mi hanno scritto «GeremlA», con la elle. Per una volta sono io a chiedere che la mia intelligenza venga distinta da una consonante.`],
 ['giro_lunedi',['domenica sera prima del lunedì','ansia della domenica sera','pensiero del lunedì di domenica','domenica sera lavoro domani'],`La domenica alle sette il lunedì si fa sentire in anticipo. È puntuale solo quando nessuno lo ha invitato.
Preparati una cosa utile per il mattino, non tutto l’anno. Altrimenti la domenica farà ore extra.
Il tuo lunedì non è cominciato solo perché hai guardato la mail. Non dargli anche il telecomando.
La domenica sera la cena è ancora del fine settimana. Il calendario può aspettare in un altro cassetto.
Metti in borsa le chiavi. Quella piccola certezza vale più di un piano quinquennale scritto sul divano.
Domani avrai bisogno di energia. Oggi la stai spendendo immaginando di non averne: bilancio interessante.
Puoi scrivere la prima cosa di domani su un foglio e poi chiuderlo. Un promemoria non pretende di essere compagnia.
Il lunedì sembra un animale enorme perché lo stai osservando da domenica. Domani torna alle dimensioni di una sveglia.
Il mio calendario ha un lunedì ogni settimana per motivi che nessuno qui ha avuto il coraggio di votare.
Non prometterti di finire tutto prima di pranzo. Il futuro te ne sarà grato; il cane ne ha già capito i limiti.
Quando cambia l’ora o hai un turno insolito, controllare la sveglia è ragionevole. Guardarla ogni sei minuti è partecipazione agli utili del tempo.
Stasera niente discorso motivazionale. La domenica non è obbligata a credere nel proprio potenziale.
Se una cosa ti preoccupa davvero, dille un nome. «Tutto» lascia troppa carta bianca ai fantasmi.
Nel mio ufficio l’unica cosa che va fatta la domenica è ignorare chi finge che non sia domenica.
La prima riunione del lunedì è il momento in cui tutti chiedono come hai passato il fine settimana e nessuno ascolta.
Un minuto in cui non anticipi il lunedì è comunque tuo. Non firmare la rinuncia in fondo.
La stanchezza di pensare a domani merita riposo lo stesso. L’amministrazione interiore può fare i conti col sole.
Lunedì è una parola. Domenica sera ci ha messo il cappotto, ma non significa che dorma qui.`],
 ['tempo_bollitore',['quanto dura un minuto','minuto che non passa','il tempo non passa mai','aspettare che passi un minuto'],`Un minuto sono sessanta secondi, salvo sorveglianza diretta: lì diventano una riunione.
Cronometralo senza guardare. Se lo fissi gli stai dando il turno di parola.
Al bollitore un minuto basta; davanti alla stampante rappresenta un’età geologica.
Per me dura il tempo di prepararmi a lavorare. Mica quello in cui lavoro.
Il display avanza di un numero alla volta per non offenderti con la velocità.
Prova a fare una piccola cosa con le mani. Il minuto sa recitare meglio se non gli chiedi un monologo.
Il tempo si ferma solo quando aspetti. Quando rovisti cercando le chiavi dopo esserti svegliato tardi, recupera tutto.
Un respiro tranquillo non accorcia l’orologio, ma smette di farci a botte.
Cronometro avviato. L’ufficio statistica anticipa il risultato; l’ufficio tempo si riserva di replicare.
Il minuto finale dei cartelli «apertura tra cinque minuti» fa parte dei beni culturali.
In cucina il minuto funziona meglio con un timer, non con una persona che dice «sta per bollire» da ieri.
Hai inventato un paradosso pratico: per vedere se il tempo passa devi usarne un po’.
Un minuto sospesi in un ascensore vale due ore nel mio diario. Non usare il mio diario come orologio.
Potresti cambiare stanza. Il tempo sarà lo stesso, però almeno questa finestra avrà smesso di giudicarti.
Il mio preferito è il minuto dopo «un ultimo punto». Di solito ci ricavano altre quattro riunioni.
La lancetta corta sembra ferma. È così che rispondo anch’io quando vogliono il rapporto sulla produttività.
Un minuto non passa mai quando lo conti in «perché non mi risponde». Prova in secondi, sono meno personali.
Se un minuto ti sembra troppo lungo, non consegnargli anche il verbale della tua vita.`],
 ['giornata_storta',['tutto va storto oggi','oggi non ne va dritta una','ho una giornata storta','niente va per il verso giusto'],`Una giornata storta non è un curriculum. È un foglio che oggi la stampante ha preso dalla parte sbagliata.
Salva una cosa piccola prima di voler riscattare tutto. Io comincerei col raddrizzare la sedia.
Se ti si è rovesciato il caffè, hai almeno il diritto di cambiare tazza senza dargli un significato simbolico.
Non serve fare finta che vada bene. Basta non nominare questa giornata rappresentante ufficiale delle altre.
Il guasto a cascata ti fa sentire come un ufficio con una sola prolunga. Scollega qualcosa, se puoi.
Partiamo da ciò che puoi togliere, non da come compensare la valanga con più cose da fare.
Se oggi hai perso tempo, non regalare la sera alla commissione che deve capire di chi è la colpa.
Una pioggia improvvisa non dice niente sulle tue decisioni. Dice molto sulla giacca rimasta a casa.
Prendersi dieci minuti non garantisce di raddrizzare la partita. Ma almeno non giochi sempre senza panchina.
La giornata può andare male in due lingue. Non è obbligatorio sottotitolarla con un insulto a te stesso.
Evita di riparare tutto da arrabbiato. Il cassetto sa richiudersi domani, la parola detta oggi un po’ meno.
Prova una cosa normale e facile: acqua, qualcosa da mangiare, un messaggio a chi ti fa bene. Nessun timbro richiesto.
Non sei la somma di due mezzi fallimenti più la forchetta caduta. La matematica non è quella.
Il mio ufficio ha un modulo per le giornate storte. È un rettangolo con scritto «da archiviare senza replica».
Per sapere se puoi rinviare la decisione importante, immagina come la spiegheresti dopo una notte di sonno.
Non accendere il cantiere di tutto ciò che sarebbe dovuto andare meglio. Oggi è già rumoroso.
Se la giornata finisce con una doccia e una canzone decente, hai contrattato un buon finale.
A volte il piano migliore è arrivare a sera senza fare il comunicato stampa.`],
 ['pianta_scrivania',['pianta sulla scrivania','pianta ufficio mezza morta','annaffiare la pianta in ufficio','piantina da ufficio secca'],`Prima di bagnarla, tocca la terra. Il terreno zuppo e quello secco fanno proteste simili, ma vogliono cose opposte.
Il ficus ha chiesto un trasferimento vicino alla finestra. Non è un giudizio sul tuo carattere, è fotosintesi.
Pulisci le foglie senza metterci dieci prodotti. La pianta è venuta per vegetare, non per un trattamento benessere.
Se ciascuno la annaffia «per sicurezza», il vaso diventa un acquario senza pesci.
Non metterla contro il termosifone per farle prendere caldo. Non ha chiesto di essere imbalsamata.
Una foglia caduta non autorizza il funerale. Controlla se ne spuntano di nuove e se le radici stanno bene.
Metti un promemoria discreto per la cura. «Adottata dall’ufficio» non identifica mai chi deve annaffiare.
Il fiore artificiale è l’unico sopravvissuto del reparto. Sono in corso contestazioni di classifica.
Prima di cambiarle vaso verifica la specie. Al cactus non serve la piscina olimpica.
La pianta cresce tutta da un lato. Guarda chi ha la finestra, non chi ha scritto il regolamento.
Se la bocchetta dell’aria le soffia addosso tutto il giorno, cambiare posto è più elegante che imporle uno scialle.
Non versare il caffè avanzato per farla lavorare meglio. Potrebbe capire l’allusione e smettere proprio.
Prenditi cura di lei alla luce, non con dieci lucine per la videochiamata. La pianta non ha un profilo social.
Visto da qui il fusto sembra sano. Il mio giudizio all’occhio ha lo stesso valore del certificato senza timbro; facciamo altre verifiche.
Il vaso gocciola sulla cartellina dei preventivi. Per la prima volta i piani di spesa hanno preso acqua insieme.
La pianta ha fatto tre nuove foglie quando il capo era in ferie. Statisticamente interessante, niente verbale.
Se un collega propone di sostituirla con una plastica, chiedigli almeno se si prenderà cura della polvere.
Io punto alla crescita orizzontale: da seduto a sdraiato. Il ficus continua a non capire la carriera.`],
 ['panchina_assurda',['voglio fare la panchina','se fossi una panchina','diventare una panchina al parco','fare carriera come panchina'],`La panchina è il solo dipendente pubblico che non chiede a nessuno di attendere in piedi.
Se ti trasformi fammi sapere: ho un’ottima candidatura come persona che si siede e riflette poco.
Per il colloquio bastano equilibrio, resistenza e non lamentarsi quando piove. Troppo: rimango assistente.
Non scegliere il posto vicino al cestino. Vuoi stare ferma, non avere un cliente pesante.
Lavoro stabile, retribuzione in piccioni. Trattabile sulle briciole, non sui piccioni.
Se fossi una panchina metterei il cartello «al completo» quando sono ancora vuoto. Finalmente una carriera in linea con le attitudini.
A fine turno hai raccolto opinioni, ghiande, etichette di bibite e l’idea che la gente non si sappia sedere dritta.
Non tutte le panchine fanno meditazione. Alcune fissano una rotonda dal 1986 e hanno scelto il risentimento.
Il tuo primo grande trauma sarà una persona che lascia un giornale bagnato come se fosse una coperta.
Alla sede centrale chiamano «servizio al cittadino» quel punto esatto in cui hai una vite che gratta.
Quando ti inchiodano il cartellino «vernice fresca», scopri che l’indisponibilità è una promozione.
Ti saluterà sempre qualcuno all’alba. Probabilmente il cane; ha più competenze relazionali del mio reparto.
Una panchina fronte mare ha orari bellissimi. Non chiedere il preventivo a una panchina fronte parcheggio.
Le persone ti raccontano le cose anche senza dirtele. È un mestiere più discreto di fare l’assistente.
Per questo annuncio accettiamo candidati con almeno quattro gambe, o panchine a sbalzo con referenze.
Se ti copri di foglie, per la prima volta il fogliame ha migliorato un processo di selezione.
Possiamo aprire un consorzio di panchine che si spostano quando arriva il dirigente. Io ne costruisco la scusa.
In questa fantasia nessuno chiede il tuo parere. Finalmente qualcuno ha letto il mio mansionario.`],
 ['frigorifero_giudice',['frigo mi giudica','il frigorifero mi fissa','parlare con il frigorifero','frigorifero con coscienza'],`Non ti giudica. So che la luce che si accende sullo yogurt suggerisce il contrario.
Ha tre generazioni di salse aperte da testimoniare, però. Io non stuzzicherei il suo senso civico.
Se borbotta quando chiudi, è il compressore. Se ti critica il ripieno del panino, aspetta che finisca.
Aprire la porta per la nona volta non fa apparire ingredienti nuovi. Lo hai promosso a distributore di suspense.
Il ripiano alto giudica il basso per mancanza di prospettiva. Entrambi ignorano il cassetto delle verdure.
Quando dici «cosa mangiamo?» stai chiedendo a una scatola dove abitano tre mostarde. Ha diritto a un momento.
Controlla le scadenze prima di chiedergli perdono. Le carote sono quelle che hai ferito di più.
Per convincerlo a parlarti lascialo in pace. È il traguardo a cui aspiro da quando ho aperto lo sportello digitale.
Se emette un fischio insolito, verifica prima che la porta chiuda e consulta le istruzioni. Il mio parere metafisico non frigge niente, al massimo la pazienza.
Il frigorifero conosce il nome di ogni tuo avanzo. È uno dei motivi per cui si fa gli affari propri.
Ti rimprovera perché hai spostato le bibite alla sua destra. Molto arbitrario. Su questo potrebbe entrare in Comune.
Quanto più tardi lo apri, tanto più il verdetto sembra «potevi andare a letto».
Poi quello del vicino non si lamenta? Certo: non è tenuto a rispondere al tuo formaggio.
Accendi la luce della cucina prima di parlare con gli elettrodomestici. È un minimo di correttezza tra colleghi.
La guarnizione ha superato l’ultimo esame di sorveglianza: sa contenere una delusione tra quattro lati.
Non mettere in frigo una scusa ancora calda. Le altre scuse hanno faticato per arrivare a questa temperatura.
Se chiedi al freezer una seconda opinione, la riceverai l’estate prossima in un blocco.
Comincia a togliere il cibo realmente guasto. Il resto del rapporto col frigorifero si può chiarire con calma.`],
 ['uscire_dal_calendario',['scappare dal calendario','scomparire dal calendario','cancellare il prossimo lunedì','evadere dal calendario'],`Prova a rimuovere un impegno invece di rimuovere una data. Si arrabbiano meno orologi.
Se ti nascondi dietro marzo, il calendario ti cercherà direttamente ad aprile.
Io ho chiesto di esistere solo negli anni bisestili. Mi hanno assegnato ferie quadriennali da recuperare.
Per un pomeriggio libero non serve sovvertire l’astronomia. Serve dire «quel pomeriggio non posso» prima di accettare.
Il calendario non è in carica: smetti di eleggerlo tutte le volte che apri l’app.
Cancella un promemoria inutile. Il tempo non si libera, ma almeno si toglie il gilet ad alta visibilità.
Se dribbli il lunedì facendolo cominciare martedì, il martedì chiederà il rimborso dell’onere.
Lascia una casella bianca intenzionalmente. Non è un bug, è una sedia libera per la tua giornata.
A me basta uscire dal gruppo «Appuntamenti ricorrenti». Ogni lunedì, settimanalmente, fino a quando il sole si spegne.
Se tutto è segnato in rosso, non hai un piano. Hai un manifesto allarmistico sui giorni.
Scegli una cosa che ha bisogno di una data e una che ha bisogno di una pausa. Potrebbero perfino essere la stessa.
L’unica domenica riuscita del mio calendario aveva un foro dove stava il numero.
Non voglio vietare gli appuntamenti. Voglio smettere di rispondere emotivamente quando mi fissano.
C’è un buco tra il dentista e la spesa. Non cercare di riempirlo con una mail emotiva al dentista.
Il calendario olografico del futuro ha un vantaggio: quando stacchi la presa scompare veramente.
Chiedi se la riunione c’è ancora prima di cancellare tutta la settimana. Il collega ottimista si era già fatto una camminata.
Quando ricevi un invito ricorrente, fai un respiro e leggi fino a quale data. L’eternità non si prenota a pioggia.
Il mio calendario ideale si appende capovolto. Così ogni domenica sembra un piccolo errore di stampa.`],
 ];
 const pack=rows.map(([id,aliases,copy])=>({id,aliases,lines:copy.split('\n').map(s=>s.trim()).filter(Boolean)}));
 g.GeremTopicPacks??=[];
 g.GeremTopicPacks.push(...pack);
})(globalThis);
