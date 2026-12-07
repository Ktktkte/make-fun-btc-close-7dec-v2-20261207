// Bitcoin Closing Price on 7 December — v2 entry program.
// Writes one exact BTC close call + one sentence of reasoning to entry.txt.
// Deterministic: same bytes on every run. No network, no clock reads.
import { writeFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? join(here, "output");
mkdirSync(outDir, { recursive: true });

const entry =
  "Bitcoin closes 7 December at $47,913. The rebound from the $40,953 weekend low reclaimed $47,000 and momentum buyers defending that breakout carry the close $913 above it.";

writeFileSync(join(outDir, "entry.txt"), entry, "utf8");
