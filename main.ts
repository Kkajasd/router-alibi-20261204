// The Router's Alibi — main.ts
// Writes one funny line to /output/entry.txt (Node 22, stdlib only).
// The line is the WiFi router's own excuse for dropping the connection
// at the worst possible moment: a jealous-partner confession with a
// swerve from apology to petty revenge.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "I caught you cheating on me with the café Wi-Fi, so I dropped you mid-interview. It's called boundaries.";

if (LINE.length < 1 || LINE.length > 140) {
  throw new Error(`entry line must be 1-140 chars, got ${LINE.length}`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, LINE, "utf8");
