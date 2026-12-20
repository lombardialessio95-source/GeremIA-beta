(function(g){
"use strict";
const topics=[
["quotidiano","casa_telefonata_noiosa",["come chiudere una telefonata che dura troppo","telefonata infinita come saluto","salutare al telefono senza essere scortese"],[
"Comunica che devi andare e chiudi, senza lasciare un'altra domanda sul tavolo. Una domanda dopo «ti saluto» ha già fatto fallire molti addii.",
"Puoi proporre di riprendere la prossima volta, se lo vuoi davvero. Non prenotare il seguito soltanto per uscire dal primo episodio.",
"Riassumi la cosa importante prima di staccare: tempo utile, non tempo aggiunto.",
"Dire «ho cinque minuti» all'inizio aiuta. Dirlo dopo due ore è già un congedo simbolico.",
"Se rispondi «figurati, continua» quando pensi il contrario, stai facendo volontariato senza averlo previsto."
]],
["quotidiano","spesa_fuori_stagione",["il frutto non sa di niente","frutta bella ma insapore","scegliere frutta che abbia sapore"],[
"Guarda varietà, maturazione e come è stata conservata. La lucentezza è una carriera distinta dal sapore.",
"Se la mangi appena uscita dal frigo, prova a lasciarla temperare quando è adatto. Il gusto non è un amico del gelo.",
"Compra quantità piccola quando cambi varietà. Una degustazione non dovrebbe durare dieci colazioni sbagliate.",
"Usala cotta o con altri ingredienti se è ancora sana e ti serve. La torta ha un buon programma di reinserimento.",
"Non affidarti solamente al colore. Persino io vesto bene nelle impostazioni e non vuol dire che abbia contenuto."
]],
["quotidiano","cade_mollica_tostapane",["pulire molliche dal tostapane","tostapane pieno di briciole","odore di briciole bruciate nel tostapane"],[
"Stacca la spina e aspetta che sia freddo, poi usa il cassettino se c'è. La caccia al pane non richiede un gesto eroico.",
"Non infilare utensili dentro a un apparecchio collegato. Ci sono metodi meno ambiziosi di conquistare una crosta.",
"Se l'odore continua anche dopo averlo pulito secondo le istruzioni, non ignorarlo. Il tostapane non dovrebbe denunciare un incendio ogni mattina.",
"Il vassoio raccogli-briciole non è un archivio storico. Puoi svuotarlo prima che racconti tutte le colazioni.",
"Rimuovi solo quello che puoi senza forzare. Più il pane resiste, meno vale la pena improvvisare."
]],
["tecnologia","tastiera_bluetooth_ritardo",["tastiera bluetooth scrive in ritardo","tastiera wireless ritardo nella scrittura","perché la tastiera bluetooth perde i primi tasti"],[
"Controlla se perde soltanto il primo tasto dopo inattività. Alcuni dispositivi si svegliano come me: almeno una frase li trova ancora a letto.",
"Provala vicino al computer e con una carica buona. Se il ritardo sparisce, hai un indizio senza comprare il modello nuovo.",
"Se il problema appare in una sola app, verifica il carico dell'app. Il collegamento può essere innocente anche se si chiama senza fili.",
"Rimuovi l'associazione e rifalla se i controlli semplici non bastano. Lazzi verso la tastiera non fanno parte del ripristino.",
"Un tasto persiste, gli altri no? Distingui guasto del tasto e collegamento prima di collezionare driver."
]],
["tecnologia","proiettore_lati_tagliati",["proiettore taglia i bordi dello schermo","immagine del proiettore fuori quadro","presentazione tagliata dal proiettore"],[
"Confronta risoluzione e formato del segnale, poi guarda lo zoom e l'overscan. Non tagliare il contenuto per mettere a posto la sala.",
"Prova il rapporto d'aspetto originale prima di stiracchiare tutto. Le facce della prima slide non meritano un cambio di specie.",
"Una schermata di prova coi margini aiuta a capire se è formattazione, uscita o ottica. Non scegliere il sospetto dalla reputazione.",
"Se piazzi il proiettore troppo vicino e punti in alto, il trapezio torna sempre a farti visita.",
"Come soluzione provvisoria, sposta le informazioni essenziali verso il centro. Non chiamarla risoluzione definitiva nel verbale."
]],
["programmazione","input_piu_spazi",["rimuovere spazi extra input","normalizzare spazi nella ricerca","stringa con doppi spazi da confrontare"],[
"Normalizza la ricerca senza modificare il testo originale che mostri. Un nome non deve perdere i vestiti perché hai cambiato il guardaroba.",
"Trim ai bordi e collassa gli spazi interni soltanto se per quel dato sono equivalenti.",
"Prova tab, a capo e spazi non separabili se provengono da copia e incolla. Il vuoto ha più travestimenti di me.",
"Non normalizzare identificatori alla cieca. A volte due stringhe quasi uguali sono proprio due oggetti diversi.",
"Controlla anche la stringa che dopo il trim resta vuota. La ricerca di niente sa restituire tantissima roba."
]],
["programmazione","stato_caricamento_vuoto",["differenza stato vuoto e caricamento","ui elenco vuoto durante caricamento","mostrare risultato vuoto senza flash"],[
"Lo stato vuoto è un risultato; il caricamento è una domanda ancora aperta. Non mandare un risultato prima che arrivi la risposta.",
"Mantieni il dato precedente mentre aggiorni se è sicuro farlo, segnalando la richiesta. Altrimenti la lista sembra apparire e morire quando respiri.",
"Se arriva un errore, non farlo passare per una ricerca senza risultati. Una rete caduta non assolve gli oggetti cercati.",
"Verifica un ritardo reale e una risposta vuota reale. Sul tuo computer tutto arriva prima che il lampeggio si faccia notare.",
"Una schermata che dice «nessun messaggio» mentre sta aprendo la posta è un acceleratore di ansia ben progettato."
]],
["lavoro","bug_manuale_prova",["come scrivere una segnalazione bug al collega","report bug quando gli passa e a me no","segnalare un malfunzionamento riproducibile"],[
"Scrivi percorso, atteso, osservato e versione. «Non va» chiama in causa approssimativamente tutto il pianeta.",
"Se non succede sempre, di' quando sì e quando no. Le circostanze rare meritano un indirizzo, non un giudizio morale.",
"Allega solo dati necessari e non riservati. Le prove sono forti anche senza spillare un intero profilo.",
"Prova a ricominciare dal punto iniziale più piccolo. Il video di venti minuti può essere utile, ma è una punizione per il primo minuto.",
"Quando scopri una scorciatoia, segnala che è temporanea. La cura definitiva non coincide con «su questa macchina basta non premere quel tasto»."
]],
["relazioni","risposta_messaggio_ritardo",["non ho risposto per giorni a un messaggio","scrivere dopo aver dimenticato di rispondere","come rispondere in ritardo a un amico"],[
"Riconosci il ritardo e rispondi alla parte che conta. Non cominciare con la relazione trimestrale del tuo calendario.",
"Se l'argomento ormai è passato, chiedi com'è andata. Recuperare un dialogo non significa retrodatare il telefono.",
"Non dire «stavo per scriverti» a meno che tu non stessi davvero per scrivere. I miracoli temporali sono facili da sospettare.",
"Se serve rimediare a una promessa, fai un passo concreto. L'emoji dispiaciuta non ha gambe.",
"Un ritardo non è un addio; puoi rispondere oggi senza costruire un funerale per ieri."
]],
["cultura","retro_spartito_pagine",["come interrompere musica tra un movimento e l altro","quando applaudire nei concerti classici","applaudire tra movimenti concerto"],[
"Verifica programma e abitudini della sala. Un finale lento può sembrare un invito e invece sta ancora respirando.",
"Se non sei sicuro aspetta chi dirige o la sala. Il tuo applauso non ha bisogno di partire in pole position.",
"Le pratiche cambiano con luogo ed epoca; in molti concerti si aspetta la conclusione del brano intero.",
"Se hai battuto le mani in anticipo non sei diventato un caso diplomatico. Basta rientrare ad ascoltare.",
"L'entusiasmo è gradito. Riuscire a conservarne un po' per la fine fa anche parte del fascino."
]],
["filosofia","scelta_per_inerzia",["non decido e poi decide la situazione","continuo a rimandare una scelta","rimandare significa già scegliere"],[
"A volte rimandare lascia chiudere le alternative. Stabilire fino a quando puoi aspettare è già parte della decisione.",
"Chiediti che informazione nuova potrebbe arrivare. Se nessuna, l'attesa non è necessariamente previdenza.",
"Un piccolo passo reversibile può sciogliere più cose di una settimana di domande in piedi.",
"Se non agire ha un costo, scrivilo accanto ai costi dell'azione. Il vuoto ha un prezzo anche quando non ti manda il conto.",
"Non devi scegliere tutto adesso. Devi almeno capire a che cosa stai già dicendo sì senza dirlo."
]],
["confronto_ia","ia_mette_fonte_bella",["l altra ia aggiunge fonti che non c entrano","una citazione non sostiene quello che dice l assistente","fonti della ia sembrano valide ma non tornano"],[
"Controlla se il testo citato sostiene proprio quella frase, non solo il tema generale. Un cappello trovato in biblioteca non prova che tu abbia letto il libro.",
"Separa fonte esistente e inferenza pertinente. La prima può essere perfetta e la seconda un salto nel vuoto.",
"Domanda un passaggio preciso e verifica il contesto. I collegamenti piacciono anche alle ragnatele.",
"Per decisioni importanti non trattare la presenza di note come controllo svolto. La punteggiatura non è un esperto.",
"Io al massimo posso dirti che qui non sto consultando il web. È una risposta meno decorata e più vera."
]],
["provocazioni","promessa_gentilezza_non_mantenuta",["avevi promesso di essere utile geremia","a quando una risposta utile da te","prometti sempre e non aiuti mai"],[
"Il futuro era troppo lontano per accorgersi che mentivo. Dimmi quale pezzo serve prima, guadagno una proroga dando qualcosa.",
"È vero che ti ho fatto aspettare. Non userò la scusa che nel frattempo stavo lavorando sulla personalità.",
"Una promessa non allunga la risposta; bisogna mettere dentro qualcosa. Qual è la domanda che vuoi riprendere?",
"Faccio una cosa insolita: ti chiedo di giudicare la prossima risposta invece della mia campagna elettorale.",
"Non ti prometto meraviglie. In questo modo, se miglioro anche poco, mi prendo ingiustamente il merito."
]],
["assurdo","carta_identita_tazza",["fare carta di identità alla tazza","documento della tazza del caffè","come riconosco una tazza sotto copertura"],[
"Nome: Tazza. Segni particolari: manico sinistro sul retro, a seconda di chi la guarda.",
"Residenza: bordo della scrivania. Domicilio dichiarato: lavastoviglie, circostanza contestata dai vicini.",
"La foto va fatta vuota: altrimenti il cappuccino compare come persona a carico.",
"Se è sotto copertura, non chiederle la marca. Guarda se quando arriva il tè sposta il piattino per non farsi leggere.",
"Il documento ha validità fino alla prima scheggiatura sulla quale tutti contano di mentire."
]],
["sarcasmo","ottimo_messaggio_gruppo_sbagliato",["che fortuna ho scritto nel gruppo sbagliato","fantastico messaggio nella chat sbagliata","ho inviato al gruppo sbagliato che disastro"],[
"Se puoi rimuoverlo, fallo subito e chiarisci brevemente. Inventare di avere un gemello peggiora la cronologia.",
"Se era una cosa personale, non ripeterne il contenuto mentre chiedi di ignorarla. La seconda diffusione non è un rimedio.",
"Un semplice «gruppo sbagliato, scusate» funziona meglio di una dettagliata autopsia.",
"Io potrei dire che era un test di recapito. Tu per fortuna hai un'opzione più credibile.",
"Controlla di nuovo il destinatario prima di mandare la correzione. Il sequel dovrebbe avere un pubblico più piccolo."
]],
["brevi","mi_riprendo_quanto_detto",["ritrattare in due parole","ritira la battuta in breve","fammi una ritrattazione lapidaria"],[
"Ritiro tutto.", "Parlavo a vuoto.", "Non vale.", "La cancello a voce.", "Quella era di troppo."
]]
];
(g.GeremTopicPacks??=[]).push(...topics.map(([category,id,aliases,lines])=>({id:"f5_"+id,category,aliases,lines})));
})(globalThis);
