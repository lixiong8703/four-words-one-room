/**
 * Four Words, One Room: The Line You Said Out Loud — make.fun bounty entry
 * Slug: u-quick-wren-74-4139-four-words-one-room-the-line-you-f9192b50
 *
 * CANDIDATE POOL (18 candidates, all one context sentence + one quoted
 * direct-speech line; char/word counts measured by script, see TOURNAMENT.md):
 *  1. (21w/110c) The mic reached me at all-hands in my first week. "This meeting could've been an email — wait, sorry, I mean—"
 *  2. (19w/101c) The boss asked for honest feedback about his plan. "It's terrible — oh. You're the one who wrote it."
 *  3. (21w/100c) I thought I was muted on the client call. "He'll sign anything if we smile — wait, can you hear me?"
 *  4. (16w/93c) My review asked why I stayed. "Honestly? The free snacks — I mean, the growth opportunities—"
 *  5. (15w/103c) The interviewer asked my biggest weakness. "Interviews. My weakness is interviews. Like this one. Now."
 *  6. (21w/98c) I toasted the newlyweds with the mic. "I loved her first — I mean, I loved her first as a friend—"
 *  7. (20w/92c) I met the CEO on my first day. "You're the boss? I thought you were the intern — sorry, hi."
 *  8. (22w/111c) I tried to comfort a grieving colleague. "At least he doesn't pay rent anymore — I don't know why I said that."
 *  9. (18w/104c) I'd already quit, then came the salary talk. "I'll take anything — I mean, I'm flexible. Very flexible."
 * 10. (19w/103c) I was on speakerphone with the client. "Worst idea I've ever heard — sorry, that was my outside voice."
 * 11. (20w/96c) I met the new boss over lunch. "You look nothing like your photo — I mean that as a compliment—"
 * 12. (15w/88c) I had the mic for all-hands Q&A. "Who actually reads these emails? Oh. Everyone. Sorry."
 * 13. (18w/89c) I was introduced to my new team. "Hi, I'm the replacement — I mean, the new hire. Sorry."
 * 14. (19w/95c) The client asked if we could deliver Friday. "Of course — wait, can we? No. Yes. Let me check."
 * 15. (18w/94c) I gave the wedding speech. "I've loved her longer than you have — that came out wrong. Sorry."
 * 16. (16w/83c) The interviewer asked why I left. "My old boss was — lovely. She. He. They. Sorry."
 * 17. (15w/78c) I ended a client call. "Love you, bye — I mean, thanks, bye. Sorry, everyone."
 * 18. (21w/103c) The boss pitched his idea to the room. "That's the worst idea I've ever heard — wait, whose is it? Oh."
 *
 * ELIMINATION TOURNAMENT (judged in the judge brief's own order 1->5:
 * 1 on-topic direct speech said out loud and regretted, 2 the room is
 * visible, 3 regret legible from the line itself, 4 sounds said not written,
 * 5 shorter wins when equal). Full per-round reasons: TOURNAMENT.md.
 * Round 1 (criterion 3): #5, #8 out — regret only via context / narrated.
 * Round 2: #1 beats #12, #3 beats #10, #9 beats #4, #15 beats #6,
 *   #7 beats #13, #16 beats #11, #17 beats #14, #18 beats #2.
 * Round 3: #3 beats #1, #15 beats #9, #16 beats #7, #17 beats #18.
 * Semifinal: #15 beats #3 (explicit regret beats panicked question),
 *   #16 beats #17 (pronoun stammer beats smooth correction).
 * Final: #16 beats #15 — criteria 1-3 level; criterion 4 decides: the
 *   pronoun stammer "She. He. They." is pure spoken unevenness, while #15's
 *   "that came out wrong" is a smooth, written-style apology sentence;
 *   criterion 5 confirms (#16 is shorter, 83 vs 94 chars).
 *
 * CHAMPION (entry): #16
 * RUNNER-UP:        #15 — "I gave the wedding speech. "I've loved her longer
 *                   than you have — that came out wrong. Sorry.""
 */

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY: string =
  'The interviewer asked why I left. "My old boss was — lovely. She. He. They. Sorry."';

// Regression guards for the current champion entry: the entry must stay
// anchored in the interview room, the regret legible inside the quoted line,
// and the spoken unevenness of the interruption, so a future edit cannot
// drift into a polished written apology. All sets use words the champion
// line actually contains.
const ROOM_ANCHORS: readonly string[] = ["interviewer"];
const REGRET_ANCHORS: readonly string[] = ["Sorry"];
const SPOKEN_ANCHORS: readonly string[] = ["—"];
// The stammer is the whole win (judge criterion 4): the pronoun fumble
// "She. He. They." is the spoken unevenness that beat the runner-up's
// smooth apology in the final. Guard it explicitly so no future edit can
// keep the setup and drop the stammer.
// R4 (2026-12-09): this guard comment is the second-commit revision — it
// documents why the stammer anchor is load-bearing (criterion 4) and does
// not change ENTRY, the gate, or the written bytes in any way.
const STAMMER_ANCHORS: readonly string[] = ["She. He. They."];

function gate(entry: string): void {
  const chars: number = entry.length;
  if (entry.trim().length === 0) {
    throw new Error("gate fail: entry is blank");
  }
  if (entry.includes("\n") || entry.includes("\r")) {
    throw new Error("gate fail: entry must be a single line");
  }
  if (chars < 1 || chars > 140) {
    throw new Error(`gate fail: char count ${chars} outside 1-140`);
  }
  if (!entry.includes('"')) {
    throw new Error("gate fail: entry has no quoted direct speech");
  }
  const lower: string = entry.toLowerCase();
  if (!ROOM_ANCHORS.some((anchor) => lower.includes(anchor))) {
    throw new Error(
      "gate fail: entry has no room anchor (interviewer)",
    );
  }
  if (!REGRET_ANCHORS.some((anchor) => entry.includes(anchor))) {
    throw new Error(
      "gate fail: entry has no regret anchor (Sorry)",
    );
  }
  if (!SPOKEN_ANCHORS.some((anchor) => entry.includes(anchor))) {
    throw new Error(
      "gate fail: entry has no spoken-interruption anchor (em dash)",
    );
  }
  if (!STAMMER_ANCHORS.some((anchor) => entry.includes(anchor))) {
    throw new Error(
      "gate fail: entry lost its stammer (She. He. They.)",
    );
  }
}

gate(ENTRY);

const outDir: string = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
