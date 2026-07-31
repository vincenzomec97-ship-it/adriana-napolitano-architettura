import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";

import { JsonLd } from "@/components/seo/JsonLd";
import {
  caseStudySlugs,
  getCaseStudy,
} from "@/content/case-studies";
import { publicAssetPath } from "@/lib/public-path";
import { createPageMetadata } from "@/lib/seo";
import { createBreadcrumbStructuredData } from "@/lib/structured-data";

import styles from "./page.module.css";

type ProjectPageProps = Readonly<{
  params: Promise<{ slug: string }>;
}>;

export function generateStaticParams() {
  return caseStudySlugs.map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: ProjectPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = getCaseStudy(slug);

  if (!project) {
    return {};
  }

  return createPageMetadata({
    title: project.metadata.title,
    description: project.metadata.description,
    path: `/progetti/${project.slug}/`,
    image: {
      path: project.hero.image.src,
      width: project.hero.image.width,
      height: project.hero.image.height,
      alt: project.hero.image.alt,
    },
  });
}

export const dynamicParams = false;

export default async function ProjectPage({ params }: ProjectPageProps) {
  const { slug } = await params;
  const project = getCaseStudy(slug);

  if (!project) {
    notFound();
  }

  const breadcrumbData = createBreadcrumbStructuredData([
    { name: "Home", path: "/" },
    { name: "Progetti", path: "/progetti/" },
    {
      name: project.hero.title,
      path: `/progetti/${project.slug}/`,
    },
  ]);

  return (
    <main
      className={`${styles.caseStudy} ${
        project.format === "compact" ? styles.compact : ""
      }`}
      id="main-content"
    >
      <JsonLd data={breadcrumbData} />
      <nav className={styles.breadcrumb} aria-label="Percorso">
        <Link href="/progetti" prefetch={false}>
          Progetti
        </Link>
        <span aria-hidden="true">/</span>
        <span aria-current="page">{project.hero.title}</span>
      </nav>

      <article>
        <header className={styles.hero}>
          <div className={styles.heroCopy}>
            <p className={styles.eyebrow}>{project.hero.eyebrow}</p>
            <h1
              className={
                project.slug === "ex-ospedale-leonardo-bianchi"
                  ? styles.longTitle
                  : undefined
              }
            >
              {project.hero.title}
            </h1>
            <p className={styles.heroDescription}>
              {project.hero.description}
            </p>
          </div>
          <figure className={styles.heroVisual}>
            <Image
              src={publicAssetPath(project.hero.image.src)}
              alt={project.hero.image.alt}
              width={project.hero.image.width}
              height={project.hero.image.height}
              preload
              sizes="(max-width: 767px) 100vw, 54vw"
            />
            <figcaption>{project.hero.image.caption}</figcaption>
          </figure>
        </header>

        <section className={styles.facts} aria-label="Dati del progetto">
          {project.facts.map((fact) => (
            <div key={fact.label}>
              <p>{fact.label}</p>
              <strong>{fact.value}</strong>
            </div>
          ))}
        </section>

        <section
          className={`${styles.introduction} ${styles.reveal}`}
          aria-labelledby="project-context-title"
        >
          <h2 id="project-context-title">{project.introduction.title}</h2>
          <div>
            {project.introduction.paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </section>

        <section
          className={`${styles.challenge} ${styles.reveal}`}
          aria-labelledby="project-challenge-title"
        >
          <div className={styles.challengeCopy}>
            <h2 id="project-challenge-title">{project.challenge.title}</h2>
            <p>{project.challenge.description}</p>
          </div>
          <div className={styles.constraintList}>
            <h3>Vincoli considerati</h3>
            <ul>
              {project.challenge.constraints.map((constraint) => (
                <li key={constraint}>{constraint}</li>
              ))}
            </ul>
          </div>
        </section>

        <section
          className={`${styles.process} ${styles.reveal}`}
          aria-labelledby="project-process-title"
        >
          <h2 id="project-process-title">{project.process.title}</h2>
          <div className={styles.processGrid}>
            {project.process.steps.map((step) => (
              <article key={step.title}>
                <h3>{step.title}</h3>
                <p>{step.description}</p>
              </article>
            ))}
          </div>
        </section>

        <section
          className={`${styles.proposal} ${styles.reveal}`}
          aria-labelledby="project-proposal-title"
        >
          <div className={styles.proposalCopy}>
            <h2 id="project-proposal-title">{project.proposal.title}</h2>
            {project.proposal.paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
          <div className={styles.strategyList}>
            <h3>Strategie progettuali</h3>
            <ul>
              {project.proposal.strategies.map((strategy) => (
                <li key={strategy}>{strategy}</li>
              ))}
            </ul>
          </div>
        </section>

        <section className={`${styles.gallery} ${styles.reveal}`} aria-label="Elaborati selezionati">
          {project.gallery.map((image, index) => (
            <figure className={styles[`galleryItem${index + 1}`]} key={image.src}>
              <Image
                src={publicAssetPath(image.src)}
                alt={image.alt}
                width={image.width}
                height={image.height}
                sizes={
                  index === 0
                    ? "(max-width: 767px) 100vw, 62vw"
                    : "(max-width: 767px) 100vw, 40vw"
                }
              />
              <figcaption>{image.caption}</figcaption>
            </figure>
          ))}
        </section>

        <section
          className={`${styles.outcome} ${styles.reveal}`}
          aria-labelledby="project-outcome-title"
        >
          <h2 id="project-outcome-title">{project.outcome.title}</h2>
          <div>
            <p>{project.outcome.description}</p>
            <p className={styles.outcomeNote}>{project.outcome.note}</p>
          </div>
        </section>

        <section
          className={`${styles.next} ${styles.reveal}`}
          aria-labelledby="next-project-title"
        >
          <div>
            <p>{project.nextProject.label}</p>
            <h2 id="next-project-title">{project.nextProject.title}</h2>
            <Link
              className={styles.textLink}
              href={project.nextProject.href}
              prefetch={false}
            >
              Esplora il progetto
            </Link>
          </div>
          <div className={styles.contactCta}>
            <p>Hai un immobile con una storia da comprendere?</p>
            <Link
              className={styles.secondaryButton}
              href="/contatti"
              prefetch={false}
            >
              Richiedi una prima valutazione
            </Link>
          </div>
        </section>
      </article>
    </main>
  );
}
