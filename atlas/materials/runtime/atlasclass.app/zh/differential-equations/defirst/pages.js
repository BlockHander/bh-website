// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { CENTER } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 2) => (x < -1e-12 ? '−' : '') + Math.abs(x).toFixed(n);
const t = s => tex.inline(s);
const cam = (k, dist, { az = 0, el = 4, dx = 0, dy = 0 } = {}) => ({ target: [CENTER[k][0] + dx, CENTER[k][1] + dy, 0], az, el, dist });
const row = (name, pts) => `<tr><th>${name}</th>${pts.map(([, y]) => `<td>${y.toFixed(4)}</td>`).join('')}</tr>`;

export const PAGES = [
  {
    kicker: "第1章", title: "一阶方程", sub: "变化率取决于你所在的位置",
    body: `
      <p class="lede">微分方程告诉你一个量如何变化,而且是用这个量本身来表示的。解方程,就是找出所有按这种方式变化的函数。</p>
      <p>图中是一个在空气中下落的小球。重力使它加速;空气阻力随速度增大,使它减速:</p>
      <div class="eq">${tex(String.raw`\frac{dv}{dt} = ${M.G} - ${M.KF}\,v`)}</div>
      <p>每条短线段的斜率,就是方程在该点给出的斜率。从静止释放的小球,或以 ${M.COVER_V0[1]} m/s 向下抛出的小球会加速;以 ${M.COVER_V0[2]} 或 ${M.COVER_V0[3]} m/s 抛出的则会减速。它们都逐渐逼近 ${M.VT} m/s,不用解方程就能看出来。</p>
      <p>本章解那些可以手算的一阶方程(可分离变量方程、线性方程和恰当方程),讨论解何时存在、是否唯一,并用数值方法计算那些解不出来的方程。</p>`,
    cam: cam('cover', 25, { az: 20, el: 10 }), lit: 'coverSols', look: {}, scene: 'cover',
    fig: "四个起点的速度",
  },
  {
    kicker: '1.1', title: "微分方程及其解", sub: "阶、线性与初值",
    body: `
      <p class="lede">牛顿第二定律把一句关于力的话变成了一个关于变化率的方程。小球的质量为 ${M.MASS} kg,重力为 <i>mg</i> = ${f(M.MASS * M.G, 0)} N,方向向下,空气的阻力为 γ<i>v</i>,其中 γ = ${M.GAMMA} kg/s:</p>
      <div class="eq">${tex(String.raw`\begin{aligned} m\frac{dv}{dt} &= mg - \gamma v \\ \frac{dv}{dt} &= ${M.G} - ${M.KF}\,v \end{aligned}`)}</div>
      <p>方程可以按几个问题来分类。</p>
      <ul>
        <li><b>常微分还是偏微分?</b> 只有一个自变量(这里是 <i>t</i>)的是常微分方程(ODE)。有多个自变量的,如热方程 ${t(String.raw`u_t = u_{xx}`)},是偏微分方程(PDE)。</li>
        <li><b>阶:</b> 出现的最高阶导数的阶数。这个方程是一阶的;${t(String.raw`my'' + ky = 0`)} 是二阶的。</li>
        <li><b>是否线性?</b> 未知函数及其导数都只以一次幂出现,并且只乘以仅含 <i>t</i> 的函数,这样的方程是线性的。${t(String.raw`y' = y^2`)} 和 ${t(String.raw`y'' + \sin y = 0`)} 是非线性的。</li>
      </ul>
      <p><b>解</b>是在某个区间上使方程成立的函数。检验 ${t(String.raw`v = ${M.VT}(1 - e^{-${M.KF}t})`)}:它的导数是 ${t(String.raw`${f(M.VT * M.KF, 1)}e^{-${M.KF}t}`)},${t(String.raw`${M.G} - ${M.KF}v`)} 也是如此。<b>初始条件</b>,这里是 <i>v</i>(0) = 0,从这一族解中选出其中一个。经过 ${M.T_CHECK} s 后,小球的速度为 ${f(M.V_CHECK)} m/s。</p>`,
    cam: cam('fall', 27, { az: -4, dx: -1.2 }), lit: 'net', look: {}, scene: 'fall',
    fig: "m dv/dt = mg − γv",
  },
  {
    kicker: '1.2', title: "可分离变量方程", sub: "所有 y 在一边,所有 x 在另一边",
    body: `
      <p class="lede">当右边是 <i>x</i> 的函数乘以 <i>y</i> 的函数时,把所有的 <i>y</i> 移到一边,两边同时积分。</p>
      <p>以 ${t(String.raw`\frac{dy}{dx} = -\frac{x}{y}`)} 为例:</p>
      <div class="eq">${tex(String.raw`y\,dy = -x\,dx \;\Rightarrow\; \frac{y^2}{2} = -\frac{x^2}{2} + C \;\Rightarrow\; x^2 + y^2 = r^2`)}</div>
      <p>答案是<b>隐式</b>的:它是 <i>x</i> 与 <i>y</i> 之间的一个等式,而不是 <i>y</i> 的公式。它的曲线是圆,斜率场说明了原因:每条线段都与从原点出发的直线垂直。</p>
      <p>解必须是函数,所以一个圆上有两个解。过点 (0, ${M.R_SEP}) 的解是上半圆 ${t(String.raw`y = \sqrt{4 - x^2}`)},它只在 −2 &lt; <i>x</i> &lt; 2 上有定义。在 (±2, 0) 处,斜率 −<i>x</i>/<i>y</i> 趋于无穷大,解到此为止。</p>
      <p>除以含 <i>y</i> 的因子可能会丢解:在 ${t(String.raw`y' = 2xy`)} 中,常数解 <i>y</i> = 0 是一个解,而 ${t(String.raw`\int dy/y`)} 漏掉了它。要单独检验含 <i>y</i> 的因子的零点。</p>`,
    cam: cam('sep', 22, { az: 6 }), lit: 'upper', look: {}, scene: 'sep',
    fig: "dy/dx = −x/y",
  },
  {
    kicker: '1.3', title: "线性方程", sub: "积分因子",
    body: `
      <p class="lede">一阶线性方程可以写成 ${t(String.raw`y' + p(t)\,y = g(t)`)}。两边乘以 ${t(String.raw`\mu(t) = e^{\int p\,dt}`)},左边就变成了一个乘积的导数。</p>
      <p>以 ${t(String.raw`y' + \tfrac12 y = \tfrac12 e^{t/3}`)} 为例。这里 <i>p</i> = ½,所以 ${t(String.raw`\mu = e^{t/2}`)}:</p>
      <div class="eq">${tex(String.raw`\begin{aligned} e^{t/2}y' + \tfrac12 e^{t/2}y &= \tfrac12 e^{5t/6} \\ \left(e^{t/2}y\right)' &= \tfrac12 e^{5t/6} \\ e^{t/2}y &= \tfrac35 e^{5t/6} + C \\ y &= \tfrac35 e^{t/3} + Ce^{-t/2} \end{aligned}`)}</div>
      <p>第二行就是倒过来用的乘积法则,这就是全部诀窍。再积分一次就得到所有的解,其中只有一个常数 <i>C</i>。</p>
      <p>初始条件 <i>y</i>(0) = ${M.LIN_Y0} 给出 ${t(String.raw`\tfrac35 + C = 1`)},所以 <i>C</i> = ${f(M.LIN_C0, 1)}。无论 <i>C</i> 取何值,${t(String.raw`Ce^{-t/2}`)} 都会逐渐消失,所有的解都逼近蓝色曲线 ${t(String.raw`\tfrac35 e^{t/3}`)}。</p>`,
    cam: cam('linear', 22, { az: -6 }), lit: 'linLive', look: {}, scene: 'linear',
    fig: "y′ + y/2 = ½e^(t/3)",
  },
  {
    kicker: '1.4', title: "恰当方程", sub: "解就是等值线",
    body: `
      <p class="lede">把方程写成 ${t(String.raw`M(x, y) + N(x, y)\,y' = 0`)}。如果存在函数 ψ 使得 ${t(String.raw`\psi_x = M`)} 且 ${t(String.raw`\psi_y = N`)},那么方程就是 ${t(String.raw`\tfrac{d}{dx}\psi(x, y(x)) = 0`)},所以解就是等值线 ψ = <i>C</i>。</p>
      <p>这样的 ψ 存在,当且仅当 ${t(String.raw`M_y = N_x`)}(在二者都连续的矩形区域上)。例如</p>
      <div class="eq">${tex(String.raw`(2xy + 3) + (x^2 - 1)\,y' = 0`)}</div>
      <p>${t(String.raw`M_y = 2x`)} 且 ${t(String.raw`N_x = 2x`)}:是恰当的。对 <i>M</i> 关于 <i>x</i> 积分:${t(String.raw`\psi = x^2y + 3x + h(y)`)}。于是 ${t(String.raw`\psi_y = x^2 + h'(y)`)} 必须等于 ${t(String.raw`x^2 - 1`)},所以 <i>h</i> = −<i>y</i>:</p>
      <div class="eq">${tex(String.raw`x^2y + 3x - y = C \quad\Rightarrow\quad y = \frac{C - 3x}{x^2 - 1}`)}</div>
      <p>过点 (2, 1):ψ = 4 + 6 − 1 = ${M.EX_C0}。这个解只在 <i>x</i> &gt; 1 上有定义,因为公式在 <i>x</i> = ±1 处失效,那里 <i>N</i> = 0。</p>
      <p>当 ${t(String.raw`M_y \ne N_x`)} 时,有时可以用只含 <i>x</i> 或只含 <i>y</i> 的积分因子把方程变成恰当方程。</p>`,
    cam: cam('exact', 22, { az: 6 }), lit: 'exFamily', look: {}, scene: 'exact',
    fig: "ψ = x²y + 3x − y",
  },
  {
    kicker: '1.5', title: "解的存在性与唯一性", sub: "什么时候恰好有一个解",
    body: `
      <p class="lede">如果 <i>f</i> 和 ${t(String.raw`\partial f/\partial y`)} 在 ${t(String.raw`(t_0, y_0)`)} 周围的一个矩形上连续,那么初值问题 ${t(String.raw`y' = f(t, y),\ y(t_0) = y_0`)} 在 ${t('t_0')} 附近恰好有一个解。</p>
      <p>这个定理只保证在某个区间上有解:${t(String.raw`y' = y^2,\ y(0) = 1`)} 有解 ${t(String.raw`1/(1 - t)`)},它在 <i>t</i> = 1 处趋于无穷大,尽管 ${t('y^2')} 是光滑得不能再光滑的函数。对线性方程来说,结果要好一些:如果 <i>p</i> 和 <i>g</i> 在某个区间上连续,那么解在整个区间上都存在。</p>
      <p>当条件不满足时,唯一性可能不成立。例如</p>
      <div class="eq">${tex(String.raw`y' = 3y^{2/3}, \qquad y(0) = 0`)}</div>
      <p>${t(String.raw`\partial f/\partial y = 2y^{-1/3}`)} 在 <i>y</i> = 0 处没有定义。<i>y</i> = 0 和 <i>y</i> = <i>t</i>³ 都是它的解:${t(String.raw`(t^3)' = 3t^2 = 3(t^3)^{2/3}`)}。每一条在 0 处保持不动、直到某个 <i>t</i> = <i>a</i> 才开始沿 ${t(String.raw`(t - a)^3`)} 变化的曲线也都是解:过同一点有无穷多个解。</p>
      <p>唯一性有一幅图像:在它成立的地方,两条解曲线永远不会相交或相切。</p>`,
    cam: cam('unique', 22, { az: -6 }), lit: 'uniLive', look: {}, scene: 'unique',
    fig: "过 (0, 0) 的无穷多个解",
  },
  {
    kicker: '1.6', title: "数值方法", sub: "欧拉法、改进欧拉法与龙格–库塔法",
    body: `
      <p class="lede">大多数方程的解没有公式。数值方法则沿着解一步一步地走,步长为 <i>h</i>。</p>
      <p><b>欧拉法</b>沿用每一步起点处的斜率:${t(String.raw`y_{n+1} = y_n + h\,f(t_n, y_n)`)}。<b>改进欧拉法</b>(休恩法)还会取欧拉法将到达的那一点的斜率,再把两个斜率取平均。<b>RK4</b> 对四个斜率取加权平均,权重为 1, 2, 2, 1。</p>
      <p>对于 ${t(String.raw`y' = y,\ y(0) = 1`)},每一步都把 <i>y</i> 乘以一个固定的因子,这与 ${t(String.raw`e^h = 1 + h + \tfrac{h^2}{2} + \tfrac{h^3}{6} + \tfrac{h^4}{24} + \cdots`)} 的前几项相符。取 <i>h</i> = ${M.NUM_H},走四步到达 <i>t</i> = 1:</p>
      <table class="data">
        <tr><th><i>t</i></th>${M.EULER.map(([x]) => `<td>${x}</td>`).join('')}</tr>
        ${row("欧拉法", M.EULER)}${row("改进", M.HEUN)}${row('RK4', M.RK)}
      </table>
      <p>真值为 <i>e</i> ≈ ${f(M.EXACT_1, 5)}。误差分别是 ${f(M.ERR.euler, 4)}、${f(M.ERR.heun, 4)} 和 ${f(M.ERR.rk4, 6)}。把 <i>h</i> 减半,欧拉法的误差大约减半(1 阶),休恩法的误差缩小为约四分之一(2 阶),RK4 的误差则缩小约 16 倍(4 阶)。</p>`,
    cam: cam('numeric', 22, { az: 6 }), lit: 'euler', look: {}, scene: 'numeric',
    fig: "三种方法,h = 0.25",
  },
];

const ff = (x, n = 2) => f(x, n);
const fallAt = s => { const t = M.fallT(M.clk(s, 'fall')); return { t, v: M.fall(t) }; };
export const PLATES = {
  coverField: { text: `在每个点 (t, v) 处画一条斜率为 ${M.G} − ${M.KF}v 的线段。低于 ${M.VT} m/s 时线段向上,高于它时向下,正好在这条线上时是水平的。`,
    facts: () => [['equation', `dv/dt = ${M.G} − ${M.KF}v`], ["水平的位置", `v = ${M.VT}`]] },
  coverSols: { text: "四个起始速度,每个解都沿着线段延伸。它们从不相交,并且都趋近同一个速度。",
    facts: s => { const t = M.fallT(M.clk(s, 'cover')); return [['t', `${ff(t, 1)} s`], ...M.COVER_V0.map(v0 => [`从 ${v0} m/s 开始`, `${ff(M.fall(t, v0), 1)} m/s`])]; } },
  coverTerminal: { text: `常数解 v = ${M.VT}:此时 dv/dt = 0,所以恰好以这个速度下落的小球会一直保持这个速度。`,
    facts: () => [["终端速度", `${M.VT} m/s`], ["= mg/γ", `${f(M.MASS * M.G, 0)}/${M.GAMMA}`]] },
  ball: { text: `一个 ${M.MASS} kg 的小球。空气的阻力与速度成正比,为 γv,其中 γ = ${M.GAMMA} kg/s。`,
    facts: s => [['speed', `${ff(fallAt(s).v, 1)} m/s`]] },
  weight: { text: "重力为 mg,在任何速度下都一样大。", facts: () => [['mg', `${f(M.MASS * M.G, 0)} N`]] },
  drag: { text: "空气阻力 γv 方向向上,并随小球加速而增大。", facts: s => [['γv', `${ff(M.GAMMA * fallAt(s).v, 1)} N`]] },
  net: { text: "剩下的 mg − γv 使小球加速。随着阻力追上重力,它逐渐缩小到零。",
    facts: s => { const { v } = fallAt(s); return [["合力", `${ff(M.MASS * M.G - M.GAMMA * v, 1)} N`], ['dv/dt', `${ff(M.fallRate(v))} m/s²`]]; } },
  speed: { text: `从静止开始的解:v = ${M.VT}(1 − e^(−${M.KF}t))。`, facts: s => { const { t, v } = fallAt(s); return [['t', `${ff(t, 1)} s`], ['v', `${ff(v, 1)} m/s`]]; } },
  tangent: { text: "速度曲线的斜率就是加速度,而方程只用速度就给出了它。",
    facts: s => [['dv/dt', `${ff(M.fallRate(fallAt(s).v))} m/s²`]] },
  limit: { text: `当 γv = mg 时,重力与阻力平衡,此时 v = ${M.VT} m/s。`, facts: () => [['v', `${M.VT} m/s`]] },
  sepField: { text: "−x/y 的每条线段都垂直于从原点到该点的连线:斜率场已经画出了圆。",
    facts: () => [['equation', "dy/dx = −x/y"], ["没有定义的位置", "y = 0"]] },
  circles: { text: "隐式解 x² + y² = r²,r = 1, 2, 3。每个圆包含两个解,即它的上半圆和下半圆。",
    facts: () => [['r', M.RADII.join(', ')]] },
  upper: { text: "过 (0, 2) 的解:半径为 2 的圆的上半圆,在 −2 < x < 2 上有定义。",
    facts: s => { const x = M.sepX(M.clk(s, 'sep')); return [['x', ff(x)], ['y', ff(M.sepUpper(x))]]; } },
  sepTangent: { text: "方程在移动的点处的斜率 −x/y,与圆的切线一致。",
    facts: s => { const x = M.sepX(M.clk(s, 'sep')), y = M.sepUpper(x); return [['−x/y', ff(M.SEP(x, y))]]; } },
  sepEnds: { text: "在 (±2, 0) 处切线是竖直的,−x/y 没有定义。作为函数,解无法越过这两点继续延伸。",
    facts: () => [['ends', '(−2, 0), (2, 0)']] },
  linField: { text: "y′ = ½e^(t/3) − y/2 的斜率场。", facts: () => [['p(t)', '½'], ['g(t)', '½e^(t/3)']] },
  linFamily: { text: "C = ±1, ±2, ±3 时的通解。项 Ce^(−t/2) 每经过 2 ln 2 ≈ 1.39 个 t 的单位就减半。",
    facts: () => [['C', '±1, ±2, ±3']] },
  linPart: { text: "C = 0:特解 (3/5)e^(t/3),即每个解的长期行为。", facts: () => [["在 t = 6 时", ff(M.linPart(6), 3)]] },
  linLive: { text: "这一族中的一个解。它的起点是 y(0) = 3/5 + C。",
    facts: s => { const C = M.linC(M.clk(s, 'linear')); return [['C', ff(C)], ['y(0)', ff(0.6 + C)]]; } },
  exField: { text: "−(2xy + 3)/(x² − 1) 的斜率场,在 x = ±1(此处 N = 0)处是竖直的。", facts: () => [['M', "2xy + 3"], ['N', "x² − 1"]] },
  exFamily: { text: "C = −6, −3, 0, 3, 6 时 ψ = x²y + 3x − y 的等值线。对 C = ±3,其中一处断点相互抵消:C = 3 时,y = −3/(x + 1)。",
    facts: () => [['M_y', '2x'], ['N_x', '2x']] },
  exAsym: { text: "在 x² − 1 = 0 处,无法从方程中解出 y′。解位于这些直线之间。", facts: () => [['x', '−1, 1']] },
  exPoint: { text: `过 (2, 1) 的解是等值线 ψ = ${M.EX_C0},在 x > 1 上。`, facts: () => [["ψ(2, 1)", `${M.EX_C0}`], ['y', "(9 − 3x)/(x² − 1)"]] },
  exLive: { text: "一条等值线,C 取遍它的各个值。", facts: s => [['C', ff(M.exC(M.clk(s, 'exact')))]] },
  uniField: { text: "y′ = 3y^(2/3) 的斜率场。沿 y = 0 是水平的,在它上方越来越陡。", facts: () => [['∂f/∂y', '2y^(−1/3)'], ["在 y = 0 时", 'undefined']] },
  uniZero: { text: "常数解 y = 0。它满足方程和初始条件。", facts: () => [['y′', '0'], ['3y^(2/3)', '0']] },
  uniFamily: { text: "在 0 处保持不动直到 t = a,然后沿 (t − a)³ 变化的解,a = 0, 0.75, 1.5。它们与 y = 0 平滑衔接:在 t = a 处斜率为 0。",
    facts: () => [['a', M.UNI_A.join(', ')]] },
  uniLive: { text: "再一个,a 在移动。每一个都经过 (0, 0),所以这个初值问题有无穷多个解。",
    facts: s => [['a', ff(M.uniA(M.clk(s, 'unique')))]] },
  numExact: { text: "y′ = y, y(0) = 1 的真解。", facts: () => [["y(1) = e", ff(M.EXACT_1, 6)]] },
  euler: { text: "欧拉法:每步用一个斜率,取自该步的起点。对 y′ = y,每一步把 y 乘以 1 + h = 1.25。它越落越后,因为 e^t 是向上弯曲的。",
    facts: () => [['y(1)', ff(M.EULER[4][1], 5)], ['error', ff(M.ERR.euler, 5)]] },
  heun: { text: "改进欧拉法:起点处与欧拉法到达点处的斜率的平均值。每一步乘以 1 + h + h²/2。",
    facts: () => [['y(1)', ff(M.HEUN[4][1], 5)], ['error', ff(M.ERR.heun, 5)]] },
  rk4: { text: "RK4:每步四个斜率,权重为 1, 2, 2, 1。每一步乘以 1 + h + h²/2 + h³/6 + h⁴/24,几乎就是 e^h。",
    facts: () => [['y(1)', ff(M.RK[4][1], 6)], ['error', ff(M.ERR.rk4, 7)]] },
};
