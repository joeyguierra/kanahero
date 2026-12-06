# decisions — what was decided, when, and on what evidence

One entry per decision: date, the decision, why (with the `results.md` / `research/` line it
rests on), and what would reverse it. Newest at the bottom. A decision here is not doctrine;
`doctrine.md` is written in a workshop. This file is so future agents do not re-litigate or drift.

## 2026-11-17 · Pre-drill receptive check, every drill day

**Decision.** Before every drill, the learner runs a cold receptive check on paper, with the
agent, and the result goes into `results.md` → `## Probes`. Manual, in chat, for now. Not built
into the app yet (see `backlog.md` → 2026-11-17 · Pre-drill review).

**Why.** The drill's prompt hands over the reading and meaning on kanji words, so the drill never
asks for them (`results.md`, probe 2026-11-16: kanji 7/12 vs kana 15/18). One cold check plus
correction lifted kanji to 11/12 the next day with no drill in between (probe 2026-11-17).
The learner found it useful. It is ~3 minutes.

**How it runs.**
1. Learner sends the latest ledger export (`kanahero-ledger-*.json`) before drilling. The agent
   needs it to know which words were introduced, missed, or are due — it cannot pick without it.
2. Agent returns the check list, **max 30 words, one pass each**:
   a. **Yesterday's new words** (first probe ever — the clean, drill-only number; report it
      separately). The only link to the drill, and it is by date, not by result.
   b. **Words due by their own check history:** ✗ last time → next day; ✓ → gap grows
      1 → 3 → 7 → 14 days. Overdue first, then oldest.
   The drill's ✓/✗ never moves a word in this queue (amended 2026-11-17, see below).
   Every word is shown **exactly as the ledger's `word` field spells it** — never a kanji the
   drill did not teach (added 2026-11-18 after 違う was shown for ちがう).
3. Learner covers everything but the word as written; says reading + meaning.
   Kanji words scored on reading **and** meaning; kana words on meaning.
4. Agent scores, then corrects. The correction comes **after** the score is recorded.
5. Agent writes the entry under `## Probes` in `results.md` and the day's drill line under `## Log`.

**Known confound, kept on purpose.** Feedback makes the check part of the teaching, not only a
measurement. So the only clean number about the drill itself is (a): a word's first-ever probe.
Do not read a rising total as "the drill works".

**Reverses if.** The learner stops finding it useful, or it exceeds ~5 minutes, or (a) scores
stay at ceiling for two weeks (the drill is already giving readings and meanings; the check is
redundant).

## 2026-11-17 · Check and drill keep separate schedules (option A)

**Decision.** The pre-drill check schedules each word from its **own** check results only.
The drill's writing result does not move a word up or down the check queue.

**Why.** `research/02-direction-and-check-scheduling.md`: learning direction decides what is
learned (Webb 2009); the kanji prompt shows the reading, so the drill never retrieves
kanji→reading; per-item spacing works from each item's own history (Lindsey et al. 2014).
Data: writing ✓ on day 1 predicted reading ✓ on day 2 for only 4 / 7 kanji words. Linking
would also make the check stop being an independent measure of the drill.

**Reverses if.** Over ~2 weeks, drill ✓ predicts check ✓ for ≥ ~90% of kanji words — then the
two skills move together and one schedule would do.

## 2026-11-17 · Split experiment: same-day reading check on half the new kanji

**Decision.** No routine post-drill check. Instead, each day's new kanji words are split: half
(A) get a cold reading + meaning check right after the drill, half (B) do not. The next
morning's pre-drill probe scores both. Logged in `results.md` → `## Experiments`.

**Why not a routine post-drill check.** Recall seconds after seeing the answer is easy and
measures recency; easier retrieval is thought to build less (Pyc & Rawson 2009, as cited in
Terai et al. 2021). And it would spend the next-day first probe of new words — the only clean
drill-only number (rule 2a above).

**Why the split.** It tests the thing the reading-on-kanji-prompts idea depends on: does
retrieving the reading on the day you learn the word help? B keeps the clean number.

**Ends / reverses.** Read after ~7 drill days (~12–14 words per arm). If A ≈ B, drop the same-day
check. If A > B by a clear margin, that is the evidence for a spec that adds a reading step to
the drill. ~1 extra minute per drill.

**Ended 2026-11-27: A ≈ B** (A 8 / 13 · B 8 / 12; `results.md` → Experiments, verdict). Same-day check
dropped; no reading-step spec. New kanji are split no more; every new word just gets its next-day
first check.

## 2026-11-20 · Pre-drill check cap raised 30 → 40; time it

**Decision.** Cap is 40 words. The learner times every check (start to last answer) and reports
minutes with the photo; minutes go in the `results.md` entry.

**Why.** ~10 new words a day plus spaced re-checks put ~45–50 words due by day 6–7; at 30 the
overflow rolls forward and settled words drift late. Learner accepts the time. The day-6 check
(30 words) was untimed, "probably more than 6 minutes."

