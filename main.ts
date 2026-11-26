import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The one line this program exists to deliver: a warning left above
// production code nobody dares to touch.
const warning =
  "// Do not refactor. Do not rename. Do not look at it directly. It can sense fear.";

// The grader hands us a directory through the environment; when running
// locally we fall back to a plain "out" folder next to the program.
const outDir = process.env.MAKEFUN_OUTPUT_DIR || "out";

mkdirSync(outDir, { recursive: true });

const target = join(outDir, "entry.txt");

// Write the raw bytes with no trailing newline so the gate sees exactly
// the characters above and nothing else.
writeFileSync(target, warning, "utf8");

console.log(`wrote ${warning.length} chars to ${target}`);

// Self-check: read the file back and make sure what landed on disk is
// byte-for-byte what we meant to send, inside the gate's 1-200 window.
const landed = readFileSync(target, "utf8");
if (landed !== warning) {
  throw new Error("entry.txt does not match the intended line");
}
if (landed.length < 1 || landed.length > 200) {
  throw new Error(`entry length ${landed.length} is outside the 1-200 gate`);
}
console.log("self-check ok: file matches, length inside gate");
