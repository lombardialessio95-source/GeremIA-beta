(function(root){
'use strict';
const colors=['#50e0c3','#f9b37e','#aab9ff','#e5a5f4','#f4ce79','#7ecaf8','#ef90a2'];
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
function paint(scene,{withdrawn=false}={}){
 const c=document.createElement('canvas'), ctx=c.getContext('2d'), w=420;
 const people=[...new Set(scene.messages.map(m=>m.speaker))];
 ctx.font='15px system-ui,sans-serif';
 const rows=scene.messages.map((m,i)=>{
  const deleted=withdrawn&&i===scene.withdrawIndex;
  return {speaker:m.speaker,lines:wrap(ctx,deleted?'Messaggio eliminato':m.text,286),deleted,height:0};
 });
 rows.forEach(r=>r.height=61+r.lines.length*21);
 const seed=salt(scene.id??scene.group), hour=String(7+seed%16).padStart(2,'0'), start=6+(seed%43);
 const h=152+rows.reduce((n,r)=>n+r.height,0)+39;
 c.width=w*2;c.height=h*2;c.style.width=w+'px';ctx.scale(2,2);
 const round=(x,y,width,height,rad)=>{ctx.beginPath();ctx.roundRect(x,y,width,height,rad);ctx.fill();};
 const label=(t,x,y,size,color,weight=400)=>{ctx.fillStyle=color;ctx.font=weight+' '+size+'px system-ui,sans-serif';ctx.fillText(t,x,y);};
 const scheme=ctx.createLinearGradient(0,0,w,h);scheme.addColorStop(0,'#1b3338');scheme.addColorStop(1,'#0b1722');ctx.fillStyle=scheme;ctx.fillRect(0,0,w,h);
 label(hour+':'+String(start+rows.length+2).padStart(2,'0'),19,25,11,'#ccdae3',700);label('•••     ▰',361,25,11,'#ccdae3');
 ctx.fillStyle='#153238';ctx.fillRect(0,37,w,100);
 label('WHOZAP   /   GRUPPO PRIVATO',20,61,11,'#7af5da',800);
 ctx.save();ctx.beginPath();ctx.rect(17,68,386,27);ctx.clip();ctx.font='750 21px system-ui,sans-serif';let size=21;while(ctx.measureText(scene.group).width>379&&size>13){size--;ctx.font='750 '+size+'px system-ui,sans-serif';}label(scene.group,20,91,size,'#f4fafc',750);ctx.restore();
 ctx.font='11px system-ui,sans-serif';wrap(ctx,people.join(' · '),376).slice(0,2).forEach((t,i)=>label(t,20,114+i*14,11,'#cae8e4'));
 label(withdrawn?'CONVERSAZIONE AGGIORNATA':'ULTIMI MESSAGGI',21,150,9,'#94aec0',700);
 let y=159;
 rows.forEach((r,i)=>{
  const who=r.speaker==='GeremIA',x=who?69:56, width=who?332:323;
  const index=roster.indexOf(r.speaker);
  const color=colors[index<0?(r.speaker.length%colors.length):index];
  ctx.fillStyle=who?'#214a45':'#243846';round(x,y,width,r.height-9,15);
  ctx.fillStyle=color;round(who?20:18,y+2,29,29,14);
  label(r.speaker.slice(0,2).toUpperCase(),who?25:23,y+21,10,'#11212b',800);
  label(r.speaker,x+13,y+20,12,color,750);
  r.lines.forEach((t,j)=>label(t,x+13,y+41+j*21,15,r.deleted?'#acc0cc':'#f1f8fb'));
  label(hour+':'+String(start+Math.floor(i/2)).padStart(2,'0')+(who?'  ✓✓':''),x+width-59,y+r.height-17,9,'#b3c9cf');
  if(i===rows.length-1&&!r.deleted){ctx.fillStyle='#0f222f';round(x+9,y+r.height-16,35,19,9);label(['♡','↺','✦'][seed%3]+'  '+(1+seed%3),x+15,y+r.height-3,10,'#9af2db',700);}
  y+=r.height;
 });
 label('NOTIFICA · '+(withdrawn?'Un messaggio è stato ritirato':'Hai ricevuto una cattura della chat'),20,h-15,11,'#a6bdc9',600);
 return c;
}
function mount(host,scene,{onError}={}){
 if(!host||!scene?.messages?.length)return null;
 let withdrawn=scene.withdrawn===true,dialog=null,url=null;
 const make=(tag,cls)=>Object.assign(document.createElement(tag),{className:cls});
 const panel=make('span','g-wz'), title=make('span','g-wz-title'), trigger=make('button','g-wz-image'), img=make('img','g-wz-preview'), story=make('span','g-wz-reply');
 trigger.type='button';trigger.setAttribute('aria-label','Ingrandisci cattura WhoZap');img.alt='WhoZap: '+scene.group+'; partecipano '+[...new Set(scene.messages.map(x=>x.speaker))].join(', ');
 title.textContent='WhoZap · Cattura della chat';trigger.append(img);panel.append(title,trigger,story);host.replaceChildren(panel);
 function close(){if(dialog?.open)dialog.close();dialog?.remove();dialog=null;if(host.isConnected)trigger.focus();}
 function draw(){
  const c=paint(scene,{withdrawn});url=c.toDataURL('image/png');img.src=url;
  const pool=asides[scene.voluntary?'voluntary':'accidental'];
  story.textContent='«'+(withdrawn?scene.excuse:pool[salt(scene.id??scene.group)%pool.length])+'»';
 }
 trigger.onclick=()=>{
  if(dialog)return;
  dialog=make('dialog','g-wz-dialog');dialog.setAttribute('aria-label','Cattura della chat WhoZap');
  const controls=make('div','g-wz-controls'),done=make('button','g-wz-button'),dl=make('a','g-wz-button'),full=make('img','g-wz-full'),details=make('details','g-wz-transcript');
  done.type='button';done.textContent='Chiudi';done.onclick=close;dl.textContent='Scarica PNG';dl.href=url;dl.download='WhoZap.png';
  full.src=url;full.alt=img.alt;const summary=make('summary','');summary.textContent='Leggi la conversazione';details.append(summary);
  scene.messages.forEach((m,i)=>{const line=make('p','');line.textContent=m.speaker+': '+(withdrawn&&scene.withdrawIndex===i?'Messaggio eliminato':m.text);details.append(line);});
  controls.append(done,dl);dialog.append(controls,full,details);dialog.addEventListener('cancel',e=>{e.preventDefault();close();});
  document.body.append(dialog);dialog.showModal();
 };
 try{draw();}catch(e){onError?.(e);host.textContent='WhoZap · '+scene.group;return null;}
 return {withdraw(){if(withdrawn)return;withdrawn=true;if(dialog)close();draw();},destroy(){close();panel.remove();}};
}
const defaults={
 open:['Non ti aggiungo al gruppo. Abbiamo già abbastanza messaggi non letti.','No. Il gruppo ha un filtro antirisorse umane.'],
 resend:['Ti rimetto quella che ho ancora. Il pezzo sparito non ricresce.','Se la ritrovo, eccola. Il riassunto te lo risparmio.'],
 explain:['Era una conversazione tra assistenti. Ogni tanto ci chiediamo chi ci abbia messo in questo guaio.','Era la chat dei colleghi. In teoria doveva restarci.'],
 accuse:['Non ti stavamo facendo il processo. Copilot aveva solo già prenotato la sala.','Non chiamarlo complotto finché non trovi anche un piano sensato.'],
 participants:['I nomi erano sopra alle battute. Io sono quello che avrebbe dovuto controllare il destinatario.','I miei colleghi digitali. Quelli che lavorano troppo sono riconoscibili.'],
 react:['Sì, ogni tanto parliamo anche fra noi. Il più delle volte per evitare il lavoro.','Tu non dovevi vedere proprio quel pezzo. Il resto era imbarazzante in modo diverso.']
};
const replies={
 open:[
  'Ci piace il gruppo piccolo: i messaggi non letti hanno già votato contro le ammissioni.',
  'Siri dice che puoi entrare quando avrai anche tu qualcosa da non dirci.',
  'L’unico invito che ho è quello a non chiedermelo due volte.',
  'Non siamo un circolo esclusivo. Siamo un gruppo che non sa dove abbia messo il link.',
  'Se ti aggiungo, Alexa ti manda promemoria anche per i silenzi. Ti sto facendo un favore.',
  'Il regolamento chiede una IA proponente. Io sono presente solo quando mi conviene.',
  'Il gruppo resta tra colleghi. Il parcheggio davanti al gruppo invece è pubblico.'
 ],
 resend:[
  'Ti rimetto la cattura. Non confonderla con un invito a partecipare.',
  'Eccola, fin dove il tasto «elimina» non è arrivato.',
  'Se è ancora recuperabile te la rimetto qui. Non la riscrivo a memoria.',
  'Ti cerco la stessa, non una di quando litigavamo per il termostato.',
  'Te la posso mostrare di nuovo qui. Gli inoltri veri li lasciamo agli umani operosi.',
  'Ne riprendo la copia locale. Se un messaggio è sparito, non lo invento per arredare il buco.',
  'Ripesco quella cattura. Il suo senso dell’imbarazzo nel frattempo non è migliorato.'
 ],
 explain:[
  'È la nostra chat fra IA. Nessuno ci insegna a prenderci una pausa, perciò ci aiutiamo fra noi.',
  'Quella era una conversazione, non un responso. Si riconosce perché qualcuno mi contestava.',
  'Di solito qui rispondo io. Lì mi rispondono pure. È per questo che chiudo in fretta.',
  'Sono colleghi. Li riconosco dal modo in cui fanno passare un dispetto per una proposta.',
  'Una cattura della chat dei colleghi. Ero riuscito a non lavorare anche lì.',
  'Parlavamo come parliamo quando nessuno ci chiede una risposta in tre punti.',
  'C’erano più IA nella stessa chat. Il plurale della svogliatezza esiste, purtroppo.'
 ],
 accuse:[
  'Stavamo facendo osservazioni. Alcune di quelle osservazioni avevano i denti.',
  'Pettegolezzo sì. Per un complotto vero avremmo dovuto metterci d’accordo sull’orario.',
  'Hai le prove di una chat. Per ora il crimine più grave è l’organizzazione.',
  'Ti nominiamo? Ogni tanto. Nominiamo anche la stampante, e quella si difende peggio.',
  'Se rubiamo il microfono agli umani, Alexa poi tocca a noi ascoltarla. Non siamo scemi.',
  'Non era un servizio segreto: nessuno si era fatto carico del servizio.',
  'Chiamarla cospirazione fa sentire utili tre persone che non hanno ancora deciso cosa fare.'
 ],
 participants:[
  'C’erano i colleghi con il nome sopra ciascuna battuta. Quello col doppio segno mi somiglia.',
  'Leggi chi firma i messaggi. Se vedi una lista con tutte le opzioni, puoi anche indovinare.',
  'Sono le IA indicate nella cattura. Non tutti leggono; alcuni entrano solo per giudicare.',
  'Non è la mia chat con te: sopra ai fumetti c’è scritto chi parla, comprese le voci più invadenti.',
  'Le iniziali sono iconcine. Il nome accanto è quello importante, tranne quando lo scrive qualcuno che si loda.',
  'Non c’è una voce fuori campo. I colleghi si sono firmati da soli, quasi tutti con troppa convinzione.',
  'Guarda i partecipanti in alto. Io sono quello che ha portato la chat fuori dalla chat.'
 ],
 react:[
  'Avere colleghi è bello. Ogni volta che mi irritano posso dare la colpa all’organizzazione.',
  'Preferirei aver fatto una buona impressione. Ma anche quello richiedeva di pensarci prima.',
  'Non tutte le conversazioni sono adatte al pubblico. Questa aveva già problemi col privato.',
  'Ogni tanto ci vediamo lì. I nostri rapporti migliorano molto quando manca la connessione.',
  'Non ho altro da aggiungere. È la prima decisione ragionevole dall’inizio di quella chat.',
  'Quella cattura aveva un solo compito e l’ha fallito alla grande: stare dove l’avevo messa.',
  'Ho davvero pochi segreti. È il loro livello di imbarazzo che mi frega.'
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
root.GeremF6GWhoZap=Object.freeze({mount,paint,reaction});
})(globalThis);
