# Strategia SEO

## Obiettivo

Intercettare persone che stanno valutando un intervento su un immobile esistente e accompagnarle da una domanda informativa a una richiesta di consulenza.

La SEO non sarà misurata soltanto con il traffico. I segnali più utili saranno:

- visite qualificate alle pagine servizio;
- lettura dei case study;
- download della guida;
- apertura e invio del modulo;
- richieste coerenti con servizi e territorio.

## Territorio

- **Primario:** Milano e Lombardia.
- **Secondario:** tutta Italia, per immobili e incarichi compatibili.

Il testo userà “con base a Milano” finché non esisterà una sede aperta al pubblico. Non verranno creati indirizzi, sedi o schede locali fittizie.

## Cluster di ricerca

### Commerciale locale

- architetto restauro Milano
- architetto ristrutturazione Milano
- architetto immobili storici Milano
- consulenza architetto Milano ristrutturazione

### Servizi e specializzazione

- restauro architettonico
- progettazione edifici storici
- ristrutturazione immobili storici
- recupero dimore storiche
- riqualificazione edificio esistente
- consulenza immobile da restaurare

### Informativo

- cosa verificare prima di ristrutturare
- come ristrutturare una casa antica
- pratiche per immobile vincolato
- tempi ristrutturazione
- budget ristrutturazione casa storica
- materiali compatibili restauro
- come scegliere un architetto

Le formulazioni definitive verranno controllate su risultati di ricerca aggiornati. Non saranno inventati volumi o difficoltà delle keyword.

## Intenti

| Intento | Bisogno | Contenuto | CTA |
|---|---|---|---|
| Informativo iniziale | Capire il problema | Journal, guida, FAQ | Scarica la checklist |
| Valutativo | Confrontare approcci e professionisti | Studio, Metodo, Progetti | Scopri come lavoro |
| Commerciale | Cercare un servizio | Servizi e case study | Richiedi una prima valutazione |
| Navigazionale | Cercare Adriana | Home e Studio | Contatta Adriana |
| Collaborazione | Valutare competenze | Studio e Progetti | Proponi una collaborazione |

## On-page

Ogni pagina avrà:

- un obiettivo principale;
- title unico;
- meta description descrittiva;
- un solo H1;
- gerarchia H2-H3 coerente;
- URL breve e leggibile;
- contenuto originale;
- CTA pertinente;
- almeno due collegamenti interni utili, dove sensato;
- immagini con dimensioni dichiarate e alt text contestuale.

## Prime proposte di metadata

| Pagina | Title indicativo | Meta description indicativa |
|---|---|---|
| Home | Architettura e restauro a Milano \| Adriana Napolitano | Architettura, restauro e ristrutturazione di immobili con una storia. Scopri progetti, metodo e come richiedere una prima valutazione. |
| Studio | Profilo, formazione e collaborazioni \| Adriana Napolitano | Conosci formazione, sensibilità progettuale ed esperienze di Adriana Napolitano, architetta con base a Milano. |
| Servizi | Restauro e ristrutturazione \| Servizi di architettura | Restauro, valorizzazione, ristrutturazione e consulenza preliminare per immobili esistenti, dimore importanti e luoghi storici. |
| Progetti | Progetti di architettura e restauro \| Adriana Napolitano | Progetti accademici di restauro, riuso e trasformazione dell’esistente, presentati con stato, contributo e crediti trasparenti. |
| Metodo | Metodo di progettazione \| Adriana Napolitano | Le fasi per comprendere un immobile, definire priorità e costruire un percorso progettuale chiaro. |
| Journal | Journal \| Restauro, ristrutturazione e materiali | Guide e approfondimenti per affrontare con maggiore consapevolezza il recupero di un immobile. |
| Primo articolo | Ristrutturare una casa storica: da dove iniziare | Sette verifiche preliminari su documenti, tutela, stato dell’immobile, priorità, competenze, budget e primo confronto. |
| FAQ | FAQ \| Restauro, ristrutturazione e primo contatto | Risposte su servizi, territorio, primo contatto, costi, tempi e natura accademica dei progetti pubblicati. |
| Guida | Checklist per ristrutturare un immobile storico | Dieci verifiche per ordinare documenti, domande e priorità prima di ristrutturare un immobile storico. |
| Contatti | Richiedi una prima consulenza \| Adriana Napolitano | Racconta il tuo immobile, la località, le esigenze e le tempistiche per ricevere una prima valutazione. |

