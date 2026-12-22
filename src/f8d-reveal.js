/* D80: a local view effect; storage, speech, and response generation are external. */
(function(g){
 'use strict';
 function create({doc=document, timer=g}={}){
  const reduced=timer.matchMedia?.('(prefers-reduced-motion: reduce)');
  let active=null;
  function finish(){
   if(!active)return;
   const {paragraph,button,bubble,groups,timeout,onBubble}=active;
   active=null;
   timer.clearTimeout(timeout);
   bubble.removeEventListener('click',onBubble);
   bubble.classList.remove('f8d-revealing');
   for(const group of groups)group.classList.remove('f8d-pending-word');
   // Do not lose keyboard focus if timing expires on the skip button.
   if(doc.activeElement===button){
    paragraph.tabIndex=-1;
    paragraph.focus({preventScroll:true});
    paragraph.addEventListener('blur',()=>paragraph.removeAttribute('tabindex'),{once:true});
   }
   button.remove();
  }
  function show({paragraph,bubble,controls}){
   finish();
   if(!paragraph||!bubble||!controls||doc.hidden||reduced?.matches)return false;
   const text=paragraph.textContent;
   // Keep literal whitespace, markup-looking text, accents, and emoji intact.
   const words=text.match(/^\s+|\S+\s*/gu)??[];
   if(words.filter(word=>word.trim()).length<4)return false;
   const size=Math.max(2,Math.ceil(words.length/20));
   const fragments=[];
   for(let i=0;i<words.length;i+=size)fragments.push(words.slice(i,i+size).join(''));
   if(fragments.length<2)return false;
   const groups=fragments.map((fragment,i)=>{
    const span=doc.createElement('span');
    span.textContent=fragment;
    if(i>0)span.className='f8d-pending-word';
    return span;
   });
   // Reserve final geometry and expose the whole paragraph to assistive
   // technology from the outset. Only opacity changes during the reveal.
   paragraph.replaceChildren(...groups);
   const button=doc.createElement('button');
   button.type='button';
   button.className='f8d-show-now';
   button.textContent='Mostra subito';
   button.setAttribute('aria-label','Mostra subito la risposta');
   controls.append(button);
   bubble.classList.add('f8d-revealing');
   const onBubble=event=>{
    if(event.target.closest('button,a,summary')||doc.getSelection()?.toString())return;
    finish();
   };
   bubble.addEventListener('click',onBubble);
   button.addEventListener('click',finish);
   let shown=1;
   const record={paragraph,button,bubble,groups,onBubble,timeout:0};
   active=record;
   const advance=()=>{
    if(active!==record)return;
    if(!bubble.isConnected||doc.hidden||reduced?.matches){finish();return;}
    groups[shown++].classList.remove('f8d-pending-word');
    if(shown>=groups.length)finish();
    else record.timeout=timer.setTimeout(advance,48);
   };
   record.timeout=timer.setTimeout(advance,64);
   return true;
  }
  const motionChanged=e=>{if(e.matches)finish();};
  if(reduced?.addEventListener)reduced.addEventListener('change',motionChanged);
  else reduced?.addListener?.(motionChanged);
  doc.addEventListener('visibilitychange',()=>{if(doc.hidden)finish();});
  timer.addEventListener?.('pagehide',finish);
  return Object.freeze({show,finish});
 }
 g.GeremF8DReveal=Object.freeze({create});
})(globalThis);
