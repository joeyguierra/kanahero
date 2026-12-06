# results — real-world measurement

Every number here is measured, once, as it happened. Nothing rounded, nothing re-taken.
Read this BEFORE workshopping anything new. Data beats doctrine: if a number here contradicts
a doctrine test, the conflict gets surfaced, not ignored.

## Definitions
- **Drill day:** one completed Kana Hero session with at least one graded item. Minutes logged.
- **Mock:** official JLPT N5 sample workbook, 言語知識（文字・語彙）section only, timed, no
  lookup, guesses marked. Source: https://www.jlpt.jp/samples/pdf/N5-mondai.pdf
  The sample section has **8 items** (もんだい1–4, two each). Denominator is 8.
- **Meaning recognition:** words pulled by the learner from the section, Japanese shown →
  write the English. Measures meaning, not production.
- **Production check:** English meaning only → handwrite the Japanese as printed. 10 min.
- **Writing recall (ledger):** the drill's own self-graded `ok` on the *first* attempt of a word
  in a session, for words introduced on an earlier day. Measures production only — see the
  2026-11-16 receptive probe for why that is not word knowledge.
- **Receptive probe (cold, paper):** before drilling, the word is shown as written (kanji or
  kana), nothing else; learner says reading + meaning aloud, scores himself, model checks.
  Kanji words scored on reading AND meaning; kana words on meaning.

- **Slip:** the learner knew the answer (said it aloud or names it at once) but the hand wrote
  something else — a wrong kana, a dropped mark, a dropped part of a form. Scored ✓ on the learner's
  confirmation, never moved forward in the schedule, and tagged **[slip]** so slips can be counted.
  Earlier cases logged before the tag: 五 → こ (d6), 入れる → じれる (d9), バ for べ (night 1).
  Form slips count too: a form recognised in English but written with a part missing.
- **Parked words** (`decisions.md` 2026-11-29, "Closed-set words are parked"; **not shipped yet —
  ship date: —**). From the ship date, 31 of the 210 list words (16 numbers, 15 demonstratives) are
  never dealt by the drill. How the numbers read from that day:
  - **Words introduced** still counts every word ever shown, parked or not, and each log line adds
    "of which parked: n".
  - **The queue** is 179 words, not 210. Pace is counted on the queue: words not yet shown,
    parked words left out.
  - **Writing recall (ledger)** no longer includes parked words. First-try numbers from the ship
    date are not like-for-like with earlier days; say so when comparing across it.
  - **Receptive probe / pre-drill check:** unchanged. Parked words that were shown stay in it.
  - A parked word's ledger rows are kept and simply stop at the ship date.
- **Time per day:** every part timed separately (stopwatch on paper; drill from the ledger
  session `startTs`→`endTs`), then summed. "—" = not timed; totals count measured parts only and
  never fill a gap with an estimate.

## Baseline — 2026-11-14, 01:51–02:30
- **Mock 文字・語彙: 5 / 8** · 5 guessed (items 1, 2, 3, 7, 8) · 3 guesses right (1, 2, 8) ·
  8 min used. Wrong: item 3 (guess, 外 — narrowed to 2 vs 4 by familiarity, picked the wrong
  single-stroke variant), item 5 (confident, タクシーに＋のる collocation), item 7 (guess, つとめる).
  Item 3 was first graded ✓ from a screenshot misread; learner checked the official key → 4.
  Item 4 (ホテル) confident: "a very common word… weird that the question wrote hoteru in
  hiragana"; also knew ゆうめい. Counts as known, not guessed.
- **Meaning recognition: 18 / 20** (2 half: かいもの written かじもの, "things to buy";
  やすんで glossed "to close/off", actual: resting). Learner chose the 20 words himself from
  the section; chose no kanji words; skipped ゆうべ, 新しい, 電気, そと, つける, まつ, つとめる.
- **Production check: 17 / 20** · 1 miss · 2 unclear · 9 min. Learner's own 20 (all kana,
  no kanji), English → handwrite, originals covered.
  Miss: ゆうめい written ゆめい (long vowel dropped; パーティ had the same slip in recognition
  round, fixed here). Unclear: はいりました (い reads as じ — recurring), やすむ (final kana
  reads お/ね, not む). Notes: あぶない dakuten faint, second attempt; small ィ in パーティー
  leans ト; かいもの corrected from earlier かじもの.
  Finding: production of *known kana words* is near ceiling. The gap is not kana output; it is
  (a) the nine unknown words and (b) kanji, of which zero were attempted because the learner's
  list had none. Week-one plan should place kana sets as "already know" and move to kanji/words.
  Recurring ink issues to watch in the app's overlay: long vowels, い/じ, dakuten weight.
- **Days drilled in the 14 days before: 0.**
- Notes, learner's own words:
  - Item 1 (新しい→あたらしい): "I don't know what あたらしい means, I just recognize the word
    as familiar." Correct by familiarity, not knowledge.
  - Item 2 (電気→でんき): same. Familiar sound, no meaning, no kanji→sound link.
  - Pattern across 1 and 2: recognition by familiarity of the kana string, with neither the
    meaning nor the kanji attached. The mock scores this as correct. It is not knowledge.
  - Item 3 (そと→外): "both 2 and 4 were my options… they looked the most right, perhaps from
    previous recognition in the wild — this is where immersion helps." Narrowed by familiarity,
    lost on a single stroke.
  - Item 4 (ほてる→ホテル): confident; known word; the hiragana spelling of a loanword read as
    the tell; also knew ゆうめい.
  - Item 5 (タクシーに のりました): "I was confident because I knew はいる; the difference between
    entering a building and boarding a taxi/train is what tripped me." Not a vocabulary miss:
    a verb+particle+noun collocation (sentence unit).
  - Item 6 (うるさい): "I knew all the words in the question and was able to translate the whole
    sentence; I know all the choices besides くらい; confident because the image had a guy
    playing guitar." Fully known. Gap noted: くらい (dark).
  - Item 7 (つとめて います): "I knew every choice, I just didn't know つとめる." Target word
    unknown, all four paraphrase words known.
  - Item 8 (ゆうべ): "I knew most words besides ゆうべ and おととい." Guessed right; target
    unknown. Gaps: ゆうべ (last night), おととい (day before yesterday).
  - Finding: in both もんだい4 items every word was known except the one the item turned on, and
    both were words the learner skipped when pulling his own 20. Self-selected word lists
    measure what is already known. The app, not the learner, picks what gets drilled.
- **Unknown-word list from this mock** (seed for the first N5 word set): 新しい, 電気, 外,
  つける, つとめる, ゆうべ, おととい, くらい, のる (collocation に のる).
- Handwriting legibility (model read of the sheet): 19/20 kana readable at once;
  う in ゆうめい reads as ラ, い in かいもの reads as じ, dakuten on デ faint,
  パーティ missing long vowel.

## Baseline 2 — grammar, reading, listening — 2026-11-23
- **Source:** official N5 sample (same set as Baseline 1): `N5-mondai.pdf` 言語知識（文法）・読解,
  `N5Sample.mp3` 聴解, scored with `N5-seikai.pdf`. Timed, no lookup, guesses marked, audio once.
- **文法・読解: 8 / 13** · 34:44 · 12 of 13 guessed. Learner's grading checked against the key: correct.
  - **Grammar (もんだい1–3, items 1–9): 4 / 9.** ✓ 2 6 7 9 (all guessed) · ✗ 1 3 4 5 8.
    Item 1 the only unguessed answer, and wrong: chose に for へや（の）そうじ.
    Items 3–4 (★ sentence-order, もんだい2): blind — learner did not understand the instructions
    or the ★. These measure instruction-reading, not grammar.
  - **Reading (もんだい4–6, items 10–13): 4 / 4,** all guessed. n = 4; not read as a strength.
  - 12 guesses → 7 right, vs ~3 expected at chance: partial knowledge (recognised words), not
    blind guessing.
- **聴解: 2 / 4** (sample has one item per type; ~10 min). もんだい1 1ばん ✓, もんだい2 1ばん ✓
  (both confident, picture choices) · もんだい3 2ばん ✗ (g), もんだい4 1ばん ✗ (g) — both missed
  where the choices are heard, not printed.
- Learner: "I barely understand the instructions"; many words unknown, some recognised.
- **Weakest measured: grammar (44%)**, listening close (50%, n = 4). Particles are the confident
  miss on both mocks (Baseline 1 item 5 タクシーに のる; Baseline 2 item 1 の/に).
- **Contamination:** the 13 items are being reviewed item by item with answers from 11-23, so this
  sample can no longer re-measure grammar. The sealed check below is the falsifier instead.
- **Sealed particle check, baseline (model-written, 8 items, key in `docs/sealed-particle-check.md`):
  5 / 7** · 0 marked as guesses · item 5 **voided** (two valid answers: ホテルの / ホテルで パン —
  item defect, not learner error). ✗ 7, 8. Retest on or after 2026-12-21, same items, same rules.

## Log
<!-- one line per drill day: date · set · items due/done/missed · minutes -->
<!-- source: app ledger export (kanahero-ledger-2026-11-16.json). Times UTC+7. -->
- **Day 1 — 2026-11-15** · N5 week-1 · 2 sessions · 20 fresh words, 0 due ·
  25 attempts, 20 ✓ / 5 ✗ · **9.6 min** (12:22–12:28, 5.3 min · 13:44–13:48, 4.3 min)
  - Session 1: due 0 · fresh 10 · done 14 · missed 4. Session 2: due 0 · fresh 10 · done 11 · missed 1.
  - First-try ✓ on new words: 17 / 20. First-try ✗: 言う (76 s), それ, やる (104 s).
  - Median 16.6 s per attempt.
- **Day 2 — 2026-11-16** · N5 week-1 · 1 session (17:22–17:40) · due 20 · fresh 10 ·
  done 46 · missed 16 · **18.5 min**
  - **Writing recall, day-1 words, first try: 11 / 20.**
    ✓ する パン つける いい それ ある 人 バス これ 一 ゆうべ ·
    ✗ 何 あの 言う 行く 外 来る もう 見る やる.
    Day-1 first-try ✓ that held overnight: 10 / 17. Day-1 first-try ✗ that held: 1 / 3 (それ).
    言う and やる ✗ on first try both days; 言う slowest item both days (76 s, 83 s).
    何 and 見る needed 3 attempts.
  - New words first try: 6 / 10. ✗ なる 今 食べる 新しい (all ✓ by end of session).
  - All 46 attempts: 30 ✓ / 16 ✗. Median 16.9 s per attempt (day 1: 16.6 s).

- **Day 3 — 2026-11-17** · N5 week-1 · 1 session (12:54–13:09), after the day-3 probe ·
  due 19 · fresh 10 · done 38 · missed 9 · **14.8 min**
  - **Writing recall, due words, first try: 16 / 19.** ✗ やる 食べる 新しい.
    Not due today (scheduler): する パン つける いい それ ある 人 バス これ 一 ゆうべ.
    Caveat: the probe ran minutes before — reading/meaning had just been retrieved and corrected.
  - New words first try: 9 / 10. ✗ 後 — 6 attempts, ✓ only on the last (39 s, 16 s, 39 s,
    32 s, 42 s, 31 s). Slowest-to-stick word so far.
  - New kanji words: 後 十 出る 三. New kana words: ほんとう わたし テレビ どう くらい この.
  - All 38 attempts: 29 ✓ / 9 ✗. Median 20.3 s per attempt.
  - "More" (extra session, learner-reported, ledger not exported): 1 fresh word, 違う ✓ first try.
    Learner then glossed it unprompted as "chigao — to be different": meaning ✓, reading off by
    one vowel (ちがう chigau). That is a same-day reading retrieval, so 違う counts as arm A.

- **Day 4 — 2026-11-18** · N5 week-1 · 1 session (15:47–16:01), after the day-4 check ·
  due 14 · fresh 10 · done 37 · missed 13 · **14.8 min**
  - **Writing recall, due words, first try: 13 / 14.** ✗ 後 (✓ on 2nd).
  - New words first try: 7 / 10. ✗ **多分** (5 attempts), **前** (6 attempts), **電気** (4 attempts).
    ✓ ここ 入る カメラ その そこ つとめる (71 s) できる.
    New kanji: 多分 入る 前 電気. New kana: ここ カメラ その そこ つとめる できる.
  - All 37 attempts: 24 ✓ / 13 ✗. Median 21.4 s per attempt.
  - Day-3 extra session confirmed in ledger: 13:26, 1 fresh word, ちがう ✓.

- **Day 5 — 2026-11-19** · N5 week-1 · 2 sessions, after the day-5 check · **17.3 min wall**
  (11:47–11:48, stopped after 4 items · 11:48–12:05, 16.4 min). Session 2: due 18 · fresh 8 ·
  done 32 · missed 6. One item (ある, 220 s) is a pause, not recall time.
  - **Writing recall, due words, first try: 21 / 22** (both sessions). ✗ 多分 (✓ on 2nd).
    いい: ledger says ✗ (8 s, session 1, session stopped right after); **learner-reported mis-tap —
    written correctly, graded wrong.** Counted ✓; ledger row left as exported (20 / 22 raw). Day-2/3 batch back after 3 days: する パン つける それ ある 人 バス これ 一 ゆうべ ✓.
  - New words first try: 6 / 8 (app dealt 8 fresh, not 10). ✗ **話** (3 attempts), **書く** (4).
    ✓ みんな 入れる パーティー けっこう おいしい 五.
    New kanji: 話 入れる 書く 五. New kana: みんな パーティー けっこう おいしい.
  - All 36 attempts: 29 ✓ / 7 ✗. Median 20.4 s.
  - Grammar + listening baseline: deferred by learner to week 2; bedtime routine starts then.

- **Day 6 — 2026-11-20** · N5 week-1 · 1 session (17:34–17:50), after the day-6 check ·
  due 26 · fresh 4 · done 41 · missed 11 · **16.5 min**
  - **Writing recall, due words, first try: 18 / 26.** ✗ あの 言う 行く (✗ twice) 来る いる けっこう
    書く 五 (8 s — likely the dakuten slip again).
    Week-1 verbs 言う 行く 来る all ✗ in writing after a 3-day gap, while all three were ✓ on
    reading in the checks. Writing and reading are drifting separately (cf. research/02).
  - New words first try: 3 / 4 (app dealt 4 fresh — due load is crowding out new words).
    ✓ おととい どこ とる · ✗ 買う (✓ on 2nd). New kanji: 買う only.
  - All 41 attempts: 30 ✓ / 11 ✗. Median 18.9 s.

- **Day 7 — 2026-11-21 · missed.** No pre-drill check, no drill, no ledger rows. First missed day.
  Effect: day-7 checks and day-6 new words' first check slide to day 8 (a 2-day gap, not 1 —
  day-6 first-probe numbers, incl. split word 買う, are not comparable to the 1-day ones).

