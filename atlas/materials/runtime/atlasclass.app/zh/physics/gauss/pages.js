// Chapter 10, page by page (after the AP Physics C E&M organizer, Unit 2). Text and an E(r) chart on
// the left page; on the right, the camera, the lit scene and what is shown. Numbers from model.js.
import * as M from './model.js';
import { tex } from '../engine/tex.js';
import { STATIONS, SC, Y0 } from './world.js';

const f = (x, n = 2) => (x < -1e-12 ? '−' : '') + Math.abs(x).toFixed(n);
const nC = q => f(q * 1e9, 2);
const arrowNote = s => `箭头:每 kN/C ${f(s, 1)} 格${s === 1 ? '' : 's'}。一格为 10 cm。`;

// ---------- small SVG charts for the left page ----------
const W = 420, H = 170, P = { l: 44, r: 14, t: 16, b: 30 };
export const CH = { sx: (x, x0, x1) => P.l + (x - x0) / (x1 - x0) * (W - P.l - P.r), sy: (y, y0, y1) => P.t + (1 - (y - y0) / (y1 - y0)) * (H - P.t - P.b) };
function chart({ x0, x1, y0, y1, series, xlabel, ylabel, marks = [], vlines = [], zero = false, cursor, cursors = [], label }) {
  const sx = x => CH.sx(x, x0, x1), sy = y => CH.sy(y, y0, y1);
  const paths = series.map(s => `<path class="${s.cls || 'curve'}" d="${s.pts.map(([x, y], i) => `${i ? 'L' : 'M'}${sx(x).toFixed(1)},${sy(Math.min(Math.max(y, y0), y1)).toFixed(1)}`).join('')}"/>` + (s.tag ? `<text class="lab" x="${sx(s.tag[0]) + 4}" y="${sy(s.tag[1]) - 6}">${s.tag[2]}</text>` : '')).join('');
  const vl = vlines.map(([x, t]) => `<line class="grid" x1="${sx(x)}" x2="${sx(x)}" y1="${P.t}" y2="${H - P.b}"/><text class="ax" x="${sx(x)}" y="${H - 9}" text-anchor="middle">${t}</text>`).join('');
  const mk = marks.map(([x, y, t]) => `<circle class="mark" cx="${sx(x)}" cy="${sy(y)}" r="3.5"/><text class="ax" x="${sx(x) + 6}" y="${sy(y) + 14}">${t}</text>`).join('');
  const z = zero ? `<line class="zero" x1="${P.l}" x2="${W - P.r}" y1="${sy(0)}" y2="${sy(0)}"/>` : '';
  const cs = [cursor, ...cursors].filter(Boolean).map(c => `<circle class="cursor" r="4.5" cx="-20" cy="-20" data-cursor="${c}"/>`).join('');
  return `<svg class="chart" viewBox="0 0 ${W} ${H}" role="img" aria-label="${label}">
    <rect class="frame" x="${P.l}" y="${P.t}" width="${W - P.l - P.r}" height="${H - P.t - P.b}"/>${z}${vl}${paths}${mk}
    <text class="ax" x="${P.l - 6}" y="${sy(y1) + 4}" text-anchor="end">${y1}</text><text class="ax" x="${P.l - 6}" y="${sy(y0) + 4}" text-anchor="end">${y0}</text>
    <text class="ax" x="${P.l}" y="${H - 9}">${x0}</text><text class="ax" x="${W - P.r}" y="${H - 9}" text-anchor="end">${x1}</text>
    <text class="lab" x="${P.l + 6}" y="${P.t + 13}">${ylabel}</text><text class="ax" x="${(P.l + W - P.r) / 2 + 40}" y="${H - 9}" text-anchor="middle">${xlabel}</text>
    ${cs}
  </svg>`;
}
const curve = (fn, a, b, n = 80) => Array.from({ length: n + 1 }, (_, i) => { const x = a + (b - a) * i / n; return [x, fn(x)]; });
// chart ranges, shared with main.js for the live cursors
export const R = {
  flux: { x0: 0, x1: 180, y0: -80, y1: 80 },
  point: { x0: 0, x1: 26, y0: 0, y1: 2 },
  line: { x0: 0, x1: 22, y0: 0, y1: 0.8 },
  sheet: { x0: -15, x1: 15, y0: -0.5, y1: 0.5 },
  sphere: { x0: 0, x1: 26, y0: 0, y1: 2 },
  rod: { x0: 0, x1: 17, y0: 0, y1: 0.8 },
  cage: { x0: -40, x1: 40, y0: 0, y1: 3.2 },
};
const kE = fn => r => fn(r / 100) / 1000;     // r in cm → E in kN/C
const sphereChart = (fn, cursor, extra = []) => chart({ ...R.sphere, xlabel: "r (cm)", ylabel: "E (kN/C)", cursor, label: "场强随到中心距离的变化",
  vlines: [[10, 'R']], series: [...extra, { pts: curve(kE(fn), 0.001, 26, 120) }] });

