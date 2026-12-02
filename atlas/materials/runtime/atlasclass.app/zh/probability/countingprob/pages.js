// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 2) => (x < -1e-12 ? '−' : '') + Math.abs(x).toFixed(n);
const n0 = x => x.toLocaleString('en-US');
const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const H = M.HALF, P = M.PERM, S = M.STARS;

export const PAGES = [
  {
    kicker: "第1章", title: "样本空间与计数", sub: "把概率看作计数",
    body: `
      <p class="lede">一个房间里至少要有多少人，才使其中有两人同一天生日的可能性大于不同一天？一年有 365 天可分配，答案只要 ${H} 人。</p>
      <p>图中的曲线就是这个概率，对从 1 到 ${M.BDAY.max} 的每种房间人数都精确算出。它在 <i>n</i> = ${H}（${f(M.pMatch(H), 4)}）时越过 1/2，在 <i>n</i> = ${M.N99} 时越过 0.99。圆环表示一年，球则表示房间里 ${H} 个人各自的生日。</p>
      <p>直觉在这里失灵，是因为问题并不针对某一个人。${H} 个人构成 ${M.PAIRS(H)} 对，每一对都是一次匹配的机会。</p>
      <p>本章从头开始建立概率。先讲<b>样本空间</b>和三条公理。当各结果等可能时，概率就变成计数，所以本章其余部分讲的是怎样把数算好：乘法原理、排列与组合、容斥原理，以及隔板法。</p>
      <p>本科目是大学第一门概率课的核心内容，数学、统计、工程、计算机科学和经济学专业的学生通常在学完一年微积分后修这门课。</p>`,
    cam: { target: [ST.birthday - 1.6, 3.3, 0], az: -6, el: 5, dist: 46 }, lit: 'room', look: {}, scene: 'birthday',
    fig: "两个人，同一天生日",
  },
  {
    kicker: '1.1', title: "样本空间与公理", sub: "概率是什么，三条规则",
    body: `
      <p class="lede">一个试验的<b>样本空间</b> S 是它所有可能结果的集合。<b>事件</b>是 S 的子集。概率函数 P 给每个事件指定一个数。</p>
      <p>抛一枚硬币三次。S 有 2 × 2 × 2 = 8 种结果，从 HHH 到 TTT。事件 A“至少两次正面”是子集 {HHH, HHT, HTH, THH}。事件 B“第一次是正面”是 {HHH, HHT, HTH, HTT}。</p>
      <p>事件是集合，所以集合的语言就是事件的语言。A ∪ B（“A 或 B”）在至少一个发生时发生；A ∩ B（“A 且 B”）在两者都发生时发生；A<sup>c</sup> 在 A 不发生时发生。</p>
      <p><b>公理。</b>1933 年，安德雷·柯尔莫哥洛夫证明了全部概率论都可由三条规则推出：</p>
      <div class="eq">${tex(String.raw`\begin{aligned}&1.\ \ P(A) \ge 0 \text{ for every event } A \\ &2.\ \ P(S) = 1 \\ &3.\ \ P(A_1 \cup A_2 \cup \cdots) = P(A_1) + P(A_2) + \cdots \\ &\qquad \text{if } A_1, A_2, \ldots \text{ are disjoint}\end{aligned}`)}</div>
      <p>其余一切都是推论。A 与 A<sup>c</sup> 互斥且合起来是整个 S，所以 P(A<sup>c</sup>) = 1 − P(A)。若 A ⊆ B，则 P(A) ≤ P(B)。把 A ∪ B 拆成互斥的几块，就得到<b>加法公式</b>：</p>
      <div class="eq">${tex(String.raw`P(A \cup B) = P(A) + P(B) - P(A \cap B) = \tfrac{${M.NA}}{8} + \tfrac{${M.NB}}{8} - \tfrac{${M.NAB}}{8} = \tfrac{${M.NAorB}}{8}`)}</div>
      <p>重叠部分 HHH、HHT、HTH 在 P(A) 中算了一次，在 P(B) 中又算了一次，所以要减去一次。图中八种结果落在各自的区域里：其中有 ${M.NAorB} 个在 A 或 B 中。</p>`,
    cam: { target: [ST.coins + 0.2, 3.3, 0], az: 0, el: 3, dist: 37 }, lit: 'eventA', look: {}, scene: 'coins',
    fig: "八种结果",
  },
  {
    kicker: '1.2', title: "朴素定义与乘法原理", sub: "当每种结果都等可能时",
    body: `
      <p class="lede">若 S 是有限的，且每个结果都等可能，则事件的概率就是其中结果所占的比例：</p>
      <div class="eq">${tex(String.raw`P(A) = \frac{|A|}{|S|} = \frac{\text{outcomes in } A}{\text{outcomes in } S}`)}</div>
      <p>这就是<b>朴素定义</b>。概率最早就是这样产生的：1654 年，布莱兹·帕斯卡和皮埃尔·德·费马通过计算等可能结果的个数，解决了赌徒提出的问题。它需要对称性，所以对不均匀的硬币，或者“明天会不会下雨”这类结果并非等可能的问题，它就不适用。</p>
      <p><b>乘法原理。</b>如果一个试验分几个阶段，第 1 阶段有 <i>n</i><sub>1</sub> 种结果，对其中每一种，第 2 阶段有 <i>n</i><sub>2</sub> 种，依此类推，则整个试验共有 <i>n</i><sub>1</sub><i>n</i><sub>2</sub>⋯ 种结果。</p>
      <p>从 ${M.OUTFIT.stages[0]} 件衬衫、${M.OUTFIT.stages[1]} 条裤子和 ${M.OUTFIT.stages[2]} 双鞋中选一套搭配，是一棵有 ${M.OUTFIT.stages.join(' × ')} = ${M.LEAVES} 片叶子的树，每片叶子对应一套搭配。从根出发的每条路径就是一套搭配；红色的那条走遍了所有搭配。</p>
      <p>各阶段不必相互独立；只要求每个阶段的选择<i>数目</i>不依赖于之前的选择。1.1 中的三次抛掷就是一棵有 2 × 2 × 2 = 8 片叶子的树。</p>
      <p><b>有放回抽样。</b>从 <i>n</i> 个物体中有放回、有顺序地抽取 <i>k</i> 次，共有 <i>n</i><sup><i>k</i></sup> 种结果。4 位数字的 PIN 码有 10<sup>4</sup> = ${n0(1e4)} 种可能，所以猜一次猜对的概率是 1/${n0(1e4)}。</p>`,
    cam: { target: [ST.tree - 0.4, 3.4, 0], az: 0, el: 3, dist: 37 }, lit: 'path', look: {}, scene: 'tree',
    fig: "二十四套搭配",
  },
  {
    kicker: '1.3', title: "排列与组合", sub: "顺序有关，或者无关",
    body: `
      <p class="lede">从 <i>n</i> 个不同的物体中<b>不放回</b>地选 <i>k</i> 个，有 <i>n</i>(<i>n</i> − 1)⋯(<i>n</i> − <i>k</i> + 1) 种有序的排法，以及 C(<i>n</i>, <i>k</i>) 种无序的选法：</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\binom{n}{k} &= \frac{n(n-1)\cdots(n-k+1)}{k!} \\ &= \frac{n!}{k!\,(n-k)!}\end{aligned}`)}</div>
      <p>每个含 <i>k</i> 个元素的集合都可以按 <i>k</i>! 种方式排成顺序，所以把有序的个数除以 <i>k</i>!，每个集合就恰好算一次。从 ${P.n} 个人中选出一名主席、一名副主席和一名司库，有 ${P.n} × ${P.n - 1} × ${P.n - 2} = ${M.P_NK} 种方法；选一个 ${P.k} 人的委员会，与顺序无关，有 ${M.P_NK}/${P.k}! = ${M.C_NK} 种方法。</p>
      ${tbl(['', "顺序有关", "顺序无关"], [["有放回", "<i>n</i><sup><i>k</i></sup>", 'C(<i>n</i> + <i>k</i> − 1, <i>k</i>) (1.6)'], ["不放回", "<i>n</i>!/(<i>n</i> − <i>k</i>)!", 'C(<i>n</i>, <i>k</i>)']])}
      <p><b>帕斯卡三角形。</b>第 <i>n</i> 行依次列出 C(<i>n</i>, 0) 到 C(<i>n</i>, <i>n</i>)，每个数都是它上方两个数之和。<b>故事证明</b>能说明原因：从 8 个人中选 <i>k</i> 个，要么选了第 8 个人（再从其余 7 人中选 <i>k</i> − 1 个），要么没选（从那 7 人中选全部 <i>k</i> 个）。所以 C(8, <i>k</i>) = C(7, <i>k</i> − 1) + C(7, <i>k</i>)。第 8 行之和是 2<sup>8</sup> = ${2 ** 8}，即 8 个人的子集个数。</p>
      <p><b>例子：葫芦。</b>扑克牌的一手牌是 52 张中的 5 张，全部 C(52, 5) = ${n0(M.HANDS)} 种手牌等可能。“葫芦”是同一点数的三张加另一点数的两张：先选三张的点数（13 种），再选它 4 种花色中的哪三种（C(4, 3) = 4），再选一对的点数（还剩 12 种）以及它的两种花色（C(4, 2) = 6）：</p>
      <div class="eq">${tex(String.raw`\begin{aligned}P(\text{full house}) &= \frac{13 \cdot 4 \cdot 12 \cdot 6}{${n0(M.HANDS).replace(/,/g, '{,}')}} \\ &= \frac{${n0(M.FULL).replace(/,/g, '{,}')}}{${n0(M.HANDS).replace(/,/g, '{,}')}} \approx ${f(M.P_FULL, 5)}\end{aligned}`)}</div>`,
    cam: { target: [ST.pascal + 0.4, 3.9, 0], az: 0, el: 3, dist: 33 }, lit: 'pascalRule', look: {}, scene: 'pascal',
    fig: "帕斯卡三角形",
  },
  {
    kicker: '1.4', title: "生日问题", sub: "补集，以及一个乘积",
    body: `
      <p class="lede">在一个有 <i>n</i> 个人的房间里，至少有两人同一天生日的概率是多少？取 365 个等可能的生日，不考虑 2 月 29 日。</p>
      <p>“至少有一对相同”的情形很多。它的补集“全都不同”只有一种情形，所以去数它。第一个人可以是 365 天中的任何一天，第二个人可以是其余 364 天中的任何一天，依此类推（乘法原理）：</p>
      <div class="eq">${tex(String.raw`\begin{aligned}&P(\text{no match}) \\ &\quad = \frac{365 \cdot 364 \cdots (365 - n + 1)}{365^n}\end{aligned}`)}</div>
      <p>所以 P(至少一对相同) = 1 − P(没有相同)。当 <i>n</i> = ${H} 时是 ${f(M.pMatch(H), 4)}，刚刚超过 1/2。<i>n</i> = 30 时是 ${f(M.pMatch(30), 3)}，<i>n</i> = 50 时是 ${f(M.pMatch(50), 3)}。有 366 个人时，由抽屉原理，必然有一对相同。</p>
      ${tbl(["<i>n</i>", 10, 20, H, 30, 40, 50, M.N99], [['P(match)', ...[10, 20, H, 30, 40, 50, M.N99].map(n => f(M.pMatch(n), 3))]])}
      <p><b>为什么这么少？</b>起作用的是配对数，而 C(<i>n</i>, 2) 大致随 <i>n</i><sup>2</sup> 增长。${H} 个人构成 C(${H}, 2) = ${M.PAIRS(H)} 对，每一对相同的概率是 1/365。</p>
      <p><b>用模拟检验。</b>在 ${n0(M.SIMB.rooms)} 个随机的 ${H} 人房间中，有 ${M.SIM_HITS} 个出现了同一天生日：${f(M.SIM_HITS / M.SIMB.rooms, 3)}，与精确值 ${f(M.pMatch(H), 3)} 很接近。</p>
      <p>真实的生日并不完全均匀（一年中某些时段出生的人更多）。这只会使匹配更容易发生：均匀分布给出的匹配概率最小。</p>`,
    cam: { target: [ST.birthday - 1.6, 3.3, 0], az: 0, el: 3, dist: 45 }, lit: 'half', look: {}, scene: 'birthday',
    fig: "23 人时就超过一半",
  },
  {
    kicker: '1.5', title: "容斥原理与错排问题", sub: "先加，减去重叠，再加回",
    body: `
      <p class="lede">对两个事件，P(A ∪ B) = P(A) + P(B) − P(A ∩ B)。对 <i>n</i> 个事件，<b>容斥原理</b>交替进行：加上单个事件，减去两两交集，加上三三交集，依此类推。</p>
      <div class="eq">${tex(String.raw`\begin{aligned}P\Big(\bigcup_{i=1}^n A_i\Big) &= \sum_i P(A_i) - \sum_{i<j} P(A_i \cap A_j) \\ &\quad + \sum_{i<j<k} P(A_i \cap A_j \cap A_k) - \cdots\end{aligned}`)}</div>
      <p><b>错排问题</b>（皮埃尔·德·蒙莫尔，1708 年）。把 <i>n</i> 封信随机装入 <i>n</i> 个写好地址的信封。至少有一封信装进自己信封的概率是多少？</p>
      <p>设 A<sub><i>i</i></sub> 为“第 <i>i</i> 封信在第 <i>i</i> 个信封里”。P(A<sub><i>i</i></sub>) = 1/<i>n</i>。任意指定的 <i>k</i> 封信全部装对的概率是 (<i>n</i> − <i>k</i>)!/<i>n</i>!，而选出它们有 C(<i>n</i>, <i>k</i>) 种方法，所以第 <i>k</i> 个和是 C(<i>n</i>, <i>k</i>)(<i>n</i> − <i>k</i>)!/<i>n</i>! = 1/<i>k</i>!：</p>
      <div class="eq">${tex(String.raw`\begin{aligned}&P(\text{at least one match}) \\ &\quad = 1 - \frac{1}{2!} + \frac{1}{3!} - \cdots + \frac{(-1)^{n+1}}{n!} \\ &\quad \longrightarrow 1 - \frac{1}{e} \approx ${f(M.LIMIT, 4)}\end{aligned}`)}</div>
      <p>这个级数是 1 − <i>e</i><sup>−1</sup> 的泰勒级数。它收敛得很快：到 <i>n</i> = 7 时就与极限在 4 位小数上一致，所以无论是 7 封信还是 7 百万封信，概率都约为 ${f(100 * M.LIMIT, 0)}%。</p>
      <p>对于 ${M.MATCH.n} 封信，概率是 ${f(M.pAnyMatch(M.MATCH.n), 4)}：${M.MATCH.n}! = 720 种排列中有 ${n0(M.DERANGE(M.MATCH.n))} 种没有装对的。图中 ${M.MATCH.perms} 次洗牌里有 ${M.anySoFar(M.MATCH.perms - 1)} 次至少装对了一封。</p>`,
    cam: { target: [ST.match - 0.5, 3.0, 0], az: 0, el: 3, dist: 42 }, lit: 'limit', look: {}, scene: 'match',
    fig: "信装进信封",
  },
  {
    kicker: '1.6', title: "隔板法", sub: "有放回抽样，不计顺序",
    body: `
      <p class="lede">把 <i>k</i> 个相同的球放进 <i>n</i> 个可区分的盒子，有多少种放法？答案是抽样表中的第四项：C(<i>n</i> + <i>k</i> − 1, <i>k</i>)。</p>
      <p><b>编码。</b>把每种放法写成一行，含 ${S.k} 颗星（球）和 ${S.n - 1} 根隔板（${S.n} 个盒子之间的墙）。★★|★★★||★★ 表示 2、3、0 和 2。每一行由 ${S.k} 颗星和 ${S.n - 1} 根隔板组成的排列恰好对应一种放法，所以去数这样的行：从 ${S.n + S.k - 1} 个位置中选出 ${S.n - 1} 个放隔板。</p>
      <div class="eq">${tex(String.raw`\binom{n + k - 1}{n - 1} = \binom{${S.n + S.k - 1}}{${S.n - 1}} = ${M.WAYS}`)}</div>
      <p>如果每个盒子至少要放一个球，就先在每个盒子里各放一个，再把其余 ${S.k - S.n} 个自由放入：C(${S.k - S.n} + ${S.n - 1}, ${S.n - 1}) = C(${S.k - 1}, ${S.n - 1}) = ${M.WAYS_POS} 种放法。</p>
      <p><b>关于概率的提醒。</b>如果球是随机扔进去的，这 ${M.WAYS} 种放法并<i>不</i>等可能。${S.k} 个球全在 1 号盒中只有一种方式，而 2, 2, 2, 1 在把球区分开之后，可以有 7!/(2! 2! 2! 1!) = ${M.fact(7) / 8} 种方式。朴素定义需要等可能的结果，所以要在给球编号的情况下去数。物理学家把真正遵循这种计数方式的全同粒子称为玻色子（玻色–爱因斯坦统计）。</p>
      <p>隔板法也可以用来数整数解：<i>x</i><sub>1</sub> + ⋯ + <i>x</i><sub>${S.n}</sub> = ${S.k}，其中每个 <i>x</i><sub><i>i</i></sub> ≥ 0，共有 ${M.WAYS} 个解。</p>`,
    cam: { target: [ST.stars, 0.9, 0], az: 0, el: 3, dist: 35 }, lit: 'code', look: {}, scene: 'stars',
    fig: "七个球，四个盒子",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
export const PLATES = {
  // coins
  outcomes: { text: "抛一枚均匀硬币三次：8 种结果，概率各为 1/8。黑色表示正面，白色表示反面。", facts: () => [['outcomes', '8'], ['each', f(1 / 8, 3)]] },
  eventA: { text: "A，至少两次正面：带阴影的行，以及红色圆盘。P(A) = 4/8。", facts: () => [['|A|', `${M.NA}`], ['P(A)', f(M.NA / 8, 3)], ['P(A ∪ B)', f(M.NAorB / 8, 3)]] },
  eventB: { text: "B，第一次是正面：蓝色圆盘。它与 A 在 HHH、HHT 和 HTH 处重叠。", facts: () => [['|B|', `${M.NB}`], ["|A ∩ B|", `${M.NAB}`], ['P(A ∩ B)', f(M.NAB / 8, 3)]] },
  toss: { text: "同时抛三枚硬币一次，随机落在 8 种结果之一。抛许多次后，有一半落在 A 中。", facts: s => { const k = M.tossIdx(M.clk(s, 'coins')); return [['toss', `${k + 1}`], ['outcome', M.word(M.OUT[M.TOSSES[k]])], ["目前在 A 中", `${M.hitsA(k)} of ${k + 1}`]]; } },
  // tree
  branches: { text: "每个阶段都使路径数相乘：先是 3，再是 12，最后是 24。", facts: () => [['shirts', '3'], ["× 裤子", '4'], ["× 鞋", '2'], ['outfits', `${M.LEAVES}`]] },
  path: { text: "一套搭配就是从根到叶子的一条路径。", facts: s => { const j = M.leafIdx(M.clk(s, 'tree')), [a, b, c] = M.pathOf(j); return [['outfit', `${j + 1} of ${M.LEAVES}`], ['shirt', `${a + 1}`], ['pants', `${b + 1}`], ['shoes', `${c + 1}`]]; } },
  // pascal
  triangle: { text: "帕斯卡三角形的第 n 行列出 C(n, k)，即从 n 件东西中选 k 件的方法数。", facts: () => [["显示的行", "0 到 8"], ['C(7, 3)', `${M.choose(7, 3)}`]] },
  row8: { text: "第 8 行：从 8 个人中选 0、1、…、8 个人的方法数。它们合起来数遍了所有子集。", facts: () => [...[0, 1, 2, 3, 4].map(k => [`C(8, ${k})`, `${M.choose(8, k)}`]), ['sum', `${2 ** 8}`]] },
  pascalRule: { text: "每个数都是它上方两个数之和：第 8 个人要么在选中的小组里，要么不在。", facts: s => { const k = M.pascalK(M.clk(s, 'pascal')); return [[`C(8, ${k})`, `${M.choose(8, k)}`], [`C(7, ${k - 1})`, `${M.choose(7, k - 1)}`], [`C(7, ${k})`, `${M.choose(7, k)}`]]; } },
  // birthday
  curve: { text: "n 个人中至少两人同一天生日的概率 P，n 从 1 到 60。", facts: s => { const n = M.bdayN(M.clk(s, 'birthday')); return [['n', `${n}`], ['P(match)', f(M.pMatch(n), 4)], ['pairs', `${M.PAIRS(n)}`]]; } },
  half: { text: `当 n = ${H} 时，概率第一次超过 1/2。`, facts: () => [[`P(match)，n = ${H - 1}`, f(M.pMatch(H - 1), 4)], [`P(match)，n = ${H}`, f(M.pMatch(H), 4)]] },
  year: { text: "把一年画成 365 天的圆环，每个月的开头有一个刻度。", facts: () => [['days', '365'], ['P(a given day)', f(1 / 365, 5)]] },
  room: { text: `随机取 ${H} 人的房间，每人落在自己的生日上。`, facts: s => { const k = M.roomN(M.clk(s, 'birthday')); return [["目前的人数", `${k}`], ['pairs', `${M.PAIRS(k)}`]]; } },
  shared: { text: "两个人在同一天出生。在这个房间里，有两天出现了这种情况。", facts: () => [["重合的日子", `${new Set(M.SHARED).size}`]] },
  // match
  pn: { text: "n 封信时至少一封装对的概率，用容斥原理求得。", facts: () => [1, 2, 3, 4, 5, 6].map(n => [`n = ${n}`, f(M.pAnyMatch(n), 4)]) },
  limit: { text: "随着 n 增大，概率稳定在 1 − 1/e。", facts: () => [["1 − 1/e", f(M.LIMIT, 6)], ["n = 7", f(M.pAnyMatch(7), 6)]] },
  envelopes: { text: "六个信封，地址为 1 到 6。", facts: () => [['orders', '720'], ["没有装对", `${M.DERANGE(6)}`]] },
  letters: { text: "六封信被洗牌装进信封；装进自己信封的信变成红色。", facts: s => { const k = M.permIdx(M.clk(s, 'match')); return [['shuffle', `${k + 1}`], ['matches', `${M.matchesOf(M.PERMS[k])}`], ["至少一封装对，目前", `${M.anySoFar(k)} of ${k + 1}`]]; } },
  // stars
  boxes: { text: "四个可以区分的盒子。", facts: () => [['boxes', `${S.n}`]] },
  balls: { text: "七个无法区分的球：只有每个盒子里的个数有意义。", facts: s => { const w = M.PLAYED[M.starIdx(M.clk(s, 'stars'))]; return w.map((c, i) => [`box ${i + 1}`, `${c}`]); } },
  code: { text: "每种放法是一行，含 7 颗星和 3 根隔板。从 10 个位置中选出隔板的 3 个位置，就确定了放法。", facts: () => [['places', `${S.n + S.k - 1}`], ['C(10, 3)', `${M.WAYS}`], ["没有空盒", `${M.WAYS_POS}`]] },
};
