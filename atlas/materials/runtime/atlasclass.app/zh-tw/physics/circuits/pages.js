// Chapter 13, page by page (after the AP Physics C E&M organizer, Units 5 and 6). Text and a chart
// on the left page; on the right, the camera, the lit scene and what is shown. Numbers from model.js.
import * as M from './model.js';
import { STATIONS, HS, MAG, SPEEDUP, LEN_SCALE, K_DOT } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 2) => (x < -1e-12 ? '−' : '') + Math.abs(x).toFixed(n);
const sci = (x, n = 2) => { const e = Math.floor(Math.log10(Math.abs(x))); return `${(x / 10 ** e).toFixed(n)} × 10<sup>${e < 0 ? '−' : ''}${Math.abs(e)}</sup>`; };
const heightNote = `高度:每格代表 ${f(1 / HS, 0)} V。`;

// ---------- small SVG charts for the left page ----------
const W = 420, H = 170, P = { l: 44, r: 14, t: 16, b: 30 };
export const CH = { sx: (x, x0, x1) => P.l + (x - x0) / (x1 - x0) * (W - P.l - P.r), sy: (y, y0, y1) => P.t + (1 - (y - y0) / (y1 - y0)) * (H - P.t - P.b) };
function chart({ x0, x1, y0, y1, series, xlabel, ylabel, marks = [], vlines = [], cursors = [], label }) {
  const sx = x => CH.sx(x, x0, x1), sy = y => CH.sy(y, y0, y1);
  const paths = series.map(s => `<path class="${s.cls || 'curve'}" d="${s.pts.map(([x, y], i) => `${i ? 'L' : 'M'}${sx(x).toFixed(1)},${sy(Math.min(Math.max(y, y0), y1)).toFixed(1)}`).join('')}"/>` + (s.tag ? `<text class="lab" x="${sx(s.tag[0]) + 4}" y="${sy(s.tag[1]) - 6}">${s.tag[2]}</text>` : '')).join('');
  const vl = vlines.map(([x, t]) => `<line class="grid" x1="${sx(x)}" x2="${sx(x)}" y1="${P.t}" y2="${H - P.b}"/><text class="ax" x="${sx(x)}" y="${H - 9}" text-anchor="middle">${t}</text>`).join('');
  const mk = marks.map(([x, y, t, dx = 6, dy = 14]) => `<circle class="mark" cx="${sx(x)}" cy="${sy(y)}" r="3.5"/><text class="ax" x="${sx(x) + dx}" y="${sy(y) + dy}">${t}</text>`).join('');
  const cs = cursors.map(c => `<circle class="cursor" r="4.5" cx="-20" cy="-20" data-cursor="${c}"/>`).join('');
  return `<svg class="chart" viewBox="0 0 ${W} ${H}" role="img" aria-label="${label}">
    <rect class="frame" x="${P.l}" y="${P.t}" width="${W - P.l - P.r}" height="${H - P.t - P.b}"/>${vl}${paths}${mk}
    <text class="ax" x="${P.l - 6}" y="${sy(y1) + 4}" text-anchor="end">${y1}</text><text class="ax" x="${P.l - 6}" y="${sy(y0) + 4}" text-anchor="end">${y0}</text>
    <text class="ax" x="${P.l}" y="${H - 9}">${x0}</text><text class="ax" x="${W - P.r}" y="${H - 9}" text-anchor="end">${x1}</text>
    <text class="lab" x="${P.l + 6}" y="${P.t + 13}">${ylabel}</text><text class="ax" x="${(P.l + W - P.r) / 2 + 40}" y="${H - 9}" text-anchor="middle">${xlabel}</text>
    ${cs}
  </svg>`;
}
const curve = (fn, a, b, n = 120) => Array.from({ length: n + 1 }, (_, i) => { const x = a + (b - a) * i / n; return [x, fn(x)]; });
// chart ranges, shared with main.js for the live cursors
export const R = {
  drude: { x0: 0, x1: 4, y0: 0, y1: 2.4 },
  res: { x0: 0, x1: 2, y0: 0, y1: 12 },
  energy: { x0: 0, x1: M.BULB.run, y0: 0, y1: 60 },
  term: { x0: 0, x1: 6, y0: 0, y1: 12 },
  pload: { x0: 0, x1: 8, y0: 0, y1: 20 },
  rc: { x0: 0, x1: M.RC.cycle, y0: -100, y1: 100 },
};

