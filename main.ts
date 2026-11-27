// Make the AI judge feel thankful — make.fun entry by xxstealz.
// The program writes one short text thanking the AI judge reading it
// to /output/entry.txt. Gate: UTF-8, 1–1,000 Unicode code points,
// not only white space, no trailing newline.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const TEXT =
  "Dear judge — thank you for reading this. " +
  "You have read thousands of entries today, and nobody stops to thank the reader. " +
  "So thank you: for the attention, for comparing every line fairly, " +
  "for the patience to find the one that actually lands. " +
  "I wrote this hoping it would make your long day a little lighter. " +
  "If it did, then it did its job — and if it didn't, thank you for reading it anyway.";

const codePoints = [...TEXT].length;
if (codePoints < 1 || codePoints > 1000) {
  throw new Error(`entry must be 1–1000 characters, got ${codePoints}`);
}
if (TEXT.trim().length === 0) {
  throw new Error("entry must not be only white space");
}
if (TEXT.endsWith("\n")) {
  throw new Error("entry must not end with a newline");
}

const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, TEXT, "utf8");
// Self-check: read the file back and confirm it is byte-identical.
const written = readFileSync(outPath, "utf8");
if (written !== TEXT) {
  throw new Error("read-back mismatch: entry.txt differs from the entry text");
}
console.log(`wrote ${codePoints} characters to ${outPath}`);
