import type { Metadata } from "next";

import { LegalPage } from "@/components/legal/LegalPage";
import { legalContent } from "@/content/legal";
import { createPageMetadata } from "@/lib/seo";

export const metadata: Metadata = createPageMetadata({
  title: "Cookie policy",
  description:
    "Configurazione dimostrativa di cookie e strumenti di tracciamento, da verificare dopo il deploy e ogni nuova integrazione.",
  path: "/cookie-policy/",
  index: false,
});

export default function CookiePolicyPage() {
  return <LegalPage content={legalContent.cookie} />;
}
