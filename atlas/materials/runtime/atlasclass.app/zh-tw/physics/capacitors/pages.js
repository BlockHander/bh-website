// Chapter 12, page by page (after the AP Physics C E&M organizer, Unit 4). Text and a chart on
// the left page; on the right, the camera, the lit scene and what is shown. Numbers from model.js.
import * as M from './model.js';
import { tex } from '../engine/tex.js';
import { STATIONS as ST } from './world.js';
import { COLOR } from '../engine/colors.js';

const f = (x, n = 2) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const pF = c => f(c * 1e12, 1);
const BLUE = COLOR.blue, GREY = COLOR.mid;

// ---------- small SVG charts for the left page ----------
const W = 420, H = 170, P = { l: 44, r: 14, t: 16, b: 30 };
export const CH = { sx: (x, x0, x1) => P.l + (x - x0) / (x1 - x0) * (W - P.l - P.r), sy: (y, y0, y1) => P.t + (1 - (y - y0) / (y1 - y0)) * (H - P.t - P.b) };
function chart({ x0, x1, y0, y1, series, xlabel, ylabel, marks = [], cursors = [], label, under = '' }) {
  const sx = x => CH.sx(x, x0, x1), sy = y => CH.sy(y, y0, y1);
  const paths = series.map(s => `<path class="${s.cls || 'curve'}"${s.color ? ` style="stroke:${s.color}"` : ''} d="${s.pts.map(([x, y], i) => `${i ? 'L' : 'M'}${sx(x).toFixed(1)},${sy(y).toFixed(1)}`).join('')}"/>` + (s.tag ? `<text class="lab" x="${sx(s.tag[0]) + 4}" y="${sy(s.tag[1]) - 6}"${s.color ? ` style="fill:${s.color}"` : ''}>${s.tag[2]}</text>` : '')).join('');
  const mk = marks.map(([x, y, t, dx = 6, dy = 14]) => `<circle class="mark" cx="${sx(x)}" cy="${sy(y)}" r="3.5"/><text class="ax" x="${sx(x) + dx}" y="${sy(y) + dy}">${t}</text>`).join('');
  return `<svg class="chart" viewBox="0 0 ${W} ${H}" role="img" aria-label="${label}">
    ${under}<rect class="frame" x="${P.l}" y="${P.t}" width="${W - P.l - P.r}" height="${H - P.t - P.b}"/>${paths}${mk}
    <text class="ax" x="${P.l - 6}" y="${sy(y1) + 4}" text-anchor="end">${y1}</text><text class="ax" x="${P.l - 6}" y="${sy(y0) + 4}" text-anchor="end">${y0}</text>
    <text class="ax" x="${P.l}" y="${H - 9}">${x0}</text><text class="ax" x="${W - P.r}" y="${H - 9}" text-anchor="end">${x1}</text>
    <text class="lab" x="${P.l + 6}" y="${P.t + 13}">${ylabel}</text><text class="ax" x="${(P.l + W - P.r) / 2}" y="${H - 9}" text-anchor="middle">${xlabel}</text>
    ${cursors.map(([key, color]) => `<circle class="cursor" r="4.5" data-cursor="${key}"${color ? ` style="fill:${color}"` : ''}/>`).join('')}
  </svg>`;
}
const samples = (n, a, b, fn) => Array.from({ length: n + 1 }, (_, i) => { const x = a + (b - a) * i / n; return [x, fn(x)]; });
const area = (R, pts) => `<path d="M${CH.sx(pts[0][0], R.x0, R.x1)},${CH.sy(0, R.y0, R.y1)}${pts.map(([x, y]) => `L${CH.sx(x, R.x0, R.x1).toFixed(1)},${CH.sy(y, R.y0, R.y1).toFixed(1)}`).join('')}L${CH.sx(pts[pts.length - 1][0], R.x0, R.x1)},${CH.sy(0, R.y0, R.y1)}Z" style="fill:${COLOR.blueLo};stroke:none"/>`;

