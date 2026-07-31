import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

import { journalContent } from "@/content/journal";
import { publicAssetPath } from "@/lib/public-path";
import { createPageMetadata } from "@/lib/seo";

import styles from "./page.module.css";

export const metadata: Metadata = createPageMetadata({
  title: "Journal | Restauro, ristrutturazione e materiali",
  description:
    "Guide e approfondimenti per preparare documenti, domande e decisioni prima di recuperare o ristrutturare un immobile.",
  path: "/journal/",
});

export default function JournalPage() {
  const { hero, featured, purpose, upcoming, finalCta } = journalContent;

  return (
    <main className={styles.journal} id="main-content">
      <section className={styles.hero} aria-labelledby="journal-title">
        <p className={styles.eyebrow}>{hero.eyebrow}</p>
        <h1 id="journal-title">{hero.title}</h1>
        <p>{hero.description}</p>
      </section>

      <section
        className={`${styles.featured} ${styles.reveal}`}
        aria-labelledby="featured-article-title"
      >
        <figure>
          <Image
            src={publicAssetPath(featured.article.image.src)}
            alt={featured.article.image.alt}
            width={featured.article.image.width}
            height={featured.article.image.height}
            preload
            sizes="(max-width: 767px) 100vw, 57vw"
          />
          <figcaption>Studio materico, immagine AI temporanea</figcaption>
        </figure>
        <div className={styles.featuredCopy}>
          <p className={styles.featuredLabel}>{featured.label}</p>
          <h2 id="featured-article-title">{featured.article.title}</h2>
          <p>{featured.article.description}</p>
          <div className={styles.articleMeta}>
            <span>{featured.article.publishedLabel}</span>
            <span>{featured.article.readingTime}</span>
          </div>
          <Link
            className={styles.primaryButton}
            href={featured.cta.href}
            prefetch={false}
          >
            {featured.cta.label}
          </Link>
        </div>
      </section>

      <section
        className={`${styles.purpose} ${styles.reveal}`}
        aria-labelledby="journal-purpose-title"
      >
        <h2 id="journal-purpose-title">{purpose.title}</h2>
        <div>
          {purpose.paragraphs.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
      </section>

      <section
        className={`${styles.upcoming} ${styles.reveal}`}
        aria-labelledby="upcoming-title"
      >
        <div className={styles.sectionIntro}>
          <h2 id="upcoming-title">{upcoming.title}</h2>
          <p>{upcoming.introduction}</p>
        </div>
        <div className={styles.topicList}>
          {upcoming.items.map((item) => (
            <article key={item.title}>
              <p>{item.intent}</p>
              <h3>{item.title}</h3>
              <span>In preparazione</span>
            </article>
          ))}
        </div>
      </section>

      <section
        className={`${styles.finalCta} ${styles.reveal}`}
        aria-labelledby="journal-cta-title"
      >
        <h2 id="journal-cta-title">{finalCta.title}</h2>
        <div>
          <p>{finalCta.description}</p>
          <Link
            className={styles.secondaryButton}
            href={finalCta.cta.href}
            prefetch={false}
          >
            {finalCta.cta.label}
          </Link>
        </div>
      </section>
    </main>
  );
}
