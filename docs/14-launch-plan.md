# Piano di pubblicazione

## Pubblicazione dimostrativa attuale — GitHub Pages

- URL: `https://vincenzomec97-ship-it.github.io/adriana-napolitano-architettura/`;
- repository pubblico: `vincenzomec97-ship-it/adriana-napolitano-architettura`;
- deploy automatico da `main` tramite GitHub Actions;
- export statico nella cartella `out/`;
- `NEXT_PUBLIC_BASE_PATH=/adriana-napolitano-architettura`;
- modulo dimostrativo senza trasmissione o conservazione di dati;
- rollback tramite precedente deployment Pages o `git revert`.

Questa pubblicazione serve come demo portfolio gratuita. Per l'uso commerciale
definitivo restano consigliati dominio e account hosting controllati da Adriana.

## Modalità raccomandata per il sito definitivo — Netlify Free

### Vantaggi

- Collegamento con repository GitHub.
- Deploy automatico.
- HTTPS.
- Dominio personalizzato futuro.
- Anteprime delle modifiche.
- Supporto a Next.js e siti statici.
- Possibile gestione dei form.

### Limiti

- Piano soggetto a limiti e condizioni da ricontrollare al momento del lancio.
- Funzioni e build consumano quote.
- Proprietà e accessi dell’account devono essere organizzati.
- Un export statico e un sito Next con runtime hanno comportamenti diversi.

### Uso consigliato

Account di produzione controllato da Adriana, con Vincenzo invitato come collaboratore se il piano lo consente.

## Alternativa — GitHub Pages

### Vantaggi

- Gratuito.
- Integrato con il repository.
- HTTPS e dominio personalizzato.
- Ottimo per un export completamente statico.

### Limiti

- Nessun backend nativo.
- Modulo tramite servizio esterno.
- Configurazione dei path da verificare.
- Meno adatto se il progetto usa funzioni Next specifiche.

## Alternativa futura — Cloudflare Pages

Adatta a distribuzione statica e funzioni leggere, ma introduce una piattaforma aggiuntiva e una configurazione meno familiare. Verrà considerata soltanto se offre un vantaggio concreto.

## Fasi di lancio

### 1. Preparazione repository

- Repository pubblico solo dopo pulizia completa.
- Licenza e nota sul progetto.
- README.
- `.gitignore`.
- `.env.example`.
- Materiali privati esclusi.
- Branch di release e cronologia chiara.

### 2. Configurazione build

- Comando installazione.
- Comando build.
- Directory di output.
- Versione Node.
- Variabili di ambiente.
- Strategia form.
- Deploy di anteprima.

Variabili predisposte:

- `NEXT_PUBLIC_SITE_URL`: obbligatoria per generare canonical, URL social,
  sitemap e dati strutturati con il dominio effettivo;
- `GOOGLE_SITE_VERIFICATION`: facoltativa, soltanto se si sceglie la verifica
  HTML di Search Console;
- `NEXT_PUBLIC_CONTACT_FORM_ENDPOINT`: necessaria solo quando verrà collegato
  il servizio reale del modulo.

Senza un URL pubblico valido la build resta volontariamente `noindex`, il file
`robots.txt` blocca i crawler e la sitemap non elenca URL. Questo impedisce che
un’anteprima o una configurazione incompleta vengano indicizzate per errore.

### 3. Controllo pre-produzione

- Checklist completa.
- Contenuti e crediti approvati da Adriana.
- Test legali indicati come da verificare.
- Form collegato e provato.
- Metadata e immagine social.
- Sitemap e robots.
- Performance e accessibilità.

### 4. Pubblicazione iniziale gratuita

- Sottodominio Netlify temporaneo.
- HTTPS.
- Canonical coerente con URL temporaneo o strategia noindex durante revisione.
- Nessun invio a motori finché il sito non è approvato.

### 5. Dominio futuro

- Acquisto da account controllato da Adriana.
- DNS.
- Dominio primario e redirect.
- HTTPS.
- E-mail professionale coerente.
- Aggiornamento canonical, Open Graph, sitemap e analytics.

### 6. Motori di ricerca

- Verifica proprietà.
- Invio sitemap.
- Controllo indicizzazione.
- Controllo dati strutturati.
- Monitoraggio errori.

## Stato delle pagine legali

Privacy e Cookie sono bozze dimostrative con `noindex`. Prima del lancio reale
occorre completare indirizzo del titolare, hosting, servizio form, destinatari,
trasferimenti, tempi di conservazione e strumenti effettivamente caricati. Un
banner di consenso verrà implementato soltanto se l’audit rileverà strumenti
non essenziali che lo richiedono.

## Piano di rollback

- Ogni release viene identificata da commit e tag.
- In caso di errore si ripubblica il deploy precedente dall’hosting.
- Il codice si recupera con un nuovo branch dal commit stabile.
- Non si usa `git reset --hard` come procedura ordinaria.
- Correzioni urgenti vengono documentate e reintegrate nel branch principale.

## Manutenzione

### Mensile

- Verifica form.
- Controllo link e richieste.
- Aggiornamento contenuti se necessario.

### Trimestrale

- Dipendenze e sicurezza.
- Search Console.
- Performance.
- Backup e accessi.

### Annuale

- Dati professionali.
- Privacy e cookie.
- Dominio.
- Posizionamento e servizi.
- Case study e risultati reali.
