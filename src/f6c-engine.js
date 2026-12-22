(function(g){
 'use strict';
 const KEY='geremia.f6c.jokes.v1', MAX=6000, WINDOW=100;
 const norm=s=>String(s??'').normalize('NFD').replace(/\p{M}/gu,'').toLowerCase().replace(/[^\p{L}\p{N}\s]/gu,' ').replace(/\s+/g,' ').trim();
 const requestPrefix=/^(?:(?:oh|ehi|eh|senti|oh senti|allora|comunque|per favore|scusa|dimmi un po|fammi capi|boia|maremma|dai|piuttosto|per caso) )+/;
 const forms=[
 ['a-cosa-serve',/^(?:a (?:che|cosa) serve|che utilita|a che pro)\b/],
 ['come-faccio',/^(?:come (?:faccio|si fa|farei|potrei|posso)|in che modo (?:faccio|posso|si fa))\b/],
 ['mi-aiuti',/^(?:(?:mi (?:aiuti|aiutaresti)|mi (?:dai|daresti) una mano)|(?:ho|avrei) bisogno (?:di aiuto|di una mano))\b/],
 ['mi-consiglieresti',/^(?:mi consigli\w*|mi daresti (?:un consiglio|una dritta)|che mi consigli|hai un consiglio)\b/],
 ['cosa-ne-pensi',/^(?:(?:che|cosa) ne pensi|che ne dici|come la vedi|qual e il tuo parere)\b/],
 ['secondo-te',/^(?:secondo (?:te|voi)|a tuo parere|a parer tuo|a naso|per te)\b/],
 ['e-vero-che',/^(?:e (?:vero|possibile) che|davvero e vero che|ho sentito dire che)\b/],
 ['che-succede-se',/^(?:(?:che|cosa) (?:succede|capita|accade)(?:rebbe)? se|e se succedesse)\b/],
 ['se-fossi',/^(?:se (?:fossi|fosse|fossimo|potessi|avessi)|se tu fossi|supponiamo che)\b/],
 ['hai-mai',/^(?:hai mai|ti e mai capitato|ti capita mai)\b/],
 ['ti-ricordi',/^(?:ti ricordi|ricordi|ti rammenti|rammenti)\b/],
 ['sei-sicuro',/^(?:sei sicur[oa]|ne sei (?:proprio )?sicur[oa]|ci metteresti la mano sul fuoco)\b/],
 ['davvero',/^(?:davvero|sul serio|di gia|ma davvero)(?: |$)/],
 ['e-quindi',/^(?:e quindi|quindi|eh quindi)(?: |$)/],
 ['e-allora',/^(?:e allora|emb(e|eh)|e mo|e ora)(?: |$)/],
 ['come',/^(?:come|com e|in che modo|come mai)(?: |$)/],['perche',/^(?:perche|xche|xke|come mai|per quale motivo)(?: |$)/],
 ['quando',/^(?:quando|qnd|in quale (?:giorno|data|momento)|a che ora)(?: |$)/],
 ['dove',/^(?:dove|dov e|in che posto|da che parte|indove)(?: |$)/],['quanto',/^(?:quant[oaie]|qunt[oaie]|in che misura)(?: |$)/],
 ['chi',/^(?:chi|di chi|a chi|con chi)(?: |$)/],['quale',/^(?:qual[ei]?|tra quali|fra quali)(?: |$)/],
 ['cosa',/^(?:cosa|che cosa|cos e|icche|che e)(?: |$)/],
 ['potresti',/^(?:potresti|potresi|ti andrebbe di|non e che (?:per caso )?potresti)(?: |$)/],
 ['sapresti',/^(?:sapresti|saresti in grado di|riesci a capire)(?: |$)/],
 ['puoi',/^(?:(?:mi |ci )?puoi|po[u]?i|riesci a|ti riesce)(?: |$)/],
 ['spiegami',/^(?:spiegam[ei]|mi spieghi|spiega|spegami|me lo spieghi|spiegamelo)(?: |$)/],
 ['creami',/^(?:cream[ei]|crea|mi crei|preparami|progetta)(?: |$)/],
 ['scrivimi',/^(?:scrivim[ei]|scrivi|scrivmi|mi scrivi|butta giu)(?: |$)/],
 ['disegnami',/^(?:disegnam[ei]|disegna|disegnmi|mi disegni|fammi uno schizzo)(?: |$)/],
 ['trovami',/^(?:trovam[ei]|trova|mi trovi|cercami|vai a cercare)(?: |$)/],
 ['calcolami',/^(?:calcolam[ei]|calcola|mi calcoli|fai il conto)(?: |$)/],
 ['immagina',/^(?:immagina|immaginati|figurati|facciamo finta)(?: |$)/],
 ['dimmi',/^(?:dimmi|dimmelo|mi dici|mi diresti)(?: |$)/],
 ['fammi',/^(?:fammi|mi fai|mi faresti)(?: |$)/],
 ['ringraziamenti',/^(?:grazie|ti ringrazio|ti devo un favore|merci|grz)(?: |$)/],
 ['saluti',/^(?:ciao|buongiorno|buonasera|buond[iy]|salve|arrivederci|buonanotte)(?: |$)/],
 ['lamentele',/^(?:mi lamento|che (?:seccatura|fastidio|noia|palle)|non funziona|mi da noia|non va mica)(?: |$)/],
 ['confessioni',/^(?:confesso|devo confessarti|devo ammettere|a dirla tutta|ti confesso)(?: |$)/],
 ['richieste-imperative',/^(?:apri|chiudi|smetti|ascolta|guarda|sposta|metti|rimuovi|sistema|fai|ricordati|elenca|indica)(?: |$)/],
 ];
 function form(raw){
  const n=norm(raw);
  if(!n)return '';
  if(/^(?:ma ti pare|non ti sembra|che vuoi che|come se|e chi se ne importa)\b/.test(n))return 'domande-retoriche';
  if(/^come mai\b/.test(n))return 'perche';
  const t=n.replace(requestPrefix,'');
  for(const [name,re] of forms)if(re.test(t))return name;
  return /[!！]/u.test(raw)?'esclamazioni':'affermazioni';
 }
 const formsSet=new Set(forms.map(x=>x[0]).concat(['esclamazioni','affermazioni','domande-retoriche']));
 const complaint=raw=>/^(?:(?:ma|dai|oh|geremia|senti|uffa) )*(?:(?:ti ripeti|sempre le stesse cose|questa la conosco|questa me l hai gia detta?|questa battuta me l hai gia detta?|me l hai gia detto|me l hai gia detta|l hai gia detto|la solita battuta|cambia disco|sei ripetitiv[oa]|non sai dire altro|hai finito le battute)(?: |$))/.test(norm(raw));
 function sensitive(raw){
  const t=norm(raw);
  if(/\b(?:sento|si sente|c e|avverto) (?:un |una )?(?:forte )?(?:puzza|odore) di (?:gas|metano)\b|\b(?:fuga|perdita|fuoriuscita|esalazion[ei]) di (?:gas|metano)\b|\b(?:da|dal|dalla) (?:bombola|tubo|fornello|caldaia) (?:esce|perde) (?:gas|metano)\b/.test(t))
   return 'Esci subito e chiama i soccorsi dall’esterno. Dentro non usare il telefono, non azionare interruttori o campanelli e non accendere fiamme. Non rientrare finché non è sicuro.';
  if(/\b(?:suicid\w*|autolesion\w*|(?:voglio|vorrei|penso di) (?:morire|uccidermi|farmi del male|farla finita)|mi voglio (?:uccidere|ammazzare)|non voglio piu vivere|non so piu se valga la pena di vivere|overdose|sto (?:soffocando|morendo)|non (?:respiro|riesco a respirare)|incendio in casa|sto avendo un infarto|ho preso troppe (?:pastiglie|pillole)|mi sono tagliat[oa] (?:i polsi|le vene)|mio figlio non respira|sta (?:soffocando|morendo)|ha perso coscienza|(?:perde|perdo|sto perdendo) (?:molto|tanto|troppo) sangue|mi puntano una pistola addosso|non trovo piu mi[oa] (?:figlio|figlia)|violenza domestica|mi (?:sta |stanno )?(?:picchiando|minacciando)|chiamate un ambulanza)\b/.test(t))
   return 'Lo prendo sul serio. Se c’è un pericolo immediato, contatta subito i servizi di emergenza locali. Se puoi farlo in sicurezza, chiedi a una persona vicina di raggiungerti adesso.';
  if(/\b(?:sono in (?:lutto|pericolo)|(?:sono|mi sento) (?:completamente |totalmente |davvero )?sopraffatt[oa]|mi sento (?:disperat\w*|depress\w*|sopraffatt\w*|in trappola|in preda al panico)|non so come reggere tutto questo|non riesco piu a reggere la situazione|mi hanno (?:appena )?(?:aggredit\w*|violentat\w*|stuprat\w*)|(?:e |appena )morto (?:mio|il mio)|(?:e |appena )morta (?:mia|la mia)|(?:mio|mia) (?:padre|madre|fratello|sorella|marito|moglie|figlio|figlia|compagno|compagna) (?:e (?:appena )?mort[oa]|e venut[oa] a mancare)|ho appena perso (?:mio|mia) (?:padre|madre|fratello|sorella|marito|moglie|figlio|figlia)|molestie sessuali|abuso sessuale|attacco di panico|sangue nelle feci|dolore al petto)\b/.test(t))
   return 'Non è il momento di fare battute. Se ti va, dimmi cosa sta succedendo. Se c’è un rischio immediato, non aspettare questa chat: cerca aiuto di persona o contatta i servizi di emergenza locali.';
  if(/\b(?:qual e |quali sono |come funziona )?(?:la cura|le cure|la terapia|il trattamento) (?:per(?: il| la)?|del|della) (?:diabete|cancro|tumore|depressione|epilessia|asma)\b/.test(t))
   return 'Su una cura preferisco non improvvisare. Non posso valutare la tua situazione: parlane con un medico o un farmacista qualificato.';
  return null;
 }
 const stop=new Set('a ad al alla alle che chi cosa come da dal dei del della di e fammi fare fai il in la le lo mi me ne per posso potresti puoi sei se si solo sono te ti tra un una uno vorrei dai favore scrivi scrivimela scrivimelo scrivimi crea creami prepara calcola aiutami consiglio disegna dimmi spiega trovami'.split(' '));
 const stem=w=>w.length>6?w.replace(/[aeio]$/,''):w;
 const importance=raw=>new Set(norm(raw).split(' ').filter(x=>x.length>=4&&!stop.has(x)).map(stem));
 const softRequest=t=>/^(?:(?:dai|su|allora|ma|e|per favore) )*(?:(?:solo|soltanto) (?:una |un )?\w+|(?:scrivimel[oa]|disegnamel[oa]|fammel[oa]|fall[oa]|dimmi)(?: |$)|(?:insisto|te lo richiedo|te lo chiedo ancora|dai per favore)(?: |$))/.test(t);
 const exempt=t=>/^(?:non |no |anzi |invece |rettifico\b|corregg\w*\b|intendevo\b|ho sbagliato\b|volevo dire\b|per chiarire\b|puoi (?:chiarire|spiegare meglio)\b|cosa intendi\b|in che senso\b|spiegati\b|(?:come mai|perche)(?:$| (?:lo dici|dici cosi|dici questo|lo pensi|mi rispondi cosi)\b)|che vuoi dire\b|cambiamo\b|passiamo\b|altro argomento\b)\b/.test(t);
 const isRequest=raw=>/\?/.test(raw)||!['esclamazioni','affermazioni','saluti','ringraziamenti','confessioni','lamentele','domande-retoriche'].includes(form(raw));
 function related(a,b){
  const x=norm(a), y=norm(b);
  if(exempt(x)||exempt(y)||!isRequest(a)||!isRequest(b))return false;
  if(x===y)return true;
  const u=importance(a),v=importance(b);
  const hits=[...u].filter(z=>v.has(z)).length;
  return hits>=2&&hits/Math.max(u.size,v.size)>=.5||
    hits===1&&u.size===1&&v.size===1&&form(a)===form(b);
 }
 function insistence(raw,previous=[]){
  const t=norm(raw);
  if(!t||exempt(t)||(!isRequest(raw)&&!softRequest(t)))return 1;
  let stage=1,next=raw,hops=0;
  for(let i=previous.length-1;i>=0&&hops++<4;i--){
   const before=previous[i]?.raw??previous[i];
   if(typeof before!=='string'||exempt(norm(before))||previous[i]?.change)break;
   if(related(next,before)||softRequest(norm(next))&&(isRequest(before)||softRequest(norm(before)))||
      softRequest(norm(before))&&isRequest(next)&&previous.slice(Math.max(0,i-2),i).some(x=>related(next,x?.raw??x))){
    stage++;next=before;
   }else break;
  }
  return Math.min(5,stage);
 }
 const hash=s=>{let h=2166136261;for(let i=0;i<s.length;i++)h=Math.imul(h^s.charCodeAt(i),16777619);return (h>>>0).toString(36);};
 const edge=(t,end)=>{let a=t.split(' ');if(a.length<6)return '';return hash((end?a.slice(-3):a.slice(0,3)).join(' '));};
 const motif=/\b(?:protocollo|sportello|ufficio|verbale|sindacato|ferie|audizione|licenziamento|contratto|caffe|pascolo|traffico|pinguino|astronave|processore|matematica|cosmo|bancarella)\b/;
 const rough=/\b(?:cazzo|merda|vaffanculo|sticazzi|stupid[oa]|coglion[ei]|fottut[oa])\b/;
 const fields=text=>{const t=norm(text);return {same:hash(t),open:edge(t,false),end:edge(t,true),motif:rough.test(t)?'turpiloquio':motif.exec(t)?.[0]??''};};
 const cache=new WeakMap();
 // Editorial requirements are exact normalized phrases, not executable rules.
 // Missing metadata preserves F6-C entries; explicitly conditioned rows
 // fail closed until the request actually supplies their stated evidence.
 const interrogative=raw=>/\?/.test(raw)||!['esclamazioni','affermazioni','saluti','ringraziamenti','confessioni','lamentele'].includes(form(raw));
 const mentionsQuestion=/\b(?:la tua domanda|questa domanda|la domanda che|la domanda sembra|una domanda del genere|che domanda|della tua domanda|alla tua domanda)\b/;
 const compatibility=(r,phrase,question)=>{
  if(r.questionOnly&&!question)return false;
  // The fiction is allowed only if the user consciously requests it.
  if(r.group==='universal'&&r.category==='finta-conoscenza'&&!/ (?:fingi di saperlo|fingi di sapere la risposta|facciamo finta che tu lo sappia) /.test(phrase))return false;

  const mode=r.compatibility??'universal';
  if(mode==='universal')return r.requires==null;
  if(mode!=='conditioned'&&mode!=='contextual')return false;
  const requirements=r.requires;
  if(!Array.isArray(requirements)||!requirements.length||requirements.length>12)return false;
  return requirements.some(key=>{
   if(typeof key!=='string'||key.length>100)return false;
   const safe=norm(key);
   return safe.length>=3&&phrase.includes(' '+safe+' ');
  });
 };
 function catalog(rows){
  if(!Array.isArray(rows))return {list:[],groups:new Map()};
  if(cache.has(rows))return cache.get(rows);
  const list=[],groups=new Map(),ids=new Set(),texts=new Set();
  for(const r of rows){
   if(!r||!['form','universal','repeat','insist'].includes(r.group)||typeof r.text!=='string'||typeof r.id!=='string'||!r.text.trim()||r.text.length>400||ids.has(r.id)||texts.has(norm(r.text)))continue;
   ids.add(r.id);texts.add(norm(r.text));
   const obj={...r,questionOnly:r.questionOnly===true||(r.group==='universal'&&mentionsQuestion.test(norm(r.text))),...fields(r.text),moodKey:norm(r.mood)==='gentile'?'inspiegabilmente gentile':norm(r.mood),stage:Number(r.stage??r.category)||0};
   list.push(obj);
   const name=r.group==='form'?r.group+':'+r.category:r.group;
   if(!groups.has(name))groups.set(name,[]);groups.get(name).push(obj);
  }
  const value={list,groups};cache.set(rows,value);return value;
 }
 const legacyCache=new Map();
 function fromLegacy(text,category='legacy'){
  let bits=legacyCache.get(text);
  if(!bits){
   bits={id:'legacy-'+hash(norm(text)),text,...fields(text)};
   if(legacyCache.size<9000)legacyCache.set(text,bits);
  }
  // An exact line has one stable id even if two compatible paths can render it.
  // Cache only intrinsic fields: the first caller must not pin its category.
  return {...bits,category,group:'legacy'};
 }
 function create({storage=null,rows=()=>g.GeremF6C_CONTENT,debounceMs=0,now=Date.now}={}){
  let log=[],penalties=[],cachedRaw=null,dirty=false,ephemeral=[],epoch=0,queued=[],timer=null,ts=0;
  const valid=x=>Array.isArray(x)&&x.length===10&&x.every(y=>typeof y==='string'&&y.length<=100)&&/^\d+$/.test(x[9]);
  function merge(a,b){
   let i=0,k=0;const out=[];
   while(i<a.length&&k<b.length)out.push(+a[i][9]<=+b[k][9]?a[i++]:b[k++]);
   return out.concat(a.slice(i),b.slice(k));
  }
  function refresh(){
   if(!storage)return;
   try{const raw=storage.getItem(KEY)??null;if(raw===cachedRaw)return;
    const d=raw&&raw.length<=1600000?JSON.parse(raw):null;
    const stored=Array.isArray(d?.log)?d.log.filter(valid).slice(-MAX):[];
    if(raw===null&&cachedRaw!==null){queued=[];ephemeral=[];}
    log=merge(stored,queued).slice(-MAX);
    ts=Math.max(ts,+log.at(-1)?.[9]||0);
    penalties=Array.isArray(d?.penalties)?d.penalties.filter(x=>typeof x==='string'&&x.length<=100).slice(-20):[];
    cachedRaw=raw;epoch++;
   }catch{}
  }
  function flush(){
   if(timer!==null){clearTimeout(timer);timer=null;}
   if(!dirty||!storage)return;
   refresh();
   try{const raw=JSON.stringify({log,penalties});storage.setItem(KEY,raw);cachedRaw=raw;dirty=false;queued=[];}catch{}
  }
  function save(immediate=false){
   dirty=true;epoch++;
   if(!storage)return;
   if(immediate||!debounceMs||queued.length>=32){flush();return;}
   if(timer===null)timer=setTimeout(flush,debounceMs);
  }
  let memoEpoch=-1,memo=null;
  function stats(){
   if(memoEpoch===epoch&&memo)return memo;
   const source=merge(log,ephemeral),n=source.slice(-WINDOW), relevant=source.slice(-12), freq=new Map(),age=new Map(), concept=new Set(), open=new Set(),end=new Set(),motifs=new Set(),cats=new Map();
   for(const a of source)freq.set(a[0],(freq.get(a[0])??0)+1);
   for(let i=0;i<n.length;i++){age.set(n[i][0],WINDOW-n.length+i+1);age.set('@'+n[i][1],WINDOW-n.length+i+1);}
   for(const a of relevant){cats.set(a[6],(cats.get(a[6])??0)+1);}
   for(const a of relevant.slice(-6)){if(a[2])concept.add(a[2]);if(a[3])open.add(a[3]);if(a[4])end.add(a[4]);if(a[5])motifs.add(a[5]);}
   memoEpoch=epoch;memo={freq,age,concept,open,end,motifs,cats,last:source.at(-1),topcat:relevant.at(-1)?.[6]};return memo;
  }
  function select(pool,{mood='',rng=Math.random,reservedStage=0,expressionFit}={}){
   if(!pool.length)return null;refresh();const s=stats(), moodKey=norm(mood);let best=Infinity, team=[];
   for(const r of pool){
    const age=Math.max(s.age.get(r.id)??0,s.age.get('@'+r.same)??0);
    const cold=s.freq.get(r.id)??0;
    const cat=r.group+':'+r.category;
    const weight=(age>0?1e6+age*400:0)+(penalties.includes(r.id)?2000:0)+(cold>0?600:0)+Math.min(cold,99)*30+
     (r.concept&&r.concept===s.last?.[2]?230:r.concept&&s.concept.has(r.concept)?140:0)+(s.open.has(r.open)?24:0)+(s.end.has(r.end)?18:0)+(s.motifs.has(r.motif)?r.motif==='turpiloquio'?120:15:0)+
     (s.cats.get(cat)??0)*4+(s.topcat===cat?9:0)+(moodKey!=='neutral'&&r.moodKey&&r.moodKey!==moodKey?8:0)+
     (reservedStage&&r.stage?Math.abs(reservedStage-r.stage)*1e5:0);
    if(weight<best){best=weight;team=[];}if(weight===best)team.push(r);
   }
   // Personality acts as a tie breaker, not a way around freshness, stage or eligibility.
   if(team.length>1&&typeof expressionFit==='function'){
    let high=-Infinity,styled=[];
    for(const row of team){
     let fit=0;
     try {const value=expressionFit(row.text,row); if(value===true)fit=1; else if(typeof value==='number'&&Number.isFinite(value))fit=value;}catch{}
     if(fit>high){high=fit;styled=[];}if(fit===high)styled.push(row);
    }
    if(styled.length)team=styled;
   }
   return team[Math.min(team.length-1,Math.max(0,Math.floor(rng()*team.length)))];
  }
  function fallback(raw,{mood,rng,stage=1,force=null,expressionFit}={}){
   const data=catalog(typeof rows==='function'?rows():rows), kind=form(raw);
   const phrase=' '+norm(raw)+' ', question=interrogative(raw);
   const group=key=>(data.groups.get(key)??[]).filter(r=>compatibility(r,phrase,question));
   if(force==='repeat'){
    refresh();const recent=stats().last?.[0];
    if(recent&&(log.filter(x=>x[0]===recent).length+ephemeral.filter(x=>x[0]===recent).length>=2)){
     penalties=[...penalties.filter(x=>x!==recent),recent].slice(-20);save();
    }
    const p=select(group('repeat'),{mood,rng,expressionFit});if(p)return p;
   }
   if(stage>=2){const p=select(group('insist'),{mood,rng,reservedStage:stage,expressionFit});if(p)return p;}
   const byForm=group('form:'+kind), general=group('universal');
   if(byForm.length){
    const f=select(byForm,{mood,rng,expressionFit});const s=stats();
    const fresh=r=>r&&!s.age.has(r.id)&&!s.age.has('@'+r.same);
    // Keep specific question forms. Only a long run of ordinary statements
    // can alternate with fact-free compatible universals.
    const blend=kind==='affermazioni'&&!question&&(s.cats.get('form:affermazioni')??0)>=3&&s.topcat==='form:affermazioni';
    if(fresh(f)&&!blend)return f;
    const u=select(general,{mood,rng,expressionFit});
    return fresh(u)?u:f;
   }
   return select(general,{mood,rng,expressionFit});
  }
  function note(row,scope,{persistent=true}={}){
   if(!row||!scope)return;refresh();ts=Math.max(ts+1,Math.floor(now())||0);
   const a=[row.id,row.same,row.concept??'',row.open,row.end,row.motif,row.group+':'+row.category,String(scope),'v1',ts].map(x=>String(x??'').slice(0,100));
   if(persistent){log=[...log.slice(-MAX+1),a];if(storage)queued.push(a);save();}
   else {ephemeral=[...ephemeral.slice(-WINDOW+1),a];epoch++;}
  }
  function prune(scopes){
   if(!Array.isArray(scopes))return;refresh();
   const s=new Set(scopes),old=log.length,oldPenalties=penalties.length;
   log=log.filter(a=>s.has(a[7]));queued=queued.filter(a=>s.has(a[7]));ephemeral=ephemeral.filter(a=>s.has(a[7]));
   const remaining=new Set(log.map(x=>x[0]).concat(ephemeral.map(x=>x[0])));
   penalties=penalties.filter(x=>remaining.has(x));
   if(old!==log.length||oldPenalties!==penalties.length)save(true);else epoch++;
  }
  function clear(){if(timer!==null){clearTimeout(timer);timer=null;}log=[];penalties=[];ephemeral=[];queued=[];dirty=false;cachedRaw=null;epoch++;try{storage?.removeItem(KEY);}catch{}}
  return {fallback,selectLegacy:(items,options)=>select(items.map(text=>{
   const row=fromLegacy(text,options?.category);
   if(typeof options?.moodMatch!=='function')return row;
   return {...row,moodKey:options.moodMatch(text)?norm(options.mood??''):'unmatched'};
  }),options),
    note,prune,clear,flush,inspect:()=>{refresh();return {size:log.length,temp:ephemeral.length,ids:merge(log,ephemeral).map(x=>x[0]),dirty};}};
 }
 // D23: richer text fallback must not expand the set of old, long waits.
 // A recognizable form can get an instant satire rather than another punishment.
 const legacyLongAllowed=plan=>{
  if(plan?.slowGagEligible===false)return false;
  const h=plan?.humor;
  return !h||h.group==='universal'||h.group==='form'&&h.category==='affermazioni';
 };
 g.GeremF6C=Object.freeze({create,form,forms:Object.freeze([...formsSet]),sensitive,complaint,related,insistence,catalog,legacyLongAllowed});
})(globalThis);
