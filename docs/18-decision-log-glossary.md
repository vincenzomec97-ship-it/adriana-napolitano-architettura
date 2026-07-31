# Decision log e glossario

## Decisioni

| ID | Decisione | Alternative | Motivo | Impatto | Stato |
|---|---|---|---|---|---|
| ADR-001 | Brand personale “Adriana Napolitano” | Studio immaginario, nome collettivo | Il sito rappresenta una professionista reale | Maggiore trasparenza e identità personale | Approvata |
| ADR-002 | Descrittore “Architettura e restauro” | Inserire “riuso”, descrittore generalista | Più diretto e comprensibile | Posizionamento chiaro | Approvata |
| ADR-003 | Payoff “Nuovi usi per luoghi che hanno già una storia.” | Payoff tecnico o istituzionale | Collega memoria e trasformazione | Guida tono e motion | Approvata |
| ADR-004 | Milano primaria, Italia secondaria | Solo Milano, tutta Italia senza priorità | SEO locale con disponibilità nazionale | Contenuti e metadata territoriali | Approvata |
| ADR-005 | Tre servizi principali | Elenco ampio | Riduce confusione e sostiene la conversione | Sitemap e CTA più semplici | Approvata |
| ADR-006 | Tre case study completi e uno breve | Tutti uguali, meno progetti | Profondità senza ripetizione | Maggiore lavoro editoriale sui primi tre | Approvata |
| ADR-007 | Dichiarare progetti accademici/non realizzati | Omettere lo stato | Evita attribuzioni scorrette | Crediti in ogni case study | Obbligatoria |
| ADR-008 | Direzione editoriale + materica | Solo beige minimal, solo tecnologica | Elegante, vicina e riconoscibile | Design system ibrido | Approvata |
| ADR-009 | Wordmark originale, non firma legale | Pubblicare firma, logo tipografico neutro | Sicurezza e identità | Richiede progettazione specifica | Approvata |
| ADR-010 | Next.js + TypeScript + CSS custom | HTML/JS, React/Vite | SEO, contenuti, crescita e valore portfolio | Setup più strutturato | Approvata |
| ADR-011 | Nessun Tailwind | Tailwind | Preferenza e controllo del design | CSS Modules e token | Approvata |
| ADR-012 | Nessun CMS nella prima versione | Headless CMS | Pochi contenuti e budget nullo | Aggiornamenti tramite repository | Approvata |
| ADR-013 | CSS + Motion | GSAP, Three.js, sole CSS | Buon equilibrio tra qualità e semplicità | Una dipendenza motion | Approvata |
| ADR-014 | Netlify Free come prima scelta | GitHub Pages, Cloudflare, Vercel | Deploy, HTTPS, possibile form e costo iniziale | Verifica limiti al lancio | Approvata |
| ADR-015 | Analytics predisposto ma non attivo | GA4 immediato, nessun piano eventi | Evita cookie e account prematuri | Event layer indipendente | Approvata |
| ADR-016 | Lead magnet senza newsletter automatica | Newsletter, booking | Valore con minore complessità | Consensi ridotti | Approvata |
| ADR-017 | Italiano completo, inglese successivo | Bilingue immediato | Qualità e carico sostenibile | Architettura pronta ma niente pagine vuote | Approvata |
| ADR-018 | Immagini AI solo atmosferiche | Nessuna AI, AI nei case study | Placeholder controllati senza falsare i lavori | Dichiarazione e sostituzione futura | Approvata |
| ADR-019 | Repository pubblico senza sorgenti privati | Pubblicare tutto, repository privato | Portfolio verificabile e privacy | `.gitignore`, asset pubblici ottimizzati | Approvata |
| ADR-020 | Account produzione e dominio controllati da Adriana | Tutto intestato a Vincenzo | Corretta proprietà del sito reale | Handover più solido | Approvata |
| ADR-021 | Override correttivi per PostCSS e Sharp; ESLint 9 mantenuto temporaneamente | `audit fix --force`, ESLint 10, ignorare l’audit | Le dipendenze di produzione possono essere corrette senza downgrade; i plugin Next non dichiarano ancora compatibilità con ESLint 10 | Produzione a zero vulnerabilità note nell’audit del 30 luglio 2026; limite dev documentato e da ricontrollare | Approvata tecnicamente |
| ADR-022 | Newsreader + Figtree tramite `next/font` | Font di sistema, pacchetto font, licenza premium | Unisce editoria, patrimonio e leggibilità senza una nuova dipendenza | Font incorporati nella build, identità più riconoscibile | Approvata tecnicamente |
| ADR-023 | Tema automatico con fondo freddo, blu notte e lilla | Solo chiaro, beige caldo, dark fisso | Rispetta la palette del CV evitando il beige prevedibile | Token chiaro/scuro e contrasti verificati | Approvata tecnicamente |
| ADR-024 | Asset pubblici derivati e registrati, sorgenti originali esclusi | Pubblicare PDF/DOCX, usare soltanto placeholder | Protegge dati personali e mantiene provenienza e crediti | 16 WebP, registro JSON e crediti da confermare | Approvata tecnicamente |
| ADR-025 | Contenuti globali separati in `content/site/it.ts` | Testi dentro i componenti, sistema i18n completo | Facilita manutenzione e futura traduzione senza pubblicare pagine inglesi incomplete | Header, footer e recapiti usano un’unica fonte tipizzata | Approvata tecnicamente |
| ADR-026 | Navigazione breve con cinque voci e CTA unica “Parliamone” | Mega menu, FAQ nel menu principale, più CTA di contatto | Riduce il carico cognitivo e mantiene chiaro il percorso di conversione | FAQ e pagine legali restano nel footer; menu mobile a pannello | Approvata tecnicamente |
| ADR-027 | Ritratto centrato modificato con AI, originale conservato | Solo ritaglio CSS, sostituzione completa del ritratto | Elimina le braccia dall’inquadratura e migliora la centralità mantenendo la fonte disponibile | Nuovo WebP da 1023 x 1537 px e provenienza registrata | Approvata dall’utente |
| ADR-028 | Prefetch disattivato nei link globali dell’export statico | Prefetch automatico, navigazione HTML tradizionale | Il browser test ha rilevato richieste RSC 404 su un server statico generico; le pagine sono leggere e la navigazione resta client-side | Console pulita e meno richieste speculative; possibile latenza minima al primo click | Approvata tecnicamente |
| ADR-029 | Home editoriale in nove sezioni con CTA finale affidata al footer globale | Landing breve, Home enciclopedica, CTA finale duplicata | Rispetta la gerarchia chiarezza, pertinenza, prova, riduzione del rischio e azione | Percorso leggibile verso servizi, progetti, metodo, guida, FAQ e contatto | Approvata tecnicamente |
| ADR-030 | Motion iniziale della Home realizzato con CSS nativo | Installare subito Motion, pagina statica | Gli effetti richiesti sono semplici e CSS evita una dipendenza prematura | Hero, reveal e hover accessibili; Motion resta disponibile per il blocco avanzato | Approvata tecnicamente |
| ADR-031 | Titolo Home breve “La storia da abitare.” con payoff completo nel footer | Payoff completo come H1, titolo puramente descrittivo | Il titolo breve resta entro due righe e lascia visibili CTA e immagine nella prima schermata | Migliore gerarchia visiva senza cambiare il payoff del brand | Approvata tecnicamente |
| ADR-032 | Pagina Studio derivata dal CV con ruoli e periodi, senza indirizzi o nomi personali di terzi | Pubblicare il CV integrale, biografia generica | Costruisce fiducia con dati verificabili rispettando privacy e fase professionale | Collaborazioni dichiarate come tali; sorgente DOCX esclusa dal sito pubblico | Approvata tecnicamente |
| ADR-033 | Metodo in sei passaggi raggruppati in Capire, Leggere e Progettare | Elenco numerato, processo generico in quattro fasi | Riduce il carico cognitivo e collega ogni attività a una domanda e a un risultato | Percorso utile anche a chi affronta il primo progetto | Approvata tecnicamente |
| ADR-034 | Studio biografico e Metodo procedurale con composizioni differenti | Riutilizzare la stessa struttura della Home, pagine testuali uniformi | Le pagine hanno obiettivi diversi ma condividono lo stesso design system | Maggiore riconoscibilità senza ripetizione dei layout | Approvata tecnicamente |

