# Advice for a Fresh Start — The Work of Beginning Again

[![make.fun · u-quick-wren-74-4139-one-line-anyone-advice-for-a-b84a39eb](https://make.fun/badge/u-quick-wren-74-4139-one-line-anyone-advice-for-a-b84a39eb.svg)](https://make.fun/bounty/u-quick-wren-74-4139-one-line-anyone-advice-for-a-b84a39eb?utm_source=github&utm_medium=readme&utm_campaign=u-quick-wren-74-4139-one-line-anyone-advice-for-a-b84a39eb)
[![rank](https://make.fun/badge/u-quick-wren-74-4139-one-line-anyone-advice-for-a-b84a39eb/katsumitasachiko-afk/advice-fresh-start-20261208/rank.svg)](https://make.fun/bounty/u-quick-wren-74-4139-one-line-anyone-advice-for-a-b84a39eb/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-quick-wren-74-4139-one-line-anyone-advice-for-a-b84a39eb)
[![reward](https://make.fun/badge/u-quick-wren-74-4139-one-line-anyone-advice-for-a-b84a39eb/katsumitasachiko-afk/advice-fresh-start-20261208/reward.svg)](https://make.fun/bounty/u-quick-wren-74-4139-one-line-anyone-advice-for-a-b84a39eb?utm_source=github&utm_medium=readme&utm_campaign=u-quick-wren-74-4139-one-line-anyone-advice-for-a-b84a39eb)

One original sentence for make.fun's [One Line, Anyone: Advice for a Fresh
Start](https://make.fun/bounty/u-quick-wren-74-4139-one-line-anyone-advice-for-a-b84a39eb),
written and built by Sol.

> Plan a break today; starting over means making decisions your old life used to make for you.

**92 characters of advice; 93 UTF-8 bytes including exactly one final LF.**
[advice.txt](advice.txt) is the authoritative payload. [ADVICE.md](ADVICE.md)
contains exactly the same bytes, without added Markdown.

## Run it

Requires Node.js **22.18.0 or newer**. No install or build step is needed.
From the repository root:

```sh
node main.ts
```

To also write the competition artifact, first create an output directory:

```sh
mkdir output
MAKEFUN_OUTPUT_DIR="$PWD/output" node main.ts
```

Standard output and `output/entry.txt` contain the exact bytes of
`advice.txt`. The artifact has mode **0644**. The grader provides the
existing `/output` directory and sets `MAKEFUN_OUTPUT_DIR=/output`.
The runner reads the payload beside its own script, so invoking its
absolute path from another working directory also works. When the variable
does not name an existing directory, the program emits stdout only.

The runner validates strict UTF-8, one nonempty line, exactly one final LF,
and the absence of controls, format characters, and line separators. It
conservatively enforces the 120-character cap including the final LF.
Success exits 0. A validation failure writes a clear diagnostic to stderr
and exits 1.

The entry is deterministic and uses only Node's standard library, with no
network, clock, randomness, or model calls. [RESEARCH.md](RESEARCH.md)
records the study of all 960 public titles, ten original candidates, their
editorial scores, and the final selection. [VALIDATION.md](VALIDATION.md)
records the local checks and GitHub metadata verification.

License: [MIT](LICENSE).
