# Research 10 — the queue past 210: candidate list (DRAFT, 2026-11-29)

**Status: a draft to react to, not the list.** Built by script from the rulings in `decisions.md`
2026-11-29 ("The queue past 210"). It answers "which words would be added, in what order". It is
**not** ready to become data: see "What this draft cannot do" below. Nothing here changes
`public/words/n5.json`.

## How it was built
- **Pool:** the community N5 list (718 rows, `open-anki-jlpt-decks`) minus the words already in the
  210, plus non-N5 content words with CEJC conversation rank ≤ 500.
- **Order:** CEJC short-unit rank, most-said first (the same table the 210 used).
- **Taken out, by ruling:** ordered-set words · counters and affixes · the second of a
  same-sounding pair · particles, endings and fillers.

## Counts
| Group | Words |
| :-- | :-- |
| N5 list, ranked | 345 |
| N5 list, no rank in the table (mostly compounds) | 58 |
| Non-N5, rank ≤ 500 | 123, less 14 dropped as pieces, duplicates or blunt words (ruled 2026-11-29) |
| **Candidates in all** | **about 512** |
| Still unseen in the 210 (as of day 13) | 111 |
| Held: ordered-set words | 56 |
| Held: counters and affixes | 31 |
| Held: same reading as a word in the 210 | 14 (about 5 true twins; the rest are the same word spelled in kanji) |

## What this draft cannot do (the research pass)
1. **Ranks marked ~ were matched by reading only** and may belong to a same-sounding word.
2. **Non-N5 words are shown in the corpus's dictionary spelling** (矢張り, 貰う, 呉れる). The form
   rule (kana, kanji, upgrade mark) has not been applied to any word here.
3. **Meanings** are the community lists' glosses; non-N5 words not on the N4 list carry the agent's
   own gloss (marked †). All need a dictionary pass, and every meaning must be unique.
4. **Register tags** are not attached. Source ruled 2026-11-29: JMdict, also for meanings and the
   usually-kana flag.
5. **Unranked compounds** are not yet placed. Rule (ruled 2026-11-29): the rank of the rarest part.
6. **Usually-written-in-kana** flags are not loaded.

## The candidates, most-said first
`src`: N5 = community N5 list · N4 = not N5, on the community N4 list · — = on neither.

