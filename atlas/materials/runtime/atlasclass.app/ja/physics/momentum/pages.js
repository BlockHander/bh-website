// Chapter 5, page by page (after the AP Physics 1 organizer, Unit 6). Text and a chart on the
// left page; on the right, the camera, the lit scene and what is shown. Numbers from model.js.
import * as M from './model.js';
import { STATIONS, P_SCALE, F_WALL, F_EGG, EGG_ZOOM, CRASH_SCALE, W_SCALE, W_PLATE } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 2) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const k = (x, n = 0) => (x < 0 ? '−' : '') + Math.abs(x).toFixed(n).replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
const cm = s => `${(s * 100).toFixed(0)} cm`;

// ---------- small SVG charts for the left page ----------
const W = 420, H = 140, P = { l: 44, r: 14, t: 16, b: 30 };
export const CH = { sx: (x, x0, x1) => P.l + (x - x0) / (x1 - x0) * (W - P.l - P.r), sy: (y, y0, y1) => P.t + (1 - (y - y0) / (y1 - y0)) * (H - P.t - P.b) };
function chart({ x0, x1, y0, y1, series, xlabel, ylabel, marks = [], cursors = [], label }) {
  const sx = x => CH.sx(x, x0, x1), sy = y => CH.sy(y, y0, y1);
  const d = pts => pts.map(([x, y], i) => `${i ? 'L' : 'M'}${sx(x).toFixed(1)},${sy(y).toFixed(1)}`).join('');
  const paths = series.map(s => (s.fill ? `<path class="area" d="${d(s.pts)}L${sx(s.pts.at(-1)[0]).toFixed(1)},${sy(0).toFixed(1)}L${sx(s.pts[0][0]).toFixed(1)},${sy(0).toFixed(1)}Z"/>` : '') +
    `<path class="${s.cls || 'curve'}" d="${d(s.pts)}"/>` + (s.tag ? `<text class="lab${s.cls === 'total' ? ' blue' : ''}" x="${sx(s.tag[0]) + 4}" y="${sy(s.tag[1]) - 6}"${s.tag[3] ? ' text-anchor="end"' : ''}>${s.tag[2]}</text>` : '')).join('');
  const zero = y0 < 0 && y1 > 0 ? `<line class="zero" x1="${P.l}" x2="${W - P.r}" y1="${sy(0)}" y2="${sy(0)}"/>` : '';
  const mk = marks.map(([x, y, t]) => `<circle class="mark" cx="${sx(x)}" cy="${sy(y)}" r="3.5"/><text class="ax" x="${sx(x) + 6}" y="${sy(y) + 14}">${t}</text>`).join('');
  return `<svg class="chart" viewBox="0 0 ${W} ${H}" role="img" aria-label="${label}">
    <rect class="frame" x="${P.l}" y="${P.t}" width="${W - P.l - P.r}" height="${H - P.t - P.b}"/>${zero}${paths}${mk}
    <text class="ax" x="${P.l - 6}" y="${sy(y1) + 4}" text-anchor="end">${y1}</text><text class="ax" x="${P.l - 6}" y="${sy(y0) + 4}" text-anchor="end">${y0}</text>
    <text class="ax" x="${P.l}" y="${H - 9}">${x0}</text><text class="ax" x="${W - P.r}" y="${H - 9}" text-anchor="end">${x1}</text>
    <text class="lab" x="${P.l + 6}" y="${P.t + 13}">${ylabel}</text><text class="ax" x="${(P.l + W - P.r) / 2}" y="${H - 9}" text-anchor="middle">${xlabel}</text>
    ${cursors.map(c => `<circle class="cursor" r="4.5" data-cursor="${c}"/>`).join('')}
  </svg>`;
}
const samples = (a, b, n, fn) => Array.from({ length: n + 1 }, (_, i) => { const x = a + (b - a) * i / n; return [x, fn(x)]; });

// collision pages: momentum of each cart and the total, against time
export const COLL_T = { y0: -3, y1: 7 };
const momChart = (c, key, tags) => chart({
  x0: 0, x1: c.run, ...COLL_T, xlabel: "時間 (s)", ylabel: "運動量 (kg·m/s)", cursors: [key], label: "各台車の運動量と合計の時間変化",
  series: [
    { pts: [[0, c.m1 * c.u1], [c.tc, c.m1 * c.u1], [c.tc, c.m1 * c.v1], [c.run, c.m1 * c.v1]], tag: [tags[0][0], tags[0][1], 'p₁'] },
    { pts: [[0, c.m2 * c.u2], [c.tc, c.m2 * c.u2], [c.tc, c.m2 * c.v2], [c.run, c.m2 * c.v2]], tag: [tags[1][0], tags[1][1], 'p₂'] },
    { cls: 'total', pts: [[0, c.m1 * c.u1 + c.m2 * c.u2], [c.run, c.m1 * c.u1 + c.m2 * c.u2]], tag: [c.run - 0.03, c.m1 * c.u1 + c.m2 * c.u2, "P, 合計", 1] },
  ] });
const collTable = c => { const K0 = M.ke(c.m1, c.u1) + M.ke(c.m2, c.u2), K1 = M.ke(c.m1, c.v1) + M.ke(c.m2, c.v2); return `
  <table class="data">
    <tr><th>kg·m/s, J</th><th><i>p</i>₁</th><th><i>p</i>₂</th><th><i>P</i> 合計</th><th><i>KE</i></th></tr>
    <tr><td>衝突前</td><td>${f(c.m1 * c.u1, 1)}</td><td>${f(c.m2 * c.u2, 1)}</td><td>${f(c.m1 * c.u1 + c.m2 * c.u2, 1)}</td><td>${f(K0)}</td></tr>
    <tr><td>衝突後</td><td>${f(c.m1 * c.v1, 1)}</td><td>${f(c.m2 * c.v2, 1)}</td><td>${f(c.m1 * c.v1 + c.m2 * c.v2, 1)}</td><td>${f(K1)}</td></tr>
  </table>`; };

