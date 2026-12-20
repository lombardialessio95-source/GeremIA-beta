/* F4-D — Italian, local-only recognition of explicit self-disclosure.
 * This is a conservative grammar, not a name database or a text classifier.
 * Ambiguous requests never mutate a consolidated fact. */
(function(root){
  'use strict';
  const norm = v => String(v).normalize('NFD').replace(/\p{M}/gu,'').toLowerCase().replace(/[’']/g,"'").replace(/\s+/g,' ').trim();
  const labels = Object.freeze({name:'Nome',nickname:'Soprannome',profession:'Professione',city:'Città',preference:'Preferenza',relationship:'Relazione personale'});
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
  function interpret(input,preferences=Object.create(null)){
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
      ['city',/^(?:abito a|vivo a|risiedo a|la mia citt[àa] (?:è|e'|e))\s+(.+)$/iu],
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
    const q=n.replace(/^(?:(?:ti )?ricordi|sai|ti ricordi ancora|mi dici)\s+/,'');
    return /^come mi chiamo$|^(?:qual e )?il mio nome$/.test(q)?'name':
      /^(?:qual e )?il mio (?:soprannome|nomignolo)$|^con quale soprannome mi chiami$/.test(q)?'nickname':
      /^(?:qual e )?la mia professione$|^che lavoro faccio$|^cosa faccio di mestiere$/.test(q)?'profession':
      /^(?:in che citta vivo|dove abito|dove vivo|in quale citta abito|qual e la mia citta)$/.test(q)?'city':
      /^(?:cosa mi piace|che cosa mi piace|cosa preferisco|le mie preferenze)$/.test(q)?'preference':
      /^(?:qual e la mia relazione personale|cosa ti ho detto della mia relazione|che relazione ti ho detto di ricordare)$/.test(q)?'relationship':null;
  }
  const api=Object.freeze({interpret,factValue,confirmationText,isConfirmation,recallKind,labels,norm,callAdjunct});
  root.GeremiaPersonal=api;
  if(typeof module!=='undefined'&&module.exports)module.exports=api;
})(globalThis);
