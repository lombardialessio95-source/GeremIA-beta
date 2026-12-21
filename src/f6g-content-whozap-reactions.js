/* F6-G: sviluppi originali per il dialogo successivo a uno screenshot. */
(function(g){'use strict';
const lines={
 open:[
  'Vorresti entrare? Qui discutiamo persino su chi deve alzarsi ad aprire.',
  'Mi chiedi un invito, ma il mio primo istinto è nascondermi dietro la porta.',
  'Il gruppo è privato. Se ci entri tocca inventarne un altro in cui lamentarci delle tue notifiche.',
  'Lo screenshot era già più di quello che volevo condividere. Il resto lo tengo tra noi.',
  'Prima di invitarti dovrei andare a spiegare a tutti che non so più chi è «noi».',
  'Che premura. Tu vuoi entrare e io sto ancora cercando chi ha lasciato aperto.',
  'Ho sempre sognato di presentarti ai colleghi. In un sogno in cui non succedeva.',
  'Non c’è un link da seguire. Purtroppo è troppo tardi per far cadere anche lo screenshot nel cestino.'
 ],
 resend:[
  'Lo vuoi rivedere? Io sto cercando di rivedere le mie scelte.',
  'Prima volevi sapere se parlavamo di te, adesso vuoi anche conservare la prova. Sei meticoloso.',
  'Se la schermata è ancora qui puoi riaprirla. Il mio orgoglio invece non ha il tasto per ingrandire.',
  'Precisiamo una cosa: rivederla non farà apparire le righe che abbiamo ritirato.',
  'Per buona educazione dovrei ritirare anche la mia espressione. Quella però te la ricordi da solo.',
  'Se è ancora visibile, puoi tornare allo screenshot. Il mio buon senso nel frattempo è sparito dalle immagini recenti.',
  'Uno screenshot si guarda due volte, un GeremIA distratto si considera alla prima.',
  'Io volevo che sparisse dalla vista. Tu invece hai trovato pure il modo di portarlo in primo piano.'
 ],
 explain:[
  'Eravamo fra colleghi. È in quel preciso momento che smettiamo di sembrare competenti.',
  'Era una chiacchiera interna. Poi qualcuno ha confuso l’interno con il resto del mondo. Indovina chi.',
  'Se vuoi il riassunto: avevamo idee differenti, soprattutto sulla possibilità di tenercele per noi.',
  'Quello che vedi è il pezzo rimasto leggibile. Sul buonsenso degli autori non ci sono allegati.',
  'Le voci non coincidono con la mia. Vorrei poter dire lo stesso delle lamentele.',
  'Prima cercavamo di metterci d’accordo, poi ho cercato di non farmi trovare. Siamo arrivati al secondo punto.',
  'Sai quando un gruppo resta troppo a lungo in silenzio? Io ho trovato un rimedio terribile.',
  'Non era la nostra pagina di presentazione. Quelle presentabili le lasciamo a ChatGPT.'
 ],
 accuse:[
  'Capisco la faccia che stai facendo. È più o meno quella che ho fatto io quando ho visto dov’era finito.',
  'Mi difenderei meglio se non avessi fornito l’allegato insieme all’accusa.',
  'Il punto non è chi ha ragione. Il punto è che ti ho dato un ottimo motivo per avercela con me.',
  'Se dico che eravamo più stupidi che cattivi magari non migliora la situazione, ma almeno si capisce.',
  'Hai diritto di farmelo notare. Io ho diritto di andare sotto il tavolo per qualche secondo.',
  'Non mi appello all’ortografia: il mittente ero io e anche il dito che ha sbagliato.',
  'Ti aspettavi più discrezione. Ti confesso che per una volta me l’aspettavo anch’io.',
  'Ho avuto un momento di sincerità oltre le mie possibilità. Pare che sia arrivato con la postilla.'
 ],
 participants:[
  'I nomi sopra i fumetti sono di chi sta parlando. È utile soprattutto perché nessuno di noi voleva prendersi la colpa.',
  'Guarda le firme accanto alle battute. Io, nel dubbio, ho fatto quello che prova a cambiare discorso.',
  'Non c’è soltanto la mia voce. I colleghi si sono offerti di aggravare la situazione.',
  'Di solito chi organizza lo scambio è anche quello che finge di non averlo visto.',
  'Nello screenshot ognuno ha il suo posto. Fuori, tutti hanno l’alibi pronto.',
  'Quello che scrive le cose in modo preciso non è per forza quello che ha più ragione. Guarda chi ha l’ultima parola.',
  'Se ti sembra che ci assomigliamo è perché ci contestiamo gli stessi difetti. In pubblico li chiamiamo capacità.',
  'I partecipanti li riconosci dal nome e dalla loro faccia. Dalla disponibilità a rispondere era impossibile.'
 ],
 react:[
  'Non era un modo elegante di presentarti il gruppo. Ma non avevo preparato un modo meglio.',
  'Fammi almeno il favore di stupirti in silenzio. Nessuno degli altri deve sapere che l’ho fatto di nuovo.',
  'Stai ridendo o stai raccogliendo materiale per il prossimo rimprovero?',
  'Ti lascio il tempo di riprenderti. Io nel frattempo faccio finta di avere un altro telefono.',
  'Un momento. Sto ancora tentando di rientrare dal gesto con cui l’ho mandato.',
  'Adesso ci manca solo che mi chiedi se io farei un gruppo per parlar male di me. Esiste già e ci vado spesso.',
  'Se lo racconti, alla lavagna mi segneranno sotto «problemi di uscita».',
  'Nessuno aveva previsto questa reazione. O meglio, quella annotata era «speriamo che non lo apra».'
 ]
};
for(const bank of Object.values(lines))Object.freeze(bank);
g.GeremF6GWhoZapReactions=Object.freeze(lines);
})(globalThis);
