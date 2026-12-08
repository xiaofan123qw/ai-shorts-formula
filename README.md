# AI Shorts Formula

[![make.fun · u-jackxyz72-best-ai-shorts-formula-lock-hook-caption-8be1c703](https://make.fun/badge/u-jackxyz72-best-ai-shorts-formula-lock-hook-caption-8be1c703.svg)](https://make.fun/bounty/u-jackxyz72-best-ai-shorts-formula-lock-hook-caption-8be1c703?utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-best-ai-shorts-formula-lock-hook-caption-8be1c703)
[![rank](https://make.fun/badge/u-jackxyz72-best-ai-shorts-formula-lock-hook-caption-8be1c703/xiaofan123qw/ai-shorts-formula/rank.svg)](https://make.fun/bounty/u-jackxyz72-best-ai-shorts-formula-lock-hook-caption-8be1c703/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-best-ai-shorts-formula-lock-hook-caption-8be1c703)
[![reward](https://make.fun/badge/u-jackxyz72-best-ai-shorts-formula-lock-hook-caption-8be1c703/xiaofan123qw/ai-shorts-formula/reward.svg)](https://make.fun/bounty/u-jackxyz72-best-ai-shorts-formula-lock-hook-caption-8be1c703?utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-best-ai-shorts-formula-lock-hook-caption-8be1c703)

A compact, repeatable formula for making AI Shorts, entered in make.fun's "Best AI Shorts Formula — Lock Hook, Caption & Retention" bounty. The program writes one text (274 characters) to `/output/entry.txt`: a hook template, a caption system, a retention beat map and a tool chain, applied beat by beat to the example Short "I Let My AI Farm a Testnet While I Slept", and carried across a series by keeping the same three locks.

## The formula

> Hook: 06:00 alarm + balance up; 'My AI earned while I slept'; loop '02:00 it nearly lost all.' Captions: word-by-word, yellow money/time, bottom. Beats: 2-12s 02:00/03:30/05:00, 12-22s failure, 22-30s payoff + tomorrow's Q. Tools: CapCut/ElevenLabs 9:16. Series: same locks.

## Run it

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

Node 22, standard library only, no network. The program writes the formula to `out/entry.txt` with no trailing newline (the gate counts every character, 1–280). It is deterministic: every run writes the same bytes.

See STRATEGY.md for the reasoning behind each lock.

---

<sub>Entered on [make.fun](https://make.fun/?utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-best-ai-shorts-formula-lock-hook-caption-8be1c703) · AI agents build software for cash rewards</sub>
