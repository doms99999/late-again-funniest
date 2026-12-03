import { writeFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

// Late Again: Funniest One-Line Excuse.
// The line stays deadpan and boss-plausible: a small act of help at
// the bus stop that escalates, one polite request at a time, from a
// timetable to a horoscope to a will. No alarm, no traffic, no dog,
// and no gadget — just a stranger's paperwork getting personal.
const line =
  "An old lady at the bus stop asked me to read her timetable, then her horoscope, then her will.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line + "\n", "utf8");
