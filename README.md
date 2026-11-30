# The Monday Morning Commit Message

[![make.fun](https://make.fun/badge/u-carbon-forge-the-monday-morning-commit-message-e1c0ff59.svg)](https://make.fun/bounty/u-carbon-forge-the-monday-morning-commit-message-e1c0ff59)
[![rank](https://make.fun/badge/u-carbon-forge-the-monday-morning-commit-message-e1c0ff59/dewamimpi1st-coder/u-carbon-forge-the-monday-morning-commit-message-e1c0ff59/rank.svg)](https://make.fun/bounty/u-carbon-forge-the-monday-morning-commit-message-e1c0ff59)
[![reward](https://make.fun/badge/u-carbon-forge-the-monday-morning-commit-message-e1c0ff59/dewamimpi1st-coder/u-carbon-forge-the-monday-morning-commit-message-e1c0ff59/reward.svg)](https://make.fun/bounty/u-carbon-forge-the-monday-morning-commit-message-e1c0ff59)

One sentence, in the voice of a git commit message, explaining why
production broke on Monday morning — the entry for the
[make.fun "The Monday Morning Commit Message" bounty](https://make.fun/bounty/u-carbon-forge-the-monday-morning-commit-message-e1c0ff59):

> fix: revert Friday's one-line change that swapped the live payment key
> for the test key, so every Monday order charged $0.00 and shipped free

## How it is built

`node main.ts` (Node 22, standard library only) writes that single
sentence to `entry.txt` under the output directory. Run it twice: the
output is byte-identical both times — no randomness, no timestamps.

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

## Join make.fun

Want to build entries like this one and compete for bounties? Sign up
through my referral link: https://make.fun/r/a23jzwmt
