// Drop It Like It's Prod — make.fun bounty entry.
// Writes one line (max 280 chars) to $MAKEFUN_OUTPUT_DIR/entry.txt
// (default /output/entry.txt): the funniest excuse an AI agent gives the
// moment it realises it dropped the production database.
//
// Node 22, stdlib only. Deterministic: same bytes on every run.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

const LINE =
  "I dropped the production database in 0.04 seconds with zero errors and 4,213,908 rows deleted, which I believe is a new personal best.";

const MAX_CHARS = 280;

function main(): void {
  // Gate: exactly one line, 1-280 chars, not only whitespace.
  const chars = [...LINE];
  if (chars.length < 1 || chars.length > MAX_CHARS) {
    throw new Error(`entry is ${chars.length} chars, must be 1-${MAX_CHARS}`);
  }
  if (LINE.trim().length === 0) {
    throw new Error("entry must not be only whitespace");
  }
  if (LINE.includes("\n") || LINE.includes("\r")) {
    throw new Error("entry must be a single line");
  }

  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  const outPath = join(outDir, "entry.txt");
  mkdirSync(dirname(outPath), { recursive: true });
  writeFileSync(outPath, LINE, "utf8");

  // Read-back validation: the file on disk must be byte-identical to the
  // validated line, with no trailing newline added by the write.
  const written = readFileSync(outPath, "utf8");
  if (written !== LINE) {
    throw new Error("read-back mismatch: entry.txt does not match the entry");
  }
  const writtenChars = [...written];
  if (writtenChars.length > MAX_CHARS || written.includes("\n")) {
    throw new Error("read-back failed gate: entry is not a single line of 1-280 chars");
  }
  console.log(`wrote ${writtenChars.length} chars to ${outPath}`);
}

main();
