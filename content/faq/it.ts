import type { FaqContent } from "./types";

export const faqContentIt = {
  hero: {
    eyebrow: "Domande frequenti",
    title: "Risposte chiare, prima di iniziare.",
    description:
      "Territorio, primo contatto, servizi, progetti accademici e informazioni utili per valutare il prossimo passaggio.",
    cta: {
      label: "Racconta il tuo caso",
      href: "/contatti",
    },
  },
  groups: [
    {
      title: "Primo contatto",
      items: [
        {
          question: "Da cosa parte una prima richiesta?",
          answer:
            "Da un racconto sintetico dell’immobile, della località, delle esigenze e dei materiali disponibili. Il primo riscontro serve a capire pertinenza, informazioni mancanti e possibile passaggio successivo.",
          link: {
            label: "Scopri il metodo",
            href: "/metodo",
          },
        },
        {
          question: "Quali documenti è utile preparare?",
          answer:
            "Planimetrie, fotografie, eventuali pratiche precedenti, relazioni e informazioni sui lavori già eseguiti sono utili anche se incompleti. Non è necessario possedere tutto prima di scrivere.",
        },
        {
          question: "Il primo incontro è automaticamente gratuito?",
          answer:
            "La richiesta iniziale permette di valutare il caso. Se è utile un incontro professionale, contenuto, durata ed eventuale compenso vengono chiariti prima di fissarlo.",
        },
        {
          question: "Quanto tempo serve per ricevere una risposta?",
          answer:
            "I tempi dipenderanno dall’organizzazione professionale attiva al momento del lancio. La conferma del modulo indicherà il tempo di risposta previsto senza creare promesse non sostenibili.",
        },
      ],
    },
    {
      title: "Servizi e territorio",
      items: [
        {
          question: "Segui anche progetti fuori Milano?",
          answer:
            "Sì. Milano è la base professionale, ma possono essere valutati incarichi in tutta Italia in base a luogo, complessità, sopralluoghi e attività richieste.",
        },
        {
          question: "Ti occupi soltanto di edifici vincolati?",
          answer:
            "No. Il lavoro può riguardare immobili storici, case, ville e residenze importanti anche quando non risultano formalmente tutelati. Il livello di approfondimento dipende dalle caratteristiche reali del bene.",
          link: {
            label: "Esplora i servizi",
            href: "/servizi",
          },
        },
        {
          question: "Puoi seguire un immobile soggetto a tutela?",
          answer:
            "Il caso può essere valutato, ma autorizzazioni, indagini e contributi specialistici dipendono dal bene e dal territorio. Prima dell’incarico vengono chiarite competenze necessarie e responsabilità.",
        },
        {
          question: "Collabori con altri professionisti?",
          answer:
            "Quando il progetto lo richiede possono essere coinvolti strutturisti, impiantisti, restauratori, geologi, tecnici e altre figure. Composizione del gruppo e coordinamento vengono definiti in base all’incarico.",
        },
      ],
    },
    {
      title: "Costi, tempi e progetto",
      items: [
        {
          question: "Puoi indicare subito il costo dei lavori?",
          answer:
            "Un numero preciso senza rilievo, progetto e verifiche sarebbe poco affidabile. È possibile partire da priorità e budget indicativo, costruendo stime più solide quando aumentano le informazioni.",
        },
        {
          question: "Il budget deve essere comunicato nel primo messaggio?",
          answer:
            "È facoltativo, ma un ordine di grandezza può aiutare a valutare coerenza tra obiettivi e risorse. Non viene usato per formulare un preventivo automatico.",
        },
        {
          question: "Segui tutte le fasi fino al cantiere?",
          answer:
            "Il livello di accompagnamento dipende dalla richiesta, dal territorio e dalle competenze necessarie. Attività ed elaborati vengono indicati nella proposta professionale prima dell’avvio.",
        },
        {
          question: "I progetti pubblicati sono stati realizzati?",
          answer:
            "No. I lavori attualmente pubblicati provengono dal percorso accademico e non sono stati costruiti. Stato, ruolo, team e crediti sono dichiarati in ogni pagina.",
          link: {
            label: "Vedi i progetti",
            href: "/progetti",
          },
        },
      ],
    },
  ],
  finalCta: {
    title: "Non hai trovato la tua domanda?",
    description:
      "Descrivi il contesto senza preoccuparti di usare termini tecnici. Le informazioni mancanti potranno essere individuate nel primo riscontro.",
    cta: {
      label: "Scrivi ad Adriana",
      href: "/contatti",
    },
  },
} satisfies FaqContent;
