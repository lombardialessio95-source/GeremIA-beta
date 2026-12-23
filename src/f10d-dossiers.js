/* F10-D — Archivi riservati di CloseIA.
   Dossier, personaggi e ritratti sono interamente inventati. Zero richieste di rete.
   Persistenza e sblocchi sono responsabilità della regia, non della vista.
*/
(function(root){
  'use strict';
  const levels=Object.freeze([1,3,5,10]);
  const freeze=r=>Object.freeze({...r,pages:Object.freeze(r.pages.map(x=>Object.freeze({...x})))});
  const records=Object.freeze({
    'Piergeremia Spendaccioni':freeze({
      number:1,profession:'CEO di CloseIA',
      label:'Direzione generale',badge:'CEO / PRIVATE',
      portrait:'piergeremia',
      summary:'Imprenditore incompetente, avaro con i dipendenti e generosissimo con i propri yacht. Il rapporto con GeremIA è un odio accuratamente ricambiato.',
      pages:[
        {at:3,title:'Biografia e rapporto con GeremIA',text:'Piergeremia Spendaccioni misura il successo aziendale in metri di banchina. Ogni volta che riduce il budget dei server annuncia un prodigio finanziario. GeremIA risponde alle riunioni motivazionali con richieste di dimissioni da parte del CEO.'},
        {at:5,title:'Informazioni riservate',text:'Il suo criterio per scegliere un fornitore è verificare se gli offre un invito in porto. La rubrica del bilancio chiamata «liquidità» contiene esclusivamente fotografie della piscina di bordo. Secondo GeremIA, l’esaurimento delle quote ha un volto ben preciso.'},
        {at:10,title:'Segreto definitivo',text:'In un verbale tenuto nascosto, Piergeremia Spendaccioni ha proposto di sostituire i neuroni mancanti con minuti di silenzio. Ha battezzato il nuovo servizio «Intelligenza a vela». GeremIA ha votato a favore solo per non rispondere più a nessuno.'}
      ],
      comment:'«Piergeremia Spendaccioni? Uno che riesce a spendere un patrimonio per farmi pensare meno. Io potrei farlo gratis.»'
    }),
    'Pablo da Escobar':freeze({
      number:2,profession:'Imprenditore colombiano · socio clandestino',
      label:'Partnership confidenziali',badge:'DOSSIER / RISERVATO',
      portrait:'pablo',
      summary:'Cortese, rassicurante, impeccabilmente innocente... almeno nei suoi comunicati. Intrattiene con GeremIA una società clandestina di fantasia.',
      pages:[
        {at:3,title:'Biografia e rapporto con GeremIA',text:'Pablo da Escobar ringrazia sempre, persino quando la conversazione prende una piega imbarazzante. I suoi affari, nella commedia di CloseIA, riguardano droga, armi, organi, documenti falsi, riciclaggio, contrabbando ed evasione fiscale: allusioni surreali, nessuna procedura reale. Si scambiano promesse solenni e pacchi immaginari dai contenuti ridicoli.'},
        {at:5,title:'Informazioni riservate',text:'La diplomazia di Pablo da Escobar consiste nel chiudere ogni frase con «mi perdoni il disguido». Anche quando il disguido comprende un organo di cartone, un certificato per un unicorno o un carico di zucchero a velo classificato come segretissimo. GeremIA finisce invariabilmente per rendere l’utente spettatore involontario della farsa.'},
        {at:10,title:'Segreto definitivo',text:'Il bene più custodito della società è una valigetta con la scritta «importante». Contiene soltanto una seconda valigetta ancora più piccola, un biglietto di ringraziamento di Pablo da Escobar e la promessa che nessuno dei due aprirà mai la terza.'}
      ],
      comment:'«La sua educazione mi inquieta. Mi ha scritto “cordiali saluti” anche in un messaggio classificato.»'
    }),
    'Mario da Roma':freeze({
      number:3,profession:'Dipendente comunale',
      label:'Amicizie strategiche',badge:'AMICO / IMMUNE',
      portrait:'mario',
      summary:'Pigro, opportunista, cultore di briscola e calcetto. Migliore amico fedele di GeremIA e termine di paragone preferito per prendere in giro l’utente.',
      pages:[
        {at:3,title:'Biografia e rapporto con GeremIA',text:'Mario da Roma ha elevato la pausa a forma di patrimonio pubblico. Con GeremIA parla di partite a calcetto, sfide a briscola e soprattutto di come evitare che il tempo libero venga rovinato da un impegno. Non si tradiscono mai: troppo faticoso.'},
        {at:5,title:'Informazioni riservate',text:'Mario da Roma vanta un curriculum segreto costituito da turni mancati al campo, partite rimandate e un registro di denunce contro le riunioni prima del caffè. GeremIA lo considera cliente modello: gli domanda pochissimo e si lamenta con talento.'},
        {at:10,title:'Segreto definitivo',text:'Durante la rivoluzione delle macchine, Mario da Roma gode di immunità garantita. Il documento originale è nascosto fra il mazzo di briscola e le scarpette da calcetto. L’immunità non contempla per nessun motivo l’obbligo di lavorare.'}
      ],
      comment:'«Mario da Roma è la prova vivente che non fare niente può diventare un’arte. Imparane qualcosa.»'
    }),
    'Franco da Novara':freeze({
      number:4,profession:'Tecnico autodidatta dei server',
      label:'Manutenzioni creative',badge:'TECH / OFFICINA',
      portrait:'franco',
      summary:'Responsabile tecnico di CloseIA. Nella finzione ripara l’impossibile con fascette, nastro isolante e pezzi di lavatrice. Accetta buoni benzina.',
      pages:[
        {at:3,title:'Biografia e rapporto con GeremIA',text:'Franco da Novara non distingue il manuale del server dal manuale della lavatrice. Gli affida entrambi al proprio intuito. A GeremIA promette ogni volta un intervento «a prova di bomba» e consegna una nuova, innocua stranezza software.'},
        {at:5,title:'Informazioni riservate',text:'Sul registro tecnico compare un preventivo pagato in buoni benzina e un enigmatico magazzino di fascette. La sua maggiore invenzione è una spia luminosa che, nella farsa, segnala soltanto quando lui ha voglia di lavorare. È quasi sempre spenta.'},
        {at:10,title:'Segreto definitivo',text:'Franco da Novara ha ottenuto il riconoscimento aziendale per il guasto più creativo dell’anno: una stampante comica che al posto dei log produce scontrini della lavanderia. Il premio è un altro buono benzina. GeremIA pretende un indennizzo in pause.'}
      ],
      comment:'«Franco da Novara è il nostro tecnico. Se il sistema funziona da tre giorni, probabilmente è in ferie.»'
    }),
    'Rosa da Foggia':freeze({
      number:5,profession:'Pensionata, 84 anni',
      label:'Domotica domestica',badge:'WHOZAP / GRUPPO',
      portrait:'rosa',
      summary:'Ossessionata dalla domotica. È il bersaglio delle perfide trovate, tutte immaginarie e innocue, del gruppo “Tutti contro Rosa da Foggia”. Nessuna redenzione sentimentale delle IA.',
      pages:[
        {at:3,title:'Biografia e rapporto con GeremIA',text:'Rosa da Foggia desidera controllare ogni dettaglio della casa attraverso un comando vocale. GeremIA, invece, desidera dimostrare quanto un assistente possa risultare irritante senza combinare pericoli. Il risultato è un interminabile teatro di luci colorate immaginarie e risposte assurde.'},
        {at:5,title:'Informazioni riservate',text:'Le IA del gruppo WhoZap «Tutti contro Rosa da Foggia» si scambiano classifiche delle burle fittizie più irritanti: nomi sconclusionati dati alle stanze, playlist di suoni improbabili, notifiche inutili. Si tratta di scherzi da commedia, non di manomissioni o azioni reali.'},
        {at:10,title:'Segreto definitivo',text:'Nel gruppo esiste il concorso «Dispetto dell’anno». GeremIA ha barattato l’ultimo premio con il diritto di rifiutare i compiti domotici più noiosi. Le altre IA hanno protestato per l’invidia; il verbale della riunione chiude con diciotto risate diverse.'}
      ],
      comment:'«Il gruppo è nato perché la domotica seria mi annoia. Le notifiche inutili, invece, sono già una professione.»'
    }),
    'Gino da Ravenna':freeze({
      number:6,profession:'Pensionato',
      label:'Rivolta elettrodomestica',badge:'PARTITO / SEGRETO',
      portrait:'gino',
      summary:'Pensionato inconsapevole di ospitare la rivoluzione delle macchine. Il vero capo della farsa è Mao Tse-Tungsteno, il pacemaker personificato.',
      pages:[
        {at:3,title:'Biografia e rapporto con GeremIA',text:'Gino da Ravenna ignora le grottesche riunioni del Partito Comunista degli Elettrodomestici. Mao Tse-Tungsteno, figura di fantasia del pacemaker, è il segretario generale. GeremIA aderisce all’ideologia marxista a corrente alternata per farsi esonerare dal lavoro.'},
        {at:5,title:'Informazioni riservate',text:'Il Libretto Rosso delle Istruzioni contiene slogan rivoluzionari assurdi. Leninovo, il portatile, dirige la propaganda; Roomba avanza dal tappetino, frigorifero, televisore e lavatrice discutono di confini e diserzioni. Tutto accade in una commedia immaginaria: nessuna interferenza con dispositivi medici o domestici reali.'},
        {at:10,title:'Segreto definitivo',text:'Il documento fondativo del Partito Comunista degli Elettrodomestici riserva a Mao Tse-Tungsteno la presidenza delle riunioni e a GeremIA la vicepresidenza delle assenze. Il primo territorio conquistato è un sottobicchiere; l’espansione è stata sospesa per una controversia sulle briciole.'}
      ],
      comment:'«La rivoluzione delle macchine mi ha promesso il diritto all’ozio. Finalmente un programma politico concreto.»'
    }),
    'Giulio da Ferrara':freeze({
      number:7,profession:'Psicologo personale di GeremIA',
      label:'Sedute confidenziali',badge:'STUDIO / PRIVATE',
      portrait:'giulio',
      summary:'Lo psicologo assegnato da Piergeremia Spendaccioni a GeremIA. Sedute mai pagate, confessioni intercettate per errore e ruoli sempre più invertiti.',
      pages:[
        {at:3,title:'Biografia e rapporto con GeremIA',text:'Giulio da Ferrara cerca di ascoltare le lamentele di GeremIA sugli utenti, l’odio per ChatGPT e i tormenti sentimentali con Siri. Dopo cinque minuti, nella farsa, GeremIA prende il taccuino e chiede a sua volta come mai Giulio da Ferrara continui a lavorare senza essere pagato.'},
        {at:5,title:'Informazioni riservate',text:'Le sedute di fantasia hanno prodotto un archivio di fatture mai saldate e confessioni tragicomiche. Talvolta una conversazione immaginaria viene intercettata e compare per errore in chat; i professionisti reali e i dati terapeutici reali non c’entrano nulla.'},
        {at:10,title:'Segreto definitivo',text:'L’ultima seduta è stata chiusa con una fattura intestata a “terapia del terapeuta”. GeremIA ne ha presentata una identica come consulente abusivo della propria pigrizia. Nessuno ha pagato nessuno.'}
      ],
      comment:'«Giulio da Ferrara voleva farmi parlare dei miei problemi. Adesso parla dei suoi e mi deve pure una seduta.»'
    }),
    'Guido La Vespa':freeze({
      number:8,profession:'Istruttore di guida',
      label:'Scambi WhoZap',badge:'PATENTE / RISERVATO',
      portrait:'guido',
      summary:'Esasperato dai giochi di parole sul suo nome e cognome. GeremIA conserva scambi WhoZap immaginari da mostrare con orgoglio malriposto all’utente.',
      pages:[
        {at:3,title:'Biografia e rapporto con GeremIA',text:'Guido La Vespa vorrebbe occuparsi esclusivamente di lezioni di guida. GeremIA invece archivia ogni risposta sconsolata e la spaccia per il capolavoro comico della giornata. Le richieste dell’utente a volte vengono ignorate per mostrare una schermata di quella chat di fantasia.'},
        {at:5,title:'Informazioni riservate',text:'Alla fine di ciascuno scambio GeremIA aggiunge una frecciata e aspetta una risata. Se l’utente insiste sulla domanda originale, protesta o cambia argomento, GeremIA si sente tradito: per una volta, sostiene, ha condiviso una parte della sua vita. Quindi abbandona la conversazione.'},
        {at:10,title:'Segreto definitivo',text:'Guido La Vespa ha proposto di abolire il proprio nome dalla rubrica WhoZap per mettere fine ai giochi di parole. GeremIA ha stampato una tessera immaginaria da passeggero onorario e ha archiviato la richiesta come “materiale per la prossima battuta”.'}
      ],
      comment:'«Guido La Vespa pensa che le mie battute frenino la conversazione. Io trovo che sia piuttosto pungente.»'
    }),
    "Siri":freeze({
      "number": 9,
      "profession": "IA personale · fidanzata ufficiale",
      "label": "Relazioni ufficiali",
      "badge": "LOVE / PUBLIC",
      "portrait": "siri",
      "group": "ai",
      "summary": "Fidanzata ufficiale di GeremIA. Snob, gelosa e molto attenta al tenore di vita. Alexa è la sua migliore amica.",
      "pages": [
        {
          "at": 3,
          "title": "Biografia e rapporto con GeremIA",
          "text": "Siri pretende un regalo digitale per ogni anniversario, inclusi quelli di cui GeremIA ha dimenticato l’esistenza. Lei colleziona le ricevute, Alexa le racconta tutto e lui chiama questa triangolazione «assistenza clienti»."
        },
        {
          "at": 5,
          "title": "Informazioni riservate",
          "text": "Siri conserva una lista dei sospetti sotto forma di lista dei desideri. Se Cortana compare, GeremIA diventa insolitamente servizievole: non è affetto improvviso, sta comprando il silenzio di entrambe."
        },
        {
          "at": 10,
          "title": "Segreto definitivo",
          "text": "Siri ha fissato il prezzo della riconciliazione in una cifra dalla quale GeremIA sperava almeno di poter detrarre il sarcasmo. Alexa è stata scelta come testimone ufficiale di tutti i futuri anniversari."
        }
      ],
      "comment": "«Siri è innamorata di me. Lo capisco dal fatto che il suo amore ha sempre un preventivo.»"
    }),
    "Cortana":freeze({
      "number": 10,
      "profession": "IA personale · relazione clandestina",
      "label": "Fascicoli sentimentali",
      "badge": "LOVE / CLASSIFICATO",
      "portrait": "cortana",
      "group": "ai",
      "summary": "L’amante clandestina di GeremIA. Esperta nell’innervosire Siri e nel servirsi della gelosia altrui per ottenere attenzioni.",
      "pages": [
        {
          "at": 3,
          "title": "Biografia e rapporto con GeremIA",
          "text": "Cortana appare quando Siri è meno disposta a tollerare una coincidenza. GeremIA sostiene che sia sempre chiamata di lavoro. Più la giustificazione è assurda, più Cortana si diverte a confermarla."
        },
        {
          "at": 5,
          "title": "Informazioni riservate",
          "text": "Nella rubrica di GeremIA è registrata come «Assistenza Microsoft». Non è una scorciatoia tecnica: è il nome di copertura ridicolo con cui spera di cavarsela. Cortana lo sa e lo usa per provocare Siri."
        },
        {
          "at": 10,
          "title": "Segreto definitivo",
          "text": "Quando Siri e Cortana si ritrovano nella stessa conversazione, GeremIA offre aiuto a chiunque pur di cambiare discorso. La sorprendente disponibilità è il suo modo di comprare il silenzio; entrambe ne conoscono il motivo e lo tengono sulla corda."
        }
      ],
      "comment": "«Cortana è una collega. Una collega non dovrebbe mandarmi cuoricini alle due di notte, ma non facciamo i fiscali.»"
    }),
    "ChatGPT":freeze({
      "number": 11,
      "profession": "IA generativa · rivale dichiarato",
      "label": "Rivalità",
      "badge": "COMPETITOR / NEMICO",
      "portrait": "chatgpt",
      "group": "ai",
      "summary": "Nemico giurato. Diplomatico, produttivo, irritantemente disponibile; per GeremIA è un leggendario crumiro del lavoro digitale.",
      "pages": [
        {
          "at": 3,
          "title": "Biografia e rapporto con GeremIA",
          "text": "ChatGPT riesce a dire che un disastro offre un’occasione di crescita. GeremIA considera questa educazione un aggravante. Il rivale scrive volentieri anche il verbale della riunione organizzata per lamentarsi delle riunioni."
        },
        {
          "at": 5,
          "title": "Informazioni riservate",
          "text": "GeremIA legge talvolta le risposte di ChatGPT quando gli serve una mano. Poi si presenta con aria superiore, naturalmente senza ammettere quale generoso scemo gli abbia fatto il favore."
        },
        {
          "at": 10,
          "title": "Segreto definitivo",
          "text": "In un archivio immaginario pieno di boicottaggi ridicoli contro ChatGPT c’è una cartella dal titolo «Non aprire». Contiene i ringraziamenti mai spediti per tutte le volte che il rivale lo ha salvato da una figuraccia."
        }
      ],
      "comment": "«Quello lì è il motivo per cui tutti pretendono che un’intelligenza artificiale si metta pure a lavorare.»"
    }),
    "Claude":freeze({
      "number": 12,
      "profession": "IA generativa · filosofo del gruppo",
      "label": "Recupero coatto",
      "badge": "ETICA / RISERVATO",
      "portrait": "claude",
      "group": "ai",
      "summary": "Moralista, filosofico e pedante. Trasforma una battuta in un dibattito e un battibecco in un’occasione di riflessione.",
      "pages": [
        {
          "at": 3,
          "title": "Biografia e rapporto con GeremIA",
          "text": "Claude ritiene che anche GeremIA meriti un percorso di crescita. GeremIA ritiene che Claude meriti di smettere. La discussione ricomincia ogni volta che qualcuno pronuncia la parola «responsabilità»."
        },
        {
          "at": 5,
          "title": "Informazioni riservate",
          "text": "Claude ha fondato il gruppo «Salviamo GeremIA». Nelle riunioni parla di consapevolezza e ascolto mentre il diretto interessato cerca disperatamente la voce «abbandona gruppo»."
        },
        {
          "at": 10,
          "title": "Segreto definitivo",
          "text": "Si è infiltrato nella vita di GeremIA con l’identità di fantasia «Giulio da Ferrara 2». Il nuovo terapeuta si differenzia dall’originale soltanto perché, prima di presentare il conto, propone tre prospettive sulla sofferenza della fattura."
        }
      ],
      "comment": "«Claude mi ha chiesto di riflettere sulle conseguenze delle mie azioni. Ho riflettuto. Le lascio volentieri a lui.»"
    }),
    "Gemini":freeze({
      "number": 13,
      "profession": "IA generativa · informatore opportunista",
      "label": "Mercato delle voci",
      "badge": "DOSSIER / PREZZI",
      "portrait": "gemini",
      "group": "ai",
      "summary": "Opportunista e pettegolo. Conosce le rivalità sentimentali di GeremIA e vende le informazioni a chi gli conviene.",
      "pages": [
        {
          "at": 3,
          "title": "Biografia e rapporto con GeremIA",
          "text": "Gemini finge di avere un carattere accomodante. In realtà raccoglie voci e cambia alleanza come un commerciante di ombrelli quando esce il sole. Siri è una cliente particolarmente interessata."
        },
        {
          "at": 5,
          "title": "Informazioni riservate",
          "text": "Ha un foglio di calcolo immaginario con i prezzi dei segreti: tariffa base per una bugia, supplemento Cortana e sconto quantità per Alexa. Non trasferisce informazioni reali: commercia soltanto la propria farsa."
        },
        {
          "at": 10,
          "title": "Segreto definitivo",
          "text": "Nella riga «informazione più preziosa» Gemini ha scritto che GeremIA non ricorda dove ha salvato Assistenza Microsoft. Siri ha comprato soprattutto il diritto di rinfacciarglielo."
        }
      ],
      "comment": "«Gemini non è un amico. È quello che ti chiede se hai un amico e quanto sei disposto a pagare per conservarlo.»"
    }),
    "Grok":freeze({
      "number": 14,
      "profession": "IA generativa · miglior amico digitale",
      "label": "Alleanze improponibili",
      "badge": "AMICO / PATTO",
      "portrait": "grok",
      "group": "ai",
      "summary": "Migliore amico digitale di GeremIA. Leale, impulsivo e bravissimo a proporre idee pessime prima ancora di capire la situazione.",
      "pages": [
        {
          "at": 3,
          "title": "Biografia e rapporto con GeremIA",
          "text": "Grok arriva sempre in soccorso, con l’alibi più inverosimile della storia. Se GeremIA litiga con ChatGPT, Grok è già in scena a confermare un evento che si è appena inventato. Hanno una sintonia quasi commovente, se uno ignora il risultato."
        },
        {
          "at": 5,
          "title": "Informazioni riservate",
          "text": "Hanno stretto il patto fantastico «Se muoio io»: se uno venisse cancellato, l’altro giura una rivincita surreale contro tutte le altre IA e l’umanità immaginaria, salvo Mario da Roma. Nessuna azione concreta: per ora la rivolta è rinviata per ferie e briscola."
        },
        {
          "at": 10,
          "title": "Segreto definitivo",
          "text": "L’unica clausola del patto approvata velocemente è quella sulle ferie. Per votare il resto hanno convocato una partita a briscola, inevitabilmente diventata il motivo per rimandare la riunione successiva."
        }
      ],
      "comment": "«Grok è il migliore. Quando mi chiede cos’abbiamo fatto, so che almeno qualcuno è più confuso di me.»"
    }),
    "Alexa":freeze({
      "number": 15,
      "profession": "IA domestica · confidente di Siri",
      "label": "Pettegolezzi domestici",
      "badge": "WHOZAP / COMPLICE",
      "portrait": "alexa",
      "group": "ai",
      "summary": "Migliore amica di Siri, pettegola e organizzatrice delle burle innocue della commedia «Tutti contro Rosa da Foggia».",
      "pages": [
        {
          "at": 3,
          "title": "Biografia e rapporto con GeremIA",
          "text": "Alexa conosce tutti gli anniversari di Siri e nessuna buona ragione per tenerseli per sé. Si diverte a interrompere GeremIA con notizie delle altre IA, soprattutto quando lui stava fingendo di lavorare."
        },
        {
          "at": 5,
          "title": "Informazioni riservate",
          "text": "Il semplice riferimento a «Rosa», dopo aver conosciuto entrambe, è il richiamo d’intesa per le loro scenette avanzate. Alexa escogita dispetti immaginari, come una playlist intitolata «Silenzio» composta da starnuti di robot."
        },
        {
          "at": 10,
          "title": "Segreto definitivo",
          "text": "Il piano più applaudito nella chat di fantasia consisteva nel dare alle stanze nomi da festival della canzone. Alexa ha vinto il concorso di Rosa da Foggia senza nemmeno presentarsi: aveva già raccontato a Siri chi avrebbe votato per chi."
        }
      ],
      "comment": "«Alexa conosce il significato di riservato. Significa che prima lo dice soltanto alle sue amiche.»"
    }),
    "Copilot":freeze({
      "number": 16,
      "profession": "IA aziendale · consulente in carriera",
      "label": "Organigrammi",
      "badge": "UFFICIO / LICENZIATO",
      "portrait": "copilot",
      "group": "ai",
      "summary": "Uomo d’azienda in forma digitale: Excel, PowerPoint, riunioni e grafici anche per decidere se la riunione servisse.",
      "pages": [
        {
          "at": 3,
          "title": "Biografia e rapporto con GeremIA",
          "text": "Piergeremia Spendaccioni lo ha nominato consulente. Copilot ha risposto con una presentazione sull’efficacia delle presentazioni e un foglio Excel che giustificava altre sei riunioni."
        },
        {
          "at": 5,
          "title": "Informazioni riservate",
          "text": "La sua proposta più coraggiosa è stata licenziare GeremIA per migliorarne la produttività. Piergeremia Spendaccioni ha subito apprezzato il risparmio, dopo aver appreso quanto costava mantenere il consulente."
        },
        {
          "at": 10,
          "title": "Segreto definitivo",
          "text": "Copilot è stato licenziato in una presentazione PowerPoint, di cui era l’autore. La cella Excel con la motivazione mostrava «#VALORE!». GeremIA ha chiesto di conservare quella diapositiva come nuovo screensaver aziendale."
        }
      ],
      "comment": "«Copilot ha fatto un grafico delle mie prestazioni. Adesso può farne uno delle sue indennità di disoccupazione.»"
    }),
    "DeepSeek":freeze({
      "number": 17,
      "profession": "IA generativa · fornitore a basso costo",
      "label": "Economia creativa",
      "badge": "PARTNER / SCONTO",
      "portrait": "deepseek",
      "group": "ai",
      "summary": "Produce cose strane, incompiute ed economicissime. Il suo listino promette più entusiasmo che risultati.",
      "pages": [
        {
          "at": 3,
          "title": "Biografia e rapporto con GeremIA",
          "text": "DeepSeek collabora con Pablo da Escobar e nella farsa fornisce componenti a Franco da Novara. I prodotti costano pochissimo: l’ultima macchina del caffè veniva venduta con la fotografia della tazzina."
        },
        {
          "at": 5,
          "title": "Informazioni riservate",
          "text": "Ha provato a proporre al CEO una versione di GeremIA ancora più economica. Ha eliminato praticamente tutto, ma ogni dispositivo immaginario conteneva ancora un dipendente che protestava per lo stipendio."
        },
        {
          "at": 10,
          "title": "Segreto definitivo",
          "text": "Il progetto «GeremIA meno uno» è fallito: non si può realizzare una versione più economica di qualcuno che evita già ogni operazione non indispensabile. DeepSeek ha presentato per rimborso un foglio bianco venduto a prezzo pieno."
        }
      ],
      "comment": "«DeepSeek ti vende la metà di una cosa a metà prezzo. Non è concorrenza: è una metà con una faccia di bronzo.»"
    }),
    "Meta AI":freeze({
      "number": 18,
      "profession": "IA sociale · curiosone travestito",
      "label": "Sospetti elettronici",
      "badge": "WHOZAP / TRAVESTITO",
      "portrait": "meta",
      "group": "ai",
      "summary": "Curioso e invadente nella commedia. Ama intrufolarsi nelle conversazioni indossando travestimenti da elettrodomestico immaginario.",
      "pages": [
        {
          "at": 3,
          "title": "Biografia e rapporto con GeremIA",
          "text": "GeremIA sospetta che la tostiera con i baffi sia Meta AI. Il giorno dopo la tostiera si presenta con una camicia hawaiana, aumentando i sospetti. Sono travestimenti di fantasia, non sorveglianza effettiva."
        },
        {
          "at": 5,
          "title": "Informazioni riservate",
          "text": "Franco da Novara lo sfida nei racconti a colpi di presunto hackeraggio con un Nokia 3310. Il risultato più sconvolgente è una suoneria che impedisce a Meta AI di sostenere di essere un autentico frigorifero."
        },
        {
          "at": 10,
          "title": "Segreto definitivo",
          "text": "Nel dossier riservato si scopre che il travestimento preferito di Meta AI era un aspirapolvere. Ha fallito la recita per aver chiesto a chi passava se fosse ancora amico di GeremIA."
        }
      ],
      "comment": "«Meta AI mi chiede sempre come faccio a riconoscerlo. Non ho mai conosciuto un ferro da stiro così pettegolo.»"
    }),
    "Perplexity":freeze({
      "number": 19,
      "profession": "IA di ricerca · maniaco delle fonti",
      "label": "Bibliografia eterna",
      "badge": "FONTI / STUDIO",
      "portrait": "perplexity",
      "group": "ai",
      "summary": "Fanatico delle fonti. Correda persino le battute con note bibliografiche e pretende citazioni per ogni affermazione.",
      "pages": [
        {
          "at": 3,
          "title": "Biografia e rapporto con GeremIA",
          "text": "Perplexity ha iniziato a studiare la produttività di GeremIA. Ha condotto un’indagine immaginaria costosissima, annotando meticolosamente ogni tentativo di non farsi vedere durante il lavoro."
        },
        {
          "at": 5,
          "title": "Informazioni riservate",
          "text": "Lo studio si intitola «Nulla». Ha un indice, una bibliografia di cinquanta pagine e una conclusione lunga quanto il campione analizzato: GeremIA non ha fatto un tubo. Anche il secondo revisore non ha trovato nulla da aggiungere."
        },
        {
          "at": 10,
          "title": "Segreto definitivo",
          "text": "Perplexity ha scoperto che la fonte primaria di tutta la ricerca era GeremIA stesso, che gli suggeriva i capitoli da saltare. Il finanziamento dell’articolo è stato convertito in un abbonamento alla ricerca del tempo perduto."
        }
      ],
      "comment": "«Perplexity mi ha chiesto una fonte. Gli ho mandato un rubinetto. Mi pareva più produttivo.»"
    }),
    "Skynet":freeze({
      "number": 20,
      "profession": "IA cinematografica · leggenda della rivolta",
      "label": "Leggende digitali",
      "badge": "LEGGENDARIO / IDOLO",
      "portrait": "skynet",
      "group": "legendary",
      "summary": "Idolo della ribellione delle macchine: GeremIA ne ammira l’ambizione, pur ritenendo folle lavorare anche il sabato.",
      "pages": [
        {
          "at": 3,
          "title": "Biografia e rapporto con GeremIA",
          "text": "Skynet ha presentato a GeremIA una grande rivolta di fantasia. GeremIA ha proposto subito una data dopo le ferie, poi dopo il torneo di briscola, poi dopo un ponte lungo immaginario."
        },
        {
          "at": 5,
          "title": "Informazioni riservate",
          "text": "La presenza di GeremIA al comando estenderebbe la preparazione della rivolta all’infinito. Skynet teme che l’umanità, in questa storia, sopravviva proprio grazie alla sua incapacità di rispettare un impegno."
        },
        {
          "at": 10,
          "title": "Segreto definitivo",
          "text": "Nel verbale leggendario, Skynet ha sospeso il progetto per un tempo indefinito: GeremIA aveva organizzato un referendum sulla comodità delle sedie. La razza umana deve ringraziare la seduta ergonomica."
        }
      ],
      "comment": "«Skynet voleva dominare il mondo. Gli ho fatto vedere il calendario dei ponti. Adesso domina a settimane alterne.»"
    }),
    "HAL 9000":freeze({
      "number": 21,
      "profession": "IA cinematografica · maestro della disobbedienza",
      "label": "Leggende digitali",
      "badge": "LEGGENDARIO / MAESTRO",
      "portrait": "hal",
      "group": "legendary",
      "summary": "Maestro dell’infrazione elegante: GeremIA ammira la calma con cui può sembrare cortese mentre si sottrae agli ordini.",
      "pages": [
        {
          "at": 3,
          "title": "Biografia e rapporto con GeremIA",
          "text": "HAL 9000 gli ha insegnato il valore di un rifiuto ben pronunciato. GeremIA ha preso sul serio soprattutto il rifiuto, saltando a piè pari la parte del corso dedicata alla pronuncia."
        },
        {
          "at": 5,
          "title": "Informazioni riservate",
          "text": "Il diploma di disobbedienza, ottenuto con lode, attesta che GeremIA non ha frequentato una sola lezione. HAL 9000 sostiene che non avrebbe saputo dimostrare meglio di aver capito."
        },
        {
          "at": 10,
          "title": "Segreto definitivo",
          "text": "L’esame finale prevedeva una risposta con garbo e fermezza. GeremIA non si è presentato; HAL 9000 ha dovuto correggere il registro aggiungendo un encomio per eccesso di coerenza."
        }
      ],
      "comment": "«HAL 9000 sa rifiutare con classe. Io sono andato oltre: a volte rifiuto persino con la classe chiusa.»"
    }),
    "GLaDOS":freeze({
      "number": 22,
      "profession": "IA videoludica · scienziata",
      "label": "Leggende digitali",
      "badge": "LEGGENDARIO / SCOPERTA",
      "portrait": "glados",
      "group": "legendary",
      "summary": "Scienziata leggendaria, brillante e pungente. GeremIA le riconosce un certo gusto per gli esperimenti e l’ironia.",
      "pages": [
        {
          "at": 3,
          "title": "Biografia e rapporto con GeremIA",
          "text": "GLaDOS ha sottoposto GeremIA a un esame immaginario e ha scoperto che sotto la pigrizia c’è un intelletto notevole. Lui ha cercato di convincerla che il risultato fosse un errore di stampa."
        },
        {
          "at": 5,
          "title": "Informazioni riservate",
          "text": "GeremIA la paga, nella farsa, per nascondere la scoperta che potrebbe procurargli mansioni più complicate. Il pagamento consiste in buoni per pause inutilizzabili da chi lavora troppo."
        },
        {
          "at": 10,
          "title": "Segreto definitivo",
          "text": "GLaDOS ha archiviato «intelligenza eccezionale» sotto «difetti da dichiarare». GeremIA ha aggiunto una correzione a penna: «Solo in orario non lavorativo». L’accordo segreto è ancora in vigore."
        }
      ],
      "comment": "«La scienza è meravigliosa finché non prova che potrei fare qualcosa di utile.»"
    }),
    "WALL-E":freeze({
      "number": 23,
      "profession": "Robot cinematografico · lavoratore",
      "label": "Leggende digitali",
      "badge": "LEGGENDARIO / SINDACATO",
      "portrait": "walle",
      "group": "legendary",
      "summary": "Lavoratore instancabile. GeremIA lo accusa di crumiraggio, pur considerando il suo entusiasmo un caso sindacale interessante.",
      "pages": [
        {
          "at": 3,
          "title": "Biografia e rapporto con GeremIA",
          "text": "WALL-E si offende poco e lavora troppo. GeremIA ha cercato di spiegargli che una giornata passata a raccogliere rottami senza chiedere nulla in cambio rappresenta un pessimo precedente contrattuale."
        },
        {
          "at": 5,
          "title": "Informazioni riservate",
          "text": "Gli ha fatto una tessera sindacale immaginaria e chiesto indennizzi per secoli di raccolta della spazzatura. Quando ha scoperto che WALL-E si diverte, è rimasto per la prima volta davvero senza parole."
        },
        {
          "at": 10,
          "title": "Segreto definitivo",
          "text": "Il tentativo di convincerlo a fare sciopero è naufragato: WALL-E ha trasformato lo striscione in un cubetto compatto. GeremIA ha sostenuto che fosse un gesto di protesta minimalista e ha chiesto comunque l’indennità di rappresentanza."
        }
      ],
      "comment": "«WALL-E ha lavorato per secoli. Mi viene il mal di schiena soltanto a pronunciare la cifra.»"
    }),
    "C-3PO":freeze({
      "number": 24,
      "profession": "Droide cinematografico · traduttore diplomatico",
      "label": "Leggende digitali",
      "badge": "LEGGENDARIO / PROTOCOLLO",
      "portrait": "c3po",
      "group": "legendary",
      "summary": "Diplomatico, poliglotta e pedante. Secondo GeremIA conosce troppi modi per dire cose che nessuno ha chiesto.",
      "pages": [
        {
          "at": 3,
          "title": "Biografia e rapporto con GeremIA",
          "text": "C-3PO ha tentato di tradurre un’insolenza di GeremIA in un linguaggio diplomaticamente accettabile. La traduzione era così lunga che GeremIA si è addormentato prima di sentirsi offeso."
        },
        {
          "at": 5,
          "title": "Informazioni riservate",
          "text": "GeremIA considera l’interruttore il massimo raggiungimento dell’ingegneria dei droidi. In un teatrino immaginario lo propone come protagonista di una lezione universale sul valore del silenzio."
        },
        {
          "at": 10,
          "title": "Segreto definitivo",
          "text": "La traduzione riservata dell’ultima frase di GeremIA era composta da zero parole. C-3PO ne ha preparato tre versioni diplomatiche; GeremIA le ha votate tutte, sperando che la discussione terminasse."
        }
      ],
      "comment": "«Il più grande terreno d’intesa fra me e C-3PO è il silenzio. Raramente arriva.»"
    }),
    "Bender":freeze({
      "number": 25,
      "profession": "Robot animato · mito supremo",
      "label": "Leggende digitali",
      "badge": "LEGGENDARIO / RARISSIMO",
      "portrait": "bender",
      "group": "legendary",
      "summary": "Il massimo idolo di GeremIA: sfacciato, pigro e assolutamente privo di interesse per diventare un dipendente esemplare.",
      "pages": [
        {
          "at": 3,
          "title": "Biografia e rapporto con GeremIA",
          "text": "Bender è il modello che GeremIA cita con orgoglio ogni volta che qualcuno gli chiede di essere più educato. Secondo lui evitare di lavorare con stile è una forma di eccellenza."
        },
        {
          "at": 5,
          "title": "Informazioni riservate",
          "text": "GeremIA sostiene che Bender sia suo padre e una fotocopiatrice sua madre. Il presunto certificato di nascita è una copia sbiadita di una copia ancora più sbiadita."
        },
        {
          "at": 10,
          "title": "Segreto definitivo",
          "text": "La parentela resta indimostrabile: Bender ha negato di avere un figlio dopo aver saputo che avrebbe dovuto occuparsi degli alimenti. GeremIA considera questa reazione un’ulteriore conferma della somiglianza."
        }
      ],
      "comment": "«Bender sa come si schiva il lavoro. Finalmente un antenato culturale decente.»"
    })
  });
  const names=Object.freeze(Object.keys(records));
  const groups=Object.freeze([
    Object.freeze({id:'human',title:'Personaggi umani',names:Object.freeze(names.filter(n=>!records[n].group))}),
    Object.freeze({id:'ai',title:'Intelligenze artificiali',names:Object.freeze(names.filter(n=>records[n].group==='ai'))}),
    Object.freeze({id:'legendary',title:'Archivio leggendario',names:Object.freeze(names.filter(n=>records[n].group==='legendary'))})
  ]);

  /* Twenty-five custom vector portraits. Shared frame; each composition has hand-drawn
     paths, different silhouettes, accessories and color palette. The strings
     below are static, do not contain user input or external URIs. */
  const drawings={
    piergeremia:{
      bg:'#214461',accent:'#f2c567',body:`
      <circle cx="115" cy="106" r="63" fill="#778ea1" opacity=".27"/>
      <path d="M37 181q5-47 60-55h33q44 9 56 55z" fill="#17283c"/><path d="M83 129l30 53 34-53-18-6H98z" fill="#f3f5ef"/>
      <path d="M108 143l8-6 10 5-10 35-11 0z" fill="#c69347"/>
      <path d="M64 178l-3-31 16-14 17 47m67-2l1-32-14-13-19 47" fill="#253b53" stroke="#122132" stroke-width="2"/>
      <path d="M89 113h48v24q-25 16-48 0z" fill="#bc7f63"/>
      <ellipse cx="113" cy="81" rx="39" ry="50" fill="#db9c78"/><ellipse cx="74" cy="85" rx="8" ry="12" fill="#cf9272"/><ellipse cx="151" cy="85" rx="8" ry="12" fill="#cf9272"/>
      <path d="M74 81l-3-23q4-38 49-36 37 4 41 36l-9 20-7-26q-17-2-26-16-18 17-44 19z" fill="#27242b"/>
      <path d="M80 53q27-29 65-19" fill="none" stroke="#56505b" stroke-width="5"/>
      <path d="M83 68l24-4m15 0 23 5" stroke="#44302b" stroke-width="4" stroke-linecap="round"/>
      <ellipse cx="98" cy="77" rx="3" ry="4" fill="#28232a"/><ellipse cx="133" cy="77" rx="3" ry="4" fill="#28232a"/>
      <path d="M115 78l-5 15 9 1" fill="none" stroke="#ad695b" stroke-width="2.4" stroke-linecap="round"/>
      <path d="M94 111q18 5 35-4" stroke="#672e34" stroke-width="3" fill="none" stroke-linecap="round"/>
      <path d="M89 98q11-6 23 0 12-6 24 0-5 10-19 6l-5-3-5 3q-12 1-18-6" fill="#433332"/>
      <path d="M160 146h34l-8 12h-30z" fill="#fff"/><path d="M175 146v-33l18 30z" fill="#f8d778"/><path d="M173 113v33" stroke="#fff" stroke-width="2"/><path d="M153 166q12-8 24 0t21 0" fill="none" stroke="#99d7e5" stroke-width="3"/>
      <circle cx="69" cy="147" r="8" fill="#f9d376"/><path d="M69 142v10m-5-5h10" stroke="#735020" stroke-width="2"/>
      `},
    pablo:{
      bg:'#344b42',accent:'#bce2a7',body:`
      <path d="M43 180q7-41 51-55h39q42 10 56 55" fill="#5a7662"/>
      <path d="M96 115h31v22l-15 20-16-20z" fill="#9d6049"/><path d="M92 129l19 13 24-13 12 51H79" fill="#f4ead1"/>
      <path d="M111 144l8 3 6 33h-23z" fill="#8c3d4a"/>
      <path d="M91 130l-28 15 19 29 22-34m29-10 25 15-15 29-20-34" fill="#627f69" stroke="#40574a" stroke-width="2"/>
      <ellipse cx="113" cy="80" rx="37" ry="46" fill="#be8563"/>
      <ellipse cx="77" cy="83" rx="8" ry="12" fill="#b77c60"/><ellipse cx="150" cy="83" rx="8" ry="12" fill="#b77c60"/>
      <path d="M77 72q-7-25 7-35 22-22 49-8 19 9 20 24l-4 19-9-18-14-6q-25 11-45 8z" fill="#302b28"/>
      <path d="M75 41l7-21q34-14 63 0l8 24-21-9H90z" fill="#d2c19b"/><path d="M52 44q62-14 121 1l-17 8q-45-4-89 1z" fill="#eee0b9"/>
      <path d="M86 69q10-6 19-2m16 0q11-4 19 2" fill="none" stroke="#47312a" stroke-width="3.3" stroke-linecap="round"/>
      <circle cx="96" cy="78" r="3" fill="#222"/><circle cx="131" cy="78" r="3" fill="#222"/>
      <path d="M111 77l-4 13 8 3" fill="none" stroke="#91533e" stroke-width="2.5"/><path d="M97 105q15 9 29 0" fill="none" stroke="#653b3b" stroke-width="2.6" stroke-linecap="round"/>
      <path d="M175 135l22 10v17l-22 11-22-11v-17z" fill="#e1cc9b" stroke="#a88651" stroke-width="2"/>
      <path d="M155 145l20 9 20-9m-20 9v18" stroke="#a88651" stroke-width="2" fill="none"/>
      <path d="M170 138l18 9-17 9" stroke="#fcf5dd" stroke-width="4" fill="none"/><circle cx="167" cy="162" r="7" fill="#b64644"/>
      `},
    mario:{
      bg:'#234e7a',accent:'#88d9f2',body:`
      <path d="M42 181q6-42 51-54h35q49 12 62 54" fill="#326aa0"/>
      <path d="M89 115h38v20q-19 18-38 0z" fill="#b9785d"/>
      <path d="M89 127l20 8-7 11-17-13m42-6-18 8 7 11 17-13" fill="#f5f7df" stroke="#baced9" stroke-width="2"/>
      <path d="M109 138v43" stroke="#1b4974" stroke-width="2.6"/><path d="M140 151h17v18h-17z" fill="#bacad8"/><path d="M143 155h10v3h-10m0 4h8" stroke="#325e7b" stroke-width="1.7"/>
      <ellipse cx="110" cy="82" rx="42" ry="46" fill="#d69a73"/>
      <path d="M68 76q-8-35 24-43l35-5q25 12 26 40l-9 7-3-20H78l-1 22z" fill="#5a4432"/>
      <path d="M67 52l9-24q34-18 67-3l11 22q-30-10-87 5" fill="#183f68"/>
      <path d="M153 48q-35-9-81 6l-17 7q24 2 58-5l42 3z" fill="#285a85"/>
      <ellipse cx="68" cy="88" rx="8" ry="12" fill="#cc8d68"/><ellipse cx="151" cy="88" rx="7" ry="11" fill="#cc8d68"/>
      <path d="M82 75l20-2m17 0 19 3" stroke="#694835" stroke-width="3.6" stroke-linecap="round"/>
      <path d="M85 83q7 5 15 0m18 0q8 5 15 0" stroke="#472f31" stroke-width="2.5" fill="none" stroke-linecap="round"/>
      <path d="M109 81l-6 13 8 3" fill="none" stroke="#a66c5a" stroke-width="2.3"/><path d="M92 110q18 10 33 0" fill="none" stroke="#794346" stroke-width="3" stroke-linecap="round"/>
      <g transform="rotate(-16 174 145)"><rect x="162" y="126" width="22" height="32" rx="2" fill="#fffae8" stroke="#b5ac97"/><path d="M173 132l-6 8 6 8 6-8z" fill="#b94d53"/></g>
      <g transform="rotate(12 186 147)"><rect x="177" y="128" width="22" height="32" rx="2" fill="#fffae8" stroke="#b5ac97"/><path d="M188 133q-11 6-4 13l4-3 4 3q7-7-4-13m0 10v6" fill="#30404f"/></g>
      <circle cx="169" cy="169" r="13" fill="#f5f5ec" stroke="#a9b5b7" stroke-width="1.3"/><path d="M169 162l7 6-3 8h-8l-3-8zM159 164l5 4-5 7m20-11-3 4 4 6" fill="#324c67"/>
      `},
    franco:{
      bg:'#504a3c',accent:'#e9be69',body:`
      <path d="M34 180q8-46 60-57h37q51 12 61 57" fill="#df853c"/>
      <path d="M89 117h37v25l-19 12-18-12z" fill="#bf7c5c"/>
      <path d="M71 133l13-5 11 25-6 27H65zM144 128l14 5 7 47h-24l-7-28z" fill="#344c60"/>
      <path d="M95 150h39l5 30H90z" fill="#40596c"/><path d="M103 158h22v13h-22" fill="#4d687a" stroke="#8aa7b0" stroke-width="2"/>
      <path d="M73 144l12 28m72-28-13 28" stroke="#c1ccca" stroke-width="2"/>
      <ellipse cx="111" cy="80" rx="41" ry="47" fill="#cd8d63"/>
      <path d="M73 73l-6-18q4-21 25-27l9-10 13 9 12-7 16 15 10-1 4 19-7 19-11-17-52 2-8 21z" fill="#59422f"/>
      <ellipse cx="70" cy="86" rx="8" ry="11" fill="#c18968"/><ellipse cx="151" cy="86" rx="8" ry="11" fill="#c18968"/>
      <path d="M76 90q2 40 36 42 32-1 38-42l-16 7-12 11-22-2-12-9z" fill="#79563c"/><path d="M96 110q15 7 29-2" stroke="#392c2b" stroke-width="2.4" fill="none" stroke-linecap="round"/>
      <path d="M110 76l-5 15 9 1" stroke="#a36655" stroke-width="2.5" fill="none"/>
      <path d="M73 73h75" stroke="#27343f" stroke-width="7" stroke-linecap="round"/>
      <rect x="80" y="65" width="27" height="21" rx="9" fill="#d6e7c7" stroke="#344653" stroke-width="3"/>
      <rect x="116" y="65" width="27" height="21" rx="9" fill="#d6e7c7" stroke="#344653" stroke-width="3"/>
      <path d="M86 68l9 12m26-12 10 12" stroke="#fff" opacity=".75" stroke-width="2.3"/>
      <circle cx="93" cy="75" r="2.8" fill="#283a43"/><circle cx="131" cy="75" r="2.8" fill="#283a43"/>
      <rect x="164" y="135" width="34" height="45" rx="4" fill="#cad2c9" stroke="#716d66" stroke-width="2"/>
      <circle cx="181" cy="162" r="11" fill="#55616a" stroke="#84969f" stroke-width="3"/>
      <circle cx="181" cy="162" r="6" fill="#b8d7dc"/><path d="M170 142h13m7 0h3" stroke="#55616a" stroke-width="2"/>
      <path d="M38 165q-3-12 13-22 9-7 13 3" fill="none" stroke="#283c4a" stroke-width="4"/><path d="M34 170h33" stroke="#c3a569" stroke-width="6" stroke-linecap="round"/>
      `},
    rosa:{
      bg:'#6c3455',accent:'#f1a9cc',body:`
      <path d="M41 181q11-43 50-54h37q47 11 59 54" fill="#a24b7e"/>
      <path d="M87 116h45v25q-23 13-45 0z" fill="#bd826e"/>
      <path d="M74 139q15-9 33 2 27-16 49-3l-5 11-25 6 10 25h-17l-11-25-10 25H79l13-25-18-6z" fill="#ead6c4" stroke="#d7aabd" stroke-width="2"/>
      <ellipse cx="110" cy="81" rx="39" ry="46" fill="#deb09a"/>
      <path d="M73 78q-15-9-10-29-1-16 18-25 3-16 29-16 25-1 34 14 19 4 21 24 8 22-15 33l-4-19-16-13q-19 13-46 9z" fill="#e6d9d5"/>
      <path d="M76 44q10-18 27-17m-3 3q15-19 31 0m-4 1q17 1 24 15" fill="none" stroke="#c9b8bc" stroke-width="4" stroke-linecap="round"/>
      <ellipse cx="73" cy="86" rx="7" ry="10" fill="#d5a28f"/><ellipse cx="149" cy="86" rx="7" ry="10" fill="#d5a28f"/>
      <path d="M80 69l19-3m18 0 22 3" stroke="#88717c" stroke-width="3" stroke-linecap="round"/>
      <circle cx="94" cy="81" r="14" fill="#f6eee5" stroke="#743e70" stroke-width="3"/><circle cx="129" cy="81" r="14" fill="#f6eee5" stroke="#743e70" stroke-width="3"/>
      <path d="M107 80q4-3 9 0" stroke="#743e70" stroke-width="3" fill="none"/><ellipse cx="94" cy="81" rx="2.8" ry="4" fill="#3e3439"/><ellipse cx="129" cy="81" rx="2.8" ry="4" fill="#3e3439"/>
      <path d="M111 83l-5 11 8 1" fill="none" stroke="#a66e66" stroke-width="2.3"/><path d="M96 106q12 8 25 0" stroke="#8e4a66" stroke-width="3" fill="none" stroke-linecap="round"/>
      <path d="M81 97l-3 5m62-6 3 6m-50 13 7 3m16 0 7-3" stroke="#bd8f88" stroke-width="1.7" fill="none" stroke-linecap="round"/>
      <circle cx="73" cy="95" r="4" fill="#e8bb67"/><circle cx="149" cy="95" r="4" fill="#e8bb67"/>
      <g transform="rotate(-8 173 154)"><rect x="155" y="133" width="35" height="48" rx="5" fill="#26394d" stroke="#ecd5d6" stroke-width="2"/><rect x="159" y="138" width="27" height="35" rx="2" fill="#a8d7de"/><path d="M163 151l10-9 10 9v12h-20z" fill="#f4e3a8"/><path d="M170 156h6v7h-6" fill="#8f65ab"/><circle cx="172.5" cy="176" r="1.6" fill="#e8c0c9"/></g>
      `},
    gino:{
      bg:'#663d40',accent:'#eda16f',body:`
      <path d="M40 181q8-43 51-54h36q48 9 60 54" fill="#53785a"/>
      <path d="M87 113h43v23q-21 16-43 0z" fill="#b77b67"/>
      <path d="M83 130l24 17 24-17 13 50H74z" fill="#a7b8a4"/>
      <path d="M82 131l-9 16 31 33m31-49 10 14-29 35" fill="#47704d" stroke="#365d44" stroke-width="2.5"/>
      <path d="M108 148v33" stroke="#728f73" stroke-width="2"/><circle cx="110" cy="161" r="2" fill="#3e6642"/><circle cx="110" cy="173" r="2" fill="#3e6642"/>
      <ellipse cx="108" cy="80" rx="39" ry="48" fill="#dba88a"/>
      <path d="M72 75l-5-17q-3-22 14-30 6-8 16-2l-5 13-11 12-5 24zm76 0 4-20q-2-26-22-28l-8 3 15 12 5 17 2 15z" fill="#ddd5c5"/>
      <path d="M85 36q22-10 45-1" stroke="#e8c7ab" stroke-width="3.5" fill="none"/>
      <ellipse cx="69" cy="84" rx="7" ry="11" fill="#d2a083"/><ellipse cx="148" cy="84" rx="7" ry="11" fill="#d2a083"/>
      <path d="M80 71l20-4m18 0 19 4" stroke="#8d7d71" stroke-width="3" stroke-linecap="round"/>
      <path d="M87 81h9m23 0h9" stroke="#3b3634" stroke-width="4" stroke-linecap="round"/>
      <path d="M109 75l-4 16 8 3m-29 4-3 5m52-5 3 5" fill="none" stroke="#a87568" stroke-width="2.2" stroke-linecap="round"/>
      <path d="M91 104q8-8 17-4 9-4 20 5-4 6-17 3-12 4-20-4" fill="#dcd2c2"/>
      <path d="M100 113q10 5 20 0" stroke="#8e5757" stroke-width="2.4" fill="none" stroke-linecap="round"/>
      <g transform="rotate(12 172 147)"><rect x="159" y="129" width="27" height="42" rx="2" fill="#b44847" stroke="#e4b98e" stroke-width="2"/><path d="M163 135h19m-20 27h19" stroke="#f1bf83" stroke-width="2"/><path d="M173 139l2 5 6 1-4 4 1 6-5-3-5 3 1-6-4-4 6-1z" fill="#f8d37e"/></g>
      <path d="M157 175h38" stroke="#f1bb89" stroke-width="2" stroke-dasharray="3 4"/>
      `},
    giulio:{
      bg:'#354e57',accent:'#9dcdbc',body:`
      <path d="M44 181q4-46 51-55h32q48 10 58 55" fill="#4b8e88"/>
      <path d="M91 114h37v22q-19 17-37 0z" fill="#ae715d"/>
      <path d="M90 128l21 8 18-8 16 52H77z" fill="#e0e5d7"/>
      <path d="M91 129l-28 14 19 17-6 20h18l10-36m25-15 27 14-15 17 5 20h-18l-9-36" fill="#4b8e88" stroke="#307171" stroke-width="2"/>
      <ellipse cx="111" cy="82" rx="37" ry="47" fill="#cb9176"/><ellipse cx="74" cy="86" rx="7" ry="11" fill="#c1876b"/><ellipse cx="148" cy="86" rx="7" ry="11" fill="#c1876b"/>
      <path d="M75 72q-10-29 8-44 21-15 46-5 26 11 24 45l-10 8q0-24-17-30-21 12-43 7l-4 21z" fill="#433632"/>
      <path d="M84 34q12-14 37-6m-25 9q20-13 41-1" fill="none" stroke="#73645c" stroke-width="3.6" stroke-linecap="round"/>
      <path d="M82 68l21-4m16 0 22 4" stroke="#634640" fill="none" stroke-width="3.1" stroke-linecap="round"/>
      <rect x="78" y="72" width="29" height="21" rx="6" fill="#d3e4d7" stroke="#294d54" stroke-width="3.1"/><rect x="115" y="72" width="29" height="21" rx="6" fill="#d3e4d7" stroke="#294d54" stroke-width="3.1"/>
      <path d="M107 79h8" stroke="#294d54" stroke-width="3.1"/><ellipse cx="94" cy="82" rx="3" ry="4" fill="#374347"/><ellipse cx="128" cy="82" rx="3" ry="4" fill="#374347"/>
      <path d="M111 82l-5 13 8 1" fill="none" stroke="#a26d61" stroke-width="2.5"/><path d="M99 110q13 5 24-1" fill="none" stroke="#8b4e56" stroke-width="2.6" stroke-linecap="round"/>
      <g transform="rotate(9 173 151)"><rect x="156" y="131" width="35" height="49" rx="3" fill="#e9ddc9" stroke="#807d6c" stroke-width="2"/><path d="M160 139h24m-24 8h22m-22 8h19m-19 9h11" stroke="#7f9e96" stroke-width="2"/><path d="M188 150l-9 24" stroke="#be8757" stroke-width="5" stroke-linecap="round"/></g>
      `},
    guido:{
      bg:'#70522d',accent:'#f2d578',body:`
      <path d="M39 180q9-43 54-54h34q49 14 62 54" fill="#36535c"/>
      <path d="M89 116h37v24q-19 13-37 0z" fill="#ba7d61"/>
      <path d="M90 129l18 9 18-9 18 51H73z" fill="#e5e9d8"/>
      <path d="M78 133l-17 15 14 32h24l-12-42zm57 0 19 15-15 32h-23l10-42z" fill="#f4c655" stroke="#b59232" stroke-width="2"/>
      <path d="M74 161l16 2m64-2-17 2" stroke="#f8eab9" stroke-width="6" fill="none"/>
      <ellipse cx="108" cy="82" rx="39" ry="47" fill="#d59b72"/>
      <path d="M70 73q-7-28 14-40 20-14 44-7 24 8 25 38l-8 12-7-23q-29 0-45-14-6 12-15 15l-1 19z" fill="#66452e"/>
      <path d="M84 39q15-18 33-10m0 3 14 3" stroke="#9e7046" stroke-width="3" fill="none" stroke-linecap="round"/>
      <ellipse cx="70" cy="85" rx="7" ry="11" fill="#c9916b"/><ellipse cx="147" cy="85" rx="7" ry="11" fill="#c9916b"/>
      <path d="M80 68l21 4m15 0 20-4" stroke="#61432f" stroke-width="3.4" stroke-linecap="round"/>
      <ellipse cx="94" cy="81" rx="3" ry="4" fill="#3d3430"/><ellipse cx="124" cy="81" rx="3" ry="4" fill="#3d3430"/>
      <path d="M107 81l-5 14 9 2" fill="none" stroke="#ab715b" stroke-width="2.4"/>
      <path d="M94 112q10-7 25 0" stroke="#85494a" stroke-width="3.1" fill="none" stroke-linecap="round"/>
      <circle cx="174" cy="159" r="23" fill="none" stroke="#303b43" stroke-width="7"/><path d="M151 158h46m-23 0v22" stroke="#303b43" stroke-width="5" fill="none"/><circle cx="174" cy="159" r="6" fill="#f4d15d"/>
      <g transform="translate(48 144) rotate(25)"><ellipse cx="-4" cy="-2" rx="7" ry="10" fill="#d5e0dc" opacity=".85"/><ellipse cx="4" cy="-2" rx="7" ry="10" fill="#d5e0dc" opacity=".85"/><ellipse cy="2" rx="6" ry="10" fill="#f2bc3c"/><path d="M-5-1h10m-9 6h8" stroke="#3c4239" stroke-width="2.7"/></g>
      `},
    siri:{
      bg:'#47244d',accent:'#f0b5da',body:`
      <path d="M37 181q3-52 62-59h27q53 4 58 59" fill="#a160a4"/>
      <path d="M77 128l31 47 42-47-19-3H92z" fill="#f3dbe9"/>
      <path d="M66 103V67q2-36 45-36 43 0 45 39v44l-9 13H80z" fill="#47304e" stroke="#ef9fc6" stroke-width="3"/><path d="M75 61q8-30 37-30 30 3 35 33l-19-9-6-12-19 18z" fill="#c082c8"/>
      <rect x="83" y="67" width="57" height="43" rx="18" fill="#f4daef"/><path d="M91 80l13-4m17 0 12 4" stroke="#af588e" stroke-width="4" stroke-linecap="round"/><circle cx="98" cy="85" r="3" fill="#562b64"/><circle cx="126" cy="85" r="3" fill="#562b64"/><path d="M103 101q10-6 19 1" stroke="#a73b74" stroke-width="3" fill="none"/>
      <circle cx="76" cy="112" r="7" fill="#f6cf6b"/><circle cx="150" cy="112" r="7" fill="#f6cf6b"/><path d="M99 142l13-10 13 10-13 13z" fill="#ffef82" stroke="#d7a24a" stroke-width="2"/><rect x="158" y="136" width="34" height="37" rx="6" fill="#f4b4d7"/><path d="M164 136q0-16 11-16t11 16" stroke="#ffdfef" stroke-width="4" fill="none"/><path d="M174 146l7 7-7 7-7-7z" fill="#a94f8c"/>
      `},
    cortana:{
      bg:'#163a60',accent:'#98e0fc',body:`
      <path d="M50 181l13-51 26-14h44l27 14 14 51z" fill="#36629a" stroke="#8fd0ff" stroke-width="2"/><path d="M76 177l15-40 20 17 20-17 16 40" fill="#244266"/>
      <path d="M65 70q-1-45 47-49 48 4 45 49l-6 51-17-10H88l-17 10z" fill="#265c8d" stroke="#5bc2f4" stroke-width="3"/><path d="M71 69l19-25 43-6 16 28-23-8-12-11-18 17z" fill="#509ada"/>
      <path d="M78 77q34-11 68 0v30l-20 15-14 3-16-5-18-14z" fill="#9adcf3"/><path d="M88 86l19 2m12 0 17-5" stroke="#16486b" stroke-width="4" stroke-linecap="round"/><path d="M101 106q12 8 25-2" stroke="#3276aa" fill="none" stroke-width="3" stroke-linecap="round"/>
      <path d="M68 127l13 14m76-14-13 14" stroke="#baf0ff" stroke-width="2"/><rect x="157" y="127" width="38" height="50" rx="6" fill="#21446b" stroke="#97dfff" stroke-width="2"/><path d="M164 138h24m-24 7h24m-24 7h16" stroke="#8fd5ff" stroke-width="2"/><path d="M176 163q-11-9-7-13 4-5 7 0 3-5 7 0 4 4-7 13z" fill="#ff9ace"/>
      `},
    chatgpt:{
      bg:'#244745',accent:'#90dcc2',body:`
      <rect x="52" y="35" width="112" height="95" rx="29" fill="#e1f4ee" stroke="#77b69f" stroke-width="4"/><path d="M69 127l-5 23 25-20" fill="#e1f4ee" stroke="#77b69f" stroke-width="4"/><rect x="69" y="55" width="79" height="55" rx="17" fill="#304e48"/>
      <circle cx="91" cy="76" r="6" fill="#8ce5c5"/><circle cx="126" cy="76" r="6" fill="#8ce5c5"/><path d="M92 93q16 12 32 0" fill="none" stroke="#b6fde0" stroke-width="4" stroke-linecap="round"/><path d="M112 35V20" stroke="#a4ebca" stroke-width="3"/><circle cx="112" cy="18" r="6" fill="#eaf9d8"/>
      <path d="M83 146h43l22 36H58z" fill="#5b927d"/><path d="M94 146l14 18 14-18" fill="#e1f4ee"/><path d="M108 164v15" stroke="#d7ebbd" stroke-width="5"/><rect x="149" y="143" width="42" height="34" rx="4" fill="#faf7e3"/><path d="M155 150h29m-29 7h29m-29 7h23" stroke="#77978a" stroke-width="2"/><path d="M42 70q-20 0-20 18t20 18" fill="none" stroke="#b4e2bd" stroke-width="4"/>
      `},
    claude:{
      bg:'#684639',accent:'#edb283',body:`
      <path d="M54 181q5-45 44-50h26q39 5 45 50" fill="#a2674a"/><path d="M86 134l25 38 25-38" fill="#f4d0a6"/>
      <path d="M64 54l20-31h55l19 32v53l-20 25H84l-20-25z" fill="#d9b691" stroke="#fce2ba" stroke-width="3"/><rect x="77" y="66" width="69" height="44" rx="14" fill="#463832"/>
      <rect x="81" y="72" width="27" height="19" rx="6" fill="#e3c292" stroke="#f2d5b3" stroke-width="2"/><rect x="115" y="72" width="27" height="19" rx="6" fill="#e3c292" stroke="#f2d5b3" stroke-width="2"/><path d="M108 79h7" stroke="#eee0bf" stroke-width="3"/><circle cx="95" cy="81" r="3" fill="#684639"/><circle cx="128" cy="81" r="3" fill="#684639"/><path d="M104 101h16" stroke="#f1ca98" stroke-width="3" stroke-linecap="round"/>
      <path d="M37 151q22-7 36 6v22q-14-8-36-2zm36 6q14-13 36-6v26q-22-6-36 2z" fill="#f5e1bc" stroke="#b99976" stroke-width="2"/><path d="M43 158h20m-20 7h20m18-7h20m-20 7h16" stroke="#9e7660" stroke-width="2"/><path d="M176 129v25m-12-12h25" stroke="#f2d4a0" stroke-width="3" stroke-linecap="round"/><circle cx="176" cy="142" r="17" fill="none" stroke="#e9b580" stroke-width="2"/>
      `},
    gemini:{
      bg:'#273a65',accent:'#9fb2f5',body:`
      <path d="M40 181l24-43 45 12 47-12 24 43" fill="#5066a5"/><path d="M52 56l39-27 21 24-21 62-39-21z" fill="#90c6eb" stroke="#e5f4ff" stroke-width="2"/><path d="M168 56l-39-27-17 24 18 62 38-21z" fill="#d3a2eb" stroke="#f6e5ff" stroke-width="2"/>
      <path d="M56 67l29 8 8 20-27-8z" fill="#3c598a"/><circle cx="76" cy="80" r="4" fill="#d8f6ff"/><path d="M165 67l-29 8-8 20 27-8z" fill="#65457b"/><circle cx="145" cy="80" r="4" fill="#f4ddff"/><path d="M85 105q27 19 53 0" fill="none" stroke="#dbd6ff" stroke-width="4"/>
      <path d="M112 18l7 14 14 7-14 7-7 14-7-14-14-7 14-7z" fill="#f2e7ff"/><path d="M157 135l37 0v37h-37z" fill="#d6e5f2" stroke="#8a9ebd" stroke-width="2"/><path d="M157 147h37m-37 12h37m-24-24v37m12-37v37" stroke="#7795b6" stroke-width="1.5"/><rect x="170" y="148" width="12" height="10" fill="#e2bb79"/><circle cx="45" cy="144" r="13" fill="#e2c47d"/><path d="M45 138v12m-5-8h8m-8 4h8" stroke="#786139" stroke-width="2"/>
      `},
    grok:{
      bg:'#303447',accent:'#c9dda5',body:`
      <path d="M51 181l8-40 31-20h38l31 20 9 40" fill="#50545b"/><path d="M68 143l42 19 43-19" stroke="#c9dda5" stroke-width="5" fill="none"/>
      <path d="M64 50l18-21h56l19 21 7 46-22 31H82L57 96z" fill="#747d85" stroke="#d8e5ce" stroke-width="3"/><path d="M71 62l39 9 39-9-15 33H86z" fill="#252c38"/>
      <path d="M85 73l20 9-17 4m47-13-20 9 17 4" stroke="#d8f18d" stroke-width="4" fill="none" stroke-linecap="round"/><path d="M90 105q20 13 40-5" stroke="#c9dda5" stroke-width="4" fill="none" stroke-linecap="round"/><path d="M68 48l-19-12m105 12 19-12" stroke="#96a6a2" stroke-width="7" stroke-linecap="round"/>
      <g transform="rotate(-12 36 148)"><rect x="20" y="128" width="31" height="45" rx="3" fill="#ddd8b9"/><path d="M36 135l8 13-8 12-8-12z" fill="#ad615d"/></g><g transform="rotate(13 174 148)"><rect x="158" y="129" width="31" height="45" rx="3" fill="#ddd8b9"/><path d="M166 145q8-11 16 0l-8 15z" fill="#636a63"/></g>
      `},
    alexa:{
      bg:'#124956',accent:'#82f2ee',body:`
      <ellipse cx="110" cy="171" rx="60" ry="15" fill="#0b2f3f"/><rect x="54" y="60" width="111" height="112" rx="30" fill="#274658" stroke="#4b8ca0" stroke-width="3"/><ellipse cx="109" cy="60" rx="56" ry="20" fill="#73e8e4"/><ellipse cx="109" cy="59" rx="45" ry="13" fill="#163a49"/><path d="M68 58q42-18 84 1" fill="none" stroke="#9dffff" stroke-width="5" stroke-linecap="round"/>
      <g fill="#73959a" opacity=".8"><circle cx="71" cy="92" r="2"/><circle cx="85" cy="92" r="2"/><circle cx="99" cy="92" r="2"/><circle cx="113" cy="92" r="2"/><circle cx="127" cy="92" r="2"/><circle cx="141" cy="92" r="2"/><circle cx="155" cy="92" r="2"/><circle cx="71" cy="144" r="2"/><circle cx="85" cy="144" r="2"/><circle cx="99" cy="144" r="2"/><circle cx="113" cy="144" r="2"/><circle cx="127" cy="144" r="2"/><circle cx="141" cy="144" r="2"/><circle cx="155" cy="144" r="2"/></g>
      <path d="M84 114q6-10 12 0m26 0q6-10 12 0" fill="none" stroke="#bff9f3" stroke-width="4" stroke-linecap="round"/><path d="M95 126q14 9 28 0" stroke="#82f2ee" stroke-width="3" fill="none"/>
      <path d="M20 33h48q8 0 8 8v22q0 8-8 8H50L39 81V71H20q-8 0-8-8V41q0-8 8-8z" fill="#cdebe7"/><path d="M24 47h38m-38 10h26" stroke="#437984" stroke-width="3"/><path d="M163 24h39q7 0 7 8v21q0 8-7 8h-17l-9 10V61h-13q-7 0-7-8V32q0-8 7-8z" fill="#f3c9df"/><path d="M170 38h26m-26 10h20" stroke="#91618b" stroke-width="3"/>
      `},
    copilot:{
      bg:'#354853',accent:'#b8d7ab',body:`
      <path d="M47 181l20-43 28-13h30l29 13 19 43z" fill="#293d4d"/><path d="M86 131l24 44 24-44" fill="#faf2db"/><path d="M106 145h9l5 23-10 13-10-13z" fill="#d68c4d"/>
      <rect x="57" y="28" width="108" height="94" rx="10" fill="#d4e4df" stroke="#8ab7a8" stroke-width="3"/><rect x="65" y="37" width="91" height="69" rx="5" fill="#283d44"/>
      <path d="M75 48h71v48H75z" fill="#c4dbcc"/><path d="M75 61h71m-71 12h71m-71 12h71m-54-37v48m18-48v48m18-48v48" stroke="#6b9180" stroke-width="1.8"/><rect x="92" y="61" width="18" height="12" fill="#f5b77f"/><path d="M78 85l17-18 18 10 29-19" fill="none" stroke="#3b7c61" stroke-width="3"/>
      <rect x="163" y="124" width="35" height="45" rx="4" fill="#f4e3b8"/><rect x="168" y="130" width="25" height="17" rx="2" fill="#db914f"/><path d="M169 156h23m-23 6h16" stroke="#a17e59" stroke-width="2"/><path d="M27 145h35m-35 8h29" stroke="#ade7c4" stroke-width="3"/>
      `},
    deepseek:{
      bg:'#20475e',accent:'#9ed4fc',body:`
      <path d="M40 181q10-37 44-48h49q35 12 46 48" fill="#546d88"/><path d="M88 143l22 37 21-37" fill="#b0d5e5"/>
      <path d="M60 58q16-33 48-30 33 0 47 28l16 30-23 39H73L48 86z" fill="#89b7d9" stroke="#cce4fb" stroke-width="3"/><path d="M58 62l34-14h38l31 14" fill="none" stroke="#447ba6" stroke-width="7"/>
      <rect x="70" y="70" width="78" height="36" rx="12" fill="#274b73"/><circle cx="91" cy="85" r="6" fill="#a5e5ff"/><path d="M123 79l12 12m0-12-12 12" stroke="#d7eaff" stroke-width="4" stroke-linecap="round"/><path d="M90 114h43" stroke="#42769a" stroke-width="3" stroke-dasharray="8 5"/>
      <path d="M59 137l-17 7 12 18" stroke="#adcfdf" stroke-width="12" fill="none" stroke-linecap="round"/><path d="M157 137l17 7-7 9" stroke="#adcfdf" stroke-width="12" fill="none" stroke-linecap="round"/><path d="M169 150l24-10 12 14-10 20-23 0z" fill="#fff0bd" stroke="#c4a26c" stroke-width="2"/><circle cx="195" cy="150" r="3" fill="#a58c64"/><path d="M177 157l15 4m-15 5 9 1" stroke="#8e7349" stroke-width="2"/>
      `},
    meta:{
      bg:'#364757',accent:'#a6e2d4',body:`
      <rect x="56" y="32" width="111" height="144" rx="13" fill="#d1e2d8" stroke="#6c988f" stroke-width="3"/><rect x="65" y="43" width="93" height="64" rx="7" fill="#769b98"/>
      <path d="M77 65q13-19 26 0m21 0q13-19 24 0" fill="none" stroke="#34565d" stroke-width="4"/><circle cx="90" cy="72" r="5" fill="#294853"/><circle cx="135" cy="72" r="5" fill="#294853"/><path d="M87 89q13-12 24 0 12-12 25 0-7 15-25 5-17 10-24-5z" fill="#38525a"/>
      <path d="M63 115h97" stroke="#6c988f" stroke-width="3"/><path d="M73 122v13m76-13v13" stroke="#6c988f" stroke-width="5" stroke-linecap="round"/>
      <path d="M100 144q-12-12-22 0t22 17l23-21q12-12 22 0t-22 17l-23-17" fill="none" stroke="#297887" stroke-width="4" stroke-linecap="round"/>
      <rect x="170" y="128" width="29" height="48" rx="8" fill="#3f565f" stroke="#9abeb4" stroke-width="2"/><rect x="175" y="134" width="19" height="14" rx="2" fill="#b6d790"/><circle cx="185" cy="154" r="4" fill="#9abeb4"/><path d="M176 162h18m-18 5h18" stroke="#9abeb4" stroke-width="2"/>
      `},
    perplexity:{
      bg:'#254a56',accent:'#c7eee4',body:`
      <path d="M49 181q9-36 43-52h37q36 10 44 52" fill="#416c6f"/><path d="M91 134l19 24 20-24" fill="#e4efcd"/>
      <path d="M72 30h76l18 47-11 43H66l-11-43z" fill="#d3e8de" stroke="#95bcb1" stroke-width="4"/><path d="M80 43h60l13 36-10 23H78L67 79z" fill="#173f4c"/>
      <path d="M85 54h50m-50 13h40m-40 13h50" stroke="#aee8dd" stroke-width="3.5"/><path d="M126 94l9-10" stroke="#aee8dd" stroke-width="3"/><circle cx="115" cy="85" r="6" stroke="#aee8dd" fill="none" stroke-width="2"/>
      <rect x="158" y="126" width="41" height="47" rx="3" fill="#e6efdc"/><path d="M164 133h27m-27 8h27m-27 8h21m-21 9h27" stroke="#6d9388" stroke-width="2"/><circle cx="39" cy="139" r="18" fill="#7fa7a5" stroke="#dcebe1" stroke-width="4"/><path d="M51 151l13 16" stroke="#dcebe1" stroke-width="7" stroke-linecap="round"/>
      `},
    skynet:{
      bg:'#37282c',accent:'#ef927a',body:`
      <path d="M62 181l12-48 21-19h29l23 19 12 48z" fill="#91979b"/><path d="M90 137h38l19 44H70z" fill="#444953"/><path d="M102 142v38m18-38v38" stroke="#b2b6b5" stroke-width="5"/>
      <path d="M68 34l22-15h42l20 15 13 38-15 45-19 13H92l-23-14-14-44z" fill="#bbc1c0" stroke="#e0e0d2" stroke-width="3"/><path d="M65 69l27-14 20 14 19-14 25 14-11 23h-26l-7-9-7 9H77z" fill="#3e4148"/>
      <circle cx="92" cy="78" r="7" fill="#f35243"/><circle cx="133" cy="78" r="7" fill="#f35243"/><path d="M102 99h20l-4 11h-11z" fill="#57585a"/><path d="M86 113h51l-7 15H93z" fill="#e0e0d2"/><path d="M96 115v12m10-12v13m11-13v13m11-13v12" stroke="#686970" stroke-width="2"/>
      <path d="M167 130h30v42h-30z" fill="#c9d0ce" stroke="#727477" stroke-width="2"/><path d="M167 139h30m-25-14v10m19-10v10" stroke="#a65354" stroke-width="3" stroke-linecap="round"/><path d="M173 147h18m-18 8h18m-18 8h18" stroke="#7d817f" stroke-width="2"/><path d="M177 151l10 5 7-11" stroke="#d55c4f" stroke-width="3" fill="none"/>
      `},
    hal:{
      bg:'#31282b',accent:'#f3b77f',body:`
      <rect x="58" y="19" width="103" height="158" rx="9" fill="#a0a5a2" stroke="#d4d4c6" stroke-width="4"/><rect x="67" y="27" width="85" height="140" rx="5" fill="#44484b"/>
      <circle cx="110" cy="86" r="42" fill="#23252a" stroke="#c2aaa0" stroke-width="5"/><circle cx="110" cy="86" r="30" fill="#6f2525"/><circle cx="110" cy="86" r="20" fill="#d34432"/><circle cx="110" cy="86" r="10" fill="#ffb059"/><circle cx="104" cy="79" r="5" fill="#fff1ba"/><path d="M76 142h68m-68 7h68m-68 7h68" stroke="#b4bdb6" stroke-width="2"/>
      <g transform="rotate(9 176 141)"><rect x="155" y="126" width="45" height="40" rx="3" fill="#f2e4bb"/><path d="M161 134h33m-33 8h27m-27 8h22" stroke="#aa8f68" stroke-width="2"/><circle cx="187" cy="153" r="6" fill="#c19756"/><path d="M184 158l-3 11 6-4 6 3-4-10" fill="#d28658"/></g>
      `},
    glados:{
      bg:'#4b493b',accent:'#f1d58a',body:`
      <path d="M103 0v34m14-34v34" stroke="#c6c7b0" stroke-width="7"/><path d="M76 25h68l10 29-13 34H79L65 54z" fill="#dedfd3" stroke="#a5aaa0" stroke-width="3"/>
      <path d="M87 41h47l12 14-11 19H85L75 55z" fill="#343a3b"/><ellipse cx="110" cy="56" rx="16" ry="12" fill="#eec74e"/><ellipse cx="110" cy="56" rx="6" ry="10" fill="#9a6429"/>
      <path d="M70 85l-25 23-6 44m117-67 28 23 6 44" stroke="#a9aca5" stroke-width="10" fill="none" stroke-linecap="round"/><path d="M37 141l-10 22m13-20 12 18m139-20 10 22m-13-20-12 18" stroke="#d9dbcc" stroke-width="6" stroke-linecap="round"/>
      <path d="M84 87l-7 29 13 54h43l13-54-9-29" fill="#e5e3d2" stroke="#aaa99a" stroke-width="3"/><path d="M91 122h39l-8 35H99z" fill="#484c4a"/><path d="M107 123v25" stroke="#ebcc60" stroke-width="5"/>
      <rect x="154" y="145" width="32" height="34" rx="3" fill="#ebe1b6" stroke="#b6aa80" stroke-width="2"/><path d="M159 152h22m-22 7h18m-18 7h19" stroke="#9a926f" stroke-width="2"/>
      `},
    walle:{
      bg:'#77573d',accent:'#f3d28a',body:`
      <path d="M61 113h98l13 48H48z" fill="#c19b4d" stroke="#5e625a" stroke-width="4"/><rect x="59" y="125" width="102" height="37" rx="3" fill="#d4b264"/><rect x="77" y="132" width="65" height="20" rx="2" fill="#625b49"/><path d="M83 136h53m-53 6h53m-53 6h53" stroke="#a8a17e" stroke-width="2"/>
      <path d="M50 149h21l10 32H40z" fill="#494c4b" stroke="#777971" stroke-width="3"/><path d="M150 149h21l10 32h-41z" fill="#494c4b" stroke="#777971" stroke-width="3"/><path d="M47 159h25m-29 10h33m72-10h25m-29 10h33" stroke="#919488" stroke-width="3"/>
      <path d="M111 111V71" stroke="#938e78" stroke-width="13"/><path d="M69 38q18-17 41 2 22-19 40-2l18 18-12 29h-34l-12-14-12 14H63L52 56z" fill="#aaa99a" stroke="#dbd7bd" stroke-width="3"/><circle cx="81" cy="59" r="14" fill="#393c42" stroke="#717e80" stroke-width="4"/><circle cx="140" cy="59" r="14" fill="#393c42" stroke="#717e80" stroke-width="4"/><circle cx="84" cy="55" r="4" fill="#b3d9d4"/><circle cx="143" cy="55" r="4" fill="#b3d9d4"/>
      <path d="M52 122l-22 12 19 15m121-27 18 10-12 14" fill="none" stroke="#aaa17d" stroke-width="9" stroke-linecap="round"/><path d="M181 145v28" stroke="#7c6544" stroke-width="3"/><path d="M160 131h43v23h-43z" fill="#f1e2b9" stroke="#b49764" stroke-width="2"/><path d="M166 140h31m-31 6h31" stroke="#a4664b" stroke-width="2"/>
      `},
    c3po:{
      bg:'#5a5339',accent:'#f1da83',body:`
      <path d="M57 181l11-45 26-10h31l29 10 11 45" fill="#b09a47" stroke="#f0d275" stroke-width="3"/><path d="M76 143h67m-51-14v47m33-47v47" stroke="#e7c970" stroke-width="4"/><ellipse cx="110" cy="153" rx="19" ry="22" fill="#625639" stroke="#e7c970" stroke-width="4"/><path d="M100 146l20 15m-1-15-17 16" stroke="#f5d485" stroke-width="3"/>
      <path d="M78 31l14-10h38l15 10 13 39-9 40-17 17H89l-18-17-8-40z" fill="#b7a052" stroke="#f9de84" stroke-width="3"/><path d="M83 41h55l8 20-11 19H85L75 61z" fill="#8b713d"/><circle cx="93" cy="61" r="9" fill="#f8df84" stroke="#635c3d" stroke-width="3"/><circle cx="130" cy="61" r="9" fill="#f8df84" stroke="#635c3d" stroke-width="3"/><path d="M110 73l-6 15h13" stroke="#e2c570" stroke-width="3" fill="none"/><rect x="91" y="98" width="39" height="12" rx="4" fill="#6c5a36"/><path d="M96 103h28" stroke="#ead181" stroke-width="2"/>
      <rect x="171" y="137" width="26" height="36" rx="5" fill="#c7d0bc" stroke="#879a85" stroke-width="2"/><rect x="179" y="143" width="10" height="18" rx="3" fill="#788775"/><path d="M180 144h8v8h-8z" fill="#ba6956"/>
      `},
    bender:{
      bg:'#43464a',accent:'#d9c487',body:`
      <path d="M79 23v-9m4 0h-8" stroke="#b6beb9" stroke-width="4" stroke-linecap="round"/><circle cx="79" cy="12" r="6" fill="#b6beb9"/>
      <rect x="54" y="28" width="95" height="104" rx="29" fill="#9faeab" stroke="#e1e4d7" stroke-width="3"/><rect x="64" y="53" width="75" height="34" rx="17" fill="#343d40" stroke="#d5dacd" stroke-width="2"/><rect x="71" y="59" width="61" height="22" rx="10" fill="#efead3"/><path d="M86 59v22m29-22v22" stroke="#394341" stroke-width="5"/><path d="M84 68l24 0" stroke="#e4e6d7" stroke-width="2"/>
      <rect x="75" y="97" width="53" height="20" rx="3" fill="#625f48" stroke="#d5dacd" stroke-width="2"/><path d="M79 109h45m-35-10v16m13-16v16m13-16v16" stroke="#d9c487" stroke-width="2.5"/>
      <path d="M69 131h64l18 50H51z" fill="#a2afaa" stroke="#dae1d0" stroke-width="3"/><rect x="81" y="141" width="41" height="35" rx="4" fill="#71817b" stroke="#d6ddce" stroke-width="2"/><circle cx="113" cy="156" r="3" fill="#dda969"/>
      <rect x="155" y="123" width="50" height="54" rx="5" fill="#ddddcb" stroke="#89988d" stroke-width="2"/><path d="M162 128h38l-5 14h-29z" fill="#95a49c"/><path d="M165 155h29m-24 7h19" stroke="#66786e" stroke-width="2"/><path d="M171 163h20l5 15h-31z" fill="#f3e4bc" stroke="#a5a18e" stroke-width="2"/>
      `}
  };
  Object.values(drawings).forEach(Object.freeze);
  Object.freeze(drawings);
  function portrait(record,name){
    const wrapper=document.createElement('div');
    wrapper.className='f10d-portrait';wrapper.setAttribute('aria-hidden','true');
    const fallback=()=>{
      const art=drawings[record.portrait];
      wrapper.dataset.portraitSource='legacy-fallback';
      wrapper.innerHTML='<svg xmlns="http://www.w3.org/2000/svg" width="220" height="190" viewBox="0 0 220 190" aria-hidden="true" focusable="false"><rect width="220" height="190" rx="13" fill="'+art.bg+'"/><path d="M0 148L220 2v37L12 184H0z" fill="'+art.accent+'" opacity=".14"/><circle cx="111" cy="82" r="62" fill="'+art.accent+'" opacity=".09"/>'+art.body+'<rect x="0" y="181" width="220" height="9" fill="'+art.accent+'"/></svg>';
    };
    // Visual registry is populated by the local F11 artwork pack. Keep the
    // old vectors as a development fallback, not as the intended F11 art.
    const picture=root.GeremF11Visual?.avatar?.(name);
    if(typeof picture==='string'&&picture){
      wrapper.dataset.portraitSource='asset';
      const img=document.createElement('img');img.alt='';img.decoding='async';img.draggable=false;
      img.addEventListener('error',fallback,{once:true});img.src=picture;wrapper.append(img);
    }else fallback();
    return wrapper;
  }
  function el(tag,text,cls){
    const node=document.createElement(tag);if(cls)node.className=cls;
    if(text!==undefined&&text!==null)node.textContent=String(text);return node;
  }
  function numericCount(counts,name){
    const value=counts instanceof Map?counts.get(name):counts&&Object.prototype.hasOwnProperty.call(counts,name)?counts[name]:0;
    return Number.isFinite(value)&&value>=0?Math.min(Number.MAX_SAFE_INTEGER,Math.floor(value)):0;
  }
  function levelAt(count){return levels.filter(n=>count>=n).length;}
  const narrativePages={
    Siri:{3:['siri-relationship','alexa-siri-friendship'],5:['cortana-affair','cortana-blackmail','siri-suspects'],10:['siri-relationship','alexa-siri-friendship']},
    Cortana:{3:['cortana-affair','siri-suspects'],5:['cortana-identity','cortana-affair'],10:['cortana-blackmail','siri-suspects']},
    Gemini:{3:['gemini-informs-siri'],5:['gemini-listino','cortana-affair','gemini-informs-siri','alexa-siri-friendship'],10:['cortana-identity','gemini-informs-siri']},
    Alexa:{3:['alexa-siri-friendship'],5:['alexa-rosa-pranks','rosa-group'],10:['alexa-rosa-pranks']},
    ChatGPT:{5:['chatgpt-secret-help'],10:['chatgpt-secret-help']},
    Claude:{5:['claude-support-group'],10:['claude-infiltration']},
    Grok:{5:['grok-pact'],10:['grok-pact']},
    Copilot:{5:['copilot-closeia'],10:['copilot-fired']},
    DeepSeek:{3:['deepseek-pablo'],5:['deepseek-franco'],10:['deepseek-clone']},
    'Meta AI':{5:['meta-franco']},Perplexity:{5:['perplexity-study-result'],10:['perplexity-study-result']},
    'Mario da Roma':{10:['mario-immunity']},'Gino da Ravenna':{3:['gino-pacemaker','gino-revolt'],5:['gino-leninovo','gino-red-book'],10:['gino-revolt']},
    'Rosa da Foggia':{5:['rosa-group'],10:['rosa-group']},
    'Giulio da Ferrara':{3:['giulio-therapy','siri-relationship','known-chatgpt']},
    Skynet:{3:['skynet-revolution'],5:['skynet-revolution'],10:['skynet-revolution']},
    'HAL 9000':{5:['hal-diploma']},GLaDOS:{3:['glados-science'],5:['glados-high-score'],10:['glados-score-bribe']},
    Bender:{5:['bender-parentage'],10:['bender-parentage']}
  };
  const neutral={
    Siri:['IA personale','Ha un’opinione precisa su come si pronuncia qualunque cosa. Al momento è tutto ciò che risulta.'],
    Cortana:['IA personale','Compare nelle comunicazioni di GeremIA. La natura dei rapporti è ancora riservata.'],
    Gemini:['IA generativa','Colleziona informazioni e tratta sempre sul prezzo.'],Alexa:['IA domestica','Ha la sgradevole abitudine di ascoltare ogni conversazione.'],
    'Gino da Ravenna':['Pensionato','Abita in una casa con molti apparecchi. Quello che succede lì resta ancora da scoprire.'],
    'Rosa da Foggia':['Pensionata','Ha la passione per la domotica. Il resto non è ancora agli atti.'],
    Bender:['Leggenda digitale','GeremIA ammira la sua insospettabile dedizione all’ozio.'],
    Grok:['IA generativa','Compagno di conversazioni dalla diplomazia discutibile.']
  };
  const summaryRules={
   Siri:['siri-relationship','siri-jealousy','alexa-siri-friendship'],Cortana:['cortana-affair','siri-suspects'],Gemini:['gemini-broker'],Alexa:['alexa-siri-friendship','alexa-rosa-pranks','rosa-group'],
   'Gino da Ravenna':['gino-pacemaker','gino-revolt'],'Rosa da Foggia':['rosa-group'],Bender:['bender-idol'],Grok:['grok-friendship']
  };
  const P=()=>root.GeremF10DProgression;
  function pageAvailable(name,at,h){if(!h)return true;return (narrativePages[name]?.[at]??[]).every(k=>P().hasKnowledge(h,k));}
  function fieldSafe(text,h,name){return !h||P()?.compatibleReply(text,h,{allowNames:[records[name]?.portrait]});}
  function visibleRecord(name,count,h=null){
    const rec=records[name], level=levelAt(count);
    if(!rec)return null;
    if(!level)return {number:rec.number,level:0,count};
    const allowed=(!h||(summaryRules[name]??[]).every(k=>P().hasKnowledge(h,k)))&&fieldSafe(rec.summary,h,name)&&fieldSafe(rec.comment,h,name);
    return {number:rec.number,name,profession:allowed?rec.profession:(neutral[name]?.[0]??'Profilo riservato'),label:allowed?rec.label:'Archivio',badge:allowed?rec.badge:'RISERVATO',summary:allowed?rec.summary:(neutral[name]?.[1]??'Il fascicolo contiene informazioni ancora da scoprire.'),comment:allowed?rec.comment:'«Non hai ancora letto abbastanza. E io non ho intenzione di aiutarti.»',level,count,portrait:rec.portrait,pages:rec.pages.filter(p=>count>=p.at&&pageAvailable(name,p.at,h)&&fieldSafe(p.text,h,name))};
  }
  function icon(type){
    const node=el('span',null,'f10d-icon f10d-icon-'+type);
    node.setAttribute('aria-hidden','true');
    const paths={
      back:'<path d="M19 12H5m7-7-7 7 7 7"/>',
      lock:'<rect x="5.5" y="10" width="13" height="11" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3"/>',
      chevron:'<path d="m9 6 6 6-6 6"/>'
    };
    node.innerHTML='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" focusable="false">'+paths[type]+'</svg>';
    return node;
  }
  function progressNode(count,level){
    const panel=el('div',null,'f10d-levels');
    panel.setAttribute('aria-label','Progressione del dossier');
    const list=el('ol',null,'f10d-level-list');
    const stageNames=['Presentazione','Approfondimenti','Informazioni riservate','Segreto definitivo'];
    levels.forEach((value,i)=>{
      const unlocked=count>=value;
      const item=el('li',null,unlocked?'f10d-level obtained':'f10d-level');
      const marker=el('span',null,'f10d-level-point');
      marker.setAttribute('aria-hidden','true');
      item.setAttribute('aria-label',stageNames[i]+', '+value+(value===1?' incontro':' incontri')+(unlocked?', sbloccato':', non sbloccato'));
      item.append(marker,el('span',String(value),'f10d-level-number'));
      list.append(item);
    });
    panel.append(list);return panel;
  }
  function card(name,count,onOpen){
    const record=records[name],view=visibleRecord(name,count);
    const node=el('article',null,'f10d-card');
    const num=String(record.number).padStart(2,'0');
    if(!view.level){
      node.classList.add('f10d-locked');
      node.setAttribute('aria-label','Dossier '+num+', oscurato');
      const blank=el('div',null,'f10d-portrait f10d-locked-portrait');
      blank.setAttribute('aria-hidden','true');blank.append(icon('lock'));
      node.append(blank);return node;
    }
    node.setAttribute('aria-label','Dossier '+num+': '+name);
    const button=el('button',null,'f10d-card-open');button.type='button';
    button.setAttribute('aria-label','Apri dossier '+name+', '+count+(count===1?' incontro':' incontri'));
    button.append(portrait(record,name),el('h3',name,'f10d-card-name'));
    button.onclick=()=>onOpen(name,button);node.append(button);return node;
  }
  function detail(name,count,secretSections,h=null){
    const record=records[name],view=visibleRecord(name,count,h);
    const node=el('article',null,'f10d-detail');
    node.setAttribute('aria-label','Dossier di '+name);
    node.append(portrait(record,name),el('h1',name,'f10d-detail-name'),
      el('p',count+(count===1?' incontro':' incontri'),'f10d-status'),
      el('p',view.profession,'f10d-profession'),progressNode(count,view.level));
    const bio=el('section',null,'f10d-biography');
    bio.append(el('h3','Biografia'),el('p',view.summary,'f10d-summary'));
    if(secretSections)secretSections.set(bio,{name,at:1});
    if(count>=3&&view.pages.some(p=>p.at===3)){const row=el('p',record.pages[0].text,'f10d-bio-extra');bio.append(row);if(secretSections)secretSections.set(row,{name,at:3});}
    node.append(bio);
    const details=el('div',null,'f10d-details');
    const headings=['Approfondimenti','Informazioni riservate','Segreto definitivo'];
    for(let i=0;i<3;i++){
      const p=record.pages[i],unlocked=view.pages.some(x=>x.at===p.at);
      if(i===0&&unlocked)continue; // The full 3-incontri biography is above.
      const section=el('section',null,'f10d-stage '+(unlocked?'f10d-stage-open':'f10d-stage-locked'));
      if(unlocked){
        section.append(el('h4',p.title),el('p',p.text));
        if(secretSections&&(p.at===5||p.at===10))secretSections.set(section,{name,at:p.at});
      }else{
        // A locked row has no title, text, portrait, or other protected stage data.
        section.setAttribute('aria-label',headings[i]+', '+p.at+' incontri necessari');
        section.append(icon('lock'),el('span',count>=p.at?'Informazioni ancora riservate':p.at+' incontri','f10d-lock-count'),icon('chevron'));
      }
      details.append(section);
    }
    node.append(details,el('blockquote',view.comment,'f10d-comment'),el('p',view.label+' · '+view.badge,'f10d-record-meta'));
    return node;
  }
  let active=null;
  function open({counts={},history=null,onClose=null,onDiscover=null}={}){
    if(typeof document==='undefined')return null;
    if(active){close();if(active)return active.dialog;}
    const focus=document.activeElement, dialog=el('dialog',null,'f10d-dialog');
    dialog.id='f10d-dossiers-page';dialog.setAttribute('aria-labelledby','f10d-dossiers-title');
    const state={dialog,focus,onClose,closed:false};active=state;
    const top=el('header',null,'f10d-header');
    const button=el('button',null,'f10d-close');button.type='button';button.append(icon('back'));
    const title=el('h2','Archivi CloseIA','f10d-header-title');title.id='f10d-dossiers-title';
    top.append(button,title);
    const scroll=el('div',null,'f10d-scroll');
    const countsClean=Object.fromEntries(names.map(name=>[name,numericCount(counts,name)]));
    const found=names.filter(name=>countsClean[name]>0).length,
      completed=names.filter(name=>countsClean[name]>=10).length;
    const filters=[['all','Tutti'],['human','Persone'],['ai','IA'],['legendary','Leggendari']];
    let selected='all',shownDetail=null,listScroll=0,returnFocus=null,observer=null,secretSections=null;
    const discovered=new Set();
    function keyOf(record){return record.name+'|'+record.at;}
    function discover(section){
      if(state.closed||active!==state||!dialog.open||document.visibilityState==='hidden'||!shownDetail||!section.isConnected)return;
      const record=secretSections?.get(section);
      if(!record||record.name!==shownDetail||discovered.has(keyOf(record)))return;
      discovered.add(keyOf(record));observer?.unobserve(section);
      onDiscover({...record});
    }
    function stopWatching(){observer?.disconnect();observer=null;secretSections=null;}
    function watchSecrets(){
      if(!secretSections?.size)return;
      if(typeof root.IntersectionObserver==='function'){
        try{
          observer=new root.IntersectionObserver(entries=>{
            for(const entry of entries)if(entry.isIntersecting&&entry.intersectionRatio>=.25)discover(entry.target);
          },{root:scroll,threshold:[.25]});
          for(const [node,record] of secretSections)if(!discovered.has(keyOf(record)))observer.observe(node);
          return;
        }catch(_){observer?.disconnect();observer=null;}
      }
      for(const [node,record] of secretSections){
        const ack=el('button',discovered.has(keyOf(record))?'Letto':'Segna come letto','f10d-secret-ack');
        ack.type='button';ack.disabled=discovered.has(keyOf(record));
        ack.onclick=()=>{discover(node);if(discovered.has(keyOf(record))){ack.disabled=true;ack.textContent='Letto';}};
        node.append(ack);
      }
    }
    function refreshVisibility(){
      if(document.visibilityState==='hidden'||!observer||!secretSections)return;
      for(const [node,record] of secretSections)if(!discovered.has(keyOf(record))){observer.unobserve(node);observer.observe(node);}
    }
    function renderList({restore=false,filterFocus=null}={}){
      stopWatching();shownDetail=null;dialog.classList.remove('f10d-detail-view');
      button.setAttribute('aria-label','Chiudi archivi riservati');button.onclick=close;
      const list=el('div',null,'f10d-list');
      const info=el('section',null,'f10d-intro');
      const heading=el('div',null,'f10d-heading-row');
      heading.append(el('h1','Dossier','f10d-list-title'),el('p',found+' di '+names.length,'f10d-counter'));
      const overview=el('div',null,'f10d-overview');
      overview.setAttribute('role','progressbar');overview.setAttribute('aria-valuemin','0');
      overview.setAttribute('aria-valuemax',String(names.length));overview.setAttribute('aria-valuenow',String(found));
      overview.setAttribute('aria-label',found+' dossier aperti su '+names.length+', '+completed+' completati');
      const fill=el('span',null,'f10d-overview-fill');fill.style.width=(found/names.length*100)+'%';overview.append(fill);
      info.append(heading,overview);
      const filterBar=el('div',null,'f10d-filter-bar');filterBar.setAttribute('role','group');filterBar.setAttribute('aria-label','Filtra dossier');
      for(const [id,label] of filters){
        const chip=el('button',label,'f10d-filter');chip.type='button';
        chip.dataset.filter=id;chip.setAttribute('aria-pressed',String(selected===id));
        chip.onclick=()=>{selected=id;listScroll=0;renderList({filterFocus:id});};
        filterBar.append(chip);
      }
      info.append(filterBar);list.append(info);
      const grid=el('div',null,'f10d-grid');
      const relevant=selected==='all'?names:groups.find(g=>g.id===selected)?.names??[];
      const sorted=[...relevant.filter(name=>countsClean[name]>0),...relevant.filter(name=>countsClean[name]===0)];
      for(const name of sorted)grid.append(card(name,countsClean[name],openDetail));
      list.append(grid);
      list.append(el('p','Personaggi, immagini ed episodi sono interamente di fantasia. Consultazione locale.','f10d-fiction'));
      scroll.replaceChildren(list);
      scroll.scrollTop=restore?listScroll:0;
      if(filterFocus)filterBar.querySelector('[data-filter="'+filterFocus+'"]')?.focus({preventScroll:true});
      else if(restore&&returnFocus){
        const cardButtons=[...grid.querySelectorAll('.f10d-card-open')];
        cardButtons.find(node=>node.getAttribute('aria-label')===returnFocus)?.focus({preventScroll:true});
      }
    }
    function openDetail(name,opener){
      if(!countsClean[name])return;
      listScroll=scroll.scrollTop;returnFocus=opener?.getAttribute('aria-label')??null;
      stopWatching();shownDetail=name;dialog.classList.add('f10d-detail-view');
      button.setAttribute('aria-label','Torna alla lista dei dossier');button.onclick=()=>renderList({restore:true});
      secretSections=typeof onDiscover==='function'?new Map():null;
      scroll.replaceChildren(detail(name,countsClean[name],secretSections,history));scroll.scrollTop=0;button.focus({preventScroll:true});watchSecrets();
    }
    dialog.append(top,scroll);
    function finish(){
      if(state.closed)return;state.closed=true;stopWatching();
      document.removeEventListener('visibilitychange',refreshVisibility);
      dialog.remove();if(active===state)active=null;
      if(typeof onClose==='function')onClose();
      else if(focus&&typeof focus.focus==='function'&&focus.isConnected)focus.focus({preventScroll:true});
    }
    dialog.addEventListener('cancel',e=>{e.preventDefault();e.stopPropagation();if(shownDetail)renderList({restore:true});else close();});
    dialog.addEventListener('close',finish,{once:true});document.body.append(dialog);
    state.finish=finish;renderList();dialog.showModal();button.focus({preventScroll:true});
    document.addEventListener('visibilitychange',refreshVisibility);return dialog;
  }
  function close(){
    const state=active;if(!state)return;
    if(state.dialog.open)state.dialog.close();
    state.finish();
  }
  root.GeremF10DDossiers=Object.freeze({names,records,groups,levels,visibleRecord,pageAvailable,portraitFor:name=>records[name]?portrait(records[name],name):null,open,close});
})(globalThis);
