// Chapter 13, page by page (after the AP Physics C E&M organizer, Units 5 and 6). Text and a chart
// on the left page; on the right, the camera, the lit scene and what is shown. Numbers from model.js.
import * as M from './model.js';
import { STATIONS, HS, MAG, SPEEDUP, LEN_SCALE, K_DOT } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 2) => (x < -1e-12 ? '−' : '') + Math.abs(x).toFixed(n);
const sci = (x, n = 2) => { const e = Math.floor(Math.log10(Math.abs(x))); return `${(x / 10 ** e).toFixed(n)} × 10<sup>${e < 0 ? '−' : ''}${Math.abs(e)}</sup>`; };
const heightNote = `高さ：1マスあたり ${f(1 / HS, 0)} V。`;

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
    kicker: "第13章", title: "電流", sub: "移動する電荷",
    body: `
      <p class="lede">電池は2つの端子の間に一定の電位差を保ちます。導線でつなぐと、金属内部の電場が自由電荷を押し動かします。これが<b>電流</b>です。</p>
      <div class="eq">${tex(String.raw`I = \frac{dq}{dt} = nqAv_d,\quad J = \frac{I}{A} = nqv_d = \sigma E`)}</div>
      <p>1 A = 1 C/s で、<i>正</i>の電荷が動くとして数えます。電子は逆向きにドリフトします。長さ Δ<i>x</i> = <i>v</i><sub>d</sub>Δ<i>t</i> の部分には <i>nqA</i>Δ<i>x</i> の電荷があり、そのすべてが Δ<i>t</i> の間に <i>A</i> を通過します。一般に ${tex.inline(String.raw`I = \int \vec{J}\cdot d\vec{A}`)} です。</p>
      <table class="data">
        <tr><td>断面積 1 mm² の銅に 1 A：<i>n</i></td><td>${sci(CU.n, 1)} m⁻³</td></tr>
        <tr><td>ドリフト速度 <i>v</i><sub>d</sub></td><td>${f(CU.vd * 1e3, 3)} mm/s</td></tr>
      </table>
      <p>各電子は加速し、イオンに衝突して止まり、再び動き出します（ドルーデモデル）。平均すると <i>v</i><sub>d</sub> で、1 m 進むのに ${f(CU.hours, 1)} 時間かかります。それでも電球がすぐにつくのは、電場が導線を一気に伝わるからです。</p>
      <div class="charts">${chart({ ...R.drude, xlabel: "時間(衝突)", ylabel: "1個の電子の速さ / v_d", cursors: ['drude'], label: "1個の電子ののこぎり波状の速さと、その平均であるドリフト速度",
        series: [{ pts: curve(t => M.drudeV(t, 1, 1), 0, 3.999, 400) }, { cls: 'trend', pts: [[0, 1], [4, 1]], tag: [3.25, 1, 'v_d'] }] })}</div>
      <p class="hintline">導線をクリックすると、<i>A</i> を通過する部分が表示されます。実物の ${MAG} 倍の大きさで描いています。ドリフトは実際の ${SPEEDUP} 倍の速さです。</p>`,
    cam: { target: [STATIONS.wire, 0.95, 0], az: -16, el: 14, dist: 21 }, lit: 'wire', scene: 'wire', look: {},
    fig: "電子は電流と逆向きにドリフトする",
  },
  {
    kicker: '13.1', title: "抵抗", sub: "長く細いほど抵抗が大きい",
    body: `
      <p class="lede"><b>抵抗</b> ${tex.inline(String.raw`R = \frac{\Delta V}{I}`)} は、単位はオーム (V/A) で、物体に電流を流すことの難しさを表します。</p>
      <div class="eq">${tex(String.raw`R = \frac{\rho L}{A} = \frac{L}{\sigma A}`)}</div>
      <p>物質によって<b>抵抗率</b> ${tex.inline(String.raw`\rho = \frac{1}{\sigma}`)} が決まり（銅 ${sci(M.RHO.copper, 2)}、ニクロム ${sci(M.RHO.nichrome, 2)} Ω·m）、形状によって <i>L</i>/<i>A</i> が決まります。長さが2倍なら、2本を直列につないだのと同じで <i>R</i> は2倍。直径が2倍なら、細い線4本を並べたのと同じで <i>R</i> は4分の1です。</p>
      <p>直径 ${f(M.RES.dThin * 1e3, 1)} mm と ${f(M.RES.dThick * 1e3, 1)} mm のニクロム線に、それぞれ 1.5 V を加えます。どちらもキャリアのドリフトの速さは同じ（${tex.inline(String.raw`E = \frac{\Delta V}{L}`)} が同じ）ですが、太い方はキャリアが4倍あります。</p>
      <div class="charts">${chart({ ...R.res, xlabel: "長さ L (m)", ylabel: "R (Ω)", cursors: ['thin', 'thick'], label: "2種類の直径での長さと抵抗の関係",
        series: [{ pts: curve(M.rThin, 0, 2, 4), tag: [1.15, M.rThin(1.15), 'd'] }, { pts: curve(M.rThick, 0, 2, 4), tag: [1.5, M.rThick(1.5), '2d'] }] })}</div>
      <p class="hintline">クリックすると太い導線が4本に分かれます。長さは 1 m あたり ${LEN_SCALE * 100} cm で表示、太さは拡大しています。</p>`,
    cam: { target: [STATIONS.resist - 0.5, 0.35, 0], az: -14, el: 30, dist: 15 }, lit: 'wires', scene: 'wires', look: {},
    fig: "同じ 1.5 V、異なる形状",
  },
  {
    kicker: '13.2', title: "オームの法則", sub: "V = IR",
    body: `
      <p class="lede">オームの法則に従う導体では、電流はかかる電圧に比例する。その比が抵抗である。</p>
      <p>金属中のオームの法則 <i>J</i> = σ<i>E</i> から始め、導線に沿って ${tex.inline(String.raw`E = \frac{\Delta V}{L}`)} とする：</p>
      <div class="eq">${tex(String.raw`I = JA = \frac{\sigma A\,\Delta V}{L}\quad\Rightarrow\quad \Delta V = IR`)}</div>
      <p>${M.OHM.R} Ω に ${M.OHM.E} V をかけると ${f(ohmI, 1)} A が流れる。各点はその電位の高さに描いてある。電池は電荷を ${M.OHM.E} V 持ち上げ、理想的な導線は水平のまま、抵抗は下り坂になる。電流に沿って抵抗を通ると電位は<i>下がる</i>。</p>
      <div class="charts">${chart({ x0: 0, x1: 9, y0: 0, y1: 3, xlabel: "ΔV (V)", ylabel: "I (A)", label: "3 Ω の抵抗の電流と電圧の関係：直線",
        series: [{ pts: [[0, 0], [9, 3]], tag: [6.6, 2.15, "傾き 1/R"] }], marks: [[M.OHM.E, ohmI, `${M.OHM.E} V、${f(ohmI, 1)} A`, 8, 14]] })}</div>
      <p class="hintline">クリックすると抵抗内の電場を表示。${heightNote}</p>`,
    cam: { target: [STATIONS.ohm, 0.8, 0.1], az: -34, el: 16, dist: 14 }, lit: 'ohm', scene: 'ohm', look: { ohm: 1 },
    fig: "電池で上がり、抵抗で下がる",
  },
  {
    kicker: '13.3', title: "電力", sub: "P = IΔV",
    body: `
      <p class="lede">1 C の電荷は電池の中で Δ<i>V</i> J のエネルギーを得て、抵抗の中で熱として（電球では光としても）放出します。</p>
      <div class="eq">${tex(String.raw`P = \frac{dU}{dt} = I\,\Delta V = I^2R = \frac{\Delta V^2}{R}`)}</div>
      <p>後ろの2つは Δ<i>V</i> = <i>IR</i> を使った式です。電流がわかっているとき（直列）は <i>I</i>²<i>R</i>、電圧がわかっているとき（並列）は ${tex.inline(String.raw`\frac{\Delta V^2}{R}`)} を使います。単位はワット (J/s) です。</p>
      <table class="data">
        <tr><td>${tex.inline(String.raw`I\Delta V`)}</td><td>${tex.inline(String.raw`${f(bulbI, 2)}\ \text{A} \times ${M.BULB.E}\ \text{V} = ${f(bulbP, 1)}\ \text{W}`)}</td></tr>
        <tr><td>${tex.inline(String.raw`I^2R`)}</td><td>${tex.inline(String.raw`(${f(bulbI, 2)}\ \text{A})^2 \times ${M.BULB.R}\ \Omega = ${f(bulbI ** 2 * M.BULB.R, 1)}\ \text{W}`)}</td></tr>
        <tr><td>${tex.inline(String.raw`\Delta V^2/R`)}</td><td>${tex.inline(String.raw`(${M.BULB.E}\ \text{V})^2 / ${M.BULB.R}\ \Omega = ${f(M.BULB.E ** 2 / M.BULB.R, 1)}\ \text{W}`)}</td></tr>
      </table>
      <p>エネルギー <i>E</i> = <i>Pt</i>：${M.BULB.run} s ごとに ${f(bulbP * M.BULB.run, 0)} J。</p>
      <div class="charts">${chart({ ...R.energy, xlabel: "時間 (s)", ylabel: "エネルギー (J)", cursors: ['energy'], label: "供給されたエネルギーと時間の関係：傾き P の直線", series: [{ pts: [[0, 0], [M.BULB.run, bulbP * M.BULB.run]], tag: [5.2, 25, "傾き P = 6 W"] }] })}</div>
      <p class="hintline">電球をクリックするとガラスが外れます。</p>`,
    cam: { target: [STATIONS.power, 0.25, 0.05], az: -14, el: 42, dist: 12.5 }, lit: 'bulb', scene: 'bulb', look: {},
    fig: "6 W の熱と光",
  },
  {
    kicker: '13.4', title: "起電力", sub: "実際の電池",
    body: `
      <p class="lede"><b>起電力</b> ℰ は、電池の化学反応が 1 C の電荷ごとに与えるエネルギーです。名前に「力」とありますが、力ではありません。</p>
      <p>実際の電池には<b>内部抵抗</b> <i>r</i> があり、電流は電池の内部で <i>Ir</i> の電圧を失います：</p>
      <div class="eq">${tex(String.raw`\Delta V_\text{terminal} = \mathcal{E} - Ir,\quad I = \frac{\mathcal{E}}{R + r}`)}</div>
      <p>ここでは ℰ = ${M.CELL.E} V、<i>r</i> = ${M.CELL.r} Ω で、電球の <i>R</i> は ${M.CELL.Rmin}–${M.CELL.Rmax} Ω の範囲で変化します。電流が大きいほど端子電圧は下がり、<i>I</i>²<i>r</i> が電池を温めます。電球が受け取る電力は ${tex.inline(String.raw`\frac{\mathcal{E}^2 R}{(R + r)^2}`)} で、<i>R</i> = <i>r</i> のとき ${tex.inline(String.raw`\frac{dP}{dR} = 0`)} となり最も明るくなります：${tex.inline(String.raw`\frac{\mathcal{E}^2}{4r} = ${f(M.CELL.E ** 2 / (4 * M.CELL.r), 0)}\ \text{W}`)}。</p>
      <div class="charts">${chart({ ...R.pload, xlabel: "負荷 R (Ω)", ylabel: "電球の消費電力 (W)", cursors: ['pload'], vlines: [[M.CELL.r, 'r']], label: "負荷抵抗と負荷の消費電力(R = r で最大)",
        series: [{ pts: curve(M.loadP, 0, 8) }] })}</div>
      <p class="hintline">電池をクリックすると中が開きます。${heightNote}</p>`,
    cam: { target: [STATIONS.cell, 0.2, 0.05], az: -14, el: 42, dist: 14 }, lit: 'cell', scene: 'cell', look: {},
    fig: "起電力 12 V、内部抵抗 2 Ω",
  },
  {
    kicker: '13.5', title: "直列と並列", sub: "一本道か、横に並べるか",
    body: `
      <p class="lede"><b>直列</b>では電流の通り道が1つなので、各抵抗を流れる電流は同じで、電圧は足し合わされます。<b>並列</b>ではどの枝も同じ2点の間にあるので、電圧は同じで、電流は足し合わされます。</p>
      <div class="eq">${tex(String.raw`R_s = R_1 + R_2,\quad \frac{1}{R_p} = \frac{1}{R_1} + \frac{1}{R_2} + \cdots`)}</div>
      <table class="data cols">
        <tr><th>直列、9 V</th><th>並列、9 V</th></tr>
        <tr><td>${tex.inline(String.raw`R_\text{eq} = 2 + 4 = 6\ \Omega`)}</td><td>${tex.inline(String.raw`R_\text{eq} = ${f(M.parallelR([2, 4, 6]), 3)}\ \Omega`)}</td></tr>
        <tr><td>${tex.inline(String.raw`I = 9/6 = 1.5\ \text{A}`)}</td><td>${tex.inline(String.raw`I_1 = 9/2 = 4.5\ \text{A}`)}</td></tr>
        <tr><td>${tex.inline(String.raw`\Delta V_1 = 1.5 \times 2 = 3\ \text{V}`)}</td><td>${tex.inline(String.raw`I_2 = 9/4 = 2.25\ \text{A}`)}</td></tr>
        <tr><td>${tex.inline(String.raw`\Delta V_2 = 1.5 \times 4 = 6\ \text{V}`)}</td><td>${tex.inline(String.raw`I_3 = 9/6 = 1.5\ \text{A}`)}</td></tr>
        <tr><td>${tex.inline(String.raw`3 + 6 = 9\ \text{V}`)} ✓</td><td>${tex.inline(String.raw`I = 8.25\ \text{A}`)} ✓</td></tr>
      </table>
      <p>直列に増やすと <i>R</i><sub>eq</sub> は大きくなり、並列に増やすと小さくなって、最も小さい枝の抵抗よりも小さくなります。並列では、枝の電流が合流する幹線部分で点が速く動きます。</p>
      <p class="hintline">どちらかの回路をクリックすると立ち上がります。点の速さ ∝ 電流（並列では 1 A あたり ${f(K_DOT.parallel / K_DOT.series, 1)} 倍の速さ）。</p>`,
    cam: { target: [STATIONS.sp + 0.07, 0.1, 0.1], az: -5, el: 50, dist: 20.5 }, lit: null, scene: 'sp', look: {},
    fig: "2 Ω と 4 Ω;2、4、6 Ω",
  },
  {
    kicker: '13.6', title: "組み合わせ", sub: "まとめてから、逆にたどる",
    body: `
      <p class="lede">直列と並列の部分からなる回路は、段階的に1つの合成抵抗にまとめられます。そのあと逆にたどって、各部分の電圧と電流を求めます。</p>
      <ol class="rules">
        <li>R<sub>2</sub>、R<sub>4</sub>、R<sub>5</sub> には同じ電流が流れます：直列なので 4 + 2 + 2 = ${M.COMBO.R245} Ω。</li>
        <li>R<sub>3</sub> とその ${M.COMBO.R245} Ω は同じ2点の間にあります：並列なので ${tex.inline(String.raw`\frac{1}{\frac12 + \frac18} = ${f(M.COMBO.R2345, 1)}\ \Omega`)}。</li>
        <li>それに R<sub>1</sub> が直列：<i>R</i><sub>eq</sub> = 2 + ${f(M.COMBO.R2345, 1)} = ${f(M.COMBO.Req, 1)} Ω、よって <i>I</i> = 9/${f(M.COMBO.Req, 1)} = ${f(9 / M.COMBO.Req, 1)} A。</li>
      </ol>
      <table class="data">
        <tr><th>逆にたどる</th><th>Δ<i>V</i></th><th><i>I</i></th></tr>
        <tr><td>R<sub>1</sub></td><td>${tex.inline(String.raw`2.5 \times 2 = 5\ \text{V}`)}</td><td>2.5 A</td></tr>
        <tr><td>R<sub>3</sub>（並列部分）</td><td>${tex.inline(String.raw`9 - 5 = 4\ \text{V}`)}</td><td>${tex.inline(String.raw`4/2 = 2.0\ \text{A}`)}</td></tr>
        <tr><td>R<sub>2</sub>、R<sub>4</sub>、R<sub>5</sub></td><td>2, 1, 1 V</td><td>${tex.inline(String.raw`4/8 = 0.5\ \text{A}`)}</td></tr>
      </table>
      <p>どの段階でも同じ 2.5 A が流れます。これが「合成（等価）」の意味です。（ワークシートでは R<sub>245</sub> = 10 Ω、3.667 Ω と書かれていますが、図の表示どおりなら 4 + 2 + 2 = 8 Ω です。）</p>
      <p class="hintline">回路全体 (1) をクリックすると立ち上がります。</p>`,
    cam: { target: [STATIONS.combo, 0.1, 0.15], az: -4, el: 56, dist: 27 }, lit: 'combo', scene: 'combo', look: {},
    fig: "5つの抵抗を1つに",
  },
  {
    kicker: '13.7', title: "キルヒホッフの法則", sub: "電荷とエネルギーの保存",
    body: `
      <p class="lede">2つの電池が別々の枝にあると、1つの抵抗にはまとめられません。キルヒホッフの2つの法則なら必ず解けます。</p>
      <ul class="rules"><li><b>第1法則</b>（電荷の保存）：流れ込む電流 = 流れ出る電流。点 A では <i>I</i><sub>1</sub> = <i>I</i><sub>2</sub> + <i>I</i><sub>3</sub>。</li>
        <li><b>第2法則</b>（エネルギーの保存）：どの閉回路を一周しても ${tex.inline(String.raw`\sum \Delta V = 0`)}。抵抗を電流の向きに通ると −<i>IR</i>、電池を − から + へ通ると +ℰ。</li></ul>
      <div class="eq">${tex(String.raw`\text{1:}\quad -10I_1 - 5I_2 - 10I_1 + 12 = 0`)}</div>
      <div class="eq">${tex(String.raw`\text{2:}\quad -20I_3 + 6 - 20I_3 + 5I_2 = 0`)}</div>
      <p>よって <i>I</i><sub>1</sub> = ${f(kI('R1'), 2)} A、<i>I</i><sub>2</sub> = ${f(kI('R5'), 2)} A、<i>I</i><sub>3</sub> = ${f(kI('R3'), 2)} A で、ワークシートの答えと一致します。ただしこれは、ここに描いたように 6 V の電池の + 側が下にある場合です。ワークシートの図では + が上に描かれています。その場合は閉回路2で −6 となり、<i>I</i><sub>3</sub> = ${f(kd.I[2], 3)} A で電流は逆向きになります。</p>
      <p class="hintline">クリックすると立ち上がり、各閉回路をたどります。${heightNote}</p>`,
    cam: { target: [STATIONS.kirch, 0.3, 0.1], az: -8, el: 46, dist: 16 }, lit: 'kirch', scene: 'kirch', look: {},
    fig: "I₁ = I₂ + I₃;各閉回路で ΣΔV = 0",
  },
  {
    kicker: '13.8', title: "RC 回路", sub: "充電と放電",
    body: `
      <p class="lede"><b>a</b> では電池が <i>R</i> を通してコンデンサーを充電し、<b>b</b> ではコンデンサーが空になるまで <i>R</i> を通して電流を押し戻します。</p>
      <div class="eq">${tex(String.raw`\mathcal{E} - IR - \frac{q}{C} = 0,\quad I = \frac{dq}{dt}`)}</div><div class="eq">${tex(String.raw`q = \mathcal{E}C\left(1 - e^{-t/RC}\right)`)}</div>
      <p>(変数分離:${tex.inline(String.raw`\int \frac{dq}{\mathcal{E}C - q} = \int \frac{dt}{RC}`)}。)${tex.inline(String.raw`I = \frac{\mathcal{E}}{R}e^{-t/RC}`)}。τ = <i>RC</i> = ${f(RC.tau, 1)} s:τ だけたつと、<i>q</i> は ℰ<i>C</i> = ${f(RC.Qmax * 1e3, 1)} mC の 63.2%、<i>I</i> は ℰ/<i>R</i> = ${f(RC.Imax * 1e3, 1)} mA の 36.8% になります。放電では <i>q</i> = <i>Q</i><sub>max</sub>e<sup>−<i>t</i>/<i>RC</i></sup>。</p>
      <p>空のコンデンサーは導線のように、満杯のコンデンサーは断線のようにふるまいます。電池がした仕事 <i>Q</i>ℰ = ${f(RC.Qmax * RC.E * 1e3, 1)} mJ のうち、半分が蓄えられ、半分が熱になります。</p>
      <div class="charts">${chart({ ...R.rc, xlabel: "時間 (s)", ylabel: "最大値に対する %", cursors: ['rcq', 'rci'], vlines: [[RC.tau, 'τ'], [RC.Tch, 'b'], [RC.Tch + RC.tau, 'τ']],
        label: "充電・放電中の電荷と電流の時間変化",
        series: [{ cls: 'zero', pts: [[0, 0], [RC.cycle, 0]] }, { pts: curve(t => 100 * M.rc(t).Q / RC.Qmax, 0, RC.cycle - 1e-6, 400), tag: [3.5, 92, 'q'] },
          { cls: 'curve total', pts: curve(t => 100 * M.rc(t).I / RC.Imax, 0, RC.cycle - 1e-6, 400), tag: [3.4, 14, 'I'] }],
        marks: [[RC.tau, 63.2, '63.2%'], [RC.tau, 36.8, '36.8%', 6, -6]] })}</div>
      <p class="hintline">クリックすると持ち上がります:Δ<i>V</i><sub>C</sub> が増えるにつれて Δ<i>V</i><sub>R</sub> は減ります。</p>`,
    cam: { target: [STATIONS.rc, 0.25, 0.1], az: -10, el: 44, dist: 15 }, lit: 'rc', scene: 'rc', look: {},
    fig: "20 kΩ、100 µF:τ = 2.0 s",
  },
];

