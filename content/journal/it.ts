import type { JournalArticle, JournalContent } from "./types";

export const firstArticleIt = {
  slug: "da-dove-iniziare-ristrutturare-casa-storica",
  metadata: {
    title: "Ristrutturare una casa storica: da dove iniziare",
    description:
      "Sette verifiche iniziali per raccogliere documenti, comprendere vincoli e definire priorità prima di ristrutturare una casa storica.",
    modifiedDate: "2026-07-31",
  },
  category: "Guida alla ristrutturazione",
  title: "Da dove iniziare prima di ristrutturare una casa storica",
  description:
    "Sette verifiche per trasformare dubbi, documenti e desideri in un primo quadro di lavoro.",
  publishedLabel: "Aggiornato il 31 luglio 2026",
  readingTime: "8 minuti di lettura",
  image: {
    src: "/images/brand/restoration-material-study-ai.webp",
    alt: "Muratura storica, disegno tecnico e campioni materici",
    width: 1536,
    height: 1024,
  },
  introduction: [
    "Una casa storica non si affronta partendo dal colore delle pareti. Prima servono informazioni sufficienti per capire cosa esiste, cosa può essere trasformato e quali approfondimenti saranno necessari.",
    "Questa guida non sostituisce verifiche tecniche, amministrative o legali. Aiuta a preparare domande e materiali per un primo confronto più utile con i professionisti.",
  ],
  sections: [
    {
      id: "documenti",
      title: "1. Riunire ciò che esiste già",
      paragraphs: [
        "Il primo passo è raccogliere i materiali disponibili senza preoccuparsi che siano completi. Planimetrie, fotografie, atti, pratiche precedenti e relazioni possono aiutare a ricostruire la storia recente dell’immobile.",
        "Un documento catastale descrive alcuni dati dell’immobile, ma non sostituisce automaticamente la verifica dello stato edilizio. Sarà il professionista incaricato a indicare quali confronti e accessi agli atti servono nel caso concreto.",
      ],
      checklist: [
        "planimetrie e rilievi disponibili",
        "fotografie attuali e storiche",
        "atti e documenti ricevuti con l’immobile",
        "pratiche o lavori precedenti conosciuti",
        "relazioni tecniche già prodotte",
      ],
    },
    {
      id: "tutela",
      title: "2. Verificare se esistono forme di tutela",
      paragraphs: [
        "Età, pregio percepito e presenza di elementi antichi non bastano da soli a stabilire il regime applicabile. È necessario verificare documenti, eventuali dichiarazioni di interesse e vincoli che riguardano l’immobile o il contesto.",
        "Il Codice dei beni culturali prevede che opere e lavori sui beni culturali siano sottoposti all’autorizzazione della Soprintendenza. Procedura, documentazione e soggetti coinvolti devono però essere verificati sul bene specifico.",
      ],
      checklist: [
        "eventuali comunicazioni o decreti di tutela",
        "informazioni presenti negli atti di provenienza",
        "vincoli paesaggistici o relativi al contesto",
        "uffici competenti per territorio",
      ],
    },
    {
      id: "rilievo",
      title: "3. Conoscere lo stato reale degli spazi",
      paragraphs: [
        "Le planimetrie disponibili sono un punto di partenza, non una fotografia completa delle condizioni attuali. Un rilievo permette di verificare misure, quote, aperture, deformazioni visibili e relazioni tra gli ambienti.",
        "Umidità, fessurazioni, cedimenti o degradi richiedono letture e competenze appropriate. Riconoscere un segnale non significa averne già diagnosticato la causa.",
      ],
      checklist: [
        "misure e quote principali",
        "strutture e materiali visibili",
        "impianti e punti di accesso",
        "segni di degrado da approfondire",
        "spazi esterni e rapporti con il contesto",
      ],
    },
    {
      id: "obiettivi",
      title: "4. Separare necessità, desideri e priorità",
      paragraphs: [
        "Prima delle soluzioni è utile distinguere ciò che deve funzionare, ciò che si desidera migliorare e ciò che può essere valutato in una fase successiva.",
        "Numero di persone, abitudini, accessibilità, lavoro da casa, ospitalità e manutenzione futura sono informazioni progettuali. Una lista ordinata rende più semplice confrontare alternative senza perdere l’obiettivo principale.",
      ],
      checklist: [
        "usi quotidiani e persone coinvolte",
        "problemi che devono essere risolti",
        "elementi che si desidera conservare",
        "desideri importanti ma negoziabili",
        "possibili trasformazioni future",
      ],
    },
    {
      id: "competenze",
      title: "5. Capire quali competenze possono servire",
      paragraphs: [
        "Un intervento sull’esistente può richiedere contributi diversi: progettazione architettonica, strutture, impianti, restauro, diagnostica, geologia, sicurezza o pratiche specialistiche.",
        "Non tutte le figure servono in ogni progetto. Una prima valutazione aiuta a costruire un gruppo proporzionato alla complessità, evitando sia lacune sia attività premature.",
      ],
    },
    {
      id: "budget",
      title: "6. Costruire un quadro economico, non un numero isolato",
      paragraphs: [
        "Il budget deve mettere in relazione lavori, consulenze, indagini, pratiche, eventuali imprevisti e priorità. Una cifra iniziale può essere utile anche se indicativa, purché venga aggiornata quando aumentano le informazioni.",
        "Promettere un costo preciso senza rilievo, progetto e verifiche può creare aspettative fragili. È più utile ragionare per scenari e decisioni progressive.",
      ],
      checklist: [
        "risorse disponibili e margine di flessibilità",
        "lavori indispensabili",
        "miglioramenti desiderati",
        "indagini e consulenze da stimare",
        "quota prudenziale per elementi ancora incerti",
      ],
    },
    {
      id: "primo-confronto",
      title: "7. Preparare un primo confronto concreto",
      paragraphs: [
        "Non è necessario arrivare con tutte le risposte. È sufficiente raccontare immobile, località, obiettivi, urgenze e materiali già disponibili.",
        "Il primo riscontro dovrebbe chiarire se la richiesta è pertinente, quali informazioni mancano e quale potrebbe essere il passaggio successivo. Non dovrebbe anticipare soluzioni definitive senza una base conoscitiva adeguata.",
      ],
    },
  ],
  conclusion: {
    title: "La qualità del progetto comincia dalla qualità delle domande.",
    paragraphs: [
      "Raccogliere informazioni non rallenta il progetto: riduce decisioni premature e rende più comprensibili alternative, responsabilità e priorità.",
      "Se possiedi un immobile storico o una casa importante, puoi iniziare condividendo ciò che conosci già. Il materiale mancante verrà individuato nel percorso.",
    ],
  },
  sources: [
    {
      label:
        "Normattiva, Decreto legislativo 42/2004, articolo 21",
      href: "https://www.normattiva.it/uri-res/N2Ls?urn:nir:stato:decreto.legislativo:2004-01-22;42~art21!vig=",
    },
    {
      label:
        "Soprintendenza ABAP, autorizzazione per lavori su beni culturali",
      href: "https://sabap-pr.cultura.gov.it/autorizzazione-per-lavori-art-21/",
    },
    {
      label: "Comune di Milano, Sportello Unico Edilizia",
      href: "https://www.comune.milano.it/servizi/edilizia/sportello-unico-edilizia-sue-ufficio-relazioni-con-il-pubblico-urp-",
    },
  ],
} satisfies JournalArticle;

