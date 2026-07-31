# Report finale dei test

Data: 31 luglio 2026

Versione verificata: build statica Next.js 16.2.12

Ambienti: Chromium integrato, Lighthouse 13.4.1 e anteprima locale dell'export GitHub Pages.

## Esito

La build è pubblicabile come progetto dimostrativo. Non sono presenti blocchi
critici noti. Il modulo resta intenzionalmente dimostrativo e non trasmette dati.

## Controlli superati

- lint, TypeScript e build di produzione;
- 21 route Next.js generate e 19 documenti HTML verificati;
- 63 URL interni, immagini, font, script e download controllati: zero errori;
- navigazione reale nel sottopercorso GitHub Pages;
- menu mobile, focus, Escape e percorso verso Studio;
- modulo: focus sul primo campo errato, otto stati non validi associati alle istruzioni;
- viewport 320, 375, 390, 430, 768, 1024, 1440 px senza overflow esterno;
- un solo `main` e un solo H1 sulle pagine indicizzabili campione;
- immagini caricate senza errori e attributi `alt` presenti;
- console senza errori o avvisi nei flussi Home, Studio, Progetti e Contatti;
- canonical, Open Graph e metadata presenti nei 19 documenti HTML;
- 14 URL nella sitemap, robots pubblico e otto blocchi JSON-LD validi;
- nessuna credenziale o sorgente privata tra i file tracciati;
- `npm audit --omit=dev`: zero vulnerabilità note di produzione.

## Lighthouse locale

I valori sono stati ottenuti con throttling mobile sulla build di rilascio servita
da un server Python locale, privo di cache HTTP. Non vanno presentati come dati
di campo o come prestazioni dell'hosting definitivo.

| Pagina | Performance | Accessibilità | Best Practices | SEO | LCP | CLS | TBT |
|---|---:|---:|---:|---:|---:|---:|---:|
| Home | 76 | 100 | 100 | 100 | 7,08 s | 0 | 22 ms |
| Progetti | 78 | 100 | 100 | 100 | 5,96 s | 0 | 20 ms |
| Contatti | 80 | 100 | 100 | 100 | 5,37 s | 0 | 46 ms |

Il LCP locale non raggiunge ancora la soglia “good”. Una parte rilevante deriva
dall'assenza di cache del server di prova e dal runtime condiviso; il valore deve
essere misurato nuovamente sull'URL pubblico. La pagina Progetti è migliorata da
7,23 a 5,96 secondi dopo l'ottimizzazione della tavola principale.

## Problemi corretti

| Gravità | Problema | Correzione | Verifica |
|---|---|---|---|
| Importante | Il nome accessibile del logo non includeva tutto il testo visibile | Rimossa l'etichetta sostitutiva e aggiunto “Home” come testo per screen reader | Audit `label-content-name-mismatch` non più applicabile |
| Importante | Tavola Castelpoto sovradimensionata per l'uso web | Ridotta da 1800 a 1600 px e da 487,2 a 317,7 KB | Confronto visivo e nuovo Lighthouse Progetti |
| Critica, blocco tecnico | Asset assoluti incompatibili con il sottopercorso GitHub Pages | Base path configurabile e helper per gli asset pubblici | 63 risorse controllate, zero errori |

## Problemi e limiti ancora aperti

- verifica manuale con screen reader reale;
- Safari/WebKit e Firefox su dispositivi reali;
- zoom browser al 200% e orientamento orizzontale su hardware reale;
- Core Web Vitals di campo, disponibili soltanto dopo traffico sufficiente;
- LCP da ricontrollare sull'hosting con cache e compressione;
- modulo reale, antispam lato servizio e consenso da configurare prima di
  raccogliere dati;
- privacy e cookie da validare professionalmente prima dell'uso commerciale;
- immagini AI atmosferiche da sostituire se saranno disponibili fotografie
  autorizzate definitive.

## Verifica dopo la pubblicazione

URL: `https://vincenzomec97-ship-it.github.io/adriana-napolitano-architettura/`

- workflow GitHub Pages completato con installazione, lint, TypeScript, build e deploy;
- Home, Studio, immagini e sitemap rispondono in HTTPS con stato 200;
- canonical e `index, follow` coerenti con l'URL pubblico;
- console pubblica senza errori o avvisi;
- cache HTML GitHub Pages rilevata con `max-age=600`.

### Lighthouse sul sito pubblico

| Pagina | Performance | Accessibilità | Best Practices | SEO | LCP | CLS | TBT |
|---|---:|---:|---:|---:|---:|---:|---:|
| Home | 89 | 100 | 100 | 100 | 3,35 s | 0 | 20 ms |
| Progetti | 92 | 100 | 100 | 100 | 3,29 s | 0 | 20 ms |

Le misure live migliorano sensibilmente rispetto al server locale. L'LCP resta
appena oltre la soglia “good” e sarà ricontrollato dopo eventuale dominio e
hosting definitivo; la Home mantiene intenzionalmente una breve apertura
editoriale approvata dall'utente.

## Integrazione nel portfolio

- progetto inserito in prima posizione tra i lavori principali;
- card collegata a sito, repository e case study;
- pagina pubblica:
  `https://vincenzomec97-ship-it.github.io/VinMec-portfolio/projects/adriana-architettura/`;
- case study verificato a 390 e 1440 px senza overflow o immagini mancanti;
- Lighthouse case study live: 87 performance, 100 accessibilità, 100 Best
  Practices e 100 SEO, con TBT pari a 0 ms;
- pull request portfolio unita: `VinMec-portfolio#4`.

## Materiali verificabili per il portfolio

- 21 route statiche;
- quattro pagine progetto, di cui tre case study completi;
- 17 eventi analytics predisposti senza fornitore esterno;
- tre pagine campione con accessibilità, Best Practices e SEO Lighthouse a 100;
- CLS pari a zero e TBT compreso tra 20 e 46 ms nei test locali;
- 63 risorse interne controllate senza errori;
- documentazione strategica, tecnica, SEO, marketing e handover completa.