// chart ranges, shared with the live cursors in main.js
export const R = {
  charge: { x0: 0, x1: 100, y0: 0, y1: 800 },
  gap: { x0: 0, x1: 10, y0: 0, y1: 20 },
  sph: { x0: 0, x1: 25, y0: 0, y1: 2500 },
  cyl: { x0: 0, x1: 10, y0: 0, y1: 5000 },
  fill: { x0: 0, x1: 800, y0: 0, y1: 120 },
  slab: { x0: 0, x1: 1, y0: 0, y1: 2500 },
  energy: { x0: 0, x1: 1, y0: 0, y1: 3.5 },
  probe: { x0: -28, x1: 28, y0: 0, y1: 3500 },
};
const RS = R.sph, RC = R.cyl;
const sphCurve = samples(120, 0, 25, r => M.sphE(r / 100)), cylCurve = samples(200, 0, 10, r => M.cylE(r / 100));
const S = M.SER, PA = M.PAR, u = x => (x * 1e6).toFixed(0);

// a bar chart of the charge on each capacitor, series against parallel
const qBars = (() => {
  const bars = [['C₁', S.Q1, 0], ['C₂', S.Q2, 1], ['C₁', PA.Q1, 3], ['C₂', PA.Q2, 4]], base = 140, top = 24, max = 40e-6, bw = 46, x0 = 70;
  return `<svg class="chart" viewBox="0 0 ${W} ${H + 10}" role="img" aria-label="每個電容器上的電荷,串聯與並聯">
    <line class="zero" x1="${x0 - 20}" x2="${x0 + 5.6 * (bw + 16)}" y1="${base}" y2="${base}"/>
    ${bars.map(([n, q, i]) => { const h = (base - top) * q / max, x = x0 + i * (bw + 16); return `<rect class="bar" x="${x}" y="${base - h}" width="${bw}" height="${h}"/><text class="ax" x="${x + bw / 2}" y="${base - h - 6}" text-anchor="middle">${u(q)} µC</text><text class="lab" x="${x + bw / 2}" y="${base + 16}" text-anchor="middle">${n}</text>`; }).join('')}
    <text class="ax" x="${x0 + (bw + 16) - 8}" y="${base + 32}" text-anchor="middle">串聯:Q 相同</text>
    <text class="ax" x="${x0 + 3.5 * (bw + 16) + bw / 2}" y="${base + 32}" text-anchor="middle">並聯:Q 相加</text>
  </svg>`;
})();

const dielTable = `<table class="data">${[0, 2, 4, 6].map(i => `<tr><td>${M.DIELECTRICS[i][0]}</td><td>${M.DIELECTRICS[i][1]}</td><td>${M.DIELECTRICS[i + 1][0]}</td><td>${M.DIELECTRICS[i + 1][1]}</td></tr>`).join('')}</table>`;
const full = { iso: M.slab(1, false), con: M.slab(1, true) };

const steps = rows => `<table class="data eqs">${rows.map(([e, n]) => `<tr><td>${e}</td><td>${n}</td></tr>`).join('')}</table>`;

