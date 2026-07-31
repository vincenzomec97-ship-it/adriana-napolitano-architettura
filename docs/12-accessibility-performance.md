# Accessibilità e performance

## Obiettivi

- Esperienza utilizzabile da tastiera, touch e tecnologie assistive.
- Contrasto visivo coerente con WCAG 2.2 livello AA per i requisiti applicabili.
- Movimento ridotto per chi lo richiede.
- Caricamento rapido su rete mobile e dispositivi non recenti.
- Misure reali documentate, non dichiarazioni generiche.

L’accessibilità completa non può essere garantita da un singolo punteggio automatico. I controlli automatici saranno integrati da test manuali.

## Semantica

- Un solo `main` per pagina.
- Landmark per header, nav, main e footer.
- Heading in ordine logico.
- Link e pulsanti usati per la funzione corretta.
- Skip link verso il contenuto.
- Lingua della pagina dichiarata.
- Breadcrumb con struttura comprensibile.
- Stato accademico e crediti espressi come testo, non soltanto visivamente.

## Navigazione da tastiera

- Ordine del focus coerente.
- Focus sempre visibile.
- Menu mobile apribile e chiudibile da tastiera.
- Escape chiude dialoghi o pannelli.
- Focus riportato al controllo di apertura.
- Nessuna trappola involontaria.
- Gallerie e accordion gestibili senza mouse.

## Moduli

- Label esplicite.
- Campi obbligatori identificati nel testo e semanticamente.
- Istruzioni prima dell’errore.
- Messaggi collegati al campo.
- Riepilogo degli errori quando utile.
- Stato di invio annunciato senza spostamenti inattesi.
- Autocomplete corretto per dati comuni.
- Consenso privacy separato e comprensibile.
- Prevenzione spam che non obblighi l’utente a risolvere prove inaccessibili.

### Verifica del modulo Contatti

- Tutti i controlli visibili hanno label persistenti.
- L’ordine da tastiera segue l’ordine visivo e salta l’honeypot.
- Il primo campo non valido riceve focus dopo l’invio.
- Gli errori sono associati tramite `aria-describedby` e `aria-invalid`.
- La conferma usa uno stato annunciabile e distingue simulazione e invio reale.
- I colori di errore misurano 7,65:1 in tema chiaro e 8,83:1 in tema scuro.
- Con movimento ridotto non risultano animazioni attive.

## Contrasto e colore

- Testo normale con contrasto adeguato.
- Stati non comunicati soltanto dal colore.
- Focus contrastato su fondi chiari e scuri.
- Overlay sulle immagini verificati in tutte le varianti.
- Rosa-lilla usato come accento, non come testo debole.

## Immagini

- Alt text descrittivo per immagini informative.
- Alt vuoto per elementi puramente decorativi.
- Didascalie e crediti visibili dove necessari.
- Elaborati complessi accompagnati da una sintesi testuale.
- Immagini di testo evitate; per le tavole, le informazioni principali sono replicate in HTML.

## Movimento

- Supporto globale a `prefers-reduced-motion`.
- Nessun contenuto dipende dall’animazione.
- Autoplay evitato.
- Parallax e movimenti ampi disattivati in modalità ridotta.
- Transizioni brevi e non lampeggianti.
- Il sipario iniziale è decorativo e usa `aria-hidden`.
- Titolo, descrizione, CTA, immagini e didascalie restano contenuti HTML.
- Nessuna animazione intercetta tastiera, focus o scorrimento verticale.
- Con movimento ridotto il sipario non appare e i contenuti sono già visibili.

## Budget di performance iniziale

I valori sono obiettivi da verificare sul sito reale:

| Area | Obiettivo |
|---|---|
| JavaScript iniziale | Minimo necessario per interazione e animazioni |
| Immagine hero | Responsive, compressa e dimensionata |
| Font | Pochi file, pesi essenziali, preload selettivo |
| Layout shift | Nessuna immagine o font senza spazio riservato |
| Third-party | Nessuno strumento non indispensabile al lancio |
| Animazioni | Transform/opacity, SVG semplificati |

### Budget specifico del motion editoriale

- nessuna dipendenza di animazione e nessun canvas;
- un solo `IntersectionObserver` condiviso;
- reveal eseguiti una volta e poi rimossi dall’observer;
- nessun listener continuo su `scroll` o `pointermove`;
- trasformazioni limitate a `transform`, `opacity` e `clip-path`;
- sfondo scroll-driven come miglioramento progressivo;
- immagini con dimensioni riservate per evitare layout shift.

## Core Web Vitals

Target orientativi da misurare:

- LCP entro la soglia “good”.
- CLS entro la soglia “good”.
- INP entro la soglia “good”.

