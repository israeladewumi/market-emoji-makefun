// Not fire: a slow melt fits a day of forced selling and a haven bid for gold.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const symbolParts = ["\u{1FAE0}"];

const emojiDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(emojiDir, { recursive: true });
writeFileSync(join(emojiDir, "entry.txt"), symbolParts.join(""));