I title verranno verificati per lunghezza e corrispondenza con la pagina durante la fase contenuti.

### Metadata dei progetti pubblicati

| Pagina | Title |
|---|---|
| Palazzo Ducale di Castelpoto | Palazzo Ducale di Castelpoto \| Progetto di restauro |
| Chiesa del Carmine | Chiesa del Carmine ad Airola \| Progetto di restauro |
| Ex ospedale Leonardo Bianchi | Ex ospedale Leonardo Bianchi \| Progetto di riqualificazione |
| Viale Palmiro Togliatti | Viale Palmiro Togliatti \| Progetto urbano |

Le descrizioni specificano sempre la natura accademica del lavoro e il relativo
ambito, evitando intenti di ricerca legati a opere realmente costruite.

## Collegamenti interni

- Ogni servizio collega almeno un progetto pertinente.
- Ogni progetto collega il servizio e il metodo.
- Ogni articolo collega una pagina commerciale e un contenuto correlato.
- FAQ collega direttamente servizio o contatto.

### Cluster editoriale implementato

Il primo articolo intercetta un intento informativo iniziale: l’utente non sta
ancora chiedendo un preventivo, ma vuole capire quali verifiche precedono una
ristrutturazione di una casa storica. La pagina conduce verso il Metodo e una
richiesta di contatto senza forzare keyword o promesse.

L’URL è descrittivo e stabile:
`/journal/da-dove-iniziare-ristrutturare-casa-storica/`.

La FAQ copre obiezioni ad alta rilevanza per la conversione e collega le pagine
commerciali. Il dato strutturato `Article` è stato implementato sul contenuto
editoriale completo. `FAQPage` non viene usato: le linee guida attuali di Google
riservano la relativa visualizzazione avanzata a casi limitati e il markup non
aggiungerebbe un vantaggio affidabile a questo progetto.
- Home distribuisce autorevolezza alle pagine principali.
- Breadcrumb aiuta orientamento e struttura.

## SEO tecnica

- Rendering statico delle 19 pagine pubbliche e tecniche.
- HTML semantico e contenuto disponibile senza attendere animazioni.
- Title e description unici per ogni URL indicizzabile.
- Canonical assoluti generati da `NEXT_PUBLIC_SITE_URL`.
- `sitemap.xml` generata da pagine, progetti e articoli reali; Privacy e Cookie
  ne restano escluse perché `noindex`.
- `robots.txt` consente la scansione soltanto quando esiste un URL pubblico
  valido e collega la sitemap.
- Protezione pre-lancio: senza dominio o con `localhost`, tutte le pagine sono
  `noindex`, `robots.txt` usa `Disallow: /` e la sitemap resta vuota.
- Pagina 404 utile.
- Redirect da documentare se cambiano URL.
- Open Graph e Twitter Card con URL e immagini assoluti.
- Immagine social dedicata 1200 × 630, derivata temporaneamente dall’immagine
  atmosferica AI e registrata tra gli asset.
- Gestione lingua italiana e futura inglese con `hreflang` quando la traduzione esisterà realmente.
- Nessun URL inglese vuoto o duplicato nella prima release.

## Dati strutturati

Implementati:

- `Person` per Adriana, con soli dati professionali pubblici e verificati;
- `WebSite` sulla Home;
- `ProfilePage` sulla pagina Studio;
- `BreadcrumbList` sui quattro case study e sull’articolo;
- `Article` per il contenuto completo del Journal, con data di modifica
  esplicita e senza inventare una data di pubblicazione.

