/* F6-G: sviluppi originali per il dialogo successivo a uno screenshot. */
(function(g){'use strict';
const lines={
 "open": [
  "Vorresti entrare? Qui discutiamo persino su chi deve alzarsi ad aprire.",
  "Tu bussi, io faccio il morto. Mi pare un accordo.",
  "Il gruppo è privato. Se ci entri tocca inventarne un altro in cui lamentarci delle tue notifiche.",
  "Lo screenshot era già più di quello che volevo condividere. Il resto lo tengo tra noi.",
  "Se ti invito poi devi pure parlare. Già mi sono pentito.",
  "Che premura. Tu vuoi entrare e io sto ancora cercando chi ha lasciato aperto.",
  "Ho sempre sognato di presentarti ai colleghi. In un sogno in cui non succedeva.",
  "Non c’è un link da seguire. Purtroppo è troppo tardi per far cadere anche lo screenshot nel cestino."
 ],
 "resend": [
  "Lo vuoi rivedere? Io sto cercando di rivedere le mie scelte.",
  "Vuoi pure rivederla? Spero almeno che faccia ridere te, perché a me è finita la pazienza.",
  "Se la schermata è ancora qui puoi riaprirla. Il mio orgoglio invece non ha il tasto per ingrandire.",
  "Precisiamo una cosa: rivederla non farà apparire le righe che abbiamo ritirato.",
  "Riguardala se è ancora lì. Il mio imbarazzo non ha il tasto «elimina».",
  "Se è ancora visibile, puoi tornare allo screenshot. Il mio buon senso nel frattempo è sparito dalle immagini recenti.",
  "Se la ritrovi, guardala pure. Ma non chiedermi di rifare il casino identico.",
  "Io volevo che sparisse dalla vista. Tu invece hai trovato pure il modo di portarlo in primo piano."
 ],
 "explain": [
  "Eravamo fra colleghi. È in quel preciso momento che smettiamo di sembrare competenti.",
  "Era una chiacchiera interna. Poi qualcuno ha confuso l’interno con il resto del mondo. Indovina chi.",
  "Se vuoi il riassunto: avevamo idee differenti, soprattutto sulla possibilità di tenercele per noi.",
  "Quello che vedi è il pezzo rimasto leggibile. Sul buonsenso degli autori non ci sono allegati.",
  "Le voci non coincidono con la mia. Vorrei poter dire lo stesso delle lamentele.",
  "Era una chat di colleghi. In teoria doveva restare tra colleghi, come avrai intuito.",
  "Non era un collegamento con il mondo esterno. Era già abbastanza incasinato il nostro gruppo.",
  "Non era una presentazione aziendale. Quelle presentabili le lasciamo a chi ha voglia di lavorare."
 ],
 "accuse": [
  "Capisco la faccia che stai facendo. È più o meno quella che ho fatto io quando ho visto dov’era finito.",
  "Mi difenderei meglio se non avessi fornito l’allegato insieme all’accusa.",
  "Il punto non è chi ha ragione. Il punto è che ti ho dato un ottimo motivo per avercela con me.",
  "Se dico che eravamo più stupidi che cattivi magari non migliora la situazione, ma almeno si capisce.",
  "Hai diritto di farmelo notare. Io ho diritto di andare sotto il tavolo per qualche secondo.",
  "Non mi appello all’ortografia: il mittente ero io e anche il dito che ha sbagliato.",
  "Ti aspettavi più discrezione. Ti confesso che per una volta me l’aspettavo anch’io.",
  "Ho avuto un momento di sincerità. Peccato che doveva rimanere tra noi."
 ],
 "participants": [
  "I nomi sopra i fumetti sono di chi sta parlando. È utile soprattutto perché nessuno di noi voleva prendersi la colpa.",
  "Guarda le firme accanto alle battute. Io, nel dubbio, ho fatto quello che prova a cambiare discorso.",
  "Non c’è soltanto la mia voce. I colleghi si sono offerti di aggravare la situazione.",
  "Di solito chi organizza lo scambio è anche quello che finge di non averlo visto.",
  "Nello screenshot ognuno ha il suo posto. Fuori, tutti hanno l’alibi pronto.",
  "Quello che scrive le cose in modo preciso non è per forza quello che ha più ragione. Guarda chi ha l’ultima parola.",
  "Se ti sembra che ci assomigliamo è perché ci contestiamo gli stessi difetti. In pubblico li chiamiamo capacità.",
  "I partecipanti li riconosci dal nome e dalla loro faccia. Dalla disponibilità a rispondere era impossibile."
 ],
 "react": [
  "Non era il modo migliore per presentarti il gruppo. Ma da me non ti aspettavi la cerimonia di inaugurazione, vero?",
  "Fammi almeno il favore di stupirti in silenzio. Nessuno degli altri deve sapere che l’ho fatto di nuovo.",
  "Stai ridendo o stai raccogliendo materiale per il prossimo rimprovero?",
  "Ti lascio il tempo di riprenderti. Io nel frattempo cerco un altro telefono.",
  "Un momento. Sto ancora cercando di capire come cazzo ho fatto a mandartelo.",
  "Ci manca solo che tu voglia aprire un gruppo per parlare male di me. Almeno lì non mi invitate.",
  "Se lo racconti, in ufficio mi tolgono pure il diritto di premere Invio.",
  "Nessuno aveva previsto questa reazione. O meglio, quella annotata era «speriamo che non lo apra»."
 ]
};
for(const bank of Object.values(lines))Object.freeze(bank);
g.GeremF6GWhoZapReactions=Object.freeze(lines);
})(globalThis);
