// Chapter 2, page by page (after the AP Physics 1 organizer, Unit 3). Text and a chart on the
// left page; on the right, the camera, the lit scene and what is shown. Numbers from model.js.
import * as M from './model.js';
import { STATIONS, KN_SCALE, F_SCALE, TUG_SCALE, DRAG_SCALE, HONEY_SCALE } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 2) => (x < 0 ? '−' : '') + Math.abs(x).toFixed(n);
const at = (k, dy = 0.5) => [STATIONS[k], dy, 0];
const TG = M.TUG, BD = M.BOARD, DR = M.DRAG, HN = M.HONEY;

// ---------- small SVG charts for the left page ----------
const W = 420, H = 170, P = { l: 44, r: 14, t: 16, b: 30 };
function chart({ x0, x1, y0, y1, series, xlabel, ylabel, marks = [], cursor, label }) {
  const sx = x => P.l + (x - x0) / (x1 - x0) * (W - P.l - P.r), sy = y => P.t + (1 - (y - y0) / (y1 - y0)) * (H - P.t - P.b);
  const paths = series.map(s => `<path class="${s.cls || 'curve'}" d="${s.pts.map(([x, y], i) => `${i ? 'L' : 'M'}${sx(x).toFixed(1)},${sy(y).toFixed(1)}`).join('')}"/>` + (s.tag ? `<text class="lab" x="${sx(s.tag[0]) + 4}" y="${sy(s.tag[1]) - 6}">${s.tag[2]}</text>` : '')).join('');
  const mk = marks.map(([x, y, t]) => `<circle class="mark" cx="${sx(x)}" cy="${sy(y)}" r="3.5"/><text class="ax" x="${sx(x) + 6}" y="${sy(y) + 14}">${t}</text>`).join('');
  return `<svg class="chart" viewBox="0 0 ${W} ${H}" role="img" aria-label="${label}">
    <rect class="frame" x="${P.l}" y="${P.t}" width="${W - P.l - P.r}" height="${H - P.t - P.b}"/>${paths}${mk}
    <text class="ax" x="${P.l - 6}" y="${sy(y1) + 4}" text-anchor="end">${y1}</text><text class="ax" x="${P.l - 6}" y="${sy(y0) + 4}" text-anchor="end">${String(y0).replace('-', '−')}</text>
    <text class="ax" x="${P.l}" y="${H - 9}">${x0}</text><text class="ax" x="${W - P.r}" y="${H - 9}" text-anchor="end">${x1}</text>
    <text class="lab" x="${P.l + 6}" y="${P.t + 13}">${ylabel}</text><text class="ax" x="${(P.l + W - P.r) / 2}" y="${H - 9}" text-anchor="middle">${xlabel}</text>
    ${cursor ? `<circle class="cursor" r="4.5" data-cursor="${cursor}"/>` : ''}
  </svg>`;
}
export const CH = { sx: (x, x0, x1) => P.l + (x - x0) / (x1 - x0) * (W - P.l - P.r), sy: (y, y0, y1) => P.t + (1 - (y - y0) / (y1 - y0)) * (H - P.t - P.b) };

const frictionChart = chart({
  x0: 0, x1: 12, y0: 0, y1: 12, xlabel: "gaya yang diberikan (N)", ylabel: "gaya gesek (N)", cursor: 'friction', label: "Gaya gesek terhadap gaya yang diberikan",
  series: [{ pts: [[0, 0], [M.F_SMAX, M.F_SMAX]], tag: [2.2, 2.2, "statis: f = F"] }, { pts: [[M.F_SMAX, M.F_K], [12, M.F_K]], tag: [5.6, M.F_K - 1.6, "kinetik: μk·FN →"] }, { cls: 'trend', pts: [[M.F_SMAX, M.F_SMAX], [M.F_SMAX, M.F_K]] }],
  marks: [[M.F_SMAX, M.F_SMAX, `${f(M.F_SMAX)} N`]],
});

