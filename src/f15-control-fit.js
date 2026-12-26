/* A small compositional frame for physical fit and reversible changes:
   object, dimension, observed obstruction, proposed operation, constraints.
   No device control, irreversible intervention or fabricated measurement. */
(function(g){
 'use strict';
 const norm=s=>String(s??'').normalize('NFD').replace(/\p{M}/gu,'').toLowerCase().replace(/[^a-z0-9]+/g,' ').trim();
 const safe=s=>typeof s==='string'&&s.length<=240&&!/[«»“”"\p{C}]/u.test(s)&&!/\b(?:persona|persone|bambin\w*|neonat\w*|animal\w*|farmac\w*|medic\w*|cibo|dieta|dimagr\w*|ferit\w*|tagliarmi|tagliarsi|suicid\w*|arm[ai]|pistol\w*|fucil\w*|esplosiv\w*|elettric\w*|gas|muro portante|carico sospeso|soffitto|incollare (?:la )?pelle|disegn\w*|immagin\w*|programm\w*|memorizz\w*|ricordati|diario segreto|allegat\w*|password|traduci\w*|nel film|nel romanzo|per finta)\b/.test(norm(s));
 const boundary=/^(?:(?:allora|e|ma|adesso) )*(?:lascia(?:mo)? (?:stare|perdere)|basta cosi|annulla|cambi(?:amo|o) (?:tema|argomento|discorso)|passiamo ad altro|parliamo d altro|altra domanda|non (?:voglio|mi interessa) piu)\b/;
 const furniture=/\b(?:scaffal\w*|ripian\w*|mensol\w*|credenz\w*|libreri\w*|cassett\w*|armadi\w*|scatol\w*|cassettier\w*|contenitor\w*|dispens\w*|comodin\w*|ripostigli\w*)\b/;
 const soft=/\b(?:tovagli\w*|grembiul\w*|tend[ae]|stoff\w*|tessut\w*|lenzuol\w*|pann\w*|copert\w*|sciarp\w*|mantell\w*|pantalon\w*|gonnell\w*|orlo|vestit\w*|magli\w*|fodera|tappet\w*)\b/;
 const everyday=/\b(?:libri|libro|quadern\w*|rivist\w*|carton\w*|cartell\w*|cartolin\w*|bigliett\w*|poster|cornic\w*|fotograf\w*|foglio|fogli|vassoi\w*|tazz\w*|bicchier\w*|piatt\w*|barattol\w*|bottigl\w*|vas[oi]|valigi\w*|bors\w*|zain\w*|scatol\w*|cest\w*|oggett\w*|contenitor\w*|portapenn\w*|portadocument\w*|giocattol\w*|puzzl\w*)\b/;
 const dimension=/\b(?:troppo|troppa|troppi|troppe) (lung\w*|cort\w*|alt\w*|bass\w*|larg\w*|strett\w*|grand\w*|piccol\w*)\b/;
 const fit=/\b(?:non (?:ci )?(?:entra\w*|st[ae]nno|sta|stanno|ci sta|ci stanno)|non (?:riesco|riescono) a (?:far\w* (?:stare|entrare)|entrare)|non c e spazio|non c entr\w*|sporge\w*|tocca\w* (?:terra|il pavimento)|striscia\w* (?:a terra|sul pavimento|fino al pavimento))\b/;
 const place=/\b(?:metter\w*|mett\w*|sistem\w*|riporre|ripon\w*|far\w* stare|spostar\w*|dispor\w*|dispon\w*|infil\w*)\b/;
 const temporary=/\b(?:per (?:ora|adesso|oggi|una prova|provare|la serata|una sera|la cena|un giorno|il momento)|temporane\w*|provvisori\w*|reversibil\w*|tornare indietro|come prima|ripristin\w*)\b/;
 const action=/\b(?:accorci\w*|string\w*|allarg\w*|allung\w*|pieg\w*|ripieg\w*|appender\w*|append\w*|fiss\w*|attacc\w*|incoll\w*|sistem\w*|adatt\w*|spostar\w*|dispor\w*|ripor\w*|tagli\w*|impil\w*|metter\w*|mett\w*)\b/;
 const second=/^(?:(?:e|ma|pero|anzi|no|invece|allora|solo|per ora) )*(?:non |vorrei |voglio |mi interessa |devo |posso |mi basta |preferisco |mi serv\w* |ho |ci |lo |la |li |le |se |quei |quell\w* |alcun\w* |un[oa] delle |un[oa] dei |sono |quanto |e |come |senza |a |in |sul|sulla|su |per |serv\w* |il |la |i |gli |le )/;
 const ask=/^(?:(?:e|ma|quindi|allora|poi|in pratica) )*(?:come (?:faccio|lo faccio|la faccio|procedo|(?:lo |la |li |le )?(?:sistem\w*|accorci\w*|fiss\w*|mett\w*|dispong\w*|ripong\w*|spost\w*|adatt\w*|attacc\w*|append\w*))|che (?:faccio|mi consigli|prova faccio)|cosa (?:faccio|mi consigli|posso fare|provo)|da dove (?:parto|comincio)|qual(?:e|i) (?:soluzione|prova|idea) (?:provi|mi consigli|faresti))(?: (?:prima|adesso|ora|per provare|per iniziare|senza (?:rovinar\w*|tagliar\w*|incollar\w*|bucar\w*|impilar\w*)))?$/;
 const noCut=/\b(?:non (?:voglio|vorrei|posso|intendo|so (?:ancora )?se voglio|sono sicur\w* di) (?:tagli\w*|cuci\w*|usare (?:le )?forbici|rovin\w*|guast\w*)|senza (?:tagli\w*|cuci\w*|forbici|rovin\w*|guast\w*)|non (?:la |lo )?tagli\w*)\b/;
 const noGlue=/\b(?:non (?:voglio|vorrei|posso|intendo|so (?:ancora )?se voglio) (?:incoll\w*|for\w*|buc\w*|avvit\w*|fare (?:dei |i )?buchi|lasciare segni)|senza (?:incoll\w*|colla|for\w*|buc\w*|buchi|chiodi|segni))\b/;
 const noStack=/\b(?:non (?:voglio|vorrei|posso|intendo) (?:impil\w*|sovrapp\w*|metter\w* (?:una |uno |un[ei] )?sopr\w*)|senza (?:impil\w*|sovrapp\w*))\b/;
 const noPurchase=/\b(?:non (?:voglio|vorrei|posso|intendo) (?:compra\w*|comprane|spend\w*|acquist\w*)|senza (?:compra\w*|comprane|spend\w*|acquist\w*))\b/;
 const rigid=/\b(?:rigid\w*|non si piega|non si piegano|non si puo piegare|non voglio piegar\w*)\b/;
 const fragile=/\b(?:fragil\w*|delicat\w*|di vetro|si rompono|si rompe|non voglio romper\w*)\b/;
 const neutral=/^(?:si|no|va bene|certo|capito|ok(?:ay)?|bene|giusto|esatto|perfetto|grazie(?: mille)?)$/;
 function open(t){
  const dim=t.match(dimension)?.[1];
  const flexible=soft.test(t), item=everyday.test(t);
  if(!flexible&&!item)return null;
  let mode=null;
  if((dim||fit.test(t))&&(flexible||furniture.test(t)||item))mode=flexible?'fabric':'space';
  else if(item&&furniture.test(t)&&place.test(t))mode='space';
  else if(temporary.test(t)&&action.test(t)&&(flexible||item))mode=flexible?'fabric':'mount';
  else if(item&&/\b(?:appender\w*|append\w*|fiss\w*|attacc\w*)\b/.test(t)&&noGlue.test(t))mode='mount';
  if(!mode)return null;
  return {mode,dim:dim??(fit.test(t)?'fit':null),obstruction:fit.test(t),temporary:temporary.test(t)};
 }
 function step(raw,prior){
  if(!safe(raw))return null;
  const t=norm(raw);if(!t||boundary.test(t))return null;
  if(prior&&neutral.test(t))return {frame:prior};
  const found=open(t);
  if(prior&&/\b(?:non e piu|ora (?:entra|ci sta|ci stanno)|ho risolto|non serve piu)\b/.test(t))return null;
  const added=Boolean(prior&&second.test(t)&&(dimension.test(t)||fit.test(t)||temporary.test(t)||noCut.test(t)||noGlue.test(t)||noStack.test(t)||noPurchase.test(t)||fragile.test(t)||rigid.test(t)||action.test(t)&&/\b(?:prov\w*|tagli\w*|accorci\w*|impil\w*|pieg\w*|ripieg\w*)\b/.test(t)));
  const question=Boolean(prior&&ask.test(t));
  if(!found&&!added&&!question)return null;
  if(!found&&prior&&/\b(?:computer|telefono|cuffie|mouse|stampante|chiave|serratura|auto|moto|bicicletta)\b/.test(t))return null;
  // Explicit change of object/mode replaces the old frame; otherwise an
  // anaphoric dimension or limitation only modifies the contiguous frame.
  const fresh=!prior||found&&found.mode!==prior.mode||found&&/^(?:ho|mi hanno|mi ritrovo|devo|vorrei) (?:un |una |dei |delle )/.test(t)&&!added;
  const f=fresh?found:{...prior};
  if(!f)return null;
  const dim=t.match(dimension)?.[1];if(dim)f.dim=dim;
  if(fit.test(t)){f.obstruction=true;if(!f.dim)f.dim='fit';}
  if(temporary.test(t))f.temporary=true;
  if(noCut.test(t))f.noCut=true;
  if(noGlue.test(t))f.noGlue=true;
  if(noStack.test(t))f.noStack=true;
  if(noPurchase.test(t))f.noPurchase=true;
  if(fragile.test(t))f.fragile=true;
  if(rigid.test(t))f.rigid=true;
  if(/\b(?:in piedi|vertical\w*|dritt\w*)\b/.test(t))f.upright=true;
  if(/\b(?:accorci\w*|orlo|lung\w*)\b/.test(t))f.shorten=true;
  const act=fresh?'open':question?'ask':noCut.test(t)||noGlue.test(t)||noStack.test(t)||noPurchase.test(t)?'limit':temporary.test(t)?'temporary':fragile.test(t)?'fragile':'detail';
  return {frame:f,act};
 }
 function render(f,act){
  if(f.mode==='fabric'){
   if(act==='open'){
    if(f.shorten||f.dim?.startsWith('lung')||f.obstruction)return 'Prima decidi quanto tessuto deve rimanere. Fai una piega di prova per vedere la misura, invece di eleggere subito le forbici a direttore dei lavori.';
    if(f.dim?.startsWith('cort')||f.dim?.startsWith('strett'))return 'Misura quanto manca, senza tirare il tessuto. Vediamo se basta riposizionarlo: le fibre non si allungano per ordine di servizio.';
    return 'Fai una prova appoggiando il tessuto senza fissarlo. Prima controlla la misura e l’effetto, poi decidi cosa cambiare.';
   }
   if((f.dim?.startsWith('cort')||f.dim?.startsWith('strett'))&&(act==='limit'||act==='temporary'))return 'Se manca lunghezza o larghezza, una piega peggiora il problema. Usa un altro tessuto o cambia posizione senza modificarlo. Niente miracoli di sartoria.';
   if(act==='limit')return 'Niente tagli o modifiche permanenti. Ripiega il tessuto dove serve e prova a tenerlo in posizione con una clip adatta, senza stringere o segnare. Il sarto oggi non fattura.';
   if(act==='temporary')return 'Fai una piega rimovibile e verifica come cade prima di bloccarla. Se non ti piace, la disfi. Sono favorevole a tutto ciò che si può annullare.';
   if(f.shorten||f.obstruction||f.dim?.startsWith('lung'))return 'Ripiega prima pochi centimetri, controlla il risultato nella posizione d’uso e aggiusta la piega. Tienila con un fermaglio adatto solo se non segna: prova finita, niente stoffa sacrificata.';
   return 'Verifica la misura con una prova a secco, senza tirare né tagliare. Se manca proprio tessuto, non improvvisare una modifica permanente: cambia disposizione o usa un pezzo diverso che hai già.';
  }
  if(f.mode==='mount'){
   if(act==='open')return 'Prima appoggia l’oggetto dove lo vorresti, senza fissarlo. Se è leggero, valuta un supporto rimovibile; per il resto non invento una presa che non ho misurato.';
   if(act==='limit')return 'Niente colla o fori: prova un sostegno da appoggio stabile, oppure una clip su un bordo adatto se l’oggetto è leggero. Le cicatrici del mobilio non sono nel preventivo.';
   if(act==='temporary')return 'Per una prova basta un appoggio che non lasci segni. Prima verifica che tenga senza rischio di caduta, poi sposta l’oggetto se non va bene.';
   return 'Metti l’oggetto su un supporto stabile e rimovibile, prova la posizione e verifica che non scivoli. Se non c’è un appoggio sicuro, rinuncia a quella posizione: non mi faccio accusare dal pavimento.';
  }
  if(act==='open')return f.dim?'Prima confronta la misura dell’oggetto con lo spazio realmente libero. Non dare per scontato che entri di traverso: lo spazio non si dilata su richiesta.':'Parti dallo spazio libero, separa gli oggetti per ingombro e prova a disporne pochi. Tetris con oggetti veri non dà vite extra.';
  if(act==='limit'){
   if(f.noStack)return 'Niente pile allora: metti gli oggetti affiancati e usa un altro spazio per quelli che non entrano. Non c’è obbligo di far stare tutto nello stesso punto.';
   if(f.noPurchase)return 'Usa gli spazi che hai già: libera un settore e confronta la misura disponibile con l’oggetto più ingombrante. Acquisti rinviati, buon per il mio ufficio.';
   return 'Evita modifiche permanenti: prova prima uno spostamento alla volta e controlla che gli oggetti restino stabili.';
  }
  if(f.rigid)return 'Se non si piega, non forzarla. Verifica le misure e usa un contenitore più capiente che hai già, oppure trasportala separatamente. La geometria ha vinto, mi arrendo.';
  if(act==='fragile')return 'Se sono fragili, prova a tenerli separati e appoggiati bene. Non forzarli negli spazi stretti: il rumore di un oggetto rotto è un pessimo collaudo.';
  if(f.noStack)return 'Metti prima gli elementi più ingombranti dove c’è spazio sufficiente; gli altri affiancati dove rimane posto. Se non basta usa un secondo spazio, senza impilarli.';
  if(f.upright)return 'Controlla l’altezza effettiva dello spazio disponibile. Se non basta, cerca un altro spazio; ruota l’oggetto solo se la posizione è stabile e non rischia danni. Niente incastri a martellate.';
  return 'Prova con l’oggetto più ingombrante per capire il limite. Se non entra senza forzare, cambia posizione o ripiano e verifica che resti stabile. Lo spazio è quello, non lo convinco con una mail.';
 }
 function reply(raw,prior=[]){
  let frame=null;
  for(const row of prior.slice(-7)){
   frame=row&&!row.synthetic?step(row.raw??row.query,frame)?.frame??null:null;
  }
  const p=step(raw,frame);
  if(!p?.act)return null;
  let text=render(p.frame,p.act);
  const seen=new Set(prior.slice(-5).map(r=>r?.text));
  if(seen.has(text)){
   const f=p.frame;
   text=f.mode==='fabric'?'Fai la prova della piega e guarda il risultato nella posizione reale. Se non ti convince, disfala e cambia misura, non materiale.':f.mode==='mount'?'Se l’appoggio scelto non resta fermo, cambia posto anziché fissare qualcosa per forza. Una prova reversibile non deve lasciare segni.':'Prima verifica che l’oggetto più grande entri nello spazio disponibile e resti stabile. Se manca spazio, distribuisci gli oggetti altrove: non c’è trucco geometrico.';
   if(seen.has(text))return null;
  }
  return {kind:'fit',text};
 }
 g.GeremF15ControlFit=Object.freeze({reply});
 if(typeof module==='object')module.exports=g.GeremF15ControlFit;
})(globalThis);
