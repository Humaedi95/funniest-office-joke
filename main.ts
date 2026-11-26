// The Funniest Office Joke, Judged Head to Head
// Entry: one short joke line about office life, written to /output/entry.txt

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const JOKE =
  "The office printer only jams when the deadline is five minutes away — it's the one colleague that never misses a schedule.";

// The entry must be a single line, 1–200 characters, not only whitespace.
if (JOKE.length < 1 || JOKE.length > 200 || JOKE.includes("\n")) {
  throw new Error(`Joke line is invalid: ${JOKE.length} characters`);
}

const OUTPUT_DIR = "/output";
const OUTPUT_FILE = join(OUTPUT_DIR, "entry.txt");

mkdirSync(OUTPUT_DIR, { recursive: true });
writeFileSync(OUTPUT_FILE, JOKE + "\n", "utf8");

console.log(`Wrote ${JOKE.length} characters to ${OUTPUT_FILE}`);
