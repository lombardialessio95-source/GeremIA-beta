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
  other:'Prima distinguerei quello che sappiamo da quello che vogliamo scoprire. A indovinare posso anche stare seduto.'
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
 // Classify subject families, allowing Italian inflections and one ordinary
 // typo on distinctive longer words. Nothing leaves the tool or the dialog.
 const themes=[
  {id:'cattle',words:'mucca mucche bovino bovini bovina bovine vacca vacche vitello vitelli mandria mandrie manzo',topic:'Al pascolo', cards:[
   ['Gazzetta della mandria','La mandria si è riunita per discutere la qualità dell’erba. La mozione «ce n’è ancora» è passata senza obiezioni.'],
   ['Quaderno del casaro','La produzione del latte è stata rimandata al prossimo aggiornamento della mucca. Il vitello ha chiesto di essere informato a cose fatte.'],
   ['Previsioni sul pascolo','Possibili spostamenti di mandrie nel pomeriggio. Traffico rallentato dove il sentiero sembra più commestibile.']],
   frames:['Stai chiedendo del latte, del comportamento della mandria o dell’allevamento? Non sono lo stesso problema, anche se hanno tutti la coda.','Per ragionarci, separerei dove vivono i bovini, cosa mangiano e a cosa serve l’allevamento. Le mucche intanto non attendono il mio parere per ruminare.','Un animale al pascolo non è una confezione di latte con le zampe. Dimmi se vuoi capire la vita della mandria o come funziona il lavoro di chi la alleva.']},
  {id:'castle',words:'castello castelli fortezza fortezze rocca rocche maniero manieri borgo roccaforte cittadella bastione',topic:'Dentro le mura',cards:[
   ['Bollettino del ponte levatoio','Il ponte è aperto, ma soltanto a discussioni sulla sua eventuale apertura.'],
   ['Archivio delle fortezze','Il mastio è ancora al suo posto. Il custode sostiene che sia per questo che si chiama immobile.'],
   ['Guida ai fossati','La visita parte dalle mura. Per il fossato è vivamente consigliato restare dalla parte delle mura.']],
   frames:['Per capire un castello partirei da ciò che difendeva: dove sta, come si entra e chi viveva dentro. Ponte levatoio e panorama non fanno lo stesso mestiere.','Distinguiamo il castello come fortificazione da quello che oggi si visita: mura e accessi aiutano a capire l’uso di allora, non gli orari di adesso.','Prima chiederei dove sorge: una rocca sulla collina usa il terreno in modo diverso da una fortezza di pianura. La fatica di arrivarci, invece, è patrimonio di entrambe.']},
  {id:'weather',words:'pioggia grandine temporale meteo nebbia precipitazioni nevicata neve vento bufera',topic:'Tra le nuvole',cards:[
   ['Bollettino del davanzale','Il temporale non si è presentato alla riunione. Ha mandato il rumore.'],
   ['Unione degli ombrelli','Il vento chiede che gli ombrelli vengano aperti solo verso il basso. Discussione rinviata.'],
   ['Osservatorio del cortile','Il pluviometro va svuotato quando è pieno. L’osservatore, prima di bagnarsi.']],
   frames:['Se ti serve sapere cosa succede oggi, qui non ho previsioni aggiornate. Per interpretare una previsione separa luogo, fascia oraria e fenomeno: non è tutto un unico nuvolone.','Distingui quello che vedi adesso da quello che vuoi prevedere. Il cielo scuro è un indizio; non è il verbale della pioggia con ora e firma.']},
  {id:'music',words:'chitarra pianoforte musica canzone suonare accordi spartito concerto note tromba violino',topic:'Prove sonore',cards:[
   ['Partitura del silenzio','L’introduzione prevede quattro battute d’attesa. È il brano in cui do il meglio.'],
   ['Registro degli accordi','La chitarra propone una mediazione: si cambia un dito per volta e nessuno chiama la polizia.'],
   ['Bollettino del metronomo','È stato trovato un tempo comune. Resta da convincerlo a non scappare.']],
   frames:['Separerei ritmo e note: suona prima lentamente il passaggio che inciampa. Se rallenti e inciampa ancora, sappiamo almeno dove mandare i soccorsi musicali.','Prima scegli un obiettivo musicale: tenere il tempo, cambiare un accordo o riconoscere una melodia. Fare tutto insieme è un modo elegante di non sapere quale cosa è andata male.']},
  {id:'garden',words:'giardino prato orto coltivare innaffiare pianta piante vaso erba basilico germoglio semi foglie',topic:'Vita nel vaso',cards:[
   ['Il quotidiano del terriccio','Il vaso chiede più luce, ma non vuole pronunciarsi ufficialmente sul davanzale.'],
   ['Verbali delle radici','L’innaffiatoio ha invaso la seduta. Si cerca un rappresentante del drenaggio.'],
   ['Rassegna foglie','La pianta ha voltato pagina. Che nel suo caso vuol dire che ha fatto una foglia.']],
   frames:['Non sapendo la specie, non indovino acqua e luce. Guarderei quando cambia il terreno e come reagiscono le foglie a una modifica per volta. Le radici non leggono tutorial.','Coltivando in vaso, una cosa osservabile è quanto a lungo rimane umido il terreno. Aggiungere acqua ogni volta che guardi la pianta non è ancora un metodo.']}
 ];
 function nearWord(a,b){
  if(a===b)return true;
  if(Math.abs(a.length-b.length)>1 || Math.min(a.length,b.length)<5)return false;
  if(a.length===b.length){const diff=[...a].map((c,i)=>c!==b[i]?i:-1).filter(i=>i>=0);return diff.length===1 || diff.length===2&&diff[1]===diff[0]+1&&a[diff[0]]===b[diff[1]]&&a[diff[1]]===b[diff[0]];}
  const [big,small]=a.length>b.length?[a,b]:[b,a];let i=0;while(i<small.length&&big[i]===small[i])i++;return big.slice(i+1)===small.slice(i);
 }
 const clusters=themes.map(x=>[x,x.words.split(' ')]);
 function subject(q){
  const words=norm(q).match(/[a-z]+/g)||[];
  for(const [x,aliases] of clusters)if(words.some(w=>aliases.includes(w)))return x;
  const old=category(q);
  if(old!=='other')return {id:old,topic:({computing:'Fra cavi e processi',food:'Ai fornelli',places:'Sul percorso',office:'Sul lavoro'})[old],cards:fakeResults[old],frames:[conclusion[old]]};
  for(const [x,aliases] of clusters)if(words.some(w=>aliases.some(a=>nearWord(w,a))))return x;
  // Never reuse raw text, links, IDs or unusual all-caps tokens in mock cards.
  // Show short, safe unknown subjects only as a local label, not a result.
  let label=String(q??'').trim().normalize('NFC').replace(/^(?:(?:per favore|puoi cercare|fammi una ricerca|vorrei capire|dimmi qualcosa|parlami|cerca)(?: di| su)?[ ,:]+)+/iu,'').replace(/[?!.]+$/,'').trim();
  if(!/^[\p{L}]+(?: +[\p{L}]+){0,4}$/u.test(label)||label.length>36||label===label.toUpperCase()&&label.length>5||/\b(?:password|segreto|token|credenziali|chiave)\b/i.test(label))label='';
  const t=norm(q);
  const intent=/\b(?:quanto|prezzo|costa|spesa)\b/.test(t)?'price':/\b(?:come|procedura|fare|faccio)\b/.test(t)?'method':/\b(?:perche|motivo|causa)\b/.test(t)?'cause':'brief';
  const base={
   price:['Un prezzo senza unità o periodo non dice molto. Prima separerei quantità, prezzo per unità e spesa totale. La mia stima, intanto, è in ferie.','Listino incompleto','Manca il prezzo per unità. Resta disponibile il numero per ritirarlo.'],
   method:['Prima chiarirei risultato e punto di partenza. Poi proverei il passaggio più piccolo e reversibile. Il resto non guadagna autorevolezza soltanto perché è lungo.','La via più corta','La procedura è stata ridotta a un primo tentativo. Gli altri passaggi non hanno ancora accettato.'],
   cause:['Una causa non è una coincidenza con la giacca. Prova a cambiare una condizione alla volta e guarda se cambia il risultato.','Premesse e sospetti','Due fatti vicini nel bollettino chiedono di essere separati: nessuno dei due vuole farsi carico dell’altro.'],
   brief:[conclusion.other,'Punto di partenza','Per il fascicolo servirebbe un dettaglio verificabile. Ci si può accontentare del solo titolo, ma poi non lamentiamoci con l’archivista.']
  }[intent];
  return {id:'other',topic:label,cards:[[base[1],base[2]],...fakeResults.other.slice(1)],frames:[base[0]]};
 }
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
  const waves=new Map();
  const advance=key=>{const current=waves.get(key)??0;waves.set(key,current+1);return current;};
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
   const p=open('Ricerca web');
   p.out.append(el('p','Risultati inventati qui, non fonti web. La ricerca non viene inviata.','f4-text'));
   const outcomes=el('div');
   queryForm('Che cosa cerchi?', 'Cerca',p,q=>{
    outcomes.replaceChildren();
    const model=subject(q);const n=advance('web:'+model.id)%model.cards.length;
    if(model.topic)outcomes.append(el('h3',model.topic));
    for(const [title,desc] of model.cards.slice(n).concat(model.cards.slice(0,n))){const card=el('article',null,'f4-card');card.append(el('h3',title),el('p',desc,'f4-text'));outcomes.append(card);}
    p.status.textContent='Tre voci. La prima è già in pausa.';
   });
   p.out.append(outcomes);
  }
  function openAttachment(){
   if(block())return;
   const p=open('Analisi allegato');
   p.out.append(el('p','Uso solo tipo e dimensione. Non leggo, salvo né invio il file.','f4-text'));
   const input=el('input',null,'f4-field');input.type='file';input.setAttribute('aria-label','Scegli un file locale');
   const result=el('article',null,'f4-card');
   input.addEventListener('change',()=>{
    const f=input.files?.[0];if(!f||!p.active())return;
    const {size,type}=f; input.value='';
    const a=describeFile({size,type});
    result.replaceChildren(el('h3',a.kind+' · '+a.rounded),el('p',a.remark,'f4-text'));
    p.status.textContent='Il fascicolo è in regola. Il fascicolo non era d’accordo.';
    if(p.id)event('tool-attachment',p.id);
   });
   p.out.append(input,result);
  }
  function openThought(){
   if(block())return;
   const p=open('Ragionamento approfondito');
   const result=el('p',null,'f4-text');
   const skip=b('Salta alla conclusione',()=>{});skip.hidden=true;
   p.out.append(el('p','Commento locale. Non è una verifica delle fonti.','f4-text'));
   queryForm('Su cosa devo perdere tempo?', 'Comincia a pensare',p,(q,go)=>{
    if(!p.active()||acting)return;
    const model=subject(q), phase=advance('thought:'+model.id)%model.frames.length;
    const steps=['Apro il fascicolo.',model.topic?'Mi concentro su '+model.topic+'.':'Distinguo la matita dal problema.','Tolgo dal tavolo le certezze gratuite.'];
    acting=true;go.disabled=true;skip.hidden=false;result.textContent='';
    const finish=()=>{
     if(timer!==null){g.clearTimeout(timer);timer=null;}
     if(!p.active())return;
     acting=false;go.disabled=false;skip.hidden=true;skip.onclick=null;
     p.status.textContent='Parere depositato.';
     result.textContent=model.frames[phase];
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
   const p=open('Voce avanzata');
   const orb=el('div','✦','f4c-orb');orb.setAttribute('aria-hidden','true');
   const transcript=el('p',null,'f4-text');transcript.setAttribute('aria-live','polite');
   p.out.append(el('p','Audio locale. Nessun accesso al microfono.','f4-text'),orb,
    b('Avvia audio',()=>{
     if(!p.active()||acting||block())return;
     acting=true;voiceActive=true;orb.dataset.active='true';
     const [fx,line]=voiceScripts[voiceCount++%voiceScripts.length];
     stopAudio();effect(fx);
     p.status.textContent='GeremIA prende fiato…';
     later(()=>{
      if(!p.active())return;
      acting=false;orb.dataset.active='false';
      transcript.textContent=line;
      p.status.textContent=speak(line)?'Audio in riproduzione.':'Voce locale non disponibile o spenta. Ecco il testo.';
      if(p.id)event('tool-voice',p.id);
     },950);
    }),b('Interrompi audio',()=>{
     if(timer!==null){g.clearTimeout(timer);timer=null;}
     stopAudio();acting=false;voiceActive=false;
     orb.dataset.active='false';p.status.textContent='Riproduzione interrotta.';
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
    stop();initial=[e.clientX,e.clientY];press=setTimeout(()=>{more.open=true;},520);
   });
   bubble?.addEventListener('pointermove',e=>{if(press&&Math.hypot(e.clientX-initial[0],e.clientY-initial[1])>9)stop();});
   for(const event of ['pointerup','pointercancel','pointerleave'])bubble?.addEventListener(event,stop);
   bubble?.addEventListener('contextmenu',e=>{if(e.pointerType==='touch'){e.preventDefault();more.open=true;}});
   more.addEventListener('keydown',e=>{if(e.key==='Escape'&&more.open){e.preventDefault();more.open=false;trigger.focus();}});
   actions.addEventListener('click',e=>{if(e.target.closest('button'))more.open=false;});
   actions.append(b('Copia',()=>confirmCopy(String(text),id)));
   if(!['program','reboot','voice','whozap','diary-cite','private-redacted','story-f4d'].includes(kind))actions.append(b('Rigenera',()=>requestRegen(String(text),id)));
  }
  for(const [label,action] of [['Ricerca web',openWeb],['Allegato',openAttachment],['Ragiona',openThought],['Voce avanzata',openVoice]])mount.append(b(label,action));
  return Object.freeze({cancel,decorate,openWeb,openAttachment,openThought,openVoice});
 }
 g.GeremF4Tools=Object.freeze({install,category,subject,describeFile,regeneration,toast});
 if(typeof module!=='undefined')module.exports=g.GeremF4Tools;
})(globalThis);
