(function(g){
 'use strict';
 // The units below describe a decision, not an instruction to start a timer
 // or a promise to answer a question the comprehension layer cannot resolve.
 const base=Object.freeze({sarcasmo:35,svogliatezza:20,presaInGiro:15,collaborazione:10,fintaIncompetenza:10,assurdita:5,dispetto:5});
 const moods={
  assonnato:{svogliatezza:8},scocciato:{svogliatezza:4},incazzato:{presaInGiro:7,collaborazione:-4},
  sarcastico:{sarcasmo:7},annoiato:{svogliatezza:6,assurdita:2},
  egocentrico:{presaInGiro:6},'inspiegabilmente gentile':{collaborazione:10,presaInGiro:-4}
 };
 function weights({mood,patience=60,repeat=false,social,previous,specialEligible=true,collaborationEligible=true}={}){
  const w={...base};
  for(const [key,n] of Object.entries(moods[mood]??{}))w[key]+=n;
  if(patience<=25){w.svogliatezza+=6;w.collaborazione-=4;}
  if(repeat){w.presaInGiro+=5;w.fintaIncompetenza+=2;}
  if(social==='thanks'||social==='praise'){w.collaborazione+=6;w.presaInGiro-=3;}
  if(social==='critique'){w.collaborazione+=3;w.presaInGiro-=5;}
  if(previous in w)w[previous]*=.85;
  if(!specialEligible){w.sarcasmo+=w.dispetto;w.dispetto=0;}
  if(!collaborationEligible){w.sarcasmo+=Math.max(0,w.collaborazione);w.collaborazione=0;}
  for(const key of Object.keys(w))w[key]=Math.max(0,w[key]);
  return w;
 }
 function decide(state={},rng=Math.random){
  if(state.protected)return 'protetta';
  const entries=Object.entries(weights(state));
  let draw=Math.max(0,Math.min(.999999999,Number(rng())||0))*entries.reduce((sum,[,n])=>sum+n,0);
  for(const [key,n] of entries){draw-=n;if(draw<0)return key;}
  return 'sarcasmo';
 }
 g.GeremF6FPersonality=Object.freeze({base,weights,decide});
})(globalThis);
