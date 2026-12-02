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
  x0: 0, x1: c.run, ...COLL_T, xlabel: "masa (s)", ylabel: "momentum (kg·m/s)", cursors: [key], label: "Momentum setiap troli dan jumlahnya melawan masa",
  series: [
    { pts: [[0, c.m1 * c.u1], [c.tc, c.m1 * c.u1], [c.tc, c.m1 * c.v1], [c.run, c.m1 * c.v1]], tag: [tags[0][0], tags[0][1], 'p₁'] },
    { pts: [[0, c.m2 * c.u2], [c.tc, c.m2 * c.u2], [c.tc, c.m2 * c.v2], [c.run, c.m2 * c.v2]], tag: [tags[1][0], tags[1][1], 'p₂'] },
    { cls: 'total', pts: [[0, c.m1 * c.u1 + c.m2 * c.u2], [c.run, c.m1 * c.u1 + c.m2 * c.u2]], tag: [c.run - 0.03, c.m1 * c.u1 + c.m2 * c.u2, "P, jumlah", 1] },
  ] });
const collTable = c => { const K0 = M.ke(c.m1, c.u1) + M.ke(c.m2, c.u2), K1 = M.ke(c.m1, c.v1) + M.ke(c.m2, c.v2); return `
  <table class="data">
    <tr><th>kg·m/s, J</th><th><i>p</i>₁</th><th><i>p</i>₂</th><th><i>P</i> jumlah</th><th><i>KE</i></th></tr>
    <tr><td>sebelum</td><td>${f(c.m1 * c.u1, 1)}</td><td>${f(c.m2 * c.u2, 1)}</td><td>${f(c.m1 * c.u1 + c.m2 * c.u2, 1)}</td><td>${f(K0)}</td></tr>
    <tr><td>selepas</td><td>${f(c.m1 * c.v1, 1)}</td><td>${f(c.m2 * c.v2, 1)}</td><td>${f(c.m1 * c.v1 + c.m2 * c.v2, 1)}</td><td>${f(K1)}</td></tr>
  </table>`; };

const Wl = M.WALL, Eg = M.EGG, S = M.STICK, B = M.BOUNCE, X = M.BURST, Pd = M.PEND, C = M.CRASH, Sh = M.SHELL;
const deg = r => (r * 180 / Math.PI).toFixed(1);
// a real bullet: 10 g into 2.0 kg, swinging to the same angle
export const BULLET = ((0.01 + 2.0) / 0.01) * Math.sqrt(2 * M.G * Pd.L * (1 - Math.cos(Pd.theta)));

// tip-to-tail sketch of the crash momenta, to scale
const vecSketch = (() => {
  const s = 0.0016, ox = 190, oy = 128, ax = ox + C.px * s, ay = oy - C.py * s;
  const head = (x1, y1, x2, y2, cls) => { const a = Math.atan2(y2 - y1, x2 - x1), L = 9; return `<line class="${cls}" x1="${x1}" y1="${y1}" x2="${x2 - 6 * Math.cos(a)}" y2="${y2 - 6 * Math.sin(a)}"/><path class="${cls}h" d="M${x2},${y2}L${x2 - L * Math.cos(a - 0.4)},${y2 - L * Math.sin(a - 0.4)}L${x2 - L * Math.cos(a + 0.4)},${y2 - L * Math.sin(a + 0.4)}Z"/>`; };
  return `<svg class="chart" viewBox="0 0 ${W} ${H}" role="img" aria-label="Vektor momentum ditambah hujung ke pangkal">
    ${head(ox, oy, ax, oy, 'vk')}${head(ax, oy, ax, ay, 'vk')}${head(ox, oy, ax, ay, 'vb')}
    <text class="lab" x="${ox - 4}" y="${oy + 6}" text-anchor="end">p_kereta ${k(C.px)}</text>
    <text class="lab" x="${ax + 8}" y="${(oy + ay) / 2}">p_lori ${k(C.py)}</text>
    <text class="lab blue" x="${(ox + ax) / 2 - 8}" y="${(oy + ay) / 2 - 6}" text-anchor="end">P ${k(C.P)}</text>
    <text class="ax" x="${W - 14}" y="20" text-anchor="end">kg·m/s · timur → utara ↑</text>
  </svg>`;
})();

const shellChart = chart({
  x0: 0, x1: 14, y0: 0, y1: 5, xlabel: "x (m)", ylabel: "ketinggian (m)", cursors: ['shell'], label: "Lintasan peluru, kedua-dua bahagiannya dan pusat jisim",
  series: [
    { cls: 'trend', pts: samples(0, Sh.run, 40, t => 0).map(([t]) => M.shell(t).cm), tag: [Sh.R * 0.62, Sh.H * 0.55, "pusat jisim"] },
    { pts: samples(0, Sh.ta, 20, t => 0).map(([t]) => M.shell(t).cm) },
    { pts: samples(Sh.ta, Sh.run, 20, t => 0).map(([t]) => M.shell(t).a), tag: [Sh.R / 2 - 0.15, 0.9, "separuh belakang", 1] },
    { pts: samples(Sh.ta, Sh.run, 20, t => 0).map(([t]) => M.shell(t).b), tag: [10.3, 3.0, "separuh depan"] },
  ],
  marks: [[Sh.R / 2, 0, 'R/2'], [Sh.R, 0, 'R'], [1.5 * Sh.R, 0, '3R/2']],
});


