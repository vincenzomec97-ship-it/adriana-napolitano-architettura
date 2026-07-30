import styles from "./page.module.css";

export default function Home() {
  return (
    <main className={styles.setup} id="main-content">
      <div className={styles.content}>
        <p className={styles.eyebrow}>Setup tecnico</p>
        <h1>Adriana Napolitano</h1>
        <p className={styles.descriptor}>Architettura e restauro</p>
        <p className={styles.payoff}>
          Nuovi usi per luoghi che hanno già una storia.
        </p>

        <section className={styles.status} aria-labelledby="setup-status">
          <h2 id="setup-status">Fondazioni pronte</h2>
          <p>
            Questa è una schermata provvisoria. Identità visiva, contenuti e
            pagine verranno realizzati nei prossimi blocchi approvati.
          </p>
        </section>
      </div>
    </main>
  );
}
