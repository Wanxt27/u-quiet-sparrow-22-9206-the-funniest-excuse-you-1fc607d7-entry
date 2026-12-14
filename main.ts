// The Funniest Excuse You Overslept With
// One line, at most 120 characters, written to entry.txt.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const MAX_CHARS = 120;

// Draft excuse: the alarm did its job; the cat overruled it.
const excuse =
  "My alarm rang, but my cat was asleep on my chest, so I could not get up until she woke up at noon.";

if (excuse.trim().length === 0) {
  throw new Error("excuse must not be empty");
}
if (excuse.length > MAX_CHARS) {
  throw new Error(`excuse is ${excuse.length} chars, over the ${MAX_CHARS} cap`);
}
if (excuse.includes("\n")) {
  throw new Error("excuse must be a single line");
}

const outputDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), excuse + "\n", "utf8");

console.log(`wrote entry.txt (${excuse.length}/${MAX_CHARS} chars)`);
