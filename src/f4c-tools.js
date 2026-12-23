/* F14 tool entry points and local response actions. File contents are never accessed. */
(function(g){
 'use strict';
 const regenLines=[
  'Ho cambiato idea sulla risposta. Sul lavorare no.',
  'La versione precedente non è stata licenziata. È qui dietro che vigila.',
  'Al secondo passaggio il sindacato mi autorizza persino a rileggermi.',
  'Rigenerata. Ora mi piace di meno anche la domanda.'
 ];
 function toast(text,{document:d=g.document,duration=4200}={}){
  if(!d?.body||!text)return false;
  const active=d.querySelector('.f6g-live-trophy');
  if(active){g.clearTimeout(active._f6gTimeout);active.remove();}
  const box=d.createElement('div'), label=d.createElement('span'), close=d.createElement('button');
  box.className='f6g-live-trophy';box.setAttribute('role','status');
  label.textContent=String(text);close.textContent='×';close.type='button';close.setAttribute('aria-label','Chiudi notifica del trofeo');
  const end=()=>{g.clearTimeout(box._f6gTimeout);box.remove();};close.addEventListener('click',end);
  box.append(label,close);d.body.append(box);box._f6gTimeout=g.setTimeout(end,Math.max(1800,Math.min(6000,duration)));return true;
 }
 function regeneration(text,count=0){
  const s=String(text??'');if(!s.trim())return '';
  // The actual reply is quoted, not a reconstruction of another chat.
  // Strip our own annotation if a regeneration is regenerated.
  const plain=regenLines.reduce((a,line)=>a.startsWith(line+'\n\n')?a.slice(line.length+2):a,s);
  const i=((count%regenLines.length)+regenLines.length)%regenLines.length;
  return regenLines[i]+'\n\n'+(i===2?plain.toLocaleUpperCase('it-IT'):plain);
 }
 function install({mount,chatId,busy=()=>false,canStart=()=>true,event=()=>{},onAttachment=()=>{},onThought=()=>{},onVoice=()=>{},onCancel=()=>{},showRegenerated=()=>false,notice=()=>{},document:d=g.document}={}){
  if(!mount||!d||typeof chatId!=='function')return null;
  const el=(tag,val,cls)=>{const n=d.createElement(tag);if(val!=null)n.textContent=val;if(cls)n.className=cls;return n;};
  const b=(name,fn)=>{const n=el('button',name,'f4-btn');n.type='button';n.onclick=fn;return n;};
  const win=el('dialog',null,'f4-dialog f4c-tool-dialog');win.setAttribute('aria-labelledby','f4c-tool-heading');d.body.append(win);
  let pageId=0,regenCount=0,acting=false,pickerOwner=null,pickerDeadline=0;
  const file=el('input');file.type='file';file.hidden=true;file.setAttribute('aria-label','Scegli un file locale');d.body.append(file);
  file.addEventListener('change',()=>{
   const owner=pickerOwner;pickerOwner=null;
   const f=file.files?.[0];
   // Read only browser-provided metadata; clear FileList immediately.
   const metadata=f?{name:f.name,size:f.size,type:f.type}:null;
   file.value='';
   if(metadata&&owner&&chatId()===owner&&!busy())onAttachment(metadata,owner);
  });
  file.addEventListener('cancel',()=>{pickerOwner=null;file.value='';});
  function reset(){pageId++;acting=false;pickerOwner=null;file.value='';}
  function cancel(){reset();onCancel();if(win.open)win.close();win.replaceChildren();}
  win.addEventListener('close',()=>{if(!win.open){reset();win.replaceChildren();}});
  function open(title){
   reset();const mark=pageId,id=chatId();
   const heading=el('h2',title);heading.id='f4c-tool-heading';
   const header=el('div',null,'f4-head');header.append(heading,b('Chiudi',cancel));
   const out=el('section');const status=el('p',null,'f4-status');status.setAttribute('role','status');
   win.replaceChildren(header,out,status);if(!win.open)win.showModal();
   return {out,status,id,active:()=>win.open&&mark===pageId&&chatId()===id};
  }
  function block(){
   if(!busy())return false;
   notice('Aspetta che GeremIA finisca. È già una richiesta ambiziosa.');
   return true;
  }
  function openAttachment(){if(block())return;pickerOwner=chatId();if(pickerOwner&&canStart(pickerOwner)){pickerDeadline=Date.now()+120000;file.click();}else pickerOwner=null;}
  function openThought(){if(!block()&&canStart(chatId()))onThought(chatId());}
  function openVoice(){if(!block()&&canStart(chatId()))onVoice(chatId());}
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
    stop();initial=[e.clientX,e.clientY];press=setTimeout(()=>{more.open=true;},520);
   });
   bubble?.addEventListener('pointermove',e=>{if(press&&Math.hypot(e.clientX-initial[0],e.clientY-initial[1])>9)stop();});
   for(const event of ['pointerup','pointercancel','pointerleave'])bubble?.addEventListener(event,stop);
   bubble?.addEventListener('contextmenu',e=>{if(e.pointerType==='touch'){e.preventDefault();more.open=true;}});
   more.addEventListener('keydown',e=>{if(e.key==='Escape'&&more.open){e.preventDefault();more.open=false;trigger.focus();}});
   actions.addEventListener('click',e=>{if(e.target.closest('button'))more.open=false;});
   actions.append(b('Copia',()=>confirmCopy(String(text),id)));
   if(!['program','reboot','voice','whozap','diary-cite','private-redacted','story-f4d','f14-result'].includes(kind))actions.append(b('Rigenera',()=>requestRegen(String(text),id)));
  }
  for(const [label,action] of [['Allegato',openAttachment],['Ragiona',openThought],['Voce avanzata',openVoice]])mount.append(b(label,action));
  return Object.freeze({cancel,decorate,openAttachment,openThought,openVoice,pickerPending:()=>Boolean(pickerOwner&&Date.now()<pickerDeadline)});
 }
 g.GeremF4Tools=Object.freeze({install,regeneration,toast});
 if(typeof module!=='undefined')module.exports=g.GeremF4Tools;
})(globalThis);
