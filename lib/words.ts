// The word list: one ordered queue, shipped as JSON in public/words.
//
// The list is data, not code. Two of its promises are load-bearing and are
// checked by scripts/verify-strokes.mjs: every `write` is unique (it is the
// item id, forever), and every `meaning` is unique (a kana word is prompted by
// its meaning alone). A kana word marked `upgrade` comes back as its kanji
// once it is known (SPEC-kanji-upgrade); that word is derived by upgradesOf.
// A word marked `park` belongs to another exercise and is left out of the
// drill by queueOf (SPEC-park-closed-sets).

export type Script = "hiragana" | "katakana" | "kanji";

export interface Word {
  /** place in the queue, from 1 */
  order: number;
  /** exactly what the learner handwrites; the item id */
  write: string;
  /** the script the prompt names */
  ask: Script;
  /** the full reading in kana — equal to `write` for a kana word */
  reading: string;
  /** the usual kanji form of a word asked in hiragana, for the answer screen */
  kanji: string | null;
  /** a word asked in hiragana that comes back as its `kanji` once it is known */
  upgrade?: true;
  /** a closed-set word another exercise owns (the ordered sets, the grammar
      sequence): in the list, never in the drill */
  park?: "set" | "grammar";
  /** on a derived word only (upgradesOf): the kana word it took over from */
  upgradeOf?: string;
  romaji: string;
  meaning: string;
  pos?: string;
  source?: string;
  note?: string;
}

export interface Cue {
  script: Script;
  main: string;
  reading?: string;
}

/**
 * What the prompt may show. Never the written form: a kanji word prompts with
 * its meaning and reading, a kana word with its meaning alone, because its
 * reading is its form. The script label says which form is being asked for.
 *
 * A kanji upgrade is prompted by its meaning alone: the learner already knows
 * the word by sound, and the prompt keeps asking for it. Only its study trial
 * (`trial`) carries the reading, beside the kanji drawing itself.
 */
export function promptFor(w: Word, trial = false): Cue {
  return w.ask === "kanji" && (trial || !w.upgradeOf)
    ? { script: w.ask, main: w.meaning, reading: w.reading }
    : { script: w.ask, main: w.meaning };
}

/**
 * The kanji upgrades, derived from the marked kana words and never stored in
 * the list: each is a new item, id = the kanji form, with its own history.
 * In list order.
 */
export function upgradesOf(words: Word[]): Word[] {
  return words.flatMap((w) =>
    w.upgrade && w.kanji
      ? [
          {
            order: w.order,
            write: w.kanji,
            ask: "kanji" as const,
            reading: w.reading,
            kanji: null,
            upgradeOf: w.write,
            romaji: w.romaji,
            meaning: w.meaning,
            pos: w.pos,
          },
        ]
      : [],
  );
}

/**
 * The drill's queue: the list without its parked words, in list order. A
 * parked word is never dealt, never due and never counted, and what is saved
 * for it is left alone; take the mark off and it comes back as it was.
 */
export function queueOf(words: Word[]): Word[] {
  return words.filter((w) => !w.park);
}

export async function loadWords(): Promise<Word[]> {
  const res = await fetch("/words/n5.json");
  if (!res.ok) throw new Error(`word list: ${res.status}`);
  return res.json();
}

/** every distinct character the list asks the user to write, in first-seen order */
export function charsInWords(words: Word[]): string[] {
  const seen = new Set<string>();
  for (const w of words) for (const ch of w.write) seen.add(ch);
  return [...seen];
}
