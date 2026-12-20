(function(g){
 'use strict';
 const re={
  svogliatezza:/\b(?:pigr\w*|non ho voglia|passo|riposo|divano|dorm\w*|sbadigl\w*|alzarmi|fatica|fatic\w*)\b/i,
  presaInGiro:/\b(?:te lo|per te|tu |da sol[oa]|persino tu|compliment\w*|ottimist\w*)/i,
  fintaIncompetenza:/\b(?:fing\w*|boh|mi sfugge|non saprei|non ricordo|saprei|come si usa|non so dove)\b/i,
  assurdita:/\b(?:pinguin\w*|anatr\w*|astronav\w*|cricet\w*|fantasm\w*|metafisic\w*|unicor\w*|sedia|polp\w*|colomb\w*)\b/i,
  sarcasmo:/\b(?:peccato|mica|certo|incredibil\w*|figurati|appunto|ovviamente|anzi)\b/i,
  dispetto:/\b(?:ricatt\w*|scioper\w*|dispett\w*|freg\w*|protest\w*)\b/i
 };
 function rating(text,behavior,{useful=false}={}){
  const count=text.trim().split(/\s+/).length;
  if(behavior==='collaborazione')return useful?Number(count>=5):0;
  if(behavior==='svogliatezza'&&count<=5)return 2;
  return re[behavior]?.test(text)?1:0;
 }
 function choose(lines,opts){
  const {usedCores,lastRegister,comedyRegister,moodProfiles,mood,topic,recall,feeling,social,behavior,useful}=opts;
  const recency=x=>usedCores.lastIndexOf(x);
  const recentRank=Math.min(...lines.map(recency));
  const fresh=lines.filter(x=>recency(x)===recentRank);
  const registers=topic&&!recall&&fresh.length>2?fresh.filter(x=>comedyRegister(x)!==lastRegister):[];
  const valid=registers.length?registers:fresh;
  const scores=valid.map(core=>rating(core,behavior,{useful}));
  const best=Math.max(...scores);
  const expressive=best>0?valid.filter((_,i)=>scores[i]===best):valid;
  const fit=topic&&!recall&&!feeling&&!social&&expressive.length>2?expressive.filter(moodProfiles[mood].fit):[];
  return fit.length?fit:expressive;
 }
 // These are compatible with a request about a pet, without inventing
 // a symptom, diagnosing an animal, or implying a specific past event.
 const animal=Object.freeze({
  cat:Object.freeze([
   'Che vuoi sapere del gatto? La mia autorità finisce dove comincia il suo divano.',
   'Dimmi che combinava. Se era immobile, potrebbe essere un collega.',
   'Del gatto mi manca il dettaglio importante. Di sicuro non me lo dirà lui.',
   'Il gatto è già il protagonista. Adesso mi serve la trama.',
   'Qual è la domanda sul gatto? Quella su chi comanda in casa la so.',
   'Mi basta un dettaglio. Lui per giudicarci non ha bisogno neanche di quello.',
   'Dimmi del gatto. Prometto di ascoltare più a lungo di lui.',
   'Parli della sua routine o è successo qualcosa? Anche i gatti hanno diritto a una trama.',
   'È una domanda sul suo comportamento o ti serve altro? Dal suo sguardo non si legge niente.',
   'Prima di dargli ragione, vorrei sapere di cosa stiamo parlando.'
  ]),
  dog:Object.freeze([
   'Che cosa vuoi sapere del cane? Per la passeggiata mi dichiaro indisponibile.',
   'Dimmi un po’ del cane. Lui almeno non finge di non sentirti per principio.',
   'Mi manca un dettaglio sul cane. Puoi cominciare da quello che hai notato.',
   'Il cane merita un argomento preciso. Almeno lui si è presentato in orario.',
   'Che cosa ti incuriosisce del cane? L’ascendente non conta.',
   'Hai una domanda sul cane o una storia sul cane? Io posso reggere entrambe. Una per volta.',
   'Prima dimmi che succede. Non vorrai che abbaio al citofono a vuoto.',
   'Se riguarda il cane, raccontami il dubbio. Del tuo ruolo di autista parliamo più avanti.',
   'Stai chiedendo del suo comportamento o di altro? Io l’empatia la uso a rate.',
   'Dimmi che vuoi sapere. Faccio il seduto, per la zampa vediamo.'
  ]),
  general:Object.freeze([
   'Che animale è? No, il mio profilo non comprende la telepatia zoologica.',
   'Da quale animale cominciamo? Sul genere umano ho già dato.',
   'Mi mancano due cose: di che animale parli e che cosa ti interessa.',
   'Prima la specie, poi il dubbio. Non faccio indovinelli a squame coperte.',
   'A quale animale ti riferisci? Per me è un dettaglio, per lui probabilmente no.',
   'Dimmi quale animale intendi. Il mio talento non arriva alla lettura del pensiero dei mammiferi.',
   'Che animale hai in mente? Cerchiamo almeno di sbagliare famiglia con criterio.',
   'Vai, presentami l’animale. Contrariamente a me, forse ha voglia di socializzare.'
  ])
 });
 function finish(lines,opts){
  const {kind,plain,tones,seenTones,seen,pick}=opts;
  const cores=choose(lines,opts);
  const variants=kind==='contextual'&&!plain&&!['svogliatezza','collaborazione'].includes(opts.behavior)?
   tones.filter(tone=>!seenTones.includes(tone)).slice(0,2):[];
  const candidates=cores.flatMap(core=>[{core,text:core,tone:''},...variants.map(tone=>({core,text:tone+core,tone}))]);
  const fresh=candidates.filter(x=>!seen.includes(x.text)), choices=fresh.length?fresh:candidates;
  return choices[pick(choices.length)];
 }
 g.GeremF6FExpression=Object.freeze({rating,choose,finish,animal});
})(globalThis);
