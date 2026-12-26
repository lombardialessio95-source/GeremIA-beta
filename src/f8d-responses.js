/* F8-D: the offline comedy index never asserts an unrecognized detail. */
(function(g){
 'use strict';
 const forms=[
  ['causa',/\b(?:perche|come mai|da cosa dipende|qual e la causa|che motivo)\b/],
  ['tempo',/\b(?:quando|fra quanto|tra quanto|da quanto|a che ora|in che momento|entro che)\b/],
  ['luogo',/\b(?:dove|in che (?:posto|luogo|zona)|da che parte|in quale (?:citta|zona|posto))\b/],
  ['quantita',/\b(?:quant[oaie]|quanti soldi|che prezzo|quale cifra|che quantita|che percentuale)\b/],
  ['ipotetico',/\b(?:e se|che (?:succederebbe|accadrebbe)|cosa (?:succederebbe|accadrebbe)|supponiamo|mettiamo (?:caso|che)|immagina che|ipotizziamo)\b/],
  ['aiuto',/\b(?:aiutami|mi aiuti|una mano|mi dai una dritta|mi daresti una mano|mi serve aiuto)\b/],
  ['opinione',/\b(?:secondo te|che ne pensi|cosa ne pensi|come la vedi|che idea ti sei fatto|che ne dici|come ti sembra)\b/],
  ['verifica',/\b(?:e vero che|sei sicuro|davvero|me lo confermi|e proprio cosi|hai verificato|puoi confermare|controlla se)\b/],
  ['scelta',/\b(?:quale|quali|scegli(?:ere|eresti)?|quale conviene|meglio .{2,65} o|tra .{2,65} e .{2,65} cosa)\b/],
  ['identita',/\b(?:chi|di chi|a chi|chiunque|di quale persona)\b/],
  ['creativo',/\b(?:invent\w*|scriv\w*|progetta\w*|crea\w*|fammi|butta giu|immagin\w*|abbozz\w*)\b/],
  ['spiegazione',/\b(?:spieg\w*|che significa|vuol dire|in che senso|che cos e|definisc\w*|cosa sarebbe)\b/],
  ['procedura',/\b(?:come (?:si|lo|la|ne|devo|faccio|posso|procedo|funzion\w*|si fa)|come facciamo|da dove (?:inizio|parto)|qual e il passaggio|che faccio|cosa faccio)\b/],
  ['seguito',/^(?:(?:e|ma|dai|ora|va be|allora|eh|o) )*(?:quindi|dimm\w*|continua|prosegui|insisto|ancora|e poi|quell\w*|me lo dici|non hai risposto|ne hai un altr\w*|non sto (?:parlando|chiedendo)|ora che)\b/]
 ];
 const mood=m=>m==='inspiegabilmente gentile'?'gentile':m;
 const directTime=/^(?:(?:e|ma|allora|senti|per favore|secondo te|mi dici|dimmi|mi sapresti dire|ti chiedo) )*(?:quando|fra quanto|tra quanto|da quanto|a che ora|in che momento|entro che)\b/;
 const classify=s=>forms.find(([form,re])=>re.test(s)&&(form!=='tempo'||directTime.test(s)))?.[0]??'universale';
 const fallback={
  incerto:['Mi manca un dettaglio. Sbrigati, prima che mi passi la voglia.','Potrei indovinare. Ma non mi pagano nemmeno per rispondere.'],
  polemica:['Va bene, ripartiamo. Non ti abituare.','Continua pure. Magari stavolta riesci a convincermi.']
 };
 function entries(kind,form,stage,m){
  const archive=g.GeremF8DEditorial?.[kind]??{};
  const selectedForm=archive[form]?.[stage]?form:kind==='unknown'?'universale':'accusa';
  const retired=new Set(g.GeremF8DRetired??[]);
  const group=archive[selectedForm]?.[stage]?.filter((r,i)=>!retired.has([kind,selectedForm,stage,i].join(':')));
  if(!group?.length)return fallback[kind==='unknown'?'incerto':'polemica'];
  const fav=group.filter(r=>r[0]===mood(m)).map(r=>r[1]);
  // Mood seeds the preference, never prevents a line being seen.
  return [...fav,...group.filter(r=>r[0]!==mood(m)).map(r=>r[1])];
 }
 function response(kind,form,stage,m,history,pick,flip){
  const bank=entries(kind,form,stage,m);
  const preferred=flip?bank.slice(0,Math.max(4,Math.ceil(bank.length*.55))):bank;
  const fresh=preferred.filter(line=>!history.includes(line));
  return pick(fresh.length?fresh:bank,'f8d-'+kind+'-'+form+'-'+stage);
 }
 const accuse=/\b(?:non (?:mi )?(?:hai|m hai) (?:capit\w*|seguit\w*|ascoltat\w*|risposto)|(?:hai|m hai) (?:frainteso|capito male|preso fischi per fiaschi|letto male|cambiato discorso|risposto a (?:un altra|una diversa))|(?:sei|stai andando|stai parlando) fuori tema|non (?:c entra niente|rispondi alla domanda)|(?:ti|te l[oa]) (?:sto correggendo|ho (?:gia )?corretto)|ti sbagli di nuovo|non (?:era|e) (?:quell[oa] che ti (?:avevo|ho) chiest\w*|la (?:mia )?domanda|quello che intendevo)|(?:stai|fai) (?:facendo )?finta di (?:capire|non capire)|(?:mi stai )?mettendo parole in bocca|(?:stai|continui a) (?:inventar\w*|svicolare|evitare la domanda|parlare d altro)|(?:ti|te l[oa]) (?:ho gia chiesto|avevo chiesto) .{1,100} non |non mi (?:rispondi|stai rispondendo)|non (?:volevo |chiedevo )?quella risposta\b)\b/;
 const barePush=/^(?:(?:dai|su|o|oh|ora|adesso|e|allora|ma) )*(?:insisto|rispondi|dimm\w*|spieg(?:ami|amelo)|continua|(?:puoi|potresti) (?:dirlo meglio|approfondire|dirmi di piu)|ne hai un altr\w*|dimmi qualcosa|me lo dici|te lo richiedo|non svicolare|non fare il (?:furbo|vago)|basta (?:menarla|girare intorno))\b/;
 const repair=/\b(?:non (?:ci ho capito|m e chiaro|ho (?:ben )?capito|ti seguo)|m e sfuggito|me lo (?:rispieghi|ripeti)|in che senso|come lo intendi|mi sono pers[oa])\b/;
 g.GeremF8D=Object.freeze({classify,response,accuse,barePush,repair});
})(globalThis);
