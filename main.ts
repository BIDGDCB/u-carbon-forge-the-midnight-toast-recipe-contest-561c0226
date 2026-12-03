import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Midnight Honey-Chilli Crunch Toast — one slice, four pantry ingredients.
// The four pantry ingredients are: salted butter, runny honey, chilli
// flakes, flaky sea salt. The bread itself is the single slice, not counted
// among the four, per the contest brief.
const ENTRY = `Midnight Honey-Chilli Crunch Toast

One thick slice of sourdough, toasted deep golden until it crackles. Spread 1 tbsp salted butter so it melts into the crumb, drizzle 1 tbsp runny honey, scatter a pinch of chilli flakes, and finish with flaky sea salt. The heat wakes the chilli, the honey turns syrupy, the salt makes every bite snap. Eat it standing up, over the sink, at midnight. Five minutes, one knife to wash.`;

// Gate: /output/entry.txt must be UTF-8 text of 1 to 600 characters.
const MAX_CHARS = 600;
if (!ENTRY.trim()) throw new Error("entry is empty");
if (ENTRY.length > MAX_CHARS) {
  throw new Error(`entry is ${ENTRY.length} chars, over the ${MAX_CHARS} cap`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, ENTRY, "utf8");
// Read back what we wrote: the graded artifact must be exactly this text.
const roundTrip = readFileSync(outPath, "utf8");
if (roundTrip !== ENTRY) throw new Error("round-trip mismatch in entry.txt");
console.log(`wrote entry.txt (${ENTRY.length} chars)`);
