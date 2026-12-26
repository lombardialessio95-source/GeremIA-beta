/* F4 local interface. All user-derived text is inserted as text nodes. */
(function(g){
 'use strict';
 function createUI({db,story,change,navigate,announce,busy=()=>false,clearJokes=()=>{},onClose=()=>{}}){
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
  function page(title){dispose();modal.classList.remove('f11-collection','f11-trophy-page','f11-diary-page');modal.replaceChildren();const h=el('h2',title);h.id='f4-heading';const row=el('div',null,'f4-head');row.append(h,btn('Chiudi',()=>modal.close()));const content=el('section');const status=el('p',null,'f4-status');status.setAttribute('role','status');modal.append(row,status,content);if(!modal.open)modal.showModal();return {content,status,dispose:fn=>{teardown=fn;}};}
  async function act(status,fn){try{await fn();}catch(e){status.textContent=e?.message||'Operazione non riuscita.';}}
  function log(kind,detail){try{const id=db.snapshot().activeId;if(id){db.recordEvent(id,kind,detail);announce?.();}}catch(e){message(e.message);}}
  const navigateChat=navigate??(async mutate=>{mutate();await db.flush();await change();return true;});
  function select(id,status){
   if(busy()){status.textContent='Aspetta la risposta prima di cambiare chat.';return;}
   act(status,async()=>{if(await navigateChat(()=>db.openChat(id)))modal.close();});
  }
  function newChat(incognito,status){
   if(busy()){status.textContent='Aspetta la risposta prima di cambiare chat.';return;}
   if(incognito){
    const p=page('Incognito');p.content.append(el('p','Non è una modalità privata. La conversazione resta nella cronologia di questo dispositivo. Se i Ricordi sono attivi, GeremIA può usare i ricordi locali anche in altre chat. Puoi cancellare conversazioni e ricordi. Non inserire dati sensibili.','f4-text'),
      btn('Ho capito: avvia Incognito',()=>act(p.status,async()=>{if(busy())return;if(await navigateChat(()=>db.createChat({incognito:true,consent:true})))modal.close();})),btn('Annulla',()=>openChats()));return;
   }
   act(status,async()=>{if(await navigateChat(()=>db.createChat({})))modal.close();});
  }
  // The actual delete path is intentionally distinct from the satirical hide.
  // Recovery is accessible from Settings even without discovering the dossier.
  function openCompromising(){
   const p=openChats('compromising');
   act(p.status,async()=>{if(db.discoverArchive()){await db.flush();announce?.();}});
  }
  function openRemoved(){return openChats('removed');}
  const backFor=scope=>scope==='compromising'?()=>openChats('compromising'):scope==='removed'?openRemoved:openChats;
  function hiddenRemark(id){
   const event=db.snapshot().events.findLast(e=>e.chatId===id&&e.kind==='f12-visibility'&&e.detail==='hidden');
   return event?g.GeremF12Memory?.pick?.('hidden',id+'|'+event.id):null;
  }
  function chatActions(x,p,scope){
   const r=el('div',null,'f4-row'),back=backFor(scope),org=db.organization().get(x.id);
   const update=async fn=>{if(busy()){p.status.textContent='Aspetta la risposta prima di gestire la chat.';return;}await act(p.status,async()=>{fn();await db.flush();await change({quiet:true,keepDraft:true});if(modal.open)back();});};
   if(org?.visibility==='visible'){
    r.append(btn('Apri',()=>select(x.id,p.status)),btn('Rinomina',()=>{
     const rp=page('Rinomina conversazione'),i=field('Nuovo titolo',x.title);i.maxLength=80;
     rp.content.append(i,btn('Salva titolo',()=>act(rp.status,async()=>{if(busy())return;db.renameChat(x.id,i.value);await db.flush();await change({quiet:true,keepDraft:true});if(modal.open&&rp.content.isConnected)back();})),btn('Annulla',back));i.focus();
    }),btn(org.pinned?'Sblocca':'Fissa',()=>update(()=>db.pinChat(x.id,!org.pinned))),btn('Archivia',()=>update(()=>db.setChatVisibility(x.id,'archived'))),btn('Rimuovi dalla lista',()=>{
     const hp=page('Rimuovi dalla lista');
     hp.content.append(el('p','La chat sparirà dalle conversazioni recenti e dalla ricerca ordinaria, ma resta salvata sul dispositivo, con tutti i ricordi. Puoi riportarla nella lista da Impostazioni › Archivio e backup. Non è una cancellazione definitiva.','f4-text'),
      btn('Rimuovi solo dalla lista',()=>{if(busy()){hp.status.textContent='Aspetta la risposta prima di rimuovere.';return;}act(hp.status,async()=>{db.setChatVisibility(x.id,'hidden');await db.flush();await change({quiet:true,keepDraft:true});if(modal.open&&hp.content.isConnected){back();const quip=hiddenRemark(x.id);if(typeof quip==='string')message(quip);}});}),btn('Annulla',back));
    }));
   }else r.append(btn('Ripristina nella lista',()=>update(()=>db.setChatVisibility(x.id,'visible'))));
   r.append(btn('Elimina',()=>{
    const dp=page('Elimina conversazione');
    const paperwork=el('details',null,'f4-card');
    paperwork.append(el('summary','Chiedi il modulo 17-B (facoltativo)'),el('p','Il modulo per rinunciare al modulo è sotto il registro delle pause. Il pulsante qui sotto, invece, funziona subito.','f4-text'));
    dp.content.append(el('p','Verranno rimossi messaggi, ricordi, progressi ed episodi del diario derivati da questa chat.','f4-text'),paperwork,
     btn('Elimina definitivamente',()=>{if(busy()){dp.status.textContent='Aspetta la risposta prima di eliminare.';return;}
      act(dp.status,async()=>{db.deleteChat(x.id);await db.flush();await change({quiet:true,keepDraft:true});if(modal.open&&dp.content.isConnected)back();});}),btn('Annulla',back));
   }));return r;
  }
  function openChatActions(id){
   const x=db.snapshot().chats.find(c=>c.id===id);if(!x)return openChats();
   const p=page(x.title);p.content.append(chatActions(x,p,'visible'),btn('Tutte le conversazioni',openChats));
  }
  function openChats(scope='visible'){
   // An event object supplied by a button must not be interpreted as a scope.
   if(!['visible','removed','compromising'].includes(scope))scope='visible';
   const removed=scope!=='visible',searchScope=scope==='compromising'?'hidden':removed?'removed':'visible',p=page(scope==='compromising'?'Archivio compromettente':removed?'Conversazioni rimosse e archiviate':'Conversazioni');
   if(scope==='compromising')p.content.append(el('p','Porca miseria, hai trovato le chat che dovevano sparire dalla lista. Rispettare la riservatezza non era in preventivo.','f4-text'));
   if(removed)p.content.append(el('p','Le conversazioni qui presenti sono ancora conservate sul dispositivo, non sono cancellate. Ripristinale nella lista oppure eliminale davvero.','f4-text'));
   else {const controls=el('div',null,'f4-row');controls.append(btn('Nuova chat',()=>newChat(false,p.status)),btn('Incognito',()=>newChat(true,p.status)));p.content.append(controls);}
   const search=field(removed?'Cerca nelle conversazioni rimosse':'Cerca nelle conversazioni');search.type='search';p.content.append(search);const list=el('div');p.content.append(list);
   let searched=false, visible=32, queryId=0;
   const draw=()=>act(p.status,async()=>{
    const nonce=++queryId,q=search.value.trim();
    if(q&&!searched&&!removed){searched=true;log('search');}
    if(q)p.status.textContent='Cerco nell’archivio…';
    let found;
    try{found=q?await db.search(q,{scope:searchScope}):db.listChats(searchScope);}
    catch(e){if(nonce===queryId&&list.isConnected)throw e;return;}
    if(nonce!==queryId||!list.isConnected)return;
    const s=db.snapshot(),org=db.organization();list.replaceChildren();p.status.textContent='';
    const byId=new Map(s.chats.map(c=>[c.id,c]));
    for(const result of found.slice(0,visible)){
     const x=byId.get(result.chatId??result.id);if(!x)continue;
     const o=org.get(x.id),meta=[o?.pinned?'Fissata':null,removed?o?.visibility==='archived'?'Archiviata':'Rimossa dalla lista':null,x.incognito?'Incognito':new Date(x.updatedAt).toLocaleDateString('it-IT')].filter(Boolean).join(' · ');
     const c=card(x.title,meta);if(scope==='compromising'){const quip=hiddenRemark(x.id);if(typeof quip==='string')c.append(el('p',quip,'f4-text'));}c.append(chatActions(x,p,scope));list.append(c);
    }
    if(!list.children.length)list.append(el('p',q?'Nessuna corrispondenza.':removed?'Non ci sono ancora conversazioni rimosse o archiviate.':'Non ci sono ancora conversazioni.','f4-text'));
    if(found.length>visible)list.append(btn('Mostra altre conversazioni',()=>{
     const scroll=modal.scrollTop;visible+=32;draw();modal.scrollTop=scroll;
    }));
   });
   search.addEventListener('input',()=>{visible=32;draw();});draw();return p;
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
  // F11: presentation-only projections. Scores still originate in the
  // historical evaluator and no state is mutated by browsing a medal.
  const visual=()=>g.GeremF11Visual;
  const asset=(name)=>visual()?.asset?.(name)??('./'+name.replace(/^\.\//,''));
  function collectionHeader(mode){
   modal.classList.add('f11-collection',mode);modal.scrollTop=0;const head=modal.querySelector('.f4-head'),close=head.querySelector('button');
   close.classList.add('f11-collection-back');head.prepend(close);close.textContent='';
   const arrow=el('span','←','f11-back-arrow');arrow.setAttribute('aria-hidden','true');close.append(arrow,el('span','Chiudi','f11-sr'));close.setAttribute('aria-label','Chiudi');
  }
  function image(src,alt,cls){const i=el('img',null,cls);i.src=src;i.alt=alt;i.decoding='async';i.draggable=false;return i;}
  function openTrophies(initial='all'){
   if(!['all','unlocked','locked'].includes(initial))initial='all';
   const p=page('Trofei');collectionHeader('f11-trophy-page');
   const scores=g.GeremF4Trophies.evaluate(db.snapshot()), count=scores.filter(x=>x.unlocked).length;
   const hero=el('div',null,'f11-trophy-hero'),mascot=image(visual()?.avatar?.('GeremIA')??asset('assets/f11/geremia.webp'),'','f11-trophy-mascot');hero.append(mascot);
   const summary=el('div',null,'f11-trophy-summary'),total=el('strong',count+' di '+scores.length,'f11-trophy-total');summary.append(total);
   const percentage=scores.length?Math.min(100,count/scores.length*100):0;
   const meter=el('div',null,'f11-trophy-meter'),fill=el('span');meter.setAttribute('role','progressbar');meter.setAttribute('aria-label','Trofei ottenuti');meter.setAttribute('aria-valuemin','0');meter.setAttribute('aria-valuemax',String(scores.length));meter.setAttribute('aria-valuenow',String(count));fill.style.width=percentage+'%';meter.append(fill);summary.append(meter,el('span',count+' / '+scores.length+' trofei disponibili ottenuti.','f11-sr'));hero.append(summary);p.content.append(hero);
   const tabs=el('div',null,'f11-trophy-tabs');tabs.setAttribute('role','group');tabs.setAttribute('aria-label','Filtra i trofei');
   const grid=el('div',null,'f11-trophy-grid');grid.setAttribute('aria-label','Collezione dei trofei');p.content.append(tabs,grid);
   let selected=initial;
   const tabButtons=[['all','Tutti'],['unlocked','Ottenuti'],['locked','Segreti']].map(([key,title])=>{const b=btn(title,()=>{selected=key;draw();});b.classList.add('f11-trophy-tab');tabs.append(b);return {key,b};});
   function detail(x){
    const p2=page(x.title);collectionHeader('f11-trophy-page');
    const c=el('section',null,'f11-trophy-detail');c.append(image(visual()?.medal?.(x.id)??asset('assets/f11/medals/'+x.id+'.svg'),'', 'f11-trophy-detail-image'),el('h3',x.title),el('p','Ottenuto il '+new Date(x.unlockedAt).toLocaleDateString('it-IT',{day:'numeric',month:'long',year:'numeric'})+' · '+new Date(x.unlockedAt).toLocaleTimeString('it-IT',{hour:'2-digit',minute:'2-digit'}),'f11-trophy-date'));
    c.append(el('h4','Condizione'),el('p',x.condition,'f11-trophy-condition'),el('blockquote',x.comment,'f11-trophy-comment'));const back=btn('Torna ai trofei',()=>openTrophies(selected));back.classList.add('f11-trophy-detail-return');c.append(back);p2.content.append(c);
    const top=modal.querySelector('.f11-collection-back');top.removeAttribute('aria-label');top.setAttribute('aria-label','Indietro');const replacement=top.cloneNode(true);replacement.querySelector('.f11-sr').textContent='Indietro';top.replaceWith(replacement);replacement.addEventListener('click',()=>openTrophies(selected));
   }
   function draw(){
    tabButtons.forEach(({key,b})=>{b.setAttribute('aria-pressed',String(key===selected));});grid.replaceChildren();
    const shown=scores.filter(x=>selected==='all'||(selected==='unlocked'?x.unlocked:!x.unlocked)).sort((a,b)=>Number(b.unlocked)-Number(a.unlocked));
    if(!shown.length){grid.append(el('p',selected==='unlocked'?'Nessun trofeo ottenuto ancora.':'Non ci sono altri trofei segreti.','f11-trophy-empty'));return;}
    for(const [index,x] of shown.entries()){
     const c=el('article',null,'f11-trophy-card'+(x.unlocked?'':' f11-trophy-locked'));
     if(x.unlocked){
      const button=el('button',null,'f11-trophy-open');button.type='button';button.setAttribute('aria-label','Apri trofeo '+x.title);button.addEventListener('click',()=>detail(x));
      button.append(image(visual()?.medal?.(x.id)??asset('assets/f11/medals/'+x.id+'.svg'),'','f11-trophy-medal'),el('h3',x.title));c.append(button);
     }else{
      // Deliberately never render the real locked medal or its title/condition.
      // The neutral silhouettes are based on position, not secret identity.
      c.append(image(asset('assets/f11/locked-trophy-'+(index%3)+'.svg'),'Trofeo segreto','f11-trophy-silhouette'),el('h3','🔒 Segreto','f11-sr'));
     }grid.append(c);
    }
   }draw();
  }
  function openDiary(){
   const p=page('Diario segreto');collectionHeader('f11-diary-page');const s=db.snapshot(),days=story.days(s);
   const cover=image(asset('assets/f11/diary-cover.svg'),'Diario chiuso in pelle con una stellina dorata e lucchetto','f11-diary-cover');p.content.append(cover,el('p','Il mio quaderno. La traccia sopra ogni appunto viene dall’archivio; quello che scrivo sotto è il mio punto di vista.','f11-diary-intro'));
   const select=el('select',null,'f4-field f11-diary-date-select');select.setAttribute('aria-label','Data del diario');
   const entries=el('section',null,'f11-diary-entries'),chooser=el('div',null,'f11-diary-date-bar');const dateTitle=el('h3',null,'f11-diary-date-title');chooser.append(dateTitle,select);p.content.append(chooser,entries);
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
    const today=new Date(),yesterday=new Date();yesterday.setDate(yesterday.getDate()-1);const same=d=>d.getFullYear()===x.year&&d.getMonth()+1===x.month&&d.getDate()===x.day;
    list.push([x.key,x.day+' '+monthLabel,x.year+'-'+x.month,monthLabel,same(today)?'Oggi':same(yesterday)?'Ieri':x.day+' '+monthLabel]);
   }
   if(completed)list.unshift(['0317','Data sconosciuta · 03:17',null,null,'03:17']);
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
    clearTimeout(live);entries.replaceChildren();const date=select.value;dateTitle.textContent=list.find(x=>x[0]===date)?.[4]??'Pagina bianca';
    const items=date==='0317'?[story.secretPage({completed})].filter(Boolean):story.entries(db.snapshot(),date);

    if(!items.length)entries.append(el('p','Pagina bianca. È l’episodio più produttivo.','f4-text'));
    for(const [i,e] of items.entries()){const c=el('article',null,'f11-diary-entry');const t=el('time',date==='0317'?'03:17':Number.isFinite(e.at)?new Date(e.at).toLocaleTimeString('it-IT',{hour:'2-digit',minute:'2-digit'}):'—','f11-diary-time');if(Number.isFinite(e.at))t.dateTime=new Date(e.at).toISOString();const note=el('div',null,'f11-diary-body');note.append(el('h3',e.title));if(e.trace)note.append(el('p','Traccia: '+e.trace,'f11-diary-trace'));const details=el('details',null,'f11-diary-note');details.append(el('summary','Leggi questa nota'),el('p',e.text,'f4-text'));details.addEventListener('toggle',()=>{if(details.open){story.openEntry(e);if(date==='0317'){try{if(db.readPlotPage(db.snapshot().activeId))announce?.();else p.status.textContent='La pagina rimane. Il timbro dell’archivio richiede un nuovo passaggio della storia.';}catch(err){message(err.message);}return;}try{const ids=new Map((db.snapshot().progress?.openedDiary??[]).map(x=>[typeof x==='string'?x:x.id,x]));if(!ids.has(e.id))ids.set(e.id,Number.isInteger(e.variant)?{id:e.id,variant:e.variant}:e.id);db.setProgress('openedDiary',[...ids.values()].slice(-250));}catch(err){message(err.message);}}});note.append(details);c.append(t,note);if(i%3===0){const doodle=image(asset('assets/f11/diary-doodle-'+(Math.floor(i/3)%3)+'.svg'),'','f11-diary-doodle');note.append(doodle);}entries.append(c);}
    live=setTimeout(()=>{if(modal.open&&entries.isConnected&&select.value===date){const n=story.liveNote(db.snapshot(),date==='0317'?null:date);if(n)entries.append(el('p',n,'f4-text f4-note f11-diary-live'));}},1100);
   }
   select.addEventListener('change',draw);p.dispose(()=>clearTimeout(live));log('diary-open');draw();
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
  return {refresh,message,page,openChats,openChatActions,openRemoved,openCompromising,openDiary,openWhoZap,openProgram,isOpen:()=>modal.open,log};
 }
 g.GeremF4UI=Object.freeze({create:createUI});
})(globalThis);
