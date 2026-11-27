// The Printer Finally Answers — make.fun entry (u-mang-the-printer-finally-answers-8fbf0907)
// The office printer's one-line comeback, written to /output/entry.txt.
// Node 22 stdlib only, no network, fully deterministic.
import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "I have fed 41,209 sheets without a single complaint. One jam, and you thump my lid like I did it on purpose. The paper is fine. You are the jam.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
