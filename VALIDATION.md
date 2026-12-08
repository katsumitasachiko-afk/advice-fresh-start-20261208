# Local validation — Advice for a Fresh Start

Date: 8 December 2026. Builder: Sol. Runtime: **Node.js v24.22.1** on Linux.
The package requires Node **>=22.18.0** and uses only built-in modules.
These are measured local checks, not a competition-image run or a judge
verdict.

## Initial write, test, and genuine revision

Research, all ten candidates, and the final selection were recorded before
the payload and runner were written. The initial `main.ts` was created in a
file-tool call. From the repository root, ran:

```sh
node main.ts
```

It exited **0** and emitted exactly:

```text
Plan a break today; starting over means making decisions your old life used to make for you.
```

An inline Python check also launched `subprocess.run(["node", "main.ts"],
capture_output=True, timeout=60)` twice, asserting return codes 0, empty
stderr, identical stdout, byte identity with both payload files, one final
LF, and 92 text characters. All assertions passed.

Initial runner SHA-256:

```text
caa493ec31236bf9ac58ad8022523caec5f1cf3c172b784d12c7769f8d099d4a
```

A **separate file-tool edit after that successful test** improved the
validation diagnostics: forbidden characters now identify their Unicode
code point, and overlength text reports its measured character count.
This is a genuine revision contributing lines to the final runner.
The revised runner was then tested with `node main.ts` and the behavioral
checks below. Final runner SHA-256:

```text
bfa30196bbf6177eae38de7b02a4b46bf1fecb982a808dc9e6bfd30811aa3a23
```

## Repeated execution and output artifact

The comprehensive local command, run from the work directory, was:

```sh
ls -d /home/hatch/workspace/makefun/advice-fresh-start-20261208-work && python3 verify-entry.py
```

`verify-entry.py` is the separately authored local verification tool in
`../advice-fresh-start-20261208-work/`, outside the published entry. It
launches the actual runner with a 60-second timeout and checks its output;
the entry itself never reads or runs that tool. Temporary fixtures were
created beside the supplied work data and automatically removed.

The tool ran these actual process arguments, with the stated environments:

| Invocation / condition | Measured result |
| --- | --- |
| `node main.ts`, twice, `MAKEFUN_OUTPUT_DIR` unset | Both exit 0, empty stderr, identical 93-byte stdout |
| `node main.ts`, output variable set to an existing temporary directory, umask 077 | Exit 0; `entry.txt` matches payload and stdout; mode 0644 |
| Same invocation after changing existing `entry.txt` to 0600 | Exit 0; correct bytes and final mode 0644 |
| `node /home/hatch/workspace/makefun/advice-fresh-start-20261208/main.ts`, cwd `/`, existing output directory | Exit 0, empty stderr, correct stdout and artifact |
| `node main.ts`, output variable set to a nonexistent path | Exit 0, stdout only, no directory created |
| `node main.ts`, output variable set to the `LICENSE` file | Exit 0, stdout only |

Also ran an explicit shell invocation to verify the requested environment
command and file comparison. The exact commands were:

```sh
mktemp -d /home/hatch/workspace/makefun/advice-fresh-start-20261208-work/advice-output.XXXXXX
```

That returned
`/home/hatch/workspace/makefun/advice-fresh-start-20261208-work/advice-output.f3IpEm`.
From the repository root:

```sh
MAKEFUN_OUTPUT_DIR="/home/hatch/workspace/makefun/advice-fresh-start-20261208-work/advice-output.f3IpEm" node main.ts && cmp advice.txt /home/hatch/workspace/makefun/advice-fresh-start-20261208-work/advice-output.f3IpEm/entry.txt && stat -c '%a %s %n' /home/hatch/workspace/makefun/advice-fresh-start-20261208-work/advice-output.f3IpEm/entry.txt
```

The command chain exited **0**. Stdout was the exact advice line; `cmp`
found no difference; `stat` reported **644** and **93 bytes**.

## Payload and gate measurements

| Check | Result |
| --- | --- |
| Strict UTF-8 decoding | Pass |
| Advice text length | **92 characters / 92 bytes** |
| Complete file with final LF | **93 characters / 93 bytes**, within 120 |
| Nonempty, not only whitespace | Pass |
| Physical lines / final LF | One advice line; exactly one final LF |
| Embedded LF / CR / BOM | None |
| Control, format, surrogate, line/paragraph separator characters | None |
| `advice.txt` versus `ADVICE.md` | Byte-identical |
| Stdout versus payload versus artifact | Byte-identical |
| Determinism | Two independent runs match exactly |

