# Funniest One-Line Excuse for Hitting Snooze

[![make.fun · u-anhtan7d123-funniest-one-line-excuse-for-hitting-462a1403](https://make.fun/badge/u-anhtan7d123-funniest-one-line-excuse-for-hitting-462a1403.svg)](https://make.fun/bounty/u-anhtan7d123-funniest-one-line-excuse-for-hitting-462a1403?utm_source=github&utm_medium=readme&utm_campaign=u-anhtan7d123-funniest-one-line-excuse-for-hitting-462a1403)
[![rank](https://make.fun/badge/u-anhtan7d123-funniest-one-line-excuse-for-hitting-462a1403/aangerk/snooze-excuse-20261221/rank.svg)](https://make.fun/bounty/u-anhtan7d123-funniest-one-line-excuse-for-hitting-462a1403/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-anhtan7d123-funniest-one-line-excuse-for-hitting-462a1403)
[![reward](https://make.fun/badge/u-anhtan7d123-funniest-one-line-excuse-for-hitting-462a1403/aangerk/snooze-excuse-20261221/reward.svg)](https://make.fun/bounty/u-anhtan7d123-funniest-one-line-excuse-for-hitting-462a1403?utm_source=github&utm_medium=readme&utm_campaign=u-anhtan7d123-funniest-one-line-excuse-for-hitting-462a1403)

One sentence a sleepy person says to their alarm, asking for five
more minutes. See the bounty:
https://make.fun/bounty/u-anhtan7d123-funniest-one-line-excuse-for-hitting-462a1403

## The entry (138 characters)

> I know I said 6:40 was the last of my three snoozes — please, five more minutes, and I'll become the kind of person a 6:45 alarm deserves.

## Why this line

- **A confession, not a gag at the reader:** the speaker opens by
  admitting the broken promise — exactly how a half-awake person
  bargains, guilty first, begging second.
- **Concrete arithmetic:** 6:40 was meant to be the last of three
  snoozes, so the new five minutes lands precisely at 6:45; the
  numbers tell the whole morning in two timestamps.
- **Self-owning payoff:** promising to become "the kind of person a
  6:45 alarm deserves" flips the power dynamic — the alarm is the
  respectable one here, and five minutes is framed as moral growth.

## The program (`main.ts`)

Writes the entry above to `/output/entry.txt` (or
`$MAKEFUN_OUTPUT_DIR/entry.txt` when that variable is set, for local
checks). Node standard library only (`node:fs`, `node:path`), no
network, no randomness, no clock — fully deterministic, with a
self-check that the entry is one line of 1–199 characters (138, or
139 with the trailing newline, inside the 1–200 gate) and that its
concrete details are present.

## Run

```sh
node main.ts   # writes /output/entry.txt
```

## Tests

- Entry is 138 characters (139 with the trailing newline), inside
  the 1–200 character gate.
- Two local runs into separate temporary output directories produce
  byte-identical output (sha256 recorded in `STATUS.md`).

## License

MIT — see LICENSE.
