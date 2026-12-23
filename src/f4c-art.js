/* GeremIA F4-D: local layered vector art and bounded satirical effort. */
((host) => {
  'use strict';
  const W=720,H=464, ink='#30213e';
  const node=typeof module!=='undefined'&&module.exports;
  const catalog=host.GeremF4DArtCatalog||(node?require('./f4d-art-catalog.js'):null);
  const postcards=host.GeremF4DPostcards||(node?require('./f4d-art-postcards.js'):[]);
  const newProps=host.GeremF4DAccessories||(node?require('./f4d-art-accessories.js'):[]);
  const sceneVectors=new Map([...(catalog?.scenes||[]),...(Array.isArray(postcards)?postcards:[])].map(([n,alias,draw])=>[n,{alias,draw}]));
  const accessoryVectors=new Map((Array.isArray(newProps)?newProps:[]).map(([n,alias,draw])=>[n,{alias,draw}]));
  const vectors=new Map((catalog?.subjects||[]).map(([n,alias,color,draw])=>[n,{alias,color,draw}]));

  const colors={
    rosso:'#e44b58',verde:'#54ad72',blu:'#547fe3',celeste:'#79c6ec',azzurro:'#79c6ec',
    giallo:'#f6c64e',viola:'#9662cb',rosa:'#f191b0',arancione:'#f78d49',nero:'#303247',
    bianco:'#f9f4e4',marrone:'#a87251',grigio:'#9f9eac',oro:'#ecaf33',turchese:'#60c0b5',argento:'#b7bfcc',indaco:'#5d639d',lavanda:'#b49acf',corallo:'#e59184',fucsia:'#d866ad',crema:'#f0ddb8',beige:'#d6c3a9',ocra:'#c19c57',bordeaux:'#984d72',menta:'#91cbab',salmone:'#e69b87'
  };
  const styles={'Pastelli da mensa':null,'Matita con poca punta':'pencil','Manifesto sindacale':'poster','Neon del corridoio':'neon'};
  const qualities=['Bozza da protocollo','Quasi HD','HD (Ho Dormito)'];
  const norm=s=>String(s||'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
  const escaped=s=>norm(s).replace(/[.*+?^${}()|[\]\\]/g,'\\$&');
  const defs=[
    ['gatto','gatt[oi]|gattin[oa]|felin[oi]', 'animal','#d99654'],['cane','can[ei]|cagnolin[oa]|cagn[ae]|bassott[oi]', 'animal','#b98664'],
    ['coniglio','conigli[oi]|lepr[ei]', 'animal','#ede6de'],['volpe','volp[ei]', 'animal','#ef7949'],
    ['orso','ors[oi]|orsett[oi]', 'animal','#a27761'],['rana','ran[ae]|rosp[oi]','animal','#64b771'],
    ['pinguino','pinguin[oi]', 'animal','#384866'],['maiale','maial[ei]|porcellin[oi]', 'animal','#f39db1'],
    ['civetta','civett[ae]|guf[oi]', 'animal','#a4846a'],['anatra','anatr[ae]|paper[ae]|papere','animal','#f4e8cf'],
    ['ape','ap[ei]|bomb[oi]', 'animal','#f0b634'],['farfalla','farfall[ae]', 'animal','#cb81df'],
    ['pesce','pesc[ei]|pesciolin[oi]|trot[ae]', 'animal','#63bdbf'],['polpo','polp[oi]|piovr[ae]', 'animal','#b665ca'],
    ['balena','balen[ae]|capodogli[oi]', 'animal','#6283af'],['lumaca','lumaca|lumache|chiocciol[ae]', 'animal','#d79665'],
    ['dinosauro','dinosaur[oi]|t[ -]?rex', 'animal','#67a976'],['riccio','ricc[io]+|porcospin[oi]', 'animal','#88624d'],
    ['persona','person[ae]|uom[oi]|donne?|bambin[oaie]|ragazz[oaie]', 'person','#e59874'],
    ['robot','robots?|androide?|androidi', 'person','#a8bbc9'],['astronauta','astronaut[ai]|cosmonaut[ai]', 'person','#ece8df'],
    ['cuoco','cuoc[oh][i]?|chef|cuoc[ae]|pizzaiol[oi]','person','#eb9974'],['impiegato','impiegat[oaie]|dipendenti?|geremia','person','#e89d77'],
    ['casa','cas[ae]|casett[ae]|villette?', 'building','#e6b980'],['castello','castell[oi]|fortezz[ae]', 'building','#ada5c3'],
    ['faro','far[oi]', 'building','#dc625e'],['municipio','municipi[oi]|comune|uffici[oi]', 'building','#d8bc92'],
    ['automobile','automobil[ei]|macchin[ae]|aut[oa]|vettur[ae]', 'vehicle','#df6569'],
    ['treno','tren[oi]|locomotiv[ae]', 'vehicle','#608baa'],['bicicletta','biciclett[ae]|bici', 'vehicle','#86ae6c'],
    ['razzo','razz[oi]|astronav[ei]|navicell[ae]', 'vehicle','#e98369'],['barca','barc[ah]e?|nav[ei]|velier[oi]', 'vehicle','#de9d63'],
    ['aereo','aere[oi]|aeroplan[oi]', 'vehicle','#84a4d5'],['computer','computers?|pc|portatil[ei]|laptop', 'object','#a1b7c8'],
    ['tazza','tazz[ae]|caffe|cappuccin[oi]', 'object','#ee9976'],['pizza','pizz[ae]|margherit[ae]', 'object','#f6bb56'],
    ['libro','libr[oi]|quadern[oi]', 'object','#9e83c9'],['telefono','telefon[oi]|cellular[ei]|smartphone', 'object','#637791'],
    ['ombrello','ombrell[oi]', 'object','#e47ba0'],['cartello','cartell[oi]|striscion[ei]', 'object','#e1b160'],
    ['gelato','gelat[oi]', 'object','#eaa3b8'],['albero','alber[oi]|pin[oi]|abet[ei]', 'nature','#5d9c63'],
    ['fungo','fung[oh][i]?|porcin[oi]', 'nature','#e67f68'],['fiore','fior[ei]|ros[ae]|girasol[ei]', 'nature','#ec86a1'],
    ['cactus','cactus|succulent[ae]', 'nature','#65a978'],['luna','lun[ae]', 'nature','#e9d99d'],
    ['sole','sol[ei]', 'nature','#f6c34e'],['vulcano','vulcan[oi]', 'nature','#a9786c'],
    ['gomitolo','gomitol[oi]', 'object','#d990af'],['lampione','lampion[ei]', 'object','#778492']
  ].concat([...vectors].map(([n,d])=>[n,d.alias,'vector',d.color])).map(([name,re,type,color])=>({name,re:new RegExp('\\b(?:'+escaped(name)+'|'+re+')\\b','g'),type,color}));
  const backdrop={
    parco:'parc[oh][i]?|prat[oi]|giardin[oi]|campagn[ae]', montagne:'montagn[ae]|mont[ei]|alp[ei]|vett[ae]|neve|cim[ae]|sommita',
    spiaggia:'spiagge|spiaggia|mare|ocean[oi]|isol[ae]', spazio:'spazi[oi]|galassi[ae]|marte|cosmo|orbit[ae]',
    città:'citta|strad[ae]|metropol[ei]|piazz[ae]', deserto:'desert[oi]|saharah?|dun[ae]',
    bosco:'bosc[oh][i]?|forest[ae]|selv[ae]', aula:'aula|scuol[ae]|stanza|salott[oi]',
    fondale:'fondal[ei]|sott.?acqua|acquari[oi]'
  };
  for(const [name,v] of sceneVectors)backdrop[name]=v.alias;
  const props={cappello:'cappell[oi]|berrett[oi]|cilindr[oi]',occhiali:'occhial[ei]',corona:'coron[ae]|diadem[ai]',sciarpa:'sciarp[ae]',cravatta:'cravatt[ae]|papillon',fiocco:'fiocc[oh][i]?|nastr[oi]'};
  for(const [name,v] of accessoryVectors)props[name]=v.alias;
  const faces={felice:'felic[ei]|sorris[oi]|sorrident[ei]|content[oaie]',arrabbiato:'arrabbiat[oaie]|furios[oaie]|incazzat[oaie]',triste:'trist[ei]|piang[ei]|depresso',assonnato:'assonnat[oaie]|addormentat[oaie]|dorm[ei]|stanc[oh][aei]',stupito:'stupit[oaie]|sorpres[oaie]',sospettoso:'sospettos[oaie]|diffident[ei]',imbarazzato:'imbarazzat[oaie]|timid[oaie]',annoiato:'annoiat[oaie]|scocciat[oaie]',fiero:'fier[oaie]|orgoglios[oaie]'};
  const match=(d,s)=>Object.keys(d).filter(k=>new RegExp('\\b(?:'+d[k]+')\\b').test(s));
  const colorWords=Object.keys(colors).join('|').replace(/oro/g,'oro');
  const fallback=[
    'Non ho capito. Ho disegnato un municipio e la responsabilità è già di un altro ufficio.',
    'La richiesta è finita all’ufficio immagini senza oggetto. Ti consegno l’oggetto senza richiesta.',
    'Ho capito soltanto che dovevo usare i colori. Avevo già firmato, era tardi per tirarmi indietro.',
    'Allego una natura morta. La natura si è dichiarata estranea ai fatti.'
  ];
  const R=(p)=>new RegExp('\\b(?:'+p+')\\b','g');
  const overlap=(a,b)=>a.start<b.end&&a.end>b.start;
  const rankHits=hits=>{
    const chosen=[];
    for(const h of hits.sort((a,b)=>(b.end-b.start)-(a.end-a.start) || Number(!!b.exact)-Number(!!a.exact) || a.start-b.start))
      if(!chosen.some(x=>overlap(h,x)))chosen.push(h);
    return chosen.sort((a,b)=>a.start-b.start);
  };
  const makeHits=(table,s)=>rankHits(Object.entries(table).flatMap(([name,re])=>[...s.matchAll(R(re)),...s.matchAll(R(escaped(name)))].map(m=>({name,start:m.index,end:m.index+m[0].length,word:m[0],exact:m[0]===norm(name)}))));
  const prefix=(s,i)=>s.slice(Math.max(0,i-42),i);
  const negative=before=>/\b(?:senza|(?:togli|rimuovi|leva)(?: il| la| lo| l'| le| i| gli| un| una)?|non)\s*$/.test(before);
  const situated=before=>/\b(?:a[l]?|alla|al[l]?e|all'|alle|ai|nell'|sull'|nel|nello|nella|nelle|nei|nel[l]?a|su[l]?|sulla|sullo|sulle|sui|in|dentro|sott'acqua|sfondo(?: in| di| con)?|ambientat[oaie](?: in)?|passa a)\s*(?:(?:un|uno|una|il|lo|la|i|gli|le)\s+)?$/.test(before);
  const nouns=/\b(?:due|tre|quattro|cinque|[2-5])\s*$/;
  const amount={due:2,tre:3,quattro:4,cinque:5};
  const flexColor=word=>({rossa:'rosso',rossi:'rosso',rosse:'rosso',verdi:'verde',nera:'nero',neri:'nero',nere:'nero',bianca:'bianco',bianchi:'bianco',bianche:'bianco',gialla:'giallo',gialli:'giallo',gialle:'giallo',azzurra:'azzurro',azzurri:'azzurro',azzurre:'azzurro',grigia:'grigio',grigi:'grigio',grigie:'grigio',marroni:'marrone',arancioni:'arancione',dorato:'oro',dorata:'oro'})[word]||word;
  const colorAt=text=>{const picked=text.match(/^\s*(?:(?:di colore|color)\s+)?([a-z]+)\b/)?.[1];const c=flexColor(picked);return colors[c]?c:null;};
  const actions={vola:'vol[ao]|volano|volante|volando',salta:'salt[ao]|saltano|saltando|rimbalza',corre:'corr[eoa]|corrono|correndo|in corsa',nuota:'nuot[ao]|nuotano|nuotando',dorme:'dorm[eio]|dormono|dormendo|addormentat[oa]',balla:'ball[ao]|ballano|ballando|danz[ae]',suona:'suon[ao]|suonano|suonando',legge:'legg[eo]|leggono|leggendo',pedala:'pedal[ao]|pedalano|pedalando',piange:'piang[eo]|piangono|piangendo',saluta:'salut[ao]|salutano|salutando'};
  const placement={sinistra:'a sinistra|sul lato sinistro',destra:'a destra|sul lato destro',centro:'al centro|in mezzo',dietro:'dietro|sullo sfondo',davanti:'davanti|in primo piano',sopra:'sopra|in alto',sotto:'sotto|in basso',accanto:'accanto|vicino',dentro:'dentro|dentro al|all interno'};
  function parse(prompt,previous=null,variant=0){
    const s=norm(prompt).replace(/[’‘]/g,"'").slice(0,800);
    const edit=previous&&/^(?:per favore[, ]*)?(?:aggiung|togli|rimuov|leva|lascia|cambia|fall[oa]|color|metti|spost|sostituisc|ora|stesso|stessa|rend|senza|piu|meno|fai|miglior)\w*/.test(s);
    const bgHits=makeHits(backdrop,s).filter(h=>!negative(prefix(s,h.start)));
    const venue=h=>situated(prefix(s,h.start)) &&
      (/\bsfondo(?: in| di| con)?\s*$/.test(prefix(s,h.start))||!/\b(?:dentro|sopra|sotto|dietro|davanti|accanto|vicino)\b[^,;.]{0,17}$/.test(prefix(s,h.start)));
    const selectedBg=bgHits.find(venue)||bgHits.find(h=>!defs.some(d=>d.name===h.name));
    const candidates=rankHits(defs.flatMap(d=>[...s.matchAll(d.re)].map(m=>({d,start:m.index,end:m.index+m[0].length}))));
    const accessoryContext=/(?:\bcon|\bporta|\bindossa|\btenendo|\bsenza|\btogli|\brimuovi|\bleva|\baggiungi|\bmetti)\s*(?:(?:il|lo|la|i|gli|le|una|un|uno)\s*)?$/;
    const acc=makeHits(props,s).filter(h=>/^con\b/.test(h.word)||accessoryContext.test(prefix(s,h.start).replace(/[,;]\s*$/, ''))||
      !candidates.some(m=>overlap(h,m))||
      // Carry a coordinated list of objects inside an explicit "con X e Y" phrase.
      /\bcon\b[^.;]{1,34}\be\s+(?:(?:il|lo|la|i|gli|le|una|un|uno)\s+)?$/.test(prefix(s,h.start)));
    const mentions=candidates.filter(m=>!(selectedBg&&overlap(m,selectedBg))&&!acc.some(x=>overlap(x,m)));
    const put=makeHits(placement,s), act=makeHits(actions,s), facial=makeHits(faces,s);
    let known=!!selectedBg||mentions.length>0;
    let subjects=[];
    const relative=[];
    const mentionIndex=new Map();
    for(let i=0;i<mentions.length;i++){
      const m=mentions[i], {d,start,end}=m;
      if(negative(prefix(s,start)))continue;
      const after=s.slice(end,mentions[i+1]?.start??s.length);
      const hue=colorAt(after);
      const to=put.find(h=>h.start>=end&&h.start<(mentions[i+1]?.start??s.length));
      const behavior=act.find(h=>h.start>=end&&h.start<(mentions[i+1]?.start??s.length));
      const preceding=prefix(s,start).match(nouns)?.[0].trim();
      const n=amount[preceding]||Number(preceding)||1;
      const propsHere=acc.filter(h=>h.start>=start&&h.start<(mentions[i+1]?.start??s.length)&&!negative(prefix(s,h.start))).map(h=>h.name);
      if(subjects.length<5)mentionIndex.set(i,subjects.length);
      const expression=facial.find(h=>h.start>=end&&h.start<(mentions[i+1]?.start??s.length))?.name;
      for(let j=0;j<n&&subjects.length<5;j++)subjects.push({name:d.name,type:d.type,color:colors[hue]||d.color,hue:hue||undefined,place:to?.name,action:behavior?.name,expression,props:propsHere});
      if(to&&mentions[i+1]&&/^(?:accanto|dietro|davanti|sopra|sotto|dentro|vicin)/.test(to.word))relative.push({from:i,to:i+1,subject:d.name,relation:to.name,target:mentions[i+1].d.name});
    }
    const wanted=acc.filter(h=>!negative(prefix(s,h.start))).map(h=>h.name);
    const remove=new Set(acc.filter(h=>negative(prefix(s,h.start))).map(h=>h.name));
    if(edit){
      const exclude=new Set(mentions.filter(x=>negative(prefix(s,x.start))).map(x=>x.d.name));
      const basis=previous.subjects.filter(x=>!exclude.has(x.name)).map(x=>({...x,props:(x.props??[]).filter(n=>!remove.has(n))}));
      const action=act[0]?.name;
      const where=put[0]?.name;
      const c=s.split(/[^a-z]+/).map(flexColor).find(n=>colors[n]);
      const targets=new Set(subjects.map(d=>d.name).filter(n=>basis.some(x=>x.name===n)));
      if(/\b(?:aggiungi|metti|inserisci)\b/.test(s)&&subjects.length) subjects=basis.concat(subjects).slice(0,5);
      else if(/\bsostituisci\b/.test(s)&&subjects.length>=2){
        const [from,to]=subjects;subjects=basis.map(d=>d.name===from.name?to:d);
      }else{
        subjects=basis.map((d,i)=>((targets.size?targets.has(d.name):i===0)?{...d,
          ...(c?{color:colors[c],hue:c}:{}),...(action?{action}:{}),...(where?{place:where}:{}),props:[...new Set(d.props.concat(wanted))]}:d));
      }
      known=true;
    }
    if(!known){const choice=['municipio','fungo','cactus','tazza'][variant%4];const {name,type,color}=defs.find(d=>d.name===choice);subjects=[{name,type,color,props:[]}];}
    return {subjects,background:selectedBg?.name||(edit?previous.background:null)||'parco',
      accessories:[...new Set((edit?previous.accessories:[]).concat(wanted))].filter(x=>!remove.has(x)).slice(0,8),
      relations:relative.length&&!edit?relative.filter(r=>mentionIndex.has(r.from)&&mentionIndex.has(r.to)).map(({from,to,...r})=>subjects.filter(d=>d.name===r.subject).length>1||subjects.filter(d=>d.name===r.target).length>1?({...r,sourceIndex:mentionIndex.get(from),targetIndex:mentionIndex.get(to)}):r):
        (edit?(previous.relations??[]).map(({sourceIndex,targetIndex,...r})=>r).filter(r=>subjects.some(d=>d.name===r.subject)&&subjects.some(d=>d.name===r.target)):[]),
      face:facial[0]?.name||(edit?previous.face:null)||'neutro',
      time:/\b(notte|notturn[oa]|buio)\b/.test(s)?'notte':(edit&&!/\b(giorno|luce|alba)\b/.test(s)?previous.time:'giorno'),
      note:known?'':fallback[variant%4],known};
  }
  const effortLabels={polished:'Sorprendentemente bello',childlike:'Infantile ma riconoscibile',sloppy:'Palesemente svogliato',scribble:'Scarabocchio indecente',blank:'Foglio bianco protocollato'};
  const rawEffort=random=>random<.10?'polished':random<.45?'childlike':random<.75?'sloppy':random<.90?'scribble':'blank';
  function createEffort(rng=Math.random,allowGag=()=>true){
    let rest=0,worseRest=0,last=null;
    return function next({improve=false,force=false}={}){
      let grade=rawEffort(rng()),sabotage=false;
      const allowed=allowGag();
      if(force||!allowed)grade='childlike';
      else if(improve){
        if(worseRest===0&&rest===0&&last!=='blank'&&rng()<.10){grade='scribble';sabotage=true;worseRest=5;}
        else grade='polished';
      }
      if(grade==='scribble'||grade==='blank'){
        if(rest>0)grade='childlike';else rest=6;
      }
      if(rest>0)rest--;
      if(worseRest>0&&!sabotage)worseRest--;
      last=grade;
      return {grade,sabotage};
    };
  }
  function draw(canvas,scene,style,quality,variant=0,stage=3,grade='childlike',composition=0){
    let subjectExpression;
    const c=canvas.getContext('2d'); if(!c) return false;
    c.setTransform(canvas.width/W,0,0,canvas.height/H,0,0); c.clearRect(0,0,W,H);
    c.lineJoin='round';c.lineCap='round';
    const mode=styles[style];
    const shade=(col)=>mode==='pencil'&&col!=='transparent'?'#eee8df':col;
    function path(d,fill=null,stroke=ink,weight=4){ const p=new Path2D(d); if(fill){c.fillStyle=shade(fill);c.fill(p);}if(stroke){c.lineWidth=weight;c.strokeStyle=stroke;c.stroke(p);} }
    function ellipse(x,y,rx,ry,fill=null,stroke=ink,weight=4){c.beginPath();c.ellipse(x,y,rx,ry,0,0,Math.PI*2);if(fill){c.fillStyle=shade(fill);c.fill();}if(stroke){c.lineWidth=weight;c.strokeStyle=stroke;c.stroke();}}
    const circ=(x,y,r,f,s=ink,w=4)=>ellipse(x,y,r,r,f,s,w);
    const rect=(x,y,w,h,f,s=ink)=>path('M'+x+' '+y+'h'+w+'v'+h+'h-'+w+'Z',f,s);
    const artLayers=(rows,col)=>{ for(const [fill,shape,stroke,weight] of rows??[])
      path(shape,fill==='@'?col:fill,stroke??ink,weight??3); };
    function bg(){
      const extra=sceneVectors.get(scene.background);
      if(extra){artLayers(extra.draw);if(scene.time==='notte'&&scene.background!=='luna'){c.save();c.globalAlpha=.22;rect(0,0,W,H,'#192351',null);c.restore();}return;}

      const night=scene.time==='notte'||scene.background==='spazio', water=['spiaggia','fondale'].includes(scene.background);
      const sky=scene.background==='spazio'?'#302658':scene.background==='fondale'?'#5889b0':night?'#44456f':mode==='neon'?'#261d47':'#bde6ec';
      const floor=scene.background==='deserto'?'#dfae68':water?'#e6c286':night?'#55547c':mode==='poster'?'#f5bc57':'#89c18a';
      rect(0,0,W,H,sky,null);
      if(!['aula','fondale'].includes(scene.background)){
        if(night) {for(let i=0;i<29;i++){let x=(i*93+31)%703,y=(i*63+17)%233; circ(x,y,i%3+1,'#faf0a2',null);}circ(586,92,42,'#e9d99d');circ(607,78,35,sky,null);}
        else {circ(590,103,37,'#ffcb5c');path('M42 110 Q41 87 70 87 Q82 61 108 88 Q137 80 144 106Z','#f8f2e7','#778fa0',3);path('M266 78 Q272 56 293 64 Q303 39 333 63 Q359 54 370 79Z','#f8f2e7','#778fa0',3);}
      }
      switch(scene.background){
        case 'montagne': path('M-10 325 L120 98 L254 282 L389 113 L568 311 L637 187 L740 302 L740 464 H-10Z','#9a9dc1');path('M78 173 L120 98 L162 168 L135 154 L119 170 L105 150Z M350 169 L389 113 L439 169 L409 159 L397 179 L380 157Z','#faf1de');break;
        case 'spiaggia': rect(0,218,720,246,'#7eb8ca',null);path('M0 338 Q150 283 349 335 T720 302V465H0Z',floor); for(let i=0;i<6;i++)path('M'+(33+i*106)+' '+(250+i%2*34)+'q16 12 33 0',null,'#f8f2d8',3);break;
        case 'fondale': path('M0 350Q200 311 380 354T720 338V464H0Z',floor);for(let i=0;i<18;i++) circ((43+i*113)%710,(34+i*67)%325,4+i%6,null,'#c1d9e3',2);for(let i=0;i<6;i++)path('M'+(20+i*137)+' 430q-20 -53 9 -114q10 40 14 114',null,'#4cb699',6);break;
        case 'città': for(let i=0;i<14;i++){const y=144+(i*53)%91;rect(i*54,y,49,330-y,i%2?'#aca4bd':'#909ebe');for(let j=y+15;j<304;j+=24){rect(11+i*54,j,8,9,'#eddb9b',null);rect(30+i*54,j,8,9,'#eddb9b',null);}}rect(0,332,720,132,'#ada3a2',null);for(let i=0;i<11;i++) path('M'+(i*68)+' 424h38',null,'#f2dfb6',4);break;
        case 'deserto': path('M0 310Q96 188 249 308Q455 171 720 265V464H0Z',floor);path('M0 405Q310 302 720 379',null,'#b48655',3);break;
        case 'bosco': path('M0 329Q200 245 392 319T720 285V464H0Z',floor);for(let i=0;i<14;i++){c.save();c.translate(i*58,184+(i*53)%69);c.scale(.66,.66);tree(i%2?'#66965a':'#588761');c.restore();}break;
        case 'aula': rect(0,0,W,H,'#e7d4a9',null);rect(0,347,W,117,'#b48e80',null);rect(50,56,170,114,'#a6d3e2');path('M135 57v111m-84 -58h169',null,'#77685f');rect(476,56,190,118,'#56866a');path('M501 112l29 2m4 0l38 -12m-48 38l54 3',null,'#f2efdc',3);break;
        case 'spazio': circ(106,122,50,'#ce89a7');ellipse(106,123,76,15,null,'#ffb77b',5);path('M0 384Q297 282 720 380V464H0Z','#7e6ea2');break;
        default: path('M0 319Q154 241 346 321Q550 241 720 326V464H0Z',floor);path('M0 400Q140 328 302 374T720 384V464H0Z','#79aa77',null);break;
      }
    }
    function tree(f){path('M-10 54L-8-10H11L17 54Z','#af7a51');path('M-67 13L-45-14H-58L-27-48H-41L-4-95L32-51H19L55-15H41L68 14Z',f);}
    function eyes(y=-22, delta=16){
      if((subjectExpression||scene.face)==='assonnato') path('M'+(-delta-5)+' '+y+'q5 5 10 0M'+(delta-5)+' '+y+'q5 5 10 0');
      else {circ(-delta,y,3,ink,null);circ(delta,y,3,ink,null);}
      if((subjectExpression||scene.face)==='sospettoso')path('M'+(-delta-9)+' '+(y-8)+'l16-4',null,ink,3);
      if((subjectExpression||scene.face)==='imbarazzato'){circ(-delta-8,y+7,5,'#e691aa',null);circ(delta+8,y+7,5,'#e691aa',null);}
      if((subjectExpression||scene.face)==='fiero')path('M'+(-delta-8)+' '+(y-8)+'q7-4 14 0m16 0q7-4 14 0',null,ink,3);
      if((subjectExpression||scene.face)==='arrabbiato') path('M'+(-delta-7)+' '+(y-10)+'l12 5m18 0l12 -5',null,ink,3);
      if((subjectExpression||scene.face)==='triste'||(subjectExpression||scene.face)==='arrabbiato') path('M-8 '+(y+18)+'Q0 '+(y+8)+' 8 '+(y+18));
      else if((subjectExpression||scene.face)==='stupito') ellipse(0,y+15,6,8,'#914f71');
      else if((subjectExpression||scene.face)==='neutro') path('M-6 '+(y+15)+'h12',null,ink,3);
      else path('M-8 '+(y+11)+'Q0 '+(y+23)+' 8 '+(y+11),null,ink,3);
    }
    function outfit(accessories,y,delta=16){
      for(const a of accessories){
        if(a==='cappello')path('M-46 '+(y-16)+'h92l-4 9H-42Z M-28 '+(y-16)+'l7-26 41 2 7 24Z','#9d699e');
        if(a==='corona')path('M-29 '+(y-14)+'l-6-29 17 12L0 '+(y-51)+'l15 19 18-12-5 30Z','#efbb4f');
        if(a==='occhiali'){circ(-delta,y+21,10,null);circ(delta,y+21,10,null);path('M-6 '+(y+21)+'h12');}
        if(a==='fiocco') path('M-16 '+(y+48)+'v20l16-10 16 11v-23L0 '+(y+58)+'Z','#db7296');
        if(a==='cravatta') path('M-6 '+(y+53)+'h12l-2 8 4 25-8 9-8-9 4-25Z','#7288c9');
        if(a==='sciarpa') path('M-30 '+(y+51)+'q24 8 58 0l5 13-21 4 8 25-10 4-16-30-28-3Z','#df8359');
      }
    }
    function animal(name,f,accessories=scene.accessories){
      switch(name){
        case 'gatto': case 'cane': case 'coniglio': case 'volpe': case 'orso': case 'riccio': case 'maiale': {
          path('M-38 39Q-66 37-48 10Q-42 2-36 11',null,ink,13);path('M-38 39Q-66 37-48 10Q-42 2-36 11',null,f,7);
          ellipse(0,18,42,38,f);ellipse(-24,43,17,10,f);ellipse(24,43,17,10,f);
          if(name==='gatto'||name==='volpe') {path('M-45-26L-47-66L-12-45L13-46L47-66L48-27Z',f);path('M-40-54l17 14-15 7m77-21L24-40l13 7','#ed98ad');}
          if(name==='coniglio'){ellipse(-19,-56,12,34,f);ellipse(19,-55,13,35,f);ellipse(-19,-59,5,21,'#e58eab',null);ellipse(19,-58,5,23,'#e58eab',null);}
          if(name==='orso'||name==='maiale'){circ(-34,-43,16,f);circ(34,-43,16,f);circ(-34,-44,7,'#df9f9f',null);circ(34,-44,7,'#df9f9f',null);}
          if(name==='riccio') path('M-49 14l-11-15 12-4-7-17 13 3-2-24 13 9 10-19 10 11 15-17 4 14 17-11v16l21-6-8 18 18 1-10 13 14 6-14 17Z',f);
          ellipse(0,-25,44,31,f);
          if(name==='cane'){ellipse(-37,-28,11,26,'#7f5a4d');ellipse(37,-28,11,26,'#7f5a4d');}
          if(name==='volpe')path('M-38-22Q-18 1 0-5Q17 1 38-22Q32 9 0 11Q-28 9-38-22','#fbefd7');
          eyes(-28);
          if(name==='maiale'){ellipse(0,-9,16,10,'#ed7899');circ(-5,-9,2,ink,null);circ(5,-9,2,ink,null);}
          else circ(0,-20,name==='cane'?5:3,ink,null);
          if(name==='gatto'||name==='volpe')path('M-53-15l29 3m-29 8l28-4m50-4l28-3m-25 8l27 4',null,ink,2);
          outfit(accessories,-51);
          break;
        }
        case 'rana': ellipse(0,17,48,32,f);ellipse(-32,41,20,10,f);ellipse(32,41,20,10,f);circ(-24,-27,22,f);circ(24,-27,22,f);ellipse(0,-10,48,29,f);circ(-24,-28,11,'#fcf2db');circ(24,-28,11,'#fcf2db');eyes(-29,24);outfit(accessories,-49,24);break;
        case 'pinguino':case 'civetta':case 'anatra':{
          ellipse(-23,48,16,8,'#ec9a52');ellipse(23,48,16,8,'#ec9a52');ellipse(0,8,42,52,f);ellipse(0,20,27,34,'#f4eddd',null);
          path('M-34-1q-25 9-18 39q19 1 23-25m64-14q27 13 16 35q-14 1-23-20',f);circ(0,-34,31,f);
          if(name==='civetta'){path('M-29-47l-3-19 20 9 24-1 20-8-4 19',f);circ(-15,-35,13,'#e5bf74');circ(15,-35,13,'#e5bf74');}
          if(name==='pinguino'){ellipse(-12,-37,12,15,'#f6efe3',null);ellipse(12,-37,12,15,'#f6efe3',null);}
          eyes(-37,12);path('M-11-27Q0-34 12-27L0-17Z','#e7a349');outfit(accessories,-59,12);break;
        }
        case 'ape': case 'farfalla':
          ellipse(-23,-20,25,24,name==='ape'?'#c2e6e9':f);ellipse(23,-20,25,24,name==='ape'?'#c2e6e9':f);
          if(name==='farfalla'){ellipse(-21,14,20,19,'#f3a5bf');ellipse(21,14,20,19,'#f3a5bf');circ(-27,-24,7,'#ffc460');circ(27,-24,7,'#ffc460');}
          ellipse(0,6,name==='ape'?34:12,23,name==='ape'?f:'#9876a6');if(name==='ape')path('M-13-14q-1 16-6 34M8-16q2 19-4 43',null,ink,7);
          circ(0,-16,16,'#e5a078');path('M-10-29q-15-23-21-19m41 19q13-20 21-19',null,ink,3);eyes(-18,6);break;
        case 'pesce': case 'balena':
          path('M35 10q30-42 42-38l-8 27 9 25Q57 20 44 14Z',f);
          ellipse(-9,2,55,name==='balena'?31:25,f);path('M-9 5q7 31 31 21L11 7',f);circ(-36,-6,9,'#f6eddc');circ(-38,-6,3,ink,null);path('M-51 9q13 13 25 4',null,ink,3);
          if(name==='balena')path('M-31-31q0-24 17-26m-17 26q-10-17-25-16m25 16q14-13 22-4',null,'#83bedc',5);
          else path('M7-18L23-38L32-16Z',f);break;
        case 'polpo':
          for(let i=0;i<8;i++){const x=-30+i*8;path('M'+x+' 8q'+(x*.5)+' 39 '+(x*.85)+' 37q'+(x*.25)+' -7 0 -18',null,ink,13);path('M'+x+' 8q'+(x*.5)+' 39 '+(x*.85)+' 37q'+(x*.25)+' -7 0 -18',null,f,8);}ellipse(0,-14,41,39,f);eyes(-18);outfit(accessories,-46);break;
        case 'lumaca':
          path('M-62 26q19-15 48-9q29 1 42-18q4-18 20-14q15 3 12 19q-5 31-42 33h-80Z','#b1ac60');
          circ(-16,1,29,f);path('M-36 3q4-28 28-17q18 10 4 27q-11 10-18-3',null,ink,3);path('M38-14l-3-15m14 14l11-18',null,ink,3);circ(35,-30,4,'#e9dfa0');circ(60,-33,4,'#e9dfa0');break;
        case 'dinosauro':
          path('M-69 20q26 0 34-28q8-30 27-31q20-33 47-27q23 3 20 26q-4 18-41 16l-2 20q-1 28-12 30l-1 19h-21l1-20-15-7-8 15H-58l5-23q-12 0-16 10Z',f);
          path('M-30-24l-12-14 16-4-6-17 18 3 2-17 15 11','#8da655');circ(32,-48,4,ink,null);path('M41-35l15-3m-42 9l8 14 13-3',null,ink,3);break;
      }
    }
    function person(name,f,accessories=scene.accessories){
      const robot=name==='robot', spacesuit=name==='astronauta';
      path('M-27 21l-10 29h24l10-25m27-4l10 29H11L2 25',robot?'#8497ab':'#65738e');
      path('M-22-17q-21 6-28 35l12 7 17-25m44-17q20 6 26 35l-11 8-17-25',spacesuit?'#f3eee1':f);
      path('M-27-20l54-2 4 51h-63Z',robot?'#9db3bd':spacesuit?'#f3e8cd':name==='cuoco'?'#f1e4d1':'#9a82aa');
      if(robot){rect(-30,-67,60,46,f);path('M0-67v-15',null,ink,3);circ(0,-84,5,'#e08282');rect(-19,-8,39,19,'#9ccab9');}
      else {circ(0,-47,30,spacesuit?'#e8e4d7':f);if(spacesuit){ellipse(0,-49,21,16,'#81a9bd');rect(-20,-6,38,19,'#c0c6c6');}else path('M-26-52q4-29 23-27q23-1 29 25q-21-3-33-12q-4 13-19 14','#675263');}
      if(name==='cuoco')path('M-23-67v-17q-12-12 1-17q8-8 18 0q11-12 21-1q18 2 10 16l-6 3-1 15Z','#f5eede');
      if(name==='impiegato'){path('M-13-18L0-4l14-15M-3-12h6l6 23-8 9-8-9Z','#cf775f');rect(13,0,11,8,'#eed298');}
      eyes(-47,12);outfit(accessories,-69,12);
    }
    function building(name,f){
      rect(-63,47,126,6,'#a48378');
      if(name==='castello'){rect(-61,-41,122,88,f);rect(-70,-58,33,105,f);rect(37,-58,33,105,f);path('M-73-58V-74h10v9h8v-9h10v9h9v-9h5v16m65 0V-74h10v9h8v-9h10v9h9v-9h5v16',f);path('M-18 47v-34Q0-12 18 13v34Z','#897867');}
      if(name==='casa'){rect(-50,-32,102,79,f);path('M-64-31L-3-80L68-31Z','#bb6d70');rect(-11,7,23,40,'#8e775e');rect(-38,-19,20,23,'#afcede');rect(24,-19,18,22,'#afcede');}
      if(name==='municipio'){rect(-64,-39,128,86,f);path('M-74-39L0-73L74-39Z','#b58f85');for(let i=0;i<4;i++)rect(-54+i*33,-34,9,65,'#efddbd');rect(-15,3,30,44,'#987663');rect(-68,31,137,16,f);circ(0,-50,8,'#f4dc8c');}
      if(name==='faro'){path('M-34 47L-21-52H21l12 99Z','#f3e4d7');path('M-28 0L25-20l5 19-61 22Z',f);rect(-25,-75,50,24,'#edc863');path('M-32-75L0-95L32-75Z',f);path('M-30-61l-37-15M30-61l37-15',null,'#e6b55d',4);rect(-8,24,16,23,'#8d7773');}
    }
    function vehicle(name,f){
      const wheel=(x,y,r)=>{circ(x,y,r,'#535369');circ(x,y,r*.45,'#e4d3b1');};
      if(name==='automobile'){path('M-67 31v-29l21-8 13-23h50L44-7l20 6 4 31Z',f);path('M-39-5l11-16h40L32-5Z','#abd8e2');wheel(-39,30,14);wheel(42,30,14);rect(52,5,12,9,'#f9d684');}
      if(name==='treno'){path('M-69 30V-31h51V-3h57v-20h16v33l18 13v7Z',f);rect(-57,-20,24,17,'#b7d3de');rect(24,-14,13,12,'#ba8170');wheel(-47,33,13);wheel(-12,33,13);wheel(23,33,13);wheel(57,33,10);path('M45-36q17-1 7-15q21 5 14-14',null,'#8a8997',5);}
      if(name==='bicicletta'){circ(-43,21,23,null);circ(43,21,23,null);path('M-44 21l20-42 46 2L5 22h-49L-8-13m51 34l-22-59-11-1M-35-22h24',null,f,6);circ(5,22,6,'#9392a3');}
      if(name==='razzo'){path('M-17 31Q-52 35-30 5l13-17m34 43q34 4 14-26L16-13',f);path('M-17 31Q-45-17 0-75Q44-17 17 31Z','#f3e6dc');path('M-16-49Q0-83 16-49Z',f);circ(0,-28,12,'#9ec9db');path('M-14 36Q-5 61 0 65q10-14 15-29Z','#f8bb55');}
      if(name==='barca'){path('M-67 19H66L45 44H-45Z',f);path('M-8 18v-83l-47 73H-8m5-62L50 9H-3Z','#f5e4d3');path('M-8-65L17-57-8-50',f);}
      if(name==='aereo'){path('M-71 4L-42-4l-11-21h13l20 17 27-3L-2-48l16-2 32 36Q71-17 75-6Q78 8 47 15L18 43H3l12-25-43 1-20 13-13 1 13-16-20-4Z',f);for(let i=0;i<4;i++)circ(6+i*13,1,3,'#e7e4dc',null);}
    }
    function item(name,f){
      switch(name){
        case 'computer':rect(-49,-54,98,63,f);rect(-39,-45,78,44,'#7a92a4');path('M-46 9L-70 39H70L49 9Z','#a7a5b6');path('M-45 21h90m-82 7h72M-27-27l9 8-9 8m16 0h19',null,ink,3);break;
        case 'telefono':path('M-28-54Q-28-62-18-62h37q9 0 9 10v87q0 10-10 10h-38q-8 0-8-9Z',f);rect(-22,-45,44,72,'#b5dce0');circ(0,36,3,'#e3cfb6');path('M-10-55h20m-23 42l6 6 18-19',null,'#627e92',3);break;
        case 'tazza':ellipse(0,38,57,9,'#e5ccb8');ellipse(37,4,21,16,f);ellipse(37,4,11,7,'#e8d3ad');path('M-40-14h74L25 31q-33 15-56 0Z',f);ellipse(-3,-14,37,11,'#936257');path('M-17-31q-15-14-2-23m15 19q15-9 5-24m15 26q-9-13 5-19',null,'#e8e4ce',4);break;
        case 'pizza': ellipse(0,1,63,38,'#da9b59');ellipse(0,1,53,30,f,'#b56c5a',4);for(const [x,y] of [[-30,-6],[13,-16],[33,8],[-1,11],[-20,18]]){circ(x,y,7,'#d47b64');circ(x+3,y-2,2,'#f2aa80',null);}path('M-13-11q0-7 10-10m23 29q9 8 11 0',null,'#6fae70',4);break;
        case 'libro':path('M0-21Q-32-44-65-32v64q38-9 65 9q37-15 65-10v-64q-39-9-65 12Z',f);path('M0-21v57m-52-54q21-2 40 11m-40 4q21-2 40 10m64-24q-21-2-40 11m40 5q-21-2-40 10',null,ink,3);break;
        case 'ombrello':path('M-64 4Q-56-50 0-50Q52-48 65 4Q50-11 31 4Q16-9 0 4Q-16-9-32 4Q-50-8-64 4Z',f);path('M0-60v110q0 15-16 15q-10-1-10-13m-5-49q8-43 31-51q26 11 31 51',null,ink,4);break;
        case 'cartello':rect(-6,-19,12,65,'#9c745a');path('M-54-61L55-65L60 2L-58 7Z',f);path('M-35-28q11-14 23 0m18-8l28-1m-45 19h48',null,ink,4);break;
        case 'gelato':path('M-26-10h52L3 57Z','#d4a16b');circ(-8,-28,24,f);circ(11,-36,23,'#f0c797');path('M-19 11l31 15m-25-5l31-19',null,'#a87d59',3);break;
        case 'gomitolo':ellipse(0,7,49,35,f);path('M-43-6q37-19 79 4m-80 17q41-17 86-1m-66-36q23 20 27 63m-16-63q24 21 29 60m12-2q14 22 36 14q18-7 6-15',null,'#886878',3);break;
        case 'lampione':path('M-6 51V-52q0-16 12-16h31m-54 119h26',null,f,9);path('M21-64h28l11 15H9Z','#efd088');path('M14-36L0-23m47-12l13 15',null,'#e7c56e',4);break;
      }
    }
    function vegetation(name,f){
      if(name==='albero'){tree(f);return;}
      if(name==='fungo'){path('M-13-12h26L25 44q-27 15-55-1Z','#f2dcb2');path('M-59-7q13-49 53-51q51-2 64 51q-38 19-117 0Z',f);for(const [x,y,r] of [[-30,-18,8],[6,-37,8],[27,-19,10]])circ(x,y,r,'#f7e6c8',null);return;}
      if(name==='fiore'){path('M0 45V-22m-1 51q-10-18-28-11q5 15 28 11m2 2q12-20 27-14q-3 15-27 14','#7bb572',ink,3);for(let i=0;i<7;i++){const a=i*6.28/7;circleAt(a,24);}function circleAt(a,d){circ(Math.cos(a)*d,-31+Math.sin(a)*d,14,f);}circ(0,-31,17,'#e5bd63');return;}
      if(name==='cactus'){path('M-14 29V6q-36 3-36-30v-10q0-12 11-12t10 13v7q0 15 15 10v-41q0-14 14-14t14 14v29q15 5 16-11v-6q0-12 11-12t10 13v11q0 27-37 27v25Z',f);path('M-34 27h66l-10 26h-45Z','#b57f67');path('M-3-55l-5 7m7 13l-6 5m10 11l-7 4m7 12l-6 7m42-32l-7 6m-74-4l7 6',null,'#e0d095',3);return;}
      if(name==='vulcano'){path('M-72 49L-31 13l16-52h37l18 49 36 39Z',f);path('M-14-38l37-1 11 31-16-9-10 7-11-14-11 16-10-6Z','#ec8b60');path('M-13-57q-15-17 4-22q-5-14 10-14q-1-18 15-20',null,'#ad8ca0',6);return;}
      if(name==='sole'){for(let i=0;i<12;i++){const a=i*Math.PI/6;path('M'+(Math.cos(a)*44)+' '+(Math.sin(a)*44-5)+'L'+(Math.cos(a)*56)+' '+(Math.sin(a)*56-5),null,'#d8915d',4);}circ(0,-5,37,f);eyes(-10,14);return;}
      path('M23-45Q-25-63-45-23Q-57 23-16 39Q17 49 41 19Q-2 28-10-5Q-13-28 23-45Z',f);
    }
    if(grade==='blank'){
      rect(0,0,W,H,'#fffaf1',null);
      if(stage>=3){rect(483,375,206,62,null,'#a8808b');c.fillStyle='#77556c';c.font='bold 15px system-ui';c.fillText('PROTOCOLLO DEL NULLA',498,399);c.font='italic 15px system-ui';c.fillText('GeremIA · prot. '+String((variant*103+17)%997).padStart(3,'0'),498,423);}
      return true;
    }
    if(stage>=1) bg();
    else rect(0,0,W,H,'#f5ecd9',null);
    if(stage>=2){
      const n=scene.subjects.length;
      const layout=scene.subjects.map((d,i)=>{
        const natural=(i+1)*W/(n+1), place=d.place;
        const x=place==='sinistra'?Math.min(natural,W*.27):place==='destra'?Math.max(natural,W*.73):place==='centro'?W*.5:natural;
        const y=place==='sopra'?195:place==='sotto'?364:place==='dietro'?256:place==='davanti'?340:309;
        return {d,x,y};
      });
      const relative=(scene.relations??[]);
      for(const r of relative){
        const item=layout[r.sourceIndex]??layout.find(o=>o.d.name===r.subject),target=layout[r.targetIndex]??layout.find(o=>o.d.name===r.target&&o!==item);
        if(!item||!target)continue;
        if(r.relation==='sopra'||r.relation==='sotto'){item.x=target.x;item.y=target.y+(r.relation==='sopra'?-135:70);}
        if(r.relation==='dentro'){item.x=target.x;item.y=target.y+13;}
        if(r.relation==='dietro'||r.relation==='davanti'){
          const delta=item.x<=target.x?-1:1;
          item.x=Math.max(95,Math.min(W-95,target.x+delta*(r.relation==='dietro'?77:72)));
          item.y=target.y+(r.relation==='dietro'?-59:32);
        }
        if(r.relation==='accanto'){item.x=Math.max(100,Math.min(W-100,target.x+(item.x<target.x?-150:150)));item.y=target.y;}
      }
      layout.sort((a,b)=>{
        const tier=x=>x.d.place==='dietro'?-1:x.d.place==='davanti'?1:0;
        return (tier(a)-tier(b))||a.y-b.y;
      });
      for(let i=0;i<n;i++){
        const {d,x,y:y0}=layout[i];
        subjectExpression=d.expression??(n>1&&scene.subjects.some(x=>x.expression)?'neutro':undefined);
        const high=['vola','salta'].includes(d.action)||['aereo','razzo','ape','farfalla','libellula','ufo','elicottero','aquilone','dron[e]','drone'].includes(d.name);
        const y=Math.max(99,y0-(high&&d.place!=='sopra'?80:0)+(i%2)*18);
        let scale=(n===1?2:n===2?1.64:n===3?1.29:n===4?1.02:.87)+((variant+i)%3)*.035;
        if(d.place==='dentro'||d.place==='dietro')scale*=.68;
        if(d.place==='davanti')scale*=1.08;
        if(grade==='sloppy')scale*=.8;
        // Inline regeneration can reframe the same technical scene without
        // changing choices such as location, colour, pose or relationships.
        const framing=[{dx:0,dy:0,scale:1},{dx:34,dy:-12,scale:.91},{dx:-31,dy:4,scale:.93},{dx:9,dy:-18,scale:1.04}][composition]??{dx:0,dy:0,scale:1};
        const safeX=Math.max(84,Math.min(W-84,x+framing.dx));
        scale*=framing.scale;
        c.save();c.translate((composition?safeX:x)+(grade==='sloppy'?23:0),y+framing.dy);
        c.rotate((grade==='scribble'?.23:((variant*13+i*19)%9-4)*Math.PI/180)+(d.action==='dorme'?.18:0));c.scale(scale,scale);
        if(stage>=3)ellipse(0,50,51,8,'#52426040',null);
        const editorScene=scene.accessories;
        const use=Array.isArray(d.props)&&d.props.length?d.props:(n===1?editorScene:[]);
        const painter={animal,person,building,vehicle,object:item,nature:vegetation}[d.type];
        if(d.type==='vector')artLayers(vectors.get(d.name)?.draw,d.color);
        else if(painter){
          // Keep the existing painter vocabulary; apply only props that belong to this subject.
          painter(d.name,d.color,use);
        }
        if(!['animal','person'].includes(d.type)&&use.length)outfit(use,-58);
        let count=0;for(const prop of use){
          const asset=accessoryVectors.get(prop);if(!asset||count>=4)continue;
          c.save();c.translate(-66+(count%2)*132,35+Math.floor(count/2)*28);c.scale(.48,.48);artLayers(asset.draw);c.restore();count++;
        }
        if(grade==='scribble'){
          path('M-71 49l120-99-47 99 42-49-91 43 118-23-40 24',null,'#ad698c',3);
        } else if(d.action){
          const paths={vola:'M-82-9q15 0 23-5m-23 16 15-2',salta:'M-29 54l-14 10m35-8-5 12m29-14 8 11',corre:'M-76 21h23m-28 9h20',nuota:'M-76 41q9-8 18 0t18 0t18 0t18 0t18 0t18 0t18 0',dorme:'M43-68h15l-15 13h16m5-25h10l-10 9h10',balla:'M-60-45v-20l15-3v20m94-6v-16l13-3',suona:'M57-32v-26l17-4v18',legge:'M-18 25q9-6 18 2q9-8 17-2v18q-8-5-17 1q-9-6-18-1Z',pedala:'M-59 32q11 13 23 0m70 0q11 13 23 0',piange:'M-20-10l-5 10 5 4 5-4Z',saluta:'M40-33l17-19m-4 23 12-10'};
          if(paths[d.action])path(paths[d.action],null,'#735d84',3);
        }
        c.restore();
      }
    }
    if(stage>=3){
      const detail=grade==='polished'?2:grade==='sloppy'||grade==='scribble'?0:qualities.indexOf(quality);
      if(grade==='polished'){
        const g=c.createLinearGradient(0,0,W,H);g.addColorStop(0,'#ffe9b349');g.addColorStop(.52,'#00000000');g.addColorStop(1,'#482b6340');
        c.fillStyle=g;c.fillRect(0,0,W,H);
        for(let i=0;i<19;i++){const x=(variant*17+i*83)%W,y=(i*67+25)%H;circ(x,y,1+i%3,'#fff2bbaf',null);}
      }

      if(detail>=1){
        c.save();c.globalAlpha=.18;
        for(let i=0;i<(detail===2?135:55);i++){const x=(variant*17+i*167)%W, y=(i*113+39)%H;path('M'+x+' '+y+'l'+(3+i%3)+' -1',null,i%2?'#faf0dc':ink,1);}
        c.restore();
      }
      if(mode==='neon') {c.save();c.globalCompositeOperation='screen';c.globalAlpha=.25; rect(0,0,W,H,'#3b0949',null); c.restore();}
      if(mode==='poster') {rect(18,13,240,40,'#f2bd61');c.font='bold 20px system-ui';c.fillStyle=ink;c.fillText('DISEGNO GIÀ TIMBRATO',31,40);}
      if(mode==='pencil') {for(let i=0;i<25;i++)path('M'+(43+i*27)+' 438l15 -19',null,'#a099a0',1);}
      rect(6,6,W-12,H-12,null,'#42365288');c.font='italic 16px system-ui';c.fillStyle=ink;c.textAlign='right';c.fillText('G.  •  prot. '+String((variant*103+17)%997).padStart(3,'0'),W-19,H-17);c.textAlign='start';
    }
    return true;
  }
  function labelScene(scene){
    const labels=scene.subjects.map(d=>d.name+(d.expression?' '+d.expression:'')+(d.hue?' ('+d.hue+')':'')+(d.action?' '+d.action:''));
    return [labels.length?labels.join(', '):'nessun soggetto',scene.background,scene.time,scene.face!=='neutro'&&scene.face,scene.accessories.join(', ')].filter(Boolean).join(' · ');
  }
  let active=null, activePolicy=null, gate=()=>true, serial=0;
  function open(input={}){
    const {prompt='',onComplete,onClose,allowGag=()=>true}=typeof input==='string'?{prompt:input}:input;
    const doc=host.document;if(!doc) return null;
    if(active) active.gerArtClose();
    gate=allowGag;
    activePolicy??=createEffort(()=>Math.random(),()=>gate());
    const previousFocus=doc.activeElement;
    const dialog=doc.createElement('dialog');dialog.className='ger-art';
    dialog.setAttribute('aria-labelledby','ger-art-title');
    dialog.innerHTML='<header><div><span class="ger-art-kicker">LABORATORIO LOCALE</span><h2 id="ger-art-title">Ufficio imbrattamento</h2></div><button type="button" class="ger-art-close" aria-label="Chiudi generatore">×</button></header>'+
      '<form><label class="ger-art-query">Descrivi il disegno<input type="text" maxlength="400" placeholder="Un gatto blu con gli occhiali nello spazio"></label>'+
      '<div class="ger-art-options"><label>Stile<select name="style"></select></label><label>Qualità simulata<select name="quality"></select></label></div>'+
      '<div class="ger-art-controls"><button type="submit">Disegna</button><button type="button" class="ger-art-edit" disabled>Modifica il disegno</button><button type="button" class="ger-art-retry" disabled>Ridisegna</button><button type="button" class="ger-art-improve" disabled>Ridisegna meglio</button></div></form>'+
      '<p class="ger-art-status" role="status" aria-live="polite">Nessun servizio esterno: qui si disegna a mano, più o meno.</p>'+
      '<figure hidden><canvas width="720" height="464" role="img"></canvas><figcaption></figcaption></figure>'+
      '<button class="ger-art-download" hidden type="button">Scarica PNG</button>';
    const get=s=>dialog.querySelector(s), field=get('input'), styleField=get('[name=style]'), qualityField=get('[name=quality]'),
      status=get('.ger-art-status'), retry=get('.ger-art-retry'), improve=get('.ger-art-improve'), edit=get('.ger-art-edit'), download=get('.ger-art-download'),
      fig=get('figure'), canvas=get('canvas'), caption=get('figcaption');
    for(const [sel,labels] of [[styleField,Object.keys(styles)],[qualityField,qualities]]) for(const name of labels){const opt=doc.createElement('option');opt.textContent=name;sel.append(opt);}
    qualityField.selectedIndex=1;
    let variant=serial++,scene=null,timers=[],token=0,ready=false,links=new Set();
    function stop(){token++;for(const t of timers)host.clearTimeout(t);timers=[];}
    function clear(){
      if(active!==dialog)return;
      stop();for(const url of links)host.URL.revokeObjectURL(url);links.clear();
      active=null;dialog.remove();
      if(previousFocus?.isConnected)previousFocus.focus();
      onClose?.();
    }
    function run(mode){
      const value=field.value.trim();
      if(mode==='retry'||mode==='improve'){if(!scene)return;variant++;if(!scene.known) scene=parse('',null,variant);}
      else {if(!value){status.textContent='Scrivi qualcosa. Anche «gatto» è un progetto esecutivo.';field.focus();return;}
        if(mode==='edit'&&scene){
          // An edit button with no change verb is still contextual if it specifies an accessory or background.
          const prefix=/^(?:aggiung|togli|rimuov|lascia|cambia|fall[oa]|color|metti|sostituisc|ora|stesso|stessa|rend|senza|piu|meno)/.test(norm(value))?'':'ora ';
          scene=parse(prefix+value,scene,variant);
        } else scene=parse(value,null,variant);
      }
      stop();const current=token;ready=false;retry.disabled=edit.disabled=improve.disabled=download.disabled=true;fig.hidden=false;download.hidden=true;
      const style=styleField.value,quality=qualityField.value,description=labelScene(scene);
      const effort=activePolicy({improve:mode==='improve',force:mode==='edit'});
      caption.textContent=description;canvas.setAttribute('aria-label','Disegno di GeremIA: '+description);
      const messages=['Foglio protocollato…','Metto giù due forme…','Aggiungo i soggetti. Non chiedermi l’anatomia…','Fatto. Il mio talento ha già chiesto ferie.'];
      const stage=(i)=>{
        if(active!==dialog||current!==token)return;
        try{
          if(!draw(canvas,scene,style,quality,variant,i,effort.grade))throw Error('Canvas non disponibile');
          status.textContent=i<3?messages[i]:effort.sabotage?'Ti ho migliorato il silenzio tra una linea e l’altra.':scene.note||effortLabels[effort.grade]+'. '+({polished:'Ho fatto uno straordinario per sbaglio.',childlike:'Il mio talento ha già chiesto ferie.',sloppy:'Ho lasciato il dettaglio nell’altra pratica.',scribble:'La matita ha scioperato a metà.',blank:'Non ho disegnato niente, però ho timbrato tutto.'})[effort.grade];
          if(i===3){ready=true;retry.disabled=edit.disabled=improve.disabled=download.disabled=false;download.hidden=false;
            onComplete?.({scene:description,recognized:scene.known,style,quality,effort:effort.grade});
          }
        }catch(e){if(i===3&&ready) return; stop();status.textContent='Questo browser mi ha sequestrato i pennarelli. Il disegno non è pronto.';edit.disabled=retry.disabled=false;}
      };
      const reduced=host.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
      if(reduced)stage(3);
      else {stage(0);for(let i=1;i<=3;i++)timers.push(host.setTimeout(()=>stage(i),i*180));}
    }
    get('form').addEventListener('submit',e=>{e.preventDefault();run('new');});
    retry.onclick=()=>run('retry');edit.onclick=()=>run('edit');improve.onclick=()=>run('improve');
    get('.ger-art-close').onclick=()=>dialog.close();
    download.onclick=()=>{
      if(!ready||!canvas.toBlob)return;
      const current=token;
      canvas.toBlob(blob=>{
        if(!blob || active!==dialog || current!==token)return;
        const url=host.URL.createObjectURL(blob);links.add(url);
        const a=doc.createElement('a');a.href=url;a.download='geremia-disegno.png';dialog.append(a);a.click();a.remove();
        host.setTimeout(()=>{if(links.delete(url))host.URL.revokeObjectURL(url);},2000);
      },'image/png');
    };
    dialog.gerArtClose=()=>{ if(dialog.open)dialog.close();clear(); };
    dialog.addEventListener('close',clear,{once:true});
    doc.body.append(dialog);active=dialog;
    if(!('showModal' in dialog)){
      dialog.setAttribute('open','');dialog.setAttribute('role','dialog');
      dialog.close=()=>clear();
      dialog.addEventListener('keydown',e=>{if(e.key==='Escape')clear();});
    }else dialog.showModal();
    field.value=String(prompt).slice(0,400);field.focus();
    if(field.value.trim())run('new');
    return dialog;
  }
  function isImageRequest(s){
    return /\b(?:disegn(?:a|ami)|illustr(?:a|ami|are)|schizz(?:a|ami))\b|\b(?:crea(?:mi)?|genera(?:mi)?|fammi|vorrei|voglio|mi fai|mi faresti)\s+(?:\w+\s+){0,3}(?:immagin[ei]|illustrazion[ei]|disegn[oi]|ritratt[oi]|schizz[oi])\b/.test(norm(s));
  }
  const api=Object.freeze({open,parse,draw,isImageRequest,createEffort,rawEffort,assets:defs.length,backgrounds:Object.keys(backdrop).length,accessories:Object.keys(props).length,inventory:()=>({subjects:defs.map(d=>d.name),backgrounds:Object.keys(backdrop),accessories:Object.keys(props)})});
  if(typeof module!=='undefined'&&module.exports)module.exports=api;
  else host.GeremiaArt=api;
})(typeof window==='undefined'?globalThis:window);
