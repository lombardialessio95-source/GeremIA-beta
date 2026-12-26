/* Local semantic frames: bounded assistance, no claimed external access. */
(function(g){
 'use strict';
 const clean=s=>String(s??'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[^a-z0-9 ]/g,' ').replace(/\s+/g,' ').trim();
 const frames=[
  ['stampa',/\b(?:stampante|stampa|inchiostro|spooler|coda di stampa)\b/,[
   [/\b(?:coda|pausa|lavori vecchi)\b/,'Se la coda di stampa è in pausa, riattiva prima quella. Guarda i lavori vecchi e annulla solo quelli che non vuoi far uscire. Nessun bisogno di riavviare l’universo.'],
   [/\b(?:foglio|spina|davvero|terra terra|prima)\b/,'La prova più corta: guarda se la stampante riesce a fare una pagina di prova dal suo menu. Se esce, il problema è più probabilmente nella coda o nel collegamento. Se non esce, lascia in pace il computer.']]],
  ['rete domestica',/\b(?:wi fi|wireless|modem|router|access point)\b/,[
   [/\b(?:senza|tolgo|spengo|cellulare|telefono|linea|rete)\b/,'Confronta lo stesso sito da due dispositivi sulla stessa rete Wi-Fi, poi su rete mobile. Se falliscono entrambi solo sul Wi-Fi, guarda il collegamento domestico; se uno funziona, parti dalle impostazioni dell’altro. Una variabile per volta: non stiamo mescolando il minestrone.']]],
  ['foglio di lavoro',/\b(?:csv|punto e virgola|foglio di lavoro|colonne)\b/,[
   [/\b(?:decimali|separatore|delimitatore|virgola|esempio|importare)\b/,'Esempio da importare: «Mara;3,50». Scegli il punto e virgola come separatore delle colonne: 3,50 resta un solo campo. Se apri direttamente il file, controlla l’anteprima: il programma potrebbe scegliere da sé. Pessima abitudine.']]],
  ['compagno di gioco',/\b(?:controller|gamepad|joystick|pad)\b/,[
   [/\b(?:secondo|direzione|sinistra|da solo|si muove|non premo)\b/,'Se con lo stesso gioco e le stesse impostazioni il secondo controller funziona, controlla prima il primo pad. Provalo nel menu del dispositivo: se l’input si muove anche lì, il gioco è probabilmente innocente. Per una volta.']]],
  ['prestito',/\bbiblioteca\b|\bprestito (?:di |del )?(?:libri|libro)\b/,[
   [/\b(?:multa|ritardo|prestito|regolamento|pagare|controllare)\b/,'Nel regolamento della biblioteca guarda durata del prestito, rinnovo e conseguenze del ritardo. Non tutte fanno pagare: alcune sospendono semplicemente i prestiti. La multa, finché non è scritta, non la invento.']]],
  ['riunione',/\b(?:riunione|appuntamento|incontro con il collega)\b/,[
   [/\b(?:sposta\w*|avviso|cerimoniosa|rinunc\w*|due righe|non posso)\b/,'«Ciao, scusa il poco preavviso: possiamo spostare la riunione? Ti propongo due orari alternativi.» Non serve raccontare perché. Neppure a me.']]],
  ['debug locale',/\b(?:variabile|stack trace|nello stack|nullpointer|eccezione javascript)\b/,[
   [/\b(?:definita|file|perche|cade|debug|errore)\b/,'Guarda il primo punto dello stack che appartiene al tuo codice. Controlla se la variabile è dichiarata in quel file o importata lì, non soltanto aperta nell’editor. Lo schermo la vede, l’interprete non ha la nostra stessa fede.']]],
  ['amicizia',/\b(?:un amico|un amica|messaggio all amico)\b/,[
   [/\b(?:visualizzato|rispost[oa]|stanc[oa]|scrivo|poema)\b/,'Un messaggio letto non dice perché non ha risposto. Se non è urgente, aspetta; se vuoi riscrivere, basta «Tutto bene? Quando puoi fammi sapere». La trilogia può attendere.']]],
 ];
 // Explicit refusal of local storage, not a fictional privacy claim.
 function privacyRequest(raw){
  if(typeof raw!=='string'||raw.length>450||/[«»“”"]/.test(raw))return false;
  const t=clean(raw);
  if(/^(?:(?:no|per favore|senti|geremia|ehi|allora|comunque|scusa) )*(?:io )?non (?:mi )?(?:ricordo|ricordavo|rammento|rammentavo|ho ricordato|ho memoria)\b/.test(t))return false;
  return /^(?:(?:no|per favore|senti|geremia) )*(?:(?:non (?:ti )?(?:autorizzo|do il permesso|consento)(?: a| di)?|non (?:voglio|vorrei|intendo)(?: che(?: tu)?| di)?) (?:salv\w*|memorizz\w*|registr\w*|conserv\w*|ricord\w*)|non (?:salvare|memorizzare|registrare|conservare|ricordare|salvar\w*|memorizzar\w*|registrar\w*|conservar\w*|ricordar\w*)|(?:disattiva|spegni) (?:la )?memoria)\b(?: [a-z0-9 ]*)?$/.test(t)
    && (/\b(?:dati|ricord\w*|memoria|chat|conversazion\w*|informazion\w*|messagg\w*|il mio nome|la mia eta|il mio indirizzo|niente|nulla)\b/.test(t)||/^(?:per favore )?non (?:salvare|memorizzare|registrare|conservare)$/.test(t))
    && !/\b(?:se |per finta|per scherzo|come esempio|come faccio a|ma invece|eccetto|tranne)\b/.test(t);
 }
 function transportQuestion(raw){
  if(typeof raw!=='string'||raw.length>450||/[«»“”"]/.test(raw))return false;
  const t=clean(raw);
  if(/^(?:traduci|come si dice|cosa significa|che significa|immagina|se ti dicessi)\b/.test(t))return false;
  return /\b(?:gemma|cloudflare|worker|provider|fornitore|server|servizio online|internet)\b/.test(t)
    && /\b(?:dat[oi]|messagg\w*|test[oi]|nome|conversazion\w*|chat|ricord\w*|informazion\w*|cronologia)\b/.test(t)
    && /\b(?:invi\w*|mand\w*|trasmess\w*|trasmet\w*|trasfer\w*|salv\w*|registr\w*|conserv\w*|finisc\w*|ricev\w*|legg\w*|ved\w*|acced\w*)\b/.test(t);
 }
 const transportLine='Quando G.E.M.M.A. è attiva e autorizzata, le richieste online inviano il testo e un contesto limitato al Worker e a Cloudflare. Le richieste trattate offline no. Questa risposta è locale; non posso ricostruire qui il testo esatto passato al fornitore in precedenza. Puoi controllare la provenienza delle risposte nella diagnostica e revocare il consenso nelle impostazioni.';
 const privacyLine='Ho capito. La chat resta sul dispositivo anche in modalità anonima. In Ricordi puoi disattivare la memoria tra conversazioni; per cancellare una chat usa la cancellazione definitiva. Puoi revocare il consenso a Gemma nelle impostazioni. Non ho cambiato nulla.';
 function advise(t,recent,{explicitShift=false,suppressed=false}={}){
  if(!t)return null;
  if(/^(?:va bene cosi )?(?:smettiamola|chiudiamola|finiamola qui)$|^(?:ora |va bene )?cambiamo (?:argomento|discorso)(?: ti chiedo un altra cosa)?$/.test(t))
   return {line:'Chiudiamo quel discorso. Il prossimo può mettersi comodo.',mode:'cancel'};
  if(/^torniamo (?:al discorso|alla domanda) di prima$/.test(t))
   return {line:'Quale discorso vuoi riprendere? Scegli una parola chiave: indovinare è troppo lavoro.',mode:'clarify'};
  if(/^stavo scherzando\b/.test(t))return {line:'Ricevuto: era uno scherzo. La versione seria deve ancora passare da te.',mode:'stance'};
  if(/^dicevo sul serio\b/.test(t))return {line:'Preso sul serio, senza trattenermi sulla battuta. Ripartiamo da quello che hai appena precisato.',mode:'stance'};
  if(/^non mi chiamo [a-z]+$/.test(t))return {line:'Ricevuto: non è il tuo nome. Non ne deduco uno nuovo; a leggere il pensiero mi licenzierebbero per eccesso di zelo.',mode:'personal'};
  if(/^il mio (?:cane|gatto|fratello|sorella|amico|amica) si chiama\b/.test(t))return {line:'Quello è il nome di qualcun altro, non il tuo. Sì, so tenervi distinti anche senza badge.',mode:'personal'};
  if(/^non (?:voglio|intendo|era una richiesta di)\b.*(?:cancellare.+ricord|cancellare.+storic)/.test(t))return {line:'Non cancello niente. Una domanda sui ricordi non equivale al comando per eliminarli.',mode:'privacy'};
  if(/^(?:no )?non (?:voglio che (?:tu )?(?:ti )?ricord|salvare|salvare in memoria|memorizzare|ricordare)|^non (?:salvare|memorizzare|ricordare)\b/.test(t))
   return {line:'Non userò questa richiesta per richiamare dati personali. Se vuoi rimuovere un dato già salvato, puoi farlo in Ricordi: non lo cancello di nascosto.',mode:'privacy'};
  if(/^parlo di una conversazione mia ma non e questa$/.test(t))return {line:'È una tua chat, ma non è quella aperta. Riaprila o riportami una frase: non vado a leggere lo storico di nascosto.',mode:'privacy'};
  if(explicitShift||suppressed)return null;
  const barrier=recent.findLastIndex(r=>r.change&&!r.corrected);
  const known=recent.slice(barrier+1).slice(-3).map(r=>r.query).join(' ');
  // Explicit subject outranks remembered context. Use an earlier subject only
  // with an actual diagnostic cue in the current request, never just by recency.
  let applicable=frames.filter(([,a])=>a.test(t));
  if(!applicable.length)applicable=frames.filter(([,a])=>a.test(known));
  if(applicable.length!==1)return null;
  for(const [cue,line] of applicable[0][2])if(cue.test(t))return {line,mode:'bounded'};
  return null;
 }
 const api=Object.freeze({advise,clean,privacyRequest,privacyLine,transportQuestion,transportLine});
 if(typeof module!=='undefined'&&module.exports)module.exports=api;else g.GeremF5Context=api;
})(globalThis);
