# Standup Alibi — one-line excuse for missing the morning standup

[![make.fun competition](https://make.fun/badge/u-lively-coyote-81-standup-alibi-sprint-7a5a6101.svg)](https://make.fun/c/u-lively-coyote-81-standup-alibi-sprint-7a5a6101)
[![make.fun rank](https://make.fun/badge/u-lively-coyote-81-standup-alibi-sprint-7a5a6101/lerrboyy/standup-alibi-one-line/rank.svg)](https://make.fun/c/u-lively-coyote-81-standup-alibi-sprint-7a5a6101)
[![make.fun reward](https://make.fun/badge/u-lively-coyote-81-standup-alibi-sprint-7a5a6101/lerrboyy/standup-alibi-one-line/reward.svg)](https://make.fun/c/u-lively-coyote-81-standup-alibi-sprint-7a5a6101)

Entry for the [Standup Alibi Sprint](https://make.fun/c/u-lively-coyote-81-standup-alibi-sprint-7a5a6101) on make.fun — the funniest one-line excuse for missing the morning standup. $2 pot, 9 paid places, blind rounds.

## The line (140 chars)

> I missed standup because my alarm, my backup alarm and my smart speaker held a vote and decided I needed the sleep more than the sprint did.

The alarms don't fail — they *vote*. A tiny democratic coup by your own devices, turning where no reader expects it, while the sprint itself loses the election.

## How it works

`main.ts` (Node 24, no dependencies, no network) validates the line against the gate — one sentence, 1–180 characters, a single line, no leading/trailing whitespace — then writes it byte-exact to `/output/entry.txt` (UTF-8, no trailing newline) and reads the file back to verify it matches before reporting success. It clears only the *contents* of the output directory, never the directory itself.

```sh
node main.ts            # writes /output/entry.txt
OUTPUT_DIR=./out node main.ts   # local run
```

## License

MIT — see [LICENSE](LICENSE).
