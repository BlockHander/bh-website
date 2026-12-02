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
  return `<svg class="chart" viewBox="0 0 ${W} ${H + 10}" role="img" aria-label="各コンデンサーの電荷（直列と並列）">
    <line class="zero" x1="${x0 - 20}" x2="${x0 + 5.6 * (bw + 16)}" y1="${base}" y2="${base}"/>
    ${bars.map(([n, q, i]) => { const h = (base - top) * q / max, x = x0 + i * (bw + 16); return `<rect class="bar" x="${x}" y="${base - h}" width="${bw}" height="${h}"/><text class="ax" x="${x + bw / 2}" y="${base - h - 6}" text-anchor="middle">${u(q)} µC</text><text class="lab" x="${x + bw / 2}" y="${base + 16}" text-anchor="middle">${n}</text>`; }).join('')}
    <text class="ax" x="${x0 + (bw + 16) - 8}" y="${base + 32}" text-anchor="middle">直列：Q は同じ</text>
    <text class="ax" x="${x0 + 3.5 * (bw + 16) + bw / 2}" y="${base + 32}" text-anchor="middle">並列：Q は足し合わせ</text>
  </svg>`;
})();

const dielTable = `<table class="data">${[0, 2, 4, 6].map(i => `<tr><td>${M.DIELECTRICS[i][0]}</td><td>${M.DIELECTRICS[i][1]}</td><td>${M.DIELECTRICS[i + 1][0]}</td><td>${M.DIELECTRICS[i + 1][1]}</td></tr>`).join('')}</table>`;
const full = { iso: M.slab(1, false), con: M.slab(1, true) };

const steps = rows => `<table class="data eqs">${rows.map(([e, n]) => `<tr><td>${e}</td><td>${n}</td></tr>`).join('')}</table>`;

