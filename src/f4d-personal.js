/* F4-D — Italian, local-only recognition of explicit self-disclosure.
 * This is a conservative grammar, not a name database or a text classifier.
 * Ambiguous requests never mutate a consolidated fact. */
(function(root){
  'use strict';
  const norm = v => String(v).normalize('NFD').replace(/\p{M}/gu,'').toLowerCase().replace(/[’']/g,"'").replace(/\s+/g,' ').trim();
  const labels = Object.freeze({name:'Nome',age:'Età dichiarata',nickname:'Soprannome',profession:'Professione',city:'Città',preference:'Preferenza',relationship:'Relazione personale'});
  const conventional = /^(?:Domenica|Pasqua|Natale|Gaia|Luna|Sole|Stella|Alba|Vera|Viola|Rosa)$/u;
  const word = "[\\p{L}]{1,30}";
  const uniWord = new RegExp("^"+word+"(?:['’\\-]"+word+")?$",'u');
  const sentenceStops = /(?:\b(?:oppure|perche|però|pero|forse|magari|non so|piuttosto|o anche|a meno che|se |scherz|come se|quanto|quando|dove|adesso|subito|domani|stasera|quanto vuoi|la mia|il mio|mio |mia |tuo |tua |loro |nome e|sono |vivo |abito |lavoro |odio |adoro |amo |piace |pensavo |precedente|persona |sito |password|telefono|cellulare|indirizzo|contatto|email|mail|pec|numero|carta|codice|account|utente|documento|tessera|data di nascita|username|profilo|credenzial)|\b(?:via|viale|piazza|corso|strada|vicolo)\s)/u;
  const firstNameStop = /^(?:a|al|alla|il|lo|la|un|una|di|da|in|nel|su|per|qui|li|oggi|ieri|stamani|stanotte|stamattina|dopodomani|pure|certamente|gia|molto|niente|nessuno|normale|cosi|amico|utente|allegro|davvero|meglio|comunque|tranquillo|urgente|geremia|stanco|triste|felice|quando vuoi|quanto vuoi|mario o|buongiorno)\b/;
  // Their grammatical roles are distinct: a call request has an adjunct
  // (time, means, purpose, politeness), not an identifying predicate.
  const callAdjunct = /^(?:(?:oggi|ieri|domani|dopodomani|stamani|stamattina|stanotte|stasera|questa (?:mattina|sera|notte)|questo pomeriggio|adesso|ora|subito|presto|tardi|poi|dopo|prima|pure|tranquillamente|urgentemente|velocemente|liberamente|certamente|volentieri|piu tardi|lunedi|martedi|mercoledi|giovedi|venerdi|sabato|domenica)(?:\s|$)|(?:a|al|alle|allo|alla|nel|nello|nelle|in|verso|dopo|prima|quando|appena|se|via|tramite|per|fra|tra|entro|finche)\s+)/u;
  const contactPattern=/[\p{N}@/\\:;<>\p{C}]|(?:https?|www|@|\b\w+\.(?:it|com|net|org)\b)/iu;
  const occupations=new Set('insegnante|docente|maestra|maestro|professore|professoressa|programmatore|programmatrice|sviluppatore|sviluppatrice|informatico|informatica|elettricista|idraulico|idraulica|geometra|architetto|architetta|medico|medica|infermiera|infermiere|farmacista|fisioterapista|psicologo|psicologa|dentista|veterinario|veterinaria|meccanico|meccanica|falegname|muratore|muratrice|cuoco|cuoca|pizzaiolo|pizzaiola|pasticcere|pasticcera|fornaio|fornaia|cameriere|cameriera|barista|commesso|commessa|impiegato|impiegata|operaio|operaia|agricoltore|agricoltrice|giardiniere|giardiniera|autista|fotografo|fotografa|illustratore|illustratrice|grafico|grafica|ricercatore|ricercatrice|traduttore|traduttrice|bibliotecario|bibliotecaria|giornalista|commercialista|avvocato|avvocata|contabile|sarto|sarta|musicista|attore|attrice|studente|studentessa|artigiano|artigiana|pensionato|pensionata|ingegnere|ingegnera|designer|sistemista|operatore sanitario|operatrice sanitaria|dipendente pubblico|dipendente pubblica|tecnico informatico|tecnica informatica|analista software|assistente amministrativo|assistente amministrativa|libero professionista|libera professionista'.split('|'));
  const relations=new Set('single|sposato|sposata|fidanzato|fidanzata|convivo|ho un fratello|ho una sorella|ho un gemello|ho una gemella|ho un compagno|ho una compagna'.split('|'));
  const cityJoiners = new Set(['a','di','dei','delle','del','della','dello','sul','sulla','sopra','sotto','in','al','nel','la','le','san','santa','d','l']);
  const confirmation = Object.freeze({name:'Mi chiamo',nickname:'Il mio soprannome è',profession:'La mia professione è',city:'Vivo a',preference:'La mia preferenza è',relationship:'Voglio che tu ricordi che'});
  function cap(v){return /^\p{Lu}/u.test(v);}
  function plain(v){return v.normalize('NFC').replace(/[’]/g,"'").replace(/\s+/g,' ').trim();}
  function factValue(kind,value){
    if(kind==='age')return typeof value==='string'&&/^(?:[1-9]\d?|1[01]\d|12[0-5])$/.test(value)?value:null;
    if(typeof value!=='string'||value.length>75||contactPattern.test(value))return null;
    const clean=plain(value), n=norm(clean), components=clean.split(/\s+/);
    if(!clean)return null;
    if(kind==='name'||kind==='nickname'){
      if(components.length>(kind==='name'?3:2)||components.some(v=>!uniWord.test(v)||v.length<2))return null;
      return clean;
    }
    if(kind==='profession'){const work=n.replace(/^(?:(?:il|la|lo|un|una)\s+|l')/,'');return occupations.has(work)?work:null;}
    if(kind==='relationship')return relations.has(n)?n:null;
    if(kind==='city'){
      if(components.length>6||components.length>1&&components[0].length<2||components.some(v=>!uniWord.test(v)))return null;
      if(components.some((v,i)=>!cap(v)&&!(i>0&&cityJoiners.has(norm(v))))||firstNameStop.test(n)&&!/^l'|^la |^le /.test(n))return null;
      return clean;
    }
    return null;
  }
  function ambiguity(kind,reason,proposal){
    return {clarify:kind,confidence:proposal?'proposta':'incerta',reason,...(proposal?{proposal}:{})};
  }
  function interpretSingle(input,preferences=Object.create(null)){
    const original=String(input??'').normalize('NFC').replace(/[’]/g,"'").trim();
    if(original.length>170||!original||/^[«»"“”'’]|[\p{C}]/u.test(original))return {};
    const question=/\?/.test(original), clean=original.replace(/[.!?]+$/,'').replace(/^(?:ciao|ehi|senti|allora),?\s+/i,'').trim();
    const prefix=clean.match(/^(?:(?:correggo|in realt[àa]|preciso|confermo)\s*[:,]\s*)/i);
    const assertion=prefix?clean.slice(prefix[0].length):clean;
    const hasConsent=/^(?:voglio che (?:tu )?ricord[ai]|ricorda|memorizza|salva nei ricordi) che\s+/i.test(assertion);
    const body=assertion.replace(/^(?:voglio che (?:tu )?ricord[ai]|ricorda|memorizza|salva nei ricordi) che\s+/i,'');
    const fixed=[
      ['name',/^(?:io )?(?:mi chiamo|il mio nome (?:è|e'|e))\s+(.+)$/iu],
      ['nickname',/^(?:il mio (?:soprannome|nomignolo) (?:è|e'|e)|preferisco che mi chiami|come soprannome uso|us[o] come soprannome)\s+(.+)$/iu],
      ['profession',/^(?:la mia professione (?:è|e'|e)|lavoro come|di mestiere faccio|faccio (?=(?:il|la|lo)\s|l'))\s*(.+)$/iu],
      ['city',/^(?:(?:io )?(?:abito a|vivo a|risiedo a)|la mia citt[àa] (?:è|e'|e))\s+(.+)$/iu],
      ['preference',/^(?:(?:a me|invece) )?(?:mi piace|mi piacciono|preferisco|adoro|la mia preferenza (?:è|e'|e))\s+(.+)$/iu],
    ];
    for(const [kind,re] of fixed){
      const m=body.match(re);if(!m)continue;
      const raw=m[1].trim(), n=norm(raw);
      if(question||contactPattern.test(raw)||/[«»"“”]/u.test(raw))return {};
      if(kind==='preference'){
        if(Object.hasOwn(preferences,n))return {confidence:'esplicita',fact:{kind,value:preferences[n]}};
        if(/\b(?:forse|oppure|non so)\b/.test(n)&&Object.keys(preferences).some(v=>n.includes(v)))return ambiguity(kind,'alternative');
        return {};
      }
      if(sentenceStops.test(n)||((kind==='name'||kind==='nickname')&&(((firstNameStop.test(n)||callAdjunct.test(n))&&!conventional.test(raw))||/\s(?:o|od|e|ed)\s/.test(n)||(raw.includes(' ')&&raw.split(' ').some((part,i)=>!cap(part)&&!(i>0&&cityJoiners.has(norm(part))))))))return ambiguity(kind,'frase');
      const value=factValue(kind,raw);
      if(value)return {fact:{kind,value},confidence:'certa'};
      return ambiguity(kind,'formato');
    }
    const call=body.match(/^(?:(?:tu )?chiamami|puoi chiamarmi|potresti chiamarmi|richiamami|puoi richiamarmi|mi chiami|mi richiami)\b[, ]*(.*)$/iu);
    if(call){
      const raw=call[1].trim(), n=norm(raw), afterPoliteness=raw.replace(/^(?:pure|tranquillamente)\s+/i,'');
      if(!raw||callAdjunct.test(n)||/richiam/i.test(call[0].slice(0,call[0].length-raw.length))){
        if(raw!==afterPoliteness){
          const value=factValue('nickname',afterPoliteness);
          if(value&&cap(afterPoliteness)&&!sentenceStops.test(norm(afterPoliteness))&&!firstNameStop.test(norm(afterPoliteness)))return ambiguity('nickname','chiamata',{kind:'nickname',value});
        }
        return {callback:true,confidence:'nessuna'};
      }
      const value=factValue('nickname',raw);
      if(value&&cap(raw)&&!question&&!sentenceStops.test(n)&&!firstNameStop.test(n))return ambiguity('nickname','chiamata',{kind:'nickname',value});
      return ambiguity('name','chiamata');
    }
    const profession=body.match(/^sono (?:un[ao]? )?(.+)$/iu);
    if(profession&&!question&&factValue('profession',profession[1])){
      const value=factValue('profession',profession[1]);
      return hasConsent?{confidence:'certa',fact:{kind:'profession',value}}:ambiguity('profession','autodescrizione',{kind:'profession',value});
    }
    const relationship=body.match(/^(?:sono )?(.+)$/iu);
    if(relationship&&!question&&(hasConsent||/^(?:sono |ho |convivo\b)/i.test(body))&&factValue('relationship',relationship[1])){
      const value=factValue('relationship',relationship[1]);
      return hasConsent?{confidence:'certa',fact:{kind:'relationship',value}}:ambiguity('relationship','consenso',{kind:'relationship',value});
    }
    return {};
  }
  // The copula is not a naming verb. For single tokens in that weak
  // frame use positive evidence; greeting/explicit naming frames carry
  // stronger grammatical evidence, while unknown plain predicates abstain.
  const givenNames=new Set(('ada adam adriana agnese alessandra alessandro alessio alice alina amelia andrea angela anna antonio beatrice bruno camilla carla carlo carmen chiara claudia daniele daniela davide diego dario elena elia elisa elisabetta emanuela emanuele emilia emma federica federico filippo francesca francesco franco gabriele gaia giacomo giorgia giorgio giovanna giovanni giulia giulio giuseppe greta ilaria irene isabella jacopo jean laura leo leonardo lorenzo luca lucia luigi luisa manuel marco maria mario marta martina matteo mattia michela michele monica nadia nicholas nicolas nicola nina noemi olivia paolo paola patrizia pietro rachele rebecca riccardo roberto rosa sabrina samuele sara silvia simone sofia stefania stefano teresa tommaso valentina valerio veronica vincenzo viola vittoria vittorio yuri').split(' '));
  const spellAge={diciotto:18,diciannove:19,venti:20,trenta:30,quaranta:40,cinquanta:50,sessanta:60,settanta:70,ottanta:80,novanta:90,cento:100};
  const tens=[['vent',20],['trent',30],['quarant',40],['cinquant',50],['sessant',60],['settant',70],['ottant',80],['novant',90]];
  const units=['uno','due','tre','quattro','cinque','sei','sette','otto','nove'];
  function ageNumber(v){
    const t=norm(v);if(/^\d{1,3}$/.test(t))return Number(t);if(Object.hasOwn(spellAge,t))return spellAge[t];
    for(const [stem,base] of tens)for(let i=0;i<units.length;i++){
      const vowel=(i===0||i===7)?'':base===20?'i':'a';
      if(stem+vowel+units[i]===t)return base+i+1;
    }
    return NaN;
  }
  function ageClaim(text){
    const m=text.match(/^(?:io )?(?:ho|di et[àa] ho|la mia et[àa] (?:è|e'?))\s+(\d{1,3}|\p{L}{3,18})\s+ann[oi]$/iu);
    if(!m)return null;
    const value=factValue('age',String(ageNumber(m[1])));
    return value?{kind:'age',value}:null;
  }
  function selfPresentation(body){
    const g=body.match(/^(?:(?:ciao|salve|buond[iì]|buonasera|buongiorno|ehi|piacere)(?:[!,]\s*|\s+))(.+)$/iu);
    const t=g?g[1]:body;
    const frame=t.match(/^(?:(?:io )?(?:sono|sarei)|mi presento[:,]?)\s+(.+)$/iu);
    const postfix=body.match(/^(.+),\s*piacere(?: di (?:conoscerti|conoscerla))?$/iu);
    const value=frame?.[1]??postfix?.[1]??(g&&/^piacere\b/i.test(body)?g[1]:null);
    if(!value||!factValue('name',value)||sentenceStops.test(norm(value))||firstNameStop.test(norm(value)))return null;
    const parts=value.split(' '), known=givenNames.has(norm(parts[0]));
    // Unknown names after a bare "sono" may actually be states/qualifiers.
    if(!known&&!(postfix&&cap(value)||g&&/^piacere\b/i.test(body)&&cap(value)))return null;
    // No adjacent lower-case nominal predicates: e.g. «Sono Marco stanco».
    if(parts.length>1&&parts.slice(1).some(v=>!cap(v)))return null;
    return {kind:'name',value:known&&!cap(value)?value[0].toLocaleUpperCase('it-IT')+value.slice(1):value};
  }
  const assistantIdentity=/^(?:(?:geremia|ehi geremia|senti|scusa|dimmi|mi dici|mi diresti) )*(?:(?:tu )?come ti chiami|chi (?:sei|saresti)(?: tu)?|qual e il tuo nome|come (?:dovrei|posso|devo) chiamarti|ti puoi presentare|puoi presentarti|presentati)(?: per favore)?$/;
  function identityReply(text){
    return assistantIdentity.test(norm(text).replace(/[,;!?\.]+/g,' ').replace(/\s+/g,' ').trim())?'Mi chiamo GeremIA. Sono un’intelligenza artificiale locale, con un talento sproporzionato per rimandare le cose.':null;
  }
  function interpret(input,preferences=Object.create(null)){
    const original=String(input??'').normalize('NFC').replace(/[’]/g,"'").trim();
    if(original.length>300||/[?«»"“”\p{C}]/u.test(original)||!original)return interpretSingle(original,preferences);
    const cleaned=original.replace(/[.!]+$/,'').trim();
    const prefix=cleaned.match(/^(?:(?:mi correggo|correggo|in realt[àa]|preciso|confermo|rettifico|anzi)[,:]\s*|da oggi\s+)/iu)?.[0]??'';
    // Remove a conventional opening only when it directly precedes a
    // first-person naming/age/city clause. Do not peel arbitrary prose.
    let rawBody=cleaned.slice(prefix.length);
    // Exact courtesy close after a first-person naming clause only.
    rawBody=rawBody.replace(/^((?:io )?mi chiamo\s+[^,;]+),\s*piacere(?: di (?:conoscerti|conoscerla))?$/iu,'$1');
    // A conventional self-introduction may combine name and home without a verb
    // in the second clause. Require both clauses to be explicitly first-person.
    const intro=rawBody.match(/^(?:(?:ci presentiamo(?: per bene)?|mi presento)[,:]\s*)?(?:io sono|mi chiamo)\s+([^,;]+)[,;]\s*(?:di casa|residente)\s+(a|in)\s+([^,;]+)$/iu);
    if(intro){
      const name=intro[1],place=intro[3];
      const strictName=interpretSingle('Mi chiamo '+name,preferences).fact;
      const city=interpretSingle('Vivo '+intro[2]+' '+place,preferences).fact;
      if(strictName?.kind==='name'&&city?.kind==='city')return {fact:strictName,facts:[strictName,city],confidence:'certa'};
    }
    const greeted=rawBody.replace(/^(?:(?:ciao|salve|buongiorno|buonasera|buond[iì]|ehi)(?:\s+(?:bello|bella|geremia|a tutti))?\s*[,!.]\s*|(?:ciao|salve|buongiorno|buonasera|buond[iì]|ehi)\s+)?(?:comunque[, ]+\s*)?(?=(?:io\s+)?(?:mi chiamo\b|(?:sono|sarei)\b|ho \S+ ann[oi]\b|(?:vivo|abito|risiedo) a\b))/iu,'');
    // A present-tense residence claim may start with a time qualifier. Do
    // not strip historical, hypothetical, or future qualifiers.
    const body=greeted.replace(/^(?:al momento|per adesso|attualmente|ora|adesso)[, ]+\s*(?=(?:io\s+)?(?:abito|vivo|risiedo)\s+a\b)/iu,'');
    // A name and independently valid possessive naming claim may coexist.
    // The association keeps its own scope; only the person's own name is a
    // permanent self-fact. Never accept arbitrary trailing prose as a name.
    const compound=body.match(/^((?:io\s+)?(?:mi chiamo|il mio nome (?:è|e))\s+[^,;]+?)(?:\s*[,;]\s*(?:e\s+)?|\s+e\s+)((?:(?:il|la|lo)\s+)?mi(?:o|a)\s+.+|ho un(?:a)?\s+.+)$/iu);
    if(compound&&!/\b(?:forse|per finta|per scherzo|se fosse|se fossi)\b/iu.test(body)){
      const own=interpretSingle(compound[1],preferences).fact,linked=root.GeremF5Association?.parse(compound[2]);
      if(own?.kind==='name'&&linked?.op==='name'&&!linked.former)return {fact:own,facts:[own],confidence:'certa'};
    }
    // Only split before an independently anchored self-disclosure. Never
    // peel a clause out of a conditional, reported utterance, or quotation.
    const clauses=body.split(/(?:\s*[,;]\s*(?:e\s+)?|\s+e\s+)(?=(?:io\s+)?(?:mi chiamo\b|(?:vivo|abito|risiedo) a\b|ho (?:\d{1,3}|\p{L}{3,18}) ann[oi]\b|lavoro come\b|la mia citt[àa] (?:è|e)\s))/iu);
    const facts=[];
    let first=null;
    for(const [index,clause] of clauses.entries()){
      const strict=interpretSingle(clause,preferences);
      const hasQualifier=/\b(?:per (?:finta|scherzo)|scherzavo|forse|senza dubbio|come se)\b/i.test(clause);
      const fact=strict.fact??(!strict.proposal&&!strict.clarify&&!strict.callback&&!hasQualifier?(ageClaim(clause)??selfPresentation(clause)):null);
      if(!index){first=fact??null;if(clauses.length>1&&!first)return interpretSingle(original,preferences);}
      // Do not write a disputed value within one utterance.
      if(fact){
        if(facts.some(f=>f.kind===fact.kind&&norm(f.value)!==norm(fact.value)))return ambiguity(fact.kind,'contraddizione');
        if(!facts.some(f=>f.kind===fact.kind))facts.push(fact);
      }
    }
    return facts.length?{fact:facts[0],facts,confidence:'certa'}:interpretSingle(original,preferences);
  }
  function confirmationText(kind,value){return confirmation[kind]+' '+value;}
  function isConfirmation(text,kind){
    const t=norm(text).replace(/[.!]+$/,'').trim();
    return {
     nickname:/^(?:confermo (?:il )?soprannome|salva (?:il )?soprannome)$/,
     profession:/^(?:confermo (?:la )?professione|salva (?:la )?professione)$/,
     relationship:/^(?:confermo (?:la )?relazione|salva (?:la )?relazione)$/
    }[kind]?.test(t)??false;
  }
  function recallKind(n){
    const q=n.replace(/^(?:(?:ecco il punto|ti spiego|senti|allora|comunque|ehi|scusa|dimmi|mi dici|mi diresti)[:, ]+)+/,'').replace(/^(?:(?:ti )?(?:ricordi|ricordavi|ricorderesti|ricordassi|rammenti)(?: ancora)?|sai|mi dici)(?: (?:di|del))?\s+/,'').replace(/^(?:per caso|ancora) /,'').replace(/(?: per caso| ancora)$/,'');
    return /^(?:(?:quanti ann[oi] ho|che et[aà] ho|qual e la mia eta|la mia eta)(?: adesso| ora)?|la mia et[aà])$/.test(q)?'age':
      /^come mi chiamo$|^(?:qual e )?(?:il )?mio nome$/.test(q)?'name':
      /^(?:qual e )?il mio (?:soprannome|nomignolo)$|^con quale soprannome mi chiami$/.test(q)?'nickname':
      /^(?:qual e )?la mia professione$|^che lavoro faccio$|^cosa faccio di mestiere$/.test(q)?'profession':
      /^(?:in che citta vivo|dove abito|dove vivo|in quale citta (?:abito|vivo|risiedo)|qual e la mia citta|dove (?:ho detto|ti ho detto|avevo detto|ti avevo detto) che (?:abito|vivo|risiedo)|in che citta ti ho detto che (?:abito|vivo)|dove sto di casa|dove ti ho detto che sto di casa|a casa mia dove sta|dove ti ricordi che (?:abito|vivo))$/.test(q)?'city':
      /^(?:cosa mi piace|che cosa mi piace|cosa preferisco|le mie preferenze)$/.test(q)?'preference':
      /^(?:qual e la mia relazione personale|cosa ti ho detto della mia relazione|che relazione ti ho detto di ricordare)$/.test(q)?'relationship':null;
  }
  const api=Object.freeze({interpret,factValue,confirmationText,isConfirmation,recallKind,identityReply,labels,norm,callAdjunct});
  root.GeremiaPersonal=api;
  if(typeof module!=='undefined'&&module.exports)module.exports=api;
})(globalThis);
