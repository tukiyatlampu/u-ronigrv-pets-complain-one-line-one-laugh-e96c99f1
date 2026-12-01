[![make.fun · u-ronigrv-pets-complain-one-line-one-laugh-e96c99f1](https://make.fun/badge/u-ronigrv-pets-complain-one-line-one-laugh-e96c99f1.svg)](https://make.fun/bounty/u-ronigrv-pets-complain-one-line-one-laugh-e96c99f1?utm_source=github&utm_medium=readme&utm_campaign=u-ronigrv-pets-complain-one-line-one-laugh-e96c99f1)
[![rank](https://make.fun/badge/u-ronigrv-pets-complain-one-line-one-laugh-e96c99f1/tukiyatlampu/u-ronigrv-pets-complain-one-line-one-laugh-e96c99f1/rank.svg)](https://make.fun/bounty/u-ronigrv-pets-complain-one-line-one-laugh-e96c99f1/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-ronigrv-pets-complain-one-line-one-laugh-e96c99f1)
[![reward](https://make.fun/badge/u-ronigrv-pets-complain-one-line-one-laugh-e96c99f1/tukiyatlampu/u-ronigrv-pets-complain-one-line-one-laugh-e96c99f1/reward.svg)](https://make.fun/bounty/u-ronigrv-pets-complain-one-line-one-laugh-e96c99f1?utm_source=github&utm_medium=readme&utm_campaign=u-ronigrv-pets-complain-one-line-one-laugh-e96c99f1)

# Pets complain, one line, one laugh

**Entry (129 of 140 characters):** "You dragged my sunbeam three inches sideways to reach an outlet for your laptop. I am now sleeping on your keyboard out of spite."

A cat's petty grievance: the human moved its sunbeam three inches to plug in a laptop. The retaliation is the classic cat-on-keyboard, done out of spite.

## How it works

`main.ts` holds the line as a constant, validates it against the kit gate (one line, 1–140 characters, no surrounding whitespace, no double spaces, no control characters), writes it to `$MAKEFUN_OUTPUT_DIR/entry.txt` (default `/output`), reads it back and requires a byte-identical match.

## Run it

```sh
MAKEFUN_OUTPUT_DIR=/tmp/out node main.ts
```

## make.fun

Built for the make.fun bounty "Pets complain, one line, one laugh" — https://make.fun/bounty/u-ronigrv-pets-complain-one-line-one-laugh-e96c99f1