export const PAGES = [
  {
    kicker: "第12章", title: "コンデンサー", sub: "離して蓄えた電荷",
    body: `
      <p class="lede"><b>コンデンサー</b>は、離して置いた2つの導体です。電池が一方から他方へ電荷を移し、+<i>Q</i> と −<i>Q</i> が残って、その間に電場ができます。</p>
      <p>電圧を2倍にすると電荷も2倍になります。その比である<b>電気容量</b>は変わりません：</p>
      <div class="eq">${tex(String.raw`C = \frac{Q}{\Delta V}`)}</div>
      <p>単位はファラド (1 F = 1 C/V) で、負になることはありません。電気容量は<b>形状</b>とすき間の物質だけで決まります。この極板は一辺 20 cm の正方形で、間隔は 5 cm：<i>C</i> = ${pF(M.C0)} pF。</p>
      <div class="charts">${chart({ ...R.charge, xlabel: "ΔV (V)", ylabel: "Q (pC)", cursors: [['charge']], label: "電荷と電圧：傾き C の直線",
        series: [{ pts: [[0, 0], [100, M.Q0 * 1e12]], tag: [58, M.C0 * 58e12 - 190, `傾き = C = ${pF(M.C0)} pF`] }] })}</div>
      <p class="hintline">± の1組ごとに電気力線1本。極板をクリックしてください。縮尺どおりに描いています。</p>`,
    cam: { target: [ST.plates, 1.4, 0], az: 24, el: 16, dist: 10.5 }, lit: 'plates', scene: 'plates', look: {},
    fig: "電池の電圧を上げ下げする",
  },
  {
    kicker: '12.1', title: "平行板", sub: "ガウスの法則、次にΔV、そしてC",
    body: `
      <p class="lede">いつも3ステップ：ガウスの法則で <i>E</i>、積分で Δ<i>V</i>、${tex.inline(String.raw`C = Q/\Delta V`)}。</p>
      ${steps([
        [`${tex.inline(String.raw`EA = \sigma A/\varepsilon_0`)}`, 'pillbox'],
        [`${tex.inline(String.raw`E = \sigma/\varepsilon_0 = Q/\varepsilon_0 A`)}`, 'uniform'],
        [`${tex.inline(String.raw`\Delta V = -\int_d^0 E\,ds = Ed`)}`, "Eは一定"],
        [`${tex.inline(String.raw`C = Q/\Delta V = \boldsymbol{\varepsilon_0 A/d}`)}`, "Qは打ち消し合う"],
      ])}
      <p>間隔を変えても <i>Q</i> は一定：<i>E</i> は ${f(M.E0, 0)} V/m のまま、Δ<i>V</i> = <i>Ed</i> は大きくなり、<i>C</i> は ${tex.inline(String.raw`1/d`)} のように小さくなります。</p>
      <div class="charts">${chart({ ...R.gap, xlabel: "間隔 d (cm)", ylabel: "C (pF)", cursors: [['gap']], label: "電気容量と間隔",
        series: [{ pts: samples(80, 1.8, 10, d => M.cPlate(M.PLATE.A, d / 100) * 1e12) }] })}</div>
      <p class="hintline">円筒面をクリックすると取り出せます。</p>`,
    cam: { target: [ST.pillbox, 1.45, 0], az: 24, el: 15, dist: 11 }, lit: 'pillbox', scene: 'gap', look: {},
    fig: "電荷は同じ、間隔が変わる",
  },
  {
    kicker: '12.2', title: "2つの球", sub: "球殻の中の球",
    body: `
      <p class="lede">球殻（<i>b</i> = ${M.SPH.b * 100} cm、−<i>Q</i>）の中の球（<i>a</i> = ${M.SPH.a * 100} cm、+<i>Q</i>）を半分に切ったもの。</p>
      ${steps([
        [`${tex.inline(String.raw`E\cdot 4\pi r^2 = Q/\varepsilon_0`)}`, `Gauss, ${tex.inline(String.raw`a < r < b`)}`],
        [`${tex.inline(String.raw`\Delta V = -\int_b^a Q\,dr/4\pi\varepsilon_0 r^2`)}`, tex.inline(String.raw`E\cdot ds = E\,dr`)],
        [`&nbsp;&nbsp;&nbsp;&nbsp;${tex.inline(String.raw`= Q(b - a)/4\pi\varepsilon_0 ab`)}`, ''],
        [`${tex.inline(String.raw`C = \boldsymbol{4\pi\varepsilon_0 ab/(b - a)}`)}`, `${pF(M.SPH.C)} pF`],
      ])}
      <p><i>b</i> → ∞ のとき <i>C</i> → 4πε<sub>0</sub><i>a</i>、孤立した球になります。色付き部分：Δ<i>V</i> = ${M.V0} V。</p>
      <div class="charts">${chart({ ...RS, xlabel: "r (cm)", ylabel: "E (V/m)", cursors: [['sph']], label: "電場と半径：すき間の外ではゼロ", under: area(RS, sphCurve.filter(([r]) => r >= 10 && r <= 20)), series: [{ pts: sphCurve }] })}</div>
      <p class="hintline">クリックで球殻を開きます。矢印は 1 kV/m あたり 2 cm。</p>`,
    cam: { target: [ST.sphere, 2.2, 0], az: 14, el: 12, dist: 17 }, lit: 'sphere', scene: 'sphere', look: {},
    fig: "球殻の間では E ∝ 1/r²",
  },
  {
    kicker: '12.3', title: "2つの円筒", sub: "筒の中の棒",
    body: `
      <p class="lede">筒（<i>b</i> = ${M.CYL.b * 100} cm）の中の棒（<i>a</i> = ${M.CYL.a * 100} cm）、長さ <i>L</i> = ${M.CYL.L * 100} cm：短い同軸ケーブルです。</p>
      ${steps([
        [`${tex.inline(String.raw`E\cdot 2\pi rL = Q/\varepsilon_0`)}`, "ガウスの法則、側面のみ"],
        [`${tex.inline(String.raw`\Delta V = -\int_b^a Q\,dr/2\pi\varepsilon_0 rL`)}`, tex.inline(String.raw`E\cdot ds = E\,dr`)],
        [`&nbsp;&nbsp;&nbsp;&nbsp;${tex.inline(String.raw`= (Q/2\pi\varepsilon_0 L)\ln(b/a)`)}`, tex.inline(String.raw`\int dr/r = \ln r`)],
        [`${tex.inline(String.raw`C = \boldsymbol{2\pi\varepsilon_0 L/\ln(b/a)}`)}`, `${pF(M.CYL.C)} pF`],
      ])}
      <p><i>E</i> ∝ ${tex.inline(String.raw`1/r`)} は ${tex.inline(String.raw`1/r^{2}`)} より緩やかなので、対数が現れます。<i>C</i> ∝ 長さ：1 m あたり ${f(M.CYL.C / M.CYL.L * 1e12, 0)} pF。</p>
      <div class="charts">${chart({ ...RC, xlabel: "r (cm)", ylabel: "E (V/m)", cursors: [['cyl']], label: "同軸の組の電場と半径", under: area(RC, cylCurve.filter(([r]) => r >= 2 && r <= 8)), series: [{ pts: cylCurve }] })}</div>
      <p class="hintline">クリックで筒をずらして外します。矢印は 1 kV/m あたり 1 cm。</p>`,
    cam: { target: [ST.coax, 1.5, 0], az: 16, el: 14, dist: 14 }, lit: 'coax', scene: 'coax', look: {},
    fig: "筒の中では E ∝ 1/r",
  },
  {
    kicker: '12.4', title: "蓄えられるエネルギー", sub: "充電に必要な仕事",
    body: `
      <p class="lede">微小電荷 <i>dq</i> はそれぞれ、すでにある電場に逆らって、${tex.inline(String.raw`\Delta V = q/C`)} を通って − から + へ運ばれます。最初の電荷はただで運べ、最後の電荷には ${M.V0} V すべてが必要です。</p>
      <div class="eq">${tex(String.raw`U = \int_0^Q \frac{q}{C}\,dq = \frac{Q^2}{2C}`)}</div>
      <p>= ½<i>Q</i>Δ<i>V</i> = ½<i>C</i>Δ<i>V</i><sup>2</sup>：直線の下の三角形で、ここでは ${f(M.U0 * 1e9, 1)} nJ。エネルギーは電場に蓄えられ、その<b>エネルギー密度</b>（J/m³）は</p>
      <div class="eq">${tex(String.raw`u = \tfrac12\varepsilon_0 E^2`)}</div>
      <div class="charts">${chart({ ...R.fill, xlabel: "移動した電荷 q (pC)", ylabel: "ΔV (V)", cursors: [['fill']], label: "電圧と移動した電荷：その下の面積が蓄えられるエネルギー",
        under: `<path data-area="fill" style="fill:${COLOR.blueLo}"/>`, series: [{ pts: [[0, 0], [800, 800e-12 / M.C0]] }] })}</div>
      <p class="live" id="filllive"></p>
      <p class="hintline">すき間の青は u が大きいほど濃くなる。極板をクリック。</p>`,
    cam: { target: [ST.energy + 0.4, 1.45, 0], az: 24, el: 14, dist: 12 }, lit: 'energy', scene: 'energy', look: {},
    fig: "少しずつ充電する",
  },
  {
    kicker: '12.5', title: "直列と並列", sub: "Qが同じ、またはΔVが同じ",
    body: `
      <p class="lede">${M.CIRC.V} V につないだ ${M.CIRC.C1 * 1e6} µF と ${M.CIRC.C2 * 1e6} µF。極板の面積は <i>C</i> に比例して描き、目盛り1つは 2 µC です。</p>
      <table class="data cols">
        <tr><th>直列</th><th>並列</th></tr>
        <tr><td>それぞれに同じ <i>Q</i></td><td>それぞれに同じ Δ<i>V</i></td></tr>
        <tr><td>${tex.inline(String.raw`\Delta V = \Delta V_1 + \Delta V_2`)}</td><td>${tex.inline(String.raw`Q = Q_1 + Q_2`)}</td></tr>
        <tr><td>${tex.inline(String.raw`1/C_\text{eq} = 1/C_1 + 1/C_2`)}</td><td>${tex.inline(String.raw`C_\text{eq} = C_1 + C_2`)}</td></tr>
        <tr><td>${f(S.C * 1e6)} µF：${f(S.V1, 0)} V + ${f(S.V2, 0)} V</td><td>${f(PA.C * 1e6, 0)} µF：${u(PA.Q1)} + ${u(PA.Q2)} µC</td></tr>
      </table>
      <p>直列では間の導線は電気的に中性な孤立部分です。一端に +<i>Q</i> があれば、もう一端は −<i>Q</i> です。小さいコンデンサーほど大きな電圧がかかり、並列では大きいコンデンサーほど多くの電荷を蓄えます。</p>
      <div class="charts">${qBars}</div>
      <p class="hintline">回路をクリックすると電荷と電圧が表示されます。</p>`,
    cam: { target: [ST.circuits, 1.6, 0], az: 16, el: 9, dist: 19 }, lit: 'series', scene: 'circuits', look: {},
    fig: "9 Vにつないだ2 µFと4 µF",
  },
  {
    kicker: '12.6', title: "誘電体", sub: "すき間の絶縁体",
    body: `
      <p class="lede">すき間の絶縁体は<b>分極</b>します。分子の各双極子は τ = <i>p</i>×<i>E</i> = <i>pE</i> sin θ を受け、エネルギーが最小の <i>U</i> = −<i>p</i>·<i>E</i> の向きに回転します。</p>
      <p>そろった端が表面に<b>分極電荷</b>を残し、その電場 <i>E</i><sub>ind</sub> は極板の電場を打ち消す向きです：</p>
      <div class="eq">${tex(String.raw`E = E_0 - E_\text{ind} = \frac{E_0}{\kappa}`)}</div>
      <p><i>Q</i> が一定なら、Δ<i>V</i> は 1/κ になり、${tex.inline(String.raw`C = \kappa\varepsilon_0A/d`)} は κ 倍 (κ ≥ 1) になります。</p>
      ${dielTable}
      <div class="charts">${chart({ ...R.slab, xlabel: "すき間を満たす割合", ylabel: "E (V/m)", cursors: [['slab']], label: "誘電体の挿入量と電場",
        series: [{ pts: samples(60, 0, 1, x => M.slab(x, false).E) }], marks: [[1, full.iso.E, `E₀/κ`, -46, -8]] })}</div>`,
    cam: { target: [ST.slab, 1.85, 0], az: 26, el: 13, dist: 11.5 }, lit: 'slab', scene: 'slab', look: {},
    fig: "κ = 3の誘電体、極板は孤立",
  },
  {
    kicker: '12.7', title: "つないだままか、切り離すか", sub: "電池が一定に保つもの",
    body: `
      <p class="lede">一部だけ挿入すると、誘電体部分と横の空気部分は並列の2つのコンデンサーです：<i>C</i> = <i>C</i><sub>0</sub>(1 + (κ − 1)<i>x</i>)。半分挿入なら ${tex.inline(String.raw`C_0/2 \cdot (1 + \kappa)`)}。</p>
      <table class="data">
        <tr><th>誘電体を完全に挿入</th><th>接続したまま</th><th>切り離し</th></tr>
        <tr><td>一定に保たれる量</td><td>Δ<i>V</i> = ${M.V0} V</td><td><i>Q</i> = ${f(M.Q0 * 1e12, 0)} pC</td></tr>
        <tr><td><i>Q</i></td><td>${tex.inline(String.raw`\kappa Q_0 = ${f(full.con.Q * 1e12, 0)}\ \text{pC}`)}</td><td><i>Q</i><sub>0</sub></td></tr>
        <tr><td>Δ<i>V</i>, <i>E</i></td><td>変わらない</td><td>÷ κ (${f(full.iso.V, 1)} V)</td></tr>
        <tr><td><i>U</i></td><td>× κ (${f(full.con.U * 1e9, 1)} nJ)</td><td>÷ κ (${f(full.iso.U * 1e9, 1)} nJ)</td></tr>
      </table>
      <p>接続したままだと、誘電体のある部分に電荷が流れ込みます。電池がする仕事 Δ<i>V</i>·Δ<i>Q</i> は、静電エネルギーの増加の2倍です。どちらの場合も、極板は誘電体を引き込みます。</p>
      <div class="charts">${chart({ ...R.energy, xlabel: "すき間を満たす割合", ylabel: "U / U₀", cursors: [['enA'], ['enB', GREY]], label: "静電エネルギーと誘電体で満たす割合（接続したまま・切り離し）",
        series: [{ pts: samples(60, 0, 1, x => M.slab(x, true).U / M.U0), tag: [0.3, 1.75, 'connected'] }, { pts: samples(60, 0, 1, x => M.slab(x, false).U / M.U0), color: GREY, tag: [0.6, 0.55, 'disconnected'] }] })}</div>
      <p class="hintline">どちらかのコンデンサーをクリックしてください。</p>`,
    cam: { target: [ST.compare, 1.75, 0], az: 24, el: 11, dist: 16.5 }, lit: 'battery', scene: 'compare', look: {},
    fig: "電池接続（左）、切り離し（右）",
  },
  {
    kicker: '12.8', title: "導体", sub: "静電平衡にある",
    body: `
      <p class="lede">${M.COND.E0} V/m の電場中にある、帯電していない金属球。自由電子は、自らのつくる電場が内部で外部の電場を打ち消すまで移動します。すると：</p>
      <ul class="rules">
        <li>金属内部のいたるところで <i>E</i> = 0；</li>
        <li>電荷はすべて表面にある；</li>
        <li>表面のすぐ外では <i>E</i> ⊥ 表面で、${tex.inline(String.raw`E = \sigma/\varepsilon_0`)}；</li>
        <li>導体全体が等電位。</li>
      </ul>
      <p>ここで σ = 3ε<sub>0</sub><i>E</i><sub>0</sub> cos θ で、合計はゼロ。両極では <i>E</i> = 3<i>E</i><sub>0</sub>。コンデンサーに厚さ <i>t</i> の金属板を入れると、直列の2つのすき間が残ります：${tex.inline(String.raw`C = \varepsilon_0A/(d - t)`)}。</p>
      <div class="charts">${chart({ ...R.probe, xlabel: "軸上の位置 (cm)", ylabel: "E (V/m)", cursors: [['probe']], label: "球を通る軸上の電場",
        series: [{ pts: samples(160, -28, -10.0001, x => M.condAxisE(x / 100)) }, { pts: [[-10, 0], [10, 0]] }, { pts: samples(160, 10.0001, 28, x => M.condAxisE(x / 100)) }] })}</div>
      <p class="hintline">球をクリックすると断面が見られます。電気力線はモデルから描いています。</p>`,
    cam: { target: [ST.conductor, 1.8, 0], az: 40, el: 10, dist: 19 }, lit: 'conductor', scene: 'conductor', look: {},
    fig: "電場中の帯電していない金属球",
  },
];

