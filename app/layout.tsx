import type { Metadata } from "next";
import { Figtree, Newsreader } from "next/font/google";
import type { ReactNode } from "react";

import { SiteFooter } from "@/components/layout/SiteFooter";
import { SiteHeader } from "@/components/layout/SiteHeader";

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

export const metadata: Metadata = {
  title: {
    default: "Adriana Napolitano | Architettura e restauro",
    template: "%s | Adriana Napolitano",
  },
  description:
    "Architettura, restauro e progettazione per immobili che hanno già una storia.",
};

type RootLayoutProps = Readonly<{
  children: ReactNode;
}>;

export default function RootLayout({ children }: RootLayoutProps) {
  return (
    <html lang="it" className={`${figtree.variable} ${newsreader.variable}`}>
      <body>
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
