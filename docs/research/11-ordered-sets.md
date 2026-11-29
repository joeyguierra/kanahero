# Research 11 — ordered sets: what is known about learning a closed series (2026-11-29)

Answers the pass owed by `decisions.md` 2026-11-29 ("Ordered sets — their own exercise, paper
trial first": *"No finding on ordered sets is in the repo: a research pass is owed before any app
spec"*) and `backlog.md` 2026-11-29 ("Ordered sets in the app"). Nothing here is doctrine or a
decision. Confidence legend as `00-survey.md`: **A** meta-analysis or multiple replications ·
**B** a few controlled studies · **C** single study, review essay, secondhand, or my own reasoning.
**Everything was read at abstract, summary or search-snippet level this pass; no full text.**
Two pages refused to load (Li et al. 2026 full text; Barclay, semantic vs physical similarity).

## The short answer

- **The decision's core holds.** Nothing found argues for scattering a series through the
  frequency queue. The best current summary of the "related words together" literature says the
  cost is slower learning *during practice*, not worse learning at the end (finding 1).
- **"Could recite it" is not the same as "knows each member".** A recited series is stored as a
  forward chain entered from the start; getting one member out means running the chain (finding 2).
  The trial's format (write all seven from one cue) installs the chain. It does not show that
  水曜日 alone means Wednesday. The cold test should ask members singly, out of order.
- **The baseline miss is the textbook serial-order error** (finding 3): right pieces, wrong
  positions, worst where the items are most alike. What fixes it is tying each member to its own
  meaning, not more recitation. Writing the kanji (月 moon · 火 fire · 水 water…) already does this.
- **Numbers are not a list** (finding 5). Past 0–10 a "set" is a rule plus a short list of
  exceptions, and the hard part is producing and catching an arbitrary number, which even very
  proficient second-language users do slowly. "Write the series in order" fits sets 1, 8, 11 and
  the exception rows; it does not fit money, clock time, years or ages.
- **No study was found on the question as posed**: an adult learning a foreign language's
  weekdays, numbers or counters as a series versus scattered. Every "→" below is an inference.

## Findings

1. **Related words learned together: slower in practice, no clear harm at the end (A−, summary
   level).** Li, Uchihara, Nakata & Murphy 2026 (*System* 142; 27 primary studies by the authors'
   summary, 30 by the abstract snippet): semantic clustering slowed the initial rate of learning
   in trials-to-criterion studies, but there was no strong evidence of a negative effect on
   learning outcomes. Two moderators could turn the effect positive: training time per session and
   providing context. The older studies it synthesises (Tinkham 1993, 1997; Waring 1997) name
   colours, numbers and days of the week as the typical "semantic set".
   → Updates `01-n5-word-list.md` §1.3 ("six studies found harm… four a benefit"), which was the
   only evidence the decision could cite. The honest reading now: a set is harder *while* it is
   being learned (baseline 0 / 8 fits), and that is not a reason to break it up.
   **Limit:** these studies teach unordered related words (apple, orange). None teaches a series
   whose order is part of the content.

2. **A recited series is reached from its start (B for native speakers; C for this learner).**
   - Klahr, Chase & Lovelace 1983 (alphabet): the alphabet is held as a few chunks of forward-linked
     letters; finding a letter is a serial search for the chunk, then within the chunk from its
     first letter.
   - Friedman 1983, 1984, 1989 (months, days of the week): adults use two processes, a *verbal list*
     stepped through in order and an *image* of the cycle; which one runs depends on the task.
   - Zhuang & Vanek 2025 (*Language and Cognition*; 30 English, 30 Chinese, 30 Chinese–English
     bilinguals): English speakers, whose month and day names are opaque, reported verbal listing;
     Chinese speakers, whose names are numbered, reported numerical reasoning, were faster on month
     questions and more accurate overall (about 95% against about 89%). Day questions showed no
     group difference.
   → Recitation builds the list. Use needs the member: "see you on 木曜日" must not require counting
   from Monday. Whether an adult learner's new series behaves like a native speaker's is untested;
   this is the likeliest transfer, not a finding.
   → Japanese months are numbered (一月 … 十二月). Set 7 is close to free once the numbers are known;
   only the readings 四月 しがつ · 七月 しちがつ · 九月 くがつ need learning. It may not need its own slot.

3. **Order errors are position errors, and likeness makes them worse (A for lab lists; C for this
   use).** In serial recall, items recalled out of place move to neighbouring positions; similar
   items swap more than dissimilar ones (Kowialiewski, Majerus & Oberauer 2023); position is coded
   relative to the start and the end, so the middle of a list is weakest (Henson's start–end
   model; the bowed serial-position curve). Solway, Murdock & Kahana 2012 note that early work on
   multi-trial list learning already found people use position, not only item-to-item chaining.
   → Set 1's baseline is this pattern: ど, す and げつ all appeared, each on the wrong day; もく and
   きん (positions 4 and 5) were right; all seven share ようび, so the items are as alike as a list
   can be. **Prediction to check in the log:** after か and にち are learned, the last errors are
   swaps, not blanks.
   → A member tied only to its neighbours can only swap. A member tied to its own meaning has a
   second way in. The kanji ruling (weekdays written in kanji) gives that for free: each day part
   is a word with its own meaning.
   - Supporting, for the general idea of adding a meaning hook: Chiu & Hawkins 2023 (keyword
     mnemonic + retrieval practice, productive test): equal to retrieval alone immediately and at
     one week, better at four weeks (B, one classroom study).

4. **Keep testing the whole set; three days is a defensible "done" (A, already in the repo).**
   - Karpicke & Roediger 2008 (*Science*): once a word could be recalled, dropping it from further
     *testing* left about 35% recall a week later; continued testing of everything did far better
     (figure via APA summary; the paper's abstract says "large positive effect"). Soderstrom et al.
     2016 replicated the testing result and showed restudy also helps once spacing is equal.
   - `00-survey.md` #2 (Rawson & Dunlosky): one correct recall in each of three spaced sessions;
     gains flatten after three. #3 (Kornell & Bjork): learners drop items too early.
   - Page & Norris 2009; Norris, Page & Hall 2018 (Hebb repetition effect): recalling the same
     sequence in order, again and again, is itself what moves a sequence into long-term memory.
   → Supports three rulings as they stand: the set stays until the whole set is right; right on
   three separate days; a finished set returns as a whole run. It also answers "does a miss bring
   back the set or the member" as far as evidence can: nothing favours dropping the members that
   were right. Whole set, and log which member failed.

5. **Numbers in a second language stay slow and need their own kind of practice (B).**
   - Lin et al. 2012 (review in the introduction): bilinguals calculate more slowly and less
     accurately in the second language.
   - A Luxembourg study (authors not confirmed this pass; "Weaker semantic priming effects with number words in the second
     language of math learning"): a processing cost for number meaning remained in highly
     proficient bilinguals after seven school years of maths in that language.
   - 平形・酒井 2013, as reported in a Tokyo Gakugei review of Japanese quantifier research
     (secondhand): learners at the lower-intermediate level hear numbers accurately, but accuracy
     falls as the number of digits grows.
   → Counting 0–10 in order is the entry ticket, not the skill. For sets 2–6 and 10 the unit to
   practise is an arbitrary number, price or time, in both directions (digits → Japanese, Japanese
   → digits), and in the end by ear. By ear needs audio: a doctrine decision with a cost line, not
   part of this trial.
   → For the rule-built sets, the thing to recite is the short exception list (さんびゃく ろっぴゃく
   はっぴゃく さんぜん はっせん; the ぷん rows; 四時 よじ, 九時 くじ) and the test is random composition.

6. **Counters: the difficulty is the sound change, and method matters less than expected (C+).**
   - Garmaeva 2022 (Russian-speaking learners; input-only practice vs output practice; tests
     before, after, two weeks later): both improved comprehension and production, with no
     significant difference between them. Hardest items: the doubled consonant in さつ, telling まい
     from さつ, and ほん / ぽん / ぼん.
   - The Tokyo Gakugei review (102 learner essays, 1985–1998, descriptive): learners fall back on
     つ and 個 when the right counter does not come; 岩田 2011: intermediate learners rarely get
     beyond 人 and つ. Teaching advice it reports (岡崎 1993; 田中 1986) is experience, not tested:
     times and prices first, few counters at a time, do not jump on over-regular readings.
     The review itself says teaching methods for counters lack empirical tests.
   → Grouping counters by sound family (set 13) puts the practice where the errors are, and agrees
   with `08-night-sheet-growth.md` finding 4 (mix the confusable ones once introduced).
   → ひとつ–とお (set 11) is what learners actually reach for. That is an argument for meeting it
   earlier than eleventh, since it makes every later counter failure recoverable. Reasoning, C.

7. **Learn a set alone, bring it back mixed (B by analogy).** `08` finding 5 (Suzuki & Sunada 2019:
   blocked then mixed beat either alone) and finding 4 (mixing helps most where categories are
   alike). The confusions that matter later cross sets: 火曜日 / 九日 / 九時, and 日 read にち, か, ひ, び.
   → The return run of finished sets is the natural place to mix members of different sets. No
   study tests this on series.

## What this means for the trial and the later spec (proposals, not rulings)

| Ruling or open point in `decisions.md` | Evidence says | Proposal |
| :-- | :-- | :-- |
| Own exercise, out of the queue | Holds (1) | Keep. |
| Set stays until the whole set is right | Holds (4) | Keep. |
| Done = whole set right on three separate days | Holds (4, `00` #2) | Keep. |
| Finished set returns as one whole run | Holds (4) | Keep; mix sets on return once two are finished (7). |
| A miss: the set or the member? | Whole set (4) | Whole set returns; log the member and the error type. |
| Format: write all seven from one cue | Installs the chain; does not test members (2) | Keep as the practice. **Add single-member questions, out of order, both directions, to the two-week cold test**, and to "done" if that test comes in low. |
| Kanji with the reading underneath | Helps position errors (3) | Keep. Say the meaning of each day part once at correction. |
| "A closed series you could recite" as the concept | True for sets 1, 8, 11, 12 | Sets 2–6 and 10 are a rule plus exceptions (5): recite the exceptions, test random items. |
| Months as set 7 | Numbered, nearly free (2) | Fold into numbers, three readings to learn. |
| Relative time as set 9 | It is a grid (先 / 今 / 来 × 週 / 月 / 年), and grids were left out elsewhere | Same evidence as any set: none specific. Trial it as "fill the grid"; flag the inconsistency with "Left out: grids". |
| Counters by sound family | Matches where errors are (6) | Keep. Consider ひとつ–とお earlier than eleventh. |

## Not found
- Any controlled study of teaching weekdays, numbers, dates or counters as a series versus spread
  out, in any second language.
- Any study of adult learners on recitation versus random access for a newly learned series.
- Any trial of the order in which counter sets should be taught. Minna's order is a textbook's
  choice.
- How long a learned foreign series survives without use.

## Falsified by
- **Recitation is enough** (the trial's current assumption) is wrong if, two weeks after set 1 is
  done, single weekdays asked out of order score clearly below the recited run. Then single-member
  questions join the daily practice.
- **The position account** (finding 3) is wrong if the remaining errors on set 1 are mostly blanks
  or misspellings rather than swaps. Then the problem is the word forms (よび for ようび on all five
  attempts is already a form error, the long-vowel gap, separate from order).
- The decision's own falsifiers stand: cold test under ~80%, or set time rising while scores stay
  flat (baseline 3:33).

## To log from practice 2 on (costs nothing)
Per line: right · swapped (which day's part) · blank · form error (e.g. よび). Per day: time.
This is what findings 3 and 4 need to be checked against this learner.

## Sources
- Li, Uchihara, Nakata & Murphy 2026, *System* 142, 104141 (authors' summary and abstract
  snippets; full text did not load). https://doi.org/10.1016/j.system.2026.104141 ·
  https://www.intcul.tohoku.ac.jp/ja/news/article/465
- Tinkham 1993, *System* 21:371–380; Tinkham 1997, *Second Language Research* 13:138–163; Waring
  1997 (titles and secondhand).
- Klahr, Chase & Lovelace 1983, *JEP: LMC* 9:462–477 (via comment and reply abstracts).
  https://www.cmu.edu/dietrich/psychology/pdf/klahr/PDFs/journal%20of%20exp%20psych%2094.pdf
- Friedman 1983, *JEP: LMC* 9:650–666; Friedman 2005, *Learning and Motivation* 36:145–158
  (snippets). https://serc.carleton.edu/files/research_on_learning/synthesis/journalclub/friedman_2005.pdf
- Zhuang & Vanek 2025, *Language and Cognition* 17, e26 (first 100,000 characters of the page).
  https://www.cambridge.org/core/journals/language-and-cognition/article/when-the-days-arent-numbered-calendar-calculations-in-transparent-and-opaque-systems/3EA7FB5738BA19E530ABBD33DE7CE306
- Solway, Murdock & Kahana 2012 (snippet). https://pmc.ncbi.nlm.nih.gov/articles/PMC3282556
- Kowialiewski, Majerus & Oberauer 2023, *JEP: LMC* (snippet).
- Henson 1996, PhD thesis, start–end model (snippet). https://www.fil.ion.ucl.ac.uk/~rhenson/henson-phd.pdf
- Chiu & Hawkins 2023, *Journal on English as a Foreign Language* (abstract).
  https://doaj.org/article/035cb63742544fc19fcd8228faec5938
- Karpicke & Roediger 2008, *Science* 319:966–968 (abstract; 35% figure from
  https://www.apa.org/monitor/2008/06/testing). Soderstrom, Kerr & Bjork 2016, *Psychological
  Science* (abstract).
- Page & Norris 2009, *Phil. Trans. R. Soc. B* 364:3737–3753 (abstract).
  https://pmc.ncbi.nlm.nih.gov/articles/PMC2846317 · Norris, Page & Hall 2018 (abstract).
  https://pmc.ncbi.nlm.nih.gov/articles/PMC5954922
- Lin et al. 2012, fMRI study of bilingual mental addition (introduction snippet).
  https://ilabs.uw.edu/sites/default/files/2012_Lin_etal.pdf
- "Weaker semantic priming effects with number words in the second language of math learning"
  (abstract; authors not confirmed this pass). https://orbilu.uni.lu/bitstream/10993/60489/1/BiNNP_Final_Open.pdf
- Garmaeva 2022, 小出記念日本語教育学会論文集 30 (abstract).
  https://koidekinen.org/archives/research/2022-garmaeva
- 日本語数量詞・数量表現研究の概観, Tokyo Gakugei University (summary of the PDF; author not
  captured this pass). https://u-gakugei.repo.nii.ac.jp/record/49321/files/13447068_40_01.pdf
- In the repo: `00-survey.md` #2–4 · `01-n5-word-list.md` §1.3 · `08-night-sheet-growth.md` 4–5.
