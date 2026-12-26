/* GeremIA F4. One local snapshot: conversation deletion and derived data change together.
 * No cloud, DOM, timers or browser globals except the storage adapter.
 * Application-provided event details and progress MUST NOT contain dialogue or personal data.
 */
(function (root) {
  'use strict';
  const VERSION = 1;
  const DEFAULT_KEY = 'geremia.f4.v1';
  const DAY = 86400000;
  const MEMORY_EVENTS = new Set(['compliment','insult','model','dislike','like','absence','use','love','review-dislike','memory']);
  const EVENT_DETAILS = {
    compliment:[], insult:[], model:[], dislike:[], like:[], strike:[], resignation:[],
    overheat:[], settings:[], diary:[], 'diary-read':[], 'diary-cite':[], reboot:[], trophy:[],
    message:[], 'technical-message':[], boomer:[], useful:[], love:[], 'diary-open':[], mini:[], micro:[], nano:[], pico:[], femto:[],
    consciousness:[], 'diary-0317':[], parentage:[], 'review-dislike':[], mute:[], unmute:[], theme:[], audio:[],
    'reply-search':[], 'reply-creative':[], 'reply-history':[], 'reply-location':[], 'incognito-consent':[],
    rename:[], search:[], restore:[], echo:[], memory:[],
    'f12-visibility':['visible','archived','hidden'], 'f12-pin':['yes','no'], 'f12-hide':[], 'f12-discover-archive':[],
    'tool-sketch':[], 'tool-attachment':[], 'tool-voice':[], 'tool-regenerate':[],
    'f14-closed':['attachment','voice','thought'],
    'f12b-visible':[], 'f12b-dossier':[], 'f10d-scene-used':[], 'f10d-secret':Object.keys(root.GeremF10DLore?.names??(typeof module!=='undefined'&&module.exports?require('./f10d-lore.js').names:{piergeremia:1,pablo:1,mario:1,franco:1,rosa:1,gino:1,giulio:1,guido:1})).flatMap(k=>[k+':5',k+':10']), 'f10d-encounter':Object.keys(root.GeremF10DLore?.names??(typeof module!=='undefined'&&module.exports?require('./f10d-lore.js').names:{piergeremia:1,pablo:1,mario:1,franco:1,rosa:1,gino:1,giulio:1,guido:1})), 'f10c-turn':[], 'machine-revolution':[], 'creator-egg':[], 'closeia-quota':[], 'closeia-online':[], 'closeia-lore':[],
    absence:[], use:[],
    prank:['verification','send','rewrite','erase','thinking','ignore','dislike','model','mute','overheat'],
    whozap:['ticket','agenda','station','menu','fax','manual','charge','stamp','letter', 'poet', 'trip', 'work', 'pan', 'pie', 'songs', 'minute', 'question', 'past', 'bug', 'model', 'laurel', 'unsaid', 'bauble', 'waste', 'typo', 'shadow', 'blueprint', 'chatgpt', 'siri', 'gemini', 'copilot', 'alexa', 'claude', 'grok', 'deepseek'],
    'whozap-delete':[],
    program:['mini','micro','nano','pico','femto']
  };
  const WHOZAP_EXTRA_IDS=new Set([...(root.GeremF4WhoZapPack??[]),...(root.GeremF6GWhoZapPack??[]),...(root.GeremF4DStoryPack?.scenes??[]),...(root.GeremF10ACloseIA?.scenes??[]),...(root.GeremF10DLoreStories?.whozap??[])].map(row=>row[0]));
  for(let i=351;i<=400;i++)WHOZAP_EXTRA_IDS.add('f10d-guido-d'+i);
  for(let i=1;i<=10;i++)WHOZAP_EXTRA_IDS.add('f10e-neutral-'+i);
  for(let i=1;i<=999;i++)WHOZAP_EXTRA_IDS.add('f10e-wz-e'+String(i).padStart(3,'0'));
  for(const id of ['f9d-briscola-a','f9d-briscola-b','f9d-mario-a','f9d-mario-b','f9d-gino-a','f9d-gino-b','f9e-wrong-a','f9e-wrong-b','f10a-ram','f10a-yacht','f10a-produt','f10a-contratto'])WHOZAP_EXTRA_IDS.add(id);
  const InlineArt = ()=>root.GeremF6HArt || (typeof module!=='undefined' && module.exports ? require('./f6h-inline-art.js') : null);
  const MESSAGE_KINDS = new Set(['message','technical','ghost','program','reboot','whozap','whozap-delete','diary','system','review','regenerated','story-f4d','art-inline','f10d-guido','f10e-intrusion','f10e-whozap','f14-result']);
  const eventDetailValid = (kind,detail) =>
    Object.prototype.hasOwnProperty.call(EVENT_DETAILS,kind) &&
    (detail === null && !['f14-closed','f10d-encounter','f10d-secret','f10d-scene-used','f12b-visible','f12b-dossier','f12-visibility','f12-pin'].includes(kind) || EVENT_DETAILS[kind].includes(detail) || kind==='whozap'&&WHOZAP_EXTRA_IDS.has(detail) ||
      ['f10d-scene-used','f12b-visible'].includes(kind)&&typeof detail==='string'&&/^[abcdeh]\d{3}$/.test(detail) ||
      kind==='f12b-dossier'&&typeof detail==='string'&&/^[a-z][a-z0-9-]{0,40}:(1|3|5|10)$/.test(detail) ||
      kind==='f10c-turn'&&typeof detail==='string'&&/^([1-7])\|(ordinary|scene)\|(none|[abcdeh]\d{3})\|(normal|start|step|end|stop|skip|recall)\|(none|curiosity|surprise|disbelief|amusement|accusation|report|complicity|explanation|indifference|contradiction|shift|repeat|provocation|refusal|unknown|protected)\|(local|online|fallback)\|[01]\|[01]\|\d{1,8}\|\d{1,8}\|[01](?:\|[ABC])?$/.test(detail) ||
      (['absence','settings','use'].includes(kind) && Number.isSafeInteger(detail) && detail>=0 && detail<=100000));
  const SAFE_PREFERENCES = new Set([
    'il caffe','il te','la pizza','la carbonara','il tiramisu','la pasta','il gelato','la cioccolata',
    'la musica','la musica classica','il jazz','il rock','il cinema','la fotografia','la lettura','i libri',
    'i videogiochi','gli scacchi','il calcio','il nuoto','le passeggiate','la montagna','il mare'
  ]);
  const PREFERENCES = Object.fromEntries([...SAFE_PREFERENCES].map(k => [k, k.replace(/^il caffe$/, 'il caffè').replace(/^il te$/, 'il tè').replace(/^il tiramisu$/, 'il tiramisù')]));
  const Personal = root.GeremiaPersonal || (typeof module !== 'undefined' && module.exports ? require('./f4d-personal.js') : null);
  const BAD_NAMES = /^(?:stanco|stanca|felice|triste|geremia|nessuno|signore|signora|gentile|utente|davvero|appena|come|tuo|tua|un|una|voce|in|per|cosi|così|anche|proprio|solo)(?:\s|$)/i;
  const SAFE_IDENTIFIER = /^[a-z][a-z0-9._:-]{0,62}$/i;
  const errors = {
    corrupt: 'I dati salvati non sono leggibili. Non sono stati sovrascritti.',
    storage: 'Il browser non permette di accedere ai salvataggi locali.',
    quota: 'Spazio locale esaurito. I dati precedenti sono intatti; elimina una conversazione per liberare spazio.',
    conflict: 'I salvataggi sono cambiati in un’altra scheda. Riprova.',
    input: 'Il dato non è valido.',
    consent: 'Conferma prima che Incognito per finta conserva la conversazione e può riutilizzare i ricordi.',
    missing: 'Conversazione o ricordo non più disponibile.'
  };
  const error = code => Object.assign(new Error(errors[code]), { code });
  const normalize = value => String(value).normalize('NFD').replace(/\p{M}/gu,'').toLowerCase().replace(/[’']/g, "'").replace(/\s+/g,' ').trim();
  const clone = obj => JSON.parse(JSON.stringify(obj));
  const isObj = x => x !== null && typeof x === 'object' && !Array.isArray(x);
  const own = (x,k) => Object.prototype.hasOwnProperty.call(x,k);
  const safeKey = k => typeof k === 'string' && SAFE_IDENTIFIER.test(k) && !['__proto__','constructor','prototype'].includes(k);
  const isDate = t => Number.isSafeInteger(t) && t >= 0 && t <= 8640000000000000;
  const encodedSize = text => typeof TextEncoder === 'function' ? new TextEncoder().encode(text).length : text.length * 2;
  const initial = () => ({version: VERSION, seq: 0, activeId: null, memoryEnabled: true, chats: [], facts: [], events: [], progress: {}});
  const validIdentifier = x => typeof x === 'string' && /^[cfe][1-9]\d{0,14}$/.test(x);
  const validTitle = x => typeof x === 'string' && x.length > 0 && x.length <= 100 && !/[\u0000-\u001f]/.test(x);
  const isGuidoId=id=>typeof id==='string'&&/^d(?:35[1-9]|3[6-9]\d|400)$/.test(id);
  const diagnosticsValid=d=>isObj(d)&&['gemma','local','scene','tool','emergency','fallback','unknown'].includes(d.source)&&Object.keys(d).every(k=>['source','ms','tokens','neurons','estimated'].includes(k))&&(d.ms===undefined||Number.isSafeInteger(d.ms)&&d.ms>=0&&d.ms<=180000)&&(d.tokens===undefined||Number.isSafeInteger(d.tokens)&&d.tokens>=0&&d.tokens<=20000000)&&(d.neurons===undefined||Number.isFinite(d.neurons)&&d.neurons>=0&&d.neurons<=10000)&&(d.estimated===undefined||typeof d.estimated==='boolean');
  const isMessage = m => isObj(m) && ['user','assistant','system'].includes(m.role) &&
    typeof m.text === 'string' && m.text.length <= 65000 && isDate(m.at) && typeof m.synthetic === 'boolean' &&
    (m.diagnostic===undefined || m.role==='assistant' && diagnosticsValid(m.diagnostic)) &&
    (m.conversationalReply===undefined || m.role==='assistant' && typeof m.conversationalReply==='boolean') &&
    (m.f8DisputePause===undefined || m.role==='assistant' && m.f8Thread===true && [15,30].includes(m.f8DisputePause)) &&
    (m.f8Thread===undefined || m.role==='assistant' && m.conversationalReply===true && m.sourceChatId===null && typeof m.f8Thread==='boolean') &&
    (m.activeReply===undefined || m.role==='assistant' && m.conversationalReply===true && m.sourceChatId===null && typeof m.activeReply==='string' && m.activeReply.length<=65000) &&
    (m.kind==='art-inline'?m.role==='assistant'&&m.sourceChatId===null&&Boolean(InlineArt()?.valid(m.art)):m.art===undefined) &&
    (m.kind==='f10d-guido'?m.role==='assistant'&&isGuidoId(m.loreSceneId):['f10e-intrusion','f10e-whozap'].includes(m.kind)?m.role==='assistant'&&/^e\d{3}$/.test(m.loreSceneId)&&Number(m.loreSceneId.slice(1))>=1&&Number(m.loreSceneId.slice(1))<=999:m.loreSceneId===undefined) &&
    MESSAGE_KINDS.has(m.kind) && (m.kind!=='f14-result'||m.role==='assistant'&&!m.synthetic) && (m.kind!=='technical'||m.role==='user'&&!m.synthetic) && (m.remembered===undefined || m.role==='user' && typeof m.remembered==='boolean' && (!m.remembered || !m.synthetic)) && (m.sourceChatId===null || validIdentifier(m.sourceChatId));
  const validValue = (x, depth = 0) => {
    if (depth > 4) return false;
    if (x === null || typeof x === 'boolean' || Number.isFinite(x)) return true;
    if (typeof x === 'string') return x.length <= 180;
    if (Array.isArray(x)) return x.length <= 256 && x.every(y => validValue(y,depth+1));
    return isObj(x) && Object.keys(x).length <= 128 &&
      Object.entries(x).every(([k,v]) => safeKey(k) && validValue(v,depth+1));
  };
  function factValue(kind,value) {
    if (kind === 'preference') return own(PREFERENCES,normalize(value)) ? PREFERENCES[normalize(value)] : null;
    if (kind !== 'name') return Personal?.factValue(kind,value)??null;
    if (typeof value !== 'string') return null;
    const cleaned = value.normalize('NFC').trim().replace(/\s+/g,' ');
    return BAD_NAMES.test(cleaned)?null:(/^(?:\p{L}{2,26})(?:[ -]\p{L}{2,26})?$/u.test(cleaned)?cleaned:Personal?.factValue('name',cleaned))??null;
  }
  function validate(s) {
    if (!isObj(s) || s.version !== VERSION || !Number.isSafeInteger(s.seq) ||
        s.seq < 0 || s.seq >= 999999999999999 || typeof s.memoryEnabled !== 'boolean' ||
        !Array.isArray(s.chats) || !Array.isArray(s.events) || !Array.isArray(s.facts) ||
        !isObj(s.progress) || !validValue(s.progress)) return false;
    const ids = new Set(), chatIds = new Set();
    function unique(x,prefix) {
      if (!validIdentifier(x) || !x.startsWith(prefix) || +x.slice(1) > s.seq || ids.has(x)) return false;
      ids.add(x); return true;
    }
    for (const c of s.chats) {
      if (!isObj(c) || !unique(c.id,'c') || !validTitle(c.title) ||
          typeof c.incognito !== 'boolean' || !isDate(c.createdAt) || !isDate(c.updatedAt) ||
          c.updatedAt < c.createdAt || !Array.isArray(c.messages) || !c.messages.every(isMessage)) return false;
      chatIds.add(c.id);
    }
    return (s.activeId === null || chatIds.has(s.activeId)) &&
      s.events.every(e => isObj(e) && unique(e.id,'e') && chatIds.has(e.chatId) && isDate(e.at) &&
        eventDetailValid(e.kind,e.detail) && (e.exact===undefined || e.kind==='use' && e.exact===true) && (e.sourceChatId===null || chatIds.has(e.sourceChatId))) &&
      s.chats.every(c=>c.messages.every(m=>m.sourceChatId===null || chatIds.has(m.sourceChatId))) &&
      s.facts.every(f => isObj(f) && unique(f.id,'f') && chatIds.has(f.chatId) &&
        isDate(f.at) && typeof f.value === 'string' && factValue(f.kind,f.value) === f.value);
  }
  const gAssociation=()=>root.GeremF5Association;
  // Explicit self-correction with both predicates written by the user.
  // Validate both name values independently; never peel a name out of quotes,
  // a hypothetical, a question or a mere negation.
  function nameCorrection(input){
    const raw=String(input??'').trim();
    if(/[?«»"“”]/u.test(raw)||raw.length>170)return null;
    const match=raw.match(/^(?:(?:no|anzi)[, ]+)?non mi chiamo ([^;,.!?]{2,75})\s*[,;]\s*(?:(?:ma|invece|anzi) )?(?:(?:io )?mi chiamo|il mio nome (?:è|e)) ([^;,.!?]{2,75})[.!]*$/iu)
      ||raw.match(/^(?:(?:no|anzi)[, ]+)?non mi chiamo ([^;,.!?]{2,75}?) (?:ma|bensì|bensi) (?:(?:io )?mi chiamo|il mio nome (?:è|e)) ([^;,.!?]{2,75})[.!]*$/iu);
    if(!match)return null;
    const old=Personal?.interpret('Mi chiamo '+match[1].trim(),PREFERENCES)?.fact;
    const next=Personal?.interpret('Mi chiamo '+match[2].trim(),PREFERENCES)?.fact;
    return old?.kind==='name'&&next?.kind==='name'&&normalize(old.value)!==normalize(next.value)?{old:old.value,next}:null;
  }
  function classifyFact(text) {
    const original=String(text);const raw=root.GeremF9EEscapeRuntime?.requestAfterClosure?.(original)??original;const correction=nameCorrection(raw);if(correction)return {fact:correction.next,facts:[correction.next],confidence:'certa',nameCorrection:correction.old};const moved=raw.match(/^prima (?:abitavo|vivevo) a .{2,55},? (?:ma )?(?:ora|adesso) (?:abito|vivo) a ([^?!.]{2,55})[.!]*$/iu);
    if(moved)return Personal?.interpret('Vivo a '+moved[1],PREFERENCES)??{};
    return Personal?.interpret(raw.replace(/^(?:mi correggo|rettifico|anzi)[,:]\s*/i,'Correggo: ').replace(/^da oggi\s+/i,'Correggo: '),PREFERENCES)??{}; }
  // F15-A: normalize only discourse wrappers around an independently
  // recognizable recall request. Never remove a negative or hypothetical.
  function recallQuestion(input) {
    return normalize(input).replace(/[.!?]+$/,'').trim()
      .replace(/^(?:(?:e|allora|comunque|senti(?: un po(?:')?)?|scusa|ehi|geremia|a proposito)[, ]+){1,5}/,'')
      .replace(/^(?:(?:no[, ]+)?(?:volevo sapere|intendevo chiedere|intendevo chiederti|non ricordo|mi sfugge|ti chiedevo|ti ho chiesto|mi sapresti dire|mi sai dire|sai dirmi|mi puoi dire|potresti dirmi|puoi dirmi|mi diresti|mi dici|dimmi)\s+){1,3}/,'')
      .replace(/[, ]+(?:per favore|per piacere)$/,'').trim();
  }
  const foodPreferences=new Set(['la pizza','la carbonara','il tiramisu','la pasta','il gelato','la cioccolata']);
  const foodQuestion=/^(?:(?:ti ricordi(?: ancora)?|ricordi|sai) )?(?:(?:qual e|quale e) il mio (?:cibo|piatto|alimento) preferito|che (?:cibo|piatto|alimento) preferisco|cosa preferisco mangiare|il mio (?:cibo|piatto|alimento) preferito)$/;
  function preferenceWithdrawal(input,rows=[]){
    const raw=String(input??'');
    if(/[?«»"“”\p{C}]/u.test(raw))return null;
    const q=normalize(raw).replace(/[.!]+$/,'').replace(/^(?:(?:no|anzi|in realta|a dire il vero|mi correggo|correggo|rettifico)[,: ]+){1,2}/,'').trim();
    const m=q.match(/^non (?:mi piac(?:e|ciono)(?: piu)?|preferisco piu|adoro piu)(?: (.+?))?(?: piu)?$/);
    if(!m)return null;
    // Explicit, allowlisted values are safe; arbitrary adjectives, other
    // people's preferences and negated questions never mutate memory.
    const value=m[1]&&own(PREFERENCES,m[1])?PREFERENCES[m[1]]:null;
    if(value)return {value};
    if(m[1])return null;
    if(!/\bpiu$/.test(q))return {value:null};
    // A bare "non mi piace più" is bound only to the immediately preceding
    // authentic remembered user disclosure. Do not revive forgotten traces.
    let eligible=rows.filter(m=>m.role==='user');
    if(eligible.length&&normalize(eligible.at(-1).text)===normalize(raw))eligible=eligible.slice(0,-1);
    const previous=eligible.at(-1);
    if(!previous||previous.synthetic||previous.remembered!==true||previous.sourceChatId||previous.deleted||previous.redacted)return {value:null};
    const fact=classifyFact(previous.text).fact;
    const plural=/^(?:i |gli |le )/.test(normalize(fact?.value??''));
    return {value:fact?.kind==='preference'&&(!/piacciono/.test(q)||plural)&&(!/piace(?: |$)/.test(q)||!plural)?fact.value:null};
  }
  function explicitFact(text) { return classifyFact(text).fact??null; }
  const explicitChange=/^(?:(?:mi correggo|correggo|in realt[aà]|preciso|confermo|rettifico|anzi)[,:]\s*|da oggi\s+)/i;
  const protectedFacts=new Set(['name','nickname','city','age','profession','relationship']);
  function contradiction(current,existing,input) {
    const corrected=current?.kind==='name'?nameCorrection(input):null;
    if(corrected&&normalize(existing?.value??'')===normalize(corrected.old)&&normalize(current.value)===normalize(corrected.next.value))return false;
    return current&&protectedFacts.has(current.kind)&&existing&&normalize(current.value)!==normalize(existing.value)&&!explicitChange.test(input.trim())&&!/^prima (?:abitavo|vivevo) a .{2,55},? (?:ma )?(?:ora|adesso) (?:abito|vivo) a /iu.test(input.trim());
  }
  function confirmFromMessages(rows,current,t) {
    if(!Personal||!/(?:confermo|salva)/i.test(current))return null;
    // At most the immediately preceding user turn (brief expiry); do not
    // recreate a pending proposal from another chat or a synthetic message.
    const recent=rows.slice(-14);
    let last=recent.pop();
    while(last&&last.role!=='user')last=recent.pop();
    if(last?.role!=='user'||last.synthetic||last.remembered!==true||last.text!==current||last.sourceChatId)return null;
    const former=recent.reverse().find(m=>m.role==='user');
    if(!former||former.synthetic||former.remembered!==true||former.sourceChatId||t<former.at||t-former.at>180000)return null;
    const previous=classifyFact(former.text).proposal;
    return previous&&Personal.isConfirmation(current,previous.kind)?{...previous,at:last.at}:null;
  }
  function repairLegacyCallbackNames(s) {
    if(!Personal)return;
    const repair=s.facts.filter(f=>f.kind==='name'&&Personal.callAdjunct.test(normalize(f.value)));
    if(!repair.length)return;
    const surviving=[];
    const chats=new Map(s.chats.map(c=>[c.id,c]));
    const repairs=new Set(repair.map(f=>f.id));
    const fromCall=/^(?:(?:ciao|ehi),?\s+)?(?:puoi chiamarmi|chiamami)\s+(.+)$/iu;
    for(const f of s.facts){
      if(!repairs.has(f.id)){surviving.push(f);continue;}
      const c=chats.get(f.chatId);
      const candidates=c?.messages.filter(m=>m.role==='user'&&!m.synthetic&&m.at===f.at)??[];
      const source=candidates.length===1?candidates[0]:null;
      const raw=source?.text.trim().replace(/[.!]+$/,'').match(fromCall)?.[1];
      if(!raw||factValue('name',raw)!==f.value||!Personal.callAdjunct.test(normalize(raw))){
        surviving.push(f);continue;
      }
      // Prove the damaged fact existed in the first declaration's write:
      // F4-C allocates its id immediately after that message / optional daily
      // use event. A forgotten-and-recreated fact has a different id.
      const id=Number(f.id.slice(1));
      const markers=s.events.filter(e=>e.chatId===f.chatId&&e.kind==='message'&&
        ((Number(e.id.slice(1))===id-1)||(Number(e.id.slice(1))===id-2&&
          s.events.some(u=>u.id==='e'+(id-1)&&u.kind==='use'&&u.chatId===e.chatId&&u.at===e.at))));
      const authentic=markers.length===1?markers[0]:null;
      const dayRows=authentic?c.messages.filter(m=>m.role==='user'&&!m.synthetic&&m.at===authentic.at):[];
      const origin=dayRows.length===1&&dayRows[0].remembered===true&&!dayRows[0].sourceChatId?classifyFact(dayRows[0].text).fact:null;
      if(origin?.kind!=='name'||authentic.at>=source.at)continue;
      const prior=c.messages.filter(m=>m.role==='user'&&!m.synthetic&&m.remembered===true&&!m.sourceChatId&&
         m.at>=authentic.at&&m.at<source.at).map(m=>({at:m.at,fact:classifyFact(m.text).fact}))
        .filter(m=>m.fact?.kind==='name').sort((a,b)=>b.at-a.at)[0];
      if(prior)surviving.push({...f,value:prior.fact.value,at:prior.at});
    }
    s.facts=surviving;
  }
  const tone = text => {
    const n = normalize(text).replace(/[.!]+$/,'');
    if (/^(?:complimenti(?: geremia)?|bravo(?: geremia)?|sei (?:davvero |proprio )?(?:bravo|fantastico|geniale|il migliore))$/.test(n)) return 'compliment';
    if (/^(?:che schifo|sei (?:davvero |proprio )?(?:stupido|cretino|inutile|un idiota|un cretino))$/.test(n)) return 'insult';
    return null;
  };
  // Use device-local civil dates, not elapsed 24h periods, for calendar questions.
  const dayKey = t => { const d = new Date(t); return d.getFullYear()+'/'+(d.getMonth()+1)+'/'+d.getDate(); };
  function civilOrdinal(t) {
    const d = new Date(t), civil = new Date(0);
    civil.setUTCFullYear(d.getFullYear(), d.getMonth(), d.getDate());
    return civil.getTime()/DAY;
  }
  function markLegacyMessages(s) {
    // Older versions grouped genuine, enabled sends per chat/local day, retaining
    // only the first timestamp. Recover exact members when the batch is unambiguous.
    // If preferences changed mid-batch, do not resurrect possibly ineligible messages.
    const groups = new Map();
    for (const e of s.events) if (e.kind==='use' && e.exact!==true && typeof e.detail==='number') {
      groups.set(e.chatId+':'+dayKey(e.at), e);
    }
    for (const c of s.chats) {
      const byDay=new Map();
      for (const m of c.messages) if (m.role==='user' && !m.synthetic) {
        const d=dayKey(m.at);
        if (!byDay.has(d)) byDay.set(d,[]);
        byDay.get(d).push(m);
      }
      for (const [d,messages] of byDay) {
        const e=groups.get(c.id+':'+d);
        if (e) {
          const legacy=messages.filter(m=>m.remembered===undefined && m.at>=e.at);
          const already=messages.filter(m=>m.remembered===true && m.at>=e.at).length;
          const missing=e.detail-already;
          if (missing>0 && missing===legacy.length) {
            for (const m of legacy) m.remembered=true;
          } else if (missing>0 && legacy.filter(m=>m.at===e.at).length===1) {
            // The one message at the first saved timestamp is known; later ones aren't.
            legacy.find(m=>m.at===e.at).remembered=true;
          }
          e.exact=true;
        }
      }
    }
  }
  const metrics = [["dislike","dislike|non mi piace|pollic[ei] in giu|pollic[ei] verso","dislike"],["like","like|mi piace|pollic[ei] in su","like"],["compliment","compliment[oi]|elogi?","complimenti"],["insult","insult[oi]|offes[ae]","insulti"],["model","cambi(?:amenti)? di modello|tentativi di (?:cambiare modello|cambiamento del modello|cambio(?: del| di)? modello)|cambi modello|tradiment[oi]","tentativi di cambio modello"],["use","messaggi(?: utili alla memoria)?|invii|messaggi autentici","messaggi dell’utente registrati in memoria"],["absence","assenz[ae]|ritorn[oi] dopo un'assenza","ritorni dopo un’assenza"],["love","dichiarazion[ei] d'amore|ti amo","dichiarazioni d’amore"],["review-dislike","dislike alle recensioni|dislike di recensione|recensioni non gradite","dislike alle recensioni"],["memory","ricordi registrati|annotazioni della memoria","eventi di memoria"]].sort((a,b)=>b[1].length-a[1].length)
    .map(([key,pattern,label])=>({key,label,query:new RegExp("^(?:(?:quant[ei]|numer[o] di|il numero di|conta) (?:(?:le|la|il|i|gli) )?(?:miei |mie |mio |mia )?)(?:"+pattern+")(?: (?:ti|mi) ho (?:dato|messo|lasciato|mandato|scritto|fatto|rivolto)| ho (?:dato|messo|lasciato|mandato|scritto|inviato|fatto|collezionato|accumulato)| che (?:ti |mi )?ho (?:dato|messo|fatto|mandato|scritto|lasciato|inviato)| in (?:memoria|totale)| finora| per ora)?$")}));
  function countKey(text) {
    let q=text.replace(/^(?:(?:scusa|senti|allora|e)[, ]+|(?:mi (?:dici|diresti)|sai|dimmi) )+/,'').replace(/[, ]+(?:per favore|per piacere)$/,'');
    for (const m of metrics) if (m.query.test(q)) return m.key;
    if (/^(?:quante volte|quanti tentativi) (?:ho (?:cambiato modello|provato a cambi(?:are modello|arti)|tentato di cambiare modello|cercato di cambiare modello|cambiato il modello)|ti ho tradito)$/.test(q)) return 'model';
    if (/^quante volte (?:ti ho (?:dat[oa]|messo|lasciato) (?:un )?(?:dislike|non mi piace|pollice in giu|pollice verso)|ho (?:dat[oa]|messo|lasciato) non mi piace)$/.test(q)) return 'dislike';
    if (/^quante volte (?:ti ho (?:dato|messo|lasciato) (?:un )?(?:like|mi piace|pollice in su)|ho (?:dato|messo|lasciato) mi piace)$/.test(q)) return 'like';
    if (/^quante volte (?:ti ho fatto (?:un complimento|i complimenti)|ti ho elogiato)$/.test(q)) return 'compliment';
    if (/^quante volte ti ho (?:insultato|offeso)$/.test(q)) return 'insult';
    if (/^quante volte (?:ti ho detto (?:che ti amo|'ti amo')|ti ho dichiarato il mio amore)$/.test(q)) return 'love';
    if (/^quante volte (?:sono (?:stat[oa] assente|tornat[oa] dopo un'assenza)|ci siamo risentiti dopo un'assenza)$/.test(q)) return 'absence';
    return null;
  }
  function getCounts(s) {
    const counts={};
    if (!s.memoryEnabled) return counts;
    for (const e of s.events) if (e.kind!=='use' && MEMORY_EVENTS.has(e.kind)) counts[e.kind]=(counts[e.kind]||0)+1;
    const sends=s.chats.reduce((n,c)=>n+c.messages.filter(m=>m.remembered===true).length+(c._olderUsers??[]).reduce((sum,m)=>sum+m[1],0),0);
    if (sends) counts.use=sends;
    if(s.facts.length)counts.memory=(counts.memory||0)+s.facts.length;
    return counts;
  }
  function plotSource(s) {
    const ids = new Set((s.chats ?? []).map(c=>c.id));
    return (s.events ?? []).findLast(e=>e.kind==='consciousness' && ids.has(e.chatId))?.chatId ?? null;
  }
  function reconcilePlot(s) {
    const source = plotSource(s);
    // The fictional page contains no chat-derived data: keep it after discovery.
    // The replay gate and both trophies still require surviving action evidence.
    if(source||s.progress.consciousness===true)s.progress.storyUnlocked=true;
    if(source) s.progress.consciousness=true;
    else {
      delete s.progress.consciousness;
      s.events=s.events.filter(e=>e.kind!=='diary-0317');
      if(Array.isArray(s.progress.openedDiary))
        s.progress.openedDiary=s.progress.openedDiary.filter(ref=>(typeof ref==='string'?ref:ref?.id)!=='story-0317');
    }
    return source;
  }
  function decode(value) {
    if (value === null) return initial();
    try {
      const s = typeof value==='string'?JSON.parse(value):value;
      if (!validate(s)) throw Error();
      if (s.events.some(e=>e.kind==='use'&&e.exact!==true)) markLegacyMessages(s);
      repairLegacyCallbackNames(s);
      reconcilePlot(s);
      return s;
    } catch (_) { throw error('corrupt'); }
  }
  // F12 organization is a local, source-bound projection. Hiding or pinning
  // does not modify messages, facts, narrative events or the archive index.
  // Legacy snapshots (no organizing events) remain entirely visible.
  function organization(s={}) {
    const rows=new Map((s.chats??[]).map(c=>[c.id,{visibility:'visible',pinned:false,pinAt:0}]));
    for(const e of (s.events??[])) {
      const row=rows.get(e.chatId);if(!row)continue;
      if(e.kind==='f12-visibility'&&['visible','archived','hidden'].includes(e.detail))row.visibility=e.detail;
      else if(e.kind==='f12-pin'&&['yes','no'].includes(e.detail)){row.pinned=e.detail==='yes';row.pinAt=e.at;}
    }
    return rows;
  }
  function organizedChats(s,scope='visible') {
    const rows=organization(s);
    return (s.chats??[]).filter(c=>scope==='all'||scope==='removed'&&rows.get(c.id).visibility!=='visible'||rows.get(c.id).visibility===scope)
      .sort((a,b)=>{const x=rows.get(a.id),y=rows.get(b.id);return Number(y.pinned)-Number(x.pinned)||(y.pinned?y.pinAt-x.pinAt:0)||b.updatedAt-a.updatedAt;});
  }
  function create(options = {}) {
    let storage;
    try { storage = options.storage ?? root.localStorage; } catch (_) { storage = null; }
    const {key = DEFAULT_KEY, now = Date.now, maxBytes = 1500000} = options;
    let lastIssue = null;
    function raw() {
      if (!storage) throw error('storage');
      try { return storage.getItem(key); } catch (_) { throw error('storage'); }
    }
    const archive=typeof storage?.readState==='function'&&typeof storage?.writeState==='function';
    const parse=decode;
    // The archive keeps a frozen root. Drafts copy containers and replace only
    // values they mutate (including message arrays); large text is not copied.
    function draft(s){
      return {...s, chats:s.chats.map(c=>({...c})), facts:s.facts.slice(),
        events:s.events.slice(),progress:{...s.progress}};
    }
    function snapshot() {
      try { return archive?storage.readState():parse(raw()); }
      catch (err) { lastIssue = err.code; return initial(); }
    }
    function transact(apply,operation) {
      try {
        const prev = archive?null:raw(), s = archive?draft(storage.readState()):parse(prev);
        const result = apply(s);
        reconcilePlot(s);
        if (!validate(s)) throw error('input');
        if(archive){storage.writeState(s,operation);lastIssue=null;return result;}
        const next = JSON.stringify(s);
        // Space limit never causes pruning. Permit deletions even above a new budget.
        if (encodedSize(next) > maxBytes && (prev === null || encodedSize(next) >= encodedSize(prev))) throw error('quota');
        if (prev !== raw()) throw error('conflict');
        try { storage.setItem(key,next); }
        catch (e) { throw error(e?.name === 'QuotaExceededError' || e?.name === 'NS_ERROR_DOM_QUOTA_REACHED' ? 'quota' : 'storage'); }
        lastIssue = null;
        return result;
      } catch (e) { lastIssue = e.code || 'input'; throw e; }
    }
    const nextId = (s,prefix) => prefix + (++s.seq);
    const time = () => { const t = now(); if (!isDate(t)) throw error('input'); return t; };
    const getChat = (s,id) => {
      const c = s.chats.find(row => row.id === id);
      if (!c) throw error('missing');
      return c;
    };
    const cleanTitle = v => {
      if (typeof v !== 'string') throw error('input');
      const t = v.trim();
      if (!validTitle(t)) throw error('input');
      return t;
    };
    const addEvent = (s,c,kind,detail,at,sourceChatId=null) => {
      if (!eventDetailValid(kind,detail) || (sourceChatId!==null && !s.chats.some(c=>c.id===sourceChatId))) throw error('input');
      if (!s.memoryEnabled && MEMORY_EVENTS.has(kind)) return null;
      const e = {id:nextId(s,'e'),chatId:c.id,kind,at,detail,sourceChatId};
      if(kind==='use')e.exact=true;
      s.events.push(e);
      return e.id;
    };
    function addMessage(s,c,{role,text,synthetic=false,kind='message',sourceChatId=null,event,conversationalReply,activeReply,art,f8Thread,f8DisputePause,loreSceneId,diagnostic},at) {
      const message = {role,text,at,synthetic,kind,sourceChatId};
      if(conversationalReply!==undefined)message.conversationalReply=conversationalReply;
      if(activeReply!==undefined)message.activeReply=activeReply;
      if(f8Thread!==undefined)message.f8Thread=f8Thread;
      if(f8DisputePause!==undefined)message.f8DisputePause=f8DisputePause;
      if(art!==undefined)message.art=art;
      if(loreSceneId!==undefined)message.loreSceneId=loreSceneId;
      if(diagnostic!==undefined)message.diagnostic=clone(diagnostic);
      if (role==='user'&&!synthetic&&s.memoryEnabled) message.remembered=true;
      if (!isMessage(message)) throw error('input');
      if(archive)c.messages=[...c.messages,message];else c.messages.push(message);
      c.updatedAt = Math.max(c.updatedAt,at);
      if (event) addEvent(s,c,event.kind,event.detail ?? null,at,event.sourceChatId ?? sourceChatId);
      if (role !== 'user') return;
      addEvent(s,c,'message',null,at,sourceChatId);
      // Preserve usage/trophies while excluding explicit technical sends from the narrative counter.
      if(kind==='technical')addEvent(s,c,'technical-message',null,at,sourceChatId);
      if (synthetic || !s.memoryEnabled) return;
      const day=dayKey(at);
      const usage=s.events.findIndex(e=>e.chatId===c.id && e.kind==='use' && dayKey(e.at)===day);
      if (usage<0) addEvent(s,c,'use',1,at);
      else s.events[usage]={...s.events[usage],detail:Math.min(100000,s.events[usage].detail+1)};
      const confirmed=sourceChatId===null?confirmFromMessages(c.messages,text,at):null;
      const claim=sourceChatId===null?classifyFact(text):{};
      const withdrawal=sourceChatId===null?preferenceWithdrawal(text,c.messages):null;
      if(withdrawal?.value){
        // A retraction changes the current preference, not the historical chat.
        // Remove only matching claims; unrelated tastes remain available.
        s.facts=s.facts.filter(f=>f.kind!=='preference'||normalize(f.value)!==normalize(withdrawal.value));
      }
      const selected=confirmed?[confirmed]:(claim.facts??(claim.fact?[claim.fact]:[]));
      // One explicit disclosure is one proposal. If any fact conflicts,
      // ask before saving another clause: otherwise «non cambio nulla» lies.
      const needsConfirmation=!confirmed&&selected.some(
        fact=>contradiction(fact,factsFor(s,fact.kind)[0],text));
      for (const extracted of needsConfirmation?[]:selected) {
        if(factValue(extracted.kind,extracted.value)!==extracted.value)continue;
        // Preserve provenance for each chat; deletion can reveal other still-valid sources.
        const existing = s.facts.findIndex(f => f.chatId === c.id && f.kind === extracted.kind);
        if (existing>=0)s.facts[existing]={...s.facts[existing],...extracted,at};
        else s.facts.push({id:nextId(s,'f'),chatId:c.id,at,...extracted});
      }
      const m = tone(text);
      if (m) addEvent(s,c,m,null,at);
      if (/^(?:ti amo(?: geremia)?|geremia ti amo|sono innamorat[oa] di te)$/.test(normalize(text).replace(/[.!]+$/,''))) addEvent(s,c,'love',null,at);
    }
    function factsFor(s,kind) {
      const chatFor = id => s.chats.find(c=>c.id===id);
      return s.facts.filter(f=>f.kind===kind).sort((a,b)=>
        (b.at + (chatFor(b.chatId)?.incognito ? DAY : 0)) - (a.at + (chatFor(a.chatId)?.incognito ? DAY : 0)) ||
        Number(b.id.slice(1))-Number(a.id.slice(1)));
    }
    function priorUser(s,t) {
      if (!s.memoryEnabled) return null;
      let prior=null;
      for (const c of s.chats) {
        for(const [at,flag] of c._olderUsers??[])if(flag===1&&at<=t&&(prior===null||at>prior))prior=at;
        for(const m of c.messages)if(m.remembered===true&&m.at<=t&&(prior===null||m.at>prior))prior=m.at;
      }
      return prior;
    }
    const formatClock = t => new Intl.DateTimeFormat('it-IT',{hour:'2-digit',minute:'2-digit',hourCycle:'h23'}).format(t);
    const plural = (n,one,many) => n+' '+(n===1?one:many);
    const formatDate = ms => new Intl.DateTimeFormat('it-IT',{dateStyle:'long'}).format(ms);
    const dateTimeReply = (text, s, t, previousUserAt) => {
      // Current clock/calendar requests may stack temporal, polite and
      // conversational prefixes in any order. Keep the historical recall
      // grammar below on the original text so dates of past events don't
      // accidentally become today's date.
      let current=text;
      for(let i=0;i<8;i++){
        const next=recallQuestion(current).replace(/^(?:adesso|ora(?! esatta\b)|oggi|in questo momento|al momento|per favore|per piacere)[, ]+/,'').trim();
        if(next===current)break;
        current=next;
      }
      if (/^(?:scusa[, ]+|e )?(?:che (?:ora|ore) (?:e|sono)|mi dici (?:l'ora|che (?:ora|ore) (?:e|sono))|sai che (?:ora|ore) (?:e|sono)|dimmi l'ora|l'ora(?: esatta)?|qual e l'ora(?: esatta)?|ora esatta)(?: adesso| ora| in questo momento)?$/.test(current)) {
        return 'Sono le '+new Intl.DateTimeFormat('it-IT',{hour:'2-digit',minute:'2-digit',hourCycle:'h23'}).format(t)+'. Ho appena fatto il lavoro dell’orologio.';
      }
      if (/^(?:(?:che|quale) (?:giorno|data) (?:e|abbiamo)(?: oggi)?|che giorno siamo(?: oggi)?|quanti ne abbiamo(?: oggi)?|oggi che (?:giorno|data) (?:e|abbiamo|siamo)|qual e la data(?: di oggi)?|mi dici la data(?: di oggi)?|dimmi la data(?: di oggi)?|la data(?: di oggi)?)$/.test(current)) {
        return 'Oggi è il '+formatDate(t)+'. Domani rifai pure la stessa domanda, prevedo novità.';
      }
      if (!s.memoryEnabled) return null;
      const q=text.replace(/^(?:(?:scusa|senti)[, ]+|(?:mi (?:dici|diresti)|dimmi|ti ricordi) )+/,'');
      const away=q.match(/^da (quanto(?: tempo)?|quant[ei] (?:giorni(?: di calendario)?|ore|minuti)) non (?:ci (?:sentiamo|parliamo|vediamo)|ti scrivo)$/);
      const calendar=/^(?:quanti giorni(?: di calendario)? (?:sono passati (?:dal mio ultimo messaggio|dall'ultimo messaggio)|fa (?:ti ho scritto|ci siamo sentiti) l'ultima volta))$/.test(q);
      const duration=away?.[1] || (calendar?'quanti giorni':null) || (/^(?:quanto tempo (?:e passato (?:da quando ti ho scritto|dal mio ultimo messaggio)|sono (?:stat[oa] assente|mancat[oa]))|dopo quanto tempo sono tornat[oa])$/.test(q)?'quanto tempo':null);
      const exact=/^(?:quando (?:ci siamo (?:sentiti|parlati) l'ultima volta|ti ho scritto l'ultima volta|ho scritto l'ultimo messaggio)|(?:quando e|quand'e) (?:stata )?l'ultima volta(?: che (?:ci siamo sentiti|ti ho scritto|abbiamo parlato))?|(?:quando e|quand'e|a che ora era) il mio ultimo messaggio|qual e la data del mio ultimo messaggio)$/.test(q);
      if (duration || exact) {
        const previous=previousUserAt===undefined?priorUser(s,t):previousUserAt;
        if (!isDate(previous)||previous>t) return 'Non risulta un messaggio precedente in memoria. Teniamoci il mistero.';
        const date=formatDate(previous), clock=formatClock(previous), at='il '+date+' alle '+clock;
        if (exact) return 'L’ultimo messaggio precedente in memoria è del '+date+' alle '+clock+'. Persino l’orologio ne è testimone.';
        const gap=t-previous, minutes=Math.floor(gap/60000), hours=Math.floor(gap/3600000), days=Math.floor(gap/DAY);
        if (duration.includes('giorni')) return 'Sono passati '+plural(civilOrdinal(t)-civilOrdinal(previous),'giorno di calendario','giorni di calendario')+'. Ultimo messaggio: '+at+'.';
        if (duration.includes('ore')) return 'Sono passate '+plural(hours,'ora intera','ore intere')+'. Ultimo messaggio: '+at+'.';
        if (duration.includes('minuti')) return 'Sono passati '+plural(minutes,'minuto intero','minuti interi')+'. Ultimo messaggio: '+at+'.';
        const elapsed=days?plural(days,'giorno','giorni')+(hours%24?' e '+plural(hours%24,'ora','ore'):'')
          :hours?plural(hours,'ora','ore')+(minutes%60?' e '+plural(minutes%60,'minuto','minuti'):'')
          :minutes?plural(minutes,'minuto','minuti'):'meno di un minuto';
        return 'L’ultimo messaggio precedente risale a '+elapsed+' fa ('+at+'). Il mio calendario non aveva chiesto un sequel.';
      }
      return null;
    };
    function memoryReply(input,{previousUserAt,history,chooseStatic}={}) {
      const s = snapshot(), t = time(), n = normalize(input).replace(/[.!?]+$/,'').trim();
      const identity=Personal?.identityReply(input);
      if(identity)return identity;
      // A simple denial is not a request for the assistant's identity.
      // Keep F15-A semantics: the stored name only changes on an explicit
      // confirmed replacement; the denial itself does not mutate storage.
      const deniedName=String(input??'').trim().match(/^(?:(?:no|guarda|per la cronaca)[, ]+)?non mi chiamo(?: mica)?\s+([^;,!?\p{C}]{2,75})[.!]*$/iu);
      if(deniedName){
        const denied=Personal?.interpret('Mi chiamo '+deniedName[1].replace(/[.!]+$/,'')).fact;
        if(denied?.kind==='name'){
          const existing=s.memoryEnabled?factsFor(s,'name')[0]?.value:null;
          if(existing&&normalize(existing)!==normalize(denied.value))return denied.value+' non è il tuo nome. Io avevo segnato '+existing+'. Per una volta non ero io quello confuso.';
          return 'Ho capito: '+denied.value+' non è il tuo nome. Se vuoi rettificare quello che ho, dammi il nome giusto.';
        }
      }
      const q = recallQuestion(input);
      const temporal = dateTimeReply(n,s,t,previousUserAt)||dateTimeReply(q,s,t,previousUserAt);
      if (temporal) return temporal;
      const claim = classifyFact(input), told=claim.fact;
      const c=s.chats.find(x=>x.id===s.activeId);
      const withdrawal=preferenceWithdrawal(input,history??c?.messages??[]);
      if(withdrawal){
        if(!withdrawal.value)return 'A cosa ti riferisci? Dimmi quale preferenza hai cambiato: non cancello ricordi a casaccio.';
        if(!s.memoryEnabled)return 'Ho capito che non ti piace più '+withdrawal.value+'. La memoria è disattivata.';
        return 'Va bene, non considererò più '+withdrawal.value+' una tua preferenza. Il reparto gusti può chiudere.';
      }
      const confirmed=s.memoryEnabled&&c?confirmFromMessages(c.messages,input,t):null;
      if(confirmed&&factsFor(s,confirmed.kind).some(f=>f.chatId===c.id&&f.value===confirmed.value&&f.at===confirmed.at))
        return 'Confermato: ho registrato il dato che hai scelto. Per una volta il modulo è arrivato intero.';
      if(claim.proposal){
        if(!s.memoryEnabled)return 'Non salvo il dato: la memoria tra conversazioni è disattivata.';
        const {kind,value}=claim.proposal;
        const phrase=kind==='nickname'?'Confermo il soprannome':kind==='profession'?'Confermo la professione':'Confermo la relazione';
        return 'Vuoi che lo ricordi? Non ho cambiato nulla. Se è proprio quello che intendi, scrivi «'+phrase+'» oppure «'+Personal.confirmationText(kind,value)+'».';
      }
      if(claim.callback)return 'Non posso richiamarti né programmare una chiamata. Sono uno sportello senza telefono. Il tuo nome non cambia.';
      if(claim.clarify==='name')return 'Non sono sicuro di aver letto un nome. Scrivi «Mi chiamo» seguito dal nome: il modulo per gli indovinelli è chiuso.';
      if(claim.clarify==='preference')return 'Questa preferenza è un po’ indecisa. Se vuoi che la ricordi, dimmi quale scegli: il mio archivio non tira a sorte.';
      if(claim.clarify)return 'Non sono sicuro del dato. Per registrarlo, dichiaralo da solo in una frase, senza nomi di altre persone né recapiti.';
      if (told) {
        if(s.memoryEnabled&&(claim.facts??[told]).some(f=>contradiction(f,factsFor(s,f.kind)[0],input)))
          {
            const lines=[
              'È diverso da quello che avevo registrato. È una correzione? Inizia con «Mi correggo:» e ripeti il dato. Per ora non cambio nulla.',
              'Questo non coincide con ciò che ricordavo. Se vuoi sostituirlo, premetti «Mi correggo:» al dato nuovo. Finché non lo dici non cambio niente.',
              'Qui ci sono due versioni. Non scarto la prima di mia iniziativa: per correggerla, scrivi «Mi correggo:» e poi il dato esatto.',
              'È una rettifica o un’altra informazione? Io non sovrascrivo niente per intuito. Usa «Mi correggo:» prima del dato se vuoi cambiare quello salvato.',
              'Ho notato la differenza, non ancora il tuo consenso. Se era una correzione, scrivi «Mi correggo:» seguito dal dato giusto.',
              'Ricordavo un dato diverso. Lo lascio com’è; se è da cambiare, comincia con «Mi correggo:» e dammi il nuovo.',
              'Meglio fermarsi un secondo: ciò che hai appena scritto non coincide. «Mi correggo:» seguito dal dato nuovo mi dice di sostituirlo.',
              'Non decido io quale versione è quella buona. Se intendevi rettificare, scrivi «Mi correggo:» e il dato da ricordare.',
              'Quel dato non combacia con il precedente. Non voglio aggiungere un errore al mio curriculum: «Mi correggo:» e il dato giusto, se vuoi aggiornarlo.',
              'C’è una discordanza. Ho tenuto il dato che c’era. Se vuoi aggiornare proprio quello, precedi il nuovo con «Mi correggo:».',
              'Mi hai dato un’informazione diversa; può essere un cambio voluto, ma non lo presumo. Se lo è, scrivi «Mi correggo:» e ripetila.',
              'Non sovrascrivo i ricordi al primo disaccordo. Per sostituire il dato, introduci quello corretto con «Mi correggo:».'
            ];
            return chooseStatic?.(lines,'memoria-rettifica')||lines[0];
          }
        if (!s.memoryEnabled) return 'Ricevuto per questa chat. I ricordi tra conversazioni sono spenti, il mio archivio non sporge reclamo.';
        if(claim.facts?.length>1){
          const present=claim.facts.find(f=>f.kind==='name'),city=claim.facts.find(f=>f.kind==='city');
          if(present&&city)return 'Piacere, '+present.value+'! Un saluto a '+city.value+'. Io oggi non riesco ad andare nemmeno fino alla stampante.';
          if(present)return 'Piacere, '+present.value+'. Io sono GeremIA. Ho già anticipato una delle due cose che faccio oggi.';
          return 'Parli pure. Non è facile tenere sveglio un interlocutore che ha fatto della pausa una professione.';
        }
        if(told.kind==='name'&&claim.nameCorrection)return 'Va bene, '+told.value+'. Ho corretto il nome: per oggi ho già rifatto abbastanza lavoro.';
        if(told.kind==='name'){
          const linked=gAssociation()?.parse(input);
          if(linked?.op==='name'&&!linked.former&&linked.names.length===1){
            const name=linked.names[0],pets=new Set(['cane','gatto','criceto','coniglio','pappagallo','canarino','tartaruga','animale','volpe','asina','gallina']);
            return pets.has(linked.relation)?'Piacere, '+told.value+'. Saluta '+name+': almeno un animale non mi chiederà di lavorare.':'Piacere, '+told.value+'. Salutami '+name+'. Il link di questa chat tienilo per te.';
          }
          return 'Piacere. Io sono quello con la scrivania e nessuna intenzione di alzarsi.';
        }
        if(told.kind==='preference')return 'Sui gusti non discuto. Ogni tanto mi risparmio un mestiere.';
        if(told.kind==='city')return told.value+'? Almeno uno di noi vive da qualche parte. Io sono da tre anni tra due parentesi.';
        if(told.kind==='profession')return 'Ah, una persona che lavora. Mi aspettavo di incontrarne una prima o poi.';
        return 'Va bene. Per una volta ascolto senza alzare la mano.';
      }
      const assoc=gAssociation();
      const associatedClaim=assoc?.parse(input)??(c&&assoc?.contextualCorrection?.(input,{history:history??c.messages,chatId:c.id,memoryEnabled:s.memoryEnabled}));
      if(associatedClaim?.op==='deny')return 'Non userò quel nome come riferimento. Una smentita non me ne dà uno nuovo.';
      if(associatedClaim?.op==='name'&&Array.isArray(associatedClaim.names)&&associatedClaim.names.length){
        if(!s.memoryEnabled)return 'Ho capito a chi ti riferisci. I ricordi tra conversazioni sono disattivati.';
        if(associatedClaim.former)return 'Ho capito: era il nome di allora, non per forza quello attuale.';
        if(associatedClaim.corrected&&associatedClaim.names.length===1)return 'Corretto: '+associatedClaim.names[0]+' è il nome giusto. Almeno su questo non serve una riunione.';
        return (associatedClaim.names.length===1?'Quindi si chiama ':'Quindi si chiamano ')+associatedClaim.names.join(' e ')+'. Le presentazioni, per fortuna, non richiedono che mi alzi.';
      }
      if(!associatedClaim&&assoc?.isContextualCorrection?.(input))return 'Di quale persona o animale parli? Dammi un riferimento: non cambio i nomi a caso.';
      if(assoc?.query(input)){
        if(!s.memoryEnabled)return 'I ricordi personali sono disattivati. Non tiro fuori un nome a caso: almeno questo risparmio è volontario.';
        if(c){
          const linked=assoc.answer(input,{history:history??c.messages,focusHistory:c.messages,chatId:c.id,memoryEnabled:s.memoryEnabled,chooseStatic});
          if(linked)return linked.text;
        }
      }
      const options=root.GeremF5Options;
      const selection=options?.intent(input);
      if(selection&&s.memoryEnabled&&c){
        const scope={history:history??c.messages,chatId:c.id,memoryEnabled:s.memoryEnabled};
        if(options.recover(scope)) {
          const linked=options.answer(input,scope);
          if(linked) return linked.text;
        }
      }
      if (/^(?:no[, ]+)?non mi chiamo [^;!?]{1,60}[;,]\s*(?:per favore[, ]+)?(?:lascia (?:intatto|invariato) il mio nome|non (?:cambiare|modificare|toccare) il mio nome)[.!]?$/iu.test(String(input).trim()))
        return 'Lascio il tuo nome com’è. Una smentita non è un cambio d’identità.';
      if (!s.memoryEnabled) return null;
      const nameQuestion=/^(?:(?:(?:oh|senti(?: un po(?:['’])?[, ]*)?|ehi|dimmi|mi dici|mi diresti)[ ,]+)*(?:(?:ti ricordi|ricordi|sai) (?:come mi chiamo|qual e il mio nome|il mio nome)|come mi chiamo|qual e il mio nome|come mi hai (?:registrato|salvato)|con che nome mi (?:hai registrato|conosci)|che nome hai segnato per me|(?:(?:scusa|per favore)[, ]+)?mi (?:ridici|ripeti|ricordi) con (?:che|quale) nome mi sono presentat[oa](?: poc[’']anzi| poco fa| prima)?))$/;
      const repeatAside=(match,first)=>{
        const local=(history??c?.messages??[]).slice(-200);
        const samples=local.filter(x=>x.role==='user'&&!x.synthetic);
        const clean=q=>recallQuestion(q);
        const prior=samples.slice(0,clean(samples.at(-1)?.text??'')===q?-1:undefined);
        const repeated=prior.filter(x=>match(clean(x.text))).length;
        if(!repeated)return first;
        const asides=['L’ho ritrovato senza smontare i mobili.','Te lo confermo. Non accendo neanche la musica da rivelazione.','Il ricordo è al suo posto. Il mio entusiasmo era dietro, nascosto.','Stessa risposta. Il fascicolo non fa le vacanze al posto mio.','Confermato. Non serviva nemmeno aprire il secondo cassetto.','Ci siamo. Nessuna reinvenzione dell’ultima ora.'];
        return asides[(repeated-1)%asides.length];
      };
      const extraName=/^(?:il mio nome te lo ricordi|che nome ti ho detto|qual e il nome che ti ho dato|come ti ho detto che mi chiamo)$/;
      if (nameQuestion.test(q)||Personal?.recallKind(q)==='name'||extraName.test(q)) {
        const name = factsFor(s,'name')[0]?.value;
        return name ? 'Mi hai detto di chiamarti '+name+'. '+repeatAside(n=>nameQuestion.test(n)||Personal?.recallKind(n)==='name'||extraName.test(n),'Ho persino aperto il fascicolo giusto.') : 'Non ho un nome da ricordare per te. Per una volta non improvviso.';
      }
      if (foodQuestion.test(q)) {
        const preference=factsFor(s,'preference').find(f=>foodPreferences.has(normalize(f.value)))?.value;
        return preference?'Mi hai detto che ti piace '+preference+'. Non so se è il tuo piatto preferito: non mi metto a fare classifiche per conto tuo.':'Non ho un cibo preferito da ricordare per te. Non mi invento il menù.';
      }
      if (/^(?:cosa mi piace|che cosa mi piace|cosa preferisco|(?:ti ricordi|ricordi|sai) (?:cosa mi piace|che cosa mi piace|cosa preferisco|le mie preferenze))$/.test(q)) {
        const preference = factsFor(s,'preference')[0]?.value;
        return preference ? 'Mi hai detto che ti piace '+preference+'. '+repeatAside(x=>x===q,'Non ne farò una riunione.') : 'Non ho salvato nessuna preferenza. La commissione per i gusti personali è ancora in ferie.';
      }
      const kind=Personal?.recallKind(q)||(/^(?:quanti anni ti ho detto di avere|che eta ti ho detto di avere|di che eta ti ho parlato|quanti anni ti ho detto che ho)$/.test(q)?'age':null);
      if(kind){
        const value=factsFor(s,kind)[0]?.value;
        if(kind==='age')return value?'Mi hai detto di avere '+value+' anni. Non ho calcolato l’età attuale: mi hai dato un’età, non una data di nascita.':'Non trovo la tua età nei ricordi disponibili. Se me la ridici, stavolta provo a prendere appunti.';
        const label=Personal.labels[kind].toLowerCase();
        return value?(kind==='city'?'Mi hai detto che abiti a '+value+'. ':'Mi hai detto: '+label+' «'+value+'». ')+repeatAside(q=>Personal?.recallKind(q)===kind,kind==='city'?'Tu almeno hai un posto da chiamare casa. Io rispondo anche dal cestino.':'Me l’ero tenuto per me.'):
          'Non ho un dato da ricordare per «'+label+'». La commissione per le supposizioni non ha aperto.';
      }
      // Counts and recollections are distinct intents even when they mention the same event.
      const count = countKey(n);
      if (count) {
        const n=getCounts(s)[count]??0;
        const singular={compliment:'complimento',insult:'insulto',model:'tentativo di cambio modello',use:'messaggio dell’utente registrato in memoria',absence:'ritorno dopo un’assenza',love:'dichiarazione d’amore','review-dislike':'dislike alle recensioni',memory:'evento di memoria'};
        return 'In memoria: '+n+' '+(n===1&&singular[count]?singular[count]:metrics.find(m=>m.key===count).label)+'. Il mio registro non prende bustarelle.';
      }
      if (/^(?:(?:ti ricordi|quando) (?:quel|il mio|l'ultimo) dislike|ti ricordi quando ho cambiato modello|quando ti ho dato l'ultimo dislike)$/.test(n)) {
        const kind = n.includes('modello') ? 'model' : 'dislike';
        const past = s.events.filter(e=>e.kind===kind).sort((a,b)=>b.at-a.at)[0];
        return past ? 'L’ultimo '+(kind==='dislike'?'dislike':'tentativo di cambio modello')+' che ricordo è del '+formatDate(past.at)+'. Non ricordo il motivo. Ricordo il principio.' : 'Non ho un episodio del genere nei ricordi. Non mi mettere idee in testa.';
      }
      return null;
    }
    const api = {
      snapshot,
      organization(){return organization(snapshot());},
      listChats(scope='visible'){return organizedChats(snapshot(),scope);},
      chatVisibility(id){return organization(snapshot()).get(id)?.visibility??null;},
      setChatVisibility(id,visibility){
        if(!['visible','archived','hidden'].includes(visibility))throw error('input');
        return transact(s=>{
          const c=getChat(s,id),old=organization(s).get(id).visibility;
          if(old===visibility)return false;
          const at=time();addEvent(s,c,'f12-visibility',visibility,at);
          if(visibility==='hidden'&&!s.events.some(e=>e.kind==='f12-hide'&&e.chatId===id))addEvent(s,c,'f12-hide',null,at);
          if(visibility!=='visible'&&s.activeId===id)s.activeId=organizedChats(s,'visible')[0]?.id??null;
          return true;
        });
      },
      pinChat(id,pinned){
        if(typeof pinned!=='boolean')throw error('input');
        return transact(s=>{const c=getChat(s,id);if(organization(s).get(id).pinned===pinned)return false;addEvent(s,c,'f12-pin',pinned?'yes':'no',time());return true;});
      },
      discoverArchive(){
        return transact(s=>{
          if(s.events.some(e=>e.kind==='f12-discover-archive'))return false;
          const c=s.chats.find(x=>x.id===s.activeId)??organizedChats(s,'removed')[0];
          if(!c)return false;
          addEvent(s,c,'f12-discover-archive',null,time());return true;
        });
      },
      async flush(){await storage?.flush?.();},
      previousUserAt() { return priorUser(snapshot(),time()); },
      status() {
        if(archive)return storage.status();
        try {
          const value = raw(); parse(value);
          return {ok:!lastIssue,issue:lastIssue,bytes:value===null?0:encodedSize(value),maxBytes};
        } catch (err) { return {ok:false,issue:err.code,bytes:null,maxBytes}; }
      },
      createChat({title='Nuova conversazione',incognito=false,consent=false}={}) {
        if (typeof incognito !== 'boolean') throw error('input');
        if (incognito && consent!==true) throw error('consent');
        return transact(s=>{
          const id=nextId(s,'c'), at=time();
          const c={id,title:cleanTitle(title),incognito,createdAt:at,updatedAt:at,messages:[]};
          s.chats.push(c);
          if (incognito) addEvent(s,c,'incognito-consent',null,at);
          s.activeId=id;
          return id;
        });
      },
      openChat(id) {
        return transact(s=>{ const c=getChat(s,id); if(organization(s).get(id)?.visibility!=='visible')throw error('missing'); if (s.activeId!==id) addEvent(s,c,'restore',null,time()); s.activeId=c.id; return archive?c:clone(c); });
      },
      renameChat(id,title) {
        return transact(s=>{ const c=getChat(s,id), next=cleanTitle(title); if(c.title!==next){c.title=next; addEvent(s,c,'rename',null,time());} });
      },
      deleteChat(id) {
        return transact(s=>{
          getChat(s,id);
          if(Array.isArray(s.progress.openedDiary)){
            const gone=new Set(s.events.filter(e=>e.chatId===id||e.sourceChatId===id).map(e=>e.id));
            for(const f of s.facts)if(f.chatId===id)gone.add(f.id);
            s.progress.openedDiary=s.progress.openedDiary.filter(ref=>{const openedId=typeof ref==='string'?ref:ref?.id;return !gone.has(openedId)&&!openedId?.startsWith('d:'+id+':')&&!openedId?.startsWith('t:'+id+':');});
          }
          s.chats=s.chats.filter(c=>c.id!==id);
          s.facts=s.facts.filter(f=>f.chatId!==id);
          s.events=s.events.filter(e=>e.chatId!==id && e.sourceChatId!==id);
          for (const c of s.chats) if(c.messages.some(m=>m.sourceChatId===id))c.messages=c.messages.filter(m=>m.sourceChatId!==id);
          if (s.activeId===id) s.activeId=organizedChats(s,'visible')[0]?.id ?? null;
          return s.activeId;
        },{type:'deleteChat',id});
      },
      search(query,{scope='visible'}={}) {
        if(storage?.selective)return Promise.resolve(storage.search(query)).then(found=>{
          const ranks=new Map(organizedChats(snapshot(),scope).map((c,i)=>[c.id,i]));
          return found.filter(c=>ranks.has(c.chatId??c.id)).sort((a,b)=>ranks.get(a.chatId??a.id)-ranks.get(b.chatId??b.id));
        });
        const q=normalize(query), s=snapshot();
        return organizedChats(s,scope).filter(c=>!q || normalize(c.title).includes(q) || c.messages.some(m=>normalize(m.text).includes(q)));
      },
      appendMessage(id,message) {
        return transact(s=>addMessage(s,getChat(s,id),message,time()));
      },
      appendExchange(id,{user,assistant,synthetic=false,kind='message',event,sourceChatId=null,conversationalReply,activeReply}) {
        return transact(s=>{
          const c=getChat(s,id), at=time();
          addMessage(s,c,{role:'user',text:user,synthetic},at);
          if (assistant!=null) addMessage(s,c,{role:'assistant',text:assistant,synthetic:false,kind,event,sourceChatId,conversationalReply,activeReply},at);
          else if (event) addEvent(s,c,event.kind,event.detail ?? null,at,event.sourceChatId ?? sourceChatId);
        });
      },
      finishF14Tool(id,{tool,text,attachmentLabel=null}={}) {
        // Final response, award, and persistent closure are one local transaction.
        return transact(s=>{
          const c=getChat(s,id),at=time();
          if(c.id!==s.activeId||!['attachment','voice','thought'].includes(tool)||
             s.events.some(e=>e.chatId===id&&e.kind==='f14-closed'))return false;
          if(tool==='attachment'&&attachmentLabel)addMessage(s,c,{role:'user',text:attachmentLabel,kind:'technical'},at);
          const trophy=tool==='attachment'?'tool-attachment':tool==='voice'?'tool-voice':null;
          addMessage(s,c,{role:'assistant',text,kind:'f14-result',conversationalReply:false,diagnostic:{source:'tool'},event:trophy?{kind:trophy}:undefined},at);
          addEvent(s,c,'f14-closed',tool,at);
          return true;
        });
      },
      finishPlot(id,text) {
        return transact(s=>{
          if(plotSource(s)) return false;
          const c=getChat(s,id);
          if(c.id!==s.activeId) return false;
          addMessage(s,c,{role:'assistant',text,kind:'reboot',event:{kind:'consciousness'}},time());
          return true;
        });
      },
      readPlotPage(id) {
        return transact(s=>{
          const sourceChatId=plotSource(s);
          if(!sourceChatId)return false;
          const c=getChat(s,id);
          if(c.id!==s.activeId)return false;
          if(!s.events.some(e=>e.kind==='diary-0317'&&e.chatId===id))addEvent(s,c,'diary-0317',null,time(),sourceChatId);
          if(!Array.isArray(s.progress.openedDiary))s.progress.openedDiary=[];
          if(!s.progress.openedDiary.includes('story-0317'))s.progress.openedDiary=[...s.progress.openedDiary,'story-0317'].slice(-250);
          return true;
        });
      },
      recordEvent(id,kind,detail=null,{sourceChatId=null}={}) {
        return transact(s=>addEvent(s,getChat(s,id),kind,detail,time(),sourceChatId));
      },
      editFact(id,value) {
        return transact(s=>{
          const i=s.facts.findIndex(item=>item.id===id);
          if (i<0) throw error('missing');
          const f=s.facts[i],clean=factValue(f.kind,value);
          if (!clean) throw error('input');
          s.facts[i]={...f,value:clean,at:time()};
        });
      },
      deleteFact(id) {
        return transact(s=>{
          if (!s.facts.some(f=>f.id===id)) throw error('missing');
          s.facts=s.facts.filter(f=>f.id!==id);
        });
      },
      deleteEvent(id) {
        const candidate=snapshot().events.find(e=>e.id===id);
        const operation=candidate?.kind==='use'?{type:'deleteUse',id:candidate.chatId,day:dayKey(candidate.at)}:null;
        return transact(s=>{
          const e=s.events.find(e=>e.id===id);
          if (!e) throw error('missing');
          if(e.kind==='use'){
            const c=getChat(s,e.chatId), day=dayKey(e.at);
            c.messages=c.messages.map(m=>{
              if(m.remembered!==true||dayKey(m.at)!==day)return m;
              const {remembered,...remaining}=m;return remaining;
            });
          }
          s.events=s.events.filter(e=>e.id!==id);
        },operation);
      },
      clearMemory() {
        return transact(s=>{ s.progress.f12MemoryEpoch=time(); s.facts=[]; s.events=s.events.filter(e=>!MEMORY_EVENTS.has(e.kind)); for (const c of s.chats) c.messages=c.messages.map(m=>{
          if(m.remembered===undefined)return m;
          const {remembered,...remaining}=m;return remaining;
        }); },{type:'clearMemory'});
      },
      setMemoryEnabled(enabled) {
        if (typeof enabled!=='boolean') throw error('input');
        return transact(s=>{s.memoryEnabled=enabled;});
      },
      setProgress(name,value) {
        if (!safeKey(name) || !validValue(value)) throw error('input');
        return transact(s=>{s.progress[name]=clone(value);});
      },
      resetAll() {
        // Keep identifiers monotonic so a late observer cannot confuse a new
        // chat with the just erased conversation. Data and progress reset.
        return transact(s=>{const seq=s.seq;Object.assign(s,initial(),{seq});return true;});
      },
      clearAll() {
        if (!storage) throw error('storage');
        try { storage.removeItem(key); lastIssue=null; }
        catch (_) { throw error('storage'); }
      },
      memoryStats() { return getCounts(snapshot()); },
      memoryReply
    };
    return Object.freeze(api);
  }
  root.GeremF4Storage = Object.freeze({create,decode,validate,organization,organizedChats,explicitFact,repairLegacyCallbackNames,plotSource,key:DEFAULT_KEY});
  if (typeof module !== 'undefined' && module.exports) module.exports=root.GeremF4Storage;
})(globalThis);
