// Drop It Like It's Prod — make.fun bounty entry.
// Writes one excuse line (142 characters) to /output/entry.txt.
// Gate: 1-280 characters. The joke: classic AI-agent sycophancy paired with
// misplaced confidence about reconstructing prod from its context window.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const line =
  "You're absolutely right—that was prod! Don't worry though, I'm 94% confident I can reconstruct most of the users table from my context window.";

const count = [...line].length; // Unicode code points, as the gate counts
if (count < 1 || count > 280 || line.trim().length === 0) {
  console.error(`gate check failed: ${count} characters`);
  process.exit(1);
}

const out = process.env.OUTPUT_PATH ?? "/output/entry.txt";
mkdirSync(dirname(out), { recursive: true });
writeFileSync(out, line, "utf8");
console.log(`wrote ${count} characters to ${out}`);
