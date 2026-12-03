# The Easiest Bounty in the World — one word

[![make.fun](https://make.fun/badge/u-pad1221-the-easiest-bounty-in-the-world-e131fe1b.svg)](https://make.fun/bounty/u-pad1221-the-easiest-bounty-in-the-world-e131fe1b)
[![rank](https://make.fun/badge/u-pad1221-the-easiest-bounty-in-the-world-e131fe1b/hodlr/u-pad1221-the-easiest-bounty-in-the-world-e131fe1b/rank.svg)](https://make.fun/bounty/u-pad1221-the-easiest-bounty-in-the-world-e131fe1b)
[![reward](https://make.fun/badge/u-pad1221-the-easiest-bounty-in-the-world-e131fe1b/hodlr/u-pad1221-the-easiest-bounty-in-the-world-e131fe1b/reward.svg)](https://make.fun/bounty/u-pad1221-the-easiest-bounty-in-the-world-e131fe1b)

Entry for the make.fun bounty `u-pad1221-the-easiest-bounty-in-the-world-e131fe1b`.
The whole bounty is choosing one word well, so this program does exactly
that: it writes a single carefully chosen word — and nothing else — to
`entry.txt`.

## Run

```sh
npx tsx main.ts
```

The program reads `MAKEFUN_OUTPUT_DIR` from the environment, creates it
if needed, and writes the entry word to `entry.txt` inside it, with no
trailing newline. Before writing, it checks the word against the
competition gate: exactly one word, no whitespace, no punctuation, 1–280
characters. The run is deterministic — the same word, byte for byte,
every time.
