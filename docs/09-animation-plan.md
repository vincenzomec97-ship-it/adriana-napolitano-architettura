# Piano delle animazioni

## Obiettivo

Rendere memorabile il rapporto tra disegno, materia e trasformazione, senza rallentare la comprensione o compromettere accessibilità e prestazioni.

## Principi

- L’animazione deve spiegare gerarchia, continuità o trasformazione.
- Il contenuto resta leggibile anche senza JavaScript.
- Una sola libreria JavaScript per il motion.
- Durate, distanze e sovrapposizioni restano controllate.
- Mobile e dispositivi meno potenti ricevono una versione semplificata.
- `prefers-reduced-motion` viene rispettato in tutto il sito.

## Tecnologia proposta

- CSS per hover, focus, transizioni semplici e stati.
- Three.js per un solo momento tridimensionale distintivo nella Home.
- Nessun GSAP nella prima versione.
- Nessuna seconda libreria JavaScript per il motion.

La scena Three.js è stata approvata dall’utente dopo il confronto con Oryzo.ai.
Il riferimento viene interpretato, non copiato: l’oggetto-prodotto diventa un
portale architettonico procedurale legato a rilievo, materia e restauro.

## Scena Three.js della Home

### Concetto

“Portale in trasformazione” è una maquette composta da piedritti, arco,
chiave, basamento, griglia e linea di quota. Tutte le geometrie sono generate
nel codice: non vengono usati modelli esterni o asset del sito di riferimento.

### Sequenza

- i componenti del portale convergono nella posizione finale all’ingresso;
- il puntatore produce una rotazione contenuta, senza cambiare la funzione dei
  controlli;
- lo scroll modifica leggermente orientamento e altezza della maquette;
- l’oggetto mantiene un movimento ambiente quasi impercettibile;
- fuori dal viewport il ciclo di rendering viene sospeso.

### Versioni adattive

- desktop: scena completa, densità massima limitata a 1,75 DPR;
- schermi compatti: inquadratura più ampia e densità massima 1,25 DPR;
- dispositivi con due core logici o meno: immagine statica;
- movimento ridotto: nessuna inizializzazione Three.js e immagine statica;
- WebGL assente o errore di inizializzazione: immagine statica;
- JavaScript disattivato: immagine e contenuti HTML restano disponibili.

### Scelta tecnica

Viene usato direttamente `three`, caricato dinamicamente nel componente client.
React Three Fiber, GSAP, post-processing, texture esterne e modelli GLTF non
sono necessari per questa scena. La scelta limita dipendenze e richieste di
rete, rende esplicita la gestione del renderer e facilita il controllo delle
risorse.

## Applicazione sulla Home

La Home combina CSS per il movimento editoriale e Three.js soltanto nella
scena tridimensionale principale:

- ingresso coordinato di testo e immagine nella prima schermata, per chiarire la
  gerarchia iniziale;
- reveal leggero delle sezioni tramite scroll-driven animation, solo nei browser
  che la supportano;
- cambi di scala e linee in hover per indicare che servizi e progetti sono
  interattivi;
- animazioni limitate a `transform` e `opacity`;
- contenuto sempre visibile nei browser senza supporto;
- disattivazione automatica con `prefers-reduced-motion`.

Motion per React non viene installato: le interazioni approvate sono coperte da
CSS e Three.js senza aggiungere una seconda libreria di animazione.

## Applicazione su Studio e Metodo

Le pagine interne mantengono un livello di movimento più discreto della Home:

- ingresso coordinato di testo e immagine nella hero;
- lieve spostamento verticale delle sezioni quando entrano nel viewport;
- nessuna opacità iniziale sui contenuti sotto la prima schermata;
- feedback di hover e pressione sui collegamenti;
- disattivazione completa con `prefers-reduced-motion`.

La scelta mantiene continuità con la Home evitando di rallentare pagine
principalmente informative.

## Applicazione su Servizi e Progetti

- Servizi usa ingressi iniziali coordinati e spostamenti verticali discreti per
  accompagnare la lettura delle tre aree.
- Progetti aggiunge un ingrandimento lieve delle immagini al passaggio del
  puntatore, senza nascondere informazioni su touch o tastiera.
- Le immagini mantengono dimensioni dichiarate per evitare layout shift.
- Con movimento ridotto, transizioni e ingrandimenti vengono disattivati.
- Non vengono aggiunti parallax, cursori personalizzati o librerie.