- **Day 8 — 2026-11-22** · 1 session (19:04–19:13), after the day-8 check ·
  due 30 · **fresh 0** · done 30 · missed 0 · **8.8 min**
  - **Writing recall, due words, first try: 30 / 30.** Includes 言う 行く 来る (✗ in writing day 6)
    and おととい 買う とる (✗ on reading in this morning's check, corrected before the drill).
  - 言う: blank on reading in the morning check, ✓ in writing an hour later — the day-2 split again
    (writing ≠ reading), this time with the morning correction in between.
  - **No new words dealt — by design.** `lib/schedule.ts`: `PILE_MAX = 30`, due first, fresh only
    in the room left (rule 2). Due was 30 (day 7 missed → held words piled up), so fresh = 0.
    Effect: no split words today; no first-check words tomorrow.
    Arithmetic, not yet measured: on ladder 1·3·7·14·30 each learned word costs ~5 reviews, so at
    steady state due ≈ 5 × fresh and 6 × fresh ≈ 30 → **~5 new words/day**, fewer with misses.
    At that pace the N5 list (`public/words/n5.json`, 210 words) takes ~6 weeks after week 1.
    A pace question for doctrine, not a build item.
  - Median per attempt ~11 s; 新しい 116 s is a pause.

- **Day 9 — 2026-11-23** (week 2, Mon) · 1 session (16:39–16:50), after the day-9 check ·
  due 12 · fresh 10 · done 28 · missed 6 · **10.4 min**
  - **Writing recall, due words, first try: 12 / 12.** 前 そこ 電気 つとめる できる いい 多分 話 みんな
    入れる パーティー おいしい.
  - **New words first try: 6 / 10.** ✓ クラス ゆうめい 四 つかう もつ しる ·
    ✗ **飲む** (3 attempts), **だいじょうぶ** (2), **聞く** (2), **先** (3).
    New kanji: 飲む 聞く 四 先. New kana: クラス ゆうめい つかう もつ しる だいじょうぶ.
  - All 28 attempts: 22 ✓ / 6 ✗. Median 17.2 s. Words introduced to date: 73.
  - First fresh words since day 6 (pile had room: due 12).

- **Day 10 — 2026-11-24** (week 2, Tue) · 1 session (12:10–12:21), after the day-10 check ·
  due 10 · fresh 10 · done 28 · missed 8 · **11.1 min**
  - **Writing recall, due words, first try: 7 / 10.** ✓ 飲む クラス だいじょうぶ 聞く ゆうめい 四 しる ·
    ✗ つかう (2 attempts) · もつ (2) · **先 (3)**.
    Writing vs reading split again: しる ✓ in writing, blank in the morning check.
    先 ✗ twice in the drill right after the 先生 study trial (shared kanji).
  - **New words first try: 8 / 10.** ✓ ゼロ こちら 日 ところ つくる じぶん 今日 まだ ·
    ✗ **先生** (2 attempts) · **時間** (4).
    New kanji: 先生 日 時間 今日. New kana: ゼロ こちら ところ つくる じぶん まだ.
  - All 28 attempts: 20 ✓ / 8 ✗. Median 22.0 s (day 9: 17.2). Words introduced to date: 83.

- **Day 11 — 2026-11-25** (week 2, Wed) · after the day-11 check · **page refreshed mid-drill.**
  Ledger has one session row (16:31:22–16:36:24, 5.0 min: due 5 · fresh 5 · done 13 · missed 3); the
  pre-refresh part (22 items, 16:23:32–16:30:39) has items but no session row.
  **Drill time 12.9 min wall clock** (first item's start 16:23:32 → last item 16:36:24; includes
  ~43 s reload gap). Writing time (sum of attempt ms) 12.2 min. Pile: 25 due + 5 new = 30.
  /time shows **5 min** for this day (it sums session rows; the pre-refresh part has none). This
  table's 12.9 is the corrected number. Cause: mobile pull-to-refresh while tracing the reveal
  (learner) → fix `spec/SPEC-fix-overscroll.md`.
  - **Writing recall, due words, first try: 21 / 25.** ✗ 言う (2 attempts) · 書く (2) · 先生 (1 — its
    requeue was lost in the refresh, never re-attempted) · 時間 (3).
    時間: blank in the morning check and ✗ twice in the drill — reading and writing both weak.
  - **New words first try: 4 / 5.** ✓ 中 ページ もの 出す · ✗ あまり (2). New kanji: 中 出す.
  - All 35 attempts: 29 ✓ / 6 ✗. Median 15.6 s (day 10: 22.0). Words introduced to date: 88.

- **Day 12 — 2026-11-26** (week 2, Thu) · 1 session (21:52:59–22:00:05), after the day-12 check ·
  due 19 · fresh 10 · done 30 · missed 1 · **7:06**
  - **Writing recall, due words, first try: 18 / 19.** ✗ あまり (2 attempts; also blank in the check).
    出す ✓ in writing, meaning blank in the check (writing/reading split again).
  - **New words first try: 10 / 10** (first perfect new set). 六 ぜんぶ また 八 あそこ 上 カレー よく 多い
    だれ. New kanji: 六 八 上 多い. Look-alike pair now both live: まだ (d10) / また (d12).
  - All 30 attempts: 29 ✓ / 1 ✗. Median 12.1 s (fastest yet; d11 15.6). Words introduced to date: 98.

- **Day 13 — 2026-11-27** (week 2, Fri) · 1 session (12:27:10–12:35:29), after the day-13 check ·
  due 29 · fresh 1 · done 32 · missed 2 · **8:18**
  - **Writing recall, due words, first try: 27 / 29.** ✗ ちょっと (2 attempts) · あそこ (2).
    Writing/reading split, both directions: 八 よく あまり ✓ in writing, all three blank in the morning
    check; あそこ ✓ in the check, ✗ in writing.
  - **New words: 1 / 1** (高い). The pile was nearly all reviews (29 due + 1 new = 30).
  - All 32 attempts: 30 ✓ / 2 ✗. Median 11.9 s (fastest yet). Words introduced to date: 99.
  - /time: the learner entered today's check (9:37) and morning (3:26, corrected from 9:26) on the
    phone — ahead of the 11-29 start in `decisions.md` 2026-11-24.

- **2026-11-28 (Sat) · rest.** First planned rest day (`decisions.md` 2026-11-22). No check, no
  drill, no night sheet. Not a numbered drill day. Learner considered a drill-only day and chose to
  hold fixed 6 days through 12-19 (`decisions.md`, amendment 2026-11-28). Day-13 new word 高い gets
  its first check on 11-29 after a 2-day gap (n = 1 for the rest-day test this week).

- **Day 14 — 2026-11-29** (week 3, Sun) · 1 session (14:09:50–14:20:17), after the day-14 check and
  set practice 1 · due 40 · fresh 0 · up 0 · done 43 · missed 3 · **10:26**
  - First drill on the kanji-upgrade build (`PILE_MAX` 40; session rows now carry `up`).
  - **Writing recall, due words, first try: 37 / 40.** ✗ つかう (2 attempts, first 44.5 s) · 高い (2) ·
    時間 (2 — also ✗ in writing on d11; ✓ in the last two checks).
    Writing/reading split: 高い ✓ in the morning check (reading + meaning), ✗ in writing — its first
    return, 2 days after introduction (rest day). ちょっと and あそこ (✗ d13) both ✓.
  - **New words: 0. Upgrades: 0.** The pile was 40 reviews after the rest day (0 fresh was expected:
    `decisions.md` 2026-11-22, held 11-28). Words introduced to date: 99 (unchanged since day 13).
  - All 43 attempts: 40 ✓ / 3 ✗. Median 12.6 s (d13: 11.9).
  - The export held **only 2026-11-29 rows** (2 time rows, 43 items, 1 session); earlier exports
    carried the whole ledger. To confirm with the learner: export changed, or history missing.
  - /time rows in the export: check 13:36 · set 3:33 (manual; the set slot shipped today).

- **Day 15 — 2026-11-30** (week 3, Mon) · 1 session (14:39:43–14:52:11), after the day-15 check,
  morning items and set practice 2 · due 25 · fresh 13 (10 new + 3 upgrades) · up 3 · done 43 ·
  missed 5 · **12:27**
  - **Writing recall, due words, first try: 25 / 25.** 時間 ✓ (24.8 s; ✗ on d11 and d14) · 高い ✓
    (✗ d14) · つかう ✓ (✗ d14).
  - **New words, first try (study trial): 9 / 10.** ✓ あれ いつ 一人 かえる 万 コーヒー すき 百 いちばん ·
    ✗ 学校 (4 attempts: ✗ ✗ ✗ ✓, 33–36 s each). New kanji: 一人 万 百 学校.
    **Words introduced to date: 109** (upgrades not counted).
  - **First kanji upgrades (3):** 分かる ✓ (1 attempt, 18.0 s) · 私 ✓ (1, 20.0 s) · **乗る ✗ ✗ ✓**
    (3 attempts, 38–46 s). Upgrade first try 2 / 3; attempts per upgrade 1 · 1 · 3. Same-day ordinary
    new kanji: 一人 1 · 万 1 · 百 1 · 学校 4 (`spec/SPEC-kanji-upgrade.md` §5 compares these at ~15
    upgrades). None of the three kana words (のる わかる わたし) was written today, as ruled.
  - All 43 attempts: 38 ✓ / 5 ✗. Median 13.7 s (d14: 12.6).
  - **Closed-set parking was not live for this drill** (`decisions.md` 2026-11-29 targeted "before
    the day-15 drill"; no code yet, spec uncommitted). Four of the 10 new-word slots went to words
    that decision parks: **あれ · 一人 · 万 · 百** — now shown (shown 23 · not shown 8 of the 31).
    Parked-to-be words also came as reviews: そこ 六 八.
  - Export again held only the day's rows (3 time rows, 43 items, 1 session).
  - /time rows in the export: check 10:49 · morning 6:03 · set 5:20.

- **Day 16 — 2026-12-01** (week 3, Tue) · 1 session (08:06:14–08:14:09), after the day-16 check,
  morning items and set practice 3 · due 9 · fresh 11 (10 new + 1 upgrade) · up 1 · done 24 ·
  missed 4 · **7:54**
  - **Closed-set parking is live** (commit `87447e9`): yesterday's あれ 一人 万 百 did not return and no
    number or demonstrative was dealt. The 9 due were yesterday's other six new words and the three
    upgrades, on their first return.
  - **Writing recall, due words, first try: 6 / 9.** ✓ 分かる いつ かえる コーヒー すき (47.0 s) いちばん ·
    ✗ 乗る (2 attempts) · 私 (2) · 学校 (2). 乗る and 私 were ✓ in the morning check (reading + meaning) —
    reading held, writing did not.
  - **Upgrades on their first return: 1 / 3** (分かる ✓; 乗る, 私 ✗ then ✓). Ordinary new kanji on first
    return: 学校 ✗ then ✓ (the other three are parked).
  - **New words, first try (study trial): 10 / 10.** いっしょ まつ 下 いや 大きい トイレ おく 小さい あげる
    おもしろい. New kanji: 下 大きい 小さい. **Words introduced to date: 119.**
  - **Upgrade 4: 暗い (from くらい) ✗ then ✓** (2 attempts, 30 s each). Upgrades to date: first try
    2 / 4; attempts 1 · 1 · 3 · 2.
  - All 24 attempts: 20 ✓ / 4 ✗. Median 16.6 s (d15: 13.7; a pile of young and new words).
  - The export held 11-30 and 12-01 rows (history now accumulates from 11-30; nothing earlier).
    /time rows: 11-30 night 28:00 · 12-01 check 6:09 · morning 6:37 · set 5:19.

- **Day 17 — 2026-12-02** (week 3, Wed) · 1 session (08:50:21–09:02:32), after the day-17 check,
  morning items and set practice 4 · due 22 · fresh 10 · up 0 · done 38 · missed 6 · **12:10**
  - **Writing recall, due words, first try: 21 / 22.** ✗ おく (2 attempts). ✓ on first try for all
    of yesterday's misses: 乗る (36.8 s) · 私 · 学校 (25.7 s) · 暗い (39.3 s).
    Check / drill split the other way round today: 下 いや 小さい 暗い were ✗ in the morning check and
    ✓ in writing ~2 h later — after the check's correction, so not independent.
  - **New words, first try (study trial): 8 / 10.** ✓ はやい お金 たいへん バター 目 いろいろ おわる こども ·
    ✗ 会う (3 attempts: ✗ ✗ ✓) · ✗ 安い (4 attempts: ✗ ✗ ✗ ✓). New kanji: お金 目 会う 安い.
    **Words introduced to date: 129.**
  - No upgrade today (up 0). Upgrades on their second return: 乗る 私 暗い all ✓ first try.
  - All 38 attempts: 32 ✓ / 6 ✗. Median 16.5 s (d16: 16.6).
  - /time rows in the export: 12-01 night 15:28 · 12-02 check 12:53 · morning 5:39 · set 5:01.
    Export holds 11-30 → 12-02.

- **Day 18 — 2026-12-03** (week 3, Thu) · 1 session (09:58:02–10:12:21), after the day-18 check,
  morning items and set practice 5 · due 14 · fresh 10 · up 0 · done 32 · missed 8 · **14:18**
  - **Writing recall, due words, first try: 13 / 14.** ✗ 安い (2 attempts; blank in the morning
    check, 4 attempts on d17). ✓ 会う (37.4 s) · 時間 (78.9 s — the slowest single write logged) ·
    目 いろいろ (both blank in the morning check, ✓ in writing after its correction).
  - **New words, first try (study trial): 7 / 10.** ✓ テスト わるい 手 しごと かわいい かかる おなじ ·
    ✗ 車 (2 attempts) · ✗ 会社 (3) · ✗ 読む (5: ✗ ✗ ✗ ✗ ✓ — the most attempts on one word so far).
    New kanji: 車 手 読む 会社 (1 / 4 first try). **Words introduced to date: 139.**
  - New kanji on the study trial, four batches: d15 3 / 4 · d16 3 / 3 · d17 2 / 4 · d18 1 / 4.
  - All 32 attempts: 24 ✓ / 8 ✗. Median 20.5 s (d17: 16.5; slowest since d10).
  - /time rows in the export: 12-02 night 21:54 · 12-03 check 13:59 · morning 9:46 · set 4:40.

- **Day 19 — 2026-12-04** (week 3, Fri) · **drill not logged: the export sent at 23:25 had
  `"rows": []`** — no items, no session, no time rows, and none of the 11-30 → 12-03 history that
  the 12-03 export carried. Whether a drill was done, and whether the schedule state survived, is
  not known at this entry. **Learner, 23:30: Today shows a fresh start — the schedule state is
  gone too.** **Learner, 12-05: he did drill on 12-04; those rows are lost and are not rebuilt (no record exists).** Restore from 16 exports: 642 rows, days 1–18 complete (`spec/SPEC-restore.md`). Cause as he saw it: phone storage full, export failed, then exported empty once space
  was freed (`decisions.md` 2026-12-04). Second loss of ledger history (first seen 11-29; `backlog.md`, short
  exports). The 12-03 export file is the only copy of 11-30 → 12-03.

- **Day 20 — 2026-12-06** (week 4, Sun) · **restore before the drill** (`spec/SPEC-restore.md`,
  commit `a9b29f0`). Learner imported the 11-27, 11-29 and 12-03 exports into the installed app
  (~06:25 ET). `/time` shows history from 11-15; **no 12-04 row** (Friday's drill is lost; learner
  confirmed the 12-04 export was empty, so it is treated as wiped). Today: **40 due · 0 new —
  matches the target.** **First card was 乗る, not 分かる** as computed (乗る is 24th in the agent's
  replay; 分かる due since 12-04). Unexplained; nothing in the loop reorders the queue. Learner
  drilled on it (agent's call: safe — every grade is a ledger row and the schedule can be rebuilt
  from the ledger). The `storage:` line on `/time` was not recorded.
  - Drill: **to log from the first post-restore export** (week 4 chat). That export's row order
    shows what was dealt; compare it with the agent's expected queue (handoff §2).

## Time per day
<!-- added 2026-11-24 at the learner's request. All times m:ss (learner, 2026-11-26: no decimal minutes). Drill = ledger sessions summed.
     Check = pre-drill check. Morning = the nightly point's morning items. Split A = same-day
     arm-A check. Night = nightly sheet (A–D + any sealed check). — = not timed. -->
| Day | Date | Check | Morning | Drill | Split A | Night | Set | **Total (measured)** |
|---|---|---|---|---|---|---|---|---|
| 1 | 11-15 | — | — | 9:38 | — | — | | **9:38** |
| 2 | 11-16 | — | — | 18:28 | — | — | | **18:28** |
| 3 | 11-17 | — | — | 15:08 | — | — | | **15:08** |
| 4 | 11-18 | — | — | 14:49 | — | — | | **14:49** |
| 5 | 11-19 | — | — | 17:17 | — | — | | **17:17** |
| 6 | 11-20 | — | — | 16:29 | — | — | | **16:29** |
| 7 | 11-21 | missed | | | | | | **0:00** |
| 8 | 11-22 | 11:11 | — | 8:47 | — | — | | **19:58** |
| 9 | 11-23 | 8:55 | — | 10:24 | — | — (clock ~22:15 → after ~22:50, not timed) | | **19:19** |
| 10 | 11-24 | 8:00 | 5:34 | 11:05 | — | 17:06 | | **41:45** |
| 11 | 11-25 | 13:13 (check + morning combined; not split) | ↑ | 12:52 | ~0:05 (learner est. 3–6 s; not in total) | 16:26 | | **42:31** |
| 12 | 11-26 | 8:17 | 3:28 | 7:06 | 0:30 | 16:27 | | **35:48** |
| 13 | 11-27 | 9:37 | 3:26 | 8:18 | — (split ended) | 15:00 | | **36:21** |
| — | 11-28 | rest | | | | | | |
| 14 | 11-29 | 13:36 | none (rest night) | 10:26 | — | 32:00 | 3:33 (set 1, practice 1) | **59:35** |
| 15 | 11-30 | 10:49 | 6:03 | 12:27 | — | 28:00 | 5:20 (set 1, practice 2) | **62:39** |
| 16 | 12-01 | 6:09 | 6:37 | 7:54 | — | 15:28 | 5:19 (set 1, practice 3) | **41:27** |
| 17 | 12-02 | 12:53 | 5:39 | 12:10 | — | 21:54 | 5:01 (set 1, practice 4) | **57:37** |
| 18 | 12-03 | 13:59 | 9:46 | 14:18 | — | skipped | 4:40 (set 1, practice 5; computed from a 28:25 total) | **42:43** |
| 19 | 12-04 | 12:42 | none (night 10 skipped) | not known (empty export) | — | skipped | 2:49 (set 2, practice 1) | **15:31** (measured parts) |

- Checks before day 8 were untimed; the grammar/listening baseline (day 9) is a one-off and not in
  the table. From night 2 on, time the night sheet and the split A check.
- Set = ordered-set practice (from 2026-11-29, day 14), between the check and the drill. It has
  its own slot on `/time` from 2026-11-29 (`ORDERED SET` in the entry sheet, `SET` column).

## Probes
- **2026-11-16 (day 2, after drilling) — receptive probe, cold, all 30 words**
  - Learner's observation that started it: of 何 行く 外 来る 見る, he could write all five in the
    drill but read + gloss only 何 and 見る. "Even if I am able to write the words in the drill,
    it doesn't mean I remember the reading and meaning."
  - Drill prompt format (learner's description): kana-only words show **English meaning only**;
    kanji words show **meaning AND reading**. So for kanji words the drill never asks for
    the reading or meaning — both are given. Only the shape is recalled.
  - **Kanji words (12), reading + meaning: 7 / 12.** Meaning alone 9 / 12.
    Day-1 kanji words only: 4 / 8. (今 食べる 新しい were introduced the same day.)
    ✗ 行く (iku, go — blank) · 外 (soto, outside — blank) · 来る (kuru, come — blank) ·
    二 read "nichi" (= 日; meaning ✓) · 言う read "au" (= 会う; actual いう/yuu; meaning ✓).
  - **Kana words (18), meaning: 15 / 18.** Excluding loanwords パン バス ホテル: 12 / 15.
    Day-1 kana words only: 10 / 12.
    ✗ それ → "there" (actual: that; "there" is そこ) · やる → "to come (casual)" (actual: do/give) ·
    なる → "to come" (actual: become). いる → "exist (animals, things)": counted ✓ — "exist" is right
    but it is for living things only (ある for objects). Homophone 要る (need) exists; if the drill
    prompt for いる is "need", this is ✗ and kana becomes 14 / 18. Check prompt and amend.
  - **Prediction tested:** if the kanji prompt giving away reading + meaning is the cause, kana
    words (where producing the word = retrieving its sound) should score clearly above kanji
    words. **Held: 83% vs 58%** (day-1 words: 83% vs 50%). Small n, one day; same-day words inflate
    the kanji score.
  - Finding (provisional): writing recall ≠ word knowledge. For kanji words the drill's prompt
    supplies the reading and meaning, so they are re-read, not retrieved. Consistent with
    direction-specific learning (receptive vs productive vocabulary, Nation; Webb ~2009) and the
    testing effect (Roediger & Karpicke 2006) — citations to be verified into `docs/research/`
    before any spec rests on them.
  - Second pattern: verbs. Kanji misses except 外 and 二 were verbs (行く 来る 言う); both kana
    misses on meaning were verbs (やる なる), both glossed "come" while 来る itself was unknown.
    Basic motion/action verbs are collapsing into each other. Watch, not a build item.
  - **Retest:** day 3 (2026-11-17), same 30, cold, BEFORE drilling. Spec trigger: kanji words stay
    ≤ ~60% while kana words hold → write a spec for hiding the reading on kanji prompts, with this
    probe as its baseline and the same probe as its falsifier.
- **2026-11-17 (day 3, before drilling) — receptive probe retest, cold, same 30 words**
  - **Kanji words (12), reading + meaning: 11 / 12.** Readings 12 / 12. Meaning 11 / 12.
    ✗ 来る: reading kuru ✓, meaning blank (actual: come). All five day-2 misses fixed on reading
    (行く iku, 外 soto, 来る kuru, 二 ni, 言う iu).
  - **Kana words (18), meaning: 17 / 18.**
    ✗ やる → "to become (casual)" (actual: do/give — corrected on day 2, still wrong; now carries
    なる's meaning). それ and なる fixed. いる → "need or to exist": ✓ (both are real verbs:
    要る / 居る), resolving the day-2 open item.
  - **Spec trigger not met** (kanji stayed ≤ ~60%: no, 92%). No spec.
  - **Confound — the probe is not clean.** Day-2 misses were corrected in-session (model gave the
    answers). Between the two probes there was no drill: the only exposure was one cold retrieval
    + corrective feedback. So the jump (kanji 7 → 11 / 12) measures the probe+feedback, not the
    drill. Read: one retrieval with feedback fixed all 5 kanji-reading misses (4 of 5 with
    meaning) that two drill days of seeing the reading had not. Consistent with the testing effect; n = 5 words, one learner,
    one day.
  - The day-2 finding (kanji prompts supply reading + meaning, so the drill does not retrieve
    them) is **neither confirmed nor refuted** by this retest: the treatment changed.
  - Verb slot: "come" is unattached. Day 2 it sat on やる and なる; day 3 it is gone from both and
    still not on 来る. 来る + やる are the two open items.
  - **Clean test next:** kanji words introduced in day-3's drill, probed cold on day 4 before
    drilling, with no probe or feedback in between. That isolates drill-only reading retention.

- **2026-11-18 (day 4, before drilling) — pre-drill check, 19 words, paper (photo)**
  - **Part 1 — first check of day-3 new words: 9 / 11.**
    Kana 6 / 6: ほんとう really/true · わたし I/me · テレビ television · どう how · くらい dark · この this.
    Kanji 3 / 5: 十 じゅう ten ✓ (small kana reads more like ょ than ゅ — learner to confirm) ·
    出る でる go out ✓ · 三 さん three ✓ · **後 ✗ blank** · **違う ✗ blank**.
  - **Split, first read (n tiny, not a result):** A (same-day check) 出る ✓ 三 ✓ 違う ✗ = 2 / 3 ·
    B (untouched) 十 ✓ 後 ✗ = 1 / 2. 違う was recalled in chat on day 3 and blank on day 4.
  - **Part 2 — due by check history: 6 / 8.** ✓ やる (to do, casual — first ✓ after three
    misses) · 行く いく go · 二 に two · 言う いう say · それ that · なる become.
    ✗ **来る — blank** (reading and meaning; day 2 blank, day 3 reading only, day 4 blank) ·
    ✗ **外 — そと ✓, meaning "last night"** (= ゆうべ; actual: outside).
  - **Total 15 / 19 as given; 15 / 18 valid.** Correction (agent error): the app's word is
    **ちがう, kana only** (ledger), not 違う. The check showed a kanji the drill never taught, so
    item 7 is void. Part 1 valid score: **9 / 10**; new kanji 3 / 4. ちがう leaves the split
    (kana words are not in it): A = 出る ✓ 三 ✓ (2 / 2) · B = 十 ✓ 後 ✗ (1 / 2).
    Rule: build every check list from the ledger's `word` field, exactly as the drill shows it.
  - 来る is the first leech: 3 checks, never ✓ in full. Its kanji has three readings in common
    verb forms (く る · き ます · こ ない), which may be part of it. Not a build item; a note.
  - Ink: テレビ written with レ leaning ル.
  - Next check due: 後 違う 来る 外 (✗) + every day-3 new word ✓ today (first ✓ → 1 day) +
    day-4 new words. やる 行く 二 言う それ なる → day 7. Day-2/3 ✓✓ batch (20) → day 6.
  - Grammar + listening baseline: not yet taken.

- **2026-11-19 (day 5, before drilling) — pre-drill check, 23 words, paper (photo)**
  - **Part 1 — first check of day-4 new words: 7 / 10.**
    Kana 5 / 6: ここ here · カメラ camera · その that (before noun) · そこ there · できる "available /
    possible" (✓; core meaning is can / be able to) · **✗ つとめる blank** (= work for, be employed;
    also the baseline-mock miss, item 7).
    Kanji 2 / 4: 多分 たぶん probably ✓ · 電気 でんき electricity ✓ · **✗ 入る blank** (はいる, enter —
    known as kana はいる at baseline; kanji→reading link missing) · **✗ 前 blank** (まえ, front/before —
    ✓ in the same-day A check yesterday).
  - **Part 2 — second check: 9 / 9.** ほんとう 十 じゅう(ゅ clear) わたし 出る でる テレビ どう 三 さん くらい この.
  - **Part 3 — re-checks: 4 / 4.** 後 あと later ✓ · **来る くる to come ✓** (first full ✓ after three
    misses) · 外 そと outside ✓ · ちがう to be different ✓ (first valid check).
  - **Total 20 / 23.**
  - **Split, running (n tiny):** day 4 A 電気 ✓ 前 ✗ · B 多分 ✓ 入る ✗.
    Cumulative first-probe: **A 3 / 4 · B 2 / 4.**
  - Day 5 split, pairs by type — verbs 書く/入れる, other 話/五 (each pair one hard, one easy):
    **A = 話, 入れる · B = 書く, 五.**
    Arm A same-day check: 話 はなし "speak / story" ✓ (noun: talk, story; "speak" is 話す) ·
    入れる いれる ✓ reading, meaning blank ✗ (put in). A: 1 / 2.

- **2026-11-20 (day 6, before drilling) — pre-drill check, 30 words (cap), paper (photo)**
  - **Part 1 — first check of day-5 new words: 5 / 8.** Kana 3 / 4: みんな everyone · パーティー
    party · おいしい delicious ✓ · **✗ けっこう blank** (fine / quite / no thanks).
    Kanji 2 / 4: 話 はなし story ✓ · **✗ 入れる** いれる ✓ reading, meaning blank (put in) ·
    **✗ 書く blank** (かく, write) · 五 ご five ✓ — written こ; learner: knew ご, dropped the dakuten in ink (recurring, see baseline "dakuten weight").
  - **Part 2 — missed last time: 1 / 3.** 前 まえ front ✓ · **✗ 入る → いる "need"** (はいる, enter) ·
    **✗ つとめる blank** (third miss).
  - **Part 3 — one ✓ so far: 11 / 12.** ✓ 多分 ここ カメラ その そこ 電気 できる ちがう 来る 外 やる ·
    **✗ 後 blank** (あと; ✗ d4, ✓ d5, ✗ d6).
  - **Part 4 — day-2/3 ✓✓, back after 3 days: 7 / 7.** 何 なに (confirmed; ink of に leans た) 見る 人 一 今 食べる 新しい.
  - **Total 24 / 30.** 15 kana week-1 words overflowed the cap → day 7.
  - **Interference, first clear case:** 入る was read いる "need" the morning after 入れる (いれる)
    was learned. Same kanji, new reading learned on top of an unsteady old one.
  - **Leech watch:** つとめる (3 ✗), 後 (2 ✗ of 3), 入る (2 ✗).
  - **Split, running first-probe:** day 5 A 話 ✓ 入れる ✗ · B 書く ✗ 五 ✓.
    Cumulative: **A 4 / 6 · B 3 / 6.** Still small n.
  - Day 6 split: one new kanji (買う), unpaired → **B** (no same-day check). No A word today.
  - Scheduling slip (agent): やる was due day 5 and left off; checked day 6 ✓.

- **2026-11-22 (day 8, before drilling) — pre-drill check, 40 words (new cap), paper (photo)**
  - **Time: 11:11 for 40 words (≈ 17 s / word)** — first timed check; just over the ~10 min line
    in `decisions.md` (2026-11-20). One data point; decide on the median of the next 3.
  - **Part 1 — first check of day-6 new words (2-day gap, day 7 missed): 1 / 4.** どこ where ✓ ·
    **✗ おととい → "yesterday"** (day before yesterday; yesterday = きのう) · **✗ 買う blank** (かう, buy) ·
    **✗ とる blank** (take). Split: 買う (B) ✗ — logged, excluded from the 1-day comparison.
  - **Part 2 — missed last time: 6 / 6.** 入れる いれる put in · けっこう fine/(no) thanks · 書く かく
    write · 入る はいる enter · **つとめる work for (first ✓ after 3 ✗; ink め→ぬ)** · 後 あと later.
  - **Part 3 — one ✓ so far: 6 / 6.** 話 はなし · みんな · パーティー · おいしい · 五 ご (dakuten ✓) · 前 まえ.
  - **Part 4 — ✓✓ after a day-2 miss: 4 / 5.** 行く 二 それ なる ✓ · **✗ 言う blank** (いう, say;
    ✓ on days 3–4 and 4 checks running, ✗ in writing day 6 too).
  - **Part 5 — overdue since day 6: 14 / 15.** **✗ あの → "this (before noun)"** (that … over there;
    discussed day 6). Rest ✓.
  - **Part 6 — due today: 3 / 4.** ほんとう 十 三 ✓ · **✗ 出る → "outside"** (でる ✓; meaning go out —
    "outside" is 外; was ✓ "go out" on days 4–5).
  - **Total 34 / 40.**
  - Pattern: misses are now mostly *mix-ups inside a family*, not blanks — おととい/きのう,
    あの/この, 出る/外. The new words are pressing on the old ones (interference, as 入る/入れる on day 6).

- **2026-11-23 (day 9, before drilling) — pre-drill check, 29 words, paper (photo)**
  - **Time: 8:55 for 29 words (≈ 18 s / word).** Second timed check (day 8: 17 s / word).
  - **Total 29 / 29** — first perfect check. Kanji 11 / 11 (reading + meaning), kana 18 / 18.
  - All day-8 misses ✓: おととい 買う とる (1-day re-check after the 2-day gap), あの, 言う, 出る.
    Leeches ✓: 来る つとめる 後 言う. Family pairs ✓: 入る/入れる, あの/この, 出る/外.
  - Counted ✓ with notes: 入れる written じれる — ink of い leans じ (baseline pattern), learner
    confirmed い · 出る "to go outside" (list: to go out) · できる "possible" (N5 sense: can do).
  - Split first-probe: none today (no new words on day 8).

- **2026-11-24 (day 10, before drilling) — pre-drill check, 16 words, paper (photo)**
  - **Time: 8:00 for 16 words (≈ 30 s / word)** — slower than days 8–9 (17–18 s); the three blanks.
  - **Part 1 — first check of day-9 new words: 6 / 10.** Kanji 3 / 4: 飲む のむ drink ✓ · 聞く きく
    listen ✓ · 四 よん four ✓ · **✗ 先 さき ✓ reading, meaning "?"** (ahead — blank again after the
    day-9 A check + correction). Kana 3 / 6: クラス class · ゆうめい famous · だいじょうぶ it's OK ✓ ·
    **✗ つかう blank** (to use) · **✗ もつ blank** (to hold) · **✗ しる blank** (to know).
  - **Part 2 — ✓ once after a day-8 miss: 6 / 6.** おととい 買う かう 言う いう 出る でる "to exit" とる あの.
  - **Total 12 / 16.** All three kana misses are verbs, all blanks (verbs again, as weeks 1–2).
  - 先: reading held, meaning lost overnight twice (A check d9 blank → corrected → blank d10). One
    correction did not fix it, unlike the d2→d3 kanji readings. n = 1.
  - **Split first-probe, day 9:** A 飲む ✓ (flagged: extra exposure night 1) · 先 ✗ → A 1 / 2 ·
    B 四 ✓ · 聞く ✓ void → B 1 / 1. **Cumulative: A 5 / 8 · B 4 / 7.** Still inconclusive.
  - Next checks: 11-25 → 先 つかう もつ しる (✗) · 飲む 聞く 四 クラス ゆうめい だいじょうぶ (first ✓ → 1 day) ·
    前 話 みんな パーティー おいしい 五 (handoff) · + day-10 new words (先生 ゼロ こちら 日 ところ 時間
    つくる じぶん 今日 まだ) = 26. 11-26 → 入れる けっこう 書く 入る
    つとめる 後 どこ. 11-27 → 何 見る 人 一 今 食べる 新しい + おととい 買う とる あの 言う 出る. 11-28 rest:
    anything due slides to 11-29. 11-30 → わたし テレビ どう くらい この 外 来る やる ちがう 多分 ここ カメラ
    その そこ 電気 できる.

- **2026-11-25 (day 11, before drilling) — pre-drill check, 26 words, paper (photo)**
  - **Time: check + morning items 13:13 combined.** Check alone not recorded (learner forgot);
    learner estimate ~2 min for the morning items — an estimate, not logged as a split.
  - **Part 1 — first check of day-10 new words: 9 / 10.** Kanji 3 / 4: 先生 せんせい teacher ✓ ·
    日 ひ day ✓ · 今日 きょう today ✓ · **✗ 時間 blank** (じかん, time — ✓ in the A check ~1 day before).
    Kana 6 / 6: ゼロ · ところ place · つくる to make · じぶん self · まだ not yet · こちら "come here"
    (✓ with note: list = this way (polite); direction right, "come" is not in the word).
  - **Part 2 — missed yesterday: 3 / 4.** **先 さき ahead ✓** (first ✓ after 3 misses) · もつ to hold ✓ ·
    しる to know ✓ · **✗ つかう blank** (to use — second blank).
  - **Part 3 — first ✓ yesterday, 1-day gap: 6 / 6.** 飲む 聞く 四 クラス ゆうめい だいじょうぶ.
  - **Part 4 — ✓✓, 3-day gap: 6 / 6 pending 1.** 前 まえ · みんな · パーティー · おいしい · 五 ご (dakuten ✓) ·
    話 はなし ✓ **[slip]** — written はんし; learner said "hanashi" aloud while writing, the hand
    produced ん for な. Scheduled as ✓ (learner's call: no slot tomorrow).
  - **Total 24 / 26** (1 slip).
  - **Split first-probe, day 10:** A 先生 ✓ · 時間 ✗ → 1 / 2 · B 日 ✓ · 今日 ✓ → 2 / 2.
    **Cumulative: A 6 / 10 · B 6 / 9.** 時間 is the third A word right in the same-day check and lost
    overnight (前 d4, 時間 d10; 先 was blank in its A check).
  - Next checks: 11-26 → 入れる けっこう 書く 入る つとめる 後 どこ · 時間 つかう (✗) · 先 もつ しる (first ✓
    after ✗) · 先生 日 今日 ゼロ こちら ところ つくる じぶん まだ (first ✓) · + day-11 new words.
    11-27 → 何 見る 人 一 今 食べる 新しい · おととい 買う とる あの 言う 出る. 11-28 rest → 11-29 gains
    飲む 聞く 四 クラス ゆうめい だいじょうぶ (✓✓, 3 days). 11-30 unchanged. 12-02 → 前 話 みんな パーティー
    おいしい 五 (✓✓✓, 7 days; 話 → 11-26 if ✗).

- **2026-11-26 (day 12, before drilling) — pre-drill check, 26 words, paper (photo)**
  - **Time: 8:17 for 26 words (≈ 19 s / word).** Morning items timed separately: 3:28.
  - **Part 1 — first check of day-11 new words: 3 / 5.** 中 なか inside ✓ (か written with marks
    that read as が; learner confirmed なか) · ページ page ✓ · もの thing ✓ · **✗ 出す だす ✓ reading,
    meaning blank** (to take out — answered at once in the A check ~1 day before) · **✗ あまり blank**
    (not very).
  - **Part 2 — missed yesterday: 2 / 2.** 時間 じかん time · つかう to use (first ✓ after 2 blanks).
  - **Part 3 — ✓ after a miss, 1-day gap: 3 / 3.** 先 さき ahead (✓✓ now) · もつ · しる.
  - **Part 4 — first ✓ yesterday, 1-day gap: 9 / 9.** 先生 せんせい (い leans じ, baseline ink) · 日 ひ ·
    今日 きょう · ゼロ · こちら "this way" · ところ · つくる · じぶん · まだ.
  - **Part 5 — ✓✓, 3-day gap: 7 / 7.** 入れる いれる put in · けっこう fine/(no) thanks · 書く かく ·
    入る はいる go in/enter · つとめる work for · 後 あと later · どこ. 書く and 入る had a first reading
    crossed out and rewritten (self-corrected on paper; counted ✓).
  - **Total 24 / 26.**
  - **Split first-probe, day 11:** A 出す ✗ (meaning) · B 中 ✓. **Cumulative: A 6 / 11 · B 7 / 10.**
    Third time running an A word right in the same-day check is lost by morning (時間 d10, 出す d11;
    前 d4). B now ahead; still under the ~12–14 per arm read point.
  - Next checks: 11-27 → 何 見る 人 一 今 食べる 新しい · おととい 買う とる あの 言う 出る · 出す あまり (✗) ·
    中 ページ もの (first ✓) · 時間 つかう (✓ after ✗) · + day-12 new words. 11-28 rest. 11-29 → the
    11-29 batch (21) + 飲む 聞く 四 クラス ゆうめい だいじょうぶ + 先 もつ しる + 先生 日 今日 ゼロ こちら ところ
    つくる じぶん まだ (✓✓, 3 days) = 39 + anything due 11-28 → **over the 40 cap: oldest first, rest
    slides to 11-30.** 12-02 → 前 話 みんな パーティー おいしい 五. 12-03 → 入れる けっこう 書く 入る
    つとめる 後 どこ.

- **2026-11-27 (day 13, before drilling) — pre-drill check, 30 words, paper (photo)**
  - **Time: 9:37 for 30 words (≈ 19 s / word).** Morning items timed separately: 3:26.
  - **Part 1 — first check of day-12 new words: 8 / 10.** Kanji 3 / 4: 六 ろく six ✓ · 上 うえ up ✓ ·
    多い おおい many ✓ · **✗ 八 blank** (はち, eight). Kana 5 / 6: ぜんぶ everything · また again ·
    あそこ that place over there · カレー curry · だれ who ✓ · **✗ よく blank** (often / well).
  - **Part 2 — missed yesterday: 1 / 2.** 出す だす to take out ✓ · **✗ あまり blank** (third blank).
  - **Part 3 — 1-day gap: 5 / 5.** 中 なか (か again reads as が; confirmed なか yesterday) · ページ ·
    もの · 時間 じかん · つかう.
  - **Part 4 — 3-day+ gap: 12 / 13.** 何 なに · 見る みる look · 人 ひと (と written like て — ink) ·
    一 いち · 今 いま · 食べる たべる · 新しい あたらしい · おととい · 買う かう · あの "that thing … over
    there" (✓: noun slot left as "thing"; あの used right in #31 and night 4) · 言う いう · 出る でる exit /
    go out. **✗ とる "?"** (to take — second blank, first d8).
  - **Total 26 / 30.**
  - **Split first-probe, day 12:** A 六 ✓ · 多い ✓ → 2 / 2 · B 八 ✗ · 上 ✓ → 1 / 2.
    **Final: A 8 / 13 (62%) · B 8 / 12 (67%).** Read point reached → verdict in Experiments.
  - Next checks: 11-28 rest. **11-29:** the 11-29 batch (21) + 飲む 聞く 四 クラス ゆうめい だいじょうぶ +
    先 もつ しる + 先生 日 今日 ゼロ こちら ところ つくる じぶん まだ (39) + 八 よく あまり とる (✗) + 出す
    (✓ after ✗) + 六 上 多い ぜんぶ また あそこ カレー だれ (first ✓) + 高い (day-13 new, first check) = 53 → **cap 40,
    oldest due first, the rest slide to 11-30** (which already has 16 + 中 ページ もの 時間 つかう).
    12-04 → おととい 買う あの 言う 出る. 12-11 → 何 見る 人 一 今 食べる 新しい.

- **2026-11-27 (day 13, after drilling) — set-phrase meaning baseline, 32 phrases, in chat**
  - Not a pre-drill check and not in its schedule. Phrase shown as written (kana), learner typed the
    English meaning; untimed; "?" = blank. One pass, corrected after scoring.
  - The list is **not a standard list**: 32 phrases chosen and tiered by the agent's judgment
    (workshop on extending the word queue). The app's N5 pool (718 entries) holds almost no set
    phrases; MLC counts 46 greetings but its list could not be read.
  - **Daily core: 10 / 10.** おはようございます · こんにちは · こんばんは · おやすみなさい · さようなら ·
    じゃあ また · ありがとうございます · どういたしまして · すみません · ごめんなさい.
  - **Everyday situations: 9 / 12.** ✓ はじめまして · どうぞ よろしく おねがいします · こちらこそ ·
    おねがいします · いただきます · ごちそうさまでした · ただいま · おかえりなさい · おげんきですか.
    **✗ いってきます → "let's go"** (actual: I'm off, said by the one leaving home) ·
    **いってらっしゃい "?"** (see you, said to the one leaving) · **しつれいします "?"** (excuse me,
    entering or leaving).
  - **Less common, service and occasions: 7 / 10.** ✓ いらっしゃいませ · おめでとうございます · もしもし ·
    おつかれさまでした · おひさしぶりです · けっこうです · しょうしょう おまちください.
    **✗ おだいじに "?"** (get well soon) · **ごめんください "?"** (anyone home?) ·
    **いかがですか "?"** (how about it? / would you like some?).
  - **Total 26 / 32.**
  - Measures recognition of meaning only; says nothing about producing the phrases. The coming-home
    pair (ただいま / おかえりなさい) was known, the leaving pair (いってきます / いってらっしゃい) was not.
  - No rule, no night-sheet slot and no retest date attached (learner, 2026-11-27: "matters a
    little"; reference table only).

- **2026-11-29 (day 14, before drilling) — pre-drill check, 40 words, paper (photo)**
  - **Time: 13:36 for 40 words (≈ 20 s / word).** No morning items (11-28 rest, no night sheet).
    Second 40-word check; both over the ~10 min line (d8 11:11).
  - Built from check history without a fresh ledger export (no drill since day 13); spellings
    checked against the word data. 53 due → cap 40: 高い, then overdue from 11-28, then the oldest
    of the 11-29 batch. Slid to 11-30: 三 · 先 もつ しる · 先生 日 今日 ゼロ こちら ところ つくる じぶん まだ.
  - **Part 1 — first check of the day-13 new word, 2-day gap (rest day): 1 / 1.** 高い たかい
    expensive ✓. Rest-day test, week 1 of 4: n = 1 (d8, unplanned gap: 1 / 4).
  - **Part 2 — missed on 11-27: 2 / 4.** 八 はち eight ✓ · あまり not very ✓ (first ✓ after 3 blanks) ·
    **✗ よく blank** (often / well — second blank) · **✗ とる blank** (to take — third blank: d8, d13, d14).
  - **Part 3 — ✓ on 11-27, due 11-28, checked a day late: 9 / 9.** 出す だす to take out · 六 ろく ·
    上 うえ up (first reading crossed out, rewritten) · 多い おおい · ぜんぶ · また · あそこ · カレー · だれ.
  - **Part 4 — ✓✓, 3-day gap + 1: 6 / 6.** 飲む のむ · 聞く きく to listen · 四 よん · クラス · ゆうめい ·
    だいじょうぶ.
  - **Part 5 — 7-day gap: 19 / 20.** ✓ する パン つける いい ある ("have / to exist (things)") ·
    バス これ ゆうべ ちょっと ホテル いる のる わかる · 二 に · それ なる ほんとう · 十 じゅう.
    **✗ もう → "also"** (already; "also" is the particle も, night 3's point — a new family mix-up) ·
    行く "to go" ✓ **[slip]** — reading not written; learner confirmed いく in chat ("just forgot to
    write the kana"). Scheduled as ✓.
  - **Total 37 / 40** (1 slip).
  - Next checks: **11-30:** わたし テレビ どう くらい この 外 来る やる ちがう 多分 ここ カメラ その そこ 電気
    できる (16) + 中 ページ もの 時間 つかう + 三 先 もつ しる 先生 日 今日 ゼロ こちら ところ つくる じぶん まだ
    (slid) + よく とる もう (✗) + 高い 八 あまり (first ✓ / ✓ after ✗) = 40 before day-14 new words
    → over the cap again. 12-02 → 出す 六 上 多い ぜんぶ また あそこ カレー だれ + 前 話 みんな パーティー
    おいしい 五. 12-03 → 入れる けっこう 書く 入る つとめる 後 どこ. 12-04 → おととい 買う あの 言う 出る.
    12-06 → 飲む 聞く 四 クラス ゆうめい だいじょうぶ. 12-11 → 何 見る 人 一 今 食べる 新しい.
    12-13 → the 19 Part-5 ✓ words, 行く included (14-day gap).

- **2026-11-30 (day 15, before drilling) — pre-drill check, 40 words, paper (photo)**
  - **Time: 10:49 for 40 words (≈ 16 s / word).** Morning items timed separately: 6:03.
    Third 40-word check; all three over the ~10 min line (11:11 · 13:36 · 10:49).
  - Built from check history (day 14 had no new words, so no first check). Exactly 40 due, nothing
    slid. Parked words (`decisions.md` 2026-11-29, "Closed-set words are parked") stayed in the
    check by that decision's default.
  - **Total 40 / 40** — second perfect check (first: d9, 29 / 29). Kanji 13 / 13 (reading + meaning).
  - **Part 1 — missed on 11-29: 3 / 3.** よく often (first ✓ after 2 blanks) · とる to take (first ✓
    after 3 blanks) · もう already (✗ "also" yesterday).
  - **Part 2 — first ✓ on 11-29, 1-day gap: 3 / 3.** 高い たかい · 八 はち · あまり.
  - **Part 3 — slid from 11-29: 13 / 13.** 三 さん · 先 さき ahead · もつ · しる · 先生 せんせい · 日 ひ ·
    今日 きょう · ゼロ · こちら · ところ · つくる · じぶん "self" · まだ "not yet".
  - **Part 4 — ✓✓, 3-day gap: 5 / 5.** 中 なか · ページ · もの · 時間 じかん · つかう.
  - **Part 5 — 7-day gap: 16 / 16.** わたし テレビ どう くらい "dark" · この "this (noun)" · 外 そと ·
    来る くる to come · やる · ちがう · 多分 たぶん · ここ · カメラ · その "that (before noun)" · そこ
    "that place" · 電気 でんき · できる "possible / available" (✓ as d9: N5 sense is can do).
  - Next checks: **12-01:** よく とる もう + day-15 new words (あれ いつ 一人 かえる 万 コーヒー すき 百 いちばん 学校) +
    first check of the upgrades 乗る 分かる 私 (the kana のる わかる わたし then leave the check queue:
    drop のる わかる from 12-13 and わたし from 12-14) = 16. **12-02:** 出す 六 上 多い ぜんぶ また あそこ
    カレー だれ + 前 話 みんな パーティー おいしい 五. **12-03:** 入れる けっこう 書く 入る つとめる 後 どこ +
    高い 八 あまり. **12-04:** おととい 買う あの 言う 出る. 12-05 rest. **12-06:** 飲む 聞く 四 クラス ゆうめい
    だいじょうぶ. **12-07:** 先 もつ しる 先生 日 今日 ゼロ こちら ところ つくる じぶん まだ 中 ページ もの 時間
    つかう (7-day gap). 12-11 → 何 見る 人 一 今 食べる 新しい. 12-13 → the 19 words of 11-29 Part 5.
    **12-14:** 三 + the 16 words of today's Part 5 (14-day gap).
  - The cap overflow of 11-29 / 11-30 was the rest day's pile-up; the next four checks are 3–15
    words plus new ones.

- **2026-12-01 (day 16, before drilling) — pre-drill check, 16 words, paper (photo)**
  - **Time: 6:09 for 16 words (≈ 23 s / word).** Morning items timed separately: 6:37.
  - **Part 1 — first check of day-15 new words (10): 8 / 10 (learner's grade).** Kana 6 / 6: あれ "that thing
    over there" · いつ when · かえる "go home / finish" (go home ✓; "finish" is not a meaning) ·
    コーヒー · すき like · いちばん number one / best. Kanji: 百 ひゃく hundred ✓ ·
    **✗ 学校 → がこう** (がっこう; small っ missing after a crossed-out first try; meaning school ✓;
    learner: a miss) · **½ 一人** — reading written with a wrong first kana (reads like は with a mark; ひとり), meaning
    "1 person" ✓; learner: a slip, scores ½ **[slip]** · **½ 万** — "10 thousand" ✓, no reading written (まん); learner: "wasn't sure but I did voice it
    out" — scores ½.
  - **Part 2 — first check of the kanji upgrades: 3 / 3.** 乗る のる to ride · 分かる わかる to
    understand · 私 わたし I / me. The kana のる わかる わたし leave the check queue from today.
  - **Part 3 — ✓ on 11-30 after a miss, 1-day gap: 3 / 3.** よく often · とる to take · もう already.
  - **Total 14 / 16 (learner's grade: 13 + ½ 一人 + ½ 万; 学校 ✗).** Both ½ words return on 12-02 like
    every first-check word; counted as not yet ✓ on the ladder.
  - Learner, 2026-12-01: "I'm weak on forms" — will do a separate review of the form rules in
    another chat. **Not done on 12-01; moved to Sun 12-06, before week 4** (learner, 12-01 evening), so nights
    8–11 run without it. To log when done: date, minutes, what was covered.
  - Next checks: **12-02:** あれ いつ かえる コーヒー すき いちばん 百 一人 万 学校 乗る 分かる 私 (first ✓ or ✗,
    1 day either way) + 出す 六 上 多い ぜんぶ また あそこ カレー だれ + 前 話 みんな パーティー おいしい 五 +
    day-16 new words (いっしょ まつ 下 いや 大きい トイレ おく 小さい あげる おもしろい) + 暗い (upgrade,
    first check; くらい then leaves the queue) = 39. **12-03:** 入れる けっこう 書く 入る つとめる 後 どこ + 高い 八 あまり. **12-04:**
    おととい 買う あの 言う 出る + よく とる もう. 12-05 rest. 12-06 → 飲む 聞く 四 クラス ゆうめい だいじょうぶ.
    12-07 → the 17 words of 11-30 Parts 3–4. 12-11 → 何 見る 人 一 今 食べる 新しい. 12-13 → the 11-29
    Part-5 words less のる わかる (17). 12-14 → 三 + the 11-30 Part-5 words less わたし (15).

- **2026-12-02 (day 17, before drilling) — pre-drill check, 39 words, paper (photo)**
  - **Time: 12:53 for 39 words (≈ 20 s / word).** Morning items timed separately: 5:39.
  - **Part 1 — first check of day-16 new words (10): 7 / 10.** Kana 6 / 7: いっしょ together · まつ to
    wait · トイレ · おく to put down · あげる to give · おもしろい interesting ✓ · **✗ いや blank**
    (unpleasant). Kanji 1 / 3: 大きい おおきい big ✓ · **✗ 下** — reading "?" (した), meaning below ✓ ·
    **✗ 小さい → ちさい** (ちいさい; い dropped), meaning small ✓.
  - **Part 2 — first check of the upgrade 暗い: 0 / 1.** Blank on reading and meaning (くらい, dark).
    The kana くらい was ✓ "dark" on 11-30. くらい leaves the check queue; 暗い carries on.
  - **Part 3 — day-15 batch, second check (13): 13 / 13 (learner's grade, 2 slips).** ✓ 学校 がっこう (✗ yesterday) ·
    万 まん (½ yesterday) · 百 ひゃく · あれ · いつ · かえる "go home" · コーヒー · すき · いちばん · 乗る のる ·
    私 わたし. 一人 ✓ **[slip]** — written **ひとつ** (ひとり; "1 person" ✓); learner: a slip, counted. Second day
    running the reading came out wrong on paper (12-01: wrong first kana, ½). 分かる ✓ **[slip]** —
    "to understand", reading not written; learner: a slip, counted.
  - **Part 4 — 3-day and 7-day words: 15 / 15.** 出す だす · 六 ろく · 上 うえ · 多い おおい · ぜんぶ · また ·
    あそこ · カレー · だれ · 前 まえ · 話 はなし · みんな · パーティー · おいしい · 五 ご.
  - **Total 35 / 39 (2 slips).** Slips per check: 11-29 1 · 12-01 1 · 12-02 2.
  - Length sounds dropped in writing again: ちいさい → ちさい (with ゆめい, よび, ゆべ, す(い)ようび, がこう).
  - Next checks: **12-03:** 入れる けっこう 書く 入る つとめる 後 どこ + 高い 八 あまり + いっしょ まつ 大きい
    トイレ おく あげる おもしろい (first ✓) + 下 いや 小さい 暗い (✗) + 学校 万 一人 (first full ✓) +
    day-17 new words (はやい お金 たいへん バター 目 いろいろ 会う おわる 安い こども) = 34. **12-04:** おととい 買う あの 言う 出る + よく とる もう. 12-05 rest. **12-06:** 飲む 聞く
    四 クラス ゆうめい だいじょうぶ + あれ いつ かえる コーヒー すき いちばん 百 乗る 私 (✓✓, slid from 12-05) +
    分かる. 12-07 → the 17 words of 11-30 Parts 3–4. **12-09:** 出す 六 上 多い ぜんぶ また あそこ
    カレー だれ. 12-11 → 何 見る 人 一 今 食べる 新しい. 12-13 → 11-29 Part-5 words less のる わかる (17).
    12-14 → 三 + 11-30 Part-5 words less わたし くらい (14). **12-16:** 前 話 みんな パーティー おいしい 五.

- **2026-12-03 (day 18, before drilling) — pre-drill check, 34 words, paper (photo)**
  - **Time: 13:59 for 34 words (≈ 25 s / word — slowest yet).** Morning items timed separately: 9:46.
  - **Part 1 — first check of day-17 new words (10): 6 / 10.** Kana 5 / 6: はやい "early" · たいへん
    "tough / hard" · バター · おわる finish · こども child ✓ · **✗ いろいろ blank** (various).
    Kanji 1 / 4: お金 おかね money ✓ · **✗ 目 blank** (め, eye) · **✗ 会う blank** (あう, to meet) ·
    **✗ 安い blank** (やすい, cheap). 会う and 安い were also the two drill misses (3 and 4 attempts).
  - **First checks of new words, three days running: 8 / 10 → 7 / 10 → 6 / 10** (d15, d16, d17
    batches); new kanji 1 / 4 (+ 2 halves) → 1 / 3 → 1 / 4.
    In range of earlier first checks (9/10 · 7/10 · 5/8 · 3/5 · 8/10): not a decline that can be read
    yet. The written line is `research/06` → Falsifiers: under ~60% **for a week** (agent's
    reasoning there, no study behind it). The agent's "6 / 10 tomorrow → cap spec" of 12-03 is
    withdrawn; "new words only while first checks hold" was never a decision (research/06 proposal).
  - **Part 2 — missed on 12-02: 2 / 4.** 下 した "down" ✓ · いや unpleasant ✓ · **✗ 小さい → ちさい**
    again (ちいさい; meaning ✓) · **✗ 暗い blank** again (second blank on the upgrade).
  - **Part 3 — first ✓ on 12-02, 1-day gap: 7 / 7 (1 slip).** いっしょ · まつ · トイレ · おく · あげる ·
    おもしろい ✓ · 大きい ✓ **[slip]** — "big", reading not written (おおきい; written on 12-02); learner: a slip,
    counted.
  - **Part 4 — 学校 万 一人, after their first full ✓: 3 / 3.** 学校 がっこう · 万 まん · 一人 **ひとり**
    (reading right on paper for the first time).
  - **Part 5 — 3-day and 7-day words: 10 / 10.** 入れる いれる · けっこう fine · 書く かく · 入る はいる ·
    つとめる · 後 あと later · どこ · 高い たかい · 八 はち (a stray mark after ち in the photo) · あまり.
  - **Total 28 / 34 (1 slip).** The learner headed the page 木曜日, unprompted and correct.
  - Next checks: **12-04:** おととい 買う あの 言う 出る + よく とる もう + はやい お金 たいへん バター おわる
    こども 下 いや (first ✓) + 目 いろいろ 会う 安い 小さい 暗い (✗) + day-18 new words
    (車 テスト わるい 手 しごと 読む かわいい かかる 会社 おなじ) = 30. 12-05 rest.
    **12-06:** 飲む 聞く 四 クラス ゆうめい だいじょうぶ + あれ いつ かえる コーヒー すき いちばん 百 乗る 私 分かる +
    いっしょ まつ トイレ おく あげる おもしろい 大きい + 学校 万 一人 (26) + what slides from 12-05.
    12-07 → the 17 words of 11-30 Parts 3–4. 12-09 → 出す 六 上 多い ぜんぶ また あそこ カレー だれ.
    **12-10:** 高い 八 あまり. 12-11 → 何 見る 人 一 今 食べる 新しい. 12-13 · 12-14 · 12-16 as before.
    **12-17:** 入れる けっこう 書く 入る つとめる 後 どこ (14-day gap).

- **2026-12-04 (day 19, before drilling) — pre-drill check, 32 words, paper (photo)**
  - **Time: 12:42 for 32 words (≈ 24 s / word).** No morning items (night 10 skipped). Four words
    (目 いろいろ 会う 小さい) were left out of the first pass (11:02) and answered at the end; the
    learner's numbers differ from the list, scored by word.
  - **Part 1 — first check of day-18 new words (10): 8 / 10.** Kana 5 / 6: テスト · わるい bad · しごと
    work / job · かわいい cute · おなじ same ✓ · **✗ かかる blank** (to take time or money).
    Kanji 3 / 4: 車 くるま car · 手 て hand · 会社 かいしゃ company (after a crossed-out try) ✓ ·
    **✗ 読む blank** (よむ, to read; 5 attempts in the d18 drill).
    First checks, four days: 8 → 7 → 6 → 8 of 10; new kanji 1/4 · 1/3 · 1/4 · 3/4.
  - **Part 2 — missed on 12-03: 3 / 6.** いろいろ various ✓ · 会う あう to meet ✓ · 安い やすい cheap ✓ ·
    **✗ 目 blank** (め, eye — second blank) · **✗ 小さい → ちさい** (ちいさい; third time, the same
    spelling each day; meaning ✓) · **✗ 暗い blank** (くらい, dark — third blank on the upgrade; ✓ in
    writing on 12-02).
  - **Part 3 — first ✓ on 12-03, 1-day gap: 8 / 8.** はやい early · お金 おかね · たいへん hard · バター ·
    おわる finish · こども · 下 した down · いや unpleasant.
  - **Part 4 — 3-day and 7-day words: 7 / 8.** おととい "the day before yesterday" (exact this time) ·
    買う かう · あの · 言う いう · 出る でる to exit · よく often · もう already ✓ ·
    **✗ とる blank** (to take — fourth blank: d8, d13, d14, d19; ✓ on 11-30 and 12-01).
  - **Total 26 / 32.** Page headed 金曜日 (correct).
  - Leech watch: とる (4 blanks in 6 checks) · 暗い (0 / 3) · 小さい (reading 0 / 3, same error) ·
    目 (0 / 2).
  - Next checks: 12-05 rest. **12-06:** 飲む 聞く 四 クラス ゆうめい だいじょうぶ + あれ いつ かえる コーヒー すき
    いちばん 百 乗る 私 分かる + いっしょ まつ トイレ おく あげる おもしろい 大きい + 学校 万 一人 (26) +
    車 テスト わるい 手 しごと かわいい 会社 おなじ + いろいろ 会う 安い (first ✓, slid from 12-05: 11) +
    読む かかる 目 小さい 暗い とる (✗: 6) + day-19 new words (first check after the 2-day rest gap)
    = 43 + new → **over the cap of 40: oldest due first, the rest slide to 12-07.**
    **12-07:** the 17 words of 11-30 Parts 3–4 + はやい お金 たいへん バター おわる こども 下 いや.
    12-09 → 出す 六 上 多い ぜんぶ また あそこ カレー だれ. 12-10 → 高い 八 あまり. **12-11:** 何 見る 人 一 今
    食べる 新しい + よく もう. 12-13 · 12-14 · 12-16 · 12-17 as before. **12-18:** おととい 買う あの 言う 出る.

- **2026-12-06 (day 20, week 4 day 1, before drilling) — pre-drill check, 40 words, paper (photo)**
  - **Time: 13:33 for 40 words (≈ 20 s / word).** No morning items (night 11 skipped). Learner is
    in Southeast Asia: Sat 12-05 was the rest day, this is Sunday morning local time.
  - Built at the cap of 40 from 43 due: 学校 万 一人 slid to 12-07 (agent's tie-break: the most
    recently scheduled of the due words). **Day-19 new words: unknown** — the day-19 drill was
    never logged and the learner cannot list them from memory (12-06); none are in this check.
  - **Part 1 — missed on 12-04: 5½ / 6.** かかる "to take (time, money, etc)" ✓ ·
    目 め eye ✓ (first ✓ after 2 blanks) · **小さい ちいさい** small ✓ (first right spelling after
    ちさい three days running; one crossed-out start) · 暗い くらい dark ✓ (first ✓ after 3 blanks) ·
    とる to take ✓ · **½ 読む** — "to read" ✓, reading not written (よむ); learner: scores ½. Blank on 12-04.
  - **Part 2 — first ✓ on 12-04, 2-day gap (rest day): 11 / 11.** 車 くるま · テスト · わるい bad ·
    手 て · しごと work · かわいい cute · 会社 かいしゃ · おなじ same · いろいろ various · 会う あう ·
    安い やすい.
  - **Part 3 — ✓✓, slid from 12-05: 10 / 10.** あれ "that… over there" · いつ · かえる to go home ·
    コーヒー · すき · いちばん best / #1 · 百 ひゃく · 乗る のる · 私 わたし · 分かる わかる (reading
    written this time).
  - **Part 4 — 3-day and 7-day words: 13 / 13 (1 slip).** いっしょ · まつ · トイレ · おく to put down ·
    あげる · おもしろい funny / interesting · 大きい おおきい (reading written) · 飲む のむ · 四 よん ·
    クラス · ゆうめい · だいじょうぶ "all good" ✓ · 聞く ✓ **[slip]** — "to listen", reading not written (きく); learner: a slip, counted.
  - **Total 39.5 / 40 (learner's grade, 1 slip):** 38 with full answers + ½ 読む + 聞く as a slip.
    読む counts as not yet ✓ on the ladder and returns on 12-07.
  - Leech watch after today: とる ✓ · 暗い ✓ · 小さい ✓ · 目 ✓ — all four right in one check.
  - Page headed 12/4 日曜日 (the weekday is right; the date is 12-06).
  - Next checks (agent's reading of the ladder): **12-07:** the 17 words
    of 11-30 Parts 3–4 + はやい お金 たいへん バター おわる こども 下 いや + かかる 目 小さい 暗い とる
    (first ✓) + 読む (½) + 学校 万 一人 (slid) = 34. **12-09:** 出す 六 上 多い ぜんぶ また あそこ カレー だれ + 車 テスト
    わるい 手 しごと かわいい 会社 おなじ いろいろ 会う 安い. 12-10 → 高い 八 あまり. 12-11 → 何 見る 人 一 今
    食べる 新しい + よく もう. 12-12 rest. **12-13:** as before + あれ いつ かえる コーヒー すき いちばん 百 乗る
    私 分かる + いっしょ まつ トイレ おく あげる おもしろい 大きい. 12-14 · 12-16 · 12-17 · 12-18 as before.
    **12-20:** 飲む 聞く 四 クラス ゆうめい だいじょうぶ (14-day gap).

## Experiments
- **Split: same-day reading check, from 2026-11-17** (`decisions.md`, same date)
  - Each day's new kanji words split in pairs (matched by type), one of each pair to A, one to B.
  - **A:** cold reading + meaning check right after the drill, with correction.
  - **B:** untouched until the next day's pre-drill probe.
  - Measure: next-day first-probe score, A vs B. B is also the clean drill-only number.
  - Day 3: A = 三, 出る · B = 十, 後. (Pairs: numbers 三/十, other 出る/後.)
    Plus 違う → A (learner recalled it in chat right after the extra session; unpaired).
    **Void 2026-11-18:** the drill word is ちがう (kana only), so it is not in the split.
    Arm A same-day check (right after drill): 三 san, three ✓ · 出る deru, to go out ✓ ·
    違う chigao(→chigau), to be different — meaning ✓, reading ✗ by one vowel. A: 2 / 3 full.
  - Day 4: pairs matched by type — compounds 電気/多分, single kanji 前/入る.
    **A = 電気, 前 · B = 多分, 入る.** A drew both of the day's hardest single-session words
    (前 6 attempts, 電気 4); B has 多分 (5) and the easy 入る. Biased *against* A: if A still wins,
    the case is stronger.
    Arm A same-day check: 電気 でんき electricity ✓ · 前 まえ front ✓ (also "before"). A: 2 / 2.

  - Day 9: pairs by type — verbs 飲む/聞く, other 先/四. **A = 飲む, 先 · B = 聞く, 四.**
    A takes the two 3-attempt words (biased against A, as day 4).
    Arm A same-day check: 飲む のむ to drink ✓ · 先 さき ✓ reading, **meaning blank** (ahead;
    corrected in chat). A: 1 / 2 full.
    **Contamination (night 1, logged 2026-11-23):** 聞く (B) was used in the sealed forms check
    (聞くません) the same night → **聞く void** for the split; its next-day check is not drill-only.
    飲む (A) was used in the form ladder (飲みます): one extra exposure beyond the A check → kept,
    flagged; decide keep/void when the split is read. Rule added: `decisions.md` 2026-11-23,
    "Building check and sheet items".
    **First probe (d10):** A 飲む ✓ · 先 ✗ (meaning) · B 四 ✓ · 聞く ✓ (void). A 1 / 2 · B 1 / 1.
  - Day 10: new kanji 先生 日 時間 今日. **日 and 今日 share a kanji, so they go to the same arm**
    (a same-day check of one would expose the other — arm B must stay untouched). Not type-matched
    pairs this time. **A = 先生, 時間 · B = 日, 今日.** A takes both drill misses (先生 2, 時間 4);
    B both first-try ✓ — biased against A, as days 4 and 9.
    Arm A same-day check: 先生 せんせい teacher ✓ · 時間 じかん time ✓. A: 2 / 2.
    **First probe (d11):** A 先生 ✓ · 時間 ✗ (blank) · B 日 ✓ · 今日 ✓. A 1 / 2 · B 2 / 2.
  - Day 11: new kanji 中 出す (both ✓ first try), one pair. **A = 出す · B = 中.** 出す to A: verb,
    shares 出 with 出る (interference risk, d8 出る/外) — the likelier miss, so biased against A again.
    Arm A same-day check: 出す だす take out ✓. A: 1 / 1.
    **First probe (d12):** A 出す ✗ (reading ✓, meaning blank) · B 中 ✓. A 0 / 1 · B 1 / 1.
  - Day 12: pairs by type — numbers 六/八, other 上/多い (all four ✓ first try). **A = 六, 多い ·
    B = 八, 上.** A takes the two slower writes (多い 15.3 s, 六 8.6 s vs 八 8.4, 上 8.8) — biased against
    A as before. After d13's first probe: A 13 · B 12 words → read point reached.
    Arm A same-day check (0:30): 六 ろく six ✓ · 多い おおい many ✓. A: 2 / 2.
    **First probe (d13):** A 六 ✓ · 多い ✓ · B 八 ✗ · 上 ✓. A 2 / 2 · B 1 / 2.
  - **Verdict (2026-11-27, read point reached): A 8 / 13 (62%) · B 8 / 12 (67%) → A ≈ B.**
    Words by day: d3 A 2/2 B 1/2 · d4 A 1/2 B 1/2 · d5 A 1/2 B 1/2 · d9 A 1/2 B 1/1 (聞く void) ·
    d10 A 1/2 B 2/2 · d11 A 0/1 B 1/1 · d12 A 2/2 B 1/2. 買う (B, 2-day gap) excluded. With 飲む
    (flagged) voided: A 7 / 12 (58%). Either way no gain for A; A drew the harder words on 5 of 7 days,
    so a small A benefit can't be ruled out, but not a clear margin.
    Pattern inside A: 4 words right in the same-day check were lost by morning (前 d4, 入れる d5 —
    reading ✓ meaning ✗, 時間 d10, 出す d11). Same-day recall measures recency (Pyc & Rawson 2009, as
    cited in `decisions.md` 2026-11-17).
    **Per the decision's own rule ("if A ≈ B, drop the same-day check"): dropped from day 13.**
    No spec for a reading step in the drill. The next-day first check stays (it carried every number here).

## Nightly (trial, `decisions.md` 2026-11-23)
- **Night 1 — 2026-11-23, ~22:15 · point: に (go to / arrive / get on).** Paper, self-graded, model-checked.
  - **に itself: 8 / 8** understood (B) or placed (C).
  - **B, JP → EN, full sentence: 2 / 4.** ✓ 5 タクシーにのりました ("entered/ride the taxi" — hedged
    with はいる) · ✓ 7 へやに入りました, but furigana written はじ over 入 (actual はい) ·
    ✗ 4 あの人はホテルに来ました → "This person went" (あの = that; 来る = come — the open "come"
    item from day 3, still unattached) · ½ 6 何にのりますか → "What did you ride?" (ます is
    non-past: will ride).
  - **C, EN → JP handwritten: 2 / 4.** ✓ 10 わたしはホテルに来ました · ✓ 11 わたしのへやに行きます ·
    ✗ 8 今はパスにのりす (バス dakuten written as handakuten パ; ます → す) ·
    ✗ 9 その人はうちにかります (かります = borrow; target かえりました, past).
  - Every miss is a **verb** (meaning, form or tense), none a particle. Same pattern as the week-1
    checks (verbs collapsing into each other).

  - **Sealed forms check, baseline (night 1, ~22:40; key in `docs/sealed-forms-check.md`): 3 / 8** ·
    0 marked as guesses. ✓ わかりました · のりません · ありました.
    ✗ 言うません (いいません) · 見ません for "didn't see" (みませんでした) · します for "did" (しました) ·
    held-out 聞くません (ききません) · held-out 出りません (でませんでした).
    Two separate gaps: **(a) the ます stem** — dictionary form kept before ます on u-verbs (言う, 聞く),
    り over-applied to a drop-る verb (出る); right only on り-verbs わかる のる ある. **(b) past and
    negative-past** — ませんでした 0 / 2, "did" given as します. Learner's romaji for 12 read
    "wakarimasen"; the sheet says わかりました; sheet scored.

  - **Form ladder (night 1, ~22:50, right after reading the rule): 5 / 5 on form.**
    行きませんでした · 食べました · 言いました · しませんでした · 飲みます.
    Kana slip: 食べる / 食べました written with katakana **バ** for hiragana べ (cue copied the same
    way). Same-session, rule just read: not learning evidence; the morning form item is.

  - **Night 1 morning items (2026-11-24, after the d10 check, cold, handwritten).** Built by the
    agent that morning (checked against d9 new words, arm B, sealed items).
    ✓ 17 Everyone came to the party → みんなはパーティーに来ました · ✓ 18 I entered the hotel →
    わたしはホテルに入りました · ✗ 19 書く → didn't write → **書ませんでした** (target 書きませんでした).
    **Point 2 / 2 · form 0 / 1.** Form gap split: past-negative ending ✓ (was 0 / 2 in the sealed
    baseline), **ます stem ✗** — き dropped after the kanji (書 = か only; 書き = かき). Same stem gap as
    言うません / 聞くません. Time: 13:34 cumulative from check start (learner
    confirmed) → **≈ 5:34 for the 3 items.**

- **Night 2 — 2026-11-24, ~00:50 → 01:07 (11-25 clock) · point: Minna L1 は…です · じゃありません · か.**
  Paper, photo, model-checked. **Time 17:06** (whole sheet, A–D) — over the ~13 min estimate and the
  15-min line in the fixed-shape rule; one night, watch.
  Words checked before sending against day-10 new words (先生 ゼロ こちら 日 ところ 時間 つくる じぶん
  今日 まだ) and arm B (日, 今日); 聞く 出る kept out of D.
  - **B, JP → EN: 4 / 4.** わたしはゆうめいじゃありません · それはテレビですか · ほんとうですか ·
    ここはホテルじゃありません ("Here/this is not a hotel").
  - **C, EN → JP: 4 / 4.** 11 "Is this a hotel?" → ここはホテルですか (target これは; ここ = this place —
    natural for a building you are at; counted ✓, noted).
  - **D, forms: 5 / 5.** 書きました · 買いません · 来ませんでした · 入りました · 食べません.
    書きました ✓ — the stem the morning item missed (書ませんでした) ~12 h earlier. べ in 食べる now
    hiragana (night 1: katakana バ).
  - At ceiling: L1 is mostly words already known. The morning items are the measure, not this sheet.

  - **Night 2 morning items (2026-11-25, after the d11 check, cold, handwritten).**
    ✓ 27 That is not a camera → それはカメラじゃありません · ½ 28 Is that person over there famous? →
    **その人**はゆうめいですか (か question ✓; あの → その: "over there" is あの) · ✓ 29 とる → didn't take →
    とりませんでした (stem り ✓, past negative ✓).
    **Point (じゃありません / か) 2 / 2 · full sentences 1.5 / 2 · form 1 / 1.** Demonstratives are
    Minna L2 (night 4); あの/この/その is a known family mix-up (d8).

- **Night 3 — 2026-11-25, ~02:05 → 02:21 (11-26 clock) · point: Minna L1 の (N の N) · も.**
  Paper, photo, model-checked. **Time 16:26.** Learner labels sheets by night number (11-24 = night 2).
  Words checked before sending against day-11 new words (中 ページ もの 出す あまり) and arm B (中);
  聞く 出る kept out of D.
  - **B, JP → EN: 4 / 4.** クラスの時間 ("the class' time") · あの人も先生ですか · わたしのパンじゃ
    ありません · 今日はパーティーの日です.
  - **C, EN → JP: 4 / 4.** 先生のカメラ · わたしもゆうめいじゃありません · ホテルのバスですか ·
    これもわたしのパンです. の and も both placed right every time (6 / 6).
  - **D, forms: 4 / 5.** ✓ 飲みました · つかいません (photo looked like が; learner confirmed か — no slip) ·
    言いませんでした · つくりました. ✗ **いる → wasn't: いりません** (target いませんでした): two errors —
    (a) treated as a り-verb (いる is drop-る: i-sound before る), the same over-applied り as 出りません
    in the sealed baseline; (b) past dropped (wasn't → ません). ませんでした ✓ on 言う the same night.
  - Pattern after 3 nights: particle/sentence points at or near ceiling; the open gap is the drop-る
    stem (いる/出る), where the learner defaults to り.

  - **Night 3 morning items (2026-11-26, after the d12 check, cold, handwritten). Time 3:28.**
    27 That is my television → それはわたしの**テルビ**です (の ✓; テレビ written テルビ — レ/ル, known ink
    pair; **[slip]**, learner scores ½) · 28 That person over there is also famous → あの人も**ゆめい**です
    (も ✓, あの ✓; ゆうめい long vowel dropped — the exact baseline error; learner scores ½) ·
    ✓ 29 つける → didn't turn on → つけませんでした (drop-る stem ✓, past negative ✓).
    **Point (の / も) 2 / 2 · form 1 / 1 · learner's score 2 / 3** (27 ½ · 28 ½ · 29 1). Learner's
    rule here: a spelling slip inside a sentence costs half, even when known.

- **Night 4 — 2026-11-26, ~00:10 → 00:26 (11-27 clock) · point: Minna L2 これ/それ · この/その/あの
  (+ わたしの = mine).** Paper, photo, **self-graded in red: 11 / 13**, model-checked (agrees).
  **Time 16:27.** Words checked against day-12 new words (六 ぜんぶ また 八 あそこ 上 カレー よく 多い だれ)
  and arm B (八, 上); 聞く 出る kept out of D. あれ not yet in the drill → named, not used.
  - **B: 4 / 4.** それは何ですか ("What is that? (near you)") · このテレビはわたしのです · あの先生は
    ゆうめいです · そのクラスはいいですか.
  - **C: 3 / 4 (learner's grade).** ✓ これは何ですか · そのカメラはわたしのです · このパンはわたしの
    じゃありません. ✗ 10 あのホテルは新しい。 — です dropped. Correct casual Japanese; wrong for the
    sheet's polite register; learner marked ✗, kept. Demonstratives この/その/あの 4 / 4 right.
  - **D: 3 / 5.** ✓ 見ました · かえりませんでした (exception verb ✓) · 書きません.
    ✗ 13 いる → wasn't: **いません** — stem now ✓ (night 3: いりません), past dropped again.
    ✗ 15 つける → turned on: **つけりました** — り over-applied, though the morning item (~14 h earlier)
    had つけませんでした ✓.
  - Pattern: drop-る stem right 3 / 4 tonight but not stable (つける flipped ✓→✗ in a day). "wasn't" cue
    → ません on both tries (night 3, 4): the English past negative of be is read as present.

  - **Night 4 morning items (2026-11-27, after the d13 check, cold, handwritten). Time 3:26.**
    ✓ 31 That bus over there is new → あのバスは新しいです (あの ✓, です ✓ — dropped last night) ·
    ½ 32 This is not my camera → **このカメラはわたしのじゃありません** ("This camera is not mine" —
    correct Japanese, same idea; the item asked for これ standing alone: これはわたしのカメラじゃありません;
    learner may re-score) · ✓ 33 入れる → put in (past) → 入れました (drop-る past ✓; night 4 had つけりました).
    **2.5 / 3 · form 1 / 1.**

- **Night 5 — 2026-11-27, ~19:55 → 20:10 · point: Minna L3 ここ/そこ/あそこ · どこ.** Paper, photo,
  **self-graded in red: 10 / 13**, model-checked (agrees). **Time 15:00.** Last night in the fixed
  3·4·4·5 shape. Words checked against day-13 new (高い); 聞く 出る kept out of D.
  - **B: 4 / 4.** カメラはそこです · パーティーはどこですか · あそこはわたしのホテルです ("My hotel is
    over there") · ここはどこですか ("Where is this?").
  - **C: 4 / 4.** バスはどこですか · 先生はあそこです · カメラはそこですか · ここはクラスじゃありません.
    こ/そ/あ/ど place words 8 / 8 across B and C.
  - **D: 2 / 5.** ✓ いる → wasn't → **いませんでした** (third try; night 3 いりません, night 4 いません) ·
    ✓ できませんでした. ✗ つける → turned on → **つけりました** (night 4 the same; morning 11-26 ✓) ·
    ✗ 入れる → didn't put in → **入れりませんでした** (morning 11-27 入れました ✓) · ✗ もつ → hold →
    **もつます** (u-verb stem つ → ち missed).
  - **Pattern (n small):** drop-る stem right on **i + る** (いる, できる, 見る) but り added on
    **e + る** (つける, 入れる) in the night ladder — both right in morning items. Watch whether e + る
    holds in E/D from 11-29. "wasn't" → ませんでした now ✓.

- **Night 6 — 2026-11-29 (Sun), evening · point: Minna L5 へ + 行きます / 来ます · で (vehicle).** First
  sheet in the new shape (`decisions.md` 2026-11-26): A 3 · B 4 · C 4 · D 8 (て-form 4 + still-missed
  polite 4) · E 5 = 24 items. Paper, photo, **self-graded in red**, model-checked. **Time 32:00**
  (night 5, 16 items: 15:00) — over the ~25 min flag line; 80 s an item against 56 s.
  Words: drill words 1–99 only; no new words today (0 fresh); 聞く 出る kept out of D; no sealed-check
  sentence reused. バス is the only vehicle taught, so every で item used it.
  - **B, JP → EN: 3 / 4.** ✓ 先生はバスでクラスへ行きます · どこへ行きますか · わたしはバスで行きません.
    ✗ 4 あの人はゆうべここへ来ました → "went here" (来る = come; the open "come" item from day 3 and
    night 1). へ read right in all four.
  - **C, EN → JP: 4 / 4 (learner's grade).** おとといクラスへ行きました · バスで来ましたか · 今日ここへ
    来ます · バスでパーティーへ行きませんでした. へ and で placed right every time (B + C: 8 / 8 uses).
    Notes: みんな written **みな** twice (9, 10; ん dropped — みな is also a real form of the word, the
    drill spells it みんな) · 11 バス reads as **ベス** in the photo (ink; not confirmed).
  - **D, て-form (new set, two groups: drop-る → て · う/つ/る → って): 2 / 4.** ✓ 見て · つけて.
    ✗ 買う → **買うって** · ✗ のる → **のるて**. Drop-る 2 / 2; って group 0 / 2 — the dictionary ending
    kept before the new ending, the same move as 言うません / 聞くません / もつます on the polite stem.
  - **D, still-missed polite: 1 / 4.** ✗ 16 つける → turned on: **つけます** (stem ✓ — no
    り this time; past dropped) · ✗ 17 入れる → didn't put in: **入れりませんでした** (り; the same answer as
    night 5) · ✗ 19 いる → wasn't: **いりませんでした** (り back; night 5 had いませんでした ✓).
    ✓ 18 もつ → hold: **もちます** (ink unclear in the photo; learner confirmed correct). Night 5 had
    もつます — the つ → ち stem now ✓.
  - **E, mixed review: 3 / 5 (learner's grade).**
    ✓ 20 に: 先生はホテルに入りました → "The teacher went in the hotel".
    ✓ 21 じゃありません: これはカレーじゃありません.
    ✗ 22 の / も: the sheet had これ**も**先生のカメラですか; the learner copied it as これ**は**… and
    translated what he wrote ("Is this the teacher's camera?"). の ✓; も lost at copying, not at
    reading. Learner's ✗ kept.
    ✓ 23 これ: "This is a new camera" → **このカメラは新しいです** ("This camera is new"). Learner ✓;
    model ½ — correct Japanese, but これ standing alone was the target (これは新しいカメラです), and the
    same swap to この + noun was made on 11-27 (morning item 32). Second time.
    ✗ 24 その: その話はほんとうですか → "Is **this** story true?" (その = that).
  - **Total (B–E, 21 graded items): 13 / 21.**
  - **E schedule after tonight:** に ✓✓ → 12-06 · です / じゃありません / か ✓✓ → 12-06 · の / も ✗ →
    11-30 (2 items) · これ / それ · この / その / あの ✗ → 11-30 (2 items) · ここ / そこ / あそこ / どこ due
    11-30 (first return) · へ / で: morning items 11-30 → point 2 / 2 ✓ → 12-03 · の / も ✗ again in the
    morning review item (11-30).
  - Pattern: the night's new point at ceiling again (8 / 8); the misses are forms (5 of 8 in D)
    and the この / その family. Polite forms 1 / 4 against night 5's 2 / 5 on the night the て-form
    was added — one night, no conclusion.

  - **Night 6 morning items (2026-11-30, after the d15 check, cold, handwritten). Time 6:03.**
    New four-item shape (1 meaning + 1 production on the point · 1 form · 1 review).
    ✓ 25 先生は今日バスでパーティーへ行きます → "The teacher is going to the party by bus today." ·
    ½ 26 That person over there didn't come to class last night → あの人は**ゆべ**(し)クラスへ
    来ませんでした (あの ✓, へ ✓, 来る for "come" ✓, past negative ✓; ゆうべ long vowel dropped, a stray
    し-like mark after it — spelling costs half by the learner's rule) ·
    ✗ 27 つかう → て-form → **つきって** as read from the photo (target つかって; って ending ✓, か → き) ·
    ✗ 28 (review, の / も) わたしもその人の先生です → "That person over there is also my teacher"
    (target: I am also that person's teacher — の read backwards, も attached to the wrong noun,
    その read as "over there").
    **Point (へ / で) 2 / 2 · form 0 / 1 · review 0 / 1 · total 1.5 / 4.**
    Long vowel dropped in writing, third word: ゆうめい → ゆめい · ようび → よび · ゆうべ → ゆべ.

- **Night 7 — 2026-11-30 (Mon), evening · point: Minna L5 と (with a person) · だれと.** A 3 · B 4 · C 4 ·
  D 8 (て-form 4, same two groups + polite 4) · E 5 = 24 items. Paper, photo, **self-graded in red:
  17 / 21**, model-checked (agrees). **Time 28:00** (night 6: 32:00).
  Words: drill words 1–99; none of day 15's new words (あれ いつ 一人 かえる 万 コーヒー すき 百 いちばん
  学校); わたし のる in kana (私 乗る 分かる were new items today); 聞く 出る out of D; no sealed sentence.
  いつ (also Minna L5) held back as a same-day new word.
  - **B, JP → EN: 3 / 4.** ✓ 4 あの人は先生とここへ来ました · 5 わたしはみんなとバスで行きます ("going to
    ride the bus with everybody") · 7 わたしはその人と行きません ("that person" — その ✓).
    ✗ 6 先生はだれとクラスへ来ましたか → "Who **is** the sensei **coming** to class with?" (past read as
    present; と and 来る ✓).
  - **C, EN → JP: 4 / 4.** みんなと来ました · だれと行きますか · 先生はあの人とパーティーへ行きました ·
    先生とバスで来ませんでした. と placed right in all 8 uses (B + C).
  - **D, て-form: 2 / 4.** ✓ 買って (night 6: 買うって) · 食べて. ✗ のる → **のて** · ✗ とる → **とて**
    (targets のって, とって). The last kana is now removed (night 6 kept it); on る-ending verbs of
    the って group the small っ is missing — treated like drop-る verbs.
  - **D, polite: 4 / 4.** つけました · 入れませんでした (ending rewritten once on paper) · いませんでした ·
    つとめました. First night with every drop-る polite form right (night 6: 0 / 3 on the same three
    verbs; night 5: り added on つける, 入れる).
  - **E, mixed review: 4 / 5.** ✓ 20 の: あの人はわたしの先生です → "That person over there is my teacher"
    (の read the right way round; reversed this morning) · ✓ 21 も: 先生もパーティーへ来ます ·
    ✗ 22 それ: "That one (near you) is the teacher's bus" → **そのは**先生のバスです (target それは) ·
    ✓ 23 その: そのカメラは高いですか → "Is that camera expensive?" · ✓ 24 あそこ: バスはあそこです.
  - **これ / それ standing alone: missed three times running** — 11-27 morning (この + noun used),
    night 6 item 23 (この + noun used), tonight (その used as a pronoun). この / その before a noun: ✓
    tonight (7, 23) and in both checks.
  - **E schedule after tonight:** の / も ✓ → 12-03 · これ / それ · この / その / あの ✗ → 12-01 (2 items) ·
    ここ / そこ / あそこ / どこ ✓✓ → 12-07 · へ / で → 12-03 · に, です / じゃありません / か → 12-06 ·
    と: morning items 12-01.

  - **Night 7 morning items (2026-12-01, after the d16 check, cold, handwritten). Time 6:37.**
    ✓ 25 わたしはおとといみんなとここへ来ました → "I came here with everybody the day before yesterday"
    (learner copied わたし as 私) · ✓ 26 The teacher isn't going with that person over there →
    先生はあの人と行きません · ✗ 27 つくる → て-form → **つくて** (つくって; third る-ending verb without
    the small っ: のて, とて, つくて) · ✓ 28 (review, それ alone) That one (near you) is a new bus →
    **それは新しいバスです** — first それ standing alone produced right, after three misses.
    **Point (と) 2 / 2 · form 0 / 1 · review 1 / 1 · total 3 / 4.**
    E schedule: と ✓ → 12-04. これ / それ: morning ✓; the two night items set for 12-01 still run.

- **Night 8 — 2026-12-01 (Tue), evening · point: Minna L5 いつ (when).** A 3 · B 4 · C 4 · D 8 (て-form 6,
  same two groups + polite 2) · E 2 = 21 items. Paper, photo, **self-graded in red: 12 / 18**,
  model-checked (agrees). **Time 15:28** (night 7, 24 items: 28:00).
  Words: drill words up to day 15's batch (first check done that morning: いつ かえる 学校 コーヒー 私);
  none of day 16's new words or 暗い; 聞く 出る out of D; no sealed sentence.
  **No forms review happened today** (learner: moved to Sun 12-06, before week 4, so week 3 runs
  unchanged).
  - **B, JP → EN: 2 / 4.** ✓ 4 みんなはいつかえりますか · 5 あの人はいつここへ来ましたか.
    ✗ 6 いつバスで行きますか → "When is the bus going?" (by bus; で read as the subject) ·
    ✗ 7 いつ先生とパーティーへ行きますか → "When is the teacher going to the party?" (with the teacher;
    と read as the subject). いつ = "when" in all four. Both misses are the two sentences with **no
    は topic**: the noun before で / と was taken as the doer.
  - **C, EN → JP: 2 / 4.** ✓ 8 いつ来ましたか · 9 先生はいつかえりますか (first start いつ先生 crossed out).
    ✗ 10 When did everyone go to school? → みんなは学校へ行きましたか (**いつ left out**) ·
    ✗ 11 I went last night → 私はゆうべ**へ**行きました (へ added after a time word; ゆうべ spelled with
    う this time).
  - First night the new point was not at ceiling (nights 1–7: 8 / 8 or 7 / 8 on the point).
  - **D, て-form: 4 / 6.** ✓ とって · つくって · 言って · のって (the three る-ending verbs that lacked っ on
    night 7 and this morning). ✗ 入れる → **入れって** · ✗ いる → **いって** (targets 入れて, いて).
    Night 7: て on everything ending in る; tonight: って on everything ending in る. Non-drop る
    3 / 3, drop-る 0 / 2 — the reverse of night 7 (drop-る 1 / 1, non-drop 0 / 2). The open gap is
    telling the two kinds of る verb apart, not either ending.
  - **D, polite: 2 / 2.** 入れました · もちませんでした. Polite forms 6 / 6 over two nights.
  - **E, mixed review: 2 / 2.** これはおいしいです · そのコーヒーは高いです. これ alone and その + noun both
    produced right; with this morning's それ item, three in a row.
  - **E schedule after tonight:** これ / それ · この / その / あの ✓ → 12-04 · の / も, へ / で → 12-03 ·
    と → 12-04 · に, です / じゃありません / か → 12-06 · ここ / そこ / あそこ / どこ → 12-07 ·
    いつ: morning items 12-02.

  - **Night 8 morning items (2026-12-02, after the d17 check, cold, handwritten). Time 5:39.**
    ½ 25 先生はいつ学校へ来ますか → "When is the teacher **going** to school?" (いつ ✓; 来る read as
    go — the 来る / 行く mix-up, ✓ on 11-30 and 12-01) · ✓ 26 When did that person go home? →
    あの人はいつかえりましたか · ✓ 27 つとめる → て-form → **つとめて** (drop-る ✓; night 8 had 入れって,
    いって) · ✓ 28 (review, で with no topic) おとといバスで学校へ行きました → "**The other day** I went
    to school by bus" (で ✓ and the unsaid "I" ✓ — the night-8 error; おととい written loosely as
    "the other day" — learner: knew it, American usage, counts it **[slip]**).
    **Point (いつ) 2 / 2 · form 1 / 1 · review (で) ✓ · total 3.5 / 4** (the half is 来る read as go).
    E schedule: いつ ✓ → 12-06 (12-05 is rest). **Correction to the night-8 schedule:** items 6 and 7
    that night misread で and と, so へ / で and と count as ✗ → due 12-02 night, 2 items each (not
    12-03 / 12-04 as first logged).

- **Night 9 — 2026-12-02 (Wed), evening (finished ~02:25 on 12-03 by the clock) · point: Minna L6 を
  (object) · 何を.** A 3 · B 4 · C 4 · D 8 (て-form 6 + polite 2) · E 4 = 23 items. Paper, photo,
  **self-graded in red: 15 / 20**, model-checked (agrees). **Time 21:54.**
  Words: drill words up to day 16's batch (あげる まつ free for D); none of day 17's new words; 聞く 出る
  out of D; the two sealed を sentences (パン…食べます, 何…見ますか) not used.
  - **B, JP → EN: 4 / 4.** みんなはテレビを見ました · 私はカメラを買いません · ゆうべ何を食べましたか (no
    topic; "you" supplied ✓) · 先生は電気をつけました ("electricity"; learner noted "light").
  - **C, EN → JP: 3 / 4.** ✓ 私はゆうべコーヒーを飲みました · 先生はテレビを見ません · みんなはカレーを
    買いました. ✗ 9 What did you make? → 何をつくりました**？** (か left off, "?" written; を and the verb ✓).
    を placed right in all 8 uses (B + C).
  - **D, て-form: 4 / 6.** ✓ あげて · まって · できて · なって. ✗ 分かる → **分かて** (分かって) ·
    ✗ 見る → **見って** (見て). Drop-る 2 / 3, non-drop 2 / 3: the first night with both kinds sorted
    mostly right (night 7: all て; night 8: all って).
  - **D, polite: 2 / 2.** あげました · まちませんでした. Polite forms 8 / 8 over three nights.
  - **E, mixed review (で and と, no topic): 2 / 4.** ✓ 20 おととい先生と学校へ行きました → "I went with the
    teacher to school the day before yesterday" · ✓ 21 → みんなとバスでかえります ·
    ✗ 22 いつバスで来ましたか → "When is the bus coming?" (bus read as the doer again, and past read
    as present — the same sentence frame as night 8 item 6, いつバスで行きますか) ·
    ✗ 23 Who did you come here with? → **だれ**ここへ来ましたか (と left out).
    で: production ✓, meaning ✗ · と: meaning ✓, production ✗. The で misreading has now appeared
    only after いつ with no topic (night 8 #6, night 9 #22); ✓ in 12-02's morning item (おととい
    バスで…) and in every sentence with a topic.
  - **E schedule after tonight:** へ / で ✗ → 12-03 (2 items) · と ✗ → 12-03 (2 items) · の / も due
    12-03 · これ / それ family → 12-04 · いつ, に, です / じゃありません / か → 12-06 · ここ / そこ → 12-07 ·
    を: morning items 12-03.

  - **Night 9 morning items (2026-12-03, after the d18 check, cold, handwritten). Time 9:46** (the
    longest morning set; item 28 was rewritten twice).
    ✓ 25 みんなはおとといカメラを買いました → "Everyone bought a camera the day before yesterday" ·
    ✓ 26 What will you drink? → 何を飲みますか (か written; left off on night 9) ·
    ✓ 27 ある → て-form → **あって** · ✗ 28 (review, の / も) あの人も先生のクラスへ行きます → "That person
    over there is going to **the teacher of the class**" (target: is also going to the teacher's
    class — も dropped, の read backwards).
    **Point (を) 2 / 2 · form 1 / 1 · review (の / も) 0 / 1 · total 3 / 4.**
    の read backwards for the second time in a morning item (11-30: その人の先生 → "that person … is my
    teacher"): N1 の N2 is taken as "N1 of N2", keeping the Japanese order; it is N1's N2.
    E schedule: を ✓ → 12-06 · の / も ✗ → 12-03 night (2 items), with へ / で and と (2 each).

- **Night 10 — 2026-12-03 (Thu): skipped** (learner, reported 12-04). No sheet, so no morning items
  on 12-04. Nothing is made up (`decisions.md` 2026-11-23, "Not this"; 2026-11-22). The review
  items due that night slide to the next sheet: の / も, へ / で, と (2 items each); the next new
  Minna point moves back one night. First skipped night since the trial began (9 sheets in 10
  possible nights, 11-23 → 12-03, rest day excluded).

- **Night 11 — 2026-12-04 (Fri): skipped** (learner, said the same evening; next sheet Sun 12-06).
  Two nights skipped in a row (12-03, 12-04); week 3 has 4 sheets of 6 nights. Nothing made up.
  Due in block E on 12-06 with everything that slid: の / も, へ / で, と (2 items each) · これ / それ
  family (due 12-04) · いつ, に, です / じゃありません / か, を (due 12-06) → about 11 review items.

## Ordered sets (paper trial, `decisions.md` 2026-11-29)
<!-- One cue, write the whole set in order: kanji + reading in kana. A line is right only when both
     are right; the set is right for the day only when every line is. Done = right on 3 separate days. -->
- **Set 1 · days of the week — practice 1 = baseline — 2026-11-29 (day 14), after the check, before
  the drill. Time 3:33.** Cue: the seven days Monday → Sunday, then "what day of the week?"; kanji
  with the reading underneath (agent's default, not yet ruled). Learner wrote English labels, kana
  first, kanji second. Paper, photo, model-scored; corrected after scoring.
  - **Lines right (kanji + reading): 0 / 8.** Kanji 0 / 8 · reading 0 / 8.
  - Mon → **どよび** (target 月曜日 げつようび; ど is Saturday's) · Tue → **すよび** (火曜日 かようび; す(い)
    is Wednesday's; two attempts crossed out first) · Wed → **げつよび** (水曜日 すいようび; げつ is
    Monday's) · Thu → **もくよび** (木曜日 もくようび) · Fri → **きんよび**, kanji **火日** (金曜日
    きんようび; 火 is Tuesday's, 曜 missing) · Sat blank (土曜日 どようび) · Sun blank (日曜日 にちようび) ·
    何曜日 なんようび not attempted.
  - **Day part in the right place: 2 / 7** (もく, きん). Three more day parts known but on the wrong
    day (ど, す, げつ): the sounds are partly there, the order is not. か and にち never appeared.
  - **ようび written よび on all 5 attempts** — long vowel dropped, the same gap as ゆうめい → ゆめい
    (baseline; night 3 morning item). Consistent, so scored ✗, not a slip.
  - Kanji: one attempt in eight lines (火日). 日 is a drill word; 曜 and the six day kanji have never
    been drilled.
- **Set 1 · days of the week — practice 2 (try 1, in order) — 2026-11-30 (day 15), after the check
  and morning items, before the drill. Time 5:20** (practice 1: 3:33; more was written).
  - **Lines right (kanji + reading): 5 / 8** (practice 1: 0 / 8). Kanji 5 / 8 · reading 5 / 8.
  - Per line: Mon げつようび 月曜日 **right** · Tue かようび 火曜日 **right** · Wed **すようび** (すいようび; い
    missing), kanji blank → **form error + blank** · Thu もくようび 木曜日 **right** · Fri きんようび 金曜日
    **right** · Sat **blank** (土曜日 どようび) · Sun にちようび 日曜日 **right** · 何曜日 **blank** (not
    attempted either day; no line written for it).
  - **Swaps: 0** (practice 1: three day parts on the wrong day). **ようび right on all 6 attempts**
    (practice 1: よび on 5 of 5).
  - 曜 written from memory after one correction and one study pass; the right-hand side is
    approximate in the photo (not checked stroke by stroke). Counted ✓.
  - Against `research/11` finding 3's prediction (last errors are swaps): after one day the
    remaining errors are 2–3 blanks and 1 form error, no swaps. Too early to read.
  - Next: try 1 again (in order) on 12-01.
- **Set 1 · days of the week — practice 3 (try 1, in order) — 2026-12-01 (day 16), after the check
  and morning items, before the drill. Time 5:19.** Self-graded in red **8 / 8**, model-checked
  (agrees).
  - **Lines right (kanji + reading): 8 / 8** (0 → 5 → 8 over three days). All eight **right**;
    swaps 0 · blanks 0 · form errors 0. すいようび, どようび and なんようび (yesterday's three misses) ✓.
  - The learner added the meaning of each day part unasked: moon · fire · water · tree ·
    gold / money · earth · sun / day (all ✓).
  - **Try 1 passed.** Next: try 2 on 12-02, cues out of order (`decisions.md`, Trial rulings 2).
  - Against `research/11` finding 3 (last errors are swaps): the last errors were 2 blanks and 1
    form error (practice 2); no swap after practice 1. Not what was predicted, n = 1 set.
- **Set 1 · days of the week — practice 4 (try 2, cues out of order) — 2026-12-02 (day 17), after
  the check and morning items, before the drill. Time 5:01.** Cue order: Thu · what day · Sun · Tue ·
  Sat · Mon · Fri · Wed. Self-graded in red 8 / 8, model-checked (agrees).
  - **Lines right (kanji + reading): 8 / 8.** Swaps 0 · blanks 0 · form errors 0. First out-of-order
    try: no day part landed on the wrong day.
  - **Try 2 passed** (try 1 on 12-01). Next: try 3 on 12-03, a new shuffled order. If right, set 1
    is done (three separate days) and its two-week cold test falls on or after 2026-12-17.
- **Set 1 · days of the week — practice 5 (try 3, cues out of order) — 2026-12-03 (day 18), after
  the check and morning items, before the drill. Time 4:40 — computed, not lapped:** the stopwatch
  ran 28:25 across check + morning + set; 28:25 − 13:59 − 9:46 = 4:40 (includes any pause between
  parts). Cue order: Sat · Wed · what day · Mon · Fri · Sun · Thu · Tue. Self-graded in red 8 / 8.
  - **Lines right: 8 / 8 (learner's grade, 1 slip).** Seven lines right in kanji and reading.
    Line 3 written **何ようび** · なんようび — 曜日 in kana where the kanji word 何曜日 was asked (written in
    full on 12-01 and 12-02; 曜日 right on the other seven lines today). Learner: a slip, counted
    **[slip]**. Model: agrees it reads as crossed columns; as written the line lacks the kanji word.
    Swaps 0 · blanks 0.
  - **Try 3 passed → SET 1 DONE, 2026-12-03** (learner: "This set is finished"). Right on three
    separate days: 12-01 in order · 12-02 and 12-03 out of order. Five practices, 11-29 → 12-03:
    0 → 5 → 8 → 8 → 8 of 8; times 3:33 · 5:20 · 5:19 · 5:01 · 4:40. No bounce back to try 1.
  - Cold test on 2026-12-17: **withdrawn the same day** (learner: the two-week cold test goes to a
    harder set, to be chosen later; `decisions.md`, Trial rulings 3, amendment).
- **Set 2 · numbers 0–10 — practice 1 = baseline (try 1, in order) — 2026-12-04 (day 19), after
  the check, before the drill. Time 2:49.** Cue: zero to ten in order, kanji (zero in katakana) with
  the reading; either reading accepted where there are two. Paper, photo, model-scored.
  Nine of the eleven were drill words, parked from the drill since 2026-11-30 (last written
  11-29 / 11-30); 七 and 九 were never shown.
  - **Lines right (kanji + reading): 8 / 11.** ゼロ · 二 に · 三 さん · 四 よん · 五 ご · 六 ろく ·
    八 はち · 十 じゅう **right**. **一: kanji ✓, reading written いちい** (いち) — learner: wrong spelling, marked
    wrong → **form error** (the same extra い after ち as 八 → はちい on 12-03). **七: kanji blank ("?"), reading なな
    ✓** · **九: kanji blank ("?"), reading きゅう ✓** → 2 blanks (kanji only).
  - Kanji 9 / 11 · reading 10 / 11. Swaps 0 · blanks 2 · form errors 1.
  - **What parking cost (decision's ruling 3):** the nine parked words, 4–5 days after their last
    write: kanji 9 / 9, reading 8 / 9 (いちい). No loss measured on the kanji.
  - なな and きゅう were produced though 七 and 九 were never in the drill: the spoken numbers were
    already known; only the two kanji are new.


## Week 1 review — 2026-11-15 → 11-22
- **Drill:** 7 of 8 days · 100.6 min · 63 words introduced · 254 attempts, 193 ✓ (76%).
- **Writing recall, review words, first try, by day:** 11/20 · 16/19 · 13/14 · 21/22 (20 raw) ·
  18/26 · 30/30 → 55% → 84 → 93 → 95 → 69 → 100.
- **New words, first try:** 17/20 · 6/10 · 10/11 · 7/10 · 6/8 · 3/4 · 0/0.
- **Checks (reading/meaning, cold):** d2 22/30 · d3 28/30 · d4 15/18 · d5 20/23 · d6 24/30 ·
  d8 34/40 (11:11). Next-day first check of new words: 9/10 · 7/10 · 5/8 · (1/4 after 2-day gap).
- **Split:** A 4/6 · B 3/6 — inconclusive.
- **Mock re-measure:** none yet. No claim about JLPT score can be made from week 1.
- Against research: testing effect (one check + correction fixed d2 misses, kanji 7→11/12) ✓ ·
  direction-specific learning (writing ✓ predicted reading ✓ 4/7; 言う flipped d6/d8) ✓ ·
  spacing (words at 3-day+ gaps: d8 Parts 3–5 24/26) ✓ · same-day retrieval weak (A words 前,
  ちがう lost overnight) — consistent, n tiny · interference between similar words emerging
  (needs: source in `research/`) · sleep, grammar, listening: untested.

## Re-measurements
<!-- same mock, same rules, on a schedule decided in doctrine. Date · score · what changed since -->
