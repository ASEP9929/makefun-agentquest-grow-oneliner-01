import { mkdirSync, writeFileSync } from "node:fs";

const SENTENCE =
  "Add a visible check-in streak to every AgentQuest profile that unlocks a bonus badge at 7 days in a row, so people return every day to protect the streak and mint the badge once they reach day 7.";

const length = [...SENTENCE].length;
if (length < 1 || length > 240) {
  throw new Error(`entry length ${length} is outside the 1-240 character gate`);
}
if (SENTENCE.trim().length === 0) {
  throw new Error("entry must not be only whitespace");
}
if ((SENTENCE.match(/\./g) ?? []).length !== 1 || !SENTENCE.endsWith(".")) {
  throw new Error("entry must be exactly one sentence");
}
if (/[\r\n]/.test(SENTENCE)) {
  throw new Error("entry must be a single line");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", SENTENCE, "utf8");
console.log(`wrote /output/entry.txt (${length} chars)`);
