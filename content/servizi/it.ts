import { siteContent } from "@/content/site";

import type { ServiziContent } from "./types";

export const serviziContentIt = {
  hero: {
    eyebrow: "Servizi",
    title: "Capire prima di intervenire.",
    description:
      "Restauro, progettazione e consulenza preliminare per immobili esistenti, dimore importanti e luoghi con valore storico.",
    primaryCta: {
      label: "Richiedi una prima valutazione",
      href: "/contatti",
    },
    secondaryCta: {
      label: "Comprendi il metodo",
      href: "/metodo",
    },
    image: {
      src: "/images/brand/restoration-material-study-ai.webp",
      alt: "Studio materico con muratura storica e disegno tecnico",
      width: 1536,
      height: 1024,
    },
  },
  orientation: {
    title: "Non ogni immobile richiede lo stesso percorso.",
    paragraphs: [
      "Una casa da riorganizzare, una dimora storica e un edificio soggetto a tutela pongono domande diverse. Il primo compito è capire quali verifiche servono davvero.",
      "La proposta viene definita dopo aver valutato contesto, documenti disponibili, obiettivi e competenze specialistiche necessarie.",
    ],
  },
  services: {
    title: "Tre punti di ingresso.",
    introduction:
      "I servizi descrivono l’esigenza iniziale. Attività, responsabilità e tempi vengono precisati soltanto dopo la valutazione.",
    items: [
      {
        id: "restauro",
        number: "01",
        title: "Restauro e valorizzazione",
        summary:
          "Per conservare i caratteri significativi di un immobile e costruire nuovi usi compatibili con la sua storia.",
        forWhom:
          "Proprietari di dimore, edifici storici, architetture vincolate o immobili con elementi di particolare valore.",
        activities: [
          "lettura storica e materica dell’esistente",
          "organizzazione di rilievi, documenti e priorità",
          "ipotesi di conservazione, recupero e rifunzionalizzazione",
          "coordinamento con professionisti specialisti quando necessario",
        ],
        outcome:
          "Un quadro progettuale leggibile, capace di mettere in relazione tutela, uso contemporaneo e fattibilità.",
        boundary:
          "Indagini, pratiche, autorizzazioni e consulenze specialistiche dipendono dal bene e vengono definite nell’incarico.",
        image: {
          src: "/images/projects/castelpoto/castelpoto-interior.webp",
          alt: "Vista interna del progetto accademico per Palazzo Ducale di Castelpoto",
          width: 1800,
          height: 1800,
        },
        relatedProject:
          "In relazione: tesi accademica sul Palazzo Ducale di Castelpoto, non realizzata.",
      },
      {
        id: "progettazione",
        number: "02",
        title: "Ristrutturazione e progettazione",
        summary:
          "Per adattare spazi esistenti a nuove esigenze senza perdere proporzioni, materiali e identità del luogo.",
        forWhom:
          "Proprietari di case, ville e residenze importanti che desiderano trasformazioni coerenti e ben motivate.",
        activities: [
          "analisi degli spazi e delle necessità abitative",
          "definizione di priorità e alternative progettuali",
          "sviluppo di distribuzione, materiali e linguaggio degli interni",
          "documentazione grafica utile alle decisioni",
        ],
        outcome:
          "Una proposta coordinata che rende comprensibili scelte, relazioni tra gli spazi e passaggi successivi.",
        boundary:
          "Il livello di dettaglio e l’eventuale accompagnamento nelle fasi successive vengono concordati in base alla complessità.",
        image: {
          src: "/images/projects/leonardo-bianchi/leonardo-bianchi-interior.webp",
          alt: "Vista interna del progetto accademico per l’ex ospedale Leonardo Bianchi",
          width: 1800,
          height: 1800,
        },
        relatedProject:
          "In relazione: progetto accademico di gruppo per l’ex ospedale Leonardo Bianchi, non realizzato.",
      },
      {
        id: "consulenza",
        number: "03",
        title: "Analisi e consulenza preliminare",
        summary:
          "Per mettere ordine prima di acquistare, ristrutturare o avviare un percorso progettuale impegnativo.",
        forWhom:
          "Chi possiede o sta valutando un immobile e ha bisogno di capire documenti, dubbi, priorità e prossime verifiche.",
        activities: [
          "raccolta delle informazioni già disponibili",
          "lettura iniziale di esigenze e criticità dichiarate",
          "individuazione delle domande ancora aperte",
          "orientamento sui professionisti e sugli approfondimenti utili",
        ],
        outcome:
          "Una sintesi iniziale con punti da chiarire e un possibile percorso, senza anticipare conclusioni prive di verifiche.",
        boundary:
          "La consulenza preliminare non sostituisce rilievi, verifiche documentali, diagnosi o pareri specialistici.",
        image: {
          src: "/images/projects/airola/chiesa-carmine-drawings.webp",
          alt: "Pianta e prospetto accademici della Chiesa del Carmine ad Airola",
          width: 1800,
          height: 1800,
        },
        relatedProject:
          "In relazione: analisi accademica di gruppo sulla Chiesa del Carmine ad Airola, non realizzata.",
      },
    ],
  },
  scope: {
    title: "Chiarezza prima dell’incarico.",
    description:
      "Il sito orienta, ma non sostituisce una valutazione professionale del caso concreto.",
    items: [
      {
        title: "Perimetro",
        description:
          "Attività, elaborati, responsabilità e compensi vengono descritti in una proposta dedicata.",
      },
      {
        title: "Competenze",
        description:
          "Strutture, impianti, pratiche e indagini possono richiedere contributi professionali aggiuntivi.",
      },
      {
        title: "Territorio",
        description: siteContent.territory,
      },
    ],
  },
  consultation: {
    title: "Hai un immobile e non sai da dove iniziare?",
    description:
      "Racconta località, tipologia, obiettivi e materiali disponibili. Il primo riscontro servirà a capire pertinenza e prossimo passaggio.",
    cta: {
      label: "Racconta il tuo progetto",
      href: "/contatti",
    },
  },
} satisfies ServiziContent;