export const PAGES = [
  {
    kicker: "第 12 章", title: "電容器", sub: "分離儲存的電荷",
    body: `
      <p class="lede"><b>電容器</b>是由兩個分開的導體組成。電池把電荷從一個導體移到另一個,留下 +<i>Q</i> 和 −<i>Q</i>,並在兩者之間形成電場。</p>
      <p>電壓加倍,電荷也加倍。兩者的比值,也就是<b>電容</b>,保持不變:</p>
      <div class="eq">${tex(String.raw`C = \frac{Q}{\Delta V}`)}</div>
      <p>單位是法拉(1 F = 1 C/V),永遠不為負。它只取決於<b>幾何形狀</b>和間隙中的材料。這些極板是邊長 20 cm 的正方形,相距 5 cm:<i>C</i> = ${pF(M.C0)} pF。</p>
      <div class="charts">${chart({ ...R.charge, xlabel: "ΔV (V)", ylabel: "Q (pC)", cursors: [['charge']], label: "電荷與電壓的關係:斜率為 C 的一條直線",
        series: [{ pts: [[0, 0], [100, M.Q0 * 1e12]], tag: [58, M.C0 * 58e12 - 190, `斜率 = C = ${pF(M.C0)} pF`] }] })}</div>
      <p class="hintline">每一對 ± 畫一條電場線。點擊極板。依比例繪製。</p>`,
    cam: { target: [ST.plates, 1.4, 0], az: 24, el: 16, dist: 10.5 }, lit: 'plates', scene: 'plates', look: {},
    fig: "可調高調低的電池",
  },
  {
    kicker: '12.1', title: "平行板", sub: "先用高斯定律,再求 ΔV,最後求 C",
    body: `
      <p class="lede">每次都是三個步驟:用高斯定律求 <i>E</i>,用積分求 Δ<i>V</i>,${tex.inline(String.raw`C = Q/\Delta V`)}。</p>
      ${steps([
        [`${tex.inline(String.raw`EA = \sigma A/\varepsilon_0`)}`, 'pillbox'],
        [`${tex.inline(String.raw`E = \sigma/\varepsilon_0 = Q/\varepsilon_0 A`)}`, 'uniform'],
        [`${tex.inline(String.raw`\Delta V = -\int_d^0 E\,ds = Ed`)}`, "E 為定值"],
        [`${tex.inline(String.raw`C = Q/\Delta V = \boldsymbol{\varepsilon_0 A/d}`)}`, "Q 約掉"],
      ])}
      <p>間距改變時 <i>Q</i> 固定:<i>E</i> 保持 ${f(M.E0, 0)} V/m,Δ<i>V</i> = <i>Ed</i> 增大,<i>C</i> 依 ${tex.inline(String.raw`1/d`)} 減小。</p>
      <div class="charts">${chart({ ...R.gap, xlabel: "間距 d (cm)", ylabel: "C (pF)", cursors: [['gap']], label: "電容與間距的關係",
        series: [{ pts: samples(80, 1.8, 10, d => M.cPlate(M.PLATE.A, d / 100) * 1e12) }] })}</div>
      <p class="hintline">點擊高斯圓柱面,可將它拉出。</p>`,
    cam: { target: [ST.pillbox, 1.45, 0], az: 24, el: 15, dist: 11 }, lit: 'pillbox', scene: 'gap', look: {},
    fig: "電荷相同,間距改變",
  },
  {
    kicker: '12.2', title: "兩個球", sub: "球殼內的一個球",
    body: `
      <p class="lede">一個球(<i>a</i> = ${M.SPH.a * 100} cm,+<i>Q</i>)位於球殼(<i>b</i> = ${M.SPH.b * 100} cm,−<i>Q</i>)內,並沿中間剖開。</p>
      ${steps([
        [`${tex.inline(String.raw`E\cdot 4\pi r^2 = Q/\varepsilon_0`)}`, `Gauss, ${tex.inline(String.raw`a < r < b`)}`],
        [`${tex.inline(String.raw`\Delta V = -\int_b^a Q\,dr/4\pi\varepsilon_0 r^2`)}`, tex.inline(String.raw`E\cdot ds = E\,dr`)],
        [`&nbsp;&nbsp;&nbsp;&nbsp;${tex.inline(String.raw`= Q(b - a)/4\pi\varepsilon_0 ab`)}`, ''],
        [`${tex.inline(String.raw`C = \boldsymbol{4\pi\varepsilon_0 ab/(b - a)}`)}`, `${pF(M.SPH.C)} pF`],
      ])}
      <p>當 <i>b</i> → ∞ 時,<i>C</i> → 4πε<sub>0</sub><i>a</i>,即單獨一個球。陰影部分:Δ<i>V</i> = ${M.V0} V。</p>
      <div class="charts">${chart({ ...RS, xlabel: "r (cm)", ylabel: "E (V/m)", cursors: [['sph']], label: "電場與半徑的關係,間隙之外為零", under: area(RS, sphCurve.filter(([r]) => r >= 10 && r <= 20)), series: [{ pts: sphCurve }] })}</div>
      <p class="hintline">點擊以打開球殼。箭頭:每 kV/m 為 2 cm。</p>`,
    cam: { target: [ST.sphere, 2.2, 0], az: 14, el: 12, dist: 17 }, lit: 'sphere', scene: 'sphere', look: {},
    fig: "兩球殼之間 E ∝ 1/r²",
  },
  {
    kicker: '12.3', title: "兩個圓柱", sub: "圓管內的一根圓柱",
    body: `
      <p class="lede">一根圓柱(<i>a</i> = ${M.CYL.a * 100} cm)位於圓管(<i>b</i> = ${M.CYL.b * 100} cm)內,長度 <i>L</i> = ${M.CYL.L * 100} cm:一條短的同軸電纜。</p>
      ${steps([
        [`${tex.inline(String.raw`E\cdot 2\pi rL = Q/\varepsilon_0`)}`, "高斯定律,只算側面"],
        [`${tex.inline(String.raw`\Delta V = -\int_b^a Q\,dr/2\pi\varepsilon_0 rL`)}`, tex.inline(String.raw`E\cdot ds = E\,dr`)],
        [`&nbsp;&nbsp;&nbsp;&nbsp;${tex.inline(String.raw`= (Q/2\pi\varepsilon_0 L)\ln(b/a)`)}`, tex.inline(String.raw`\int dr/r = \ln r`)],
        [`${tex.inline(String.raw`C = \boldsymbol{2\pi\varepsilon_0 L/\ln(b/a)}`)}`, `${pF(M.CYL.C)} pF`],
      ])}
      <p><i>E</i> ∝ ${tex.inline(String.raw`1/r`)},比 ${tex.inline(String.raw`1/r^{2}`)} 更平緩,所以才會出現對數。<i>C</i> ∝ 長度:每公尺 ${f(M.CYL.C / M.CYL.L * 1e12, 0)} pF。</p>
      <div class="charts">${chart({ ...RC, xlabel: "r (cm)", ylabel: "E (V/m)", cursors: [['cyl']], label: "同軸圓柱的電場與半徑的關係", under: area(RC, cylCurve.filter(([r]) => r >= 2 && r <= 8)), series: [{ pts: cylCurve }] })}</div>
      <p class="hintline">點擊以滑開圓管。箭頭:每 kV/m 為 1 cm。</p>`,
    cam: { target: [ST.coax, 1.5, 0], az: 16, el: 14, dist: 14 }, lit: 'coax', scene: 'coax', look: {},
    fig: "圓管內 E ∝ 1/r",
  },
  {
    kicker: '12.4', title: "儲存的能量", sub: "充電所做的功",
    body: `
      <p class="lede">每一小份 <i>dq</i> 要逆著已存在的電場,從 − 板搬到 + 板,跨過 ${tex.inline(String.raw`\Delta V = q/C`)}。最初幾份不費力;最後幾份要克服完整的 ${M.V0} V。</p>
      <div class="eq">${tex(String.raw`U = \int_0^Q \frac{q}{C}\,dq = \frac{Q^2}{2C}`)}</div>
      <p>= ½<i>Q</i>Δ<i>V</i> = ½<i>C</i>Δ<i>V</i><sup>2</sup>:即直線下方的三角形面積,這裡是 ${f(M.U0 * 1e9, 1)} nJ。能量儲存在電場中,其<b>能量密度</b>(J/m³)為</p>
      <div class="eq">${tex(String.raw`u = \tfrac12\varepsilon_0 E^2`)}</div>
      <div class="charts">${chart({ ...R.fill, xlabel: "已移動的電荷 q (pC)", ylabel: "ΔV (V)", cursors: [['fill']], label: "電壓與已移動電荷的關係;曲線下的面積就是儲存的能量",
        under: `<path data-area="fill" style="fill:${COLOR.blueLo}"/>`, series: [{ pts: [[0, 0], [800, 800e-12 / M.C0]] }] })}</div>
      <p class="live" id="filllive"></p>
      <p class="hintline">間隙中的藍色隨 u 變深。點擊極板。</p>`,
    cam: { target: [ST.energy + 0.4, 1.45, 0], az: 24, el: 14, dist: 12 }, lit: 'energy', scene: 'energy', look: {},
    fig: "一點一點地充電",
  },
  {
    kicker: '12.5', title: "串聯與並聯", sub: "Q 相同,或 ΔV 相同",
    body: `
      <p class="lede">${M.CIRC.C1 * 1e6} µF 與 ${M.CIRC.C2 * 1e6} µF 接在 ${M.CIRC.V} V 上。極板面積依 <i>C</i> 成比例繪製;一個記號代表 2 µC。</p>
      <table class="data cols">
        <tr><th>串聯</th><th>並聯</th></tr>
        <tr><td>各自的 <i>Q</i> 相同</td><td>各自的 Δ<i>V</i> 相同</td></tr>
        <tr><td>${tex.inline(String.raw`\Delta V = \Delta V_1 + \Delta V_2`)}</td><td>${tex.inline(String.raw`Q = Q_1 + Q_2`)}</td></tr>
        <tr><td>${tex.inline(String.raw`1/C_\text{eq} = 1/C_1 + 1/C_2`)}</td><td>${tex.inline(String.raw`C_\text{eq} = C_1 + C_2`)}</td></tr>
        <tr><td>${f(S.C * 1e6)} µF:${f(S.V1, 0)} V + ${f(S.V2, 0)} V</td><td>${f(PA.C * 1e6, 0)} µF:${u(PA.Q1)} + ${u(PA.Q2)} µC</td></tr>
      </table>
      <p>串聯時,兩者之間的導線是一個電中性的孤立導體:一端有 +<i>Q</i>,另一端就有 −<i>Q</i>。電容較小的分到較多電壓;並聯時,電容較大的分到較多電荷。</p>
      <div class="charts">${qBars}</div>
      <p class="hintline">點擊電路,查看其電荷與電壓。</p>`,
    cam: { target: [ST.circuits, 1.6, 0], az: 16, el: 9, dist: 19 }, lit: 'series', scene: 'circuits', look: {},
    fig: "2 µF 與 4 µF 接在 9 V 上",
  },
  {
    kicker: '12.6', title: "介電質", sub: "間隙中的絕緣體",
    body: `
      <p class="lede">間隙中的絕緣體會<b>極化</b>:每個分子偶極受到力矩 τ = <i>p</i>×<i>E</i> = <i>pE</i> sin θ,並轉向 <i>U</i> = −<i>p</i>·<i>E</i> 的方向,即能量最低處。</p>
      <p>排列整齊的兩端在表面留下<b>束縛電荷</b>;它的電場 <i>E</i><sub>ind</sub> 與極板的電場方向相反:</p>
      <div class="eq">${tex(String.raw`E = E_0 - E_\text{ind} = \frac{E_0}{\kappa}`)}</div>
      <p>當 <i>Q</i> 固定時,Δ<i>V</i> 減為原來的 1/κ,而 ${tex.inline(String.raw`C = \kappa\varepsilon_0A/d`)} 增為 κ 倍,κ ≥ 1。</p>
      ${dielTable}
      <div class="charts">${chart({ ...R.slab, xlabel: "間隙被填滿的比例", ylabel: "E (V/m)", cursors: [['slab']], label: "電場與介電質板插入程度的關係",
        series: [{ pts: samples(60, 0, 1, x => M.slab(x, false).E) }], marks: [[1, full.iso.E, `E₀/κ`, -46, -8]] })}</div>`,
    cam: { target: [ST.slab, 1.85, 0], az: 26, el: 13, dist: 11.5 }, lit: 'slab', scene: 'slab', look: {},
    fig: "κ = 3 的介電質板,極板孤立",
  },
  {
    kicker: '12.7', title: "接上或不接", sub: "電池使何者保持不變",
    body: `
      <p class="lede">部分插入時,介電質板與旁邊的空氣相當於兩個並聯的電容器:<i>C</i> = <i>C</i><sub>0</sub>(1 + (κ − 1)<i>x</i>);插入一半時,${tex.inline(String.raw`C_0/2 \cdot (1 + \kappa)`)}。</p>
      <table class="data">
        <tr><th>介電質板完全插入</th><th>接上電池</th><th>斷開電池</th></tr>
        <tr><td>保持不變</td><td>Δ<i>V</i> = ${M.V0} V</td><td><i>Q</i> = ${f(M.Q0 * 1e12, 0)} pC</td></tr>
        <tr><td><i>Q</i></td><td>${tex.inline(String.raw`\kappa Q_0 = ${f(full.con.Q * 1e12, 0)}\ \text{pC}`)}</td><td><i>Q</i><sub>0</sub></td></tr>
        <tr><td>Δ<i>V</i>、<i>E</i></td><td>不變</td><td>÷ κ(${f(full.iso.V, 1)} V)</td></tr>
        <tr><td><i>U</i></td><td>× κ(${f(full.con.U * 1e9, 1)} nJ)</td><td>÷ κ(${f(full.iso.U * 1e9, 1)} nJ)</td></tr>
      </table>
      <p>接上電池時,電荷流入介電質板所在之處;電池所做的功 Δ<i>V</i>·Δ<i>Q</i> 是儲存能量增加量的兩倍。不論哪種情況,極板都會把介電質板拉進去。</p>
      <div class="charts">${chart({ ...R.energy, xlabel: "間隙被填滿的比例", ylabel: "U / U₀", cursors: [['enA'], ['enB', GREY]], label: "儲存的能量與填滿比例的關係,分接上電池與斷開電池兩種情況",
        series: [{ pts: samples(60, 0, 1, x => M.slab(x, true).U / M.U0), tag: [0.3, 1.75, 'connected'] }, { pts: samples(60, 0, 1, x => M.slab(x, false).U / M.U0), color: GREY, tag: [0.6, 0.55, 'disconnected'] }] })}</div>
      <p class="hintline">點擊任一個電容器。</p>`,
    cam: { target: [ST.compare, 1.75, 0], az: 24, el: 11, dist: 16.5 }, lit: 'battery', scene: 'compare', look: {},
    fig: "電池接上(左)、斷開(右)",
  },
  {
    kicker: '12.8', title: "導體", sub: "處於靜電平衡",
    body: `
      <p class="lede">一個不帶電的金屬球置於 ${M.COND.E0} V/m 的電場中。它的自由電子會漂移,直到自身產生的電場在內部抵消外部電場。於是:</p>
      <ul class="rules">
        <li>金屬內部處處 <i>E</i> = 0;</li>
        <li>任何電荷都在表面上;</li>
        <li>緊貼表面外側,<i>E</i> ⊥ 表面,且 ${tex.inline(String.raw`E = \sigma/\varepsilon_0`)};</li>
        <li>整個導體是同一個電位。</li>
      </ul>
      <p>這裡 σ = 3ε<sub>0</sub><i>E</i><sub>0</sub> cos θ,總和為零;在兩極處 <i>E</i> = 3<i>E</i><sub>0</sub>。厚度為 <i>t</i> 的金屬板放入電容器中,會留下兩個串聯的間隙:${tex.inline(String.raw`C = \varepsilon_0A/(d - t)`)}。</p>
      <div class="charts">${chart({ ...R.probe, xlabel: "沿軸線 (cm)", ylabel: "E (V/m)", cursors: [['probe']], label: "穿過球心的軸線上的電場",
        series: [{ pts: samples(160, -28, -10.0001, x => M.condAxisE(x / 100)) }, { pts: [[-10, 0], [10, 0]] }, { pts: samples(160, 10.0001, 28, x => M.condAxisE(x / 100)) }] })}</div>
      <p class="hintline">點擊金屬球以剖開。電場線由模型描繪。</p>`,
    cam: { target: [ST.conductor, 1.8, 0], az: 40, el: 10, dist: 19 }, lit: 'conductor', scene: 'conductor', look: {},
    fig: "電場中的不帶電金屬球",
  },
];

