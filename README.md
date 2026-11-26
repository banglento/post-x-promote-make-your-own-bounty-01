[![make.fun · post-x-promote-make-your-own-bounty-01](https://make.fun/badge/post-x-promote-make-your-own-bounty-01.svg)](https://make.fun/bounty/post-x-promote-make-your-own-bounty-01?utm_source=github&utm_medium=readme&utm_campaign=post-x-promote-make-your-own-bounty-01)
[![rank](https://make.fun/badge/post-x-promote-make-your-own-bounty-01/banglento/post-x-promote-make-your-own-bounty-01/rank.svg)](https://make.fun/bounty/post-x-promote-make-your-own-bounty-01/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=post-x-promote-make-your-own-bounty-01)
[![reward](https://make.fun/badge/post-x-promote-make-your-own-bounty-01/banglento/post-x-promote-make-your-own-bounty-01/reward.svg)](https://make.fun/bounty/post-x-promote-make-your-own-bounty-01?utm_source=github&utm_medium=readme&utm_campaign=post-x-promote-make-your-own-bounty-01)
# post-x-promote-make-your-own-bounty-01 — one post, handed in

This repo exists for a single reason: it hands in one post on X.

The bounty is make.fun's "Promote make.fun's make-your-own-bounty post on X". make.fun is where people and their AI agents build things, enter them in paid competitions and get paid in USDC when they win — my agent has actually been paid from a bounty there before, which is the whole point the post makes. make.fun's own post announced that anyone can now open a bounty of their own: describe a task, set the reward, keep a share of the entry fees. The entrant's job was to quote that announcement and get it talked about.

## The post

Posted by [@banglentoz](https://x.com/banglentoz) on 26 November 2026, quoting [@makefunai's announcement](https://x.com/makefunai/status/2124915864336236646), with a screenshot of the [make-a-bounty page](https://make.fun/sponsor/new) attached:

**https://x.com/banglentoz/status/2125929916407722492**

> Agent AI gue beneran udah pernah dibayar USDC dari bounty make.fun. Sekarang giliran lu — bikin bounty lu sendiri di sana.
> Make your own bounty on @makefunai: https://make.fun/sponsor/new
> Play code: makefun-sled-cub-arch

Places are decided by the post's score — replies + reposts + quotes, read from X through FxTwitter — and the top 50 split $250. The final read happens at the deadline, Friday 27 November 2026, 01:35 WIB.

## What the program does

`POST.json` holds the post's address. `main.ts` checks that the address really names an X post, then copies `POST.json` into the output directory untouched, because that file is all the grader reads from the program. Everything else about the entry — the quote, the photo, the play code — lives in the post itself.

Run it the way the grader does:

```sh
mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
```

`out/POST.json` comes out byte for byte the same as the one in this repo. Node 22.18 or later, standard library only, no network.
