// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 2) => (x < -1e-12 ? '−' : '') + Math.abs(x).toFixed(n);
const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const HT = M.HT;

export const PAGES = [
  {
    kicker: "第 5 章", title: "联合分布", sub: "同时研究两个变量",
    body: `
      <p class="lede">1888 年，弗朗西斯·高尔顿测量前臂和身高，用一个数来描述两个测量值一起变化的紧密程度。他把它称为“co-relation”；我们称之为<b>相关系数</b>。</p>
      <p>图中每个红点是一对 (X, Y) 的一次抽取。X 和 Y 各自都是标准正态；变化的是它们之间联系的方式。ρ = 0.9 时，点云是一条紧密向上的条带；0 时是圆形的；−0.9 时则向下倾斜。</p>
      <p>一次只看一个变量，无法区分这些情形：在每一帧里，单独的 X 和单独的 Y 的分布都是一样的。不同的是它们的<b>联合分布</b>。</p>
      <p>本章用联合分布、边缘分布和条件分布来描述一对随机变量，用协方差和相关系数衡量它们如何一起变化，用卷积把它们相加，并通过先对其中一个取条件来计算均值和方差。</p>`,
    cam: { target: [ST.cloud + 0.4, 3.4, 0], az: -8, el: 6, dist: 40 }, lit: 'points', look: {}, scene: 'cloud',
    fig: "相关系数，从 −0.9 到 0.9",
  },
  {
    kicker: '5.1', title: "联合分布与边缘分布", sub: "每一对取值的表",
    body: `
      <p class="lede">两个离散型随机变量的<b>联合 PMF</b> 是 <i>p</i>(<i>x</i>, <i>y</i>) = P(X = <i>x</i>, Y = <i>y</i>)，对每一对取值而言。它不会取负值，并且在所有取值对上的和为 1。</p>
      <p>掷两个骰子。设 L 为较小的数，H 为较大的数。像 (3, 3) 这样 L = H 的数对来自一种结果，所以它的概率是 1/36。像 (2, 5) 这样 L &lt; H 的数对来自两种结果，(2, 5) 和 (5, 2)，所以是 2/36。L &gt; H 的数对不可能出现。图中在这张表的每个格子上立着一根柱子。</p>
      <p>一个变量的<b>边缘</b> PMF，是把联合 PMF 对另一个变量求和得到的：</p>
      <div class="eq">${tex(String.raw`P(H = j) = \sum_i P(L = i, H = j) = \frac{2j - 1}{36}, \qquad P(L = i) = \frac{13 - 2i}{36}`)}</div>
      <p>沿每一列向下相加，得到后方的蓝色柱；沿每一行相加，得到侧面的蓝色柱。较大的骰子偏高：E(H) = 161/36 = ${f(M.EH, 3)}；较小的偏低，E(L) = 91/36 = ${f(M.EL, 3)}。它们之和为 7，因为 L + H 就是两个骰子的点数和。</p>
      <p>对于连续型 X 和 Y，联合 PDF <i>f</i>(<i>x</i>, <i>y</i>) 把概率表示为曲面下的体积，边缘 PDF 则把另一个变量积分掉：<i>f</i><sub>X</sub>(<i>x</i>) = ∫ <i>f</i>(<i>x</i>, <i>y</i>) <i>dy</i>。</p>`,
    cam: { target: [ST.grid + 2.4, 1.6, 0.4], az: -12, el: 26, dist: 44 }, lit: 'margH', look: {}, scene: 'grid',
    fig: "两个骰子中较小者与较大者",
  },
  {
    kicker: '5.2', title: "条件分布与独立性", sub: "一个变量，在已知另一个变量的条件下",
    body: `
      <p class="lede">固定一个变量的值，再看另一个变量。在 L = <i>i</i> 的条件下 H 的<b>条件 PMF</b> 是联合表的一个切片，经重新缩放使其和为 1：</p>
      <div class="eq">${tex(String.raw`P(H = j \mid L = i) = \frac{P(L = i, H = j)}{P(L = i)}`)}</div>
      <p>图中的红色切片依次走过 L = 1 到 6，右边的面板显示它除以 P(L = <i>i</i>) 之后的结果。已知 L = 2 时，H 取 2 的概率是 1/9，取 3 到 6 的每个值的概率是 2/9，所以 E(H | L = 2) = ${f(M.E_H_GIVEN_L[1], 3)}。已知 L = 6 时，H 必定是 6。</p>
      <p>如果对每一对取值，联合 PMF 都等于边缘分布的乘积，则 X 和 Y <b>独立</b>：</p>
      <div class="eq">${tex(String.raw`P(X = x, Y = y) = P(X = x)\,P(Y = y)`)}</div>
      <p>等价地说，在 X 已知的条件下，Y 的每个条件分布都与 Y 的边缘分布相同：得知 X 并不告诉你关于 Y 的任何信息。L 和 H 不满足这一点。P(L = 6, H = 1) = 0，但 P(L = 6) P(H = 1) = (1/36)(1/36) 不是 0。两个骰子本身是独立的；它们的较小者和较大者却不是。</p>
      <p>要检验独立性，只要有一对取值不满足乘积法则，就足以排除独立。要证明独立，这条法则必须处处成立，或者能从变量的产生方式推出，例如它们来自不同的骰子或不同的人。</p>`,
    cam: { target: [ST.grid + 3.4, 1.8, 0.4], az: -8, el: 22, dist: 42 }, lit: 'slice', look: {}, scene: 'grid',
    fig: "联合 PMF 的一个切片，重新缩放",
  },
  {
    kicker: '5.3', title: "协方差与相关系数", sub: "两个变量如何一起变化",
    body: `
      <p class="lede">X 和 Y 的<b>协方差</b>衡量它们是否倾向于同时高于各自的均值：</p>
      <div class="eq">${tex(String.raw`\operatorname{Cov}(X, Y) = E\big[(X - EX)(Y - EY)\big] = E(XY) - E(X)E(Y)`)}</div>
      <p>它的大小取决于单位，所以要把它标准化为<b>相关系数</b>，Corr(X, Y) = Cov(X, Y)/(SD(X) SD(Y))，它总在 −1 和 1 之间。只有当 Y 是 X 的精确线性函数时，它才是 ±1。</p>
      <p>对于两个骰子中较小者与较大者，L·H 是两个骰子点数的乘积，所以 E(LH) = 3.5² = ${f(M.ELH, 2)}。于是 Cov(L, H) = ${f(M.ELH, 2)} − ${f(M.EL, 4)} × ${f(M.EH, 4)} = ${f(M.COV_LH, 4)}，再由 Var(L) = Var(H) = ${f(M.VL, 4)}，得 Corr(L, H) = 35/73 = ${f(M.CORR_LH, 3)}。</p>
      <p>求和的方差需要用到协方差：</p>
      <div class="eq">${tex(String.raw`\operatorname{Var}(X + Y) = \operatorname{Var}(X) + \operatorname{Var}(Y) + 2\operatorname{Cov}(X, Y)`)}</div>
      <p>对图中的标准正态对来说，它是 2 + 2ρ，即右边的那条线。两个兄弟姐妹的身高，标准差各为 ${HT.sx} 英寸，相关系数为 ${HT.r}（假设的数字），则 Var(X + Y) = ${M.VAR_SUM_HT}，Var(X − Y) = ${M.VAR_DIFF_HT}：差的波动更小，因为他们是一起变化的。</p>
      <p>独立变量的协方差为 0，但反过来不成立。如果 Z ~ N(0, 1)，则 Cov(Z, Z²) = E(Z³) = 0，然而 Z² 是 Z 的函数。</p>`,
    cam: { target: [ST.cloud + 0.8, 3.2, 0], az: 0, el: 3, dist: 40 }, lit: 'varsum', look: {}, scene: 'cloud',
    fig: "点云，以及和的方差",
  },
  {
    kicker: '5.4', title: "和与卷积", sub: "X + Y 的分布",
    body: `
      <p class="lede">如果 X 和 Y 独立，它们的和 T = X + Y 的分布是一个<b>卷积</b>：对把 <i>t</i> 拆成 <i>x</i> + (<i>t</i> − <i>x</i>) 的每种方式，把两个概率相乘，再全部相加。</p>
      <div class="eq">${tex(String.raw`P(T = t) = \sum_x P(X = x)\,P(Y = t - x), \qquad f_T(t) = \int f_X(x)\,f_Y(t - x)\,dx`)}</div>
      <p>取两个独立的 Unif(0, 1)。点对 (U<sub>1</sub>, U<sub>2</sub>) 均匀地分布在单位正方形中，所以 P(T ≤ <i>t</i>) 就是正方形中直线 <i>u</i><sub>1</sub> + <i>u</i><sub>2</sub> = <i>t</i> 下方的面积。当 <i>t</i> ≤ 1 时，它是面积为 <i>t</i>²/2 的三角形；当 <i>t</i> ≥ 1 时，它是除去一个角之外的全部，面积为 1 − (2 − <i>t</i>)²/2。</p>
      <p>它的导数是<b>三角形</b>密度，在 1 处上升到峰值。两个平坦的密度相加，得到一个帐篷形。P(T ≤ 0.5) = ${f(M.P_T_LE_HALF, 3)}，P(T ≤ 1.5) = ${f(M.P_T_LE_1_5, 3)}。图中，直线扫过正方形，它下方的红色点对计入右边的面积。</p>
      <p>有些分布族对独立成员的相加是封闭的：Pois(λ) + Pois(μ) 是 Pois(λ + μ)，Bin(<i>n</i>, <i>p</i>) + Bin(<i>m</i>, <i>p</i>) 是 Bin(<i>n</i> + <i>m</i>, <i>p</i>)，而 N(μ<sub>1</sub>, σ<sub>1</sub>²) + N(μ<sub>2</sub>, σ<sub>2</sub>²) 是 N(μ<sub>1</sub> + μ<sub>2</sub>, σ<sub>1</sub>² + σ<sub>2</sub>²)。再加上第三个均匀分布，帐篷就变成三段二次曲线圆润地连接起来；继续相加，形状就趋向正态（第 6 章）。</p>`,
    cam: { target: [ST.conv - 0.3, 3.2, 0], az: 0, el: 3, dist: 46 }, lit: 'tarea', look: {}, scene: 'conv',
    fig: "两个均匀分布相加成三角形",
  },
  {
    kicker: '5.5', title: "条件期望", sub: "亚当定律与夏娃定律",
    body: `
      <p class="lede">E(Y | X) 是已知 X 之后 Y 的平均值。它本身是一个随机变量，是 X 的函数。对 X 再取平均，就回到总的均值：这是<b>亚当定律</b>，E(Y) = E(E(Y | X))。</p>
      <p>掷一个骰子得到 X，再抛 X 枚均匀硬币。设 Y 为正面的个数。已知 X = <i>x</i> 时，Y 服从 Bin(<i>x</i>, 1/2)，所以 E(Y | X) = X/2，即图中的红色标记。于是</p>
      <div class="eq">${tex(String.raw`E(Y) = E\!\left(\frac{X}{2}\right) = \frac{3.5}{2} = ${f(M.E_Y, 2)}`)}</div>
      <p>方差分成两部分，这是<b>夏娃定律</b>：X 的每个取值内部的平均离散程度，加上各取值的均值之间的离散程度。</p>
      <div class="eq">${tex(String.raw`\begin{aligned} \operatorname{Var}(Y) &= E\big(\operatorname{Var}(Y \mid X)\big) + \operatorname{Var}\big(E(Y \mid X)\big) \\ &= E\!\left(\frac{X}{4}\right) + \operatorname{Var}\!\left(\frac{X}{2}\right) = ${f(M.E_VAR, 3)} + ${f(M.VAR_E, 3)} = ${f(M.VAR_Y, 3)} \end{aligned}`)}</div>
      <p>Var(Y | X) = X/4 是二项方差 <i>np</i>(1 − <i>p</i>)，而 Var(X/2) = (35/12)/4。蓝点是到目前为止的试验，蓝线是它们的平均值，逐渐稳定到 ${f(M.E_Y, 2)} 这条虚线的水平。</p>
      <p>用全概率公式求出 Y 的 PMF，会得到同样的答案，但要做七个、每个六项的求和。以你最想知道的事为条件，往往是求均值最短的路。</p>`,
    cam: { target: [ST.adam - 1.2, 3.8, 0], az: 0, el: 3, dist: 38 }, lit: 'condmean', look: {}, scene: 'adam',
    fig: "先掷一个骰子，再抛相应个数的硬币",
  },
];

