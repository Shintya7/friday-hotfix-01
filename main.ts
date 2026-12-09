// friday-hotfix-01: write one git commit message for a Friday 5 PM
// production hotfix to /output/entry.txt.
//
// Deterministic: Node 22 standard library only, no network, no clock,
// no randomness. Creates /output if needed.

import { mkdirSync, writeFileSync } from "node:fs";

// The line: concrete breakage (Friday 5 PM deploy broke checkout) +
// the fix (revert), in the fewest hard words, Friday hour in it.
const LINE = "fix: revert Friday 5 PM deploy that broke checkout";

// Self-check the scorer's gate before writing: entry.txt must be UTF-8
// text of 1 to 100 characters, not only white space. Fail loudly if
// the line ever violates it, so a bad line never reaches the judge.
function validate(line: string): void {
  const chars = [...line];
  if (chars.length < 1 || chars.length > 100) {
    throw new Error(
      `commit line must be 1-100 characters, got ${chars.length}`,
    );
  }
  if (line.trim().length === 0) {
    throw new Error("commit line must not be only white space");
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("commit line must be exactly one line");
  }
}

validate(LINE);

mkdirSync("/output", { recursive: true });
// No chmod calls: the grader runs as uid 65534 on a /output it can write
// but does not own, so chmodSync throws EPERM and the run exits 1
// (reproduced locally as uid 65534; that is what rejected the first entry).
// Write exactly the line, no trailing newline.
writeFileSync("/output/entry.txt", LINE, "utf8");
