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

## Scena tridimensionale della Home

`components/motion/ArchitecturalHeroScene.tsx` è l’unica isola client dedicata
al 3D. Il componente importa Three.js dinamicamente dopo l’hydration e costruisce
un portale con geometrie procedurali, senza GLTF, texture o chiamate esterne.

Il renderer:

- usa un solo canvas trasparente;
- limita il pixel ratio a 1,75 su desktop e 1,25 sugli schermi compatti;
- aggiorna dimensioni e camera tramite `ResizeObserver`;
- sospende il ciclo con `IntersectionObserver` quando è fuori vista;
- rilascia geometrie, materiali, renderer e listener allo smontaggio;
- evita l’inizializzazione sui dispositivi con due core logici o meno;
- non viene inizializzato con `prefers-reduced-motion: reduce`;
- lascia visibile l’immagine statica se WebGL o JavaScript non sono disponibili.

Three.js è l’unica dipendenza di produzione introdotta per le animazioni. I
tipi `@types/three` sono presenti soltanto nello sviluppo.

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

- Versioni correnti di Node, Next.js, React, Three.js e strumenti.
- Compatibilità Netlify/Next.
- Strategia immagini.
- Strategia form.
- Licenze dei font.
- Build e deploy di prova.

Nessun pacchetto verrà installato prima dell’approvazione dello sviluppo.
