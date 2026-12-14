// One Line, Real Laughs: Life With AI Assistants — make.fun one-liner entry.
// Writes a single funny line about daily life with AI assistants to entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "At 2 a.m. I asked my AI assistant if I was overthinking; it gave me a five-step plan, a table, and a new thing to overthink.";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), line + "\n", "utf8");
