import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "Yesterday I said I'd finish it today; today I'll say I'll finish it tomorrow — my sprint velocity is measured in excuses per standup.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
console.log(`Wrote ${line.length} characters to /output/entry.txt`);
