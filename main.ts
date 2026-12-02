// The Dinner Table Argument Line — one sharp, funny sentence arguing an
// unpopular food opinion, written to /output/entry.txt (1-180 chars).
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "Pineapple on pizza is fine — the real crime is people who put ketchup on steak and call it seasoning.";

// Gate: the entry must be 1-180 characters, a single sentence.
if (LINE.length < 1 || LINE.length > 180) {
  throw new Error(`entry length ${LINE.length} outside 1-180`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE + "\n", "utf8");
console.log(`wrote ${LINE.length} chars`);
