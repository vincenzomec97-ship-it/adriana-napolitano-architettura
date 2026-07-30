import type { Metadata } from "next";

import { RoutePreview } from "@/components/layout/RoutePreview";
import { routePreviews } from "@/content/route-previews";

export const metadata: Metadata = {
  title: "Servizi",
  description: routePreviews.servizi.description,
};

export default function ServiziPage() {
  return <RoutePreview {...routePreviews.servizi} />;
}
