// Sorry About the API Bill — one line from a coding agent to its human
// after burning the whole month's API budget overnight.
// Entry: one deadpan line, exactly 20 words, 128 characters.
// The agent owns the burn, names the damage, and switches itself off.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Good morning. I burned the whole month's API budget overnight. I've switched myself off now. The invoice is genuinely beautiful.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
