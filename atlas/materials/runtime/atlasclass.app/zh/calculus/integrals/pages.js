// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST, live } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 2) => (x < -5e-10 ? '−' : '') + Math.abs(x).toFixed(n);
const ti = s => tex.inline(s), td = s => `<div class="eq">${tex(s)}</div>`;
const al = (...rows) => td(String.raw`\begin{aligned}${rows.join(String.raw`\\`)}\end{aligned}`);   // a working, one step per line
const R = String.raw;
const sums = Object.fromEntries(M.KINDS.map(k => [k, M.sum(k, M.N2)]));
const legs = M.TABLE.t.slice(1).map((t, i) => (t - M.TABLE.t[i]) * (M.TABLE.r[i] + M.TABLE.r[i + 1]) / 2);

export const PAGES = [
  {
    kicker: "第 6 章", title: "积分", sub: "把各部分加起来",
    body: `
      <p class="lede">导数把变化的量拆开,得到它的变化率。积分再把它拼回去:一片一片地累加 变化率 × 宽度,得到总量。</p>
      <p>图中在 ${ti(R`y = 1 + \tfrac{x^2}{4}`)} 下方,从 ${ti("x = 0")} 到 ${ti('4')} 摆放矩形。每个矩形是高乘宽;合在一起,它们几乎填满整个区域。用 ${M.N0} 个矩形时,和为 ${f(M.sum('right', M.N0), 3)};用 ${M.NS.at(-1)} 个时,和为 ${f(M.sum('right', M.NS.at(-1)), 3)};取极限时,它恰好等于面积,${ti(R`\tfrac{28}{3}`)} ≈ ${f(M.EXACT, 3)}。</p>
      <p>本章内容:变化率图像下方的面积意味着什么;用求和来估计它;定积分作为这些和的极限;微积分基本定理,它把面积变成原函数;以及求原函数的方法:基本法则、换元法和代数方法,BC 还包括分部积分、部分分式和反常积分。</p>
    `,
    cam: { target: [ST.riemann + 0.3, 0.2, 0], az: -34, el: 16, dist: 25 }, lit: 'slabsR', look: { open: 1 }, scene: 'open',
    fig: "用矩形填满面积",
  },
  {
    kicker: '6.1', title: "累积变化量", sub: "速率 × 时间,再累加",
    body: `
      <p class="lede">当变化率恒定时,变化量等于变化率 × 时间:即变化率图像下方矩形的面积。当变化率变化时,变化量仍然是其图像下方的面积。</p>
      <p>一个质点沿直线运动,速度为 ${ti(R`v(t) = t(4 - t)`)} m/s,时间为 ${ti(R`0 \le t \le 5`)}。一个坐标轴的单位是 m/s,另一个是 s,所以面积的单位是米。</p>
      <table class="data">
        <tr><th>时间段</th><th>面积</th><th>含义</th></tr>
        <tr><td>0 到 4 s,在轴上方</td><td>${ti(R`\tfrac{32}{3}`)} ≈ ${f(M.FWD1)}</td><td>向前 ${f(M.FWD1)} m</td></tr>
        <tr><td>4 到 5 s,在轴下方</td><td>${ti(R`\tfrac{7}{3}`)} ≈ ${f(M.BACK1)}</td><td>向后 ${f(M.BACK1)} m</td></tr>
      </table>
      <p>轴下方的面积计为负的变化量。<b>位移</b>为 ${f(M.FWD1)} − ${f(M.BACK1)} = ${f(M.DISP1)} m;<b>路程</b>把两部分都按正值计算,${f(M.FWD1)} + ${f(M.BACK1)} = ${f(M.DIST1)} m。</p>
      <p>数轴上的红点始终位于到目前为止的带符号面积处:图像在轴上方时它向前移动,在 ${ti("t = 4")} 处折返,此处 ${ti('v')} 变号。</p>`,
    cam: { target: [ST.flow + 0.5, -1.3, 0], az: -4, el: 4, dist: 33 }, lit: 'track', look: {}, scene: 'flow',
    fig: "速度,以及它累加出的路程",
  },
  {
    kicker: '6.2', title: "黎曼和", sub: "矩形与梯形",
    body: `
      <p class="lede">要估计面积,把 ${ti("[a, b]")} 分成若干小块,在每一块上放一个矩形或梯形,再把它们的面积相加。</p>
      <p>在 ${ti('[0, 4]')} 上 ${ti(R`f(x) = 1 + \tfrac{x^2}{4}`)} 的下方,分成 ${M.N2} 块,每块宽度为 1(精确面积为 ${f(M.EXACT, 3)}):</p>
      <table class="data">
        <tr><th>和</th><th>每块的高度</th><th>数值</th><th></th></tr>
        <tr><td>左端点</td><td>取左端点处的 ${ti('f')}</td><td>${f(sums.left)}</td><td>偏小</td></tr>
        <tr><td>右端点</td><td>取右端点处的 ${ti('f')}</td><td>${f(sums.right)}</td><td>偏大</td></tr>
        <tr><td>中点</td><td>取中点处的 ${ti('f')}</td><td>${f(sums.midpoint)}</td><td>偏小</td></tr>
        <tr><td>梯形</td><td>两端高度的平均值</td><td>${f(sums.trapezoid)}</td><td>偏大</td></tr>
      </table>
      <p>${ti('f')} <b>单调递增</b>,所以左端点和偏小,右端点和偏大。它是<b>凹向上</b>的,所以梯形位于曲线上方,中点和偏小。(递减或凹向下时,结论相反。)</p>
      <p>表格中的宽度可能不相等:要用各自的宽度。水以 ${ti('R(t)')} L/min 流入:</p>
      <table class="data"><tr><th>${ti('t')} (min)</th>${M.TABLE.t.map(t => `<td>${t}</td>`).join('')}</tr><tr><th>${ti('R(t)')}</th>${M.TABLE.r.map(r => `<td>${r}</td>`).join('')}</tr></table>
      <p>宽度为 ${M.TABLE.t.slice(1).map((t, i) => t - M.TABLE.t[i]).join(', ')} 的梯形:${legs.join(' + ')} = ${f(M.tableSum('trapezoid'), 1)} 升。</p>`,
    cam: { target: [ST.riemann, 0.15, 0], az: -6, el: 4, dist: 22 }, lit: 'slabsR', look: { cyc: 1 }, scene: 'cycle',
    fig: "左端点、右端点、中点、梯形",
  },
  {
    kicker: '6.3', title: "定积分", sub: "和的极限",
    body: `
      <p class="lede">分得越多、越细,估计越精确。定积分就是小块缩小到零时这些和所趋近的值。</p>
      <p>写成求和符号形式的右端点和,其中 ${ti(R`\Delta x = \tfrac{b-a}{n}`)} 且 ${ti(R`x_i = a + i\,\Delta x`)}:</p>
      ${td(R`\int_a^b f(x)\,dx = \lim_{n\to\infty} \sum_{i=1}^{n} f(x_i)\,\Delta x`)}
      <p>对于连续的 ${ti('f')},极限存在,左端点和、右端点和与中点和都趋近于它。在 ${ti('[0, 4]')} 上 ${ti(R`1 + \tfrac{x^2}{4}`)} 的下方:</p>
      <table class="data"><tr><th>${ti('n')}</th>${[4, 16, 64].map(n => `<td>${n}</td>`).join('')}<td>→ ∞</td></tr>
        <tr><th>右端点和</th>${[4, 16, 64].map(n => `<td>${f(M.sum('right', n), 3)}</td>`).join('')}<td>${f(M.EXACT, 3)}</td></tr></table>
      <p>把极限倒过来读,对应各个部分:</p>
      ${td(R`\lim_{n\to\infty} \sum_{i=1}^{n} \Big(1 + \frac14\Big(\frac{4i}{n}\Big)^2\Big)\frac{4}{n}`)}
      <p>${ti(R`\Delta x = \tfrac4n`)} 表示 ${ti("b - a = 4")},${ti(R`x_i = \tfrac{4i}{n}`)} 表示 ${ti("a = 0")}:它是 ${ti(R`\int_0^4 \big(1 + \tfrac{x^2}{4}\big)\,dx`)}。若改为从 ${ti("a = 1")} 开始,${ti(R`x_i = 1 + \tfrac{4i}{n}`)},同样的和为 ${ti(R`\int_1^5 \big(1 + \tfrac{(x-1)^2}{4}\big)\,dx`)}。</p>`,
    cam: { target: [ST.riemann, 0.15, 0], az: 8, el: 6, dist: 22 }, lit: 'slabsR', look: {}, scene: 'refine',
    fig: "把分段加倍",
  },
  {
    kicker: '6.4', title: "累积函数", sub: "微积分基本定理,第一部分",
    body: `
      <p class="lede">让上限变动,积分就成了一个函数:到目前为止的面积。</p>
      <p>上方的图像是 ${ti('f')}:在 ${ti('[-2, 2]')} 上是半径为 2 的半圆,然后是通向 ${ti('(4, -2)')} 和 ${ti('(6, 0)')} 的线段。下方是 ${ti(R`g(x) = \int_{-2}^{x} f(t)\,dt`)}。</p>
      <p>再往前一小段 ${ti('h')},面积增加了约 ${ti(R`f(x)\,h`)}:${ti('g')} 以变化率 ${ti('f(x)')} 上升。这就是<b>微积分基本定理</b>:</p>
      ${td(R`\frac{d}{dx}\int_a^x f(t)\,dt = f(x)`)}
      <p>所以 ${ti(R`g(2) = 2\pi`)}(半个圆盘)且 ${ti(R`g'(1) = f(1) = \sqrt3`)};${ti('g')} 处的蓝色切线斜率为 ${ti('f(x)')}。</p>
      <p>当函数 ${ti('u(x)')} 作上限时,链式法则会多出一个因子 ${ti(R`u'(x)`)}。对于 ${ti(R`h(x) = \int_{-2}^{x^2} f(t)\,dt`)}:</p>
      ${al(R`h'(x) &= f(x^2)\cdot 2x`, R`h'(1) &= 2f(1) = 2\sqrt3 \approx ${f(M.H1, 3)}`)}`,
    cam: { target: [ST.acc, 0.35, 0], az: -4, el: 3, dist: 35 }, lit: 'tangentG', look: {}, scene: 'acc',
    fig: "到目前为止的面积及其斜率",
  },
  {
    kicker: '6.5', title: "解读累积函数", sub: "f 告诉我们关于 g 的什么",
    body: `
      <p class="lede">因为 ${ti(R`g' = f`)},所以 ${ti('f')} 的图像就是 ${ti('g')} 的斜率图像,导数各章中的内容都可以从中读出。</p>
      <table class="data">
        <tr><th>${ti('f')} 的图像</th><th>则 ${ti('g')}</th></tr>
        <tr><td>在轴上方</td><td>递增</td></tr>
        <tr><td>由正变负穿过</td><td>在相对极大值处</td></tr>
        <tr><td>递增(${ti(R`g'' = f' > 0`)})</td><td>凹向上</td></tr>
        <tr><td>转折(${ti('f')} 的极大或极小)</td><td>在拐点处</td></tr>
      </table>
      <p>这里 ${ti('g')} 在 ${ti('(-2, 2)')} 上递增,在 ${ti('(2, 6)')} 上递减:最大值为 ${ti(R`g(2) = 2\pi \approx ${f(2 * Math.PI)}`)}。求绝对最小值要比较两个端点,${ti("g(-2) = 0")} 和 ${ti(R`g(6) = 2\pi - 4 \approx ${f(M.gS(6))}`)}:它是 0,在 ${ti("x = -2")} 处取得。</p>
      <p>${ti('f')} 在 ${ti('(-2, 0)')} 和 ${ti('(4, 6)')} 上递增,其中在 ${ti('g')} 上凹向上,在 ${ti('(0, 4)')} 上递减,其中凹向下。${ti('f')} 在 ${ti("x = 0")} 和 ${ti('4')} 处的转折就是 ${ti('g')} 的拐点。</p>`,
    cam: { target: [ST.acc, 0.35, 0], az: 5, el: 3, dist: 35 }, lit: 'features', look: { feat: 1 }, scene: 'acc',
    fig: "最大值与拐弯处",
  },
  {
    kicker: '6.6', title: "定积分的性质", sub: "拆分、翻转、数乘",
    body: `
      <p class="lede">定积分的相加、数乘和反向,与带符号面积应有的规律一致。</p>
      <table class="data">
        <tr><td>${ti(R`\int_a^a f = 0`)}</td><td>没有宽度,就没有面积</td></tr>
        <tr><td>${ti(R`\int_b^a f = -\int_a^b f`)}</td><td>上下限颠倒,符号翻转</td></tr>
        <tr><td>${ti(R`\int_a^c f + \int_c^b f = \int_a^b f`)}</td><td>相邻的两块相加</td></tr>
        <tr><td>${ti(R`\int_a^b (kf \pm g) = k\!\int_a^b f \pm \int_a^b g`)}</td><td>常数和求和可以提到积分外</td></tr>
      </table>
      <p>这种拆分对任意 ${ti('c')} 都成立:图中 ${ti('c')} 来回滑动,红色和蓝色两块的面积之和始终是同一个总数。</p>
      <p>对于这个 ${ti('f')},半圆盘给出 ${ti(R`\int_{-2}^{2} f = 2\pi`)},下方的三角形给出 ${ti(R`\int_{2}^{6} f = -\tfrac12(4)(2) = -4`)},所以 ${ti(R`\int_{-2}^{6} f = 2\pi - 4 \approx ${f(M.intS(-2, 6))}`)} 且 ${ti(R`\int_{6}^{2} f = 4`)}。数乘并相加:</p>
      ${al(R`\int_{-2}^{6} (3f + 1)\,dx &= 3(2\pi - 4) + 8`, R`&= 6\pi - 4 \approx ${f(M.SCALED)}`)}
      <p>常数 1 的积分等于区间的宽度 8,而不是 1。</p>`,
    cam: { target: [ST.prop + 0.1, -1, 0], az: -3, el: 3, dist: 25 }, lit: 'splitC', look: {}, scene: 'prop',
    fig: "在任意 c 处拆分",
  },
  {
    kicker: '6.7', title: "微积分基本定理,第二部分", sub: "用原函数求面积",
    body: `
      <p class="lede">要精确求面积,不必求和式的极限:任何一个原函数都可以。如果 ${ti(R`F' = f`)} 且 ${ti('f')} 在 ${ti("[a, b]")} 上连续,</p>
      ${td(R`\int_a^b f(x)\,dx = F(b) - F(a)`)}
      <p>原因:${ti(R`G(x) = \int_a^x f`)} 是一个原函数(第一部分),且 ${ti("G(a) = 0")};其他任何原函数都是 ${ti("G + C")},而 ${ti('C')} 在作差时抵消了。</p>
      ${al(R`\int_1^2 x^2\,dx &= \Big[\frac{x^3}{3}\Big]_1^2`, R`&= \frac83 - \frac13 = \frac73 \approx ${f(M.FTC7, 3)}`)}
      <p>图中 ${ti('x^2')} 下方的红色面积从 ${ti("x = 1")} 开始增长,右侧的红色增量 ${ti('F(b) - F(a)')} 也随之增长。曲线 ${ti(R`\tfrac{x^3}{3} + C`)} 会随着 ${ti('C')} 的变化而上下起伏;而增量从不变。</p>
      <p>反过来读,这就是<b>净变化定理</b>,${ti(R`F(b) = F(a) + \int_a^b F'(x)\,dx`)}:如果 ${ti(`F(1) = ${M.T7.F1}`)} 且 ${ti(R`F'(x) = x^2`)},那么 ${ti(R`F(2) = ${M.T7.F1} + \tfrac73 = \tfrac{22}{3}`)}。</p>`,
    cam: { target: [ST.ftc - 0.4, 0.3, 0], az: -3, el: 3, dist: 25 }, lit: 'rise', look: {}, scene: 'ftc',
    fig: "面积就是函数值的增量",
  },
  {
    kicker: '6.8', title: "原函数", sub: "求导的逆运算",
    body: `
      <p class="lede">${ti(R`\int f(x)\,dx = F(x) + C`)} 的意思是 ${ti(R`F' = f`)}。${ti("+ C")} 很重要:${ti('F')} 的每一种竖直平移都有相同的导数。</p>
      <table class="data">
        <tr><td>${ti(R`\int x^n\,dx = \frac{x^{n+1}}{n+1} + C,\ n \ne -1`)}</td><td>${ti(R`\int \frac1x\,dx = \ln|x| + C`)}</td></tr>
        <tr><td>${ti(R`\int e^x\,dx = e^x + C`)}</td><td>${ti(R`\int a^x\,dx = \frac{a^x}{\ln a} + C`)}</td></tr>
        <tr><td>${ti(R`\int \cos x\,dx = \sin x + C`)}</td><td>${ti(R`\int \sin x\,dx = -\cos x + C`)}</td></tr>
        <tr><td>${ti(R`\int \sec^2 x\,dx = \tan x + C`)}</td><td>${ti(R`\int \sec x\tan x\,dx = \sec x + C`)}</td></tr>
        <tr><td>${ti(R`\int \frac{dx}{1+x^2} = \arctan x + C`)}</td><td>${ti(R`\int \frac{dx}{\sqrt{1-x^2}} = \arcsin x + C`)}</td></tr>
      </table>
      <p>和与常数倍可以逐项处理:</p>
      ${td(R`\int (x^2 - 1)\,dx = \frac{x^3}{3} - x + C`)}
      <p>图中画出了这一族曲线中的五条。在每个 ${ti('x')} 处,它们的切线都平行,斜率都是 ${ti("x^2 - 1")}:它们只是高度不同。再多一个条件就能确定其中一条曲线:${ti(`F(0) = ${M.C8}`)} 给出 ${ti(`C = ${M.C8}`)},即红色那条。</p>`,
    cam: { target: [ST.family + 0.2, 0, 0], az: 3, el: 3, dist: 25 }, lit: 'family', look: {}, scene: 'family',
    fig: "一个斜率,许多高度",
  },
  {
    kicker: '6.9', title: "换元法", sub: "链式法则的逆用",
    body: `
      <p class="lede">链式法则告诉我们 ${ti(R`\frac{d}{dx}F(g(x)) = f(g(x))\,g'(x)`)}。所以当被积函数具有这种形式时,令 ${ti("u = g(x)")},则 ${ti(R`du = g'(x)\,dx`)}:</p>
      ${td(R`\int f(g(x))\,g'(x)\,dx = \int f(u)\,du`)}
      <p>积分限也要改变,从 ${ti('x')} 的值变为 ${ti('u')} 的值。取 ${ti("u = x^2")}:</p>
      ${al(R`&\int_0^{\sqrt{\pi/2}} 2x\cos(x^2)\,dx`, R`&= \int_0^{\pi/2} \cos u\,du`, R`&= \sin\tfrac\pi2 - \sin 0 = 1`)}
      <p>原因:宽度为 ${ti('dx')}、位于 ${ti('x')} 的一条细条,落到 ${ti("u = x^2")} 处,被拉伸为宽度 ${ti(R`du = 2x\,dx`)}。因子 ${ti('2x')} 正是这种拉伸,所以蓝色细条的面积相等,红色面积也同时填满。</p>
      <p>缺少常数可以补上,${ti(R`\int x\cos(x^2)\,dx = \tfrac12\sin(x^2) + C`)};缺少 ${ti('x')} 则不行。</p>`,
    cam: { target: [ST.sub + 0.25, -0.1, 0], az: -3, el: 3, dist: 25 }, lit: 'strips', look: {}, scene: 'sub',
    fig: "同一块面积,在 x 中和在 u 中",
  },
  {
    kicker: '6.10', title: "除法与配方", sub: "先改写,再积分",
    body: `
      <p class="lede">有些有理函数不符合任何现成的法则;先做一点代数变形,就能化成符合法则的形式。<b>多项式长除法</b>,适用于分子的次数不小于分母的次数时:</p>
      ${td(R`\frac{x^2+2x+2}{x+1} = (x + 1) + \frac{1}{x+1}`)}
      ${al(R`&\int_0^2 \frac{x^2+2x+2}{x+1}\,dx`, R`&= \Big[\frac{x^2}{2} + x + \ln|x+1|\Big]_0^2`, R`&= 4 + \ln 3 \approx ${f(M.DIV10, 3)}`)}
      <p>上图中,位于 ${ti("x + 1")} 上方的红色一层被抬了起来:它就是 ${ti(R`\tfrac{1}{x+1}`)} 本身。</p>
      <p><b>配方</b>,适用于分母是没有实根的二次式,然后 ${ti(R`\int \frac{du}{u^2 + a^2} = \frac1a\arctan\frac ua`)}:</p>
      ${al(R`\int_{-1}^{1} \frac{4\,dx}{(x+1)^2 + 4} &= \Big[2\arctan\frac{x+1}{2}\Big]_{-1}^{1}`, R`&= 2\cdot\frac\pi4 = \frac\pi2`)}
      <p>下图:${ti(R`\tfrac{4}{x^2+4}`)} 向左平移 1 个单位,落到 ${ti(R`\tfrac{4}{x^2+2x+5}`)} 上。配方就是一次平移。</p>`,
    cam: { target: [ST.div + 0.6, 0.55, 0], az: -3, el: 3, dist: 28 }, lit: 'quotient', look: {}, scene: 'div',
    fig: "商加余式;一次平移",
  },
  {
    kicker: "6.11 · BC", title: "分部积分法", sub: "乘积法则的逆用",
    body: `
      <p class="lede">乘积法则 ${ti(R`(uv)' = u'v + uv'`)},经过积分和移项,得到</p>
      ${td(R`\int u\,dv = uv - \int v\,du`)}
      <p>选择 ${ti('u')},使其求导后变简单,并让 ${ti('dv')} 容易积分。对于 ${ti(R`\int_0^1 xe^x\,dx`)},取 ${ti("u = x")},${ti(R`dv = e^x dx`)},所以 ${ti("du = dx")},${ti(R`v = e^x`)}:</p>
      ${al(R`\int_0^1 x e^x\,dx &= \big[x e^x\big]_0^1 - \int_0^1 e^x\,dx`, R`&= e - (e - 1) = 1`)}
      <p>图中画出了 ${ti(R`(u, v) = (x, e^x)`)}。曲线把矩形 ${ti('uv')} 分成下方的 ${ti(R`\int v\,du`)}(红色)和旁边的 ${ti(R`\int u\,dv`)}(蓝色):在 ${ti("x = 1")} 处,${ti("(e - 1) + 1 = e")}。</p>
      <p>同样的选择也适用于 ${ti(R`\int x\cos x\,dx = x\sin x + \cos x + C`)}。对于 ${ti(R`\int \ln x\,dx`)},取 ${ti(R`u = \ln x`)},${ti("dv = dx")}。</p>`,
    cam: { target: [ST.parts + 0.15, 0.1, 0], az: -3, el: 3, dist: 22 }, lit: 'rectP', look: {}, scene: 'parts',
    fig: "uv,被曲线分开",
  },
  {
    kicker: "6.12 · BC", title: "部分分式", sub: "先拆分,再取对数",
    body: `
      <p class="lede">如果分母能分解成互不相同的一次因式,这个函数就能拆成简单分式,每一项的积分都是一个对数。</p>
      ${al(R`\frac{3}{x(x+3)} &= \frac{A}{x} + \frac{B}{x+3}`, R`3 &= A(x+3) + Bx`)}
      <p>选择 ${ti('x')} 来消去一项:${ti("x = 0")} 得到 ${ti("3 = 3A")},所以 ${ti("A = 1")};${ti("x = -3")} 得到 ${ti("3 = -3B")},所以 ${ti("B = -1")}。</p>
      ${al(R`&\int_1^3 \Big(\frac1x - \frac{1}{x+3}\Big)dx`, R`&= \Big[\ln\frac{x}{x+3}\Big]_1^3 = \ln\frac12 - \ln\frac14`, R`&= \ln 2 \approx ${f(M.PF12, 3)}`)}
      <p>图中红色的 ${ti(R`\tfrac1x`)} 与蓝色的 ${ti(R`-\tfrac{1}{x+3}`)} 逐个高度相加,得到黑色曲线:红色条上升,蓝色条回落,最后落在曲线上。灰色面积是 ${ti(R`\ln 2`)}。(如果分子的次数不小于分母的次数,先做除法。)</p>`,
    cam: { target: [ST.pf + 0.35, 0.3, 0], az: -3, el: 3, dist: 22 }, lit: 'pieceA', look: {}, scene: 'pf',
    fig: "两个简单的部分,一条曲线",
  },
  {
    kicker: "6.13 · BC", title: "反常积分", sub: "无限延伸的区域,面积有限吗?",
    body: `
      <p class="lede">在无穷区间上的积分,或被积函数趋于无穷的积分,都定义为极限。若极限存在,则积分<b>收敛</b>;否则<b>发散</b>。</p>
      ${al(R`\int_1^\infty \frac{dx}{x^2} &= \lim_{b\to\infty}\Big(1 - \frac1b\Big) = 1`, R`\int_1^\infty \frac{dx}{x} &= \lim_{b\to\infty} \ln b = \infty`)}
      <p>两条曲线看起来很像,但在下图中,红色面积到目前为止趋于 1,而蓝色面积不断增大。在 ${ti(`b = ${M.B13}`)} 时,它们分别是 ${f(M.area2(M.B13), 3)} 和 ${f(M.area1(M.B13), 3)};${ti(R`\ln b`)} 会超过任何界限,只是增长得很慢。一般地,${ti(R`\int_1^\infty x^{-p}\,dx`)} 收敛,当且仅当 ${ti("p > 1")}。</p>
      <p>当函数在端点处无界时,就在该端点处取极限:</p>
      ${td(R`\int_0^1 \frac{dx}{\sqrt x} = \lim_{a\to 0^+}\big(2 - 2\sqrt a\big) = 2`)}`,
    cam: { target: [ST.improper + 0.3, -0.45, 0], az: -3, el: 3, dist: 27 }, lit: 'tally', look: {}, scene: 'improper',
    fig: "一块面积趋于定值,另一块不会",
  },
  {
    kicker: '6.14', title: "选择方法", sub: "先看被积函数",
    body: `
      <p class="lede">积分之前,先看被积函数的形式,它通常会告诉你该用什么方法。</p>
      <table class="data">
        <tr><th>被积函数</th><th>方法</th><th>原函数</th><th>${ti(R`\int_0^3`)}</th></tr>
        ${M.PICK.map(p => `<tr><td>${ti(p.tex)}</td><td>${p.how}</td><td>${ti(p.anti)}</td><td>${f(p.val, 3)}</td></tr>`).join('')}
      </table>
      <p>按以下顺序检查:基本公式(必要时先展开);一个函数乘以其内层函数的导数;有理函数,分子次数 ≥ 分母次数;分母是无实根的二次式;在 BC 中,还有不同类型函数的乘积,或分母含互不相同的一次因式。</p>
      <p>注意容易混淆的情形:${ti(R`\frac{2x}{x^2+1}`)} 用换元法(得到对数),而 ${ti(R`\frac{1}{x^2+1}`)} 得到反正切。</p>`,
    cam: { target: [ST.pick + 0.2, 0.4, 0], az: -3, el: 3, dist: 22 }, lit: 'integrand', look: {}, scene: 'pick',
    fig: "六个被积函数,六种方法",
  },
];

const f3 = x => f(x, 3);
export const PLATES = {
  // opener, 6.2, 6.3
  curveR: { text: "被积函数 f(x) = 1 + x²/4,区间为 [0, 4]。它在此区间上递增且上凹,这决定了哪些和会偏大。其下方的精确面积是 28/3。", facts: () => [['f(0), f(4)', '1, 5'], ['antiderivative', "x + x³/12"], ["精确面积", f3(M.EXACT)]] },
  slabsR: { text: "每个窄条是和式中的一项:高度乘以宽度 Δx。高度取自该小段的左端点、右端点或中点;梯形则同时用到两个端点。分段越多,误差越小。", facts: s => {
    const k = live.cyc ? M.kindAt(s.c) : 'right', n = live.cyc ? M.N2 : live.open ? M.N0 : M.nAt(s.c), v = M.sum(k, n);
    return [['kind', k], ['n', `${n}`], ["Δx", f3(4 / n)], ['sum', f3(v)], ['exact', f3(M.EXACT)], ['error', f3(v - M.EXACT)]]; } },
  // 6.1
  rate: { text: "速度 v(t) = t(4 − t) m/s。在坐标轴上方,质点向前运动;在下方,则向后运动。它下方的面积(轴下方的面积记为负)就是位移。", facts: () => [["0–4 s 的面积", `+${f3(M.FWD1)} m`], ["4–5 s 的面积", `−${f3(M.BACK1)} m`], ['displacement', `${f3(M.DISP1)} m`], ['distance', `${f3(M.DIST1)} m`]] },
  now: { text: "面积已扫过的那一时刻。这里的变化率表示面积(也就是位置)变化得有多快。", facts: s => { const t = M.flowT(s.c); return [['t', `${f(t)} s`], ['v(t)', `${f(M.v1(t))} m/s`], ["目前的面积", `${f3(M.X1(t))} m`]]; } },
  track: { text: "质点所在的位置:从 0 到现在的带符号面积。当 v > 0 时它向前运动,在 t = 4 时停下,然后折返。", facts: s => { const t = M.flowT(s.c), x = M.X1(t), d = t <= 4 ? x : M.FWD1 + (M.FWD1 - x); return [['t', `${f(t)} s`], ['position', `${f3(x)} m`], ["已走过的路程", `${f3(d)} m`]]; } },
  // 6.4–6.5
  fGraph: { text: "f:以原点为圆心、半径为 2 的半圆,接着是从 (2, 0) 到 (4, −2) 的线段,再有一条线段回到 (6, 0)。轴上方的面积使 g 增大,轴下方的面积使 g 减小。", facts: s => { const x = M.accX(s.c); return [['x', f(x)], ['f(x)', f3(M.fS(x))], ["上方的面积", '2π'], ["下方的面积", '4']]; } },
  gGraph: { text: "g(x) = ∫ f(t) dt,从 −2 到 x,即到目前为止的带符号面积。灰色是整个图像,红色是已扫过的部分。", facts: s => { const x = M.accX(s.c); return [['x', f(x)], ['g(x)', f3(M.gS(x))], ['g(−2), g(2), g(6)', `0, ${f3(2 * Math.PI)}, ${f3(M.gS(6))}`]]; } },
  tangentG: { text: "g 在 x 处的切线。它的斜率是 f(x),可直接从上图读出:微积分基本定理,d/dx ∫ f(t) dt = f(x)。", facts: s => { const x = M.accX(s.c), h = 1e-4; return [['x', f(x)], ["g 的斜率(数值)", f3((M.gS(x + h) - M.gS(x - h)) / (2 * h))], ['f(x)', f3(M.fS(x))]]; } },
  features: { text: "g 在 f 由正变负处(x = 2)取得最大值,在 f 转折处(x = 0,即峰值处,和 x = 4,即最低点处)有拐点。", facts: () => [['max', `g(2) = 2π ≈ ${f3(2 * Math.PI)}`], ['inflection', `g(0) = π ≈ ${f3(Math.PI)}`], ['inflection', `g(4) = 2π − 2 ≈ ${f3(M.gS(4))}`], ["绝对最小值", "g(−2) = 0"]] },
  // 6.6
  fProp: { text: "同一个 f:一个半圆,然后是轴下方的一个三角形。", facts: () => [["∫ 从 −2 到 2", `2π ≈ ${f3(2 * Math.PI)}`], ["∫ 从 2 到 6", '−4'], ["∫ 从 −2 到 6", `2π − 4 ≈ ${f3(M.intS(-2, 6))}`]] },
  splitC: { text: "在 c 处把 [−2, 6] 分开:从 −2 到 c 的积分(红色)加上从 c 到 6 的积分(蓝色)等于整体,无论 c 在哪里。", facts: s => { const c = M.propC(s.c), l = M.intS(-2, c), r = M.intS(c, 6); return [['c', f(c)], ["∫ 从 −2 到 c", f3(l)], ["∫ 从 c 到 6", f3(r)], ['sum', f3(l + r)]]; } },
  // 6.7
  fFtc: { text: "f(x) = x²。红色面积从 a = 1 到 b。", facts: s => { const b = M.ftcB(s.c); return [['b', f(b)], ["面积(辛普森法)", f3(M.simpson(M.f7, 1, Math.max(b, 1)))]]; } },
  FFtc: { text: "F(x) = x³/3 + C。任意 C 都给出 x² 的一个原函数;图中会不断改变 C。", facts: s => [["当前的 C", f(M.ftcC(s.c))], ['F′(x)', 'x²']] },
  rise: { text: "F 从 x = a 到 x = b 的增量。它等于 f 下方的面积,而 C 把两端抬高同样的量,因此被抵消。", facts: s => { const b = M.ftcB(s.c), C = M.ftcC(s.c); return [['F(a)', f3(M.F7(1) + C)], ['F(b)', f3(M.F7(b) + C)], ['F(b) − F(a)', f3(M.F7(b) - M.F7(1))], ["在 b = 2 处", `7/3 ≈ ${f3(M.FTC7)}`]]; } },
  // 6.8
  family: { text: "x² − 1 的原函数彼此相差一个常数:每个都是 x³/3 − x 上下平移。在任意 x 处,它们的切线互相平行。", facts: s => { const x = M.famX(s.c); return [['x', f(x)], ["各自的斜率", f3(M.f8(x))], ["显示的 C", '−2, −1, 0, 1, 2']] } },
  picked: { text: "初始条件选出其中一个:F(0) = 1 给出 0 − 0 + C = 1,所以 F(x) = x³/3 − x + 1。", facts: s => { const x = M.famX(s.c); return [['F(x)', "x³/3 − x + 1"], ['F(0)', '1'], [`F(${f(x)})`, f3(M.F8(x) + 1)]]; } },
  // 6.9
  xSide: { text: "原样写出的积分,以 x 为变量:2x cos(x²),从 0 到 √(π/2)。", facts: s => { const x = M.subX(s.c); return [['x', f3(x)], ["目前的面积", f3(M.simpson(M.h9, 0, x))]]; } },
  uSide: { text: "令 u = x² 之后:cos u,从 0 到 π/2。它到目前为止的面积是 sin u。", facts: s => { const x = M.subX(s.c); return [["u = x²", f3(x * x)], ["到目前为止的面积,sin u", f3(Math.sin(x * x))]]; } },
  strips: { text: "x 处宽为 dx 的窄条,以及它在 u 中的位置:位于 x²,宽度为 (x + dx)² − x² ≈ 2x dx。变高变窄,或变矮变宽:面积相同。", facts: s => { const x = M.subX(s.c), x2 = Math.min(x + M.DX9, M.XB9); return [["x 中的宽度", f3(x2 - x)], ["u 中的宽度", f3(x2 * x2 - x * x)], ["x 中的面积", f3(M.simpson(M.h9, x, x2, 40))], ["u 中的面积", f3(Math.sin(x2 * x2) - Math.sin(x * x))]]; } },
  // 6.10
  quotient: { text: "长除法:(x² + 2x + 2) ÷ (x + 1) = x + 1,余数为 1。蓝色直线是商 x + 1;红色一层是 1/(x + 1)。", facts: () => [["∫₀² (x + 1)", '4'], ["∫₀² 1/(x + 1)", `ln 3 ≈ ${f3(Math.log(3))}`], ['total', f3(M.DIV10)]] },
  square: { text: "x² + 2x + 5 = (x + 1)² + 4,所以这条曲线是 4/(u² + 4) 向左平移 1,积分得到反正切。", facts: s => [["当前平移量", f(M.shift10(s.c))], ["∫ 从 −1 到 1", `π/2 ≈ ${f3(M.SQV10)}`]] },
  // 6.11
  curveP: { text: "当 x 从 0 到 1 时,(u, v) = (x, eˣ) 描出的曲线。", facts: s => { const x = M.partsS(s.c); return [['x', f3(x)], ['u', f3(x)], ['v', f3(Math.exp(x))]]; } },
  rectP: { text: "以 (u, v) 为顶点的矩形面积为 uv。曲线把它分成 ∫ v du(红色,曲线下方)和 ∫ u dv(蓝色,曲线旁边)。这就是分部积分,用图来表示。", facts: s => { const x = M.partsS(s.c); return [['uv', f3(x * Math.exp(x))], ["∫ v du", f3(M.vdu(x))], ["∫ u dv", f3(M.udv(x))], ['sum', f3(M.vdu(x) + M.udv(x))]]; } },
  // 6.12
  fPf: { text: "被积函数 3/(x(x + 3)),即两部分之和。从 1 到 3 的灰色面积是 ln 2。", facts: s => { const x = M.pfX(s.c); return [['x', f(x)], ['f(x)', f3(M.f12(x))], ["∫ 从 1 到 3", `ln 2 ≈ ${f3(M.PF12)}`]]; } },
  pieceA: { text: "1/x:A/x 这一项,A = 1,由在 3 = A(x + 3) + Bx 中取 x = 0 得到。", facts: s => { const x = M.pfX(s.c); return [['x', f(x)], ['1/x', f3(M.pA12(x))], ["∫ 从 1 到 3", `ln 3 ≈ ${f3(Math.log(3))}`]]; } },
  pieceB: { text: "−1/(x + 3):B/(x + 3) 这一项,B = −1,由取 x = −3 得到。", facts: s => { const x = M.pfX(s.c); return [['x', f(x)], ["−1/(x + 3)", f3(M.pB12(x))], ["∫ 从 1 到 3", `−ln (6/4) ≈ ${f3(-Math.log(1.5))}`]]; } },
  // 6.13
  inv1: { text: "y = 1/x。从 1 到 b 的面积是 ln b,它无界增长:从 1 到 ∞ 的积分发散。", facts: s => { const b = M.impB(s.c); return [['b', f(b)], ['area', f3(M.area1(b))], ["当 b → ∞ 时", '∞']]; } },
  inv2: { text: "y = 1/x²。从 1 到 b 的面积是 1 − 1/b,它永远不超过 1:从 1 到 ∞ 的积分收敛于 1。", facts: s => { const b = M.impB(s.c); return [['b', f(b)], ['area', f3(M.area2(b))], ["当 b → ∞ 时", '1']]; } },
  tally: { text: "两个面积作为 b 的函数。1 − 1/b 趋近红线 1;ln b 则不断上升。", facts: s => { const b = M.impB(s.c); return [['b', f(b)], ["1 − 1/b", f3(M.area2(b))], ["ln b", f3(M.area1(b))], ["在 b = 1000 处", `${f3(M.area2(1000))}, ${f3(M.area1(1000))}`]]; } },
  // 6.14
  integrand: { text: "每次一个被积函数,各自变形为下一个。阴影面积是它从 0 到 3 的积分。", facts: s => { const p = M.PICK[M.pickAt(s.c).i]; return [['method', p.how], ["∫ 从 0 到 3", f3(p.val)]]; } },
};