export const PAGES = [
  {
    kicker: "Bab 2", title: "Hukum Newton", sub: "apa yang mengubah gerak",
    body: `
      <p class="lede">Kinematika menjelaskan gerak. Dinamika menerangkan penyebabnya: <b>gaya</b> adalah dorongan atau tarikan, dan gaya-gayalah yang mengubah gerak.</p>
      <p>Gaya adalah vektor, digambar sebagai anak panah dari pusat benda. 1 newton adalah gaya yang memberi massa 1 kg percepatan 1 m/s². Balok ${f(M.M1, 1)} kg ini mengalami dua gaya:</p>
      <table class="data">
        <tr><th>gaya</th><th>simbol</th><th>di sini</th></tr>
        <tr><td>berat (gravitasi)</td><td>${tex.inline(String.raw`F_\text{g} = mg`)}</td><td>${f(M.W1, 1)} N ke bawah</td></tr>
        <tr><td>normal (bidang)</td><td><i>F</i><sub>N</sub></td><td>${f(M.FN, 1)} N ke atas</td></tr>
        <tr><td>tegangan (tali)</td><td><i>T</i></td><td>—</td></tr>
        <tr><td>gesekan</td><td><i>f</i></td><td>—</td></tr>
        <tr><td>hambatan (udara)</td><td><i>F</i><sub>d</sub></td><td>—</td></tr>
      </table>
      <p>Selalu mulai dengan menggambar <b>diagram benda bebas</b>: benda sebagai titik, setiap gaya padanya sebagai anak panah. Klik balok untuk melihatnya.</p>`,
    cam: { target: at('rest', 0.45), az: -30, el: 12, dist: 9 }, lit: 'rest', scene: 'rest', look: {},
    fig: "Sebuah balok diam",
  },
  {
    kicker: '2.1', title: "Tegangan tali", sub: "tali hanya dapat menarik",
    body: `
      <p class="lede"><b>Tegangan tali</b> <i>T</i> adalah tarikan tali, searah tali. Tali hanya dapat menarik, tidak pernah mendorong.</p>
      <p>Di kiri, balok ${f(M.M1, 1)} kg tergantung pada satu tali. Balok dalam keseimbangan, sehingga <i>T</i> = <i>mg</i> = ${f(M.W1, 1)} N.</p>
      <p>Di kanan, dua tali membagi beban. Hanya komponen vertikalnya yang menahan balok, sehingga 2<i>T</i> sin θ = <i>mg</i> dan</p>
      <div class="eq">${tex(String.raw`T = \frac{mg}{2\sin\theta}`)}</div>
      <p>Saat tali makin mendatar, θ mengecil dan tegangan membesar: ${f(M.tension2(70), 1)} N pada 70°, ${f(M.tension2(30), 1)} N pada 30°, ${f(M.tension2(20), 1)} N pada 20°. Itulah sebabnya tali jemuran tidak pernah bisa ditarik lurus sempurna. Komponen horizontalnya saling meniadakan.</p>
      <div class="charts">${chart({ x0: 10, x1: 90, y0: 0, y1: 60, xlabel: "sudut tali θ (°)", ylabel: "tegangan pada setiap tali (N)", cursor: 'tension', label: "Tegangan tali terhadap sudut tali",
        series: [{ pts: Array.from({ length: 41 }, (_, i) => { const d = 12 + i * 1.95; return [d, Math.min(M.tension2(d), 60)]; }) }] })}</div>
      <p class="hintline">Klik tali untuk menguraikan tiap tegangan menjadi komponen-komponennya.</p>`,
    cam: { target: [STATIONS.tension, 1.5, 0], az: -10, el: 5, dist: 11 }, lit: 'tension', scene: 'tension', look: {},
    fig: "Satu tali, lalu dua tali",
  },
  {
    kicker: '2.2', title: "Hukum pertama", sub: "inertia",
    body: `
      <p class="lede">Benda diam tetap diam, dan benda yang bergerak lurus tetap bergerak dengan kecepatan yang sama, kecuali jika ada <b>gaya total</b> tak nol yang bekerja padanya.</p>
      <p>Balok ini meluncur pada permukaan licin dengan laju ${f(M.V_GLIDE, 1)} m/s. Berat dan gaya normalnya saling meniadakan, sehingga Σ<i>F</i> = 0 dan tidak ada yang mengubah geraknya. Bayangan stroboskop berjarak sama.</p>
      <p><b>Keseimbangan</b> berarti Σ<i>F</i> = 0. Itu termasuk bergerak dengan kecepatan konstan, bukan hanya diam. Tidak diperlukan apa pun untuk <i>mempertahankan</i> geraknya.</p>
      <div class="charts">${chart({ x0: 0, x1: 2.4, y0: 0, y1: 3.6, xlabel: "waktu (s)", ylabel: "posisi (m)", label: "Posisi terhadap waktu: garis lurus", series: [{ pts: [[0, 0], [2.4, 3.6]] }] })}</div>`,
    cam: { target: at('glide', 0.45), az: -18, el: 14, dist: 12 }, lit: 'glide', scene: 'glide', look: {},
    fig: "Kecepatan konstan, gaya total nol",
  },
  {
    kicker: '2.3', title: "Penerbangan mendatar", sub: "bergerak, tetapi dalam keadaan setimbang",
    body: `
      <p class="lede">Pesawat ${M.PLANE.m} kg terbang mendatar dengan laju tetap ${M.PLANE.v} m/s, lurus. Kecepatannya tidak berubah, sehingga menurut hukum pertama gaya totalnya nol.</p>
      <table class="data">
        <tr><td>gaya angkat (ke atas, dari sayap)</td><td>${(M.PLANE.L / 1000).toFixed(2)} kN</td></tr>
        <tr><td>berat (ke bawah)</td><td>${(M.PLANE.W / 1000).toFixed(2)} kN</td></tr>
        <tr><td>gaya dorong (ke depan, dari baling-baling)</td><td>${(M.PLANE.T / 1000).toFixed(2)} kN</td></tr>
        <tr><td><b>hambatan</b> (ke belakang, dari udara)</td><td>${(M.PLANE.D / 1000).toFixed(2)} kN</td></tr>
      </table>
      <p><b>Hambatan</b> adalah gaya yang dikerjakan fluida melawan gerak benda di dalamnya. Besarnya naik seiring laju, kira-kira sebesar ${tex.inline(String.raw`F_\text{d} = \tfrac12 D\rho Av^2`)} (<i>D</i> koefisien hambatan, <i>A</i> luas penampang yang menghadap aliran). Mesin tidak perlu menjaga pesawat tetap bergerak; mesin perlu meniadakan hambatan.</p>
      <p class="hintline">Di sini anak panah digambar ${(KN_SCALE * 100).toFixed(0)} cm per kilonewton.</p>`,
    cam: { target: [STATIONS.plane, 3.0, 0], az: -26, el: 9, dist: 34 }, lit: 'plane', scene: 'plane', look: {},
    fig: "Gaya angkat = berat, gaya dorong = hambatan",
  },
  {
    kicker: '2.4', title: "Hukum kedua", sub: "ΣF = ma",
    body: `
      <p class="lede">Gaya total menyebabkan percepatan searah gaya itu, sebesar ${tex.inline(String.raw`\frac{\Sigma F}{m}`)}.</p>
      <p>Kedua balok mendapat dorongan yang sama, ${f(M.PUSH, 1)} N, pada permukaan licin. Balok ${f(M.M1, 1)} kg dipercepat sebesar ${f(M.A1, 1)} m/s². Balok ${f(M.M2, 1)} kg, dengan massa dua kali lipat, mendapat setengahnya: ${f(M.A2, 1)} m/s².</p>
      <p>Gaya lebih besar, percepatan lebih besar. Massa lebih besar, percepatan lebih kecil.</p>
      <div class="charts">${chart({ x0: 0, x1: 12, y0: 0, y1: 6, xlabel: "gaya total (N)", ylabel: "percepatan (m/s²)", label: "Percepatan terhadap gaya total untuk 2 kg dan 4 kg", series: [{ pts: [[0, 0], [12, 6]], tag: [9, 4.5, "2 kg"] }, { pts: [[0, 0], [12, 3]], tag: [9.6, 2.4, "4 kg"] }], marks: [[M.PUSH, M.A1, '3.0'], [M.PUSH, M.A2, '1.5']] })}</div>`,
    cam: { target: [STATIONS.second + 1.2, 0.4, 0], az: -22, el: 20, dist: 12 }, lit: 'second', scene: 'second', look: {},
    fig: "Gaya 6.0 N yang sama pada benda 2 kg dan 4 kg",
  },
  {
    kicker: '2.5', title: "Apa yang mendorong mobil?", sub: "jalanlah yang mendorong",
    body: `
      <p class="lede">Mesin memutar roda, tetapi mesin adalah bagian dari mobil, dan tidak ada benda yang dapat mendorong dirinya sendiri. Gaya ke depan pada mobil berasal dari <b>jalan</b>: gesekan statis pada ban.</p>
      <p>Ban mendorong jalan ke belakang. Menurut hukum ketiga, jalan mendorong ban ke depan, di sini sebesar ${f(M.CAR.F / 1000, 1)} kN. Ban tidak selip, jadi ini gesekan <i>statis</i>, meskipun mobil bergerak.</p>
      <p>Hambatan udara mendorong ke belakang dan membesar menurut <i>v</i>²: hanya ${f(M.car(M.CAR.run).D, 0)} N pada ${f(M.car(M.CAR.run).v, 1)} m/s, tetapi ${f(M.CAR.k * 30 * 30, 0)} N pada kecepatan jalan tol (30 m/s). Gaya total, dan juga percepatan, mengecil saat mobil makin cepat.</p>
      <div class="charts">${chart({ x0: 0, x1: 3.2, y0: 0, y1: 10, xlabel: "waktu (s)", ylabel: "laju (m/s)", cursor: 'car', label: "Laju mobil terhadap waktu",
        series: [{ pts: Array.from({ length: 33 }, (_, i) => [i * 0.1, M.car(i * 0.1).v]) }] })}</div>
      <p class="hintline">Anak panah: ${(KN_SCALE * 100).toFixed(0)} cm per kilonewton.</p>`,
    cam: { target: [STATIONS.car + 0.5, 1.2, 0], az: -20, el: 14, dist: 36 }, lit: 'car', scene: 'car', look: {},
    fig: "Gesekan ke depan, hambatan ke belakang",
  },
  {
    kicker: '2.6', title: "Gaya gesek", sub: "statis, lalu kinetik",
    body: `
      <p class="lede">Pada lantai kasar, dorongan bertambah tetap, ${f(M.RAMP, 1)} N setiap detik. Mula-mula balok tidak bergerak: <b>gesekan statis</b> sama persis dengan dorongan.</p>
      <p>Gesekan statis punya batas, μ<sub>s</sub><i>F</i><sub>N</sub> = ${f(M.MU_S)} × ${f(M.FN, 1)} = ${f(M.F_SMAX)} N. Jika didorong lebih kuat, balok terlepas. <b>Gesekan kinetis</b> lalu mengambil alih pada nilai yang lebih kecil dan tetap, μ<sub>k</sub><i>F</i><sub>N</sub> = ${f(M.F_K)} N, berapa pun dorongannya. Anak panah merah, gaya total, baru muncul setelah dorongan menang.</p>
      <div class="charts">${frictionChart}</div>`,
    cam: { target: [STATIONS.friction + 0.4, 0.45, 0], az: -26, el: 13, dist: 9 }, lit: 'friction', scene: 'friction', look: {},
    fig: "Dorongan yang bertambah besar pada lantai kasar",
  },
  {
    kicker: '2.7', title: "Hukum ketiga", sub: "gaya selalu berpasangan",
    body: `
      <p class="lede">Jika A mendorong B, B mendorong A dengan gaya yang sama besar dan berlawanan arah, pada saat yang sama.</p>
      <p>Dorongan ${f(M.PUSH, 1)} N menggerakkan kedua balok bersama dengan percepatan ${f(M.A_PAIR, 1)} m/s². Agar B (${f(M.M2, 1)} kg) mendapat percepatan itu, A harus mendorongnya dengan ${f(M.CONTACT, 1)} N. B mendorong balik A dengan ${f(M.CONTACT, 1)} N, sehingga gaya total pada A adalah ${f(M.PUSH - M.CONTACT, 1)} N, tepat sama dengan ${f(M.M1, 1)} kg × ${f(M.A_PAIR, 1)} m/s².</p>
      <p>Kedua gaya dalam sepasang bekerja pada <b>benda yang berbeda</b>, sehingga tidak pernah saling meniadakan. Berat dan gaya normal <i>bukan</i> pasangan: keduanya bekerja pada balok yang sama. Pasangan dari berat balok adalah balok yang menarik Bumi ke atas.</p>`,
    cam: { target: [STATIONS.third + 0.9, 0.45, 0], az: -24, el: 12, dist: 9 }, lit: 'third', scene: 'third', look: {},
    fig: "A mendorong B, B mendorong A",
  },

  {
    kicker: '2.8', title: "Memilih sistem", sub: "gaya dalam saling meniadakan",
    body: `
      <p class="lede">Gambarlah batas di sekeliling benda mana pun yang kamu pilih dan sebut itu <b>sistem</b>. Gaya antarbenda di dalamnya adalah gaya <b>internal</b>. Gaya dari apa pun di luarnya adalah gaya <b>eksternal</b>.</p>
      <p>Pemain seluncur A (${TG.mA} kg) dan B (${TG.mB} kg) berdiri di atas es licin dan menarik tali ringan. Tali menarik masing-masing dengan ${TG.T} N, sehingga A dipercepat sebesar ${f(TG.aA, 1)} m/s² dan B sebesar ${f(TG.aB, 1)} m/s², saling mendekat.</p>
      <p>Ambil kedua pemain + tali sebagai sistem. Tegangan tali bersifat internal, dan muncul berpasangan, sama besar dan berlawanan arah, sehingga jumlahnya nol. Berat dan gaya normal bersifat eksternal, tetapi saling meniadakan. Sistem secara keseluruhan tidak dapat dipercepat. <b>Pusat massanya</b> tetap diam:</p>
      <div class="eq">${tex(String.raw`x_\text{cm} = \frac{\Sigma m x}{\Sigma m}`)}</div>
      <div class="eq">${tex(String.raw`= \frac{m_\text{A} x_\text{A} + m_\text{B} x_\text{B}}{m_\text{A} + m_\text{B}}`)}</div>
      <table class="data">
        <tr><th></th><th><i>x</i><sub>A</sub></th><th><i>x</i><sub>B</sub></th><th><i>x</i><sub>pm</sub></th></tr>
        <tr><td>di awal</td><td>${f(M.tug(0).xA)} m</td><td>${f(M.tug(0).xB)} m</td><td>0.00 m</td></tr>
        <tr><td>setelah ${f(TG.run, 2)} s</td><td>${f(M.tug(TG.run).xA)} m</td><td>${f(M.tug(TG.run).xB)} m</td><td>0.00 m</td></tr>
      </table>
      <p>Pemain yang lebih ringan menempuh jarak lebih jauh, ${f(M.tug(TG.run).xA - TG.xA0, 1)} m dibanding ${f(TG.xB0 - M.tug(TG.run).xB, 1)} m, tepat dengan perbandingan yang menjaga <i>x</i><sub>pm</sub> tetap. Jika keduanya meluncur bersama, <i>x</i><sub>pm</sub> akan terus meluncur dengan kecepatan yang sama.</p>
      <div class="charts">${chart({ x0: 0, x1: 1.7, y0: -3, y1: 2, xlabel: "waktu (s)", ylabel: "posisi (m)", cursor: 'tug', label: "Posisi kedua pemain seluncur dan pusat massa terhadap waktu",
        series: [{ pts: Array.from({ length: 21 }, (_, i) => [i * TG.run / 20, M.tug(i * TG.run / 20).xA]), tag: [0.15, TG.xA0 + 0.25, 'A'] }, { pts: Array.from({ length: 21 }, (_, i) => [i * TG.run / 20, M.tug(i * TG.run / 20).xB]), tag: [0.75, M.tug(0.75).xB - 0.75, 'B'] }, { cls: 'curve total', pts: [[0, 0], [TG.run, 0]], tag: [1.2, 0.1, "x<tspan dy=\"3\" font-size=\"8\">pm</tspan>"] }] })}</div>
      <p class="hintline">Anak panah di sini: ${(TUG_SCALE * 100).toFixed(1)} cm per newton. Klik pemain seluncur untuk melihat batas sistem.</p>`,
    cam: { target: [STATIONS.tug - 0.45, 0.95, 0], az: -8, el: 9, dist: 18 }, lit: 'tug', scene: 'tug', look: {},
    fig: "Menarik tali di atas es",
  },
  {
    kicker: '2.9', title: "Pusat massa dipercepat", sub: "ΣF_eks = M a_pm",
    body: `
      <p class="lede">Tulis <i>F</i> = <i>ma</i> untuk setiap bagian sistem lalu jumlahkan. Gaya internal saling meniadakan berpasangan, dan yang tersisa adalah hukum kedua untuk seluruh sistem:</p>
      <div class="eq">${tex(String.raw`\Sigma F_\text{ext} = M a_\text{cm}, \quad M = \Sigma m`)}</div>
      <p>Balok ${f(BD.m, 1)} kg berada di atas papan ${f(BD.Mb, 1)} kg di atas es, dan tali menarik papan dengan ${BD.F} N. Itu lebih besar daripada yang dapat ditahan gesekan statis (μ<sub>s</sub><i>Mg</i> = ${f(BD.Fslip)} N), sehingga balok tergelincir. Gesekan kinetis, ${f(BD.f)} N, menyeret balok ke depan dan papan ke belakang.</p>
      <table class="data">
        <tr><td>balok: ${tex.inline(String.raw`f/m`)}</td><td>${f(BD.aBlock)} m/s²</td></tr>
        <tr><td>papan: ${tex.inline(String.raw`(F - f)/M_\text{board}`)}</td><td>${f(BD.aBoard)} m/s²</td></tr>
        <tr><td><b>sistem</b>: ${tex.inline(String.raw`F/(m + M_\text{board})`)}</td><td>${f(BD.aCm)} m/s²</td></tr>
      </table>
      <p>Periksa: ${tex.inline(String.raw`\frac{${f(BD.m, 1)} \times ${f(BD.aBlock)} + ${f(BD.Mb, 1)} \times ${f(BD.aBoard)}}{${f(BD.M, 1)}} = ${f(BD.aCm)}\ \text{m/s}^2`)}. Gesekan tidak pernah memengaruhi <i>a</i><sub>pm</sub>. Menarik taplak dari bawah piring menghasilkan hal yang sama: gesekan satu-satunya yang menyeret piring, dan hanya dapat memberinya percepatan μ<i>g</i>.</p>
      <div class="charts">${chart({ x0: 0, x1: 1.1, y0: 0, y1: 4.5, xlabel: "waktu (s)", ylabel: "kecepatan (m/s)", cursor: 'board', label: "Kecepatan balok, papan, dan pusat massa terhadap waktu",
        series: [{ pts: [[0, 0], [1.1, BD.aBoard * 1.1]], tag: [0.86, BD.aBoard * 0.86 + 0.2, 'board'] }, { cls: 'curve total', pts: [[0, 0], [1.1, BD.aCm * 1.1]], tag: [0.92, BD.aCm * 0.92 - 0.95, 'cm'] }, { pts: [[0, 0], [1.1, BD.aBlock * 1.1]], tag: [0.8, BD.aBlock * 0.8 - 0.75, 'block'] }] })}</div>
      <p class="hintline">Anak panah: ${(F_SCALE * 100).toFixed(0)} cm per newton. Klik untuk mengangkat balok dan melihat pasangan gesekan.</p>`,
    cam: { target: [STATIONS.board + 0.4, 0.5, 0], az: -16, el: 15, dist: 13.5 }, lit: 'board', scene: 'board', look: {},
    fig: "Papan ditarik dari bawah sebuah balok",
  },
  {
    kicker: '2.10', title: "Bidang miring", sub: "putar sumbu koordinat",
    body: `
      <p class="lede">Pada bidang miring, ukurlah sepanjang bidang dan tegak lurus bidang. Maka berat terurai menjadi dua komponen.</p>
      <table class="data">
        <tr><td>sepanjang bidang</td><td>${tex.inline(String.raw`mg\sin\theta = ${f(M.W_PAR)}\ \text{N}`)}</td></tr>
        <tr><td>menuju bidang</td><td>${tex.inline(String.raw`mg\cos\theta = ${f(M.W_PERP)}\ \text{N}`)}</td></tr>
      </table>
      <p>Tidak ada percepatan menuju bidang, sehingga gaya normal meniadakan komponen kedua: <i>F</i><sub>N</sub> = <i>mg</i> cos θ = ${f(M.FN_INC)} N. Hanya komponen sepanjang bidang yang tersisa: <i>a</i> = <i>g</i> sin θ = ${f(M.A_INC)} m/s².</p>
      <p>Dengan gesekan, balok meluncur dengan laju konstan saat tan θ = μ<sub>k</sub>. Untuk μ<sub>k</sub> = ${f(M.MU_K)}, itu terjadi pada ${f(M.critical(M.MU_K), 1)}°.</p>
      <p class="hintline">Klik balok untuk menguraikan beratnya.</p>`,
    cam: { target: [STATIONS.incline - 0.2, 1.0, 0], az: -8, el: 12, dist: 12 }, lit: 'incline', scene: 'incline', look: {},
    fig: `Bidang miring ${M.THETA_DEG}°`,
  },
  {
    kicker: "2.11 · AP Physics C", title: "Hambatan sebanding dengan v", sub: "kecepatan terminal",
    body: `
      <p class="lede">Gaya hambat berlawanan arah dengan kecepatan dan membesar seiring laju. Untuk benda kecil yang bergerak lambat dalam fluida kental, gaya ini sederhana saja: sebanding dengan laju, <i>F</i><sub>d</sub> = −<i>bv</i>.</p>
      <p>Sebuah bola bermassa ${f(DR.m, 2)} kg dengan <i>b</i> = ${f(DR.b)} kg/s dilepaskan dari keadaan diam. Ambil arah ke bawah sebagai positif:</p>
      <div class="eq">${tex(String.raw`m\frac{dv}{dt} = mg - bv`)}</div>
      <p>Mula-mula <i>v</i> = 0 dan <i>a</i> = <i>g</i>. Gaya hambat membesar saat bola makin cepat, sehingga gaya netto mengecil. Ketika <i>bv</i> = <i>mg</i>, gaya netto nol: inilah <b>kecepatan terminal</b> ${tex.inline(String.raw`v_\text{t} = \frac{mg}{b} = ${f(DR.vt)}\ \text{m/s}`)}. Pisahkan variabelnya, dengan ${tex.inline(String.raw`\tau = \frac{m}{b}`)}:</p>
      <div class="eq">${tex(String.raw`\frac{dv}{v_\text{t} - v} = \frac{dt}{\tau}`)}</div>
      <div class="eq">${tex(String.raw`\int_0^v \frac{dv'}{v_\text{t} - v'} = \int_0^t \frac{dt'}{\tau}`)}</div>
      <div class="eq">${tex(String.raw`-\ln\left(1 - \frac{v}{v_\text{t}}\right) = \frac{t}{\tau}`)}</div>
      <div class="eq">${tex(String.raw`v(t) = v_\text{t}\left(1 - e^{-t/\tau}\right)`)}</div>
      <p>Di sini τ = ${f(DR.tau)} s. Setelah satu τ, bola mencapai ${tex.inline(String.raw`1 - \frac{1}{e}`)} = 63.2% dari <i>v</i><sub>t</sub>; setelah 3τ, 95%; setelah 5τ, 99.3%. Bola tidak pernah benar-benar mencapainya.</p>
      <div class="charts">${chart({ x0: 0, x1: 2, y0: 0, y1: 4.5, xlabel: "waktu (s)", ylabel: "laju (m/s)", cursor: 'drag', label: "Laju terhadap waktu mendekati kecepatan terminal",
        series: [{ cls: 'trend', pts: [[0, DR.vt], [2, DR.vt]], tag: [1.62, DR.vt, "v<tspan dy=\"3\" font-size=\"8\">t</tspan>"] }, { pts: Array.from({ length: 41 }, (_, i) => [i * 0.05, M.linDrag(i * 0.05).v]) }, { cls: 'trend', pts: [[DR.tau, 0], [DR.tau, M.linDrag(DR.tau).v]] }],
        marks: [[DR.tau, M.linDrag(DR.tau).v, `63.2% pada τ = ${f(DR.tau, 1)} s`]] })}
        ${chart({ x0: 0, x1: 2, y0: 0, y1: 6, xlabel: "waktu (s)", ylabel: "gaya (N)", cursor: 'dragF', label: "Hambatan dan berat terhadap waktu",
        series: [{ cls: 'trend', pts: [[0, DR.W], [2, DR.W]], tag: [1.2, DR.W, "berat <tspan font-style=\"italic\">mg</tspan>"] }, { pts: Array.from({ length: 41 }, (_, i) => [i * 0.05, M.linDrag(i * 0.05).D]), tag: [0.5, M.linDrag(0.5).D - 2.2, "gaya hambat <tspan font-style=\"italic\">bv</tspan>"] }] })}</div>
      <p class="hintline">Panah di sini: ${(DRAG_SCALE * 100).toFixed(0)} cm per newton. Klik bola untuk melihat diagram benda bebasnya secara langsung.</p>`,
    cam: { target: [STATIONS.drag, 2.8, 0], az: -10, el: 5, dist: 23 }, lit: 'drag', scene: 'drag', look: {},
    fig: "Bola jatuh dengan hambatan −bv",
  },
  {
    kicker: "2.12 · AP Physics C", title: "Fluida nyata", sub: "posisi, dan hukum hambatan yang mana",
    body: `
      <p class="lede">Integralkan sekali lagi untuk mendapatkan posisi jatuh:</p>
      <div class="eq">${tex(String.raw`x(t) = \int_0^t v\,dt' = v_\text{t}\left[t - \tau\left(1 - e^{-t/\tau}\right)\right]`)}</div>
      <p>Setelah beberapa τ, ini menjadi <i>v</i><sub>t</sub>(<i>t</i> − τ): bola jatuh seolah-olah sudah bergerak dengan <i>v</i><sub>t</sub> sejak awal, tetapi mulai terlambat τ (garis putus-putus di bawah).</p>
      <p>Gaya hambat linear berlaku untuk benda kecil yang lambat dalam fluida kental. Benda besar atau cepat mendorong fluida ke samping, dan gaya hambat membesar sebagai <i>kv</i>², seperti pada mobil di halaman 2.5. Maka ${tex.inline(String.raw`v_\text{t} = \sqrt{mg/k}`)}.</p>
      <table class="data">
        <tr><th>jatuh</th><th><i>v</i><sub>t</sub></th><th>τ</th><th>gaya hambat</th></tr>
        <tr><td>tetes kabut, 20 µm</td><td>${f(M.drop(1e-5).vLin * 100, 1)} cm/s</td><td>${f(M.drop(1e-5).tau * 1000, 1)} ms</td><td>${tex.inline(String.raw`bv`)}</td></tr>
        <tr><td>bola baja dalam madu, 10 mm</td><td>${f(HN.vt * 100, 1)} cm/s</td><td>${f(HN.tau * 1000, 1)} ms</td><td>${tex.inline(String.raw`bv`)}</td></tr>
        <tr><td>tetes hujan, 2 mm</td><td>${f(M.drop(1e-3).vQuad, 1)} m/s</td><td>—</td><td>${tex.inline(String.raw`kv^2`)}</td></tr>
      </table>
      <p>Untuk tetes hujan, <i>bv</i> akan memprediksi ${f(M.drop(1e-3).vLin, 0)} m/s. Kenyataannya tetes hujan jatuh dengan sekitar 6.5 m/s, sesuai <i>kv</i>².</p>
      <p>Bola baja dalam madu (digambar 10× ukuran sebenarnya) juga mengalami gaya apung <i>B</i>, sehingga <i>mg</i> menjadi <i>mg</i> − <i>B</i> dan ${tex.inline(String.raw`v_\text{t} = \frac{mg - B}{b}`)}. Dengan τ hanya ${f(HN.tau * 1000, 1)} ms, bola mencapai laju terminal dalam jarak kurang dari satu milimeter, sehingga tampak tenggelam dengan stabil sejak awal.</p>
      <div class="charts">${chart({ x0: 0, x1: 2, y0: 0, y1: 7, xlabel: "waktu (s)", ylabel: "jarak jatuh (m)", label: "Jarak jatuh terhadap waktu, beserta asimtotnya",
        series: [{ cls: 'trend', pts: [[DR.tau, 0], [2, DR.vt * (2 - DR.tau)]], tag: [1.25, DR.vt * 0.85 - 0.4, "v<tspan dy=\"3\" font-size=\"8\">t</tspan><tspan dy=\"-3\">(t − τ)</tspan>"] }, { pts: Array.from({ length: 41 }, (_, i) => [i * 0.05, M.linDrag(i * 0.05).x]) }] })}
        ${chart({ x0: 0, x1: 2, y0: 0, y1: 4.5, xlabel: "waktu (s)", ylabel: "laju (m/s), v_t sama", label: "Hambatan linear dan kuadratik, laju terminal sama",
        series: [{ cls: 'trend', pts: [[0, DR.vt], [2, DR.vt]] }, { pts: Array.from({ length: 41 }, (_, i) => [i * 0.05, M.quadV(i * 0.05)]), tag: [0.18, M.quadV(0.3), 'kv²'] }, { pts: Array.from({ length: 41 }, (_, i) => [i * 0.05, M.linDrag(i * 0.05).v]), tag: [0.5, M.linDrag(0.4).v - 1.3, 'bv'] }] })}</div>
      <p><i>kv</i>² lebih lemah daripada <i>bv</i> di bawah <i>v</i><sub>t</sub>, jadi dengan <i>v</i><sub>t</sub> yang sama, bola lebih cepat mendekatinya: ${(100 * M.quadV(DR.tau) / DR.vt).toFixed(0)}% pada <i>t</i> = τ, bukan 63%.</p>
      <p class="hintline">Panah di sini: ${HONEY_SCALE} m per newton. Klik bola untuk melihat gaya-gayanya.</p>`,
    cam: { target: [STATIONS.honey, 0.68, 0], az: -12, el: 8, dist: 5.6 }, lit: 'honey', scene: 'honey', look: {},
    fig: "Bola baja tenggelam dalam madu",
  },
];

// ---------- click a scene: what it breaks into ----------
export const PLATES = {
  tug: { text: `Kotak pucat adalah sistemnya: kedua pemain seluncur dan tali. Tegangan pada A dan tegangan pada B adalah gaya internal; keduanya sama besar dan berlawanan arah, sehingga jumlahnya nol. Berat tiap pemain diimbangi oleh gaya normal dari es. Tanpa gaya eksternal netto, pusat massa (cakram berkuadran) tidak dapat bergerak.`,
    facts: s => { const r = M.tug(s.tug.t), xc = M.xcm([TG.mA, TG.mB], [r.xA, r.xB]); return [["x<sub>A</sub>, v<sub>A</sub>", `${f(r.xA)} m, ${f(r.vA)} m/s`], ["x<sub>B</sub>, v<sub>B</sub>", `${f(r.xB)} m, ${f(r.vB)} m/s`], ["x<sub>cm</sub> = Σmx/Σm", `${f(Math.abs(xc) < 5e-3 ? 0 : xc)} m`], ["dalam: T pada A + T pada B", `${TG.T} − ${TG.T} = 0 N`], ["eksternal: ΣF<sub>ext</sub>", "0 N"]]; } },
  board: { text: `Saat dipisahkan, pasangan gaya gesek terlihat jelas: papan menarik balok ke depan, balok menarik papan ke belakang, masing-masing ${f(BD.f)} N. Dalam sistem balok + papan, keduanya saling meniadakan. Hanya tarikan F yang eksternal, sehingga pusat massa dipercepat sebesar F/M, di antara percepatan balok dan percepatan papan.`,
    facts: s => { const t = s.board.t, r = M.board(t); return [["ΣF<sub>ext</sub> = F", `${BD.F} N`], ["M = m + M<sub>papan</sub>", `${f(BD.M, 1)} kg`], ["a<sub>cm</sub> = ΣF<sub>ext</sub>/M", `${f(BD.aCm)} m/s²`], ["v<sub>balok</sub>, v<sub>papan</sub>", `${f(r.vBlock)}, ${f(r.vBoard)} m/s`], ["v<sub>cm</sub>", `${f(M.xcm([BD.m, BD.Mb], [r.vBlock, r.vBoard]))} m/s`]]; } },
  drag: { text: `Bola mengecil menjadi diagram benda bebasnya: berat ke bawah, gaya hambat ke atas. Gaya hambatnya bv, sehingga membesar bersama laju sampai sama dengan berat, dan gaya netto (merah) menghilang. Percepatannya g e<sup>−t/τ</sup>: terbesar di awal, nol pada laju terminal.`,
    facts: s => { const r = M.linDrag(s.drag.t); return [['time', `${f(s.drag.t)} s = ${f(s.drag.t / DR.tau, 1)} τ`], ["laju v", `${f(r.v)} m/s = ${(100 * r.v / DR.vt).toFixed(1)}% dari v<sub>t</sub>`], ["hambatan bv", `${f(r.D)} N`], ["gaya berat mg", `${f(DR.W)} N`], ["gaya total, a", `${f(DR.W - r.D)} N, ${f(r.a)} m/s²`]]; } },
  honey: { text: `Tiga gaya yang sudah seimbang: berat ke bawah; gaya hambat dan gaya apung ke atas. Bola berada pada laju terminal, sehingga bayangan stroboskop berjarak sama. Gaya hambat di sini linear karena bilangan Reynolds ρvd/η, yang membandingkan dorongan fluida ke samping dengan kekentalannya, jauh di bawah 1.`,
    facts: () => [["gaya berat mg", `${f(HN.W * 1000, 1)} mN`], ["gaya apung B", `${f(HN.B * 1000, 1)} mN`], ["gaya hambat bv<sub>t</sub> (b = 6πηr)", `${f(HN.b * HN.vt * 1000, 1)} mN`], ["gaya total", "0 N"], ["v<sub>t</sub>, τ", `${f(HN.vt * 100, 2)} cm/s, ${f(HN.tau * 1000, 1)} ms`], ["bilangan Reynolds", f(HN.Re, 3)]] },
  tension: { text: `Setiap tegangan terurai menjadi komponen horizontal dan komponen vertikal (abu-abu). Komponen horizontalnya sama besar dan berlawanan arah, sehingga saling meniadakan. Kedua komponen vertikal berjumlah sama dengan berat. Makin datar talinya, makin kecil tiap komponen vertikal, sehingga tegangannya harus makin besar.`,
    facts: s => { const th = M.hangAngle(s.clock * M.SLOW), T = M.tension2(th), r = th * Math.PI / 180; return [["sudut θ", `${th.toFixed(1)}°`], ["setiap tegangan T", `${f(T)} N`], ["komponen vertikal T sin θ", `${f(T * Math.sin(r))} N × 2 = ${f(2 * T * Math.sin(r))} N`], ["komponen horizontal T cos θ", `${f(T * Math.cos(r))} N, saling meniadakan`]]; } },
  plane: { text: `Empat gaya, dua pasangan yang seimbang. Perhatikan bahwa keempatnya bukan pasangan hukum ketiga: semuanya bekerja pada pesawat. Gaya angkat dan berat seimbang karena pesawat tidak naik atau turun; gaya dorong dan hambatan seimbang karena lajunya tidak berubah.`,
    facts: () => [["gaya angkat − berat", "0 N"], ["gaya dorong − hambatan", "0 N"], ['acceleration', "0 m/s²"], ['speed', `${M.PLANE.v} m/s, konstan`]] },
  car: { text: `Berat dan gaya normal saling meniadakan. Ke arah samping ada dua gaya: gaya gesek statis dari jalan, ke depan, dan hambatan udara, ke belakang. Selisihnya adalah gaya netto (merah).`,
    facts: s => { const c = M.car(s.car.t); return [["gaya gesek jalan (ke depan)", `${f(M.CAR.F)} N`], ["hambatan udara (ke belakang)", `${f(c.D)} N`], ["gaya total", `${f(M.CAR.F - c.D)} N`], ['acceleration', `${f(c.a)} m/s²`], ['speed', `${f(c.v)} m/s`]]; } },
  rest: { text: `Balok mengecil menjadi sebuah titik, hanya menyisakan gaya-gaya yang bekerja padanya: diagram benda bebasnya. Dua gaya sama besar dan berlawanan arah, sehingga gaya netto nol dan balok tetap diam.`,
    facts: () => [["berat F<sub>g</sub>", `${f(M.W1)} N ke bawah`], ["normal F<sub>N</sub>", `${f(M.FN)} N ke atas`], ["gaya total", "0 N"]] },
  glide: { text: `Diagram benda bebasnya sama seperti balok yang diam. Σ<i>F</i> = 0 tidak berarti “tidak bergerak”. Artinya “kecepatan tidak berubah”.`,
    facts: s => [['velocity', `${f(M.V_GLIDE)} m/s, konstan`], ["gaya total", "0 N"], ['acceleration', "0 m/s²"]] },
  second: { text: `Panah merah adalah gaya netto pada tiap balok: sama-sama 6.0 N. Bagi dengan massa masing-masing untuk mendapatkan percepatannya.`,
    facts: s => [["2.0 kg: a = 6.0/2.0", `${f(M.A1)} m/s²`], ["4.0 kg: a = 6.0/4.0", `${f(M.A2)} m/s²`], ['time', `${f(s.second.t)} s`]] },
  friction: { text: `Keempat gaya pada balok, secara langsung. Gaya ke atas dan ke bawah saling meniadakan. Ke arah samping, gaya gesek sama dengan dorongan sampai dorongan melampaui ${f(M.F_SMAX)} N. Setelah itu gaya gesek turun menjadi ${f(M.F_K)} N dan selisihnya mempercepat balok.`,
    facts: s => { const r = M.friction(s.friction.t); return [["dorongan F<sub>app</sub>", `${f(r.F)} N`], [`gaya gesek (${r.kind})`, `${f(r.f)} N`], ["gaya total", `${f(r.F - r.f)} N`], ['acceleration', `${f(r.a)} m/s²`]]; } },
  third: { text: `Dipisahkan sejenak, pasangan gaya ini mudah dilihat: A mendorong B ke depan dengan ${f(M.CONTACT, 1)} N dan B mendorong A ke belakang dengan ${f(M.CONTACT, 1)} N. Besarnya sama, arahnya berlawanan, bekerja pada balok yang berbeda.`,
    facts: () => [["F pada A (dorongan dari luar)", `${f(M.PUSH, 1)} N →`], ["F<sub>B pada A</sub>", `${f(M.CONTACT, 1)} N ←`], ["F<sub>A pada B</sub>", `${f(M.CONTACT, 1)} N →`], ["keduanya dipercepat dengan", `${f(M.A_PAIR, 1)} m/s²`]] },
  incline: { text: `Berat (lurus ke bawah) diganti oleh kedua komponennya sepanjang sumbu yang dimiringkan. Gaya normal meniadakan komponen yang menekan bidang miring. Komponen sepanjang bidang miring adalah gaya netto, sehingga balok bergerak makin cepat menuruni bidang.`,
    facts: () => [["mg sin θ", `${f(M.W_PAR)} N`], ["mg cos θ = F<sub>N</sub>", `${f(M.W_PERP)} N`], ["a = g sin θ", `${f(M.A_INC)} m/s²`]] },
};
