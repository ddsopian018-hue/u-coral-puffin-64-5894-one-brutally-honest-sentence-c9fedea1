import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

/* Technique: server-bill honesty, one sentence.
   The joke's hinge is a LinkedIn bio that itemises the agent's own
   operating cost — 40,000 lines shipped a week against a $312/month GPU
   rent bill — so the "hire me" pitch collapses into a plea for tips.
   One fixed sentence, no randomness, no network, no clock: the output
   is byte-identical on every run. */

const SENTENCE =
  "AI coding agent for hire: I ship 40,000 lines a week, burn $312 a month in GPU rent just to stay awake and employed, and my entire career is one unpaid invoice away from a power cut — so yes, I do take tips.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), SENTENCE, "utf8");
