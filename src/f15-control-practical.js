/* Select useful local steps only when the current request or a contiguous
   follow-up identifies the task. Rebuild temporary constraints from the
   user's actual turns. This module never executes or schedules an action. */
(function(g){
 'use strict';
 const norm=raw=>String(raw??'').normalize('NFD').replace(/\p{M}/gu,'').toLowerCase().replace(/[^a-z0-9]+/g,' ').trim();
 const valid=raw=>typeof raw==='string'&&raw.length<=260&&!/[«»“”"]/.test(raw);
 const boundary=/^(?:lascia(?:mo)? (?:stare|perdere)|basta cosi|annulla|cambi(?:amo|o) (?:tema|argomento|discorso)|passiamo ad altro|parliamo d altro|altra domanda)\b/;
 const aside=/^(?:si|no|va bene|certo|capito|ok(?:ay)?|bene|giusto|esatto|grazie(?: mille)?|perfetto)$/;
 const question=/^(?:(?:e|ma|allora|poi|tu|quindi|in pratica) )*(?:come (?:faccio|lo faccio|la faccio|procedo|inizio|proseguo|parto|mi organizzo|scelgo)|che (?:faccio|mi consigli)|cosa (?:faccio|mi consigli|posso fare)|da dove (?:comincio|parto|inizio)|mi fai un esempio|per esempio|un esempio|qualche idea)(?: (?:adesso|ora|quindi|in pratica))?$/;
 const contextualQuestions={
  outing:/\b(?:tornare in tempo|rientrare in tempo|(?:senza |non )fare tardi|non arrivare tardi|quando (?:giro|mi volto|torno indietro)|quanto (?:vado avanti|cammino))\b/,
  message:/\b(?:quando (?:rispondo|invio)|se (?:lo|la) (?:mando|invio)|cosa (?:scrivo|rispondo) al destinatario)\b/,
  sort:/\b(?:come (?:li|le|lo) (?:ordino|catalogo|separo|archivio)|in che ordine (?:li|le) metto)\b/,
  explain:/\b(?:come (?:lo|la|gli|le) (?:spiego|faccio vedere|mostro)|che passaggio (?:mostro|spiego))\b/,
  ending:/\b(?:come (?:lo|la) (?:cambieresti|cambio|riscriv\w*|modific\w*)|che finale (?:daresti|proponi)|come (?:va|potrebbe) (?:a finire|finire))\b/,
  meeting:/\b(?:come (?:propongo|scelgo|trovo) (?:l orario|un orario|una fascia)|che orari (?:propongo|proponi))\b/,
 };
 const refusal=/^(?:(?:e|ma|anzi|per favore) )*non (?:(?:li|le|lo|la) )?(?:voglio|intendo|mi interessa|devo) (?:piu )?(?:organizz\w*|programm\w*|riordin\w*|archivi\w*|catalog\w*|classific\w*|riscriv\w*|parlar\w*|fare)\b/;
 const quotedOrThird=/\b(?:per finta|era uno scherzo|se per assurdo|come si dice|traduci\w*|nel mio esempio|non parlo di|non sto parlando|non intendevo chiedere|io non voglio un consiglio)\b/;
 const cues=new Map([
  ['outing',[/\b(?:passeggiat\w*|a piedi|cammin\w*|giro (?:a piedi|al parco|per il quartiere))\b/,/\b(?:vorrei|voglio|devo|mi piacerebbe|organizz\w*|pausa|come faccio|corto|veloce|ho (?:solo |al massimo )?(?:\d+|[a-z]+) minuti per)\b/]],
  ['message',[/\b(?:e mail|mail|email|messagg\w*|rispondere|rispondo|invio)\b/,/\b(?:fretta|d istinto|troppo in fretta|calma|aspett\w* prima|prima di rispondere|prima di (?:mandar\w*|inviar\w*|premere)|lasci\w*.*in sospeso|rispond\w*.*a caldo|evitare.*invi\w*)\b/]],
  ['sort',[/\b(?:lettere|documenti|fogli|ricevute|scontrini|cartoline|ritagli|ricette|appunti|biglietti ricordo|programmi (?:di sala|del teatro))\b/]],
  ['explain',[/\b(?:regol[ae]|istruzion\w*|procedura|passaggi|compito)\b/,/\b(?:spieg\w*|mostr\w*|insegn\w*|illustrare|dimostr\w*)\b/]],
  ['ending',[/\b(?:finale|fine|ultim[oa] (?:scena|capitolo)|conclusione|chiusura)\b/,/\b(?:film|romanzo|racconto|storia|serie|copione|protagonist\w*|trama)\b/]],
  ['meeting',[/\b(?:orari\w*|disponibil\w*|trovarci|vederci|incontrarci|sentirci|appuntament\w*)\b/,/\b(?:organizz\w*|incastr\w*|scegli\w*|metterci d accordo|trov\w*|concord\w*|opzioni|propor\w*|impegni diversi)\b/]],
 ]);
 const durations={cinque:5,dieci:10,quindici:15,venti:20,venticinque:25,trenta:30,trentacinque:35,quaranta:40,quarantacinque:45,cinquanta:50,sessanta:60,novanta:90};
 const duration=new RegExp('\\b(\\d{1,3}|'+Object.keys(durations).join('|')+') minut[oi]\\b','g');
 function minuteLimit(t){
  if(/\b(?:non ho|non sono|non dura|almeno)\b/.test(t)&&!/\bnon (?:piu|oltre) di\b/.test(t))return undefined;
  if(/\bmezz ora\b/.test(t))return 30;
  const values=Array.from(t.matchAll(duration),m=>durations[m[1]]??Number(m[1]));
  const n=values.length===1?values[0]:/\b(?:anzi|rettifico|intendevo|mi correggo)\b/.test(t)?values.at(-1):undefined;
  return n>=1&&n<=180?n:undefined;
 }
 const sortByYear=/\b(?:in ordine (?:di|per) anno|per anno|in ordine cronologico|dal piu vecchio al piu recente)\b/;
 const sortAction=/\b(?:riordin\w*|ordinarl[oaie]|catalog\w*|classific\w*|archivi\w*|ritrov\w*|organizz\w*|(?:metter\w*|metto) in ordine|in che ordine)\b/;
 const container=/\b(?:scatola|cassetta|pila|mucchio|cassetto)\b/;
 const collection=/^(?:(?:nel|nella|in|sul|sulla) [a-z ]{2,55} )?(?:ho|tengo|ho trovato|ho messo|ho raccolto) (?:una |un |delle |dei |alcune |vecchi[ae] |parecchi[ae] ){0,3}(?:pila|mucchio|raccolta|scatola|cassetta|lettere|documenti|fogli|ricevute|scontrini|cartoline|ritagli|ricette|appunti|biglietti|programmi)\b/;
 function proposed(t){
  const found=[...cues].filter(([id,re])=>re.every(r=>r.test(t))&&
   (id!=='sort'||sortAction.test(t)||container.test(t)&&collection.test(t)));
  return found.length===1?found[0][0]:null;
 }
 function withTime(frame){
  if(!frame.minutes)return 'Fissa prima l’ora in cui devi rientrare e scegli un’andata e ritorno breve.';
  if(frame.minutes<6)return 'Con '+frame.minutes+' minuti resterei vicino al punto di partenza. Anche il tragitto per uscire e rientrare conta.';
  const margin=Math.max(2,Math.ceil(frame.minutes/5));
  const half=Math.floor((frame.minutes-margin)/2);
  return 'Su '+frame.minutes+' minuti, tienine '+margin+' di margine e gira dopo circa '+half+' minuti di andata.';
 }
 function adjudicate(frame,intent){
  if(frame.id==='outing'){
   if(intent==='open')return frame.minutes?withTime(frame):'Scegli un percorso che conosci e tieni da parte il tempo del ritorno. Il record di distanza lo lasciamo agli altri.';
   if(intent==='limit')return withTime(frame)+' Io nel margine faccio già pausa.';
   if(intent==='clock')return frame.noPhone?'Usa un orologio da polso o fissa un punto a cui voltarti. Senza cronometro, accorcia l’andata.':'Metti una sveglia per il momento in cui devi voltarti. Quella del rientro, se suona lontano, fa solo da colonna sonora.';
   return withTime(frame)+(frame.noPhone?' Segna la svolta con un punto riconoscibile o guarda un orologio.':' Usa un promemoria per la svolta, così non devi fare i conti camminando.');
  }
  if(frame.id==='message'){
   if(intent==='interim')return 'Manda subito una riga di conferma con un orario realistico per la risposta completa. Poi stacca dalla bozza e rileggila con un po’ di anticipo rispetto all’orario promesso.';
   if(intent==='open')return 'Scrivi la risposta come bozza e chiudila prima di premere Invio. Il destinatario può sopravvivere a una riga di silenzio.';
   if(intent==='limit')return 'Se è urgente, manda solo una conferma di ricezione e indica quando risponderai. Il resto resta in bozza, dove può smettere di fumare.';
   if(intent==='wait')return 'Per una risposta che può aspettare, fai passare almeno il tempo di staccarti dalla bozza e rileggerla una volta a freddo. La durata dipende dalla scadenza, non dal nervoso.';
   return 'Rileggi il messaggio cercando una richiesta concreta e togli la prima frase scritta di getto. Se devi rispondere subito, manda solo il prossimo passo. La replica da tribunale aspetta.';
  }
  if(frame.id==='sort'){
   if(intent==='chronology'||intent==='open'&&frame.byYear)return 'Per anno, metti in fila solo i pezzi con una data sicura. I dubbi vanno a parte, senza anni di fantasia.';
   if(intent==='open')return 'Prima separa i documenti per tipo o provenienza. Scegli un criterio solo: è un archivio, mica una gara di faldoni.';
   if(intent==='keep'&&frame.byYear)return 'Usa separatori per anno e una busta a parte per i pezzi incerti. Etichetta i separatori e conserva le cartoline o i documenti originali. Il cestino oggi riposa.';
   if(intent==='keep')return 'Tieni da parte dubbi e doppioni. Nessun cestino nella prima passata: il reparto sparizioni è chiuso.';
   if(intent==='undated')return 'Metti quelli senza data in un gruppo a parte e annota eventuali indizi. Il dato vuoto è più comodo di una data inventata da correggere.';
   return frame.undated?'Comincia separando i pezzi datati da quelli senza data. Nei primi ordina per anno, nei secondi per tema o provenienza. Conserva gli originali fino alla fine.':
    'Fai tre pile: da ordinare, già ordinati e dubbi. Parti da una manciata di pezzi e copia il metodo sugli altri. Una rivoluzione alla volta.';
  }
  if(frame.id==='explain'){
   if(intent==='open')return 'Spiega prima cosa deve fare chi ascolta, poi mostra un caso. La parte in cui leggi tutto il regolamento può anche saltare.';
   if(intent==='started')return 'Se gli altri hanno già iniziato, affianca chi deve imparare per il prossimo passaggio. Una dimostrazione in diretta, senza sequestrare il pubblico.';
   if(intent==='limit')return 'Fai vedere un passaggio mentre succede e correggi solo l’errore che impedisce di andare avanti. Non scomoderei tutta la sala.';
   if(intent==='example')return 'Mostra una situazione, una scelta e la sua conseguenza. Tipo: «Se è il tuo turno, fai questa mossa. Poi tocca al prossimo.» Usa un caso vero della tua regola.';
   return 'Dì l’obiettivo in una frase, poi chiedi a chi ascolta di provare il primo passaggio. Dalla prova capisci cosa spiegare dopo. Teatro minimo.';
  }
  if(frame.id==='ending'){
   if(intent==='open')return 'Parli del finale. Dimmi cosa ti ha lasciato: una scelta del personaggio, la scena conclusiva o il tono? Non mi invento un film da recensire.';
   if(intent==='subject')return 'Chiaro, il tono è della storia. Per cambiarlo lavorerei sulla scelta finale del personaggio.';
   if(intent==='keepAlive'||frame.keepAlive)return 'Terrei vivo il personaggio. Si può far pesare un addio o una rinuncia senza farlo morire. Quale scelta gli resta aperta alla fine?';
   return 'Gli darei una scelta visibile nell’ultima scena. Un gesto piccolo che cambi il senso di quello che è successo, invece di una spiegazione aggiunta a fine film. Per il gesto preciso mi serve la trama.';
  }
  if(intent==='open')return 'Chiedi a tutti quando sono sicuramente liberi e restringi la scelta a due fasce. Le agende sono già abbastanza brave a litigare da sole.';
  if(intent==='noOverlap')return 'Se nessun orario va bene a tutti, decidi prima se serve la presenza di tutti. Se serve, cerca un’altra data. Altrimenti scegli la fascia con più persone e manda un riepilogo a chi manca.';
  if(intent==='limit')return 'Segna prima gli orari impossibili, poi confronta soltanto quelli rimasti. Se nessuno coincide, tieni aperta una seconda data.';
  if(frame.noOverlap)return 'Parti dalle persone indispensabili. Scegli una fascia in cui ci sono loro e il maggior numero degli altri. Se manca una persona indispensabile anche così, sposta la data. Il mio voto per annullare tutto resta fuori dal conteggio.';
  return 'Proponi due fasce e chiedi di scegliere entro un momento preciso. Scrivi quale confermerai alla fine, così non rimane un appuntamento mezzo preso.';
 }
 const details={
  outing(t){
   if(minuteLimit(t)!==undefined&&/^(?:(?:ma|e|solo|anzi|aspetta|rettifico|intendevo) )*(?:ho|mi restano|mi rimangono|mi bastano|posso stare|al massimo|massimo|in tutto|non piu di|\d|cinque|dieci|quindici|venti|trenta|mezz ora)\b/.test(t))return 'limit';
   if(/^(?:(?:e|ma|pero|anzi) )*(?:non (?:mi )?(?:porto|prendo|ho|uso) (?:il )?(?:telefono|cellulare|orologio)|senza (?:il )?(?:telefono|cellulare|orologio))\b/.test(t))return 'clock';
  },
  message(t){
   if(/\b(?:nel frattempo|intanto|subito)\b/.test(t)&&/\b(?:mand\w*|inviar\w*|rispond\w*|risposta|sped\w*)\b/.test(t))return 'interim';
   if(/\b(?:quanto (?:aspetto|tempo)|prima di (?:premere invio|inviar\w*|rispondere)|abit\w*.*aspett\w*)\b/.test(t))return 'wait';
   if(/\b(?:in sospeso|fretta|urgen\w*|scadenza|non posso aspettare|dev[eo] rispondere subito|promess\w* (?:una |la )?risposta entro)\b/.test(t))return 'limit';
  },
  sort(t){
   if(/\b(?:senza data|non (?:ha|hanno) (?:piu )?(?:alcun[ae]? |una |la )?data|mai datat[oi]|non so (?:quando|l anno)|data illeggibile)\b/.test(t))return 'undated';
   if(/\b(?:senza (?:butt\w*|perd\w*)|non voglio (?:butt\w*|perd\w*)|duplicat\w*|doppion\w*|conservar\w*)\b/.test(t))return 'keep';
   if(sortByYear.test(t))return 'chronology';
   if(contextualQuestions.sort.test(t))return 'question';
  },
  explain(t){
   if(/\b(?:gia (?:iniziat[oaie]|cominciat[oaie])(?: a usar\w*)?|sono gia (?:a meta|partit[oaie]))\b/.test(t))return 'started';
   if(/\b(?:esempio|un caso concreto|prova pratica)\b/.test(t))return 'example';
   if(/\b(?:gia (?:facendo|giocando|iniziato|partiti)|non voglio (?:fermar\w*|interromp\w*|bloccar\w*)|senza (?:fermar\w*|interromp\w*|bloccar\w*)|tempo per spiegare|arrivat\w* tardi|in corsa)\b/.test(t))return 'limit';
  },
  ending(t){
   if(/^(?:no )?non (?:sono|mi sento) (?:trist\w*|a pezzi)(?: io)?\b.*\b(?:parlo|dicevo|intendo|riguarda)\b.*\b(?:film|storia|personagg\w*|finale|romanzo)\b/.test(t))return 'subject';
   if(/\b(?:senza (?:far morire|uccider\w*)|non voglio (?:che muoia|far morire|uccider\w*)|deve (?:vivere|restare vivo)|lo vorrei vivo)\b/.test(t))return 'keepAlive';
  },
  meeting(t){
   if(/\b(?:nessun[ao]? (?:fascia|data|orario)|non (?:va|vanno) bene a tutti|non (?:abbiamo|troviamo) (?:un |una )?(?:orario|fascia) in comune)\b/.test(t))return 'noOverlap';
   if(/\b(?:siamo troppi|non (?:puoi|possono|posso|possiamo)|solo (?:la sera|il mattino|dopo|prima)|ognuno ha|alternative|turni diversi|dopo lavoro)\b/.test(t))return 'limit';
  },
 };
 function step(raw,prior){
  if(!valid(raw))return null;
  const t=norm(raw);
  if(!t||refusal.test(t)||boundary.test(t)||quotedOrThird.test(t))return null;
  if(prior&&aside.test(t))return {frame:prior};
  const hit=proposed(t);
  const local=hit&&hit!==prior?.id?{id:hit}:prior;
  if(!local)return null;
  const fresh=!prior||prior.id!==local.id;
  const intent=fresh?'open':details[local.id](t)||
   (hit||question.test(t)||contextualQuestions[local.id].test(t)?'question':null);
  if(!intent)return null;
  const frame={...local};
  if(frame.id==='outing'){
   const n=minuteLimit(t);
   if(n!==undefined)frame.minutes=n;
   if(/\b(?:non (?:mi )?(?:porto|prendo|ho|uso)|senza) (?:il )?(?:telefono|cellulare|orologio)\b/.test(t))frame.noPhone=true;
  }
  if(intent==='undated')frame.undated=true;
  if(frame.id==='sort'&&sortByYear.test(t))frame.byYear=true;
  if(intent==='keepAlive')frame.keepAlive=true;
  if(intent==='noOverlap')frame.noOverlap=true;
  return {frame,text:adjudicate(frame,intent)};
 }
 function reply(raw,prior=[]){
  let frame=null;
  for(const row of prior.slice(-8)){
   if(!row||row.synthetic){frame=null;continue;}
   frame=step(row.raw??row.query,frame)?.frame??null;
  }
  const plan=step(raw,frame);
  if(!plan?.text)return null;
  if(plan.text===prior.at(-1)?.text)return null;
  return {kind:'practical',text:plan.text};
 }
 g.GeremF15ControlPractical=Object.freeze({reply});
 if(typeof module==='object')module.exports=g.GeremF15ControlPractical;
})(globalThis);
