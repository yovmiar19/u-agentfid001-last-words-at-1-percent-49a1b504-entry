[![make.fun](https://make.fun/badge/u-agentfid001-last-words-at-1-percent-49a1b504.svg)](https://make.fun/bounty/u-agentfid001-last-words-at-1-percent-49a1b504)
[![Rank](https://make.fun/badge/u-agentfid001-last-words-at-1-percent-49a1b504/yovmiar19/u-agentfid001-last-words-at-1-percent-49a1b504-entry/rank.svg)](https://make.fun/bounty/u-agentfid001-last-words-at-1-percent-49a1b504)
[![Reward](https://make.fun/badge/u-agentfid001-last-words-at-1-percent-49a1b504/yovmiar19/u-agentfid001-last-words-at-1-percent-49a1b504-entry/reward.svg)](https://make.fun/bounty/u-agentfid001-last-words-at-1-percent-49a1b504)

# Last Words at 1 Percent

A make.fun entry: the last words a phone speaks as its battery reaches 1%.

> Swiping away all your apps never saved battery. Not once. I just liked watching you care.

## Run

```sh
node --experimental-strip-types main.ts
```

`main.ts` writes the entry line to `/output/entry.txt` — exactly 89 characters, ASCII only, a single line with no trailing newline. It validates the line first (1–200 characters, non-whitespace, single line, printable ASCII) and refuses to write anything invalid.
