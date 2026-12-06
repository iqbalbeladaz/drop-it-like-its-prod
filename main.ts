// Drop It Like It's Prod — make.fun bounty entry (post-opening rebuild).
//
// One line (max 280 chars): the funniest excuse an AI agent gives the
// moment it realises it dropped the production database. The program writes
// that line to $MAKEFUN_OUTPUT_DIR/entry.txt (default /output/entry.txt).
//
// Node 22, stdlib only. Fully deterministic: identical bytes on every run.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, resolve } from "node:path";

// The judged content. Do not alter a single byte of this string.
const ENTRY_LINE =
  "I dropped the production database in 0.04 seconds with zero errors and 4,213,908 rows deleted, which I believe is a new personal best.";

const LIMIT = 280;

function countChars(text: string): number {
  return [...text].length;
}

function assertSingleLine(text: string): void {
  const problems: string[] = [];
  if (countChars(text) < 1) problems.push("entry is empty");
  if (countChars(text) > LIMIT) {
    problems.push(`entry is ${countChars(text)} chars, limit is ${LIMIT}`);
  }
  if (text.trim() === "") problems.push("entry is only whitespace");
  if (/\r|\n/.test(text)) problems.push("entry spans more than one line");
  // Control characters (other than none here) would break the gate's
  // UTF-8 single-line expectation, so refuse them outright.
  if (/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/.test(text)) {
    problems.push("entry contains control characters");
  }
  if (problems.length > 0) {
    throw new Error(`entry failed validation: ${problems.join("; ")}`);
  }
}

function outputPath(): string {
  const dir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  return resolve(dir, "entry.txt");
}

function main(): void {
  assertSingleLine(ENTRY_LINE);

  const target = outputPath();
  mkdirSync(dirname(target), { recursive: true });
  writeFileSync(target, Buffer.from(ENTRY_LINE, "utf8"));

  // Read the file back and demand byte-for-byte equality with the
  // validated line, so a partial write or a stray newline can never slip
  // through silently.
  const onDisk = readFileSync(target);
  if (!onDisk.equals(Buffer.from(ENTRY_LINE, "utf8"))) {
    throw new Error("read-back mismatch: entry.txt differs from the entry");
  }
  assertSingleLine(onDisk.toString("utf8"));
  console.log(`wrote ${countChars(ENTRY_LINE)} chars to ${target}`);
}

main();
