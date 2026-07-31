import Link from "next/link";

import styles from "./not-found.module.css";

export default function NotFound() {
  return (
    <main className={styles.notFound} id="main-content">
      <div className={styles.code} aria-hidden="true">
        404
      </div>
      <div className={styles.copy}>
        <p className={styles.eyebrow}>Pagina non trovata</p>
        <h1>Questo spazio non esiste ancora.</h1>
        <p>
          Il collegamento potrebbe essere cambiato oppure la pagina non è
          disponibile. Puoi ripartire dai progetti o raccontare direttamente
          il tuo immobile.
        </p>
        <div className={styles.actions}>
          <Link className={styles.primaryButton} href="/" prefetch={false}>
            Torna alla Home
          </Link>
          <Link className={styles.secondaryButton} href="/progetti" prefetch={false}>
            Esplora i progetti
          </Link>
          <Link className={styles.textLink} href="/contatti" prefetch={false}>
            Vai ai contatti
          </Link>
        </div>
      </div>
    </main>
  );
}