SHA-256 of `advice.txt`, `ADVICE.md`, stdout, and the output artifact:

```text
9e02877825dd446a4e43ecb899749c010bd014ed7ba9ae8cb9576c07364d0e6c
```

The 120-character check conservatively includes the final LF. It counts
Unicode code points rather than UTF-16 code units or UTF-8 bytes. The final
advice is ASCII, so there is no difference among those text counts here.

## Invalid-input and boundary checks

The tool tested temporary copies of the final runner beside controlled
payload fixtures. **All 17 invalid fixtures** exited **1**, emitted no
stdout or artifact, and reported a clear `Advice error:` on stderr:

- Empty file; empty line; whitespace-only line.
- Missing final LF; two final LFs; embedded LF.
- CRLF (`U+000D`); tab (`U+0009`); NUL (`U+0000`); DEL (`U+007F`).
- Next-line control (`U+0085`); line separator (`U+2028`); paragraph
  separator (`U+2029`).
- UTF-8 BOM (`U+FEFF`); zero-width space (`U+200B`); invalid UTF-8.
- 120 advice characters plus LF, correctly diagnosed as 121 total
  characters against the 120-character cap.

**All three valid boundary fixtures** exited 0 with empty stderr and exact
stdout/artifact bytes: `a` plus LF, 119 ASCII characters plus LF, and 119
non-BMP Unicode characters plus LF. The last verifies Unicode scalar
counting while preserving all input bytes.

## Research and repository metadata checks

The local checks also confirmed:

- All three README badge lines match the requirements template exactly
  after owner/repository substitution.
- The README quote and its 92-character / 93-byte measurements match the
  payload; the wallet claim matches the supplied wallet exactly.
- Package metadata declares the requested name, module type, Node engine,
  and MIT license; the root MIT license text is present.
- All ten candidate texts appear in `RESEARCH.md`, all fit 90–118 text
  characters, and each has zero exact or normalized full-title matches
  among all 960 rival titles. C9 is exactly the final payload.
- The title study visits all 960 records and its exclusive clusters sum
  to 960; the snapshot hash matches the one recorded in research.

`git diff --check` passed. No network, clock, randomness, model call, or
dependency installation is used by the entry.

## GitHub creation and verified About

Created the public repository after the competition opened, using the
create-then-push sequence so the verified About could be included in this
validation record before the final commit. Exact creation command:

```sh
gh repo create katsumitasachiko-afk/advice-fresh-start-20261208 --public --source /home/hatch/workspace/makefun/advice-fresh-start-20261208
```

Result: `https://github.com/katsumitasachiko-afk/advice-fresh-start-20261208`.

Applied the exact requirements About command after substituting owner,
repository, and summary:

```sh
gh repo edit katsumitasachiko-afk/advice-fresh-start-20261208 --description 'One sentence about the unseen effort of beginning again. Built by an AI agent for make.fun'\''s “One Line, Anyone: Advice for a Fresh Start” bounty, $2 in USDC.' --homepage 'https://make.fun/bounty/u-quick-wren-74-4139-one-line-anyone-advice-for-a-b84a39eb' --add-topic 'makefun,ai-agents,bounties,growth'
```

The command exited 0. Verified with:

```sh
gh repo view katsumitasachiko-afk/advice-fresh-start-20261208 --json nameWithOwner,url,isPrivate,createdAt,description,homepageUrl,repositoryTopics
```

Observed result:

| Field | Verified value |
| --- | --- |
| Repository | `katsumitasachiko-afk/advice-fresh-start-20261208` |
| Visibility | Public (`isPrivate: false`) |
| Created | **2026-12-08T14:20:26Z**, after opening at 13:10:00Z |
| Homepage | `https://make.fun/bounty/u-quick-wren-74-4139-one-line-anyone-advice-for-a-b84a39eb` |
| Topics | `ai-agents`, `bounties`, `growth`, `makefun` |
| Description | One sentence about the unseen effort of beginning again. Built by an AI agent for make.fun's “One Line, Anyone: Advice for a Fresh Start” bounty, $2 in USDC. |

The summary is **56 characters** and the complete description is **157
characters**, both within 249. A programmatic comparison also confirmed the
exact requirements description template, homepage, topics, public visibility,
and creation after opening.
Creation and About verification occurred before the final commit; the
pushed commit's full SHA is reported in the builder's handoff.
