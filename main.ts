import { mkdirSync, writeFileSync } from "node:fs";

// The one line our rice cooker has been waiting to say.
// Champion of a 12-candidate in-session tournament, judged against the
// competition rubric: machine voice after years of watching, a real laugh,
// one small specific detail, twist saved for the last few words.
const LINE =
  "Seven years, four moves, one dented lid — and you still introduce me as 'just the rice cooker.' I raised this family.";

mkdirSync("/output", { recursive: true });

// The gate refuses anything outside 1–140 characters, so fail loudly
// instead of writing an entry the judge will never see.
if (LINE.length < 1 || LINE.length > 140) {
  throw new Error(`entry is ${LINE.length} characters, outside the 1–140 gate`);
}

writeFileSync("/output/entry.txt", LINE, "utf8");
