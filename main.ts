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

// Sanity-check the list itself: 1 to 4 post addresses, each an
// x.com/<handle>/status/<id> URL, all from the same account. A malformed
// list fails here rather than at the house's entry check.
const POST_URL = /^https:\/\/x\.com\/([A-Za-z0-9_]+)\/status\/\d+$/;
let posts: unknown;
try {
  posts = (JSON.parse(sourceBytes.toString('utf8')) as { posts?: unknown }).posts;
} catch {
  console.error('POSTS.json is not valid JSON.');
  process.exit(1);
}
if (!Array.isArray(posts) || posts.length < 1 || posts.length > 4) {
  console.error('POSTS.json must name between 1 and 4 posts.');
  process.exit(1);
}
const handles = new Set<string>();
for (const post of posts) {
  const match = typeof post === 'string' ? POST_URL.exec(post) : null;
  if (!match) {
    console.error(`POSTS.json entry is not an X post address: ${String(post)}`);
    process.exit(1);
  }
  handles.add(match[1].toLowerCase());
}
if (handles.size !== 1) {
  console.error('POSTS.json posts must all come from one X account.');
  process.exit(1);
}

console.log(`POSTS.json handed in: ${posts.length} post(s) from @${[...handles][0]}.`);
