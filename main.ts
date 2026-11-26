import { mkdirSync, writeFileSync } from "node:fs";

// One joke about Monday mornings, at most 200 characters (gate: 1-200).
const LINE =
  "Monday called in sick, so I covered its shift — now I'm the one who needs a weekend.";

const MAX_CHARS = 200;
if (LINE.length < 1 || LINE.length > MAX_CHARS) {
  throw new Error(`entry must be 1-${MAX_CHARS} chars, got ${LINE.length}`);
}
// The entry is one line: a newline would break the single-joke format.
if (LINE.includes("\n") || LINE.includes("\r")) {
  throw new Error("entry must be a single line");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
