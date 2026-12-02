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
  x0: 0, x1: c.run, ...COLL_T, xlabel: "waktu (s)", ylabel: "momentum (kg·m/s)", cursors: [key], label: "Momentum tiap kereta dan totalnya terhadap waktu",
  series: [
    { pts: [[0, c.m1 * c.u1], [c.tc, c.m1 * c.u1], [c.tc, c.m1 * c.v1], [c.run, c.m1 * c.v1]], tag: [tags[0][0], tags[0][1], 'p₁'] },
    { pts: [[0, c.m2 * c.u2], [c.tc, c.m2 * c.u2], [c.tc, c.m2 * c.v2], [c.run, c.m2 * c.v2]], tag: [tags[1][0], tags[1][1], 'p₂'] },
    { cls: 'total', pts: [[0, c.m1 * c.u1 + c.m2 * c.u2], [c.run, c.m1 * c.u1 + c.m2 * c.u2]], tag: [c.run - 0.03, c.m1 * c.u1 + c.m2 * c.u2, "P, total", 1] },
  ] });
const collTable = c => { const K0 = M.ke(c.m1, c.u1) + M.ke(c.m2, c.u2), K1 = M.ke(c.m1, c.v1) + M.ke(c.m2, c.v2); return `
  <table class="data">
    <tr><th>kg·m/s, J</th><th><i>p</i>₁</th><th><i>p</i>₂</th><th><i>P</i> total</th><th><i>EK</i></th></tr>
    <tr><td>sebelum</td><td>${f(c.m1 * c.u1, 1)}</td><td>${f(c.m2 * c.u2, 1)}</td><td>${f(c.m1 * c.u1 + c.m2 * c.u2, 1)}</td><td>${f(K0)}</td></tr>
    <tr><td>sesudah</td><td>${f(c.m1 * c.v1, 1)}</td><td>${f(c.m2 * c.v2, 1)}</td><td>${f(c.m1 * c.v1 + c.m2 * c.v2, 1)}</td><td>${f(K1)}</td></tr>
  </table>`; };

const Wl = M.WALL, Eg = M.EGG, S = M.STICK, B = M.BOUNCE, X = M.BURST, Pd = M.PEND, C = M.CRASH, Sh = M.SHELL;
const deg = r => (r * 180 / Math.PI).toFixed(1);
// a real bullet: 10 g into 2.0 kg, swinging to the same angle
export const BULLET = ((0.01 + 2.0) / 0.01) * Math.sqrt(2 * M.G * Pd.L * (1 - Math.cos(Pd.theta)));

// tip-to-tail sketch of the crash momenta, to scale
const vecSketch = (() => {
  const s = 0.0016, ox = 190, oy = 128, ax = ox + C.px * s, ay = oy - C.py * s;
  const head = (x1, y1, x2, y2, cls) => { const a = Math.atan2(y2 - y1, x2 - x1), L = 9; return `<line class="${cls}" x1="${x1}" y1="${y1}" x2="${x2 - 6 * Math.cos(a)}" y2="${y2 - 6 * Math.sin(a)}"/><path class="${cls}h" d="M${x2},${y2}L${x2 - L * Math.cos(a - 0.4)},${y2 - L * Math.sin(a - 0.4)}L${x2 - L * Math.cos(a + 0.4)},${y2 - L * Math.sin(a + 0.4)}Z"/>`; };
  return `<svg class="chart" viewBox="0 0 ${W} ${H}" role="img" aria-label="Vektor momentum dijumlahkan ujung ke pangkal">
    ${head(ox, oy, ax, oy, 'vk')}${head(ax, oy, ax, ay, 'vk')}${head(ox, oy, ax, ay, 'vb')}
    <text class="lab" x="${ox - 4}" y="${oy + 6}" text-anchor="end">p_mobil ${k(C.px)}</text>
    <text class="lab" x="${ax + 8}" y="${(oy + ay) / 2}">p_truk ${k(C.py)}</text>
    <text class="lab blue" x="${(ox + ax) / 2 - 8}" y="${(oy + ay) / 2 - 6}" text-anchor="end">P ${k(C.P)}</text>
    <text class="ax" x="${W - 14}" y="20" text-anchor="end">kg·m/s · timur → utara ↑</text>
  </svg>`;
})();

const shellChart = chart({
  x0: 0, x1: 14, y0: 0, y1: 5, xlabel: "x (m)", ylabel: "tinggi (m)", cursors: ['shell'], label: "Lintasan peluru, kedua bagiannya, dan pusat massa",
  series: [
    { cls: 'trend', pts: samples(0, Sh.run, 40, t => 0).map(([t]) => M.shell(t).cm), tag: [Sh.R * 0.62, Sh.H * 0.55, "pusat massa"] },
    { pts: samples(0, Sh.ta, 20, t => 0).map(([t]) => M.shell(t).cm) },
    { pts: samples(Sh.ta, Sh.run, 20, t => 0).map(([t]) => M.shell(t).a), tag: [Sh.R / 2 - 0.15, 0.9, "separuh belakang", 1] },
    { pts: samples(Sh.ta, Sh.run, 20, t => 0).map(([t]) => M.shell(t).b), tag: [10.3, 3.0, "separuh depan"] },
  ],
  marks: [[Sh.R / 2, 0, 'R/2'], [Sh.R, 0, 'R'], [1.5 * Sh.R, 0, '3R/2']],
});