const Wl = M.WALL, Eg = M.EGG, S = M.STICK, B = M.BOUNCE, X = M.BURST, Pd = M.PEND, C = M.CRASH, Sh = M.SHELL;
const deg = r => (r * 180 / Math.PI).toFixed(1);
// a real bullet: 10 g into 2.0 kg, swinging to the same angle
export const BULLET = ((0.01 + 2.0) / 0.01) * Math.sqrt(2 * M.G * Pd.L * (1 - Math.cos(Pd.theta)));

// tip-to-tail sketch of the crash momenta, to scale
const vecSketch = (() => {
  const s = 0.0016, ox = 190, oy = 128, ax = ox + C.px * s, ay = oy - C.py * s;
  const head = (x1, y1, x2, y2, cls) => { const a = Math.atan2(y2 - y1, x2 - x1), L = 9; return `<line class="${cls}" x1="${x1}" y1="${y1}" x2="${x2 - 6 * Math.cos(a)}" y2="${y2 - 6 * Math.sin(a)}"/><path class="${cls}h" d="M${x2},${y2}L${x2 - L * Math.cos(a - 0.4)},${y2 - L * Math.sin(a - 0.4)}L${x2 - L * Math.cos(a + 0.4)},${y2 - L * Math.sin(a + 0.4)}Z"/>`; };
  return `<svg class="chart" viewBox="0 0 ${W} ${H}" role="img" aria-label="運動量ベクトルを順につないで合成">
    ${head(ox, oy, ax, oy, 'vk')}${head(ax, oy, ax, ay, 'vk')}${head(ox, oy, ax, ay, 'vb')}
    <text class="lab" x="${ox - 4}" y="${oy + 6}" text-anchor="end">p_car ${k(C.px)}</text>
    <text class="lab" x="${ax + 8}" y="${(oy + ay) / 2}">p_truck ${k(C.py)}</text>
    <text class="lab blue" x="${(ox + ax) / 2 - 8}" y="${(oy + ay) / 2 - 6}" text-anchor="end">P ${k(C.P)}</text>
    <text class="ax" x="${W - 14}" y="20" text-anchor="end">kg·m/s · 東 → 北 ↑</text>
  </svg>`;
})();

const shellChart = chart({
  x0: 0, x1: 14, y0: 0, y1: 5, xlabel: "x (m)", ylabel: "高さ (m)", cursors: ['shell'], label: "砲弾、その2つの破片、重心の軌跡",
  series: [
    { cls: 'trend', pts: samples(0, Sh.run, 40, t => 0).map(([t]) => M.shell(t).cm), tag: [Sh.R * 0.62, Sh.H * 0.55, "重心"] },
    { pts: samples(0, Sh.ta, 20, t => 0).map(([t]) => M.shell(t).cm) },
    { pts: samples(Sh.ta, Sh.run, 20, t => 0).map(([t]) => M.shell(t).a), tag: [Sh.R / 2 - 0.15, 0.9, "後ろ半分", 1] },
    { pts: samples(Sh.ta, Sh.run, 20, t => 0).map(([t]) => M.shell(t).b), tag: [10.3, 3.0, "前半分"] },
  ],
  marks: [[Sh.R / 2, 0, 'R/2'], [Sh.R, 0, 'R'], [1.5 * Sh.R, 0, '3R/2']],
});


// continuous bodies: λ(x) with the moment x·λ(x) shaded; strip sums converging
const Rd = M.ROD, Tr = M.TRI, Se = M.SEMI, Ll = M.ELL, Ho = M.HOLE;
const rodChart = chart({
  x0: 0, x1: Rd.L, y0: 0, y1: 3, xlabel: "棒に沿った x (m)", ylabel: "λ (kg/m) と x·λ (kg)", cursors: ['rodL', 'rodM'], label: "棒に沿った線密度とそのモーメント；つり合いの点を表示",
  series: [
    { fill: true, pts: samples(0, Rd.L, 40, x => x * M.lam('N', x)), tag: [0.95, 1.25, "x·λ: 面積 = ∫x dm", 1] },
    { pts: samples(0, Rd.L, 2, x => M.lam('N', x)), tag: [1.97, 1.02, "λ: 面積 = M", 1] },
    { cls: 'trend', pts: [[Rd.xN, 0], [Rd.xN, 3]] },
  ],
  marks: [[Rd.xN, 2.92, "x_cm = 2L/3"]] });
const NS = Array.from({ length: 12 }, (_, i) => i + 1);
const stripChart = chart({
  x0: 1, x1: 12, y0: 0.95, y1: 1.55, xlabel: "帯の数 n", ylabel: "帯の和 ÷ 厳密値", label: "帯の和による重心の近似値が、n を増やすと積分に近づく",
  series: [
    { pts: NS.map(n => [n, M.stripSum(M.triW, Tr.h, n) / Tr.ucm]), tag: [11.8, 1.44, "上部：三角形", 1] },
    { pts: NS.map(n => [n, M.stripSum(M.semiW, Se.R, n) / Se.ucm]), tag: [11.8, 1.36, "下部：半円", 1] },
    { cls: 'trend', pts: [[1, 1], [12, 1]], tag: [11.8, 1.0, "積分", 1] },
  ],
  });
const xy = c => `(${f(c[0])}, ${f(c[1])})`;

