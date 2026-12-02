// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 2) => (x < -0.5 * 10 ** -n ? '−' : '') + Math.abs(x).toFixed(n);
const g = (x, n = 3) => { const r = +x.toFixed(n); return (r < 0 ? '−' : '') + Math.abs(r); };   // trailing zeros dropped
const rows = (head, list) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${list.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const ang = th => ({ 0: '0', [Math.PI / 2]: 'π/2', [2 * Math.PI / 3]: '2π/3', [Math.PI]: 'π', [3 * Math.PI / 2]: '3π/2' })[th];
const WRONG_SQ = M.simpson(th => 0.5 * (M.R(th) - M.RC) ** 2, -M.THT, M.THT);   // ½∫(R − r)², the mistake

export const PAGES = [
  {
    kicker: "第 9 章", title: "参数方程、极坐标与向量", sub: "随时间描出的曲线",
    body: `
      <p class="lede">到目前为止,曲线就是函数的图像,<i>y</i> 是 <i>x</i> 的函数。在本章中,一个点在运动,它的 <i>x</i> 和 <i>y</i> 都是时间的函数。</p>
      <p>整个单元<b>仅限 BC</b>:AP Calculus BC 第 9 单元。</p>
      <p>图中把路径 <i>x</i> = <i>t</i>²,<i>y</i> = <i>t</i>³ − 3<i>t</i> 上的每个点按其时间 <i>t</i> 从纸面抬起。纸面上的路径是空间中一条曲线的影子,而影子忽略的高度就是时间。</p>
      <p>本章贯穿三种表达方式:<b>参数方程</b>(用 <i>t</i> 表示 <i>x</i> 和 <i>y</i>)、<b>向量</b>(位置、速度和加速度用箭头表示)和<b>极坐标</b>(在角 θ 方向上的距离 <i>r</i>)。要问的还是老问题(斜率、凹凸性、长度、面积),只是用新的表达方式来问。</p>`,
    cam: { target: [2, 0, 1.3], az: -40, el: 24, dist: 25 }, lit: 'lifted', look: {}, scene: 'lift',
    fig: "路径及其时间安排",
  },
  {
    kicker: '9.1', title: "参数方程", sub: "x 和 y 都由 t 决定",
    body: `
      <p class="lede">一对方程 <i>x</i> = <i>f</i>(<i>t</i>),<i>y</i> = <i>g</i>(<i>t</i>) 对参数 <i>t</i> 的每个值给出一个点。随着 <i>t</i> 变化,这个点沿着一定方向描出一条曲线。这里 −2 ≤ <i>t</i> ≤ 2:</p>
      <div class="eq">${tex(String.raw`x = t^2,\quad y = t^3 - 3t`)}</div>
      ${rows(["<i>t</i>", '−2', '−1', '0', '1', '2'], [["<i>x</i>", ...[-2, -1, 0, 1, 2].map(t => g(M.X(t)))], ["<i>y</i>", ...[-2, -1, 0, 1, 2].map(t => g(M.Y(t)))]])}
      <p>这个点从 (4, −2) 出发,上升到 (1, 2),在 <i>t</i> = 0 时经过原点,下降到 (1, −2),再爬升回到 (4, 2)。它两次经过 (3, 0),分别在 <i>t</i> = −√3 和 <i>t</i> = √3 时:参数曲线可以自己与自己相交,而任何函数的图像都做不到。</p>
      <p><b>消去参数</b>:<i>y</i> = <i>t</i>(<i>t</i>² − 3),所以 <i>y</i>² = <i>t</i>²(<i>t</i>² − 3)² = <i>x</i>(<i>x</i> − 3)²。这个方程含有同样的点,但丢失了方向和时间;纸面上的圆锥保留了方向,而抬起的曲线保留了时间。</p>`,
    cam: { target: [2, 0, 1.1], az: -24, el: 14, dist: 22 }, lit: 'path', look: {}, scene: 'lift',
    fig: "x = t²,y = t³ − 3t",
  },
  {
    kicker: '9.2', title: "参数曲线的斜率", sub: "dy/dx = (dy/dt)/(dx/dt)",
    body: `
      <p class="lede">在很短的时间 <i>dt</i> 内,点横向移动 <i>dx</i>,向上移动 <i>dy</i>。斜率就是它们的比值,<i>dt</i> 约去:</p>
      <div class="eq">${tex(String.raw`\frac{dy}{dx} = \frac{dy/dt}{dx/dt}, \qquad \frac{dx}{dt} \ne 0`)}</div>
      <p>对这个圈,<i>dx</i>/<i>dt</i> = 2<i>t</i>,<i>dy</i>/<i>dt</i> = 3<i>t</i>² − 3。在 <i>t</i> = ${M.TS} 时,点在 (${M.X(M.TS)}, ${M.Y(M.TS)}),<i>dx</i>/<i>dt</i> = ${M.DX(M.TS)},<i>dy</i>/<i>dt</i> = ${M.DY(M.TS)}:</p>
      <div class="eq">${tex(String.raw`\left.\frac{dy}{dx}\right|_{t=${M.TS}} = \frac{${M.DY(M.TS)}}{${M.DX(M.TS)}} = ${g(M.slope(M.TS))}`)}</div>
      <p>切线:<i>y</i> − ${M.Y(M.TS)} = ${g(M.slope(M.TS))}(<i>x</i> − ${M.X(M.TS)})。蓝色箭头表示每单位时间内的水平移动 <i>dx</i>/<i>dt</i> 和竖直移动 <i>dy</i>/<i>dt</i>。</p>
      <p><b>水平切线</b>:<i>dy</i>/<i>dt</i> = 0 且 <i>dx</i>/<i>dt</i> ≠ 0,在 <i>t</i> = ±${M.TH} 处,即点 (1, −2) 和 (1, 2)。<b>竖直切线</b>:<i>dx</i>/<i>dt</i> = 0 且 <i>dy</i>/<i>dt</i> ≠ 0,在 <i>t</i> = 0 处,即原点。在 (3, 0) 处有两条切线,斜率为 ±√3 ≈ ±${f(M.slope(M.TC))},分别对应两次经过。</p>`,
    cam: { target: [16.1, 0, 0], az: -8, el: 6, dist: 21 }, lit: 'sTangent', look: {}, scene: 'slope',
    fig: "每单位时间内的纵向变化比横向变化",
  },
  {
    kicker: '9.3', title: "二阶导数", sub: "先对斜率求导,再除以 dx/dt",
    body: `      <p class="lede"><i>d</i>²<i>y</i>/<i>dx</i>² 表示斜率随 <i>x</i> 每单位变化的快慢。先把斜率对 <i>t</i> 求导,再除以 <i>dx</i>/<i>dt</i>:</p>
      <div class="eq">${tex(String.raw`\frac{d^2y}{dx^2} = \frac{\dfrac{d}{dt}\!\left(\dfrac{dy}{dx}\right)}{dx/dt}`)}</div>
      <p>对于这个圈,${tex.inline(String.raw`\frac{dy}{dx} = \frac{3t^2 - 3}{2t} = \tfrac32 t - \tfrac32 t^{-1}`)},其对 <i>t</i> 的导数为 ${tex.inline(String.raw`\tfrac32 + \tfrac{3}{2t^2}`)};再除以 2<i>t</i>:</p>
      <div class="eq">${tex(String.raw`\frac{d^2y}{dx^2} = \frac{3(t^2+1)}{4t^3}`)}</div>
      <p>在 <i>t</i> = ${M.TS} 时,它等于 15/32 ≈ ${f(M.d2(M.TS), 3)},为正:图像下凸。它的符号与 <i>t</i> 相同:红色半支(<i>t</i> &gt; 0)向上弯,蓝色半支(<i>t</i> &lt; 0)向下弯。</p>
      <p><b>陷阱</b>:(<i>d</i>²<i>y</i>/<i>dt</i>²)/(<i>d</i>²<i>x</i>/<i>dt</i>²) = 6<i>t</i>/2 = ${g(M.D2Y(M.TS) / M.D2X())}(在 <i>t</i> = ${M.TS} 时)。这不是 <i>d</i>²<i>y</i>/<i>dx</i>²。</p>`,
    cam: { target: [30.1, 0, 0], az: -8, el: 6, dist: 21 }, lit: 'cUp', look: {}, scene: 'concave',
    fig: "向上弯曲,向下弯曲",
  },
  {
    kicker: '9.4', title: "弧长", sub: "把速率累加起来",
    body: `      <p class="lede">在时间 <i>dt</i> 内,点移动的距离为 ${tex.inline(String.raw`\sqrt{dx^2 + dy^2} = \sqrt{(dx/dt)^2 + (dy/dt)^2}\,dt`)}。把这些加起来:</p>
      <div class="eq">${tex(String.raw`L = \int_a^b \sqrt{\left(\frac{dx}{dt}\right)^2 + \left(\frac{dy}{dt}\right)^2}\,dt`)}</div>
      <p>只有当 <i>t</i> 从 <i>a</i> 到 <i>b</i> 时曲线只被描一次,这样算出的才是曲线的长度。当 −√3 ≤ <i>t</i> ≤ √3 时,圈恰好被描一次:</p>
      <div class="eq">${tex(String.raw`L = \int_{-\sqrt3}^{\sqrt3} \sqrt{4t^2 + (3t^2 - 3)^2}\,dt`)}</div>
      <p>其值为 ${f(M.LOOP_L, 3)}。这里找不到原函数:和大多数 AP 弧长题一样,这是一道用计算器求积分的题。红色弦显示了公式的来历:每条弦长为 ${tex.inline(String.raw`\sqrt{\Delta x^2 + \Delta y^2}`)},接近 ${tex.inline(String.raw`\sqrt{x'^2 + y'^2}\,\Delta t`)},它们的总和从下方逼近曲线长度。</p>
      ${rows(['chords', ...[2, 4, 8, 24].map(String)], [['total', ...[2, 4, 8, 24].map(n => f(M.chordLen(n), 3))]])}`,
    cam: { target: [44.1, 0, 0], az: -8, el: 6, dist: 21 }, lit: 'aChords', look: {}, scene: 'arc',
    fig: "弦长逐步逼近弧长",
  },
  {
    kicker: '9.5', title: "向量值函数", sub: "位置、速度、加速度",
    body: `      <p class="lede">把运动的点看作一个整体,即位置向量 <b>r</b>(<i>t</i>) = ⟨<i>x</i>(<i>t</i>), <i>y</i>(<i>t</i>)⟩。它的导数按分量分别求:</p>
      <div class="eq">${tex(String.raw`\begin{aligned} \mathbf r(t) &= \langle t^2,\ t^3 - 3t\rangle \\ \mathbf v(t) = \mathbf r'(t) &= \langle 2t,\ 3t^2 - 3\rangle \\ \mathbf a(t) = \mathbf v'(t) &= \langle 2,\ 6t\rangle \end{aligned}`)}</div>
      <p>在 <i>t</i> = ${M.TS} 时:<b>r</b> = ⟨${M.X(M.TS)}, ${M.Y(M.TS)}⟩,<b>v</b> = ⟨${M.DX(M.TS)}, ${M.DY(M.TS)}⟩,<b>a</b> = ⟨${M.D2X()}, ${M.D2Y(M.TS)}⟩。<b>速率</b>是速度向量的长度:</p>
      <div class="eq">${tex(String.raw`|\mathbf v(${M.TS})| = \sqrt{${M.DX(M.TS)}^2 + ${M.DY(M.TS)}^2} = \sqrt{${M.DX(M.TS) ** 2 + M.DY(M.TS) ** 2}} \approx ${f(M.speed(M.TS), 3)}`)}</div>
      <p>速度与轨迹相切,指向质点前进的方向;它的斜率 ${M.DY(M.TS)}/${M.DX(M.TS)} 就是 9.2 中的 <i>dy</i>/<i>dx</i>。加速度指向弯曲的内侧,即凹的一侧;它沿 <b>v</b> 方向的分量会改变速率。</p>`,
    cam: { target: [58.3, 0.3, 0], az: -8, el: 6, dist: 23 }, lit: 'vVel', look: {}, scene: 'vec',
    fig: "r、v 和 a",
  },
  {
    kicker: '9.6', title: "向量函数的积分", sub: "从速度回到位置",
    body: `      <p class="lede">向量函数按分量分别积分。从速度回到位置还需要一个起点,它的作用相当于 +<i>C</i>:</p>
      <div class="eq">${tex(String.raw`\mathbf r(b) = \mathbf r(a) + \int_a^b \mathbf v(t)\,dt`)}</div>
      <p>滚动车轮边缘上的一点,<b>v</b>(<i>t</i>) = ⟨1 − cos <i>t</i>, sin <i>t</i>⟩,起点为 <b>r</b>(0) = ⟨0, 0⟩。它在 <i>t</i> = π 时在哪里?</p>
      <div class="eq">${tex(String.raw`\begin{aligned} x(\pi) &= 0 + \int_0^\pi (1 - \cos t)\,dt = \pi \\ y(\pi) &= 0 + \int_0^\pi \sin t\,dt = 2 \end{aligned}`)}</div>
      <p>所以 <b>r</b>(π) = ⟨π, 2⟩,并且对任意 <i>t</i>,<b>r</b>(<i>t</i>) = ⟨<i>t</i> − sin <i>t</i>, 1 − cos <i>t</i>⟩。</p>
      <p>图中把同一个积分当作求和来做:${M.STEPS} 个短步 <b>v</b>(<i>t</i><sub><i>k</i></sub>)Δ<i>t</i> 首尾相接。走了 ${M.STEPS / 2} 步后,和为 ⟨${f(M.sumPath(M.STEPS / 2)[M.STEPS / 2][0], 3)}, ${f(M.sumPath(M.STEPS / 2)[M.STEPS / 2][1], 3)}⟩,而精确值为 ⟨π, 2⟩;走了 ${M.STEPS} 步后,落在 ⟨2π, 0⟩。换一个起点会使整条路径平移:积分只给出位移。</p>`,
    cam: { target: [73.3, 1.0, 0], az: -6, el: 6, dist: 17 }, lit: 'iSteps', look: {}, scene: 'integ',
    fig: "速度的累加",
  },
  {
    kicker: '9.7', title: "平面内的运动", sub: "速率、路程和位移",
    body: `      <p class="lede">9.6 中的边缘点是一个运动的质点:半径为 1 的车轮以每秒一弧度的速度向右滚动,该点描出一条摆线。</p>
      <div class="eq">${tex(String.raw`\begin{aligned} |\mathbf v| &= \sqrt{(1 - \cos t)^2 + \sin^2 t} \\ &= \sqrt{2 - 2\cos t} = 2\left|\sin\tfrac t2\right| \end{aligned}`)}</div>
      <p>在 <i>t</i> = 0 和 2π 时速率为 0,此时该点接触地面:它瞬间停住,然后竖直向上抬起。它在最高点 <i>t</i> = π 处达到最大速率 ${f(M.cspeed(M.CTM), 0)},是轮心速率的两倍。当 <i>dy</i>/<i>dt</i> = sin <i>t</i> &gt; 0 时它向上运动,而且从不向左:<i>dx</i>/<i>dt</i> = 1 − cos <i>t</i> ≥ 0。</p>
      ${rows(["一个拱,0 ≤ <i>t</i> ≤ 2π", "积分:", 'value'], [["所走的路程", "速率 |<b>v</b>|", `∫ 2 sin(<i>t</i>/2) <i>dt</i> = ${f(M.ARCH, 0)}`], ['displacement', "速度 <b>v</b>", `⟨2π, 0⟩,长度 ${f(M.CT1, 3)}`]])}
      <p>路程是速率的积分;位移是速度的积分。加速度 <b>a</b> = ⟨sin <i>t</i>, cos <i>t</i>⟩ 在每一时刻长度都为 1,方向从边缘点指向轮心。</p>`,
    cam: { target: [87.5, 1.0, 0.3], az: -10, el: 9, dist: 21 }, lit: 'wVel', look: {}, scene: 'wheel',
    fig: "滚动车轮边缘上的一点",
  },
  {
    kicker: '9.8', title: "极坐标", sub: "某个角度上的一段距离",
    body: `
      <p class="lede">平面上的一点可以用它到极点（原点）的距离 <i>r</i>，以及它的射线与 <i>x</i> 轴正方向的夹角 θ 来表示。</p>
      <div class="eq">${tex(String.raw`\begin{gathered} x = r\cos\theta,\quad y = r\sin\theta \\ r^2 = x^2 + y^2,\quad \tan\theta = \tfrac yx \end{gathered}`)}</div>
      <p>极坐标曲线把 <i>r</i> 表示为 θ 的函数。心形线 <i>r</i> = 2 + 2 cos θ：</p>
      ${rows(['θ', ...[0, Math.PI / 2, 2 * Math.PI / 3, Math.PI, 3 * Math.PI / 2].map(ang)], [["<i>r</i>", ...[0, Math.PI / 2, 2 * Math.PI / 3, Math.PI, 3 * Math.PI / 2].map(th => g(M.R(th)))], ["(<i>x</i>, <i>y</i>)", ...[0, Math.PI / 2, 2 * Math.PI / 3, Math.PI, 3 * Math.PI / 2].map(th => `(${g(M.PX(th) + 0)}, ${g(M.PY(th) + 0)})`)]])}
      <p>对照下方 <i>r</i> 关于 θ 的图像来读这条曲线：那里的每个高度就是上方蓝色射线的长度。θ 从 0 增大到 π 时，<i>r</i> 从 4 降到 0，点向内滑向极点；从 π 到 2π，它又增大回 4，描出下半部分。</p>
      <p>负的 <i>r</i> 表示沿射线向后退，进入相对的象限：(−2, π/3) 就是点 (−1, −√3)。这条心形线不会出现这种情况。</p>`,
    cam: { target: [101.4, -2.3, 0], az: -5, el: 5, dist: 33 }, lit: 'pRay', look: {}, scene: 'polar',
    fig: "r = 2 + 2 cos θ",
  },
  {
    kicker: '9.9', title: "极坐标曲线的斜率", sub: "θ 是参数",
    body: `      <p class="lede">极坐标曲线是以 θ 为参数的参数曲线:<i>x</i> = <i>r</i> cos θ,<i>y</i> = <i>r</i> sin θ。所以 <i>dy</i>/<i>dx</i> = (<i>dy</i>/<i>d</i>θ)/(<i>dx</i>/<i>d</i>θ),二者都用乘积法则求:</p>
      <div class="eq">${tex(String.raw`\frac{dy}{dx} = \frac{\dfrac{dr}{d\theta}\sin\theta + r\cos\theta}{\dfrac{dr}{d\theta}\cos\theta - r\sin\theta}`)}</div>
      <p>在心形线上 θ = π/2 处,<i>r</i> = ${f(M.R(M.THS), 0)},<i>dr</i>/<i>d</i>θ = −2 sin θ = ${f(M.DR(M.THS), 0)}:</p>
      <div class="eq">${tex(String.raw`\frac{dy}{dx} = \frac{(-2)(1) + (2)(0)}{(-2)(0) - (2)(1)} = ${f(M.pslope(M.THS), 0)}`)}</div>
      <p><b><i>dr</i>/<i>d</i>θ 不是斜率。</b>它的符号表明点是在远离极点(<i>dr</i>/<i>d</i>θ &gt; 0)还是靠近极点(&lt; 0):就是射线上的蓝色箭头。在 θ = π/2 处,它以每弧度 2 个单位的速度靠近极点。</p>
      <p>水平切线需要 <i>dy</i>/<i>d</i>θ = 0。在 θ = π/3 处,<i>r</i> = 3,<i>dr</i>/<i>d</i>θ = −√3,所以 <i>dy</i>/<i>d</i>θ = −√3·(√3/2) + 3·(1/2) = 0:这就是心形线的顶点,(${f(M.PX(M.THT), 1)}, ${f(M.PY(M.THT), 3)})。</p>`,
    cam: { target: [117.4, 0, 0], az: -6, el: 6, dist: 22 }, lit: 'qRay', look: {}, scene: 'pslope',
    fig: "切线、射线和 dr/dθ",
  },
  {
    kicker: '9.10', title: "极坐标下的面积", sub: "用扇形,而不是矩形",
    body: `      <p class="lede">极坐标下的面积要从极点出发切成细小的扇形。半径为 <i>r</i>、角为 Δθ 的扇形是圆的一个扇形,面积为 ½<i>r</i>²Δθ。把它们加起来:</p>
      <div class="eq">${tex(String.raw`A = \frac12\int_\alpha^\beta r^2\,d\theta`)}</div>
      <p>心形线在第一象限的区域,0 ≤ θ ≤ π/2,利用 (2 + 2 cos θ)² = 6 + 8 cos θ + 2 cos 2θ:</p>
      <div class="eq">${tex(String.raw`\begin{aligned} A &= \tfrac12\int_0^{\pi/2}(2 + 2\cos\theta)^2\,d\theta \\ &= \tfrac12\Big[6\theta + 8\sin\theta + \sin 2\theta\Big]_0^{\pi/2} \\ &= \tfrac{3\pi}{2} + 4 \approx ${f(M.AQ, 3)} \end{aligned}`)}</div>
      ${rows(['wedges', ...M.WEDGE_NS.filter(n => n !== 16).map(String)], [["½Σ<i>r</i>²Δθ", ...M.WEDGE_NS.filter(n => n !== 16).map(n => f(M.wedgeSum(n), 3))]])}
      <p>整条心形线,从 0 到 2π,面积为 6π ≈ ${f(M.AFULL)}。积分上下限是角度,必须恰好扫过该区域一次:圆 <i>r</i> = 3 cos θ 在 0 ≤ θ ≤ π 时被描一次,所以取 0 到 2π 会算两次。</p>`,
    cam: { target: [131.4, 0, 0], az: -6, el: 8, dist: 22 }, lit: 'rWedges', look: {}, scene: 'parea',
    fig: "填满象限的扇形",
  },
  {
    kicker: '9.11', title: "极坐标曲线之间的面积", sub: "外曲线的平方减去内曲线的平方",
    body: `      <p class="lede">在两条极坐标曲线之间,每个扇形都是外侧曲线的扇形减去内侧曲线的扇形:</p>
      <div class="eq">${tex(String.raw`A = \frac12\int_\alpha^\beta \left(R^2 - r^2\right)d\theta`)}</div>
      <p>取心形线 <i>R</i> = 2 + 2 cos θ 内部、圆 <i>r</i> = 3 外部的区域。它们相交于 2 + 2 cos θ = 3,即 cos θ = ½,θ = ±π/3:</p>
      <div class="eq">${tex(String.raw`\begin{aligned} A &= \tfrac12\int_{-\pi/3}^{\pi/3}\left[(2 + 2\cos\theta)^2 - 9\right]d\theta \\ &= \tfrac12\Big[-3\theta + 8\sin\theta + \sin 2\theta\Big]_{-\pi/3}^{\pi/3} \\ &= \tfrac{9\sqrt3 - 2\pi}{2} \approx ${f(M.AB, 3)} \end{aligned}`)}</div>
      <p>先平方,再相减。½∫(<i>R</i> − <i>r</i>)² <i>d</i>θ 得到 ${f(WRONG_SQ, 3)},小得离谱:扇形的面积与半径的平方成正比。每次都这样做:画草图,解出曲线的交点,判断哪条在外侧,再积分。</p>`,
    cam: { target: [144.5, 0, 0], az: -6, el: 6, dist: 24 }, lit: 'bRegion', look: {}, scene: 'between',
    fig: "在一条曲线内、另一条曲线外",
  },
];

const pt = (x, y) => `(${f(x)}, ${f(y)})`;
export const PLATES = {
  // lift
  path: { text: "纸上的路径：−2 ≤ t ≤ 2 时的每个点 (t², t³ − 3t)。圆锥表示运动方向，这是直角坐标方程无法给出的。", facts: s => [['t', f(s.lift)], ["(x, y)", pt(M.X(s.lift), M.Y(s.lift))], ["直角坐标形式", "y² = x(x − 3)²"]] },
  lifted: { text: "每个点被抬离纸面,高度与其 t 成正比。从上往下看,这条空间曲线就是路径;从侧面看,它的高度就是时钟。幕布把两者连在一起。", facts: s => [['t', f(s.lift)], ['height', `${f((s.lift - M.T0) * 0.75)}(每单位 t 对应 0.75)`]] },
  particle: { text: "运动的点,在纸面上和在抬起的曲线上。它在 t = ±√3 时两次经过 (3, 0),但高度不同:同一个地点,两个不同的时刻。", facts: s => [['t', f(s.lift)], ["x = t²", f(M.X(s.lift))], ["y = t³ − 3t", f(M.Y(s.lift))]] },
  // slope
  sCurve: { text: "再看这个圈。它在某点的斜率来自 x 和 y 随时间变化的快慢,而不是来自公式 y = f(x),这条曲线没有这样的公式。", facts: s => [['t', f(s.slope)], ["(x, y)", pt(M.X(s.slope), M.Y(s.slope))]] },
  sTangent: { text: "运动点处的切线。它的斜率为 (dy/dt)/(dx/dt);在 dy/dt = 0 处切线水平,在 dx/dt = 0 处切线竖直。", facts: s => [['dy/dt', f(M.DY(s.slope))], ['dx/dt', f(M.DX(s.slope))], ['dy/dx', Math.abs(M.DX(s.slope)) < 1e-6 ? "不存在(竖直)" : f(M.slope(s.slope))]] },
  sRates: { text: "水平增量 dx/dt 和竖直增量 dy/dt,都是每单位时间的量,按比例画出。它们的比就是斜率;时间单位约去。", facts: s => [["dx/dt = 2t", f(M.DX(s.slope))], ["dy/dt = 3t² − 3", f(M.DY(s.slope))]] },
  sSpecial: { text: "水平切线在 (1, 2) 和 (1, −2) 处,此时 dy/dt = 0(t = ∓1)且 dx/dt ≠ 0。竖直切线在原点处,此时 dx/dt = 0(t = 0)且 dy/dt = −3 ≠ 0。", facts: () => [["t = −1", "dy/dt = 0,dx/dt = −2"], ["t = 1", "dy/dt = 0,dx/dt = 2"], ["t = 0", "dx/dt = 0,dy/dt = −3"]] },
  // concave
  cUp: { text: "0 < t ≤ 2 所描出的半支。这里 d²y/dx² = 3(t² + 1)/(4t³) > 0:曲线向上弯,位于切线上方。", facts: s => [['t', f(s.concave)], ['d²y/dx²', s.concave > 1e-3 ? f(M.d2(s.concave), 3) : "(另一半上的点)"]] },
  cDown: { text: "−2 ≤ t < 0 所描出的半支,是红色半支关于 x 轴的镜像。这里 t³ < 0,所以 d²y/dx² < 0:上凸。", facts: s => [['t', f(s.concave)], ['d²y/dx²', s.concave < -1e-3 ? f(M.d2(s.concave), 3) : "(另一半上的点)"]] },
  cTangent: { text: "切线随点的运动而转动。d²y/dx² 衡量斜率随 x 每单位变化的快慢:即斜率对 t 的变化率,除以 dx/dt。", facts: s => [['t', f(s.concave)], ['dy/dx', Math.abs(s.concave) < 1e-6 ? 'undefined' : f(M.slope(s.concave))], ["d/dt (dy/dx)", f(1.5 + 1.5 / s.concave ** 2)], ['d²y/dx²', Math.abs(s.concave) < 1e-6 ? 'undefined' : f(M.d2(s.concave), 3)]] },
  // arc
  aLoop: { text: "从 t = −√3 到 t = √3 的圈:它从 (3, 0) 出发并回到 (3, 0),中间恰好被描一次。它的长度是速率的计算器积分。", facts: () => [['length', f(M.LOOP_L, 4)], ['integrand', "√(4t² + (3t² − 3)²)"]] },
  aChords: { text: "在 t 等间隔的点之间连的直弦。每条弦长为 √(Δx² + Δy²);直线是最短路径,所以总和总是略小于曲线长度,弦越短越接近。", facts: s => [['chords', `${s.arc}`], ['total', f(M.chordLen(s.arc), 4)], ["短了", f(M.LOOP_L - M.chordLen(s.arc), 4)]] },
  // vec
  vCurve: { text: "质点沿 r(t) = ⟨t², t³ − 3t⟩(−2 ≤ t ≤ 2)运动。", facts: s => [['t', f(s.vec)], ['r(t)', `⟨${f(M.X(s.vec))}, ${f(M.Y(s.vec))}⟩`]] },
  vPos: { text: "位置向量,从原点指向质点。它的分量是 x(t) 和 y(t)。", facts: s => [['r', `⟨${f(M.X(s.vec))}, ${f(M.Y(s.vec))}⟩`], ["到原点的距离", f(Math.hypot(M.X(s.vec), M.Y(s.vec)))]] },
  vVel: { text: "速度 r′(t),从质点处画出。始终与路径相切;它的长度就是速率。", facts: s => [['v', `⟨${f(M.DX(s.vec))}, ${f(M.DY(s.vec))}⟩`], ["速率 |v|", f(M.speed(s.vec))], ["v 的斜率", Math.abs(M.DX(s.vec)) < 1e-6 ? 'vertical' : f(M.slope(s.vec))]] },
  vAcc: { text: "加速度 v′(t)。它指向路径弯曲的内侧。当它在 v 方向上有分量(a · v > 0)时质点加速;与 v 反向时减速。", facts: s => { const t = s.vec, dot = M.DX(t) * 2 + M.DY(t) * 6 * t; return [['a', `⟨2, ${f(M.D2Y(t))}⟩`], ["a · v", f(dot)], ["速率为", dot > 1e-6 ? 'increasing' : dot < -1e-6 ? 'decreasing' : "瞬时保持不变"]]; } },
  // integ
  iPath: { text: "精确位置 r(t) = ⟨t − sin t, 1 − cos t⟩ = r(0) + ∫₀ᵗ v dt,其中 r(0) = ⟨0, 0⟩。", facts: () => [['r(π)', "⟨π, 2⟩ = ⟨3.142, 2⟩"], ['r(2π)', "⟨2π, 0⟩ = ⟨6.283, 0⟩"]] },
  iSteps: { text: `每个箭头是 v(tₖ)·Δt:一个短时间步中点处的速度乘以步长。首尾相接,它们加起来就是位移,也就是对每个分量同时做的黎曼和。`, facts: s => { const k = Math.min(Math.floor(s.integ), M.STEPS), [x, y] = M.sumPath(k)[k]; return [["已走的步长", `${k} of ${M.STEPS}`], ['sum', `⟨${f(x, 3)}, ${f(y, 3)}⟩`], ["精确的 r(t)", `⟨${f(M.CX(k * M.CT1 / M.STEPS), 3)}, ${f(M.CY(k * M.CT1 / M.STEPS), 3)}⟩`]]; } },
  iEnds: { text: "起点 r(0) 是初始条件:v 的积分只给出位置的变化量。空心圆标出 r(π) = ⟨π, 2⟩ 和 r(2π) = ⟨2π, 0⟩。", facts: () => [['r(0)', '⟨0, 0⟩'], ["∫₀^π v dt", "⟨π, 2⟩"], ["∫₀^2π v dt", "⟨2π, 0⟩"]] },
  // wheel
  wWheel: { text: "半径为 1 的车轮无滑动地滚动:轮心以每秒 1 个单位向右移动,同时每秒转过 1 弧度。轮心在 (t, 1)。", facts: s => [['t', f(s.wheel)], ['hub', pt(s.wheel, 1)]] },
  wTrace: { text: "到目前为止描出的摆线。一个拱(0 ≤ t ≤ 2π)的长度是 8,而它两端只相距 2π ≈ 6.283。", facts: s => [["已走过的路程", f(M.cdist(s.wheel), 3)], ["到目前为止的位移", f(Math.hypot(M.CX(s.wheel), M.CY(s.wheel)), 3)]] },
  wPoint: { text: "轮缘上的点。它接触地面时速度为零:滚动车轮的最低点在那一瞬间是静止的。", facts: s => [['r(t)', `⟨${f(M.CX(s.wheel))}, ${f(M.CY(s.wheel))}⟩`], ['speed', f(M.cspeed(s.wheel))]] },
  wVel: { text: "速度 ⟨1 − cos t, sin t⟩。它的大小 2|sin(t/2)|,在地面处为 0,在最高处为 2。", facts: s => [['v', `⟨${f(M.CVX(s.wheel))}, ${f(M.CVY(s.wheel))}⟩`], ['speed', f(M.cspeed(s.wheel))], ['moving', M.CVY(s.wheel) > 1e-3 ? "向右上方" : M.CVY(s.wheel) < -1e-3 ? "向右下方" : M.cspeed(s.wheel) > 1e-3 ? "向右,水平" : "静止"]] },
  wAcc: { text: "加速度 ⟨sin t, cos t⟩:大小始终为 1,方向始终指向轮心。按速度箭头四分之三的比例绘制。", facts: s => [['a', `⟨${f(M.CAX(s.wheel))}, ${f(M.CAY(s.wheel))}⟩`], ['|a|', '1.00']] },
  // polar
  pCurve: { text: "心形线 r = 2 + 2 cos θ,随 θ 从 0 变到 2π 被描出。它在 θ = π 处经过极点一次,此时 r = 0。", facts: s => [['θ', f(s.polar)], ['r', f(M.R(s.polar))]] },
  pRay: { text: "与正 x 轴成 θ 角的射线,以及射线上距离为 r 的点:x = r cos θ,y = r sin θ。", facts: s => [['θ', `${f(s.polar)} rad`], ['r', f(M.R(s.polar))], ["(x, y)", pt(M.PX(s.polar), M.PY(s.polar))]] },
  pGraph: { text: "同一函数 r = 2 + 2 cos θ 画在普通坐标轴上:横轴是 θ,纵轴是 r。每个高度就是极坐标图中射线的长度。", facts: s => [['θ', f(s.polar)], ['r', f(M.R(s.polar))], ['dr/dθ', f(M.DR(s.polar))]] },
  // pslope
  qCurve: { text: "心形线,x = (2 + 2 cos θ) cos θ,y = (2 + 2 cos θ) sin θ:一条以 θ 为参数的参数曲线。", facts: s => [['θ', f(s.pslope)], ["(x, y)", pt(M.PX(s.pslope), M.PY(s.pslope))]] },
  qTangent: { text: "动点处的切线,斜率为 (dy/dθ)/(dx/dθ)。在极点(θ = π)处两者都为 0:用这个公式,尖点处得不到切线斜率。", facts: s => [['dx/dθ', f(M.DXT(s.pslope))], ['dy/dθ', f(M.DYT(s.pslope))], ['dy/dx', Math.abs(M.DXT(s.pslope)) < 1e-6 ? 'undefined' : f(M.pslope(s.pslope))]] },
  qRay: { text: "指向该点的射线,以及沿射线方向的箭头 dr/dθ:r 增大时向外,r 减小时向内。它并不说明切线指向哪个方向。", facts: s => [['r', f(M.R(s.pslope))], ['dr/dθ', f(M.DR(s.pslope))], ["所以该点", M.DR(s.pslope) > 1e-6 ? "正在远离极点" : M.DR(s.pslope) < -1e-6 ? "正在靠近极点" : "瞬时与极点的距离保持不变"]] },
  qSpecial: { text: "θ = π/3:r = 3,dy/dθ = 0,顶部有水平切线。θ = π/2:r = 2,斜率 (−2)/(−2) = 1。", facts: () => [["θ = π/3", `(${f(M.PX(M.THT), 1)}, ${f(M.PY(M.THT), 3)}),斜率 0`], ["θ = π/2", "(0, 2),斜率为 1"]] },
  // parea
  rCurve: { text: "整条心形线:½∫₀^2π (2 + 2 cos θ)² dθ = 6π。", facts: () => [['area', `6π ≈ ${f(M.AFULL, 3)}`]] },
  rRegion: { text: "射线从 θ = 0 扫到 θ = π/2、直到心形线所扫过的区域。", facts: () => [['area', `3π/2 + 4 ≈ ${f(M.AQ, 4)}`]] },
  rWedges: { text: "每个楔形是一个圆扇形,半径取该小段中间角处的 r:面积 ½r²Δθ。这些楔形之和是 ½∫r² dθ 的黎曼和。", facts: s => { const n = M.WEDGE_NS[s.parea]; return [['wedges', `${n}`], ["Δθ", f(Math.PI / 2 / n, 4)], ['sum', f(M.wedgeSum(n), 4)], ['exact', f(M.AQ, 4)]]; } },
  // between
  bOuter: { text: "当 −π/3 < θ < π/3 时,心形线是外侧曲线,此时 2 + 2 cos θ > 3。", facts: s => [['θ', f(s.between)], ['R', f(M.R(s.between))]] },
  bInner: { text: "圆 r = 3,是该区域的内边界。", facts: () => [['r', '3']] },
  bMeet: { text: "令两者相等:2 + 2 cos θ = 3,cos θ = ½,θ = ±π/3。这就是积分的上下限。", facts: () => [["θ = π/3", `(${f(M.PX(M.THT), 2)}, ${f(M.PY(M.THT), 3)})`], ["θ = −π/3", `(${f(M.PX(-M.THT), 2)}, ${f(M.PY(-M.THT), 3)})`]] },
  bRegion: { text: "由从 θ = −π/3 出发的射线扫过:每个细楔形的面积是 ½(R² − r²)Δθ,即外扇形减去内扇形。", facts: s => [['θ', f(s.between)], ["R² − r²", f(M.R(s.between) ** 2 - 9)], ["目前的面积", f(M.abSoFar(s.between), 3)], ['total', `(9√3 − 2π)/2 ≈ ${f(M.AB, 3)}`]] },
};
