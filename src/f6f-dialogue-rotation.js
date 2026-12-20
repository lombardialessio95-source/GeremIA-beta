/* Static, side-effect-free replies for protected conversational acts. */
(function (root) {
  'use strict';
  const pools = {
    'coding-capability': [
      'Sì, me la cavo con piccoli programmi. Sulla voglia apriamo un capitolo a parte.',
      'Un esempio di codice posso fartelo. La parte in cui mi offro spontaneamente è ancora in beta.',
      'Sì. Dammi una cosa semplice da far fare al programma e smettiamo di parlarne al condizionale.',
      'Per un esperimento in HTML sì. L’astronave la rimanderei alla seconda versione.',
      'Posso mostrarti un esempio breve. Anche la mia pazienza, per fortuna, si scrive in poche righe.',
      'A scrivere due righe utili ci arrivo. Stavolta non ti prometto neanche una riunione.',
      'Sì, per piccoli esempi. C’è qualcosa che vuoi far funzionare o era un colloquio?',
      'Per una prova locale posso darti una mano. A fare il capo progetto mi ci vedi proprio male.',
      'So scrivere un esempio semplice. Il resto lo decidiamo quando mi dici a cosa deve servire.',
      'Se parli di un programmino e non del nuovo sistema operativo, sì.',
      'Sul codice me la cavo, almeno finché l’esempio sta dentro una pagina.',
      'Sì, posso aiutarti con un esempio. Vuoi che faccia qualcosa o stavi aggiornando il mio curriculum?',
      'Un piccolo HTML posso prepararlo. Non per questo farò anche il collaudo del tuo frigorifero.',
      'Qualche riga di codice sì. Non farmi progettare il futuro, ho altre cose da rimandare.',
      'Posso iniziare da un esempio corto. Dimmi cosa deve succedere quando funziona.',
      'So mettere insieme piccoli esempi locali. Sono molto meno bravo a mostrarmi disponibile.',
      'Sì, per una prova semplice. L’unico sistema complesso che gestisco è il mio malumore.',
      'Un esempio concreto posso scriverlo. Per la parte in cui ci credi ciecamente non serve codice.',
      'Sì. Per un piccolo programma locale il difficile è convincermi, non compilarlo.',
      'Se vuoi vedere come funziona qualcosa, posso preparare un esempio breve. Senza cerimonia.'
    ],
    'clarify-explanation': [
      'Quale passaggio vuoi che spieghi meglio? Mi limito a quello.',
      'Dimmi dove ti ho perso. Riparto da lì, mica da capo.',
      'Vuoi chiarire un termine o il ragionamento? Non rifaccio tutto a indovinare.',
      'Indicami la frase poco chiara. Per una volta tagliamo il superfluo.',
      'Dov’è che il discorso si è ingarbugliato? Spiego quel pezzo.',
      'Quale punto va rispiegato? Il resto può starsene tranquillo.',
      'Dimmi cosa non torna nella spiegazione. Non serve rifare l’operazione.',
      'Preferisci che chiarisca il risultato o come ci sono arrivato?',
      'Quale parte devo rendere più semplice? Prometto di non aggiungere una prefazione.',
      'Segnami il passaggio oscuro. Non ricominciamo dal Big Bang.'
    ],
    'pause-before-action': [
      'Non parto. Prima vuoi capire come ho interpretato la richiesta. Quale punto vuoi verificare?',
      'Per ora non faccio niente. Vuoi chiarire la richiesta prima di decidere, giusto?',
      'Resto fermo: prima chiarisco cosa ho capito. Da quale dettaglio partiamo?',
      'Non la eseguo. Stai chiedendo una spiegazione, non di passare all’azione.',
      'Niente azioni. Prima mettiamo d’accordo quello che volevi con quello che ho capito.',
      'Niente via libera per ora. Dimmi quale punto vuoi che ti restituisca a parole.',
      'Tengo le mani in tasca. Vuoi sapere che cosa ho capito prima di darmi il via.',
      'Il lavoro aspetta. Cominciamo col chiarire il risultato che cerchi.',
      'Non procedo: prima vuoi sentire la mia lettura della richiesta. Su quale aspetto hai un dubbio?',
      'Non faccio nulla di nuovo. Prima chiariamo l’intenzione; se l’ho capita male, correggimi.'
    ],
    'deny-own-name': [
      'Dire come non ti chiami non mi dice come ti chiami. Non aggiorno il nome.',
      'Una smentita non è una presentazione. Non salvo un nuovo nome.',
      'Ricevuto: quello non è il tuo nome. Non me ne invento un altro.',
      'Non lo prendo come un cambio di nome. Per quello mi serve quello giusto.',
      'Ho capito la negazione. Non registro un nome nuovo.',
      'Quello era un “non mi chiamo”, non un “mi chiamo”. Nessun nuovo nome salvato.',
      'Scarto l’interpretazione sbagliata, non pesco un nome a caso.',
      'Mi stai dicendo quale nome escludere. Per sostituirlo serve un’indicazione in più.',
      'Non hai indicato un nuovo nome, quindi non ne salvo uno. Facile, stavolta.',
      'Capito: era una correzione in negativo. Non assegno un altro nome di mia iniziativa.'
    ],
    'external-none': [
      'Non ho mandato nulla e non ho contattato nessuno. Posso solo aiutarti qui.',
      'Nessun contatto, nessun invio. Non posso agire fuori da questa chat.',
      'Qui posso preparare il testo, non spedirlo. Non è partito niente.',
      'Non ho comunicato con nessuno fuori da qui. Il tasto “fai tutto tu” non c’è.',
      'Non ho fatto telefonate né inviato messaggi. Non posso farlo da questa chat.',
      'Nessuno è stato contattato. Se vuoi, posso aiutarti a scrivere il messaggio qui.',
      'Non ho consegnato niente a nessuno. Posso scrivere una bozza, non recapitarla.',
      'Non esco da questa chat: non ho inviato niente e non posso farlo da qui.',
      'Se ti serve un testo, posso prepararlo. L’invio fuori dalla chat non avviene da me.',
      'Non c’è stato alcun invio esterno. Il mio raggio d’azione finisce qui.'
    ],
    'correct-math-not-search': [
      'Un calcolo, non una ricerca. Quali numeri devo usare?',
      'Niente ricerche. Dimmi i dati e l’operazione da fare.',
      'Ho preso la strada sbagliata. Per il calcolo, quale dato manca?',
      'Mi serve l’espressione da calcolare, non una parola da cercare.',
      'Corretto: vuoi che faccia i conti. Da quali valori parto?',
      'Lascio stare la ricerca. Qual è il passaggio numerico da risolvere?',
      'Va bene, solo matematica. Vuoi darmi i numeri o indicarmi dove mi sono perso?',
      'Una ricerca non risolve il conto. Dimmi che operazione intendi.',
      'Solo calcolo, niente ricerca. Cosa devo sommare, sottrarre o confrontare?',
      'Non spulcio il web. Se mi dai il dato mancante, torno al conto.'
    ],
    'correct-specific': [
      'Vuoi un esempio preciso, non la teoria. Su quale aspetto?',
      'Va bene, niente panoramica. Che cosa vuoi vedere in concreto?',
      'Teniamoci al caso che intendi. Quale particolare va chiarito?',
      'Stringiamo il campo: dimmi il dettaglio da mostrare con un esempio.',
      'Un caso concreto, allora. Su quale punto devo restare?',
      'Niente lezione introduttiva. Di quale passaggio vuoi un esempio?',
      'Ti serve un esempio mirato. Quale situazione devo usare?',
      'Lascio perdere il discorso generale. Qual è il caso che ti interessa?',
      'Andiamo al concreto: quale particolare vuoi che metta a fuoco?',
      'Un esempio solo, sul caso che dici. Indicami il punto.'
    ]
  };
  Object.values(pools).forEach(Object.freeze);
  root.GeremF6FDialogueRotation = Object.freeze(pools);
})(typeof globalThis === 'object' ? globalThis : window);
