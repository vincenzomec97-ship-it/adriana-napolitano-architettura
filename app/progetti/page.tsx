import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

import { progettiContent } from "@/content/progetti";
import { publicAssetPath } from "@/lib/public-path";
import { createPageMetadata } from "@/lib/seo";

import styles from "./page.module.css";

export const metadata: Metadata = createPageMetadata({
  title: "Progetti di architettura e restauro",
  description:
    "Progetti accademici di restauro, riuso e trasformazione dell’esistente, presentati con stato, contributo e crediti trasparenti.",
  path: "/progetti/",
});

export default function ProgettiPage() {
  const { hero, transparency, featured, archive, reading, finalCta } =
    progettiContent;

  return (
    <main className={styles.projectsPage} id="main-content">
      <section className={styles.hero} aria-labelledby="projects-title">
        <div className={styles.heroCopy}>
          <p className={styles.eyebrow}>{hero.eyebrow}</p>
          <h1 id="projects-title">{hero.title}</h1>
        </div>
        <div className={styles.heroContext}>
          <p>{hero.description}</p>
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
      </section>

      <aside className={styles.transparency} aria-labelledby="honesty-title">
        <h2 id="honesty-title">{transparency.title}</h2>
        <p>{transparency.description}</p>
      </aside>

      <section
        className={`${styles.featured} ${styles.reveal}`}
        id="castelpoto"
        aria-labelledby="featured-title"
      >
        <div className={styles.featuredHeader}>
          <div>
            <p>{featured.category}</p>
            <h2 id="featured-title">{featured.title}</h2>
          </div>
          <p className={styles.place}>{featured.place}</p>
        </div>

        <div className={styles.featuredGallery}>
          <figure className={styles.featuredPrimary}>
            <Image
              src={publicAssetPath(featured.image.src)}
              alt={featured.image.alt}
              width={featured.image.width}
              height={featured.image.height}
              preload
              sizes="(max-width: 767px) 100vw, 63vw"
            />
          </figure>
          <figure className={styles.featuredSupporting}>
            <Image
              src={publicAssetPath(featured.supportingImage.src)}
              alt={featured.supportingImage.alt}
              width={featured.supportingImage.width}
              height={featured.supportingImage.height}
              sizes="(max-width: 767px) 74vw, 29vw"
            />
          </figure>
        </div>

        <div className={styles.featuredStory}>
          <p className={styles.status}>{featured.status}</p>
          <div>
            <p>{featured.description}</p>
            <p>
              <strong>Contributo:</strong> {featured.contribution}
            </p>
            <p className={styles.credit}>{featured.credit}</p>
            <Link
              className={styles.projectLink}
              href={featured.href}
              prefetch={false}
            >
              Leggi il case study
            </Link>
          </div>
        </div>
      </section>

      <section
        className={`${styles.archive} ${styles.reveal}`}
        aria-labelledby="archive-title"
      >
        <div className={styles.sectionIntro}>
          <h2 id="archive-title">{archive.title}</h2>
          <p>{archive.introduction}</p>
        </div>

        <div className={styles.projectGrid}>
          {archive.items.map((project, index) => (
            <article
              className={styles[`project${index + 1}`]}
              key={project.title}
            >
              <figure>
                <Image
                  src={publicAssetPath(project.image.src)}
                  alt={project.image.alt}
                  width={project.image.width}
                  height={project.image.height}
                  sizes={
                    index === 0
                      ? "(max-width: 767px) 100vw, 55vw"
                      : "(max-width: 767px) 100vw, 35vw"
                  }
                />
              </figure>
              <div className={styles.projectCopy}>
                <p className={styles.projectMeta}>
                  {project.category} · {project.place}
                </p>
                <h3>{project.title}</h3>
                <p>{project.description}</p>
                <p>
                  <strong>Contributo:</strong> {project.contribution}
                </p>
                <p className={styles.status}>{project.status}</p>
                <p className={styles.credit}>{project.credit}</p>
                <Link
                  className={styles.projectLink}
                  href={project.href}
                  prefetch={false}
                >
                  Esplora il progetto
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section
        className={`${styles.reading} ${styles.reveal}`}
        aria-labelledby="reading-title"
      >
        <h2 id="reading-title">{reading.title}</h2>
        <div>
          {reading.items.map((item) => (
            <article key={item.title}>
              <h3>{item.title}</h3>
              <p>{item.description}</p>
            </article>
          ))}
        </div>
      </section>

      <section
        className={`${styles.finalCta} ${styles.reveal}`}
        aria-labelledby="projects-cta-title"
      >
        <h2 id="projects-cta-title">{finalCta.title}</h2>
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
