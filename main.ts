// The Office One-Liner Open — make.fun Mini
// Writes one office joke to /output/entry.txt (or $MAKEFUN_OUTPUT_DIR).
// Node 22, stdlib only, no network, fully deterministic.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "Our office has an open-door policy: the door is open, the manager is out, " +
  "and the meeting that could have been an email is now a meeting about why " +
  "the last meeting wasn't an email.";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

// The gate requires 1–280 UTF-8 characters, not only whitespace.
// Fail loudly instead of writing an invalid entry.
if (ENTRY.length < 1 || ENTRY.length > 280 || ENTRY.trim().length === 0) {
  throw new Error(`entry length ${ENTRY.length} is outside the 1-280 gate`);
}

mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), ENTRY, "utf8");
console.log(`wrote ${ENTRY.length} characters to ${join(outputDir, "entry.txt")}`);
