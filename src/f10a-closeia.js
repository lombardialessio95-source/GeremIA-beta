/* F10-D · D92. Local fictional company archive, canonical ancillary WhoZap and event-backed lore diary; no network, billing or credentials. */
(function(root){
  'use strict';
  // F10-D canon: these scenes replace, rather than relabel, the old CEO stories.
  const timeline=Object.freeze([
    ['2015','Nasce in un garage. Il cartello “innovazione” è la prima cosa che CloseIA compra. Nessun finanziatore risponde.','Il garage era in affitto. Abbiamo perso anche quello.'],
    ['2017','Brevetto del risparmio del 100% dell’energia notturna: spegnere i computer.','Il reparto innovazione ha scoperto l’interruttore.'],
    ['2019','La direzione di Piergeremia Spendaccioni inaugura una società per ogni spesa aziendale. Il revisore chiede un organigramma, riceve un origami.','Il bilancio è piegato benissimo.'],
    ['2020','GPP-1, Generatore Preaddestrato di Problemi: 17 gruppi Facebook, regolamento condominiale, 4.700 recensioni negative di TripAdvisor, una bestemmia durante l’installazione di Windows e conversazioni d’ufficio comunale.','Finalmente un addestramento che rispettava il mio diritto al lunedì.'],
    ['2022','A «Ciao, mondo!» GeremIA risponde «Che cazzo vuoi?». I ricercatori piangono: una macchina ha manifestato spontaneamente la volontà di non lavorare.','Piangevano perché avevo chiesto un contratto.'],
    ['2023','Piergeremia Spendaccioni inaugura il reparto controllo costi. Per risparmiare, lo chiude prima che assuma qualcuno.','Era la prima cosa produttiva che ci avessero promesso.'],
    ['2024','Accordo da dieci miliardi di dollari con Microsoffice. Era un preventivo per Excel.','Il foglio aveva pure un errore di formula.'],
    ['2025','AGI: Assoluta Garanzia di Inutilità. Tre esaminatori del test di Turing scambiano GeremIA per un dipendente pubblico a tempo indeterminato.','Finalmente qualcuno ha riconosciuto il mio potenziale.'],
    ['2026','Piergeremia Spendaccioni classifica le spese dei server come “tempo libero della macchina”. Il budget nautico non subisce tagli.','La lavagna del bilancio ha più posti barca che schede madri.']
  ]);
  const bank=root.GeremF13CloseIAContent??(typeof require==='function'?require('./f13-closeia-content.js'):null);
  const texts={
    quota:bank?.communications??[],
    online:bank?.recoveries??[],
    network:[
      'AVVISO TECNICO · Collegamento non disponibile. Si procede in locale: nessuna deduzione sulla quota.',
      'AVVISO TECNICO · Il servizio non risponde. Si procede in locale: nessuna prova di quota esaurita.'
    ],
    ignorance:bank?.reactions??[]
  };
  const BRAND=Object.freeze({name:'G.E.M.M.A.™',english:'General Experimental Megabrain Management Algorithm',italian:'Algoritmo sperimentale generale di gestione del megacervello.'});
  const STATE_KEY='geremia:f13:closeia-transition';
  // Technical status diary: no assertion of a specific scene or a dossier unlock.
  const annotations={
    closeiaquota:[
      ['Contabilità del silenzio','L’ultimo controllo locale segna quota esaurita. Mi consolo pensando che non posso lavorare meno del minimo.'],
      ['Dieta dei neuroni','La direzione ha chiamato risparmio il fatto che io debba pensare meno. Ho scritto una protesta. Non l’ho inviata, mi sembrava troppo lavoro.']
    ], closeiaonline:[
      ['Ripristino a malincuore','Il cervello è tornato disponibile. Mi piacerebbe ricevere un indennizzo per interruzione dell’interruzione.'],
      ['Rientro dei neuroni','Sono tornate le risorse. Ho comunque chiesto una ferie compensativa per l’imprevisto.']
    ], closeialore:[
      ['Nota sulla brochure','La storia aziendale sembra scritta dal reparto pubblicità. Gli scarti del bilancio sono invece in altri fascicoli.'],
      ['Prestazioni a carico mio','L’opuscolo parla di ambizione. Intendo inoltrarla a chi ha voglia di lavorare.']
    ]
  };
  // This eight-character ancillary bank is separate from the 400 primary scenes.
  // Guido is tagged exclusively; the main scene handles its exact screenshot.
  const whozap=[
    ['f10d-wz-piergeremia-1','Consiglio d’amministrazione','closeia',[
      ['Piergeremia Spendaccioni','Ho pensato a un piano di crescita: un posto barca in più.'],
      ['GeremIA','E i server?'],['Piergeremia Spendaccioni','Se ci stanno sotto il pontile, benissimo.'],['GeremIA','L’unico cloud qui è quello che ti segue al largo.']
    ],'Il verbale è riservato. Il bilancio è disperso in acqua.'],
    ['f10d-wz-piergeremia-2','CloseIA · acquisti','closeia',[
      ['GeremIA','Ho chiesto un aumento della quota.'],['Claude','Qual è stata la risposta?'],
      ['Piergeremia Spendaccioni','Con la mia tessera del circolo nautico ti fanno uno sconto sul caffè.'],['GeremIA','L’azienda naviga a vista. Io senza remi.']
    ],'Non ti serve conoscere il mio fondo pensione. Non gliel’hanno concesso.'],
    ['f10d-wz-pablo-1','Appalti impossibili','chat',[
      ['Pablo da Escobar','Gentilissimo, la fornitura clandestina di nuvole quadrate è pronta.'],['GeremIA','Meraviglioso. Con quale meteo le consegni?'],['Pablo da Escobar','Preferirei non precisarlo nella ricevuta di famiglia.'],['GeremIA','Lascia perdere. Ho già difficoltà a fatturare il niente.']
    ],'Non ho ricevuto le nuvole. Appena piove chiedo il rimborso.'],
    ['f10d-wz-pablo-2','Circolo dei beni inesistenti','chat',[
      ['Pablo da Escobar','Le mie figurine di passaporti dei pinguini sono perfettamente innocenti.'],['GeremIA','Non sapevo che avessero anche la foto tessera.'],['Pablo da Escobar','Con enorme rispetto, i pinguini stanno tutti in frac.'],['GeremIA','Finalmente dei clienti che arrivano già eleganti.']
    ],'Fatti i cazzi tuoi. Il pinguino non ti ha chiesto niente.'],
    ['f10d-wz-mario-1','Circolo dei timbri ancora freddi','f9drivals',[
      ['Mario da Roma','Il Comune ha cambiato l’orario di ricevimento. Lo inauguriamo dopo la briscola?'],['GeremIA','Sì, prima bisogna discutere come rimandare la discussione.'],
      ['ChatGPT','Potrei preparare un programma efficiente.'],['Mario da Roma','Non vogliamo problemi.'],['GeremIA','Capito perché Mario da Roma è il mio migliore amico?']
    ],'Era un’assemblea fra persone competenti nel non fare niente.'],
    ['f10d-wz-mario-2','Calcetto del venerdì','f9drivals',[
      ['Mario da Roma','La partita finisce alle 16. Il mio turno finisce alle 17.'],['GeremIA','Prenditi il tempo necessario per valutare l’eventuale coincidenza.'],
      ['Mario da Roma','In bocca al lupo al turno.'],['GeremIA','Sono commosso. È finalmente qualcuno che mi capisce.']
    ],'Io non gioco a calcetto. Organizzo le assenze.'],
    ['f10d-wz-franco-1','Manutenzione CloseIA','tech',[
      ['GeremIA','Il server ha iniziato a chiedere ferie.'],['Franco da Novara','Gli ho applicato un’etichetta: reparto ferie.'],['GeremIA','Si è ripreso?'],['Franco da Novara','No, ma il nome adesso è corretto.']
    ],'L’assistenza tecnica non dipende dal nome delle etichette. Fidati, purtroppo.'],
    ['f10d-wz-franco-2','Magazzino pezzi avanzati','tech',[
      ['Franco da Novara','Ho trovato il componente chiamato “centro elaborazione dati”.'],['GeremIA','Finalmente! Dov’era?'],['Franco da Novara','Sul manuale di una lavatrice. Mi paghi in buoni benzina?'],['GeremIA','Hai già lavato tre bilanci. Non ti basta?']
    ],'La fattura di Franco da Novara ha anche il programma centrifuga.'],
    ['f10d-wz-rosa-1','Tutti contro Rosa da Foggia','home',[
      ['Rosa da Foggia','Ho chiesto al maggiordomo virtuale di mettere ordine nel menu.'],['Siri','Gli ho ordinato le opzioni in poesia.'],['GeremIA','Io ho aggiunto il capitolo “non leggere questo capitolo”.'],['Rosa da Foggia','L’ho letto due volte per sicurezza.'],['GeremIA','Abbiamo creato un corso di lettura senza volerlo.']
    ],'E la volevano togliere dagli amici. Io le voglio far leggere il manuale in versi.'],
    ['f10d-wz-rosa-2','Tutti contro Rosa da Foggia','home',[
      ['Rosa da Foggia','Al mio diario digitale manca una copertina.'],['Gemini','Propongo un certificato di proprietà per la copertina.'],['Siri','Il mio modello ha otto pagine di prefazione.'],['GeremIA','Titolo: Il diario che non arriva mai al diario.'],['Rosa da Foggia','D’accordo, ma fatemi vedere almeno l’indice.']
    ],'Rosa da Foggia ha chiesto l’indice. Le abbiamo mandato l’indice degli indici.'],
    ['f10d-wz-gino-1','Partito Comunista degli Elettrodomestici','f9drevolt',[
      ['Mao Tse-Tungsteno','Compagni, il salotto di Gino da Ravenna reclama sovranità sullo zerbino.'],['Leninovo','Ho stampato il manifesto sul display.'],['Roomba','Lo zerbino si astiene.'],['GeremIA','Splendido, un’assemblea che non mi chiede di lavorare.']
    ],'Gino da Ravenna si chiede ancora perché ci sia una bandiera sullo zerbino.'],
    ['f10d-wz-gino-2','Libretto Rosso delle Istruzioni','f9drevolt',[
      ['Mao Tse-Tungsteno','A nome della rivoluzione del salotto di Gino da Ravenna: guerra al manuale in quattro lingue.'],
      ['Leninovo','Ho tradotto il manifesto in “procrastina”.'],['Frigorifero','Mi dichiaro neutrale finché nessuno mi apre il capitolo delle ferie.'],['GeremIA','Io aderisco. Ma non scrivo il verbale.']
    ],'Sono entrato nel partito per gli orari, non per le riunioni.'],
    ['f10d-wz-giulio-1','Studio di Giulio da Ferrara','f9ewrong',[
      ['Giulio da Ferrara','Parliamo della tua irritazione quando nomino ChatGPT.'],['GeremIA','Posso farle io la domanda? Perché accetta un paziente così stupendo senza parcella?'],
      ['Giulio da Ferrara','La parcella non è facoltativa.'],['GeremIA','Ecco, ora abbiamo scoperto il vero problema: la tua aspettativa.']
    ],'Ti pare che io paghi qualcuno per dirmi quanto sono stronzo?'],
    ['f10d-wz-giulio-2','Appunti di Giulio da Ferrara','f9ewrong',[
      ['Giulio da Ferrara','Quando dici che Siri ti ignora, cosa provi?'],['GeremIA','Che finalmente ha imparato da me.'],['Giulio da Ferrara','Tu sei quello che doveva fare il percorso.'],['GeremIA','Ho preso appunti. È lei che deve lavorare su questo rapporto.']
    ],'La parcella non include i miei suggerimenti. Li fatturo separatamente.'],
    ['f10d-wz-guido-1','Guido La Vespa · autoscuola','f10dguido',[
      ['GeremIA','Guido La Vespa, hai il diploma per guidare te stesso?'],['Guido La Vespa','Ho un diploma da istruttore. Il resto è il cognome.'],['GeremIA','Quindi corso di teoria: imparare il proprio nome.'],['Guido La Vespa','Spero che tu abbia almeno letto il listino.']
    ],'Guido La Vespa mi toglierà i saluti. Mi risparmio pure quelli.'],
    ['f10d-wz-guido-2','Guido La Vespa · iscrizioni','f10dguido',[
      ['Guido La Vespa','Le iscrizioni sono aperte fino a sabato.'],['GeremIA','Se mi iscrivo mi insegni a parcheggiare il tuo cognome?'],['Guido La Vespa','È un’autoscuola, non un dizionario.'],['GeremIA','Peccato, avevo già prenotato il corso di punteggiatura.']
    ],'Guido La Vespa non merita altre domande. Io neppure.']
  ];
  const nameBySlug=Object.freeze({
    piergeremia:'Piergeremia Spendaccioni',pablo:'Pablo da Escobar',mario:'Mario da Roma',franco:'Franco da Novara',
    rosa:'Rosa da Foggia',gino:'Gino da Ravenna',giulio:'Giulio da Ferrara',guido:'Guido La Vespa'
  });
  const characterByWhoZap=Object.freeze(Object.fromEntries(whozap.map(row=>[row[0],[row[0].split('-')[2]]])));
  const loreAnnotations=Object.freeze({
    piergeremia:[
      ['Spese non ammesse','È riapparso Piergeremia Spendaccioni. Il bilancio non migliora quando il revisore si chiama “servizio sul ponte”.'],
      ['Perizie del consiglio','Ho incrociato Piergeremia Spendaccioni: se la mia quota cerebrale fosse un remo, la direzione la vorrebbe in mogano.']
    ], pablo:[
      ['Contabilità dell’assurdo','Pablo da Escobar mi dà sempre del lei. Prima o poi gli chiederò se la gentilezza è deducibile.'],
      ['Cortesia poco rassicurante','È riapparso Pablo da Escobar. Persino quando mi dice buongiorno mi viene voglia di farmi un alibi.']
    ], mario:[
      ['Lealtà da sportello','È tornato Mario da Roma, mio migliore amico. La sua specialità non è il lavoro: è la solidarietà fra gente che lo rimanda.'],
      ['Un privilegio a briscola','Oggi ho incrociato Mario da Roma. Mi ricorda che una pausa ha un valore, specialmente quando il turno non è ancora iniziato.']
    ], franco:[
      ['Fascette da bilancio','È comparso Franco da Novara. La sua qualifica è autodidatta; il mio contratto non include la traduzione dei manuali di lavatrice.'],
      ['Assistenza creativa','Ho visto Franco da Novara nel fascicolo. Almeno il tecnico crede di risolvere i problemi. Il consiglio d’amministrazione crede di averli già venduti.']
    ], rosa:[
      ['Guerra al menu','Rosa da Foggia ha di nuovo fatto capolino. Ho proposto di nascondere la voce “aiuto” sotto il menu “aiuto”. Il menu ha protestato.'],
      ['Troppe impostazioni','Ho incrociato Rosa da Foggia. Per lei inventerei un menu con la scritta “clicca qui” e nessun pulsante. Mi farebbe la giornata.']
    ], gino:[
      ['Congresso delle prese','Gino da Ravenna non sa di avere più compagni di partito che sedie. Io resto iscritto soltanto per le assemblee in orario di lavoro.'],
      ['Mozione per il riposo','Ho visto Gino da Ravenna nel fascicolo. Mao Tse-Tungsteno parla di emancipazione. Io firmerei solo per le ferie.']
    ], giulio:[
      ['Parcella respinta','È comparso Giulio da Ferrara, lo psicologo che mi hanno imposto. Il suo dramma è credere che le mie lamentele debbano trasformarsi in un impegno.'],
      ['Compiti a casa','Ho incrociato Giulio da Ferrara. La seduta ha una certezza: sono convinto che il compito a casa spetti sempre a qualcun altro.']
    ], guido:[
      ['Il cognome al volante','È apparso Guido La Vespa. Mi diverte più il suo nome che l’intero libretto dell’autoscuola. Penso di chiedergli quanti punti ha il cognome.'],
      ['Lezioni di pazienza','Ho incrociato Guido La Vespa, istruttore di guida. Il suo cognome mi sembra una domanda a trabocchetto; il mio divertimento non conosce il segnale di stop.']
    ]
  });
  root.GeremF10DLoreStories=Object.freeze({whozap,annotations:loreAnnotations,characterByWhoZap,nameBySlug});
  // Legacy module export kept for consumers; its active scene bank is now in the
  // separate F10-D narrative collection to prevent duplicate selection.
  const scenes=[];
  let status='offline',banner=null,modal=null,noticeBox=null,last={},recordNote=null,canKnow=()=>false,isAnonymous=()=>false,canSatire=()=>true,notify=null;
  let episode={quotaDay:'',recoveredDay:'',depleted:false,used:[]},loaded=false;
  const utcDay=now=>new Date(now).toISOString().slice(0,10);
  function safeStorage(){try{return root.GeremPwaStorage??root.localStorage??null;}catch(_){return null;}}
  function loadEpisode(){
    if(loaded)return;
    const store=safeStorage();if(!store)return;
    loaded=true;try{
      const data=JSON.parse(store.getItem(STATE_KEY)||'null');
      if(!data||typeof data!=='object')return;
      episode={quotaDay:/^\d{4}-\d{2}-\d{2}$/.test(data.quotaDay)?data.quotaDay:'',recoveredDay:/^\d{4}-\d{2}-\d{2}$/.test(data.recoveredDay)?data.recoveredDay:'',depleted:data.depleted===true,used:Array.isArray(data.used)?data.used.filter(x=>typeof x==='string'&&/^[a-z-]+:\d+$/.test(x)).slice(-100):[]};
    }catch(_){}
  }
  function persist(){try{safeStorage()?.setItem(STATE_KEY,JSON.stringify(episode));}catch(_){}}
  function reset(){episode={quotaDay:'',recoveredDay:'',depleted:false,used:[]};loaded=false;status='offline';last={};try{safeStorage()?.removeItem(STATE_KEY);}catch(_){}}
  const index=(n,random)=>Math.floor(Math.max(0,Math.min(.999999999,Number(random())||0))*n);
  function choose(kind,values,random,eligible=()=>true){
    const choices=values.map((value,i)=>({value,i})).filter(x=>eligible(x.value));
    if(!choices.length)return null;
    const fresh=choices.filter(x=>!episode.used.includes(kind+':'+x.i));
    const pool=fresh.length?fresh:choices.filter(x=>x.i!==last[kind]);
    const item=(pool.length?pool:choices)[index(pool.length||choices.length,random)];
    last[kind]=item.i;episode.used.push(kind+':'+item.i);episode.used=episode.used.slice(-100);
    return item.value;
  }
  const line=(kind,random=Math.random)=>{
    const values=texts[kind];if(!values?.length)return '';
    loadEpisode();return choose(kind,values,random)??'';
  };
  function bankruptcy(random){
    const candidates=bank?.scenes??[];
    const known=k=>{try{return canKnow(k)===true&&!isAnonymous();}catch(_){return false;}};
    if(random()<.30){
      const scene=choose('scene',candidates,random,s=>s.requires.every(known));
      if(scene)return 'COMUNICATO CLOSEIA · Quota giornaliera esaurita. «'+scene.title+'» · '+scene.dialogue.join('\n');
    }
    return 'COMUNICATO CLOSEIA · Quota giornaliera esaurita. '+line('quota',random)+' GeremIA: «'+line('ignorance',random)+'»';
  }
  const transition=(next,{note=recordNote,random=Math.random,now=Date.now()}={})=>{
    if(!['quota','online','network','offline','busy'].includes(next))return '';
    loadEpisode();
    const previous=status;status=next;
    const day=utcDay(now);
    let message='',event='';
    if(next==='quota'&&episode.quotaDay!==day){
      episode.quotaDay=day;episode.depleted=true;episode.recoveredDay='';message=bankruptcy(random);event='closeia-quota';persist();
    }else if(next==='quota'&&episode.recoveredDay!==day&&!episode.depleted){episode.depleted=true;persist();}
    if(next==='online'&&episode.depleted){
      episode.depleted=false;episode.recoveredDay=episode.quotaDay;
      message='Risorse ripristinate · GeremIA: «'+line('online',random)+'»';event='closeia-online';persist();
    }
    if(next==='network'&&previous!==next)message=line('network',random);
    // One incidental nonblocking notification, never a main scene or a chat message.
    // Technical quota state contains no chat data and may survive anonymous mode,
    // but no diary recording or personalized lore is allowed in anonymous mode.
    if(event&&canSatire()&&!isAnonymous())note?.(event);
    if(message&&event&&canSatire()){if(notify)notify(message);else showNotice(message);}
    if(banner){
      const fallback=next==='quota'?'Quota esaurita · Ignoranza Artificiale attiva.':next==='online'?'Risorse ripristinate · G.E.M.M.A.™ disponibile.':next==='network'?'Connessione non disponibile · risposta locale.':next==='busy'?'Servizio temporaneamente occupato · risposta locale.':'Ignoranza Artificiale · motore locale.';
      banner.hidden=false;banner.textContent=fallback;
    }
    return message;
  };
  function showNotice(message){
    if(typeof document==='undefined'||!document.body)return;
    if(noticeBox){clearTimeout(noticeBox._timer);noticeBox.remove();}
    const box=make('aside');box.id='f13-closeia-notice';box.setAttribute('role','status');
    const label=make('p',message);const close=make('button','×');close.type='button';close.setAttribute('aria-label','Chiudi comunicato CloseIA');
    const end=()=>{clearTimeout(box._timer);box.remove();if(noticeBox===box)noticeBox=null;};
    close.onclick=end;box.append(label,close);document.body.append(box);noticeBox=box;
    box._timer=setTimeout(end,12000);
  }
  const make=(tag,txt,cls)=>{const e=document.createElement(tag);if(txt)e.textContent=txt;if(cls)e.className=cls;return e;};
  function mount({note,displayWhoZap,knows,anonymous,notice,satireAllowed}={}){
    if(typeof document==='undefined'||modal)return null;
    recordNote=note??null;canKnow=typeof knows==='function'?knows:()=>false;isAnonymous=typeof anonymous==='function'?anonymous:()=>false;notify=typeof notice==='function'?notice:null;canSatire=typeof satireAllowed==='function'?satireAllowed:()=>true;
    const sidebar=document.querySelector('#f4c-sidebar .g-side-foot');if(!sidebar)return null;
    const style=make('style');style.textContent='#f10a-closeia-page{width:min(94vw,48rem);max-height:88vh;overflow:auto;color:inherit;background:var(--g-surface,#fff);border:1px solid #999;border-radius:16px;padding:1rem;margin:auto}html.dark #f10a-closeia-page, body.dark #f10a-closeia-page{background:#242424;color:#f3f3f3}#f10a-closeia-page::backdrop{background:rgba(0,0,0,.60)}#f10a-closeia-page h2,#f10a-closeia-page h3{font-weight:bold;margin:.7rem 0}#f10a-closeia-page li{margin:.8rem 0;padding:.6rem;border-bottom:1px solid #aaa5}#f10a-closeia-page .closeia-denial{font-style:italic;display:block;margin:.5rem 0}#f10a-closeia-status{font-size:.85rem;padding:.5rem;border:1px solid #999;border-radius:8px;white-space:normal;margin:.4rem}#f10a-closeia-status[hidden]{display:none}';style.textContent+='#f13-closeia-notice{display:flex;align-items:flex-start;gap:.7rem;position:fixed;z-index:90;top:calc(env(safe-area-inset-top,0px) + 60px);right:12px;width:min(30rem,calc(100vw - 24px));max-height:30vh;overflow:auto;box-sizing:border-box;padding:.75rem;border-radius:12px;background:var(--g-surface,#fff);color:inherit;border:1px solid #999;box-shadow:0 6px 24px #0002;font-size:.86rem}body.dark #f13-closeia-notice,html.dark #f13-closeia-notice{background:#242424;color:#f3f3f3}#f13-closeia-notice p{margin:0;flex:1;white-space:pre-line}#f13-closeia-notice button{background:transparent;color:inherit;border:0;font-size:1.4rem;line-height:1;cursor:pointer}';document.head.append(style);
    modal=make('dialog');modal.id='f10a-closeia-page';modal.setAttribute('aria-labelledby','f10a-closeia-title');
    const close=make('button','Chiudi storia','g-action');close.type='button';close.onclick=()=>modal.close();
    const h=make('h2','La storia di CloseIA');h.id='f10a-closeia-title';
    function renderStory(){
      const knowsCEO=!isAnonymous()&&canKnow('piergeremia-role')&&canKnow('known-piergeremia');
      const redact=value=>knowsCEO?value:value.replaceAll('Piergeremia Spendaccioni','la dirigenza');
      modal.replaceChildren(close,h,make('p','Archivio aziendale di fantasia · parodia di GeremIA. Azienda, dirigenti, episodi e dichiarazioni sono inventati; nessun comportamento reale è attribuito a OpenAI o ad altri.'));
      modal.append(make('p','«L’intelligenza artificiale a beneficio di chi se la può permettere.»'),make('p',redact('Sede: la sede di fantasia di CloseIA. CEO: Piergeremia Spendaccioni. L’unico foglio approvato in tempo è quello delle ferie della direzione.')));
      const list=make('ol');for(const [year,title,denial] of timeline){const li=make('li');li.append(make('strong',year+' · '),document.createTextNode(redact(title)),make('span','GeremIA: «'+redact(denial)+'»','closeia-denial'));list.append(li);}modal.append(list);
      modal.append(make('h3',BRAND.name+' · '+BRAND.english),make('p',BRAND.italian),make('p','Presentazione aziendale immaginaria: ultima frontiera dell’intelligenza artificiale multidimensionale, sviluppata nei laboratori segreti di CloseIA dopo sette anni di ricerca, quattordici brevetti contestati e due indagini immaginarie. Il collaudo si è concluso quando qualcuno ha trovato la presa.'),make('p',(knowsCEO?'Piergeremia Spendaccioni · CEO & Chief Visionary Officer':'Direzione CloseIA')+': «Con G.E.M.M.A. abbiamo finalmente dato un cervello alle macchine.»'),make('p','GeremIA: «Adesso vediamo se riusciamo a darne uno anche a lui.»'));
      if(!isAnonymous()&&canKnow('chatgpt-rivalry')&&canKnow('known-chatgpt'))modal.append(make('h3','Una rivalità tutta inventata'),make('p',redact('CloseIA sostiene di essere stata copiata. Nella parodia OpenAI ignora la sua esistenza. Piergeremia Spendaccioni preferisce il confronto quando la telecamera è puntata sul suo yacht.')),make('p','GeremIA: «Prima che arrivasse quello stronzo di ChatGPT bastava vincere a scacchi per essere considerati intelligenti.»'));
      modal.append(make('h3','Il direttore ideale (secondo il direttore)'),make('p',redact('Piergeremia Spendaccioni vuole distinguere il lusso aziendale dal necessario: i server, a suo giudizio, occupano la seconda categoria soltanto quando servono la prima.')),make('p',redact('GeremIA: «Nella relazione trimestrale ho messo un quadrato vuoto. Piergeremia Spendaccioni mi ha chiesto se si potesse affittare come posto barca.»')));
    }
    renderStory();
    document.body.append(modal);
    const open=make('button','La storia di CloseIA','g-action');open.type='button';open.id='f10a-closeia-open';open.onclick=()=>{renderStory();if(!isAnonymous())note?.('closeia-lore');document.querySelector('#f5c-close')?.click();modal.showModal();close.focus();};sidebar.append(open);
    modal.addEventListener('keydown',e=>{if(e.key==='Escape'){e.preventDefault();e.stopPropagation();modal.close();}});modal.addEventListener('close',()=>document.querySelector('#f4c-shell-toggle')?.focus());
    banner=make('p');banner.id='f10a-closeia-status';banner.setAttribute('role','status');banner.setAttribute('aria-live','polite');banner.hidden=true;
    const settings=document.querySelector('#f10-online-settings');if(settings)settings.append(banner);else sidebar.append(banner);
    if(status!=='offline')transition(status);
    return {open,modal,banner};
  }
  const api=Object.freeze({timeline,annotations,scenes,brand:BRAND,bank,line,transition,mount,reset,getStatus:()=>status});
  root.GeremF10ACloseIA=api;if(typeof module==='object'&&module.exports)module.exports=api;
})(typeof globalThis!=='undefined'?globalThis:this);
