// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every number comes from model.js.
import * as M from './model.js';
import { SPOT } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 2) => { const a = Math.abs(x).toFixed(n); return (x < 0 && +a ? '−' : '') + a; };
const T = tex, t = tex.inline;
// the camera: aimed at a page's sheet (dx, dy from its centre), from az/el degrees, dist metres
const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 3 } = {}) => ({ target: [SPOT[k][0] + dx, SPOT[k][1] + dy, 0], az, el, dist: dist * 1.38 });
const row = (xs, fn, n = 4) => xs.map(x => `<td>${f(fn(x), n)}</td>`).join('');
const xrow = xs => xs.map(x => `<td>${f(x, Math.max(1, -Math.floor(Math.log10(Math.abs(x)) + 1e-9)))}</td>`).join('');

export const PAGES = [
  {
    kicker: "第1章", title: "极限与连续", sub: "无限逼近,却不到达",
    body: `
      <p class="lede">微积分中的每个思想都建立在一个问题上:当自变量趋近某一点时,函数值趋近于哪个值?这个值就是<b>极限</b>。</p>
      <p>图像是 ${t(String.raw`y = \dfrac{\sin x}{x}`)}。在 <i>x</i> = 0 处,公式变成 0/0,这根本不是一个数,所以图像在该处有一个空洞。然而从两侧滑近的两个点都升向同一个高度 1:</p>
      <div class="eq">${T(String.raw`\lim_{x \to 0} \frac{\sin x}{x} = 1`)}</div>
      <p>函数从不取值 1,它只是想多接近就能多接近。极限关注的是趋近的过程,而不是到达。</p>
      <p>本章介绍如何求极限(通过图像、表格、代数运算和夹逼),函数<b>连续</b>意味着什么,以及连续性带来的第一个定理。</p>`,
    cam: cam('open', 16.5, { az: -12, el: 6, dy: 0.2 }), lit: 'sincPts', look: {}, scene: 'open',
    fig: "x 趋近 0 时的 sin x / x",
  },
  {
    kicker: '1.1', title: "瞬时变化", sub: "变化率能在一个瞬间存在吗?",
    body: `
      <p class="lede">变化率比较的是两个时刻:输出变化了多少,除以输入变化了多少。在单一瞬间,还什么都没有变化。极限解决了这个问题。</p>
      <p>在 ${t("y = x^2")} 上,从 <i>x</i> = ${M.P1} 到 <i>x</i> = ${M.P1} + <i>h</i> 的<b>平均变化率</b>就是红色割线的斜率:</p>
      <div class="eq">${T(String.raw`\frac{(1+h)^2 - 1^2}{h} = \frac{2h + h^2}{h} = 2 + h`)}</div>
      <table class="data">
        <tr><th><i>h</i></th>${M.SEC_H.map(h => `<td>${h}</td>`).join('')}</tr>
        <tr><th>斜率</th>${row(M.SEC_H, M.secant, 3)}</tr>
      </table>
      <p>令 <i>h</i> = 0 得到 0/0,说明不了任何问题。但当 <i>h</i> → 0 时,斜率逐渐逼近 ${M.TAN1},割线变成虚线表示的切线。这个极限 ${M.TAN1} 就是 <i>x</i> = ${M.P1} 处的<b>瞬时变化率</b>:曲线在这一点的斜率。第 2 章称之为导数。</p>`,
    cam: cam('sec', 16.5, { az: -8 }), lit: 'secLine', look: {}, scene: 'sec',
    fig: "割线逐渐逼近切线",
  },
  {
    kicker: '1.2', title: "极限", sub: "关注 f(x) 趋近于什么,而不是 f(c) 是多少",
    body: `
      <p class="lede">${t(String.raw`\lim_{x\to c} f(x) = L`)} 的意思是:只要 <i>x</i> 足够接近 <i>c</i>(且 <i>x</i> ≠ <i>c</i>),<i>f</i>(<i>x</i>) 就能与 <i>L</i> 想多接近就多接近。</p>
      <p>读作“当 <i>x</i> 趋近 <i>c</i> 时,<i>f</i>(<i>x</i>) 的极限是 <i>L</i>”。自变量从两侧趋近,极限若存在,就是一个有限的数。</p>
      <p>这里当 <i>x</i> ≠ ${M.A2} 时 ${t(String.raw`f(x) = \dfrac{x^2 - 1}{x - 1}`)},而 <i>f</i>(${M.A2}) 被指定为 ${M.F2_AT}。在 ${M.A2} 以外,<i>f</i>(<i>x</i>) = <i>x</i> + 1,所以滑动的两个点都趋向 ${M.L2}:</p>
      <div class="eq">${T(String.raw`\lim_{x \to ${M.A2}} f(x) = ${M.L2}, \qquad f(${M.A2}) = ${M.F2_AT}`)}</div>
      <p>极限从不考察 <i>x</i> = ${M.A2} 本身。把 <i>f</i>(${M.A2}) 改成 100,或者让它无定义,极限依然是 ${M.L2}。一点处的函数值和该点的极限是两个不同的问题;当二者相等时,函数在该点<b>连续</b>(1.11)。</p>`,
    cam: cam('lim', 13.5, { az: 8 }), lit: 'limPts', look: {}, scene: 'lim',
    fig: "与 f(1) 无关的极限",
  },
  {
    kicker: '1.3', title: "由图像求极限", sub: "一次只看一侧",
    body: `
      <p class="lede"><b>单侧极限</b>只让 <i>x</i> 从一侧趋近:${t(String.raw`x \to c^-`)} 表示从左侧(<i>x</i> &lt; <i>c</i>),${t(String.raw`x \to c^+`)} 表示从右侧。</p>
      <p>当 <i>x</i> &lt; ${M.A3} 时图像是 ${t(String.raw`g(x) = x^2/2 + 1`)},当 <i>x</i> ≥ ${M.A3} 时是 ${t("g(x) = x - 1")}。沿曲线从两侧趋向 <i>x</i> = ${M.A3},读出它趋向的高度:</p>
      <div class="eq">${T(String.raw`\begin{aligned} \lim_{x \to ${M.A3}^-} g(x) &= ${M.LEFT3} \\ \lim_{x \to ${M.A3}^+} g(x) &= ${M.RIGHT3} = g(${M.A3}) \end{aligned}`)}</div>
      <p>只有当两个单侧极限都存在且相等时,双侧极限才存在。这里 ${M.LEFT3} ≠ ${M.RIGHT3},所以 ${t(String.raw`\lim_{x \to ${M.A3}} g(x)`)} 不存在。</p>
      <p>读图时:空心圆圈表示曲线趋近但取不到的高度;实心点只给出函数值 <i>g</i>(${M.A3})。极限也可能因为图像无界增长(1.14)或越来越快地振荡而不存在,如 ${t(String.raw`\sin(1/x)`)} 在 0 附近。</p>`,
    cam: cam('one', 15, { az: -8 }), lit: 'fromLeft', look: {}, scene: 'one',
    fig: "左右极限不相等",
  },
  {
    kicker: '1.4', title: "由表格求极限", sub: "是依据,不是证明",
    body: `
      <p class="lede">表格可以估计极限:让 <i>x</i> 从两侧越来越接近 <i>c</i>,观察 <i>f</i>(<i>x</i>) 稳定在哪里。</p>
      <p>${t(String.raw`f(x) = (1 + x)^{1/x}`)} 在 <i>x</i> = 0 处无定义。在它附近:</p>
      <table class="data">
        <tr><th><i>x</i></th>${xrow(M.TABLE4)}</tr>
        <tr><th><i>f</i>(<i>x</i>)</th>${row(M.TABLE4, M.e4)}</tr>
      </table>
      <p>从左侧函数值下降,从右侧上升,两侧都夹向 2.718…,即数 <i>e</i>:</p>
      <div class="eq">${T(String.raw`\lim_{x \to 0} (1 + x)^{1/x} = e \approx ${Math.E.toFixed(4)}`)}</div>
      <p>表格只是证据,不是证明。选得不好的输入会误导人:${t(String.raw`\sin(\pi/x)`)} 在 <i>x</i> = 0.1、0.01、0.001、… 处恰好为 0,但它一路在 −1 和 1 之间摆动,在 0 处没有极限。要用两侧的值,并且选不特殊的输入。</p>`,
    cam: cam('tab', 15, { az: 8 }), lit: 'tabPts', look: {}, scene: 'tab',
    fig: "表格各行,逐步逼近",
  },
  {
    kicker: '1.5', title: "极限的性质", sub: "极限遵循四则运算",
    body: `
      <p class="lede">如果 ${t(String.raw`\lim_{x\to c} f(x) = L`)} 且 ${t(String.raw`\lim_{x\to c} g(x) = M`)},二者都是有限值,那么极限可以直接穿过四则运算。</p>
      <p>取 ${t("f(x) = x^2/2")} 和 ${t("g(x) = 3 - x")},在 <i>c</i> = ${M.C5} 处:<i>L</i> = ${M.LF5},<i>M</i> = ${M.LG5}。</p>
      <table class="data">
        <tr><th>法则</th><th>极限</th><th>本例</th></tr>
        <tr><td>和、差</td><td><i>L</i> ± <i>M</i></td><td>${M.LF5 + M.LG5}, ${M.LF5 - M.LG5}</td></tr>
        <tr><td>常数倍</td><td><i>kL</i></td><td>5<i>f</i> → ${5 * M.LF5}</td></tr>
        <tr><td>积</td><td><i>LM</i></td><td>${M.LF5 * M.LG5}</td></tr>
        <tr><td>商(<i>M</i> ≠ 0)</td><td><i>L</i>/<i>M</i></td><td>${M.LF5 / M.LG5}</td></tr>
        <tr><td>幂</td><td><i>L</i><sup><i>n</i></sup></td><td><i>f</i>³ → ${M.LF5 ** 3}</td></tr>
        <tr><td>复合,<i>h</i> 在 <i>M</i> 处连续</td><td><i>h</i>(<i>M</i>)</td><td>√(<i>g</i> + 3) → ${Math.sqrt(M.LG5 + 3)}</td></tr>
      </table>
      <p>由于 ${t('x')} 和常数的极限显而易见,这些法则通过<b>直接代入</b>给出每个多项式的极限,也给出每个有理函数在分母不为 0 处的极限:${t(String.raw`\lim_{x\to 2}\,(x^2/2 + 3 - x) = ${M.LF5 + M.LG5}`)},即红色曲线。</p>`,
    cam: cam('prop', 14.5, { az: -8 }), lit: 'propSum', look: {}, scene: 'prop',
    fig: "x = 2 附近的 f、g 与 f + g",
  },
  {
    kicker: '1.6', title: "代数变形", sub: "因式分解、约分、有理化",
    body: `
      <p class="lede">当代入得到 0/0 时,表达式中藏着一个公因式。把它改写成除 <i>c</i> 之外处处与它相等的函数,再代入。</p>
      <p><b>因式分解并约分。</b></p>
      <div class="eq">${T(String.raw`\begin{aligned} &\lim_{x \to 2} \frac{x^2 + x - 6}{x - 2} \\ &= \lim_{x \to 2} \frac{(x - 2)(x + 3)}{x - 2} \\ &= \lim_{x \to 2} (x + 3) = ${M.L6F} \end{aligned}`)}</div>
      <p><b>有理化</b>:分子分母同乘共轭式。</p>
      <div class="eq">${T(String.raw`\begin{aligned} &\lim_{x \to 4} \frac{x - 4}{\sqrt{x} - 2} \cdot \frac{\sqrt{x} + 2}{\sqrt{x} + 2} \\ &= \lim_{x \to 4} \frac{(x - 4)(\sqrt{x} + 2)}{x - 4} = ${M.L6R} \end{aligned}`)}</div>
      <p>可以约分,是因为 <i>c</i> 处的极限只用到 <i>x</i> ≠ <i>c</i> 的点,此时 <i>x</i> − <i>c</i> ≠ 0。图像显示了代价:化简后的函数是同一条直线或曲线,而原函数在 <i>c</i> 处有一个空洞。</p>
      <p>其他改写方法思路相同:把复合分式通分,或使用三角恒等式,如 ${t(String.raw`\sin^2 x = 1 - \cos^2 x`)}。</p>`,
    cam: cam('alg', 24, { az: 6, dy: 0.3, dx: 0.6 }), lit: 'facCurve', look: {}, scene: 'alg',
    fig: "两个 0/0 型极限的化简",
  },
  {
    kicker: '1.7', title: "选择求解方法", sub: "先代入,再看结果",
    body: `
      <p class="lede">总是先试直接代入。代入的结果决定下一步。</p>
      <table class="data">
        <tr><th>代入得到</th><th>怎么做</th></tr>
        <tr><td>一个数</td><td>它就是极限(函数在该点连续):${t(String.raw`\lim_{x\to1} (x^2 + 1) = ${M.sub7(1)}`)}</td></tr>
        <tr><td>0/0</td><td>不定式:因式分解、有理化、用恒等式或夹逼。${t(String.raw`\frac{x^2 - 1}{x - 1} = x + 1 \to 2`)}</td></tr>
        <tr><td><i>b</i>/0,<i>b</i> ≠ 0</td><td>没有有限极限:有竖直渐近线。检查两侧的符号以判断 ±∞。${t(String.raw`\frac{1}{(x - 1)^2} \to \infty`)}</td></tr>
        <tr><td>分段处的断点</td><td>用各自的公式求每个单侧极限,再比较</td></tr>
      </table>
      <p>三幅图都问 <i>x</i> → 1,而且开头都一样。区别只在于代入返回什么。注意 0/0 永远不是答案:它表示工作还没做完。一个数除以 0 则是完全不同的信号:输出正在趋于无穷。</p>`,
    cam: cam('pick', 20, { az: -6, dy: 0.2 }), lit: 'pickZero', look: {}, scene: 'pick',
    fig: "数值、0/0、b/0",
  },
  {
    kicker: '1.8', title: "夹逼定理", sub: "被夹在两个极限相同的函数之间",
    body: `
      <p class="lede">如果在 <i>c</i> 附近 ${t(String.raw`g(x) \le f(x) \le h(x)`)},且 ${t(String.raw`\lim_{x\to c} g(x) = \lim_{x\to c} h(x) = L`)},那么 ${t(String.raw`\lim_{x\to c} f(x) = L`)} 也成立。</p>
      <p><b>上界部分:</b>${t(String.raw`\sin(1/x)`)} 在 0 处没有极限,但它始终不超出 [−1, 1],所以</p>
      <div class="eq">${T(String.raw`\begin{gathered} -x^2 \le x^2 \sin\tfrac{1}{x} \le x^2 \\ \lim_{x \to 0} x^2 \sin\tfrac{1}{x} = 0 \end{gathered}`)}</div>
      <p><b>下界部分:</b>单位圆的图示表明,当 0 &lt; |<i>x</i>| &lt; π/2 时 ${t(String.raw`\cos x \le \frac{\sin x}{x} \le 1`)}。两个界都趋向 1,所以</p>
      <div class="eq">${T(String.raw`\lim_{x \to 0} \frac{\sin x}{x} = 1, \quad \lim_{x \to 0} \frac{1 - \cos x}{x} = 0`)}</div>
      <table class="data">
        <tr><th><i>x</i></th>${M.SQ8.map(x => `<td>${x}</td>`).join('')}</tr>
        <tr><th>sin <i>x</i> / <i>x</i></th>${row(M.SQ8, M.sinc8, 5)}</tr>
      </table>
      <p>其中 <i>x</i> 以弧度为单位。竖直切片展示了夹逼:随着切片向内移动,每个切片上的三个高度越来越接近。</p>`,
    cam: cam('sqz', 21, { az: 6, dy: 0.05 }), lit: 'sqzWig', look: {}, scene: 'sqz',
    fig: "被夹出的极限",
  },
  {
    kicker: '1.9', title: "多种表示方式", sub: "图像、表格与公式相互印证",
    body: `
      <p class="lede">极限可以从图像读出,从表格估计,或由公式求得。三者必须给出相同的答案。</p>
      <p>考虑 ${t(String.raw`f(x) = \dfrac{\sin 3x}{x}`)},当 <i>x</i> → 0 时。</p>
      <p><b>图像:</b>曲线趋向高度为 ${M.K9} 的一个空洞。</p>
      <p><b>表格:</b></p>
      <table class="data">
        <tr><th><i>x</i></th>${M.TABLE9.map(x => `<td>${f(x, x === 0.1 || x === -0.1 ? 1 : 2)}</td>`).join('')}</tr>
        <tr><th><i>f</i>(<i>x</i>)</th>${row(M.TABLE9, M.s9)}</tr>
      </table>
      <p><b>公式:</b>让角与分母一致,再取 <i>u</i> = 3<i>x</i> → 0 使用 1.8:</p>
      <div class="eq">${T(String.raw`\begin{aligned} \lim_{x \to 0} \frac{\sin 3x}{x} &= \lim_{x\to 0} 3 \cdot \frac{\sin 3x}{3x} \\ &= 3 \cdot 1 = ${M.K9} \end{aligned}`)}</div>
      <p>如果几种方式结果不一致,就要怀疑其中某一种:表格行数太少,或图像窗口太粗而显示不出空洞。代数运算才是证明;图像和表格是用来检验的。</p>`,
    cam: cam('rep', 17.5, { az: -6 }), lit: 'repTable', look: {}, scene: 'rep',
    fig: "用三种方法看 sin 3x / x",
  },
  {
    kicker: '1.10', title: "间断点的类型", sub: "可去、跳跃、无穷",
    body: `      <p class="lede">当函数的图像在 <i>c</i> 处断开时,函数在该点<b>不连续</b>。间断的类型由极限的表现来区分。</p>
      <p><b>可去间断:</b>极限存在,但 <i>f</i>(<i>c</i>) 无定义或与极限值不同。当 <i>x</i> → ${M.A10R} 时,${t(String.raw`\frac{x^2 - x - 2}{x - 2}`)} → ${M.L10R},而公式在 ${M.A10R} 处无定义:图像上有一个空心点。</p>
      <p><b>跳跃间断:</b>两个单侧极限都存在但不相等。<i>x</i> &lt; 1 时为 <i>x</i> + 1,<i>x</i> ≥ 1 时为 <i>x</i> − 2:左侧极限为 2,右侧极限为 −1。</p>
      <p><b>无穷间断:</b>至少有一个单侧极限为 ±∞。${t(String.raw`\frac{1}{x - 1}`)} 从左侧趋于 −∞,从右侧趋于 +∞:这是一条垂直渐近线。</p>
      <p>只有可去间断才能通过改变单个函数值来修复 (1.13)。无论 <i>f</i>(<i>c</i>) 是多少,跳跃或渐近线都是图像上真正的断裂。</p>`,
    cam: cam('disc', 20.5, { az: 6 }), lit: 'discJump', look: {}, scene: 'disc',
    fig: "三种断裂方式",
  },
  {
    kicker: '1.11', title: "一点处的连续性", sub: "三个条件,一个等式",
    body: `      <p class="lede">当 ${t(String.raw`\lim_{x\to c} f(x) = f(c)`)} 时,<i>f</i> 在 <i>x</i> = <i>c</i> 处<b>连续</b>。这一个等式包含三个条件,每个条件都可能不成立:</p>
      <ol class="rules">
        <li><i>f</i>(<i>c</i>) 有定义;</li>
        <li>${t(String.raw`\lim_{x\to c} f(x)`)} 存在(两个单侧极限一致);</li>
        <li>二者相等。</li>
      </ol>
      <p>这里 <i>f</i>(<i>x</i>) 在 <i>x</i> ≤ ${M.A11} 时为 <i>x</i> + 1,在 <i>x</i> &gt; ${M.A11} 时为 3 − <i>x</i>²。在 <i>c</i> = ${M.A11} 处逐一检验:</p>
      <div class="eq">${T(String.raw`\begin{aligned} f(1) &= 2 \\ \lim_{x\to 1^-} (x + 1) &= 2 \\ \lim_{x\to 1^+} (3 - x^2) &= 2 \end{aligned}`)}</div>
      <p>三个条件都成立,所以 <i>f</i> 在 ${M.A11} 处连续,即使那里有一个尖角。连续意味着没有断裂,而不是光滑。</p>
      <p>前面的图像各违反一个条件:1.6 的空心点违反 (1),1.3 的跳跃违反 (2),1.2 中错位的点违反 (3)。</p>`,
    cam: cam('cont', 15.5, { az: 8 }), lit: 'contPoint', look: {}, scene: 'cont',
    fig: "在尖点处连续",
  },
  {
    kicker: '1.12', title: "区间上的连续性", sub: "从头到尾没有断点",
    body: `
      <p class="lede"><i>f</i> 在开区间上连续,是指它在该区间内每一点都连续。在闭区间 [<i>a</i>, <i>b</i>] 上,端点只需单侧连续:${t(String.raw`\lim_{x\to a^+} f(x) = f(a)`)} 且 ${t(String.raw`\lim_{x\to b^-} f(x) = f(b)`)}。</p>
      <p>有一大类函数在其定义域内的每一点都连续:多项式函数、有理函数、根式与幂函数、正弦和余弦函数、指数函数与对数函数。它们的和、差、积、商(分母不为 0 时)以及复合函数也是如此。</p>
      <p>${t(String.raw`\sqrt{9 - x^2}`)} 的定义域为 [−3, 3],并且在整个定义域上连续;在 ±3 处只存在区间内侧的极限,并且它等于函数值 0。笔可以一笔画出它。</p>
      <p>${t(String.raw`r(x) = \dfrac{x + 1}{x^2 - 4}`)} 是有理函数,所以除了无定义的点以外处处连续:即在 (−∞, −2)、(−2, 2) 和 (2, ∞) 上连续。</p>`,
    cam: cam('ival', 17, { az: -6 }), lit: 'ivalPen', look: {}, scene: 'ival',
    fig: "从 −3 到 3 一笔画成",
  },
  {
    kicker: '1.13', title: "消除间断点", sub: "选取使缺口闭合的值",
    body: `      <p class="lede">把 <i>f</i>(<i>c</i>) 定义为极限值,就能修复可去间断。选择分段函数中的常数,使各段衔接,就能让它连续。</p>
      <p><b>空心点。</b>当 ${t(String.raw`\frac{x^2 - x - 2}{x - 2}`)} 在 2 处的值定义为极限 ${M.L10R} 时,它在 2 处连续。</p>
      <p><b>常数。</b>设 <i>f</i>(<i>x</i>) 在 <i>x</i> &lt; ${M.A13} 时为 <i>kx</i> + 1,在 <i>x</i> ≥ ${M.A13} 时为 <i>x</i>² − 1。函数值和右极限为 ${M.right13(M.A13)};左极限为 2<i>k</i> + 1。在 ${M.A13} 处连续需要二者相等:</p>
      <div class="eq">${T(String.raw`\begin{gathered} \lim_{x\to 2^-} (kx + 1) = f(2) \\ 2k + 1 = ${M.right13(M.A13)} \;\Rightarrow\; k = ${M.K13} \end{gathered}`)}</div>
      <p>随着 <i>k</i> 变化,图中过 (0, 1) 的红线会转动。只有 <i>k</i> = ${M.K13} 时,它的空心端点才落在实心点上。其他任何 <i>k</i> 都会留下一个跳跃。</p>
      <p>有两个未知常数和两个分界点时,在每个分界点各写一个这样的方程,再联立求解。</p>`,
    cam: cam('fix', 15.5, { az: 8 }), lit: 'fixLeft', look: {}, scene: 'fix',
    fig: "调节 k,直到两段相接",
  },
  {
    kicker: '1.14', title: "无穷极限", sub: "垂直渐近线",
    body: `      <p class="lede">${t(String.raw`\lim_{x\to c} f(x) = \infty`)} 表示当 <i>x</i> → <i>c</i> 时,<i>f</i>(<i>x</i>) 增大并超过任何界限。作为一个数,极限仍然不存在;∞ 说明了它是怎样不存在的。</p>
      <p>当在 <i>c</i> 处任一单侧极限为 ∞ 或 −∞ 时,直线 <i>x</i> = <i>c</i> 是<b>垂直渐近线</b>。</p>
      <p>对于 ${t(String.raw`\dfrac{x + 1}{x - 2}`)} 在 <i>x</i> = ${M.A14} 处,代入得 3/0:分子趋于 3,分母趋于 0。分母的符号决定方向:</p>
      <table class="data">
        <tr><th><i>x</i></th><td>1.99</td><td>1.999</td><td>2.001</td><td>2.01</td></tr>
        <tr><th><i>f</i>(<i>x</i>)</th>${row([1.99, 1.999, 2.001, 2.01], M.r14, 0)}</tr>
      </table>
      <div class="eq">${T(String.raw`\begin{aligned} \lim_{x \to 2^-} \frac{x + 1}{x - 2} &= -\infty \\ \lim_{x \to 2^+} \frac{x + 1}{x - 2} &= \infty \end{aligned}`)}</div>
      <p>对于有理函数,不能约去的分母零点给出垂直渐近线;能与分子约去的零点则给出空心点 (1.10)。</p>`,
    cam: cam('vert', 19.5, { az: -6 }), lit: 'vertAsym', look: {}, scene: 'vert',
    fig: "x = 2 处的垂直渐近线",
  },
  {
    kicker: '1.15', title: "无穷远处的极限", sub: "水平渐近线与增长速度",
    body: `      <p class="lede">${t(String.raw`\lim_{x\to\infty} f(x) = L`)} 表示只要 <i>x</i> 足够大,<i>f</i>(<i>x</i>) 就能任意接近 <i>L</i>。此时 <i>y</i> = <i>L</i> 是<b>水平渐近线</b>。<i>x</i> → −∞ 的情形同理。</p>
      <p>对于有理函数,把分子和分母同时除以分母中 <i>x</i> 的最高次幂:</p>
      <div class="eq">${T(String.raw`\begin{aligned} \lim_{x\to\pm\infty} \frac{3x^2 + 4x}{x^2 + 1} &= \lim_{x\to\pm\infty} \frac{3 + 4/x}{1 + 1/x^2} \\ &= ${M.HA15} \end{aligned}`)}</div>
      <p>分子次数较低:极限为 0。次数相等:极限为首项系数之比。分子次数较高:没有水平渐近线。图像可能穿过它的渐近线(这个函数就在 <i>x</i> = ${M.CROSS15} 处穿过);渐近线只描述远端:<i>f</i>(20) = ${f(M.f15(20), 3)},<i>f</i>(−20) = ${f(M.f15(-20), 3)}。</p>
      <p><b>增长速度。</b>当 <i>x</i> → ∞ 时,每个指数函数 <i>b</i><sup><i>x</i></sup>(<i>b</i> &gt; 1)都比每个幂函数 <i>x</i><sup><i>p</i></sup> 增长得快,而幂函数又比 ln <i>x</i> 增长得快。所以 ${t(String.raw`\lim_{x\to\infty} x^3/e^x = 0`)} 且 ${t(String.raw`\lim_{x\to\infty} \ln x / \sqrt{x} = 0`)}。</p>`,
    cam: cam('horiz', 25, { az: 6 }), lit: 'horizAsym', look: {}, scene: 'horiz',
    fig: "趋于平稳,y = 3",
  },
  {
    kicker: '1.16', title: "介值定理", sub: "连续的图像不会跳过任何值",
    body: `      <p class="lede">如果 <i>f</i> 在 [<i>a</i>, <i>b</i>] 上连续,且 <i>N</i> 是介于 <i>f</i>(<i>a</i>) 和 <i>f</i>(<i>b</i>) 之间的任意数,那么在 (<i>a</i>, <i>b</i>) 内至少存在一个 <i>c</i>,使 <i>f</i>(<i>c</i>) = <i>N</i>。</p>
      <p>连续的图像从一个高度到另一个高度,必然经过中间的每个高度。红色的水平线 <i>N</i> 在 ${M.FA16} 和 ${M.FB16} 之间移动;无论它在哪里,曲线都会与它相交。</p>
      <p><b>例题。</b>${t("x^3 - x - 1 = 0")} 在 (1, 2) 内有解吗?设 ${t("f(x) = x^3 - x - 1")}。</p>
      <ul class="rules">
        <li><i>f</i> 是多项式,所以在 [1, 2] 上连续。</li>
        <li><i>f</i>(1) = ${M.FA16} &lt; 0,<i>f</i>(2) = ${M.FB16} &gt; 0。</li>
        <li>0 在二者之间,所以由介值定理,在 (1, 2) 内存在 <i>c</i>,使 <i>f</i>(<i>c</i>) = 0。</li>
      </ul>
      <p>(<i>c</i> ≈ ${f(M.ROOT16, 4)}。)该定理只说明解存在,并不说明解在哪里或有几个。而且连续性是必要的:1/<i>x</i> 在 <i>x</i> = −1 时为 −1,在 <i>x</i> = 1 时为 1,但从不等于 0。</p>`,
    cam: cam('ivt', 15.5, { az: -8 }), lit: 'ivtLevel', look: {}, scene: 'ivt',
    fig: "中间的每个值都会被取到",
  },
];

