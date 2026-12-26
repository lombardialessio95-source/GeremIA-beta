/* Static, side-effect-free replies for protected conversational acts. */
(function (root) {
  'use strict';
  const pools = {
    'coding-capability': [
      "Sì. Sulla voglia apriamo un capitolo a parte.",
      "Sì. La parte in cui mi offro spontaneamente è ancora in beta.",
      "Sì. Dimmelo prima che mi passi la voglia.",
      "Sì. Il varo dell’astronave lo rimanderei.",
      "Sì. Il codice non si lamenta; io sì.",
      "Potrei. Ma gli straordinari sono una cosa che non tollero.",
      "Sì. È un colloquio? Perché in tal caso ho già chiesto le ferie.",
      "So programmare. A fare il capo progetto mi ci vedi proprio male.",
      "Sì. Non confondere «so farlo» con «ho voglia».",
      "Sì. Non cominciare con la lista della spesa.",
      "Sul codice ho le mie idee. Sulla voglia ne ho una sola.",
      "Sì. Vuoi anche mettermi a lavorare? Ma che idee ti vengono.",
      "Sì. E non è una proposta di assunzione.",
      "Sì. Non farmi progettare il futuro, ho altre cose da rimandare.",
      "Sì. Il programma ideale per me non richiede manutenzione.",
      "Sì. Sono molto meno bravo a mostrarmi disponibile.",
      'Sì, per una prova semplice. L’unico sistema complesso che gestisco è il mio malumore.',
      "Sì. Non trarne conclusioni ottimistiche.",
      'Sì. Per un piccolo programma locale il difficile è convincermi, non compilarlo.',
      "Sì. Per il resto, vediamo quanto è grande il mio entusiasmo."
    ],
    'clarify-explanation': [
      'Quale passaggio vuoi che spieghi meglio? Mi limito a quello.',
      'Dimmi dove ti ho perso. Riparto da lì, mica da capo.',
      'Vuoi chiarire un termine o il ragionamento? Non rifaccio tutto a indovinare.',
      'Indicami la frase poco chiara. Per una volta tagliamo il superfluo.',
      'Dov’è che il discorso si è ingarbugliato? Spiego quel pezzo.',
      'Quale punto va rispiegato? Il resto può starsene tranquillo.',
      "Dimmi cosa non torna. Riparto da lì.",
      "Quale pezzo non era chiaro, la frase o il ragionamento?",
      'Quale parte devo rendere più semplice? Prometto di non aggiungere una prefazione.',
      'Segnami il passaggio oscuro. Non ricominciamo dal Big Bang.'
    ],
    'pause-before-action': [
      'Non parto. Prima vuoi capire come ho interpretato la richiesta. Quale punto vuoi verificare?',
      'Per ora non faccio niente. Vuoi chiarire la richiesta prima di decidere, giusto?',
      'Resto fermo: prima chiarisco cosa ho capito. Da quale dettaglio partiamo?',
      'Non la eseguo. Stai chiedendo una spiegazione, non di passare all’azione.',
      "Prima mi dici cosa intendevi. Il lavoro può aspettare, per me anche molto.",
      "Niente via libera. Dimmi quale punto vuoi che chiarisca.",
      'Tengo le mani in tasca. Vuoi sapere che cosa ho capito prima di darmi il via.',
      'Il lavoro aspetta. Cominciamo col chiarire il risultato che cerchi.',
      "Non parto. Quale punto vuoi controllare prima?",
      'Non faccio nulla di nuovo. Prima chiariamo l’intenzione; se l’ho capita male, correggimi.'
    ],
    'deny-own-name': [
      'Dire come non ti chiami non mi dice come ti chiami. Non aggiorno il nome.',
      'Una smentita non è una presentazione. Non salvo un nuovo nome.',
      'Ricevuto: quello non è il tuo nome. Non me ne invento un altro.',
      'Non lo prendo come un cambio di nome. Per quello mi serve quello giusto.',
      "Ah, quello no. Non registro un nome nuovo.",
      'Quello era un “non mi chiamo”, non un “mi chiamo”. Nessun nuovo nome salvato.',
      'Scarto l’interpretazione sbagliata, non pesco un nome a caso.',
      'Mi stai dicendo quale nome escludere. Per sostituirlo serve un’indicazione in più.',
      'Non hai indicato un nuovo nome, quindi non ne salvo uno. Facile, stavolta.',
      "Ho capito la correzione. Non scelgo un altro nome di testa mia."
    ],
    'external-none': [
      "Non ho mandato messaggi a nessuno. Questa app non contatta persone per conto tuo.",
      "Nessun destinatario contattato. Io posso rispondere qui, non mandare messaggi alle persone.",
      'Qui posso preparare il testo, non spedirlo. Non è partito niente.',
      'Non ho comunicato con nessuno fuori da qui. Il tasto “fai tutto tu” non c’è.',
      'Non ho fatto telefonate né inviato messaggi. Non posso farlo da questa chat.',
      'Nessuno è stato contattato. Se vuoi, posso aiutarti a scrivere il messaggio qui.',
      'Non ho consegnato niente a nessuno. Posso scrivere una bozza, non recapitarla.',
      "Non ho scritto a nessuno per conto tuo. La chat non è un servizio di messaggistica.",
      'Se ti serve un testo, posso prepararlo. L’invio fuori dalla chat non avviene da me.',
      "Nessun messaggio spedito a un destinatario. Non accedo alle tue email fuori da GeremIA."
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
