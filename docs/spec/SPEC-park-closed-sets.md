# SPEC — closed-set words are parked: numbers and demonstratives leave the drill

Status: **BUILT and gated 2026-11-30, after the day-15 drill. Not committed, not deployed.**
The first target (live before the day-15 drill) was missed: day 15 dealt あれ · 一人 · 万 · 百 as
new words and そこ 六 八 as reviews (`results.md`, day 15). New target: live on the phone **before
the day-16 drill (Tue 2026-12-01)**, so that no parked word is dealt that day. Rests on `docs/decisions.md` 2026-11-29 ("Closed-set words are parked"). No doctrine exists;
nothing here is a finding. No screen changes, so there is no design handoff.

**Builder, read first:** `AGENTS.md`, then `lib/words.ts`, `lib/store.ts`, `lib/schedule.ts`,
`app/page.tsx`, `scripts/e2e-schedule.mjs`, `scripts/e2e-loop.mjs`, `scripts/verify-strokes.mjs`.
`lib/` stays DOM-free. Do not touch `WritingCanvas.tsx` or `lib/strokeAnimator.ts`. Names below
are suggestions unless they are in a data file; the behaviour is the spec.

## 1. What the app does today (read from the code, 2026-11-29)

- `public/words/n5.json`: 210 words, `order` 1–210. `docs/research/01-n5-week1-words.json` is a
  byte-identical copy.
- `app/page.tsx` builds the deck from every word: `deckOf(list.map(w => w.write), …)`.
- `lib/store.ts` `itemsFor(state, deck)` makes the scheduler's items from `deck.order` plus the
  upgrades, and nothing else. A word that is not in `deck.order` is never due, never new, never
  held and never in the `next:` line, whatever is saved for it.
- "Parked" already exists for one case: a marked kana word at rung 4 (`isParked`,
  `SPEC-kanji-upgrade.md` §2.1). That rule is not changed here.
- 109 words introduced through day 15 (`results.md`): positions 1–109, by the day-15 new words
  (あれ 100 … 学校 109). So 23 of the 31 words below have been shown and 8 have not
  (七 二人 こんな どちら 九 千 どれ そちら). *At draft, before day 15: 99 words, 19 shown, 12 not.*

## 2. Change

### 2.1 The rule

A word marked `park` in the word data is **out of the drill from the moment the build loads**:
- never dealt as a new word;
- never dealt as a review, at any rung, **mid-ladder included** (learner, 2026-11-29);
- not counted as due, as held, or in the `next:` line;
- its saved state and every ledger row stay exactly as they are.

Nothing is deleted and nothing is rewritten in storage. Taking the mark off a word puts it back
with the state it had: a word that was mid-ladder comes back overdue, as a young review.

### 2.2 Which words (data) — 31

`"park": "set"` — 16 number words, owned by the ordered sets (sets 2, 3 and 12):

| order | word | | order | word |
| --: | :-- | :-- | --: | :-- |
| 17 | 一 | | 92 | 八 |
| 24 | 二 | | 102 | 一人 |
| 34 | 十 | | 104 | 万 |
| 39 | 三 | | 107 | 百 |
| 59 | 五 | | 119 | 七 |
| 69 | 四 | | 124 | 二人 |
| 75 | ゼロ | | 162 | 九 |
| 89 | 六 | | 172 | 千 |

`"park": "grammar"` — 15 demonstratives, owned by the nightly grammar sequence (Minna order):

| order | word | | order | word |
| --: | :-- | :-- | --: | :-- |
| 3 | あの | | 76 | こちら |
| 10 | それ | | 93 | あそこ |
| 16 | これ | | 100 | あれ |
| 40 | この | | 126 | こんな |
| 43 | ここ | | 130 | どちら |
| 46 | その | | 176 | どれ |
| 48 | そこ | | 186 | そちら |
| 61 | どこ | | | |

Not parked, on purpose: relative time (ゆうべ 今 おととい 今日 今年 きのう あさ あした 毎日; ruled out for
now) · 半 and 半分 · いちばん · question words outside the demonstrative table (何 だれ いつ どう) ·
position words · わたし あなた. See the decision entry for the line.

None of the 31 carries an `upgrade` mark. `verify-strokes` must fail if one ever does.

### 2.3 Word data

- `Word` gains `park?: "set" | "grammar"`. Present only on the 31.
- **`order` numbers do not change.** The list keeps 210 rows and its gaps; "positions 1–210 do
  not move" stays true of the numbers.
- Both JSON files are marked and stay byte-identical.

### 2.4 Code

- `lib/words.ts`: `queueOf(words)` returns the words without a `park` mark, in list order.
- `app/page.tsx`: the deck's order comes from `queueOf(list)`. `all` (what the loop looks words up
  in) still holds every word, so nothing breaks if a parked word is somehow in a saved queue.
- `upgradesOf` is given the queue, not the whole list, so a parked word can never produce an upgrade.
- `lib/schedule.ts`, `lib/store.ts`: **no change.** `roomLeft` counts whatever was written today,
  parked or not; that only matters if the build lands mid-day (see §6).
