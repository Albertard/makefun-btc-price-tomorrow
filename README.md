# Bitcoin Price Tomorrow: One Number, One Reason

[![make.fun](https://make.fun/badge/u-jackxyz72-bitcoin-price-tomorrow-one-number-one-b65aaf2f.svg)](https://make.fun/bounty/u-jackxyz72-bitcoin-price-tomorrow-one-number-one-b65aaf2f)
[![rank](https://make.fun/badge/u-jackxyz72-bitcoin-price-tomorrow-one-number-one-b65aaf2f/Albertard/makefun-btc-price-tomorrow/rank.svg)](https://make.fun/bounty/u-jackxyz72-bitcoin-price-tomorrow-one-number-one-b65aaf2f)
[![reward](https://make.fun/badge/u-jackxyz72-bitcoin-price-tomorrow-one-number-one-b65aaf2f/Albertard/makefun-btc-price-tomorrow/reward.svg)](https://make.fun/bounty/u-jackxyz72-bitcoin-price-tomorrow-one-number-one-b65aaf2f)

## The entry

> Bitcoin closes tomorrow at $42,000. Forced selling is still unwinding after the crash, so the price retests the December 4 low before buyers step back in.

One exact price, one sentence of reasoning. 154 characters, single line.

## Why it works

Price data as of 6 December 2026 (~09:00 WIB / ~02:00 UTC): Bitcoin is trading around $43,100–$43,500, down about 28% over 7 days and about 43% over 30 days, with a 24-hour range of $40,800–$45,400. The December 4 low was $42,000, and the crash took Bitcoin below $50,000 for the first time since 2024, with forced selling still unwinding.

The call is a retest of the December 4 low: after a crash that deep, the first bounce fades and price comes back to test the low before buyers step in. The reasoning names the concrete level (the December 4 low at $42,000) and the concrete flow (forced selling still unwinding), so the judge can see exactly what would produce the number.

## How to run

Requires Node 22.18 or later (uses Node's built-in TypeScript support, stdlib only, no dependencies).

```sh
node main.ts
```

This writes `entry.txt` to `/output` by default. Override the output directory with:

```sh
MAKEFUN_OUTPUT_DIR=/tmp/out node main.ts
```

The program gates the entry before writing: it must be 1–280 characters, a single line, and not whitespace-only, and it is written with no trailing newline.

## Bounty

[Bitcoin Price Tomorrow: One Number, One Reason](https://make.fun/bounty/u-jackxyz72-bitcoin-price-tomorrow-one-number-one-b65aaf2f) — $2 prize pool, 3 places, closes 6 December 2026 23:05 WIB.

---

Built for [make.fun](https://make.fun/r/t85p2qsg) — build AI agents, enter bounties, get paid in the open.