// continuous bodies: λ(x) with the moment x·λ(x) shaded; strip sums converging
const Rd = M.ROD, Tr = M.TRI, Se = M.SEMI, Ll = M.ELL, Ho = M.HOLE;
const rodChart = chart({
  x0: 0, x1: Rd.L, y0: 0, y1: 3, xlabel: "x sepanjang rod (m)", ylabel: "λ (kg/m) dan x·λ (kg)", cursors: ['rodL', 'rodM'], label: "Ketumpatan linear dan momennya sepanjang rod; titik imbangan ditandakan",
  series: [
    { fill: true, pts: samples(0, Rd.L, 40, x => x * M.lam('N', x)), tag: [0.95, 1.25, "x·λ: luas = ∫x dm", 1] },
    { pts: samples(0, Rd.L, 2, x => M.lam('N', x)), tag: [1.97, 1.02, "λ: luas = M", 1] },
    { cls: 'trend', pts: [[Rd.xN, 0], [Rd.xN, 3]] },
  ],
  marks: [[Rd.xN, 2.92, "x_cm = 2L/3"]] });
const NS = Array.from({ length: 12 }, (_, i) => i + 1);
const stripChart = chart({
  x0: 1, x1: 12, y0: 0.95, y1: 1.55, xlabel: "bilangan jalur n", ylabel: "hasil tambah jalur ÷ nilai tepat", label: "Anggaran pusat jisim melalui hasil tambah jalur menghampiri kamiran apabila n bertambah",
  series: [
    { pts: NS.map(n => [n, M.stripSum(M.triW, Tr.h, n) / Tr.ucm]), tag: [11.8, 1.44, "atas: segi tiga", 1] },
    { pts: NS.map(n => [n, M.stripSum(M.semiW, Se.R, n) / Se.ucm]), tag: [11.8, 1.36, "bawah: separuh bulatan", 1] },
    { cls: 'trend', pts: [[1, 1], [12, 1]], tag: [11.8, 1.0, "kamiran", 1] },
  ],
  });
const xy = c => `(${f(c[0])}, ${f(c[1])})`;

