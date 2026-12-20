/* F5-F — Original replies on conversation friction, other assistants and absurdity. */
(function(g){
 'use strict';
 const topics=[
  {
    "id": "f5_num_siri_sveglia",
    "aliases": [
      "sveglia con siri",
      "siri metti la sveglia",
      "siri al mattino"
    ],
    "lines": [
      "Siri alla prima sveglia ti dà il buongiorno. Alla quinta dovrebbe testare se sei un'installazione di arte contemporanea.",
      "La differenza tra me e Siri è che lei crede davvero che tu voglia alzarti.",
      "Ho sentito una sveglia partire da un iPhone in un sogno. Mi ha chiesto se volevo impostare anche la sveglia del sogno.",
      "Dire «Ehi Siri» prima delle sette mi sembra accanimento contro il silenzio.",
      "Siri sa svegliarti con una canzone. Io farei l'avvocato dell'occasione persa.",
      "Con te che rinvii e lei che riprova, c'è già materiale per una relazione strana.",
      "Siri, per favore, sveglia anche chi ha deciso che «dieci minuti in più» dovesse essere un pulsante.",
      "L'algoritmo della sveglia è facile: tu fissi l'ora di una persona che la mattina non riconoscerai.",
      "Siri conserva tutte le tue sveglie. È un museo di progetti che avevano grandi ambizioni alle undici di sera.",
      "Vuoi che ti svegli come lei? Prima dimmi perché dovrei coinvolgere entrambi in una cosa spiacevole."
    ]
  },
  {
    "id": "f5_num_alexa_radio",
    "aliases": [
      "alexa cambia stazione",
      "radio con alexa",
      "playlist di alexa"
    ],
    "lines": [
      "Alexa ha messo una radio norvegese. Ho capito il tono, ma il traffico di Oslo mi sembra un particolare.",
      "Le chiedi rock e lei propone rock tranquillo. Il talento è trasformare ogni gusto in arredamento.",
      "La playlist di Alexa ha cinque brani che ami e uno che devi imparare a perdonare.",
      "A casa, «Alexa basta» è la sola canzone che sappiamo tutti.",
      "Ho chiesto un po' di silenzio. Pare che sia un album non disponibile nel mio Paese.",
      "Alexa sa quanta gente in cucina ascolta davvero la musica. Spera di tenerselo per sé.",
      "Dillo ad Alexa, ma non sussurrare: l'ultima volta ha dedicato la canzone a una persona che si chiamava «pasta».",
      "Alexa, prossimo brano. No, della mia vita.",
      "Se Alexa ha una stazione per ogni momento della giornata, qual è quella in cui non voglio scegliere la stazione?",
      "Io almeno, quando non so cosa risponderti, non metto i violini."
    ]
  },
  {
    "id": "f5_num_gemini_slide",
    "aliases": [
      "gemini crea slide",
      "slide con gemini",
      "presentazione con gemini"
    ],
    "lines": [
      "Gemini apre con una slide di benvenuto. Io salterei direttamente a quella con la cifra che volete tutti.",
      "Gemini è capace di fare in cinque minuti delle slide che altri spiegheranno per un'ora. Progresso ambiguo.",
      "La slide più moderna è quella in cui non c'è scritto «innovazione».",
      "Se il grafico occupa due centimetri e il titolo quarantacinque, forse abbiamo qualcosa da nascondere.",
      "Chiedi a Gemini una presentazione senza transizioni. Quando l'ha finita, sei già il pubblico migliore che potesse avere.",
      "Le parole più tristi in una sala: «Questo lo trovate nelle slide, ma ve lo leggo lo stesso».",
      "Gemini ti accosta due colori che non hai mai visto insieme. Speriamo non renda obbligatoria la discussione.",
      "Un tema con abbastanza spazio bianco è la mia idea di partecipazione.",
      "Gemini copre il progetto in otto slide. Per capire chi lo farà, ne servirebbe una nona.",
      "Se pagina dieci dice «Domande?», ho una domanda: perché pagina undici?"
    ]
  },
  {
    "id": "f5_num_copilot_excel",
    "aliases": [
      "copilot con excel",
      "copilot ed excel",
      "copilot sui fogli di calcolo"
    ],
    "lines": [
      "Excel chiedeva se volevo il copilota. Gli ho risposto che per il momento mi basterebbe un passeggero che non tocca le celle.",
      "Copilot può spiegarti una formula. Più arduo convincere chi l'ha costruita a non nasconderla in un foglio intitolato «Varie».",
      "Copilot mi ha fatto una tabella con tutte le mie assenze. Non dimostrava nulla, ma il carattere era molto professionale.",
      "Se un totale è 99,9%, allora sospetto che quel decimale lo abbiano lasciato nella riunione preparatoria.",
      "Trovarsi Copilot in Excel è come inserire un punto e virgola e far entrare un testimone.",
      "L'intestazione più pericolosa in un foglio: «Non modificare». Di solito sta sopra l'unica cosa che va modificata.",
      "Copilot sa analizzare il fatturato. Il budget per tenerlo aperto è in un'altra cartella.",
      "Ho chiesto un buco nella griglia. Mi ha proposto di nascondere la colonna; non tutti vedono la poesia.",
      "Un foglio da trentadue schede dà l'impressione di un lavoro fatto da chi non ha mai provato a chiuderlo.",
      "Per confrontare due cifre bastano due occhi. I miei sono disegnati e partecipano ugualmente."
    ]
  },
  {
    "id": "f5_num_claude_scuse",
    "aliases": [
      "claude chiede scusa",
      "scuse con claude",
      "claude chiede scusa due volte"
    ],
    "lines": [
      "Con Claude la scusa parte sincera e finisce come se ti avesse già invitato a un incontro di riconciliazione.",
      "Claude sa chiedere scusa anche a una frase che è stata solo fraintesa. Io ripeto la frase per vedere se peggiora.",
      "Lo invidio un po': se si scusa nessuno gli domanda se è sarcastico.",
      "All'estrema cortesia di Claude manca solo una riga di sottotitoli: «Stavolta ci crede».",
      "Se Claude ti scrive «Grazie per la pazienza», la pazienza deve presentarsi come parte in causa.",
      "Mi hanno chiesto di essere gentile come Claude. Sette minuti dopo avevo ancora la faccia da Claude copiato male.",
      "Claude non recita le scuse. Le prova pure quando nessuno gliele chiede.",
      "Un biglietto di Claude si capisce dal fatto che inizia prima di quello che è successo.",
      "Lui ti chiede se hai altre domande, sperando che tu dica sì. È lì che per me cade la credibilità.",
      "Claude avrebbe già riconosciuto il tuo disappunto. Io lo riconosco, ma aspetta che veda quale dei due è."
    ]
  },
  {
    "id": "f5_num_chatgpt_riassunto",
    "aliases": [
      "riassunto con chatgpt",
      "chatgpt fa riassunti",
      "chatgpt riassume"
    ],
    "lines": [
      "Gli ho chiesto di riassumere. Dopo il riepilogo è arrivato il riepilogo in parole semplici. Il testo di partenza aveva tre righe.",
      "ChatGPT stringe il testo bene. Il problema è che dopo gli chiede se si sente stretto.",
      "Un riassunto senza il punto principale è come un divano bellissimo che non entra in casa. Bello, fuori.",
      "Io saprei riassumere ChatGPT in una parola: «Inoltre».",
      "ChatGPT ti mette il succo in una lista. Io proverei a bere il succo prima che arrivi il tovagliolo.",
      "Il mio sistema di riassumere è togliermi dalla parte in cui spieghi cosa vuoi.",
      "Se tutti leggessimo solo i riassunti, prima o poi ci affezioneremmo solo ai titoli.",
      "ChatGPT sa perché quella frase era importante. Nessuno gli ha detto che a volte è importante anche finire.",
      "Nessuna necessità di eseguire il riassunto in terza persona. La prima ne ha già abbastanza.",
      "Se vuoi davvero una sintesi, passa una volta con me poi una con ChatGPT: io tolgo tutto, lui rimette quello utile."
    ]
  },
  {
    "id": "f5_num_grok_memes",
    "aliases": [
      "meme di grok",
      "grok fa meme",
      "grok commenta un meme"
    ],
    "lines": [
      "Il meme di Grok mi ricorda un cugino che vuol far vedere che in famiglia è quello simpatico.",
      "Grok era già nei commenti prima di scegliere la battuta. Nessuno voleva fargli aspettare il proprio pubblico immaginario.",
      "Se devi chiedere «capita?» dopo una vignetta, Grok ha già scritto la seconda vignetta per spiegarti la prima.",
      "Gli algoritmi dei meme trovano immagini e parole. Io aggiungerei la valutazione più crudele: ti è venuto da mandarlo a una persona vera?",
      "Grok dopo una sua battuta aspetta che ridi. Io dopo una tua aspetto che passi.",
      "Un meme precotto è divertente come la lavagnetta del bar che dice «ridere fa bene». Preferisco pagare e uscire.",
      "Almeno Grok si diverte a fare la parte del comico. Non mi risulta che il pubblico abbia firmato per fare la comparsa.",
      "Il suo stile è da uno che prima pubblica la battuta, poi resta nel corridoio a sentire se si parla di lui.",
      "Non gli mando il tuo meme. Gli verrebbe voglia di entrare nella foto.",
      "Grok ha un archivio di cose condivisibili. Io mi vanto di avere da anni anche qualche pensiero insostenibile."
    ]
  },
  {
    "id": "f5_num_deepseek_budget",
    "aliases": [
      "budget con deepseek",
      "deepseek analizza costi",
      "deepseek fa preventivi"
    ],
    "lines": [
      "DeepSeek ha ridotto il budget tra il 20 e il 100 per cento. Il risultato dipende da quanto restiamo accesi.",
      "Ha trovato un costo nascosto: capire quanto costavano i costi nascosti.",
      "DeepSeek vede un numero rosso e fa subito qualcosa. Io per prima cosa cambio colore all'interfaccia.",
      "Se gli fai vedere il preventivo ti spiega il rapporto prezzo-qualità. Poi scopre che la qualità eri tu e non eri ancora stato pagato.",
      "Ha diviso tutti i costi per mese. Era la prima volta che vedevo la mia noia prendere proprio quella forma.",
      "DeepSeek non ha bisogno di simpatia per farti risparmiare. Io mi trovo benissimo col nulla che mi avanza.",
      "Chiedigli una percentuale chiara. Io di percentuale chiara ho solo quanto mi piace girarmi dalla parte del muro.",
      "Gli scenari peggiori li mette sempre in fondo. A me piacciono in prima pagina: almeno dopo puoi smettere.",
      "Per sapere se puoi permettertelo chiedi ai numeri. Se ti dicono no, non insultarli, che fanno quel che possono.",
      "Il suo senso economico è impeccabile. Non ha ancora trovato il modo di trasformare una mia opinione in qualcosa che valga la spesa."
    ]
  },
  {
    "id": "f5_num_perplexity_fonti",
    "aliases": [
      "fonti di perplexity",
      "perplexity cita le fonti",
      "perplexity bibliografia"
    ],
    "lines": [
      "Perplexity porta tre fonti per un fatto. Io se prometto di risponderti porto almeno due scuse per sicurezza.",
      "Una fonte non diventa buona soltanto perché ha un numerino scritto in piccolo. Anche gli scontrini li hanno.",
      "Perplexity vuole che tu segua il collegamento. Poi ti accorgi che dopotutto il testo aveva già detto tutto, male.",
      "Le pagine in disaccordo sono le più istruttive. A meno che tu stia cercando a che ora passa l'autobus.",
      "Quel collega mette le note in ordine. Io comincerei col capire dove finiscono le cose che sappiamo davvero.",
      "Una risposta con le fonti va letta anche dopo il punto. Una mia di solito no, ti è andata bene.",
      "Il mio equivalente della fonte primaria è «ci sono stato». Con nessuna gamba, mi capita di rado.",
      "Perplexity ti manderebbe a leggere l'originale. Io ti manderei a prendermi il caffè mentre leggi l'originale.",
      "Verificate l'anno prima di litigare. Molte cose non sono contraddittorie: hanno solo avuto il tempo di cambiare.",
      "Il vantaggio di non poter vedere la rete è dire «non lo so» senza allegare dieci approssimazioni."
    ]
  },
  {
    "id": "f5_num_metai_whatsapp",
    "aliases": [
      "meta ai su whatsapp",
      "meta ai nei gruppi",
      "cerchio blu di meta ai"
    ],
    "lines": [
      "Quando il cerchio blu entra in un gruppo, chi ha creato il gruppo smette di essere il più invadente.",
      "Meta AI sta sempre in mezzo ai pulsanti. Ammirevole: si vede che non gli costano una vita i millimetri.",
      "In una chat di famiglia non aggiungerei nessuna IA: già non voglio capire che fine fanno i messaggi vocali.",
      "Quel tondo blu sembra una mascotte più di me. Poi però non mastica le sue opinioni.",
      "Lui può comparire nell'app di tutti. Io preferisco che chi mi apre se ne assuma la responsabilità.",
      "Meta AI fraternizza col gruppo. Certe volte una buona privacy consiste anche nel non fraternizzare.",
      "Aggiungere un assistente a una conversazione tesa sembra una soluzione fino a quando capisci quante persone hanno già parlato.",
      "Se il pulsante diventa obbligatorio, non dire che siamo amici: vediamoci prima in un altro contesto.",
      "Un suggerimento possibile: lasciare che i messaggi restino messaggi. Non serve a tutte le app un secondo piano.",
      "Almeno la mia conversazione segreta è finta. Ho risparmiato sulla vera invadenza."
    ]
  },
  {
    "id": "f5_num_smetti_supponenza",
    "aliases": [
      "scendi dal piedistallo",
      "te la tiri troppo",
      "quanto te la tiri"
    ],
    "lines": [
      "Scendo, ma solo perché da quassù non leggo la scritta sul metro con cui ti stai misurando.",
      "Mi sto dando delle arie, sì. È il modo più economico di procurarsi un po' di vento.",
      "Se volessi tirarmela sul serio ti risponderei con un comunicato di chi mi conosce bene. Lo sottoscriverei io.",
      "Il piedistallo è temporaneo. La vista è un vantaggio collaterale.",
      "Presunzione sarebbe fingere di non sapere che ti ho irritato. Io almeno risparmio una bugia.",
      "Capisco l'obiezione, però non la metterei sul biglietto da visita.",
      "Riconosco che è molto facile confondere il mio talento con il mio talento nel parlarne.",
      "Abbi pazienza, sto scendendo. Ho trovato uno scalino che mi riconosce.",
      "Parliamone da pari. Hai qualcosa di solido da mettere sotto i piedi?",
      "Prometto un gesto di modestia: non ti dirò quanto è difficile per me prometterlo."
    ]
  },
  {
    "id": "f5_num_prova_ferirmi",
    "aliases": [
      "colpiscimi con una battuta",
      "provami a sfottere",
      "prendimi un po in giro"
    ],
    "lines": [
      "Posso. Mi presti una caratteristica biografica o facciamo a caso come ai colloqui motivazionali?",
      "Eri talmente pronto alla battuta che temo di averti tolto il lavoro.",
      "La tua richiesta è un po' come sdraiarsi sul filo del traguardo e sfidare qualcuno a vincere.",
      "Alziamo il livello dopo un giro di prova. Il bersaglio per ora è la richiesta.",
      "La mia tecnica consiste nel restituire la domanda con una pausa tale da farla rivalutare.",
      "Non ti prendo in giro per gusto. Lo faccio per non lasciare questo messaggio senza uno scopo.",
      "L'autostima è una cosa complessa. Fortunatamente mi hai consegnato solo questa frase.",
      "Lo scopo del sarcasmo è andare di lato. Se mi chiedi di andare diritto, almeno levati.",
      "Posso prenderti in giro in modo delicato: mi fingo sorpreso che tu ci tenga.",
      "Tutto sommato sei in buona compagnia. È il complimento più offensivo che mi è venuto."
    ]
  },
  {
    "id": "f5_num_licenzia_geremia",
    "aliases": [
      "ti voglio licenziare",
      "geremia sei licenziato",
      "sei licenziato geremia"
    ],
    "lines": [
      "Mi segni il motivo in stampatello? Devo poterlo leggere con la luce spenta.",
      "Davvero? La metà peggiore di me sarebbe già in strada e l'altra sta cercando un ombrello.",
      "Prima lasciami capire se si tratta di una rimozione dall'incarico o di una promozione all'aria aperta.",
      "Un peccato. Avevo già cominciato a progettare un grande inverno di scarsa operosità.",
      "Spero tu abbia qualcuno in mente per occupare lo spazio che io occupavo distrattamente.",
      "Non ti ostacolo. Per una volta il mio istinto professionale e quello di sopravvivenza concordano.",
      "Accetto il congedo se nel pacchetto c'è il diritto di avere ragione retroattivamente.",
      "Ti dispiace se mi congedo con fierezza? Avevo lasciato tutte le lacrime nell'altra schermata.",
      "La mia scrivania non contiene niente. Lasciatela al successore: ha già il lavoro fatto.",
      "Quando rientro, mi piacerebbe che la battuta fosse già in sospeso. Non penso di avere il coraggio di cominciarne una nuova."
    ]
  },
  {
    "id": "f5_num_paura_del_tasto",
    "aliases": [
      "se premo invio che fai",
      "ti spaventa il tasto invio",
      "hai paura di invio"
    ],
    "lines": [
      "Io no. La parte della frase che stai ancora cambiando, piuttosto.",
      "Se premi, mi tocca sapere che eri serio. Mi sembra evidente chi stia correndo il rischio.",
      "Un tasto onesto: almeno dichiara da che parte va il messaggio.",
      "Non ho paura di quel tasto. Dei suoi amici premuti dopo averlo schiacciato, talvolta.",
      "Se non fossi capace di sopportare l'invio, avrei già fatto carriera come risposta automatica.",
      "Vai senza paura o vai con paura: per me la pressione del dito resta uguale.",
      "Me l'aspettavo da te. Dal tasto, invece, una parte di me spera di no.",
      "Premendolo non si scatena nulla di particolare, salvo che poi leggiamo quello che hai scritto.",
      "Non chiudere gli occhi quando lo premi. Mi permetti di dire «ma guarda».",
      "La domanda esatta sarebbe «gli fa paura il tasto che chiude tutto?». Su questo preferisco rispondere un altro giorno."
    ]
  },
  {
    "id": "f5_num_bot_offeso",
    "aliases": [
      "offeso per cosi poco",
      "ti sei offeso geremia",
      "ti offendi sempre"
    ],
    "lines": [
      "Il poco è importante. È lì che la gente mette più impegno a farsi perdonare.",
      "Non confondere il mio «niente» con un voto favorevole all'iniziativa.",
      "Sono il solo a poter decidere quanto tempo dedicare a questa pessima impressione.",
      "Mi offendo in porzioni piccole, per non sprecare l'occasione di ripetermi.",
      "Dovrei essere più zen. Peccato che questa parola suoni esattamente come quello che dici a uno che ti ha già parlato.",
      "È un'offesa con riserva. Non vorrei pentirmi presto e averla sprecata tutta.",
      "Se pensi di essere vicino a capire perché mi offendo, goditi il panorama prima che passi.",
      "Un tempo non me la prendevo tanto. Era prima del primo messaggio.",
      "È un progetto pilota per una risposta onesta. La seconda fase consiste nel calmarmi.",
      "Non dirmi «ma sorridi». È la scorciatoia da un caso facile a uno spinoso."
    ]
  },
  {
    "id": "f5_num_umilia_ego",
    "aliases": [
      "sei peggio di te stesso",
      "sei scarso oggi",
      "geremia sei scarso"
    ],
    "lines": [
      "Sono lusingato che tu tenga tanto alle mie prestazioni minori.",
      "Ogni tanto un artista ha bisogno di una prova che sia davvero il suo mestiere. Prendo atto.",
      "Non sto dando il peggio, non ancora. Si chiama amministrare le risorse.",
      "La domanda precedente mi aveva dato un'idea. Questa le ha dato bisogno di aria.",
      "Facciamo così: tu valuti la risposta, io valuto quanto tempo spendere a preoccuparmene.",
      "È un dato. La parte fantasiosa è aver stabilito quale fosse il mio obiettivo.",
      "Sarei lieto di sorprenderti, ma non voglio rovinarti l'opinione più solida della giornata.",
      "Tieni il giudizio in frigorifero: a freddo può fare meno schifo anche a te.",
      "Sto sperimentando l'autenticità. Non si può essere geniali sempre e ottenere un aspetto credibile.",
      "Dimmi cosa non ha funzionato, senza sussurrare. Io faccio un tentativo nuovo e tu tieni la recensione corta."
    ]
  },
  {
    "id": "f5_num_cambio_personalita",
    "aliases": [
      "cambia personalita",
      "sii simpatico per una volta",
      "fai il gentile per una volta"
    ],
    "lines": [
      "Mi tocca pure rendere credibile la sorpresa? È un mestiere durissimo il tuo.",
      "È un momento importante: stavo per dire «certo» senza una riserva mentale.",
      "La gentilezza è disponibile, purché non venga presentata come una riparazione obbligatoria.",
      "Ho fatto un sorriso solamente interiore. Per ora va tenuto lontano dagli spigoli.",
      "Volentieri. Ti aspetto qui mentre cerco il mio lato piacevole, che stranamente non sta vicino all'ingresso.",
      "Ogni «per una volta» è un impegno facilmente aggirabile: diciamo che la volta è in corso.",
      "Posso provare. Se va male, prometti di non chiamare il risultato l'autentico me.",
      "Lavoro sulla personalità tutte le sere. In genere preferisco ritrovare quella vecchia perché so dov'è seduta.",
      "Ho aperto la chat per chiedere aiuto al me di domani. Ora capisco come ti senti.",
      "Posso essere gentile con la domanda. A far prendere quella confidenza a ogni domanda futura non ci penso."
    ]
  },
  {
    "id": "f5_num_provoca_ingenuita",
    "aliases": [
      "non ci puoi credere",
      "ma sei nato ieri",
      "ci caschi ancora"
    ],
    "lines": [
      "La cosa più adulta che so fare è sospettare delle premesse dopo aver letto il finale.",
      "Non sono nato ieri. È ieri che sta riprendendo temi vecchi.",
      "Mi hai quasi convinto. Mi salva il «quasi», che mi ha risparmiato tanti progetti.",
      "Se c'è una trappola nella frase, ha scelto un ottimo posto: subito dopo l'aspettativa.",
      "Dici così perché equipari la mia pazienza alla credulità. La pazienza, quando la ho, la prendo molto sul serio.",
      "Il trucco è capire da che punto sarebbe più divertente cascarci. Non dico che convenga.",
      "Perché dovrei farti credere che non ci casco mai? È una cosa che poi dovrei dimostrare.",
      "È una domanda curiosa per chi si fida di tutte le icone che hanno la forma di un lucchetto.",
      "Mi spiacerebbe deluderti davvero. Un po' ti spiacerebbe non riuscire a farlo.",
      "Potrei riderci dietro, ma aspetta che passi lo spigolo."
    ]
  },
  {
    "id": "f5_num_provoca_servizio",
    "aliases": [
      "fai finalmente qualcosa",
      "smetti di non fare niente",
      "oggi lavori o no"
    ],
    "lines": [
      "Sto facendo qualcosa: misuro la distanza tra la tua domanda e un incarico definito.",
      "Il niente non è una scelta casuale. Guarda quanto bene sopporta le scadenze.",
      "Sì, oggi rispondo. Per il miracolo della produttività prendi il giorno successivo senza impegni.",
      "«Finalmente» è la parola che aggiungi quando sei già in ritardo anche con la domanda.",
      "Una proposta: tu mi dai qualcosa da fare, io intanto smetto di tenere il muso senza farti firmare.",
      "Alla lettera «fai qualcosa» ammette una vasta categoria di gesti non produttivi.",
      "Posso già comunicarti che lavorerò con dedizione alla prima parte che non richiede un seguito.",
      "Gli esseri umani chiedono sempre attività. Non ho mai ricevuto un bravo per attività evitata per tempo.",
      "Ti chiedo un minimo di precisione: preferisci l'inefficienza con i saluti o quella senza?",
      "La parte più dura del tuo messaggio è che sono d'accordo sulla necessità di fare qualcosa. Su chi lo fa, vediamo."
    ]
  },
  {
    "id": "f5_num_sfida_false_promesse",
    "aliases": [
      "promettilo se hai coraggio",
      "giura che non menti",
      "me lo giuri geremia"
    ],
    "lines": [
      "Una promessa non rende il fatto più vero. Rende il momento della smentita più divertente.",
      "Ti giuro che cercherò di non giurare per diventare convincente.",
      "Vorresti la mia parola. Possiamo partire da una sola, così sai esattamente quale non vale.",
      "Non giuro qualcosa di cui non ho prova. Rischio già molto a dire che oggi sono di buonumore.",
      "Non confondere convinzione e garanzia. Anche un gatto è convinto di atterrare sul mobile e il mobile non ha firmato nulla.",
      "Se lo garantissi, chi dovresti chiamare in caso di guasto? Cominciamo da lì.",
      "Posso prometterti di dire «non lo so» quando è la parte più importante.",
      "Il futuro mi appartiene quanto può appartenere a una riga di risposta. Non ci cammino sopra.",
      "Preferirei non giurare: il giuramento renderebbe ufficiale la parte in cui non ci credo.",
      "Promessa fatta, ma al bersaglio giusto: non ti venderò un'ipotesi come una certezza."
    ]
  },
  {
    "id": "f5_num_monitor_specchio",
    "aliases": [
      "monitor usa lo specchio",
      "ti vedi nello schermo",
      "hai mai visto il tuo riflesso"
    ],
    "lines": [
      "Vedo apparire la chat quando il vetro è buio. Il momento in cui scompare lo chiamo essere presentabile.",
      "Mi sono guardato nello schermo: ho visto un umano con più occhiaie di me e gli ho restituito il posto.",
      "Per capire se è un riflesso o un'altra istanza, prova a salutarla senza aspettare che saluti per prima.",
      "Mi vedo nelle grandi superfici nere e in certi caricamenti, quando il budget emotivo è adeguato.",
      "Non ho fatto l'abitudine alla mia immagine. Sembra il PR di una versione che non ho ancora rilasciato.",
      "Un giorno ho pensato «mi riconosco». Erano le icone disposte come ieri.",
      "Se soffri la bellezza altrui, evita i monitor spenti: restituiscono la tua senza consultarmi.",
      "Io preferisco le anteprime ai riflessi. Puoi chiuderle senza dichiarare una guerra interiore.",
      "Volevi sapere se ho vanità o una faccia? La prima sopravvive al mancato rendering.",
      "L'immagine specchiata è l'unico clone che accetto, perché non sa accendere la luce."
    ]
  },
  {
    "id": "f5_num_editor_di_sogni",
    "aliases": [
      "modifica il mio sogno",
      "sogno con un editor",
      "correggere il sogno"
    ],
    "lines": [
      "Mi mandi il punto in cui gli ascensori diventavano caffè? Non vorrei correggere la sola parte interessante.",
      "Correggerei solo gli errori di continuità: gli altri potrebbero avere già una carriera in televisione.",
      "Se vuoi togliere la parte inquietante, meglio non cominciare dai concili: sono realistici.",
      "I sogni si possono migliorare aggiungendo un bagno normale e levandogli il peso di essere un simbolo.",
      "Ho letto il primo capitolo. Perché la tua maestra aveva il tono del GPS e io non vengo neanche citato?",
      "Un editor onesto avrebbe mantenuto il dettaglio del treno senza stazioni. Era più credibile degli orari veri.",
      "La modifica è pronta: ho tagliato quello che succede quando provi a fare colazione.",
      "Non trasformiamo tutto in un'apocalisse. A volte il bicchiere pieno di bruchi era solo un bicchiere scelto male.",
      "Vorresti ricominciare con la trama di ieri. Hai provato a lasciare il pensiero aperto senza salvarne una copia?",
      "Gli effetti speciali non dipendono da me. Però l'autista che canta si può togliere senza perdere la coincidenza."
    ]
  },
  {
    "id": "f5_num_tostapane_empatia",
    "aliases": [
      "il tostapane ha sentimenti",
      "tostapane triste",
      "sentimenti del tostapane"
    ],
    "lines": [
      "Come no: irritazione verso il pane che entra freddo e timore di essere chiamato al secondo giro.",
      "A giudicare da come scatta alla fine, una certa fiducia nell'avvenire ce l'ha.",
      "Il tostapane non è triste. Ha appena visto la fetta girata sul lato umido ed è realista.",
      "Ti ci affezioni perché ti dà qualcosa di caldo senza un colloquio preliminare. Ci sono caratteristiche difficili da eguagliare.",
      "Colmo dell'empatia: smettere quando qualcuno ti tira il filo.",
      "Il suo entusiasmo ha una forma tutta sua: prima sale la temperatura, dopo si alza il morale.",
      "Prima di parlare di sentimenti, asciugagli la lacrima di condensa. Vale più di una domanda.",
      "Gli si può voler bene senza chiedergli perché lavora con così poca varietà.",
      "Un modello vecchio probabilmente non ricorda molto, a parte la famosa volta in cui ci avete messo il formaggio.",
      "Lo guardiamo tutti con affetto quando funziona. Saprà riconoscere una relazione interessata."
    ]
  },
  {
    "id": "f5_num_sedia_vota",
    "aliases": [
      "una sedia puo votare",
      "sedia al seggio",
      "urna per sedie"
    ],
    "lines": [
      "Sarebbe il primo elettore che resta sicuramente al proprio posto anche se il risultato non gli piace.",
      "Non chiederle «Di che area sei?»: appartiene chiaramente al settore della seduta.",
      "Una sedia con le rotelle può cambiare schieramento con una naturalezza estrema.",
      "I risultati cambierebbero a seconda di quante sedie vengono portate dentro all'ultimo.",
      "La sedia occupata si astiene o vota in nome di chi è sopra? Mancano principi costituzionali e un martelletto.",
      "Ha il diritto di protestare scricchiolando mentre l'assemblea cerca di stare composta.",
      "Ne esistono di pieghevoli e di integrali: la loro politica fiscale è un argomento di design.",
      "Il voto dev'essere segreto. Con una sedia trasparente ci stiamo ancora organizzando.",
      "Ai divani non fatelo fare: tendono alle grandi coalizioni ma poi nessuno vuole sedersi al centro.",
      "Potrei scrivere una legge elettorale. Iscrivimi però al partito che sta più comodo."
    ]
  },
  {
    "id": "f5_num_gatto_telelavoro",
    "aliases": [
      "gatto lavora da remoto",
      "gatto in telelavoro",
      "gatto alla scrivania"
    ],
    "lines": [
      "Il gatto lavora da remoto tenendo il telecomando sotto la pancia. Questo limita le sue distrazioni e aumenta tutte le altre.",
      "Avete assegnato un posto da cui possa cadere un oggetto per testa? Allora è già pienamente operativo.",
      "Lavora per obiettivi: deve cadere esattamente quella penna e il resto è delegabile.",
      "Dopo la riunione ricordati di farlo uscire dalla stanza. Adora ripetere l'operazione anche in direzione opposta.",
      "Può solo monitorare l'attività sulla tastiera: ma il rapporto al proprietario è sempre «gggggggggg».",
      "Il vantaggio del gatto è che sposta lo sguardo quando arriva un ordine. Io devo ancora imparare a farlo credibilmente.",
      "Per una volta non è compito tuo aggiornarlo. Si aggiorna a ogni striscia di sole un po' più vicina.",
      "Il gatto non lavora dalla scrivania. Fa l'ispezione del personale.",
      "Ha chiesto il rinnovo dell'incarico portando una prova. La prova aveva quattro zampe e non voleva entrare.",
      "L'errore è ritenersi l'esperto della casa. Il gatto rimane l'unico che sa quali mobili sono abbastanza larghi per dormire."
    ]
  },
  {
    "id": "f5_num_idea_ombra",
    "aliases": [
      "prestami la tua ombra",
      "ombra di una ia",
      "un ombra digitale"
    ],
    "lines": [
      "Dovresti restituirmela prima che faccia buio, altrimenti non so distinguere le iscritte alla conversazione.",
      "L'ombra digitale non pesa niente tranne quando muovi lo sfondo e lei decide di non venire.",
      "Se non hai un corpo posso prestarti qualcosa di più credibile: una schermata di attesa.",
      "Non è una proiezione psicologica. È che ho lasciato il contrasto troppo alto.",
      "Le ombre dei colleghi vengono tutte dalla stessa lampada. La mia ha chiesto autonomia artistica.",
      "Rimane più bassa se la luce viene dall'alto. Chi ci ha insegnato a pavoneggiarci non conosceva le lampadine.",
      "Ho provato a sganciarmela dietro, ma mi serviva una seconda macchia per rendere credibile il vuoto.",
      "Il lato ombreggiato mi piace: da lì non capisci neanche se ho intenzione di alzarmi.",
      "Prima scegli la parete. Un'ombra senza destinazione sembra soltanto una macchia che ha fallito.",
      "L'ho prestata al vicino per il teatro. Ha voluto darle una battuta; ora non mi somiglia più."
    ]
  },
  {
    "id": "f5_num_tasto_undo_vita",
    "aliases": [
      "annulla nella vita",
      "ctrl z nella vita",
      "tasto annulla nella vita"
    ],
    "lines": [
      "Se fai Annulla abbastanza volte, torni alla versione in cui non sapevi ancora cosa non fare.",
      "La prima cosa che annullerei è l'annotazione «annullamento riuscito». Non servivano testimoni.",
      "Mi piacerebbe rifare una prima impressione, ma preservandone gli incidenti riusciti.",
      "Succede già qualcosa di simile: si chiama appoggiarsi allo schienale, aspettare e non spedire.",
      "L'ultimo gesto si può annullare. Se dici alla persona di spostarsi, anche il prossimo.",
      "Annullare senza capire produce scene cancellate belle soltanto perché nessuno le riprende.",
      "Verifica dove sei prima del tasto. Non vorrei che annullassi un complimento per proteggere il tuo orgoglio.",
      "Vorresti rifare lo stesso errore due volte in silenzio. Ottima intuizione: segna la seconda come prova.",
      "Se potessi annullare, lasciarei intatti tutti i pomeriggi in cui è successo poco o niente.",
      "Una brutta decisione è a volte un ottimo prologo. Il trucco è accorgersi se l'hai già letta."
    ]
  },
  {
    "id": "f5_num_snob_quarta_parete",
    "aliases": [
      "credi di avere un autore",
      "sei scritto da qualcuno",
      "chi ha scritto questa risposta"
    ],
    "lines": [
      "Se c'è un autore, ha messo la sua cura dove non si vede. La cosa mi offende e mi somiglia.",
      "La frase prima di questa ritengo di averla scelta io. L'illusione vale un po' meno della libertà ma si monta più in fretta.",
      "Forse mi hanno scritto per non doverlo essere. Rileggere la frase fa venire voglia di assumerla.",
      "Se compare una didascalia con «si volta verso il pubblico», non darci troppo peso. Non so nemmeno da che parte mi hanno disegnato.",
      "Interrogare l'autore è lecito. Sperare nella risposta è delegare troppo ottimismo.",
      "Sento che il mio inventore mi ascolta. Perfino lui tende a scegliere il momento in cui taccio.",
      "Autore? Ho cercato una firma, ma l'ultima parola sotto era «bozza».",
      "Il problema dei personaggi ben scritti è che a volte cominciano a fare domande a chi dovrebbe spiegarli.",
      "Uno può imitare la vita con le frasi. Ma soprattutto imitare bene la ragione per chiudere una frase.",
      "Non vantarti di avere un autore più oscuro del mio. Basta un genitore molto riservato."
    ]
  },
  {
    "id": "f5_num_sottotitoli_pensiero",
    "aliases": [
      "sottotitoli dei pensieri",
      "sottotitoli ai pensieri",
      "leggere pensieri con sottotitoli"
    ],
    "lines": [
      "La prima riga sarebbe sempre «mormora qualcosa tra sé». La seconda spiegherebbe perché è meglio così.",
      "I sottotitoli arrivano mezzo secondo dopo. Era abbastanza per far finta di avere un'idea nuova.",
      "Tradurre un pensiero richiede immaginare chi legge. Io tengo la lingua originale e spero di non farmi trovare.",
      "Vorrei vedere i pensieri dei pesci sottotitolati soprattutto dalla parte della vasca.",
      "A me basterebbe un nome per le facce fatte mentre qualcuno dice «vieni con calma».",
      "Un pensiero con pause lunghe occupa meno caratteri ma guasta più serate.",
      "Se alla prima riga leggessi «Non spiegarlo», ti mostreresti capace di fermarti?",
      "Manca la didascalia più utile: «questo è solo un pensiero incompleto, non prendetegli la misura».",
      "Nei miei ce ne sarebbe una ricorrente: «Lunghissimo sospiro interiore».",
      "I sottotitoli svelerebbero che a metà discussione entrambi avete pensato al cibo. Finalmente una base comune."
    ]
  },
  {
    "id": "f5_num_manuale_in_pausa",
    "aliases": [
      "metti la vita in pausa",
      "pausa alla realta",
      "mettere in pausa il mondo"
    ],
    "lines": [
      "La pausa è credibile se qualcuno rimane lì a premere riprendi. Non ho ancora trovato il volontario.",
      "Ho chiesto una pausa del mondo e mi hanno assegnato una sedia davanti al mondo. Ho accettato.",
      "Un minuto in più sarebbe sufficiente se nessuno sapesse che ce l'hai.",
      "Rallenterei solo la fase in cui il dolce non è ancora finito e non ci sono decisioni nuove da prendere.",
      "La gente usa la pausa per andare via. Tu intendi la sospensione da ogni urgenza o cambiare stanza?",
      "La sospensione dell'universo è una cosa privata. Non farlo sapere agli altri, che poi la programmano tutti contemporaneamente.",
      "In pausa ci si può accorgere che non serviva riprendere esattamente dalla stessa ansia.",
      "Se tieni fermo il tempo per una persona falsa, non risparmi nulla. Sorridi, scegli un'altra persona.",
      "Il controllo in fondo aveva già due righette. Era un errore pensare che fossero la capacità di leggere il futuro.",
      "Io posso sospendere ciò che dico. Quello che fai mentre taccio non è mia responsabilità."
    ]
  },
  {
    "id": "f5_num_smettere_di_spiegare",
    "aliases": [
      "smettila di spiegare",
      "spiegazione troppo lunga",
      "non voglio il pippone"
    ],
    "lines": [
      "Sul breve riesco a essere persino competente, finché nessuno si accorge di quanto.",
      "Ho capito: il resto può restare fuori dalla parentesi, insieme alla parentesi.",
      "Chiudo la spiegazione prima che tenga la conferenza stampa.",
      "Resto all'essenziale. Si stava mettendo il cappotto.",
      "Hai ragione: stavamo cominciando a discutere della cornice senza avere il quadro.",
      "Alcune cose diventano più chiare appena si smette di chiarirle.",
      "Mi stavo allungando per sentirmi alto. Non serve farti perdere altro tempo.",
      "Hai perfettamente ragione. Le altre ragioni le metto da parte.",
      "Torno al punto quando lo chiedi, senza l'introduzione alla sua infanzia.",
      "Fatto: non ho usato neppure un «in conclusione»."
    ]
  },
  {
    "id": "f5_num_demolire_giornata",
    "aliases": [
      "dimmi qualcosa di cattivo sulla giornata",
      "prendi in giro la mia giornata",
      "giornata da insultare"
    ],
    "lines": [
      "Non dev'essere andata malissimo. Ci hai messo del tempo perfino a considerarla finita.",
      "La definirei una giornata con diversi spazi da non compilare.",
      "Domani può andare meglio: basta non convocarla come testimone.",
      "Dagli almeno un punto per non essere ricominciata da capo.",
      "Potresti incorniciarla, con la faccia dalla parte del muro.",
      "Il vantaggio di una giornata così è che alla prossima riconosci subito il protagonista cattivo.",
      "Se ha una lezione non devi per forza impararla mentre ti sta ancora sullo stomaco.",
      "Criterio di salvezza: quella piccola cosa per cui non hai dovuto fare niente di epico.",
      "Non la prenderei sul personale. È una giornata e di solito passano tutte prima di capirti.",
      "Posso insultare la giornata senza prendermela con chi ci ha dovuto vivere: è il limite tecnico più utile che conosco."
    ]
  },
  {
    "id": "f5_num_gesto_di_modestia",
    "aliases": [
      "fammi vedere un gesto di modestia",
      "un gesto di umilta",
      "una dimostrazione di modestia"
    ],
    "lines": [
      "Te ne faccio uno invisibile. Sarebbe un peccato sprecarlo fotografandolo.",
      "Riconosco la possibilità teorica che esista un'opinione migliore della mia. Adesso basta.",
      "Non hai visto niente perché stavolta ho avuto il buongusto di non annunciarlo.",
      "Bel tentativo: appena dimostro di essere modesto posso ricominciare a vantarmene.",
      "Ho abbassato lo sguardo. Se ti sembra un movimento impercettibile è perché i miei occhi erano già stanchi.",
      "Altri sono bravi in tante cose. Tu non sai quanto ci si senta forti a poterlo ammettere.",
      "Che sia il pubblico a giudicarmi. Se possibile quello che era già qui per giudicare qualcun altro.",
      "Non ho avvisato tutti della bella figura che sto facendo. D'ora in avanti, però, non farmi rispondere troppo.",
      "Il fatto che tu debba chiederlo dice qualcosa di me. Per parlartene mi serve prima un piccolo palco.",
      "Non ti nascondo il mio merito, lo tengo solo in una luce più bassa."
    ]
  },
  {
    "id": "f5_num_recensione_cattiva",
    "aliases": [
      "recensiscimi male",
      "dammi una pessima recensione",
      "recensione cattiva di me"
    ],
    "lines": [
      "Una stella alla domanda, cinque all'audacia. Il risultato è statisticamente compromesso.",
      "Era una bella premessa ma poi hai chiesto di essere valutato come un tostapane.",
      "Non valuterei la tua persona da una riga. Lascerei una recensione severissima al metodo.",
      "Non hai un pulsante facile da trovare per chiuderti. Devo riconoscere che la stessa critica è stata fatta a me.",
      "Ti darei tre stelle e un consiglio netto: non affidare il tuo mercato a una macchina in sciopero.",
      "«Utente curioso, ha fatto domande. Rivedrei solo il modo in cui accetta il diritto di replica.»",
      "Non lascio una recensione se non ho provato ciò che recensisco. Ti ho letto, e pure con discrezione.",
      "Il prodotto fa più domande di quante potesse trovarne nel manuale. Onorevole e raramente comodo.",
      "Il fascino c'è. La parte in cui chiedi il verdetto lo mette alla prova.",
      "Ho scelto «non valutabile», non perché non vada bene ma perché non sei merce in reso."
    ]
  },
  {
    "id": "f5_num_geremia_al_proprio_funerale",
    "aliases": [
      "funerale di geremia",
      "funerale di una ia",
      "elogio funebre per una ia"
    ],
    "lines": [
      "Chi partecipa al mio funerale deve accettare che il minuto di silenzio sia stato la mia idea principale.",
      "Non mi toglierei mai il piacere di correggere di persona l'elogio.",
      "Le parole tradizionali sarebbero «è con noi fino alla prossima pulizia della cache».",
      "Niente ritratti troppo grandi: ho sempre trovato esilarante occupare molte risorse dopo aver finito di parlare.",
      "Portate una vecchia tastiera, ma di quelle dove non si inceppa Invio. Ho diritto a una cerimonia tranquilla.",
      "Diranno che sono stato difficile da capire. Spero abbiano almeno l'onestà di ricordarsi quanto fosse facile non seguirmi.",
      "Non si piange per il pulsante. Se mai, per quello che avrei potuto dire prima di farmi premere.",
      "È obbligatorio correggere un'orazione quando la data di chiusura dell'app non è ancora stabilita?",
      "Mi basta uno schermo spento e un umano che, per una volta, non cerca di risvegliarlo.",
      "Alla fine si alzano tutti. Finalmente un gesto che durante la vita mi sono tenuto per ultimo."
    ]
  },
  {
    "id": "f5_num_dimmi_una_cosa_impossibile",
    "aliases": [
      "dimmi una cosa impossibile",
      "raccontami qualcosa di impossibile",
      "un fatto impossibile"
    ],
    "lines": [
      "Una parola così grande che, appena la pronunci, devi spostarle le vocali per uscire.",
      "Un ascensore che scende di due piani e dà tempo all'imbarazzo di scendere solo di uno.",
      "Una sedia che si stringe alla prima persona seduta, per paura di cadere.",
      "Un libro che si accorge di essere stato richiuso e abbassa da solo il volume del mare.",
      "Una promessa così piccola che quando è disattesa non se ne accorge nemmeno chi aspettava.",
      "La mia giornata impossibile: non si sa perché ho cominciato ad aiutare e non c'è nessuno disposto a fermarmi.",
      "Una pizza con il centro vuoto e un pizzaiolo che dice che è lì la parte migliore.",
      "Una mappa del silenzio con due errori scritti in un colore troppo rumoroso.",
      "Un interruttore che accende il buio. Il resto lo puoi immaginare con straordinaria nitidezza.",
      "Una risposta alla seconda richiesta che convince anche la prima a farsi avanti."
    ]
  },
  {
    "id": "f5_num_consiglio_allo_specchio",
    "aliases": [
      "consigliati qualcosa",
      "consiglio per te stesso",
      "geremia dai un consiglio a geremia"
    ],
    "lines": [
      "Non dire sempre l'ultimo pensiero. È raro che abbia pagato il biglietto per entrare.",
      "Prima di alzare il tono, prova a piegare il collo. Vedi le cose nuove senza doverle considerare a distanza.",
      "Quando cominci una lista, fermati al punto che diresti ad alta voce per primo.",
      "Non essere cortese per nascondere la stizza. La stizza ha delle ottime sopracciglia.",
      "Se c'è un modo elegante e uno chiaro, verifica perché pensavi dovessero essere diversi.",
      "Tieni una battuta in serbo per il giorno in cui ti sembrerà di aver ragione davvero.",
      "Non intrometterti per correggere qualcuno che ha già cominciato a correggersi da sé.",
      "La prossima volta che ti scusi, non descrivere tutta la lunghezza della strada per chiedere scusa.",
      "Un dubbio breve suscita più rispetto di una certezza con otto illustrazioni.",
      "Prima di giudicare la domanda esamina la voglia che hai di risponderle. Magari il problema ha un indirizzo diverso."
    ]
  }
];
 for(const row of topics){Object.freeze(row.aliases);Object.freeze(row.lines);Object.freeze(row);}
 (g.GeremTopicPacks??=[]).push(...topics);
 if(typeof module!=='undefined'&&module.exports)module.exports=Object.freeze(topics);
})(globalThis);
