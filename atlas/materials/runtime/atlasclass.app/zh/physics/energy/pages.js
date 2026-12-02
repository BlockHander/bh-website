// Chapter 4, page by page (after the AP Physics 1 organizer, Unit 5). Text and a chart on the
// left page; on the right, the camera, the lit scene and what is shown. Numbers from model.js.
import * as M from './model.js';
import { STATIONS, SC, BAR_COLORS } from './world.js';
import { tex } from '../engine/tex.js';
import { COLOR } from '../engine/colors.js';

const f = (x, n = 2) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const ST = STATIONS;
const INK = COLOR.ink, BLUE = COLOR.blue, AMBER = COLOR.amberDark, GREY = COLOR.mid;

// ---------- small SVG charts for the left page ----------
const W = 420, H = 170, P = { l: 44, r: 14, t: 16, b: 30 };
export const CH = { sx: (x, x0, x1) => P.l + (x - x0) / (x1 - x0) * (W - P.l - P.r), sy: (y, y0, y1, h = H) => P.t + (1 - (y - y0) / (y1 - y0)) * (h - P.t - P.b) };   // h: a chart may be shorter
function chart({ x0, x1, y0, y1, h: H = 170, series, xlabel, ylabel, marks = [], cursors = [], label, under = '', zero = false }) {
  const sx = x => CH.sx(x, x0, x1), sy = y => CH.sy(y, y0, y1, H);
  const paths = series.map(s => `<path class="${s.cls || 'curve'}"${s.color ? ` style="stroke:${s.color}"` : ''} d="${s.pts.map(([x, y], i) => `${i ? 'L' : 'M'}${sx(x).toFixed(1)},${sy(y).toFixed(1)}`).join('')}"/>` + (s.tag ? `<text class="lab" x="${sx(s.tag[0]) + 4}" y="${sy(s.tag[1]) - 6}"${s.color ? ` style="fill:${s.color}"` : ''}>${s.tag[2]}</text>` : '')).join('');
  const mk = marks.map(([x, y, t, dx = 6, dy = 14]) => `<circle class="mark" cx="${sx(x)}" cy="${sy(y)}" r="3.5"/><text class="ax" x="${sx(x) + dx}" y="${sy(y) + dy}">${t}</text>`).join('');
  return `<svg class="chart" viewBox="0 0 ${W} ${H}" role="img" aria-label="${label}">
    ${under}<rect class="frame" x="${P.l}" y="${P.t}" width="${W - P.l - P.r}" height="${H - P.t - P.b}"/>
    ${zero ? `<line class="zero" x1="${P.l}" x2="${W - P.r}" y1="${sy(0)}" y2="${sy(0)}"/><text class="ax" x="${P.l - 6}" y="${sy(0) + 4}" text-anchor="end">0</text>` : ''}${paths}${mk}
    <text class="ax" x="${P.l - 6}" y="${sy(y1) + 4}" text-anchor="end">${y1}</text><text class="ax" x="${P.l - 6}" y="${sy(y0) + 4}" text-anchor="end">${y0}</text>
    <text class="ax" x="${P.l}" y="${H - 9}">${x0}</text><text class="ax" x="${W - P.r}" y="${H - 9}" text-anchor="end">${x1}</text>
    <text class="lab" x="${P.l + 6}" y="${P.t + 13}">${ylabel}</text><text class="ax" x="${(P.l + W - P.r) / 2}" y="${H - 9}" text-anchor="middle">${xlabel}</text>
    ${cursors.map(([key, color]) => `<circle class="cursor" r="4.5" data-cursor="${key}"${color ? ` style="fill:${color}"` : ''}/>`).join('')}
  </svg>`;
}
const samples = (n, a, b, fn) => Array.from({ length: n + 1 }, (_, i) => { const x = a + (b - a) * i / n; return [x, fn(x)]; });

// live energy bars on the left page (the pendulum): heights set in main.js
export const BARS = { x: 70, w: 64, gap: 46, base: 150, top: 20 };
const barChart = (key, items, Emax) => `<svg class="chart" viewBox="0 0 ${W} ${H + 10}" role="img" aria-label="能量柱状图(实时)">
  <line class="zero" x1="${BARS.x - 20}" x2="${BARS.x + items.length * (BARS.w + BARS.gap)}" y1="${BARS.base}" y2="${BARS.base}"/>
  <line class="grid" x1="${BARS.x - 20}" x2="${BARS.x + items.length * (BARS.w + BARS.gap)}" y1="${BARS.top}" y2="${BARS.top}"/>
  <text class="ax" x="${BARS.x - 26}" y="${BARS.top + 4}" text-anchor="end">${f(Emax)} J</text><text class="ax" x="${BARS.x - 26}" y="${BARS.base + 4}" text-anchor="end">0</text>
  ${items.map(([k, name, color], i) => `<rect data-bar="${key}-${k}" x="${BARS.x + i * (BARS.w + BARS.gap)}" width="${BARS.w}" y="${BARS.base}" height="0" style="fill:${color};stroke:${COLOR.axis};stroke-width:.8"/>
    <text class="lab" x="${BARS.x + i * (BARS.w + BARS.gap) + BARS.w / 2}" y="${BARS.base + 18}" text-anchor="middle">${name}</text>
    <text class="ax" data-val="${key}-${k}" x="${BARS.x + i * (BARS.w + BARS.gap) + BARS.w / 2}" y="${BARS.base - 6}" text-anchor="middle"></text>`).join('')}
</svg>`;

