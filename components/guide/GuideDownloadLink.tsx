"use client";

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
    window.dispatchEvent(
      new CustomEvent("site:analytics", {
        detail: {
          event: "guide_download",
          page: "guida-ristrutturazione-immobile-storico",
          asset: "checklist-pdf",
        },
      }),
    );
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
