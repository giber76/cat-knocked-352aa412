// The Funniest One-Line Excuse Your Cat Gave for Knocking It Over
// Node standard library only. The line lives in entry.txt beside this
// file; running the program copies those exact bytes to
// /output/entry.txt, the single text the pairwise judge reads.
//
// The line was picked from a dozen candidates (a plant helped to
// escape out the window, a ghost swatted behind a wedding photo, an
// object introduced to the consequences of interior design) because
// the escalation is pure cat logic: a small tap made a small sound
// yesterday, so a harder tap today must reveal the whole song. The
// concrete 'ting', the shattering chorus, and the unrepentant
// one-word review at the end keep it specific instead of reaching
// for the stock gravity / table-started-it excuses.
//
// Gate: UTF-8, 1 to 280 characters, not only whitespace, one line.
// This program refuses to emit anything outside that gate, so a bad
// future edit fails loudly here instead of scoring Valid = 0.
//
// Local run (MAKEFUN_OUTPUT_DIR stands in for /output):
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const entryUrl = new URL('./entry.txt', import.meta.url);
const excuse = readFileSync(entryUrl, 'utf8');

// Count code points rather than UTF-16 units so the 280-character
// limit is measured the way a reader counts characters.
const length = [...excuse].length;
if (length < 1 || length > 280) {
  throw new Error(`excuse is ${length} characters, outside the 1-280 gate`);
}
if (excuse.trim().length === 0) {
  throw new Error('excuse must not be only whitespace');
}
if (/[\r\n]/.test(excuse)) {
  throw new Error('excuse must be exactly one line, with no line breaks');
}
// The submitted line carries no padding: leading or trailing spaces
// would waste the gate and look sloppy to the judge, so reject them
// instead of silently trimming the joke.
if (excuse !== excuse.trim()) {
  throw new Error('excuse must not have leading or trailing whitespace');
}
// The brief also bars links and lists; a tab or a URL sneaking into a
// future edit would read as neither one clean line nor an excuse, so
// refuse those too rather than hand the judge a disqualified shape.
if (/\t|https?:\/\/|www\./i.test(excuse)) {
  throw new Error('excuse must contain no tabs or links');
}

mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, 'entry.txt'), excuse);
