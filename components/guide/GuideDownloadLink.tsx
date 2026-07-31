"use client";

import { emitAnalyticsEvent } from "@/lib/analytics";

import styles from "./GuideDownloadLink.module.css";

type GuideDownloadLinkProps = Readonly<{
  href: string;
  label: string;
}>;

export function GuideDownloadLink({
  href,
  label,
}: GuideDownloadLinkProps) {
  function registerDownload() {
    emitAnalyticsEvent("guide_download", {
      page: "guida-ristrutturazione-immobile-storico",
      asset: "checklist-pdf",
      location: "guide-hero",
    });
  }

  return (
    <a
      className={styles.download}
      href={href}
      download
      onClick={registerDownload}
    >
      {label}
    </a>
  );
}