const g = (x, n = 3) => f(x, n);
const h = (s, h0 = 1.5) => M.gap(s.t, h0);
export const PLATES = {
  // opener
  sincCurve: { text: "sin x / x 的图像,x 以弧度为单位。它是偶函数,所以两侧互为镜像,离开中心后,它的波纹按 1/x 的规律衰减。", facts: () => [["在 x = π 处", '0'], ["当 x → ±∞ 时", '→ 0']] },
  sincHole: { text: "在 x = 0 处,公式为 0/0:没有值。空心点位于图像所趋近的高度 1。", facts: () => [['f(0)', 'undefined'], ['limit', '1']] },
  sincPts: { text: "一个点从左侧逼近,一个点从右侧逼近。灰线把它们的高度带到 y 轴上,它们一起逼近 1。", facts: s => [['x', `±${g(h(s, M.OPEN.h0), 4)}`], ["sin x / x", g(M.sinc(h(s, M.OPEN.h0)), 4)]] },
  // 1.1
  parab: { text: "y = x²。它的陡峭程度随点而变,所以没有单一的斜率能描述它。", facts: () => [["在 x = 1 处", "y = 1"]] },
  instant: { text: "点 P = (1, 1)。变化率需要有变化,而单独一个点显示不出变化。割线斜率的极限给了它变化。", facts: () => [['P', '(1, 1)'], ["该点处的斜率", `${M.TAN1}`]] },
  secLine: { text: "过 P 和 Q = (1 + h, (1 + h)²) 的割线。它的斜率 2 + h 是在 [1, 1 + h] 上的平均变化率。当 Q 滑向 P 时,h → 0,斜率 → 2。", facts: s => [['h', g(h(s, M.H1))], ['slope', g(M.secant(h(s, M.H1)))]] },
  tanLine: { text: "P 处的切线 y = 2x − 1:割线最终变成的那条直线。它的斜率就是瞬时变化率。", facts: () => [['slope', `${M.TAN1}`], ['equation', "y = 2x − 1"]] },
  // 1.2
  limCurve: { text: "(x² − 1)/(x − 1) = (x − 1)(x + 1)/(x − 1) = x + 1,对除 1 以外的每个 x 成立。", facts: () => [['equals', "x + 1,x ≠ 1"]] },
  limHole: { text: "点 (1, 2) 不在曲线上,但曲线从两侧都朝它走去。那个高度就是极限。", facts: () => [['limit', `${M.L2}`]] },
  limValue: { text: "f(1) 被赋值为 3,不在曲线上。这完全不改变极限:极限只看 x ≠ 1 的情形。", facts: () => [['f(1)', `${M.F2_AT}`], ['limit', `${M.L2}`]] },
  limPts: { text: "1 两侧的输入不断逼近。它们的输出逼近 2,而不是 f(1) = 3。", facts: s => [['left', `f(${g(1 - h(s))}) = ${g(M.f2(1 - h(s)))}`], ['right', `f(${g(1 + h(s))}) = ${g(M.f2(1 + h(s)))}`]] },
  // 1.3
  oneLeft: { text: "当 x < 2 时,g(x) = x²/2 + 1。它趋向 2²/2 + 1 = 3,图中用空心圆表示:3 被趋近,但取不到。", facts: () => [["x → 2⁻", `${M.LEFT3}`]] },
  oneRight: { text: "当 x ≥ 2 时,g(x) = x − 1,包括 x = 2 本身:实心点,g(2) = 1。", facts: () => [["x → 2⁺", `${M.RIGHT3}`], ['g(2)', `${M.RIGHT3}`]] },
  fromLeft: { text: "从左侧逼近时,高度趋近 3。这就是左极限。", facts: s => [['x', g(M.A3 - h(s, 1.8))], ['g(x)', g(M.g3(M.A3 - h(s, 1.8)))]] },
  fromRight: { text: "从右侧逼近时,高度趋近 1。两侧不一致,所以双侧极限不存在。", facts: s => [['x', g(M.A3 + h(s, 1.8))], ['g(x)', g(M.g3(M.A3 + h(s, 1.8)))]] },
  // 1.4
  tabCurve: { text: "(1 + x)^(1/x),在 x > −1 且 x ≠ 0 时有定义。向左远处急剧上升;向右则缓慢上升。", facts: () => [['f(1)', '2'], ['f(−0.5)', '4']] },
  tabHole: { text: "缺失的点位于高度 e = 2.71828…,即自然对数的底。这个极限是定义 e 的一种方式。", facts: () => [['limit', Math.E.toFixed(5)]] },
  tabPts: { text: "每个位置对应表中的一行。从左侧看,数值下降到 e;从右侧看,数值上升到 e。", facts: s => [['left', `f(${g(-h(s, M.H4), 4)}) = ${g(M.e4(-h(s, M.H4)), 4)}`], ['right', `f(${g(h(s, M.H4), 4)}) = ${g(M.e4(h(s, M.H4)), 4)}`]] },
  // 1.5
  propF: { text: "f(x) = x²/2,是多项式:它在 2 处的极限为 f(2) = 2。", facts: s => [['f(x)', g(M.f5(M.C5 - h(s, 1.8)))], ['limit', `${M.LF5}`]] },
  propG: { text: "g(x) = 3 − x:它在 2 处的极限为 g(2) = 1。", facts: s => [['g(x)', g(M.g5(M.C5 - h(s, 1.8)))], ['limit', `${M.LG5}`]] },
  propSum: { text: "把每个 x 处的两个高度相加,就得到红色曲线。它的极限是两个极限之和,2 + 1 = 3。", facts: s => { const x = M.C5 - h(s, 1.8); return [["f + g", g(M.f5(x) + M.g5(x))], ['f·g', g(M.f5(x) * M.g5(x))], ['f/g', g(M.f5(x) / M.g5(x))]]; } },
  // 1.6
  facCurve: { text: "x² + x − 6 = (x − 2)(x + 3)。约去 x − 2(可以,因为 x ≠ 2),剩下直线 x + 3,在 (2, 5) 处有一个空心点。", facts: s => [['x', g(M.A6F - h(s))], ['value', g(M.fac6(M.A6F - h(s)))], ['limit', `${M.L6F}`]] },
  ratCurve: { text: "乘以 (√x + 2)/(√x + 2):分母变成 x − 4,与分子约去。剩下 √x + 2,在 (4, 4) 处有一个空心点。", facts: s => [['x', g(M.A6R - h(s, 3))], ['value', g(M.rat6(M.A6R - h(s, 3)))], ['limit', `${M.L6R}`]] },
  // 1.7
  pickSub: { text: "x² + 1 是多项式:直接代入,1² + 1 = 2,就完成了。", facts: () => [['substitution', '2'], ['limit', '2']] },
  pickZero: { text: "(x² − 1)/(x − 1) 在 x = 1 处给出 0/0。因式分解:(x − 1)(x + 1)/(x − 1) = x + 1 → 2。", facts: () => [['substitution', '0/0'], ['limit', '2']] },
  pickInf: { text: "1/(x − 1)² 给出 1/0。分母是平方,两侧都为正,所以函数从两侧都趋于 +∞。没有有限极限。", facts: s => [['f(1 ± h)', g(M.inf7(1 - h(s, 1.2)), 1)], ['limit', "∞(不存在)"]] },
  // 1.8
  sqzWig: { text: "x² sin(1/x) 在 0 附近无限次振荡,但它的摆动被 x² 限制住。在 x = 0 处定义为 0 时,它在那里甚至是连续的。", facts: s => [['x', g(h(s, 0.9), 4)], ["x² sin(1/x)", g(M.wig8(h(s, 0.9)), 5)]] },
  sqzBounds: { text: "y = x² 和 y = −x²。因为 −1 ≤ sin(1/x) ≤ 1,波动始终夹在二者之间,而二者都趋于 0。", facts: s => [['±x²', `±${g(h(s, 0.9) ** 2, 5)}`]] },
  sqzSinc: { text: "sin x / x,在 0 处无定义。在 0 附近它介于 cos x 和 1 之间,所以它的极限是 1。", facts: s => [['x', g(h(s, 2.8), 4)], ["sin x / x", g(M.sinc8(h(s, 2.8)), 5)]] },
  sqzCos: { text: "上下界 cos x 和 1。对于 0 < |x| < π/2,单位圆中两个三角形和一个扇形的面积给出 cos x ≤ sin x / x ≤ 1。", facts: s => [["cos x", g(Math.cos(h(s, 2.8)), 5)], ['upper', '1']] },
  sqzSlice: { text: "在 x 处的一条竖直截线。在这条线上,中间的曲线被夹在两条界线之间。当截线向 0 移动时,上下界合拢,中间的曲线别无去处。", facts: s => [["上方切片 x", g(h(s, 0.9), 4)], ["下方切片 x", g(h(s, 2.8), 4)]] },
  // 1.9
  repCurve: { text: "sin 3x / x。它是偶函数,趋向 3,但在 x = 0 处无定义。", facts: () => [['limit', `${M.K9}`]] },
  repTable: { text: "蓝色的点是表格中的各行。它们从两侧逼近这个空心点,越近的点越接近 3。", facts: () => [1, 0.5, 0.25].map(x => [`x = ±${x}`, g(M.s9(x), 4)]) },
  repPts: { text: "输入值从两侧逼近。它们的输出与代数结果一致:3 · (sin 3x)/(3x) → 3。", facts: s => [['x', `±${g(h(s, 2.2), 4)}`], ['f(x)', g(M.s9(h(s, 2.2)), 4)]] },
  // 1.10
  discRem: { text: "(2, 3) 处有一个空心点:极限存在(为 3),但函数在该点无定义。令 f(2) = 3,间断就消除了。", facts: () => [['limit', `${M.L10R}`], ['f(2)', 'undefined']] },
  discJump: { text: "从左侧看,图像趋向 2;从右侧看,以及在 x = 1 处,值为 −1。两个单侧极限都存在,但不相等。", facts: () => [["x → 1⁻", '2'], ["x → 1⁺", '−1'], ['f(1)', '−1']] },
  discInf: { text: "1/(x − 1):分母 → 0,而分子保持为 1。左侧为负,右侧为正。", facts: s => [["x → 1⁻", '−∞'], ["x → 1⁺", '+∞'], ['f(1 + h)', g(M.inf10(1 + h(s, 1.4)), 1)]] },
  // 1.11
  contCurve: { text: "两个表达式在 x = 1 处相接。它们在同一高度相遇,所以笔不必抬起,不过方向发生了急剧变化。", facts: () => [['left', "x + 1"], ['right', "3 − x²"]] },
  contPoint: { text: "f(1) = 1 + 1 = 2,两个单侧极限也都是 2。三个条件全部满足。", facts: () => [['f(1)', '2'], ['limit', '2'], ['continuous', 'yes']] },
  contPts: { text: "从两侧逼近的点,尽管用的是不同的表达式,却到达同一高度 2。", facts: s => [['left', g(M.c11(M.A11 - h(s, 1.6)))], ['right', g(M.c11(M.A11 + h(s, 1.6)))]] },
  // 1.12
  ivalGraph: { text: "圆 x² + y² = 9 的上半部分。它的定义域是 [−3, 3]:在此之外,9 − x² 为负。", facts: () => [['domain', '[−3, 3]'], ['top', '(0, 3)']] },
  ivalPen: { text: "笔从 x = −3 到 x = 3 画出整个图像而不抬起:在闭区间上连续。", facts: s => [['x', g(M.pen12(s.t))], ['y', g(M.semi(M.pen12(s.t)))]] },
  ivalEnds: { text: "在 x = −3 处只有右极限存在,在 x = 3 处只有左极限存在。它们都等于函数值 0,而这正是 [−3, 3] 上的连续性在此处所要求的。", facts: () => [['f(±3)', '0']] },
  // 1.13
  fixLeft: { text: "直线 y = kx + 1 总是经过 (0, 1);k 使它转动。它在 x = 2 处的空心端点高度为 2k + 1。", facts: s => { const k = M.k13(s.clock); return [['k', g(k)], ["2k + 1", g(2 * k + 1)]]; } },
  fixRight: { text: "从 x = 2 起(含 x = 2)的 x² − 1:f(2) = 3。左侧的一段必须到达 3。", facts: () => [['f(2)', '3'], ["需要 k", `${M.K13}`]] },
  // 1.14
  vertCurve: { text: "(x + 1)/(x − 2):两个分支,在 x = 2 处分开。", facts: s => [['f(2 − h)', g(M.r14(2 - h(s, 2.5)), 1)], ['f(2 + h)', g(M.r14(2 + h(s, 2.5)), 1)]] },
  vertAsym: { text: "直线 x = 2。分子(3)保持不变,而分母缩小到 0,所以输出无限增大:左侧向下,右侧向上。", facts: () => [["x → 2⁻", '−∞'], ["x → 2⁺", '+∞']] },
  vertHA: { text: "直线 y = 1:当 x → ±∞ 时,最高次项之比为 x/x = 1。它的详细说明在下一页。", facts: () => [["x → ±∞", '1']] },
  vertPts: { text: "逼近 x = 2 的点。红色的点向下俯冲,蓝色的点向上攀升,都超出了画面。", facts: s => [['left', g(M.r14(2 - h(s, 2.5)), 1)], ['right', g(M.r14(2 + h(s, 2.5)), 1)]] },
  // 1.15
  horizCurve: { text: "(3x² + 4x)/(x² + 1)。它在 (2, 4) 处达到峰值,在 (−0.5, −1) 处降到谷底,在 x = 0.75 处与 y = 3 相交,并向两侧逐渐趋近 3。", facts: () => [['max', '(2, 4)'], ['min', '(−0.5, −1)']] },
  horizAsym: { text: "直线 y = 3,即最高次项系数之比 3x²/x²。在最右侧,图像位于它上方;在最左侧,图像位于它下方。", facts: s => { const x = M.far15(s.t); return [["f(x) − 3", g(M.f15(x) - 3, 4)], ["f(−x) − 3", g(M.f15(-x) - 3, 4)]]; } },
  horizPts: { text: "向左和向右远去的点。它们走得越远,就越接近 y = 3。", facts: s => { const x = Math.min(M.far15(s.t), 19.9); return [['x', `±${g(x, 2)}`], ['f(x)', g(M.f15(x))], ['f(−x)', g(M.f15(-x))]]; } },
  // 1.16
  ivtCurve: { text: "x³ − x − 1 是多项式,所以处处连续,特别是在 [1, 2] 上连续。", facts: () => [['f(1)', `${M.FA16}`], ['f(2)', `${M.FB16}`]] },
  ivtEnds: { text: "[1, 2] 两端的函数值:−1 和 5。它们之间的每个 N 都在 (1, 2) 内的某处取到。", facts: () => [['f(1)', `${M.FA16}`], ['f(2)', `${M.FB16}`]] },
  ivtLevel: { text: "红色直线 y = N 以及曲线与它相交的点 x = c。当 N 在 −1 和 5 之间变化时,c 在 (1, 2) 中移动,但它始终存在。", facts: s => { const N = M.N16(s.clock), c = M.c16(N); return [['N', g(N)], ['c', g(c, 4)], ['f(c)', g(M.f16(c))]]; } },
};
