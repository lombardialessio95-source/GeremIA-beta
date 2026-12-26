/* Short-lived offline context. Only enum keys, quantities and rule IDs survive
   a delivered turn. No user text, storage, network or model calls. */
(function(g){
 'use strict';
 const topics=[];
 function topic(id,subject,action,intro,...details){
  topics.push({id,subject,action,intro,details});
 }
 const next=/^(?:(?:e|ma|allora|quindi|ok|senti|invece) )*(?:poi|perche|come (?:faccio|lo faccio|procedo|la provo|lo provo|lo sistemo|faccio una prova|lo organizzo|le organizzo|lo controllo)|che (?:prova|controllo)(?: semplice)? posso fare|cosa (?:controllo|guardo|faccio)(?: prima| per primo)?|da dove (?:parto|comincio)|un esempio|altr[oa]|qualche idea|che (?:mi consigli|cosa segno)|e poi)$/;
 // A repeated character while typing is also evidence without the noun
 // "keyboard". Exclude deliberate requests to reproduce a letter or word.
 function duplicateInput(s){
  return /\b(?:letter[ae]|caratter[ei]|spazi[oi]|cifr[ae])\b/.test(s)&&
   /\b(?:due volte|doppi[oaie]|raddopp\w*|si ripet\w*|duplicat\w*)\b/.test(s)&&
   /\b(?:digito|digitando|mentre scrivo|quando scrivo|al pc|al computer|prem[oie]|battendo|battitura)\b/.test(s)&&
   !/\b(?:scrivimi|ripeti|copia|manda\w*|invi\w*|voglio scrivere|devo scrivere|come scrivo|come si scrive|lettera di|lettera per|mail|alfabeto)\b/.test(s);
 }
 topic('keyboard',/\b(?:tastier[ae]|tasti|tasto)\b/,/\b(?:dopp\w*|raddopp\w*|ripet\w*|due (?:lettere|volte|caratteri)|duplic\w*)\b/,
  'Apri un editor vuoto e premi ogni tasto una volta. Quale fa gli straordinari senza autorizzazione?',
  [/\b(?:spazio|spaziatrice)\b/,'Scrivi «a b c» con un solo colpo sulla barra ogni volta. Controlla se tra le lettere compaiono due spazi.'],
  [/\b(?:programm\w*|app|software)\b/,'Prova la stessa sequenza in due app. Se raddoppia solo in una, comincia dalle sue impostazioni.'],
  [/\b(?:intermittenza|ogni tanto|non sempre|non e sempre|a volte)\b/,'Ripeti la stessa riga lentamente, poi a velocità normale. Segna quando compare il doppione. Io nego di avere un gemello.'],
  [/\b(?:un tasto|solo un|stesso tasto|solo il|solo la)\b/,'Alterna quel tasto con uno vicino. Se raddoppia sempre lo stesso, hai ristretto la lista dei sospetti.'],
  [/\b(?:cambiar\w*|sostitu\w*|prova|provo)\b/,'Prima di pensionarla, prova un’altra tastiera sullo stesso dispositivo, se ne hai una. Stesso testo, stessa app.'],
  [next,'Prova anche in un’altra app e confronta le due righe. Per una volta il copia e incolla è vietato.']);
 topic('leak',/\b(?:contenitor\w*|borracc\w*|portapranzo|schiscetta|bottiglia|lunch box)\b/,/\b(?:perd\w*|gocciol\w*|fuoriesce|esce l acqua|non tiene)\b/,
  'Controlla bordo, chiusura e guarnizione. Basta una briciola nel punto sbagliato e il pranzo diventa un acquerello.',
  [/\b(?:zaino|borsa|trasport\w*)\b/,'Finché perde, tienilo fuori dallo zaino. Il quaderno a quadretti non è un contorno.'],
  [/\b(?:guarnizione|chiusura|bordo|coperchio)\b/,'Guarda anche se il bordo è deformato e se la chiusura fa presa su tutti i lati.'],
  [/\b(?:acqua|fredd\w*|cald\w*|prova\w*|provo|test|verific\w*)\b/,'Poca acqua fredda, esterno asciutto. Inclinalo sul lavello e passa carta asciutta sul bordo per trovare la perdita.'],
  [next,'Metti poca acqua fredda e inclinalo sopra il lavello. La prima goccia ti indica dove controllare.']);
 topic('cable',/\b(?:cav[oi]|filo|auricolari|cuffie)\b/,/\b(?:annod\w*|grovigl\w*|attorcigl\w*|avvolg\w*|ingarbugli\w*)\b/,
  'Fai anelli larghi seguendo la curva naturale del cavo. Io lo chiamo metodo «domani non bestemmio».',
  [/\b(?:zaino|borsa|porto|uso spesso|custodia)\b/,'Tienilo in una tasca separata, già avvolto. Le chiavi sono bravissime a fare nodi durante il tragitto.'],
  [/\b(?:pieg\w*|rovin\w*|connettor\w*)\b/,'Lascia morbido il tratto vicino ai connettori. Se il cavo fa resistenza, allarga il giro.'],
  [/\b(?:fascett\w*|avvolg\w*|sistemo)\b/,'Ferma gli anelli con una fascetta morbida, senza strozzarli. Niente nodi, neanche decorativi.'],
  [next,'Avvolgilo largo e fermalo con una striscia di velcro. Ti ho appena restituito trenta secondi ogni mattina.']);
 topic('alerts',/\b(?:calendario|calendar|agenda)\b/,/\b(?:avvis\w*|notific\w*|promemoria)\b.*\b(?:non|sparit\w*|manc\w*)\b|\bnon\b.*\b(?:avvisi|notifiche|promemoria)\b/,
  'Apri un evento e verifica che abbia un avviso impostato. Il calendario è capace di sapere tutto e tacere. Lo ammiro.',
  [/\b(?:altr\w*|solo|permess\w*|abilitat\w*)\b/,'Controlla se il telefono consente le notifiche proprio all’app del calendario. Ogni app ha il suo piccolo ufficio permessi.'],
  [/\b(?:risparmio|batteria|energetico)\b/,'Verifica se il risparmio energetico limita il calendario in background. Per i passaggi precisi mi serve il modello.'],
  [/\b(?:resett\w*|ripristin\w*|prova|test)\b/,'Prima di azzerare alcunché, crea un evento fra dieci minuti con avviso cinque minuti prima. Poi blocca lo schermo.'],
  [next,'Controlla la modalità Non disturbare e l’account in cui hai creato l’evento. Io al primo controllo sarei già colpevole.']);
 topic('lamp',/\b(?:lampad\w*|luce|illuminazione)\b/,/\b(?:fredd\w*|kelvin|luce calda|tonalita)\b/,
  'Cerca una lampadina intorno ai 2700 K per una luce più calda. Così la scrivania smette di sembrare un interrogatorio.',
  [/\b(?:sera|notte|serale)\b/,'La sera prova una luce calda e orientala sul piano, lontano dagli occhi. Il riflettore lasciamolo alle mie dimissioni.'],
  [/\b(?:cambiar\w*|sostitu\w*|corpo lampada)\b/,'Se la lampadina è sostituibile, controlla attacco e compatibilità prima di cambiare l’intera lampada.'],
  [/\b(?:luminos\w*|lumen|quanta luce)\b/,'I lumen indicano quanta luce emette. Per mantenere la luminosità scegli lumen simili e meno kelvin.'],
  [/\b(?:confezion\w*|kelvin|etichetta|quanti k)\b/,'Sulla scatola cerca i kelvin. A 2700 K la luce è più calda che a 4000 K. Per la quantità guarda i lumen.'],
  [next,'Confronta i kelvin con quelli della lampadina attuale. Per scaldare il colore devi scendere. Sì, è controintuitivo.']);
 topic('speaking',/\b(?:parlar\w*|parlo|discors\w*|espor\w*)\b/,/\b(?:pubblico|platea|gruppo|persone|classe)\b/,
  'Prova l’apertura ad alta voce e registrala. Se ti sembra interminabile, pensa a chi non può premere pausa.',
  [/\b(?:veloce|velocemente|corro|fretta|accelero|rapido)\b/,'Segna una barra dopo ogni idea. Quando ci arrivi, fermati un secondo. La virgola non è un dosso da saltare.'],
  [/\b(?:minut\w*|tempo|secondi)\b/,'Cronometra una prova completa. Se sfori, taglia un esempio invece di parlare come le avvertenze in fondo agli spot.'],
  [/\b(?:registr\w*|prova|provare)\b/,'Registrati e riascolta senza leggere gli appunti. Segna il punto in cui perdi il filo e rifai solo quello.'],
  [next,'Prova davanti a una persona e chiedile cosa ricorda. «Sei stato bravo» non vale, lo dice anche mia madre.']);
 topic('slides',/\b(?:slide|diapositiv\w*|presentazione)\b/,/\b(?:prepar\w*|testo|leggibil\w*|parole|immagini|slide|diapositive)\b/,
  'Una sola idea per slide. Metti il punto nel titolo e sposta il resto nelle note. PowerPoint non ti paga a parola.',
  [/\b(?:foto|immagin\w*|grafic\w*)\b/,'Usa una foto grande che spieghi il punto. Se serve solo a riempire un buco, lascia il buco.'],
  [/\b(?:titolo|testo|parol\w*)\b/,'Tieni il titolo e una frase. Prova a dirti il resto a voce. Hai appena liberato una slide dalla prosa.'],
  [/\b(?:leggibil\w*|pagina|idea|caratter\w*)\b/,'Riduci la slide a un quarto dello schermo. Se devi strizzare gli occhi, taglia testo e ingrandisci i caratteri.']);
 topic('seat',/\b(?:treno|ferrov\w*|carrozza)\b/,/\b(?:posto|sedile|posti)\b.*\b(?:numero|assegnat\w*|prenotat\w*)\b|\bnon (?:trovo|vedo)\b.*\bposto\b/,
  'Cerca «carrozza» e «posto» nei dettagli del viaggio. Il numero del treno non è la tua poltrona.',
  [/\b(?:digital\w*|telefono|app|biglietto|pdf)\b/,'Apri il biglietto completo sul telefono e seleziona la tratta giusta. Nell’anteprima spesso c’è solo il codice.'],
  [/\b(?:manca|non c e|assente|senza posto)\b/,'Controlla se la tariffa prevede un posto assegnato. Se sì, chiedi al personale mostrando la prenotazione.'],
  [/\b(?:apert\w*|indicazion\w*|dove|cerco)\b/,'Espandi i dettagli del passeggero o apri il PDF della prenotazione e cerca «posto». Io cerco sempre quello fisso.']);
 topic('damage',/\b(?:pacco|pacco postale|spedizione|pacchetto)\b/,/\b(?:danneggiat\w*|rott[oa]|ammaccat\w*|spaccat\w*)\b/,
  'Fotografa il pacco intero, l’imballaggio e il danno da vicino. Stavolta il mio consiglio è di non buttare via niente.',
  [/\b(?:scatola|imballaggio|ammaccat\w*)\b/,'Fai una foto ampia della scatola e un dettaglio dell’ammaccatura, prima di spostare il contenuto se puoi.'],
  [/\b(?:conserv\w*|butt\w*|tener\w*)\b/,'Tieni insieme oggetto, scatola, protezioni e conferma dell’ordine. Anche il cartone ha un curriculum.'],
  [/\b(?:foto\w*|document\w*|segnal\w*)\b/,'Mostra sia il danno sia la posizione dell’oggetto nel pacco. Invia le foto al venditore attraverso il canale dell’ordine.']);
 topic('delivery',/\b(?:pacco|pacchetto|consegna)\b/,/\b(?:orari\w*|concord\w*|fasce|appuntamento|quando)\b/,
  'Proponi due fasce orarie per la consegna e lascia una terza opzione a chi riceve. Io sceglierei il giorno libero.',
  [/\b(?:scriv\w*|messaggio|chiedo|dico|formul\w*|fasce)\b/,'«Ciao! Per il pacco ti è più comodo la mattina o il pomeriggio? Se preferisci un altro orario, dimmi pure.»'],
  [/\b(?:lavor\w*|occupat\w*)\b/,'Chiedi quando è a casa prima di fissare la consegna. Eviti il classico appuntamento col citofono.'],
  [/\b(?:turn\w*|orari\w*|disponibil\w*)\b/,'«Quando ti farebbe comodo ricevere il pacco? Mi bastano un giorno e una fascia oraria.»']);
 topic('teacher',/\b(?:prof|professor\w*|docente|insegnante)\b/,/\b(?:spiegazion\w*|chiariment\w*|non ho capito|dubbio)\b/,
  'Indica al docente il passaggio che ti blocca e cosa hai provato. «Non ho capito» da solo copre troppi programmi scolastici.',
  [/\b(?:scriv\w*|mail|messaggio|chiedo|formul\w*)\b/,'«Buongiorno, potrei chiederle un chiarimento? Posso mostrarle dove mi blocco e verificare con lei il passaggio successivo?»'],
  [/\b(?:esercizio|problema|compito)\b/,'Scrivi il numero dell’esercizio e copia il primo passaggio che non ti torna. Risparmia al docente la caccia al tesoro.'],
  [/\b(?:studiat\w*|tentativ\w*|mostro|svolgimento)\b/,'Mostra il tentativo e chiedi «È da qui che sbaglio?». Si vede subito che ci hai lavorato. Io avrei delegato prima.']);
 topic('comics',/\bfumetti\b/,/\b(?:raccolta|collezion\w*|archivi\w*|catalog\w*|ordin\w*|sistem\w*)\b/,
  'Parti da serie e numero, poi annota edizione e condizioni della copia. Il superpotere è ritrovare il numero uno.',
  [/\b(?:doppi\w*|duplicat\w*|doppion\w*)\b/,'Segna quante copie hai e se cambia la copertina o l’edizione. Due numeri uguali possono avere storie diverse.'],
  [/\b(?:copertin\w*|pieg\w*|bust\w*)\b/,'Usa buste della misura giusta e un supporto rigido. Non infilarci tre albi per risparmiare una busta. Ti vedo.'],
  [/\b(?:serie|numeri|catalog\w*)\b/,'Una riga per albo, ordinata per serie e numero. Aggiungi una colonna per la scatola o lo scaffale.']);
 topic('archive',/\b(?:documenti|scansioni|appunti|file audio|registrazioni|fotografie|foto)\b/,/\b(?:raccolta|archivi\w*|collezion\w*|catalog\w*|riordin\w*|organizz\w*|sistem\w*|titoli simili|fogli sciolti)\b/,
  'Parti da cinque elementi e prova a ritrovarli per data o argomento. Il criterio più veloce vince. Io voto per quello con meno cartelle.',
  [/\b(?:stesso nome|uguali|omonim\w*|nomi|titoli)\b/,'Aggiungi data e un dettaglio distintivo al nome. «Definitivo_vero_ultimo» è una trilogia che conosco bene.'],
  [/\b(?:scansion\w*|scanner|digitalizz\w*)\b/,'Tieni le scansioni in una cartella dedicata e usa nomi come «2026-03-12_ricevuta_bici». Evita di chiamarle tutte Scan001.'],
  [/\b(?:copie|durata|duplicat\w*)\b/,'Stessa durata e stesso nome sono solo indizi. Confronta il contenuto prima di decidere se due file sono copie.'],
  [/\b(?:vecchi\w*|datati)\b/,'Segna la data di ogni versione e separa quelle vecchie da quella in uso. Il tempo passa anche per «finale2».'],
  [/\b(?:cancell\w*|perdere|version\w*|original\w*)\b/,'Sposta le versioni dubbie in «Da verificare» e tieni gli originali. Il cestino è un pessimo archivista.'],
  [/\bmischiar\w*\b/,'Crea due cartelle distinte per foto e documenti. Le scansioni di bollette non hanno bisogno di comparire nei ricordi delle vacanze.'],
  [/\b(?:anno|categoria|cartell\w*|riordin\w*)\b/,'Usa una cartella per anno e una sottocartella per categoria. Se devi aprirne dodici per trovare un file, hai fondato un ministero.']);
 topic('films',/\b(?:film|pellicole)\b/,/\b(?:diario|elenco|catalog\w*|lista|tener\w* traccia)\b/,
  'Per ogni film segna titolo, data e una scena che ti è rimasta in testa. I titoli di coda sono già abbastanza lunghi.',
  [/\b(?:rived\w*|rivist\w*|seconda volta)\b/,'Aggiungi la nuova data sotto lo stesso titolo e scrivi cosa hai notato stavolta. Anche «mi sono riaddormentato» è un dato.'],
  [/\b(?:vot\w*|numer\w*|stel\w*)\b/,'Al posto del voto scrivi a chi lo consiglieresti e perché. «A nessuno» è già una recensione.'],
  [/\b(?:campi|traccia|organizz\w*)\b/,'Una riga per film e tre colonne. Titolo, quando l’hai visto, cosa ti ha lasciato. Fine della burocrazia cinematografica.']);
 topic('pot',/\bvaso\b/,/\b(?:troppo grande|sproporzionato|enorme|sovradimensionato)\b/,
  'Guarda quanto spazio resta tra la zolla e il bordo del vaso. Le foglie non ti dicono quanto sono grandi le radici.',
  [/\b(?:radic\w*|dannegg\w*)\b/,'Controlla prima i fori sul fondo senza tirare la pianta. Le radici non hanno chiesto un trasloco.'],
  [/\b(?:bagnat\w*|umid\w*|terriccio|terra|da quanto)\b/,'Controlla se sotto la superficie il terriccio resta umido a lungo e se l’acqua defluisce. Il calendario da solo qui serve poco.'],
  [next,'Verifica i fori di drenaggio e quanto lentamente asciuga la terra. Poi valuta il vaso in base alla zolla.']);
 topic('watering',/\b(?:piant\w*|fiori)\b/,/\b(?:annaffiatur\w*|innaffiatur\w*|calendario|quando annaffiare)\b/,
  'Fai un calendario dei controlli, con una riga per pianta. L’acqua si dà quando serve. Il lunedì è già una punizione sufficiente.',
  [/\b(?:ugual\w*|stess\w*)\b/,'Metti una colonna per le esigenze di ogni specie. Il promemoria dice «controlla», non «allaga il balcone».'],
  [/\b(?:divers\w*|specie)\b/,'Raggruppa le piante per esigenze ed esposizione. Avere lo stesso balcone non significa avere la stessa sete.'],
  [/\b(?:segn\w*|organizz\w*|controll\w*|annot\w*)\b/,'Segna data del controllo, umidità del terriccio e quando hai dato acqua. Lascia vuota la casella se hai solo guardato.']);
 topic('thanks',/\b(?:regalo|pensiero|dono|regalato)\b/,/\b(?:ricevuto|ringrazi\w*|mi hanno fatto|mi ha fatto)\b/,
  'Se vuoi ringraziare, cita una cosa che ti è piaciuta del regalo. «Grazie del pensiero» da solo fa subito calzini.',
  [/\b(?:ringraz\w*|grazie|scriv\w*|biglietto|messagg\w*)\b/,'«Grazie del regalo! Mi ha fatto davvero piacere che tu abbia pensato a me.» Ora mettici un dettaglio tuo.'],
  [/\b(?:dirglielo|breve|cort\w*|semplice)\b/,'«Grazie di cuore per il pensiero, mi hai fatto sorridere!» L’ho tenuto corto per ragioni sindacali.']);
 topic('cinema',/\b(?:film|cinema)\b/,/^(?:ora |invece )?parliamo di (?:film|cinema)$/,
  'Preferisci scegliere un film o litigare sul finale di uno che hai già visto? Io per litigare sono libero.',
  [/\b(?:consigli\w*|sceglier\w*|guardare)\b/,'Dimmi un genere e quanto tempo hai. Non ti rifilo tre ore di cinema se hai già il pigiama.']);
 const interests=[
  [/\b(?:giardinaggio|orto|fiori|piante|pollice verde)\b/,'un set di etichette per le piante','una bustina di semi','un taccuino per le semine'],
  [/\b(?:gialli|lettur\w*|lettore|lettrice|leggere|libri|romanz\w*|libr[oa])\b/,'un buono in libreria','un segnalibro con dedica','un racconto breve con ricevuta di cambio'],
  [/\b(?:cucin\w*|ricette|pasticceria)\b/,'una spatola da cucina','la tua ricetta preferita scritta a mano','uno stampo per biscotti'],
  [/\b(?:fotograf\w*|foto)\b/,'una stampa di una sua foto','una cartolina fatta con una tua foto','un piccolo album fotografico'],
  [/\b(?:musica|chitarra|concerti|vinili)\b/,'una cornice per il biglietto di un concerto','una playlist ragionata','un buono per un negozio di dischi'],
  [/\b(?:viaggi\w*|viaggio|viaggiatore)\b/,'un portadocumenti da viaggio','una targhetta per la valigia','una mappa su cui segnare le tappe'],
  [/\b(?:disegn\w*|dipinger\w*|pittura)\b/,'un blocco da schizzo','una matita da disegno','un astuccio per i pennelli'],
  [/\b(?:caffe|espresso)\b/,'una tazzina artigianale','un assaggio di una miscela diversa','un barattolo per il caffè']
 ];
 const giftGoal=/\b(?:regalare|regalargli|regalarle|regalarmi|regalo|pensierino|dono)\b/;
 const give=/\b(?:cerco|cercavo|faccio|fare|prendo|comprare|scelgo|scegliere|idea|idee|consigl\w*|vorrei|voglio|sugger\w*|devo|regalare|regalarle|regalargli)\b/;
 const cancel=/\b(?:lascia (?:stare|perdere)|basta cosi|annulla|(?:cambia(?:mo)?|cambio) (?:discorso|argomento|tema)|altra domanda|non (?:voglio|mi serve|cerco|devo) (?:piu )?(?:un |il |fare un )?(?:regal\w*|pensierino|dono))\b/;
 const giftDetail=/\b(?:piace|piacciono|ama|adora|appassionat\w*|interess\w*|budget|euro|spend\w*|ha gia|compie|anni|economico|contenuto|intendevo|preferisc\w*|non conosco|non so cosa|cosa considero|(?:cosa|che cosa|quale|che) (?:potrei |posso |mi )?(?:sceglier\w*|prend\w*|consigl\w*|compr\w*|regal\w*|sugger\w*)|doppion\w*|poco spazio|cosa gli|cosa le|qualcos altro|alternativa|buono|volume|piccolo|corto|breve|gia letto|non voglio un libro)\b/;
 // A gift explicitly refused, received, or mentioned as part of a
 // different action must not become an offer to choose a gift.
 function giftIntent(s){
  const clauses=s.split(/\b(?:ma|bensi|anzi|invece)\b/).map(x=>x.trim()).filter(Boolean);
  return clauses.some(c=>giftGoal.test(c)&&give.test(c)&&
    !/\b(?:non (?:voglio|vorrei|devo|intendo|posso|cerco|mi serve|mi interessa)|ricevuto|ricevere|mi hanno regalato|mi ha regalato|ringrazi\w*|biglietto di auguri|promett\w*|rifiut\w*|restitu\w*)\b/.test(c));
 }
 function gift(s,prior){
  const fresh=giftIntent(s);
  if(!fresh&&(!prior||!giftDetail.test(s)&&!next.test(s)))return null;
  const state=fresh?{id:'gift'}:{...prior};
  if(!fresh&&/\b(?:la mia|il mio|il telefono|la tastiera|le notifiche|il treno|la stampante|una mail|un messaggio|un problema|il mio computer|parliamo di)\b/.test(s))return null;
  if(!fresh&&/\b(?:mi piace|mi piacciono|a me piace)\b/.test(s)&&!giftGoal.test(s))return null;
  const positive=s.split(/\b(?:ma|invece|intendevo|anzi)\b/).pop();
  const index=interests.findIndex(([re])=>re.test(positive));
  if(!fresh&&/\b(?:non conosco le piante|non so quali piante|non so che piante)\b/.test(s)&&state.index===0)
   return {state,text:'Allora scegli etichette riutilizzabili. Funzionano anche se l’intero orto è coperto dal segreto di Stato.'};
  if(!fresh&&index<0&&/\b(?:intendevo|invece|anzi)\b/.test(s)&&!/(?:euro|budget|massimo)/.test(s))return null;
  const negative=/\b(?:non (?:gli |le )?(?:ama|piace|piacciono|interessa|vuole)|odia|detesta)\b/.test(positive);
  if(negative&&state.index===index)delete state.index;
  if(index<0&&!fresh&&/\b(?:ama|adora|piace|piacciono|preferisce)\b/.test(positive)&&!negative)delete state.index;
  if(index>=0&&!negative&&!/\b(?:senza|non voglio|non conosco|non so|ha gia)\b/.test(positive))state.index=index;
  const budget=positive.match(/\b(\d{1,4}) euro\b|\b(?:budget|massimo|entro|fino a) (?:di )?(\d{1,4})\b/);
  if(budget&&!/\bnon (?:ho |voglio spendere )?\d+ euro/.test(positive))state.max=Number(budget[1]||budget[2]);
  if(/\b(?:economico|poco|contenuto|spendere poco)\b/.test(s))state.cheap=true;
  const entry=interests[state.index];
  const cap=state.max!=null?'Entro '+state.max+' euro, ':'';
  let text;
  if(state.max===0)text='A costo zero, prepara un invito scritto a mano per passare del tempo insieme. Io mi prenoto per il divano.';
  else if(!entry){
   if(!fresh||negative||/\b(?:ama|adora|piace|appassionat\w*)\b/.test(s))text=cap+'io sceglierei un’esperienza da fare insieme. Un invito scritto a mano batte il soprammobile di emergenza.';
   else text='Che cosa fa nel tempo libero? Se è come me, lascia perdere l’agenda.';
  }else{
   if(state.index===1&&/\bcosa considero\b/.test(s))text='Guarda genere, lunghezza e possibilità di cambio. Poi leggi la prima pagina. Almeno quella, dai.';
   else if(state.index===1&&/\b(?:corto|breve|volume enorme|poche pagine)\b/.test(s))text=cap+'cercherei un racconto breve in un’edizione tascabile. Il comodino ringrazia.';
   else if(state.index===1&&/\b(?:gia|letto|buono)\b/.test(s))text=cap+'punterei su un buono in libreria con una dedica. Niente doppioni e la scelta faticosa la fa chi legge.';

   else{
    const low=state.cheap||state.max<=15;
    if(state.index===0&&/\b(?:appartamento piccolo|poco spazio|casa piccola)\b/.test(s))
     return {state,text:cap?cap+'puoi cercare etichette da infilare nei vasi che ha già. Ingombro quasi zero.':'Niente altri vasi. Scegli etichette da infilare in quelli che ha già. Le piante non pagano l’affitto.'};
    if(/\b(?:doppion\w*|ha gia tutto)\b/.test(s))
     return {state,text:'Chiedi cosa vorrebbe sostituire o consumare. Oppure proponi un’uscita insieme. Difficile regalare due volte lo stesso sabato.'};
    const used=fresh||prior?.index!==state.index?[]:prior.used??[];
    const option=low?2:[1,3,2].find(i=>!used.includes(i))??1;
    state.used=[...used,option].slice(-3);
    const again=!fresh&&prior?.option===option&&prior.index===state.index;
    state.option=option;
    text=again?cap+'sceglierei ancora '+entry[option]+'. Aggiungi una dedica a mano. La firma costa meno del fiocco.':
     cap+(option===2&&state.index===2?'regalerei ':'io cercherei ')+entry[option]+'. '+(cap?'Controlla il prezzo prima. Io ho già speso tutte le energie.':option===1?'Utile e senza bisogno di indovinare la taglia.':option===2?'Poca spesa e una scusa per scriverci due righe.':'Così eviti il solito acquisto da panico.');
   }
  }
  return {state,text:text[0].toUpperCase()+text.slice(1)};
 }
 function resolve(s,prior,recent){
  if(!s||s.length>320||/\b(?:non (?:sto parlando|parlo|intendo)|dimentica|non memorizzare|non salvare|come mi chiamo|quanto fa|cosa ricordi)\b/.test(s))return null;
  const reset=cancel.test(s);
  if(/\b(?:non voglio ricevere|non voglio fare|non cerco|non intendo fare|non mi interessa) (?:un |il )?regalo\b/.test(s))return null;
  if(/\b(?:non voglio|non devo|non cerco|non mi serve) (?:piu )?(?:un |il |fare un )?(?:regal\w*|pensierino|dono)\b/.test(s))return null;
  if(/\b(?:scrivimi|raccontami|inventami|traduci|componi) (?:una? |il |la )?(?:poesia|storia|racconto|favola|barzelletta|canzone)\b/.test(s))return null;
  if(reset)prior=null;
  const hits=topics.filter(t=>t.subject.test(s)&&t.action.test(s)||t.id==='keyboard'&&duplicateInput(s));
  if(hits.length>1)return null;
  if(!hits.length&&(!reset||giftGoal.test(s)&&give.test(s))){
   const proposal=gift(s,prior?.id==='gift'?prior:null);
   if(proposal)return proposal.text===recent.at(-1)?null:proposal;
  }
  const t=hits[0]||topics.find(t=>t.id===prior?.id);
  if(!t||!hits.length&&/\b(?:chi sei|cosa sei|nuovo argomento|parliamo di|voglio parlare|ora voglio|mi racconti|raccontami|traduci|inventami|quanto costa|scrivimi una storia)\b/.test(s))return null;
  if(!hits.length&&/\b(?:ho un problema con|ho comprato|il mio telefono|il mio computer|ho una nuova|vorrei sapere se|ho cambiato idea|invece parliamo)\b/.test(s))return null;
  const state={id:t.id};
  const replies=t.details.filter(([match])=>match.test(s)).map(([,line])=>line);
  if(hits.length)replies.unshift(t.intro);
  const text=replies.find(line=>!recent.slice(-4).includes(line));
  return text?{state,text}:null;
 }
 g.GeremF15C=Object.freeze({resolve,duplicateInput,giftIntent});
})(globalThis);
