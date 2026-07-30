import type { Metadata } from "next";

import { RoutePreview } from "@/components/layout/RoutePreview";
import { routePreviews } from "@/content/route-previews";

export const metadata: Metadata = {
  title: "Richiedi una prima consulenza",
  description: routePreviews.contatti.description,
};

export default function ContattiPage() {
  return <RoutePreview {...routePreviews.contatti} />;
}
