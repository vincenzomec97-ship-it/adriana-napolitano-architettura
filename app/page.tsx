import Image from "next/image";

import styles from "./page.module.css";

export default function Home() {
  return (
    <main className={styles.foundation} id="main-content">
      <section className={styles.intro} aria-labelledby="foundation-title">
        <div className={styles.introCopy}>
          <p className={styles.kicker}>Fondazioni visive</p>
          <p className={styles.wordmark}>Adriana Napolitano</p>
          <h1 id="foundation-title">Memoria e nuovi usi.</h1>
          <p className={styles.lead}>
            Una direzione editoriale e materica per raccontare immobili che
            hanno già una storia.
          </p>
        </div>

        <figure className={styles.heroVisual}>
          <Image
            src="/images/brand/architectural-materials-hero-ai.webp"
            alt="Tavolo di lavoro con campioni materici e disegno architettonico"
            width={1717}
            height={916}
            priority
            sizes="(max-width: 767px) 100vw, 56vw"
          />
          <figcaption>
            Immagine atmosferica generata con AI, prevista come contenuto
            temporaneo.
          </figcaption>
        </figure>
      </section>

      <section className={styles.paletteSection} aria-labelledby="palette-title">
        <div className={styles.sectionIntro}>
          <h2 id="palette-title">Palette</h2>
          <p>
            Il lilla nasce dal curriculum. Il blu notte dà struttura, mentre il
            fondo freddo evita il beige prevedibile del settore.
          </p>
        </div>
        <div className={styles.swatches} aria-label="Colori del brand">
          <div className={`${styles.swatch} ${styles.navy}`}>
            <span>Blu notte</span>
            <code>#0F1923</code>
          </div>
          <div className={`${styles.swatch} ${styles.lilac}`}>
            <span>Lilla</span>
            <code>#E2C2F2</code>
          </div>
          <div className={`${styles.swatch} ${styles.mist}`}>
            <span>Nebbia</span>
            <code>#F4F3F6</code>
          </div>
          <div className={`${styles.swatch} ${styles.graphite}`}>
            <span>Grafite</span>
            <code>#4D5259</code>
          </div>
        </div>
      </section>

      <section className={styles.typeSection} aria-labelledby="type-title">
        <div>
          <h2 id="type-title">Tipografia</h2>
          <p className={styles.typeNote}>
            Newsreader porta il ritmo editoriale. Figtree mantiene chiari menu,
            testi, dati e moduli.
          </p>
        </div>
        <blockquote>
          Nuovi usi per luoghi che hanno già una storia.
        </blockquote>
        <div className={styles.typeSample}>
          <p className={styles.sampleLabel}>Figtree</p>
          <p>
            Ogni edificio porta con sé vincoli, possibilità e tracce da
            comprendere. Il progetto parte dall’ascolto del luogo e delle
            persone.
          </p>
        </div>
      </section>

      <section className={styles.imagerySection} aria-labelledby="imagery-title">
        <div className={styles.sectionIntro}>
          <h2 id="imagery-title">Materia, persona, progetto</h2>
          <p>
            Tre registri visivi distinti aiutano il sito a essere professionale
            senza perdere vicinanza.
          </p>
        </div>
        <div className={styles.imageComposition}>
          <figure className={styles.materialImage}>
            <Image
              src="/images/brand/restoration-material-study-ai.webp"
              alt="Stratigrafia muraria accostata a un disegno di dettaglio"
              width={1536}
              height={1024}
              sizes="(max-width: 767px) 100vw, 46vw"
            />
            <figcaption>Materia, immagine AI temporanea</figcaption>
          </figure>
          <figure className={styles.portraitImage}>
            <Image
              src="/images/profile/adriana-napolitano-portrait-centered.webp"
              alt="Ritratto professionale di Adriana Napolitano"
              width={1023}
              height={1537}
              sizes="(max-width: 767px) 78vw, 25vw"
            />
            <figcaption>Adriana Napolitano</figcaption>
          </figure>
          <figure className={styles.projectImage}>
            <Image
              src="/images/projects/castelpoto/castelpoto-overview.webp"
              alt="Vista del progetto accademico per il Palazzo Ducale di Castelpoto"
              width={1800}
              height={1800}
              sizes="(max-width: 767px) 100vw, 40vw"
            />
            <figcaption>
              Palazzo Ducale di Castelpoto, progetto accademico non realizzato
            </figcaption>
          </figure>
        </div>
      </section>

      <section className={styles.rules} aria-labelledby="rules-title">
        <h2 id="rules-title">Regole di composizione</h2>
        <div className={styles.ruleGrid}>
          <article>
            <h3>Griglia</h3>
            <p>4 colonne su mobile, 8 su tablet e 12 su desktop.</p>
          </article>
          <article>
            <h3>Forma</h3>
            <p>Spigoli netti e gerarchie costruite con spazio, non con card.</p>
          </article>
          <article>
            <h3>Movimento</h3>
            <p>Reveal, linee e maschere solo quando aiutano la narrazione.</p>
          </article>
          <article>
            <h3>Accessibilità</h3>
            <p>Contrasto AA, focus visibile e movimento ridotto.</p>
          </article>
        </div>
      </section>

      <aside className={styles.previewNote}>
        <p>
          Questa tavola serve a verificare la direzione visiva. Non è ancora la
          Home definitiva.
        </p>
      </aside>
    </main>
  );
}
