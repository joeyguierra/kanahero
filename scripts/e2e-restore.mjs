// Pure-function check of the restore (SPEC-restore §4): parse, dedupe, replay.
// Synthetic rows only, never the learner's. No browser, no build.
// Run: node scripts/e2e-restore.mjs

import assert from "node:assert/strict";
import { mkdtemp, readFile, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import path from "node:path";
import { pathToFileURL } from "node:url";
import ts from "typescript";

const dir = await mkdtemp(path.join(tmpdir(), "kanahero-restore-"));
for (const name of ["schedule", "store", "restore"]) {
  const src = await readFile(new URL(`../lib/${name}.ts`, import.meta.url), "utf8");
  const { outputText } = ts.transpileModule(src, {
    compilerOptions: { module: ts.ModuleKind.ESNext, target: ts.ScriptTarget.ES2022 },
  });
  await writeFile(path.join(dir, `${name}.mjs`), outputText.replace(/from "\.\/([\w-]+)"/g, 'from "./$1.mjs"'));
}
const load = (name) => import(pathToFileURL(path.join(dir, `${name}.mjs`)).href);
const St = await load("store");
const R = await load("restore");

let n = 0;
const rule = (name, fn) => { fn(); n++; console.log(`  ok  ${name}`); };

// A live run: grade through the app's own applyGrade and write the row the app
// writes (app/page.tsx recordGrade), so replay is checked against the real path.
let ts0 = 1_000_000;
function live(grades) {
  let state = St.emptyState();
  const rows = [];
  for (const [day, id, ok, extra = {}] of grades) {
    const trial = !state.items[id];
    const q = { id, trial, ...extra };
    state = St.applyGrade(state, q, day, ok);
    rows.push({ type: "item", day, ts: ts0++, word: id, trial, ok, ms: 1000, ...extra });
  }
  return { state, rows };
}
const run = live([
  ["2026-01-01", "a", true], ["2026-01-01", "b", false], ["2026-01-01", "b", true],
  ["2026-01-01", "c", true],
  ["2026-01-02", "a", true], ["2026-01-02", "b", true], ["2026-01-02", "c", false], ["2026-01-02", "c", true],
  ["2026-01-05", "a", true], ["2026-01-05", "k", false, { upgradeOf: "x" }], ["2026-01-05", "k", true, { upgradeOf: "x" }],
  ["2026-01-08", "b", true],
]);
const session = { type: "session", day: "2026-01-01", startTs: 1, endTs: 2, due: 0, fresh: 3, done: 4, missed: 1 };
const time = { type: "time", day: "2026-01-01", part: "check", ms: 60000, ts: 5, how: "manual" };
const file = (rows) => JSON.stringify({ exported: "2026-01-08", rows });

rule("replay gives exactly the schedule the live grades wrote", () => {
  assert.deepEqual(R.replayState([...run.rows, session, time]), run.state);
});

rule("replay sorts by time: row order in the file does not matter", () => {
  assert.deepEqual(R.replayState([...run.rows].reverse()), run.state);
});

rule("parse: a real export reads; anything else is refused whole", () => {
  assert.equal(R.parseExport(file([...run.rows, session, time])).length, run.rows.length + 2);
  assert.throws(() => R.parseExport("{"), /not JSON/);
  assert.throws(() => R.parseExport('{"exported":"x"}'), /no rows/);
  assert.throws(() => R.parseExport(file([{ type: "item", day: "2026-01-01" }])), /row 1/);
  assert.throws(() => R.parseExport(file([{ ...time, part: "lunch" }])), /row 1/);
});

rule("parse: an empty export reads as no rows, so it adds nothing", () => {
  assert.deepEqual(R.parseExport(file([])), []);
});

rule("dedupe: rows already here, or twice in the file, are added once", () => {
  const have = run.rows.slice(0, 5);
  const add = R.newRows(have, [...run.rows, ...run.rows, session, session, time]);
  assert.equal(add.length, run.rows.length - 5 + 2);
  assert.equal(R.newRows([...have, ...add], [...run.rows, session, time]).length, 0);
});

rule("two overlapping files restore the same schedule as one whole file", () => {
  const a = R.newRows([], run.rows.slice(0, 8));
  const b = R.newRows(a, run.rows.slice(4));
  assert.deepEqual(R.replayState([...a, ...b]), run.state);
});

rule("a schedule ahead of the ledger is not replaced", () => {
  const partial = R.replayState(run.rows.slice(0, 6));
  assert.deepEqual(R.aheadOfLedger(run.state, partial).sort(), ["a", "b", "c", "k"]);
  assert.deepEqual(R.aheadOfLedger(St.emptyState(), partial), []);
  assert.deepEqual(R.aheadOfLedger(run.state, run.state), []);
});

await rm(dir, { recursive: true, force: true });
console.log(`restore: ${n} rules ok`);
