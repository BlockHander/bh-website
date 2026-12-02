// Chapter 15, page by page (after the AP Physics C E&M organizer, Unit 8). Text and a chart on the
// left page; on the right, the camera, the lit scene and what is shown. Numbers from model.js.
import * as M from './model.js';
import { STATIONS as ST } from './world.js';
import { tex } from '../engine/tex.js';
import { COLOR } from '../engine/colors.js';

const f = (x, n = 2) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const GREY = COLOR.mid;

// ---------- small SVG charts for the left page: two quantities, one axis each side ----------
const W = 420, HH = 160, P = { l: 44, r: 44, t: 16, b: 30 };
export const CH = { sx: (x, x0, x1) => P.l + (x - x0) / (x1 - x0) * (W - P.l - P.r), sy: (y, y0, y1) => P.t + (1 - (y - y0) / (y1 - y0)) * (HH - P.t - P.b) };
function chart({ L, Rt, series, xlabel, ylabel, rlabel, marks = [], cursors = [], label, under = '' }) {
  const { x0, x1 } = L, sx = x => CH.sx(x, x0, x1), sy = (y, a = L) => CH.sy(y, a.y0, a.y1);
  const paths = series.map(s => { const a = s.r ? Rt : L, c = s.r ? GREY : null;
    return `<path class="curve"${c ? ` style="stroke:${c}"` : ''} d="${s.pts.map(([x, y], i) => `${i ? 'L' : 'M'}${sx(x).toFixed(1)},${sy(y, a).toFixed(1)}`).join('')}"/>` + (s.tag ? `<text class="lab" x="${sx(s.tag[0]) + 4}" y="${sy(s.tag[1], a) - 6}"${c ? ` style="fill:${c}"` : ''}>${s.tag[2]}</text>` : ''); }).join('');
  const mk = marks.map(([x, y, t, dx = 6, dy = 14]) => `<circle class="mark" cx="${sx(x)}" cy="${sy(y)}" r="3.5"/><text class="ax" x="${sx(x) + dx}" y="${sy(y) + dy}">${t}</text>`).join('');
  const zero = L.y0 < 0 ? `<line class="zero" x1="${P.l}" x2="${W - P.r}" y1="${sy(0)}" y2="${sy(0)}"/>` : '';
  return `<svg class="chart" viewBox="0 0 ${W} ${HH}" role="img" aria-label="${label}">
    ${under}<rect class="frame" x="${P.l}" y="${P.t}" width="${W - P.l - P.r}" height="${HH - P.t - P.b}"/>${zero}${paths}${mk}
    <text class="ax" x="${P.l - 6}" y="${sy(L.y1) + 4}" text-anchor="end">${L.y1}</text><text class="ax" x="${P.l - 6}" y="${sy(L.y0) + 4}" text-anchor="end">${L.y0}</text>
    <text class="ax" x="${W - P.r + 6}" y="${sy(Rt.y1, Rt) + 4}" style="fill:${GREY}">${Rt.y1}</text><text class="ax" x="${W - P.r + 6}" y="${sy(Rt.y0, Rt) + 4}" style="fill:${GREY}">${Rt.y0}</text>
    <text class="ax" x="${P.l}" y="${HH - 9}">${x0}</text><text class="ax" x="${W - P.r}" y="${HH - 9}" text-anchor="end">${x1}</text>
    <text class="lab" x="${P.l + 6}" y="${P.t + 13}">${ylabel}</text><text class="lab" x="${W - P.r - 6}" y="${P.t + 13}" text-anchor="end" style="fill:${GREY}">${rlabel}</text>
    <text class="ax" x="${(P.l + W - P.r) / 2}" y="${HH - 9}" text-anchor="middle">${xlabel}</text>
    ${cursors.map(([key, r]) => `<circle class="cursor" r="4.5" data-cursor="${key}"${r ? ` style="fill:${GREY}"` : ''}/>`).join('')}
  </svg>`;
}
const samples = (n, a, b, fn) => Array.from({ length: n + 1 }, (_, i) => { const x = a + (b - a) * i / n; return [x, fn(x)]; });

