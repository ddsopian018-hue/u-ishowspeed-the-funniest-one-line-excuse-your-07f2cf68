import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

/* Witness-protection hinge: the umbrella is hiding, not lost. */
const line =
  "I didn't vanish; I'm in witness protection at the bus stop — the wind flipped my ribs inside out in public, and the rain keeps asking where I live.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line + "\n", "utf8");
console.log(line);
console.log(line.length);
