import type { Metadata } from "next";

import { RoutePreview } from "@/components/layout/RoutePreview";
import { routePreviews } from "@/content/route-previews";

export const metadata: Metadata = {
  title: "Studio",
  description: routePreviews.studio.description,
};

export default function StudioPage() {
  return <RoutePreview {...routePreviews.studio} />;
}
