// friday-hotfix-01: write one git commit message for a Friday 5 PM
// production hotfix to /output/entry.txt.
//
// Deterministic: Node 22 standard library only, no network, no clock,
// no randomness. Creates /output if needed.

import { chmodSync, mkdirSync, writeFileSync } from "node:fs";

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
// The grader reads /output as another user: the folder must be 0755
// and the file 0644, whatever the sandbox umask is.
chmodSync("/output", 0o755);
writeFileSync("/output/entry.txt", LINE + "\n", "utf8");
chmodSync("/output/entry.txt", 0o644);
