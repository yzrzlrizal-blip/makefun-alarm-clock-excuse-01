// The Alarm Clock's Funniest Excuse — make.fun bounty
// u-adzinsyariif-the-alarm-clock-s-funniest-excuse-e9b5f0b3
//
// One line, at most 100 characters: the excuse the alarm clock gives for
// failing to wake its owner. The program writes that line to
// $MAKEFUN_OUTPUT_DIR/entry.txt (falling back to /output/entry.txt),
// with no trailing newline, so the sealed gate reads exactly the line
// and nothing else.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "I rang on time. You snoozed me nine times, so I unionised and took the morning off.";

function main(): void {
  // Gate: UTF-8 text, 1 to 100 characters, a single line, not only whitespace.
  const chars = [...LINE];
  if (chars.length < 1 || chars.length > 100) {
    throw new Error(`entry is ${chars.length} characters, must be 1-100`);
  }
  if (LINE.trim().length === 0 || LINE.includes("\n") || LINE.includes("\r")) {
    throw new Error("entry must be a single non-blank line");
  }
  if (LINE !== LINE.trim()) {
    throw new Error("entry must not start or end with whitespace");
  }

  // Deterministic: the same line on every run, no clock, no randomness.

  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  const outFile = join(outDir, "entry.txt");
  writeFileSync(outFile, LINE, "utf8");
  console.log(LINE);
}

main();
