import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

/* One line, umbrella's own voice: bent rib, inside-out gust, blame flipped. */
const line =
  "I didn't vanish; I checked into the lost-and-found with one bent rib after that gust flipped me inside out and you blamed the weather, like I was holding you.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line + "\n", "utf8");
console.log(line);
