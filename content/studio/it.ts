import type { StudioContent } from "./types";

export const studioContentIt = {
  hero: {
    eyebrow: "Profilo",
    title: "Progettare da ciò che esiste.",
    description:
      "Sono Adriana Napolitano, architetta con formazione nel restauro e un approccio attento a luoghi, materiali e persone.",
    image: {
      src: "/images/profile/adriana-napolitano-portrait-centered.webp",
      alt: "Ritratto professionale di Adriana Napolitano",
      width: 1023,
      height: 1537,
    },
    primaryCta: {
      label: "Scopri come lavoro",
      href: "/metodo",
    },
    secondaryCta: {
      label: "Esplora i progetti",
      href: "/progetti",
    },
  },
  profile: {
    title: "Formazione nel restauro, attenzione per il presente.",
    paragraphs: [
      "Mi interessa il punto in cui memoria e uso contemporaneo devono trovare un equilibrio. Per questo parto dalla lettura dell’esistente, prima di proporre una trasformazione.",
      "Il mio percorso professionale è in crescita. Le collaborazioni svolte mi hanno avvicinata al consolidamento, ai beni vincolati, alla documentazione tecnica e alle gare d’appalto.",
    ],
    statement:
      "Cerco soluzioni comprensibili, coerenti con il luogo e spiegate con chiarezza alle persone coinvolte.",
  },
  focus: {
    title: "Il contributo che porto nel progetto.",
    introduction:
      "Un insieme di sensibilità progettuale, precisione tecnica e capacità di rappresentare le decisioni.",
    items: [
      {
        title: "Lettura dell’esistente",
        description:
          "Osservare trasformazioni, materiali, vulnerabilità e relazioni prima di stabilire cosa conservare o modificare.",
      },
      {
        title: "Documentazione e controllo",
        description:
          "Organizzare elaborati, relazioni e informazioni tecniche con metodo, attenzione ai dettagli e rispetto delle scadenze.",
      },
      {
        title: "Rappresentazione del progetto",
        description:
          "Rendere leggibili spazi, strategie e scelte attraverso disegno tecnico, modellazione e comunicazione grafica.",
      },
    ],
  },
  experience: {
    title: "Esperienze selezionate.",
    introduction:
      "Ruoli di collaborazione che hanno costruito metodo e familiarità con progetti sull’esistente. Non sono incarichi indipendenti.",
    items: [
      {
        period: "Maggio 2026 - presente",
        title: "Progettazione e restauro di edifici storici",
        context: "Collaborazione presso uno studio specializzato, area Milano",
        description:
          "Supporto a interventi di consolidamento e restauro di beni vincolati, lettura degli elaborati e produzione di documentazione grafica e tecnica.",
      },
      {
        period: "Gennaio 2026 - aprile 2026",
        title: "Supporto tecnico per documenti di gara",
        context: "Società di progettazione, Milano",
        description:
          "Collaborazione a offerte tecniche per riqualificazione e restauro, organizzazione di relazioni, schede e materiali grafici.",
      },
      {
        period: "Febbraio 2025 - novembre 2025",
        title: "Gare d’appalto e supporto alla progettazione",
        context: "Società di servizi tecnici, Milano",
        description:
          "Analisi di elaborati e capitolati, rapporti con fornitori e preparazione di materiali descrittivi e grafici per interventi complessi.",
      },
      {
        period: "2021 - presente",
        title: "Collaborazione grafica",
        context: "Studio professionale, area Benevento",
        description:
          "Supporto a pratiche edilizie, produzione di elaborati grafici e osservazione delle fasi di realizzazione di una casa unifamiliare.",
      },
    ],
  },
  education: {
    title: "Formazione.",
    degree: {
      period: "2018 - 2023",
      title: "Laurea Magistrale a ciclo unico in Architettura",
      institution: "Università degli Studi di Napoli Federico II",
      thesis:
        "Tesi in Restauro Architettonico sul restauro e la rifunzionalizzazione del Palazzo Ducale di Castelpoto.",
      result: "110/110 e lode",
    },
    diploma: {
      period: "2013 - 2018",
      title: "Diploma di maturità classica",
      institution: "Liceo classico, Airola",
    },
  },
  capabilities: {
    title: "Strumenti al servizio delle idee.",
    introduction:
      "Il software è un mezzo per leggere, verificare e comunicare il progetto, non il centro del processo.",
    groups: [
      {
        title: "Disegno e BIM",
        items: ["AutoCAD", "Revit", "ArchiCAD", "Edificius"],
      },
      {
        title: "Modellazione e visualizzazione",
        items: ["Rhinoceros", "SketchUp", "Lumion", "V-Ray"],
      },
      {
        title: "Comunicazione visiva",
        items: ["Photoshop", "Illustrator", "InDesign"],
      },
      {
        title: "Documentazione",
        items: ["PriMus", "Microsoft Office"],
      },
    ],
    languages: "Italiano madrelingua. Inglese B2 Cambridge.",
  },
  collaboration: {
    title: "Collaborazioni professionali.",
    description:
      "Sono disponibile a valutare collaborazioni con studi, imprese e gruppi multidisciplinari per progetti sull’esistente, elaborati e documentazione tecnica.",
    cta: {
      label: "Proponi una collaborazione",
      href: "/contatti",
    },
  },
} satisfies StudioContent;
