// No Tutorial, Mandatory Sleep DLC
// A one-line product review of being human: one sentence, 25 words or
// fewer, closing with a star rating, as if the human experience shipped
// and a disappointed customer had two minutes to review it.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const title = "No Tutorial, Mandatory Sleep DLC";

const line =
  "No tutorial, mandatory eight-hour sleep DLC nightly, knees crack like bubble wrap, yet free sunsets and warm bread keep me subscribed — ★★★☆☆";

// --- validation: the rules of the bounty, enforced before anything ships ---
const words = line.trim().split(/\s+/).filter((word) => word.length > 0);
if (words.length > 25) {
  throw new Error(`review is ${words.length} words; the limit is 25`);
}
if (!/[★☆]{5}$/.test(line)) {
  throw new Error("review must close with a five-star rating");
}
// Single sentence: no sentence-ending punctuation anywhere before the rating.
const body = line.replace(/\s*—\s*[★☆]{5}$/, "");
if (/[.!?]/.test(body)) {
  throw new Error("review must be a single sentence");
}
if (line.includes("\n")) {
  throw new Error("review must be one line");
}

// --- deliver: entry.txt in the output dir, plus the same line on stdout ---
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), line + "\n", "utf8");
console.log(line);
