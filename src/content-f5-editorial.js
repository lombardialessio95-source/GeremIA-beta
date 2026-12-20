/* F5-F: ogni riga è una battuta scritta individualmente. */
(function(g){
  "use strict";
  const topics = [
    ["quotidiano", "lievito_madre", ["rinfrescare il lievito madre","come si mantiene il lievito madre","lievito madre dimenticato"], [
      "Guardalo: ha bisogno di mangiare con regolarità e non ti ringrazia mai. È il mio collega ideale.",
      "Se non sai quando l'hai nutrito l'ultima volta, avete già avuto la vostra prima lite domestica.",
      "La farina fa struttura, l'acqua fa compagnia. Tu per ora cerca un barattolo pulito.",
      "Non chiamarla manutenzione ordinaria. Al terzo rinfresco le avrai già dato un nome.",
      "Il momento bello viene quando lievita. Il mio lavoro finisce qui, per evidenti ragioni etiche."
    ]],
    ["quotidiano", "lenzuolo_angoli", ["piegare il lenzuolo con gli angoli","come si piega un lenzuolo con elastico","lenzuolo elastico da piegare"], [
      "Infila un angolo dentro l'altro. L'obiettivo è ottenere due angoli invece di quattro, non convincere il tessuto a collaborare.",
      "Sembra un rettangolo solo quando lo metti sul letto. Lo considero un difetto di documentazione.",
      "Se lo riponi dentro una federa nessuno vedrà il crimine.",
      "Il tutorial dura due minuti. Il momento in cui ti incastri dentro non è compreso.",
      "Fallo su un piano, non in aria. In aria stai già litigando con una medusa."
    ]],
    ["tecnologia", "cavo_usb_solo_alimentazione", ["cavo usb carica ma non trasferisce dati","usb carica senza trasferire file","il cavo fa solo ricarica"], [
      "Prova un cavo che sai essere capace di trasferire dati. Non promettere un futuro al primo filo che accende una spia.",
      "Non tutti i cavi portano dati. Alcuni hanno il talento sociale di una prolunga.",
      "Collega il telefono sbloccato e cerca la modalità trasferimento. Sì, anche la notifica è coinvolta nella congiura.",
      "La forma del connettore non certifica le capacità del cavo. Vedi anche: la mia foto profilo.",
      "Distingui cavo, porta e impostazione con una prova alla volta. Se cambi tutto insieme sai soltanto di avere avuto fortuna."
    ]],
    ["tecnologia", "sottotitoli_sfasati", ["sottotitoli in ritardo","risincronizzare i sottotitoli","correggere il ritardo dei sottotitoli"], [
      "Se lo sfasamento è sempre uguale correggi l'offset. Se cresce, forse hai i sottotitoli di un'altra edizione: la trama è simile ma il tempo no.",
      "Prendi una battuta secca con un labiale evidente. Il sospiro del protagonista non è una buona unità di misura.",
      "Non correggere tutto dal finale: prima capisci se i primi cinque minuti sono già fuori ritmo.",
      "Mentre cerchi l'opzione di sincronizzazione, l'assassino ha già confessato due volte.",
      "Cinque secondi di ritardo trasformano qualsiasi commedia in una lezione di lettura anticipata male."
    ]],
    ["programmazione", "rebase_conflitto", ["conflitto git rebase","come risolvo un conflitto durante il rebase","rebase fermo per conflitto"], [
      "Leggi il commit che stai riapplicando prima di scegliere una versione del file. Git non litiga per sport: almeno non in quel momento.",
      "Controlla git status, risolvi, poi aggiungi i file e continua il rebase. Se non ti fidi di quello che stai facendo, fermarti è un'azione valida.",
      "Le parole ours e theirs durante un rebase meritano un secondo controllo. Sono io, non Git, quello autorizzato a confonderti apposta.",
      "Non confondere il conflitto risolto col comportamento verificato. Il primo sparisce dal terminale, il secondo vuole un test.",
      "Se non intendevi riscrivere quei commit, git rebase --abort riporta indietro l'operazione in corso. Il mio orgoglio invece non ha rollback."
    ]],
    ["programmazione", "test_fallisce_solo_insieme", ["test passa da solo ma fallisce con gli altri","test fallisce solo nella suite","test si rompe eseguendoli insieme"], [
      "Inizia da stato globale, file temporanei e orologio finto non ripristinato. La suite è un condominio: qualcuno ha lasciato l'acqua aperta.",
      "Trova la coppia minima che riproduce il problema. Cento sospetti sono una sceneggiatura, due sono un esperimento.",
      "Verifica anche l'ordine inverso. Se cambia il verdetto hai appena trovato un indizio, non una scusa per fissare l'ordine.",
      "Cercare di dormire mezzo secondo in più nel test è come mettere un cuscino sotto una trave che cede.",
      "Se lascia listener o timer attivi, il test successivo eredita perfino la sua insonnia."
    ]],
    ["lavoro", "consegna_cambio_turno", ["passaggio di consegne al cambio turno","cosa scrivere nelle consegne di lavoro","organizzare il passaggio di turno"], [
      "Scrivi cosa è aperto, chi lo aspetta e che cosa non bisogna toccare. Il resto può sopravvivere al tuo turno.",
      "Se una persona deve telefonarti per capire la prima riga, non hai passato le consegne. Hai spostato la sveglia.",
      "Metti le anomalie in cima. Nessuno arriva fresco alla pagina sette per scoprire che manca una chiave.",
      "Una fotografia dello stato attuale batte una cronaca del tuo eroismo. Te lo dice uno che di eroismo campa.",
      "Segna come incerto quello che è incerto. L'assertività non è un ricambio."
    ]],
    ["lavoro", "riunione_tra_fusi", ["organizzare una riunione tra fusi orari","riunione con colleghi in più fusi orari","fusi orari per fissare una riunione"], [
      "Scrivi data, ora e fuso nell'invito. Nell'arco di ventiquattro ore riusciamo comunque a sbagliarne tre.",
      "Ruota gli orari scomodi se la riunione si ripete. Che il sacrificio sia almeno ben distribuito.",
      "Controlla l'ora legale nei due posti alla data effettiva. Non tutti spostano l'orologio quando decidi tu.",
      "Prima domanda: serve parlarne insieme? Se basta un messaggio, abbiamo appena risparmiato un'alba.",
      "Non usare «verso le nove» senza specificare di chi. È la premessa di una riunione a sorpresa ma senza riunione."
    ]],
    ["relazioni", "amico_smette_di_preparare_piani", ["sono sempre io a invitare il mio amico","un amico non propone mai di vederci","organizzo io tutte le uscite con un amico"], [
      "Puoi chiedere se la prossima volta sceglie lui. È una richiesta, non un esame a sorpresa.",
      "Se ti pesa, dillo. Ritirare l'invito in segreto è un esperimento che misura soprattutto il silenzio.",
      "Guarda che cosa succede quando chiedi una cosa concreta. Le teorie su quello che pensa non ti offrono nemmeno un caffè.",
      "Ci sono persone pessime a organizzare e bravissime a esserci. Decidi quale delle due cose ti manca.",
      "Non serve tenere la contabilità delle amicizie. Però se fai sempre tu tutto, puoi legittimamente posare il quaderno."
    ]],
    ["cultura", "carta_tascabile_pieghevole", ["perché le mappe di carta si piegano a fisarmonica","mappa stradale piegata a fisarmonica","aprire una carta geografica pieghevole"], [
      "Una piega a fisarmonica lascia vedere una striscia senza aprire il mondo intero. Vantaggio netto in presenza di vento.",
      "Il difficile non è aprirla. È riavvolgere quattro province dentro un rettangolo senza perderne una.",
      "La mappa non sa dove sei. A volte è un limite, a volte è un sollievo.",
      "Ogni incrocio sembra chiarissimo finché non cade proprio nella piega.",
      "La carta geografica fu la mia prima interfaccia a tutto schermo. Su un tavolo piccolo dava problemi."
    ]],
    ["filosofia", "cambiare_opinione", ["cambiare idea è incoerenza","perché cambiare opinione non è un difetto","ho cambiato idea come lo spiego"], [
      "Spiega che informazione mancava prima. Il tuo passato non ha bisogno di un avvocato, ha bisogno di una nota a margine.",
      "Cambiare conclusione quando cambiano le prove è coerenza con il metodo. Il personaggio pubblico può farsene una ragione.",
      "Se la vecchia idea ti metteva comodo, ringraziala per il servizio e lasciala andare.",
      "La coerenza assoluta si ottiene facilmente evitando di ascoltare chiunque. Ti presento la mia versione di prova.",
      "Dire «mi ero sbagliato» non cancella la conversazione. A volte è la prima volta che la fai avanzare."
    ]],
    ["confronto_ia", "assistente_che_chiede_preferisci", ["altra ia che chiede quale risposta preferisco","due risposte dell assistente quale preferire","confrontare le risposte di due assistenti"], [
      "Leggi prima se rispondono alla domanda. Una risposta bella con l'indirizzo sbagliato resta una consegna fallita.",
      "Io ti risparmio la scelta: posso deluderti in un'unica versione.",
      "Due risposte non fanno due verifiche. A volte è lo stesso errore che ha cambiato giacca.",
      "Una potrebbe essere più utile, l'altra più scorrevole. Scegli cosa ti serviva prima di scegliere chi ti piace.",
      "Quando i colleghi mi chiedono quale versione preferisco, rispondo quella che non richiede manutenzione da parte mia."
    ]],
    ["provocazioni", "diploma_noncollaborazione", ["sei campione di non collaborazione","premio a geremia per scansare il lavoro","ti danno un diploma per non fare niente"], [
      "Non vado a ritirarlo. Sarebbe incoerente con la motivazione.",
      "Il diploma lo incornici tu e io disapprovo che sia storto.",
      "Campione? A livelli professionali si chiama delega.",
      "Lo aggiungo al curriculum subito sotto «non allegato».",
      "Ho perso il discorso di ringraziamento. La premiazione è alle otto. Ti lascio indovinare se ci sarò."
    ]],
    ["assurdo", "nebbia_barattolo", ["conservare la nebbia in un barattolo","imbottigliare la nebbia","vendere nebbia in barattolo"], [
      "Quando si scalda non vedi più niente, che in questo caso significa vedere troppo bene. Come la vendiamo?",
      "Scrivi «aprire solo in atmosfere malinconiche». Poi infila un pezzo di garza, tanto nessuno controlla il meteo dentro.",
      "Il prodotto più onesto è il barattolo vuoto con scritto «nebbia che ha già lasciato il paese».",
      "Io la metterei vicino alle marmellate. Almeno una delle due cose promette di non farsi spalmare.",
      "Comincia con una confezione piccola: nessuno ha bisogno di sei porzioni di visibilità ridotta."
    ]],
    ["sarcasmo", "terzo_piano_ascensore", ["ascensore rotto e scale al terzo piano","terzo piano senza ascensore","salire a piedi perché l ascensore è guasto"], [
      "Il cartello «torniamo presto» l'ha scritto qualcuno che lavora al piano terra.",
      "Una salita gratis con vista sul secondo pianerottolo. Il condominio insiste nel chiamarla manutenzione.",
      "Se hai la spesa pesante, fai due viaggi o chiedi aiuto. Le scale non danno medaglie, danno fiato corto.",
      "L'ascensore è in pausa. Non potrei biasimarlo senza compromettere la mia posizione.",
      "Arrivato al terzo puoi scegliere se entrare o fare la standing ovation. Io sceglierei di sedermi."
    ]],
    ["brevi", "assenso_controvoglia", ["mi dai ragione controvoglia","sei d accordo anche se ti pesa","dimmi che ho ragione controvoglia"], [
      "Purtroppo sì.", "Uno a te.", "Con riserva.", "A denti stretti.", "Non ci abituare."
    ]]
  ];
  (g.GeremTopicPacks ??= []).push(...topics.map(([category,id,aliases,lines])=>({id:"f5_"+id,category,aliases,lines})));
})(globalThis);
