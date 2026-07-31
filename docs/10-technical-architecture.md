# Architettura tecnica

## Alternative valutate

| Alternativa | Difficoltà | Prestazioni e SEO | Manutenzione e crescita | Deploy | Valore portfolio |
|---|---|---|---|---|---|
| HTML, CSS e JavaScript | Bassa | Ottime se ben costruito | Semplice, ma più manuale per contenuti e pagine ripetute | Molto semplice | Dimostra solide basi |
| React con Vite | Media | Buone, ma richiede attenzione per metadata e contenuto statico | Buona componentizzazione | Semplice | Dimostra React e frontend |
| Next.js con TypeScript | Medio-alta | Ottime possibilità per pagine statiche, metadata e routing | Forte base per crescita e internazionalizzazione | Semplice su host compatibili; export statico portabile | Dimostra progetto completo e architettura moderna |

## Scelta approvata

**Next.js con TypeScript, App Router, CSS Modules e variabili CSS.**

### Motivi

- Pagine statiche adatte a SEO e performance.
- Routing chiaro per progetti e articoli.
- Metadata gestibili per pagina.
- Componenti riutilizzabili.
- Struttura pronta per l’inglese.
- Esperienza rilevante per il portfolio.
- Nessun bisogno di Tailwind.

## Modalità di rendering

Prima versione orientata alla generazione statica e, se compatibile con tutte le funzionalità, all’export statico.

### Conseguenze

- Le pagine dinamiche di progetti e articoli devono essere generate in build.
- Le immagini devono essere pre-ottimizzate o usare una strategia compatibile con l’hosting.
- Il modulo non può dipendere da una Server Action se si usa un export completamente statico.
- Funzioni basate sulla richiesta del visitatore non saranno disponibili nell’export.

La scelta finale tra export statico puro e runtime Next supportato da Netlify sarà verificata con un prototipo minimo prima dello sviluppo completo.

## Gestione contenuti

- File Markdown o dati strutturati versionati nel repository.
- Front matter per titolo, slug, metadata, stato, ruolo, team e immagini.
- Nessun CMS nella prima versione.
- Struttura separata per progetti, articoli, servizi e contenuti globali.
- Guida editoriale per modifiche future.

## Struttura indicativa

```text
app/
components/
content/
  projects/
  journal/
  services/
lib/
public/
  images/
  documents/
styles/
tests/
docs/
```

La struttura reale verrà approvata dopo il setup tecnico.

## Internazionalizzazione

- Italiano unico contenuto pubblicato nella prima versione.
- Contenuti preparati per non essere scritti direttamente nei componenti.
- Spazio per futura struttura `/en`.
- Nessun selettore lingua finché la traduzione non esiste.
- `hreflang` aggiunto soltanto con pagine equivalenti complete.

## Form

Campi approvati:

- nome;
- e-mail;
- telefono facoltativo;
- tipo di progetto o richiesta;
- località;
- fase del progetto;
- budget indicativo facoltativo;
- tempistica;
- messaggio;
- consenso privacy obbligatorio.

### Requisiti

- validazione client e servizio;
- messaggi chiari;
- loading, errore e successo;
- honeypot e time trap;
- invio reale soltanto dopo scelta e configurazione del servizio;
- endpoint tramite variabile di ambiente quando necessario.

### Implementazione corrente

Il componente client `components/contact/ContactForm.tsx` gestisce:

- validazione accessibile prima dell’invio;
- messaggi associati ai campi e focus sul primo errore;
- conteggio del messaggio, loading e prevenzione del doppio invio;
- honeypot escluso da tastiera e tecnologie assistive;
- time trap minimo di tre secondi;
- conferma dimostrativa quando l’endpoint non è configurato;
- invio JSON HTTPS quando esiste `NEXT_PUBLIC_CONTACT_FORM_ENDPOINT`;
- eventi tecnici senza nome, e-mail, telefono, località, budget o messaggio.

La validazione client migliora l’esperienza ma non sostituisce validazione,
sanitizzazione, rate limiting e protezioni lato servizio. Queste diventano
obbligatorie quando viene scelto l’endpoint reale.

## Ambiente e sicurezza

- `.env.example` senza segreti.
- `.env` ignorato.
- Nessuna credenziale nel client.
- Dipendenze minime e controllate.
- Aggiornamenti di sicurezza documentati.
- Validazione e sanitizzazione lato servizio.
- Policy di sicurezza da valutare in base all’hosting.

## Livello eventi analytics

- Registro tipizzato e indipendente dal fornitore in `lib/analytics.ts`.
- Coda esclusivamente in memoria, limitata a 100 eventi.
- Nessun cookie, storage, endpoint o script esterno nella configurazione
  corrente.
- Eventi DOM `site:analytics` pronti per un adattatore futuro subordinato alle
  verifiche su privacy e consenso.
- Whitelist di parametri che esclude i dati personali del modulo.
- Debug locale facoltativo tramite `NEXT_PUBLIC_ANALYTICS_DEBUG=true`.

## Generazione della guida PDF

Il PDF pubblico viene prodotto con ReportLab dalla stessa fonte JSON usata
dalla pagina web. Il comando riproducibile è:

```bash
python scripts/generate-guide-pdf.py
```

Il file finale viene scritto in `public/downloads/`. La verifica usa Poppler
per renderizzare tutte le pagine e `pdfplumber` per controllare il testo. La
pagina web resta la versione accessibile primaria perché il PDF generato non è
un documento PDF/UA taggato.

## Sistema di movimento della Home

`components/motion/ScrollRevealController.tsx` è una piccola isola client che
osserva gli elementi `data-reveal` con `IntersectionObserver`. Quando un
elemento entra nel viewport, aggiunge lo stato visibile e interrompe
l’osservazione. Il cleanup disconnette l’observer e rimuove gli attributi.

Il sistema:

- non usa librerie di animazione;
- non registra listener continui sullo scroll;
- lascia i contenuti visibili prima dell’attivazione JavaScript;
- non si attiva con `prefers-reduced-motion: reduce`;
- usa CSS scroll-driven soltanto come miglioramento progressivo dello sfondo;
- anima `transform`, `opacity` e `clip-path` senza modificare il layout;
- mantiene fotografie reali o AI già registrate come contenuto visivo.

## Hosting

### Raccomandato — Netlify Free

- Deploy da Git.
- HTTPS e dominio personalizzato.
- Supporto a siti statici e Next.js.
- Possibilità di gestire form.
- Budget iniziale nullo, entro i limiti del piano.

### Alternativa — GitHub Pages

- Hosting statico gratuito.
- Dominio e HTTPS.
- Form necessariamente esterno.
- Compatibile soltanto con output statico.

### Alternativa futura — Cloudflare Pages

- Distribuzione statica e funzioni opzionali.
- Maggiore configurazione iniziale.

Vercel Hobby non è raccomandato per il sito professionale reale se le condizioni del piano gratuito non consentono l’uso commerciale.

## Decisione sulla pubblicazione

- Repository pubblico nel profilo GitHub di Vincenzo, dopo esclusione dei sorgenti privati.
- Account di produzione e futuro dominio intestati o controllati da Adriana.
- Vincenzo mantiene il codice e documenta aggiornamenti e passaggio di consegne.

## Controlli prima del setup

- Versioni correnti di Node, Next.js, React e strumenti.
- Compatibilità Netlify/Next.
- Strategia immagini.
- Strategia form.
- Licenze dei font.
- Build e deploy di prova.

Nessun pacchetto verrà installato prima dell’approvazione dello sviluppo.