| ADR-035 | Servizi organizzati per bisogno, attività, risultato e limite | Elenco di prestazioni, pacchetti con prezzi inventati | Aiuta il cliente a riconoscersi senza promettere un incarico prima della valutazione | Pagina commerciale chiara e compatibile con la fase professionale emergente | Approvata tecnicamente |
| ADR-036 | Indice Progetti completo senza filtri con quattro lavori | Filtri per categoria, carosello, solo tre progetti | Quattro elementi sono già leggibili e un filtro non ridurrebbe il carico cognitivo | Archivio editoriale più semplice; filtri rinviati alla crescita dei contenuti | Approvata tecnicamente |
| ADR-037 | Stato, contributo e crediti visibili su ogni progetto | Nota unica a fondo pagina, attribuzioni implicite | Evita di confondere elaborati accademici e incarichi professionali | Trasparenza ripetuta nel punto in cui l'utente valuta ogni lavoro | Obbligatoria |

| ADR-038 | Quattro URL progetto statici con tre case study completi e una scheda breve | Pagina unica, modali, quattro dettagli identici | Gli URL dedicati sostengono narrazione, SEO e condivisione; Togliatti resta complementare | Quattro pagine generate dallo stesso modello tipizzato con contenuti specifici | Approvata tecnicamente |
| ADR-039 | Contenuti dei progetti derivati dal PDF e formulati soltanto entro quanto documentato | Testi promozionali inventati, sole immagini | Protegge credibilità e distingue capacità dimostrata da risultati costruiti | Contesto, programma e strategie verificabili; nessuna metrica o prestazione inventata | Obbligatoria |
| ADR-040 | Galleria editoriale statica senza carosello | Slider, lightbox immediata, animazioni immersive | Le tavole richiedono spazio, ordine e accesso diretto anche da tastiera e touch | Meno JavaScript, migliore leggibilità e caricamento progressivo | Approvata tecnicamente |
| ADR-041 | Journal iniziale con un articolo completo e temi futuri dichiarati “In preparazione” | Archivio vuoto, articoli brevi fittizi, molte pagine incomplete | Un contenuto realmente utile costruisce più fiducia di un archivio simulato | Un URL editoriale indicizzabile; nuovi articoli aggiungibili dalla struttura tipizzata | Approvata tecnicamente |
| ADR-042 | Dodici FAQ raggruppate con `details` HTML nativo | Accordion JavaScript personalizzato, pagina testuale continua | Il controllo nativo è accessibile da tastiera, leggero e comprensibile | Nessuna dipendenza; risposte collegabili alle pagine pertinenti | Approvata tecnicamente |
| ADR-043 | Fonti istituzionali, data di consultazione e nota di cautela nell’articolo | Testo senza fonti, consulenza normativa implicita | Tutela credibilità e distingue informazione generale da verifica professionale | Revisione periodica necessaria; fonti elencate nella pagina | Obbligatoria |
| ADR-044 | Nessun dato strutturato `FAQPage` o `Article` prima del blocco SEO tecnico | Inserimento immediato, esclusione definitiva | Markup e linee guida devono essere verificati sul contenuto finale | Contenuto già pronto; implementazione rinviata e documentata | Approvata tecnicamente |
| ADR-045 | Modulo guidato con otto campi obbligatori e due facoltativi | Modulo minimo, questionario molto lungo, campi tutti obbligatori | Raccoglie contesto sufficiente senza aumentare inutilmente l’attrito | Telefono e budget facoltativi; richiesta, località, fase e tempistica qualificano il contatto | Approvata tecnicamente |
| ADR-046 | Modalità demo senza trasmissione quando manca l’endpoint | Modulo disabilitato, finto invio indistinguibile, servizio esterno immediato | Permette di verificare UX e stati senza credenziali o trattamento reale di dati | Messaggio esplicito, dati rimossi dallo stato e evento separato dalla conversione | Approvata tecnicamente |
| ADR-047 | Endpoint futuro via variabile pubblica e contratto JSON documentato | Server Action incompatibile con export statico, servizio fissato nel codice | Mantiene l’export statico e consente di scegliere il servizio più avanti | Validazione e sicurezza lato servizio obbligatorie prima del lancio | Approvata tecnicamente |
| ADR-048 | Honeypot e time trap senza CAPTCHA nella prima versione | Nessuna protezione, CAPTCHA di terze parti | Protezione di base accessibile senza cookie o dipendenze esterne | Rate limiting e antispam lato servizio restano necessari per l’invio reale | Approvata tecnicamente |
| ADR-049 | Privacy e Cookie complete ma dichiarate bozze e mantenute `noindex` | Testi generici presentati come definitivi, pagine vuote | Informa sullo stato reale senza simulare conformità legale | Revisione professionale e dati dei fornitori obbligatori prima del lancio | Approvata tecnicamente |
| ADR-050 | Nessun banner cookie nella configurazione senza tracciamento non essenziale | Banner fittizio, analytics immediato | Il consenso deve corrispondere a strumenti reali, non a un elemento decorativo | Audit da ripetere al deploy e a ogni integrazione | Approvata tecnicamente |
| ADR-051 | Guida disponibile senza e-mail nella demo | Finto gate, newsletter immediata, solo articolo | Offre valore senza trattamento prematuro di dati | Pagina indicizzabile, PDF diretto ed evento anonimo di download | Approvata tecnicamente |
| ADR-052 | PDF generato dalla stessa fonte JSON della pagina | Documento manuale separato, solo pagina web | Riduce divergenze e rende l’aggiornamento riproducibile | Script ReportLab, verifica Poppler, pagina web primaria per accessibilità | Approvata tecnicamente |
| ADR-053 | 404 editoriale con tre percorsi di recupero | Pagina standard, redirect automatico | Mantiene tono del brand e aiuta l’utente a riprendere il percorso | Status 404 preservato e pagina esclusa dall’indice | Approvata tecnicamente |
| ADR-054 | Una scena Three.js procedurale nella hero | Immagine statica, movimento editoriale | Prima interpretazione del riferimento Oryzo.ai | Rimossa dopo la revisione visiva perché estranea al carattere dello studio | Superata |
| ADR-055 | Apertura a sipario, fondo materico, reveal nel viewport e hover fotografici con API native | Three.js, GSAP, Motion, sito statico | Traduce il riferimento in ritmo e stratificazione, mantiene l’immagine preferita e riduce il JavaScript | Nessuna dipendenza motion; contenuti e percorsi invariati | Approvata dall’utente |
| ADR-056 | SEO attivata soltanto con URL pubblico valido; identità descritta come `Person`, non come attività locale | Canonical verso localhost, dominio inventato, `ProfessionalService` | Evita indicizzazione accidentale e dati strutturati non verificabili; il tipo generico `ProfessionalService` è deprecato | Variabile di ambiente obbligatoria al deploy; sitemap, robots, social metadata e JSON-LD diventano coerenti con il dominio reale | Approvata tecnicamente |
| ADR-057 | Livello eventi tipizzato, locale e indipendente dal fornitore | GA4 immediato, `dataLayer` globale, nessun evento | Consente di verificare funnel e conversioni senza cookie, credenziali o trasmissione di dati prematura | 17 eventi, whitelist parametri, coda volatile e adattatore futuro soggetto a consenso | Approvata tecnicamente |
| ADR-058 | Impedire la build mentre `next dev` è attivo | Affidarsi alla memoria, separare le directory generate | Next.js usa la stessa `.next` e la scrittura concorrente ha corrotto tipi generati e route locali | `npm run check` esegue un precontrollo e fornisce un messaggio operativo | Approvata tecnicamente |
| ADR-059 | Ricomprimere gli asset WebP più pesanti mantenendo risoluzione e formato | Ridurre dimensioni, aggiungere un servizio immagini, lasciare invariati i file | Le tavole richiedono dettaglio ma l'export statico non genera varianti ottimizzate | Circa 210 KB in meno su due immagini; ulteriori varianti subordinate alle metriche reali | Approvata tecnicamente |
| ADR-060 | Base path configurabile per la demo GitHub Pages | Percorsi assoluti fissi, duplicare il sito, pubblicare soltanto su dominio root | GitHub Pages serve il progetto in una sottocartella mentre il dominio futuro userà la root | Link Next automatici e asset pubblici prefissati tramite helper; una sola base di codice | Approvata tecnicamente |
| ADR-061 | GitHub Pages come hosting gratuito dimostrativo; Netlify o equivalente per il sito definitivo | Netlify immediato, Pages come hosting commerciale permanente | GitHub è già disponibile e adatto alla verifica portfolio, ma il form resta demo e l'account definitivo dovrà essere del cliente | Deploy automatico gratuito ora; migrazione documentata prima della raccolta dati | Approvata tecnicamente |

