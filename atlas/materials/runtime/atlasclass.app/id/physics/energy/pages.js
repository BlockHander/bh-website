// Chapter 4, page by page (after the AP Physics 1 organizer, Unit 5). Text and a chart on the
// left page; on the right, the camera, the lit scene and what is shown. Numbers from model.js.
import * as M from './model.js';
import { STATIONS, SC, BAR_COLORS } from './world.js';
import { tex } from '../engine/tex.js';
import { COLOR } from '../engine/colors.js';

const f = (x, n = 2) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const ST = STATIONS;
const INK = COLOR.ink, BLUE = COLOR.blue, AMBER = COLOR.amberDark, GREY = COLOR.mid;

// ---------- small SVG charts for the left page ----------
const W = 420, H = 170, P = { l: 44, r: 14, t: 16, b: 30 };
export const CH = { sx: (x, x0, x1) => P.l + (x - x0) / (x1 - x0) * (W - P.l - P.r), sy: (y, y0, y1, h = H) => P.t + (1 - (y - y0) / (y1 - y0)) * (h - P.t - P.b) };   // h: a chart may be shorter
function chart({ x0, x1, y0, y1, h: H = 170, series, xlabel, ylabel, marks = [], cursors = [], label, under = '', zero = false }) {
  const sx = x => CH.sx(x, x0, x1), sy = y => CH.sy(y, y0, y1, H);
  const paths = series.map(s => `<path class="${s.cls || 'curve'}"${s.color ? ` style="stroke:${s.color}"` : ''} d="${s.pts.map(([x, y], i) => `${i ? 'L' : 'M'}${sx(x).toFixed(1)},${sy(y).toFixed(1)}`).join('')}"/>` + (s.tag ? `<text class="lab" x="${sx(s.tag[0]) + 4}" y="${sy(s.tag[1]) - 6}"${s.color ? ` style="fill:${s.color}"` : ''}>${s.tag[2]}</text>` : '')).join('');
  const mk = marks.map(([x, y, t, dx = 6, dy = 14]) => `<circle class="mark" cx="${sx(x)}" cy="${sy(y)}" r="3.5"/><text class="ax" x="${sx(x) + dx}" y="${sy(y) + dy}">${t}</text>`).join('');
  return `<svg class="chart" viewBox="0 0 ${W} ${H}" role="img" aria-label="${label}">
    ${under}<rect class="frame" x="${P.l}" y="${P.t}" width="${W - P.l - P.r}" height="${H - P.t - P.b}"/>
    ${zero ? `<line class="zero" x1="${P.l}" x2="${W - P.r}" y1="${sy(0)}" y2="${sy(0)}"/><text class="ax" x="${P.l - 6}" y="${sy(0) + 4}" text-anchor="end">0</text>` : ''}${paths}${mk}
    <text class="ax" x="${P.l - 6}" y="${sy(y1) + 4}" text-anchor="end">${y1}</text><text class="ax" x="${P.l - 6}" y="${sy(y0) + 4}" text-anchor="end">${y0}</text>
    <text class="ax" x="${P.l}" y="${H - 9}">${x0}</text><text class="ax" x="${W - P.r}" y="${H - 9}" text-anchor="end">${x1}</text>
    <text class="lab" x="${P.l + 6}" y="${P.t + 13}">${ylabel}</text><text class="ax" x="${(P.l + W - P.r) / 2}" y="${H - 9}" text-anchor="middle">${xlabel}</text>
    ${cursors.map(([key, color]) => `<circle class="cursor" r="4.5" data-cursor="${key}"${color ? ` style="fill:${color}"` : ''}/>`).join('')}
  </svg>`;
}
const samples = (n, a, b, fn) => Array.from({ length: n + 1 }, (_, i) => { const x = a + (b - a) * i / n; return [x, fn(x)]; });

// live energy bars on the left page (the pendulum): heights set in main.js
export const BARS = { x: 70, w: 64, gap: 46, base: 150, top: 20 };
const barChart = (key, items, Emax) => `<svg class="chart" viewBox="0 0 ${W} ${H + 10}" role="img" aria-label="Diagram batang energi, langsung">
  <line class="zero" x1="${BARS.x - 20}" x2="${BARS.x + items.length * (BARS.w + BARS.gap)}" y1="${BARS.base}" y2="${BARS.base}"/>
  <line class="grid" x1="${BARS.x - 20}" x2="${BARS.x + items.length * (BARS.w + BARS.gap)}" y1="${BARS.top}" y2="${BARS.top}"/>
  <text class="ax" x="${BARS.x - 26}" y="${BARS.top + 4}" text-anchor="end">${f(Emax)} J</text><text class="ax" x="${BARS.x - 26}" y="${BARS.base + 4}" text-anchor="end">0</text>
  ${items.map(([k, name, color], i) => `<rect data-bar="${key}-${k}" x="${BARS.x + i * (BARS.w + BARS.gap)}" width="${BARS.w}" y="${BARS.base}" height="0" style="fill:${color};stroke:${COLOR.axis};stroke-width:.8"/>
    <text class="lab" x="${BARS.x + i * (BARS.w + BARS.gap) + BARS.w / 2}" y="${BARS.base + 18}" text-anchor="middle">${name}</text>
    <text class="ax" data-val="${key}-${k}" x="${BARS.x + i * (BARS.w + BARS.gap) + BARS.w / 2}" y="${BARS.base - 6}" text-anchor="middle"></text>`).join('')}
</svg>`;

