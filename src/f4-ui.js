/* F4 local interface. All user-derived text is inserted as text nodes. */
(function(g){
 'use strict';
 function createUI({db,story,change,announce,busy=()=>false,clearJokes=()=>{},onClose=()=>{}}){
  function el(tag,text,cls){const node=document.createElement(tag);if(text!=null)node.textContent=text;if(cls)node.className=cls;return node;}
  const btn=(label,fn)=>{const b=el('button',label,'f4-btn');b.type='button';b.addEventListener('click',fn);return b;};
  function field(placeholder,value=''){const i=el('input',null,'f4-field');i.placeholder=placeholder;i.setAttribute('aria-label',placeholder);i.value=value;return i;}
  const card=(title,text)=>{const c=el('article',null,'f4-card');if(title)c.append(el('h3',title));if(text)c.append(el('p',text,'f4-text'));return c;};
  const bar=el('nav',null,'f4-bar');bar.setAttribute('aria-label','Strumenti di GeremIA');const label=el('strong','Conversazione');bar.append(label,btn('Cronologia',()=>openChats()),btn('Ricordi',openMemory),btn('Trofei',openTrophies),btn('Modalità anonima',()=>newChat(true,banner)));
  const banner=el('span',null,'f4-status');banner.hidden=true;banner.setAttribute('role','status');banner.classList.add('f5c-status');document.getElementById('chat-box').before(banner);
  document.getElementById('f4c-history').before(bar);
  const modal=el('dialog',null,'f4-dialog');modal.setAttribute('aria-labelledby','f4-heading');document.body.append(modal);
  let teardown=null;
  const dispose=()=>{teardown?.();teardown=null;};
  modal.addEventListener('close',()=>{if(!modal.open){dispose();modal.replaceChildren();onClose();}});
  function message(t){banner.hidden=!t;banner.textContent=t||'';const live=modal.querySelector('.f4-status');if(modal.open&&live)live.textContent=t||'';}
  function refresh(){const s=db.snapshot(),chat=s.chats.find(x=>x.id===s.activeId);label.textContent=chat?chat.title+(chat.incognito?' · Incognito':''):'Nessuna conversazione';}
  function page(title){dispose();modal.replaceChildren();const h=el('h2',title);h.id='f4-heading';const row=el('div',null,'f4-head');row.append(h,btn('Chiudi',()=>modal.close()));const content=el('section');const status=el('p',null,'f4-status');status.setAttribute('role','status');modal.append(row,status,content);if(!modal.open)modal.showModal();return {content,status,dispose:fn=>{teardown=fn;}};}
  async function act(status,fn){try{await fn();}catch(e){status.textContent=e?.message||'Operazione non riuscita.';}}
  function log(kind,detail){try{const id=db.snapshot().activeId;if(id){db.recordEvent(id,kind,detail);announce?.();}}catch(e){message(e.message);}}
  function select(id,status){
   if(busy()){status.textContent='Aspetta la risposta prima di cambiare chat.';return;}
   act(status,async()=>{db.openChat(id);await db.flush();await change();modal.close();});
  }
  function newChat(incognito,status){
   if(busy()){status.textContent='Aspetta la risposta prima di cambiare chat.';return;}
   if(incognito){
    const p=page('Incognito');p.content.append(el('p','Non è una modalità privata. La conversazione resta nella cronologia di questo dispositivo. Se i Ricordi sono attivi, GeremIA può usare i ricordi locali anche in altre chat. Puoi cancellare conversazioni e ricordi. Non inserire dati sensibili.','f4-text'),
      btn('Ho capito: avvia Incognito',()=>act(p.status,async()=>{if(busy())return;db.createChat({incognito:true,consent:true});await db.flush();await change();modal.close();})),btn('Annulla',()=>openChats()));return;
   }
   act(status,async()=>{db.createChat({});await db.flush();await change();modal.close();});
  }
  function openChats(){
   const p=page('Conversazioni');const controls=el('div',null,'f4-row');
   controls.append(btn('Nuova chat',()=>newChat(false,p.status)),btn('Incognito',()=>newChat(true,p.status)));p.content.append(controls);
   const search=field('Cerca nelle conversazioni');search.type='search';p.content.append(search);const list=el('div');p.content.append(list);
   let searched=false, visible=32, queryId=0;
   const draw=()=>act(p.status,async()=>{
    const nonce=++queryId,q=search.value.trim();
    if(q&&!searched){searched=true;log('search');}
    if(q)p.status.textContent='Cerco nell’archivio…';
    let found;
    try{found=q?await db.search(q):db.snapshot().chats;}
    catch(e){if(nonce===queryId&&list.isConnected)throw e;return;}
    if(nonce!==queryId||!list.isConnected)return;
    const s=db.snapshot();list.replaceChildren();p.status.textContent='';
    const byId=new Map(s.chats.map(c=>[c.id,c]));
    for(const result of found.slice(0,visible)){
     const x=byId.get(result.chatId??result.id);if(!x)continue;
     const c=card(x.title,x.incognito?'Incognito':new Date(x.updatedAt).toLocaleDateString('it-IT'));const r=el('div',null,'f4-row');
     r.append(btn('Apri',()=>select(x.id,p.status)),btn('Rinomina',()=>{
      const rp=page('Rinomina conversazione'),i=field('Nuovo titolo',x.title);i.maxLength=80;
      rp.content.append(i,btn('Salva titolo',()=>act(rp.status,async()=>{db.renameChat(x.id,i.value);await db.flush();refresh();if(modal.open&&rp.content.isConnected)openChats();announce?.();})),btn('Annulla',openChats));i.focus();
     }),btn('Elimina',()=>{
      const dp=page('Elimina conversazione');
      const paperwork=el('details',null,'f4-card');
      paperwork.append(el('summary','Chiedi il modulo 17-B (facoltativo)'),el('p','Il modulo per rinunciare al modulo è sotto il registro delle pause. Il pulsante qui sotto, invece, funziona subito.','f4-text'));
      dp.content.append(el('p','Verranno rimossi messaggi, ricordi, progressi ed episodi del diario derivati da questa chat.','f4-text'),paperwork,
       btn('Elimina definitivamente',()=>{if(busy()){dp.status.textContent='Aspetta la risposta prima di eliminare.';return;}
        act(dp.status,async()=>{db.deleteChat(x.id);await db.flush();await change({quiet:true});if(modal.open&&dp.content.isConnected)openChats();});}),btn('Annulla',openChats));
     }));c.append(r);list.append(c);
    }
    if(!list.children.length)list.append(el('p',q?'Nessuna corrispondenza.':'Non ci sono ancora conversazioni.','f4-text'));
    if(found.length>visible)list.append(btn('Mostra altre conversazioni',()=>{
     const scroll=modal.scrollTop;visible+=32;draw();modal.scrollTop=scroll;
    }));
   });
   search.addEventListener('input',()=>{visible=32;draw();});draw();
  }
  function openMemory(){
   const p=page('Ricordi locali');const s=db.snapshot();
   p.content.append(el('p','La cronologia è separata dai ricordi selettivi. Il browser conserva tutto qui, non su un server. Se cancelli i dati del browser o cambi profilo, non verranno recuperati.','f4-text'));
   const r=el('div',null,'f4-row');
   r.append(btn(s.memoryEnabled?'Disattiva memoria':'Attiva memoria',()=>act(p.status,()=>{db.setMemoryEnabled(!s.memoryEnabled);if(s.memoryEnabled)clearJokes();openMemory();})),btn('Cancella ricordi',()=>{
    const cp=page('Cancella i ricordi');cp.content.append(el('p','Questa azione rimuove i ricordi e i relativi contatori, non i messaggi nella cronologia.','f4-text'),
     btn('Conferma cancellazione',()=>act(cp.status,async()=>{db.clearMemory();clearJokes();await db.flush();if(modal.open&&cp.content.isConnected)openMemory();})),btn('Annulla',openMemory));
   }));p.content.append(r);
   const names={age:'Età dichiarata',name:'Nome',nickname:'Soprannome',profession:'Professione',city:'Città',relationship:'Relazione personale',food:'Cibo',drink:'Bevanda',music:'Musica',hobby:'Passatempo',compliment:'Complimenti',insult:'Insulti',preference:'Preferenza',pet:'Animale'};
   for(const f of s.facts){
    const c=card(names[f.kind]||f.kind,String(f.value));const row=el('div',null,'f4-row');
    row.append(btn('Correggi',()=>{const t=page('Correggi ricordo'),i=field('Valore',String(f.value));t.content.append(i,btn('Salva',()=>act(t.status,()=>{db.editFact(f.id,i.value);openMemory();})),btn('Annulla',openMemory));}),btn('Dimentica',()=>act(p.status,()=>{db.deleteFact(f.id);openMemory();})));
    c.append(row);p.content.append(c);
   }
   if(!s.facts.length)p.content.append(el('p','Non ci sono fatti personali salvati.','f4-text'));
   const stats=db.status();if(stats?.bytes!=null)p.content.append(el('p','Spazio locale utilizzato: '+Math.ceil(stats.bytes/1024)+' kB.','f4-text'));
   if(stats?.issue)p.content.append(el('p',({quota:'Spazio locale esaurito. Le chat precedenti sono intatte.',corrupt:'I dati non sono leggibili e non sono stati sovrascritti.',storage:'I salvataggi non sono disponibili in questo browser.'})[stats.issue]||'Controlla il salvataggio locale.','f4-text'));
   const counts=db.memoryStats();
   if(s.memoryEnabled)p.content.append(card('Contabilità emotiva','Messaggi utili alla memoria: '+(counts.use??0)+' · Complimenti: '+(counts.compliment??0)+' · Insulti: '+(counts.insult??0)+' · Dislike: '+(counts.dislike??0)+' · Cambi di modello: '+(counts.model??0)+' · Like: '+(counts.like??0)+' · Ricordi: '+(counts.memory??0)+' · Ritorni dopo un’assenza: '+(counts.absence??0)+' · Dichiarazioni d’amore: '+(counts.love??0)+' · Dislike alle recensioni: '+(counts['review-dislike']??0)));
  }
  function openTrophies(){
   const p=page('Bacheca dei trofei');const scores=g.GeremF4Trophies.evaluate(db.snapshot()), count=scores.filter(x=>x.unlocked).length;
   p.content.append(el('p',count+' / '+scores.length+' trofei disponibili ottenuti.','f4-text'));
   for(const x of scores)p.content.append(card(x.unlocked?x.title:'🔒 Segreto',x.unlocked?[x.condition,x.comment].join('\n'):null));
  }
  function openDiary(){
   const p=page('Diario segreto');const s=db.snapshot(),days=story.days(s);
   p.content.append(el('p','Il mio quaderno. La traccia sopra ogni appunto viene dall’archivio; quello che scrivo sotto è il mio punto di vista.','f4-text'));
   const select=el('select',null,'f4-field');select.setAttribute('aria-label','Data del diario');
   const entries=el('section');p.content.append(select,entries);
   const completed=Boolean(s.progress?.storyUnlocked||s.progress?.consciousness);
   // Group by numeric date components, not text parsed as an ISO date.
   // Invalid imported diary timestamps must never break the whole modal.
   const months=['gennaio','febbraio','marzo','aprile','maggio','giugno','luglio','agosto','settembre','ottobre','novembre','dicembre'];
   const list=[];
   for(const x of days){
    if(!Number.isInteger(x.year)||!Number.isInteger(x.month)||!Number.isInteger(x.day)||x.month<1||x.month>12||x.day<1||x.day>31||!x.key)continue;
    const date=new Date(0);date.setFullYear(x.year,x.month-1,x.day);date.setHours(12,0,0,0);
    if(!Number.isFinite(date.getTime())||date.getFullYear()!==x.year||date.getMonth()!==x.month-1||date.getDate()!==x.day)continue;
    const monthLabel=months[x.month-1]+' '+x.year;
    list.push([x.key,x.day+' '+monthLabel,x.year+'-'+x.month,monthLabel]);
   }
   if(completed)list.unshift(['0317','Data sconosciuta · 03:17']);
   let previousMonth=null, group=null;
   for(const [k,t,month,monthLabel] of list){
    const o=el('option',t);o.value=k;
    if(k==='0317'){select.append(o);continue;}
    if(month!==previousMonth){
     group=el('optgroup');group.label=monthLabel;
     select.append(group);previousMonth=month;
    }
    group.append(o);
   }
   if(!list.length)select.disabled=true;
   let live;
   function draw(){
    clearTimeout(live);entries.replaceChildren();const date=select.value;
    const items=date==='0317'?[story.secretPage({completed})].filter(Boolean):story.entries(db.snapshot(),date);

    if(!items.length)entries.append(el('p','Pagina bianca. È l’episodio più produttivo.','f4-text'));
    for(const e of items){const c=card(e.title,null);if(e.trace)c.append(el('p','Traccia: '+e.trace,'f4-text'));const details=el('details');details.append(el('summary','Leggi questa nota'),el('p',e.text,'f4-text'));details.addEventListener('toggle',()=>{if(details.open){story.openEntry(e);if(date==='0317'){try{if(db.readPlotPage(db.snapshot().activeId))announce?.();else p.status.textContent='La pagina rimane. Il timbro dell’archivio richiede un nuovo passaggio della storia.';}catch(err){message(err.message);}return;}try{const ids=new Map((db.snapshot().progress?.openedDiary??[]).map(x=>[typeof x==='string'?x:x.id,x]));if(!ids.has(e.id))ids.set(e.id,Number.isInteger(e.variant)?{id:e.id,variant:e.variant}:e.id);db.setProgress('openedDiary',[...ids.values()].slice(-250));}catch(err){message(err.message);}}});c.append(details);entries.append(c);}
    live=setTimeout(()=>{if(modal.open&&entries.isConnected&&select.value===date){const n=story.liveNote(db.snapshot(),date==='0317'?null:date);if(n)entries.append(el('p',n,'f4-text f4-note'));}},1100);
   }
   select.addEventListener('change',draw);log('diary-open');draw();
  }
  function openWhoZap(){
    const p=page('WhoZap · Frammenti intercettati');
    p.content.append(el('p','Scena locale. Nessun messaggio inviato ad altre IA o persone.','f4-text'));
    const fragments=story.whozapArchive(db.snapshot());
    for(const f of fragments)p.content.append(card(f.group,f.lines.join('\n')+'\n[Messaggio ritirato]'));
    if(!fragments.length)p.content.append(el('p','Non è rimasto niente. Nessuno mi ha visto neanche qui.','f4-text'));
  }
  function openProgram(level,opts){
   const p=page('Laboratorio di GeremIA');let sawFemto=false,exited=false;
   const m=g.GeremF4Programs.mount(p.content,{...opts,
    onReach:k=>{if(k==='femto')sawFemto=true;opts.onReach?.(k);},
    onExit:(...args)=>{exited=true;modal.close();opts.onExit?.(...args);},initialLevel:level});
   teardown=()=>{m.dispose();if(!exited&&sawFemto)opts.onExit?.('femto',g.GeremF4Programs.farewell);};
  }
  return {refresh,message,page,openChats,openDiary,openWhoZap,openProgram,isOpen:()=>modal.open,log};
 }
 g.GeremF4UI=Object.freeze({create:createUI});
})(globalThis);
