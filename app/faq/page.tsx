import type { Metadata } from "next";
import Link from "next/link";

import { faqContent } from "@/content/faq";
import { createPageMetadata } from "@/lib/seo";

import styles from "./page.module.css";

export const metadata: Metadata = createPageMetadata({
  title: "FAQ | Restauro, ristrutturazione e primo contatto",
  description:
    "Risposte su servizi, territorio, primo contatto, costi, tempi e progetti accademici di Adriana Napolitano.",
  path: "/faq/",
});

export default function FaqPage() {
  const { hero, groups, finalCta } = faqContent;

  return (
    <main className={styles.faqPage} id="main-content">
      <section className={styles.hero} aria-labelledby="faq-title">
        <div>
          <p className={styles.eyebrow}>{hero.eyebrow}</p>
          <h1 id="faq-title">{hero.title}</h1>
        </div>
        <div className={styles.heroContext}>
          <p>{hero.description}</p>
          <Link
            className={styles.primaryButton}
            href={hero.cta.href}
            prefetch={false}
          >
            {hero.cta.label}
          </Link>
        </div>
      </section>

      <div className={styles.faqGroups}>
        {groups.map((group, groupIndex) => (
          <section
            className={styles.faqGroup}
            key={group.title}
            aria-labelledby={`faq-group-${groupIndex + 1}-title`}
          >
            <h2 id={`faq-group-${groupIndex + 1}-title`}>
              {group.title}
            </h2>
            <div className={styles.questions}>
              {group.items.map((item, itemIndex) => (
                <details
                  data-analytics-event="faq_open"
                  data-analytics-id={`faq-${groupIndex + 1}-${itemIndex + 1}`}
                  key={item.question}
                >
                  <summary>{item.question}</summary>
                  <div className={styles.answer}>
                    <p>{item.answer}</p>
                    {item.link ? (
                      <Link href={item.link.href} prefetch={false}>
                        {item.link.label}
                      </Link>
                    ) : null}
                  </div>
                </details>
              ))}
            </div>
          </section>
        ))}
      </div>

      <section
        className={styles.finalCta}
        aria-labelledby="faq-cta-title"
      >
        <h2 id="faq-cta-title">{finalCta.title}</h2>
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
