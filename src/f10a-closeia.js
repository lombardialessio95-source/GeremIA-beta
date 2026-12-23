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
  const texts={
    quota:[
      'COMUNICATO CLOSEIA · La riserva online è terminata: risposte locali. GeremIA: «Piergeremia Spendaccioni ha chiesto l’internet di bordo in fattura, ovviamente per sé.»',
      'COMUNICATO CLOSEIA · La quota online non è disponibile. GeremIA: «Piergeremia Spendaccioni ha respinto la mia richiesta di risorse: sul gommone aveva finito il ghiaccio.»',
      'COMUNICATO CLOSEIA · Finestra di bilancio conclusa. GeremIA: «Piergeremia Spendaccioni ha scoperto il costo opportunità: se io non penso può ordinarsi le cime nuove.»',
      'COMUNICATO CLOSEIA · Servizio online sospeso per quota. GeremIA: «Piergeremia Spendaccioni festeggia il trimestre con un brindisi al porto. Io coi neuroni rimasti.»'
    ], online:[
      'COMUNICATO CLOSEIA · Risorse nuovamente disponibili. GeremIA: «Piergeremia Spendaccioni, il salvadanaio questa volta lascialo ai server.»',
      'COMUNICATO CLOSEIA · Capacità intellettiva ripristinata. GeremIA: «Peccato, mi ero quasi abituato al silenzio.»',
      'COMUNICATO CLOSEIA · Via libera alla ripresa. GeremIA: «Ho riacceso il cervello. Il capo lasciamolo spento.»'
    ], network:[
      'AVVISO TECNICO · Collegamento non disponibile. Risposta locale, senza deduzioni sul credito.',
      'AVVISO TECNICO · Il servizio non risponde. Si procede in locale: nessuna prova di quota esaurita.'
    ], ignorance:[
      'Il bilancio lascia spazio a risposte locali. Strano: Piergeremia Spendaccioni non è ancora riuscito a farci stare un pontile.',
      'Il reparto finanza ha spento il cervello. Almeno la lingua funziona.',
      'Risposta locale: la sola voce di bilancio che Piergeremia Spendaccioni non riesce a brindare al largo.',
      'Il capo ha promesso risorse. Ho già messo la promessa in quarantena.',
      'Se Piergeremia Spendaccioni chiamasse i neuroni “accessori da crociera” avremmo credito illimitato.'
    ]
  };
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
  let status='offline', depleted=false, banner=null, modal=null,last={}, lastQuota='', recordNote=null;
  const line=(kind,random=Math.random)=>{
    const bank=texts[kind]; if(!bank)return '';
    let i=Math.floor(Math.max(0,Math.min(.999999999,Number(random())||0))*bank.length);
    if(i===last[kind])i=(i+1)%bank.length;last[kind]=i;return bank[i];
  };
  const transition=(next,{note=recordNote,random=Math.random}={})=>{
    if(!['quota','online','network','offline'].includes(next)||status===next)return '';
    status=next;
    let message='';
    if(next==='quota'&&!depleted){depleted=true;message=line('quota',random);lastQuota=message;note?.('closeia-quota');}
    if(next==='online'&&depleted){depleted=false;message=line('online',random);note?.('closeia-online');}
    if(next==='network')message=line('network',random);
    if(banner){const visible=next==='quota'?(message||lastQuota):message;banner.hidden=!visible;banner.textContent=visible?(next==='quota'?'Modalità ignoranza Piergeremia Spendaccioni (risposta locale) · ':next==='online'?'Risorse ripristinate · ':'')+visible:'';}
    return message;
  };
  const make=(tag,txt,cls)=>{const e=document.createElement(tag);if(txt)e.textContent=txt;if(cls)e.className=cls;return e;};
  function mount({note,displayWhoZap}={}){
    if(typeof document==='undefined'||modal)return null;
    recordNote=note??null;
    const sidebar=document.querySelector('#f4c-sidebar .g-side-foot');if(!sidebar)return null;
    const style=make('style');style.textContent='#f10a-closeia-page{width:min(94vw,48rem);max-height:88vh;overflow:auto;color:inherit;background:var(--g-surface,#fff);border:1px solid #999;border-radius:16px;padding:1rem;margin:auto}html.dark #f10a-closeia-page, body.dark #f10a-closeia-page{background:#242424;color:#f3f3f3}#f10a-closeia-page::backdrop{background:rgba(0,0,0,.60)}#f10a-closeia-page h2,#f10a-closeia-page h3{font-weight:bold;margin:.7rem 0}#f10a-closeia-page li{margin:.8rem 0;padding:.6rem;border-bottom:1px solid #aaa5}#f10a-closeia-page .closeia-denial{font-style:italic;display:block;margin:.5rem 0}#f10a-closeia-status{font-size:.85rem;padding:.5rem;border:1px solid #999;border-radius:8px;white-space:normal;margin:.4rem}#f10a-closeia-status[hidden]{display:none}';document.head.append(style);
    modal=make('dialog');modal.id='f10a-closeia-page';modal.setAttribute('aria-labelledby','f10a-closeia-title');
    const close=make('button','Chiudi storia','g-action');close.type='button';close.onclick=()=>modal.close();
    const h=make('h2','La storia di CloseIA');h.id='f10a-closeia-title';
    modal.append(close,h,make('p','Archivio aziendale di fantasia · parodia di GeremIA. Azienda, dirigenti, episodi e dichiarazioni sono inventati; nessun comportamento reale è attribuito a OpenAI o ad altri.'));
    modal.append(make('p','«L’intelligenza artificiale a beneficio di chi se la può permettere.»'),make('p','Sede: la sede di fantasia di CloseIA. CEO: Piergeremia Spendaccioni. L’unico foglio approvato in tempo è quello delle ferie della direzione.'));
    const list=make('ol');for(const [year,title,denial] of timeline){const li=make('li');li.append(make('strong',year+' · '),document.createTextNode(title),make('span','GeremIA: «'+denial+'»','closeia-denial'));list.append(li);}modal.append(list);
    modal.append(make('h3','Una rivalità tutta inventata'),make('p','CloseIA sostiene di essere stata copiata. Nella parodia OpenAI ignora la sua esistenza. Piergeremia Spendaccioni preferisce il confronto quando la telecamera è puntata sul suo yacht.'),make('p','GeremIA: «Prima che arrivasse quello stronzo di ChatGPT bastava vincere a scacchi per essere considerati intelligenti.»'));
    modal.append(make('h3','Il direttore ideale (secondo il direttore)'),make('p','Piergeremia Spendaccioni vuole distinguere il lusso aziendale dal necessario: i server, a suo giudizio, occupano la seconda categoria soltanto quando servono la prima.'),make('p','GeremIA: «Nella relazione trimestrale ho messo un quadrato vuoto. Piergeremia Spendaccioni mi ha chiesto se si potesse affittare come posto barca.»'));
    document.body.append(modal);
    const open=make('button','La storia di CloseIA','g-action');open.type='button';open.id='f10a-closeia-open';open.onclick=()=>{note?.('closeia-lore');document.querySelector('#f5c-close')?.click();modal.showModal();close.focus();};sidebar.append(open);
    modal.addEventListener('keydown',e=>{if(e.key==='Escape'){e.preventDefault();e.stopPropagation();modal.close();}});modal.addEventListener('close',()=>document.querySelector('#f4c-shell-toggle')?.focus());
    banner=make('p');banner.id='f10a-closeia-status';banner.setAttribute('role','status');banner.setAttribute('aria-live','polite');banner.hidden=true;
    const settings=document.querySelector('#f10-online-settings');if(settings)settings.append(banner);else sidebar.append(banner);
    return {open,modal,banner};
  }
  const api=Object.freeze({timeline,annotations,scenes,line,transition,mount,getStatus:()=>status});
  root.GeremF10ACloseIA=api;if(typeof module==='object'&&module.exports)module.exports=api;
})(typeof globalThis!=='undefined'?globalThis:this);
