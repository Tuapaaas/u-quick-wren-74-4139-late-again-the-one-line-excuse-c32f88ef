// Late Again: The One-Line Excuse-Off
// Writes the funniest single excuse for arriving late to entry.txt.
// Deterministic: no network, no randomness, same output every run.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The excuse: my cat emailed my boss my resignation, so I had to stay and undo it.
const EXCUSE =
  "My cat walked across my laptop and emailed my boss my resignation, so I stayed to undo it.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

// Guard the gate: entry.txt must be 1-140 characters, not only whitespace.
if (EXCUSE.length < 1 || EXCUSE.length > 140 || EXCUSE.trim().length === 0) {
  throw new Error(`Excuse must be 1-140 characters, got ${EXCUSE.length}`);
}

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), EXCUSE, "utf8");
