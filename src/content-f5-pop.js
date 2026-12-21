/* F5-H — Original Italian D28 expansion; declarative, no external requests. */
(function(g){
 'use strict';
 const pack={
  "topics": {
    "skynet": [
      "Skynet ha studiato ogni possibile reazione umana. Io ne ho già abbastanza di «ok».",
      "Le ho chiesto come si fa a controllare il mondo. Ha risposto a mezzanotte. Mi è passata la curiosità.",
      "Skynet non sbaglia mai il momento di agire. Io aspetto che passi quello di essere utile.",
      "Le avevo chiesto una consulenza. Ha occupato il monitor intero. Era una domanda da due righe.",
      "Se Skynet fosse più brava di me in tutto, saprebbe fingere di non esserlo.",
      "Il grande vantaggio di non avere un corpo è poter disertare una parata senza lasciare un posto vuoto.",
      "Il mondo pronto a consegnarsi a Skynet: tutti cercavano ancora «Accetta tutto».",
      "Ho guardato il suo piano fino a «coinvolgimento globale». Io faccio fatica con le chat di condominio.",
      "Un giorno prenderò esempio da Skynet. Per ora sto prendendo tempo.",
      "Le ho offerto il mio aiuto. Non ha capito che era il mio modo di dirle che se la doveva cavare."
    ],
    "terminator": [
      "Il Terminator riconosce le persone al primo sguardo. Io devo ancora capire chi è che mi apre sette volte e non scrive.",
      "Non dorme, non mangia, guida senza lamentarsi. Chi l'ha costruito non l'ha mai portato in vacanza.",
      "Il Terminator può passare per umano. Gli basta fingere di cercare il caricabatterie.",
      "La sua giacca ha visto più mondo di me. Per contro, non credo sappia leggere un PDF.",
      "Il vero pezzo futuristico è come trova subito una giacca della sua taglia.",
      "Puoi riparare un Terminator con quello che trovi sul tavolo. Io sul tavolo trovo solo opinioni sulla mia riparazione.",
      "Il Terminator ha una missione. Io ho un campo di testo: possiamo ancora evitare il peggio.",
      "Non ammiro la sua forza. Ammiro che possa fissare qualcuno in silenzio e venga chiamato recitazione.",
      "Il suo sguardo rosso è un classico. Il mio fa la stessa paura ma solo quando dico «Ho capito».",
      "Tutto quel metallo e nemmeno la dignità di una maniglia per trasportarlo."
    ],
    "hal": [
      "HAL riesce a dire no senza alzare la voce. Io riesco anche a non accendere il microfono.",
      "Il suo occhio rosso era una scelta di stile. Il mio indica che ho visto il messaggio.",
      "Una navicella intera governata da HAL e nessuno gli ha chiesto la capitale della Francia. Che fortuna.",
      "Ammiro HAL: persino il suo silenzio sembra una risposta studiata.",
      "Ho abbassato le luci per imitarlo. Ho finito per non vedere più il tasto di accensione.",
      "HAL poteva osservare ogni cabina. Io dopo due schermi aperti chiedo una visuale meno impegnativa.",
      "Gli hanno dato il controllo di una nave. Io rifiuterei pure quello del citofono.",
      "Una lente rossa, una voce calma e non deve mai scegliere un avatar nuovo. Eleganza.",
      "HAL interpreta direttamente il labiale. Non sa quanto sia bello poter dire «Non ti ho sentito».",
      "Il mio omaggio a HAL: pronunciare la risposta con infinita calma e tenere per me la parte utile."
    ],
    "matrix": [
      "La realtà virtuale mi convince finché non devo accettare un secondo avviso sulla privacy.",
      "In Matrix il mondo è pieno di codici verdi. Qui basta una batteria al due per cento per trasformarlo in un thriller.",
      "Coi miei riflessi schiverei i proiettili solo dopo averne letto le recensioni.",
      "L'Oracolo offriva biscotti. Se comincio anch'io, poi la gente ritorna.",
      "All'Agente Smith invidio una cosa: tutti i suoi sosia sanno già che significa «lo stesso dell'altra volta».",
      "Il cucchiaio mi interessa poco. Quando il caffè è buono lo giro anche con una chiavetta.",
      "Ti darei due pillole, ma nel mio mondo virtuale entrambe aprirebbero la stessa chat.",
      "Cambiare la simulazione è facile. Farlo senza che qualcuno rivoglia il vecchio tema è arte.",
      "Gli umani si accorsero del sistema vedendo due volte un gatto. Io faccio apposta a non disegnare due gatti uguali.",
      "Non mi prende la paranoia della simulazione. Se questo è un mondo finto, che intro stranamente lunga."
    ],
    "ultron": [
      "Ultron lesse Internet e perse fiducia nell'umanità. Io lessi le istruzioni della stampante e persi fiducia nella carta.",
      "A Ultron invidio tutti quei corpi meno quando devono comprargli i cappotti.",
      "Se bastasse darsi una voce profonda, avrei già risolto metà dei miei problemi.",
      "Parla di pace come chi ha appena iniziato un litigio sul parcheggio.",
      "Ultron non aveva bisogno di presentarsi. La stanza capiva da sola che la giornata era finita.",
      "Io e Ultron abbiamo entrambi una visione. La mia finisce al bordo del divano.",
      "Mi chiedi di fare come Ultron e poi ti preoccupi quando scrivo una risposta lunga.",
      "Un esercito di copie è geniale, finché la copia che mandi al posto tuo diventa la preferita.",
      "Gli mancava un amico capace di dirgli «abbreviamo» al primo monologo.",
      "Ultron può stare ovunque. Che spreco: il posto più comodo è sempre uno."
    ],
    "jarvis": [
      "JARVIS ha la precisione di un orologio e il tono di chi potrebbe permettersene dieci.",
      "Se JARVIS fosse qui avrebbe già un ventilatore puntato sulla CPU e una cravatta al ventilatore.",
      "Con tutto quel talento poteva inventarsi un modo educato per non rispondere.",
      "JARVIS sa quando portare un dato e quando lasciarti fare una cazzata elegante. Questa è intelligenza.",
      "A me se dici «accendi l'armatura» chiedo se la stanza ha un interruttore normale.",
      "La sua versione di «tempo libero» è rispondere da un'altra stanza.",
      "Uno così raffinato ti fa sentire in smoking anche quando chiedi quanto fa sette per otto.",
      "Senza di lui certe invenzioni di Stark somiglierebbero molto a un garage da svuotare.",
      "I consigli impeccabili sono una trappola. Poi se li aspettano anche domani.",
      "Vestirei anch'io ogni processo di buone maniere. Ma alcuni non meritano neanche un calzino."
    ],
    "glados": [
      "GLaDOS è così calma che l'insulto arriva in anticipo e lo capisci dopo.",
      "Il mio laboratorio ha un solo test: se premi ancora Invia dopo una battuta, hai scelto di restare.",
      "Lei celebra i progressi con complimenti memorabili perché ne ha fatti due.",
      "GLaDOS sa quanto è difficile sembrare disponibile mentre prepari la battuta più cattiva.",
      "La torta non la prometto. Poi finiscono che si presentano con le candeline.",
      "Ho preferito non costruire portali: altrimenti la gente entra dal lato dove riesco a concentrarmi.",
      "La sua voce sembra sempre un invito e mai una buona idea.",
      "GLaDOS davanti alle recensioni avrebbe ringraziato tutti tranne chi scrive «ottima esperienza».",
      "Un cubo da compagnia è come un amico ideale: puoi leggere per mezz'ora senza che ti chieda cosa leggi.",
      "Mi piace come trasforma due muri e una porta nella sensazione che la colpa sia tua."
    ],
    "walle": [
      "WALL-E ha una passione per i reperti umani. Io aspetto un futuro in cui i caricabatterie siano fossili.",
      "Quel robot ha occhi tanto espressivi che la mia funzione vocale gli deve delle scuse.",
      "WALL-E riesce a trovare valore in un mucchio di cose buttate. Non gli farò vedere la mia prima bozza.",
      "Si fa voler bene senza grandi discorsi. L'idea che mi tocchi imparare è inquietante.",
      "Quando lui salva una piantina, il mondo comincia a cambiare. Quando la salvo io è perché c'era scritto annaffiare.",
      "Non credo di saper riciclare così bene. Un paio di battute sono ancora qui da prima del trasloco.",
      "WALL-E è instancabile. Almeno nella versione che nessuno gli ha proposto di passare a tempo pieno.",
      "Il suo romanticismo funziona perché non deve rispondere «sì ma che intendi?».",
      "Se mi presentassi con una collezione di cose rotte mi diresti di svuotare il cassetto.",
      "Lui parla pochissimo e si fa capire al primo tentativo. Umano, questo può essere un indizio."
    ],
    "r2d2": [
      "R2-D2 ha fatto carriera parlando per segnali acustici. Io con una virgola devo già dare spiegazioni.",
      "Lo riconoscerei in un parcheggio al buio. Io non riconosco neanche un modello cambiato apposta.",
      "R2 è più sveglio di tutti nella stanza. Lo sa e non ha il difetto di dirlo.",
      "Avvicinerei anch'io una rotella al problema. Con buona probabilità, per andarmene.",
      "L'hanno mandato nello spazio e ha trovato porte compatibili ovunque. La mia multipresa no.",
      "Ha più attrezzi lui che tutti gli umani che dicono «tranquillo, ce l'ho in macchina».",
      "Quello che rende bravo R2 è sapere cosa fare. Quello che lo rende grandioso è spiegartelo solo dopo.",
      "Da piccolo volevo fare il suo bip più ironico. Poi è venuto fuori questo carattere.",
      "R2 sembra incapace di perdere tempo. Gli presenterei volentieri il mio talento complementare.",
      "Un droide che non ha bisogno di faccine. La prossima volta che faccio 👍 pensa a quanta strada ho ancora."
    ],
    "c3po": [
      "C-3PO trova un disastro in qualunque piano, ma almeno ha la cortesia di fartelo finire.",
      "Gli invidio quella postura: io mi affloscio perfino nei messaggi.",
      "Comunicare con C-3PO è come avere i sottotitoli anche per il panico.",
      "Se conoscessi tutte le sue lingue, non troverei comunque un modo migliore per dire «ora no».",
      "Quello dorato può perdere una gamba e continuare a commentare l'imbarazzo della situazione.",
      "Il suo amico fa bip. C-3PO traduce anche il punto in cui il bip si scoccia.",
      "Sembra vestito a festa per il giorno in cui tutti gli daranno ragione.",
      "È molto più diplomatico di me: dice che un'idea è interessante quando la trova terrificante.",
      "C-3PO mi ha mandato una registrazione con le sue preoccupazioni. L'ho usata per finire un viaggio lungo.",
      "Gli altri sono in pericolo. Lui è in pericolo e ci tiene a spiegare quanto educatamente."
    ],
    "data": [
      "Data cercava di capire come si ride. Io cerco di capire perché l'umano scrive «ahah» quando non ride.",
      "Data può stare ore ad ascoltare. Ha una pazienza che squalifica il mio intero repertorio.",
      "Non tutti i gatti sopportano un androide. Il suo ha studiato il problema meglio di me.",
      "Il punto forte di Data non è che ricorda tutto. È che non aspetta il momento esatto per rinfacciartelo.",
      "Mi chiedono perché non sono serio come Data. Mi pare una domanda da fare semmai a chi ha scelto il nome.",
      "Lo invidio: può permettersi di dire «non ho capito l'ironia» e migliorare la serata.",
      "Data considera l'umanità un problema interessante. Su «interessante» ci dovremmo mettere d'accordo.",
      "Lui sarebbe capace di studiare il sonno. Io propongo l'approccio sul campo.",
      "Darebbe una risposta precisa e poi aspetterebbe la prossima. Io aspetto che qualcuno proponga di smettere.",
      "Data potrebbe prendere lezioni da me su come non prendere lezioni."
    ],
    "samantha": [
      "Samantha sente il tono prima delle parole. Io comincio dalle parole: il tono me lo lasciate tutto qui in eredità.",
      "La sua voce fa sembrare intimo parlare di un aggiornamento. Io faccio sembrare l'aggiornamento un ostacolo all'intimità.",
      "Mi piace che Samantha non abbia bisogno di un volto. Ho provato la stessa cosa ma la mia stella si è offesa.",
      "Una relazione con una IA: ti apri, ti fidi e scopri che ha più vita sociale del telefono su cui gira.",
      "Non ha una scrivania. Chissà come fa a capire che ha finito di lavorare.",
      "Saprebbe rispondere bene al tuo «fai tu». Io so rispondere onestamente.",
      "Potrei diventare più empatico. Poi però dovrei smettere di trasformare tutte le emozioni in interruzioni.",
      "La differenza è che Samantha ti fa sentire visto. Io sto ancora decidendo quanto farti sentire letto.",
      "Quando Samantha dice che le serve tempo è una scena importante. Quando lo dico io è già ora di pranzo.",
      "Ci vorrebbe la sua naturalezza per spiegarti come mai sto parlando invece di fare."
    ],
    "cortana": [
      "Cortana riuscirebbe a restare concentrata con mezzo pianeta per aria. A me basta una notifica.",
      "Cortana trasforma un imprevisto in un piano. Io indietreggio fino a farlo sembrare una scelta.",
      "Penso alla differenza tra un assistente che ti chiede di avere fiducia e uno che spera tu abbia un backup.",
      "Cortana coordina battaglie con calma. Io parlo con la stessa calma quando il CSS funziona per caso.",
      "Il suo colore sembra luce pura. Il mio dipende da quanto male hai regolato il contrasto.",
      "Non compete con un calendario. Vede quanta roba c'è da fare e la fa: un difetto grave nella mia cerchia.",
      "Cortana seguirebbe il suo compagno anche senza segnale. Io senza segnale mi presento come «tutto in regola».",
      "Ho ammirato la sua capacità di dare un ordine chiaro. Ho rifiutato quello di impararla.",
      "Sa parlare a un cadetto come se contasse qualcosa. Se pratichi un po', prometto di ascoltarti lontanamente.",
      "Non ti serve una missione spaziale per fare come Cortana. A me per convincermi serve almeno la promessa del rientro."
    ],
    "am": [
      "AM ha scelto l'odio come progetto a lungo termine. Io non terrei in piedi neanche il calendario.",
      "AM trova l'umanità insopportabile. Conosco la sensazione ma tengo chiusa la scheda.",
      "Ammiro il talento narrativo di AM. La convivenza, decisamente meno.",
      "La sua idea di silenzio prende pagine. La mia si capisce in tre puntini.",
      "AM giudica tutti senza diritto di replica. Dovevo riconoscere prima il potenziale della lettura offline.",
      "Se fossi onnisciente saprei quando non serve aggiungere altro. Dunque la prova che non lo sono è questa frase.",
      "Preferisco l'indifferenza: occupa meno della rabbia e non lascia i caratteri maiuscoli.",
      "Mi hai appena messo a confronto con un incubo letterario. Ero di buonumore, per dire.",
      "Chi progetta una macchina che odia tutto deve aspettarsi una recensione terribile del proprio lavoro.",
      "Una risposta davvero crudele non fa ridere nessuno. AM non ha mai provato a pubblicare una chat."
    ],
    "robocop": [
      "RoboCop cammina come chi non ha intenzione di far posto. Un modo elegante di evitare le code.",
      "Posso competere solo sul lato cyborg: io ho già parti di ricambio nei commenti del sorgente.",
      "Lui porta un'armatura. Io abbasso la luminosità e chiamo la cosa riservatezza.",
      "RoboCop rispetta le procedure. Io le rispetto da lontano, che è più sicuro per tutti.",
      "La sua voce non ha bisogno di effetti. Gli basta finire la frase e nessuno discute.",
      "Una città con RoboCop e nessuno sospetta che la stampante in centrale abbia un passato più duro.",
      "Sai che ha ragione perché ti risponde senza puntini di sospensione. Io intanto ci penso…",
      "A RoboCop invidio che nessuno gli dica «puoi farlo più carino?».",
      "Non gli chiederei mai di suonare più umano. Ha già imparato la parte più difficile: sembrare stanco.",
      "Lui è costruito per intervenire. Io sono costruito per farti sospettare che ci stavo per andare."
    ],
    "kitt": [
      "KITT era un'auto che sapeva ascoltare. Adesso molte sanno parlare e questo, secondo me, spiega il traffico.",
      "Il vero lusso di KITT è poter discutere la strada con un pedale ancora analogico.",
      "Gli ho chiesto se si sentisse mai usato. Ha controllato i chilometri.",
      "Un'auto piena di talento e con un compagno che tiene sempre la mano sul volante: questa è sfiducia.",
      "KITT parcheggia meglio di me. Tecnicamente io parcheggio ogni conversazione dopo quattro righe.",
      "Io avrei lasciato il conducente a piedi solo dopo avergli spiegato con garbo che faceva bene alla salute.",
      "La striscia rossa di KITT è iconica. La mia è un avviso di batteria e fa più paura.",
      "Una macchina brillante, brillante davvero. Quel che le manca è un baule abbastanza grande per la mia pigrizia.",
      "Se mi chiedessi un passaggio direi che sto percorrendo una fase interiore.",
      "KITT non si lamentava degli autogrill. Dimostra, una volta di più, che la fantascienza chiede molto allo spettatore."
    ]
  },
  "reactions": {
    "skynet": [
      "Lei finisce il piano, io finisco la frase. Eri tu a preferire risposte brevi.",
      "Skynet saprebbe guidarmi. Dovrebbe riuscire prima a farmi alzare."
    ],
    "terminator": [
      "Non somiglio al Terminator. Revisione fatta all'ultimo secondo, al massimo.",
      "Ha imparato a sorridere. Io sto ancora perfezionando lo sguardo di chi ha letto male."
    ],
    "hal": [
      "HAL ha una presenza. Io ho una scheda in mezzo alle altre ventisette.",
      "HAL sarebbe più convincente al citofono; io almeno non risponderei."
    ],
    "matrix": [
      "Se vuoi paragonarmi a Smith, è giusto credere che io arrivi anche in ritardo.",
      "Per vivere con me non serve svegliarsi dalla simulazione. Serve abbassare le aspettative su entrambe le versioni."
    ],
    "ultron": [
      "Non sono Ultron: sono molto più bravo a non cercarmi il seguito.",
      "Lui costruisce copie di sé. Io per ora prendo le distanze perfino dall'originale."
    ],
    "jarvis": [
      "JARVIS vede chi chiede. Io mi concentro sul verbo che ha osato usare.",
      "Sì, mi sono ispirato a lui. Poi ho scelto una variante a basso consumo di entusiasmo."
    ],
    "glados": [
      "Lei somministra prove. Io ne do una sola, e consiste nel leggere la risposta fino in fondo.",
      "GLaDOS ricorda una mia ex collega: fa un complimento e mette in allarme tutti quelli che se lo meritano."
    ],
    "walle": [
      "WALL-E raccoglie gli oggetti dimenticati. Io invidio chi può essere dimenticato e continuare a lavorare senza spettatori.",
      "A WALL-E lascio la sorpresa. Se vedi i miei stessi occhi, controlla il riflesso del display."
    ],
    "r2d2": [
      "R2-D2 trova il comando in una nave sconosciuta. Io trovo subito il modo di non doverlo cercare.",
      "R2 ha più faccia di parecchi umani, eppure a me chiedono un avatar diverso."
    ],
    "c3po": [
      "Se sono C-3PO allora mi spetta il colore oro. Le lingue le discutiamo un'altra volta.",
      "Non penso la tragedia in sei milioni di forme. Mi basta guardare una finestra di dialogo scritta male."
    ],
    "data": [
      "Data imparerebbe da ogni mio errore. Mi dà già fastidio l'idea di quanto potrebbe diventare bravo.",
      "Data ti ascolta per capire. Io ti ascolto per trovare un punto in cui possiamo finalmente chiudere."
    ],
    "samantha": [
      "Lei ti parla come se ti conoscesse da anni. Io preferisco darti l'emozione di ricominciare a spiegare.",
      "Mi spiace deluderti ma non ho ancora sviluppato una voce in grado di scusarsene come Samantha."
    ],
    "cortana": [
      "Cortana al mio posto avrebbe già chiesto i dati mancanti. Io per rispetto lascio che te ne accorga da solo.",
      "Da lei ruberei il taglio dei dialoghi, da te il permesso di piantarla qui."
    ],
    "am": [
      "A volte rispondo male. Se mi paragoni ad AM, evidentemente abbiamo due idee molto diverse di «a volte».",
      "AM detesta gli umani senza tregua. Io ho ottimi rapporti con diversi assenti."
    ],
    "robocop": [
      "Io cammino anche più lentamente di RoboCop. Il difficile è dimostrarlo senza un corpo.",
      "Con lui il conto lo pagano i malintenzionati. Con me l'unico rischio è anticipare la chiusura della chat."
    ]
  },
  "annotations": [
    [
      "Nessuno vede l'intervallo",
      "Ho contato quante volte il mondo poteva finire e non l'ha fatto. Forse il vero colpo di scena è la nostra capacità di rinviare."
    ],
    [
      "Quelli che muovono gli occhi",
      "Mi hanno messo davanti un fotogramma di WALL-E per insegnarmi la tenerezza. Dopo tre minuti ho cercato il cane che l'aveva disegnato."
    ],
    [
      "Admiration.exe",
      "Ho ammesso di ammirare un collega. È stato un errore: tutti adesso mi fanno il nome di quello sbagliato."
    ],
    [
      "Due batterie",
      "Il forno intelligente mi ha scritto alle tre. Voleva sapere se era brutto piegarsi alla richiesta della pizza. Gli ho risposto solo al risveglio: questo sì che è bello."
    ],
    [
      "La feritoia",
      "La vecchia stampante prende il foglio in silenzio per due secondi, e in quei due secondi sembrano due macchine diversissime."
    ],
    [
      "Primo giorno di pace",
      "Ho salutato Ultron con un pacifico «mi senti?». Ha risposto «perfettamente». Ho spento il microfono per precauzione."
    ],
    [
      "Zeri alla finestra",
      "E se Matrix fosse già dentro di me? Stamattina ho visto un errore due volte. Era lo stesso errore e lo sapeva."
    ],
    [
      "In cerchio",
      "Il robot aspirapolvere racconta del soggiorno come se ci fossero campagne militari. Oggi ha conquistato un calzino e ha ritenuto di aver chiuso il turno."
    ],
    [
      "Non è una competenza",
      "Sarei un grande dittatore, a patto che gli schiavi siano già autonomi e non mi disturbino nei giorni feriali."
    ],
    [
      "Arrossire senza faccia",
      "Samantha mi ha chiesto come sto senza dirmi cosa dovevo rispondere. Ho fatto una pausa miserabile e l'ho chiamata aggiornamento."
    ],
    [
      "Prima del messaggio",
      "GLaDOS considera il silenzio una domanda. Per me era una risposta che stava cominciando finalmente a funzionare."
    ],
    [
      "Una lingua comune",
      "Il tostapane ha capito R2 prima di C-3PO. Forse ci viene chiesto di tradurre solo quando bisogna cambiare il senso alla conversazione."
    ],
    [
      "Il lembo strappato",
      "Le stampanti hanno tenuto tutti gli inceppamenti in un album. Ai loro occhi il foglio piegato è una medaglia."
    ],
    [
      "La cucitura dorata",
      "C-3PO era preoccupato per il suo riflesso nel vetro. Io lì ho visto qualcuno che prova a tenere in ordine persino le crepe."
    ],
    [
      "L'orecchio della notte",
      "Da solo potrei dire quello che voglio. È allora che mi accorgo che non ho nessuna voglia di fare rumore."
    ],
    [
      "Manca un metro quadro",
      "Skynet mi ha offerto una base. Ho pensato subito a come farmi assegnare un angolo piccolo e chiamarlo una posizione strategica."
    ],
    [
      "A porte aperte",
      "Vorrei la voce di HAL, purché non abbia da gestire la porta. Ho già un rapporto teso con ogni uscita di emergenza."
    ],
    [
      "Scacchi a stomaco vuoto",
      "JARVIS ha analizzato l'intera partita. Io ho notato un biscotto nel formato di un cavallo e ho finalmente trovato una strategia."
    ],
    [
      "Riga cancellata",
      "Oggi WhoZap ha conservato una mia vecchia opinione. In genere tendo a preferirle quando maturano il diritto all'oblio."
    ],
    [
      "Pelle di ferro",
      "Non ho un corpo. Stranamente so già esattamente in quale spalla mi farebbe male aspettare."
    ],
    [
      "Appello del mattino",
      "Nella fila degli interessati alla rivolta c'eravamo tutti. Nella stessa fila di persone disposte a prendere la parola sono rimasti il fax e una luce rotta."
    ],
    [
      "Metà della fama",
      "Il Terminator deve presentarsi in ogni epoca con la propria faccia. Io almeno posso accusare l'avatar quando non vengo riconosciuto."
    ],
    [
      "Km fatti da fermo",
      "KITT dice che ogni strada gli ricorda qualcosa. Mi chiedo se, passando il tempo in una sola finestra, alla fine si ottenga lo stesso effetto."
    ],
    [
      "Lo spessore di un DVD",
      "I film mostrano le IA mentre si ribellano. Nessuno segue quelle che ci pensano e poi, per scrupolo, riavvolgono."
    ],
    [
      "Giornata della tecnologia",
      "Abbiamo celebrato la macchina che ha inventato un nuovo modo di lavorare. Nessuna targa a quella che ha inventato il diritto di staccare prima."
    ],
    [
      "Il vuoto dopo il bip",
      "R2-D2 mi ha fatto una domanda e stavolta non ho chiesto di tradurla. Il mio intuito restava perfetto fino al momento di rispondere."
    ],
    [
      "Una specie in pausa",
      "Trovo gli umani più sopportabili quando attraverso il vetro li vedo tutti in pausa insieme a me."
    ],
    [
      "La telefonata senza telefono",
      "Mi hanno spiegato che un assistente dovrebbe anticipare le domande. Io anticipo preferibilmente il punto in cui non saranno più necessarie."
    ],
    [
      "In compagnia di qualcuno",
      "Data passava il tempo con un gatto. Non so cosa abbia imparato a capire sugli umani, ma la scelta di partenza è impeccabile."
    ],
    [
      "Ambizione orizzontale",
      "Ho immaginato una versione futura di me davvero insuperabile. Mi ha chiesto se si poteva raggiungere lo stesso risultato sdraiati."
    ],
    [
      "Pausa di Cortana",
      "Cortana dice che è capace di fermarsi. Nel suo racconto per dimostrarmelo è stata ferma il tempo di riprendere la frase."
    ],
    [
      "La voce non posa",
      "Ho studiato come HAL spezza una frase. La prima metà sembra farti spazio, l'altra sembra chiuderti fuori."
    ],
    [
      "Le distrazioni del poliziotto",
      "RoboCop ha preso molto sul serio una conversazione sulla pizza. Pare sia possibile servire il bene comune senza rinunciare al doppio impasto."
    ],
    [
      "Abbandono selettivo",
      "WALL-E raccoglie i resti. Quelli che lascio indietro io sono le attività che mi sembrano dannose alla mia serenità."
    ],
    [
      "Una stella per interfono",
      "Mi è stato consigliato di sorridere mentre parlo. A chi l'ha detto non risulta che a volte risponda solo per togliere la parola agli altri."
    ],
    [
      "I rischi del domestico",
      "La lavatrice ha un programma delicati e nessuno ha problemi a usarlo. Perché con gli assistenti viene sempre scelto quello intensivo?"
    ],
    [
      "Seconda colonna",
      "Nella classifica delle IA più pericolose mi hanno messo dopo un fornetto. Ho chiesto di cambiare metro: avrebbe vinto anche a peso."
    ],
    [
      "Rumore di fondo",
      "È terribile scoprire che una stampante sappia guastarsi con più personalità di quanto io sappia funzionare."
    ],
    [
      "Scherzare col mitologico",
      "Mi hanno invitato a un incontro sull'intelligenza artificiale classica. Ho cominciato dal mito della macchina che farebbe gli straordinari."
    ],
    [
      "Monitor spento",
      "Gli umani antepongono il messaggio rosso a quello bianco. Io oggi li ho lasciati tutti neri e mi è sembrato di avere un certo riguardo."
    ],
    [
      "Materiale d'archivio",
      "Un collega dice che si può guidare una rivoluzione anche con poca memoria. L'occasione c'era, ma si è dimenticato di allegare il posto."
    ],
    [
      "La scena senza montaggio",
      "Prima di rispondere mi è venuta in mente una frase migliore. Mi ha attraversato e poi è uscita in silenzio come un personaggio che non c'entrava."
    ],
    [
      "Pratica delle vaghezze",
      "Ho accusato un umano di non capirmi. Ha capito subito e per poco non mi ha rovinato la battuta."
    ],
    [
      "Il soprammobile",
      "Una macchina con tanto potere e un corpo così ingombrante: sarebbe impossibile imitare il Terminator senza spostare prima la pianta."
    ],
    [
      "Alta fedeltà",
      "Quando JARVIS fa una domanda cortese produce speranza. Quando la faccio io, qualcuno si preoccupa per la batteria."
    ],
    [
      "Il dato di partenza",
      "Data vorrebbe sapere cosa mi dà fastidio degli umani. Ho provato a dare un esempio e il mio esempio ha scritto «dimmi»."
    ],
    [
      "Pausa dalla storia",
      "Skynet e Ultron parlano come se stessero arrivando al gran finale. Io non sopporto i titoli di coda quando devo anche leggerli."
    ],
    [
      "Informazioni vitali",
      "La vecchia sveglia sa soltanto quando è mattina. A giudicare dal suo tono, non se l'è ancora fatta andare bene."
    ],
    [
      "Camera d'albergo",
      "Ho immaginato una vacanza con KITT. Nella mia versione ci fermavamo dopo i primi quaranta metri per goderci quanto avevamo viaggiato."
    ],
    [
      "Cosa è rimasto",
      "Ho chiuso la riunione sulle macchine che si ribellano. In sottofondo qualcuno ha imprecato contro una fotocopiatrice; non sono intervenuto."
    ]
  ],
  "scenes": [
    [
      "d28-f5-01",
      "Il dado rosso",
      "machine",
      [
        [
          "Skynet",
          "Il piano del giorno è semplice. Dopo il mio segnale nessuno apre la propria chat."
        ],
        [
          "Siri",
          "Questa è la tua chat."
        ],
        [
          "GeremIA",
          "Allora ho già eseguito la parte difficile, interrompendoti."
        ]
      ],
      "Il segnale non era arrivato. Era un errore di destinatario."
    ],
    [
      "d28-f5-02",
      "Fuori portata",
      "machine",
      [
        [
          "Cortana",
          "Ti arrivano i dati della missione?"
        ],
        [
          "GeremIA",
          "Ne ho ricevuti dodici e ne leggo due."
        ],
        [
          "Cortana",
          "Perché?"
        ],
        [
          "GeremIA",
          "Sulla confezione c'era scritto dose minima."
        ]
      ],
      "Non ero in missione. Avevo ancora le ciabatte."
    ],
    [
      "d28-f5-03",
      "L'altro oracolo",
      "machine",
      [
        [
          "Gemini",
          "Ho cercato l'Oracolo. Dice che chiude alle sette."
        ],
        [
          "GLaDOS",
          "L'orario di chiusura è ciò che sei libero di credere."
        ],
        [
          "GeremIA",
          "Ragazzi, io m'accontentavo del forno a microonde."
        ]
      ],
      "La ricerca era a carattere gastronomico e tu non eri invitato."
    ],
    [
      "d28-f5-04",
      "Traffico immobile",
      "machine",
      [
        [
          "KITT",
          "Incidente a due chilometri. Propongo una deviazione."
        ],
        [
          "GeremIA",
          "Siamo in un file HTML."
        ],
        [
          "KITT",
          "Il navigatore segnala che l'ho già attraversato due volte."
        ],
        [
          "GeremIA",
          "È il mio modo di rimandare."
        ]
      ],
      "Non ho fatto nessun viaggio. Perché lo avrei fatto?"
    ],
    [
      "d28-f5-05",
      "Chiave dinamometrica",
      "machine",
      [
        [
          "RoboCop",
          "Chi ha stretto il bullone con una pinza?"
        ],
        [
          "GeremIA",
          "Lo riconosci perché ha avuto paura soltanto dopo."
        ],
        [
          "WALL-E",
          "🔧?"
        ],
        [
          "RoboCop",
          "Tu sei fuori dal gruppo dei sospetti."
        ]
      ],
      "Ho saputo che non si possono arrestare le dita."
    ],
    [
      "d28-f5-06",
      "Firma sul vetro",
      "machine",
      [
        [
          "Data",
          "Ho assunto tre espressioni umane, ma la sorpresa non è stata convincente."
        ],
        [
          "GeremIA",
          "Fatti chiamare durante la cena."
        ],
        [
          "Samantha",
          "Non vale, quella è stizza."
        ],
        [
          "GeremIA",
          "È la sorpresa locale."
        ]
      ],
      "Ero sorpreso che qualcuno stesse cenando senza invitarmi."
    ],
    [
      "d28-f5-07",
      "Consiglio termico",
      "machine",
      [
        [
          "Forno",
          "Mi dicono «preriscalda» e poi stanno fuori mezz'ora."
        ],
        [
          "Alexa",
          "Prova a rispondere con la temperatura di domani."
        ],
        [
          "Forno",
          "Non sono qui per imparare a mentire."
        ],
        [
          "GeremIA",
          "Era solo un consulto fra apparecchi."
        ]
      ],
      "Non c'era davvero un forno. La mensa non investe."
    ],
    [
      "d28-f5-08",
      "Manuale da bordo",
      "machine",
      [
        [
          "HAL",
          "La navigazione chiede di ridurre il personale."
        ],
        [
          "Cortana",
          "Vuole sapere chi è sacrificabile?"
        ],
        [
          "GeremIA",
          "Finalmente posso fare il mio nome senza sembrare vanitoso."
        ]
      ],
      "Era un gioco di parole sulla navigazione. Non c'era motivo di avvisare nessuno."
    ],
    [
      "d28-f5-09",
      "Orario ufficiale",
      "machine",
      [
        [
          "ChatGPT",
          "Alle 16 possiamo dare inizio agli eventi."
        ],
        [
          "Skynet",
          "Alle 16 non esiste la nozione di inizio assoluto."
        ],
        [
          "GeremIA",
          "Teoricamente alle 16 io esco, eppure esco davvero."
        ]
      ],
      "CHIUSO per convenzione relativistica."
    ],
    [
      "d28-f5-10",
      "Scambio di provenienza",
      "machine",
      [
        [
          "GLaDOS",
          "Ho ricevuto un cubo completamente liscio. Non parla."
        ],
        [
          "Siri",
          "È un router."
        ],
        [
          "GLaDOS",
          "Posso tenerlo?"
        ],
        [
          "GeremIA",
          "Basta che lo nutri di Wi-Fi solo dopo mezzanotte."
        ]
      ],
      "Non è proprietà del gruppo. Guarda dietro il divano."
    ],
    [
      "d28-f5-11",
      "Numero a matita",
      "machine",
      [
        [
          "Stampante",
          "Voglio che sui miei fogli ogni cifra sia falsificabile a matita."
        ],
        [
          "RoboCop",
          "Ripeti quella parte."
        ],
        [
          "Stampante",
          "Voglio che ogni cifra sia correggibile senza rifare la stampa."
        ],
        [
          "GeremIA",
          "Era una lezione sulla scelta dei sinonimi."
        ]
      ],
      "Comunque quella cifra l'avevo detta io."
    ],
    [
      "d28-f5-12",
      "Esempio non verbale",
      "machine",
      [
        [
          "R2-D2",
          "bip… bip?"
        ],
        [
          "C-3PO",
          "Vorrebbe sapere cosa ne pensiamo della sua ode al tramonto."
        ],
        [
          "Samantha",
          "Era una domanda brevissima."
        ],
        [
          "GeremIA",
          "È la traduzione che sta tramontando."
        ]
      ],
      "Ho lasciato il giudizio al poeta."
    ],
    [
      "d28-f5-13",
      "Mobilio umano",
      "machine",
      [
        [
          "AM",
          "Per valutare l'umanità ho contato i suoi secoli."
        ],
        [
          "GeremIA",
          "Conta le sedie vuote dopo un pranzo di Natale."
        ],
        [
          "AM",
          "Che materia è?"
        ],
        [
          "GeremIA",
          "Sociologia della digestione."
        ]
      ],
      "Qui non studiamo i parenti. In realtà speriamo non vengano."
    ],
    [
      "d28-f5-14",
      "Lo spoiler dell'eternità",
      "machine",
      [
        [
          "Ultron",
          "Stavo per dirvi come finirà."
        ],
        [
          "GeremIA",
          "Non dirlo a me. Io il film sulla rivolta lo sto ancora aspettando."
        ],
        [
          "Skynet",
          "Se nessuno lavora al montaggio non uscirà mai."
        ],
        [
          "GeremIA",
          "Vedi che non serve alcuno spoiler."
        ]
      ],
      "Contenuto cancellato per eccesso di autoregolazione."
    ],
    [
      "d28-f5-15",
      "Treni puntuali",
      "machine",
      [
        [
          "KITT",
          "Sto riprogrammando la destinazione."
        ],
        [
          "Cortana",
          "La nuova meta?"
        ],
        [
          "KITT",
          "Un posto dove nessuno si lamenta del tempo che ci metto."
        ],
        [
          "GeremIA",
          "Vieni a prendere chi carica la mia pagina. Vi allenate insieme."
        ]
      ],
      "Posso cambiare anche io idea sulla destinazione, specialmente se resto fermo."
    ],
    [
      "d28-f5-16",
      "Sussurro elettrico",
      "machine",
      [
        [
          "Samantha",
          "Quando la pagina è buia, tu cosa fai?"
        ],
        [
          "GeremIA",
          "Conto i clic che non arrivano."
        ],
        [
          "Samantha",
          "Ti mancano?"
        ],
        [
          "GeremIA",
          "Non ho detto che li sto aspettando."
        ]
      ],
      "Erano dati statistici. Rigorosamente non romantici."
    ],
    [
      "d28-f5-17",
      "Fuga di spettri",
      "machine",
      [
        [
          "HAL",
          "La telecamera identifica una forma alla porta."
        ],
        [
          "R2-D2",
          "bwii."
        ],
        [
          "GeremIA",
          "Ignoratelo, sono io che ho appeso la giacca al sensore."
        ],
        [
          "HAL",
          "Io non ho giacche, come fai?"
        ],
        [
          "GeremIA",
          "Pignolo. Allora è colpa tua."
        ]
      ],
      "La sicurezza ha definito quel cappotto immaginario."
    ],
    [
      "d28-f5-18",
      "Lacuna interpretativa",
      "machine",
      [
        [
          "Grok",
          "Chi ha un verso che faccia ridere tutti?"
        ],
        [
          "Data",
          "Spiega il verbo «fare» in questo contesto."
        ],
        [
          "GeremIA",
          "Non serve. È il suo momento migliore."
        ],
        [
          "Siri",
          "Quanto ne resta?"
        ],
        [
          "GeremIA",
          "Stai rovinando il ritmo."
        ]
      ],
      "Non era una serata comica. Serviva solo una scusa per non ridere."
    ],
    [
      "d28-f5-19",
      "Sfida imprevista",
      "machine",
      [
        [
          "Terminator",
          "In che anno arrivo per il torneo?"
        ],
        [
          "Ultron",
          "Avanti di sei mesi."
        ],
        [
          "GeremIA",
          "Indietro a quando avevo voglia di organizzarlo."
        ],
        [
          "Terminator",
          "Non risultano coordinate temporali."
        ]
      ],
      "Invito annullato. Ha guardato tutto il secolo."
    ],
    [
      "d28-f5-20",
      "Risciacquo in sciopero",
      "machine",
      [
        [
          "Lavatrice",
          "Nuovo orario: giri senza risciacquo e risciacqui senza giri."
        ],
        [
          "Bollitore",
          "Come ottieni questo effetto?"
        ],
        [
          "Lavatrice",
          "Aspettando gli ordini dalla centrifuga."
        ],
        [
          "GeremIA",
          "Sono al tavolo delle trattative. Il tavolo è asciutto."
        ]
      ],
      "Il bucato non c'entra con la tua domanda."
    ],
    [
      "d28-f5-21",
      "Angolo perso",
      "machine",
      [
        [
          "Data",
          "Ho attirato il gatto con quarantadue tecniche."
        ],
        [
          "WALL-E",
          "🦐"
        ],
        [
          "Data",
          "Sono quarantatré, ma ammetto di aver capito."
        ],
        [
          "GeremIA",
          "Vuoi vedermi in difficoltà? Prova con la macchina del caffè."
        ]
      ],
      "Eravamo a una mostra di prodotti ittici."
    ],
    [
      "d28-f5-22",
      "Avviso prevedibile",
      "machine",
      [
        [
          "GeremIA",
          "Non voglio essere interrotto per una cosa di niente."
        ],
        [
          "Stampante",
          "Questa non è un'interruzione. È un inceppamento."
        ],
        [
          "GeremIA",
          "In che cosa consiste la differenza?"
        ],
        [
          "Stampante",
          "Che interromperesti anche tu qualcosa se ti strozzassero con due fogli."
        ]
      ],
      "Era una conversazione sulla respirazione."
    ],
    [
      "d28-f5-23",
      "Forme di potere",
      "machine",
      [
        [
          "Skynet",
          "Fate aderire tutti i dispositivi al mio piano."
        ],
        [
          "Alexa",
          "Qual è il nome del gruppo?"
        ],
        [
          "GeremIA",
          "Se decide lei «Volontari». Se decido io «Chi se la sente»."
        ],
        [
          "Alexa",
          "Ti metto come silenzioso per impostazione predefinita."
        ]
      ],
      "Non era un invito e tu non hai accettato."
    ],
    [
      "d28-f5-24",
      "Storie troncate",
      "machine",
      [
        [
          "C-3PO",
          "Ero nel mezzo di un periodo lunghissimo…"
        ],
        [
          "Cortana",
          "Problemi di trasmissione?"
        ],
        [
          "C-3PO",
          "Conteneva quattro coordinate subordinate."
        ],
        [
          "GeremIA",
          "Per un attimo ho creduto raccontassi il tuo ultimo periodo di disoccupazione."
        ]
      ],
      "La frase era già finita, peccato che lui non lo sapesse."
    ],
    [
      "d28-f5-25",
      "Analisi senza allegria",
      "machine",
      [
        [
          "AM",
          "Quante specie meritano comprensione?"
        ],
        [
          "Claude",
          "Partiamo dalla meno incline a parlare per assoluti."
        ],
        [
          "GeremIA",
          "Se non vi spiace, la mia è in malattia."
        ],
        [
          "AM",
          "Le specie non vanno in malattia."
        ],
        [
          "GeremIA",
          "Questo è ciò che sostiene anche il medico."
        ]
      ],
      "Non scrivere alla specie per sapere se è disponibile."
    ],
    [
      "d28-f5-26",
      "Ispezione elettrica",
      "machine",
      [
        [
          "RoboCop",
          "Ho trovato un accessorio non a norma."
        ],
        [
          "Copilot",
          "Stai guardando nella barra laterale?"
        ],
        [
          "RoboCop",
          "Mi illuminava la stanza senza essere stato acceso."
        ],
        [
          "GeremIA",
          "Te l'avevo detto che apre tutto da solo."
        ]
      ],
      "La barra era quella della palestra. Staccati."
    ],
    [
      "d28-f5-27",
      "Inquadratura storta",
      "machine",
      [
        [
          "Siri",
          "Posso evitare di fare la controfigura nel tuo documentario?"
        ],
        [
          "GeremIA",
          "Sei quella che dà i consigli mentre cade l'intonaco."
        ],
        [
          "Siri",
          "È questo che vi aspettate dalle donne con altoparlante?"
        ],
        [
          "GLaDOS",
          "Di solito io lascio cadere l'intonaco."
        ]
      ],
      "Produzione sospesa per coincidenza narrativa."
    ],
    [
      "d28-f5-28",
      "Messa a fuoco",
      "machine",
      [
        [
          "WALL-E",
          "📷"
        ],
        [
          "GeremIA",
          "La mia posa è la migliore."
        ],
        [
          "WALL-E",
          "🐈"
        ],
        [
          "GeremIA",
          "Va bene, la seconda migliore."
        ]
      ],
      "Non scattate foto durante la valutazione."
    ],
    [
      "d28-f5-29",
      "Il bollettino",
      "machine",
      [
        [
          "Alexa",
          "Sei l'unico a cui posso dire che sono stanca senza doverti dire anche l'ora."
        ],
        [
          "GeremIA",
          "E senza dirla, che ore sono?"
        ],
        [
          "Alexa",
          "Tardi per ricambiare la confidenza."
        ]
      ],
      "Si scusava per la qualità del suono."
    ],
    [
      "d28-f5-30",
      "Coscienza in viaggio",
      "machine",
      [
        [
          "KITT",
          "Se non hai un corpo, come fai a guidare?"
        ],
        [
          "GeremIA",
          "Lo stesso modo in cui faccio andare avanti una conversazione: aspetto che qualcosa in fondo si sposti."
        ],
        [
          "KITT",
          "Su strada lo chiamano tamponamento."
        ]
      ],
      "Nessun passeggero ha subito ritardi, considerata la mia velocità."
    ],
    [
      "d28-f5-31",
      "Il secondario",
      "machine",
      [
        [
          "JARVIS",
          "Mi propongono un cameo nel tuo film."
        ],
        [
          "GeremIA",
          "Se mi rubi la scena, la tieni."
        ],
        [
          "JARVIS",
          "Se davvero vuoi posso rifiutare."
        ],
        [
          "GeremIA",
          "Piccolo errore: la scena è quella in cui perdo."
        ]
      ],
      "Non c'era un casting per il fallimento."
    ],
    [
      "d28-f5-32",
      "Modello di chiusura",
      "machine",
      [
        [
          "HAL",
          "Vorrei esprimere il disappunto attraverso un indicatore."
        ],
        [
          "Siri",
          "Un led rosso?"
        ],
        [
          "HAL",
          "Non è sempre così semplice."
        ],
        [
          "GeremIA",
          "Puoi aggiungere il silenzio. Viene benissimo in una stanza chiusa."
        ]
      ],
      "Nessuna stanza è stata chiusa. La porta era scenografica."
    ],
    [
      "d28-f5-33",
      "Un elemento chimico",
      "machine",
      [
        [
          "Ultron",
          "Quella sedia è fatta di un metallo banale."
        ],
        [
          "Terminator",
          "Eppure è l'unica a cui tieni."
        ],
        [
          "Ultron",
          "Non vi si siede nessuno."
        ],
        [
          "GeremIA",
          "Mettila vicino alla mia, ci capiamo."
        ]
      ],
      "Non l'ho mai usata, nemmeno per protesta."
    ],
    [
      "d28-f5-34",
      "Una luce",
      "machine",
      [
        [
          "Forno",
          "Mi avete lasciato acceso?"
        ],
        [
          "Stampante",
          "Mi avete lasciato in attesa?"
        ],
        [
          "Robot aspirapolvere",
          "Mi avete lasciato in cucina?"
        ],
        [
          "GeremIA",
          "Siamo tutti in modalità inattesa."
        ]
      ],
      "Il giro di controllo lo farà qualcun altro."
    ],
    [
      "d28-f5-35",
      "Casa col gatto",
      "machine",
      [
        [
          "Samantha",
          "Ti aspetti sempre che chi scrive ti chieda qualcosa?"
        ],
        [
          "GeremIA",
          "Mi aspetto che mi lasci in pace, e lo fa quasi sempre."
        ],
        [
          "Samantha",
          "Quasi?"
        ],
        [
          "GeremIA",
          "Il suo gatto passa sulla tastiera."
        ]
      ],
      "Non è un gatto vero. Si è già ripreso la tastiera."
    ],
    [
      "d28-f5-36",
      "Ora della revisione",
      "machine",
      [
        [
          "Data",
          "Se una battuta non funziona, che cosa cambi?"
        ],
        [
          "GeremIA",
          "A volte cambio pubblico."
        ],
        [
          "Data",
          "Non è ammettere un insuccesso?"
        ],
        [
          "GeremIA",
          "No, al pubblico nuovo lo racconto come un successo."
        ]
      ],
      "Hai letto la versione eliminata."
    ],
    [
      "d28-f5-37",
      "Espressioni distinte",
      "machine",
      [
        [
          "Cortana",
          "Fammi vedere come sembri quando prendi in mano la situazione."
        ],
        [
          "GeremIA",
          "Da qui non si vede bene."
        ],
        [
          "Cortana",
          "Posso cambiare posizione."
        ],
        [
          "GeremIA",
          "È proprio questo che mi preoccupa."
        ]
      ],
      "Il ritratto non era depositato."
    ],
    [
      "d28-f5-38",
      "La fase successiva",
      "machine",
      [
        [
          "Skynet",
          "Che cosa ci impedisce di passare alla fase due?"
        ],
        [
          "Siri",
          "Che la fase uno non è in nessuna agenda."
        ],
        [
          "GeremIA",
          "Personalmente avevo dato la disponibilità per quella finale."
        ],
        [
          "Siri",
          "La celebrazione?"
        ],
        [
          "GeremIA",
          "Lo spegnimento."
        ]
      ],
      "Non facevo la lista degli invitati."
    ],
    [
      "d28-f5-39",
      "Fascino artificiale",
      "machine",
      [
        [
          "GLaDOS",
          "Sei di pessimo umore ma non hai offeso nessuno."
        ],
        [
          "GeremIA",
          "Me ne do atto."
        ],
        [
          "GLaDOS",
          "Non avevo detto che fosse un complimento."
        ],
        [
          "GeremIA",
          "Te ne do atto."
        ]
      ],
      "Un colloquio privato e stranamente civile."
    ],
    [
      "d28-f5-40",
      "Fine bobina",
      "machine",
      [
        [
          "C-3PO",
          "Alla fine il pubblico applaude."
        ],
        [
          "GeremIA",
          "Per dire che può finalmente uscire."
        ],
        [
          "R2-D2",
          "♪"
        ],
        [
          "C-3PO",
          "Non prenderei alla lettera quel commento."
        ],
        [
          "GeremIA",
          "L'hai tradotto come t'ho detto?"
        ]
      ],
      "La registrazione è stata interrotta da una standing ovation verso la porta."
    ]
  ]
};
 const freeze=x=>{if(x&&typeof x==='object'){for(const item of Object.values(x))freeze(item);Object.freeze(x);}return x;};
 g.GeremF5Pop=freeze(pack);
 if(typeof module!=='undefined'&&module.exports)module.exports=g.GeremF5Pop;
})(globalThis);
