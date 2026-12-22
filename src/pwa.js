/* One verified, complete shell at a time; activation never clears origin-wide data. */
(() => {
  const hasSw=globalThis.isSecureContext&&/^https?:$/.test(location.protocol)&&navigator.serviceWorker;
  const sw=hasSw?navigator.serviceWorker:null;
  const profile=window.GeremPwaProfile;
  const expected=window.GeremPwaBuild;
  const valid=s=>typeof s==='string'&&/^[a-f0-9]{64}$/.test(s);
  function communicate(worker,message,timeout=2600){
    return new Promise(resolve=>{
      if(!worker)return resolve(null);
      const channel=new MessageChannel();
      const finish=value=>{clearTimeout(timer);channel.port1.close();resolve(value);};
      const timer=setTimeout(()=>finish(null),timeout);
      channel.port1.onmessage=e=>finish(e.data);
      try{worker.postMessage(message,[channel.port2]);}catch{finish(null);}
    });
  }
  window.GeremPwaBoot=(async()=>{
    if(!profile?.beta)return;
    const controller=sw?.controller;
    const meta=controller?await communicate(controller,'geremia-shell-meta-v2'):null;
    await profile.prepare(sw?.controller===controller?meta:null);
  })();
  void window.GeremPwaBoot.catch(()=>{}); // Startup shows the actual blocking error.
  if(!sw)return;
  let registration,busy=false,watching=null,wantCheck=false,reloaded=false,applying=false,lastCheck=-Infinity,timer;
  let state='',status,revision,checkButton,applyButton;
  const auto=Boolean(profile?.beta);
  function show(s){state=s;if(status)status.textContent=s;}
  function controls(){
    if(checkButton)checkButton.disabled=!registration||busy;
    if(applyButton)applyButton.disabled=!registration?.waiting||!sw.controller||busy;
  }
  function soon(ms=1800){
    clearTimeout(timer);
    if(auto&&!document.hidden)timer=setTimeout(()=>{if(registration?.waiting)void apply(true);},ms);
  }
  const installResult=(worker)=>new Promise(resolve=>{
    if(!worker||['installed','redundant','activated'].includes(worker.state))return resolve(worker?.state??null);
    const changed=()=>{if(['installed','redundant','activated'].includes(worker.state))done(worker.state);};
    const done=value=>{clearTimeout(wait);worker.removeEventListener('statechange',changed);resolve(value);};
    const wait=setTimeout(()=>done('pending'),16000);
    worker.addEventListener('statechange',changed);
  });
  async function search(manual=false){
    if(!registration){wantCheck=true;return;}
    if(busy){wantCheck=true;return;}
    if(!manual&&performance.now()-lastCheck<900&&!registration.waiting)return;
    lastCheck=performance.now();
    if(navigator.onLine===false)return show('Offline. Puoi usare la versione disponibile.');
    if(registration.waiting&&sw.controller){show('Aggiornamento pronto.');if(auto)void apply(true);return;}
    busy=true;controls();show('Verifica in corso…');
    try{
      watching=null;
      await registration.update();
      const result=await installResult(registration.installing??watching);
      if(registration.waiting)show('Aggiornamento pronto.');
      else if(result==='redundant')show('Download non completato. La versione attuale resta utilizzabile.');
      else if(result==='pending'||result==='installed')show('Download in corso…');
      else show('Versione aggiornata.');
    }catch{show('Verifica non riuscita. La versione attuale resta utilizzabile.');}
    finally{busy=false;controls();if(auto&&registration.waiting)void apply(true);drain();}
  }
  function drain(){
    if(wantCheck&&!busy){wantCheck=false;queueMicrotask(()=>void search());}
  }
  function reloadTo(nextVersion){
    if(reloaded||!valid(nextVersion)||nextVersion===expected)return false;
    const key='geremia:pwa:reload:'+registration.scope;
    try{
      if(sessionStorage.getItem(key)===nextVersion){show('Aggiornamento in attesa di riapertura.');return false;}
      sessionStorage.setItem(key,nextVersion);
    }catch{/* in-memory guard still prevents duplicate calls in this document */}
    reloaded=true;location.reload();return true;
  }
  async function apply(automatic=false){
    if(busy||applying||reloaded||!registration?.waiting||!sw.controller||automatic&&document.hidden||navigator.onLine===false)return;
    if(auto&&window.GeremPwaPolicy?.resetOnUpdate&&!navigator.locks?.request)
      return show('Aggiornamento automatico rinviato: il browser non può coordinare il ripristino della beta.');
    const old=sw.controller,next=registration.waiting,hook=window.GeremPwaBeforeUpdate;
    if(typeof hook!=='function'){soon();return;}
    busy=true;applying=true;controls();show('Preparazione dell’aggiornamento…');
    let unlock;
    try{
      const meta=await communicate(next,'geremia-shell-meta-v2');
      if(!meta?.complete||meta.scope!==registration.scope||!valid(meta.version)){
        // Previous shells still answer the original command; manual updates
        // outside the beta continue working, without any D81 reset.
        if(automatic)return show('Aggiornamento non verificabile da questa scheda.');
      }
      const version=meta?.version??await communicate(next,'geremia-shell-version');
      if(!valid(version)||version===expected)return show('Versione aggiornata.');
      unlock=await hook();
      if(typeof unlock!=='function'){
        show('Aggiornamento pronto. Partirà quando la chat è libera e senza bozze.');
        soon();return;
      }
      if(registration.waiting!==next||sw.controller!==old){soon();return;}
      const reply=await communicate(next,'geremia-shell-activate',6500);
      if(reply==='other-clients'){
        show('Aggiornamento pronto. Si attiverà quando non ci saranno altre schede aperte.');
        soon(3000);return;
      }
      if(reply!=='accepted')return show('Attivazione non riuscita. La versione attuale resta utilizzabile.');
      const active=await new Promise(resolve=>{
        const finish=v=>{clearInterval(poll);clearTimeout(wait);resolve(v);};
        const check=()=>{if(registration.active===next&&next.state==='activated')finish(true);};
        const wait=setTimeout(()=>finish(false),12000),poll=setInterval(check,90);check();
      });
      if(active){reloadTo(version);return;}
      show('Aggiornamento in attesa di riapertura.');
    }catch{show('Aggiornamento rinviato. La versione attuale resta utilizzabile.');}
    finally{if(!reloaded)unlock?.();busy=false;applying=false;controls();drain();}
  }
  function mount(){
    const panel=document.querySelector('[data-pwa-settings]');
    if(!panel)return;
    const button=(label,fn)=>{const b=document.createElement('button');b.type='button';b.className='f4-btn';b.textContent=label;b.onclick=fn;return b;};
    revision=document.createElement('p');status=document.createElement('p');
    revision.textContent='Build in esecuzione: '+(valid(expected)?expected.slice(0,12):'non disponibile');
    status.setAttribute('role','status');status.textContent=state;
    checkButton=button('Cerca aggiornamenti',()=>void search(true));applyButton=button('Aggiorna ora',()=>void apply());
    panel.append(revision,checkButton,applyButton,status);
    if(profile?.beta&&window.GeremPwaPolicy?.resetOnUpdate){
      const warning=document.createElement('p');warning.textContent='Beta di sviluppo: un nuovo aggiornamento azzera chat, ricordi, trofei e preferenze locali.';panel.append(warning);
    }
    controls();
  }
  const foreground=()=>{if(auto&&!document.hidden)void search();};
  window.addEventListener('load',async()=>{
    mount();
    try{
      registration=await sw.register('./sw.js',{scope:'./',updateViaCache:'none'});
      function watch(){
        const worker=registration.installing;
        if(!worker||watching===worker)return;
        watching=worker;
        worker.addEventListener('statechange',()=>{
          controls();if(registration.waiting&&!busy){show('Aggiornamento pronto.');if(auto)void apply(true);}
        });
      }
      registration.addEventListener('updatefound',watch);watch();
      controls();
      const key='geremia:pwa:reload:'+registration.scope;
      try{if(sessionStorage.getItem(key)===expected)sessionStorage.removeItem(key);}catch{}
      if(auto)void search();
      else if(registration.waiting)show('Aggiornamento pronto.');
    }catch{show('Aggiornamenti PWA non disponibili in questa apertura.');}
  },{once:true});
  document.addEventListener('visibilitychange',foreground);
  window.addEventListener('focus',foreground);
  window.addEventListener('pageshow',foreground);
  window.addEventListener('online',foreground);
})();