export const PLATES = {
  // 5.1, 5.2
  floor: { text: "两个骰子的 36 种等可能结果，按较小数和较大数分组。", facts: () => [["L = H 的格子", '6'], ["L < H 的格子", '15']] },
  joint: { text: "L 和 H 的联合 PMF。柱子之和为 1。", facts: () => [['P(L = H = 3)', '1/36'], ['P(L = 2, H = 5)', '2/36'], ['P(L = 5, H = 2)', '0']] },
  slice: { text: "联合 PMF 的一行：L = i 的数对。", facts: s => { const i = M.sliceOf(M.clk(s, 'grid')) + 1; return [['L', `${i}`], ['P(L = i)', `${13 - 2 * i}/36`]]; } },
  margH: { text: "H（较大的骰子）的边缘 PMF：每一列相加。", facts: () => [['P(H = 6)', '11/36'], ['P(H = 1)', '1/36'], ['E(H)', f(M.EH, 4)]] },
  margL: { text: "L（较小的骰子）的边缘 PMF：每一行相加。", facts: () => [['P(L = 1)', '11/36'], ['P(L = 6)', '1/36'], ['E(L)', f(M.EL, 4)]] },
  cond: { text: "已知 L = i 时 H 的条件 PMF：切片除以 P(L = i)。它的和为 1。", facts: s => { const i = M.sliceOf(M.clk(s, 'grid')) + 1; return [['L', `${i}`], ['P(H = i | L = i)', f(M.condH(i)[i - 1], 3)], ['E(H | L = i)', f(M.E_H_GIVEN_L[i - 1], 3)]]; } },
  // 5.3
  points: { text: "标准二元正态对的抽样：X = Z₁，Y = ρZ₁ + √(1 − ρ²) Z₂。", facts: s => { const r = M.rhoAt(M.clk(s, 'cloud')); return [['ρ', f(r, 2)], ["样本 r", f(M.corrOf(r), 3)]]; } },
  rhoLine: { text: "直线 y = ρx。对这对变量，E(Y | X = x) = ρx：这是一条回归线。", facts: s => [['slope', f(M.rhoAt(M.clk(s, 'cloud')), 2)]] },
  varsum: { text: "Var(X + Y) = 1 + 1 + 2ρ。正相关增加方差；负相关则减少方差。", facts: s => { const r = M.rhoAt(M.clk(s, 'cloud')); return [['ρ', f(r, 2)], ['Var(X + Y)', f(2 + 2 * r, 2)], ['Var(X − Y)', f(2 - 2 * r, 2)]]; } },
  // 5.4
  pairs: { text: "400 对独立的 Unif(0, 1)：若 U₁ + U₂ ≤ t 则为红色。", facts: s => { const t = M.tAt(M.clk(s, 'conv')); return [['t', f(t, 2)], ["直线下方的比例", f(M.belowShare(t), 3)]]; } },
  tline: { text: "直线 u₁ + u₂ = t。正方形中它下方的面积就是 P(T ≤ t)。", facts: s => { const t = M.tAt(M.clk(s, 'conv')); return [['t', f(t, 2)], ["下方的面积", f(M.triCdf(t), 3)]]; } },
  tri: { text: "T = U₁ + U₂ 的密度：t ≤ 1 时为 t，之后为 2 − t。", facts: () => [['peak', "f(1) = 1"], ['E(T)', '1'], ['Var(T)', '1/6']] },
  tarea: { text: "三角形在 t 之前的面积：P(T ≤ t)。", facts: s => { const t = M.tAt(M.clk(s, 'conv')); return [['t', f(t, 2)], ['P(T ≤ t)', f(M.triCdf(t), 4)]]; } },
  // 5.5
  trials: { text: "每次试验：掷骰子，抛相应个数的硬币，数正面的个数。", facts: s => { const k = M.trialAt(M.clk(s, 'adam')); return [['trials', `${k}`], ["Y 的平均值", f(M.meanY(k), 3)]]; } },
  condmean: { text: "已知 X = x 时，Y 服从 Bin(x, 1/2)，均值为 x/2。", facts: () => [['E(Y | X = 1)', '0.5'], ['E(Y | X = 6)', '3'], ['Var(Y | X = x)', 'x/4']] },
  mean: { text: "由亚当定律，E(Y) = E(X/2) = 1.75。", facts: () => [['E(Y)', f(M.E_Y, 2)], ['Var(Y)', f(M.VAR_Y, 4)]] },
  avg: { text: "到目前为止各次试验中正面的平均个数。", facts: s => { const k = M.trialAt(M.clk(s, 'adam')); return [['trials', `${k}`], ['average', f(M.meanY(k), 3)]]; } },
  coins: { text: "这次试验：骰子，以及相应个数的硬币。红色硬币是正面朝上。", facts: s => { const t = M.TRIALS[M.trialAt(M.clk(s, 'adam')) - 1]; return [['X', `${t.x}`], ['Y', `${t.y}`]]; } },
};
