"use strict";
(function(g){
  // Small speech-act rules. Match syntax, not the mere mention of a topic.
  // Never run an action or modify a profile. Conversation facts have user provenance.
  const norm=s=>String(s??'').normalize('NFD').replace(/\p{M}+/gu,'').toLowerCase().replace(/[^\p{L}\p{N}]+/gu,' ').trim();
  const native=s=>String(s??'').normalize('NFC').replace(/[’]/g,"'").replace(/\s+/gu,' ').trim();
  const out=(mode,...lines)=>({mode,lines});
  const rot=(mode,pool,...lines)=>({mode,pool,lines});
  const skip=/[«»“”"\p{C}]/u;
  const intro=/^(?:(?:ah|ehi|senti(?: te)?|ciao|geremia|scusa|dimmi|per favore|a proposito|comunque|per inciso|ma),?\s+){0,3}/i;
  const pastMove=/^(?:(?:un tempo|una volta|prima|tempo addietro|fino a poco fa|fino a poco tempo fa)\s+)?(?:io\s+)?(?:abitavo|vivevo|risiedevo|stavo di casa)\s+(?:a|in)\s+(.+?)\s*(?:[,;]\s*|\s+(?:ma\s+)?)(?:adesso|ora|oggi)\s+(?:mi trovi|(?:io\s+)?(?:abito|vivo|risiedo|sto di casa))\s+(?:a|in)\s+(.+?)[.!]?$/iu;
  const live=/^(?:(?:ora|adesso)\s+)?(?:io\s+)?(?:abito|vivo|risiedo|sto di casa)\s+(?:a|in)\s+(.+?)[.!]?$/iu;
  const temporary=/^(?:ora|adesso|al momento|in questo momento|questa settimana|in questi giorni|per qualche giorno)\s+(?:sto|mi trovo|sono)\s+(?:a|in)\s+(.+?)[.!]?$/iu;
  const person=/\p{Lu}[\p{L}'-]{1,27}/u;
  const stopName=/\b(?:domani|oggi|stamani|forse|poi|mentre|davvero|oppure|perche|ma|e|non|o|secondo|adesso|pure|subito)\b/;
  function captured(s,{place=false}={}){
    s=native(s).replace(/[.!]$/,'');const words=s.split(' '), n=norm(s);
    if(!n||s.length>75||/[;,:?0-9]/u.test(s)||stopName.test(n)||words.length>(place?7:3))return null;
    return words.every((word,i)=>new RegExp('^'+person.source+'$','u').test(word)||(place&&i>0&&/^(?:a|in|di|del|della|delle|sul|sopra|sotto|al|alla)$/i.test(word)))?s:null;
  }
  function residence(raw){
    const text=native(raw).replace(intro,'').replace(/^(?:rettifico|anzi|correggo)(?:[:,])?\s+/i,'');
    if(text.includes('?')||skip.test(text))return null;
    const move=text.match(pastMove);
    if(move){const previous=captured(move[1],{place:true}),current=captured(move[2],{place:true});return previous&&current?{previous,current}:null;}
    const currentText=text.match(live),temporaryText=text.match(temporary);
    const current=captured(currentText?.[1],{place:true}),present=captured(temporaryText?.[1],{place:true});
    return current?{current}:present?{present}:null;
  }
  const numbers='-?(?:[0-9]{1,8}(?:[.,][0-9]{1,4})?|zero|un[oa]?|due|tre|quattro|cinque|sei|sette|otto|nove|dieci|undici|dodici|tredici|quattordici|quindici|sedici|diciassette|diciotto|diciannove|venti|trenta|quaranta|cinquanta|sessanta|cento)';
  const namedUnits='second[oi]|minut[oi]|or[ae]|giorn[oi]|millimetr[oi]|centimetr[oi]|metr[oi]|chilometr[oi]|milligramm[oi]|gramm[oi]|chilogramm[oi]|millilitr[oi]|litr[oi]';
  const unitRE=new RegExp('^(?:quant[ie]|quante) ('+namedUnits+') (?:ci sono (?:in|da|con) |(?:fanno|vengono|ottengo) (?:(?:in|da|con) )?)('+numbers+') ('+namedUnits+')(?: (?:esatt[ie]|esatte|precis[ie]|precise|in tutto))?$','i');
  const opRE=new RegExp('^(?:(?:se )?(?:parti|parto|partiamo|inizia|comincia) (?:da|con)) ('+numbers+')\\s*,? (?:(?:e |poi )(?:ci )?|ci |a cui )?(somm[io]|sommiamo|aggiung[io]|aggiungiamo|togli|tolgo|togliamo|sottrai|sottraggo|sottraiamo|moltiplichi per|dividi per) ('+numbers+')(?: e basta)?(?:[,:]? (?:quanto fa|quanto viene|quanto ottengo|che risultato (?:fa|viene|ottengo)|a quanto arrivi|a quanto arrivo|a quanto arriviamo))?\\??$','i');
  const subtractRE=new RegExp("^(?:(?:allora|poi|e) )?(?:(?:ne |me ne )?(?:puoi|potresti|sapresti) (?:togliere|sottrarre|levare)|(?:ne |me ne )?(?:togli|sottrai|leva)) ("+numbers+")\\s*,? (?:da quello che (?:hai|abbiamo) (?:appena )?(?:ottenuto|calcolato|trovato)|(?:dal|dall['’]ultimo) (?:totale|risultato)|dalla cifra (?:appena )?(?:trovata|calcolata))\\??$",'i');
  function mathInput(raw){
    if(typeof raw!=='string'||raw.length>200||skip.test(raw))return raw;
    const t=native(raw).replace(intro,'').replace(/[.!?]$/,'');
    // Keep decimal punctuation and a possible leading negative sign.
    const normalized=t.normalize('NFD').replace(/\p{M}+/gu,'').toLowerCase();
    const directUnits=normalized.match(new RegExp('^(?:quant[ie]|quante|quanto)(?: sono| e| fanno| vengono| ottengo) ('+numbers+') ('+namedUnits+') (?:in|a) ('+namedUnits+')(?: (?:esatt[ie]|esatte|precis[ie]|precise|in tutto))?$','i'));
    if(directUnits)return 'converti '+directUnits[1]+' '+directUnits[2]+' in '+directUnits[3];
    const conversion=normalized.match(unitRE);
    if(conversion)return 'converti '+conversion[2]+' '+conversion[3]+' in '+conversion[1];
    const op=normalized.match(opRE);
    if(op){
      const sign=/^(?:somm|aggiung)/.test(op[2])?'+':/^(?:togl|sottr)/.test(op[2])?'-':/^molt/.test(op[2])?'*':'/';
      return 'quanto fa '+op[1]+' '+sign+' '+op[3];
    }
    const sub=normalized.match(subtractRE);
    if(sub)return 'togli '+sub[1]+' dal risultato';
    return raw;
  }
  const switches=/^(?:(?:va bene|ok|bene|allora) )?(?:cambio aria|cambiamo (?:tema|argomento|discorso)|cambio (?:di )?(?:tema|argomento|discorso)|passiamo (?:ad altro|a un altro (?:tema|argomento)|oltre)|andiamo oltre)(?: (?:il tema|l argomento|la cosa|questa parte|il discorso) di prima (?:e chius[oa]|e finit[oa]|e risolt[oa]))?$/;
  const stops=/^(?:(?:ok|bene|va bene|allora) )?(?:fermiamoci(?: qui)?|fermiamo (?:qui|questa storia|questa cosa|il discorso|la conversazione)|lasciamo(?: stare| perdere| qui)|basta cosi|chiudiamola qui|finisce qui)(?: (?:grazie|per ora))?$/;
  function control(raw){
    const t=norm(raw);return switches.test(t)?'switch':stops.test(t)?'cancel':null;
  }
  const formats=Object.freeze({
    svg:'SVG, per ingrandire la grafica senza sgranarla',
    png:'PNG, come immagine',
    jpeg:'JPEG, come immagine compressa',
    jpg:'JPEG, come immagine compressa',
    csv:'CSV, con intestazioni e righe di dati',
    html:'HTML, apribile nel browser'
  });
  const petType='gatt[oa]|can[ei]|cagnolin[oa]|conigli[oa]|cricet[oa]|pappagall[oa]|animal[ei]|cavall[oa]|tartarug[ah]';
  function factRow(row,{question=false}={}){
    if(!row||row.synthetic||row.redacted||!row.text?.trim())return '';
    const raw=native(row.raw??row.query);
    return raw.length<=350&&!skip.test(raw)&&(question||!/\?/.test(raw))?raw:'';
  }
  function namedPets(rows){
    const values=new Map();
    for(const row of rows.slice(-50)){
      const raw=factRow(row).replace(intro,'');
      if(!raw)continue;
      const animalField=new RegExp('(?:il mio|la mia) ('+petType+')');
      const invalidation=norm(raw);
      const invalid=invalidation.match(animalField);
      if(invalid&&/\b(?:non si chiama|non si chiamava|non ho detto|rettifico|era uno scherzo|ho scherzato|si chiamava)\b/.test(invalidation)){
        for(const [key,value] of values)if(value.species.slice(0,-1)===invalid[1].slice(0,-1))values.delete(key);
        if(/\b(?:non si chiama|non si chiamava|non ho detto|era uno scherzo|ho scherzato|si chiamava)\b/.test(invalidation))continue;
      }
      const direct=raw.replace(/^(?:no|anzi|rettifico|correggo)[, ]+/i,'').match(new RegExp('^(?:il mio|la mia) ('+petType+') (?:si chiama) (.+?)[.!]?$','iu'));
      const inverted=raw.match(new RegExp("^(?:.+?\\s+e\\s+)?("+person.source+")\\s+(?:è |e |è il |e il )?(?:il )?nome (?:del mio|della mia) ("+petType+")[.!]?$",'u'));
      const named=direct?captured(direct[2]):inverted?captured(inverted[1]):null;
      if(named){const species=norm(direct?.[1]??inverted[2]);values.set(norm(named),{named,species});}
    }
    return [...values.values()];
  }
  function denyName(t){
    return /^(?:(?:no|guarda|per la cronaca) )?(?:non ho (?:mai )?(?:detto|scritto|affermato)(?: mica)? che (?:mi chiamo|il mio nome e)|mica ho detto che (?:mi chiamo|il mio nome e)|non mi chiamo(?: mica)?) ([\p{L}]+(?: [\p{L}]+){0,2})$/u.test(t);
  }
  function externalConfirmation(raw){
    if(typeof raw!=='string'||raw.length>350||skip.test(raw))return false;
    const t=norm(native(raw).replace(intro,''));
    if(/\b(?:gemma|cloudflare|worker|provider|server|fornitore|dati personali|mandato avanti|inviato un (?:comando|disegno) qui|chiamato (?:la|una) funzione|chiamat[oa] (?:il |la |mio |mia |tuo |tua )*(?:cane|gatto|animale|cucciol[oa]))\b/.test(t))return false;
    return /^(?:(?:ma|e|quindi|allora|sul serio|per davvero|davvero) )*(?:(?:l )?hai (?:gia |poi |davvero |effettivamente )?(?:inviat[oa]|spedit[oa]|mandat[oa]|inoltrat[oa]|telefonato|chiamat[oa]|contattat[oa])|hai scritto a|e stato (?:davvero )?(?:spedito|inviato|inoltrato))(?: .{0,100})?$/.test(t);
  }
  function pauseConfirmation(raw){
    if(typeof raw!=='string'||raw.length>350||skip.test(raw))return false;
    const t=norm(native(raw).replace(intro,''));
    return /\b(?:non|mica) (?:(?:lo|la|li|le) (?:preparare|fare|creare|avviare)|preparar(?:lo|la|li|le)|far(?:lo|la|li|le)|crea(?:re|rlo|rla)|procedere|partire|avviare)(?: (?:ora|adesso|subito|ancora))?\b.*\b(?:prima|per ora|solo) (?:dimmi|spiegami|fammi capire|voglio sapere) (?:se|cosa|che cosa) (?:hai capito|hai inteso|intendi fare)/.test(t);
  }
  function advise(raw,recent=[],{synthetic=false,suppressed=false,foreign=false,image=false,search=false,recall=false,structured=false,tool=false}={}){
    if(synthetic||foreign||image||search||tool||typeof raw!=='string'||raw.length>350||skip.test(raw))return null;
    const input=native(raw).replace(intro,''),t=norm(input), rows=Array.isArray(recent)?recent:[];
    const ctrl=control(input);
    if(ctrl==='switch')return out(ctrl,'Va bene, passiamo ad altro. Quello di prima non deve fare il discorso d’addio.','Altro argomento. Una decisione che approvo senza convocare nessuno.');
    if(ctrl==='cancel')return out(ctrl,'Ci fermiamo qui. Su questo posso garantire che non faccio gli straordinari.','D’accordo, non proseguo. Finalmente un lavoro da non rifare.');
    if(/^(?:(?:ok|allora|bene) )?(?:buona (?:serata|notte|giornata|continuazione)|a (?:presto|domani)|ci (?:vediamo|sentiamo)(?: (?:dopo|domani|piu tardi))?)(?: (?:allora|anche a te|geremia|grazie))?$/.test(t))
      return out('farewell','A presto. Mi ritiro a coltivare il mio talento nel non fare niente.','Ciao. Finalmente una cosa su cui siamo d’accordo.');
    if(externalConfirmation(raw))
      return rot('external','external-none',"No, non ho inviato messaggi a persone né contattato nessuno per conto tuo. GeremIA non spedisce messaggi ai tuoi contatti.","Non è partito nessun messaggio a un destinatario. Le bozze restano qui.");
    if(/^(?:(?:ma|e|quindi) )?hai chiamat[oa] (?:il |la |mio |mia |tuo |tua )*(?:cane|gatto|animale|cucciol[oa]) [a-z]+(?: [a-z]+)?$/.test(t))
      return out('relationship','Non scelgo io il nome dei tuoi animali. Se vuoi che lo ricordi, dimmi come si chiama.');
    if(denyName(t))return rot('denial','deny-own-name','Va bene, quello non è il tuo nome. Non te ne appioppo un altro per sport.','Ho capito: quello non è il tuo nome. Mica sono l’anagrafe.');
    const third=input.match(new RegExp('^('+person.source+'(?: '+person.source+')?) (?:ha cambiato|ha traslocato in un.altra) (?:città|citta|casa)(?:\\s*[,;]\\s*|\\s+)(?:non io|mica io|io no)[.!]?$','u'));
    if(third&&captured(third[1]))return out('correction','Il cambio riguarda '+third[1]+', non te. Un trasloco alla volta mi sembra ragionevole.','Parli di '+third[1]+', non di casa tua. Sul resto non faccio ipotesi.');
    if(/\b(?:non|mica) (?:una ricerca|fare una ricerca|cercare)\b/.test(t)&&/\b(?:calcol\w*|cont[oi])\b/.test(t))
      return rot('correction','correct-math-not-search','Un calcolo, non una ricerca. Se manca un numero, scrivimi solo quello: per il resto basta la calcolatrice.','Non faccio ricerche. Se vuoi che riprenda il conto, indicami l’operazione o il valore da usare.');
    if(pauseConfirmation(raw))
      return rot('pause','pause-before-action','Non lo preparo. Vuoi prima concordare cosa devo fare. Se cambia il risultato che cerchi, dimmi solo quello.','Per ora sto fermo: prima chiarisco la richiesta, poi decidi tu se procedere.');
    const f=t.match(/^(?:(?:no|anzi|io) )?(?:dicevo|intendevo|lo volevo|la volevo|mi serve|mi serviva|meglio) (?:in|come|nel formato) (svg|png|jpe?g|csv|html)(?: (?:riferit[oa]|relativ[oa]) a .+| per .+)?$/);
    if(f)return out('format','Parli dello stesso lavoro, ma in '+formats[f[1]]+'. Non lo rifaccio automaticamente.','Formato richiesto: '+f[1].toUpperCase()+'. Dimmi se vuoi applicarlo adesso, senza rifare il resto.');
    if(/^(?:(?:e|ma|allora) )?(?:(?:mi |me la |me lo )?spieghi(?:mi)? (?:questa|quella|la) (?:scelta|decisione)(?: senza (?:rifare|ricominciare|ripetere)(?: tutto| da capo)?)?|(?:a cosa|a che cosa) ti riferisci quando dici (?:di )?(?:partire|cominciare|iniziare) (?:da|con) (?:quello|questo|quella|questa))$/.test(t))
      return rot('clarification','clarify-explanation',"Non rifaccio niente. Quale passaggio della mia risposta vuoi che chiarisca? Risparmiamoci il bis.","Vuoi una spiegazione, non un’altra esecuzione. Indicami il punto esatto.");
    if(/^(?:ma |no )?(?:dico|dicevo|intendevo|parlo) (?:per|di|del|della|degli|delle|riguardo|a proposito).+ (?:non in generale|non di tutto|mica di tutto)$/.test(t))
      return rot('correction','correct-specific','Intendi quel caso concreto, non la regola generale. Quale aspetto ti interessa?','Restiamo sul caso specifico. Dimmi quale decisione devi prendere; la teoria può aspettare.');
    if(suppressed||structured)return null;
    // A restart uses the number actually supplied as the starting operand.
    // Halving hours refers to the source quantity, not an earlier unrelated total.
    const fromStart=/^(?:(?:no|anzi|allora) )?(?:(?:ri)?parti|torna|riprendiamo) (?:invece )?(?:dal (?:numero|valore) (?:che ti avevo dato|che ti ho dato|di partenza|iniziale)|dalla (?:base|cifra) (?:iniziale|di partenza))(?: prima (?:della somma|di sommare|del calcolo|dell operazione))?$/;
    const halfHours=/^(?:(?:e|ma|allora) )?(?:se )?(?:di ore ne (?:contassi|conto|mettessi) la meta|(?:contassi|conto|usassi|metto) la meta delle ore|(?:faccio|prendo|calcolo|usiamo) meta delle ore)(?: di prima)?$/;
    if(fromStart.test(t)||halfHours.test(t)){
      const starting=fromStart.test(t);
      const scoped=[];
      for(let i=rows.length-1;i>=Math.max(0,rows.length-10);i--){
        const r=rows[i], original=factRow(r,{question:true});
        if(control(original)==='switch'||control(original)==='cancel'||(r.change&&!r.corrected))break;
        if(original)scoped.push(original);
      }
      if(starting){
        for(const row of scoped){
          const c=mathInput(row);
          const op=(c!==row?c:row).match(new RegExp('^quanto fa ('+numbers+') [+-/*] '+numbers+'[?]?$','i'));
          if(op)return out('math','Il valore di partenza era '+op[1]+'. Riparto da lì, senza riapplicare il conto.');
        }
        return out('clarification','Non trovo un valore iniziale confermato in questo discorso. Da quale numero riparto?');
      }
      for(const row of scoped){
        const c=mathInput(row).match(/^converti (\d{1,8}) or[ae] in (minut[oi]|second[oi])$/i);
        if(c){
          const count=Number(c[1])*0.5;
          const factor=/^minut/i.test(c[2])?60:3600;
          return out('math','La metà di '+c[1]+' '+(c[1]==='1'?'ora':'ore')+' è '+String(count).replace('.',',')+' '+(count===1?'ora':'ore')+': '+count*factor+' '+(/minut/i.test(c[2])?'minuti':'secondi')+'.');
        }
      }
      return out('clarification','Di quante ore stiamo prendendo la metà? Mi manca il valore di partenza.');
    }
    const where=/^(?:(?:e|ma|allora) )?(?:(?:come si chiama|qual e) (?:il posto|la citta) dove (?:vivo|abito|sto)(?: (?:ora|adesso))?|come (?:ti |t )?(?:avevo|ho) detto che si chiama (?:il posto|la citta) dove (?:sto|vivo|abito)(?: (?:ora|adesso))?|ti ricordi (?:dove|in quale citta) (?:vivo|abito|sto di casa))$/.test(t);
    if(where){
      let known=null;
      for(const row of rows.slice(-50).reverse()){
        const claim=factRow(row).replace(/^(?:no|anzi|rettifico|correggo)[, ]+/i,'');
        if(!claim)continue;
        if(/\b(?:non (?:abito|vivo|risiedo)|non ho (?:mai )?detto (?:che )?(?:abito|vivo|risiedo)|ho scherzato (?:sulla residenza|su dove abito))\b/.test(norm(claim)))break;
        known=residence(claim);
        if(known)break;
      }
      return known?.current?out('local-memory','In questa chat mi hai detto che vivi a '+known.current+'.') :
       known?.present?out('clarification','Mi hai detto che adesso sei a '+known.present+'. Non so se ci abiti.') :
       out('clarification','Non ho un luogo di residenza confermato in questa chat. Come si chiama?');
    }
    const whereNow=residence(input);
    if(whereNow?.previous)return out('residence','Prima abitavi a '+whereNow.previous+'; ora vivi a '+whereNow.current+'. Non scambio il trasloco per un viaggio di andata e ritorno.');
    const pet=t.match(new RegExp('^(?:(?:e|ma|allora) )?(?:(?:che nome|quale nome) (?:ti |t )?(?:avevo|ho) (?:dato|detto) per (?:il mio|la mia)|come (?:si chiama|avevo detto che si chiama) (?:il mio|la mia)) ('+petType+')$','i'));
    if(pet){
      const match=namedPets(rows).filter(x=>/^animal/.test(pet[1])||x.species.slice(0,-1)===pet[1].slice(0,-1));
      return match.length===1?out('local-memory','In questa chat mi hai detto che si chiama '+match[0].named+'.') :
       out('clarification',match.length?'Di quale animale parli? Me ne hai nominato più di uno.':'In questa chat non trovo un nome confermato per quell’animale. Come si chiama?');
    }
    const explicitPet=namedPets([{raw:input,text:'utente'}]);
    if(explicitPet.length&&/\b(?:vicino|vicina|fratello|sorella|collega)\b/.test(t))
      return out('relationship',explicitPet[0].named+' è il nome dell’animale, non della persona che hai citato. Stavolta non scambio i ruoli.');
    if(recall)return null;
    if(/\b(?:mastich\w*|te la cav\w*|sei pratico|sei capace|hai pratica|ne sai)\b.*\b(?:programmazion\w*|programmare|codice|scrivere programmi)\b/.test(t)&&!/\b(?:crea\w*|prepara\w*|scrivimi|generami|non|mica)\b/.test(t))
      return rot('capability','coding-capability',"Sì, so programmare. Dimmi cosa deve fare, prima che mi passi la voglia.","So programmare. Non garantisco che ti piaccia quello che consegno.");
    const advice=/\b(?:consigli\w*|suggeriment\w*|come mi conviene|come posso organizzar\w*|che mi consigli|da dove inizio)\b/.test(t);
    if(advice){
      if(/\b(?:spese|ricevut[ae]|scontrin[oi]|not[ae] spese)\b/.test(t))
        return out('advice','Parti da data, voce, categoria e importo. Collega ogni ricevuta alla riga corrispondente; a fine settimana controlli il totale senza frugare in tutta la borsa.','Tieni tre cose insieme: data, motivo della spesa e importo. Il riferimento alla ricevuta viene dopo, ma prima che sparisca sotto il sedile.');
      if(/\b(?:guasti|interventi|malfunzionamenti)\b/.test(t)&&/\b(?:registr[oi]|sched[ae]|tabell[ae])\b/.test(t))
        return out('advice','Nel registro metti data, cosa si è rotto, urgenza e chi segue il guasto. Lascia una colonna «risolto»: anche i guasti meritano un finale.','Un registro funziona se lo compili in fretta: ora, problema, responsabile e stato. I romanzi magari dopo la riparazione.');
      if(/\b(?:checklist|lista|appunto|elenco)\b/.test(t)&&/\b(?:portare|valigia|bagagli)\b/.test(t))
        return out('advice','Fai una lista corta per categorie: indispensabili, da comprare, da mettere all’ultimo. Spunta quando l’oggetto entra in borsa, non quando ci pensi.');
      if(/\b(?:anagramm[ai]|parol[ae] intrecciat[ae])\b/.test(t))
        return out('advice','Per un anagramma scrivi le lettere una per una, separa vocali e consonanti e prova finali comuni. Così almeno non ricicli una lettera inesistente.');
    }
    return null;
  }
  g.GeremF6FComprehension=Object.freeze({advise,control,residence,mathInput,externalConfirmation,pauseConfirmation});
})(globalThis);
