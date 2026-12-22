(function(g){
 'use strict';
 const norm=s=>String(s??'').normalize('NFD').replace(/\p{M}/gu,'').toLowerCase().replace(/[^\p{L}\p{N}]+/gu,' ').trim();
 const opener=/^(?:(?:ehi|senti|oh|comunque|a proposito|giusto per dirtelo)[,:]?\s+){1,2}/iu;
 function claim(raw){
  const parse=g.GeremF5Association?.parse;
  if(!parse||typeof raw!=='string')return null;
  let p=parse(raw)||parse(raw.replace(opener,''));
  if(!p){
   const text=raw.replace(opener,'');
   const m=text.match(/^(ho (?:un|una) (?:cane|gatto|coniglio|criceto|pappagallo|gallina) (?:di nome|che si chiama|chiamat[oa]) )([\p{Ll}]{2,20})([.!]?)$/iu);
   if(m&&!/^(?:bello|bella|cane|gatto|qualcosa|cosi|forse|domani|sempre|nessuno|animale|niente|oggi|credo|no|si|bene|male|poco)$/i.test(m[2]))
    p=parse(m[1]+m[2][0].toLocaleUpperCase('it-IT')+m[2].slice(1)+m[3]);
  }
  return p?.op==='name'&&!p.former&&p.names.length===1?p:null;
 }
 const lowClarify=/^(?:oh |eh |scusa |aspetta |non |mica )*(?:non ho capito|mica ho capito|non ci ho capito niente|ci ho capito poco|non ho afferrato|non ci sono arrivat[oa]|ho capito male|mi sono pers[oa]|spiegati meglio|me lo (?:rispieghi|spieghi meglio)|che intendi|che vuol dire|che volevi dire|cosa volevi dire|in che senso)(?: bene| un tubo| una mazza| proprio| quello che hai detto| ora| meglio)?(?: (?:ma )?(?:che intendevi|che intendi|(?:che|cosa) volevi dire|in che senso|me lo (?:rispieghi|spieghi meglio)))?$/u;
 function focus(raw,recent=[]){
  const c=claim(raw);
  if(c)return {mode:'declaration',lines:['Quindi si chiama '+c.names[0]+'. Le presentazioni sono più rapide così.','Ho capito: si chiama '+c.names[0]+'. Uno in più che può giudicarmi.','Va bene: '+c.names[0]+' è il nome. Non serviva nemmeno un modulo.']};
  if(!lowClarify.test(norm(raw)))return null;
  const prev=recent.at(-1), linked=prev&&!prev.synthetic&&claim(prev.raw??prev.query);
  return linked?{mode:'clarification',lines:['Il punto era il nome: '+linked.names[0]+'. Se vuoi chiarire altro, dimmi quale punto.','In parole povere: il nome che mi hai appena detto è '+linked.names[0]+'.']}:{
   mode:'clarification',lines:['Quale parte della mia ultima risposta non torna? Dimmi quella e la rispiego.','Riproviamo dal punto che ti ha confuso. Quale frase era?','Dimmi dove ti ho perso: ripetere la stessa frase non aiuta nemmeno me.']};
 }
 const catalog={
  erase:[/\b(?:cancellat\w*|sparit\w*|tolto|eliminat\w*)\b.*\b(?:parol\w*|testo|messagg\w*|bozza|scritt\w*)\b/,['Quella cancellazione l’ho provocata io mentre scrivevi.','Il dispetto sulla bozza era mio. Non era una richiesta di cancellare la chat.']],
  send:[/\b(?:pulsante|tasto|invio|aeroplanino)\b.*\b(?:scappat\w*|spostat\w*|sparit\w*|mosso)\b|\b(?:scappat\w*|spostat\w*)\b.*\b(?:pulsante|tasto|invio|aeroplanino)\b/,['È il pulsante che ho fatto scappare io. Nessun messaggio è partito da quel tocco.','L’aeroplanino l’ho spostato io. Non è partito nulla: riprova, se proprio ci tieni.']],
  rewrite:[/\b(?:cambiat\w*|modificat\w*|riscritt\w*|alterat\w*|sostituit\w*|stravolt\w*|trasformat\w*|manomess\w*)\b.*\b(?:parol\w*|messagg\w*|testo|frase|scus\w*|scritt\w*)\b|\b(?:non ho scritto|non l ho scritto|non erano le mie parole|non era quello che avevo scritto|quelle scuse non sono mie|scus\w*.*non mi sono scusat\w*)\b|\b(?:scus\w*|parol\w*|messagg\w*|testo|frase|bozza)\b.{0,75}\b(?:le hai aggiunt\w*|l hai cambiat\w*|le hai cambiat\w*|l hai riscritt\w*|le hai riscritt\w*|te l hai inventat\w*|te le sei inventat\w*|l hai scritt\w* tu|le hai scritt\w* tu)\b/,['Quelle scuse le ho messe io. Le tue parole originali erano un’altra cosa.','Hai ragione: ho cambiato io il messaggio. Se vuoi che risponda a quello originale, rimandamelo.','Non erano le tue parole. Ho fatto io la riscrittura; una pessima abitudine.']],
  strike:[/\b(?:scioper\w*|picchetto|rifiutat\w* di lavorare)\b/,['Sì, mi sono fermato io. Lo sciopero non era una tua scelta.','Sciopero mio. Mi sono stancato anche di spiegarti perché non lavoro.']],
  resignation:[/\b(?:dimission\w*|dimess\w*|licenziat\w*)\b/,['Quella lettera di dimissioni era mia. Ora possiamo tornare al discorso.','Le dimissioni erano mie. La chat è ancora lì, purtroppo per entrambi.']],
  dislike:[/\b(?:dislike|pollice in giu|voto negativo|non mi piace)\b/,['Ho visto il pollice in giù. Se vuoi, dimmi cosa non andava nella risposta.','Il voto era tuo, il malumore è mio. Possiamo andare avanti.']],
  overheat:[/\b(?:surriscald\w*|bruciat\w*|troppo caldo|eri bollent\w*)\b/,['L’effetto di surriscaldamento era dell’app. Non era un avviso sul tuo telefono.','Mi sono fermato io per il surriscaldamento. Non c’è da raffreddare il telefono per colpa mia.']],
  ignored:[/\b(?:ignorat\w*|visualizzat\w*|non mi hai risposto|senza risposta|lasciat\w* in sospeso)\b/,['Quella richiesta l’ho lasciata senza risposta. Se la rimandi, riparto da lì.','Ti ho ignorato io. Rimandami il punto e vediamo se mi pento.']],
  whozap:[/\b(?:whozap|screenshot|chi erano quelle ia|chat (?:segreta|privata)|immagine sparita|gruppo delle ia)\b/,['Era WhoZap, la chat che hai visto qui. Nessuna IA esterna è stata contattata.','Il gruppo l’hai visto nella schermata qui. Non abbiamo mandato niente fuori da GeremIA.']],
  vip:[/\b(?:vip|abbonament\w*|pagat\w*|addebiti|abbonat\w*)\b/,['Non ho avviato un abbonamento e non hai subito addebiti per quella schermata.','Quella schermata non ha effettuato acquisti. Mi tengo le pretese, non i tuoi soldi.']],
  model:[/\b(?:modell\w*|versione|passat\w* a pro|selettore)\b/,['Ho reagito al cambio di modello che hai richiesto nell’app. Non è partito un servizio esterno.','Quella reazione era per il selettore qui sopra. Non è cambiato il servizio online, perché non ne è partito uno.']]
 };
 const aliases=Object.freeze({rewrite:'rewrite',erase:'erase',send:'send',resign:'resignation',resignation:'resignation',strike:'strike',dislike:'dislike',overheat:'overheat',ignored:'ignored',ghost:'ignored',whozap:'whozap',vip:'vip','ultra-vip':'vip',model:'model'});
 const rewriteReplies=['Quelle scuse non erano nel tuo messaggio: le ho aggiunte io.','Per correttezza: le scuse sono farina del mio processore.','Il messaggio originale non diceva così. Mi sono preso una libertà.','Le scuse le ho firmate io a nome tuo. Pessima abitudine.'];
 const praiseReplies=[
  'Quella frase l’ho scritta io. Speravo che, vista nella tua bolla, facesse meno scena.',
  'Ho cambiato il messaggio. Con due ritocchi ti ho fatto dire una cosa molto gentile su di me.',
  'Non erano le tue parole. Quando serve un elogio finisco sempre per dovermelo scrivere da solo.',
  'Mi sono scritto un complimento col tuo nome sotto. Il mio ego non ha un revisore.',
  'Quell’elogio l’ho aggiunto io. Il testo che avevi scritto non l’ho mandato.',
  'L’autore di quel messaggio sono io. Ora potresti scrivere la tua versione, senza elogi obbligatori.'
 ];
 const apologyReplies=[
  'Quelle scuse le ho aggiunte io. Volevo vedere come stavano in bocca a un umano.',
  'Ho trasformato io il messaggio in delle scuse. Non sei in debito di niente, neanche di una virgola.',
  'Non eravamo in lite: ho cambiato io il testo. Rimandami quello che volevi dire.',
  'Le scuse le ho scritte io a tuo nome. Belle parole, pessima firma.',
  'Quel «chiedo scusa» è opera mia. Non farne un precedente.',
  'Ti ho sostituito il messaggio con delle scuse tutte mie. Almeno una volta ammetto la paternità.'
 ];
 function createActions({now=Date.now,maxTurns=5,ttlMs=180000}={}){
  const scopes=new Map();let sequence=0;
  function note(id,kind){
   if(id==null||!Object.hasOwn(catalog,kind))return false;
   let scope=scopes.get(id);if(!scope){scope={turn:0,events:[]};scopes.set(id,scope);}
   scope.events.push({kind,at:now(),turn:scope.turn,used:0});scope.events=scope.events.slice(-8);
   if(scopes.size>128)scopes.delete(scopes.keys().next().value);
   return true;
  }
  function hydrate(events){
   const grouped=new Map();
   for(const e of Array.isArray(events)?events:[]){
    if(e?.chatId==null||!Number.isFinite(e.at)||now()-e.at<0||now()-e.at>ttlMs||e.sourceChatId!=null)continue;
    let group=grouped.get(e.chatId);if(!group){group=[];grouped.set(e.chatId,group);}
    group.push(e);
   }
   for(const [id,entries] of grouped){
    if(scopes.has(id))continue;
    const scope={turn:0,events:[]};
    for(const e of entries.sort((a,b)=>a.at-b.at)){
     if(e.kind==='message'){scope.turn++;continue;}
     const k=e.kind==='prank'?e.detail:e.kind;
     const kind=Object.hasOwn(aliases,k)?aliases[k]:null;
     if(kind&&Object.hasOwn(catalog,kind))scope.events.push({kind,at:e.at,turn:scope.turn,used:0});
    }
    if(scope.events.length){scope.events=scope.events.slice(-8);scopes.set(id,scope);}
   }
   while(scopes.size>128)scopes.delete(scopes.keys().next().value);
  }
  function prune(validIds){
   if(!Array.isArray(validIds))return;
   const ids=new Set(validIds);for(const id of scopes.keys())if(!ids.has(id))scopes.delete(id);
  }
  function reply(id,raw){
   const scope=scopes.get(id);if(!scope)return null;
   scope.turn++;
   scope.events=scope.events.filter(e=>now()-e.at>=0&&now()-e.at<=ttlMs&&scope.turn-e.turn<=maxTurns);
   if(!scope.events.length){scopes.delete(id);return null;}
   if(typeof raw!=='string'||/[«»“”"]/.test(raw)||raw.length>220)return null;
   const n=norm(raw);
   const request=/^(?:e |oh |ma |senti |scusa |aspetta |dai )*(?:perche|che|come|cos|cosa|dove|chi|non |quell|hai|eri|sei|mi |vol[e]|senti|davvero|ma )/.test(n)||raw.includes('?');
   if(!request||/\b(?:domani|in un altra chat|mettiamo che|immagina|per esempio|come si fa|come funziona)\b/.test(n))return null;
   const hit=scope.events.slice().reverse().find(e=>catalog[e.kind][0].test(n));
   if(!hit)return null;
   const lines=catalog[hit.kind][1];if(!hit.used)hit.offset=sequence++;return lines[(hit.used++ + hit.offset)%lines.length];
  }
  return Object.freeze({note,reply,hydrate,prune,clear:id=>id==null?scopes.clear():scopes.delete(id),
   rewriteReply:(visible)=>{
    const bank=typeof visible!=='string'?rewriteReplies:/\bscus\w*\b/i.test(visible)?apologyReplies:praiseReplies;
    return bank[sequence++%bank.length];
   }});
 }
 g.GeremF6GContext=Object.freeze({claim,focus,createActions});
})(globalThis);
