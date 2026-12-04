// One Emoji for Your Wallet Today — make.fun entry
// Wallet mood: drained to zero. Low battery is the whole story:
// nothing left to spend, needs a recharge, and every trader
// reads it instantly as "empty".
// One emoji only: no words, no numbers, no second emoji.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const emoji = "🧹";
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), emoji, "utf8");
