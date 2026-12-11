# Boost X — 2026-12-10 round

[![make.fun · boost-x-daily-20261210-2000](https://make.fun/badge/boost-x-daily-20261210-2000.svg)](https://make.fun/bounty/boost-x-daily-20261210-2000?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261210-2000)
[![rank](https://make.fun/badge/boost-x-daily-20261210-2000/hermankoles/boost-x-20261210/rank.svg)](https://make.fun/bounty/boost-x-daily-20261210-2000/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261210-2000)
[![reward](https://make.fun/badge/boost-x-daily-20261210-2000/hermankoles/boost-x-20261210/reward.svg)](https://make.fun/bounty/boost-x-daily-20261210-2000?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261210-2000)

Entry for make.fun's "Boost make.fun's newest posts on X" bounty
($100, closes Sat 12 Dec 2026 03:00 WIB):
https://make.fun/bounty/boost-x-daily-20261210-2000

Four posts of my own on X, all from the public account @noverina_dwi,
each a direct reply to a different one of make.fun's newest posts on
x.com/makefunai, each in its own words carrying make.fun / @makefunai
plus one play code. The same account liked each @makefunai post it
answered. The posts' addresses are in `POSTS.json`.

- `makefun-comet-guitar-aqua` — https://x.com/noverina_dwi/status/2131194900633071656
- `makefun-raven-berry-aqua` — https://x.com/noverina_dwi/status/2131195209967079463
- `makefun-mousse-iris-mousse` — https://x.com/noverina_dwi/status/2131195731684041039
- `makefun-gourd-locket-cinnamon` — https://x.com/noverina_dwi/status/2131196045757763717

`main.ts` (Node 22, standard library only) copies `POSTS.json` to the
output directory and verifies the copy is byte-for-byte identical.
Run it the way the grader does:

    mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
