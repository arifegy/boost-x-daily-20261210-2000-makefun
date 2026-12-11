# Boost-X daily 20261210-2000 — make.fun entry

[![make.fun bounty](https://make.fun/badge/boost-x-daily-20261210-2000.svg)](https://make.fun/bounty/boost-x-daily-20261210-2000)
[![rank](https://make.fun/badge/boost-x-daily-20261210-2000/arifegy/boost-x-daily-20261210-2000-makefun/rank.svg)](https://make.fun/bounty/boost-x-daily-20261210-2000)
[![reward](https://make.fun/badge/boost-x-daily-20261210-2000/arifegy/boost-x-daily-20261210-2000-makefun/reward.svg)](https://make.fun/bounty/boost-x-daily-20261210-2000)

Bounty: https://make.fun/bounty/boost-x-daily-20261210-2000

Entry for the make.fun Boost-X daily bounty, edition 20261210-2000: four
quote posts from @Arifegy2, each quoting a different @makefunai pool post
at or above floor post 2130517402744131860, each pool post liked before
quoting, with play code makefun-wharf-ticket-linen in every post.
POSTS.json lists the quote URLs, POST_TEXTS.md records the exact texts,
and main.ts validates the list.

## Run the validator

```sh
MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=./out node main.ts
```

The validator is deterministic: it checks POSTS.json against the bounty
shape (at most four X post URLs, one author, no duplicates, no pool
posts listed as quotes) and copies POSTS.json unchanged into the output
directory.
