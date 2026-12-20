/* GeremIA F4-D: 600 battute scritte individualmente. Assunti e battute
 * su programmazione, software e videogioco: non un generatore combinatorio. */
(function(root){
 'use strict';
 const catalog=[
  {
    "id": "js_cent_virgola",
    "aliases": [
      "somma javascript 0 1 0 2",
      "somma decimali javascript imprecisa",
      "prezzo in centesimi javascript",
      "errore virgola mobile prezzi"
    ],
    "lines": [
      "Ho sommato due prezzi e JavaScript mi ha dato anche il resto dell’universo. Per il carrello preferisco i centesimi interi.",
      "Arrotondare solo a schermo è come correggere il verbale senza parlare con la contabilità.",
      "Se i soldi sono 30 centesimi, passa il numero trenta. Lo zero virgola trenta sembra innocuo finché non prende servizio.",
      "L’errore entra dalla virgola ed esce con tredici cifre di personale amministrativo al seguito.",
      "No, il registratore di cassa non ha imparato a fare la mancia di nascosto. È una rappresentazione binaria.",
      "La precisione perfetta di una valuta ha una soglia: il centesimo. Quello dopo lo può incassare il reparto filosofia.",
      "È l’unico bug che può pagare un arrotondamento a rate, una cifra poco significativa per volta.",
      "Il confronto diretto fra decimali è un duello all’alba tra due numeri che credevano di essere uguali.",
      "Metti alla prova sconti e resi, non soltanto il conto tondo che hai programmato quando eri ottimista.",
      "Prima di incassare, separa formato del prezzo e numero usato per il calcolo. Uno ha il vestito, l’altro le chiavi.",
      "Lo scontrino non ha bisogno di sapere che vicino a tre decimi esistono milioni di possibilità di carriera.",
      "Se il totale passa da 9,99 a 9,989999, il cliente non vince sei nove in omaggio.",
      "Il prezzo non è sbagliato perché al browser manca una calcolatrice. Gli manca il regolamento di vendita.",
      "Un centesimo perso a ogni riga non è minimalismo. È un corso accelerato di economia creativa.",
      "Se ti consola, ho anch’io una lieve differenza tra la voglia teorica di lavorare e quella rappresentabile."
    ]
  },
  {
    "id": "normalizzazione_unicode",
    "aliases": [
      "accenti unicode diversi",
      "confrontare lettere accentate unicode",
      "testo nfc e nfd",
      "lettera e accento combinante"
    ],
    "lines": [
      "È la stessa «è» all’occhio, non per il confronto: una è arrivata intera, l’altra col bagaglio a mano.",
      "Prima normalizza, poi confronta. Non mandare i due accenti a fare il test del DNA.",
      "I caratteri combinanti non vogliono il posto fisso: preferiscono agganciarsi alla scrivania di quello prima.",
      "La tastiera ha scritto «caffè» con due impiegati per l’ultima lettera. Non cambia la bevanda.",
      "Se un nome compare due volte e sembra identico, non chiamare il gemello: guarda i punti di codice.",
      "Una stringa può attraversare il mondo e portarsi dietro un accento pieghevole. Fa comodo sugli aerei.",
      "Per riconoscere una parola normalizzata non serve darle un nuovo nome. Serve un’unica forma per la ricerca.",
      "Dentro a quella «é» c’è un unico carattere o un comitato? Finalmente una domanda che l’ispettorato capisce.",
      "Il contatore delle lettere non è diverso da quello dei presenti in riunione: conta anche chi è venuto solo per fare da accento.",
      "Se togli tutti gli accenti per risolvere, decidi prima se stai costruendo una ricerca tollerante o cancellando significati.",
      "L’accento non è in pausa caffè. È attaccato sopra la vocale con un contratto di collaborazione.",
      "Prima verifica le forme composte e decomposte. Poi evita di dire al correttore ortografico che è una questione di opinioni.",
      "Il bug è invisibile nell’interfaccia. A chi sostiene che basta guardare bene offri pure una lente e un’ora di congedo.",
      "Un file può contenere due versioni di «lunedì». Una sola sarebbe già più che sufficiente.",
      "Non correggere il dato originale per il capriccio del confronto: allinea il criterio di ricerca."
    ]
  },
  {
    "id": "regex_golosa",
    "aliases": [
      "regex cattura troppo",
      "regex greedy prende tutto",
      "quantificatore pigro regex",
      "espressione regolare troppo avida"
    ],
    "lines": [
      "La regex è entrata per prendere una parola ed è uscita con l’intero palazzo. Era l’unica a leggere il contratto alla lettera.",
      "Al quantificatore avido non dire «fino a qui»: lui vede quel limite come una raccomandazione del vivaio.",
      "La modalità pigra mi piace già. A differenza mia, quella regex prima o poi si ferma dove le chiedi.",
      "Se hai due delimitatori, prova anche quando il primo e l’ultimo non coincidono con quelli della tua bella dimostrazione.",
      "Asterisco punto ha portato via pure le parole che erano lì ad assistere al test.",
      "Hai messo una rete per prendere un salmone, non uno strascico autorizzato in tutto il Mediterraneo.",
      "Prima scegli cosa non può entrare nel campo. È un controllo più efficace della preghiera «cattura il minimo che ti pare».",
      "Metti accanto due campi validi. Se ne esce uno grande quanto un magazzino, il quantificatore si è fatto un trilocale.",
      "Con i gruppi annidati non passare la nottata a contare parentesi: chiedi a un parser il permesso di tenerti il sabato.",
      "L’espressione si è mangiata il separatore. Non era digiuno intermittente.",
      "La seconda corrispondenza è stata assorbita dalla prima in una fusione tutt’altro che consensuale.",
      "Una regex che legge troppo può ancora essere esatta dal proprio punto di vista. Il guaio è che qui decide il formato del dato.",
      "Test sui limiti prima di cambiare algoritmo. Grazia sindacale concessa anche ai punti e virgola.",
      "La riga successiva non faceva parte dell’oggetto. L’asterisco si è offerto come traslocatore senza ricevere l’incarico.",
      "Se il documento ha struttura, usa uno strumento che la conosce. Non far gestire un condominio da un citofono."
    ]
  },
  {
    "id": "json_undefined",
    "aliases": [
      "json perde undefined",
      "json stringify campo scompare",
      "serializzare undefined javascript",
      "valore undefined sparito da json"
    ],
    "lines": [
      "Undefined non ha compilato il modulo di esistenza. JSON, che è molto fiscale, non l’ha messo a verbale.",
      "Un campo presente con null e un campo che non c’è: il primo è un cassetto vuoto, il secondo è un corridoio.",
      "Se ti serve distinguere «non chiesto» da «risposto niente», scrivi quella scelta nel formato prima del trasloco.",
      "L’array ha sostituito il valore con null per non scalare i posti. È un autobus, non una raccolta presenze.",
      "Nel JSON non c’è il cognato che si presenta senza invito: il tipo deve essere tra quelli ammessi.",
      "Se sparisce dopo il salvataggio, confronta l’oggetto prima della serializzazione con i byte che hai scritto.",
      "Il campo si chiama «titolo» ed è undefined. Titolo bellissimo per il romanzo sulle cose che nessuno ha fatto.",
      "Controlla se stai salvando una modifica parziale o l’oggetto intero: nessuno dei due deve fingere di essere l’altro.",
      "Il visualizzatore di oggetti può mostrarti chi c’era sul divano; il JSON è la lista degli invitati alla cena.",
      "Il mio entusiasmo è undefined. Quando lo salvo diventa una giornata libera, se dipendesse da me.",
      "Rendi espliciti i valori di default, altrimenti il caricamento sceglie una personalità nuova a ogni versione.",
      "La proprietà non è invisibile, è assente. Almeno la burocrazia qui sa usare due parole diverse.",
      "Salvare una struttura con funzioni dentro JSON è come spedire una fotografia della chiave e sperare di aprire la porta.",
      "Se il destinatario interpreta l’assenza come «non toccare», non mandargli null per sport.",
      "Non correggere con la stringa «undefined»: hai solo consegnato al database il cartellino dell’assente."
    ]
  },
  {
    "id": "sqlite_database_bloccato",
    "aliases": [
      "sqlite database is locked",
      "sqlite scritture in conflitto",
      "sqlite transazione bloccata",
      "sqlite scrittori simultanei"
    ],
    "lines": [
      "Il database non ti odia. C’è un’altra transazione al bancone e il numeretto che hai in mano non si è sposato con la priorità.",
      "Se scrivi mentre aspetti la risposta di un server, tieni occupato un bagno pubblico finché non torna la posta.",
      "Chiudi subito la transazione. Una pausa pranzo non prevista può diventare una manutenzione del quartiere.",
      "Il blocco non si risolve aggiungendo dieci impiegati alla stessa penna. È la stessa penna.",
      "Riproduci con due connessioni e un piccolo salvataggio. La magia nera è più costosa del cronometro.",
      "Un timeout di attesa non serve se l’altro processo tiene la porta con una scrivania.",
      "Rileggi e poi scrivi dentro il confine giusto. L’alternativa è prendere decisioni con un verbale del mese scorso.",
      "Riprova in modo misurato e solo quando l’operazione è sicura da ripetere. Non mandare venti bonifici perché la ricevuta tarda.",
      "Se il blocco arriva ogni ora, guarda quale processo programma riordino per quell’ora.",
      "I lettori e chi scrive non fanno lo stesso mestiere; falli convivere secondo il modello del database, non secondo il piano dell’ufficio acquisti.",
      "Controlla commit, rollback e connessioni aperte. Almeno uno dei tre ha firmato senza presentarsi.",
      "In prova tutto è veloce perché eri da solo: un ottimo collaudo di solitudine, meno del servizio.",
      "Il registro del codice non è un raccoglitore che si porta a casa nel fine settimana.",
      "Se una connessione è rimasta aperta non cancellare il file per farla tacere: troveresti un lavoro in meno e diciassette problemi in più.",
      "La transazione giusta finisce appena ha fatto quello che doveva. Incarico pienamente allineato alla mia filosofia."
    ]
  },
  {
    "id": "cache_indietro_browser",
    "aliases": [
      "cache bfcache browser",
      "pagina ripristinata tasto indietro",
      "pageshow persisted ripristino",
      "bfcache pagina vecchia"
    ],
    "lines": [
      "Col tasto indietro la pagina può rientrare già vestita. Non serve ricostruire il corpo solo perché non hai visto il caricamento.",
      "Se il timer riparte ma i dati sono già lì, hai aperto un secondo ufficio per fare la stessa pausa.",
      "Controlla l’evento di rientro, non soltanto quello d’apertura: la cronologia è una porta girevole.",
      "La pagina era congelata, non deceduta. Il necrologio del componente glielo puoi risparmiare.",
      "Un quadro fermo nel tempo può aver perso lo stato del biglietto, anche se la cornice è ancora nuova.",
      "Usando indietro sembri riaprire un file. Il browser invece si ricorda di dov’era seduto.",
      "Quando torni verifica i dati che dipendono da altri, non ridisegnare perfino il colore dei muri.",
      "Se aggiorni tutto anche al rientro, il vantaggio della cache diventa una teoria sociologica.",
      "Il bug si mostra solo a chi torna sui suoi passi. Un test di ripensamento gli dà il posto fisso.",
      "Se chiudi il timer in uscita, decidine la ripresa. Non lasciarlo nel ghiaccio a battere ore immaginarie.",
      "I campi compilati possono essere ancora pieni: chiedi prima di azzerare, a meno che tu stia allenando la pazienza dei cittadini.",
      "Non confondere il ripristino della pagina col ripristino dei permessi. La memoria non è un lasciapassare.",
      "La seconda volta il browser te la serve su un vassoio. Tu nel dubbio cerchi ancora il cuoco.",
      "Sincronizza solo le piccole cose che possono essere cambiate: l’app non è Moby Dick al capitolo di ritorno.",
      "Il bottone indietro ha fatto tornare il passato. Mica tutte le promesse fatte al passato."
    ]
  },
  {
    "id": "css_strati_sovrapposti",
    "aliases": [
      "css z index non funziona",
      "stacking context css",
      "pulsante coperto da overlay css",
      "elemento dietro nonostante z index"
    ],
    "lines": [
      "Il tuo z-index vale un milione, ma nella stanza accanto. L’altra riunione ha chiuso la porta.",
      "Non risolvi una disputa tra piani alzando il numero civico. Guarda il contesto di sovrapposizione.",
      "Il genitore ha creato un livello tutto suo e il figlio adesso fa il sindaco di una frazione.",
      "L’overlay invisibile tiene in ostaggio il tap, e il bottone sotto si è candidato come testimone oculare.",
      "Se il badge sparisce appena riduci l’opacità del contenitore, la trasparenza ti ha venduto un piano in più.",
      "Prima separa «vedere» da «toccare»: il vetro è trasparente, ma il dito non passa.",
      "Il menu si è vestito da primo piano. È un costume, non un’autorizzazione.",
      "Guarda chi possiede il nuovo strato prima di usare mille con sei zeri: il budget di zeri non comprava quel contratto.",
      "La finestra modale ha fatto due figli per coprire lo schermo. Uno ruba focus, l’altro sottrae i bottoni.",
      "Se non serve intercettare il mouse, smetti di stendere un tappeto nero sopra tutti i collegamenti.",
      "Quando il punto è la gerarchia di strati, «prova 999999» è soltanto una supplica con molti nove.",
      "La tendina viene tagliata dal contenitore? Non dare la colpa al livello prima di guardare l’overflow.",
      "Muovere una riga di CSS a caso è il modo più veloce di costruire un teatro dell’ombra senza interpreti.",
      "Apri la gerarchia nell’ispezione e segui i parenti: le famiglie di elementi hanno più confini dei sottotitoli.",
      "Il menu è allo stesso piano del mobile e ha chiesto un ascensore. Direi che abbiamo un problema di palazzo."
    ]
  },
  {
    "id": "react_chiavi_lista",
    "aliases": [
      "react key cambia ordine",
      "chiavi stabili react elenco",
      "stato lista react riga sbagliata",
      "react index come key problemi"
    ],
    "lines": [
      "Hai messo a ogni riga il numero della sedia. Quando sposti il pubblico, la sedia continua a chiamarsi Marco.",
      "La chiave dovrebbe appartenere all’elemento, non al suo turno presente davanti al bancone.",
      "Se cancella la riga sbagliata quando ordini, il componente si è trasferito lasciando lo stato al vecchio inquilino.",
      "Usa un identificatore stabile: è la tessera, non il foglio in cui segnano l’ordine d’arrivo.",
      "Mettere Math.random nella chiave è richiedere un cambio di identità a ogni clic. L’ufficio anagrafe ha già presentato ricorso.",
      "Il campo di testo prende il valore di quello accanto perché non gli hai detto chi era, solo dov’era.",
      "Prova il caso in cui inserisci una riga in testa: d’improvviso si ricordano tutti del curriculum dei vicini.",
      "Confronta l’identificatore nell’evento, nel modello e nella vista. Devono abitare allo stesso indirizzo.",
      "Un salvataggio che sbaglia riga una volta su cento ha ancora tutte le intenzioni di rifarlo al momento peggiore.",
      "La chiave nuova rimonta il componente vecchio. È utile quando vuoi resettare, non quando stai trasferendo il curriculum dell’utente.",
      "Non chiamare «a caso» ciò che segue con grande diligenza il numero sbagliato.",
      "Rimuovere l’avviso di chiave non regala al dato una carta d’identità.",
      "Se l’elenco non cambia mai, l’indice può sembrare un genio. È sempre facile fare il geografo sul proprio divano.",
      "Il componente ricordava bene. Eri tu che gli presentavi un’altra persona ogni volta.",
      "Quando ordini le persone per nome non rimetti a zero i loro carrelli: fallo presente anche al codice."
    ]
  },
  {
    "id": "react_chiusura_evento",
    "aliases": [
      "react stale closure",
      "callback react valore vecchio",
      "effetto react vecchio stato",
      "react timeout stato precedente"
    ],
    "lines": [
      "È partito con una copia del biglietto e torna a fine turno sostenendo che la riunione non è ancora iniziata.",
      "La funzione ha fotografato una versione del valore. Non ti ha promesso che la fotografia diventasse un video.",
      "Prova ad aggiornare due volte prima che parta il timer: è il modo civile di smentire un ottimista.",
      "Se dipende dallo stato precedente, fai esprimere l’aggiornamento come funzione. Qui i ricordi non sono un criterio contabile.",
      "Il listener è rimasto al lunedì dentro una pagina di venerdì. Capisco la fatica, ma non il risultato.",
      "Non aggiungere dipendenze in blocco finché l’avviso si spegne: prima decidi quando il lavoro deve ripartire.",
      "Un effetto vecchio che aggiorna uno stato nuovo è un pensionato che firma la busta del collega dopo l’uscita.",
      "Quando il componente muore, annulla quel timer. Il fantasma non aveva il diritto di cambiare la lista.",
      "Se ogni riga reagisce con il valore di una render precedente, non stai misurando la latenza: stai facendo storia.",
      "Riprogramma la lettura del valore attuale solo dove è necessario. Un intero ufficio non serve per girare una chiave.",
      "Per sapere se è la chiusura o l’ordine degli eventi, registra prima il valore acquisito e poi quello al momento dell’uso.",
      "La funzione è fedele al valore che le hai dato. Tu sei quello che le ha promesso un tempo verbale diverso.",
      "Il problema si nasconde se provi subito. Aspetta due modifiche, una pausa caffè e il suo momento di gloria.",
      "È una vecchia copia, non una previsione. Non dare al timer la responsabilità del futuro.",
      "La memoria delle funzioni è ottima: purtroppo hanno imparato l’orario quando l’orario era un altro."
    ]
  },
  {
    "id": "ts_stati_discriminati",
    "aliases": [
      "typescript discriminated union",
      "union discriminata typescript",
      "typescript switch esaustivo stati",
      "typescript controllo never switch"
    ],
    "lines": [
      "Scrivi nell’etichetta che cos’è il pacco. Non fare indovinare a TypeScript se la scatola contiene il successo o un errore.",
      "Se aggiungi un caso e il compilatore si lamenta in tre punti, il sistema ha appena risparmiato tre telefonate.",
      "La chiave «stato» deve distinguere i rami. Scriverci «qualcosa è successo» non è una strategia, è il verbale del mio turno.",
      "Usa proprietà diverse per stati diversi: il box di caricamento non dovrebbe fingere di avere un risultato.",
      "Un tipo creato da «booleano più otto campi facoltativi» è un condominio di casi impossibili.",
      "Never è il collega che ha sempre saputo che mancava una firma. Stavolta ti ferma prima che il modulo esca.",
      "Se il controllo esplicito sembra noioso, prova a debuggare uno stato con metà caricamento e un terzo di errore.",
      "Fai render per caso, non fare una riunione per capire se tre flag insieme vogliano dire «forse».",
      "L’errore non ha bisogno di un campo successo vuoto per sentirsi incluso.",
      "Un ramo che non dovrebbe mai capitare è un posto giusto per un controllo, non per un tappeto sotto cui girare la polvere.",
      "Metti il codice dello stato nel dato vero: l’interfaccia può leggere l’etichetta, non il pensiero del programmatore.",
      "La lista degli stati non è una poesia: se aggiungi un verso devi controllare le rime in cui entra.",
      "Fai una prova che costruisce ogni variante senza campi inutili. È quasi soddisfacente, quindi cerco di non guardarla.",
      "I tipi servono a far emergere l’eccezione quando costa poco. Altrimenti la scopre il cliente a fine mese.",
      "Un blocco default troppo permissivo affoga il messaggio più importante in quattro righe di rassegnazione."
    ]
  },
  {
    "id": "python_predefinito_mutabile",
    "aliases": [
      "python lista argomento predefinito",
      "parametro default mutabile python",
      "python lista default si accumula",
      "python dizionario default condiviso"
    ],
    "lines": [
      "Hai promesso una lista nuova a ogni chiamata. La funzione ne ha comprata una sola e la affitta a turno.",
      "Il default mutabile è una bacheca comune travestita da taccuino personale.",
      "Quella che sembrava la prima invocazione ha già firmato per le quattro chiamate precedenti.",
      "Usa un valore sentinella e crea il contenitore nel corpo. Il gruppo di lavoro condiviso non era nel preventivo.",
      "Il numero 0 non si ricorda di quando l’hai usato. La lista sì, e ha tenuto tutti gli allegati.",
      "Se il test passa in isolamento ma fallisce dopo quello accanto, chiedi all’argomento cos’ha fatto prima di entrare.",
      "Non confondere il default della firma con l’inizializzazione per ogni esecuzione. Uno apre il negozio, l’altra prende il numeretto.",
      "Sembra un effetto collaterale, in effetti l’argomento si è allargato fino all’ufficio accanto.",
      "L’ultimo chiamante ha trovato un contenitore con dentro il pranzo degli altri. Non era catering.",
      "Almeno c’è una funzione nel progetto che sa mantenere la memoria. Purtroppo dove non la volevi.",
      "Se il contenitore deve essere davvero condiviso, chiamalo con il suo nome. Evita la recita delle copie indipendenti.",
      "La lista predefinita è stata valutata all’ingresso, poi nessuno le ha mai chiesto di uscire.",
      "Un test con due chiamate consecutive vale più di una presentazione sull’immutabilità col logo in diagonale.",
      "L’oggetto in default non è un’istruzione «fanne uno»: è proprio quell’oggetto, con passato, parenti e scontrini.",
      "La lista in comune vuole un sindacato. Quella per singola chiamata vuole soltanto essere dichiarata bene."
    ]
  },
  {
    "id": "lockfile_lavoro",
    "aliases": [
      "lockfile npm modificato da solo",
      "npm ci lockfile diverge",
      "dipendenze exact lockfile",
      "differenza npm install e npm ci"
    ],
    "lines": [
      "Il manifest promette una fascia di età; il lockfile è l’elenco anagrafico di chi è entrato davvero.",
      "npm ci non rinegozia il menù, porta quello che avevi ordinato. Raro esempio di coerenza nella ristorazione informatica.",
      "Se rigeneri il lockfile con un altro ambiente, non chiamarlo «solo riformattazione» prima di leggere le versioni cambiate.",
      "Due progetti con le stesse dipendenze dichiarate possono avere colleghi diversi sotto il cofano. Il colloquio lo fa il risolutore.",
      "Lo scopo del lockfile è sentire «sul mio funziona» un po’ meno spesso; non eliminarlo per far funzionare il tuo.",
      "Se controlli soltanto la prima riga del diff, il resto delle dipendenze è già partito per un congresso.",
      "Allinea la versione del gestore, altrimenti farete aritmetica con tre orari di apertura diversi.",
      "Una dipendenza indiretta ha cambiato sedile. È quella che adesso occupa il posto del build.",
      "Prima di scambiare install e ci, chiediti se vuoi riprodurre lo stato o proporne un altro.",
      "La risoluzione ripetibile non è conservatorismo: è la possibilità di trovare il colpevole della novità.",
      "Quando il conflitto del lockfile è enorme, sciogli le ragioni, non la cartella intera al grido di «ricominciamo».",
      "Un aggiornamento automatico può essere utile. Un rollio di centododici transitive è comunque da verbale.",
      "Se il risultato del build è importante, anche il percorso per ricostruirlo deve essere nella stessa stanza.",
      "Il lockfile è l’unico documento che riesce a essere lungo e a ridurre le riunioni.",
      "Una versione esatta non vuol dire versione migliore. Vuol dire che stavolta almeno discutiamo della stessa."
    ]
  },
  {
    "id": "docker_uid_cartella",
    "aliases": [
      "docker permesso volume uid",
      "file docker scritti come root",
      "docker uid host permessi",
      "docker bind mount proprietario"
    ],
    "lines": [
      "Nel contenitore sei un signore. Fuori, il disco legge soltanto il numero di matricola.",
      "I file sono tuoi per il sentimento, non per il filesystem. Fate una verifica tra gli identificativi di utente.",
      "Non risolvere con permessi universali: stavi cercando una chiave, non volevi togliere tutte le porte.",
      "Il volume oltrepassa il confine del contenitore. Il proprietario dei file non si cambia la giacca all’incrocio.",
      "Se fai uscire i file come root poi li chiedi in prestito al tuo computer. Bell’accordo di lavoro.",
      "Prendi una directory di prova e controlla i proprietari prima di farci compilare tutto il progetto.",
      "Il nome dell’utente è un’etichetta; l’host si fida dei numeri. Il container ha portato un biglietto da visita.",
      "Un comando di correzione ricorsivo non è un saluto: prima misura quali cartelle attraversa.",
      "Non usare root solo perché in un ambiente temporaneo ha le chiavi. Le chiavi le appoggia anche sulla scrivania vera.",
      "La cartella del sorgente è condivisa: per la cache prova un volume separato, non rifare il notaio per ogni file.",
      "Il build ha lasciato una pila di carte col timbro sbagliato. La compilazione non equivaleva al passaggio di proprietà.",
      "Se da dentro puoi cancellare quello che fuori non puoi riscrivere, non incoraggiare il sistema a fare scambi.",
      "Cambiare utente nel Dockerfile è meglio che far stampare ogni giorno il permesso provvisorio al collega.",
      "Un contenitore con una mappa utenti diversa si presenta alla porta con un’identità organizzativa differente, non con una ragione in più.",
      "La differenza tra un montaggio e una copia è visibile soprattutto quando stai per toccare quello originale."
    ]
  },
  {
    "id": "subtitle_lettura_rapida",
    "aliases": [
      "sottotitoli videogiochi troppo veloci",
      "testi dialogo gioco spariscono",
      "sottotitoli gioco troppo brevi",
      "durata sottotitoli gameplay"
    ],
    "lines": [
      "Ho letto «stai attento al» e il boss ha già eseguito il resto della frase.",
      "Se il dialogo dura tre secondi, non occorre imporre tre secondi anche alla lettura. Non tutti leggono in doppiaggio accelerato.",
      "Le scritte passano più veloci del carrello in discesa. Il mio talento di lettura non ha il freno a mano.",
      "Un giornale di dialogo accessibile è utile: cita l’ultima battuta prima che la scena perda il testimone.",
      "Dagli una pausa minima per il testo. È una misura d’accessibilità, anche se il capo la scambia per un’aggiunta alla trama.",
      "In battaglia il giocatore guarda il nemico. Se la lore dura un lampo, la sta imparando per via subliminale.",
      "Restano i sottotitoli quando manca l’audio? O si è preso ferie pure il testo?",
      "Quando parla più di un personaggio, indica chi è senza affidarti soltanto al colore.",
      "Mettere le scritte in alto a destra e l’azione al centro è mandare il lettore a due riunioni allo stesso orario.",
      "Il contrasto resta buono sulla neve e nella caverna? Il paesaggio non ha firmato la tua palette.",
      "Se il pannello svanisce perché muovo il mouse, dovrei imparare a giocare immobilizzandomi.",
      "Permetti pausa e rilettura. Fuori dal gioco lo chiamano «parlare con un essere umano».",
      "Il sottotitolo non ci sta in due righe? Hai trovato una localizzazione inventata per le formiche.",
      "La lingua più lunga è un buon test prima di fissare la larghezza dei box in centimetri morali.",
      "Le tre battute delle guardie in coro compongono musica. Come informazione sono una rissa."
    ]
  },
  {
    "id": "stutter_compilazione_shader",
    "aliases": [
      "compilazione shader al primo avvio",
      "stutter per compilazione shader",
      "gioco scatta quando carica shader",
      "shader precompilati stuttering"
    ],
    "lines": [
      "I primi passi sono a scatti perché il gioco sta anche studiando da pittore. Avrebbe potuto farlo prima di aprire.",
      "Se scatta sempre la prima volta che entri, prova la seconda per separare i preparativi dall’effettiva fatica della scena.",
      "Una pausa esplicita di preparazione shader è meno misteriosa di venti mezzi secondi sparsi per la campagna.",
      "L’eroe sta saltando sulle piattaforme. La GPU, nel frattempo, passa al corso serale.",
      "I driver aggiornati possono invalidare una cache. La vecchia tessera non vale nel nuovo cinema.",
      "Impara a distinguere FPS medi e tempi dei singoli fotogrammi: l’auto va veloce, ma un semaforo resta rosso.",
      "Schiacciare tutto in un valore medio è il modo elegante di non parlare dell’unico blocco che ti ha fatto cadere.",
      "Se i filtri cambiano e si preparano nuove varianti, misura esattamente quando. Non dare la colpa al tramonto.",
      "Un avvio più lungo può far giocare meglio; il baratto ha senso solo se il giocatore sa di stare aspettando qualcosa.",
      "Salvare la cache cromatica non elimina i caricamenti ordinari. Non sono la stessa coda anche se entrambe hanno un cartello «attendere».",
      "Una volta scaldato il percorso, prova anche un’area mai visitata. Il bosco conosciuto non è un test del resto del mondo.",
      "Gli effetti in scena non devono improvvisare la propria ricetta durante la festa.",
      "Per un collaudo riproducibile, segna modello, versione e se la cache era vuota. «Il computer è grosso» non è una configurazione.",
      "Il primo botto ha fatto tre scatti. L’esplosione era unica, il reparto effetti non era convinto.",
      "Il gioco ha finito di disegnare la nebbia mentre l’utente imparava la pazienza. In ambedue i casi, investimento discutibile."
    ]
  },
  {
    "id": "coop_desync_sessione",
    "aliases": [
      "coop desync giocatori",
      "multiplayer cooperativo desincronizzato",
      "boss vivo solo per un giocatore coop",
      "azione diversa tra peer coop"
    ],
    "lines": [
      "Per uno è morto il boss; per l’altro ha appena firmato il contratto. Prima di votare, identificate lo stato autorevole.",
      "Due giocatori vedono un risultato diverso. Non è arte interattiva finché non decidono chi incassa il bottino.",
      "Prova la stessa scena con latenza simulata e azioni identificabili: altrimenti due ping e un giudizio morale sono l’unica prova.",
      "La desincronizzazione posa per la foto esattamente quando nessuno registra il numero dell’operazione.",
      "Se l’azione si ripete dopo una riconnessione, verifica il suo identificativo prima di assegnare doppie ricompense.",
      "Il personaggio è in due stanze solo perché la porta era lenta. Non chiamarla abilità speciale.",
      "Una conferma di ricezione non è una conferma di applicazione. Avvisare d’aver letto la domanda non è rispondere; te lo dice un esperto.",
      "Metti lato per lato tempi e versione dello stato. Così il panico trova finalmente una tabella con le colonne.",
      "I compagni stanno cooperando perfettamente per testimoniare versioni incompatibili.",
      "Il client può anticipare l’animazione. Non deve inventarsi un passato diverso quando arriva la verifica.",
      "Se la correzione ti riporta a due passi indietro, mostra qualcosa di comprensibile: un tappeto elastico non racconta la causa.",
      "Non salvare il primo risultato a caso per far tacere la differenza. È come scegliere la foto d’arrivo con un lancio di moneta.",
      "Un gioco non è più online solo perché lo chiami cooperativo; serve un accordo su cosa si è appena fatto.",
      "Quando manca un aggiornamento, ricostruisci da un punto certo. Indovinare la fine del combattimento fa bene solo ai pronostici.",
      "Il premio lo assegni una volta: il server non ha promesso il secondo round di gratitudine."
    ]
  },
  {
    "id": "gioco_boss_telegrafo",
    "aliases": [
      "boss pattern telegrafato",
      "leggibilità attacchi boss",
      "boss attacco non segnalato",
      "indicatore attacco boss videogiochi"
    ],
    "lines": [
      "Il boss ha alzato un sopracciglio e poi ha azzerato la squadra. Un’informazione utile solo agli oftalmologi.",
      "Un attacco leggibile ti lascia il tempo di sbagliare da solo. Non ti porta via anche quel merito.",
      "Se la nube viola vuol dire sia veleno sia protezione, qualcuno dovrà indossare gli occhiali del direttore creativo.",
      "L’area pericolosa non può comparire dopo il danno. A quel punto è il disegno allegato al referto.",
      "Testa l’animazione con il suono spento, poi con il colore poco percepibile. L’avversario non conosce le impostazioni del giocatore.",
      "La sfida è decidere in fretta, non sapere che il capo gruppo aveva ricevuto il copione sottobanco.",
      "Un buon preavviso sembra parte del boss. Uno cattivo sembra il tempo di caricamento di un’ingiustizia.",
      "Cambia i tempi se vuoi alzare la difficoltà. Non cancellare l’unico indizio come posticipo di una conferma.",
      "Il parallelo fra «ha ruotato la spada» e «ha aperto il menu» si capisce con più di un fotogramma.",
      "Se il pannello e l’animazione raccontano cose diverse, alla morte chiederò una seconda opinione.",
      "La telecamera non deve scegliere il muro quando al giocatore serve vedere la mano.",
      "Cinque scintille e un trambusto non sono un segnale se tutte le mosse ne fanno sette.",
      "I tester che conoscono il pattern non vedono il problema. Anche chi sa dov’è il caffè trova facile tutto l’ufficio.",
      "Quando si sbaglia, il giocatore dovrebbe poter dire «ho letto male», non «il gioco non ha scritto».",
      "Il boss può essere forte senza essere muto. La comunicazione non diminuisce il suo stipendio."
    ]
  },
  {
    "id": "speedrun_confronto_split",
    "aliases": [
      "speedrun confronto split",
      "timer speedrun segmenti",
      "split speedrun perso",
      "cronometrare checkpoint speedrun"
    ],
    "lines": [
      "Lo split è il tempo tra due porte. Il tuo litigio col cronometro è avvenuto nel corridoio.",
      "Se confronti tempi di gioco e tempo reale senza annotarlo, la classifica premia il miglior caricamento.",
      "Prima scrivi quando parte il timer. «Quando mi sento pronto» è correttissimo nella categoria degli ottimisti.",
      "Un segmento può essere andato bene anche se la partita è lenta. Tre corse sono scienza, una corsa è autobiografia.",
      "Non resettare il tempo della stanza perché hai sbagliato l’ingresso: sarebbe un record di montaggio.",
      "Il contatore fa il bravo finché qualcuno mette in pausa. A quel punto bisogna sapere quale tempo stai misurando.",
      "Il cronometro del gioco non sa quando hai iniziato a tremare. Registro questo limite a beneficio del mio ego.",
      "Un checkpoint mancato nella misurazione non è una scorciatoia. È una ricevuta con una data in meno.",
      "Prova la transizione doppia: un passaggio, un timbro. L’app non deve premiare il doppio tocco del cronometrista.",
      "Annotare la route conta. I numeri da soli descrivono anche una partita giocata su e giù dall’ascensore.",
      "Il miglior tempo teorico somma i migliori pezzi. Il giocatore vero deve farli tutti oggi e nello stesso organismo.",
      "Se la corsa usa un ripristino, dichiaralo nelle regole prima di parlare di record. Il contratto non è un suggerimento.",
      "Se dimentichi di fermare il timer, vince la tazza del caffè nel segmento «torna alla scrivania».",
      "Un indicatore verde non significa che il percorso è migliore: significa che il tuo passato oggi ha collaborato.",
      "Il cronometro non ha opinioni sullo stile. Io sì, ma le ho lasciate al checkpoint sbagliato."
    ]
  },
  {
    "id": "roguelike_salvataggio_sospeso",
    "aliases": [
      "roguelike salvataggio sospeso",
      "save and quit roguelike",
      "riprendere run roguelike",
      "roguelike conserva seed e turno"
    ],
    "lines": [
      "Un salvataggio di sospensione ti fa tornare al tavolo. Non ti regala una macchina del tempo da usare tra le carte.",
      "Se riapri e gli oggetti cambiano, non era un salvataggio: era un nuovo furto con lo stesso nome.",
      "Salva la posizione del generatore oltre al seed. Sennò ricominci la busta della fortuna dallo scontrino.",
      "Una sola continuazione non è un divieto di fare una pausa bagno. Anche l’eroe ha dei liquidi da gestire.",
      "Esegui la prova con un’inimicizia in corso, non quando il personaggio è immobile in camera ad aspettare il collaudo.",
      "Se la scrittura non è conclusa, non confermare l’uscita come se il mondo fosse stato archiviato. È un adattamento troppo libero del verbo salvare.",
      "Il giocatore ha chiuso tra un’animazione e l’effetto. Il salvataggio deve dire quale dei due è realmente successo.",
      "Un ripristino che raddoppia il bottino rende il tasto Esci più importante del boss.",
      "Non fare un checkpoint a sorpresa a metà di una scelta deliberatamente irreversibile. Ti ringrazieranno tutti quelli che volevano la lotteria.",
      "Applichi il consumo una volta sola. Nel dubbio salva un passo prima ben definito, non un rumore di passi.",
      "La prova più utile riapre e ripete una situazione identica su due copie. Guarda il risultato, non le prime due righe del log.",
      "Una partita sospesa resta partita. Una pagina con scritto «riprendi» non basta a mantenere in vita il personaggio.",
      "Metti in salvataggio anche l’ordine delle cose sul tavolo. Non basta sapere quanti tavoli c’erano.",
      "Se il mondo si ricrea «più o meno uguale», il tuo registro è la memoria di uno che ha detto «a me pareva».",
      "Quando decidi dove si può uscire, pensa al telefono che squilla. Non tutti gli avversari arrivano dal dungeon."
    ]
  },
  {
    "id": "gioco_comandi_rimappabili",
    "aliases": [
      "rimappare tasti gioco",
      "conflitto controllo rimappato",
      "binding comandi gioco accessibilita",
      "gioco rimappa stessa azione"
    ],
    "lines": [
      "Il gioco ti permette di cambiare tasto. Poi il tutorial continua a prometterti che quello vecchio è il destino.",
      "Se dici «qualsiasi tasto», prova anche quello che usi per chiudere. È lì che la libertà chiede il rimborso.",
      "Un conflitto tra due azioni va detto chiaro. Correre e buttare l’arma sono un abbinamento che richiede prudenza.",
      "Prima l’azione, poi il simbolo del tasto. Altrimenti sul gamepad il comando si firma con un nome di fantasia.",
      "Con un solo dito puoi anche giocare. Non possiamo chiedere al dito di premere quattro cose contemporaneamente.",
      "Le combinazioni devono poter essere provate senza perdere il menu da cui le stai configurando.",
      "Invertire lo stick non è un vezzo: per il giocatore il personaggio stava guardando nella direzione sbagliata.",
      "Quando cambi profilo, controlla cosa si conserva. Un ospite che accende il gioco non deve ereditare tutte le tue stranezze.",
      "Il valore di default serve soprattutto quando l’utente si perde. Lascia un modo raggiungibile per tornarci.",
      "Salvare una mappatura e poi dimenticare di usarla è il comportamento che il mio contratto mi chiede in ogni riunione.",
      "L’icona del tasto deve aggiornarsi nella schermata dove serve, non nel museo dei comandi originali.",
      "Le opzioni di accesso non hanno bisogno di una prova preliminare di acrobazia da tastiera.",
      "Un tasto difficile da raggiungere è un limite concreto, anche se nel layout è disegnato molto vicino.",
      "Se il gioco richiede una pressione prolungata, indica anche quanto e quando si può rilasciare.",
      "Metti i comandi chiari prima del primo combattimento. Il manuale non può correre dietro all’avatar."
    ]
  },
  {
    "id": "rust_due_prestiti",
    "aliases": [
      "rust prestito mutabile simultaneo",
      "due mutable borrow rust",
      "rust borrow checker due prestiti",
      "rust riferimento mutabile due volte"
    ],
    "lines": [
      "Il compilatore ha visto due mani sulla stessa penna. Il verbale non può avere due calligrafie insieme.",
      "Se devi modificare due parti indipendenti, mostra che sono davvero separate. «Le conosco» non è una dimostrazione di esclusività.",
      "Al borrow checker non interessa che l’intenzione fosse buona. Gli interessano le mani che stavano entrando nella stessa scatola.",
      "Chi alla fine scrive in quel campo? La domanda gli nasce spontanea prima ancora del carro funebre del test.",
      "Prova a rendere corto il primo prestito. Puoi riportare la matita, non è necessario tenerla fino a fine turno.",
      "Se cloni tutto a ogni avviso, alla festa porti tre torte solo perché non sai dove lasciare il coltello.",
      "Un bene prestato non è un bene sparito: è temporaneamente sotto la responsabilità di qualcuno.",
      "Il compilatore, si sa, è il sindacalista che ricorda al codice che «responsabilità condivisa» non significa due persone alla stessa leva.",
      "La vita del prestito spesso è più corta di quanto suggerisca il blocco; controlla l’ultimo uso, non l’ultima speranza.",
      "Il riferimento mutabile è un impegno esclusivo. Come la mia sedia quando c’è il cartello «torno subito».",
      "Fare un’aggiunta e poi leggere un prestito ancora vivo può dare fastidio per ottimi motivi.",
      "Prima identifica cosa stavi facendo insieme: spesso due operazioni italiane possono essere fatte in fila come all’ufficio postale.",
      "Non è una questione di quante variabili hai. Due nomi sulla porta possono aprire la stessa stanza.",
      "Il test non ti dirà nulla se nessuno dei due scrive. È in settimana intensa che il contratto mostra i denti.",
      "Non confondere accesso a due campi e accesso a due oggetti: il compilatore chiede chi copre quale piano."
    ]
  },
  {
    "id": "sql_null_confronto",
    "aliases": [
      "sql confronto null non funziona",
      "filtro sql uguale null",
      "sql not in contiene null",
      "sql logica a tre valori null"
    ],
    "lines": [
      "Il confronto ha risposto «sconosciuto». Tu eri già pronto a stampare «falso» su tutta la pratica.",
      "Un valore mancante non è un valore che vale niente. È la differenza tra un preventivo zero e nessun preventivo arrivato.",
      "Se cerchi mancanze, dichiaralo nella condizione. Il database non è obbligato a completare la frase.",
      "La parte più educativa di SQL è il terzo esito: non so. L’ho sempre sostenuto anche senza database.",
      "Se il NOT IN contiene null, non correre a correggere i dati alla cieca. Controlla prima cosa stai effettivamente chiedendo.",
      "Il filtro non ha trovato quello che non sai. Questa volta il compito dell’ignoto è stato eseguito con zelo.",
      "Quando il campo può essere assente, usa operatori pensati per distinguere quell’assenza. Così evita di dipendere dalla memoria del collega.",
      "La query ha prodotto zero righe. È una risposta valida a una domanda diversa da quella che credevi di fare.",
      "Prova una riga certa, una esclusa e una ignota. Due persone in regola non ti collaudano l’ufficio eccezioni.",
      "Mettere un valore di appoggio in COALESCE è una scelta semantica. Se scegli «0» potresti inventarti uno stipendio.",
      "I null nel report stanno lì per qualcosa: non possono tutti essere lavati via al grido di formattazione.",
      "Se la condizione è sconosciuta, viene esclusa dal filtro. Il paradosso è che adesso nessuno sa dove è andata.",
      "Non mettere in mano al segno di uguale un caso da istruttoria.",
      "Il database non ha preferenze su come rappresenti l’assenza. Sei tu che devi dichiarare che cosa significa.",
      "Il più utile dei tre casi non è quello che passa: è quello che nessuno aveva previsto di registrare."
    ]
  },
  {
    "id": "css_dialog_focus",
    "aliases": [
      "dialog perde focus tastiera",
      "modal focus ritorno pulsante",
      "tab esce dalla finestra modale",
      "dialog accessibile chiusura focus"
    ],
    "lines": [
      "Hai chiuso la finestra, ma il tab ha mantenuto la residenza nella stanza scomparsa.",
      "Il primo punto di focus è un invito, non un lancio di dadi su quale bottone l’utente premerà senza vedere.",
      "In chiusura restituisci il focus al comando che ha aperto il pannello. L’utente non era stato evacuato per sempre.",
      "Se tab può raggiungere il contenuto dietro la modale, hai una porta chiusa con otto passaggi laterali.",
      "Verifica sia tastiera che touch. La tastiera non teletrasporta il focus soltanto perché hai disegnato un overlay.",
      "Mostra la cornice del focus: il pulsante può essere molto tranquillo, il giocatore deve comunque sapere dove si trova.",
      "Quando un bottone scompare dopo la conferma, rimanda a un elemento sensato. Non far ricominciare il viaggio dall’inizio della pagina.",
      "Escape dovrebbe seguire la promessa della finestra, non il ricordo dell’ultima schermata che aveva un escape.",
      "Se il dialogo è piccolo ma contiene testo lungo, prova anche con zoom e caratteri grandi. La modestia non fa spazio.",
      "Il focus entra in un controllo disabilitato? Hai progettato una direzione senza destinazione.",
      "Per un’azione irreversibile non aprire direttamente sul pulsante di conferma al primo tocco. Lascia reale possibilità di ripensamento.",
      "L’intestazione annuncia il compito e il focus indica il primo passo. Se dicono cose diverse, il navigatore va in ciabatte.",
      "L’overlay può essere grazioso senza fare il guardiano. La gestione dei controlli è un mestiere distinto dallo sfondo semitrasparente.",
      "Un pannello chiuso non deve farsi chiamare dal tab. Non è reperibilità.",
      "Prova ad aprire una seconda finestra quando la prima è ancora lì. L’ordine di restituzione assomiglia a una pila, non a una tombola."
    ]
  },
  {
    "id": "chrome_audio_gesto",
    "aliases": [
      "autoplay audio clic browser",
      "audio non parte senza gesto",
      "audio context suspended browser",
      "avvio audio interazione utente"
    ],
    "lines": [
      "Il browser non vuole che un sito parli prima che ti sia seduto. Per una volta pensa come me.",
      "Aggancia l’avvio a un gesto chiaro, anziché farlo provenire da una divinazione col timer.",
      "Se l’audio resta sospeso, mostra un tasto per riattivarlo. Un’altoparlante tutto solo non spiega perché non suona.",
      "Prova la pagina da un profilo nuovo: il browser che ti conosce da anni può concederti cose che non concede a sua zia.",
      "Il clic è un permesso momentaneo, non un vitalizio musicale.",
      "Un saluto audio senza controllo del volume è l’equivalente di una riunione iniziata nella camera da letto.",
      "La promessa della riproduzione può essere rifiutata. Se la ignori, resta il problema e cambia solo la console.",
      "Una forma d’onda in movimento non dimostra che qualcuno stia udendo qualcosa. Anche le amministrazioni amano gli indicatori animati.",
      "Se torni da una scheda sospesa, verifica che il contesto audio sia ancora attivo. L’orchestra potrebbe essere a stipendio sospeso.",
      "Il primo tocco fa partire la partita e la voce? Metti in test esattamente il primo tocco, non il secondo che a te funziona.",
      "Il tasto muto deve rimanere raggiungibile senza l’aiuto dell’altoparlante.",
      "Per usare audio offline verifica che i file siano davvero disponibili, non che il bottone abbia fatto del suo meglio.",
      "Un rispetto perfetto della preferenza del volume comincia col ricordarsi che esiste una preferenza del volume.",
      "A volte l’unico risultato disponibile è il testo. Se è previsto, non chiedere al silenzio di fingersi un crash.",
      "Ho visto il browser negare l’autoplay. Finalmente una macchina che sa difendere la pausa."
    ]
  },
  {
    "id": "shell_uscita_reindirizzata",
    "aliases": [
      "shell stdout stderr separati",
      "terminale reindirizzamento log errori",
      "stderr non scritto nel file",
      "output comando due canali"
    ],
    "lines": [
      "Un comando parla su due canali. Tu stavi registrando il canale della pace.",
      "L’output dei dati non è il posto delle diagnosi. Mischiarli aiuta solo chi sperava in un CSV con emozioni.",
      "Redirigere tutto può essere utile per un resoconto, ma l’ordine dei reindirizzamenti non è ornamentale.",
      "Se il file è vuoto e il terminale urla, non è sparito l’errore: è passato dall’altra porta.",
      "Testa con un messaggio di successo e uno di errore nello stesso scenario. Il cronista saprà chi seguire.",
      "La stderr non è una misura del fallimento. Guarda il codice di uscita prima di eleggere ogni avviso a catastrofe.",
      "Distingui append da sovrascrittura. L’ufficio non ti rilascia un duplicato della storia cancellata.",
      "Lo script era talmente professionale che ha scritto la diagnosi nel file dei risultati. Nessuno aveva aperto il registro giusto.",
      "Prima di mandare un log a qualcuno, controlla cosa contiene. «È solo output» non è una classificazione.",
      "Un processo può produrre dati e una nota a margine. Non consegnare il margine al parser.",
      "Se mandi entrambi i canali a un file, mantieni i limiti della conservazione. Il diario della console non è un romanzo senza finale.",
      "La pipeline può nascondere l’esito del primo comando. Non affidare la relazione di incidente all’ultimo che ha parlato.",
      "Se ti serve un report stampabile, scrivilo come tale; un terminale con simboli di colore non era pensato per il protocollo.",
      "Quello che appare dopo un comando non è necessariamente quello che il programma chiamante riceverà.",
      "Una volta ho messo il mio entusiasmo su stdout. Quello vero era su stderr, con la dicitura «non pervenuto»."
    ]
  },
  {
    "id": "test_ora_finta",
    "aliases": [
      "test timer con clock finto",
      "fake timers promise microtask",
      "test orologio virtuale timeout",
      "timer test non avanza"
    ],
    "lines": [
      "L’orologio è avanzato di un’ora e la promessa non è partita. Era in un’altra coda.",
      "Un timer finto elimina l’attesa del test, non l’ordine degli eventi. È un tram più veloce, mica un teletrasporto.",
      "Se fai avanzare solo i secondi, controlla se quello che attendevi era in un compito asincrono distinto.",
      "Usa un orario controllato per le scadenze. Il lunedì vero è abbastanza imprevedibile da solo.",
      "Spegnere il tempo a metà test senza ripristinarlo è un disservizio che attraversa le suite come l’ora legale.",
      "Prova esattamente a scadenza, un istante prima e uno dopo. Il confine vuole tre testimoni.",
      "Non controllare direttamente una funzione interna se il comportamento dipende dal clic. A quel punto collaudi il timer, non l’azione.",
      "Le operazioni periodiche devono avere una fine. L’orologio finto ha già fatto abbastanza straordinari.",
      "Le date fissate e i millisecondi avanzati non sempre sono la stessa leva. Il calendario e il contachilometri hanno due nomi per un motivo.",
      "Se il test passa dopo un intero minuto reale, hai un ottimo timer e un pessimo test di timer.",
      "Il mock è affidabile soltanto per quello che simula. Non prendere un ticchettio per una prova di rete.",
      "Quando scegli un valore, annota il fuso se conta. Il test non deve decidere la data del compleanno in base alla macchina.",
      "Per un annullamento, avanza oltre il momento in cui il callback sarebbe partito. Altrimenti anche il bug si crede assolto.",
      "Il tempo si è fermato regolarmente. Ora vedi se si è fermato anche chi stava cercando di venderti un secondo risultato.",
      "Io chiedo sempre il tempo finto al lavoro. Purtroppo è reale quello che conteggiano."
    ]
  },
  {
    "id": "gioco_mod_ordine_carico",
    "aliases": [
      "ordine caricamento mod gioco",
      "mod gioco load order conflitto",
      "patch mod caricata prima",
      "mod sovrascrive altra mod"
    ],
    "lines": [
      "Due mod hanno modificato la stessa sedia. Il gioco ti consegna quella dell’ultimo arredatore.",
      "Il nome del pacchetto non dice che cosa vince nel load order. Guarda le sovrascritture, non le copertine.",
      "Una patch compatibile va caricata dopo ciò che corregge, altrimenti il foglio timbrato resta sotto quello sbagliato.",
      "Prova su una copia del salvataggio. La moda degli esperimenti irreversibili mi trova politicamente contrario.",
      "Disattiva l’ultima aggiunta e ripeti il passaggio esatto. Duecento mod insieme sono un parlamento, non un esperimento.",
      "Se due mod dipendono da versioni diverse della stessa base, cambiare ordine non le costringe ad amarsi.",
      "Annota il profilo che funzionava. Quando riapri fra un mese, le icone non ricordano la tua estate.",
      "Una modifica grafica può sembrare un sacchetto leggero fino a quando contiene anche i pesi del regolamento.",
      "Se dopo la patch il portone resta, guarda la dipendenza dichiarata: magari stavi riparando la versione del portone accanto.",
      "L’ordine di caricamento non è una lotteria. È la lista di chi ha diritto all’ultima parola.",
      "Controlla se l’autore consiglia un profilo nuovo. Il tuo salvataggio storico non dovrebbe essere il primo a provare una città ricostruita.",
      "Risolvere spegnendo metà dei gruppi può isolare il colpevole. Non dimenticare di dare un nome ai gruppi, altrimenti torna il mistero.",
      "La compatibilità non diventa vera per stanchezza. Anche una mod da venti righe deve incontrare la versione giusta.",
      "Un file presente non significa legge applicata. Chiedi al motore quale versione vede.",
      "Se la mod avesse una voce, direbbe «io qui ero arrivata prima». Le liste d’ordine servono a correggere i ricordi."
    ]
  },
  {
    "id": "coop_schermo_condiviso",
    "aliases": [
      "split screen cooperativo locale",
      "schermo diviso gioco leggibilita",
      "secondo giocatore split screen",
      "ui in coop locale dimezzata"
    ],
    "lines": [
      "La mappa in metà schermo non deve diventare la mappa di metà quest. Spostala tenendo intera l’informazione.",
      "In divano cooperativo i nomi devono essere leggibili da lontano. Non tutti abitano a venti centimetri dal pannello.",
      "La divisione verticale e quella orizzontale sacrificano superfici diverse. La UI deve saper cambiare elettrodomestico.",
      "Se il secondo giocatore entra al menu, rendi riconoscibile chi lo sta controllando. La stanza non è una tastiera condivisa.",
      "Due riquadri richiedono due viste. Misura il carico della seconda invece di ipotizzare un raddoppio perfetto.",
      "Il televisore ha spazio limitato. I vostri ego possono litigare fuori dai due rettangoli.",
      "Una pausa locale può fermare entrambi: dillo prima, così l’altro non confonde la cena con un blocco.",
      "La telecamera dovrebbe seguire il giocatore giusto, non il primo arrivato in famiglia.",
      "Se il personaggio due scompare ai bordi e la UI lo copre, il bug vi offre la cooperazione trascendentale.",
      "Un tutorial a voce unica può andare bene, se entrambi sanno a quale giocatore è diretto il comando.",
      "I controller non devono scambiarsi padrone dopo uno scollegamento. L’amicizia è una cosa, rubare il protagonista un’altra.",
      "Prova due utenti con preferenze diverse. La persona che vuole i caratteri grandi non deve convincere il padrone di casa.",
      "Il rumore dell’altro riquadro può distrarre quello che gioca qui. La regia audio ha più lavoro quando la stanza si divide.",
      "Se c’è un pannello segreto in un gioco da divano, attenzione a dove scegli di mostrarlo. Il televisore non conosce il pudore.",
      "Quando le risorse sono comuni, mostra che sono comuni. Per tutto il resto usate pure il litigio con etichette leggibili."
    ]
  },
  {
    "id": "gioco_inventario_peso",
    "aliases": [
      "inventario videogioco sovraccarico",
      "zaino gioco portata massima",
      "peso inventario blocca corsa",
      "ui oggetti pesanti gioco"
    ],
    "lines": [
      "L’eroe ha sette incudini nello zaino. Il motivo per cui non corre non è la mancanza di motivazione.",
      "Mostra quanto peserà raccogliere un oggetto prima di chiedere al giocatore di provarlo sul proprio morale.",
      "Un limite di peso chiaro può essere una scelta. Un limite che appare al cento e uno per cento è un cartello dietro il precipizio.",
      "Se cinque pergamene sono leggere ma la sesta blocca la fuga, visualizza il peso frazionario in un modo comprensibile.",
      "Lo zaino consente quaranta slot. Non comportarti come se quaranta slot e quaranta chili fossero colleghi intercambiabili.",
      "L’utente ha venduto un oggetto e il peso non cala. La torre di inventario sta contando anche il rimorso?",
      "Distingui gli oggetti equipaggiati dalle cose insolite che ti rimangono in tasca per ricordo.",
      "Una scelta difficile è «armatura o provviste». Una scelta scema è «carica tutta la spazzatura e torna a piedi».",
      "Controlla gli oggetti in pila: dieci pezzi non pesano come un pezzo con una lunga biografia.",
      "Se devi spostare gli oggetti al magazzino, permetti di farlo in modo pratico: quaranta conferme sono una pena alternativa.",
      "Non far reggere al giocatore la spesa in un menu mentre il mondo gli corre intorno senza avviso.",
      "La soglia di rallentamento merita un segnale che non sembri un malfunzionamento della levetta.",
      "Un compagno può portare una parte del carico, se il regolamento lo permette. Non presumere che tutti abbiano assunto un portabagagli.",
      "Il manager dell’inventario è quello che ti fa domandare perché hai raccolto undici sgabelli.",
      "Se mostri per primi gli oggetti più pesanti, l’utente individua il problema. Anche io nella vita seguo la tecnica «trova l’incudine»."
    ]
  },
  {
    "id": "pc_avvio_automatico",
    "aliases": [
      "programmi partono da soli all avvio",
      "disabilitare avvio automatico programma",
      "applicazioni login pc partono insieme",
      "troppi programmi alla partenza pc"
    ],
    "lines": [
      "Accendi il computer e cinque programmi ti hanno già convocato. Certo che impiega tanto a venirti incontro.",
      "Distingui il programma che vuoi usare e quello che vuole farsi trovare in piedi alla porta.",
      "Disattivare un avvio automatico non significa disinstallare. Non serve licenziare il collega per smettere di vederlo a colazione.",
      "Non togliere alla cieca strumenti necessari, servizi di sicurezza o funzioni d’accessibilità. L’ordine arriva dopo l’inventario.",
      "Misura prima a che punto il computer torna utilizzabile. La schermata del desktop non è la fine del caricamento.",
      "Se l’app si riapre per ripristino sessione, puoi cercarla nei programmi di avvio fino a confonderti con il calendario.",
      "Una cartella «all’avvio» non è l’unica strada per arrivare al login. Il sistema ha più portinerie.",
      "Il tempo di partenza è la somma di lavoro utile e colloqui d’accoglienza tra notifiche.",
      "Togli una cosa alla volta e riavvia. Cambiare tutto insieme è ottenere velocità senza sapere come tornare indietro.",
      "Il browser con diciannove schede vuole ripercorrere l’ultimo giorno lavorativo. Non è detto che tu debba accompagnarlo.",
      "Se il programma ti serve saltuariamente, fallo partire come si faceva una volta: quando lo chiedi.",
      "L’orario in cui compare l’icona non coincide sempre con l’orario in cui sta davvero facendo qualcosa.",
      "Quando trovi due servizi dello stesso strumento, controlla se entrambi sono necessari. Uno potrebbe essere soltanto il saluto.",
      "Avviare tutto subito è un modo moderno per trasformare ogni accensione in un lunedì.",
      "Alla mia partenza automatica ho chiesto di entrare dopo il caffè. Il computer ha già dimostrato più iniziativa di me."
    ]
  },
  {
    "id": "rotazione_log_gigante",
    "aliases": [
      "rotazione log disco pieno",
      "file log cresce senza limite",
      "logrotate file enorme",
      "log programma non ruota"
    ],
    "lines": [
      "Il programma non è ingrassato: sta tenendo un diario in ventidue volumi senza indice.",
      "Prima verifica chi tiene aperto il file. Spostare il quaderno non significa che abbia smesso di scriverci.",
      "Un buon limite di conservazione è un accordo. «Finché non scoppia il disco» è un affidamento al destino.",
      "Rallentare o cancellare i log senza capire l’origine può silenziare proprio la parte che spiega la crescita.",
      "Se ogni richiesta registra cento righe, la rotazione farà ginnastica per tutti. Il problema è anche la quantità alla fonte.",
      "Il log storico va custodito solo per il tempo necessario. «Tutto per sempre» non è una strategia, è l’archivio del sindaco eterno.",
      "Prova la rotazione col processo in esecuzione. Il file vuoto dopo lo stop non ha ancora dimostrato voglia di lavorare.",
      "Distingui i log per i servizi che generano più rumore. Un quaderno comune non rende assemblea ogni colpetto.",
      "Le copie compresse occupano meno, ma non per miracolo. Metti comunque un limite o diventerai collezionista di vuoti.",
      "L’errore che stampa sé stesso all’infinito è molto motivato. Non incoraggiamolo con una cartella più grande.",
      "Prima di ripulire i file, controlla il periodo di conservazione e cosa serve davvero per il problema attuale.",
      "La rotazione è automatica soltanto fino al giorno in cui un nome cambia. Falla incontrare almeno una volta con un nome cambiato.",
      "Se guardi solo l’orario, potresti ruotare il log in un turno senza attività. Prova anche al picco.",
      "Il cassiere non stampa una copia di ogni sospiro. Il tuo processo, al contrario, ha ricevuto un punto di stampa proprio.",
      "Un log che fa saturare il disco ha trovato un modo eccellente per diventare l’ultimo evento registrato."
    ]
  },
  {
    "id": "archivio_zip_cartella_nidificata",
    "aliases": [
      "zip doppia cartella radice",
      "estrazione zip cartella dentro cartella",
      "aprire zip index non trovato",
      "archivio zip struttura directory sbagliata"
    ],
    "lines": [
      "Dentro la cartella c’è una cartella con lo stesso nome. È burocrazia stratificata, non compressione ulteriore.",
      "Prima apri l’elenco dei file: puoi sapere dov’è l’ingresso senza spedire un’unità esplorativa ai sotterranei.",
      "Se il file iniziale è un livello più sotto, non spostarlo da solo: i suoi asset potrebbero avergli la casa accanto.",
      "L’archivio ha una radice; il programma che lo estrae può aggiungerne un’altra. Si sono messi d’accordo solo sul nome.",
      "Prova l’estrazione in una cartella nuova. Se la mescoli a una vecchia, fai una coabitazione di versioni prima ancora di capire la pianta.",
      "Controlla i percorsi relativi dopo l’estrazione, non soltanto l’esistenza dell’HTML. Sprecare una directory è meglio che perdere tutti gli stili.",
      "Il file chiamato Start, nella sottocartella chiamata Avanti, dentro quella chiamata Fine: il progetto ha potenzialità teatrali.",
      "Un archivio pensato per il doppio clic non dovrebbe richiedere un corso di speleologia.",
      "Il foglio README serve a indicare quale porta aprire, non a dare all’utente una poesia sui corridoi.",
      "Prima di inviare, estrai lo stesso pacchetto che hai appena preparato. La copia interna funzionante non è la stessa identità.",
      "Non confondere il gestore archivi con il browser. Un’anteprima di file non sempre esegue un’applicazione.",
      "Controlla che l’archivio contenga l’app e non soltanto le foto dell’app. L’icona del file non giura niente.",
      "Se la directory si chiama «finale» quattro volte, forse la versione è corretta e il packaging vuole attenzione.",
      "Uno ZIP con cartelle annidate può essere normale. Basta non fargli fare il tour prima di trovare il biglietto.",
      "Il file si apre senza stili se lo hai trascinato da solo sul desktop. Ha lasciato i vestiti nell’archivio."
    ]
  },
  {
    "id": "link_condivisione_scadente",
    "aliases": [
      "link condivisione scaduto",
      "invito documento scaduto",
      "collegamento accesso limitato scade",
      "link aperto chiede permesso"
    ],
    "lines": [
      "Un collegamento può essere valido per te e inutilizzabile per l’altro. La porta conosce il padrone di casa.",
      "Non cambiare tutti i permessi per sbloccare una persona. Verifica prima chi doveva entrare e con quale account.",
      "Se l’invito è scaduto, dirlo nel messaggio aiuta. «Non autorizzato» è troppo poetico per un orario.",
      "Il browser ha aperto il link usando l’account sbagliato. La festa è nel condominio accanto.",
      "Prima di condividere di nuovo controlla se ti serve una semplice vista o se stai davvero consegnando un potere di modifica.",
      "Quando una persona cambia profilo, il link non deve trasformarsi in un giuramento d’appartenenza.",
      "Una scadenza breve riduce il rischio e aumenta le telefonate. C’è un punto intermedio; non è il mio orario di chiusura.",
      "Il link ha raggiunto il destinatario. L’accesso non l’ha accompagnato perché non erano partiti dalla stessa scrivania.",
      "Scegli un modo semplice per mostrare come richiedere accesso, anziché far sembrare tutto un problema di copia e incolla.",
      "Se la stessa pagina ti sembra pubblica, aprila da una sessione non autenticata prima di offrirle il palco.",
      "I permessi di un file spostato possono dipendere dalla sua nuova cartella. I traslochi hanno effetti sul vicinato.",
      "Ti hanno chiesto il file. Non c’è nessuna clausola che ti obblighi a condividere anche l’albero genealogico delle cartelle.",
      "L’indirizzo sbagliato in un link non si risolve rendendolo meno privato. È sbagliato al chiuso e all’aperto.",
      "La frase «si apre a me» è metà misura e mezzo orgoglio. Serve la seconda metà della misura.",
      "Prima controlla che sia precisamente il documento giusto. Allargando l’accesso al documento sbagliato avresti risolto un problema nuovo."
    ]
  },
  {
    "id": "css_pinch_scroll",
    "aliases": [
      "touch action non fa zoom",
      "pagina non permette pinch zoom",
      "css touch action blocca scorrimento",
      "evento touch impedisce scroll"
    ],
    "lines": [
      "Hai bloccato tutti i gesti perché il pannello non scappasse. Adesso non scappa neanche l’utente che voleva soltanto ingrandire.",
      "Un’area interattiva può pretendere un gesto speciale, non tutti i gesti del quartiere.",
      "Se il dito parte sopra il pulsante, decidi come distingui il tap dallo scorrimento. Il pollice non legge la documentazione.",
      "Prova un telefono con una mano sola: i due simulatori del mouse non confermano le ambizioni del pollice.",
      "Se il browser può gestire lo zoom nativamente, non rubargli il mestiere salvo esigenza misurabile.",
      "I gesti di ritorno ai bordi meritano un test. Il tuo pannello non possiede le ultime tre colonne di pixel.",
      "Una mappa trascinabile deve fare pace con lo scroll attorno. Non occorre impedire al resto della pagina di respirare.",
      "L’evento di annullamento non è una rarità filosofica: il sistema può prendere il controllo del gesto.",
      "La pressione lunga considerata click ha appena aperto una porta mentre il dito cercava il corrimano.",
      "Il punto più difficile della UI è dove due gesti sembrano uguali per mezzo secondo. Non punire chi ha un dito reale.",
      "Un pannello che si ingrandisce male alla grandezza normale sarà interessantissimo per chi legge a duecento per cento.",
      "Se personalizzi il pinch, prova anche l’ingresso e l’uscita di un secondo dito. Le persone non vanno tutte a tempo.",
      "Fai in modo che lo scorrimento resti disponibile dai lati se il centro ha un controllo speciale. È una convivenza civile, non un trattato internazionale.",
      "Lo zoom dell’utente non è una deviazione grafica. Voleva vedere meglio, non denunciare il tuo progetto.",
      "Uno screenshot immobile non collauda i gesti. È timido esattamente nel punto in cui l’utente tocca."
    ]
  },
  {
    "id": "gioco_tutorial_softlock",
    "aliases": [
      "tutorial gioco bloccato",
      "tutorial non avanza dopo azione",
      "softlock tutorial gioco",
      "tutorial obbligatorio passaggio bloccato"
    ],
    "lines": [
      "Il tutorial chiede di aprire il menu, il menu si apre solo dopo il tutorial. Ottimo esercizio sull’infinito.",
      "Controlla se l’azione è stata fatta prima che l’istruzione comparisse. Il giocatore veloce non ha il dovere di aspettare la frase.",
      "Una lezione che non riconosce di aver insegnato qualcosa è un blocco, non una tradizione pedagogica.",
      "Fai in modo che si possa ripetere o saltare quando utile. Il personaggio non ha firmato per ripetere il corso perché sbadigliava.",
      "Il prossimo passo dovrebbe dire cosa manca. «Prosegui» è una pessima spiegazione se non puoi proseguire.",
      "Se rimappi i comandi, ricalcola l’istruzione. Il tutorial non deve fare lezioni di tastiera storica.",
      "Prova un giocatore che esegue i passaggi fuori ordine. È metà dei giocatori, e l’altra metà ha letto la guida.",
      "Riapri a metà del tutorial per verificare che la spiegazione non abbia perso l’oggetto della spiegazione.",
      "Per evitare il blocco, non confermare automaticamente ogni azione. Conferma quando hai davvero visto la condizione guadagnata.",
      "Se la tastiera non è presente, l’esercizio «premi F5» comincia male.",
      "La voce narrante può spiegare, ma non deve tenere in ostaggio il passaggio perché qualcuno ha tolto il volume.",
      "Quando l’utente fa l’azione opposta, mostrami la ripresa. È come rilasciare un modulo con correzione, non bruciare la fila.",
      "Un tutorial termina quando il giocatore può giocare, non quando il narratore finisce la presentazione.",
      "Se tutte le prove partono dal capitolo due, il bug del primo giorno rimane comodamente in ferie.",
      "La stessa azione può essere accettata da più dispositivi: il tutorial non dovrebbe educare a una sola macchina per abitudine."
    ]
  },
  {
    "id": "gioco_npc_frase_ricorrente",
    "aliases": [
      "npc ripete sempre stessa frase",
      "battute npc loop",
      "dialoghi npc si ripetono",
      "bark npc ogni passaggio"
    ],
    "lines": [
      "La guardia mi ha dato il buongiorno sedici volte. A un certo punto ho iniziato a chiederle un bollettino meteo.",
      "Metti un limite per incontro, anziché estrarre la stessa curiosità a ogni passo sullo stesso marciapiede.",
      "Se il giocatore è ancora nella zona, non trattare ogni movimento come un nuovo benvenuto.",
      "Le battute casuali senza memoria ripetono anche quelle che sembravano nate per essere eccezionali.",
      "Una buona frase ripetuta fino a nausea diventa la colonna sonora del parcheggio.",
      "Varia per situazione vera. Se la città brucia e il mercante si congratula per il bel tempo, una delle due cose non è stata informata.",
      "Ci sono posti in cui serve il silenzio. Non è contenuto mancante, è la possibilità di sentire quello che conta.",
      "La bacheca del personaggio può ricordare la battuta appena detta, senza immagazzinare tutta la vita del giocatore.",
      "Se il patrolling fa due passi avanti e uno indietro, il suo monologo non deve seguire la stessa coreografia.",
      "Dopo un evento importante, lascia passare un attimo prima che parta un commento su un paio di scarpe.",
      "Non sostituire una ripetizione con sei sinonimi dello stesso scherzo stanco. Il problema non aveva sei travestimenti.",
      "Se rimani fermo, il personaggio dovrebbe avere la facoltà di pensare che non vuoi un altro aneddoto.",
      "L’NPC ricorda il tuo titolo nobiliare e non il saluto di cinque secondi fa. La selezione della memoria è stata amministrativa.",
      "Per testare varietà fai tre giri nello stesso quartiere, non tre giri in città diverse.",
      "La conversazione giusta può tornare. La domanda è se ha un motivo per farlo adesso."
    ]
  },
  {
    "id": "gioco_audio_musica_dialoghi",
    "aliases": [
      "musica gioco copre dialoghi",
      "volume effetti voce videogiochi",
      "mixer livelli dialoghi gioco",
      "abbassare musica durante dialogo gioco"
    ],
    "lines": [
      "La musica è splendida; ha appena spiegato più cose del personaggio, anche se non aveva parole.",
      "Separare musica e voce nel menu è utile soltanto se toccare uno non muove anche l’altro per solidarietà.",
      "Il combattimento può essere rumoroso. Il comando importante non dovrebbe sfidare il tamburo a duello.",
      "Abbassa la musica durante le battute dove serve, poi ripristinala con calma. Non è un interruttore da ascensore.",
      "Prova con cuffie, altoparlanti e senza audio. L’utente non ha fatto il giuramento di fedeltà all’impianto del tuo studio.",
      "Se il narratore parte mentre suona un avviso, decidi se deve aspettare o fare spazio. Due discorsi simultanei non si sommano come dei numeri.",
      "Aggiungi testo leggibile a ciò che non vuoi far perdere. Non tutti hanno potuto alzare il volume.",
      "Il volume si dosa prima del picco, non dopo che l’utente si toglie le cuffie.",
      "Gira più spesso il controllo che rende disattivabili i suoni. È il test con meno rumore ma più valore.",
      "Una voce importante in frequenze simili alla musica si perde anche se il valore numerico è maggiore.",
      "Salva la preferenza e riprova dopo riapertura. Il giocatore non deve rinegoziare il silenzio a ogni partita.",
      "Il campanello di pericolo può essere discreto e distinto. Non deve cercare di vincere una gara con il motore.",
      "Se una scena è lineare e l’utente salta la battuta, cancella il vecchio audio: il passato non deve inseguire la schermata.",
      "Il menu annuncia un cambio, ma il gioco usa ancora il volume vecchio. Almeno la coerenza grafica ha fatto finta di esserci.",
      "La musichetta del vicino non batte la storia del personaggio. Di solito però vince lo stesso."
    ]
  },
  {
    "id": "chat_scroll_ancora",
    "aliases": [
      "scroll salta caricando messaggi precedenti",
      "posizione scroll chat paginata",
      "mantenere ancoraggio messaggi vecchi",
      "chat righe vecchie spostano lettura"
    ],
    "lines": [
      "Aggiungi roba in alto e la pagina crede di dover cominciare un’altra vita. Mantieni almeno il messaggio che stavi leggendo.",
      "Prima del caricamento appuntati quale riga è visibile e dove. Non basta dire al browser «mi raccomando».",
      "Se le immagini cambiano altezza dopo l’inserimento, anche la seconda scossa merita una prova.",
      "Prova con l’elenco in basso e a metà. Un unico caso di fondo pagina sistema soltanto la voglia di chi ha scritto il test.",
      "La chat non deve scattare al nuovo messaggio mentre stai leggendo quello di ieri: non è un inseguimento.",
      "Un indicatore di messaggi non letti permette di scegliere quando saltare. Usa la libertà dove fa risparmiare rabbia.",
      "Il pulsante «carica più vecchi» non dovrebbe riposizionare il dito su «cancella tutto». È un gesto, non una lotteria.",
      "Con zoom grande e caratteri diversi la stessa riga occupa un altro spazio. L’ancoraggio deve essere elastico più di un numero fisso.",
      "Se il vecchio messaggio è stato cancellato, cerca il vicino sensato e rendi chiaro cosa è cambiato.",
      "Non colmare una chat lunga caricando tutto in DOM. L’utente voleva leggere un paragrafo, non inaugurare un archivio.",
      "I nuovi messaggi possono entrare a bassa voce. Il loro lavoro non è strappare il libro di mano al lettore.",
      "Un aggiornamento si può preparare mentre scorri, a patto che non riordini tutto sotto al dito.",
      "Smetti di usare il numero di righe come misura perfetta dell’altezza. Ci sono punteggiature con uno spiccato senso della verticale.",
      "Esci dalla chat e torna: il fondo pagina va bene per iniziare, ma ricordare il punto di lettura può essere un gesto gentile.",
      "La pagina può dire «stai leggendo qui». Se invece ti spedisce ogni volta in cima è un ufficio postale con senso dell’umorismo."
    ]
  },
  {
    "id": "terminale_storia_comandi",
    "aliases": [
      "ricerca cronologia terminale",
      "bash history comando preciso",
      "cercare comando precedente terminale",
      "terminale richiamare vecchio comando"
    ],
    "lines": [
      "Il terminale si ricorda di più di noi due messi insieme. Non significa che tu debba fidarti di ogni cosa che ha visto.",
      "Esamina prima di premere Invio. Il comando di ieri potrebbe parlare del file che oggi non ti puoi permettere di toccare.",
      "Una ricerca nella cronologia è una lente, non l’autorizzazione a rieseguire. Il passato ha fatto errori molto convincenti.",
      "Se hai più sessioni, quello che ricorda una non è necessariamente quello che ha visto l’altra.",
      "Non scrivere segreti in una riga di comando da lasciare nella storia. Il diario del terminale non ha buone tende.",
      "Chiudi un test in una directory innocua prima di provare richiami dall’archivio. Gli esercizi non devono essere dimostrazioni distruttive.",
      "L’ultimo comando è spesso sbagliato. Da quello deriva metà del lavoro del prossimo.",
      "Le scorciatoie di ricerca variano con la shell. Controlla chi stai chiamando, anziché pretendere che parlino tutti come Bash.",
      "Se trovi il comando giusto ma eri nella cartella sbagliata, non hai trovato il comando giusto per il momento attuale.",
      "La storia sapeva il tuo obiettivo. Non sa che da allora è cambiato il nome della macchina.",
      "Può essere utile salvare una procedura riproducibile, invece di usare l’archivio privato di tentativi come documentazione.",
      "La riga sembra la gemella giusta. Controlla gli argomenti: in certi casi sono le uniche lettere che mantengono il progetto vivo.",
      "Il comando non parte finché non confermi. Non trattare conferma e navigazione come lo stesso tasto per impazienza.",
      "La cronologia non è una bacheca di buone idee. Io ci ho lasciato alcune prove della mia pigrizia.",
      "Se la tua storia è troppo rumorosa, impara a filtrarla: non è obbligatorio ascoltare una riunione intera per trovare la decisione."
    ]
  },
  {
    "id": "csv_campi_delimitatori",
    "aliases": [
      "csv campi con virgole dentro",
      "csv virgolette escape",
      "csv separatore dentro testo",
      "csv newline nel campo quotato"
    ],
    "lines": [
      "Un nome con la virgola non ha chiesto di essere distribuito su due colonne. Qualcuno ha amputato il campo in riunione.",
      "Dividere una riga su tutte le virgole funziona finché le virgole non conoscono una frase.",
      "Le virgolette nel dato non sono una punteggiatura casuale. Il parser deve sapere che cosa chiude e che cosa resta dentro.",
      "Un capo a metà campo non chiude necessariamente una riga. È un caso in cui anche andare a capo richiede consenso.",
      "Un errore di un solo campo può spostare il resto dell’importazione. Non correggere l’ultima colonna con un incantesimo.",
      "Prova un record vuoto tra due elementi veri: il vuoto ha diritto al suo posto in tabella.",
      "Il punto e virgola è comune in certi fogli localizzati. Non abituare il formato al tuo ufficio senza chiedergli dove viaggia.",
      "Verifica la codifica. Gli accenti strani possono essere il segnale di una lettura sbagliata, non una lingua nuova.",
      "Chi produce il CSV e chi lo importa devono concordare le stesse regole. È il raro caso in cui una riunione aiuta davvero.",
      "Un set di dati piccolo può ugualmente avere una virgola. Dare la colpa alle dimensioni è un ottimo modo per perdere mezz’ora.",
      "Importa e riesporta un esempio con virgolette, accenti e due righe. Le foto dell’interfaccia non preservano i campi.",
      "Una tabella che appare corretta fino alla riga con un indirizzo lungo è un rompicapo con biglietto premio per il parser.",
      "Non aggiungere o eliminare colonne come se fossero righe vuote: qualcuno potrebbe contarle per mestiere.",
      "Quando l’utente seleziona il separatore, fagli vedere l’anteprima prima di importare. Così la più grossa litigata resta un’anteprima.",
      "Occorre un parser per la grammatica del CSV. Non un colpo di forbici con la rispettabile impugnatura blu."
    ]
  }
];
 (root.GeremTopicPacks??=[]).push(...catalog);
})(globalThis);
