(() => {
  if (!isSecureContext || !/^https?:$/.test(location.protocol) || !navigator.serviceWorker) return;
  const sw = navigator.serviceWorker;
  const communicate = (worker, message, timeout=2500) => new Promise(resolve => {
    if (!worker) return resolve(null);
    const channel=new MessageChannel();
    const finish=value=>{clearTimeout(timer);channel.port1.close();resolve(value);};
    const timer=setTimeout(()=>finish(null),timeout);
    channel.port1.onmessage=e=>finish(e.data);
    try { worker.postMessage(message,[channel.port2]); } catch { finish(null); }
  });
  let registration, busy=false, activation=null, checking=null, watched=null;
  let revision, checkButton, applyButton, status, notice;
  function show(text) { if(status) status.textContent=text; }
  function controls(){
    if(checkButton)checkButton.disabled=!registration||busy;
    if(applyButton)applyButton.disabled=!registration?.waiting||!sw.controller||busy;
    if(notice)notice.hidden=!registration?.waiting||!sw.controller;
  }
  async function version(){
    const hash=await communicate(sw.controller,'geremia-shell-version');
    if(revision)revision.textContent=typeof hash==='string'&&/^[a-f0-9]{64}$/.test(hash)
      ? 'Versione installata: '+hash.slice(0,12)
      : 'Versione installata: non ancora disponibile in questa scheda';
  }
  const installResult=(worker)=>new Promise(resolve=>{
    if(!worker||['installed','redundant','activated'].includes(worker.state))return resolve(worker?.state??null);
    const changed=()=>{if(['installed','redundant','activated'].includes(worker.state))done(worker.state);};
    const done=value=>{clearTimeout(timer);worker.removeEventListener('statechange',changed);resolve(value);};
    const timer=setTimeout(()=>done('pending'),16000);
    worker.addEventListener('statechange',changed);
  });
  async function search(){
    if(!registration||busy)return;
    if(navigator.onLine===false)return show('Non riesco a verificare gli aggiornamenti. Puoi continuare con questa versione.');
    busy=true; controls(); show('Verifica in corso…');
    try{
      checking=null;
      await registration.update();
      const worker=registration.installing??checking;
      const result=await installResult(worker);
      if(registration.waiting)show('Aggiornamento pronto.');
      else if(result==='redundant')show('Download non completato. La versione attuale resta utilizzabile.');
      else if(result==='pending'||result==='installed')show('Download in corso. Riprova tra poco.');
      else show('Nessun aggiornamento disponibile.');
    }catch{show('Non riesco a verificare gli aggiornamenti. Puoi continuare con questa versione.');}
    finally{busy=false;controls();}
  }
  async function apply(){
    if(!registration?.waiting||!sw.controller||busy)return;
    const old=sw.controller, next=registration.waiting;
    const hook=window.GeremPwaBeforeUpdate;
    if(typeof hook!=='function')return show('Prima attendi che la chat sia pronta.');
    busy=true;controls();show('Salvataggio delle conversazioni…');
    let unlock;
    try{
      unlock=await hook();
      if(typeof unlock!=='function')return show('Invia o svuota la bozza e attendi la fine delle operazioni.');
      if(registration.waiting!==next||sw.controller!==old)return show('L’aggiornamento è cambiato. Riprova.');
      activation=next;
      const reply=await communicate(next,'geremia-shell-activate',6500);
      if(reply==='accepted'){
        const active=await new Promise(resolve=>{
          const done=()=>{if(registration.active!==next||next.state!=='activated')return;clearTimeout(timer);clearInterval(poll);resolve(true);};
          const timer=setTimeout(()=>{clearInterval(poll);resolve(false);},10000);
          const poll=setInterval(done,100);done();
        });
        if(active){location.reload();return;}
        show('Aggiornamento avviato. Quando hai finito di scrivere, riapri la scheda.');
      }else if(reply==='other-clients')show('Chiudi le altre schede di GeremIA, poi riprova.');
      else show('Impossibile attivare da qui. Chiudi e riapri GeremIA quando hai finito.');
    }catch{show('Salvataggio non confermato. Nessun aggiornamento avviato.');}
    finally{activation=null;unlock?.();busy=false;controls();}
  }
  function mount(){
    const panel=document.querySelector('[data-pwa-settings]');
    if(!panel)return;
    const button=(label,fn)=>{const b=document.createElement('button');b.type='button';b.className='f4-btn';b.textContent=label;b.onclick=fn;return b;};
    revision=document.createElement('p');status=document.createElement('p');
    status.setAttribute('role','status');
    checkButton=button('Cerca aggiornamenti',search);applyButton=button('Aggiorna ora',apply);
    panel.append(revision,checkButton,applyButton,status);
    notice=document.createElement('aside');notice.className='pwa-update';notice.dataset.pwaUpdate='';
    notice.append('Aggiornamento pronto. Puoi installarlo dalle impostazioni quando hai finito di scrivere. ',button('Ho capito',()=>notice.remove()));
    document.body.append(notice);
    controls();void version();
  }
  window.addEventListener('load',async()=>{
    mount();
    try {
      registration=await sw.register('./sw.js',{scope:'./',updateViaCache:'none'});
      function watch(){
        const worker=registration.installing;
        if(!worker||watched===worker)return;
        watched=worker;if(busy)checking=worker;
        worker.addEventListener('statechange',()=>{
          controls();if(registration.waiting&&!busy)show('Aggiornamento pronto.');
        });
      }
      registration.addEventListener('updatefound',watch);watch();
      sw.addEventListener('controllerchange',()=>{if(!activation){controls();void version();}});
      window.addEventListener('online',()=>{void registration.update().catch(()=>{});});
      controls();if(registration.waiting)show('Aggiornamento pronto.');
    }catch{show('Aggiornamenti PWA non disponibili in questa apertura.');}
  },{once:true});
})();

