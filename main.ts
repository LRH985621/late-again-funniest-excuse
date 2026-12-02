import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "Sorry I'm late, boss — a swan claimed the footbridge and I had to negotiate safe passage with half a baguette.";

function main(): void {
  // Gate (see RULES.txt): entry.txt must be UTF-8 text of 1 to 159
  // characters, not only white space. Refuse to write an invalid entry.
  const length = [...ENTRY].length;
  if (length < 1 || length > 159) {
    throw new Error(`entry is ${length} characters, must be 1-159`);
  }
  if (ENTRY.trim().length === 0) {
    throw new Error("entry must not be only white space");
  }
  console.log(`entry: ${length} characters, within the 1-159 gate`);

  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
}

main();
