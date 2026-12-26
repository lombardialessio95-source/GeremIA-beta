/* F5-B: evidence-only associations over one conversation's retained user messages. */
(function(g){
 'use strict';
 const norm=s=>String(s??'').normalize('NFD').replace(/\p{M}/gu,'').toLowerCase().replace(/’/g,"'").replace(/\s+/g,' ').trim();
 const groups=Object.freeze({
  cane:'cane',cani:'cane',gatto:'gatto',gatti:'gatto',fratello:'fratello',fratelli:'fratello',sorella:'sorella',sorelle:'sorella',
  amico:'amico',amici:'amico',amica:'amica',amiche:'amica',compagno:'compagno',compagna:'compagna',
  padre:'padre',madre:'madre',mamma:'madre',papà:'padre',papa:'padre',figlio:'figlio',figli:'figlio',figlia:'figlia',figlie:'figlia',
  criceto:'criceto',coniglio:'coniglio',conigli:'coniglio',cugino:'cugino',cugini:'cugino',cugina:'cugina',cugine:'cugina',
  collega:'collega',colleghi:'collega',colleghe:'collega',vicino:'vicino',vicina:'vicina',pappagallo:'pappagallo',pappagalli:'pappagallo',canarino:'canarino',canarini:'canarino',tartaruga:'tartaruga',tartarughe:'tartaruga',moglie:'moglie',marito:'marito',
  automobile:'auto',macchina:'auto',auto:'auto',bici:'bici',bicicletta:'bici',moto:'moto',
  telefono:'telefono',cellulare:'telefono',dispositivo:'dispositivo',computer:'computer',
  progetto:'progetto',progetti:'progetto',hobby:'hobby',animale:'animale',volpe:'volpe',asina:'asina',
  oggetto:'oggetto',gallina:'gallina',maestro:'maestro',maestra:'maestra',socio:'socio',socia:'socia'
 });
 const word=String.raw`[\p{Lu}][\p{L}]{1,28}(?:[-'][\p{Lu}][\p{L}]{1,28})?`;
 const knownJobs=new Set('meccanico meccanica insegnante medico medica infermiere infermiera architetto architetta programmatore programmatrice operaio operaia elettricista veterinario veterinaria fotografo fotografa avvocato avvocata falegname cuoco cuoca psicologo psicologa ingegnere ingegnera impiegato impiegata tecnico tecnica autista giornalista musicista artigiano artigiana'.split(' '));
 const label=String.raw`[\p{L}]+`;
 const roleLead=String.raw`(?:(?:il|la|lo|i|le|gli) )?mi(?:o|a|ei|e) `;
 const invalid=/^(?:non\b|se\b|forse\b|magari\b|immagina\b|supponi\b|mettiamo\b|facciamo finta\b|per esempio\b)/;
 const blocked=/\b(?:oppure|forse|magari|non so|stavo scherzando|per gioco|per esempio|per finta|se fosse|se fossi)\b/;
 const colors=Object.freeze({
  nero:'nero',nera:'nero',neri:'nero',nere:'nero',bianco:'bianco',bianca:'bianco',bianchi:'bianco',bianche:'bianco',
  grigio:'grigio',grigia:'grigio',grigi:'grigio',grigie:'grigio',marrone:'marrone',marroni:'marrone',
  rosso:'rosso',rossa:'rosso',rossi:'rosso',rosse:'rosso',fulvo:'fulvo',fulva:'fulvo',fulvi:'fulvo',fulve:'fulvo',
  arancione:'arancione',arancioni:'arancione',beige:'beige',biondo:'biondo',bionda:'biondo'
 });
 const omitted=new Set('non forse niente nessuno oggi domani prima dopo ora pure qui lui lei sempre qualcosa uno due mio mia loro scusa geremia'.split(' '));
 const nameOK=n=>typeof n==='string'&&!omitted.has(norm(n))&&new RegExp('^'+word+'$','u').test(n);
 // The capitalized unquoted proper name Mia is also a possessive when
 // written lower-case. Accept it only in the complete explicit naming
 // predicates above, never as an ordinary trait subject or fragment.
 const explicitNameOK=n=>nameOK(n)||n==='Mia';
 const own=(obj,key)=>Object.hasOwn(obj,key)?obj[key]:undefined;
 function parse(text){
  let s=String(text??'').normalize('NFC').replace(/’/g,"'").trim().replace(/\s+/g,' ');
  if(!s||s.length>200||/[?\n«»"“”<>\p{C}]/u.test(s))return null;
  s=s.replace(/[.!]+$/,'').trim().replace(/^(?:Il|La|Lo|I|Le|Gli|Mio|Mia)\b/, p=>p.toLowerCase());
  const corrective=/^(?:anzi|in realtà|in realta|correggo|rettifico|preciso|no)\s*[,:\s]\s*/i;
  const corrected=corrective.test(s);
  s=s.replace(corrective,'').replace(/^(?:Il|La|Lo|I|Le|Gli|Mio|Mia)\b/, p=>p.toLowerCase());
  if(blocked.test(norm(s)))return null;
  const compound=s.match(/^(?:(?:ciao|salve|ehi|buongiorno|buonasera)[, ]+)?((?:io\s+)?(?:mi chiamo|il mio nome (?:è|e))\s+[^,;]+?)(?:\s*[,;]\s*(?:e\s+)?|\s+e\s+)((?:(?:il|la|lo)\s+)?mi(?:o|a)\s+.+|ho un(?:a)?\s+.+)$/iu);
  if(compound&&g.GeremiaPersonal?.interpret(compound[1])?.fact?.kind==='name'){
   const linked=parse(compound[2]);if(linked?.op==='name'&&!linked.former)return linked;return null;
  }
  // Strip conversational openers only before a self-anchored possession
  // or relationship, never before a hypothetical or quoted speaker.
  s=s.replace(/^(?:(?:ehi|senti|oh|comunque|a proposito|giusto per dirtelo)[,:]?\s+){1,2}(?=(?:ho un|(?:il|la|mio|mia) ))/iu,'')
   .replace(/^(?:Il|La|Lo|I|Le|Gli|Mio|Mia)\b/,v=>v.toLowerCase());
  const match=(pattern)=>s.match(new RegExp(pattern,'u'));
  // Intentionally require uppercase proper-name shape; verbs, time adjuncts
  // and phrases about a person cannot count as an identifying predicate.
  let m=match('^'+roleLead+'('+label+') (?:ora )?(?:si chiama|si chiamava) ('+word+')$');
  let relation=m&&own(groups,norm(m[1]));
  if(relation&&explicitNameOK(m[2]))return {op:'name',relation,names:[m[2]],former:/\bsi chiamava\b/.test(s),corrected};
  m=match('^'+roleLead+'('+label+') (?:risponde al nome di|porta il nome di) ('+word+')$');
  relation=m&&own(groups,norm(m[1]));
  if(relation&&explicitNameOK(m[2]))return {op:'name',relation,names:[m[2]],former:false,corrected};
  m=match('^'+roleLead+'('+label+') non si chiama ('+word+')$');
  relation=m&&own(groups,norm(m[1]));
  if(relation&&explicitNameOK(m[2]))return {op:'deny',relation,names:[m[2]],corrected:true};
  m=match('^[Hh]o un(?:a)? ('+label+') (?:di nome|che si chiama) ('+word+')$');
  relation=m&&own(groups,norm(m[1]));
  if(relation&&explicitNameOK(m[2]))return {op:'name',relation,names:[m[2]],former:false,corrected};
  m=match('^[Hh]o due ('+label+')[,:] (?:si chiamano )?('+word+') e ('+word+')$');
  relation=m&&own(groups,norm(m[1]));
  if(relation&&explicitNameOK(m[2])&&explicitNameOK(m[3])&&norm(m[2])!==norm(m[3]))return {op:'name',relation,names:[m[2],m[3]],former:false,corrected};
  m=match('^[Hh]o un(?:a)? ('+label+') (?:chiamat[oa]|battezzat[oa]) ('+word+')$');
  relation=m&&own(groups,norm(m[1]));
  if(relation&&explicitNameOK(m[2]))return {op:'name',relation,names:[m[2]],former:false,corrected};
  if(invalid.test(norm(s)))return null;
  m=match('^('+word+') (non )?(?:è|e|era|è di colore) ('+label+')$');
  if(m&&nameOK(m[1])&&own(colors,norm(m[3])))return {op:'trait',name:m[1],key:'colore',value:own(colors,norm(m[3])),display:m[3],negated:!!m[2],former:/\bera\b/.test(s),corrected};
  const place=word+String.raw`(?:(?: (?:di|del|della|in|sul|sulla))? `+word+'){0,3}';
  m=match('^(?:('+word+')|'+roleLead+'('+label+')) (?:lavora|lavorava) (?:a|in) ('+place+')$');
  if(m&&(nameOK(m[1])||own(groups,norm(m[2]))))return {op:'trait',name:m[1],relation:m[2]&&own(groups,norm(m[2])),key:'lavoro',value:norm(m[3]),display:m[3],former:/\blavorava\b/.test(s),corrected};
  m=match('^(?:('+word+')|'+roleLead+'('+label+')) (?:vive|abita|abitava|viveva) (?:a|in) ('+place+')$');
  if(m&&(nameOK(m[1])||own(groups,norm(m[2]))))return {op:'trait',name:m[1],relation:m[2]&&own(groups,norm(m[2])),key:'residenza',value:norm(m[3]),display:m[3],former:/\b(?:viveva|abitava)\b/.test(s),corrected};
  m=match('^(?:('+word+')|'+roleLead+'('+label+')) (?:fa|è|lavora come|faceva) (?:(?:il|la|lo|un|una) )?('+label+')$');
  if(m&&knownJobs.has(norm(m[3]))&&(nameOK(m[1])||own(groups,norm(m[2]))))return {op:'trait',name:m[1],relation:m[2]&&own(groups,norm(m[2])),key:'professione',value:norm(m[3]),display:m[3],former:/\bfaceva\b/.test(s),corrected};
  return null;
 }
 function eligible(m,id){
  return m&&m.role==='user'&&m.synthetic===false&&m.remembered===true&&
   (m.sourceChatId==null)&&!m.deleted&&!m.redacted&&(!m.chatId||m.chatId===id)&&Number.isFinite(m.at);
 }
 // A definite article without a possessive is not a new personal fact.
 // Only an explicit correction next to an existing, unique, same-chat
 // name reference can replace that name.
 function correctionCandidate(text){
  const m=String(text??'').normalize('NFC').replace(/’/g,"'").trim().replace(/[.!]+$/,'').match(new RegExp('^(?:no|anzi|correggo|in realtà|in realta)[,: ]+(?:il|la|lo) ('+label+') (?:ora )?si chiama ('+word+')$','iu'));
  const rel=m&&own(groups,norm(m[1]));
  return rel&&explicitNameOK(m[2])?{op:'name',relation:rel,names:[m[2]],former:false,corrected:true}:null;
 }
 function correctionAnchored(p,previous,byGroup){
  if(!p||!previous||!p.relation)return false;
  const old=parse(previous.text),q=query(previous.text);
  const related=old?.op==='name'&&old.relation===p.relation||q?.type==='name'&&q.relation===p.relation&&!q.plural;
  const existing=[...(byGroup.get(p.relation)??[])].filter(x=>x.status==='current');
  return related&&existing.length===1;
 }
 function contextualCorrection(raw,{history,chatId,memoryEnabled}={}){
  if(!memoryEnabled||!Array.isArray(history))return null;
  const candidate=correctionCandidate(raw);if(!candidate)return null;
  const rows=history.slice();
  const lastUser=rows.findLastIndex(r=>r?.role==='user');
  if(lastUser>=0&&String(rows[lastUser].text??'').trim()===String(raw).trim())rows.splice(lastUser);
  const prev=rows.findLast(r=>r?.role==='user');
  if(!eligible(prev,chatId))return null;
  const graph=index({history:rows,chatId,memoryEnabled});
  return correctionAnchored(candidate,prev,graph.byGroup)?candidate:null;
 }
 function index({history,chatId,memoryEnabled}={}){
  const events=[],byGroup=new Map(), people=new Map();
  if(!memoryEnabled||!chatId||!Array.isArray(history))return {events,byGroup,people};
  let previousOffset=-1,previousUser=null;
  for(const [offset,m] of history.slice(-400).entries()){
   if(!eligible(m,chatId)){if(m?.role==='user')previousUser=null;continue;}
   const priorUser=previousUser;previousUser=m;
   const priorOffset=previousOffset;previousOffset=offset;
   const source={chatId,messageId:m.id??m.messageId??null,at:m.at,offset};
   let p=parse(m.text);
   if(!p){const candidate=correctionCandidate(m.text);if(correctionAnchored(candidate,priorUser,byGroup))p=candidate;}
   if(!p){
    // Retractions scoped to the immediately preceding factual association,
    // never to claims made by the assistant or from unrelated conversations.
    if(/^(?:no[, ]+)?(?:(?:prima )?stavo scherzando|era uno scherzo|ritiro quello che ho appena detto)[.! ]*$/.test(norm(m.text))){
     const latest=events.at(-1);
     if(latest&&latest.source.offset===priorOffset&&latest.status==='current'){
      latest.status='retracted'; latest.retraction=source;
      if(latest.op==='name'){
       for(const entry of latest.names){const e=people.get(latest.relation+':'+norm(entry));if(e?.fact===latest)e.status='retracted';}
      }
     }
    }
    continue;
   }
   const fact={...p,confidence:'explicit',status:p.former?'historical':p.op==='deny'||p.negated?'negated':'current',source};
   if(p.op==='name'||p.op==='deny'){
    const existing=byGroup.get(p.relation)??new Set();
    if(p.corrected&&p.op==='name'&&!p.former){
     for(const e of (Array.from(existing).filter(e=>e.status==='current').length<=1||p.names.length>1?existing:[]))if(e.status==='current'&&!p.names.some(n=>norm(n)===norm(e.name))){
      e.status='corrected';e.correctedBy=source;
      if(e.fact.names.length===1){e.fact.status='corrected';e.fact.correctedBy=source;}
     }
    }
    for(const name of p.names){
     const key=p.relation+':'+norm(name), prior=people.get(key);
     if(p.op==='deny'){
      if(prior?.status==='current'){prior.status='negated';prior.correctedBy=source;if(prior.fact.names.length===1){prior.fact.status='negated';prior.fact.correctedBy=source;}}
     }else if(!p.former){
      if(prior){prior.status='current';prior.fact=fact;prior.name=name;}
      else {const e={relation:p.relation,name,status:'current',fact,traits:new Map()};existing.add(e);people.set(key,e);}
     }
    }
    byGroup.set(p.relation,existing);
   }else{
    const candidates=[...people.values()].filter(e=>e.status==='current'&&(p.name?norm(e.name)===norm(p.name):e.relation===p.relation));
    if(candidates.length!==1)continue;
    const entity=candidates[0], traits=entity.traits.get(p.key)??[];
    fact.entity=entity.name;fact.entitySource=entity.fact.source;
    if(!p.former)for(const previous of traits)
     if(previous.status==='current'&&(!p.negated||previous.value===p.value)){previous.status=p.negated?'negated':'corrected';previous.correctedBy=source;}
    traits.push(fact);entity.traits.set(p.key,traits);
   }
   events.push(fact);
  }
  return {events,byGroup,people};
 }
 // Remove only conversational openings, not negation/hypothesis. In a
 // correction such as "No, volevo sapere..." the following question is the act.
 function questionText(text){
  let q=norm(text).replace(/[?.!]+$/,'').trim();
  q=q.replace(/^(?:(?:no|scusa|senti|allora|ehi|geremia|a proposito|a pensarci|a riguardo|comunque)[, ]+|e\s+|dimmi\s+|mi sapresti dire\s+){1,5}/,'');
  q=q.replace(/^(?:(?:volevo (?:sapere|chiederti)|intendevo(?: chiederti)?|intendo chiederti|non ho (?:ben )?capito|non ricordo|mi sfugge|ti chiedevo|ti ho chiesto|mi dici|mi diresti|mi puoi dire|potresti dirmi|sai|ti ricordi(?: ancora)?)\s+(?:per caso\s+)?){1,3}/,'');
  return q.replace(/[, ]+(?:per favore|per piacere)$/,'').trim();
 }
 function query(text){
  const q=questionText(text);
  // Anaphoric requests must not be sent to a different character's identity
  // matcher. Focus is resolved later from eligible user evidence in this chat.
  if(/^(?:qual e il suo nome|che nome ha|come si chiama(?: (?:lui|lei))?|il suo nome|il nome di (?:lui|lei))$/.test(q))return {type:'implicit',key:'name'};
  if(/^(?:quali sono i loro nomi|come si chiamano(?: loro)?|i loro nomi)$/.test(q))return {type:'implicit',key:'name',plural:true};
  let implicit=q.match(/^(dove (?:lavora|abita|vive)|che lavoro fa|che mestiere fa|di che colore e|che colore ha)(?: (lui|lei))?$/);
  if(implicit)return {type:'implicit',key:implicit[1]==='dove lavora'?'lavoro':implicit[1].startsWith('dove')?'residenza':/^che (?:lavoro|mestiere)/.test(implicit[1])?'professione':'colore'};
  const bare=q.match(/^(?:come si chiam(a|ano)|(?:qual e )?il nome (?:del|della)|che nome ha) (?:(?:il|la|lo|i|le|gli) )?([a-z]+)$/);
  if(bare&&own(groups,bare[2]))return {type:'name',relation:own(groups,bare[2]),plural:bare[1]==='ano',bare:true};
  let m=q.match(/^(?:come (?:(?:ti )?(?:ho|avevo) detto che )?si chiam(?:a|ano)|qual e il nome di|che nome ha|il nome di)\s+(?:(?:il|la|lo|i|le|gli) )?mi(?:o|a|ei|e) ([a-z]+)$/);
  if(m&&own(groups,m[1]))return {type:'name',relation:own(groups,m[1]),plural:/chiamano/.test(q)};
  m=q.match(/^(?:(?:(?:del |della )?mi(?:o|a) ([a-z]+),? )?(?:che nome|quale nome) (?:ti |t')?(?:avevo|ho) (?:detto|dato)(?: (?:per|del|della) (?:il |la )?mi(?:o|a) ([a-z]+))?)$/);
  if(m&&own(groups,m[1]??m[2]))return {type:'name',relation:own(groups,m[1]??m[2]),plural:false,recentName:true};
  m=q.match(/^(?:qual(?:e|i)|chi) (?:de[il](?: mie[io]| mia)? |delle mie |tra i miei |tra le mie )([a-z]+) (?:e|sono|ha il pelo) ([a-z]+)$/);
  if(m&&own(groups,m[1])&&own(colors,m[2]))return {type:'trait',relation:own(groups,m[1]),key:'colore',value:own(colors,m[2])};
  m=q.match(/^(?:dove|in che citta) lavora (?:(?:il|la|lo) )?mi(?:o|a) ([a-z]+)$/);
  if(m&&own(groups,m[1]))return {type:'trait',relation:own(groups,m[1]),key:'lavoro'};
  m=q.match(/^(?:di che colore e|che colore ha) (?:(?:il|la|lo) )?mi(?:o|a) ([a-z]+)$/);
  if(m&&own(groups,m[1]))return {type:'trait',relation:own(groups,m[1]),key:'colore'};
  m=q.match(/^(?:dove (?:abita|vive)|in che citta (?:abita|vive)) (?:(?:il|la|lo) )?mi(?:o|a) ([a-z]+)$/);
  if(m&&own(groups,m[1]))return {type:'trait',relation:own(groups,m[1]),key:'residenza'};
  m=q.match(/^(?:che lavoro fa|che mestiere fa|qual e la professione di) (?:(?:il|la|lo) )?mi(?:o|a) ([a-z]+)$/);
  if(m&&own(groups,m[1]))return {type:'trait',relation:own(groups,m[1]),key:'professione'};
  // Named references are safe only if the graph can prove a unique entity.
  m=q.match(/^(dove lavora|dove abita|dove vive|che lavoro fa|che mestiere fa|di che colore e) ([a-z]+)$/);
  if(m&&!new Set(['lei','lui','loro','geremia','quello','questa','questo','quella','oggi','domani','adesso']).has(m[2]))
   return {type:'named',name:m[2],key:m[1]==='dove lavora'?'lavoro':m[1].startsWith('dove')?'residenza':m[1].startsWith('che')?'professione':'colore'};
  return null;
 }
 // Focus is reconstructed from the nearest meaningful USER turn, never
 // guessed from a generated joke or fetched globally. A topic break, an
 // unremembered/synthetic user row, or competing anchors are hard boundaries.
 function focus(text,options,graph){
  const focusRows=options.focusHistory??options.history;
  const history=Array.isArray(focusRows)?focusRows.slice(-24):[];
  let users=history.filter(m=>m?.role==='user');
  if(users.length&&norm(users.at(-1).text)===norm(text))users=users.slice(0,-1);
  let bridges=0;
  for(let i=users.length-1;i>=0;i--){
   const m=users[i];if(!eligible(m,options.chatId))return null;
   const candidate=query(m.text), claim=parse(m.text);
   let list=null;
   if(claim&&claim.op==='name'&&!claim.former){
    list=[...graph.people.values()].filter(e=>e.status==='current'&&e.relation===claim.relation&&claim.names.some(n=>norm(n)===norm(e.name)));
   }else if(claim&&claim.op==='trait'){
    list=[...graph.people.values()].filter(e=>e.status==='current'&&(claim.name?norm(e.name)===norm(claim.name):e.relation===claim.relation));
   }else if(candidate?.relation&&!candidate.bare){
    list=[...(graph.byGroup.get(candidate.relation)??[])].filter(e=>e.status==='current');
   }else if(candidate?.type==='named'){
    list=[...graph.people.values()].filter(e=>e.status==='current'&&norm(e.name)===candidate.name);
   }else if(candidate?.type==='implicit'||candidate?.bare||/^(?:ok|va bene|capito|ho capito|grazie(?: mille)?|ah|si|certo)[.! ]*$/.test(norm(m.text))){
    if(++bridges>3)return null;continue;
   }else return null; // No proven anchor after intervening topic/negation.
   return list?.length?list:null;
  }
  return null;
 }
 function answer(text,options={}){
  const q=query(text);
  if(!q||!options.memoryEnabled||!options.chatId)return null;
  const graph=index(options);
  const contextual=q.type==='implicit'||q.bare;
  const items=contextual?focus(text,options,graph):q.type==='named'?[...graph.people.values()].filter(e=>norm(e.name)===q.name):[...(graph.byGroup.get(q.relation)??[])];
  const entities=(items??[]).filter(e=>e.status==='current'&&(!q.bare||e.relation===q.relation));
  if(q.type==='named'&&!entities.length)return null;
  const missingLines=[
   'In questa conversazione non ho un ricordo sicuro. Puoi dirmelo tu; improvvisare un’identità è troppo lavoro.',
   'Non lo trovo in questa chat. Mi dai il dato? Le mie supposizioni non hanno il diritto di voto.',
   'Qui non ho una fonte affidabile. Prima di fare un figurone al contrario, me lo ridici?',
   'Questo dettaglio non mi risulta. Dimmelo di nuovo: le informazioni inventate non fanno meno fatica.',
   'Da ciò che trovo in questa chat non posso dirlo. Preferisco chiedere a te anziché a un fantasma.',
   'Non lo so con certezza. Se vuoi riportare il dato qui, lo tengo distinto dalle mie ipotesi.',
   'Non ho un precedente utilizzabile. Aiutami col dato, non con un’altra domanda a sorpresa.',
   'Ci manca l’informazione, non il mio coraggio. Se me la ripeti evito di tirare a indovinare.',
   'A questa chat manca un dettaglio per risponderti. Il numero di parole non può compensare quel dettaglio.',
   'Non trovo una risposta certa nelle battute precedenti. Me la suggerisci tu, invece di lasciarmi inventare?',
   'Quel dato non emerge dai messaggi che ho qui. Dimmelo di nuovo, senza ricorrere al processo alle intenzioni.',
   'Posso solo dirti che non lo vedo in questa chat. Per confermarlo mi serve che me lo dica tu.'
  ];
  const missing=()=>({text:options.chooseStatic?.(missingLines,'memoria-riscontro-assente')||missingLines[0],sources:[],confidence:'insufficient'});
  if(!entities.length&&contextual)return {text:'A chi ti riferisci? Mi serve un nome o un soggetto preciso. La telepatia è ancora fuori servizio.',sources:[],confidence:'insufficient'};
  if(!entities.length)return missing();
  if(q.type==='name'||q.type==='implicit'&&q.key==='name'){
   // A recall question about the name just supplied can use fresh singular
   // evidence; ordinary questions and explicitly plural introductions cannot.
   const last=graph.events.findLast(e=>e.op==='name'&&e.relation===q.relation&&e.status==='current');
   const recent=options.history?.slice(-10).filter(m=>eligible(m,options.chatId))??[];
   const recentClaims=recent.map(m=>({m,p:parse(m.text)})).filter(({p})=>p?.op==='name'&&p.relation===q.relation&&!p.former);
   const lastExplicit=recentClaims.at(-1)?.m;
   const id=lastExplicit?.id??lastExplicit?.messageId??null;
   const focused=q.recentName&&last?.names.length===1&&lastExplicit&&
    (id!==null?id===last.source.messageId:lastExplicit.at===last.source.at)&&
    !entities.some(e=>e.fact.names.length>1)&&
    !recentClaims.some(({p})=>p.names.some(n=>norm(n)!==norm(last.names[0])));
   const selected=!q.plural&&focused?entities.filter(e=>e.fact===last):entities;
   const recentRows=(options.history??[]).slice(-24);
   const prior=new Set(recentRows.filter(m=>m.role==='assistant'&&!m.redacted).map(m=>m.activeReply??m.text));
   // Archived personal-memory responses deliberately retain a generic
   // placeholder rather than personal text. Recover the rotation from
   // earlier completed recall questions, without persisting extra facts.
   let completed=0;
   for(let i=0;i<recentRows.length;i++){
    const m=recentRows[i];if(!eligible(m,options.chatId))continue;
    const past=query(m.text),same=past?.type==='name'||past?.type==='implicit'&&past.key==='name';
    if(!same)continue;
    if(recentRows.slice(i+1).find(r=>r.role==='user'||r.role==='assistant')?.role==='assistant')completed++;
   }
   const vary=(lines)=>{
    for(let i=0;i<lines.length;i++){const line=lines[(completed+i)%lines.length];if(!prior.has(line))return line;}
    return lines[completed%lines.length];
   };
   const disambiguate=lines=>options.chooseStatic?.(lines,'memoria-nomi-ambigui')||vary(lines);
   if(!q.plural&&selected.length!==1)return {text:disambiguate([
    'Ne ricordo più di uno. A quale ti riferisci?',
    'Qui ho più di un nome. Mi dai un dettaglio per distinguerli?',
    'Vedo due o più possibilità. Qual è quello che intendi?',
    'Mi manca un indizio per scegliere il nome giusto. Me lo dai?',
    'Non voglio attribuirgli il nome di un altro. Di chi parli?'
   ]),sources:[],confidence:'ambiguous'};
   const names=selected.map(e=>e.name).join(' e ');
   const fact='Mi hai detto: '+names+'.';
   return {text:vary([fact+' Vedi? Uno sforzo, ma misurato.',fact+' Senza consultare la sfera di cristallo.',fact+' Questo era nel posto giusto.',fact+' Ho rimesso a posto il ricordo.',fact]),sources:selected.map(e=>e.fact.source),confidence:'explicit'};
  }
  const matches=entities.flatMap(e=>(e.traits.get(q.key)??[]).filter(f=>f.status==='current'&&(!q.value||f.value===q.value)));
  if(!matches.length)return missing();
  if(matches.length>1||(!q.value&&entities.length>1))return {text:'Ho più riferimenti possibili. Di chi stai parlando?',sources:[],confidence:'ambiguous'};
  const f=matches[0];
  const result=q.key==='lavoro'?f.entity+' lavora a '+f.display:q.key==='residenza'?f.entity+' vive a '+f.display:q.key==='professione'?f.entity+' di mestiere fa: '+f.display:f.entity+' è '+f.display;
  return {text:'Mi hai detto che '+result+'. Non chiedermi di compilare anche la scheda.',sources:[f.entitySource,f.source],confidence:'explicit'};
 }
 const api=Object.freeze({parse,index,query,answer,contextualCorrection,isContextualCorrection:raw=>Boolean(correctionCandidate(raw))});g.GeremF5Association=api;
 if(typeof module!=='undefined'&&module.exports)module.exports=api;
})(globalThis);
