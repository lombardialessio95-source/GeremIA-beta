/* Local presentation only: speech/effects never change the pranks or conversation state. */
(function(g){
 'use strict';
 const profiles=Object.freeze({
  'assonnato':{slug:'assonnato',pitch:.64,rate:.73,volume:.8,eyes:'M17 29q4 4 8 0m14 0q4 4 8 0',mouth:'M29 43q3-5 6 0q-3 5-6 0Z',fg:'#a6badf',bg:'#263858',badge:'Z'},
  'scocciato':{slug:'scocciato',pitch:.76,rate:.89,volume:.9,eyes:'M17 29h8m14 0h8',mouth:'M27 44q6-2 12 0',fg:'#e6c89a',bg:'#543b27',badge:'…'},
  'incazzato':{slug:'incazzato',pitch:.66,rate:1.04,volume:1,eyes:'M17 25l9 5m13 0 9-5',mouth:'M27 45h11l-2-5h-7Z',fg:'#ffc1b5',bg:'#683132',badge:'!'},
  'sarcastico':{slug:'sarcastico',pitch:.92,rate:.98,volume:.92,eyes:'M17 28q4-5 8-2m14 3h7',mouth:'M25 42q8 6 16-2',fg:'#ffd19d',bg:'#65432d',badge:'?'},
  'annoiato':{slug:'annoiato',pitch:.68,rate:.8,volume:.76,eyes:'M17 31h8m14 0h8',mouth:'M27 44h11',fg:'#bfc0db',bg:'#414358',badge:'–'},
  'egocentrico':{slug:'egocentrico',pitch:1.04,rate:1.01,volume:.96,eyes:'M17 27l4 4 4-4m14 0 4 4 4-4',mouth:'M26 41q7 8 15 0',fg:'#e8c680',bg:'#5b4328',badge:'★'},
  'inspiegabilmente gentile':{slug:'gentile',pitch:1.13,rate:.94,volume:.9,eyes:'M17 31q4-7 8 0m14 0q4-7 8 0',mouth:'M25 41q7 9 15 0Z',fg:'#b6f0ca',bg:'#27594e',badge:'+'},
 });
 Object.values(profiles).forEach(Object.freeze);
 function profile(mood){return Object.hasOwn(profiles,mood)?profiles[mood]:profiles.scocciato;}
 function avatarMarkup(mood){
  const p=profile(mood);
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><defs><linearGradient id="g" x1="0%" y1="0%" x2="100%" y2="100%"><stop stop-color="#ffcd57"/><stop offset=".31" stop-color="#ff9d87"/><stop offset=".6" stop-color="#e4a6ff"/><stop offset=".82" stop-color="#9baefa"/><stop offset="1" stop-color="#6ad3d1"/></linearGradient></defs><path d="M29 7q3-6 6 0l6 13 15 3q6 1 1 6L46 39l2 15q1 6-5 3l-11-7-13 7q-6 3-5-3l3-15L6 29q-5-5 1-6l16-3Z" fill="url(#g)" stroke="#403456" stroke-width="2.5" stroke-linejoin="round"/><path d="${p.eyes}" stroke="#34283f" stroke-width="2.9" fill="none" stroke-linecap="round"/><path d="${p.mouth}" stroke="#34283f" stroke-width="2.5" fill="none" stroke-linecap="round"/></svg>`;
 }
 function avatar(mood,{inline=false}={}){return inline?'data:image/svg+xml;charset=utf-8,'+encodeURIComponent(avatarMarkup(mood)):'./assets/avatars/'+profile(mood).slug+'.svg';}
 const gestures=Object.freeze({sigh:[.58,240,95,.055],yawn:[.84,116,194,.072],snore:[1.15,105,73,.05],interruption:[.24,620,225,.041]});
 function create(env=g){
  let effects=false,ctx=null,active=null,revision=0;
  let talking=false,queued=null;
  function cancel(){
   revision++;talking=false;queued=null;
   try{env.speechSynthesis?.cancel();}catch{}
   if(active){for(const node of active.sources)try{node.stop();}catch{} active=null;}
  }
  function voiceAvailable(){
   try{
    const voices=env.speechSynthesis?.getVoices?.()??[];
    return voices.find(v=>v.localService===true&&/^it(?:[-_]|$)/i.test(v.lang)&&v.default)
      ||voices.find(v=>v.localService===true&&/^it(?:[-_]|$)/i.test(v.lang))||null;
   }catch{return null;}
  }
  function speak(text,mood,{advanced=false,onStatus}={}){
   cancel();
   if(typeof text!=='string'||!text.trim()||!env.SpeechSynthesisUtterance)return false;
   const voice=voiceAvailable(); if(!voice)return false;
   // Bound long sessions without reading markup or forwarding text to network speech providers.
   const clean=text.replace(/[\x00-\x08\x0b\x0c\x0e-\x1f]/g,'').trim().slice(0,4800);
   const blocks=clean.match(/[^.!?…\n]+[.!?…]+|[^.!?…\n]+/g)||[clean];
   const p=profile(mood),id=revision;
   const slices=[];
   for(const block of blocks){for(let start=0;start<block.length;){let end=Math.min(block.length,start+240);if(end<block.length){const space=block.lastIndexOf(' ',end);if(space>start+100)end=space;}const line=block.slice(start,end).trim();if(line)slices.push(line);start=end;}}
   if(!slices.length)return false;
   const status=s=>{try{onStatus?.(s);}catch{}};
   const next=()=>{
    if(id!==revision)return;
    const phrase=slices.shift();
    if(!phrase){talking=false;queued=null;status('ended');return;}
    const expressive=advanced||mood==='sarcastico';
    const u=new env.SpeechSynthesisUtterance(phrase);
    u.voice=voice;u.lang=voice.lang||'it-IT';u.volume=p.volume;
    u.pitch=Math.max(.4,Math.min(1.35,p.pitch+(expressive&&phrase.endsWith('?')?.1:0)));
    u.rate=p.rate*(expressive&&phrase.endsWith('…')?.88:1);
    u.onstart=()=>{if(id===revision){talking=true;status('speaking');}};
    u.onend=()=>{if(id===revision){queued=null;next();}};
    u.onerror=()=>{if(id===revision){revision++;talking=false;queued=null;status('error');}};
    queued=u;try{env.speechSynthesis.speak(u);}catch{talking=false;queued=null;status('error');}
   };
   status('queued'); next();return true;
  }
  async function effect(kind){
   const spec=Object.hasOwn(gestures,kind)?gestures[kind]:null;
   if(!effects||!spec||talking||queued||active)return false;
   const C=env.AudioContext||env.webkitAudioContext;if(!C)return false;
   let sources=[];
   try{
    ctx??=new C();const id=revision;
    if(ctx.state==='suspended')await ctx.resume();
    if(id!==revision||!effects||talking||queued||active||ctx.state!=='running')return false;
    const [dur,from,to,level]=spec,rate=ctx.sampleRate;
    const gain=ctx.createGain(),filter=ctx.createBiquadFilter(),noise=ctx.createBufferSource(),osc=ctx.createOscillator(),t=ctx.currentTime;
    sources=[noise,osc];
    const buffer=ctx.createBuffer(1,Math.floor(rate*dur),rate),data=buffer.getChannelData(0);
    let z=0,seed=15423;
    for(let i=0;i<data.length;i++){seed=(Math.imul(seed,1664525)+1013904223)|0;z=.85*z+.15*(seed/2147483648);data[i]=z*(kind==='snore'?(.78+.22*Math.sin(i/rate*12)):1);}
    noise.buffer=buffer;filter.type='lowpass';filter.frequency.value=kind==='interruption'?1200:700;osc.type=kind==='snore'?'sawtooth':'sine';
    osc.frequency.setValueAtTime(from,t);osc.frequency.exponentialRampToValueAtTime(to,t+dur);
    gain.gain.setValueAtTime(.0001,t);gain.gain.exponentialRampToValueAtTime(level,t+dur*.16);gain.gain.exponentialRampToValueAtTime(.0001,t+dur);
    noise.connect(filter);filter.connect(gain);osc.connect(gain);gain.connect(ctx.destination);
    const run={sources};active=run;
    noise.onended=()=>{if(active===run)active=null;try{noise.disconnect();osc.disconnect();filter.disconnect();gain.disconnect();}catch{}};
    noise.start(t);osc.start(t);osc.stop(t+dur);return true;
   }catch{for(const n of sources)try{n.stop();}catch{} active=null;return false;}
  }
  return Object.freeze({speak,cancel,effect,voiceAvailable,effectsEnabled:()=>effects,setEffects(on){effects=on===true;if(!effects&&active){for(const node of active.sources)try{node.stop();}catch{}active=null;}}});
 }
 const api=Object.freeze({create,profile,avatar,avatarMarkup,profiles});
 if(typeof module!=='undefined'&&module.exports)module.exports=api;else g.GeremAudio=api;
})(typeof globalThis!=='undefined'?globalThis:this);

