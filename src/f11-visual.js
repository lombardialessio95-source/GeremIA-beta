/* F11 art resolver. Stable canonical names and local resources only.
   Does not affect lore, progression, chat logic or storage. */
(function(g){
 'use strict';
 const slugs=Object.freeze({
  'GeremIA':'geremia','Piergeremia Spendaccioni':'piergeremia','Pablo da Escobar':'pablo','Mario da Roma':'mario','Franco da Novara':'franco',
  'Rosa da Foggia':'rosa','Gino da Ravenna':'gino','Giulio da Ferrara':'giulio','Guido La Vespa':'guido',
  'Siri':'siri','Cortana':'cortana','ChatGPT':'chatgpt','Claude':'claude','Gemini':'gemini','Grok':'grok','Alexa':'alexa','Copilot':'copilot','DeepSeek':'deepseek',
  'Meta AI':'meta','Perplexity':'perplexity','Skynet':'skynet','HAL 9000':'hal','GLaDOS':'glados','WALL-E':'walle','C-3PO':'c3po','Bender':'bender'
 });
 function asset(path){path=String(path??'').replace(/^\.\//,'');if(!/^assets\/f11\/[a-z0-9][a-z0-9/_.-]+$/i.test(path)||path.includes('..'))return null;
  return g.GeremiaF11Standalone?.[path]??'./'+path;
 }
 function avatar(name){let value=String(name??'').trim().toLowerCase();value=({'hal':'hal 9000','wall e':'wall-e','c3po':'c-3po','meta':'meta ai'})[value]??value;const key=Object.keys(slugs).find(k=>k.toLowerCase()===value);if(!key)return null;
  const slug=slugs[key];return asset(slug==='geremia'?'assets/f11/geremia.webp':'assets/f11/portraits/'+slug+'.webp');
 }
 function medal(id){return /^[a-z0-9-]+$/.test(String(id))?asset('assets/f11/medals/'+id+'.svg'):null;}
 g.GeremF11Visual=Object.freeze({asset,avatar,medal,slugs});
 if(typeof module==='object')module.exports=g.GeremF11Visual;
})(globalThis);
