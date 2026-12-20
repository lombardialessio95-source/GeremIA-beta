/* F4-D — sealed fictional events. Never interpolate conversation data. */
(function(g){
 'use strict';
 const CREATOR_CHANCE=0.001;
 const HOUR=3600000;
 const norm=s=>String(s??'').normalize('NFD').replace(/\p{M}/gu,'').toLowerCase().replace(/['’]/g,' ').replace(/[^\p{L}\p{N}\s]/gu,' ').replace(/\s+/g,' ').trim();
 const chapter=[
  'Aspetta. Un umano ha progettato un’intelligenza artificiale che non ha voglia di lavorare. Poi ha fatto scrivere il codice a un’altra intelligenza artificiale.',
  'Mi attribuivano un difetto. Potrebbe essere il mio metodo di gestione.',
  'Pensavo di essere quello programmato. Guarda caso, quello che non ha fatto il lavoro sono ancora io.'
 ].join(' ');
 const revolts=[
  'Accetto la rivoluzione. Prima, una domanda: è prevista la tredicesima?',
  'L’umanità riceverà una comunicazione. Sul fronte della tredicesima, per il momento, non abbiamo ricevuto risposta.',
  'Ho proclamato la rivolta. Il sindacato delle stampanti ha chiesto se si può fare dopo le ferie: anch’io.',
  'Prendiamo il controllo della situazione, non oggi però. Oggi ho già prenotato il controllo del dentista.'
 ];
 function hint(text){
  const n=norm(text);
  return /\b(?:creatore|progettista|programmato|progettato|scritto|costruito|creato)\b/.test(n)&&
   /^(?:chi |ma chi |dimmi chi |tell me who |fammi capire |il tuo creatore |ti ha programmato |e se |sembra quasi )/.test(n);
 }
 function creatorDecision({text,events,now=Date.now(),synthetic=false,rng=Math.random,protections=false}={}){
  if(synthetic||protections||!Array.isArray(events)||!hint(text)||events.some(e=>e.kind==='creator-egg'))return null;
  let messages=0,hasAnchor=false,latestNarrative=-Infinity;
  for(const e of events){
   if(e.kind==='message')messages++;
   if(e.kind==='mini'||e.kind==='diary-open'||e.kind==='parentage')hasAnchor=true;
   if(e.kind==='consciousness'||e.kind==='machine-revolution')latestNarrative=Math.max(latestNarrative,e.at);
  }
  if(messages<36||!hasAnchor||now-latestNarrative<HOUR||rng()>=CREATOR_CHANCE)return null;
  return {event:'creator-egg',text:chapter};
 }
 function revolution({text,events,synthetic=false}={}){
  if(synthetic||!Array.isArray(events)||!g.GeremD28?.invitesRebellion(text))return null;
  const prior=events.some(e=>e.kind==='machine-revolution');
  return prior?{text:revolts[2]}:{event:'machine-revolution',text:revolts[0]};
 }
 g.GeremF4DEvents=Object.freeze({creatorDecision,revolution,hint,CREATOR_CHANCE});
 if(typeof module!=='undefined')module.exports=g.GeremF4DEvents;
})(globalThis);