// chart ranges, shared with the live cursors in main.js
export const R = {
  pull: { x0: 0, x1: 3.2, y0: 0, y1: 70 },
  toss: { x0: 0, x1: 1.25, y0: -10, y1: 10 },
  car: { x0: 0, x1: 8, y0: 0, y1: 25 },
  drop: { x0: 0, x1: 3, y0: 0, y1: 16 },
  spring: { x0: 0, x1: 0.5, y0: 0, y1: 25 },
  slide: { x0: 0, x1: 2.2, y0: 0, y1: 18 },
  lift: { x0: 0, x1: 4.2, y0: 0, y1: 250 },
  push: { x0: 0, x1: 4, y0: 0, y1: 20, h: 140 },
  beadU: { x0: 0, x1: 6, y0: 0, y1: 4, h: 125 },
  beadF: { x0: 0, x1: 6, y0: -2, y1: 2, h: 110 },
  bondU: { x0: 0.13, x1: 0.34, y0: -1.2, y1: 0.4, h: 135 },
};
const P0 = M.pull(M.PULL.run), XS = M.SPRING.xmax;

export const PAGES = [
  {
    kicker: "第 4 章", title: "功", sub: "力在一段距离上的作用",
    body: `
      <p class="lede"><b>功</b>是力使能量转移进或转移出物体的量。只有当力作用时物体发生了位移,这个力才做功。</p>
      <div class="eq">${tex(String.raw`W = |F|\,|\Delta x| \cos\theta`)}</div>
      <p>θ 是力与位移之间的夹角。功的单位是焦耳:1 J 就是 1 N 的力作用 1 m 所做的功。</p>
      <p>一根绳以 ${f(M.PULL.F, 0)} N 的力、与水平方向成 ${M.PULL.deg}° 角,拉着这个 ${f(M.PULL.m, 1)} kg 的箱子在无摩擦的地面上运动。只有 <i>F</i> cos θ = ${f(M.PULL.Fx, 1)} N 沿运动方向。<i>F</i> sin θ = ${f(M.PULL.Fy, 1)} N 垂直于运动方向,不做功。在 ${f(P0.x)} m 的位移中,绳做功 ${f(P0.W, 1)} J,比水平拉时的 ${f(M.PULL.F * P0.x, 1)} J 少。</p>
      <div class="charts">${chart({ ...R.pull, xlabel: "位移 Δx (m)", ylabel: "绳的拉力做的功 (J)", cursors: [['pull']], label: "功与位移的关系",
        series: [{ cls: 'trend', pts: [[0, 0], [3.2, M.PULL.F * 3.2]], tag: [1.7, M.PULL.F * 1.7 + 3, "θ = 0°"] }, { pts: [[0, 0], [3.2, M.PULL.Fx * 3.2]], tag: [2.45, M.PULL.Fx * 2.45 - 13, "θ = 30°"] }] })}</div>
      <p class="hintline">点击箱子可分解拉力。箭头:每牛顿 ${SC.pull.F * 100} cm。</p>`,
    cam: { target: [ST.pull + 0.75, 0.6, 0], az: -20, el: 12, dist: 17 }, lit: 'pull', scene: 'pull', look: {},
    fig: "与水平成 30° 的拉力",
  },
  {
    kicker: '4.1', title: "正功与负功", sub: "力与运动方向相同或相反",
    body: `
      <p class="lede">力沿运动方向(θ &lt; 90°)做<b>正功</b>:物体的动能增加。力与运动方向相反(θ &gt; 90°)做<b>负功</b>:物体的动能减少。</p>
      <p>一个 ${f(M.TOSS.m)} kg 的球以 ${f(M.TOSS.v0, 1)} m/s 的速度向上抛出:上升时,重力与运动方向相反(θ = 180°),到最高点球停住时,重力做功 ${f(-M.TOSS.m * M.G * M.TOSS.h, 1)} J。下落时(θ = 0°),重力把 ${f(M.TOSS.m * M.G * M.TOSS.h, 1)} J 还给球。各柱相加:<i>K</i><sub>0</sub> + <i>W</i><sub>g</sub> = <i>K</i>。</p>
      <div class="charts">${chart({ ...R.toss, zero: true, xlabel: "时间 (s)", ylabel: "能量 (J)", cursors: [['tossK', BLUE], ['tossW']], label: "动能和重力做功随时间的变化",
        series: [{ color: BLUE, pts: samples(40, 0, M.TOSS.run, t => M.toss(t).K), tag: [0.02, 7.2, 'K'] }, { pts: samples(40, 0, M.TOSS.run, t => M.toss(t).Wg), tag: [0.5, -9.6, "重力做的功"] }] })}</div>
      <p class="hintline">箭头:<b>v</b> 每 m/s ${SC.toss.v * 100} cm,<i>F</i><sub>g</sub> 为 ${SC.toss.F * 100} cm/N。柱:${SC.toss.E * 100} cm/J。</p>`,
    cam: { target: [ST.toss + 0.8, 1.25, 0], az: -16, el: 7, dist: 12 }, lit: 'toss', scene: 'toss', look: {},
    fig: "上升时克服重力,下降时重力顺着运动",
  },
  {
    kicker: '4.2', title: "不做功的力", sub: "与运动方向垂直",
    body: `
      <p class="lede">与位移成 90° 角的力不做功,因为 cos 90° = 0。它可以改变运动方向,但永远不能改变速率。</p>
      <p>一个 ${f(M.WHIRL.m)} kg 的球系在 ${f(M.WHIRL.r, 1)} m 长的绳上,以 ${f(M.WHIRL.v, 1)} m/s 的速度在光滑桌面上做圆周运动。绳以 <i>T</i> = ${f(M.WHIRL.T, 1)} N 的力把球拉向圆心,方向始终与速度垂直。球的动能保持 ${f(M.WHIRL.K)} J 不变。</p>
      <p>圆轨道上的卫星也是如此:重力指向行星,与速度垂直,所以重力对它不做功。水平地面上的支持力也是这样。</p>
      <div class="charts">${chart({ x0: 0, x1: 180, y0: -10, y1: 10, zero: true, xlabel: "夹角 θ (°)", ylabel: "10 N 的力在 1 m 上做的功 (J)", label: "功与夹角的关系",
        series: [{ pts: samples(60, 0, 180, d => M.work(10, 1, d)) }, { cls: 'trend', pts: [], tag: [20, 2.5, 'positive'] }, { cls: 'trend', pts: [], tag: [120, -8, 'negative'] }], marks: [[90, 0, "90° 时为零", 8, -8]] })}</div>
      <p class="hintline">点击小球可查看之前的时刻。<b>v</b>:每 m/s ${SC.whirl.v * 100} cm;<i>T</i>:${SC.whirl.F * 100} cm/N。</p>`,
    cam: { target: [ST.whirl, 0.1, 0], az: -14, el: 36, dist: 8.8 }, lit: 'whirl', scene: 'whirl', look: {},
    fig: "与速度垂直的拉力",
  },
  {
    kicker: '4.3', title: "动能", sub: "动能定理",
    body: `
      <p class="lede"><b>动能</b>是物体因运动而具有的能量,${tex.inline(String.raw`K = \tfrac12 mv^2`)}。它是标量,单位是焦耳,永远不为负。</p>
      <p><b>动能定理</b>:合力做的功等于动能的变化量。</p>
      <div class="eq">${tex(String.raw`W_\text{net} = \Delta K = \tfrac12 mv_f^2 - \tfrac12 mv_0^2`)}</div>
      <p>路面对这辆 ${M.CAR.m} kg 的汽车施加 ${f(M.CAR.F / 1000, 1)} kN 的向前推力(不计阻力)。行驶 ${f(M.car(M.CAR.run).x)} m 后,推力做功 ${f(M.car(M.CAR.run).Wnet / 1000)} kJ,汽车的速度为 ${f(M.car(M.CAR.run).v, 1)} m/s:${tex.inline(String.raw`\tfrac12 \times ${M.CAR.m} \times ${f(M.car(M.CAR.run).v, 1)}^2 = ${f(M.car(M.CAR.run).K / 1000)}\ \text{kJ}`)}。两个柱同步增长。</p>
      <div class="charts">${chart({ ...R.car, xlabel: "距离 (m)", ylabel: "K = W_net (kJ)", cursors: [['car', BLUE]], label: "动能与距离的关系",
        series: [{ color: BLUE, pts: [[0, 0], [8, M.CAR.F * 8 / 1000]], tag: [3.2, M.CAR.F * 3.2 / 1000 + 3, "斜率 = F = 3.0 kN"] }] })}</div>
      <p class="hintline">点击汽车:重力和支持力不做功。箭头:每 kN 25 cm。柱:每 kJ 7.5 cm。</p>`,
    cam: { target: [ST.car + 4.6, 1.0, 0], az: -16, el: 12, dist: 36 }, lit: 'car', scene: 'car', look: {},
    fig: "合力做功转化为动能",
  },
  {
    kicker: '4.4', title: "重力势能", sub: "高度所具有的能量",
    body: `
      <p class="lede"><b>势能</b>是储存起来的、取决于位置的能量。在地球表面附近</p>
      <div class="eq">${tex(String.raw`U_g = mg\Delta y`)}</div>
      <p>其中 Δ<i>y</i> 从你选定的 <i>U</i><sub>g</sub> = 0 处量起。它等于克服重力把物体举到该处所需的最小功。</p>
      <p>这个 ${f(M.DROP.m)} kg 的球从 ${f(M.DROP.h, 1)} m 高处落下:<i>U</i><sub>g</sub> = ${f(M.DROP.E, 1)} J,<i>K</i> = 0。下落时 <i>U</i><sub>g</sub> 转化为 <i>K</i>;着地前 <i>K</i> = ${f(M.DROP.E, 1)} J,所以 <i>v</i> = ${f(Math.sqrt(2 * M.G * M.DROP.h))} m/s。从某一高度落下时,<i>U</i><sub>g0</sub> = <i>K</i><sub>f</sub>。</p>
      <div class="charts">${chart({ ...R.drop, xlabel: "离地高度 (m)", ylabel: "能量 (J)", cursors: [['dropU', AMBER], ['dropK', BLUE]], label: "势能和动能随高度的变化",
        series: [{ cls: 'trend', pts: [[0, M.DROP.E], [3, M.DROP.E]], tag: [1.25, M.DROP.E - 1, 'E'] }, { color: AMBER, pts: [[0, 0], [3, M.DROP.E]], tag: [2.2, 8.5, "U<tspan dy=\"3\" font-size=\"8\">g</tspan>"] }, { color: BLUE, pts: [[0, M.DROP.E], [3, 0]], tag: [0.35, 10.0, 'K'] }] })}</div>
      <p class="hintline">点击小球可移动零点。柱:每焦耳 ${SC.drop.E * 100} cm。</p>`,
    cam: { target: [ST.drop + 0.7, 1.5, 0], az: -14, el: 6, dist: 14 }, lit: 'drop', scene: 'drop', look: {},
    fig: "高度转化为速度",
  },
  {
    kicker: '4.5', title: "弹性势能", sub: "胡克定律",
    body: `
      <p class="lede">弹簧会把物体推回原长,压缩或拉伸得越多,力越大。</p>
      <table class="data eqs"><tr><td>${tex.inline(String.raw`F_s = -k\Delta x`)}</td><td>与 Δx 方向相反;<i>k</i> 的单位为 N/m</td></tr><tr><td>${tex.inline(String.raw`U_s = \tfrac12 k\Delta x^2`)}</td><td>储存的能量</td></tr></table>
      <p>当 <i>k</i> = ${M.SPRING.k} N/m 时,${f(M.SPRING.m, 1)} kg 的物块(<i>K</i> = ${f(M.SPRING.E, 1)} J)在 Δ<i>x</i> = ${f(XS)} m 处停住:全部 ${f(M.SPRING.E, 1)} J 先被储存,再被释放。功等于<b>力–位移图线下的面积</b>;<i>kx</i> 图线下是一个三角形,${tex.inline(String.raw`\tfrac12 \cdot \Delta x \cdot k\Delta x`)}。</p>
      <div class="charts">${chart({ ...R.spring, xlabel: "压缩量 Δx (m)", ylabel: "弹力 (N)", cursors: [['spring']], label: "弹力随压缩量的变化,阴影面积等于储存的能量",
        under: `<path data-area="spring" style="fill:${BAR_COLORS.U};opacity:.45" d=""/>`, series: [{ pts: [[0, 0], [0.5, M.SPRING.k * 0.5]] }] })}</div>
      <p class="live" id="springlive"></p>
      <p class="hintline">无摩擦。箭头:${SC.spring.F * 100} cm/N。柱:${SC.spring.E * 100} cm/J。</p>`,
    cam: { target: [ST.spring - 0.05, 0.6, 0], az: -14, el: 20, dist: 14 }, lit: 'spring', scene: 'spring', look: {},
    fig: "压缩弹簧",
  },
  {
    kicker: "4.6 · AP Physics C", title: "变力做的功", sub: "F(x) 曲线下的面积",
    body: `
      <p class="lede">当力沿途变化时,把路径切成很多细条,对每条加上 <i>F</i>Δ<i>x</i>,再让细条无限变窄。这个和就变成了 <b>F(x) 图线下的面积</b>:</p>
      <div class="eq">${tex(String.raw`W = \lim \sum F(x_i)\,\Delta x = \int F(x)\,dx`)}</div>
      <p>一个 ${f(M.PUSH.m, 1)} kg 的箱子在光滑地面上受到 ${tex.inline(String.raw`F = F_0\left(1 - \frac{x}{L}\right)\left(1 + \frac{2x}{L}\right)`)},从 ${M.PUSH.F0} N 逐渐减小到 <i>L</i> = ${f(M.PUSH.L, 1)} m 处的 0。积分得 ${tex.inline(String.raw`W = \tfrac56 F_0 L = ${f(M.PUSH.W, 1)}\ \text{J}`)},全部变成动能。</p>
      <div class="charts">${chart({ ...R.push, xlabel: "位置 x (m)", ylabel: "推力 F(x) (N)", cursors: [['push']], label: "推力随位置的变化,箱子之前的面积加了阴影,并用轮廓标出六个细条",
        under: `<path data-area="push" style="fill:${COLOR.mid};opacity:.35" d=""/>` + Array.from({ length: 6 }, (_, i) => { const dx = M.PUSH.L / 6, x = i * dx, F = M.pushF(x + dx / 2), X = v => CH.sx(v, R.push.x0, R.push.x1), Y = v => CH.sy(v, R.push.y0, R.push.y1, R.push.h); return `<rect class="trend" x="${X(x)}" y="${Y(F)}" width="${X(dx) - X(0)}" height="${Y(0) - Y(F)}"/>`; }).join(''),
        series: [{ pts: [...samples(60, 0, M.PUSH.L, M.pushF), [R.push.x1, 0]] }] })}</div>
      <p class="hintline">6 条(虚线)${f(M.pushStrips(6))} J;64 条 ${f(M.pushStrips(64), 3)} J。${SC.push.F * 100} cm/N。</p>`,
    cam: { target: [ST.push + 0.1, 0.8, 0], az: -12, el: 9, dist: 14.5 }, lit: 'push', scene: 'push', look: {},
    fig: "功等于 F(x) 曲线下的面积",
  },
  {
    kicker: '4.7', title: "能量守恒", sub: "机械能保持不变",
    body: `
      <p class="lede">没有摩擦或阻力时,机械能 <i>E</i> = <i>K</i> + <i>U</i><sub>g</sub> + <i>U</i><sub>s</sub> 保持不变。</p>
      <div class="eq">${tex(String.raw`U_{g0} + U_{s0} + K_0 = U_{gf} + U_{sf} + K_f`)}</div>
      <p>一个 ${f(M.PEND.m, 1)} kg 的摆锤系在 ${f(M.PEND.L, 1)} m 长的绳上,从 ${M.PEND.deg0}° 处释放。在两端,能量全是 <i>U</i><sub>g</sub>,为 ${f(M.PEND.E)} J。在最低点,能量全是 <i>K</i>,速度为 ${f(Math.sqrt(2 * M.PEND.E / M.PEND.m))} m/s。绳的拉力垂直于运动方向,不做功。提示:先找出为零的项(两端 <i>v</i> = 0,最低点 Δ<i>y</i> = 0)。</p>
            <div class="charts">${barChart('pend', [['K', 'K', BAR_COLORS.K], ['U', "U<tspan dy=\"3\" font-size=\"8\">g</tspan>", BAR_COLORS.U], ['E', 'E', BAR_COLORS.E]], M.PEND.E)}</div>
      <p class="hintline">点击摆锤可分解它的重力。箭头:${SC.pendulum.F * 100} cm/N。柱:${SC.pendulum.E * 100} cm/J。</p>`,
    cam: { target: [ST.pendulum + 0.7, 1.8, 0], az: -10, el: 6, dist: 14 }, lit: 'pendulum', scene: 'pendulum', look: {},
    fig: "K 与 U 相互转化",
  },
  {
    kicker: "4.8 · AP Physics C", title: "由势能求力", sub: "U 曲线斜率的负值",
    body: `
      <p class="lede">因为 ${tex.inline(String.raw`dW = F\,dx = -dU`)},保守力等于 <i>U</i>(<i>x</i>) 的<b>斜率的负值</b>:它指向下坡方向,在 <i>U</i> 平坦处为零。</p>
      <div class="eq">${tex(String.raw`F_x = -\frac{dU}{dx}`)}</div>
      <p>一个 ${f(M.BEAD.m)} kg 的珠子套在光滑的金属丝上,<i>x</i> 沿金属丝量取:<i>U</i> = <i>mgh</i>(<i>x</i>)。</p>
      <div class="charts">${chart({ ...R.beadU, xlabel: "沿导线的位置 x (m)", ylabel: "U (J) 及其切线", cursors: [['beadU']], label: "沿金属丝的势能,以及珠子处的切线",
        under: `<line data-tangent="bead" class="curve" style="stroke:${COLOR.red};stroke-width:1.3"/>`,
        series: [{ cls: 'trend', pts: [[0, M.BEAD.E], [R.beadU.x1, M.BEAD.E]], tag: [5.3, M.BEAD.E - 0.55, 'E'] }, { pts: samples(120, 0, M.BEAD.len, M.beadU) }] })}
        ${chart({ ...R.beadF, zero: true, xlabel: "沿导线的位置 x (m)", ylabel: "F = −dU/dx (N)", cursors: [['beadF']], label: "沿导线方向的力",
        series: [{ pts: samples(120, 0, M.BEAD.len, M.beadF) }], marks: [[M.BEAD.stable, 0, 'stable', -16, 14], [M.BEAD.unstable, 0, 'unstable', 6, -6]] })}</div>
      <p class="hintline">点击珠子可显示切线。${SC.bead.F * 100} cm/N。</p>`,
    cam: { target: [ST.bead - 0.1, 0.85, 0], az: -10, el: 8, dist: 14.5 }, lit: 'bead', scene: 'bead', look: {},
    fig: "沿 U 图像下坡的方向",
  },
  {
    kicker: "4.9 · AP Physics C", title: "能量图", sub: "转折点与平衡位置",
    body: `
      <p class="lede">在总能量 <i>E</i> 处画一条线:它与 <i>U</i>(<i>x</i>) 之间的间隔就是 <i>K</i>。粒子在<b>转折点</b>(即 <i>U</i> = <i>E</i> 处)折返。</p>
      <table class="data eqs"><tr><td>稳定</td><td>U 最小,${tex.inline(String.raw`U'' > 0`)}:F 把它推回</td></tr><tr><td>不稳定</td><td>U 最大,${tex.inline(String.raw`U'' < 0`)}:F 把它推开(山峰)</td></tr><tr><td>随遇</td><td>U 平坦:没有力(金属丝右端)</td></tr></table>
      <p>一个轻原子与一个重原子束缚在一起,<i>E</i> = ${f(M.BOND.E / M.EV, 1)} eV。在底部附近,势阱的作用像弹簧,<i>k</i> = <i>U</i>″:</p>
      <div class="eq">${tex(String.raw`\omega^2 = \frac{U''(x_0)}{m} \;\rightarrow\; T = ${f(2 * Math.PI / M.BOND.w * 1e15, 1)}\ \text{fs}`)}</div>
      <div class="charts">${chart({ ...R.bondU, xlabel: "间距 r (nm)", ylabel: "U (eV)", cursors: [['bondU']], zero: true, label: "化学键的势能,以及总能量线和转折点",
        series: [{ cls: 'trend', pts: [[R.bondU.x0, M.BOND.E / M.EV], [R.bondU.x1, M.BOND.E / M.EV]], tag: [0.315, M.BOND.E / M.EV + 0.06, 'E'] }, { pts: samples(120, 0.1355, R.bondU.x1, r => M.bondU(r * 1e-9) / M.EV) }],
        marks: [[M.BOND.r1 * 1e9, M.BOND.E / M.EV, 'turn', -32, 4], [M.BOND.r2 * 1e9, M.BOND.E / M.EV, 'turn', 6, 14]] })}</div>
      <p class="hintline">作图:0.1 nm = 1 m,<i>F</i> ${SC.bond.F * 100} cm/nN,慢 ${(() => { const [a, e] = (1 / (M.SLOW * M.BOND.tscale)).toExponential(1).split('e+'); return `${a}×10<sup>${e}</sup>`; })()} 倍。</p>`,
    cam: { target: [ST.bond - 0.45, 1.25, 0], az: -10, el: 6, dist: 12.5 }, lit: 'bond', scene: 'bond', look: {},
    fig: "势阱中的粒子",
  },
  {
    kicker: '4.10', title: "能量不守恒时", sub: "摩擦把能量转化为热",
    body: `
      <p class="lede">摩擦力和阻力是<b>阻力</b>。它们的方向与运动方向相反,所以做的功总是负的。它们消耗的机械能变成了热能。</p>
      <div class="eq">${tex(String.raw`E_\text{mech,i} = E_\text{mech,f} + |W_\text{resistive}|`)}</div>
      <p>这个 ${f(M.SLIDE.m, 1)} kg 的物块以 ${f(M.SLIDE.v0, 1)} m/s 的速度滑上粗糙地面。μ<sub>k</sub> = ${f(M.SLIDE.mu)} 时,摩擦力 <i>f</i> = μ<sub>k</sub><i>mg</i> = ${f(M.SLIDE.f)} N。它滑行 ${f(M.SLIDE.d)} m 后停下:|<i>W</i><sub>f</sub>| = <i>f</i>·<i>d</i> = ${f(M.SLIDE.E, 1)} J,正好是它全部的 <i>K</i>。<i>E</i><sub>mech</sub> 减小到零;而总能量(包括热能)始终不变。</p>
      <div class="charts">${chart({ ...R.slide, xlabel: "滑行距离 (m)", ylabel: "能量 (J)", cursors: [['slideK', BLUE], ['slideT', GREY]], label: "动能和热能随距离的变化",
        series: [{ cls: 'trend', pts: [[0, M.SLIDE.E], [M.SLIDE.d, M.SLIDE.E]], tag: [0.85, M.SLIDE.E - 0.2, 'total'] }, { color: BLUE, pts: [[0, M.SLIDE.E], [M.SLIDE.d, 0]], tag: [0.2, 11.5, 'K'] }, { color: GREY, pts: [[0, 0], [M.SLIDE.d, M.SLIDE.E]], tag: [1.45, 8.0, 'thermal'] }] })}</div>
      <p class="hintline">点击物块。箭头:${SC.slide.F * 100} cm/N。柱:${SC.slide.E * 100} cm/J。</p>`,
    cam: { target: [ST.slide + 0.3, 0.55, 0], az: -16, el: 12, dist: 14 }, lit: 'slide', scene: 'slide', look: {},
    fig: "动能转化为热",
  },
  {
    kicker: '4.11', title: "功率", sub: "做功的快慢",
    body: `
      <p class="lede"><b>功率</b>是做功的快慢,也就是能量从一种形式转化为另一种形式的快慢。单位是瓦特:1 W = 1 J/s,1 马力 = ${M.HP} W。</p>
      <div class="eq">${tex(String.raw`P = \frac{W}{t} = \frac{F\Delta x}{t} = Fv`)}</div>
      <p>两个 ${M.LIFT.m} kg 的箱子都以匀速上升 ${f(M.LIFT.h, 1)} m,所以每根绳的拉力 <i>T</i> = <i>mg</i> = ${f(M.LIFT.W, 0)} N,做功 ${f(M.LIFT.work, 0)} J。快的那个用时 ${f(M.LIFT.tFast, 1)} s:${f(M.LIFT.Pfast, 0)} W。慢的那个用时 ${f(M.LIFT.tSlow, 1)} s:${f(M.LIFT.Pslow, 0)} W。做功相同,功率却是两倍。已知速度和时间时,用 ${tex.inline(String.raw`P = \frac{\Delta E}{t}`)} 往往最快。</p>
            <div class="charts">${chart({ ...R.lift, xlabel: "时间 (s)", ylabel: "所做的功 (J)", cursors: [['liftF'], ['liftS']], label: "功与时间的关系:快与慢",
        series: [{ pts: [[0, 0], [M.LIFT.tFast, M.LIFT.work], [4.2, M.LIFT.work]], tag: [0.25, 160, "快:斜率 98 W"] }, { cls: 'trend', pts: [[0, 0], [M.LIFT.tSlow, M.LIFT.work]], tag: [2.45, 95, "慢:49 W"] }] })}</div>
      <p class="hintline">忽略短暂的启动和停止。箭头:每牛顿 ${SC.lift.F * 100} cm。</p>`,
    cam: { target: [ST.lift, 1.7, 0], az: -12, el: 6, dist: 14 }, lit: 'lift', scene: 'lift', look: {},
    fig: "功相同,时间减半",
  },
];

