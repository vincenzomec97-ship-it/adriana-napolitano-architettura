import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

import { methodContent } from "@/content/metodo";
import { publicAssetPath } from "@/lib/public-path";
import { createPageMetadata } from "@/lib/seo";

import styles from "./page.module.css";

export const metadata: Metadata = createPageMetadata({
  title: "Metodo di progettazione",
  description:
    "Le fasi per comprendere un immobile, definire priorità e costruire un percorso progettuale chiaro.",
  path: "/metodo/",
});

export default function MetodoPage() {
  const { hero, principle, process, preparation, firstContact, boundaries } =
    methodContent;

  return (
    <main className={styles.method} id="main-content">
      <section className={styles.hero} aria-labelledby="method-title">
        <div className={styles.heroCopy}>
          <p className={styles.eyebrow}>{hero.eyebrow}</p>
          <h1 id="method-title">{hero.title}</h1>
          <p className={styles.heroDescription}>{hero.description}</p>
          <div className={styles.heroActions}>
            <Link
              className={styles.primaryButton}
              href={hero.primaryCta.href}
              prefetch={false}
            >
              {hero.primaryCta.label}
            </Link>
            <Link
              className={styles.textLink}
              href={hero.secondaryCta.href}
              prefetch={false}
            >
              {hero.secondaryCta.label}
            </Link>
          </div>
        </div>

        <figure className={styles.heroVisual}>
          <Image
            src={publicAssetPath(hero.image.src)}
            alt={hero.image.alt}
            width={hero.image.width}
            height={hero.image.height}
            preload
            sizes="(max-width: 767px) 100vw, 56vw"
          />
          <figcaption>{hero.image.caption}</figcaption>
        </figure>
      </section>

      <section
        className={`${styles.principle} ${styles.reveal}`}
        aria-labelledby="principle-title"
      >
        <h2 id="principle-title">{principle.title}</h2>
        <div>
          {principle.paragraphs.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
      </section>

      <section
        className={`${styles.process} ${styles.reveal}`}
        aria-labelledby="process-title"
        data-analytics-view="method_view"
        data-analytics-id="method-process"
      >
        <div className={styles.processIntro}>
          <h2 id="process-title">{process.title}</h2>
          <p>{process.introduction}</p>
        </div>

        <div className={styles.chapterList}>
          {process.chapters.map((chapter) => (
            <section
              className={styles.chapter}
              aria-labelledby={`chapter-${chapter.title.toLowerCase()}`}
              key={chapter.title}
            >
              <div className={styles.chapterIntro}>
                <h3 id={`chapter-${chapter.title.toLowerCase()}`}>
                  {chapter.title}
                </h3>
                <p>{chapter.description}</p>
              </div>

              <div className={styles.phaseGrid}>
                {chapter.phases.map((phase) => (
                  <article key={phase.title}>
                    <h4>{phase.title}</h4>
                    <p className={styles.phaseQuestion}>{phase.question}</p>
                    <p>{phase.description}</p>
                    <div className={styles.phaseOutcome}>
                      <span>A cosa serve</span>
                      <p>{phase.outcome}</p>
                    </div>
                  </article>
                ))}
              </div>
            </section>
          ))}
        </div>
      </section>

      <section
        className={`${styles.preparation} ${styles.reveal}`}
        aria-labelledby="preparation-title"
      >
        <div className={styles.preparationIntro}>
          <h2 id="preparation-title">{preparation.title}</h2>
          <p>{preparation.introduction}</p>
        </div>

        <div className={styles.preparationGroups}>
          {preparation.groups.map((group) => (
            <div key={group.title}>
              <h3>{group.title}</h3>
              <ul>
                {group.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      <section
        className={`${styles.firstContact} ${styles.reveal}`}
        aria-labelledby="first-contact-title"
      >
        <div className={styles.firstContactIntro}>
          <h2 id="first-contact-title">{firstContact.title}</h2>
          <p>{firstContact.description}</p>
        </div>

        <div className={styles.outcomes}>
          {firstContact.outcomes.map((outcome) => (
            <article key={outcome.title}>
              <h3>{outcome.title}</h3>
              <p>{outcome.description}</p>
            </article>
          ))}
        </div>
      </section>

      <aside
        className={`${styles.boundaries} ${styles.reveal}`}
        aria-labelledby="boundaries-title"
      >
        <h2 id="boundaries-title">{boundaries.title}</h2>
        <p>{boundaries.description}</p>
        <Link className={styles.textLink} href="/faq" prefetch={false}>
          Leggi tutte le FAQ
        </Link>
      </aside>
    </main>
  );
}
