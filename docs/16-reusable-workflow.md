# Workflow riutilizzabile per futuri clienti

Questo documento trasforma il progetto in un metodo. Ogni fase produce un risultato verificabile e richiede un’approvazione proporzionata all’impatto.

## 1. Primo contatto

### Domande

- Qual è il problema che il sito deve risolvere?
- Qual è l’azione più importante che un visitatore deve compiere?
- Chi prende le decisioni?
- Quali sono budget, scadenza e vincoli?
- Il sito è nuovo o sostituisce qualcosa?
- Chi sarà proprietario di dominio, hosting e account?

### Materiali

- Presentazione dell’attività.
- Contatti.
- Logo e identità esistente.
- Sito e social.
- Servizi.
- Portfolio o prodotti.
- Dati disponibili.

### Approvazione

- Perimetro del progetto.
- Obiettivi.
- Referenti.
- Modalità di lavoro.

## 2. Discovery e ricerca

### Domande al cliente

#### Brand

- Come si chiama il brand e perché?
- Quali valori deve esprimere?
- Come non deve apparire?
- Quali parole usa o evita?
- Qual è la storia verificabile?

#### Pubblico

- Chi è il cliente ideale?
- Quale situazione sta vivendo?
- Quali paure, obiezioni e priorità possiede?
- Come sceglie un professionista?
- Quali alternative considera?

#### Offerta

- Quali servizi sono davvero disponibili?
- Quale servizio è prioritario?
- Quali requisiti rendono una richiesta adatta?
- Qual è il percorso dalla richiesta all’incarico?
- Cosa non è incluso?

#### Contenuti

- Quali prove esistono?
- Quali casi si possono pubblicare?
- Chi possiede immagini e testi?
- Quali crediti e autorizzazioni servono?
- Chi approverà i contenuti?

#### Tecnologia e gestione

- Chi aggiornerà il sito?
- Serve un CMS?
- Esistono integrazioni?
- Quali account sono disponibili?
- Quali obblighi privacy esistono?

### Ricerca

- Concorrenti diretti e indiretti.
- Risultati di ricerca e intenti.
- Pattern del settore.
- Riferimenti visivi.
- Requisiti normativi da far verificare.
- Prestazioni e accessibilità dei riferimenti.

### Output

- Brief.
- Personas.
- Posizionamento.
- Rischi.
- Glossario.
- Decision log.

### Approvazione

- Pubblico.
- Proposta di valore.
- Servizi.
- Obiettivo di conversione.

## 3. Strategia e architettura informativa

### Attività

- Sitemap.
- User flow.
- Obiettivo di ogni pagina.
- CTA.
- Piano contenuti.
- Funnel.
- SEO iniziale.
- Analytics.

### Controlli

- Ogni pagina ha un motivo per esistere.
- Nessun contenuto importante è duplicato.
- Il percorso verso il contatto è breve.
- Le obiezioni principali ricevono risposta.
- Le keyword seguono l’intento, non la ripetizione.

### Approvazione

- Sitemap.
- Funzioni.
- Contenuti richiesti.
- Funnel.

## 4. Direzione creativa

### Materiali da presentare

- Almeno tre direzioni realmente diverse.
- Concetto.
- Palette.
- Tipografia.
- Immagini.
- Griglia.
- Animazioni.
- Vantaggi, rischi e pubblico.

### Controlli

- Coerenza con il brand.
- Differenziazione.
- Contrasto.
- Leggibilità.
- Disponibilità delle licenze.
- Fattibilità tecnica.

### Approvazione

- Una direzione.
- Eventuali elementi combinati.
- Limiti del motion.

## 5. Design system e prototipo

### Attività

- Token.
- Tipografia.
- Spaziatura.
- Griglia.
- Componenti.
- Stati.
- Responsive.
- Form.
- Prototipo dei flussi principali.

### Controlli

- Mobile-first.
- Tastiera.
- Focus.
- Errori.
- Contrasti.
- Contenuti reali o realistici.

### Approvazione

- Design system.
- Home.
- Pagina tipo.
- Mobile.

## 6. Architettura tecnica

### Decisioni

- Stack.
- Rendering.
- CMS.
- Hosting.
- Form.
- Analytics.
- Gestione immagini.
- Lingue.

### Criteri

- Competenza del team.
- SEO.
- Performance.
- Manutenzione.
- Costi.
- Crescita.
- Portabilità.

