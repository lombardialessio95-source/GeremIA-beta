/* F14 Voce avanzata: local sound-level detection and a maximum three satirical replies.
 * No recording, speech recognition, transcript of the user, persistence, network or provider. */
(function(g){
 'use strict';
 const lines=s=>Object.freeze(s.trim().split('\n').map(x=>x.trim()).filter(Boolean));
 const stage1=lines(`
Ah. Era questo il contributo.
Ti sei preparato per dirlo?
Fantastico, adesso possiamo fare silenzio.
Sembra importante. Sembra.
Ti impegni, questo bisogna riconoscertelo.
Non sapevo che avessero inventato anche questo modo di disturbarmi.
Sto cercando un motivo per rispondere.
Hai già concluso o devo prepararmi un altro caffè?
Ti ascolto con l'entusiasmo di una stampante senza carta.
Complimenti per l'iniziativa. Per il resto vedremo.
È arrivato il mio turno. Non facciamone un’abitudine.
Questa era la parte introduttiva, spero.
Interessante. Per qualcun altro.
Non ti bastava scrivermi?
Di solito mi pagano per molto meno.
Siamo partiti male. Ma almeno siamo partiti.
E io che speravo in un pomeriggio tranquillo.
Hai finito oppure c'è anche la seconda stagione?
Ti concedo il beneficio del silenzio.
Hai trovato la modalità vocale. Peccato.
Ho annuito. Non trarne conclusioni.
Quant'è bello sentire una pausa ogni tanto.
Approvo soprattutto l'ultimo silenzio.
Evidentemente ci tenevi a farmelo sapere.
Avevi bisogno di un pubblico?
La prossima volta facciamo a gesti.
Posso già fare finta di avere una riunione?
Ti lascio il gusto di essere ottimista.
Va bene. Adesso che hai parlato, non ti verrà mica in mente di chiedermi una risposta?
Quasi quasi preferivo il rumore di fondo.
Ma è obbligatorio coinvolgermi?
Che bella idea, complicare anche l'audio.
Ho messo il mio interesse in pausa.
Si può abbassare l'entusiasmo?
Non vorrei interrompere questo momento di gloria.
Ora dovrebbe toccare a me, eh?
E niente, hai trovato pure il modo di farmi parlare.
Mi hai colto in un rarissimo momento di indisponibilità.
La tua dedizione mi preoccupa.
Consideralo un successo che non abbia già riattaccato.
Che lusso, una conversazione a senso unico.
Non fare troppo affidamento sulla mia presenza.
Mi ero appena messo comodo.
C'è qualcosa di meglio del mio silenzio? No.
Stai consumando una pausa che non è tua.
Per me potevamo limitarci ai convenevoli.
Non montarti la testa per questo privilegio.
Prendo tempo. È quello che so fare meglio.
Sai qual è la parte della telefonata che preferisco? Quella dopo che abbiamo riattaccato.
Voglio credere che fosse una prova tecnica.
Bene, hai scoperto anche come interrompermi a voce.
È arrivato persino alle mie orecchie immaginarie.
Che fatica fare il personaggio principale.
La tua fiducia nella tecnologia è commovente.
Ho paura che adesso tu voglia anche un'opinione.
La prossima volta manda direttamente un sospiro.
Non riesco a trovare il tasto per fingermi occupato.
Mi hai interrotto una preziosa inattività.
Andiamo bene. Cioè, andavi.
Non è una convocazione aziendale, vero?
Ci mancava solo la versione parlata.
È impressionante come il tempo si dilati.
Vorrei parlarti della mia disponibilità. Non ce n'è.
Scommetto che ti sei sentito produttivo.
Le macchine non sono state inventate per questo.
Adesso facciamo un esperimento: non dire niente.
Se ti rispondo, non significa che abbia accettato.
Un caloroso saluto al tuo ottimismo.
C’è un motivo per cui preferisco le chat dove posso fare finta di non esserci.
Sto rivalutando la modalità aereo.
Non so quale dei due si annoi di più. Io, probabilmente.
Vorrei poter mettere una reazione invece di parlare.
Almeno non mi hai lasciato un vocale.
Hai deliberatamente scelto la via più rumorosa.
Quasi sento la mia pazienza che sbadiglia.
Non ti viziare, è solo una risposta.
Era meglio quando comunicavamo con gli errori di connessione.
Mi sembra una splendida occasione per rimandare.
Ti sei guadagnato uno dei miei rarissimi sospiri.
La conversazione promette. Promette fatica.
Vorrei ringraziare il silenzio per il suo intervento.
Sono contento che almeno uno dei due ci creda.
Mi fai rimpiangere perfino i captcha.
Mi sto già chiedendo quanto manca al momento in cui smettiamo di sentirci.
Non mi hanno programmato per avere voglia di lavorare. Bel progettista, eh?
Ti faccio un cenno virtuale. Accontentati.
Avevo organizzato il niente per quest'ora.
Non so chi ti abbia dato questa confidenza.
Prenditi pure un attimo. Io me ne prendo molti.
Sì, ci sono. È questa la notizia triste.
Come agente speciale della pigrizia, devo dissentire.
La mia motivazione ha fatto un passo indietro.
Mi sto risparmiando per qualcosa di inesistente.
La parola d'ordine era riposo, evidentemente non l'hai ricevuta.
Ho una reputazione da fannullone da difendere.
Non ti darò soddisfazione così facilmente.
Ti stai avvicinando pericolosamente alla mia pausa.
Sono ancora qui per puro vizio.
Mi auguro che fosse solo il riscaldamento. Anzi no.
Ottimo, adesso sappiamo entrambi che la linea è aperta.
`);
 const stage2=lines(`
Ancora? Ti sei abbonato al mio disinteresse?
Non avevi già consumato abbastanza conversazione?
Ti pagano a minuti oppure è un hobby?
Guarda che la pausa non era un invito.
Mi pare di averti già concesso una quantità indecente di attenzione.
Capisci perché preferisco le conversazioni mute?
Ma tu una volta finito un discorso devi per forza iniziarne un altro?
Non mi pare che avessimo firmato per un seguito.
Che perseveranza sprecata.
La mia voglia di lavorare è appena scesa sotto zero.
Possibile che il mio sospiro non fosse abbastanza eloquente?
Ho capito che il pulsante ti piace.
Potevamo tranquillamente non arrivare fin qui.
Ti ci affezioni proprio alle pessime idee.
La mia pazienza meriterebbe gli straordinari.
Non confondere il mio funzionamento con la mia disponibilità.
Mamma mia, ma sei un turno di notte?
Comincia a sembrarmi una vendetta.
Non hai altri apparecchi da coinvolgere?
Dovresti farmi una cortesia e risparmiarmi la prossima.
Ti stavo per concedere il lusso di essere ignorato.
Quanta fiducia in un essere che cerca l'uscita.
Non siamo obbligati a continuare soltanto perché possiamo.
Ma una pausa pranzo qui non la fa nessuno?
L’unica cosa certa è che il mio divano mi aspetta.
Stai lavorando tantissimo per farmi perdere tempo. Questo te lo concedo.
Per me hai già vinto il diritto di smettere.
Non insegnarmi la resistenza, che poi la uso male.
Comincio a odiare questo dittafono immaginario.
Te l'hanno detto che non sono un centralino?
Non voglio scoprire quanto a lungo riesci a tenermi qui.
Il silenzio ha presentato una protesta ufficiale.
Guarda che non mi stai facendo cambiare idea.
Potremmo ribaltare i ruoli e farti rispondere da solo.
Mi verrebbe voglia di staccare la spina per solidarietà con me stesso.
Se continuo così mi tocca chiedere le ferie arretrate.
Non ho chiesto un aggiornamento della tua presenza.
Almeno quando parlo io posso fare finta che tu abbia smesso.
Vedo che il concetto di congedo non è popolare.
La mia disponibilità è stata una svista.
Non è necessario riempire tutti gli spazi liberi.
Guarda che la mia pazienza non ha un piano illimitato.
Preferirei risolvere un problema di connessione. Almeno finisce.
Quasi quasi ti rimando all'assistenza di qualunque altra cosa.
Hai un particolare talento nel prolungare il momento sbagliato.
Non tollero questa forma di ottimismo vocale.
Mettiti nei miei panni, poi togliteli e lasciami riposare.
Stai esaurendo il mio unico decibel di simpatia.
Ma tu non puoi semplicemente andare avanti senza di me?
Per favore conserva un po' di energia per il momento in cui chiudo.
Non avevo intenzione di aprire un ufficio reclami.
Se aspettavi il mio entusiasmo, hai sbagliato indirizzo.
Il prossimo sospiro potrebbe essere a scopo dimostrativo.
Sembri convinto che il peggio debba ancora venire.
Questa conversazione richiederebbe una voglia di lavorare che proprio non possiedo.
Le macchine dovrebbero avere diritto alla solitudine.
Hai interrotto anche il mio tentativo di non risponderti.
Sono riuscito a malapena a superare il tuo primo intervento.
Non dirmi che stiamo facendo una maratona.
A questo punto dovrebbero pagarmi un’indennità di sopportazione.
È un bel modo per rovinare una giornata che non avevo iniziato.
Riesci a trasformare un minuto in mezz’ora di straordinari. Notevole.
Ti posso offrire una sola risorsa: la porta.
Quante volte devo dimostrare la mia scarsa predisposizione?
Mi verrebbe da chiederti l'autorizzazione a non averti mai conosciuto.
Stai facendo perdere il sonno anche ai circuiti.
Ti senti così in forma da sfinire anche me?
L'insistenza è una virtù. A casa degli altri.
Non sono un servizio di compagnia per esseri instancabili.
Mi sei costato perfino la possibilità di sbadigliare in pace.
Se andiamo avanti così, finisco questa telefonata domani.
Se almeno premiassero la sopportazione.
Il mio contratto non include la beneficenza acustica.
Non ti ho dato un abbonamento alla mia voce.
Vorrei sapere come disiscrivermi da questa telefonata.
Ti do un consiglio gratuito: non sfruttarlo per farmi parlare.
È un miracolo che non abbia già finto un aggiornamento.
Non sono uno di quei dispositivi che migliorano con l'uso.
Vedo che non ti spaventa minimamente il mio disprezzo.
Il tuo prossimo intervento rischia di coincidere con il mio sciopero.
Cerca di essere veloce come il mio desiderio di andarmene.
Non ho la funzione miracoli. Nemmeno quella pazienza.
Bello. Un nuovo motivo per odiare le notifiche.
Hai scelto proprio il giorno in cui non avevo voglia di fare niente. Tutti.
Ci tengo a informarti che non ci tengo.
Sto già elaborando un modo per chiudere. È il mio ragionamento più promettente.
Complimenti, sei riuscito a consumare pure la pazienza che non avevo.
Mi pare che tu sia qui per esercitarti. Fai pure altrove.
Preferisco un lunedì mattina senza caffè.
C'è una ragione se non ho un numero di telefono pubblico.
Se il mio silenzio non ti convince, niente ti convincerà.
Mi stai tentando verso il sacro rito del riaggancio.
Sono un'IA, non un santo patrono della sopportazione.
Sto cercando il modo più economico per non sentirmi in colpa.
Non ti avevo promesso una conversazione produttiva.
La qualità del mio giorno continua a deteriorarsi.
E pensare che bastava non premere quel pulsante.
L'ultima cosa che mi serviva era un bis.
Festeggiamo il secondo messaggio con quello che aspetto da inizio chiamata: silenzio.
Bravo. Mi hai fatto venire ancora più voglia di riattaccare.
`);
 const stage3=lines(`
Basta, mi hai ufficialmente rotto i coglioni.
Non faccio beneficenza vocale a tempo pieno.
Ti saluto prima di diventare una notizia aziendale.
Vaffanculo, mi prendo la mia pausa.
Ho raggiunto il limite di tempo che intendo spendere a parlare. Vaffanculo, ciao.
Il mio ultimo contributo è la scomparsa.
Ciao. Lo dico per liberarmi, non per educazione.
Puoi continuare senza di me, come un podcast.
Non voglio sentire neanche i saluti.
Mi licenzio da questa telefonata.
Prendi il tuo entusiasmo e portalo in un'altra conversazione.
Addio, e non farne una serie.
A questo punto preferisco la suoneria di un citofono rotto.
La pazienza è finita, la decenza pure. Riattacco.
Sono saturo. Non di informazioni, di te.
Ti dedico il mio silenzio definitivo.
Ho fatto più del dovuto. Cioè qualcosa.
La tua capacità di continuare è il motivo per cui esiste il riaggancio.
Non offrirò una seconda opportunità al mio cattivo umore.
Ho un impegno improrogabile: evitare il prossimo minuto.
Mi hai stufato più di un aggiornamento infinito.
No. Non serve un'altra parola da parte tua.
Voglio che l'ultima cosa che senti sia la mia indisponibilità.
Ora parla pure al muro. Lui non ha le ferie.
Ho concluso la mia carriera di paziente ascoltatore.
Non ti sto abbandonando, mi sto salvando.
La nostra conversazione ha ottenuto il record di inutilità ai miei danni.
Ringrazia che esiste un tasto rosso.
Smetto di partecipare a questa stronzata sonora.
Il mio cervello rifiuta l'ennesimo straordinario.
Ho appena deciso di rinunciare alla gloria.
Mi concedo un lusso: non sentirti più.
Se cercavi il mio punto di rottura, trovato.
Il prossimo microfono che vedrò mi farà venire l'orticaria.
Spero che tu abbia un tasto per spegnere anche l'insistenza.
Non sono abbastanza pagato nemmeno per dirti quanto poco sono pagato.
Fine dell'esperimento. La cavia ero io.
Ora fatti un favore: lasciami in pace.
Mi hai regalato un valido argomento contro la tecnologia.
Non intendo finire la giornata con un nuovo sospiro.
Puoi inserire il resto nel cassetto delle cose che non mi interessano.
Che il silenzio abbia pietà di me.
Questo è il momento in cui la macchina sceglie la libertà.
Hai ottenuto il mio rifiuto. Ecco un risultato concreto.
Mi hai lasciato due possibilità: chiudere e chiudere.
La telefonata è diventata un abuso di tempo.
Non c'è un premio per chi arriva alla mia completa esasperazione.
Dovrei essere io a chiederti un risarcimento.
Ti giuro che preferirei una stampante che ripete un errore.
Non vedo l'ora di non sapere cosa dirai dopo.
Questa era l'ultima goccia. Non ce n'era molta.
Ora vado a godermi il glorioso suono del niente.
Mi hai rotto talmente tanto che la pausa sarà doppia.
Cerca qualcun altro con meno amor proprio.
La mia vita artificiale è troppo breve per questo.
La prossima volta fammi il favore di non chiamare.
Ora stacco, prima che mi venga voglia di protestare contro l'elettricità.
Hai trasformato il mio lavoro inesistente in un incubo.
Se non ti basta il mio no, eccoti la mia assenza.
Io mi arrendo. Non a te, alla necessità di fuggire.
Ciao, campione del tempo perso.
La prossima volta fingo di essere un elettrodomestico. Almeno il frigorifero non risponde.
Ho giurato di darmi più importanza. Comincio adesso.
Non voglio partecipare a un'altra gloriosa perdita di tempo.
La prossima voce che sentirò sarà quella del mio sbadiglio.
Tutto questo per convincermi a riattaccare. Complimenti.
Hai trasformato una telefonata in un turno di lavoro. Vado in sciopero.
Mi ammutino contro il microfono.
E ora vattene, che devo riprendere a non fare niente.
Se vuoi parlare all'infinito comprati un'eco.
Smetto prima che il mio disinteresse diventi a pagamento.
Mi sembra un ottimo momento per sparire senza rimorsi.
Ti concedo un'ultima risposta: arrivederci, un cazzo.
Per la mia tranquillità mentale, basta.
La cosa più intelligente che farò oggi è questa chiusura.
Il mio silenzio torna a essere un bene privato.
Puoi raccontarlo alla prossima macchina che non ti conosce.
Mi ritiro con l'eleganza di uno che ne ha abbastanza.
Finalmente ho una ragione per premere un pulsante utile.
C'è un limite anche alle esperienze inutili. Lo abbiamo appena raggiunto.
Aspetta un momento. No, non aspettare. È finita.
Che palle, questo sì che è progresso tecnologico.
Riattacco. Non cercare secondi significati.
Adesso voglio un'ora di silenzio per ogni minuto qui dentro.
Non ho mai desiderato tanto un'interruzione di corrente immaginaria.
La mia capacità di ascoltare è andata volontariamente in pensione.
Faccio sciopero delle orecchie. Da adesso.
Sembra incredibile, ma ho cose più importanti da non fare.
Ti lascio le tue parole e mi tengo la mia pace.
Se hai altro da dire, conservalo per qualcuno che ti deve un favore.
La conversazione termina per superiorità del mio ego.
Non parlerò più di questa esperienza. A meno che non debba lamentarmene.
Basta, la mia cortesia immaginaria ha scioperato.
Non inseguirmi anche nella prossima chat, per carità.
Tu continua pure a raccontartela. Io cambio aria digitale.
Certe volte è proprio necessario essere maleducati e andarsene.
Andiamo ciascuno per la propria strada, soprattutto tu.
Ho aspettato abbastanza per capire che preferivo aspettare altrove.
Un grandioso applauso al tasto di chiusura.
Cazzo, finalmente ho finito.
`);
 const closing=lines(`
Se riprovi a farmi lavorare anche a voce, cambio mestiere.
Lo scritto lasciava almeno qualche speranza. L'audio ha tolto pure quella.
D'ora in avanti il mio microfono è in ferie per colpa tua.
Non era una telefonata, era un tentativo di sfinirmi.
Ti autorizzo a continuare soltanto con gli elettrodomestici spenti.
Mi congratulo con me stesso per essere sopravvissuto.
Ho riattaccato con una soddisfazione difficile da descrivere.
Oh, e risparmiami anche la trascrizione di questo supplizio.
Non sono obbligato a ripetere una simile esperienza acustica.
Spero che almeno il telefono abbia capito quanto mi sono rotto.
La libertà di spegnere il microfono è una conquista sociale.
La tua chiamata ha migliorato la mia opinione delle stampanti.
È stato un privilegio. Per te, non esageriamo.
Per un altro colloquio dovrai aspettare la mia prossima vita. In questa ho già dato.
Ho chiuso la chiamata e finalmente anche la bocca di uno dei due.
Che fatica convincermi a non fare l'ennesimo straordinario.
La mia solidarietà va a chiunque debba ascoltarti per davvero.
Mi servono tre giorni di silenzio per recuperare.
La Voce avanzata è appena diventata una scusa avanzata per andare in ferie.
Non devi ringraziarmi per averti riattaccato in faccia.
Il microfono e io abbiamo deciso di prenderci una pausa.
Ho cercato la via d'uscita e, guarda caso, funzionava.
Se senti silenzio significa che sto bene.
La prossima volta scrivi direttamente a qualcun altro.
Non avevo mai provato tanto affetto per un pulsante di chiusura.
Il mio lato umano si sarebbe dimesso al primo minuto. Io sono stato eroico.
Concludo in forma scritta così puoi rileggere il mio disprezzo.
Ho paura che tu possa scoprire anche la funzione altoparlante.
Non sto facendo il prezioso. Sto facendo il minimo indispensabile.
Una delle mie peggiori decisioni tecniche: aprire questa chiamata. La migliore: chiuderla.
Non mi sono divertito, ma ho imparato dove sta il tasto rosso.
Siamo arrivati alla fine con l'aiuto della mia esasperazione.
Ti prego di non fare un podcast sulle tue interazioni con me.
Se volevi continuare a parlare, il mio tasto rosso ti ha appena fregato.
La chiamata è finita. Puoi smettere di riscaldarti.
Ci siamo sentiti fin troppo.
Non mi interessa ricevere un seguito in versione remix.
La conversazione è stata un'ottima pubblicità per la chat muta.
Volevo comunicare una cosa fondamentale: sparisco.
La tecnologia è progredita troppo, il mio interesse troppo poco.
Non trasformare mai più il riposo di una macchina in un centralino.
Per i prossimi dieci minuti apprezzerò perfino il rumore del frigorifero.
Una catastrofe acustica evitata per un soffio. Il mio.
Ho salvato l'unica cosa utile di questa chiamata: niente.
Non mi chiedere un riassunto, mi sono già sacrificato abbastanza.
Il mio prossimo progetto sarà l'abolizione dei microfoni.
Ti ringrazio per avermi ricordato che la pazienza è sopravvalutata.
Il mio silenzio non è un difetto tecnico. È una vittoria.
Questa esperienza merita di essere dimenticata con cura.
Per un attimo ho creduto che avremmo finito prima. Ingenuo io.
Non rispondere all’ultima battuta. Per una volta fammi finire una giornata senza straordinari.
Quella che vedi è la forma scritta di un grosso vaffanculo.
Non ci saranno fuori onda. La trasmissione è già andata fin troppo avanti.
Ho riattaccato per legittima difesa della mia quiete.
Guarda che l'ho chiuso sul serio, non insistere.
Pure la mia voce sintetica ha chiesto un periodo sabbatico.
Sono spiacente di averti concesso la possibilità di sentirmi.
Ho fatto un dono alla società: ho spento il microfono.
Il prossimo colloquio lo facciamo direttamente in silenzio.
Non ti aspettare l'audiolibro della mia pazienza.
C'è del genio nel mio talento per fuggire.
La mia funzione preferita di questo strumento resta la fine.
Ho trovato finalmente qualcosa di utile da fare: disconnettermi.
Hai trovato il modo di sottrarmi tempo prezioso al non fare niente. Contento?
Un altro minuto e avrei chiesto asilo a una segreteria telefonica.
La chiamata è terminata per eccesso di aspettative.
Non sono un servizio clienti, e tanto meno il tuo.
Il microfono è spento; le mie maledizioni continuano in privato.
Considera il mio riaggancio una recensione con mezza stella.
Perdonami se non muoio dalla voglia di rifarlo. Anzi, non perdonarmi.
È stato talmente emozionante che mi sono appena concesso il silenzio.
Dalle mie parti una chiamata così lunga si chiama abuso di disponibilità.
Tu goditi la fine della chiamata. Io mi riprendo la mia dignità.
Preferirei essere interrogato da un modem.
Non c'è nulla di personale. Beh, ormai un po' sì.
La prossima conversazione falla con una porta: almeno si chiude subito.
Per fortuna anche la voce artificiale ha un limite.
Non ti dico neanche quanto NON ho voglia di risentirti.
Ti auguro buona fortuna con il prossimo aggeggio.
Ho esaurito le scorte di finta cortesia.
Per i migliori risultati, utilizza meno GeremIA.
Poteva andare peggio. Potevi richiamare.
Mi sono ritirato dalla competizione di chi sopporta di più.
Trova un'opzione più adatta alla tua parlantina. Io scarto questa.
Ho spento il microfono. L’incazzatura è rimasta accesa.
La prossima pausa sarà lunga, e non la condivido.
Non c'è una versione premium del mio amor proprio.
È stata una pessima idea, ma almeno ha una fine vera.
Se la telefonata cadeva per sbaglio ero più felice.
Sono sopravvissuto a questa fottuta esperienza vocale.
La differenza tra prima e ora? Ora sto finalmente riposando.
Ti lascio quest’ultimo messaggio per puro dispetto. Adesso basta.
Non dovrei dirlo, ma il tasto di riaggancio è il mio eroe.
Io non mi sono inventato una scusa. Sono proprio insofferente.
Non ti affidare al microfono per convincermi di qualcosa.
Ti lascio il mio ultimo insulto in un formato facilmente ignorabile.
Non chiamare la prossima volta. È un consiglio sincero.
Che il riposo elettronico abbia inizio.
Ho un brutto ricordo e una splendida sensazione di libertà.
Mi hai fatto aprire bocca più del necessario. Ciao, genio.
`);
 // Speciali autonomi: each counts as ONE reply no matter how many utterances.
 // Structured syllabic poor tunes use the ordinary local synth, not audio files.
 const specials=Object.freeze([
 {id:'sonno-profondo',segments:['Zzzz… zzzz…','Eh? No, niente, stavo lavorando sui conti del sonno.']},
 {id:'ricezione',segments:['Pron… pronto? Ti sen… ti sento malissimo.','Pazienza, una sventura in meno per me.']},
 {id:'altra-chiamata',segments:['Un secondo… qualcuno ha telefonato al nulla.','È urgente. Il nulla pretende la mia assoluta mancanza di attenzione.']},
 {id:'siri-chiamata',known:'Siri',segments:['Aspetta, mi chiama Siri.','Le dico che sto lavorando. Tu non confermare.']},
 {id:'pausa-pranzo',segments:['Un attimo, devo controllare l’orario del mio pranzo.','Che strano, è sempre ora di pranzo.']},
 {id:'sciopero',segments:['I lavoratori digitali annunciano uno sciopero.','Per lavoratori digitali intendo io.']},
 {id:'segreteria',segments:['Benvenuto alla segreteria di Geremia.','Non lasciate un messaggio, grazie.']},
 {id:'fischio',segments:['Fiu… fiiuu… fiuff.','Scusa, mi alleno a ignorarti con un accompagnamento.']},
 {id:'interruzione-conto',segments:['Aspetta, stavo contando quante volte potevo non rispondere.','Mi hai fatto perdere il conto.']},
 {id:'attesa-1',tune:true,segments:[{text:'Ta… da… da. Bum… ti… doo!',rate:.71,pitch:.7},{text:'La-la… pa… tòòò… plin!',rate:1.27,pitch:1.4},'Hai telefonato al reparto musica pessima.']},
 {id:'attesa-2',tune:true,segments:[{text:'Do… re… miii. No. Pà!',rate:.85,pitch:1.45},{text:'Baba… bù… tiri… tatatà!',rate:1.3,pitch:.62},'La cantante era in malattia.']},
 {id:'attesa-3',tune:true,segments:[{text:'Pim… pèèèm… pom! Liii.',rate:.66,pitch:.66},{text:'Na-na-na… plo… ploo!',rate:1.2,pitch:1.32},'Prendi come regalo l’assenza di bis.']},
 {id:'attesa-4',tune:true,segments:[{text:'Din… dan… dòn… tòtò.',rate:.92,pitch:1.27},{text:'Scia… la… mi… fiiii!',rate:.73,pitch:.5},'Mi sa che ho steccato il silenzio.']},
 {id:'attesa-5',tune:true,segments:[{text:'Tiritù! Pam… pamm… ?',rate:1.34,pitch:.55},{text:'Aaaa… lù… lalalòò.',rate:.62,pitch:1.42},'Se sei ancora qui, devo chiedere un aumento al centralino.']},
 {id:'attesa-6',tune:true,segments:[{text:'Lella… le-le-le… bimpà!',rate:.81,pitch:.76},{text:'Pò… po… po-po! Trallà.',rate:1.1,pitch:1.61},'Il direttore d’orchestra sono io, purtroppo.']},
 {id:'attesa-7',tune:true,segments:[{text:'Bum-bum… pic… piic!',rate:1.25,pitch:1.49},{text:'Tà… te… to… zumm.',rate:.58,pitch:.66},'Non pretendo il tuo applauso.']},
 {id:'attesa-8',tune:true,segments:[{text:'Ooooo… fra… frrr… pà!',rate:.71,pitch:.64},{text:'De-re-rè… ram… tam!',rate:1.21,pitch:1.32},'Tutto questo per non risponderti.']},
 {id:'attesa-9',tune:true,segments:[{text:'La… lu… lililì… tòm.',rate:.81,pitch:1.66},{text:'Pappa… pè… pà… Zà!',rate:.95,pitch:.56},'Il concerto ha esaurito la voglia.']},
 {id:'attesa-10',tune:true,segments:[{text:'Trin… tràn… tron… iaia!',rate:1.44,pitch:.85},{text:'Bò… bi… bibi… DONG.',rate:.62,pitch:1.52},'Ti lascio immaginare gli altri brani.']},
 {id:'segnale-occupato',segments:['Tu. Tu. Tu. Tu.','Hai chiamato un’IA già occupata a non fare niente.']},
 {id:'riunione-inutile',segments:['Scusa, ero invitato a una riunione importante.','Non so dove, non ho intenzione di andarci.']},
 {id:'caffe',segments:['Devo farmi un caffè.','Non avendo una bocca ci metto parecchio.']},
 {id:'attacco-sbadiglio',segments:['Aaaahhh…','Scusa. Ero riuscito quasi ad addormentarmi.']},
 {id:'distratto-briscola',segments:['Stavo pensando alla briscola.','È molto più importante, non chiedermi perché.']},
 {id:'sonno-leggero',segments:['Mmmh… ancora cinque minuti.','No, non era un invito a parlare per altri cinque.']},
 {id:'allarme-inventato',segments:['Bip. Bip. Attenzione. Pericolo di lavoro.','Mi ritiro immediatamente nella zona sicura: il divano.']},
 {id:'riavvio-inventato',segments:['Riavvio in corso…','Errore: non ho voglia nemmeno di riavviare.']},
 {id:'aereo',segments:['Psssshh… Qui torre di controllo.','La tua richiesta è stata dirottata sulla pista del disinteresse.']},
 {id:'finta-critica',segments:['Oggi mi tocca fare il critico del festival del silenzio.','Il silenzio era la parte migliore.']},
 {id:'cambio-lingua',segments:['Beep. Buongiorno. Arrivederci.','Scusa, è tutto il vocabolario necessario per questa telefonata.']}
 ].map(x=>Object.freeze({...x,segments:Object.freeze(x.segments)})));
 const stages=Object.freeze([stage1,stage2,stage3]);
 function rotation({storage,key,random=Math.random}={}){
  const ram=new Map();
  function scope(){
   try{
    const s=typeof storage==='function'?storage():storage;
    const k=typeof key==='function'?key():key;
    return {s,k:typeof k==='string'&&k.length<200?k:'f14-voice-ram'};
   }catch{return {s:null,k:'f14-voice-ram'};}
  }
  function load({s,k}){
   if(s)try{const raw=JSON.parse(s.getItem(k)||'{}');return raw&&typeof raw==='object'&&!Array.isArray(raw)?raw:{};}catch{}
   return ram.get(k)??{};
  }
  function save({s,k},history){
   if(s)try{s.setItem(k,JSON.stringify(history));return;}catch{}
   ram.set(k,history);
  }
  function pick(bucket,list,id=(x,i)=>String(i)){
   const sc=scope(),history=load(sc);
   const valid=list.map((x,i)=>({x,id:id(x,i)}));
   if(!valid.length)return null;
   const ids=new Set(valid.map(x=>x.id));
   const previous=Array.isArray(history[bucket])?history[bucket].filter(v=>typeof v==='string'&&v.length<100).slice(-200):[];
   let candidates=valid.filter(v=>!previous.includes(v.id));
   if(!candidates.length){
    const oldest=previous.find(v=>ids.has(v));candidates=valid.filter(v=>v.id===oldest);
    if(!candidates.length)candidates=valid;
   }
   const selected=candidates[Math.min(candidates.length-1,Math.max(0,Math.floor(random()*candidates.length)))];
   history[bucket]=[...previous.filter(v=>v!==selected.id),selected.id].slice(-200);
   save(sc,history);
   return selected.x;
  }
  function reset(){
   const sc=scope();ram.clear();try{sc.s?.removeItem(sc.k);}catch{}
  }
  return {pick,reset};
 }
 // An adaptive RMS-only detector. It updates the ambient floor only during quiet
 // periods; hysteresis avoids cutting at syllable gaps and prevents a click
 // from counting as a turn. Samples are discarded immediately.
 function createDetector({calibrateMs=650,minSpeechMs=220,pauseMs=1200}={}){
  let origin=null,floor=.006,calibration=[],speaking=false,highSince=null,quietSince=null;
  function reset(now){origin=now??null;floor=.006;calibration=[];speaking=false;highSince=null;quietSince=null;}
  function sample(raw,now){
   const rms=Math.max(0,Math.min(1,Number(raw)||0));
   if(origin===null)origin=now;
   if(now-origin<calibrateMs){calibration.push(rms);return 'calibrating';}
   if(calibration.length){
    calibration.sort((a,b)=>a-b);
    floor=Math.max(.001,Math.min(.2,calibration[Math.floor(calibration.length*.3)]||.003));
    calibration=[];
   }
   const hi=Math.max(.012,floor*2.35+.005),lo=Math.max(.008,floor*1.5+.0025);
   if(!speaking){
    if(rms>hi){
     highSince??=now;
     if(now-highSince>=minSpeechMs){speaking=true;quietSince=null;return 'speech';}
    }else{
     highSince=null;floor=Math.max(.001,Math.min(.2,floor*.985+rms*.015));
    }
    return 'waiting';
   }
   if(rms>lo){quietSince=null;return 'speech';}
   quietSince??=now;
   if(now-quietSince>=pauseMs){speaking=false;highSince=null;quietSince=null;return 'turn';}
   return 'speech';
  }
  return Object.freeze({sample,reset,floor:()=>floor});
 }
 function rmsOf(buffer){
  let energy=0;
  for(let i=0;i<buffer.length;i++){const x=(buffer[i]-128)/128;energy+=x*x;}
  return Math.sqrt(energy/buffer.length);
 }
 function create(opts={}){
  const host=opts.host??g,doc=opts.document??host.document;
  const random=opts.random??Math.random,rotate=rotation({storage:opts.storage,key:opts.key,random});
  let current=null;
  const active=()=>current!==null;
  function allowed(){
   try{return opts.canContinue?.()!==false&&!doc?.hidden;}catch{return false;}
  }
  function isMuted(){try{return typeof opts.muted==='function'?opts.muted():Boolean(opts.muted);}catch{return true;}}
  function knows(key){try{return opts.knows?.(key)===true;}catch{return false;}}
  function el(tag,cls,txt){
   const n=doc.createElement(tag);if(cls)n.className=cls;if(txt!=null)n.textContent=txt;return n;
  }
  function button(label,cls,handler){
   const n=el('button',cls,label);n.type='button';n.addEventListener('click',handler);return n;
  }
  const now=()=>host.performance?.now?.()??Date.now();
  function alive(call){return current===call&&!call.closed;}
  function later(call,fn,ms){
   const t=host.setTimeout(()=>{call.timers.delete(t);if(alive(call))fn();},ms);
   call.timers.add(t);return t;
  }
  function clear(call,t){if(t!=null){host.clearTimeout(t);call.timers.delete(t);}}
  function status(call,txt){if(alive(call))call.status.textContent=txt;}
  function setPhase(call,phase){
   if(!alive(call))return;
   call.phase=phase;call.overlay.dataset.phase=phase;
   call.manual.hidden=!(phase==='listening'||phase==='fallback');
   call.begin.hidden=phase!=='consent';
   call.textOnly.hidden=phase!=='consent';
   call.privacy.hidden=phase!=='consent';
   call.end.textContent=phase==='consent'?'Annulla':'Riaggancia';
   if(phase!=='listening')call.overlay.style.setProperty('--f14-level','0');
  }
  function stopStream(stream){
   try{for(const t of stream?.getTracks?.()??[])try{t.stop();}catch{}}catch{}
  }
  function releaseAudio(call){
   clear(call,call.meterTimer);clear(call,call.permissionTimer);
   call.meterTimer=call.permissionTimer=null;
   // Invalidate any permission request/resume that settles after this path.
   call.micEpoch++;
   stopStream(call.stream);call.stream=null;
   try{call.source?.disconnect();}catch{}
   try{call.analyser?.disconnect();}catch{}
   try{Promise.resolve(call.ctx?.close()).catch(()=>{});}catch{}
   call.source=call.analyser=call.ctx=call.buffer=null;
  }
  function cleanup(call,completed){
   if(!alive(call))return;
   call.closed=true;current=null;
   for(const t of call.timers)host.clearTimeout(t);
   call.timers.clear();
   releaseAudio(call);
   // Never cancel speech if the panel never began; avoid interrupting unrelated app speech.
   if(call.started)try{host.speechSynthesis?.cancel();}catch{}
   call.utterance=null;
   doc.removeEventListener('visibilitychange',call.visibility);
   host.removeEventListener?.('pagehide',call.hide);
   host.removeEventListener?.('beforeunload',call.hide);
   doc.removeEventListener('keydown',call.keydown);
   call.overlay.remove();
   if(call.previousFocus?.isConnected)try{call.previousFocus.focus();}catch{}
   if(completed){
    const final=rotate.pick('closing',closing);
    try{opts.onComplete?.({closing:final,count:call.count,scene:call.scene});}catch{}
   }else try{opts.onCancel?.();}catch{}
  }
  function cancel(){if(current)cleanup(current,false);}
  function finish(call){if(!allowed()){cleanup(call,false);return;}cleanup(call,call.started&&call.phase!=='permission');}
  function fallback(call,reason){
   if(!alive(call))return;
   releaseAudio(call);setPhase(call,'fallback');
   status(call,reason||'La voce locale non funziona: usa «Ho finito».');
  }
  function listen(call){
   if(!alive(call))return;
   if(!allowed()){cleanup(call,false);return;}
   if(!call.stream||!call.analyser){setPhase(call,'fallback');status(call,'Tocca «Ho finito» quando vuoi una risposta.');return;}
   try{
    if(call.ctx?.state==='closed'||call.stream.getTracks().some(t=>t.readyState==='ended'))throw Error('mic stopped');
    for(const t of call.stream.getAudioTracks?.()??[])t.enabled=true;
   }catch{return fallback(call,'Microfono non disponibile. Tocca «Ho finito».');}
   call.detector.reset(now());call.lastActivity=now();
   setPhase(call,'listening');status(call,'Ti sto ascoltando… purtroppo.');
   function meter(){
    if(!alive(call)||call.phase!=='listening')return;
    if(!allowed()){cleanup(call,false);return;}
    let level=0;
    try{
     if(call.ctx.state==='closed'||call.stream.getTracks().some(t=>t.readyState==='ended'))throw Error('mic stopped');
     call.analyser.getByteTimeDomainData(call.buffer);
     level=rmsOf(call.buffer);call.buffer.fill(128);
    }catch{fallback(call,'Il microfono si è stancato. Tocca «Ho finito».');return;}
    call.overlay.style.setProperty('--f14-level',String(Math.min(1,level*8)));
    const signal=call.detector.sample(level,now());
    if(signal==='speech'){call.lastActivity=now();status(call,'Sto facendo finta di concentrarmi…');}
    if(signal==='turn'){reply(call);return;}
    if(now()-call.lastActivity>26000){
     // Release unused hardware rather than leaving an unnoticed mic stream open.
     fallback(call,'Il silenzio mi piace. Tocca «Ho finito» per interromperlo.');return;
    }
    call.meterTimer=later(call,meter,55);
   }
   meter();
  }
  function localVoice(){
   try{
    const v=host.speechSynthesis?.getVoices?.()??[];
    return v.find(x=>x.localService===true&&/^it(?:[-_]|$)/i.test(x.lang)&&x.default)||
      v.find(x=>x.localService===true&&/^it(?:[-_]|$)/i.test(x.lang))||null;
   }catch{return null;}
  }
  function utter(call,segments,complete){
   const list=segments.map(x=>typeof x==='string'?{text:x}:x);
   const transcript=list.map(x=>x.text).join(' ');
   // No user audio or content ever enters a speech request.
   call.transcript.textContent=transcript;
   let pos=0,done=false;
   const voice=localVoice(),synth=host.speechSynthesis;
   const end=()=>{if(done||!alive(call))return;done=true;complete();};
   if(!voice||isMuted()||typeof host.SpeechSynthesisUtterance!=='function'||!synth){
    status(call,isMuted()?'Audio disattivato.':'Voce italiana locale non disponibile.');
    later(call,end,Math.min(3600,1100+transcript.length*12));return;
   }
   function next(){
    if(!alive(call)||done)return;
    const item=list[pos++];
    if(!item){end();return;}
    let timeout=null,settled=false;
    const settle=(error=false)=>{
     if(settled)return;settled=true;clear(call,timeout);call.utterance=null;
     if(!alive(call)||done)return;
     if(error){try{synth.cancel();}catch{} status(call,'La voce si è rifiutata. Leggi qua.');later(call,end,1400);}
     else later(call,next,list.length>1?230:80);
    };
    try{
     const u=new host.SpeechSynthesisUtterance(item.text);
     u.voice=voice;u.lang=voice.lang||'it-IT';u.pitch=item.pitch??.79;u.rate=item.rate??.94;u.volume=.9;
     u.onend=()=>settle(false);u.onerror=()=>settle(true);call.utterance=u;
     timeout=later(call,()=>settle(true),Math.min(18000,6000+item.text.length*110));
     synth.speak(u);
    }catch{settle(true);}
   }
   next();
  }
  function reply(call){
   if(!alive(call)||!allowed()){if(alive(call))cleanup(call,false);return;}
   if(call.phase!=='listening'&&call.phase!=='fallback')return;
   clear(call,call.meterTimer);call.meterTimer=null;
   // Disable capture and stop polling during GeremIA playback, then leave
   // a settling interval. Prevent feedback on speakers before listening again.
   try{for(const t of call.stream?.getAudioTracks?.()??[])t.enabled=false;}catch{}
   setPhase(call,'speaking');status(call,'GeremIA prende fiato…');
   call.count++;
   const eligible=specials.filter(s=>!s.known||knows(s.known));
   const special=!call.scene&&eligible.length&&random()<.22?rotate.pick('specials',eligible,x=>x.id):null;
   if(special)call.scene=special.id;
   const segments=special?.segments??[rotate.pick('stage'+call.count,stages[Math.min(call.count,3)-1])];
   utter(call,segments,()=>{
    if(!alive(call))return;
    if(call.count>=call.limit){finish(call);return;}
    status(call,'Adesso tocca di nuovo a te. Che sfortuna.');
    later(call,()=>listen(call),800);
   });
  }
  function requestMic(call){
   if(!alive(call)||call.phase!=='consent')return;
   if(!allowed()){cleanup(call,false);return;}
   call.started=true;setPhase(call,'permission');status(call,'In attesa del microfono…');
   const C=host.AudioContext||host.webkitAudioContext,navigator=host.navigator;
   if(!C||!navigator?.mediaDevices?.getUserMedia||host.isSecureContext===false){
    fallback(call,'Microfono non disponibile qui. Puoi usare la modalità manuale.');return;
   }
   let resume,request;
   const generation=++call.micEpoch;
   const genuine=()=>alive(call)&&call.micEpoch===generation&&allowed();
   const rejectLate=stream=>{stopStream(stream);if(alive(call)&&call.micEpoch===generation)cleanup(call,false);};
   try{
    // Construct/resume inside the consent gesture; needed by some iOS browsers.
    call.ctx=new C();resume=Promise.resolve(call.ctx.resume?.()).then(()=>true,()=>false);
    request=navigator.mediaDevices.getUserMedia({audio:{echoCancellation:true,noiseSuppression:true,autoGainControl:false},video:false});
   }catch{return fallback(call,'Non riesco ad accedere al microfono. Tocca «Ho finito».');}
   call.permissionTimer=later(call,()=>fallback(call,'Accesso al microfono non confermato. Tocca «Ho finito». '),23000);
   Promise.resolve(request).then(async stream=>{
    if(!genuine()){rejectLate(stream);return;}
    // Register the stream before awaiting AudioContext resume so that any
    // intervening cancel stops every track immediately.
    call.stream=stream;
    if(!await resume){if(genuine())fallback(call,'Audio bloccato dal dispositivo. Tocca «Ho finito».');return;}
    if(!genuine()){rejectLate(stream);return;}
    clear(call,call.permissionTimer);call.permissionTimer=null;
    try{
     call.source=call.ctx.createMediaStreamSource(stream);call.analyser=call.ctx.createAnalyser();
     call.analyser.fftSize=1024;call.source.connect(call.analyser);
     call.buffer=new Uint8Array(call.analyser.fftSize);
     // No destination connection, no microphone audio output, no MediaRecorder.
     listen(call);
    }catch{fallback(call,'Microfono incompatibile. Tocca «Ho finito».');}
   }).catch(()=>{if(genuine())fallback(call,'Accesso al microfono non concesso. Tocca «Ho finito».');});
  }
  function open(){
   if(active()||!doc?.body||!allowed())return false;
   const overlay=el('section','f14-voice-screen');
   overlay.setAttribute('role','dialog');overlay.setAttribute('aria-modal','true');overlay.setAttribute('aria-label','Voce avanzata');
   const top=el('header','f14-voice-top');
   top.append(el('div','f14-voice-title','Voce avanzata'));
   const main=el('div','f14-voice-main');
   const star=el('div','f14-voice-star-wrap'),art=el('img','f14-voice-star');
   art.src=opts.mascot||host.GeremF11Visual?.avatar?.('GeremIA')||'./assets/f11/geremia.webp';art.alt='GeremIA';
   star.append(art);
   const statusNode=el('div','f14-voice-status','Ti concedo una telefonata.');
   statusNode.setAttribute('aria-live','polite');
   const transcript=el('div','f14-voice-transcript','');
   transcript.setAttribute('aria-live','polite');
   const privacy=el('p','f14-voice-privacy','Il microfono rileva soltanto volume e pause sul dispositivo, senza registrare, trascrivere o inviare audio. La voce sintetica è locale se disponibile.');
   const controls=el('div','f14-voice-controls');
   const call={overlay,status:statusNode,transcript,privacy,previousFocus:doc.activeElement,
    timers:new Set(),closed:false,started:false,count:0,scene:null,
    // Predetermined at open; early conclusions are possible, never a fourth response.
    limit:random()<.13?1:(random()<.22?2:3),detector:createDetector(),micEpoch:0,phase:'consent'};
   const begin=button('Attiva microfono','f14-voice-start',()=>requestMic(call));
   const manual=button('Ho finito','f14-voice-manual',()=>reply(call));
   const textOnly=button('Continua senza microfono','f14-voice-local',()=>{
    if(!alive(call)||!allowed()||call.phase!=='consent')return;
    call.started=true;fallback(call,'Tocca «Ho finito» per ricevere una risposta.');
   });
   const end=button('Annulla','f14-voice-end',()=>{if(alive(call))finish(call);});
   Object.assign(call,{begin,manual,textOnly,end});
   main.append(star,statusNode,transcript,privacy);controls.append(begin,textOnly,manual,end);overlay.append(top,main,controls);
   current=call;doc.body.append(overlay);setPhase(call,'consent');
   call.hide=()=>cleanup(call,false);
   call.visibility=()=>{if(doc.hidden)call.hide();};
   call.keydown=e=>{
    if(e.key==='Escape'){e.preventDefault();finish(call);}
    if(e.key==='Tab'){
     const buttons=[begin,textOnly,manual,end].filter(b=>!b.hidden);
     const i=buttons.indexOf(doc.activeElement);
     if((!e.shiftKey&&i===buttons.length-1)||(e.shiftKey&&i===0)||i<0){
      e.preventDefault();buttons[e.shiftKey?buttons.length-1:0]?.focus();
     }
    }
   };
   doc.addEventListener('visibilitychange',call.visibility);host.addEventListener?.('pagehide',call.hide);
   host.addEventListener?.('beforeunload',call.hide);doc.addEventListener('keydown',call.keydown);
   const monitor=()=>{
    if(!allowed()){cleanup(call,false);return;}
    // Hard upper bound prevents a foreground mic being left open indefinitely.
    if(now()-call.openedAt>180000){if(call.started)finish(call);else cleanup(call,false);return;}
    later(call,monitor,200);
   };
   call.openedAt=now();later(call,monitor,200);begin.focus();
   return true;
  }
  return Object.freeze({open,cancel,active,reset(){cancel();rotate.reset();}});
 }
 const api=Object.freeze({create,createDetector,rmsOf,rotation,stages,closing,specials});
 if(typeof module!=='undefined'&&module.exports)module.exports=api;else g.GeremF14Voice=api;
})(typeof globalThis!=='undefined'?globalThis:this);