**Reverses if.** Checks routinely run over ~10 minutes, or drill minutes start dropping on check
days (build > study's cousin: check > drill). Then: cap back down, or move settled kana words to
longer gaps.

## 2026-11-22 · 6 study days a week, 1 planned rest day

**Decision.** One fixed rest day a week: no check, no drill. Logged in `results.md` as
**rest**, not **missed** (missed = an unplanned day off). **Day: Saturday** (learner, 2026-11-22). Study week = **Sunday → Friday**; weeks start Sunday
(week 1 began Sun 11-15; Sun 11-22 = week 2, day 1). First planned rest: 2026-11-28. Day 7 (Sat 11-21)
was unplanned, so it stays logged as missed.
Checks and drill resume the next day with whatever is due; nothing is made up or doubled.

**Why.** The learner says it feels good, and staying with this for months counts for more
than one extra day a week. Spacing tolerates a one-day gap: after the missed day 7, day 8's
check scored 34/40 and the drill 30/30. The cost shows up in **new words**: the words
introduced the day before the gap scored 1/4 at a 2-day first check (vs 9/10, 7/10, 5/8 at
1 day). And the pile refills to 30 the day after, so 0 fresh that day (`PILE_MAX`, day 8).
Net pace: ~6/7 of the ~5 new words a day estimate.

**Not this.** No streak counts, no "make-up" sessions, no guilt copy (treadmill guard).

**Optional Saturday (added 2026-11-22).** Play, not study: something for fun in Japanese —
watch or listen to something easy, or spot kana and words in the wild (menus, signs, packaging).
Rules: optional, unscored, no app, no drill list, no check, no flashcards. If done, one line in
`results.md` (what, minutes). Not a skill measurement: input at N5 week 2 is mostly
incomprehensible (`research/00-survey.md` #8–9 put listening/extensive input later). Kept for
ear and motivation; never becomes a requirement.

**Saturday play = a game (learner, 2026-12-03).** Mode: Japanese audio with English subtitles,
slow or low-mental-load games; "the goal is just for extra exposure anyway." Basis:
`research/12-saturday-play-input.md` (subtitled audio has some evidence; playing costs recall
against watching; reading mostly-unknown text has none). Same rules as above: optional,
unscored, one log line (game, minutes). No daily-quest or login-reward games (treadmill guard).
The manga highlighting idea (2026-11-30) is tabled, not rejected. Game not yet chosen.

**Reverses if.** First checks of words introduced before a rest day keep scoring well below
the 1-day ones over ~4 weeks. Then the rest day moves, or the day before it takes no new
words (would need an app change: spec first).

**Held, with a review date (2026-11-28, the first planned rest day).** Learner asked whether
Saturday could be optional, or drill-only (app drill, no pre-drill check, no night sheet): "if I
have time to doom scroll I have time to drill." **Decision: fixed 6 days through Sat 2026-12-19**
(four rest Saturdays: 11-28, 12-05, 12-12, 12-19), then decide with the numbers, next to the
2026-12-21 sealed retests.
- Why fixed and not optional: an optional day is self-selected (drilled on sharp days, skipped on
  flat ones), so neither kind of Saturday could be read. The "Reverses if" test above needs the
  same condition four weeks running: Friday's new words, first checked after an untouched 2-day gap.
- To read on 12-19: first-check scores of Friday's new words vs 1-day words · Sunday fresh words
  (0 expected when the pile refills) · weekly minutes · the learner's own report on whether the
  rest day still feels good.
- If Saturdays are wanted after that: a **rule from a week boundary** ("Saturday = app drill only,
  every week"), never a choice made on the day. What a drill-only Saturday would change: reviews
  stay on schedule, up to 10 new words that day and new words again on Sunday (more pace); the
  check keeps its own schedule; that Saturday's new kanji get no same-day check; Friday's words
  are no longer a clean 2-day gap.

## 2026-11-23 · Nightly exercise — trial (grammar, one point per night)

**Decision.** A ~10-minute exercise, last thing before sleep, on paper. One grammar point per
night, aimed at the weakest measured section (Baseline 2: grammar 4/9). Night 1: **に** (where you
go / arrive / get on), contrasted with の between nouns. Shape:
A. read 3 sentences aloud with English · B. cover English, say meaning (4) · C. English only →
say and handwrite the Japanese (4) · self-grade, score on the sheet · lights out, no more review.
Sentences use only words from before that day; **that day's new drill words never appear**
(tomorrow's first check of them stays clean).
**Next morning:** 2 unseen sentences on the night's point, English → Japanese, cold, before the
drill. That is the after-sleep number.

**Why.** Mazza et al. 2016: learning, sleep, relearning cut relearning and improved long-term
retention vs the same-day schedule (verified, one study, n = 40; `research/05`). The unnamed "earlier
study, no 12 h difference" could not be found and is removed (2026-11-23). Sleep within a few hours
of study helps vocabulary (Gais 2006), but effects are smaller than once claimed: evening is enough,
not strictly last thing before sleep (`research/05`). Particles are the
confident miss on both mocks. Retrieval and production over rereading (testing effect, research 02).

**Falsified by.**
- Morning recall of the night's point under ~50% for a week → change the format.
- Sealed particle check (baseline 5/7) not up on or after 2026-12-21 → cut or redesign.
  Never study from the sealed items.

**Not this.** No streak, no make-up nights, not a requirement on rest days.

**Amended 2026-11-23 (same day), under "Personal gap, concept fix" below.** Starting with に
because the learner missed it is withdrawn: that picks content from one learner's misses. The
nightly routine stays; its content follows a standard N5 grammar sequence (source to be chosen:
Genki I proposed, not yet decided). Particles are in it because particles are core N5 grammar.
A particle the learner keeps missing comes back sooner through per-item spacing (a general
mechanism), not by being put first.

## 2026-11-23 · Personal gap, concept fix — the balance every decision strikes

**Decision.** Kana Hero is built from the creator's own roadblocks, and every fix is made at the
level of a concept, never at the level of his specific items. In full:
1. **Gaps come from real use.** A gap counts when it shows up in the creator's drilling,
   checks or mocks (`results.md`). No features for imagined users.
2. **A gap becomes a decision only once it is named as a concept** in language learning: a
   skill (reading vs writing), a learning mechanism (spacing, retrieval, interference), a
   category of the language (particles, verb forms), or learner psychology. Research backs it
   where it can (`research/`).
3. **The fix acts on the concept, never on the creator's items.** Words, particles, phrases and
   kanji are never chosen, ordered or added because he missed them. Content comes from standard
   lists and sequences. Adapting to a learner happens only through general mechanisms fed by
   that learner's own history (**general rules, personal schedule**: per-item spacing, Lindsey
   2014, `research/02`).
4. **The fix is judged on the creator's numbers, and is not watered down for others.** A finding
   that works for him is kept even if it may not suit every learner; it is not blocked or
   softened to accommodate hypothetical users, and it is not claimed to work for everyone.

**Test (one line).** Can the gap be named without naming one of his words, particles or phrases?
If not, it is not yet a decision.

**Examples.**
- ✓ Pre-drill check: reading, meaning and writing are separate skills (Webb 2009, `research/02`)
  and the drill trains only writing. Found in his day-2 probe; the fix is for the skill.
- ✓ A particle slot in a standard grammar sequence.
- ✓ The scheduler bringing back a word he missed sooner (mechanism, his data).
- ✗ Starting the nightly routine with に because he missed it (withdrawn, entry above).
- ✗ Adding つとめる or 来る to a list, or moving them earlier, because they were leeches.

**Why.** Picking content from one learner's misses on a 9-item test overfits to noise and leaves
the app tied to one person. Requiring every decision to hold for any learner would block or
dilute real findings. This keeps discovery personal and the fix general.

**Reverses if.** Never silently. Amend here, with the case that broke it.


**Amended 2026-11-23 (night 1) — form ladder added.** Learner: forms are missing and the grammar
items lean on them. Data agrees: every night-1 miss was a verb form or meaning, none a particle;
mock items 2 (て), 7 (たい), 8 (adjective past negative) are forms. Each night gains a ~3-minute
**form ladder** after the particle point (~13 min total): 5 known verbs, English cue → say and
handwrite the form from memory, self-grade. One form set per week: polite ます/ました/ません/
ませんでした + the ます stem → て-form → ない/た → い-adjective past/negative → たい.
Morning cold check becomes 3 items: 2 on the night's point, 1 form.
**Falsified by:** sealed forms check (baseline 3/8, `docs/sealed-forms-check.md`) not up on or after
2026-12-21. Transfer to unpractised verbs is not measured (held-out verbs dropped 2026-11-23,
learner: simpler; the check's items may be practised like any known verb).

**Fixed night shape (2026-11-23):** A 3 read · B 4 meaning · C 4 translate · D 5 forms = 16 items,
~13 min. The point and verbs change; the counts do not, so nights stay comparable.
**Amended 2026-11-24 (learner): never trimmed unless the learner says so.** He writes every question
and answer by hand, so the time includes transcription. Agents may flag a long night (e.g. night 2,
17:06) but do not cut items on their own.

## 2026-11-23 · Building check and sheet items — rules for every agent

**Decision.** Any item an agent gives the learner outside the app (pre-drill check, nightly sheet
A–D, morning items, sealed checks, quick quizzes in chat) is built from the **latest ledger export**
and passes these rules. Written after night 1 used two of that day's new drill words (聞く in the
sealed forms check, 飲む in the form ladder; `results.md` → Experiments, day 9).

1. **Spelling.** Every word exactly as the ledger's `word` field (rule from 2026-11-18).
2. **Today's new words appear nowhere else today.** A word first graded in today's drill is not
   used in the nightly sheet, the morning items, a sealed check or a chat quiz until after its
   first pre-drill check (tomorrow). The only exception is the split's arm-A same-day check, which
   *is* the experiment.
3. **Split arm B is untouched** by every exercise until its first pre-drill check. Arm A gets its
   one same-day check and nothing more.
4. **Sentences use known words only:** every word introduced in the drill before today
   (`research/03` finding 3, coverage).
5. **Sealed items are fixed.** Never studied, never swapped after a baseline, even if one is later
   found contaminated: log it in `results.md`, keep the item, so retests stay comparable.
6. **Check before sending.** Before giving any sheet, the agent lists its words and states in the
   reply that they were checked against (a) today's new words and (b) arm-B words awaiting a
   first check.
7. **Pool.** ~21 verbs were introduced before day 9 (する 言う 行く 来る 見る やる ある いる なる 食べる
   つける わかる のる 出る 入る 入れる 書く 買う とる つとめる できる): enough for 5 a night with
   reuse across nights. Reuse is fine; same-day new words are not.

**Reverses if.** Never silently. If the pool runs short for a form set, the ladder shrinks; the
rules do not bend.

## 2026-11-23 · Nightly grammar sequence: Minna no Nihongo Shokyu I order

**Decision.** The nightly points follow the grammar order of *Minna no Nihongo Shokyu I* (the learner
owns it). Grammar order only: sentences are written fresh from words the drill has already taught
(rules in "Building check and sheet items"), never copied from the book. A lesson whose points need
words not yet taught (e.g. L4 time expressions) waits until the known-words rule allows it.
に (night 1) came early; it returns in its Minna lesson as review, not as new.

**Plan, nights 2–6:** Tue 11-24 L1 は…です · じゃありません · か · Wed 11-25 L1 の (N の N) · も ·
Thu 11-26 L2 これ/それ · この/その/あの · Fri 11-27 L3 ここ/そこ/どこ · Sat 11-28 rest ·
Sun 11-29 L5 へ 行きます/来ます · で (vehicle).

**Why.** "Personal gap, concept fix": a standard sequence, not the learner's misses. Minna and Genki I
teach the first points in nearly the same order (both open with N1 は N2 です, then demonstratives);
Minna's smaller lessons fit one point per night, and the learner has the book to read the night's point.

**Timing (learner, 2026-11-23).** "Nightly" means evening, not strictly last thing before sleep; the
pre-drill check and drill are any time during the day. See `research/05` for what timing evidence says.

**Reverses if.** A point repeatedly can't be written with known words (skip ahead in Minna order),
or the learner switches books.

## 2026-11-24 · Time prompts at every paper exercise

**Decision.** Agents prompt for time at the three paper parts — pre-check, morning items, night
sheet — every time: `⏱ Start the stopwatch.` when giving the exercise, `⏱ Time for <part>? (m:ss)`
when it is submitted without one, and from 2026-11-29 `⏱ Enter <m:ss> for <part> in /time (<day>).`
after logging it in `results.md`. Exact wording and order: `HANDOFF-week2.md` routine 4.

**Why.** Learner, 2026-11-24: be prompted in chat whenever these happen. /time fills the drill
column from the phone's ledger by itself; the paper parts reach it only when typed on the phone.
Chat exports never flow back into the app, so an agent cannot update /time. Paper week (through
Fri 11-27) stays chat → `results.md` only (`spec/BRIEF-study-time-dashboard.md` §11, decision 5);
in-app entry starts Sun 11-29.

**Reverses if.** /time gets an import of times, or the paper parts move into the app.


## 2026-11-26 · Night sheet grows by review; morning items rebalanced — from Sun 2026-11-29

**Decision.** Replaces the fixed 3 · 4 · 4 · 5 shape from night 6 (Sun 11-29; Fri 11-27 night 5 keeps the old shape). Nothing added before
Fri 11-27 (the fully timed week stays clean).

**Night sheet**
- **A 3 · B 4 · C 4 stay**, on the night's one new Minna point, blocked.
- **E — mixed review (new).** Every earlier point (night sheets and morning items) keeps its own
  schedule from its own results only: ✗ → next night · ✓ → 3 → 7 → 14 days. Each due point gives
  **1 item, 2 if it was missed last time**; directions alternate meaning (JP → EN) / production
  (EN → JP); confusable points sit side by side (に/の/で · この/その/あの · ます/ました/ません/
  ませんでした · drop-る vs り-verbs). **No fixed size.**
- **D — forms mixed across sets.** A new form set (て-form next) is drilled with still-missed earlier
  forms mixed in (currently いる → wasn't, つける), not instead of them.
- **Size is the learner's call:** never trimmed unless he says so; the agent flags a night over
  ~25 min.

**Morning items (with every pre-drill check, unasked)** — 4 items:
1 meaning (JP → EN) + 1 production (EN → JP) on last night's point · 1 form · **1 review** (the oldest
due point from E's schedule). **Read weekly, not daily** (3–4 items a day is too few for a daily number).

**Why.** `research/08-night-sheet-growth.md`: spacing helps L2 grammar (Bird 2010); exact gap matters
little, so reuse the check's ladder (Suzuki 2017, Kasprowicz 2019); mixing grammar exercises helps
retention (Nakata & Suzuki 2019), most for similar categories (Brunmair & Richter 2019); blocked then
mixed beats either alone, and each direction trains itself (Suzuki & Sunada 2019; `research/02`);
learners left to choose block (Lu et al. 2020), so the schedule, not instinct, picks review. Morning
size: no study sets it; extra same-point items in one sitting add little (one retrieval per session,
Nakata 2016) and review belongs in E where spacing grows. Morning items were all EN → JP; the mock and
JLPT test recognition → one of each.

**Falsified by.**
- Morning review items (points last seen ≥ 3 days earlier) under ~70% across week 3.
- Sealed particle / forms checks not up on or after 2026-12-21.
- Night time rising week on week while weekly morning totals stay flat (growth = copying).
- Weekly morning totals swinging > ~25 points between weeks with nothing changed → too few items;
  add morning items (measurement fix only).

## 2026-11-27 · Known kana words come back as kanji; pile 40; young reviews outrank new words

**Decision.** Four parts, specified in `spec/SPEC-kanji-upgrade.md`, built in week 3 (from 2026-11-30).
1. **Upgrade.** A word asked in hiragana that has a kanji form returns as that kanji once it has
   been written correctly on three returns in a row (rung 4). It is a new item (study trial, own
   ladder). The kana item retires on the upgrade's first write. The two are linked in the word data
   and in every ledger row (`upgradeOf`).
2. **Prompt.** The upgraded word is prompted by meaning only, not reading.
3. **Pile.** `PILE_MAX` 30 → 40, everything counted. Up to 10 new words and, separately, up to 3
   upgrades a day.
4. **Order under a full pile.** Young reviews (returns on days 2, 5, 12, and misses) → new words →
   upgrades → late reviews (14-day and later). Late reviews that do not fit wait; after 3 days held
   they count as young.
First set: the 35 words whose kanji are in the N5–N4 range. The other 30 wait for the verdict.

**Why.** `research/09-kana-to-kanji.md`: knowing a word by sound first helps learning its written
form (Wegener 2018, 2020; Li et al. 2021); schools separate reading from writing and delay writing
(MEXT); word knowledge offsets kanji complexity in handwriting (2026 study). No study tests this in
adult learners of Japanese — grade C for the rule as a whole. The agent first proposed waiting for
N4; the learner objected that this delays kanji drilling for months, and nothing in the research
requires the wait. Prompt: probe 2026-11-16 (kanji prompts supply the reading, so it is never
retrieved). Pile: 30 words measured at 7–11 min on days 8–13, against the spec's 20-minute limit;
reviews cut new words to 4, 0, 1 on days 6, 8, 13. Order: `00-survey.md` rows 1–3 — the first three
spaced returns carry most of the gain (Rawson & Dunlosky; Kornell & Bjork .62 → .88), later ones
flatten; exact intervals matter little (Latimier 2021).

**Numbers that are arithmetic, not findings:** 40, 3 a day, 3 days held, rung 4.

**Reverses if.** Spec §5: upgrades need as many attempts as ordinary new kanji words (~15
upgrades in); a full pile passes 20 minutes; first-try ✓ on due words drops below its week-2
level; late reviews that waited miss clearly more than those on time.

**Amended 2026-11-28 (workshop, spec reviewed against the code; `spec/SPEC-kanji-upgrade.md` §9).**
- **Part 1 changes: the kana word stops when it is known.** At rung 4 (three correct returns in a
  row) a marked kana word is *parked*: never dealt again, no 14-day or 30-day review. Its kanji is
  dealt from the following day, never on a day the kana word was written. Learner: after three
  correct returns the next is always the kanji; a kanji and its kana never share a drill. This
  replaces "the kana item retires on the upgrade's first write".
- **Part 4 gains two definitions.** A late review counts as held once it is 3 or more days past
  due; rest days and missed days count. An upgrade that has waited 3 days moves ahead of new words,
  not ahead of young reviews; if young reviews alone fill the 40 it keeps waiting.
- **Today's spread:** four rows for 31–40 cards.
- **Word data:** both `public/words/n5.json` and `research/01-n5-week1-words.json` are marked and
  stay identical. Audit of the word data and related files: end of week 4 (`backlog.md`).
- **Counting:** upgrades stay inside "new" on Today; session rows carry a separate upgrade count,
  item rows `upgradeOf`. New words per day in `results.md` = new − upgrades. To revisit.
- **Paper check:** when the kanji gets its first check, the kana word leaves the check queue.
- **Verdict date:** about 15 upgrades arrive around mid-December, not in two weeks (12 of the 35
  words introduced by day 13).
- **Not ruled, left open on purpose:** whether kanji-first words (電気, 後) should start in kana.
  Today the form rule (`research/01` §1.2, grade C) decides by kanji level, not by learning order.
  The spec's falsifiers 1 and 2 compare the two paths; changing the kanji-first words now would
  remove the comparison group.
- **Why parking is safe enough to try:** the meaning-only prompt keeps asking for the word, and
  about one marked word becomes known a day against a cap of 3, so upgrades should rarely queue.
  New falsifier (spec §5.5): upgrades that waited longer after the kana word's last write miss
  clearly more on the trial day.

## 2026-11-27 · Old-word bucket — agreed in principle, not built

**Decision.** Words that have passed the 30-day review leave the ladder for a separate bucket.
- **Outside the 40 cap** (learner's call).
- **Runs with the drill on the same one button, before it,** with its own screen and copy
  ("review these old words first"). The learner never chooses whether to open it.
- **One miss:** the word comes back in tomorrow's bucket. **Two misses in a row:** it is treated
  as young again (rung 1, tomorrow, in the main pile). A ✓ after one miss puts it back to rest.
  (Learner's rule, 2026-11-27 04:27; replaces the agent's "one miss → ladder".)
- **Daily cap: left open** (learner, 2026-11-27 04:31, after the simulation below). 5 was floated.
- Retired kana items never enter; their kanji upgrade does, in its own time.

**Why.** After the 30-day review the scheduler brings every word back monthly for ever. At ~800
words that is ~27 reviews a day; at 1,200 it is the whole pile and no new word arrives. Late
reviews add little (survey rows 1–3), and the learner's due-word accuracy is near ceiling
(day 8: 30 / 30; day 12: 29 / 30).

**Open before it is specified.**
- **The rest gap.** How long a word rests after a bucket ✓ before it may return (30, 60, 90
  days…). Without one, a small bucket recycles the same words daily. Not chosen.
- **What the cap of 5 means (simulation, 2026-11-27; real intake to day 13, then ~6 new a day,
  no misses).** Words enter the bucket at about the rate they were learned (5–10 a day), which
  is more than 5 can clear. So from the first day any old word is due (≈ 2027-02-09 with a
  30-day rest, 03-11 with 60, 04-10 with 90) there are 5 every day, with no quiet days, and the
  queue only grows. The real gap becomes bucket size ÷ 5: ~750 old words → ~150 days; 2,000 →
  ~400. Quiet days would need fewer than 5 new words a day over the long run. Whether gaps that
  long are safe is the research question below.
- **Research first:** how sparse review of a well-learned word can be before it is lost. Not yet
  looked for.
- **Design handoff** for the new screen and copy. Joker rules apply if he speaks.
- **Timing rule:** the 20-minute limit must then cover bucket + drill together.
- Whether the bucket asks for writing or for reading.

**When.** Nothing qualifies before about 2027-01-09 (day-1 words' 30-day review, if none is missed
or delayed). Specify and build before then.

**Falsifier to carry into the spec.** Bucket miss rate: above ~1 in 10 → more slots or shorter
gaps; near zero for a month → fewer.

## 2026-11-29 · The queue past 210 — rulings (workshop 11-27 → 11-29; nothing built)

**Decision.** How the word queue continues after position 210. A research pass (rerun
`research/01` with these rulings) and one data build follow; the 210 last until about 2026-12-20.
1. **One stream, most-said first.** From 211 the 5/4/1 script pattern is dropped; order is
   conversation frequency alone (CEJC rank). Any new pattern needs its own workshop and a problem
   in the ledger to point at.
2. **Pool: the whole N5 list, plus non-N5 words among the 500 most-said.** Every usable word on
   the community N5 list gets in, however rare. A word not on that list gets in only if its CEJC
   rank is ≤ 500. All admitted words are then sorted by rank, so rare N5 words (灰皿, 切手) come
   last. The next batch is the N4 list plus a deeper cut; a word left out now arrives then.
3. **Register tag.** A word carries the dictionary's own register label (casual, male, rough,
   slang, honorific, humble), shown **on the prompt and on the answer reveal**. Words the dictionary
   tags derogatory or vulgar stay out. No word is judged by hand. The tag also keeps prompts
   unique (俺 / 僕 / わたし all mean "I"). UI: `backlog.md` 2026-11-29.
4. **Positions 1–210 do not move.** Nothing already placed is pulled or reordered.
   *Amended 2026-11-29: closed-set words are parked, not moved — "Closed-set words are parked" below.*
5. **Out of the queue:** ordered-set words (next entry) · set phrases (reference table only;
   baseline 26 / 32, `results.md` 2026-11-27) · the second of a same-sounding pair, until audio and
   the pitch line exist (learner: a word's identity is never just its spelling; twins and their
   kanji upgrades come in together with those features).
6. **Upgrade marks** past 210 follow the same kanji-level rule as `SPEC-kanji-upgrade.md` §2.2.
7. **No word is forced in because the learner missed it** ("Personal gap, concept fix"); the
   baseline-nine clause of `research/01` §1.1 is not carried past 210.

**Counts (2026-11-28, matched by reading against the CEJC table — close, not exact).**
N5 entries not in the 210: 500 = about 420 usable words · 34 date and number words · 41 counters
and affixes. Non-N5 content words by cut: ≤ 300 → 53 · **≤ 500 → 123 (80 on the N4 list)** ·
≤ 800 → 263 · ≤ 1,000 → 382. Share of all corpus tokens covered by the most-said lemmas:
300 → 82.6% · 500 → 86.2% · 1,000 → 89.9% · 2,000 → 93.1%.

**Why 500.** The return flattens there: doubling to 1,000 adds under 4 points of coverage.
Learner, 2026-11-28: July 2027 and N5 are guidelines, not limits — the goal is the language as
used, culture and context included. So: the **order** serves the language (most-said first), the
JLPT list only marks where the current **batch** ends, and July is a checkpoint to measure at.

**Open (not ruled).**
- *Ruled 2026-11-29:* an N5 compound with no rank in the short-unit table (図書館, 郵便局,
  お母さん; 58 in the draft) takes **the rank of its rarest part**; no rankable part → the rare tail.
- *Ruled 2026-11-29:* **the form rule is unchanged past 210** — asked in kanji if all its kanji are
  N5 (old Level 4) kanji, otherwise in kana, with an upgrade mark if its kanji are in the N4 range.
- Candidate list, draft: `research/10-queue-past-210-draft.md` (about 512 words; not data yet).
  Its counts are the current ones: 345 ranked N5 + 58 unranked N5 + 109 non-N5 = 512. The
  "about 420 usable" above is the 11-28 estimate, from before the draft was built; the two were
  not reconciled line by line.
- *Ruled 2026-11-29:* the 14 flagged entries among the non-N5 words are **dropped** (pieces of
  longer expressions, duplicates of N5 お- words, two blunt words, the connector で). The
  expressions the pieces belong to go to the phrases table, `docs/phrases.md`. About 109 non-N5
  words remain; about 512 candidates in all.
- *Ruled 2026-11-29:* **JMdict** is the one dictionary for register tags, checked meanings and the
  usually-written-in-kana flag (share-alike licence: credit line in Credits, like the stroke data).
- Data shape: level and rank as fields, order computed, so a queue is a filter plus a sort
  (`backlog.md`, word-data audit, moved up to 2026-12-04).
- **A second, real learner (N3 studying for N1).** "Personal gap, concept fix" names the creator
  as the only source of gaps; a real second user needs an amendment there, with that user named as
  the case. Their queue is separate work (placement, kanji from the start, a written-language
  frequency list) and starts with a baseline, as the creator's did. Not decided.

**Reverses if.** Next-day first checks of the non-N5 words fall clearly below N5-list words met in
the same weeks (the cut is pulling in words too hard for this stage).

## 2026-11-29 · Ordered sets — their own exercise, paper trial first

**Decision.** Counting and calendar series leave the word queue and get their own exercise,
before the drill. Concept: **open vocabulary goes in the queue; a closed series with a fixed order
you could recite gets its own exercise.**
- **A set stays until the whole set is right, then the next one starts** (not "one week").
  Right = the whole set right on three separate days, the drill's "known" test (ruled below).
- **A finished set comes back** later as one run of the whole set. Gaps not chosen (proposed: the
  ladder 3 · 7 · 14 · 30); whether a miss brings back the set or the member is for the trial to show.
- **Its own timer, no time cap.** Timed every time, own column in `results.md` → Time per day.
  *Built 2026-11-29:* `/time` has its own slot for it (part `set`, entry field `ORDERED SET`,
  column `SET`; `BRIEF-study-time-dashboard.md`, amendment of the same date).
- **Paper first, starting week 3 with days of the week.** In the app later, possibly in its own
  format (e.g. write the whole series in order) instead of one prompt at a time; to be designed
  from the trial. Learner's target: in the app by the end of week 4 (Fri 2026-12-11). Agent's
  flag: week 4 is full; a spec by then and a build in week 5 is more realistic.
- **The drill:** no more ordered-set words enter it. Words already shown stay and may repeat in
  their set. The seven still unseen in the 210 (万 百 七 九 千 一人 二人) **run as placed**.
  *Amended 2026-11-29: all 16 number words are parked, shown or not — "Closed-set words are parked" below.*
- This also settles the counters question that was due by week 4: counters are sets.

**The sets (order after weekdays mostly follows Minna).**
1 days of the week · 2 numbers 0–10 · 3 bigger numbers (tens, hundreds, thousands, 万; さんびゃく
ろっぴゃく はっぴゃく さんぜん はっせん) · 4 money (prices in 円; set 3 applied) · 5 clock hours
(+ 半 午前 午後) · 6 clock minutes (ふん / ぷん) · 7 months · 8 days of the month (irregular core
first: 1–10, 14, 20, 24) · 9 relative time (おととい…あさって; 先 / 今 / 来 for week, month, year;
毎～; the four seasons) · 10 years, age, durations · 11 native counting ひとつ–とお · 12 people ·
13 counters by sound family (no change: 枚 台 番 · h→p/b: 本 杯 匹 · k: 個 回 階 · s: 冊 歳).
Each set includes its question word (何曜日, いくら, 何人).
**Left out:** grids with no order to recite (これ / それ / あれ, position words, family terms).
**Relative time moves to the sets** (learner, 2026-11-29): about 20 common words (来週, 去年, 毎朝…)
leave the frequency queue.

**Why.** A frequency queue scatters a series weeks apart; the content of a series is telling its
members apart, and the learner's misses are already mostly family mix-ups (`HANDOFF-week2.md`).
Evidence is **mixed and not specific**: learning similar new words together hurt in six studies and
helped in four (`research/01` §1.3); mixing look-alikes helps once they are introduced
(`research/08` finding 4). ~~No finding on ordered sets is in the repo: a research pass is owed
before any app spec.~~ **Research pass done 2026-11-29: `research/11-ordered-sets.md`.** It found
no study on the question as posed; the core of this decision holds on the nearest evidence. Its
proposals are **not ruled**: single weekdays asked out of order in the two-week cold test ·
months folded into numbers · relative time is a grid, which conflicts with "Left out" above ·
error type logged per line from practice 2 · sets 2–6 and 10 practised as rule plus exceptions.

**Trial (week 3).** No separate baseline: **the first practice attempt is the baseline** (learner,
2026-11-29), written from the cue before any answer is seen, then scored, then corrected · day's
order: pre-drill check → set practice → drill, each timed separately · logged in `results.md`.
**Falsified by:** a cold test of the set two weeks after it is finished under ~80%, or the daily
set time climbing while its scores stay flat.

**Trial rulings (learner, 2026-11-29).**
- **Done = the whole set right on three separate days.** (Confirms the reading above.)
- **Weekdays are written in kanji** (月曜日 … 日曜日), although 曜 is above the N5 kanji list. The
  kana must appear somewhere; where is open (agent's proposal: the learner writes the reading under
  each kanji word, so the prompt does not hand it over — `results.md` probe 2026-11-16).
- **Format to test first: write all seven in order**, from one cue.

**Trial rulings 2 (learner, 2026-11-29, after practice 1 and `research/11-ordered-sets.md`).**
- **Three tries, the last two out of order.** Try 1: the whole set in order from one cue, repeated
  daily until every line is right. Tries 2 and 3: the same lines, cues in a new random order each
  time (the agent shuffles the English cues; the learner writes kanji with the reading underneath).
  One try a day. **Done = try 1, 2 and 3 right on three separate days.** This amends "Format to
  test first: write all seven in order".
- **A miss on try 2 or 3 goes back to try 1** (in order), and the count starts again.
- **Tripwire (agent's, accepted with fallback 1).** If that bounce (in order ✓ → out of order ✗)
  happens twice on one set, a miss out of order stays out of order from then on. Reason: a miss
  out of order shows weak access to single members; the in-order run re-tests what just passed.
- **Kept as they were:** a miss never drops the lines that were right (whole set each time;
  `research/11` finding 4) · the reading direction (kanji shown → which day) stays in the cold test
  two weeks after the set is done, with single members out of order.
- **Logged per line from practice 2:** right · swapped (whose part) · blank · form error.
- **Why.** `research/11` finding 2: a recited series is reached from its start, so in-order writing
  does not show a single member can be produced. In order first, then mixed: `research/08`
  finding 5, by analogy. No study tests this on a series — grade C.
- **Falsified by.** The tripwire firing (the fallback costs days without fixing access) · the
  two-week cold test under ~80% · set time climbing while scores stay flat (baseline 3:33).

**Trial rulings 3 (learner, 2026-12-03, the day set 1 was finished).**
- **Set 1 (days of the week) done 2026-12-03** after five practices (`results.md` → Ordered sets).
- **The next set starts the next study day** (set 2, numbers 0–10, Fri 2026-12-04). Its first
  practice is its baseline, and for the parked number words also the measure of what the gap in
  writing cost ("Closed-set words are parked", ruling 3).
- **Set 1 gets no return run before its cold test on 2026-12-17.** The cold test comes first and
  stays cold; the return ladder for set 1 starts from that result. Gaps still not chosen.
  Reason (agent's, accepted): returns on a 3 · 7 · 14 ladder would land on 12-06 and 12-10 and
  the 12-17 test would no longer test whether "right on three separate days" is enough.
- **Contamination to log, not to police:** any weekday written or studied between 12-03 and 12-17
  outside the test (e.g. the day written in kanji as a page heading, as on 12-03) goes in
  `results.md` next to the cold-test result.
- Whether later sets also wait for a cold test or go straight to the ladder: decide on the
  12-17 result.

**Amended 2026-12-03, later the same day (learner).** The two-week cold test moves to **a harder
set, to be chosen later**. Learner: "fairly confident I'll get a perfect score on days of the week
on 12-17", and the same for set 2 (numbers). So: **no cold test for set 1 on 12-17**; the bullet
above on set 1 waiting for it and the "decide on the 12-17 result" line no longer hold.
- **Not ruled (to be discussed with the harder set):** which set carries the cold test · what a
  finished set does meanwhile (return ladder, gaps unchosen, or nothing) · so set 1 has no
  scheduled return at present.
- Agent's note, recorded once: the confidence is itself a prediction a five-minute test would
  check, and "Falsified by: a cold test of the set two weeks after it is finished under ~80%" now
  has no date attached. Not pressed; the learner's call.


## 2026-11-29 · Closed-set words are parked in the drill (numbers, demonstratives) — built 2026-11-30, not shipped

*Drafted by the agent from the learner's rulings of 2026-11-29; the rulings are his, the wording
is the agent's. Spec: `spec/SPEC-park-closed-sets.md`. Target: live before the day-15 drill
(Mon 2026-11-30).*
*Amended 2026-11-30: that target was missed. Day 15 ran on the old build and showed あれ 一人 万 百,
so the count is now 23 shown, 8 not. Built and gated the same day, after the drill; new target:
live before the day-16 drill (Tue 2026-12-01).*

**Decision.** A word that belongs to a closed set owned by another running exercise leaves the
writing drill. It is **parked**: never dealt again, as a new word or as a review, with its history
kept. Two groups now, 31 of the 210 (19 shown, 12 not, if the 99 introduced are positions 1–99):
- **Numbers (16)** → the ordered sets: 一 二 三 四 五 六 八 十 ゼロ · 七 九 百 千 万 · 一人 二人.
- **Demonstratives (15)** → the nightly grammar sequence: これ それ あれ どれ · この その あの ·
  ここ そこ あそこ どこ · こちら そちら どちら · こんな.

**Rulings (learner, 2026-11-29).**
1. **Park all now, mid-ladder included.** A shown word stops wherever it is on the ladder; it does
   not finish its three correct returns first.
2. **Relative time is not parked for now** (今日, きのう, あした, 毎日…). It stays in the queue.
3. **Numbers:** writing stops until their set starts. Accepted, for the data: the set's first
   practice is the measure of what the gap cost.
4. **Demonstratives follow Minna.** A demonstrative not yet shown (あれ どれ こんな どちら そちら) is
   learned when the grammar sequence reaches it, and not before.

**The line (so this does not spread by reflex).** A word is parked only if all three hold:
1. it is a member of a **closed set**: a series in the ordered-sets list, or one table of forms
   that the grammar sequence teaches as a point;
2. **a running exercise owns that set** and asks for the word in writing: the ordered-set
   practice, or the night sheet with its review block;
3. the word is **named in a decision entry**. No agent parks a word on its own.
Anything else stays in the queue. Today that means: question words outside the demonstrative table
(何 だれ いつ どう), position words (前 後ろ 上 下 中 外 右 左), わたし and あなた, 半 and 半分, いちばん.
"It is grammar" or "it is easy" is not a reason; "another exercise already asks for it" is.
This passes "Personal gap, concept fix": the gap is named as a category of the language and an
exercise, not as the learner's words.

**What this amends.**
- "The queue past 210", ruling 4 ("Positions 1–210 do not move. Nothing already placed is
  pulled"): the `order` numbers still do not move. Parked words are skipped, not removed.
- "Ordered sets", The drill ("Words already shown stay… the seven still unseen run as placed"):
  replaced for number words. All 16 are parked.
- "Ordered sets", Left out ("grids with no order to recite (これ / それ / あれ…)"): demonstratives
  still get no set. They leave the queue anyway, to the grammar sequence. Position words and
  family terms are unchanged.
- The queue past 210 follows the same line: どの, あちら, どんな, あっち, こっち, そっち, どっち come out
  of the candidate list (`research/10`) when it is next built.

**Outside the app.**
- **Pre-drill check: unchanged.** A parked word that has been shown stays on its own check
  schedule ("Check and drill keep separate schedules"), so reading and meaning are still measured
  while writing is off. *Agent's default, to confirm.*
- **Check and sheet items:** a parked word never shown counts as not taught ("Building check and
  sheet items"). It appears only when its own Minna point or its own set introduces it.
- **Counting:** `results.md` → Definitions, "Parked words".

**Why.** Learner: drill slots are going to words that other exercises already cover. Agent's
count: the 12 not yet shown would each take a new-word slot and three young returns (about 48
slots); the 19 shown cost only what is left of their ladders, and known words' late reviews never
displace a new word. So the slot gain is about one day of new words in this batch. The stronger
reason is fit: the drill prompts a kana word by its meaning alone, which separates あの, その and
この only by "that / that over there / this", and the learner's misses are already family mix-ups
(`HANDOFF-week2.md`); confusable items are better practised side by side (`research/08` finding 4),
which the night sheet does. **No finding supports parking itself. Grade C, reasoning.**

**Agent's objection, recorded.** The agent advised letting shown words finish to three correct
returns before parking, since the first three spaced returns carry most of the gain (`00-survey`
#2), and the kanji-upgrade rule parks only at known. The learner ruled park now. So some number
and demonstrative words stop with fewer than three returns; which ones, from the ledger at ship.

**Reverses if** (spec §5).
- Night-sheet review and morning review items on the demonstrative points under ~70% across two
  weeks → the demonstratives go back.
- The pre-drill check on parked words, reading and meaning, clearly below its level before parking.
- New words per drill day do not rise, two weeks before against two weeks after: the slots were
  not the constraint.
- Set 2, practice 1 is the measurement for numbers; it has no pass mark.
Going back is taking the mark off; a word returns with the state it had.

**Open (not ruled).**
- 半 (164, not shown): it is in set 5 by the sets list, so by "no more ordered-set words enter the
  drill" it should not be dealt, but it was not in the "seven unseen" and is not in the 31.
- どう: Minna teaches it as "how", not with the demonstrative table. Left in the queue. The
  matching words past 210 (こう, そう) are at the top of the candidate list.
- When relative time leaves: with set 9, or earlier if set 9 moves up.

## 2026-12-04 · Data off the phone comes first (Supabase) — ruled, not specified

*Drafted by the agent from the learner's ruling of 2026-12-04 (evening); the ruling is his, the
wording and the flags are the agent's. No spec yet.*

**What happened.** The phone ran out of storage. The ledger export could not be saved; after space
was freed the export held `"rows": []` and the app's Today screen showed a fresh start. Ledger
**and** schedule state are gone from the phone (`results.md` → Log, day 19). Second loss: history
before 11-29 went the same way. Likely cause, not verified: the browser cleared the site's storage
under storage pressure.

**Ruling (learner).**
- **A database off the phone is the first priority, ahead of every other feature.** Supabase.
  Migration is **mandatory on Sun 2026-12-06**; other features are tabled.
- Week 4 runs like week 3 (check · set · drill · night sheet), plus the database.
- The heavy Sunday night sheet stays as it falls.

**Agent's flags, to settle in the spec (this entry does not settle them).**
1. **Standing constraints are amended by this, and the amendment must be written:** "$0 runtime,
   no server", "offline-first for the writing drill, always", "the bank and receipts are local by
   default; any sync is opt-in and named" (project instructions; `BRIEF-study-time-dashboard.md`
   §8; `backlog.md`, piece 3). Needed in the spec: the cost line · who can read the data · what the
   drill does with no network (it must still run) · which side wins on conflict.
2. **A database does not bring the lost state back.** The drill cannot run correctly until the
   schedule is rebuilt. That needs an **import / replay of the ledger** (`backlog.md`, piece 1)
   whatever the store is. Sources: an export from 11-27 or 11-28 if one still exists (days 1–13) ·
   the 11-29 export (day 14) · the 12-03 export (days 15–18). Days 14–18 are saved in
   `1-kanahero/ledger-backups/` (outside the git repo, so nothing is pushed). Without a day 1–13
   export the state for the first 99 words has to be rebuilt from `results.md`, which holds
   first-try results per day but not every item row.
3. **Cheap guard, independent of Supabase:** ask the browser to keep the storage
   (`navigator.storage.persist()`), and never offer an export that silently writes zero rows.
4. **Do not drill on the fresh-start state.** It would deal word 1 as new and write a second,
   false history.

**Falsified by.** After the restore, Today's due count and the drill column on `/time` disagreeing
with `results.md` for any restored day.


## 2026-12-05 · Data migration — rulings, phases, and what is still open

*Drafted by the agent from the learner's rulings of 2026-12-05/06 (chat). Rulings are his; the
phase plan and the flags are the agent's. Continues the 2026-12-04 entry. Working bridge for the
build: `HANDOFF-migration.md`.*

**Facts settled.**
- All ledger data for days 1–18 exists: 16 exports, 642 unique rows, no gaps (11-21 missed,
  11-28 rest), no conflicting rows. Saved in `1-kanahero/ledger-backups/` (outside git).
- **Day 19 (12-04) was drilled and is lost.** No rows are invented for it (truth law). After the
  restore its due words are dealt again and its new words come back as new.
- The learner drills from the **installed Home Screen app**, not a Safari tab.
- The schedule is a pure replay of the item rows (`spec/SPEC-restore.md` §2.1), so the ledger is
  the one record; the schedule blob is a cache.

**Ruled (learner).**
1. **Supabase auth ships with this migration.**
2. **The cloud database is a premium feature once the app is public.** Without it the app is
   offline-only on local storage, with clear terms and a UI message so a user whose storage is
   cleared is not surprised.
3. **Accounts for other users are out of scope; the build is ready for them.** One account now:
   the learner.
4. **Sign up / sign in opens an "enter email, request access" screen.**

**Phases (agent's plan, accepted as the working order).**
- **Phase 1 — restore and drill.** Import a ledger file on `/time`, rebuild the schedule,
  `persist()`, no empty export. **Built 2026-12-06, not yet deployed** (`spec/SPEC-restore.md`).
- **Phase 2 — decide and spec, no code.** This entry's open items → amendments below →
  `spec/SPEC-cloud-ledger.md`.
- **Phase 3 — cloud backup, learner only.** Supabase table, row ids, RLS, email-code sign-in,
  sign-ups off, push after a session and on open, restore from cloud through Phase 1's replay.
- **Phase 4 — public-readiness**, only after Phase 2 settles it: request-access screen, storage
  terms and message, `lib/tier.ts` gating.

**Agent's flags (open; Phase 2 settles them, this entry does not).**
1. **Rulings 2 and 4 contradict two standing rules**, which need an explicit amendment, not a
   spec line: "No pro, premium, locks, or teased features in the UI. Absent features are absent"
   (project instructions) and the funnel law ("the free tier is the whole promised thing; no paid
   layer until the channel's trigger fires", trigger count 0). A sign-in button on the public site
   that leads to "request access" is a teased feature the day it ships.
2. **Agent's recommended split: premium is sync, not loss protection.** Free = this device +
   `persist()` + backup file export/import (built in Phase 1, $0) + a factual warning. Premium =
   automatic cloud backup and more than one device. A paywall on the only defence against a wipe
   turns the warning into the guilt lever the Joker rules ban.
3. **Warning copy is information, not fear.** Draft: "Progress is saved on this device. Browsers
   can clear it. Export a backup, or sign in to keep it in the cloud." Joker rules if he says it.
4. **Request access stores emails** → `access_requests` table, insert-only for anyone, no read;
   one line on the screen saying what happens to the email. (Alternative: mailto, nothing stored.)
5. **Cost line.** Free plan now ($0; pauses after a week with no activity; no backups — the phone
   and export files stay the copies). Pro ($25/month) when a paid tier exists.
6. **Standing constraints still to amend in writing:** "$0 runtime, no server", "local by
   default; sync opt-in and named". Offline-first for the drill is kept: the drill never waits on
   the network.

**Open question to the learner (Phase 2, first):** until a paid tier exists, does the public site
show the sign-in / request-access button (amends "absent is absent"), or does it appear only for
the learner (e.g. a URL only he knows)?

**Falsified by.** Phase 1: Today after restore ≠ `40 due · 0 new` on 12-06, or `/time` disagreeing
with `results.md` for days 1–18. Phase 3: a clean browser, signed in and restored, disagreeing
with the phone on any day.
