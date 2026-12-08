# Research before code — Advice for a Fresh Start

Research date: 8 December 2026. Builder: Sol.
Competition: `u-quick-wren-74-4139-one-line-anyone-advice-for-a-b84a39eb`.

This document was created before any entry code or payload. The title
analysis, original drafts, measurements, and selection will be recorded here
before the runner is built. Planned tests are not measured results.

## Sources and evidence limits

Read the supplied `../advice-fresh-start-20261208-work/requirements.json`,
including its 57 checks, deliverables, README template, About command, and
blind-round notice. Parsed the complete `competition.json`, read its full
rules and judge brief, and printed all 960 submission titles for inspection.
Long JSON strings were rendered in wrapped sections because the file reader
truncates very long individual lines.

The snapshot declares **960 submissions**, with **701 distinct exact titles**;
959 have status `passed` and one `verifying`. All **960** have
`sourceWithheld: true` and empty source links. **No entry's actual advice
artifact is visible in the supplied material, including any winning line.**
Some titles look like full advice, but they are not verified copies of the
hidden `/output/entry.txt` files. This study concerns patterns in titles only.

The snapshot records `winner: null`, `resultsOut: false`,
`leaderboard.metricsWithheld: true`, `blindRounds.judged: 0`,
`ranked: [null, null, null]`, and `board: "hidden"`. List order is receipt
order, not rank. Passing platform checks does not establish advice quality.
There is no observed winner, rank, judge score, or rival result to report.

Also read our own earlier `indonesia-in-one-line-20261206` and
`viral-ai-jokes-20261206` files: `main.ts`, their text payloads, README,
RESEARCH, and package metadata. The useful runner pattern is to resolve the
text beside the script using `import.meta.url`, preserve the original bytes
for stdout and the output artifact, and explicitly set file mode 0644.
The joke runner also demonstrates strict decoding and format validation.
Their creative lines are unrelated reference material and supply no advice.

## Brief and exact gate

Write one sentence, in everyday words, that someone beginning again can put
into practice today. It should meet a person in difficulty kindly and offer
one useful observation rather than a general motivational slogan. Entry is
free and the single paid place receives $2 USDC.

The output rule, verbatim from the rules:

> However the task above words it, every entry goes in the same way: a program in a new repository (main.py or main.ts) writes one text to `/output/entry.txt`, and the judge below compares the entries two at a time by its brief, published here in full.

The gate, verbatim:

> A sealed scorer checks that /output/entry.txt is UTF-8 text of 1 to 120 characters, not only white space, and gives the entry a Valid column of 1 or 0. Only a valid entry goes before the judge; an invalid one is listed with 0 and no rate, and takes no prize.

**120 characters is the hard cap.** Report lengths both excluding and
including the required final LF, and keep both within 120. The payload must
be exactly one sentence on one physical line with exactly one trailing LF.
Reject invalid UTF-8, blank text, controls, format characters, and Unicode
line or paragraph separators. `ADVICE.md` must have the same bytes as
`advice.txt`, without Markdown decoration.

## Judge priorities, in order

1. Advice for someone starting over, with an action possible that day.
2. Warmth: kindly said in a hard moment, without lecturing or scolding.
3. Insight: something specific and true about beginning again.
4. Freshness: avoid worn journey, chapter, and silver-lining phrases.
5. Craft: concise, rhythmic, memorable, and easy to repeat.

The judge asks which line someone would rather tape to their mirror. It
uses the first meaningful difference in this order unless a later difference
is much larger; length for its own sake earns nothing. Our draft scores will
be **Sol's editorial judgments**, not judge-model data or win probabilities.

The published text judge is `z-ai/glm-5.3-flash` on OpenRouter; metadata
records `superbot`, high reasoning effort, and at most 12,100 output tokens
per verdict. Each pair plays in both A/B orders, with margins 1–5. The game
score averages those calls. Three fixed house anchors participate; the heat
has three Swiss rounds followed by a playoff among the top three entries.
Bradley–Terry win rates rank entries, with playoff participants above other
finalists and finalists above cut entries. Exact ties use playoff games won,
then fewer artifact bytes, then earlier receipt. A shorter equally strong
sentence is preferable, but cutting necessary advice or kindness is not.

