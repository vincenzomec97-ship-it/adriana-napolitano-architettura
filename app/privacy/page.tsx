import type { Metadata } from "next";

import { LegalPage } from "@/components/legal/LegalPage";
import { legalContent } from "@/content/legal";

export const metadata: Metadata = {
  title: "Privacy",
  description:
    "Bozza dimostrativa sulla gestione dei dati del sito, da completare e verificare prima della pubblicazione reale.",
  robots: {
    index: false,
    follow: true,
  },
};

export default function PrivacyPage() {
  return <LegalPage content={legalContent.privacy} />;
}
