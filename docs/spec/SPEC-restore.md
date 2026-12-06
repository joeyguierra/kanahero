# SPEC — restore: import a ledger file, rebuild the schedule from it

Status: **SHIPPED 2026-12-06** (commit `a9b29f0`, deployed, restored on the phone). Phone gate: count ✓, order ✗ — see §7.
Phase 1 of the data migration (`decisions.md` 2026-12-04, "Data off the phone comes first").
No server, no account, no network. Rests on no learning finding: it repairs the instrument.

## 1. Why
The phone lost the ledger three times (before 11-29, 11-29→11-30, 12-04) and the schedule once
(12-04). Every export the learner sent survives (16 files, `1-kanahero/ledger-backups/`, outside
git): 642 unique rows, days 1–18, no gaps (11-21 missed, 11-28 rest). Day 19 (12-04) was drilled
and is lost: no row exists, none is invented.

## 2. Change
1. **`lib/restore.ts`** (pure): `parseExport` (refuses anything but a whole export), `rowKey`
   (type + day + ts/startTs + word/part), `newRows` (dedupe), `replayState` (item rows by `ts`
   through `applyGrade`), `aheadOfLedger` (words the live schedule graded later than the ledger).
   Exact because every grade writes its state and its row together, and `grade()` is unchanged
   since 2026-11-14.
2. **`lib/ledger.ts`**: `addRows` (one transaction); `exportLedger` returns the row count and
   never downloads an empty ledger.
3. **`/time`**: `import ledger` beside `export ledger`. Adds only the rows the device lacks,
   never removes one, then rebuilds the schedule — unless the schedule is ahead of the ledger,
   then it says so and leaves it. Plain status lines: what was added, and whether the browser
   keeps the storage (`navigator.storage.persisted()`).
4. **`app/page.tsx`**: asks for persistent storage on launch; Today's export says so when empty.

## 3. Not in this build
Row ids, Supabase, accounts, sync, any Joker line, any new screen.

## 4. Gates
- `node scripts/e2e-restore.mjs` — 7 rules (replay = live grades; order-free; parse refusals;
  dedupe; overlapping files; ahead-of-ledger). **Pass (agent, 2026-12-06).**
- `scripts/e2e-time.mjs` restore pass — empty export refused, import, rebuild, re-import adds 0,
  bad file adds 0. Learner runs (`npm run build && npm run e2e`): Playwright browsers are on the Mac.
- `tsc --noEmit` clean (agent).
- **Phone gate (before drilling):** import `kanahero-ledger-2026-11-27.json`, `-11-29`, `-12-03`
  (any order) into the installed app. Expected on Sun 2026-12-06, computed with the real `lib/`
  code: 642 rows, 143 words, **Today `40 due · 0 new`**, queue starts 分かる 飲む クラス. Anything
  else: do not drill; report the numbers.

## 5. Falsified by
Today's counts or `/time`'s drill column disagreeing with `results.md` for any day 1–18.

## 6. Build log
- 2026-12-06 · agent · spec + code + pure gates in one sitting from the Phase 1 plan in chat.
  Stumble: the agent's own expected list in the ahead-of-ledger test was wrong (missed `c`),
  the function was right.
- 2026-12-06 · agent · `npm run build` and `npm run e2e` green (schedule 45, restore 7, time 18 +
  page, loop 9, offline 6). Stumble: `e2e-time` clicked `text=clear`, which now also matches the
  new line "storage: the browser may clear it" and came first; the click landed under the sheet's
  scrim and timed out. The sheet's clear button got `data-testid="clear"` and the test uses it.
  No behaviour change.

## 7. Post-build audit (2026-12-06)
- `npm run build && npm run e2e` passed on the Mac; committed and pushed by the learner (`a9b29f0`).
- Phone import done ~06:25 ET; `/time` shows history from 11-15; no 12-04 row.
- **Today `40 due · 0 new` ✓.** **Queue order ✗:** the first card was 乗る (due 12-05); the
  agent's replay puts 分かる (due 12-04) first and 乗る 24th. `Loop.tsx` and `buildQueue` do not
  reorder. Ruled out: Friday's rows surviving on the phone (no 12-04 row on `/time`). Not yet
  checked: the phone's actual rows (row counts per import were not reported; stray rows already
  on the device would change the replay), the deployed `n5.json`, the phone's local day.
  **Next:** read the first post-restore export — compare its rows for days 1–18 with the 642
  backup rows (any extra or missing row), and the order of today's item rows with the expected
  queue. Amend this section with the cause.
- The learner drilled on the restored schedule; any error is repairable by re-import/rebuild.

