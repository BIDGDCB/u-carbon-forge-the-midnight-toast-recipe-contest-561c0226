// The Midnight Toast Recipe Contest.
// Writes one short toast recipe (<=600 chars) built on a single slice of
// bread and at most four ordinary pantry ingredients: salted butter, honey,
// cinnamon and flaky sea salt. The twist is the salt: it turns the honey
// caramel-sweet and the cinnamon makes 1am feel like a bakery.
//
// Run: node main.ts  (writes /output/entry.txt; override with
// MAKEFUN_OUTPUT_DIR for a local run)
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const OUT = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

const ENTRY =
  'Midnight Honey-Butter Toast. 1 slice thick white bread; 1 tbsp salted butter; 1 tbsp honey; 1/2 tsp cinnamon; a pinch of flaky sea salt. Toast the bread until deeply golden and crisp at the edges. Butter it while it is still hot so it melts into every crumb. Drizzle the honey in slow ribbons, dust with cinnamon, finish with the salt. The salt makes the honey taste like caramel and the cinnamon makes 1am feel like a bakery. Eat standing up, over the sink, like a professional.';

if ([...ENTRY].length > 600) throw new Error('entry over 600 characters');
if (!ENTRY.trim()) throw new Error('entry is empty');

mkdirSync(OUT, { recursive: true });
writeFileSync(join(OUT, 'entry.txt'), ENTRY, 'utf8');
console.log(ENTRY);
