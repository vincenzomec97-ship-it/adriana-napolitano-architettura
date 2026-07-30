import Link from "next/link";

import { siteContent } from "@/content/site";

import styles from "./SiteFooter.module.css";

export function SiteFooter() {
  return (
    <footer className={styles.footer}>
      <div className={styles.inner}>
        <div className={styles.invitation}>
          <p>{siteContent.brand.payoff}</p>
          <h2>Hai un immobile con una storia?</h2>
          <Link
            className={styles.cta}
            href={siteContent.primaryCta.href}
            prefetch={false}
          >
            {siteContent.primaryCta.label}
          </Link>
        </div>

        <div className={styles.details}>
          <div className={styles.identity}>
            <p className={styles.wordmark}>{siteContent.brand.name}</p>
            <p>{siteContent.brand.descriptor}</p>
            <p>{siteContent.territory}</p>
          </div>

          <div>
            <p className={styles.label}>Contatti</p>
            <a href={`mailto:${siteContent.contact.email}`}>
              {siteContent.contact.email}
            </a>
            <a href={siteContent.contact.phoneHref}>
              {siteContent.contact.phoneLabel}
            </a>
            <a href={siteContent.contact.linkedinHref}>
              {siteContent.contact.linkedinLabel}
            </a>
          </div>

          <nav aria-label="Navigazione secondaria">
            <p className={styles.label}>Informazioni</p>
            {siteContent.utilityNavigation.map((item) => (
              <Link href={item.href} key={item.href} prefetch={false}>
                {item.label}
              </Link>
            ))}
          </nav>
        </div>

        <div className={styles.legal}>
          <p>© {new Date().getFullYear()} Adriana Napolitano</p>
          <p>
            Progetto web:{" "}
            <a href={siteContent.creator.href}>{siteContent.creator.label}</a>
          </p>
        </div>
      </div>
    </footer>
  );
}
