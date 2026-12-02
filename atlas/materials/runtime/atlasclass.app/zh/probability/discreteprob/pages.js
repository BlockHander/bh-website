// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 2) => (x < -1e-12 ? '−' : '') + Math.abs(x).toFixed(n);
const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const K = M.KICKS, U = M.URN, NB = M.NB, G = M.GUESS;

export const PAGES = [
  {
    kicker: "第 3 章", title: "离散型随机变量", sub: "计数，以及对它们的期望",
    body: `
      <p class="lede">1898 年，统计学家拉迪斯劳斯·冯·博尔特凯维奇发表了一张表，记录普鲁士骑兵中被马踢死的士兵人数。它成为罕见事件定律最著名的例子。</p>
      <p>10 个军团在 20 年里，共有 ${M.CY} 个军团年。其中 ${K.years[0]} 个没有人死亡；${K.years[1]} 个死了一名士兵；${K.years[2]} 个死了两名；${K.years[3]} 个死了三名；${K.years[4]} 个死了四名。合计 ${M.TOTAL} 人死亡，平均每个军团年 ${f(M.LAMBDA)} 人。</p>
      <p>图中的红色标记是均值为 ${f(M.LAMBDA)} 的<b>泊松分布</b>所预测的结果。它们只由一个数，即平均数，算出，却几乎与蓝色柱完全吻合：${M.EXPECT.map(e => f(e, 1)).join(', ')} 对 ${K.years.join(', ')}。</p>
      <p><b>随机变量</b>把试验的每个结果变成一个数，例如一个军团年里的死亡人数。本章用 PMF 和 CDF 来描述离散型随机变量，认识反复出现的几种常见分布（伯努利、二项、超几何、几何、负二项、泊松），并建立概括一个随机变量的两个数：它的<b>期望</b>和<b>方差</b>。</p>`,
    cam: { target: [ST.poisson + 0.2, 3.0, 0], az: -6, el: 5, dist: 46 }, lit: 'expected', look: {}, scene: 'poisson',
    fig: "被马踢死",
  },
  {
    kicker: '3.1', title: "随机变量、PMF 与 CDF", sub: "把结果变成数",
    body: `
      <p class="lede"><b>随机变量</b> X 是从样本空间到实数的函数。如果它的可能取值可以一一列出：<i>x</i><sub>1</sub>、<i>x</i><sub>2</sub>、……，就称它是<b>离散型</b>的。</p>
      <p>掷两个骰子，设 X 为点数之和。结果 (3, 5) 使 X = 8，(2, 6)、(4, 4)、(5, 3) 和 (6, 2) 也是如此。</p>
      <p>X 的<b>概率质量函数</b>（PMF）是 <i>p</i>(<i>x</i>) = P(X = <i>x</i>)。它不会取负值，并且在所有可能取值上的和为 1。对于两个骰子之和，数一数 36 种等可能的结果：</p>
      <div class="eq">${tex(String.raw`P(X = x) = \frac{6 - |x - 7|}{36}, \qquad x = 2, 3, \ldots, 12`)}</div>
      <p><b>累积分布函数</b>（CDF）是 F(<i>x</i>) = P(X ≤ <i>x</i>)。对离散型 X，它是一级一级的阶梯：在两个取值之间是平的，在每个取值处向上跳 <i>p</i>(<i>x</i>)。它从 0 升到 1，永不下降。F(4) = (1 + 2 + 3)/36 = ${f(M.P_SUM_LE4, 3)}。</p>
      <p>红点是到目前为止落在每个点数和上的掷骰比例。随着掷骰次数增多，它们逐渐稳定到柱子的位置：PMF 就是随机变量取值的长期规律。</p>
      <p>两个随机变量可以有相同的分布而并不相等。如果 X 是第一个骰子、Y 是第二个骰子，则 X 和 Y 有相同的 PMF，但只有 1/6 的时候 X = Y。</p>`,
    cam: { target: [ST.dice - 0.4, 3.0, 0], az: 0, el: 3, dist: 44 }, lit: 'pmf', look: {}, scene: 'dice',
    fig: "两个骰子之和",
  },
  {
    kicker: '3.2', title: "伯努利分布与二项分布", sub: "在 n 次试验中数成功次数",
    body: `
      <p class="lede"><b>伯努利</b>随机变量以概率 <i>p</i> 取 1（成功），否则取 0。把 <i>n</i> 次独立的 Bernoulli(<i>p</i>) 试验加起来，成功的次数服从<b>二项分布</b>，X ~ Bin(<i>n</i>, <i>p</i>)。</p>
      <p>任何一个有 <i>k</i> 次成功的特定序列的概率是 <i>p</i><sup><i>k</i></sup>(1 − <i>p</i>)<sup><i>n</i>−<i>k</i></sup>，这样的序列有 C(<i>n</i>, <i>k</i>) 个：</p>
      <div class="eq">${tex(String.raw`P(X = k) = \binom{n}{k} p^k (1-p)^{n-k}, \qquad k = 0, 1, \ldots, n`)}</div>
      <p>图中固定 <i>n</i> = ${M.BIN.n}，让 <i>p</i> 从 ${M.BIN.pLo} 滑到 ${M.BIN.pHi}。<i>p</i> 较小时，柱子堆在 0 附近，向右拖尾；<i>p</i> = 1/2 时，它们是对称的；<i>p</i> 较大时则镜像翻转。红色楔形表示均值 <i>np</i>（在 3.6 中证明）。</p>
      <p><b>例子：猜答案。</b>一份试卷有 ${G.n} 道选择题，每题 4 个选项。一名学生每题都靠猜，所以 X ~ Bin(${G.n}, ${G.p})。最可能的得分是 ${G.n * G.p}，P(X = 5) = ${f(M.GUESS_5, 3)}。及格需要 ${G.pass}：</p>
      <div class="eq">${tex(String.raw`P(X \ge ${G.pass}) = \sum_{k=${G.pass}}^{${G.n}} \binom{${G.n}}{k} (0.25)^k (0.75)^{${G.n}-k} \approx ${f(M.GUESS_PASS, 4)}`)}</div>
      <p>大约每 ${Math.round(1 / M.GUESS_PASS)} 人中有 1 人。如果 X ~ Bin(<i>n</i>, <i>p</i>)，则 <i>n</i> − X ~ Bin(<i>n</i>, 1 − <i>p</i>)：改为数失败的次数。而且，独立的 Bin(<i>n</i>, <i>p</i>) 与 Bin(<i>m</i>, <i>p</i>) 之和服从 Bin(<i>n</i> + <i>m</i>, <i>p</i>)。</p>`,
    cam: { target: [ST.binom - 0.1, 2.4, 0], az: 0, el: 3, dist: 33 }, lit: 'binbars', look: {}, scene: 'binom',
    fig: "二十次试验，p 在滑动",
  },
  {
    kicker: '3.3', title: "超几何分布", sub: "不放回抽取",
    body: `
      <p class="lede">一个坛子里有 <i>w</i> 个白球（这里是红球）和 <i>b</i> 个黑球。不放回地抽取 <i>n</i> 个，所有子集等可能。抽到的红球个数 X 服从<b>超几何分布</b>，X ~ HGeom(<i>w</i>, <i>b</i>, <i>n</i>)：</p>
      <div class="eq">${tex(String.raw`P(X = k) = \frac{\binom{w}{k}\binom{b}{n-k}}{\binom{w+b}{n}}`)}</div>
      <p>从红球中选 <i>k</i> 个，从黑球中选 <i>n</i> − <i>k</i> 个，再除以选 <i>n</i> 个的全部方法数。图中一次次地从 ${U.w} 个红球和 ${U.b} 个黑球中抽取 ${U.n} 个。</p>
      <p>各次抽取不是独立的：每抽到一个红球，下一个是红球的可能性就变小。所以 X 不是二项分布，虽然均值相同，都是 <i>n</i> · <i>w</i>/(<i>w</i> + <i>b</i>) = ${f(M.H_MU, 1)}。不放回时分布更集中：方差为 ${f(M.H_VAR, 3)}，而 Bin(${U.n}, 0.4) 的方差是 ${f(M.B_VAR, 3)}。</p>
      ${tbl(["<i>k</i>", ...M.HKS], [['HGeom', ...M.HPMF.map(p => f(p, 3))], ["组", ...M.BPMF.map(p => f(p, 3))]])}
      <p>当坛子比样本大得多时，不放回抽取与放回抽取几乎相同，超几何分布趋近于二项分布。这就是为什么从几百万人中抽取 1000 人的民意调查可以当作二项分布来处理。</p>
      <p><b>A 牌。</b>5 张扑克手牌中的 A 的张数服从 HGeom(4, 48, 5)。P(没有 A) = C(48, 5)/C(52, 5) = ${f(M.ACES[0], 4)}，所以 P(至少一张) = ${f(1 - M.ACES[0], 4)}。同一个公式也可以用来计算再捕获样本中带标记的鱼的数量，以及检验一批产品时的次品数。</p>`,
    cam: { target: [ST.hyper - 0.6, 3.0, 0], az: 0, el: 3, dist: 38 }, lit: 'hpmf', look: {}, scene: 'hyper',
    fig: "从坛子里取六个",
  },
  {
    kicker: '3.4', title: "几何分布与负二项分布", sub: "等待成功",
    body: `
      <p class="lede">进行独立的 Bernoulli(<i>p</i>) 试验。<b>第一次成功之前的失败次数</b>服从<b>几何分布</b>，X ~ Geom(<i>p</i>)：P(X = <i>k</i>) = (1 − <i>p</i>)<sup><i>k</i></sup><i>p</i>，<i>k</i> = 0, 1, 2, ……。</p>
      <p>有些书改为计算到第一次成功为止（含第一次成功）的试验次数；那就是 X + 1，均值为 1/<i>p</i>。使用公式之前，请先看清定义。</p>
      <p>第 <i>r</i> 次成功之前的失败次数服从<b>负二项分布</b>，X ~ NBin(<i>r</i>, <i>p</i>)。最后一次试验必须是第 <i>r</i> 次成功，而其余 <i>r</i> − 1 次成功可以出现在前 <i>k</i> + <i>r</i> − 1 次试验中的任何位置：</p>
      <div class="eq">${tex(String.raw`P(X = k) = \binom{k + r - 1}{r - 1} p^r (1-p)^k`)}</div>
      <p>图中 <i>r</i> = ${NB.r}，<i>p</i> = ${NB.p}。每一轮把它的试验一次次排开，直到第三次成功，然后在它的 X 值处落下一个球。</p>
      <p>负二项分布是 <i>r</i> 个独立几何分布之和：第一次成功之前的失败次数，再加第二次成功之前的，依此类推。每个的均值是 (1 − <i>p</i>)/<i>p</i> = ${f(M.GEO_MU, 1)}，所以</p>
      <div class="eq">${tex(String.raw`E(X) = \frac{r(1-p)}{p} = \frac{${NB.r}(${f(1 - NB.p, 1)})}{${NB.p}} = ${f(M.NB_MU, 1)}`)}</div>
      <p><b>无记忆性。</b>对几何分布，P(X ≥ <i>j</i> + <i>k</i> | X ≥ <i>j</i>) = P(X ≥ <i>k</i>)：失败了 <i>j</i> 次之后，还要等待的次数与一开始的分布相同。在取值为 0, 1, 2, … 的离散分布中，只有几何分布具有这个性质。</p>`,
    cam: { target: [ST.nbin - 0.2, 3.0, 0], az: 0, el: 3, dist: 35 }, lit: 'trials', look: {}, scene: 'nbin',
    fig: "直到第三次成功",
  },
  {
    kicker: '3.5', title: "泊松分布", sub: "大量机会中的罕见事件",
    body: `
      <p class="lede">若</p>
      <div class="eq">${tex(String.raw`P(X = k) = \frac{e^{-\lambda} \lambda^k}{k!}, \qquad k = 0, 1, 2, \ldots`)}</div>
      <p>则 X ~ Pois(λ)。这些概率之和为 1，因为 Σ λ<sup><i>k</i></sup>/<i>k</i>! = <i>e</i><sup>λ</sup>。泊松分布的均值和方差都是 λ。</p>
      <p><b>泊松范式。</b>当一个事件有很多次发生的机会，每次都不太可能发生，并且大致相互独立时，发生的次数近似服从泊松分布，λ 就是期望的发生次数。例如一小时内收到的邮件数、一页上的错别字数、被马踢死的人数。</p>
      <p>图中，λ = ${M.TOTAL}/${M.CY} = ${f(M.LAMBDA)}（每个军团年的死亡人数），死亡 <i>k</i> 人的期望个数是 ${M.CY} × <i>e</i><sup>−0.61</sup>(0.61)<sup><i>k</i></sup>/<i>k</i>!。</p>
      ${tbl(['deaths', ...K.deaths], [['corps-years', ...K.years], ["泊松分布", ...M.EXPECT.map(e => f(e, 1))]])}
      <p>检验它是否服从泊松分布的一个办法：数据的方差是 ${f(M.K_VAR, 3)}，接近它的均值 ${f(M.LAMBDA)}。</p>
      <p><b>近似二项分布。</b>如果 <i>n</i> 很大而 <i>p</i> 很小，则 Bin(<i>n</i>, <i>p</i>) ≈ Pois(<i>np</i>)。取 <i>n</i> = ${M.APPROX.n}，<i>p</i> = ${M.APPROX.p}：P(X = ${M.APPROX.k}) 的精确值是 ${f(M.APPROX_BIN, 4)}，泊松近似值是 ${f(M.APPROX_POIS, 4)}。</p>
      <p><b>再谈生日。</b>23 个人有 C(23, 2) = 253 对，每一对相同的概率为 1/365，所以相同的对数的期望是 253/365 = ${f(M.BDAY_L, 3)}。这些对并不完全独立，但泊松近似给出 P(没有相同) ≈ <i>e</i><sup>−${f(M.BDAY_L, 3)}</sup>，于是 P(有相同) ≈ ${f(M.BDAY_APPROX, 3)}。1.4 中的精确答案是 ${f(M.BDAY_EXACT, 3)}。</p>`,
    cam: { target: [ST.poisson + 0.2, 3.0, 0], az: 0, el: 3, dist: 45 }, lit: 'data', look: {}, scene: 'poisson',
    fig: "小数定律",
  },
  {
    kicker: '3.6', title: "期望与线性性", sub: "平均值，以及为什么求和很容易",
    body: `
      <p class="lede">离散型 X 的<b>期望</b>是它各个取值的平均，每个取值按其概率加权：</p>
      <div class="eq">${tex(String.raw`E(X) = \sum_x x\, P(X = x)`)}</div>
      <p>它是 PMF 的平衡点，也是 X 的许多独立副本的长期平均值。</p>
      <p><b>线性性。</b>对任意随机变量 X 和 Y 以及常数 <i>c</i>，</p>
      <div class="eq">${tex(String.raw`E(X + Y) = E(X) + E(Y), \qquad E(cX) = c\,E(X)`)}</div>
      <p>即使 X 和 Y 相关，这也成立，它是关于期望最有用的事实。</p>
      <p><b>示性变量。</b>示性变量 I<sub>A</sub> 在 A 发生时为 1，否则为 0，所以 E(I<sub>A</sub>) = P(A)。要求某个计数的均值，就把它写成若干示性变量之和，再把它们的概率相加。二项分布是 <i>n</i> 个 Bernoulli(<i>p</i>) 示性变量之和，所以 E(X) = <i>np</i>。超几何分布是 <i>n</i> 个示性变量之和，每次抽取一个，每个为红球的概率是 <i>w</i>/(<i>w</i> + <i>b</i>)；所以它的均值也是一样的。</p>
      <p><b>寄存帽子问题。</b>${M.HATS.n} 个人寄存了帽子，帽子以随机的顺序还回来。设 I<sub><i>j</i></sub> 表示第 <i>j</i> 个人拿到了自己的帽子；P(I<sub><i>j</i></sub> = 1) = 1/${M.HATS.n}。匹配的个数是这 ${M.HATS.n} 个示性变量之和，所以</p>
      <div class="eq">${tex(String.raw`E(\text{matches}) = ${M.HATS.n} \cdot \tfrac{1}{${M.HATS.n}} = 1`)}</div>
      <p>不论有多少人，结果都是这样。这些示性变量是相关的（如果 9 个人都拿对了，第 10 个人也必然拿对），但线性性并不在乎这一点。图中 ${M.HATS.rounds} 轮的平均值是 ${f(M.meanSoFar(M.HATS.rounds - 1), 3)}。</p>
      <p>23 个人中不同生日的个数的期望，对一年中的每一天用一个示性变量来算：365(1 − (364/365)<sup>23</sup>) = ${f(M.DISTINCT, 2)}。</p>`,
    cam: { target: [ST.hats + 0.4, 2.6, 0], az: 0, el: 3, dist: 43 }, lit: 'hatsg', look: {}, scene: 'hats',
    fig: "帽子被还回",
  },
  {
    kicker: '3.7', title: "方差与 LOTUS", sub: "平均而言离均值有多远",
    body: `
      <p class="lede">X 的<b>方差</b>是它到均值 μ = E(X) 的距离平方的期望。它的平方根是<b>标准差</b>，单位与 X 相同。</p>
      <div class="eq">${tex(String.raw`\operatorname{Var}(X) = E\big((X - \mu)^2\big) = E(X^2) - \mu^2`)}</div>
      <p><b>LOTUS</b>（无意识统计学家定律）不用求出 <i>g</i>(X) 的分布，就能求 E(<i>g</i>(X))：把每个 <i>g</i>(<i>x</i>) 按 P(X = <i>x</i>) 加权。</p>
      <div class="eq">${tex(String.raw`E\big(g(X)\big) = \sum_x g(x)\, P(X = x)`)}</div>
      <p><b>一个骰子。</b>μ = 3.5，由 LOTUS，E(X<sup>2</sup>) = (1 + 4 + 9 + 16 + 25 + 36)/6 = 91/6。所以 Var(X) = 91/6 − 3.5<sup>2</sup> = 35/12 ≈ ${f(M.D_VAR, 3)}，σ ≈ ${f(M.D_SD, 3)}。图中每个面上放着一个面积为 (<i>x</i> − 3.5)<sup>2</sup> 的正方形；方差就是它们的平均面积。</p>
      <p><b>法则。</b>Var(<i>a</i>X + <i>b</i>) = <i>a</i><sup>2</sup> Var(X)：平移不改变任何东西，乘以 <i>a</i> 会使距离乘以 |<i>a</i>|。与期望不同，方差只有对<b>独立</b>变量才能相加：Var(X + Y) = Var(X) + Var(Y)。两个骰子之和的方差是 2 × 35/12 = 35/6 ≈ ${f(M.SUM_VAR, 3)}。</p>
      ${tbl(['distribution', 'mean', 'variance'], [['Bern(<i>p</i>)', "<i>p</i>", "<i>p</i>(1 − <i>p</i>)"], ['Bin(<i>n</i>, <i>p</i>)', "<i>np</i>", "<i>np</i>(1 − <i>p</i>)"], ['Geom(<i>p</i>)', "(1 − <i>p</i>)/<i>p</i>", "(1 − <i>p</i>)/<i>p</i><sup>2</sup>"], ['NBin(<i>r</i>, <i>p</i>)', "<i>r</i>(1 − <i>p</i>)/<i>p</i>", "<i>r</i>(1 − <i>p</i>)/<i>p</i><sup>2</sup>"], ['Pois(λ)', 'λ', 'λ']])}
      <p>二项分布的方差是 <i>n</i> 个独立伯努利方差之和。几何分布的方差来自 LOTUS 和对几何级数求导。</p>`,
    cam: { target: [ST.spread - 0.6, 2.8, 0], az: 0, el: 3, dist: 40 }, lit: 'squares', look: {}, scene: 'spread',
    fig: "距离的平方",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
export const PLATES = {
  // dice
  pmf: { text: "两个骰子之和的 PMF：36 种结果中每种点数和出现的次数，除以 36。", facts: () => [['P(X = 7)', f(M.P_SUM_7, 4)], ['P(X = 2)', f(1 / 36, 4)]] },
  rolls: { text: "到目前为止每种点数和的掷骰比例。", facts: s => { const n = M.rollN(M.clk(s, 'dice')), fr = M.freqAt(n); return [['rolls', `${n}`], ["7 的比例", f(fr[5], 3)], ['P(X = 7)', f(M.P_SUM_7, 3)]]; } },
  cdf: { text: "CDF，F(x) = P(X ≤ x)：从 0 升到 1 的阶梯。", facts: () => [4, 7, 10].map(x => [`F(${x})`, f(M.CSUM[x - 2], 4)]) },
  // binom
  binbars: { text: "n = 20、当前 p 下的二项 PMF。", facts: s => { const p = M.binP(M.clk(s, 'binom')); return [['p', f(p, 3)], ['P(X = 10)', f(M.binomPdf(10, 20, p), 4)], ["均值 np", f(20 * p, 2)]]; } },
  binmean: { text: "Bin(n, p) 的均值是 np。", facts: s => { const p = M.binP(M.clk(s, 'binom')); return [['np', f(20 * p, 2)], ["方差 np(1 − p)", f(20 * p * (1 - p), 3)]]; } },
  slider: { text: "p，每次试验成功的概率。", facts: s => [['p', f(M.binP(M.clk(s, 'binom')), 3)]] },
  // hyper
  urn: { text: `${U.w} 个红球和 ${U.b} 个黑球。每次抽取拿出一个，所以后面的抽取依赖于前面的结果。`, facts: s => { const c = M.clk(s, 'hyper'), o = M.ORDERS[M.drawIdx(c)], st = Math.min(M.drawStep(c), U.n); return [['drawn', `${st} of ${U.n}`], ["目前的红球数", `${M.redOf(o.slice(0, st))}`]]; } },
  hpmf: { text: "超几何 PMF：不放回抽取 6 个，其中 k 个是红球。", facts: () => M.HPMF.slice(0, 5).map((p, k) => [`P(X = ${k})`, f(p, 4)]) },
  bpmf: { text: "均值相同的二项分布：同样的抽取，但放回。它更分散。", facts: () => [['mean', f(M.H_MU, 2)], ["方差，二项", f(M.B_VAR, 3)], ["方差，超几何", f(M.H_VAR, 3)]] },
  // nbin
  nbars: { text: "负二项 PMF：p = 0.4 时，第 3 次成功之前的失败次数。", facts: () => M.NPMF.slice(0, 5).map((p, k) => [`P(X = ${k})`, f(p, 4)]) },
  nmean: { text: "均值 r(1 − p)/p：三次等待，每次的几何分布均值为 (1 − p)/p。", facts: () => [['E(X)', f(M.NB_MU, 2)], ['Var(X)', f(M.NB_VAR, 2)]] },
  trials: { text: "一轮试验，直到第三次成功。", facts: s => { const g = M.nbAt(M.clk(s, 'nbin')), t = M.RUNS[g.i]; return [['run', `${g.i + 1}`], ["目前的试验次数", `${g.open}`], ['X', g.done ? `${t.length - NB.r}` : '…']]; } },
  // poisson
  data: { text: "博尔特凯维奇的数据：死亡 0、1、2、3 和 4 人的军团年，逐一显示出来。", facts: s => { const c = M.countsAt(M.kickN(M.clk(s, 'poisson'))); return K.deaths.map(k => [`${k} deaths`, `${c[k]}`]); } },
  expected: { text: "λ = 0.61 的泊松模型预期的 200 个军团年的结果。", facts: () => K.deaths.map(k => [`${k} deaths`, f(M.EXPECT[k], 1)]) },
  grid: { text: "200 个军团年，每个一块方砖。", facts: s => { const n = M.kickN(M.clk(s, 'poisson')); return [['shown', `${n}`], ['deaths', `${M.YEARS.slice(0, n).reduce((a, b) => a + b, 0)}`]]; } },
  // hats
  people: { text: "十个人，每人等着拿回自己的帽子。", facts: () => [['people', `${M.HATS.n}`], ['P(person j matches)', '1/10']] },
  hatsg: { text: "帽子被随机还回。红色：回到了主人手里。", facts: s => { const k = M.roundIdx(M.clk(s, 'hats')); return [['round', `${k + 1}`], ['matches', `${M.matches(M.SHUF[k])}`]]; } },
  average: { text: "到目前为止各轮的平均匹配数。它的期望是 1。", facts: s => { const k = M.roundIdx(M.clk(s, 'hats')); return [['rounds', `${k + 1}`], ['average', f(M.meanSoFar(k), 3)]]; } },
  // spread
  die: { text: "一个均匀的骰子：每个面的概率都是 1/6。", facts: () => [['E(X)', '3.5'], ['E(X²)', '91/6']] },
  dmean: { text: "均值 3.5：不是骰子能显示的值。", facts: () => [['μ', '3.5']] },
  dsd: { text: "均值两侧各一个标准差。", facts: () => [['σ', f(M.D_SD, 4)], ['σ²', f(M.D_VAR, 4)]] },
  squares: { text: "每个面对应一个边长为 |x − 3.5| 的正方形。各按 1/6 加权，它们的平均面积就是方差。", facts: s => { const k = M.faceAt(M.clk(s, 'spread')), x = M.DIE[k]; return [['face', `${x}`], ["(x − μ)²", f((x - 3.5) ** 2, 2)], ['Var(X)', f(M.D_VAR, 4)]]; } },
};
