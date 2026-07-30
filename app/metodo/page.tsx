import type { Metadata } from "next";

import { RoutePreview } from "@/components/layout/RoutePreview";
import { routePreviews } from "@/content/route-previews";

export const metadata: Metadata = {
  title: "Metodo",
  description: routePreviews.metodo.description,
};

export default function MetodoPage() {
  return <RoutePreview {...routePreviews.metodo} />;
}
