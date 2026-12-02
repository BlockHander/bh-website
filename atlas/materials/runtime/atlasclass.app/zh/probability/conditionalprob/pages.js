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
    kicker: "第 2 章", title: "条件概率", sub: "根据新信息更新判断",
    body: `
      <p class="lede">三扇门中，一扇后面是汽车，另外两扇后面是山羊。你选了一扇门。知道汽车在哪里的主持人打开另一扇门，露出一只山羊。你应该换门吗？</p>
      <p>大多数人说换不换都一样：剩下两扇门，所以一定是 50–50。1990 年，玛丽莲·沃斯·莎凡特在杂志专栏中回答说换门的获胜概率是 2/3，成千上万的读者来信说她错了。其实她是对的。</p>
      <p>图中的游戏一遍遍地进行。只有第一次选对时，坚持不换才会赢，这种情况的概率是 1/3。在这 ${MG} 局游戏中，坚持不换赢了 ${M.winsSoFar(MG - 1, 'stayWins')}，换门赢了 ${M.winsSoFar(MG - 1, 'switchWins')}。</p>
      <p>主持人的选择带来了信息，而<b>条件概率</b>正是信息改变概率的方式。本章先给出它的定义，再建立两个重要工具，即<b>全概率公式</b>和<b>贝叶斯公式</b>，并把它们用在筛查检测、独立性的含义，以及赌徒破产的概率上。</p>`,
    cam: { target: [ST.monty - 0.6, 2.6, 0], az: -6, el: 5, dist: 39 }, lit: 'tally', look: {}, scene: 'monty',
    fig: "换还是不换？",
  },
  {
    kicker: '2.1', title: "定义", sub: "已知 B 时 A 的概率",
    body: `
      <p class="lede">若 P(B) > 0，则在 B 发生的条件下 A 的<b>条件概率</b>为</p>
      <div class="eq">${tex(String.raw`P(A \mid B) = \frac{P(A \cap B)}{P(B)}`)}</div>
      <p>得知 B 发生后，B 之外的所有结果都被排除。A 剩下的部分是 A ∩ B，再除以 P(B)，就使 B 中各结果的概率之和重新等于 1。P(· | B) 本身就是一个概率函数：它满足全部三条公理。</p>
      <p><b>两个孩子。</b>一个家庭有两个孩子，每个孩子是女孩或男孩的概率都是 1/2，且相互独立。四种结果（老大，老二）BB、BG、GB、GG 等可能。</p>
      <p>已知<i>至少</i>有一个女孩，则剩下三种结果（BG、GB、GG），于是</p>
      <div class="eq">${tex(String.raw`P(\text{both girls} \mid \text{at least one girl}) = \frac{1/4}{3/4} = \frac{1}{3}`)}</div>
      <p>已知<i>老大</i>是女孩，则只剩 GB 和 GG，答案是 1/2。这两条消息听起来很像，但它们所依据的条件是不同的事件。图形随机抽取家庭并同时记录两个比例，它们分别稳定在 1/3 和 1/2 附近。</p>
      <p><b>乘法公式。</b>把定义变形，得到 P(A ∩ B) = P(B) P(A | B)。对于更多事件，P(A<sub>1</sub> ∩ A<sub>2</sub> ∩ A<sub>3</sub>) = P(A<sub>1</sub>) P(A<sub>2</sub> | A<sub>1</sub>) P(A<sub>3</sub> | A<sub>1</sub> ∩ A<sub>2</sub>)。从一副牌中抽出两张 A：(4/52)(3/51) = 1/221。</p>`,
    cam: { target: [ST.kids, 3.0, 0], az: 0, el: 3, dist: 31 }, lit: 'gg', look: {}, scene: 'kids',
    fig: "以什么为条件？",
  },
  {
    kicker: '2.2', title: "全概率公式", sub: "把问题分成几种情形",
    body: `
      <p class="lede">若 B<sub>1</sub>, …, B<sub><i>n</i></sub> 是 S 的一个划分（它们两两互斥，且必有一个发生），则任何概率都可以逐个情形地求出：</p>
      <div class="eq">${tex(String.raw`P(A) = \sum_{i=1}^n P(A \mid B_i)\, P(B_i)`)}</div>
      <p>每一项都是 P(A ∩ B<sub><i>i</i></sub>)，即 A 在第 <i>i</i> 种情形中的部分，而且各情形互不重叠。</p>
      <p><b>例子。</b>一位上班族的早晨，天气是晴、雨或雪，概率分别为 ${W.p.join(', ')}。在每种天气下她晚到的概率都是 ${W.late.join(', ')}。</p>
      ${tbl(['weather', ...W.names], [['P(weather)', ...W.p], ['P(late | weather)', ...W.late], ['P(late ∩ weather)', ...M.JOINT.map(j => f(j, 3))]])}
      <div class="eq">${tex(String.raw`\begin{aligned}P(\text{late}) &= ${W.p.map((p, i) => `(${p})(${W.late[i]})`).join(' + ')} \\ &= ${M.JOINT.map(j => f(j, 3)).join(' + ')} = ${f(M.P_LATE, 3)}\end{aligned}`)}</div>
      <p>图中的单位正方形被分成若干竖条，每条的宽度等于相应的 P(weather)，每个红色方块的高度等于 P(late | weather)。它的面积就是二者的乘积，所以红色总面积就是 P(late)。每一天随机落在正方形中；落在红色部分的比例趋近于 ${f(M.P_LATE, 3)}。</p>
      <p>以某个条件为基础，是计算复杂概率的主要方法：找到合适的条件，每种情形就变得简单了。</p>`,
    cam: { target: [ST.mosaic + 0.4, 3.4, 0], az: 0, el: 3, dist: 37 }, lit: 'late', look: {}, scene: 'mosaic',
    fig: "逐个情形",
  },
  {
    kicker: '2.3', title: "贝叶斯公式", sub: "把 P(B | A) 变成 P(A | B)",
    body: `
      <p class="lede">P(A | B) 和 P(B | A) 是不同的数。<b>贝叶斯公式</b>可以把其中一个转换成另一个：</p>
      <div class="eq">${tex(String.raw`P(A \mid B) = \frac{P(B \mid A)\,P(A)}{P(B)}`)}</div>
      <p>分母通常由全概率公式得到。在这位上班族晚到的早晨中，P(snow | late) = ${f(M.JOINT[2], 3)}/${f(M.P_LATE, 3)} = ${f(M.POST[2], 3)}：下雪的早晨只占 ${f(100 * W.p[2], 0)}%，但在晚到的早晨中占 ${f(100 * M.POST[2], 0)}%。</p>
      <p><b>一次筛查检测。</b>有 ${f(100 * T.prev, 0)}% 的人患某种疾病。检测能查出 ${f(100 * T.sens, 0)}% 的患者（灵敏度），并能正确排除 ${f(100 * T.spec, 0)}% 的健康人（特异度）。某人检测呈阳性。他真正患病的可能性有多大？</p>
      <div class="eq">${tex(String.raw`\begin{aligned}P(D \mid +) &= \frac{(${T.sens})(${T.prev})}{(${T.sens})(${T.prev}) + (${f(1 - T.spec)})(${f(1 - T.prev)})} \\ &= \frac{${f(T.sens * T.prev, 4)}}{${f(M.P_POS, 4)}} \approx ${f(M.PPV, 3)}\end{aligned}`)}</div>
      <p>只有大约 6 人中有 1 人。在图中的 ${T.people.toLocaleString('en-US')} 个人里，有 ${M.SICK} 人患病，其中 ${M.TP} 人检测呈阳性；但 ${T.people - M.SICK} 个健康人中也有 ${M.FP} 人呈阳性。阳性者中真正患病的比例：${M.TP}/${M.TP + M.FP}。当某种情况很罕见时，假阳性比真阳性更多。把 P(+ | D) = ${T.sens} 与 P(D | +) 混为一谈，在法庭上出现时称为<b>检察官谬误</b>。</p>
      <p><b>比值形式。</b>后验比值 = 先验比值 × 似然比。先验比值是 1 : ${Math.round(1 / M.PRIOR_ODDS)}；一次阳性的似然比为 ${T.sens}/${f(1 - T.spec)} = ${Math.round(M.LR)}，所以比值变为 ${Math.round(M.LR)} : ${Math.round(1 / M.PRIOR_ODDS)}，即 ${f(M.PPV, 3)}。在一次独立的检测中再出现一次阳性，会再乘以 ${Math.round(M.LR)}：P(D) 升至 ${f(M.PPV2, 3)}。</p>`,
    cam: { target: [ST.screen + 1.6, 1.3, 0], az: 0, el: 3, dist: 48 }, lit: 'tp', look: {}, scene: 'screen',
    fig: "两千个人",
  },
  {
    kicker: '2.4', title: "独立", sub: "当知道 B 对 A 毫无帮助时",
    body: `
      <p class="lede">若 P(A ∩ B) = P(A) P(B)，则称事件 A 与 B <b>独立</b>。当 P(B) > 0 时，这等价于 P(A | B) = P(A)：得知 B 并不改变 A 的概率。</p>
      <p>独立不同于互斥。概率为正的互斥事件恰恰是最不独立的：一个发生，另一个就不可能发生。</p>
      <p>若 A 与 B 独立，则 A 与 B<sup>c</sup>、A<sup>c</sup> 与 B、A<sup>c</sup> 与 B<sup>c</sup> 也都独立。</p>
      <p><b>三个事件</b>只有在每一对都独立<i>并且</i> P(A ∩ B ∩ C) = P(A) P(B) P(C) 时才相互独立。只有两两独立是不够的。把一枚均匀硬币抛两次。设 A 为“第一次是正面”，B 为“第二次是正面”，C 为“两次结果相同”。每个事件的概率都是 1/2，而任意两个事件都只在 HH 处相交，概率为 1/4 = (1/2)(1/2)。所以这三个事件两两独立。但三者同时发生也只在 HH 处：</p>
      <div class="eq">${tex(String.raw`P(A \cap B \cap C) = \tfrac14 \neq \tfrac18 = P(A)\,P(B)\,P(C)`)}</div>
      <p>同时知道 A 和 B，就确定了 C。图形依次点亮每个事件。</p>
      <p><b>条件独立。</b>A 与 B 可能在已知 C 的条件下独立而无条件下不独立，也可能相反。对同一个人做的两次筛查检测，通常假定在<i>已知</i>此人是否患病的条件下相互独立（这就是 2.3 中的第二次阳性）。没有这个条件，它们就是相关的：一次检测呈阳性会使另一次更可能呈阳性，因为它使患病更有可能。</p>`,
    cam: { target: [ST.indep + 1.6, 3.4, 0], az: 0, el: 3, dist: 31 }, lit: 'evC', look: {}, scene: 'indep',
    fig: "两两独立还不够",
  },
  {
    kicker: '2.5', title: "蒙提霍尔问题", sub: "主持人的选择告诉了你什么",
    body: `
      <p class="lede">三扇门，一辆汽车。你选了 1 号门。知道汽车位置的主持人总是打开一扇你没选、后面是山羊的门；如果两扇门都能开，就随机选一扇。你应该换门吗？</p>
      <p><b>用全概率公式，</b>以汽车所在的位置为条件（每扇门的概率为 1/3）：</p>
      ${tbl(["汽车在", "主持人打开", 'staying', 'switching'], [["1 号门（你的选择）", "2 或 3 个", 'wins', 'loses'], ["2 号门", '3', 'loses', 'wins'], ["3 号门", '2', 'loses', 'wins']])}
      <div class="eq">${tex(String.raw`P(\text{win by switching}) = 0 \cdot \tfrac13 + 1 \cdot \tfrac13 + 1 \cdot \tfrac13 = \tfrac23`)}</div>
      <p><b>用贝叶斯公式，</b>设主持人打开了 3 号门。如果汽车在 1 号门后，他打开 3 号门的概率是 1/2；如果汽车在 2 号门后，他只能打开 3 号门。所以 P(host opens 3) = (1/2)(1/3) + (1)(1/3) + 0 = 1/2，于是</p>
      <div class="eq">${tex(String.raw`P(\text{car behind 2} \mid \text{opens 3}) = \frac{1 \cdot \frac13}{\frac12} = \frac23`)}</div>
      <p>你第一次选对的概率是 1/3，而主持人的任何做法都不会改变它，因为他总能打开一扇有山羊的门。剩下的 2/3 全都集中在他没有打开的那扇门上。</p>
      <p>答案取决于规则。如果主持人随机打开一扇门，而碰巧露出的是山羊，那么换门只有 1/2 的获胜概率。在图中的 ${MG} 局游戏里，换门赢了 ${M.winsSoFar(MG - 1, 'switchWins')}（${f(M.winsSoFar(MG - 1, 'switchWins') / MG, 3)}）。</p>`,
    cam: { target: [ST.monty - 0.6, 2.6, 0], az: 0, el: 3, dist: 38 }, lit: 'pick', look: {}, scene: 'monty',
    fig: "三扇门",
  },
  {
    kicker: '2.6', title: "一步分析：赌徒破产", sub: "以第一步发生的事为条件",
    body: `
      <p class="lede">一个赌徒手里有 $<i>i</i>，每次下注 $1，每次赢的概率为 <i>p</i>，到达 $<i>N</i> 或 $0 时停止。他到达 $<i>N</i> 的概率是多少？</p>
      <p>把它记作 <i>p</i><sub><i>i</i></sub>。以第一次下注为条件：它赢（概率 <i>p</i>）或输（<i>q</i> = 1 − <i>p</i>），之后游戏从 $<i>i</i> + 1 或 $<i>i</i> − 1 重新开始：</p>
      <div class="eq">${tex(String.raw`p_i = p\,p_{i+1} + q\,p_{i-1}, \qquad p_0 = 0,\; p_N = 1`)}</div>
      <p>这是一个差分方程，它的解是</p>
      <div class="eq">${tex(String.raw`p_i = \begin{cases} \dfrac{i}{N} & p = \tfrac12 \\[2ex] \dfrac{1 - (q/p)^i}{1 - (q/p)^N} & p \neq \tfrac12 \end{cases}`)}</div>
      <p><b>轮盘赌。</b>在美式轮盘上，押红色获胜的概率是 18/38（38 个格子中有 18 个红格）。从 $${R.i} 开始，目标是 $${R.N}，到达目标的概率是 ${f(M.P_RED, 3)}，而用公平硬币则是 ${f(M.P_FAIR, 2)}。每次下注的微小劣势，在多次下注后会变成很大的劣势。图中 ${R.paths} 个赌徒里有 ${M.WALKS.filter(w => w.at(-1) === R.N).length} 个到达了 $${R.N}。</p>
      <p>即使是公平的游戏也要持续一段时间：期望的下注次数是 <i>i</i>(<i>N</i> − <i>i</i>) = ${M.DUR_FAIR}。而且面对拥有无限资金的对手（<i>N</i> → ∞），在公平游戏中赌徒以概率 1 破产。</p>`,
    cam: { target: [ST.ruin - 1.3, 3.4, 0], az: 0, el: 3, dist: 41 }, lit: 'walks', look: {}, scene: 'ruin',
    fig: "轮盘赌押红色",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const kn = s => M.kidsN(M.clk(s, 'kids'));
export const PLATES = {
  // kids
  gg: { text: "两个孩子都是女孩：四种等可能家庭中的一种。", facts: () => [['P(GG)', '1/4'], ['P(GG | at least one G)', '1/3'], ['P(GG | elder G)', '1/2']] },
  given1: { text: "已知至少有一个女孩：排除 BB，剩下三种家庭，GG 是其中之一。", facts: s => { const [a, b] = M.share(kn(s), M.atLeastOne); return [["符合条件的家庭", `${b}`], ["其中的 GG", `${a}`], ['exact', '1/3']]; } },
  given2: { text: "已知老大是女孩：只剩 GB 和 GG。", facts: s => { const [a, b] = M.share(kn(s), M.elderGirl); return [["符合条件的家庭", `${b}`], ["其中的 GG", `${a}`], ['exact', '1/2']]; } },
  family: { text: "随机抽取一个家庭，在两个面板中标出。", facts: s => [['family', `${kn(s)}`], ['children', M.famWord(M.FAM[M.FAMS[kn(s) - 1]])]] },
  // mosaic
  strips: { text: "天气把早晨划分开：晴、雨、雪恰好发生一种。", facts: () => W.names.map((n, i) => [`P(${n})`, `${W.p[i]}`]) },
  late: { text: "每个红色方块的高为 P(late | weather)，宽为 P(weather)；它的面积是 P(late ∩ weather)。", facts: () => [...W.names.map((n, i) => [`late ∩ ${n}`, f(M.JOINT[i], 3)]), ['P(late)', f(M.P_LATE, 3)]] },
  days: { text: "把早晨看作正方形中的随机点。落在红色部分的比例用来估计 P(late)。", facts: s => { const n = M.daysN(M.clk(s, 'mosaic')); return [['mornings', `${n}`], ['late', `${M.lateSoFar(n)}`], ["晚到且下雪", `${M.snowLateSoFar(n)}`]]; } },
  // screen
  tp: { text: "检测呈阳性的患者：真阳性。", facts: () => [['count', `${M.TP}`], ['P(+ | D)', `${T.sens}`]] },
  fn: { text: "被检测漏掉的患者：假阴性。", facts: () => [['count', `${M.FN}`]] },
  fp: { text: "检测呈阳性的健康人。每个人的概率很小，但健康人很多。", facts: () => [['count', `${M.FP}`], ['P(+ | healthy)', f(1 - T.spec)]] },
  tn: { text: "检测呈阴性的健康人。", facts: () => [['count', `${M.TN}`]] },
  // indep
  outcomesTwo: { text: "抛两次均匀硬币：HH、HT、TH、TT，各为 1/4。", facts: () => [['outcomes', '4']] },
  evA: { text: "A：第一次抛出正面。", facts: () => [['P(A)', '1/2'], ['P(A ∩ B)', '1/4'], ['P(A ∩ C)', '1/4']] },
  evB: { text: "B：第二次抛出正面。", facts: () => [['P(B)', '1/2'], ['P(B ∩ C)', '1/4']] },
  evC: { text: "C：两次结果相同（HH 或 TT）。与 A 独立，与 B 也独立，但与二者同时发生并不独立。", facts: () => [['P(C)', '1/2'], ['P(C | A ∩ B)', '1']] },
  // monty
  doors: { text: "三扇门；一扇门后是汽车，其余门后是山羊。", facts: s => { const k = M.gameIdx(M.clk(s, 'monty')), g = M.GAMES[k]; return [['game', `${k + 1}`], ["主持人打开", `door ${g.open + 1}`]]; } },
  car: { text: "汽车随机放置：每扇门的概率为 1/3。", facts: s => [["汽车在", `door ${M.GAMES[M.gameIdx(M.clk(s, 'monty'))].car + 1}`]] },
  pick: { text: "第一次选对的概率是 1/3。主持人打开山羊门并不改变这一点。", facts: s => { const g = M.GAMES[M.gameIdx(M.clk(s, 'monty'))]; return [['pick', `door ${g.pick + 1}`], ["换到", `door ${g.other + 1}`]]; } },
  tally: { text: "到目前为止，坚持不换和换门各自的获胜比例。", facts: s => { const k = M.gameIdx(M.clk(s, 'monty')); return [['games', `${k + 1}`], ["坚持获胜", `${M.winsSoFar(k, 'stayWins')}`], ["换门获胜", `${M.winsSoFar(k, 'switchWins')}`]]; } },
  // ruin
  bounds: { text: `游戏在 $0（破产）或 $${R.N}（目标）时结束。`, facts: () => [['start', `$${R.i}`], ['goal', `$${R.N}`]] },
  walks: { text: "每个赌徒的财富，一注一注地变化：以 18/38 的概率增加 $1，否则减少 $1。", facts: () => [["P(goal)，押红色", f(M.P_RED, 4)], ["P(goal)，公平", f(M.P_FAIR, 2)], ["到达目标", `${M.WALKS.filter(w => w.at(-1) === R.N).length} of ${R.paths}`]] },
};
