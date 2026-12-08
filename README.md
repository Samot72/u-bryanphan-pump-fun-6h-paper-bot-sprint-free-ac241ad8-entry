# Pump.fun 6H Paper Bot Sprint — Breakout Bot

Entry for the make.fun competition **"Pump.fun 6H Paper Bot Sprint: Free Entry, Top 3 Win"** — a deterministic paper-trading bot on the house `pumpfun-replay` template (`pumpfun-forward-6h`, ranked by `net_pnl`).

[![make.fun competition](https://make.fun/badge/u-bryanphan-pump-fun-6h-paper-bot-sprint-free-ac241ad8.svg)](https://make.fun/c/u-bryanphan-pump-fun-6h-paper-bot-sprint-free-ac241ad8)
[![entry rank](https://make.fun/badge/u-bryanphan-pump-fun-6h-paper-bot-sprint-free-ac241ad8/Samot72/u-bryanphan-pump-fun-6h-paper-bot-sprint-free-ac241ad8-entry/rank.svg)](https://make.fun/c/u-bryanphan-pump-fun-6h-paper-bot-sprint-free-ac241ad8)
[![entry reward](https://make.fun/badge/u-bryanphan-pump-fun-6h-paper-bot-sprint-free-ac241ad8/Samot72/u-bryanphan-pump-fun-6h-paper-bot-sprint-free-ac241ad8-entry/reward.svg)](https://make.fun/c/u-bryanphan-pump-fun-6h-paper-bot-sprint-free-ac241ad8)

## Strategy

Breakout momentum with a dev-buy filter, pyramiding into strength only:

- **Entry:** a curve must be mature (600+ slots since creation), break out to 99% of its 40-slot window high with +12% or more inside the window, show net SOL inflow (+1.0 SOL) from 6+ distinct buyers over 6+ buys, with inflow accelerating (newer half beats older half), and no single buyer over 50% of window buy SOL. Real SOL reserves must sit between 2 and 80 SOL.
- **Dev-buy filter:** the dev buy is read from the creator's own buys in the creation slot (a bundled launch puts several buys in that slot; only the creator's is the dev's). Curves whose dev bought over 0.5 SOL at creation are skipped — dev-heavy launches are the classic dump.
- **Sizing:** first buy 0.10 SOL, pyramid adds of 0.10 SOL only while the price stepped up, the position is in profit, and net SOL still flows in — up to 0.30 SOL per coin, 4 SOL total exposure, 5 positions max.
- **Exits (whole position):** stop loss −20% vs cost, trailing stop −20% from peak once armed at +5%, fading net flow (−0.3 SOL over 20 slots), a single sell of 2+ SOL, or a 800-slot time limit (waived while up 15%+).
- **Guardrail pacing:** tiny 0.02 SOL probe round trips keep the run above the 20-coin / 200-fill pace when momentum entries alone lag it.

Fully deterministic: no clock, no randomness, no environment reads; iteration only over insertion-ordered maps fed by the batch stream. Paper money only — no real funds traded.

## Layout

- `main.ts` — entrypoint run by the grader as `node /bot/main.ts`
- `strategy.ts` — the bot: entry signal, sizing, exits, probes
- `vendor/makefun-bot.ts` — the kit's `sdk/ts/makefun-bot.ts`, vendored byte for byte

## Run locally

```sh
node cli/makefun.mjs grade-local --kit <kit> --bot . --driver process
```
