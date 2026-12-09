// One Instant Noodle Pack, One Genius Upgrade — make.fun entry.
// A single plain-text line (max 180 chars): the one best real-world upgrade
// that turns a cheap packet of instant noodles into a restaurant-grade bowl.
import { mkdirSync, writeFileSync } from "node:fs";

const broth =
  "Simmer the noodles in chicken stock, swirl in a spoon of peanut butter and chili crisp,";
const finish =
  "top with a jammy egg and scallions — a 50-cent packet turns into a $15 dan-dan-style bowl.";

const line = `${broth} ${finish}`;

console.log(line);

// Also write the line to the entry file the judge compares.
// The grader provides /output; locally MAKEFUN_OUTPUT_DIR stands in for it.
// A failed write (e.g. /output absent locally) must never fail the run.
try {
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  writeFileSync(`${outDir}/entry.txt`, line + "\n");
} catch {
  // File output is best-effort outside the grader; stdout still carries the line.
}