| # | rank | word | reading | meaning | src |
| ---: | ---: | :-- | :-- | :-- | :-- |
| 1 | 7 | そう | そう | yes; appears, to be the case | N5 |
| 2 | 29~ | ない | ない | there isn't, doesn't have | N5 |
| 3 | 45 | まあ | まあ | well; kind of † | — |
| 4 | 48 | 思う | おもう | to think, to feel | N4 |
| 5 | 53 | 事 | こと | thing(s), matter(s), fact | N4 |
| 6 | 61 | こう | こう | like this, this way | N4 |
| 7 | 63 | 凄い | すごい | terrific, great | N4 |
| 8 | 81 | 矢張り | やはり | as I thought, absolutely | N4 |
| 9 | 102 | 俺 | おれ | I (male, rough) † | — |
| 10 | 111 | 奴 | やつ | guy; thing (rough) † | — |
| 11 | 118 | 全然 | ぜんぜん | not at all; wholly, entirely | N4 |
| 12 | 119 | 貰う | もらう | to receive | N4 |
| 13 | 133 | 訳 | わけ | reason; explanation | N4 |
| 14 | 139 | 駄目 | だめ | useless, no good, hopeless | N4 |
| 15 | 140 | 呉れる | くれる | to give, to do for | N4 |
| 16 | 162 | 成る程 | なるほど | I see; I now understand | N4 |
| 17 | 176 | 別 | べつ | distinction, different | N4 |
| 18 | 179 | 普通 | ふつう | common; usual | N4 |
| 19 | 195 | 確か | たしか | if I remember correctly; certain, definite | N4 |
| 20 | 199 | 下さる | くださる | (hon.) to give, to confer | N4 |
| 21 | 203 | 僕 | ぼく | I (used by men towards those of equal or lower status) | N4 |
| 22 | 204 | 考える | かんがえる | to think (about); to consider | N4 |
| 23 | 210 | ちゃんと | ちゃんと | properly † | — |
| 24 | 211 | ずっと | ずっと | the whole time; far more † | — |
| 25 | 214 | 頂く | いただく | -- extra-modest expression for たべる and のむ; humble expression for もらう -- | N4 |
| 26 | 215 | 御免 | ごめん | sorry (casual) † | — |
| 27 | 219 | 絶対 | ぜったい | definitely † | — |
| 28 | 227 | 辺 | へん | area, vicinity | N5 |
| 29 | 229 | 変わる | かわる | to change (v.i.), to be transformed, to vary | N4 |
| 30 | 233 | 一杯 | いっぱい | full, to the utmost | N4 |
| 31 | 234 | やばい | やばい | awful; amazing (slang) † | — |
| 32 | 236 | 一応 | いちおう | just in case; more or less † | — |
| 33 | 236 | 旨い | うまい | delicious; skillful; fortunate | N4 |
| 34 | 241 | 最初 | さいしょ | beginning, first | N4 |
| 35 | 243 | 止める | やめる | to end, to stop | N4 |
| 36 | 254 | 昔 | むかし | old days; past | N4 |
| 37 | 259 | 怖い | こわい | scary, frightening | N4 |
| 38 | 263 | 目茶 | めちゃ | really, crazy (slang) † | — |
| 39 | 265 | 結局 | けっきょく | in the end † | — |
| 40 | 268 | 例えば | たとえば | for example, e.g. | N4 |
| 41 | 271 | さっき | さっき | a little while ago | N4 |
| 42 | 273 | 色んな | いろんな | various (casual) † | — |
| 43 | 280 | 最近 | さいきん | recently, nowadays, in recent years, most recent, latest | N4 |
| 44 | 281 | 御前 | おまえ | you (rough) † | — |
| 45 | 289 | 見える | みえる | to be visible; -- polite verb meaning 来る (くる) -- | N4 |
| 46 | 291 | 大体 | だいたい | approximately; in most cases; in general; to begin with (same as もともと) | N4 |
| 47 | 293 | 過ぎる | すぎる | to exceed, to go beyond | N4 |
| 48 | 296 | ママ | まま | as it is | N4 |
| 49 | 299 | 今度 | こんど | now, this time, near future, one of these days, next time | N4 |
| 50 | 300 | 無理 | むり | unreasonable, impossible | N4 |
| 51 | 304 | まじ | まじ | seriously (slang) † | — |
| 52 | 305 | 此の間 | このあいだ | the other day, recently | N4 |
| 53 | 311 | 侭 | まま | as it is | N4 |
| 54 | 315 | 唯 | ただ | just, only; free of charge † | — |
| 55 | 318 | 最後 | さいご | last, end | N4 |
| 56 | 319 | 逆 | ぎゃく | opposite, reverse † | — |
| 57 | 321 | 先ず | まず | first (of all), to start with | N4 |
| 58 | 325 | オーケー | おーけー | OK † | — |
| 59 | 329 | 若し | もし | if | N4 |
| 60 | 331 | 願う | ねがう | to wish, to ask † | — |
| 61 | 341 | 食う | くう | to eat (rough) † | — |
| 62 | 342 | パパ | ぱぱ | papa, daddy | N4 |
| 63 | 343 | 取り敢えず | とりあえず | for now, first of all † | — |
| 64 | 349 | 急度 | きっと | surely, definitely, undoubtedly, certainly | N4 |
| 65 | 355 | 為さる | なさる | -- honorific expression for する -- | N4 |
| 66 | 359 | 頑張る | がんばる | to try one's best, to try hard, to persist | N4 |
| 67 | 361 | 関係 | かんけい | relation(ship), connection | N4 |
| 68 | 364 | 方 | かた | -- honorific form for 人 (ひと) --; way of doing | N5 |
| 69 | 375 | 為 | ため | good, advantage, in order to | N4 |
| 70 | 381 | 喋る | しゃべる | to chat, to talk † | — |
| 71 | 383 | 上がる | あがる | to rise, to go up | N4 |
| 72 | 385 | 取れる | とれる | to come off; can be taken † | — |
| 73 | 390 | 必要 | ひつよう | necessary | N4 |
| 74 | 392 | 送る | おくる | to send, to dispatch | N4 |
| 75 | 395 | 嘘 | うそ | lie | N4 |
| 76 | 397 | 高校 | こうこう | high school; senior high school | N4 |
| 77 | 399 | 場合 | ばあい | case, situation | N4 |
| 78 | 402 | 頭 | あたま | head | N5 |
| 79 | 402 | 死ぬ | しぬ | to die | N5 |
| 80 | 407~ | あちら | あちら | this way (polite) | N5 |
| 81 | 407 | 勿論 | もちろん | certainly, of course | N4 |
| 82 | 409 | ああ | ああ | Ah!, Oh! | N5 |
| 83 | 409 | 無くなる | なくなる | to disappear, to get lost | N4 |
| 84 | 411 | 中々 | なかなか | very, considerably, quite | N4 |
| 85 | 414 | びっくり | びっくり | surprise † | — |
| 86 | 416 | 頼む | たのむ | to request, to ask (a favor) | N5 |
| 87 | 420 | 時代 | じだい | age, period, epoch, era | N4 |
| 88 | 421 | 然も | しかも | moreover † | — |
| 89 | 422 | 受ける | うける | to take (an examination, interview, etc.); to receive | N4 |
| 90 | 424 | 形 | かたち | shape | N4 |
| 91 | 427 | 近い | ちかい | near, close by, short | N5 |
| 92 | 428 | 味 | あじ | flavor, taste | N4 |
| 93 | 435 | 色 | いろ | color | N5 |
| 94 | 436 | 一杯 | いっぱい | full, to the utmost | N4 |
| 95 | 438 | 若い | わかい | young | N5 |
| 96 | 439 | 言葉 | ことば | language; word(s); expression(s) | N5 |
| 97 | 440 | 大事 | だいじ | important, valuable, serious matter | N4 |
| 98 | 442 | 可笑しい | おかしい | strange; odd; funny | N4 |
| 99 | 443 | 夜 | よる | evening, night | N5 |
| 100 | 444 | 決まる | きまる | to be set; fixed (v.i.) | N4 |
| 101 | 446 | ビール | びーる | beer † | — |
| 102 | 447 | 動く | うごく | to move | N4 |
| 103 | 449 | どんどん | どんどん | quickly and steadily; at a rapid pace | N4 |
| 104 | 450 | 基本 | きほん | basics † | — |
| 105 | 451 | 決める | きめる | to decide (v.t.) | N4 |
| 106 | 452 | 失礼 | しつれい | discourtesy, impoliteness; Excuse me | N4 |
| 107 | 453 | 気持ち | きもち | feeling, sensation, mood | N4 |
| 108 | 455 | 呼ぶ | よぶ | to call (one's name); to invite | N5 |
| 109 | 455 | 意外 | いがい | other than, with the exception of, excepting | N4 |
| 110 | 459 | 親 | おや | a parent | N4 |
| 111 | 460 | 間 | あいだ | space, interval | N4 |
| 112 | 461 | 初めて | はじめて | for the first time | N5 |
| 113 | 461 | 面倒 | めんどう | bother, trouble † | — |
| 114 | 463 | 部屋 | へや | a room | N5 |
| 115 | 463 | 場所 | ばしょ | place, location | N4 |
| 116 | 468 | 肉 | にく | meat | N5 |
| 117 | 471 | 落ちる | おちる | to fall, to drop | N4 |
| 118 | 471 | 始める | はじめる | to start, to begin | N4 |
| 119 | 474 | 甘い | あまい | generous, sweet | N5 |
| 120 | 476 | 回る | まわる | to go round † | — |
| 121 | 477 | 授業 | じゅぎょう | a class (of school) | N5 |
| 122 | 480 | 以上 | いじょう | more than; this is all | N4 |
| 123 | 480 | 今回 | こんかい | this time † | — |
| 124 | 482 | 残る | のこる | to remain (v.i.), to be left | N4 |
| 125 | 484 | 開ける | あける | to open (v.t.) | N5 |
| 126 | 484 | 勉強 | べんきょう | study | N5 |
| 127 | 488 | 声 | こえ | voice | N5 |
| 128 | 488 | 研究 | けんきゅう | study, research, investigation | N4 |
| 129 | 491 | 足 | あし | foot; leg | N5 |
| 130 | 494 | 客 | きゃく | guest, customer | N4 |
| 131 | 494 | 元々 | もともと | originally † | — |
| 132 | 496 | 料理 | りょうり | cooking; cuisine | N5 |
| 133 | 497 | 戻る | もどる | to return (v.i.); to come back | N4 |
| 134 | 500 | 住む | すむ | to reside, to live in | N5 |
| 135 | 500 | 特に | とくに | particularly | N4 |
| 136 | 503 | 忙しい | いそがしい | busy (people, days) | N5 |
| 137 | 503~ | お腹 | おなか | stomach | N5 |
| 138 | 508~ | どの | どの | which | N5 |
| 139 | 511 | 押す | おす | to push, to press, to stamp (e.g., a passport) | N5 |
| 140 | 512 | 野菜 | やさい | vegetable | N5 |
| 141 | 514 | 遊ぶ | あそぶ | to play; to spend time pleasantly; to hang out | N5 |
| 142 | 519 | 寒い | さむい | cold (in reference to weather) | N5 |
| 143 | 525 | 暑い | あつい | hot (in reference to weather), warm | N5 |
| 144 | 528 | 座る | すわる | to sit | N5 |
| 145 | 529 | 走る | はしる | to run | N5 |
| 146 | 533 | 働く | はたらく | to work | N5 |
| 147 | 536 | 借りる | かりる | to borrow, to owe | N5 |
| 148 | 540 | 体 | からだ | body; health | N5 |
| 149 | 540 | 元気 | げんき | health(y), energetic | N5 |
| 150 | 540 | 困る | こまる | to be bothered, to have difficulty | N5 |
| 151 | 548 | 危ない | あぶない | dangerous, critical | N5 |
| 152 | 548 | 横 | よこ | beside; side; width | N5 |
| 153 | 552 | 結婚 | けっこん | marriage (get married) | N5 |
| 154 | 552 | 引く | ひく | to pull, to draw; subtract | N5 |
| 155 | 561 | 吸う | すう | to breathe in, to suck | N5 |
| 156 | 563 | 飛ぶ | とぶ | to fly, to hop | N5 |
| 157 | 573~ | 隣 | となり | next to, next door to | N5 |
| 158 | 581 | 段々 | だんだん | gradually, by degrees | N5 |
| 159 | 581 | どんな | どんな | what, what kind of | N5 |
| 160 | 585 | 英語 | えいご | English (language) | N5 |
| 161 | 590 | 重い | おもい | heavy; serious | N5 |
| 162 | 592 | キロ | キロ | (abbr.) kilo (kilogram) | N5 |
| 163 | 592 | キロ | キロ | (abbr.) kilo (kilometer) | N5 |
| 164 | 596 | 疲れる | つかれる | to get (become) tired; to become fatigued | N5 |
| 165 | 602 | 止まる | とまる | to come to a halt | N5 |
| 166 | 602 | 渡す | わたす | to hand (something) over (v.t.); to get across | N5 |
| 167 | 615 | 起きる | おきる | to get up (e.g., from sleeping); to happen | N5 |
| 168 | 620 | 洗う | あらう | to wash | N5 |
| 169 | 631 | 年 | とし | year, age | N5 |
| 170 | 631 | 昼 | ひる | noon, daytime | N5 |
| 171 | 635 | 辛い | からい | hot and spicy; salty | N5 |
| 172 | 635 | 広い | ひろい | spacious; wide; broad | N5 |
| 173 | 639~ | 降りる | おりる | to get off | N5 |
| 174 | 644 | 旅行 | りょこう | travel, trip | N5 |
| 175 | 651 | 遅い | おそい | slow; (to be) late | N5 |
| 176 | 656 | 口 | くち | job opening; mouth | N5 |
| 177 | 658 | 嫌い | きらい | dislike | N5 |
| 178 | 663 | 沢山 | たくさん | many, much | N5 |
| 179 | 667 | 始まる | はじまる | (something) begins | N5 |
| 180 | 667~ | 貼る | はる | to post; to paste; to attach | N5 |
| 181 | 672 | 道 | みち | road, street; way, directions | N5 |
| 182 | 673 | 近く | ちかく | nearby; in the neighborhood | N5 |
| 183 | 673 | 病院 | びょういん | hospital | N5 |
| 184 | 684~ | うるさい | うるさい | noisy; annoying | N5 |
| 185 | 689 | 歌う | うたう | to sing | N5 |
| 186 | 690 | 遠い | とおい | far (away), distant | N5 |
| 187 | 692 | 熱い | あつい | hot (objects) | N5 |
| 188 | 692 | 木 | き | tree, wood, timber | N5 |
| 189 | 696 | 降る | ふる | to precipitate, to fall (e.g., rain, snow, etc.) | N5 |
| 190 | 703 | 塩 | しお | salt | N5 |
| 191 | 705 | 花 | はな | flower | N5 |
| 192 | 711 | うち | うち | home; house; my place | N5 |
| 193 | 711 | 学生 | がくせい | student | N5 |
| 194 | 714 | 歌 | うた | a song | N5 |
| 195 | 714 | 音楽 | おんがく | Music | N5 |
| 196 | 717 | 休む | やすむ | to rest, to have a break, to get time off | N5 |
| 197 | 720 | 大人 | おとな | adult | N5 |
| 198 | 737 | 着く | つく | to arrive at, to reach | N5 |
| 199 | 739 | 練習 | れんしゅう | (to) practice | N5 |
| 200 | 741 | 絵 | え | a painting; a picture; a drawing | N5 |
| 201 | 741 | 大好き | だいすき | very like-able, like very much | N5 |
| 202 | 749 | 雨 | あめ | rain | N5 |
| 203 | 749 | 映画 | えいが | movie, film | N5 |
| 204 | 749 | 貸す | かす | to lend | N5 |
| 205 | 765 | 公園 | こうえん | a park | N5 |
| 206 | 766 | 女 | おんな | woman, female | N5 |
| 207 | 770 | 椅子 | いす | chair | N5 |
| 208 | 770 | 魚 | さかな | fish | N5 |
| 209 | 777~ | はく | はく | to put on (items below your waist) | N5 |
| 210 | 784 | そうして | そうして | and, like that | N5 |
| 211 | 786~ | はい | はい | yes | N5 |
| 212 | 789 | 犬 | いぬ | dog | N5 |
| 213 | 792 | 返す | かえす | to return something | N5 |
| 214 | 801 | 古い | ふるい | old (in reference to objects, not people), aged, ancient | N5 |
| 215 | 801 | 雪 | ゆき | snow | N5 |
| 216 | 806 | 家族 | かぞく | family, members of a family | N5 |
| 217 | 806 | 紙 | かみ | paper | N5 |
| 218 | 814 | 鳥 | とり | chicken (lit., bird) | N5 |
| 219 | 818 | 上手 | じょうず | be good at, skillful | N5 |
| 220 | 826~ | まずい | まずい | terrible (in reference to food), unappetizing, unpleasant (taste) | N5 |
| 221 | 829 | 歯 | は | tooth | N5 |
| 222 | 834 | 猫 | ねこ | cat | N5 |
| 223 | 863 | 短い | みじかい | short (length) | N5 |
| 224 | 868 | 白い | しろい | white | N5 |
| 225 | 874 | 教室 | きょうしつ | classroom | N5 |
| 226 | 874 | 狭い | せまい | narrow; not spacious | N5 |
| 227 | 874~ | なぜ | なぜ | why (same as どうして) | N5 |
| 228 | 880~ | 暖かい | あたたかい | warm | N5 |
| 229 | 887 | 消す | けす | to erase, to delete, to turn off power | N5 |
| 230 | 890 | 青 | あお | blue | N5 |
| 231 | 890 | 薄い | うすい | thin, weak | N5 |
| 232 | 890 | 並ぶ | ならぶ | to line up, to stand in a line (v.i.) | N5 |
| 233 | 890 | 細い | ほそい | thin, slender, fine | N5 |
| 234 | 910 | 赤 | あか | red | N5 |
| 235 | 910 | 白 | しろ | white | N5 |
| 236 | 910~ | たばこ | たばこ | tobacco, cigarettes | N5 |
| 237 | 922 | 砂糖 | さとう | sugar | N5 |
| 238 | 922 | 質問 | しつもん | question, inquiry | N5 |
| 239 | 933~ | 登る | のぼる | to climb | N5 |
| 240 | 938 | 醤油 | しょうゆ | soy sauce | N5 |
| 241 | 942 | 卵 | たまご | egg | N5 |
| 242 | 944 | 海 | うみ | sea, beach | N5 |
| 243 | 944 | 川 | かわ | river | N5 |
| 244 | 944 | 生徒 | せいと | student; pupil | N5 |
| 245 | 952 | 汚い | きたない | dirty, unclean, filthy | N5 |
| 246 | 958 | 生まれる | うまれる | to be born | N5 |
| 247 | 964 | 開く | あく | to open, to become open | N5 |
| 248 | 969 | 軽い | かるい | light, non-serious, minor | N5 |
| 249 | 985 | 国 | くに | country; place of origin | N5 |
| 250 | 985 | メートル | メートル | meter | N5 |
| 251 | 995 | 大きな | おおきな | big | N5 |
| 252 | 995 | 漢字 | かんじ | kanji; Chinese character | N5 |
| 253 | 1021 | 動物 | どうぶつ | animal | N5 |
| 254 | 1021 | 暇 | ひま | free time, leisure | N5 |
| 255 | 1027 | 薬 | くすり | medicine | N5 |
| 256 | 1034 | 弟 | おとうと | younger brother | N5 |
| 257 | 1034 | 牛乳 | ぎゅうにゅう | milk | N5 |
| 258 | 1047 | 黒 | くろ | black | N5 |
| 259 | 1094 | 医者 | いしゃ | doctor; physician | N5 |
| 260 | 1094 | 辞書 | じしょ | dictionary | N5 |
| 261 | 1094 | 掃除 | そうじ | cleaning, sweeping | N5 |
| 262 | 1094~ | 曲る | まがる | to turn, to bend | N5 |
| 263 | 1111~ | とても | とても | very (much), greatly, exceedingly | N5 |
| 264 | 1111 | 荷物 | にもつ | luggage; baggage | N5 |
| 265 | 1117 | 黒い | くろい | black; dark | N5 |
| 266 | 1117 | 母 | はは | (my) mother | N5 |
| 267 | 1135 | 男の子 | おとこのこ | boy | N5 |
| 268 | 1147 | 緑 | みどり | green | N5 |
| 269 | 1162 | 風邪 | かぜ | cold, flu | N5 |
| 270 | 1168 | 風 | かぜ | wind, breeze | N5 |
| 271 | 1168 | 差す | さす | to raise (stretch out) hands, to raise (e.g., umbrella) | N5 |
| 272 | 1168 | 鼻 | はな | nose | N5 |
| 273 | 1168 | 低い | ひくい | short, low | N5 |
| 274 | 1202 | 新聞 | しんぶん | newspaper | N5 |
| 275 | 1213 | 箸 | はし | chopsticks | N5 |
| 276 | 1226 | 赤い | あかい | red | N5 |
| 277 | 1226 | 妹 | いもうと | younger sister (humble) | N5 |
| 278 | 1240 | グラム | グラム | gram | N5 |
| 279 | 1240 | 食べ物 | たべもの | food | N5 |
| 280 | 1251 | 番号 | ばんごう | number, series of digits | N5 |
| 281 | 1251 | 病気 | びょうき | illness; sickness | N5 |
| 282 | 1251~ | 零 | れい | zero, nought | N5 |
| 283 | 1267 | 外国 | がいこく | foreign country; abroad | N5 |
| 284 | 1267~ | 閉める | しめる | to close, to shut | N5 |
| 285 | 1267 | 締める | しめる | to tie, to fasten, to tighten | N5 |
| 286 | 1285 | 時々 | ときどき | sometimes | N5 |
| 287 | 1285 | 箱 | はこ | box | N5 |
| 288 | 1319 | 北 | きた | north | N5 |
| 289 | 1319 | 兄弟 | きょうだい | siblings (humble), brothers and sisters | N5 |
| 290 | 1333 | 橋 | はし | bridge | N5 |
| 291 | 1333 | 夕方 | ゆうがた | late afternoon (typically just before dinner time), evening | N5 |
| 292 | 1346 | 下手 | へた | unskillful, poor | N5 |
| 293 | 1367 | 耳 | みみ | ear | N5 |
| 294 | 1367 | 弱い | よわい | weak | N5 |
| 295 | 1382 | 靴 | くつ | shoes, footwear | N5 |
| 296 | 1382 | 夏休み | なつやすみ | summer vacation | N5 |
| 297 | 1382 | 町 | まち | town; city | N5 |
| 298 | 1406 | 買い物 | かいもの | shopping | N5 |
| 299 | 1406 | 消える | きえる | to vanish, to disappear | N5 |
| 300 | 1413 | 青い | あおい | blue | N5 |
| 301 | 1422~ | 背 | せい | (one's) height, stature | N5 |
| 302 | 1422 | 冷たい | つめたい | cold (things, people) | N5 |
| 303 | 1422~ | 出かける | でかける | to go out; to depart | N5 |
| 304 | 1447 | 黄色 | きいろ | yellow | N5 |
| 305 | 1467 | 天気 | てんき | weather | N5 |
| 306 | 1467 | 初め | はじめ | beginning, start | N5 |
| 307 | 1483~ | かぶる | かぶる | to wear, to put on (e.g., a hat on the head) | N5 |
| 308 | 1528 | コップ | コップ | a tumbler; a glass | N5 |
| 309 | 1545 | 地図 | ちず | a map | N5 |
| 310 | 1567~ | いかが | いかが | how, in what way | N5 |
| 311 | 1567 | 家庭 | かてい | home; family | N5 |
| 312 | 1567 | 便利 | べんり | convenient, handy | N5 |
| 313 | 1587~ | そば | そば | near, close, beside; Japanese traditional buckwheat noodle | N5 |
| 314 | 1587 | ラジオ | ラジオ | radio | N5 |
| 315 | 1629 | 文章 | ぶんしょう | sentence, text | N5 |
| 316 | 1629 | 磨く | みがく | to brush (teeth); to polish | N5 |
| 317 | 1648 | 洗濯 | せんたく | washing, laundry | N5 |
| 318 | 1663 | 眼鏡 | めがね | eye glasses | N5 |
| 319 | 1684 | 習う | ならう | to learn | N5 |
| 320 | 1703 | カップ | カップ | cup | N5 |
| 321 | 1703 | 東 | ひがし | east | N5 |
| 322 | 1726 | 明るい | あかるい | bright (in reference to personality or weather); cheerful | N5 |
| 323 | 1726 | 雑誌 | ざっし | magazine, journal | N5 |
| 324 | 1726 | 弾く | ひく | to play (a string instrument or piano) | N5 |
| 325 | 1726 | 南 | みなみ | South | N5 |
| 326 | 1753 | 時計 | とけい | a watch; a clock | N5 |
| 327 | 1753 | 渡る | わたる | to cross over, to go across | N5 |
| 328 | 1782~ | 入口 | いりぐち | entrance | N5 |
| 329 | 1782 | 静か | しずか | quiet, calm | N5 |
| 330 | 1782 | 飲み物 | のみもの | drink, beverage | N5 |
| 331 | 1782~ | まっすぐ | まっすぐ | straight (ahead), direct | N5 |
| 332 | 1822 | 服 | ふく | clothes | N5 |
| 333 | 1844 | ニュース | ニュース | news | N5 |
| 334 | 1844 | プール | プール | swimming pool | N5 |
| 335 | 1873 | 泳ぐ | およぐ | to swim | N5 |
| 336 | 1873~ | たて | たて | length, height | N5 |
| 337 | 1873 | 建物 | たてもの | building | N5 |
| 338 | 1902 | 階段 | かいだん | stairs | N5 |
| 339 | 1902 | 散歩 | さんぽ | walk, stroll | N5 |
| 340 | 1945 | 咲く | さく | to bloom | N5 |
| 341 | 1967 | 庭 | にわ | garden | N5 |
| 342 | 1967 | ペン | ペン | pen | N5 |
| 343 | 1998 | 銀行 | ぎんこう | bank | N5 |
| 344 | 1998 | 父 | ちち | (my) father | N5 |
| 345 | 1998 | 机 | つくえ | desk | N5 |
| 346 | 1998~ | りっぱ | りっぱ | splendid, fine | N5 |
| 347 | 2041 | 黄色い | きいろい | yellow | N5 |
| 348 | 2041 | 宿題 | しゅくだい | homework | N5 |
| 349 | 2041 | 茶碗 | ちゃわん | rice bowl | N5 |
| 350 | 2090 | 答える | こたえる | to answer, to reply | N5 |
| 351 | 2090 | 西 | にし | west | N5 |
| 352 | 2125 | 無くす | なくす | to lose something | N5 |
| 353 | 2153 | 角 | かど | corner (e.g., desk, pavement) | N5 |
| 354 | 2153 | ドア | ドア | door (Western style) | N5 |
| 355 | 2153 | ノート | ノート | notebook | N5 |
| 356 | 2153 | ペット | ペット | pet | N5 |
| 357 | 2199 | 涼しい | すずしい | cool, refreshing (in reference to weather) | N5 |
| 358 | 2246 | アパート | アパート | apartment (abbr.) | N5 |
| 359 | 2246 | 石鹸 | せっけん | soap | N5 |
| 360 | 2278 | 並べる | ならべる | to put (things) side by side; to line up | N5 |
| 361 | 2278 | ベッド | ベッド | bed | N5 |
| 362 | 2278 | 丸い | まるい | round, circular | N5 |
| 363 | 2319 | 玄関 | げんかん | entrance (to a house or a building) | N5 |
| 364 | 2319 | 小さな | ちいさな | small, little | N5 |
| 365 | 2319 | 帽子 | ぼうし | hat; cap | N5 |
| 366 | 2376 | 鉛筆 | えんぴつ | pencil | N5 |
| 367 | 2422 | 太い | ふとい | fat, thick | N5 |
| 368 | 2467 | 洋服 | ようふく | Western-style clothes | N5 |
| 369 | 2523 | 紅茶 | こうちゃ | black tea | N5 |
| 370 | 2523 | ズボン | ズボン | trousers | N5 |
| 371 | 2523 | 吹く | ふく | to blow (wind, etc.) | N5 |
| 372 | 2523 | 窓 | まど | window | N5 |
| 373 | 2581 | 空 | そら | sky | N5 |
| 374 | 2636 | 食堂 | しょくどう | cafeteria, dining hall | N5 |
| 375 | 2688 | 厚い | あつい | kind, warm(hearted), thick, deep | N5 |
| 376 | 2688 | テープ | テープ | tape | N5 |
| 377 | 2751 | フォーク | フォーク | fork | N5 |
| 378 | 2809 | 鍵 | かぎ | a lock; a key | N5 |
| 379 | 2809 | 晩 | ばん | evening | N5 |
| 380 | 2883 | 靴下 | くつした | socks | N5 |
| 381 | 2883 | コート | コート | coat; court (e.g., tennis) | N5 |
| 382 | 2944 | 兄 | あに | (my) older brother (humble) | N5 |
| 383 | 2944 | 切符 | きっぷ | a ticket | N5 |
| 384 | 2944 | 村 | むら | village | N5 |
| 385 | 3026~ | かばん | かばん | bag, basket | N5 |
| 386 | 3026 | カレンダー | カレンダー | calendar | N5 |
| 387 | 3026 | 財布 | さいふ | wallet | N5 |
| 388 | 3103 | 脱ぐ | ぬぐ | to take off (clothes) | N5 |
| 389 | 3103 | 平仮名 | ひらがな | hiragana | N5 |
| 390 | 3103 | ボタン | ボタン | button | N5 |
| 391 | 3170 | 姉 | あね | (my) older sister (humble) | N5 |
| 392 | 3170~ | 閉まる | しまる | to close, to be closed | N5 |
| 393 | 3170 | 大切 | たいせつ | important | N5 |
| 394 | 3250 | 手紙 | てがみ | letter | N5 |
| 395 | 3250 | デパート | デパート | (abbr.) department store | N5 |
| 396 | 3250 | ナイフ | ナイフ | knife | N5 |
| 397 | 3250 | 封筒 | ふうとう | envelope | N5 |
| 398 | 3410 | 果物 | くだもの | fruit | N5 |
| 399 | 3410 | ストーブ | ストーブ | heater (lit: stove) | N5 |
| 400 | 3599 | 台所 | だいどころ | kitchen | N5 |
| 401 | 3599 | 出口 | でぐち | an exit | N5 |
| 402 | 3599 | 夕飯 | ゆうはん | dinner, supper, evening meal | N5 |
| 403 | 3599 | 両親 | りょうしん | parents (lit., both parents) | N5 |
| 404 | 3704~ | しかし | しかし | however; but | N5 |
| 405 | 3704 | シャワー | シャワー | shower | N5 |
| 406 | 3704 | 鳴く | なく | to make sound (animal) | N5 |
| 407 | 3704 | 葉書 | はがき | postcard | N5 |
| 408 | 3704 | 晴れる | はれる | to be sunny | N5 |
| 409 | 3704 | 門 | もん | gate | N5 |
| 410 | 3837 | 飴 | あめ | (hard) candy | N5 |
| 411 | 3837 | 片仮名 | かたかな | katakana | N5 |
| 412 | 3837 | 茶色 | ちゃいろ | brown | N5 |
| 413 | 3966 | 大勢 | おおぜい | great number of people | N5 |
| 414 | 3966 | 傘 | かさ | umbrella, parasol | N5 |
| 415 | 3966~ | 鶏肉 | とりにく | chicken meat | N5 |
| 416 | 3966 | 温い | ぬるい | lukewarm | N5 |
| 417 | 4114 | 朝御飯 | あさごはん | breakfast | N5 |
| 418 | 4114~ | どなた | どなた | who | N5 |
| 419 | 4442 | 池 | いけ | pond | N5 |
| 420 | 4442 | 丈夫 | じょうぶ | strong, solid, durable | N5 |
| 421 | 4649 | ギター | ギター | guitar | N5 |
| 422 | 5116 | 上着 | うわぎ | coat, jacket | N5 |
| 423 | 5116 | さあ | さあ | come now, well | N5 |
| 424 | 5116 | 晴れ | はれ | clear (sunny) weather | N5 |
| 425 | 5116 | 昼御飯 | ひるごはん | lunch, midday meal | N5 |
| 426 | 5383 | 豚肉 | ぶたにく | pork | N5 |
| 427 | 5687 | 牛肉 | ぎゅうにく | beef | N5 |
| 428 | 5687 | スカート | スカート | skirt | N5 |
| 429 | 5687~ | でも | でも | but, however | N5 |
| 430 | 5687 | フィルム | フィルム | film (roll of) | N5 |
| 431 | 6059 | 浴びる | あびる | to bathe, to shower | N5 |
| 432 | 6059 | ポケット | ポケット | pocket | N5 |
| 433 | 6059 | 八百屋 | やおや | greengrocer | N5 |
| 434 | 6059 | 廊下 | ろうか | corridor | N5 |
| 435 | 6453 | ネクタイ | ネクタイ | tie, necktie | N5 |
| 436 | 7460 | 花瓶 | かびん | (flower) vase | N5 |
| 437 | 7460 | 交番 | こうばん | police box | N5 |
| 438 | 7460 | セーター | セーター | sweater | N5 |
| 439 | 7460 | 晩御飯 | ばんごはん | dinner, evening meal | N5 |
| 440 | 8120~ | にぎやか | にぎやか | bustling, busy | N5 |
| 441 | 8120 | 灰皿 | はいざら | ashtray | N5 |
| 442 | 8967 | 戸 | と | door (Japanese style) | N5 |
| 443 | 8967 | 本棚 | ほんだな | bookshelf | N5 |
| 444 | 8967 | レコード | レコード | record | N5 |
| 445 | 10047 | 曇る | くもる | to become cloudy, to become dim | N5 |
| 446 | 10047 | ポスト | ポスト | mailbox; post, position | N5 |
| 447 | 10047 | マッチ | マッチ | match | N5 |
| 448 | 11455 | 切手 | きって | postal (postage) stamps | N5 |
| 449 | 11455~ | 警官 | けいかん | police officer | N5 |
| 450 | 11455 | 作文 | さくぶん | essay; composition | N5 |
| 451 | 11455 | じゃ | じゃ | well, well then | N5 |
| 452 | 11455 | ハンカチ | ハンカチ | handkerchief | N5 |
| 453 | 16266 | 易しい | やさしい | easy, plain, simple | N5 |
| 454 | 20704 | 曇り | くもり | cloudiness, cloudy weather | N5 |

## N5 words with no rank in the table
Mostly compounds the short-unit table splits (図書 + 館). Placement rule not ruled.

あっち (あっち) · いいえ (いいえ) · いつも (いつも) · 映画館 (えいがかん) · ええ (ええ) · お母さん (おかあさん) · お菓子 (おかし) · 奥さん (おくさん) · お酒 (おさけ) · お皿 (おさら) · 伯父 (おじさん) · おじいさん (おじいさん) · お茶 (おちゃ) · お手洗い (おてあらい) · お父さん (おとうさん) · お兄さん (おにいさん) · お姉さん (おねえさん) · 伯母さん (おばさん) · おばあさん (おばあさん) · お風呂 (おふろ) · お弁当 (おべんとう) · おまわりさん (おまわりさん) · 外国人 (がいこくじん) · 喫茶店 (きっさてん) · 下さい (ください) · 交差点 (こうさてん) · こっち (こっち) · コピーする (コピーする) · 自転車 (じてんしゃ) · 自動車 (じどうしゃ) · 字引 (じびき) · すぐに (すぐに) · 背広 (せびろ) · そっち (そっち) · それから (それから) · それでは (それでは) · 大使館 (たいしかん) · 誰か (だれか) · 誕生日 (たんじょうび) · 地下鉄 (ちかてつ) · つまらない (つまらない) · テープレコーダー (テープレコーダー) · では (では) · どうして (どうして) · どうも (どうも) · 図書館 (としょかん) · どっち (どっち) · 飛行機 (ひこうき) · ボールペン (ボールペン) · 万年筆 (まんねんひつ) · 皆さん (みなさん) · もしもし (もしもし) · 郵便局 (ゆうびんきょく) · ゆっくりと (ゆっくりと) · ラジオカセ (ラジオカセ) · 留学生 (りゅうがくせい) · 冷蔵庫 (れいぞうこ) · ワイシャツ (ワイシャツ)

## Held out, by ruling

**Ordered-set words** (`decisions.md` 2026-11-29, ordered sets): 秋 · 明後日 · いくつ · いくら · 一日 · 五日 · 五つ · おととし · 火曜日 · 去年 · 金曜日 · 今朝 · 月曜日 · 午後 · 九日 · 九つ · 午前 · 今月 · 今週 · 今晩 · さ来年 · 水曜日 · 先月 · 先週 · 一日 · 十日 · 土曜日 · 夏 · 七つ · 七日 · 日曜日 · 二十歳 · 二十日 · 春 · 一つ · 一月 · 二つ · 二日 · 冬 · 毎朝 · 毎月 · 毎週 · 毎年 · 毎晩 · 三日 · 三つ · 六日 · 六つ · 木曜日 · 八つ · 八日 · 四日 · 四つ · 来月 · 来週 · 来年

**Counters and affixes** (become sets): ～円 · お～ · ～回 · ～階 · ～か月 · ～月 · ～がる · ～側 · ～個 · ～語 · ～ころ; ～ごろ · ～歳 · ～冊 · ～さん · ～時 · ～週間 · ～すぎ · ～ずつ · ～台 · ～だけ · ～たち · ～度 · ～時 · ～など · ～年 · ～杯 · ～番 · ～匹 · ～分 · ～枚 · ～屋

**Second of a same-sounding pair** (wait for audio and the pitch line): 上げる (あげる: to raise, to lift) · 余り (あまり: not very; surplus) · 在る (ある: to be, to have) · 有る (ある: to be, to have) · 居る (いる: (humble) to be (animate), to exist) · 要る (いる: to need) · 終る (おわる: to finish, to close) · 掛ける (かける: to put on (e.g., glasses); to hang (e.g., on a wall)) · 着る (きる: to put on (clothes above your waist); to wear) · 綺麗 (きれい: pretty, clean, tidy) · 御飯 (ごはん: rice (cooked); meal) · 丁度 (ちょうど: just, right, exactly) · 撮る (とる: to take (a photo), to make (a film)) · 速い (はやい: fast, quick)

**Dropped from the non-N5 words (ruled 2026-11-29):** で (conjunction "and then"; check it is askable) · 知れる (part of かもしれない) · 仕様 (part of しょうがない) · 金 (お金 is already in the queue) · 茶 (お茶 is on the N5 list) · 酒 (お酒 is on the N5 list) · 部 (suffix-like (club, department)) · 要する (mostly in 要するに) · 御座る (only as ございます) · 仕舞う (mostly the helper ～てしまう) · 婆 (blunt; out if tagged derogatory) · 爺 (blunt; out if tagged derogatory) · そんな (listed twice in the table (two senses)). The expressions they belong to (かもしれない, しょうがない, ございます, 要するに, ～てしまう) are in `docs/phrases.md`.

## Sources
- Community N5 and N4 lists: https://github.com/jamsinclair/open-anki-jlpt-decks
- CEJC frequency table as redistributed: https://github.com/forsakeninfinity/CEJC_yomichan_freq_dict

