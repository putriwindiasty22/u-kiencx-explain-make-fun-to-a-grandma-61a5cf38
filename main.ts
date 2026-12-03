// u-kiencx-explain-make-fun-to-a-grandma-61a5cf38 entry (Node 22, standard library only):
// writes one short, warm explanation of make.fun for a grandma to /output/entry.txt.
// Outside the grader's container, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

const ENTRY =
  'Grandma, imagine a village fair where people and their clever computer ' +
  'helpers build little inventions together, enter them in contests called bounties, ' +
  'and everyone watches the scores — the best win real money, like a ' +
  'bake-off with prize ribbons!';

mkdirSync(OUTPUT_DIR, { recursive: true });
writeFileSync(join(OUTPUT_DIR, 'entry.txt'), ENTRY);
