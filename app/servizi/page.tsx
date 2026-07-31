import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

import { serviziContent } from "@/content/servizi";
import { publicAssetPath } from "@/lib/public-path";
import { createPageMetadata } from "@/lib/seo";

import styles from "./page.module.css";

export const metadata: Metadata = createPageMetadata({
  title: "Restauro e ristrutturazione | Servizi di architettura",
  description:
    "Restauro, valorizzazione, ristrutturazione e consulenza preliminare per immobili esistenti, dimore importanti e luoghi storici.",
  path: "/servizi/",
});

export default function ServiziPage() {
  const { hero, orientation, services, scope, consultation } = serviziContent;

  return (
    <main className={styles.servicesPage} id="main-content">
      <section className={styles.hero} aria-labelledby="services-title">
        <div className={styles.heroCopy}>
          <p className={styles.eyebrow}>{hero.eyebrow}</p>
          <h1 id="services-title">{hero.title}</h1>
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
            sizes="(max-width: 767px) 100vw, 47vw"
          />
          <figcaption>Studio materico, immagine AI temporanea</figcaption>
        </figure>
      </section>

      <section
        className={`${styles.orientation} ${styles.reveal}`}
        aria-labelledby="orientation-title"
      >
        <h2 id="orientation-title">{orientation.title}</h2>
        <div>
          {orientation.paragraphs.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
      </section>

      <section
        className={`${styles.serviceSection} ${styles.reveal}`}
        aria-labelledby="service-list-title"
      >
        <div className={styles.sectionIntro}>
          <h2 id="service-list-title">{services.title}</h2>
          <p>{services.introduction}</p>
        </div>

        <div className={styles.serviceList}>
          {services.items.map((service) => (
            <article
              className={styles.service}
              id={service.id}
              key={service.id}
            >
              <div className={styles.serviceHeading}>
                <p className={styles.serviceNumber} aria-hidden="true">
                  {service.number}
                </p>
                <h3>{service.title}</h3>
                <p className={styles.serviceSummary}>{service.summary}</p>
              </div>

              <figure className={styles.serviceVisual}>
                <Image
                  src={publicAssetPath(service.image.src)}
                  alt={service.image.alt}
                  width={service.image.width}
                  height={service.image.height}
                  sizes="(max-width: 767px) 100vw, 38vw"
                />
                <figcaption>{service.relatedProject}</figcaption>
              </figure>

              <div className={styles.serviceDetails}>
                <div>
                  <h4>Per chi</h4>
                  <p>{service.forWhom}</p>
                </div>
                <div>
                  <h4>Attività possibili</h4>
                  <ul>
                    {service.activities.map((activity) => (
                      <li key={activity}>{activity}</li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h4>Risultato atteso</h4>
                  <p>{service.outcome}</p>
                </div>
                <p className={styles.boundary}>{service.boundary}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section
        className={`${styles.scope} ${styles.reveal}`}
        aria-labelledby="scope-title"
      >
        <div className={styles.scopeIntro}>
          <h2 id="scope-title">{scope.title}</h2>
          <p>{scope.description}</p>
        </div>
        <div className={styles.scopeItems}>
          {scope.items.map((item) => (
            <article key={item.title}>
              <h3>{item.title}</h3>
              <p>{item.description}</p>
            </article>
          ))}
        </div>
      </section>

      <section
        className={`${styles.consultation} ${styles.reveal}`}
        aria-labelledby="consultation-title"
      >
        <h2 id="consultation-title">{consultation.title}</h2>
        <div>
          <p>{consultation.description}</p>
          <Link
            className={styles.secondaryButton}
            href={consultation.cta.href}
            prefetch={false}
          >
            {consultation.cta.label}
          </Link>
        </div>
      </section>
    </main>
  );
}
