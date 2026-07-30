import type { Metadata } from "next";

import { RoutePreview } from "@/components/layout/RoutePreview";
import { routePreviews } from "@/content/route-previews";

export const metadata: Metadata = {
  title: "Privacy",
  description: routePreviews.privacy.description,
  robots: {
    index: false,
    follow: true,
  },
};

export default function PrivacyPage() {
  return <RoutePreview {...routePreviews.privacy} />;
}
