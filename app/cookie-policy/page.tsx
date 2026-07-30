import type { Metadata } from "next";

import { RoutePreview } from "@/components/layout/RoutePreview";
import { routePreviews } from "@/content/route-previews";

export const metadata: Metadata = {
  title: "Cookie policy",
  description: routePreviews.cookiePolicy.description,
  robots: {
    index: false,
    follow: true,
  },
};

export default function CookiePolicyPage() {
  return <RoutePreview {...routePreviews.cookiePolicy} />;
}