// chart ranges, shared with the live cursors in main.js
export const R = {
  pull: { x0: 0, x1: 3.2, y0: 0, y1: 70 },
  toss: { x0: 0, x1: 1.25, y0: -10, y1: 10 },
  car: { x0: 0, x1: 8, y0: 0, y1: 25 },
  drop: { x0: 0, x1: 3, y0: 0, y1: 16 },
  spring: { x0: 0, x1: 0.5, y0: 0, y1: 25 },
  slide: { x0: 0, x1: 2.2, y0: 0, y1: 18 },
  lift: { x0: 0, x1: 4.2, y0: 0, y1: 250 },
  push: { x0: 0, x1: 4, y0: 0, y1: 20, h: 140 },
  beadU: { x0: 0, x1: 6, y0: 0, y1: 4, h: 125 },
  beadF: { x0: 0, x1: 6, y0: -2, y1: 2, h: 110 },
  bondU: { x0: 0.13, x1: 0.34, y0: -1.2, y1: 0.4, h: 135 },
};
const P0 = M.pull(M.PULL.run), XS = M.SPRING.xmax;

export const PAGES = [
  {
    kicker: "Bab 4", title: "Usaha", sub: "gaya sepanjang jarak",
    body: `
      <p class="lede"><b>Usaha</b> adalah energi yang dipindahkan ke dalam atau keluar dari benda oleh gaya. Gaya melakukan usaha hanya jika benda berpindah selama gaya bekerja.</p>
      <div class="eq">${tex(String.raw`W = |F|\,|\Delta x| \cos\theta`)}</div>
      <p>θ adalah sudut antara gaya dan perpindahan. Usaha dinyatakan dalam joule: 1 J adalah usaha oleh gaya 1 N sejauh 1 m.</p>
      <p>Sebuah tali menarik kotak ${f(M.PULL.m, 1)} kg dengan gaya ${f(M.PULL.F, 0)} N pada sudut ${M.PULL.deg}° di atas lantai licin. Hanya <i>F</i> cos θ = ${f(M.PULL.Fx, 1)} N yang searah gerak. <i>F</i> sin θ = ${f(M.PULL.Fy, 1)} N menarik tegak lurus gerak dan tidak melakukan usaha. Sepanjang ${f(P0.x)} m, tali melakukan usaha ${f(P0.W, 1)} J, lebih kecil daripada ${f(M.PULL.F * P0.x, 1)} J jika ditarik mendatar.</p>
      <div class="charts">${chart({ ...R.pull, xlabel: "perpindahan Δx (m)", ylabel: "usaha oleh tali (J)", cursors: [['pull']], label: "Usaha terhadap perpindahan",
        series: [{ cls: 'trend', pts: [[0, 0], [3.2, M.PULL.F * 3.2]], tag: [1.7, M.PULL.F * 1.7 + 3, "θ = 0°"] }, { pts: [[0, 0], [3.2, M.PULL.Fx * 3.2]], tag: [2.45, M.PULL.Fx * 2.45 - 13, "θ = 30°"] }] })}</div>
      <p class="hintline">Klik kotak untuk menguraikan tarikan. Panah: ${SC.pull.F * 100} cm per newton.</p>`,
    cam: { target: [ST.pull + 0.75, 0.6, 0], az: -20, el: 12, dist: 17 }, lit: 'pull', scene: 'pull', look: {},
    fig: "Tarikan pada sudut 30°",
  },
  {
    kicker: '4.1', title: "Usaha positif dan negatif", sub: "searah gerak atau berlawanan arah gerak",
    body: `
      <p class="lede">Gaya searah gerak (θ &lt; 90°) melakukan usaha <b>positif</b>: benda memperoleh energi kinetik. Gaya berlawanan arah gerak (θ &gt; 90°) melakukan usaha <b>negatif</b>: benda kehilangan energi kinetik.</p>
      <p>Bola ${f(M.TOSS.m)} kg dilempar ke atas dengan laju ${f(M.TOSS.v0, 1)} m/s: saat naik, gravitasi berlawanan arah gerak (θ = 180°) dan melakukan usaha ${f(-M.TOSS.m * M.G * M.TOSS.h, 1)} J sampai puncak, tempat bola berhenti. Saat jatuh (θ = 0°), gravitasi mengembalikan ${f(M.TOSS.m * M.G * M.TOSS.h, 1)} J. Batang-batangnya berjumlah: <i>K</i><sub>0</sub> + <i>W</i><sub>g</sub> = <i>K</i>.</p>
      <div class="charts">${chart({ ...R.toss, zero: true, xlabel: "waktu (s)", ylabel: "energi (J)", cursors: [['tossK', BLUE], ['tossW']], label: "Energi kinetik dan usaha oleh gravitasi terhadap waktu",
        series: [{ color: BLUE, pts: samples(40, 0, M.TOSS.run, t => M.toss(t).K), tag: [0.02, 7.2, 'K'] }, { pts: samples(40, 0, M.TOSS.run, t => M.toss(t).Wg), tag: [0.5, -9.6, "usaha oleh gravitasi"] }] })}</div>
      <p class="hintline">Panah: <b>v</b> ${SC.toss.v * 100} cm per m/s, <i>F</i><sub>g</sub> ${SC.toss.F * 100} cm/N. Batang: ${SC.toss.E * 100} cm/J.</p>`,
    cam: { target: [ST.toss + 0.8, 1.25, 0], az: -16, el: 7, dist: 12 }, lit: 'toss', scene: 'toss', look: {},
    fig: "Naik melawan gravitasi, turun searah gravitasi",
  },
  {
    kicker: '4.2', title: "Gaya yang tidak melakukan usaha", sub: "tegak lurus terhadap arah gerak",
    body: `
      <p class="lede">Gaya yang tegak lurus (90°) terhadap perpindahan tidak melakukan usaha, karena cos 90° = 0. Gaya itu dapat mengubah arah gerak, tetapi tidak pernah mengubah laju.</p>
      <p>Bola ${f(M.WHIRL.m)} kg pada tali ${f(M.WHIRL.r, 1)} m berputar di atas meja licin dengan laju ${f(M.WHIRL.v, 1)} m/s. Tali menariknya ke pusat dengan <i>T</i> = ${f(M.WHIRL.T, 1)} N, selalu tegak lurus kecepatannya. Energi kinetiknya tetap ${f(M.WHIRL.K)} J.</p>
      <p>Satelit pada orbit melingkar juga demikian: gravitasi mengarah ke planet, tegak lurus kecepatan, sehingga gravitasi tidak melakukan usaha padanya. Begitu pula gaya normal pada lantai mendatar.</p>
      <div class="charts">${chart({ x0: 0, x1: 180, y0: -10, y1: 10, zero: true, xlabel: "sudut θ (°)", ylabel: "usaha oleh gaya 10 N sejauh 1 m (J)", label: "Usaha terhadap sudut",
        series: [{ pts: samples(60, 0, 180, d => M.work(10, 1, d)) }, { cls: 'trend', pts: [], tag: [20, 2.5, 'positive'] }, { cls: 'trend', pts: [], tag: [120, -8, 'negative'] }], marks: [[90, 0, "nol pada 90°", 8, -8]] })}</div>
      <p class="hintline">Klik bola untuk melihat saat-saat sebelumnya. <b>v</b>: ${SC.whirl.v * 100} cm per m/s; <i>T</i>: ${SC.whirl.F * 100} cm/N.</p>`,
    cam: { target: [ST.whirl, 0.1, 0], az: -14, el: 36, dist: 8.8 }, lit: 'whirl', scene: 'whirl', look: {},
    fig: "Tegangan tali tegak lurus kecepatan",
  },
  {
    kicker: '4.3', title: "Energi kinetik", sub: "teorema usaha–energi",
    body: `
      <p class="lede"><b>Energi kinetik</b> adalah energi gerak, ${tex.inline(String.raw`K = \tfrac12 mv^2`)}. Besaran ini skalar, dalam joule, dan tidak pernah negatif.</p>
      <p><b>Teorema usaha–energi</b>: usaha total sama dengan perubahan energi kinetik.</p>
      <div class="eq">${tex(String.raw`W_\text{net} = \Delta K = \tfrac12 mv_f^2 - \tfrac12 mv_0^2`)}</div>
      <p>Jalan mendorong mobil ${M.CAR.m} kg ini ke depan dengan gaya ${f(M.CAR.F / 1000, 1)} kN (hambatan udara diabaikan). Setelah ${f(M.car(M.CAR.run).x)} m, usaha yang dilakukan ${f(M.car(M.CAR.run).Wnet / 1000)} kJ, dan mobil bergerak dengan laju ${f(M.car(M.CAR.run).v, 1)} m/s: ${tex.inline(String.raw`\tfrac12 \times ${M.CAR.m} \times ${f(M.car(M.CAR.run).v, 1)}^2 = ${f(M.car(M.CAR.run).K / 1000)}\ \text{kJ}`)}. Kedua batang bertambah bersama.</p>
      <div class="charts">${chart({ ...R.car, xlabel: "jarak (m)", ylabel: "K = W_net (kJ)", cursors: [['car', BLUE]], label: "Energi kinetik terhadap jarak",
        series: [{ color: BLUE, pts: [[0, 0], [8, M.CAR.F * 8 / 1000]], tag: [3.2, M.CAR.F * 3.2 / 1000 + 3, "kemiringan = F = 3.0 kN"] }] })}</div>
      <p class="hintline">Klik mobil: gaya berat dan gaya normal tidak melakukan usaha. Panah: 25 cm per kN. Batang: 7.5 cm per kJ.</p>`,
    cam: { target: [ST.car + 4.6, 1.0, 0], az: -16, el: 12, dist: 36 }, lit: 'car', scene: 'car', look: {},
    fig: "Usaha neto masuk, energi kinetik keluar",
  },
  {
    kicker: '4.4', title: "Energi potensial gravitasi", sub: "energi akibat ketinggian",
    body: `
      <p class="lede"><b>Energi potensial</b> adalah energi tersimpan yang bergantung pada posisi. Di dekat permukaan Bumi</p>
      <div class="eq">${tex(String.raw`U_g = mg\Delta y`)}</div>
      <p>dengan Δ<i>y</i> diukur dari titik mana pun yang kamu pilih sebagai <i>U</i><sub>g</sub> = 0. Nilainya sama dengan usaha minimum untuk mengangkat benda ke sana melawan gravitasi.</p>
      <p>Bola ${f(M.DROP.m)} kg ini dijatuhkan dari ketinggian ${f(M.DROP.h, 1)} m: <i>U</i><sub>g</sub> = ${f(M.DROP.E, 1)} J, <i>K</i> = 0. Saat jatuh, <i>U</i><sub>g</sub> berubah menjadi <i>K</i>; tepat sebelum mendarat <i>K</i> = ${f(M.DROP.E, 1)} J, sehingga <i>v</i> = ${f(Math.sqrt(2 * M.G * M.DROP.h))} m/s. Jika dijatuhkan dari ketinggian tertentu, <i>U</i><sub>g0</sub> = <i>K</i><sub>f</sub>.</p>
      <div class="charts">${chart({ ...R.drop, xlabel: "ketinggian dari tanah (m)", ylabel: "energi (J)", cursors: [['dropU', AMBER], ['dropK', BLUE]], label: "Energi potensial dan energi kinetik terhadap ketinggian",
        series: [{ cls: 'trend', pts: [[0, M.DROP.E], [3, M.DROP.E]], tag: [1.25, M.DROP.E - 1, 'E'] }, { color: AMBER, pts: [[0, 0], [3, M.DROP.E]], tag: [2.2, 8.5, "U<tspan dy=\"3\" font-size=\"8\">g</tspan>"] }, { color: BLUE, pts: [[0, M.DROP.E], [3, 0]], tag: [0.35, 10.0, 'K'] }] })}</div>
      <p class="hintline">Klik bola untuk memindahkan titik nol. Batang: ${SC.drop.E * 100} cm per joule.</p>`,
    cam: { target: [ST.drop + 0.7, 1.5, 0], az: -14, el: 6, dist: 14 }, lit: 'drop', scene: 'drop', look: {},
    fig: "Ketinggian menjadi kelajuan",
  },
  {
    kicker: '4.5', title: "Energi potensial pegas", sub: "hukum Hooke",
    body: `
      <p class="lede">Pegas mendorong kembali ke panjang alaminya, makin kuat jika makin ditekan atau diregangkan.</p>
      <table class="data eqs"><tr><td>${tex.inline(String.raw`F_s = -k\Delta x`)}</td><td>berlawanan arah Δx; <i>k</i> dalam N/m</td></tr><tr><td>${tex.inline(String.raw`U_s = \tfrac12 k\Delta x^2`)}</td><td>energi tersimpan</td></tr></table>
      <p>Dengan <i>k</i> = ${M.SPRING.k} N/m, balok ${f(M.SPRING.m, 1)} kg (<i>K</i> = ${f(M.SPRING.E, 1)} J) berhenti pada Δ<i>x</i> = ${f(XS)} m: seluruh ${f(M.SPRING.E, 1)} J tersimpan, lalu dikembalikan. Usaha adalah <b>luas di bawah grafik gaya–perpindahan</b>; di bawah <i>kx</i> bentuknya segitiga, ${tex.inline(String.raw`\tfrac12 \cdot \Delta x \cdot k\Delta x`)}.</p>
      <div class="charts">${chart({ ...R.spring, xlabel: "penekanan Δx (m)", ylabel: "gaya pegas (N)", cursors: [['spring']], label: "Gaya pegas terhadap penekanan, dengan luas yang diarsir sama dengan energi tersimpan",
        under: `<path data-area="spring" style="fill:${BAR_COLORS.U};opacity:.45" d=""/>`, series: [{ pts: [[0, 0], [0.5, M.SPRING.k * 0.5]] }] })}</div>
      <p class="live" id="springlive"></p>
      <p class="hintline">Tanpa gesekan. Panah: ${SC.spring.F * 100} cm/N. Batang: ${SC.spring.E * 100} cm/J.</p>`,
    cam: { target: [ST.spring - 0.05, 0.6, 0], az: -14, el: 20, dist: 14 }, lit: 'spring', scene: 'spring', look: {},
    fig: "Menekan sebuah pegas",
  },
  {
    kicker: "4.6 · AP Physics C", title: "Usaha oleh gaya yang berubah", sub: "luas di bawah kurva F(x)",
    body: `
      <p class="lede">Jika gaya berubah sepanjang lintasan, bagi lintasan menjadi potongan tipis, jumlahkan <i>F</i>Δ<i>x</i> untuk tiap potongan, lalu kecilkan potongannya. Jumlahnya menjadi <b>luas di bawah grafik F(x)</b>:</p>
      <div class="eq">${tex(String.raw`W = \lim \sum F(x_i)\,\Delta x = \int F(x)\,dx`)}</div>
      <p>Peti ${f(M.PUSH.m, 1)} kg di lantai licin mendapat ${tex.inline(String.raw`F = F_0\left(1 - \frac{x}{L}\right)\left(1 + \frac{2x}{L}\right)`)}, ${M.PUSH.F0} N yang mengecil sampai 0 pada <i>L</i> = ${f(M.PUSH.L, 1)} m. Dengan integral, ${tex.inline(String.raw`W = \tfrac56 F_0 L = ${f(M.PUSH.W, 1)}\ \text{J}`)}, seluruhnya menjadi energi kinetik.</p>
      <div class="charts">${chart({ ...R.push, xlabel: "posisi x (m)", ylabel: "dorongan F(x) (N)", cursors: [['push']], label: "Dorongan terhadap posisi, dengan luas sampai peti diarsir dan enam potongan diberi garis tepi",
        under: `<path data-area="push" style="fill:${COLOR.mid};opacity:.35" d=""/>` + Array.from({ length: 6 }, (_, i) => { const dx = M.PUSH.L / 6, x = i * dx, F = M.pushF(x + dx / 2), X = v => CH.sx(v, R.push.x0, R.push.x1), Y = v => CH.sy(v, R.push.y0, R.push.y1, R.push.h); return `<rect class="trend" x="${X(x)}" y="${Y(F)}" width="${X(dx) - X(0)}" height="${Y(0) - Y(F)}"/>`; }).join(''),
        series: [{ pts: [...samples(60, 0, M.PUSH.L, M.pushF), [R.push.x1, 0]] }] })}</div>
      <p class="hintline">6 potongan (putus-putus) ${f(M.pushStrips(6))} J; 64 potongan ${f(M.pushStrips(64), 3)} J. ${SC.push.F * 100} cm/N.</p>`,
    cam: { target: [ST.push + 0.1, 0.8, 0], az: -12, el: 9, dist: 14.5 }, lit: 'push', scene: 'push', look: {},
    fig: "Usaha adalah luas di bawah kurva F(x)",
  },
  {
    kicker: '4.7', title: "Kekekalan energi", sub: "energi mekanik tetap konstan",
    body: `
      <p class="lede">Energi mekanik, <i>E</i> = <i>K</i> + <i>U</i><sub>g</sub> + <i>U</i><sub>s</sub>, tetap sama jika tidak ada gesekan atau hambatan udara.</p>
      <div class="eq">${tex(String.raw`U_{g0} + U_{s0} + K_0 = U_{gf} + U_{sf} + K_f`)}</div>
      <p>Bandul ${f(M.PEND.m, 1)} kg pada tali ${f(M.PEND.L, 1)} m dilepas dari sudut ${M.PEND.deg0}°. Di kedua ujung, seluruhnya <i>U</i><sub>g</sub>, yaitu ${f(M.PEND.E)} J. Di dasar, seluruhnya <i>K</i>, dengan laju ${f(Math.sqrt(2 * M.PEND.E / M.PEND.m))} m/s. Tali menarik tegak lurus gerak dan tidak melakukan usaha. Tips: cari dulu suku yang bernilai nol (<i>v</i> = 0 di ujung, Δ<i>y</i> = 0 di dasar).</p>
            <div class="charts">${barChart('pend', [['K', 'K', BAR_COLORS.K], ['U', "U<tspan dy=\"3\" font-size=\"8\">g</tspan>", BAR_COLORS.U], ['E', 'E', BAR_COLORS.E]], M.PEND.E)}</div>
      <p class="hintline">Klik bandul untuk menguraikan gaya beratnya. Panah: ${SC.pendulum.F * 100} cm/N. Batang: ${SC.pendulum.E * 100} cm/J.</p>`,
    cam: { target: [ST.pendulum + 0.7, 1.8, 0], az: -10, el: 6, dist: 14 }, lit: 'pendulum', scene: 'pendulum', look: {},
    fig: "K dan U saling bertukar",
  },
  {
    kicker: "4.8 · AP Physics C", title: "Gaya dari energi potensial", sub: "negatif kemiringan U",
    body: `
      <p class="lede">Karena ${tex.inline(String.raw`dW = F\,dx = -dU`)}, gaya konservatif adalah <b>negatif kemiringan</b> <i>U</i>(<i>x</i>): arahnya menuruni bukit, dan nol di tempat <i>U</i> datar.</p>
      <div class="eq">${tex(String.raw`F_x = -\frac{dU}{dx}`)}</div>
      <p>Manik ${f(M.BEAD.m)} kg pada kawat licin, <i>x</i> diukur sepanjang kawat: <i>U</i> = <i>mgh</i>(<i>x</i>).</p>
      <div class="charts">${chart({ ...R.beadU, xlabel: "x sepanjang kawat (m)", ylabel: "U (J) dan garis singgungnya", cursors: [['beadU']], label: "Energi potensial sepanjang kawat, dengan garis singgung di manik",
        under: `<line data-tangent="bead" class="curve" style="stroke:${COLOR.red};stroke-width:1.3"/>`,
        series: [{ cls: 'trend', pts: [[0, M.BEAD.E], [R.beadU.x1, M.BEAD.E]], tag: [5.3, M.BEAD.E - 0.55, 'E'] }, { pts: samples(120, 0, M.BEAD.len, M.beadU) }] })}
        ${chart({ ...R.beadF, zero: true, xlabel: "x sepanjang kawat (m)", ylabel: "F = −dU/dx (N)", cursors: [['beadF']], label: "Gaya sepanjang kawat",
        series: [{ pts: samples(120, 0, M.BEAD.len, M.beadF) }], marks: [[M.BEAD.stable, 0, 'stable', -16, 14], [M.BEAD.unstable, 0, 'unstable', 6, -6]] })}</div>
      <p class="hintline">Klik manik untuk melihat garis singgung. ${SC.bead.F * 100} cm/N.</p>`,
    cam: { target: [ST.bead - 0.1, 0.85, 0], az: -10, el: 8, dist: 14.5 }, lit: 'bead', scene: 'bead', look: {},
    fig: "Menurun pada grafik U",
  },
  {
    kicker: "4.9 · AP Physics C", title: "Diagram energi", sub: "titik balik dan kesetimbangan",
    body: `
      <p class="lede">Tarik garis pada energi total <i>E</i>: selisih di atas <i>U</i>(<i>x</i>) adalah <i>K</i>. Partikel berbalik di <b>titik balik</b>, tempat <i>U</i> = <i>E</i>.</p>
      <table class="data eqs"><tr><td>stabil</td><td>U minimum, ${tex.inline(String.raw`U'' > 0`)}: F mendorong kembali</td></tr><tr><td>tidak stabil</td><td>U maksimum, ${tex.inline(String.raw`U'' < 0`)}: F mendorong menjauh (puncak)</td></tr><tr><td>netral</td><td>U datar: tanpa gaya (ujung kanan kawat)</td></tr></table>
      <p>Atom ringan terikat pada atom berat, pada <i>E</i> = ${f(M.BOND.E / M.EV, 1)} eV. Di dekat dasar, sumur berperan seperti pegas, <i>k</i> = <i>U</i>″:</p>
      <div class="eq">${tex(String.raw`\omega^2 = \frac{U''(x_0)}{m} \;\rightarrow\; T = ${f(2 * Math.PI / M.BOND.w * 1e15, 1)}\ \text{fs}`)}</div>
      <div class="charts">${chart({ ...R.bondU, xlabel: "jarak pisah r (nm)", ylabel: "U (eV)", cursors: [['bondU']], zero: true, label: "Energi potensial ikatan dengan garis energi total dan titik balik",
        series: [{ cls: 'trend', pts: [[R.bondU.x0, M.BOND.E / M.EV], [R.bondU.x1, M.BOND.E / M.EV]], tag: [0.315, M.BOND.E / M.EV + 0.06, 'E'] }, { pts: samples(120, 0.1355, R.bondU.x1, r => M.bondU(r * 1e-9) / M.EV) }],
        marks: [[M.BOND.r1 * 1e9, M.BOND.E / M.EV, 'turn', -32, 4], [M.BOND.r2 * 1e9, M.BOND.E / M.EV, 'turn', 6, 14]] })}</div>
      <p class="hintline">Digambar 0.1 nm = 1 m, <i>F</i> ${SC.bond.F * 100} cm/nN, ${(() => { const [a, e] = (1 / (M.SLOW * M.BOND.tscale)).toExponential(1).split('e+'); return `${a}×10<sup>${e}</sup>`; })()}× lebih lambat.</p>`,
    cam: { target: [ST.bond - 0.45, 1.25, 0], az: -10, el: 6, dist: 12.5 }, lit: 'bond', scene: 'bond', look: {},
    fig: "Partikel dalam sumur potensial",
  },
  {
    kicker: '4.10', title: "Saat energi tidak kekal", sub: "gesekan mengubah energi menjadi kalor",
    body: `
      <p class="lede">Gesekan dan hambatan udara adalah gaya <b>penghambat</b>. Arahnya berlawanan dengan gerak, sehingga usahanya selalu negatif. Energi mekanik yang hilang berubah menjadi energi termal.</p>
      <div class="eq">${tex(String.raw`E_\text{mech,i} = E_\text{mech,f} + |W_\text{resistive}|`)}</div>
      <p>Balok ${f(M.SLIDE.m, 1)} kg meluncur ke lantai kasar dengan laju ${f(M.SLIDE.v0, 1)} m/s. Dengan μ<sub>k</sub> = ${f(M.SLIDE.mu)}, gaya gesek adalah <i>f</i> = μ<sub>k</sub><i>mg</i> = ${f(M.SLIDE.f)} N. Balok berhenti setelah ${f(M.SLIDE.d)} m: |<i>W</i><sub>f</sub>| = <i>f</i>·<i>d</i> = ${f(M.SLIDE.E, 1)} J, yaitu seluruh <i>K</i>-nya. <i>E</i><sub>mek</sub> turun menjadi nol; totalnya, termasuk kalor, tidak pernah berubah.</p>
      <div class="charts">${chart({ ...R.slide, xlabel: "jarak meluncur (m)", ylabel: "energi (J)", cursors: [['slideK', BLUE], ['slideT', GREY]], label: "Energi kinetik dan energi termal terhadap jarak",
        series: [{ cls: 'trend', pts: [[0, M.SLIDE.E], [M.SLIDE.d, M.SLIDE.E]], tag: [0.85, M.SLIDE.E - 0.2, 'total'] }, { color: BLUE, pts: [[0, M.SLIDE.E], [M.SLIDE.d, 0]], tag: [0.2, 11.5, 'K'] }, { color: GREY, pts: [[0, 0], [M.SLIDE.d, M.SLIDE.E]], tag: [1.45, 8.0, 'thermal'] }] })}</div>
      <p class="hintline">Klik balok. Panah: ${SC.slide.F * 100} cm/N. Batang: ${SC.slide.E * 100} cm/J.</p>`,
    cam: { target: [ST.slide + 0.3, 0.55, 0], az: -16, el: 12, dist: 14 }, lit: 'slide', scene: 'slide', look: {},
    fig: "Energi kinetik menjadi kalor",
  },
  {
    kicker: '4.11', title: "Daya", sub: "seberapa cepat usaha dilakukan",
    body: `
      <p class="lede"><b>Daya</b> adalah laju melakukan usaha, atau laju mengubah energi dari satu bentuk ke bentuk lain. Satuannya watt: 1 W = 1 J/s, dan 1 daya kuda = ${M.HP} W.</p>
      <div class="eq">${tex(String.raw`P = \frac{W}{t} = \frac{F\Delta x}{t} = Fv`)}</div>
      <p>Kedua peti ${M.LIFT.m} kg naik ${f(M.LIFT.h, 1)} m dengan laju tetap, jadi tiap tali menarik dengan <i>T</i> = <i>mg</i> = ${f(M.LIFT.W, 0)} N dan melakukan usaha ${f(M.LIFT.work, 0)} J. Yang cepat memerlukan ${f(M.LIFT.tFast, 1)} s: ${f(M.LIFT.Pfast, 0)} W. Yang lambat memerlukan ${f(M.LIFT.tSlow, 1)} s: ${f(M.LIFT.Pslow, 0)} W. Usaha sama, daya dua kali lipat. Jika laju dan waktu diketahui, ${tex.inline(String.raw`P = \frac{\Delta E}{t}`)} sering paling cepat.</p>
            <div class="charts">${chart({ ...R.lift, xlabel: "waktu (s)", ylabel: "usaha yang dilakukan (J)", cursors: [['liftF'], ['liftS']], label: "Usaha terhadap waktu, cepat dan lambat",
        series: [{ pts: [[0, 0], [M.LIFT.tFast, M.LIFT.work], [4.2, M.LIFT.work]], tag: [0.25, 160, "cepat: kemiringan 98 W"] }, { cls: 'trend', pts: [[0, 0], [M.LIFT.tSlow, M.LIFT.work]], tag: [2.45, 95, "lambat: 49 W"] }] })}</div>
      <p class="hintline">Awal dan akhir gerak yang singkat diabaikan. Panah: ${SC.lift.F * 100} cm per newton.</p>`,
    cam: { target: [ST.lift, 1.7, 0], az: -12, el: 6, dist: 14 }, lit: 'lift', scene: 'lift', look: {},
    fig: "Usaha sama, waktu separuhnya",
  },
];

