// Chapter 10, page by page (after the AP Physics C E&M organizer, Unit 2). Text and an E(r) chart on
// the left page; on the right, the camera, the lit scene and what is shown. Numbers from model.js.
import * as M from './model.js';
import { tex } from '../engine/tex.js';
import { STATIONS, SC, Y0 } from './world.js';

const f = (x, n = 2) => (x < -1e-12 ? '−' : '') + Math.abs(x).toFixed(n);
const nC = q => f(q * 1e9, 2);
const arrowNote = s => `箭頭:每 kN/C ${f(s, 1)} 格${s === 1 ? '' : 's'}。每一格是 10 cm。`;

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
const sphereChart = (fn, cursor, extra = []) => chart({ ...R.sphere, xlabel: "r (cm)", ylabel: "E (kN/C)", cursor, label: "電場強度與到中心距離的關係",
  vlines: [[10, 'R']], series: [...extra, { pts: curve(kE(fn), 0.001, 26, 120) }] });

export const PAGES = [
  {
    kicker: "第 10 章", title: "電通量", sub: "有多少電場穿過",
    body: `
      <p class="lede">場通過一個曲面的<b>通量</b> Φ,表示有多少電場穿過該曲面。數一數穿過曲面的電場線有幾條。</p>
      <div class="eq">${tex(String.raw`\Phi = \vec{E}\cdot\vec{A} = EA\cos\theta`)}</div>
      <p>面積向量 <b>A</b> 垂直於曲面,長度等於面積;θ 是 <b>E</b> 與 <b>A</b> 之間的夾角。電場越強、面積越大、越是正對,通量就越大。單位:N·m²/C。</p>
      <p>這個邊長 ${f(M.FLUX.side * 100, 0)} cm 的正方形在 ${f(M.FLUX.E / 1000, 1)} kN/C 的均勻電場中轉動。正對時,Φ = ${f(M.FLUX.max, 0)} N·m²/C;邊緣朝向電場時為 0;轉過 90° 後為負。均勻電場通過任何<i>封閉</i>曲面的通量為 0。</p>
      <div class="charts">${chart({ ...R.flux, zero: true, xlabel: "θ (°)", ylabel: "Φ (N·m²/C)", cursor: 'flux', label: "通量與角度的關係", series: [{ pts: curve(M.flux, 0, 180) }] })}</div>
      <p class="hintline">點擊正方形來分解 <b>E</b>。${arrowNote(SC.flux)}</p>`,
    cam: { target: [STATIONS.flux + 0.3, Y0 - 0.2, 0], az: -16, el: 26, dist: 17 }, lit: 'flux', scene: 'flux', look: {},
    fig: "在均勻電場中旋轉的正方形",
  },
  {
    kicker: '10.1', title: "高斯定律", sub: "穿出的通量 = 內部的電荷",
    body: `
      <p class="lede">通過任何<b>封閉</b>曲面向外的總通量,等於曲面內包含的電荷除以 ε<sub>0</sub>。</p>
      <div class="eq">${tex(String.raw`\oint \vec{E}\cdot d\vec{A} = \frac{q_\text{enc}}{\varepsilon_0}`)}</div>
      <p>d<b>A</b> 指向外側。球面會脹縮,但 Φ 始終是 ${f(M.POINT.flux, 0)} N·m²/C:<i>E</i> 按 ${tex.inline(String.raw`1/r^2`)} 減小,面積 4π<i>r</i>² 按 <i>r</i>² 增大。在球面上 <b>E</b> ∥ d<b>A</b>,且 <i>E</i> 為定值,所以</p>
      <div class="eq">${tex(String.raw`E \cdot 4\pi r^2 = \frac{q}{\varepsilon_0} \quad\Rightarrow\quad E = \frac{kq}{r^2}`)}</div>
      <p>這就是庫侖定律。盒子內沒有電荷:每一條進入的電場線都會離開,所以它的通量為零。</p>
      <div class="charts">${chart({ ...R.point, xlabel: "r (cm)", ylabel: "E (kN/C)", cursor: 'point', label: "點電荷的電場與距離的關係", series: [{ pts: curve(kE(M.pointE), 6.5, 26) }] })}</div>
      <p class="hintline">點擊球面可看 d<b>A</b>,點擊盒子可看每一個面。${arrowNote(SC.point)}</p>`,
    cam: { target: [STATIONS.gauss + 1.2, Y0, 0], az: -10, el: 14, dist: 29 }, lit: 'gauss', scene: 'gauss', look: {},
    fig: `q = ${nC(M.POINT.q)} nC,兩個封閉曲面`,
  },
  {
    kicker: '10.2', title: "一條線電荷", sub: "環繞它的圓柱",
    body: `
      <p class="lede">一條無限長的線,每公尺帶電荷 λ。由對稱性,<b>E</b> 從線向外筆直射出,所以用一個半徑 <i>r</i>、長度 <i>L</i> 的同軸圓柱把它包起來。</p>
      <p>把曲面分成兩個端面和一個彎曲的側面。在端面上 <b>E</b> ⊥ d<b>A</b>:沒有通量。在側面上 <b>E</b> ∥ d<b>A</b>,且 <i>E</i> 為定值:</p>
      <div class="eq">${tex(String.raw`E \cdot 2\pi rL = \frac{\lambda L}{\varepsilon_0} \quad\Rightarrow\quad E = \frac{2k\lambda}{r}`)}</div>
      <p><i>L</i> 約掉了,電場按 ${tex.inline(String.raw`1/r`)} 減小,比點電荷的電場減得慢。這裡 λ = ${nC(M.LINE.lam)} nC/m,所以在 10 cm 處 <i>E</i> = ${f(M.lineE(0.1), 0)} N/C。</p>
      <div class="charts">${chart({ ...R.line, xlabel: "r (cm)", ylabel: "E (kN/C)", cursor: 'line', label: "線電荷的電場與距離的關係", series: [{ pts: curve(kE(M.lineE), 4.5, 22) }] })}</div>
      <p class="hintline">點擊圓柱可拿掉它的端面。${arrowNote(SC.line)}</p>`,
    cam: { target: [STATIONS.line, Y0, 0], az: -32, el: 18, dist: 23 }, lit: 'line', scene: 'line', look: {},
    fig: "兩端面與側面",
  },
  {
    kicker: '10.3', title: "薄片與平板", sub: "穿過表面的小圓盒",
    body: `
      <p class="lede">一個圓柱面(pillbox)橫跨每個表面。它的側面與 <b>E</b> 平行,所以只有端面有通量,內部的電荷是 σ<i>A</i>。</p>
      <table class="data">
        <tr><th></th><th>非導體薄片</th><th>金屬平板</th></tr>
        <tr><td>向外的通量</td><td>兩個端面:${tex.inline(String.raw`2EA`)}</td><td>一個端面:${tex.inline(String.raw`EA`)}</td></tr>
        <tr><td>所以 <i>E</i> =</td><td>${tex.inline(String.raw`\sigma/2\varepsilon_0`)} = ${f(M.SHEET.E, 0)} N/C</td><td>${tex.inline(String.raw`\sigma/\varepsilon_0`)} = ${f(M.PLATE.E, 0)} N/C</td></tr>
      </table>
      <p>金屬內部 <i>E</i> = 0,所以平板的內側端面沒有通量。這裡 σ = ${nC(M.SHEET.sigma)} nC/m² 是薄片上以及平板<i>每一面</i>上單位面積的電荷。兩種電場都與距離無關:它們是均勻的。</p>
      <div class="charts">${chart({ ...R.sheet, zero: true, xlabel: "中間上方的高度 (cm)", ylabel: "E (kN/C,向上)", label: "薄片與平板的電場與高度的關係",
        series: [{ cls: 'trend', pts: [[-15, -M.SHEET.E / 1000], [0, -M.SHEET.E / 1000], [0, M.SHEET.E / 1000], [15, M.SHEET.E / 1000]], tag: [-14, -M.SHEET.E / 1000 + 0.1, 'sheet'] },
          { pts: [[-15, -M.PLATE.E / 1000], [-3, -M.PLATE.E / 1000], [-3, 0], [3, 0], [3, M.PLATE.E / 1000], [15, M.PLATE.E / 1000]], tag: [5, M.PLATE.E / 1000 - 0.16, 'plate'] }] })}</div>
      <p class="hintline">點擊任一個即可打開它的圓柱面。${arrowNote(SC.sheet)}</p>`,
    cam: { target: [(STATIONS.sheet + STATIONS.plate) / 2, Y0, 0], az: -10, el: 24, dist: 30 }, lit: 'sheet', scene: 'sheet', look: {},
    fig: "一片帶電薄片與一塊金屬板",
  },
  {
    kicker: '10.4', title: "金屬球", sub: "內部與外部",
    body: `
      <p class="lede">在導體上,電荷會分布到<b>表面</b>。金屬內部的高斯球面不包含任何電荷。</p>
      <table class="data">
        <tr><td>${tex.inline(String.raw`r < R`)}</td><td>${tex.inline(String.raw`q_\text{enc} = 0`)}</td><td>${tex.inline(String.raw`E = 0`)}</td></tr>
        <tr><td>${tex.inline(String.raw`r > R`)}</td><td>${tex.inline(String.raw`q_\text{enc} = Q`)}</td><td>${tex.inline(String.raw`E \cdot 4\pi r^2 = Q/\varepsilon_0`)} → ${tex.inline(String.raw`E = kQ/r^2`)}</td></tr>
      </table>
      <p>在外部,球的作用就像位於球心的點電荷。電場在表面從 0 跳到 ${tex.inline(String.raw`kQ/R^2`)} = ${f(M.cSphere.E(M.SPH.R), 0)} N/C。這裡 <i>Q</i> = ${nC(M.SPH.Q)} nC,<i>R</i> = ${f(M.SPH.R * 100, 0)} cm。球的一個楔形被切開,方便你看到裡面。</p>
      <div class="charts">${sphereChart(M.cSphere.E, 'csphere')}</div>
      <p class="hintline">點擊球來看高斯球面包含了什麼。${arrowNote(SC.sphere)}</p>`,
    cam: { target: [STATIONS.csphere, Y0, 0], az: -24, el: 16, dist: 16 }, lit: 'csphere', scene: 'csphere', look: {},
    fig: "電荷只在表面",
  },
  {
    kicker: '10.5', title: "絕緣球", sub: "電荷分布在整個球體內",
    body: `
      <p class="lede">在絕緣體中,電荷留在原處:這裡均勻分布在整個體積中,${tex.inline(String.raw`\rho = Q/(\tfrac43 \pi R^3)`)} = ${f(M.SPH.rho * 1e6, 3)} μC/m³。</p>
      <p>在內部,<i>q</i><sub>enc</sub> = ρ⁴⁄₃π<i>r</i>³:內部用小的 <i>r</i>,外部用大的 <i>R</i>。</p>
      <table class="data eqs">
        <tr><td>${tex.inline(String.raw`E \cdot 4\pi r^2 = \rho\tfrac43 \pi r^3/\varepsilon_0`)}</td><td>${tex.inline(String.raw`E = \rho r/3\varepsilon_0`)},內部</td></tr>
        <tr><td>${tex.inline(String.raw`E \cdot 4\pi r^2 = \rho\tfrac43 \pi R^3/\varepsilon_0`)}</td><td>${tex.inline(String.raw`E = kQ/r^2`)},外部</td></tr>
      </table>
      <p><i>E</i> 線性增大,在表面達到最大值,然後按 ${tex.inline(String.raw`1/r^2`)} 減小。在外部,它與金屬球相同(<i>Q</i>、<i>R</i> 相同)。若是空心的,空腔內 <i>E</i> = 0。</p>
      <div class="charts">${sphereChart(M.iSphere.E, 'isphere')}</div>
      <p class="hintline">點擊球來看內部包含的電荷。${arrowNote(SC.sphere)}</p>`,
    cam: { target: [STATIONS.isphere, Y0, 0], az: -24, el: 16, dist: 16 }, lit: 'isphere', scene: 'isphere', look: {},
    fig: "內部 E ∝ r,外部 E ∝ 1/r²",
  },
  {
    kicker: '10.6', title: "帶電棒", sub: "金屬與絕緣體",
    body: `
      <p class="lede">兩根長棒,半徑 <i>R</i> = ${f(M.ROD.R * 100, 0)} cm,每公尺各帶 λ = ${nC(M.ROD.lam)} nC 的電荷。每根都套上一個同軸圓柱;它的端面沒有通量。</p>
      <table class="data">
        <tr><th></th><th>金屬(σ 在表面)</th><th>絕緣體(ρ 在內部)</th></tr>
        <tr><td>${tex.inline(String.raw`r < R`)}</td><td>${tex.inline(String.raw`E = 0`)}</td><td>${tex.inline(String.raw`E = \rho r/2\varepsilon_0`)}</td></tr>
        <tr><td>${tex.inline(String.raw`r > R`)}</td><td>${tex.inline(String.raw`E = \sigma R/\varepsilon_0r`)}</td><td>${tex.inline(String.raw`E = \rho R^2/2\varepsilon_0r`)}</td></tr>
      </table>
      <p>在絕緣體內部,<i>q</i><sub>enc</sub> = ρπ<i>r</i>²<i>L</i>,而且 ${tex.inline(String.raw`E \cdot 2\pi rL = q_\text{enc}/\varepsilon_0`)}。在外部,兩者都只是 ${tex.inline(String.raw`2k\lambda/r`)},又回到線電荷的情形。空心的絕緣棒或絕緣球,空腔內 <i>E</i> = 0。</p>
      <div class="charts">${chart({ ...R.rod, xlabel: "r (cm)", ylabel: "E (kN/C)", cursors: ['crod', 'irod'], label: "棒的電場與距離的關係", vlines: [[5, 'R']],
        series: [{ cls: 'trend', pts: curve(kE(M.cRod.E), 0.001, 17, 120), tag: [1.2, 0.07, 'metal'] }, { pts: curve(kE(M.iRod.E), 0.001, 17, 120), tag: [1.6, 0.36, 'insulator'] }] })}</div>
      <p class="hintline">點擊一根棒來看它的圓柱面包含了什麼。${arrowNote(SC.rod)}</p>`,
    cam: { target: [(STATIONS.crod + STATIONS.irod) / 2, Y0 + 0.3, 0], az: -12, el: 14, dist: 19 }, lit: 'irod', scene: 'rods', look: {},
    fig: "左為金屬,右為絕緣體",
  },
  {
    kicker: '10.7', title: "不均勻電荷", sub: "ρ(r) = br",
    body: `      <p class="lede">當 ρ 隨 <i>r</i> 改變時,把許多薄球殼加起來,每一層的電荷為 ρ(<i>r</i>) · 4π<i>r</i>² d<i>r</i>。</p>
      <div class="eq">${tex(String.raw`q_\text{enc} = \int_0^r br' \cdot 4\pi r'^2\,dr' = \pi b r^4`)}</div>
      <p>內部:${tex.inline(String.raw`E \cdot 4\pi r^2 = \pi br^4/\varepsilon_0`)} → ${tex.inline(String.raw`E = br^2/4\varepsilon_0`)}。外部:${tex.inline(String.raw`E = bR^4/4\varepsilon_0r^2`)}。這裡 <i>b</i> = ${f(M.SPH.b * 1e6, 2)} μC/m⁴:總電荷同樣是 ${nC(M.SPH.Q)} nC。</p>
      <table class="data"><tr><th>${tex.inline(String.raw`\rho(r)`)}</th><td>${tex.inline(String.raw`C`)}</td><td>${tex.inline(String.raw`br`)}</td><td>${tex.inline(String.raw`br^2`)}</td><td>${tex.inline(String.raw`br^3`)}</td></tr><tr><th>內部 E ∝</th><td>${tex.inline(String.raw`r`)}</td><td>${tex.inline(String.raw`r^2`)}</td><td>${tex.inline(String.raw`r^3`)}</td><td>${tex.inline(String.raw`r^4`)}</td></tr></table>
      <div class="charts">${sphereChart(M.nSphere.E, 'nsphere', [{ cls: 'trend', pts: curve(kE(M.iSphere.E), 0.001, 10, 40), tag: [3.5, 0.95, 'uniform'] }])}</div>
      <p class="hintline">電荷點越靠近中心越稀疏。${arrowNote(SC.sphere)}</p>`,
    cam: { target: [STATIONS.nsphere, Y0, 0], az: -24, el: 16, dist: 16 }, lit: 'nsphere', scene: 'nsphere', look: {},
    fig: "越靠近表面越密",
  },
  {
    kicker: '10.8', title: "導體", sub: "處於平衡時:法拉第籠",
    body: `      <p class="lede">導體內的電荷一旦停止移動:</p>
      <ol class="rules">
        <li>金屬內部各處 <i>E</i> = 0。</li>
        <li>多餘的電荷都在表面上。</li>
        <li>緊貼表面之外,<b>E</b> 垂直於表面,且 ${tex.inline(String.raw`E = \sigma/\varepsilon_0`)}。</li>
        <li>導體內部沒有電荷的空腔中沒有電場:這就是<b>法拉第籠</b>。</li>
      </ol>
      <p>這個不帶電的金屬殼放在 ${f(M.CAGE.E0 / 1000, 1)} kN/C 的均勻電場中。電子聚集在左側,右側帶正電;它們的電場在內部抵消 <b>E</b><sub>0</sub>,並使電場線彎曲,垂直地接到表面。(有電流流動時,導線內的 <i>E</i> 不為零。)</p>
      <div class="charts">${chart({ ...R.cage, xlabel: "x (cm)", ylabel: "E (kN/C)", label: "沿穿過球殼的軸線上的電場", vlines: [[-14, '−R'], [14, 'R']],
        series: [{ pts: curve(x => M.len(M.cageField([x / 100, 0, 0])) / 1000, -40, 40, 400) }] })}</div>
      <p class="hintline">點擊金屬殼,可在金屬中畫出一個高斯面。${arrowNote(SC.cage)}</p>`,
    cam: { target: [STATIONS.cage, Y0, 0], az: -18, el: 14, dist: 21 }, lit: 'cage', scene: 'cage', look: {},
    fig: "球殼內沒有電場",
  },
];

// ---------- click a scene: what it breaks into ----------
const rNow = (s, sc) => M.breathe(s.clock, sc.rMin, sc.rMax, sc.T);
const sphereFacts = model => s => { const r = rNow(s, M.SPH); return [["高斯面半徑 r", `${f(r * 100, 1)} cm (R = ${f(M.SPH.R * 100, 0)} cm)`], ["q<sub>enc</sub>", `${nC(model.qenc(r))} nC`], ["通量 q<sub>enc</sub>/ε<sub>0</sub>", `${f(model.qenc(r) / M.EPS0, 1)} N·m²/C`], ["E = 電通量 / 4πr²", `${f(model.E(r), 0)} N/C`]]; };
const rodFacts = model => s => { const r = rNow(s, M.ROD); return [["高斯面半徑 r", `${f(r * 100, 1)} cm (R = ${f(M.ROD.R * 100, 0)} cm)`], ["圓柱長度 L", `${f(M.ROD.L * 100, 0)} cm`], ["q<sub>enc</sub>", `${f(model.qenc(r) * 1e12, 0)} pC`], ["E = q<sub>enc</sub>/(ε<sub>0</sub> 2πrL)", `${f(model.E(r), 0)} N/C`]]; };
export const PLATES = {
  flux: { text: `<b>E</b> 可分成沿 <b>A</b> 方向的分量 <i>E</i> cos θ,以及落在表面內的分量 <i>E</i> sin θ,後者掠過表面而不穿過。只有前者帶有通量。也可以這樣看:正方形沿電場方向的投影面積為 <i>A</i> cos θ(虛線)。`,
    facts: s => { const d = M.fluxAngle(s.clock); return [['θ', `${f(d, 1)}°`], ["E cos θ", `${f(M.FLUX.E * Math.cos(d * Math.PI / 180), 0)} N/C`], ['A', `${f(M.FLUX.A, 3)} m²`], ["Φ = EA cos θ", `${f(M.flux(d), 1)} N·m²/C`]]; } },
  gauss: { text: `每一小塊面積 d<b>A</b>(黑色)都指向外側,與 <b>E</b>(藍色)同向。所以每一小塊上 <b>E</b> · d<b>A</b> = <i>E</i> d<i>A</i>,又因球面上各處 <i>E</i> 相同,${tex.inline(String.raw`\oint E\,dA = E\cdot 4\pi r^2`)}。`,
    facts: s => { const r = rNow(s, M.POINT); return [['r', `${f(r * 100, 1)} cm`], ["E = kq/r²", `${f(M.pointE(r), 0)} N/C`], ['4πr²', `${f(4 * Math.PI * r * r, 4)} m²`], ["Φ = E · 4πr²", `${f(M.pointE(r) * 4 * Math.PI * r * r, 1)} N·m²/C`], ["q/ε<sub>0</sub>", `${f(M.POINT.flux, 1)} N·m²/C`]]; } },
  box: { text: `六個面被拉開,每個面標出自己的通量(單位 N·m²/C),由電荷的電場以數值方式加總而得。最靠近電荷的面,通量為進入(−),其餘五個面為流出(+)。它們加起來為零:盒子內沒有電荷。`,
    facts: () => { const b = M.boxFaces(); return [["近端面(向內)", `${f(b[1], 1)} N·m²/C`], ["遠端面", `${f(b[0], 1)} N·m²/C`], ["四個側面", `${f(b[2] + b[3] + b[4] + b[5], 1)} N·m²/C`], ['total', `${f(Math.abs(b.reduce((a, c) => a + c)) < 0.05 ? 0 : b.reduce((a, c) => a + c), 1)} N·m²/C`]]; } },
  line: { text: `兩端的蓋子移開了。在蓋子上,電場平貼於蓋面(灰色箭頭),所以 <b>E</b> ⊥ d<b>A</b>,沒有通量穿過。所有通量都從彎曲的側面流出,那裡 <b>E</b> ∥ d<b>A</b>。`,
    facts: s => { const r = rNow(s, M.LINE); return [['r', `${f(r * 100, 1)} cm`], ["側面積 2πrL", `${f(2 * Math.PI * r * M.LINE.L, 4)} m²`], ["E = 2kλ/r", `${f(M.lineE(r), 0)} N/C`], ["通過側面的電通量", `${f(M.lineE(r) * 2 * Math.PI * r * M.LINE.L, 2)} N·m²/C`], ["λL/ε<sub>0</sub>", `${f(M.LINE.lam * M.LINE.L / M.EPS0, 2)} N·m²/C`]]; } },
  sheet: { text: `兩個蓋子被提起。每個蓋子向外帶有 <i>EA</i> 的通量;側面則沒有。${tex.inline(String.raw`2EA = \sigma A/\varepsilon_0`)},所以 ${tex.inline(String.raw`E = \sigma/2\varepsilon_0`)},與圓柱面的高度無關。`,
    facts: () => [['σ', `${nC(M.SHEET.sigma)} nC/m²`], ["端面積 A", `${f(M.SHEET.Abox * 1e4, 1)} cm²`], ["q<sub>enc</sub> = σA", `${f(M.SHEET.sigma * M.SHEET.Abox * 1e12, 1)} pC`], ["E = σ/2ε<sub>0</sub>", `${f(M.SHEET.E, 0)} N/C`]] },
  plate: { text: `內側的蓋子在金屬中,那裡 <i>E</i> = 0,所以只有外側的蓋子有通量:${tex.inline(String.raw`EA = \sigma A/\varepsilon_0`)}。σ 與無限大平板相同,電場卻是兩倍。`,
    facts: () => [["每個面上的 σ", `${nC(M.PLATE.sigma)} nC/m²`], ["金屬內的 E", '0'], ["外部 E = σ/ε<sub>0</sub>", `${f(M.PLATE.E, 0)} N/C`]] },
  csphere: { text: `金屬漸漸淡去。在內部,高斯球面內沒有任何電荷:沒有通量,也沒有電場。一旦高斯球面比金屬大,它就包住全部的 <i>Q</i>(紅色球殼),且 <i>E</i> = <i>kQ</i>/<i>r</i>²。`, facts: sphereFacts(M.cSphere) },
  isphere: { text: `紅色的球是高斯球面所包圍的電荷。在內部,它隨 <i>r</i>³ 增加,而面積隨 <i>r</i>² 增加,所以 <i>E</i> 隨 <i>r</i> 增加。在外部,電荷停在 <i>Q</i> 不再增加。`, facts: sphereFacts(M.iSphere) },
  nsphere: { text: `紅色的球是所包圍的電荷,此時為 π<i>br</i>⁴:外層的球殼帶電較多,所以它隨 <i>r</i>⁴ 快速增加,而 <i>E</i> = <i>q</i><sub>enc</sub>/(4π<i>r</i>²ε<sub>0</sub>) 隨 <i>r</i>² 增加。`, facts: sphereFacts(M.nSphere) },
  crod: { text: `金屬漸漸淡去。金屬內的高斯圓柱面不包圍任何電荷。在外部,它包圍 σ · 2π<i>RL</i>(紅色),且 <i>E</i> · 2π<i>rL</i> = σ2π<i>RL</i>/ε<sub>0</sub>。`, facts: rodFacts(M.cRod) },
  irod: { text: `紅色的核心是高斯圓柱面內的電荷,當 <i>r</i> &lt; <i>R</i> 時為 ρπ<i>r</i>²<i>L</i>。除以 ε<sub>0</sub> 和側面積 2π<i>rL</i>:<i>E</i> = ρ<i>r</i>/2ε<sub>0</sub>。`, facts: rodFacts(M.iRod) },
  cage: { text: `在金屬內畫一個高斯球面(虛線)。其上 <i>E</i> = 0,所以它不包圍淨電荷:內壁沒有電荷,空腔中也沒有電場。表面上的箭頭垂直於表面:在 − 側向內,在 + 側向外。`,
    facts: () => [["E<sub>0</sub>", `${f(M.CAGE.E0, 0)} N/C`], ["正極處的 σ", `${f(M.cageSigma(1) * 1e9, 2)} nC/m²`], ["極點處的 E = σ/ε<sub>0</sub>", `${f(M.cageSigma(1) / M.EPS0, 0)} N/C`], ["空腔內的 E", '0'], ["球殼的淨電荷", '0']] },
};
