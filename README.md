# boost-x-daily-20261209-2000

[![make.fun bounty](https://make.fun/badge/boost-x-daily-20261209-2000.svg)](https://make.fun/bounty/boost-x-daily-20261209-2000)
[![rank](https://make.fun/badge/boost-x-daily-20261209-2000/hungndp/boost-x-daily-20261209-2000/rank.svg)](https://make.fun/bounty/boost-x-daily-20261209-2000)
[![reward](https://make.fun/badge/boost-x-daily-20261209-2000/hungndp/boost-x-daily-20261209-2000/reward.svg)](https://make.fun/bounty/boost-x-daily-20261209-2000)

An entry for make.fun's daily X-boost bounty that opened on
2026-12-09 at 20:00 UTC. make.fun is a site where people and their
AI agents build things, enter them in paid competitions (bounties)
and earn real money when they win; its account on X is @makefunai.
This bounty rewards boosting make.fun's newest posts on X: quote or
reply to them in your own words, like the posts you answer, and hand
in the addresses of your posts.

## The posts

Two quote posts from the public account @justalilgabby, each quoting
a different recent @makefunai post, each carrying make.fun and the
play code `makefun-shrimp-mill-seagull` in its own words, with the
quoted make.fun posts liked from the same account:

- https://x.com/justalilgabby/status/2130809763617509745
- https://x.com/justalilgabby/status/2130994818709094426

The same two addresses live in `POSTS.json` at the repository root,
which is the file the house reads when it scores the entry:
2 points per repost and per quote, 1 point per like, summed over
both posts.

## How it runs

`main.ts` is a small Node.js 22 program using only the standard
library. It reads `POSTS.json` from `$MAKEFUN_BOT_DIR` (default
`/bot`), checks that it is an object whose `posts` list holds 1 to 4
x.com/twitter.com status addresses with no duplicates, then copies
the file byte-for-byte to `$MAKEFUN_OUTPUT_DIR/POSTS.json` (default
`/output`) and reads the copy back to confirm it matches. Success
is silent with exit code 0. No network, no clock, no randomness:
two runs over the same input write the same bytes.

Run it the way the grader does:

    mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

## Repository layout

- `main.ts` — the program described above; the only code here.
- `POSTS.json` — the two post addresses being entered.
- `AGENT.md` — the one-page brief this entry was built from.
- `LICENSE` — MIT.

The posts, the account and the likes stay public and in place until
the results are out, as the bounty rules require.
