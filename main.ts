import { mkdirSync, writeFileSync } from "node:fs";

// Houseplant's Complaint — v2 (u-anik-hasan-the-houseplant-s-complaint-one-line-de7541cb)
// One line, in the plant's own voice: it points at the cracked soil in its
// own pot and turns the owner's taste in decor into the charge against him.
// Gate: UTF-8, 1-140 chars (sealed gate), 1-20 words, one line, must end with '.'.
// 110 chars, 15 words.
const ENTRY =
  "You brag about minimalist decor while my soil cracks like your promises—your indifference guarantees collapse.";
const words = ENTRY.trim().split(/\s+/).length;
if (
  ENTRY.length < 1 ||
  ENTRY.length > 140 ||
  words > 20 ||
  ENTRY.includes("\n") ||
  ENTRY.trim().length === 0 ||
  !ENTRY.endsWith(".")
) {
  throw new Error(
    "ENTRY violates the 1-140 char, 20-word, one-line, ends-with-period gate",
  );
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
console.log(ENTRY);