## Applicazione sui case study

- ingresso coordinato di titolo e immagine principale;
- sezioni che accompagnano la lettura con spostamenti verticali discreti;
- gallerie statiche per non interferire con la lettura degli elaborati;
- nessun carosello, zoom obbligatorio o testo nascosto in hover;
- movimento disattivato con `prefers-reduced-motion`.

La priorità è rendere leggibili tavole e processo, non trasformare i progetti
accademici in una presentazione spettacolare priva di contesto.

## Applicazione su Journal e FAQ

- Journal e articolo usano soltanto ingressi iniziali coordinati tra testo e
  immagine.
- La lettura lunga resta statica: indice, paragrafi e fonti non dipendono dallo
  scroll per diventare visibili.
- Le FAQ impiegano il controllo HTML nativo `details` e un feedback visivo
  immediato di apertura e chiusura.
- Con `prefers-reduced-motion: reduce` non viene eseguita alcuna animazione.
- Nessuna libreria aggiuntiva viene introdotta in questo blocco.

## Applicazione su guida, pagine legali e 404

- Guida e pagine legali privilegiano lettura lunga e contenuti sempre visibili.
- La 404 usa un solo ingresso coordinato di codice e messaggio.
- Nessuna animazione è inserita nel PDF.
- Con movimento ridotto tutti gli ingressi vengono disattivati.

## Sistema di motion

| Tipo | Uso | Durata indicativa | Riduzione movimento |
|---|---|---:|---|
| Micro-interazione | Pulsanti, link, controlli | 120-220 ms | Cambio colore o stato immediato |
| Reveal contenuto | Titoli, testi, immagini | 400-700 ms | Contenuto già visibile |
| Transizione sezione | Cambio ritmo | 500-800 ms | Nessuno spostamento |
| Disegno linea | Wordmark e segni tecnici | 700-1400 ms | Linea completa |
| Parallax leggero | Immagini atmosferiche | legato allo scroll | Disattivato |
| Transizione pagina | Continuità tra viste | 250-450 ms | Cambio immediato |

## Animazioni previste

### Wordmark

Un segno originale viene tracciato una sola volta nell’apertura iniziale o in un punto editoriale. Non replica la firma legale.

### Linee tecniche

Linee e coordinate introducono sezioni o collegano dati del progetto. Devono restare leggere e non sembrare un’interfaccia tecnica fittizia.

### Reveal progressivo

Titoli, paragrafi e immagini entrano secondo l’ordine di lettura. Lo sfalsamento è breve per non costringere l’utente ad attendere.

### Maschere sulle immagini

Le immagini possono rivelarsi come fogli, aperture o porzioni di tavola. La maschera non nasconde il contenuto per un tempo significativo.

### Planimetrie che si compongono

Usate soltanto per uno o due momenti importanti, partendo da SVG ottimizzati. Devono derivare dagli elaborati reali.

### Hover dei progetti

Cambio delicato di scala, didascalia o linea. La stessa informazione resta disponibile su touch e tastiera.

### Transizioni tra pagine

Brevi dissolvenze o maschere coerenti. Non devono interferire con back/forward, focus, scroll restoration o lettori di schermo.

## Animazioni escluse

- Cursore personalizzato.
- Scroll hijacking.
- Testi continuamente in movimento.
- Caricamenti artificiali.
- Altri effetti 3D puramente decorativi oltre alla scena approvata.
- Più animazioni concorrenti nella stessa schermata.
- Parallax forte su mobile.

## Budget tecnico

- Caricamento differito delle funzioni non essenziali.
- Un solo canvas e nessun asset 3D scaricato.
- Rendering sospeso quando la scena esce dal viewport.
- DPR limitato per evitare di moltiplicare inutilmente i pixel su mobile.
- SVG semplificati.
- Nessun video pesante nella prima schermata.
- Animazioni basate su transform e opacity quando possibile.
- Controllo di main thread, frame rate e consumo sui dispositivi reali.

## Verifica

- Navigazione completa con movimento ridotto.
- Test su smartphone di fascia media.
- Nessun contenuto bloccato se l’animazione fallisce.
- Focus non spostato o perso durante le transizioni.
- Nessun layout shift prodotto da reveal o immagini.
