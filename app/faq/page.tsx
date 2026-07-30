import type { Metadata } from "next";

import { RoutePreview } from "@/components/layout/RoutePreview";
import { routePreviews } from "@/content/route-previews";

export const metadata: Metadata = {
  title: "FAQ",
  description: routePreviews.faq.description,
};

export default function FaqPage() {
  return <RoutePreview {...routePreviews.faq} />;
}
