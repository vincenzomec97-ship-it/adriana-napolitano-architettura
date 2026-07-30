import type { Metadata } from "next";

import { RoutePreview } from "@/components/layout/RoutePreview";
import { routePreviews } from "@/content/route-previews";

export const metadata: Metadata = {
  title: "Progetti",
  description: routePreviews.progetti.description,
};

export default function ProgettiPage() {
  return <RoutePreview {...routePreviews.progetti} />;
}
