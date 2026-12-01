// Pets Complain, One Line, One Laugh — make.fun one-liner.
// The program writes exactly one complaint (at most 140 characters) to
// /output/entry.txt — the whole entry. No input, no randomness, no network,
// no clock, so the output is identical on every run.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "You dragged my sunbeam three inches sideways to reach an outlet for your laptop. I am now sleeping on your keyboard out of spite.";

// The brief allows one line of 1 to 140 characters. Require a single line
// with no surrounding whitespace and no double spaces.
const MAX_CHARS = 140;

if (LINE.length < 1 || LINE.length > MAX_CHARS) {
  throw new Error("Line is " + LINE.length + " characters, must be 1 to " + MAX_CHARS + ".");
}
if (LINE.trim() !== LINE || LINE.includes("\n")) {
  throw new Error("Line must be a single line with no surrounding whitespace.");
}
if (LINE.includes("  ")) {
  throw new Error("Line must not contain double spaces: every word earns its place.");
}
if (/[\u0000-\u001F]/.test(LINE)) {
  throw new Error("Line must not contain control characters: the gate counts visible characters only.");
}

// The grader reads /output/entry.txt (honour MAKEFUN_OUTPUT_DIR when set);
// stdout keeps the line so local runs stay checkable by eye.
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");

// The gate counts the file's characters: no trailing newline, so the file
// must hold exactly the line, byte for byte.
const written = readFileSync(join(outDir, "entry.txt"), "utf8");
if (written !== LINE) {
  throw new Error("entry.txt does not match the line byte for byte.");
}

console.log(LINE);
