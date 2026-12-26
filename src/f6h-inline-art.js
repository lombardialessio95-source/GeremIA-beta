/* F6-H: local artwork attachments. Persist a bounded scene, never the canvas or a URL. */
((host)=>{
'use strict';
const art=host.GeremiaArt??(typeof module!=='undefined'?require('./f4c-art.js'):null);
const style='Pastelli da mensa', quality='Quasi HD';
const grades=['polished','childlike','sloppy','scribble','blank'];
const effects=[
 ['Ho fatto uno straordinario per sbaglio.','Mi è venuto quasi bene. Che fastidio.','Non mi riconosco. Perfino il foglio si è commosso.','Era da tempo che non facevo bella figura.','Per una volta ho finto di impegnarmi sul serio.'],
 ['La matita non ha ancora chiesto ferie.','Consideralo un capolavoro per procura.','Almeno si capisce cosa dovrebbe essere.','Il museo ha già spento il telefono.','Mamma mia, perfino i colori hanno lavorato.'],
 ['Il dettaglio è rimasto nell’altra pratica.','La precisione era un servizio aggiuntivo.','Mi sembra sufficientemente riconoscibile.','La prospettiva è in pausa caffè.','C’è già abbastanza grafica per oggi.'],
 ['La matita ha scioperato a metà.','La linea retta mi metteva ansia.','Apprezza il movimento. Era soprattutto della mano.','L’artista interiore mi ha chiesto il trasferimento.','Volevo essere originale. Sono stato soprattutto veloce.'],
 ['Non ho disegnato niente, però ho timbrato tutto.','È un quadro molto intenso. Devi immaginarlo.','Ho eliminato il superfluo. Anche il resto.','L’inchiostro ha rispettato la mia pausa.','Il colore principale è la mia indisponibilità.']
];
const revisionCaptions={
 edit:['Ho toccato il minimo indispensabile.','Modificato, il resto l’ho lasciato al suo destino.','Una correzione. Non un corso di pittura.','Ho fatto quanto richiesto. Non allarghiamo l’incarico.','Una ritoccatina: ricordati che ho una reputazione da difendere.'],
 improve:['Ecco. La fatica si vede, soprattutto dalla mia faccia.','Mi sono impegnato un pochino. Non spargere la voce.','Migliorato. Ora dammi almeno il beneficio del cavalletto.','Ho persino ricollocato la matita, incredibile.','Meglio di prima, credo. In ogni caso costa uguale.']
};
const unknownCaptions=['Quel soggetto mi è sfuggito: ho disegnato qualcos’altro.','Non ho riconosciuto il soggetto. Il mio foglio ha preso un’iniziativa personale.','Mi manca il soggetto, non la faccia tosta. Ho fatto una proposta alternativa.'];
const inventory=art?.inventory(), keys=(list)=>new Set(list??[]);
const subjects=keys(inventory?.subjects), backgrounds=keys(inventory?.backgrounds), props=keys(inventory?.accessories);
const place=keys(['sinistra','destra','centro','dietro','davanti','sopra','sotto','accanto','dentro']);
const action=keys(['vola','salta','corre','nuota','dorme','balla','suona','legge','pedala','piange','saluta']);
const face=keys(['neutro','felice','arrabbiato','triste','assonnato','stupito','sospettoso','imbarazzato','annoiato','fiero']);
const hues='rosso verde blu celeste azzurro giallo viola rosa arancione nero bianco marrone grigio oro turchese argento indaco lavanda corallo fucsia crema beige ocra bordeaux menta salmone';
const hueNames=keys(hues.split(' '));
const hueRegex=new RegExp('(?:'+hues.split(' ').join('|')+'|ross[aei]|ner[aei]|bianch[ei]|bianca|verd[ei]|giall[aei]|azzurr[aei]|grigi[ae]|marroni|arancioni|dorat[oa])');
const kind=keys(['animal','person','building','vehicle','object','nature','vector']);
const norm=s=>String(s??'').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[’‘]/g,"'").trim().slice(0,800);
const list=(x,n,fn)=>Array.isArray(x)&&x.length<=n&&x.every(fn);
const record=(o,fields)=>o&&typeof o==='object'&&!Array.isArray(o)&&Object.keys(o).every(k=>fields.includes(k));
const optional=(v,allowed)=>v===undefined||allowed.has(v);
function valid(data){
 if(!record(data,['v','scene','grade','variant','composition'])||data.v!==1||!grades.includes(data.grade)||!Number.isInteger(data.variant)||data.variant<0||data.variant>0x7fffffff||(data.composition!==undefined&&(!Number.isInteger(data.composition)||data.composition<0||data.composition>3)))return false;
 const s=data.scene;
 return Boolean(record(s,['subjects','background','accessories','relations','face','time','known'])&&
   list(s.subjects,5,x=>record(x,['name','type','color','hue','place','action','expression','props'])&&subjects.has(x.name)&&kind.has(x.type)&&
      typeof x.color==='string'&&/^#[a-f0-9]{6}$/i.test(x.color)&&optional(x.hue,hueNames)&&optional(x.place,place)&&optional(x.action,action)&&optional(x.expression,face)&&list(x.props,8,q=>props.has(q)))&&
   backgrounds.has(s.background)&&list(s.accessories,8,x=>props.has(x))&&list(s.relations,5,x=>record(x,['subject','target','relation','sourceIndex','targetIndex'])&&
     subjects.has(x.subject)&&subjects.has(x.target)&&place.has(x.relation)&&[x.sourceIndex,x.targetIndex].every(v=>v===undefined||Number.isInteger(v)&&v>=0&&v<s.subjects.length))&&
   face.has(s.face)&&['giorno','notte'].includes(s.time)&&typeof s.known==='boolean');
}
const editVerb=/^(?:per favore[, ]+|e (?:ora )?|ora[, ]+|invece[, ]+|puoi |potresti |riesci a |mi (?:puoi|potresti) )*(?:aggiung\w*|togli\w*|lev\w*|rimuov\w*|metti\w*|spost\w*|cambi\w*|color\w*|sostituisc\w*|fall[oa]|rend\w*|lasci\w*|port[a-z]*|trasferisc\w*|senz[ae]|con|fai|piu|meno|passa)\b/;
const artwork=/\b(?:disegno|immagine|illustrazione|ritratto|schizzo|bozzetto|quell[oa] che hai disegnato|ultimo png)\b/;
const newAsk=/\b(?:fammi vedere|mostrami|mi fai vedere)\s+come\s+(?:disegneresti|illustreresti|rappresenteresti)\b|\b(?:disegnmi|disegami|desegnami|disegani|disegnmelo)\b|\b(?:vorrei|voglio|mi fai|mi faresti|crea|genera)\s+un[' ](?:illustrazion[ei]|immagin[ei])\b|\b(?:riesci a|puoi|potresti|sapresti|ti va di|faresti|vorrei che|mi puoi|mi sapresti)\s+(?:disegnare|disegnarmi|rappresentare|illustrare|schizzare|fare (?:un|uno|una) (?:disegno|schizzo|illustrazione|ritratto))\b|^(?:(?:allora|adesso|ora|per favore|senti|via|dai|e|poi)[ ,]+)*(?:rappresenta|rappresentami)\s+\S/;
const directDrawing=/^(?:(?:allora|adesso|ora|per favore|senti|via|dai|oh)[ ,]+)*(?:mi|me l[oa]|ce l[oa])\s+(?:disegni|illustri|schizzi|ritrai|raffiguri)\s+(?:un[ao]? |un'|il |la |lo |quell[oa] )\S/;
const implicitDrawing=/^(?:(?:allora|adesso|ora|per favore|senti|via|dai)[ ,]+)*(?:fai|fammi|preparami|prepara|creami|crea|generami|genera|butta gi[uù])\s+(?:un |uno |una |l')(?:(?:piccol[oa]|semplice|rapid[oa])\s+)?(?:disegno|schizzo|bozzetto|ritratto|illustrazione|vignetta|immagine)\b|\b(?:mi|me l[oa]|ce l[oa])\s+(?:disegneresti|disegnereste|illustreresti|ritrarresti|schizzeresti)\b|\b(?:che ne dici di|ti andrebbe di)\s+(?:disegnare|disegnarmi|illustrare|schizzare|fare un (?:disegno|ritratto))\b/;
const nominalDrawing=/^(?:(?:allora|adesso|ora|per favore|senti|via|dai)[ ,]+)*(?:un[ao]? |un'|(?:fai|fammi|mi fai|puoi far[em]i?) vedere (?:un[ao]? |un')?)(?:disegno|schizzo|bozzetto|ritratto|illustrazione|vignetta|immagine|figura)\s+(?:di|del|della|con|in|che)\b|^(?:(?:per favore|senti|dai)[ ,]+)*(?:raffigurami|raffigura|illustrami|ritrai|ritrammi)\s+\S/;
// Colloquial nominal requests, including diminutives, are still the
// existing local image tool. Do not treat descriptions of artwork as orders.
const explicitSmallArt=/^(?:(?:allora|adesso|ora|per favore|senti|via|dai|ehi|geremia)[ ,]+)*(?:(?:mi )?(?:fai|faresti|crei|creeresti|generi|genereresti|prepari|prepareresti)|(?:mi |me lo )?(?:puoi|potresti) (?:fare|creare|generare|farmi|crearmi)|fammi|creami|generami|vorrei|mi servirebbe)\s+(?:un |uno |una |l')(?:(?:piccol[oa]|semplice|rapid[oa])\s+)?(?:disegnin[oi]|schizzett[oi]|ritrattin[oi]|disegno|schizzo|bozzetto|ritratto|illustrazione|vignetta|immagine)\b/;
const deniedNominalArt=/^(?:(?:per favore|dai|senti|geremia)[ ,]+)*non\s+(?:(?:mi )?(?:fai|crei|generi|prepari|fare|creare|generare|fammi|creami|voglio|vorrei|serve)|(?:mi )?(?:puoi|potresti) (?:fare|creare|generare))\b.{0,50}\b(?:disegn\w*|schizz\w*|ritratt\w*|illustrazion\w*|vignett\w*|immagin\w*)\b/;
const educational=/^(?:(?:mi |ci )?(?:spieghi|dici|insegni)\s+)?come\s+(?:si\s+|posso\s+|faccio a\s+)(?:disegn\w*|illustr\w*|schizz\w*)\b/;
// A present-tense verb in an information question is not an art command.
// This also rejects a false declared prompt coming from an earlier router.
const describing=/^(?:(?:e|ma|allora|senti|scusa|dai|dimmi|per favore)[, ]+)*(?:(?:mi (?:dici|spieghi)|puoi (?:dirmi|spiegarmi)|vorrei sapere) )?(?:cosa|che cosa|che|chi|quale|perche|come|quanto)\b.{0,60}\b(?:rappresenta|raffigura|illustra|disegna|mostra)\b/;
const describeSeparateCommand=/(?:[;.!?]\s*|\b(?:e poi|poi)\s+)(?:mi (?:disegni|illustri)|disegnami|illustrami|rappresentami|fammi un disegno|creami un immagine|genera un immagine)\b/;
const negative=/\b(?:non\s+(?:mi\s+)?(?:disegn\w*|illustr\w*|schizz\w*|farl[oa]|fare|creare|generare|voglio|serv\w*)|niente\s+(?:disegni?|schizzi?|immagin[ei]|ritratt[oi])|era solo un esempio|senza (?:disegnar(?:e|l[oaie]|mi)|far(?:e|l[oaie]|mi))\b)/;
const improve=/^(?:(?:dai|su|via|forza|ma|e|allora|no|adesso|ora|per favore|suvvia|potresti|puoi|mi|per piacere)[, !.]+)*(?:(?:me l[oa]|ce l[oa]|lo|la)\s+)?(?:(?:ri)?fall[oa]\s+(?:meglio|piu bell[oa]|come si deve|per bene|decentemente)|fa[ir](?:re)?\s+(?:meglio|di meglio|un lavoro migliore)|(?:rendi|rendil[oa])\s+(?:piu bell[oa]|migliore|piu curat[oa]|piu realistic[oa])|miglior(?:a|ami|alo|ala|are)(?:\s+(?:il disegno|l'immagine|il ritratto|un po|per favore))?|(?:piu|molto piu)\s+(?:bell[oa]|curat[oa]|realistic[oa]|dettagliat[oa])|non ti sei impegnato|impegnati(?: di piu)?|(?:ci vuole|mettici) piu impegno|(?:provaci|riprova) (?:meglio|seriamente)|(?:(?:puoi|sapresti) )?far(?:l[oa]|e) meglio)(?:[.!?, ]|$)/;
const repeat=/^(?:per favore[, ]*|e (?:ora )?|me l[oa] |mi |puoi |potresti |sai |sapresti |riesci a )*(?:rigener\w*|rifai|rifall[oa]|rifarl[oa]|riprova|ridisegn\w*)(?:\b|$)/;
const remove=/^(?:togli|leva|rimuovi|senza)\b/;
const add=/^(?:aggiungi|metti|inserisci|con)\b/;
const flexible=s=>s.replace(/^(?:(?:per favore|allora|adesso|ora|invece)[, ]+|e\s+|(?:mi )?(?:puoi|potresti|riesci a)\s+)+/,'');
function editScene(s,base){
 const clean=flexible(s).replace(/^(aggiung|togl|lev)(?:igli|ile|ilo|ila)\b/,'$1i').replace(/^mett(?:igli|ile|ilo|ila|er(?:gli|le|lo|la))\b/,'metti').replace(/^(?:port(?:alo|ala|agli|arla|arlo)|trasferisc(?:ilo|ila))\b/,'cambia sfondo');
 const command=editVerb.test(clean)?clean:'ora '+clean;
 const p=art.parse(command,base,0);
 const fresh=art.parse(clean,null,0);
 const subjectMention=base.subjects.find(x=>fresh.known&&fresh.subjects.some(y=>y.name===x.name));
 const colorOp=new RegExp('(?:^|\\b)(?:fall[oa]|rend\\w*|color\\w*|fai|colore|dipingi|ora|'+hueRegex.source+')\\b').test(clean)&&new RegExp('\\b'+hueRegex.source+'\\b').test(clean);
 const bgOp=/\b(?:sfondo|ambient\w*|scenario|passa a|trasferisc\w*|spost\w*\s+(?:in|nel|nella|sull[ao]|al|alla))\b/.test(clean);
 const motion=/\b(?:spost\w*|a sinistra|a destra|al centro|piu in alto|piu in basso|fall[oa] (?:saltare|nuotare|volare|ballare|dormire))\b/.test(clean);
 if(colorOp&&!bgOp&&!add.test(clean)&&!remove.test(clean)){
   const idx=subjectMention?base.subjects.indexOf(subjectMention):0;
   const source=p.subjects.find(x=>x.name===base.subjects[idx]?.name&&x.hue!==base.subjects[idx]?.hue)??p.subjects[idx];
   if(source?.hue&&source.hue!==base.subjects[idx]?.hue)return {...base,subjects:base.subjects.map((x,i)=>i===idx?{...x,color:source.color,hue:source.hue}:x)};
 }
 if(bgOp||p.background!==base.background&&!fresh.subjects.length){
   const b=p.background===base.background?art.parse('ora sfondo in '+clean,base,0):p;
   if(b.background!==base.background||b.time!==base.time)return {...base,background:b.background,time:b.time};
 }
 if(remove.test(clean)&&p.accessories.length!==base.accessories.length){
   const left=new Set(p.accessories);
   const removed=new Set(base.accessories.filter(x=>!left.has(x)));
   return {...base,accessories:p.accessories,subjects:base.subjects.map(x=>({...x,props:x.props.filter(y=>!removed.has(y))}))};
 }
 if(add.test(clean)&&p.accessories.some(x=>!base.accessories.includes(x))){
   const extra=p.accessories.filter(x=>!base.accessories.includes(x));
   const idx=subjectMention?base.subjects.indexOf(subjectMention):0;
   return {...base,accessories:p.accessories,subjects:base.subjects.map((x,i)=>i===idx?{...x,props:[...new Set([...x.props,...extra])].slice(0,8)}:x)};
 }
 if(motion||/^(?:sostituisc|togli|rimuov|lev|aggiung|metti)\w*\b/.test(clean))return p;
 return {...base,background:p.background,time:p.time,face:p.face,subjects:p.subjects.length===base.subjects.length?p.subjects:base.subjects};
}
function request(input,previous=null,adjacent=false,declared=''){
 const s=norm(input), clean=flexible(s);
 if(!s||negative.test(s)||deniedNominalArt.test(s)||educational.test(s)||describing.test(s)&&!describeSeparateCommand.test(s))return null;
 const preserved=previous&&(adjacent||artwork.test(s))&&clean.match(/^non\s+(?:cambiare|toccare|modificare|spostare)\s+[^:;,.]{1,90}[:;,]\s*(?:(?:voglio|vorrei|desidero)\s+)?(?:solo|soltanto)\s+(.+)$/);
 if(preserved)return request('cambia '+preserved[1],previous,true);
 if(previous&&(adjacent||artwork.test(s))&&improve.test(s)&&!/\b(?:programma|software|testo|messaggio|parol[ea]|frase|salvataggio|volume|voce)\b/.test(clean))return {mode:'improve'};
 const bare=hueRegex.test(clean)&&new RegExp('^(?:(?:di colore|in) )?'+hueRegex.source+'(?:[.!]? o anche '+hueRegex.source+')?[.! ]*$').test(clean);
 if(previous&&(adjacent||artwork.test(s))&&(repeat.test(s)||repeat.test(clean)||/^un[oa] altra (?:versione|variante|disegno|immagine)\b/.test(clean))&&!/\b(?:nuov[oa]|divers[oa]|stavolta con|di un[oa])\b/.test(clean))return {mode:'repeat'};
 if(previous&&(adjacent||artwork.test(s))&&(bare||editVerb.test(s)||editVerb.test(clean)||/^(?:lo|la)\s+(?:vorrei|preferisco)\b/.test(s)||/^sfondo\b/.test(clean))&&!/\b(?:programma|software|testo|messaggio|parol[ea]|frase|salvataggio|volume|voce)\b/.test(clean)){
   const hasColor=new RegExp('\\b'+hueRegex.source+'\\b').test(clean);
   const askedProp=[...previous.scene.accessories].some(x=>new RegExp('\\b'+norm(x).replace(/[.*+?^${}()|[\]\\]/g,'\\$&')+'\\b').test(clean));
   if(hasColor&&(askedProp||/\b(?:accessori?[oa]?|copricapo|berrett[oi]|cappell[oi]|occhial[ei]|sciarp[ae]|fiocc[oi]|coron[ae]|cravatt[ae])\b/.test(clean))&&!/\b(?:senza|togli|leva|rimuovi)\b/.test(clean))return {mode:'clarify-accessory'};
   const candidate=editScene(bare?'fallo '+clean:clean.replace(/^(?:lo|la)\s+(?:vorrei|preferisco)\s+/,'fallo '),previous.scene);
   if(JSON.stringify(candidate)!==JSON.stringify(previous.scene))return {mode:'edit',scene:candidate};
   if((artwork.test(s)||bare||/^(?:senz[ae]|sfondo|fall[oa]|rendi|colora|togli|leva|aggiungi|cambia|metti\w*|sposta|porta\w*)\b/.test(clean))&&!art.isImageRequest(s))return {mode:'clarify'};
 }
 if(art.isImageRequest(s)||directDrawing.test(s)||newAsk.test(s)||implicitDrawing.test(s)||nominalDrawing.test(s)||explicitSmallArt.test(s)||(declared&&art.isImageRequest(declared)&&artwork.test(s)))return {mode:'new',prompt:declared||s};
 return null;
}
function build(plan,previous,variant,grade,latest=previous){
 const s=plan.mode==='new'?art.parse(plan.prompt,null,variant):plan.mode==='edit'?plan.scene:previous?.scene;
 if(!s)return null;
 const {note:_skip,...shape}=s;
 const sameScene=latest&&JSON.stringify(latest.scene)===JSON.stringify(shape);
 const composition=['repeat','improve'].includes(plan.mode)?(((sameScene?latest?.composition:previous?.composition)??0)+1)%4:plan.mode==='edit'?previous?.composition??0:0;
 const stableVariant=plan.mode==='edit'?previous?.variant??variant:variant;
 const data={v:1,scene:JSON.parse(JSON.stringify(shape)),variant:stableVariant,grade,composition};
 return valid(data)?data:null;
}
function describe(s){
 return [s.subjects.map(x=>[x.name,x.hue,x.place].filter(Boolean).join(' ')).join(', '),s.background,
   s.accessories.length?'con '+s.accessories.join(', '):'',s.time==='notte'?'di notte':''].filter(Boolean).join(' · ');
}
function caption(data,mode,recent=[]){
 const pool=!data.scene.known?unknownCaptions:revisionCaptions[mode]??effects[grades.indexOf(data.grade)];
 const seen=Array.isArray(recent)?recent:[recent];
 const start=(data.variant+(data.composition??0))%pool.length;
 for(let i=0;i<pool.length;i++){const text=pool[(start+i)%pool.length];if(!seen.includes(text))return text;}
 for(let i=0;i<pool.length;i++){const text=pool[(start+i)%pool.length];if(text!==seen.at(-1))return text;}
 return pool[start];
}
let enlarged=null;const pending=new Map();
const lazy=typeof host.IntersectionObserver==='function'
  ?new host.IntersectionObserver(rows=>{for(const r of rows)if(r.isIntersecting){
    const cb=pending.get(r.target);pending.delete(r.target);lazy.unobserve(r.target);if(r.target.isConnected)cb?.();
  }},{rootMargin:'150px'}):null;
function clear(){
 for(const target of pending.keys()){lazy?.unobserve(target);pending.delete(target);}
 close();
}
function close(){if(enlarged){if(enlarged.open)enlarged.close();enlarged.remove();enlarged=null;}}
function paint(c,data){return art.draw(c,data.scene,style,quality,data.variant,3,data.grade,data.composition??0);}
function mount(slot,data,{regenerate}={}){
 if(!slot||!valid(data))return null;
 const doc=slot.ownerDocument, node=(tag,text)=>{const e=doc.createElement(tag);if(text)e.textContent=text;return e;};
 const fig=node('figure');fig.className='f6h-art';fig.dataset.effort=data.grade;
 const canvas=node('canvas');canvas.width=480;canvas.height=309;
 canvas.setAttribute('role','img');canvas.setAttribute('aria-label',(data.grade==='blank'?'Foglio bianco: ':'Disegno: ')+describe(data.scene));
 const thumb=node('button');thumb.type='button';thumb.className='f6h-art-thumb';thumb.setAttribute('aria-label','Ingrandisci il disegno');thumb.append(canvas);
 const bar=node('div');bar.className='f6h-art-actions';
 const download=node('button','Scarica PNG');download.type='button';bar.append(download);
 if(regenerate){const retry=node('button','Rigenera');retry.type='button';retry.onclick=()=>regenerate(data);bar.append(retry);}
 fig.append(thumb,node('figcaption',describe(data.scene)),bar);slot.append(fig);
 function full(){const c=node('canvas');c.width=720;c.height=464;c.setAttribute('role','img');c.setAttribute('aria-label',canvas.getAttribute('aria-label'));return paint(c,data)?c:null;}
 const fail=()=>{thumb.textContent='Disegno non disponibile in questo browser.';thumb.disabled=download.disabled=true;};
 const drawOnce=()=>{try{if(!paint(canvas,data))fail();}catch{fail();}};
 if(lazy){pending.set(fig,drawOnce);lazy.observe(fig);}else drawOnce();
 thumb.onclick=()=>{
  close();let c;try{c=full();}catch{fail();return;}if(!c){fail();return;}
  const dialog=node('dialog');dialog.className='f6h-art-zoom';dialog.setAttribute('aria-label','Disegno ingrandito');
  const end=node('button','Chiudi');end.type='button';end.autofocus=true;end.onclick=()=>dialog.close();
  dialog.append(end,c);doc.body.append(dialog);enlarged=dialog;
  dialog.addEventListener('close',()=>{dialog.remove();if(enlarged===dialog)enlarged=null;if(thumb.isConnected)thumb.focus();},{once:true});
  if(dialog.showModal)dialog.showModal();else{dialog.open=true;dialog.close=()=>dialog.dispatchEvent(new Event('close'));}
 };
 download.onclick=()=>{
   let c;try{c=full();}catch{fail();return;}if(!c){fail();return;}
   c.toBlob(blob=>{if(!blob||!fig.isConnected)return;const url=host.URL.createObjectURL(blob),a=node('a');
     a.href=url;a.download='geremia-disegno.png';fig.append(a);a.click();a.remove();host.setTimeout(()=>host.URL.revokeObjectURL(url),2000);
   },'image/png');
 };
 return fig;
}
const api=Object.freeze({request,build,valid,mount,clear,close,caption,describe,paint,createEffort:art?.createEffort});
host.GeremF6HArt=api;
if(typeof module!=='undefined')module.exports=api;
})(typeof window==='undefined'?globalThis:window);
