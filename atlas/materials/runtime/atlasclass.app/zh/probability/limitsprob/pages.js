// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 2) => (x < -1e-12 ? '−' : '') + Math.abs(x).toFixed(n);
const A = M.APX;

export const PAGES = [
  {
    kicker: "第 6 章", title: "不等式与极限定理", sub: "平均值为何趋于稳定，和为何趋于正态",
    body: `
      <p class="lede">掷一个骰子，每个面都等可能：分布是平的。把两个加起来，是一个帐篷形。加五个、十个、三十个，形状就一目了然了。它是钟形曲线，尽管骰子里没有任何东西是钟形的。</p>
      <p>图中画出 <i>n</i> 个骰子之和的精确分布，经平移和缩放使均值为 0、标准差为 1，与红色的标准正态密度放在一起。到 <i>n</i> = 5 时，二者已经很难区分了。</p>
      <p>这就是<b>中心极限定理</b>，也是只要有许多微小的独立部分相加，正态分布就会出现的原因。与它配对的是<b>大数定律</b>：许多独立抽样的平均值会稳定在均值上。</p>
      <p>本章从两个简单的不等式，即马尔可夫不等式和切比雪夫不等式出发，证明这两条定理，它们只用均值或方差就能给概率设界。途中还会遇到矩母函数，它是中心极限定理背后的工具，以及正态近似，它使二项概率能够很快估算出来。</p>`,
    cam: { target: [ST.clt - 0.6, 3.0, 0], az: -6, el: 5, dist: 38 }, lit: 'sumpmf', look: {}, scene: 'clt',
    fig: "骰子之和逐渐变成正态",
  },
  {
    kicker: '6.1', title: "马尔可夫与切比雪夫", sub: "由均值和方差得到的界",
    body: `
      <p class="lede">如果 X 永不为负，且 <i>a</i> &gt; 0，则<b>马尔可夫不等式</b>说</p>
      <div class="eq">${tex(String.raw`P(X \ge a) \le \frac{E(X)}{a}`)}</div>
      <p>原因是：X ≥ <i>a</i> · 1(X ≥ <i>a</i>) 总是成立，两边取期望得 E(X) ≥ <i>a</i> P(X ≥ <i>a</i>)。所以无论分布如何，最多只有 1/5 的人口的收入能超过平均收入的 5 倍。</p>
      <p>这个界很粗略。对于均值为 1 的 X ~ Expo(1)，马尔可夫不等式给出 P(X ≥ 3) ≤ 1/3，而真实值是 e<sup>−3</sup> = ${f(M.P_GE3, 4)}。图中，蓝色曲线 1/<i>a</i> 始终在红色尾部 e<sup>−<i>a</i></sup> 之上，必然如此。</p>
      <p>把马尔可夫不等式用在 (X − μ)² 上，并使用方差：这就是<b>切比雪夫不等式</b>。</p>
      <div class="eq">${tex(String.raw`P(|X - \mu| \ge k\sigma) \le \frac{1}{k^2}`)}</div>
      <p>任何分布中，最多只有 1/4 的概率落在距均值 2 个或更多标准差之外，最多 1/9 落在 3 个或更多标准差之外。对正态分布，距均值 2 个标准差之外的真实比例是 ${f(M.NORM2, 4)}；对 Expo(1)，P(X ≥ 3) = ${f(M.P_GE3, 4)}。对于任何一个具体的分布，切比雪夫不等式都比较宽松，但它对所有分布都成立，这使它在证明中很有用。</p>`,
    cam: { target: [ST.ineq + 0.2, 3.2, 0], az: 0, el: 3, dist: 50 }, lit: 'bound', look: {}, scene: 'ineq',
    fig: "马尔可夫界位于真实尾部之上",
  },
  {
    kicker: '6.2', title: "大数定律", sub: "平均值稳定在均值上",
    body: `
      <p class="lede">设 X<sub>1</sub>, X<sub>2</sub>, … 独立同分布，均值为 μ，方差为 σ²。它们的累积平均值是 X̄<sub><i>n</i></sub> = (X<sub>1</sub> + ⋯ + X<sub><i>n</i></sub>)/<i>n</i>。</p>
      <p>E(X̄<sub><i>n</i></sub>) = μ，并且由于独立项的方差相加，Var(X̄<sub><i>n</i></sub>) = σ²/<i>n</i>。于是切比雪夫不等式给出<b>弱大数定律</b>：对任何 ε &gt; 0，</p>
      <div class="eq">${tex(String.raw`P\big(|\bar X_n - \mu| \ge \varepsilon\big) \le \frac{\sigma^2}{n\varepsilon^2} \to 0`)}</div>
      <p>对骰子，σ² = 35/12。掷 100 次之后，P(|X̄ − 3.5| ≥ 0.5) ≤ ${f(M.CHEB_100, 4)}。<b>强大数定律</b>说得更多：以概率 1，序列 X̄<sub><i>n</i></sub> 收敛到 μ。</p>
      <p>图中显示了五轮，每轮掷 ${M.LLN.n} 次。一开始它们大幅摆动；到最后它们都接近 3.5：${M.PATHS.map(p => f(p[M.LLN.n - 1], 2)).join(', ')}。</p>
      <p>这条定律并没有说连续出现的高点数会在后面被低点数“纠正”。骰子没有记忆。早先的偏多并没有被抵消，只是被后面大量的掷骰冲淡了。认为不是这样，就是<b>赌徒谬误</b>。</p>`,
    cam: { target: [ST.lln + 0.8, 3.6, 0], az: 0, el: 3, dist: 38 }, lit: 'path', look: {}, scene: 'lln',
    fig: "五轮累积平均值",
  },
  {
    kicker: '6.3', title: "矩母函数", sub: "把一个分布装进一个函数",
    body: `
      <p class="lede">X 的<b>矩母函数</b>（MGF）是 <i>M</i>(<i>t</i>) = E(e<sup><i>tX</i></sup>)，前提是它在 0 附近的某个区间内对 <i>t</i> 为有限值。</p>
      <p>把 e<sup><i>tX</i></sup> 展开成幂级数并取期望：各项系数就是各阶矩。</p>
      <div class="eq">${tex(String.raw`M(t) = \sum_{n=0}^{\infty} E(X^n)\,\frac{t^n}{n!}, \qquad M^{(n)}(0) = E(X^n)`)}</div>
      <p>对 X ~ Expo(1)，当 <i>t</i> &lt; 1 时，<i>M</i>(<i>t</i>) = ∫ e<sup><i>tx</i></sup> e<sup>−<i>x</i></sup> <i>dx</i> = 1/(1 − <i>t</i>)。它就是几何级数 1 + <i>t</i> + <i>t</i>² + ⋯，所以 E(X<sup><i>n</i></sup>) = <i>n</i>!。图中，红色切线沿曲线滑动；在 <i>t</i> = 0 处它的斜率是 E(X) = 1。蓝色曲线是 N(0, 1) 的 MGF，即 e<sup><i>t</i>²/2</sup>，它在 0 处是平的，因为均值为 0。</p>
      <p>有两个事实使 MGF 很有威力。如果 X 和 Y 独立，则 X + Y 的 MGF 是乘积 <i>M</i><sub>X</sub>(<i>t</i>) <i>M</i><sub>Y</sub>(<i>t</i>)。而且 MGF 决定分布：在 0 附近 MGF 相同的两个变量，分布相同。</p>
      <p>合在一起，它们解决了求和问题。N(μ<sub>1</sub>, σ<sub>1</sub>²) 的 MGF 是 e<sup>μ<sub>1</sub><i>t</i> + σ<sub>1</sub>²<i>t</i>²/2</sup>；把两个这样的函数相乘，指数相加，所以独立正态变量之和是正态的。中心极限定理也是用同样的方法证明的：标准化之和的 MGF 趋向 e<sup><i>t</i>²/2</sup>。</p>`,
    cam: { target: [ST.mgf + 1.2, 3.6, 0], az: 0, el: 3, dist: 40 }, lit: 'tangent', look: {}, scene: 'mgf',
    fig: "Expo(1) 的 MGF",
  },
  {
    kicker: '6.4', title: "中心极限定理", sub: "许多部分之和近似正态",
    body: `
      <p class="lede">设 X<sub>1</sub>, X<sub>2</sub>, … 独立同分布，均值为 μ，方差 σ² 有限。<b>中心极限定理</b>说，标准化之和趋近于标准正态分布：</p>
      <div class="eq">${tex(String.raw`\frac{X_1 + \cdots + X_n - n\mu}{\sigma\sqrt n} \;\to\; N(0, 1) \quad \text{in distribution}`)}</div>
      <p>等价地，当 <i>n</i> 很大时，和 S<sub><i>n</i></sub> 近似服从 N(<i>n</i>μ, <i>n</i>σ²)，均值 X̄<sub><i>n</i></sub> 近似服从 N(μ, σ²/<i>n</i>)。原分布的形状无关紧要，只有它的均值和方差起作用。</p>
      <p>图中让 <i>n</i> 依次取 ${M.CLT.ns.join(', ')} 个骰子。每根柱子是 P(S<sub><i>n</i></sub> = <i>s</i>)，由卷积精确算出，并在标准化的刻度上画成密度。</p>
      <p><b>例子。</b>掷 30 个骰子。和的均值为 105，标准差为 √(30 × 35/12) = ${f(Math.sqrt(30 * M.D_VAR), 2)}。由中心极限定理，P(S ≤ 100) ≈ Φ((100.5 − 105)/${f(Math.sqrt(30 * M.D_VAR), 2)}) = ${f(M.P30_CLT, 4)}；精确答案是 ${f(M.P30_EXACT, 4)}。</p>
      <p>这个定理需要方差有限。柯西分布没有方差，它的平均值永远不会稳定下来：<i>n</i> 个柯西抽样的平均值仍然是柯西分布，与单个抽样一样分散。</p>`,
    cam: { target: [ST.clt - 0.6, 3.0, 0], az: 0, el: 3, dist: 36 }, lit: 'phi', look: {}, scene: 'clt',
    fig: "n 个骰子之和与正态曲线",
  },
  {
    kicker: '6.5', title: "正态近似", sub: "快速求二项概率",
    body: `
      <p class="lede">Bin(<i>n</i>, <i>p</i>) 是 <i>n</i> 个独立 Bernoulli(<i>p</i>) 之和，所以由中心极限定理，当 <i>n</i> 很大时它接近 N(<i>np</i>, <i>np</i>(1 − <i>p</i>))。常用的经验法则要求 <i>np</i> 和 <i>n</i>(1 − <i>p</i>) 都至少为 10。</p>
      <p>把一枚均匀硬币抛 ${A.n} 次。X ~ Bin(${A.n}, 1/2)，均值为 ${M.A_MU}，标准差为 ${M.A_SD}。P(X ≥ ${A.cut}) 是多少？</p>
      <p>X 的每个取值 <i>k</i> 是一根从 <i>k</i> − ½ 到 <i>k</i> + ½ 的柱子。为了与从 ${A.cut} 起的柱子吻合，正态曲线下的面积应从 ${A.cut - 0.5} 开始：这就是<b>连续性校正</b>。</p>
      <div class="eq">${tex(String.raw`P(X \ge ${A.cut}) \approx P\!\left(Z \ge \frac{${A.cut - 0.5} - ${M.A_MU}}{${M.A_SD}}\right) = 1 - \Phi(${(A.cut - 0.5 - M.A_MU) / M.A_SD}) = ${f(M.P60.cc, 4)}`)}</div>
      <p>精确的二项和是 ${f(M.P60.exact, 4)}。如果不做校正，P(Z ≥ ${(A.cut - M.A_MU) / M.A_SD}) = ${f(M.P60.raw, 4)}，明显偏小。图中把截断点从 ${A.lo} 移到 ${A.hi}，并对三者作比较。</p>
      <p>当 <i>p</i> 很小、<i>n</i> 很大，且 <i>np</i> 适中时，第 3 章的泊松近似比正态近似更好。</p>`,
    cam: { target: [ST.approx - 0.6, 3.4, 0], az: 0, el: 3, dist: 40 }, lit: 'narea', look: {}, scene: 'approx',
    fig: "Bin(100, ½) 与正态曲线",
  },
];