// ---------- click a scene: what it breaks into ----------
const sph = r => [["ガウス面の半径 r", `${f(r * 100, 1)} cm`], ["E(r) = Q/4πε₀r²", `${f(M.sphE(r), 0)} V/m`], ["電束 E·4πr²", `${f(M.sphE(r) * 4 * Math.PI * r * r, 1)} V·m`], ['Q/ε₀', `${f(M.SPH.Q / M.EPS0, 1)} V·m`]];
export const PLATES = {
  plates: { text: `各極板は単独で、+ から離れ − に向かう σ/2ε₀ の電場をつくります（灰色）。極板の間では2つが同じ向きで足し合わされ σ/ε₀ になります。外側では逆向きで打ち消し合います。だから電場はすき間にだけ存在するのです。`,
    facts: s => { const r = M.charging(s.charge.t); return [['ΔV', `${f(r.V, 1)} V`], ["Q = CΔV", `${f(r.Q * 1e12, 0)} pC`], ["各極板 σ/2ε₀", `${f(r.E / 2, 0)} V/m`], ["間：和", `${f(r.E, 0)} V/m`], ["外：差", "0 V/m"]]; } },
  pillbox: { text: `ピルボックスは + 極板をまたいでいます。外側の面は電場ゼロの中にあり、側面は電場に沿っているので、電束はすき間側の面を通る E·A だけです。内部の電荷は σA。ガウスの法則より EA = σA/ε₀。`,
    facts: s => { const r = M.gapScene(s.gap.t), A = M.PILLBOX.A; return [["面積 A", `${f(A * 1e4, 1)} cm²`], ["電束 E·A", `${f(r.E * A, 3)} V·m`], ['q_enc/ε₀', `${f(M.Q0 / M.PLATE.A * A / M.EPS0, 3)} V·m`], ["間隔 d", `${f(r.d * 100, 1)} cm`], ["ΔV = Ed", `${f(r.V, 0)} V`], ["C = ε₀A/d", `${pF(r.C)} pF`]]; } },
  sphere: { text: `球殻を開くと、内球とその間にあるガウス面の球が見えます。半径がいくつでも、そこを通る電束は同じ Q/ε₀ なので、E は 1/r² で小さくなります。`,
    facts: s => sph(M.gaussR(s.sweep.t, M.SPH.a, M.SPH.b)) },
  coax: { text: `外側の円筒を外すと、棒とガウス面の円筒が見えます。電束は面積 2πrL の曲面の側面からだけ出ていくので、E = Q/2πε₀rL は 1/r で小さくなります。`,
    facts: s => { const r = M.gaussR(s.sweep.t, M.CYL.a, M.CYL.b); return [["ガウス面の半径 r", `${f(r * 100, 1)} cm`], ['E(r)', `${f(M.cylE(r), 0)} V/m`], ["電束 E·2πrL", `${f(M.cylE(r) * 2 * Math.PI * r * M.CYL.L, 1)} V·m`], ['Q/ε₀', `${f(M.CYL.Q / M.EPS0, 1)} V·m`], ['C', `${pF(M.CYL.C)} pF`]]; } },
  energy: { text: `エネルギーはすき間の体積 A × d に、密度 u = ½ε₀E² で広がっています。掛け合わせると ½CΔV² に戻ります。`,
    facts: s => { const r = M.filling(s.fill.t), vol = M.PLATE.A * M.PLATE.d; return [['E', `${f(r.E, 0)} V/m`], ["u = ½ε₀E²", `${f(r.u * 1e6, 2)} µJ/m³`], ["体積 Ad", `${f(vol * 1e6, 0)} cm³`], ['u·Ad', `${f(r.u * vol * 1e9, 2)} nJ`], ['Q²/2C', `${f(r.U * 1e9, 2)} nJ`]]; } },
  series: { text: `電池は回路を一周させて ${u(S.Q)} µC の電荷を移動させます。内側の2枚の極板とその間の導線は、全体で電気的に中性な1つの孤立部分です。一方の側に −${u(S.Q)} µC、もう一方の側に +${u(S.Q)} µC があります。各コンデンサーの電圧は Q/C で、その和は ${M.CIRC.V} V になります。`,
    facts: () => [['C_eq', `${f(S.C * 1e6)} µF`], ["それぞれにQ", `${u(S.Q)} µC`], ["ΔV₁ = Q/C₁", `${f(S.V1, 1)} V`], ["ΔV₂ = Q/C₂", `${f(S.V2, 1)} V`], ["エネルギー ½C_eqV²", `${f(S.U * 1e6, 0)} µJ`]] },
  parallel: { text: `どちらのコンデンサーも電池に直接つながっているので、それぞれに ${M.CIRC.V} V 全部がかかります。それぞれ Q = CΔV の電荷をたくわえ、電池はその合計を供給します。`,
    facts: () => [['C_eq', `${f(PA.C * 1e6, 0)} µF`], ["それぞれにΔV", `${M.CIRC.V} V`], ["Q₁ = C₁ΔV", `${u(PA.Q1)} µC`], ["Q₂ = C₂ΔV", `${u(PA.Q2)} µC`], ["エネルギー ½C_eqV²", `${f(PA.U * 1e6, 0)} µJ`]] },
  slab: { text: `誘電体の中：極板の自由電荷だけなら E₀（灰色、右向き）をつくります。誘電体表面の分極電荷は E_ind（灰色、左向き）をつくります。残りが E（青）で、誘電体の中でも横の空気中でも同じです。どちらも同じ ΔV にまたがっているからです。`,
    facts: s => { const x = M.fillOf(s.slide.t), r = M.slab(x, false); return [["誘電体の挿入", `${f(x * 100, 0)} %`], ["E₀ = σ_free/ε₀（誘電体部分）", `${f(r.Efree, 0)} V/m`], ["E_ind = σ_bound/ε₀", `${f(r.Eind, 0)} V/m`], ["E = E₀ − E_ind", `${f(r.E, 0)} V/m`], ['ΔV', `${f(r.V, 1)} V`], ['C', `${pF(r.C)} pF`]]; } },
  battery: { text: `電池が ΔV を ${M.V0} V に保つので、E = ΔV/d は変わりません。誘電体が入ってくると、それに面した極板の部分に電荷が流れ込み、そこの電荷は κ 倍になります。`,
    facts: s => { const r = M.slab(M.fillOf(s.slide.t), true); return [['C', `${pF(r.C)} pF`], ['Q', `${f(r.Q * 1e12, 0)} pC`], ['ΔV', `${f(r.V, 1)} V`], ['E', `${f(r.E, 0)} V/m`], ['U', `${f(r.U * 1e9, 1)} nJ`]]; } },
  isolated: { text: `電荷は出入りできないので、Q は一定です。電荷は誘電体のほうへ寄り、すき間全体で電場が弱まり、ΔV も下がります。`,
    facts: s => { const r = M.slab(M.fillOf(s.slide.t), false); return [['C', `${pF(r.C)} pF`], ['Q', `${f(r.Q * 1e12, 0)} pC`], ['ΔV', `${f(r.V, 1)} V`], ['E', `${f(r.E, 0)} V/m`], ['U', `${f(r.U * 1e9, 1)} nJ`]]; } },
  conductor: { text: `切ってみると、内部には電荷も電場もなく、電荷は表面だけにあります。金属内のどこにガウス面をとっても E = 0 なので、内部に電荷はありません。中空の球殻でも同じで、だから金属の箱は中のものを遮蔽するのです。`,
    facts: s => { const x = M.probeX(s.clock); return [["測定位置", `${f(x * 100, 1)} cm`], ["そこでのE", `${f(M.condAxisE(x), 0)} V/m`], ["内部のE", "0 V/m"], ["両極のσ", `±${f(M.condSigma(0) * 1e9, 1)} nC/m²`], ["両極のE = σ/ε₀", `${f(M.condSigma(0) / M.EPS0, 0)} V/m`]]; } },
};
