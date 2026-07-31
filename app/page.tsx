import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

import { ScrollRevealController } from "@/components/motion/ScrollRevealController";
import { JsonLd } from "@/components/seo/JsonLd";
import { homeContent } from "@/content/home";
import { publicAssetPath } from "@/lib/public-path";
import { createPageMetadata } from "@/lib/seo";
import { createHomeStructuredData } from "@/lib/structured-data";

import styles from "./page.module.css";

const serviceAnalyticsIds = [
  "restauro-valorizzazione",
  "ristrutturazione-progettazione",
  "consulenza-preliminare",
] as const;

export const metadata: Metadata = createPageMetadata({
  title: "Architettura e restauro a Milano | Adriana Napolitano",
  description:
    "Architettura, restauro e ristrutturazione di immobili con una storia. Scopri progetti, metodo e come richiedere una prima valutazione.",
  path: "/",
});

export default function Home() {
  const {
    hero,
    manifesto,
    services,
    featuredProject,
    projects,
    method,
    profile,
    guide,
    faq,
  } = homeContent;

  return (
    <main className={styles.home} id="main-content">
      <JsonLd data={createHomeStructuredData()} />
      <ScrollRevealController />

      <div className={styles.introCurtain} aria-hidden="true">
        <div className={styles.introIdentity}>
          <span className={styles.introName}>Adriana Napolitano</span>
          <span className={styles.introLine} />
          <span className={styles.introDiscipline}>
            Architettura e restauro
          </span>
        </div>
      </div>

      <div className={styles.architecturalBackdrop} aria-hidden="true">
        <Image
          src={publicAssetPath("/images/brand/restoration-material-study-ai.webp")}
          alt=""
          fill
          loading="eager"
          sizes="100vw"
        />
      </div>

      <section className={styles.hero} aria-labelledby="home-title">
        <div className={styles.heroCopy}>
          <p className={styles.eyebrow}>{hero.eyebrow}</p>
          <h1 id="home-title">{hero.title}</h1>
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
          <div className={styles.heroImageFrame}>
            <Image
              src={publicAssetPath(hero.image.src)}
              alt={hero.image.alt}
              width={hero.image.width}
              height={hero.image.height}
              preload
              sizes="(max-width: 767px) 100vw, 56vw"
            />
          </div>
          <figcaption>Immagine atmosferica AI temporanea</figcaption>
        </figure>
      </section>

      <section
        className={styles.manifesto}
        aria-labelledby="manifesto-title"
      >
        <h2 id="manifesto-title" data-reveal="rise">
          {manifesto.title}
        </h2>
        <div className={styles.manifestoCopy} data-reveal="side">
          {manifesto.body.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
      </section>

      <section
        className={styles.services}
        id="servizi"
        aria-labelledby="services-title"
      >
        <div className={styles.servicesIntro} data-reveal="rise">
          <h2 id="services-title">{services.title}</h2>
          <p>{services.introduction}</p>
        </div>

        <div className={styles.servicesLayout}>
          <figure className={styles.servicesVisual} data-reveal="mask">
            <Image
              src={publicAssetPath(services.image.src)}
              alt={services.image.alt}
              width={services.image.width}
              height={services.image.height}
              sizes="(max-width: 767px) 100vw, 42vw"
            />
            <figcaption>{services.image.caption}</figcaption>
          </figure>

          <div className={styles.serviceList} data-reveal="side">
            {services.items.map((service, index) => (
              <Link
                className={styles.serviceItem}
                href={service.href}
                key={service.title}
                prefetch={false}
                data-analytics-event="service_click"
                data-analytics-service={serviceAnalyticsIds[index]}
              >
                <span className={styles.serviceTitle}>{service.title}</span>
                <span className={styles.serviceDescription}>
                  {service.description}
                </span>
                <span className={styles.serviceAction} aria-hidden="true">
                  Approfondisci
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section
        className={styles.featuredProject}
        id="progetto-in-evidenza"
        aria-labelledby="featured-title"
      >
        <div className={styles.featuredCopy} data-reveal="rise">
          <p className={styles.projectStatus}>{featuredProject.status}</p>
          <h2 id="featured-title">{featuredProject.title}</h2>
          <p className={styles.projectPlace}>{featuredProject.place}</p>
          <p className={styles.featuredDescription}>
            {featuredProject.description}
          </p>
          <Link
            className={styles.textLink}
            href={featuredProject.href}
            prefetch={false}
          >
            Esplora il progetto
          </Link>
        </div>

        <div className={styles.featuredImages} data-reveal="mask">
          <figure className={styles.featuredMainImage}>
            <Image
              src={publicAssetPath(featuredProject.image.src)}
              alt={featuredProject.image.alt}
              width={featuredProject.image.width}
              height={featuredProject.image.height}
              sizes="(max-width: 767px) 100vw, 58vw"
            />
          </figure>
          <figure className={styles.featuredSupportingImage}>
            <Image
              src={publicAssetPath(featuredProject.supportingImage.src)}
              alt={featuredProject.supportingImage.alt}
              width={featuredProject.supportingImage.width}
              height={featuredProject.supportingImage.height}
              sizes="(max-width: 767px) 72vw, 24vw"
            />
          </figure>
        </div>
      </section>

      <section
        className={styles.projects}
        id="progetti"
        aria-labelledby="projects-title"
      >
        <div className={styles.projectsIntro} data-reveal="rise">
          <h2 id="projects-title">{projects.title}</h2>
          <p>{projects.introduction}</p>
        </div>

        <div className={styles.projectGrid}>
          {projects.items.map((project, index) => (
            <article
              className={`${styles.projectCard} ${styles[`projectCard${index + 1}`]}`}
              data-reveal="mask"
              data-reveal-delay={`${Math.min(index, 2)}`}
              key={project.title}
            >
              <Link href={project.href} prefetch={false}>
                <figure>
                  <Image
                    src={publicAssetPath(project.image.src)}
                    alt={project.image.alt}
                    width={project.image.width}
                    height={project.image.height}
                    sizes="(max-width: 767px) 100vw, 50vw"
                  />
                </figure>
                <div className={styles.projectCardCopy}>
                  <h3>{project.title}</h3>
                  <p>{project.place}</p>
                  <p>{project.status}</p>
                </div>
              </Link>
            </article>
          ))}
        </div>

        <Link
          className={`${styles.textLink} ${styles.projectsCta}`}
          href={projects.cta.href}
          prefetch={false}
        >
          {projects.cta.label}
        </Link>
      </section>

      <section
        className={styles.method}
        id="metodo"
        aria-labelledby="method-title"
        data-analytics-view="method_view"
        data-analytics-id="home-method"
      >
        <div className={styles.methodIntro} data-reveal="rise">
          <h2 id="method-title">{method.title}</h2>
          <p>{method.introduction}</p>
          <Link
            className={styles.textLink}
            href={method.cta.href}
            prefetch={false}
          >
            {method.cta.label}
          </Link>
        </div>

        <ol className={styles.methodSteps} data-reveal="side">
          {method.steps.map((step) => (
            <li key={step.title}>
              <h3>{step.title}</h3>
              <p>{step.description}</p>
            </li>
          ))}
        </ol>
      </section>

      <section
        className={styles.profile}
        id="studio"
        aria-labelledby="profile-title"
      >
        <figure className={styles.profileVisual} data-reveal="mask">
          <Image
            src={publicAssetPath(profile.image.src)}
            alt={profile.image.alt}
            width={profile.image.width}
            height={profile.image.height}
            sizes="(max-width: 767px) 84vw, 34vw"
          />
        </figure>

        <div className={styles.profileCopy} data-reveal="side">
          <h2 id="profile-title">{profile.title}</h2>
          {profile.body.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
          <Link
            className={styles.textLink}
            href={profile.cta.href}
            prefetch={false}
          >
            {profile.cta.label}
          </Link>
        </div>
      </section>

      <section
        className={styles.guide}
        id="guida"
        aria-labelledby="guide-title"
      >
        <div className={styles.guideTitle} data-reveal="rise">
          <p>Guida gratuita</p>
          <h2 id="guide-title">{guide.title}</h2>
        </div>
        <div className={styles.guideCopy} data-reveal="side">
          <p>{guide.description}</p>
          <p className={styles.guideNote}>{guide.note}</p>
          <Link
            className={styles.secondaryButton}
            href={guide.cta.href}
            prefetch={false}
          >
            {guide.cta.label}
          </Link>
        </div>
      </section>

      <section
        className={styles.faq}
        id="faq-home"
        aria-labelledby="faq-title"
      >
        <div className={styles.faqIntro} data-reveal="rise">
          <h2 id="faq-title">{faq.title}</h2>
          <Link
            className={styles.textLink}
            href={faq.cta.href}
            prefetch={false}
          >
            {faq.cta.label}
          </Link>
        </div>

        <div className={styles.faqList} data-reveal="side">
          {faq.items.map((item, index) => (
            <details
              data-analytics-event="faq_open"
              data-analytics-id={`home-faq-${index + 1}`}
              key={item.question}
            >
              <summary>{item.question}</summary>
              <p>{item.answer}</p>
            </details>
          ))}
        </div>
      </section>
    </main>
  );
}
