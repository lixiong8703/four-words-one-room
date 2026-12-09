# TOURNAMENT.md — 候选池淘汰赛记录（Four Words, One Room: The Line You Said Out Loud）

评委 brief 顺位（RULES.txt 原文）：1 在题（≤140 字符直接引语，当众说出、立刻后悔）→ 2 房间可见（谁在场、刚才发生了什么、说话者想要什么）→ 3 后悔可从引语本身读出，不靠上下文解释 → 4 听起来像说出来的（口语不平整），非打磨散文 → 5 其余相等时更短者胜。
判定规则：按顺位找第一个有差异的准则定胜负，除非后一准则差异大得多。
字符/词数全部由 node 脚本实测（`candidates-measure.mjs` 输出），非眼估；全部 18 条均在 1–140 字符门内、单行。

## 候选池（18 条）

| # | 字符 | 词 | 候选行 |
|---|---|---|---|
| 1 | 110 | 21 | The mic reached me at all-hands in my first week. "This meeting could've been an email — wait, sorry, I mean—" |
| 2 | 101 | 19 | The boss asked for honest feedback about his plan. "It's terrible — oh. You're the one who wrote it." |
| 3 | 100 | 21 | I thought I was muted on the client call. "He'll sign anything if we smile — wait, can you hear me?" |
| 4 | 93 | 16 | My review asked why I stayed. "Honestly? The free snacks — I mean, the growth opportunities—" |
| 5 | 103 | 15 | The interviewer asked my biggest weakness. "Interviews. My weakness is interviews. Like this one. Now." |
| 6 | 98 | 21 | I toasted the newlyweds with the mic. "I loved her first — I mean, I loved her first as a friend—" |
| 7 | 92 | 20 | I met the CEO on my first day. "You're the boss? I thought you were the intern — sorry, hi." |
| 8 | 111 | 22 | I tried to comfort a grieving colleague. "At least he doesn't pay rent anymore — I don't know why I said that." |
| 9 | 104 | 18 | I'd already quit, then came the salary talk. "I'll take anything — I mean, I'm flexible. Very flexible." |
| 10 | 103 | 19 | I was on speakerphone with the client. "Worst idea I've ever heard — sorry, that was my outside voice." |
| 11 | 96 | 20 | I met the new boss over lunch. "You look nothing like your photo — I mean that as a compliment—" |
| 12 | 88 | 15 | I had the mic for all-hands Q&A. "Who actually reads these emails? Oh. Everyone. Sorry." |
| 13 | 89 | 18 | I was introduced to my new team. "Hi, I'm the replacement — I mean, the new hire. Sorry." |
| 14 | 95 | 19 | The client asked if we could deliver Friday. "Of course — wait, can we? No. Yes. Let me check." |
| 15 | 94 | 18 | I gave the wedding speech. "I've loved her longer than you have — that came out wrong. Sorry." |
| 16 | 83 | 16 | The interviewer asked why I left. "My old boss was — lovely. She. He. They. Sorry." |
| 17 | 78 | 15 | I ended a client call. "Love you, bye — I mean, thanks, bye. Sorry, everyone." |
| 18 | 103 | 21 | The boss pitched his idea to the room. "That's the worst idea I've ever heard — wait, whose is it? Oh." |

## 第 1 轮：准则 3（后悔须在引语本身，不靠上下文）—— 淘汰 2 条，剩 16 条

- #5 OUT：引语 "Interviews. My weakness is interviews. Like this one. Now." 本身是一句自信的俏皮回答；后悔只存在于上下文（"interviewer asked"）里，剥掉上下文读不出后悔，准则 3。
- #8 OUT：引语后半句 "I don't know why I said that" 是事后旁白式复述，不是当场说出的话；失言本身平铺陈述，后悔以说明口吻贴上去，准则 3/4。

剩：#1, #2, #3, #4, #6, #7, #9, #10, #11, #12, #13, #14, #15, #16, #17, #18。

## 第 2 轮：捉对，按 brief 顺位 —— 淘汰 8 条，剩 8 条

