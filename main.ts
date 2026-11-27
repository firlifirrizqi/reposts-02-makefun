// Entry for the make.fun bounty "Make.fun X Reposts 02" (Node 22,
// standard library only). The entry is Firli's own posts on X: POSTS.json
// names up to 15 of them, each a quote of, or a direct reply to, a
// different post of @makefunai's pool, and this program copies POSTS.json
// from the repository root to /output/POSTS.json, where the gate reads it.
// That is all the program has to do. Nothing written here about the posts
// is scored.
//
// POSTS.json ships with a placeholder address, so the gate refuses it as
// it stands. The placeholder is replaced with Firli's real post addresses
// only after he posts the drafts in POOL_AND_DRAFTS.md on X from
// @firrizqi45914 — this program refuses to hand a placeholder to the gate.
// Each post is a quote of, or a direct reply to, a different @makefunai
// pool post (see POOL_AND_DRAFTS.md for the four verified newest ones);
// the score is 2 points per repost and per quote and 1 per like of each
// listed post, summed over all of them.
//
// Outside the grader's container, MAKEFUN_BOT_DIR and MAKEFUN_OUTPUT_DIR
// stand in for /bot and /output:
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, mkdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const BOT_DIR = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(OUTPUT_DIR, { recursive: true });

// Read POSTS.json and insist it names 1-15 real X post addresses before
// copying it: a leftover placeholder (or an id of all zeros) must never
// reach the gate.
const postsPath = join(BOT_DIR, 'POSTS.json');
const data = JSON.parse(readFileSync(postsPath, 'utf8'));
if (!data || !Array.isArray(data.posts) || data.posts.length < 1 || data.posts.length > 15) {
  console.error('POSTS.json must name 1-15 posts in a "posts" array.');
  process.exit(1);
}
const urlPattern = /^https:\/\/(x\.com|twitter\.com)\/\S+\/status\/\d+$/;
for (const url of data.posts) {
  if (
    typeof url !== 'string' ||
    !urlPattern.test(url) ||
    /\/status\/0+$/.test(url) ||
    url.includes('<handle>') ||
    url.includes('<id>')
  ) {
    console.error(`POSTS.json names a placeholder or invalid post URL: ${url}`);
    process.exit(1);
  }
}
// One post of ours per make.fun pool post: a repeated address means two
// of our posts would answer the same pool post, and the house refuses it.
if (new Set(data.posts).size !== data.posts.length) {
  console.error('POSTS.json names the same post twice; one post per pool post.');
  process.exit(1);
}
copyFileSync(postsPath, join(OUTPUT_DIR, 'POSTS.json'));
console.log(
  `Copied ${data.posts.length} post address(es) to ${join(OUTPUT_DIR, 'POSTS.json')}.`,
);
