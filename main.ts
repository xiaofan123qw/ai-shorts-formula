// Best AI Shorts Formula — Lock Hook, Caption & Retention
// Writes the repeatable Shorts formula (<=280 chars) to /output/entry.txt.
// Node 22, standard library only, no network, deterministic.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const FORMULA =
  "Hook: 06:00 alarm + balance up; 'My AI earned while I slept'; " +
  "loop '02:00 it nearly lost all.' " +
  "Captions: word-by-word, yellow money/time, bottom. " +
  "Beats: 2-12s 02:00/03:30/05:00, 12-22s failure, " +
  "22-30s payoff + tomorrow's Q. " +
  "Tools: CapCut/ElevenLabs 9:16. Series: same locks.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "out";
mkdirSync(outDir, { recursive: true });
// The gate allows 1-280 characters: fail loudly instead of shipping an invalid entry.
if (FORMULA.length < 1 || FORMULA.length > 280) {
  throw new Error(
    `formula is ${FORMULA.length} characters, outside the 1-280 gate`,
  );
}
// No trailing newline: the gate counts every character, 1-280.
writeFileSync(join(outDir, "entry.txt"), FORMULA, "utf8");
process.stderr.write(
  `ai-shorts-formula: wrote ${join(outDir, "entry.txt")} (${FORMULA.length} chars)\n`,
);