export const PLATES = {
  // 6.1
  edens: { text: "Expo(1) 的密度 e^(−x)：非负，均值为 1。", facts: () => [['E(X)', '1'], ['SD(X)', '1']] },
  etail: { text: "真实尾部 P(X ≥ a) = e^(−a)。", facts: s => { const a = M.aAt(M.clk(s, 'ineq')); return [['a', f(a, 2)], ['P(X ≥ a)', f(M.tailE(a), 4)]]; } },
  bound: { text: "马尔可夫界 E(X)/a = 1/a：对每个均值为 1 的非负 X 都成立。", facts: s => { const a = M.aAt(M.clk(s, 'ineq')); return [['a', f(a, 2)], ['bound', f(M.markov(a), 4)], ['true', f(M.tailE(a), 4)]]; } },
  truth: { text: "Expo(1) 的真实尾部 e^(−a)，用来比较。", facts: () => [['P(X ≥ 3)', f(M.P_GE3, 4)], ["a = 3 处的马尔可夫界", f(M.MARKOV3, 4)]] },
  // 6.2
  path: { text: "一列掷骰子结果的累积平均值。", facts: s => { const n = M.llnN(M.clk(s, 'lln')); return [['n', `${n}`], ["目前的平均值", f(M.PATHS[0][n - 1], 3)]]; } },
  paths: { text: "另外四轮独立的试验。", facts: s => { const n = M.llnN(M.clk(s, 'lln')); return M.PATHS.slice(1).map((p, i) => [`run ${i + 2}`, f(p[n - 1], 3)]); } },
  mu: { text: "一次掷骰的均值 3.5。", facts: () => [['μ', '3.5'], ['σ²', '35/12']] },
  // 6.3
  mgfe: { text: "Expo(1) 的 MGF：t < 1 时为 1/(1 − t)。越过 t = 1 后为无穷大。", facts: () => [['M(0)', '1'], ['M(0.5)', '2'], ['E(Xⁿ)', 'n!']] },
  mgfn: { text: "N(0, 1) 的 MGF：e^(t²/2)。", facts: () => [['E(Z)', '0'], ['E(Z²)', '1']] },
  tangent: { text: "M 在 t 处的切线。它在 t = 0 处的斜率就是均值。", facts: s => { const t = M.tAt(M.clk(s, 'mgf')); return [['t', f(t, 2)], ['M(t)', f(M.mgfE(t), 3)], ['M′(t)', f(M.dmgfE(t), 3)]]; } },
  // 6.4
  sumpmf: { text: "n 个骰子之和的精确 PMF，经标准化：每根柱子的面积为 P(Sₙ = s)。", facts: s => { const n = M.nAt(M.clk(s, 'clt')); return [['n', `${n}`], ['mean', f(3.5 * n, 1)], ['SD', f(Math.sqrt(M.D_VAR * n), 3)]]; } },
  phi: { text: "标准正态密度。", facts: () => [['φ(0)', f(M.normPdf(0), 4)]] },
  // 6.5
  binbars: { text: "截断点之下的 Bin(100, 1/2) 的 PMF。", facts: () => [['mean', `${M.A_MU}`], ['SD', `${M.A_SD}`]] },
  binTail: { text: "截断点及其之后的柱子。它们的和就是精确的 P(X ≥ cut)。", facts: s => { const c = M.cutAt(M.clk(s, 'approx')); return [['cut', `${c}`], ['exact', f(M.exactGE(c), 4)]]; } },
  ncurve: { text: "均值为 50、标准差为 5 的正态密度。", facts: () => [['μ', `${M.A_MU}`], ['σ', `${M.A_SD}`]] },
  narea: { text: "从 cut − ½ 起的正态曲线下面积：经连续性校正的估计值。", facts: s => { const c = M.cutAt(M.clk(s, 'approx')); return [['cut', `${c}`], ['corrected', f(M.ccGE(c), 4)], ['uncorrected', f(M.rawGE(c), 4)], ['exact', f(M.exactGE(c), 4)]]; } },
};
