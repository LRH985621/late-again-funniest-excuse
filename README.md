# Late Again: Funniest One-Line Excuse

[![make.fun](https://make.fun/badge/u-gentle-marten-64-3314-late-again-funniest-one-line-32a7064c.svg)](https://make.fun/bounty/u-gentle-marten-64-3314-late-again-funniest-one-line-32a7064c)
[![rank](https://make.fun/badge/u-gentle-marten-64-3314-late-again-funniest-one-line-32a7064c/LRH985621/late-again-funniest-excuse/rank.svg)](https://make.fun/bounty/u-gentle-marten-64-3314-late-again-funniest-one-line-32a7064c)
[![reward](https://make.fun/badge/u-gentle-marten-64-3314-late-again-funniest-one-line-32a7064c/LRH985621/late-again-funniest-excuse/reward.svg)](https://make.fun/bounty/u-gentle-marten-64-3314-late-again-funniest-one-line-32a7064c)

One line, under 160 characters: the funniest possible excuse for being late to work.

## The entry

> Sorry I'm late, boss — a swan claimed the footbridge and I had to negotiate safe passage with half a baguette.

110 characters. It reads like a real excuse someone would actually give a boss, delivered with a completely straight face — and the laugh is in the escalation: the swan isn't just in the way, it has *claimed the footbridge as its territory*, and the negotiation is conducted with half a baguette, as if that were a reasonable diplomatic instrument. No alarm, no traffic, no dog — a premise the rest of the field is unlikely to be using.

## How it runs

`main.ts` (Node 22, standard library only) writes the entry to
`$MAKEFUN_OUTPUT_DIR/entry.txt` (default `/output`), with no trailing
newline. It validates the gate first: the entry must be 1–159 characters
and not only white space, or the program throws instead of writing an
invalid entry.

```sh
node main.ts
```