export const journalContentIt = {
  hero: {
    eyebrow: "Journal",
    title: "Capire prima di scegliere.",
    description:
      "Guide semplici su restauro, ristrutturazione, materiali e decisioni da preparare prima del progetto.",
  },
  featured: {
    label: "Prima guida",
    article: firstArticleIt,
    cta: {
      label: "Leggi la guida",
      href: "/journal/da-dove-iniziare-ristrutturare-casa-storica",
    },
  },
  purpose: {
    title: "Conoscere non significa fare tutto da soli.",
    paragraphs: [
      "Il Journal aiuta a riconoscere domande, documenti e decisioni che meritano attenzione prima di un incarico.",
      "Ogni contenuto distingue orientamento generale e valutazione professionale, indica le fonti quando affronta aspetti amministrativi e rimanda al servizio pertinente.",
    ],
  },
  upcoming: {
    title: "Prossime domande da affrontare.",
    introduction:
      "Il piano editoriale crescerà soltanto con contenuti originali e revisionati.",
    items: [
      {
        title: "Immobile vincolato: quali domande fare prima del progetto",
        intent: "Tutela e autorizzazioni",
      },
      {
        title: "Come definire priorità e budget nella ristrutturazione",
        intent: "Decisioni economiche",
      },
      {
        title: "Conservare o sostituire gli elementi esistenti",
        intent: "Materiali e compatibilità",
      },
      {
        title: "Errori da evitare acquistando un immobile da recuperare",
        intent: "Valutazione iniziale",
      },
      {
        title: "Quanto conta il rilievo prima del progetto",
        intent: "Conoscenza dell’esistente",
      },
      {
        title: "Come scegliere un professionista per una dimora storica",
        intent: "Scelta e fiducia",
      },
    ],
  },
  finalCta: {
    title: "La tua domanda riguarda un immobile concreto?",
    description:
      "Racconta il contesto, la località e ciò che vorresti comprendere. Il primo riscontro serve a individuare il passaggio utile.",
    cta: {
      label: "Richiedi una prima valutazione",
      href: "/contatti",
    },
  },
} satisfies JournalContent;
