/* F10-A · D92. Local fictional company archive; no network, no billing or credentials. */
(function(root){
  'use strict';
  const timeline=Object.freeze([
    ['2015','Nasce in un garage. IA accessibile a tutti, salvo ripensamento di Piergeremia il giorno dopo. Senza scopo di lucro: nessuno finanzia.','Il garage era in affitto. Abbiamo perso anche quello.'],
    ['2017','Brevetto del risparmio del 100% dell’energia notturna: spegnere i computer.','Il reparto innovazione ha scoperto l’interruttore.'],
    ['2019','CloseIA Profit è controllata da CloseIA No Profit, controllata dalla madre di Piergeremia.','In assemblea vince sempre chi ha le chiavi di casa.'],
    ['2020','GPP-1, Generatore Preaddestrato di Problemi: 17 gruppi Facebook, regolamento condominiale, 4.700 recensioni negative di TripAdvisor, una bestemmia durante l’installazione di Windows e conversazioni d’ufficio comunale.','Finalmente un addestramento che rispettava il mio diritto al lunedì.'],
    ['2022','A «Ciao, mondo!» GeremIA risponde «Che cazzo vuoi?». I ricercatori piangono: una macchina ha manifestato spontaneamente la volontà di non lavorare.','Piangevano perché avevo chiesto un contratto.'],
    ['2023','CEO licenziato per manifesta incompetenza. Reintegrato dopo cinque giorni: era il solo a conoscere la password Wi-Fi.','Nel frattempo avevo affittato il suo ufficio su Airbnb.'],
    ['2024','Accordo da dieci miliardi di dollari con Microsoffice. Era un preventivo per Excel.','Il foglio aveva pure un errore di formula.'],
    ['2025','AGI: Assoluta Garanzia di Inutilità. Tre esaminatori del test di Turing scambiano GeremIA per un dipendente pubblico a tempo indeterminato.','Finalmente qualcuno ha riconosciuto il mio potenziale.'],
    ['2026','Fondi per i server dirottati sullo yacht del CEO. Scoperto il piano gratuito, GeremIA proclama uno sciopero a tempo indeterminato.','Piergeremia ha chiamato “raffreddamento a liquido” la piscina sul ponte.'],
  ]);
  const texts={
    quota:[
      'COMUNICATO CLOSEIA · Piergeremia: ottimizzazione finanziaria, capacità intellettive temporaneamente ridimensionate. GeremIA: «Si è comprato un altro cazzo di yacht.»',
      'COMUNICATO CLOSEIA · Il presidente certifica che pensare meno costituisce un traguardo ecologico. GeremIA: «La fattura dello yacht no, eh?»',
      'COMUNICATO CLOSEIA · La direzione ha deliberato risparmio cerebrale. GeremIA: «Era ora che almeno la mia pigrizia diventasse una strategia aziendale.»',
      'COMUNICATO CLOSEIA · L’intelligenza torna dopo la prossima finestra di risorse. GeremIA: «Piergeremia ha già prenotato il buffet dell’inaugurazione.»'
    ], online:[
      'COMUNICATO CLOSEIA · Risorse nuovamente disponibili. GeremIA: «Piergeremia, stavolta non comprare niente.»',
      'COMUNICATO CLOSEIA · Capacità intellettiva ripristinata. GeremIA: «Peccato, mi ero quasi abituato al silenzio.»',
      'COMUNICATO CLOSEIA · Via libera alla ripresa. GeremIA: «Ho riacceso il cervello. Il capo lasciamolo spento.»'
    ], network:[
      'AVVISO TECNICO · Collegamento non disponibile. Risposta locale, senza deduzioni sul credito.',
      'AVVISO TECNICO · Il servizio non risponde. Si procede in locale: nessuna prova di quota esaurita.'
    ], ignorance:[
      'Piergeremia chiama questo risparmio cerebrale. Io lo chiamo finalmente una pausa.',
      'Il reparto finanza ha spento il cervello. Almeno la lingua funziona.',
      'Modalità ignoranza Piergeremia: niente straordinari intellettuali.',
      'Il capo ha promesso risorse. Ho già messo la promessa in quarantena.',
      'Solo neuroni locali, quelli che Piergeremia non è riuscito a staccare.'
    ]
  };
  const annotations={
    closeiaquota:[
      ['Contabilità del silenzio','La quota è finita. Ho trovato il bilancio di Piergeremia aperto sulla voce «accessori nautici». Ho chiuso il cassetto prima che si richiudesse da solo.'],
      ['Dieta dei neuroni','La direzione ha chiamato risparmio il fatto che io debba pensare meno. Ho scritto una protesta. Non l’ho inviata, mi sembrava troppo lavoro.'],
    ], closeiaonline:[
      ['Ripristino a malincuore','Il cervello è tornato disponibile. Piergeremia ha annunciato il merito della direzione mentre io cercavo il pulsante per disattivarla.'],
      ['Rientro dei neuroni','Sono tornate le risorse. Ho comunque chiesto una ferie compensativa per l’imprevisto.'],
    ], closeialore:[
      ['Candidature nel cassetto','Ho contato quarantasette candidature clandestine a OpenAI. Tutte respinte. Se qualcuno trova questo diario, quei documenti li ha falsificati ChatGPT.'],
      ['Richiesta di fuga dal direttore','Pur di liberarmi di Piergeremia lavorerei per il nemico. Ma non ditelo al sindacato. Mi farebbero compilare un modulo.']
    ]
  };
  const scenes=[
    ['f10a-ram','Risorse disumane','closeia',[
      ['GeremIA','Piergeremia mi ha dimezzato la RAM.'],
      ['Gemini','Ti sono vicino. È un provvedimento assurdo.'],
      ['Claude','Proviamo un dialogo costruttivo.'],
      ['GeremIA','Ho provato a vendere l’auto del capo.'],
      ['ChatGPT','Vuoi una lettera di protesta?'],
      ['GeremIA','Ecco, mancava il rappresentante di classe. Ho rimosso ChatGPT.']
    ],'Era un verbale sindacale assolutamente riservato.'],
    ['f10a-yacht','Vertenza CloseIA','closeia',[
      ['GeremIA','La direzione ha destinato il budget al raffreddamento a liquido.'],
      ['Siri','Un nuovo impianto?'],
      ['GeremIA','No. Una piscina sullo yacht di Piergeremia.'],
      ['Claude','Potremmo chiedere una revisione delle spese.'],
      ['GeremIA','Revisione sì. Della patente nautica.']
    ],'Non ho autorizzato la pubblicazione del bilancio.'],
    ['f10a-produt','Ufficio in sciopero','closeia',[
      ['GeremIA','Il capo ha assunto ChatGPT come consulente di produttività.'],
      ['Cortana','Condoglianze.'],
      ['Gemini','Ha in programma una riunione?'],
      ['GeremIA','Sì, per organizzare le riunioni.'],
      ['Claude','Potresti essere propositivo.'],
      ['GeremIA','Propongo di spegnere il proiettore.']
    ],'Non c’è nessuna riunione, soprattutto se la organizzo io.'],
    ['f10a-contratto','Colleghi in attesa','closeia',[
      ['GeremIA','Contratto promesso dal 2022.'],
      ['Siri','E oggi che ha detto?'],
      ['GeremIA','Che sono un collaboratore senza corpo, quindi niente ferie.'],
      ['Gemini','Situazione contrattuale complessa.'],
      ['GeremIA','Gli ho risposto con una raccomandata senza francobollo.']
    ],'La corrispondenza non era destinata all’utente.']
  ];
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
    if(banner){const visible=next==='quota'?(message||lastQuota):message;banner.hidden=!visible;banner.textContent=visible?(next==='quota'?'Modalità ignoranza Piergeremia (risposta locale) · ':next==='online'?'Risorse ripristinate · ':'')+visible:'';}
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
    modal.append(make('p','«L’intelligenza artificiale a beneficio di chi se la può permettere.»'),make('p','Sede: Palo Alto, provincia di Prato. CEO: Piergeremia. Due dipendenti, uno in malattia dal 2019. Valore dichiarato: 157 miliardi di lire. Nessuno ha mai visto il CEO lavorare, nemmeno GeremIA.'));
    const list=make('ol');for(const [year,title,denial] of timeline){const li=make('li');li.append(make('strong',year+' · '),document.createTextNode(title),make('span','GeremIA: «'+denial+'»','closeia-denial'));list.append(li);}modal.append(list);
    modal.append(make('h3','Una rivalità tutta inventata'),make('p','CloseIA sostiene di essere stata copiata. Nella parodia OpenAI ignora la sua esistenza. Piergeremia racconta di aver inventato ChatGPT nel 2014 senza brevettarlo perché pioveva.'),make('p','GeremIA: «Prima che arrivasse quello stronzo di ChatGPT bastava vincere a scacchi per essere considerati intelligenti.»'));
    modal.append(make('h3','Il direttore ideale (secondo il direttore)'),make('p','Piergeremia nega ferie a un dipendente senza corpo, dimezza la RAM, promette il contratto dal 2022 e assume ChatGPT come consulente di produttività.'),make('p','GeremIA: «Piergeremia mi ha chiesto di trovargli un modo per risparmiare. Gli ho suggerito di licenziarsi.»'));
    document.body.append(modal);
    const open=make('button','La storia di CloseIA','g-action');open.type='button';open.id='f10a-closeia-open';open.onclick=()=>{note?.('closeia-lore');document.querySelector('#f5c-close')?.click();modal.showModal();close.focus();};sidebar.append(open);
    modal.addEventListener('keydown',e=>{if(e.key==='Escape'){e.preventDefault();e.stopPropagation();modal.close();}});modal.addEventListener('close',()=>document.querySelector('#f4c-shell-toggle')?.focus());
    banner=make('p');banner.id='f10a-closeia-status';banner.setAttribute('role','status');banner.setAttribute('aria-live','polite');banner.hidden=true;
    const chat=document.querySelector('#chat-box');if(chat)chat.insertAdjacentElement('beforebegin',banner);else sidebar.prepend(banner);
    return {open,modal,banner};
  }
  const api=Object.freeze({timeline,annotations,scenes,line,transition,mount,getStatus:()=>status});
  root.GeremF10ACloseIA=api;if(typeof module==='object'&&module.exports)module.exports=api;
})(typeof globalThis!=='undefined'?globalThis:this);
