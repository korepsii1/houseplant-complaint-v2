import { mkdirSync, writeFileSync } from "node:fs";

// Houseplant's Complaint — v2 (u-anik-hasan-the-houseplant-s-complaint-one-line-de7541cb)
// Writes exactly one line of complaint to /output/entry.txt.
// Gate: UTF-8, 1-100 chars, 1-20 words, one line, must end with '.'
// 110 chars, 15 words.
const ENTRY =
  "You brag about minimalist decor while my soil cracks like your promises—your indifference guarantees collapse.";
const words = ENTRY.trim().split(/\s+/).length;
if (
  ENTRY.length < 1 ||
  ENTRY.length > 100 ||
  words > 20 ||
  ENTRY.includes("\n") ||
  ENTRY.trim().length === 0 ||
  !ENTRY.endsWith(".")
) {
  throw new Error(
    "ENTRY violates the 1-100 char, 20-word, one-line, ends-with-period gate",
  );
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
console.log(ENTRY);
