import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

// The pillow's midnight text: fourteen cold-side flips endured, the
// fifteenth is the number that turns a complaint into a threat —
// the mattress gets told about the phone.
const line =
  "12:00 a.m. Maya, flip me a 15th time for the cold side and I'm telling the mattress you're cheating on sleep with your phone again.";

if (line.length < 1 || line.length > 140) {
  throw new Error(`entry must be 1-140 characters, got ${line.length}`);
}
if (!line.endsWith(".")) {
  throw new Error("entry must finish with a period");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");

const written = readFileSync("/output/entry.txt", "utf8").trim();
if (written !== line) {
  throw new Error("entry.txt does not match the intended line");
}
console.log(`${line} (${line.length} chars)`);
