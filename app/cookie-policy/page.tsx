import type { Metadata } from "next";

import { LegalPage } from "@/components/legal/LegalPage";
import { legalContent } from "@/content/legal";

export const metadata: Metadata = {
  title: "Cookie policy",
  description:
    "Configurazione dimostrativa di cookie e strumenti di tracciamento, da verificare dopo il deploy e ogni nuova integrazione.",
  robots: {
    index: false,
    follow: true,
  },
};

export default function CookiePolicyPage() {
  return <LegalPage content={legalContent.cookie} />;
}
