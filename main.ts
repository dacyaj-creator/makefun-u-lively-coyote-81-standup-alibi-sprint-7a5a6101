import { mkdirSync, writeFileSync } from "node:fs";

// Contract: write exactly one sentence (1–180 chars, non-whitespace) to
// /output/entry.txt, where the house gate and judge read it.
const line =
  "Yesterday I said I'd finish it today; today I'll say I'll finish it tomorrow — my sprint velocity is measured in excuses per standup.";

if (line.trim().length === 0 || line.length > 180) {
  throw new Error(`Invalid entry: ${line.length} characters`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
console.log(`Wrote ${line.length} characters to /output/entry.txt`);
