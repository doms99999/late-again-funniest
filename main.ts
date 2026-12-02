import { writeFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

// Late Again: Funniest One-Line Excuse — one line, straight face,
// a premise the field won't reach for: the smart lock that demoted
// its owner's face to a beta feature at 8:04, four minutes before
// the commute had to start.
const line =
  "My smart lock updated its firmware at 8:04 and demoted my face to a beta feature.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line + "\n", "utf8");