- #1 vs #12（全员大会组）：准则 2——#1 的 "this meeting" + 入职第一周 + 话筒到手，房间更具体；#12 的 "these emails" 未点名房间。准则 4——#1 尾音 "I mean—" 戛然而止，比 #12 的三拍 "Oh. Everyone. Sorry." 更像说到一半被掐断。#1 胜，#12 OUT。
- #3 vs #10（客户电话组）：准则 3——#3 的 "wait, can you hear me?" 是当场惊慌，后悔即恐惧本身；#10 的 "that was my outside voice" 是俏皮救场，后悔被包成笑话。准则 4——#10 的 "outside voice" 是打磨过的俏皮话，偏书面。#3 胜，#10 OUT。
- #4 vs #9（谈钱组）：准则 2——#9 的 "I'd already quit" 让谈判 stakes 与说话者所求（随便给个 offer）同时可见；#4 的动机（免费零食）相对轻。准则 4——#9 的 "Very flexible" 重复是口头结巴。#9 胜，#4 OUT。
- #6 vs #15（婚礼组）：准则 3——#15 的 "that came out wrong. Sorry." 是明示后悔；#6 只有拖尾改口、无道歉，后悔较软。#15 胜，#6 OUT。
- #7 vs #13（入职第一天组）：准则 2——#7 的 CEO 被认成实习生，房间与 stakes 一齐弹出；#13 的 "replacement" 失言较温和。#7 胜，#13 OUT。
- #11 vs #16（面试/新老板组）：准则 3——#16 的 "She. He. They. Sorry." 让后悔在代词结巴里逐词展开；#11 的 "I mean that as a compliment—" 是越描越黑的救场。准则 4——#16 是全池最不平整的口语。#16 胜，#11 OUT。
- #14 vs #17（电话组）：准则 3——#17 的 "Sorry, everyone" 明示后悔；#14 的结巴只显慌乱、后悔须推断。准则 5——#17 更短（78 对 95）。#17 胜，#14 OUT。
- #2 vs #18（老板的点子组）：准则 3——#18 的 "wait, whose is it? Oh." 三拍展开，后悔在引语里逐步显形；#2 的 "oh" 只有一拍。#18 胜，#2 OUT。

剩：#1, #3, #7, #9, #15, #16, #17, #18。

## 第 3 轮：捉对 —— 淘汰 4 条，剩 4 条

- #1 vs #3：准则 2——#3 的被 insult 对象（客户本人）正在通话里听着，房间的危险是活的；#1 的对象只是会议本身。#3 胜，#1 OUT。
- #9 vs #15：准则 3——#15 明示 "that came out wrong. Sorry."；#9 只有平滑改口，无显性后悔词。#15 胜，#9 OUT。
- #7 vs #16：准则 3/4——#16 的代词结巴是后悔的现场表演；#7 的 "sorry, hi" 两拍收尾较干净。#16 胜，#7 OUT。
- #17 vs #18：准则 3——#17 的 "Sorry, everyone" 明示后悔；#18 的 "Oh" 须读者推断房间反应。#17 胜，#18 OUT。

剩：#3, #15, #16, #17。

## 半决赛：捉对 —— 淘汰 2 条，剩 2 条

- #3 vs #15：准则 3 是第一个有差异处——#15 的 "that came out wrong. Sorry." 点名后悔；#3 的 "wait, can you hear me?" 显的是恐惧而非后悔（brief 要的是后悔可读）。#15 胜，#3 OUT。
- #16 vs #17：准则 3 平（两句都有 Sorry）；准则 4——#16 的 "She. He. They." 代词结巴是全池最不平整的口语，#17 的 "I mean, thanks, bye" 改口相对顺滑。#16 胜，#17 OUT。

剩：#15, #16。

## 决赛：#15 vs #16

- 准则 1 平（都在题：婚礼致辞 / 面试回答，当众说出、立刻后悔）。
- 准则 2 平（两间房都可见：婚礼话筒 + 新郎在场 / 面试官 + 离职问题；#15 的房间略生动，但未拉开档次）。
- 准则 3 平（两句都在引语里明示后悔："that came out wrong. Sorry." / "She. He. They. Sorry."）。
- 准则 4——#16 胜出且差距明显：#16 的代词结巴 "She. He. They." 是纯粹的口语不平整，说话者连句子都说不完；#15 的 "that came out wrong" 是完整、顺滑的书面化道歉句。**#16 胜 #15**。
- 准则 5 确认：#16 更短（83 对 94 字符）。

## 冠军行

> The interviewer asked why I left. "My old boss was — lovely. She. He. They. Sorry."

- 字符数（脚本实测）：83 字符，门内（1–140）。
- 词数（脚本实测）：16 词；字节：85。
- 逐条覆盖核查：准则 1——直接引语，当众说出（面试房间）、立刻后悔 ✓；准则 2——谁在场（面试官）、刚才发生了什么（被问为何离职）、说话者想要什么（这份工作，别搞砸）✓；准则 3——后悔在引语里逐词展开（说到一半改口 "lovely"、代词结巴、Sorry），不靠上下文解释 ✓；准则 4——代词结巴 + 破折号打断，是说出来的不平整，非打磨散文 ✓；准则 5——83 字符，决赛两条中更短者 ✓。
- 亚军：#15 "I gave the wedding speech. "I've loved her longer than you have — that came out wrong. Sorry.""（94 字符）
- 季军候选：#17 "I ended a client call. "Love you, bye — I mean, thanks, bye. Sorry, everyone.""（78 字符）——半决赛惜败于冠军，准则 4 只差一档（改口顺滑 vs 结巴）。
