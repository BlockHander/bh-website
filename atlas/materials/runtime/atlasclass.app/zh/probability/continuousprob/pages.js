// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 2) => (x < -1e-12 ? '−' : '') + Math.abs(x).toFixed(n);
const B = M.BUS, IQ = M.IQ, PP = M.PP;

export const PAGES = [
  {
    kicker: "第 4 章", title: "连续型随机变量", sub: "密度、面积与变量替换",
    body: `
      <p class="lede">1733 年，棣莫弗发现，试验次数很多时，二项分布接近一条光滑的钟形曲线。后来高斯用同一条曲线描述天文测量中的误差，它就成为<b>正态分布</b>。</p>
      <p>连续型随机变量可以取区间内的任何值：身高、等待时间、误差。任何一个确切值的概率都是 0，所以要用<b>密度</b>来描述它，而概率就是密度曲线下的<b>面积</b>。</p>
      <p>图中是标准正态密度。红色区域是距均值 1、2 和 3 个标准差以内的面积：分别占整体的 ${f(100 * M.WITHIN[0], 1)}%、${f(100 * M.WITHIN[1], 1)}% 和 ${f(100 * M.WITHIN[2], 1)}%。</p>
      <p>本章依次讲 PDF 与 CDF、用积分求期望、均匀分布及其为何能生成任何其他分布、指数分布及其无记忆性、正态分布、随机变量的函数，以及把指数分布与泊松计数联系起来的泊松过程。</p>`,
    cam: { target: [ST.normal - 1.0, 2.8, 0], az: -6, el: 5, dist: 40 }, lit: 'band', look: {}, scene: 'normal',
    fig: "钟形曲线",
  },
  {
    kicker: '4.1', title: "PDF 与 CDF", sub: "概率是曲线下的面积",
    body: `
      <p class="lede">如果随机变量 X 有一个<b>概率密度函数</b>（PDF）<i>f</i>，即满足 <i>f</i>(<i>x</i>) ≥ 0 且总面积为 1 的函数，使得</p>
      <div class="eq">${tex(String.raw`P(a < X < b) = \int_a^b f(x)\,dx`)}</div>
      <p>则称 X 是<b>连续型</b>的。密度不是概率。它可以大于 1；只有它下面的面积才是概率。任何一个点的面积都是 0，所以 P(X = <i>a</i>) = 0，用 &lt; 和 ≤ 得到相同的答案。</p>
      <p>取 [0, 2] 上的 <i>f</i>(<i>x</i>) = ¾ <i>x</i>(2 − <i>x</i>)。它的面积是 ¾ (4 − 8/3) = 1。<b>CDF</b> F(<i>x</i>) = P(X ≤ <i>x</i>) 是从左端到 <i>x</i> 的面积：</p>
      <div class="eq">${tex(String.raw`F(x) = \int_0^x \tfrac34 t(2-t)\,dt = \frac{3x^2 - x^3}{4}, \qquad 0 \le x \le 2`)}</div>
      <p>图中，红色面积扫过 PDF，右边的圆点沿着 CDF 爬升到同一个数。反过来，PDF 就是 CDF 的斜率：<i>f</i> = F′。因此 P(${M.A1} &lt; X &lt; ${M.B1}) = F(${M.B1}) − F(${M.A1}) = ${f(M.P_AB, 4)}。</p>
      <p>期望是把求和换成积分，LOTUS 也是同样的做法：</p>
      <div class="eq">${tex(String.raw`\begin{aligned} E(X) &= \int x f(x)\,dx = ${M.E1} \\ E(X^2) &= \int x^2 f(x)\,dx = ${f(M.EX2_1, 1)} \\ \operatorname{Var}(X) &= E(X^2) - (EX)^2 = ${f(M.VAR1, 1)} \end{aligned}`)}</div>`,
    cam: { target: [ST.pdf - 0.4, 3.0, 0], az: 0, el: 3, dist: 46 }, lit: 'area', look: {}, scene: 'pdf',
    fig: "PDF 下的面积，CDF 上的高度",
  },
  {
    kicker: '4.2', title: "均匀分布与万能性", sub: "一个均匀分布就能生成任何分布",
    body: `
      <p class="lede">如果 X 的密度是平的，即在区间上 <i>f</i>(<i>x</i>) = 1/(<i>b</i> − <i>a</i>)，则称 X 在 (<i>a</i>, <i>b</i>) 上<b>均匀分布</b>。概率与长度成正比。它的均值是中点 (<i>a</i> + <i>b</i>)/2，方差是 (<i>b</i> − <i>a</i>)²/12。</p>
      <p>(0, 1) 上的均匀分布是其他一切分布的原料。<b>均匀分布的万能性：</b>如果 F 是连续、递增的 CDF，且 U ~ Unif(0, 1)，则</p>
      <div class="eq">${tex(String.raw`X = F^{-1}(U) \ \text{has CDF } F, \qquad \text{because } P(F^{-1}(U) \le x) = P(U \le F(x)) = F(x)`)}</div>
      <p>反过来也成立：如果 X 的 CDF 是 F，则 F(X) 服从 Unif(0, 1)。</p>
      <p>图中用 CDF 为 F(<i>x</i>) = 1 − e<sup>−<i>x</i></sup> 的指数分布演示这一点。解 <i>u</i> = 1 − e<sup>−<i>x</i></sup> 得 <i>x</i> = −ln(1 − <i>u</i>)。每个红球从左边的均匀高度 <i>u</i> 出发，横向跑到曲线上，再落到下面的 <i>x</i> 处。${M.UNI.n} 个均匀抽样堆成的直方图，形状像 e<sup>−<i>x</i></sup>。</p>
      <p>计算机就是这样模拟的：随机数生成器给出均匀分布的数，再用反函数 CDF 把它们变成任何其他分布。Expo(1) 的中位数是 F<sup>−1</sup>(0.5) = ln 2 = ${f(M.MEDIAN_E, 3)}。</p>`,
    cam: { target: [ST.universal - 1.9, 1.0, 0], az: 0, el: 3, dist: 42 }, lit: 'udraws', look: {}, scene: 'universal',
    fig: "均匀高度经反函数 CDF 变换",
  },
  {
    kicker: '4.3', title: "指数分布", sub: "没有记忆的等待时间",
    body: `
      <p class="lede">X ~ Expo(λ) 的密度在 <i>x</i> &gt; 0 时为 λe<sup>−λ<i>x</i></sup>，所以 P(X &gt; <i>x</i>) = e<sup>−λ<i>x</i></sup>。它的均值是 1/λ，方差是 1/λ²。它用来描述等待时间：一通电话、一次衰变、一次故障。</p>
      <p>设某路公交车的等待时间服从指数分布，均值为 ${B.mean} 分钟，即 λ = 1/${B.mean}。等待超过 ${B.s} 分钟的概率是 e<sup>−1</sup> = ${f(M.P_GT10, 4)}，中位等待时间是 ${B.mean} ln 2 = ${f(B.mean * M.MEDIAN_E, 2)} 分钟，比均值短。</p>
      <p>现在假设你已经等了 ${B.s} 分钟。指数分布具有<b>无记忆性</b>：</p>
      <div class="eq">${tex(String.raw`P(X > ${B.s + B.t} \mid X > ${B.s}) = \frac{e^{-${B.s + B.t}/${B.mean}}}{e^{-${B.s}/${B.mean}}} = e^{-${B.t}/${B.mean}} = P(X > ${B.t}) = ${f(M.P_GT15_GIVEN_10, 4)}`)}</div>
      <p>已经等过的时间不起任何作用。图形说明了原因：取密度在 ${B.s} 之后的红色尾部，向回平移 ${B.s} 分钟，再拉伸 1/P(X &gt; ${B.s}) = e 倍。它恰好与整条曲线重合。在已经等待的条件下，剩下的等待时间是一个全新的 Expo(1/${B.mean})。</p>
      <p>指数分布是唯一具有这一性质的连续分布。灯泡和人的寿命没有无记忆性（它们会老化），但距离下一次放射性衰变的时间有。</p>`,
    cam: { target: [ST.expo - 0.2, 3.2, 0], az: 0, el: 3, dist: 43 }, lit: 'tail', look: {}, scene: 'expo',
    fig: "尾部又变回整条曲线",
  },
  {
    kicker: '4.4', title: "正态分布", sub: "钟形曲线与 68–95–99.7 法则",
    body: `
      <p class="lede"><b>标准正态分布</b> Z ~ N(0, 1) 的密度是 φ(<i>z</i>) = e<sup>−<i>z</i>²/2</sup>/√(2π)。它的 CDF Φ 不能用初等函数写出公式，只能查表或计算。</p>
      <p>均值为 μ、标准差为 σ 的正态分布是 X = μ + σZ，记作 N(μ, σ²)。要求概率，就要<b>标准化</b>：减去均值，再除以 σ。</p>
      <div class="eq">${tex(String.raw`P(X \le x) = \Phi\!\left(\frac{x - \mu}{\sigma}\right)`)}</div>
      <p>智商分数按 N(${IQ.mu}, ${IQ.sd}²) 标定。超过 ${IQ.cut} 的分数高出均值 <i>z</i> = (${IQ.cut} − ${IQ.mu})/${IQ.sd} = ${(IQ.cut - IQ.mu) / IQ.sd} 个标准差，所以 P(X &gt; ${IQ.cut}) = 1 − Φ(2) = ${f(M.P_IQ, 4)}：约每 ${Math.round(1 / M.P_IQ)} 人中有 1 人。</p>
      <p>图中的区域依次扩展到 ±1σ、±2σ 和 ±3σ：${f(100 * M.WITHIN[0], 2)}%、${f(100 * M.WITHIN[1], 2)}% 和 ${f(100 * M.WITHIN[2], 2)}%。精确的 95% 分位点是 Φ<sup>−1</sup>(0.975) = ${f(M.Z95, 2)}。</p>
      <p>正态分布是对称的，所以 Φ(−<i>z</i>) = 1 − Φ(<i>z</i>)。独立正态变量的和仍是正态的，均值相加，方差也相加。而且根据中心极限定理（第 6 章），许多独立的、形状几乎任意的部分之和近似为正态，这就是钟形曲线无处不在的原因。</p>`,
    cam: { target: [ST.normal - 1.0, 2.8, 0], az: 0, el: 3, dist: 36 }, lit: 'band', look: {}, scene: 'normal',
    fig: "距均值 1、2 和 3 个标准差以内",
  },
  {
    kicker: '4.5', title: "随机变量的函数", sub: "CDF 法与变量替换",
    body: `
      <p class="lede">如果 X 是连续的，且 Y = <i>g</i>(X)，则 Y 的密度并不是 <i>f</i><sub>X</sub>(<i>g</i>(<i>x</i>))。稳妥的做法是通过 CDF 来求。</p>
      <p>设 X ~ Unif(0, 1)，Y = X²。对于 0 &lt; <i>y</i> &lt; 1，</p>
      <div class="eq">${tex(String.raw`F_Y(y) = P(X^2 \le y) = P(X \le \sqrt y) = \sqrt y, \qquad f_Y(y) = F_Y'(y) = \frac{1}{2\sqrt y}`)}</div>
      <p>所以 P(Y &lt; 0.25) = P(X &lt; 0.5) = ${f(M.P_Y_LT_QUARTER, 1)}：一半的平方值落在最下面的四分之一里。小于 1 的数平方后变小，越接近 0 变得越多，所以抽样在那里堆积。图中每个红球从均匀的 <i>x</i> 升到曲线上，再向左转到它的 <i>y</i> = <i>x</i>²；左边的蓝色柱是 Y 的直方图，位于曲线 1/(2√<i>y</i>) 之下。</p>
      <p>对于递增（或递减）的 <i>g</i>，其反函数为 <i>x</i> = <i>g</i><sup>−1</sup>(<i>y</i>)，由此得到<b>变量替换</b>公式：</p>
      <div class="eq">${tex(String.raw`f_Y(y) = f_X(x) \left| \frac{dx}{dy} \right|`)}</div>
      <p>这里 <i>dx</i>/<i>dy</i> = 1/(2√<i>y</i>)。只求均值时不需要密度：由 LOTUS，E(Y) = ∫<sub>0</sub><sup>1</sup> <i>x</i>² <i>dx</i> = 1/3 = ${f(M.E_Y, 3)}。这不等于 (EX)² = 1/4：一般来说 E(<i>g</i>(X)) ≠ <i>g</i>(E X)。</p>`,
    cam: { target: [ST.transform - 1.0, 3.2, 0], az: 0, el: 3, dist: 45 }, lit: 'yhist', look: {}, scene: 'transform',
    fig: "对均匀抽样取平方",
  },
  {
    kicker: '4.6', title: "泊松过程", sub: "指数间隔与泊松计数",
    body: `
      <p class="lede">速率为 λ 的<b>泊松过程</b>是时间上的一串到达事件，其中任何长度为 <i>t</i> 的区间内的到达数服从 Pois(λ<i>t</i>)，且不相交区间内的到达数相互独立。</p>
      <p>同一个过程也可以用它的间隔来描述。第一次到达的时间大于 <i>t</i>，恰好等价于 [0, <i>t</i>] 内没有到达，所以</p>
      <div class="eq">${tex(String.raw`P(T_1 > t) = P(N_t = 0) = e^{-\lambda t}`)}</div>
      <p>第一次等待服从 Expo(λ)，由无记忆性，之后每个间隔都是一个全新的、独立的 Expo(λ)。第 <i>n</i> 次到达的时间是 <i>n</i> 个间隔之和，服从 Gamma(<i>n</i>, λ)。</p>
      <p>图中模拟了速率为每分钟 λ = ${PP.rate} 的一个小时：共 ${M.ARRIVALS.length} 次到达（期望次数为 ${PP.rate * PP.minutes}），平均间隔为 ${f(M.MEAN_GAP, 3)} 分钟，而 1/${PP.rate} = ${f(1 / PP.rate, 3)}。右边的蓝色柱统计了到达 0、1、2、… 次的分钟数，红色标记是 60 个独立的 Pois(${PP.rate}) 计数的期望结果。</p>
      <p>P(某一分钟内没有到达) = e<sup>−${PP.rate}</sup> = ${f(M.P_NONE_MIN, 4)}，P(间隔超过半分钟) = e<sup>−1.5</sup> = ${f(M.P_GAP_GT_HALF, 4)}。热线电话的来电、盖革计数器的计数和一场比赛中的进球，常常用这种方式建模。</p>`,
    cam: { target: [ST.process, 3.0, 0], az: 0, el: 3, dist: 52 }, lit: 'arrivals', look: {}, scene: 'process',
    fig: "一小时的到达",
  },
];

export const PLATES = {
  // 4.1
  density: { text: "PDF f(x) = ¾ x(2 − x)，定义在 [0, 2] 上。它的总面积为 1；它的高度是密度，不是概率。", facts: () => [['f(1)', '0.75'], ['E(X)', `${M.E1}`], ['Var(X)', f(M.VAR1, 1)]] },
  area: { text: "f 在 x 之前的面积：P(X ≤ x)。", facts: s => { const x = M.pdfX(M.clk(s, 'pdf')); return [['x', f(x, 2)], ['P(X ≤ x)', f(M.cdf1(x), 4)]]; } },
  cdfc: { text: "CDF：F(x) = (3x² − x³)/4。它从 0 升到 1，在每个 x 处的斜率是 f(x)。", facts: () => [[`F(${M.A1})`, f(M.cdf1(M.A1), 4)], [`F(${M.B1})`, f(M.cdf1(M.B1), 4)], [`P(${M.A1} < X < ${M.B1})`, f(M.P_AB, 4)]] },
  // 4.2
  ecdf: { text: "Expo(1) 的 CDF：F(x) = 1 − e^(−x)。反着读，它把高度 u 变成 x = −ln(1 − u)。", facts: () => [['F⁻¹(0.5)', f(M.MEDIAN_E, 4)], ['F⁻¹(0.9)', f(M.toExpo(0.9), 4)]] },
  ehist: { text: "到目前为止各次抽样得到的 x = −ln(1 − u) 的直方图，按密度缩放，与 e^(−x) 对比。", facts: s => { const k = M.landedU(M.uniT(M.clk(s, 'universal'))); return [['draws', `${k}`], ["目前的平均值", k ? f(M.XS.slice(0, k).reduce((a, b) => a + b, 0) / k, 3) : '–'], ['E(X)', '1']]; } },
  udraws: { text: "(0, 1) 上的均匀抽样 u：每个抽样先横向跑到高度为 u 的 CDF 上，再落到它的 x 处。", facts: () => [['draws', `${M.UNI.n}`], ['distribution', 'Unif(0, 1)']] },
  // 4.3
  epdf: { text: `均值为 ${B.mean} 分钟的等待时间的密度：λe^(−λx)，λ = 1/${B.mean}。`, facts: () => [['mean', `${B.mean} min`], ['median', `${f(B.mean * M.MEDIAN_E, 2)} min`], ['sd', `${B.mean} min`]] },
  tail: { text: `密度在 ${B.s} 分钟之后的部分。向回平移并拉伸 e 倍后，它就是整条曲线：这个等待时间没有记忆。`, facts: () => [[`P(X > ${B.s})`, f(M.P_GT10, 4)], [`P(X > ${B.s + B.t} | X > ${B.s})`, f(M.P_GT15_GIVEN_10, 4)], [`P(X > ${B.t})`, f(M.P_GT5, 4)]] },
  // 4.4
  npdf: { text: "标准正态密度：φ(z) = e^(−z²/2)/√(2π)。下方是同样的点在智商刻度 N(100, 15²) 上的位置。", facts: () => [['φ(0)', f(M.normPdf(0), 4)], [`P(IQ > ${IQ.cut})`, f(M.P_IQ, 4)]] },
  band: { text: "距均值 k 个标准差以内的面积。", facts: s => { const k = M.bandK(M.clk(s, 'normal')); return [['k', `${k}`], ['P(|Z| < k)', f(M.WITHIN[k - 1], 4)], ["IQ 范围", `${IQ.mu - k * IQ.sd} to ${IQ.mu + k * IQ.sd}`]]; } },
  // 4.5
  square: { text: "y = x²：区间 (0, 1) 中的每个 x 都变成更小的 y。", facts: () => [['F_Y(y)', '√y'], ['P(Y < 0.25)', f(M.P_Y_LT_QUARTER, 2)]] },
  yhist: { text: "到目前为止各次抽样得到的 Y = X² 的直方图，按密度缩放，与 1/(2√y) 对比。", facts: s => { const k = M.landedT(M.trT(M.clk(s, 'transform'))); return [['draws', `${k}`], ["目前的平均值", k ? f(M.TYS.slice(0, k).reduce((a, b) => a + b, 0) / k, 3) : '–'], ['E(Y)', f(M.E_Y, 3)]]; } },
  xdraws: { text: "X 在 (0, 1) 上的均匀抽样。", facts: () => [['draws', `${M.TR.n}`], ['E(X)', '0.5'], ['(EX)²', '0.25']] },
  // 4.6
  timeline: { text: "一小时，每行十分钟，每分钟一个刻度。", facts: s => [['minutes', `${Math.floor(M.ppT(M.clk(s, 'process')))}`]] },
  arrivals: { text: `每分钟 ${PP.rate} 次的到达。它们之间的间隔相互独立，服从 Expo(${PP.rate})。`, facts: s => { const T = M.ppT(M.clk(s, 'process')); return [["目前的到达次数", `${M.ARRIVALS.filter(t => t < T).length}`], ["平均间隔", f(M.MEAN_GAP, 3)], ['1/λ', f(1 / PP.rate, 3)]]; } },
  counts: { text: "到目前为止，到达 0、1、2、… 次的分钟数。", facts: s => { const h = M.histPP(M.ppT(M.clk(s, 'process'))); return [0, 2, 3, 4].map(k => [`${k} arrivals`, `${h[k]}`]); } },
  ppois: { text: `60 个独立的 Pois(${PP.rate}) 计数的期望结果。`, facts: () => [0, 2, 3, 4].map(k => [`${k} arrivals`, f(60 * M.pois(k, PP.rate), 1)]) },
};
