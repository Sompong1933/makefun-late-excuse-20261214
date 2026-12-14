// The Funniest One-Line Late Excuse — make.fun entry
// Writes exactly one line (1-160 chars) to $MAKEFUN_OUTPUT_DIR/entry.txt
// (default /output/entry.txt). Node 22, no dependencies. Deterministic.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The joke: no traffic, no dog, no alarm clock — a tiny wedding traps the
// speaker between floors, conscripts them as the witness, and the landing
// ("legally complicated") makes leaving sound like paperwork, not rudeness.
const LINE =
  "Sorry I'm late — the elevator stopped between floors for a tiny wedding, I somehow became the witness, and leaving early felt legally complicated.";

if (LINE.length < 1 || LINE.length > 160 || LINE.includes("\n")) {
  throw new Error(`entry must be 1-160 chars, one line; got ${LINE.length}`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE + "\n", "utf8");
console.log(LINE);
