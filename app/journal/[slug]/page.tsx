import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";

import { JsonLd } from "@/components/seo/JsonLd";
import {
  getJournalArticle,
  journalArticles,
} from "@/content/journal";
import { publicAssetPath } from "@/lib/public-path";
import { createPageMetadata } from "@/lib/seo";
import {
  createArticleStructuredData,
  createBreadcrumbStructuredData,
} from "@/lib/structured-data";

import styles from "./page.module.css";

type ArticlePageProps = Readonly<{
  params: Promise<{ slug: string }>;
}>;

export function generateStaticParams() {
  return journalArticles.map((article) => ({ slug: article.slug }));
}

export async function generateMetadata({
  params,
}: ArticlePageProps): Promise<Metadata> {
  const { slug } = await params;
  const article = getJournalArticle(slug);

  if (!article) {
    return {};
  }

  return createPageMetadata({
    title: article.metadata.title,
    description: article.metadata.description,
    path: `/journal/${article.slug}/`,
    type: "article",
    modifiedTime: article.metadata.modifiedDate,
    image: {
      path: article.image.src,
      width: article.image.width,
      height: article.image.height,
      alt: article.image.alt,
    },
  });
}

export const dynamicParams = false;

export default async function ArticlePage({ params }: ArticlePageProps) {
  const { slug } = await params;
  const article = getJournalArticle(slug);

  if (!article) {
    notFound();
  }

  const articlePath = `/journal/${article.slug}/`;
  const breadcrumbData = createBreadcrumbStructuredData([
    { name: "Home", path: "/" },
    { name: "Journal", path: "/journal/" },
    { name: article.title, path: articlePath },
  ]);
  const articleData = createArticleStructuredData({
    path: articlePath,
    headline: article.title,
    description: article.description,
    imagePath: article.image.src,
    dateModified: article.metadata.modifiedDate,
  });

  return (
    <main className={styles.articlePage} id="main-content">
      <JsonLd data={breadcrumbData} />
      <JsonLd data={articleData} />
      <nav className={styles.breadcrumb} aria-label="Percorso">
        <Link href="/journal" prefetch={false}>
          Journal
        </Link>
        <span aria-hidden="true">/</span>
        <span aria-current="page">{article.title}</span>
      </nav>

      <article>
        <header className={styles.hero}>
          <div className={styles.heroCopy}>
            <p className={styles.eyebrow}>{article.category}</p>
            <h1>{article.title}</h1>
            <p className={styles.heroDescription}>{article.description}</p>
            <div className={styles.articleMeta}>
              <span>{article.publishedLabel}</span>
              <span>{article.readingTime}</span>
            </div>
          </div>
          <figure className={styles.heroVisual}>
            <Image
              src={publicAssetPath(article.image.src)}
              alt={article.image.alt}
              width={article.image.width}
              height={article.image.height}
              preload
              sizes="(max-width: 767px) 100vw, 42vw"
            />
            <figcaption>Studio materico, immagine AI temporanea</figcaption>
          </figure>
        </header>

        <aside className={styles.disclaimer}>
          <strong>Nota importante</strong>
          <p>
            Contenuto informativo generale. Pratiche, vincoli e verifiche devono
            essere valutati sul singolo immobile da professionisti e uffici
            competenti.
          </p>
        </aside>

        <section
          className={styles.introduction}
          aria-labelledby="article-introduction-title"
        >
          <h2 id="article-introduction-title">Prima delle soluzioni.</h2>
          <div>
            {article.introduction.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </section>

        <nav className={styles.contents} aria-label="Indice dell’articolo">
          <h2>In questa guida</h2>
          <ol>
            {article.sections.map((section) => (
              <li key={section.id}>
                <a href={`#${section.id}`}>{section.title}</a>
              </li>
            ))}
          </ol>
        </nav>

        <div className={styles.articleBody}>
          {article.sections.map((section) => (
            <section
              className={styles.articleSection}
              id={section.id}
              key={section.id}
              aria-labelledby={`${section.id}-title`}
            >
              <h2 id={`${section.id}-title`}>{section.title}</h2>
              <div className={styles.sectionContent}>
                {section.paragraphs.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
                {section.checklist ? (
                  <div className={styles.checklist}>
                    <h3>Elementi utili</h3>
                    <ul>
                      {section.checklist.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  </div>
                ) : null}
              </div>
            </section>
          ))}
        </div>

        <section
          className={styles.conclusion}
          aria-labelledby="article-conclusion-title"
        >
          <h2 id="article-conclusion-title">{article.conclusion.title}</h2>
          <div>
            {article.conclusion.paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
            <Link
              className={styles.primaryButton}
              href="/contatti"
              prefetch={false}
            >
              Racconta il tuo immobile
            </Link>
          </div>
        </section>

        <section
          className={styles.sources}
          aria-labelledby="article-sources-title"
        >
          <h2 id="article-sources-title">Fonti istituzionali</h2>
          <ul>
            {article.sources.map((source) => (
              <li key={source.href}>
                <a href={source.href} rel="noreferrer" target="_blank">
                  {source.label}
                </a>
              </li>
            ))}
          </ul>
          <p>
            Fonti consultate il 31 luglio 2026. Prima di applicare le
            informazioni a un caso reale, verificare aggiornamenti e competenza
            territoriale.
          </p>
        </section>
      </article>
    </main>
  );
}