// continuous bodies: λ(x) with the moment x·λ(x) shaded; strip sums converging
const Rd = M.ROD, Tr = M.TRI, Se = M.SEMI, Ll = M.ELL, Ho = M.HOLE;
const rodChart = chart({
  x0: 0, x1: Rd.L, y0: 0, y1: 3, xlabel: "x sepanjang batang (m)", ylabel: "λ (kg/m) dan x·λ (kg)", cursors: ['rodL', 'rodM'], label: "Kerapatan linear dan momennya sepanjang batang; titik seimbang ditandai",
  series: [
    { fill: true, pts: samples(0, Rd.L, 40, x => x * M.lam('N', x)), tag: [0.95, 1.25, "x·λ: luas = ∫x dm", 1] },
    { pts: samples(0, Rd.L, 2, x => M.lam('N', x)), tag: [1.97, 1.02, "λ: luas = M", 1] },
    { cls: 'trend', pts: [[Rd.xN, 0], [Rd.xN, 3]] },
  ],
  marks: [[Rd.xN, 2.92, "x_cm = 2L/3"]] });
const NS = Array.from({ length: 12 }, (_, i) => i + 1);
const stripChart = chart({
  x0: 1, x1: 12, y0: 0.95, y1: 1.55, xlabel: "banyak pita n", ylabel: "jumlah pita ÷ nilai eksak", label: "Taksiran jumlah pita untuk pusat massa mendekati integral saat n membesar",
  series: [
    { pts: NS.map(n => [n, M.stripSum(M.triW, Tr.h, n) / Tr.ucm]), tag: [11.8, 1.44, "atas: segitiga", 1] },
    { pts: NS.map(n => [n, M.stripSum(M.semiW, Se.R, n) / Se.ucm]), tag: [11.8, 1.36, "bawah: setengah lingkaran", 1] },
    { cls: 'trend', pts: [[1, 1], [12, 1]], tag: [11.8, 1.0, "integralnya", 1] },
  ],
  });
const xy = c => `(${f(c[0])}, ${f(c[1])})`;

