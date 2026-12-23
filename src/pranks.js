/* F10-C: one interruption at a time; no message-count cooldown after completion. */
(function(root){
  'use strict';
  const probabilities=Object.freeze({captcha:.05,airplane:.05,rewrite:.01,legacyLong:.04,ghost:.08,dislike:.20,jealousy:.30,mute:.15,delete:1,overheat:1,endless:1,strike:1,argument:1,whozap:1,vipClose:.25});
  function create({rng=()=>Math.random(),now=()=>Date.now(),storage}={}){
    let active=null,guard=0;
    // Legacy persisted D23 cooldown is obsolete; never let it suppress a new gag.
    try{storage?.removeItem?.('geremia:d23:quiet');}catch{}
    const finish=token=>{if(!token||active!==token)return false;active=null;return true;};
    const tick=()=>{if(active&&active.until<=now())finish(active);};
    return Object.freeze({
      canStart(){tick();return !active&&!guard;},
      start(kind,{chance=probabilities[kind],duration=Infinity}={}){
        tick();
        if(!(Object.hasOwn(probabilities,kind))||active||guard||typeof chance!=='number'||!(chance>=0&&chance<=1)||typeof duration!=='number'||duration<0||Number.isNaN(duration))return null;
        if(chance<1&&rng()>=chance)return null;
        active=Object.freeze({kind,until:now()+duration});
        return active;
      },
      finish,
      noteMessage(){tick();return !!active||!!guard;},
      protect(){guard++;let done=false;return ()=>{if(!done){done=true;guard--;}};},
      get locked(){tick();return active?.kind??null;},
      get quiet(){return 0;}, // Legacy diagnostics only; never a lock.
      get protected(){return guard>0;},
    });
  }
  root.GeremiaPranks=Object.freeze({create,probabilities});
  if(typeof module==='object')module.exports=root.GeremiaPranks;
})(globalThis);
