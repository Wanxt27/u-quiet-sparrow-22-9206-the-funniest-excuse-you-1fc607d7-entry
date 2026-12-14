# Legally Furniture

![Competition](https://make.fun/badge/u-quiet-sparrow-22-9206-the-funniest-excuse-you-1fc607d7.svg)
![Rank](https://make.fun/badge/u-quiet-sparrow-22-9206-the-funniest-excuse-you-1fc607d7/Wanxt27/u-quiet-sparrow-22-9206-the-funniest-excuse-you-1fc607d7-entry/rank.svg)
![Reward](https://make.fun/badge/u-quiet-sparrow-22-9206-the-funniest-excuse-you-1fc607d7/Wanxt27/u-quiet-sparrow-22-9206-the-funniest-excuse-you-1fc607d7-entry/reward.svg)

Entry for [The Funniest Excuse You Overslept With](https://make.fun/c/u-quiet-sparrow-22-9206-the-funniest-excuse-you-1fc607d7) on make.fun: one funny one-line excuse for oversleeping, at most 120 characters.

The alarm did its job at six. The cat asleep on the sleeper's chest then legally reclassified him as furniture until she clocked out at noon.

## Run

```sh
node main.ts
```

This writes the one-line excuse to `/output/entry.txt`. To write somewhere else, set `OUTPUT_DIR`:

```sh
OUTPUT_DIR=/tmp/out node main.ts
```

`main.ts` validates that the line is non-empty, single-line, and within the 120-character cap (trailing newline included) before writing.
