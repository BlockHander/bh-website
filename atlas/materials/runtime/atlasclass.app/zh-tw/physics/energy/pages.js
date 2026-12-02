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
const barChart = (key, items, Emax) => `<svg class="chart" viewBox="0 0 ${W} ${H + 10}" role="img" aria-label="能量長條圖,即時更新">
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
    kicker: "第 4 章", title: "功", sub: "力作用一段距離",
    body: `
      <p class="lede"><b>功</b>是力把能量傳入或傳出物體。只有在力作用的同時物體發生位移,力才會做功。</p>
      <div class="eq">${tex(String.raw`W = |F|\,|\Delta x| \cos\theta`)}</div>
      <p>θ 是力與位移之間的夾角。功的單位是焦耳:1 J 就是 1 N 的力作用 1 m。</p>
      <p>繩子以 ${f(M.PULL.F, 0)} N、${M.PULL.deg}° 的角度拉著這個 ${f(M.PULL.m, 1)} kg 的箱子,在無摩擦的地板上移動。只有 <i>F</i> cos θ = ${f(M.PULL.Fx, 1)} N 沿著運動方向。<i>F</i> sin θ = ${f(M.PULL.Fy, 1)} N 垂直於運動方向,不做功。在 ${f(P0.x)} m 的位移中,繩子做功 ${f(P0.W, 1)} J,比水平拉動的 ${f(M.PULL.F * P0.x, 1)} J 少。</p>
      <div class="charts">${chart({ ...R.pull, xlabel: "位移 Δx (m)", ylabel: "繩子所做的功 (J)", cursors: [['pull']], label: "功與位移的關係",
        series: [{ cls: 'trend', pts: [[0, 0], [3.2, M.PULL.F * 3.2]], tag: [1.7, M.PULL.F * 1.7 + 3, "θ = 0°"] }, { pts: [[0, 0], [3.2, M.PULL.Fx * 3.2]], tag: [2.45, M.PULL.Fx * 2.45 - 13, "θ = 30°"] }] })}</div>
      <p class="hintline">點選箱子可分解拉力。箭頭:每牛頓 ${SC.pull.F * 100} cm。</p>`,
    cam: { target: [ST.pull + 0.75, 0.6, 0], az: -20, el: 12, dist: 17 }, lit: 'pull', scene: 'pull', look: {},
    fig: "以 30° 拉動",
  },
  {
    kicker: '4.1', title: "正功與負功", sub: "與運動同向或反向",
    body: `
      <p class="lede">力沿著運動方向(θ &lt; 90°)做<b>正功</b>:物體的動能增加。力與運動方向相反(θ &gt; 90°)做<b>負功</b>:物體的動能減少。</p>
      <p>一個 ${f(M.TOSS.m)} kg 的球以 ${f(M.TOSS.v0, 1)} m/s 向上拋出:上升時,重力與運動方向相反(θ = 180°),到最高點球停住時,重力做功 ${f(-M.TOSS.m * M.G * M.TOSS.h, 1)} J。下落時(θ = 0°),重力把 ${f(M.TOSS.m * M.G * M.TOSS.h, 1)} J 還給球。長條相加:<i>K</i><sub>0</sub> + <i>W</i><sub>g</sub> = <i>K</i>。</p>
      <div class="charts">${chart({ ...R.toss, zero: true, xlabel: "時間 (s)", ylabel: "能量 (J)", cursors: [['tossK', BLUE], ['tossW']], label: "動能與重力作功對時間的關係",
        series: [{ color: BLUE, pts: samples(40, 0, M.TOSS.run, t => M.toss(t).K), tag: [0.02, 7.2, 'K'] }, { pts: samples(40, 0, M.TOSS.run, t => M.toss(t).Wg), tag: [0.5, -9.6, "重力所做的功"] }] })}</div>
      <p class="hintline">箭頭:<b>v</b> 每 m/s ${SC.toss.v * 100} cm,<i>F</i><sub>g</sub> ${SC.toss.F * 100} cm/N。長條:${SC.toss.E * 100} cm/J。</p>`,
    cam: { target: [ST.toss + 0.8, 1.25, 0], az: -16, el: 7, dist: 12 }, lit: 'toss', scene: 'toss', look: {},
    fig: "向上逆著重力,向下順著重力",
  },
  {
    kicker: '4.2', title: "不做功的力", sub: "與運動方向垂直",
    body: `
      <p class="lede">與位移成 90° 的力不做功,因為 cos 90° = 0。它能改變運動方向,但不能改變速率。</p>
      <p>一個 ${f(M.WHIRL.m)} kg 的球繫在 ${f(M.WHIRL.r, 1)} m 長的繩上,以 ${f(M.WHIRL.v, 1)} m/s 在光滑桌面上繞圈。繩子以 <i>T</i> = ${f(M.WHIRL.T, 1)} N 把球拉向圓心,方向始終與速度垂直。球的動能保持 ${f(M.WHIRL.K)} J。</p>
      <p>圓形軌道上的衛星也是一樣:重力指向行星,與速度垂直,所以重力對衛星不做功。水平地面上的正向力也是如此。</p>
      <div class="charts">${chart({ x0: 0, x1: 180, y0: -10, y1: 10, zero: true, xlabel: "夾角 θ (°)", ylabel: "10 N 的力在 1 m 內所做的功 (J)", label: "功與角度的關係",
        series: [{ pts: samples(60, 0, 180, d => M.work(10, 1, d)) }, { cls: 'trend', pts: [], tag: [20, 2.5, 'positive'] }, { cls: 'trend', pts: [], tag: [120, -8, 'negative'] }], marks: [[90, 0, "在 90° 時為零", 8, -8]] })}</div>
      <p class="hintline">點選球可查看先前的時刻。<b>v</b>:每 m/s ${SC.whirl.v * 100} cm;<i>T</i>:${SC.whirl.F * 100} cm/N。</p>`,
    cam: { target: [ST.whirl, 0.1, 0], az: -14, el: 36, dist: 8.8 }, lit: 'whirl', scene: 'whirl', look: {},
    fig: "與速度垂直的張力",
  },
  {
    kicker: '4.3', title: "動能", sub: "功能定理",
    body: `
      <p class="lede"><b>動能</b>是運動所具有的能量,${tex.inline(String.raw`K = \tfrac12 mv^2`)}。它是純量,單位是焦耳,永遠不會是負值。</p>
      <p><b>功能定理</b>:合力作功等於動能的變化量。</p>
      <div class="eq">${tex(String.raw`W_\text{net} = \Delta K = \tfrac12 mv_f^2 - \tfrac12 mv_0^2`)}</div>
      <p>路面以 ${f(M.CAR.F / 1000, 1)} kN 的力把這輛 ${M.CAR.m} kg 的汽車向前推(忽略阻力)。行駛 ${f(M.car(M.CAR.run).x)} m 後,做功 ${f(M.car(M.CAR.run).Wnet / 1000)} kJ,汽車的速率為 ${f(M.car(M.CAR.run).v, 1)} m/s:${tex.inline(String.raw`\tfrac12 \times ${M.CAR.m} \times ${f(M.car(M.CAR.run).v, 1)}^2 = ${f(M.car(M.CAR.run).K / 1000)}\ \text{kJ}`)}。兩個長條一起增長。</p>
      <div class="charts">${chart({ ...R.car, xlabel: "距離 (m)", ylabel: "K = W_net (kJ)", cursors: [['car', BLUE]], label: "動能與距離的關係",
        series: [{ color: BLUE, pts: [[0, 0], [8, M.CAR.F * 8 / 1000]], tag: [3.2, M.CAR.F * 3.2 / 1000 + 3, "斜率 = F = 3.0 kN"] }] })}</div>
      <p class="hintline">點選汽車:重力與正向力不做功。箭頭:每 kN 25 cm。長條:每 kJ 7.5 cm。</p>`,
    cam: { target: [ST.car + 4.6, 1.0, 0], az: -16, el: 12, dist: 36 }, lit: 'car', scene: 'car', look: {},
    fig: "輸入淨功,輸出動能",
  },
  {
    kicker: '4.4', title: "重力位能", sub: "高度的能量",
    body: `
      <p class="lede"><b>位能</b>是儲存起來的能量,取決於位置。在地球表面附近,</p>
      <div class="eq">${tex(String.raw`U_g = mg\Delta y`)}</div>
      <p>其中 Δ<i>y</i> 是從你選定 <i>U</i><sub>g</sub> = 0 的位置量起。它等於把物體抬到該處、抵抗重力所需的最小功。</p>
      <p>這個 ${f(M.DROP.m)} kg 的球從 ${f(M.DROP.h, 1)} m 高處落下:<i>U</i><sub>g</sub> = ${f(M.DROP.E, 1)} J,<i>K</i> = 0。下落時 <i>U</i><sub>g</sub> 轉為 <i>K</i>;著地前 <i>K</i> = ${f(M.DROP.E, 1)} J,所以 <i>v</i> = ${f(Math.sqrt(2 * M.G * M.DROP.h))} m/s。從某高度落下時,<i>U</i><sub>g0</sub> = <i>K</i><sub>f</sub>。</p>
      <div class="charts">${chart({ ...R.drop, xlabel: "離地高度 (m)", ylabel: "能量 (J)", cursors: [['dropU', AMBER], ['dropK', BLUE]], label: "位能與動能對高度的關係",
        series: [{ cls: 'trend', pts: [[0, M.DROP.E], [3, M.DROP.E]], tag: [1.25, M.DROP.E - 1, 'E'] }, { color: AMBER, pts: [[0, 0], [3, M.DROP.E]], tag: [2.2, 8.5, "U<tspan dy=\"3\" font-size=\"8\">g</tspan>"] }, { color: BLUE, pts: [[0, M.DROP.E], [3, 0]], tag: [0.35, 10.0, 'K'] }] })}</div>
      <p class="hintline">點選球可移動零點。長條:每焦耳 ${SC.drop.E * 100} cm。</p>`,
    cam: { target: [ST.drop + 0.7, 1.5, 0], az: -14, el: 6, dist: 14 }, lit: 'drop', scene: 'drop', look: {},
    fig: "高度變成速率",
  },
  {
    kicker: '4.5', title: "彈力位能", sub: "虎克定律",
    body: `
      <p class="lede">彈簧會把物體推回自然長度,壓縮或拉伸得越多,推力越大。</p>
      <table class="data eqs"><tr><td>${tex.inline(String.raw`F_s = -k\Delta x`)}</td><td>與 Δx 方向相反;<i>k</i> 的單位為 N/m</td></tr><tr><td>${tex.inline(String.raw`U_s = \tfrac12 k\Delta x^2`)}</td><td>儲存的能量</td></tr></table>
      <p><i>k</i> = ${M.SPRING.k} N/m 時,${f(M.SPRING.m, 1)} kg 的木塊(<i>K</i> = ${f(M.SPRING.E, 1)} J)在 Δ<i>x</i> = ${f(XS)} m 處停下:全部 ${f(M.SPRING.E, 1)} J 先被儲存,再還給木塊。功是<b>力–位移圖下的面積</b>;<i>kx</i> 下的面積是三角形,${tex.inline(String.raw`\tfrac12 \cdot \Delta x \cdot k\Delta x`)}。</p>
      <div class="charts">${chart({ ...R.spring, xlabel: "壓縮量 Δx (m)", ylabel: "彈力 (N)", cursors: [['spring']], label: "彈力對壓縮量的關係,陰影面積等於儲存的能量",
        under: `<path data-area="spring" style="fill:${BAR_COLORS.U};opacity:.45" d=""/>`, series: [{ pts: [[0, 0], [0.5, M.SPRING.k * 0.5]] }] })}</div>
      <p class="live" id="springlive"></p>
      <p class="hintline">無摩擦。箭頭:${SC.spring.F * 100} cm/N。長條:${SC.spring.E * 100} cm/J。</p>`,
    cam: { target: [ST.spring - 0.05, 0.6, 0], az: -14, el: 20, dist: 14 }, lit: 'spring', scene: 'spring', look: {},
    fig: "壓縮彈簧",
  },
  {
    kicker: "4.6 · AP Physics C", title: "變力所做的功", sub: "F(x) 曲線下的面積",
    body: `
      <p class="lede">當力沿途改變時,把路徑切成許多細條,每條加上 <i>F</i>Δ<i>x</i>,再讓細條越切越窄。總和就成為 <b>F(x) 圖下的面積</b>:</p>
      <div class="eq">${tex(String.raw`W = \lim \sum F(x_i)\,\Delta x = \int F(x)\,dx`)}</div>
      <p>一個 ${f(M.PUSH.m, 1)} kg 的木箱在光滑地板上受到 ${tex.inline(String.raw`F = F_0\left(1 - \frac{x}{L}\right)\left(1 + \frac{2x}{L}\right)`)},${M.PUSH.F0} N 的力,在 <i>L</i> = ${f(M.PUSH.L, 1)} m 處逐漸減為 0。積分得 ${tex.inline(String.raw`W = \tfrac56 F_0 L = ${f(M.PUSH.W, 1)}\ \text{J}`)},全部變成動能。</p>
      <div class="charts">${chart({ ...R.push, xlabel: "位置 x (m)", ylabel: "推力 F(x) (N)", cursors: [['push']], label: "推力對位置的關係,陰影為到木箱為止的面積,並以輪廓標出六個細條",
        under: `<path data-area="push" style="fill:${COLOR.mid};opacity:.35" d=""/>` + Array.from({ length: 6 }, (_, i) => { const dx = M.PUSH.L / 6, x = i * dx, F = M.pushF(x + dx / 2), X = v => CH.sx(v, R.push.x0, R.push.x1), Y = v => CH.sy(v, R.push.y0, R.push.y1, R.push.h); return `<rect class="trend" x="${X(x)}" y="${Y(F)}" width="${X(dx) - X(0)}" height="${Y(0) - Y(F)}"/>`; }).join(''),
        series: [{ pts: [...samples(60, 0, M.PUSH.L, M.pushF), [R.push.x1, 0]] }] })}</div>
      <p class="hintline">6 條(虛線)${f(M.pushStrips(6))} J;64 條 ${f(M.pushStrips(64), 3)} J。${SC.push.F * 100} cm/N。</p>`,
    cam: { target: [ST.push + 0.1, 0.8, 0], az: -12, el: 9, dist: 14.5 }, lit: 'push', scene: 'push', look: {},
    fig: "功就是 F(x) 曲線下的面積",
  },
  {
    kicker: '4.7', title: "能量守恆", sub: "力學能維持不變",
    body: `
      <p class="lede">力學能 <i>E</i> = <i>K</i> + <i>U</i><sub>g</sub> + <i>U</i><sub>s</sub>,在沒有摩擦或阻力時保持不變。</p>
      <div class="eq">${tex(String.raw`U_{g0} + U_{s0} + K_0 = U_{gf} + U_{sf} + K_f`)}</div>
      <p>一個 ${f(M.PEND.m, 1)} kg 的擺錘繫在 ${f(M.PEND.L, 1)} m 長的繩上,從 ${M.PEND.deg0}° 處釋放。在兩端,能量全是 <i>U</i><sub>g</sub>,為 ${f(M.PEND.E)} J。在最低點,能量全是 <i>K</i>,速率為 ${f(Math.sqrt(2 * M.PEND.E / M.PEND.m))} m/s。繩子的拉力與運動垂直,不做功。小技巧:先找出為零的項(兩端 <i>v</i> = 0,最低點 Δ<i>y</i> = 0)。</p>
            <div class="charts">${barChart('pend', [['K', 'K', BAR_COLORS.K], ['U', "U<tspan dy=\"3\" font-size=\"8\">g</tspan>", BAR_COLORS.U], ['E', 'E', BAR_COLORS.E]], M.PEND.E)}</div>
      <p class="hintline">點選擺錘可分解它的重力。箭頭:${SC.pendulum.F * 100} cm/N。長條:${SC.pendulum.E * 100} cm/J。</p>`,
    cam: { target: [ST.pendulum + 0.7, 1.8, 0], az: -10, el: 6, dist: 14 }, lit: 'pendulum', scene: 'pendulum', look: {},
    fig: "K 與 U 互相轉換",
  },
  {
    kicker: "4.8 · AP Physics C", title: "由位能求力", sub: "U 的斜率取負值",
    body: `
      <p class="lede">因為 ${tex.inline(String.raw`dW = F\,dx = -dU`)},保守力等於 <i>U</i>(<i>x</i>) 的<b>斜率取負</b>:它指向下坡,在 <i>U</i> 平坦處為零。</p>
      <div class="eq">${tex(String.raw`F_x = -\frac{dU}{dx}`)}</div>
      <p>一顆 ${f(M.BEAD.m)} kg 的珠子套在光滑鐵絲上,<i>x</i> 沿鐵絲量取:<i>U</i> = <i>mgh</i>(<i>x</i>)。</p>
      <div class="charts">${chart({ ...R.beadU, xlabel: "沿導線的位置 x (m)", ylabel: "U (J) 及其切線", cursors: [['beadU']], label: "沿鐵絲的位能,並標出珠子處的切線",
        under: `<line data-tangent="bead" class="curve" style="stroke:${COLOR.red};stroke-width:1.3"/>`,
        series: [{ cls: 'trend', pts: [[0, M.BEAD.E], [R.beadU.x1, M.BEAD.E]], tag: [5.3, M.BEAD.E - 0.55, 'E'] }, { pts: samples(120, 0, M.BEAD.len, M.beadU) }] })}
        ${chart({ ...R.beadF, zero: true, xlabel: "沿導線的位置 x (m)", ylabel: "F = −dU/dx (N)", cursors: [['beadF']], label: "沿導線方向的力",
        series: [{ pts: samples(120, 0, M.BEAD.len, M.beadF) }], marks: [[M.BEAD.stable, 0, 'stable', -16, 14], [M.BEAD.unstable, 0, 'unstable', 6, -6]] })}</div>
      <p class="hintline">點選珠子可顯示切線。${SC.bead.F * 100} cm/N。</p>`,
    cam: { target: [ST.bead - 0.1, 0.85, 0], az: -10, el: 8, dist: 14.5 }, lit: 'bead', scene: 'bead', look: {},
    fig: "U 圖上的下坡方向",
  },
  {
    kicker: "4.9 · AP Physics C", title: "能量圖", sub: "轉折點與平衡",
    body: `
      <p class="lede">在總能量 <i>E</i> 處畫一條線:<i>U</i>(<i>x</i>) 上方的空隙就是 <i>K</i>。粒子在<b>轉折點</b>折返,也就是 <i>U</i> = <i>E</i> 的位置。</p>
      <table class="data eqs"><tr><td>穩定</td><td>U 最小,${tex.inline(String.raw`U'' > 0`)}:F 把粒子推回</td></tr><tr><td>不穩定</td><td>U 最大,${tex.inline(String.raw`U'' < 0`)}:F 把粒子推離(山丘)</td></tr><tr><td>中性</td><td>U 平坦:無力(鐵絲的右端)</td></tr></table>
      <p>一個輕原子與一個重原子鍵結,<i>E</i> = ${f(M.BOND.E / M.EV, 1)} eV。在底部附近,位能井的作用像彈簧,<i>k</i> = <i>U</i>″:</p>
      <div class="eq">${tex(String.raw`\omega^2 = \frac{U''(x_0)}{m} \;\rightarrow\; T = ${f(2 * Math.PI / M.BOND.w * 1e15, 1)}\ \text{fs}`)}</div>
      <div class="charts">${chart({ ...R.bondU, xlabel: "間距 r (nm)", ylabel: "U (eV)", cursors: [['bondU']], zero: true, label: "鍵結位能,並標出總能量線與轉折點",
        series: [{ cls: 'trend', pts: [[R.bondU.x0, M.BOND.E / M.EV], [R.bondU.x1, M.BOND.E / M.EV]], tag: [0.315, M.BOND.E / M.EV + 0.06, 'E'] }, { pts: samples(120, 0.1355, R.bondU.x1, r => M.bondU(r * 1e-9) / M.EV) }],
        marks: [[M.BOND.r1 * 1e9, M.BOND.E / M.EV, 'turn', -32, 4], [M.BOND.r2 * 1e9, M.BOND.E / M.EV, 'turn', 6, 14]] })}</div>
      <p class="hintline">繪製比例 0.1 nm = 1 m,<i>F</i> ${SC.bond.F * 100} cm/nN,慢了 ${(() => { const [a, e] = (1 / (M.SLOW * M.BOND.tscale)).toExponential(1).split('e+'); return `${a}×10<sup>${e}</sup>`; })()} 倍。</p>`,
    cam: { target: [ST.bond - 0.45, 1.25, 0], az: -10, el: 6, dist: 12.5 }, lit: 'bond', scene: 'bond', look: {},
    fig: "位能井中的粒子",
  },
  {
    kicker: '4.10', title: "能量不守恆時", sub: "摩擦力把能量轉成熱",
    body: `
      <p class="lede">摩擦力與阻力是<b>阻力型</b>的力。它們的方向與運動方向相反,所以做的功一定為負。它們帶走的力學能會變成熱能。</p>
      <div class="eq">${tex(String.raw`E_\text{mech,i} = E_\text{mech,f} + |W_\text{resistive}|`)}</div>
      <p>${f(M.SLIDE.m, 1)} kg 的木塊以 ${f(M.SLIDE.v0, 1)} m/s 滑上粗糙地面。動摩擦係數 μ<sub>k</sub> = ${f(M.SLIDE.mu)},摩擦力為 <i>f</i> = μ<sub>k</sub><i>mg</i> = ${f(M.SLIDE.f)} N。木塊滑行 ${f(M.SLIDE.d)} m 後停下:|<i>W</i><sub>f</sub>| = <i>f</i>·<i>d</i> = ${f(M.SLIDE.E, 1)} J,正好是它全部的 <i>K</i>。<i>E</i><sub>mech</sub> 降為零;但包括熱在內的總能量始終不變。</p>
      <div class="charts">${chart({ ...R.slide, xlabel: "滑動距離 (m)", ylabel: "能量 (J)", cursors: [['slideK', BLUE], ['slideT', GREY]], label: "動能與熱能對距離的關係",
        series: [{ cls: 'trend', pts: [[0, M.SLIDE.E], [M.SLIDE.d, M.SLIDE.E]], tag: [0.85, M.SLIDE.E - 0.2, 'total'] }, { color: BLUE, pts: [[0, M.SLIDE.E], [M.SLIDE.d, 0]], tag: [0.2, 11.5, 'K'] }, { color: GREY, pts: [[0, 0], [M.SLIDE.d, M.SLIDE.E]], tag: [1.45, 8.0, 'thermal'] }] })}</div>
      <p class="hintline">點擊木塊。箭頭:每 N ${SC.slide.F * 100} cm。長條:每 J ${SC.slide.E * 100} cm。</p>`,
    cam: { target: [ST.slide + 0.3, 0.55, 0], az: -16, el: 12, dist: 14 }, lit: 'slide', scene: 'slide', look: {},
    fig: "動能變成熱",
  },
  {
    kicker: '4.11', title: "功率", sub: "做功的快慢",
    body: `
      <p class="lede"><b>功率</b>是做功的快慢,也就是能量從一種形式轉換成另一種形式的速率。單位是瓦特:1 W = 1 J/s,1 馬力 = ${M.HP} W。</p>
      <div class="eq">${tex(String.raw`P = \frac{W}{t} = \frac{F\Delta x}{t} = Fv`)}</div>
      <p>兩個 ${M.LIFT.m} kg 的木箱都以等速上升 ${f(M.LIFT.h, 1)} m,所以每條繩的拉力為 <i>T</i> = <i>mg</i> = ${f(M.LIFT.W, 0)} N,做功 ${f(M.LIFT.work, 0)} J。快的那個用了 ${f(M.LIFT.tFast, 1)} s:${f(M.LIFT.Pfast, 0)} W。慢的那個用了 ${f(M.LIFT.tSlow, 1)} s:${f(M.LIFT.Pslow, 0)} W。功相同,功率差兩倍。已知速率與時間時,用 ${tex.inline(String.raw`P = \frac{\Delta E}{t}`)} 通常最快。</p>
            <div class="charts">${chart({ ...R.lift, xlabel: "時間 (s)", ylabel: "所做的功 (J)", cursors: [['liftF'], ['liftS']], label: "功與時間的關係,快與慢",
        series: [{ pts: [[0, 0], [M.LIFT.tFast, M.LIFT.work], [4.2, M.LIFT.work]], tag: [0.25, 160, "快:斜率 98 W"] }, { cls: 'trend', pts: [[0, 0], [M.LIFT.tSlow, M.LIFT.work]], tag: [2.45, 95, "慢:49 W"] }] })}</div>
      <p class="hintline">忽略短暫的啟動與停止。箭頭:每牛頓 ${SC.lift.F * 100} cm。</p>`,
    cam: { target: [ST.lift, 1.7, 0], az: -12, el: 6, dist: 14 }, lit: 'lift', scene: 'lift', look: {},
    fig: "功相同,時間減半",
  },
];

// ---------- click a scene: what it breaks into ----------
export const PLATES = {
  pull: { text: `拉力分成兩個分量(灰色)。<i>F</i> cos θ 沿著位移方向,做了所有的功。<i>F</i> sin θ 垂直向上,與運動成 90°,不做功:它只是讓地板向上的推力變小。繩子做的功等於箱子的動能,因為沒有其他力做功。`,
    facts: s => { const r = M.pull(s.pull.t); return [["F cos θ(沿 Δx 方向)", `${f(M.PULL.Fx)} N`], ["F sin θ(垂直方向)", `${f(M.PULL.Fy)} N,不做功`], ["Δx", `${f(r.x)} m`], ["W = F Δx cos θ", `${f(r.W)} J`], ["K = ½mv²", `${f(r.K)} J`]]; } },
  toss: { text: `注意重力與速度之間的夾角。上升時兩者方向相反(180°):重力做負功,K 長條縮短。下降時兩者方向相同(0°):做正功,K 又增大。每一瞬間都有 K = K<sub>0</sub> + W<sub>g</sub>。`,
    facts: s => { const r = M.toss(s.toss.t); return [['height', `${f(r.y)} m`], ['velocity', `${f(r.v)} m/s`], ["至目前為止重力所做的功 W", `${f(r.Wg)} J`], ["K = K₀ + W_g", `${f(M.toss(0).K)} + (${f(r.Wg)}) = ${f(r.K)} J`]]; } },
  whirl: { text: `較早的幾個時刻,每隔四分之一圈:在每一刻,張力(指向支點)與速度(沿圓周方向)夾 90°。在任何微小的步驟中,位移都沿著 <b>v</b> 的方向,所以 T·Δx·cos 90° = 0。重力與桌面的支撐力是鉛直的,同樣不做功。`,
    facts: () => [["張力 T", `${f(M.WHIRL.T)} N`], ["T 與 v 的夾角", '90°'], ["T 所做的功", "0 J"], ['speed', `${f(M.WHIRL.v)} m/s,定值`], ['K', `${f(M.WHIRL.K)} J,定值`]] },
  car: { text: `重力與正向力是鉛直的,與運動方向夾 90°,所以不做功,先不考慮。沿 Δx 方向的力只有路面的推力,它也是合力(紅色)。它所做的功 F·Δx,就是動能的全部變化量。`,
    facts: s => { const r = M.car(s.car.t); return [["F(路面,向前)", `${f(M.CAR.F / 1000)} kN`], ["Δx", `${f(r.x)} m`], ["W_net = F Δx", `${f(r.Wnet / 1000)} kJ`], ['v', `${f(r.v)} m/s`], ["K = ½mv²", `${f(r.K / 1000)} kJ`]]; } },
  drop: { text: `把零點上移到 ${f(M.DROP.ref2, 1)} m,每個 U<sub>g</sub> 的值都減少 mg × ${f(M.DROP.ref2, 1)} = ${f(M.DROP.m * M.G * M.DROP.ref2)} J。在新零點以下,U<sub>g</sub> 為負。但下落過程中 U<sub>g</sub> 的<i>變化量</i>相同,所以你預測的速率也相同。選哪個零點算起來最方便就用哪個。`,
    facts: s => { const r = M.drop(s.drop.t), m = M.DROP.m * M.G; return [['height', `${f(r.y)} m`], ["U_g,地面為零", `${f(r.U)} J`], [`U_g,零點在 ${f(M.DROP.ref2, 1)} m`, `${f(m * (r.y - M.DROP.ref2))} J`], ["釋放後的 ΔU_g", `兩種取法都是 ${f(r.U - M.DROP.E)} J`], ['K', `${f(r.K)} J`]]; } },
  spring: { text: `灰色箭頭是壓縮量 Δx,從彈簧的自然長度量起。彈力 F<sub>s</sub> = −kΔx 指向相反方向。物塊減速時,它的 K 長條逐漸移入 U<sub>s</sub> 長條;完全壓縮時,能量全部是 U<sub>s</sub>。總量始終不變。`,
    facts: s => { const r = M.spring(s.spring.t); return [["壓縮量 Δx", `${f(r.x, 3)} m`], ["F_s = −kΔx", `${f(r.F)} N`], ["U_s = ½kΔx²", `${f(r.U)} J`], ["K = ½mv²", `${f(r.K)} J`], ["K + U_s", `${f(r.K + r.U)} J`]]; } },
  push: { text: `F(x) 底下的面積被分成 ${6} 個長條。每一條是 F(x<sub>i</sub>)·Δx,即推力幾乎不變的一小段上所做的功。它們的總和 ${f(M.pushStrips(6))} J 已接近積分值 ${f(M.PUSH.W)} J;長條切得更細,差距會更小。地面水平且光滑,所以重力與正向力不做功,這塊面積全部轉為動能。`,
    facts: s => { const r = M.push(s.push.t); return [['x', `${f(r.x)} m`], ['F(x)', `${f(r.F)} N`], ["至目前為止 W = ∫F dx", `${f(r.W)} J`], ["K = ½mv²", `${f(r.K)} J`], ["6 個長條的總和,整段推力", `${f(M.pushStrips(6))} J`], ["∫₀ᴸ F dx", `${f(M.PUSH.W)} J`]]; } },
  bead: { text: `虛線是導線的切線。重力分成沿導線方向的分量 mg sin θ,以及垂直於導線的分量,後者由導線的支撐力抵消。因為 U = mgh,且沿導線 dh/dx = sin θ,所以沿導線的分量正好是 −dU/dx。在谷底與丘頂,切線是水平的:沒有力,處於平衡。`,
    facts: s => { const r = M.bead(s.bead.t); return [["沿導線的位置 x", `${f(r.x)} m`], ["U = mgh", `${f(r.U)} J`], ["dU/dx(斜率)", `${f(r.slope)} J/m`], ["F = −dU/dx", `${f(r.F)} N`], ["K + U", `${f(r.K + r.U, 3)} J`]]; } },
  bond: { text: `這個鍵結採用 Lennard-Jones 模型,U = ε[(r<sub>0</sub>/r)¹² − 2(r<sub>0</sub>/r)⁶],r<sub>0</sub> = ${f(M.BOND.r0 * 1e9)} nm;重的原子幾乎不動。虛影標示轉折點,也就是 U = E、原子停住之處。藍色虛線拋物線是 ½k(r − r<sub>0</sub>)²,其中 k = U″(r<sub>0</sub>) = ${f(M.BOND.k, 0)} N/m:它與位能井底部吻合,所以小幅振動是簡諧運動,ω² = U″/m。再往上,真實的位能井並不對稱,內側陡、外側緩,所以這樣的擺動較慢,且在伸長的一側停留較久。`,
    facts: s => { const r = M.bond(s.bond.t); return [['r', `${f(r.r * 1e9, 4)} nm`], ['U', `${f(r.U / M.EV, 3)} eV`], ["K = E − U", `${f(r.K / M.EV, 3)} eV`], ["F = −dU/dr", `${f(r.F * 1e9)} nN`], ["k = U″(r₀)", `${f(M.BOND.k, 0)} N/m`], ["T 較小 / 這次擺動", `${f(2 * Math.PI / M.BOND.w * 1e15)} / ${f(M.BOND.period * 1e15)} fs`]]; } },
  pendulum: { text: `重力分成沿路徑方向的 mg sin θ,以及沿繩方向的 mg cos θ。只有 mg sin θ 做功:上升時使擺錘減速,下降時使它加速。張力與 mg cos θ 垂直於運動方向,不做功,所以 K + U<sub>g</sub> 保持不變。`,
    facts: s => { const r = M.pendulum(s.pendulum.t); return [["角度 θ", `${f(r.th * 180 / Math.PI, 1)}°`], ["mg sin θ(沿路徑方向)", `${f(r.Ftan)} N`], ["張力 T", `${f(r.T)} N,不做功`], ['K', `${f(r.K)} J`], ['U_g', `${f(r.U)} J`], ["K + U_g", `${f(r.K + r.U)} J`]]; } },
  slide: { text: `重力與正向力不做功,先不考慮。摩擦力是沿運動方向的唯一的力,且指向後方:θ = 180°,所以它的功是 −f·Δx。這個負功正好等於損失的動能,並以熱的形式出現在物塊與地板中。`,
    facts: s => { const r = M.slide(s.slide.t); return [["摩擦力 f = μk mg", `${f(M.SLIDE.f)} N`], ["Δx", `${f(r.x)} m`], ["W_f = −f Δx", `${f(r.Wf)} J`], ['K', `${f(r.K)} J`], ["熱能", `${f(r.Eth)} J`], ["K + 熱能", `${f(r.K + r.Eth)} J`]]; } },
  lift: { text: `灰色箭頭是每個木箱上升的高度 Δy。等速時,繩的拉力等於重量,所以每條繩做功 W = mgΔy。高度相同,做功就相同;較快的木箱只花一半的時間到達,所以它的繩傳遞的功率是兩倍。`,
    facts: s => { const a = M.lift(s.lift.t, M.LIFT.vFast), b = M.lift(s.lift.t, M.LIFT.vSlow); return [["T = mg", `${f(M.LIFT.W, 1)} N`], ["快:至目前為止的功", `${f(a.W, 0)} J,P ${f(a.P, 0)} W`], ["慢:至目前為止的功", `${f(b.W, 0)} J,P ${f(b.P, 0)} W`], ["P = Fv(快)", `${f(M.LIFT.W, 0)} × ${f(M.LIFT.vFast, 1)} = ${f(M.LIFT.Pfast, 0)} W`]]; } },
};
