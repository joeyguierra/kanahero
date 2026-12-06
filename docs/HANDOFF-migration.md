# HANDOFF — the data migration (ledger restore → Supabase) · 2026-12-06

For the agent continuing this work (Claude Code). Bridge only: rulings live in `decisions.md`
(2026-12-04 and **2026-12-05**), numbers in `results.md`, the built spec in `spec/SPEC-restore.md`.

## 0. Read first
1. `AGENTS.md` — this Next.js differs from training data; read `node_modules/next/dist/docs/`
   before any framework API.
2. `decisions.md` 2026-12-04 and 2026-12-05 (the rulings, the phases, the open flags).
3. `spec/SPEC-restore.md` (Phase 1, built).
4. Code: `lib/ledger.ts`, `lib/restore.ts`, `lib/store.ts`, `lib/schedule.ts`, `lib/idb.ts`,
   `app/page.tsx`, `app/time/page.tsx`, `scripts/gen-sw.mjs`, `lib/tier.ts`.

**House rules that bind this work.** The learner does every commit and push (agents write files
and say which). `lib/` stays DOM-free. Don't touch `WritingCanvas.tsx` or `lib/strokeAnimator.ts`.
No "pro", locks or teased UI until `decisions.md` amends it. Every number is measured. Spec before
code; build log in the spec, filled in as you go. **No feature work on a day with zero drill
minutes; the drill comes before the build.**

## 1. Where things stand — updated 2026-12-06, 06:50 ET
**Phase 1 shipped** (`a9b29f0`), restored on the phone, count gate passed, **order gate open**
(`spec/SPEC-restore.md` §7). The learner drilled day 20 on the restored schedule. Next for this
track: explain the order mismatch from the first post-restore export, then **Phase 2** (§3).
The rest of this section is the state at 06:00, kept for the record.

### At 06:00 ET
- **Phase 1 is built and NOT committed or deployed.** Files: `lib/restore.ts` (new),
  `scripts/e2e-restore.mjs` (new), `docs/spec/SPEC-restore.md` (new), `lib/ledger.ts`,
  `app/time/page.tsx`, `app/time/time.module.css`, `app/page.tsx`, `scripts/e2e-time.mjs`,
  `package.json` (e2e chain), plus docs (`results.md`, `decisions.md`, `backlog.md`, this file).
- Passed by the previous agent: `e2e-restore` (7 rules), `e2e-schedule` (45), `tsc --noEmit`.
  **Not yet run:** `npm run build`, the Playwright passes (`npm run e2e`), the phone gate.
- The phone's schedule shows a fresh start. **The learner must not drill until the phone gate
  passes.** Day 19 (12-04) was drilled and is lost; it is not rebuilt.

## 2. Finish Phase 1 (in order)
1. `npm run build && npm run e2e` on the Mac. Fix anything red; note it in the spec's build log.
2. The learner commits and pushes; Vercel deploys.
3. Phone (installed Home Screen app): relaunch until `/time` shows **import ledger** (the service
   worker serves the old build until a relaunch picks up the new hash).
4. Import from Files, in order, from `1-kanahero/ledger-backups/` (also on the phone):

   | File | Rows added | Words after rebuild |
   |---|---|---|
   | `kanahero-ledger-2026-11-27.json` | 440 | 99 |
   | `kanahero-ledger-2026-11-29.json` | 46 | 99 |
   | `kanahero-ledger-2026-12-03.json` | 156 | 143 |

5. **Gate:** Today on Sun 2026-12-06 shows **`40 due · 0 new`**, and the queue starts
   **分かる 飲む クラス** (computed with the real `lib/` code over the 642 rows). Anything else → stop
   and diagnose before any drill. Record the `storage:` line (kept / may clear) in `results.md`.
6. After the drill: export from `/time`, the learner sends it; log day 20 in `results.md`.
   Expected: ~30 due reviews held over to Monday onward; no new words until the pile has room.

## 3. Phase 2 — decide and spec (no code)
Settle the open items of `decisions.md` 2026-12-05, starting with **the one open question**
(public sign-in button vs learner-only). Then write the amendments as a decisions entry and
`spec/SPEC-cloud-ledger.md`. One question at a time with the learner.

## 4. Phase 3 — cloud backup, learner only (shape to spec, not yet ruled in detail)
- **Supabase project** (Free plan). Table `ledger_rows`: `id text`, `owner uuid default
  auth.uid()`, `row jsonb`, `created_at timestamptz default now()`; `primary key (owner, id)`.
  RLS on: select/insert where `owner = auth.uid()`; no update, no delete (append-only, like the
  ledger).
- **Row ids.** New rows get `id: crypto.randomUUID()` in `lib/ledger.ts`. Rows without one
  (everything up to now) use `rowKey()` from `lib/restore.ts` as their id. Upsert with
  `on conflict do nothing` → pushing twice changes nothing.
- **Auth.** Email one-time code (works inside an installed iPhone web app; redirect links do not).
  Sign-ups disabled in the dashboard; only the learner's user exists. Session in the app; no
  server code (static export).
- **Push** after a session closes and when the app opens/online; a local "pushed" mark (row id
  set or high-water `ts`). The drill never waits on it. A plain "last backup <time>" line.
- **Restore from cloud** = fetch rows → `newRows` → `addRows` → `replayState`, exactly Phase 1.
- **Client.** Prefer plain `fetch` to Supabase REST/auth over `supabase-js` (no runtime dep yet;
  decide in the spec). The service worker ignores cross-origin requests already (`gen-sw.mjs`).
- **Entitlement** through `lib/tier.ts` only. No payment code.
- **Gate:** a clean browser, signed in, restored from the cloud, matches the phone and
  `results.md` for days 1–18.

## 5. Unsolved: why the phone lost data
Three ledger losses (before 11-29; 11-29→11-30; 12-04) and one schedule loss (12-04). The first
two lost IndexedDB while the localStorage schedule survived — that does not fit plain storage
eviction, which clears an origin together. Unverified. Useful facts to collect: the `storage:`
line on `/time` after the deploy; iOS version; whether the app was ever reinstalled or opened in
Safari. Do not claim a cause without one.

## 6. Where the cost line stands
Supabase Free: $0, 2 projects, pauses after ~1 week without activity (daily pushes keep it
awake), no platform backups. Pro $25/month only when a paid tier exists (Phase 4, not ruled).