## Decisioni da prendere durante lo sviluppo

- Font definitivi e licenze.
- Strategia finale export statico o runtime Next su Netlify.
- Servizio reale del modulo.
- Strumento analytics.
- Dominio.
- Testo legale verificato.
- Crediti definitivi dei progetti.
- Eventuale acquisto o produzione di fotografie autentiche.

## Glossario

**ADR**
Registro di una decisione architetturale: scelta, alternative, motivo e conseguenze.

**Build**
Processo che trasforma i file di sviluppo nella versione pubblicabile.

**Call to action (CTA)**
Invito chiaro a compiere un’azione, per esempio richiedere una valutazione.

**Canonical**
Indicazione ai motori dell’URL principale di una pagina.

**CMS**
Sistema che permette di gestire contenuti tramite interfaccia.

**Conversione**
Azione utile completata dall’utente. Non coincide necessariamente con un cliente acquisito.

**CRO**
Miglioramento del percorso per aumentare la probabilità di azioni utili.

**Core Web Vitals**
Metriche relative a caricamento, stabilità visiva e reattività.

**Design system**
Regole, token e componenti riutilizzabili che mantengono coerenza.

**Export statico**
Produzione di file HTML, CSS e JavaScript distribuibili senza server applicativo.

**Funnel**
Sequenza di passaggi dalla scoperta alla conversione.

**Honeypot**
Campo invisibile agli utenti reali usato come protezione di base dallo spam.

**Intento di ricerca**
Obiettivo che l’utente vuole raggiungere con una query.

**Lead magnet**
Contenuto utile offerto in cambio di dati e consenso appropriato.

**Metadata**
Informazioni per motori e condivisioni social, come title e descrizione.

**Event layer**
Strato che assegna nomi e parametri stabili alle azioni utili prima di collegare
uno specifico strumento analytics.

**Motion**
Sistema di animazioni e transizioni dell’interfaccia.

**PII**
Dati che possono identificare direttamente o indirettamente una persona.

**Responsive**
Capacità del layout di adattarsi a dimensioni e modalità di interazione diverse.

**SEO**
Ottimizzazione tecnica e contenutistica per la ricerca organica.

**SERP**
Pagina dei risultati di un motore di ricerca.

**Time trap**
Controllo anti-spam basato sul tempo anormalmente breve di compilazione.

**Three.js**
Libreria JavaScript valutata per la hero e poi rimossa dopo la revisione visiva.

**User flow**
Percorso seguito dall’utente per raggiungere un obiettivo.

**WCAG**
Linee guida internazionali per l’accessibilità dei contenuti web.
