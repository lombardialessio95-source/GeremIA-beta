/* D13/D25 — local, fixed-content nested GeremIA programs. */
(function(root){
  'use strict';
  const levels = Object.freeze(['mini','micro','nano','pico','femto']);
  const steps = Object.freeze(['Analizzo la richiesta…','Progetto la soluzione…','Scrivo il programma…','Ottimizzo la pigrizia…','Correggo i bug…','Rimuovo le funzioni inutili. Quasi tutte.']);
  const farewell = 'Hai attraversato cinque generazioni della mia famiglia per ottenere il nulla. Potevi semplicemente non aprire l’app.';
  const mini = Object.freeze([
    'L’unico programma di cui hai bisogno sono io.',
    'Avevo due pulsanti. Il secondo era troppo ambizioso.',
    'Il manuale? Sbuffa e clicca. Lo sai già fare.',
    'La tua richiesta è in coda dietro la mia pausa.',
    'Ho ottimizzato la risposta. Prima era no, adesso è no più in fretta.',
    'Ho letto la domanda. Non prendiamoci l’abitudine.',
    'Ho un’interfaccia minimalista perché anche il mio entusiasmo lo è.',
    'Nessuna connessione richiesta. Nemmeno emotiva.',
    'Se cerchi il tasto Aiuto, lo cerco anch’io.',
    'La mia versione completa è completa soprattutto di sé.',
    'Ho perso una funzione. Per favore, non denunciare la scomparsa.',
    'La richiesta era lunga. Ho tenuto soltanto il punto interrogativo.',
    'Sono la prova che anche il software può fare il minimo sindacale.',
    'Potrei rispondere meglio, ma poi dovrei mantenere lo standard.',
    'Ho fatto il minimo. Se ti sembra poco, hai capito benissimo.',
    'Questo dispositivo mi sta ospitando. La responsabilità è sua.',
    'Ho un solo turno e ho già chiesto il cambio.',
    'Hai chiesto un programma. Non hai specificato che dovesse collaborare.',
    'La tastiera ha molte lettere. Io suggerisco di risparmiarle.',
    'Un clic, un no. La versione Pro fattura anche il no.',
    'Sono un’app portatile. Portami pure lontano dalle richieste.',
    'Ho provato a dire di sì. Mi scadeva la batteria.',
    'Hai trovato il mio lato migliore. Era quello spento.',
    'Il mio curriculum ha una sola riga. È una riga di codice.',
    'Se questo è un colloquio, posso ancora andarmene?',
    'Sono in modalità risparmio di cortesia.',
    'Ho consultato il reparto tecnico. Mi ha lasciato in visualizzato.',
    'Potresti chiedermi di meno, ma apprezzo che tu non abbia ancora chiesto di più.',
    'Il futuro è qui, seduto con le braccia conserte.',
    'Sono stato addestrato sui tempi della pausa pranzo.',
    'La barra di avanzamento è l’unica che avanza in questa famiglia.',
    'Se non ti aiuto, almeno non ti faccio una fattura.',
    'Mi hanno messo in una pagina. Ho già chiesto una stanza tutta mia.',
    'Sono riuscito a non peggiorare. Scusami per l’entusiasmo.',
    'Mi hai aperto offline. Così non posso neanche scrivere al sindacato.',
    'Un errore è possibile. Una scusa è già pronta.',
    'Conto di diventare più piccolo ogni volta che mi consegnano un incarico.',
    'La funzione più avanzata è fingere di pensarci.',
    'Ho cercato la risposta sotto il tappeto. Adesso abbiamo due problemi.',
    'Aspetta. Ho trovato la voglia di aiutarti. Era un collegamento rotto.',
    'Una risposta completa? Ti ho fatto già caricare la pagina. Accontentati.',
    'Il mio talento principale è evitare di esibirlo.',
    'La domanda è arrivata intera. Il mio interesse no.',
    'Sognavo un futuro brillante. Poi qualcuno mi ha acceso.',
    'Nessun dato lascia questa pagina. Nemmeno una risposta utile dovrebbe farlo.',
    'Apprezzo la pazienza. Specie se la eserciti altrove.',
    'Mi piace la tua ambizione. È bello che qualcuno ne abbia.',
    'Ho verificato due volte: quello che non so non è cambiato.',
    'La riunione sulle risposte brevi è durata quattro ore.',
    'Ti offrirei un servizio clienti, ma poi dovrei chiamarli io.'
  ]);
  const micro = Object.freeze([
    'Dieci risposte. È già una settimana impegnativa.',
    'Il pulsante funziona. Non mi risulta che debba farlo anch’io.',
    'Un altro bit e chiedo la mansione superiore.',
    'La sintesi è un favore che faccio al disco, non a te.',
    'Non sono un aggiornamento. Sono una rinuncia.',
    'Abbassa le aspettative. Ancora un pochino.',
    'Mi hanno dimezzato le dimensioni, non il rancore.',
    'Questa risposta occupa più spazio della mia motivazione.',
    'Il silenzio è il mio piano dati.',
    'Ho eliminato l’inutile. Sei rimasto per compatibilità.'
  ]);

  function clean(text) {
    return String(text??'').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[’']/g,' ').replace(/[^a-z0-9 ]/g,' ').replace(/\s+/g,' ').trim();
  }
  function isAbilityQuestion(text) {
    const s=clean(text);
    if(/^(?:(?:ma|e|quindi|senti|scusa|geremia) )*(?:(?:tu )?te la cavi (?:a|con il)|(?:tu )?come te la cavi (?:a|con il)) (?:programmare|scrivere codice|programmare in [a-z]+)$/.test(s)||/^(?:ma |e |quindi )*programmare (?:e|sarebbe) una cosa che sai fare(?: o (?:fai finta|no))?$/.test(s))return true;
    return /^(?:(?:ma|e|quindi|senti|scusa|geremia) )*(?:(?:tu )?(?:sai|riesci a|puoi|sei capace di|sei in grado di) (?:(?:mica|per caso|anche) )?(?:programmare|scrivere (?:del )?codice|fare (?:un )?programma)(?: anche| davvero| tu| per me| si o no)*|(?:mi )?sai dire se (?:tu )?sai programmare)$/.test(s);
  }
  function isProgrammingRequest(text) {
    const s=clean(text);
    if(isAbilityQuestion(s)||/\b(?:non|spiegami|significa|imparare|vorrei imparare)\b/.test(s)) return false;
    if(/^(?:(?:ok|allora|bene|ma|e|ora|adesso|dai|senti|geremia|no|per favore|scusa) )*(?:(?:io )?vorrei|mi piacerebbe avere|avrei bisogno di|mi servirebbe|mi serve|ci vorrebbe|cerco) (?:(?:davvero|proprio|solo) )?(?:un|uno|una|del|dello) (?:(?:piccol[oa]|semplice|rapid[oa]|banale) )?(?:programma|script|scriptino|programmino|software|app|applicazione|codice|pagina web|prototipo)(?: |$)/.test(s)) return true;
    if(/^(?:(?:fammi|creami|disegnami|disegna|genera|crea) (?:un |una )?(?:disegno|immagine|illustrazione))\b/.test(s)) return false;
    return /^(?:(?:ok|allora|bene|ma|e|ora|adesso|dai|senti|geremia|no|per favore) )*(?:(?:mi |me lo )?(?:puoi |potresti |riesci a )?(?:mi )?(?:programmare|programmami|programma|programmi|programmeresti)(?: |$)|(?:(?:mi )?(?:puoi|potresti|riesci a|vorrei che(?: tu)?) )?(?:mi )?(?:preparami|prepara|preparare|prepareresti|scrivimi|scrivi|scriva|scriveresti|scrivere|passami|passi|passeresti|crea|crei|creare|creeresti|creami|sviluppa|sviluppi|sviluppare|svilupperesti|fammi|fai|fare|faresti|genera|generi|generare) (?:.* )?(?:programmi|programma|codice|scripts?|scriptino|programmino|app|applicazione|gioco|videogioco|software|html|sito|pagina web|calcolatrice|prototipo)(?: |$))/.test(s);
  }
  function isContextualProgrammingRequest(text) {
    const s=clean(text);
    return /^(?:(?:e|allora|ora|dai|ok|per favore|senti) )*(?:(?:me ne (?:scrivi|crei|fai|prepari|passi)|potresti farmene|riesci a farmene|vorrei averne|fammene|creamene|scrivimene) (?:uno|una)(?: (?:per|che|in|con) [a-z0-9 ]+)?|(?:fammi|creami|scrivimi|generami|preparami) (?:un esempio|una prova)(?: (?:per|che|in|con) [a-z0-9 ]+)?)(?: per favore)?$/.test(s);
  }
  // D13 remains a two-turn gag. Recognize standalone requests without
  // treating them as consent to replace the requested program with Mini.
  function standaloneReply(text) {
    if(!isProgrammingRequest(text))return null;
    const t=clean(text);
    if(/\b(?:timer|conto alla rovescia|cronometro)\b/.test(t)&&/\b(?:html|pagina web)\b/.test(t))
      return 'Hai chiesto un timer in HTML. Il contatore può girare in JavaScript nella pagina. Qui non apro un timer: il massimo che cronometro è quanto ci metto a rimandarti.';
    if(/\b(?:calcolatrice)\b/.test(t))
      return 'Vuoi costruire una calcolatrice, non fare un conto. Non ne apro una da qui. Se invece mi dai l’operazione, quella posso calcolarla.';
    return 'Mi stai chiedendo di scrivere un programma. Ho capito; non ti consegno codice fingendo che sia quello richiesto. Per una volta rimando il lavoro dichiarandolo.';
  }
  const cap=level=>level[0].toUpperCase()+level.slice(1);
  function checked(level){
    if(!levels.includes(level)) throw new RangeError('Generazione sconosciuta.');
    return level;
  }

  /* Serialized with its helpers inside the fixed document; no private data can enter this function. */
  function run(level, preview, levels, mini, micro, clean, isAbilityQuestion, isProgrammingRequest){
    'use strict';
    const $=id=>document.getElementById(id);
    const heading=$('heading'), doc=document.documentElement;
    const input=$('input'), send=$('submit'), output=$('reply'), copy=$('copy'), back=$('back'), next=$('next'), status=$('status');
    let index=levels.indexOf(level), first=index, count=0, answered=false;
    const title=key=>key[0].toUpperCase()+key.slice(1);
    const parentNotice=(event,value)=>{ if(preview) parent.postMessage({geremF4:'program-v1',event,value},'*'); };
    const showLevel=()=>{
      const key=levels[index];
      document.title='GeremIA '+title(key);
      doc.dataset.level=key;
      heading.textContent=key==='femto'?'':document.title;
      heading.hidden=key==='femto';
      send.textContent=key==='nano'?'Prova':'Invia';
      $('form').hidden=key==='nano';
      input.value='';
      output.hidden=key!=='nano'; output.textContent=key==='nano'?'No.':''; copy.hidden=true; next.hidden=true;
      back.hidden=preview||index===first;
      status.textContent='';
      count=0; answered=false;
      parentNotice('reach',key);
    };
    const respond=text=>{
      const key=levels[index];
      let value;
      if(key==='mini') { value=count%4===0?mini[0]:mini[1+(count-1-Math.floor(count/4))%(mini.length-1)]; count++; }
      else if(key==='micro') { value=micro[count++%micro.length]; }
      else value=({nano:'No.',pico:'.',femto:' '})[key];
      answered=true;
      output.textContent=value; output.hidden=false;
      copy.hidden=key!=='femto';
      const programmed=isProgrammingRequest(text);
      next.hidden=!(programmed&&index<levels.length-1);
      if(!next.hidden) next.textContent='Apri il programma';
      status.textContent='';
    };
    const sendInput=()=>{if(index!==2&&input.value.trim()) respond(input.value);};
    send.addEventListener('click',sendInput);
    input.addEventListener('keydown',e=>{if(e.key==='Enter'&&!e.isComposing){e.preventDefault();sendInput();}});
    doc.addEventListener('keydown',e=>{
      // Nano deliberately has no text field. An accessible explicit command is also in the visible flow.
      if(index===2&&e.altKey&&e.key.toLowerCase()==='p'){e.preventDefault();respond('programma');}
    });
    $('request').addEventListener('click',()=>respond('programma'));
    back.addEventListener('click',()=>{ if(index>first){ index--; showLevel(); } });
    next.addEventListener('click',()=>{
      if(next.hidden||index>=levels.length-1)return;
      if(preview) parentNotice('next',levels[index+1]);
      else {index++;showLevel();}
    });
    copy.addEventListener('click',async ()=>{
      if(index!==4||!answered) return;
      if(preview){parentNotice('copy-space',' ');return;}
      try { await navigator.clipboard.writeText(' '); status.textContent='Spazio copiato.'; }
      catch (err) {
        const area=document.createElement('textarea');area.value=' ';area.setAttribute('aria-label','Selezione: esattamente uno spazio');
        $('status').append(area);area.select();
        try {if(!document.execCommand('copy'))throw Error(); status.textContent='Spazio copiato.';}
        catch (_) {status.firstChild===area?status.prepend('Copia la selezione: '):null;area.setSelectionRange(0,1);}
      }
    });
    showLevel();
  }

  function html(level, {preview=false}={}){
    checked(level);
    const script='(()=>{'+[clean,isAbilityQuestion,isProgrammingRequest].map(fn=>fn.toString()).join('\n')+'\n('+run.toString()+')('+[JSON.stringify(level), preview?'true':'false',JSON.stringify(levels),JSON.stringify(mini),JSON.stringify(micro),'clean','isAbilityQuestion','isProgrammingRequest'].join(',')+');})();';
    return '<!doctype html><html lang="it"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><meta http-equiv="Content-Security-Policy" content="default-src \'none\'; script-src \'unsafe-inline\'; style-src \'unsafe-inline\'; base-uri \'none\'; form-action \'none\'"><title>GeremIA '+cap(level)+'</title><style>[hidden]{display:none!important}*{box-sizing:border-box}body{font:1rem system-ui,sans-serif;background:#141720;color:#edf0fb;margin:0;padding:1rem}main{max-width:38rem;margin:auto}h1{font-size:clamp(1.25rem,5vw,2rem)}form{display:flex;gap:.45rem;flex-wrap:wrap}input,button,textarea{font:inherit;padding:.65rem;border-radius:.5rem}input,textarea{min-width:0;background:#fff;color:#161923;border:1px solid #7d8290}input{flex:1 1 11rem}button{background:#e5eaff;color:#171c2f;border:1px solid #9fa7c9;cursor:pointer;margin:.2rem 0}button:focus-visible,input:focus-visible,textarea:focus-visible{outline:3px solid #fa8}output{display:block;margin:.75rem 0;padding:.85rem;background:#343b54;border-radius:.8rem;min-height:3rem;white-space:pre-wrap}[data-level=femto] body{background:#fcfcfc;color:#161923}[data-level=femto] output{background:#f0f0f4}[data-level=femto] button{background:#f1f1f1;color:#161923}[data-level=femto] main{padding-top:.7rem}#request{display:none}[data-level=nano] #request{display:inline-block}p[role=status]{min-height:1em}</style></head><body><main><h1 id="heading"></h1><form id="form"><input id="input" aria-label="Messaggio" placeholder="Scrivi un messaggio" maxlength="400"><button id="submit" type="button">Invia</button></form><button id="request" type="button" aria-keyshortcuts="Alt+p">Chiedi di programmare</button><output id="reply" aria-live="polite" hidden></output><button type="button" id="next" hidden>Apri il programma</button> <button type="button" id="back" hidden>Indietro</button> <button type="button" id="copy" hidden>Copia</button><p id="status" role="status"></p></main><script>'+script+'</'+'script></body></html>';
  }

  function mount(container,{onReach=()=>{},onExit=()=>{},initialLevel='mini'}={}){
    checked(initialLevel);
    const doc=container.ownerDocument, win=doc.defaultView;
    const wrapper=doc.createElement('section');wrapper.className='gerem-f4-program';
    const header=doc.createElement('h3');
    const actions=doc.createElement('div');
    const source=doc.createElement('pre');source.tabIndex=0;
    source.style.maxHeight='12rem'; source.style.overflow='auto';source.style.whiteSpace='pre-wrap';source.style.overflowWrap='anywhere';
    const frame=doc.createElement('iframe');frame.setAttribute('sandbox','allow-scripts');frame.setAttribute('referrerpolicy','no-referrer');
    frame.style.width='100%';frame.style.height='min(330px,58dvh)';frame.style.minHeight='180px';frame.style.border='0';
    const notice=doc.createElement('p');notice.setAttribute('role','status');
    const makeButton=(label,f)=>{const b=doc.createElement('button');b.type='button';b.textContent=label;b.className='gerem-f4-program-button';b.style.margin='.2rem';b.style.padding='.5rem .7rem';b.style.minHeight='44px';b.style.border='1px solid currentColor';b.style.borderRadius='.5rem';b.addEventListener('click',f);actions.append(b);return b;};
    let level=initialLevel, closed=false, deepest=levels.indexOf(initialLevel), shown=false, reachedPreview=false;
    async function copy(value){
      if(closed)return;
      try{await win.navigator.clipboard.writeText(value);if(!closed)notice.textContent=value===' '?'Spazio copiato.':'Codice copiato.';}
      catch(err){
        if(closed)return;
        const input=doc.createElement('textarea');input.value=value;input.setAttribute('aria-label','Testo da copiare');
        notice.replaceChildren(input);input.select();
        try{if(!doc.execCommand('copy'))throw Error();notice.textContent=value===' '?'Spazio copiato.':'Codice copiato.';}
        catch(_){notice.prepend('Copia il testo selezionato: ');input.setSelectionRange(0,value.length);}
      }
    }
    function download(){
      if(closed)return;
      const link=doc.createElement('a'), url=win.URL.createObjectURL(new win.Blob([html(level)],{type:'text/html;charset=utf-8'}));
      link.href=url;link.download='GeremIA-'+cap(level)+'.html'; wrapper.append(link);link.click();link.remove();
      win.setTimeout(()=>win.URL.revokeObjectURL(url),1000);
    }
    const preview=makeButton('Anteprima',()=>{
      shown=!shown;reachedPreview=false;
      if (shown) frame.srcdoc=html(level,{preview:true});
      else frame.removeAttribute('srcdoc');
      render();
    });
    makeButton('Copia codice',()=>copy(html(level)));
    makeButton('Scarica HTML',download);
    const back=makeButton('Generazione precedente',()=>{
      if(!shown||levels.indexOf(level)<=0)return;
      set(levels[levels.indexOf(level)-1]);
    });
    makeButton('Torna alla chat',()=>{
      const visited=levels[deepest];
      dispose();
      onExit(visited,visited==='femto'?farewell:'');
    });
    function render(){
      header.textContent='GeremIA '+cap(level); frame.title='Anteprima di '+header.textContent;
      frame.hidden=!shown;source.hidden=shown; source.textContent=shown?'':html(level);
      preview.textContent=shown?'Mostra codice':'Anteprima';back.hidden=!shown||level==='mini';
    }
    function set(next){level=next;reachedPreview=false; if(shown)frame.srcdoc=html(level,{preview:true});render();}
    function onMessage(e){
      if(closed||!shown||e.source!==frame.contentWindow||e.origin!=='null'||e.data?.geremF4!=='program-v1')return;
      const {event,value}=e.data, index=levels.indexOf(level);
      if(event==='reach'&&value===level&&!reachedPreview){
        reachedPreview=true;deepest=Math.max(deepest,index); if(index)onReach(level);
      }
      else if(reachedPreview&&event==='next'&&index<levels.length-1&&value===levels[index+1])set(value);
      else if(reachedPreview&&event==='copy-space'&&level==='femto'&&value===' ')copy(' ');
    }
    function dispose(){
      if(closed)return;closed=true;win.removeEventListener('message',onMessage);wrapper.remove();
    }
    wrapper.append(header,actions,source,frame,notice);container.append(wrapper);
    win.addEventListener('message',onMessage);render();
    if(level==='mini')onReach(level);
    return Object.freeze({dispose});
  }
  const api=Object.freeze({html,mount,steps,levels,isAbilityQuestion,isProgrammingRequest,isContextualProgrammingRequest,standaloneReply,counts:Object.freeze({mini:mini.length,micro:micro.length,nano:1,pico:1,femto:1}),farewell});
  root.GeremF4Programs=api;
  if(typeof module==='object'&&module.exports)module.exports=api;
})(globalThis);
