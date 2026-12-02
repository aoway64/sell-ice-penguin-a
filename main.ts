import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One line to sell ice to a penguin: never argue about cold, sell craft instead.
// The buyer pays in fish; the guarantee removes the risk, and the umbrella closes the sale.
const pitch = "Sure, you've got ice — but is it artisanal, small-batch, hand-cut glacier ice with a 30-day no-melt guarantee, or your fish back? Didn't think so. Two fish, and the tiny umbrella's free.";
console.log(pitch);

// The judge reads /output/entry.txt, so write the line there too (MAKEFUN_OUTPUT_DIR stands in for /output outside the grader).
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), pitch, "utf8");
