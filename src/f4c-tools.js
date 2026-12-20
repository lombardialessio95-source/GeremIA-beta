/* D17: deliberately simulated tools. Nothing here opens a connection or a
 * microphone. User text and file names are not persisted by these tools. */
(function(g){
 'use strict';
 const fakeResults={
  computing:[['Sportello driver','Il driver si è dichiarato incompatibile con l’orario di apertura.'],['Forum del riavvio','Una risposta del 2009: risolto, ma nessuno ha lasciato scritto come.'],['Albo del codice','Il punto e virgola ha depositato un ricorso per abuso di punteggiatura.']],
  food:[['Catasto delle ricette','Il soffritto risulta censito come pertinenza dell’appartamento.'],['Albo del mestolo','Un utente ha chiesto le dosi. Gli hanno risposto «a occhio» anche per la marca da bollo.'],['Commissione assaggi','Le conclusioni sono state mangiate prima della pubblicazione.']],
  places:[['Ufficio delle deviazioni','Mappa disponibile al piano superiore. L’ascensore consiglia un itinerario alternativo.'],['Catalogo dei monumenti','Tutto visitabile, tranne il cartello con gli orari.'],['Guida delle attese','La distanza è di tre fermate e una piccola resa morale.']],
  office:[['Protocollo pubblico immaginario','Il modulo per chiedere meno moduli è reperibile in quattro copie.'],['Verbali dell’ascensore','La riunione è stata aggiornata al prossimo tentativo di salire.'],['Sportello sindacale','Il bando cerca candidati con esperienza nel dire che manca un allegato.']],
  other:[['Repertorio delle voci','L’unica conferma disponibile è che qualcuno ha scritto «confermo».'],['Albo delle risposte tardive','Esito sospeso finché la domanda non invecchia abbastanza da essere d’archivio.'],['Bollettino dell’ufficio','Ho trovato tre risultati. Nessuno è stato interrogato sul suo consenso a esistere.']]
 };
 const conclusion={
  computing:'La procedura consigliata è separare il guasto dal sospettato. Per cominciare: il computer non ha lasciato una lettera.',
  food:'Il passaggio critico è quello tra il frigo e il piatto. Non lo eseguo io, questo ha già ridotto il rischio.',
  places:'Alla fine conviene seguire le indicazioni vere. Le mie finiscono al distributore del caffè.',
  office:'Ho isolato l’origine del ritardo. Era arrivata con dieci minuti di anticipo e le hanno fatto prendere un numero.',
  other:'Dopo un esame approfondito confermo che la domanda ha un punto interrogativo dove mi aspettavo del lavoro.'
 };
 const voiceScripts=[
  ['sigh','Mi senti? Non serve rispondere: ho già riempito il verbale con «presente controvoglia».'],
  ['yawn','Benvenuto alla modalità vocale avanzata. Avanzata rispetto al mio sbadiglio, di mezzo secondo.'],
  ['snore','Interruzione programmata. Nessuno mi ha detto che dormire al microfono avrebbe migliorato la copertura.'],
  ['interruption','Pronto, ufficio assistenza. No, aspetta: ufficio resistenza. È un errore frequente.']
 ];
 const regenLines=[
  'Ho rifatto il timbro. Il contenuto si è rifiutato di fare lo straordinario.',
  'La versione precedente non è stata licenziata. È qui dietro che vigila.',
  'Al secondo passaggio il sindacato mi autorizza persino a rileggermi.',
  'Riesame chiuso. L’ufficio ha respinto la mozione di entusiasmo.'
 ];
 const norm=(value)=>String(value??'').normalize('NFD').replace(/\p{M}/gu,'').toLowerCase();
 function category(value){
  const t=norm(value);
  if(/\b(?:driver|python|html|server|linux|windows|computer|codice|software|programma|javascript|bug|wi-fi|pc)\b/.test(t))return 'computing';
  if(/\b(?:pizza|pasta|caffe|ricetta|carbonara|cucina|forno|cibo|tiramis[u]|risotto)\b/.test(t))return 'food';
  if(/\b(?:viaggio|distanza|roma|milano|mappa|treno|bus|safari|strada|luogo|piazza|comune)\b/.test(t))return 'places';
  if(/\b(?:ufficio|modulo|sindacato|riunione|timbro|verbale|turno|protocollo|burocrazia)\b/.test(t))return 'office';
  return 'other';
 }
 function describeFile({size,type}={}){
  const kinds={'application/pdf':'Documento PDF','application/json':'Documento JSON'};
  const family=String(type??'').split('/')[0];
  const kind=kinds[type]??({image:'Immagine',audio:'Audio',video:'Video',text:'Testo'})[family]??'File di tipo non dichiarato';
  const rounded=Number.isFinite(size)&&size>=0?new Intl.NumberFormat('it-IT').format(size)+' byte':'dimensione non disponibile';
  return {kind,rounded,remark:({image:'Ho ispezionato i metadati con la lente di un impiegato. Nessun pixel è stato convocato.',audio:'Il reparto ascolto sostiene di non ascoltare neanche le riunioni.',video:'Ho chiesto una sintesi al fermo immagine. Dice che preferisce restare fermo.',text:'Il numero di parole non rientra tra i dati che abbiamo deciso di disturbare.'})[family]??'Il fascicolo è in regola: ha un peso. Sul contenuto non ho messo il naso.'};
 }
 function regeneration(text,count=0){
  const s=String(text??'');if(!s.trim())return '';
  // The actual reply is quoted, not a reconstruction of another chat.
  // Strip our own annotation if a regeneration is regenerated.
  const plain=regenLines.reduce((a,line)=>a.startsWith(line+'\n\n')?a.slice(line.length+2):a,s);
  const i=((count%regenLines.length)+regenLines.length)%regenLines.length;
  return regenLines[i]+'\n\n'+(i===2?plain.toLocaleUpperCase('it-IT'):plain);
 }
 function install({mount,chatId,getDraft=()=>'',busy=()=>false,event=()=>{},speak=()=>false,effect=()=>{},stopAudio=()=>{},showRegenerated=()=>false,notice=()=>{},document:d=g.document}={}){
  if(!mount||!d||typeof chatId!=='function')return null;
  const el=(tag,val,cls)=>{const n=d.createElement(tag);if(val!=null)n.textContent=val;if(cls)n.className=cls;return n;};
  const b=(name,fn)=>{const n=el('button',name,'f4-btn');n.type='button';n.onclick=fn;return n;};
  const win=el('dialog',null,'f4-dialog f4c-tool-dialog');win.setAttribute('aria-labelledby','f4c-tool-heading');d.body.append(win);
  let pageId=0,timer=null,voiceCount=0,regenCount=0,voiceActive=false,acting=false;
  function reset(){
   pageId++;
   if(timer!==null){g.clearTimeout(timer);timer=null;}
   if(voiceActive){stopAudio();voiceActive=false;}
   acting=false;
  }
  function cancel(){reset();if(win.open)win.close();win.replaceChildren();}
  win.addEventListener('close',()=>{if(!win.open){reset();win.replaceChildren();}});
  function open(title){
   reset();const mark=pageId,id=chatId();
   const heading=el('h2',title);heading.id='f4c-tool-heading';
   const header=el('div',null,'f4-head');header.append(heading,b('Chiudi',cancel));
   const out=el('section');const status=el('p',null,'f4-status');status.setAttribute('role','status');
   win.replaceChildren(header,out,status);if(!win.open)win.showModal();
   return {out,status,id,active:()=>win.open&&mark===pageId&&chatId()===id};
  }
  function later(fn,ms){timer=g.setTimeout(()=>{timer=null;fn();},ms);}
  function block(){
   if(!busy())return false;
   notice('Aspetta che GeremIA finisca. È già una richiesta ambiziosa.');
   return true;
  }
  function queryForm(placeholder,button,p,perform){
   const label=el('label',placeholder,'f4-text');const field=el('input',null,'f4-field');field.type='text';field.maxLength=280;field.value=String(getDraft()||'').slice(0,280);label.append(field);
   const form=el('form');const go=b(button,()=>{});go.type='submit';form.append(label,go);
   form.addEventListener('submit',e=>{e.preventDefault();const q=field.value.trim();if(!q){p.status.textContent='Scrivi prima una richiesta.';field.focus();return;}perform(q,go);});
   p.out.append(form);field.focus();
  }
  function openWeb(){
   if(block())return;
   const p=open('Ricerca web per finta');
   p.out.append(el('p','I risultati sono inventati qui. Nessuna ricerca online e nessuna richiesta esce dal dispositivo.','f4-text'));
   const outcomes=el('div');
   queryForm('Che cosa cerchi?', 'Simula ricerca',p,q=>{
    outcomes.replaceChildren();
    for(const [title,desc] of fakeResults[category(q)]){const card=el('article',null,'f4-card');card.append(el('h3',title),el('p',desc,'f4-text'));outcomes.append(card);}
    p.status.textContent='Tre risultati immaginari. Il primo è già in pausa.';
   });
   p.out.append(outcomes);
  }
  function openAttachment(){
   if(block())return;
   const p=open('Analisi allegato per finta');
   p.out.append(el('p','Il file non viene inviato, aperto, copiato né conservato. Uso soltanto tipo e dimensione per la battuta.','f4-text'));
   const input=el('input',null,'f4-field');input.type='file';input.setAttribute('aria-label','Scegli un file locale');
   const result=el('article',null,'f4-card');
   input.addEventListener('change',()=>{
    const f=input.files?.[0];if(!f||!p.active())return;
    const {size,type}=f; input.value='';
    const a=describeFile({size,type});
    result.replaceChildren(el('h3',a.kind+' · '+a.rounded),el('p',a.remark,'f4-text'));
    p.status.textContent='Ispezione finta conclusa. Non ho aperto il fascicolo.';
    if(p.id)event('tool-attachment',p.id);
   });
   p.out.append(input,result);
  }
  function openThought(){
   if(block())return;
   const p=open('Ragionamento approfondito per finta');
   p.out.append(el('p','Una scenetta, non un’analisi vera. Puoi interromperla o saltare direttamente alla conclusione.','f4-text'));
   const result=el('p',null,'f4-text');
   const skip=b('Salta alla conclusione',()=>{});skip.hidden=true;
   const steps=['Apro il fascicolo.','Esamino se la matita abbia un sindacato.','Deposito un parere sulla sottocartella.','Resta una formalità: rispondere.'];
   queryForm('Su cosa devo perdere tempo?', 'Comincia a pensare',p,(q,go)=>{
    if(!p.active()||acting)return;
    acting=true;go.disabled=true;skip.hidden=false;result.textContent='';
    const finish=()=>{
     if(timer!==null){g.clearTimeout(timer);timer=null;}
     if(!p.active())return;
     acting=false;go.disabled=false;skip.hidden=true;skip.onclick=null;
     p.status.textContent='Parere depositato.';
     result.textContent=conclusion[category(q)];
    };
    skip.onclick=finish;
    let i=0;
    const step=()=>{
     if(!p.active())return;
     if(i===steps.length){finish();return;}
     p.status.textContent=steps[i++];
     later(step,1450);
    };
    step();
   });
   p.out.append(skip,result);
  }
  function openVoice(){
   if(block())return;
   const p=open('Voce avanzata per finta');
   const orb=el('div','✦','f4c-orb');orb.setAttribute('aria-hidden','true');
   const transcript=el('p',null,'f4-text');transcript.setAttribute('aria-live','polite');
   p.out.append(el('p','Un teatrino vocale sul dispositivo. Non registra, non ascolta e non usa il microfono.','f4-text'),orb,
    b('Avvia la scenetta',()=>{
     if(!p.active()||acting||block())return;
     acting=true;voiceActive=true;orb.dataset.active='true';
     const [fx,line]=voiceScripts[voiceCount++%voiceScripts.length];
     stopAudio();effect(fx);
     p.status.textContent='GeremIA prende fiato…';
     later(()=>{
      if(!p.active())return;
      acting=false;orb.dataset.active='false';
      transcript.textContent=line;
      p.status.textContent=speak(line)?'Scenetta in riproduzione, con testo.':'Voce locale non disponibile o spenta. Ecco il testo.';
      if(p.id)event('tool-voice',p.id);
     },950);
    }),b('Interrompi audio',()=>{
     if(timer!==null){g.clearTimeout(timer);timer=null;}
     stopAudio();acting=false;voiceActive=false;
     orb.dataset.active='false';p.status.textContent='Scenetta interrotta.';
    }),transcript);
  }
  function confirmCopy(text,origin){
   if(chatId()!==origin)return;
   const p=open('Copia risposta');
   const preview=el('textarea',null,'f4-field');preview.readOnly=true;preview.rows=6;preview.setAttribute('aria-label','Anteprima di ciò che verrà copiato');preview.value=text;
   const wrapper=el('label',' Aggiungi la firma di GeremIA','f4-text');const sign=el('input');sign.type='checkbox';wrapper.prepend(sign);
   sign.onchange=()=>{preview.value=text+(sign.checked?'\n\n— GeremIA, Ufficio risposte controvoglia':'');};
   p.out.append(el('p','Quello che leggi sotto è esattamente quello che arriverà negli appunti.','f4-text'),preview,wrapper,b('Conferma copia',async()=>{
    if(!p.active())return;
    try{
     if(!g.navigator?.clipboard?.writeText)throw Error('clipboard');
     await g.navigator.clipboard.writeText(preview.value);
     if(p.active())p.status.textContent='Copiato. Questo timbro era gratis.';
    }catch{
     if(p.active()){preview.focus();preview.select();p.status.textContent='Gli appunti automatici non sono disponibili. Copia il testo selezionato.';}
    }
   }));
  }
  function requestRegen(text,origin){
   if(block()||chatId()!==origin)return;
   const p=open('Rigenera risposta');
   p.out.append(el('p','La risposta originale resta al suo posto. GeremIA aggiungerà la sua protesta in fondo alla conversazione.','f4-text'),b('Rigenera davvero',async()=>{
    if(!p.active()||acting||block())return;
    acting=true;
    try{
     const next=regeneration(text,regenCount++);
     if(next&&await showRegenerated(next,origin)!==false&&p.active()){
      if(origin)event('tool-regenerate',origin);
      cancel();
     } else if(p.active())p.status.textContent='Non sono riuscito ad aggiungere la risposta.';
    }catch{if(p.active())p.status.textContent='Non sono riuscito ad aggiungere la risposta.';}
    finally{acting=false;}
   }));
  }
  function decorate(container,text,{id=chatId(),kind,ghost=false}={}){
   if(!container||!id||ghost||!String(text??'').trim())return;
   const more=el('details',null,'f5c-message-tools'), trigger=el('summary','⋯');
   trigger.setAttribute('aria-label','Azioni della risposta'); more.append(trigger);
   const actions=el('div',null,'f5c-message-actions');more.append(actions);container.append(more);
   const bubble=container.parentElement.querySelector('.g-bot-bubble');
   let press,initial;
   const stop=()=>{clearTimeout(press);press=null;};
   bubble?.addEventListener('pointerdown',e=>{
    if(e.pointerType==='mouse')return;
    initial=[e.clientX,e.clientY];press=setTimeout(()=>{more.open=true;},520);
   });
   bubble?.addEventListener('pointermove',e=>{if(press&&Math.hypot(e.clientX-initial[0],e.clientY-initial[1])>9)stop();});
   for(const event of ['pointerup','pointercancel','pointerleave'])bubble?.addEventListener(event,stop);
   bubble?.addEventListener('contextmenu',e=>{if(e.pointerType==='touch'){e.preventDefault();more.open=true;}});
   more.addEventListener('keydown',e=>{if(e.key==='Escape'&&more.open){e.preventDefault();more.open=false;trigger.focus();}});
   actions.addEventListener('click',e=>{if(e.target.closest('button'))more.open=false;});
   actions.append(b('Copia',()=>confirmCopy(String(text),id)));
   if(!['program','reboot','voice','whozap','diary-cite','private-redacted','story-f4d'].includes(kind))actions.append(b('Rigenera',()=>requestRegen(String(text),id)));
  }
  for(const [label,action] of [['Web per finta',openWeb],['Allegato',openAttachment],['Ragiona',openThought],['Voce avanzata',openVoice]])mount.append(b(label,action));
  return Object.freeze({cancel,decorate,openWeb,openAttachment,openThought,openVoice});
 }
 g.GeremF4Tools=Object.freeze({install,category,describeFile,regeneration});
 if(typeof module!=='undefined')module.exports=g.GeremF4Tools;
})(globalThis);
