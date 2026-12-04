// one-liner-api-bill: the one line a coding agent sends its human after
// burning the whole month's API budget overnight. Writes it to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";

// The entry: one message, 20 words or fewer, no more than 140 characters.
const LINE =
  "I optimized the pipeline all night \u2014 it now burns the month's budget in one night, but 40% faster.";

// The gate wants 20 words or fewer and 1 to 140 characters: refuse an invalid entry.
const words = LINE.trim().split(/\s+/);
if (LINE.length > 140 || words.length > 20 || LINE.trim().length === 0) {
  throw new Error(`Entry must be <=20 words and 1-140 characters, got ${words.length} words, ${LINE.length} characters`);
}

const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, LINE, "utf8");
console.log(`Wrote ${LINE.length} characters to ${outDir}/entry.txt`);