// ---------- click a scene: what it breaks into ----------
const vC = n => n.toFixed(2);
export const PLATES = {
  wire: { text: `青い部分は、<i>A</i> から上流へ距離 Δ<i>x</i> = <i>v</i><sub>d</sub>Δ<i>t</i> までの導線です。その中の電子はすべて Δ<i>t</i> の間に <i>A</i> を通過するので、<i>A</i> を通る電荷は <i>nqA</i>Δ<i>x</i>、電流は <i>nqAv</i><sub>d</sub> です。`,
    facts: () => { const dx = 1.5 / MAG, dt = dx / CU.vd, Q = CU.n * M.E_CH * CU.A * dx; return [["区間の長さ Δx", `${f(dx * 1e3, 2)} mm(図では 1.5 単位)`], ["通過時間 Δt = Δx/v_d", `${f(dt, 1)} s`], ["区間内の電荷 nqAΔx", `${f(Q, 1)} C`], ["I = Q/Δt", `${f(Q / dt, 2)} A`], ["衝突の間の時間", `${f(CU.tauC * 1e15, 0)} fs`]]; } },
  wires: { text: `太い導線が4本の細い線に分かれます。どれも細い導線とまったく同じです。同じ電圧で4本の等しい経路が並ぶと4倍の電流が流れます。つまり抵抗は4分の1です。`,
    facts: s => { const L = M.resLength(s.clock); return [["長さ L", `${f(L)} m`], ["細い:R = ρL/A", `${f(M.rThin(L))} Ω、I ${f(1.5 / M.rThin(L))} A`], ["太い:R/4", `${f(M.rThick(L))} Ω、I ${f(1.5 / M.rThick(L))} A`], ["ρ(ニクロム)", `${sci(M.RES.rho, 2)} Ω·m`]]; } },
  ohm: { text: `青い矢印:抵抗内の電場で、坂を下る向きです。理想的な導線には坂がないので電場は不要で、抵抗も電圧もゼロです。${M.OHM.E} V はすべて抵抗で使われます。`,
    facts: () => [["電池による電位の上昇", `+${M.OHM.E} V`], ['wires', "0 V"], ["抵抗での電圧降下 IR", `−${f(ohmI * M.OHM.R, 1)} V`], ['current', `${f(ohmI, 1)} A`], ["閉回路を一周", "0 V"]] },
  bulb: { text: `ガラスの中にあるのは細いタングステン線のコイル、つまり光るほど熱くなる抵抗です。電球は回路の中の ${M.BULB.R} Ω にすぎません。`,
    facts: s => { const t = s.clock % M.BULB.run; return [["P = IΔV", `${f(bulbP, 1)} W`], ["P = I²R", `${f(bulbI ** 2 * M.BULB.R, 1)} W`], ["P = ΔV²/R", `${f(M.BULB.E ** 2 / M.BULB.R, 1)} W`], ["これまでのエネルギー E = Pt", `${f(bulbP * t, 1)} J`]]; } },
  cell: { text: `内部:理想的な ${M.CELL.E} V の起電力と ${M.CELL.r} Ω の抵抗が直列になっています。持ち上げると、電池が電荷を ${M.CELL.E} V 持ち上げ、端子に出る前に内部抵抗が <i>Ir</i> だけ下げます。`,
    facts: s => { const R = M.cellLoad(s.clock), I = M.cellI(R); return [["負荷 R", `${f(R)} Ω`], ["電流 I = ℰ/(R + r)", `${f(I)} A`], ["内部での損失 Ir", `${f(I * M.CELL.r)} V`], ["端子電圧 ΔV = ℰ − Ir", `${f(M.terminalV(I))} V`], ["電球の消費電力", `${f(M.loadP(R))} W`], ["内部で失われる I²r", `${f(I * I * M.CELL.r)} W`]]; } },
  series: { text: `立ち上げると、電池が 9 V 持ち上げ、電流は2つの坂を順に下ります。2 Ω で 3 V、4 Ω で 6 V 下がります。抵抗が大きいほど、電圧の分担も大きくなります。`,
    facts: () => [['R_eq', "6 Ω"], ["I(どこでも同じ)", "1.5 A"], ['ΔV₁', "3.0 V"], ['ΔV₂', "6.0 V"], ['sum', "9.0 V"]] },
  parallel: { text: `持ち上げると、左の導線は 9 V、右は 0 V なので、どの枝でも 9 V 全部が下がります。各枝はそれぞれ ΔV/R の電流を流し、両側の導線はその和を運びます。`,
    facts: () => [["各枝の ΔV", "9.0 V"], ["I₁ (2 Ω)", "4.50 A"], ["I₂ (4 Ω)", "2.25 A"], ["I₃ (6 Ω)", "1.50 A"], ['battery', "8.25 A"], ['R_eq', `${f(M.parallelR([2, 4, 6]), 3)} Ω`]] },
  combo: { text: `立ち上げると、R<sub>1</sub> で 5 V 下がり、残りの 4 V は2つの経路で同時に下がります。R<sub>3</sub> で一気に下がるか、R<sub>2</sub>、R<sub>4</sub>、R<sub>5</sub> で 2、1、1 V の3段階で下がります。`,
    facts: () => [['R_eq', `${f(M.COMBO.Req, 1)} Ω`], ["電池を流れる電流", "2.5 A"], ["R₁ にかかる電圧", "5.0 V"], ["R₃ にかかる電圧", "4.0 V、2.0 A"], ["R₂、R₄、R₅", "0.5 A で 2.0、1.0、1.0 V"]] },
  kirch: { text: `持ち上げると、各点がその電位の高さになります。青い球が閉回路 1、次に閉回路 2 をたどり、上がりと下がりをすべて足し合わせます。必ず出発点に戻ります:ΣΔV = 0。`,
    facts: s => [["Aの電位", `${f(kr.V.a)} V`], ["Bの電位", `${f(kr.V.b)} V`], ["I₁ = I₂ + I₃", `${f(kI('R1'), 3)} = ${f(kI('R5'), 3)} + ${f(kI('R3'), 3)} A`], ["閉回路をたどる", `${s.walk.loop}`], ["ここまでのΣΔV", `${f(s.walk.sum)} V`]] },
  rc: { text: `持ち上げると:電池が 12 V 持ち上げ、抵抗の坂は <i>IR</i>、コンデンサーの段差は <i>q</i>/<i>C</i> です。充電中は、コンデンサーの分が増えるにつれて抵抗の分が減り、和は常に 12 V です。放電では電池が切り離され、コンデンサーの段差が電流を押し戻します。`,
    facts: s => { const r = s.rc; return [['switch', r.charging ? "a: 充電" : "b: 放電"], ["切り替えからの時間 t", `${f(r.s, 1)} s = ${f(r.s / RC.tau, 2)} τ`], ['q', `${vC(r.Q * 1e3)} mC(${f(100 * r.Q / RC.Qmax, 1)}%)`], ['I', `${f(r.I * 1e3, 3)} mA`], ['ΔV_R', `${f(Math.abs(r.VR))} V`], ['ΔV_C', `${f(r.Vc)} V`], ["蓄えられたエネルギー q²/2C", `${f(r.Q ** 2 / (2 * RC.C) * 1e3)} mJ`]]; } },
};