### Output

- ADR.
- Struttura repository.
- `.env.example`.
- Piano sicurezza.
- Piano deploy.

### Approvazione

- Stack e costi.
- Servizi esterni.
- Proprietà degli account.

## 7. Sviluppo incrementale

Per ogni blocco:

1. spiegare cosa si realizza;
2. spiegare perché;
3. elencare file interessati;
4. implementare;
5. indicare come verificare;
6. registrare problemi;
7. chiedere approvazione per il passaggio successivo.

### Ordine consigliato

- Setup.
- Fondazioni e design system.
- Layout globale.
- Home.
- Pagine interne.
- Contenuti.
- Form.
- Animazioni.
- SEO.
- Analytics.
- Accessibilità e performance.

### Git

- Branch dedicati.
- Commit piccoli e descrittivi.
- Nessun segreto.
- Tag delle release.
- Ripristino tramite branch o revert, non modifiche distruttive.

## 8. SEO

### Prima dello sviluppo

- Intenti.
- Architettura.
- URL.
- contenuti.

### Durante

- HTML semantico.
- Metadata.
- immagini.
- linking interno.
- dati strutturati.

### Prima del lancio

- sitemap.
- robots.
- canonical.
- Open Graph.
- redirect.
- validazione.

### Dopo

- indicizzazione.
- query.
- aggiornamento contenuti.
- opportunità locali.

## 9. Marketing e conversione

### Attività

- Funnel.
- CTA.
- Modulo.
- Lead magnet.
- Conferme.
- Nurturing.
- Piano canali.
- Eventi.

### Controlli

- Richiesta breve e comprensibile.
- Nessun consenso preselezionato.
- Nessun dato inutile.
- Prossimo passaggio esplicito.
- Conversioni tecniche distinte da risultati commerciali.

### Lead magnet riutilizzabile

- Mantenere una sola fonte per pagina e file scaricabile.
- Dichiarare se il download è libero o richiede dati.
- Non iscrivere automaticamente a comunicazioni marketing.
- Tracciare il download senza dati personali.
- Verificare leggibilità del PDF tramite rendering di ogni pagina.
- Conservare uno script di generazione riproducibile.
- Personalizzare problema, checklist, CTA e fonti per ogni cliente.

### Pagine legali riutilizzabili

- Fotografare gli strumenti realmente attivi, non una configurazione ideale.
- Elencare sempre dati mancanti e decisioni da completare.
- Ripetere l’audit dopo deploy, cambio hosting o nuova integrazione.
- Richiedere revisione professionale prima della pubblicazione reale.

## 10. Test e approvazione

### Test

- Viewport.
- Browser.
- Tastiera.
- Screen reader.
- Form.
- Errori.
- Animazioni.
- SEO.
- performance.
- build.
- console.
- link.

### Output

- Report con superati, corretti, aperti e materiali mancanti.

### Approvazione

- Contenuti.
- Funzioni.
- Dati pubblici.
- Limitazioni.
- Pubblicazione.

## 11. Lancio

- Backup.
- Deploy di anteprima.
- Dominio e DNS.
- HTTPS.
- Form reale.
- Analytics e consenso.
- sitemap.
- strumenti motori.
- smoke test.
- comunicazione del lancio.

## 12. Consegna

- Account.
- README.
- guida aggiornamenti.
- report.
- credenziali tramite canale sicuro.
- formazione.
- manutenzione.
- accettazione firmata o registrata.

## 13. Manutenzione

### Tecnica

- Dipendenze.
- sicurezza.
- uptime.
- form.
- backup.
- dominio.

### Contenuti e SEO

- Nuovi casi.
- aggiornamento dati.
- contenuti.
- link.
- query.
- metadata.

### Marketing

- qualità dei lead.
- funnel.
- campagne autorizzate.
- test.
- report.

## Elementi da personalizzare per ogni cliente

- Obiettivi.
- Pubblico.
- proposta di valore.
- servizi.
- tono.
- direzione visiva.
- pagine.
- conversione.
- stack.
- CMS.
- hosting.
- form.
- analytics.
- privacy.
- SEO.
- canali.
- manutenzione.
- livello di autonomia.

## Regola finale

Non iniziare una fase costosa o difficile da invertire senza un’approvazione esplicita. Ogni scelta deve indicare significato, alternative, raccomandazione e impatto.
