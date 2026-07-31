import type { MetadataRoute } from "next";

import { caseStudySlugs } from "@/content/case-studies";
import { journalArticles } from "@/content/journal";
import { absoluteUrl, isPublicIndexingEnabled } from "@/lib/seo";

export const dynamic = "force-static";

const staticPaths = [
  "/",
  "/studio/",
  "/servizi/",
  "/progetti/",
  "/metodo/",
  "/journal/",
  "/faq/",
  "/contatti/",
  "/guida-ristrutturazione-immobile-storico/",
] as const;

export default function sitemap(): MetadataRoute.Sitemap {
  if (!isPublicIndexingEnabled) {
    return [];
  }

  const paths = [
    ...staticPaths,
    ...caseStudySlugs.map((slug) => `/progetti/${slug}/`),
    ...journalArticles.map((article) => `/journal/${article.slug}/`),
  ];

  return paths.flatMap((path) => {
    const url = absoluteUrl(path);
    return url ? [{ url }] : [];
  });
}
