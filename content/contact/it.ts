import type { ContactContent } from "./types";

export const contactContentIt = {
  hero: {
    eyebrow: "Prima consulenza",
    title: "Parliamo del tuo immobile.",
    description:
      "Racconta il contesto, anche se non hai ancora tutte le risposte. Il primo riscontro serve a capire se la richiesta è pertinente e quale potrebbe essere il passaggio successivo.",
  },
  preparation: {
    title: "Non serve partire da un progetto già definito.",
    introduction:
      "Tre informazioni aiutano a rendere il primo confronto più concreto. Se qualcosa manca, potrà essere individuato insieme.",
    items: [
      {
        number: "01",
        title: "Il luogo",
        description:
          "Dove si trova l’immobile, di che tipo è e quali caratteristiche lo rendono importante per te.",
      },
      {
        number: "02",
        title: "La necessità",
        description:
          "Cosa vorresti conservare, cambiare o comprendere e quali problemi stai cercando di risolvere.",
      },
      {
        number: "03",
        title: "Ciò che esiste",
        description:
          "Fotografie, planimetrie e documenti possono essere utili, ma non sono obbligatori per il primo messaggio.",
      },
    ],
  },
  form: {
    eyebrow: "Racconta il contesto",
    title: "Iniziamo dalle informazioni essenziali.",
    description:
      "I campi contrassegnati come obbligatori servono esclusivamente a comprendere la richiesta e a rispondere in modo pertinente.",
    requestTypes: [
      {
        label: "Restauro o valorizzazione di un immobile storico",
        value: "restauro",
      },
      {
        label: "Ristrutturazione o progettazione residenziale",
        value: "ristrutturazione",
      },
      {
        label: "Valutazione preliminare di un immobile",
        value: "valutazione",
      },
      {
        label: "Collaborazione professionale",
        value: "collaborazione",
      },
      {
        label: "Altra richiesta",
        value: "altro",
      },
    ],
    projectPhases: [
      { label: "Sto valutando un immobile", value: "valutazione-acquisto" },
      { label: "Possiedo già l’immobile", value: "immobile-posseduto" },
      { label: "Ho già documenti o un progetto", value: "progetto-avviato" },
      { label: "Non lo so ancora", value: "da-definire" },
    ],
    budgets: [
      { label: "Preferisco non indicarlo", value: "non-indicato" },
      { label: "Da definire", value: "da-definire" },
      { label: "Fino a 100.000 €", value: "fino-100k" },
      { label: "100.000 € - 250.000 €", value: "100k-250k" },
      { label: "250.000 € - 500.000 €", value: "250k-500k" },
      { label: "Oltre 500.000 €", value: "oltre-500k" },
    ],
    timings: [
      { label: "Sto raccogliendo informazioni", value: "informazioni" },
      { label: "Entro 3-6 mesi", value: "3-6-mesi" },
      { label: "Entro 6-12 mesi", value: "6-12-mesi" },
      { label: "Oltre 12 mesi", value: "oltre-12-mesi" },
      { label: "Da definire", value: "da-definire" },
    ],
  },
  nextSteps: {
    title: "Cosa succede dopo.",
    items: [
      {
        number: "01",
        title: "Lettura della richiesta",
        description:
          "Adriana verifica tipo di immobile, territorio, necessità e informazioni disponibili.",
      },
      {
        number: "02",
        title: "Primo riscontro",
        description:
          "Ricevi una risposta sulla pertinenza del caso e sulle eventuali informazioni mancanti.",
      },
      {
        number: "03",
        title: "Passaggio concordato",
        description:
          "Se utile, contenuto, durata ed eventuale compenso del confronto professionale vengono chiariti prima di fissarlo.",
      },
    ],
  },
  directContact: {
    title: "Preferisci un contatto diretto?",
    description:
      "Puoi scrivere un’e-mail o telefonare. Per richieste articolate, il modulo aiuta a raccogliere le informazioni iniziali in modo ordinato.",
  },
} satisfies ContactContent;
