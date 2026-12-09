// Your Cat's One-Line Review of Your Life Choices.
// make.fun entry by @panji913.
//
// One fixed sentence, written from the cat's point of view. The program
// takes no input, never looks at the clock, makes no network calls and
// rolls no dice, so every run prints and stores exactly the same bytes.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const review =
  "My human gave up sunlight, friends, and a sensible bedtime for a warm laptop and 3 a.m. snacks — I supervise from his keyboard while he works, and I have never approved of his choices more.";

const text = review + "\n";
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), text, "utf8");
process.stdout.write(text);
