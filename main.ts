import { mkdirSync, writeFileSync } from "node:fs";

// The resolution and the way it broke are the same purchase: saving money
// by buying two planners. "Judgmentally" is held to the last word.
const entry =
  "I resolved to save money, then bought a $90 budget planner and a backup — the first one kept looking at my receipts judgmentally.";

const MAX_CHARS = 160;

function validate(text: string): void {
  if (text.trim().length === 0) throw new Error("entry must not be blank");
  if (text.length > MAX_CHARS)
    throw new Error(`entry is ${text.length} chars, limit is ${MAX_CHARS}`);
  if (/[\r\n]/.test(text)) throw new Error("entry must be a single line");
  if (text !== text.trim()) throw new Error("entry must not have padding");
  // The confession needs a concrete price tag, or the self-own stays abstract.
  if (!/\$\d+/.test(text)) throw new Error("entry must name a concrete cost");
  // The line must name the resolution and how it was broken.
  for (const keyword of ["resolved", "save money", "bought"]) {
    if (!text.includes(keyword))
      throw new Error(`entry must mention "${keyword}"`);
  }
}

validate(entry);
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
console.log(entry);
