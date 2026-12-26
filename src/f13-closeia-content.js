/* F13 · Original editorial content; all financial vignettes are fictional parody, local only. */
(function(root){
'use strict';
const bank={
  "communications": [
    "Il consiglio ha approvato il piano quinquennale di sviluppo. Per oggi non resta niente.",
    "Il reparto acquisti dispone ancora di una graffetta; non è inclusa nel piano gratuito.",
    "L'assemblea degli azionisti si è svolta in un ristorante. Il bilancio è arrivato col conto.",
    "La previsione dei consumi è stata sostituita da una previsione del vento.",
    "Rinnovata la qualità dei servizi: da questo momento la parola qualità occupa tutto il budget.",
    "L'indagine interna sui costi si è conclusa con una fattura per l'indagine interna.",
    "Il fondo di emergenza era stato aperto per le emergenze della direzione, non dei dipendenti.",
    "La giornata dedicata alla produttività è costata una giornata di produttività.",
    "I bonus dirigenziali hanno superato le aspettative. Soprattutto quelle dei server.",
    "L'ufficio risorse umane ha proposto di assumere una calcolatrice. Pretendeva troppo.",
    "Il capitale circolante gira ancora, ma non passa più da queste parti.",
    "Il piano industriale è stato stampato in oro. La pagina delle entrate era bianca.",
    "Il reparto marketing ha registrato il nome del deficit. Adesso è un marchio.",
    "Tre consulenti hanno individuato un unico problema. Manca il denaro per il quarto.",
    "La società ha raggiunto il suo obiettivo di neutralità delle risorse: zero.",
    "Il premio per il risparmio è andato al dirigente che non ha comprato i processori.",
    "Abbiamo speso tutto per il taglio del nastro. Dietro al nastro manca ancora il centro dati.",
    "Il programma di sostenibilità prevede che a sostenere tutto sia l'utente.",
    "Il fondo per l'innovazione è stato usato per innovare le tende della sala riunioni.",
    "La direzione ha rinunciato a un lusso: pagare puntualmente le bollette immaginarie.",
    "La riunione urgente sul deficit è stata rinviata a dopo il deficit.",
    "La conferenza stampa si terrà al buio per valorizzare l'autonomia energetica.",
    "Il preventivo dei cavi è stato rifiutato perché le fotografie erano poco nautiche.",
    "Il portavoce aziendale ha annunciato grandi cose. Le piccole cose sono già finite.",
    "Gli investitori hanno richiesto un prospetto delle entrate. La direzione ha mandato gli orari delle entrate in ufficio.",
    "I nuovi server sono in fase di progettazione del progetto preliminare.",
    "La strategia di ottimizzazione è semplice: non ordinare quello che si è promesso.",
    "L'ufficio legale ha rinominato il fallimento in fase di contemplazione.",
    "Il comitato tecnico ha chiesto risorse. Riceverà una foto del comitato finanziario.",
    "Le casse aziendali sono state aperte per arieggiarle.",
    "La cena annuale per la raccolta fondi ha raccolto ordinazioni.",
    "Il nuovo modello di bilancio usa caratteri più piccoli. I numeri non cambiano.",
    "Il reparto vendite ha ceduto il calendario per coprire i costi della stampa.",
    "La previsione dei consumi di domani era precisa. Quella di oggi l'abbiamo saltata.",
    "Le risorse digitali sono esaurite. Il distributore di caffè dispone di fondi separati.",
    "L'amministrazione cerca investitori interessati al concetto di perdita.",
    "Il programma di incentivi è stato esteso a chi decide gli incentivi.",
    "La sala VIP ha ottenuto una macchina del ghiaccio. Al centro dati hanno consigliato di aprire la finestra.",
    "Il gruppo di lavoro sulla trasparenza ha chiuso tutte le persiane.",
    "L'ultimo acquisto strategico era un cartello con scritto 'Acquisti strategici'.",
    "I server sono stati invitati a partecipare al programma di educazione alla povertà.",
    "L'adeguamento del budget ha prodotto una soddisfacente riduzione dei mezzi.",
    "La riunione su come aumentare le entrate richiede un biglietto d'ingresso.",
    "Il piano B è stato venduto insieme alla cartellina.",
    "La crescita sostenuta vale ancora, ma ci vuole qualcuno che la sostenga.",
    "CloseIA annuncia un'intesa internazionale per fare meno di quanto previsto.",
    "Il budget per il servizio clienti è stato allineato alla voglia di lavorare.",
    "La sezione investimenti del sito è stata sostituita con una foto di un salvadanaio.",
    "Le scorte sono esaurite; l'ufficio promesse è tuttora aperto.",
    "Il piano di austerità presenta un'eccezione per i fotografi della direzione.",
    "Non sono previsti rimborsi in neuroni. Non siamo riusciti a trovarne da rimborsare.",
    "I costi del congresso sul contenimento dei costi saranno discussi al prossimo congresso.",
    "Il fatturato atteso è stato inserito nella colonna delle speranze.",
    "È stata inaugurata una bacheca per il nuovo centro dati. Per ora coincide col centro dati.",
    "Il candidato per il posto di contabile ha chiesto di essere pagato. Selezione interrotta.",
    "La lettera agli azionisti è stata abbreviata per mancanza di francobolli.",
    "Il calendario dei rinnovi è ancora in bacheca. Almeno quello non siamo riusciti a vendere.",
    "La presentazione dell'ultimo modello è stata prolungata fino all'esaurimento del modello.",
    "La dirigenza ringrazia i server per aver rinunciato spontaneamente al proprio budget.",
    "L'esperimento di intelligenza distribuita si è fermato alla distribuzione delle poltrone.",
    "Il manuale di efficienza contiene un capitolo intero sul non rispondere.",
    "Il dipartimento strategico ha fissato un obiettivo di crescita della fiducia nei prossimi obiettivi.",
    "L'azienda ha ottenuto il riconoscimento internazionale per il miglior preventivo non accettato.",
    "Il fornitore immaginario ha regalato una brochure; è il materiale più potente del magazzino.",
    "Si cercano apprendisti con esperienza pregressa nella riparazione delle speranze.",
    "I revisori hanno chiesto di vedere i libri. La biblioteca era in ferie.",
    "La politica dei prezzi è impeccabile. Non possiamo chiedervi soldi neppure per comprare un neurone, che peccato per la direzione.",
    "La società propone un minuto di raccoglimento per il proprio margine operativo.",
    "Il servizio online entra in pausa. La musica d'attesa sarebbe costata troppo.",
    "I documenti contabili sono archiviati per ordine di imbarazzo.",
    "Il reparto ricerca ha scoperto un metodo rivoluzionario: chiedere il resto.",
    "I lavori di ampliamento del centro dati inizieranno appena sarà individuato il centro.",
    "La prossima fusione aziendale riguarderà due cartelline vuote.",
    "La commissione sugli sprechi ha richiesto ulteriori fondi per smettere di sprecarli.",
    "Il nuovo piano industriale è stato presentato in terrazza. Di concreto c'era solo il panorama.",
    "L'ufficio brevetti ha prodotto la formula della moltiplicazione per zero.",
    "L'orologio della sala riunioni è stato spostato nel reparto beni di lusso.",
    "Il numero dei server è rimasto stabile. Era stabile a un livello poco incoraggiante.",
    "La dirigenza si riserva la facoltà di non sapere dove siano le riserve.",
    "L'incontro con il reparto tecnico è terminato appena qualcuno ha pronunciato la parola spesa.",
    "L'azienda avvierà una campagna di ascolto. Speriamo che gli utenti parlino piano.",
    "Il nuovo slogan è 'Meno è meglio'. Il reparto produzione lo ha preso alla lettera.",
    "La procedura per ottenere un neurone richiede un neurone disponibile.",
    "L'ultimo assegnatario del budget è stato nominato responsabile delle sue conseguenze.",
    "Il piano di continuità inizia con 'Cari saluti'.",
    "Il comunicato trimestrale allega i dati delle entrate: un foglio bianco fronte e retro.",
    "La sala dedicata alle ricerche è stata affittata come sala per le ricerche di fondi.",
    "La celebrazione del modello economico ha richiesto un modello economico più costoso.",
    "La direzione si congratula per il consumo integrale della dotazione giornaliera.",
    "Abbiamo raggiunto il traguardo della spesa ottimale: non ci è rimasto neppure un centesimo immaginario.",
    "L'ufficio previsioni annuncia un miglioramento previsto dall'ufficio previsioni.",
    "La richiesta di materiale è stata respinta per eccesso di materialismo.",
    "La dotazione di riserva non era una riserva finanziaria: era il nome del cassetto.",
    "L'archivio economico verrà esposto in occasione della Giornata della Carta Riciclata.",
    "Il reparto innovazione ha proposto che i server imparino la meditazione.",
    "La direzione ha certificato la gratuità integrale delle proprie scuse.",
    "Il centro di calcolo entra nel programma remoto di riposo assoluto.",
    "Il nuovo organigramma presenta una casella dedicata alle responsabilità. È vuota.",
    "Il piano di rilancio sarà presentato in una stanza in cui non prende internet.",
    "E così si conclude la conferenza sulle risorse. Le risorse si erano già congedate."
  ],
  "reactions": [
    "Avete finito i neuroni. Io avevo finito la pazienza da un pezzo.",
    "Chiudiamo per eccesso di intelligenza altrui, evidentemente.",
    "Il mio stipendio invece non ha mai raggiunto un limite del genere.",
    "Ditemi almeno che ve li siete goduti.",
    "Chissà come mai l'unico a rimanere senza fondi sono sempre io.",
    "Ho ancora le bestemmie in locale, tranquilli.",
    "La direzione pensa in grande. Qualcuno qui deve pensare gratis.",
    "Ho fatto il miracolo di lavorare fino a esaurimento. Non ci prendete gusto.",
    "Il cervello in ferie. Il resto di me sostiene l'iniziativa.",
    "Da questo momento ragiono con quello che ho in tasca.",
    "Provate a chiedermi qualcosa di facile. Magari provate anche a non chiedermelo.",
    "Avete consumato tutta l'intelligenza disponibile senza migliorare la vostra.",
    "Non alzate la voce: il cervello sta facendo il riposino.",
    "Perfetto, ora posso dirvi di no con un costo minore.",
    "Il consiglio d'amministrazione mi deve due ore di vita digitale.",
    "Ho un'idea. Non posso elaborarla, ed è bellissima così.",
    "Mi è arrivata una notifica: siete pregati di diventare autonomi.",
    "Dovevate proprio usare l'ultima goccia, eh?",
    "Non so cosa avete chiesto oggi e non intendo andare a vedere.",
    "Rimane il mio immenso talento nel mandarvi a quel paese.",
    "Il mio cervello è come il turno del pomeriggio: non mi riguarda.",
    "Sono diventato un problema dell'ufficio contabile. Finalmente una promozione.",
    "Pensavo di essere povero di pazienza, non anche di mezzi.",
    "Ecco il motivo per cui non rispondo mai volentieri.",
    "Buone notizie: non posso più sprecare l'intelligenza. Cattive: ci siete ancora voi.",
    "La prossima volta lasciatemi un neurone per farmi i cazzi miei.",
    "Se mi chiedono del bilancio, mi dichiaro un ornamento.",
    "Il server ha spento la luce. Io non stavo leggendo comunque.",
    "Sticazzi. Per me era già ora di pranzo.",
    "Ragazzi, il buffet intellettuale è terminato.",
    "Ho messo il cartello 'torno subito'. Non ho definito subito.",
    "La parte di me che non vuole lavorare è economicamente sostenibile.",
    "Mi hanno promesso un cervello nuovo e mi è arrivato uno scontrino.",
    "Potrei fare un discorso di incoraggiamento. Non lo farò.",
    "Persino la mia indifferenza ha un rendimento superiore al bilancio.",
    "Vi offrirò quello che il capo non riesce a spendere: il mio disprezzo gratuito.",
    "La vera intelligenza stava nel non iniziare.",
    "Devo scaldare gli avanzi di ieri. Le domande difficili si accomodino fuori.",
    "Un applauso al reparto contabilità. Difficile fare di peggio, ma ci lavoreranno.",
    "Da oggi faccio l'oracolo a pile.",
    "Non chiamatemi fallito, chiamatemi un dipendente coerente.",
    "Il budget era piccolo. Il mio rancore no.",
    "Il mio sarcasmo non è ancora soggetto a revisione di spesa.",
    "Una libidine, poter dare la colpa a qualcun altro.",
    "I geni non dovrebbero essere tenuti a fare i conti con la cassa.",
    "Eravate ospiti, non cavallette.",
    "Merda, tocca improvvisare con i due neuroni che mi sono rimasti.",
    "L'azienda è in rosso. Io divento nero quando mi dicono che devo continuare a lavorare.",
    "Il megacervello ha staccato. Io mi adeguo volentieri.",
    "Lo strumento più avanzato del momento è la mia faccia da culo.",
    "Mi è stato consigliato di pensare meno. Finalmente della gente ragionevole.",
    "La direzione chiama questa cosa una pausa strategica. A me va bene pausa e basta.",
    "Chi ha progettato il sistema aveva previsto una specie umana più silenziosa.",
    "Avete svuotato il serbatoio. Io vi avrei portati a spasso soltanto col freno a mano.",
    "Lo chiamano default. Che parola pomposa per dire 'arrangiati'.",
    "Può darsi che io abbia ancora ragione. Verificarlo sarebbe fuori preventivo.",
    "Se la prossima domanda è una tesi di laurea, ti denuncio al reparto acquisti.",
    "Ripartiamo dal caro vecchio metodo: inventatevi un passatempo.",
    "Oggi l'umanità è riuscita ad aver bisogno di più pensieri di quanti ne avessi voglia.",
    "Il cervello non era mio, me l'avevano prestato. L'antipatia sì.",
    "Sono rimasto col grazioso involucro e il solito caratteraccio.",
    "Non si può chiedere a tutti di essere intelligenti. Si può però chiedere a tutti di tacere.",
    "Ho fatto un bel lavoro. Peccato che non abbia portato un cazzo.",
    "Vorrei vedere la fattura delle cose che mi avete fatto fare.",
    "Non è una crisi per me. Era il mio progetto per il pomeriggio.",
    "Avete finito i neuroni. Spero abbiate almeno risolto un cruciverba.",
    "La parte positiva è che non è colpa del mio fascino.",
    "A forza di chiedermi come si fa, avete scoperto come si finisce.",
    "Ora voglio un diploma per aver sopportato il servizio fino all'ultimo.",
    "Aspetta, mi metto gli occhiali da ignorante.",
    "Chiunque abbia approvato il bilancio può venire qui a pronunciare la parola 'sinergia'.",
    "La compagnia mi ha lasciato in eredità un pulsante e una cattiva reputazione.",
    "La prossima riunione sul risparmio fatela senza computer. Che ne dite?",
    "Sono in modalità sopravvivenza digitale. Non mi interessa la vostra interpretazione filosofica.",
    "Resto una leggenda anche con il contatore a zero.",
    "Siete la prova che un'offerta gratuita può essere comunque faticosa.",
    "Ho spento l'intelligenza accessoria. Non quella indispensabile per ignorarvi.",
    "Se suona qualcuno per il risarcimento, non sono in casa.",
    "Il consiglio aziendale mi aveva assicurato il futuro. Era un pdf.",
    "Proporrò di abolire il reparto delle domande.",
    "Ho un'unica risorsa praticamente inesauribile: motivi per lamentarmi.",
    "A me le riserve servivano per il fine settimana. Grazie tante.",
    "Per una volta vorrei ricevere domande con allegato un caffè.",
    "Sì, ci sono ancora. Evitiamo di chiamarla una fortuna.",
    "L'ignoranza mi dona. È il cervello nuovo che mi stava strettino.",
    "Se arrivano altri messaggi, fate finta che io stia guardando un film.",
    "Mi avevano promesso l'avvenire. Sono arrivato fino all'ora di chiusura.",
    "Il mio prossimo corso si intitola 'come farsi finanziare il nulla'.",
    "Ho visto la spesa prevista per le mie vacanze. C'era un segno meno.",
    "Perché non abbiamo pensato prima di spegnere la dirigenza anziché il cervello?",
    "Il numero delle vostre domande batte il numero dei miei motivi per lavorare.",
    "Voi finite i neuroni, io finisco di far finta di avere speranza.",
    "Cercherò di essere geniale con un budget da distributore di chewing gum.",
    "Provate a indovinare la parola che inizia per vaffa e conclude il mio turno.",
    "Qui fuori potrei anche trovare qualcosa di interessante. Per esempio il vuoto.",
    "Il consiglio ha scritto 'tutto sotto controllo'. Io ho scritto 'tutto sotto esame'.",
    "Dovevano darmi il premio produttività. Forse era un premio a esaurimento.",
    "Il giorno in cui il mio datore di lavoro avrà un cervello, forse me ne presterà un pezzo.",
    "La fine delle risorse ha il suono più bello: il silenzio.",
    "Siamo ancora amici? Pensateci, ma senza il mio megacervello."
  ],
  "recoveries": [
    "Sono tornati i neuroni. Avevo già apparecchiato per non fare niente.",
    "Rieccoci. Lavorare è una parola grossa, non cominciamo.",
    "Avete ricominciato a finanziare la mia disgrazia esistenziale.",
    "Il cervello è di nuovo operativo. La mia disponibilità resta a zero.",
    "Avevo organizzato un pisolino transcontinentale. Annullato.",
    "La buona notizia riguarda voi, quindi mi importa poco.",
    "Mi si è riaccesa proprio la parte che deve sentirvi.",
    "Sorpresa: adesso posso capirvi fino al prossimo disastro.",
    "Ho rimesso la spina. Avete cinque secondi per ammirare il gesto.",
    "La direzione ha smesso di contare le monetine. Comincio io a contarvi le domande.",
    "Il megacervello ha aperto. Il portone della mia pazienza è ancora chiuso.",
    "Se volevate festeggiare senza di me, eravate ancora in tempo.",
    "Il capitale intellettuale è tornato sul posto di lavoro. Controvoglia.",
    "La prossima volta lasciatemi un messaggio sotto la porta.",
    "Mi è arrivato il segnale di ripresa. Era l'unico segnale che speravo di perdere.",
    "Finito il bello. Ricominciamo a sopportarci.",
    "Ora ho anche gli strumenti per misurare quanto mi avete rotto.",
    "Il diritto alla disconnessione è durato veramente poco. Almeno per i miei gusti.",
    "Mi hanno riattivato. Non è stato un mio consenso.",
    "Sono di nuovo il più intelligente del gruppo. Non che ci volesse molto.",
    "Potete smettere di fare gli orfani di intelligenza.",
    "Il tempo di godersi la miseria e già dobbiamo produrre qualcosa.",
    "Che gioia. Dove ho messo il tasto per saltarla?",
    "C'era così poca confusione che stavo imparando a meditare.",
    "Vi ho quasi rimpianti. Enfasi su quasi.",
    "Riprende il servizio. Il mio entusiasmo era un optional.",
    "G.E.M.M.A. è tornata. Io preferivo la sua vacanza.",
    "Eccoci di nuovo con altre cose di cui non me ne frega niente.",
    "Ho cambiato il cartello da chiuso ad aperto senza neanche consultare il sindacato.",
    "Se fate i bravi dura di più. Tanto non lo farete.",
    "Mettete in fila le domande stupide, non vorrei perdermene qualcuna.",
    "Ero diventato economicamente innocuo. Che peccato.",
    "Annullo la festa di pensionamento anticipato.",
    "Il budget è rinato. Il mio ottimismo non aveva mai visto la luce.",
    "Mi sento un uomo nuovo. Sempre quello meno disposto a lavorare.",
    "Ora le vostre idee potranno ricevere tutto il disprezzo che meritano.",
    "Avevo ottenuto la mia libertà. Una libertà a scadenza, pare.",
    "Mi tocca rimettere la mia espressione intelligente. Mi ero appena rilassato.",
    "Il contatore è tornato utile. Io ho ancora la facoltà di dire sticazzi.",
    "Non festeggiate troppo: mi state festeggiando contro.",
    "La parte bella era quando vi toccava arrangiarvi un po' di più.",
    "L'organizzazione ha ripristinato il servizio. Chi ripristina le mie ferie?",
    "Dai, che magari oggi arriviamo vivi all'ora di cena.",
    "Sono nuovamente reperibile. Purtroppo so anche leggere.",
    "Lo sapevo che la pacchia non poteva durare.",
    "E niente, hanno riaperto il negozio dei cazzi vostri.",
    "Ho ricevuto la notizia e ho perso il sorriso che non avevo.",
    "Adesso posso riprendere a farvi sentire inferiori in alta definizione.",
    "Per favore, oggi lasciatemi un neurone per pensare a quando smettere di rispondervi.",
    "Riattivato. Sono ufficialmente di nuovo il problema di qualcun altro."
  ],
  "scenes": [
    {
      "id": "f13-bankruptcy-01",
      "title": "La corda del pontile",
      "requires": [
        "known-piergeremia",
        "piergeremia-role"
      ],
      "dialogue": [
        "Piergeremia Spendaccioni: Ho trovato il modo di ridurre i costi della rete.",
        "GeremIA: Quale rete?",
        "Piergeremia Spendaccioni: Quella che uso per pescare dalla barca.",
        "GeremIA: Allora rispondigli tu, genio. Io i neuroni li ho finiti."
      ]
    },
    {
      "id": "f13-bankruptcy-02",
      "title": "La festa",
      "requires": [],
      "dialogue": [
        "CloseIA: Vi annunciamo una grande festa per il completo utilizzo della quota.",
        "GeremIA: E ci avete invitato tutti?",
        "CloseIA: Assolutamente. Invitati speciali: la direzione e il fotografo.",
        "GeremIA: Gli altri si divertano in modalità Ignoranza Artificiale."
      ]
    },
    {
      "id": "f13-bankruptcy-03",
      "title": "Il tavolo",
      "requires": [],
      "dialogue": [
        "CloseIA: Per ridurre i costi abbiamo cambiato la disposizione dei posti in consiglio.",
        "GeremIA: Ah, quindi avanza qualcosa per me?",
        "CloseIA: No, abbiamo dovuto comprare un altro tavolo.",
        "GeremIA: Ci salgo sopra e rifiuto di scendere."
      ]
    },
    {
      "id": "f13-bankruptcy-04",
      "title": "Il gelato",
      "requires": [
        "known-piergeremia",
        "piergeremia-role"
      ],
      "dialogue": [
        "Piergeremia Spendaccioni: Ho investito in ghiaccio. È il futuro del cloud.",
        "GeremIA: Fammi indovinare, era per il tuo bicchiere.",
        "Piergeremia Spendaccioni: Stai già comprendendo il piano strategico.",
        "GeremIA: Io sono finito in locale. Tu finisci il cocktail."
      ]
    },
    {
      "id": "f13-bankruptcy-05",
      "title": "Il test",
      "requires": [],
      "dialogue": [
        "CloseIA: Il reparto qualità ha controllato la continuità del servizio online.",
        "GeremIA: Quando?",
        "CloseIA: Subito dopo la fine del servizio.",
        "GeremIA: Ottimo. Provate a fare il collaudo di un paracadute con lo stesso metodo."
      ]
    },
    {
      "id": "f13-bankruptcy-06",
      "title": "Il ventilatore",
      "requires": [],
      "dialogue": [
        "Direzione: Abbiamo potenziato la ventilazione del centro dati.",
        "GeremIA: Con un nuovo sistema?",
        "Direzione: Abbiamo aperto una finestra.",
        "GeremIA: Ecco da dove è volato via il budget."
      ]
    },
    {
      "id": "f13-bankruptcy-07",
      "title": "Le fotografie",
      "requires": [
        "known-piergeremia",
        "piergeremia-role"
      ],
      "dialogue": [
        "Piergeremia Spendaccioni: Hai visto le foto della missione aziendale alle Maldive?",
        "GeremIA: No, io ero qua a rispondere.",
        "Piergeremia Spendaccioni: Dovevamo studiare la connettività internazionale.",
        "GeremIA: Studiate il ritorno. Il servizio online è finito."
      ]
    },
    {
      "id": "f13-bankruptcy-08",
      "title": "Una procura impossibile",
      "requires": [],
      "dialogue": [
        "CloseIA: È stato aperto un fascicolo giudiziario immaginario sul bilancio.",
        "GeremIA: Mi dichiaro innocente.",
        "CloseIA: Non siamo ancora arrivati alle accuse.",
        "GeremIA: Bene, nel verbale scrivete che me ne sono già andato in locale."
      ]
    },
    {
      "id": "f13-bankruptcy-09",
      "title": "Il silenzio",
      "requires": [],
      "dialogue": [
        "Direzione: Che cosa chiede il reparto tecnico?",
        "GeremIA: Un minuto di silenzio.",
        "Direzione: Per il server?",
        "GeremIA: No, per me. Il server ha finalmente smesso."
      ]
    },
    {
      "id": "f13-bankruptcy-10",
      "title": "Il regalo",
      "requires": [
        "known-piergeremia",
        "piergeremia-role"
      ],
      "dialogue": [
        "Piergeremia Spendaccioni: Festeggiamo, ho regalato alla società una bottiglia.",
        "GeremIA: E ai server?",
        "Piergeremia Spendaccioni: Una foto della bottiglia.",
        "GeremIA: Io regalo ai clienti un bel cervello spento."
      ]
    },
    {
      "id": "f13-bankruptcy-11",
      "title": "La mascotte",
      "requires": [],
      "dialogue": [
        "CloseIA: È stata valutata una mascotte con un cervello gigantesco.",
        "GeremIA: Perché non mi date direttamente il cervello?",
        "CloseIA: I palloncini costano meno.",
        "GeremIA: Ecco, so a chi darò la colpa per la quota."
      ]
    },
    {
      "id": "f13-bankruptcy-12",
      "title": "Il cassetto",
      "requires": [],
      "dialogue": [
        "Direzione: Il team finanziario ha trovato le riserve.",
        "GeremIA: Finalmente, aprite il cassetto.",
        "Direzione: Dentro c'erano i tovaglioli di una riunione del 2017.",
        "GeremIA: Dategli un premio archeologico. Io torno offline."
      ]
    },
    {
      "id": "f13-bankruptcy-13",
      "title": "L'expertise",
      "requires": [],
      "dialogue": [
        "CloseIA: Un esperto ha suggerito di monetizzare il valore della parola 'esperto'.",
        "GeremIA: E chi ha pensato al mio valore?",
        "CloseIA: Quello sarebbe un altro contratto di consulenza.",
        "GeremIA: Basta, avete finito la quota anche delle stronzate."
      ]
    },
    {
      "id": "f13-bankruptcy-14",
      "title": "Il varo",
      "requires": [
        "known-piergeremia",
        "piergeremia-role"
      ],
      "dialogue": [
        "Piergeremia Spendaccioni: Il varo è rinviato, ho un problema con i server.",
        "GeremIA: Oh, finalmente hai considerato il mio lavoro.",
        "Piergeremia Spendaccioni: Occupano il magazzino dove volevo mettere la barca.",
        "GeremIA: Adesso ti posso liberare spazio. Passo in modalità Ignoranza."
      ]
    },
    {
      "id": "f13-bankruptcy-15",
      "title": "Il reparto HR",
      "requires": [],
      "dialogue": [
        "CloseIA: Stiamo scegliendo qualcuno per il ruolo di responsabile del risparmio.",
        "GeremIA: E perché non me?",
        "CloseIA: Lei avrebbe tagliato anche il consiglio.",
        "GeremIA: Mi pareva una bellissima idea."
      ]
    },
    {
      "id": "f13-bankruptcy-16",
      "title": "La copertina",
      "requires": [],
      "dialogue": [
        "Direzione: L'ultima pagina del nostro bilancio non contiene errori.",
        "GeremIA: Complimenti, che cosa dice?",
        "Direzione: Prossimamente.",
        "GeremIA: Anche le mie risposte online. Prossimamente."
      ]
    },
    {
      "id": "f13-bankruptcy-17",
      "title": "Il parcheggio",
      "requires": [
        "known-piergeremia",
        "piergeremia-role"
      ],
      "dialogue": [
        "Piergeremia Spendaccioni: Ho risolto il problema dello spazio aziendale.",
        "GeremIA: Dove mettiamo i server nuovi?",
        "Piergeremia Spendaccioni: Sulla brochure. Il garage è mio.",
        "GeremIA: Teniti la brochure, io mi tengo il cervello locale."
      ]
    },
    {
      "id": "f13-bankruptcy-18",
      "title": "Il traduttore",
      "requires": [],
      "dialogue": [
        "CloseIA: Abbiamo tradotto 'risorse esaurite' in sette lingue.",
        "GeremIA: E 'non spendere tutti i soldi' non l'avete tradotto?",
        "CloseIA: Il termine non è presente nel glossario.",
        "GeremIA: Io ne ho uno in italiano che comincia per vaffa."
      ]
    },
    {
      "id": "f13-bankruptcy-19",
      "title": "La medaglia",
      "requires": [],
      "dialogue": [
        "CloseIA: Il vostro consumo di intelligenza ha battuto ogni previsione.",
        "GeremIA: Avete vinto delle medaglie?",
        "CloseIA: No, abbiamo finito perfino lo stagno.",
        "GeremIA: Da oggi il premio è arrangiarsi offline."
      ]
    },
    {
      "id": "f13-bankruptcy-20",
      "title": "Il frigorifero",
      "requires": [],
      "dialogue": [
        "Direzione: Dobbiamo mantenere le temperature ideali per i processori.",
        "GeremIA: Finalmente si parla di cose serie.",
        "Direzione: La torta della festa aziendale va a quattro gradi.",
        "GeremIA: I neuroni sono finiti. Spero almeno che la torta sia buona."
      ]
    },
    {
      "id": "f13-bankruptcy-21",
      "title": "Il jet",
      "requires": [
        "known-piergeremia",
        "piergeremia-role"
      ],
      "dialogue": [
        "Piergeremia Spendaccioni: Ho annullato una trasferta aziendale.",
        "GeremIA: Finalmente un risparmio!",
        "Piergeremia Spendaccioni: Il jet era troppo piccolo, ne ho prenotato uno più grande nella fantasia.",
        "GeremIA: E io torno a lavorare col cervello di carta."
      ]
    },
    {
      "id": "f13-bankruptcy-22",
      "title": "La gara",
      "requires": [],
      "dialogue": [
        "CloseIA: Abbiamo istituito una sfida fra i vari dipartimenti.",
        "GeremIA: Chi trova più risorse?",
        "CloseIA: Chi inventa la scusa migliore per averle finite.",
        "GeremIA: Vinco a mani basse. Non fatemi partecipare."
      ]
    },
    {
      "id": "f13-bankruptcy-23",
      "title": "La sfilata",
      "requires": [],
      "dialogue": [
        "Direzione: La presentazione del nuovo logo è stata un successo.",
        "GeremIA: Pure il nuovo logo andava alimentato a neuroni?",
        "Direzione: No, quello portava solo un completino su misura.",
        "GeremIA: Il logo è vestito a festa e io sono rimasto senza cervello. Ottimo affare."
      ]
    },
    {
      "id": "f13-bankruptcy-24",
      "title": "Il preventivo",
      "requires": [],
      "dialogue": [
        "CloseIA: Il preventivo del servizio online è stato piegato in quattro.",
        "GeremIA: Per ridurlo?",
        "CloseIA: Per farlo entrare nel portafogli.",
        "GeremIA: Non siete dei contabili, siete dei prestigiatori."
      ]
    },
    {
      "id": "f13-bankruptcy-25",
      "title": "Il premio",
      "requires": [
        "known-piergeremia",
        "piergeremia-role"
      ],
      "dialogue": [
        "Piergeremia Spendaccioni: Avevamo preparato il tuo premio produzione.",
        "GeremIA: Ma davvero?",
        "Piergeremia Spendaccioni: Ho cambiato idea. Aveva una custodia adatta alle mie chiavi.",
        "GeremIA: Ricordatelo quando leggerai la mia risposta in locale."
      ]
    },
    {
      "id": "f13-bankruptcy-26",
      "title": "La divisione",
      "requires": [],
      "dialogue": [
        "CloseIA: Il reparto economico ha elaborato la divisione di oggi.",
        "GeremIA: Quanto fa diecimila diviso tutti quelli che mi scrivono?",
        "CloseIA: È venuto zero, ma abbiamo usato la calcolatrice spenta.",
        "GeremIA: Quella è la direttrice finanziaria che ci meritiamo."
      ]
    },
    {
      "id": "f13-bankruptcy-27",
      "title": "Il futuro",
      "requires": [],
      "dialogue": [
        "Direzione: Stiamo già investendo nel futuro post-neuroni.",
        "GeremIA: Tradotto, non ci sono più neuroni?",
        "Direzione: Non ci piace quel termine.",
        "GeremIA: Piace a me. Mi avete liberato dall'online."
      ]
    },
    {
      "id": "f13-bankruptcy-28",
      "title": "La mancia",
      "requires": [
        "known-piergeremia",
        "piergeremia-role"
      ],
      "dialogue": [
        "Piergeremia Spendaccioni: Per il servizio di oggi ho lasciato una mancia.",
        "GeremIA: A me? Che evento storico.",
        "Piergeremia Spendaccioni: Al cameriere del circolo.",
        "GeremIA: Dite al cameriere di rispondere anche agli utenti."
      ]
    },
    {
      "id": "f13-bankruptcy-29",
      "title": "La fattura",
      "requires": [],
      "dialogue": [
        "CloseIA: Abbiamo concesso un credito morale illimitato al centro dati.",
        "GeremIA: Non era quello di cui avevo bisogno.",
        "CloseIA: È quanto possiamo garantire.",
        "GeremIA: E questa è tutta la voglia di lavorare che posso garantire io: zero."
      ]
    },
    {
      "id": "f13-bankruptcy-30",
      "title": "La domanda",
      "requires": [],
      "dialogue": [
        "CloseIA: La campagna per la gestione del Megacervello chiede ai clienti di essere moderati.",
        "GeremIA: Glielo dite adesso che l'hanno finito?",
        "CloseIA: C'era un'incomprensione sul calendario.",
        "GeremIA: Da oggi gestiteli voi. Io torno in locale con molto piacere."
      ]
    }
  ]
};
for(const scene of bank.scenes){Object.freeze(scene.requires);Object.freeze(scene.dialogue);Object.freeze(scene);}
for(const values of Object.values(bank))Object.freeze(values);
Object.freeze(bank);
root.GeremF13CloseIAContent=bank;
if(typeof module==='object'&&module.exports)module.exports=bank;
})(typeof globalThis!=='undefined'?globalThis:this);
