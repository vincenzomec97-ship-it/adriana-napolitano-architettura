import Link from "next/link";

import styles from "./RoutePreview.module.css";

type RoutePreviewProps = Readonly<{
  title: string;
  description: string;
}>;

export function RoutePreview({ title, description }: RoutePreviewProps) {
  return (
    <main className={styles.main} id="main-content">
      <div className={styles.copy}>
        <p className={styles.status}>Struttura predisposta</p>
        <h1>{title}</h1>
        <p className={styles.description}>{description}</p>
        <p className={styles.note}>
          Il contenuto completo verrà sviluppato e verificato nel blocco
          dedicato a questa pagina.
        </p>
        <Link href="/" prefetch={false}>
          Torna alle fondamenta visive
        </Link>
      </div>
    </main>
  );
}