// chart ranges (left and right axes), shared with the live cursors in main.js
export const R = {
  phi0: { x0: 0, x1: 6, y0: -40, y1: 40 }, emf0: { x0: 0, x1: 6, y0: -45, y1: 45 },
  i1: { x0: 0, x1: 6, y0: -2, y1: 2 }, emf2: { x0: 0, x1: 6, y0: -0.3, y1: 0.3 },
  phiW: { x0: 0, x1: 3, y0: 0, y1: 1.5 }, emfW: { x0: 0, x1: 3, y0: 0, y1: 2 },
  phiX: { x0: 0, x1: 2, y0: -40, y1: 40 }, emfX: { x0: 0, x1: 2, y0: -60, y1: 60 },
  v: { x0: 0, x1: 5, y0: 0, y1: 1 }, pw: { x0: 0, x1: 5, y0: 0, y1: 0.2 },
  iS: { x0: 0, x1: 4, y0: -2, y1: 2 }, eS: { x0: 0, x1: 4, y0: -6, y1: 6 },
  iRL: { x0: 0, x1: 8, y0: -3, y1: 3 }, vRL: { x0: 0, x1: 8, y0: -12, y1: 12 },
  qLC: { x0: 0, x1: +(2 * M.LC.T * 1e3).toFixed(2), y0: -100, y1: 100 }, iLC: { x0: 0, x1: +(2 * M.LC.T * 1e3).toFixed(2), y0: -100, y1: 100 },
};
// live energy bars (the LC circuit): heights set in main.js, full height = the total Q²/2C
export const BARS = { x: 90, w: 56, gap: 50, base: 112, top: 16 };
const barChart = (key, items, top) => `<svg class="chart" viewBox="0 0 ${W} ${BARS.base + 26}" role="img" aria-label="Energy bar chart, live">
  <line class="zero" x1="${BARS.x - 20}" x2="${BARS.x + items.length * (BARS.w + BARS.gap) - BARS.gap + 20}" y1="${BARS.base}" y2="${BARS.base}"/>
  <line class="grid" x1="${BARS.x - 20}" x2="${BARS.x + items.length * (BARS.w + BARS.gap) - BARS.gap + 20}" y1="${BARS.top}" y2="${BARS.top}" style="stroke:${COLOR.faint};stroke-dasharray:3 3"/>
  <text class="ax" x="${BARS.x - 26}" y="${BARS.top + 4}" text-anchor="end">${top}</text><text class="ax" x="${BARS.x - 26}" y="${BARS.base + 4}" text-anchor="end">0</text>
  ${items.map(([k, name, color], i) => `<rect data-bar="${key}-${k}" x="${BARS.x + i * (BARS.w + BARS.gap)}" width="${BARS.w}" y="${BARS.base}" height="0" style="fill:${color};stroke:${COLOR.axis};stroke-width:.8"/>
    <text class="lab" x="${BARS.x + i * (BARS.w + BARS.gap) + BARS.w / 2}" y="${BARS.base + 18}" text-anchor="middle">${name}</text>
    <text class="ax" data-val="${key}-${k}" x="${BARS.x + i * (BARS.w + BARS.gap) + BARS.w / 2}" y="${BARS.base - 6}" text-anchor="middle"></text>`).join('')}
</svg>`;
const sq = k => `一格 = ${k}`;
const two = (l, r, o) => `<div class="charts">${chart({ L: R[l], Rt: R[r], cursors: [[l], [r, 1]], ...o })}</div>`;

// Lenz's four cases, from the model at mid-run
const lenzRows = M.CASES.map(c => {
  const r = M.lenzCase(c, M.LENZ.run * 0.6), Bdir = r.Bx < 0 ? '←' : '→', grows = c.move === 'in';
  return `<tr><td>${c.name}</td><td>${Bdir} ${grows ? 'growing' : 'shrinking'}</td><td>${f(r.emf * 1e6, 1)} µV</td><td>${r.emf > 0 ? '←' : '→'}</td></tr>`;
}).join('');
const steps = rows => `<table class="data eqs">${rows.map(([e, n]) => `<tr><td>${e}</td><td>${n}</td></tr>`).join('')}</table>`;

