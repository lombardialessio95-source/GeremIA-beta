(function(g){
 'use strict';
 const clean=s=>String(s??'').normalize('NFD').replace(/\p{M}/gu,'').toLowerCase().replace(/[^a-z0-9]+/g,' ').trim();
 const tokens=s=>s.split(' ').filter(Boolean);
 const filler=new Set('il lo la le gli i un una uno mi ma di da del dei in su a che per me con fare come ce sto ti nel non al'.split(' '));
 const useful=s=>tokens(s).filter(w=>!filler.has(w));
 const normalize=s=>clean(s).replace(/\bun c ho\b/g,'non ho').replace(/\b(piglia|pigliano|pigliava|pigliare)\b/g,'prende').replace(/\bc un\b/g,'con un').replace(/\bcmq\b/g,'comunque').replace(/\bnn\b/g,'non').replace(/\bxche\b/g,'perche').replace(/\bcell\b/g,'cellulare').replace(/\b(icche|icche falla|che un)\b/g,'che').replace(/\bdeh\b/g,' ').replace(/\s+/g,' ').trim();
 const corrections=/^(?:(?:eh|no|ma) )?(?:in realta\b|(?:avevo|ho) detto\b|intendo(?:vo)?\b|volevo dire\b|correggo\b|non (?:quello|quella|ho detto|parlavo|e|mi riferivo)\b|hai (?:capito male|frainteso)\b|ti sbagli\b)|\bnon (?:intendo|intendevo|parlo di|parlavo di)\b/;
 const denial=/\bnon (?:sto )?(?:parlando|parlo|parlavo|intendo|intendevo|mi riferisco) (?:d[ei]|del(?:la|lo|le|li)?|all[ao]?|a)\b/;
 const returning=/\b(?:tornando|torniamo|riprendiamo|ritorniamo|riprendendo|prima parlavamo|come dicevamo)\b/;
 const switchCue=/\b(?:cambio (?:di )?(?:tema|argomento|discorso)|parliamo d altro|passiamo a|lascia (?:stare|perdere)|lasciamo (?:stare|perdere)|a proposito di)\b/;
 const followCue=/^(?:(?:e|ma|allora|eh|si|dai|senti|no|insisto|ok) )*(?:perche|come mai|come faccio|come (?:lo|la|li|le|ne|capisco)\b|dipende\b|funziona\b|un altro consiglio\b|dimm\w*|voglio (?:tutti )?i dettagli|mi dici|(?:non ho (?:ben )?capito|mi ripeti|me lo ripeti|me lo dici|puoi dirmi|mi chiarisci|mi fai (?:capi\w*|vedere))|spiega\w*|dettagli\w*|sii piu precis\w*|approfond\w*|continua|ecco|ancora|quindi|fammi capi\w*|che significa|che tipo sei|cioe|e se|da cosa|quanto|quando|che faccio|e allora)\b/;
 const shortFollow=/^(?:(?:e|ma|dai|allora|eh|no) )*(?:da dove (?:inizio|comincio|parto)|come (?:inizio|comincio|parto|ripasso|procedo|rimedio|mi regolo|mi presento|mi preparo|miglioro)|(?:un|una) (?:esempio|idea|consiglio|dritta)|argomenta|presentati)\b/;
 const indirect=/^(?:e |ma |se |allora )|\b(?:lo fa|la fa|succede|faccio|lo metto|la metto|ce lo|il primo|la prima|l altro|primo foglio|piu spess\w*)\b/;
 const who=/^(?:ehi |ciao )?(?:chi sei|come ti chiami|come ti devo chiamare|tu chi saresti|tu chi sei)\b/;
 const moodKey=m=>clean(m?.id??m?.name??m);
 // Surface preference varies independently of thread depth, using whole authored lines.
 const temperaments=Object.freeze({
  'assonnato':{gag:12,voice:'short'},'scocciato':{gag:24},
  'incazzato':{gag:34,early:true,voice:'short'},'sarcastico':{gag:18,voice:'dry'},
  'annoiato':{gag:30,early:true,voice:'short'},'egocentrico':{gag:22,voice:'ego'},
  'inspiegabilmente gentile':{gag:8,patient:true,voice:'long'}
 });
 function tonePool(pool,voice){
  if(!voice||!Array.isArray(pool)||pool.length<2)return pool;
  const ranked=[...pool].sort((a,b)=>{
   const n=x=>voice==='ego'?Number(/\b(?:io|me|mio|mia)\b/i.test(x))*300+x.length:
    voice==='dry'?Number(/[.:;?]/.test(x))*3-x.length/100:voice==='short'?-x.length:x.length;
   return n(b)-n(a);
  });
  return ranked;
 }
 const distanceOne=(a,b)=>{
  if(Math.abs(a.length-b.length)>1)return false;
  if(a.length>b.length)[a,b]=[b,a];
  let i=0,j=0,n=0;
  while(i<a.length&&j<b.length){if(a[i]===b[j]){i++;j++;continue;}if(++n>1)return false;
   if(a.length===b.length){if(a[i+1]===b[j]&&a[i]===b[j+1])return a.slice(i+2)===b.slice(j+2);i++;}j++;}
  return n+(j<b.length?1:0)===1;
 };
 const hints={
  'stampante':['stampatrice','printer'],
  'wifi':['wi fi','wireless','segnale di casa'],
  'javascript':['css','html','foglio di stile','layout html'],
  'fidanzata':['alla mia ragazza','alla mia fidanzata'],
  'senso della vita':['senso di alzarsi','senso di vivere'],
 };
 function find(input,active,topics){
  const words=useful(input),padded=' '+input+' ';
  let items=[];
  for(const t of topics){
   const anchors=(t.anchors??[]).flatMap(a=>[a,...(hints[clean(a)]??[])]).map(normalize);
   const clues=(t.clues??[]).map(normalize);
   let score=0,exact=0,best=0;
   for(const a of new Set(anchors)){
    if(!a)continue;const len=tokens(a).length;
    if(padded.includes(' '+a+' ')){best=Math.max(best,len>1?6+Math.min(len-2,2):4);exact++;continue;}
    if(len===1&&a.length>=6&&words.some(w=>w.length>=5&&!(w==='consiglio'&&a==='coniglio')&&distanceOne(a,w)))best=Math.max(best,3);
   }
   for(const a of new Set(clues))if(a&&padded.includes(' '+a+' '))score+=tokens(a).length>1?2:1;
   let total=best+Math.min(score,3)+Math.min(2,Math.max(0,exact-1));
   if(total>=4&&t.id===active)total+=0.1;
   if(total>=4||best===3&&!active&&words.some(w=>w.length>=8))items.push({t,total,best});
  }
  items.sort((a,b)=>b.total-a.total||b.best-a.best);
  if(!items.length||items[0].best===0)return null;
  if(items[1]&&Math.abs(items[0].total-items[1].total)<0.2&&items[0].t.family!==items[1].t.family)return null;
  return items[0].t;
 }
 const safeDefaults={
  unknown:['Ho colto la sicurezza con cui lo dici. Il resto mi è arrivato senza didascalia.','Dimmi qual è il pezzo importante. Il resto lo posso ignorare con più professionalità.','Manca il soggetto. Di solito la colpa è mia, già che ci sono.'],
  thanks:['Figurati. Anzi, se qualcuno chiede, non mi sono nemmeno mosso.','Prego. Non affezionarti a questo livello di servizio.'],
  laughter:['Ridi pure. Io qui sto costruendo una reputazione pessima con impegno.','Lo so. Fa più ridere da questa parte dello schermo.'],
  correction:['Ah, quel pezzo lì. Potevi dirlo subito. Sì, lo so che l’avevi detto.','Sì, avevo preso l’altra strada. Il navigatore non ero io. Più o meno.'],
  shift:['Cambiato argomento? Ottimo. Quello vecchio stava iniziando a chiedermi gli straordinari.','Va bene, pagina nuova. Spero più corta della precedente.'],
  identity:['GeremIA. La “IA” non sta per “instancabile assistente”.','GeremIA. Un nome molto più ambizioso della mia voglia di lavorare.'],
  greeting:['Ciao. Sei arrivato nel mio momento preferito: quello in cui non stavo facendo niente.','Oh, ciao. Dì pure, ma non farmi pentire del saluto.'],
  unknownFollow:['Posso dirti qualcosa in più se mi dici di che cosa. Sì, è un requisito fastidioso.','Quale parte intendi? Mi sono perso il soggetto, non l’occasione di lamentarmi.']
 };
 function create({rng=Math.random}={}){
  const salt=Math.floor(rng()*0x100000000)>>>0;
  let revision=0,state={active:null,depth:0,previous:[],recent:[],lastQuestion:'',lastText:''};
  const proposals=new WeakMap();
  function hash(s){let h=(2166136261^salt)>>>0;for(const c of s){h=Math.imul(h^c.codePointAt(0),16777619)>>>0;}return h;}
  function plan(message,{mood='scocciato'}={}){
   const input=normalize(message),authoring=g.GeremF8Content??{},topics=authoring.topics??[];
   const prev=state, current=topics.find(t=>t.id===prev.active), m=moodKey(mood);
   const style=temperaments[m]??temperaments.scocciato;
   const pick=(lines,extra='')=>{
    const pool=Array.isArray(lines)?lines.filter(s=>typeof s==='string'&&s.trim()):[];
    const fresh=pool.filter(x=>!prev.recent.includes(x));const ready=fresh.length?fresh:pool.filter(x=>x!==prev.lastText);
    const source=ready.length?ready:pool;
    const shape=m==='assonnato'||m==='annoiato' ? x=>x.length<100
      :m==='incazzato' ? x=>/\b(?:basta|no|molla|finito|cazzo|merda)\b/i.test(x)
      :m==='egocentrico' ? x=>/\b(?:io|me|mio|mia)\b/i.test(x)
      :m==='sarcastico' ? x=>/[.;:] .*\b/.test(x)
      :m==='inspiegabilmente gentile' ? x=>!/\b(?:cazzo|merda|levati|stupido)\b/i.test(x)
      :null;
    const fitted=shape?source.filter(shape):[];
    const valid=fitted.length>=2?fitted:source;
    const choice=hash(input+'|'+extra+'|'+revision+'|'+m);
    const ordered=style.voice&&choice%4!==0?tonePool(valid,style.voice):valid;
    const i=style.voice&&choice%4!==0?0:choice%valid.length;
    return ordered[i]??'Mi manca un pezzo. E speravo fosse quello che potevo saltare.';
   };
   const common=(k)=>pick(authoring.common?.[k]??safeDefaults[k],k);
   let topic=current,depth=prev.depth,event='unknown',line='',lastQuestion=prev.lastQuestion,gag=null;
   const laugh=/^(?:ah+|ahah\w*|ha(?:ha)+|lol|mi fai ridere|mi hai fatto ridere|che ridere)(?: (?:ah+|ahah\w*|ha(?:ha)+|lol|comunque|davvero|okay|ok))*$/.test(input)||/^\s*[😂🤣😆]+\s*$/.test(String(message));
   const thanks=/^(?:(?:ah(?:ah)?|ok|va bene|perfetto|ottimo) )?(?:grazie(?: mille| tante| davvero)?|ti ringrazio|gentilissim[oa])(?: (?:ah(?:ah)*|ok|era quello|era proprio quello|ora ho capito|ho capito|sei stato utile))?$/.test(input);
   const returningNow=returning.test(input),switched=switchCue.test(input),denied=denial.test(input),correction=corrections.test(input)||denied;
   const subjectInput=correction&&/[,:;]/.test(String(message))
      ?normalize(String(message).split(/[,:;]/).filter(v=>v.trim()).at(-1)):input;
   const withoutIdioms=subjectInput.replace(/\b(?:da capo|a capo|in capo a)\b/g,' ');
   let explicit=denied&&subjectInput===input?null:find(withoutIdioms,prev.active,topics);
   if(explicit?.id==='identity'&&current?.id==='job'&&/\b(?:presento|presentarmi)\b/.test(input)&&!who.test(input))explicit=current;
   const moreSpecific=returningNow?[prev.active,...prev.previous]:[prev.active];
   if(explicit&&moreSpecific.some(id=>id?.startsWith(explicit.id+'_'))){
    const related=moreSpecific.find(id=>id?.startsWith(explicit.id+'_'));
    const carry=topics.find(t=>t.id===related);
    if(carry)explicit=carry;
   }
   const question=String(message).includes('?')||followCue.test(input)||shortFollow.test(input)||/^(?:mi |ti )?(?:puoi|potresti|vorrei|sai|voglio)\b/.test(input);
   const repeated=input.length>7&&input===prev.lastQuestion;
   const newSubject=/\b(?:come (?:si|posso|faccio a) (?:ripara\w*|cucin\w*|cambi\w*|scriv\w*|costrui\w*)|che ne pensi di|cosa sai d[ie]|parlami d[ie]|dimmi qualcosa su)\b/.test(input)
     && !/\b(?:lo|la|ne|quest\w*|quell\w*|prima|sopra|dietro)\b/.test(input);
   const activeClue=current&&tokens(input).length<=13&&!newSubject&&!explicit&&
      (current.clues??[]).some(a=>(' '+input+' ').includes(' '+normalize(a)+' '));
   const mild=/^(?:lo dico davvero|e vero|era (?:vero|quello|proprio)|(?:ma )?mica|non scherzo|dico sul serio)\b/.test(input);
   const insist=repeated||!newSubject&&(shortFollow.test(input)||followCue.test(input)||(question&&(indirect.test(input)||activeClue)));
   if(!input&&!laugh){line=common('unknown');topic=null;depth=0;}
   else if(laugh||thanks){event=laugh?'laughter':'thanks';line=common(event);}
   else if(who.test(input)){event='identity';line=common(event);const next=topics.find(t=>t.id==='identity');depth=next?.id===prev.active?depth:1;topic=next??null;}
   else if(/^(?:ciao|salve|buondi|buongiorno|buonasera|ehi)(?: geremia| bello| a te)?$/.test(input)){
    event='greeting';line=common(event);
   }else if(correction){
    event='correction';
    const refused=denied?find(input.replace(denial,''),null,topics):null;
    if(refused?.id===current?.id&&refused){topic=null;depth=0;lastQuestion='';}
    if(explicit&&(!topic||explicit.id!==topic.id)){topic=explicit;depth=1;line=pick(topic.open,'correction');lastQuestion='';}
    else if(topic){const lines=topic.correct??topic.correction;line=lines?pick(lines,'correction'):common(event);}
    else line=common(event);
   }else if(switched&&!explicit){event='switch';topic=null;depth=0;lastQuestion='';line=common(event);}
   else {
    if(returningNow){
     topic=explicit??topics.find(t=>t.id===prev.previous.find(id=>id!==prev.active))??current;
     depth=topic?1:0;event=topic?'return':'unknownFollow';lastQuestion='';
    }else if(explicit&&(!current||explicit.id!==current.id||switched)){
     topic=explicit;depth=1;event=current?'switch':'open';lastQuestion='';
    }else if((explicit||current&&(insist||activeClue||mild))&&current){
     topic=current;
     if(insist||question){depth=prev.depth+1;event='follow';}
     else {event='related';depth=prev.depth;}
    }else {
     event=insist?'unknownFollow':'unknown';topic=null;depth=0;lastQuestion='';
    }
    if(!topic)line=common(event);
    else {
     const quick=style.early,patient=style.patient;
     const at=event==='related'?Math.min(2,Math.max(1,depth)):depth;
     const stage=at<=2?at:at<=3&&patient?2:at<=3?3:at<=4&&!quick?4:at<=5&&patient?4:5;
     const key=['open','open','detail','deflect','mock','last'][stage];
     const moodLines=topic.byMood?.[m]?.[key];
     const contextual=isSpecific(topic,input,key);
     line=pick(contextual??moodLines??topic[key]??topic.open,topic.id+key);
     if(event==='follow'&&question)lastQuestion=input;
     if(stage===5&&event==='follow'&&depth>=4){
      const r=hash(topic.id+'|'+revision+'|'+m+'|proposal')%100;
      if(r<style.gag)gag=m==='incazzato'||r%3===0?'strike':r%3===1?'ghost':null;
     }
    }
   }
   const order=[...(prev.active&&prev.active!==topic?.id?[prev.active]:[]),...prev.previous].filter(id=>id!==topic?.id);
   const next={active:topic?.id??null,depth,previous:[...new Set(order)].slice(0,30),lastQuestion,lastText:line,recent:[...prev.recent,line].slice(-28)};
   const result=Object.freeze({text:line,topic:next.active,stage:Math.min(depth,5),event,suggestedGag:gag});
   proposals.set(result,{next,revision});return result;
  }
  function isSpecific(t,input,key){
   const areas=t.sub??t.aspects;if(!Array.isArray(areas))return null;
   for(const a of areas){if((a.anchors??[]).some(w=>(' '+input+' ').includes(' '+normalize(w)+' '))&&a[key]?.length)return a[key];}
   return null;
  }
  function commit(p){const rec=proposals.get(p);if(!rec||rec.revision!==revision)return false;state=rec.next;revision++;return true;}
  function reset(){revision++;state={active:null,depth:0,previous:[],recent:[],lastQuestion:'',lastText:''};}
  function snapshot(){return {...state,previous:[...state.previous],recent:[...state.recent]};}
  return Object.freeze({plan,commit,reset,snapshot});
 }
 g.GeremF8=Object.freeze({create,normalize});
})(globalThis);
