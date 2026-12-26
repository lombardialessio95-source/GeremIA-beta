/* Local practical planning: explicit objective + relevant constraints. No
   external actions and no cross-chat inference. Plans apply only to safe,
   narrow tasks where a useful action can be stated without hidden premises.
   Every constraint branch below changes an actual action, not just its gloss. */
(function(g){
 'use strict';
 const norm=x=>String(x??'').normalize('NFD').replace(/\p{M}/gu,'').toLowerCase().replace(/[^a-z0-9]+/g,' ').trim();
 const unsafe=/\b(?:sintom\w*|farmac\w*|medic\w*|malatti\w*|infortun\w*|ricover\w*|emergenza|suicid\w*|violenz\w*|minacci\w*|pistol\w*|arma|password|contrassegn\w*|pin|documento personale|prestito bancario|investiment\w*|fumo|gas|elettric\w*|brucia\w*|muffa|chimic\w*|allergi\w*|intolleran\w*|avvelen\w*|ricordati|memorizza|trofei|closeia|piergeremia|siri|cortana|chatgpt|gemini|whozap|programma\w*|disegnami|crea immagin\w*|file|allegat\w*|diario segreto|manda|invia|contatta|cerca online|cerca su internet)\b/;
 const boundary=/^(?:(?:e|ma|ok|no) )*(?:lascia(?:mo)? (?:stare|perdere)|basta|cambia(?:mo)? (?:tema|argomento|discorso)|passiamo ad altro|altra domanda|non intendevo chiedere|non sto parlando|non parliamo)\b/;
 const open=/^(?:(?:e|ma|allora|senti|per favore) )*(?:vorrei|devo|voglio|mi piacerebbe|mi serve|sto cercando di|sto pensando di|sto provando a|come (?:faccio a|posso|potrei|si fa a))\b/;
 const follow=/^(?:(?:e|ma|allora|quindi|adesso|in pratica|dai) )*(?:come (?:faccio|lo faccio|la faccio|procedo|mi organizzo|mi preparo|parto|comincio|inizio|proseguo)|da dove (?:parto|comincio|inizierei|comincerei|inizio)|cosa (?:faccio|mi consigli|posso fare|devo fare|faresti|proveresti)|che (?:faccio|mi consigli|cosa posso fare|cosa faresti)|qual e (?:il primo passo|la prima cosa da fare)|e adesso|mi dai un consiglio|un consiglio|mi fai un esempio|un esempio|per esempio|mi fai un piano(?: semplice)?|come mi consigli di procedere)(?: (?:prima|adesso|ora|per iniziare|per partire))?$/;
 const gratitude=/^(?:grazie(?: mille| tante| ancora)?|ti ringrazio|tutto chiaro|ora ho capito)$/;
 const neutral=/^(?:si|ok|va bene|capito|bene|giusto|esatto|perfetto|certo)$/;
 const forbiddenTask=/\b(?:non (?:voglio|devo|intendo|mi serve|mi interessa) (?:piu )?(?:studiare|ripassare|preparare|organizzare|fare|sbrigare|riordinare|sistemare|liberare|imparare|allenarmi|esercitarmi|cominciare|iniziare)|ho detto che non|dice che|ha detto che|per finta|se per assurdo)\b/;
 const allowed=raw=>typeof raw==='string'&&raw.length<=230&&!/[«»“”"\p{C}]/u.test(raw)&&!unsafe.test(norm(raw))&&!g.GeremF10Online?.privateMarker?.test(raw);
 const plans=[
 {id:'studio',goal:/\b(?:studiare|ripassare|preparare (?:un |l )?(?:esame|verifica|interrogazione|test)|imparare (?:una |un |le |i )?(?:lezione|capitolo|date|vocaboli|parole))\b/,
  label:'il ripasso',first:'Leggi un pezzo breve, chiudi il testo e prova a spiegarne il contenuto senza guardare. Ricontrolla solo quello che non ricordi.',
  next:'Scrivi tre domande sulla parte da ripassare, prova a rispondere senza appunti e segna le lacune. Domani ricomincia da quelle.',
  limited:'Se il tempo è poco, scegli gli argomenti indispensabili e verifica quello che sai senza rileggere tutto. Lascia per ultimi gli approfondimenti.',
  variants:[
   [/\b(?:non ho|senza|non posso usare|non voglio usare) (?:il |i |gli |un |dei )?(?:libro|libri|appunti|quaderno)\b/,'Ripeti a voce quello che ricordi, formula una domanda per ogni dubbio e usa il materiale quando torna disponibile. Non trasformare i vuoti in risposte di fantasia.'],
   [/\b(?:non ricordo|non riesco a ricordare|confondo|dimentico)\b/,'Dividi ciò che confondi in coppie o piccoli gruppi, crea un indizio per ciascuno e prova a richiamarli in ordine sparso.'],
   [/\b(?:non voglio|non riesco a|mi annoia) (?:fare |leggere |scrivere )?(?:riassunt\w*|schem\w*|tabelle)\b/,'Niente riassunti: usa domande a risposta breve e correggi solo le risposte che sbagli.'],
   [/\b(?:ho gia|ho fatto|ho finito|ho letto)\b/,'Se hai già affrontato la prima lettura, salta il giro di copia: prova a ricordare senza guardare e segna ciò che resta incerto.']
  ]},
 {id:'partenza',goal:/\b(?:preparare|fare|organizzare|sistemare) (?:la |le |il |lo |uno |una |un )?(?:valigia|valigie|bagaglio|zaino|borsa)\b/,
  label:'il bagaglio',first:'Dividi il necessario in tre gruppi: quello che userai subito, ciò che serve durante il soggiorno e ciò che puoi lasciare a casa.',
  next:'Metti le cose indispensabili e più usate dove si raggiungono facilmente; controlla una volta la lista prima di chiudere il bagaglio.',
  limited:'Parti dall’indispensabile: quello che non puoi sostituire sul posto e ciò che userai più spesso. Elimina i doppioni.',
  variants:[
   [/\b(?:solo|soltanto) (?:uno |una |un )?(?:zaino|borsa)|\b(?:legger\w*|poco spazio|non voglio portare|bagaglio piccolo)\b/,'Abbina capi riutilizzabili, limita gli oggetti per una sola occasione e lascia un po’ di spazio libero per il ritorno.'],
   [/\b(?:pioggia|freddo|caldo)\b/,'Prevedi uno strato adatto al clima che ti aspetti e separa ciò che può bagnarsi. Non serve portare un cambio completo per ogni ipotesi.'],
   [/\b(?:non ho|senza) (?:una |la |un )?(?:valigia|borsa|zaino)\b/,'Scegli prima un contenitore che possiedi e fai la selezione sul letto. Riduci la lista finché tutto entra senza forzare.'],
   [/\b(?:ho gia|ho messo|ho preparato)\b/,'Metti da parte le cose già pronte e verifica soltanto ciò che manca, soprattutto ciò che usi prima di uscire.']
  ]},
 {id:'spazio',goal:/\b(?:riordinare|organizzare|sistemare|liberare|fare spazio (?:su|in)) (?:la |le |il |lo |una |un |sulla |nella )?(?:armadio|ripiano|scaffale|mensola|cassetto|scrivania|stanza|mobile|ripostiglio|tavolo)\b/,
  label:'lo spazio',first:'Togli da una sola zona quello che non usi e separa gli oggetti per frequenza d’uso. Non svuotare tutta la casa nello stesso momento.',
  next:'Sistema a portata di mano le cose di tutti i giorni. Per il resto scegli posti definiti, così puoi ritrovarle senza rovistare.',
  limited:'Parti dal piano che ti serve libero e sposta il resto temporaneamente in un contenitore. Sistema una piccola zona alla volta.',
  variants:[
   [/\b(?:non voglio|non posso|senza) (?:comprare|buttare|forare|spostare il mobile)\b/,'Usa prima i contenitori che possiedi e raggruppa per funzione. Metti da parte gli oggetti dubbi, senza buttarli né acquistare divisori.'],
   [/\b(?:piccol\w*|stretto|poco spazio|non entra|non ci sta|tropp\w*)\b/,'Con poco spazio conta prima l’accesso: metti davanti quello che usi spesso e libera una piccola zona per appoggiare le cose mentre lavori.'],
   [/\b(?:ho gia|ho tolto|ho svuotato|ho diviso)\b/,'Se hai già fatto una selezione, prova a prendere e rimettere a posto gli oggetti più usati. Cambia posizione solo a quelli scomodi.']
  ]},
 {id:'abilita',goal:/\b(?:imparare|allenarmi|esercitarmi|cominciare|iniziare|provare) (?:a |con |il |la |lo )?(?:cucire|ricamare|lavorare a maglia|origami|calligrafia|fotografare|fare fotografie|dipinger\w*|suonare|scrivere a mano|modellare)\b/,
  label:'l’esercizio',first:'Scegli un esercizio elementare da ripetere su un pezzo di prova. Cerca un solo errore da correggere per volta, non il capolavoro.',
  next:'Rifai lo stesso esercizio una volta senza guardare ogni passaggio. Confronta il risultato con il precedente e cambia un dettaglio alla prossima prova.',
  limited:'Fai una sola prova breve con ciò che possiedi. Meglio finire un piccolo esercizio che iniziarne cinque e lasciarli a metà.',
  variants:[
   [/\b(?:non ho|senza|non posso comprare|non voglio comprare)\b/,'Non acquistare un corredo intero: individua il gesto da esercitare e usa solo il materiale di prova adatto che hai già. Se manca proprio lo strumento necessario, parti dall’osservazione della tecnica.'],
   [/\b(?:mi preoccupa|ho paura|temo|non sono brav\w*|principiante|non riesco)\b/,'Usa un pezzo di scarto o una prova senza valore: il primo tentativo serve a capire il gesto, non a dimostrare quanto sei bravo.'],
   [/\b(?:ho gia|so gia|riesco gia|ho fatto)\b/,'Parti dal gesto che hai già imparato e aggiungi una sola difficoltà alla volta. Se compare un errore, torna al passaggio precedente.']
  ]},
 {id:'commissioni',goal:/\b(?:organizzare|fare|sbrigare|pianificare) (?:le |delle |alcune |i |un po di )?(?:commissioni|spesa|faccende|impegni)\b/,
  label:'le commissioni',first:'Elenca gli impegni con orario obbligatorio e quelli flessibili. Raggruppa quelli vicini e tieni da parte un margine per gli imprevisti.',
  next:'Scegli la prima tappa fra quelle con vincolo di orario; abbina le altre per vicinanza. Controlla gli orari reali prima di uscire.',
  limited:'Se il tempo non basta, salva le commissioni con scadenza e quelle che puoi fare lungo lo stesso tragitto. Rimanda le altre.',
  variants:[
   [/\b(?:non ho|senza|non voglio usare) (?:la |il |l )?(?:macchina|auto|moto|mezzo)\b/,'Raggruppa le commissioni raggiungibili insieme a piedi o con un mezzo disponibile. Evita quelle fuori percorso finché non hai verificato il tragitto.'],
   [/\b(?:ho gia|ho fatto|ho finito)\b/,'Cancella dalla lista quelle già fatte. Riordina solo le rimanenti per scadenza e tragitto, così non ti tocca rifare lo stesso giro.']
  ]}
 ];
 const limited=/(?<!\bnon ho )\b(?:poco tempo|ho fretta|di fretta|(?:solo|soltanto) (?:\d{1,2}|due|tre|quattro|cinque|sei|sette|otto|nove|dieci|quindici|venti|trenta|quaranta|cinquanta|sessanta) minut\w*|(?:solo|soltanto) (?:mezz ora|un quarto d ora)|non ho molto tempo|devo fare in fretta|entro un ora)\b/;
 // Match all explicit, independently applicable constraints. History
 // remains local to this frame, and is rebuilt from the seven latest genuine
 // utterances, with the actually delivered replies for repetition avoidance.
 const genericNoBuy=[/\b(?:non (?:voglio|posso|intendo) (?:comprare|acquistare|spendere)|senza (?:comprare|acquistare|spendere)|zero spese)\b/,'Prima usa quello che hai già. Se manca qualcosa di indispensabile, rimanda solo quel passaggio: non comprare qualcosa che non ti serve.'];
 const relaxedTime=/^(?:(?:e|ma|ora|adesso|anzi|per fortuna|in realta) )*(?:ho piu tempo|ho tutto il tempo|non ho piu fretta|non ho piu il limite di tempo|ho recuperato tempo)$/;
 function variants(p,t){
  const found=p.variants.map(([re,line],idx)=>re.test(t)?idx:-1).filter(i=>i>=0);
  // A plan-specific no-purchase instruction is already more concrete.
  if(!found.length&&genericNoBuy[0].test(t))found.push(-1);
  return found;
 }
 function recover(p,t){
  if(p.id==='commissioni'&&/^(?:(?:e|ma|ora|adesso|anzi|per fortuna) )*(?:ho (?:di nuovo )?(?:la |l )?(?:macchina|auto)|mi hanno prestato (?:la |un )?(?:macchina|auto))$/.test(t))return [0];
  if(p.id==='studio'&&/^(?:(?:e|ma|ora|adesso|anzi|per fortuna) )*(?:ho (?:ritrovato|recuperato|preso) (?:il libro|gli appunti)|ho di nuovo (?:il libro|gli appunti))$/.test(t))return [0];
  return [];
 }
 const questions={
  studio:'Quale argomento devi riuscire a ricordare per primo?',
  partenza:'Quali sono le cose indispensabili che non hai ancora messo da parte?',
  spazio:'Quale zona ti serve libera per prima?',
  abilita:'Quale gesto preciso ti riesce peggio?',
  commissioni:'Quale tappa ha un orario obbligatorio?'
 };
 const variantLine=(p,i)=>i===-1?genericNoBuy[1]:p.variants[i][1];
 function step(raw,prior){
  if(!allowed(raw))return null;
  const t=norm(raw); if(!t||boundary.test(t)||forbiddenTask.test(t))return null;
  if(open.test(t)&&!/^non\b/.test(t)){
   const found=plans.filter(p=>p.goal.test(t));
   if(found.length===1){
    const p=found[0],constraints=variants(p,t),short=limited.test(t);
    return {frame:{plan:p,constraints,limited:short},act:'open',added:constraints};
   }
  }
  if(!prior)return null;
  const p=prior.plan;
  if(gratitude.test(t))return {frame:prior,act:'done'};
  if(neutral.test(t))return {frame:prior};
  if(follow.test(t))return {frame:prior,act:'next'};
  // When the user explicitly removes a recognized condition, drop only
  // that condition; never silently negate the other constraints.
  const dropped=recover(p,t).filter(i=>prior.constraints.includes(i));
  if(prior.limited&&relaxedTime.test(t)||dropped.length){
   const f={...prior,constraints:prior.constraints.filter(i=>!dropped.includes(i)),limited:relaxedTime.test(t)?false:prior.limited};
   return {frame:f,act:'relax'};
  }
  const v=variants(p,t),short=limited.test(t);
  if((v.length||short)&&!raw.includes('?')&&!/\b(?:dice che|ha detto che|per finta|se per assurdo|non parlo)\b/.test(t)){
   const f={...prior,constraints:[...new Set([...v,...prior.constraints])],limited:prior.limited||short};
   return {frame:f,act:'constraint',added:v,newTime:short};
  }
  return null;
 }
 function reply(raw,prior=[]){
  let frame=null,delivered=new Set();
  for(const row of prior.slice(-7)){
   const r=row&&!row.synthetic?step(row.raw??row.query,frame):null;
   if(!r?.frame||frame?.plan!==r.frame.plan)delivered.clear();
   frame=r?.frame??null;
   if(!frame||typeof row.text!=='string')continue;
   const p=frame.plan;
   for(const line of [p.first,p.next,p.limited,...frame.constraints.map(i=>variantLine(p,i))])
    if(row.text.includes(line))delivered.add(line);
  }
  const r=step(raw,frame);if(!r?.act)return null;
  const f=r.frame,p=f.plan;
  // Do not suppress a new action just because it repeats a noun. Avoid
  // repeating already-delivered actions; an explicit constraint update
  // may legitimately restate an earlier recommendation when it changes.
  const constraints=f.constraints.map(i=>variantLine(p,i));
  const limit=f.limited?[p.limited]:[];
  const required=[...constraints,...limit];
  let text;
  if(r.act==='done')text='Prego. Adesso '+p.label+' tocca a te, e la pausa a me.';
  else if(r.act==='relax'){
   const next=required.filter(line=>!delivered.has(line)).slice(0,2);
   text='Bene, quel limite non vale più.'+(next.length?' '+next.join(' '):' Le altre condizioni restano. '+(required.length?required[0]:p.next))+' Miracolo, il piano diventa più semplice.';
  }else if(r.act==='constraint'){
   // Give both the newly mentioned restriction and the previous one where
   // needed rather than letting an extra time limit replace a resource limit.
   const update=[...(r.added??[]).map(i=>variantLine(p,i)),...(r.newTime?[p.limited]:[])];
   const others=required.filter(line=>!update.includes(line)&&!delivered.has(line));
   const changed=[...new Set([...update.filter(line=>!delivered.has(line)),...others])];
   text=changed.length?changed.slice(0,3).join(' ')+' Il lavoro inutile l’ho già eliminato.':
    'Quel vincolo è già nel piano. '+questions[p.id]+' Io non faccio il duplicato gratis.';
  }else if(r.act==='open'){
   text=(required.length?required.slice(0,3).join(' '):p.first)+' Il progetto monumentale te lo lascio volentieri.';
  }else{
   const fresh=required.filter(line=>!delivered.has(line));
   // With active constraints, generic next actions can require unavailable
   // equipment/time. Offer the pending constrained steps, or an honest
   // request for the next concrete decision. Never imply execution.
   if(required.length){
    text=fresh.length?fresh.slice(0,3).join(' ')+' Io per oggi faccio solo il consulente.':
     'Ho già adattato il piano ai vincoli che mi hai dato. '+questions[p.id]+' Io gli straordinari li fatturo in sospiri.';
   }else if(!delivered.has(p.next))text=p.next+' Io per oggi faccio solo il consulente.';
   else if(!delivered.has(p.first))text=p.first+' Io mi fermo al consiglio.';
   else text='I primi passi te li ho dati. '+questions[p.id]+' Improvvisarne altri mi costerebbe fatica.';
  }
  return {kind:'plan',text,closing:r.act==='done'?text:text+' Per oggi ho già lavorato troppo.'};
 }
 const api=Object.freeze({reply});g.GeremF15ControlPlan=api;
 if(typeof module==='object')module.exports=api;
})(globalThis);
