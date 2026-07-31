# Checklist di test

## Ambiente

- [x] Versioni di Node e dipendenze registrate.
- [ ] Installazione pulita completata.
- [x] Server di sviluppo funzionante.
- [x] Build di produzione completata.
- [x] Output statico verificato con il sottopercorso GitHub Pages.
- [x] Nessuna credenziale trovata nel controllo locale.
- [x] `.env.example` completo e privo di segreti.

## Viewport

- [x] 320 px.
- [x] 375 px.
- [x] 430 px.
- [x] 768 px.
- [x] 1024 px.
- [x] 1440 px.
- [ ] Schermi molto larghi senza righe o immagini fuori controllo.
- [ ] Orientamento verticale e orizzontale.

## Browser

- [ ] Chrome/Chromium recente.
- [ ] Firefox recente.
- [ ] Safari/WebKit compatibile.
- [ ] Edge recente.
- [ ] Browser mobile disponibile.

## Navigazione

- [ ] Logo porta alla Home.
- [ ] Menu desktop completo.
- [ ] Menu mobile completo.
- [ ] Stato pagina corrente.
- [ ] Escape e gestione focus.
- [ ] Back e forward.
- [ ] Breadcrumb.
- [ ] Tutte le CTA.
- [ ] Link interni.
- [ ] Link esterni.
- [ ] Telefono, e-mail e LinkedIn.
- [x] Nessun link vuoto o `#` lasciato per errore.

## Pagine

- [x] Home.
- [x] Studio.
- [x] Servizi.
- [x] Progetti.
- [x] Tre case study completi.
- [x] Progetto complementare.
- [x] Metodo.
- [x] Journal.
- [x] Dettaglio articolo.
- [x] FAQ.
- [x] Contatti.
- [x] Guida e download PDF.
- [x] Privacy.
- [x] Cookie.
- [x] 404.

## Contenuti

- [ ] Ortografia italiana.
- [ ] Tono in prima persona.
- [ ] Dati professionali corretti.
- [ ] Stato accademico visibile.
- [ ] Ruoli e crediti confermati.
- [ ] Nessun risultato inventato.
- [ ] Nessun dato sensibile.
- [ ] Immagini AI non confuse con progetti.
- [ ] Testi legali marcati per revisione.

## Form

- [x] Invio valido in modalità dimostrativa.
- [x] Campi obbligatori.
- [x] E-mail non valida.
- [x] Messaggio troppo breve o troppo lungo.
- [x] Consenso mancante.
- [x] Errori leggibili e collegati.
- [x] Loading.
- [x] Doppio invio impedito.
- [x] Successo dimostrativo distinto dalla conversione reale.
- [x] Errore di rete.
- [x] Errore del servizio.
- [x] Honeypot.
- [x] Time trap.
- [x] Navigazione e compilazione da tastiera.
- [x] Nessun dato personale negli eventi analytics.

## Analytics locale

- [x] Un solo `page_view` al caricamento.
- [x] Apertura menu mobile.
- [x] Apertura FAQ.
- [x] Click telefono.
- [x] Visualizzazione progetto con slug.
- [x] Avvio modulo.
- [x] Errore di validazione del modulo.
- [x] Nessun cookie, storage o invio di rete.
- [x] Modalità debug disattivata dopo il test.
- [ ] Collegamento e consenso dello strumento reale, rinviati al lancio.

## Accessibilità

- [x] Skip link presente e focalizzabile.
- [x] Landmark sulle pagine campione.
- [x] Un H1 e gerarchia senza salti sulle pagine campione.
- [x] Focus globale visibile.
- [x] Ordine focus del menu e del modulo.
- [x] Contrasto dei token principali.
- [ ] Zoom 200%.
- [x] Reflow senza overflow esterno fino a 320 px.
- [ ] Screen reader sui flussi principali.
- [x] Alt text e immagini decorative sulle pagine campione.
- [ ] Didascalie delle tavole.
- [x] Stato del form annunciato.
- [x] Movimento ridotto verificato nel codice; test browser dedicato rinviato.
- [x] Touch target principali; checkbox estesa dall'etichetta cliccabile.

## Animazioni

- [x] Nessun contenuto bloccato dal sipario o dai reveal.
- [x] Hero fotografica senza layout shift osservato.
- [x] Apertura e reveal adattati a 390 x 844 px.
- [ ] Modalità reduced motion.
- [x] Interazione al puntatore non contiene informazioni esclusive.
- [ ] Transizioni pagina con back/forward.
- [ ] Performance su dispositivo medio.
- [x] Elementi rimossi dall’observer dopo il primo reveal.
- [x] Contenuti visibili senza `IntersectionObserver` o JavaScript.

## SEO

- [x] Title unico sulle pagine di contenuto.
- [x] Meta description presente sulle pagine di contenuto.
- [x] Un H1 per pagina.
- [x] Canonical nella build pubblica.
- [x] URL leggibili.
- [x] Open Graph.
- [x] Immagine social.
- [x] Otto blocchi di dati strutturati validi.
- [x] Sitemap con 14 URL.
- [x] Robots pubblico coerente con la sitemap.
- [x] 404 con stato corretto.
- [x] Collegamenti interni e risorse: 63 URL senza errori.
- [x] Alt text sulle pagine campione.
- [ ] Nessuna pagina inglese incompleta indicizzata.

## Performance

- [ ] Immagini responsive.
- [x] Compressione dei due asset di progetto più pesanti.
- [x] Dimensioni dichiarate nei componenti immagine verificati.
- [x] Lazy loading sotto la prima schermata verificato nel codice.
- [x] Font incorporati e caricati tramite `next/font`.
- [x] Nessuna libreria motion o canvas; JavaScript client limitato alle interazioni necessarie.
- [x] Nessun errore console sulla Home con motion editoriale.
- [x] Nessuna richiesta fallita nell'anteprima GitHub Pages.
- [x] Lighthouse registrato per Home, Progetti e Contatti.
- [ ] Core Web Vitals documentati in ambiente reale quando disponibile.

## Analytics e consenso

- [ ] Nessuno script prima della scelta approvata.
- [ ] Eventi una sola volta.
- [ ] Consenso accettato.
- [ ] Consenso rifiutato.
- [ ] Revoca del consenso.
- [ ] Ambiente di test escluso.
- [ ] Nessun PII.

## Report finale

- [x] Controlli superati.
- [x] Problemi corretti.
- [x] Problemi aperti.
- [x] Materiali mancanti.
- [x] Metriche con data e strumento.
- [x] Suggerimenti futuri.
