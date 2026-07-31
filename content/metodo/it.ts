import { siteContent } from "@/content/site";

import type { MethodContent } from "./types";

export const methodContentIt = {
  hero: {
    eyebrow: "Metodo",
    title: "Capire. Poi trasformare.",
    description:
      "Un percorso in sei passaggi per dare ordine a esigenze, vincoli, possibilità e decisioni.",
    image: {
      src: "/images/projects/castelpoto/castelpoto-plan-section.webp",
      alt: "Pianta e sezione del progetto accademico per il Palazzo Ducale di Castelpoto",
      width: 1800,
      height: 1800,
      caption:
        "Palazzo Ducale di Castelpoto, elaborato accademico non realizzato",
    },
    primaryCta: siteContent.primaryCta,
    secondaryCta: {
      label: "Esplora i servizi",
      href: "/servizi",
    },
  },
  principle: {
    title: "Il progetto non comincia dalla soluzione.",
    paragraphs: [
      "Comincia dalle domande giuste: cosa rende riconoscibile l’immobile, quali esigenze deve accogliere, quali vincoli orientano le scelte e quali informazioni mancano.",
      "Il metodo serve a non anticipare decisioni costose e a costruire un percorso comprensibile. Fasi, attività e professionisti coinvolti cambiano in base all’incarico.",
    ],
  },
  process: {
    title: "Dall’ascolto a una proposta verificabile.",
    introduction:
      "Sei passaggi organizzati in tre momenti. Ogni passaggio prepara quello successivo e produce informazioni utili.",
    chapters: [
      {
        title: "Capire",
        description:
          "Definire il problema prima di parlare di forme e soluzioni.",
        phases: [
          {
            title: "Primo confronto",
            question: "Il progetto è pertinente?",
            description:
              "Raccogliamo un primo racconto dell’immobile, della località, delle esigenze, delle tempistiche e dei dubbi principali.",
            outcome:
              "Un’indicazione sul possibile passo successivo e sugli elementi ancora necessari.",
          },
          {
            title: "Raccolta degli elementi",
            question: "Quali informazioni abbiamo già?",
            description:
              "Ordiniamo fotografie, planimetrie, documenti, eventuali vincoli e informazioni disponibili sullo stato dell’immobile.",
            outcome:
              "Una base documentale più chiara, con mancanze e verifiche da programmare.",
          },
        ],
      },
      {
        title: "Leggere",
        description:
          "Comprendere l’esistente e le condizioni che orientano il progetto.",
        phases: [
          {
            title: "Lettura dell’esistente",
            question: "Cosa deve essere compreso e conservato?",
            description:
              "Analizziamo spazi, materiali, trasformazioni, relazioni e criticità con il livello di approfondimento previsto dall’incarico.",
            outcome:
              "Una lettura condivisa dei caratteri, dei problemi e delle possibilità dell’immobile.",
          },
          {
            title: "Priorità e vincoli",
            question: "Quali decisioni vengono prima?",
            description:
              "Mettiamo in relazione esigenze, compatibilità, budget indicativo, tempi, vincoli e contributi specialistici necessari.",
            outcome:
              "Una gerarchia di obiettivi utile a evitare scelte isolate o premature.",
          },
        ],
      },
      {
        title: "Progettare",
        description:
          "Trasformare le informazioni raccolte in scelte leggibili.",
        phases: [
          {
            title: "Concept e alternative",
            question: "Quale direzione risponde meglio alle priorità?",
            description:
              "Sviluppiamo una proposta coerente con il luogo e confrontiamo le alternative realmente utili, spiegandone conseguenze e compromessi.",
            outcome:
              "Una direzione progettuale motivata, da discutere e affinare.",
          },
          {
            title: "Sviluppo e coordinamento",
            question: "Come rendere verificabili le scelte?",
            description:
              "Approfondiamo elaborati, materiali e dettagli previsti dall’incarico, coordinando gli apporti specialistici quando necessari.",
            outcome:
              "Documenti e decisioni adeguati alla fase concordata del progetto.",
          },
        ],
      },
    ],
  },
  preparation: {
    title: "Cosa preparare per il primo confronto.",
    introduction:
      "Non serve avere tutto. Queste informazioni aiutano a rendere il colloquio più concreto.",
    groups: [
      {
        title: "L’immobile",
        items: [
          "Località e tipologia",
          "Fotografie recenti",
          "Planimetrie o documenti disponibili",
        ],
      },
      {
        title: "Le esigenze",
        items: [
          "Obiettivi e problemi principali",
          "Tempistiche desiderate",
          "Budget indicativo, se già definito",
        ],
      },
    ],
  },
  firstContact: {
    title: "Cosa succede dopo il contatto.",
    description:
      "La prima risposta non è un progetto né un preventivo automatico. Serve a valutare la richiesta e proporre un passaggio coerente.",
    outcomes: [
      {
        title: "Richiesta pertinente",
        description:
          "Si concorda un confronto più approfondito e si definiscono obiettivo e perimetro della consulenza.",
      },
      {
        title: "Informazioni mancanti",
        description:
          "Vengono indicati i documenti o i chiarimenti utili prima di procedere.",
      },
      {
        title: "Competenze aggiuntive",
        description:
          "Si segnala la necessità di coinvolgere altre figure professionali o di ridefinire l’ambito.",
      },
    ],
  },
  boundaries: {
    title: "Un metodo proporzionato all’incarico.",
    description:
      "Sopralluoghi, rilievi, verifiche strutturali, impiantistiche, pratiche e stime richiedono attività e competenze specifiche. Il loro coinvolgimento viene chiarito prima dell’affidamento e non è dato per scontato.",
  },
} satisfies MethodContent;
