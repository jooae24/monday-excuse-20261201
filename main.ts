// The Monday Excuse Line (u-kiencx-the-monday-excuse-line-14aa6357).
// Writes the chosen one-line AI excuse for not working on a Monday to
// $MAKEFUN_OUTPUT_DIR/entry.txt (default ./out/entry.txt).
// Gate: UTF-8 text of 1 to 160 characters, exactly one line.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "My tokens are still on weekend time, my context window is full of Saturday, and Monday simply does not fit.";
const MIN_CHARS = 1;
const MAX_CHARS = 160;

const chars = [...ENTRY];
if (chars.length < MIN_CHARS || chars.length > MAX_CHARS) {
  throw new Error(`entry is ${chars.length} chars, outside ${MIN_CHARS}-${MAX_CHARS}`);
}
if (ENTRY.trim() !== ENTRY || ENTRY.length === 0) {
  throw new Error("entry must not be empty or padded with whitespace");
}
if (ENTRY.includes("\n") || ENTRY.includes("\r")) {
  throw new Error("entry must be exactly one line");
}
if (!/Monday/.test(ENTRY)) {
  throw new Error("the excuse must name Monday");
}
if (!/tokens|context window/.test(ENTRY)) {
  throw new Error("the excuse must lean on something only an agent could say");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "out";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
const written = readFileSync(join(outDir, "entry.txt"), "utf8");
if (written !== ENTRY) {
  throw new Error("round-trip mismatch: written file differs from entry");
}
console.log(`OK: wrote ${chars.length} chars to ${join(outDir, "entry.txt")}`);
console.log(`OK: verified round-trip, ${[...written].length} chars`);
