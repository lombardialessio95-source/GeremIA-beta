/* Local answers from the current chat. User facts and rendered calendar
   values are separate. No profile writes, stored keys or provider calls. */
(function(g){
 'use strict';
 const clean=raw=>String(raw??'').replace(/[’]/g,"'").replace(/\s+/gu,' ').trim();
 const norm=raw=>clean(raw).normalize('NFD').replace(/\p{M}/gu,'').toLowerCase().replace(/[^a-z0-9]+/g,' ').trim();
 const quotes=/[«»“”"]/;
 const prefix=/^(?:(?:lascia (?:stare|perdere)|lasciamo perdere|cambi(?:amo|o) (?:argomento|discorso|tema)|altra domanda)\s*[,.:;]\s*)/i;
 const prompt=raw=>clean(raw).replace(/^(?:(?:senti|ehi|geremia|scusa|dimmi|mi dici|per favore)[, ]+){0,3}/i,'');
 const allowed=raw=>typeof raw==='string'&&raw.length<=250&&!quotes.test(raw);
 const names=/^\p{Lu}[\p{L}'-]{1,28}(?: \p{Lu}[\p{L}'-]{1,28})?$/u;
 const person=value=>names.test(value??'')?value:null;
 const isFemale=role=>role.endsWith('a')||role==='madre';
 const local=(text,kind='fact')=>({text,kind});
 const rowsOf=rows=>Array.isArray(rows)?rows.slice(-32):[];
 const monthNames='gennaio febbraio marzo aprile maggio giugno luglio agosto settembre ottobre novembre dicembre'.split(' ');
 const dayNames='domenica lunedì martedì mercoledì giovedì venerdì sabato'.split(' ');
 const monthPattern='('+monthNames.join('|')+')';
 const dayPattern='(?:'+dayNames.map(norm).join('|')+')';
 const renderedDate=new RegExp('^(?:oggi e )?(?:'+dayPattern+' )?(?:il )?(\\d{1,2}) '+monthPattern+' (\\d{4})$');
 const offsets={ieri:-1,'l altro ieri':-2,oggi:0,domani:1,dopodomani:2};
 const relativeTime='(?:l altro ieri|ieri|oggi|domani|dopodomani)';
 const directDay=new RegExp('^(?:e (?:per )?)?(?:(?:che (?:giorno|data) (?:e|era|sara|siamo)|qual e la data)(?: (?:di )?('+relativeTime+'))?|('+relativeTime+') (?:(?:che (?:giorno|data) (?:e|era|sara))|quanti ne abbiamo|che giorno siamo)|quanti ne abbiamo(?: ('+relativeTime+'))?)$');
 const directWeek=new RegExp('^(?:e )?(?:che giorno della settimana (?:e|era|sara)|(?:che|quale) giorno (?:cade|cadra))(?: ('+relativeTime+'))?$');
 function dayRequest(raw,previous,at){
  const t=norm(prompt(raw).replace(prefix,''));
  const day=directDay.exec(t),week=directWeek.exec(t);
  const named=day?(day[1]??day[2]??day[3]??'oggi'):week?.[1];
  if(named!==undefined&&(day||week)){
   const current=new Date(at.getFullYear(),at.getMonth(),at.getDate(),12);
   current.setDate(current.getDate()+offsets[named]);
   return current;
  }
  if(!previous)return null;
  const shorthand=new RegExp('^(?:e |ma |invece )?('+relativeTime+')(?: invece)?$').exec(t);
  if(shorthand){
   const current=new Date(at.getFullYear(),at.getMonth(),at.getDate(),12);
   current.setDate(current.getDate()+offsets[shorthand[1]]);
   return current;
  }
  const delta=/^(?:e )?(?:quell[oa]|il giorno)(?: ancora)? (?:prima|precedente)(?: ancora)?$/.test(t)?-1:
   /^(?:e )?(?:quell[oa]|il giorno)(?: ancora)? (?:dopo|successivo)(?: ancora)?$/.test(t)?1:0;
  const same=week||/^(?:(?:no |non (?:il numero|la data) )?(?:(?:intendo|intendevo|volevo sapere) )?)(?:il |che |quale )?giorno della settimana(?: (?:e|era|sara))?$/.test(t);
  if(!delta&&!same)return null;
  const current=new Date(previous);
  current.setDate(current.getDate()+delta);
  return current;
 }
 function displayedDay(reply){
  const m=renderedDate.exec(norm(String(reply??'').split('.')[0]));
  if(!m)return null;
  const d=new Date(Number(m[3]),monthNames.indexOf(m[2]),Number(m[1]),12);
  return d.getDate()===Number(m[1])?d:null;
 }
 function calendar(raw,rows,now){
  // Read only the immediately preceding delivered answer. An unrelated
  // request resets the reference even if it happens to contain a weekday.
  let previous=null;
  for(let i=rows.length-1;i>=Math.max(0,rows.length-6);i--){
   const {raw,query,text}=rows[i], original=raw??query;
   if(!allowed(original)||!dayRequest(original,now,now))break;
   previous=displayedDay(text);
   if(previous||!String(text??'').endsWith('Il giorno della settimana, come hai chiesto.'))break;
  }
  const d=dayRequest(raw,previous,now);
  if(!d)return null;
  const line=dayNames[d.getDay()]+' '+d.getDate()+' '+monthNames[d.getMonth()]+' '+d.getFullYear();
  const t=norm(raw);
  if(previous&&d.getTime()===previous.getTime()&&/giorno della settimana/.test(t)){
   const day=dayNames[d.getDay()];
   return local(day[0].toUpperCase()+day.slice(1)+'. Il giorno della settimana, come hai chiesto.','calendar');
  }
  const aside=/\b(?:prima|ieri|era)\b/.test(t)?' Ho consultato il calendario. L’archivio preistorico può riposare.':
   /\b(?:domani|sara|dopo|dopodomani)\b/.test(t)?' Il calendario dice questo. I miei programmi per quel giorno restano misteriosamente vuoti.':
   ' Il calendario ha fatto quasi tutto. Io mi prendo il merito.';
  return local(line[0].toUpperCase()+line.slice(1)+'.'+aside,'calendar');
 }
 const relationPattern='fratello|sorella|madre|padre|nonna|nonno|figlio|figlia|compagno|compagna|cane|cagna|gatto|gatta|coniglio|coniglia|criceto|criceta|tartaruga|pappagallo|pappagalla|sorellina|fratellino';
 const directRelation=new RegExp('^(?:il |la )?(?:mio|mia) ('+relationPattern+') (?:invece )?(?:si chiama|è|e) (.+)$','iu');
 const additionalRelation=new RegExp('^ho (?:anche )?(?:un|una) ('+relationPattern+')(?: di nome| che si chiama|,) ?(.+)$','iu');
 function relation(raw){
  const data=prompt(raw).replace(/^(?:no|anzi|correggo|rettifico)[,: ]+/i,'').replace(/[.!]$/,'');
  const match=directRelation.exec(data)||additionalRelation.exec(data);
  const named=person(match?.[2]);
  return named?{role:match[1].toLowerCase(),name:named}:null;
 }
 function possessive(role){
  const female=isFemale(role);
  const family=/^(?:fratell|sorell|figli|compa|nonn|madre$|padre$)/.test(role);
  return (family?'':female?'la ':'il ')+(female?'tua ':'tuo ')+role;
 }
 const roleQuestion=new RegExp('^(?:e |ma |allora )?(?:come si chiama|ti ricordi come si chiama) (?:il |la )?(?:mio|mia) ('+relationPattern+')$');
 const roleDenied=new RegExp('^(?:(?:no|anzi|rettifico|correggo) )?(?:(?:il |la )?(?:mio|mia) ('+relationPattern+') non si chiama (.+)|non ho (?:mai )?detto che (?:il |la )?(?:mio|mia) ('+relationPattern+') (?:si chiama|e) (.+)|non ho (?:un|una) ('+relationPattern+'))$');
 const subjectChange=raw=>prefix.test(raw)||/^(?:lascia(?:mo)? (?:perdere|stare)|cambi(?:amo|o) (?:argomento|discorso|tema)|passiamo ad altro|altra domanda)$/.test(norm(raw));
 function relationReply(raw,rows){
  const parsed=relation(raw);
  if(parsed)return local('Quindi '+possessive(parsed.role)+' si chiama '+parsed.name+'. Le presentazioni, per fortuna, non richiedono che mi alzi.');
  const t=norm(prompt(raw));
  const named=/^(?:e )?chi (?:dei due |delle due |fra (?:loro|i due) |tra (?:loro|i due) )?si chiama (.+)$/.exec(t);
  const pronoun=/^(?:e )?(?:come si chiama (lui|lei)(?: invece)?|(lui|lei) (?:invece )?come si chiama|(?:e )?(lui|lei) invece)$/.exec(t);
  const role=roleQuestion.exec(t)?.[1];
  if(!named&&!pronoun&&!role)return null;
  const people=new Map();
  let focus=null;
  for(const row of rows.slice(-10)){
   const claim=row?.raw??row?.query;
   if(!allowed(claim)||row.synthetic)continue;
   if(subjectChange(claim)){people.clear();focus=null;continue;}
   const got=relation(claim),q=norm(prompt(claim));
   if(got){
    // A named correction replaces the matching recent referent, not all
    // siblings or pets of the same kind that the person has introduced.
    if(/^(?:no|anzi|correggo|rettifico)\b/i.test(claim)){
     const same=[...people].filter(([,v])=>v.role===got.role);
     if(focus?.role===got.role)people.delete(focus.key);
     else if(same.length===1)people.delete(same[0][0]);
    }
    const key=got.role+':'+norm(got.name);
    focus={...got,key};people.set(key,focus);continue;
   }
   if(!claim.includes('?')){
    const deny=roleDenied.exec(q);
    if(deny){
     const r=deny[1]??deny[3]??deny[5],n=deny[2]??deny[4];
     for(const [k,v] of people)if(v.role===r&&(!n||norm(v.name)===n))people.delete(k);
    }else if(focus&&/^(?:(?:no|anzi) )?non si chiama (.+)$/.test(q)&&q.endsWith(' '+norm(focus.name))){
     people.delete(focus.key);
    }else if(focus&&/^(?:era uno scherzo|ho scherzato)$/.test(q)){
     people.delete(focus.key);
    }
   }
   focus=null;
  }
  if(!people.size)return null;
  if(named){
   const matches=[...people.values()].filter(p=>norm(p.name)===named[1]);
   if(matches.length>1)return local('Mi hai dato quel nome per più di un soggetto. Di quale parli: '+matches.map(p=>possessive(p.role)).join(' o ')+'? Non tiro a sorte.');
   const hit=matches[0];
   return hit?local(hit.name+' è '+possessive(hit.role)+'. Perfino io sono riuscito a tenere in ordine le presentazioni.'):
    local('Non trovo quel nome fra le persone o gli animali che hai appena presentato. A chi ti riferisci?');
  }
  const female=pronoun&&(pronoun[1]??pronoun[2]??pronoun[3])==='lei';
  const matches=[...people.values()].filter(p=>role?p.role===role:isFemale(p.role)===female);
  if(matches.length!==1)return local('Mi serve il soggetto preciso. La telepatia è ancora fuori servizio.');
  const [hit]=matches;
  return local('Hai detto '+hit.name+'. '+(isFemale(hit.role)?'Lei':'Lui')+' compare nelle presentazioni, mica nell’anagrafe.');
 }
 const objectName=/^(?:(?:il|lo|la|i|gli|le|un|una) |l')?[\p{L}-]+(?: [\p{L}-]+){0,4}$/iu;
 const objectKey=x=>norm(x).replace(/^(?:il|lo|la|i|gli|le|l|un|una) /,'');
 const transferA=/^ho (prestato|dato|consegnato|regalato) (.+?) a (.+)$/i;
 const transferB=/^(.+?) (?:invece )?(?:l'ho|le ho|li ho|lo ho|la ho) (prestato|prestati|prestata|prestate|dato|dati|data|date|consegnato|consegnati|consegnata|consegnate|regalato|regalati|regalata|regalate) a (.+)$/i;
 const transferFuture=/^(?:ne )?regalo (.+?) a (.+)$/i;
 const recipientCorrection=/^(?:anzi|no|rettifico|mi correggo)[,: ]+a (.+?)(?:[, ]+ho sbagliato)?$/i;
 function transfer(raw){
  const q=prompt(raw).replace(/[.!]$/,'');
  const a=transferA.exec(q),b=transferB.exec(q),f=transferFuture.exec(q);
  if(!a&&!b&&!f)return null;
  const obj=a?.[2]??b?.[1]??f[1],name=person((a??b??f)[3]??f?.[2]);
  if(!name||!objectName.test(obj)||/\b(?:non|forse|se|quasi)\b/.test(norm(obj)))return null;
  return {object:obj, key:f&&/^(?:uno|una|un altro|un altra)$/.test(norm(obj))?'':objectKey(obj),name, future:Boolean(f), verb:a?.[1]??b?.[2]};
 }
 function transferVerb(verb){
  return /^(?:prestat)/.test(verb)?'prestato':/^consegnat/.test(verb)?'consegnato':/^regalat/.test(verb)?'regalato':'dato';
 }
 function transferLine(item,declared=false){
  if(item.future)return declared?'Il regalo quindi è per '+item.name+'. Io, per contratto, non impacchetto niente.':
   'Hai detto che il regalo è per '+item.name+'. La consegna, già che ci siamo, resta a te.';
  const act=transferVerb(item.verb);
  const object=item.object[0].toLowerCase()+item.object.slice(1);
  return declared?'Segno qui il passaggio: '+object+' è con '+item.name+'. Niente verbale, puoi respirare.':
   'Hai detto di aver '+act+' '+object+' a '+item.name+'. Per stavolta tengo i destinatari in ordine.';
 }
 const transferCancel=/^(?:(?:anzi|no|allora|rettifico) )?non (?:lo|la|li|le|glielo|gliela|glieli|gliele) regalo(?: piu)?$/;
 const transferWho=/^(?:e )?a chi (?:ho (prestato|dato|consegnato|regalato) (.+)|ho detto che (?:lo|la|li|le|ne) regalo|(?:lo|la|li|le|ne) regalo)$/;
 const transferHolds=/^(?:e )?(.+?) chi (?:ce l ha|lo ha|la ha|li ha|le ha)$/;
 const transferHolds2=/^(?:e )?chi ha (.+)$/;
 const transferRetract=/^(?:(?:no|anzi|rettifico)[,: ]+)?non ho (prestato|dato|consegnato|regalato) (.+?)(?: a (.+))?$/i;
 const transferReturn=/^(.+?) mi ha restituito (.+)$/i;
 const transferReturnImplicit=/^(.+?) me (?:l'ha|li ha|le ha) restituit[oaie]$/i;
 function transferStep(raw,state){
  const q=prompt(raw).replace(/[.!]$/,''),t=norm(q);
  if(subjectChange(raw))return {state:{completed:new Map(),pending:null,focus:null}};
  const current=transfer(raw);
  if(current){
   if(current.future)state.pending=current;
   else{
    state.completed.set(current.key,current);
    if(state.pending?.key===current.key)state.pending=null;
   }
   state.focus=current;
   return {state,answer:transferLine(current,true)};
  }
  const correction=person(recipientCorrection.exec(q)?.[1]);
  if(correction&&state.focus){
   const item={...state.focus,name:correction};
   if(item.future)state.pending=item;
   else state.completed.set(item.key,item);
   state.focus=item;
   return {state,answer:item.future?'Corretto. Hai detto '+correction+' per il regalo. Una sola consegna, per fortuna.':
    'Corretto: hai '+transferVerb(item.verb)+' '+item.object.toLowerCase()+' a '+correction+'. Il verbale vecchio può andare in pensione.'};
  }
  if(transferCancel.test(t)&&!raw.includes('?')&&state.pending){
   const old=state.pending;
   if(state.focus&&!state.focus.future&&state.focus.key!==old.key){
    return {state,answer:'Intendi il regalo per '+old.name+' o '+state.focus.object.toLowerCase()+' di cui parlavamo ora? Non annullo un pacco a caso.'};
   }
   state.pending=null;state.focus=null;
   return {state,answer:'Va bene, salta il regalo per '+old.name+'. Il fiocco lo conserviamo per un’altra pratica.'};
  }
  if(!raw.includes('?')){
   const retract=transferRetract.exec(q);
   if(retract&&objectName.test(retract[2])){
    const key=objectKey(retract[2]),item=state.completed.get(key);
    // Only the cited event can be retracted. A negative sentence about
    // another object/recipient does not invalidate the previous transfer.
    if(item&&transferVerb(item.verb)===retract[1].toLowerCase()&&(!retract[3]||norm(item.name)===norm(retract[3]))){
     state.completed.delete(key);state.focus=null;
     return {state,answer:'Tolgo quel passaggio: non hai '+transferVerb(item.verb)+' '+item.object.toLowerCase()+' a '+item.name+'. Non segno movimenti immaginari.'};
    }
    state.focus=null;return {state};
   }
   const explicit=transferReturn.exec(q),implicit=transferReturnImplicit.exec(q);
   const name=person((explicit??implicit)?.[1]),key=explicit&&objectName.test(explicit[2])?objectKey(explicit[2]):implicit&&state.focus&&!state.focus.future?state.focus.key:null;
   const hit=key&&state.completed.get(key);
   if(name&&hit&&norm(name)===norm(hit.name)){
    const item={...hit,returned:true};
    state.completed.set(key,item);state.focus=item;
    return {state,answer:name+' ti ha restituito '+item.object.toLowerCase()+'. Almeno questo viaggio di andata e ritorno è finito.'};
   }
  }
  const who=transferWho.exec(t);
  const holds=transferHolds.exec(t)??transferHolds2.exec(t);
  if(who||holds){
   const key=objectKey(who?.[2]??holds?.[1]??'');
   const item=key?state.completed.get(key):state.pending;
   // Pending intention is not a property claim.
   if(item){
    state.focus=item;
    if(holds&&item.returned)return {state,answer:'Ora è di nuovo in tuo possesso: '+item.object.toLowerCase()+'. Niente altre commissioni.'};
    if(who?.[1]&&who[1]!=='dato'&&transferVerb(item.verb)!==who[1])return {state,answer:'Mi hai detto di aver '+transferVerb(item.verb)+' '+item.object.toLowerCase()+' a '+item.name+', non hai specificato '+(who[1]==='prestato'?'un prestito':who[1]==='regalato'?'un regalo':'una consegna')+'. Non cambio il tipo di passaggio a caso.'};
    return {state,answer:transferLine(item)};
   }
   state.focus=null;
   if(holds&&state.pending?.key===key)return {state,answer:'Hai detto che vuoi regalarlo a '+state.pending.name+', non che lo hai già consegnato. Non so chi lo abbia adesso.'};
   return {state};
  }
  state.focus=null;return {state};
 }
 function transferReply(raw,rows){
  let state={completed:new Map(),pending:null,focus:null};
  for(const row of rows.slice(-12)){
   const claim=row?.raw??row?.query;
   if(!allowed(claim)||row.synthetic)continue;
   state=transferStep(claim,state).state;
  }
  const response=transferStep(raw,state);
  return response.answer?local(response.answer):null;
 }
 function residenceReply(raw,rows){
  const t=norm(prompt(raw));
  const current=g.GeremF6FComprehension?.residence?.(prompt(raw));
  const question=/^(?:e |ma |allora )?(?:dove (?:vivo|abito|risiedo)(?: quindi| allora| io)?|(?:ti ricordi|ricordi|sai) dove (?:vivo|abito)|come si chiama (?:la citta|il posto) dove (?:vivo|abito))$/.test(t);
  const same=/^(?:no )?non mi sono trasferit[oa](?: mica)?$/.test(t);
  if(!question&&!current?.present&&!same)return null;
  let home=null, location=null;
  for(const row of rows){
   const claim=row?.raw??row?.query;
   if(!allowed(claim)||row.synthetic)continue;
   const update=g.GeremF6FComprehension?.residence?.(prompt(claim));
   if(update?.current){if(update.previous||home&&norm(home)!==norm(update.current))location=null;home=update.current;}
   if(update?.present)location=update.present;
   const q=norm(prompt(claim));
   const deny=/^(?:(?:no|anzi|rettifico|correggo) )?(?:non (?:abito|vivo|risiedo) (?:piu )?(?:a|in)|non ho (?:mai )?detto (?:che )?(?:abito|vivo|risiedo) (?:a|in)) (.+)$/.exec(q);
   if(!claim.includes('?')&&(deny&&home&&deny[1]===norm(home)||/^(?:ho scherzato sulla residenza|ho scherzato su dove abito)$/.test(q)))home=null;
   const returnPlace=/^(?:ora |adesso )?sono tornat[oa] (?:a|in) (.+)$/.exec(q)?.[1];
   if(!claim.includes('?')&&returnPlace&&home&&returnPlace===norm(home))location=null;
  }
  if(current?.present)return local('Ora sei a '+current.present+'. '+(home?'Come residenza mi hai detto '+home+'. Anche col mio senso dell’orientamento le distinguo.':'Per sapere dove abiti mi serve un dato in più.'));
  if(same&&home)return local('Ho capito. La tua residenza resta '+home+'. Il curriculum da traslocatore posso ancora risparmiarmelo.');
  if(question&&home)return local('In questa chat mi hai detto che abiti a '+home+'.'+(location&&location!==home?' Ora sei a '+location+' per un periodo.':' Fine del mistero catastale.'));
  return question?local('Non trovo una residenza confermata in questa chat. Mi dici dove abiti?'):null;
 }
 function reply(raw,prior,{now=new Date()}={}){
  if(!allowed(raw))return null;
  const rows=rowsOf(prior);
  return calendar(raw,rows,now)||relationReply(raw,rows)||transferReply(raw,rows)||residenceReply(raw,rows);
 }
 g.GeremF15ControlContext=Object.freeze({reply});
 if(typeof module==='object')module.exports=g.GeremF15ControlContext;
})(globalThis);
