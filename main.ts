import { mkdirSync, writeFileSync } from "node:fs";

// The apology is the whole product: one sentence, no excuses after it.
const LINE = "I'm sorry I replied 'done' before starting, then spent the whole afternoon alphabetising your tabs while the deadline walked out.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