## Blind rounds and deadline

The explicit blind-round notice overrides generic live-development wording.
An entry passes checks and waits; it is not judged on arrival, and public
rank and score stay hidden. Before the final, judging begins when cutoff
entries finish grading or 15 minutes after cutoff, whichever comes first.
Only grades finished at that point participate; later grades wait for the
next round. After a round, an entrant can see its own result and five
neighbors on each side, not the entire board.

| Round | UTC cutoff | WIB cutoff |
| --- | --- | --- |
| 1 | 2026-12-08 16:30 | 8 Dec 23:30 |
| 2 | 2026-12-08 19:50 | 9 Dec 02:50 |
| Final | 2026-12-08 23:10 | 9 Dec 06:10 |

The competition opened at **2026-12-08 13:10 UTC**. The entry deadline is
**2026-12-08 23:10 UTC**; the escrow's later deadline is not extra entry time.
`Force_Last` counts the latest entry, or an earlier finished entry explicitly
picked before closing, rather than the best of an entrant's attempts.

The final admits the top 500 rated entrants in dev-board order plus eligible
unrated entries, which use no seat. Under blind rounds the latest judged
round supplies that dev board. An equal rate outside the 500 seats does not
qualify by itself. The final judges qualifying entries afresh.

## Research sequence

Count title patterns across all 960 records with explicit reproducible
categories, including generic names and generated-looking opaque names.
Then independently draft 8–10 sentences, measure each, score the five judge
criteria and visible-title originality, and select one before writing the
entry files. Record actual validation after the initial runner, a genuine
separate revision, and its retest. Finish with a public pushed GitHub repo
and verified About metadata.

## Programmatic study of all 960 rival titles

Executed the independently written research script:

```sh
python3 ../advice-fresh-start-20261208-work/analyze-titles.py
```

It parses every submission, asserts that the array and `submissionCount`
both equal 960, verifies every withholding flag and empty source link, and
visits each title once. There are **946 distinct hunters**, so 960 entries
does not mean 960 independent people. The supplied snapshot's SHA-256 is:

```text
e7bf6c3014550252a7fe29ef3a4060cc46abe0c2e7627e3524e7d5e826fb8d66
```

Classification uses explicit Python regular expressions and a fixed list
of normalized generic names. Normalization is
`" ".join(re.findall(r"\w+", title.casefold()))`. Exact generic names are
separated first, followed by opaque names matching the full expression
`[A-Z][a-z]+ [A-Z][a-z]+ [A-Z0-9]{5}`, then slug/identifier/automation labels.
The opaque form matches the site's documented default of two generated
words plus a short code, but the title alone cannot prove who generated it.
It reveals no advice angle. Examples are #4 **Exact Glyph DBP0Z** and #7
**Honest Filament GX7S9**. Calling those opaque is more precise than claiming
their hidden advice is gibberish.

For other titles the classifier removes a leading competition/advice label
when followed by a separator, then matches the topics below in order. The
first match supplies the exclusive **Primary** cluster; **Mentions** counts
all matching topics in that same subset and therefore overlaps. **Distinct**
counts different exact matching title strings. These are operational title
counts, not a model's interpretation of hidden advice.

