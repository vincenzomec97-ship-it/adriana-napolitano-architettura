import type { Metadata } from "next";

import { LegalPage } from "@/components/legal/LegalPage";
import { legalContent } from "@/content/legal";
import { createPageMetadata } from "@/lib/seo";

export const metadata: Metadata = createPageMetadata({
  title: "Privacy",
  description:
    "Bozza dimostrativa sulla gestione dei dati del sito, da completare e verificare prima della pubblicazione reale.",
  path: "/privacy/",
  index: false,
});

export default function PrivacyPage() {
  return <LegalPage content={legalContent.privacy} />;
}
