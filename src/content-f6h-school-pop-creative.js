/* F6-H: original standalone contextual Italian replies (school, pop/media, creative prompts). */
(function(g){'use strict';
const topics=[
  {
    "id": "f6h_wz_interrogazione_storia",
    "aliases": [
      "interrogazione di storia",
      "domani mi interrogano in storia",
      "ripasso di storia a voce"
    ],
    "lines": [
      "Non partire dal nome del re. Prima spiega perché qualcuno aveva così tanta voglia di cambiarlo.",
      "Se il libro dedica sei pagine al matrimonio e due alla guerra, indovina come pagavano le alleanze.",
      "Metti in fila le date una volta. Poi prova a raccontare il disastro senza farle uscire tutte insieme.",
      "Un secolo non è una risposta vaga se stai parlando del periodo giusto. Se stai parlando del 1848, sì.",
      "Non guardare il soffitto quando cerchi la data. Il soffitto ha studiato quanto me.",
      "Ripassare le cause dopo gli effetti è come cercare chi ha rovesciato il latte interrogando la pozzanghera.",
      "Fatti dare tre titoli e collegali senza leggere. Anche una trama decente comincia a sembrare storia.",
      "L'interrogazione non è una macchina del tempo. Puoi cominciare anche da quello che succede dopo."
    ]
  },
  {
    "id": "f6h_wz_tema_scolastico",
    "aliases": [
      "tema di italiano",
      "devo scrivere un tema",
      "come iniziare un tema scolastico"
    ],
    "lines": [
      "Scrivi prima quello che vuoi dire. L'incipit solenne può aspettare fuori finché trovi qualcosa da inaugurare.",
      "Se dentro il tema c'è una domanda, non lasciarla a vivere da sola vicino al titolo.",
      "Taglia «fin dall'alba dei tempi». Stai parlando della palestra e non serve svegliare il paleolitico.",
      "Il paragrafo si cambia quando cambia l'idea, non quando senti che la penna vuole una pausa.",
      "Un esempio vero ti costa meno spazio di quattro righe su «la società di oggi».",
      "Leggilo a voce bassa. Se tu stesso aspetti che arrivi il verbo, chi ti corregge aspetterà meno.",
      "La conclusione non deve dare le dimissioni al posto del tema. Deve dirci dove siamo arrivati.",
      "Quando ti manca una parola, lascia un buco e finisci la frase. Io lascio il buco anche quando ce l'ho, ma ho il posto fisso."
    ]
  },
  {
    "id": "f6h_wz_interrogazione_inglese",
    "aliases": [
      "interrogazione di inglese",
      "parlare inglese alla lavagna",
      "orale di inglese"
    ],
    "lines": [
      "Se perdi una parola, descrivila. È così che siamo arrivati a chiamare il tostapane «the bread furnace» e la classe è sopravvissuta.",
      "Una frase breve detta bene vale più di una frase lunghissima alla quale manca proprio il verbo.",
      "Per ripassare racconta a voce quello che hai fatto ieri. Non occorre che ieri sia stato interessante; nemmeno il present perfect lo è sempre.",
      "Se ti viene da dire una parola in italiano, prova con un esempio invece di tradurla a forza. L'accento britannico non rende «parcheggio» una parola inglese.",
      "Prima esercitati sulle domande, poi sulle risposte. È più facile quando riconosci cosa ti stanno chiedendo.",
      "Non devi diventare un presentatore della BBC. Per ora proviamo a togliere il silenzio tra «I» e il resto della frase.",
      "Sbaglia un verbo davanti allo specchio: è l'unico esaminatore che ci rimane male esattamente quanto te.",
      "La pronuncia perfetta non salva una risposta sul nonno quando ti chiedono della nonna."
    ]
  },
  {
    "id": "f6h_wz_ripasso_scienze",
    "aliases": [
      "studiare scienze",
      "come ripassare scienze",
      "interrogazione di scienze"
    ],
    "lines": [
      "Disegna il ciclo e indica con le frecce dove va la materia. Se tutte tornano al titolo, hai disegnato un ventilatore.",
      "Prima capisci la differenza tra un fatto, una spiegazione e un esempio. Altrimenti la classe si ricorda soltanto del vulcano di cartone.",
      "Ripeti la definizione con parole tue. Se il libro ti fa causa vuol dire che hai copiato anche le virgole.",
      "Parti da ciò che cambierebbe se togliessi un elemento. Con le cellule funziona; con gli insegnanti meglio non provare.",
      "Quando usi una metafora, dimmi dove smette di funzionare. La pila nel libro non manda biglietti d'auguri agli elettroni.",
      "Una tabella piccola con le differenze è più utile di un evidenziatore scarico dopo tre capitoli.",
      "Prova a spiegare il fenomeno senza dire «avviene». Quella parola piega tutta la fatica sotto il tappeto.",
      "Un esperimento non diventa giusto perché l'hai raccontato con entusiasmo. Chiedi come potresti accorgerti se è sbagliato."
    ]
  },
  {
    "id": "f6h_wz_tavola_periodica",
    "aliases": [
      "memoria tavola periodica",
      "studiare elementi chimici",
      "ricordare simboli della tavola periodica"
    ],
    "lines": [
      "Comincia dalle famiglie. Indovinare le singole caselle è la versione più costosa del gioco della tombola.",
      "Il simbolo del sodio è Na. Non provare a protestare con l'italiano: la firma era già in latino.",
      "Idrogeno in alto a sinistra non è «alcalino molto piccolo». È uno che si è seduto lì per conto suo.",
      "Metti per iscritto i simboli che scambi davvero. Quelli che sai non hanno bisogno dell'ennesima tournée.",
      "Quando trovi Fe, pensa al ferro; quando trovi una parentesi storta, pensa che ti tocca ricopiarla.",
      "La tavola è organizzata per numero atomico, non per quanto difficile è pronunciare la parola.",
      "Sulla posizione dell'elio siamo tutti d'accordo: in cima ai gas nobili. Sull'imitazione della vocina, per favore, no.",
      "Studia dieci simboli alla volta e usali nelle formule. Un cartellone grande rimane muto se tu gli passi davanti."
    ]
  },
  {
    "id": "f6h_wz_frazioni_compiti",
    "aliases": [
      "frazioni a scuola",
      "non capisco le frazioni",
      "studiare calcolo con frazioni"
    ],
    "lines": [
      "Il denominatore dice in quante parti uguali hai diviso, il numeratore quante ne prendi. Il resto della pizza è un problema di convivenza.",
      "Non confrontare un terzo e un quinto guardando chi ha il numero più grosso sotto. A tavola un terzo ti conviene.",
      "Se sommi metà e metà, non ottieni due quarti. Ottieni l'intera torta e un valido motivo per nasconderti.",
      "Per sommare quantità espresse in fette diverse, prima rendi uguali le fette. Il coltello può essere anche solo mentale.",
      "Semplificare vuol dire dividere sopra e sotto per lo stesso numero. Non vuol dire cancellare quello che ti dà fastidio.",
      "Un esempio con mele, uno con una misura e poi l'esercizio del libro. Non trasformiamo tutta la matematica in una pizzeria.",
      "Il reciproco scambia numeratore e denominatore. Lo zero non fa carte false per mettersi di sotto.",
      "Anche una frazione può essere più grande di uno. Sette quarti non chiedono il permesso al primo intero."
    ]
  },
  {
    "id": "f6h_wz_geometria_disegno",
    "aliases": [
      "disegno di geometria",
      "capire una figura geometrica",
      "figure geometria compiti"
    ],
    "lines": [
      "Prima fai uno schizzo libero. Il righello entra dopo, quando sappiamo da che parte deve stare il triangolo.",
      "Segna sul disegno ciò che conosci e ciò che cerchi. Basta una lettera, non una confessione in quattro capitoli.",
      "Se il problema non dice che due lati sono uguali, non li sposare perché sul foglio si somigliano.",
      "Per trovare l'area, ragiona sui pezzi che potresti spostare. Non trascinare il compagno di banco a fare il rettangolo.",
      "Il perimetro è la passeggiata intorno, l'area è dove hai messo il tappeto. Non comprare lana per il marciapiede.",
      "Se il disegno non è in scala, vale quello che leggi nel problema. È una delle poche volte in cui dico di non fidarti dei tuoi occhi.",
      "L'angolo retto va segnato, non ottenuto inclinando la testa per avere la squadra incorporata.",
      "Confronta l'ordine di grandezza prima di consegnare. Una matita di ottocento metri avrebbe problemi a entrare nel portapenne."
    ]
  },
  {
    "id": "f6h_wz_cartina_geografia",
    "aliases": [
      "studiare cartina geografica",
      "ripassare geografia con mappe",
      "interrogazione sulle carte geografiche"
    ],
    "lines": [
      "Parti da mare, monti e fiumi più riconoscibili. Le città minori si ricordano meglio quando sanno anche loro dove abitano.",
      "Non imparare solo capitali in ordine alfabetico: il mondo ha avuto il cattivo gusto di non disporsi così.",
      "Copri le etichette della carta e prova a rimetterle. Guardarle attraverso il foglio in controluce non costituisce memoria.",
      "Le carte diverse non si contraddicono solo perché cambia il colore. Prima leggi la legenda, che è il libretto delle istruzioni.",
      "Distingui confine, costa e fiume. Una linea blu che sfocia in mare non è uno Stato molto magro.",
      "Quando cambia la scala, uno stesso centimetro racconta distanze diverse. Il dito non ha cambiato velocità.",
      "Disegna uno schema a memoria e controlla i due errori grossi. Il profilo dell'Italia può anche sembrare uno stivale usato.",
      "I punti cardinali vanno orientati sulla mappa. Non sempre quello che sta lassù è il nord: a volte è solo la spillatrice."
    ]
  },
  {
    "id": "f6h_wz_esposizione_classe",
    "aliases": [
      "presentare un lavoro a scuola",
      "esposizione davanti alla classe",
      "presentazione orale in classe"
    ],
    "lines": [
      "Hai bisogno di un filo, non di un copione da recitare col terrore di perdere una virgola.",
      "Apri con la cosa più interessante, non con i tuoi ringraziamenti al fatto che ti lasciano parlare.",
      "Una diapositiva con tre idee è un aiuto. Una con dieci righe è un secondo pubblico che ti legge contro.",
      "Prova davanti a qualcuno che possa chiederti «in che senso?». Il peluche è gentile, ma non sa fare verifica incrociata.",
      "Se inciampi, torna all'ultimo punto chiaro e vai avanti. Non c'è il replay obbligatorio per l'intera classe.",
      "Puoi avere una scheda con tre parole. Io ne userei quattro, ma sulla quarta scriverei «pausa».",
      "Mostra prima l'oggetto e poi spiegalo. Vederlo uscire dopo otto minuti è un colpo di scena che non ti serve.",
      "Non fissare sempre la stessa persona: dopo un po' penserà che l'interrogato è lui."
    ]
  },
  {
    "id": "f6h_wz_laboratorio_vetrino",
    "aliases": [
      "vetrino microscopio scuola",
      "guardare vetrino al microscopio",
      "usare microscopio in laboratorio scolastico"
    ],
    "lines": [
      "Comincia dall'ingrandimento più basso. È difficile trovare una goccia cercando direttamente il ritratto di un suo abitante.",
      "Controlla se stai mettendo a fuoco il campione o un granello sopra. Il granello può essere molto convincente, ma non è una cellula.",
      "Tocca il vetrino dai bordi. L'impronta gigante che compare in laboratorio di solito non è un organismo appena scoperto.",
      "Se non vedi niente, controlla prima luce e posizione. Imprecare con un oculare davanti è fatica invisibile.",
      "Disegna quello che vedi davvero e annota l'ingrandimento. Non disegnare il manuale: il manuale si ricorda già com'è fatto.",
      "Una bolla d'aria ha contorni familiari. Non assegnarle un nome latino solo perché ti guarda da vicino.",
      "Quando cambi obiettivo, segui la procedura del laboratorio. Il campione ha diritto di non finire premuto contro una lente.",
      "Per ritrovare un dettaglio, centrane prima la posizione. Tornare indietro a caso è un documentario sulle tue mani."
    ]
  },
  {
    "id": "f6h_wz_appunti_a_margine",
    "aliases": [
      "prendere appunti a scuola",
      "appunti a margine",
      "migliorare appunti delle lezioni"
    ],
    "lines": [
      "Scrivi una domanda accanto al punto che non capisci. Il punto interrogativo è breve ma non dovrebbe andare in giro da solo.",
      "Se stai copiando ogni parola, prova a lasciare una riga di spazio e riassumere quando il docente cambia argomento.",
      "Metti un esempio vicino alla regola. A rileggerli separati, il giovedì sembreranno due conoscenze che non si salutano.",
      "Una sigla va bene finché ti ricordi cosa vuol dire. «C.G.» non dovrebbe trasformarsi nella principale indagine del ripasso.",
      "Tieni a lato le parole chiave e a fondo pagina due righe di sintesi. La calligrafia può riprendere a respirare.",
      "Rileggi gli appunti prima che la lezione diventi archeologia. Basta il tempo di distinguere una freccia da un fulmine.",
      "Il colore può separare temi diversi. Usarne cinque nella stessa parola te la rende solo più costosa.",
      "Quando lasci un buco, scrivi perché. Fa differenza tra «non sentito» e «non ho capito se un elefante potesse davvero farlo»."
    ]
  },
  {
    "id": "f6h_wz_copia_e_fonti",
    "aliases": [
      "citare le fonti della ricerca",
      "fonti ricerca scolastica",
      "come scrivere bibliografia del compito"
    ],
    "lines": [
      "Segna subito autore e titolo di ciò che usi. Cercare una pagina ricordando soltanto che era bianca è lavoro da fantasma.",
      "Se hai usato una frase esatta, metti le virgolette e indica la fonte. Cambiare la virgola non la rende figlia tua.",
      "La fonte conta di più quando sostiene davvero il passaggio, non quando è il primo risultato col titolo più deciso.",
      "Data di pubblicazione e data in cui hai consultato una pagina non sono la stessa cosa. Lo dice il calendario; io per una volta concordo.",
      "Generalmente un collegamento da solo non basta: il giorno che cambia indirizzo ti rimane almeno il nome del lavoro.",
      "Puoi parafrasare, ma attribuisci l'idea. Non le cambiare vestito per farla passare dal tornello di famiglia.",
      "Il tuo ragionamento può stare tra le fonti. Non deve cercare una citazione per dimostrare di avere voce.",
      "Non mi basta «letto su Internet». È come citare una fetta di città invece del panettiere."
    ]
  },
  {
    "id": "f6h_wz_ricreazione_pioggia",
    "aliases": [
      "ricreazione quando piove",
      "intervallo scolastico in classe",
      "giochi ricreazione al chiuso"
    ],
    "lines": [
      "Un gioco a squadre basta che faccia muovere idee, non sedie. Le sedie si muoveranno da sole quando suona.",
      "Fate un passa-parola di parole disegnate. L'ultimo deve spiegare com'è passato un ombrello a diventare una giraffa.",
      "Potete inventare un quiz in tre domande con temi scelti da chi non ha ancora parlato. Scegliere sempre calcio non è alternanza.",
      "Se viene voglia di correre nei corridoi, scegliete piuttosto un gioco da tavolo. Il corridoio ci tiene alla propria carreggiata.",
      "Una sfida di carta con un foglio e una matita costa poco finché nessuno fonda una compagnia aerea.",
      "Se c'è chi preferisce leggere o stare per conto suo, lasciategli spazio. Non tutte le pause devono avere una giuria.",
      "Raccontate una storia a turno: una frase ciascuno, massimo due colpi di scena. Diciamo che il bidello aveva già un bell'inizio.",
      "Anche parlare del niente è un'attività legittima. Io ci ho fatto un profilo professionale."
    ]
  },
  {
    "id": "f6h_wz_museo_scolastico",
    "aliases": [
      "gita scolastica al museo",
      "preparare visita museo con classe",
      "museo con la scuola"
    ],
    "lines": [
      "Scegli una cosa che vuoi capire prima di entrare. Così uscirai con qualcosa di più di «c'erano tante teche».",
      "Prendi nota di un dettaglio insolito, anche se non è il pezzo famoso. Nessuno ha imposto alla curiosità di fare la fila centrale.",
      "Leggi prima la didascalia breve. Se hai ancora voglia, torna per quella lunga: il vaso non va via da solo.",
      "Se l'oggetto era usato ogni giorno, prova a immaginare chi l'ha pulito. La storia ricorda volentieri chi l'ha commissionato; chi lo spolverava raramente.",
      "Riduci le foto a quelle consentite che ti servono davvero. Una galleria di targhe sfocate non è un ricordo immersivo.",
      "Chiedi cos'è stato restaurato e perché. È l'unico posto dove una riga rovinata può diventare la parte più interessante.",
      "Quando fate la relazione, distinguete «ho visto» da «mi hanno raccontato». Il quadro non può testimoniare per la guida.",
      "Non fermare la fila davanti alla mappa delle uscite. Impara qualcosa, ma lascia scampo anche al compagno dietro."
    ]
  },
  {
    "id": "f6h_wz_film_muto",
    "aliases": [
      "film muto da vedere",
      "perché il cinema muto non parlava",
      "guardare il cinema muto"
    ],
    "lines": [
      "Guarda cosa fa l'attore con le mani prima di cercare il dialogo. A volte «ti detesto» occupa un dito.",
      "Muto non significa senza musica. Significa che il cattivo non poteva rovinare l'ingresso spiegando i propri sentimenti.",
      "I cartelli tra le scene non sono un guasto ai sottotitoli. Ogni tanto il film ti passa un biglietto.",
      "Quando uno cade in un film muto, non è la sonora che rende buffo il momento. È il secondo prima, quando crede ancora di cavarsela.",
      "Non usare la velocità come criterio: certe copie scorrono troppo in fretta. Non tutti correvano verso l'ascensore.",
      "Prova a riguardare un dialogo moderno senza audio. Capisci subito chi recita e chi ha soltanto una sedia interessante.",
      "Un musicista può accompagnare la stessa scena con allegria o minaccia. Il muro in bianco e nero se la cava in entrambi i turni.",
      "Non tutto il cinema muto esagera i gesti. A volte basta che una persona non si volti quando dovrebbe."
    ]
  },
  {
    "id": "f6h_wz_finale_aperto",
    "aliases": [
      "finale del film aperto",
      "perché non spiegano il finale",
      "capire il finale aperto"
    ],
    "lines": [
      "Un finale può lasciare aperto un fatto e chiudere una scelta. Se il detective resta solo, la porta può anche rimanere spalancata.",
      "Prima cerca cosa è cambiato per il personaggio. Non serve avere il numero di targa del futuro.",
      "Le interpretazioni si confrontano guardando gli indizi, non votando chi ha scritto il commento più arrabbiato.",
      "Se due letture spiegano quasi tutto, tienile entrambe. È l'unico condominio dove ti conviene avere due versioni nello stesso piano.",
      "Un finale aperto può essere riuscito o pigro. La differenza è se ci sono tracce da seguire o soltanto una porta senza muro.",
      "Un rumore fuori campo non è automaticamente un sequel. Potrebbe essere il vicino che mette a posto il senso del film.",
      "A volte la risposta è saperti lasciare due ipotesi e non servirtene un'altra bollente alle due di notte.",
      "Se stai scrivendo tu, chiudi almeno un desiderio. Il pubblico non deve gestire lo sfratto di tutte le domande."
    ]
  },
  {
    "id": "f6h_wz_spoiler_film",
    "aliases": [
      "evitare spoiler del film",
      "mi hanno spoilerato il finale",
      "spoiler serie"
    ],
    "lines": [
      "Per parlarne con chi non l'ha visto, descrivi il genere. «È un giallo» è utile; «che peccato per il maggiordomo» è già sabotaggio.",
      "Se conosci già l'esito, guarda come ti ci porta. La strada non sparisce perché hai letto il cartello della destinazione.",
      "Non rispondere «non è uno spoiler» dieci secondi dopo averlo fatto. Non è così che funziona il controllo del danno.",
      "Anche il tono svela cose. Fare una faccia da funerale quando compare il cane non è silenzio neutrale.",
      "Se qualcuno non vuole anticipazioni, chiedi quale episodio ha visto. Non imporgli un esame orale sul trailer.",
      "Il titolo di una recensione dovrebbe fermarsi prima dell'esito. Altrimenti la prima vittima è il pubblico.",
      "Tutto il gruppo può sopravvivere a una recensione senza trama. In compenso la trama potrebbe finalmente sopravvivere al gruppo.",
      "Se uno spoiler gira da vent'anni, chiedi lo stesso. Nessuno nasce col finale di un film in cartella clinica."
    ]
  },
  {
    "id": "f6h_wz_fumetto_vignette",
    "aliases": [
      "ordine vignette fumetto",
      "leggere le vignette",
      "balloon del fumetto"
    ],
    "lines": [
      "Guarda l'ordine dei balloon e la posizione delle figure. Se due personaggi iniziano a rispondere al passato, forse stai seguendo la riga sbagliata.",
      "La coda del fumetto indica chi parla. Se punta a una scopa, o hai una trama promettente o stai saltando qualcuno.",
      "Il vuoto tra due vignette fa lavorare il lettore. Non è uno spazio sprecato, salvo che ci metti il prezzo di copertina.",
      "Un campo largo fa vedere dove sei; il dettaglio dice dove guardare. Non alzare altre tre frecce a forma di narice.",
      "Una pagina silenziosa e una vuota non sono la stessa cosa. A fine stampa la seconda costa lo stesso, però.",
      "Quando inventi il tuo fumetto, disegna prima il percorso dell'occhio. Le battute non dovrebbero fare la coda da sole.",
      "Le parole nel disegno non devono spiegare ciò che si vede benissimo: il gatto cade già da sei centimetri.",
      "Un buon cambio di pagina può interrompere giusto prima della risposta. Dicono che lo faccio anch'io, ma non ho ancora trovato il girapagina."
    ]
  },
  {
    "id": "f6h_wz_manga_verso",
    "aliases": [
      "da che parte si legge il manga",
      "verso lettura manga",
      "manga al contrario"
    ],
    "lines": [
      "Molti manga mantengono l'ordine da destra verso sinistra. Controlla l'edizione: a sbagliare può essere la tua abitudine, non il volume.",
      "Se cominci dalla fine, una confessione sembrerà prima un saluto e poi un delitto. Non è la struttura che cercavi.",
      "Talvolta la copertina opposta ha proprio un avviso. È il libro che ha provato a rimproverarti in anticipo.",
      "Le singole frasi tradotte si leggono normalmente; è l'ordine della pagina che cambia. Non invertire le parole come un incantesimo.",
      "Prova una pagina semplice e segui le reazioni. Quando risposte e domande tornano d'accordo, il verso è quello.",
      "Chi disegna può usare l'intera pagina come sorpresa. Girarla al contrario è scartare il regalo aprendo dal fondo.",
      "Se l'editore ha ribaltato le pagine, sarà diversa da una stampa con verso originale. Fai caso alle istruzioni prima di accusare l'autore.",
      "Non ti daranno una multa per la prima pagina sbagliata. In compenso puoi spoilerarti da solo, con grandissima autonomia."
    ]
  },
  {
    "id": "f6h_wz_videogiochi_furtivi",
    "aliases": [
      "livello stealth nel videogioco",
      "gioco di furtività",
      "passare inosservato nel videogioco"
    ],
    "lines": [
      "Aspetta due giri e osserva lo schema delle guardie. La loro memoria è corta, ma tu non sei obbligato a farne una gara.",
      "Prima trova il prossimo riparo, poi muoviti. In mezzo al cortile ogni pianta sembra troppo lontana.",
      "Il rumore conta anche quando il personaggio è fuori vista. Un vaso a terra è l'influencer delle guardie.",
      "Se il gioco ha indicatori di attenzione, prova a usarli per capire la distanza, non per collezionare triangoli rossi.",
      "Decidi se vuoi arrivare o ottenere il bonus senza allarme. Sono due imprese diverse; una delle due in genere ti fa rifare tutto.",
      "Il trucco è non confondere «non mi hanno ancora visto» con «non potevano vedermi». Il primo si dichiara alla fine.",
      "Se c'è una deviazione lenta ma tranquilla, usala. Non hai un appuntamento dal dentista al semaforo del livello.",
      "Quando sbagli, scopri cosa ti ha tradito: luce, suono o una guardia che non avevi contato. Imprecare è l'analisi qualitativa, non la causa."
    ]
  },
  {
    "id": "f6h_wz_videogiochi_dialoghi",
    "aliases": [
      "opzioni di dialogo nei videogiochi",
      "scelte dialogo gioco di ruolo",
      "dialoghi a scelta multipla videogioco"
    ],
    "lines": [
      "Seleziona in base all'intento, non solo alla frase più corta. A volte «vai pure» è un saluto; a volte è l'inizio di una guerra civile nel villaggio.",
      "Non ricaricare per ogni risposta imperfetta. Un personaggio può anche avere una vita non ottimizzata per il tuo foglio di calcolo.",
      "Prima ascolta fino in fondo. Il tasto per saltare serve soprattutto a scoprire che l'opzione corretta era stata detta mentre lo premevi.",
      "Se devi scegliere tra sincerità e vantaggio immediato, decidi come ragiona il tuo personaggio. Il mercante non ti rilascerà una valutazione morale.",
      "Un simbolo di tono può aiutare; non leggere però «sarcastico» come «nessuna conseguenza». Io campo dimostrando il contrario.",
      "Rileggi gli obiettivi se il dialogo ne apre due. Un incarico accettato è già lavoro; non accoglierlo con le fanfare.",
      "Se una risposta richiede una competenza, può cambiare davvero quello che sai dire. La cravatta dell'eroe non dà automaticamente Persuasione.",
      "La risposta che fa ridere non è sempre la migliore per farsi aprire la porta, ma almeno avrai una storia da raccontare in corridoio."
    ]
  },
  {
    "id": "f6h_wz_puzzle_avventura_grafica",
    "aliases": [
      "enigma avventura punta e clicca",
      "combinare oggetti avventura grafica",
      "bloccato puzzle punta e clicca"
    ],
    "lines": [
      "Riguarda il diario e cosa hai provato. Se inizi a combinare tutto con tutto, il secchio approva e il giocatore no.",
      "Esamina gli oggetti prima di usarli: un cucchiaio piegato può essere un indizio, non un giudizio sul ristorante.",
      "Quando una stanza non serve a niente di evidente, prova a tornarci dopo un dialogo. Alcuni personaggi aprono la bocca solo al secondo giro, come me.",
      "Tieni distinti l'ostacolo e il meccanismo. La chiave che manca non è sempre la porta che stai guardando.",
      "Se trovi tre simboli simili, chiediti dove li hai già visti nell'ambientazione. Il menu Impostazioni in genere è innocente.",
      "Prendi una pausa prima di cercare una guida. Il tuo prossimo tentativo non deve per forza avere lo stesso sapore di disperazione.",
      "Una soluzione buona sembra assurda finché trovi il dettaglio che la rende inevitabile. Le peggiori restano assurde anche dopo i titoli.",
      "Se la descrizione di un oggetto insiste su un materiale o su una forma, quello è un sospetto ragionevole. Il narratore non ha parenti rappresentanti di cucchiai."
    ]
  },
  {
    "id": "f6h_wz_dungeon_master_tavolo",
    "aliases": [
      "fare da master a un gdr",
      "condurre gioco di ruolo al tavolo",
      "prima volta dungeon master"
    ],
    "lines": [
      "Prepara una situazione, non la frase che i giocatori devono dire. È sorprendente quanto insista a parlare la gente quando il personaggio è suo.",
      "Dai a ogni ostacolo almeno due approcci sensati. «Fate esattamente come ho scritto» è un regolamento di assemblea, non una grotta.",
      "Segna nomi e conseguenze importanti mentre giocate. Il locandiere cambia accento; non dovrebbe cambiare anche indirizzo a ogni visita.",
      "Chiedi cosa vogliono ottenere prima di chiedere il dado. A volte vogliono solo aprire la finestra, non sfidare il vento.",
      "Quando spieghi le regole, usane una per volta. Le altre possono restare in attesa con me.",
      "Se improvvisi un nome, tienilo. I giocatori ricorderanno il mercante inventato cinque secondi fa molto meglio del duca preparato per tre giorni.",
      "Provare paura finta insieme funziona se tutti sono d'accordo sui limiti veri. Prima parlate di quelli, poi apriamo la tomba.",
      "Dopo la serata chiedi cosa avrebbero voluto esplorare di più. Quel gatto che tu pensavi ornamentale ha forse una carriera imminente."
    ]
  },
  {
    "id": "f6h_wz_cosplayer_elmo",
    "aliases": [
      "elmo cosplay costume",
      "costruire elmo cosplay",
      "fare elmo per il costume"
    ],
    "lines": [
      "Prova prima una sagoma di carta: se non passi dalla porta da lì, la versione eroica non ti darà più spazio.",
      "Controlla visuale, respiro e indossabilità. Avere l'espressione giusta non serve se vedi solo l'interno del naso.",
      "Una giunzione stabile vale più di un fregio incredibile che parti regalando al pavimento.",
      "Usalo qualche minuto in casa prima di portarlo in fiera. Doversi sfilare tutto per bere è un'informazione da ottenere prima.",
      "Se il modello ha antenne enormi, pensa a come trasportarlo separato. Il bus non è il tuo arco di trionfo.",
      "Le foto sembrano chiedere dettagli vistosi; il collo chiede leggerezza. È in genere il collo a seguire l'evento fino alla fine.",
      "Per dipingerlo, prova colore e finitura su un ritaglio. Certe vernici chiamano «metallizzato» tutto ciò che sta tra un cucchiaio e uno stagno.",
      "Non coprire i fori per rifinire l'aspetto. La convenzione più importante è poter togliere il casco prima che sia lui a toglierti la voglia."
    ]
  },
  {
    "id": "f6h_wz_mostro_creativo",
    "aliases": [
      "inventare un mostro originale",
      "creare creatura per una storia",
      "idea mostro per racconto"
    ],
    "lines": [
      "Prima decidi che cosa gli manca. Dieci occhi sono un aspetto; non poter chiudere nemmeno uno è una storia.",
      "Dagli un'abitudine che gli eroi possano osservare. Non ogni incontro deve finire con una didascalia di zoologia.",
      "Una creatura può fare paura perché occupa tutto lo spazio, o perché riesce a stare dove non dovrebbe. Il soffitto ringrazio se non me lo spieghi.",
      "Dove dorme quando nessuno lo insegue? Se rispondi «sul tram» hai già più carattere di un'altra serie di zanne.",
      "Gli indizi che precedono il mostro non devono tutti sembrare graffi. A volte basta che le luci si spengano tutte tranne una.",
      "Una debolezza ricorrente lega meglio i pezzi di una parola magica spuntata nella pagina finale.",
      "Dagli un limite coerente. Potrei temere il tuo mostro, ma non ho intenzione di temere contemporaneamente tutte le cose che fa in un minuto.",
      "Se ti viene in mente un drago, non vietartelo: chiediti quale lavoro farebbe se nemmeno lui volesse passare tutto il giorno a fare il drago."
    ]
  },
  {
    "id": "f6h_wz_oggetto_magico_inutile",
    "aliases": [
      "oggetto magico inutile",
      "artefatto comico per un racconto",
      "inventare un oggetto magico assurdo"
    ],
    "lines": [
      "Un compasso che punta sempre al miglior posto da cui lamentarsi. Non indica il nord, ma riconosce le persone.",
      "Una tazza che riempie da sola quella accanto. È magica, discreta e non capisce la proprietà privata.",
      "Una chiave che apre soltanto le porte già aperte. I venditori giurano che ha tassi di riuscita altissimi.",
      "Una matita che prevede ciò che cancellerai. Ho comprato la gomma separatamente e non mi sono più fidato di nessuna delle due.",
      "Un mantello che ti rende visibile soltanto quando servirebbe una mano. Si presta raramente.",
      "Un cuscino che dà buoni consigli, purché tu abbassi la testa e non risponda.",
      "Una torcia che fa vedere chiaramente quanto è grande il buio. Ha vinto il premio innovazione senza trovare l'interruttore.",
      "Uno specchio che mostra il lato migliore della stanza. Tu non ne fai necessariamente parte, tienilo presente."
    ]
  },
  {
    "id": "f6h_wz_finale_storia_breve",
    "aliases": [
      "finale per un racconto breve",
      "chiudere una storia corta",
      "trovare un finale a un racconto"
    ],
    "lines": [
      "Chiudi la domanda che faceva muovere il personaggio. Le altre possono sopravvivere, non devono tutte andare a processo.",
      "Se l'ultima frase spiega tutte le precedenti, prova a cancellarla. A volte il lettore sa già perché quella sedia è vuota.",
      "Non mettere in mano al protagonista uno strumento mai visto prima. Un apriscatole comparso al funerale ha per forza un altro romanzo dietro.",
      "Un buon finale può richiamare l'inizio con un cambiamento piccolo e visibile. Non deve ripetere l'inizio a volume più alto.",
      "Prima chiedi «cosa capisce il lettore in più adesso?», poi chiedi «gli serviva?». Anche i colpi di scena hanno un bagaglio massimo.",
      "Prova una chiusura con un'azione e una con una frase. Se la seconda sembra il riassunto dell'insegnante, la prima ha vinto.",
      "Il finale triste non è automaticamente profondo. La profondità è quando ti accorgi che poteva andare diversamente.",
      "Tieni la frase che regge una rilettura. Il privilegio di una storia breve è non aver bisogno di una visita guidata all'uscita."
    ]
  },
  {
    "id": "f6h_wz_fantascienza_primo_contatto",
    "aliases": [
      "storia di primo contatto alieno",
      "come scrivere il primo incontro con alieni",
      "racconto contatto extraterrestre"
    ],
    "lines": [
      "Il primo problema non è dire «veniamo in pace». È scoprire che non sanno dove comincia una frase.",
      "Lascia incontrare due curiosità, non due enciclopedie. Un oggetto che entrambi scambiano per un regalo fa già mezza trama.",
      "Immagina che il silenzio per loro sia educazione. L'umano che insiste con la terza domanda è già la minaccia principale.",
      "Prima della lingua pensa a che cosa percepiscono. Un manifesto gigante è inutile se loro leggono la temperatura.",
      "Un contatto plausibile ha esitazioni. Non hanno fatto tutto quel viaggio per firmare un modulo nello stesso pomeriggio.",
      "Il fraintendimento funziona se entrambe le parti hanno buoni motivi. Ridere soltanto dell'alieno è scegliere il compito più corto.",
      "Fai cambiare qualcosa sulla Terra oltre alle notizie. Anche soltanto una persona che comincia a tenere accesa la luce in un altro modo.",
      "Non dare subito una lingua comune al gruppo se la storia parla di imparare a comunicare. Finiresti a girare un documentario su una riunione riuscita."
    ]
  },
  {
    "id": "f6h_wz_robot_storia_sentimenti",
    "aliases": [
      "robot che prova emozioni",
      "storia robot emozioni",
      "scrivere robot con sentimenti"
    ],
    "lines": [
      "Non basta fargli domandare se è umano. Fagli fare una scelta che non riesce a spiegarsi nemmeno dopo averla fatta.",
      "Un robot può sapere che è triste senza sapere che cosa farsene. Gli umani hanno avuto secoli di vantaggio e non mi pare siano molto avanti.",
      "Quando prova nostalgia, mostra un'abitudine che conserva senza riconoscerla come tale. Una lampada accesa la sera vale tre manuali.",
      "Se gli dai un corpo, ricorda che lo sente in modo diverso. Non deve avere un cuore in metallo per trovare rumorosa una stanza vuota.",
      "Prova a fargli desiderare qualcosa di ordinario. La libertà è un grande tema, ma anche scegliere come chiamare il cane.",
      "Un personaggio non diventa profondo perché non sa piangere. Diventa interessante se ti accorgi di quando avrebbe voluto farlo.",
      "Chiediti chi gli crede. L'altro personaggio può dargli ragione per una ragione che non è affatto quella giusta.",
      "Non renderlo umano in ogni aspetto. Altrimenti la domanda difficile sul robot finisce con «serviva un attore con il costume»."
    ]
  },
  {
    "id": "f6h_wz_biblioteca_labirinto",
    "aliases": [
      "biblioteca labirinto racconto",
      "inventare biblioteca infinita",
      "ambientare storia in biblioteca misteriosa"
    ],
    "lines": [
      "Una stanza per le opere non finite, occupata soprattutto da personaggi che aspettano di essere introdotti.",
      "Tutti i cataloghi sono precisi, ma descrivono l'edificio prima dell'ultima scelta di chi è entrato.",
      "Le pareti non si spostano quando dormi: è la numerazione che smette di sentirsi responsabile.",
      "Il lettore non dovrebbe poter risolvere tutto ignorando i libri. Questo è un labirinto con una specializzazione.",
      "Metti un posto dove si può tornare sempre, poi lascia a chi entra la scelta di scoprire perché. Senza quella certezza ogni corridoio vale l'altro.",
      "Per reggere una scena ti basta un rumore riconoscibile che ritorna altrove. Un carrello in lontananza fa più paura se non si muove mai.",
      "Uno scaffale contiene tutte le biografie della stessa persona. Nessuna inizia dallo stesso giorno.",
      "La biblioteca può chiedere un segnalibro in cambio della via d'uscita. Il guaio è capire in quale storia devi lasciarlo."
    ]
  },
  {
    "id": "f6h_wz_marionetta_personaggio",
    "aliases": [
      "creare personaggio marionetta",
      "racconto marionetta parlante",
      "burattino in una storia"
    ],
    "lines": [
      "Dagli un gesto che il burattinaio non gli ha insegnato. Il pubblico lo riconoscerà prima del proprietario.",
      "Se i fili sono visibili, non renderli solo un simbolo. Fai sì che si impiglino in qualcosa che il personaggio vuole tenere.",
      "Può sognare di essere libero o semplicemente di avere un'altra mano. Magari la prima gli interessa solo dopo aver trovato il guanto.",
      "Una marionetta in scena può sapere più di chi la muove. È più credibile se lo dimostra una volta e la volta dopo si sbaglia.",
      "Quando smette di parlare, fa' che il lettore possa dire cosa gli manca: voce, pubblico, o coraggio.",
      "Non deve diventare sempre una persona vera. Può decidere che è più interessante essere l'unica marionetta che paga il biglietto.",
      "Il primo conflitto può nascere da una caduta che il pubblico crede prevista. Da lì vediamo chi chiede scusa a chi.",
      "Per distinguerla da un burattino, guarda come si muove. I fili hanno il cattivo gusto di lasciare una firma narrativa."
    ]
  },
  {
    "id": "f6h_wz_torneo_di_indovinelli",
    "aliases": [
      "inventare torneo di indovinelli",
      "indovinelli per torneo narrativo",
      "gara enigmi per storia"
    ],
    "lines": [
      "Dai una regola chiara prima del primo enigma. Il premio può essere incerto; la punteggiatura della domanda non dovrebbe esserlo.",
      "Prova ogni soluzione su qualcuno che non conosce la tua risposta. La frase «era ovvio» raramente è una prova.",
      "Alterna indizi di osservazione e di logica. Se tutti risolvono anagrammi, non è un torneo: è un club rimasto chiuso nella stessa stanza.",
      "Un pareggio può valere una scelta più interessante di una domanda ancora più difficile.",
      "Rendi possibile tentare e sbagliare senza far uscire subito dal gioco. Non è educato far alzare tutta la platea alla prima lettera.",
      "Un avversario bravo può spiegare il proprio ragionamento e usare male un indizio. È più credibile dell'avversario che indovina ascoltando il tuo sospiro.",
      "Se l'enigma svela un fatto della storia, prepara almeno un altro modo per scoprirlo. Non lasciare il destino del regno a una consonante.",
      "L'ultima soluzione può essere semplice. La fatica dovrebbe venire dal guardare bene, non dal numero di sillabe della chiave."
    ]
  },
  {
    "id": "f6h_wz_nome_band_immaginaria",
    "aliases": [
      "inventare nome band nel racconto",
      "nomi per gruppo musicale immaginario",
      "battezzare band fittizia"
    ],
    "lines": [
      "«I Portieri dell'Eco»: cover involontarie di tutto quello che avete sentito il giorno prima.",
      "«Orario Provvisorio» è un nome con già pronto il motivo per cui non pubblicano il calendario.",
      "«La Forma del Filo» fa pensare a un gruppo che non sa se si è formato o è stato assemblato.",
      "Evita un nome che devi dettare tre volte. La quarta il pubblico avrà già iniziato un'altra band.",
      "Prima decidi come parla il gruppo al suo pubblico. La stessa parola suona diversamente se la scrive una cantautrice o un batterista senza sedia.",
      "«Buio al Bis» è perfetto per una band che voleva suonare poco e ha scelto il nome come contratto.",
      "«Consegna in Ritardo» è nome e avviso contemporaneamente. L'ufficio marketing può tornare a dormire.",
      "Se nel racconto altri lo storpiano, fallo apposta. Il nome che resta è quello che ti urlano da fondo sala."
    ]
  },
  {
    "id": "f6h_wz_palinsesto_radio_intruso",
    "aliases": [
      "ideare radio immaginaria",
      "creare stazione radio fittizia",
      "radio misteriosa in un racconto"
    ],
    "lines": [
      "Una radio che dà il meteo dei posti da cui sono appena partiti. Popolare soprattutto tra chi si pente.",
      "Un programma notturno riceve soltanto chiamate da cabine telefoniche che di giorno non esistono.",
      "Le notizie riportano con grave precisione gli oggetti ritrovati nelle tasche del conduttore.",
      "Il segnale resta uguale ma le canzoni cambiano pronome. È il primo problema che può sentire l'ascoltatore da casa.",
      "Una frequenza annuncia partenze di autobus con vent'anni d'anticipo. Non è detto che questo migliori il servizio.",
      "Prima di spiegare la stazione, falle fare una cosa giusta e una appena storta. Il dubbio ha bisogno di qualcosa a cui aggrapparsi.",
      "Una voce può sembrare speciale perché non fa mai la battuta che gli altri si aspettano. Non darle per forza l'eco del magazzino.",
      "Il programma si chiama «Quando restano le luci» e termina col rumore di tutte le finestre aperte assieme."
    ]
  },
  {
    "id": "f6h_wz_manifesto_film_finto",
    "aliases": [
      "poster per film inventato",
      "manifesto cinema film finto",
      "disegnare locandina film immaginario"
    ],
    "lines": [
      "Mostra la contraddizione più riconoscibile in una sola immagine. Cinque facce preoccupate non spiegano perché dovrei esserlo anch'io.",
      "Metti titolo e immagine in sintonia. Se il titolo urla «mare», il dettaglio riflesso magari può raccontare il resto.",
      "Indica una sola cosa in primo piano. Una locandina senza gerarchia è una folla che ti chiede il biglietto.",
      "Non serve inserire tutti i personaggi. L'amico che appare soltanto in ascensore può riposarsi dai colori dell'epica.",
      "Prova a leggerla in piccolo. Se il titolo svanisce, il poster esiste solo per chi vive appiccicato alla fermata.",
      "Il sottotitolo può dare tono, non il riassunto del film. Se devi aggiungere «in realtà», hai già raccontato troppo.",
      "Un manifesto noir ha ombre con una ragione. Se non vedi nulla, è una bolletta e non una scelta estetica.",
      "Pochi colori leggibili ti danno controllo. Il rosa fosforescente può essere una firma o una chiamata di soccorso: decidi prima."
    ]
  },
  {
    "id": "f6h_wz_museo_oggetti_inventati",
    "aliases": [
      "creare museo di oggetti immaginari",
      "museo fittizio assurdo",
      "inventare reperti per un museo"
    ],
    "lines": [
      "«La maniglia dell'ultima porta richiusa senza far rumore». Prestito temporaneo di chi cercava di non svegliare nessuno.",
      "«Prima versione della matita che si offre volontaria». Non fu prodotta perché nessuno volle temperarla.",
      "La didascalia migliore spiega perché vale la pena fermarsi, non soltanto quanto è lunga l'ombra del cucchiaio.",
      "Un museo degli oggetti finti può avere un curatore che rifiuta tutto ciò che funziona. Altrimenti alcune invenzioni potrebbero scappare a lavorare.",
      "Esponi una cosa piccola come se avesse cambiato un paese. Il lettore scoprirà dopo se ha cambiato soltanto un cassetto.",
      "Metti una teca vuota con un motivo concreto: «tolto per paura che riconoscesse il proprietario».",
      "Chiudi il percorso con un oggetto normale senza dirlo. Una sedia qualunque guadagna molto dopo otto stanze di mobili sospetti.",
      "L'audioguida può odiare un reperto specifico. È una scorciatoia per mostrarci che qualcuno qui dentro ha memoria."
    ]
  },
  {
    "id": "f6h_wz_diario_viaggio_fantastico",
    "aliases": [
      "scrivere diario di viaggio fantastico",
      "diario di viaggio inventato",
      "pagina di diario da un luogo immaginario"
    ],
    "lines": [
      "Parti da ciò che disturba il viaggiatore. Nessuno registra il numero di passi quando la strada lo chiama per nome.",
      "Fagli segnare un prezzo e una misura. «Quattro scalini per una mela» ha più mondo di un'intera pagina di meraviglie.",
      "Il quotidiano cambia anche in un posto strano. Una persona annota come si dorme prima di annotare come si conquista il regno.",
      "Non descrivere tutto con stupore. Dopo sette giorni perfino una fontana che sale comincia a perdere pubblico.",
      "Metti un giorno con poca scrittura. Il viaggio non deve soffrire ogni volta che il diario manca un appuntamento.",
      "Una voce sincera può confessare di essersi sbagliata il giorno prima. È più raro e utile di un'altra rosa dei venti.",
      "Dove manca una mappa, il narratore può usare la memoria di un odore o di un rumore. È il suo viaggio, non una gara di cartografia.",
      "Fai fare un incontro normale in un posto impossibile. Il custode che vuole andare a cena somiglia molto più a una persona di un'altra profezia."
    ]
  },
  {
    "id": "f6h_wz_falso_dizionario",
    "aliases": [
      "inventare parole per dizionario immaginario",
      "falso dizionario comico",
      "parole inventate con definizione"
    ],
    "lines": [
      "«Svegliodoro»: minuto che sembra preziosissimo ma esiste soltanto tra due pressioni sulla sveglia.",
      "«Antisaluto»: frase usata per andarsene che riapre la conversazione da tre argomenti diversi.",
      "«Sottotavola»: qualsiasi oggetto che, caduto da una sedia, diventa automaticamente di chi se ne accorge.",
      "«Saltonota»: atto di fingere che la macchia di caffè sul quaderno fosse un simbolo introdotto alla lezione precedente.",
      "«Contropausa»: intervallo in cui si parla soltanto di quando finirà l'intervallo.",
      "Una buona definizione finta dovrebbe farti riconoscere una cosa vera. Se ricorda solo un suono buffo, non le hai ancora dato un mestiere.",
      "«Garbiota»: persona che, offrendo sempre il passaggio, è diventata parte del traffico.",
      "«Spugnometria»: misurare quanto tempo può passare prima che due coinquilini notino lo stesso piatto sporco."
    ]
  },
  {
    "id": "f6h_wz_racconto_tempo_indietro",
    "aliases": [
      "racconto al contrario",
      "narrazione a ritroso",
      "storia che parte dalla fine"
    ],
    "lines": [
      "Mostrare prima l'esito non distrugge la suspense. La sposta alla domanda più educata: come siamo arrivati a fare una cosa simile?",
      "Lascia un dettaglio che cambia senso quando tornano le cause. Se non cambia niente basta leggere la storia dalla quarta pagina.",
      "Segna l'ordine con oggetti e abitudini, non soltanto con date. La cicatrice che scompare fa un lavoro dal quale il calendario si è dimesso.",
      "Non trattenere tutte le spiegazioni fino al fondo. Ogni tappa dovrebbe chiudere almeno una piccola ipotesi.",
      "Prepara la versione cronologica a margine per controllare i nessi. La puoi anche buttare dopo; io non leggerò nessuna delle due senza sedia.",
      "Una figura che all'inizio sembra colpevole può risultare sempre responsabile, ma per un motivo diverso. Non usiamo un intero libro soltanto per fare «sorpresa».",
      "Quando i capitoli vanno all'indietro, i dialoghi possono scorrere in avanti normalmente. Non aggiungere un puzzle alla cassa.",
      "La fine emotiva non deve coincidere con il primo fatto cronologico. Può coincidere con il momento in cui quella persona decide qualcosa."
    ]
  },
  {
    "id": "f6h_wz_cartella_primo_giorno",
    "aliases": [
      "zaino primo giorno di scuola",
      "cartella primo giorno",
      "cosa portare a scuola il primo giorno"
    ],
    "lines": [
      "Per il primo giorno bastano appunti, acqua e quello che la scuola ha indicato. Non è il campo base dell'Everest.",
      "Se non conosci ancora l'orario, porta un quaderno e qualche penna, non ventisei volumi per scaramanzia.",
      "Tieni il diario a portata di mano. Non aspettare il primo compito per scoprire che è sotto tutto il resto.",
      "Un sacchetto separato per l'acqua salva il quaderno. La prima lezione non dovrebbe essere diluizione.",
      "Controlla comunicazioni e orari di ingresso. Il materiale migliore serve a poco se hai raggiunto il cancello di un'altra scuola.",
      "Scrivi il nome sulle cose molto simili a quelle degli altri. Il portapenne non sa autonomamente a chi appartiene.",
      "Chiedi se ci sono indicazioni speciali prima di comprare l'attrezzatura. Non tutte le scuole hanno una teca da alimentare con righelli.",
      "Lascia un po' di spazio libero. È l'unica cosa che può contenere l'imprevisto senza aumentare il peso."
    ]
  },
  {
    "id": "f6h_wz_esperimento_scienze_presentazione",
    "aliases": [
      "spiegare esperimento di scienze",
      "presentare esperimento a scuola",
      "relazione su esperimento scolastico"
    ],
    "lines": [
      "Scrivi prima la domanda, poi quello che ti aspettavi. Il risultato non va retrodatato come se l'avessi indovinato.",
      "Controlla che cosa hai cambiato e che cosa hai tenuto fermo. Se cambia tutto, nemmeno il tavolo sa di chi è la colpa.",
      "Quando descrivi le misure, includi le unità. Tre di qualcosa non è un numero utile a nessuno fuori dal tuo banco.",
      "Se l'esperimento fallisce, racconta dove. Un grafico vuoto con una buona ragione insegna più di tre risultati stimati per vergogna.",
      "Metti in sequenza il procedimento. «Poi abbiamo osservato» non basta se in mezzo qualcuno ha spostato il contenitore.",
      "Una spiegazione possibile non è una dimostrazione. Il test potrebbe aver trovato soltanto una domanda più interessante.",
      "Quando fate la prova in classe, seguite il docente e le regole del laboratorio. La creatività non è un modo elegante per non usare il buon senso.",
      "Fai vedere anche un dato che non torna. Il grafico deve rappresentare l'esperimento, non elemosinare complimenti."
    ]
  },
  {
    "id": "f6h_wz_poesie_memoria",
    "aliases": [
      "imparare poesia a memoria",
      "memorizzare una poesia",
      "poesia da recitare in classe"
    ],
    "lines": [
      "Capisci prima che cosa racconta. Imparare solo il suono è come cercare casa ricordando il campanello.",
      "Dividila in punti in cui cambia immagine. L'ultimo verso della strofa si ricorda meglio se sai da che cosa ci arriva.",
      "Inizia anche da metà, ogni tanto. Se la impari soltanto dall'inizio, ti toccherà riavvolgere tutto alla prima parola persa.",
      "Ascoltati una volta senza testo, poi controlla gli errori. Nessuno è costretto ad abbonarsi alla tua registrazione.",
      "Prova ad alternare lettura e ricordo. Dieci letture sono il corpo di guardia; il cervello può ancora restare fuori dalla porta.",
      "Segna una pausa dove serve al senso. Le virgole non sono tutte stazioni con sosta obbligatoria.",
      "Lascia perdere la velocità. Se arrivi alla fine senza capire te stesso, la poesia non ti consegna una medaglia.",
      "Una parola difficile può collegarsi all'immagine precedente. Il rapporto tra due parole è più stabile della prima lettera nell'indice."
    ]
  },
  {
    "id": "f6h_wz_articolo_giornalino",
    "aliases": [
      "scrivere per giornalino scolastico",
      "articolo giornale della scuola",
      "fare il giornalino a scuola"
    ],
    "lines": [
      "Titolo, evento e motivo per leggerlo. Il nome di chi scrive può aspettare sotto; se ne farà una ragione.",
      "Parla con qualcuno che c'era, ma distingui la testimonianza dal fatto verificato. Anche a scuola si può ricordare male l'intervallo.",
      "Prima scrivi l'inizio in due frasi. Se non sai come farlo, hai ancora troppo materiale sotto lo stesso cappello.",
      "Un virgolettato deve dire qualcosa che non avresti detto tu allo stesso modo. «È stata una bella esperienza» può anche riposare.",
      "Non usare nomi o immagini personali senza le autorizzazioni richieste. Una pagina di scuola non è una finestra aperta su tutti.",
      "Per i resoconti locali, un dettaglio riconoscibile è prezioso. Il resto non deve sembrare un comunicato di un'azienda aerospaziale.",
      "Se fai un commento, dichiaralo tale. Il preside potrà dissentire senza confonderlo con una temperatura misurata.",
      "Dai voce anche a chi è arrivato secondo. Il primo di solito varia il discorso che aveva già preparato."
    ]
  },
  {
    "id": "f6h_wz_separazione_rifiuti_classe",
    "aliases": [
      "raccolta differenziata in classe",
      "rifiuti a scuola differenziata",
      "bidoni raccolta aula"
    ],
    "lines": [
      "Scrivete etichette con esempi veri della classe. «Altro» resta il bidone più premiato se nessuno gli mette un limite.",
      "Un contenitore in un posto scomodo mostra benissimo quanto desideriamo l'ambiente quando non è dall'altra parte dell'aula.",
      "Verificate le indicazioni locali, perché le regole non sono sempre identiche. Il colore del cestino non è una legge universale.",
      "Tenete distinto il contenitore sporco da uno facile da svuotare. La merenda non deve promettere al foglio la sua stessa destinazione.",
      "Fate un breve controllo e riadattate le etichette. Gli errori ricorrenti sono più istruttivi del cartello con quattro esclamativi.",
      "Prima riduci il rifiuto, poi pensa al bidone. Anche il cestino giusto può essere stanco di vederti.",
      "Un incarico a rotazione aiuta se è chiaro e breve. Non serve nominare il Ministro delle Bucce.",
      "Quando qualcuno sbaglia, correggete l'indicazione e non fate un processo all'involucro. Il materiale non pretende un avvocato."
    ]
  },
  {
    "id": "f6h_wz_angolo_di_lettura",
    "aliases": [
      "fare angolo lettura a scuola",
      "organizzare libri in classe",
      "biblioteca di classe prestiti"
    ],
    "lines": [
      "Prima costruite un modo semplice per trovare un libro. L'estetica del labirinto la lasciamo alle biblioteche maledette.",
      "Chi prende un volume può segnare titolo e data, senza dover giurare che lo finirà. La lettura non è un esame ogni volta che apri.",
      "Mettete alcuni libri all'altezza degli occhi con la copertina visibile. La costa da sola chiede troppa fede.",
      "Trovate un posto abbastanza tranquillo e luminoso. Un divano accanto al corridoio promette pace soltanto nelle foto.",
      "Alternate chi sceglie i libri in evidenza. La seconda fila ha il diritto di ricevere una volta la luce del giorno.",
      "Le recensioni brevi possono spiegare a chi potrebbe piacere, non quanto è obbligatorio amarlo.",
      "Se i libri sono molti, usate categorie facili da cambiare. Non battezzate oggi la sezione «I sette romanzi rimasti».",
      "Prima di comprarne altri, chiedete cosa manca e cosa non gira. Anche lo scaffale ha un bilancio di attenzione."
    ]
  },
  {
    "id": "f6h_wz_lavoro_gruppo_scadenza",
    "aliases": [
      "gruppo scolastico non si organizza",
      "progetto di gruppo a scuola scadenza",
      "coordinare lavoro di gruppo classe"
    ],
    "lines": [
      "Dividete i compiti in cose che si possano chiudere. «Fate la relazione» è un continente, non un incarico.",
      "Mettete una verifica prima della consegna. L'ultima notte non rende amici i cinque file che hanno usato cinque titoli diversi.",
      "Chi rimane indietro deve poter dire cosa blocca il lavoro. «Non ho fatto» è un dato; «non ho capito da dove cominciare» è già utilizzabile.",
      "Decidete chi mette insieme le parti e quando. Non incaricate l'unico che ha aperto il gruppo alle undici.",
      "Controllate insieme la parte nuova, non solo il font. Dodici stili tutti uguali possono raccontare dodici versioni del compito.",
      "Servono responsabilità riconoscibili, non una scusa per dare la colpa a chi ha scritto con la matita più scura.",
      "Se uno assorbe tutto, il risultato può venire bene una volta. Al giro dopo avrete un capogruppo esausto e quattro consulenti.",
      "Quando avete finito, ognuno deve saper spiegare il punto essenziale del lavoro. Non soltanto la pagina che gli è cascata addosso."
    ]
  },
  {
    "id": "f6h_wz_teatro_scolastico_scenografia",
    "aliases": [
      "scenografia teatro scolastico",
      "fare sfondo recita scuola",
      "ambientazione recita a scuola"
    ],
    "lines": [
      "Prova prima ciò che vedono dall'ultima fila. La porta deve sembrare una porta anche a chi ha dimenticato gli occhiali.",
      "Un fondale illustrato bene è utile, ma una sedia che si sposta al momento giusto può ingrandire molto la scena.",
      "Lascia via libera dietro e ai lati. Gli attori non devono vincere una corsa a ostacoli per entrare nella seconda battuta.",
      "Prima di verniciare, segnate cosa cambia tra le scene. Ridipingere una cucina durante gli applausi sarebbe innovativo, ma lungo.",
      "I materiali devono reggere l'uso e rispettare le indicazioni del luogo. Una colonna che cede realizza un effetto non richiesto.",
      "Luci e colori si vedono insieme. Prova il verde sul palco prima di dichiarare che sarà un bel bosco.",
      "Pochi elementi ben riconoscibili aiutano più di arredi grandi. Il pubblico non deve capire chi vende il mobile.",
      "Fate almeno un cambio scena senza dialogo e guardate quanto dura. I muri pazientano, gli spettatori no."
    ]
  },
  {
    "id": "f6h_wz_filastrocca_assurda",
    "aliases": [
      "inventare filastrocca assurda",
      "idea filastrocca comica",
      "versi buffi per una filastrocca"
    ],
    "lines": [
      "Un pesce col taccuino faceva il critico del mare. Diede zero al tramonto: non sapeva nuotare.",
      "Sotto un ponte c'è un ombrello che non vuole stare aperto. Ha ragione, dice il fiume: piove anche all'aperto.",
      "Una talpa in gilet cercava il suo cappello. Scavò fino al soffitto; adesso il cappello cerca un ombrello.",
      "Il cucchiaino prende ferie, parte a bordo di una tazza. Scende a mezzo caffellatte, fa due giri nella piazza.",
      "Una lepre col pigiama vinse il premio alla prudenza. Mentre il giudice arrivava, lei aveva già perso la pazienza.",
      "C'era un grillo nel corridoio che domandava permesso. Era stanco di saltare e aveva preso l'ascensore lo stesso.",
      "La rima ti deve portare in un posto divertente. Se scegli «cuore» solo perché c'è «amore», almeno fagli perdere il treno.",
      "Un gatto scrisse «silenzio» col pennarello blu. Poi fece cadere il cartello, e silenzio non ce ne fu."
    ]
  },
  {
    "id": "f6h_wz_fotoromanzo_muto",
    "aliases": [
      "fare fotoromanzo muto",
      "racconto di sole fotografie",
      "storyboard senza parole"
    ],
    "lines": [
      "Prima prova a riordinare le immagini date a un'altra persona. Se può inventarsi quattro finali, forse manca una foto o ne hai girata una troppo bene.",
      "Un oggetto che cambia posto ti mostra il tempo. Uno che cambia colore senza motivo ti mostra soltanto dove hai cambiato stanza.",
      "La scena successiva può spiegare la precedente. Non serve fare cenni disperati al lettore dall'angolo del fotogramma.",
      "Guarda in quale direzione si spostano i personaggi. Farli arrivare sempre da parti opposte può sembrare un complotto dei corridoi.",
      "Prima mostra la scelta, poi la reazione. Altrimenti tutti sembrano scandalizzati da qualcosa che il pubblico deve inventarsi.",
      "Non riempire ogni foto di oggetti mai più rivisti. Son fotografie, non decathlon di vetrine.",
      "Una mano appoggiata al tavolo può cambiare tutto se l'hai mostrata lontana prima. Il primo piano non va sprecato per le stoviglie.",
      "La luce deve far capire dove guardare. Una storia muta non ha il lusso di tossire per attirare l'attenzione."
    ]
  },
  {
    "id": "f6h_wz_luna_personaggio",
    "aliases": [
      "luna come personaggio",
      "scrivere una luna parlante",
      "storia luna che parla"
    ],
    "lines": [
      "Una luna lunga da convincere: prima di rispondere vorrebbe vedere come te la cavi al prossimo giro.",
      "Non farla parlare da oracolo in ogni frase. Anche un corpo celeste può avere opinioni mediocremente fondate sui lampioni.",
      "Se vede le notti di tutti, decidi cosa non riesce a vedere. A volte le cose più interessanti accadono sotto i tetti.",
      "Dalle una ragione per parlare proprio oggi. Essere in alto non produce automaticamente una buona motivazione narrativa.",
      "Potrebbe invidiare il mare: tutti gli attribuiscono agitazione e nessuno gli chiede di illuminare.",
      "Una voce antica può usare poche parole. La roccia non deve avere un abbonamento annuale alle frasi solenni.",
      "Permetti che un bambino la interpreti diversamente da un astronomo. La luna può avere pazienza con entrambi senza smentire il cielo.",
      "Se la fai scendere in piazza, ricorda che bucare il fondale cambia tutto l'ambiente. Perfino le ombre cercheranno un altro posto."
    ]
  },
  {
    "id": "f6h_wz_mutaforma_regole",
    "aliases": [
      "regole per mutaforma fantasy",
      "personaggio che cambia forma per storia",
      "inventare mutaforma credibile"
    ],
    "lines": [
      "Scegli cosa gli costa cambiare. Se non costa mai niente, il lettore chiederà perché non se ne va come bicicletta.",
      "Dagli un dettaglio che resti: una cadenza, un ritmo, un gesto. Meglio qualcosa che abbia un senso, non un tatuaggio nel posto più comodamente visibile.",
      "Il limite più interessante non impedisce tutto. Impedisce di avere due vantaggi contemporaneamente, un po' come al bar con il vassoio.",
      "Se può imitare le voci, decidi cosa non può sapere. Lo scambio di identità non deve comprendere automaticamente i ricordi.",
      "Una forma nuova può complicare una relazione pur risolvendo il guaio. Vincere la fuga non è vincere l'amicizia.",
      "Il lettore non deve conoscere subito tutte le regole, ma deve poter riconoscere una violazione quando succede.",
      "Scegli quanto durano i cambiamenti e segnalo nel racconto con conseguenze. Un cronometro può spazientire; una forma che ti ricorda un odore ci guadagna.",
      "Non cambiare il prezzo alla fine per risolvere la scena. Se lo cambi, fai sì che qualcuno lo paghi in un modo inatteso."
    ]
  },
  {
    "id": "f6h_wz_oggetti_parlanti_litigi",
    "aliases": [
      "dialogo tra oggetti parlanti",
      "scrivere oggetti che litigano",
      "battibecco oggetti animati"
    ],
    "lines": [
      "Il bollitore è offeso perché tutti lo considerano caldo soltanto quando fischia. La tazza dice di conoscerne benissimo il carattere.",
      "Una sveglia e una coperta hanno interessi opposti. Non metterle d'accordo prima che entrambe provino a convincere la porta.",
      "Se due oggetti parlano allo stesso modo, guarda a cosa servono. La bilancia conta; l'ombrello prende posizione.",
      "Una finestra ha notizie della strada ma non può mettere il naso fuori. Il tappeto, che non ha naso, obietta comunque.",
      "Potresti lasciare parlare solo gli oggetti che nel buio sembrano persone. Gli altri prenderanno appunti dopo la lampada.",
      "Un armadio conosce i segreti di chi si veste. Uno specchio conosce il momento in cui non ci si crede più.",
      "Un litigio leggibile ha un motivo e una cosa che entrambe le parti vogliono. Anche due calzini possono rivendicare il cassetto.",
      "Metti un essere umano ignaro nella scena. La sua unica battuta può avere un effetto diplomatico sproporzionato."
    ]
  },
  {
    "id": "f6h_wz_film_continuita",
    "aliases": [
      "errore di continuità nel film",
      "oggetti che cambiano scena film",
      "sviste di continuità cinema"
    ],
    "lines": [
      "Se il livello dell'acqua risale tra due inquadrature, in genere è cambiato il ciak, non il protocollo meteorologico.",
      "Prima di proclamare un errore, guarda se il montaggio salta nel tempo. A volte il bicchiere ha avuto un'ora libera.",
      "La sorridente tazza di scena è quasi sempre quella che mette in crisi l'analisi. Nessuno controlla il suo orientamento finché non è tardi.",
      "Un errore può distrarre, oppure passare senza danno. Rilevarlo non obbliga a scontare un punto al film.",
      "Se filmi tu, fotografa la disposizione della stanza a fine ripresa. La memoria di chi guarda non è una superficie stabile in quei giorni.",
      "Un accessorio è importante se racconta qualcosa. Un bottone aperto da una parte e chiuso dall'altra può anche essere solo stanco.",
      "Certe discordanze sono volontarie. Prima di fare un verbale chiediti se tornano in un momento troppo preciso.",
      "Il montaggio può privilegiare la recitazione al raccordo del gomito. È una delle poche volte in cui raccomando di guardare la faccia."
    ]
  },
  {
    "id": "f6h_wz_effetti_sonori_foley",
    "aliases": [
      "fare rumori per cortometraggio",
      "cosa sono effetti foley",
      "effetti sonori riprodotti in studio"
    ],
    "lines": [
      "Gli effetti Foley ricreano rumori legati alle azioni, come passi e stoffa. La giacca può recitare in ritardo, ma va diretta.",
      "Prova oggetti diversi dall'originale. Quello giusto nella realtà può suonare deludente nel microfono.",
      "Registra più distanze e intensità. Se tutte le porte sembrano sbattere a dieci centimetri da te, il film ha un problema di vicinato.",
      "Un passo richiede ritmo e superficie giusti. Non consegnare a un personaggio elegante delle ciabatte misteriose.",
      "Tieni una versione asciutta dei rumori. L'eco si aggiunge dopo; la stanza vera non restituisce bene i resi.",
      "Guardare il montaggio mentre registri aiuta più che azzeccare il secondo a memoria. Il divano non ha un metronomo per dovere.",
      "Il silenzio tra due rumori può essere decisivo. Non coprire il gesto con la dimostrazione di quanto sai raschiare.",
      "Dai nomi riconoscibili alle tracce. «Ultimo ultimo scricchiolio v4» è il modo più sicuro per non trovarlo al montaggio."
    ]
  },
  {
    "id": "f6h_wz_documentario_narrazione",
    "aliases": [
      "narrare un documentario",
      "voce fuori campo documentario",
      "scrivere testo documentario"
    ],
    "lines": [
      "La voce deve aggiungere ciò che l'immagine non mostra da sola. Se vedi un cavallo, non serve avvertire il pubblico che esiste una cosa a quattro zampe.",
      "Segna fonti e incertezze mentre scrivi. La voce grave non rende più solida una supposizione.",
      "Lascia respirare le testimonianze. Non accompagnarle con un altro discorso che gara per la stessa sedia.",
      "Una pausa breve prima di un dato aiuta. Una pausa enorme dopo una cifra rischia di sembrare che ti sia caduta la pagina.",
      "Evita di dire tutti i numeri alla stessa velocità. Quelli che contano non devono transitare nascosti nella coda.",
      "Scrivi per l'ascolto, non per il lettore che può tornare indietro. Le parentesi a voce fanno presto un'altra troupe.",
      "Quando una scena parla da sola, prova a togliere la narrazione. Non te la pagano per riempire ogni secondo d'aria.",
      "Prima di chiudere chiediti se hai distinto osservazione e interpretazione. Una musica malinconica non è una dimostrazione."
    ]
  },
  {
    "id": "f6h_wz_stop_motion_carta",
    "aliases": [
      "animare carta stop motion",
      "stop motion di carta",
      "cartone animato carta scatti"
    ],
    "lines": [
      "Prima fissa fotocamera e luce. La carta può muoversi; il sole non deve partecipare a ogni battuta.",
      "Dividi il movimento in pochi passi gestibili e controlla la fluidità a metà. Il tuo dinosauro non deve capire da solo che cammina all'indietro.",
      "Il polso fuori campo aiuta più di cento ritocchi. Le ombre delle dita sono le comparse più invadenti del genere.",
      "Se il personaggio si piega, tieni un ricambio ritagliato. La carta sa piegarsi due volte; la terza di solito fa carriera da ruga.",
      "Lascia un riferimento per rimetterlo nella posizione precedente. Un segno rimovibile può salvare un intero pomeriggio.",
      "Costumi e occhi separati ti permettono di riusare i corpi. È economia circolare di gomiti, non trucchi.",
      "Fai un test di cinque secondi prima di girarne trenta. Il peggior effetto speciale è accorgersi che ne mancano duecento.",
      "Pensa alla posa finale prima di spostare la prima tessera. Il personaggio non può consultare un agente mentre lo stai girando."
    ]
  },
  {
    "id": "f6h_wz_mito_riscritto",
    "aliases": [
      "riscrivere mito antico",
      "ambientare mito ai giorni nostri",
      "adattamento moderno di un mito"
    ],
    "lines": [
      "Conserva il conflitto prima degli oggetti. Se Orfeo passa da una lira al telefono, gli resta comunque il problema di voltarsi.",
      "Una riscrittura può cambiare chi racconta. Il personaggio che aveva una riga spesso ha tenuto da parte metà della versione.",
      "Trova una scelta moderna di peso simile a quella antica. Un nuovo cappotto al mostro non è ancora una nuova storia.",
      "Il mito può restare riconoscibile anche se non ripeti il nome. Basta che il lettore avverta il costo di ciò che l'eroe desidera.",
      "I dettagli storici contano quando distinguono il tuo adattamento da un riassunto. Non usarli per piantare un'enciclopedia nel mezzo.",
      "Decidi dove finisce la fonte e dove inizi tu. Non difendere ogni novità come se fosse stata detta sotto giuramento da Omero.",
      "Cambia prima il punto di vista, poi chiediti cosa succede alla fine. Molte storie cambiano senza che tu debba inseguire tutti i personaggi.",
      "Lascia un gesto riconoscibile e rendilo diverso nelle conseguenze. È così che una vecchia porta dà su un'altra stanza."
    ]
  },
  {
    "id": "f6h_wz_proverbio_inventato",
    "aliases": [
      "inventare proverbio comico",
      "falso proverbio italiano",
      "proverbio assurdo"
    ],
    "lines": [
      "Chi semina sonnellini raccoglie cuscini, ma soltanto se non risponde al citofono.",
      "Non dire «è tardi» finché l'orologio è ancora disposto a farsi dare la colpa.",
      "Quando il fiume sembra fermo, controlla di non stare fissando una pozzanghera di prestigio.",
      "Meglio una risposta sotto la pioggia che dieci ombrelli aperti dentro casa.",
      "Chi presta un martello non deve poi rimproverare tutti i chiodi.",
      "Chi risponde per ultimo non ha sempre ragione. A volte ha solo una tastiera con due lettere in meno.",
      "L'anatra che non vuole bagnarsi fonda il comitato per la manutenzione del lago.",
      "Un proverbio funziona quando qualcuno potrebbe citarlo in un altro momento. Non obbligarlo a trovare proprio uno zio con due interruttori."
    ]
  },
  {
    "id": "f6h_wz_linguaggio_alieno",
    "aliases": [
      "inventare lingua aliena per un racconto",
      "costruire linguaggio extraterrestre",
      "parole lingua di un mondo inventato"
    ],
    "lines": [
      "Decidi cosa i parlanti devono distinguere spesso. Chi vive al buio potrebbe avere più verbi per «sentire» che per «vedere».",
      "Per suonare credibile scegli qualche regola di suono e rispettala. Non servirà decorare ogni sillaba con un apostrofo traumatizzato.",
      "Inventare due espressioni pratiche aiuta più di un dizionario infinito. Da qualche parte dovranno anche dire «sono qui».",
      "Prova un modo di segnare chi conosce la notizia. Sarebbe utile anche agli umani quando un parente comincia con «mi hanno detto».",
      "Se non puoi rendere il suono, indica gli effetti o il ritmo. Puoi capire che una voce è interrotta anche se non hai l'alfabeto adatto.",
      "Una traduzione imperfetta è più interessante se sa essere imperfetta sempre allo stesso modo.",
      "Non spiegare tutto nella prima conversazione. Gli alieni possono avere fretta quanto me, ma magari senza la giustificazione.",
      "Fai pronunciare la stessa espressione a due personaggi per scopi diversi. Una lingua prende vita quando qualcuno riesce a essere scortese."
    ]
  },
  {
    "id": "f6h_wz_favola_rovesciata",
    "aliases": [
      "scrivere favola rovesciata",
      "mettere al contrario una fiaba",
      "riscrivere fiaba dal cattivo"
    ],
    "lines": [
      "Prima di invertire buoni e cattivi, chiedi che cosa desideravano davvero. Un lupo non diventa premuroso perché gli hai passato il cappellino.",
      "Scegli una cosa da lasciare riconoscibile. Una casa fatta di dolci può restare una casa fatta di dolci anche se ci tengono gli orari.",
      "Non rendere tutti amabili per protesta. Anche l'eroe che difende un cattivo può essere uno a cui non presteresti la bicicletta.",
      "La morale nuova può nascere da una domanda che l'originale saltava. È un buon posto in cui piantare un altro finale.",
      "Anche i personaggi minori hanno un orario. Forse il cacciatore era in ritardo perché gli avevano promesso un bosco più vicino.",
      "Cambia una decisione e segui le conseguenze. Tre cambiamenti insieme sono una fiaba che ha bevuto e ha chiamato tutti per nome.",
      "Le battute comiche funzionano meglio se restano in conflitto con qualcosa. La scarpetta non deve dimettersi da scarpetta.",
      "Chiudi con una scelta concreta, non con una lezione che inizia «ogni tanto dobbiamo imparare». I bambini scappano prima del verbo."
    ]
  },
  {
    "id": "f6h_wz_tabellone_gioco_inventare",
    "aliases": [
      "inventare tabellone per gioco",
      "progettare percorso gioco da tavolo",
      "disegnare tabellone giocabile"
    ],
    "lines": [
      "Prima scegli cosa rende interessante una decisione. Se tutti tirano e aspettano, le miniature possono anche chiederti un gettone di presenza.",
      "Fai una versione brutta con carta e segnalini. Una plancia bellissima che non si usa non è un difetto grafico.",
      "Rendi leggibile chi va dove e cosa cambia. Cinque frecce senza etichetta possono far partire un viaggio alle istruzioni.",
      "Fai giocare persone che non hanno sentito la tua spiegazione privata. I migliori bug stanno dove credevi di essere stato chiarissimo.",
      "Due strade alternative devono offrire due rinunce diverse. Altrimenti una è una tassa sul giocatore distratto.",
      "Quando provi le regole, non intervenire per difendere ogni dettaglio. Prendi nota del momento preciso in cui perdono fiducia nel tabellone.",
      "Gli indicatori comuni devono vedersi da lati differenti. Nessuno vuole discutere ogni turno in quale verso vive la freccia.",
      "Immagina che qualcuno perda dopo aver fatto scelte sensate. Vale la pena giocare ancora se capisce quali, e quando, avrebbero potuto cambiare la storia."
    ]
  },
  {
    "id": "f6h_wz_lettera_da_alieno",
    "aliases": [
      "lettera scritta da alieno",
      "messaggio di alieno per racconto",
      "compito lettera extraterrestre"
    ],
    "lines": [
      "«Ho restituito la luna. Arrivata senza istruzioni e sembrava fissata bene, spero di aver ritrovato gli stessi ganci.»",
      "«Dite al custode del parcheggio che l'astronave occupa due posti solo in larghezza. Di traverso è ancora una teoria.»",
      "«Il vostro pianeta ha un cane per quasi ogni attività. Mi complimento soprattutto con quelli che non si lasciano governare.»",
      "«Il dialogo si è arenato quando avete detto che il silenzio significava assenso. Da noi vuol dire che stiamo trovando posto per sederci.»",
      "«Ho cercato il mare su Internet. Potete avvisarlo che la sua foto è troppo piccola?»",
      "Una lettera aliena dovrebbe notare cose che uno dei tuoi personaggi dà per scontate. Il contrario sarebbe un turista che copia la guida.",
      "«L'oggetto rosso all'incrocio non vuol saperne di far partire tutti insieme. Mi è sembrato il più sensato del vostro governo.»",
      "«Abbiamo visto accendere una candela prima della torta. Da noi si applaude solo dopo aver verificato che il dolce non possa protestare.»"
    ]
  },
  {
    "id": "f6h_wz_puzzle_differenze",
    "aliases": [
      "creare gioco trova le differenze",
      "due disegni da confrontare",
      "disegnare trova le differenze"
    ],
    "lines": [
      "Comincia da una scena leggibile e cambia dettagli verificabili. Una lieve foschia in un angolo non è una buona risposta.",
      "Alterna differenze di forma, presenza e posizione. Dieci bottoni senza uno ravvivano principalmente il settore bottoni.",
      "Se trasformi il colore, aggiungi anche differenze non basate sul colore. Non tutte le persone giocano con lo stesso schermo o la stessa vista.",
      "Distribuisci gli indizi senza nasconderli nel bordo. La stampa non deve avere l'ultima parola sul risultato.",
      "Decidi se chi gioca debba trovare un numero preciso. Se scegli di non dirlo, offri un modo chiaro per sapere quando ha finito.",
      "Una differenza difficilissima può essere equa quando è riconoscibile dopo. Non quando la soluzione dice «guarda con maggiore fiducia».",
      "Fai provare il gioco a chi non ricorda quale ombrello hai spostato. La tua memoria editoriale non è un superpotere trasferibile.",
      "Per bambini piccoli prova con oggetti ben separati. La vittoria non deve dipendere dal numero di pixel a sinistra della zampa."
    ]
  },
  {
    "id": "f6h_wz_nome_navicella",
    "aliases": [
      "inventare nomi per astronave",
      "nome per navicella immaginaria",
      "trovare nome nave spaziale"
    ],
    "lines": [
      "«Secondo Tentativo» se il primo è un argomento su cui l'equipaggio preferisce non intrattenersi.",
      "«Luce di Ritorno», per una nave che non promette di partire ma almeno si ricorda per che cosa parte.",
      "«Cinque Minuti» per un equipaggio che ha consigliato di non dipingere anche l'unità di misura.",
      "«Sedia di Manovra» se il capitano ha puntato tutto sulla propria posizione strategica.",
      "Un nome bello cambia sapore a seconda di chi lo pronuncia. Il nemico può avere una pronuncia molto più interessante del costruttore.",
      "«Ultimo Spigolo» per una nave famosa soprattutto perché ha finito le cose contro cui poteva andare a sbattere.",
      "«Punto di Cucitura», se il viaggio rimette insieme due parti del mondo che non ci tenevano a incontrarsi.",
      "«Senza Fretta» è un nome memorabile, specialmente per i soccorsi che arrivano dopo."
    ]
  }
];
(g.GeremTopicPacks??=[]).push(...topics);
})(typeof globalThis!=='undefined'?globalThis:window);
