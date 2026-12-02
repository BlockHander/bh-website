// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 2) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const t = (x, n = 2) => (x < -1e-9 ? '-' : '') + Math.abs(x).toFixed(n);          // the same, for inside tex
const fr = x => { const [p, q] = M.fraction(x); return q === 1 ? `${p}` : `${p < 0 ? '-' : ''}\\tfrac{${Math.abs(p)}}{${q}}`; };
const num = x => +x.toFixed(4);                                                   // 2.5, 0.1: no trailing zeros
const { a: SA } = M.SEC, PA = M.PAIR.at, C = M.COOL;

export const PAGES = [
  {
    kicker: "第 2 章", title: "导数", sub: "某一点处的斜率",
    body: `
      <p class="lede">导数衡量函数在某一个输入处变化得有多快:也就是它的图像在该点的斜率。</p>
      <p>上方的图像是 <i>f</i>(<i>x</i>) = <i>x</i>³/3 − <i>x</i>。红线与曲线在该点的陡峭程度相同,它就是<b>切线</b>。下方的图像画出了每个 <i>x</i> 处切线的斜率。这是一个新的函数,即<b>导数</b>,<i>f</i> ′(<i>x</i>) = <i>x</i>² − 1。</p>
      <p><i>f</i> 上升的地方,<i>f</i> ′ 为正;<i>f</i> 下降的地方,<i>f</i> ′ 为负。在峰值和谷值处,即 <i>x</i> = ±1,切线是水平的,<i>f</i> ′ = 0。</p>
      <p>本章先把导数定义为极限,再用数据估计导数,找出导数不存在的情形,最后建立不用极限就能求导的法则。</p>`,
    cam: { target: [ST.pair + 0.3, -2.4, 0], az: 20, el: 9, dist: 32 }, lit: 'ftangent', look: {}, scene: 'pair',
    fig: "函数及其导数",
  },
  {
    kicker: '2.1', title: "变化率", sub: "从割线到切线",
    body: `
      <p class="lede">一辆小车在 <i>t</i> 秒后的位置为 <i>s</i>(<i>t</i>) = <i>t</i>² 米。它在 <i>t</i> = ${SA} s 时有多快?</p>
      <p>在 [${SA}, ${SA} + <i>h</i>] 上的<b>平均变化率</b>,就是过 <i>P</i> 和 <i>Q</i> 的<b>割线</b>的斜率:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\frac{s(${SA}+h) - s(${SA})}{h} &= \frac{(${SA}+h)^2 - ${M.s(SA)}}{h} \\ &= ${M.ds(SA)} + h\end{aligned}`)}</div>
      <table class="data">
        <tr><th><i>h</i> (s)</th>${M.SEC.hs.map(h => `<td>${num(h)}</td>`).join('')}</tr>
        <tr><th>平均速度 (m/s)</th>${M.SEC.hs.map(h => `<td>${num(M.secSlope(h))}</td>`).join('')}</tr>
      </table>
      <p>当 <i>h</i> → 0 时,<i>Q</i> 滑向 <i>P</i>,割线变成切线,平均值逐渐趋近于 ${M.ds(SA)}。在 <i>t</i> = ${SA} 处的<b>瞬时变化率</b>为 ${M.ds(SA)} m/s,即 <i>P</i> 处切线的斜率。</p>
      <p>变化率的单位是输出单位除以输入单位:这里是米每秒。</p>
    `,
    cam: { target: [ST.sec + 1, 2.25, 0], az: -10, el: 4, dist: 19.5 }, lit: 'secant', look: {}, scene: 'sec',
    fig: "割线变成切线",
  },
  {
    kicker: '2.2', title: "导数", sub: "差商的极限",
    body: `
      <p class="lede"><i>f</i> 在 <i>x</i> = <i>a</i> 处的导数,是割线斜率的极限(如果该极限存在):</p>
      <div class="eq">${tex(String.raw`\begin{aligned}f'(a) &= \lim_{h\to0}\frac{f(a+h) - f(a)}{h} \\ &= \lim_{x\to a}\frac{f(x) - f(a)}{x - a}\end{aligned}`)}</div>
      <p>这两种形式是同一个极限,取 <i>x</i> = <i>a</i> + <i>h</i>。当极限存在时,称 <i>f</i> 在 <i>a</i> 处<b>可导</b>。</p>
      <p>让 <i>a</i> 变化,<i>f</i> ′ 就成了一个函数。对于 <i>f</i>(<i>x</i>) = <i>x</i>³/3 − <i>x</i>,展开并约去 <i>h</i>:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}&\frac{f(x+h) - f(x)}{h} \\ &= x^2 + xh + \tfrac13h^2 - 1 \;\to\; x^2 - 1\end{aligned}`)}</div>
      <p><i>f</i> ′(<i>x</i>)、<i>y</i> ′、<i>dy</i>/<i>dx</i> 和 (<i>d</i>/<i>dx</i>) <i>f</i>(<i>x</i>) 都表示它。在 <i>x</i> = ${PA} 处,<i>f</i> ′(${PA}) = ${M.dg(PA)},所以那里的切线是 ${tex.inline(String.raw`y = ${fr(M.g(PA))} + ${M.dg(PA)}(x - ${PA})`)}。</p>
    `,
    cam: { target: [ST.pair, -2.4, 0], az: -8, el: 3, dist: 30 }, lit: 'fderiv', look: {}, scene: 'pair',
    fig: "f′ 描出 f 的斜率",
  },
  {
    kicker: '2.3', title: "估计导数", sub: "根据数值表",
    body: `
      <p class="lede">从表格中只能估计导数,方法是用最近两个读数之间的割线斜率。一杯咖啡在变凉;要估计 <i>T</i> ′(${C.at}),可用 <i>t</i> = ${C.at} 两侧的读数:</p>
      <table class="data">
        <tr><th><i>t</i> (min)</th>${M.TABLE.map(([x]) => `<td>${x}</td>`).join('')}</tr>
        <tr><th><i>T</i>(<i>t</i>) (°C)</th>${M.TABLE.map(([, y]) => `<td>${y.toFixed(1)}</td>`).join('')}</tr>
      </table>
      <div class="eq">${tex(String.raw`\begin{aligned}T'(${C.at}) &\approx \frac{T(${C.hi}) - T(${C.lo})}{${C.hi} - ${C.lo}} \\ &= \frac{${M.Tread(C.hi).toFixed(1)} - ${M.Tread(C.lo).toFixed(1)}}{${C.hi - C.lo}} \\ &= ${t(M.ESTIMATE)}\ {}^\circ\text{C/min}\end{aligned}`)}</div>
      <p>放到情境中:在 <i>t</i> = ${C.at} min 时,温度大约以每分钟 ${f(-M.ESTIMATE, 1)} °C 的速度下降。单位:<i>T</i> 的单位除以 <i>t</i> 的单位。</p>
      <p>蓝色的<b>对称差商</b> [<i>T</i>(7 + <i>h</i>) − <i>T</i>(7 − <i>h</i>)]/2<i>h</i> 会收缩到真正的切线上,斜率为 ${f(M.dT(C.at))}。</p>
    `,
    cam: { target: [ST.cool + 3, 3.1, 0], az: -6, el: 3, dist: 23 }, lit: 'chord', look: {}, scene: 'cool',
    fig: "估计 T′(7)",
  },
  {
    kicker: '2.4', title: "可导性与连续性", sub: "导数不存在之处",
    body: `
      <p class="lede">如果 <i>f</i> 在 <i>a</i> 处可导,那么 <i>f</i> 在 <i>a</i> 处连续。反过来则不成立。</p>
      <p>要有导数,左侧(蓝色)和右侧(红色)的割线斜率必须趋近于<b>同一个有限</b>的数。在 <i>x</i> = 0 处:</p>
      <table class="data">
        <tr><th></th><th>左</th><th>右</th></tr>
        <tr><td>角点,|<i>x</i>|</td><td>−1</td><td>1</td></tr>
        <tr><td>尖点,<i>x</i><sup>2/3</sup></td><td>−∞</td><td>+∞</td></tr>
        <tr><td>竖直切线,<i>x</i><sup>1/3</sup></td><td>+∞</td><td>+∞</td></tr>
        <tr><td>跳跃</td><td>−∞</td><td>${f(M.rightSlope(M.FAILS[3].f, 1), 1)}</td></tr>
      </table>
      <p>前三种在 0 处连续但不可导;跳跃情形甚至不连续。</p>
      <p><b>分段衔接。</b><i>g</i>(<i>x</i>) 当 <i>x</i> ≤ ${M.PIECE.at} 时为 <i>x</i>²,当 <i>x</i> > ${M.PIECE.at} 时为 2<i>x</i> − 1。两段在 <i>x</i> = ${M.PIECE.at} 处都等于 ${M.PIECE.left(M.PIECE.at)},所以 <i>g</i> 连续;斜率 ${M.PIECE.dleft(M.PIECE.at)} 与 ${M.PIECE.dright(M.PIECE.at)} 相等,所以 <i>g</i> ′(${M.PIECE.at}) = ${M.PIECE.dright(M.PIECE.at)}。先检查连续性:不连续的话,斜率相等没有意义。</p>
    `,
    cam: { target: [ST.diff, 0.35, 0], az: -5, el: 3, dist: 25 }, lit: 'corner', look: {}, scene: 'diff',
    fig: "x = 0 处的左割线与右割线",
  },
  {
    kicker: '2.5', title: "幂函数求导法则", sub: "把指数落下来,再把指数减 1",
    body: `
      <p class="lede">对任意实数 <i>n</i>,${tex.inline(String.raw`\dfrac{d}{dx}\,x^n = n\,x^{n-1}`)}。</p>
      <p><b>为什么,取 <i>n</i> = 3。</b>把边长为 <i>x</i> 的立方体的边长增加 Δ<i>x</i>:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}&\frac{(x+\Delta x)^3 - x^3}{\Delta x} \\ &= 3x^2 + 3x\,\Delta x + (\Delta x)^2 \;\to\; 3x^2\end{aligned}`)}</div>
      <p>三个红色的薄片就是 3<i>x</i>²Δ<i>x</i>;蓝色的细条和黑色的小角块比 Δ<i>x</i> 缩小得更快。在 <i>x</i> = ${M.CUBE.x} 处,边长每增加一个单位,体积以 ${M.cubeSlope} 立方单位的速率增长。</p>
      <p>先把根式和倒数改写成幂:</p>
      <table class="data">
        <tr><th><i>f</i>(<i>x</i>)</th><th>写成幂</th><th><i>f</i> ′(<i>x</i>)</th></tr>
        <tr><td><i>x</i><sup>5</sup></td><td><i>x</i><sup>5</sup></td><td>5<i>x</i><sup>4</sup></td></tr>
        <tr><td>1/<i>x</i><sup>2</sup></td><td><i>x</i><sup>−2</sup></td><td>−2<i>x</i><sup>−3</sup> = −2/<i>x</i><sup>3</sup></td></tr>
        <tr><td>√<i>x</i></td><td><i>x</i><sup>1/2</sup></td><td>½<i>x</i><sup>−1/2</sup> = 1/(2√<i>x</i>)</td></tr>
      </table>
      <p>指数必须是常数:2<sup><i>x</i></sup> 不是幂函数。</p>
    `,
    cam: { target: [ST.cube + 0.5, 0.5, 0.5], az: 36, el: 24, dist: 21 }, lit: 'slabs', look: {}, scene: 'cube',
    fig: "(x + Δx)³ 的展开",
  },
  {
    kicker: '2.6', title: "和与常数倍", sub: "逐项求导",
    body: `
      <p class="lede">导数可以穿过和、差与常数因子,而常数本身的导数为 0:</p>
      <div class="eq">${tex(String.raw`\begin{gathered}(c)' = 0 \qquad (c\,f)' = c\,f' \\ (f \pm g)' = f' \pm g'\end{gathered}`)}</div>
      <p>在图中,<i>u</i> = <i>x</i>²/2(蓝色)的斜率为 <i>x</i>,<i>v</i> = 3 − <i>x</i>(灰色)的斜率为 −1。在每个 <i>x</i> 处,<i>u</i> + <i>v</i>(黑色)的斜率都是两者之和,即 <i>x</i> − 1。常数 3 只是把 <i>v</i> 抬高,并没有使它倾斜。</p>
      <p><b>例。</b>逐项求导:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}f(x) &= 4x^3 - 5x^2 + 7x - 2 \\ f'(x) &= 12x^2 - 10x + 7\end{aligned}`)}</div>
      <p>所以 <i>f</i> ′(${M.POLY.at}) = ${M.dpoly(M.POLY.at)}。−2 没有任何贡献。</p>
      <p>先拆开:(<i>x</i>² + 3)/<i>x</i> = <i>x</i> + 3<i>x</i><sup>−1</sup>,其导数为 1 − 3/<i>x</i>²。</p>
    `,
    cam: { target: [ST.sum + 1.25, 2.75, 0], az: -8, el: 3, dist: 25.5 }, lit: 'uv', look: {}, scene: 'sum',
    fig: "斜率相加",
  },
  {
    kicker: '2.7', title: "正弦、余弦、eˣ 和 ln x", sub: "需要掌握的四个导数",
    body: `
      <p class="lede"><i>x</i> 以弧度为单位:</p>
      <table class="data">
        <tr><th><i>f</i>(<i>x</i>)</th><td>sin <i>x</i></td><td>cos <i>x</i></td><td><i>e</i><sup><i>x</i></sup></td><td>ln <i>x</i></td></tr>
        <tr><th><i>f</i> ′(<i>x</i>)</th><td>cos <i>x</i></td><td>−sin <i>x</i></td><td><i>e</i><sup><i>x</i></sup></td><td>1/<i>x</i></td></tr>
      </table>
      <p><b>上图。</b>蓝点画出 sin <i>x</i> 的斜率,并描出 cos <i>x</i>:<i>x</i> = 0 时为 1,在峰值处为 0,在 ±π 处为 −1。</p>
      <p><b>下图。</b><i>e</i><sup><i>x</i></sup> 的导数就是它自己:它的斜率等于它的高度(虚线)。ln <i>x</i> 是它关于 <i>y</i> = <i>x</i> 的镜像,所以斜率互为倒数:在 (<i>a</i>, <i>e</i><sup><i>a</i></sup>) 处为 <i>e</i><sup><i>a</i></sup>,在 (<i>e</i><sup><i>a</i></sup>, <i>a</i>) 处为 1/<i>e</i><sup><i>a</i></sup>。</p>
      <p><b>例。</b>用 2.6 中的法则:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}&\tfrac{d}{dx}\big(3\sin x - 2e^x + 5\ln x\big) \\ &= 3\cos x - 2e^x + \tfrac5x\end{aligned}`)}</div>
      <p>在 <i>x</i> = ${M.MIX.at} 处:3 cos 1 − 2<i>e</i> + 5 = ${f(M.MIX.df(M.MIX.at), 3)}。</p>
    `,
    cam: { target: [ST.trig + 0.4, -0.75, 0], az: -6, el: 3, dist: 34 }, lit: 'cos', look: {}, scene: 'trig',
    fig: "sin x、eˣ 和 ln x 的斜率",
  },
  {
    kicker: '2.8', title: "乘积法则", sub: "不是导数的乘积",
    body: `
      <div class="eq">${tex(String.raw`(f g)' = f'g + f g'`)}</div>
      <p class="lede">把 <i>f</i>·<i>g</i> 看作边长分别为 <i>f</i> 和 <i>g</i> 的矩形的面积。</p>
      <p>让 <i>x</i> 增加 Δ<i>x</i>。面积增加一条红色的窄条 <i>f</i>·Δ<i>g</i>,一条蓝色的窄条 <i>g</i>·Δ<i>f</i>,以及一个黑色的小角块 Δ<i>f</i>·Δ<i>g</i>。除以 Δ<i>x</i> 并让它趋于 0:两条窄条给出 <i>f g</i> ′ + <i>g f</i> ′,小角块消失。</p>
      <p><b>由表格求。</b><i>f</i>(2) = ${M.PROD.f},<i>f</i> ′(2) = ${M.PROD.df},<i>g</i>(2) = ${M.PROD.g},<i>g</i> ′(2) = ${M.PROD.dg}。对于 <i>h</i> = <i>f g</i>:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}h'(2) &= f'(2)g(2) + f(2)g'(2) \\ &= ${M.PROD.df}\cdot${M.PROD.g} + ${M.PROD.f}\cdot${M.PROD.dg} = ${M.PROD_RATE}\end{aligned}`)}</div>
      <p>而不是 <i>f</i> ′(2)<i>g</i> ′(2) = ${M.PROD.df * M.PROD.dg}。这就是图中的情形:两边长为 ${M.PROD.f} 和 ${M.PROD.g},<i>x</i> 每增加一个单位,分别以 ${M.PROD.df} 和 ${M.PROD.dg} 的速率增长。</p>
      <p><b>由公式求。</b>(<i>x</i>²<i>e</i><sup><i>x</i></sup>)′ = 2<i>x</i> <i>e</i><sup><i>x</i></sup> + <i>x</i>²<i>e</i><sup><i>x</i></sup> = <i>x e</i><sup><i>x</i></sup>(<i>x</i> + 2)。</p>
    `,
    cam: { target: [ST.prod + 2, 1.2, 0], az: -16, el: 24, dist: 16.5 }, lit: 'stripG', look: {}, scene: 'prod',
    fig: "面积 f·g 在增长",
  },
  {
    kicker: '2.9', title: "商法则", sub: "分母乘分子的导数,减分子乘分母的导数",
    body: `
      <div class="eq">${tex(String.raw`\left(\frac{f}{g}\right)' = \frac{f'g - f g'}{g^2}, \quad g \ne 0`)}</div>
      <p class="lede">顺序很重要:交换分子中的两项,符号会反过来。</p>
      <p><b>例.</b> <i>q</i>(<i>x</i>) = (3<i>x</i> + 1)/(<i>x</i>² + 1):<i>f</i> = 3<i>x</i> + 1,<i>f</i> ′ = 3,<i>g</i> = <i>x</i>² + 1,<i>g</i> ′ = 2<i>x</i>。</p>
      <div class="eq">${tex(String.raw`\begin{aligned}q'(x) &= \frac{3(x^2+1) - (3x+1)(2x)}{(x^2+1)^2} \\ &= \frac{-3x^2 - 2x + 3}{(x^2+1)^2}\end{aligned}`)}</div>
      <p>在 <i>x</i> = ${M.QUOT.at} 处:<i>q</i> ′(1) = (3·2 − 4·2)/2² = ${tex.inline(fr(M.dq(M.QUOT.at)))}。用导数相除,3/(2·1) = 3/2,是错误的,连符号都不对。</p>
      <p>蓝色曲线是 <i>q</i> ′。它在切线水平处过零:在最高点(<i>x</i> = ${f(M.QPEAK, 3)})和最低点(<i>x</i> = ${f(M.QLOW, 3)})。</p>`,
    cam: { target: [ST.quot, 1, 0], az: -6, el: 3, dist: 24 }, lit: 'dquot', look: {}, scene: 'quot',
    fig: "q 及其斜率 q′",
  },
  {
    kicker: '2.10', title: "正切、余切、正割、余割", sub: "由正弦、余弦和商法则得出",
    body: `
      <p class="lede">把每个函数写成正弦与余弦的商,再用 2.9。对于 tan <i>x</i> = sin <i>x</i>/cos <i>x</i>,分子为 cos <i>x</i> · cos <i>x</i> − sin <i>x</i> · (−sin <i>x</i>):</p>
      <div class="eq">${tex(String.raw`\begin{aligned}(\tan x)' &= \frac{\cos^2 x + \sin^2 x}{\cos^2 x} \\ &= \frac{1}{\cos^2 x} = \sec^2 x\end{aligned}`)}</div>
      <table class="data">
        <tr><th><i>f</i>(<i>x</i>)</th><td>tan <i>x</i></td><td>cot <i>x</i></td><td>sec <i>x</i></td><td>csc <i>x</i></td></tr>
        <tr><th><i>f</i> ′(<i>x</i>)</th><td>sec² <i>x</i></td><td>−csc² <i>x</i></td><td>sec <i>x</i> tan <i>x</i></td><td>−csc <i>x</i> cot <i>x</i></td></tr>
      </table>
      <p>带“co-”的函数,导数带负号。</p>
      <p>在图中,tan <i>x</i> 在渐近线 ±π/2 之间上升,且从不水平:它的斜率 sec² <i>x</i>(蓝色)从不小于 1,只在 <i>x</i> = 0 时等于 1。在 <i>x</i> = π/4 处,斜率为 sec²(π/4) = ${f(M.sec2(Math.PI / 4), 0)}。</p>
      <p><b>例.</b> 在 <i>x</i> = π/3 处,(sec <i>x</i>)′ = sec(π/3) tan(π/3) = 2√3 ≈ ${f(Math.tan(Math.PI / 3) / Math.cos(Math.PI / 3), 3)}。</p>`,
    cam: { target: [ST.tan, 0.75, 0], az: -6, el: 3, dist: 25.5 }, lit: 'sec2', look: {}, scene: 'tan',
    fig: "tan x 及其斜率 sec² x",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const F = (x, n = 3) => f(x, n);
const failFacts = k => s => {
  const h = M.diffH(s.c), fn = M.FAILS.find(x => x.key === k).f;
  return [['h', F(h)], ["左割线斜率", F(M.leftSlope(fn, h), 2)], ["右割线斜率", F(M.rightSlope(fn, h), 2)]];
};
export const PLATES = {
  fcurve: { text: "f(x) = x³/3 − x 上升,在 x = −1 处转折,下降,在 x = 1 处转折,再次上升。", facts: s => { const x = M.pairX(s.c); return [['x', F(x)], ['f(x)', F(M.g(x))]]; } },
  ftangent: { text: "切线在一点与曲线相切,斜率与曲线在该点的斜率相同。它的斜率就是该 x 处的导数。", facts: s => { const x = M.pairX(s.c); return [['x', F(x)], ["斜率 f′(x) = x² − 1", F(M.dg(x))], ["所以 f 是", Math.abs(M.dg(x)) < 0.02 ? 'turning' : M.dg(x) > 0 ? 'increasing' : 'decreasing']]; } },
  fderiv: { text: "作为函数的导数:它在每个 x 处的高度,就是 f 在该 x 处的斜率。在 x = ±1 处为零,此时 f 转折;在两者之间为负,此时 f 下降。", facts: s => { const x = M.pairX(s.c); return [['x', F(x)], ['f′(x)', F(M.dg(x))]]; } },
  sgraph: { text: "小车的位置 s(t) = t² 米。越陡表示越快。P 标记 t = 1 s。", facts: () => [['P', '(1, 1)'], ['s′(t)', '2t'], ['s′(1)', "2 m/s"]] },
  secant: { text: "割线连接 P 和 h 秒后的 Q。它的斜率是该区间内的平均速度,2 + h。随着 h 缩小,它转向切线。", facts: s => { const h = M.secH(s.c); return [['h', `${F(h)} s`], ["Δs", `${F(M.s(1 + h) - M.s(1))} m`], ["斜率 Δs/h", `${F(M.secSlope(h))} m/s`]]; } },
  stangent: { text: "P 处的切线:割线的极限。它的斜率 2 m/s,是小车在 t = 1 s 这一时刻的速度。", facts: () => [['slope', "2.000 m/s"], ['line', "s = 1 + 2(t − 1)"]] },
  formula: { text: "这张表来自 T = 22 + 68e^(−t/10),即向 22 °C 室温的牛顿冷却。只有表格时,这条曲线是未知的。", facts: () => [["T′(7) 的精确值", `${F(M.dT(M.COOL.at))} °C/min`]] },
  data: { text: "五个读数。它们之间没有测量,所以斜率只能估计。", facts: () => M.TABLE.map(([x, y]) => [`T(${x})`, `${y.toFixed(1)} °C`]) },
  chord: { text: "过 t = 5 和 t = 9 两个读数的割线,它们是 7 两侧最近的读数。它的斜率就是 T′(7) 的估计值。", facts: () => [['slope', `(${M.Tread(9).toFixed(1)} − ${M.Tread(5).toFixed(1)})/4`], ["T′(7) ≈", `${f(M.ESTIMATE)} °C/min`]] },
  symm: { text: "以 t = 7 为中心的割线,从 7 − h 到 7 + h。h = 2 时就是表中的割线;h 缩小时它变成切线。", facts: s => { const h = M.coolH(s.c); return [['h', `${F(h)} min`], ["[T(7+h) − T(7−h)]/2h", `${F(M.symDiff(M.T, M.COOL.at, h))} °C/min`], ['T′(7)', `${F(M.dT(M.COOL.at))} °C/min`]]; } },
  corner: { text: "y = |x|。连续,但左侧斜率为 −1,右侧为 1。割线斜率不一致,所以在 0 处没有导数。", facts: failFacts('corner') },
  cusp: { text: "y = x^(2/3)。连续;两侧从相反方向竖直靠近,斜率 → −∞ 和 +∞。", facts: failFacts('cusp') },
  vert: { text: "y = x^(1/3)。连续;两侧割线都变为竖直。切线存在,但斜率为无穷大,所以 f′(0) 不存在。", facts: failFacts('vert') },
  jump: { text: "跳跃:f(0) = 0,但在 0 的左侧附近图像接近 1。不连续,所以不可导;左侧割线的斜率无界增大。", facts: failFacts('jump') },
  cube: { text: "边长 x = 2 的立方体:体积 x³ = 8。", facts: () => [['x', '2'], ['x³', '8']] },
  slabs: { text: "三块薄板,每块为 x × x × Δx:合计 3x²Δx,即新增体积中与 Δx 成正比的部分。除以 Δx:3x²。", facts: s => { const dx = M.cubeDx(s.c); return [["Δx", F(dx)], ['3x²Δx', F(3 * 4 * dx)], ['ΔV/Δx', F(M.cubeRate(dx))], ['3x²', `${M.cubeSlope}`]]; } },
  rods: { text: "三根细条,每根为 x × Δx × Δx。除以 Δx 后仍含有 Δx,所以在极限中消失。", facts: s => { const dx = M.cubeDx(s.c); return [['3x(Δx)²', F(3 * 2 * dx * dx, 4)], ["÷ Δx", F(6 * dx, 4)]]; } },
  corner3: { text: "角上的小立方体,各边为 Δx:(Δx)³。除以 Δx 为 (Δx)²,在极限中消失。", facts: s => { const dx = M.cubeDx(s.c); return [['(Δx)³', F(dx ** 3, 4)]]; } },
  u: { text: "u(x) = x²/2:斜率 x。", facts: s => { const x = M.sumX(s.c); return [['x', F(x)], ['u′(x)', F(M.du(x))]]; } },
  v: { text: "v(x) = 3 − x:处处斜率为 −1 的直线。3 决定高度,而不是斜率。", facts: () => [['v′(x)', '−1']] },
  uv: { text: "u + v = x²/2 − x + 3。在每个 x 处,它的切线斜率等于另外两条斜率之和。", facts: s => { const x = M.sumX(s.c); return [['u′', F(M.du(x))], ['v′', F(M.dv(x))], ["(u + v)′", F(M.du(x) + M.dv(x))]]; } },
  sin: { text: "y = sin x 的切线。它的斜率是 cos x。", facts: s => { const x = M.sinX(s.c); return [['x', F(x)], ["sin x", F(Math.sin(x))], ['slope', F(Math.cos(x))]]; } },
  cos: { text: "蓝点的高度是 sin x 在同一 x 处的斜率。它的轨迹是 y = cos x。", facts: s => { const x = M.sinX(s.c); return [['x', F(x)], ["cos x", F(Math.cos(x))]]; } },
  exp: { text: "y = eˣ:每一点的斜率都等于高度。灰色竖线是高度;红色切线具有该斜率。", facts: s => { const a = M.expA(s.c); return [['x', F(a)], ['eˣ', F(Math.exp(a))], ['slope', F(Math.exp(a))]]; } },
  ln: { text: "y = ln x 是 y = eˣ 关于 y = x 的反射,每个斜率 m 变为 1/m。所以 ln x 在 x 处的斜率是 1/x。", facts: s => { const a = M.expA(s.c), x = Math.exp(a); return [['x', F(x)], ["ln x", F(a)], ["斜率 1/x", F(1 / x)]]; } },
  area: { text: `边长为 f(2) = ${M.PROD.f} 和 g(2) = ${M.PROD.g} 的矩形:面积是乘积 f·g = ${M.PROD.f * M.PROD.g}。`, facts: () => [['f·g', `${M.PROD.f * M.PROD.g}`]] },
  stripG: { text: "f 不变,g 增加 Δg = g′Δx:一个窄条 f·Δg。每 Δx:f·g′。", facts: s => { const dx = M.prodDx(s.c); return [["Δx", F(dx)], ['f·Δg', F(M.PROD.f * M.PROD.dg * dx)], ['f·g′', `${M.PROD.f * M.PROD.dg}`]]; } },
  stripF: { text: "g 不变,f 增加 Δf = f′Δx:一个窄条 g·Δf。每 Δx:g·f′。", facts: s => { const dx = M.prodDx(s.c); return [["Δx", F(dx)], ['g·Δf', F(M.PROD.g * M.PROD.df * dx)], ['g·f′', `${M.PROD.g * M.PROD.df}`]]; } },
  cornerFG: { text: "角上的小块 Δf·Δg = f′g′(Δx)²。除以 Δx 后仍含有 Δx,所以在极限中消失。", facts: s => { const dx = M.prodDx(s.c); return [['Δf·Δg', F(M.PROD.df * M.PROD.dg * dx * dx, 4)], ['ΔA/Δx', F(M.prodRate(dx))], ['limit', `${M.PROD_RATE}`]]; } },
  quot: { text: "q = (3x + 1)/(x² + 1),及其切线。", facts: s => { const x = M.quotX(s.c); return [['x', F(x)], ['q(x)', F(M.q(x))], ['q′(x)', F(M.dq(x))]]; } },
  dquot: { text: "由商法则得到的 q′。q 上升处为正,在最高点和最低点为零,q 下降处为负。", facts: s => { const x = M.quotX(s.c); return [['x', F(x)], ['q′(x)', F(M.dq(x))]]; } },
  tan: { text: "y = tan x = sin x / cos x,在 cos x = 0 处无定义。在渐近线之间始终递增。", facts: s => { const x = M.tanX(s.c); return [['x', F(x)], ["tan x", F(Math.tan(x))], ['slope', F(M.sec2(x))]]; } },
  sec2: { text: "sec² x = 1/cos² x,即 tan x 的斜率。从不小于 1。", facts: s => { const x = M.tanX(s.c); return [['x', F(x)], ["sec² x", F(M.sec2(x))]]; } },
};
