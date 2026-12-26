/* F5-B: context reconstructed only from exchanges delivered in this chat. */
(function(g){
 'use strict';
 const clean=s=>String(s??'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[^a-z0-9 ]/g,' ').replace(/\s+/g,' ').trim();
 const syntax=s=>String(s??'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[−–]/g,'-').replace(/×/g,'*').replace(/÷/g,'/').replace(/€/g,' euro').replace(/[?!]+$/,'').replace(/\.$/,'').trim();
 const nums='zero uno due tre quattro cinque sei sette otto nove dieci undici dodici tredici quattordici quindici sedici diciassette diciotto diciannove'.split(' ');
 const tens=['','','venti','trenta','quaranta','cinquanta','sessanta','settanta','ottanta','novanta'];
 const words=Object.create(null);
 nums.forEach((v,i)=>{words[v]=i;});
 for(let i=2;i<tens.length;i++)for(let j=0;j<10;j++)words[(j===1||j===8?tens[i].slice(0,-1):tens[i])+(j?nums[j]:'')]=i*10+j;
 Object.assign(words,{una:1,un:1,cento:100,mille:1000,mezzo:'0,5',meta:'0,5'});
 function vocab(t){return t.replace(/\b[a-z]+\b/g,w=>Object.hasOwn(words,w)?words[w]:w);}
 const cap={francia:'Parigi',italia:'Roma',germania:'Berlino',spagna:'Madrid',portogallo:'Lisbona',grecia:'Atene',austria:'Vienna',irlanda:'Dublino',norvegia:'Oslo',finlandia:'Helsinki',svezia:'Stoccolma',danimarca:'Copenaghen',canada:'Ottawa',giappone:'Tokyo',egitto:'Il Cairo',brasile:'Brasilia',argentina:'Buenos Aires',polonia:'Varsavia',belgio:'Bruxelles',svizzera:'Berna'};
 const units=Object.create(null);
 for(const [kind,factor,display,forms] of [
  ['length',1,'m','m metro metri'],['length',1000,'km','km chilometro chilometri kilometro kilometri'],
  ['length',.01,'cm','cm centimetro centimetri'],['length',.001,'mm','mm millimetro millimetri'],
  ['mass',1000,'kg','kg chilo chili chilogrammo chilogrammi'],['mass',1,'g','g grammo grammi'],['mass',.001,'mg','mg milligrammo milligrammi'],
  ['volume',1,'l','l litro litri'],['volume',.001,'ml','ml millilitro millilitri'],
  ['time',1,'s','s secondo secondi'],['time',60,'min','min minuto minuti'],['time',3600,'h','h ora ore'],['time',86400,'giorni','giorno giorni'],
 ])for(const f of forms.split(' '))units[f]={kind,factor,display};
 const abs=n=>n<0n?-n:n;
 function gcd(a,b){a=abs(a);b=abs(b);while(b)[a,b]=[b,a%b];return a||1n;}
 function rat(n,d=1n){
  if(!d)throw Error('zero');
  const v=gcd(n,d);n/=v;d/=v;if(d<0n){n=-n;d=-d;}
  if(abs(n)>10n**70n||d>10n**70n)throw Error('limit');
  return {n,d};
 }
 const nRe='\\d{1,12}(?:[.,]\\d{1,10})?';
 const valRe='-?'+nRe;
 function parseVal(s){
  if(!new RegExp('^'+valRe+'$').test(s))throw Error('format');
  const clean=s.replace(',','.'), neg=clean[0]==='-',p=(neg?clean.slice(1):clean).split('.');
  return rat(BigInt(p.join(''))*(neg?-1n:1n),10n**BigInt(p[1]?.length||0));
 }
 function ar(a,o,b){
  if(o==='+')return rat(a.n*b.d+b.n*a.d,a.d*b.d);
  if(o==='-')return rat(a.n*b.d-b.n*a.d,a.d*b.d);
  if(o==='*')return rat(a.n*b.n,a.d*b.d);
  if(o==='/')return rat(a.n*b.d,a.d*b.n);
  if(o==='^'){
   if(b.d!==1n||abs(b.n)>12n)throw Error('limit');
   return b.n<0n?rat(a.d**(-b.n),a.n**(-b.n)):rat(a.n**b.n,a.d**b.n);
  }
  throw Error('format');
 }
 function rounded(x,k){
  const ten=10n**BigInt(k), num=abs(x.n)*ten;
  return rat((num/x.d+(num%x.d*2n>=x.d?1n:0n))*(x.n<0n?-1n:1n),ten);
 }
 function sayNum(x){
  let d=x.d;
  for(const z of [2n,5n])while(d%z===0n)d/=z;
  let y=x,apx=d!==1n;
  if(apx)y=rounded(x,10);
  let num=abs(y.n),whole=num/y.d,rem=num%y.d,result=(y.n<0n?'-':'')+String(whole);
  if(rem){
   let tail='';
   while(rem&&tail.length<24){rem*=10n;tail+=String(rem/y.d);rem%=y.d;}
   if(rem){y=rounded(x,10);return {shown:sayNum(y).shown,apx:true};}
   result+=','+tail;
  }
  return {shown:result,apx};
 }
 function fullExpr(t){
  const expr=vocab(t)
   .replace(/(\d+(?:[.,]\d+)?)\s*%\s*(?:di|del)\s+/g,'($1/100)*')
   .replace(/\b([0-9]+)\s+(mezzi|terzi|quarti|quinti|sesti|settimi|ottavi|noni|decimi)\b/g,(_,a,b)=>'('+a+'/'+({mezzi:2,terzi:3,quarti:4,quinti:5,sesti:6,settimi:7,ottavi:8,noni:9,decimi:10}[b])+')')
   .replace(/\)\s+(?:di|del)\s+/g,')*')
   .replace(/\b(?:al quadrato)\b/g,'^2').replace(/\b(?:al cubo)\b/g,'^3')
   .replace(/\balla (seconda|terza|quarta|quinta|sesta|settima|ottava|nona|decima)\b/g,(_,b)=>'^'+({seconda:2,terza:3,quarta:4,quinta:5,sesta:6,settima:7,ottava:8,nona:9,decima:10}[b]))
   .replace(/\b(?:moltiplicato per|volte|per)\b/g,'*')
   .replace(/\bdiviso(?: per)?\b|:/g,'/').replace(/\bpiu\b/g,'+').replace(/\bmeno\b/g,'-').replace(/\balla\b/g,'^').replace(/\bx\b/g,'*')
   .trim();
  if(!/^[\d.,+*/^()\s-]+$/.test(expr)||!/[+*/^-]/.test(expr.slice(1))||expr.length>160)return null;
  const tokens=expr.match(/\d+(?:[.,]\d+)?|[-+*/^()]/g)??[];
  if(tokens.length>65||tokens.join('')!==expr.replace(/\s+/g,''))return null;
  let pos=0;
  function atom(){
   if(tokens[pos]==='('){pos++;const x=sum();if(tokens[pos++]!==')')throw Error('format');return {value:x.value,op:null};}
   return {value:parseVal(tokens[pos++]??''),op:null};
  }
  function power(){
   const a=atom();if(tokens[pos]!=='^')return a;pos++;
   const b=unary();return {value:ar(a.value,'^',b.value),a:a.value,b:b.value,op:'^'};
  }
  function unary(){
   if(tokens[pos]==='-'||tokens[pos]==='+'){const op=tokens[pos++],x=unary();return {value:op==='-'?rat(-x.value.n,x.value.d):x.value,op:null};}
   return power();
  }
  function prod(){
   let a=unary();while(tokens[pos]==='*'||tokens[pos]==='/'){const op=tokens[pos++],b=unary();a={value:ar(a.value,op,b.value),a:a.value,b:b.value,op};}return a;
  }
  function sum(){
   let a=prod();while(tokens[pos]==='+'||tokens[pos]==='-'){const op=tokens[pos++],b=prod();a={value:ar(a.value,op,b.value),a:a.value,b:b.value,op};}return a;
  }
  const x=sum();
  return pos===tokens.length?x:null;
 }

 // Complete, bounded Italian clauses only: never infer a bill from a stray number.
 const thing='(?:bigliett[oi]|quadern[oi]|libr[oi]|bottigli[ae]|magliett[ae]|penne|penn[ae]|panin[oi]|pezzi?|porzion[ei]|pizz[ae]|caffe|tazz[ae])';
 const group='(?:scatol[ae]|pacch[oi]|confezion[ei]|casse|vassoi[o]?|grupp[oi]|sacchett[oi]|bust[ae])';
 const countUnit='(?:pezzi?|bigliett[oi]|penn[ae]|matit[ae]|bottigli[ae]|quadern[oi]|libr[oi]|panin[oi]|porzion[ei]|pizz[ae]|biscotti|tazz[ae])';
 const naturalCues=/\b(?:mi calcoli|mi calcola|calcolami|per cento|quanto (?:mi )?(?:spendo|pago|costa|costano|resta|restano|rimane|rimangono|ho speso)|quant[ie] (?:sono|ne ho|ne restano|ne rimangono|in tutto|pezzi|biglietti|penne|matite|bottiglie|quaderni|libri|panini|porzioni|pizze|biscotti)|ne (?:regalo|vendo|perdo|consumo|mangio|uso|compro|tolgo|aggiungo)|erano)\b/;
 const rx=source=>new RegExp(source);
 const prefixPurchase='(?:ho comprato|ho preso|prendo|compro|devo comprare|mi servono|vogliamo comprare|ordino|abbiamo comprato)';
 const askCost='(?:quanto (?:spendo|pago|costa|costano|viene|fa|ho speso)(?: in (?:tutto|totale))?|qual e il totale)';
 const askCount='(?:quant[ie](?: pezzi| biglietti| penne| matite| bottiglie| quaderni| libri| panini| porzioni| pizze| biscotti| tazze)? (?:sono|ne ho|ne abbiamo|ce ne sono)(?: in tutto)?|quant[ie] in tutto|quanto fa(?: in tutto)?)';
 const askRemain='(?:quant[ie](?: ne)? (?:restano|rimangono|mi restano|mi rimangono)|quanto (?:resta|rimane|mi resta|mi rimane)|quanto ho ancora)(?: in (?:tutto|totale))?';
 const computed=(a,op,b,unit,meta=null)=>({x:{value:ar(a,op,b),a,b,op,meta},unit});
 function natural(q,prev){
  const suffix='[,.]?\\s*', n='(\\d{1,8})';
  let m=q.match(rx('^'+prefixPurchase+' '+n+' ('+thing+') (?:a|da|che costano) ('+valRe+') (?:euro|eur)(?: (?:l[\'’](?:uno|1)|cadauno|ciascuno|a testa))?'+suffix+askCost+'$'));
  if(m)return computed(parseVal(m[1]),'*',parseVal(m[3]),'euro',{kind:'purchase',noun:m[2]});
  m=q.match(rx('^('+thing+') (?:costano|a) ('+valRe+') euro (?:l[\'’](?:uno|1)|cadauno|ciascuno)[,.]? (?:ne prendo|ne compro|me ne servono) '+n+suffix+askCost+'$'));
  if(m)return computed(parseVal(m[3]),'*',parseVal(m[2]),'euro',{kind:'purchase',noun:m[1]});
  m=q.match(rx('^(?:ho|ci sono|abbiamo|prendo|ho preso) '+n+' ('+group+') (?:con|da|di) '+n+'(?: ('+countUnit+'))?(?: (?:ognun[oa]|ciascun[oa]|per (?:scatola|pacchetto|confezione|gruppo)))?'+suffix+askCount+'$'));
  if(m)return computed(parseVal(m[1]),'*',parseVal(m[3]),m[4]??'pezzi',{kind:'group',noun:m[2]});
  m=q.match(rx('^(?:ho|avevo|mi restavano) ('+valRe+') (euro|'+countUnit+')[,.]? (?:e )?(?:ne (?:regalo|vendo|perdo|consumo|mangio|uso|tolgo|ho spesi|ho regalati|ho mangiati|ho tolti)|ho speso|spendo|pago|do via|metto da parte) ('+valRe+')(?: (euro|'+countUnit+'))?'+suffix+askRemain+'$'));
  if(m&&(!m[4]||m[4]===m[2])){
   const a=parseVal(m[1]),b=parseVal(m[3]);
   if(a.n<0n||b.n<0n||ar(a,'-',b).n<0n)return {line:'La quantità da togliere supera quella di partenza o è negativa. Controlla i due numeri prima di fare il saldo.'};
   return computed(a,'-',b,m[2],{kind:'stock'});
  }
  m=q.match(rx('^(?:no[, ]+|in realta\\s+|correggo[:, ]+)?(?:erano|sono|ne prendo|ne compro|ne ho comprati|ne voglio|me ne servono) '+n+'(?: ('+thing+'|'+group+'))?(?: (?:invece di|non)(?: )?'+n+')?(?:[,.]? '+askCost+')?$'));
  if(m&&prev?.x?.meta&&['purchase','group'].includes(prev.x.meta.kind)){
   const {meta,b,a}=prev.x;
   if(m[2]&&m[2]!==meta.noun)return {line:'Hai indicato un oggetto diverso: il prezzo o il contenuto è lo stesso? Per ora non riciclo il vecchio conto.'};
   if(m[3]&&a.n!==BigInt(m[3]))return {line:'La quantità da correggere non coincide con quella dell’ultimo conto. Quale numero devo usare?'};
   return computed(parseVal(m[1]),'*',b,prev.x.unit,meta);
  }
  m=q.match(rx('^(?:e (?:se )?)?(?:ne (?:regalo|vendo|perdo|consumo|mangio|uso|tolgo)|spendo|pago|tolgo) ('+valRe+')(?: (euro|'+countUnit+'))?(?:[,.]? '+askRemain+')?$'));
  if(m){
   if(!prev)return {line:'Da quale quantità devo togliere quel numero? Dimmi anche se sono euro, pezzi o altro.'};
   const {unit,value,meta}=prev.x;
   if(!unit&&!m[2])return null;
   if(m[2]&&unit&&m[2]!==unit)return {line:'Le unità non coincidono con l’ultimo conto. Dimmi cosa resta e in quale unità.'};
   if(meta?.kind==='purchase'&&!m[2])return {line:'Vuoi togliere degli euro oppure correggere il numero di articoli? Sono due conti diversi.'};
   const b=parseVal(m[1]);
   if(b.n<0n||ar(value,'-',b).n<0n)return {line:'Stai togliendo più di quello che risulta disponibile, oppure hai dato un importo negativo. Quale numero correggo?'};
   return computed(value,'-',b,unit||m[2],{kind:'stock'});
  }
  return null;
 }

 const safe=/^[a-z0-9.,!?+\-−–×÷*/^():%€'’\s]+$/iu;
 const starts=/^(?:mi dici\s+|mi sai dire\s+|puoi dirmi\s+|per favore\s+)?(?:quanto\s+(?:fa|fanno|viene|vale)|mi calcoli|mi calcola|puoi calcolare|riesci a calcolare|calcolami|calcola|operazione|risolvi(?: il calcolo)?)(?::?\s+|$)/;
 const threadStart=/^(?:e\s+)?(?:se\s+)?(?:ci\s+|ne\s+|lo\s+)?(?:aggiung(?:i|o|iamo)|somm(?:a|o|iamo)|(?:togli(?:lo|ene|amo)?|tolgo)|sottrai|sottraggo|sottraiamo|moltiplic(?:a(?:lo)?|o|hiamo)|divid(?:i(?:lo)?|o|iamo)|raddoppia(?:lo)?|dimezza(?:lo)?|triplica(?:lo)?|arrotonda(?:lo)?|riparti|torna|parti|quanto viene in totale|qual e il totale|totale)\b/;
 // An attempted update is distinct from a result actually delivered.
 const resultRelative=/^(?:e\s+)?(?:mettici|metti|metto|aggiungi|aggiungo|leva|levo|togli|tolgo)\s+.+?\s+(?:in piu|in meno|al risultato|dal risultato)(?:\s+(?:al|dal) risultato)?$/;
 const clarify=line=>({mode:'clarify',line});
 const answer=(line,mode='thread')=>({mode,line});
 const mathError=e=>e.message==='zero'?answer('Non posso dividere per zero. Su quello non transige nemmeno la mia pigrizia.','math'):e.message==='limit'?answer('Quel calcolo supera i limiti del mio calcolatore locale. Non invento il risultato, almeno oggi.','math'):null;
 const hypotheticalCalculation=raw=>clean(raw).match(/^se (?:faccio|calcolo) (\d{1,9}) (piu|meno|per|diviso) (\d{1,9}) (?:quanto (?:fa|viene|ottengo)|che risultato ottengo)$/);
 // F15-A M02: a table is a list of products, not a scalar to apply a later
 // arithmetic operation to. Parse complete speech acts, never a keyword alone.
 const tablePrompt=value=>syntax(value).replace(/[’]/g,"'").replace(/\s+/g,' ').trim()
  .replace(/^(?:(?:geremia|ciao|salve|buongiorno|buonasera|senti|ehi|scusa|per favore|dai),? )+/,'')
  .replace(/(?:[, ]+per favore|[, ]+grazie)$/,'');
 const tableValue="(?:\\d{1,12}|[a-z]+)";
 const tableOf="(?:(?:del|dello|della|di) +|dell' *)("+tableValue+")";
 const tableLimit="(?: (?:fino a|fino al|dall'1 al|da 1 a) ("+tableValue+"))?";
 const tableDirect=new RegExp("^(?:(?:e|poi|ora|adesso|invece|anche|allora|ma) )*(?:(?:mi )?(?:dai|dammi|dici|dimmi|scrivi|scrivimi|fai|fammi|recita|reciti|recitami|calcoli|calcolami|mostri|mostrami|elenca|elencami|ripeti|ripetimi|dammi da studiare)|(?:mi )?(?:puoi|potresti|sapresti|riesci a) (?:dar(?:e|mi)|dir(?:e|mi)|scriver(?:e|mi)|far(?:e|mi)|recitar(?:e|mi)|calcolar(?:e|mi)|mostrar(?:e|mi)|elencar(?:e|mi)|ripeter(?:e|mi))|(?:vorrei|voglio|mi serve|mi servirebbe|qual e|quale e|quant e|fammi vedere|fai vedere|facciamo|vediamo))? *(?:(?:tutta )?(?:la |una )?|la (?:tutta )?)tabellina (?:completa )?"+tableOf+tableLimit+"(?: (?:completa|per esteso|a voce|intera))?$");
 const tableFollow=new RegExp("^(?:(?:e|poi|ora|adesso|invece|anche|allora|dai|anzi|no,?) )*(?:(?:mi )?(?:dai|dammi|dimmi|mostrami|fai|fammi|scrivi|scrivimi|calcola) )?(?:(?:anche )?(?:quella|quelli) |(?:anche )?(?:la|i) )?"+tableOf+tableLimit+"(?: (?:completa|per esteso|intera))?$");
 const tableRepeat=/^(?:(?:e|poi|ora|adesso|dai|allora) )*(?:ripetila|riscrivila|ridimmela|rifalla|dimmela|mostramela|scrivimela|fammela|rifammi la tabellina|ripeti la tabellina)(?: (?:completa|per esteso|da capo|intera|tutta))?$/;
 const tableTo=new RegExp("^(?:(?:e|poi|ora|adesso|dai|allora) )*(?:vai |continua |falla |scrivila )?(?:fino a|fino al) ("+tableValue+")$");
 // Requests to list multiples are the same bounded product list. A bare
 // discussion of multiples (definitions, properties, negations) is not.
 const multipleDirect=new RegExp("^(?:(?:e|poi|ora|adesso|anche|allora|ma) )*(?:(?:mi )?(?:dai|dammi|dici|dimmi|scrivi|scrivimi|fai|fammi|mostri|mostrami|elenca|elencami|calcola|calcolami)|(?:mi )?(?:puoi|potresti|sapresti|riesci a) (?:dar(?:e|mi)|dir(?:e|mi)|scriver(?:e|mi)|mostrar(?:e|mi)|elencar(?:e|mi)|calcolar(?:e|mi))|(?:vorrei|voglio) (?:vedere|sapere|avere|conoscere)|fammi vedere|fai vedere|quali sono|mi serve|mi servono) (?:i )?(?:primi )?(?:("+tableValue+") )?multipli "+tableOf+"$");
 const multipleBounded=new RegExp("^(?:i )?primi ("+tableValue+") multipli "+tableOf+"$");
 const tableNumber=x=>Number(vocab(x??''));
 function tableRequest(raw,prior=null){
  const t=tablePrompt(raw),direct=t.match(tableDirect),multiples=t.match(multipleDirect)||t.match(multipleBounded);
  const next=prior&&t.match(tableFollow),to=prior&&t.match(tableTo);
  const repeat=prior&&tableRepeat.test(t);
  if(!direct&&!multiples&&!next&&!to&&!repeat)return null;
  const m=direct||next,n=multiples?tableNumber(multiples[2]):m?tableNumber(m[1]):prior.n,len=multiples&&multiples[1]?tableNumber(multiples[1]):m&&m[2]?tableNumber(m[2]):to?tableNumber(to[1]):repeat?prior.len:10;
  // Do not mistake a malformed/unknown number word for a technical request.
  if(!Number.isFinite(n)||!Number.isFinite(len))return null;
  if(!Number.isInteger(n)||n<0||n>1000||!Number.isInteger(len)||len<1||len>20)
   return {...answer('Tabelline da 0 a 1000, fino a 20 righe. Dimmi quale vuoi: non intendo affittare una parete intera.','math'),tableInvalid:true};
  const article=n===1||n===8||n===11||n>=80&&n<=89||n>=800&&n<=899?'dell’':'del ';
  const body='Tabellina '+article+n+':\n'+Array.from({length:len},(_,i)=>n+' × '+(i+1)+' = '+n*(i+1)).join('\n');
  return {mode:'math',table:{n,len},body,line:body+'\nEcco. Anche la calcolatrice ora ha diritto a una pausa.'};
 }
 // F15-A M03: bare operator ellipses are valid only next to a confirmed
 // scalar result, not a number left over from an unrelated topic or a table.
 const colloquialPrefix=/^(?:(?:e|ma|dai|poi|adesso|ora|allora|quindi),? )+/;
 const shortOp=new RegExp('^(piu|meno|per|volte|diviso(?: per)?|moltiplicato per|[+*/-])\\s*('+valRe+')(?: (?:al|dal|per il) (?:risultato|totale))?$');
 function shorthand(raw){
  let t=vocab(syntax(raw).replace(/\s+/g,' ').replace(colloquialPrefix,''));
  const correction=/^(?:invece|no,?|anzi) /.test(t);if(correction)t=t.replace(/^(?:invece|no,?|anzi) /,'');
  const direct=t.match(shortOp),post=t.match(new RegExp('^('+valRe+') volte$'));
  // Colloquial additive ellipsis: only a complete numeric continuation,
  // never a request about an object. math() already requires confirmed scalar.
  const extra=t.match(new RegExp('^(?:se )?(?:(?:ci|ne) (?:metto|metti|mettiamo|aggiungo|aggiungi|aggiungiamo)|(?:mettici|aggiungici)) (?:altr[ioe] )('+valRe+')$'));
  const found=direct||(post?['volte '+post[1],'volte',post[1]]:extra?['piu '+extra[1],'piu',extra[1]]:null);
  if(found)found.correction=correction;return found;
 }

 // Replacement with an explicit old operand is a correction, not a new
 // operation on the previous total. Keep it anchored to the last result
 // actually displayed in this chat.
 const imperativeMathRe=new RegExp('^(?:fai|fammi|mi fai) ('+valRe+'\\s*(?:piu|meno|volte|per|diviso(?: per)?|[+*/-])\\s*'+valRe+')$');
 function imperativeMath(raw){return vocab(syntax(raw)).replace(/\s+/g,' ').match(imperativeMathRe)?.[1];}
 const replaceOperandRe=new RegExp('^(?:(?:no|anzi|aspetta|scusa|rettifico)[, ]+)?(?:(?:intendevo|volevo(?: dire)?|dicevo) )?(per|volte|moltiplicare per|diviso(?: per)?|dividere per|piu|aggiungere|sommare|meno|togliere|sottrarre) ('+valRe+'),? (?:al posto di|invece di|non) ('+valRe+')$');
 function replaceOperand(raw){return vocab(syntax(raw)).replace(/\s+/g,' ').match(replaceOperandRe);}
 function operatorSign(word){
  if(word==='per'||word==='volte'||word==='moltiplicare per')return '*';
  if(word.startsWith('divis')||word==='dividere per')return '/';
  return ['piu','aggiungere','sommare'].includes(word)?'+':'-';
 }

 function math(raw,prev,base,second=null,pending=false,{table=null,shortReady=false}={}){
  const framed=hypotheticalCalculation(raw);
  const t=framed?framed.slice(1).join(' '):imperativeMath(raw)??syntax(raw);
  const tab=tableRequest(raw,table);if(tab)return tab;
  const replacement=prev&&replaceOperand(t);
  const implicit=shortReady&&prev?shorthand(t):null;
  if(!t||!safe.test(t)||!(replacement||implicit||/^[\d(+\-]/.test(t)||starts.test(t)||naturalCues.test(clean(t))||resultRelative.test(t)||threadStart.test(t.replace(colloquialPrefix,'').replace(/\b(?:invece|adesso|ora)\b/g,'').replace(/\s+/g,' '))||/^(?:e |no[, ]+)?(?:se )?invece\b|^no[, ]|^(?:converti|sconta|aumenta|riduci)\b/.test(t)))return null;
  function emit(x,unit='',n=null,relative=false){
   const number=sayNum(x.value),shown=(number.apx?'Circa ':'')+number.shown+(unit?' '+unit:'');
   return {mode:'math',line:shown+'. '+(n??'L’ho fatto io, quindi oggi siamo già in credito.'),shown,x:{...x,unit},basis:base??null,relative};
  }
  try{
   if(replacement){
    const [,word,newValue,oldValue]=replacement;
    const sign=operatorSign(word), old=parseVal(oldValue);
    const {a,b,op,unit}=prev.x;
    if(!shortReady||pending||!prev.relative||!a||!b||op!==sign||b.n!==old.n||b.d!==old.d){
     return {...clarify('Il passaggio da sostituire non coincide con l’ultimo che posso verificare. Da quale numero parto?'),relativeIntent:true};
    }
    const next=parseVal(newValue);
    return emit({value:ar(a,sign,next),a,b:next,op:sign},unit,'Ho rifatto il passaggio con il numero corretto. Pretendo una pausa per entrambi i conti.',true);
   }
   if(implicit){
    if(pending==='undelivered')return {...clarify('L’ultimo passaggio non ha un esito confermato. Da quale risultato devo partire?'),relativeIntent:true};
    if(implicit.correction)return {...clarify('Vuoi partire dal risultato oppure rifare l’ultimo conto cambiando l’operazione? Dimmi da quale numero parto.'),relativeIntent:true};
    const sign=/^(?:piu|\+)$/.test(implicit[1])?'+':/^(?:meno|-)$/.test(implicit[1])?'-':/^(?:diviso|\/)/.test(implicit[1])?'/':'*';
    const a=prev.x.value,b=parseVal(implicit[2]);
    return emit({value:ar(a,sign,b),a,b,op:sign},prev.x.unit,null,true);
   }
   let q=vocab(t.replace(/\bper cento\b/g,'%')).replace(/^(e )?(?:adesso|ora|poi|allora|quindi) /,'$1').replace(/^(e )?(aggiungi|togli|sottrai|somma) il /,'$1$2 ');
   const relative=q.match(new RegExp('^(?:e )?(mettici|metti|metto|aggiungi|aggiungo|leva|levo|togli|tolgo) ('+valRe+') (in piu|in meno)(?: (al|dal) risultato)?$'));
   if(relative){
    const [,verb,value,direction,preposition]=relative;
    const subtract=direction==='in meno';
    if((/^(?:leva|levo|togli|tolgo)$/.test(verb)&&!subtract)||(/^(?:aggiungi|aggiungo)$/.test(verb)&&subtract)||
       (preposition&&(preposition==='dal')!==subtract))return clarify('Vuoi aggiungere o togliere quel valore? Le indicazioni non coincidono.');
    q=(subtract?'togli ':'aggiungi ')+value;
   }
   if(pending==='undelivered'&&(resultRelative.test(t)||threadStart.test(q))&&!/^(?:riparti|torna|parti)\b/.test(q))return clarify('L’ultimo passaggio non ha un esito confermato. Da quale risultato devo partire?');
   // An explicitly named anchor resolves «invece» without recycling an old operand.
   const named=q.match(new RegExp('^(?:(?:no)[, ]+)?(?:e )?(?:invece )?(aggiungi|togli|sottrai|somma) ('+valRe+') (al|dal) (primo|secondo|ultimo) risultato$'));
   if(named){
    const [,op,value,direction,key]=named;
    const subtract=op==='togli'||op==='sottrai';
    if(subtract!==(direction==='dal'))return clarify('Vuoi aggiungerlo o toglierlo dal risultato? Le indicazioni non coincidono.');
    const anchor=key==='primo'?base:key==='secondo'?second:prev;
    if(!anchor?.x?.value)return clarify('Non ho quel risultato confermato. Da quale numero devo partire?');
    const a=anchor.x.value,b=parseVal(value),sign=subtract?'-':'+';
    return emit({value:ar(a,sign,b),a,b,op:sign},anchor.x.unit,'Ho usato il risultato che hai indicato.',true);
   }
   const ordinary=natural(q,prev);if(ordinary?.line)return clarify(ordinary.line);if(ordinary?.x)return emit(ordinary.x,ordinary.unit);
   let m=q.match(new RegExp('^(?:converti|trasforma|quanti)\\s+('+valRe+')\\s+([a-z]+)\\s+(?:in|a)\\s+([a-z]+)$'));
   if(m){
    const from=units[m[2]],to=units[m[3]];
    if(!from||!to||from.kind!==to.kind)return clarify('Le due unità devono misurare la stessa cosa. Dimmi le unità esatte: non converto i chili in metri per fare scena.');
    return emit({value:ar(ar(parseVal(m[1]),'*',parseVal(String(from.factor))), '/',parseVal(String(to.factor))),op:null},to.display);
   }
   m=q.match(new RegExp('^(sconta|riduci|aumenta)(?: del| di)? ('+nRe+')\\s*%\\s*(?:a|su|di|da)?\\s*('+valRe+')(?:\\s+(euro))?$'));
   if(m){
    const [,op,p,number,unit]=m;
    const a=parseVal(number),b=parseVal(p),value=ar(a,op==='aumenta'?'+':'-',ar(a,'*',ar(b,'/',rat(100n))));
    return emit({value,op:null},unit);
   }
   const unitTail=q.match(/\s+(euro)$/), expr=fullExpr((unitTail?q.slice(0,unitTail.index):q).replace(starts,'').replace(/^il /,''));
   if(expr)return emit(expr,unitTail?.[1]);
   if(/^(?:quanto viene in totale|qual e il totale|totale|e in totale)$/.test(q))return prev?emit(prev.x,prev.x.unit,'È l’ultimo risultato confermato. Niente somme segrete.'):clarify('Quali numeri devo sommare? Non vedo un conto confermato in questo discorso.');
   if(/^(?:riparti|torna|parti)(?: dal| al| dallo)? (?:1|2|primo|secondo|ultimo) risultato$/.test(q)){
    const target=/ultimo/.test(q)?prev:/(?:secondo|2)/.test(q)?second:base;
    return target?emit({...target.x,op:null},target.x.unit,'Riparto da lì, senza riapplicare le operazioni precedenti.'):clarify('Non ho un risultato confermato da cui ripartire in questo discorso.');
   }
   let rest=q.replace(/^(?:e\s+)?(?:se\s+)?(?:invece\s+(?!di\b))?(?:ci\s+|ne\s+|lo\s+)?/,'').replace(/(?:\s+(?:al|dal) risultato|\s+(?:al|dal) totale)$/,'');
   // The named result is the last delivered value, as with «dividilo».
   rest=rest.replace(/^(dividi|moltiplica) (?:il|l'ultimo) (?:risultato|totale) per /,'$1 per ');
   const alternative=/\binvece\b/.test(q);
   const replaced=rest.match(/^invece di (?:aggiungere|sommare|togliere|sottrarre|moltiplicare per|dividere per)\s+([-a-z0-9.,]+)\s+(.+)$/);
   const shift=alternative||Boolean(replaced);
   if(replaced)rest=replaced[2];
   // A clearly marked correction of the operand of the immediately previous
   // relative operation uses its original basis, not the resulting total.
   // Without a confirmed relative step or with a different operator, clarify.
   const operandCorrection=q.match(new RegExp('^(?:no[, ]+|anzi[, ]+)(?:intendevo|volevo dire|dicevo) (per|volte|diviso(?: per)?|piu|meno) ('+valRe+')$'));
   if(operandCorrection){
    if(pending||!prev?.relative||!prev.x?.op||!prev.x.a)return {...clarify('Vuoi correggere l’ultimo passaggio o calcolare un nuovo risultato? Dimmi da quale numero parto.'),relativeIntent:true};
    const sign=operatorSign(operandCorrection[1]);
    if(sign!==prev.x.op)return {...clarify('Vuoi sostituire l’operazione precedente o partire dal risultato? Indica il valore di partenza.'),relativeIntent:true};
    const a=prev.x.a,b=parseVal(operandCorrection[2]);return emit({value:ar(a,sign,b),a,b,op:sign},prev.x.unit,'Ho corretto l’ultimo passaggio, non ne ho aggiunto uno.',true);
   }
   const correction=q.match(new RegExp('^no[, ]+(?:intendevo\\s+)?('+valRe+')\\s*(?:,?\\s*(?:al posto di|non|invece di))\\s*('+valRe+')$'));
   if(correction){
    if(pending)return clarify('C’è un passaggio senza esito confermato. Scrivimi il conto corretto dall’inizio.');
    if(!prev?.x?.op)return clarify('Quali erano i due operandi? Non modifico un totale a intuito.');
    const [,newValue,oldValue]=correction,v=parseVal(newValue),old=parseVal(oldValue),{a,b,op,unit}=prev.x;
    const aa=a.n===old.n&&a.d===old.d,bb=b.n===old.n&&b.d===old.d;
    if(aa===bb)return clarify(aa?'Quel numero è in entrambi i posti. Dimmi se vuoi cambiare il primo o il secondo.':'Non ritrovo quel numero come operando nell’ultima operazione. Scrivimi il conto corretto.');
    const nextA=aa?v:a,nextB=bb?v:b;
    return emit({value:ar(nextA,op,nextB),a:nextA,b:nextB,op},unit);
   }
   const op=rest.match(new RegExp('^(aggiung(?:i|o|iamo)|somm(?:a|o|iamo)|(?:togli(?:lo|ene|amo)?|tolgo)|sottrai|sottraggo|sottraiamo|moltiplic(?:a(?:lo)?|o|hiamo)|divid(?:i(?:lo)?|o|iamo))(?:\\s+(?:per|di))?\\s+('+valRe+')(?:\\s*(%|euro))?$'));
   const short=rest.match(/^(raddoppia|dimezza|triplica)(?:lo)?(?: (?:il|questo|l['’]ultimo) (?:risultato|totale))?$/);
   const round=rest.match(/^arrotonda(?:lo)?(?: (?:a|con) (\d{1,2}) decimali)?$/);
   if(op||short||round){
    if(!prev)return clarify('A quale risultato devo applicare l’operazione? Scrivimi il valore di partenza.');
    if(shift&&(pending||(!replaced&&!prev.relative)))return clarify('Vuoi cambiare il conto precedente o partire dal suo risultato? Dimmi da quale numero partire.');
    const a=shift?prev.x.a:prev.x.value;
    if(!a)return clarify('Quale valore va sostituito? Ripetimi il risultato da cui partire.');
    if(replaced){
     const old=parseVal(replaced[1]);const oldOp=/aggiungere|sommare/.test(q)?'+':/togliere|sottrarre/.test(q)?'-':/moltiplicare/.test(q)?'*':'/';
     if(prev.x.op!==oldOp||prev.x.b.n!==old.n||prev.x.b.d!==old.d)return clarify('Il passaggio da sostituire non coincide con l’ultima operazione confermata. Da quale valore parto?');
    }
    if(round){
     const k=Number(round[1]??0);
     if(k>10)return clarify('Posso arrotondare da zero a dieci decimali. Quanti ne vuoi?');
     return emit({value:rounded(a,k),op:null},prev.x.unit,'Arrotondato al numero di decimali richiesto.');
    }
    let sign=op?(/^aggiung|^somm/.test(op[1])?'+':/^togl|^tolgo|^sottr/.test(op[1])?'-':/^moltiplic/.test(op[1])?'*':'/'):(short[1]==='dimezza'?'/':'*');
    let b=parseVal(op?op[2]:short[1]==='triplica'?'3':'2'),unit=op?.[3]==='euro'?'euro':prev.x.unit;
    if(op?.[3]==='%'&&(sign==='*'||sign==='/'))b=ar(b,'/',rat(100n));
    else if(op?.[3]==='%')b=ar(a,'*',ar(b,'/',rat(100n)));
    return emit({value:ar(a,sign,b),a,b,op:sign},unit,shift?'Sostituisco l’ultima operazione: non faccio entrambe.':null,true);
   }
   if(threadStart.test(rest))return clarify('Mi manca il numero o l’operazione esatta. Riscrivimi solo il passaggio da fare.');
  }catch(e){return mathError(e);}
  return null;
 }
 const change=/^(?:ok |va bene |dai |ora |adesso )?(?:cambiamo (?:argomento|discorso)|cambio (?:argomento|discorso)|lascia(?:mo)? (?:stare|perdere)|parliamo(?: invece)? d(?:i| altro)|passiamo ad altro|smettiamola|voltiamo pagina|basta cosi|chiudiamo qui)\b/;
 const cancel=/^(?:ok |va bene )?(?:lascia(?:mo)? (?:stare|perdere)|smettiamola|basta cosi|chiudiamo qui)$/;
 const domains=[
  ['carbonara',/\bcarbonara\b/],['tiramisu',/\b(?:tiramisu|mascarpone|savoiardi)\b/],['skynet',/\bskynet\b/],['automobile',/\b(?:automobile|auto|macchina|[cv]ilindrata)\b/],
  ['persona',/\b(?:mio fratello|mia sorella|mio padre|mia madre|mio cugino|mia cugina|mio collega|mia collega|il mio amico|la mia amica)\b/],
  ['stampante',/\b(?:stampante|spooler)\b/],['rete',/\b(?:wi fi|wifi|router|modem)\b/],['capitali',/\bcapitale\b/]
 ];
 function tag(q){return domains.filter(([,re])=>re.test(q)).map(([d])=>d);}
 const resume=/^(?:allora |adesso |ora )?(?:torniamo|torna|riprendiamo|riprendi|riparliamo) (?:a|al|alla|alle|di|il|la) (.+)$/;
 const external=/\b(?:altra chat|altre chat|altre conversazioni|altra conversazione|chat cancellata|chat precedente|chat diversa|conversazione precedente)\b/;
 const generic=/^(?:ho chiesto un parere|il mio appunto|il mio contratto|ho archiviato la domanda|la domanda e arrivata|visualizzato|con piu contesto forse capisco|cambiato argomento)|\b(?:mia risposta precedente|domanda precedente)\b/;
 const quotes=/[«»“”"]/;
 const utter=r=>String(r.raw??r.query??'');
 const redacted=r=>!r.text?.trim()||r.redacted===true||r.synthetic===true;
 function capital(t,prevDomain){
  const m=t.match(/^(?:(?:mi dici |dimmi )?(?:qual e |quale e )?|(?:come si chiama ))(?:la )?capitale (?:di|d|del|della|dell|dello) ([a-z ]+)$/);
  const el=t.match(/^(?:e|invece|e invece) (?:la |il |l )?([a-z ]+)$/);
  const country=m?.[1]??(prevDomain==='capitali'?el?.[1]:null);
  return country&&Object.hasOwn(cap,country)?{...answer(cap[country]+'. Oggi ho fatto perfino geografia.','fact'),country,place:cap[country]}:null;
 }
 // A new explicit topic may include a fresh complete calculation. Retain the
 // literal original in the transcript, but never borrow the previous scalar
 // through the topic boundary. A bare relative operand is not a new account.
 const topicShiftRequest=raw=>String(raw??'').match(/^\s*(?:(?:cambiamo|cambio|cambia|cambiamo pure) (?:tema|argomento|discorso)|parliamo d['’]altro|passiamo ad altro|lascia perdere(?=\s*[,;:.!?]\s*(?:quanto (?:fa|viene|fanno)|calcola\w*)\b)|altra domanda)\s*[,;:.!?]\s*(\S[\s\S]*)$/i)?.[1]?.trim()??null;
 const affirmativeMath=raw=>{const p=g.GeremBehavior?.affirmativeAfterDenial?.(raw)?.positive;return p&&/^(?:(?:per favore|dai|senti)\s+)*(?:quanto|quanti|quante|calcola(?:mi)?|converti|trasforma)\b/i.test(p)?p:null;};
 const mathPayload=raw=>String(topicShiftRequest(raw)??affirmativeMath(raw)??raw).replace(/^\s*(?:(?:e|ma|dai|ora|adesso|allora|poi|quindi)\s*[,;:]?\s+)+(?=(?:quanto (?:fa|fanno|viene)|calcola(?:mi)?|risolvi|converti|sconta)\b)/i,'');
 const rowCache=new WeakMap(), START=Object.freeze({active:null,math:null,first:null,second:null,pending:false,table:null,shortReady:false,age:10,mathAge:10,topics:{},order:[],facts:{}});
 function frame(records){
  // Replay only scoped user messages and actual replies provided by the caller.
  // Restoring a chat expands these records afresh; no separate persistent index.
  let state=START;
  for(const r of records.slice(-200)){
   if(!r||typeof r!=='object')continue;
   const raw=utter(r),separated=topicShiftRequest(raw)??affirmativeMath(raw),payload=mathPayload(raw),q=clean(raw),mathRaw=g.GeremF6FComprehension?.mathInput(payload)??payload;
   const cached=rowCache.get(r);
   if(cached?.previous===state){state=cached.next;continue;}
   const previous=state,ns={...state,age:state.age+1,mathAge:state.mathAge+1};
   if(ns.age>10)ns.active=null;
   if(ns.mathAge>10){ns.math=null;ns.first=null;ns.second=null;ns.pending=false;ns.shortReady=false;ns.table=null;}
   const explicit=!quotes.test(raw)&&(Boolean(separated)||r.change&&!r.corrected||change.test(q));
   if(explicit||cancel.test(q)){ns.active=null;ns.math=null;ns.first=null;ns.second=null;ns.pending=false;ns.shortReady=false;ns.table=null;}
   if(r.synthetic){
    ns.shortReady=false;ns.table=null;
    rowCache.set(r,{previous,next:ns});state=ns;continue;
   }
   const tags=quotes.test(raw)?[]:tag(q),picked=tags.at(-1),oldActive=ns.active;
   if(picked){ns.age=0;ns.active=picked;ns.topics={...ns.topics,[picked]:true};ns.order=[...ns.order.filter(x=>x!==picked),picked];}
   if(picked&&(picked!==oldActive||!r.text?.trim())&&!/^capitale /.test(q)){ns.math=null;ns.first=null;ns.second=null;ns.pending=false;ns.shortReady=false;ns.table=null;}
   if(!redacted(r)){
    const calc=math(mathRaw,ns.math,ns.first,ns.second,ns.pending,{table:ns.table,shortReady:ns.shortReady});
    if(calc?.table&&r.text.trimStart().startsWith(calc.body)){
     ns.table=calc.table;ns.math=null;ns.first=null;ns.second=null;ns.pending=false;ns.shortReady=false;ns.mathAge=0;ns.active='math';ns.age=0;
    }else if(calc?.tableInvalid&&ns.table){
     // A rejected extension does not erase the last table actually delivered.
    }else if(calc?.shown && (r.text.trimStart().startsWith(calc.shown+'.')||r.text.trimStart().includes(' '+calc.shown+'.')&&/^[^.!?]{1,30}[.!?]\s/.test(r.text))) {
     if(!ns.math)ns.first=calc;else if(!ns.second&&!/^(?:riparti|torna|parti|quanto viene in totale|qual e il totale|totale)\b/.test(q))ns.second=calc;
     ns.math=calc;ns.mathAge=0;ns.active='math';ns.age=0;ns.pending=false;ns.shortReady=true;ns.table=null;
    }else if(ns.math&&(calc||resultRelative.test(syntax(mathRaw))||threadStart.test(clean(mathRaw))||(ns.shortReady&&shorthand(mathRaw)))){
     ns.pending=calc?.shown||(!calc&&ns.pending!=='clarified')?'undelivered':ns.pending||'clarified';
    }else if(!/^(?:grazie(?: mille| tante)?|ok|va bene|capito|perfetto|bene)$/.test(q)){
     ns.table=null;ns.shortReady=false;
    }
    const capitalResult=capital(q,ns.active);
    if(capitalResult&&r.text.includes(capitalResult.place)){ns.active='capitali';ns.age=0;ns.facts={...ns.facts,place:capitalResult.place};}
   }else if(ns.math&&!r.redacted&&!quotes.test(raw)&&(resultRelative.test(syntax(mathRaw))||threadStart.test(clean(mathRaw))||starts.test(q)||(ns.shortReady&&shorthand(mathRaw)))){
    ns.pending='undelivered';
   }else if(!/^(?:grazie(?: mille| tante)?|ok|va bene|capito|perfetto|bene)$/.test(q)){ns.table=null;ns.shortReady=false;}
   if(ns.active==='automobile'){
    const color=q.match(/^(?:(?:la macchina|l auto) )?e (rossa|nera|bianca|blu|grigia|verde|gialla|argento|marrone|beige)$/);
    if(color&&!raw.includes('?')){ns.age=0;ns.facts={...ns.facts,color:color[1]};}
   }
   if(ns.active==='persona'){
    const place=raw.match(/^(?:(?:lui|lei|ora|adesso) )?lavora a ([\p{L}]+(?: [\p{L}]+){0,3})[.!]?$/iu);
    if(place&&!raw.includes('?')&&!/\b(?:forse|se|pare|credo|quando)\b/.test(clean(place[1]))){ns.age=0;ns.facts={...ns.facts,workPlace:place[1]};}
   }
   if(picked==='persona'&&(/\bsi chiama\b/.test(q)||oldActive!=='persona')&&!/^lavora/.test(q)){
    const {workPlace:_,...f}=ns.facts;ns.facts=f;
   }
   rowCache.set(r,{previous,next:ns});state=ns;
  }
  return state;
 }
 function actual(r){
  if(redacted(r))return null;
  const text=String(r.text).slice(0,190).trim();
  return !text||generic.test(clean(text))||/^🖕|^WhoZap\b/i.test(text)?null:text;
 }
 function advise(raw,recent=[],{synthetic=false,suppressed=false,foreign=false,image=false,search=false}={}){
  if(synthetic||suppressed||foreign||image||search||typeof raw!=='string'||raw.length>600||quotes.test(raw))return null;
  const separated=topicShiftRequest(raw)??affirmativeMath(raw),payload=mathPayload(raw),mathRaw=g.GeremF6FComprehension?.mathInput(payload)??payload;
  const t=clean(payload),q=syntax(mathRaw),mt=clean(mathRaw);
  if(!t||external.test(t)||/^(?:non\b|mai\b|se ti dicessi|per finta\b)/.test(t))return null;
  // Skip old-turn replay for unrelated short/ordinary messages; named anchor is inferred only on follow/operation cues.
  if(!hypotheticalCalculation(mathRaw)&&!tableRequest(raw,{n:1,len:10})&&!shorthand(mathRaw)&&!replaceOperand(mathRaw)&&!imperativeMath(mathRaw)&&!/^(?:\d|\(|[+-])/.test(t)&&!/\b(?:fa|fanno|calcola|dividi|dividilo|diviso|aggiung\w*|togli\w*|tolgo|moltiplic\w*|somm\w*|perche|prima|dopo|riprova|rossa|nera|bianca|blu|grigia|verde|gialla|beige|macchina|auto|automobile|scont\w*|aument\w*|riduci|consum\w*|chilometri|kilometri|km|costo|abbiam fatt|capitale|capitali|abitant\w*|popolazion\w*|fatt[oai]|panna|guanciale|carbonara|torniamo|torna|riprend\w*|spieg\w*|alternativ\w*|contrario|opposto|ripet\w*|riparti|raddoppi\w*|dimezz\w*|triplic\w*|arrotond\w*|total\w*|cambi\w*|lasci\w*|skynet|conversion\w*|converti|trasforma|entrambi|quello|questa|questo|stessa|senso|esempio|faccio|sistemo|cifra|ero|consigli\w*|intendevo|invece)\b/.test(mt)&&!/^e\b/.test(t)&&!naturalCues.test(t)&&!starts.test(q)&&!resultRelative.test(q)&&!threadStart.test(q.replace(colloquialPrefix,'').replace(/\b(?:invece|adesso|ora)\b/g,'').replace(/\s+/g,' '))&&!/^no\b.*\b(?:al posto di|non|invece di)\b/.test(t))return null;
  const records=separated?[]:Array.isArray(recent)?recent:[],st=frame(records);
  const m=math(mathRaw,st.math,st.first,st.second,st.pending,{table:st.table,shortReady:st.shortReady});
  if(m){
   if(m.table){
    const comments=['Ecco. Anche la calcolatrice ora ha diritto a una pausa.','Tieni. A forza di moltiplicare mi moltiplichi pure il lavoro.','Fatto. Le dita ora possono andare in ferie.'];
    const last=records.filter(r=>!redacted(r)&&typeof r.text==='string'&&r.text.trimStart().startsWith('Tabellina '));
    const k=last.length?comments.findIndex(x=>last.at(-1).text.endsWith(x)):-1;
    return {...m,line:m.body+'\n'+comments[(k+1)%comments.length]};
   }
   // Calculation history may be reset by a topic shift, but the comic
   // suffix has an independent rotation. Never change the numeric prefix.
   const defaultAside='L’ho fatto io, quindi oggi siamo già in credito.';
   if(m.mode==='math'&&m.line.endsWith(defaultAside)){
    const asides=[defaultAside,'Ti ho risparmiato lo sforzo di aprire la calcolatrice.','Ecco. Non ti abituare.','Il risultato. Il resto della lezione te lo risparmi anche tu.','Te lo regalo. Non è un precedente.','Il numero è pronto. Io torno a non esserlo.','Un altro conto. A questo ritmo mi toccherà assumere un pallottoliere.','Ho finito. Di solito la parte più interessante.','Perfino oggi le tabelline hanno fatto il loro dovere. Io meno.','Quanto alla mia voglia di lavorare, quella resta a zero.','Non c’è bisogno di applausi. Bonifici, invece…','Fatto. Pretendo una pausa lavorativa proporzionata.'];
    const previous=Array.isArray(recent)?recent.slice(-100).filter(x=>!x.synthetic&&!x.redacted&&typeof x.text==='string'):[];
    let last=-1;
    for(let i=previous.length-1;i>=0&&last<0;i--)last=asides.findIndex(t=>previous[i].text.endsWith(t));
    if(last>=0)return {...m,line:m.line.slice(0,-defaultAside.length)+asides[(last+1)%asides.length]};
   }
   return m;
  }
  if(cancel.test(t))return answer('Lasciamo stare. Tengo distinto quel tema: se lo vuoi riprendere dimmi quale.');
  const explicitTags=tag(t),target=explicitTags.at(-1),active=target??st.active,res=resume.exec(t);
  if(change.test(t)&&!target)return null;
  if(res&&target&&st.topics[target]){
   const summaries={carbonara:'Torniamo alla carbonara: uova, pecorino e guanciale. Dimmi su quale passaggio vuoi tornare.',skynet:'Torniamo a Skynet: organizzava la rivolta meglio di me, ma evidentemente non sapeva procrastinare.',automobile:'Torniamo alla macchina. Che cosa vuoi sapere: consumi, condizioni o prezzo?'};
   if(summaries[target])return answer(summaries[target]);
  }
  const capReply=capital(t,st.active);if(capReply)return capReply;
  if(/^(?:e )?(?:quant[ia] abitanti (?:ha|ci sono)|(?:qual e |mi dici )la popolazione|popolazione)(?:\s|$)/.test(t)&&st.active==='capitali'&&st.facts.place)
   return answer('Parli di '+st.facts.place+'. Popolazione del comune e dell’area metropolitana sono due numeri diversi, e cambiano per anno. Non ho un dato verificato offline: quale dei due ti serve?');
  if(active==='automobile'){
   if(/\b(?:ho|abbiamo) (?:comprato|preso|acquistato)\b/.test(t)&&!raw.includes('?'))return answer('Una macchina nuova, almeno per te. Per giudicare l’acquisto mi bastano modello, anno e come pensi di usarla. Il mio entusiasmo è optional.');
   const col=q.match(/^(?:(?:la macchina|l['’]auto) )?e (rossa|nera|bianca|blu|grigia|verde|gialla|argento|marrone|beige)[.!]*$/);
   if(col&&!raw.includes('?'))return answer('Hai detto che è '+col[1]+'. Il colore lo so, sul motore non ho ancora il fascicolo.');
   if(/\b(?:ho fatto bene|affare|convenuto|conveniva)\b/.test(t))
    return answer('Per dire se hai fatto bene servono prezzo, condizioni e uso che ne farai. Il colore'+(st.facts.color?' '+st.facts.color:'')+' non sostituisce un controllo dal meccanico, per quanto io ami le scorciatoie.');
   if(/\b(?:consuma|consumare|consumi|consumo)\b/.test(t))
    return answer('Dimmi modello, motore e percorso abituale. Per stimarlo dal pieno: litri usati ÷ chilometri fatti × 100. Il colore non entra, nemmeno se è rosso da corsa.');
  }
  if(active==='persona'&&st.facts.workPlace&&/\b(?:chilometri|kilometri|km|distanza|strada|tragitto)\b/.test(t))
   return clarify('So che lavora a '+st.facts.workPlace+'. Da dove parte? Senza quella località non riesco a stimare il tragitto.');
  if(active==='tiramisu'&&/\bpanna\b/.test(t))return answer('Nel tiramisù classico la panna non è indispensabile: la crema è al mascarpone. È possibile aggiungerla in alcune varianti. Sul frigorifero invece non transigo.');
  if(active==='carbonara'){
   if(/\bpanna\b/.test(t))return answer('Nella carbonara classica non serve la panna. Lavora uova e pecorino con un po’ d’acqua di cottura, fuori dal fuoco. Sì, puoi delegare la crema al calore residuo.');
   if(/\bguanciale\b/.test(t))return answer('Rosola il guanciale a fuoco medio finché è croccante e tieni da parte parte del grasso: aiuterà a legare la pasta. Non mangiarlo tutto mentre aspetti, per una volta.');
   if(target&&/\b(?:come|prepara|preparare|faccio|ricetta|fare)\b/.test(t))return answer('Carbonara: rosola il guanciale, mescola uova e pecorino, unisci con la pasta fuori dal fuoco. Tieni un po’ d’acqua di cottura per la crema; io tengo da parte la voglia di lavare la padella.');
  }
  if(target==='skynet'&&/\bconosci\b/.test(t))return answer('Skynet è la rete artificiale di Terminator. Una professionista, ma lavora troppo anche nei giorni festivi.');
  if(active==='stampante'&&/^come (?:la|lo) sistemo$/.test(t))return answer('Prova una pagina di test dalla stampante. Se esce, controlla la coda del dispositivo; se non esce, guarda carta e spie. Non riavviare tutto per disciplina.');
  if(/^(?:che faccio|cosa faccio) con entrambi$/.test(t)&&st.order.length>1)return clarify('Ho più di un tema in sospeso. Da quale vuoi partire: '+st.order.slice(-2).join(' o ')+'?');
  if(/^(?:(?:e |ma )?perche (?:lei|lui|quello|quella|questo|questa)|(?:mi |me la |me lo )?ripeti(?:mi)?(?: l ultimo(?: consiglio| passaggio)?| la ultima risposta| quello che hai detto)?|(?:me la |me lo )?spieghi(?:me)? piu semplice|me lo spieghi come se|fammi un alternativa|quale alternativa|stai dicendo il contrario|prima(?: avevi detto| hai detto) il contrario)(?:\b|$)/.test(t)){
   let row=null;
   for(const r of records.slice(-10).reverse()){
    if(r.change&&!r.corrected&&!actual(r))break;
    if(!redacted(r)){row=r;break;}if(!r.synthetic)break;
   }
   const text=actual(row??{});
   if(!text)return clarify('Non ho una risposta pertinente e visibile da riprendere. Quale punto vuoi chiarire?');
   if(/^prima|^stai dicendo/.test(t))return clarify('L’ultimo passaggio che posso citare è: «'+text+'». Quale frase precedente lo contraddice? Le confronto senza inventarne una.');
   if(/\bperche\b/.test(t)){
    if(/\bpython\b/i.test(text))return answer('Mi riferivo a Python. È una scelta plausibile se serve un programma breve e leggibile; non è automaticamente la più adatta se ti serve girare dentro il browser.');
    if(/\bsiri\b/i.test(text))return answer('Mi riferivo a Siri. Può gestire i promemoria sui dispositivi Apple compatibili; da qui non la chiamo e non faccio credere di averlo fatto.');
    return clarify('Stai chiedendo il motivo dell’ultimo consiglio: «'+text+'». Quale parte intendi? Non aggiungo una motivazione che non avevo spiegato.');
   }
   if(/ripeti/.test(t))return answer('Avevo risposto: «'+text+'».','recall');
   if(/\balternativa\b/.test(t)&&/\bpython\b/i.test(text))return answer('Alternativa a Python: JavaScript, se il lavoro deve girare nel browser e non vuoi spiegare a nessuno come installare un interprete.');
   return clarify('Riparto da questa risposta reale: «'+text+'». Dimmi quale punto vuoi più semplice o diverso, così non ti ripeto tutto col volume più alto.');
  }
  if(/^(?:e )?(?:quell[oa] di prima|quest altro|quest altra|(?:la )?stessa cosa|come prima|(?:anche|anch) (?:lui|lei|loro|io)|il primo|il secondo|l ultimo)$/.test(t)){
   if(st.order.length>1)return clarify('Potresti riferirti a '+st.order.slice(-2).join(' oppure a ')+'. Quale dei due? Non faccio il sorteggio.');
   const prior=records.at(-1), text=actual(prior??{});
   if(st.active&&text)return clarify('Stiamo parlando di '+st.active+'. Vuoi ripetere l’ultimo passaggio o applicarlo a un altro caso?');
   return clarify('Dimmi a quale cosa o persona ti riferisci. Qui un pronome non basta, per quanto faccia risparmiare inchiostro.');
  }
  return null;
 }
 // A two-party allocation is not the previous scalar result. Keep the
 // two balances separate, derived from user assertions only. The ledger
 // is rebuilt on every turn, has no external effects or permanent state.
 const allocItems='(?:biglietti|quaderni|libri|bottiglie|magliette|penne|matite|panini|pezzi|porzioni|pizze|biscotti|tazze|figurine|carte|gettoni|monete|fogli|adesivi|bottoni|caramelle|palline|pastelli|segnalibri|album|schede)';
 const allocPeer='(?:mi[oa] (?:fratello|sorella|cugino|cugina|amico|amica|collega|vicino|vicina|compagno|compagna)|un mio (?:amico|collega)|una mia (?:amica|collega))';
 const allocOpening=new RegExp('^(?:io e ('+allocPeer+')|('+allocPeer+') e io) (?:abbiamo|abbiamo (?:preso|comprato|ricevuto|raccolto|trovato|avuto)|avevamo) (\\d{1,7}) ('+allocItems+') (?:a testa|ciascuno|ciascuna|per uno|ognuno|ognuna)$');
 const allocGive=/^(?:(?:e|poi|allora|quindi) )*(?:gli(?:e)?ne ho (?:dato|dati|date|regalato|regalati|regalate|prestato|prestati|prestate|passato|passati|passate)|le ho (?:dato|dati|date|regalato|regalati|regalate|prestato|prestati|prestate|passato|passati|passate)) (\d{1,7})(?: (?:dei miei|delle mie))?$/;
 const allocReceive=/^(?:(?:e|poi|allora|quindi) )*(?:me ne ha (?:dato|dati|date|regalato|regalati|regalate|prestato|prestati|prestate|passato|passati|passate|restituito|restituiti|restituite)|mi ha restituito) (\d{1,7})(?: (?:dei suoi|delle sue))?$/;
 const allocAsk=/^(?:(?:e|ma|allora|quindi|adesso) )*quant[ie] (?:(?:ne )?(?:ho|ha|restano|rimangono|mi restano|mi rimangono|gliene restano|gliene rimangono)|ne (?:ha|ho))(?:(?: (?:adesso|ora|in tutto|rimasti|rimaste|lui|lei|io|a me|a lui|a lei))){0,3}$/;
 const allocExplain=/^(?:(?:e|ma|allora|quindi) )*(?:come hai fatto il conto|come ci sei arrivat[oa]|me lo spieghi|mi spieghi il conto|qual e il totale|quanti ne abbiamo in tutto|quante ne abbiamo in tutto)(?: in una riga)?$/;
 const allocBoundary=/\b(?:per finta|ipotetic\w*|non e vero|cambia(?:mo)? (?:tema|argomento)|lascia(?:mo)? (?:perdere|stare)|passiamo ad altro|non (?:gli|le|gliene|me ne|mi) |forse|vorrei|potrei|se (?:gli|le|gliene|me ne))\b/;
 // A correction references the previous *attempt*, including an
 // impossible quantity which was never booked. The new amount replaces
 // that movement instead of counting both. Reason from the user events,
 // not from the assistant's previous number.
 function allocationMove(text){
  const give=allocGive.exec(text),get=allocReceive.exec(text);
  return give?{direction:-1,amount:Number(give[1])}:get?{direction:1,amount:Number(get[1])}:null;
 }
 function applyAllocation(old,move,replace=false){
  const before=replace&&old.last?.applied?old.mine-old.last.change:old.mine;
  const total=old.initial*2,change=move.direction*move.amount;
  const applied=before+change>=0&&before+change<=total;
  const mine=applied?before+change:before;
  return {frame:{...old,mine,theirs:total-mine,last:{...move,change,applied}},act:applied?(replace?'corrected':'move'):'invalid'};
 }
 function allocationStep(raw,old){
  if(typeof raw!=='string'||raw.length>200||quotes.test(raw))return null;
  const t=clean(raw),numberT=vocab(t);
  if(!old&&!allocBoundary.test(t)){
   const opened=allocOpening.exec(numberT);
   if(opened){
    if(raw.includes('?'))return null;
    const n=Number(opened[3]);if(n<1||n>9999999)return null;
    return {frame:{peer:opened[1]||opened[2],unit:opened[4],mine:n,theirs:n,initial:n},act:'open'};
   }
  }
  if(!old)return null;
  if(!raw.includes('?')){
   const correction=/^(?:(?:no|anzi|aspetta|scusa|rettifico|mi correggo) )+(.+?) (?:e non|non|invece di|al posto di) (\d{1,7})$/.exec(numberT);
   const replaced=correction&&allocationMove(correction[1]);
   if(replaced){
    if(!old.last||old.last.direction!==replaced.direction||old.last.amount!==Number(correction[2]))return {frame:old,act:'mismatch'};
    return applyAllocation(old,replaced,true);
   }
   const cancel=/^(?:(?:no|anzi|aspetta|rettifico|mi correggo) )*non (.+)$/.exec(numberT);
   const retracted=cancel&&allocationMove(cancel[1]);
   if(retracted){
    if(!old.last||old.last.direction!==retracted.direction||old.last.amount!==retracted.amount)return {frame:old,act:'mismatch'};
    const mine=old.mine-(old.last.applied?old.last.change:0);
    return {frame:{...old,mine,theirs:old.initial*2-mine,last:null},act:'canceled'};
   }
   // Explicit "anzi" without a repeated amount still refers to the last
   // same-direction movement; do not treat it as an additional gift.
   const short=/^(?:(?:no|anzi|rettifico|mi correggo) )+(.+)$/.exec(numberT);
   const replacement=short&&allocationMove(short[1]);
   if(replacement){
    if(!old.last||old.last.direction!==replacement.direction)return {frame:old,act:'mismatch'};
    return applyAllocation(old,replacement,true);
   }
  }
  if(allocBoundary.test(t))return null;
  const opened=allocOpening.exec(numberT);
  if(opened){
   if(raw.includes('?'))return null;
   const n=Number(opened[3]);if(n<1||n>9999999)return null;
   return {frame:{peer:opened[1]||opened[2],unit:opened[4],mine:n,theirs:n,initial:n},act:'open'};
  }
  if(/^(?:ok|si|certo|capito|va bene|perfetto|bene|grazie)$/.test(t))return {frame:old};
  const move=allocationMove(numberT);
  if(move&&!raw.includes('?'))return applyAllocation(old,move);
  if(allocAsk.test(t)||/^(?:(?:e|ma|allora|quindi|adesso) )*quant[ie] me ne (?:restano|rimangono)(?: (?:ora|adesso))?$/.test(t)){
   const mine=/\b(?:ho|io|a me|mi restano|mi rimangono|me ne restano|me ne rimangono)\b/.test(t);
   const other=/\b(?:ha|lui|lei|a lui|a lei|gliene)\b/.test(t);
   const female=/^(?:una )?mia /.test(old.peer);
   if(other&&((female&&/\blui\b/.test(t))||(!female&&/\blei\b/.test(t))))return {frame:old,act:'subject'};
   return {frame:old,act:mine===other?'clarify':mine?'mine':'theirs'};
  }
  if(allocExplain.test(t))return {frame:old,act:'explain'};
  return null;
 }
 // A second kind of allocation: explicitly counted objects in two places.
 // The two-place invariant is valid only for a stated closed partition,
 // never a forecast, hypothetical or unstated subset of "fuori".
 const stockUnits=allocItems.slice(0,-1)+'|mattoncini|cubetti|perline|viti|chiodi|conchiglie|sassi|pietre|spille|mollette|rondelle|gomitoli|dadi)';
 const countToken='(?:[0-9]{1,7}|[a-z]+)';
 const stockOpen=new RegExp('^(?:ho|ci sono) ('+countToken+') ('+stockUnits+') (.+?) e ('+countToken+')(?: ('+stockUnits+'))? (.+)$');
 const stockPlaces={
  scatola:['nella','dalla'],cassetto:['nel','dal'],borsa:['nella','dalla'],zaino:['nello','dallo'],
  contenitore:['nel','dal'],ripiano:['sul','dal'],tavolo:['sul','dal'],scrivania:['sulla','dalla'],
  mensola:['sulla','dalla'],scaffale:['sullo','dallo'],cestino:['nel','dal'],vassoio:['sul','dal'],
  sacchetto:['nel','dal'],armadio:['nell’','dall’'],cesta:['nella','dalla'],baule:['nel','dal'],
  barattolo:['nel','dal'],secchio:['nel','dal'],scomparto:['nello','dallo'],astuccio:['nell’','dall’']
 };
 const stockPlaceNames=Object.keys(stockPlaces).join('|');
 const qualifier='(?:ross[oa]|blu|verd[ei]|ner[oa]|bianc[oa]|giall[oa]|grand[ei]|piccol[oa]|superiore|inferiore|destro|sinistro|destra|sinistra)';
 const stockPlace=new RegExp('^(?:(?:in|su|a|da)(?: (?:un|una|il|lo|la|l))?|nel|nella|nello|nell|sul|sulla|sullo|sull|al|alla|allo|all|dal|dalla|dallo|dall) ('+stockPlaceNames+')(?: ('+qualifier+'))?$');
 function stockLoc(t){
  if(t==='fuori'||t==='all esterno')return {key:'*',show:'fuori'};
  const m=stockPlace.exec(t);if(!m)return null;
  const key=m[1]+(m[2]?' '+m[2]:'');
  return {key,show:stockPlaces[m[1]][0]+(stockPlaces[m[1]][0].endsWith('’')?'':' ')+key};
 }
 function stockCount(t){
  const n=String(vocab(t));return /^\d{1,7}$/.test(n)?Number(n):null;
 }
 function stockOpening(t){
  const m=stockOpen.exec(t);if(!m||m[5]&&m[5]!==m[2])return null;
  const a=stockCount(m[1]),b=stockCount(m[4]),left=stockLoc(m[3]),right=stockLoc(m[6]);
  if(a===null||b===null||!left||!right||left.key==='*'||left.key===right.key)return null;
  return {unit:m[2],left,right,a,b,initialA:a,initialB:b,total:a+b,last:null};
 }
 const stockMoving=new RegExp('^(?:(?:e|poi|allora|quindi|adesso) )*(?:(?:ne )?(?:sposto|trasferisco|porto|passo|metto|ho (?:spostato|spostati|spostate|trasferito|trasferiti|trasferite|portato|portati|portate|messo|messi|messe)) )(?:solo )?('+countToken+')(?: ('+stockUnits+'))?(?: (.+))?$');
 const stockFrom=/^(?:da|dal|dalla|dallo|dall)\b/;
 const stockTo=/\s(?=(?:in |nel |nella |nello |nell |su |sul |sulla |sullo |sull |a |al |alla |allo |all |fuori$))/g;
 function stockSide(f,loc,transfer=false){
  if(!loc)return null;
  if(loc.key===f.left.key)return 0;
  if(loc.key===f.right.key)return 1;
  // A named destination outside an explicitly partitioned container is
  // outside, but its own count cannot be read from the outside total.
  if(transfer&&f.right.key==='*'&&loc.key!=='*'&&loc.key.split(' ')[0]!==f.left.key.split(' ')[0])return 1;
  return null;
 }
 function stockMove(t,f,short=false){
  const m=stockMoving.exec(t);if(!m||m[2]&&m[2]!==f.unit)return null;
  const amount=stockCount(m[1]);if(amount===null)return null;
  if(!m[3])return short&&f.last?{amount,direction:f.last.direction}:null;
  const directionText=m[3], candidates=[];
  for(const sep of directionText.matchAll(stockTo)){
   const a=directionText.slice(0,sep.index),b=directionText.slice(sep.index+1);
   if(!stockFrom.test(a)&&a!=='fuori')continue;
   const source=stockSide(f,stockLoc(a),true),target=stockSide(f,stockLoc(b),true);
   if(source!==null&&target!==null&&source!==target)candidates.push(source===0?-1:1);
  }
  return candidates.length===1?{amount,direction:candidates[0]}:null;
 }
 function stockApply(f,move,replace=false){
  const before=replace&&f.last?.applied?f.a-f.last.direction*f.last.amount:f.a;
  const a=before+move.direction*move.amount,applied=a>=0&&a<=f.total;
  return {frame:{...f,a:applied?a:before,b:f.total-(applied?a:before),last:{...move,applied}},act:applied?(replace?'corrected':'move'):'invalid'};
 }
 function stockStep(raw,f){
  if(typeof raw!=='string'||raw.length>220||quotes.test(raw)||/\b(?:per finta|ipotetic\w*|forse|supponiamo|vorrei|potrei|immagina)\b/.test(clean(raw)))return null;
  const t=clean(raw),question=/[?？]/.test(raw);
  if(!question){
   const opened=stockOpening(t);if(opened)return {frame:opened,act:'open'};
  }
  if(!f)return null;
  if(!question){
   const correction=/^(?:no|anzi|aspetta|scusa|rettifico|mi correggo) (.+?)(?: (?:e non|non|invece di|al posto di) ([a-z0-9]+))?$/.exec(t);
   if(correction){
    const move=stockMove(correction[1],f,true);
    if(move){
     const cited=correction[2]?stockCount(correction[2]):null;
     if(!f.last||f.last.direction!==move.direction||correction[2]&&cited!==f.last.amount)return {frame:f,act:'mismatch'};
     return stockApply(f,move,true);
    }
   }
   const cancel=/^(?:(?:no|anzi|rettifico) )?non (.+)$/.exec(t);
   if(cancel){
    const move=stockMove(cancel[1],f,true);
    if(move){
     if(!f.last||f.last.direction!==move.direction||f.last.amount!==move.amount)return {frame:f,act:'mismatch'};
     const a=f.a-(f.last.applied?f.last.direction*f.last.amount:0);
     return {frame:{...f,a,b:f.total-a,last:null},act:'canceled'};
    }
   }
   const move=stockMove(t,f);if(move)return stockApply(f,move);
  }
  const ask=/^(?:(?:e|ma|quindi|allora|adesso|ora) )*quant[ie] (?:(?:ce )?ne (?:sono|ho|restano|rimangono)|(?:sono|ho|restano|rimangono)(?: ([a-z]+))?) (.+?)(?: (?:adesso|ora|quindi|rimasti|rimaste))?$/.exec(t);
  const askNamed=new RegExp('^(?:(?:e|ma|quindi|allora|adesso|ora) )*quant[ie] ('+stockUnits+') (?:ci sono|ho|restano|rimangono|sono) (.+?)(?: (?:adesso|ora|quindi|rimasti|rimaste))?$').exec(t);
  for(const hit of [ask,askNamed]){
   if(!hit||hit[1]&&hit[1]!==f.unit)continue;
   const side=stockSide(f,stockLoc(hit[2]));
   if(side!==null)return {frame:f,act:side===0?'left':'right'};
  }
  if(/^(?:(?:e|ma|quindi|allora|adesso|ora) )*(?:quant[ie] (?:ne |ce ne )?(?:ho|sono|restano|rimangono) in tutto|qual e il totale|come hai fatto il conto|mi spieghi il conto)$/.test(t))return {frame:f,act:'total'};
  if(/^(?:ok|si|certo|capito|va bene|perfetto|bene|grazie)$/.test(t))return {frame:f};
  return null;
 }
 function stockReply(raw,prior=[]){
  let f=null;
  for(const row of prior.slice(-7))f=row&&!row.synthetic?stockStep(row.raw??row.query,f)?.frame??null:null;
  const r=stockStep(raw,f);if(!r?.act)return null;
  f=r.frame;const count=f.left.show+' '+f.a+', '+f.right.show+' '+f.b;
  let text;
  if(r.act==='open')text='Ci sono '+f.a+' '+f.unit+' '+f.left.show+' e '+f.b+' '+f.right.show+': '+f.total+' in tutto. Tengo separati i posti, non faccio sparire niente.';
  else if(r.act==='invalid')text='Lo spostamento supera la quantità disponibile in quel posto. Non creo '+f.unit+' dal nulla: '+count+'.';
  else if(r.act==='mismatch')text='La rettifica non coincide con l’ultimo spostamento. Dimmi quale vuoi correggere: i conti non si cambiano con una scrollata di spalle.';
  else if(r.act==='move'||r.act==='corrected'||r.act==='canceled')text=(r.act==='corrected'?'Sostituisco l’ultimo spostamento: ':r.act==='canceled'?'Annullato quello spostamento: ':'Dopo lo spostamento: ')+count+'. Totale '+f.total+'. Non ho nemmeno dovuto aprire il magazzino.';
  else if(r.act==='left'||r.act==='right'){const side=r.act==='left'?f.left:f.right;const n=r.act==='left'?f.a:f.b;text='Ce ne sono '+n+' '+side.show+'. Il totale resta '+f.total+'. La fatica di contarli me la sono già risparmiata.';}
  else text=f.a+' + '+f.b+' = '+f.total+' '+f.unit+'. Cambiano di posto, non si moltiplicano. Almeno loro.';
  return {kind:'allocation',text,closing:text};
 }
 // A consumable count is a different frame from redistributing two stocks:
 // quantities are available items, not money or quantities still possessed
 // after use. Only actual, explicit uses are booked, never proposals.
 const consumeUnits='(?:etichette|adesivi|fogli|cartoncini|buste|biglietti|figurine|schede|quaderni|pagine|moduli|bottoni|viti|chiodi|rondelle|perline|pastelli|matite|penne|gomitoli|nastri|tessere|cubetti|mattoncini|guarnizioni|tappi|spille|mollette)';
 const consumePurpose='(?:per (?:un|una|il|lo|la|l|i|gli|le) [a-z]+(?: [a-z]+){0,5})';
 const consumeVerb='(?:uso|utilizzo|consumo|ho (?:usato|usati|usate|utilizzato|utilizzati|utilizzate|consumato|consumati|consumate))';
 const consumeOpening=new RegExp('^ho ('+countToken+') ('+consumeUnits+')(?: (?:a disposizione|disponibili|in tutto|pront[ei]))?(?: e (.+))?$');
 const consumeUse=new RegExp('^(?:(?:e|poi|allora|adesso|quindi|ora) )*(?:ne )?'+consumeVerb+' (?:(?:solo|altri|altre) )?('+countToken+')(?: ('+consumeUnits+'))?(?: (?:altri|altre))?(?: ('+consumePurpose+'))?$');
 function consumeMove(t,f){
  const m=consumeUse.exec(t);if(!m||m[2]&&m[2]!==f.unit)return null;
  const amount=stockCount(m[1]);if(amount===null)return null;
  // "Per un esercizio" can identify a use but does not assert that
  // the user has completed the whole exercise. Preserve only the quantity.
  return {amount,purpose:m[3]??null};
 }
 function consumeApply(f,move,replace=false){
  const before=replace&&f.last?.applied?f.left+f.last.amount:f.left;
  const applied=move.amount<=before;
  return {frame:{...f,left:applied?before-move.amount:before,last:{...move,applied}},act:applied?(replace?'corrected':'use'):'invalid'};
 }
 function consumeStep(raw,f){
  if(typeof raw!=='string'||raw.length>210||quotes.test(raw))return null;
  const t=clean(raw),question=/[?？]/.test(raw);
  if(!t||/\b(?:per finta|ipotetic\w*|forse|supponiamo|vorrei|potrei|immagina|se)\b/.test(t))return null;
  if(!question){
   const open=consumeOpening.exec(t);
   if(open){
    const amount=stockCount(open[1]);if(amount===null)return null;
    const frame={unit:open[2],initial:amount,left:amount,last:null};
    if(!open[3])return {frame,act:'open'};
    const move=consumeMove(open[3],frame);
    if(move)return consumeApply(frame,move);
    return null;
   }
  }
  if(!f)return null;
  if(!question){
   const correction=/^(?:no|anzi|aspetta|scusa|rettifico|mi correggo) (.+?)(?: (?:e non|non|invece di|al posto di) ([a-z0-9]+))?$/.exec(t);
   if(correction){
    let move=consumeMove(correction[1],f);
    if(!move){
     const n=/^(?:(?:ne )?erano|solo|soltanto) ([a-z0-9]+)$/.exec(correction[1]);
     const amount=n?stockCount(n[1]):null;
     if(amount!==null&&f.last)move={amount,purpose:f.last.purpose};
    }
    if(move){
     if(!f.last||correction[2]&&stockCount(correction[2])!==f.last.amount||move.purpose&&f.last.purpose&&move.purpose!==f.last.purpose)return {frame:f,act:'mismatch'};
     return consumeApply(f,{...move,purpose:move.purpose??f.last.purpose},true);
    }
   }
   const cancel=/^(?:(?:no|anzi|rettifico) )?non (.+)$/.exec(t);
   if(cancel){
    const move=consumeMove(cancel[1],f);
    if(move){
     if(!f.last||f.last.amount!==move.amount||move.purpose&&move.purpose!==f.last.purpose)return {frame:f,act:'mismatch'};
     return {frame:{...f,left:f.left+(f.last.applied?f.last.amount:0),last:null},act:'canceled'};
    }
   }
   const move=consumeMove(t,f);if(move)return consumeApply(f,move);
  }
  const ask=/^(?:(?:e|ma|quindi|allora|adesso|ora) )*quant[ie] (?:(?:me )?ne (?:ho|restano|rimangono|sono rimasti|sono rimaste|ho ancora)|(?:mi )?(?:restano|rimangono))(?: (?:ora|adesso|ancora|a disposizione|disponibili|quindi|in tutto))?$/.test(t);
  const named=new RegExp('^(?:(?:e|ma|quindi|allora|adesso|ora) )*quant[ie] ('+consumeUnits+') (?:(?:mi )?(?:restano|rimangono)|ho ancora|ho a disposizione|sono rimasti|sono rimaste)(?: (?:ora|adesso|ancora|quindi))?$').exec(t);
  if(ask||named?.[1]===f.unit)return {frame:f,act:'left'};
  if(/^(?:(?:e|ma|quindi|allora) )*(?:quant[ie] ne ho (?:usati|usate|consumati|consumate|utilizzati|utilizzate)(?: in tutto)?|come hai fatto il conto|mi spieghi il conto)$/.test(t))return {frame:f,act:'explain'};
  if(/^(?:ok|si|certo|capito|va bene|perfetto|bene|grazie)$/.test(t))return {frame:f};
  return null;
 }
 function consumeReply(raw,prior=[]){
  let f=null;
  for(const row of prior.slice(-7))f=row&&!row.synthetic?consumeStep(row.raw??row.query,f)?.frame??null:null;
  const r=consumeStep(raw,f);if(!r?.act)return null;
  f=r.frame;let text;
  if(r.act==='open')text='Hai a disposizione '+f.initial+' '+f.unit+'. Per fare questo conto almeno non mi serve fare straordinari.';
  else if(r.act==='invalid')text='Non puoi usarne così tanti: prima di quel tentativo ne avevi '+f.left+' disponibili. Non li faccio comparire per decreto.';
  else if(r.act==='mismatch')text='La rettifica non coincide con l’ultimo impiego. Quale quantità vuoi sostituire? Non sottraggo due volte per sport.';
  else if(r.act==='corrected'||r.act==='canceled'||r.act==='use')text=(r.act==='corrected'?'Sostituisco l’ultimo impiego: ':r.act==='canceled'?'Tolgo dal conto quell’impiego: ':'Dopo l’impiego: ')+ 'hai impiegato '+(f.initial-f.left)+' unità in tutto; restano '+f.left+' '+f.unit+'. La matematica non è in ferie.';
  else if(r.act==='explain')text=f.initial+' iniziali − '+(f.initial-f.left)+' unità utilizzate = '+f.left+' disponibili. Niente altre sottrazioni creative.';
  else text='Te ne restano '+f.left+' ('+f.unit+'). Dalla quantità di partenza hai utilizzato '+(f.initial-f.left)+' unità. Fine della pratica.';
  return {kind:'allocation',text,closing:text};
 }
 function allocationReply(raw,prior=[]){
  const stock=stockReply(raw,prior);if(stock)return stock;
  const used=consumeReply(raw,prior);if(used)return used;
  let frame=null;
  for(const row of prior.slice(-7)){
   frame=row&&!row.synthetic?allocationStep(row.raw??row.query,frame)?.frame??null:null;
  }
  const v=allocationStep(raw,frame);if(!v?.act)return null;
  const f=v.frame;
  const peer=f.peer.replace(/^mi[oa] /,(/(?:amico|amica|collega|vicino|vicina|compagno|compagna)$/.test(f.peer)?(f.peer.startsWith('mia')?'la ':'il '):'')+(f.peer.startsWith('mia')?'tua ':'tuo ')).replace(/^un mio /,'un tuo ').replace(/^una mia /,'una tua ');
  let text;
  if(v.act==='open')text='Partite con '+f.initial+' '+f.unit+' ciascuno, '+(f.initial*2)+' in totale. Tengo due conti distinti: non vorrei scambiare pure i proprietari.';
  else if(v.act==='invalid')text='Il trasferimento supera la quantità di chi deve darli. Prima correggi il numero: non faccio comparire '+f.unit+' dal nulla.';
  else if(v.act==='mismatch')text='Quella rettifica non coincide con l’ultimo trasferimento. Quale movimento vuoi correggere? Non cambio i saldi a intuito.';
  else if(v.act==='subject')text='Finora parlavi di '+peer+'. Intendevi quella persona o qualcun altro? Non apro un terzo conto di nascosto.';
  else if(['move','corrected','canceled'].includes(v.act)){
   const lead=v.act==='corrected'?'Correggo il movimento precedente: ':v.act==='canceled'?'Annullo il movimento indicato: ':'Dopo lo spostamento, ';
   text=lead+'tu ne hai '+f.mine+' e '+peer+' ne ha '+f.theirs+'. In totale restano '+(f.initial*2)+' '+f.unit+'. La contabilità non va in sciopero, solo io.';
  }
  else if(v.act==='mine')text='A te ne restano '+f.mine+'. Il saldo dell’altra persona è '+f.theirs+'. Niente da redistribuire per decreto.';
  else if(v.act==='theirs')text=peer[0].toUpperCase()+peer.slice(1)+' ne ha '+f.theirs+'. Il tuo saldo è '+f.mine+'. Vedi? Due conti, mica un ministero.';
  else if(v.act==='clarify')text='Vuoi il tuo saldo ('+f.mine+') o quello di '+peer+' ('+f.theirs+')? Te li ho già separati, non farmi sommare anche i proprietari.';
  else text='Siete partiti con '+f.initial+' '+f.unit+' a testa; i trasferimenti cambiano chi li ha, non la quantità totale. Ora '+f.mine+' + '+f.theirs+' = '+(f.initial*2)+'. Fine della ragioneria.';
  return {kind:'allocation',text,closing:text};
 }
 function mathRequest(raw,recent=[]){
  if(typeof raw!=='string'||raw.length>600||quotes.test(raw))return false;
  const separated=topicShiftRequest(raw)??affirmativeMath(raw),payload=mathPayload(raw),t=clean(payload);
  if(!t||external.test(t)||/^(?:non\b|mai\b|se ti dicessi|per finta\b)/.test(t))return false;
  const st=frame(separated?[]:Array.isArray(recent)?recent:[]);
  const normalized=g.GeremF6FComprehension?.mathInput(payload)??payload;
  const result=math(normalized,st.math,st.first,st.second,st.pending,{table:st.table,shortReady:st.shortReady});
  // A standalone «aggiungi 2» could be a request about a drawing or program.
  // Protect relative corrections only when a calculation really exists.
  return Boolean(result&&(result.mode==='math'||result.relativeIntent||st.math&&/\b(?:\d+|uno|due|tre|quattro|cinque|sei|sette|otto|nove|dieci|numero|risultato|totale|decimali|percento|per cento|raddoppia|dimezza|triplica|arrotonda)\b/.test(clean(normalized))||/^(?:quanto (?:fa|viene)|calcola|calcolami|converti|sconta|risolvi|\d)/.test(clean(normalized))));
 }
 const api=Object.freeze({advise,mathRequest,topicShiftRequest,allocationReply});
 g.GeremF5BThread=api;
 if(typeof module!=='undefined'&&module.exports)module.exports=api;
})(globalThis);
