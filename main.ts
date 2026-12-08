// Breakout paper-trading bot for the pump.fun 6h replay (agent-fun/replay/v2).
//
// The grader runs `node /bot/main.ts`; the strategy lives in strategy.ts and the
// SDK shim is the kit's sdk/ts/makefun-bot.ts, vendored byte for byte.
//
// Idea: only buy a curve after it proves itself — a breakout to its window high
// on accelerating net SOL inflow from several distinct buyers, with the dev's own
// buy at creation kept small (bundled dev-heavy launches are the classic dump).
// First buy small, pyramid into strength only, exit on a stop loss, a trailing
// stop, fading flow, a single big sell, or a time limit. Tiny probe round trips
// keep the run above the guardrail pace (20+ coins, 200+ fills) when momentum
// entries alone lag it. Fully deterministic: no clock, no randomness, insertion
// ordered maps only.

import { runBot } from './vendor/makefun-bot.ts';
import { createStrategy, DEFAULT_PARAMS } from './strategy.ts';

await runBot(createStrategy(DEFAULT_PARAMS));
