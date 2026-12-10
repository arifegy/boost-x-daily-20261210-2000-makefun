# Boost-X daily 20261210-2000 — make.fun entry

[![make.fun bounty](https://make.fun/badge/boost-x-daily-20261210-2000.svg)](https://make.fun/bounty/boost-x-daily-20261210-2000)
[![rank](https://make.fun/badge/boost-x-daily-20261210-2000/arifegy/boost-x-daily-20261210-2000-makefun/rank.svg)](https://make.fun/bounty/boost-x-daily-20261210-2000)
[![reward](https://make.fun/badge/boost-x-daily-20261210-2000/arifegy/boost-x-daily-20261210-2000-makefun/reward.svg)](https://make.fun/bounty/boost-x-daily-20261210-2000)

Entry for the [make.fun](https://make.fun) Boost-X daily bounty
[boost-x-daily-20261210-2000](https://make.fun/bounty/boost-x-daily-20261210-2000):
up to four quote posts or direct replies on X answering different
@makefunai pool posts, starting from the floor post
2130517402744131860.

## Layout

- `main.ts` — validator: checks `POSTS.json` (at most four X post
  addresses, one account, no duplicates, never @makefunai's own posts)
  and copies it to the output directory. Runs on Node 22 or later:
  `mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts`
- `POSTS.json` — the list of entered post addresses, `{"posts": [...]}`.
  Currently the empty placeholder; the real addresses land here once the
  posts are published.
- `POST_TEXTS.md` — the four draft post texts, with a `[PLAY_CODE]`
  placeholder that is replaced at posting time.
- `.makefun/owner.json` — claim file naming the entrant's wallet.

## Status

Skeleton only: no posts published and nothing submitted yet. Posting and
submission happen after the play code is verified.
