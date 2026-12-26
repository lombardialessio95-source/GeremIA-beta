/* A bounded intent can survive an elliptical follow-up without taking it
   from another chat. Keep syntax and user statements separate from facts
   about the world, and never rely on past assistant assertions. */
(function(g){
 'use strict';
 const norm=raw=>String(raw??'').normalize('NFD').replace(/\p{M}/gu,'').toLowerCase().replace(/[^a-z0-9]+/g,' ').trim();
 const clean=raw=>String(raw??'').trim().replace(/\s+/gu,' ').replace(/[.!?]+$/u,'');
 const boundary=/^(?:lascia(?:mo)? (?:stare|perdere)|basta cosi|annulla|cambi(?:amo|o) (?:tema|argomento|discorso)|passiamo ad altro|parliamo d altro|altra domanda)\b/;
 const plain=/^[\p{L}]+(?:['’][\p{L}]+)?(?: [\p{L}]+(?:['’][\p{L}]+)?){0,15}$/u;
 const passthrough=/\b(?:questa chat|un altra chat|incognito|ricordati|memorizza|ricordi salvati|diario segreto|il tuo diario|diario di geremia|note segrete|wiki|trofei|closeia|programm(?:are|ami|azione|atori?)|codic\w*|funzion\w*|allegat\w*|disegn\w*|immagin\w*|cerca su internet|cerca online|sintom\w*|farmac\w*|ricover\w*|suicid\w*|violenz\w*|emergenz\w*|pistol\w*|minacci\w*|password|contrassegn\w*|pin|documento personale)\b/;
 const quoted=/[«»“”"\p{C}]/u;
 const goalCue=/^(?:(?:senti|allora|comunque|per favore)[, ]+){0,2}(?:vorrei|voglio|mi piacerebbe|devo|mi serve|sto cercando di|ho intenzione di) (.+)$/i;
 const action=/^(?:(?:cominciare|iniziare|imparare|provare|riuscire) a )?(tenere traccia di|tenere|creare|fare|preparare|sistemare|organizzare|scegliere|scrivere|raccogliere|rivedere|capire|costruire|impostare|iniziare|provare|trovare) (.+)$/i;
 const ref=/^(?:(?:e|ma|poi|allora|quindi|in pratica) )*(?:come (?:faccio|lo faccio|la faccio|procedo|parto|comincio|inizio|mi organizzo|scelgo|lo preparo|la preparo|lo imposto|la imposto|lo tengo|la tengo)|da dove (?:parto|comincio|inizio)|(?:che|quale) (?:passo|passaggio) (?:faccio|provo) (?:per primo|prima)|cosa (?:scrivo|annoto|metto)(?: (?:per|su|in) (?:ogni|ciascun[oa]) [a-z]+)?|come (?:la|lo) (?:tengo (?:breve|pratic[oa]|ordinat[oa])|rendo pratic[oa]|semplifico)|che cosa (?:ti|mi) serve|e adesso)(?: (?:ora|adesso|in pratica|quindi))?$/;
 const recordObject=/\b(?:diario|registro|quaderno|taccuino|lista|scheda|elenco)\b/;
 const refine=/^(?:vorrei|voglio|mi piacerebbe|mi serve) (?:(?:riuscire|imparare) a |poter )?(?:ricordare|ritrovare|riprendere|rileggere|tenere traccia di)\b/;
 const detail=/^(?:e |ma |no |anzi |inoltre |pero )*(?:non (?:mi interessa|voglio|intendo|mi serve|devo)|senza) (.+)$/i;
 const positive=/^(?:(?:e|ma|pero|anzi) )*(?:mi basta|mi servirebbe|mi serve solo|mi interessa soprattutto|preferisco) (.+)$/i;
 const neutral=/^(?:si|va bene|certo|capito|ok(?:ay)?|bene|giusto|esatto|perfetto|grazie(?: mille)?)$/;
 function safe(raw){
  return typeof raw==='string'&&raw.length<=250&&!quoted.test(raw)&&
   !passthrough.test(norm(raw))&&!g.GeremF10Online?.privateMarker?.test(raw);
 }
 function field(raw){
  const text=clean(raw);
  if(!plain.test(text)||text.length>90||passthrough.test(norm(text)))return null;
  return text;
 }
 function explicitGoal(raw){
  if(!safe(raw)||raw.includes('?')||boundary.test(norm(raw)))return null;
  const desire=goalCue.exec(clean(raw));
  const parsed=desire&&action.exec(desire[1]);
  if(!parsed||!field(desire[1])||!field(parsed[2])||norm(parsed[2]).split(' ').length<2)return null;
  if(/\b(?:non|forse|ipotetic\w*|per finta)\b/.test(norm(desire[1])))return null;
  const object=norm(parsed[2]);
  const purpose=field(/\b(?:per|così da|cosi da) ((?:ritrovare|ricordare|conservare|tenere|riprendere|riuscire|usare) .+)$/i.exec(parsed[2])?.[1]??'');
  const record=recordObject.test(object);
  const container=!record&&purpose&&/\b(?:scatola|cartella|contenitore|raccoglitore|cassetto)\b/.test(object);
  const reading=record&&/\b(?:libri|leggo|leggere|lettur\w*|romanzo|passaggio)\b/.test(object);
  const inventory=record&&/\b(?:oggett\w*|attrezz\w*|scatol\w*|inventari\w*|contenitor\w*)\b/.test(object);
  return {goal:desire[1],record,container,reading,inventory,purpose};
 }
 function step(raw,prior){
  if(!safe(raw))return null;
  const t=norm(raw);
  if(!t||boundary.test(t))return null;
  if(prior&&(prior.record||prior.container)&&refine.test(t)){
   return {frame:{...prior,remember:true,reading:prior.reading||/\bpassaggio\b/.test(t)},kind:'focus'};
  }
  const fresh=explicitGoal(raw);
  if(fresh)return {frame:fresh,kind:'open'};
  if(!prior)return null;
  if(neutral.test(t))return {frame:prior};
  const accepted=field(positive.exec(t)?.[1]??'');
  if(accepted)return {frame:{...prior,accepted},kind:'added'};
  const match=detail.exec(t),omitted=field(match?.[1]??'');
  if(omitted){
   const goal=norm(prior.goal);
   if(omitted===goal||omitted.endsWith(' piu')||/\b(?:continuare|procedere|farlo|farla|annull\w*|piu)\b/.test(omitted))return null;
   // This is a declared constraint, not confirmation of a new fact.
   return {frame:{...prior,omitted},kind:'limit'};
  }
  return ref.test(t)?{frame:prior,kind:'next'}:null;
 }
 function render(plan){
  const {frame:f,kind}=plan;
  if(f.container){
   if(kind==='open')return 'Per «'+f.goal+'», scegli un posto fisso e un’etichetta leggibile. Una sola scatola, almeno il materiale d’ufficio sarà contento.';
   if(kind==='limit')return 'Puoi lasciare fuori l’obbligo di «'+f.omitted+'». Dividi invece il contenuto in pochi gruppi che riconosceresti al volo.';
   return 'Inizia con pochi elementi reali. Mettili per categoria e scrivi fuori un esempio di cosa c’è dentro. Se ti serve cercare per data, separa le date solo all’interno del gruppo. Niente trasloco dell’archivio per adesso.';
  }
  if(f.record){
   const record='Per «'+f.goal+'», ';
   if(kind==='open')return record+'tieni una riga per voce e un dettaglio che ti aiuti a ritrovarla. Il resto lo puoi lasciare vuoto senza licenziare nessuno.';
   if(kind==='limit')return 'Nel registro puoi lasciare fuori «'+f.omitted+'». Tieni solo quello che ti sarà utile ritrovare. Per una volta approvo la riduzione del lavoro.';
   if(f.inventory&&(kind==='focus'||kind==='next'))return kind==='focus'?
    'Per ritrovare un oggetto basta una voce breve collegata all’etichetta del contenitore. Il catalogo enciclopedico rimane in ferie.':
    'Scrivi un codice corto sulla scatola e metti lo stesso codice accanto a ogni oggetto della lista. Inizia da una sola scatola e controlla che ti basti per ritrovare qualcosa.';
   if(kind==='focus')return f.reading?
    'Allora segna dove trovare il passaggio, una riga che te lo faccia riconoscere e perché vuoi tornarci. Dieci righe di riassunto possono restare a casa.':
    'Segna dove o quando lo hai notato e il dettaglio preciso che vuoi ricordare. Una riga per fatto, così non ti tocca rileggere il quaderno intero.';
   if(f.remember)return f.reading?
    'Per ogni voce, annota titolo o fonte, un riferimento al punto preciso e il motivo per cui lo vuoi ricordare. Una riga fatta bene batte il romanzo sul romanzo.':
    'Per ogni voce, scrivi nome o descrizione, il luogo della tua osservazione e un dettaglio che la distingua. I campi vuoti non hanno bisogno di una biografia.';
   return record+'prova tre campi: riferimento, dettaglio utile e promemoria. Una voce sola per collaudarli, prima di fondare un ministero.';
  }
  if(kind==='added')return 'Per «'+f.goal+'» parto dalla soluzione che hai appena indicato: «'+f.accepted+'». Quale risorsa puoi usare già oggi?';
  if(kind==='open')return 'Per «'+f.goal+'», '+(f.purpose?'qual è la risorsa che hai già a disposizione?':'dimmi cosa deve essere pronto alla fine.')+' Posso ragionare sul primo passo, se non mi affidi tutto il reparto.';
  if(kind==='limit')return 'Sul compito «'+f.goal+'» tengo fuori l’obbligo di «'+f.omitted+'». Cosa deve restare possibile anche con questo limite? Così tolgo il resto dal preventivo.';
  if(f.accepted)return 'Per «'+f.goal+'» fai una prova che soddisfi «'+f.accepted+'» e controlla se ottieni il minimo che ti serve. Un tentativo breve prima di cambiare tutto.';
  return 'Sul compito «'+f.goal+'» partirei da una prova piccola e reversibile. Se mi dici cosa hai già a disposizione, possiamo scegliere la prima mossa. Il progetto infinito lo facciamo fare a un altro.';
 }
 const priceActions=Object.freeze({
  accorda:'accordatura', ripara:'riparazione', restaura:'restauro', installa:'installazione',
  monta:'montaggio', sostituisce:'sostituzione', vernicia:'verniciatura', pulisce:'pulizia'
 });
 const methodAndObject=new RegExp('^come si ('+Object.keys(priceActions).join('|')+') ((?:un |una |il |lo |la |l )[^.!?]+)$');
 function priceReference(raw,prior){
  if(!safe(raw)||!/^(?:(?:e|ma|allora|poi) )*quanto (?:costa|costerebbe|si spende)$/.test(norm(raw)))return null;
  const last=prior.at(-1), previous=last?.raw??last?.query;
  if(!last||last.synthetic||!safe(previous))return null;
  const match=methodAndObject.exec(norm(previous));
  if(!match||!field(match[2])||match[2].split(' ').length>5)return null;
  return {kind:'price',text:'Chiedi il prezzo di acquisto per «'+match[2]+'» o il costo del lavoro di '+priceActions[match[1]]+'? Il preventivo a occhi chiusi lo lascio a un altro.'};
 }
 const choiceOpen=/^(?:devo (?:scegliere|decidere)|sto (?:scegliendo|decidendo)|sono indecis[oa]|sono combattut[oa]) (?:tra|fra) (.+)$/iu;
 const choiceRef=/^(?:(?:e|ma|quindi|allora|adesso) )*(?:quale (?:resta|rimane|scelgo|abbiamo scelto|hai tenuto)|mi confermi quale hai tenuto|perche (?:proprio )?quell[oa]|cosa scelgo)$/;
 const choiceOrdinal=/(?:il |la )?(prim[oa]|second[oa])(?: opzione)?$/;
 const choiceExclude=/^(?:(?:e|ma|allora|anzi|no) )*(?:scarto|escludo|non voglio(?: piu| nemmeno| neanche)?|non scelgo) /;
 const choicePrefer=/^(?:(?:e|ma|allora|anzi|no) )*(?:preferisco|scelgo|tengo|direi) /;
 const choiceQuestion=/^(?:che cosa|cosa) chiedo (?:a|al|alla|all|ai|alle) [a-z]+$/;
 function openChoice(raw){
  const suffix=choiceOpen.exec(clean(raw))?.[1];
  if(!suffix||raw.includes('?'))return null;
  const options=suffix.split(/ (?:oppure|e) /iu).map(field);
  if(options.length!==2||options.some(x=>!x)||norm(options[0])===norm(options[1]))return null;
  return {options,excluded:[],preferred:null,requirement:null,unknown:null};
 }
 function choiceIndex(phrase,state){
  const ordinal=choiceOrdinal.exec(phrase);
  if(ordinal?.[0]===phrase)return ordinal[1].startsWith('prim')?0:1;
  return state.options.map(norm).indexOf(phrase);
 }
 function choiceStep(raw,state){
  if(!safe(raw)||boundary.test(norm(raw)))return null;
  const opened=openChoice(raw);
  if(opened)return {state:opened,act:'open'};
  if(!state)return null;
  const t=norm(raw);
  if(neutral.test(t))return {state};
  const action=choiceExclude.exec(t)||choicePrefer.exec(t);
  if(action){
   const index=choiceIndex(t.slice(action[0].length),state);
   if(index<0)return null;
   const remove=choiceExclude.test(t);
   const excluded=state.excluded.filter(x=>x!==index);
   if(remove)excluded.push(index);
   const preferred=remove?(state.preferred===index?null:state.preferred):index;
   const revised=state.excluded.includes(index)||(state.preferred!==null&&state.preferred!==index);
   const act=remove?'exclude':revised?'correct':'prefer';
   return {state:{...state,excluded,preferred},act};
  }
  const requirement=field(/^(?:mi serve|mi interessa soprattutto|per me e importante) (.+)$/iu.exec(clean(raw))?.[1]??'');
  if(requirement&&!raw.includes('?')&&!explicitGoal(raw))return {state:{...state,requirement},act:'criterion'};
  const unknown=/^non so (a che ora (?:inizia|parte|apre)|quanto costa) (.+)$/.exec(t);
  if(unknown){
   const index=choiceIndex(unknown[2],state);
   if(index<0)return null;
   const item=unknown[1]==='quanto costa'?'il prezzo':'l’orario';
   return {state:{...state,unknown:{index,item}},act:'unknown'};
  }
  if(choiceRef.test(t))return {state,act:t.startsWith('perche ')?'reason':'refer'};
  if(state.unknown&&choiceQuestion.test(t))return {state,act:'ask'};
  return null;
 }
 function choiceReply(raw,prior){
  let state=null;
  for(const entry of prior.slice(-7)){
   state=entry&&!entry.synthetic?choiceStep(entry.raw??entry.query,state)?.state??null:null;
  }
  const turn=choiceStep(raw,state);
  if(!turn?.act)return null;
  const {options,excluded,preferred,requirement,unknown}=turn.state;
  const labels=options.map(x=>'«'+x+'»');
  const remaining=labels.filter((_,index)=>!excluded.includes(index));
  let text;
  if(turn.act==='open')text='Stai valutando '+labels.join(' e ')+'. Quale differenza conta di più per te? Così posso evitare il metodo scientifico del lancio della moneta.';
  else if(turn.act==='criterion')text='Il criterio è «'+requirement+'». Sai già quale fra '+labels.join(' e ')+' lo rispetta? Io l’oracolo oggi lo lascio spento.';
  else if(!remaining.length)text='Hai escluso entrambe le alternative, '+labels.join(' e ')+'. Ne cerchiamo una terza o rivediamo un vincolo? Con due porte chiuse io non monto una finestra.';
  else if((turn.act==='unknown'||turn.act==='ask')&&unknown&&!excluded.includes(unknown.index)){
   text='Per '+labels[unknown.index]+' chiedi '+unknown.item+' esatto.'
    +(requirement?' Ti serve per capire se va bene con «'+requirement+'».':' Poi confrontalo con l’altra opzione, senza firmare un assegno in bianco.');
  }else if(remaining.length===1){
   if(turn.act==='reason')text='Perché hai escluso '+labels[excluded[0]]+'. Resta '+remaining[0]+'. Per una volta il ragionamento entra in due righe.';
   else if(turn.act==='exclude')text='Fra le due resta '+remaining[0]+'. L’altra l’hai esclusa tu. Da due a una ci arrivo anche senza una commissione.';
   else text='Confermo '+remaining[0]+'. È l’unica fra le due che hai tenuto.';
  }else if(preferred!==null){
   if(turn.act==='correct')text='Correggo: ora preferisci '+labels[preferred]+'. Il verbale vecchio può prendere polvere.';
   else if(turn.act==='prefer')text='Per ora hai indicato '+labels[preferred]+'. È la tua preferenza più recente. Una decisione perfino senza tre riunioni.';
   else text='La preferenza più recente è '+labels[preferred]+'. Non hai detto di voler scartare l’altra.';
  }
  else if(requirement)text='Per decidere tra '+labels.join(' e ')+' verifica quale soddisfa «'+requirement+'». Il resto può aspettare in corridoio.';
  else text='Sono ancora in gioco '+labels.join(' e ')+'. C’è un criterio che ne elimina una? L’estrazione a sorte me la risparmierei.';
  if(prior.slice(-4).some(entry=>entry?.text===text)){
   if(turn.act==='ask'&&!excluded.includes(unknown.index))text='La domanda da fare è: mi confermate '+unknown.item+' di '+labels[unknown.index]+'? Così almeno confronti un dato, non una mia supposizione.';
   else if(remaining.length===1)text='Nell’elenco resta '+remaining[0]+'. La scelta è ancora quella.';
   else if(!remaining.length)text='Nessuna delle due, le hai scartate entrambe. Una terza opzione ha ancora diritto di presentarsi.';
   else if(preferred!==null)text='Hai messo '+labels[preferred]+' al primo posto. La tengo come preferenza.';
   else return null;
  }
  return {kind:'choice',text};
 }
 // Qualitative comparison: two explicitly named options, separate facts,
 // and a declared criterion. Opposites share a dimension only when the
 // adjective itself establishes it. No default preference or outside fact.
 const axes=[
  ['light','legger[oa]','pesant[ei]','leggerezza','peso'],
  ['quiet','silenzios[oa]','rumoros[oa]','silenzio','rumore'],
  ['near','vicin[oa]','lontan[oa]','vicinanza','distanza'],
  ['bright','luminos[oa]','bui[oa]','luminosita','buio'],
  ['wide','spazios[oa]','strett[oa]','spazio','ingombro'],
  ['simple','semplice','complicat[oa]','semplicita','complessita'],
  ['dry','asciutt[oa]','umid[oa]','asciutto','umidita'],
  ['easy','facile da usare','difficile da usare','facilita d uso','difficolta d uso'],
  ['cheap','economic[oa]','car[oa]','convenienza','costo']
 ];
 function adjective(v){
  for(const [axis,pos,neg] of axes){
   if(new RegExp('^'+pos+'$').test(v))return {key:axis,value:true};
   if(new RegExp('^'+neg+'$').test(v))return {key:axis,value:false};
  }
  return null;
 }
 function criterion(v){
  for(const [key,pos,neg,positive,negative] of axes){
   if(v===positive||v==='la '+positive||v==='il '+positive||new RegExp('^(?:che sia |uno |una )?'+pos+'$').test(v))
    return {key,value:true};
   // A negative criterion is supported only when explicitly desired as
   // an adjective, not from an ambiguous dimension noun (e.g. il peso).
   if(new RegExp('^(?:che sia |uno |una )?'+neg+'$').test(v))return {key,value:false};
  }
  const f=/^(?:che (?:abbia|ci sia) |con |(?:un|una|il|la|lo) )(.+)$/.exec(v);
  return f&&field(f[1])?{key:'feature:'+f[1].replace(/^(?:un|una|il|la|lo) /,''),value:true}:null;
 }
 function fact(v){
  const adj=/^(e|non e) (.+)$/.exec(v);
  if(adj){
   const f=adjective(adj[2]);
   // "non pesante" does not necessarily mean light. Keep unknown for
   // the opposite, instead of converting logical negation into antonymy.
   if(!f||adj[1]!=='e')return null;
   return f;
  }
  const feature=/^(ha|non ha) (?:un |una |il |la |lo )?(.+)$/.exec(v);
  if(!feature||!field(feature[2])||/\b(?:forse|mai|ancora|ma|e|o|oppure)\b/.test(feature[2]))return null;
  return {key:'feature:'+feature[2],value:feature[1]==='ha'};
 }
 const compareRef=/^(?:(?:e|ma|no|anzi|invece) )*(il primo|la prima|il secondo|la seconda|uno|una|l altro|l altra) (.+)$/;
 const compareAsk=/^(?:(?:e|ma|allora|quindi|adesso) )*(?:quale (?:sceglieresti|prenderesti|mi consigli|prendo|scelgo|conviene|fa al caso mio|e meglio|va meglio|preferiresti|rimane|resta)|(?:perche|per quale motivo)(?: proprio quell[oa])?|che cosa (?:scegli|scelgo)|cosa (?:sceglieresti|scelgo)|e se cambiassi idea)$/;
 const comparisonUnsafe=/\b(?:farmac\w*|medical\w*|medic\w*|dieta|calori\w*|dimagr\w*|suicid\w*|armi|arma|esplosiv\w*|investiment\w*|contratt\w*|polizz\w*|prestito|mutuo|avvocat\w*|legal\w*|password|pin|bonific\w*|minacci\w*|violenz\w*)\b/;
 function compareStep(raw,old){
  if(!safe(raw)||comparisonUnsafe.test(norm(raw))||boundary.test(norm(raw)))return null;
  const opened=openChoice(raw);
  if(opened)return {frame:{options:opened.options,facts:[{},{}],criterion:null},act:'open'};
  if(!old)return null;
  const t=norm(raw);
  if(neutral.test(t))return {frame:old};
  if(compareAsk.test(t))return {frame:old,act:'ask'};
  const ref=compareRef.exec(t);
  if(ref&&!raw.includes('?')){
   const index=/second|altr/.test(ref[1])?1:0;
   const f=fact(ref[2]);
   if(!f)return null;
   const clause=clean(raw).replace(/^(?:(?:e|ma|no|anzi|invece)[, ]+)*(?:il primo|la prima|il secondo|la seconda|uno|una|l['’]altro|l['’]altra) /iu,'');
   const facts=old.facts.map(x=>({...x}));facts[index][f.key]={value:f.value,clause};
   return {frame:{...old,facts},act:'fact',index,f};
  }
  const priority=/^(?:(?:ma|e|no|anzi|pero|invece) )*(?:a me interessa(?: soprattutto)?|mi interessa(?: soprattutto)?|per me (?:conta|e importante)|mi serve|preferisco) (.+)$/.exec(t);
  if(priority&&!raw.includes('?')){
   const c=criterion(priority[1]);
   if(c){
    const label=clean(raw).replace(/^(?:(?:ma|e|no|anzi|però|invece)[, ]+)*(?:a me interessa(?: soprattutto)?|mi interessa(?: soprattutto)?|per me (?:conta|è importante)|mi serve|preferisco) /iu,'');
    return {frame:{...old,criterion:{...c,label}},act:'criterion'};
   }
  }
  return null;
 }
 function compareReply(raw,prior){
  let frame=null;
  for(const entry of prior.slice(-7)){
   frame=entry&&!entry.synthetic?compareStep(entry.raw??entry.query,frame)?.frame??null:null;
  }
  const turn=compareStep(raw,frame);
  if(!turn?.act||turn.act==='open')return null;
  const {options,facts,criterion:c}=turn.frame;
  const labels=options.map(x=>'«'+x+'»');
  if(!facts.some(x=>Object.keys(x).length))return null;
  const evidence=(i,key)=>facts[i][key]?.value;
  const show=(i,key)=>labels[i]+' '+(facts[i][key]?.clause||'non ha ancora un dato su questo criterio');
  // No unsupported deduction if only one option was described.
  const reason=()=>{
   if(!c){
    const shared=Object.keys(facts[0]).find(k=>facts[1][k]);
    if(shared)return 'Hai detto che '+show(0,shared)+' e '+show(1,shared)+'. Quale caratteristica conta per te? Io non ho preferenze in materia, salvo evitare il lavoro.';
    const known=facts.map((x,i)=>Object.keys(x).length?labels[i]+' '+Object.values(x).at(-1).clause:null).filter(Boolean);
    return 'Finora: '+known.join('; ')+'. Dimmi quale caratteristica ti interessa di più, prima di eleggere il vincitore per simpatia.';
   }
   const a=evidence(0,c.key),b=evidence(1,c.key);
   if(a===undefined||b===undefined){
    const unknown=[0,1].filter(i=>evidence(i,c.key)===undefined);
    const known=[0,1].filter(i=>evidence(i,c.key)!==undefined);
    return (known.length?'Hai detto che '+show(known[0],c.key)+'. ':'')+'Sul criterio «'+c.label+'» manca un dato per '+unknown.map(i=>labels[i]).join(' e ')+'. Io non assegno punti al buio.';
   }
   if(a===b)return 'Sul criterio «'+c.label+'» nessuna delle due prevale: '+show(0,c.key)+'; '+show(1,c.key)+'. Serve un altro criterio. Non risolvo i pareggi con il lancio della moneta.';
   const i=a===c.value?0:1;
   return 'Sceglierei '+labels[i]+' se conta «'+c.label+'»: '+show(i,c.key)+', mentre '+show(1-i,c.key)+'. Almeno questa decisione non richiede una commissione.';
  };
  let text;
  if((turn.act==='fact')&&!c){
   const other=1-turn.index;
   text=labels[turn.index]+' '+facts[turn.index][turn.f.key].clause+'. '+(facts[other][turn.f.key]?
    'Per confronto, '+show(other,turn.f.key)+'. Quale delle due caratteristiche conta per te?':
    'E '+labels[other]+' com’è su questo punto? Evito di decidere per conto suo.');
  }else text=reason();
  if(text===prior.at(-1)?.text&&c){
   const a=evidence(0,c.key),b=evidence(1,c.key);
   if(a!==undefined&&b!==undefined&&a!==b){
    const i=a===c.value?0:1;
    text='Per il criterio che hai indicato, confermo '+labels[i]+': '+show(i,c.key)+'. Cambio risposta solo se cambi il criterio, non per sport.';
   }else if(a===b&&a!==undefined)text='Con questi due dati il criterio «'+c.label+'» non distingue le alternative. Aggiungine uno che le distingua.';
  }
  return {kind:'comparison',text,closing:text};
 }
 // A pair's facts come from separate, explicitly linked user messages.
 const pairOpening=/^(?:(?:ho (due .+) da confrontare|sto confrontando (due .+))|((?:vorrei|voglio|devo) (?:trovare (?:un orario|un momento) per|organizzare .+? con|fissare .+? con) (due .+)))$/iu;
 const pairRef=/^(?:(?:e|ma|anzi|no|invece) )*(il primo|la prima|il secondo|la seconda|uno|una|l altro|l altra) (.+)$/;
 const durationQuestion=/^(?:e |ma |quindi )*(?:quale(?: dei due| delle due)? dura (?:di )?(piu|meno)|quanto dura quell[oa] piu (lung[oa]|breve)|qual e la differenza(?: di durata)?)$/;
 const overlapQuestion=/^(?:e |ma |quindi )*(?:possono (?:esserci|essere|venire) (?:tutt[ei] e due )?insieme|a che ora possono (?:esserci|essere|venire) entramb[ei]|(?:c e|abbiamo) un orario (?:in comune|per entramb[ei]))$/;
 const numberWords=['zero','uno','due','tre','quattro','cinque','sei','sette','otto','nove','dieci','undici','dodici','tredici','quattordici','quindici','sedici','diciassette','diciotto','diciannove','venti'];
 function durationFact(raw){
  const found=/^dura (\d{1,4}|[a-z]+) minut[oi]$/.exec(raw);
  if(!found)return null;
  const amount=found[1]==='un'?1:/^\d+$/.test(found[1])?Number(found[1]):numberWords.indexOf(found[1]);
  return amount>0?{minutes:amount}:null;
 }
 function clockNumber(unit){return /^\d+$/.test(unit)?Number(unit):numberWords.indexOf(unit);}
 function clockHour(hour,period){
  if(hour<1||hour>12)return null;
  if(/mattin/.test(period))return hour===12?null:hour;
  return hour<12?hour+12:hour;
 }
 function timeFact(raw,explicitClock){
  const found=/^(arriva|puo arrivare|e disponibile|resta|va via|esce|parte|deve (?:andare via|uscire|partire)) (?:solo )?(dalle|dopo le|fino alle|entro le|prima delle) (\d{1,2}|[a-z]+)(?: (\d{2}))?(?: (del mattino|di mattina|del pomeriggio|di pomeriggio|di sera))?$/.exec(raw);
  if(!found)return null;
  const [,verb,limit,unit,minutes,period]=found;
  const hour=clockNumber(unit),minute=minutes?Number(minutes):0;
  if(hour<0||hour>23||minute>59||(minutes&&!explicitClock))return null;
  const lower=['dalle','dopo le'].includes(limit);
  if((lower&&/^(?:deve|resta|va via|esce|parte)/.test(verb))||(!lower&&/^(?:arriva|puo arrivare)$/.test(verb)))return null;
  const bound={lower,limit,inclusive:!['dopo le','prima delle'].includes(limit)};
  if(period){
   const resolved=clockHour(hour,period);
   return resolved===null?null:{...bound,at:resolved*60+minute};
  }
  if(explicitClock||/^\d+$/.test(unit)&&hour>=13)return {...bound,at:hour*60+minute};
  return hour>=1&&hour<=12?{...bound,clock:unit,hour,minute}:null;
 }
 function pendingClock(facts){
  for(const [index,fact] of facts.entries()){
   for(const side of ['start','end']){
    const bound=fact?.[side];
    if(bound?.clock!==undefined)return {bound,index,side};
   }
  }
  return null;
 }
 function resolveClock(t,raw,bound){
  const part=/^(?:intendo |intendevo )?(?:(?:quell[oa] delle (\d{1,2}|[a-z]+) (?:intende|dice|vuol dire) )?)(del mattino|di mattina|del pomeriggio|di pomeriggio|di sera|la mattina|il pomeriggio|la sera|mattina|pomeriggio|sera)$/.exec(t);
  if(part&&(!part[1]||clockNumber(part[1])===bound.hour)){
   const h=clockHour(bound.hour,part[2]);
   if(h!==null)return h*60+bound.minute;
  }
  const exact=/^(?:intendo |intendevo |anzi )?(dalle|dopo le|fino alle|entro le|prima delle) (\d{1,2}) (\d{2})$/.exec(t);
  if(!exact||exact[1]!==bound.limit||!/\d:\d{2}/.test(raw))return null;
  const hour=Number(exact[2]),minute=Number(exact[3]);
  if(hour>23||minute>59||(hour%12||12)!==bound.hour)return null;
  return hour*60+minute;
 }
 function clockQuestion(pending){
  const person=pending.index?'seconda persona':'prima persona';
  return 'Per la '+person+', «'+pending.bound.limit+' '+pending.bound.clock+'» è di mattina o più tardi? Dimmi l’orario esatto. Indovinare era nel preventivo di qualcun altro.';
 }
 function pairStep(raw,previous){
  if(!safe(raw)||boundary.test(norm(raw)))return null;
  const t=norm(raw);
  const match=pairOpening.exec(clean(raw));
  const subject=field(match?.[1]??match?.[2]??match?.[4]??'');
  if(subject&&!raw.includes('?')&&!/\b(?:senza|oppure|forse)\b/.test(norm(subject))){
   return {frame:{subject,timing:Boolean(match[3]),facts:[null,null]},act:'start'};
  }
  if(!previous)return null;
  if(neutral.test(t))return {frame:previous};
  const pending=previous.timing&&pendingClock(previous.facts);
  if(pending&&!raw.includes('?')){
   const at=resolveClock(t,raw,pending.bound);
   if(at!==null){
    const {index,side,bound}=pending;
    const fact={lower:bound.lower,limit:bound.limit,inclusive:bound.inclusive,at};
    const facts=previous.facts.slice();
    facts[index]={...facts[index],[side]:fact};
    return {frame:{...previous,facts},act:'resolved',index,fact};
   }
  }
  const link=pairRef.exec(t);
  if(link&&!raw.includes('?')){
   const index=/second|altr/.test(link[1])?1:0;
   // Words like “arriva” alone do not establish an availability window.
   const fact=previous.timing?timeFact(link[2],/\d:\d{2}/.test(raw)):durationFact(link[2]);
   if(!fact)return null;
   const facts=previous.facts.slice();
   facts[index]=previous.timing?{...facts[index],[fact.lower?'start':'end']:fact}:fact;
   return {frame:{...previous,facts},act:'fact',index,fact};
  }
  const ask=previous.timing?overlapQuestion.exec(t):durationQuestion.exec(t);
  return ask?{frame:previous,act:'ask',ask}:null;
 }
 const sideNames=['prima voce','seconda voce'];
 const minutesText=minutes=>minutes===1?'un minuto':minutes+' minuti';
 const clockText=minutes=>String(Math.floor(minutes/60)).padStart(2,'0')+':'+String(minutes%60).padStart(2,'0');
 function answerDuration(facts,ask){
  if(facts.every(x=>!x))return 'Mi servono le due durate, una per voce. La telepatia è ancora fuori servizio.';
  if(!facts.every(Boolean))return 'Mi manca la durata per la '+sideNames[facts[0]?1:0]+'. Dimmi quanti minuti dura e faccio il confronto. Non serve un cronometro per me.';
  const [first,second]=facts.map(fact=>fact.minutes);
  if(first===second)return 'Le due durate sono uguali: '+minutesText(first)+' ciascuna. Neanche una gara da truccare.';
  if(!ask[1]&&!ask[2])return 'Tra le due durate ci sono '+minutesText(Math.abs(first-second))+' di differenza. Per questa sottrazione non apro una pratica.';
  const greatest=ask[1]==='piu'||ask[2]?.startsWith('lung');
  const index=(greatest?first>second:first<second)?0:1;
  const target=greatest?'più lunga':'più breve';
  return 'La durata '+target+' è quella della '+sideNames[index]+': '+minutesText(facts[index].minutes)+'. Almeno qui il confronto ha un numero.';
 }
 function answerOverlap(facts){
  if(facts.every(x=>!x))return 'Per trovare un orario in comune mi servono le disponibilità di entrambe le persone. Gli appuntamenti per telepatia sono sospesi.';
  if(!facts.every(Boolean))return 'Per trovare un orario in comune mi serve anche la disponibilità dell’altra persona. Il calendario a metà non collabora.';
  const bounds=type=>facts.flatMap((fact,index)=>fact[type]?[{...fact[type],index}]:[]);
  const starts=bounds('start');
  const ends=bounds('end');
  const start=starts.sort((a,b)=>b.at-a.at||Number(a.inclusive)-Number(b.inclusive))[0];
  const end=ends.sort((a,b)=>a.at-b.at||Number(a.inclusive)-Number(b.inclusive))[0];
  if(!start||!end)return 'Ho solo due orari di '+(start?'inizio':'fine')+'. Per trovare una fascia condivisa chiedi anche quando '+(start?'devono andare via':'arrivano')+'. Questo calendario è mezzo vuoto.';
  if(start.at>end.at||start.at===end.at&&(!start.inclusive||!end.inclusive)){
   if(start.index===end.index){
    const person=start.index?'seconda persona':'prima persona';
    return 'Per la '+person+' ho un inizio '+start.limit+' '+clockText(start.at)+' e una fine '+end.limit+' '+clockText(end.at)+'. Gli orari non lasciano una fascia: quale dei due va corretto?';
   }
   return 'Con questi vincoli non c’è un orario in comune. Una disponibilità inizia '+start.limit+' '+clockText(start.at)+' e l’altra termina '+end.limit+' '+clockText(end.at)+'. Cambia orario con una delle due persone o fai due incontri.';
  }
  if(start.at===end.at)return 'L’unico punto possibile è '+clockText(start.at)+'. Prima di fissarlo, chiedi se hanno tempo per l’incontro: un minuto di burocrazia, per una volta sensato.';
  const firstMinute=start.at+Number(!start.inclusive);
  const lastMinute=end.at-Number(!end.inclusive);
  if(firstMinute>lastMinute)return 'Tra le '+clockText(start.at)+' e le '+clockText(end.at)+' non c’è un orario al minuto intero. Chiedi a uno dei due di spostare il limite, prima di fissare un incontro di durata record.';
  const proposal=clockText(Math.floor((firstMinute+lastMinute)/2));
  return 'La fascia possibile è tra le '+clockText(start.at)+' e le '+clockText(end.at)+'. Proporrei le '+proposal+' e chiederei conferma a entrambi. Convocarli col pensiero mi riesce male.';
 }
 function pairReply(raw,prior){
  let frame=null;
  for(const entry of prior.slice(-7)){
   frame=entry&&!entry.synthetic?pairStep(entry.raw??entry.query,frame)?.frame??null:null;
  }
  const turn=pairStep(raw,frame);
  if(!turn?.act)return null;
  const {subject,timing,facts}=turn.frame;
  const pending=timing&&pendingClock(facts);
  let text;
  if(turn.act==='start')text='Per «'+subject+'» '+(timing?'dimmi da quando o fino a quando c’è ciascuna persona. Tengo due righe, già troppe per il mio ufficio.':
   'dimmi che differenza vuoi controllare. Puoi descrivermi prima una voce e poi l’altra, così non devo inventarmi un confronto.');
  else if(turn.act==='ask')text=timing?(pending?clockQuestion(pending):answerOverlap(facts)):answerDuration(facts,turn.ask);
  else if(turn.fact?.clock!==undefined)text=clockQuestion(pending);
  else {
   const fact=turn.fact;
   const shown=timing?fact.limit+' '+clockText(fact.at):minutesText(fact.minutes);
   const label=timing?(turn.index?'seconda persona':'prima persona'):sideNames[turn.index];
   text='Per la '+label+' segno '+shown+'. '+(pending?clockQuestion(pending):turn.act==='resolved'&&facts.every(Boolean)?'Ora ho l’ora giusta per entrambe. Il mio calendario può smettere di fare congetture.':facts.every(Boolean)?
    'Ora ho due dati separati. Miracolo da foglio a quadretti.':'E per l’altra? Le metto su due righe, non sullo stesso mucchio.');
  }
  let closing;
  if(timing&&turn.act!=='start'&&facts.every(Boolean)){
   if(pending){
    const who=pending.index?'seconda persona':'prima persona';
    closing='Prima di fissare un orario, verifica se per la '+who+' «'+pending.bound.limit+' '+pending.bound.clock+'» significa mattina o più tardi. Il calendario può aspettare.';
   }else if(turn.act!=='ask')closing=answerOverlap(facts);
  }
  return {kind:'pair',text,closing};
 }
 function reply(raw,prior=[]){
  const comparison=compareReply(raw,prior);
  if(comparison)return comparison;
  const choice=choiceReply(raw,prior);
  if(choice)return choice;
  const pair=pairReply(raw,prior);
  if(pair)return pair;
  const price=priceReference(raw,prior);
  if(price)return price;
  let frame=null;
  for(const row of prior.slice(-7)){
   if(!row||row.synthetic){frame=null;continue;}
   frame=step(row.raw??row.query,frame)?.frame??null;
  }
  const plan=step(raw,frame);
  if(!plan?.kind)return null;
  const text=render(plan);
  const repeat=text===prior.at(-1)?.text;
  if(repeat&&plan.kind!=='next')return null;
  const alternative=plan.frame.record||plan.frame.container?
   'Prova su una voce sola: aggiungi un riferimento e poi verifica se riesci a ritrovarla. Se ci riesci, copia il metodo sulle altre.':
   'Sul compito «'+plan.frame.goal+'» scegli una cosa da mantenere com’è e cambia un solo dettaglio. Se la prova va male, puoi tornare indietro senza riaprire tutto il cantiere.';
  return {kind:plan.frame.record||plan.frame.container?'journal':'goal',text:repeat?alternative:text,closing:'Per «'+plan.frame.goal+'» prima fisserei il risultato minimo. Io qui mi fermo, prima che mi nominino responsabile.'};
 }
 // Compositional residual planner. Derive a small task frame from explicit
 // acts in the current dialogue, independent of subject-specific catalogues.
 // No attempt to infer world facts, assert feasibility, or re-use old chats.
 const taskVerb=/^(?:organizzare|sistemare|riordinare|preparare|decorare|progettare|costruire|creare|scegliere|decidere|cercare|trovare|imparare|ripassare|studiare|provare|migliorare|ridurre|rendere|cominciare|iniziare|fare|comprare|regalare|visitare|spostare|trasferire|raccogliere|dividere|conservare|tenere|montare|riparare|pulire|dipingere|disporre|ordinare|allenare|abituare|pianificare)\b/i;
 const residualCue=/^(?:vorrei|voglio|devo|mi piacerebbe|sto cercando di|ho intenzione di|sto provando a) (.+)$/i;
 const residualQuestion=/^(?:(?:e|ma|allora|poi|quindi|in pratica) )*(?:da dove (?:parto|comincio|inizio)|come (?:faccio|lo faccio|la faccio|procedo|mi organizzo|potrei fare|parto|comincio|inizio)|(?:che|cosa|che cosa) mi consigli|tu come (?:faresti|procederesti)|che faresti al mio posto|qual e il primo passo|cosa faccio (?:prima|adesso|ora)|e adesso)$/;
 const residualSocial=/^(?:si|va bene|certo|capito|ok(?:ay)?|bene|giusto|esatto|perfetto|grazie(?: mille)?)$/;
 const sensitiveResidual=/\b(?:salute|medic\w*|ospedal\w*|malatt\w*|dolor\w*|sangu\w*|suicid\w*|ammazz\w*|uccid\w*|drog\w*|violent\w*|violenz\w*|aggress\w*|abus\w*|armi|arma|esplosiv\w*|bomb\w*|fuoco|incend\w*|pericol\w*|velen\w*|rischi[oa]|incident\w*|denunc\w*|avvocat\w*|tribunal\w*|debiti|mutu\w*|investiment\w*|truff\w*|dieta|digiun\w*|dimagr\w*|peso corporeo|mangiare meno|sesso|sessual\w*|privacy|segreti|indirizzo|telefono|email|mail|chiama\w*|invi\w*|ricord\w*|memorizz\w*|cancell\w*|calcol\w*|disegn\w*|gener\w*|allegat\w*|password|iban|pin)\b/;
 function residualSafe(raw){
  if(typeof raw!=='string'||raw.length>155||/["«»“”\p{C}:;<>@]/u.test(raw))return false;
  const n=norm(raw);
  return Boolean(n&&!boundary.test(n)&&!passthrough.test(n)&&!sensitiveResidual.test(n)&&
   !g.GeremF10Online?.privateMarker?.test(raw)&&!g.GeremF6C?.sensitive?.(raw)&&
   !/\b(?:per finta|ipotetic\w*|supponiamo|immaginiamo|facciamo finta|per scherzo|citazione|traduci)\b/.test(n));
 }
 function residualField(value){
  const v=clean(value??'');
  return v.length>=3&&v.length<=100&&/^[\p{L}\p{N}]+(?:['’][\p{L}\p{N}]*)?(?: [\p{L}\p{N}]+(?:['’][\p{L}\p{N}]*)?){0,18}$/u.test(v)?v:null;
 }
 function residualGoal(raw){
  if(!residualSafe(raw)||raw.includes('?'))return null;
  const m=residualCue.exec(clean(raw).replace(/^(?:(?:senti|allora|comunque),? ){0,2}/i,''));
  const phrase=residualField(m?.[1]);
  if(!phrase||!taskVerb.test(phrase)||!phrase.includes(' ')||/\b(?:non|forse|se|potrei|altro argomento)\b/.test(norm(phrase)))return null;
  // "fare" and "provare" alone are not descriptions of a task.
  if(/^(?:fare|provare|cominciare|iniziare) (?:qualcosa|tutto|niente|lo stesso|cosi|lo|la|un altra cosa)$/i.test(norm(phrase)))return null;
  return {goal:phrase,entries:[]};
 }
 function residualDetail(raw){
  if(!residualSafe(raw)||raw.includes('?'))return null;
  const line=clean(raw);
  // "in realtà"/"anzi" signals replacement only on the same axis.
  const correction=/^(?:no|anzi|in realtà|in realta|rettifico|mi correggo)[ ,]+/i.test(line);
  const c=line.replace(/^(?:(?:e|ma|però|pero|no|anzi|in realtà|in realta|rettifico|mi correggo|inoltre)[ ,]+){0,3}/i,'');
  const variants=[
   ['attempt',/^(ho già provato a|ho gia provato a|ho già tentato di|ho gia tentato di) (.+)$/i],
   ['limit',/^(non (?:voglio|posso|intendo|devo|vorrei|ho intenzione di)|senza) (.+)$/i],
   ['need',/^(mi (?:serve|interessa)(?: soprattutto| solo)?|mi basta|preferisco) (.+)$/i],
   ['resource',/^(ho già|ho gia|ho a disposizione|mi restano(?: soltanto| solo)?|ho(?: soltanto| solo)) (.+)$/i],
   ['obstacle',/^(non riesco a|non so come|mi manca|mi mancano) (.+)$/i],
   ['allow',/^(posso|voglio|vorrei) (.+)$/i]
  ];
  for(const [kind,re] of variants){
   const m=re.exec(c),value=residualField(m?.[2]);
   if(!value)continue;
   if(/^senza$/i.test(m[1])&&!/^[a-zàèéìòù]+(?:are|ere|ire)\b/i.test(value))return null;
   if(/\b(?:se|forse|magari|non so se|perche|perché)\b/.test(norm(value)))return null;
   const text=/^senza$/i.test(m[1])?'non voglio '+value:m[1]+' '+value;
   const verb=norm(value).replace(/^(?:neanche|nemmeno|soltanto|solo) /,'').split(' ')[0];
   // Only an explicit correction can reinterpret an existing negative.
   if(kind==='allow'&&!correction)return null;
   const axis=/^(?:non )?(?:posso|voglio|vorrei|intendo|devo)\b/.test(norm(m[1]))&&/(?:are|ere|ire)$/.test(verb)?verb:null;
   return {kind,text,axis,correction,additive:/\b(?:anche|neanche|nemmeno)\b/.test(norm(value))};
  }
  return null;
 }
 function residualStep(raw,f){
  if(!residualSafe(raw))return null;
  const start=residualGoal(raw);if(start)return {frame:start,act:'open'};
  if(!f)return null;
  const n=norm(raw);
  if(residualSocial.test(n))return {frame:f};
  if(residualQuestion.test(n))return {frame:f,act:'ask'};
  const hypothetical=/^(?:e |ma )?se (.+)$/i.exec(clean(raw));
  const unknown=/^non so(?: ancora)? se (.+)$/i.exec(clean(raw));
  const possible=residualField(hypothetical?.[1]??unknown?.[1]);
  if(possible&&(hypothetical&&raw.includes('?')||unknown&&!raw.includes('?'))){
   // A hypothetical and an explicit uncertainty stay distinct from facts.
   const detail={kind:'uncertainty',text:clean(raw),axis:null,correction:false};
   return {frame:{...f,entries:[...f.entries,detail].slice(-5)},act:'uncertainty',detail};
  }
  const change=residualDetail(raw);
  if(change){
   const previous=f.entries;
   // An unanchored correction is not a license to silently alter facts.
   const same=change.axis&&!change.additive?previous.findLastIndex(x=>x.axis===change.axis):-1;
   if(change.kind==='allow'&&same<0)return null;
   if(change.correction&&same<0&&!change.additive)return null;
   const replaced=change.correction&&same>=0;
   // Opposed explicit claims with no clear correction need verification.
   if(!replaced&&same>=0&&previous[same].kind!==change.kind)return null;
   const entries=previous.filter((x,i)=>!replaced||i!==same).concat(change).slice(-5);
   return {frame:{...f,entries},act:replaced?'revision':change.kind,detail:change};
  }
  // An unrelated declaration or question ends this bounded frame. Never
  // fall back to an older goal after an unrecognized turn.
  return null;
 }
 function taskAside(goal){
  const v=norm(goal).split(' ')[0];
  if(/^(?:scegliere|decidere|comprare|regalare)$/.test(v))return 'Decidere al posto tuo non rientra nel mio stipendio immaginario.';
  if(/^(?:studiare|ripassare|imparare)$/.test(v))return 'Studiare tu, vacanza io: almeno i ruoli sono chiari.';
  if(/^(?:organizzare|pianificare|riordinare|disporre|sistemare|ordinare)$/.test(v))return 'Ti aiuto a ridurre il lavoro. Il mio, possibilmente.';
  if(/^(?:cercare|trovare)$/.test(v))return 'La ricerca la facciamo partendo dagli indizi, mica col pendolino.';
  if(/^(?:riparare|montare|costruire|pulire|dipingere)$/.test(v))return 'Gli attrezzi li prendi tu. Io ho già dato con la tastiera.';
  return 'Io posso almeno evitare di aggiungerti un altro incarico. Che generosità.';
 }
 function taskContextReply(raw,prior=[]){
  let f=null;
  for(const row of prior.slice(-7)){
   f=row&&!row.synthetic&&row.text!==''?residualStep(row.raw??row.query,f)?.frame??null:null;
  }
  const r=residualStep(raw,f);if(!r?.act)return null;
  const {goal,entries}=r.frame;
  const quote=t=>'«'+t+'»';
  const userPossessive=t=>t.replace(/\b(mio|mia|miei|mie|miei|me|mi)\b/gi,x=>({mio:'tuo',mia:'tua',miei:'tuoi',mie:'tue',me:'te',mi:'ti'})[x.toLowerCase()]);
  const target=userPossessive(goal);
  const clause=e=>{
   const t=e.text.replace(/^(non voglio|non posso|non intendo|non devo|non vorrei|non ho intenzione di|non riesco a|non so come|non so ancora se|non so se|mi restano|mi serve|mi interessa|mi basta|mi manca|mi mancano|preferisco|posso|voglio|vorrei|ho)\b/i,(v)=>({
    'non voglio':'non vuoi','non posso':'non puoi','non intendo':'non intendi','non devo':'non devi','non vorrei':'non vorresti','non ho intenzione di':'non hai intenzione di',
    'non riesco a':'non riesci a','non so come':'non sai come','non so ancora se':'non sai ancora se','non so se':'non sai se',
    'mi restano':'ti restano','mi serve':'ti serve','mi interessa':'ti interessa','mi basta':'ti basta','mi manca':'ti manca','mi mancano':'ti mancano',
    'preferisco':'preferisci','posso':'puoi','voglio':'vuoi','vorrei':'vorresti','ho':'hai'
   })[v.toLowerCase()]??v);
   return userPossessive(t);
  };
  const last=entries.at(-1),limits=entries.filter(x=>x.kind==='limit'),resources=entries.filter(x=>x.kind==='resource'),obstacles=entries.filter(x=>x.kind==='obstacle'),needs=entries.filter(x=>x.kind==='need'),allowed=entries.filter(x=>x.kind==='allow');
  const bound=limits.at(-1),resource=resources.at(-1),obstacle=obstacles.at(-1),need=needs.at(-1),allow=allowed.at(-1),attempt=entries.findLast(x=>x.kind==='attempt'),uncertain=entries.findLast(x=>x.kind==='uncertainty');
  const bounds=limits.slice(-2).map(clause).join(' e ');
  const cap=t=>t[0].toUpperCase()+t.slice(1);
  let text;
  if(r.act==='open')text=cap(target)+'? '+taskAside(goal);
  else if(r.act==='revision')text='Quindi ora '+clause(last)+'. Depenno il limite vecchio. Modulo aggiornato, che fatica.';
  else if(r.act==='limit')text=last.axis&&/^non voglio/.test(norm(last.text))?'Se '+clause(last)+', escludiamo quella strada. Evviva il lavoro risparmiato.':cap(clause(last))+'. Il piano per '+target+' deve rispettarlo. Una complicazione in più, grazie.';
  else if(r.act==='resource')text=bound?cap(clause(last))+'. Vedi se basta, tenendo presente che '+clause(bound)+'. Meno lavoro per tutti.':
    cap(clause(last))+'. Parti da quello che hai. La mia specialità è risparmiare sforzi.';
  else if(r.act==='attempt')text=cap(clause(last))+'. Dimmi cosa ti ha bloccato; non ti mando a rifare il giro.';
  else if(r.act==='uncertainty')text='Per '+target+' questo resta da verificare: '+quote(last.text)+'. Tieni un piano di riserva. Io mi offro come riserva di sonno.';
  else if(r.act==='need')text='Quindi '+clause(last)+'. Se il resto non serve, cestiniamo il lavoro extra. Con entusiasmo.';
  else if(r.act==='obstacle')text=cap(clause(last))+'. Isola quel passaggio prima di riprovare tutto. Io isolerei volentieri anche il resto del lavoro.';
  else if(r.act==='ask'){
   if(!last)return null;
   if(obstacle&&attempt)text='Hai già fatto un tentativo. Visto che '+clause(obstacle)+', prova solo quel passaggio. Una prova corta, e poi pausa.';
   else if(obstacle)text='Per '+target+', parti dal punto in cui '+clause(obstacle)+'. Una prova piccola; mica devi rifare tutto.';
   else if(uncertain)text='Prima di decidere per '+target+', chiarisci questo: '+quote(uncertain.text)+'. Tieni un’alternativa. Io voto per la pausa.';
   else if(resource&&bound)text='Per '+target+', parti con ciò che hai. Dopotutto '+clause(resource)+', ma '+bounds+'. Il lavoro vero te lo lascio.';
   else if(resource&&need)text=cap(clause(resource))+'. Vedi se quello che hai può servire per '+target+', dato che '+clause(need)+'. Niente lavoro extra.';
   else if(need&&bound)text='Per '+target+', valuta una soluzione tenendo insieme i due punti: '+clause(need)+' e '+bounds+'. Le altre al cestino.';
   else if(bound&&allow)text='Per '+target+', ora '+clause(allow)+', ma '+bounds+'. Scarta le soluzioni incompatibili. Una decisione in meno.';
   else if(bound)text='Per '+target+', ricorda che '+bounds+'. Scarta le soluzioni incompatibili. Una decisione in meno, meglio di niente.';
   else if(allow)text='Per '+target+', parti dal dato aggiornato: '+clause(allow)+'. Il limite vecchio è archiviato. Anche io, tra poco.';
   else if(resource)text='Per '+target+', prova prima con ciò che hai: '+clause(resource)+'. Non aprire un secondo cantiere a vuoto.';
   else if(attempt)text='Per '+target+', dimmi cosa è mancato al tentativo. '+cap(clause(attempt))+'. Rifare la stessa cosa è già troppo lavoro.';
   else if(need)text='Per '+target+', valuta una proposta tenendo presente che '+clause(need)+'. Il resto lo delego al cestino.';
  }
  if(!text)return null;
  // Closing preserves the answer or acknowledgment; never replaces it with
  // an unrelated regia farewell. Same dialogue still follows regia timing.
  return {kind:'composed-context',text,closing:text+' Ora pausa.'};
 }

 // Event frame for everyday reports: the object, the action already taken,
 // observable properties, and subsequent changes are separate assertions.
 // Only controlled grammar is resolved. Neither a noun catalogue nor an
 // assistant's prior prose is a source of facts.
 const eventVerbs='comprato|preso|trovato|ritirato|preparato|portato|ricevuto|lasciato|perso|aperto|chiuso|cambiato|prenotato|ordinato|raccolto|dipinto|montato|smontato|riposto|recuperato|imballato|confezionato|fotografato|sistemato|pulito|provato|consegnato|scelto|spostato|messo|costruito|riparato|lavato|asciugato|piegato|scartato|conservato|incartato|trasportato';
 const eventStart=new RegExp("^(?:(ieri|oggi|stamattina|stamani|poco fa|l'altro ieri) )?ho ("+eventVerbs+") ((?:un|una|uno|il|lo|la|i|gli|le|dei|degli|delle|due|tre|quattro) .+|(?:un|l)'[^ ]+.*)$",'i');
 const eventLocation=/\b((?:in|nel|nello|nella|nei|negli|nelle|sul|sullo|sulla|sui|sulle|sugli|accanto a(?:l|lla|i|gli|lle)?|vicino a(?:l|lla|i|gli|lle)?|sotto|sopra|dietro|davanti a(?:l|lla|i|gli|lle)?) .+)$/i;
 const eventTail=/\b(?:in|nel|nello|nella|nei|negli|nelle|sul|sullo|sulla|sui|sulle|sugli|da|dal|dallo|dalla|dai|dagli|dalle|al|allo|alla|ai|agli|alle|per|accanto|vicino|sotto|sopra|dietro|davanti)\b/i;
 const eventCancel=/\b(?:sicuramente|forse|suppongo|se|ipotetic\w*|perche|però|pero|nonostante|invece|oppure|anche se)\b/i;
 const eventMove=/^(?:messo|messa|messi|messe|portato|portata|portati|portate|lasciato|lasciata|lasciati|lasciate|riposto|riposta|riposti|riposte|spostato|spostata|spostati|spostate|sistemato|sistemata|sistemati|sistemate)$/i;
 const eventReplyKinds=new Set(['open','property','revision','uncertain','action','constraint','locationLost','recall','where','condition','ask','confirm']);
 const capEvent=t=>t[0].toUpperCase()+t.slice(1);
 const pronouns={un:'lo',uno:'lo',il:'lo',lo:'lo',una:'la',la:'la',i:'li',gli:'li',dei:'li',degli:'li',le:'le',delle:'le'};
 function eventLine(raw){
  if(!residualSafe(raw))return null;
  const t=clean(raw).replace(/’/g,"'").replace(/^(?:(?:allora|senti|comunque),? ){0,2}/i,'').replace(/^(no|anzi|rettifico|mi correggo), +/i,'$1 ');
  return t&&!/[,;:!?]/.test(t)?t:null;
 }
 function eventObject(value){
  const cut=value.search(eventTail);
  const chunk=(cut<0?value:value.slice(0,cut)).trim();
  const tail=cut<0?'':value.slice(cut).trim();
  if(!residualField(chunk)||chunk.split(' ').length>6||eventCancel.test(chunk)||/\b(?:e|o|ma|che|non)\b/i.test(chunk))return null;
  const det=/^(un'|l'|\w+ )/i.exec(chunk)?.[1]?.trim().toLowerCase();
  const pronoun=det==="un'"?'la':pronouns[det]??null;
  // With two or more objects, singular anaphora is not resolved.
  return {object:chunk,tail,pronoun,location:tail&&eventLocation.exec(tail)?.[1]||null};
 }
 function eventStep(raw,frame){
  const line=eventLine(raw);if(!line)return null;
  const q=norm(line);
  if(!raw.includes('?')){
   const start=eventStart.exec(line);
   if(start&&!eventCancel.test(start[3])){
    const parts=eventObject(start[3]);if(!parts)return null;
    const location=eventMove.test(start[2])?parts.location:null;
    return {frame:{...parts,verb:start[2].toLowerCase(),time:start[1]??null,location,property:null,propertyOld:false,actions:[],constraint:null,uncertain:null},act:'open'};
   }
  }
  if(!frame)return null;
  if(residualSocial.test(q))return {frame};
  if(raw.includes('?')){
   const recall=/^(?:e |allora |quindi )?(?:che cosa|cosa) ho (.+)$/.exec(q);
   if(recall&&recall[1]===frame.verb)return {frame,act:'recall'};
   if(/^(?:e |allora |quindi )?(?:dove (?:si trova|sta|lo trovo|la trovo|l ho (?:messo|messa|lasciato|lasciata|riposto|riposta))|in che posto (?:e|si trova))(?: ora| adesso)?$/.test(q))return {frame,act:'where'};
   if(/^(?:e |allora |quindi )?(?:com e|come si presenta|in che condizioni e|che problema ha)(?: ora| adesso)?$/.test(q))return {frame,act:'condition'};
   if(residualQuestion.test(q)||/^(?:e |ma |allora |quindi )*(?:cosa faccio|che faccio|che facciamo|come lo sistemo|come la sistemo|come risolvo)(?: ora| adesso)?$/.test(q))return {frame,act:'ask'};
   return null;
  }
  const corrected=/^(?:no|anzi|rettifico|mi correggo)[ ,]+/i.test(line);
  const c=line.replace(/^(?:(?:e|ma|però|pero|ora|adesso|no|anzi|rettifico|mi correggo)[ ,]+){0,3}/i,'');
  if(/^non si trova più lì$/i.test(c)&&frame.location)return {frame:{...frame,location:null,locationLost:true},act:'locationLost'};
  const unsure=/^non so(?: ancora)? se (.+)$/i.exec(c);
  if(unsure&&residualField(unsure[1]))return {frame:{...frame,uncertain:unsure[1]},act:'uncertain'};
  const property=/^(è|era|non è|si è|non si è|sono|non sono) (.+)$/i.exec(c);
  if(property&&frame.pronoun&&['lo','la'].includes(frame.pronoun)&&!/^(?:sono|non sono)$/i.test(property[1])&&residualField(property[2])&&!eventCancel.test(property[2])&&!/\b(?:e|o|ma|che)\b/i.test(property[2])){
   const prop=property[1].toLowerCase()+' '+property[2];
   if(/^era /.test(prop))return null; // past condition does not establish present
   return {frame:{...frame,property:prop,propertyOld:false,uncertain:corrected?null:frame.uncertain},act:corrected?'revision':'property'};
  }
  const pron=/^(non )?(l'|lo |la |li |le )ho (?:già |gia |ancora )?([\p{L}]+)(.*)$/iu.exec(c);
  if(pron&&frame.pronoun&&pron[2].trim().toLowerCase()===(pron[2].toLowerCase()==="l'"?"l'":frame.pronoun)&&
     (pron[2].toLowerCase()!=="l'"||['lo','la'].includes(frame.pronoun))&&
     new RegExp('^(?:'+eventVerbs.replace(/o(?=\||$)/g,'[oaie]')+'|toccato|toccata)$','i').test(pron[3])&&
     (!pron[4].trim()||residualField(pron[4].trim()))){
   const participle=pron[3].toLowerCase();
   if(!participle.endsWith({lo:'o',la:'a',li:'i',le:'e'}[frame.pronoun]))return null;
   const move=eventMove.test(participle),loc=eventLocation.exec(pron[4].trim())?.[1]??null;
   const action={text:c,negated:Boolean(pron[1]),verb:participle,loc};
   const next={...frame,actions:[...frame.actions,action].slice(-4)};
   if(move&&!action.negated){next.location=loc;next.locationLost=!loc;}
   if(!action.negated&&!move&&frame.property)next.propertyOld=true;
   return {frame:next,act:'action',action};
  }
  const constraint=/^non posso ([\p{L}]+?)(lo|la|li|le)$/iu.exec(c);
  if(constraint&&constraint[2]===frame.pronoun&&/^(?:cambiar|spostar|aprir|chiuder|usar|restituir|lavar|buttar|prender|sostituir|portar|riparar|toccar|montar|smontar)$/.test(norm(constraint[1])))
   return {frame:{...frame,constraint:'non puoi '+constraint[1]+constraint[2]},act:'constraint'};
  return null;
 }
 function eventReply(raw,prior=[]){
  let f=null;
  for(const row of prior.slice(-7))f=row&&!row.synthetic&&row.text!==''?eventStep(row.raw??row.query,f)?.frame??null:null;
  const r=eventStep(raw,f);if(!r?.act||!eventReplyKinds.has(r.act))return null;
  const e=r.frame,second=t=>t.replace(/\b(mio|mia|miei|mie)\b/gi,m=>({mio:'tuo',mia:'tua',miei:'tuoi',mie:'tue'})[m.toLowerCase()]),introduced=second(e.object),obj=introduced.replace(/^un'(?=\p{L})/iu,"l'").replace(/^un /i,'il ').replace(/^uno /i,'lo ').replace(/^una /i,'la '),prop=e.property,last=e.actions.at(-1), quote=t=>'«'+t+'»';
  // Avoid mechanical person conversion inside quoted facts. They remain the
  // user's reported words; only the narrow, parsed auxiliary is inflected.
  const fact=()=>prop?(e.propertyOld?'Prima dell’ultimo intervento avevi descritto ':'Hai descritto ')+obj+' così: '+quote(prop)+'.':null;
  let text;
  if(r.act==='open'){
   const report='Hai '+e.verb+' '+introduced+(e.tail?' '+second(e.tail):'')+'.';
   const aside=/^(?:preso|comprato|ordinato|prenotato|scelto)$/.test(e.verb)?' Almeno la scelta l’hai fatta senza nominarmi responsabile degli acquisti.':
    /^(?:trovato|ritirato|ricevuto|recuperato|raccolto)$/.test(e.verb)?' Missione recupero conclusa, e pensa che non ho dovuto alzarmi.':
    /^(?:perso)$/.test(e.verb)?' Non so dove sia, e non posso cercarlo al posto tuo.':
    ' L’operazione l’hai fatta tu. Questo sì che è un metodo di lavoro che approvo.';
   text=report+aside;
  }else if(r.act==='property'||r.act==='revision'){
   text=fact()+(r.act==='revision'?' Stavolta considero la descrizione nuova, non quella di prima. Altra pratica da aggiornare.':
    /\b(?:troppo|stort\w*|rovinat\w*|ammaccat\w*|rott\w*|spor[ck]\w*|impolverat\w*|graffiat\w*|manc\w*)\b/.test(norm(prop))?
    ' Prima di farci altro, valuta quel difetto. Non mi mettere anche a fare il collaudatore.':' Almeno ora so qualcosa in più; il sopralluogo resta a carico tuo.');
  }else if(r.act==='uncertain')text='Per '+obj+' non do per accertato '+quote(e.uncertain)+'. Prima verifica quel dubbio; la sfera di cristallo è in ferie.';
  else if(r.act==='action'){
   const a=r.action;
   text=a.negated?'Per '+obj+': '+quote(a.text)+'. Non lo considero un intervento già fatto. Punto per la precisione, purtroppo.':
    a.loc&&eventMove.test(a.verb)?capEvent(obj)+' ora risulta '+a.verb+' '+a.loc+'. Il trasloco l’hai fatto tu, perfetto.':
    'Per '+obj+' segno l’ultimo passaggio che mi hai detto: '+quote(a.text)+'. Non ti mando indietro a ripeterlo.';
  }else if(r.act==='constraint')text='Per '+obj+' c’è un limite: '+e.constraint+'. Quella strada la escludiamo. Che sollievo per il mio carico di lavoro.';
  else if(r.act==='locationLost')text='L’ultimo posto noto per '+obj+' non è più valido. Non invento il nuovo, mica sono un GPS.';
  else if(r.act==='recall')text='Hai detto di aver '+e.verb+' '+introduced+(e.tail?' '+second(e.tail):'')+'. Ho riletto tre righe, non lodarmi troppo.';
  else if(r.act==='where')text=e.location?'Per '+obj+' mi hai indicato questo posto: '+e.location+'. Più preciso di così mi servirebbe una planimetria.':
   'Per '+obj+' non ho un posto attuale confermato'+(e.locationLost?' dopo l’ultimo spostamento o la tua rettifica':'')+'. Non tiro a indovinare, mi costa meno.';
  else if(r.act==='condition')text=prop?fact()+(e.propertyOld?' Non so se sia ancora così.':' Non ci aggiungo una perizia immaginaria.'):'Non mi hai dato una condizione certa per '+obj+'. La perizia a distanza non è nel contratto.';
  else if(r.act==='ask'){
   if(e.uncertain)text='Prima controlla '+obj+': resta da chiarire '+quote(e.uncertain)+'. Non decidere sulla base di un forse. Io intanto sospendo il servizio peritale.';
   else if(e.propertyOld&&last&&!last.negated)text='Per '+obj+' hai segnalato '+quote(prop)+', poi '+quote(last.text)+'. Guarda com’è dopo quel passaggio prima di decidere il prossimo. Io non rifaccio il lavoro già fatto.';
   else if(e.constraint&&prop)text='Per '+obj+' hai segnalato '+quote(prop)+', ma '+e.constraint+'. Cerca un’alternativa che aggiri il problema senza violare quel limite; io non ti prometto miracoli.';
   else if(prop&&/\btroppo\b/.test(norm(prop)))text='Per '+obj+' il punto è '+quote(prop)+'. Confronta la misura o il requisito che ti serve con quello effettivo, prima di cambiare altro. Non rifacciamo tutto per sport.';
   else if(prop&&/\b(?:ammaccat\w*|stort\w*|rott\w*|graffiat\w*|rovinat\w*)\b/.test(norm(prop)))text='Per '+obj+' parti da quel difetto: '+quote(prop)+'. Controlla se riguarda una parte sola prima di intervenire sul resto. Io la perizia non te la firmo.';
   else if(last&&!last.negated)text='Per '+obj+' sei già arrivato a '+quote(last.text)+'. Controlla com’è dopo quel passaggio: rifarlo alla cieca sarebbe lavoro doppio, orrore.';
   else if(prop)text='Con '+obj+' tieni presente '+quote(prop)+'. Dimmi quale risultato vuoi ottenere prima di fare un altro intervento; non improvviso istruzioni per rovinarlo.';
   else text='Per '+obj+' mi manca ancora il problema concreto. Dimmi cosa vuoi cambiare; non mi far aprire un cantiere per sport.';
  }
  return text?{kind:'event-context',text,closing:text+' Ora pausa.'}:null;
 }

 function contextReply(raw,prior=[]){return taskContextReply(raw,prior)??eventReply(raw,prior);}

 function preservesInput(raw){
  if(typeof raw!=='string'||raw.length>450)return false;
  const t=norm(raw);
  // Only short playful/social prompts can be rewritten. A genuine
  // request, a goal, or a new statement with details keeps its own text.
  if(quoted.test(raw)||boundary.test(t))return true;
  if(explicitGoal(raw)||/^(?:(?:allora|dai|senti|e|ma) )*(?:vorrei|voglio|devo|mi piacerebbe|mi serve|sto cercando|come|quanto|dove|che cosa|cosa posso|perche|quando|aiutami|spiegami|dimmi|mi (?:dici|spieghi|aiuti|consigli))\b/.test(t))return true;
  return /^(?:(?:e|ma|no|anzi|pero|invece) )*(?:mi interessa|a me interessa|per me conta|per me e importante)\b/.test(t)||
   /[,;:]\s*[^?!.,;:]{10,}/.test(raw);
 }
 g.GeremF15ControlGoal=Object.freeze({reply,preservesInput,contextReply});
 if(typeof module==='object')module.exports=g.GeremF15ControlGoal;
})(globalThis);
