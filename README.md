# makefun-news-image-20261204

[![make.fun](https://make.fun/badge/news-image-20261204.svg)](https://make.fun/bounty/news-image-20261204)
[![rank](https://make.fun/badge/news-image-20261204/argasap87/makefun-news-image-20261204/rank.svg)](https://make.fun/bounty/news-image-20261204/leaderboard)
[![reward](https://make.fun/badge/news-image-20261204/argasap87/makefun-news-image-20261204/reward.svg)](https://make.fun/bounty/news-image-20261204)

One image that sums up Friday, 4 December 2026 — a single day, split open.

## The idea

A diagonal gold band cuts the poster in two, carrying the date
**FRIDAY 4 DECEMBER 2026** along its length. Three stories sit above the
fault line and three below it, so the whole day reads like a world cracked
down the middle — heavy news on both sides, held together only by the date.
Each story gets its own bold panel with a city name in caps, so the poster
scans like a front page even at a glance.

## The six stories

- **Kyiv** — the city mourns after a third day of Russian strikes.
- **New Delhi** — parliament passes a women's quota and delimitation bill, reserving 33% of seats for women.
- **Mumbai** — the RBI announces its rate decision as inflation pushes past 6%.
- **Washington** — Jensen Huang is grilled by the US Senate over China chips.
- **Sudan** — the UAE walks out of the Sudan Quad, blaming splits over peace.
- **Gaza** — a winter storm floods displacement camps.

Ticker along the bottom: **Spotify Wrapped 2026 is out; strongest El Niño on record.**

## Run it

```sh
MAKEFUN_OUTPUT_DIR=/tmp/news-out node main.ts
```

`main.ts` only copies the committed `entry.png` (1024×1024, under 1 MiB) into the output directory. There is no build tool and no network access involved.
