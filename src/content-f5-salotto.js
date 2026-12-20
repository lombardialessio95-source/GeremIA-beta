(function(g){
"use strict";
const topics=[
["quotidiano","frutta_troppo_matura",["frutta che matura tutta insieme","cosa fare con la frutta troppo matura","salvare frutta molto matura"],[
"Se è ancora sana, usala in composta, frullato o torta. Il fatto che sia poco fotogenica le ha soltanto accorciato il turno in vetrina.",
"Congela porzioni adatte a quello che cucinerai. Un blocco unico di banane sa conservare molto bene anche la tua indecisione.",
"Prima separa i frutti rovinati e controlla quelli vicini. Non trasformare il recupero in uno sport di resistenza.",
"Regala o cucina prima ciò che peggiora rapidamente. Le mele più stabili possono aspettare senza tirarti occhiate.",
"Compra una parte più acerba la prossima volta. È un modo pratico per chiedere ai frutti di non mettersi d'accordo."
]],
["quotidiano","pane_raffermo_scelta",["come usare pane raffermo","avanza pane duro cosa ci faccio","riutilizzare pane diventato secco"],[
"Se è asciutto ma ancora sano, crostini o pangrattato sono una seconda carriera rispettabile.",
"Non salvare il pane con muffa togliendo soltanto il punto visibile. In cucina «quasi tutto buono» non è una categoria utile.",
"Se lo userai a fette, affetta il pane fresco prima di congelarlo. Il blocco intero di domani potrebbe chiedere utensili che non possiedi.",
"Una zuppa può accoglierlo anche molto duro. Lascia che sia il brodo a fare lo sforzo che non vuoi far fare ai denti.",
"Non confondere raffermo e stantio per ogni ricetta. Alcuni ingredienti sono fuori uso, altri vanno solo promossi a crostino."
]],
["quotidiano","scarpe_pioggia_poltrona",["asciugare scarpe bagnate dalla pioggia","scarpe zuppe come le asciugo","come far asciugare scarpe bagnate senza rovinarle"],[
"Togli, se possibile, solette e lacci; lascia asciugare secondo il materiale. Il termosifone al massimo può deformare quello che volevi salvare.",
"Tampona senza maltrattare e cambia la carta assorbente se si inzuppa. Il tamponamento inerte smette presto di aiutare.",
"Non rimetterle nell'armadio prima che siano asciutte. L'odore di temporale non migliora al buio.",
"Se hai una sola coppia, prepara una alternativa per domani mentre asciuga. Il piede non ha formato opinioni positive sulle scarpe bagnate.",
"Non giudicare la suola toccando soltanto fuori. Una scarpa sa fare finta di sentirsi bene come una persona alla prima riunione del lunedì."
]],
["quotidiano","filtro_doccia_mani",["pulire rompigetto rubinetto intasato","acqua rubinetto spruzza storto","perché il getto del rubinetto è irregolare"],[
"Se il problema è un solo rubinetto, verifica rompigetto e calcare. Finché l'acqua esce un po' a destra, non serve accusare l'acquedotto.",
"Chiudi il rubinetto, segui le istruzioni del pezzo e non perdere la guarnizione. Quella piccola parte ha una grande opinione sulla tenuta.",
"Se la pressione cala ovunque, è una storia diversa da un filtro sporco. Conta i rubinetti prima di contare gli attrezzi.",
"Riapri lentamente dopo aver rimontato. Un pluviale domestico è scenografia che puoi saltare.",
"Se il pezzo è bloccato non forzarlo a caso; meglio chiedere aiuto prima di trasformare il lavabo in un lavoro a tempo pieno."
]],
["quotidiano","foto_inquadratura_vacanza",["migliorare foto delle vacanze senza filtri","come fare una bella foto a un paesaggio","fotografare paesaggio con telefono semplice"],[
"Scegli un elemento che guidi lo sguardo e tieni l'orizzonte dritto se non hai una ragione per inclinarlo.",
"Fa' un passo di lato e ricontrolla i bordi. Quella bottiglietta tagliata a metà sembra volersi prendere tutta la vacanza.",
"Una luce più morbida all'alba o verso sera può fare più di un filtro aggressivo. Vale anche per me quando devo sembrare riposato.",
"Non zoomare al massimo solo perché c'è un numero che lo consente. A volte prendere più scena racconta meglio che cos'era.",
"Scatta quello che vuoi ricordare, non soltanto una prova di presenza. Persino il caffè storto può avere una buona inquadratura."
]],
["quotidiano","piatto_pochi_ingredienti",["ho tre ingredienti come scelgo cosa cucinare","cucinare con un frigo quasi vuoto","come combino tre cose per una cena"],[
"Individua cosa fa da base, cosa dà consistenza e cosa porta sapore. Non è obbligatorio che gli ingredienti abbiano mai fatto conoscenza.",
"Con una base neutra aggiungi qualcosa di deciso, ma non tutto ciò che trovi. La cena deve finire nello stomaco, non in un referendum.",
"Se hai un ingrediente da usare presto, parti da quello. Il frigorifero non fa progetti quinquennali.",
"Non cercare una ricetta che contenga tutto esattamente: puoi scegliere anche un piatto e un contorno.",
"Scrivi cosa c'è prima di arrenderti. A volte l'unica cosa vuota è la tua voglia di cucinare, tema sul quale ti capisco."
]],
["relazioni","organizzare_passaggio",["chiedere un passaggio senza dare per scontato","come chiedere passaggio a un amico","devo chiedere a qualcuno di accompagnarmi"],[
"Specifica luogo, ora e quanto gli cambierebbe la strada. Dire «mi passi a prendere?» lascia il conto in sospeso.",
"Lascia la possibilità di dire no senza giustificarsi. Se la risposta è già obbligata non stai chiedendo un favore.",
"Se è un tragitto significativo, offri di partecipare alle spese o ricambiare in modo concreto.",
"Conferma i dettagli solo dopo il suo sì. Mandare direttamente la posizione è un modo elegante di non fare una domanda.",
"Non esigere un passaggio per dimostrare un'amicizia. Al massimo è una prova della viabilità."
]],
["relazioni","ospite_allergia_menu",["ospite con allergia come organizzo cena","chiedere allergie prima di una cena","un ospite mi ha detto che è allergico cosa faccio"],[
"Chiedi in anticipo cosa deve evitare e quali precauzioni servono. Togliere l'ingrediente a tavola non risolve ogni problema.",
"Non promettere assenza di contaminazioni se non puoi garantirla. Meglio un piano condiviso che una rassicurazione decorativa.",
"Conserva etichette e ingredienti disponibili, senza fare annunciare la sua situazione a tutta la sala.",
"Se non puoi gestirla in sicurezza, ditelo prima e trovate una soluzione. Il disagio di parlarne è più corto del rischio di indovinare.",
"Una cena accogliente è quella in cui tutti sanno qual è il piatto adatto senza dover fare detective."
]],
["relazioni","parlarsi_dopo_litigio",["scrivere dopo un litigio con un amico","come riaprire dialogo dopo discussione","riavvicinarmi dopo un litigio senza rifarlo"],[
"Comincia da una cosa precisa di cui vuoi parlare, non dal catalogo completo dei precedenti.",
"Chiedi se è un buon momento. Nemmeno una buona scusa è obbligata a presentarsi senza appuntamento.",
"Se è importante per te ricucire, dillo senza subordinare tutto a chi ha vinto il litigio.",
"Prima ripeti quello che hai capito dell'altro, poi correggi ciò che ti manca. L'ordine fa meno rumore del previsto.",
"Una conversazione può finire con una comprensione parziale. Non tutte le riparazioni si chiudono con una dichiarazione congiunta."
]],
["relazioni","messaggi_durante_uscita",["amico guarda sempre il cellulare quando usciamo","a cena tutti sul telefono","chiedere di tenere da parte il cellulare"],[
"Proponi di mettere via anche il tuo, per un tempo concreto. Dare un regolamento mentre guardi le notifiche suona poco credibile.",
"Chiedi se deve stare raggiungibile per qualcosa. Il telefono potrebbe essere un impegno reale, non un voto sulla serata.",
"Parla di ciò che vuoi fare insieme invece di stilare un'accusa sui minuti. Una cena non è solo il tempo fra due scorrimenti.",
"Se aspettate tutti un messaggio, concordate un momento per controllare. Nessuno deve fingere di non avere il telefono in tasca.",
"Metterlo a faccia in giù è un inizio. Sentirlo vibrare sotto la forchetta è il suo tentativo di negoziare."
]],
["relazioni","amicizia_distanza_ricorrenza",["come tenere amicizia vivendo lontano","amicizia a distanza non so quando scrivere","sentire un amico che vive lontano"],[
"Un piccolo rito realistico funziona meglio della promessa di sentirsi ogni sera. La vita di entrambi rimane in calendario.",
"Scrivigli anche quando non hai un aggiornamento monumentale. Una foto della strada può dire che ti è venuto in mente.",
"Se le chiamate si rimandano sempre, prova un formato che non richiede lo stesso minuto libero.",
"Non confrontare la frequenza con quando vivevate vicini. Adesso le occasioni non suonano al citofono da sole.",
"Fa' un piano di visita se ha senso, ma non mettere tutta l'amicizia nello stesso biglietto ferroviario."
]],
["relazioni","segreto_non_condiviso",["un amico mi chiede di dire un segreto di un altro","mi hanno confidato una cosa e me la chiedono","come non raccontare una confidenza di un amico"],[
"Puoi dire che non è tuo da raccontare senza confermare nemmeno che il dettaglio esista.",
"Non fare indovinelli su chi te l'ha detto. Una confidenza con tre indizi e un silenzio resta divulgata a metà.",
"Se qualcuno deve sapere per motivi seri, valuta il percorso appropriato con cura. Non partire dal gruppo dove tutti sono curiosi.",
"Se chi ti chiede insiste, ripeti il limite senza aggiungere materiale per buona educazione.",
"Puoi essere amico di entrambi senza diventare il servizio copie di uno dei due."
]],
["relazioni","prestare_attrezzo",["vicino chiede un attrezzo in prestito","prestare attrezzi senza perderli","come ricordare a un vicino di riportare attrezzo"],[
"Concorda una data semplice, specie se ti serve presto. Un attrezzo prestato tende a diventare parte dell'architettura altrui.",
"Spiega i vincoli di sicurezza dell'attrezzo o non prestarlo. La cortesia non si misura in dita salvate dopo.",
"Metti insieme eventuali accessori essenziali, senza dare per scontato che riconosca quale punta appartenga a cosa.",
"Se l'orario passa, chiedi senza sarcasmo pubblico. Puoi avere il trapano indietro senza organizzare un consiglio condominiale.",
"Se non vuoi prestarlo, puoi dirlo tranquillamente. Il vicino ti ha chiesto un attrezzo, non un voto di fiducia sulla sua famiglia."
]],
["lavoro","nuovo_collega_onboarding",["aiutare un collega nuovo a orientarsi","come accogliere collega al primo giorno","cosa mostrare a un nuovo collega"],[
"Dai prima accessi, persone di riferimento e un compito piccolo. Non serve fare ascoltare tutta la discografia aziendale.",
"Spiega quali canali usate per i casi comuni e quelli urgenti. Le sigle nella prima giornata sono poco più che rumore.",
"Mostra un esempio reale di lavoro finito. I criteri astratti diventano più chiari quando non devono indovinare quale file cercare.",
"Chiedi a fine giornata che cosa è rimasto oscuro. Se risponde «tutto bene» puoi proporre un caso concreto.",
"Evita una lista di divieti interminabile. È utile sapere dove sono le trappole, ma prima vorrei conoscere almeno la sedia."
]],
["lavoro","ultimo_minuto_turno",["collega chiede di coprire turno all ultimo","dire no a cambio di turno senza problemi","come decidere se posso coprire turno improvviso"],[
"Controlla se puoi farlo senza sacrificare un altro impegno. La spontaneità non cancella i problemi già in fila.",
"Se non puoi, rispondi presto con un no chiaro. È più utile di un forse che lascia tutti fermi fino alla chiusura.",
"Se puoi soltanto per una parte, dai orari esatti. Nessuno dovrebbe dover calcolare quando scomparirai.",
"Verifica gli accordi di lavoro e chi deve confermare il cambio. Un messaggio tra colleghi non aggiorna ogni calendario del mondo.",
"Non trasformare una disponibilità eccezionale in un sì permanente. Il fatto che tu riesca mercoledì non assolve tutti i mercoledì futuri."
]],
["lavoro","compito_ricevuto_per_sbaglio",["mi assegnano un compito del reparto sbagliato","mail con incarico che non mi compete","chiedere a chi tocca questo lavoro"],[
"Spiega dove sei utile e dove serve un altro responsabile. Una risposta chiara indirizza meglio di un rimbalzo elegante.",
"Se conosci il referente giusto, indicarlo è più utile di «non mi riguarda». Se non lo conosci, non estrarlo a sorte.",
"Controlla se l'assegnazione riguarda solo un pezzo o tutto. Di solito ci si litiga sopra prima di leggere la seconda riga.",
"Lascia traccia dell'assegnazione corretta se la cosa conta. Il compito non dovrebbe tornare fra tre giorni con la stessa lettera addosso.",
"Non partire subito in esecuzione per gentilezza se non hai competenze o permessi. La volontà da sola non compila le autorizzazioni."
]],
["lavoro","investigazione_regressione",["il lavoro di ieri oggi non funziona come capire","regressione dopo un piccolo cambiamento","come verificare cosa è cambiato ieri nel progetto"],[
"Confronta l'ultima versione che funzionava con la prima che fallisce, nelle stesse condizioni. Altrimenti la memoria fa il confronto truccato.",
"Guarda anche ambiente e dati, non soltanto codice. Il vicino può avere cambiato serratura senza modificare la tua chiave nel repository.",
"Registra il caso minimo prima di provare correzioni a caso. Riuscire a farlo sparire una volta non significa averlo capito.",
"Se hai più modifiche, isolale in modo riproducibile e non dar colpa alle linee che sembrano più brutte.",
"Scrivi un controllo che fallisca prima e passi dopo. La certezza di aver fatto un buon lavoro dipende anche da un bel fallimento iniziale."
]],
["lavoro","appunto_dopo_telefonata",["confermare accordo preso al telefono","come mandare conferma dopo una chiamata lavoro","scrivere riepilogo di telefonata con cliente"],[
"Dì che cosa avete concordato, chi fa cosa e quando. Il verbale non ha bisogno di imitare tutte le esitazioni.",
"Esplicita ciò che era soltanto una proposta. La telefonata può aver dato alla tua idea un entusiasmo che non era ancora un sì.",
"Mandalo presto, mentre entrambi ricordate il contesto. Dopo due settimane diventa un esercizio di archeologia.",
"Chiedi correzioni sui punti rilevanti e non sulle parole di contorno. Non stai trascrivendo una deposizione.",
"Non inventare una data per rendere bella la frase, se non l'avete concordata. Lascia proprio la domanda visibile."
]],
["lavoro","imprevisto_consegna_interruzione",["lavoro fermo perché mi manca una risposta","come segnalare blocco da dipendenza esterna","avanzamento bloccato in attesa di un input"],[
"Scrivi cosa manca, chi può sbloccarlo e che cosa stai facendo nel frattempo. «Siamo fermi» è solo metà del bollettino.",
"Se il blocco ha scadenza, metti l'ultima data utile prima che slitti la consegna. L'urgenza non diventa chiara per osmosi.",
"Separa ciò che puoi proseguire da ciò che rischia rifacimento. Non trasformare la produttività apparente in una seconda attesa.",
"Evita di inoltrare quattro volte la stessa discussione. Invia la domanda precisa a chi può rispondere.",
"Quando arriva l'input, conferma che il blocco è tolto. Il lavoro non dovrebbe continuare sospeso per affezione allo stato precedente."
]],
["sarcasmo","ottimo_borsa_latta",["fantastico la borsa della spesa si è rotta","che fortuna mi sono cadute tutte le bottiglie","ottimo ho bucato la busta della spesa davanti casa"],[
"Prima raccogli ciò che può creare pericolo, soprattutto vetro se ce n'è. Il resto non assegna voti di prontezza.",
"Se qualcosa perde, isolalo dal resto prima di rifare il pacco. Non serve una seconda busta con identico destino.",
"Hai scoperto appena in tempo la portata massima dichiarata solo dal rumore.",
"Distribuisci il peso su due manici invece di chiedere a una striscia di plastica di essere ottimista.",
"Il quartiere ha visto quello che hai comprato. Per fortuna quasi nessuno voleva conoscere la tua spesa con una presentazione così rumoreggiante."
]],
["sarcasmo","treno_quattro_annunci",["fantastico hanno cambiato il binario tre volte","che gioia treno cambia binario di nuovo","ottimo binario di partenza cambiato all ultimo"],[
"Verifica numero e destinazione sull'annuncio più recente. Il tuo allenamento sulle scale non obbliga il primo treno a essere quello giusto.",
"Lascia perdere le voci in gruppo se contraddicono il tabellone senza fonte. Ormai sapete camminare, scegliete almeno perché.",
"Non correre vicino al bordo. Una coincidenza mancata è un evento inferiore a quello di cui vorrebbero metterti in copertina.",
"Trattalo come un itinerario a piedi con una speranza ferroviaria in coda.",
"Il binario due era una proposta. Il cinque una bozza. Immagino che adesso discutano la versione definitiva."
]],
["sarcasmo","giacca_attaccapanni",["che fortuna ho dimenticato giacca al ristorante","fantastico tornato senza cappotto","ottimo il cappotto è rimasto al bar"],[
"Richiama prima di tornare e descrivi bene il capo. «Scuro, con tasche» vale per mezzo attaccapanni.",
"Se c'erano oggetti importanti, controlla cosa puoi sospendere o recuperare mentre il locale cerca.",
"Ti ha lasciato andare a casa prima di lui. Gli riconosco almeno un'indipendenza che i miei accessori non hanno.",
"Annota dove pensi d'averlo lasciato e a che ora. Al freddo tutti i ricordi cominciano a puntare verso la prima sedia.",
"Se lo ritrovi, prova a indossarlo quando esci la prossima volta. È la forma più economica di promemoria."
]],
["brevi","concordo_ma_aspetta",["sì ma aspetta in due parole","risposta breve per dire sì con riserva","accettare in modo cauto e breve"],[
"Sì, con calma.", "D'accordo, per ora.", "Possibile, vediamo.", "Quasi sì.", "Va bene, piano."
]],
["brevi","chiedere_due_opzioni",["chiedimi di scegliere in una frase breve","frase cortissima scegli fra due","come chiedere quale in due parole"],[
"Quale scegli?", "L'una o l'altra?", "Dimmi la prima.", "Metti un dito.", "Scegli il lato."
]]
];
(g.GeremTopicPacks??=[]).push(...topics.map(([category,id,aliases,lines])=>({id:"f5_"+id,category,aliases,lines})));
})(globalThis);
