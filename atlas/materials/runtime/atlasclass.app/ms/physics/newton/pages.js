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
  x0: 0, x1: 12, y0: 0, y1: 12, xlabel: "daya dikenakan (N)", ylabel: "geseran (N)", cursor: 'friction', label: "Geseran melawan daya dikenakan",
  series: [{ pts: [[0, 0], [M.F_SMAX, M.F_SMAX]], tag: [2.2, 2.2, "statik: f = F"] }, { pts: [[M.F_SMAX, M.F_K], [12, M.F_K]], tag: [5.6, M.F_K - 1.6, "kinetik: μk·FN →"] }, { cls: 'trend', pts: [[M.F_SMAX, M.F_SMAX], [M.F_SMAX, M.F_K]] }],
  marks: [[M.F_SMAX, M.F_SMAX, `${f(M.F_SMAX)} N`]],
});

export const PAGES = [
  {
    kicker: "Bab 2", title: "Hukum Newton", sub: "apa yang mengubah gerakan",
    body: `
      <p class="lede">Kinematik memerihalkan gerakan. Dinamik menerangkannya: <b>daya</b> ialah tolakan atau tarikan, dan dayalah yang mengubah gerakan.</p>
      <p>Daya ialah vektor, dilukis sebagai anak panah dari pusat objek. 1 newton ialah daya yang memberikan pecutan 1 m/s² kepada jisim 1 kg. Bongkah ${f(M.M1, 1)} kg ini mengalami dua daya:</p>
      <table class="data">
        <tr><th>daya</th><th>simbol</th><th>di sini</th></tr>
        <tr><td>berat (graviti)</td><td>${tex.inline(String.raw`F_\text{g} = mg`)}</td><td>${f(M.W1, 1)} N ke bawah</td></tr>
        <tr><td>normal (permukaan)</td><td><i>F</i><sub>N</sub></td><td>${f(M.FN, 1)} N ke atas</td></tr>
        <tr><td>tegangan (tali)</td><td><i>T</i></td><td>—</td></tr>
        <tr><td>geseran</td><td><i>f</i></td><td>—</td></tr>
        <tr><td>seretan (udara)</td><td><i>F</i><sub>d</sub></td><td>—</td></tr>
      </table>
      <p>Sentiasa mulakan dengan melukis <b>gambar rajah jasad bebas</b>: objek sebagai satu titik, setiap daya padanya sebagai anak panah. Klik bongkah untuk melihatnya.</p>`,
    cam: { target: at('rest', 0.45), az: -30, el: 12, dist: 9 }, lit: 'rest', scene: 'rest', look: {},
    fig: "Sebuah blok pegun",
  },
  {
    kicker: '2.1', title: "Tegangan", sub: "tali hanya boleh menarik",
    body: `
      <p class="lede"><b>Tegangan</b> <i>T</i> ialah tarikan tali atau tali tebal, sepanjang tali. Tali boleh menarik, tidak boleh menolak.</p>
      <p>Di sebelah kiri, bongkah ${f(M.M1, 1)} kg tergantung pada satu tali. Ia berada dalam keseimbangan, maka <i>T</i> = <i>mg</i> = ${f(M.W1, 1)} N.</p>
      <p>Di sebelah kanan, dua tali berkongsi beban. Hanya komponen mencancang kedua-duanya menampung bongkah, maka 2<i>T</i> sin θ = <i>mg</i> dan</p>
      <div class="eq">${tex(String.raw`T = \frac{mg}{2\sin\theta}`)}</div>
      <p>Apabila tali menjadi lebih mendatar, θ mengecil dan tegangan bertambah: ${f(M.tension2(70), 1)} N pada 70°, ${f(M.tension2(30), 1)} N pada 30°, ${f(M.tension2(20), 1)} N pada 20°. Itulah sebabnya tali jemuran tidak boleh ditarik lurus sepenuhnya. Komponen mengufuk saling membatalkan.</p>
      <div class="charts">${chart({ x0: 10, x1: 90, y0: 0, y1: 60, xlabel: "sudut tali θ (°)", ylabel: "tegangan dalam setiap tali (N)", cursor: 'tension', label: "Tegangan melawan sudut tali",
        series: [{ pts: Array.from({ length: 41 }, (_, i) => { const d = 12 + i * 1.95; return [d, Math.min(M.tension2(d), 60)]; }) }] })}</div>
      <p class="hintline">Klik tali untuk memecahkan setiap tegangan kepada komponen.</p>`,
    cam: { target: [STATIONS.tension, 1.5, 0], az: -10, el: 5, dist: 11 }, lit: 'tension', scene: 'tension', look: {},
    fig: "Satu tali, kemudian dua",
  },
  {
    kicker: '2.2', title: "Hukum pertama", sub: "inertia",
    body: `
      <p class="lede">Objek yang pegun kekal pegun, dan objek yang bergerak dalam garis lurus terus bergerak dengan halaju yang sama, kecuali jika <b>daya bersih</b> bukan sifar bertindak ke atasnya.</p>
      <p>Bongkah ini menggelongsor pada permukaan tanpa geseran dengan laju ${f(M.V_GLIDE, 1)} m/s. Beratnya dan daya normal saling membatalkan, maka Σ<i>F</i> = 0 dan tiada apa yang mengubah gerakannya. Imej strob terjarak sama rata.</p>
      <p><b>Keseimbangan</b> bermaksud Σ<i>F</i> = 0. Ini termasuk bergerak dengan halaju malar, bukan hanya pegun. Tiada apa-apa diperlukan untuk <i>mengekalkan</i> gerakannya.</p>
      <div class="charts">${chart({ x0: 0, x1: 2.4, y0: 0, y1: 3.6, xlabel: "masa (s)", ylabel: "sesaran (m)", label: "Sesaran melawan masa: garis lurus", series: [{ pts: [[0, 0], [2.4, 3.6]] }] })}</div>`,
    cam: { target: at('glide', 0.45), az: -18, el: 14, dist: 12 }, lit: 'glide', scene: 'glide', look: {},
    fig: "Halaju malar, daya bersih sifar",
  },
  {
    kicker: '2.3', title: "Penerbangan mendatar", sub: "bergerak, tetapi dalam keseimbangan",
    body: `
      <p class="lede">Sebuah pesawat ${M.PLANE.m} kg berlayar pada ${M.PLANE.v} m/s yang tetap, mendatar, dalam garis lurus. Halajunya tidak berubah, maka mengikut hukum pertama daya bersih ialah sifar.</p>
      <table class="data">
        <tr><td>angkat (ke atas, dari sayap)</td><td>${(M.PLANE.L / 1000).toFixed(2)} kN</td></tr>
        <tr><td>berat (ke bawah)</td><td>${(M.PLANE.W / 1000).toFixed(2)} kN</td></tr>
        <tr><td>tujahan (ke hadapan, dari kipas)</td><td>${(M.PLANE.T / 1000).toFixed(2)} kN</td></tr>
        <tr><td><b>seretan</b> (ke belakang, dari udara)</td><td>${(M.PLANE.D / 1000).toFixed(2)} kN</td></tr>
      </table>
      <p><b>Seretan</b> ialah daya yang dikenakan bendalir terhadap gerakan melaluinya. Ia bertambah dengan laju, lebih kurang sebagai ${tex.inline(String.raw`F_\text{d} = \tfrac12 D\rho Av^2`)} (<i>D</i> pekali seretan, <i>A</i> luas yang menghadap aliran). Enjin tidak perlu mengekalkan gerakan pesawat; ia perlu membatalkan seretan.</p>
      <p class="hintline">Di sini anak panah dilukis pada ${(KN_SCALE * 100).toFixed(0)} cm setiap kilonewton.</p>`,
    cam: { target: [STATIONS.plane, 3.0, 0], az: -26, el: 9, dist: 34 }, lit: 'plane', scene: 'plane', look: {},
    fig: "Daya angkat = berat, tujah = seretan",
  },
  {
    kicker: '2.4', title: "Hukum kedua", sub: "ΣF = ma",
    body: `
      <p class="lede">Daya bersih menyebabkan pecutan pada arahnya, dengan magnitud ${tex.inline(String.raw`\frac{\Sigma F}{m}`)}.</p>
      <p>Kedua-dua bongkah mendapat tolakan ${f(M.PUSH, 1)} N yang sama pada permukaan tanpa geseran. Bongkah ${f(M.M1, 1)} kg memecut pada ${f(M.A1, 1)} m/s². Bongkah ${f(M.M2, 1)} kg, dengan jisim dua kali ganda, mendapat separuh: ${f(M.A2, 1)} m/s².</p>
      <p>Daya lebih besar, pecutan lebih besar. Jisim lebih besar, pecutan lebih kecil.</p>
      <div class="charts">${chart({ x0: 0, x1: 12, y0: 0, y1: 6, xlabel: "daya bersih (N)", ylabel: "pecutan (m/s²)", label: "Pecutan melawan daya bersih untuk 2 kg dan 4 kg", series: [{ pts: [[0, 0], [12, 6]], tag: [9, 4.5, "2 kg"] }, { pts: [[0, 0], [12, 3]], tag: [9.6, 2.4, "4 kg"] }], marks: [[M.PUSH, M.A1, '3.0'], [M.PUSH, M.A2, '1.5']] })}</div>`,
    cam: { target: [STATIONS.second + 1.2, 0.4, 0], az: -22, el: 20, dist: 12 }, lit: 'second', scene: 'second', look: {},
    fig: "6.0 N yang sama pada 2 kg dan pada 4 kg",
  },
  {
    kicker: '2.5', title: "Apakah yang menolak sebuah kereta?", sub: "jalan raya yang menolaknya",
    body: `
      <p class="lede">Enjin memutar roda, tetapi enjin ialah sebahagian daripada kereta, dan tiada apa yang boleh menolak dirinya sendiri. Daya ke hadapan pada kereta datang daripada <b>jalan</b>: geseran statik pada tayar.</p>
      <p>Tayar menolak jalan ke belakang. Mengikut hukum ketiga, jalan menolak tayar ke hadapan, di sini dengan ${f(M.CAR.F / 1000, 1)} kN. Tayar tidak tergelincir, jadi ini ialah geseran <i>statik</i>, walaupun kereta bergerak.</p>
      <p>Seretan udara menolak ke belakang dan bertambah dengan <i>v</i>²: hanya ${f(M.car(M.CAR.run).D, 0)} N pada ${f(M.car(M.CAR.run).v, 1)} m/s, tetapi ${f(M.CAR.k * 30 * 30, 0)} N pada laju lebuh raya (30 m/s). Daya bersih, dan juga pecutan, mengecil apabila kereta bertambah laju.</p>
      <div class="charts">${chart({ x0: 0, x1: 3.2, y0: 0, y1: 10, xlabel: "masa (s)", ylabel: "laju (m/s)", cursor: 'car', label: "Laju kereta melawan masa",
        series: [{ pts: Array.from({ length: 33 }, (_, i) => [i * 0.1, M.car(i * 0.1).v]) }] })}</div>
      <p class="hintline">Anak panah: ${(KN_SCALE * 100).toFixed(0)} cm setiap kilonewton.</p>`,
    cam: { target: [STATIONS.car + 0.5, 1.2, 0], az: -20, el: 14, dist: 36 }, lit: 'car', scene: 'car', look: {},
    fig: "Geseran ke hadapan, seretan ke belakang",
  },
  {
    kicker: '2.6', title: "Geseran", sub: "statik, kemudian kinetik",
    body: `
      <p class="lede">Pada lantai kasar, tolakan bertambah secara berterusan, ${f(M.RAMP, 1)} N setiap saat. Pada mulanya bongkah tidak bergerak: <b>geseran statik</b> sepadan dengan tolakan dengan tepat.</p>
      <p>Geseran statik ada had, μ<sub>s</sub><i>F</i><sub>N</sub> = ${f(M.MU_S)} × ${f(M.FN, 1)} = ${f(M.F_SMAX)} N. Tolak lebih kuat dan bongkah terlepas. <b>Geseran kinetik</b> kemudian mengambil alih pada nilai yang lebih kecil dan tetap, μ<sub>k</sub><i>F</i><sub>N</sub> = ${f(M.F_K)} N, walau berapa pun tolakan. Anak panah merah, iaitu daya bersih, hanya muncul apabila tolakan mengatasi.</p>
      <div class="charts">${frictionChart}</div>`,
    cam: { target: [STATIONS.friction + 0.4, 0.45, 0], az: -26, el: 13, dist: 9 }, lit: 'friction', scene: 'friction', look: {},
    fig: "Tolakan yang semakin bertambah pada lantai kasar",
  },
  {
    kicker: '2.7', title: "Hukum ketiga", sub: "daya wujud secara berpasangan",
    body: `
      <p class="lede">Jika A menolak B, B menolak A dengan daya yang sama besar pada arah bertentangan, pada saat yang sama.</p>
      <p>Tolakan ${f(M.PUSH, 1)} N menggerakkan kedua-dua bongkah bersama pada ${f(M.A_PAIR, 1)} m/s². Untuk memberi B (${f(M.M2, 1)} kg) pecutan itu, A mesti menolaknya dengan ${f(M.CONTACT, 1)} N. B menolak A kembali dengan ${f(M.CONTACT, 1)} N, maka daya bersih pada A ialah ${f(M.PUSH - M.CONTACT, 1)} N, iaitu tepat ${f(M.M1, 1)} kg × ${f(M.A_PAIR, 1)} m/s².</p>
      <p>Dua daya dalam sepasang bertindak pada <b>objek berbeza</b>, jadi tidak pernah saling membatalkan. Berat dan daya normal <i>bukan</i> pasangan: kedua-duanya bertindak pada bongkah yang sama. Pasangan bagi berat bongkah ialah bongkah menarik Bumi ke atas.</p>`,
    cam: { target: [STATIONS.third + 0.9, 0.45, 0], az: -24, el: 12, dist: 9 }, lit: 'third', scene: 'third', look: {},
    fig: "A menolak B, B menolak A",
  },

  {
    kicker: '2.8', title: "Memilih sistem", sub: "daya dalaman saling membatalkan",
    body: `
      <p class="lede">Lukis sempadan mengelilingi mana-mana objek dan namakannya <b>sistem</b>. Daya antara benda di dalamnya ialah <b>dalaman</b>. Daya daripada apa-apa di luar ialah <b>luaran</b>.</p>
      <p>Peluncur A (${TG.mA} kg) dan peluncur B (${TG.mB} kg) berdiri di atas ais tanpa geseran dan menarik tali ringan. Tali menarik setiap seorang dengan ${TG.T} N, maka A memecut pada ${f(TG.aA, 1)} m/s² dan B pada ${f(TG.aB, 1)} m/s², ke arah satu sama lain.</p>
      <p>Ambil peluncur + tali sebagai sistem. Tegangan ialah dalaman, dan hadir dalam pasangan sama besar dan bertentangan, jadi jumlahnya sifar. Berat dan daya normal ialah luaran, tetapi saling membatalkan. Sistem secara keseluruhan tidak boleh memecut. <b>Pusat jisim</b>nya kekal di tempat yang sama:</p>
      <div class="eq">${tex(String.raw`x_\text{cm} = \frac{\Sigma m x}{\Sigma m}`)}</div>
      <div class="eq">${tex(String.raw`= \frac{m_\text{A} x_\text{A} + m_\text{B} x_\text{B}}{m_\text{A} + m_\text{B}}`)}</div>
      <table class="data">
        <tr><th></th><th><i>x</i><sub>A</sub></th><th><i>x</i><sub>B</sub></th><th><i>x</i><sub>cm</sub></th></tr>
        <tr><td>pada permulaan</td><td>${f(M.tug(0).xA)} m</td><td>${f(M.tug(0).xB)} m</td><td>0.00 m</td></tr>
        <tr><td>selepas ${f(TG.run, 2)} s</td><td>${f(M.tug(TG.run).xA)} m</td><td>${f(M.tug(TG.run).xB)} m</td><td>0.00 m</td></tr>
      </table>
      <p>Peluncur yang lebih ringan menempuh lebih banyak ais, ${f(M.tug(TG.run).xA - TG.xA0, 1)} m berbanding ${f(TG.xB0 - M.tug(TG.run).xB, 1)} m, tepat pada nisbah yang mengekalkan <i>x</i><sub>cm</sub> tetap. Jika mereka meluncur bersama, <i>x</i><sub>cm</sub> akan terus meluncur dengan halaju yang sama.</p>
      <div class="charts">${chart({ x0: 0, x1: 1.7, y0: -3, y1: 2, xlabel: "masa (s)", ylabel: "sesaran (m)", cursor: 'tug', label: "Kedudukan kedua-dua peluncur dan pusat jisim melawan masa",
        series: [{ pts: Array.from({ length: 21 }, (_, i) => [i * TG.run / 20, M.tug(i * TG.run / 20).xA]), tag: [0.15, TG.xA0 + 0.25, 'A'] }, { pts: Array.from({ length: 21 }, (_, i) => [i * TG.run / 20, M.tug(i * TG.run / 20).xB]), tag: [0.75, M.tug(0.75).xB - 0.75, 'B'] }, { cls: 'curve total', pts: [[0, 0], [TG.run, 0]], tag: [1.2, 0.1, "x<tspan dy=\"3\" font-size=\"8\">cm</tspan>"] }] })}</div>
      <p class="hintline">Anak panah di sini: ${(TUG_SCALE * 100).toFixed(1)} cm setiap newton. Klik peluncur untuk melihat sempadan sistem.</p>`,
    cam: { target: [STATIONS.tug - 0.45, 0.95, 0], az: -8, el: 9, dist: 18 }, lit: 'tug', scene: 'tug', look: {},
    fig: "Menarik tali di atas ais",
  },
  {
    kicker: '2.9', title: "Pusat jisim memecut", sub: "ΣF_luar = M a_pj",
    body: `
      <p class="lede">Tulis <i>F</i> = <i>ma</i> untuk setiap bahagian sistem dan jumlahkannya. Daya dalaman saling membatalkan secara berpasangan, dan yang tinggal ialah hukum kedua untuk keseluruhan sistem:</p>
      <div class="eq">${tex(String.raw`\Sigma F_\text{ext} = M a_\text{cm}, \quad M = \Sigma m`)}</div>
      <p>Bongkah ${f(BD.m, 1)} kg terletak di atas papan ${f(BD.Mb, 1)} kg di atas ais, dan tali menarik papan dengan ${BD.F} N. Ini melebihi apa yang boleh dikongsi oleh geseran statik (μ<sub>s</sub><i>Mg</i> = ${f(BD.Fslip)} N), maka bongkah tergelincir. Geseran kinetik, ${f(BD.f)} N, menyeret bongkah ke hadapan dan papan ke belakang.</p>
      <table class="data">
        <tr><td>bongkah: ${tex.inline(String.raw`f/m`)}</td><td>${f(BD.aBlock)} m/s²</td></tr>
        <tr><td>papan: ${tex.inline(String.raw`(F - f)/M_\text{board}`)}</td><td>${f(BD.aBoard)} m/s²</td></tr>
        <tr><td><b>sistem</b>: ${tex.inline(String.raw`F/(m + M_\text{board})`)}</td><td>${f(BD.aCm)} m/s²</td></tr>
      </table>
      <p>Semak: ${tex.inline(String.raw`\frac{${f(BD.m, 1)} \times ${f(BD.aBlock)} + ${f(BD.Mb, 1)} \times ${f(BD.aBoard)}}{${f(BD.M, 1)}} = ${f(BD.aCm)}\ \text{m/s}^2`)}. Geseran tidak pernah memberi kesan pada <i>a</i><sub>cm</sub>. Tarik alas meja dari bawah pinggan mangkuk dan perkara yang sama berlaku: geseran sahaja yang menyeret pinggan mangkuk, dan ia hanya boleh memberikan μ<i>g</i>.</p>
      <div class="charts">${chart({ x0: 0, x1: 1.1, y0: 0, y1: 4.5, xlabel: "masa (s)", ylabel: "halaju (m/s)", cursor: 'board', label: "Halaju bongkah, papan dan pusat jisim melawan masa",
        series: [{ pts: [[0, 0], [1.1, BD.aBoard * 1.1]], tag: [0.86, BD.aBoard * 0.86 + 0.2, 'board'] }, { cls: 'curve total', pts: [[0, 0], [1.1, BD.aCm * 1.1]], tag: [0.92, BD.aCm * 0.92 - 0.95, 'cm'] }, { pts: [[0, 0], [1.1, BD.aBlock * 1.1]], tag: [0.8, BD.aBlock * 0.8 - 0.75, 'block'] }] })}</div>
      <p class="hintline">Anak panah: ${(F_SCALE * 100).toFixed(0)} cm setiap newton. Klik untuk mengangkat bongkah dan melihat pasangan geseran.</p>`,
    cam: { target: [STATIONS.board + 0.4, 0.5, 0], az: -16, el: 15, dist: 13.5 }, lit: 'board', scene: 'board', look: {},
    fig: "Papan ditarik keluar dari bawah sebuah blok",
  },
  {
    kicker: '2.10', title: "Satah condong", sub: "condongkan paksi",
    body: `
      <p class="lede">Pada cerun, ukur sepanjang cerun dan serenjang dengannya. Kemudian berat terpecah kepada dua komponen.</p>
      <table class="data">
        <tr><td>sepanjang cerun</td><td>${tex.inline(String.raw`mg\sin\theta = ${f(M.W_PAR)}\ \text{N}`)}</td></tr>
        <tr><td>ke dalam cerun</td><td>${tex.inline(String.raw`mg\cos\theta = ${f(M.W_PERP)}\ \text{N}`)}</td></tr>
      </table>
      <p>Tiada apa yang memecut ke dalam cerun, maka daya normal membatalkan komponen kedua: <i>F</i><sub>N</sub> = <i>mg</i> kos θ = ${f(M.FN_INC)} N. Hanya komponen sepanjang cerun yang tinggal: <i>a</i> = <i>g</i> sin θ = ${f(M.A_INC)} m/s².</p>
      <p>Tambah geseran dan bongkah menggelongsor dengan laju malar apabila tan θ = μ<sub>k</sub>. Untuk μ<sub>k</sub> = ${f(M.MU_K)} itu ialah ${f(M.critical(M.MU_K), 1)}°.</p>
      <p class="hintline">Klik bongkah untuk memecahkan beratnya.</p>`,
    cam: { target: [STATIONS.incline - 0.2, 1.0, 0], az: -8, el: 12, dist: 12 }, lit: 'incline', scene: 'incline', look: {},
    fig: `Landasan condong ${M.THETA_DEG}°`,
  },
  {
    kicker: "2.11 · AP Physics C", title: "Seretan berkadar dengan v", sub: "halaju terminal",
    body: `
      <p class="lede">Seretan bertindak berlawanan dengan halaju dan bertambah dengan laju. Bagi objek kecil yang bergerak perlahan dalam bendalir pekat, ia berkadar terus dengan laju: <i>F</i><sub>d</sub> = −<i>bv</i>.</p>
      <p>Sebiji bola ${f(DR.m, 2)} kg dengan <i>b</i> = ${f(DR.b)} kg/s dilepaskan daripada pegun. Ambil ke bawah sebagai positif:</p>
      <div class="eq">${tex(String.raw`m\frac{dv}{dt} = mg - bv`)}</div>
      <p>Pada mulanya <i>v</i> = 0 dan <i>a</i> = <i>g</i>. Seretan bertambah apabila bola menjadi lebih laju, jadi daya bersih mengecil. Apabila <i>bv</i> = <i>mg</i> daya bersih ialah sifar: itulah <b>halaju terminal</b> ${tex.inline(String.raw`v_\text{t} = \frac{mg}{b} = ${f(DR.vt)}\ \text{m/s}`)}. Asingkan pemboleh ubah, dengan ${tex.inline(String.raw`\tau = \frac{m}{b}`)}:</p>
      <div class="eq">${tex(String.raw`\frac{dv}{v_\text{t} - v} = \frac{dt}{\tau}`)}</div>
      <div class="eq">${tex(String.raw`\int_0^v \frac{dv'}{v_\text{t} - v'} = \int_0^t \frac{dt'}{\tau}`)}</div>
      <div class="eq">${tex(String.raw`-\ln\left(1 - \frac{v}{v_\text{t}}\right) = \frac{t}{\tau}`)}</div>
      <div class="eq">${tex(String.raw`v(t) = v_\text{t}\left(1 - e^{-t/\tau}\right)`)}</div>
      <p>Di sini τ = ${f(DR.tau)} s. Selepas satu τ bola mencapai ${tex.inline(String.raw`1 - \frac{1}{e}`)} = 63.2% daripada <i>v</i><sub>t</sub>; selepas 3τ, 95%; selepas 5τ, 99.3%. Ia tidak pernah benar-benar sampai.</p>
      <div class="charts">${chart({ x0: 0, x1: 2, y0: 0, y1: 4.5, xlabel: "masa (s)", ylabel: "laju (m/s)", cursor: 'drag', label: "Laju melawan masa menghampiri halaju terminal",
        series: [{ cls: 'trend', pts: [[0, DR.vt], [2, DR.vt]], tag: [1.62, DR.vt, "v<tspan dy=\"3\" font-size=\"8\">t</tspan>"] }, { pts: Array.from({ length: 41 }, (_, i) => [i * 0.05, M.linDrag(i * 0.05).v]) }, { cls: 'trend', pts: [[DR.tau, 0], [DR.tau, M.linDrag(DR.tau).v]] }],
        marks: [[DR.tau, M.linDrag(DR.tau).v, `63.2% pada τ = ${f(DR.tau, 1)} s`]] })}
        ${chart({ x0: 0, x1: 2, y0: 0, y1: 6, xlabel: "masa (s)", ylabel: "daya (N)", cursor: 'dragF', label: "Seretan dan berat melawan masa",
        series: [{ cls: 'trend', pts: [[0, DR.W], [2, DR.W]], tag: [1.2, DR.W, "berat <tspan font-style=\"italic\">mg</tspan>"] }, { pts: Array.from({ length: 41 }, (_, i) => [i * 0.05, M.linDrag(i * 0.05).D]), tag: [0.5, M.linDrag(0.5).D - 2.2, "seretan <tspan font-style=\"italic\">bv</tspan>"] }] })}</div>
      <p class="hintline">Anak panah di sini: ${(DRAG_SCALE * 100).toFixed(0)} cm bagi setiap newton. Klik bola untuk melihat gambar rajah jasad bebasnya yang hidup.</p>`,
    cam: { target: [STATIONS.drag, 2.8, 0], az: -10, el: 5, dist: 23 }, lit: 'drag', scene: 'drag', look: {},
    fig: "Sebiji bola jatuh dengan seretan −bv",
  },
  {
    kicker: "2.12 · AP Physics C", title: "Bendalir sebenar", sub: "kedudukan, dan hukum seretan yang mana",
    body: `
      <p class="lede">Kamirkan sekali lagi untuk mendapatkan kedudukan jatuh:</p>
      <div class="eq">${tex(String.raw`x(t) = \int_0^t v\,dt' = v_\text{t}\left[t - \tau\left(1 - e^{-t/\tau}\right)\right]`)}</div>
      <p>Selepas beberapa τ ini menjadi <i>v</i><sub>t</sub>(<i>t</i> − τ): bola jatuh seolah-olah ia sentiasa berada pada <i>v</i><sub>t</sub> tetapi bermula lewat τ (garis putus-putus di bawah).</p>
      <p>Seretan linear sah untuk objek kecil yang bergerak perlahan dalam bendalir pekat. Objek besar atau laju menolak bendalir ke tepi, dan seretan bertambah sebagai <i>kv</i>², seperti seretan kereta pada halaman 2.5. Maka ${tex.inline(String.raw`v_\text{t} = \sqrt{mg/k}`)}.</p>
      <table class="data">
        <tr><th>jatuhan</th><th><i>v</i><sub>t</sub></th><th>τ</th><th>seretan</th></tr>
        <tr><td>titisan kabus, 20 µm</td><td>${f(M.drop(1e-5).vLin * 100, 1)} cm/s</td><td>${f(M.drop(1e-5).tau * 1000, 1)} ms</td><td>${tex.inline(String.raw`bv`)}</td></tr>
        <tr><td>bola keluli dalam madu, 10 mm</td><td>${f(HN.vt * 100, 1)} cm/s</td><td>${f(HN.tau * 1000, 1)} ms</td><td>${tex.inline(String.raw`bv`)}</td></tr>
        <tr><td>titisan hujan, 2 mm</td><td>${f(M.drop(1e-3).vQuad, 1)} m/s</td><td>—</td><td>${tex.inline(String.raw`kv^2`)}</td></tr>
      </table>
      <p>Bagi titisan hujan, <i>bv</i> akan meramalkan ${f(M.drop(1e-3).vLin, 0)} m/s. Hakikatnya ia jatuh pada kira-kira 6.5 m/s, seperti yang diberikan oleh <i>kv</i>².</p>
      <p>Bola keluli dalam madu (dilukis 10× saiz sebenar) juga mengalami daya apungan <i>B</i>, jadi <i>mg</i> menjadi <i>mg</i> − <i>B</i> dan ${tex.inline(String.raw`v_\text{t} = \frac{mg - B}{b}`)}. Dengan τ hanya ${f(HN.tau * 1000, 1)} ms, ia mencapai laju terminal dalam jarak sebahagian kecil milimeter, jadi ia kelihatan tenggelam dengan sekata sejak awal.</p>
      <div class="charts">${chart({ x0: 0, x1: 2, y0: 0, y1: 7, xlabel: "masa (s)", ylabel: "jarak jatuh (m)", label: "Jarak jatuh melawan masa, dengan asimptotnya",
        series: [{ cls: 'trend', pts: [[DR.tau, 0], [2, DR.vt * (2 - DR.tau)]], tag: [1.25, DR.vt * 0.85 - 0.4, "v<tspan dy=\"3\" font-size=\"8\">t</tspan><tspan dy=\"-3\">(t − τ)</tspan>"] }, { pts: Array.from({ length: 41 }, (_, i) => [i * 0.05, M.linDrag(i * 0.05).x]) }] })}
        ${chart({ x0: 0, x1: 2, y0: 0, y1: 4.5, xlabel: "masa (s)", ylabel: "laju (m/s), v_t sama", label: "Seretan linear dan kuadratik, laju terminal sama",
        series: [{ cls: 'trend', pts: [[0, DR.vt], [2, DR.vt]] }, { pts: Array.from({ length: 41 }, (_, i) => [i * 0.05, M.quadV(i * 0.05)]), tag: [0.18, M.quadV(0.3), 'kv²'] }, { pts: Array.from({ length: 41 }, (_, i) => [i * 0.05, M.linDrag(i * 0.05).v]), tag: [0.5, M.linDrag(0.4).v - 1.3, 'bv'] }] })}</div>
      <p><i>kv</i>² lebih lemah daripada <i>bv</i> di bawah <i>v</i><sub>t</sub>, jadi dengan <i>v</i><sub>t</sub> yang sama ia menghampiri lebih cepat: ${(100 * M.quadV(DR.tau) / DR.vt).toFixed(0)}% pada <i>t</i> = τ, bukan 63%.</p>
      <p class="hintline">Anak panah di sini: ${HONEY_SCALE} m bagi setiap newton. Klik bola untuk melihat dayanya.</p>`,
    cam: { target: [STATIONS.honey, 0.68, 0], az: -12, el: 8, dist: 5.6 }, lit: 'honey', scene: 'honey', look: {},
    fig: "Bola keluli tenggelam dalam madu",
  },
];

// ---------- click a scene: what it breaks into ----------
export const PLATES = {
  tug: { text: `Kotak pucat ialah sistem: kedua-dua pemain seluncur dan tali. Tegangan pada A dan tegangan pada B ialah dalaman; keduanya sama besar dan berlawanan arah, jadi jumlahnya sifar. Berat setiap pemain seluncur dibatalkan oleh daya normal daripada ais. Tanpa daya luaran bersih, pusat jisim (cakera berempat) tidak boleh bergerak.`,
    facts: s => { const r = M.tug(s.tug.t), xc = M.xcm([TG.mA, TG.mB], [r.xA, r.xB]); return [["x<sub>A</sub>, v<sub>A</sub>", `${f(r.xA)} m, ${f(r.vA)} m/s`], ["x<sub>B</sub>, v<sub>B</sub>", `${f(r.xB)} m, ${f(r.vB)} m/s`], ["x<sub>cm</sub> = Σmx/Σm", `${f(Math.abs(xc) < 5e-3 ? 0 : xc)} m`], ["dalaman: T pada A + T pada B", `${TG.T} − ${TG.T} = 0 N`], ["luaran: ΣF<sub>ext</sub>", "0 N"]]; } },
  board: { text: `Apabila diasingkan, pasangan geseran kelihatan jelas: papan menyeret blok ke hadapan, blok menyeret papan ke belakang, ${f(BD.f)} N setiap satu. Dalam sistem blok + papan, keduanya saling membatalkan. Hanya tarikan F ialah daya luaran, jadi pusat jisim memecut pada F/M, di antara pecutan blok dan pecutan papan.`,
    facts: s => { const t = s.board.t, r = M.board(t); return [["ΣF<sub>ext</sub> = F", `${BD.F} N`], ["M = m + M<sub>papan</sub>", `${f(BD.M, 1)} kg`], ["a<sub>cm</sub> = ΣF<sub>ext</sub>/M", `${f(BD.aCm)} m/s²`], ["v<sub>blok</sub>, v<sub>papan</sub>", `${f(r.vBlock)}, ${f(r.vBoard)} m/s`], ["v<sub>cm</sub>", `${f(M.xcm([BD.m, BD.Mb], [r.vBlock, r.vBoard]))} m/s`]]; } },
  drag: { text: `Bola mengecil menjadi gambar rajah jasad bebasnya: berat ke bawah, seretan ke atas. Seretan ialah bv, jadi ia bertambah dengan laju sehingga sama dengan berat, dan daya bersih (merah) lenyap. Pecutan ialah g e<sup>−t/τ</sup>: terbesar pada permulaan, sifar pada laju terminal.`,
    facts: s => { const r = M.linDrag(s.drag.t); return [['time', `${f(s.drag.t)} s = ${f(s.drag.t / DR.tau, 1)} τ`], ["laju v", `${f(r.v)} m/s = ${(100 * r.v / DR.vt).toFixed(1)}% daripada v<sub>t</sub>`], ["seretan bv", `${f(r.D)} N`], ["berat mg", `${f(DR.W)} N`], ["daya bersih, a", `${f(DR.W - r.D)} N, ${f(r.a)} m/s²`]]; } },
  honey: { text: `Tiga daya, sudah seimbang: berat ke bawah; seretan dan apungan ke atas. Bola berada pada laju terminal, jadi imej strob terjarak sekata. Seretan di sini linear kerana nombor Reynolds ρvd/η, yang membandingkan penolakan bendalir ke tepi dengan kelikatannya, jauh di bawah 1.`,
    facts: () => [["berat mg", `${f(HN.W * 1000, 1)} mN`], ["julangan B", `${f(HN.B * 1000, 1)} mN`], ["seretan bv<sub>t</sub> (b = 6πηr)", `${f(HN.b * HN.vt * 1000, 1)} mN`], ["daya bersih", "0 N"], ["v<sub>t</sub>, τ", `${f(HN.vt * 100, 2)} cm/s, ${f(HN.tau * 1000, 1)} ms`], ["Nombor Reynolds", f(HN.Re, 3)]] },
  tension: { text: `Setiap tegangan terbahagi kepada komponen mengufuk dan komponen mencancang (kelabu). Komponen mengufuk sama besar dan berlawanan arah, jadi saling membatalkan. Kedua-dua komponen mencancang berjumlah sama dengan berat. Lebih mendatar tali, lebih kecil setiap komponen mencancang, jadi tegangan perlu lebih besar.`,
    facts: s => { const th = M.hangAngle(s.clock * M.SLOW), T = M.tension2(th), r = th * Math.PI / 180; return [["sudut θ", `${th.toFixed(1)}°`], ["setiap tegangan T", `${f(T)} N`], ["komponen mencancang T sin θ", `${f(T * Math.sin(r))} N × 2 = ${f(2 * T * Math.sin(r))} N`], ["komponen mengufuk T cos θ", `${f(T * Math.cos(r))} N, saling membatalkan`]]; } },
  plane: { text: `Empat daya, dua pasangan seimbang. Perhatikan bahawa ia bukan pasangan hukum ketiga: keempat-empatnya bertindak pada kapal terbang. Daya angkat dan berat seimbang kerana kapal terbang tidak naik atau turun; tujah dan seretan seimbang kerana lajunya tidak berubah.`,
    facts: () => [["daya angkat − berat", "0 N"], ["tujah − seretan", "0 N"], ['acceleration', "0 m/s²"], ['speed', `${M.PLANE.v} m/s, malar`]] },
  car: { text: `Berat dan daya normal saling membatalkan. Ke sisi terdapat dua daya: geseran statik daripada jalan, ke hadapan, dan seretan udara, ke belakang. Beza antara keduanya ialah daya bersih (merah).`,
    facts: s => { const c = M.car(s.car.t); return [["geseran jalan (ke hadapan)", `${f(M.CAR.F)} N`], ["seretan udara (ke belakang)", `${f(c.D)} N`], ["daya bersih", `${f(M.CAR.F - c.D)} N`], ['acceleration', `${f(c.a)} m/s²`], ['speed', `${f(c.v)} m/s`]]; } },
  rest: { text: `Blok mengecil menjadi satu titik, meninggalkan hanya daya yang bertindak padanya: gambar rajah jasad bebasnya. Dua daya yang sama besar dan berlawanan arah, jadi daya bersih ialah sifar dan ia kekal pegun.`,
    facts: () => [["berat F<sub>g</sub>", `${f(M.W1)} N ke bawah`], ["normal F<sub>N</sub>", `${f(M.FN)} N ke atas`], ["daya bersih", "0 N"]] },
  glide: { text: `Gambar rajah jasad bebas ini sama seperti blok yang pegun. Σ<i>F</i> = 0 tidak bermaksud “tidak bergerak”. Ia bermaksud “halaju tidak berubah”.`,
    facts: s => [['velocity', `${f(M.V_GLIDE)} m/s, malar`], ["daya bersih", "0 N"], ['acceleration', "0 m/s²"]] },
  second: { text: `Anak panah merah ialah daya bersih pada setiap blok: sama, iaitu 6.0 N. Bahagikan dengan setiap jisim untuk mendapatkan pecutannya.`,
    facts: s => [["2.0 kg: a = 6.0/2.0", `${f(M.A1)} m/s²`], ["4.0 kg: a = 6.0/4.0", `${f(M.A2)} m/s²`], ['time', `${f(s.second.t)} s`]] },
  friction: { text: `Empat daya pada blok, secara langsung. Ke atas dan ke bawah saling membatalkan. Ke sisi, geseran sepadan dengan tolakan sehingga tolakan melebihi ${f(M.F_SMAX)} N. Selepas itu geseran turun kepada ${f(M.F_K)} N dan bezanya memecut blok.`,
    facts: s => { const r = M.friction(s.friction.t); return [["tolakan F<sub>app</sub>", `${f(r.F)} N`], [`geseran (${r.kind})`, `${f(r.f)} N`], ["daya bersih", `${f(r.F - r.f)} N`], ['acceleration', `${f(r.a)} m/s²`]]; } },
  third: { text: `Apabila diasingkan seketika, pasangan ini mudah dilihat: A menolak B ke hadapan dengan ${f(M.CONTACT, 1)} N dan B menolak A ke belakang dengan ${f(M.CONTACT, 1)} N. Sama besar, arah berlawanan, pada blok yang berbeza.`,
    facts: () => [["F pada A (tolakan luar)", `${f(M.PUSH, 1)} N →`], ["F<sub>B pada A</sub>", `${f(M.CONTACT, 1)} N ←`], ["F<sub>A pada B</sub>", `${f(M.CONTACT, 1)} N →`], ["kedua-duanya memecut pada", `${f(M.A_PAIR, 1)} m/s²`]] },
  incline: { text: `Berat (lurus ke bawah) digantikan dengan dua komponennya sepanjang paksi condong. Daya normal membatalkan komponen ke dalam cerun. Komponen sepanjang cerun ialah daya bersih, jadi blok memecut menuruni landaian.`,
    facts: () => [["mg sin θ", `${f(M.W_PAR)} N`], ["mg cos θ = F<sub>N</sub>", `${f(M.W_PERP)} N`], ["a = g sin θ", `${f(M.A_INC)} m/s²`]] },
};
