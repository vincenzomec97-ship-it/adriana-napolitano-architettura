import type { Metadata } from "next";

import { RoutePreview } from "@/components/layout/RoutePreview";
import { routePreviews } from "@/content/route-previews";

export const metadata: Metadata = {
  title: "Journal",
  description: routePreviews.journal.description,
};

export default function JournalPage() {
  return <RoutePreview {...routePreviews.journal} />;
}