export const PAGES = [
  {
    kicker: "第5章", title: "運動量", sub: "止めにくさ",
    body: `
      <p class="lede"><b>運動量</b>は、動いている物体の止めにくさを表します。質量と速度の積で、単位 kg·m/s のベクトルです。</p>
      <div class="eq">${tex(String.raw`p = mv`)}</div>
      <p>軽くて速いボールと、重くて遅い台車が同じ運動量をもつこともあります：</p>
      <table class="data">
        <tr><th></th><th>質量</th><th>速度</th><th>運動量</th><th>運動エネルギー</th></tr>
        <tr><td>ボール</td><td>${f(M.BALL.m, 1)} kg</td><td>${f(M.BALL.v, 1)} m/s</td><td>${f(M.p(M.BALL.m, M.BALL.v), 1)} kg·m/s</td><td>${f(M.ke(M.BALL.m, M.BALL.v), 1)} J</td></tr>
        <tr><td>台車</td><td>${f(M.CART.m, 1)} kg</td><td>${f(M.CART.v, 1)} m/s</td><td>${f(M.p(M.CART.m, M.CART.v), 1)} kg·m/s</td><td>${f(M.ke(M.CART.m, M.CART.v), 1)} J</td></tr>
      </table>
      <p>ただし運動エネルギーは同じではありません：${tex.inline(String.raw`K = \frac{p^2}{2m}`)} なので、軽いほうが大きくなります。運動量の変化は Δ<i>p</i> = <i>m</i>Δ<i>v</i> です。</p>
      <div class="charts">${chart({ x0: 0, x1: 5, y0: 0, y1: 4, xlabel: "速度 (m/s)", ylabel: "運動量 (kg·m/s)", label: "0.5 kg と 2 kg の運動量と速度の関係",
        series: [{ pts: [[0, 0], [2, 4]], tag: [1.75, 3.0, "2.0 kg", 1] }, { pts: [[0, 0], [5, 2.5]], tag: [4.1, 2.05, "0.5 kg"] }, { cls: 'trend', pts: [[0, 2], [5, 2]] }],
        marks: [[M.CART.v, 2, 'cart'], [M.BALL.v, 2, 'ball']] })}</div>
      <p class="hintline">運動量の矢印：1 kg·m/s あたり ${cm(P_SCALE)}。クリックすると速度が表示されます。</p>`,
    cam: { target: [STATIONS.mom + 0.3, 0.4, 0], az: -14, el: 16, dist: 16 }, lit: 'mom', scene: 'mom', look: {},
    fig: "同じ p、異なる m と v",
  },
  {
    kicker: '5.1', title: "力積", sub: "ある時間はたらく力",
    body: `
      <p class="lede">物体をしばらく押すと運動量が変化します。力と時間の積が<b>力積</b>です。</p>
      <div class="eq">${tex(String.raw`J = F\Delta t = \Delta p`)}</div>
      <p>${f(Wl.m, 1)} kg のボールが +${f(Wl.v, 1)} m/s で当たり、−${f(Wl.v, 1)} m/s ではね返ります：Δ<i>p</i> = −${f(Wl.J, 1)} kg·m/s。止まって<i>さらに</i>戻るので、運動量の2倍です。</p>
      <p>壁が押す力は ${f(Wl.tau, 2)} s の間に増えて減り、最大 ${f(Wl.Fpk, 0)} N です。<b>力–時間グラフの下の面積</b>が力積 ${f(Wl.J, 1)} N·s で、一定の ${f(Wl.Favg, 0)} N を ${f(Wl.tau, 2)} s 加えたのと同じです。向きは力と同じで、壁から離れる向きです。</p>
      <div class="charts">${chart({ x0: 0.15, x1: 0.35, y0: 0, y1: 50, xlabel: "時間 (s)", ylabel: "壁が押す力 (N)", cursors: ['wall'], label: "ボールにはたらく力の時間変化；塗られた面積が力積",
        series: [{ fill: true, pts: samples(0.15, 0.35, 80, t => -M.wall(t).F), tag: [0.287, 30, `面積 = ${f(Wl.J, 1)} N·s`] }] })}</div>
      <p>AP Physics C：変化する力の力積は積分 ${tex.inline(String.raw`J = \int F\,dt`)} です。このパルスでは：</p>
      <div class="eq">${tex(String.raw`\int_0^\tau F_\text{pk}\sin\left(\frac{\pi t}{\tau}\right) dt = \frac{2F_\text{pk}\tau}{\pi} = ${f(Wl.J, 1)}\ \text{N}\cdot\text{s}`)}</div>
      <p class="hintline">${M.SLOW_HIT}× の速さ。力は 1 N あたり ${cm(F_WALL)}。クリックすると Δp が表示されます。</p>`,
    cam: { target: [STATIONS.wall - 0.55, 0.6, 0], az: -14, el: 12, dist: 7.2 }, lit: 'wall', scene: 'wall', look: {},
    fig: "壁が押してボールをはね返す",
  },
  {
    kicker: '5.2', title: "小さな力", sub: "同じ Δp を、より長い時間で",
    body: `
      <p class="lede">2個の卵が ${f(Eg.h * 100, 0)} cm 落下し、${f(Eg.v0, 1)} m/s で着地します。どちらも ${f(Eg.J, 2)} kg·m/s を失う必要があるので、必要な力積は同じです。</p>
      <p>枕はへこんで ${f(Eg.tauSoft, 2)} s かかり、床は ${f(Eg.tauHard, 2)} s です。<i>F</i>Δ<i>t</i> は一定なので、時間が6分の1なら力は6倍です：</p>
      <table class="data">
        <tr><th></th><th>止まるまでの時間</th><th>平均の合力</th><th>最大値</th></tr>
        <tr><td>枕</td><td>${f(Eg.tauSoft, 2)} s</td><td>${f(Eg.J / Eg.tauSoft)} N</td><td>${f(Math.PI * Eg.J / (2 * Eg.tauSoft))} N</td></tr>
        <tr><td>床</td><td>${f(Eg.tauHard, 2)} s</td><td>${f(Eg.J / Eg.tauHard)} N</td><td>${f(Math.PI * Eg.J / (2 * Eg.tauHard))} N</td></tr>
      </table>
      <div class="charts">${chart({ x0: 0, x1: 0.2, y0: 0, y1: 8, xlabel: "着地後の時間 (s)", ylabel: "合力 (N)", cursors: ['eggS', 'eggH'], label: "面積が同じ2つの力のパルス",
        series: [{ fill: true, pts: samples(0, Eg.tauSoft, 60, t => M.pulse(t, Eg.J, Eg.tauSoft, Eg.m).F).concat([[0.2, 0]]), tag: [0.075, 1.4, 'pillow'] },
                 { fill: true, pts: samples(0, Eg.tauHard, 30, t => M.pulse(t, Eg.J, Eg.tauHard, Eg.m).F).concat([[0.2, 0]]), tag: [0.034, 5.2, "床：同じ面積"] }] })}</div>
      <p>エアバッグ、クラッシャブルゾーン、ひざを曲げることは Δ<i>p</i> を変えられません。Δ<i>t</i> を長くするのです。</p>
      <p class="hintline">実物の ${EGG_ZOOM}× の大きさ、${M.SLOW_HIT}× の速さで表示。赤：合力、1 N あたり ${cm(F_EGG * EGG_ZOOM)}。クリックすると比較できます。</p>`,
    cam: { target: [STATIONS.eggs, 1.05, 0], az: -10, el: 10, dist: 10.5 }, lit: 'eggs', scene: 'eggs', look: {},
    fig: "同じ Δp を、時間を引き延ばして",
  },
  {
    kicker: '5.3', title: "保存", sub: "くっつく台車",
    body: `
      <p class="lede">2台の台車をまとめて1つの<b>孤立系</b>（外力の合力がはたらかない系）として扱います。系全体の運動量は変化しません。</p>
      <p>台車どうしは大きさが等しく逆向きの力積を及ぼし合います。一方が失った分だけ、もう一方が得ます。</p>
      <div class="eq">${tex(String.raw`m_1v_1 + m_2v_2 = (m_1 + m_2)v'`)}</div>
      <p>${f(S.u1, 1)} m/s で動く ${f(S.m1, 1)} kg の台車が、${f(S.u2, 1)} m/s で動く ${f(S.m2, 1)} kg の台車とぶつかります。2台は ${tex.inline(String.raw`v' = \frac{${f(S.m1 * S.u1 + S.m2 * S.u2, 1)}}{${f(S.m1 + S.m2, 1)}} = ${f(S.v1, 1)}\ \text{m/s}`)} で一体になります。<b>完全非弾性衝突</b>：運動エネルギーは熱や音、へこみに変わって失われます。</p>
      ${collTable(S)}
      <div class="charts">${momChart(S, 'stick', [[0.05, 6.1], [0.05, -1.5]])}</div>
      <p class="hintline">青：全運動量 <i>P</i>。円盤：重心。クリックして比べよう。</p>`,
    cam: { target: [STATIONS.stick - 0.4, 0.6, 0], az: -12, el: 14, dist: 17 }, lit: 'stick', scene: 'stick', look: {},
    fig: "Δp = 0, ΔKE < 0",
  },
  {
    kicker: '5.4', title: "弾性衝突", sub: "はね返る台車",
    body: `
      <p class="lede">台車がはね返り、エネルギーが失われないとき、その衝突は<b>弾性衝突</b>です。運動量<i>と</i>運動エネルギーがどちらも保存されます。</p>
      <p>${f(B.u1, 1)} m/s で動く ${f(B.m1, 1)} kg の台車が、静止している ${f(B.m2, 1)} kg の台車に衝突します。未知数が2つ、式が2つです：</p>
      <table class="data eqs">
        <tr><td>${tex.inline(String.raw`m_1v_1 + m_2v_2 = m_1v_1' + m_2v_2'`)}</td><td>${tex.inline(String.raw`\Delta p = 0`)}</td></tr>
        <tr><td>${tex.inline(String.raw`\tfrac12 m_1v_1^2 + \tfrac12 m_2v_2^2 = \tfrac12 m_1v_1'^2 + \tfrac12 m_2v_2'^2`)}</td><td>${tex.inline(String.raw`\Delta KE = 0`)}</td></tr>
      </table>
      <p>よって <i>v</i>₁′ = ${f(B.v1, 1)} m/s、<i>v</i>₂′ = ${f(B.v2, 1)} m/s。大きさ ${f(B.m2 * B.v2, 1)} N·s の力積が等しく逆向きにはたらくので、質量の小さいほうが大きな Δ<i>v</i> を得ます。</p>
      ${collTable(B)}
      <div class="charts">${momChart(B, 'bounce', [[0.05, 4.1], [0.05, -1.0]])}</div>`,
    cam: { target: [STATIONS.bounce - 0.5, 0.6, 0], az: -12, el: 14, dist: 17 }, lit: 'bounce', scene: 'bounce', look: {},
    fig: "Δp = 0, ΔKE = 0",
  },
  {
    kicker: '5.5', title: "分裂", sub: "静止状態から押し離される",
    body: `
      <p class="lede">2台の台車が静止して接しています。間のばねを解放します。全運動量はゼロだったので、ゼロのままです。</p>
      <div class="eq">${tex(String.raw`(m_1 + m_2)v = m_1v_1' + m_2v_2'`)}</div>
      <p><i>v</i> = 0 なので2つの運動量は大きさが等しく逆向きです。よって ${f(X.m1, 1)} kg の台車は ${f(X.m2, 1)} kg の台車の3倍の速さで動きます。ばねの ${f(X.Q, 1)} J は運動エネルギーになり、KE は<i>増加</i>します。</p>
      ${collTable(X)}
      <table class="data">
        <tr><th>衝突</th><th>Δ<i>p</i></th><th>Δ<i>KE</i></th><th>手がかり</th></tr>
        <tr><td>非弾性</td><td>0</td><td>&lt; 0</td><td>KE が失われる。合体すると最大</td></tr>
        <tr><td>弾性</td><td>0</td><td>0</td><td>はね返り、何も失われない</td></tr>
        <tr><td>分裂</td><td>0</td><td>&gt; 0</td><td>一緒の状態から飛び離れる</td></tr>
      </table>
      <p class="hintline">重心は動きません。クリックすると前後が表示されます。</p>`,
    cam: { target: [STATIONS.burst - 0.8, 0.6, 0], az: -12, el: 14, dist: 17 }, lit: 'burst', scene: 'burst', look: {},
    fig: "Δp = 0, ΔKE > 0",
  },
  {
    kicker: '5.6', title: "弾道振り子", sub: "まず運動量、次にエネルギー",
    body: `
      <p class="lede">${f(Pd.u, 0)} m/s で飛ぶ ${f(Pd.m, 1)} kg の粘土が、長さ ${f(Pd.L, 1)} m の糸につるされた ${f(Pd.M, 1)} kg のブロックにめり込み、ブロックが振り上がります。2つの段階、2つの法則：</p>
      <table class="data">
        <tr><th>段階</th><th>法則</th><th>この例</th></tr>
        <tr><td>衝突</td><td>${tex.inline(String.raw`\Delta p = 0`)}：${tex.inline(String.raw`mv = (m+M)v'`)}</td><td><i>v</i>′ = ${f(Pd.v)} m/s</td></tr>
        <tr><td>振り上がり</td><td>${tex.inline(String.raw`\Delta E = 0`)}：${tex.inline(String.raw`\tfrac12 v'^2 = g\Delta y`)}</td><td>Δ<i>y</i> = ${f(Pd.dy * 100, 1)} cm</td></tr>
      </table>
      <p>衝突の前後でエネルギーは保存されず（${f(M.ke(Pd.m, Pd.u), 1)} J → ${f(M.ke(Pd.m + Pd.M, Pd.v))} J）、振り上がりの間は運動量が保存されません（糸の張力と重力は外力です）。Δ<i>y</i> = <i>L</i>(1 − cos θ) より θ = ${deg(Pd.theta)}°：</p>
      <div class="eq">${tex(String.raw`v = \frac{m + M}{m}\sqrt{2gL(1 - \cos\theta)}`)}</div>
      <div class="charts">${chart({ x0: 0, x1: 2.4, y0: 0, y1: 2, xlabel: "衝突後の時間 (s)", ylabel: "エネルギー (J)", cursors: ['pendK', 'pendU'], label: "振り上がり中の運動エネルギーと位置エネルギー",
        series: [{ pts: samples(0, Pd.T, 60, t => M.pend(Pd.lead + t).K), tag: [0.1, 1.15, 'KE'] }, { pts: samples(0, Pd.T, 60, t => M.pend(Pd.lead + t).U), tag: [Pd.T / 4 - 0.12, 1.15, "Ug"] }, { cls: 'trend', pts: [[0, M.ke(Pd.m + Pd.M, Pd.v)], [2.4, M.ke(Pd.m + Pd.M, Pd.v)]], tag: [2.36, 1.72, 'total', 1] }] })}</div>
      <p class="hintline">クリックすると Δy、L、θ と、v′ を求める別の方法を表示します。</p>`,
    cam: { target: [STATIONS.pend + 0.2, 1.25, 0], az: -10, el: 8, dist: 7.4 }, lit: 'pend', scene: 'pend', look: {},
    fig: "衝突で Δp = 0、振れで ΔE = 0",
  },
  {
    kicker: '5.7', title: "2次元", sub: "交差点での衝突",
    body: `
      <p class="lede">東向きに ${f(C.v1, 0)} m/s で走る ${k(C.m1)} kg の乗用車と、北向きに ${f(C.v2, 0)} m/s で走る ${k(C.m2)} kg のトラックが衝突して一体になります。運動量は各方向で別々に保存されます。</p>
      <table class="data">
        <tr><th>東 (<i>x</i>)</th><th>北 (<i>y</i>)</th></tr>
        <tr><td>${tex.inline(String.raw`m_1v_1 = (m_1+m_2)v'_x`)}</td><td>${tex.inline(String.raw`m_2v_2 = (m_1+m_2)v'_y`)}</td></tr>
        <tr><td>${k(C.px)} = ${k(C.m1 + C.m2)} <i>v</i>′<sub>x</sub></td><td>${k(C.py)} = ${k(C.m1 + C.m2)} <i>v</i>′<sub>y</sub></td></tr>
        <tr><td><i>v</i>′<sub>x</sub> = ${f(C.vx)} m/s</td><td><i>v</i>′<sub>y</sub> = ${f(C.vy)} m/s</td></tr>
      </table>
      <p>運動量を矢印の先端と始点をつないで足します:${tex.inline(String.raw`P = \sqrt{p_x^2 + p_y^2}`)} = ${k(C.P)} kg·m/s、よって ${tex.inline(String.raw`v' = \frac{P}{m_1 + m_2} = ${f(C.v)}\ \text{m/s}`)}、東から北へ ${C.angle.toFixed(1)}°。速さを足してはいけません。</p>
      <div class="charts">${vecSketch}</div>
      <p class="hintline">矢印の縮尺:1000 kg·m/s あたり ${cm(CRASH_SCALE)}。クリックで先端と始点をつないで足します。</p>`,
    cam: { target: [STATIONS.crash + 0.5, 0, -1.5], az: -10, el: 50, dist: 58 }, lit: 'crash', scene: 'crash', look: {},
    fig: "p_car + p_truck = P",
  },
  {
    kicker: '5.8', title: "重心", sub: "何事もなかったかのように飛び続ける",
    body: `
      <p class="lede"><b>重心</b>は、系の位置を質量で重みづけした平均です。内力では重心の運動は変えられません。台車のページでも、重心はどの衝突でもまっすぐ進み続けました。</p>
      <div class="eq">${tex(String.raw`x_\text{cm} = \frac{m_1x_1 + m_2x_2}{m_1 + m_2}`)}</div>
      <p>${f(Sh.m, 1)} kg の砲弾が ${f(Sh.v0, 0)} m/s、仰角 ${Sh.deg}° で発射され、最高点で2つの等しい破片に分裂します。後ろの破片はその場で静止し、${tex.inline(String.raw`\frac{R}{2}`)} に落ちます。前の破片が運動量 ${tex.inline(String.raw`v_2' = \frac{m_1 + m_2}{m_2}\,v_x = ${f(Sh.v2, 1)}\ \text{m/s}`)} をすべて受け取り、${tex.inline(String.raw`\frac{3R}{2}`)} に落ちます。重心は、分裂しなかったかのように <i>R</i> = ${f(Sh.R)} m に落ちます。</p>
      <div class="charts">${shellChart}</div>
      <p>ヒント：2つの破片はつねに大きさが等しく逆向きの力積を受けるので、軽いほうが大きな Δ<i>v</i> を得ます。</p>`,
    cam: { target: [STATIONS.shell + 0.2, 2.4, 0], az: -6, el: 8, dist: 44 }, lit: 'shell', scene: 'shell', look: {},
    fig: "重心は R に着地する",
  },
  {
    kicker: "5.9 · AP Physics C", title: "剛体", sub: "積分による重心",
    body: `
      <p class="lede">棒を微小部分 ${tex.inline(String.raw`dm = \lambda\,dx`)}（λ：1 m あたりの質量）に分け、それぞれを位置で重みづけして積分します。</p>
      <div class="eq">${tex(String.raw`x_\text{cm} = \frac{1}{M}\int x\,dm`)}</div>
      <table class="data">
        <tr><th>${f(Rd.L, 1)} m の棒</th><th>${tex.inline(String.raw`M = \int\lambda\,dx`)}</th><th><i>x</i><sub>cm</sub></th></tr>
        <tr><td>λ = ${f(Rd.lamU, 1)} kg/m</td><td>${tex.inline(String.raw`\lambda L = ${f(Rd.MU, 1)}\ \text{kg}`)}</td><td>${tex.inline(String.raw`\frac{L}{2} = ${f(Rd.xU)}\ \text{m}`)}</td></tr>
        <tr><td>${tex.inline(String.raw`\lambda = \frac{\lambda_0 x}{L}`)}、λ₀ = ${f(Rd.lam0, 1)}</td><td>${tex.inline(String.raw`\frac{\lambda_0 L}{2} = ${f(Rd.MN, 1)}\ \text{kg}`)}</td><td>${tex.inline(String.raw`\frac{2L}{3} = ${f(Rd.xN)}\ \text{m}`)}</td></tr>
      </table>
      <div class="eq">${tex(String.raw`\int x\,dm = \int_0^L \frac{\lambda_0 x^2}{L}\,dx = \frac{\lambda_0 L^2}{3}`)}</div>
      <p>${tex.inline(String.raw`M = \frac{\lambda_0 L}{2}`)} で割ると ${tex.inline(String.raw`\frac{2L}{3}`)} となり、中央より先です。どちらの棒も <i>x</i><sub>cm</sub> の位置で刃の上につり合います。そこでは力のモーメントの和が ${tex.inline(String.raw`\int (x - x_\text{cm})\,g\,dm = 0`)}。</p>
      <div class="charts">${rodChart}</div>
      <p class="hintline">濃いほど密度が大きい。クリックして分割（1 N あたり ${cm(W_SCALE)}）。</p>`,
    cam: { target: [STATIONS.rods + 0.1, 0.4, 0], az: -14, el: 22, dist: 9.4 }, lit: 'rods', scene: 'rods', look: {},
    fig: "x_cm でつり合う",
  },
  {
    kicker: "5.10 · AP Physics C", title: "極板", sub: "細片ごとに",
    body: `
      <p class="lede">板（σ = ${f(M.SIGMA, 1)} kg/m²）を一辺に平行な細長い帯に分けます。辺から <i>u</i> の位置にある幅 <i>w</i>(<i>u</i>) の帯は ${tex.inline(String.raw`dm = \sigma w\,du`)} です。</p>
      <div class="eq">${tex(String.raw`u_\text{cm} = \frac{1}{M}\int u\,\sigma w(u)\,du`)}</div>
      <table class="data">
        <tr><th>板</th><th><i>w</i>(<i>u</i>)</th><th><i>u</i><sub>cm</sub></th></tr>
        <tr><td>三角形、<i>h</i> = ${f(Tr.h, 1)} m</td><td>${tex.inline(String.raw`b\left(1 - \frac{u}{h}\right)`)}</td><td>${tex.inline(String.raw`\frac{h}{3} = ${f(Tr.ucm)}\ \text{m}`)}</td></tr>
        <tr><td>半円、<i>R</i> = ${f(Se.R, 1)} m</td><td>${tex.inline(String.raw`2\sqrt{R^2 - u^2}`)}</td><td>${tex.inline(String.raw`\frac{4R}{3\pi} = ${f(Se.ucm)}\ \text{m}`)}</td></tr>
      </table>
      <div class="eq">${tex(String.raw`\int_0^R 2u\sqrt{R^2 - u^2}\,du = \frac{2R^3}{3}`)}</div>
      <p>面積 ${tex.inline(String.raw`\frac{\pi R^2}{2} = \frac{4R}{3\pi}`)} で割ります。三角形は前のページの棒を横に倒したものです。頂点から帯の幅は ${tex.inline(String.raw`\frac{\lambda_0 x}{L}`)} のように広がります。帯の和は次第に近づきます：</p>
      <div class="charts">${stripChart}</div>
      <p class="hintline">ピンは重心の位置。クリックして帯を分ける（1 N あたり ${cm(W_PLATE)}）。</p>`,
    cam: { target: [STATIONS.plates + 0.05, 0.3, 0], az: -10, el: 22, dist: 10.6 }, lit: 'plates', scene: 'plates', look: {},
    fig: "u_cm = (1/M)∫u dm",
  },
  {
    kicker: "5.11 · AP Physics C", title: "部分と穴", sub: "部分を足し、穴を引く",
    body: `
      <p class="lede">単純な部分からなる物体では、各部分の質量をそれぞれの重心に置いて足し合わせます。穴は負の質量をもつ部分と考えます。</p>
      <div class="eq">${tex(String.raw`x_\text{cm} = \frac{m_A x_A + m_B x_B}{m_A + m_B}`)}</div>
      <table class="data">
        <tr><th>L字形（内側の角から）</th><th>質量</th><th>(<i>x</i>, <i>y</i>), m</th></tr>
        <tr><td>腕 A、${f(Ll.A.a1 - Ll.A.a0, 1)} × ${f(Ll.A.b1 - Ll.A.b0, 1)} m</td><td>${f(Ll.pA.m)} kg</td><td>${xy(Ll.pA.c)}</td></tr>
        <tr><td>腕 B、${f(Ll.B.a1 - Ll.B.a0, 1)} × ${f(Ll.B.b1 - Ll.B.b0, 1)} m</td><td>${f(Ll.pB.m)} kg</td><td>${xy(Ll.pB.c)}</td></tr>
        <tr><td>L字形全体</td><td>${f(Ll.M)} kg</td><td>${xy(Ll.cm)}</td></tr>
      </table>
      <p>この点はL字形の上ではなく、すき間にあります。輪やブーメランと同じく、ピンの上ではつり合いませんが、糸でつるすと、重心が結び目の真下にくるまで回転します。</p>
      <div class="eq">${tex(String.raw`x_\text{cm} = \frac{m_\text{full}x_\text{full} - m_\text{plug}x_\text{plug}}{M}`)}</div>
      <p>一辺 ${f(Ho.s, 1)} m の正方形（${f(Ho.mFull)} kg）から、${xy(Ho.c)} にある半径 ${f(Ho.r, 1)} m の円板（${f(Ho.mPlug)} kg）をくり抜きます：${tex.inline(String.raw`x_\text{cm} = y_\text{cm} = -\frac{${f(Ho.mPlug)}\times ${f(Ho.c[0])}}{${f(Ho.M)}} = ${f(Ho.cm[0], 3)}\ \text{m}`)}、中心から穴と反対側へ ${f(Math.hypot(...Ho.cm) * 100, 1)} cm。</p>
      <p class="hintline">クリックしてL字形を分け、円板を取り出そう。</p>`,
    cam: { target: [STATIONS.parts + 0.05, 1.22, 0], az: -12, el: 14, dist: 10.2 }, lit: 'parts', scene: 'parts', look: {},
    fig: "物体の外側",
  },
];

// ---------- click a scene: what it breaks into ----------
const collFacts = c => s => { const r = M.track(c, s[c === S ? 'stick' : c === B ? 'bounce' : 'burst'].t); return [
  ['p₁', `${f(r.p1)} kg·m/s`], ['p₂', `${f(r.p2)} kg·m/s`], ["全運動量 P", `${f(r.P)} kg·m/s`], ["運動エネルギー", `${f(r.K)} J`], ["重心の速度", `${f(r.P / (c.m1 + c.m2))} m/s`]]; };
export const PLATES = {
  mom: { text: `灰色の矢印は速度です。ボールの矢印は4倍の長さです。黒の運動量の矢印は同じ長さです。台車の質量が4倍だからです。運動量は質量と速度を合わせたものです。`,
    facts: () => [["ボール: 0.5 kg × 4.0 m/s", `${f(M.p(M.BALL.m, M.BALL.v))} kg·m/s`], ["台車: 2.0 kg × 1.0 m/s", `${f(M.p(M.CART.m, M.CART.v))} kg·m/s`], ["ボールの KE = p²/2m", `${f(M.ke(M.BALL.m, M.BALL.v))} J`], ["台車の KE = p²/2m", `${f(M.ke(M.CART.m, M.CART.v))} J`]] },
  wall: { text: `衝突前（右向き）と衝突後（左向き）の運動量。変化 Δp = p<sub>after</sub> − p<sub>before</sub> はどちらの2倍の長さで、壁から離れる向き、つまり壁が押す向きです。この変化が力積です。`,
    facts: s => { const w = M.wall(s.wall.t); return [["前の p", `+${f(Wl.m * Wl.v)} kg·m/s`], ["後の p", `−${f(Wl.m * Wl.v)} kg·m/s`], ["Δp = J", `−${f(Wl.J)} N·s`], ["接触時間", `${f(Wl.tau)} s`], ["現在の力", `${f(Math.abs(w.F), 1)} N`]]; } },
  eggs: { text: `灰色の矢印は2つの力積です。どちらの卵も同じ運動量を失うので、力積は同じです。違うのはそれにかかる時間、つまりどれだけ強く押す必要があるかです。`,
    facts: () => [["力積(それぞれ)", `${f(Eg.J, 3)} N·s`], ["枕: J / Δt", `${f(Eg.J / Eg.tauSoft)} N を ${f(Eg.tauSoft)} s 間`], ["床: J / Δt", `${f(Eg.J / Eg.tauHard)} N を ${f(Eg.tauHard)} s 間`], ["力の比", `${f(Eg.tauSoft / Eg.tauHard, 1)}×`]] },
  stick: { text: `上は衝突前後の運動量を先端と始点でつないだものです。どの行も同じ青い合計になります。台車2の運動量は符号まで変わりますが、合計はまったく変わりません。`, facts: collFacts(S) },
  bounce: { text: `衝突前:運動量はすべて台車1にあります。衝突後:台車1は負になり、台車2は合計より大きくなります。先端と始点をつなぐと、どちらの行も同じ青い矢印になります。`, facts: collFacts(B) },
  burst: { text: `前：何もない。後：大きさが等しく逆向きの2本の矢印で、和はゼロ。全運動量は常にゼロなので、重心はまったく動きません。`, facts: collFacts(X) },
  pend: { text: `破線は振り子の最下点と最高点で、Δy 離れています。三角形から cos θ = (L − Δy)/L、よって Δy = L(1 − cos θ)。衝突後の v′ を求める別の方法:木片が粗い床を滑って止まる場合 v′ = √(2μ<sub>k</sub>gΔx);ばねを縮める場合 v′ = √(kΔx²/(m+M));台から飛び出す場合 v′ = Δx/√(2Δy/g)。`,
    facts: s => { const q = M.pend(s.pend.t); return [["衝突直後の v′", `${f(Pd.v)} m/s`], ["Δy = v′²/2g", `${f(Pd.dy * 100, 1)} cm`], ["最大の θ", `${deg(Pd.theta)}°`], ["現在の角度", `${deg(q.th)}°`], ["現在の KE + Ug", `${f(q.K + q.U)} J`], ["10 g の弾丸を 2.0 kg へ、同じ θ", `${f(BULLET, 0)} m/s`]]; } },
  crash: { text: `乗用車の運動量は東向き、トラックは北向きです。先端と始点をつなぐと直角三角形になり、青い斜辺が合計です。一体になった車は東から北へ ${C.angle.toFixed(1)}° の向きにそれを運びます。`,
    facts: () => [["乗用車の p(東向き)", `${k(C.px)} kg·m/s`], ["トラックの p(北向き)", `${k(C.py)} kg·m/s`], ["全運動量 P", `${k(C.P)} kg·m/s`], ["v′ = P/(m₁+m₂)", `${f(C.v)} m/s`], ['direction', `東から北へ ${C.angle.toFixed(1)}°`], ['KE', `${k(C.K0 / 1000)} kJ → ${k(C.K1 / 1000)} kJ`]] },
  shell: { text: `外力である重力がすべての軌道を曲げるので、鉛直方向の運動量は変化し続けます。分裂は内力によるものです:その瞬間、全運動量(青)は前後で同じで、すべて前半分が持っています。`,
    facts: s => { const q = M.shell(s.shell.t); return [["重心の x", `${f(q.cm[0])} m`], ["分裂前: m·vx", `${f(Sh.m * Sh.vx)} kg·m/s`], ["分裂後: (m/2)·v₂′", `${f(Sh.m / 2 * Sh.v2)} kg·m/s`], ["落下地点", `${f(Sh.R / 2)} m と ${f(1.5 * Sh.R)} m`]]; } },

  rods: { text: `各部分はそれぞれの重心の位置に、その重さ d<i>m</i>·<i>g</i>（1 N あたり ${cm(W_SCALE)}）とともに描かれています。一様な棒では10個の重さは等しく、もう一方では <i>x</i> とともに大きくなります。そのため右側の少数の重い部分が、左側の多数の軽い部分とつり合います。刃のまわりで両側の力のモーメントは等しくなります。`,
    facts: () => { const sl = M.rodSlices('N'), g = M.G, L = sl.filter(q => q.x < Rd.xN).reduce((a, q) => a + (Rd.xN - q.x) * q.dm * g, 0), Rr = sl.filter(q => q.x >= Rd.xN).reduce((a, q) => a + (q.x - Rd.xN) * q.dm * g, 0);
      return [["一様: 各細片", `${f(M.rodSlices('U')[0].dm, 3)} kg`], ["λ₀x/L: 最初と最後の細片", `${f(sl[0].dm, 3)} kg、${f(sl.at(-1).dm, 3)} kg`], ["x_cm、一様 / λ₀x/L", `${f(Rd.xU)} m / ${f(Rd.xN)} m`], ["左側の細片のモーメント", `${f(L, 3)} N·m`], ["右側の細片のモーメント", `${f(Rr, 3)} N·m`]]; } },
  plates: { text: `それぞれ8本の帯に分け、各帯をその重心の位置に重さ（1 N あたり ${cm(W_PLATE)}）とともに描いています。底辺や直径の近くの幅の広い帯がいちばん重いので、つり合いの点は先端よりもその辺に近くなります。`,
    facts: () => { const t = M.plateStrips(Tr), c = M.plateStrips(Se); return [["三角形: M = σbh/2", `${f(Tr.M)} kg`], ["三角形: 最も重い / 最も軽い細片", `${f(t[0].dm, 3)} / ${f(t.at(-1).dm, 3)} kg`], ["半円: M = σπR²/2", `${f(Se.M)} kg`], ["半円: 最も重い / 最も軽い細片", `${f(c[0].dm, 3)} / ${f(c.at(-1).dm, 3)} kg`], ["長方形8個: 三角形、半円", `${f(M.stripSum(M.triW, Tr.h, 8), 3)}、${f(M.stripSum(M.semiW, Se.R, 8), 3)} m`], ["積分の結果: h/3、4R/3π", `${f(Tr.ucm, 3)}、${f(Se.ucm, 3)} m`]]; } },
  parts: { text: `分けると、各腕はそれぞれの中心にある質点(小さな円)になります。L字形の重心はそれらを結ぶ線上の重い腕に近い位置にあり、離しても動きません。抜き取った円板は負の質量です:正方形の中心、円板の中心、板の重心は一直線上にあり、つり合いの点は穴と反対側にあります。`,
    facts: () => [["腕 A", `${xy(Ll.pA.c)} m に ${f(Ll.pA.m)} kg`], ["腕 B", `${xy(Ll.pB.c)} m に ${f(Ll.pB.m)} kg`], ["L字形", `${xy(Ll.cm)} m に ${f(Ll.M)} kg`], ["正方形全体 − 栓", `${f(Ho.mFull)} − ${f(Ho.mPlug)} = ${f(Ho.M)} kg`], ["穴あき板の x_cm、y_cm", `${f(Ho.cm[0], 3)}、${f(Ho.cm[1], 3)} m`]] },
};