export const PAGES = [
  {
    kicker: "第 15 章", title: "電磁感應", sub: "變化的磁通量產生感應電動勢",
    body: `
      <p class="lede">電流會產生磁場。法拉第發現了相反的現象:穿過線圈的磁通量<b>改變</b>時,會在線圈中驅動電流。</p>
      <div class="eq">${tex(String.raw`\Phi_B = \int \vec{B}\cdot d\vec{A}\qquad \mathcal{E} = -\frac{d\Phi_B}{dt}`)}</div>
      <p>磁通量是磁場在以線圈為邊界的曲面上的總和,單位是韋伯 (T·m²);<i>N</i> 匝則為 ${tex.inline(String.raw`\mathcal{E} = -N\frac{d\Phi}{dt}`)}。感應電動勢是${tex.inline(String.raw`\oint \vec{E}\cdot d\vec{s}`)}<b>感應電場</b>的線積分,這種電場沒有起點也沒有終點,因此不是保守場。這裡磁鐵靠近線圈後又離開;ε 是 Φ 斜率的負值。</p>
      ${two('phi0', 'emf0', { xlabel: "t (s)", ylabel: "Φ (µWb)", rlabel: "ε (µV)", label: "穿過線圈的磁通量與感應電動勢對時間的關係",
        series: [{ pts: samples(160, 0, 6, t => M.fluxScene(t).Phi * 1e6) }, { r: 1, pts: samples(160, 0, 6, t => M.fluxScene(t).emf * 1e6) }] })}
      <p class="hintline">點擊線圈,逐塊查看 B·dA。1 m = 10 格;${sq("5 mA")}。</p>`,
    cam: { target: [ST.flux + 1.0, 1.7, 0], az: 30, el: 12, dist: 13 }, lit: 'flux', scene: 'flux', look: {},
    fig: "磁鐵進出線圈",
  },
  {
    kicker: '15.1', title: "冷次定律", sub: "電流會抵抗變化",
    body: `
      <p class="lede">負號的意思:感應電流產生的磁場 <i>B</i><sub>ind</sub> 會<b>抵抗磁通量的變化</b>,而不是抵抗磁通量本身。</p>
      <table class="data"><tr><th>情況</th><th>線圈處的 B</th><th>ε</th><th>B<sub>ind</sub></th></tr>${lenzRows}</table>
      <ul class="rules">
        <li>磁通量增加:<i>B</i><sub>ind</sub> 與 <i>B</i> 反向;</li>
        <li>磁通量減少:<i>B</i><sub>ind</sub> 與 <i>B</i> 同向;</li>
        <li>用右手定則由 <i>B</i><sub>ind</sub> 得到 <i>I</i> 的方向。</li>
      </ul>
      <p>這是能量守恆:線圈排斥接近的磁極,又拉住離開的磁極,所以產生電流需要做功。在整塊金屬中,同樣的阻礙作用會形成<b>渦電流</b>,使金屬發熱。面積向量朝左:<i>B</i> 朝左時 Φ > 0。</p>
      <p class="hintline">點擊線圈,查看它自己產生的磁場(虛線)。<i>I</i> 與虛線箭頭只表示方向;${sq("10 mT")}。</p>`,
    cam: { target: [ST.lenz - 0.35, 2.1, 0], az: 26, el: 8, dist: 21 }, lit: 'nIn', scene: 'lenz', look: {},
    fig: "N 極或 S 極,靠近或遠離",
  },
  {
    kicker: '15.2', title: "互感", sub: "一個線圈的電流,另一個線圈的感應電動勢",
    body: `
      <p class="lede">線圈 1 中變化的電流,會改變穿過線圈 2 的磁場。這個磁通量與 <i>I</i><sub>1</sub> 成正比,所以</p>
      <div class="eq">${tex(String.raw`\mathcal{E}_2 = -N_2\frac{d\Phi_2}{dt} = -M\frac{dI_1}{dt}`)}</div>
      <p><b>互感</b> <i>M</i> 取決於幾何形狀:這兩個 100 匝線圈為 ${f(M.COILS.M * 1e6, 0)} µH。有<b>鐵芯</b>時,鐵會把磁通量傳導穿過兩個繞組,磁場約強 μ<sub>r</sub> ≈ ${M.CORE.muR} 倍:<i>M</i> = ${f(M.CORE.M * 1e3, 0)} mH。當 <i>I</i>(<i>t</i>) 增加時,<i>B</i>(<i>t</i>) 向左增強,<i>B</i><sub>ind</sub> 指向右。</p>
      ${two('i1', 'emf2', { xlabel: "t (s)", ylabel: "I₁ (A)", rlabel: "ε₂ (mV)", label: "線圈 1 的電流與線圈 2 的感應電動勢對時間的關係",
        series: [{ pts: samples(120, 0, 6, t => M.coilsScene(t).I1) }, { r: 1, pts: samples(120, 0, 6, t => M.coilsScene(t).emf * 1e3) }] })}
      <p class="hintline">點擊任一線圈。線圈 1 中 ${sq("4 A")},線圈 2 中 0.5 mA,鐵芯中 0.25 T。</p>`,
    cam: { target: [ST.mutual, 1.95, 0], az: 26, el: 10, dist: 13.5 }, lit: 'mutual', scene: 'mutual', look: {},
    fig: "兩個線圈;鐵芯",
  },
  {
    kicker: '15.3', title: "遠離導線", sub: "進入較弱的磁場",
    body: `
      <p class="lede">一個 ${M.WIRE.b * 100} × ${M.WIRE.a * 100} cm 的線圈以 ${M.WIRE.v * 100} cm/s 的速率遠離載有 ${M.WIRE.I} A 電流的導線。${tex.inline(String.raw`B = \frac{\mu_0 I}{2\pi r}`)} 會變化,所以要分成細條來加總:</p>
      ${steps([
        [tex.inline(String.raw`\Phi = \int_r^{r+a} \frac{\mu_0 I}{2\pi s}\,b\,ds`), 'strips'],
        [tex.inline(String.raw`\quad = \frac{\mu_0 Ib}{2\pi}\ln\left(\frac{r + a}{r}\right)`), ''],
        [tex.inline(String.raw`\mathcal{E} = \frac{\mu_0 Iabv}{2\pi r(r + a)}`), tex.inline(String.raw`-\frac{d\Phi}{dt}`)],
      ])}
      <p>導線下方的 <i>B</i> 指入紙面且逐漸減弱,所以電流為順時針,產生的磁場也指入紙面。</p>
      ${two('phiW', 'emfW', { xlabel: "t (s)", ylabel: "Φ (µWb)", rlabel: "ε (µV)", label: "磁通量與感應電動勢隨時間的變化",
        series: [{ pts: samples(90, 0, 3, t => M.wireScene(t).Phi * 1e6) }, { r: 1, pts: samples(90, 0, 2.999, t => M.wireScene(t).emf * 1e6) }] })}
      <p class="hintline">點擊線圈,查看它的細條。⊗ 的面積 ∝ <i>B</i>。${sq("0.4 mA")}。</p>`,
    cam: { target: [ST.wire - 0.3, 2.2, 0], az: 6, el: 6, dist: 17 }, lit: 'wire', scene: 'wire', look: {},
    fig: "長直導線,線圈遠離",
  },
  {
    kicker: '15.4', title: "動生電動勢", sub: "金屬棒在磁場中運動",
    body: `
      <p class="lede">一根金屬棒以速度 <i>v</i> 在磁場 <i>B</i> 中移動。棒內每個電荷也隨之運動,沿棒受到 <i>F</i> = <i>qv</i>×<i>B</i> 的力。</p>
      <p>自由電荷滑動,直到 + 電荷堆積在一端、− 電荷堆積在另一端。它們產生的電場 <i>E</i> 會往回推;電荷在下列條件時停止移動:</p>
      <div class="eq">${tex(String.raw`qE = qvB\quad\Rightarrow\quad \mathcal{E} = EL = BLv`)}</div>
      <table class="data">
        <tr><td><i>B</i>, <i>L</i>, <i>v</i></td><td>${M.BAR.B} T, ${M.BAR.L * 100} cm, ${M.BAR.v} m/s</td></tr>
        <tr><td>${tex.inline(String.raw`E = vB`)}</td><td>${f(M.BAR.E, 2)} V/m</td></tr>
        <tr><td>${tex.inline(String.raw`\mathcal{E} = BLv`)}</td><td>${f(M.BAR.emf, 2)} V</td></tr>
      </table>
      <p>沒有任何東西使電路閉合,所以電荷分離之後<b>沒有電流流動</b>。讓棒停下,電荷又會重新散開。</p>
      <p class="hintline">點擊棒子,查看一個電荷所受的兩個力。1 m = 4 格;${sq("0.25 V/m")}。</p>`,
    cam: { target: [ST.bar, 1.75, 0], az: 8, el: 6, dist: 15 }, lit: 'bar', scene: 'bar', look: {},
    fig: "金屬棒以 0.5 m/s 穿過 0.4 T 的磁場",
  },
  {
    kicker: '15.5', title: "穿過磁場", sub: "只有邊緣有貢獻",
    body: `
      <p class="lede">一個 ${M.CROSS.w * 100} × ${M.CROSS.h * 100} cm 的線圈以 ${M.CROSS.v} m/s 的速率穿過寬 ${M.CROSS.W * 100} cm、磁場為 ${M.CROSS.B} T 的區域。</p>
      <table class="data">
        <tr><th>階段</th><th>Φ</th><th>ε</th></tr>
        <tr><td>進入</td><td>增加</td><td>${tex.inline(String.raw`-Bhv = -${f(M.CROSS.B * M.CROSS.h * M.CROSS.v * 1e3, 0)}\ \text{mV}`)}</td></tr>
        <tr><td>完全在內</td><td>定值 ${tex.inline(String.raw`Bhw`)}</td><td>0</td></tr>
        <tr><td>離開</td><td>減少</td><td>+${f(M.CROSS.B * M.CROSS.h * M.CROSS.v * 1e3, 0)} mV</td></tr>
      </table>
      <p>在均勻磁場中,兩條直立邊都產生 <i>BLv</i>,推動方向相同;繞線圈一周時互相抵消。只有一邊在內、另一邊在外時才有電流:${f(M.CROSS.B * M.CROSS.h * M.CROSS.v / M.CROSS.R * 1e3, 0)} mA 流過 ${M.CROSS.R} Ω。</p>
      ${two('phiX', 'emfX', { xlabel: "t (s)", ylabel: "Φ (mWb)", rlabel: "ε (mV)", label: "磁通量與感應電動勢隨時間的變化",
        series: [{ pts: samples(200, 0, 2, t => M.crossScene(t).Phi * 1e3) }, { r: 1, pts: samples(400, 0, 1.999, t => M.crossScene(t).emf * 1e3) }] })}
      <p class="hintline">點擊線圈,查看每一邊所受的力。${sq("0.2 A")}。</p>`,
    cam: { target: [ST.crossing, 1.75, 0], az: 6, el: 6, dist: 15 }, lit: 'crossing', scene: 'crossing', look: {},
    fig: "進入、穿過、離開",
  },
  {
    kicker: '15.6', title: "軌道上的金屬棒", sub: "含電路的動生電動勢",
    body: `
      <p class="lede">用電阻連接的軌道使電路閉合。給棒 ${M.RAIL.v0} m/s 的速度後放手。</p>
      ${steps([
        [tex.inline(String.raw`\Phi = BLx,\quad \mathcal{E} = BLv,\quad I = \frac{BLv}{R}`), 'counterclockwise'],
        [tex.inline(String.raw`F = ILB = \frac{B^2L^2v}{R}`), 'backward'],
        [tex.inline(String.raw`v = v_0e^{-t/\tau},\quad \tau = \frac{mR}{B^2L^2}`), `${f(M.RAIL.tau, 1)} s`],
      ])}
      <p>煞車力隨速率增大,所以棒的速率呈指數衰減,滑行 ${f(M.RAIL.v0 * M.RAIL.tau * 100, 0)} cm。它所需的功率 <i>Fv</i> 恰好等於 <i>I</i><sup>2</sup><i>R</i>:全部 ${f(0.5 * M.RAIL.m * M.RAIL.v0 ** 2 * 1e3, 0)} mJ 的動能最後都變成熱。</p>
      ${two('v', 'pw', { xlabel: "t (s)", ylabel: "v (m/s)", rlabel: "P = I²R (W)", label: "棒的速率與消耗的功率對時間的關係;陰影面積是熱",
        under: `<path data-area="pw" style="fill:${COLOR.grid}"/>`, series: [{ pts: samples(100, 0, 5, t => M.railScene(t).v) }, { r: 1, pts: samples(100, 0, 5, t => M.railScene(t).P) }], marks: [[M.RAIL.tau, M.RAIL.v0 / Math.E, "τ 時為 v₀/e"]] })}
      <p class="live" id="raillive"></p>
      <p class="hintline">點擊電路。${sq("2 A")},即 0.25 N。</p>`,
    cam: { target: [ST.rails, 1.7, 0], az: 6, el: 7, dist: 15.5 }, lit: 'rails', scene: 'rails', look: {},
    fig: "被自身電流煞車",
  },
  {
    kicker: '15.7', title: "電感", sub: "線圈會抵抗自身的變化",
    body: `
      <p class="lede">線圈中的電流會在它自己的各匝中產生磁通量。電流改變,磁通量也隨之改變,產生抵抗這種變化的<b>反電動勢</b>。</p>
      ${steps([
        [tex.inline(String.raw`L = \frac{N\Phi}{I},\quad \mathcal{E}_L = -L\frac{dI}{dt}`), "亨利,H"],
        [tex.inline(String.raw`B = \mu_0 nI\quad\Rightarrow\quad L = \frac{\mu_0 N^2 A}{\ell}`), `${f(M.SOL.L * 1e3, 2)} mH`],
        [tex.inline(String.raw`U = \tfrac12 LI^2,\quad u = \frac{B^2}{2\mu_0}`), 'stored'],
      ])}
      <p>${M.SOL.N} 匝,長 ${M.SOL.len * 100} cm,半徑 ${M.SOL.r * 100} cm(對這麼短的線圈,μ<sub>0</sub><i>nI</i> 偏高 ${f((1 - M.solCentreB(1) / (M.MU0 * M.SOL.n)) * 100, 0)} %)。在 ${M.SOL.ramp} s 內電流由 0 升到 ${M.SOL.Imax} A,得到 ε<sub><i>L</i></sub> = ${f(-M.SOL.L * M.SOL.Imax / M.SOL.ramp * 1e3, 2)} mV;電流穩定時則為零。電感會使突然的跳變變得平緩。</p>
      ${two('iS', 'eS', { xlabel: "t (s)", ylabel: "I (A)", rlabel: "ε_L (mV)", label: "電流與反電動勢對時間的關係",
        series: [{ pts: samples(200, 0, 4, t => M.solCurrent(t).I) }, { r: 1, pts: samples(400, 0, 3.999, t => M.solScene(t).emfL * 1e3) }] })}
      <p class="hintline">400 匝中畫出 25 匝。點擊查看一匝的磁通量。${sq("5 mT")}。</p>`,
    cam: { target: [ST.solenoid, 1.85, 0], az: 22, el: 12, dist: 11.5 }, lit: 'solenoid', scene: 'solenoid', look: {},
    fig: "螺線管,電流線性增加",
  },
  {
    kicker: '15.8', title: "RL 電路", sub: "成長與衰減,τ = L/R",
    body: `
      <p class="lede">${M.RL.E} V,${M.RL.R} Ω,${M.RL.L} H。繞迴路一周,${tex.inline(String.raw`\mathcal{E} - IR - L\frac{dI}{dt} = 0`)},所以</p>
      <div class="eq">${tex(String.raw`I = \frac{\mathcal{E}}{R}\left(1 - e^{-t/\tau}\right),\quad \tau = \frac{L}{R}`)}</div>
      <p>一開始,電感像是<b>斷開的開關</b>:<i>I</i> = 0,全部 ${M.RL.E} V 都跨在它兩端。之後它就像<b>一條普通導線</b>:${tex.inline(String.raw`I = \frac{\mathcal{E}}{R} = ${f(M.RL.Imax, 0)}\ \text{A}`)}。拿掉電池後,它會維持電流 <i>I</i><sub>0</sub><i>e</i><sup>−<i>t</i>/τ</sup>,同時 ${tex.inline(String.raw`\tfrac12 LI^2 = ${f(0.5 * M.RL.L * M.RL.Imax ** 2, 0)}\ \text{J}`)} 變成熱。τ = ${f(M.RL.tau, 1)} s。</p>
      ${two('iRL', 'vRL', { xlabel: "t (s)", ylabel: "I (A)", rlabel: "ΔV (V)", label: "電流與電感電壓對時間的關係,先增長後衰減",
        series: [{ pts: samples(320, 0, 7.999, t => M.rlScene(t).I) }, { r: 1, pts: samples(320, 0, 7.999, t => M.rlScene(t).VL), tag: [4.6, -8.5, "L dI/dt"] }],
        marks: [[M.RL.tau, M.rlScene(M.RL.tau).I, '63 %'], [M.RL.phase + M.RL.tau, M.rlScene(M.RL.phase + M.RL.tau).I, '37 %']] })}
      <p class="hintline">黑線:<i>I</i>,而 <i>IR</i> 用右側刻度。點擊電路,查看各個 ΔV。${sq("4 A")}。</p>`,
    cam: { target: [ST.rl - 0.15, 1.75, 0], az: 8, el: 8, dist: 14 }, lit: 'rl', scene: 'rl', look: {},
    fig: "12 V,4 Ω,2 H",
  },
  {
    kicker: '15.9', title: "LC 振盪", sub: "電荷在線圈中來回流動",
    body: `      <p class="lede">將一個 ${f(M.LC.C * 1e6, 0)} µF 的電容器充電到 ${f(M.LC.Q * 1e6, 0)} µC,再接上 ${f(M.LC.L * 1e3, 0)} mH 的線圈。電荷經由線圈流出,衝過頭後把極板充上相反的電荷,再流回來。</p>
      ${steps([
        [tex.inline(String.raw`\frac{q}{C} + L\frac{dI}{dt} = 0`), "迴路定則"],
        [tex.inline(String.raw`L\frac{d^2q}{dt^2} + \frac{q}{C} = 0`), tex.inline(String.raw`I = \frac{dq}{dt}`)],
        [tex.inline(String.raw`q = Q\cos\omega t,\quad I = -\omega Q\sin\omega t`), tex.inline(String.raw`\omega = \frac{1}{\sqrt{LC}} = ${f(M.LC.w, 0)}\ \text{rad/s}`)],
      ])}
      <p>週期是 ${tex.inline(String.raw`T = 2\pi\sqrt{LC} = ${f(M.LC.T * 1e3, 2)}\ \text{ms}`)}(${f(M.LC.f, 0)} Hz);圖中的動畫放慢為 ${Math.round(M.LC.slow / 10) * 10} 倍。電流在 <i>q</i> 經過 0 時達到峰值,ω<i>Q</i> = ${f(M.LC.Imax * 1e3, 0)} mA,在極板電荷最多時為零,兩者相差四分之一週期。線圈的反電動勢使電流得以通過 <i>q</i> = 0。</p>
      ${two('qLC', 'iLC', { xlabel: "t (ms)", ylabel: "q (µC)", rlabel: "I (mA)", label: "上極板的電荷與電流對時間的關係",
        series: [{ pts: samples(200, 0, 2 * M.LC.T * 1e3, t => M.lcScene(t * 1e-3).q * 1e6) }, { r: 1, pts: samples(200, 0, 2 * M.LC.T * 1e3, t => M.lcScene(t * 1e-3).I * 1e3) }],
        marks: [[M.LC.T * 1e3, 100, 'T', 6, 14]] })}
      <div class="eq">${tex(String.raw`\frac{q^2}{2C} + \tfrac12 LI^2 = \frac{Q^2}{2C} = ${f(M.LC.U * 1e3, 2)}\ \text{mJ}`)}</div>
      <div class="charts">${barChart('lc', [['UE', "U_E = q²/2C", COLOR.blueLo], ['UB', "U_B = ½LI²", COLOR.lo], ['U', 'total', COLOR.board]], `${f(M.LC.U * 1e3, 2)} mJ`)}</div>
      <table class="data"><tr><th>彈簧上的質量</th><th>LC 電路</th></tr>
        <tr><td>${tex.inline(String.raw`x,\quad v`)}</td><td>${tex.inline(String.raw`q,\quad I`)}</td></tr>
        <tr><td>${tex.inline(String.raw`m,\quad k`)}</td><td>${tex.inline(String.raw`L,\quad 1/C`)}</td></tr>
        <tr><td>${tex.inline(String.raw`\tfrac12 kx^2,\quad \tfrac12 mv^2`)}</td><td>${tex.inline(String.raw`q^2/2C,\quad \tfrac12 LI^2`)}</td></tr></table>
      <p class="hintline">點選極板或線圈,可看各自儲存的能量。${sq("10 kV/m (E),2 mT (B),100 mA (I)")}。</p>`,
    cam: { target: [ST.lc + 0.3, 1.8, 0], az: 8, el: 8, dist: 12.5 }, lit: 'lcCap', scene: 'lc', look: {},
    fig: "25 µF,40 mH,100 µC",
  },
];

