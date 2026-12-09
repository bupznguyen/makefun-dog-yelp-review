import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One short, funny Yelp review written by a dog about a piece of dropped
// cheese. One beat, one concrete anchor (the five-second rule), and the
// star rating is part of the joke: five stars because it was gone in three.
const review =
  "A whole slice of cheese hit the floor and my human shouted 'five-second rule!' \u2605\u2605\u2605\u2605\u2605 \u2014 I ate it in three.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, review, "utf8");
chmodSync(outPath, 0o644);
