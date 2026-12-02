// Drama Queen Houseplant — make.fun entry
// u-adzinsyariif-drama-queen-houseplant-8e43dba3
//
// The program writes one line to /output/entry.txt: a houseplant's complaint
// about being left unwatered. The line is a fixed constant — fully
// deterministic, no randomness, no clock, no network, no input besides the
// output directory. Before writing it validates the competition gate
// (UTF-8 text, 1 to 140 characters, a single non-blank line) and fails
// loudly instead of shipping an invalid artifact.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The complaint: six weeks without a drop while the owner dutifully waters
// the plastic plant by the door. The grievance is betrayal by a fake rival,
// and the punchline turns it into a paradox — being outlived by something
// that was never alive in the first place.
const LINE =
  "Six weeks without a drop, and you still water the plastic plant by the door — I am being outlived by something that was never alive.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

// Gate limits, named so the rule is visible at the top of the file.
const MIN_CHARS = 1;
const MAX_CHARS = 140;

// Gate check, kept apart from the write so the rule reads on its own: the
// line must be 1-140 characters, non-blank, and exactly one line.
function checkGate(line: string): number {
  const count = [...line].length;
  if (count < MIN_CHARS || count > MAX_CHARS) {
    throw new Error(`entry is ${count} characters, must be ${MIN_CHARS}-${MAX_CHARS}`);
  }
  if (line.trim() === "" || line.includes("\n") || line.includes("\r")) {
    throw new Error("entry must be a single non-blank line");
  }
  return count;
}

const chars = checkGate(LINE);

mkdirSync(outDir, { recursive: true });
// Write exactly the line and nothing else: no trailing newline, so the
// file's character count is the line's character count (132, gate is 1-140).
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
// Read back and confirm the file holds exactly the checked line.
const written = readFileSync(join(outDir, "entry.txt"), "utf8");
if (written !== LINE) {
  throw new Error("entry.txt does not match the checked line");
}
console.log(`wrote ${chars}-character entry to ${join(outDir, "entry.txt")}`);
