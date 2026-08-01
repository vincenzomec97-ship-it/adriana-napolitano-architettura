# Adriana Napolitano — Architettura e restauro

Sito professionale di Adriana Napolitano e progetto portfolio di Vincenzo
Meccariello.

[Demo online](https://vincenzomec97-ship-it.github.io/adriana-napolitano-architettura/) ·
[Case study](https://vincenzomec97-ship-it.github.io/VinMec-portfolio/projects/adriana-architettura/) ·
[Portfolio](https://vincenzomec97-ship-it.github.io/VinMec-portfolio/) ·
[Repository](https://github.com/vincenzomec97-ship-it/adriana-napolitano-architettura)

![Home desktop](./docs/assets/screenshots/home-desktop.png)

> **Progetto dimostrativo per portfolio.** La professionista è reale, mentre i
> lavori iniziali sono accademici e dichiarati come non realizzati. Il modulo è
> una simulazione: non trasmette né conserva dati.

Il sito è destinato a diventare una presenza professionale reale. I case study
iniziali derivano da progetti accademici e saranno identificati chiaramente
come non realizzati, con ruoli e crediti.

## Panoramica

Progetto multidisciplinare che unisce strategia, architettura dell'informazione,
UI/UX, sviluppo frontend, SEO tecnica, accessibilità, documentazione e handover.
L'obiettivo è trasformare materiali iniziali eterogenei in una presenza digitale
editoriale, credibile e pronta a evolvere con lavori professionali reali.

## Problema e soluzione

**Problema.** Organizzare biografia, servizi, progetti e contenuti di approfondimento
senza presentare i lavori accademici come opere costruite o attribuire al sito
funzioni esterne non ancora attive.

**Soluzione.** Una struttura statica di 21 route, con quattro pagine progetto,
tre case study completi, design system editoriale e note di trasparenza. Metadata,
sitemap, robots, Open Graph e dati strutturati sono generati insieme alle pagine;
form e analytics restano predisposti ma non collegati a servizi esterni.

## Ruolo personale

Vincenzo Meccariello ha curato strategia, user flow, architettura informativa,
UI/UX, design system, sviluppo Next.js/React/TypeScript, SEO tecnica, controlli
di accessibilità, workflow GitHub Actions e documentazione per la consegna.

## Stato

Setup tecnico, pagine editoriali, modulo dimostrativo, pagine legali, guida PDF,
animazioni editoriali, SEO tecnica, analytics locale, audit finale e workflow
di pubblicazione completati.

## Risultato

- 21 route statiche e responsive;
- quattro pagine progetto, con tre case study completi;
- identità editoriale e design system personalizzato;
- animazioni CSS e API native con `prefers-reduced-motion`;
- modulo accessibile in modalità dimostrativa, predisposto per un endpoint reale;
- SEO tecnica, sitemap, robots, Open Graph e dati strutturati;
- 17 eventi analytics anonimi predisposti senza fornitore esterno;
- checklist PDF e versione web accessibile;
- documentazione completa di strategia, UX, SEO, marketing, test e handover.

## Stack

- Next.js 16
- React 19
- TypeScript
- CSS Modules e CSS custom
- Generazione statica

Tailwind, CMS, analytics e servizi esterni non sono presenti nella prima base.

## Requisiti

- Node.js 20.9 o successivo, precedente a Node 25
- npm

Per il deploy è indicato Node.js 22.

## Installazione

```bash
npm install
```

## Sviluppo

```bash
npm run dev
```

Aprire `http://localhost:3000`.

## Controlli

```bash
npm run lint
npm run typecheck
npm run build
```

Per eseguire tutti i controlli:

```bash
npm run check
```

Arrestare prima il server di sviluppo con `Ctrl+C`. Il controllo preliminare
blocca il comando se rileva `next dev` attivo, evitando che sviluppo e build
scrivano contemporaneamente nella cartella generata `.next`.

La build statica viene generata nella cartella `out/`.

## Rigenerare la checklist PDF

Il PDF pubblico deriva da `content/guide/it.json`, la stessa fonte usata dalla
pagina web:

```bash
python scripts/generate-guide-pdf.py
```

Lo script richiede Python, ReportLab e i font Arial e Georgia disponibili su
Windows. Dopo ogni modifica il PDF deve essere renderizzato e controllato
pagina per pagina. La versione web resta il riferimento accessibile primario.

## Variabili di ambiente

Copiare `.env.example` in `.env.local` e compilare soltanto le variabili
necessarie. Non inserire chiavi, password o credenziali nel repository.

### Modulo di contatto

Senza `NEXT_PUBLIC_CONTACT_FORM_ENDPOINT` il modulo simula caricamento e
conferma, ma non trasmette né salva i dati inseriti. La simulazione genera
`form_demo_complete`, che non deve essere conteggiato come conversione.

Per l’invio reale occorre configurare un endpoint HTTPS compatibile con JSON,
validazione e sanitizzazione lato servizio. Prima del lancio devono essere
verificati informativa privacy, conservazione dei dati, antispam e risposta
reale dell’endpoint.

### URL pubblico e indicizzazione

`NEXT_PUBLIC_SITE_URL` deve contenere l’origine pubblica completa, per esempio
`https://nome-sito.netlify.app`. Durante la build genera canonical, URL Open
Graph, sitemap e dati strutturati assoluti.

`NEXT_PUBLIC_BASE_PATH` serve soltanto quando il sito è pubblicato in una
sottocartella. Per GitHub Pages vale `/adriana-napolitano-architettura`; su un
dominio proprio deve restare vuota.

Se la variabile manca o contiene `localhost`, il progetto applica `noindex`,
blocca i crawler in `robots.txt`, lascia vuota la sitemap e non pubblica JSON-LD
con URL incompleti. È una protezione intenzionale: prima del lancio impostare
l’URL reale e ricostruire il sito.

`GOOGLE_SITE_VERIFICATION` è facoltativa e serve soltanto se si sceglie la
verifica HTML di Google Search Console. Non contiene una chiave privata.

### Analytics e conversioni

Il sito prepara eventi anonimi in una coda temporanea, ma non carica strumenti
analytics e non invia dati a servizi esterni. Gli eventi possono essere
ispezionati durante lo sviluppo impostando:

```text
NEXT_PUBLIC_ANALYTICS_DEBUG=true
```

La variabile deve restare vuota nella pubblicazione. Prima di collegare GA4,
Plausible o un altro fornitore occorre verificare configurazione, privacy,
cookie e consenso applicabile. Nome, e-mail, telefono, località, budget e
messaggio del modulo non possono essere inviati agli analytics.

## Materiali privati

CV, portfolio PDF, file InDesign, firma legale e sorgenti originali del cliente
non fanno parte del repository pubblico. Verranno pubblicati soltanto asset
selezionati, autorizzati e ottimizzati.

## Documentazione

La strategia completa è disponibile nella cartella [`docs`](./docs).

Include brief, personas, sitemap e user flow, design system, piano SEO,
architettura tecnica, tracking plan, checklist di test, lancio e handover.

## Accessibilità

- struttura semantica e gerarchia dei titoli verificate;
- navigazione da tastiera e focus visibile;
- testi alternativi e componenti con nomi accessibili;
- contrasto e layout responsive controllati;
- animazioni ridotte o disattivate con `prefers-reduced-motion`;
- guida disponibile anche come pagina HTML accessibile.

## Limitazioni e sviluppi futuri

**Limitazioni attuali:** modulo dimostrativo senza trasmissione o salvataggio,
analytics anonimi soltanto predisposti, progetto ospitato su sottocartella GitHub
Pages e portfolio iniziale composto principalmente da lavori accademici.

**Sviluppi futuri:** dominio professionale, endpoint form con informativa privacy,
provider analytics privacy-first dopo valutazione del consenso, CMS leggero e
progressiva sostituzione dei materiali accademici con incarichi professionali.

## Pubblicazione

La demo gratuita usa GitHub Pages e viene ricostruita automaticamente a ogni
push su `main` tramite [workflow dedicato](./.github/workflows/deploy-pages.yml).
La build usa Node 22, verifica lint e TypeScript e pubblica la cartella `out/`.

GitHub Pages ospita questa versione come dimostrazione tecnica senza raccolta
dati. Per il sito professionale definitivo sono consigliati Netlify o un hosting
equivalente, dominio controllato da Adriana e modulo reale configurato dopo la
revisione privacy.

## Struttura essenziale

- `app/`: pagine e metadata;
- `components/`: componenti riutilizzabili;
- `content/`: contenuti italiani e registro degli asset;
- `lib/`: SEO, analytics e gestione dei percorsi pubblici;
- `public/`: immagini ottimizzate e checklist PDF;
- `docs/`: brief, strategia, architettura, test, lancio e handover.

## Stato sicurezza dipendenze

Verifica aggiornata al 1 agosto 2026:

- `npm audit`: 0 vulnerabilità note dopo l'aggiornamento della dipendenza
  transitiva `brace-expansion`;
- `.env` e varianti locali sono escluse, mentre `.env.example` resta tracciata;
- CV, sorgenti InDesign e materiali privati sono esclusi esplicitamente;
- il workflow usa permessi minimi per contenuti, Pages e token di deploy.
