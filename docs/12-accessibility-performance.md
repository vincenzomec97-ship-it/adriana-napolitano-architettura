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
