import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

import { JsonLd } from "@/components/seo/JsonLd";
import { studioContent } from "@/content/studio";
import { publicAssetPath } from "@/lib/public-path";
import { createPageMetadata } from "@/lib/seo";
import { createProfileStructuredData } from "@/lib/structured-data";

import styles from "./page.module.css";

export const metadata: Metadata = createPageMetadata({
  title: "Profilo, formazione e collaborazioni",
  description:
    "Conosci formazione, sensibilità progettuale ed esperienze di Adriana Napolitano, architetta con base a Milano.",
  path: "/studio/",
});

export default function StudioPage() {
  const {
    hero,
    profile,
    focus,
    experience,
    education,
    capabilities,
    collaboration,
  } = studioContent;

  return (
    <main className={styles.studio} id="main-content">
      <JsonLd data={createProfileStructuredData()} />
      <section className={styles.hero} aria-labelledby="studio-title">
        <div className={styles.heroCopy}>
          <p className={styles.eyebrow}>{hero.eyebrow}</p>
          <h1 id="studio-title">{hero.title}</h1>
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
            sizes="(max-width: 767px) 84vw, 38vw"
          />
        </figure>
      </section>

      <section
        className={`${styles.profile} ${styles.reveal}`}
        aria-labelledby="profile-title"
      >
        <h2 id="profile-title">{profile.title}</h2>
        <div className={styles.profileCopy}>
          {profile.paragraphs.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
        <blockquote>{profile.statement}</blockquote>
      </section>

      <section
        className={`${styles.focus} ${styles.reveal}`}
        aria-labelledby="focus-title"
      >
        <div className={styles.sectionIntro}>
          <h2 id="focus-title">{focus.title}</h2>
          <p>{focus.introduction}</p>
        </div>

        <div className={styles.focusGrid}>
          {focus.items.map((item, index) => (
            <article
              className={styles[`focusItem${index + 1}`]}
              key={item.title}
            >
              <h3>{item.title}</h3>
              <p>{item.description}</p>
            </article>
          ))}
        </div>
      </section>

      <section
        className={`${styles.experience} ${styles.reveal}`}
        aria-labelledby="experience-title"
      >
        <div className={styles.experienceIntro}>
          <h2 id="experience-title">{experience.title}</h2>
          <p>{experience.introduction}</p>
        </div>

        <div className={styles.experienceList}>
          {experience.items.map((item) => (
            <article key={`${item.period}-${item.title}`}>
              <p className={styles.period}>{item.period}</p>
              <div>
                <h3>{item.title}</h3>
                <p className={styles.context}>{item.context}</p>
                <p>{item.description}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section
        className={`${styles.education} ${styles.reveal}`}
        aria-labelledby="education-title"
      >
        <h2 id="education-title">{education.title}</h2>
        <article className={styles.degree}>
          <p>{education.degree.period}</p>
          <h3>{education.degree.title}</h3>
          <p>{education.degree.institution}</p>
          <p>{education.degree.thesis}</p>
          <strong>{education.degree.result}</strong>
        </article>
        <article className={styles.diploma}>
          <p>{education.diploma.period}</p>
          <h3>{education.diploma.title}</h3>
          <p>{education.diploma.institution}</p>
        </article>
      </section>

      <section
        className={`${styles.capabilities} ${styles.reveal}`}
        aria-labelledby="capabilities-title"
      >
        <div className={styles.sectionIntro}>
          <h2 id="capabilities-title">{capabilities.title}</h2>
          <p>{capabilities.introduction}</p>
        </div>

        <div className={styles.capabilityGroups}>
          {capabilities.groups.map((group) => (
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
        <p className={styles.languages}>{capabilities.languages}</p>
      </section>

      <section
        className={`${styles.collaboration} ${styles.reveal}`}
        aria-labelledby="collaboration-title"
      >
        <h2 id="collaboration-title">{collaboration.title}</h2>
        <div>
          <p>{collaboration.description}</p>
          <Link
            className={styles.secondaryButton}
            href={collaboration.cta.href}
            prefetch={false}
            data-analytics-event="collaboration_click"
            data-analytics-location="studio-collaboration"
          >
            {collaboration.cta.label}
          </Link>
        </div>
      </section>
    </main>
  );
}
