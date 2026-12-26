/* Small offline explanatory catalogue. It is intentionally not an encyclopedia:
   a topic alone is insufficient to answer, and unknown details are not invented.
   A follow-up carries only a contiguous, explicit question frame, not persistent
   memory or a previous assistant's assertion. */
(function(g){
 'use strict';
 const norm=x=>String(x??'').normalize('NFD').replace(/\p{M}/gu,'').toLowerCase().replace(/[^a-z0-9]+/g,' ').trim();
 const clean=x=>String(x??'').replace(/\s+/gu,' ').trim();
 const cards=[
  ['fotografia','fotografia|fotografie|macchina fotografica|fotocamera|foto', 'Una fotografia registra la luce che arriva dalla scena su un sensore o sulla pellicola.', 'L’obiettivo convoglia la luce; diaframma e tempo di esposizione regolano quanta ne arriva.', 'Un tempo breve congela meglio il movimento, un tempo lungo può lasciarne una scia.'],
  ['lievitazione','lievitazione|lievito|impasto lievitato', 'La lievitazione fa crescere l’impasto grazie al gas che rimane intrappolato al suo interno.', 'Il lievito usa parte degli zuccheri e produce anidride carbonica.', 'Le bollicine nell’impasto lo rendono più voluminoso; temperatura e tempo influenzano la crescita.'],
  ['condensa','condensa|condensazione|appannamento|vetri appannati', 'La condensa è acqua liquida che si forma a partire dal vapore presente nell’aria.', 'Quando l’aria umida incontra una superficie abbastanza fredda, una parte del vapore condensa.', 'Sulla superficie di un bicchiere freddo può comparire acqua senza che il bicchiere perda.'],
  ['evaporazione','evaporazione|evapora|evaporare|evaporano','L’evaporazione è il passaggio da liquido a vapore dalla superficie del liquido.', 'Alcune molecole hanno energia sufficiente per lasciare la superficie; non occorre arrivare all’ebollizione.', 'Il bucato asciuga anche senza bollire. Aria in movimento e temperatura possono velocizzare il processo.'],
  ['ombre','ombra|ombre|penombra','Un’ombra è una zona in cui un oggetto intercetta la luce proveniente da una sorgente.', 'La posizione e la dimensione dell’ombra dipendono dalla geometria fra sorgente, ostacolo e superficie.', 'Avvicinando un oggetto a una lampada piccola, la sua ombra sulla parete può diventare più grande.'],
  ['arcobaleno','arcobaleno|arcobaleni','L’arcobaleno mostra colori separati della luce solare in particolari condizioni di pioggia.', 'La luce cambia direzione entrando e uscendo dalle gocce; viene riflessa all’interno e dispersa nei colori.', 'Lo si osserva tipicamente con il Sole alle spalle e le gocce davanti. Non è un arco sospeso a una distanza fissa.'],
  ['eclissi','eclissi','Un’eclissi avviene quando Sole, Terra e Luna si allineano abbastanza da produrre un occultamento o un’ombra.', 'Nell’eclissi solare la Luna copre il Sole dalla prospettiva di una parte della Terra; in quella lunare la Luna passa nell’ombra terrestre.', 'Non avviene ad ogni Luna nuova o piena, perché l’orbita lunare è inclinata rispetto a quella terrestre.'],
  ['maree','marea|maree','Le maree sono variazioni periodiche del livello del mare.', 'Dipendono soprattutto dalla differenza di attrazione gravitazionale della Luna sulle diverse parti della Terra; contribuisce anche il Sole.', 'Il livello e l’orario cambiano da costa a costa, anche a causa della forma dei fondali e delle coste.'],
  ['stagioni','stagioni|stagione','Nel corso dell’anno, l’inclinazione dell’asse terrestre modifica quanto Sole ricevono le diverse latitudini.', 'Quando un emisfero è inclinato verso il Sole, le giornate sono più lunghe e la luce arriva più direttamente.', 'Quando è estate nell’emisfero nord, in quello sud è inverno: non è la distanza dal Sole a spiegare principalmente le stagioni.'],
  ['fusi orari','fuso orario|fusi orari','I fusi orari organizzano gli orari civili delle diverse regioni del mondo.', 'La Terra ruota: il momento del mezzogiorno solare cambia con la longitudine. I confini dei fusi sono anche amministrativi.', 'Quindici gradi di longitudine equivalgono circa a un’ora solare, ma gli orari ufficiali seguono leggi e confini.'],
  ['suono','suono|onde sonore|eco|acustica','Il suono è una perturbazione meccanica che si propaga attraverso un mezzo, come aria, acqua o solidi.', 'Le vibrazioni producono variazioni di pressione; un eco è una riflessione del suono che arriva in ritardo rispetto al suono diretto.', 'In un ambiente con superfici dure il suono tende a riflettersi di più che in uno ricco di materiali assorbenti.'],
  ['galleggiamento','galleggiamento|galleggia|galleggiano|spinta di archimede','Un corpo immerso riceve una spinta verso l’alto pari al peso del fluido che sposta.', 'Un oggetto galleggia in equilibrio quando la spinta bilancia il suo peso.', 'Una nave cava può galleggiare anche se fatta di metallo: la sua densità media, includendo il volume interno, conta.'],
  ['pressione','pressione atmosferica|pressione dell aria','La pressione atmosferica è la forza per unità di superficie esercitata dall’aria.', 'Le molecole dell’aria urtano le superfici; in generale la pressione diminuisce salendo di quota.', 'Un barometro misura la pressione. Una variazione non basta da sola a definire il meteo futuro.'],
  ['calore','conduzione termica|isolamento termico|calore|isolante','Il calore è energia trasferita a causa di una differenza di temperatura.', 'Materiali diversi conducono il calore in modo diverso; conduzione, convezione e irraggiamento sono meccanismi di trasferimento.', 'Una superficie metallica può sembrare più fredda del legno alla stessa temperatura perché trasferisce calore più rapidamente.'],
  ['magnetismo','magnete|magneti|magnetismo|campo magnetico','I magneti producono un campo magnetico; possono attirare alcuni materiali e interagire con altri magneti.', 'Poli uguali si respingono e poli opposti si attraggono. Non tutti i metalli sono attratti da un magnete.', 'Una bussola usa un ago magnetizzato che si orienta nel campo magnetico terrestre.'],
  ['bussola','bussola|bussole','La bussola indica una direzione grazie a un ago magnetizzato.', 'L’ago può ruotare e tende ad allinearsi con il campo magnetico terrestre locale, non esattamente con il nord geografico.', 'Oggetti metallici o magneti vicini possono alterare la lettura; conviene allontanarli.'],
  ['fotosintesi','fotosintesi|clorofilla','Nella fotosintesi le piante usano energia luminosa per produrre composti organici a partire da acqua e anidride carbonica.', 'La clorofilla assorbe parte della luce; nella fotosintesi ossigenica si libera ossigeno.', 'Le piante non assorbono tutto il carbonio dal terreno: gran parte viene dalla CO₂ dell’aria.'],
  ['impollinazione','impollinazione|impollinano|polline','L’impollinazione trasferisce il polline verso la parte femminile del fiore.', 'Può avvenire grazie ad animali, al vento o in altri modi; non coincide necessariamente con la fecondazione.', 'Visitando più fiori, un insetto può trasportare polline da uno all’altro.'],
  ['migrazione animale','migrazione degli uccelli|uccelli migratori|migrazione animale','Molti animali si spostano stagionalmente fra aree diverse, spesso per trovare cibo o ambienti adatti alla riproduzione.', 'Il momento e il percorso dipendono dalla specie, dai ritmi biologici e dalle condizioni ambientali.', 'Non tutti gli uccelli migrano e non tutte le popolazioni di una stessa specie fanno lo stesso viaggio.'],
  ['fossili','fossile|fossili|fossilizzazione','Un fossile è una traccia o un resto conservato di un organismo del passato.', 'La sepoltura e particolari condizioni possono conservarne la forma, sostituirne il materiale o preservarne un’impronta.', 'Anche un’orma fossile può dare informazioni, pur non essendo una parte del corpo.'],
  ['vulcani','vulcano|vulcani|magma|lava','Un vulcano è una struttura da cui materiali magmatici e gas possono raggiungere la superficie.', 'Il magma contiene gas e può risalire attraverso fratture; quando raggiunge la superficie, il materiale fuso si chiama lava.', 'Le eruzioni non sono tutte esplosive: dipendono anche dalla composizione del magma e dalla quantità di gas.'],
  ['rocce sedimentarie','roccia sedimentaria|rocce sedimentarie|sedimenti','Le rocce sedimentarie derivano spesso dall’accumulo e consolidamento di sedimenti.', 'Nel tempo compattazione e cementazione possono trasformare accumuli di materiale in roccia.', 'Gli strati e gli eventuali fossili possono raccontare gli ambienti del passato, senza avere tutti la stessa origine.'],
  ['riciclo','riciclo|riciclare|riciclaggio','Riciclare significa recuperare materiali dai rifiuti per usarli come materia in nuovi processi produttivi.', 'La separazione dei materiali facilita il recupero; non tutti gli oggetti sono riciclabili nello stesso impianto.', 'Riutilizzare un barattolo non è lo stesso che riciclarne il materiale. Per la raccolta contano le regole locali.'],
  ['codice a barre','codice a barre|codici a barre','Un codice a barre rappresenta informazioni tramite un disegno leggibile da un sistema ottico.', 'Lo scanner trasforma il contrasto fra aree chiare e scure in dati secondo le regole del formato.', 'Un codice prodotto in genere identifica un articolo; il prezzo viene recuperato dal sistema commerciale, non dalle barre in sé.'],
  ['QR','qr|codice qr','Un QR è un codice bidimensionale che può memorizzare dati in una griglia di moduli chiari e scuri.', 'I marcatori aiutano il lettore a orientare la griglia; la correzione degli errori consente di tollerare alcuni danni.', 'Può contenere testo o un indirizzo, ma non garantisce che l’indirizzo sia affidabile.'],
  ['stampa tipografica','stampa tipografica|caratteri mobili|tipografia','La stampa a caratteri mobili permette di comporre testi riutilizzando elementi che rappresentano i singoli caratteri.', 'I caratteri vengono composti, inchiostrati e premuti contro il supporto per riprodurre le pagine.', 'Il metodo consente di stampare più copie senza ricopiare ogni pagina a mano.'],
  ['prospettiva','prospettiva|punto di fuga','La prospettiva lineare rappresenta la profondità su una superficie piana.', 'Linee parallele nello spazio possono apparire convergenti verso un punto di fuga nell’immagine.', 'Le rotaie sembrano avvicinarsi all’orizzonte, anche se la loro distanza reale non cambia.'],
  ['metafora','metafora|metafore','Una metafora usa una parola o un’immagine in senso figurato, trasferendo una caratteristica da un ambito a un altro.', 'Il legame non è dichiarato come paragone esplicito: è affidato all’interpretazione del lettore.', 'Dire «quella giornata è stata una maratona» suggerisce fatica e durata, non una corsa vera.'],
  ['ritmo','ritmo musicale|tempo musicale|battute musicali','Il ritmo organizza nel tempo durate, pause e accenti.', 'Il tempo stabilisce la velocità della pulsazione, mentre il ritmo può distribuire suoni e pause in modi diversi.', 'Si può battere la stessa pulsazione regolare e alternare suoni più corti e più lunghi.'],
  ['scacchiera','scacchiera|scacchi','Negli scacchi i giocatori muovono a turno pezzi con regole diverse cercando di dare scacco matto.', 'Il re non può essere lasciato sotto attacco; scacco matto significa che nessuna mossa legale riesce a evitare lo scacco.', 'Una torre percorre righe e colonne, un alfiere diagonali e un cavallo salta con una mossa a L.']
 ].map(([label,aliases,definition,mechanism,example])=>({label,match:new RegExp('(?:^| )(?:'+aliases+')(?: |$)'),definition,mechanism,example}));
 const forbidden=/\b(?:ricordati|memorizza|nome mio|mio nome|password|credenziali|sintomi|farmac\w*|medic\w*|ricover\w*|suicid\w*|violent\w*|emergenza|bomba|arma|hack\w*|allegat\w*|disegnami|programmami|inviami|scrivimi|contatta|cerca su internet|cerca online|diario segreto|trofei|closeia|piergeremia|siri|cortana|chatgpt|gemini|whozap)\b/;
 const programming= /\b(?:programmazion\w*|programm(?:are|ato|ata)|software|script|python|javascript|typescript|html|java|algoritm\w*|sorgente|debug\w*|codice sorgente|scrivere codice|scrivi codice)\b/;
 const boundary=/^(?:(?:e|ma|ok|no) )*(?:lascia(?:mo)? (?:stare|perdere)|basta|cambia(?:mo)? (?:tema|argomento|discorso)|passiamo ad altro|altra domanda|non voglio sapere|non intendevo chiedere|non sto parlando|non parliamo|non mi interessa)\b/;
 const allowed=raw=>typeof raw==='string'&&raw.length<=210&&!/[«»“”"\p{C}]/u.test(raw)&&!forbidden.test(norm(raw))&&!programming.test(norm(raw))&&!g.GeremF10Online?.privateMarker?.test(raw);
 const neutral=/^(?:si|ok|va bene|capito|ho capito|bene|giusto|esatto|perfetto|certo)$/;
 const question=/^(?:(?:e|ma|allora|quindi|senti|per favore|secondo te) )*(?:cos e|cos era|che cos e|che cosa (?:e|sono|significa|succede)|cosa (?:e|sono|significa|vuol dire|succede)|come (?:funzion\w*|si legg\w*|avviene|si form\w*|si produc\w*|si genera|si spieg\w*|si riconosc\w*)|perche|da cosa dipend\w*|a cosa (?:serve|servono)|mi spieghi|spiegami|qual e la differenza|che differenza c e|che significa)\b/;
 const detail=/^(?:(?:e|ma|allora|quindi|dai|senti) )*(?:perche|come mai|da cosa dipende|come funziona|come funzionano|come avviene|come avvengono|come succede|come si forma|come si produce|come si genera|come si crea|perche succede|perche accade|da che cosa dipende|me lo spieghi(?: meglio)?|me la spieghi(?: meglio)?|non (?:l ho|ho|ti ho) capito|in che senso|spiegami meglio|me lo rispieghi|puoi (?:spiegarti|spiegarlo) meglio|in parole semplici|piu semplice|me lo dici in parole semplici|mi fai un esempio|mi fai un altro esempio|fammi un esempio|fammi un altro esempio|un altro esempio|un esempio|per esempio|e un esempio|a cosa serve|come si vede nella pratica|mi fai capire con un esempio|quindi in pratica|sei sicuro|davvero)$/;
 const goodbye=/^(?:(?:ok|va bene|perfetto|bene|tutto chiaro) )?(?:grazie(?: mille| tante| ancora)?|ti ringrazio|tutto chiaro|ora (?:ho capito|e chiaro)|ciao|alla prossima)$/;
 const compare=/\b(?:differenza|differenze|diverso|diversa|confronto|confronta|rispetto a)\b/;
 const directPredicate=/\b(?:mio|mia|miei|mie|non funziona|non si apre|si e rotto|non riesco|problema|quanto|quanti|quante|quando|chi ha|chi invent|chi scopri|dove|primo|data|prezzo|costo|misur\w*|nome|causa esatta|formula|percentuale|quale specie|quale tipo|quale materiale)\b/;
 function step(raw,prior){
  if(!allowed(raw))return null;
  const t=norm(raw); if(!t||boundary.test(t))return null;
  const found=cards.filter(c=>c.match.test(t)).sort((a,b)=>t.search(a.match)-t.search(b.match));
  // Match a concept only in a genuine explanatory question. A factual
  // assertion, a negated concept or another user's quotation cannot open it.
  if(found.length&&question.test(t)&&!directPredicate.test(t)&&!/\b(?:non (?:voglio|parlo|intendo|chiedo)|per finta|se per assurdo|dice che|ha detto che)\b/.test(t)){
   if(found.length===2&&compare.test(t))return {frame:{card:found[0],other:found[1],part:'compare'},act:'compare'};
   // A narrow direct question about a different entity must not be forced
   // onto a card containing a single shared word.
   if(found.length!==1)return null;
   const card=found[0],mechanism=/\b(?:come (?:funzion\w*|si legg\w*|avvien\w*|si form\w*|si produc\w*|si genera)|perche|da cosa dipende)\b/.test(t);
   return {frame:{card,part:mechanism?'mechanism':'definition'},act:mechanism?'mechanism':'definition'};
  }
  if(!prior)return null;
  if(goodbye.test(t))return {frame:prior,act:'done'};
  if(neutral.test(t))return {frame:prior};
  if(detail.test(t)){
   const example=/\b(?:esempio|pratica|semplici|semplice|non (?:l ho|ho|ti ho) capito|in che senso)\b/.test(t);
   if(prior.other)return {frame:prior,act:/\b(?:funzionano|avvengono)\b/.test(t)?'bothMechanisms':example?'disambiguateExample':'disambiguate'};
   const part=example?'example':'mechanism';
   return {frame:{...prior,part},act:part};
  }
  // An explicit switch to a second known concept, with an elliptical
  // question. It is not a request about any noun in a statement.
  if(found.length===1&&raw.endsWith('?')&&/^(?:e|ma|invece) (?:il|la|lo|i|le|gli|l )?/.test(t)&&t.split(' ').length<=7&&!directPredicate.test(t)){
   if(/\b(?:non|hai|ho|abbiamo|preferisco|vorrei|voglio)\b/.test(t))return null;
   return {frame:{card:found[0],part:'definition'},act:'definition'};
  }
  return null;
 }
 const asides={
  definition:['La definizione te l’ho data. La lezione intera no.','Ecco il concetto, senza convocare il consiglio dei professori.'],
  mechanism:['Non mi chiedere anche di costruire il laboratorio.','Il meccanismo è questo. Gli straordinari no.'],
  example:['Un esempio solo. Non ho aperto un corso serale.','Vedi? La pratica a volte evita dieci pagine di teoria.'],
  compare:['Sono due concetti distinti. Non appiccichiamoli con lo scotch.']
 };
 function reply(raw,prior=[]){
  let frame=null;
  // Only actual assistant text can establish that a fact has been delivered.
  // Mock/online replies and synthetic messages never consume an explanation.
  const delivered=new Set();
  for(const row of prior.slice(-7)){
   frame=row&&!row.synthetic?step(row.raw??row.query,frame)?.frame??null:null;
   if(!frame){delivered.clear();continue;}
   for(const c of [frame.card,frame.other].filter(Boolean)){
    for(const part of ['definition','mechanism','example']){
     if(typeof row.text==='string'&&row.text.includes(c[part]))delivered.add(c.label+':'+part);
    }
   }
  }
  const r=step(raw,frame);if(!r?.act)return null;
  const f=r.frame,act=r.act;
  let text;
  if(act==='done')text='Prego. '+(f.other?'Per '+f.card.label+' e '+f.other.label:'Sul tema: '+f.card.label)+', per oggi finisce la lezione. E io posso tornare a non fare niente.';
  else if(act==='compare')text=f.card.definition+' '+f.other.definition+' '+asides.compare[0];
  else if(act==='bothMechanisms')text=f.card.mechanism+' '+f.other.mechanism+' Due spiegazioni. Straordinario non retribuito.';
  else if(act==='disambiguate'||act==='disambiguateExample')text=(act==='disambiguateExample'?'Vuoi un esempio per ':'Intendi il funzionamento di ')+f.card.label+' o '+f.other.label+'? Io due lezioni contemporaneamente non le tengo.';
  else {
   const key=f.card.label+':'+act;
   const fact=f.card[act];
   const pool=asides[act];
   if(delivered.has(key)){
    if(act==='mechanism'&&!delivered.has(f.card.label+':example'))text=f.card.example+' Te l’ho messo in pratica. La teoria l’abbiamo già fatta.';
    else if(act==='example')text='Un altro esempio su '+f.card.label+' non me lo invento. Quello di prima è il mio intero contributo alla scienza di oggi.';
    else text='Su '+f.card.label+' il punto è quello già spiegato. Quale passaggio vuoi approfondire? La ripetizione a nastro non è nel contratto.';
   }else text=fact+' '+pool[(prior.length+f.card.label.length)%pool.length];
  }
  const topics=[f.card.label,...(f.other?[f.other.label]:[])];
  return {kind:'inquiry',topics,act,text,closing:act==='done'?text:text+' Per oggi niente interrogazione.'};
 }
 function canUse(candidate,plan){
  if(!candidate||!plan||plan.exhausted||plan.replyKind==='protected'||plan.operation||plan.detailed||plan.gagScene||plan.escapeFamily||plan.creativeFamily)return false;
  if(!plan.answerGrounded)return true;
  return candidate.kind==='inquiry'&&plan.topic==='code'&&
   candidate.topics?.length>0&&candidate.topics.every(t=>t==='QR'||t==='codice a barre')&&
   !plan.creativeFamily;
 }
 const api=Object.freeze({reply,canUse});
 g.GeremF15ControlInquiry=api;if(typeof module==='object')module.exports=api;
})(globalThis);
