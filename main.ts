import { writeFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

// Exactly one emoji for today's market: the melting face (portfolios
// melting through a capitulation day), written via its unicode escape
// so this source file stays plain ASCII.
const meltingFace = "\u{1FAE0}";
const entryParts = [
  meltingFace,
];
const entry = entryParts.join("");

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const entryFile = join(outDir, "entry.txt");
mkdirSync(outDir, { recursive: true });
writeFileSync(entryFile, entry, "utf8");
