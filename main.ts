// Funniest One-Line Excuse for Hitting Snooze — one sentence a sleepy
// person says to their alarm, asking for five more minutes.
// Writes the entry to /output/entry.txt (or $MAKEFUN_OUTPUT_DIR/entry.txt
// when set, for local checks).
// Deterministic: no network, no randomness, no clock. Node stdlib only.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "I know I said 6:40 was the last of my three snoozes — please, five more minutes, and I'll become the kind of person a 6:45 alarm deserves.";

function selfCheck(text: string): void {
  const chars = [...text].length;
  // Gate: 1-200 characters; the trailing newline written below counts too.
  if (chars < 1 || chars + 1 > 200) throw new Error(`gate: ${chars} chars, need 1-199`);
  if (!text.trim()) throw new Error("gate: whitespace only");
  if (text.includes("\n")) throw new Error("gate: must be one line");
  // Concrete specifics the joke is built on.
  for (const term of ["6:40", "three snoozes", "five more minutes", "6:45 alarm deserves"]) {
    if (!text.includes(term)) throw new Error(`missing specific detail: ${term}`);
  }
}

selfCheck(ENTRY);
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY + "\n", "utf8");
console.log(`wrote ${[...ENTRY].length} chars to ${join(outDir, "entry.txt")}`);
