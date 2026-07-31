# Design system

## Direzioni valutate

### A. Editoriale e sofisticata

**Concetto:** una pubblicazione di architettura contemporanea.
**Colori:** avorio, blu notte, rosa-lilla come accento.
**Tipografia:** serif espressiva per titoli e sans leggibile per interfaccia.
**Immagini:** ampie, calibrate, con didascalie.
**Griglia:** editoriale asimmetrica ma ordinata.
**Animazioni:** reveal, ritmo tipografico, transizioni morbide.
**Vantaggi:** autorevolezza e forte percezione di design.
**Rischi:** può risultare distante o sacrificare usabilità se estremizzata.
**Pubblico:** residenziale di pregio e interlocutori professionali.

### B. Contemporanea e tecnologica

**Concetto:** precisione digitale e disegno parametrico.
**Colori:** blu profondo, bianco freddo, accenti elettrici.
**Tipografia:** sans geometrica e mono per dettagli.
**Immagini:** diagrammi, griglie, viste tecniche.
**Griglia:** modulare e rigorosa.
**Animazioni:** linee, coordinate, trasformazioni controllate.
**Vantaggi:** comunica precisione e competenze digitali.
**Rischi:** meno adatta al rapporto umano e alla materia storica.
**Pubblico:** studi, imprese e concorsi.

### C. Materica e legata al territorio

**Concetto:** tracce, superfici, stratificazioni e memoria.
**Colori:** avorio, carbone, rosa polveroso e toni minerali.
**Tipografia:** serif calda con sans sobria.
**Immagini:** dettagli, texture, mani, strumenti, contesti.
**Griglia:** solida con sovrapposizioni limitate.
**Animazioni:** maschere, texture leggere, segni disegnati.
**Vantaggi:** vicinanza e coerenza con il restauro.
**Rischi:** può diventare rustica o nostalgica.
**Pubblico:** proprietari di immobili storici e residenze importanti.

## Direzione scelta

**Ibrido A + C:** struttura editoriale sofisticata, resa più umana da materia, tracce e dettagli del territorio.

La direzione B resterà presente soltanto nei micro-dettagli tecnici, nelle linee e nei dati di progetto.

## Lettura e intensità

- `DESIGN_VARIANCE: 7`
- `MOTION_INTENSITY: 6`
- `VISUAL_DENSITY: 3`

La composizione può essere asimmetrica, ma deve collassare in una colonna ordinata sotto i 768 px. Il movimento è presente soltanto quando comunica gerarchia, racconto, feedback o cambio di stato.

## Palette iniziale

| Token | Valore indicativo | Uso |
|---|---|---|
| Navy 900 | `#0F1923` | Testi forti, header, fondi scuri |
| Mist 050 | `#F4F3F6` | Fondo principale freddo |
| Lilac 300 | `#E2C2F2` | Accento di brand |
| Surface 100 | `#E9E6EC` | Superfici leggere |
| Graphite 600 | `#4D5259` | Testo secondario e campione |
| White | `#FFFFFF` | Testo sul campione grafite |
| Error light | `#8F2535` | Errori su fondo chiaro, contrasto 7,65:1 |
| Error dark | `#FF9AAA` | Errori su fondo scuro, contrasto 8,83:1 |
| Success | superficie neutra + accento di brand | Conferma senza introdurre un colore estraneo |

Le combinazioni principali sono state verificate il 30 luglio 2026 e superano il contrasto AAA. Il lilla non viene usato come testo piccolo senza la variante scura `#713487`.

## Tipografia

### Scelta

- **Newsreader:** titoli, payoff, citazioni e wordmark tipografico iniziale.
- **Figtree:** corpo, menu, moduli, dati e informazioni.
- Entrambi sono caricati con `next/font` e incorporati nella build.
- Newsreader è giustificato dal carattere editoriale e dalla specializzazione sul patrimonio. Non viene usato come semplice segnale di lusso.
- Il wordmark SVG definitivo sarà originale e distinto dalla firma legale.

### Scala indicativa

| Ruolo | Mobile | Desktop |
|---|---:|---:|
| Display | 44-56 px | 80-120 px |
| H1 | 40-48 px | 64-88 px |
| H2 | 32-40 px | 48-64 px |
| H3 | 24-28 px | 30-36 px |
| Corpo grande | 18-20 px | 20-22 px |
| Corpo | 16-18 px | 17-18 px |
| Didascalia | 14 px | 14-15 px |

Le dimensioni useranno valori fluidi controllati. Testi operativi mai sotto 14 px.

## Spaziatura

Sistema basato su multipli coerenti:

- 4 px per micro-regolazioni;
- 8, 12, 16, 24 e 32 px per componenti;
- 48, 64, 96 e 144 px per sezioni, adattati al viewport.

## Griglia e container

- Mobile-first.
- 4 colonne mobile, 8 tablet, 12 desktop.
- Margini minimi 20 px mobile.
- Container leggibile per testo, più ampio per progetti.
- Lunghezza delle righe di testo generalmente tra 55 e 75 caratteri.
- Breakpoint definiti dal contenuto, non da dispositivi specifici.

## Forma e tema

- Sistema principalmente a spigoli netti, senza card arrotondate generiche.
- Gerarchia costruita con spazio, linee e immagini.
- Tema automatico chiaro/scuro tramite variabili CSS.
- Una sola famiglia cromatica per pagina: fondo, superfici e immagini non producono cambi di tema arbitrari tra sezioni.

## Componenti

### Header e menu

- Logo/wordmark, navigazione, CTA.
- Header stabile ma non ingombrante.
- Stato corrente visibile.
- Menu mobile con focus intrappolato e tasto Escape.

### Pulsanti e link

- Primario pieno.
- Secondario delineato o testuale.
- Area interattiva minima adeguata al tocco.
- Hover non indispensabile alla comprensione.
- Focus ben visibile e non rimosso.

### Card progetto

- Immagine, titolo, luogo, anno, tipologia e stato.
- Credito e carattere accademico visibili nel dettaglio.
- Hover con immagine o linea, senza spostamenti che causano layout shift.

### Moduli

- Label persistenti.
- Testo di aiuto vicino al campo.
- Errore associato semanticamente.
- Stato loading, successo e fallimento.
- Nessun placeholder usato al posto della label.
- Griglia a due colonne su desktop e una colonna su mobile.
- Campi facoltativi dichiarati esplicitamente.
- Focus sul primo errore e stato finale annunciato.

### Altri componenti

- Intro pagina.
- Sezione editoriale.
- Timeline del metodo.
- Dati progetto.
- Galleria accessibile.
- Accordion FAQ.
- Callout guida.
- Breadcrumb.
- Footer.

## Immagini e video

- Rapporti coerenti ma non rigidi per gli elaborati.
- `object-fit` usato soltanto quando non taglia informazioni importanti.
- Niente autoplay con audio.
- Video eventuali con controlli e poster.
- Ogni asset ha larghezza, altezza, alt e credito.

## Comportamento mobile

- Composizioni asimmetriche semplificate.
- Testi display ridotti senza perdere gerarchia.
- Gallerie trasformate in sequenze verticali leggibili.
- Parallax disattivato o ridotto.
- Form in una colonna.
- Nessun contenuto essenziale soltanto su hover.
