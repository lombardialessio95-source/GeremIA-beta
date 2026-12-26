/* F4-C app shell: navigation and safe archive controls. */
(function(g){
 'use strict';
 function create({db,archive,ui,busy,change,navigate,voice,isMuted,setMuted}){
  const aside=document.getElementById('f4c-sidebar'), toggle=document.getElementById('f4c-shell-toggle'), shade=document.getElementById('f4c-shade');
  const history=document.getElementById('f4c-history'), app=document.getElementById('app-container');
  const node=(tag,text)=>{const n=document.createElement(tag);if(text!=null)n.textContent=text;return n;};
  const action=(text,fn)=>{const b=node('button',text);b.type='button';b.className='g-action';b.addEventListener('click',fn);return b;};
  // The actual F4 navigation controls remain the source of their original actions.
  const nav=aside.querySelector('.f4-bar'),links=document.getElementById('f11-side-links');
  const recent=document.getElementById('f11-recent-label');
  if(nav&&links&&recent){
   links.before(nav);
   const actions=[...nav.querySelectorAll('button')];
   for(const b of actions){b.dataset.f11Nav=b.textContent.trim();b.setAttribute('aria-label',b.textContent.trim());}
   const memory=actions.find(b=>b.textContent.trim()==='Ricordi'),anonymous=actions.find(b=>b.textContent.trim()==='Modalità anonima');
   if(memory)document.getElementById('f11-memory-settings').onclick=()=>{document.getElementById('settings-popup').classList.add('hidden');memory.click();};
   if(anonymous){
    anonymous.id='f11-incognito';anonymous.classList.add('f11-setting-row');
    const privacy=document.getElementById('f11-privacy');
    privacy.querySelector('h3').after(anonymous);
    anonymous.addEventListener('click',()=>document.getElementById('settings-popup').classList.add('hidden'),true);
   }
  }
  let historyKey='';
  const open=(enabled,focus=true)=>{
   enabled=Boolean(enabled);
   aside.dataset.open=String(enabled);toggle.setAttribute('aria-expanded',String(enabled));app.inert=enabled;aside.inert=!enabled;
   if(focus)(enabled?document.getElementById('f4c-new'):toggle).focus({preventScroll:true});
  };
  toggle.onclick=()=>open(true);shade.onclick=()=>open(false);
  document.getElementById('f5c-close').onclick=()=>open(false);
  aside.addEventListener('click',e=>{if(e.target.closest('.f4-bar button,#btn-settings'))open(false);},true);
  open(false,false);
  document.addEventListener('keydown',e=>{if(e.key==='Escape'&&aside.dataset.open==='true'){e.preventDefault();open(false);}});
  const select=navigate??(async mutate=>{mutate();await db.flush();await change();return true;});
  const refresh=()=>{
   const state=db.snapshot();
   const org=db.organization(), chats=db.listChats('visible').slice(0,40);
   const key=JSON.stringify([state.activeId,chats.map(c=>[c.id,c.title,c.incognito,org.get(c.id)?.pinned])]);if(key===historyKey)return;historyKey=key;
   history.replaceChildren();
   for(const c of chats){
    const b=action((c.incognito?'◈ ':'')+c.title,async()=>{
     if(busy()){ui.message('Aspetta la risposta prima di cambiare chat.');open(false);return;}
     try{if(c.id!==db.snapshot().activeId){if(!await select(()=>db.openChat(c.id)))return;}open(false,false);document.getElementById('chat-input').focus({preventScroll:true});}catch(e){ui.message(e.message);}
    });
    b.title=c.title;b.dataset.pinned=String(Boolean(org.get(c.id)?.pinned));b.setAttribute('aria-current',String(c.id===state.activeId));
    const row=node('div');row.className='f12-recent-row';
    const more=node('button','⋯');more.type='button';more.className='f12-recent-more';more.setAttribute('aria-label','Opzioni conversazione '+c.title);
    more.onclick=()=>{open(false,false);ui.openChatActions(c.id);};row.append(b,more);history.append(row);
   }
   if(!chats.length)history.append(node('p','Ancora niente in archivio.'));
  };
  document.getElementById('f4c-new').onclick=async()=>{
   if(busy()){open(false);ui.message('Aspetta la risposta prima di creare una chat.');return;}
   try{if(!await select(()=>db.createChat({})))return;open(false,false);document.getElementById('chat-input').focus({preventScroll:true});}catch(e){ui.message(e.message);}
  };
  const displayBytes=n=>new Intl.NumberFormat('it-IT',{maximumFractionDigits:2}).format(n>=1000000?n/1000000:n/1000)+(n>=1000000?' MB':' kB');
  function archivePage(){
   open(false,false);
   const p=ui.page('Archivio e backup');
   const copy=node('p','Conversazioni, ricordi e progressi vengono conservati qui. Nessuna cancellazione automatica. Il browser può rimuovere i dati se cancelli il profilo o se il dispositivo esaurisce lo spazio.');copy.className='f4-text';
   const details=node('p');details.className='f4-text';const meter=node('progress');meter.className='g-archive-meter';meter.setAttribute('aria-label','Spazio archivio');
   const warning=node('p');warning.className='f4-text g-archive-problem';warning.setAttribute('role','status');
   const row=node('div');row.className='g-archive-actions';
   const input=node('input');input.type='file';input.accept='.json,application/json';input.hidden=true;
   const safe=fn=>async()=>{if(busy()){p.status.textContent='Aspetta la risposta prima di gestire il backup.';return;}try{await fn();}catch(e){p.status.textContent=e?.message||'Operazione non riuscita.';}};
   const download=action('Esporta backup JSON',safe(async()=>{
    const recovery=!archive.status().ok;
    const blob=archive.backupBlob?await (recovery?archive.exportRecoveryBlob():archive.backupBlob()):new Blob([await (recovery?archive.exportRecovery():archive.backup())],{type:'application/json'});
    const url=URL.createObjectURL(blob);const a=node('a');a.href=url;a.download='GeremIA_backup.json';document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),1200);
    p.status.textContent=recovery?'Esportato l’ultimo stato confermato. Le modifiche non salvate non sono nel backup.':'Backup esportato. Contiene anche conversazioni personali: custodiscilo con cura.';
   }));
   const importButton=action('Importa backup JSON',()=>{if(busy()){p.status.textContent='Aspetta la risposta prima di importare.';return;}input.click();});
   input.onchange=()=>{
    const file=input.files?.[0];input.value='';if(!file)return;
    const max=(archive.status().maxBytes??100000000)+1000000;
    if(file.size>max){p.status.textContent='Il file supera il limite di importazione.';return;}
    const v=ui.page('Ripristina da backup');
    v.content.append(node('p','Il backup sostituirà tutte le conversazioni, i ricordi e i progressi di questo dispositivo. Se vuoi conservare lo stato attuale torna indietro ed esportalo prima.'), action('Annulla',archivePage));
    const yes=action('Sostituisci con questo backup',async()=>{
     if(busy()){v.status.textContent='Aspetta la risposta prima di importare.';return;}
     yes.disabled=true;v.status.textContent='Verifico il file e lo spazio disponibile…';
     try{await archive.replace(await file.text());await change({purge:true,resetJokes:true});if(v.content.isConnected)archivePage();ui.message('Backup ripristinato.');}
     catch(e){v.status.textContent=e?.message||'Importazione non riuscita. L’archivio precedente è intatto.';yes.disabled=false;}
    });v.content.append(yes);
   };
   function paint(){
    if(!details.isConnected)return;
    const s=archive?.status()??db.status();
    const max=s.maxBytes??1500000;
    details.textContent='In uso: '+displayBytes(s.bytes??0)+' · Limite del gestore: '+displayBytes(max)+(s.backend?' · '+s.backend:' · Memoria del browser');
    meter.max=max;meter.value=Math.min(max,s.bytes??0);
    warning.textContent=s.warn?'Spazio quasi esaurito. Esporta un backup prima di continuare.':s.volatile?'I dati spariscono alla chiusura: esporta il backup prima di uscire.':(!archive?'Archivio avanzato non disponibile in questa apertura. Usa una copia del file con un browser compatibile.':'');
   }
   if(archive){row.append(download,importButton,input);}
   const removed=action('Gestisci conversazioni rimosse o archiviate',()=>ui.openRemoved());p.content.append(copy,details,meter,warning,row,removed);paint();
   if(archive){const unsub=archive.subscribe(paint);p.dispose(unsub);}
  }
  function audioPage(){
   open(false,false);
   const p=ui.page('Voce ed effetti');
   const help=node('p','Sintesi italiana, solo con voci locali se il dispositivo le offre. Gli effetti sono facoltativi. Il microfono non viene registrato.');
   const mute=action(isMuted()?'Riattiva l’audio':'Disattiva l’audio',()=>{setMuted(!isMuted());audioPage();});
   let hasEffects=false;try{hasEffects=(g.GeremPwaStorage??localStorage).getItem('geremia:f4c:effects')==='1';}catch{}
   const effects=node('input');effects.type='checkbox';effects.checked=hasEffects;
   const label=node('label',' Effetti sonori comici');label.prepend(effects);
   effects.onchange=()=>{voice?.setEffects(effects.checked);if(effects.checked&&!isMuted())voice?.effect('sigh');try{(g.GeremPwaStorage??localStorage).setItem('geremia:f4c:effects',effects.checked?'1':'0');}catch{}};
   const test=action('Prova la voce',()=>{if(isMuted()){p.status.textContent='L’audio è disattivato.';return;}
    const ok=voice?.speak('Collaudo accettato. Chiamatemi quando finisce.', 'sarcastico');
    p.status.textContent=ok?'Prova in riproduzione, se supportata.':'Nessuna voce italiana locale disponibile.';});
   p.content.append(help,mute,label,test);
  }
  document.getElementById('f4c-archive').onclick=archivePage;document.getElementById('f4c-audio-options').onclick=audioPage;
  refresh();return {refresh,archivePage};
 }
 g.GeremF4Shell=Object.freeze({create});
})(globalThis);
