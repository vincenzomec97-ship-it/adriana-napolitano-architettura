import type { Metadata } from "next";
import Link from "next/link";

import { ContactForm } from "@/components/contact/ContactForm";
import { contactContent } from "@/content/contact";
import { siteContent } from "@/content/site";
import { createPageMetadata } from "@/lib/seo";

import styles from "./page.module.css";

export const metadata: Metadata = createPageMetadata({
  title: "Richiedi una prima consulenza",
  description:
    "Racconta il tuo immobile, la località, le esigenze e la fase del progetto per richiedere una prima valutazione.",
  path: "/contatti/",
});

export default function ContattiPage() {
  const { hero, preparation, form, nextSteps, directContact } = contactContent;
  const { contact } = siteContent;

  return (
    <main className={styles.contactPage} id="main-content">
      <section className={styles.hero} aria-labelledby="contact-title">
        <div>
          <p className={styles.eyebrow}>{hero.eyebrow}</p>
          <h1 id="contact-title">{hero.title}</h1>
        </div>
        <p className={styles.heroDescription}>{hero.description}</p>
      </section>

      <section
        className={styles.preparation}
        aria-labelledby="contact-preparation-title"
      >
        <div className={styles.sectionIntro}>
          <h2 id="contact-preparation-title">{preparation.title}</h2>
          <p>{preparation.introduction}</p>
        </div>
        <div className={styles.preparationGrid}>
          {preparation.items.map((item) => (
            <article key={item.number}>
              <p className={styles.number}>{item.number}</p>
              <h3>{item.title}</h3>
              <p>{item.description}</p>
            </article>
          ))}
        </div>
      </section>

      <section
        className={styles.contactSection}
        aria-labelledby="contact-form-title"
      >
        <div className={styles.formHeading}>
          <p className={styles.eyebrow}>{form.eyebrow}</p>
          <h2 id="contact-form-title">{form.title}</h2>
          <p>{form.description}</p>
        </div>

        <div className={styles.formPanel}>
          <ContactForm content={form} />
        </div>

        <aside className={styles.contactAside}>
          <div className={styles.nextSteps}>
            <h2>{nextSteps.title}</h2>
            {nextSteps.items.map((item) => (
              <article key={item.number}>
                <p className={styles.number}>{item.number}</p>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </article>
            ))}
          </div>

          <div className={styles.directContact}>
            <h2>{directContact.title}</h2>
            <p>{directContact.description}</p>
            <div className={styles.directLinks}>
              <a href={`mailto:${contact.email}`}>{contact.email}</a>
              <a href={contact.phoneHref}>{contact.phoneLabel}</a>
              <a
                href={contact.linkedinHref}
                rel="noreferrer"
                target="_blank"
              >
                <span>{contact.linkedinLabel}</span>
                <span className={styles.visuallyHidden}>
                  {" "}
                  (si apre in una nuova scheda)
                </span>
              </a>
              <Link href="/faq" prefetch={false}>
                Consulta le FAQ
              </Link>
            </div>
          </div>
        </aside>
      </section>
    </main>
  );
}