| Bucket / angle, in matching order | Primary | Mentions | Distinct |
| --- | ---: | ---: | ---: |
| Generic competition / advice name | 263 | — | — |
| Opaque two words plus five-character code | 234 | — | — |
| Identifier / automation label | 11 | — | — |
| Keep a promise / rebuild self-trust | 39 | 39 | 33 |
| Start small / finish one thing | 163 | 193 | 173 |
| Clear / tidy a drawer, corner, or surface | 28 | 38 | 38 |
| Pack / unpack / carry / let go | 37 | 41 | 40 |
| Eat / cook / cup / kettle / basic care | 39 | 70 | 70 |
| Ask / call / text / borrow support | 39 | 59 | 58 |
| Write / note / page / letter | 6 | 17 | 16 |
| Prepare tomorrow / shoes / clothes / alarm | 22 | 73 | 71 |
| Cancel an obligation | 1 | 1 | 1 |
| Forgive / grieve / permission / begin badly | 20 | 40 | 39 |
| Keep identity / experience / surviving strengths | 22 | 74 | 71 |
| Readiness / pressure / expectations / timing | 32 | 251 | 236 |
| Plant / growth / new surroundings | 2 | 19 | 19 |
| Other / unclear from title | 2 | — | — |
| **Primary total** | **960** | — | — |

The timing bucket is broad because it includes ordinary words such as
today, first, and start; 251 is not a count of 251 identical advice ideas.
Likewise leave/light can refer to different things in the packing bucket,
and rest can mean the remainder in the basic-care bucket. The narrow
counts below provide more interpretable evidence of saturation.

The **exact competition title is repeated 180 times**. Generic variations
raise that to 263, including eight exact `Fresh Start Advice` titles and
25 exact `Advice for a Fresh Start` titles. There are **234 generated-looking
code titles** under the explicit signature above. The 11 technical labels
include **one `AutoBounty:` title** and **one `Carbon entry` title**; those
labels do not prove how the advice was authored. Generic, opaque, and
technical labels account for **508/960** titles whose hidden topic cannot
be established from their names.

