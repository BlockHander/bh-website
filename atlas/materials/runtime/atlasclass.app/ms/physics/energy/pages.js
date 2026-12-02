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
const barChart = (key, items, Emax) => `<svg class="chart" viewBox="0 0 ${W} ${H + 10}" role="img" aria-label="Carta bar tenaga, langsung">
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
    kicker: "Bab 4", title: "Kerja", sub: "daya sepanjang satu jarak",
    body: `
      <p class="lede"><b>Kerja</b> ialah tenaga yang dipindahkan masuk atau keluar daripada sesuatu objek oleh daya. Daya melakukan kerja hanya jika objek bergerak semasa daya itu bertindak.</p>
      <div class="eq">${tex(String.raw`W = |F|\,|\Delta x| \cos\theta`)}</div>
      <p>θ ialah sudut antara daya dan sesaran. Kerja diukur dalam joule: 1 J ialah 1 N bertindak melalui 1 m.</p>
      <p>Seutas tali menarik kotak ${f(M.PULL.m, 1)} kg ini dengan ${f(M.PULL.F, 0)} N pada ${M.PULL.deg}° merentasi lantai tanpa geseran. Hanya <i>F</i> kos θ = ${f(M.PULL.Fx, 1)} N yang selari dengan gerakan. <i>F</i> sin θ = ${f(M.PULL.Fy, 1)} N menarik secara melintang dan tidak melakukan kerja. Sepanjang ${f(P0.x)} m, tali melakukan ${f(P0.W, 1)} J, kurang daripada ${f(M.PULL.F * P0.x, 1)} J jika tarikan itu mendatar.</p>
      <div class="charts">${chart({ ...R.pull, xlabel: "sesaran Δx (m)", ylabel: "kerja oleh tali (J)", cursors: [['pull']], label: "Kerja melawan sesaran",
        series: [{ cls: 'trend', pts: [[0, 0], [3.2, M.PULL.F * 3.2]], tag: [1.7, M.PULL.F * 1.7 + 3, "θ = 0°"] }, { pts: [[0, 0], [3.2, M.PULL.Fx * 3.2]], tag: [2.45, M.PULL.Fx * 2.45 - 13, "θ = 30°"] }] })}</div>
      <p class="hintline">Klik kotak untuk membahagikan tarikan. Anak panah: ${SC.pull.F * 100} cm bagi setiap newton.</p>`,
    cam: { target: [ST.pull + 0.75, 0.6, 0], az: -20, el: 12, dist: 17 }, lit: 'pull', scene: 'pull', look: {},
    fig: "Tarikan pada 30°",
  },
  {
    kicker: '4.1', title: "Kerja positif dan negatif", sub: "searah dengan gerakan atau melawannya",
    body: `
      <p class="lede">Daya yang searah dengan gerakan (θ &lt; 90°) melakukan kerja <b>positif</b>: objek memperoleh tenaga kinetik. Daya yang bertentangan arah (θ &gt; 90°) melakukan kerja <b>negatif</b>: objek kehilangan tenaga kinetik.</p>
      <p>Sebiji bola ${f(M.TOSS.m)} kg dibaling ke atas pada ${f(M.TOSS.v0, 1)} m/s: semasa naik, graviti berlawanan arah dengan gerakan (θ = 180°) dan melakukan kerja ${f(-M.TOSS.m * M.G * M.TOSS.h, 1)} J pada puncak, tempat bola berhenti. Semasa jatuh (θ = 0°), graviti memulangkan ${f(M.TOSS.m * M.G * M.TOSS.h, 1)} J. Bar-bar itu berjumlah: <i>K</i><sub>0</sub> + <i>W</i><sub>g</sub> = <i>K</i>.</p>
      <div class="charts">${chart({ ...R.toss, zero: true, xlabel: "masa (s)", ylabel: "tenaga (J)", cursors: [['tossK', BLUE], ['tossW']], label: "Tenaga kinetik dan kerja oleh graviti melawan masa",
        series: [{ color: BLUE, pts: samples(40, 0, M.TOSS.run, t => M.toss(t).K), tag: [0.02, 7.2, 'K'] }, { pts: samples(40, 0, M.TOSS.run, t => M.toss(t).Wg), tag: [0.5, -9.6, "kerja oleh graviti"] }] })}</div>
      <p class="hintline">Anak panah: <b>v</b> ${SC.toss.v * 100} cm bagi setiap m/s, <i>F</i><sub>g</sub> ${SC.toss.F * 100} cm/N. Bar: ${SC.toss.E * 100} cm/J.</p>`,
    cam: { target: [ST.toss + 0.8, 1.25, 0], az: -16, el: 7, dist: 12 }, lit: 'toss', scene: 'toss', look: {},
    fig: "Ke atas melawan graviti, ke bawah searah graviti",
  },
  {
    kicker: '4.2', title: "Daya yang tidak melakukan kerja", sub: "serenjang dengan gerakan",
    body: `
      <p class="lede">Daya pada 90° terhadap sesaran tidak melakukan kerja, kerana kos 90° = 0. Daya itu boleh mengubah arah gerakan, tetapi tidak pernah mengubah laju.</p>
      <p>Sebiji bola ${f(M.WHIRL.m)} kg pada tali ${f(M.WHIRL.r, 1)} m bergerak membulat di atas meja licin pada ${f(M.WHIRL.v, 1)} m/s. Tali menarik bola ke arah pusat dengan <i>T</i> = ${f(M.WHIRL.T, 1)} N, sentiasa serenjang dengan halajunya. Tenaga kinetiknya kekal ${f(M.WHIRL.K)} J.</p>
      <p>Satelit dalam orbit membulat juga sama: graviti menghala ke planet, serenjang dengan halaju, jadi graviti tidak melakukan kerja ke atasnya. Begitu juga daya normal pada lantai mendatar.</p>
      <div class="charts">${chart({ x0: 0, x1: 180, y0: -10, y1: 10, zero: true, xlabel: "sudut θ (°)", ylabel: "kerja oleh 10 N sejauh 1 m (J)", label: "Kerja melawan sudut",
        series: [{ pts: samples(60, 0, 180, d => M.work(10, 1, d)) }, { cls: 'trend', pts: [], tag: [20, 2.5, 'positive'] }, { cls: 'trend', pts: [], tag: [120, -8, 'negative'] }], marks: [[90, 0, "sifar pada 90°", 8, -8]] })}</div>
      <p class="hintline">Klik bola untuk melihat detik terdahulu. <b>v</b>: ${SC.whirl.v * 100} cm bagi setiap m/s; <i>T</i>: ${SC.whirl.F * 100} cm/N.</p>`,
    cam: { target: [ST.whirl, 0.1, 0], az: -14, el: 36, dist: 8.8 }, lit: 'whirl', scene: 'whirl', look: {},
    fig: "Tegangan serenjang dengan halaju",
  },
  {
    kicker: '4.3', title: "Tenaga kinetik", sub: "teorem kerja–tenaga",
    body: `
      <p class="lede"><b>Tenaga kinetik</b> ialah tenaga gerakan, ${tex.inline(String.raw`K = \tfrac12 mv^2`)}. Ia kuantiti skalar, dalam joule, dan tidak pernah negatif.</p>
      <p><b>Teorem kerja–tenaga</b>: kerja bersih sama dengan perubahan tenaga kinetik.</p>
      <div class="eq">${tex(String.raw`W_\text{net} = \Delta K = \tfrac12 mv_f^2 - \tfrac12 mv_0^2`)}</div>
      <p>Jalan menolak kereta ${M.CAR.m} kg ini ke hadapan dengan ${f(M.CAR.F / 1000, 1)} kN (seretan diabaikan). Selepas ${f(M.car(M.CAR.run).x)} m, ia telah melakukan kerja ${f(M.car(M.CAR.run).Wnet / 1000)} kJ, dan kereta bergerak pada ${f(M.car(M.CAR.run).v, 1)} m/s: ${tex.inline(String.raw`\tfrac12 \times ${M.CAR.m} \times ${f(M.car(M.CAR.run).v, 1)}^2 = ${f(M.car(M.CAR.run).K / 1000)}\ \text{kJ}`)}. Kedua-dua bar bertambah bersama.</p>
      <div class="charts">${chart({ ...R.car, xlabel: "jarak (m)", ylabel: "K = W_net (kJ)", cursors: [['car', BLUE]], label: "Tenaga kinetik melawan jarak",
        series: [{ color: BLUE, pts: [[0, 0], [8, M.CAR.F * 8 / 1000]], tag: [3.2, M.CAR.F * 3.2 / 1000 + 3, "kecerunan = F = 3.0 kN"] }] })}</div>
      <p class="hintline">Klik kereta: berat dan daya normal tidak melakukan kerja. Anak panah: 25 cm bagi setiap kN. Bar: 7.5 cm bagi setiap kJ.</p>`,
    cam: { target: [ST.car + 4.6, 1.0, 0], az: -16, el: 12, dist: 36 }, lit: 'car', scene: 'car', look: {},
    fig: "Kerja bersih masuk, tenaga kinetik keluar",
  },
  {
    kicker: '4.4', title: "Tenaga keupayaan graviti", sub: "tenaga ketinggian",
    body: `
      <p class="lede"><b>Tenaga keupayaan</b> ialah tenaga tersimpan yang bergantung pada kedudukan. Berhampiran permukaan Bumi</p>
      <div class="eq">${tex(String.raw`U_g = mg\Delta y`)}</div>
      <p>dengan Δ<i>y</i> diukur dari mana-mana aras yang anda pilih sebagai <i>U</i><sub>g</sub> = 0. Ia sama dengan kerja minimum yang diperlukan untuk mengangkat objek ke sana melawan graviti.</p>
      <p>Bola ${f(M.DROP.m)} kg ini dijatuhkan dari ${f(M.DROP.h, 1)} m: <i>U</i><sub>g</sub> = ${f(M.DROP.E, 1)} J, <i>K</i> = 0. Semasa jatuh, <i>U</i><sub>g</sub> bertukar menjadi <i>K</i>; sebelum mendarat <i>K</i> = ${f(M.DROP.E, 1)} J, maka <i>v</i> = ${f(Math.sqrt(2 * M.G * M.DROP.h))} m/s. Jika dijatuhkan dari ketinggian, <i>U</i><sub>g0</sub> = <i>K</i><sub>f</sub>.</p>
      <div class="charts">${chart({ ...R.drop, xlabel: "ketinggian dari tanah (m)", ylabel: "tenaga (J)", cursors: [['dropU', AMBER], ['dropK', BLUE]], label: "Tenaga keupayaan dan tenaga kinetik melawan ketinggian",
        series: [{ cls: 'trend', pts: [[0, M.DROP.E], [3, M.DROP.E]], tag: [1.25, M.DROP.E - 1, 'E'] }, { color: AMBER, pts: [[0, 0], [3, M.DROP.E]], tag: [2.2, 8.5, "U<tspan dy=\"3\" font-size=\"8\">g</tspan>"] }, { color: BLUE, pts: [[0, M.DROP.E], [3, 0]], tag: [0.35, 10.0, 'K'] }] })}</div>
      <p class="hintline">Klik bola untuk menggerakkan aras sifar. Bar: ${SC.drop.E * 100} cm bagi setiap joule.</p>`,
    cam: { target: [ST.drop + 0.7, 1.5, 0], az: -14, el: 6, dist: 14 }, lit: 'drop', scene: 'drop', look: {},
    fig: "Ketinggian menjadi laju",
  },
  {
    kicker: '4.5', title: "Tenaga keupayaan spring", sub: "Hukum Hooke",
    body: `
      <p class="lede">Spring menolak balik ke arah panjang asalnya, lebih kuat apabila ia dimampatkan atau diregangkan lebih jauh.</p>
      <table class="data eqs"><tr><td>${tex.inline(String.raw`F_s = -k\Delta x`)}</td><td>berlawanan arah Δx; <i>k</i> dalam N/m</td></tr><tr><td>${tex.inline(String.raw`U_s = \tfrac12 k\Delta x^2`)}</td><td>tenaga tersimpan</td></tr></table>
      <p>Dengan <i>k</i> = ${M.SPRING.k} N/m, bongkah ${f(M.SPRING.m, 1)} kg (<i>K</i> = ${f(M.SPRING.E, 1)} J) berhenti pada Δ<i>x</i> = ${f(XS)} m: semua ${f(M.SPRING.E, 1)} J disimpan, kemudian dipulangkan. Kerja ialah <b>luas di bawah graf daya–sesaran</b>; di bawah <i>kx</i> ia ialah segi tiga, ${tex.inline(String.raw`\tfrac12 \cdot \Delta x \cdot k\Delta x`)}.</p>
      <div class="charts">${chart({ ...R.spring, xlabel: "mampatan Δx (m)", ylabel: "daya spring (N)", cursors: [['spring']], label: "Daya spring melawan mampatan, dengan kawasan berlorek sama dengan tenaga tersimpan",
        under: `<path data-area="spring" style="fill:${BAR_COLORS.U};opacity:.45" d=""/>`, series: [{ pts: [[0, 0], [0.5, M.SPRING.k * 0.5]] }] })}</div>
      <p class="live" id="springlive"></p>
      <p class="hintline">Tanpa geseran. Anak panah: ${SC.spring.F * 100} cm/N. Bar: ${SC.spring.E * 100} cm/J.</p>`,
    cam: { target: [ST.spring - 0.05, 0.6, 0], az: -14, el: 20, dist: 14 }, lit: 'spring', scene: 'spring', look: {},
    fig: "Memampatkan spring",
  },
  {
    kicker: "4.6 · AP Physics C", title: "Kerja oleh daya yang berubah", sub: "luas di bawah F(x)",
    body: `
      <p class="lede">Apabila daya berubah sepanjang laluan, potong laluan kepada jalur nipis, tambah <i>F</i>Δ<i>x</i> bagi setiap jalur, dan biarkan jalur mengecil. Hasil tambahnya menjadi <b>luas di bawah graf F(x)</b>:</p>
      <div class="eq">${tex(String.raw`W = \lim \sum F(x_i)\,\Delta x = \int F(x)\,dx`)}</div>
      <p>Sebuah peti ${f(M.PUSH.m, 1)} kg di atas lantai licin menerima ${tex.inline(String.raw`F = F_0\left(1 - \frac{x}{L}\right)\left(1 + \frac{2x}{L}\right)`)}, ${M.PUSH.F0} N yang susut kepada 0 pada <i>L</i> = ${f(M.PUSH.L, 1)} m. Dengan pengamiran, ${tex.inline(String.raw`W = \tfrac56 F_0 L = ${f(M.PUSH.W, 1)}\ \text{J}`)}, semuanya menjadi tenaga kinetik.</p>
      <div class="charts">${chart({ ...R.push, xlabel: "kedudukan x (m)", ylabel: "tolakan F(x) (N)", cursors: [['push']], label: "Tolakan melawan kedudukan, dengan kawasan sehingga peti berlorek dan enam jalur ditunjukkan dengan garis luar",
        under: `<path data-area="push" style="fill:${COLOR.mid};opacity:.35" d=""/>` + Array.from({ length: 6 }, (_, i) => { const dx = M.PUSH.L / 6, x = i * dx, F = M.pushF(x + dx / 2), X = v => CH.sx(v, R.push.x0, R.push.x1), Y = v => CH.sy(v, R.push.y0, R.push.y1, R.push.h); return `<rect class="trend" x="${X(x)}" y="${Y(F)}" width="${X(dx) - X(0)}" height="${Y(0) - Y(F)}"/>`; }).join(''),
        series: [{ pts: [...samples(60, 0, M.PUSH.L, M.pushF), [R.push.x1, 0]] }] })}</div>
      <p class="hintline">6 jalur (putus-putus) ${f(M.pushStrips(6))} J; 64 jalur ${f(M.pushStrips(64), 3)} J. ${SC.push.F * 100} cm/N.</p>`,
    cam: { target: [ST.push + 0.1, 0.8, 0], az: -12, el: 9, dist: 14.5 }, lit: 'push', scene: 'push', look: {},
    fig: "Kerja ialah luas di bawah F(x)",
  },
  {
    kicker: '4.7', title: "Keabadian tenaga", sub: "tenaga mekanik kekal malar",
    body: `
      <p class="lede">Tenaga mekanik, <i>E</i> = <i>K</i> + <i>U</i><sub>g</sub> + <i>U</i><sub>s</sub>, kekal sama apabila tiada geseran atau seretan.</p>
      <div class="eq">${tex(String.raw`U_{g0} + U_{s0} + K_0 = U_{gf} + U_{sf} + K_f`)}</div>
      <p>Sebuah bandul ${f(M.PEND.m, 1)} kg pada tali ${f(M.PEND.L, 1)} m dilepaskan pada ${M.PEND.deg0}°. Di hujung ayunan, semuanya <i>U</i><sub>g</sub>, ${f(M.PEND.E)} J. Di bawah, semuanya <i>K</i>, pada ${f(Math.sqrt(2 * M.PEND.E / M.PEND.m))} m/s. Tali menarik serenjang dengan gerakan dan tidak melakukan kerja. Petua: cari sebutan sifar dahulu (<i>v</i> = 0 di hujung, Δ<i>y</i> = 0 di bawah).</p>
            <div class="charts">${barChart('pend', [['K', 'K', BAR_COLORS.K], ['U', "U<tspan dy=\"3\" font-size=\"8\">g</tspan>", BAR_COLORS.U], ['E', 'E', BAR_COLORS.E]], M.PEND.E)}</div>
      <p class="hintline">Klik bandul untuk membahagikan beratnya. Anak panah: ${SC.pendulum.F * 100} cm/N. Bar: ${SC.pendulum.E * 100} cm/J.</p>`,
    cam: { target: [ST.pendulum + 0.7, 1.8, 0], az: -10, el: 6, dist: 14 }, lit: 'pendulum', scene: 'pendulum', look: {},
    fig: "K dan U bertukar ganti",
  },
  {
    kicker: "4.8 · AP Physics C", title: "Daya daripada tenaga keupayaan", sub: "negatif kecerunan U",
    body: `
      <p class="lede">Oleh sebab ${tex.inline(String.raw`dW = F\,dx = -dU`)}, daya konservatif ialah <b>negatif kecerunan</b> <i>U</i>(<i>x</i>): ia menghala ke bawah cerun, dan sifar di tempat <i>U</i> mendatar.</p>
      <div class="eq">${tex(String.raw`F_x = -\frac{dU}{dx}`)}</div>
      <p>Sebiji manik ${f(M.BEAD.m)} kg pada wayar licin, <i>x</i> diukur sepanjang wayar: <i>U</i> = <i>mgh</i>(<i>x</i>).</p>
      <div class="charts">${chart({ ...R.beadU, xlabel: "x di sepanjang dawai (m)", ylabel: "U (J) dan tangennya", cursors: [['beadU']], label: "Tenaga keupayaan sepanjang wayar, dengan tangen pada manik",
        under: `<line data-tangent="bead" class="curve" style="stroke:${COLOR.red};stroke-width:1.3"/>`,
        series: [{ cls: 'trend', pts: [[0, M.BEAD.E], [R.beadU.x1, M.BEAD.E]], tag: [5.3, M.BEAD.E - 0.55, 'E'] }, { pts: samples(120, 0, M.BEAD.len, M.beadU) }] })}
        ${chart({ ...R.beadF, zero: true, xlabel: "x di sepanjang dawai (m)", ylabel: "F = −dU/dx (N)", cursors: [['beadF']], label: "Daya di sepanjang dawai",
        series: [{ pts: samples(120, 0, M.BEAD.len, M.beadF) }], marks: [[M.BEAD.stable, 0, 'stable', -16, 14], [M.BEAD.unstable, 0, 'unstable', 6, -6]] })}</div>
      <p class="hintline">Klik manik untuk melihat tangen. ${SC.bead.F * 100} cm/N.</p>`,
    cam: { target: [ST.bead - 0.1, 0.85, 0], az: -10, el: 8, dist: 14.5 }, lit: 'bead', scene: 'bead', look: {},
    fig: "Menuruni cerun pada graf U",
  },
  {
    kicker: "4.9 · AP Physics C", title: "Gambar rajah tenaga", sub: "titik pusingan dan keseimbangan",
    body: `
      <p class="lede">Lukis garis pada tenaga jumlah <i>E</i>: jurang di atas <i>U</i>(<i>x</i>) ialah <i>K</i>. Zarah berpatah balik pada <b>titik balik</b>, iaitu di mana <i>U</i> = <i>E</i>.</p>
      <table class="data eqs"><tr><td>stabil</td><td>U minimum, ${tex.inline(String.raw`U'' > 0`)}: F menolak balik</td></tr><tr><td>tidak stabil</td><td>U maksimum, ${tex.inline(String.raw`U'' < 0`)}: F menolak menjauh (bonggol)</td></tr><tr><td>neutral</td><td>U mendatar: tiada daya (hujung kanan wayar)</td></tr></table>
      <p>Satu atom ringan terikat pada satu atom berat, pada <i>E</i> = ${f(M.BOND.E / M.EV, 1)} eV. Berhampiran dasar, telaga bertindak sebagai spring, <i>k</i> = <i>U</i>″:</p>
      <div class="eq">${tex(String.raw`\omega^2 = \frac{U''(x_0)}{m} \;\rightarrow\; T = ${f(2 * Math.PI / M.BOND.w * 1e15, 1)}\ \text{fs}`)}</div>
      <div class="charts">${chart({ ...R.bondU, xlabel: "pemisahan r (nm)", ylabel: "U (eV)", cursors: [['bondU']], zero: true, label: "Tenaga keupayaan ikatan dengan garis tenaga jumlah dan titik balik",
        series: [{ cls: 'trend', pts: [[R.bondU.x0, M.BOND.E / M.EV], [R.bondU.x1, M.BOND.E / M.EV]], tag: [0.315, M.BOND.E / M.EV + 0.06, 'E'] }, { pts: samples(120, 0.1355, R.bondU.x1, r => M.bondU(r * 1e-9) / M.EV) }],
        marks: [[M.BOND.r1 * 1e9, M.BOND.E / M.EV, 'turn', -32, 4], [M.BOND.r2 * 1e9, M.BOND.E / M.EV, 'turn', 6, 14]] })}</div>
      <p class="hintline">Dilukis 0.1 nm = 1 m, <i>F</i> ${SC.bond.F * 100} cm/nN, ${(() => { const [a, e] = (1 / (M.SLOW * M.BOND.tscale)).toExponential(1).split('e+'); return `${a}×10<sup>${e}</sup>`; })()}× lebih perlahan.</p>`,
    cam: { target: [ST.bond - 0.45, 1.25, 0], az: -10, el: 6, dist: 12.5 }, lit: 'bond', scene: 'bond', look: {},
    fig: "Zarah dalam telaga keupayaan",
  },
  {
    kicker: '4.10', title: "Apabila tenaga tidak abadi", sub: "geseran menukar tenaga kepada haba",
    body: `
      <p class="lede">Geseran dan seretan ialah daya <b>perintang</b>. Daya ini menghala melawan gerakan, jadi kerjanya sentiasa negatif. Tenaga mekanik yang dikeluarkannya menjadi tenaga haba.</p>
      <div class="eq">${tex(String.raw`E_\text{mech,i} = E_\text{mech,f} + |W_\text{resistive}|`)}</div>
      <p>Bongkah ${f(M.SLIDE.m, 1)} kg menggelongsor ke atas lantai kasar pada ${f(M.SLIDE.v0, 1)} m/s. Dengan μ<sub>k</sub> = ${f(M.SLIDE.mu)}, geseran ialah <i>f</i> = μ<sub>k</sub><i>mg</i> = ${f(M.SLIDE.f)} N. Ia berhenti selepas ${f(M.SLIDE.d)} m: |<i>W</i><sub>f</sub>| = <i>f</i>·<i>d</i> = ${f(M.SLIDE.E, 1)} J, iaitu semua <i>K</i>nya. <i>E</i><sub>mek</sub> jatuh kepada sifar; jumlahnya, termasuk haba, tidak pernah berubah.</p>
      <div class="charts">${chart({ ...R.slide, xlabel: "jarak gelongsor (m)", ylabel: "tenaga (J)", cursors: [['slideK', BLUE], ['slideT', GREY]], label: "Tenaga kinetik dan tenaga haba melawan jarak",
        series: [{ cls: 'trend', pts: [[0, M.SLIDE.E], [M.SLIDE.d, M.SLIDE.E]], tag: [0.85, M.SLIDE.E - 0.2, 'total'] }, { color: BLUE, pts: [[0, M.SLIDE.E], [M.SLIDE.d, 0]], tag: [0.2, 11.5, 'K'] }, { color: GREY, pts: [[0, 0], [M.SLIDE.d, M.SLIDE.E]], tag: [1.45, 8.0, 'thermal'] }] })}</div>
      <p class="hintline">Klik bongkah. Anak panah: ${SC.slide.F * 100} cm/N. Bar: ${SC.slide.E * 100} cm/J.</p>`,
    cam: { target: [ST.slide + 0.3, 0.55, 0], az: -16, el: 12, dist: 14 }, lit: 'slide', scene: 'slide', look: {},
    fig: "Tenaga kinetik menjadi haba",
  },
  {
    kicker: '4.11', title: "Kuasa", sub: "kadar kerja dilakukan",
    body: `
      <p class="lede"><b>Kuasa</b> ialah kadar melakukan kerja, atau menukar tenaga daripada satu bentuk kepada bentuk lain. Ia diukur dalam watt: 1 W = 1 J/s, dan 1 kuasa kuda = ${M.HP} W.</p>
      <div class="eq">${tex(String.raw`P = \frac{W}{t} = \frac{F\Delta x}{t} = Fv`)}</div>
      <p>Kedua-dua peti ${M.LIFT.m} kg naik ${f(M.LIFT.h, 1)} m pada laju malar, jadi setiap tali menarik dengan <i>T</i> = <i>mg</i> = ${f(M.LIFT.W, 0)} N dan melakukan ${f(M.LIFT.work, 0)} J. Yang laju mengambil masa ${f(M.LIFT.tFast, 1)} s: ${f(M.LIFT.Pfast, 0)} W. Yang perlahan mengambil masa ${f(M.LIFT.tSlow, 1)} s: ${f(M.LIFT.Pslow, 0)} W. Kerja sama, kuasa dua kali ganda. Jika laju dan masa diberi, ${tex.inline(String.raw`P = \frac{\Delta E}{t}`)} selalunya paling cepat.</p>
            <div class="charts">${chart({ ...R.lift, xlabel: "masa (s)", ylabel: "kerja yang dilakukan (J)", cursors: [['liftF'], ['liftS']], label: "Kerja melawan masa, cepat dan perlahan",
        series: [{ pts: [[0, 0], [M.LIFT.tFast, M.LIFT.work], [4.2, M.LIFT.work]], tag: [0.25, 160, "cepat: kecerunan 98 W"] }, { cls: 'trend', pts: [[0, 0], [M.LIFT.tSlow, M.LIFT.work]], tag: [2.45, 95, "perlahan: 49 W"] }] })}</div>
      <p class="hintline">Permulaan dan pemberhentian singkat diabaikan. Anak panah: ${SC.lift.F * 100} cm bagi setiap newton.</p>`,
    cam: { target: [ST.lift, 1.7, 0], az: -12, el: 6, dist: 14 }, lit: 'lift', scene: 'lift', look: {},
    fig: "Kerja sama, separuh masa",
  },
];

// ---------- click a scene: what it breaks into ----------
export const PLATES = {
  pull: { text: `Tarikan terbahagi kepada dua bahagian (kelabu). <i>F</i> kos θ selari dengan sesaran dan melakukan semua kerja. <i>F</i> sin θ menghala tegak ke atas, pada 90° terhadap gerakan, dan tidak melakukan kerja: ia hanya menjadikan tolakan lantai ke atas lebih kecil. Kerja oleh tali sama dengan tenaga kinetik kotak, kerana tiada daya lain yang melakukan kerja.`,
    facts: s => { const r = M.pull(s.pull.t); return [["F cos θ (sepanjang Δx)", `${f(M.PULL.Fx)} N`], ["F sin θ (serenjang)", `${f(M.PULL.Fy)} N, tiada kerja`], ["Δx", `${f(r.x)} m`], ["W = F Δx cos θ", `${f(r.W)} J`], ["K = ½mv²", `${f(r.K)} J`]]; } },
  toss: { text: `Perhatikan sudut di antara berat dan halaju. Semasa naik, keduanya berlawanan arah (180°): kerja yang dilakukan oleh graviti adalah negatif dan bar K mengecil. Semasa turun, keduanya searah (0°): kerja adalah positif dan K bertambah semula. Pada setiap ketika, K = K<sub>0</sub> + W<sub>g</sub>.`,
    facts: s => { const r = M.toss(s.toss.t); return [['height', `${f(r.y)} m`], ['velocity', `${f(r.v)} m/s`], ["W oleh graviti setakat ini", `${f(r.Wg)} J`], ["K = K₀ + W_g", `${f(M.toss(0).K)} + (${f(r.Wg)}) = ${f(r.K)} J`]]; } },
  whirl: { text: `Detik-detik terdahulu, berjarak suku pusingan: pada setiap detik, tegangan (ke arah pasak) dan halaju (sepanjang bulatan) bertemu pada 90°. Bagi sebarang langkah kecil, sesaran adalah sepanjang <b>v</b>, jadi T·Δx·cos 90° = 0. Berat dan tolakan meja adalah menegak dan juga tidak melakukan kerja.`,
    facts: () => [["tegangan T", `${f(M.WHIRL.T)} N`], ["sudut antara T dan v", '90°'], ["kerja oleh T", "0 J"], ['speed', `${f(M.WHIRL.v)} m/s, malar`], ['K', `${f(M.WHIRL.K)} J, malar`]] },
  car: { text: `Berat dan daya normal adalah menegak, pada 90° kepada gerakan, jadi keduanya tidak melakukan kerja dan diketepikan. Satu-satunya daya sepanjang Δx ialah tolakan jalan, dan ia juga daya paduan (merah). Kerjanya, F·Δx, ialah keseluruhan perubahan tenaga kinetik.`,
    facts: s => { const r = M.car(s.car.t); return [["F (jalan, ke depan)", `${f(M.CAR.F / 1000)} kN`], ["Δx", `${f(r.x)} m`], ["W_net = F Δx", `${f(r.Wnet / 1000)} kJ`], ['v', `${f(r.v)} m/s`], ["K = ½mv²", `${f(r.K / 1000)} kJ`]]; } },
  drop: { text: `Alihkan sifar ke atas hingga ${f(M.DROP.ref2, 1)} m dan setiap nilai U<sub>g</sub> berkurang sebanyak mg × ${f(M.DROP.ref2, 1)} = ${f(M.DROP.m * M.G * M.DROP.ref2)} J. Di bawah sifar yang baharu, U<sub>g</sub> adalah negatif. Tetapi <i>perubahan</i> U<sub>g</sub> semasa jatuh adalah sama, jadi laju yang anda ramalkan adalah sama. Pilih sifar yang menjadikan pengiraan paling mudah.`,
    facts: s => { const r = M.drop(s.drop.t), m = M.DROP.m * M.G; return [['height', `${f(r.y)} m`], ["U_g, sifar di tanah", `${f(r.U)} J`], [`U_g, sifar pada ${f(M.DROP.ref2, 1)} m`, `${f(m * (r.y - M.DROP.ref2))} J`], ["ΔU_g sejak dilepaskan", `${f(r.U - M.DROP.E)} J sama ada cara`], ['K', `${f(r.K)} J`]]; } },
  spring: { text: `Anak panah kelabu ialah mampatan Δx, diukur dari panjang asal spring. Daya spring F<sub>s</sub> = −kΔx menghala ke arah bertentangan. Apabila bongkah menjadi perlahan, bar K-nya kosong ke dalam bar U<sub>s</sub>; pada mampatan penuh semuanya ialah U<sub>s</sub>. Jumlahnya tidak pernah berubah.`,
    facts: s => { const r = M.spring(s.spring.t); return [["mampatan Δx", `${f(r.x, 3)} m`], ["F_s = −kΔx", `${f(r.F)} N`], ["U_s = ½kΔx²", `${f(r.U)} J`], ["K = ½mv²", `${f(r.K)} J`], ["K + U_s", `${f(r.K + r.U)} J`]]; } },
  push: { text: `Luas di bawah F(x) dipecahkan kepada ${6} jalur. Setiap satu ialah F(x<sub>i</sub>)·Δx, kerja dalam satu langkah pendek apabila tolakan hampir tidak berubah. Jumlahnya, ${f(M.pushStrips(6))} J, sudah hampir dengan kamiran, ${f(M.PUSH.W)} J; jalur yang lebih nipis merapatkan jurang itu. Lantai adalah rata dan licin, jadi berat dan daya normal tidak melakukan kerja dan luas itu semuanya tenaga kinetik.`,
    facts: s => { const r = M.push(s.push.t); return [['x', `${f(r.x)} m`], ['F(x)', `${f(r.F)} N`], ["W = ∫F dx setakat ini", `${f(r.W)} J`], ["K = ½mv²", `${f(r.K)} J`], ["jumlah 6 jalur, seluruh tolakan", `${f(M.pushStrips(6))} J`], ["∫₀ᴸ F dx", `${f(M.PUSH.W)} J`]]; } },
  bead: { text: `Garis putus-putus ialah tangen kepada dawai. Graviti terbahagi kepada satu bahagian sepanjang dawai, mg sin θ, dan satu bahagian melintanginya, yang ditampung oleh tolakan dawai. Memandangkan U = mgh dan dh/dx = sin θ sepanjang dawai, bahagian sepanjangnya tepat −dU/dx. Di dasar lembah dan puncak bukit, tangen adalah mendatar: tiada daya, keseimbangan.`,
    facts: s => { const r = M.bead(s.bead.t); return [["x di sepanjang dawai", `${f(r.x)} m`], ["U = mgh", `${f(r.U)} J`], ["dU/dx (kecerunan)", `${f(r.slope)} J/m`], ["F = −dU/dx", `${f(r.F)} N`], ["K + U", `${f(r.K + r.U, 3)} J`]]; } },
  bond: { text: `Ikatan ini ialah model Lennard-Jones, U = ε[(r<sub>0</sub>/r)¹² − 2(r<sub>0</sub>/r)⁶], r<sub>0</sub> = ${f(M.BOND.r0 * 1e9)} nm; atom berat hampir tidak bergerak. Bayang-bayang menandakan titik pusingan, tempat U = E dan atom berhenti. Parabola putus-putus biru ialah ½k(r − r<sub>0</sub>)² dengan k = U″(r<sub>0</sub>) = ${f(M.BOND.k, 0)} N/m: ia sepadan dengan dasar telaga, sebab itu getaran kecil ialah gerakan harmonik ringkas dengan ω² = U″/m. Lebih tinggi, telaga sebenar adalah tidak simetri, curam di dalam dan landai di luar, jadi ayunan ini lebih perlahan dan lebih lama dalam keadaan terregang.`,
    facts: s => { const r = M.bond(s.bond.t); return [['r', `${f(r.r * 1e9, 4)} nm`], ['U', `${f(r.U / M.EV, 3)} eV`], ["K = E − U", `${f(r.K / M.EV, 3)} eV`], ["F = −dU/dr", `${f(r.F * 1e9)} nN`], ["k = U″(r₀)", `${f(M.BOND.k, 0)} N/m`], ["T kecil / ayunan ini", `${f(2 * Math.PI / M.BOND.w * 1e15)} / ${f(M.BOND.period * 1e15)} fs`]]; } },
  pendulum: { text: `Berat terbahagi kepada mg sin θ, sepanjang lintasan, dan mg cos θ, sepanjang tali. Hanya mg sin θ melakukan kerja: ia memperlahankan ladung semasa naik dan memecutkannya semasa turun. Tegangan dan mg cos θ adalah melintangi gerakan dan tidak melakukan kerja, itulah sebabnya K + U<sub>g</sub> kekal tetap.`,
    facts: s => { const r = M.pendulum(s.pendulum.t); return [["sudut θ", `${f(r.th * 180 / Math.PI, 1)}°`], ["mg sin θ (di sepanjang lintasan)", `${f(r.Ftan)} N`], ["tegangan T", `${f(r.T)} N, tiada kerja`], ['K', `${f(r.K)} J`], ['U_g', `${f(r.U)} J`], ["K + U_g", `${f(r.K + r.U)} J`]]; } },
  slide: { text: `Berat dan daya normal tidak melakukan kerja dan diketepikan. Geseran ialah satu-satunya daya sepanjang gerakan, dan ia menghala ke belakang: θ = 180°, jadi kerjanya −f·Δx. Kerja negatif itu tepat sama dengan tenaga kinetik yang hilang, dan ia muncul semula sebagai haba dalam bongkah dan lantai.`,
    facts: s => { const r = M.slide(s.slide.t); return [["geseran f = μk mg", `${f(M.SLIDE.f)} N`], ["Δx", `${f(r.x)} m`], ["W_f = −f Δx", `${f(r.Wf)} J`], ['K', `${f(r.K)} J`], ["tenaga haba", `${f(r.Eth)} J`], ["K + haba", `${f(r.K + r.Eth)} J`]]; } },
  lift: { text: `Anak panah kelabu ialah kenaikan Δy setiap peti. Pada laju seragam, tarikan tali sama dengan berat, jadi setiap tali melakukan W = mgΔy. Ketinggian yang sama bermakna kerja yang sama; peti yang lebih laju sampai dalam separuh masa, jadi talinya menghasilkan kuasa dua kali ganda.`,
    facts: s => { const a = M.lift(s.lift.t, M.LIFT.vFast), b = M.lift(s.lift.t, M.LIFT.vSlow); return [["T = mg", `${f(M.LIFT.W, 1)} N`], ["cepat: kerja setakat ini", `${f(a.W, 0)} J, P ${f(a.P, 0)} W`], ["perlahan: kerja setakat ini", `${f(b.W, 0)} J, P ${f(b.P, 0)} W`], ["P = Fv (cepat)", `${f(M.LIFT.W, 0)} × ${f(M.LIFT.vFast, 1)} = ${f(M.LIFT.Pfast, 0)} W`]]; } },
};
