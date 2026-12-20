/* F5-B: ordered alternatives derived only from actual conversation records. */
(function(g){
 'use strict';
 const norm=s=>String(s??'').normalize('NFD').replace(/\p{M}/gu,'').toLowerCase().replace(/’/g,"'").replace(/\s+/g,' ').trim();
 const first=/\b(?:prima|primo)\b/u, second=/\b(?:seconda|secondo)\b/u, third=/\b(?:terza|terzo)\b/u, last=/\b(?:ultima|ultimo)\b/u;
 const label=v=>{const s=String(v??'').normalize('NFC').trim().replace(/^[«“"]|[»”"]$/g,'').trim();return s.length>=1&&s.length<=46&&/^[\p{L}\d][\p{L}\d'’ \-]*(?:[\p{L}\d])?$/u.test(s)&&s.split(/\s+/).length<=6&&!/\b(?:se|forse|poi|scegli|scelgo|preferisco|domani|prima|dopo|comunque|non|quale|sarebbe)\b/.test(norm(s))?s:null;};
 const bounded=s=>String(s??'').normalize('NFC').replace(/\s+/g,' ').trim();
 const clean=s=>s.replace(/[.!?]+$/,'').trim();
 const declaration=/^(?:sto (?:scegliendo|decidendo) (?:tra|fra)|devo scegliere (?:tra|fra)|sono indecis[oa] (?:tra|fra)|le (?:mie )?(?:opzioni|alternative) sono|le (?:mie )?(?:opzioni|alternative):|(?:le )?(?:opzioni|alternative)\s*:|(?:scelta|confronto)\s+(?:tra|fra)|(?:tra|fra))\s+(.+)$/i;
 function frame(raw){
  const txt=bounded(raw), match=clean(txt).match(declaration);
  const inline=txt.match(/^(?:le (?:mie )?)?(?:opzioni|alternative)(?: sono)?\s*:\s*1[.)]\s*(.+?)\s+2[.)]\s*(.+?)(?:\s+3[.)]\s*(.+?))?[.?!]?$/iu);
  const ordered=txt.match(/^(?:la )?prima\s*[:=]\s*(.+?)\s*;\s*(?:la )?seconda\s*[:=]\s*(.+?)(?:\s*;\s*(?:la )?terza\s*[:=]\s*(.+?))?[.!]?$/iu);
  let split=(inline??ordered)?.slice(1).filter(Boolean);
  if(!split&&match){
   const parts=match[1].split(/\s*(?:,|;|\s+(?:oppure|o|e)\s+)\s*/iu);
   if(parts.length>=2&&parts.length<=5)split=parts;
  }
  if(!split)return null;
  let opts=split.map(v=>label(clean(v)));
  return opts.every(Boolean)&&opts.length>=2&&new Set(opts.map(norm)).size===opts.length?opts:null;
 }
 function ordinal(value,opts){
  const q=norm(value).replace(/^(?:l'|la |il |lo |opzione )/,'').trim();
  if(/^(?:prima|primo)(?: opzione| alternativa)?$/.test(q))return 0;
  if(/^(?:seconda|secondo)(?: opzione| alternativa)?$/.test(q))return 1;
  if(/^(?:terza|terzo)(?: opzione| alternativa)?$/.test(q))return 2;
  if(/^(?:ultima|ultimo)(?: opzione| alternativa)?$/.test(q))return opts.length-1;
  return opts.findIndex(x=>norm(x)===norm(value));
 }
 function intent(raw){
  const t=norm(raw).replace(/^(?:geremia[, ]+|ti ricordi(?: ancora)?\s+|mi ricordi\s+)/,'').replace(/[?!.]+$/,'').trim();
  if(/^(?:cosa avevo scelto|che cosa avevo scelto|quale (?:opzione |alternativa )?(?:avevo scelto|ho scelto|ho deciso)|(?:qual e la|quale) (?:mia )?scelta(?: finale)?|cosa ho deciso)$/.test(t))return ['decision'];
  if(/^(?:cosa preferivo|che cosa preferivo|quale (?:opzione |alternativa )?(?:preferivo|preferisco|mi piaceva di piu)|qual e la mia preferenza)$/.test(t))return ['preference'];
  if(/^(?:cosa mi (?:avevi )?consigliato|che cosa mi hai consigliato|cosa mi hai consigliato|quale (?:opzione |alternativa )?mi (?:avevi|hai) consigliato|quale (?:opzione |alternativa )?consigliavi|cosa mi consigliavi)$/.test(t))return ['recommendation'];
  const terse=t.match(/^(?:il |la |l')?(primo|prima|secondo|seconda|terzo|terza|ultimo|ultima)$/);
  if(terse)return ['terse',[first,second,third,last].findIndex(x=>x.test(terse[1]))];
  if(/^(?:quell[oa] di prima|quest'altro|la stessa cosa|come prima)$/.test(t))return ['referent'];
  if(!/^(?:qual(?:e|i| era| e|i sono)|cos era|cos e|com era|com e|ricordami|ripetimi|dimmi|mi dici|e l'|e la )\b/.test(t))return null;
  if(!/\b(?:opzion[ei]|alternativ[ae]|scelt[ae]|prima|seconda|terza|ultima)\b/.test(t))return null;
  if(/\b(?:mia|mio|tuo|tua|scegli|consigli|sceglieresti)\b/.test(t))return null;
  const n=[first,second,third,last].map(r=>r.test(t)).reduce((acc,on,i)=>on?[...acc,i]:acc,[]);
  if(n.length===1)return ['order',n[0]];
  if(!n.length&&/\b(?:quali|ripetimi|ricordami)\b/.test(t)&&/\b(?:opzioni|alternative)\b/.test(t))return ['list'];
  return null;
 }
 function userObservation(txt,opts){
  if(/[?]|^(?:se|forse|magari|ipotizziamo|diciamo per finta)\b/i.test(txt))return null;
  const t=clean(txt).replace(/^(?:alla fine|in realtà|anzi|no|deciso|rettifico|confermo)[ :,\s]+/i,'');
  if(/\b(?:per finta|per scherzo|forse|magari|oppure)\b/i.test(t))return null;
  const d=t.match(/^(non )?(?:ho (?:scelto|deciso di prendere)|scelgo|prendo|ho optato per|opto per|decido per|vado con|la mia scelta è)\s+(.+)$/iu);
  const p=t.match(/^(non )?(?:preferisco|preferivo|mi piace di più|la mia preferenza è|propendo per)\s+(.+)$/iu);
  if(!(d??p))return null;
  const m=d??p, k=ordinal(m[2],opts);
  return k<0||k>=opts.length?null:{kind:d?'decision':'preference',deny:!!m[1],idx:k};
 }
 function recommendation(txt,opts){
  if(/[?]|^(?:se|forse|magari|dipende|non)\b/i.test(txt))return -1;
  const m=txt.match(/^(?:il mio consiglio(?: è|:)|(?:io )?(?:ti )?consiglio|(?:io )?(?:ti )?consiglierei|(?:io )?sceglierei|(?:io )?opterei per)\s+([^.;:!?]+)(?:[.;:!]|$)/iu);
  if(!m)return -1;
  const k=ordinal(clean(m[1]),opts);
  return k>=0&&k<opts.length?k:-1;
 }
 function evidence(m){return {at:m.at,messageId:m.id??m.messageId??null};}
 function recover({history,chatId,memoryEnabled}={}){
  if(!Array.isArray(history)||!chatId)return null;
  // No implicit dips into other chats, no hidden assistant drafts, and no
  // remembered user decisions from before privacy erase/opt-out.
  let f=null,userTurn=0,eligiblePrompt=false;
  for(const m of history.slice(-400)){
   if(!m||m.synthetic!==false||m.sourceChatId!=null||m.deleted||m.redacted||!Number.isFinite(m.at)||m.chatId&&m.chatId!==chatId)continue;
   if(m.role==='user')eligiblePrompt=m.remembered===true&&!!memoryEnabled;
   if(m.role==='user'&&eligiblePrompt){
    userTurn++;
    const t=bounded(m.text), explicit=frame(t);
    if(explicit){f={options:explicit,origin:{...evidence(m),role:'user',chatId},decisions:{},userTurn};continue;}
    if(/^(?:lascia perdere (?:la scelta|il confronto)|ignora le opzioni|ritiro (?:la scelta|la preferenza)|stavo scherzando)[.!\s]*$/i.test(t)&&f){
     if(/^ritiro la scelta/i.test(t))delete f.decisions.decision;
     else if(/^ritiro la preferenza/i.test(t))delete f.decisions.preference;
     else f=null;
     continue;
    }
    const o=f&&userObservation(t,f.options);
    if(o&&(!o.deny||f.decisions[o.kind]?.idx===o.idx)){
     if(o.deny)delete f.decisions[o.kind];else f.decisions[o.kind]={...o,...evidence(m),role:'user',chatId};
    }
   }else if(m.role==='assistant'&&eligiblePrompt&&m.conversationalReply===true&&(m.kind===undefined||m.kind==='message')&&memoryEnabled){
    const t=bounded(m.text), explicit=frame(t);
    const same=f&&explicit&&explicit.length===f.options.length&&explicit.every((v,i)=>norm(v)===norm(f.options[i]));
    if(explicit&&!same)f={options:explicit,origin:{...evidence(m),role:'assistant',chatId},decisions:{},userTurn};
    const idx=f&&recommendation(t,f.options);
    if(f&&Number.isInteger(idx)&&idx>=0)f.decisions.recommendation={idx,...evidence(m),role:'assistant',chatId};
   }
  }
  return f?{...f,age:userTurn-f.userTurn}:null;
 }
 function answer(text,options={}){
  const q=intent(text);
  if(!q||!options.memoryEnabled||!options.chatId)return null;
  const f=recover(options);
  const clarify=(text='Quali alternative intendi? Non voglio spacciare per ricordo una scelta a caso.')=>({text,confidence:'insufficient',sources:[]});
  if(!f)return ['terse','referent'].includes(q[0])?null:clarify();
  if(['terse','referent'].includes(q[0])&&f.age>3)return null;
  if(q[0]==='referent')return clarify('Nel confronto ci sono più alternative. Intendi la prima o un’altra?');
  if(q[0]==='list'){
   return {text:(f.origin.role==='user'?'Mi avevi dato':'Ti avevo proposto')+' queste alternative, in quest’ordine: '+f.options.join(', ')+'.',confidence:'explicit',sources:[f.origin]};
  }
  if(q[0]==='order'||q[0]==='terse'){
   const i=q[1]===3?f.options.length-1:q[1];
   if(i>=f.options.length)return clarify('In questo confronto non c’era quell’opzione. Quale elenco vuoi riprendere?');
   return {text:'Nell’ordine '+(f.origin.role==='user'?'che mi avevi dato':'che ti avevo proposto')+', l’opzione era: '+f.options[i]+'.',confidence:'explicit',sources:[f.origin]};
  }
  const decision=f.decisions[q[0]];
  if(!decision)return clarify(q[0]==='decision'&&f.decisions.preference?'Ho una preferenza che avevi espresso, non una scelta confermata. Vuoi che ti ricordi la preferenza?':q[0]==='recommendation'?'Ricordo le alternative, ma non vedo un mio consiglio esplicito su quale scegliere.':'Ricordo le alternative, ma non vedo una conferma da attribuirti.');
  const pre={decision:'Mi avevi confermato la scelta: ',preference:'Avevi espresso una preferenza per: ',recommendation:'Ti avevo consigliato: '}[q[0]];
  return {text:pre+f.options[decision.idx]+'.',confidence:'explicit',sources:[f.origin,decision]};
 }
 const api=Object.freeze({frame,intent,recover,answer});
 g.GeremF5Options=api;
 if(typeof module!=='undefined'&&module.exports)module.exports=api;
})(globalThis);