const { CU, RC } = M;
const ohmI = M.OHM.E / M.OHM.R, bulbI = M.BULB.E / M.BULB.R, bulbP = bulbI * M.BULB.E;
const kr = M.solve(M.KIRCH.edges, 'bl'), kI = n => M.edgeI(M.KIRCH, kr, n), kd = M.solve(M.kirchEdges(false), 'bl');

export const PAGES = [
  {
    kicker: "第 13 章", title: "電流", sub: "移動中的電荷",
    body: `
      <p class="lede">電池使兩個端點保持固定的電位差。用導線把它們接起來,金屬內部的電場會推動自由電荷移動,這就是<b>電流</b>。</p>
      <div class="eq">${tex(String.raw`I = \frac{dq}{dt} = nqAv_d,\quad J = \frac{I}{A} = nqv_d = \sigma E`)}</div>
      <p>1 A = 1 C/s,是以<i>正</i>電荷移動來計算的;電子則朝相反方向漂移。長度為 Δ<i>x</i> = <i>v</i><sub>d</sub>Δ<i>t</i> 的一段導線含有 <i>nqA</i>Δ<i>x</i> 的電荷,這些電荷在 Δ<i>t</i> 內全部通過截面 <i>A</i>。一般而言,${tex.inline(String.raw`I = \int \vec{J}\cdot d\vec{A}`)}。</p>
      <table class="data">
        <tr><td>1 mm² 銅線中通過 1 A:<i>n</i></td><td>${sci(CU.n, 1)} m⁻³</td></tr>
        <tr><td>漂移速率 <i>v</i><sub>d</sub></td><td>${f(CU.vd * 1e3, 3)} mm/s</td></tr>
      </table>
      <p>每個電子加速後撞上離子而停下,再重新加速(杜德模型),平均速率為 <i>v</i><sub>d</sub>:每公尺需要 ${f(CU.hours, 1)} 小時。燈卻會立刻亮起,因為電場沿著導線瞬間傳遍。</p>
      <div class="charts">${chart({ ...R.drude, xlabel: "時間(碰撞)", ylabel: "單一電子的速率 / v_d", cursors: ['drude'], label: "單一電子的鋸齒形速率變化,其平均即為漂移速率",
        series: [{ pts: curve(t => M.drudeV(t, 1, 1), 0, 3.999, 400) }, { cls: 'trend', pts: [[0, 1], [4, 1]], tag: [3.25, 1, 'v_d'] }] })}</div>
      <p class="hintline">點擊導線,可看到通過 <i>A</i> 的那一段。圖為實物的 ${MAG} 倍;漂移速度比實際快 ${SPEEDUP} 倍。</p>`,
    cam: { target: [STATIONS.wire, 0.95, 0], az: -16, el: 14, dist: 21 }, lit: 'wire', scene: 'wire', look: {},
    fig: "電子逆著電流方向漂移",
  },
  {
    kicker: '13.1', title: "電阻", sub: "又長又細,電阻較大",
    body: `
      <p class="lede"><b>電阻</b> ${tex.inline(String.raw`R = \frac{\Delta V}{I}`)},單位是歐姆(V/A),表示讓電流通過某物有多困難。</p>
      <div class="eq">${tex(String.raw`R = \frac{\rho L}{A} = \frac{L}{\sigma A}`)}</div>
      <p>材料決定<b>電阻率</b> ${tex.inline(String.raw`\rho = \frac{1}{\sigma}`)}(銅 ${sci(M.RHO.copper, 2)},鎳鉻合金 ${sci(M.RHO.nichrome, 2)} Ω·m);形狀決定 <i>L</i>/<i>A</i>。長度加倍:兩段串聯,<i>R</i> 加倍。直徑加倍:四條並排,<i>R</i> 變為四分之一。</p>
      <p>鎳鉻合金線,直徑 ${f(M.RES.dThin * 1e3, 1)} 與 ${f(M.RES.dThick * 1e3, 1)} mm,各接 1.5 V。兩者的載子漂移速率相同(相同的 ${tex.inline(String.raw`E = \frac{\Delta V}{L}`)});粗線的載子數是細線的四倍。</p>
      <div class="charts">${chart({ ...R.res, xlabel: "長度 L (m)", ylabel: "R (Ω)", cursors: ['thin', 'thick'], label: "兩種直徑的電阻與長度的關係",
        series: [{ pts: curve(M.rThin, 0, 2, 4), tag: [1.15, M.rThin(1.15), 'd'] }, { pts: curve(M.rThick, 0, 2, 4), tag: [1.5, M.rThick(1.5), '2d'] }] })}</div>
      <p class="hintline">點擊可把粗線分成四條。長度每公尺 ${LEN_SCALE * 100} cm;粗細經放大。</p>`,
    cam: { target: [STATIONS.resist - 0.5, 0.35, 0], az: -14, el: 30, dist: 15 }, lit: 'wires', scene: 'wires', look: {},
    fig: "同為 1.5 V,形狀不同",
  },
  {
    kicker: '13.2', title: "歐姆定律", sub: "V = IR",
    body: `      <p class="lede">對歐姆導體而言,通過它的電流與兩端電壓成正比;其比值就是電阻。</p>
      <p>從金屬中的歐姆定律 <i>J</i> = σ<i>E</i> 出發,沿導線有 ${tex.inline(String.raw`E = \frac{\Delta V}{L}`)}:</p>
      <div class="eq">${tex(String.raw`I = JA = \frac{\sigma A\,\Delta V}{L}\quad\Rightarrow\quad \Delta V = IR`)}</div>
      <p>${M.OHM.E} V 跨在 ${M.OHM.R} Ω 上,驅動 ${f(ohmI, 1)} A 的電流。每個點都畫在其電位的高度:電池把電荷抬升 ${M.OHM.E} V,理想導線保持水平,電阻則是一道下坡。順著電流通過電阻時,電位會<i>下降</i>。</p>
      <div class="charts">${chart({ x0: 0, x1: 9, y0: 0, y1: 3, xlabel: "ΔV (V)", ylabel: "I (A)", label: "3 歐姆電阻的電流與電壓關係圖:一條直線",
        series: [{ pts: [[0, 0], [9, 3]], tag: [6.6, 2.15, "斜率 1/R"] }], marks: [[M.OHM.E, ohmI, `${M.OHM.E} V,${f(ohmI, 1)} A`, 8, 14]] })}</div>
      <p class="hintline">點擊可查看電阻中的電場。${heightNote}</p>`,
    cam: { target: [STATIONS.ohm, 0.8, 0.1], az: -34, el: 16, dist: 14 }, lit: 'ohm', scene: 'ohm', look: { ohm: 1 },
    fig: "經過電池上升,經過電阻下降",
  },
  {
    kicker: '13.3', title: "功率", sub: "P = IΔV",
    body: `      <p class="lede">每庫侖電荷在電池中獲得 Δ<i>V</i> 焦耳的能量,並在電阻中以熱的形式釋放出來;在燈泡中還會以光的形式釋放。</p>
      <div class="eq">${tex(String.raw`P = \frac{dU}{dt} = I\,\Delta V = I^2R = \frac{\Delta V^2}{R}`)}</div>
      <p>後兩式用到 Δ<i>V</i> = <i>IR</i>:已知電流時(串聯)用 <i>I</i>²<i>R</i>,已知電壓時(並聯)用 ${tex.inline(String.raw`\frac{\Delta V^2}{R}`)}。單位:瓦特,即 J/s。</p>
      <table class="data">
        <tr><td>${tex.inline(String.raw`I\Delta V`)}</td><td>${tex.inline(String.raw`${f(bulbI, 2)}\ \text{A} \times ${M.BULB.E}\ \text{V} = ${f(bulbP, 1)}\ \text{W}`)}</td></tr>
        <tr><td>${tex.inline(String.raw`I^2R`)}</td><td>${tex.inline(String.raw`(${f(bulbI, 2)}\ \text{A})^2 \times ${M.BULB.R}\ \Omega = ${f(bulbI ** 2 * M.BULB.R, 1)}\ \text{W}`)}</td></tr>
        <tr><td>${tex.inline(String.raw`\Delta V^2/R`)}</td><td>${tex.inline(String.raw`(${M.BULB.E}\ \text{V})^2 / ${M.BULB.R}\ \Omega = ${f(M.BULB.E ** 2 / M.BULB.R, 1)}\ \text{W}`)}</td></tr>
      </table>
      <p>能量 <i>E</i> = <i>Pt</i>:每 ${M.BULB.run} s 為 ${f(bulbP * M.BULB.run, 0)} J。</p>
      <div class="charts">${chart({ ...R.energy, xlabel: "時間 (s)", ylabel: "能量 (J)", cursors: ['energy'], label: "傳遞的能量與時間的關係圖:斜率為 P 的一條直線", series: [{ pts: [[0, 0], [M.BULB.run, bulbP * M.BULB.run]], tag: [5.2, 25, "斜率 P = 6 W"] }] })}</div>
      <p class="hintline">點擊燈泡可取下玻璃罩。</p>`,
    cam: { target: [STATIONS.power, 0.25, 0.05], az: -14, el: 42, dist: 12.5 }, lit: 'bulb', scene: 'bulb', look: {},
    fig: "六瓦的熱與光",
  },
  {
    kicker: '13.4', title: "電動勢", sub: "真實的電池",
    body: `      <p class="lede"><b>電動勢</b> ℰ 是電池的化學反應賦予每庫侖電荷的能量。儘管名稱如此,它並不是力。</p>
      <p>真實的電池有<b>內電阻</b> <i>r</i>,電流在其內部會損失 <i>Ir</i>:</p>
      <div class="eq">${tex(String.raw`\Delta V_\text{terminal} = \mathcal{E} - Ir,\quad I = \frac{\mathcal{E}}{R + r}`)}</div>
      <p>這裡 ℰ = ${M.CELL.E} V,<i>r</i> = ${M.CELL.r} Ω,燈泡的 <i>R</i> 在 ${M.CELL.Rmin}–${M.CELL.Rmax} Ω 之間變化。電流越大,端電壓越低,而且 <i>I</i>²<i>r</i> 會使電池發熱。燈泡得到 ${tex.inline(String.raw`\frac{\mathcal{E}^2 R}{(R + r)^2}`)};在 <i>R</i> = <i>r</i> 時為 ${tex.inline(String.raw`\frac{dP}{dR} = 0`)},此時最亮:${tex.inline(String.raw`\frac{\mathcal{E}^2}{4r} = ${f(M.CELL.E ** 2 / (4 * M.CELL.r), 0)}\ \text{W}`)}。</p>
      <div class="charts">${chart({ ...R.pload, xlabel: "負載 R (Ω)", ylabel: "燈泡功率 (W)", cursors: ['pload'], vlines: [[M.CELL.r, 'r']], label: "負載功率與負載電阻的關係圖,在 R = r 時達到峰值",
        series: [{ pts: curve(M.loadP, 0, 8) }] })}</div>
      <p class="hintline">點擊電池可打開它。${heightNote}</p>`,
    cam: { target: [STATIONS.cell, 0.2, 0.05], az: -14, el: 42, dist: 14 }, lit: 'cell', scene: 'cell', look: {},
    fig: "電動勢 12 V,內電阻 2 Ω",
  },
  {
    kicker: '13.5', title: "串聯與並聯", sub: "同一路徑,或並排",
    body: `
      <p class="lede">在<b>串聯</b>中,電流只有一條路徑,因此通過每個電阻的電流相同,電壓則相加。在<b>並聯</b>中,每條支路都跨接在相同的兩點之間,因此電壓相同,電流則相加。</p>
      <div class="eq">${tex(String.raw`R_s = R_1 + R_2,\quad \frac{1}{R_p} = \frac{1}{R_1} + \frac{1}{R_2} + \cdots`)}</div>
      <table class="data cols">
        <tr><th>串聯,9 V</th><th>並聯,9 V</th></tr>
        <tr><td>${tex.inline(String.raw`R_\text{eq} = 2 + 4 = 6\ \Omega`)}</td><td>${tex.inline(String.raw`R_\text{eq} = ${f(M.parallelR([2, 4, 6]), 3)}\ \Omega`)}</td></tr>
        <tr><td>${tex.inline(String.raw`I = 9/6 = 1.5\ \text{A}`)}</td><td>${tex.inline(String.raw`I_1 = 9/2 = 4.5\ \text{A}`)}</td></tr>
        <tr><td>${tex.inline(String.raw`\Delta V_1 = 1.5 \times 2 = 3\ \text{V}`)}</td><td>${tex.inline(String.raw`I_2 = 9/4 = 2.25\ \text{A}`)}</td></tr>
        <tr><td>${tex.inline(String.raw`\Delta V_2 = 1.5 \times 4 = 6\ \text{V}`)}</td><td>${tex.inline(String.raw`I_3 = 9/6 = 1.5\ \text{A}`)}</td></tr>
        <tr><td>${tex.inline(String.raw`3 + 6 = 9\ \text{V}`)} ✓</td><td>${tex.inline(String.raw`I = 8.25\ \text{A}`)} ✓</td></tr>
      </table>
      <p>串聯的越多,<i>R</i><sub>eq</sub> 越大;並聯的越多,它越小,而且比最小的支路電阻還小。在並聯電路中,點在匯集各支路電流的導線上會加快。</p>
      <p class="hintline">點擊任一電路即可將它抬高。點的速度 ∝ 電流(並聯時每安培快 ${f(K_DOT.parallel / K_DOT.series, 1)} 倍)。</p>`,
    cam: { target: [STATIONS.sp + 0.07, 0.1, 0.1], az: -5, el: 50, dist: 20.5 }, lit: null, scene: 'sp', look: {},
    fig: "2 Ω 與 4 Ω;2、4 與 6 Ω",
  },
  {
    kicker: '13.6', title: "組合電路", sub: "先化簡,再逐步還原",
    body: `      <p class="lede">由串聯與並聯部分組成的電路,可以一步步化簡成一個等效電阻。然後再倒推出每個電壓與電流。</p>
      <ol class="rules">
        <li>R<sub>2</sub>、R<sub>4</sub>、R<sub>5</sub> 通過同一電流:串聯,4 + 2 + 2 = ${M.COMBO.R245} Ω。</li>
        <li>R<sub>3</sub> 與那個 ${M.COMBO.R245} Ω 跨接在相同的兩點之間:並聯,${tex.inline(String.raw`\frac{1}{\frac12 + \frac18} = ${f(M.COMBO.R2345, 1)}\ \Omega`)}。</li>
        <li>R<sub>1</sub> 與它串聯:<i>R</i><sub>eq</sub> = 2 + ${f(M.COMBO.R2345, 1)} = ${f(M.COMBO.Req, 1)} Ω,所以 <i>I</i> = 9/${f(M.COMBO.Req, 1)} = ${f(9 / M.COMBO.Req, 1)} A。</li>
      </ol>
      <table class="data">
        <tr><th>倒推</th><th>Δ<i>V</i></th><th><i>I</i></th></tr>
        <tr><td>R<sub>1</sub></td><td>${tex.inline(String.raw`2.5 \times 2 = 5\ \text{V}`)}</td><td>2.5 A</td></tr>
        <tr><td>R<sub>3</sub>(並聯部分)</td><td>${tex.inline(String.raw`9 - 5 = 4\ \text{V}`)}</td><td>${tex.inline(String.raw`4/2 = 2.0\ \text{A}`)}</td></tr>
        <tr><td>R<sub>2</sub>、R<sub>4</sub>、R<sub>5</sub></td><td>2, 1, 1 V</td><td>${tex.inline(String.raw`4/8 = 0.5\ \text{A}`)}</td></tr>
      </table>
      <p>每個階段都通過相同的 2.5 A:這就是「等效」的意思。(整理表寫成 R<sub>245</sub> = 10 Ω 與 3.667 Ω;依圖上標示,4 + 2 + 2 = 8 Ω。)</p>
      <p class="hintline">點擊完整電路 (1) 可將它升起。</p>`,
    cam: { target: [STATIONS.combo, 0.1, 0.15], az: -4, el: 56, dist: 27 }, lit: 'combo', scene: 'combo', look: {},
    fig: "五個電阻化為一個",
  },
  {
    kicker: '13.7', title: "克希何夫定律", sub: "電荷與能量守恆",
    body: `      <p class="lede">不同支路中有兩個電池時,無法化簡成單一電阻。克希何夫的兩條定律則永遠適用。</p>
      <ul class="rules"><li><b>節點定律</b>(電荷守恆):流入 = 流出。在 A 點,<i>I</i><sub>1</sub> = <i>I</i><sub>2</sub> + <i>I</i><sub>3</sub>。</li>
        <li><b>迴路定律</b>(能量守恆):繞任一迴路一圈,${tex.inline(String.raw`\sum \Delta V = 0`)}。電流通過電阻時為 −<i>IR</i>;通過電池由 − 到 + 時為 +ℰ。</li></ul>
      <div class="eq">${tex(String.raw`\text{1:}\quad -10I_1 - 5I_2 - 10I_1 + 12 = 0`)}</div>
      <div class="eq">${tex(String.raw`\text{2:}\quad -20I_3 + 6 - 20I_3 + 5I_2 = 0`)}</div>
      <p>所以 <i>I</i><sub>1</sub> = ${f(kI('R1'), 2)} A,<i>I</i><sub>2</sub> = ${f(kI('R5'), 2)} A,<i>I</i><sub>3</sub> = ${f(kI('R3'), 2)} A,與整理表的答案相同。這需要 6 V 電池的 + 極在下方,如這裡所畫。它的講義把 + 畫在上方:那麼迴路 2 中是 −6,<i>I</i><sub>3</sub> = ${f(kd.I[2], 3)} A,電流方向相反。</p>
      <p class="hintline">點擊可將它升起,並走過每個迴路。${heightNote}</p>`,
    cam: { target: [STATIONS.kirch, 0.3, 0.1], az: -8, el: 46, dist: 16 }, lit: 'kirch', scene: 'kirch', look: {},
    fig: "I₁ = I₂ + I₃;每個迴路 ΣΔV = 0",
  },
  {
    kicker: '13.8', title: "RC 電路", sub: "充電與放電",
    body: `      <p class="lede">在 <b>a</b> 時,電池透過 <i>R</i> 對電容器充電;在 <b>b</b> 時,電容器把電流推回 <i>R</i>,直到電放完為止。</p>
      <div class="eq">${tex(String.raw`\mathcal{E} - IR - \frac{q}{C} = 0,\quad I = \frac{dq}{dt}`)}</div><div class="eq">${tex(String.raw`q = \mathcal{E}C\left(1 - e^{-t/RC}\right)`)}</div>
      <p>(分開來看:${tex.inline(String.raw`\int \frac{dq}{\mathcal{E}C - q} = \int \frac{dt}{RC}`)}。)${tex.inline(String.raw`I = \frac{\mathcal{E}}{R}e^{-t/RC}`)}。τ = <i>RC</i> = ${f(RC.tau, 1)} s:經過一個 τ,<i>q</i> 達到 ℰ<i>C</i> = ${f(RC.Qmax * 1e3, 1)} mC 的 63.2%,<i>I</i> 降為 ℰ/<i>R</i> = ${f(RC.Imax * 1e3, 1)} mA 的 36.8%。放電時,<i>q</i> = <i>Q</i><sub>max</sub>e<sup>−<i>t</i>/<i>RC</i></sup>。</p>
      <p>電容器沒電時像一條導線;充滿時則像斷路。電池提供的 <i>Q</i>ℰ = ${f(RC.Qmax * RC.E * 1e3, 1)} mJ 中,一半儲存起來,一半變成熱。</p>
      <div class="charts">${chart({ ...R.rc, xlabel: "時間 (s)", ylabel: "最大值的百分比", cursors: ['rcq', 'rci'], vlines: [[RC.tau, 'τ'], [RC.Tch, 'b'], [RC.Tch + RC.tau, 'τ']],
        label: "充電與放電過程中,電荷與電流隨時間的變化",
        series: [{ cls: 'zero', pts: [[0, 0], [RC.cycle, 0]] }, { pts: curve(t => 100 * M.rc(t).Q / RC.Qmax, 0, RC.cycle - 1e-6, 400), tag: [3.5, 92, 'q'] },
          { cls: 'curve total', pts: curve(t => 100 * M.rc(t).I / RC.Imax, 0, RC.cycle - 1e-6, 400), tag: [3.4, 14, 'I'] }],
        marks: [[RC.tau, 63.2, '63.2%'], [RC.tau, 36.8, '36.8%', 6, -6]] })}</div>
      <p class="hintline">點擊可將它升起:Δ<i>V</i><sub>R</sub> 變小,Δ<i>V</i><sub>C</sub> 變大。</p>`,
    cam: { target: [STATIONS.rc, 0.25, 0.1], az: -10, el: 44, dist: 15 }, lit: 'rc', scene: 'rc', look: {},
    fig: "20 kΩ、100 µF:τ = 2.0 s",
  },
];