export const PAGES = [
  {
    kicker: "第 10 章", title: "电通量", sub: "穿过的电场有多少",
    body: `
      <p class="lede">场通过某个面的<b>通量</b> Φ,衡量有多少场穿过这个面。数一数穿过该面的电场线有几条。</p>
      <div class="eq">${tex(String.raw`\Phi = \vec{E}\cdot\vec{A} = EA\cos\theta`)}</div>
      <p>面积矢量 <b>A</b> 垂直于该面,大小等于其面积;θ 是 <b>E</b> 与 <b>A</b> 之间的夹角。场越强、面积越大、越正对着场,通量就越大。单位:N·m²/C。</p>
      <p>这个边长 ${f(M.FLUX.side * 100, 0)} cm 的正方形在 ${f(M.FLUX.E / 1000, 1)} kN/C 的匀强电场中转动。正对时,Φ = ${f(M.FLUX.max, 0)} N·m²/C;侧着(与场平行)时为 0;转过 90° 后为负。匀强电场通过任何<i>闭合</i>曲面的通量都为 0。</p>
      <div class="charts">${chart({ ...R.flux, zero: true, xlabel: "θ (°)", ylabel: "Φ (N·m²/C)", cursor: 'flux', label: "通量与角度的关系", series: [{ pts: curve(M.flux, 0, 180) }] })}</div>
      <p class="hintline">点击正方形可分解 <b>E</b>。${arrowNote(SC.flux)}</p>`,
    cam: { target: [STATIONS.flux + 0.3, Y0 - 0.2, 0], az: -16, el: 26, dist: 17 }, lit: 'flux', scene: 'flux', look: {},
    fig: "匀强电场中转动的正方形",
  },
  {
    kicker: '10.1', title: "高斯定律", sub: "穿出的通量 = 内部的电荷",
    body: `
      <p class="lede">通过任何<b>闭合</b>曲面向外的总通量,等于曲面内包围的电荷除以 ε<sub>0</sub>。</p>
      <div class="eq">${tex(String.raw`\oint \vec{E}\cdot d\vec{A} = \frac{q_\text{enc}}{\varepsilon_0}`)}</div>
      <p>d<b>A</b> 指向外侧。球面在“呼吸”,但 Φ 始终为 ${f(M.POINT.flux, 0)} N·m²/C:<i>E</i> 按 ${tex.inline(String.raw`1/r^2`)} 减小,面积 4π<i>r</i>² 按 <i>r</i>² 增大。球面上 <b>E</b> ∥ d<b>A</b>,且 <i>E</i> 为常量,所以</p>
      <div class="eq">${tex(String.raw`E \cdot 4\pi r^2 = \frac{q}{\varepsilon_0} \quad\Rightarrow\quad E = \frac{kq}{r^2}`)}</div>
      <p>这就是库仑定律。盒子里没有电荷:每条进入盒子的电场线都会穿出,所以它的通量为零。</p>
      <div class="charts">${chart({ ...R.point, xlabel: "r (cm)", ylabel: "E (kN/C)", cursor: 'point', label: "点电荷电场与距离的关系", series: [{ pts: curve(kE(M.pointE), 6.5, 26) }] })}</div>
      <p class="hintline">点击球面查看 d<b>A</b>,点击盒子查看各个面。${arrowNote(SC.point)}</p>`,
    cam: { target: [STATIONS.gauss + 1.2, Y0, 0], az: -10, el: 14, dist: 29 }, lit: 'gauss', scene: 'gauss', look: {},
    fig: `q = ${nC(M.POINT.q)} nC,两个闭合曲面`,
  },
  {
    kicker: '10.2', title: "一条电荷线", sub: "环绕它的圆柱面",
    body: `
      <p class="lede">一条无限长的直线,单位长度带电 λ。由对称性,<b>E</b> 从直线垂直向外,所以用一个半径为 <i>r</i>、长为 <i>L</i> 的同轴圆柱面把它包住。</p>
      <p>把曲面分成两个端面和一个弯曲的侧面。在端面上 <b>E</b> ⊥ d<b>A</b>:没有通量。在侧面上 <b>E</b> ∥ d<b>A</b>,且 <i>E</i> 为常量:</p>
      <div class="eq">${tex(String.raw`E \cdot 2\pi rL = \frac{\lambda L}{\varepsilon_0} \quad\Rightarrow\quad E = \frac{2k\lambda}{r}`)}</div>
      <p><i>L</i> 约去,场按 ${tex.inline(String.raw`1/r`)} 减小,比点电荷的场减小得慢。这里 λ = ${nC(M.LINE.lam)} nC/m,所以在 10 cm 处 <i>E</i> = ${f(M.lineE(0.1), 0)} N/C。</p>
      <div class="charts">${chart({ ...R.line, xlabel: "r (cm)", ylabel: "E (kN/C)", cursor: 'line', label: "线电荷电场与距离的关系", series: [{ pts: curve(kE(M.lineE), 4.5, 22) }] })}</div>
      <p class="hintline">点击圆柱可取下它的端面。${arrowNote(SC.line)}</p>`,
    cam: { target: [STATIONS.line, Y0, 0], az: -32, el: 18, dist: 23 }, lit: 'line', scene: 'line', look: {},
    fig: "两底面与侧面",
  },
  {
    kicker: '10.3', title: "带电薄板和金属板", sub: "穿过表面的小圆盒",
    body: `
      <p class="lede">一个高斯盒横跨每个表面。它的侧面平行于 <b>E</b>,所以只有两个端面有通量,包围的电荷为 σ<i>A</i>。</p>
      <table class="data">
        <tr><th></th><th>非导体薄板</th><th>金属板</th></tr>
        <tr><td>穿出的通量</td><td>两个端面:${tex.inline(String.raw`2EA`)}</td><td>一个端面:${tex.inline(String.raw`EA`)}</td></tr>
        <tr><td>所以 <i>E</i> =</td><td>${tex.inline(String.raw`\sigma/2\varepsilon_0`)} = ${f(M.SHEET.E, 0)} N/C</td><td>${tex.inline(String.raw`\sigma/\varepsilon_0`)} = ${f(M.PLATE.E, 0)} N/C</td></tr>
      </table>
      <p>金属内部 <i>E</i> = 0,所以金属板的内侧端面没有通量。这里 σ = ${nC(M.SHEET.sigma)} nC/m² 是薄板上以及金属板<i>每个面</i>上的面电荷密度。两种场都与距离无关:是匀强的。</p>
      <div class="charts">${chart({ ...R.sheet, zero: true, xlabel: "中间上方的高度 (cm)", ylabel: "E (kN/C,向上)", label: "薄板和金属板的场强随高度的变化",
        series: [{ cls: 'trend', pts: [[-15, -M.SHEET.E / 1000], [0, -M.SHEET.E / 1000], [0, M.SHEET.E / 1000], [15, M.SHEET.E / 1000]], tag: [-14, -M.SHEET.E / 1000 + 0.1, 'sheet'] },
          { pts: [[-15, -M.PLATE.E / 1000], [-3, -M.PLATE.E / 1000], [-3, 0], [3, 0], [3, M.PLATE.E / 1000], [15, M.PLATE.E / 1000]], tag: [5, M.PLATE.E / 1000 - 0.16, 'plate'] }] })}</div>
      <p class="hintline">点击任一个可打开它的高斯盒。${arrowNote(SC.sheet)}</p>`,
    cam: { target: [(STATIONS.sheet + STATIONS.plate) / 2, Y0, 0], az: -10, el: 24, dist: 30 }, lit: 'sheet', scene: 'sheet', look: {},
    fig: "一块带电薄板和一块金属板",
  },
  {
    kicker: '10.4', title: "金属球", sub: "内部和外部",
    body: `
      <p class="lede">在导体上,电荷分布在<b>表面</b>。金属内部的高斯球面不包围任何电荷。</p>
      <table class="data">
        <tr><td>${tex.inline(String.raw`r < R`)}</td><td>${tex.inline(String.raw`q_\text{enc} = 0`)}</td><td>${tex.inline(String.raw`E = 0`)}</td></tr>
        <tr><td>${tex.inline(String.raw`r > R`)}</td><td>${tex.inline(String.raw`q_\text{enc} = Q`)}</td><td>${tex.inline(String.raw`E \cdot 4\pi r^2 = Q/\varepsilon_0`)} → ${tex.inline(String.raw`E = kQ/r^2`)}</td></tr>
      </table>
      <p>在外部,球的作用就像一个位于球心的点电荷。在表面处,场从 0 跃变为 ${tex.inline(String.raw`kQ/R^2`)} = ${f(M.cSphere.E(M.SPH.R), 0)} N/C。这里 <i>Q</i> = ${nC(M.SPH.Q)} nC,<i>R</i> = ${f(M.SPH.R * 100, 0)} cm。球被切去一块楔形,以便你看到里面。</p>
      <div class="charts">${sphereChart(M.cSphere.E, 'csphere')}</div>
      <p class="hintline">点击球可查看高斯球面包围了什么。${arrowNote(SC.sphere)}</p>`,
    cam: { target: [STATIONS.csphere, Y0, 0], az: -24, el: 16, dist: 16 }, lit: 'csphere', scene: 'csphere', look: {},
    fig: "电荷只在表面",
  },
  {
    kicker: '10.5', title: "绝缘球", sub: "电荷分布在整个球体内",
    body: `
      <p class="lede">在绝缘体中,电荷保持原位:这里均匀分布在整个体积内,${tex.inline(String.raw`\rho = Q/(\tfrac43 \pi R^3)`)} = ${f(M.SPH.rho * 1e6, 3)} μC/m³。</p>
      <p>在内部,<i>q</i><sub>enc</sub> = ρ⁴⁄₃π<i>r</i>³:内部用小 <i>r</i>,外部用大 <i>R</i>。</p>
      <table class="data eqs">
        <tr><td>${tex.inline(String.raw`E \cdot 4\pi r^2 = \rho\tfrac43 \pi r^3/\varepsilon_0`)}</td><td>${tex.inline(String.raw`E = \rho r/3\varepsilon_0`)},内部</td></tr>
        <tr><td>${tex.inline(String.raw`E \cdot 4\pi r^2 = \rho\tfrac43 \pi R^3/\varepsilon_0`)}</td><td>${tex.inline(String.raw`E = kQ/r^2`)},外部</td></tr>
      </table>
      <p><i>E</i> 线性增大,在表面处达到峰值,然后按 ${tex.inline(String.raw`1/r^2`)} 减小。在外部,它与金属球相同(<i>Q</i>、<i>R</i> 相同)。如果是空心的,空腔内 <i>E</i> = 0。</p>
      <div class="charts">${sphereChart(M.iSphere.E, 'isphere')}</div>
      <p class="hintline">点击球可查看包围的电荷。${arrowNote(SC.sphere)}</p>`,
    cam: { target: [STATIONS.isphere, Y0, 0], az: -24, el: 16, dist: 16 }, lit: 'isphere', scene: 'isphere', look: {},
    fig: "内部 E ∝ r,外部 E ∝ 1/r²",
  },
  {
    kicker: '10.6', title: "带电棒", sub: "金属棒与绝缘棒",
    body: `
      <p class="lede">两根长杆,半径 <i>R</i> = ${f(M.ROD.R * 100, 0)} cm,每根的 λ = ${nC(M.ROD.lam)} nC/m。每根杆外套一个同轴圆柱面;它的端面没有通量。</p>
      <table class="data">
        <tr><th></th><th>金属(σ 在表面)</th><th>绝缘体(ρ 在内部)</th></tr>
        <tr><td>${tex.inline(String.raw`r < R`)}</td><td>${tex.inline(String.raw`E = 0`)}</td><td>${tex.inline(String.raw`E = \rho r/2\varepsilon_0`)}</td></tr>
        <tr><td>${tex.inline(String.raw`r > R`)}</td><td>${tex.inline(String.raw`E = \sigma R/\varepsilon_0r`)}</td><td>${tex.inline(String.raw`E = \rho R^2/2\varepsilon_0r`)}</td></tr>
      </table>
      <p>在绝缘体内部,<i>q</i><sub>enc</sub> = ρπ<i>r</i>²<i>L</i>,并且 ${tex.inline(String.raw`E \cdot 2\pi rL = q_\text{enc}/\varepsilon_0`)}。在外部,两者都恰好是 ${tex.inline(String.raw`2k\lambda/r`)},又是那条电荷线。空心的绝缘杆或绝缘球,空腔内 <i>E</i> = 0。</p>
      <div class="charts">${chart({ ...R.rod, xlabel: "r (cm)", ylabel: "E (kN/C)", cursors: ['crod', 'irod'], label: "棒的场强随距离的变化", vlines: [[5, 'R']],
        series: [{ cls: 'trend', pts: curve(kE(M.cRod.E), 0.001, 17, 120), tag: [1.2, 0.07, 'metal'] }, { pts: curve(kE(M.iRod.E), 0.001, 17, 120), tag: [1.6, 0.36, 'insulator'] }] })}</div>
      <p class="hintline">点击一根杆可查看它的圆柱面包围了什么。${arrowNote(SC.rod)}</p>`,
    cam: { target: [(STATIONS.crod + STATIONS.irod) / 2, Y0 + 0.3, 0], az: -12, el: 14, dist: 19 }, lit: 'irod', scene: 'rods', look: {},
    fig: "左为金属,右为绝缘体",
  },
  {
    kicker: '10.7', title: "电荷分布不均匀", sub: "ρ(r) = br",
    body: `      <p class="lede">当 ρ 随 <i>r</i> 变化时,把它分成许多薄球壳相加,每层带电 ρ(<i>r</i>) · 4π<i>r</i>² d<i>r</i>。</p>
      <div class="eq">${tex(String.raw`q_\text{enc} = \int_0^r br' \cdot 4\pi r'^2\,dr' = \pi b r^4`)}</div>
      <p>内部,${tex.inline(String.raw`E \cdot 4\pi r^2 = \pi br^4/\varepsilon_0`)} → ${tex.inline(String.raw`E = br^2/4\varepsilon_0`)}。外部,${tex.inline(String.raw`E = bR^4/4\varepsilon_0r^2`)}。这里 <i>b</i> = ${f(M.SPH.b * 1e6, 2)} μC/m⁴:总电荷同样是 ${nC(M.SPH.Q)} nC。</p>
      <table class="data"><tr><th>${tex.inline(String.raw`\rho(r)`)}</th><td>${tex.inline(String.raw`C`)}</td><td>${tex.inline(String.raw`br`)}</td><td>${tex.inline(String.raw`br^2`)}</td><td>${tex.inline(String.raw`br^3`)}</td></tr><tr><th>内部 E ∝</th><td>${tex.inline(String.raw`r`)}</td><td>${tex.inline(String.raw`r^2`)}</td><td>${tex.inline(String.raw`r^3`)}</td><td>${tex.inline(String.raw`r^4`)}</td></tr></table>
      <div class="charts">${sphereChart(M.nSphere.E, 'nsphere', [{ cls: 'trend', pts: curve(kE(M.iSphere.E), 0.001, 10, 40), tag: [3.5, 0.95, 'uniform'] }])}</div>
      <p class="hintline">电荷点越靠近中心越稀疏。${arrowNote(SC.sphere)}</p>`,
    cam: { target: [STATIONS.nsphere, Y0, 0], az: -24, el: 16, dist: 16 }, lit: 'nsphere', scene: 'nsphere', look: {},
    fig: "越靠近表面越密",
  },
  {
    kicker: '10.8', title: "导体", sub: "静电平衡时:法拉第笼",
    body: `      <p class="lede">导体中的电荷一旦停止运动:</p>
      <ol class="rules">
        <li>金属内部处处 <i>E</i> = 0。</li>
        <li>多余的电荷都分布在表面。</li>
        <li>紧靠表面之外,<b>E</b> 垂直于表面,且 ${tex.inline(String.raw`E = \sigma/\varepsilon_0`)}。</li>
        <li>内部没有电荷的空腔里没有电场:这就是<b>法拉第笼</b>。</li>
      </ol>
      <p>这个不带电的球壳处在 ${f(M.CAGE.E0 / 1000, 1)} kN/C 的匀强电场中。电子聚集在左侧,右侧带正电;它们的电场抵消了内部的 <b>E</b><sub>0</sub>,并使电场线弯曲,垂直地与表面相交。(导线中有电流时,<i>E</i> 不为零。)</p>
      <div class="charts">${chart({ ...R.cage, xlabel: "x (cm)", ylabel: "E (kN/C)", label: "沿轴线穿过球壳的场强", vlines: [[-14, '−R'], [14, 'R']],
        series: [{ pts: curve(x => M.len(M.cageField([x / 100, 0, 0])) / 1000, -40, 40, 400) }] })}</div>
      <p class="hintline">点击球壳,可在金属内部得到一个高斯面。${arrowNote(SC.cage)}</p>`,
    cam: { target: [STATIONS.cage, Y0, 0], az: -18, el: 14, dist: 21 }, lit: 'cage', scene: 'cage', look: {},
    fig: "球壳内部没有电场",
  },
];

// ---------- click a scene: what it breaks into ----------
const rNow = (s, sc) => M.breathe(s.clock, sc.rMin, sc.rMax, sc.T);
const sphereFacts = model => s => { const r = rNow(s, M.SPH); return [["高斯面半径 r", `${f(r * 100, 1)} cm (R = ${f(M.SPH.R * 100, 0)} cm)`], ["q<sub>enc</sub>", `${nC(model.qenc(r))} nC`], ["通量 q<sub>enc</sub>/ε<sub>0</sub>", `${f(model.qenc(r) / M.EPS0, 1)} N·m²/C`], ["E = 通量 / 4πr²", `${f(model.E(r), 0)} N/C`]]; };
const rodFacts = model => s => { const r = rNow(s, M.ROD); return [["高斯面半径 r", `${f(r * 100, 1)} cm (R = ${f(M.ROD.R * 100, 0)} cm)`], ["圆柱长度 L", `${f(M.ROD.L * 100, 0)} cm`], ["q<sub>enc</sub>", `${f(model.qenc(r) * 1e12, 0)} pC`], ["E = q<sub>enc</sub>/(ε<sub>0</sub> 2πrL)", `${f(model.E(r), 0)} N/C`]]; };
export const PLATES = {
  flux: { text: `<b>E</b> 分解为沿 <b>A</b> 方向的分量 <i>E</i> cos θ,和位于面内的分量 <i>E</i> sin θ,后者从面旁掠过,不穿过该面。只有前者产生通量。等价地:正方形沿电场方向的投影面积为 <i>A</i> cos θ(虚线)。`,
    facts: s => { const d = M.fluxAngle(s.clock); return [['θ', `${f(d, 1)}°`], ["E cos θ", `${f(M.FLUX.E * Math.cos(d * Math.PI / 180), 0)} N/C`], ['A', `${f(M.FLUX.A, 3)} m²`], ["Φ = EA cos θ", `${f(M.flux(d), 1)} N·m²/C`]]; } },
  gauss: { text: `每个小面元 d<b>A</b>(黑色)都指向外侧,与 <b>E</b>(蓝色)同向。所以每个面元上 <b>E</b> · d<b>A</b> = <i>E</i> d<i>A</i>,又因为球面上各处 <i>E</i> 相同,所以 ${tex.inline(String.raw`\oint E\,dA = E\cdot 4\pi r^2`)}。`,
    facts: s => { const r = rNow(s, M.POINT); return [['r', `${f(r * 100, 1)} cm`], ["E = kq/r²", `${f(M.pointE(r), 0)} N/C`], ['4πr²', `${f(4 * Math.PI * r * r, 4)} m²`], ["Φ = E · 4πr²", `${f(M.pointE(r) * 4 * Math.PI * r * r, 1)} N·m²/C`], ["q/ε<sub>0</sub>", `${f(M.POINT.flux, 1)} N·m²/C`]]; } },
  box: { text: `六个面被拉开,每个面都标出了自己的通量(单位 N·m²/C),由电荷的电场数值求和得到。穿过离电荷最近的面是通量流入(−),穿过其余五个面是通量流出(+)。它们的和为零:盒子内没有电荷。`,
    facts: () => { const b = M.boxFaces(); return [["近端面(进入)", `${f(b[1], 1)} N·m²/C`], ["远端面", `${f(b[0], 1)} N·m²/C`], ["四个侧面", `${f(b[2] + b[3] + b[4] + b[5], 1)} N·m²/C`], ['total', `${f(Math.abs(b.reduce((a, c) => a + c)) < 0.05 ? 0 : b.reduce((a, c) => a + c), 1)} N·m²/C`]]; } },
  line: { text: `去掉两个端盖。在端盖上,电场平行于端盖平面(灰色箭头),所以 <b>E</b> ⊥ d<b>A</b>,没有通量穿过。全部通量都从弯曲的侧面穿出,那里 <b>E</b> ∥ d<b>A</b>。`,
    facts: s => { const r = rNow(s, M.LINE); return [['r', `${f(r * 100, 1)} cm`], ["侧面积 2πrL", `${f(2 * Math.PI * r * M.LINE.L, 4)} m²`], ["E = 2kλ/r", `${f(M.lineE(r), 0)} N/C`], ["穿过侧面的通量", `${f(M.lineE(r) * 2 * Math.PI * r * M.LINE.L, 2)} N·m²/C`], ["λL/ε<sub>0</sub>", `${f(M.LINE.lam * M.LINE.L / M.EPS0, 2)} N·m²/C`]]; } },
  sheet: { text: `两个端盖被抬起。每个端盖向外的通量为 <i>EA</i>,侧面没有通量。${tex.inline(String.raw`2EA = \sigma A/\varepsilon_0`)},所以 ${tex.inline(String.raw`E = \sigma/2\varepsilon_0`)},与高斯盒的高度无关。`,
    facts: () => [['σ', `${nC(M.SHEET.sigma)} nC/m²`], ["底面积 A", `${f(M.SHEET.Abox * 1e4, 1)} cm²`], ["q<sub>enc</sub> = σA", `${f(M.SHEET.sigma * M.SHEET.Abox * 1e12, 1)} pC`], ["E = σ/2ε<sub>0</sub>", `${f(M.SHEET.E, 0)} N/C`]] },
  plate: { text: `内侧端盖在金属中,那里 <i>E</i> = 0,所以只有外侧端盖有通量:${tex.inline(String.raw`EA = \sigma A/\varepsilon_0`)}。σ 与那块薄板相同,场强却是两倍。`,
    facts: () => [["每个面上的 σ", `${nC(M.PLATE.sigma)} nC/m²`], ["金属内部的 E", '0'], ["外部 E = σ/ε<sub>0</sub>", `${f(M.PLATE.E, 0)} N/C`]] },
  csphere: { text: `金属逐渐淡去。在内部,高斯球面内没有电荷:没有通量,也没有电场。一旦它大于金属球,就包含全部的 <i>Q</i>(红色球壳),此时 <i>E</i> = <i>kQ</i>/<i>r</i>²。`, facts: sphereFacts(M.cSphere) },
  isphere: { text: `红色的球是高斯球面所包围的电荷。在内部,它按 <i>r</i>³ 增长,而面积按 <i>r</i>² 增长,所以 <i>E</i> 按 <i>r</i> 增长。在外部,它停在 <i>Q</i> 不再增加。`, facts: sphereFacts(M.iSphere) },
  nsphere: { text: `红色的球是所包围的电荷,现在为 π<i>br</i>⁴:外层带电更多,所以它随 <i>r</i>⁴ 快速增长,而 <i>E</i> = <i>q</i><sub>enc</sub>/(4π<i>r</i>²ε<sub>0</sub>) 按 <i>r</i>² 增长。`, facts: sphereFacts(M.nSphere) },
  crod: { text: `金属逐渐淡去。金属内部的高斯圆柱面不包围电荷。在外部,它包围 σ · 2π<i>RL</i>(红色),且 <i>E</i> · 2π<i>rL</i> = σ2π<i>RL</i>/ε<sub>0</sub>。`, facts: rodFacts(M.cRod) },
  irod: { text: `红色的核是高斯圆柱面内的电荷,当 <i>r</i> &lt; <i>R</i> 时为 ρπ<i>r</i>²<i>L</i>。除以 ε<sub>0</sub> 和侧面积 2π<i>rL</i>:<i>E</i> = ρ<i>r</i>/2ε<sub>0</sub>。`, facts: rodFacts(M.iRod) },
  cage: { text: `在金属内部画一个高斯球面(虚线)。其上 <i>E</i> = 0,所以它不包围净电荷:内壁上没有电荷,空腔中也没有电场。表面处的箭头垂直于表面:在 − 一侧指向内,在 + 一侧指向外。`,
    facts: () => [["E<sub>0</sub>", `${f(M.CAGE.E0, 0)} N/C`], ["正极处的 σ", `${f(M.cageSigma(1) * 1e9, 2)} nC/m²`], ["极点处 E = σ/ε<sub>0</sub>", `${f(M.cageSigma(1) / M.EPS0, 0)} N/C`], ["空腔内的 E", '0'], ["球壳的净电荷", '0']] },
};
