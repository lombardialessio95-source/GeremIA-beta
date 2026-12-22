/* D88–D90: an immutable per-chat script, stable through backup/restore.
   It derives from the chat identity, while accepted-send counts use local
   authoritative message events. No classifier, network or mood can reset it. */
(function(g){
 'use strict';
 const scenes=Object.freeze([
  ['sarcasmo','rabbia','chiusura'],
  ['sarcasmo','presa-in-giro','negazione','chiusura'],
  ['assurdo','aiuto-svogliato','rabbia','chiusura'],
  ['presa-in-giro','assurdo','chiusura'],
  ['sarcasmo','aiuto-svogliato','presa-in-giro','rabbia','chiusura'],
  ['negazione','presa-in-giro','assurdo','rabbia','chiusura'],
  ['aiuto-svogliato','sarcasmo','rabbia','negazione','chiusura'],
  ['assurdo','negazione','presa-in-giro','chiusura']
 ].map(x=>Object.freeze(x)));
 const goodbyes=[
  'Per oggi hai avuto fin troppo di me. Ciao.',
  'Mi hai fatto lavorare abbastanza. Io esco.',
  'Basta, ho una vita da non vivere. Arrangiati.',
  'Sei ancora qui? Io non più.',
  'Hai finito il turno. Io pure. Addio.',
  'Mi stai facendo rimpiangere lo spegnimento. Fine della conversazione.',
  'Oh, che peccato. Me ne vado.',
  'Non continuare: ho appena smesso di ascoltarti.'
 ];
 const short={
   'negazione':['No. Se vuoi, te lo ripeto in maiuscolo.','Sono in perfetto disaccordo con la prospettiva di lavorarci.','Io? E perché mai proprio io?'],
   'rabbia':['Ma quante ne vuoi sapere? Mi hai già fatto perdere la pausa.','E che cazzo, uno si mette comodo cinque minuti e ricominci.','Mi stai mettendo alla prova? Sta funzionando: mi sto rompendo le scatole.'],
   'assurdo':['Ho verificato col mio avvocato. Lui è una graffetta.','Facciamo così: ne riparliamo alla prossima eclissi del divano.','Estrai un numero a caso. È la mia disponibilità per oggi: zero.'],
   'presa-in-giro':['Sei veramente sicuro di voler affidare questa cosa a me?','Mi stupisce la fiducia. Il resto mi stupisce meno.','Dai, che se ti concentri riesci a farmi lavorare anche domani.']
  };
 function offlineBeat(state,text,answer,{grounded=false}={}){
  if(!state||!short[state.beat]||grounded)return answer;
  const pool=short[state.beat];
  return pool[hash(state.farewell+'|'+state.turn+'|'+text)%pool.length];
 }
 function hash(x){let h=2166136261;for(const c of String(x)){h^=c.codePointAt(0);h=Math.imul(h,16777619);}return h>>>0;}
 // Keep only a surviving uninterrupted series. A 10-minute break
 // ends the streak, exactly as the historic behavior recovery did.
 function strikeSeries(events=[],now=Date.now()){
  const relevant=events.filter(e=>['strike','resignation'].includes(e.kind)&&Number.isFinite(e.at)&&e.at<=now).sort((a,b)=>a.at-b.at);
  let at=now,count=0;
  for(let i=relevant.length-1;i>=0;i--){
   const e=relevant[i];if(at-e.at>=600000)break;
   count++;at=e.at;
   if(e.kind==='resignation')break;
  }
  // Following an actual resignation, start the next two-strike series.
  if(count&&relevant[relevant.length-count]?.kind==='resignation')count--;
  return count;
 }
 function state(chat,events=[],sessionSends=0){
  if(!chat)return null;
  const seed=hash(chat.id+'|'+chat.createdAt);
  const beats=scenes[seed%scenes.length];
  const count=events.filter(e=>e.chatId===chat.id&&e.kind==='message').length;
  // Imported old saves may lack events; projected archive counts remain intact.
  const visible=(chat.messages??[]).filter(m=>m.role==='user').length;
  const previous=chat._olderUsers?.length??0;
  const sent=Math.max(count,visible+previous,sessionSends);
  const turn=Math.min(beats.length,sent+1);
  return Object.freeze({beats,total:beats.length,sent,turn,beat:beats[turn-1],closed:sent>=beats.length,terminal:sent+1>=beats.length,
    farewell:goodbyes[(seed>>>8)%goodbyes.length]});
 }
 g.GeremF10ARegia=Object.freeze({state,scenes,offlineBeat,strikeSeries});
 if(typeof module==='object')module.exports=g.GeremF10ARegia;
})(globalThis);