// ---------- click a scene: what it breaks into ----------
const sph = r => [["高斯面半徑 r", `${f(r * 100, 1)} cm`], ["E(r) = Q/4πε₀r²", `${f(M.sphE(r), 0)} V/m`], ["通量 E·4πr²", `${f(M.sphE(r) * 4 * Math.PI * r * r, 1)} V·m`], ['Q/ε₀', `${f(M.SPH.Q / M.EPS0, 1)} V·m`]];
export const PLATES = {
  plates: { text: `每塊極板單獨產生的電場為 σ/2ε₀,從 + 板向外、朝 − 板指入(灰色)。在兩板之間,兩者方向相同,相加為 σ/ε₀。在兩板之外,兩者方向相反而抵消。這就是電場全部集中在間隙中的原因。`,
    facts: s => { const r = M.charging(s.charge.t); return [['ΔV', `${f(r.V, 1)} V`], ["Q = CΔV", `${f(r.Q * 1e12, 0)} pC`], ["每片極板 σ/2ε₀", `${f(r.E / 2, 0)} V/m`], ["兩板之間:相加", `${f(r.E, 0)} V/m`], ["兩板之外:相減", "0 V/m"]]; } },
  pillbox: { text: `圓柱面跨在 + 板兩側。它的外側端面處電場為零,側面與電場平行,所以唯一的通量來自間隙中的那個端面:E·A。內部的電荷是 σA。高斯定律:EA = σA/ε₀。`,
    facts: s => { const r = M.gapScene(s.gap.t), A = M.PILLBOX.A; return [["端面面積 A", `${f(A * 1e4, 1)} cm²`], ["通量 E·A", `${f(r.E * A, 3)} V·m`], ['q_enc/ε₀', `${f(M.Q0 / M.PLATE.A * A / M.EPS0, 3)} V·m`], ["間距 d", `${f(r.d * 100, 1)} cm`], ["ΔV = Ed", `${f(r.V, 0)} V`], ["C = ε₀A/d", `${pF(r.C)} pF`]]; } },
  sphere: { text: `打開後,球殼顯示出內球,以及兩者之間的高斯球面。不論半徑多大,通過它的通量都是同樣的 Q/ε₀,所以 E 隨 1/r² 減小。`,
    facts: s => sph(M.gaussR(s.sweep.t, M.SPH.a, M.SPH.b)) },
  coax: { text: `移開圓管後,可以看到圓柱棒與高斯圓柱面。通量只從彎曲的側面穿出,面積為 2πrL,所以 E = Q/2πε₀rL,隨 1/r 減小。`,
    facts: s => { const r = M.gaussR(s.sweep.t, M.CYL.a, M.CYL.b); return [["高斯面半徑 r", `${f(r * 100, 1)} cm`], ['E(r)', `${f(M.cylE(r), 0)} V/m`], ["通量 E·2πrL", `${f(M.cylE(r) * 2 * Math.PI * r * M.CYL.L, 1)} V·m`], ['Q/ε₀', `${f(M.CYL.Q / M.EPS0, 1)} V·m`], ['C', `${pF(M.CYL.C)} pF`]]; } },
  energy: { text: `能量分布在整個間隙的體積 A × d 中,密度為 u = ½ε₀E²。把兩者相乘,就會得回 ½CΔV²。`,
    facts: s => { const r = M.filling(s.fill.t), vol = M.PLATE.A * M.PLATE.d; return [['E', `${f(r.E, 0)} V/m`], ["u = ½ε₀E²", `${f(r.u * 1e6, 2)} µJ/m³`], ["體積 Ad", `${f(vol * 1e6, 0)} cm³`], ['u·Ad', `${f(r.u * vol * 1e9, 2)} nJ`], ['Q²/2C', `${f(r.U * 1e9, 2)} nJ`]]; } },
  series: { text: `電池讓 ${u(S.Q)} µC 的電荷繞迴路移動。中間的兩塊極板與它們之間的導線形成一個電中性的孤立導體:一側是 −${u(S.Q)} µC,另一側是 +${u(S.Q)} µC。每個電容器的電壓是 Q/C,兩者相加為 ${M.CIRC.V} V。`,
    facts: () => [['C_eq', `${f(S.C * 1e6)} µF`], ["各帶電荷 Q", `${u(S.Q)} µC`], ["ΔV₁ = Q/C₁", `${f(S.V1, 1)} V`], ["ΔV₂ = Q/C₂", `${f(S.V2, 1)} V`], ["能量 ½C_eqV²", `${f(S.U * 1e6, 0)} µJ`]] },
  parallel: { text: `兩個電容器都直接跨接在電池兩端,所以各自承受完整的 ${M.CIRC.V} V。每個電容器儲存 Q = CΔV,電池供應的是兩者的總和。`,
    facts: () => [['C_eq', `${f(PA.C * 1e6, 0)} µF`], ["各自的 ΔV", `${M.CIRC.V} V`], ["Q₁ = C₁ΔV", `${u(PA.Q1)} µC`], ["Q₂ = C₂ΔV", `${u(PA.Q2)} µC`], ["能量 ½C_eqV²", `${f(PA.U * 1e6, 0)} µJ`]] },
  slab: { text: `在介電質板中:單靠極板上的自由電荷會產生 E₀(灰色,右側)。介電質板表面的束縛電荷產生 E_ind(灰色,左側)。剩下的就是 E(藍色),它在介電質板內與旁邊的空氣中相同,因為兩處跨越的 ΔV 相同。`,
    facts: s => { const x = M.fillOf(s.slide.t), r = M.slab(x, false); return [["插入介電質板", `${f(x * 100, 0)} %`], ["E₀ = σ_free/ε₀(介電質板部分)", `${f(r.Efree, 0)} V/m`], ["E_ind = σ_bound/ε₀", `${f(r.Eind, 0)} V/m`], ["E = E₀ − E_ind", `${f(r.E, 0)} V/m`], ['ΔV', `${f(r.V, 1)} V`], ['C', `${pF(r.C)} pF`]]; } },
  battery: { text: `電池使 ΔV 維持在 ${M.V0} V,所以 E = ΔV/d 不會改變。當介電質板進入時,電荷會流入與它相對的極板,直到那裡的電荷增為 κ 倍。`,
    facts: s => { const r = M.slab(M.fillOf(s.slide.t), true); return [['C', `${pF(r.C)} pF`], ['Q', `${f(r.Q * 1e12, 0)} pC`], ['ΔV', `${f(r.V, 1)} V`], ['E', `${f(r.E, 0)} V/m`], ['U', `${f(r.U * 1e9, 1)} nJ`]]; } },
  isolated: { text: `沒有電荷能流入或流出,所以 Q 不變。電荷向介電質板移動,間隙中各處的電場減小,ΔV 也隨之減小。`,
    facts: s => { const r = M.slab(M.fillOf(s.slide.t), false); return [['C', `${pF(r.C)} pF`], ['Q', `${f(r.Q * 1e12, 0)} pC`], ['ΔV', `${f(r.V, 1)} V`], ['E', `${f(r.E, 0)} V/m`], ['U', `${f(r.U * 1e9, 1)} nJ`]]; } },
  conductor: { text: `剖開後:內部沒有電荷,也沒有電場,電荷只在表面。金屬中任何位置的高斯面上 E = 0,所以它不包圍任何電荷。空心球殼也是如此,這就是金屬盒能屏蔽內部的原因。`,
    facts: s => { const x = M.probeX(s.clock); return [["探測位置", `${f(x * 100, 1)} cm`], ["該處的 E", `${f(M.condAxisE(x), 0)} V/m`], ["內部的 E", "0 V/m"], ["兩極處的 σ", `±${f(M.condSigma(0) * 1e9, 1)} nC/m²`], ["兩極處的 E = σ/ε₀", `${f(M.condSigma(0) / M.EPS0, 0)} V/m`]]; } },
};
