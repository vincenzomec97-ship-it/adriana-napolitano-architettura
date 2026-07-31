import { siteContent } from "@/content/site";

import type { HomeContent } from "./types";

export const homeContentIt = {
  hero: {
    eyebrow: "Architettura e restauro",
    title: "La storia da abitare.",
    description:
      "Restauro e progettazione per case, dimore e immobili storici, con base a Milano e disponibilità in tutta Italia.",
    primaryCta: siteContent.primaryCta,
    secondaryCta: {
      label: "Esplora i progetti",
      href: "/progetti",
    },
    image: {
      src: "/images/brand/architectural-materials-hero-ai.webp",
      alt: "Campioni materici e disegni architettonici su un tavolo di lavoro",
      width: 1717,
      height: 916,
    },
  },
  manifesto: {
    title: "Ogni trasformazione parte dall’ascolto.",
    body: [
      "Un edificio esistente non è una superficie vuota. Porta con sé materiali, vincoli, possibilità e tracce che meritano di essere comprese.",
      "Il progetto mette in relazione ciò che il luogo è stato con il modo in cui dovrà essere vissuto, attraverso decisioni chiare e condivise.",
    ],
  },
  services: {
    title: "Tre modi per iniziare dal punto giusto.",
    introduction:
      "Il primo confronto serve a capire il contesto, le priorità e il livello di supporto realmente necessario.",
    image: {
      src: "/images/brand/restoration-material-study-ai.webp",
      alt: "Dettaglio di muratura storica accostato a un disegno tecnico",
      width: 1536,
      height: 1024,
      caption: "Studio materico, immagine AI temporanea",
    },
    items: [
      {
        title: "Restauro e valorizzazione",
        description:
          "Per leggere, conservare e rendere nuovamente fruibili immobili con valore storico e identitario.",
        href: "/servizi",
      },
      {
        title: "Ristrutturazione e progettazione",
        description:
          "Per adattare case, ville e residenze importanti a esigenze contemporanee senza cancellarne il carattere.",
        href: "/servizi",
      },
      {
        title: "Analisi e consulenza preliminare",
        description:
          "Per ordinare dubbi, documenti e priorità prima di prendere decisioni progettuali impegnative.",
        href: "/servizi",
      },
    ],
  },
  featuredProject: {
    title: "Palazzo Ducale di Castelpoto",
    place: "Castelpoto, Benevento",
    status: "Tesi di laurea, progetto accademico non realizzato",
    description:
      "Una ricerca sul recupero e sulla rifunzionalizzazione di un edificio storico complesso, sviluppata attraverso lettura, rilievo e nuovi usi.",
    image: {
      src: "/images/projects/castelpoto/castelpoto-overview.webp",
      alt: "Vista del progetto accademico per il Palazzo Ducale di Castelpoto",
      width: 1800,
      height: 1800,
    },
    supportingImage: {
      src: "/images/projects/castelpoto/castelpoto-plan-section.webp",
      alt: "Pianta e sezione del progetto per il Palazzo Ducale di Castelpoto",
      width: 1800,
      height: 1800,
    },
    href: "/progetti",
  },
  projects: {
    title: "Progetti come strumenti di lettura.",
    introduction:
      "Ogni studio mostra un problema diverso, il metodo usato per comprenderlo e il contributo sviluppato da Adriana.",
    items: [
      {
        title: "Chiesa del Carmine",
        place: "Airola, Benevento",
        status: "Progetto accademico di gruppo, non realizzato",
        image: {
          src: "/images/projects/airola/chiesa-carmine-facade.webp",
          alt: "Prospetto della Chiesa del Carmine ad Airola",
          width: 1800,
          height: 1800,
        },
        href: "/progetti",
      },
      {
        title: "Ex ospedale Leonardo Bianchi",
        place: "Napoli",
        status: "Progetto accademico di gruppo, non realizzato",
        image: {
          src: "/images/projects/leonardo-bianchi/leonardo-bianchi-path.webp",
          alt: "Percorso esterno del progetto per l’ex ospedale Leonardo Bianchi",
          width: 1800,
          height: 1800,
        },
        href: "/progetti",
      },
      {
        title: "Viale Palmiro Togliatti",
        place: "Roma",
        status: "Progetto accademico di gruppo, non realizzato",
        image: {
          src: "/images/projects/togliatti/togliatti-overview.webp",
          alt: "Vista generale del progetto per Viale Palmiro Togliatti a Roma",
          width: 1800,
          height: 1800,
        },
        href: "/progetti",
      },
    ],
    cta: {
      label: "Esplora i progetti",
      href: "/progetti",
    },
  },
  method: {
    title: "Un percorso chiaro prima delle soluzioni.",
    introduction:
      "Ogni fase riduce l’incertezza e rende comprensibile il passaggio successivo.",
    steps: [
      {
        title: "Ascoltare il contesto",
        description:
          "Raccogliere esigenze, aspettative, storia dell’immobile e informazioni già disponibili.",
      },
      {
        title: "Leggere l’esistente",
        description:
          "Osservare spazi, materiali, trasformazioni, vincoli e condizioni che orientano il progetto.",
      },
      {
        title: "Definire priorità e possibilità",
        description:
          "Mettere in ordine obiettivi, compatibilità e decisioni da affrontare prima.",
      },
      {
        title: "Sviluppare il progetto",
        description:
          "Tradurre le scelte condivise in una proposta coerente, leggibile e verificabile.",
      },
    ],
    cta: {
      label: "Scopri come lavoro",
      href: "/metodo",
    },
  },
  profile: {
    title: "Rigore nel progetto, chiarezza nel confronto.",
    body: [
      "Adriana Napolitano è un’architetta con formazione nel restauro, nella rifunzionalizzazione e nella rappresentazione del progetto.",
      "È all’inizio del proprio percorso professionale e porta nel lavoro una sensibilità attenta all’esistente, ai materiali e alle persone che abiteranno gli spazi.",
    ],
    image: {
      src: "/images/profile/adriana-napolitano-portrait-centered.webp",
      alt: "Ritratto professionale di Adriana Napolitano",
      width: 1023,
      height: 1537,
    },
    cta: {
      label: "Conosci Adriana",
      href: "/studio",
    },
  },
  guide: {
    title: "10 cose da verificare prima di ristrutturare un immobile storico",
    description:
      "Una checklist per raccogliere documenti, domande e priorità utili prima del primo confronto con un professionista.",
    note: "Disponibile gratuitamente come pagina accessibile e PDF scaricabile.",
    cta: {
      label: "Apri la checklist",
      href: "/guida-ristrutturazione-immobile-storico",
    },
  },
  faq: {
    title: "Le prime domande, con risposte chiare.",
    items: [
      {
        question: "Segui anche progetti fuori Milano?",
        answer:
          "Sì. Milano è la base professionale, ma posso valutare incarichi in tutta Italia in base a luogo, complessità e attività necessarie.",
      },
      {
        question: "Da cosa parte una prima consulenza?",
        answer:
          "Da un breve racconto dell’immobile, della località, delle esigenze e dei documenti disponibili. Il primo confronto serve a capire pertinenza e prossimo passaggio.",
      },
      {
        question: "I progetti mostrati sono stati realizzati?",
        answer:
          "I progetti attualmente pubblicati provengono dal percorso accademico e non sono stati realizzati. Stato, ruolo e crediti sono indicati in modo esplicito.",
      },
      {
        question: "Quali informazioni è utile preparare?",
        answer:
          "Sono utili località, tipologia di immobile, fotografie, planimetrie disponibili, obiettivi, tempistiche e principali dubbi. Budget e telefono possono restare facoltativi.",
      },
    ],
    cta: {
      label: "Leggi tutte le FAQ",
      href: "/faq",
    },
  },
} satisfies HomeContent;
