// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 2) => (x < -1e-12 ? '−' : '') + Math.abs(x).toFixed(n);
const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const W = M.WX, T = M.TEST, R = M.RUIN;
const MG = M.GAMES.length;

export const PAGES = [
  {
    kicker: "第2章", title: "條件機率", sub: "根據新資訊更新判斷",
    body: `
      <p class="lede">三扇門的其中一扇後面有一輛車，另外兩扇後面是山羊。你選了一扇門。知道車在哪裡的主持人打開另一扇門，露出一隻山羊。你應該換門嗎？</p>
      <p>多數人會說這沒差別：剩下兩扇門，所以機會一定是 50–50。1990 年瑪麗蓮·沃斯·莎凡特在雜誌專欄中回答換門的勝率是 2/3，數以千計的讀者來信說她錯了。其實她是對的。</p>
      <p>圖形一局又一局地玩這個遊戲。只有第一次就選對時，不換才會贏，這發生的機率是 1/3。在這 ${MG} 局中，不換贏了 ${M.winsSoFar(MG - 1, 'stayWins')} 局，換門贏了 ${M.winsSoFar(MG - 1, 'switchWins')} 局。</p>
      <p>主持人的選擇帶有資訊，而 <b>條件機率</b> 正是資訊改變機率的方式。這一章先定義條件機率，再建立它的兩個重要工具：<b>全機率定理</b> 與 <b>貝氏定理</b>，並用在篩檢測試、獨立性的意義，以及賭徒破產的機率上。</p>
`,
    cam: { target: [ST.monty - 0.6, 2.6, 0], az: -6, el: 5, dist: 39 }, lit: 'tally', look: {}, scene: 'monty',
    fig: "換還是不換？",
  },
  {
    kicker: '2.1', title: "定義", sub: "在 B 發生的條件下,A 發生的機率",
    body: `
      <p class="lede">若 P(B) > 0，在 B 發生的條件下 A 的 <b>條件機率</b> 為</p>
      <div class="eq">${tex(String.raw`P(A \mid B) = \frac{P(A \cap B)}{P(B)}`)}</div>
      <p>得知 B 發生，就排除了 B 以外的所有結果。A 剩下的部分是 A ∩ B，再除以 P(B)，就讓 B 中的機率重新加起來等於 1。P(· | B) 本身就是一個機率函數：它滿足全部三條公理。</p>
      <p><b>兩個小孩。</b>一個家庭有兩個小孩，每個孩子是女孩或男孩的機率都是 1/2，且互相獨立。四種結果（老大，老二）BB、BG、GB、GG 的可能性相同。</p>
      <p>已知 <i>至少有一個</i> 是女孩，剩下三種結果（BG、GB、GG），所以</p>
      <div class="eq">${tex(String.raw`P(\text{both girls} \mid \text{at least one girl}) = \frac{1/4}{3/4} = \frac{1}{3}`)}</div>
      <p>已知 <i>老大</i> 是女孩，只剩下 GB 與 GG，答案是 1/2。這兩則消息聽起來很像，但它們所依據的事件不同。圖形隨機抽出家庭並記錄兩個比例，它們分別穩定在約 1/3 與 1/2 附近。</p>
      <p><b>乘法法則。</b>把定義改寫一下，就是 P(A ∩ B) = P(B) P(A | B)。對更多個事件，P(A<sub>1</sub> ∩ A<sub>2</sub> ∩ A<sub>3</sub>) = P(A<sub>1</sub>) P(A<sub>2</sub> | A<sub>1</sub>) P(A<sub>3</sub> | A<sub>1</sub> ∩ A<sub>2</sub>)。從一副牌中抽出兩張 A：(4/52)(3/51) = 1/221。</p>
`,
    cam: { target: [ST.kids, 3.0, 0], az: 0, el: 3, dist: 31 }, lit: 'gg', look: {}, scene: 'kids',
    fig: "已知什麼？",
  },
  {
    kicker: '2.2', title: "全機率定理", sub: "把問題分成幾種情形",
    body: `
      <p class="lede">若 B<sub>1</sub>, …, B<sub><i>n</i></sub> 是 S 的一個分割（它們互斥，且必有一個會發生），則任何機率都可以逐一情形來求：</p>
      <div class="eq">${tex(String.raw`P(A) = \sum_{i=1}^n P(A \mid B_i)\, P(B_i)`)}</div>
      <p>每一項都是 P(A ∩ B<sub><i>i</i></sub>)，也就是 A 在第 <i>i</i> 種情形中的部分，而各情形互不重疊。</p>
      <p><b>例子。</b>一位通勤者的早晨，天氣是晴、雨或雪的機率分別為 ${W.p.join(', ')}。在每種天氣下，她遲到的機率都是 ${W.late.join(', ')}。</p>
      ${tbl(['weather', ...W.names], [['P(weather)', ...W.p], ['P(late | weather)', ...W.late], ['P(late ∩ weather)', ...M.JOINT.map(j => f(j, 3))]])}
      <div class="eq">${tex(String.raw`\begin{aligned}P(\text{late}) &= ${W.p.map((p, i) => `(${p})(${W.late[i]})`).join(' + ')} \\ &= ${M.JOINT.map(j => f(j, 3)).join(' + ')} = ${f(M.P_LATE, 3)}\end{aligned}`)}</div>
      <p>圖中的單位正方形被切成多條長條，寬度等於各種天氣的 P(weather)，每個紅色方塊的高度是 P(late | weather)。它的面積就是兩者的乘積，所以紅色面積的總和就是 P(late)。每一天隨機落在正方形裡；落在紅色區域的比例會趨近 ${f(M.P_LATE, 3)}。</p>
      <p>條件化是計算困難機率的主要方法：找到適合用來設條件的事件，每種情形就變簡單了。</p>
`,
    cam: { target: [ST.mosaic + 0.4, 3.4, 0], az: 0, el: 3, dist: 37 }, lit: 'late', look: {}, scene: 'mosaic',
    fig: "逐一情形討論",
  },
  {
    kicker: '2.3', title: "貝氏定理", sub: "把 P(B | A) 換成 P(A | B)",
    body: `
      <p class="lede">P(A | B) 與 P(B | A) 是不同的數。<b>貝氏定理</b> 把其中一個換算成另一個：</p>
      <div class="eq">${tex(String.raw`P(A \mid B) = \frac{P(B \mid A)\,P(A)}{P(B)}`)}</div>
      <p>分母通常由全機率定理得到。在這位遲到通勤者的早晨中，P(snow | late) = ${f(M.JOINT[2], 3)}/${f(M.P_LATE, 3)} = ${f(M.POST[2], 3)}：下雪的早晨只佔 ${f(100 * W.p[2], 0)}%，但在遲到的早晨中卻佔 ${f(100 * M.POST[2], 0)}%。</p>
      <p><b>篩檢測試。</b>有 ${f(100 * T.prev, 0)}% 的人患有某種疾病。這項測試能找出 ${f(100 * T.sens, 0)}% 的病例（敏感度），並正確排除 ${f(100 * T.spec, 0)}% 的健康者（特異度）。有人檢測呈陽性。他真的患病的可能性有多大？</p>
      <div class="eq">${tex(String.raw`\begin{aligned}P(D \mid +) &= \frac{(${T.sens})(${T.prev})}{(${T.sens})(${T.prev}) + (${f(1 - T.spec)})(${f(1 - T.prev)})} \\ &= \frac{${f(T.sens * T.prev, 4)}}{${f(M.P_POS, 4)}} \approx ${f(M.PPV, 3)}\end{aligned}`)}</div>
      <p>大約每 6 個人中只有 1 人。在圖中的 ${T.people.toLocaleString('en-US')} 個人裡，有 ${M.SICK} 人患病，其中 ${M.TP} 人檢測呈陽性；但 ${T.people - M.SICK} 個健康者中也有 ${M.FP} 人呈陽性。陽性者中真正患病的比例：${M.TP}/${M.TP + M.FP}。當某種狀況很罕見時，偽陽性的人數會多於真陽性。把 P(+ | D) = ${T.sens} 與 P(D | +) 搞混，在法庭上發生時稱為 <b>檢察官謬誤</b>。</p>
      <p><b>勝算形式。</b>後驗勝算 = 先驗勝算 × 概似比。先驗勝算是 1 : ${Math.round(1 / M.PRIOR_ODDS)}；一次陽性的概似比為 ${T.sens}/${f(1 - T.spec)} = ${Math.round(M.LR)}，所以勝算變成 ${Math.round(M.LR)} : ${Math.round(1 / M.PRIOR_ODDS)}，也就是 ${f(M.PPV, 3)}。再做一次獨立的檢測且呈陽性，會再乘上 ${Math.round(M.LR)}：P(D) 升到 ${f(M.PPV2, 3)}。</p>
`,
    cam: { target: [ST.screen + 1.6, 1.3, 0], az: 0, el: 3, dist: 48 }, lit: 'tp', look: {}, scene: 'screen',
    fig: "兩千個人",
  },
  {
    kicker: '2.4', title: "獨立", sub: "當知道 B 對 A 毫無幫助",
    body: `
      <p class="lede">若 P(A ∩ B) = P(A) P(B)，則事件 A 與 B <b>獨立</b>。當 P(B) > 0 時，這等同於 P(A | B) = P(A)：得知 B 發生，並不會改變 A 的機率。</p>
      <p>獨立並不等於互斥。機率為正的互斥事件反而是最相依的：只要其中一個發生，另一個就不可能發生。</p>
      <p>若 A 與 B 獨立，則 A 與 B<sup>c</sup>、A<sup>c</sup> 與 B、以及 A<sup>c</sup> 與 B<sup>c</sup> 也都獨立。</p>
      <p><b>三個事件</b> 要獨立，必須每兩個都獨立，<i>而且</i> P(A ∩ B ∩ C) = P(A) P(B) P(C)。只有兩兩獨立是不夠的。擲一枚公正硬幣兩次。令 A 為「第一次是正面」，B 為「第二次是正面」，C 為「兩次結果相同」。每個事件的機率都是 1/2，每一對事件只在 HH 相交，機率是 1/4 = (1/2)(1/2)。所以這些事件兩兩獨立。但三個事件只會在 HH 同時發生：</p>
      <div class="eq">${tex(String.raw`P(A \cap B \cap C) = \tfrac14 \neq \tfrac18 = P(A)\,P(B)\,P(C)`)}</div>
      <p>同時知道 A 和 B，就能確定 C。圖形依序點亮每個事件。</p>
      <p><b>條件獨立。</b>A 與 B 可能在已知 C 的條件下獨立，但無條件時不獨立，或者反過來。對同一個人做兩次篩檢，通常會假設在 <i>已知</i> 此人是否患病的條件下兩次檢測獨立（這就是 2.3 中的第二次陽性）。沒有這個條件時，兩者是相依的：其中一次呈陽性，會讓另一次呈陽性的可能性變大，因為這讓患病的可能性變大。</p>
`,
    cam: { target: [ST.indep + 1.6, 3.4, 0], az: 0, el: 3, dist: 31 }, lit: 'evC', look: {}, scene: 'indep',
    fig: "兩兩獨立並不夠",
  },
  {
    kicker: '2.5', title: "蒙提霍爾問題", sub: "主持人的選擇透露了什麼",
    body: `
      <p class="lede">三扇門，一輛車。你選了 1 號門。知道車在哪裡的主持人，一定會打開一扇你沒選、後面是山羊的門；如果兩扇都能開，就隨機選一扇。你應該換門嗎？</p>
      <p><b>用全機率定理，</b>依車所在的位置設條件（每扇門 1/3）：</p>
      ${tbl(["車在", "主持人打開", 'staying', 'switching'], [["1 號門（你選的）", "2 或 3 個", 'wins', 'loses'], ["2 號門", '3', 'loses', 'wins'], ["3 號門", '2', 'loses', 'wins']])}
      <div class="eq">${tex(String.raw`P(\text{win by switching}) = 0 \cdot \tfrac13 + 1 \cdot \tfrac13 + 1 \cdot \tfrac13 = \tfrac23`)}</div>
      <p><b>用貝氏定理，</b>假設主持人打開 3 號門。若車在 1 號門後，他有 1/2 的機率打開 3 號門；若車在 2 號門後，他一定得打開 3 號門。所以 P(host opens 3) = (1/2)(1/3) + (1)(1/3) + 0 = 1/2，而</p>
      <div class="eq">${tex(String.raw`P(\text{car behind 2} \mid \text{opens 3}) = \frac{1 \cdot \frac13}{\frac12} = \frac23`)}</div>
      <p>你第一次選對的機率是 1/3，主持人無論怎麼做都不會改變這件事，因為他總是能打開一扇有山羊的門。其餘的 2/3 就集中在他沒有打開的那一扇門上。</p>
      <p>答案取決於規則。如果主持人是隨機開一扇門，只是剛好露出山羊，那麼換門只有 1/2 的獲勝機會。在圖中的 ${MG} 局裡，換門贏了 ${M.winsSoFar(MG - 1, 'switchWins')} 局（${f(M.winsSoFar(MG - 1, 'switchWins') / MG, 3)}）。</p>
`,
    cam: { target: [ST.monty - 0.6, 2.6, 0], az: 0, el: 3, dist: 38 }, lit: 'pick', look: {}, scene: 'monty',
    fig: "三扇門",
  },
  {
    kicker: '2.6', title: "第一步分析：賭徒破產", sub: "依第一步發生的事設條件",
    body: `
      <p class="lede">一位賭徒手上有 $<i>i</i>，每次下注 $1，每次贏的機率是 <i>p</i>，到達 $<i>N</i> 或 $0 就停止。他到達 $<i>N</i> 的機率是多少？</p>
      <p>記為 <i>p</i><sub><i>i</i></sub>。依第一次下注設條件：贏（機率 <i>p</i>）或輸（<i>q</i> = 1 − <i>p</i>），之後遊戲從 $<i>i</i> + 1 或 $<i>i</i> − 1 重新開始：</p>
      <div class="eq">${tex(String.raw`p_i = p\,p_{i+1} + q\,p_{i-1}, \qquad p_0 = 0,\; p_N = 1`)}</div>
      <p>這是一個差分方程式，它的解是</p>
      <div class="eq">${tex(String.raw`p_i = \begin{cases} \dfrac{i}{N} & p = \tfrac12 \\[2ex] \dfrac{1 - (q/p)^i}{1 - (q/p)^N} & p \neq \tfrac12 \end{cases}`)}</div>
      <p><b>輪盤。</b>在美式輪盤上，押紅色獲勝的機率是 18/38（38 個格子中有 18 個紅色）。從 $${R.i} 開始，目標是 $${R.N}，到達目標的機率是 ${f(M.P_RED, 3)}，而公平硬幣的情形是 ${f(M.P_FAIR, 2)}。每次下注只有一點點劣勢，下注很多次之後就變成很大的劣勢。在圖中，${R.paths} 位賭徒裡有 ${M.WALKS.filter(w => w.at(-1) === R.N).length} 位到達 $${R.N}。</p>
      <p>即使是公平遊戲也要玩上一陣子：預期的下注次數是 <i>i</i>(<i>N</i> − <i>i</i>) = ${M.DUR_FAIR}。而且對上資金無限的對手（<i>N</i> → ∞），公平遊戲中的賭徒以機率 1 破產。</p>
`,
    cam: { target: [ST.ruin - 1.3, 3.4, 0], az: 0, el: 3, dist: 41 }, lit: 'walks', look: {}, scene: 'ruin',
    fig: "輪盤押紅色",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const kn = s => M.kidsN(M.clk(s, 'kids'));
export const PLATES = {
  // kids
  gg: { text: "兩個小孩都是女孩：四種可能性相同的家庭之一。", facts: () => [['P(GG)', '1/4'], ['P(GG | at least one G)', '1/3'], ['P(GG | elder G)', '1/2']] },
  given1: { text: "已知至少有一個女孩：BB 被排除，剩下三種家庭，GG 是其中之一。", facts: s => { const [a, b] = M.share(kn(s), M.atLeastOne); return [["符合條件的家庭", `${b}`], ["其中是 GG", `${a}`], ['exact', '1/3']]; } },
  given2: { text: "已知老大是女孩：只剩下 GB 與 GG。", facts: s => { const [a, b] = M.share(kn(s), M.elderGirl); return [["符合條件的家庭", `${b}`], ["其中是 GG", `${a}`], ['exact', '1/2']]; } },
  family: { text: "隨機抽出的一個家庭，在兩個面板中都有標記。", facts: s => [['family', `${kn(s)}`], ['children', M.famWord(M.FAM[M.FAMS[kn(s) - 1]])]] },
  // mosaic
  strips: { text: "天氣把早晨分割開：晴、雨、雪恰有一種會發生。", facts: () => W.names.map((n, i) => [`P(${n})`, `${W.p[i]}`]) },
  late: { text: "每個紅色方塊的高是 P(late | weather)，寬是 P(weather)；它的面積是 P(late ∩ weather)。", facts: () => [...W.names.map((n, i) => [`late ∩ ${n}`, f(M.JOINT[i], 3)]), ['P(late)', f(M.P_LATE, 3)]] },
  days: { text: "早晨是正方形中的隨機點。落在紅色區域的比例用來估計 P(late)。", facts: s => { const n = M.daysN(M.clk(s, 'mosaic')); return [['mornings', `${n}`], ['late', `${M.lateSoFar(n)}`], ["遲到且下雪", `${M.snowLateSoFar(n)}`]]; } },
  // screen
  tp: { text: "檢測呈陽性的患者：真陽性。", facts: () => [['count', `${M.TP}`], ['P(+ | D)', `${T.sens}`]] },
  fn: { text: "檢測沒找出的患者：偽陰性。", facts: () => [['count', `${M.FN}`]] },
  fp: { text: "檢測呈陽性的健康者。每個人出現的機率很小，但健康者很多。", facts: () => [['count', `${M.FP}`], ['P(+ | healthy)', f(1 - T.spec)]] },
  tn: { text: "檢測呈陰性的健康者。", facts: () => [['count', `${M.TN}`]] },
  // indep
  outcomesTwo: { text: "擲一枚公正硬幣兩次：HH、HT、TH、TT，各為 1/4。", facts: () => [['outcomes', '4']] },
  evA: { text: "A：第一次擲出正面。", facts: () => [['P(A)', '1/2'], ['P(A ∩ B)', '1/4'], ['P(A ∩ C)', '1/4']] },
  evB: { text: "B：第二次擲出正面。", facts: () => [['P(B)', '1/2'], ['P(B ∩ C)', '1/4']] },
  evC: { text: "C：兩次結果相同（HH 或 TT）。與 A 獨立，與 B 也獨立，但與兩者合起來並不獨立。", facts: () => [['P(C)', '1/2'], ['P(C | A ∩ B)', '1']] },
  // monty
  doors: { text: "三扇門；其中一扇後面是車，其他是山羊。", facts: s => { const k = M.gameIdx(M.clk(s, 'monty')), g = M.GAMES[k]; return [['game', `${k + 1}`], ["主持人打開", `door ${g.open + 1}`]]; } },
  car: { text: "車隨機放置：每扇門 1/3。", facts: s => [["車在", `door ${M.GAMES[M.gameIdx(M.clk(s, 'monty'))].car + 1}`]] },
  pick: { text: "第一次選對的機率是 1/3。主持人打開的山羊門不會改變這一點。", facts: s => { const g = M.GAMES[M.gameIdx(M.clk(s, 'monty'))]; return [['pick', `door ${g.pick + 1}`], ["換到", `door ${g.other + 1}`]]; } },
  tally: { text: "到目前為止，不換與換門的獲勝比例。", facts: s => { const k = M.gameIdx(M.clk(s, 'monty')); return [['games', `${k + 1}`], ["不換贏", `${M.winsSoFar(k, 'stayWins')}`], ["換門贏", `${M.winsSoFar(k, 'switchWins')}`]]; } },
  // ruin
  bounds: { text: `遊戲在 $0（破產）或 $${R.N}（目標）結束。`, facts: () => [['start', `$${R.i}`], ['goal', `$${R.N}`]] },
  walks: { text: "每位賭徒一次一注的財富變化：以 18/38 的機率增加 $1，否則減少 $1。", facts: () => [["P(goal)，紅色", f(M.P_RED, 4)], ["P(goal)，公平", f(M.P_FAIR, 2)], ["到達目標", `${M.WALKS.filter(w => w.at(-1) === R.N).length} of ${R.paths}`]] },
};
