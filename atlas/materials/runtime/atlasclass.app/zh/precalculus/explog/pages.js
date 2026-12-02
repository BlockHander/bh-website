// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every number comes from model.js.
import * as M from './model.js';
import { SPOT } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 2) => { const a = Math.abs(x).toFixed(n); return (x < 0 && +a ? '−' : '') + a; };
const g = (x, n = 3) => (x < 0 ? '−' : '') + +Math.abs(x).toFixed(n);     // trailing zeros dropped
// the camera: aimed at a page's sheet (dx, dy from its centre), from az/el degrees, dist metres
const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 3 } = {}) => ({ target: [SPOT[k][0] + dx, SPOT[k][1] + dy, 0], az, el, dist: dist * 1.38 });
const tr = (head, xs, fn) => `<tr><th>${head}</th>${xs.map(x => `<td>${fn(x)}</td>`).join('')}</tr>`;

const [k2, k5] = M.SEQ_K, [j1, j4] = M.GEO_K;
const ln = Math.log, L = M.LIN6, X = M.EXP6;

export const PAGES = [
  {
    kicker: "第 2 章", title: "指数函数与对数函数", sub: "靠相乘而增长",
    body: `
      <p class="lede">有些量每一步都加上同一个数而增长,另一些则每一步都<b>乘以</b>同一个因数而增长。后一类起初很慢,随后会超过任何一条直线。</p>
      <p>蓝色曲线是 ${tex.inline("y = 2^x")}:每向右一步 1,高度就翻一倍,从 <i>x</i> = −2 处的 ${g(M.exp2(-2))} 到 <i>x</i> = 3 处的 ${M.exp2(3)}。红色曲线把它还原回去。${tex.inline(String.raw`y = \log_2 x`)} 问的是 2 的几次方等于 <i>x</i>,所以它把 ${M.exp2(3)} 变回 3。</p>
      <div class="eq">${tex(String.raw`2^3 = 8 \iff \log_2 8 = 3`)}</div>
      <p>这两条曲线关于虚线 ${tex.inline("y = x")} 互为镜像:一条上的点 (<i>x</i>, 2<sup><i>x</i></sup>) 对应另一条上的点 (2<sup><i>x</i></sup>, <i>x</i>)。</p>
      <p>本章先从数列讲到指数函数及其模型,再经过函数的复合与反函数,讲到对数、对数所解的方程,以及能把指数数据变成直线的半对数图。这是 AP Precalculus 的第 2 单元。</p>
`,
    cam: cam('open', 17, { az: -10, el: 5, dx: 0.4 }), lit: 'openPair', look: {}, scene: 'open',
    fig: "2ˣ 与 log₂ x,互为镜像",
  },
  {
    kicker: '2.1', title: "等差数列与等比数列", sub: "相加,或相乘",
    body: `
      <p class="lede"><b>数列</b>是输入为整数 <i>n</i> 的函数。在<b>等差</b>数列中,每一项都加上同一个<b>公差</b> <i>d</i>;在<b>等比</b>数列中,每一项都乘以同一个<b>公比</b> <i>r</i>。</p>
      <div class="eq">${tex(String.raw`a_n = a_0 + dn \qquad\qquad g_n = g_0\, r^n`)}</div>
      <p>蓝点是 ${tex.inline(`a_n = ${M.A0} + ${M.D}n`)},红点是 ${tex.inline(`g_n = ${M.G0}(${M.R})^n`)}。两者都从 ${M.A0} 开始。等差数列每步增加 ${M.D};等比数列每次增加得更多,到 <i>n</i> = ${M.NSEQ} 时就已领先。</p>
      <table class="data">
        ${tr("<i>n</i>", [...Array(M.NSEQ + 1).keys()], n => n)}
        ${tr("<i>a<sub>n</sub></i>", [...Array(M.NSEQ + 1).keys()], n => M.arith(n))}
        ${tr("<i>g<sub>n</sub></i>", [...Array(M.NSEQ + 1).keys()], n => g(M.geom(n), 2))}
      </table>
      <p>任何一个已知项都可以作为起点:${tex.inline("a_n = a_k + d(n - k)")} 和 ${tex.inline("g_n = g_k\\, r^{\\,n-k}")}。<b>例。</b>若 ${tex.inline(`a_${k2} = ${M.arith(k2)}`)} 且 ${tex.inline(`a_${k5} = ${M.arith(k5)}`)},则公差为 ${tex.inline(String.raw`d = \frac{${M.arith(k5)} - ${M.arith(k2)}}{${k5} - ${k2}} = ${M.D}`)}。若 ${tex.inline(`g_${j1} = ${M.geom(j1)}`)} 且 ${tex.inline(`g_${j4} = ${g(M.geom(j4))}`)},则 ${tex.inline(`r^${j4 - j1} = ${g(M.geom(j4) / M.geom(j1))}`)},所以 <i>r</i> = ${M.R}。</p>
      <p>同样的两种规律,如果输入由整数步扩展到所有实数,就是线性函数与指数函数。</p>
`,
    cam: cam('seq', 14.5, { az: -8 }), lit: 'seqStep', look: {}, scene: 'seq',
    fig: "加 3,或乘以 1.5",
  },
  {
    kicker: '2.2', title: "线性变化与指数变化", sub: "输入的步长相等,输出的差相等或比相等",
    body: `
      <p class="lede">在长度相等的输入区间上,<b>线性</b>函数的变化量有相等的<b>差</b>,<b>指数</b>函数的变化量有相等的<b>比</b>。线性变化是加性的,指数变化是乘性的。</p>
      <p>让窗口 [<i>x</i>, <i>x</i> + ${M.DX}] 沿两条曲线滑动。在 ${tex.inline(`f(x) = ${M.A0} + ${M.D}x`)} 上,增量始终是 ${M.D}。在 ${tex.inline(`g(x) = ${M.G0}(${M.R})^x`)} 上,增量越来越大,但两端高度之比始终是 ${M.R}:</p>
      <div class="eq">${tex(String.raw`\begin{gathered} f(x + 1) - f(x) = ${M.D} \\ \frac{g(x + 1)}{g(x)} = ${M.R} \end{gathered}`)}</div>
      <p>这些形式说的是同一件事。${tex.inline("f(x) = b + mx")} 从 <i>b</i> 出发,每单位加 <i>m</i>;${tex.inline("g(x) = a r^x")} 从 <i>a</i> 出发,每单位乘以 <i>r</i>。等差数列是定义在整数上的线性函数,等比数列是定义在整数上的指数函数。</p>
      <p>在长为 2 的区间上,线性函数增加 ${2 * M.D},即 ${M.D} 的两倍,而指数函数乘以 ${tex.inline(`${M.R}^2 = ${g(M.R ** 2)}`)}。已知两点,线性模型是 ${tex.inline('f(x) = y_i + m(x - x_i)')},指数模型是 ${tex.inline("g(x) = y_i\\, r^{\\,x - x_i}")}。</p>
`,
    cam: cam('lin', 14.5, { az: 8 }), lit: 'linWin', look: {}, scene: 'lin',
    fig: "差为 3,比为 1.5",
  },
  {
    kicker: '2.3', title: "指数函数", sub: "a·bˣ,以及 b 决定什么",
    body: `
      <p class="lede"><b>指数函数</b>的形式是 ${tex.inline("f(x) = a b^x")},其中初始值 <i>a</i> ≠ 0,底数 <i>b</i> &gt; 0 且 <i>b</i> ≠ 1。它的图像过点 (0, <i>a</i>)。</p>
      <p>红色曲线是 ${tex.inline("y = b^x")},其中 <i>b</i> 从 2 减小,经过 1,到 ${tex.inline(String.raw`\tfrac{1}{2}`)},再返回。当 <i>a</i> &gt; 0 时:</p>
      <ul class="rules">
        <li><i>b</i> &gt; 1:<b>指数增长</b>,始终递增;当 ${tex.inline(String.raw`x \to \infty`)} 时 ${tex.inline(String.raw`f(x) \to \infty`)},当 ${tex.inline(String.raw`x \to -\infty`)} 时 ${tex.inline(String.raw`f(x) \to 0`)}。</li>
        <li>0 &lt; <i>b</i> &lt; 1:<b>指数衰减</b>,始终递减;端点行为相反。</li>
        <li>定义域:全体实数。值域:<i>y</i> &gt; 0。直线 <i>y</i> = 0 是水平渐近线。</li>
        <li>始终是凹向上的,没有极值点,也没有拐点。</li>
      </ul>
      <p>当 <i>b</i> = 1 时,曲线是水平直线 <i>y</i> = 1,所以 1 不能作为底数。若 <i>a</i> &lt; 0,图像翻到坐标轴下方,凹凸性也随之反转。</p>
      <p><b>例。</b>${tex.inline(`f(x) = ${M.EX3.a}\\left(\\tfrac{1}{2}\\right)^x`)} 从 ${M.EX3.a} 出发,每过一个单位就减半:${tex.inline(`f(${M.EX3.x}) = ${M.EX3.a} \\cdot \\tfrac{1}{4} = ${g(M.EX3.a * M.EX3.b ** M.EX3.x)}`)}。随着 <i>x</i> 增大,它趋近于 0,但永远达不到。</p>
`,
    cam: cam('exp', 14, { az: -8 }), lit: 'expLive', look: {}, scene: 'exp',
    fig: "b 经过 1 时的 bˣ",
  },
  {
    kicker: '2.4', title: "变形指数函数", sub: "平移就是伸缩",
    body: `
      <p class="lede">指数律可以把指数函数改写成等价的形式,每种形式都显示出图像的不同特点。</p>
      <table class="data">
        <tr><th>乘积</th><td>${tex.inline("b^m b^n = b^{m+n}")}</td></tr>
        <tr><th>幂的乘方</th><td>${tex.inline("(b^m)^n = b^{mn}")}</td></tr>
        <tr><th>负指数</th><td>${tex.inline(String.raw`b^{-n} = \dfrac{1}{b^n}`)}</td></tr>
        <tr><th>分数指数</th><td>${tex.inline(String.raw`b^{1/k} = \sqrt[k]{b}`)}</td></tr>
      </table>
      <p>由乘积律,${tex.inline("2^{x+k} = 2^k \\cdot 2^x")}。所以把 ${tex.inline("y = 2^x")} 向左平移 <i>k</i>(蓝色),得到的曲线与把它在竖直方向上伸长 ${tex.inline('2^k')} 倍(红色)完全相同。图中 <i>k</i> 从 0 变到 2:点 (${M.X4}, ${2 ** M.X4}) 向左滑到 (${M.X4} − <i>k</i>, ${2 ** M.X4}),并升到 (${M.X4}, ${tex.inline('2^{1+k}')}),二者都落在红色曲线上。</p>
      <div class="eq">${tex(String.raw`2^{x+${M.SHIFT4}} = 2^${M.SHIFT4} \cdot 2^x = ${2 ** M.SHIFT4} \cdot 2^x`)}</div>
      <p>指数函数的水平平移总等价于竖直伸缩。其他指数律还能给出更多结论:${tex.inline(String.raw`\left(\tfrac{1}{2}\right)^x = 2^{-x}`)} 是 ${tex.inline('2^x')} 关于 <i>y</i> 轴的反射,而且 ${tex.inline("8^{x/3} = (8^{1/3})^x = 2^x")}。每个指数函数都可以改用除 1 以外的任意正数作底,包括自然底数 <i>e</i> ≈ ${f(Math.E, 4)}。</p>
`,
    cam: cam('shift', 14, { az: 8 }), lit: 'shiftMoves', look: {}, scene: 'shift',
    fig: "向左 k,或向上乘以 2ᵏ",
  },
  {
    kicker: '2.5', title: "指数模型", sub: "恒定的百分比变化",
    body: `
      <p class="lede">指数模型适用于在相等时间内按相同<b>比例</b>变化的量:人口、投资、放射性样品。</p>
      <p>碳-14 的<b>半衰期</b>是 ${M.HALF.toLocaleString('en-US')} 年:每过 ${M.HALF.toLocaleString('en-US')} 年,剩下的一半发生衰变。设 <i>t</i> 以年计,剩余的百分数为</p>
      <div class="eq">${tex(String.raw`C(t) = ${M.C0}\left(\tfrac{1}{2}\right)^{t/${M.HALF}}`)}</div>
      <p>改写成每单位时间的形式,得到每年的因数:${tex.inline(String.raw`\left(\tfrac{1}{2}\right)^{1/${M.HALF}} \approx ${f(0.5 ** (1 / M.HALF), 6)}`)}。剩余 ${M.LEFT5}% 的样品约有 ${Math.round(M.AGE5).toLocaleString('en-US')} 年,介于一个和两个半衰期之间(2.13 讲怎样解出 <i>t</i>)。</p>
      <p>根据具体情境,还有其他形式:</p>
      <ul class="rules">
        <li><b>百分率</b> <i>r</i>:${tex.inline("f(t) = a(1 + r)^t")}(增长)或 ${tex.inline("a(1 - r)^t")}(衰减)。</li>
        <li><b>复利</b>,每年 <i>n</i> 次:$${M.P5.toLocaleString('en-US')} 按月利率 ${M.RATE5 * 100}% 计息 ${M.YRS5} 年,为 ${tex.inline(String.raw`${M.P5}\left(1 + \tfrac{${M.RATE5}}{${M.NPER5}}\right)^{${M.NPER5 * M.YRS5}} \approx ${f(M.MONTHLY5)}`)};连续复利则为 ${tex.inline(String.raw`${M.P5}e^{${M.RATE5}(${M.YRS5})} \approx ${f(M.CONT5)}`)}。</li>
        <li><b>两个点</b>确定模型 ${tex.inline("y = y_i\\, b^{\\,x - x_i}")}。假想一个 ${M.TWO5[0][1].toLocaleString('en-US')} 人的小镇,在 ${M.TWO5[1][0]} 年内增至 ${M.TWO5[1][1].toLocaleString('en-US')} 人,则 ${tex.inline(String.raw`b = \left(\tfrac{${M.TWO5[1][1]}}{${M.TWO5[0][1]}}\right)^{1/${M.TWO5[1][0]}} \approx ${f(M.B5, 4)}`)}:每年增长 ${f((M.B5 - 1) * 100)}%。</li>
        <li><b>数据</b>:用计算器做指数回归,可求出最拟合散点图的 <i>a</i> 和 <i>b</i>。</li>
      </ul>
      <p>模型的好坏取决于它的假设:在数据范围之外,或者一旦碰到现实的限制(食物、空间),它可能就不再适用。</p>
`,
    cam: cam('decay', 17, { az: -8 }), lit: 'decayHalves', look: {}, scene: 'decay',
    fig: "碳-14,每 5730 年减半",
  },
  {
    kicker: '2.6', title: "选择模型:残差", sub: "模型漏掉了什么",
    body: `
      <p class="lede"><b>残差</b>是实际值减去模型的预测值。如果<b>残差图</b>没有规律可循,这个模型就是合适的。</p>
      <div class="eq">${tex(String.raw`\text{residual} = y - \hat y`)}</div>
      <p>这些计数是假设的:一份细菌培养物,每小时计数一次。用两个模型来拟合,最小二乘直线 ${tex.inline(`\\hat y = ${f(L.a)} + ${f(L.b)}x`)}(蓝色)和指数函数 ${tex.inline(`\\hat y = ${f(X.a)}(${f(X.b, 3)})^x`)}(红色)。</p>
      <table class="data">
        ${tr('hour', M.HOURS, x => x)}
        ${tr('count', M.COUNTS, y => y)}
        ${tr("线性模型的残差", M.RES_LIN, r => f(r, 0))}
        ${tr("指数模型的残差", M.RES_EXP, r => f(r, 0))}
      </table>
      <p>直线的残差先为正,再为负,然后又为正:呈 U 形,这是直线跟不上曲率的标志。指数函数的残差在 0 的上下散布,没有规律,所以指数模型是更好的选择。</p>
      <p>符号可以直接读出:残差为正,说明模型在那里<b>低估</b>;残差为负,说明模型<b>高估</b>。在第 3 小时,直线预测 ${f(M.linHat(3), 0)},而实际为 ${M.COUNTS[3]},高估了 ${f(-M.RES_LIN[3], 0)}。</p>
`,
    cam: cam('resid', 16.5, { az: 6, dy: 0.7 }), lit: 'residPlotExp', look: {}, scene: 'resid',
    fig: "两个模型,两张残差图",
  },
  {
    kicker: '2.7', title: "函数的复合", sub: "一个函数的输出,是下一个函数的输入",
    body: `
      <p class="lede"><b>复合</b> ${tex.inline('f(g(x))')},也写作 ${tex.inline(String.raw`(f \circ g)(x)`)},先作用 <i>g</i>,再对结果作用 <i>f</i>。</p>
      <p>这里 ${tex.inline("g(x) = x - 1")},${tex.inline("f(x) = 2^x")}。顺着圆点往下看:最上面一行是 <i>x</i>,然后是 <i>g</i>(<i>x</i>),即少 1,再取 2 的这个次幂。</p>
      <div class="eq">${tex(String.raw`x = ${M.X7} \;\xrightarrow{\;g\;}\; ${M.g7(M.X7)} \;\xrightarrow{\;f\;}\; 2^{${M.g7(M.X7)}} = ${M.f7(M.g7(M.X7))}`)}</div>
      <p>所以 ${tex.inline("f(g(x)) = 2^{x-1}")}。换一个顺序就是另一个函数:${tex.inline("g(f(x)) = 2^x - 1")},且 ${tex.inline(`g(f(${M.X7})) = ${M.g7(M.f7(M.X7))}`)},而不是 ${M.f7(M.g7(M.X7))}。一般地,${tex.inline(String.raw`f(g(x)) \ne g(f(x))`)}。</p>
      <ul class="rules">
        <li>${tex.inline('f(g(x))')} 的定义域是 <i>g</i> 的那些输入,它们的输出要落在 <i>f</i> 的定义域内。</li>
        <li><b>恒等函数</b> ${tex.inline("I(x) = x")} 什么也不改变:${tex.inline('f(I(x)) = I(f(x)) = f(x)')}。</li>
        <li>变换就是复合:${tex.inline('f(x - 1)')} 是把 <i>f</i> 与输入的加性平移复合,${tex.inline('3f(x)')} 是在 <i>f</i> 之后复合一个乘以 3。</li>
        <li><b>分解</b>一个函数,就是找出可以复合起来的各部分:${tex.inline("h(x) = (x^2 + 1)^3")} 是 ${tex.inline('f(g(x))')} 与 ${tex.inline("g(x) = x^2 + 1")}、${tex.inline("f(x) = x^3")} 的复合。</li>
      </ul>
      <p>复合也可以从表格或图像中读出:先求 <i>g</i>(<i>x</i>),再把这个值当作 <i>f</i> 的输入去查。</p>
`,
    cam: cam('comp', 16, { az: -6, dx: -0.2 }), lit: 'compF', look: {}, scene: 'comp',
    fig: "x,再 x − 1,再取 2 的这个次幂",
  },
  {
    kicker: '2.8', title: "反函数", sub: "撤销一个函数",
    body: `
      <p class="lede">函数的<b>反函数</b> ${tex.inline('f^{-1}')} 把函数反过来:若 ${tex.inline("f(a) = b")},则 ${tex.inline("f^{-1}(b) = a")},且 ${tex.inline("f^{-1}(f(x)) = f(f^{-1}(x)) = x")}。</p>
      <p>交换输入和输出,图像就关于 ${tex.inline("y = x")} 反射:<i>f</i> 上的点 (<i>a</i>, <i>b</i>) 变成 ${tex.inline('f^{-1}')} 上的点 (<i>b</i>, <i>a</i>)。<i>f</i> 的定义域成为 ${tex.inline('f^{-1}')} 的值域,它的值域成为它的定义域。</p>
      <p>只有当 <i>f</i> 是<b>一一对应</b>的,即每个输出只来自一个输入时,反函数才存在。蓝色直线 ${tex.inline("y = c")} 与整条抛物线 ${tex.inline("y = x^2")} 相交两次,交点为 ${tex.inline(String.raw`x = \pm\sqrt{c}`)},所以 ${tex.inline('x^2')} 在全体实数上没有反函数。把<b>定义域限制</b>在 <i>x</i> ≥ 0,就保留了一一对应的那一半,在这一半上反函数是 ${tex.inline(String.raw`f^{-1}(x) = \sqrt{x}`)}(红色)。</p>
      <p><b>求反函数。</b>写出 ${tex.inline(`y = ${M.LIN8.m}x - ${-M.LIN8.b}`)},交换 <i>x</i> 和 <i>y</i>,再解出 <i>y</i>:</p>
      <div class="eq">${tex(String.raw`x = ${M.LIN8.m}y - ${-M.LIN8.b} \implies f^{-1}(x) = \frac{x + ${-M.LIN8.b}}{${M.LIN8.m}}`)}</div>
      <p>验算:${tex.inline(`f(${M.LIN8.x}) = ${M.LIN8.m * M.LIN8.x + M.LIN8.b}`)} 且 ${tex.inline(String.raw`f^{-1}(${M.LIN8.m * M.LIN8.x + M.LIN8.b}) = \frac{${M.LIN8.m * M.LIN8.x + M.LIN8.b} + ${-M.LIN8.b}}{${M.LIN8.m}} = ${M.LIN8.x}`)}。反函数按相反的顺序一步步撤销 <i>f</i>:先加 ${-M.LIN8.b},再除以 ${M.LIN8.m}。</p>
`,
    cam: cam('inv', 15, { az: 8 }), lit: 'invMirror', look: {}, scene: 'inv',
    fig: "x² 在 x ≥ 0 上,与它的镜像 √x",
  },
  {
    kicker: '2.9', title: "对数式", sub: "所求的那个指数",
    body: `
      <p class="lede">当 <i>b</i> &gt; 0,<i>b</i> ≠ 1 且 <i>c</i> &gt; 0 时,<b>对数</b> ${tex.inline(String.raw`\log_b c`)} 就是把底数 <i>b</i> 变成 <i>c</i> 的指数 <i>a</i>:</p>
      <div class="eq">${tex(String.raw`\log_b c = a \iff b^a = c`)}</div>
      <table class="data">
        <tr><th>式子</th>${M.EX9.map(([b, c]) => `<td>${tex.inline(String.raw`\log_{${b}} ${c < 1 && c > 0 ? String.raw`\tfrac{1}{${1 / c}}` : c}`)}</td>`).join('')}</tr>
        <tr><th>因为</th>${M.EX9.map(([b, c]) => { const a = Math.round(Math.log(c) / Math.log(b)); return `<td>${tex.inline(`${b}^{${a}} = ${c < 1 && c > 0 ? String.raw`\tfrac{1}{${1 / c}}` : c}`)}</td>`; }).join('')}</tr>
        <tr><th>值</th>${M.EX9.map(([b, c]) => `<td>${g(Math.round(Math.log(c) / Math.log(b)))}</td>`).join('')}</tr>
      </table>
      <p>有两个底数各有专名:<b>常用对数</b> ${tex.inline(String.raw`\log x`)} 以 10 为底,<b>自然对数</b> ${tex.inline(String.raw`\ln x`)} 以 <i>e</i> 为底。总有 ${tex.inline(String.raw`\log_b 1 = 0`)} 和 ${tex.inline(String.raw`\log_b b = 1`)}。</p>
      <p>图中把数值 ${tex.inline("c = 10^u")} 放在<b>对数刻度</b>上(红色),下方是它们的指数 ${tex.inline(String.raw`u = \log_{10} c`)}(蓝色)。刻度上相等的长度表示相等的比:1 到 10、10 到 100、100 到 1000 的距离相同。这样,大小悬殊的数值就能放在同一条线上。</p>
      <p>估计可以借助相邻的幂:${M.EST9} 介于 10 和 100 之间,所以 ${tex.inline(String.raw`\log_{10} ${M.EST9}`)} 介于 1 和 2 之间;它等于 ${f(Math.log10(M.EST9), 3)}。</p>
`,
    cam: cam('scale', 16.5, { az: -6, dx: 0.2 }), lit: 'scaleMark', look: {}, scene: 'scale',
    fig: "对数刻度上的指数",
  },
  {
    kicker: '2.10', title: "指数函数的反函数", sub: "对数撤销 bˣ",
    body: `
      <p class="lede">${tex.inline("f(x) = b^x")} 是一一对应的,所以它有反函数,这个反函数就是对数 ${tex.inline(String.raw`f^{-1}(x) = \log_b x`)}。</p>
      <p>把 ${tex.inline("y = 2^x")} 的表格每一行交换,就得到 ${tex.inline(String.raw`y = \log_2 x`)} 的表格。图中的红点正是这样做的:每个 (<i>x</i>, 2<sup><i>x</i></sup>) 越过 ${tex.inline("y = x")} 飞到 (2<sup><i>x</i></sup>, <i>x</i>)。</p>
      <table class="data">
        ${tr("<i>x</i>", M.XS10, x => g(x))}
        ${tr("2<sup><i>x</i></sup>", M.XS10, x => g(2 ** x))}
      </table>
      <table class="data">
        ${tr("<i>x</i>", M.XS10, x => g(2 ** x))}
        ${tr("log<sub>2</sub> <i>x</i>", M.XS10, x => g(x))}
      </table>
      <p>于是这两个函数的特征互换。${tex.inline('b^x')} 的定义域是全体实数,值域是 <i>y</i> &gt; 0,水平渐近线是 <i>y</i> = 0;${tex.inline(String.raw`\log_b x`)} 的定义域是 <i>x</i> &gt; 0,值域是全体实数,垂直渐近线是 <i>x</i> = 0。两者互相撤销:</p>
      <div class="eq">${tex(String.raw`\log_b\left(b^x\right) = x \quad\text{for all } x, \qquad b^{\log_b x} = x \quad\text{for } x > 0`)}</div>
      <p>以 <i>e</i> 为底时,${tex.inline('e^x')} 与 ${tex.inline(String.raw`\ln x`)} 互为反函数:${tex.inline(String.raw`\ln e^{${M.XS10.at(-1)}} = ${M.XS10.at(-1)}`)} 且 ${tex.inline(String.raw`e^{\ln ${M.EST9}} = ${M.EST9}`)}。</p>
`,
    cam: cam('swap', 16, { az: 8, dx: 0.4 }), lit: 'swapPts', look: {}, scene: 'swap',
    fig: "2ˣ 的每一行,交换后",
  },
  {
    kicker: '2.11', title: "对数函数", sub: "输入相乘,输出相加",
    body: `
      <p class="lede"><b>对数函数</b>的形式是 ${tex.inline(String.raw`f(x) = a \log_b x`)},其中 <i>a</i> ≠ 0,<i>b</i> &gt; 0 且 <i>b</i> ≠ 1。它把乘性变化变成加性变化。</p>
      <p>在 ${tex.inline(String.raw`y = \log_2 x`)} 上,输入每翻一倍,输出就加 1:蓝色阶梯从 (1, 0) 到 (2, 1)、(4, 2)、(8, 3)、(16, 4)。在<b>比</b>相同的输入区间上,输出的<b>差</b>相同:恰好与指数函数相反。</p>
      <table class="data">
        ${tr("<i>x</i>", M.DOUBLES, x => x)}
        ${tr("log<sub>2</sub> <i>x</i>", M.DOUBLES, x => Math.log2(x))}
      </table>
      <p>当 <i>a</i> &gt; 0 且 <i>b</i> &gt; 1 时:</p>
      <ul class="rules">
        <li>定义域 <i>x</i> &gt; 0,值域为全体实数;<i>x</i> 截距是 (1, 0)。</li>
        <li><i>y</i> 轴是垂直渐近线:当 ${tex.inline(String.raw`x \to 0^+`)} 时 ${tex.inline(String.raw`\log_b x \to -\infty`)}。</li>
        <li>始终递增,始终凹向下;当 ${tex.inline(String.raw`x \to \infty`)} 时 ${tex.inline(String.raw`\log_b x \to \infty`)},但比 <i>x</i> 的任何正次幂都增长得慢。</li>
        <li>没有极值点,也没有拐点。当 0 &lt; <i>b</i> &lt; 1 时,它始终递减(且凹向上)。</li>
      </ul>
      <p>增长缓慢正是它的特点:输入每翻一倍,输出才增加 1,所以 ${tex.inline(String.raw`\log_2 x`)} 要到 <i>x</i> = ${2 ** 10} 才达到 10。</p>
`,
    cam: cam('log', 17.5, { az: -8, dx: 0.2 }), lit: 'logSteps', look: {}, scene: 'log',
    fig: "x 翻倍,y 加 1",
  },
  {
    kicker: '2.12', title: "变形对数函数", sub: "伸缩就是平移",
    body: `
      <p class="lede">每条指数律都有一条对数律与之成对,因为对数就是指数。</p>
      <table class="data">
        <tr><th>乘积</th><td>${tex.inline(String.raw`\log_b(xy) = \log_b x + \log_b y`)}</td></tr>
        <tr><th>商</th><td>${tex.inline(String.raw`\log_b \dfrac{x}{y} = \log_b x - \log_b y`)}</td></tr>
        <tr><th>幂</th><td>${tex.inline(String.raw`\log_b x^n = n \log_b x`)}</td></tr>
        <tr><th>换底</th><td>${tex.inline(String.raw`\log_b x = \dfrac{\log_a x}{\log_a b}`)}</td></tr>
      </table>
      <p>由乘积律,${tex.inline(String.raw`\log_2(kx) = \log_2 k + \log_2 x`)}。把 ${tex.inline(String.raw`y = \log_2 x`)} 向 <i>y</i> 轴方向压缩为原来的 1/<i>k</i>(蓝色),得到的曲线与把它向上抬高 ${tex.inline(String.raw`\log_2 k`)}(红色)相同。<i>k</i> 从 1 变到 4 时,点 (${M.X12}, 1) 向内移到 (${M.X12}/<i>k</i>, 1),并向上移到 (${M.X12}, 1 + ${tex.inline(String.raw`\log_2 k`)}),二者都落在红色曲线上。</p>
      <p>所以对数函数的水平伸缩就是竖直平移,与 2.4 中的结论成对。幂律使 ${tex.inline(String.raw`\log_b x^n`)} 成为乘以 <i>n</i> 的竖直伸缩,使 ${tex.inline(String.raw`\log_b \tfrac{1}{x} = -\log_b x`)} 成为关于 <i>x</i> 轴的反射。</p>
      <p><b>例。</b>${tex.inline(String.raw`\log_2 ${M.EX12.a * M.EX12.b} = \log_2 ${M.EX12.a} + \log_2 ${M.EX12.b} \approx 3 + ${f(Math.log2(M.EX12.b), 4)} = ${f(Math.log2(M.EX12.a * M.EX12.b), 4)}`)};${tex.inline(String.raw`\log_2 ${M.EX12.q[0]} - \log_2 ${M.EX12.q[1]} = \log_2 ${M.EX12.q[0] / M.EX12.q[1]} = ${Math.log2(M.EX12.q[0] / M.EX12.q[1])}`)};再由换底公式,${tex.inline(String.raw`\log_${M.EX12.cb[0]} ${M.EX12.cb[1]} = \dfrac{\ln ${M.EX12.cb[1]}}{\ln ${M.EX12.cb[0]}} \approx ${f(ln(M.EX12.cb[1]) / ln(M.EX12.cb[0]), 4)}`)}。每个对数函数都是 ${tex.inline(String.raw`\ln x`)} 的常数倍。</p>
`,
    cam: cam('lshift', 14, { az: 8 }), lit: 'lshiftMoves', look: {}, scene: 'lshift',
    fig: "向内压缩 1/k,或向上平移 log₂ k",
  },
  {
    kicker: '2.13', title: "指数与对数方程和不等式", sub: "先撤销,再检验",
    body: `
      <p class="lede">解指数方程,先把幂孤立出来,再取对数;解对数方程,先把对数孤立出来,再取指数。反函数撤销了原函数。</p>
      <p>图中一次解出了所有水平 <i>c</i> 对应的 ${tex.inline(`${M.A13} \\cdot 2^x = c`)}:曲线在 ${tex.inline(String.raw`x = \log_2 \tfrac{c}{3}`)} 处与蓝线相交。在 ${tex.inline(`c = ${M.LEVEL13}`)} 处:</p>
      <div class="eq">${tex(String.raw`\begin{aligned} ${M.A13} \cdot 2^x &= ${M.LEVEL13} \\ 2^x &= ${M.LEVEL13 / M.A13} \\ x &= \log_2 ${M.LEVEL13 / M.A13} = ${M.solve13(M.LEVEL13)} \end{aligned}`)}</div>
      <p><b>不等式</b> ${tex.inline(`${M.A13} \\cdot 2^x > ${M.LEVEL13}`)} 只需要看方向:${tex.inline('2^x')} 是递增的,所以当 <i>x</i> &gt; ${M.solve13(M.LEVEL13)} 时成立,即坐标轴上的红色一段。递减函数(底数在 0 和 1 之间)会使不等号反向。</p>
      <p><b>以 <i>e</i> 为底。</b>${tex.inline(`${M.EX13.a}e^{${M.EX13.k}t} = ${M.EX13.y}`)} 给出 ${tex.inline(`e^{${M.EX13.k}t} = ${M.EX13.y / M.EX13.a}`)},所以 ${tex.inline(String.raw`t = \frac{\ln ${M.EX13.y / M.EX13.a}}{${M.EX13.k}} \approx ${f(ln(M.EX13.y / M.EX13.a) / M.EX13.k, 3)}`)}。</p>
      <p><b>一个对数方程。</b>${tex.inline(String.raw`\log_2 x + \log_2(x - 2) = 3`)} 合并为 ${tex.inline(String.raw`\log_2\big(x(x - 2)\big) = 3`)},所以 ${tex.inline("x^2 - 2x = 8")},<i>x</i> = 4 或 <i>x</i> = −2。但 −2 不在 ${tex.inline(String.raw`\log_2 x`)} 的定义域内:它是<b>增根</b>。唯一的解是 <i>x</i> = 4。一定要把解代回原方程检验。</p>
      <p>同样的步骤也能求反函数:${tex.inline(`y = ${M.A13} \\cdot 2^x`)} 的反函数是 ${tex.inline(String.raw`f^{-1}(x) = \log_2 \tfrac{x}{3}`)}。</p>
`,
    cam: cam('solve', 14.5, { az: -8 }), lit: 'solveRoot', look: {}, scene: 'solve',
    fig: "3 · 2ˣ 与某个水平线相交之处",
  },
  {
    kicker: '2.14', title: "对数模型", sub: "先快速增长,后来变慢",
    body: `
      <p class="lede">对数模型 ${tex.inline(String.raw`y = a + b\ln x`)} 适用于起初增长很快、随后越来越慢的量,也适用于输入每取相等的<b>比</b>、输出就有相等的<b>差</b>的量。</p>
      <p>数据是假设的:一位打字员每练习一周后的速度,单位是字/分钟。对数回归给出</p>
      <div class="eq">${tex(String.raw`\hat y = ${f(M.LOG14.a)} + ${f(M.LOG14.b)}\ln x`)}</div>
      <p>周数每翻一倍,就增加 ${tex.inline(String.raw`${f(M.LOG14.b)} \ln 2 \approx ${f(M.LOG14.b * ln(2))}`)} 字/分钟:从第 1 周到第 2 周与从第 4 周到第 8 周增加得一样多。预测第 10 周为 ${tex.inline(`\\hat y \\approx ${f(M.logHat(10), 1)}`)},这是数据范围之外的<b>外推</b>,可信度较低。</p>
      <p>对数刻度能度量许多现实中的量,因为这些量的取值跨越很多个 10 的幂:</p>
      <ul class="rules">
        <li><b>声级</b>,以分贝计:${tex.inline(String.raw`L = 10 \log_{10} \tfrac{I}{I_0}`)}。强度翻一倍,增加 ${tex.inline(String.raw`10\log_{10} 2 \approx ${f(M.DB14)}`)} dB;强度乘以 10,增加 10 dB。</li>
        <li><b>酸度</b>:${tex.inline(String.raw`\text{pH} = -\log_{10}[\text{H}^+]`)}。${tex.inline("[\\text{H}^+] = 10^{-3}")} 的溶液 pH 为 3;浓度变为十倍,pH 就降低 1。</li>
      </ul>
      <p>对数模型与指数模型互为反函数:若 <i>y</i> 随 <i>x</i> 呈指数增长,则 <i>x</i> 随 <i>y</i> 呈对数增长。</p>
`,
    cam: cam('lmodel', 15.5, { az: 8 }), lit: 'lmFit', look: {}, scene: 'lmodel',
    fig: "打字速度与练习周数",
  },
  {
    kicker: '2.15', title: "半对数图", sub: "把指数数据拉直",
    body: `
      <p class="lede"><b>半对数图</b>的 <i>x</i> 轴保持线性刻度,而 <i>y</i> 轴取对数刻度。在这样的图上,指数数据落在一条直线上。</p>
      <p>对指数模型 ${tex.inline("y = a b^x")} 取对数:</p>
      <div class="eq">${tex(String.raw`\log_{10} y = \log_{10} a + x \log_{10} b`)}</div>
      <p>这是 ${tex.inline(String.raw`\log_{10} y`)} 中的一条直线,斜率为 ${tex.inline(String.raw`\log_{10} b`)},纵截距为 ${tex.inline(String.raw`\log_{10} a`)}。任何底数 <i>n</i> &gt; 1 都同样适用。</p>
      <p>2.6 中的细菌计数(假设数据)在普通方格纸上向上弯曲,在半对数纸上则排成一条直线。它的最佳拟合直线是 ${tex.inline(String.raw`\log_{10}\hat y = ${f(X.la, 4)} + ${f(X.lb, 4)}x`)},所以</p>
      <div class="eq">${tex(String.raw`\begin{aligned} a &= 10^{${f(X.la, 4)}} \approx ${f(X.a)} \\ b &= 10^{${f(X.lb, 4)}} \approx ${f(X.b, 3)} \end{aligned}`)}</div>
      <p>模型是 ${tex.inline(`\\hat y = ${f(X.a)}(${f(X.b, 3)})^x`)}:每小时细菌数多约 ${f((X.b - 1) * 100, 0)}%。</p>
      <p>半对数图既是工具,也是检验:排成直线的数据是指数型的;仍然弯曲的数据不是,需要用别的模型。</p>
`,
    cam: cam('semi', 18, { az: -6 }), lit: 'semiLine', look: {}, scene: 'semi',
    fig: "同样的计数,两种坐标纸",
  },
];

