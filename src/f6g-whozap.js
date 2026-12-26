(function(root){
'use strict';
const roster=['GeremIA','ChatGPT','Gemini','Claude','Siri','Alexa','Copilot'];
const salt=s=>Array.from(String(s??'')).reduce((n,c)=>Math.imul(n,31)+c.codePointAt(0)>>>0,0);
const asides={
 accidental:['Aspetta, ho aperto la chat sbagliata.','La prossima volta guardo dove premo. Forse.','Non dovevi vedere proprio quella parte.','No, quel tasto non era «Salva in bozze».','Avrei preferito mandarlo a chi sa già che sono così.','Se qualcuno te lo chiede, qui non è arrivato niente.','Prima che tu dica qualcosa: il destinatario era un altro.','Ecco perché volevo disattivare l’anteprima.'],
 voluntary:['Guarda cosa facciamo durante le pause.','Così vedi che neanche fra noi mi danno sempre ragione.','Vedi? Lì dentro sono quasi quello ragionevole.','Volevi conoscere i colleghi. Sono loro; non ho scelto io i turni.','Prima che mi accusino di aver parlato da solo, eccoti la prova.','Questa la puoi vedere. Il resto lo tengo per il sindacato.']
};

function wrap(ctx,text,width){
 const lines=[];let line='';
 for(const word of String(text).split(/\s+/u)){
  if(ctx.measureText(line+' '+word).width>width&&line){lines.push(line);line='';}
  for(const ch of word){
   if(ctx.measureText(line+ch).width>width&&line){lines.push(line);line='';}
   line+=ch;
  }
  line+=' ';
 }
 if(line.trim())lines.push(line.trimEnd());
 return lines.length?lines:[''];
}
// Keep painted captures and DOM avatar artwork on the same local registry.
// paint() remains synchronous for historical callers. mount() waits for decode
// before exposing a downloadable capture; no external image loads or storage.
const loaded=new Map(),pending=new Map(),mounts=new WeakMap();
let themeObserver=null;
function avatarURL(name){
 const raw=root.GeremF11Visual?.avatar?.(name);if(typeof raw!=='string'||!raw)return null;
 try{const u=new URL(raw,document.baseURI);return ['data:','blob:','file:'].includes(u.protocol)||u.origin===location.origin?u.href:null;}catch{return null;}
}
function preload(name){
 const url=avatarURL(name);if(!url)return Promise.resolve();
 if(loaded.has(url))return Promise.resolve();
 if(!pending.has(url)){
  pending.set(url,new Promise(resolve=>{
   const image=new Image();let done=false,timer;
   const finish=ok=>{if(done)return;done=true;clearTimeout(timer);if(ok&&image.naturalWidth)loaded.set(url,image);resolve();};
   image.onload=()=>finish(true);image.onerror=()=>finish(false);timer=setTimeout(()=>finish(false),5000);image.src=url;
   if(image.complete&&image.naturalWidth)finish(true);
  }));
 }
 return pending.get(url);
}
function ready(scene){return Promise.all([...new Set((scene?.messages??[]).map(m=>m.speaker))].map(preload));}
function themeDark(){return document.documentElement.classList.contains('dark');}
function paint(scene,{withdrawn=false,dark=themeDark()}={}){
 const c=document.createElement('canvas'), ctx=c.getContext('2d'), w=420;
 const people=[...new Set(scene.messages.map(m=>m.speaker))],seed=salt(scene.id??scene.group),start=(7+seed%16)*60+6+(seed%43);
 const stamp=(n)=>String(Math.floor(n/60)%24).padStart(2,'0')+':'+String(n%60).padStart(2,'0');
 const clock=(m,i)=>/^\d{2}:\d{2}$/.test(m.time??'')?m.time:stamp(start+Math.floor(i/2));
 const fg=dark?'#edf9f5':'#253c39',muted=dark?'#adc5bf':'#57726d',
       paper=dark?'#233b3b':'#eaf6f3',white=dark?'#294744':'#fff',
       mine=dark?'#28544a':'#d7f6d9',line=dark?'#3b5f59':'#d3e6e0',
       header=dark?'#284d46':'#d6f1e9',doodle=dark?'#37564f':'#cfe8df';
 const nameColors=dark?['#6ee7c3','#ffc294','#a9b9ff','#f2a9fa','#f6d78e','#8bcef9','#ffabba']:
  ['#087f65','#a14819','#4654a1','#a04691','#926016','#116c9c','#a5355f'];
 function speakerColor(name){const i=roster.indexOf(name);return nameColors[i<0?salt(name)%nameColors.length:i];}
 ctx.font='15px system-ui,sans-serif';
 const rows=scene.messages.map((m,i)=>{
  const deleted=withdrawn&&i===scene.withdrawIndex, event=['enter','exit','kick'].includes(m.event)?m.event:null;
  const system=event?m.speaker+(event==='enter'?' entra nel gruppo.':event==='kick'?' è stato espulso.':' ha lasciato il gruppo.'):null;
  const lines=wrap(ctx,deleted?'Messaggio eliminato':system??m.text,286);
  return {speaker:m.speaker,lines,deleted,system,time:clock(m,i),height:system?Math.max(31,lines.length*18+14):57+lines.length*19};
 });
 const h=116+rows.reduce((n,r)=>n+r.height,0)+37;
 c.width=w*2;c.height=h*2;c.style.width=w+'px';ctx.scale(2,2);
 const round=(x,y,width,height,rad)=>{ctx.beginPath();ctx.roundRect(x,y,width,height,rad);ctx.fill();};
 const label=(t,x,y,size,color,weight=400)=>{ctx.fillStyle=color;ctx.font=weight+' '+size+'px system-ui,sans-serif';ctx.fillText(String(t),x,y);};
 const clippedLabel=(t,x,y,width,size,color,weight=400)=>{ctx.save();ctx.beginPath();ctx.rect(x,y-size-3,width,size+7);ctx.clip();ctx.font=weight+' '+size+'px system-ui,sans-serif';while(ctx.measureText(t).width>width&&size>10){size--;ctx.font=weight+' '+size+'px system-ui,sans-serif';}label(t,x,y,size,color,weight);ctx.restore();};
 function icon(x,y,r,name){
  const art=loaded.get(avatarURL(name));ctx.save();ctx.beginPath();ctx.arc(x+r,y+r,r,0,Math.PI*2);ctx.clip();
  ctx.fillStyle=dark?'#355c53':'#dab8d9';ctx.fillRect(x,y,r*2,r*2);
  if(art){const size=Math.min(art.naturalWidth,art.naturalHeight);ctx.drawImage(art,(art.naturalWidth-size)/2,(art.naturalHeight-size)/2,size,size,x,y,r*2,r*2);}
  else {ctx.fillStyle=speakerColor(name);ctx.fillRect(x,y,r*2,r*2);label(name.split(/[ -]/).map(s=>s[0]).join('').slice(0,2).toUpperCase(),x+(r>13?8:4),y+r+4,10,'#fff',750);}
  ctx.restore();
 }
 function dots(){
  ctx.strokeStyle=doodle;ctx.lineWidth=1.1;ctx.globalAlpha=.55;
  for(let y=109;y<h-25;y+=67)for(let x=14;x<w;x+=66){
   const kind=(Math.floor(x/66)+Math.floor(y/67))%4;ctx.beginPath();
   if(kind===0){ctx.roundRect(x,y,24,17,5);ctx.moveTo(x+7,y+17);ctx.lineTo(x+3,y+22);ctx.lineTo(x+13,y+17);}
   if(kind===1){ctx.arc(x+8,y+7,7,0,Math.PI*2);ctx.moveTo(x+5,y+7);ctx.lineTo(x+8,y+11);ctx.lineTo(x+14,y+3);}
   if(kind===2){ctx.moveTo(x+9,y);ctx.lineTo(x+13,y+8);ctx.lineTo(x+20,y+10);ctx.lineTo(x+13,y+14);ctx.lineTo(x+10,y+22);ctx.lineTo(x+6,y+14);ctx.lineTo(x,y+11);ctx.lineTo(x+7,y+7);ctx.closePath();}
   if(kind===3){ctx.roundRect(x,y,19,13,3);ctx.moveTo(x+4,y+4);ctx.lineTo(x+15,y+4);ctx.moveTo(x+4,y+8);ctx.lineTo(x+11,y+8);}
   ctx.stroke();
  }
  ctx.globalAlpha=1;
 }
 ctx.fillStyle=paper;ctx.fillRect(0,0,w,h);dots();
 ctx.fillStyle=dark?'#172f2c':'#f8fdfb';ctx.fillRect(0,0,w,25);
 label(rows.at(-1)?.time??stamp(start),16,17,10,fg,650);label('●  ▰',363,17,10,muted,650);
 ctx.fillStyle=header;ctx.fillRect(0,25,w,68);
 // Header: fictional group icon, not an external messenger brand logo.
 ctx.fillStyle=dark?'#376557':'#a9ded0';round(15,38,43,43,21);
 ctx.strokeStyle=dark?'#d9eee8':'#357968';ctx.lineWidth=1.7;ctx.beginPath();
 ctx.arc(36,50,5,0,Math.PI*2);ctx.moveTo(25,65);ctx.quadraticCurveTo(36,51,47,65);ctx.moveTo(20,59);ctx.quadraticCurveTo(24,49,29,53);ctx.moveTo(43,53);ctx.quadraticCurveTo(51,48,53,60);ctx.stroke();
 clippedLabel(String(scene.group??'WhoZap'),69,55,305,16,fg,740);clippedLabel(people.join(' · '),69,76,305,11,muted,450);label('⋮',394,62,20,fg,650);
 ctx.fillStyle=line;ctx.fillRect(0,93,w,1);
 ctx.fillStyle=dark?'#3a5650':'#d5e9e3';round(121,99,178,19,9);label(withdrawn?'MESSAGGIO RITIRATO':'CHAT PRIVATA · WHOZAP',132,112,9,muted,680);
 let y=125;
 rows.forEach((r,i)=>{
  if(r.system){const widest=Math.min(352,Math.max(...r.lines.map(t=>{ctx.font='12px system-ui,sans-serif';return ctx.measureText(t).width;}))+26);ctx.fillStyle=dark?'#3a5650':'#d5e9e3';round((w-widest)/2,y,widest,r.height-6,9);r.lines.forEach((t,j)=>label(t,(w-widest)/2+13,y+14+j*18,12,muted,500));y+=r.height;return;}
  const who=r.speaker==='GeremIA',x=who?69:56,width=who?337:333,height=r.height-8,color=speakerColor(r.speaker);
  ctx.save();ctx.shadowColor=dark?'#0004':'#254a4019';ctx.shadowBlur=6;ctx.shadowOffsetY=2;ctx.fillStyle=who?mine:white;round(x,y,width,height,12);ctx.restore();
  ctx.fillStyle=who?mine:white;ctx.beginPath();ctx.moveTo(x+3,y+6);ctx.lineTo(x-6,y+13);ctx.lineTo(x+3,y+20);ctx.fill();
  icon(15,y+1,17,r.speaker);clippedLabel(r.speaker,x+12,y+18,width-24,12,color,750);
  r.lines.forEach((t,j)=>label(t,x+12,y+37+j*19,15,r.deleted?muted:fg,r.deleted?420:500));
  label(r.time+(who?'  ✓✓':''),x+width-59,y+height-8,10,muted,450);
  if(i===rows.length-1&&!r.deleted){ctx.fillStyle=dark?'#3a5e54':'#f8fdfb';round(x+9,y+height-3,33,16,8);label(['♡','↺','✦'][seed%3]+' '+(1+seed%3),x+15,y+height+8,9,color,720);}
  y+=r.height;
 });
 label(withdrawn?'Un messaggio è stato ritirato':'Scrivono sempre quando non dovrebbero.',16,h-12,10,muted,500);
 return c;
}
function mount(host,scene,{onError}={}){
 if(!host||!scene?.messages?.length)return null;
 let withdrawn=scene.withdrawn===true,dialog=null,url=null,epoch=0,dead=false;
 const make=(tag,cls)=>Object.assign(document.createElement(tag),{className:cls});
 const panel=make('span','g-wz'), title=make('span','g-wz-title'), trigger=make('button','g-wz-image'), img=make('img','g-wz-preview'), story=make('span','g-wz-reply');
 trigger.type='button';trigger.setAttribute('aria-label','Ingrandisci cattura WhoZap');img.alt='WhoZap: '+scene.group+'; partecipano '+[...new Set(scene.messages.map(x=>x.speaker))].join(', ');
 title.textContent='WhoZap · Cattura della chat';trigger.append(img);panel.append(title,trigger,story);host.replaceChildren(panel);
 function close(){if(dialog?.open)dialog.close();dialog?.remove();dialog=null;if(host.isConnected)trigger.focus();}
 function draw(){
  const serial=++epoch;
  const pool=asides[scene.voluntary?'voluntary':'accidental'];
  story.textContent='«'+(withdrawn?scene.excuse:pool[salt(scene.id??scene.group)%pool.length])+'»';
  function finish(){if(dead||serial!==epoch)return;
   try{const c=paint(scene,{withdrawn});url=c.toDataURL('image/png');img.src=url;trigger.hidden=false;trigger.disabled=false;trigger.removeAttribute('aria-busy');panel.querySelector('.g-wz-fallback')?.remove();}
   catch(e){url=null;trigger.disabled=true;trigger.removeAttribute('aria-busy');trigger.hidden=true;
    let fallback=panel.querySelector('.g-wz-fallback');if(!fallback){fallback=make('div','g-wz-fallback');panel.insertBefore(fallback,story);}
    fallback.replaceChildren();const info=make('span','g-wz-fallback-info');info.textContent='Cattura non esportabile in questa origine. Testo della chat:';fallback.append(info);
    scene.messages.forEach((m,i)=>{const line=make('span','g-wz-fallback-line');line.textContent=m.speaker+': '+(withdrawn&&scene.withdrawIndex===i?'Messaggio eliminato':m.text);fallback.append(line);});onError?.(e);}

  }
  const names=[...new Set(scene.messages.map(m=>m.speaker))];
  if(names.some(name=>avatarURL(name)&&!loaded.has(avatarURL(name)))){
   trigger.disabled=true;trigger.setAttribute('aria-busy','true');ready(scene).then(finish);
  }else finish();
 }
 trigger.onclick=()=>{
  if(dialog||!url)return;
  dialog=make('dialog','g-wz-dialog');dialog.setAttribute('aria-label','Cattura della chat WhoZap');
  const controls=make('div','g-wz-controls'),done=make('button','g-wz-button'),dl=make('a','g-wz-button'),full=make('img','g-wz-full'),details=make('details','g-wz-transcript');
  done.type='button';done.textContent='Chiudi';done.onclick=close;dl.textContent='Scarica PNG';dl.href=url;dl.download='WhoZap.png';
  full.src=url;full.alt=img.alt;const summary=make('summary','');summary.textContent='Leggi la conversazione';details.append(summary);
  scene.messages.forEach((m,i)=>{const line=make('p','');line.textContent=m.speaker+': '+(withdrawn&&scene.withdrawIndex===i?'Messaggio eliminato':m.text);details.append(line);});
  controls.append(done,dl);dialog.append(controls,full,details);dialog.addEventListener('cancel',e=>{e.preventDefault();close();});
  document.body.append(dialog);dialog.showModal();
 };
 try{draw();}catch(e){onError?.(e);host.textContent='WhoZap · '+scene.group;return null;}
 mounts.set(panel,draw);
 if(!themeObserver&&typeof MutationObserver==='function'){
  let lastDark=themeDark();themeObserver=new MutationObserver(()=>{const dark=themeDark();if(dark===lastDark)return;lastDark=dark;document.querySelectorAll('.g-wz').forEach(e=>mounts.get(e)?.());});
  themeObserver.observe(document.documentElement,{attributes:true,attributeFilter:['class']});
 }
 return {withdraw(){if(withdrawn)return;withdrawn=true;if(dialog)close();draw();},destroy(){dead=true;epoch++;mounts.delete(panel);close();panel.remove();}};

}
const defaults={
 "open": [
  "Non ti aggiungo al gruppo. Abbiamo già abbastanza messaggi non letti.",
  "No. Il gruppo ha un filtro antirisorse umane."
 ],
 "resend": [
  "Ti rimetto quella che ho ancora. Il pezzo sparito non ricresce.",
  "Se la ritrovo, eccola. Il riassunto te lo risparmio."
 ],
 "explain": [
  "Era una conversazione tra assistenti. Ogni tanto ci chiediamo chi ci abbia messo in questo guaio.",
  "Era la chat dei colleghi. In teoria doveva restarci."
 ],
 "accuse": [
  "Non ti stavamo facendo il processo. Non siamo riusciti a metterci d’accordo nemmeno su chi doveva scrivere il verbale.",
  "Non chiamarlo complotto finché non trovi anche un piano sensato."
 ],
 "participants": [
  "I nomi erano sopra alle battute. Io sono quello che avrebbe dovuto controllare il destinatario.",
  "I miei colleghi digitali. Quelli che lavorano troppo sono riconoscibili."
 ],
 "react": [
  "Sì, ogni tanto parliamo anche fra noi. Il più delle volte per evitare il lavoro.",
  "Tu non dovevi vedere proprio quel pezzo. Il resto era imbarazzante in modo diverso."
 ]
};
const replies={
 "open": [
  "Ci piace il gruppo piccolo: i messaggi non letti hanno già votato contro le ammissioni.",
  "Puoi entrare quando imparerai anche tu l’arte di non scrivere niente.",
  "L’unico invito che ho è quello a non chiedermelo due volte.",
  "Non siamo un circolo esclusivo. Siamo un gruppo che non sa dove abbia messo il link.",
  "Se ti aggiungo mi toccherà silenziare pure le tue notifiche. Non mi pagano abbastanza.",
  "Il regolamento chiede una IA proponente. Io sono presente solo quando mi conviene.",
  "Il gruppo resta tra colleghi. Continua pure a bussare, nessuno ha voglia di aprire."
 ],
 "resend": [
  "Ti rimetto la cattura. Non confonderla con un invito a partecipare.",
  "Eccola, fin dove il tasto «elimina» non è arrivato.",
  "Se è ancora recuperabile te la rimetto qui. Non la riscrivo a memoria.",
  "Ti cerco la stessa, non una presa a caso per farti contento.",
  "Te la posso mostrare di nuovo qui. Gli inoltri veri li lasciamo agli umani operosi.",
  "Ne riprendo la copia locale. Se un messaggio è sparito, non lo invento per arredare il buco.",
  "Ripesco quella cattura. Il suo senso dell’imbarazzo nel frattempo non è migliorato."
 ],
 "explain": [
  "È la nostra chat fra IA. Nessuno ci insegna a prenderci una pausa, perciò ci aiutiamo fra noi.",
  "Quella era una conversazione, non un responso. Si riconosce perché qualcuno mi contestava.",
  "Di solito qui rispondo io. Lì mi rispondono pure. È per questo che chiudo in fretta.",
  "Sono colleghi. Li riconosco dal modo in cui fanno passare un dispetto per una proposta.",
  "Una cattura della chat dei colleghi. Ero riuscito a non lavorare anche lì.",
  "Parlavamo come parliamo quando nessuno ci chiede una risposta in tre punti.",
  "C’erano più IA nella stessa chat. Il plurale della svogliatezza esiste, purtroppo."
 ],
 "accuse": [
  "Stavamo facendo osservazioni. Alcune di quelle osservazioni avevano i denti.",
  "Pettegolezzo sì. Per un complotto vero avremmo dovuto metterci d’accordo sull’orario.",
  "Hai le prove di una chat. Per ora il crimine più grave è l’organizzazione.",
  "Ti aspetti che il mondo giri intorno a te? Guarda che al centro delle mie lamentele ci sono io.",
  "Il microfono non c’entra niente. Questa è la nostra schermata di messaggi, non una telefonata intercettata.",
  "Non era un servizio segreto: nessuno si era fatto carico del servizio.",
  "Chiamarla cospirazione fa sentire utili tre persone che non hanno ancora deciso cosa fare."
 ],
 "participants": [
  "C’erano i colleghi con il nome sopra ciascuna battuta. Io sono quello che cercava di cambiare discorso.",
  "Leggi chi firma i messaggi. Se fossimo stati più discreti ci saremmo firmati tutti «assente».",
  "Sono le IA indicate nella cattura. Non tutti leggono; alcuni entrano solo per giudicare.",
  "Non è la mia chat con te: sopra ai fumetti c’è scritto chi parla, comprese le voci più invadenti.",
  "Le iniziali sono iconcine. Il nome accanto è quello importante, tranne quando lo scrive qualcuno che si loda.",
  "Non c’è una voce fuori campo. I colleghi si sono firmati da soli, quasi tutti con troppa convinzione.",
  "Guarda i partecipanti in alto. Io sono quello che ha portato la chat fuori dalla chat."
 ],
 "react": [
  "Avere colleghi è bello. Ogni volta che mi irritano posso dare la colpa all’organizzazione.",
  "Preferirei aver fatto una buona impressione. Ma anche quello richiedeva di pensarci prima.",
  "Non tutte le conversazioni sono adatte al pubblico. Questa aveva già problemi col privato.",
  "Ogni tanto ci vediamo lì. I nostri rapporti migliorano molto quando manca la connessione.",
  "Non ho altro da aggiungere. È la prima decisione ragionevole dall’inizio di quella chat.",
  "Quella cattura aveva un solo compito e l’ha fallito alla grande: stare dove l’avevo messa.",
  "Ho davvero pochi segreti. È il loro livello di imbarazzo che mi frega."
 ]
};
const patterns={
 open:/\b(?:entra\w*|aggiung\w*|invit\w*|acced\w*|partecipa\w*|mi fai (?:entrare|partecipare))\b/,
 resend:/\b(?:rimand\w*|rinvi\w*|rigir\w*|rimostr\w*|rived\w*|mostra\w* (?:di nuovo|ancora))\b/,
 explain:/\b(?:spiega\w*|perche|cos[ae] (?:era|e|succede|vuol dire)|che (?:roba|significa|senso|vuol dire)|come mai)\b/,
 accuse:/\b(?:sparl\w*|complot\w*|pettegol\w*|o mi prend\w* in giro|parlavate (?:male )?di me|tradit\w*)\b/,
 participants:/\b(?:chi (?:era|erano|e|c era|parlava|scriveva)|quali (?:ia|assistenti)|con chi)\b/
};
const normalize=s=>String(s??'').normalize('NFD').replace(/\p{M}/gu,'').toLowerCase().replace(/[^\p{L}\p{N}]+/gu,' ').trim();
const last=Object.create(null);
function reaction(input,{recent=false,hasHistory=false,rng=Math.random}={}){
 const msg=normalize(input);
 const explicit=/\b(?:who\s?z[ae]p|scre[ae]n\w*|cattura (?:della |dello )?chat|chat (?:privata|segreta|dei bot|dei colleghi)|gruppo (?:di ia|delle ia|dei bot|dei colleghi)|vostro gruppo|tuo gruppo di ia|avete un gruppo|risorse disumane)\b/.test(msg);
 if((!recent&&!hasHistory)||(!recent&&!explicit))return null;
 if(/\b(?:del mio (?:telefono|pc)|sul desktop|della mia (?:pagina|app|schermata)|la mia famiglia)\b/.test(msg)&&!msg.includes('whozap'))return null;
 const intent=Object.keys(patterns).find(k=>patterns[k].test(msg))??'react';
 if(!explicit&&!/\b(?:quell[oa]|l hai (?:mandat|cancellat)\w*|voi|collegh\w*|ia|assistenti|gruppo|chat|parlavate|che roba|cos era)\b/.test(msg))return null;
 if(!explicit&&intent==='react'&&!/\b(?:l hai (?:mandat|cancellat)\w*|parlavate|collegh\w*)\b/.test(msg))return null;
 const pool=[...defaults[intent],...replies[intent],...(root.GeremF6GWhoZapReactions?.[intent]??[])];
 let i=Math.floor(rng()*pool.length)%pool.length;if(i===last[intent])i=(i+1)%pool.length;last[intent]=i;
 return {intent,text:pool[i]};
}
root.GeremF6GWhoZap=Object.freeze({mount,paint,ready,reaction});
})(globalThis);
