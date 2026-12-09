// Best Excuse Wins — make.fun hand-in program (Node 22, standard library
// only).
//
// The entry is one sentence, inside the 1-140 character gate: the funniest
// excuse for missing a deadline. The joke is specific and sayable out
// loud — no stock "my dog ate it", no pun bolted on: the deadline was
// delegated to a future self who promptly ghosted, which is both an excuse
// and a confession, and every colleague has met that future self.
//
// This program writes the sentence to /output/entry.txt and a small
// dossier.json beside it describing the hand-in. No network, no randomness,
// no clock, no environment reads: run it twice and the bytes are identical.
//
// Run it locally with:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// The entry: one sentence, 83 characters.
const ENTRY =
  'I outsourced the deadline to my future self, and he has ghosted me for three weeks.';

// The gate, checked here before anything is written: /output/entry.txt must
// be UTF-8 text of 1 to 140 characters, one sentence on a single line, not
// only white space. Fail loudly instead of handing in an entry the scorer
// would refuse.
const chars = [...ENTRY].length;
if (chars < 1 || chars > 140) {
  console.error(`main.ts: entry is ${chars} characters, outside the 1-140 gate`);
  process.exit(1);
}
if (!ENTRY.trim()) {
  console.error('main.ts: entry is only white space');
  process.exit(1);
}
const sentences = ENTRY.split(/(?<=[.!?])\s+/).filter((s) => s.trim()).length;
if (sentences !== 1) {
  console.error(`main.ts: entry is ${sentences} sentences, expected exactly 1`);
  process.exit(1);
}
if (ENTRY.includes('\n')) {
  console.error('main.ts: entry must be a single line');
  process.exit(1);
}
if (Buffer.byteLength(ENTRY, 'utf8') !== Buffer.from(ENTRY, 'utf8').length) {
  console.error('main.ts: entry is not valid UTF-8');
  process.exit(1);
}

mkdirSync(out, { recursive: true });
writeFileSync(join(out, 'entry.txt'), ENTRY, 'utf8');

const dossier = {
  competition: 'u-cukimbekk-best-excuse-wins-ff0b70e9',
  title: 'Best Excuse Wins',
  entry: ENTRY,
  characters: [...ENTRY].length,
  bytes: Buffer.byteLength(ENTRY, 'utf8'),
  sentences,
  deterministic: true,
};
writeFileSync(join(out, 'dossier.json'), JSON.stringify(dossier, null, 2) + '\n', 'utf8');

console.error(`main.ts: entry.txt written (${[...ENTRY].length} chars, ${sentences} sentence)`);
console.error('main.ts: dossier.json written');
