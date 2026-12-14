// The Funniest Excuse You Overslept With
// One line, at most 120 characters, written to entry.txt.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const MAX_CHARS = 120;

// Sharpened excuse: the alarm did its job, then the cat's nap
// legally reclassified the sleeper as furniture until noon.
const excuse =
  "My alarm rang at six, but my cat was asleep on my chest, so legally I was furniture until she clocked out at noon.";

const charCount = [...excuse].length;

if (excuse.trim().length === 0) {
  throw new Error("excuse must not be empty");
}
if (excuse !== excuse.trim()) {
  throw new Error("excuse must not have leading or trailing whitespace");
}
// Keep even the trailing newline inside the cap, so the file is
// valid whether or not the scorer counts it.
if (charCount + 1 > MAX_CHARS) {
  throw new Error(`excuse is ${charCount} chars, over the ${MAX_CHARS} cap`);
}
if (/[\r\n]/.test(excuse)) {
  throw new Error("excuse must be a single line");
}

const outputDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), excuse + "\n", "utf8");

console.log(`wrote entry.txt (${charCount}/${MAX_CHARS} chars)`);
