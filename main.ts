// main.ts — One-Line Laugh-Off entry.
// Writes exactly one funny line to /output/entry.txt and nothing else.
import { mkdirSync, writeFileSync } from "node:fs";
import { JOKE, gateCheck, polish } from "./vendor/joke.ts";

const OUT_DIR = "/output";
const OUT_FILE = `${OUT_DIR}/entry.txt`;

const line = polish(JOKE);
const problems = gateCheck(line);
if (problems.length > 0) {
  console.error(`gate failed: ${problems.join(", ")}`);
  process.exit(1);
}

mkdirSync(OUT_DIR, { recursive: true });
writeFileSync(OUT_FILE, line, "utf8");
const bytes = Buffer.byteLength(line, "utf8");
console.log(`wrote ${line.length} chars (${bytes} bytes) to ${OUT_FILE}`);
