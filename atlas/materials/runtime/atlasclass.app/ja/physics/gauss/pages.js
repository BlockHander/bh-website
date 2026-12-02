// Chapter 10, page by page (after the AP Physics C E&M organizer, Unit 2). Text and an E(r) chart on
// the left page; on the right, the camera, the lit scene and what is shown. Numbers from model.js.
import * as M from './model.js';
import { tex } from '../engine/tex.js';
import { STATIONS, SC, Y0 } from './world.js';

const f = (x, n = 2) => (x < -1e-12 ? '−' : '') + Math.abs(x).toFixed(n);
const nC = q => f(q * 1e9, 2);
const arrowNote = s => `矢印：1 kN/C あたり ${f(s, 1)} マス${s === 1 ? '' : 's'}。1マスは 10 cm。`;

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
const sphereChart = (fn, cursor, extra = []) => chart({ ...R.sphere, xlabel: "r (cm)", ylabel: "E (kN/C)", cursor, label: "中心からの距離と電場の強さ",
  vlines: [[10, 'R']], series: [...extra, { pts: curve(kE(fn), 0.001, 26, 120) }] });

export const PAGES = [
  {
    kicker: "第10章", title: "電場の流束", sub: "どれだけの電場が通り抜けるか",
    body: `
      <p class="lede">面を貫く電場の<b>電束</b> Φ は、電場がその面をどれだけ通り抜けるかを表す。面を貫く電気力線の本数を数えよう。</p>
      <div class="eq">${tex(String.raw`\Phi = \vec{E}\cdot\vec{A} = EA\cos\theta`)}</div>
      <p>面積ベクトル <b>A</b> は面に垂直で、大きさは面積に等しい。θ は <b>E</b> と <b>A</b> のなす角。電場が強い、面積が大きい、または正面を向くほど電束は大きい。単位：N·m²/C。</p>
      <p>この ${f(M.FLUX.side * 100, 0)} cm 四方の正方形は、一様な ${f(M.FLUX.E / 1000, 1)} kN/C の電場の中で回転する。正面向きで Φ = ${f(M.FLUX.max, 0)} N·m²/C、真横向きで 0、90° を超えると負。一様な電場では、どんな<i>閉じた</i>面を貫く電束も 0 である。</p>
      <div class="charts">${chart({ ...R.flux, zero: true, xlabel: "θ (°)", ylabel: "Φ (N·m²/C)", cursor: 'flux', label: "流束と角度", series: [{ pts: curve(M.flux, 0, 180) }] })}</div>
      <p class="hintline">正方形をクリックすると <b>E</b> を分解できる。${arrowNote(SC.flux)}</p>`,
    cam: { target: [STATIONS.flux + 0.3, Y0 - 0.2, 0], az: -16, el: 26, dist: 17 }, lit: 'flux', scene: 'flux', look: {},
    fig: "一様な電場中で回転する正方形",
  },
  {
    kicker: '10.1', title: "ガウスの法則", sub: "出ていく流束 = 内部の電荷",
    body: `
      <p class="lede">どんな<b>閉じた</b>面でも、外へ出ていく電束の合計は、内部の電荷を ε<sub>0</sub> で割ったものです。</p>
      <div class="eq">${tex(String.raw`\oint \vec{E}\cdot d\vec{A} = \frac{q_\text{enc}}{\varepsilon_0}`)}</div>
      <p>d<b>A</b> は外向きです。球が膨らんだり縮んだりしても、Φ は ${f(M.POINT.flux, 0)} N·m²/C のまま：<i>E</i> は ${tex.inline(String.raw`1/r^2`)} で減り、面積 4π<i>r</i>² は <i>r</i>² で増えます。球面上では <b>E</b> ∥ d<b>A</b> で <i>E</i> は一定なので</p>
      <div class="eq">${tex(String.raw`E \cdot 4\pi r^2 = \frac{q}{\varepsilon_0} \quad\Rightarrow\quad E = \frac{kq}{r^2}`)}</div>
      <p>これはクーロンの法則です。箱は電荷を含みません。入る電気力線はすべて出ていくので、電束はゼロです。</p>
      <div class="charts">${chart({ ...R.point, xlabel: "r (cm)", ylabel: "E (kN/C)", cursor: 'point', label: "点電荷の電場と距離", series: [{ pts: curve(kE(M.pointE), 6.5, 26) }] })}</div>
      <p class="hintline">球をクリックすると d<b>A</b>、箱をクリックすると各面が見られます。${arrowNote(SC.point)}</p>`,
    cam: { target: [STATIONS.gauss + 1.2, Y0, 0], az: -10, el: 14, dist: 29 }, lit: 'gauss', scene: 'gauss', look: {},
    fig: `q = ${nC(M.POINT.q)} nC、2つの閉曲面`,
  },
  {
    kicker: '10.2', title: "線電荷", sub: "それを囲む円筒",
    body: `
      <p class="lede">1 m あたり電荷 λ をもつ無限に長い直線。対称性から <b>E</b> は直線からまっすぐ外向きなので、半径 <i>r</i>、長さ <i>L</i> の同軸円筒で囲む。</p>
      <p>面を2つの底面と曲面の側面に分ける。底面では <b>E</b> ⊥ d<b>A</b> なので電束はない。側面では <b>E</b> ∥ d<b>A</b> で <i>E</i> は一定：</p>
      <div class="eq">${tex(String.raw`E \cdot 2\pi rL = \frac{\lambda L}{\varepsilon_0} \quad\Rightarrow\quad E = \frac{2k\lambda}{r}`)}</div>
      <p><i>L</i> は消え、電場は ${tex.inline(String.raw`1/r`)} のように小さくなる。点電荷より減り方がゆるやかだ。ここでは λ = ${nC(M.LINE.lam)} nC/m なので、10 cm で <i>E</i> = ${f(M.lineE(0.1), 0)} N/C。</p>
      <div class="charts">${chart({ ...R.line, xlabel: "r (cm)", ylabel: "E (kN/C)", cursor: 'line', label: "線電荷の電場と距離", series: [{ pts: curve(kE(M.lineE), 4.5, 22) }] })}</div>
      <p class="hintline">円筒をクリックすると底面が外れる。${arrowNote(SC.line)}</p>`,
    cam: { target: [STATIONS.line, Y0, 0], az: -32, el: 18, dist: 23 }, lit: 'line', scene: 'line', look: {},
    fig: "底面と側面",
  },
  {
    kicker: '10.3', title: "面と板", sub: "面を貫く円筒形の閉曲面",
    body: `
      <p class="lede">それぞれの面をまたぐように円筒面（ピルボックス）を置く。側面は <b>E</b> に平行なので、電束があるのは底面だけで、内部の電荷は σ<i>A</i>。</p>
      <table class="data">
        <tr><th></th><th>不導体の面</th><th>金属板</th></tr>
        <tr><td>出ていく電束</td><td>両方の底面：${tex.inline(String.raw`2EA`)}</td><td>片方の底面：${tex.inline(String.raw`EA`)}</td></tr>
        <tr><td>よって <i>E</i> =</td><td>${tex.inline(String.raw`\sigma/2\varepsilon_0`)} = ${f(M.SHEET.E, 0)} N/C</td><td>${tex.inline(String.raw`\sigma/\varepsilon_0`)} = ${f(M.PLATE.E, 0)} N/C</td></tr>
      </table>
      <p>金属内部では <i>E</i> = 0 なので、極板の内側の底面には電束がない。ここで σ = ${nC(M.SHEET.sigma)} nC/m² は、面上および極板の<i>各表面</i>上の単位面積あたりの電荷。どちらの電場も距離によらず一様である。</p>
      <div class="charts">${chart({ ...R.sheet, zero: true, xlabel: "中央からの高さ (cm)", ylabel: "E (kN/C、上向き)", label: "面と極板の、高さと電場",
        series: [{ cls: 'trend', pts: [[-15, -M.SHEET.E / 1000], [0, -M.SHEET.E / 1000], [0, M.SHEET.E / 1000], [15, M.SHEET.E / 1000]], tag: [-14, -M.SHEET.E / 1000 + 0.1, 'sheet'] },
          { pts: [[-15, -M.PLATE.E / 1000], [-3, -M.PLATE.E / 1000], [-3, 0], [3, 0], [3, M.PLATE.E / 1000], [15, M.PLATE.E / 1000]], tag: [5, M.PLATE.E / 1000 - 0.16, 'plate'] }] })}</div>
      <p class="hintline">どちらかをクリックすると円筒面が開く。${arrowNote(SC.sheet)}</p>`,
    cam: { target: [(STATIONS.sheet + STATIONS.plate) / 2, Y0, 0], az: -10, el: 24, dist: 30 }, lit: 'sheet', scene: 'sheet', look: {},
    fig: "面電荷と金属板",
  },
  {
    kicker: '10.4', title: "金属球", sub: "内側と外側",
    body: `
      <p class="lede">導体では、電荷は<b>表面</b>に広がる。金属内部のガウス球は電荷をまったく囲まない。</p>
      <table class="data">
        <tr><td>${tex.inline(String.raw`r < R`)}</td><td>${tex.inline(String.raw`q_\text{enc} = 0`)}</td><td>${tex.inline(String.raw`E = 0`)}</td></tr>
        <tr><td>${tex.inline(String.raw`r > R`)}</td><td>${tex.inline(String.raw`q_\text{enc} = Q`)}</td><td>${tex.inline(String.raw`E \cdot 4\pi r^2 = Q/\varepsilon_0`)} → ${tex.inline(String.raw`E = kQ/r^2`)}</td></tr>
      </table>
      <p>外部では、球は中心にある点電荷のようにふるまう。電場は表面で 0 から ${tex.inline(String.raw`kQ/R^2`)} = ${f(M.cSphere.E(M.SPH.R), 0)} N/C に跳ね上がる。ここでは <i>Q</i> = ${nC(M.SPH.Q)} nC、<i>R</i> = ${f(M.SPH.R * 100, 0)} cm。中が見えるように一部を切り取ってある。</p>
      <div class="charts">${sphereChart(M.cSphere.E, 'csphere')}</div>
      <p class="hintline">球をクリックすると、ガウス球が囲むものが見られる。${arrowNote(SC.sphere)}</p>`,
    cam: { target: [STATIONS.csphere, Y0, 0], az: -24, el: 16, dist: 16 }, lit: 'csphere', scene: 'csphere', look: {},
    fig: "電荷は表面だけ",
  },
  {
    kicker: '10.5', title: "絶縁体の球", sub: "電荷が内部全体に分布",
    body: `
      <p class="lede">絶縁体では電荷は動かない：ここでは体積全体に一様に分布し、${tex.inline(String.raw`\rho = Q/(\tfrac43 \pi R^3)`)} = ${f(M.SPH.rho * 1e6, 3)} μC/m³。</p>
      <p>内部では <i>q</i><sub>enc</sub> = ρ⁴⁄₃π<i>r</i>³：内部では小さい <i>r</i>、外部では大きい <i>R</i> を使う。</p>
      <table class="data eqs">
        <tr><td>${tex.inline(String.raw`E \cdot 4\pi r^2 = \rho\tfrac43 \pi r^3/\varepsilon_0`)}</td><td>${tex.inline(String.raw`E = \rho r/3\varepsilon_0`)}、内部</td></tr>
        <tr><td>${tex.inline(String.raw`E \cdot 4\pi r^2 = \rho\tfrac43 \pi R^3/\varepsilon_0`)}</td><td>${tex.inline(String.raw`E = kQ/r^2`)}、外部</td></tr>
      </table>
      <p><i>E</i> は表面で最大になるまで直線的に増え、その後 ${tex.inline(String.raw`1/r^2`)} で減る。外部では金属球（同じ <i>Q</i>、<i>R</i>）と一致する。中空なら、空洞内で <i>E</i> = 0。</p>
      <div class="charts">${sphereChart(M.iSphere.E, 'isphere')}</div>
      <p class="hintline">球をクリックすると囲まれた電荷が見られる。${arrowNote(SC.sphere)}</p>`,
    cam: { target: [STATIONS.isphere, Y0, 0], az: -24, el: 16, dist: 16 }, lit: 'isphere', scene: 'isphere', look: {},
    fig: "内部で E ∝ r、外部で 1/r²",
  },
  {
    kicker: '10.6', title: "帯電した棒", sub: "金属と絶縁体",
    body: `
      <p class="lede">半径 <i>R</i> = ${f(M.ROD.R * 100, 0)} cm の長い棒が2本あり、それぞれ 1 m あたり λ = ${nC(M.ROD.lam)} nC の電荷をもつ。それぞれを同軸円筒で囲む。底面を通る電束はない。</p>
      <table class="data">
        <tr><th></th><th>金属（表面に σ）</th><th>絶縁体（内部に ρ）</th></tr>
        <tr><td>${tex.inline(String.raw`r < R`)}</td><td>${tex.inline(String.raw`E = 0`)}</td><td>${tex.inline(String.raw`E = \rho r/2\varepsilon_0`)}</td></tr>
        <tr><td>${tex.inline(String.raw`r > R`)}</td><td>${tex.inline(String.raw`E = \sigma R/\varepsilon_0r`)}</td><td>${tex.inline(String.raw`E = \rho R^2/2\varepsilon_0r`)}</td></tr>
      </table>
      <p>絶縁体の内部では <i>q</i><sub>enc</sub> = ρπ<i>r</i>²<i>L</i> で、${tex.inline(String.raw`E \cdot 2\pi rL = q_\text{enc}/\varepsilon_0`)}。外側ではどちらも ${tex.inline(String.raw`2k\lambda/r`)} となり、直線電荷と同じになる。中空の絶縁体の棒や球では、空洞内で <i>E</i> = 0。</p>
      <div class="charts">${chart({ ...R.rod, xlabel: "r (cm)", ylabel: "E (kN/C)", cursors: ['crod', 'irod'], label: "棒の電場と距離", vlines: [[5, 'R']],
        series: [{ cls: 'trend', pts: curve(kE(M.cRod.E), 0.001, 17, 120), tag: [1.2, 0.07, 'metal'] }, { pts: curve(kE(M.iRod.E), 0.001, 17, 120), tag: [1.6, 0.36, 'insulator'] }] })}</div>
      <p class="hintline">棒をクリックすると、円筒が囲む電荷が見える。${arrowNote(SC.rod)}</p>`,
    cam: { target: [(STATIONS.crod + STATIONS.irod) / 2, Y0 + 0.3, 0], az: -12, el: 14, dist: 19 }, lit: 'irod', scene: 'rods', look: {},
    fig: "左は金属、右は絶縁体",
  },
  {
    kicker: '10.7', title: "一様でない電荷", sub: "ρ(r) = br",
    body: `
      <p class="lede">ρ が <i>r</i> とともに変わるときは、薄い球殻を足し合わせます。各球殻の電荷は ρ(<i>r</i>) · 4π<i>r</i>² d<i>r</i> です。</p>
      <div class="eq">${tex(String.raw`q_\text{enc} = \int_0^r br' \cdot 4\pi r'^2\,dr' = \pi b r^4`)}</div>
      <p>内部では ${tex.inline(String.raw`E \cdot 4\pi r^2 = \pi br^4/\varepsilon_0`)} → ${tex.inline(String.raw`E = br^2/4\varepsilon_0`)}。外部では ${tex.inline(String.raw`E = bR^4/4\varepsilon_0r^2`)}。ここで <i>b</i> = ${f(M.SPH.b * 1e6, 2)} μC/m⁴ とすると、全電荷は同じ ${nC(M.SPH.Q)} nC です。</p>
      <table class="data"><tr><th>${tex.inline(String.raw`\rho(r)`)}</th><td>${tex.inline(String.raw`C`)}</td><td>${tex.inline(String.raw`br`)}</td><td>${tex.inline(String.raw`br^2`)}</td><td>${tex.inline(String.raw`br^3`)}</td></tr><tr><th>内部の E ∝</th><td>${tex.inline(String.raw`r`)}</td><td>${tex.inline(String.raw`r^2`)}</td><td>${tex.inline(String.raw`r^3`)}</td><td>${tex.inline(String.raw`r^4`)}</td></tr></table>
      <div class="charts">${sphereChart(M.nSphere.E, 'nsphere', [{ cls: 'trend', pts: curve(kE(M.iSphere.E), 0.001, 10, 40), tag: [3.5, 0.95, 'uniform'] }])}</div>
      <p class="hintline">電荷の点は中心に向かうほどまばらになります。${arrowNote(SC.sphere)}</p>
`,
    cam: { target: [STATIONS.nsphere, Y0, 0], az: -24, el: 16, dist: 16 }, lit: 'nsphere', scene: 'nsphere', look: {},
    fig: "表面に近いほど密",
  },
  {
    kicker: '10.8', title: "導体", sub: "静電平衡：ファラデーケージ",
    body: `
      <p class="lede">導体内の電荷が動かなくなると：</p>
      <ol class="rules">
        <li>金属内部のいたるところで <i>E</i> = 0。</li>
        <li>余分な電荷はすべて表面にある。</li>
        <li>表面のすぐ外では <b>E</b> は表面に垂直で、${tex.inline(String.raw`E = \sigma/\varepsilon_0`)}。</li>
        <li>内部の空洞に電荷がなければ、電場はない：<b>静電遮蔽</b>（ファラデーケージ）。</li>
      </ol>
      <p>この帯電していない球殻は、${f(M.CAGE.E0 / 1000, 1)} kN/C の一様な電場中にあります。電子は左に集まり、右が正になります。それらの電場が内部で <b>E</b><sub>0</sub> を打ち消し、電気力線を曲げて表面に垂直に当たるようにします。（電流が流れていると、導線内の <i>E</i> はゼロではありません。）</p>
      <div class="charts">${chart({ ...R.cage, xlabel: "x (cm)", ylabel: "E (kN/C)", label: "殻を貫く軸上の電場", vlines: [[-14, '−R'], [14, 'R']],
        series: [{ pts: curve(x => M.len(M.cageField([x / 100, 0, 0])) / 1000, -40, 40, 400) }] })}</div>
      <p class="hintline">球殻をクリックすると、金属内のガウス面が見られます。${arrowNote(SC.cage)}</p>`,
    cam: { target: [STATIONS.cage, Y0, 0], az: -18, el: 14, dist: 21 }, lit: 'cage', scene: 'cage', look: {},
    fig: "殻の内部に電場はない",
  },
];

// ---------- click a scene: what it breaks into ----------
const rNow = (s, sc) => M.breathe(s.clock, sc.rMin, sc.rMax, sc.T);
const sphereFacts = model => s => { const r = rNow(s, M.SPH); return [["ガウス面の半径 r", `${f(r * 100, 1)} cm (R = ${f(M.SPH.R * 100, 0)} cm)`], ["q<sub>enc</sub>", `${nC(model.qenc(r))} nC`], ["電束 q<sub>enc</sub>/ε<sub>0</sub>", `${f(model.qenc(r) / M.EPS0, 1)} N·m²/C`], ["E = 電束 / 4πr²", `${f(model.E(r), 0)} N/C`]]; };
const rodFacts = model => s => { const r = rNow(s, M.ROD); return [["ガウス面の半径 r", `${f(r * 100, 1)} cm (R = ${f(M.ROD.R * 100, 0)} cm)`], ["長さ L の円筒", `${f(M.ROD.L * 100, 0)} cm`], ["q<sub>enc</sub>", `${f(model.qenc(r) * 1e12, 0)} pC`], ["E = q<sub>enc</sub>/(ε<sub>0</sub> 2πrL)", `${f(model.E(r), 0)} N/C`]]; };
export const PLATES = {
  flux: { text: `<b>E</b> は、<b>A</b> に沿った成分 <i>E</i> cos θ と、面に沿って通り抜けずにかすめていく成分 <i>E</i> sin θ に分かれます。電束に寄与するのは前者だけです。言い換えると、電場の方向から見た正方形の影の面積は <i>A</i> cos θ（破線）です。`,
    facts: s => { const d = M.fluxAngle(s.clock); return [['θ', `${f(d, 1)}°`], ["E cos θ", `${f(M.FLUX.E * Math.cos(d * Math.PI / 180), 0)} N/C`], ['A', `${f(M.FLUX.A, 3)} m²`], ["Φ = EA cos θ", `${f(M.flux(d), 1)} N·m²/C`]]; } },
  gauss: { text: `微小な面 d<b>A</b>（黒）はどれも真外向きで、<b>E</b>（青）と同じ向きです。よってどの面でも <b>E</b> · d<b>A</b> = <i>E</i> d<i>A</i> となり、球面上で <i>E</i> はどこでも等しいので ${tex.inline(String.raw`\oint E\,dA = E\cdot 4\pi r^2`)}。`,
    facts: s => { const r = rNow(s, M.POINT); return [['r', `${f(r * 100, 1)} cm`], ["E = kq/r²", `${f(M.pointE(r), 0)} N/C`], ['4πr²', `${f(4 * Math.PI * r * r, 4)} m²`], ["Φ = E · 4πr²", `${f(M.pointE(r) * 4 * Math.PI * r * r, 1)} N·m²/C`], ["q/ε<sub>0</sub>", `${f(M.POINT.flux, 1)} N·m²/C`]]; } },
  box: { text: `6つの面をばらしたもので、各面にその電束（N·m²/C）を記しています。電荷の電場から数値的に合計したものです。電荷に最も近い面では電束は入り（−）、ほかの5面では出ます（+）。合計はゼロ：箱は電荷を含みません。`,
    facts: () => { const b = M.boxFaces(); return [["手前の面（入る）", `${f(b[1], 1)} N·m²/C`], ["奥の面", `${f(b[0], 1)} N·m²/C`], ["4つの辺", `${f(b[2] + b[3] + b[4] + b[5], 1)} N·m²/C`], ['total', `${f(Math.abs(b.reduce((a, c) => a + c)) < 0.05 ? 0 : b.reduce((a, c) => a + c), 1)} N·m²/C`]]; } },
  line: { text: `底面を外します。底面では電場が面に沿っている（灰色の矢印）ので <b>E</b> ⊥ d<b>A</b> となり、電束は通りません。電束はすべて曲面の側面から出ていき、そこでは <b>E</b> ∥ d<b>A</b> です。`,
    facts: s => { const r = rNow(s, M.LINE); return [['r', `${f(r * 100, 1)} cm`], ["側面積 2πrL", `${f(2 * Math.PI * r * M.LINE.L, 4)} m²`], ["E = 2kλ/r", `${f(M.lineE(r), 0)} N/C`], ["側面を貫く電束", `${f(M.lineE(r) * 2 * Math.PI * r * M.LINE.L, 2)} N·m²/C`], ["λL/ε<sub>0</sub>", `${f(M.LINE.lam * M.LINE.L / M.EPS0, 2)} N·m²/C`]]; } },
  sheet: { text: `底面を持ち上げます。各底面からは外向きに <i>EA</i> の電束が出て、側面からは出ません。${tex.inline(String.raw`2EA = \sigma A/\varepsilon_0`)} なので、円筒の高さによらず ${tex.inline(String.raw`E = \sigma/2\varepsilon_0`)}。`,
    facts: () => [['σ', `${nC(M.SHEET.sigma)} nC/m²`], ["底面積 A", `${f(M.SHEET.Abox * 1e4, 1)} cm²`], ["q<sub>enc</sub> = σA", `${f(M.SHEET.sigma * M.SHEET.Abox * 1e12, 1)} pC`], ["E = σ/2ε<sub>0</sub>", `${f(M.SHEET.E, 0)} N/C`]] },
  plate: { text: `内側の底面は <i>E</i> = 0 の金属内にあるので、電束が通るのは外側の底面だけ：${tex.inline(String.raw`EA = \sigma A/\varepsilon_0`)}。σ は面電荷と同じでも、電場は2倍になる。`,
    facts: () => [["各面の σ", `${nC(M.PLATE.sigma)} nC/m²`], ["金属内の E", '0'], ["外側の E = σ/ε<sub>0</sub>", `${f(M.PLATE.E, 0)} N/C`]] },
  csphere: { text: `金属が薄く消えます。内部では、ガウス球は何も囲まないので、電束も電場もありません。金属より大きくなると <i>Q</i> 全体（赤い球殻）を囲み、<i>E</i> = <i>kQ</i>/<i>r</i>² となります。`, facts: sphereFacts(M.cSphere) },
  isphere: { text: `赤い球はガウス球が囲む電荷です。内部では電荷が <i>r</i>³ に比例して増え、面積は <i>r</i>² に比例して増えるので、<i>E</i> は <i>r</i> に比例します。外部では電荷は <i>Q</i> で止まります。`, facts: sphereFacts(M.iSphere) },
  nsphere: { text: `赤い球は囲まれた電荷で、今度は π<i>br</i>⁴ です。外側の球殻ほど多くの電荷をもつので <i>r</i>⁴ に比例して急に増え、<i>E</i> = <i>q</i><sub>enc</sub>/(4π<i>r</i>²ε<sub>0</sub>) は <i>r</i>² に比例します。`, facts: sphereFacts(M.nSphere) },
  crod: { text: `金属が薄く消えます。金属内部のガウス円筒は電荷を囲みません。外側では σ · 2π<i>RL</i>（赤）を囲み、<i>E</i> · 2π<i>rL</i> = σ2π<i>RL</i>/ε<sub>0</sub> となります。`, facts: rodFacts(M.cRod) },
  irod: { text: `赤い芯はガウス円筒内の電荷で、<i>r</i> &lt; <i>R</i> では ρπ<i>r</i>²<i>L</i> です。ε<sub>0</sub> と側面積 2π<i>rL</i> で割ると <i>E</i> = ρ<i>r</i>/2ε<sub>0</sub>。`, facts: rodFacts(M.iRod) },
  cage: { text: `金属内部に描いたガウス球（破線）。その上で <i>E</i> = 0 なので、正味の電荷を囲みません：内壁に電荷はなく、空洞に電場はありません。表面の矢印は表面に垂直で、− 側では入り、+ 側では出ています。`,
    facts: () => [["E<sub>0</sub>", `${f(M.CAGE.E0, 0)} N/C`], ["+極での σ", `${f(M.cageSigma(1) * 1e9, 2)} nC/m²`], ["極での E = σ/ε<sub>0</sub>", `${f(M.cageSigma(1) / M.EPS0, 0)} N/C`], ["空洞内の E", '0'], ["殻の正味の電荷", '0']] },
};
