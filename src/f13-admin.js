/* F13: owner-only CloseIA administration. Authenticated transport supplied by online gateway.
 * No session credentials in DOM, no stored invitations, no chat content, no analytics. */
(function(root){
  'use strict';
  let access=null, generation=0, busy=false, latest=null, history=[], code=null, timer=null, panel, container, notice, clock, output, invites, secret;
  const n=v=>v!=null&&v!==''&&Number.isFinite(Number(v))&&Number(v)>=0?Number(v):null;
  const number=v=>n(v)==null?'—':new Intl.NumberFormat('it-IT',{maximumFractionDigits:2}).format(n(v));
  function estimate(q,d){
    const available=n(q?.available), cost=n(d?.average_neurons_per_response);
    return available==null||cost==null||cost<=0?null:Math.floor(available/cost);
  }
  function timeRemaining(reset,now=Date.now()){
    const epoch=typeof reset==='number'?reset:Date.parse(reset);
    if(!Number.isFinite(epoch))return '—';
    const seconds=Math.max(0,Math.ceil((epoch-now)/1000));
    return [Math.floor(seconds/3600),Math.floor(seconds/60)%60,seconds%60].map(i=>String(i).padStart(2,'0')).join(':');
  }
  function el(tag,text,cls){
    const node=document.createElement(tag); if(text!=null)node.textContent=String(text);if(cls)node.className=cls;return node;
  }
  function button(text,action,cls='f13-action'){
    const b=el('button',text,cls);b.type='button';b.addEventListener('click',action);return b;
  }
  function card(label,value,annotation){
    const c=el('div',null,'f13-metric');c.append(el('span',label),el('strong',value));if(annotation)c.append(el('small',annotation));return c;
  }
  function section(title){const s=el('section',null,'f13-section');s.append(el('h3',title));return s;}
  function closeCode(){code=null;if(secret)secret.replaceChildren();}
  function good(g){return access?.isOwner===true&&typeof access.request==='function'&&g===generation&&panel?.open&&!panel.closest('#settings-popup')?.classList.contains('hidden');}
  function status(text){if(notice)notice.textContent=text;}
  function clear(){
    closeCode();latest=null;history=[];busy=false;clock=null;
    if(timer){clearInterval(timer);timer=null;}
    if(output)output.replaceChildren();if(invites)invites.replaceChildren();status('');
  }
  function setAccess(value){
    const next=value?.isOwner===true&&typeof value.request==='function'?value:null;
    // A verified status refresh can reconstruct the transport without changing roles.
    if(access&&next){access=next;return;}
    generation++;clear();access=next;
    if(panel){panel.hidden=!next;if(!next)panel.open=false;}
  }
  function updateClock(){if(clock&&latest) clock.textContent=timeRemaining(latest.reset_at);}
  function renderStats(data){
    latest=data.quota||{};const q=latest,s=data.stats||{},days=Array.isArray(s.days)?s.days:[],d=days.find(x=>x.day===q.day)||{},week=s.week||{};
    history=days;output.replaceChildren();
    const quota=section('Disponibilità condivisa');
    quota.append(el('p',q.exhausted?'Risorse esaurite · Ignoranza Artificiale':q.provider_enabled===false||data.provider_enabled===false?'G.E.M.M.A.™ non abilitata dal servizio':'Quota condivisa · G.E.M.M.A.™','f13-badge'));
    const limit=n(q.limit), used=n(q.used), reserved=n(q.reserved);
    const pct=limit>0&&used!=null?Math.min(100,used/limit*100):null;
    const track=el('div',null,'f13-track');track.setAttribute('role','progressbar');track.setAttribute('aria-label','Utilizzo quota');track.setAttribute('aria-valuemin','0');track.setAttribute('aria-valuemax','100');
    if(pct!=null){track.setAttribute('aria-valuenow',String(Math.round(pct)));const bar=el('div',null,'f13-fill');bar.style.width=pct+'%';track.append(bar);}
    quota.append(track,el('p',pct==null?'Utilizzo non disponibile':number(pct)+'% utilizzato · '+(q.usage_estimated?'stima prudenziale del Worker':'contabilità del Worker'),'f13-muted'));
    const grid=el('div',null,'f13-grid');
    grid.append(card('Neuroni usati',number(used),'Limite giornaliero: '+number(limit)),card('Neuroni residui',number(q.remaining),'Prima delle prenotazioni'),card('Prenotati',number(reserved),'Richieste in corso'),card('Disponibili ora',number(q.available),'Al netto delle prenotazioni'),card('Da token riportati',number(d.measured),'Calcolati alla tariffa documentata'),card('Consumo stimato',number(d.estimated),'Inclusi errori senza dati certi'),card('Rinnovo quota','00:00 UTC'),card('Tempo al rinnovo','—'));
    clock=grid.lastElementChild.querySelector('strong');updateClock();quota.append(grid);
    quota.append(el('p','Contabilità del solo Worker, non fattura né misura globale Cloudflare. Al raggiungimento del limite tutti passano al motore locale. Nessuna riserva personale o priorità.','f13-muted'));output.append(quota);
    const perf=section('Attività di oggi'),pg=el('div',null,'f13-grid');
    pg.append(card('Utenti attivi',number(d.active_users)),card('Richieste',number(d.requests)),card('Riuscite',number(d.success)),card('Fallite',number(d.failed)),card('Token in ingresso',number(d.input_tokens)),card('Token in uscita',number(d.output_tokens)),card('Tempo medio',n(d.average_latency_ms)==null?'—':number(n(d.average_latency_ms)/1000)+' s'),card('Neuroni / risposta',number(d.average_neurons_per_response)),card('Conversazioni online',number(d.conversations)),card('Neuroni / conversazione',number(d.average_neurons_per_conversation)),card('Risposte ancora possibili',number(estimate(q,d)),'Stima al costo medio osservato'));
    perf.append(pg,el('p','Percentuale locale / online di tutti gli utenti: non disponibile centralmente. La diagnostica delle scenette misura il solo dispositivo, senza telemetria di chat.','f13-muted'));output.append(perf);
    const hist=section('Ultimi sette giorni');
    if(days.length){
      const rows=el('ul',null,'f13-days');
      for(const row of [...days].sort((a,b)=>String(b.day).localeCompare(String(a.day))).slice(0,7)){
        const li=el('li');li.append(el('span',String(row.day||'—')),el('strong',number(row.used)+' neuroni'),el('small',number(row.requests)+' richieste · '+number(row.success)+' riuscite · '+number(row.failed)+' fallite'));rows.append(li);
      }hist.append(rows);
    }else hist.append(el('p','Storico non disponibile.'));
    const wg=el('div',null,'f13-grid');wg.append(card('Consumo settimanale',number(week.used)),card('Richieste settimanali',number(week.requests)),card('Riuscite',number(week.success)),card('Fallite',number(week.failed)));hist.append(wg);output.append(hist);
    return d;
  }
  function clearSecretOnHidden(){if(document.hidden||panel?.closest('#settings-popup')?.classList.contains('hidden')){closeCode();if(panel?.open)panel.open=false;}}
  async function copySecret(){
    if(!code)return;
    try{await navigator.clipboard.writeText(code);status('Codice copiato. Condividilo solo con la persona invitata.');closeCode();}
    catch{status('Copia non disponibile: seleziona manualmente il codice, poi nascondilo.');}
  }
  function showCode(result){
    const v=result.activation_code||result.code||result.invite?.activation_code||result.invite?.code;
    if(typeof v!=='string'||!v){status('Operazione completata. Il codice non è stato restituito.');return;}
    closeCode();code=v;
    secret.append(el('strong','Codice di attivazione · mostrato solo ora'),el('p','Condividilo privatamente. Non sarà recuperabile da questo pannello.'),el('code',v,'f13-secret-value'));const expiry=new Date(result.code_expires_at||NaN);if(Number.isFinite(expiry.getTime()))secret.append(el('p','Scade: '+expiry.toLocaleString('it-IT')));secret.append(button('Copia e nascondi',copySecret),button('Nascondi codice',closeCode));
  }
  function inviteList(data,d){
    const records=Array.isArray(data.invites)?data.invites:[], userRows=Array.isArray(d?.users)?d.users:[];
    invites.replaceChildren();
    const sec=section('Gestione inviti');
    sec.append(el('p','I codici non sono elencati dopo la creazione. Puoi sostituire un invito e revocare le sessioni senza leggere alcuna conversazione.','f13-muted'));
    const form=el('form',null,'f13-invite-form'),lab=el('label','Soprannome amministrativo');const inp=el('input');inp.type='text';inp.autocomplete='off';inp.maxLength=48;inp.required=true;lab.append(inp);const create=el('button','Genera nuovo invito','f13-action f13-primary');create.type='submit';form.append(lab,create);
    form.addEventListener('submit',async e=>{e.preventDefault();const nick=inp.value.trim();if(nick)await mutate('/admin/invites',{nickname:nick},true);});sec.append(form);
    const counts=new Map(userRows.map(u=>[String(u.id),u]));
    const usable=records.filter(r=>!r.revoked&&r.active!==false&&!r.revoked_at&&r.status!=='revoked');
    const totals=el('div',null,'f13-grid');totals.append(card('Inviti autorizzati',number(usable.length),'Non revocati, incluso amministratore se presente'),card('Dispositivi attivi',number(usable.reduce((a,r)=>a+(n(r.active_sessions)||0),0))));sec.append(totals);
    if(!records.length)sec.append(el('p','Nessun invito elencato.'));
    for(const item of records){
      const id=item.id, name=String(item.nickname||'Invitato'), u=counts.get(String(item.user_id||id))||counts.get(String(id));
      const row=el('article',null,'f13-invite'),head=el('h4',name);
      const weekly=history.slice(0,7).map(day=>Array.isArray(day.users)?day.users.find(r=>String(r.id)===String(item.user_id||id)):null).filter(Boolean);
      const revoked=item.revoked===true||item.active===false||item.status==='revoked'||Boolean(item.revoked_at);
      const active=revoked?'Revocato':item.code_pending?'Codice in attesa':item.active_sessions>0?'Attivato':'Nessuna sessione attiva';
      row.append(head,el('small',active+' · '+number(item.active_sessions)+' sessioni · '+number(u?.used??item.used_neurons)+' neuroni oggi · '+number(u?.requests)+' richieste'));
      if(u)row.append(el('small','Token '+number(u.input_tokens)+' / '+number(u.output_tokens)+' · '+number(u.success)+' riuscite / '+number(u.failed)+' fallite'));
      if(weekly.length)row.append(el('small','Sette giorni: '+number(weekly.reduce((a,r)=>a+(n(r.used)||0),0))+' neuroni · '+number(weekly.reduce((a,r)=>a+(n(r.requests)||0),0))+' richieste'));
      const actions=el('div',null,'f13-actions');
      if(id!=null&&item.role!=='owner'){actions.append(button('Sostituisci',()=>ask(row,revoked?'Riattivare l’invito di '+name+' con un nuovo codice?':'Sostituire il codice di '+name+'? Le credenziali precedenti verranno revocate.',()=>mutate('/admin/invites/replace',{id},true))));if(!revoked)actions.append(button('Revoca invito',()=>ask(row,'Revocare l’accesso di '+name+'?',()=>mutate('/admin/invites/revoke',{id}))));}
      row.append(actions);
      if(item.role!=='owner'&&!revoked&&id!=null&&Number(item.active_sessions)>0){
        const sl=el('div',null,'f13-session');sl.append(el('span',number(item.active_sessions)+(Number(item.active_sessions)===1?' sessione attiva':' sessioni attive')),button('Revoca sessione',()=>ask(row,'Revocare l’accesso dal dispositivo attuale?',()=>mutate('/admin/sessions/revoke',{id}))));
        row.append(sl);
      }
      sec.append(row);
    }
    invites.append(sec);
  }
  function ask(row,text,action){
    closeCode();for(const old of container.querySelectorAll('.f13-confirm'))old.remove();
    const p=el('div',null,'f13-confirm');p.append(el('p',text),button('Conferma',async()=>{p.remove();await action();},'f13-action f13-primary'),button('Annulla',()=>p.remove()));row.append(p);
  }
  function apiError(e,g){if(!good(g))return;if(e?.status===401||e?.status===403){setAccess(null);return;}status('Connessione non disponibile o operazione non completata. Verifica prima di riprovare.');}
  async function load({keepCode=false}={}){
    if(!access||busy||!panel.open)return;const g=generation,request=access.request;busy=true;if(!keepCode)closeCode();status('Aggiornamento…');
    try{const [stats,records]=await Promise.all([request('/admin/stats'),request('/admin/invites')]);if(!good(g))return;const d=renderStats(stats||{});inviteList(records||{},d);status('Dati aggiornati.');}
    catch(e){apiError(e,g);}
    finally{if(g===generation)busy=false;}
  }
  async function mutate(path,body,show=false){
    if(!access||busy||!panel.open)return;const g=generation,request=access.request;busy=true;closeCode();status('Operazione in corso…');
    try{const result=await request(path,{method:'POST',body});if(!good(g))return;if(show)showCode(result||{});else status('Operazione completata.');busy=false;await load({keepCode:show});}
    catch(e){apiError(e,g);}
    finally{if(g===generation)busy=false;}
  }
  function mount(){
    panel=document.getElementById('f13-admin');if(!panel)return;
    container=panel.querySelector('[data-f13-admin-content]');if(!container)return;
    container.append(el('p','Area riservata alla dirigenza. Solo misure aggregate e accessi: nessun testo delle conversazioni.','f13-muted'));
    container.append(button('Aggiorna dati',()=>load()),notice=el('p',null,'f13-status'));
    notice.setAttribute('role','status');container.append(secret=el('div',null,'f13-secret'),output=el('div'),invites=el('div'));
    panel.hidden=!access;
    panel.addEventListener('toggle',()=>{if(panel.open&&access){load();if(!timer)timer=setInterval(updateClock,1000);}else{generation++;clear();}});
    document.addEventListener('visibilitychange',clearSecretOnHidden);
    const settings=panel.closest('#settings-popup');if(settings&&typeof MutationObserver==='function')new MutationObserver(clearSecretOnHidden).observe(settings,{attributes:true,attributeFilter:['class']});
  }
  root.GeremF13Admin=Object.freeze({setAccess});
  if(typeof module!=='undefined'&&module.exports)module.exports={estimate,timeRemaining};
  if(typeof document!=='undefined'){if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',mount,{once:true});else mount();}
})(typeof globalThis!=='undefined'?globalThis:this);
