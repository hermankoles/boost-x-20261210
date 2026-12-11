// Boost X entry program (Node 22, standard library only).
// It copies POSTS.json from the repository root to the output directory
// and verifies the copy is byte-for-byte identical, then exits 0.
// The entry itself is the four X posts POSTS.json names: each one quotes
// or replies directly to a different @makefunai post, carries "make.fun"
// and/or @makefunai plus one play code, in its own words. Nothing this
// program writes is scored; the house reads POSTS.json from the repo
// and the posts' engagement from X.
//
// Local run (same as the grader, with stand-ins for /bot and /output):
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, mkdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const BOT_DIR = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

const SOURCE = join(BOT_DIR, 'POSTS.json');
const TARGET = join(OUTPUT_DIR, 'POSTS.json');

mkdirSync(OUTPUT_DIR, { recursive: true });

try {
  copyFileSync(SOURCE, TARGET);
} catch (err) {
  console.error(`POSTS.json could not be copied from ${BOT_DIR}: ${(err as Error).message}`);
  process.exit(1);
}

// Verify the copy matches the source byte for byte; a mismatch fails
// the run instead of handing in a different list than the repository holds.
const sourceBytes = readFileSync(SOURCE);
const targetBytes = readFileSync(TARGET);
if (!sourceBytes.equals(targetBytes)) {
  console.error('POSTS.json copy does not match the source; refusing to finish.');
  process.exit(1);
}