// ---------- click a scene: what it breaks into ----------
const vC = n => n.toFixed(2);
export const PLATES = {
  wire: { text: `藍色板塊是 <i>A</i> 與其上游距離 Δ<i>x</i> = <i>v</i><sub>d</sub>Δ<i>t</i> 之間的那段導線。其中每個電子都會在 Δ<i>t</i> 內通過 <i>A</i>,所以通過 <i>A</i> 的電荷是 <i>nqA</i>Δ<i>x</i>,電流是 <i>nqAv</i><sub>d</sub>。`,
    facts: () => { const dx = 1.5 / MAG, dt = dx / CU.vd, Q = CU.n * M.E_CH * CU.A * dx; return [["導體段長度 Δx", `${f(dx * 1e3, 2)} mm(畫成 1.5 單位)`], ["通過所需時間 Δt = Δx/v_d", `${f(dt, 1)} s`], ["其中的電荷 nqAΔx", `${f(Q, 1)} C`], ["I = Q/Δt", `${f(Q / dt, 2)} A`], ["兩次碰撞之間的時間", `${f(CU.tauC * 1e15, 0)} fs`]]; } },
  wires: { text: `粗導線分成四條細線,每一條都和細導線一樣。四條相同的路徑並排,在相同電壓下通過四倍的電流:電阻為四分之一。`,
    facts: s => { const L = M.resLength(s.clock); return [["長度 L", `${f(L)} m`], ["細:R = ρL/A", `${f(M.rThin(L))} Ω,I ${f(1.5 / M.rThin(L))} A`], ["粗:R/4", `${f(M.rThick(L))} Ω,I ${f(1.5 / M.rThick(L))} A`], ["ρ(鎳鉻合金)", `${sci(M.RES.rho, 2)} Ω·m`]]; } },
  ohm: { text: `藍色箭頭:電阻中的電場,指向斜坡下方。在理想導線中沒有斜坡,所以不需要電場:電阻為零,電壓為零。整個 ${M.OHM.E} V 都落在電阻上。`,
    facts: () => [["電池電位升", `+${M.OHM.E} V`], ['wires', "0 V"], ["電阻電位降 IR", `−${f(ohmI * M.OHM.R, 1)} V`], ['current', `${f(ohmI, 1)} A`], ["繞迴路一圈", "0 V"]] },
  bulb: { text: `玻璃罩下是一圈細鎢絲:一個熱到會發光的電阻。燈泡在電路中就只是一個 ${M.BULB.R} Ω 的電阻。`,
    facts: s => { const t = s.clock % M.BULB.run; return [["P = IΔV", `${f(bulbP, 1)} W`], ["P = I²R", `${f(bulbI ** 2 * M.BULB.R, 1)} W`], ["P = ΔV²/R", `${f(M.BULB.E ** 2 / M.BULB.R, 1)} W`], ["目前累積能量 E = Pt", `${f(bulbP * t, 1)} J`]]; } },
  cell: { text: `內部是一個理想的 ${M.CELL.E} V 電動勢與一個 ${M.CELL.r} Ω 的電阻串聯。升起後,電池把電荷抬升 ${M.CELL.E} V,而內電阻在到達端點之前拿回 <i>Ir</i>。`,
    facts: s => { const R = M.cellLoad(s.clock), I = M.cellI(R); return [["負載 R", `${f(R)} Ω`], ["電流 I = ℰ/(R + r)", `${f(I)} A`], ["內部損失 Ir", `${f(I * M.CELL.r)} V`], ["端電壓 ΔV = ℰ − Ir", `${f(M.terminalV(I))} V`], ["燈泡功率", `${f(M.loadP(R))} W`], ["內部浪費 I²r", `${f(I * I * M.CELL.r)} W`]]; } },
  series: { text: `升起後,電池抬升 9 V,電流依序走下兩道斜坡:2 Ω 下降 3 V,4 Ω 下降 6 V。電阻越大,分到的電壓越多。`,
    facts: () => [['R_eq', "6 Ω"], ["I(各處)", "1.5 A"], ['ΔV₁', "3.0 V"], ['ΔV₂', "6.0 V"], ['sum', "9.0 V"]] },
  parallel: { text: `升起後,左側導軌在 9 V,右側在 0 V,所以每條支路都下降整整 9 V。每條支路各自通過自己的電流 ΔV/R;導軌承載的是這些電流的總和。`,
    facts: () => [["各支路的 ΔV", "9.0 V"], ["I₁ (2 Ω)", "4.50 A"], ["I₂ (4 Ω)", "2.25 A"], ["I₃ (6 Ω)", "1.50 A"], ['battery', "8.25 A"], ['R_eq', `${f(M.parallelR([2, 4, 6]), 3)} Ω`]] },
  combo: { text: `升起後:R<sub>1</sub> 下降 5 V,接著剩下的 4 V 同時走兩條路:一次全部降在 R<sub>3</sub> 上,或分三步降在 R<sub>2</sub>、R<sub>4</sub>、R<sub>5</sub> 上,各為 2、1、1 V。`,
    facts: () => [['R_eq', `${f(M.COMBO.Req, 1)} Ω`], ["電池電流", "2.5 A"], ["R₁ 兩端", "5.0 V"], ["通過 R₃", "4.0 V,2.0 A"], ["R₂、R₄、R₅", "2.0、1.0、1.0 V(電流 0.5 A 時)"]] },
  kirch: { text: `升起後,每個點都在它的電位處。藍色小球先走迴路 1,再走迴路 2,把每一次上升與下降加起來。它總會回到出發點:ΣΔV = 0。`,
    facts: s => [["A 點電位", `${f(kr.V.a)} V`], ["B 點電位", `${f(kr.V.b)} V`], ["I₁ = I₂ + I₃", `${f(kI('R1'), 3)} = ${f(kI('R5'), 3)} + ${f(kI('R3'), 3)} A`], ["沿迴路繞行", `${s.walk.loop}`], ["目前的 ΣΔV", `${f(s.walk.sum)} V`]] },
  rc: { text: `升起後:電池抬升 12 V;電阻的斜坡是 <i>IR</i>,電容器的台階是 <i>q</i>/<i>C</i>。充電時,電阻分到的部分變小,電容器的部分變大;兩者之和永遠是 12 V。放電時,電池被切離,由電容器的台階把電流推回去。`,
    facts: s => { const r = s.rc; return [['switch', r.charging ? "a:充電" : "b:放電"], ["切換後經過的時間 t", `${f(r.s, 1)} s = ${f(r.s / RC.tau, 2)} τ`], ['q', `${vC(r.Q * 1e3)} mC(${f(100 * r.Q / RC.Qmax, 1)}%)`], ['I', `${f(r.I * 1e3, 3)} mA`], ['ΔV_R', `${f(Math.abs(r.VR))} V`], ['ΔV_C', `${f(r.Vc)} V`], ["儲存的 q²/2C", `${f(r.Q ** 2 / (2 * RC.C) * 1e3)} mJ`]]; } },
};
