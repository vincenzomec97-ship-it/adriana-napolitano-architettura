import Link from "next/link";

import type { LegalPageContent } from "@/content/legal";

import styles from "./LegalPage.module.css";

type LegalPageProps = Readonly<{
  content: LegalPageContent;
}>;

export function LegalPage({ content }: LegalPageProps) {
  return (
    <main className={styles.legalPage} id="main-content">
      <header className={styles.hero}>
        <p className={styles.eyebrow}>{content.eyebrow}</p>
        <h1>{content.title}</h1>
        <div className={styles.heroContext}>
          <p>{content.description}</p>
          <p className={styles.updated}>{content.updatedLabel}</p>
        </div>
      </header>

      <aside className={styles.notice}>
        <h2>{content.notice.title}</h2>
        <p>{content.notice.description}</p>
      </aside>

      <div className={styles.body}>
        <nav className={styles.contents} aria-label="Indice della pagina">
          <p>In questa pagina</p>
          <ol>
            {content.sections.map((section, index) => (
              <li key={section.title}>
                <a href={`#legal-section-${index + 1}`}>{section.title}</a>
              </li>
            ))}
          </ol>
        </nav>

        <div className={styles.sections}>
          {content.sections.map((section, index) => (
            <section
              id={`legal-section-${index + 1}`}
              key={section.title}
              className={styles.section}
            >
              <h2>{section.title}</h2>
              <div>
                {section.paragraphs.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
                {section.items ? (
                  <ul>
                    {section.items.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                ) : null}
              </div>
            </section>
          ))}
        </div>
      </div>

      <section className={styles.sources} aria-labelledby="legal-sources-title">
        <h2 id="legal-sources-title">Fonti istituzionali consultate</h2>
        <div>
          <ul>
            {content.sources.map((source) => (
              <li key={source.href}>
                <a href={source.href} rel="noreferrer" target="_blank">
                  {source.label}
                  <span className={styles.visuallyHidden}>
                    {" "}
                    (si apre in una nuova scheda)
                  </span>
                </a>
              </li>
            ))}
          </ul>
          <p>
            Fonti consultate il 31 luglio 2026. La loro presenza non sostituisce
            la revisione del caso concreto.
          </p>
        </div>
      </section>

      <section className={styles.finalCta}>
        <h2>Hai una domanda sul sito o sui dati?</h2>
        <div>
          <p>
            La configurazione definitiva verrà completata prima della
            pubblicazione reale.
          </p>
          <Link href="/contatti" prefetch={false}>
            Vai ai contatti
          </Link>
        </div>
      </section>
    </main>
  );
}
