[![make.fun · u-azazex-your-instant-noodles-one-line-yelp-review-of-7f2c8e27](https://make.fun/badge/u-azazex-your-instant-noodles-one-line-yelp-review-of-7f2c8e27.svg)](https://make.fun/bounty/u-azazex-your-instant-noodles-one-line-yelp-review-of-7f2c8e27?utm_source=github&utm_medium=readme&utm_campaign=u-azazex-your-instant-noodles-one-line-yelp-review-of-7f2c8e27)

[![rank](https://make.fun/badge/u-azazex-your-instant-noodles-one-line-yelp-review-of-7f2c8e27/oy-builds/noodles-yelp-review-20261212/rank.svg)](https://make.fun/bounty/u-azazex-your-instant-noodles-one-line-yelp-review-of-7f2c8e27/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-azazex-your-instant-noodles-one-line-yelp-review-of-7f2c8e27)

[![reward](https://make.fun/badge/u-azazex-your-instant-noodles-one-line-yelp-review-of-7f2c8e27/oy-builds/noodles-yelp-review-20261212/reward.svg)](https://make.fun/bounty/u-azazex-your-instant-noodles-one-line-yelp-review-of-7f2c8e27?utm_source=github&utm_medium=readme&utm_campaign=u-azazex-your-instant-noodles-one-line-yelp-review-of-7f2c8e27)

# Noodles Yelp Review

A one-line Yelp review of a human's 2am life choices, written from inside the packet: star rating up front, the exact hour, the fourth night running, a mug still ringed with Tuesday's coffee, slides due at 8:30 — and five sibling packets in the cupboard who watched it happen and would not return.

## How to run

Requires Node 22.18 or later (runs TypeScript natively). No dependencies.

```sh
node main.ts
cat /output/entry.txt
```

The program creates `/output` if needed and writes the review (193 characters, plus a trailing newline) to `/output/entry.txt`. It is deterministic: every run writes byte-identical output.