export const PAGES = [
  {
    kicker: "Bab 5", title: "Momentum", sub: "seberapa sulit dihentikan",
    body: `
      <p class="lede"><b>Momentum</b> mengukur seberapa sulit benda bergerak dihentikan: massa kali kecepatannya, sebuah vektor dalam kg·m/s.</p>
      <div class="eq">${tex(String.raw`p = mv`)}</div>
      <p>Bola ringan yang cepat dan kereta berat yang lambat dapat memiliki momentum yang sama:</p>
      <table class="data">
        <tr><th></th><th>massa</th><th>kecepatan</th><th>momentum</th><th>EK</th></tr>
        <tr><td>bola</td><td>${f(M.BALL.m, 1)} kg</td><td>${f(M.BALL.v, 1)} m/s</td><td>${f(M.p(M.BALL.m, M.BALL.v), 1)} kg·m/s</td><td>${f(M.ke(M.BALL.m, M.BALL.v), 1)} J</td></tr>
        <tr><td>kereta</td><td>${f(M.CART.m, 1)} kg</td><td>${f(M.CART.v, 1)} m/s</td><td>${f(M.p(M.CART.m, M.CART.v), 1)} kg·m/s</td><td>${f(M.ke(M.CART.m, M.CART.v), 1)} J</td></tr>
      </table>
      <p>Namun energi kinetiknya tidak sama: ${tex.inline(String.raw`K = \frac{p^2}{2m}`)}, sehingga yang lebih ringan membawa lebih banyak. Perubahan momentum adalah Δ<i>p</i> = <i>m</i>Δ<i>v</i>.</p>
      <div class="charts">${chart({ x0: 0, x1: 5, y0: 0, y1: 4, xlabel: "kecepatan (m/s)", ylabel: "momentum (kg·m/s)", label: "Momentum terhadap kecepatan untuk 0.5 kg dan 2 kg",
        series: [{ pts: [[0, 0], [2, 4]], tag: [1.75, 3.0, "2.0 kg", 1] }, { pts: [[0, 0], [5, 2.5]], tag: [4.1, 2.05, "0.5 kg"] }, { cls: 'trend', pts: [[0, 2], [5, 2]] }],
        marks: [[M.CART.v, 2, 'cart'], [M.BALL.v, 2, 'ball']] })}</div>
      <p class="hintline">Panah momentum: ${cm(P_SCALE)} per kg·m/s. Klik untuk menjumlahkan kecepatan.</p>`,
    cam: { target: [STATIONS.mom + 0.3, 0.4, 0], az: -14, el: 16, dist: 16 }, lit: 'mom', scene: 'mom', look: {},
    fig: "p sama, m dan v berbeda",
  },
  {
    kicker: '5.1', title: "Impuls", sub: "gaya selama selang waktu",
    body: `
      <p class="lede">Dorong sebuah benda selama beberapa saat dan momentumnya berubah. Gaya dorong kali waktu adalah <b>impuls</b>.</p>
      <div class="eq">${tex(String.raw`J = F\Delta t = \Delta p`)}</div>
      <p>Bola ${f(Wl.m, 1)} kg datang dengan +${f(Wl.v, 1)} m/s dan pergi dengan −${f(Wl.v, 1)} m/s: Δ<i>p</i> = −${f(Wl.J, 1)} kg·m/s, dua kali momentumnya, karena bola harus berhenti <i>dan</i> kembali.</p>
      <p>Gaya dorong dinding naik dan turun selama ${f(Wl.tau, 2)} s, dengan puncak ${f(Wl.Fpk, 0)} N. <b>Luas di bawah grafik gaya–waktu</b> adalah impuls, ${f(Wl.J, 1)} N·s: sama dengan gaya tetap ${f(Wl.Favg, 0)} N selama ${f(Wl.tau, 2)} s. Arahnya sama dengan arah gaya, menjauhi dinding.</p>
      <div class="charts">${chart({ x0: 0.15, x1: 0.35, y0: 0, y1: 50, xlabel: "waktu (s)", ylabel: "dorongan dinding (N)", cursors: ['wall'], label: "Gaya pada bola terhadap waktu; luas yang diarsir adalah impuls",
        series: [{ fill: true, pts: samples(0.15, 0.35, 80, t => -M.wall(t).F), tag: [0.287, 30, `luas = ${f(Wl.J, 1)} N·s`] }] })}</div>
      <p>AP Physics C: untuk gaya yang berubah, impuls adalah integral ${tex.inline(String.raw`J = \int F\,dt`)}. Untuk pulsa ini:</p>
      <div class="eq">${tex(String.raw`\int_0^\tau F_\text{pk}\sin\left(\frac{\pi t}{\tau}\right) dt = \frac{2F_\text{pk}\tau}{\pi} = ${f(Wl.J, 1)}\ \text{N}\cdot\text{s}`)}</div>
      <p class="hintline">Laju ${M.SLOW_HIT}×. Gaya ${cm(F_WALL)} per newton. Klik untuk melihat Δp.</p>`,
    cam: { target: [STATIONS.wall - 0.55, 0.6, 0], az: -14, el: 12, dist: 7.2 }, lit: 'wall', scene: 'wall', look: {},
    fig: "Dorongan dinding membalikkan arah bola",
  },
  {
    kicker: '5.2', title: "Gaya lebih kecil", sub: "Δp sama, dalam waktu lebih lama",
    body: `
      <p class="lede">Dua telur jatuh ${f(Eg.h * 100, 0)} cm dan mendarat dengan ${f(Eg.v0, 1)} m/s. Masing-masing harus kehilangan ${f(Eg.J, 2)} kg·m/s, jadi keduanya membutuhkan impuls yang sama.</p>
      <p>Bantal mengalah dan memerlukan ${f(Eg.tauSoft, 2)} s; lantai memerlukan ${f(Eg.tauHard, 2)} s. <i>F</i>Δ<i>t</i> tetap, sehingga waktu yang enam kali lebih singkat berarti gaya enam kali lebih besar:</p>
      <table class="data">
        <tr><th></th><th>waktu berhenti</th><th>gaya neto rata-rata</th><th>puncak</th></tr>
        <tr><td>bantal</td><td>${f(Eg.tauSoft, 2)} s</td><td>${f(Eg.J / Eg.tauSoft)} N</td><td>${f(Math.PI * Eg.J / (2 * Eg.tauSoft))} N</td></tr>
        <tr><td>lantai</td><td>${f(Eg.tauHard, 2)} s</td><td>${f(Eg.J / Eg.tauHard)} N</td><td>${f(Math.PI * Eg.J / (2 * Eg.tauHard))} N</td></tr>
      </table>
      <div class="charts">${chart({ x0: 0, x1: 0.2, y0: 0, y1: 8, xlabel: "waktu setelah mendarat (s)", ylabel: "gaya total (N)", cursors: ['eggS', 'eggH'], label: "Dua pulsa gaya dengan luas yang sama",
        series: [{ fill: true, pts: samples(0, Eg.tauSoft, 60, t => M.pulse(t, Eg.J, Eg.tauSoft, Eg.m).F).concat([[0.2, 0]]), tag: [0.075, 1.4, 'pillow'] },
                 { fill: true, pts: samples(0, Eg.tauHard, 30, t => M.pulse(t, Eg.J, Eg.tauHard, Eg.m).F).concat([[0.2, 0]]), tag: [0.034, 5.2, "lantai: luas sama"] }] })}</div>
      <p>Kantong udara, zona remuk, dan lutut yang ditekuk tidak dapat mengubah Δ<i>p</i>; mereka memperpanjang Δ<i>t</i>.</p>
      <p class="hintline">Digambar ${EGG_ZOOM}× ukuran asli dengan kecepatan ${M.SLOW_HIT}×. Merah: gaya neto, ${cm(F_EGG * EGG_ZOOM)} per newton. Klik untuk membandingkan.</p>`,
    cam: { target: [STATIONS.eggs, 1.05, 0], az: -10, el: 10, dist: 10.5 }, lit: 'eggs', scene: 'eggs', look: {},
    fig: "Δp sama, diperpanjang dalam waktu",
  },
  {
    kicker: '5.3', title: "Kekekalan", sub: "kereta yang saling menempel",
    body: `
      <p class="lede">Anggap kedua kereta sebagai satu <b>sistem tertutup</b>, tanpa gaya luar neto. Momentum totalnya tidak dapat berubah.</p>
      <p>Kedua kereta saling memberi impuls yang sama besar dan berlawanan arah: apa yang hilang dari satu, diperoleh yang lain.</p>
      <div class="eq">${tex(String.raw`m_1v_1 + m_2v_2 = (m_1 + m_2)v'`)}</div>
      <p>${f(S.m1, 1)} kg dengan ${f(S.u1, 1)} m/s menabrak ${f(S.m2, 1)} kg dengan ${f(S.u2, 1)} m/s. Keduanya menyatu pada ${tex.inline(String.raw`v' = \frac{${f(S.m1 * S.u1 + S.m2 * S.u2, 1)}}{${f(S.m1 + S.m2, 1)}} = ${f(S.v1, 1)}\ \text{m/s}`)}. <b>Tidak lenting sama sekali</b>: EK hilang menjadi kalor, bunyi, dan penyok.</p>
      ${collTable(S)}
      <div class="charts">${momChart(S, 'stick', [[0.05, 6.1], [0.05, -1.5]])}</div>
      <p class="hintline">Biru: <i>P</i> total. Cakram: pusat massa. Klik untuk membandingkan.</p>`,
    cam: { target: [STATIONS.stick - 0.4, 0.6, 0], az: -12, el: 14, dist: 17 }, lit: 'stick', scene: 'stick', look: {},
    fig: "Δp = 0, ΔEK < 0",
  },
  {
    kicker: '5.4', title: "Tumbukan lenting sempurna", sub: "kereta yang saling memantul",
    body: `
      <p class="lede">Jika kedua kereta terpental dan tidak ada energi yang hilang, tumbukan itu <b>lenting sempurna</b>: momentum <i>dan</i> energi kinetik kekal.</p>
      <p>${f(B.m1, 1)} kg dengan ${f(B.u1, 1)} m/s menumbuk ${f(B.m2, 1)} kg yang diam. Dua besaran tak diketahui, dua persamaan:</p>
      <table class="data eqs">
        <tr><td>${tex.inline(String.raw`m_1v_1 + m_2v_2 = m_1v_1' + m_2v_2'`)}</td><td>${tex.inline(String.raw`\Delta p = 0`)}</td></tr>
        <tr><td>${tex.inline(String.raw`\tfrac12 m_1v_1^2 + \tfrac12 m_2v_2^2 = \tfrac12 m_1v_1'^2 + \tfrac12 m_2v_2'^2`)}</td><td>${tex.inline(String.raw`\Delta KE = 0`)}</td></tr>
      </table>
      <p>Jadi <i>v</i>₁′ = ${f(B.v1, 1)} m/s dan <i>v</i>₂′ = ${f(B.v2, 1)} m/s. Impuls ${f(B.m2 * B.v2, 1)} N·s sama besar dan berlawanan arah: massa yang lebih kecil mendapat Δ<i>v</i> yang lebih besar.</p>
      ${collTable(B)}
      <div class="charts">${momChart(B, 'bounce', [[0.05, 4.1], [0.05, -1.0]])}</div>`,
    cam: { target: [STATIONS.bounce - 0.5, 0.6, 0], az: -12, el: 14, dist: 17 }, lit: 'bounce', scene: 'bounce', look: {},
    fig: "Δp = 0, ΔEK = 0",
  },
  {
    kicker: '5.5', title: "Ledakan", sub: "terdorong menjauh dari keadaan diam",
    body: `      <p class="lede">Dua kereta diam berdampingan; sebuah pegas di antara keduanya dilepaskan. Momentum totalnya nol, jadi tetap nol.</p>
      <div class="eq">${tex(String.raw`(m_1 + m_2)v = m_1v_1' + m_2v_2'`)}</div>
      <p>Dengan <i>v</i> = 0, kedua momentum sama besar dan berlawanan arah, sehingga kereta ${f(X.m1, 1)} kg bergerak tiga kali lebih cepat daripada kereta ${f(X.m2, 1)} kg. Energi pegas sebesar ${f(X.Q, 1)} J berubah menjadi energi kinetik: KE <i>bertambah</i>.</p>
      ${collTable(X)}
      <table class="data">
        <tr><th>tumbukan</th><th>Δ<i>p</i></th><th>Δ<i>KE</i></th><th>petunjuk</th></tr>
        <tr><td>tidak lenting</td><td>0</td><td>&lt; 0</td><td>KE hilang; paling banyak jika menempel</td></tr>
        <tr><td>lenting</td><td>0</td><td>0</td><td>memantul, tidak ada yang hilang</td></tr>
        <tr><td>ledakan</td><td>0</td><td>&gt; 0</td><td>mulai bersama, terpisah</td></tr>
      </table>
      <p class="hintline">Pusat massa tetap diam. Klik untuk melihat sebelum dan sesudah.</p>`,
    cam: { target: [STATIONS.burst - 0.8, 0.6, 0], az: -12, el: 14, dist: 17 }, lit: 'burst', scene: 'burst', look: {},
    fig: "Δp = 0, ΔEK > 0",
  },
  {
    kicker: '5.6', title: "Bandul balistik", sub: "momentum, lalu energi",
    body: `      <p class="lede">Segumpal tanah liat ${f(Pd.m, 1)} kg pada ${f(Pd.u, 0)} m/s menancap di balok ${f(Pd.M, 1)} kg yang digantung pada tali ${f(Pd.L, 1)} m, lalu balok berayun naik. Dua langkah, dua hukum:</p>
      <table class="data">
        <tr><th>langkah</th><th>hukum</th><th>di sini</th></tr>
        <tr><td>tumbukan</td><td>${tex.inline(String.raw`\Delta p = 0`)}: ${tex.inline(String.raw`mv = (m+M)v'`)}</td><td><i>v</i>′ = ${f(Pd.v)} m/s</td></tr>
        <tr><td>ayunan</td><td>${tex.inline(String.raw`\Delta E = 0`)}: ${tex.inline(String.raw`\tfrac12 v'^2 = g\Delta y`)}</td><td>Δ<i>y</i> = ${f(Pd.dy * 100, 1)} cm</td></tr>
      </table>
      <p>Energi tidak kekal selama tumbukan (${f(M.ke(Pd.m, Pd.u), 1)} J → ${f(M.ke(Pd.m + Pd.M, Pd.v))} J), dan momentum tidak kekal selama ayunan (tali dan gravitasi adalah gaya luar). Dengan Δ<i>y</i> = <i>L</i>(1 − cos θ), θ = ${deg(Pd.theta)}°:</p>
      <div class="eq">${tex(String.raw`v = \frac{m + M}{m}\sqrt{2gL(1 - \cos\theta)}`)}</div>
      <div class="charts">${chart({ x0: 0, x1: 2.4, y0: 0, y1: 2, xlabel: "waktu setelah tumbukan (s)", ylabel: "energi (J)", cursors: ['pendK', 'pendU'], label: "Energi kinetik dan energi potensial selama ayunan",
        series: [{ pts: samples(0, Pd.T, 60, t => M.pend(Pd.lead + t).K), tag: [0.1, 1.15, 'KE'] }, { pts: samples(0, Pd.T, 60, t => M.pend(Pd.lead + t).U), tag: [Pd.T / 4 - 0.12, 1.15, "Ug"] }, { cls: 'trend', pts: [[0, M.ke(Pd.m + Pd.M, Pd.v)], [2.4, M.ke(Pd.m + Pd.M, Pd.v)]], tag: [2.36, 1.72, 'total', 1] }] })}</div>
      <p class="hintline">Klik untuk menandai Δy, L, dan θ, serta cara lain mencari v′.</p>`,
    cam: { target: [STATIONS.pend + 0.2, 1.25, 0], az: -10, el: 8, dist: 7.4 }, lit: 'pend', scene: 'pend', look: {},
    fig: "Saat tumbukan Δp = 0, saat berayun ΔE = 0",
  },
  {
    kicker: '5.7', title: "Dua dimensi", sub: "tabrakan di persimpangan",
    body: `      <p class="lede">Mobil ${k(C.m1)} kg yang melaju ke timur pada ${f(C.v1, 0)} m/s dan truk ${k(C.m2)} kg yang melaju ke utara pada ${f(C.v2, 0)} m/s bertumbukan dan menyatu. Momentum kekal pada tiap arah secara terpisah.</p>
      <table class="data">
        <tr><th>timur (<i>x</i>)</th><th>utara (<i>y</i>)</th></tr>
        <tr><td>${tex.inline(String.raw`m_1v_1 = (m_1+m_2)v'_x`)}</td><td>${tex.inline(String.raw`m_2v_2 = (m_1+m_2)v'_y`)}</td></tr>
        <tr><td>${k(C.px)} = ${k(C.m1 + C.m2)} <i>v</i>′<sub>x</sub></td><td>${k(C.py)} = ${k(C.m1 + C.m2)} <i>v</i>′<sub>y</sub></td></tr>
        <tr><td><i>v</i>′<sub>x</sub> = ${f(C.vx)} m/s</td><td><i>v</i>′<sub>y</sub> = ${f(C.vy)} m/s</td></tr>
      </table>
      <p>Jumlahkan momentum ujung ke pangkal: ${tex.inline(String.raw`P = \sqrt{p_x^2 + p_y^2}`)} = ${k(C.P)} kg·m/s, jadi ${tex.inline(String.raw`v' = \frac{P}{m_1 + m_2} = ${f(C.v)}\ \text{m/s}`)}, ${C.angle.toFixed(1)}° ke utara dari timur. Jangan pernah menjumlahkan laju.</p>
      <div class="charts">${vecSketch}</div>
      <p class="hintline">Panah di sini: ${cm(CRASH_SCALE)} per 1000 kg·m/s. Klik untuk menjumlahkannya ujung ke pangkal.</p>`,
    cam: { target: [STATIONS.crash + 0.5, 0, -1.5], az: -10, el: 50, dist: 58 }, lit: 'crash', scene: 'crash', look: {},
    fig: "p_mobil + p_truk = P",
  },
  {
    kicker: '5.8', title: "Pusat massa", sub: "terus melaju seakan tidak terjadi apa-apa",
    body: `      <p class="lede"><b>Pusat massa</b> adalah posisi rata-rata sebuah sistem yang dibobot massa. Dorongan internal tidak dapat mengubah geraknya: pada halaman kereta, pusat massa meluncur lurus melewati setiap tumbukan.</p>
      <div class="eq">${tex(String.raw`x_\text{cm} = \frac{m_1x_1 + m_2x_2}{m_1 + m_2}`)}</div>
      <p>Sebuah peluru ${f(Sh.m, 1)} kg ditembakkan pada ${f(Sh.v0, 0)} m/s, ${Sh.deg}° ke atas, lalu meledak menjadi dua bagian sama besar di puncak. Bagian belakang tertinggal diam dan jatuh ke ${tex.inline(String.raw`\frac{R}{2}`)}. Bagian depan membawa seluruh momentum, ${tex.inline(String.raw`v_2' = \frac{m_1 + m_2}{m_2}\,v_x = ${f(Sh.v2, 1)}\ \text{m/s}`)}, dan mendarat di ${tex.inline(String.raw`\frac{3R}{2}`)}. Pusat massa mendarat di <i>R</i> = ${f(Sh.R)} m, seolah-olah tidak pernah meledak.</p>
      <div class="charts">${shellChart}</div>
      <p>Tips: kedua bagian selalu mendapat impuls yang sama besar dan berlawanan arah, jadi bagian yang lebih ringan mendapat Δ<i>v</i> yang lebih besar.</p>`,
    cam: { target: [STATIONS.shell + 0.2, 2.4, 0], az: -6, el: 8, dist: 44 }, lit: 'shell', scene: 'shell', look: {},
    fig: "Pusat massa jatuh di R",
  },
  {
    kicker: "5.9 · AP Physics C", title: "Benda tegar", sub: "pusat massa dengan integrasi",
    body: `      <p class="lede">Iris batang pejal menjadi potongan-potongan ${tex.inline(String.raw`dm = \lambda\,dx`)} (λ: massa per meter), bobot tiap potongan menurut posisinya, lalu integralkan.</p>
      <div class="eq">${tex(String.raw`x_\text{cm} = \frac{1}{M}\int x\,dm`)}</div>
      <table class="data">
        <tr><th>batang ${f(Rd.L, 1)} m</th><th>${tex.inline(String.raw`M = \int\lambda\,dx`)}</th><th><i>x</i><sub>cm</sub></th></tr>
        <tr><td>λ = ${f(Rd.lamU, 1)} kg/m</td><td>${tex.inline(String.raw`\lambda L = ${f(Rd.MU, 1)}\ \text{kg}`)}</td><td>${tex.inline(String.raw`\frac{L}{2} = ${f(Rd.xU)}\ \text{m}`)}</td></tr>
        <tr><td>${tex.inline(String.raw`\lambda = \frac{\lambda_0 x}{L}`)}, λ₀ = ${f(Rd.lam0, 1)}</td><td>${tex.inline(String.raw`\frac{\lambda_0 L}{2} = ${f(Rd.MN, 1)}\ \text{kg}`)}</td><td>${tex.inline(String.raw`\frac{2L}{3} = ${f(Rd.xN)}\ \text{m}`)}</td></tr>
      </table>
      <div class="eq">${tex(String.raw`\int x\,dm = \int_0^L \frac{\lambda_0 x^2}{L}\,dx = \frac{\lambda_0 L^2}{3}`)}</div>
      <p>Bagi dengan ${tex.inline(String.raw`M = \frac{\lambda_0 L}{2}`)}: ${tex.inline(String.raw`\frac{2L}{3}`)}, melewati bagian tengah. Tiap batang seimbang pada tumpuan di <i>x</i><sub>cm</sub>-nya, tempat torsi netto ${tex.inline(String.raw`\int (x - x_\text{cm})\,g\,dm = 0`)}.</p>
      <div class="charts">${rodChart}</div>
      <p class="hintline">Lebih gelap = lebih rapat. Klik untuk mengiris (${cm(W_SCALE)} per N).</p>`,
    cam: { target: [STATIONS.rods + 0.1, 0.4, 0], az: -14, el: 22, dist: 9.4 }, lit: 'rods', scene: 'rods', look: {},
    fig: "Seimbang di x_cm",
  },
  {
    kicker: "5.10 · AP Physics C", title: "Pelat", sub: "irisan demi irisan",
    body: `      <p class="lede">Potong pelat (σ = ${f(M.SIGMA, 1)} kg/m²) menjadi pita-pita sejajar salah satu sisi. Pita pada jarak <i>u</i> dari sisi, selebar <i>w</i>(<i>u</i>), memiliki ${tex.inline(String.raw`dm = \sigma w\,du`)}.</p>
      <div class="eq">${tex(String.raw`u_\text{cm} = \frac{1}{M}\int u\,\sigma w(u)\,du`)}</div>
      <table class="data">
        <tr><th>pelat</th><th><i>w</i>(<i>u</i>)</th><th><i>u</i><sub>cm</sub></th></tr>
        <tr><td>segitiga, <i>h</i> = ${f(Tr.h, 1)} m</td><td>${tex.inline(String.raw`b\left(1 - \frac{u}{h}\right)`)}</td><td>${tex.inline(String.raw`\frac{h}{3} = ${f(Tr.ucm)}\ \text{m}`)}</td></tr>
        <tr><td>setengah lingkaran, <i>R</i> = ${f(Se.R, 1)} m</td><td>${tex.inline(String.raw`2\sqrt{R^2 - u^2}`)}</td><td>${tex.inline(String.raw`\frac{4R}{3\pi} = ${f(Se.ucm)}\ \text{m}`)}</td></tr>
      </table>
      <div class="eq">${tex(String.raw`\int_0^R 2u\sqrt{R^2 - u^2}\,du = \frac{2R^3}{3}`)}</div>
      <p>÷ luas ${tex.inline(String.raw`\frac{\pi R^2}{2} = \frac{4R}{3\pi}`)}. Segitiga ini seperti batang pada halaman sebelumnya yang diputar menyamping: dari puncaknya, pita-pitanya melebar seperti ${tex.inline(String.raw`\frac{\lambda_0 x}{L}`)}. Jumlah pita semakin mendekati nilai sebenarnya:</p>
      <div class="charts">${stripChart}</div>
      <p class="hintline">Pin berada di pusat massa. Klik untuk memisahkan pita (${cm(W_PLATE)} per N).</p>`,
    cam: { target: [STATIONS.plates + 0.05, 0.3, 0], az: -10, el: 22, dist: 10.6 }, lit: 'plates', scene: 'plates', look: {},
    fig: "u_cm = (1/M)∫u dm",
  },
  {
    kicker: "5.11 · AP Physics C", title: "Bagian dan lubang", sub: "jumlahkan bagian-bagiannya, kurangkan bagian yang kosong",
    body: `      <p class="lede">Untuk benda yang tersusun dari bagian-bagian sederhana, letakkan massa tiap bagian di pusat massanya sendiri, lalu jumlahkan. Lubang dianggap bagian bermassa negatif.</p>
      <div class="eq">${tex(String.raw`x_\text{cm} = \frac{m_A x_A + m_B x_B}{m_A + m_B}`)}</div>
      <table class="data">
        <tr><th>L, dari sudut dalamnya</th><th>massa</th><th>(<i>x</i>, <i>y</i>), m</th></tr>
        <tr><td>lengan A, ${f(Ll.A.a1 - Ll.A.a0, 1)} × ${f(Ll.A.b1 - Ll.A.b0, 1)} m</td><td>${f(Ll.pA.m)} kg</td><td>${xy(Ll.pA.c)}</td></tr>
        <tr><td>lengan B, ${f(Ll.B.a1 - Ll.B.a0, 1)} × ${f(Ll.B.b1 - Ll.B.b0, 1)} m</td><td>${f(Ll.pB.m)} kg</td><td>${xy(Ll.pB.c)}</td></tr>
        <tr><td>bentuk L</td><td>${f(Ll.M)} kg</td><td>${xy(Ll.cm)}</td></tr>
      </table>
      <p>Titik itu berada di celah, bukan pada L. Seperti cincin atau bumerang, L tidak bisa seimbang di atas ujung paku, tetapi jika digantung dengan tali, ia berputar sampai pusat massanya tepat di bawah simpul.</p>
      <div class="eq">${tex(String.raw`x_\text{cm} = \frac{m_\text{full}x_\text{full} - m_\text{plug}x_\text{plug}}{M}`)}</div>
      <p>Sebuah persegi ${f(Ho.s, 1)} m (${f(Ho.mFull)} kg) kehilangan sumbat berjari-jari ${f(Ho.r, 1)} m (${f(Ho.mPlug)} kg) di ${xy(Ho.c)}: ${tex.inline(String.raw`x_\text{cm} = y_\text{cm} = -\frac{${f(Ho.mPlug)}\times ${f(Ho.c[0])}}{${f(Ho.M)}} = ${f(Ho.cm[0], 3)}\ \text{m}`)}, ${f(Math.hypot(...Ho.cm) * 100, 1)} cm dari pusat, menjauhi lubang.</p>
      <p class="hintline">Klik untuk menarik L terpisah dan mengangkat sumbat.</p>`,
    cam: { target: [STATIONS.parts + 0.05, 1.22, 0], az: -12, el: 14, dist: 10.2 }, lit: 'parts', scene: 'parts', look: {},
    fig: "Di luar materi",
  },
];

// ---------- click a scene: what it breaks into ----------
const collFacts = c => s => { const r = M.track(c, s[c === S ? 'stick' : c === B ? 'bounce' : 'burst'].t); return [
  ['p₁', `${f(r.p1)} kg·m/s`], ['p₂', `${f(r.p2)} kg·m/s`], ["P total", `${f(r.P)} kg·m/s`], ["energi kinetik", `${f(r.K)} J`], ["kecepatan pusat massa", `${f(r.P / (c.m1 + c.m2))} m/s`]]; };
export const PLATES = {
  mom: { text: `Panah abu-abu adalah kecepatan: kecepatan bola empat kali lebih panjang. Panah momentum hitam sama panjang, karena massa kereta empat kali lipat. Momentum adalah gabungan massa dan kecepatan.`,
    facts: () => [["bola: 0.5 kg × 4.0 m/s", `${f(M.p(M.BALL.m, M.BALL.v))} kg·m/s`], ["kereta: 2.0 kg × 1.0 m/s", `${f(M.p(M.CART.m, M.CART.v))} kg·m/s`], ["EK bola = p²/2m", `${f(M.ke(M.BALL.m, M.BALL.v))} J`], ["EK kereta = p²/2m", `${f(M.ke(M.CART.m, M.CART.v))} J`]] },
  wall: { text: `Momentum sebelum (kanan) dan sesudah (kiri). Perubahan Δp = p<sub>sesudah</sub> − p<sub>sebelum</sub> panjangnya dua kali masing-masing momentum dan mengarah menjauhi dinding, searah dengan dorongan dinding. Perubahan itu adalah impuls.`,
    facts: s => { const w = M.wall(s.wall.t); return [["p sebelum", `+${f(Wl.m * Wl.v)} kg·m/s`], ["p sesudah", `−${f(Wl.m * Wl.v)} kg·m/s`], ["Δp = J", `−${f(Wl.J)} N·s`], ["waktu kontak", `${f(Wl.tau)} s`], ["gaya sekarang", `${f(Math.abs(w.F), 1)} N`]]; } },
  eggs: { text: `Panah abu-abu adalah kedua impuls: identik, karena kedua telur kehilangan momentum yang sama. Yang berbeda adalah lama waktunya, dan karena itu seberapa besar gaya dorongnya.`,
    facts: () => [["impuls, masing-masing", `${f(Eg.J, 3)} N·s`], ["bantal: J / Δt", `${f(Eg.J / Eg.tauSoft)} N selama ${f(Eg.tauSoft)} s`], ["lantai: J / Δt", `${f(Eg.J / Eg.tauHard)} N selama ${f(Eg.tauHard)} s`], ["perbandingan gaya", `${f(Eg.tauSoft / Eg.tauHard, 1)}×`]] },
  stick: { text: `Di atas, momentum sebelum dan sesudah digambar ujung ke pangkal. Setiap baris menjumlahkan ke total biru yang sama. Momentum kereta 2 bahkan berganti tanda; total momentumnya sama sekali tidak berubah.`, facts: collFacts(S) },
  bounce: { text: `Sebelum: seluruh momentum ada pada kereta 1. Sesudah: momentum kereta 1 negatif dan momentum kereta 2 lebih besar daripada total. Ujung ke pangkal, kedua baris tetap menjumlahkan ke panah biru yang sama.`, facts: collFacts(B) },
  burst: { text: `Sebelum: tidak ada. Sesudah: dua panah sama besar dan berlawanan arah yang jumlahnya nol. Momentum total nol sepanjang waktu, jadi pusat massa tidak pernah bergerak.`, facts: collFacts(X) },
  pend: { text: `Garis putus-putus menandai dasar dan puncak ayunan, berjarak Δy. Dari segitiga, cos θ = (L − Δy)/L, jadi Δy = L(1 − cos θ). Cara lain mencari v′ setelah tumbukan: balok meluncur dan berhenti di lantai kasar, v′ = √(2μ<sub>k</sub>gΔx); balok menekan pegas, v′ = √(kΔx²/(m+M)); balok terlempar dari meja, v′ = Δx/√(2Δy/g).`,
    facts: s => { const q = M.pend(s.pend.t); return [["v′ setelah tumbukan", `${f(Pd.v)} m/s`], ["Δy = v′²/2g", `${f(Pd.dy * 100, 1)} cm`], ["θ maks", `${deg(Pd.theta)}°`], ["sudut sekarang", `${deg(q.th)}°`], ["EK + Eg sekarang", `${f(q.K + q.U)} J`], ["peluru 10 g masuk ke 2.0 kg, θ sama", `${f(BULLET, 0)} m/s`]]; } },
  crash: { text: `Momentum mobil mengarah ke timur, momentum truk ke utara. Jika diletakkan ujung ke pangkal, keduanya membentuk segitiga siku-siku; sisi miring biru adalah totalnya, yang dibawa puing tumbukan ke arah ${C.angle.toFixed(1)}° ke utara dari timur.`,
    facts: () => [["p mobil (timur)", `${k(C.px)} kg·m/s`], ["p truk (utara)", `${k(C.py)} kg·m/s`], ["P total", `${k(C.P)} kg·m/s`], ["v′ = P/(m₁+m₂)", `${f(C.v)} m/s`], ['direction', `${C.angle.toFixed(1)}° ke utara dari timur`], ['KE', `${k(C.K0 / 1000)} kJ → ${k(C.K1 / 1000)} kJ`]] },
  shell: { text: `Gravitasi, sebagai gaya luar, membelokkan lintasan semuanya, sehingga momentum vertikal terus berubah. Ledakan bersifat internal: pada saat itu momentum total (biru) sama sebelum dan sesudah, dan seluruhnya kini ada pada bagian depan.`,
    facts: s => { const q = M.shell(s.shell.t); return [["x pusat massa", `${f(q.cm[0])} m`], ["sebelum meledak: m·vx", `${f(Sh.m * Sh.vx)} kg·m/s`], ["sesudah: (m/2)·v₂′", `${f(Sh.m / 2 * Sh.v2)} kg·m/s`], ["mendarat di", `${f(Sh.R / 2)} m dan ${f(1.5 * Sh.R)} m`]]; } },

  rods: { text: `Setiap irisan digambar di pusat massanya sendiri dengan beratnya d<i>m</i>·<i>g</i> (${cm(W_SCALE)} per newton). Pada batang seragam, kesepuluh berat itu sama; pada batang lainnya berat bertambah seiring <i>x</i>, sehingga irisan yang lebih sedikit tetapi lebih berat di kanan menyeimbangkan irisan yang lebih banyak tetapi lebih ringan di kiri. Terhadap tumpuan, torsi kedua sisi sama besar.`,
    facts: () => { const sl = M.rodSlices('N'), g = M.G, L = sl.filter(q => q.x < Rd.xN).reduce((a, q) => a + (Rd.xN - q.x) * q.dm * g, 0), Rr = sl.filter(q => q.x >= Rd.xN).reduce((a, q) => a + (q.x - Rd.xN) * q.dm * g, 0);
      return [["seragam: tiap irisan", `${f(M.rodSlices('U')[0].dm, 3)} kg`], ["λ₀x/L: irisan pertama dan terakhir", `${f(sl[0].dm, 3)} kg, ${f(sl.at(-1).dm, 3)} kg`], ["x_cm, seragam / λ₀x/L", `${f(Rd.xU)} m / ${f(Rd.xN)} m`], ["torsi irisan kiri", `${f(L, 3)} N·m`], ["torsi irisan kanan", `${f(Rr, 3)} N·m`]]; } },
  plates: { text: `Masing-masing delapan pita, tiap pita digambar di pusat massanya sendiri dengan beratnya (${cm(W_PLATE)} per newton). Pita lebar di dekat alas atau diameter paling berat, itulah sebabnya titik setimbang lebih dekat ke sisi itu daripada ke ujung yang jauh.`,
    facts: () => { const t = M.plateStrips(Tr), c = M.plateStrips(Se); return [["segitiga: M = σbh/2", `${f(Tr.M)} kg`], ["segitiga: irisan terberat / teringan", `${f(t[0].dm, 3)} / ${f(t.at(-1).dm, 3)} kg`], ["setengah lingkaran: M = σπR²/2", `${f(Se.M)} kg`], ["setengah lingkaran: irisan terberat / teringan", `${f(c[0].dm, 3)} / ${f(c.at(-1).dm, 3)} kg`], ["8 persegi panjang: segitiga, setengah lingkaran", `${f(M.stripSum(M.triW, Tr.h, 8), 3)}, ${f(M.stripSum(M.semiW, Se.R, 8), 3)} m`], ["integralnya: h/3, 4R/3π", `${f(Tr.ucm, 3)}, ${f(Se.ucm, 3)} m`]]; } },
  parts: { text: `Setelah ditarik terpisah, tiap lengan menjadi massa titik di pusatnya sendiri (cakram kecil). Pusat massa L terletak pada garis di antara keduanya, lebih dekat ke lengan yang lebih berat, dan tetap di tempat saat keduanya dipisah. Setelah diangkat, sumbat menjadi massa negatif: pusat persegi, pusat sumbat, dan pusat massa pelat terletak pada satu garis, dengan titik setimbang di sisi yang jauh dari lubang.`,
    facts: () => [["lengan A", `${f(Ll.pA.m)} kg di ${xy(Ll.pA.c)} m`], ["lengan B", `${f(Ll.pB.m)} kg di ${xy(Ll.pB.c)} m`], ["bentuk L", `${f(Ll.M)} kg di ${xy(Ll.cm)} m`], ["persegi penuh − sumbat", `${f(Ho.mFull)} − ${f(Ho.mPlug)} = ${f(Ho.M)} kg`], ["x_cm, y_cm pelat berlubang", `${f(Ho.cm[0], 3)}, ${f(Ho.cm[1], 3)} m`]] },
};
