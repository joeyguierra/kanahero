// Restore (SPEC-restore §2): read an exported ledger file, add the rows this
// device does not have, and rebuild the schedule from the whole ledger.
// Pure and DOM-free: rows in, rows or state out. The caller does the I/O.
//
// Why a rebuild is exact: every grade writes its schedule change and its item
// row together (app/page.tsx recordGrade), and grade() has not changed since
// before day 1. So the schedule is the item rows, replayed in time order.

import { applyGrade, emptyState, type V7State } from "./store";
import type { ItemRow, LedgerRow } from "./ledger";

const DAY = /^\d{4}-\d{2}-\d{2}$/;
const isObj = (v: unknown): v is Record<string, unknown> =>
  !!v && typeof v === "object" && !Array.isArray(v);
const num = (v: unknown) => typeof v === "number" && Number.isFinite(v);

/** One row's identity: rows carry no id, so type + day + time + word or part. */
export function rowKey(r: LedgerRow): string {
  if (r.type === "item") return `item|${r.day}|${r.ts}|${r.word}`;
  if (r.type === "session") return `session|${r.day}|${r.startTs}`;
  return `time|${r.day}|${r.ts}|${r.part}`;
}

function isRow(v: unknown): v is LedgerRow {
  if (!isObj(v) || typeof v.day !== "string" || !DAY.test(v.day)) return false;
  if (v.type === "item")
    return num(v.ts) && typeof v.word === "string" && v.word !== "" &&
      typeof v.trial === "boolean" && typeof v.ok === "boolean" && num(v.ms);
  if (v.type === "session")
    return num(v.startTs) && num(v.endTs) && num(v.due) && num(v.fresh) && num(v.done) && num(v.missed);
  if (v.type === "time")
    return num(v.ts) && ["check", "morning", "set", "night"].includes(v.part as string) &&
      (v.ms === null || num(v.ms));
  return false;
}

/** Parse an export file. Throws on anything that is not one, so nothing half-read is written. */
export function parseExport(text: string): LedgerRow[] {
  let data: unknown;
  try {
    data = JSON.parse(text);
  } catch {
    throw new Error("not a ledger file (not JSON)");
  }
  if (!isObj(data) || !Array.isArray(data.rows)) throw new Error("not a ledger file (no rows)");
  const bad = data.rows.findIndex((r) => !isRow(r));
  if (bad >= 0) throw new Error(`not a ledger file (row ${bad + 1} is not a ledger row)`);
  return data.rows as LedgerRow[];
}

/** The incoming rows this device does not have yet, each once. */
export function newRows(have: LedgerRow[], incoming: LedgerRow[]): LedgerRow[] {
  const seen = new Set(have.map(rowKey));
  const out: LedgerRow[] = [];
  for (const r of incoming) {
    const k = rowKey(r);
    if (seen.has(k)) continue;
    seen.add(k);
    out.push(r);
  }
  return out;
}

/** The schedule the app would hold after grading exactly these rows, in time order. */
export function replayState(rows: LedgerRow[]): V7State {
  const items = rows
    .filter((r): r is ItemRow => r.type === "item")
    .sort((a, b) => a.ts - b.ts);
  let state = emptyState();
  for (const r of items) {
    const q = r.upgradeOf ? { id: r.word, trial: r.trial, upgradeOf: r.upgradeOf } : { id: r.word, trial: r.trial };
    state = applyGrade(state, q, r.day, r.ok);
  }
  return state;
}

/** Words the current schedule has graded later than the ledger knows: replacing
    the schedule would undo those grades. Empty means the rebuild is safe. */
export function aheadOfLedger(current: V7State, rebuilt: V7State): string[] {
  return Object.values(current.items)
    .filter((s) => s.lastDay && s.lastDay > (rebuilt.items[s.id]?.lastDay ?? ""))
    .map((s) => s.id);
}
