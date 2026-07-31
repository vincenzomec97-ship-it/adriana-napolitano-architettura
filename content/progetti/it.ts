import type { ProgettiContent } from "./types";

export const progettiContentIt = {
  hero: {
    eyebrow: "Progetti",
    title: "La ricerca prende forma.",
    description:
      "Quattro studi accademici mostrano scale, problemi e strumenti diversi. Ogni stato e contributo è dichiarato con trasparenza.",
    primaryCta: {
      label: "Inizia dal progetto principale",
      href: "/progetti#castelpoto",
    },
    secondaryCta: {
      label: "Scopri il metodo",
      href: "/metodo",
    },
  },
  transparency: {
    title: "Un portfolio onesto.",
    description:
      "I lavori pubblicati appartengono al percorso universitario e non sono opere costruite. Dimostrano metodo, capacità di ricerca, rappresentazione e collaborazione, non esperienza professionale già maturata come progettista incaricata.",
  },
  featured: {
    href: "/progetti/palazzo-ducale-castelpoto",
    title: "Palazzo Ducale di Castelpoto",
    place: "Castelpoto, Benevento",
    category: "Restauro e rifunzionalizzazione",
    status: "Tesi di laurea, progetto accademico non realizzato",
    credit: "Progetto individuale di Adriana Napolitano, credito da confermare",
    description:
      "Una ricerca sul recupero di un edificio storico complesso e sulla possibilità di introdurre nuovi usi senza cancellarne stratificazioni e rapporto con il territorio.",
    contribution:
      "Lettura storica, rilievo, analisi, definizione delle priorità e proposta di rifunzionalizzazione.",
    image: {
      src: "/images/projects/castelpoto/castelpoto-overview.webp",
      alt: "Vista del progetto accademico per il Palazzo Ducale di Castelpoto",
      width: 1800,
      height: 1800,
    },
    supportingImage: {
      src: "/images/projects/castelpoto/castelpoto-plan-section.webp",
      alt: "Pianta e sezione del progetto accademico per Palazzo Ducale di Castelpoto",
      width: 1800,
      height: 1800,
    },
  },
  archive: {
    title: "Altre scale di progetto.",
    introduction:
      "Dall’architettura religiosa al patrimonio dismesso e allo spazio urbano, ogni lavoro evidenzia una domanda differente.",
    items: [
      {
        href: "/progetti/chiesa-del-carmine-airola",
        title: "Chiesa del Carmine",
        place: "Airola, Benevento",
        category: "Restauro architettonico",
        status: "Progetto accademico di gruppo, non realizzato",
        credit:
          "Adriana Napolitano e Umberto Criscuolo, crediti da confermare",
        description:
          "Analisi dei caratteri, delle vulnerabilità e delle possibilità di un’architettura religiosa legata al patrimonio locale.",
        contribution:
          "Ricerca, rappresentazione e sviluppo coordinato della proposta.",
        image: {
          src: "/images/projects/airola/chiesa-carmine-facade.webp",
          alt: "Prospetto accademico della Chiesa del Carmine ad Airola",
          width: 1800,
          height: 1800,
        },
      },
      {
        href: "/progetti/ex-ospedale-leonardo-bianchi",
        title: "Ex ospedale Leonardo Bianchi",
        place: "Napoli",
        category: "Riuso e rigenerazione",
        status: "Progetto accademico di gruppo, non realizzato",
        credit:
          "Chiara Castellano, Umberto Criscuolo e Adriana Napolitano, crediti da confermare",
        description:
          "Una strategia per riconnettere edifici e spazi aperti di un grande complesso dismesso attraverso un nuovo programma d’uso.",
        contribution:
          "Analisi del sistema, strategie di connessione e sviluppo collaborativo.",
        image: {
          src: "/images/projects/leonardo-bianchi/leonardo-bianchi-path.webp",
          alt: "Percorso del progetto accademico per l’ex ospedale Leonardo Bianchi",
          width: 1800,
          height: 1800,
        },
      },
      {
        href: "/progetti/viale-palmiro-togliatti",
        title: "Viale Palmiro Togliatti",
        place: "Roma",
        category: "Progettazione urbana",
        status: "Progetto accademico di gruppo, non realizzato",
        credit:
          "Adriana Napolitano e Umberto Criscuolo, crediti da confermare",
        description:
          "Un’esplorazione alla scala urbana che mette in relazione mobilità, spazio pubblico e condizioni ambientali.",
        contribution:
          "Lettura del sito, costruzione della strategia e rappresentazione del progetto.",
        image: {
          src: "/images/projects/togliatti/togliatti-overview.webp",
          alt: "Vista generale del progetto accademico per Viale Palmiro Togliatti",
          width: 1800,
          height: 1800,
        },
      },
    ],
  },
  reading: {
    title: "Come leggere questi progetti.",
    items: [
      {
        title: "Contesto",
        description:
          "Il luogo e il problema vengono prima della forma proposta.",
      },
      {
        title: "Processo",
        description:
          "Analisi, vincoli e alternative spiegano come nasce una decisione.",
      },
      {
        title: "Contributo",
        description:
          "Ruolo e collaborazione distinguono ciò che Adriana ha realmente sviluppato.",
      },
    ],
  },
  finalCta: {
    title: "Il tuo immobile pone una domanda diversa?",
    description:
      "Condividi il contesto e ciò che vorresti ottenere. Il primo confronto serve a capire se il percorso è pertinente.",
    cta: {
      label: "Richiedi una prima valutazione",
      href: "/contatti",
    },
  },
} satisfies ProgettiContent;