// ---------- click a scene: what it breaks into ----------
const lenzPlate = c => ({
  text: c.move === 'in'
    ? `${c.pole}極靠近,穿過線圈的磁場變多。線圈產生電流,其自身的磁場(虛線)以相反方向穿過線圈,近端那面也成為 ${c.pole} 極:同名極相斥,所以磁鐵被推回去。`
    : `${c.pole}極遠離,穿過線圈的磁場變少。此時電流產生的磁場(虛線)以相同方向穿過線圈,來補償減少的部分;近端那面成為 ${c.pole === 'N' ? 'S' : 'N'} 極,把磁鐵拉回來。`,
  facts: s => { const r = M.lenzCase(c, s.lenz.t); return [['distance', `${f(r.d * 100, 1)} cm`], ["中心的 B", `${f(Math.abs(r.Bx) * 1e3, 2)} mT ${r.Bx < 0 ? '←' : '→'}`], ["Φ(面積向量 ←)", `${f(r.Phi * 1e6, 2)} µWb`], ["ε = −dΦ/dt", `${f(r.emf * 1e6, 2)} µV`], ["I = ε/R (R = 10 mΩ)", `${f(r.I * 1e3, 2)} mA`]]; },
});
export const PLATES = {
  flux: { text: `在線圈上鋪一個平面,把它分成許多小面積 dA。每一小塊上,B·dA 等於垂直穿過的磁場乘以該小塊的面積(灰色箭頭:沿線圈軸線的分量)。全部加起來就是 Φ。靠近磁鐵時箭頭很長;磁鐵遠離時,箭頭縮短到幾乎消失。`,
    facts: s => { const r = M.fluxScene(s.flux.t); return [["磁鐵的距離", `${f(r.d * 100, 1)} cm`], ["中心的 B", `${f(r.Bc * 1e3, 2)} mT`], ["Φ = ∫B·dA", `${f(r.Phi * 1e6, 2)} µWb`], ["ε = −dΦ/dt", `${f(r.emf * 1e6, 1)} µV`], ["I = ε/R (R = 10 mΩ)", `${f(r.I * 1e3, 2)} mA`]]; } },
  ...Object.fromEntries(M.CASES.map(c => [c.key, lenzPlate(c)])),
  mutual: { text: `線圈 1 的磁力線(隨其電流變淡)穿過線圈 2。穿過線圈 2 每一匝的磁通量是 ${tex.inline(String.raw`\frac{MI_1}{N_2}`)}。I₁ 增加時,線圈 2 的電流產生與之相反的磁場(虛線);I₁ 減少時,則產生相同方向的磁場。`,
    facts: s => { const r = M.coilsScene(s.coil.t); return [['I₁', `${f(r.I1, 2)} A`], ['dI₁/dt', `${f(r.dI1, 2)} A/s`], ['M', `${f(M.COILS.M * 1e6, 0)} µH`], ["ε₂ = −M dI₁/dt", `${f(r.emf * 1e3, 3)} mV`], ["I₂ (R = 1 Ω)", `${f(r.I2 * 1e3, 3)} mA`]]; } },
  core: { text: `移開次級線圈後:鐵芯引導磁通量,所以相同的 Φ = BA 穿過兩組繞線的每一匝。次級的感應電動勢是單匝的 N₂ 倍,而 ${tex.inline(String.raw`\frac{\mathcal{E}_2}{\mathcal{E}_1} = \frac{N_2}{N_1}`)},這就是變壓器升降電壓的原理。`,
    facts: s => { const r = M.coreScene(s.coil.t); return [['I₁', `${f(r.I1, 3)} A`], ["B = μᵣμ₀N₁I₁/ℓ", `${f(r.B, 3)} T`], ["無鐵芯", `${f(r.Bair * 1e3, 3)} mT`], ["每匝的 Φ", `${f(r.Phi * 1e6, 1)} µWb`], ["ε₂ = −N₂ dΦ/dt", `${f(r.emf2 * 1e3, 2)} mV`], ['ε₂/ε₁', `${f(r.emf2 / (r.emf1 || 1e-30), 2)}`]]; } },
  wire: { text: `B 在線圈內隨位置改變,但沿導線方向不變,所以把線圈切成與導線平行的細條,每條寬 b、高 dr(以磁場強弱著色)。每條含有 B(r)·b dr 的磁通量;積分後得到對數。換個角度看,近側切割磁場 B_near bv,遠側切割 B_far bv,兩者之差就是 ε。`,
    facts: s => { const r = M.wireScene(s.wire.t); return [["r(近側)", `${f(r.r * 100, 1)} cm`], ["近側的 B", `${f(r.Bnear * 1e6, 0)} µT`], ["遠側的 B", `${f(r.Bfar * 1e6, 0)} µT`], ['Φ', `${f(r.Phi * 1e6, 3)} µWb`], ["ε = (B_near − B_far)bv", `${f(r.emf * 1e6, 3)} µV`], ["I (R = 10 mΩ)", `${f(r.I * 1e3, 3)} mA`]]; } },
  bar: { text: `棒中有一個 + 電荷。磁力 qv×B 把它沿棒向上推;已堆積在兩端的電荷所產生的電場 E 以 qE 把它向下推。平衡時,它只隨棒一起運動。沿棒每單位電荷所做的功是 vB·L = ε。`,
    facts: s => { const r = M.barScene(s.bar.t, s.bar.resting); return [['v', `${f(r.v, 2)} m/s`], ["qvB(一個質子的電荷)", `${(r.Fmag).toExponential(2)} N`], ['qE', `${(M.E_CHARGE * r.E).toExponential(2)} N`], ["E = vB", `${f(r.E, 2)} V/m`], ["ε = BLv", `${f(r.emf, 3)} V`], ['current', '0']]; } },
  crossing: { text: `在磁場中的每一條垂直邊上,v×B 沿該邊向上推動電荷,產生電動勢 BLv。只有一邊在磁場中時,這個推力驅動電流繞行。兩邊都在磁場中時,兩個推力在線圈上迎面相抵而抵消:ε = 0,即使線圈正穿過磁場移動。`,
    facts: s => { const r = M.crossScene(s.cross.t); return [["前緣", r.inLead ? "在磁場中" : 'outside'], ["後緣", r.inTrail ? "在磁場中" : 'outside'], ["每邊 BLv", `${f(r.sideEmf * 1e3, 0)} mV`], ['Φ', `${f(r.Phi * 1e3, 1)} mWb`], ["繞行一圈的 ε", `${f(r.emf * 1e3, 0)} mV`], ["I = ε/R", `${f(r.I * 1e3, 0)} mA`]]; } },
  rails: { text: `陰影面積 Lx 是磁通量穿過的線圈,隨棒移動而增大。它感應出的電流沿棒向上,電流所受的 ILB 指向後方(紅色:唯一的水平力,即合力)。煞車功率 Fv 使電阻器發熱。`,
    facts: s => { const r = M.railScene(s.rail.t); return [['v', `${f(r.v, 3)} m/s`], ["ε = BLv", `${f(r.emf, 3)} V`], ["I = ε/R", `${f(r.I, 3)} A`], ["F = ILB", `${f(r.F, 3)} N`], ["Fv", `${f(r.F * r.v, 4)} W`], ['I²R', `${f(r.P, 4)} W`], ["至今產生的熱", `${f(r.heat * 1e3, 1)} mJ`]]; } },
  solenoid: { text: `長線圈內部 B = μ₀nI 是均勻的,所以每一匝的磁通量是 Φ = BA(陰影的那一匝)。全部 N 匝合起來是 NΦ,而 ${tex.inline(String.raw`\frac{N\Phi}{I}`)} 就是電感。當 I 改變時,NΦ 隨之改變,反電動勢 ${tex.inline(String.raw`-L\frac{dI}{dt}`)} 的方向會阻礙這個變化:電流增加時,電流進入的一端為 +。`,
    facts: s => { const r = M.solScene(s.sol.t); return [['I', `${f(r.I, 2)} A`], ["B = μ₀nI", `${f(r.B * 1e3, 2)} mT`], ["每匝的 Φ = BA", `${f(r.Phi * 1e6, 2)} µWb`], ["NΦ = LI", `${f(r.NPhi * 1e3, 3)} mWb`], ["ε_L = −L dI/dt", `${f(r.emfL * 1e3, 2)} mV`], ["U = ½LI²", `${f(r.U * 1e3, 2)} mJ`]]; } },
  rl: { text: `沿著電流方向繞迴路一圈:經過電池向上(+ε,接上時),經過電阻向下(−IR),經過電感向下(${tex.inline(String.raw`-L\frac{dI}{dt}`)})。三者總和永遠為零。電流增長時,電感承擔電阻未承擔的部分;電流衰減時,電感成為電源。`,
    facts: s => { const r = M.rlScene(s.rl.t); return [[r.growing ? "成長,t" : "衰減,t", `${f(r.s, 2)} s`], ['I', `${f(r.I, 3)} A`], ["ε(電池)", `${f(r.emfBat, 1)} V`], ['IR', `${f(r.VR, 2)} V`], ["L dI/dt", `${f(r.VL, 2)} V`], ["U = ½LI²", `${f(r.U, 2)} J`], ["熱功率 I²R", `${f(r.P, 2)} W`]]; } },
  lcCap: { text: `能量儲存在極板之間的電場中(陰影:越深表示越多)。${tex.inline(String.raw`\Delta V = \frac{q}{C}`)},而 ${tex.inline(String.raw`U_E = \frac{q^2}{2C} = \tfrac12 C\,\Delta V^2`)}。極板經由線圈放電時,陰影逐漸變淡;極板充上相反電荷後,陰影又回來,E 反向。`,
    facts: s => { const r = M.lcScene(s.lc.t); return [["t(實際)", `${f(s.lc.t * 1e3, 2)} ms`], ["q(上極板)", `${f(r.q * 1e6, 1)} µC`], ["ΔV = q/C", `${f(r.V, 2)} V`], ["E = ΔV/d (d = 1 mm)", `${f(r.E / 1e3, 2)} kV/m`], ["U_E = q²/2C", `${f(r.UE * 1e3, 3)} mJ`], ["U_E + U_B", `${f((r.UE + r.UB) * 1e3, 3)} mJ`]]; } },
  lcCoil: { text: `能量儲存在線圈的磁場中(陰影)。${tex.inline(String.raw`U_B = \tfrac12 LI^2`)} 在 q 經過 0 時最大。線圈的反電動勢在每一瞬間都等於電容器的 ΔV,所以 ${tex.inline(String.raw`L\frac{dI}{dt} = -\frac{q}{C}`)}:極板充電時它使電流減慢,極板放電時它使電流持續。`,
    facts: s => { const r = M.lcScene(s.lc.t); return [["I = dq/dt", `${f(r.I * 1e3, 1)} mA`], ["dI/dt = −q/LC", `${f(r.dI, 0)} A/s`], ["L dI/dt", `${f(M.LC.L * r.dI, 2)} V`], ["B = LI/NA(1600 匝)", `${f(r.B * 1e3, 3)} mT`], ["U_B = ½LI²", `${f(r.UB * 1e3, 3)} mJ`], ["U_E + U_B", `${f((r.UE + r.UB) * 1e3, 3)} mJ`]]; } },
};