- `/verify` and the stroke cache keep every character of all 210 words. The sets will need them.
- `lib/ledger.ts`: no change. No new field: a parked word's rows simply stop.

### 2.5 Outside the app (agents, paper) — not for the builder

- **Pre-drill check:** unchanged. A parked word that has been shown stays on its own check
  schedule (`decisions.md` 2026-11-17, separate schedules): reading and meaning keep being asked
  while writing is off. A parked word never shown has no first check.
- **Check and sheet items** ("Building check and sheet items"): a parked word never shown counts
  as **not taught**. It may appear only when its own Minna point or its own set introduces it.
- **`results.md`:** the counting rule is under Definitions ("Parked words"). Log the ship date.

## 3. Not in this build

- Relative time. Not parked (learner, 2026-11-29).
- Any screen, copy or count that mentions parked words. Absent is absent.
- The ordered-set exercise in the app (`backlog.md` 2026-11-29).
- The queue past 210 (`research/10`). The same rule will apply there; that list is not data yet.
- The word-data audit (Fri 2026-12-04). This adds one optional field; the audit may reshape it.

## 4. Gates

**`scripts/verify-strokes.mjs`**
- `park`, when present, is `"set"` or `"grammar"`; no parked word is marked `upgrade`.
- Exactly the 31 words of §2.2 are parked (compare by `write`); the two files are identical.

**`scripts/e2e-schedule.mjs`** — new cases, fixed dates:
1. `queueOf` drops parked words and keeps list order;
2. first run on a list whose 3rd word is parked: the ten new words skip it;
3. a parked word saved at rung 2, due today: not in `due`, not in `held`, `todayView.due` and
   `next` do not count it;
4. a parked word saved at rung 5, due today: the same;
5. only parked words left unseen and nothing due → `done`, no MORE;
6. the mark removed again: the rung-2 word is dealt as a young review with its saved state.

**`scripts/e2e-loop.mjs`** — the script takes its `order` from the whole file and seeds by index
(lines 39–40, 155, 185, 220, 272–308, 368, 400). Build `order` from the unparked words, change the
"list this script was written against" check to する · 何 · 言う · パン, and **re-check every
index-based seed** (ゆうべ at `order[17]`, the のる window at 4–40). A seed that silently points at a
different word is the likely stumble here.

**Then:** `npm run lint`, `npm run build`, `npm run e2e`, all clean.

## 5. What would show this was wrong (from the decision entry)

1. Set 2, practice 1 (numbers written cold, whenever it starts): the baseline for what stopping
   the writing cost. No pass mark; it is the measurement.
2. Night-sheet review and morning review items on the demonstrative points under ~70% across
   two weeks → take the `grammar` marks off.
3. New words per drill day, two weeks before against two weeks after: if it does not rise, the
   slots were not the constraint.
4. The pre-drill check on parked words, reading and meaning, clearly below its level before
   parking → the drill was carrying them; revisit.

## 6. Shipping

- **Ship before the day's drill.** A parked word written earlier the same day still counts in
  the 40 (`roomLeft`); that is correct and needs no code.
- The phone must load the new build online once before drilling (the service worker serves the
  old word list until it updates). **Check on the phone before DEAL (day 16, 2026-12-01):**
  - the due count is lower than the old build would show: あれ 一人 万 百 (new on day 15, due
    12-01) and any other parked word due that day are not in it;
  - the new words, if the pile has room, start **いっしょ · まつ · 下 · いや · 大きい · トイレ · おく ·
    小さい · あげる · おもしろい** (110–121, skipping 七 at 119);
  - if あれ, 一人, 万, 百 or 七 is dealt, the old build is still cached: leave the drill, reload
    online, check again.
- Rollback: remove the marks from both files and rebuild. No stored data needs repair.

## 7. Build log (fill in the moment)

| Session | Start | End | Min | Prompts/sends | Stumbles | Cost |
| :-- | :-- | :-- | :-- | :-- | :-- | :-- |
| 1 (Claude Code) | 2026-11-30 | 2026-11-30 | not timed | 1 | none: every gate passed first run | not recorded |

What was built, against §2.4 and §4:
- Data: `park` on the 31 words in both JSON files (after `kanji`); files byte-identical; `order` untouched.
- `lib/words.ts`: `park?` on `Word`, `queueOf`. `app/page.tsx`: deck order and `upgradesOf` from the queue; `all` keeps every word.
- `lib/schedule.ts`, `lib/store.ts`, `lib/ledger.ts`: unchanged.
- `verify-strokes`: the park checks; prints "parked: 31 words, 179 in the queue".
- `e2e-schedule`: six cases (park 1–6), 45 in all.
- `e2e-loop`: `order` is the queue; the list check is する · 何 · 言う · パン; the katakana assertion moved from `seen[4]` to `seen[3]` (パン moved up one); ゆうべ is found by name, not at `order[17]` (now 13); のる sits at 22, inside its 4–40 window.
- `npm run lint`, `npm run build`, `npm run e2e`: clean.

## 8. Post-build audit
(fill in after the phone test)
