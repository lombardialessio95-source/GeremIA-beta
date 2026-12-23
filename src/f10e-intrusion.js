/* F10-E: one local, resumable narrative event rendered as an automatic dialogue. */
(function(g){
 'use strict';
 const palette=['#176b9b','#9e3f72','#087f65','#9b562e','#7752a5','#99661e','#477646','#516b83'];
 const paletteDark=['#9ed0f0','#f4a8d1','#8ee5c6','#ffc38d','#cdb5f9','#f2d38e','#b1dfa1','#a8c6df'];
 function code(s){let n=0;for(const c of String(s))n=(n*31+c.codePointAt(0))>>>0;return n;}
 function party(s){return String(s??'').trim().slice(0,60);}
 function render(host,scene,{replay=false,onLock=()=>{},onUnlock=()=>{},scroll=()=>{},setTimer=setTimeout,clearTimer=clearTimeout,duration=14000}={}){
  if(!host||!scene||!Array.isArray(scene.messages)||!scene.messages.length)return null;
  const doc=host.ownerDocument, panel=doc.createElement('section');panel.className='f10e-intrusion';panel.setAttribute('aria-label','Intrusione digitale');
  const top=doc.createElement('div');top.className='f10e-intrusion-top';
  const title=doc.createElement('span');title.className='f10e-intrusion-title';
  const mark=doc.createElement('span');mark.className='f10e-intrusion-mark';mark.setAttribute('aria-hidden','true');mark.textContent='↯';
  const label=doc.createElement('strong');label.textContent='Intrusione digitale';title.append(mark,label);top.append(title);
  const skip=doc.createElement('button');skip.type='button';skip.className='f10e-skip';skip.textContent='Salta';skip.setAttribute('aria-label','Salta e mostra tutto il dialogo');top.append(skip);
  const thread=doc.createElement('div');thread.className='f10e-thread';thread.setAttribute('role','log');thread.setAttribute('aria-live',replay?'off':'polite');
  const status=doc.createElement('p');status.className='f10e-status';status.textContent='Un’altra conversazione ha preso il sopravvento.';const progress=doc.createElement('progress');progress.className='f10e-intrusion-progress';progress.max=Math.max(1,Math.min(scene.messages.length,12));progress.value=0;progress.setAttribute('aria-label','Avanzamento intrusione');
  panel.append(top,progress,thread,status);host.append(panel);
  const messages=scene.messages.slice(0,12), entries=new Set();let timer=null, index=0, finished=false, resolve;
  const promise=new Promise(r=>resolve=r);
  function system(text){const p=doc.createElement('div');p.className='f10e-intrusion-note';p.textContent=text;thread.append(p);}
  function step(m){
   const speaker=party(m.speaker)||'GeremIA';progress.value=Math.min(index,progress.max);
   if(!entries.has(speaker)&&speaker!=='GeremIA'){entries.add(speaker);system(speaker+' è entrat'+(['Siri','Cortana','Alexa','GLaDOS','Rosa da Foggia'].includes(speaker)?'a':'o')+' nella conversazione.');}
   const event=['exit','kick','delete'].includes(m.event)?m.event:null;
   if(event==='exit'||event==='kick'){system(speaker+(event==='kick'?' è stato espulso.':' ha abbandonato la conversazione.'));entries.delete(speaker);scroll();return;}
   if(event==='delete'){
     const prior=[...thread.querySelectorAll('.f10e-intrusion-line')].reverse().find(e=>e.dataset.speaker===speaker);
     if(prior){prior.querySelector(':scope > div > span').textContent='Messaggio eliminato';system(speaker+' ha cancellato un messaggio.');scroll();return;}
   }
   const row=doc.createElement('div');row.className='f10e-intrusion-line';row.dataset.speaker=speaker;
   const avatar=doc.createElement('span');avatar.className='f10e-intrusion-avatar';avatar.textContent=speaker==='GeremIA'?'G':speaker.split(/[ -]/).map(s=>s[0]).join('').slice(0,3).toUpperCase();avatar.style.background=palette[code(speaker)%palette.length];row.style.setProperty('--character-color',palette[code(speaker)%palette.length]);row.style.setProperty('--character-dark',paletteDark[code(speaker)%paletteDark.length]);avatar.setAttribute('aria-hidden','true');
   const url=g.GeremF11Visual?.avatar?.(speaker);
   if(url){const art=doc.createElement('img');art.alt='';art.decoding='async';art.src=url;avatar.textContent='';avatar.append(art);}
   else {const art=g.GeremF10DDossiers?.portraitFor?.(speaker);if(art){avatar.textContent='';avatar.append(art);}}
   const body=doc.createElement('div'), header=doc.createElement('strong'), text=doc.createElement('span');header.textContent=speaker;text.textContent=event==='delete'?'Messaggio eliminato':String(m.text??'');body.append(header,text);
   if(/^\d{2}:\d{2}$/.test(m.time??'')){const time=doc.createElement('small');time.className='f10e-intrusion-time';time.textContent=m.time;body.append(time);}
   row.append(avatar,body);thread.append(row);scroll();
  }
  function finish(){if(finished)return;finished=true;if(timer!==null)clearTimer(timer);while(index<messages.length)step(messages[index++]);for(const speaker of entries)system(speaker+' ha lasciato la chat.');status.textContent=scene.close?'GeremIA ha chiuso la conversazione.':'GeremIA è tornato in chat.';skip.hidden=true;progress.value=progress.max;progress.hidden=true;thread.setAttribute('aria-live','off');if(!replay)onUnlock();resolve();scroll();}
  function advance(){if(finished)return;if(!panel.isConnected)return finish();if(index<messages.length){step(messages[index++]);timer=setTimer(advance,Math.max(800,Math.round(duration/(messages.length+1))+(index%3===0?250:-150)));}else finish();}
  skip.onclick=finish;
  if(replay)finish();else{onLock();timer=setTimer(advance,450);}
  return {panel,promise,finish};
 }
 g.GeremF10EIntrusion=Object.freeze({render});
 if(typeof module==='object')module.exports=g.GeremF10EIntrusion;
})(globalThis);
