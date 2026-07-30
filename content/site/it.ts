import type { SiteContent } from "./types";

export const siteContentIt = {
  locale: "it",
  brand: {
    name: "Adriana Napolitano",
    descriptor: "Architettura e restauro",
    payoff: "Nuovi usi per luoghi che hanno già una storia.",
  },
  territory:
    "Con base a Milano, disponibile a valutare progetti in tutta Italia.",
  navigation: [
    { label: "Studio", href: "/studio" },
    { label: "Servizi", href: "/servizi" },
    { label: "Progetti", href: "/progetti" },
    { label: "Metodo", href: "/metodo" },
    { label: "Journal", href: "/journal" },
  ],
  utilityNavigation: [
    { label: "FAQ", href: "/faq" },
    { label: "Privacy", href: "/privacy" },
    { label: "Cookie", href: "/cookie-policy" },
  ],
  primaryCta: {
    label: "Parliamone",
    href: "/contatti",
  },
  contact: {
    email: "napolitano.adriana@virgilio.it",
    phoneLabel: "+39 389 928 5382",
    phoneHref: "tel:+393899285382",
    linkedinLabel: "LinkedIn",
    linkedinHref:
      "https://www.linkedin.com/in/adriana-napolitano-0a8237235",
  },
  creator: {
    label: "Vincenzo Meccariello",
    href: "https://vincenzomec97-ship-it.github.io/VinMec-portfolio/",
  },
} satisfies SiteContent;
