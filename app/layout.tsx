import type { Metadata } from "next";
import { Figtree, Newsreader } from "next/font/google";
import type { ReactNode } from "react";

import { AnalyticsController } from "@/components/analytics/AnalyticsController";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { siteContent } from "@/content/site";
import {
  createPageMetadata,
  publicSiteUrl,
} from "@/lib/seo";

import "./globals.css";

export const dynamic = "error";

const figtree = Figtree({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-figtree",
});

const newsreader = Newsreader({
  subsets: ["latin"],
  display: "swap",
  style: ["normal", "italic"],
  variable: "--font-newsreader",
});

const rootMetadata = createPageMetadata({
  title: "Adriana Napolitano | Architettura e restauro",
  description:
    "Architettura, restauro e progettazione per immobili che hanno già una storia.",
  path: "/",
});

const googleSiteVerification =
  process.env.GOOGLE_SITE_VERIFICATION?.trim();

export const metadata: Metadata = {
  ...rootMetadata,
  metadataBase: publicSiteUrl ?? undefined,
  title: {
    default: "Adriana Napolitano | Architettura e restauro",
    template: "%s | Adriana Napolitano",
  },
  applicationName: `${siteContent.brand.name} — ${siteContent.brand.descriptor}`,
  authors: [{ name: siteContent.brand.name }],
  creator: siteContent.brand.name,
  publisher: siteContent.brand.name,
  category: "architecture",
  verification: googleSiteVerification
    ? { google: googleSiteVerification }
    : undefined,
};

type RootLayoutProps = Readonly<{
  children: ReactNode;
}>;

export default function RootLayout({ children }: RootLayoutProps) {
  return (
    <html lang="it" className={`${figtree.variable} ${newsreader.variable}`}>
      <body>
        <AnalyticsController />
        <a className="skip-link" href="#main-content">
          Vai al contenuto
        </a>
        <SiteHeader />
        {children}
        <SiteFooter />
      </body>
    </html>
  );
}
