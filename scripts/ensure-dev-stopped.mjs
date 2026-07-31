import { existsSync } from "node:fs";
import { resolve } from "node:path";

const devLock = resolve(process.cwd(), ".next", "dev", "lock");

if (existsSync(devLock)) {
  console.error(
    [
      "Il server Next.js di sviluppo risulta attivo.",
      "Arresta `npm run dev` con Ctrl+C prima di eseguire `npm run check`.",
      "Build e server di sviluppo non devono scrivere contemporaneamente nella cartella .next.",
    ].join("\n"),
  );
  process.exit(1);
}
