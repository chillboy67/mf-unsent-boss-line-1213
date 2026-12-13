// The line to the boss that stays in the drafts folder forever.
// One line, at most 200 characters, consequences not included.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "You renamed my file final_v7_REAL, presented it at the all-hands with your name on it, and still asked why I don't 'show more ownership.'";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? ".";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line + "\n", "utf8");
