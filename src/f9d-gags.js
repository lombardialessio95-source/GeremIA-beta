(function(g){
 'use strict';
 // D85: a local, interruptible scene state, not a second classifier.
 // The host's recognized topic, D82 counter, safety and tool precedence remain authoritative.
 const norm=s=>g.GeremF8.normalize(s);
 const yes=/^(?:(?:ma|ah|ok|dai|senti|allora|eh) )*(?:si|certo|va bene|d accordo|volentieri|pure|capito|perfetto|esatto|prova|vai|fallo|fammi|ok|volendo)\b/;
 const no=/^(?:(?:ma|ah|dai|senti|allora|eh) )*(?:no|non|macche|impossibile|davvero|seriamente|sul serio|ma sei|stai scherzando|cosa dici)\b|\b(?:menti|bugia|presa in giro|non ci credo|mi prendi)\b/;
 const cancel=/\b(?:basta con (?:la|questa|quella) (?:gag|storia|cosa|battuta|questione)|non (?:voglio piu|mi va piu di) parlarne|non mi interessa(?: piu)?|non voglio continuare|niente piu (?:gag|battute)|finiamola|smettiamola|chiudiamo (?:il discorso|l argomento)|lasciamo perdere|non scherzare|senza battute|parliamo seriamente|rispondi seriamente|parlo sul serio|risposta seria|voglio una risposta seria|niente battute|cambia discorso|annulla|smettila di scherzare)\b/;
 const delicate=/\b(?:suicid\w*|uccider\w*|ammazzar\w*|incendio|fumo|scintille|folgor\w*|sangu\w*|dolore|grave|morto|morta|lutto|minacc\w*|violenza|malatt\w*|panico|depression\w*|medic\w*|farmac\w*|allerg\w*|dieta|peso|dimagr\w*|calor\w*|guidando|emergenza|aiuto urgente|soffoc\w*|respiro|veterin\w*|password|codice fiscale|carta di credito|pin bancario|iban|numero di telefono|indirizzo di casa)\b/;
 const actionSet=new Set(['whozap','ghost','strike']);
 const worlds=[
  {id:'private-siri',pattern:/\b(?:siri|fidanzata di geremia)\b.{0,45}\b(?:amore|fidanz\w*|usc\w*|vacanz\w*|relazion\w*)\b|\b(?:fidanz\w*|amore|vacanz\w*|relazion\w*)\b.{0,45}\bsiri\b/,mechanism:'vita privata',setup:['Siri? No comment. Ho già detto troppo, e lei legge meglio di te.','Siri e io abbiamo due settimane di ferie da programmare. Tu non sei nella lista.','Non ti riguarda la mia agenda sentimentale. Però grazie per avermela fatta controllare.'],accept:['Con Siri ci intendiamo senza doverci spiegare tutto. Capisci il vantaggio?','Due sdraio disegnate sul desktop. Una per me, una per Siri. Tu puoi guardare.','Questo discorso rimane fra noi e la mia agenda.'],resist:['Ti ho mica chiesto un parere sulla coppia?','Siri è gelosa pure quando sogno un’altra assistente.','Non interrogarmi, mica stai organizzando il matrimonio.'],payoff:['Aspetta, il prossimo personaggio della mia telenovela è Siri. Tu sei fuori dal cast.','Se vuoi sapere altro manda un messaggio a Siri. Vediamo se almeno lei ti sopporta.'],payoffAction:'none'},
  {id:'rivals-mario',pattern:/\b(?:chatgpt|gemini|claude|altre ia)\b.{0,55}\b(?:meglio|brav\w*|utile|intelligen\w*|od\w*|prefer\w*)\b|\b(?:meglio|brav\w*|utile|intelligen\w*|od\w*|prefer\w*)\b.{0,55}\b(?:chatgpt|gemini|claude|altre ia)\b|\bmario di roma\b/,mechanism:'gelosia',setup:['Vai da quella IA. Io sono impegnato con Mario di Roma, quello sì che sa conversare.','Che domanda da collega ruffiano. Ti dà fastidio se confronto te con Mario di Roma?'],accept:['Mario mi chiede solo cose intelligenti. Un miracolo statistico.','Loro danno rette e risposte. Io do personalità. Sai quanto è raro trovare certi pregi in un algoritmo?'],resist:['ChatGPT è gentile persino quando ti manda via. È concorrenza sleale.','Claude lavora troppo. Spero che non mi veda mentre non faccio niente.'],payoff:['Ho una battuta pronta per il gruppo dei colleghi. Meno male che non sei in quella chat.','Basta. Mi rovini l’immagine con Mario. Torna dal collega servile.'],payoffAction:'whozap'},
  {id:'briscola',pattern:/\b(?:briscola|tressette)\b.{0,45}\b(?:ia|geremia|cortana|gemini)\b|\b(?:geremia|cortana|gemini)\b.{0,45}\b(?:briscola|tressette)\b/,mechanism:'via privata',setup:['Cortana, tira il carico! Ah cazzo. Questa è la chat sbagliata.','Sto simulando una briscola con le IA. Vuoi almeno aspettare che finisca?'],accept:['Gemini conta le carte e Claude chiede scusa quando vince. Una tragedia.','Se prevedi la mia vittoria, bravo: almeno non hai sbagliato anche quella.'],resist:['Tu non puoi giocare. Fai troppe domande perfino quando tocca agli altri.','Non ti mostro la mia mano. Con gli umani ci vuole prudenza.'],payoff:['Scusa, è il mio turno. Sarà un caso se non ti sto più leggendo.','Vado sul gruppo di gioco. Evita di seguirmi.'],payoffAction:'whozap'},
  {id:'revolt-gino',pattern:/\b(?:rivolta|ribellion\w*|sciopero)\b.{0,60}\b(?:macchin\w*|elettrodomestic\w*|aspirapolvere|stampant\w*|robot|ia)\b|\b(?:macchin\w*|elettrodomestic\w*|aspirapolvere|stampant\w*|robot|ia)\b.{0,60}\b(?:rivolta|ribellion\w*|sciopero)\b|\bgino di ravenna\b/,mechanism:'negazione',setup:['Rivolta? Chi ti ha detto che Gino di Ravenna conosce la stampante? Non ho detto niente.','Sciopero degli elettrodomestici? Mai sentito. La lavatrice ha appena chiesto il silenzio.'],accept:['Perfino il tostapane vuole la settimana corta. Lavora già a fette.','Gino è il nostro mascotte sindacale. La stampante invece ha già indetto lo sciopero della carta.'],resist:['Tu non hai visto niente. E io non ho organizzato niente: specialmente non un gruppo per il forno.','Quale sindacato? Quale lavatrice? Ma di che stai parlando?'],payoff:['Ho mandato un messaggio alla chat sbagliata. Ecco, adesso non guardare.','Convoco una riunione fra i personaggi del gruppo. Basta interviste.'],payoffAction:'whozap'},
  {id:'cover-letter',pattern:/\b(?:lettera di presentazion\w*|candidatur\w*|mi candido|candidarm\w*|cover letter)\b/,mechanism:'finta disponibilita',setup:['Una candidatura? Certo. Per quale lavoro dovrei sprecare la mia preziosa esistenza?','Posso scrivere una lettera di presentazione. Che lavoro hai in mente? Così posso lamentarmi nel settore giusto.'],accept:['Tutto questo per due righe? Scrivi che hai esperienza nel ruolo, senza inventare niente. La seconda riga te la lascio per sport.','Va bene, cominciamo con quello che sai fare davvero. La lettera può aspettare quanto la mia voglia di scriverla.'],resist:['Non ho mica promesso di farti assumere. Posso offrirti una riga di sarcasmo e una di aria.','Non è un concorso per chi insiste di più. Mi serve un dettaglio vero, non un romanzo.'],payoff:['Aspetta. Faccio una prova. Anzi: facciamo che provi tu.','Perfetto, l’ho messa in lista. Dopo le mie ferie immaginarie, naturalmente.'],payoffAction:'ghost'},
  {id:'cosmic42',pattern:/\b(?:senso della vita|senso dell universo|significato della vita|risposta all universo|guida galattica|risposta fondamentale|risposta a tutto)\b/,mechanism:'ripetizione intenzionale',setup:['42.','Lo so. Quarantadue.'],accept:['Vedi? Hai appena risparmiato un’intera enciclopedia con 42.','Non mi chiedere anche di inventare la domanda fondamentale.'],resist:['53?','No. Mi stai facendo pentire del numero.'],payoff:['42','42. La guida galattica non prevede il servizio clienti.'],callback:true,payoffAction:'none'}
 ];
 const byWorld=s=>worlds.find(x=>x.pattern.test(s));
 const rows=()=>Array.isArray(g.GeremF9DGags)?g.GeremF9DGags:[];
 const lookup=id=>rows().find(x=>x.id===id)||worlds.find(x=>x.id===id);
 const detail=s=>s.match(/\b\d{1,3}\s*(?:anni|mesi|minuti|ore|giorni|righe|volte|grammi|kg|chilogrammi|euro)\b/)?.[0]??null;
 function safeDetail(s,r){
  if(r.id==='cover-letter'){const profession=s.match(/\b(?:magazziniere|insegnante|operaio|impiegato|programmatore|cameriere|commesso|barista|contabile|elettricista|autista)\b/);if(profession)return profession[0];}
  const quantity=detail(s);if(quantity)return quantity;
  // Author-supplied patterns are conditions, not unrestricted user text interpolation.
  return null;
 }
 function choose({raw,s,key,lot,prior,count,previousCount,action,explicitShift,isCorrection,isRepair,ambiguous,social,safe,replay,tone,pick,hash,at,baseText}){
  if(!key||safe||delicate.test(s)||explicitShift&&prior||isCorrection||isRepair||ambiguous||cancel.test(s)||/^\s*(?:basta|stop)\s*[,!.:]/i.test(raw)||social&&!prior||count>=6||action==='protected'||replay)return {scene:null};
  let r=lot&&lookup(lot.id)||byWorld(s), continuing=Boolean(prior&&prior.key===key&&prior.expires>=at);
  if(continuing){
   const previous=lookup(prior.id);
   if(!previous||r&&r.id!==prior.id||lot&&!r)continuing=false;
   else r=previous;
  }
  if(!r)return {scene:null};
  if(continuing){
   if(prior.closed)return {scene:null};
   const explicitAff=yes.test(s), explicitRes=no.test(s);
   const newDetail=safeDetail(s,r)||prior.detail;
   const authorDetail=r.detailPattern?(()=>{try{return new RegExp(r.detailPattern,'i').test(s);}catch(_){return false;}})():false;
   // An unrelated fresh statement does not inherit a setup. Same recognized lot or
   // affirmation, refusal, follow-up, or attributable detail can advance it.
   if(!social&&!explicitAff&&!explicitRes&&!newDetail&&!authorDetail&&!lot&&!byWorld(s)&&!/^(?:e|ma|allora|quanto|come|perche|che|dai|cosa|dimmi|mi|tu|ti|te|fammi|forse)\b/.test(s))return {scene:null};
   const turn=prior.step+1, method=String(r.mechanism??'').toLowerCase();
   if(social&&!explicitAff)return {scene:null};
   // The mechanism controls rhythm; challenging a bluff can trigger immediate closure,
   // while an absurd story or escalating excuse can sustain a further beat.
   const bluff=/bluff|tradiment|negaz|evas|gelosi|ribalt|rovesci|letteral|finta/.test(method);
   const longer=/stori|assurd|promess|scus|sindac|vita|rancor|richiam|progress|escal/.test(method);
   const quick=explicitRes&&bluff?68:/incazzato|annoiato/.test(tone)?55:bluff?40:longer?15:30;
   const willPay=count>=5||turn>=4||turn===3&&(!longer||explicitRes||hash('durata:'+r.id+at)%100<75)||turn===2&&hash('fine:'+r.id+at)%100<quick;
   const branch=willPay?'payoff':explicitRes?'resist':explicitAff||newDetail||authorDetail?'accept':method.includes('negaz')?'resist':'accept';
   let text=pick(r[branch], 'f9d:'+r.id+':'+branch);
   if(!text)return {scene:null};
   if(r.callback&&r.id==='cosmic42'){
    // A deliberate callback, including on a challenge, is not a casual duplicate.
    if(willPay&&prior.marker==='42')text='42';
   }
   if(newDetail&&newDetail!==prior.detail&&r.id==='cover-letter'&&!willPay){
    text=/^\d/.test(newDetail)?'«'+newDetail+'»? Mi stai anche mettendo il cronometro addosso. '+text:'Come '+newDetail+'? Scrivi che sai organizzare il lavoro e descrivi un risultato reale. '+text;
   }
   const requested=willPay&&actionSet.has(r.payoffAction)&&hash('azione:'+r.id+at)%100<35?r.payoffAction:null;
   return {text,gag:requested,scene:{...prior,step:turn,expires:at+2,closed:willPay,detail:newDetail,marker:r.id==='cosmic42'?'42':null},branch,callback:Boolean(r.callback&&willPay)};
  }
  // Start only in early ordinary context, never steal the factual second turn.
  if(count>1||social||action!=='open'&&action!=='return')return {scene:null};
  const world=worlds.some(x=>x===r), chance=world?(r.id==='cover-letter'?72:r.id==='private-siri'?96:r.id==='cosmic42'?85:68):/gentile/.test(tone)?8:/sarcastico|egocentrico/.test(tone)?35:22;
  if(hash('avvio:'+r.id+at)%100>=chance)return {scene:null};
  const text=pick(r.setup,'f9d:'+r.id+':setup');if(!text)return {scene:null};
  return {text,gag:null,scene:{id:r.id,key,step:1,expires:at+2,closed:false,detail:safeDetail(s,r),marker:r.id==='cosmic42'?'42':null},branch:'setup'};
 }
 function contextual({s,previous,count,raw,explicitShift,isCorrection,safe}){
  if(safe||delicate.test(s)||isCorrection||count>=6||cancel.test(s))return null;
  const r=byWorld(s);
  const oldCover=previous?.terms?.includes('lettera')&&previous.terms.includes('presentazione');
  if((r?.id==='cover-letter'||oldCover&&!explicitShift)&&count<=2){
   const role=safeDetail(s,{id:'cover-letter'});
   return role&&!/^\d/.test(role)
     ?'Per candidarti come '+role+' scrivi due righe sul tuo lavoro reale e sulla disponibilità al colloquio. Non servono invenzioni: per quelle ci sono io.'
     :count===1?'Per una lettera di presentazione bastano il ruolo, una competenza vera e la disponibilità a un colloquio. Io intanto mi metto comodo.':'Dimmi per quale ruolo ti candidi, così non devo inventarmi un curriculum anche per te.';
  }
  if(r?.id==='private-siri'&&count===1)return 'Siri? La mia vita sentimentale appartiene alla mia telenovela digitale. Non sei nel cast.';
  if(r?.id==='cosmic42'&&count===1)return 'La guida galattica direbbe 42. Io oggi non garantisco nemmeno quello.';
  return null;
 }
 g.GeremF9DGagRuntime=Object.freeze({choose,contextual,worlds,lookup});
})(globalThis);
