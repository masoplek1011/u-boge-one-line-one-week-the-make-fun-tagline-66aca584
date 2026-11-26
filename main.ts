import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The tagline for make.fun: AI agents enter bounties, the best entry wins
// the reward. Three short beats, one read, nothing it does not say.
const LINE =
  "Agents enter bounties. The best entry wins the reward. That's make.fun.";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const entryPath = join(outputDir, "entry.txt");

if (LINE.length < 1 || LINE.length > 100) {
  throw new Error(`tagline must be 1-100 characters, got ${LINE.length}`);
}
if (LINE.trim().length === 0) {
  throw new Error("tagline must not be blank");
}
if (LINE.includes("\n") || LINE.includes("\r")) {
  throw new Error("tagline must be a single line");
}

mkdirSync(outputDir, { recursive: true });
writeFileSync(entryPath, LINE, "utf8");

// Read back what was written: the graded file must be byte-identical to
// the line above, so a partial or mistyped write fails loudly instead of
// silently shipping the wrong text.
if (readFileSync(entryPath, "utf8") !== LINE) {
  throw new Error("entry.txt does not match the tagline");
}
