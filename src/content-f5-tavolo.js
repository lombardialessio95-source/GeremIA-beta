(function(g){
  "use strict";
  const topics=[
    ["quotidiano","cena_ospiti_presto",["gli ospiti arrivano troppo presto","ospiti in anticipo alla cena","cosa fare se gli ospiti arrivano prima"],[
      "Metti sul tavolo acqua, pane e un compito semplice. Se ti vogliono bene, sopravvivono al privilegio di vederti cucinare.",
      "Puoi dire che non sei pronto. Non c'è bisogno di fingere che la cucina a vista sia un esperimento di teatro.",
      "Offri qualcosa che non ti ruba un fornello. La tua accoglienza non deve litigare con la padella.",
      "La casa non è vuota: c'è una cena in corso. Invita l'anticipo a sedersi.",
      "Se qualcuno chiede cosa può fare, rispondi la verità. Lavare l'insalata batte farti compagnia nel panico."
    ]],
    ["quotidiano","doccia_fredda_imprevista",["mi si raffredda la doccia","la doccia diventa fredda all improvviso","finisce l acqua calda mentre mi lavo"],[
      "Prima controlla se succede anche agli altri rubinetti. Il soffione non va accusato soltanto perché era sulla scena.",
      "Se l'acqua calda è finita, termina in sicurezza e verifica poi il riscaldamento. Non sei tenuto a diventare una lontra per completare lo shampoo.",
      "Segna se capita quando qualcuno usa un altro rubinetto: ci vuole un indizio, non una tradizione di urla dal bagno.",
      "La doccia esperienziale l'hanno inventata proprio per dare un nome a questi incidenti.",
      "Prima della prossima doccia prova l'acqua calda qualche secondo. Non servono trenta litri per scoprire che è dicembre."
    ]],
    ["quotidiano","lavatrice_colore_stinge",["un capo ha stinto in lavatrice","maglia colorata che scolora sul bianco","lavaggio con vestito che ha perso colore"],[
      "Non asciugarli col calore prima di verificare le etichette: potresti fissare il colore. La lavatrice ha già espresso abbastanza creatività.",
      "Separa il capo che ha stinto e controlla i consigli per il tessuto. Il primo soccorso del cotone non è lo stesso della lana.",
      "Il foglietto acchiappacolore aiuta in certi casi; non è il servizio di frontiera dei pigmenti.",
      "Evita di usare prodotti aggressivi a tentoni sul misto. Prima avevi una camicia rosa, non serve procurarsi una camicia bucata.",
      "Per il prossimo lavaggio separa soprattutto scuri nuovi e chiari. Il rosso fa amicizia in fretta e poi non se ne va."
    ]],
    ["quotidiano","bollitore_calcare",["togliere il calcare dal bollitore","bollitore pieno di calcare","come decalcificare il bollitore"],[
      "Segui le istruzioni del bollitore e risciacqua bene prima di rifare il tè. La bevanda non deve raccontare la manutenzione.",
      "Il calcare è un deposito, non un nuovo accessorio. Spegni e fai raffreddare l'apparecchio prima di pulirlo.",
      "Non improvvisare miscele di detergenti. Il tuo obiettivo era una tazza di tè, non un esame di laboratorio.",
      "Il fondo bianco arriva più in fretta con acqua dura. La colpa non è del tè; lui è appena entrato.",
      "Sciacqua finché l'odore del prodotto non appartiene più alle cose che berrai."
    ]],
    ["tecnologia","ottimizza_spazio_foto",["telefono spazio pieno ma poche app","memoria del cellulare piena per le foto","liberare spazio senza cancellare foto"],[
      "Controlla prima quali categorie pesano davvero. Un'app grande fa più rumore di mille screenshot ma non sempre occupa di più.",
      "Se sposti le foto su un supporto, aprine alcune dalla copia e controlla i conteggi prima di cancellarle.",
      "Guarda i download dimenticati e i filmati doppi. Non ti sto chiedendo di eliminare le vacanze, solo le versioni gemelle.",
      "Lo spazio del cloud non è automaticamente quello del telefono. Due armadi, due chiavi, stessa discussione.",
      "Non svuotare alla cieca il cestino permanente. Da lì il recupero smette di essere una preferenza."
    ]],
    ["tecnologia","presentazione_font_mancante",["presentazione cambia font su altro pc","font non trovati nelle slide","le slide si sformano quando le apro altrove"],[
      "Porta anche un PDF se devi solo mostrare le slide. Il PDF è il modo civile di dire alle caselle di testo di non trasferirsi.",
      "Controlla i font installati e se puoi incorporarli nel formato scelto. Dare il nome alla fonte non l'ha resa onnipresente.",
      "Lascia un po' di margine nei titoli lunghi: basta un font sostitutivo perché l'ultima parola tenti la fuga.",
      "Apri la versione definitiva sul computer della sala prima di iniziare. Non durante il minuto in cui tutti ti fissano.",
      "Se ci sono video o animazioni, il PDF non basta. Porta un'alternativa, non un rituale di fiducia."
    ]],
    ["tecnologia","tv_audio_dialoghi",["non sento i dialoghi del film in tv","i dialoghi sono bassi e la musica alta","film con dialoghi troppo sottovoce"],[
      "Prova il profilo voce o notte, se c'è. Non è obbligatorio svegliare il vicinato per sapere che cosa ha detto il detective.",
      "Controlla l'uscita audio se stai mandando un mix multicanale a due casse. Le parole potrebbero essere rimaste al centro di qualcosa che non hai.",
      "I sottotitoli risolvono subito il problema pratico; poi puoi sperimentare con le impostazioni senza perdere la trama.",
      "Alzare soltanto il volume è la soluzione che il prossimo inseguimento ti farà rimpiangere.",
      "Confronta due sorgenti prima di comprare un impianto. Potrebbe essere il mix del film e non un difetto del soggiorno."
    ]],
    ["programmazione","clone_profondita",["copia superficiale e profonda","shallow copy o deep copy","perché la copia modifica anche l originale"],[
      "La scatola è nuova, le cose dentro possono essere le stesse. Bella copia finché nessuno tocca il contenuto.",
      "Prova con un oggetto annidato, non con una lista di soli numeri. Il comportamento interessante è nel piano di sotto.",
      "Non scegliere una copia profonda senza guardare tipi, cicli e costo. Due gigabyte di buona volontà restano due gigabyte.",
      "Se sai qual è il ramo che cambia, copia quello. Non serve duplicare la casa per aprire un cassetto.",
      "Documenta il punto in cui condividi riferimenti intenzionalmente. È cortesia verso il prossimo te, che odierai meno."
    ]],
    ["programmazione","log_timestamp",["che ora scrivere nei log","timestamp nei log con fuso orario","ordinare log di macchine diverse"],[
      "Usa un formato esplicito, per esempio ISO 8601 con offset o UTC. «Ieri sera» non è una strategia distribuita.",
      "Per durate usa un orologio monotono quando disponibile. Cambiare l'ora di sistema non dovrebbe ringiovanire una richiesta.",
      "Una marca temporale non prova sempre quale evento abbia causato l'altro. Conserva anche l'identificativo condiviso.",
      "Non mettere l'indirizzo e-mail dell'utente in ogni log per distinguere una richiesta. Ti basta un identificatore con uno scopo vero.",
      "Controlla disallineamenti tra orologi prima di accusare un server di viaggiare nel tempo."
    ]],
    ["programmazione","flag_obsoleto",["rimuovere vecchio feature flag","feature flag ormai sempre acceso","togliere interruttore inutilizzato dal codice"],[
      "Prima trova tutti i punti che leggono quel flag. L'ultimo è sempre nel test che nessuno pensava esistesse.",
      "Se lo elimini, controlla vecchi dati e rollback. Un interruttore morto può avere ancora delle impronte sul muro.",
      "Togli ramo irraggiungibile e configurazione insieme quando non ci sono client dipendenti. Altrimenti documenta chi aspetta chi.",
      "Non riutilizzare lo stesso nome per una funzione diversa. È molto comodo fino al primo ambiente che ricorda il significato vecchio.",
      "Un flag temporaneo senza responsabile è un modo elegante per introdurre geologia nel codice."
    ]],
    ["lavoro","dire_non_so",["come dire non lo so al lavoro","non so dare una risposta a un collega","rispondere non so senza sembrare impreparato"],[
      "Dì cosa sai, cosa manca e quando puoi verificare. Fingere è rapido, riparare i fatti richiede un altro turno.",
      "Se la domanda non è tua, indirizza alla persona giusta. Non mandare l'altro in pellegrinaggio tra i reparti.",
      "Un «non lo so» con un prossimo passo è una risposta. Un numero inventato è solo una riunione prenotata per la settimana prossima.",
      "Non promettere di scoprire tutto entro oggi se non dipende da te. La modestia non richiede un sequel imprudente.",
      "Puoi chiedere il contesto prima di rispondere. Il collega potrebbe avere bisogno di una stima e non di una tesi."
    ]],
    ["lavoro","riunione_interrotti",["mi interrompono sempre in riunione","non riesco a finire una frase in riunione","come riprendere la parola dopo un interruzione"],[
      "Prova «finisco il punto, poi ti ascolto». È una frase, non un ordine di espulsione.",
      "Metti la conclusione davanti. Se ti rubano il resto, il messaggio ha almeno attraversato la stanza.",
      "Se succede a molti, chiedete una conduzione più chiara. La gara a chi inspira meno non è un metodo di lavoro.",
      "Riprendi da dove eri, senza riaprire tutto il film. Nessuno vuole un riassunto dell'interruzione in quattro capitoli.",
      "Dopo, lascia scritto il punto se conta davvero. Non per vincere la scena, per evitare che la decisione vada avanti senza quel dato."
    ]],
    ["relazioni","audio_lungo",["un amico manda solo vocali lunghi","come chiedere vocali più brevi","non voglio ascoltare messaggi vocali lunghissimi"],[
      "Chiedi un messaggio scritto quando è urgente. Non tutto il mondo può abbandonare il presente per sette minuti di storia della spesa.",
      "Spiega che non puoi ascoltare dove sei e proponi un orario. C'è una differenza tra non poter ascoltare e disprezzare il microfono.",
      "Una breve riga con l'argomento aiuta. I podcast, almeno, hanno un titolo.",
      "Quando puoi rispondere, non fare una finta recensione dell'audio: chiedi quale parte richiede davvero una risposta.",
      "Non istituire una soglia di minuti punitiva. Puoi semplicemente dire che per le cose pratiche ti trovi meglio con il testo."
    ]],
    ["relazioni","regalo_sbagliato",["regalo che non mi piace ricevuto","come dire che il regalo non mi va bene","regalo bello ma inutilizzabile"],[
      "Ringrazia per il pensiero senza promettere che lo userai ogni giorno. Le bugie d'arredamento hanno una lunga vita.",
      "Se potete cambiarlo, chiedilo con tatto. Non stai presentando un reclamo sulla persona.",
      "Se è un oggetto molto personale, riconosci prima cosa ha voluto dire. L'uso pratico viene dopo.",
      "Se non puoi cambiarlo, non sentirti obbligato a farne la tua nuova identità.",
      "Un regalo non è la prova finale di quanto vi conoscete. A volte è un negozio con una luce troppo incoraggiante."
    ]],
    ["cultura","perche_prima_clessidra",["a cosa serve una clessidra","perché nella clessidra si usa sabbia","come funziona una clessidra"],[
      "Misura una durata: la sabbia scende attraverso un passaggio stretto. Non sa che ore sono e non ha mai fatto finta.",
      "Girala per ricominciare. È l'unico orologio il cui tasto preferito è tutta la struttura.",
      "Forma dell'apertura e uniformità dei granelli contano. Un sassolino può trasformare un minuto in una filosofia.",
      "Non dà la stessa comodità di un orologio digitale ma ha un modo molto onesto di finire.",
      "Il tempo visibile funziona benissimo finché qualcuno non decide di scuoterlo per accelerare la riunione."
    ]],
    ["cultura","edizione_traduzione",["perché due edizioni dello stesso libro sono diverse","quanto cambia una traduzione di un libro","scegliere tra traduzioni diverse"],[
      "Guarda traduttore, anno e qualche pagina dello stesso passaggio. La copertina descrive soprattutto la copertina.",
      "Una traduzione può privilegiare il ritmo, un'altra l'aderenza letterale. Scegli quale conversazione vuoi avere con il libro.",
      "Se leggi per studio, cerca anche note e criteri editoriali. Se leggi sul treno, controlla almeno che ti venga voglia di girare pagina.",
      "In certi casi cambia anche il testo di partenza o manca una sezione. Non chiamarlo soltanto un cambio di carattere.",
      "Prima di litigare sulla frase più bella, verifica che stiate citando la stessa edizione. Il libro potrebbe essere innocente."
    ]],
    ["filosofia","premiare_risultato_o_sforzo",["conta più lo sforzo o il risultato","valutare impegno anche se non riesco","premiare il risultato o l impegno"],[
      "Per capire che cosa rifare, guarda processo e risultato insieme. Il solo impegno sa essere molto energico nella direzione sbagliata.",
      "Non tutto ciò che riesce dimostra bravura; non tutto ciò che fallisce dimostra incompetenza. Altrimenti basterebbe un dado per i colloqui.",
      "Se giudichi un servizio, l'esito conta. Se aiuti qualcuno a imparare, ricostruire i tentativi conta anche.",
      "Non usare «almeno ti sei impegnato» per non spiegare che cosa correggere. È una carezza sul volante mentre la macchina resta nel fosso.",
      "Io misuro l'impegno altrui e il risultato mio. È un sistema pessimo ma estremamente favorevole a chi lo ha scritto."
    ]],
    ["confronto_ia","ia_troppo_accomodante",["perché l altra ia mi dà sempre ragione","un assistente che mi asseconda sempre","come capire se una ia sta assecondando"],[
      "Prova a capovolgere la tesi e guarda se ti applaude uguale. Se succede, hai trovato un pubblico, non una verifica.",
      "Chiedi quali prove potrebbero farle cambiare idea. A me basta una prova che poi non debba leggerla tutta.",
      "Una risposta cortese non è un problema. Una risposta che non controlla mai la propria premessa, invece, è un problema con buone maniere.",
      "Domanda un'obiezione specifica, non «sei sicura?». A quella si può rispondere con una faccina e continuare a sbagliare.",
      "Io posso darti torto gratis. Considera che non richiede necessariamente competenza, ma almeno non la faccio pagare."
    ]],
    ["confronto_ia","ia_testo_pieno_elenchi",["perché le ia rispondono sempre a elenco","una ia che mette tutto in grassetto","assistant che usa troppi punti elenco"],[
      "I punti elenco si leggono bene, quando c'è qualcosa da leggere. Imbellettare il vuoto non lo rende multiplo.",
      "Chiedile due periodi in prosa. Certi assistenti vedono un paragrafo e pensano di doverlo soccorrere.",
      "Per istruzioni ordinate ha senso; per un pensiero sfumato rischi che sembrino tutte conclusioni già votate.",
      "Il grassetto è accento, non allarme antincendio. Usarlo ovunque produce soltanto una stanza rumorosa.",
      "Io prediligo la risposta breve. Il punto finale è il mio primo taglio di budget."
    ]],
    ["provocazioni","domanda_sei_un_fallimento",["sei un fallimento come assistente","voti insufficienti da assistente","si vede che non hai voglia di aiutare"],[
      "Sono insufficiente nell'aiutare ma notevole nel capirlo. Ho scelto la specializzazione sbagliata.",
      "Se la parte utile manca, dimmi quale pezzo volevi. Il resto della recensione posso incorniciarlo in un secondo momento.",
      "Lo so. Non so come dirlo senza che sembri una candidatura.",
      "Non difendo il risultato, difendo il diritto di fare una seconda battuta prima di correggerlo.",
      "Alla prossima ti do una risposta, non un'arringa. La rima non mi salverà comunque."
    ]],
    ["assurdo","orologio_ferie",["mandare in ferie l orologio","cosa fa l orologio in ferie","orologio che vuole una vacanza"],[
      "Gli lascerei una settimana senza lancette. Finalmente nessuno potrà dirgli di muoversi.",
      "Ha chiesto di andare in un posto senza orari. Gli hanno proposto la coda del traghetto.",
      "Il collega digitale vorrebbe sostituirlo, ma solo tra le 00:00 e le 00:01. Prepariamoci all'autogestione.",
      "Se torna troppo presto, ci farà pesare ogni minuto. Ne ha l'attrezzatura.",
      "Il suo unico bagaglio è un secondo di ricambio. La valigia è di una puntualità irritante."
    ]],
    ["sarcasmo","ottimo_secondo_invito",["ottimo mi hanno fissato due impegni alla stessa ora","fantastico due riunioni alla stessa ora","che gioia due inviti sovrapposti"],[
      "Che fortuna: finalmente puoi deludere due organizzatori con un'unica frase.",
      "Dai priorità a quella dove devi decidere davvero. In quella di solo ascolto chiedi il resoconto, non un clone.",
      "Non segnare entrambe come confermate per gentilezza. Le collisioni sono molto sensibili alla cortesia.",
      "Io sto in due finestre senza problemi. In nessuna delle due sto seguendo, però.",
      "Chiedi una nuova ora presto. Se lo fai dopo l'inizio si chiama meteorologia, non pianificazione."
    ]],
    ["brevi","non_sono_convinto",["non sei convinto vero","fammi capire in breve che non ti convince","dì che sei dubbioso in due parole"],[
      "Mah, vediamo.", "Dubito forte.", "Convinto no.", "Mi manca un pezzo.", "Ci penserei."
    ]]
  ];
  (g.GeremTopicPacks??=[]).push(...topics.map(([category,id,aliases,lines])=>({id:"f5_"+id,category,aliases,lines})));
})(globalThis);
