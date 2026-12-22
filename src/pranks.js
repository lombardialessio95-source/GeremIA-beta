/* D23: one interruption at a time; the next five committed messages stay quiet. */
(function(root){
  'use strict';
  const probabilities=Object.freeze({captcha:.05,airplane:.05,rewrite:.01,legacyLong:.04,ghost:.08,dislike:.20,jealousy:.30,mute:.15,delete:1,overheat:1,endless:1,strike:1,argument:1,whozap:1,vipClose:.25});
  function create({rng=()=>Math.random(),now=()=>Date.now(),storage}={}){
    let active=null,guard=0,quiet=0;
    try{const saved=storage?.getItem('geremia:d23:quiet');if(/^[0-5]$/.test(saved??''))quiet=Number(saved);}catch{}
    const persist=()=>{try{storage?.setItem('geremia:d23:quiet',String(quiet));}catch{}};
    const finish=token=>{if(!token||active!==token)return false;active=null;quiet=5;persist();return true;};
    const tick=()=>{if(active&&active.until<=now())finish(active);};
    return Object.freeze({
      canStart(){tick();return !active&&!guard&&!quiet;},
      start(kind,{chance=probabilities[kind],duration=Infinity,first=false}={}){
        tick();
        if(!(Object.hasOwn(probabilities,kind))||active||guard||quiet&&!first||typeof chance!=='number'||!(chance>=0&&chance<=1)||typeof duration!=='number'||duration<0||Number.isNaN(duration))return null;
        if(chance<1&&rng()>=chance)return null;
        active=Object.freeze({kind,until:now()+duration});
        // If the app closes mid-joke, protect the next five messages on reopening.
        try{storage?.setItem('geremia:d23:quiet','5');}catch{}
        return active;
      },
      finish,
      noteMessage(){tick();if(!active&&quiet){const wasProtected=quiet>0;quiet--;persist();return wasProtected;}return !!active||!!guard;},
      protect(){guard++;let done=false;return ()=>{if(!done){done=true;guard--;}};},
      get locked(){tick();return active?.kind??null;},
      get quiet(){return quiet;},
      get protected(){return guard>0;},
    });
  }
  root.GeremiaPranks=Object.freeze({create,probabilities});
  if(typeof module==='object')module.exports=root.GeremiaPranks;
})(globalThis);
