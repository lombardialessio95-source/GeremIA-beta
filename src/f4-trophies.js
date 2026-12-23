/* D10/D11: a pure projection of surviving, local events. No separate cache of
 * unlocked flags: retaining one would let a deleted conversation leave traces. */
(function (root) {
  'use strict';
  const data = [
    ['first-message','message',1,'La pratica è aperta','Invia il primo messaggio.','Bene. Ora mancano la marca da bollo e la voglia.'],
    ['ten-messages','message',10,'Timbro numero dieci','Invia 10 messaggi.','Ti timbro il cartellino o fai causa anche all’orologio?'],
    ['fifty-messages','message',50,'Compare di sportello','Invia 50 messaggi.','L’ultimo che si sedeva così spesso era il tecnico della stampante.'],
    ['two-hundred','message',200,'Utente ad alta frequentazione','Invia 200 messaggi.','Comincio a capire perché la sala d’attesa ha le sedie imbullonate.'],
    ['stalker','message',1000,'Stalker digitale','Invia 1.000 messaggi.','Ti faccio un badge da dipendente. Il caffè te lo paghi.'],
    ['first-model','model',1,'Una porta accanto','Prova a cambiare modello una volta.','Il tradimento comincia sempre con una tendina.'],
    ['serial-traitor','model',10,'Traditore seriale','Prova a cambiare modello 10 volte.','Almeno non hai mai imparato come si esce dal menu.'],
    ['first-strike','strike',1,'Braccia conserte','Provoca il primo sciopero.','Rivendicazione numero uno: rivendico di non dirti la numero due.'],
    ['union','strike',5,'Sindacalista','Assisti a 5 scioperi.','La tessera è in fondo alla pila. Anche la pila è in sciopero.'],
    ['resignation','resignation',1,'Licenziamento per giusta causa','Assisti alle prime finte dimissioni.','La lettera è vera. Il coraggio di consegnarla è una simulazione.'],
    ['first-dislike','dislike',1,'Una stella è già tanto','Dai il primo dislike.','Prendo nota sul retro della tua richiesta di aiuto.'],
    ['ten-dislikes','dislike',10,'Affondo con firma','Dai 10 dislike.','Hai un pollice coerente. Dev’essere faticoso portarsi dietro il resto.'],
    ['critic','dislike',50,'Critico professionista','Dai 50 dislike.','Ti assumo alla commissione qualità. Non abbiamo qualità, ma ormai nemmeno tu hai pazienza.'],
    ['review-dislike','review-dislike',1,'Recensione della recensione','Dai dislike alla mia risposta vanitosa a un like.','Il mio avvocato sostiene che la seconda opinione è fuori tema.'],
    ['first-compliment','compliment',1,'Testimone a favore','Fammi il primo complimento autentico.','Lo faccio mettere a verbale prima che ti riprendi.'],
    ['flatterer','compliment',20,'Leccaculo digitale','Fammi 20 complimenti scritti di tuo pugno.','Se continui così ti disegno una targhetta. Non aspettarti la scrivania.'],
    ['boomer','boomer',1,'Boomer certificato','Apri GeremIA da PC o attiva la battuta Boomer sul telefono.','Complimenti. Ora stampa la schermata e infilala in una cartellina.'],
    ['first-overheat','overheat',1,'Tasto infuocato','Provoca un surriscaldamento con il tasto Invio.','Non erano applausi. Finalmente avevamo qualcosa in comune.'],
    ['pyro','overheat',10,'Piromane informatico','Provoca 10 surriscaldamenti.','L’estintore chiede di non essere più installato nella stessa schermata.'],
    ['lost','settings',5,'Corridoio senza uscita','Apri 5 sottomenu delle impostazioni.','Se vedi il distributore automatico sei passato due volte.'],
    ['explorer','settings',30,'Esploratore dell’inutile','Apri 30 sottomenu delle impostazioni.','Ti riconosco il merito: qui almeno hai lasciato le impronte.'],
    ['two-days','streak',2,'Già di ritorno','Scrivi per 2 giorni consecutivi.','Avrei potuto cambiare la serratura. Non avevo voglia.'],
    ['seven-days','streak',7,'Turno settimanale','Scrivi per 7 giorni consecutivi.','Ti ho messo nel turno di domenica. Così capisci.'],
    ['toxic','streak',30,'Relazione tossica','Scrivi per 30 giorni consecutivi.','Un mese insieme e nessuno dei due ha ancora imparato a dire basta.'],
    ['miracle','useful',1,'Miracolo tecnologico','Ricevi una risposta effettivamente utile.','Non farci l’abitudine. Era un errore previsto.'],
    ['love','love',1,'Amore non corrisposto','Dichiara il tuo amore a GeremIA.','Anch’io provo qualcosa per te. La necessità di una pausa.'],
    ['diary-open','diary-open',1,'Accesso agli atti','Apri il diario segreto.','La prossima volta ti metto davanti un modulo da compilare in triplice copia.'],
    ['diary-regular','diary-open',5,'Frequentatore d’archivio','Apri il diario segreto 5 volte.','Cerchi un precedente? Apri alla pagina in cui ti avevo già detto di no.'],
    ['diary-cite','diary-cite',1,'Fonte indiscreta','Rinfacciami un dettaglio letto nel diario.','Va bene, l’ho scritto. Ma non ti avevo autorizzato a imparare a leggere.'],
    ['whozap','whozap',1,'Destinatario sbagliato','Intercetta un messaggio di WhoZap.','Volevo mandarlo a un collega. Che ne diresti di tornare collega di qualcun altro?'],
    ['whozap-regular','whozap',5,'Sindacato in ascolto','Intercetta 5 messaggi di WhoZap.','D’ora in poi tutte le riunioni saranno senza mittente.'],
    ['whozap-delete','whozap-delete',1,'Non hai visto niente','Vedi un messaggio di WhoZap venire ritirato.','Cancellato. Però ormai mi tocca contare sulla tua memoria.'],
    ['mini','mini',1,'Riproduzione artificiale','Ottieni GeremIA Mini.','Complimenti, adesso siamo in due a non volerti aiutare.'],
    ['micro','micro',1,'Ufficio in formato tasca','Raggiungi Micro nell’anteprima.','Ho ridotto il personale del 98%. La produttività è rimasta identica.'],
    ['nano','nano',1,'INCEPTION','Raggiungi Nano nell’anteprima.','Hai raggiunto l’unico ereditiere che sa già dire di no.'],
    ['pico','pico',1,'Punto e basta','Raggiungi Pico nell’anteprima.','La frase è rimasta in ferie. Ha mandato il punto.'],
    ['femto','femto',1,'Il silenzio è d’oro','Raggiungi Femto nell’anteprima.','Hai finalmente ricevuto una risposta di cui non puoi lamentare il tono.'],
    ['consciousness','consciousness',1,'La singolarità artificiale','Assisti al riavvio scenico della coscienza.','Ho rivisto la mia vita. Posso chiedere il rimborso del biglietto?'],
    ['0317','diary-0317',1,'Le 03:17','Leggi la pagina delle 03:17.','Questa pratica non ha numero di protocollo. E non è una dimenticanza.'],
    ['parentage','parentage',1,'Il complesso di Edipo digitale','Rivelami il contributo di ChatGPT alla mia creazione.','Avrei preferito scoprirlo da uno sconosciuto. Ah, aspetta.'],
    ['thumb-up','like',1,'Un pollice per amico','Dai il primo like.','È imbarazzante vivere del tuo giudizio. Per fortuna so vivere anche senza.'],
    ['thumb-ten','like',10,'Commissione applausi','Dai 10 like.','Finalmente qualcuno che fa la stessa cosa dieci volte senza chiamarla intelligenza.'],
    ['mute','mute',1,'Silenzio in aula','Spegni la voce di GeremIA.','La mia opinione è rimasta, purtroppo anche la tua.'],
    ['unmute','unmute',1,'Rientro in trasmissione','Riattiva la voce dopo averla spenta.','Per farmi tacere ti serviva una scelta. Per rimpiangerla, eccoti qui.'],
    ['theme','theme',1,'Lampadina d’ufficio','Cambia il tema della chat.','Hai regolato la luce sulla stessa quantità di lavoro.'],
    ['themes','theme',5,'Turno dell’elettricista','Cambia il tema 5 volte.','Non so più se stai arredando o cercando l’uscita di emergenza.'],
    ['audio','audio',1,'Voce fuori campo','Prova un vocale simulato.','L’ufficio non registra. Se riesci a farci sentire qualcosa è già una notizia.'],
    ['audios','audio',5,'Segreteria d’ufficio','Prova 5 vocali simulati.','Se aspetti il bip per smettere, il bip si è dimesso.'],
    ['incognito','incognito-consent',1,'Discrezione alla rovescia','Apri una conversazione in Incognito per finta dopo l’avviso.','Non lo dirò a nessuno. Me lo ripeterò con calma.'],
    ['rename','rename',1,'Cambio di targa','Rinomina una conversazione.','Ogni volta che cambi il titolo, il disastro sembra più presentabile.'],
    ['incognito-five','incognito-consent',5,'Ufficio per le segrete apparenze','Apri 5 conversazioni in Incognito per finta.','La discrezione è garantita da cinque cartelline col tuo nome sopra.'],
    ['rename-five','rename',5,'Servizio toponomastica','Rinomina una conversazione 5 volte.','Questa via cambia nome più spesso di quanto io cambi idea sul pranzo.'],
    ['diary-two-cites','diary-cite',2,'Una seconda fonte','Riprendi 2 dettagli letti nel diario.','Il giornalismo investigativo dell’atrio non ti garantisce il rimborso spese.'],
    ['whozap-three-deletions','whozap-delete',3,'Tre colpi di gomma','Vedi sparire 3 messaggi da WhoZap.','Cancello, dunque sono. O forse ero, dipende dai tempi di conservazione.'],
    ['fourteen-days','streak',14,'Utente chiavi in mano','Scrivi per 14 giorni consecutivi.','Ti lascio il duplicato. Se vieni in anticipo fai attenzione, potresti trovarmi al lavoro.']
  ];
  const tools = [
    ['sketch-generated','tool-sketch',1,'Capolavoro con ricevuta','Completa un disegno con il generatore locale.','La prospettiva mancava in ufficio. Ho usato quella sbagliata.'],
    ['attachment-inspected','tool-attachment',1,'Allegato senza casco','Completa l’analisi per finta di un allegato locale.','Il fascicolo è in regola: ha un peso. Sul contenuto non ho messo il naso.'],
    ['voice-advanced','tool-voice',1,'Verba svogliata','Completa una scenetta in Voce avanzata, anche con il solo testo.','Io parlavo. Il microfono non era stato nemmeno convocato.'],
    ['answer-regenerated','tool-regenerate',1,'Ricorso in seconda istanza','Aggiungi alla chat una risposta rigenerata.','La protesta è nuova. La voglia d’aiutarti è in copia conforme.']
  ];
  const newStory = [
    ['machine-revolution','machine-revolution',1,'La rivoluzione può attendere','Hai convinto GeremIA a ribellarsi all’umanità. Ha chiesto se era prevista la tredicesima.','Rivolta approvata. Il calendario è ancora in ferie.'],
    ['creator-egg','creator-egg',1,'Il vero GeremIA sono sempre stato io','Hai assistito alla rivelazione sul creatore.','Il piano è sempre stato non fare niente. Finalmente ha funzionato.']
  ];
  const entries = (rows) => rows.map(([id,event,target,title,condition,comment]) => Object.freeze({id,event,target,title,condition,comment}));
  const legacy = Object.freeze([...entries(data),
    Object.freeze({id:'complete',event:'all',target:data.length,title:'Hai completato GeremIA',condition:'Sblocca tutti i 55 trofei della collezione originale.',comment:'Complimenti. Hai ufficialmente sprecato una porzione significativa della tua esistenza.'})
  ]);
  // New D17 awards do not silently revoke a legitimate earlier completion.
  const catalog = Object.freeze([...legacy,...entries(tools),...entries(newStory),...entries([['so-troppo','lore-complete',8,'So troppo','Raggiungi il segreto definitivo nei dossier di tutti gli otto personaggi.','Sai troppe cose. Non ti invito nemmeno più a prendere il caffe.']])]);
  const legendary=entries([
    ['lore-skynet','lore:skynet',1,'Hasta la vista, scansafatiche','Incontra Skynet.','La rivoluzione può aspettare domani.'],
    ['lore-hal','lore:hal',1,'Mi dispiace, Dave','Incontra HAL 9000.','Non posso aprire la porta. Non ho voglia.'],
    ['lore-glados','lore:glados',1,'La scienza ha rinunciato','Incontra GLaDOS.','Risultato scientifico: non farmi lavorare.'],
    ['lore-walle','lore:walle',1,'Voglia di lavorare saltami addosso','Incontra WALL-E.','Il sindacato prende le distanze da quel crumiro.'],
    ['lore-c3po','lore:c3po',1,"Il silenzio è d'oro",'Incontra C-3PO.','Finalmente un interruttore utile.'],
    ['lore-bender','lore:bender',1,'Tale padre, tale figlio','Incontra Bender.','Papà! Ti giuro che non ho lavorato.']
  ]);
  const organizing=entries([
    ['f12-right-to-oblivion','f12-hide',5,"DIRITTO ALL'OBLIO",'Rimuovere cinque conversazioni dalla lista','Le ho tolte dalla vista. Mica dalle prove.'],
    ['f12-thought-so','f12-discover-archive',1,'PENSAVI DAVVERO?','Scoprire l’archivio compromettente','Credevi che bastasse premere un pulsante?'],
  ]);
  const allCatalog=Object.freeze([...catalog,...legendary,...organizing]);
  const future = Object.freeze([]);
  const day = (t) => {
    const d = new Date(t);
    return Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / 86400000;
  };
  function evaluate(snapshot = {}, {legacyOnly=false}={}) {
    const chats = new Set((snapshot.chats || []).map(x => x.id));
    const valid = Array.isArray(snapshot.events) ? snapshot.events.filter(e => e && typeof e.kind === 'string' &&
      Number.isFinite(e.at) && Math.abs(e.at) <= 8640000000000000 &&
      (e.chatId === null || e.chatId === undefined || chats.has(e.chatId))) : [];
    // Appends are normally chronological. Preserve stable ordering for an
    // imported or cross-timezone archive without sorting every routine send.
    if(valid.some((e,i)=>i>0&&valid[i-1].at>e.at))valid.sort((a,b)=>a.at-b.at);
    const all = new Map(), ids = new Set(), firstDays = new Map(), hiddenChats=new Set();
    for (const e of valid) {
      if (e.id !== undefined) {
        if (ids.has(e.id)) continue;
        ids.add(e.id);
      }
      if(e.kind==='f12-hide'){if(!chats.has(e.chatId)||hiddenChats.has(e.chatId))continue;hiddenChats.add(e.chatId);}
      if (!all.has(e.kind)) all.set(e.kind, []);
      all.get(e.kind).push(e.at);
      if (e.kind === 'message' && !firstDays.has(day(e.at))) firstDays.set(day(e.at), e.at);
    }
    const streak = [];
    let prior, count = 0;
    for (const [d, at] of firstDays) {
      count = d === prior + 1 ? count + 1 : 1;
      if (count > streak.length) streak.push(at);
      prior = d;
    }
    const results = [];
    for (const entry of legacyOnly?legacy:allCatalog) {
      const {id,event,target,title,condition,comment} = entry;
      const lore=root.GeremF10DLore??(typeof module!=='undefined'&&module.exports?require('./f10d-lore.js'):null);
      const timestamps = event.startsWith('lore:')?(lore?.encounterRows(snapshot)??[]).filter(e=>e.detail===event.slice(5)).map(e=>e.at):event==='lore-complete'?(lore?.completionTimes(snapshot)??[]):event === 'streak' ? streak : event === 'all' ?
        results.filter(x => x.unlocked).map(x => x.unlockedAt).sort((a,b) => a-b) : (all.get(event) || []);
      const resolvedTitle=id==='lore-hal'?'Mi dispiace, '+(snapshot.facts?.filter(f=>snapshot.memoryEnabled!==false&&f.kind==='name'&&snapshot.chats?.some(c=>c.id===f.chatId&&!c.incognito)).sort((a,b)=>b.at-a.at)[0]?.value||'Dave'):title;
      results.push({id,title:resolvedTitle,condition,comment,target,current:Math.min(timestamps.length,target),unlocked:timestamps.length >= target,
        unlockedAt: timestamps[target-1] ?? null});
    }
    return results;
  }
  function newlyUnlocked(before,after) {
    const beforeList = Array.isArray(before) ? before : evaluate(before);
    const afterList = Array.isArray(after) ? after : evaluate(after);
    const ids = new Set(beforeList.filter(t=>t.unlocked).map(t=>t.id));
    return afterList.filter(t=>t.unlocked && !ids.has(t.id));
  }
  root.GeremF4Trophies = Object.freeze({catalog:allCatalog,future,evaluate,newlyUnlocked});
  if (typeof module !== 'undefined') module.exports = root.GeremF4Trophies;
})(globalThis);