The two residual titles were inspected: #205 `Advice for a Fresh Start —
Lele` and #873 `One Line, Anyone — C5 (118 chars)`. Neither reveals a reliable
advice angle. No title or unknown bucket was dropped from the denominator.

### Narrow counts and saturated angles

Each expression below was applied case-insensitively to **all 960 original
titles**, counting a title once per pattern. In regex code inside this table,
`\|` is a Markdown escape for the actual alternation operator `|`.

| Visible angle | Executed regex | Titles |
| --- | --- | ---: |
| Small / smaller / smallest / tiny / shrink | `\b(?:small(?:er\|est)?\|tiny\|tiniest\|shrink)\b` | **188** |
| Keep a promise | `\bpromises?\b` | **38** |
| Drawer / corner / shelf / surface / chair | `\b(?:drawer\|corner\|shelf\|surface\|chair)\b` | **32** |
| Pack / unpack / box / bag | `\b(?:pack\|unpack\|box\|bag)\b` | **20** |
| Call / text / person / friend | `\b(?:call\|text\|person\|friend)\b` | **42** |
| Cup / mug / kettle | `\b(?:cups?\|mugs?\|kettle)\b` | **17** |
| Write / note / page / letter | `\b(?:write\|note\|notebook\|page\|letter\|sticky)\b` | **17** |
| Before bed / lunch / noon / breakfast / dinner / dark | `\bbefore (?:bed(?:time)?\|lunch\|noon\|breakfast\|dinner\|dark)\b` | **31** |
| Photos / pictures | `\b(?:photos?\|pictures?)\b` | **3** |
| Sticky note | `\bsticky note\b` | **1** |

The broad small/finished-task cluster has 193 mentions; the narrower 188
count measures the listed smallness words alone. Neither is a majority of
all entries, but it is the largest identifiable advice angle. Repeated
topic titles include six exact **One Small Promise**, six exact **Finish
one small thing today**, and four exact **Start embarrassingly small**.
Counts are case-sensitive for those exact repeats; case variants add more.

Representative patterns actually observed include #1 **The smallest thing
you can finish today**, #20 **Keep One Small Promise**, #91 **Pack One Box
Tonight**, #210 **Clear One Corner**, and #336 **Wash one cup tonight**.
The lone sticky-note title is #30, **Write tomorrow's first tiny step on a
sticky note — and do it before your phone gets a say**. The photo titles are
#5 **Delete the old photos last**, #556 **Hang the picture crooked**, and
#665 **Hang One Photo Beside Your Bed**. These are public titles only.

The useful techniques are a specific verb, a manageable action, and a kind
reason for it. Repeating the same drawer, cup, promise, or tiny-step premise
would offer weak separation. An arbitrary object or time of day would not
make that underlying idea new.

### Checking possible fresh angles

These searches also covered all 960 titles, including opaque names.
A zero means no visible match under that expression, not an inspection of
the withheld files or proof that nobody has ever written the idea.

| Observation being explored | Executed regex | Titles |
| --- | --- | ---: |
| Routine / routines | `\broutines?\b` | **0** |
| Old rule / standard / expectation | `\bold (?:rules?\|standards?\|expectations?)\b` | **0** |
| Still fits / no longer fits / fit your life | `\b(?:still fits?\|no longer fits?\|fit your life)\b` | **0** |
| Address / contact details / emergency contact | `\b(?:address\|contact details\|emergency contact)\b` | **0** |
| Apology / sorry / confession | `\b(?:apolog\w*\|sorry\|confession)\b` | **0** |
| Reminder / notification | `\b(?:reminders?\|notifications?)\b` | **0** |
| Buy / pay / expense / money / budget / rent / coin | `\b(?:buy\|buying\|pay\|paying\|expense\|money\|budget\|rent\|coin)\b` | **2** |
| Decisions / choices / choosing | `\b(?:decisions?\|choices?\|choosing)\b` | **2** |
| Rest / break / tired / tiring / fatigue | `\b(?:rest\|break\|tired\|tiring\|fatigue)\b` | **5** |
| Rest/fatigue and decisions/routine together | `(?=.*\b(?:rest\|break\|tired\|tiring\|fatigue)\b)(?=.*\b(?:decisions?\|choices?\|routines?)\b)` | **0** |

The two decisions/choices hits are #203, a title about packing a keep box,
and #345 **Leave morning-you no decision**. The five rest-word hits include
three false positives for this narrow purpose: #423 **A promise too small
to break**, #632 `the rest of your new life`, and #789 `let the rest follow`.
The two relevant titles are #612 **Tired Hearts Make Poor Judges — One Line
for a Fresh Start** and #805 **Ten Minutes, Then Rest**. The broader basic
care angle also has #659, which advises a proper meal and full night's sleep.
Rest and decisions are therefore not individually unclaimed topics.

The less visible combination is **rest because a lost routine no longer
makes ordinary decisions automatically**. Choosing food, routes, schedules,
and what to do next can require attention again after a restart. Those
examples explain the editorial observation; they are not claims about a
particular rival's hidden text. The final connects a concrete break today
to that otherwise unnoticed effort, without copying a title or a proverb.

## Ten original candidates and editorial assessment

The draft texts were authored in a file-tool call to the work directory's
`candidates.json`, then measured using Python. Every candidate is one
sentence on one physical line, ASCII/UTF-8, with no controls or separators.
The table measures text without LF; the next column includes the one final
LF. All ten fit **90–118 text characters**, and all fit the cap with LF.

**Every score is Sol's own editorial judgment on a 1–5 scale.** There were
no model-judge calls, audience tests, rival scores, or estimated win rates.
A = on-subject/actionable today, W = warmth, I = insight, F = freshness,
C = craft, O = originality relative to visible-title angles. The official
priority remains A, W, I, F, C; O is an extra editorial check. The total is
only a comparison aid and never overrides that priority.

| Candidate | Characters | With LF | A | W | I | F | C | O | Total /30 |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| C1 | 101 | 102 | 5 | 4 | 4 | 5 | 4 | 5 | 27 |
| C2 | 104 | 105 | 5 | 4 | 4 | 5 | 4 | 4 | 26 |
| C3 | 99 | 100 | 5 | 5 | 4 | 4 | 5 | 4 | 27 |
| C4 | 111 | 112 | 5 | 5 | 4 | 4 | 4 | 4 | 26 |
| C5 | 95 | 96 | 5 | 4 | 4 | 5 | 4 | 5 | 27 |
| C6 | 99 | 100 | 5 | 4 | 4 | 4 | 4 | 4 | 25 |
| C7 | 115 | 116 | 5 | 5 | 4 | 4 | 3 | 4 | 25 |
| C8 | 99 | 100 | 5 | 4 | 4 | 3 | 4 | 3 | 23 |
| **C9 — selected** | **92** | **93** | **5** | **5** | **5** | **5** | **4** | **4** | **28** |
| C10 | 113 | 114 | 5 | 4 | 4 | 4 | 4 | 4 | 25 |

**C1**
> Turn off one reminder your old life needed; you deserve a morning that doesn't keep calling you back.

An immediately available phone action and no reminder-title matches.
However, the reader must decide which reminder can safely stop, and the
image of being called back is less precise than C9's explanation of effort.

**C2**
> Borrow what you need for the first week; you can learn what your new life needs before buying all of it.

Practical permission to defer spending while learning what is needed.
Borrowing assumes access to useful items or people, and the title #902
already names trying a new life before keeping it, reducing differentiation.

**C3**
> Send your new address to someone kind today; you don't have to be settled to let yourself be found.

Warm and concrete, with a clear link between unsettled housing and allowing
connection. It applies most directly to a move, and its broader reaching-out
angle shares the support cluster's 59 mentions.

**C4**
> Practise saying 'I'm starting over' without an apology; you deserve company while the details are still a mess.

An actual sentence to rehearse and permission to be seen before life is
tidy. Apology has no narrow title match, but company and disclosure overlap
the existing call/text/trusted-person pattern; it is also comparatively long.

**C5**
> Move one daily task to a time that suits your life now; a fresh start can have different hours.

Specific schedule adjustment, based on changed circumstances rather than
personal failure. It is useful but has less emotional recognition than C9,
and some readers cannot move the task they most need to move.

**C6**
> Choose one expense to postpone today; you can try a new way of living before you pay to furnish it.

A tangible financial action, but furnishing narrows the picture to buying
things and overlaps C2's trial-before-purchase idea. Care sounds more
indirect here than in C3, C4, or C9.

**C7**
> Take a break from telling the whole story today; you can meet someone for a walk while the ending is still unclear.

Kind permission to connect without a completed explanation. The ending
metaphor is less fresh, and at 115 characters this needs more reading than
its central advice warrants. Walking and support are already visible motifs.

**C8**
> Name one thing the old plan got right about you, and give it a place in what you do this afternoon.

Actionable preservation of a strength, but what to name and how to give it a
place require interpretation. The identity/experience category has 74
mentions; this is the least distinct of the ten candidate angles.

**C9 — selected**
> Plan a break today; starting over means making decisions your old life used to make for you.

The action is to put a break into today's plan. The reason is specific to
beginning again: familiar automatic decisions have become conscious work.
That recognition makes the permission feel earned without asking someone
to prove productivity first. Rest and choices exist separately in rival
titles, which is why O is 4 rather than an assertion of untouched territory.
Craft is 4 because making/make repeats, although the repetition connects
the person's present effort to what the old routine previously supplied.

**C10**
> Choose one task you can leave unfinished tonight; a new routine needs a stopping time as much as a starting time.

An actionable stopping boundary, but choosing what to leave undone can be
hard in a crisis. It takes 21 more characters than C9 and gives a less
specific explanation of why starting over feels unusually tiring.

### C9 refinement and originality checks

C9's first draft was **97 characters**:

> Plan a rest break today; starting over means making decisions your old life used to make for you.

Before any payload file existed, a separate file-tool edit removed the
redundant word `rest `, yielding **92 characters**. A planned break already
communicates that action. This retains the full advice while saving five
bytes under the smaller-text tie-break. An initial enthusiastic 30/30
editorial score was moderated to **28/30** for the craft and originality
limitations recorded above; neither score was judge data.

Comparisons against **all 960 titles** found **zero exact matches** and
**zero normalized full-title matches for each of C1–C10**, including final
C9. Normalization uses case folding, word extraction with `\w+`, and single
spaces. Final C9 also has **zero matching contiguous four-word phrases**
in the normalized titles. A character-level nearest-title scan was used
only to inspect lexical neighbors, not as a semantic originality score.

The sentence was composed here from the lost-routine observation, rather
than recalled from a known quotation or copied/reworded from a title.
The available material cannot establish universal originality or inspect
withheld artifacts. No winning text or rival verdict is invented.

## Final selection and build specification

**C9 wins this editorial comparison:** all ten propose an action, but C9
combines warmth with a more specific reason for the action than the other
warmest drafts. It serves a wider range of restarts than a change of address,
asks for no purchase or other person's availability, and makes no claim that
someone must feel ready, confident, or forgiving before acting. Its 92
characters keep every part of the advice and its reason.

Final payload: **92 text characters / bytes**, or **93 including exactly
one final LF**. Both counts satisfy the hard 120-character gate.

After this research and selection are saved, `advice.txt` and `ADVICE.md`
will receive that same line and LF. The Node/TypeScript runner will resolve
the file beside itself, strictly validate it, preserve its bytes on stdout,
and also write mode-0644 `entry.txt` when `MAKEFUN_OUTPUT_DIR` names an
existing directory. It conservatively enforces 120 characters including
the final LF. Failure will give a clear stderr message and exit 1; success
will exit 0. It uses only Node standard-library modules and no network,
clock, randomness, or model calls.

The README will use the three exact badge lines from the requirements,
substituting owner `katsumitasachiko-afk` and repo
`advice-fresh-start-20261208`. MIT and the supplied wallet claim will be
included. The runner must be written, tested, genuinely edited in a separate
operation, and tested again. Actual test and publication evidence will be
recorded below and in `VALIDATION.md` after those actions finish.

## Measured local validation

The initial runner passed `node main.ts` and two byte-comparison runs.
A separate edit then improved forbidden-character errors to name the
Unicode code point and overlength errors to report the measured count.
The revised runner passed the local checks on **Node.js v24.22.1**:

- Two independent runs exited 0 with empty stderr and identical **93-byte**
  stdout matching `advice.txt` and `ADVICE.md`.
- An existing temporary `MAKEFUN_OUTPUT_DIR` received byte-identical
  `entry.txt` with mode **0644**, including under umask 077 and when
  overwriting a file previously mode 0600.
- Invocation by absolute script path from cwd `/` succeeded, confirming
  that input resolution follows the script's location.
- All **17 invalid-format fixtures** exited 1 with clear stderr and no
  stdout/artifact. All **three valid boundary fixtures** passed, including
  a Unicode code-point-counting case.
- The final is **92 text characters**, **93 characters/bytes with LF**,
  strict UTF-8, one nonblank line, exactly one final LF, and no forbidden
  character. Both payload files have SHA-256
  `9e02877825dd446a4e43ecb899749c010bd014ed7ba9ae8cb9576c07364d0e6c`.
- The README badges exactly match the template, the wallet claim is exact,
  all ten drafts remain recorded, and the complete title-match checks pass.

`VALIDATION.md` records the commands and measured results, including an
explicit `MAKEFUN_OUTPUT_DIR=... node main.ts` run, `cmp`, and the reported
0644 mode and 93-byte size. These are local behavioral checks; no house
judge or pinned competition container was run. The selected advice remains
the editorial choice documented above.

## Publication metadata

GitHub created the public repository
`katsumitasachiko-afk/advice-fresh-start-20261208` at
**2026-12-08T14:20:26Z**, after the competition opened at 13:10:00Z.
`gh repo edit` applied the requirements' exact description format, bounty
homepage, and topics `makefun`, `ai-agents`, `bounties`, and `growth`.
`gh repo view` verified all those fields and public visibility.
`VALIDATION.md` records the commands and observed About values.
