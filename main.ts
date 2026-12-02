// Sell Sunscreen to a Vampire (make.fun): one line that gets a vampire
// to buy sunscreen, at most 199 characters.
// The sealed gate reads /output/entry.txt (MAKEFUN_OUTPUT_DIR locally).
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "Count, SPF 100 isn't for the sun you fear — it's for the dawn you keep almost missing: one bottle, and the sunrise becomes a view again, not a deadline.";

// Write the line verbatim so every run is byte-identical — eight
// centuries of darkness, and the pitch is still about the sunrise.
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), line, "utf8");
console.log(line);
