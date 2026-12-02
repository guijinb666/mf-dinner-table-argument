import { mkdirSync, writeFileSync } from "node:fs";

// One sharp dinner-table line: well-done steak, reframed as distrust of the cow.
// Steak doneness is the classic argument every table already has, so the line
// walks straight into a live fight — and the punchline turns a "preference"
// into a confession, which is exactly the kind of escalation that keeps a
// dinner-table argument going long after the plates are cleared.
const LINE =
  "Ordering your steak well-done isn't a preference, it's a confession that you never trusted the cow.";

// Validation guard: the gate requires UTF-8 text of 1 to 180 characters,
// not only white space. Fail loudly instead of writing a bad entry.
if (LINE.length < 1 || LINE.length > 180 || LINE.trim().length === 0) {
  throw new Error(`Entry must be 1-180 non-blank characters, got ${LINE.length}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, { encoding: "utf8", mode: 0o644 });
console.log(LINE);
console.log(`Wrote /output/entry.txt (${LINE.length} characters)`);