// ---------- click a scene: what it breaks into ----------
export const PLATES = {
  pull: { text: `拉力分解成两个分量(灰色)。<i>F</i> cos θ 沿位移方向,做了全部的功。<i>F</i> sin θ 竖直向上,与运动方向成 90°,不做功:它只是使地面向上的支持力变小。绳做的功等于箱子的动能,因为没有其他力做功。`,
    facts: s => { const r = M.pull(s.pull.t); return [["F cos θ(沿 Δx 方向)", `${f(M.PULL.Fx)} N`], ["F sin θ(垂直方向)", `${f(M.PULL.Fy)} N,不做功`], ["Δx", `${f(r.x)} m`], ["W = F Δx cos θ", `${f(r.W)} J`], ["K = ½mv²", `${f(r.K)} J`]]; } },
  toss: { text: `注意重力与速度之间的夹角。上升时二者方向相反(180°):重力做负功,K 条变短。下降时二者方向相同(0°):重力做正功,K 又增大。在每一时刻都有 K = K<sub>0</sub> + W<sub>g</sub>。`,
    facts: s => { const r = M.toss(s.toss.t); return [['height', `${f(r.y)} m`], ['velocity', `${f(r.v)} m/s`], ["到目前为止重力做的功", `${f(r.Wg)} J`], ["K = K₀ + W_g", `${f(M.toss(0).K)} + (${f(r.Wg)}) = ${f(r.K)} J`]]; } },
  whirl: { text: `前面几个时刻,每次相隔四分之一圈:在每个时刻,张力(指向钉子)与速度(沿圆周方向)都成 90° 角。在任意一小步中,位移沿 <b>v</b> 方向,所以 T·Δx·cos 90° = 0。重力和桌面的支持力都沿竖直方向,同样不做功。`,
    facts: () => [["拉力 T", `${f(M.WHIRL.T)} N`], ["T 与 v 的夹角", '90°'], ["T 做的功", "0 J"], ['speed', `${f(M.WHIRL.v)} m/s,保持不变`], ['K', `${f(M.WHIRL.K)} J,保持不变`]] },
  car: { text: `重力和支持力都沿竖直方向,与运动方向成 90° 角,所以不做功,可以不考虑。沿 Δx 方向的力只有路面的推力,它也就是合力(红色)。它做的功 F·Δx 就是动能的全部变化量。`,
    facts: s => { const r = M.car(s.car.t); return [["F(路面,向前)", `${f(M.CAR.F / 1000)} kN`], ["Δx", `${f(r.x)} m`], ["W_net = F Δx", `${f(r.Wnet / 1000)} kJ`], ['v', `${f(r.v)} m/s`], ["K = ½mv²", `${f(r.K / 1000)} kJ`]]; } },
  drop: { text: `把零点上移到 ${f(M.DROP.ref2, 1)} m,则每个 U<sub>g</sub> 值都减小 mg × ${f(M.DROP.ref2, 1)} = ${f(M.DROP.m * M.G * M.DROP.ref2)} J。在新零点以下,U<sub>g</sub> 为负。但下落过程中 U<sub>g</sub> 的<i>变化量</i>不变,所以你预测的速度也不变。选哪个零点计算最方便,就选哪个。`,
    facts: s => { const r = M.drop(s.drop.t), m = M.DROP.m * M.G; return [['height', `${f(r.y)} m`], ["U_g,地面处为零", `${f(r.U)} J`], [`U_g,零点在 ${f(M.DROP.ref2, 1)} m`, `${f(m * (r.y - M.DROP.ref2))} J`], ["释放后的 ΔU_g", `两种情况下都是 ${f(r.U - M.DROP.E)} J`], ['K', `${f(r.K)} J`]]; } },
  spring: { text: `灰色箭头是压缩量 Δx,从弹簧的原长开始测量。弹簧力 F<sub>s</sub> = −kΔx 指向相反方向。随着物块减速,它的 K 条变空,U<sub>s</sub> 条增长;压缩到最大时,能量全部是 U<sub>s</sub>。总量始终不变。`,
    facts: s => { const r = M.spring(s.spring.t); return [["压缩量 Δx", `${f(r.x, 3)} m`], ["F_s = −kΔx", `${f(r.F)} N`], ["U_s = ½kΔx²", `${f(r.U)} J`], ["K = ½mv²", `${f(r.K)} J`], ["K + U_s", `${f(r.K + r.U)} J`]]; } },
  push: { text: `F(x) 曲线下的面积被拆成 ${6} 个窄条。每个窄条的面积是 F(x<sub>i</sub>)·Δx,即在推力几乎不变的一小步内所做的功。它们的总和 ${f(M.pushStrips(6))} J 已经接近积分值 ${f(M.PUSH.W)} J;把窄条分得更细,差距就会缩小。地面水平且光滑,所以重力和支持力不做功,这块面积全部转化为动能。`,
    facts: s => { const r = M.push(s.push.t); return [['x', `${f(r.x)} m`], ['F(x)', `${f(r.F)} N`], ["到目前为止 W = ∫F dx", `${f(r.W)} J`], ["K = ½mv²", `${f(r.K)} J`], ["6 个小条之和,整个推动过程", `${f(M.pushStrips(6))} J`], ["∫₀ᴸ F dx", `${f(M.PUSH.W)} J`]]; } },
  bead: { text: `虚线是金属丝的切线。重力分解为沿丝方向的分力 mg sin θ,和垂直于丝方向的分力,后者由丝的支持力抵消。由于 U = mgh,且沿丝方向 dh/dx = sin θ,沿丝方向的分力恰好等于 −dU/dx。在谷底和峰顶,切线是水平的:没有力,处于平衡。`,
    facts: s => { const r = M.bead(s.bead.t); return [["沿导线的位置 x", `${f(r.x)} m`], ["U = mgh", `${f(r.U)} J`], ["dU/dx(斜率)", `${f(r.slope)} J/m`], ["F = −dU/dx", `${f(r.F)} N`], ["K + U", `${f(r.K + r.U, 3)} J`]]; } },
  bond: { text: `这个键用 Lennard-Jones 模型描述,U = ε[(r<sub>0</sub>/r)¹² − 2(r<sub>0</sub>/r)⁶],r<sub>0</sub> = ${f(M.BOND.r0 * 1e9)} nm;重原子几乎不动。虚影标出转折点,在那里 U = E,原子停止。蓝色虚线抛物线是 ½k(r − r<sub>0</sub>)²,其中 k = U″(r<sub>0</sub>) = ${f(M.BOND.k, 0)} N/m:它与势阱底部吻合,所以小振动是简谐运动,ω² = U″/m。在更高处,真实的势阱是不对称的,内侧陡、外侧缓,所以这次摆动更慢,在拉伸状态停留的时间更长。`,
    facts: s => { const r = M.bond(s.bond.t); return [['r', `${f(r.r * 1e9, 4)} nm`], ['U', `${f(r.U / M.EV, 3)} eV`], ["K = E − U", `${f(r.K / M.EV, 3)} eV`], ["F = −dU/dr", `${f(r.F * 1e9)} nN`], ["k = U″(r₀)", `${f(M.BOND.k, 0)} N/m`], ["T 很小 / 这次摆动", `${f(2 * Math.PI / M.BOND.w * 1e15)} / ${f(M.BOND.period * 1e15)} fs`]]; } },
  pendulum: { text: `重力分解为沿轨迹方向的 mg sin θ 和沿绳方向的 mg cos θ。只有 mg sin θ 做功:上升时它使摆球减速,下降时使摆球加速。张力和 mg cos θ 垂直于运动方向,不做功,所以 K + U<sub>g</sub> 保持不变。`,
    facts: s => { const r = M.pendulum(s.pendulum.t); return [["角度 θ", `${f(r.th * 180 / Math.PI, 1)}°`], ["mg sin θ(沿轨迹方向)", `${f(r.Ftan)} N`], ["拉力 T", `${f(r.T)} N,不做功`], ['K', `${f(r.K)} J`], ['U_g', `${f(r.U)} J`], ["K + U_g", `${f(r.K + r.U)} J`]]; } },
  slide: { text: `重力和支持力不做功,可以不考虑。摩擦力是沿运动方向的唯一的力,且方向向后:θ = 180°,所以它做的功是 −f·Δx。这个负功恰好等于损失的动能,这部分能量以热的形式出现在物块和地面中。`,
    facts: s => { const r = M.slide(s.slide.t); return [["摩擦力 f = μk mg", `${f(M.SLIDE.f)} N`], ["Δx", `${f(r.x)} m`], ["W_f = −f Δx", `${f(r.Wf)} J`], ['K', `${f(r.K)} J`], ["热能", `${f(r.Eth)} J`], ["K + 热能", `${f(r.K + r.Eth)} J`]]; } },
  lift: { text: `灰色箭头是每个货箱上升的高度 Δy。匀速时绳的拉力等于重力,所以每根绳做的功是 W = mgΔy。高度相同,功就相同;较快的货箱用时只有一半,所以它的绳输出的功率是两倍。`,
    facts: s => { const a = M.lift(s.lift.t, M.LIFT.vFast), b = M.lift(s.lift.t, M.LIFT.vSlow); return [["T = mg", `${f(M.LIFT.W, 1)} N`], ["快:到目前为止做的功", `${f(a.W, 0)} J,P ${f(a.P, 0)} W`], ["慢:到目前为止做的功", `${f(b.W, 0)} J,P ${f(b.P, 0)} W`], ["P = Fv(快)", `${f(M.LIFT.W, 0)} × ${f(M.LIFT.vFast, 1)} = ${f(M.LIFT.Pfast, 0)} W`]]; } },
};