// ---------- click a scene: what it breaks into ----------
export const PLATES = {
  pull: { text: `Tarikan terbagi menjadi dua bagian (abu-abu). <i>F</i> cos θ searah perpindahan dan melakukan seluruh usaha. <i>F</i> sin θ mengarah lurus ke atas, tegak lurus gerak (90°), dan tidak melakukan usaha: gaya ini hanya membuat dorongan lantai ke atas berkurang. Usaha tali sama dengan energi kinetik kotak, karena tidak ada gaya lain yang melakukan usaha.`,
    facts: s => { const r = M.pull(s.pull.t); return [["F cos θ (searah Δx)", `${f(M.PULL.Fx)} N`], ["F sin θ (tegak lurus)", `${f(M.PULL.Fy)} N, tanpa usaha`], ["Δx", `${f(r.x)} m`], ["W = F Δx cos θ", `${f(r.W)} J`], ["K = ½mv²", `${f(r.K)} J`]]; } },
  toss: { text: `Perhatikan sudut antara berat dan kecepatan. Saat naik, keduanya berlawanan arah (180°): usaha oleh gravitasi negatif dan batang K mengecil. Saat turun, keduanya searah (0°): usahanya positif dan K bertambah lagi. Pada setiap saat K = K<sub>0</sub> + W<sub>g</sub>.`,
    facts: s => { const r = M.toss(s.toss.t); return [['height', `${f(r.y)} m`], ['velocity', `${f(r.v)} m/s`], ["W oleh gravitasi sejauh ini", `${f(r.Wg)} J`], ["K = K₀ + W_g", `${f(M.toss(0).K)} + (${f(r.Wg)}) = ${f(r.K)} J`]]; } },
  whirl: { text: `Saat-saat sebelumnya, berjarak seperempat putaran: pada setiap saat, gaya tegangan (menuju pasak) dan kecepatan (searah lingkaran) membentuk sudut 90°. Pada setiap langkah kecil, perpindahan searah <b>v</b>, sehingga T·Δx·cos 90° = 0. Berat dan gaya dorong meja arahnya vertikal dan juga tidak melakukan usaha.`,
    facts: () => [["tegangan tali T", `${f(M.WHIRL.T)} N`], ["sudut antara T dan v", '90°'], ["usaha oleh T", "0 J"], ['speed', `${f(M.WHIRL.v)} m/s, konstan`], ['K', `${f(M.WHIRL.K)} J, konstan`]] },
  car: { text: `Berat dan gaya normal arahnya vertikal, tegak lurus (90°) terhadap gerak, sehingga tidak melakukan usaha dan diabaikan. Satu-satunya gaya yang searah Δx adalah dorongan jalan, dan itu juga gaya total (merah). Usahanya, F·Δx, adalah seluruh perubahan energi kinetik.`,
    facts: s => { const r = M.car(s.car.t); return [["F (jalan, ke depan)", `${f(M.CAR.F / 1000)} kN`], ["Δx", `${f(r.x)} m`], ["W_net = F Δx", `${f(r.Wnet / 1000)} kJ`], ['v', `${f(r.v)} m/s`], ["K = ½mv²", `${f(r.K / 1000)} kJ`]]; } },
  drop: { text: `Naikkan titik nol ke ${f(M.DROP.ref2, 1)} m, maka setiap nilai U<sub>g</sub> turun sebesar mg × ${f(M.DROP.ref2, 1)} = ${f(M.DROP.m * M.G * M.DROP.ref2)} J. Di bawah titik nol yang baru, U<sub>g</sub> bernilai negatif. Namun <i>perubahan</i> U<sub>g</sub> selama jatuh tetap sama, sehingga laju yang kamu prediksi juga sama. Pilih titik nol yang membuat hitungan paling mudah.`,
    facts: s => { const r = M.drop(s.drop.t), m = M.DROP.m * M.G; return [['height', `${f(r.y)} m`], ["U_g, nol di tanah", `${f(r.U)} J`], [`U_g, nol di ${f(M.DROP.ref2, 1)} m`, `${f(m * (r.y - M.DROP.ref2))} J`], ["ΔU_g sejak dilepas", `${f(r.U - M.DROP.E)} J, sama saja`], ['K', `${f(r.K)} J`]]; } },
  spring: { text: `Panah abu-abu adalah pemampatan Δx, diukur dari panjang alami pegas. Gaya pegas F<sub>s</sub> = −kΔx arahnya berlawanan. Saat balok melambat, batang K-nya berpindah ke batang U<sub>s</sub>; pada pemampatan penuh semuanya menjadi U<sub>s</sub>. Totalnya tidak pernah berubah.`,
    facts: s => { const r = M.spring(s.spring.t); return [["penekanan Δx", `${f(r.x, 3)} m`], ["F_s = −kΔx", `${f(r.F)} N`], ["U_s = ½kΔx²", `${f(r.U)} J`], ["K = ½mv²", `${f(r.K)} J`], ["K + U_s", `${f(r.K + r.U)} J`]]; } },
  push: { text: `Luas di bawah F(x) terbagi menjadi ${6} pita. Tiap pita adalah F(x<sub>i</sub>)·Δx, usaha pada satu langkah pendek saat dorongan hampir tidak berubah. Jumlahnya, ${f(M.pushStrips(6))} J, sudah mendekati integralnya, ${f(M.PUSH.W)} J; pita yang lebih tipis menutup selisihnya. Lantainya datar dan licin, sehingga berat dan gaya normal tidak melakukan usaha dan seluruh luas menjadi energi kinetik.`,
    facts: s => { const r = M.push(s.push.t); return [['x', `${f(r.x)} m`], ['F(x)', `${f(r.F)} N`], ["W = ∫F dx sejauh ini", `${f(r.W)} J`], ["K = ½mv²", `${f(r.K)} J`], ["jumlah 6 strip, seluruh dorongan", `${f(M.pushStrips(6))} J`], ["∫₀ᴸ F dx", `${f(M.PUSH.W)} J`]]; } },
  bead: { text: `Garis putus-putus adalah garis singgung kawat. Gravitasi terbagi menjadi komponen sepanjang kawat, mg sin θ, dan komponen tegak lurus kawat, yang ditahan oleh dorongan kawat. Karena U = mgh dan dh/dx = sin θ sepanjang kawat, komponen sepanjang kawat tepat sama dengan −dU/dx. Di dasar lembah dan puncak bukit garis singgungnya mendatar: tidak ada gaya, terjadi kesetimbangan.`,
    facts: s => { const r = M.bead(s.bead.t); return [["x sepanjang kawat", `${f(r.x)} m`], ["U = mgh", `${f(r.U)} J`], ["dU/dx (kemiringan)", `${f(r.slope)} J/m`], ["F = −dU/dx", `${f(r.F)} N`], ["K + U", `${f(r.K + r.U, 3)} J`]]; } },
  bond: { text: `Ikatannya memakai model Lennard-Jones, U = ε[(r<sub>0</sub>/r)¹² − 2(r<sub>0</sub>/r)⁶], r<sub>0</sub> = ${f(M.BOND.r0 * 1e9)} nm; atom yang berat hampir tidak bergerak. Bayangan menandai titik balik, tempat U = E dan atom berhenti. Parabola putus-putus biru adalah ½k(r − r<sub>0</sub>)² dengan k = U″(r<sub>0</sub>) = ${f(M.BOND.k, 0)} N/m: parabola ini cocok dengan dasar sumur, itulah sebabnya getaran kecil berupa gerak harmonik sederhana dengan ω² = U″/m. Di bagian atas, sumur sebenarnya tidak simetris, curam di sisi dalam dan landai di sisi luar, sehingga ayunan ini lebih lambat dan lebih lama berada pada keadaan teregang.`,
    facts: s => { const r = M.bond(s.bond.t); return [['r', `${f(r.r * 1e9, 4)} nm`], ['U', `${f(r.U / M.EV, 3)} eV`], ["K = E − U", `${f(r.K / M.EV, 3)} eV`], ["F = −dU/dr", `${f(r.F * 1e9)} nN`], ["k = U″(r₀)", `${f(M.BOND.k, 0)} N/m`], ["T kecil / ayunan ini", `${f(2 * Math.PI / M.BOND.w * 1e15)} / ${f(M.BOND.period * 1e15)} fs`]]; } },
  pendulum: { text: `Berat terbagi menjadi mg sin θ, sepanjang lintasan, dan mg cos θ, sepanjang tali. Hanya mg sin θ yang melakukan usaha: ia memperlambat bandul saat naik dan mempercepatnya saat turun. Tegangan dan mg cos θ tegak lurus arah gerak dan tidak melakukan usaha, itulah sebabnya K + U<sub>g</sub> tetap.`,
    facts: s => { const r = M.pendulum(s.pendulum.t); return [["sudut θ", `${f(r.th * 180 / Math.PI, 1)}°`], ["mg sin θ (sepanjang lintasan)", `${f(r.Ftan)} N`], ["tegangan tali T", `${f(r.T)} N, tanpa usaha`], ['K', `${f(r.K)} J`], ['U_g', `${f(r.U)} J`], ["K + U_g", `${f(r.K + r.U)} J`]]; } },
  slide: { text: `Berat dan gaya normal tidak melakukan usaha dan diabaikan. Gesekan adalah satu-satunya gaya sepanjang gerak, dan arahnya ke belakang: θ = 180°, sehingga usahanya −f·Δx. Usaha negatif itu tepat sama dengan energi kinetik yang hilang, dan muncul kembali sebagai kalor pada balok dan lantai.`,
    facts: s => { const r = M.slide(s.slide.t); return [["gaya gesek f = μk mg", `${f(M.SLIDE.f)} N`], ["Δx", `${f(r.x)} m`], ["W_f = −f Δx", `${f(r.Wf)} J`], ['K', `${f(r.K)} J`], ["energi termal", `${f(r.Eth)} J`], ["K + energi termal", `${f(r.K + r.Eth)} J`]]; } },
  lift: { text: `Panah abu-abu adalah kenaikan Δy tiap peti. Pada laju tetap, tarikan tali sama dengan berat, sehingga tiap tali melakukan W = mgΔy. Ketinggian sama berarti usaha sama; peti yang lebih cepat tiba dalam separuh waktu, sehingga talinya memberikan daya dua kali lipat.`,
    facts: s => { const a = M.lift(s.lift.t, M.LIFT.vFast), b = M.lift(s.lift.t, M.LIFT.vSlow); return [["T = mg", `${f(M.LIFT.W, 1)} N`], ["cepat: usaha sejauh ini", `${f(a.W, 0)} J, P ${f(a.P, 0)} W`], ["lambat: usaha sejauh ini", `${f(b.W, 0)} J, P ${f(b.P, 0)} W`], ["P = Fv (cepat)", `${f(M.LIFT.W, 0)} × ${f(M.LIFT.vFast, 1)} = ${f(M.LIFT.Pfast, 0)} W`]]; } },
};
