(function(root){
 'use strict';
 const rules=[
  ['vetri',/\b(?:vetr[oi]|finestre|specchi[oi])\b/,/\b(?:alon[ei]|pulire|pulisco|lavare|lav[oi])\b/,'Prova poca soluzione e asciuga con un secondo panno pulito. Evita il vetro già caldo.'],
  ['tovaglia',/\btovagli[ae]\b/,/\b(?:macchi\w*|sugo|vino|pulire|lavare|tampon\w*)\b/,'Controlla l’etichetta e tampona la macchia senza allargarla.'],
  ['foto-telefono',/\b(?:foto|fotograf\w*)\b/,/\b(?:organizz\w*|ordin\w*|in ordine|sistem\w*|elimin\w*|salv\w*|duplicat\w*|archivi\w*)\b/,'Raggruppa prima le foto che vuoi tenere e fai una copia prima di eliminare le altre.'],
  ['lettura',/\b(?:libri?|lettura|leggere)\b/,/\b(?:ricominci\w*|riprend\w*|ripart\w*)\b/,'Scegli un libro breve che ti incuriosisca e riparti con poche pagine per volta.'],
  ['rosmarino',/\brosmarino\b/,/\b(?:innaffi\w*|annaffi\w*|vaso|cur\w*|coltiv\w*|secc\w*)\b/,'Per il rosmarino cerca luce e un vaso che dreni. Bagna quando il terriccio si è asciugato.'],
  ['chiavi',/\bchiavi\b/,/\b(?:pers\w*|trov\w*|sparit\w*|dimenticat\w*)\b/,'Riparti dall’ultimo posto in cui sei certo di averle avute. Ricontrolla tasche, borsa e superfici dove appoggi le cose.'],
  ['lista-spesa',/\b(?:lista della spesa|lista spesa|lista per la spesa)\b/,/\b(?:facc\w*|fai|prepar\w*|organiz\w*|dimentic\w*)\b/,'Decidi prima i pasti, poi segna soltanto quello che non hai già.'],
  ['bucato',/\b(?:bucato|panni|camici[ae])\b/,/\b(?:separ\w*|lav\w*|stend\w*|pieghe|bianc\w*|color\w*)\b/,'Segui le etichette dei capi. Per ridurre le pieghe, stendili appena finito il lavaggio e distendili delicatamente.'],
  ['notifiche',/\bnotifiche\b/,/\b(?:disattiv\w*|ridur\w*|silenzi\w*|troppe|distr\w*)\b/,'Parti dalle notifiche non urgenti e disattivale per singola app.'],
  ['cavi',/\b(?:cavi|caricabatterie)\b/,/\b(?:organiz\w*|ordin\w*|etichett\w*|intrecc\w*)\b/,'Tieni insieme i cavi per uso e metti un’etichetta a quelli simili.'],
  ['merenda',/\b(?:merend\w*|spuntin\w*)\b/,/\b(?:prepar\w*|port\w*|zaino|domani)\b/,'Scegli una porzione facile da trasportare, chiusa in un contenitore adatto.'],
  ['telefonata',/\b(?:telefonat\w*|chiamat\w*)\b/,/\b(?:pers\w*|richiam\w*|perso|tard\w*)\b/,'Se riconosci il numero, un messaggio breve può concordare quando richiamare.'],
  ['esame',/\b(?:esam[ei]|interrogazione)\b/,/\b(?:prepar\w*|stud\w*|ripass\w*|scalett\w*)\b/,'Fai un elenco degli argomenti e prova a spiegarne uno senza guardare gli appunti.'],
  ['riunione',/\briunion[ei]\b/,/\b(?:organiz\w*|prepar\w*|scalett\w*|accorci\w*|agenda)\b/,'Manda in anticipo l’obiettivo e indica chi deve prendere la decisione.'],
  ['valigia',/\bvaligi[ae]\b/,/\b(?:prepar\w*|organizz\w*|bagagl\w*|dimentic\w*)\b/,'Scrivi prima i documenti, poi dividi il resto per giorno e per uso.'],
  ['appuntamento',/\bappuntament[oi]\b/,/\b(?:anticip\w*|spost\w*|rinvi\w*|propon\w*)\b/,'Indica quale appuntamento vuoi spostare e proponi due orari alternativi.'],
  ['stampante',/\bstampant[ei]\b/,/\b(?:stamp\w*|coda|blocc\w*|offline)\b/,'Controlla prima di avere selezionato la stampante giusta, poi guarda la coda di stampa.'],
  ['router',/\b(?:router|modem|wifi|wi fi)\b/,/\b(?:connession\w*|colleg\w*|stacc\w*|segnal\w*|lento)\b/,'Controlla se il problema riguarda un solo dispositivo o tutti. È il modo più rapido per capire dove cercare.'],
  ['cassetto',/\bcassett[oi]\b/,/\b(?:organiz\w*|sistem\w*|riordin\w*|svuot\w*)\b/,'Svuotalo, separa ciò che usi spesso e rimetti davanti solo quello.'],
  ['lavatrice',/\blavatric[ei]\b/,/\b(?:non parte|non si accende|blocc\w*|non lava)\b/,'Controlla la chiusura dell’oblò e il programma scelto. Per interventi sulle parti interne, usa l’assistenza.'],
  ['batteria',/\bbatteri[ae]\b/,/\b(?:dur\w*|scaric\w*|consum\w*|percentuale)\b/,'Nelle impostazioni guarda quali app consumano più batteria, prima di cambiare tutte le abitudini.'],
  ['piante',/\bpiant[ae]\b/,/\b(?:innaffi\w*|annaffi\w*|secc\w*|terriccio)\b/,'Prima di annaffiare ancora controlla il terriccio e verifica che il vaso abbia un foro di drenaggio.'],
  ['polvere',/\bpolvere\b/,/\b(?:pul\w*|toglier\w*|levar\w*)\b/,'Spolvera dall’alto verso il basso, così non ti tocca rifare le mensole già pulite.'],
  ['risotto-cottura',/\brisott[oi]\b/,/\b(?:cott\w*|cuoc\w*|mescol\w*|brodo|prepar\w*)\b/,'Aggiungi il brodo caldo poco per volta e assaggia il riso verso la fine.'],
  ['pane-raffermo',/\bpane\b/,/\b(?:rafferm\w*|vecchio|duro|avanzat\w*)\b/,'Se il pane è solo secco, puoi farne crostini o pangrattato. Se c’è muffa, non usarlo.'],
  ['caffe-moka',/\bmoka\b/,/\b(?:caffe|prepar\w*|sap\w*|fiamma)\b/,'Non pressare la miscela nel filtro; prova una fiamma bassa.'],
  ['valigia-treno',/\b(?:bagagli\w*|valigi\w*)\b/,/\b(?:treno|vagone)\b/,'Tieni biglietto e documenti in una tasca facilmente raggiungibile.'],
  ['coincidenza-treno',/\b(?:coincidenz\w*|cambio treno)\b/,/\b(?:perd\w*|ritard\w*|minut\w*)\b/,'Controlla gli avvisi del gestore e verifica se il biglietto consente la coincidenza successiva.'],
  ['finestrino-posto',/\bfinestrin[oi]\b/,/\b(?:post\w*|sedil\w*|sceglier\w*)\b/,'Se puoi scegliere il posto, controlla il verso della carrozza e la posizione reale del finestrino.'],
  ['disegno-proporzioni',/\b(?:disegn\w*|schizz\w*)\b/,/\b(?:proporzion\w*|dimension\w*)\b/,'Segna prima altezza e larghezza del soggetto, poi dividi l’ingombro nelle forme più grandi.'],
  ['foto-mossa',/\b(?:foto|fotograf\w*)\b/,/\b(?:moss\w*|sfocat\w*|trem\w*)\b/,'Appoggia il telefono o usa più luce. Se si muove il soggetto, serve un tempo di scatto più breve.'],
  ['chitarra-cambio-accordi',/\bchitarr\w*\b/,/\b(?:accord\w*|camb\w*|dit\w*)\b/,'Prova il passaggio fra due accordi lentamente. Aumenta il ritmo solo quando entrambi suonano puliti.'],
  ['scuse-amico',/\b(?:scus\w*|scusarmi)\b/,/\b(?:amic\w*|litig\w*|offes\w*)\b/,'Nomina ciò che hai fatto e il suo effetto. Poi lascia spazio all’altra persona per rispondere.'],
  ['invito-rifiutare',/\binvit\w*\b/,/\b(?:rifiut\w*|declin\w*|dire di no|non andare)\b/,'Ringrazia per l’invito e dì chiaramente che non puoi accettare, senza inventare scuse.'],
  ['wifi-carica-niente',/\b(?:wifi|wi fi)\b/,/\b(?:non carica|non si apre|niente internet)\b/,'Prova un’altra pagina e un altro dispositivo sulla stessa rete, per capire dove si ferma il collegamento.'],
  ['telefono-non-carica',/\b(?:telefon\w*|cellular\w*)\b/,/\b(?:non carica|non si carica|non prende carica)\b/,'Prova un altro cavo e caricatore compatibili. Se non cambia nulla, consulta l’assistenza.'],
  ['cuffia-una-sola',/\b(?:cuffi\w*|auricolar\w*)\b/,/\b(?:solo una|una sola|da un lato|destr\w*|sinistr\w*)\b/,'Controlla il bilanciamento audio nelle impostazioni e prova un altro dispositivo.'],
  ['work-email',/\b(?:mail|email|messagg\w*)\b/,/\b(?:lavoro|colleg\w*|ufficio|cliente)\b/,'Apri con la richiesta, poi indica perché serve e l’eventuale scadenza.'],
  ['work-priorities',/\b(?:priorit\w*|urgenz\w*|scadenz\w*)\b/,/\b(?:tropp\w*|sceglier\w*|ordin\w*|organiz\w*)\b/,'Distingui le scadenze vere dalle cose solo rumorose, poi scegli la prossima azione.'],
  ['work-delegation',/\b(?:deleg\w*|affid\w*)\b/,/\b(?:lavoro|colleg\w*|incaric\w*)\b/,'Spiega qual è il risultato atteso e concorda un momento per ricontrollarlo.'],
  ['work-feedback',/\b(?:feedback|critica|parere)\b/,/\b(?:colleg\w*|lavoro|progetto)\b/,'Nomina un esempio preciso e la modifica che farebbe la differenza.'],
  ['study-recall',/\b(?:studi\w*|ripass\w*)\b/,/\b(?:ricord\w*|impar\w*|memorizz\w*)\b/,'Chiudi il libro e prova a recuperare l’idea a memoria. Poi guarda soltanto cosa ti mancava.'],
  ['study-notes',/\bappunt[io]\b/,/\b(?:studi\w*|riordin\w*|riassum\w*|organiz\w*)\b/,'Trasforma ogni pagina in poche domande, con riferimenti agli appunti originali.'],
  ['scheduling',/\b(?:agenda|calendari\w*)\b/,/\b(?:organiz\w*|pianific\w*|tropp\w*|disordin\w*)\b/,'Metti in agenda anche il tempo necessario per passare da un impegno all’altro.'],
 ];
 const normalize=str=>String(str??'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[^a-z0-9 ]/g,' ').replace(/ +/g,' ').trim();
 const request=/^(?:(?:senti(?: una cosa)?|scusa|oh|de|boia de|geremia|e|allora|comunque|per favore|quello che chiedo e|per cominciare|stavo pensando di) )*(?:come|mi (?:dici|spieghi|aiuti|consigli|diresti|dai una dritta)|sapresti|puoi|potresti|avresti|vorrei|devo|sto cercando|ho (?:perso|dimenticato)|aiutami|consigliami|provo a|se mi dovessi mettere a|una mano per|dimmi una cosa sensata su come|mi e venuta la mezza idea di|non (?:riesco|so come))\b/;
 const block=/\b(?:mai|non devo|non fare|non voglio|non mi dire|non consigliarmi|non aiutarmi|per finta|stavo scherzando|ha detto che)\b/;
 function find(raw){
  const n=normalize(raw);
  if(!request.test(n)||block.test(n))return null;
  let found=null;
  for(const [id,entity,action,core] of rules){
   if(!entity.test(n)||!action.test(n))continue;
   if(found)return null; // Non scegliere a caso se ci sono due richieste.
   found={id,core};
  }
  return found;
 }
 function answer(raw){
  const match=find(raw),all=root.GeremF6DEditorial;
  if(!match||!Array.isArray(all?.[match.id])||!all[match.id].length)return null;
  // A fixed fact is separate from mood-shaped asides. Editorial rows are
  // authored complete sentences; no modifying data or pronouns by inference.
  return {id:match.id,lines:all[match.id].map(line=>match.core+' '+line)};
 }
 const api=Object.freeze({answer,find,routes:Object.freeze(rules.map(x=>x[0]))});root.GeremF6DPractical=api;
 if(typeof module!=='undefined'&&module.exports)module.exports=api;
})(globalThis);