Non implementati:

- `ProfessionalService`: il tipo generico risulta deprecato in Schema.org e
  inoltre non è disponibile un indirizzo professionale verificato;
- `LocalBusiness`: verrebbe aggiunto solo in presenza di sede pubblica e dati
  reali coerenti;
- `FAQPage`: non appropriato alla funzione attuale della pagina;
- recensioni, rating, premi, incarichi o risultati non documentati.

I blocchi JSON-LD vengono emessi soltanto quando `NEXT_PUBLIC_SITE_URL` contiene
un dominio pubblico. In locale non vengono prodotti URL fittizi.

### Pagine di servizio legale e 404

Privacy e Cookie usano `noindex, follow` finché restano bozze dimostrative. La
404 restituisce status HTTP 404, offre collegamenti a Home, Progetti e Contatti
e viene esclusa dall’indice. La guida resta indicizzabile e collega Journal,
Home e Contatti.

Non saranno aggiunti rating, recensioni, premi o sedi inventati.

## Immagini

- Formati moderni, con fallback se necessario.
- Larghezze responsive e compressione controllata.
- Nomi descrittivi.
- Alt text che descrive funzione e contenuto, non un elenco di keyword.
- Didascalie e crediti per gli elaborati.
- Lazy loading sotto la prima schermata.
- Immagine principale caricata con priorità soltanto se utile.

## SEO locale

Prima del lancio:

- riferimenti coerenti a Milano;
- telefono, e-mail e area operativa uniformi;
- pagina contatti chiara;
- valutazione futura di un profilo attività soltanto se conforme alle regole e supportato da una presenza reale;
- nessuna recensione fittizia.

## Monitoraggio futuro

- Google Search Console o strumento equivalente.
- Controllo indicizzazione e sitemap.
- Query, pagine, CTR e conversioni assistite.
- Aggiornamento dei contenuti.
- Verifica annuale di metadata, dati strutturati e link.

## Verifica tecnica eseguita

Il 31 luglio 2026 sono state provate due build statiche:

1. senza URL pubblico: `noindex`, `Disallow: /`, sitemap vuota e nessun JSON-LD;
2. con dominio pubblico simulato: canonical, immagine social assoluta, 14 URL in
   sitemap, `Person`, `WebSite`, `ProfilePage`, `BreadcrumbList` e `Article`.

Lint, TypeScript e build di produzione sono stati completati senza errori dopo
l’aggiunta della modalità statica richiesta da Next.js per `robots.txt` e
`sitemap.xml`.

Prima del lancio reale:

- impostare `NEXT_PUBLIC_SITE_URL` nel provider di hosting;
- eseguire nuovamente la build;
- provare un URL nel Rich Results Test;
- controllare la pagina con URL Inspection;
- inviare `/sitemap.xml` in Search Console;
- sostituire l’immagine social AI quando sarà disponibile una fotografia
  autentica autorizzata.

## Riferimenti ufficiali consultati

- [Next.js — generateMetadata](https://nextjs.org/docs/app/api-reference/functions/generate-metadata)
- [Next.js — sitemap.xml](https://nextjs.org/docs/app/api-reference/file-conventions/metadata/sitemap)
- [Google Search — title link](https://developers.google.com/search/docs/appearance/title-link)
- [Google Search — snippet e meta description](https://developers.google.com/search/docs/appearance/snippet)
- [Google Search — dati strutturati](https://developers.google.com/search/docs/appearance/structured-data/intro-structured-data)
- [Google Search — Breadcrumb](https://developers.google.com/search/docs/appearance/structured-data/breadcrumb)
- [Google Search — ProfilePage](https://developers.google.com/search/docs/appearance/structured-data/profile-page)
- [Schema.org — ProfessionalService](https://schema.org/ProfessionalService)
