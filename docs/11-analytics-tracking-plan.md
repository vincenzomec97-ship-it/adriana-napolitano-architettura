# Piano analytics e conversioni

## Stato iniziale

Il sito sarà predisposto per il tracciamento, ma nessun sistema analytics verrà attivato automaticamente. L’attivazione richiederà:

- scelta dello strumento;
- configurazione della proprietà;
- verifica privacy e cookie;
- consenso quando necessario;
- test degli eventi.

## Principi

- Raccogliere soltanto dati utili.
- Non registrare contenuti del modulo nei sistemi analytics.
- Nomi evento stabili e documentati.
- Consenso rispettato prima di strumenti non essenziali.
- Ambiente di sviluppo escluso dai dati di produzione.
- Dati commerciali reali separati dalle metriche del portfolio.

## Eventi

| Evento | Azione utente | Pagina | Valore | Obiettivo | Strumento futuro | Verifica |
|---|---|---|---|---|---|---|
| `menu_open` | Apre il menu mobile | Tutte | UX | Comprendere uso navigazione | Analytics scelto | Debug e dispositivo reale |
| `project_view` | Apre un progetto | Progetti/Home | Interesse | Misurare prove più utili | Analytics scelto | URL e slug corretti |
| `service_click` | Seleziona un servizio | Home/Progetti/Journal | Intento | Capire il bisogno | Analytics scelto | Nome servizio |
| `method_view` | Raggiunge la parte chiave del metodo | Home/Metodo | Fiducia | Misurare approfondimento | Analytics scelto | Trigger una volta |
| `phone_click` | Seleziona il telefono | Contatti/Footer | Lead | Facilitare contatto | Analytics scelto | Test mobile |
| `email_click` | Seleziona l’e-mail | Contatti/Footer | Lead | Facilitare contatto | Analytics scelto | Test link |
| `form_open` | Inizia la richiesta | Contatti/CTA | Intento alto | Misurare avvio | Analytics scelto | Nessun dato personale |
| `form_validation_error` | Tenta un invio con campi non validi | Contatti | Attrito | Migliorare chiarezza del modulo | Analytics scelto | Solo nome evento e pagina |
| `form_demo_complete` | Completa la simulazione locale | Contatti | Test | Verificare il flusso senza generare una conversione | Debug locale | Mai configurare come conversione |
| `form_submit_success` | Invio confermato dal servizio | Contatti | Conversione | Contare lead tecnici | Analytics scelto | Risposta reale del servizio |
| `form_submit_error` | Invio fallito | Contatti | Attrito | Individuare problemi | Analytics scelto | Tipo generico di errore |
| `guide_request` | Richiede la checklist | Journal/Home | Lead | Interesse informativo | Analytics scelto | Consenso e risposta |
| `guide_download` | Accede al file | Conferma/Journal | Valore | Misurare utilizzo | Analytics scelto | URL e stato download |
| `consultation_click` | Seleziona CTA consulenza | Pagine strategiche | Intento alto | Valutare efficacia CTA | Analytics scelto | Posizione CTA |
| `collaboration_click` | Apre contatto professionale | Studio/Progetti | B2B | Misurare collaborazioni | Analytics scelto | Tipo CTA |
| `faq_open` | Apre una domanda | FAQ/Sezioni | Obiezione | Capire dubbi frequenti | Analytics scelto | ID domanda |
| `outbound_link` | Apre LinkedIn o link esterno | Studio/Footer | Interesse | Misurare uscita utile | Analytics scelto | Dominio destinazione |

## Parametri consentiti

- pagina;
- slug progetto o articolo;
- nome servizio;
- posizione della CTA;
- tipo generico di richiesta;
- tipo generico di errore;
- categoria dispositivo fornita dallo strumento nel rispetto delle impostazioni.

Non inviare:

- nome;
- e-mail;
- telefono;
- località precisa;
- messaggio;
- budget;
- altri dati personali del modulo.

`guide_download` è predisposto nella pagina della checklist con i soli
parametri `page` e `asset`. Il download diretto non raccoglie e-mail e non
costituisce da solo una richiesta commerciale.

## Conversioni

### Primarie

- `form_submit_success` per richiesta consulenza.
- richiesta di collaborazione qualificata, distinta tramite flusso.

`form_demo_complete` non è una conversione e deve rimanere escluso dai report
commerciali.

### Secondarie

- `guide_request`;
- `phone_click`;
- `email_click`;
- visita di un case study seguita da `consultation_click`.

## Strumenti da confrontare prima del lancio

- GA4 con gestione del consenso.
- Soluzione più semplice e orientata alla privacy.
- Analytics eventualmente offerti dall’hosting.

La scelta dipenderà da costo, necessità di cookie, proprietà dei dati e semplicità per Adriana.

## Quality assurance

- Modalità debug in ambiente di test.
- Nessun doppio evento.
- Nessun evento alla sola renderizzazione se non previsto.
- Verifica consenso accettato, rifiutato e revocato.
- Test di successo e fallimento del form.
- Documentazione della versione attiva.

## Report iniziale

Il report mensile potrà contenere:

- visite e provenienza;
- pagine di ingresso;
- progetti e servizi più consultati;
- richieste tecniche ricevute;
- richieste giudicate pertinenti da Adriana;
- principali query organiche;
- problemi osservati nel funnel.

Non verranno presentate come conversioni reali le prove effettuate durante lo sviluppo.