export const PAGES = [
  {
    kicker: "Bab 5", title: "Momentum", sub: "betapa sukarnya untuk dihentikan",
    body: `
      <p class="lede"><b>Momentum</b> mengukur betapa sukarnya menghentikan objek yang bergerak: jisimnya didarab halajunya, satu vektor dalam kg·m/s.</p>
      <div class="eq">${tex(String.raw`p = mv`)}</div>
      <p>Bola yang ringan dan laju serta troli yang berat dan perlahan boleh mempunyai momentum yang sama:</p>
      <table class="data">
        <tr><th></th><th>jisim</th><th>halaju</th><th>momentum</th><th>KE</th></tr>
        <tr><td>bola</td><td>${f(M.BALL.m, 1)} kg</td><td>${f(M.BALL.v, 1)} m/s</td><td>${f(M.p(M.BALL.m, M.BALL.v), 1)} kg·m/s</td><td>${f(M.ke(M.BALL.m, M.BALL.v), 1)} J</td></tr>
        <tr><td>troli</td><td>${f(M.CART.m, 1)} kg</td><td>${f(M.CART.v, 1)} m/s</td><td>${f(M.p(M.CART.m, M.CART.v), 1)} kg·m/s</td><td>${f(M.ke(M.CART.m, M.CART.v), 1)} J</td></tr>
      </table>
      <p>Tetapi tenaga kinetiknya tidak sama: ${tex.inline(String.raw`K = \frac{p^2}{2m}`)}, jadi yang lebih ringan membawa lebih banyak. Perubahan momentum ialah Δ<i>p</i> = <i>m</i>Δ<i>v</i>.</p>
      <div class="charts">${chart({ x0: 0, x1: 5, y0: 0, y1: 4, xlabel: "halaju (m/s)", ylabel: "momentum (kg·m/s)", label: "Momentum melawan halaju untuk 0.5 kg dan 2 kg",
        series: [{ pts: [[0, 0], [2, 4]], tag: [1.75, 3.0, "2.0 kg", 1] }, { pts: [[0, 0], [5, 2.5]], tag: [4.1, 2.05, "0.5 kg"] }, { cls: 'trend', pts: [[0, 2], [5, 2]] }],
        marks: [[M.CART.v, 2, 'cart'], [M.BALL.v, 2, 'ball']] })}</div>
      <p class="hintline">Anak panah momentum: ${cm(P_SCALE)} setiap kg·m/s. Klik untuk menambah halaju.</p>`,
    cam: { target: [STATIONS.mom + 0.3, 0.4, 0], az: -14, el: 16, dist: 16 }, lit: 'mom', scene: 'mom', look: {},
    fig: "p sama, m dan v berbeza",
  },
  {
    kicker: '5.1', title: "Impuls", sub: "daya sepanjang suatu masa",
    body: `
      <p class="lede">Tolak sesuatu objek seketika dan momentumnya berubah. Tolakan didarab masa ialah <b>impuls</b>.</p>
      <div class="eq">${tex(String.raw`J = F\Delta t = \Delta p`)}</div>
      <p>Bola ${f(Wl.m, 1)} kg tiba pada +${f(Wl.v, 1)} m/s dan pergi pada −${f(Wl.v, 1)} m/s: Δ<i>p</i> = −${f(Wl.J, 1)} kg·m/s, dua kali momentumnya, kerana ia mesti berhenti <i>dan</i> kembali.</p>
      <p>Tolakan dinding naik dan turun selama ${f(Wl.tau, 2)} s, memuncak pada ${f(Wl.Fpk, 0)} N. <b>Luas di bawah graf daya–masa</b> ialah impuls, ${f(Wl.J, 1)} N·s: sama dengan daya tetap ${f(Wl.Favg, 0)} N selama ${f(Wl.tau, 2)} s. Ia menghala ke arah daya, menjauhi dinding.</p>
      <div class="charts">${chart({ x0: 0.15, x1: 0.35, y0: 0, y1: 50, xlabel: "masa (s)", ylabel: "tolakan dinding (N)", cursors: ['wall'], label: "Daya pada bola melawan masa; kawasan berlorek ialah impuls",
        series: [{ fill: true, pts: samples(0.15, 0.35, 80, t => -M.wall(t).F), tag: [0.287, 30, `luas = ${f(Wl.J, 1)} N·s`] }] })}</div>
      <p>AP Physics C: bagi daya yang berubah, impuls ialah kamiran ${tex.inline(String.raw`J = \int F\,dt`)}. Untuk denyut ini:</p>
      <div class="eq">${tex(String.raw`\int_0^\tau F_\text{pk}\sin\left(\frac{\pi t}{\tau}\right) dt = \frac{2F_\text{pk}\tau}{\pi} = ${f(Wl.J, 1)}\ \text{N}\cdot\text{s}`)}</div>
      <p class="hintline">Laju ${M.SLOW_HIT}×. Daya ${cm(F_WALL)} setiap newton. Klik untuk melihat Δp.</p>`,
    cam: { target: [STATIONS.wall - 0.55, 0.6, 0], az: -14, el: 12, dist: 7.2 }, lit: 'wall', scene: 'wall', look: {},
    fig: "Tolakan dinding membalikkan arah bola",
  },
  {
    kicker: '5.2', title: "Daya lebih kecil", sub: "Δp yang sama, dalam masa yang lebih lama",
    body: `
      <p class="lede">Dua biji telur jatuh ${f(Eg.h * 100, 0)} cm dan mendarat pada ${f(Eg.v0, 1)} m/s. Setiap satu mesti kehilangan ${f(Eg.J, 2)} kg·m/s, jadi setiap satu memerlukan impuls yang sama.</p>
      <p>Bantal mengalah dan mengambil masa ${f(Eg.tauSoft, 2)} s; lantai mengambil ${f(Eg.tauHard, 2)} s. <i>F</i>Δ<i>t</i> tetap, jadi masa enam kali lebih singkat bermakna daya enam kali lebih besar:</p>
      <table class="data">
        <tr><th></th><th>masa berhenti</th><th>daya bersih purata</th><th>puncak</th></tr>
        <tr><td>bantal</td><td>${f(Eg.tauSoft, 2)} s</td><td>${f(Eg.J / Eg.tauSoft)} N</td><td>${f(Math.PI * Eg.J / (2 * Eg.tauSoft))} N</td></tr>
        <tr><td>lantai</td><td>${f(Eg.tauHard, 2)} s</td><td>${f(Eg.J / Eg.tauHard)} N</td><td>${f(Math.PI * Eg.J / (2 * Eg.tauHard))} N</td></tr>
      </table>
      <div class="charts">${chart({ x0: 0, x1: 0.2, y0: 0, y1: 8, xlabel: "masa selepas mendarat (s)", ylabel: "daya bersih (N)", cursors: ['eggS', 'eggH'], label: "Dua denyut daya dengan luas yang sama",
        series: [{ fill: true, pts: samples(0, Eg.tauSoft, 60, t => M.pulse(t, Eg.J, Eg.tauSoft, Eg.m).F).concat([[0.2, 0]]), tag: [0.075, 1.4, 'pillow'] },
                 { fill: true, pts: samples(0, Eg.tauHard, 30, t => M.pulse(t, Eg.J, Eg.tauHard, Eg.m).F).concat([[0.2, 0]]), tag: [0.034, 5.2, "lantai: luas sama"] }] })}</div>
      <p>Beg udara, zon remuk dan lutut yang dibengkokkan tidak boleh mengubah Δ<i>p</i>; ia memanjangkan Δ<i>t</i>.</p>
      <p class="hintline">Dilukis ${EGG_ZOOM}× saiz sebenar pada laju ${M.SLOW_HIT}×. Merah: daya bersih, ${cm(F_EGG * EGG_ZOOM)} setiap newton. Klik untuk membandingkan.</p>`,
    cam: { target: [STATIONS.eggs, 1.05, 0], az: -10, el: 10, dist: 10.5 }, lit: 'eggs', scene: 'eggs', look: {},
    fig: "Δp sama, dipanjangkan dalam masa",
  },
  {
    kicker: '5.3', title: "Keabadian", sub: "troli yang melekat",
    body: `
      <p class="lede">Anggap kedua-dua troli sebagai satu <b>sistem tertutup</b>, tanpa daya luar bersih. Jumlah momentumnya tidak boleh berubah.</p>
      <p>Troli memberi impuls yang sama dan bertentangan antara satu sama lain: apa yang hilang pada satu, diperoleh oleh yang lain.</p>
      <div class="eq">${tex(String.raw`m_1v_1 + m_2v_2 = (m_1 + m_2)v'`)}</div>
      <p>${f(S.m1, 1)} kg pada ${f(S.u1, 1)} m/s bertemu ${f(S.m2, 1)} kg pada ${f(S.u2, 1)} m/s. Keduanya melekat pada ${tex.inline(String.raw`v' = \frac{${f(S.m1 * S.u1 + S.m2 * S.u2, 1)}}{${f(S.m1 + S.m2, 1)}} = ${f(S.v1, 1)}\ \text{m/s}`)}. <b>Tak kenyal sempurna</b>: KE hilang sebagai haba, bunyi dan kemek.</p>
      ${collTable(S)}
      <div class="charts">${momChart(S, 'stick', [[0.05, 6.1], [0.05, -1.5]])}</div>
      <p class="hintline">Biru: jumlah <i>P</i>. Cakera: pusat jisim. Klik untuk membandingkan.</p>`,
    cam: { target: [STATIONS.stick - 0.4, 0.6, 0], az: -12, el: 14, dist: 17 }, lit: 'stick', scene: 'stick', look: {},
    fig: "Δp = 0, ΔKE < 0",
  },
  {
    kicker: '5.4', title: "Perlanggaran kenyal", sub: "troli yang melantun",
    body: `
      <p class="lede">Jika troli melantun berpisah dan tiada tenaga hilang, perlanggaran itu <b>kenyal</b>: momentum <i>dan</i> tenaga kinetik adalah kekal.</p>
      <p>${f(B.m1, 1)} kg pada ${f(B.u1, 1)} m/s melanggar ${f(B.m2, 1)} kg yang pegun. Dua anu, dua persamaan:</p>
      <table class="data eqs">
        <tr><td>${tex.inline(String.raw`m_1v_1 + m_2v_2 = m_1v_1' + m_2v_2'`)}</td><td>${tex.inline(String.raw`\Delta p = 0`)}</td></tr>
        <tr><td>${tex.inline(String.raw`\tfrac12 m_1v_1^2 + \tfrac12 m_2v_2^2 = \tfrac12 m_1v_1'^2 + \tfrac12 m_2v_2'^2`)}</td><td>${tex.inline(String.raw`\Delta KE = 0`)}</td></tr>
      </table>
      <p>Jadi <i>v</i>₁′ = ${f(B.v1, 1)} m/s dan <i>v</i>₂′ = ${f(B.v2, 1)} m/s. Impuls ${f(B.m2 * B.v2, 1)} N·s yang sama dan bertentangan: jisim yang lebih kecil mendapat Δ<i>v</i> yang lebih besar.</p>
      ${collTable(B)}
      <div class="charts">${momChart(B, 'bounce', [[0.05, 4.1], [0.05, -1.0]])}</div>`,
    cam: { target: [STATIONS.bounce - 0.5, 0.6, 0], az: -12, el: 14, dist: 17 }, lit: 'bounce', scene: 'bounce', look: {},
    fig: "Δp = 0, ΔKE = 0",
  },
  {
    kicker: '5.5', title: "Letupan", sub: "ditolak berpisah dari keadaan rehat",
    body: `      <p class="lede">Dua troli diletakkan bersama dalam keadaan pegun; sebuah spring di antara keduanya dilepaskan. Jumlah momentum asalnya sifar, jadi ia kekal sifar.</p>
      <div class="eq">${tex(String.raw`(m_1 + m_2)v = m_1v_1' + m_2v_2'`)}</div>
      <p>Dengan <i>v</i> = 0, kedua-dua momentum adalah sama besar dan bertentangan arah, jadi troli ${f(X.m1, 1)} kg bergerak tiga kali lebih laju daripada troli ${f(X.m2, 1)} kg. ${f(X.Q, 1)} J daripada spring menjadi tenaga kinetik: KE <i>bertambah</i>.</p>
      ${collTable(X)}
      <table class="data">
        <tr><th>perlanggaran</th><th>Δ<i>p</i></th><th>Δ<i>KE</i></th><th>petunjuk</th></tr>
        <tr><td>tak kenyal</td><td>0</td><td>&lt; 0</td><td>KE hilang; paling banyak jika melekat</td></tr>
        <tr><td>kenyal</td><td>0</td><td>0</td><td>melantun, tiada yang hilang</td></tr>
        <tr><td>letupan</td><td>0</td><td>&gt; 0</td><td>bermula bersama, terpelanting berpisah</td></tr>
      </table>
      <p class="hintline">Pusat jisim kekal di tempatnya. Klik untuk melihat sebelum dan selepas.</p>`,
    cam: { target: [STATIONS.burst - 0.8, 0.6, 0], az: -12, el: 14, dist: 17 }, lit: 'burst', scene: 'burst', look: {},
    fig: "Δp = 0, ΔKE > 0",
  },
  {
    kicker: '5.6', title: "Bandul balistik", sub: "momentum, kemudian tenaga",
    body: `      <p class="lede">Seketul tanah liat ${f(Pd.m, 1)} kg pada ${f(Pd.u, 0)} m/s melekat dalam sebuah bongkah ${f(Pd.M, 1)} kg pada tali ${f(Pd.L, 1)} m, dan bongkah itu berayun ke atas. Dua langkah, dua hukum:</p>
      <table class="data">
        <tr><th>langkah</th><th>hukum</th><th>di sini</th></tr>
        <tr><td>hentaman</td><td>${tex.inline(String.raw`\Delta p = 0`)}: ${tex.inline(String.raw`mv = (m+M)v'`)}</td><td><i>v</i>′ = ${f(Pd.v)} m/s</td></tr>
        <tr><td>ayunan</td><td>${tex.inline(String.raw`\Delta E = 0`)}: ${tex.inline(String.raw`\tfrac12 v'^2 = g\Delta y`)}</td><td>Δ<i>y</i> = ${f(Pd.dy * 100, 1)} cm</td></tr>
      </table>
      <p>Tenaga tidak abadi merentasi hentaman (${f(M.ke(Pd.m, Pd.u), 1)} J → ${f(M.ke(Pd.m + Pd.M, Pd.v))} J), dan momentum tidak abadi merentasi ayunan (tali dan graviti ialah daya luar). Dengan Δ<i>y</i> = <i>L</i>(1 − cos θ), θ = ${deg(Pd.theta)}°:</p>
      <div class="eq">${tex(String.raw`v = \frac{m + M}{m}\sqrt{2gL(1 - \cos\theta)}`)}</div>
      <div class="charts">${chart({ x0: 0, x1: 2.4, y0: 0, y1: 2, xlabel: "masa selepas hentaman (s)", ylabel: "tenaga (J)", cursors: ['pendK', 'pendU'], label: "Tenaga kinetik dan tenaga keupayaan semasa ayunan",
        series: [{ pts: samples(0, Pd.T, 60, t => M.pend(Pd.lead + t).K), tag: [0.1, 1.15, 'KE'] }, { pts: samples(0, Pd.T, 60, t => M.pend(Pd.lead + t).U), tag: [Pd.T / 4 - 0.12, 1.15, "Ug"] }, { cls: 'trend', pts: [[0, M.ke(Pd.m + Pd.M, Pd.v)], [2.4, M.ke(Pd.m + Pd.M, Pd.v)]], tag: [2.36, 1.72, 'total', 1] }] })}</div>
      <p class="hintline">Klik untuk menandakan Δy, L dan θ, serta cara lain mencari v′.</p>`,
    cam: { target: [STATIONS.pend + 0.2, 1.25, 0], az: -10, el: 8, dist: 7.4 }, lit: 'pend', scene: 'pend', look: {},
    fig: "Hentaman Δp = 0, ayunan ΔE = 0",
  },
  {
    kicker: '5.7', title: "Dua dimensi", sub: "satu perlanggaran di persimpangan jalan",
    body: `      <p class="lede">Sebuah kereta ${k(C.m1)} kg bergerak ke timur pada ${f(C.v1, 0)} m/s dan sebuah lori ${k(C.m2)} kg bergerak ke utara pada ${f(C.v2, 0)} m/s berlanggar dan terkunci bersama. Momentum abadi dalam setiap arah secara berasingan.</p>
      <table class="data">
        <tr><th>timur (<i>x</i>)</th><th>utara (<i>y</i>)</th></tr>
        <tr><td>${tex.inline(String.raw`m_1v_1 = (m_1+m_2)v'_x`)}</td><td>${tex.inline(String.raw`m_2v_2 = (m_1+m_2)v'_y`)}</td></tr>
        <tr><td>${k(C.px)} = ${k(C.m1 + C.m2)} <i>v</i>′<sub>x</sub></td><td>${k(C.py)} = ${k(C.m1 + C.m2)} <i>v</i>′<sub>y</sub></td></tr>
        <tr><td><i>v</i>′<sub>x</sub> = ${f(C.vx)} m/s</td><td><i>v</i>′<sub>y</sub> = ${f(C.vy)} m/s</td></tr>
      </table>
      <p>Tambah momentum hujung ke pangkal: ${tex.inline(String.raw`P = \sqrt{p_x^2 + p_y^2}`)} = ${k(C.P)} kg·m/s, jadi ${tex.inline(String.raw`v' = \frac{P}{m_1 + m_2} = ${f(C.v)}\ \text{m/s}`)}, ${C.angle.toFixed(1)}° utara dari timur. Jangan sekali-kali menambah laju.</p>
      <div class="charts">${vecSketch}</div>
      <p class="hintline">Anak panah di sini: ${cm(CRASH_SCALE)} bagi setiap 1000 kg·m/s. Klik untuk menambahnya hujung ke pangkal.</p>`,
    cam: { target: [STATIONS.crash + 0.5, 0, -1.5], az: -10, el: 50, dist: 58 }, lit: 'crash', scene: 'crash', look: {},
    fig: "p_kereta + p_lori = P",
  },
  {
    kicker: '5.8', title: "Pusat jisim", sub: "terus terbang seolah-olah tiada apa-apa berlaku",
    body: `      <p class="lede"><b>Pusat jisim</b> ialah kedudukan purata berpemberat jisim bagi suatu sistem. Tolakan dalaman tidak boleh mengubah gerakannya: pada halaman troli, ia meluncur lurus melalui setiap perlanggaran.</p>
      <div class="eq">${tex(String.raw`x_\text{cm} = \frac{m_1x_1 + m_2x_2}{m_1 + m_2}`)}</div>
      <p>Sebutir peluru ${f(Sh.m, 1)} kg ditembak pada ${f(Sh.v0, 0)} m/s, ${Sh.deg}° ke atas, dan meletup menjadi dua bahagian sama di puncak. Bahagian belakang tertinggal pegun dan jatuh ke ${tex.inline(String.raw`\frac{R}{2}`)}. Bahagian depan mengambil semua momentum, ${tex.inline(String.raw`v_2' = \frac{m_1 + m_2}{m_2}\,v_x = ${f(Sh.v2, 1)}\ \text{m/s}`)}, dan mendarat di ${tex.inline(String.raw`\frac{3R}{2}`)}. Pusat jisim mendarat pada <i>R</i> = ${f(Sh.R)} m, seolah-olah ia tidak pernah meletup.</p>
      <div class="charts">${shellChart}</div>
      <p>Petua: kedua-dua kepingan sentiasa menerima impuls yang sama besar dan bertentangan arah, jadi yang lebih ringan mendapat Δ<i>v</i> yang lebih besar.</p>`,
    cam: { target: [STATIONS.shell + 0.2, 2.4, 0], az: -6, el: 8, dist: 44 }, lit: 'shell', scene: 'shell', look: {},
    fig: "Pusat jisim mendarat di R",
  },
  {
    kicker: "5.9 · AP Physics C", title: "Jasad pepejal", sub: "pusat jisim melalui pengamiran",
    body: `      <p class="lede">Hiriskan rod pepejal kepada kepingan ${tex.inline(String.raw`dm = \lambda\,dx`)} (λ: jisim per meter), berikan pemberat mengikut kedudukannya, dan kamirkan.</p>
      <div class="eq">${tex(String.raw`x_\text{cm} = \frac{1}{M}\int x\,dm`)}</div>
      <table class="data">
        <tr><th>rod ${f(Rd.L, 1)} m</th><th>${tex.inline(String.raw`M = \int\lambda\,dx`)}</th><th><i>x</i><sub>cm</sub></th></tr>
        <tr><td>λ = ${f(Rd.lamU, 1)} kg/m</td><td>${tex.inline(String.raw`\lambda L = ${f(Rd.MU, 1)}\ \text{kg}`)}</td><td>${tex.inline(String.raw`\frac{L}{2} = ${f(Rd.xU)}\ \text{m}`)}</td></tr>
        <tr><td>${tex.inline(String.raw`\lambda = \frac{\lambda_0 x}{L}`)}, λ₀ = ${f(Rd.lam0, 1)}</td><td>${tex.inline(String.raw`\frac{\lambda_0 L}{2} = ${f(Rd.MN, 1)}\ \text{kg}`)}</td><td>${tex.inline(String.raw`\frac{2L}{3} = ${f(Rd.xN)}\ \text{m}`)}</td></tr>
      </table>
      <div class="eq">${tex(String.raw`\int x\,dm = \int_0^L \frac{\lambda_0 x^2}{L}\,dx = \frac{\lambda_0 L^2}{3}`)}</div>
      <p>Bahagikan dengan ${tex.inline(String.raw`M = \frac{\lambda_0 L}{2}`)}: ${tex.inline(String.raw`\frac{2L}{3}`)}, melepasi bahagian tengah. Setiap rod berehat pada bilah pisau di <i>x</i><sub>cm</sub>nya, tempat tork bersih ${tex.inline(String.raw`\int (x - x_\text{cm})\,g\,dm = 0`)}.</p>
      <div class="charts">${rodChart}</div>
      <p class="hintline">Lebih gelap = lebih tumpat. Klik untuk menghiris (${cm(W_SCALE)} per N).</p>`,
    cam: { target: [STATIONS.rods + 0.1, 0.4, 0], az: -14, el: 22, dist: 9.4 }, lit: 'rods', scene: 'rods', look: {},
    fig: "Seimbang pada x_cm",
  },
  {
    kicker: "5.10 · AP Physics C", title: "Plat", sub: "jalur demi jalur",
    body: `      <p class="lede">Potong sekeping plat (σ = ${f(M.SIGMA, 1)} kg/m²) menjadi jalur selari dengan satu tepi. Satu jalur pada jarak <i>u</i> dari tepi, selebar <i>w</i>(<i>u</i>), mempunyai ${tex.inline(String.raw`dm = \sigma w\,du`)}.</p>
      <div class="eq">${tex(String.raw`u_\text{cm} = \frac{1}{M}\int u\,\sigma w(u)\,du`)}</div>
      <table class="data">
        <tr><th>plat</th><th><i>w</i>(<i>u</i>)</th><th><i>u</i><sub>cm</sub></th></tr>
        <tr><td>segi tiga, <i>h</i> = ${f(Tr.h, 1)} m</td><td>${tex.inline(String.raw`b\left(1 - \frac{u}{h}\right)`)}</td><td>${tex.inline(String.raw`\frac{h}{3} = ${f(Tr.ucm)}\ \text{m}`)}</td></tr>
        <tr><td>separuh bulatan, <i>R</i> = ${f(Se.R, 1)} m</td><td>${tex.inline(String.raw`2\sqrt{R^2 - u^2}`)}</td><td>${tex.inline(String.raw`\frac{4R}{3\pi} = ${f(Se.ucm)}\ \text{m}`)}</td></tr>
      </table>
      <div class="eq">${tex(String.raw`\int_0^R 2u\sqrt{R^2 - u^2}\,du = \frac{2R^3}{3}`)}</div>
      <p>÷ luas ${tex.inline(String.raw`\frac{\pi R^2}{2} = \frac{4R}{3\pi}`)}. Segi tiga ialah rod halaman lepas yang dipusingkan ke sisi: dari puncak, jalurnya melebar seperti ${tex.inline(String.raw`\frac{\lambda_0 x}{L}`)}. Hasil tambah jalur semakin menghampiri:</p>
      <div class="charts">${stripChart}</div>
      <p class="hintline">Pin pada pusat jisim. Klik untuk mengasingkan jalur (${cm(W_PLATE)} per N).</p>`,
    cam: { target: [STATIONS.plates + 0.05, 0.3, 0], az: -10, el: 22, dist: 10.6 }, lit: 'plates', scene: 'plates', look: {},
    fig: "u_cm = (1/M)∫u dm",
  },
  {
    kicker: "5.11 · AP Physics C", title: "Bahagian dan lubang", sub: "tambah bahagian, tolak ruang kosong",
    body: `      <p class="lede">Bagi jasad yang terdiri daripada kepingan ringkas, letakkan jisim setiap kepingan pada pusat jisimnya sendiri dan tambah. Lubang ialah kepingan berjisim negatif.</p>
      <div class="eq">${tex(String.raw`x_\text{cm} = \frac{m_A x_A + m_B x_B}{m_A + m_B}`)}</div>
      <table class="data">
        <tr><th>L, dari bucu dalamnya</th><th>jisim</th><th>(<i>x</i>, <i>y</i>), m</th></tr>
        <tr><td>lengan A, ${f(Ll.A.a1 - Ll.A.a0, 1)} × ${f(Ll.A.b1 - Ll.A.b0, 1)} m</td><td>${f(Ll.pA.m)} kg</td><td>${xy(Ll.pA.c)}</td></tr>
        <tr><td>lengan B, ${f(Ll.B.a1 - Ll.B.a0, 1)} × ${f(Ll.B.b1 - Ll.B.b0, 1)} m</td><td>${f(Ll.pB.m)} kg</td><td>${xy(Ll.pB.c)}</td></tr>
        <tr><td>L itu</td><td>${f(Ll.M)} kg</td><td>${xy(Ll.cm)}</td></tr>
      </table>
      <p>Titik itu berada di dalam ruang kosong, bukan pada L. Seperti cincin atau bumerang, ia tidak dapat diseimbangkan pada pin, tetapi jika digantung dengan tali, ia berputar sehingga pusat jisimnya betul-betul di bawah simpulan.</p>
      <div class="eq">${tex(String.raw`x_\text{cm} = \frac{m_\text{full}x_\text{full} - m_\text{plug}x_\text{plug}}{M}`)}</div>
      <p>Sebuah segi empat sama ${f(Ho.s, 1)} m (${f(Ho.mFull)} kg) kehilangan palam berjejari ${f(Ho.r, 1)} m (${f(Ho.mPlug)} kg) pada ${xy(Ho.c)}: ${tex.inline(String.raw`x_\text{cm} = y_\text{cm} = -\frac{${f(Ho.mPlug)}\times ${f(Ho.c[0])}}{${f(Ho.M)}} = ${f(Ho.cm[0], 3)}\ \text{m}`)}, ${f(Math.hypot(...Ho.cm) * 100, 1)} cm dari pusat, menjauhi lubang.</p>
      <p class="hintline">Klik untuk menarik L berpisah dan mengangkat palam keluar.</p>`,
    cam: { target: [STATIONS.parts + 0.05, 1.22, 0], az: -12, el: 14, dist: 10.2 }, lit: 'parts', scene: 'parts', look: {},
    fig: "Di luar bahan",
  },
];

// ---------- click a scene: what it breaks into ----------
const collFacts = c => s => { const r = M.track(c, s[c === S ? 'stick' : c === B ? 'bounce' : 'burst'].t); return [
  ['p₁', `${f(r.p1)} kg·m/s`], ['p₂', `${f(r.p2)} kg·m/s`], ["jumlah P", `${f(r.P)} kg·m/s`], ["tenaga kinetik", `${f(r.K)} J`], ["halaju pusat jisim", `${f(r.P / (c.m1 + c.m2))} m/s`]]; };
export const PLATES = {
  mom: { text: `Anak panah kelabu ialah halaju: halaju bola empat kali lebih panjang. Anak panah momentum hitam sama panjang, kerana troli berjisim empat kali ganda. Momentum ialah jisim dan halaju bersama.`,
    facts: () => [["bola: 0.5 kg × 4.0 m/s", `${f(M.p(M.BALL.m, M.BALL.v))} kg·m/s`], ["troli: 2.0 kg × 1.0 m/s", `${f(M.p(M.CART.m, M.CART.v))} kg·m/s`], ["KE bola = p²/2m", `${f(M.ke(M.BALL.m, M.BALL.v))} J`], ["KE troli = p²/2m", `${f(M.ke(M.CART.m, M.CART.v))} J`]] },
  wall: { text: `Momentum sebelum (kanan) dan selepas (kiri). Perubahan Δp = p<sub>selepas</sub> − p<sub>sebelum</sub> dua kali lebih panjang daripada kedua-duanya dan menghala menjauhi dinding, arah yang sama dengan tolakan dinding. Perubahan itu ialah impuls.`,
    facts: s => { const w = M.wall(s.wall.t); return [["p sebelum", `+${f(Wl.m * Wl.v)} kg·m/s`], ["p selepas", `−${f(Wl.m * Wl.v)} kg·m/s`], ["Δp = J", `−${f(Wl.J)} N·s`], ["masa sentuhan", `${f(Wl.tau)} s`], ["daya sekarang", `${f(Math.abs(w.F), 1)} N`]]; } },
  eggs: { text: `Anak panah kelabu ialah kedua-dua impuls: serupa, kerana kedua-dua telur kehilangan momentum yang sama. Yang berbeza ialah berapa lama ia berlaku, dan oleh itu sekuat mana tolakan itu.`,
    facts: () => [["impuls, setiap satu", `${f(Eg.J, 3)} N·s`], ["bantal: J / Δt", `${f(Eg.J / Eg.tauSoft)} N selama ${f(Eg.tauSoft)} s`], ["lantai: J / Δt", `${f(Eg.J / Eg.tauHard)} N selama ${f(Eg.tauHard)} s`], ["nisbah daya", `${f(Eg.tauSoft / Eg.tauHard, 1)}×`]] },
  stick: { text: `Di atas, momentum sebelum dan selepas, disusun hujung ke pangkal. Setiap baris menjumlahkan jumlah biru yang sama. Momentum troli 2 malah bertukar tanda; jumlahnya langsung tidak berubah.`, facts: collFacts(S) },
  bounce: { text: `Sebelum: semua momentum ada pada troli 1. Selepas: momentum troli 1 negatif dan momentum troli 2 lebih besar daripada jumlah. Hujung ke pangkal, kedua-dua baris tetap menjumlahkan anak panah biru yang sama.`, facts: collFacts(B) },
  burst: { text: `Sebelum: tiada apa-apa. Selepas: dua anak panah sama besar dan bertentangan arah yang berjumlah sifar. Jumlah momentum ialah sifar sepanjang masa, jadi pusat jisim tidak pernah bergerak.`, facts: collFacts(X) },
  pend: { text: `Garis putus-putus menandakan dasar dan puncak ayunan, berjarak Δy. Daripada segi tiga, cos θ = (L − Δy)/L, jadi Δy = L(1 − cos θ). Cara lain mencari v′ selepas hentaman: bongkah menggelongsor hingga berhenti di lantai kasar, v′ = √(2μ<sub>k</sub>gΔx); ia memampat spring, v′ = √(kΔx²/(m+M)); ia terpelanting dari meja, v′ = Δx/√(2Δy/g).`,
    facts: s => { const q = M.pend(s.pend.t); return [["v′ selepas pukulan", `${f(Pd.v)} m/s`], ["Δy = v′²/2g", `${f(Pd.dy * 100, 1)} cm`], ["θ maks", `${deg(Pd.theta)}°`], ["sudut sekarang", `${deg(q.th)}°`], ["KE + Ug sekarang", `${f(q.K + q.U)} J`], ["peluru 10 g masuk ke dalam 2.0 kg, θ sama", `${f(BULLET, 0)} m/s`]]; } },
  crash: { text: `Momentum kereta menghala ke timur, momentum lori ke utara. Apabila disusun hujung ke pangkal, keduanya membentuk segi tiga tepat; hipotenus biru ialah jumlahnya, yang dibawa oleh bangkai kenderaan itu pada ${C.angle.toFixed(1)}° utara dari timur.`,
    facts: () => [["p kereta (timur)", `${k(C.px)} kg·m/s`], ["p lori (utara)", `${k(C.py)} kg·m/s`], ["jumlah P", `${k(C.P)} kg·m/s`], ["v′ = P/(m₁+m₂)", `${f(C.v)} m/s`], ['direction', `${C.angle.toFixed(1)}° utara dari timur`], ['KE', `${k(C.K0 / 1000)} kJ → ${k(C.K1 / 1000)} kJ`]] },
  shell: { text: `Graviti, daya luar, membengkokkan lintasan semua bahagian, jadi momentum menegak terus berubah. Letupan itu dalaman: pada ketika itu jumlah momentum (biru) sama sebelum dan selepas, semuanya kini pada bahagian depan.`,
    facts: s => { const q = M.shell(s.shell.t); return [["x bagi pusat jisim", `${f(q.cm[0])} m`], ["sebelum letupan: m·vx", `${f(Sh.m * Sh.vx)} kg·m/s`], ["selepas: (m/2)·v₂′", `${f(Sh.m / 2 * Sh.v2)} kg·m/s`], ["mendarat di", `${f(Sh.R / 2)} m dan ${f(1.5 * Sh.R)} m`]]; } },

  rods: { text: `Setiap hirisan dilukis pada pusat jisimnya sendiri dengan beratnya d<i>m</i>·<i>g</i> (${cm(W_SCALE)} per newton). Pada rod seragam, kesepuluh-sepuluh berat adalah sama; pada yang satu lagi, ia bertambah dengan <i>x</i>, jadi hirisan yang lebih sedikit dan lebih berat di kanan mengimbangi hirisan yang lebih banyak dan lebih ringan di kiri. Pada bilah pisau, tork kedua-dua belah adalah sama.`,
    facts: () => { const sl = M.rodSlices('N'), g = M.G, L = sl.filter(q => q.x < Rd.xN).reduce((a, q) => a + (Rd.xN - q.x) * q.dm * g, 0), Rr = sl.filter(q => q.x >= Rd.xN).reduce((a, q) => a + (q.x - Rd.xN) * q.dm * g, 0);
      return [["seragam: setiap hirisan", `${f(M.rodSlices('U')[0].dm, 3)} kg`], ["λ₀x/L: hirisan pertama dan terakhir", `${f(sl[0].dm, 3)} kg, ${f(sl.at(-1).dm, 3)} kg`], ["x_cm, seragam / λ₀x/L", `${f(Rd.xU)} m / ${f(Rd.xN)} m`], ["tork hirisan kiri", `${f(L, 3)} N·m`], ["tork hirisan kanan", `${f(Rr, 3)} N·m`]]; } },
  plates: { text: `Lapan jalur setiap satu, masing-masing dilukis pada pusat jisimnya sendiri dengan beratnya (${cm(W_PLATE)} per newton). Jalur yang lebar berhampiran tapak atau diameter paling berat, sebab itu titik imbangan lebih dekat dengan tepi itu berbanding hujung yang jauh.`,
    facts: () => { const t = M.plateStrips(Tr), c = M.plateStrips(Se); return [["segi tiga: M = σbh/2", `${f(Tr.M)} kg`], ["segi tiga: jalur terberat / teringan", `${f(t[0].dm, 3)} / ${f(t.at(-1).dm, 3)} kg`], ["separuh bulatan: M = σπR²/2", `${f(Se.M)} kg`], ["separuh bulatan: jalur terberat / teringan", `${f(c[0].dm, 3)} / ${f(c.at(-1).dm, 3)} kg`], ["8 segi empat tepat: segi tiga, separuh bulatan", `${f(M.stripSum(M.triW, Tr.h, 8), 3)}, ${f(M.stripSum(M.semiW, Se.R, 8), 3)} m`], ["pengamiran: h/3, 4R/3π", `${f(Tr.ucm, 3)}, ${f(Se.ucm, 3)} m`]]; } },
  parts: { text: `Apabila ditarik berpisah, setiap lengan ialah jisim titik pada pusatnya sendiri (cakera kecil). Pusat jisim L terletak pada garis di antara keduanya, lebih dekat dengan lengan yang lebih berat, dan ia kekal di tempatnya semasa kedua-duanya berpisah. Apabila diangkat keluar, palam ialah jisim negatif: pusat segi empat sama, pusat palam dan pusat jisim plat terletak pada satu garis, dengan titik imbangan di sebelah yang jauh dari lubang.`,
    facts: () => [["lengan A", `${f(Ll.pA.m)} kg pada ${xy(Ll.pA.c)} m`], ["lengan B", `${f(Ll.pB.m)} kg pada ${xy(Ll.pB.c)} m`], ["bentuk L", `${f(Ll.M)} kg pada ${xy(Ll.cm)} m`], ["petak penuh − palam", `${f(Ho.mFull)} − ${f(Ho.mPlug)} = ${f(Ho.M)} kg`], ["plat berlubang x_cm, y_cm", `${f(Ho.cm[0], 3)}, ${f(Ho.cm[1], 3)} m`]] },
};