I valori finali dipenderanno da hosting, rete, dispositivo, immagini, font e servizi esterni. Verranno riportate data, pagina, ambiente e strumento della misurazione.

## Tecniche previste

- Generazione statica.
- Immagini responsive.
- Lazy loading sotto la prima schermata.
- Dimensioni dichiarate.
- Font self-hosted e sottoinsiemi quando possibile.
- Caricamento differito delle animazioni avanzate.
- Riduzione del JavaScript client.
- Nessuna libreria duplicata.
- Caching e compressione dell’hosting.

## Verifiche

### Automatiche

- Lighthouse.
- axe o controllo equivalente.
- Validazione HTML dove utile.
- Analisi bundle.
- Controllo link e metadata.

### Manuali

- Tastiera completa.
- Zoom 200% e reflow.
- Contrasto e focus.
- Screen reader su percorsi chiave.
- Movimento ridotto.
- Test su smartphone reale.
- Rete rallentata.
- Form con errori, successo e fallimento.

## Report

Ogni problema avrà:

- pagina e componente;
- gravità;
- passaggi per riprodurlo;
- impatto;
- correzione applicata;
- stato finale;
- eventuale limite ancora aperto.

## Audit eseguito il 31 luglio 2026

Ambiente: Chromium integrato, server locale Next.js, viewport da 320 a 1440 px,
controlli statici del codice e build di produzione. Il test riguarda la versione
locale e non sostituisce le misure sul dominio pubblicato.

### Controlli superati

- tutte le pagine campione hanno un solo `main`, un solo H1 e titoli unici;
- nessuna immagine senza attributo `alt`, nessun ID duplicato e nessun controllo
  di modulo privo di etichetta nelle pagine verificate;
- nessun overflow della pagina a 320, 375, 430, 768, 1024 e 1440 px;
- menu mobile: apertura, focus sul primo collegamento, chiusura con Escape e
  ritorno del focus al pulsante;
- invio non valido: focus sul primo campo errato, `aria-invalid` e
  `aria-describedby` coerenti;
- contrasto dei token principali: da 7,12:1 a 16,09:1 nei temi chiaro e scuro;
- focus globale visibile e supporto statico a `prefers-reduced-motion`;
- area cliccabile del consenso privacy affidata all'intera etichetta, alta 63 px;
- `npm audit --omit=dev`: zero vulnerabilità di produzione note.

### Problemi corretti

| Gravità | Problema | Correzione | Stato |
|---|---|---|---|
| Critica | `next dev` e `next build` contemporanei potevano corrompere i file generati e produrre 404 sulle route interne | Controllo `precheck` che blocca la build se il server di sviluppo è attivo; procedura riportata nel README | Risolto |
| Importante | Descrittore del wordmark a 10,88 px | Dimensione portata a 12 px senza cambiare gerarchia o composizione | Risolto |
| Importante | Le due immagini di progetto più pesanti erano servite senza ottimizzazione runtime nell'export statico | Ricompressione WebP a pari dimensioni: Castelpoto da 615,6 a 487,2 KB; Togliatti da 354,0 a 272,3 KB | Risolto |

La ricompressione riduce i due file di circa 210 KB complessivi senza differenze
visive rilevanti nel confronto a risoluzione originale.

### Dati della build statica

Misura locale sui file prodotti, prima della compressione HTTP dell'hosting:

| Pagina | Immagini iniziali | Immagini differite | CSS referenziato | JavaScript referenziato |
|---|---:|---:|---:|---:|
| Home | 249,7 KB | 7 immagini | 36,0 KB | 640,7 KB |
| Progetti | 487,2 KB | 4 immagini | 25,2 KB | 640,0 KB |

Il totale JavaScript è il peso non compresso dei chunk referenziati e include il
runtime Next.js condiviso: non equivale ai byte trasferiti con Brotli o gzip. La
misura serve come base comparativa; i valori di rete e rendering saranno
registrati dopo il deploy.

### Limiti ancora aperti

- Lighthouse e Core Web Vitals non sono dichiarati: richiedono una build servita
  in condizioni stabili e, per i dati reali, il dominio pubblicato;
- screen reader, Safari/WebKit, Firefox, zoom browser al 200%, dispositivo mobile
  reale e rete rallentata restano nel blocco di test finale;
- l'hosting dovrà essere verificato per compressione HTTP e caching;
- l'immagine Castelpoto resta vicina a 500 KB per preservare la leggibilità della
  tavola accademica: ulteriori riduzioni richiederebbero varianti responsive o un
  servizio immagini, da valutare soltanto dopo le misure di produzione.
