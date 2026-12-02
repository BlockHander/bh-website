// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every number comes from model.js.
import * as M from './model.js';
import { SPOT } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 2) => { const a = Math.abs(x).toFixed(n); return (x < 0 && +a ? '−' : '') + a; };
const g = (x, n = 3) => { const r = +x.toFixed(n); return (r < 0 ? '−' : '') + Math.abs(r); };   // trailing zeros dropped
// the camera: aimed at a page's sheet (dx, dy from its centre), from az/el degrees, dist metres
const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 3 } = {}) => ({ target: [SPOT[k][0] + dx, SPOT[k][1] + dy, 0], az, el, dist: dist * 1.38 });
const rows = (head, list) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${list.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const sign = v => v > 0 ? '+' : '−';
const [X6, Y6] = M.WIN6;
const FIN = M.FIN12, DOMF = M.dom12(FIN), RANF = M.range12(FIN);

export const PAGES = [
  {
    kicker: "第1章", title: "多项式函数与有理函数", sub: "输出如何随输入变化",
    body: `
      <p class="lede">函数把每个输入与一个输出配成一对。预备微积分要问的是:随着输入的变化,输出怎样<b>变化</b>:在哪里上升、在哪里下降,有多快,以及在很远的地方会发生什么。</p>
      <p>图像是三次函数 ${tex.inline(String.raw`p(x) = \tfrac{1}{2}(x + 2)(x - 1)(x - 3)`)}。它的因式显示了它的<b>零点</b> ${M.ZEROS0.map(z => g(z)).join(', ')},即它与 <i>x</i> 轴相交之处。红色<b>割线</b>沿曲线滑动;它的斜率就是在其区间上的<b>平均变化率</b>。在 [${M.EX0[0]}, ${M.EX0[1]}] 上:</p>
      <div class="eq">${tex(String.raw`\frac{p(${M.EX0[1]}) - p(${M.EX0[0]})}{${M.EX0[1]} - ${M.EX0[0]}} = \frac{${g(M.p0(M.EX0[1]))} - ${g(M.p0(M.EX0[0]))}}{${M.EX0[1] - M.EX0[0]}} = ${g(M.aroc(M.p0, ...M.EX0))}`)}</div>
      <p>本章是 AP Precalculus 的第 1 单元,也是考试中最大的单元(约占 30–40%)。它为<b>多项式</b>函数(<i>x</i> 的幂之和)和<b>有理</b>函数(一个多项式除以另一个)备好工具:变化率、零点、端点行为、渐近线与空洞、变换,最后是选择并建立函数来为真实数据建模。</p>
`,
    cam: cam('open', 15, { az: -10, el: 5 }), lit: 'sec0', look: {}, scene: 'open',
    fig: "一个三次函数、它的零点和一条割线",
  },
  {
    kicker: '1.1', title: "一同变化", sub: "输入与输出,一起变化",
    body: `
      <p class="lede">函数 <i>f</i> 把每个输入 <i>x</i> 送到一个输出 <i>f</i>(<i>x</i>)。输入一变化,输出也随之变化,二者同步。图像把两者同时画出:输入沿 <i>x</i> 轴,输出是高度。</p>
      <p>让 <i>x</i> 移动,跟着 ${tex.inline("f(x) = x^3 - 3x")} 上的点看。它的灰色引线把输入向下送到 <i>x</i> 轴,把输出横向送到 <i>y</i> 轴。</p>
      ${rows(["<i>x</i>", ...M.TABLE1.map(x => g(x))], [["<i>f</i>(<i>x</i>)", ...M.TABLE1.map(x => g(M.f1(x)))]])}
      <p>如果在某个区间内,输入增大时输出总是增大,即区间内所有 <i>a</i> &lt; <i>b</i> 都有 <i>f</i>(<i>a</i>) &lt; <i>f</i>(<i>b</i>),就说 <i>f</i> 在该区间上<b>递增</b>。如果输出总是减小,就是<b>递减</b>。这里 <i>f</i> 在 <i>x</i> &lt; ${M.TURN1[0]} 时递增(红色),在 ${M.TURN1[0]} 和 ${M.TURN1[1]} 之间递减(蓝色),在 ${M.TURN1[1]} 之后又递增。</p>
      <p>图像在 <i>x</i> 轴上方的地方输出为<b>正</b>,在下方的地方输出为<b>负</b>。它在<b>零点</b>处变号,零点就是使 <i>f</i>(<i>x</i>) = 0 的输入:这里是 0 和 ±√3 ≈ ±${f(M.ZERO1)}。</p>
      <p>在实际情境中,同样的词也适用:以恒定的速率往花瓶里倒水,水深在瓶子窄的地方增加得快,在宽的地方增加得慢。水深对体积的图像,就是这两个量如何一同变化的图画。</p>
`,
    cam: cam('tandem', 14.5, { az: 8 }), lit: 'tdPt', look: {}, scene: 'tandem',
    fig: "一个输入和它的输出",
  },
  {
    kicker: '1.2', title: "变化率", sub: "割线的斜率,与某一点处的斜率",
    body: `
      <p class="lede"><i>f</i> 在 [<i>a</i>, <i>b</i>] 上的<b>平均变化率</b>,是输出的变化量除以输入的变化量:即从 (<i>a</i>, <i>f</i>(<i>a</i>)) 到 (<i>b</i>, <i>f</i>(<i>b</i>)) 的割线的斜率。</p>
      <div class="eq">${tex(String.raw`\frac{f(b) - f(a)}{b - a}`)}</div>
      <p><b>某一点处的变化率</b>,可以用该点周围越来越小的区间上的平均变化率来近似。对于 <i>x</i> = ${M.A2} 处的 ${tex.inline(String.raw`f(x) = \tfrac{1}{2}x^2`)},取 [${M.A2} − <i>h</i>, ${M.A2}](蓝色)和 [${M.A2}, ${M.A2} + <i>h</i>](红色)上的割线:</p>
      ${rows(["<i>h</i>", ...M.HS2.map(h => g(h))], [['left', ...M.HS2.map(h => g(M.aroc(M.f2, M.A2 - h, M.A2), 4))], ['right', ...M.HS2.map(h => g(M.aroc(M.f2, M.A2, M.A2 + h), 4))]])}
      <p>两列数从两侧逼近 ${M.RATE2}:<i>x</i> = ${M.A2} 处的变化率是 ${M.RATE2},即虚线切线的斜率。在 <i>x</i> = ${M.B2} 处做同样的计算,得到 ${M.RATE2B}。</p>
      <p>两者比较:${M.A2} 处的变化率大于 ${M.B2} 处的变化率,所以 <i>x</i> 增大时图像越来越陡。有两个联系要记住:</p>
      <ul class="rules">
        <li>变化率为正,说明 <i>f</i> 在那里递增;为负,则递减;</li>
        <li>变化率递增的地方,图像<b>凹向上</b>(向上弯曲,就像这条曲线);变化率递减的地方,则<b>凹向下</b>。</li>
      </ul>
`,
    cam: cam('rates', 14.5, { az: -8 }), lit: 'rtSec', look: {}, scene: 'rates',
    fig: "割线从两侧逼近",
  },
  {
    kicker: '1.3', title: "线性函数与二次函数的变化率", sub: "恒定的变化,与匀速变化的变化",
    body: `
      <p class="lede">让输入按相等的量递增,观察输出。变化的规律可以区分线性函数与二次函数。</p>
      ${rows(["<i>x</i>", ...M.XS3.map(String)], [["2<i>x</i> + 1", ...M.XS3.map(x => g(M.L3(x)))], ['change', ...M.D1L.map(d => sign(d) + Math.abs(d))], ["<i>x</i>² − 4<i>x</i> + 5", ...M.XS3.map(x => g(M.Q3(x)))], ['change', ...M.D1Q.map(d => sign(d) + Math.abs(d))], ["变化的变化", ...M.D2Q.map(d => sign(d) + Math.abs(d))]])}
      <p><b>线性</b>:每个区间上的平均变化率都相同,就是斜率 ${M.D1L[0]}。相等的输入步长给出相等的输出变化。</p>
      <p><b>二次</b>:在长度相等的连续区间上,平均变化率是 ${M.D1Q.map(d => g(d)).join(', ')}。它们不是常数,但以恒定的速率变化,每步变化 ${M.D2Q[0]}。对于步长为 1 的 ${tex.inline("ax^2 + bx + c")},这个常数是 2<i>a</i>。</p>
      <p>变化率还能确定顶点。到 <i>x</i> = 2 为止它们是负的(函数递减),之后是正的(递增),所以最小值在 <i>x</i> = 2 处。因为变化率递增,抛物线凹向上;若 <i>a</i> &lt; 0,它们就会递减,抛物线就凹向下。</p>
`,
    cam: cam('linquad', 18.5, { az: 6, dy: 0.2 }), lit: 'lqQSteps', look: {}, scene: 'linquad',
    fig: "相等的步长,两种规律",
  },
  {
    kicker: '1.4', title: "多项式函数与变化率", sub: "转折点、拐点、全局极值",
    body: `
      <p class="lede"><b>多项式函数</b>是 ${tex.inline(String.raw`p(x) = a_n x^n + a_{n-1}x^{n-1} + \dots + a_1 x + a_0`)},系数为实数,且 <i>a<sub>n</sub></i> ≠ 0。它的<b>次数</b>是 <i>n</i>,<i>a<sub>n</sub></i> 是<b>首项系数</b>。非零常数是 0 次多项式。</p>
      <p>图像是 ${tex.inline(String.raw`p(x) = \tfrac{1}{4}x^4 - 2x^2 + 1`)}。红线随着曲线的斜率移动,即它的变化率:</p>
      <ul class="rules">
        <li><b>局部最大值</b>在变化率由正变负之处:(${M.MAX4}, ${g(M.VMAX4)});</li>
        <li><b>局部最小值</b>在变化率由负变正之处:(${g(M.MIN4[0])}, ${g(M.VMIN4)}) 和 (${M.MIN4[1]}, ${g(M.VMIN4)});</li>
        <li><b>拐点</b>在变化率由递增变为递减,或反过来之处,所以凹凸性改变:在 <i>x</i> = ±2/√3 ≈ ±${f(M.INF4)} 处。</li>
      </ul>
      <p>函数取到的最小值 ${g(M.VMIN4)} 是它的<b>全局最小值</b>。偶数次多项式总有全局最大值或全局最小值(当 <i>a<sub>n</sub></i> &gt; 0 时是最小值,如本例);奇数次多项式两者都没有,因为它的输出会趋向 ∞ 和 −∞。</p>
      <p>它的零点是 ±(√3 − 1) ≈ ±${f(M.ZEROS4[2])} 和 ±(√3 + 1) ≈ ±${f(M.ZEROS4[3])}。非常数多项式的任意两个不同实零点之间,都有一个局部最大值或最小值:这里依次是 ${g(M.MIN4[0])} 处的最小值、${M.MAX4} 处的最大值、${M.MIN4[1]} 处的最小值。</p>
`,
    cam: cam('polyrate', 15, { az: -6 }), lit: 'p4Tan', look: {}, scene: 'polyrate',
    fig: "四次函数的转折点",
  },
  {
    kicker: '1.5', title: "多项式函数与复零点", sub: "n 次多项式有 n 个零点,按重数计",
    body: `
      <p class="lede">一个 <i>n</i> 次多项式恰有 <i>n</i> 个复零点(按重数计)。有些可能是实数,有些不是。</p>
      <p>取 ${tex.inline(String.raw`p(x) = \tfrac{1}{10}(x + 2)^2(x - 1)(x^2 + 1)`)},次数为 2 + 1 + 2 = ${M.DEG5}。它的零点:</p>
      ${rows(['zero', 'multiplicity', "在图像上"], [['−2', '2', "与 <i>x</i> 轴相切,不穿过"], ['1', '1', "穿过 <i>x</i> 轴"], ["<i>i</i>, −<i>i</i>", "各 1 个", "没有 <i>x</i> 截距:不是实数"]])}
      <ul class="rules">
        <li><i>a</i> 是 <i>p</i> 的零点,当且仅当 (<i>x</i> − <i>a</i>) 是 <i>p</i>(<i>x</i>) 的因式;当 <i>a</i> 为实数时,(<i>a</i>, 0) 是一个 <i>x</i> 截距。</li>
        <li>若 (<i>x</i> − <i>a</i>) 出现 <i>k</i> 次,则 <i>a</i> 的<b>重数</b>为 <i>k</i>。在重数为偶数的实零点处,图像与坐标轴相切后折回;重数为奇数时,图像穿过坐标轴。</li>
        <li>系数为实数时,非实零点<b>成共轭对</b>出现:若 <i>a</i> + <i>bi</i> 是零点,则 <i>a</i> − <i>bi</i> 也是。</li>
      </ul>
      <p>图中把最后一个因式换成 ${tex.inline("x^2 + q")},并滑动 <i>q</i>。当 <i>q</i> &lt; 0 时,它的零点 ±√(−<i>q</i>) 是实数,是两个红色的 <i>x</i> 截距;在 <i>q</i> = 0 时它们相遇,随后一起离开实轴,沿虚轴一上一下,成为 ±<i>i</i>√<i>q</i>。次数和零点的个数始终不变。</p>
      <p><b>偶函数与奇函数。</b>若对每个 <i>x</i> 都有 <i>f</i>(−<i>x</i>) = <i>f</i>(<i>x</i>)(关于 <i>y</i> 轴对称),<i>f</i> 就是<b>偶</b>函数,如 1.4 中的 ${tex.inline(String.raw`\tfrac{1}{4}x^4 - 2x^2 + 1`)};若 <i>f</i>(−<i>x</i>) = −<i>f</i>(<i>x</i>)(关于原点对称),就是<b>奇</b>函数,如 1.1 中的 ${tex.inline("x^3 - 3x")}。只含偶次幂的多项式是偶函数,只含奇次幂的是奇函数。</p>
`,
    cam: cam('complex', 20, { az: 6, dx: 0.3 }), lit: 'cxPair', look: {}, scene: 'complex',
    fig: "实零点与一对共轭复零点",
  },
  {
    kicker: '1.6', title: "多项式函数与端点行为", sub: "在很远的地方,只有首项起作用",
    body: `
      <p class="lede">函数的<b>端点行为</b>是指当 <i>x</i> → ∞ 和 <i>x</i> → −∞ 时它的输出会怎样。对多项式来说,它只由首项决定。</p>
      <p>红色曲线是 ${tex.inline('p(x) = -x^3 + 3x^2 + x - 3 = -(x + 1)(x - 1)(x - 3)')}。它所在的窗口放大到原来的 ${M.ZOOM6} 倍再缩回:注意看坐标轴上的数字。缩小来看,零点挤到原点附近,起伏消失,曲线贴在它的首项 ${tex.inline('-x^3')}(蓝色)上。在 <i>x</i> = ${X6 * M.ZOOM6} 处,<i>p</i>(<i>x</i>) 是 −<i>x</i>³ 的 ${f(M.p6(X6 * M.ZOOM6) / M.lead6(X6 * M.ZOOM6), 3)} 倍。</p>
      <div class="eq">${tex(String.raw`\begin{aligned} \lim_{x\to\infty} p(x) &= -\infty \\ \lim_{x\to -\infty} p(x) &= \infty \end{aligned}`)}</div>
      ${rows(['', "<i>a<sub>n</sub></i> &gt; 0", "<i>a<sub>n</sub></i> &lt; 0"], [["<i>n</i> 为偶数", "两端都向上", "两端都向下"], ["<i>n</i> 为奇数", "左端向下,右端向上", "左端向上,右端向下"]])}
      <p>原因是:${tex.inline(String.raw`p(x) = -x^3\left(1 - \tfrac{3}{x} - \tfrac{1}{x^2} + \tfrac{3}{x^3}\right)`)},而方括号里 1 之后的每一项,在 |<i>x</i>| 增大时都趋于 0。极限记号读作“当 <i>x</i> 无限增大时,<i>p</i>(<i>x</i>) 无限减小”。</p>
`,
    cam: cam('endpoly', 14.5, { az: -6 }), lit: 'endP', look: {}, scene: 'endpoly',
    fig: "缩小到首项",
  },
  {
    kicker: '1.7', title: "有理函数与端点行为", sub: "首项之比",
    body: `
      <p class="lede"><b>有理函数</b>是多项式之比 ${tex.inline(String.raw`r(x) = \dfrac{p(x)}{q(x)}`)},其中 <i>q</i> 不是零多项式。在很远的地方,每个多项式都像它的首项,所以 <i>r</i> 就像这两个首项之比。</p>
      ${rows(['degrees', "水平渐近线", "在很远处"], [["分子次数 &lt; 分母次数", "<i>y</i> = 0", "3<i>x</i>/(<i>x</i>² + 1) ≈ 3/<i>x</i> → 0"], ["分子次数 = 分母次数", "<i>y</i> = 首项系数之比", "(2<i>x</i>² − 1)/(<i>x</i>² + 2) ≈ 2<i>x</i>²/<i>x</i>² = 2"], ["分子次数 &gt; 分母次数", "没有;表现得像多项式", "(<i>x</i>² + <i>x</i> + 1)/(<i>x</i> − 1) ≈ <i>x</i>²/<i>x</i> = <i>x</i>"]])}
      <p>在每一叶上,红点和蓝点分别向 −∞ 和 ∞ 跑去,最终贴近红色虚线。当次数相等时,${tex.inline(String.raw`r(100) = ${g(M.r7b(100), 4)}`)}:接近 2,但从下方永远达不到。</p>
      <div class="eq">${tex(String.raw`\lim_{x\to\pm\infty} \frac{2x^2 - 1}{x^2 + 2} = 2`)}</div>
      <p>当分子的次数恰好比分母高 1 时,图像趋近<b>斜渐近线</b>,即一条直线 <i>y</i> = <i>mx</i> + <i>b</i>,可由除法求得(1.11)。这里是 <i>y</i> = <i>x</i> + ${M.SLANT7[1]}。图像可以穿过水平渐近线或斜渐近线;渐近线只描述两端。</p>
`,
    cam: cam('endrat', 19.5, { az: 6, dy: 0.1 }), lit: 'erEq', look: {}, scene: 'endrat',
    fig: "三种次数情形",
  },
  {
    kicker: '1.8', title: "有理函数与零点", sub: "分子为零而分母不为零之处",
    body: `
      <p class="lede">${tex.inline(String.raw`r(x) = \dfrac{p(x)}{q(x)}`)} 的实零点,就是分子 <i>p</i> 的实零点中位于 <i>r</i> 的定义域内的那些:即 <i>p</i> 为 0 而 <i>q</i> 不为 0 的输入。</p>
      <p>对于 ${tex.inline(String.raw`r(x) = \dfrac{(x + 2)(x - 1)}{(x + 1)(x - 3)}`)},零点是 ${M.ZEROS8.map(z => g(z)).join(' and ')}。输入 ${M.VA8.map(z => g(z)).join(' and ')} 不在定义域内:在那里分母为 0,图像有垂直渐近线(1.9)。</p>
      <p>输出只可能在零点处或 <i>r</i> 无定义之处变号。所以这四个输入把数轴分成几个区间,在每个区间里取一个测试输入,就得到整个区间上的符号:</p>
      ${rows(['interval', "<i>x</i> &lt; −2", "−2 &lt; <i>x</i> &lt; −1", "−1 &lt; <i>x</i> &lt; 1", "1 &lt; <i>x</i> &lt; 3", "<i>x</i> &gt; 3"], [["测试 <i>x</i>", ...M.TEST8.map(x => g(x))], ["<i>r</i>(<i>x</i>)", ...M.TEST8.map(x => g(M.r8(x), 2))], ['sign', ...M.TEST8.map(x => sign(M.r8(x)))]])}
      <p>这样就解出了不等式。${tex.inline(String.raw`r(x) \ge 0`)} 的解在图像位于坐标轴上或其上方的地方,即红色部分:<i>x</i> ≤ −2,或 −1 &lt; <i>x</i> ≤ 1,或 <i>x</i> &gt; 3。零点包含在内(那里 <i>r</i> = 0);渐近线则永远不包含。</p>
      <p>分子的零点若同时也是分母的零点,就不是 <i>r</i> 的零点。它对应的是空洞或渐近线(1.10)。</p>
`,
    cam: cam('ratzero', 16, { az: -6 }), lit: 'r8Zeros', look: {}, scene: 'ratzero',
    fig: "零点与符号表",
  },
  {
    kicker: '1.9', title: "有理函数与垂直渐近线", sub: "分母为零,并且一直为零",
    body: `
      <p class="lede">若 <i>a</i> 是分母的实零点而不是分子的零点,或者它作为分母的零点重数更高,则直线 <i>x</i> = <i>a</i> 是 <i>r</i> 的<b>垂直渐近线</b>。在它附近,输出无限增大。</p>
      <p>对于 ${tex.inline(String.raw`r(x) = \dfrac{4}{(x + 1)(x - 2)^2}`)},分母在 ${M.VA9.map(z => g(z)).join(' and ')} 处为 0,而分子从不为 0:</p>
      ${rows(["<i>x</i>", '−1.01', '−0.99', '1.99', '2.01'], [["<i>r</i>(<i>x</i>)", ...[-1.01, -0.99, 1.99, 2.01].map(x => g(M.r9(x), 0))]])}
      <div class="eq">${tex(String.raw`\begin{aligned} \lim_{x\to -1^-} r(x) &= -\infty \\ \lim_{x\to -1^+} r(x) &= \infty \\ \lim_{x\to 2^\pm} r(x) &= \infty \end{aligned}`)}</div>
      <p>每一侧的符号由各因式决定。在 <i>x</i> = −1 附近,因式 <i>x</i> + 1 变号,所以两侧的走向相反。在 <i>x</i> = 2 附近,该因式是平方,两侧都为正,所以两侧都向上。奇重数:方向相反;偶重数:方向相同。</p>
      <p>${tex.inline(String.raw`\lim_{x\to a^+}`)} 表示 <i>x</i> 从右侧趋近 <i>a</i>,取大于 <i>a</i> 的值;${tex.inline(String.raw`\lim_{x\to a^-}`)} 则从左侧趋近。</p>
`,
    cam: cam('vasym', 15, { az: 8 }), lit: 'vaEven', look: {}, scene: 'vasym',
    fig: "奇重数与偶重数的渐近线",
  },
  {
    kicker: '1.10', title: "有理函数与空洞", sub: "一个被约去的因式",
    body: `
      <p class="lede">若 <i>a</i> 同时是分子和分母的零点,并且它在分子中的重数不小于在分母中的重数,则图像在 <i>x</i> = <i>a</i> 处有一个<b>空洞</b>:缺失了一个点。</p>
      <div class="eq">${tex(String.raw`\begin{aligned} r(x) &= \frac{x^2 + x - 6}{x^2 - x - 2} \\ &= \frac{(x - 2)(x + 3)}{(x - 2)(x + 1)} \\ &= \frac{x + 3}{x + 1}, \quad x \ne 2 \end{aligned}`)}</div>
      <p>因式 <i>x</i> − 2 在分子和分母中各出现一次,被约去,所以 <i>x</i> = ${M.HOLE10[0]} 是一个空洞。它的高度就是化简后的形式在那里给出的值,也是两侧趋近的极限:</p>
      <div class="eq">${tex(String.raw`\lim_{x\to 2} r(x) = \frac{2 + 3}{2 + 1} = \frac{5}{3}`)}</div>
      <p>因式 <i>x</i> + 1 没有被约去,所以 <i>x</i> = ${M.VA10} 是垂直渐近线;分子留下 <i>x</i> + 3,所以 <i>x</i> = ${M.ZERO10} 是唯一的零点。注意 2 不是零点,尽管它使分子为 0。</p>
      <p>若分母中的重数更高,约分后分母里还留有一个因式,结果就是渐近线而不是空洞:${tex.inline(String.raw`\dfrac{x - 2}{(x - 2)^2} = \dfrac{1}{x - 2}`)} 在 <i>x</i> = 2 处有垂直渐近线。</p>
`,
    cam: cam('holes', 15.5, { az: -8 }), lit: 'hlHole', look: {}, scene: 'holes',
    fig: "(2, 5/3) 处的一个空洞",
  },
  {
    kicker: '1.11', title: "多项式与有理表达式的等价表示", sub: "因式分解形式、标准形式、除法形式、展开形式",
    body: `
      <p class="lede">同一个函数可以有几种写法。每种形式都显示出其他形式隐藏的信息。</p>
      <ul class="rules">
        <li><b>标准形式</b> ${tex.inline("x^3 - 2x^2 - 5x + 6")} 显示首项(端点行为)和 <i>y</i> 截距 6。</li>
        <li><b>因式分解形式</b> ${tex.inline("(x + 2)(x - 1)(x - 3)")} 显示零点,对有理函数还显示渐近线和空洞。</li>
      </ul>
      <p><b>多项式长除法</b>把有理函数改写成多项式加上余式分数。用 ${tex.inline("x - 1")} 除 ${tex.inline("x^2 + x + 1")}:<i>x</i>(<i>x</i> − 1) 减去 <i>x</i>² − <i>x</i>,剩下 2<i>x</i> + 1;2(<i>x</i> − 1) 减去 2<i>x</i> − 2,剩下 ${M.REM11}。</p>
      <div class="eq">${tex(String.raw`\begin{gathered} x^2 + x + 1 = (x - 1)(x + ${M.Q11[1]}) + ${M.REM11} \\ \frac{x^2 + x + 1}{x - 1} = x + ${M.Q11[1]} + \frac{${M.REM11}}{x - 1} \end{gathered}`)}</div>
      <p>当 |<i>x</i>| 增大时,余式项(蓝色的间隙)趋于 0,所以商 <i>y</i> = <i>x</i> + ${M.Q11[1]} 就是斜渐近线。一般地,若 <i>p</i> = <i>q</i>·<i>s</i> + <i>t</i>,则 <i>p</i>/<i>q</i> = <i>s</i> + <i>t</i>/<i>q</i>。余式为 0,说明除式是一个因式。</p>
      <p><b>二项式定理</b>用帕斯卡三角形第 <i>n</i> 行的数展开 ${tex.inline("(a + b)^n")},每个数都是它上方两数之和:</p>
      <div class="eq">${tex(String.raw`(a + b)^n = \sum_{k=0}^{n} \binom{n}{k} a^{n-k} b^k`)}</div>
      <p>第 ${M.BIN11} 行是 ${M.PASCAL[M.BIN11].join(', ')},所以 ${tex.inline(String.raw`(x + ${M.B11})^${M.BIN11} = x^3 + 3x^2(${M.B11}) + 3x(${M.B11})^2 + ${M.B11}^3 = x^3 + ${M.binTerms(M.BIN11, M.B11)[1]}x^2 + ${M.binTerms(M.BIN11, M.B11)[2]}x + ${M.binTerms(M.BIN11, M.B11)[3]}`)}。</p>
`,
    cam: cam('equiv', 21, { az: 6, dx: 0.1 }), lit: 'eqGap', look: {}, scene: 'equiv',
    fig: "除法,与帕斯卡三角形",
  },
  {
    kicker: '1.12', title: "函数的变换", sub: "平移、伸缩与反射",
    body: `
      <p class="lede">可以从母函数 <i>f</i> 出发,通过平移和伸缩它的图像来构造新函数。红色的图像是 ${tex.inline(String.raw`g(x) = a\,f\big(b(x - h)\big) + k`)},由 [−2, 2] 上的灰色 ${tex.inline("f(x) = x^3 - 3x")} 构造而成;图中依次改变 <i>h</i>、<i>k</i>、<i>a</i> 和 <i>b</i>。</p>
      ${rows(['form', "<i>f</i> 的图像"], [["<i>f</i>(<i>x</i>) + <i>k</i>", "沿竖直方向平移 <i>k</i>(<i>k</i> &gt; 0 时向上)"], ["<i>f</i>(<i>x</i> − <i>h</i>)", "沿水平方向平移 <i>h</i>(<i>h</i> &gt; 0 时向右);<i>f</i>(<i>x</i> + <i>h</i>) 则向左移"], ["<i>a</i>·<i>f</i>(<i>x</i>)", "沿竖直方向伸缩 |<i>a</i>| 倍;<i>a</i> &lt; 0 时关于 <i>x</i> 轴反射"], ["<i>f</i>(<i>bx</i>)", "沿水平方向伸缩为原来的 1/|<i>b</i>|;<i>b</i> &lt; 0 时关于 <i>y</i> 轴反射"]])}
      <p>加法类的改变是平移,乘法类的改变是伸缩。在 <i>f</i> 外面的改变作用于输出,效果和字面一致;在里面的改变作用于输入,效果相反:<i>x</i> − ${FIN.h} 向右移,而 <i>b</i> = ${FIN.b} 把图像压缩到一半宽。</p>
      <p>定义域和值域随图像一起移动。在图中演示结束时,<i>h</i> = ${FIN.h},<i>k</i> = ${FIN.k},<i>a</i> = ${FIN.a},<i>b</i> = ${FIN.b}:</p>
      <div class="eq">${tex(String.raw`g(x) = ${FIN.a}\,f\big(${FIN.b}(x - ${FIN.h})\big) + ${FIN.k}`)}</div>
      <p>定义域 [−2, 2] 被压缩为原来的 1/${FIN.b},并平移 ${FIN.h}:[${g(DOMF[0])}, ${g(DOMF[1])}]。值域 [−2, 2] 被拉伸为原来的 ${FIN.a} 倍,并向上平移 ${FIN.k}:[${g(RANF[0])}, ${g(RANF[1])}]。坐标轴上的蓝色条显示了这两者。</p>
`,
    cam: cam('transform', 15, { az: -6, dy: 0.2 }), lit: 'tfLive', look: {}, scene: 'transform',
    fig: "g(x) = a·f(b(x − h)) + k",
  },
  {
    kicker: '1.13', title: "函数模型的选择与假设的说明", sub: "哪一类函数拟合得好,在什么定义域上",
    body: `
      <p class="lede">为数据建模时,要选择变化规律与数据相符的那一类函数,然后说明所作的假设,以及模型在什么定义域上有意义。</p>
      <p>一个球被向上抛出;每秒测一次它的高度(假设数据):</p>
      ${rows(["<i>t</i> (s)", ...M.T13.map(String)], [["<i>h</i> (m)", ...M.H13.map(h => g(h))], ['change', ...M.D1_13.map(d => g(d))], ["变化的变化", ...M.D2_13.map(d => g(d))]])}
      <p>一阶差分不是常数,所以线性模型是错的:过前两点的虚线在 <i>t</i> = 4 时预测 ${g(M.lin13(4))} m,而测得的是 ${g(M.H13[4])} m。二阶差分是常数 ${g(M.D2_13[0])},所以二次函数恰好拟合:</p>
      <div class="eq">${tex(String.raw`h(t) = -5t^2 + 20t + 1`)}</div>
      <ul class="rules">
        <li><b>线性</b>:变化率大致恒定;</li>
        <li><b>二次</b>:变化率以大致恒定的速率变化,或数据先升后降,关于某个极值对称;</li>
        <li><b>三次</b>或更高次:转折更多,或变化率自身的变化率也在变化;</li>
        <li><b>分段</b>:输入的不同区段有不同的规律;</li>
        <li><b>有理</b>:成反比的量,或者趋于某个值而趋平的量。</li>
      </ul>
      <p><b>假设。</b>这个模型忽略空气阻力,并且只在球在空中时成立:从抛出到 <i>h</i>(<i>t</i>) = 0,即 0 ≤ <i>t</i> ≤ ${f(M.LAND13)}。在这个定义域之外,它的输出(负的高度)没有意义。</p>
`,
    cam: cam('select', 14.5, { az: 6 }), lit: 'selModel', look: {}, scene: 'select',
    fig: "失败的直线,拟合的抛物线",
  },
  {
    kicker: '1.14', title: "函数模型的建立与应用", sub: "从情境到函数,再回到情境",
    body: `
      <p class="lede">建立模型,就是为输入命名,根据情境的几何关系或规则把输出用它表示出来,并找出情境所允许的定义域。然后模型就能回答问题。</p>
      <p>在一张 ${M.L14} × ${M.W14} 英寸的纸片四角各剪去一个 <i>x</i> × <i>x</i> 的正方形,再把四边折起。盒子深 <i>x</i>,长 ${M.L14} − 2<i>x</i>,宽 ${M.W14} − 2<i>x</i>:</p>
      <div class="eq">${tex(String.raw`\begin{gathered} V(x) = x(${M.L14} - 2x)(${M.W14} - 2x) \\ ${M.DOM14[0]} < x < ${M.DOM14[1]} \end{gathered}`)}</div>
      <p>定义域由情境决定:剪下的部分必须有正的大小,而 ${M.W14} 英寸的那条边在 <i>x</i> = ${M.DOM14[1]} 时用尽。三次函数的其他表现(之外的负体积)不在模型之内。</p>
      <ul class="rules">
        <li><b>最大的盒子</b>:由图像(或计算器)可知,最大值出现在 <i>x</i> ≈ ${f(M.XMAX14)} in,<i>V</i> ≈ ${f(M.VMAX14, 1)} in³。</li>
        <li><b>${M.GOAL14} in³ 的盒子</b>:解 <i>V</i>(<i>x</i>) = ${M.GOAL14}。一个解是精确的,<i>x</i> = ${g(M.SOL14[0])}:${g(M.SOL14[0])} · ${M.L14 - 2 * M.SOL14[0]} · ${M.W14 - 2 * M.SOL14[0]} = ${M.GOAL14}。另一个解是 <i>x</i> ≈ ${f(M.SOL14[1])}。</li>
      </ul>
      <p>其他模型也是这样建立的。<i>n</i> 次多项式可以过 <i>n</i> + 1 个输入互不相同的点来拟合;有理模型适合表示比值,比如平均成本 ${tex.inline(String.raw`C(n) = \dfrac{500 + 3n}{n}`)} 美元/件,它的水平渐近线 3 是固定的 $500 被摊薄之后每件的成本。回答问题时,一定要用情境的单位,并对照情境的限制来检验。</p>
`,
    cam: cam('model', 18.5, { az: -6, dx: 0.5 }), lit: 'mdBox', look: {}, scene: 'model',
    fig: "一个无盖的盒子和它的体积",
  },
];

const r = (x, n = 3) => g(x, n);
const sw = s => s.c;
export const PLATES = {
  // opener
  cubic0: { text: "3 次多项式:三个一次因式,所以有三个零点。它上升到局部最大值,下降到局部最小值,然后一直上升。", facts: () => [['p(0)', r(M.p0(0))], ['degree', '3']] },
  zeros0: { text: "每个因式 x − a 在 x = a 处产生一个零点。图像在每个零点处都穿过 x 轴,因为每个零点的重数都是 1。", facts: () => M.ZEROS0.map(z => [`p(${g(z)})`, '0']) },
  sec0: { text: "过曲线在区间两端的两点的直线。它的斜率,即输出的变化量除以输入的变化量,就是那里的平均变化率。", facts: s => { const a = M.sec0(sw(s)), b = a + M.W0; return [['interval', `[${r(a, 2)}, ${r(b, 2)}]`], ['slope', r(M.aroc(M.p0, a, b), 2)]]; } },
  // 1.1
  tdUp: { text: "f 递增之处:输入越大,输出总是越大。", facts: () => [['increasing', `x < ${M.TURN1[0]}, x > ${M.TURN1[1]}`]] },
  tdDown: { text: "f 递减之处:从 (−1, 2) 下降到 (1, −2),输入越大,输出越小。", facts: () => [['decreasing', `${M.TURN1[0]} < x < ${M.TURN1[1]}`]] },
  tdPt: { text: "一个输入和它的输出。输入向右移动时,观察输出是升还是降。", facts: s => { const x = M.pt1(sw(s)); return [['x', r(x, 2)], ['f(x)', r(M.f1(x), 2)]]; } },
  // 1.2
  rtCurve: { text: "f(x) = x²/2。它在任意 x 处的变化率就是 x 本身,所以越往右越陡。", facts: () => [[`f(${M.A2})`, r(M.f2(M.A2))]] },
  rtPoint: { text: "要求变化率的点。只看一个点看不出变化;附近的点才能看出来。", facts: () => [['point', `(${M.A2}, ${r(M.f2(M.A2))})`]] },
  rtSec: { text: "[2 − h, 2] 和 [2, 2 + h] 上的割线。左侧斜率比 2 处的变化率略小,右侧略大;h 缩小时,两者都逼近。", facts: s => { const h = M.h2(sw(s)); return [['h', r(h)], ["左侧斜率", r(M.aroc(M.f2, M.A2 - h, M.A2))], ["右侧斜率", r(M.aroc(M.f2, M.A2, M.A2 + h))]]; } },
  rtTan: { text: "(2, 2) 处的切线,y = 2x − 2。它的斜率就是 x = 2 处的变化率。", facts: () => [['slope', `${M.RATE2}`]] },
  // 1.3
  lqLine: { text: "y = 2x + 1。它的图像是一条直线:处处变化率都是 2。", facts: () => [['slope', `${M.D1L[0]}`]] },
  lqQuad: { text: "y = x² − 4x + 5 = (x − 2)² + 1。它的顶点 (2, 1) 是变化量由负变正之处。", facts: () => [['vertex', '(2, 1)']] },
  lqLSteps: { text: "每段灰色是水平增量 1;每段红色是输出的变化量。在直线上它们都相等。", facts: () => [['changes', M.D1L.join(', ')]] },
  lqQSteps: { text: "在抛物线上,每一步的增量都多增加同样的量:二阶差分是常数。", facts: () => [['changes', M.D1Q.map(d => g(d)).join(', ')], ["变化的变化", `${M.D2Q[0]}`]] },
  // 1.4
  p4Curve: { text: "x⁴/4 − 2x² + 1,4 次偶函数。它的两端都上升,所以有全局最小值而没有全局最大值。", facts: () => [['degree', '4'], ["首项系数", '1/4']] },
  p4Ext: { text: "转折点。在每一点,变化率变号:在最大值处由正变负,在最小值处由负变正。", facts: () => [["局部最大值", `(${M.MAX4}, ${g(M.VMAX4)})`], ["全局最小值", `(±2, ${g(M.VMIN4)})`]] },
  p4Inf: { text: "拐点。变化率停止递减、开始递增(或反过来),所以图像由凹向下变为凹向上。", facts: () => [['x', `±${r(M.INF4)}`], ['y', r(M.p4(M.INF4))]] },
  p4Tan: { text: "移动点处的斜率:p 递增处为正,递减处为负,在每个转折点处为 0。", facts: s => { const x = M.x4(sw(s)); return [['x', r(x, 2)], ["变化率", r(M.r4(x), 2)]]; } },
  // 1.5
  cxCurve: { text: "末一个因式为 x² + q 的 5 次多项式。q = 1 时就是本页的例子;它的图像在 −2 处与坐标轴相切,在 1 处穿过。", facts: s => [['q', r(M.q5(sw(s)), 2)], ['degree', `${M.DEG5}`]] },
  cxReal: { text: "从不移动的零点:−2,来自平方的因式(相切),和 1(穿过)。它们也位于复平面的实轴上。", facts: () => M.REAL5.map(([z, k]) => [`x = ${g(z)}`, `multiplicity ${k}`]) },
  cxPair: { text: "x² + q 的零点。q < 0 时它们是实数,图像在那里穿过坐标轴;q > 0 时它们是一对共轭复数 ±i√q,图像永远碰不到它们。", facts: s => { const q = M.q5(sw(s)), { real, v } = M.pair5(q); return [['q', r(q, 2)], ['zeros', real ? `±${r(v, 2)}` : `±${r(v, 2)}i`]]; } },
  // 1.6
  endLead: { text: "首项 −x³。按 s 倍缩小,−x³ 变成 −(sx)³/s³ = −x³:在每个尺度下它看起来都一样。", facts: () => [["x → ∞", '−∞'], ["x → −∞", '∞']] },
  endP: { text: "当前缩放下的多项式。它的低次项比 x³ 增长得慢,所以缩小得足够远后,它们就消失在首项之中。", facts: s => { const z = M.zoom6(sw(s)); return [['window', `|x| ≤ ${r(X6 * z, 1)}`], ["边缘处的 p(x)/(−x³)", r(M.p6(X6 * z) / M.lead6(X6 * z), 3)]]; } },
  // 1.7
  erLow: { text: "3x/(x² + 1):分母比分子增长得快,所以两端的输出都趋向 0。", facts: s => { const x = M.far7(sw(s)); return [['x', `±${r(x, 2)}`], ['r(x)', r(M.r7a(x))]]; } },
  erEq: { text: "(2x² − 1)/(x² + 2):分子和分母增长得一样快,所以输出趋近首项系数之比 2。", facts: s => { const x = M.far7(sw(s)); return [['x', `±${r(x, 2)}`], ['r(x)', r(M.r7b(x))]]; } },
  erSlant: { text: "(x² + x + 1)/(x − 1):分子次数高一次,所以图像沿着直线 y = x + 2 走。它在 x = 1 处还有一条垂直渐近线。", facts: s => { const x = M.far7(sw(s)); return [['r(x) − (x + 2)', r(M.r7c(x) - M.slant11(x))]]; } },
  // 1.8
  r8Sign: { text: "图像在 x 轴上方的部分为红色,在下方的部分为蓝色。颜色只在零点或渐近线处改变。", facts: () => [["r(x) ≥ 0", "x ≤ −2, −1 < x ≤ 1, x > 3"]] },
  r8Curve: { text: "有理函数。把它因式分解后,零点和渐近线可以直接读出。", facts: () => [['zeros', M.ZEROS8.map(z => g(z)).join(', ')], ["不在定义域内", M.VA8.map(z => g(z)).join(', ')]] },
  r8VA: { text: "x = −1 和 x = 3 使分母为 0 而不使分子为 0:是垂直渐近线。次数相等,给出水平渐近线 y = 1。", facts: () => [['vertical', "x = −1, x = 3"], ['horizontal', `y = ${M.HA8}`]] },
  r8Zeros: { text: "零点,即分子为 0 而分母不为 0 之处。每个零点的重数都是 1,所以图像在那里穿过坐标轴。", facts: () => M.ZEROS8.map(z => [`r(${g(z)})`, '0']) },
  r8Probe: { text: "一个沿数轴滑动的测试输入。它的输出与它所在整个区间的符号一致。", facts: s => { const x = M.x8(sw(s)), y = M.r8(x); return [['x', r(x, 2)], ['r(x)', Number.isFinite(y) ? r(y, 2) : 'undefined']]; } },
  // 1.9
  vaCurve: { text: "4/((x + 1)(x − 2)²):永远不为 0,因为分子是 4;在两端都趋向 0。", facts: () => [['r(0)', r(M.r9(0))], ['r(3)', r(M.r9(3))]] },
  vaOdd: { text: "x + 1 在 −1 处变号,所以输出在左侧俯冲到 −∞,在右侧攀升到 ∞。", facts: s => { const h = M.h9(sw(s)); return [['r(−1 − h)', r(M.r9(-1 - h), 1)], ['r(−1 + h)', r(M.r9(-1 + h), 1)]]; } },
  vaEven: { text: "(x − 2)² 在 2 的两侧都为正,所以两侧的输出都攀升到 ∞。", facts: s => { const h = M.h9(sw(s)); return [['r(2 − h)', r(M.r9(2 - h), 1)], ['r(2 + h)', r(M.r9(2 + h), 1)]]; } },
  // 1.10
  hlCurve: { text: "与 (x + 3)/(x + 1) 相同的图像,只是在 x = 2 处去掉了一个点。", facts: () => [['simplified', "(x + 3)/(x + 1)"]] },
  hlHole: { text: "x − 2 在分子和分母中各是一次因式,所以被约去。点 (2, 5/3) 缺失:r(2) 无定义,但那里的极限是 5/3。", facts: () => [['r(2)', 'undefined'], ['limit', r(M.HOLE10[1])]] },
  hlVA: { text: "x + 1 没有被约去:x = −1 处有垂直渐近线。次数相等:y = 1 处有水平渐近线。", facts: () => [['vertical', `x = ${M.VA10}`], ['horizontal', `y = ${M.HA10}`]] },
  hlZero: { text: "唯一的零点 −3,来自分子上剩下的因式 x + 3。", facts: () => [[`r(${M.ZERO10})`, '0']] },
  hlPts: { text: "从两侧逼近 x = 2 的点。两个高度都趋向 5/3,即空洞的高度。", facts: s => { const h = M.h10(sw(s)); return [['left', r(M.r10(2 - h))], ['right', r(M.r10(2 + h))]]; } },
  // 1.11
  eqCurve: { text: "有理函数及其除法形式:x + 2 加上一个在两端消失的余式分数。", facts: () => [['quotient', "x + 2"], ['remainder', `${M.REM11}`]] },
  eqSlant: { text: "商 y = x + 2。离 x = 1 很远时,图像沿着它延伸:这就是斜渐近线。", facts: () => [['slope', `${M.Q11[0]}`], ['intercept', `${M.Q11[1]}`]] },
  eqGap: { text: "曲线与直线在移动的 x 处之间的间隙:恰好是余式项 3/(x − 1),随 x 增大而缩小。", facts: s => { const x = M.x11(sw(s)); return [['x', r(x, 2)], ["3/(x − 1)", r(M.REM11 / (x - M.D11))]]; } },
  pascal: { text: "每个数都是它上方两数之和。第 n 行给出 (a + b)ⁿ 的系数;红色的第 3 行给出 (x + 2)³。", facts: () => [["第 3 行", M.PASCAL[3].join(' ')], ["第 4 行", M.PASCAL[4].join(' ')]] },
  // 1.12
  tfParent: { text: "母函数 x³ − 3x,限制在 [−2, 2]。在这个定义域上,它的值域是 [−2, 2]。", facts: () => [['domain', '[−2, 2]'], ['range', '[−2, 2]']] },
  tfLive: { text: "g(x) = a·f(b(x − h)) + k。演示依次改变 h(向右)、k(向上)、a(变高)、b(变窄),然后复原。", facts: s => { const p = M.tf12(sw(s)); return [['h', r(p.h, 2)], ['k', r(p.k, 2)], ['a', r(p.a, 2)], ['b', r(p.b, 2)]]; } },
  tfSpans: { text: "g 的定义域沿 x 轴,值域沿 y 轴。h 和 b 移动定义域;k 和 a 移动值域。", facts: s => { const p = M.tf12(sw(s)), d = M.dom12(p), q = M.range12(p); return [['domain', `[${r(d[0], 2)}, ${r(d[1], 2)}]`], ['range', `[${r(q[0], 2)}, ${r(q[1], 2)}]`]]; } },
  // 1.13
  selLine: { text: "h = 15t + 1,过前两个数据点。它假设变化率恒定,而数据并非如此。", facts: () => [["预测 h(4)", `${g(M.lin13(4))} m`], ['measured', `${g(M.H13[4])} m`]] },
  selModel: { text: "h = −5t² + 20t + 1 过每个数据点:二阶差分是常数 −10。", facts: () => [['peak', `(2, ${g(M.m13(2))})`], ['lands', `t ≈ ${r(M.LAND13, 2)} s`]] },
  selData: { text: "每秒测一次的高度(假设数据)。关于 t = 2 对称,只有一个最大值:这是二次函数的标志。", facts: () => M.T13.map((t, i) => [`t = ${t}`, `${g(M.H13[i])} m`]) },
  selDomain: { text: "模型有意义的输入:从抛出时的 t = 0,到落地时 h = 0。", facts: () => [['domain', `0 ≤ t ≤ ${r(M.LAND13, 2)}`]] },
  selBall: { text: "模型在移动的时刻给出的球的高度。", facts: s => { const t = M.t13(sw(s)); return [['t', `${r(t, 2)} s`], ['h', `${r(M.m13(t), 2)} m`]]; } },
  // 1.14
  mdCurve: { text: "V(x) = x(12 − 2x)(8 − 2x),一个三次函数,限制在盒子允许的定义域 0 < x < 4 内。", facts: () => [['V(1)', `${g(M.V14(1))} in³`], ['V(2)', `${g(M.V14(2))} in³`]] },
  mdMax: { text: "从图像读出的最大体积:即 V 的变化率由正变负之处。", facts: () => [['x', `≈ ${r(M.XMAX14, 2)} in`], ['V', `≈ ${r(M.VMAX14, 1)} in³`]] },
  mdGoal: { text: `水平线 V = ${M.GOAL14}。它在定义域内与图像相交两次:有两个不同的盒子容积都是 ${M.GOAL14} in³。`, facts: () => M.SOL14.map(x => ['x', `${r(x, 2)} in`]) },
  mdPt: { text: "当前的切法,以及它做出的盒子的体积。", facts: s => { const x = M.x14(sw(s)); return [['x', `${r(x, 2)} in`], ['V(x)', `${r(M.V14(x), 1)} in³`]]; } },
  mdBox: { text: "当前切法做出的盒子:深 x,长 12 − 2x,宽 8 − 2x。灰色轮廓是原来的纸片;四角是被剪去的部分。", facts: s => { const x = M.x14(sw(s)); return [['depth', `${r(x, 2)} in`], ['base', `${r(M.L14 - 2 * x, 2)} × ${r(M.W14 - 2 * x, 2)} in`], ['volume', `${r(M.V14(x), 1)} in³`]]; } },
};
