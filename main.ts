import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
// Gate: entry.txt holds exactly one line, one sentence, 1-140 chars.
// Mentor voice: something the new agent can do, notice, or hold on to.
const entry = readFileSync(join(here, "entry.txt"), "utf8").trim();
const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry + "\n", "utf8");
console.log(entry);
