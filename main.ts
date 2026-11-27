// Entry for u-mang-the-printer-finally-answers-8fbf0907
// The printer finally answers back: one line, 144 characters.
import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "I have fed 41,209 sheets without a single complaint. " +
  "One jam, and you thump my lid like I did it on purpose. " +
  "The paper is fine. You are the jam.";

// Gate from RULES.txt: /output/entry.txt must be UTF-8, 1-240 chars,
// a single line, not only whitespace. Fail loudly if violated.
if (
  ENTRY.length < 1 ||
  ENTRY.length > 240 ||
  ENTRY.includes("\n") ||
  ENTRY.trim().length === 0
) {
  throw new Error("entry violates the 1-240 char / single-line gate");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
console.log(ENTRY);
