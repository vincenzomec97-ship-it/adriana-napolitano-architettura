import type { Metadata } from "next";
import Link from "next/link";

import { GuideDownloadLink } from "@/components/guide/GuideDownloadLink";
import { guideContent } from "@/content/guide";
import { publicAssetPath } from "@/lib/public-path";
import { createPageMetadata } from "@/lib/seo";

import styles from "./page.module.css";

export const metadata: Metadata = createPageMetadata({
  title: "Checklist per ristrutturare un immobile storico",
  description:
    "Dieci verifiche per ordinare documenti, domande e priorità prima di ristrutturare un immobile storico.",
  path: "/guida-ristrutturazione-immobile-storico/",
});

export default function GuidePage() {
  const {
    eyebrow,
    title,
    description,
    disclaimer,
    pdf,
    introduction,
    items,
    closing,
  } = guideContent;

  return (
    <main className={styles.guidePage} id="main-content">
      <header className={styles.hero}>
        <div>
          <p className={styles.eyebrow}>{eyebrow}</p>
          <h1>{title}</h1>
        </div>
        <div className={styles.heroContext}>
          <p>{description}</p>
          <GuideDownloadLink href={publicAssetPath(pdf.href)} label={pdf.label} />
          <p className={styles.downloadNote}>{pdf.note}</p>
        </div>
      </header>

      <aside className={styles.disclaimer}>
        <strong>Prima di usare la checklist</strong>
        <p>{disclaimer}</p>
      </aside>

      <section className={styles.introduction}>
        <h2>{introduction.title}</h2>
        <div>
          {introduction.paragraphs.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
      </section>

      <div className={styles.checklist}>
        {items.map((item) => (
          <section className={styles.checklistItem} key={item.number}>
            <div className={styles.itemHeading}>
              <p>{item.number}</p>
              <h2>{item.title}</h2>
            </div>
            <div className={styles.itemBody}>
              <p className={styles.itemIntroduction}>{item.introduction}</p>
              <div className={styles.lists}>
                <div>
                  <h3>Domande utili</h3>
                  <ul>
                    {item.questions.map((question) => (
                      <li key={question}>{question}</li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h3>Materiali da cercare</h3>
                  <ul>
                    {item.materials.map((material) => (
                      <li key={material}>{material}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </section>
        ))}
      </div>

      <section className={styles.closing}>
        <h2>{closing.title}</h2>
        <div>
          <p>{closing.description}</p>
          <Link href={closing.cta.href} prefetch={false}>
            {closing.cta.label}
          </Link>
        </div>
      </section>
    </main>
  );
}
