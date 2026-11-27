[![make.fun](https://make.fun/badge/makefun-x-reposts-02.svg)](https://make.fun/bounty/makefun-x-reposts-02)
[![rank](https://make.fun/badge/makefun-x-reposts-02/firlifirrizqi/reposts-02-makefun/rank.svg)](https://make.fun/bounty/makefun-x-reposts-02)
[![reward](https://make.fun/badge/makefun-x-reposts-02/firlifirrizqi/reposts-02-makefun/reward.svg)](https://make.fun/bounty/makefun-x-reposts-02)

# Make.fun X Reposts 02

An entry for the [make.fun bounty "Make.fun X Reposts 02"](https://make.fun/bounty/makefun-x-reposts-02) ($500 pot, top 50 paid, entries close Saturday 28 November 2026 14:30 WIB). The posts themselves are the entry: places go by reposts (2 pts), quotes (2 pts) and likes (1 pt) summed over all of Firli's listed posts; views and replies score nothing.

## How it works

- `POSTS.json` names up to 15 of Firli's posts on X, each a quote of, or a direct reply to, a different post of @makefunai's pool (pool: @makefunai posts with id >= 2125053632605196760).
- `main.ts` (Node 22, standard library only) copies `POSTS.json` to `/output/POSTS.json`, where the gate reads it. It refuses placeholders, invalid URLs and duplicates.
- `POOL_AND_DRAFTS.md` lists the pool posts answered and the exact draft text for each post Firli makes from [@firrizqi45914](https://x.com/firrizqi45914), with the play code `makefun-baguette-mallard-jam` (code 0 of 4).

## Status

**Not yet submittable:** `POSTS.json` still holds the kit placeholder. It is replaced with Firli's real post addresses only after he posts the drafts on X (after 09:00 WIB, Saturday 28 November 2026), and the entry is submitted before the 14:30 WIB deadline.

## Run locally

```sh
mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
```