const s = (st, key) => M.clk(st, key);
export const PLATES = {
  // opener
  openExp: { text: "y = 2ˣ:对每个 x 都为正,x = 0 时为 1,每向右一步 1 就翻一倍。", facts: () => [['2⁻²', g(M.exp2(-2))], ['2³', `${M.exp2(3)}`]] },
  openLog: { text: "y = log₂ x,即得到 x 的 2 的幂指数。只在 x > 0 时有定义;它过点 (1, 0) 和 (2, 1)。", facts: () => [["log₂ 8", `${Math.log2(8)}`], ["log₂ 1", '0']] },
  openMirror: { text: "关于 y = x 反射会交换每个点的坐标,所以函数的图像变成它的反函数的图像。", facts: () => [["(a, b)", "→ (b, a)"]] },
  openPair: { text: "y = 2ˣ 上的一点,以及它在 y = log₂ x 上的镜像点。灰色连线与 y = x 垂直相交。", facts: st => { const u = M.open(s(st, 'open')); return [["在 2ˣ 上", `(${g(u, 2)}, ${g(M.exp2(u), 2)})`], ["在 log₂ x 上", `(${g(M.exp2(u), 2)}, ${g(u, 2)})`]]; } },
  // 2.1
  seqArith: { text: `等差数列:从 ${M.A0} 开始,每次加 ${M.D}。它的点落在一条直线上。`, facts: () => [['a₀', `${M.A0}`], ['d', `${M.D}`], ['a₆', `${M.arith(M.NSEQ)}`]] },
  seqGeom: { text: `等比数列:从 ${M.G0} 开始,每次乘以 ${M.R}。每次的增量是前一次的 ${M.R} 倍。`, facts: () => [['g₀', `${M.G0}`], ['r', `${M.R}`], ['g₆', g(M.geom(M.NSEQ), 2)]] },
  seqStep: { text: "从 n 到 n + 1 的一步。蓝色的增量始终相同;红色的增量不断变大,但每次都乘以同一个因数。", facts: st => { const { k } = M.seqStep(s(st, 'seq')); return [['n', `${k} → ${k + 1}`], ['a', `+${M.arith(k + 1) - M.arith(k)}`], ['g', `${g(M.geom(k), 3)} → ${g(M.geom(k + 1), 3)}`]]; } },
  // 2.2
  linLine: { text: `f(x) = ${M.A0} + ${M.D}x:恒定的变化率,每单位 ${M.D}。`, facts: () => [['slope', `${M.D}`], ['f(0)', `${M.A0}`]] },
  linExp: { text: `g(x) = ${M.G0} · ${M.R}ˣ:恒定的比,每单位 ×${M.R}。它的变化率不断增大。`, facts: () => [["每单位的比", `${M.R}`], ['g(0)', `${M.G0}`]] },
  linWin: { text: "宽度为 1 的区间在滑动。无论它在哪里,直线上升的量相同,指数函数则乘以同一个因数。", facts: st => { const x = M.win(s(st, 'lin')); return [["f 的变化量", `+${f(M.lin(x + 1) - M.lin(x))}`], ["g 的变化量", `+${f(M.expo(x + 1) - M.expo(x))}`], ["g 的比", f(M.expo(x + 1) / M.expo(x))]]; } },
  // 2.3
  expGhosts: { text: "y = 2ˣ 与 y = (1/2)ˣ = 2⁻ˣ:增长与衰减,二者关于 y 轴互为反射。", facts: () => [["x = 3 时的 2ˣ", '8'], ["x = 3 时的 (1/2)ˣ", '0.125']] },
  expLive: { text: "随 b 变化的 y = bˣ。大于 1 时增长,小于 1 时衰减,恰为 1 时是常数 1。", facts: st => { const b = M.b3(s(st, 'exp')); return [['b', f(b)], ['kind', b > 1.005 ? 'growth' : b < 0.995 ? 'decay' : 'constant']]; } },
  expIntercept: { text: "每个 bˣ 在 x = 0 时都为 1,因为 b⁰ = 1。对 a · bˣ,截距是 a。", facts: () => [['b⁰', '1']] },
  // 2.4
  shiftBase: { text: "y = 2ˣ 过点 (1, 2)。", facts: () => [["在 x = 1 处", `${2 ** M.X4}`]] },
  shiftLive: { text: "y = 2ˣ⁺ᵏ,由乘积律它等于 2ᵏ · 2ˣ。", facts: st => { const k = M.k4(s(st, 'shift')); return [['k', f(k)], ['2ᵏ', f(2 ** k)]]; } },
  shiftMoves: { text: "蓝色的变换向左平移 k;红色的变换向上伸长 2ᵏ 倍。两者得到同一条新曲线。", facts: st => { const k = M.k4(s(st, 'shift')); return [['left', f(k)], ["向上 ×", f(2 ** k)]]; } },
  // 2.5
  decayCurve: { text: `C(t) = ${M.C0}(1/2)^(t/${M.HALF}):t 年后剩余的碳-14 的百分数。`, facts: () => [['C(0)', `${M.C0}%`], ["每年的因数", f(0.5 ** (1 / M.HALF), 6)]] },
  decayHalves: { text: `经过 1、2 和 3 个半衰期(${M.HALF}、${2 * M.HALF} 和 ${3 * M.HALF} 年)后,分别剩下 50%、25% 和 12.5%。`, facts: () => [['half-life', `${M.HALF.toLocaleString('en-US')} yr`]] },
  decayNow: { text: "一份随时间变老的样品。测出剩余的百分数,再对 t 解 C(t),就得到它的年龄。", facts: st => { const a = M.age5(s(st, 'decay')); return [['age', `${Math.round(a).toLocaleString('en-US')} yr`], ['left', `${f(M.c14(a), 1)}%`]]; } },
  // 2.6
  residData: { text: "假设的细菌培养物计数,六小时内每小时一次。", facts: () => [["第 0 小时", `${M.COUNTS[0]}`], ["第 6 小时", `${M.COUNTS[6]}`]] },
  residLin: { text: `最小二乘直线 ŷ = ${f(L.a)} + ${f(L.b)}x。它没能跟上数据的弯曲。`, facts: () => [['slope', f(L.b)], ['intercept', f(L.a)]] },
  residExp: { text: `指数回归 ŷ = ${f(X.a)}(${f(X.b, 3)})ˣ。`, facts: () => [['a', f(X.a)], ['b', f(X.b, 3)]] },
  residPlotLin: { text: "直线的残差:两端为正,中间为负。出现规律,说明存在更好的模型。", facts: () => [["第 3 小时", f(M.RES_LIN[3], 1)], ["第 6 小时", f(M.RES_LIN[6], 1)]] },
  residPlotExp: { text: "指数模型的残差,刻度细了十倍:很小,且没有规律。这个模型是合适的。", facts: () => [['largest', f(Math.max(...M.RES_EXP.map(Math.abs)), 1)]] },
  // 2.7
  compX: { text: "输入,在最上面一行。", facts: st => [['x', f(M.x7(s(st, 'comp')))]] },
  compG: { text: "g(x) = x − 1,先作用:每个输入向左移 1。", facts: st => { const x = M.x7(s(st, 'comp')); return [['g(x)', f(M.g7(x))]]; } },
  compF: { text: "f(u) = 2^u,作用于 g 的输出。合起来,f(g(x)) = 2^(x − 1)。", facts: st => { const x = M.x7(s(st, 'comp')); return [['f(g(x))', f(M.f7(M.g7(x)))], ['g(f(x))', f(M.g7(M.f7(x)))]]; } },
  // 2.8
  invF: { text: "f(x) = x²,定义域限制在 x ≥ 0:现在每个输出只来自一个输入。", facts: () => [['domain', "x ≥ 0"], ['range', "y ≥ 0"]] },
  invLeft: { text: "抛物线的左半边。加上它,每个正的高度都来自两个输入,x 和 −x,因此没有反函数。", facts: () => [['(−2)²', '4'], ['2²', '4']] },
  invInv: { text: "f⁻¹(x) = √x:受限的抛物线关于 y = x 的反射。", facts: () => [['domain', "x ≥ 0"], ['range', "y ≥ 0"]] },
  invLine: { text: "水平线 y = c 与 y = x² 相交于 x = ±√c:两个输入,一个输出。", facts: st => { const c = M.c8(s(st, 'inv')); return [['c', f(c)], ['x', `±${f(Math.sqrt(c))}`]]; } },
  invMirror: { text: "y = x,以及从 f 上的 (√c, c) 到 f⁻¹ 上的 (c, √c) 的连线:同一对点,坐标交换。", facts: st => { const c = M.c8(s(st, 'inv')); return [["在 f 上", `(${f(Math.sqrt(c))}, ${f(c)})`], ["在 f⁻¹ 上", `(${f(c)}, ${f(Math.sqrt(c))})`]]; } },
  // 2.9
  scaleExp: { text: "指数线:log₁₀ c,从 0 到 3,等距排列。", facts: () => [["log₁₀ 1", '0'], ["log₁₀ 1000", '3']] },
  scaleLog: { text: "对数刻度:1 到 10、10 到 100、100 到 1000 的长度相等,2 位于 log₁₀ 2 ≈ 0.301 处。", facts: () => [["log₁₀ 2", f(Math.log10(2), 3)], ["log₁₀ 5", f(Math.log10(5), 3)]] },
  scaleMark: { text: "对数刻度上的值 c,以及它上方的指数:当且仅当 u = log₁₀ c 时,c = 10^u。", facts: st => { const u = M.u9(s(st, 'scale')); return [['u', f(u, 3)], ["c = 10^u", f(10 ** u)]]; } },
  // 2.10
  swapExp: { text: "y = 2ˣ。水平渐近线 y = 0 成为反函数的垂直渐近线 x = 0。", facts: () => [['domain', "全体实数"], ['range', "y > 0"]] },
  swapLog: { text: "y = log₂ x,2ˣ 的反函数。", facts: () => [['domain', "x > 0"], ['range', "全体实数"]] },
  swapMirror: { text: "交换 x 和 y,就把每个点关于 y = x 反射。", facts: () => [['(3, 8)', '→ (8, 3)']] },
  swapPts: { text: "2ˣ 表格的各行。把每一对数交换,点就落到 y = log₂ x 上。", facts: st => { const w = M.w10(s(st, 'swap')); return [['progress', `${Math.round(w * 100)}%`]]; } },
  // 2.11
  logCurve: { text: "y = log₂ x:递增,凹向下,上方无界,但增长很慢。", facts: () => [["log₂ 1", '0'], ["log₂ 1024", '10']] },
  logAsym: { text: "y 轴,x = 0。当 x → 0⁺ 时,log₂ x → −∞;函数在 x ≤ 0 时没有定义。", facts: () => [["log₂ 0.25", '−2']] },
  logSteps: { text: "输入从 1 到 16,每次翻倍,输出每次增加 1:输入是乘性变化,输出是加性变化。", facts: () => [["输入的比", '× 2'], ["输出的差", '+ 1']] },
  logDot: { text: "x = 2^u 处的一点:它的高度是 u。", facts: st => { const u = M.u11(s(st, 'log')); return [['x', f(2 ** u)], ["log₂ x", f(u)]]; } },
  // 2.12
  lshiftBase: { text: "y = log₂ x 过 (2, 1)。", facts: () => [["log₂ 2", '1']] },
  lshiftLive: { text: "由乘积律,y = log₂(kx) = log₂ k + log₂ x。", facts: st => { const k = M.k12(s(st, 'lshift')); return [['k', f(k)], ["log₂ k", f(Math.log2(k))]]; } },
  lshiftMoves: { text: "蓝色的变换向 y 轴方向压缩为 1/k;红色的变换向上抬高 log₂ k。两者得到同一条新曲线。", facts: st => { const k = M.k12(s(st, 'lshift')); return [["向内压缩到", `x = ${f(M.X12 / k)}`], ["向上平移", f(Math.log2(k))]]; } },
  // 2.13
  solveCurve: { text: `y = ${M.A13} · 2ˣ:始终递增,所以每个正的水平只被取到恰好一次。`, facts: () => [["x = 0 时的 y", `${M.A13}`]] },
  solveLevel: { text: "水平线 y = c:方程的右边。", facts: st => [['c', f(M.c13(s(st, 'solve')))]] },
  solveRoot: { text: `交点:当且仅当 x = log₂(c/3) 时,3 · 2ˣ = c。`, facts: st => { const c = M.c13(s(st, 'solve')); return [['c', f(c)], ['x', f(M.solve13(c), 3)]]; } },
  solveSet: { text: "曲线在水平线上方的部分:3 · 2ˣ > c 的解集,是交点右侧的一个区间。", facts: st => [["x >", f(M.solve13(M.c13(s(st, 'solve'))), 3)]] },
  // 2.14
  lmData: { text: "假设数据:一位打字员练习 8 周中每周后的速度。", facts: () => [["第 1 周", `${M.WPM[0]} wpm`], ["第 8 周", `${M.WPM[7]} wpm`]] },
  lmFit: { text: `对数回归:ŷ = ${f(M.LOG14.a)} + ${f(M.LOG14.b)} ln x。x 每翻一倍,增加的量相同。`, facts: () => [['a', f(M.LOG14.a)], ['b', f(M.LOG14.b)]] },
  lmPredict: { text: "模型在第 x 周的预测值。", facts: st => { const x = M.x14(s(st, 'lmodel')); return [['week', f(x, 1)], ['ŷ', `${f(M.logHat(x), 1)} wpm`]]; } },
  // 2.15
  semiLinear: { text: "计数画在普通坐标轴上,并画出指数模型:一条向上弯曲的曲线。", facts: () => [['a', f(X.a)], ['b', f(X.b, 3)]] },
  semiLog: { text: "同样的计数,竖直轴取对数刻度:10、100、1000 等距排列。", facts: () => [["log₁₀ 52", f(Math.log10(M.COUNTS[0]), 3)], ["log₁₀ 834", f(Math.log10(M.COUNTS[6]), 3)]] },
  semiLine: { text: "模型在半对数纸上是一条直线:斜率 log₁₀ b,截距 log₁₀ a。", facts: () => [['slope', f(X.lb, 4)], ['intercept', f(X.la, 4)]] },
  semiDot: { text: "模型的某一时刻,画在两张图上。", facts: st => { const x = M.x15(s(st, 'semi')), y = M.expHat(x); return [['x', f(x)], ['ŷ', f(y, 1)], ["log₁₀ ŷ", f(Math.log10(y), 3)]]; } },
};
