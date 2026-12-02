// Chapter 3, page by page (after the AP Physics 1 organizer, Units 4 and 6, and AP Physics C
// gravitation and orbits). Text and a chart on the
// left page; on the right, the camera, the lit scene and what is shown. Numbers from model.js.
import * as M from './model.js';
import { STATIONS, V_SCALE, A_SCALE, F_SCALE, ROAD, COASTER, SPACE, ORBIT, WELLS } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 2) => (x < 0 ? '−' : '') + Math.abs(x).toFixed(n);
const cm = x => (x * 100).toFixed(x * 100 < 1 ? 1 : 0);
const deg = r => r * 180 / Math.PI;

// ---------- small SVG charts for the left page ----------
const W = 420, H = 150, P = { l: 44, r: 14, t: 16, b: 30 };
function chart({ x0, x1, y0, y1, series, xlabel, ylabel, marks = [], cursor, label }) {
  const sx = x => P.l + (x - x0) / (x1 - x0) * (W - P.l - P.r), sy = y => P.t + (1 - (y - y0) / (y1 - y0)) * (H - P.t - P.b);
  const paths = series.map(s => `<path class="${s.cls || 'curve'}" d="${s.pts.map(([x, y], i) => `${i ? 'L' : 'M'}${sx(x).toFixed(1)},${sy(y).toFixed(1)}`).join('')}"/>` + (s.tag ? `<text class="lab" x="${sx(s.tag[0]) + 4}" y="${sy(s.tag[1]) - 6}">${s.tag[2]}</text>` : '')).join('');
  const mk = marks.map(([x, y, t, dx = 6, dy = 14]) => `<circle class="mark" cx="${sx(x)}" cy="${sy(y)}" r="3.5"/><text class="ax" x="${sx(x) + dx}" y="${sy(y) + dy}">${t}</text>`).join('');
  const zero = y0 < 0 && y1 > 0 ? `<line class="zero" x1="${P.l}" x2="${W - P.r}" y1="${sy(0)}" y2="${sy(0)}"/>` : '';
  return `<svg class="chart" viewBox="0 0 ${W} ${H}" role="img" aria-label="${label}">
    <rect class="frame" x="${P.l}" y="${P.t}" width="${W - P.l - P.r}" height="${H - P.t - P.b}"/>${zero}${paths}${mk}
    <text class="ax" x="${P.l - 6}" y="${sy(y1) + 4}" text-anchor="end">${y1}</text><text class="ax" x="${P.l - 6}" y="${sy(y0) + 4}" text-anchor="end">${y0}</text>
    <text class="ax" x="${P.l}" y="${H - 9}">${x0}</text><text class="ax" x="${W - P.r}" y="${H - 9}" text-anchor="end">${x1}</text>
    <text class="lab" x="${P.l + 6}" y="${P.t + 13}">${ylabel}</text><text class="ax" x="${(P.l + W - P.r) / 2}" y="${H - 9}" text-anchor="middle">${xlabel}</text>
    ${cursor ? `<circle class="cursor" r="4.5" data-cursor="${cursor}"/>` : ''}
  </svg>`;
}
export const CH = { sx: (x, x0, x1) => P.l + (x - x0) / (x1 - x0) * (W - P.l - P.r), sy: (y, y0, y1) => P.t + (1 - (y - y0) / (y1 - y0)) * (H - P.t - P.b) };
const curve = (x0, x1, fn, n = 60) => Array.from({ length: n + 1 }, (_, i) => { const x = x0 + (x1 - x0) * i / n; return [x, fn(x)]; });

const lapW = M.period(M.V1, M.BALL.r);
const vb = M.loopV(0), Nb = M.loopN(0), Nt = M.loopN(Math.PI);
const r1 = M.SAT.r1, r2 = M.SAT.r2, RE = M.EARTH.R;
const Kp = 0.5 * M.SAT_M * M.ELL.vp ** 2, Ka = 0.5 * M.SAT_M * M.ELL.va ** 2;
const dE = M.circE(M.SAT.r2) - M.circE(M.SAT.r1), dU = M.Ugrav(M.SAT.r2) - M.Ugrav(M.SAT.r1);
const F1 = M.gravF(M.SPHERES.m1, M.SPHERES.m2, M.SPHERES.rMin), F3 = M.gravF(M.SPHERES.m1, M.SPHERES.m2, M.SPHERES.rMax);

export const PAGES = [
  {
    kicker: "Bab 3", title: "Gerakan membulat", sub: "laju malar, masih memecut",
    body: `
      <p class="lede">Sebiji bola yang dipusing pada tali mengekalkan laju yang sama, namun ia memecut sepanjang masa. Halajunya berubah <b>arah</b> pada setiap titik pada bulatan.</p>
      <p>Halaju ialah vektor: ia berubah jika magnitud <i>atau</i> arahnya berubah. Bola ini bergerak mengelilingi meja licin pada ${f(M.V1, 1)} m/s dengan tali ${f(M.BALL.r)} m; imej samar, setiap ⅛ pusingan, berjarak sama.</p>
      <table class="data">
        <tr><td><i>v</i> (biru)</td><td>tangen kepada bulatan</td></tr>
        <tr><td>${tex.inline(String.raw`a_\text{c} = v^2/r`)} (merah)</td><td>${f(M.ac(M.V1, M.BALL.r))} m/s², ke pusat, ⟂ <i>v</i></td></tr>
        <tr><td>${tex.inline(String.raw`T = 2\pi r/v`)}</td><td>${f(lapW)} s setiap pusingan</td></tr>
      </table>
      <div class="charts">${chart({ x0: 0, x1: 5, y0: -3, y1: 3, xlabel: "masa (s)", ylabel: "halaju (m/s)", cursor: 'whirl', label: "Satu komponen halaju berayun manakala laju kekal malar",
        series: [{ pts: curve(0, 5, t => M.uniform(M.BALL.r, M.V1, t).vx, 120), tag: [0.15, -2.2, "v<tspan dy=\"3\" font-size=\"8\">x</tspan>"] }, { cls: 'trend', pts: [[0, M.V1], [5, M.V1]], tag: [3.6, M.V1 + 0.1, 'speed'] }] })}</div>
      <p class="hintline">Klik bola untuk mencari Δv. ${cm(V_SCALE)} cm bagi setiap m/s, ${cm(A_SCALE)} cm bagi setiap m/s².</p>`,
    cam: { target: [STATIONS.whirl, 0.1, 0.05], az: -18, el: 40, dist: 5.2 }, lit: 'whirl', scene: 'whirl', look: {},
    fig: "Bola pada seutas tali, dilihat dari atas",
  },
  {
    kicker: '3.1', title: "Daya memusat", sub: "satu tugas, bukan daya baharu",
    body: `
      <p class="lede">Pecutan ke arah pusat memerlukan daya bersih ke arah pusat: ${tex.inline(String.raw`\Sigma F = ma_\text{c} = \frac{mv^2}{r}`)}. Ini bukan jenis daya baharu, hanya daya sebenar yang menghala ke dalam:</p>
      <table class="data">
        <tr><td>bola pada tali</td><td>tegangan <i>T</i></td></tr>
        <tr><td>air dalam baldi yang diayun</td><td>daya normal daripada baldi</td></tr>
        <tr><td>kereta pada lengkung mendatar</td><td>geseran statik <i>f</i><sub>s</sub></td></tr>
        <tr><td>kereta pada lengkung condong</td><td>sebahagian daripada daya normal</td></tr>
        <tr><td>Bulan mengelilingi Bumi</td><td>graviti <i>F</i><sub>g</sub></td></tr>
      </table>
      <p>Di sini <i>F</i><sub>N</sub> = <i>mg</i>, dan ${tex.inline(String.raw`T = \frac{mv^2}{r}`)}: ${f(M.tension(M.V1))} N pada ${f(M.V1, 1)} m/s, <b>${f(M.tension(M.V2))} N</b> pada ${f(M.V2, 1)} m/s. Laju digandakan, tegangan menjadi empat kali ganda; jejari dikurangkan separuh, tegangan menjadi dua kali ganda.</p>
      <div class="charts">${chart({ x0: 0, x1: 5, y0: 0, y1: 6, xlabel: "laju v (m/s)", ylabel: "tegangan T (N)", label: "Tegangan bertambah mengikut kuasa dua laju",
        series: [{ pts: curve(0, 5, v => Math.min(M.tension(v), 6)) }], marks: [[M.V1, M.tension(M.V1), `${f(M.tension(M.V1), 1)} N`], [M.V2, M.tension(M.V2), `${f(M.tension(M.V2), 1)} N`, -44, 4]] })}</div>
      <p class="hintline">Klik sebiji bola: gambar rajah jasad bebas. ${cm(F_SCALE)} cm setiap N.</p>`,
    cam: { target: [STATIONS.double, 0.1, 0.1], az: -10, el: 38, dist: 11.5 }, lit: 'double', scene: 'double', look: {},
    fig: "2.0 m/s dan 4.0 m/s pada tali yang sama",
  },
  {
    kicker: '3.2', title: "Kereta di selekoh", sub: "geseran menyebabkan pembelokan",
    body: `
      <p class="lede">Pada lengkung mendatar, satu-satunya daya sisi pada kereta ialah <b>geseran statik</b> jalan, ke arah pusat. Statik, kerana tayar tidak menggelongsor ke sisi; nilainya paling banyak μ<sub>s</sub><i>F</i><sub>N</sub>.</p>
      <table class="data eqs">
        <tr><td>${tex.inline(String.raw`\Sigma F_y = 0`)}</td><td>${tex.inline(String.raw`F_\text{N} = mg = ${f(M.CAR.W / 1000)}\ \text{kN}`)}</td></tr>
        <tr><td>${tex.inline(String.raw`\Sigma F_x = ma_\text{c}`)}</td><td>${tex.inline(String.raw`f_\text{s} = mv^2/r = ${f(M.CAR.f / 1000)}\ \text{of}\ ${f(M.CAR.fmax / 1000)}\ \text{kN}`)}</td></tr>
      </table>
      <p>${tex.inline(String.raw`\mu_\text{s} mg = \frac{mv^2}{r}`)}; jisim terbatal:</p>
      <div class="eq">${tex(String.raw`v_\text{max} = \sqrt{\mu_\text{s} gr} = ${f(M.CAR.vmax)}\ \text{m/s}`)}</div>
      <p>Jika lebih laju daripada itu, kereta tergelincir keluar sepanjang tangen: lurus ke hadapan, bukan tercampak ke luar.</p>
      <div class="charts">${chart({ x0: 0, x1: 12, y0: 0, y1: 16, xlabel: "laju v (m/s)", ylabel: "geseran diperlukan (kN)", cursor: 'flatcar', label: "Geseran yang diperlukan melawan laju, dan nilai maksimum yang boleh diberikan oleh jalan",
        series: [{ pts: curve(0, 12, v => Math.min(M.CAR.m * v * v / M.CAR.r / 1000, 16)) }, { cls: 'trend', pts: [[0, M.CAR.fmax / 1000], [12, M.CAR.fmax / 1000]], tag: [0.3, M.CAR.fmax / 1000 + 0.3, 'μs·mg'] }],
        marks: [[M.CAR.vmax, M.CAR.fmax / 1000, `v<tspan dy="3" font-size="8">max</tspan><tspan dy="-3"> ${f(M.CAR.vmax, 1)}</tspan>`, 8, 18]] })}</div>
      <p class="hintline">Klik kereta untuk gambar rajah jasad bebasnya. Dilukis 1:4; ${cm(ROAD.kN)} cm setiap kN, ${cm(ROAD.v)} cm setiap m/s.</p>`,
    cam: { target: [STATIONS.flatcar, 0.2, 0.3], az: -14, el: 48, dist: 21 }, lit: 'flatcar', scene: 'flatcar', look: {},
    fig: `Lengkung ${M.CAR.r} m pada ${f(M.CAR.v, 1)} m/s`,
  },
  {
    kicker: '3.3', title: "Diputar membentuk kon", sub: "tali condong",
    body: `
      <p class="lede">Putarkan bola pada tali dan tali tidak boleh kekal mendatar: sesuatu mesti menahan bola melawan graviti. Tali condong ke bawah sehingga tarikannya melakukan kedua-dua tugas.</p>
      <p>Ukur θ dari garis tegak. Maka komponen mengufuk menggunakan sin θ dan komponen mencancang menggunakan cos θ:</p>
      <table class="data eqs">
        <tr><td>${tex.inline(String.raw`\Sigma F_y = 0`)}</td><td>${tex.inline(String.raw`T\cos\theta = mg`)}, jadi ${tex.inline(String.raw`T = mg/\cos\theta = ${f(M.CONE.T)}\ \text{N}`)}</td></tr>
        <tr><td>${tex.inline(String.raw`\Sigma F_x = ma_\text{c}`)}</td><td>${tex.inline(String.raw`T\sin\theta = mv^2/r = ${f(M.CONE.Tx)}\ \text{N}`)}</td></tr>
      </table>
      <p>Bahagikan satu dengan yang lain dan tegangan terbatal:</p>
      <div class="eq">${tex(String.raw`g\tan\theta = \frac{v^2}{r} = a_\text{c}`)}</div>
      <p>Di sini tali ${f(M.CONE.L, 1)} m pada θ = ${M.CONE.thetaDeg}° membentuk bulatan berjejari <i>r</i> = ${f(M.CONE.r)} m, jadi bola mesti bergerak pada ${f(M.CONE.v)} m/s, satu pusingan setiap ${f(M.period(M.CONE.v, M.CONE.r))} s. Tali yang betul-betul mendatar mustahil: tiada apa yang mengimbangi <i>mg</i>.</p>
      <p class="hintline">Klik bola untuk membahagikan tegangan. Daya ${cm(F_SCALE)} cm setiap newton.</p>`,
    cam: { target: [STATIONS.cone, 1.25, 0], az: -14, el: 24, dist: 5.6 }, lit: 'cone', scene: 'cone', look: {},
    fig: `Tali ${f(M.CONE.L, 1)} m pada ${M.CONE.thetaDeg}° daripada garis tegak`,
  },
  {
    kicker: '3.4', title: "Bulatan menegak", sub: "puncak dan dasar gelung",
    body: `
      <p class="lede">Dalam gelung mencancang, graviti turut terlibat. Di bawah dan di atas, pusat berada lurus ke atas atau ke bawah, jadi daya bersih di situ adalah mencancang: ${tex.inline(String.raw`\frac{mv^2}{r}`)}.</p>
      <table class="data eqs">
        <tr><td>bawah: ${tex.inline(String.raw`F_\text{N} - mg = mv^2/r`)}</td><td>${tex.inline(String.raw`F_\text{N} = m(v^2/r + g) = ${f(Nb / 1000, 1)}\ \text{kN}`)}</td></tr>
        <tr><td>atas: ${tex.inline(String.raw`F_\text{N} + mg = mv^2/r`)}</td><td>${tex.inline(String.raw`F_\text{N} = m(v^2/r - g) = ${f(Nt / 1000, 1)}\ \text{kN}`)}</td></tr>
      </table>
      <div class="eq">${tex(String.raw`F_\text{N top} = 0: \quad v_\text{min} = \sqrt{gr} = ${f(M.LOOP.vmin)}\ \text{m/s}`)}</div>
      <p>Sama seperti baldi air yang diayun di atas kepala. Kereta ${M.LOOP.m} kg ini sampai ke puncak gelung pada ${f(M.LOOP.vTop, 1)} m/s dan mencapai ${f(vb, 1)} m/s di bawah; di antara kedua-duanya, sebahagian daya bersih mempercepat atau memperlahankannya.</p>
      <div class="charts">${chart({ x0: 0, x1: 360, y0: 0, y1: 35, xlabel: "sudut mengelilingi gelung dari bawah (°)", ylabel: "daya normal (kN)", cursor: 'loop', label: "Daya normal sepanjang gelung",
        series: [{ pts: curve(0, 360, d => M.loopN(d * Math.PI / 180) / 1000, 90) }, { cls: 'trend', pts: [[0, M.LOOP.W / 1000], [360, M.LOOP.W / 1000]], tag: [8, M.LOOP.W / 1000 + 0.5, 'mg'] }],
        marks: [[180, Nt / 1000, `top ${f(Nt / 1000, 1)}`, 10, -10]] })}</div>
      <p class="hintline">Klik kereta untuk gambar rajah jasad bebas. Dilukis 1:5, daya ${cm(COASTER.kN)} cm setiap kN.</p>`,
    cam: { target: [STATIONS.loop + 0.75, 1.3, 0], az: -8, el: 6, dist: 12 }, lit: 'loop', scene: 'loop', look: {},
    fig: `Gelung ${f(M.LOOP.r, 0)} m, ${f(M.LOOP.vTop, 0)} m/s di puncak`,
  },
  {
    kicker: '3.5', title: "Selekoh condong", sub: "condongkan jalan",
    body: `
      <p class="lede">Condongkan jalan dan daya normal turut condong, sebanyak sudut kecondongan θ. Komponen mengufuknya membelokkan kereta, tanpa sebarang geseran.</p>
      <table class="data eqs">
        <tr><td>${tex.inline(String.raw`\Sigma F_y = 0`)}</td><td>${tex.inline(String.raw`F_\text{N}\cos\theta = mg,\ F_\text{N} = ${f(M.BANK.N / 1000)}\ \text{kN}`)}</td></tr>
        <tr><td>${tex.inline(String.raw`\Sigma F_x = ma_\text{c}`)}</td><td>${tex.inline(String.raw`F_\text{N}\sin\theta = mv^2/r = ${f(M.BANK.Nx / 1000)}\ \text{kN}`)}</td></tr>
      </table>
      <div class="eq">${tex(String.raw`\tan\theta = \frac{v^2}{rg}`)}</div>
      <p>Setiap kecondongan mempunyai satu laju yang sesuai, ${tex.inline(String.raw`\sqrt{rg\tan\theta}`)}: ${f(M.BANK.v)} m/s di sini. Jika lebih laju, kereta terbawa ke atas cerun; jika lebih perlahan, kereta tergelincir ke bawah.</p>
      <div class="charts">${chart({ x0: 0, x1: 45, y0: 0, y1: 10, xlabel: "sudut kecondongan θ (°)", ylabel: "laju sesuai (m/s)", label: "Laju yang sesuai melawan sudut kecondongan untuk lengkung 10 m",
        series: [{ pts: curve(0, 45, d => M.bankSpeed(d)) }], marks: [[M.BANK.thetaDeg, M.BANK.v, `${M.BANK.thetaDeg}°: ${f(M.BANK.v)} m/s`]] })}</div>
      <p class="hintline">Klik kereta untuk membahagikan daya normal. Dilukis 1:4, daya ${cm(ROAD.kN)} cm setiap kN.</p>`,
    cam: { target: [STATIONS.bank, 0.3, 0.3], az: -14, el: 30, dist: 21 }, lit: 'bank', scene: 'bank', look: {},
    fig: `Condong pada ${M.BANK.thetaDeg}°, tanpa geseran`,
  },
  {
    kicker: '3.6', title: "Halaju sudut", sub: "v = rω",
    body: `
      <p class="lede">Setiap titik pada cakera yang berputar berputar melalui sudut yang sama dalam masa yang sama: satu <b>halaju sudut</b> ω. Titik yang lebih jauh meliputi jarak lebih besar, jadi bergerak lebih laju.</p>
      <table class="data eqs">
        <tr><td>${tex.inline(String.raw`\omega = \Delta\theta/t`)}</td><td>rad/s (atau rpm)</td></tr>
        <tr><td>${tex.inline(String.raw`s = r\Delta\theta`)}</td><td>panjang lengkok; 1 rad apabila ${tex.inline(String.raw`s = r`)}</td></tr>
        <tr><td>${tex.inline(String.raw`v = r\omega`)}</td><td>laju tangen; ${tex.inline(String.raw`T = 2\pi/\omega`)}</td></tr>
      </table>
      <p>Pada ω = ${f(M.DISC.w)} rad/s (${f(M.radToRpm(M.DISC.w), 1)} rpm; ${tex.inline(String.raw`\text{rpm} \times \frac{2\pi}{60} = \text{rad/s}`)}) bongkah pada ${f(M.DISC.r1)} m bergerak pada ${f(M.DISC.v1)} m/s, manakala yang dua kali ganda lebih jauh bergerak pada ${f(M.DISC.v2)} m/s. Kedua-duanya mengambil ${f(M.DISC.T)} s untuk satu pusingan; jisim tidak penting.</p>
      <div class="charts">${chart({ x0: 0, x1: 1, y0: 0, y1: 3, xlabel: "jarak dari pusat r (m)", ylabel: "laju v (m/s)", label: "Laju bertambah berkadar terus dengan jejari",
        series: [{ pts: [[0, 0], [1, M.DISC.w]], tag: [0.06, 1.0, "kecerunan = ω"] }], marks: [[M.DISC.r1, M.DISC.v1, 'v₁'], [M.DISC.r2, M.DISC.v2, 'v₂']] })}</div>
      <p class="hintline">Klik cakera untuk melihat satu radian yang disapu.</p>`,
    cam: { target: [STATIONS.disc, 0.05, 0.05], az: -16, el: 40, dist: 5.6 }, lit: 'disc', scene: 'disc', look: {},
    fig: `ω = ${f(M.DISC.w, 1)} rad/s`,
  },
  {
    kicker: '3.7', title: "Graviti", sub: "setiap jisim menarik setiap jisim lain",
    body: `
      <p class="lede">Setiap jisim menarik setiap jisim lain dengan daya yang berkadar dengan kedua-dua jisim dan berkadar songsang dengan kuasa dua jarak di antara pusatnya.</p>
      <div class="eq">${tex(String.raw`F_\text{g} = \frac{G m_1 m_2}{r^2}`)}</div>
      <p><i>G</i> = 6.67 × 10⁻¹¹ N·m²/kg². Sfera ini menarik dengan ${f(F1 * 1e6, 0)} μN pada jarak ${f(M.SPHERES.rMin, 1)} m (berat separuh butir beras); tiga kali ganda lebih jauh, sembilan kali lebih kecil: ${f(F3 * 1e6, 1)} μN. Bumi memberikan ${tex.inline(String.raw`g = \frac{GM_\text{E}}{R_\text{E}^2} = ${f(M.EARTH.g)}\ \text{m/s}^2`)}: ${f(M.gravF(M.EARTH.M, M.PERSON, M.EARTH.R), 0)} N pada seorang yang berjisim ${M.PERSON} kg, tepat <i>mg</i>.</p>
      <table class="data">
        <tr><td>${tex.inline(String.raw`2m_1,\ 2m_2,\ 3r`)}</td><td>${tex.inline(String.raw`2 \times 2 / 3^2`)}</td><td>${tex.inline(String.raw`4/9\,F`)}</td></tr>
        <tr><td>${tex.inline(String.raw`4m_1,\ m_2,\ \tfrac12 r`)}</td><td>${tex.inline(String.raw`4 \times 1 / 0.5^2`)}</td><td>${tex.inline(String.raw`${f(M.ratio(4, 1, 0.5), 0)}\,F`)}</td></tr>
      </table>
      <div class="charts">${chart({ x0: 0.8, x1: 3.2, y0: 0, y1: 220, xlabel: "jarak antara pusat r (m)", ylabel: "daya (μN)", cursor: 'gravity', label: "Daya graviti melawan jarak: songsang kuasa dua",
        series: [{ pts: curve(0.8, 3.2, r => M.gravF(M.SPHERES.m1, M.SPHERES.m2, r) * 1e6, 80) }] })}</div>
      <p class="hintline">Klik untuk membandingkan pecutan. ${f(SPACE.uN * 1000, 0)} mm setiap μN.</p>`,
    cam: { target: [STATIONS.gravity + 0.15, 0.85, 0], az: -10, el: 12, dist: 14 }, lit: 'gravity', scene: 'gravity', look: {},
    fig: `${M.SPHERES.m1} kg dan ${M.SPHERES.m2} kg besi`,
  },
  {
    kicker: '3.8', title: "Orbit", sub: "graviti pada seutas tali",
    body: `
      <p class="lede">Satelit dalam orbit membulat ialah bola pada tali, dengan graviti sebagai tali. Untuk sebarang masalah di angkasa, mulakan daripada <i>F</i><sub>g</sub> = <i>F</i><sub>c</sub>:</p>
      <div class="eq">${tex(String.raw`\frac{GMm}{r^2} = \frac{mv^2}{r} \quad\rightarrow\quad v = \sqrt{\frac{GM}{r}}`)}</div>
      <p>Jisim satelit itu sendiri terbatal. Masukkan ${tex.inline(String.raw`v = \frac{2\pi r}{T}`)} dan terhasillah hukum ketiga Kepler, <i>T</i>² ∝ <i>r</i>³:</p>
      <div class="eq">${tex(String.raw`T^2 = \left(\frac{4\pi^2}{GM}\right) r^3`)}</div>
      <table class="data">
        <tr><th>jejari orbit</th><th><i>v</i></th><th><i>T</i></th><th><i>a</i></th></tr>
        <tr><td>2 <i>R</i><sub>E</sub> = ${f(r1 / 1e6 * 1000, 0)} km</td><td>${f(M.orbitV(r1) / 1000)} km/s</td><td>${f(M.orbitT(r1) / 3600)} j</td><td>${f(M.orbitA(r1))} m/s²</td></tr>
        <tr><td>4 <i>R</i><sub>E</sub> = ${f(r2 / 1e6 * 1000, 0)} km</td><td>${f(M.orbitV(r2) / 1000)} km/s</td><td>${f(M.orbitT(r2) / 3600)} j</td><td>${f(M.orbitA(r2))} m/s²</td></tr>
      </table>
      <p>Orbit lebih tinggi: tempoh lebih panjang, laju <b>lebih perlahan</b>. Ini bertentangan dengan cakera, yang setiap titiknya berkongsi satu ω dan bahagian luar bergerak paling laju. Orbit sebenar ialah elips dengan planet pada satu fokus (hukum pertama Kepler), menyapu luas yang sama dalam masa yang sama (hukum keduanya). Halaman seterusnya melukis satu orbit.</p>
      <p class="hintline">Ditunjukkan 3600× lebih laju: satu saat di sini ialah satu jam. 1 m setiap ${f(1 / ORBIT.draw / 1e6 * 1000, 0)} km; ${cm(ORBIT.v)} cm setiap km/s, ${cm(ORBIT.a)} cm setiap m/s².</p>`,
    cam: { target: [STATIONS.orbit, 1.6, 0.2], az: -14, el: 36, dist: 34 }, lit: 'orbit', scene: 'orbit', look: {},
    fig: "Orbit pada 2 dan 4 jejari Bumi",
  },
  {
    kicker: '3.9', title: "Orbit elips", sub: "luas sama dalam masa yang sama",
    body: `
      <p class="lede">Kebanyakan orbit ialah elips, dengan Bumi pada satu fokus (hukum pertama Kepler). Graviti tidak mempunyai tork terhadap pusat Bumi, jadi momentum sudut <i>mvr</i><sub>⊥</sub> adalah abadi. Pada perigi dan apogi <i>v</i> ⟂ <i>r</i>:</p>
      <div class="eq">${tex(String.raw`r_\text{p} v_\text{p} = r_\text{a} v_\text{a}`)}</div>
      <table class="data">
        <tr><td>perigi, 2 <i>R</i><sub>E</sub></td><td><i>v</i><sub>p</sub> = ${f(M.ELL.vp / 1000)} km/s</td></tr>
        <tr><td>apogi, 6 <i>R</i><sub>E</sub></td><td><i>v</i><sub>a</sub> = ${f(M.ELL.va / 1000)} km/s</td></tr>
      </table>
      <p>Tiga kali ganda lebih jauh, sepertiga laju. Jejari menyapu luas yang sama dalam masa yang sama (hukum kedua Kepler); hukum ketiganya berlaku dengan paksi semi-major <i>a</i> menggantikan <i>r</i>.</p>
      <div class="charts">${chart({ x0: 0, x1: 360, y0: 0, y1: 8, xlabel: "sudut dari perigi (°)", ylabel: "laju (km/s)", cursor: 'kepler', label: "Laju mengelilingi elips: paling laju di perigi, paling perlahan di apogi",
        series: [{ pts: curve(0, 360, d => M.ellV(d * Math.PI / 180) / 1000, 120) }],
        marks: [[180, M.ELL.va / 1000, `apogee ${f(M.ELL.va / 1000)}`, -36, -12]] })}</div>
      <p class="hintline">Klik untuk perigi dan apogi. Baji: satu jam setiap satu (biru: yang terakhir). 3600×; ${cm(ORBIT.v)} cm setiap km/s.</p>`,
    cam: { target: [STATIONS.kepler + 0.6, 1.8, 0.3], az: -6, el: 62, dist: 41 }, lit: 'kepler', scene: 'kepler', look: {},
    fig: "Perigi 2, apogi 6 jejari Bumi",
  },
  {
    kicker: '3.10', title: "Tenaga pada orbit", sub: "tenaga kinetik dan tenaga keupayaan bertukar",
    body: `
      <p class="lede">Hanya graviti yang bertindak, dan graviti ialah daya konservatif, jadi sistem satelit–Bumi mengekalkan tenaga mekanikalnya:</p>
      <div class="eq">${tex(String.raw`\tfrac12 mv^2 - \frac{GMm}{r} = E, \quad \text{constant}`)}</div>
      <p>Ketika jatuh ke arah perigi, graviti mempunyai komponen sepanjang <i>v</i>. Ia melakukan kerja positif: ${tex.inline(String.raw`U = -\frac{GMm}{r}`)} berkurang dan <i>K</i> bertambah sebanyak itu juga. Ketika mendaki keluar, komponen yang sama memperlahankannya.</p>
      <table class="data">
        <tr><th>${M.SAT_M} kg</th><th><i>K</i></th><th><i>U</i></th><th><i>E</i></th></tr>
        <tr><td>perigi</td><td>${f(Kp / 1e9, 1)} GJ</td><td>${f(M.Ugrav(M.ELL.rp) / 1e9, 1)} GJ</td><td>${f(M.ELL.E / 1e9, 1)} GJ</td></tr>
        <tr><td>apogi</td><td>${f(Ka / 1e9, 1)} GJ</td><td>${f(M.Ugrav(M.ELL.ra) / 1e9, 1)} GJ</td><td>${f(M.ELL.E / 1e9, 1)} GJ</td></tr>
      </table>
      <div class="charts">${chart({ x0: 0, x1: 360, y0: -35, y1: 25, xlabel: "sudut dari perigi (°)", ylabel: "tenaga (GJ)", label: "Tenaga kinetik, keupayaan dan jumlah mengelilingi elips",
        series: [{ pts: curve(0, 360, d => 0.5 * M.SAT_M * M.ellV(d * Math.PI / 180) ** 2 / 1e9, 120), tag: [172, 5, 'K'] },
                 { pts: curve(0, 360, d => M.Ugrav(M.ellR(d * Math.PI / 180)) / 1e9, 120), tag: [172, -20, 'U'] },
                 { cls: 'curve total', pts: [[0, M.ELL.E / 1e9], [360, M.ELL.E / 1e9]], tag: [262, M.ELL.E / 1e9 + 0.5, "E = K + U"] }] }).replace('</svg>', '<circle class="cursor" r="4.5" data-cursor="orbitK"/><circle class="cursor" r="4.5" data-cursor="orbitU"/></svg>')}</div>
      <p class="hintline">Klik satelit untuk membahagikan graviti sepanjang dan merentasi <i>v</i>. ${f(ORBIT.kN * 100, 0)} cm setiap kN; palang ${f(ORBIT.GJ * 100, 0)} cm setiap GJ.</p>`,
    cam: { target: [STATIONS.orbitE + 0.1, 1.9, 0.3], az: -6, el: 36, dist: 36 }, lit: 'orbitE', scene: 'orbitE', look: {},
    fig: `Satelit ${M.SAT_M} kg, K + U = E`,
  },
  {
    kicker: "3.11 · AP Physics C", title: "Tenaga keupayaan", sub: "U = −GMm/r, sifar pada infiniti",
    body: `
      <p class="lede">Jauh dari tanah, <i>g</i> berubah dan <i>mgh</i> tidak lagi tepat. Tetapkan <i>U</i> = 0 pada infiniti; kamirkan ${tex.inline(String.raw`F_r = -\frac{GMm}{r^2}`)}:</p>
      <div class="eq">${tex(String.raw`U = -\int_\infty^r F_r\,dr' = GMm\left[-\frac{1}{r'}\right]_\infty^r = -\frac{GMm}{r}`)}</div>
      <p>Negatif, kerana graviti melakukan kerja positif menarik <i>m</i> dari infiniti. Hanya beza yang penting, dan ${tex.inline(String.raw`-\frac{dU}{dr}`)} memberikan semula <i>F</i><sub>r</sub>. Berhampiran tanah, <i>r</i> = <i>R</i> + <i>h</i> dengan <i>h</i> ≪ <i>R</i>:</p>
      <div class="eq">${tex(String.raw`\Delta U \approx \left(\frac{GMm}{R^2}\right) h = mgh`)}</div>
      <div class="charts">${chart({ x0: 0, x1: 2, y0: 0, y1: 130, xlabel: "ketinggian h (jejari Bumi)", ylabel: "ΔU dari permukaan tanah (GJ)", label: "mgh melawan perubahan tenaga keupayaan yang tepat, 1000 kg",
        series: [{ pts: curve(0, 2, h => (M.Ugrav(RE * (1 + h)) - M.Ugrav(RE)) / 1e9), tag: [1.5, 34, 'exact'] }, { cls: 'trend', pts: curve(0, 2, h => M.SAT_M * M.EARTH.g * h * RE / 1e9, 2), tag: [1.25, 96, 'mgh'] }] })}</div>
      <p class="hintline"><i>mgh</i> terlebih ${f(100e3 / M.EARTH.R * 100, 1)}% pada 100 km; klik lengkung itu. 1 m setiap ${f(1 / ORBIT.draw / 1e6 * 1000, 0)} km melintang, ${cm(WELLS.GJ)} cm setiap GJ ke bawah, ${cm(WELLS.kN)} cm setiap kN.</p>`,
    cam: { target: [STATIONS.well + 3.8, 1.3, 0], az: -8, el: 10, dist: 30 }, lit: 'well', scene: 'well', look: {},
    fig: `U(r) bagi satelit ${M.SAT_M} kg`,
  },
  {
    kicker: "3.12 · AP Physics C", title: 'Escape', sub: "terikat di bawah sifar",
    body: `
      <p class="lede">Dalam orbit membulat ${tex.inline(String.raw`mv^2 = \frac{GMm}{r}`)}, maka ${tex.inline(String.raw`K = -\frac{U}{2}`)} dan</p>
      <div class="eq">${tex(String.raw`E = K + U = -\frac{GMm}{2r}`)}</div>
      <p>Menaikkan ${M.SAT_M} kg dari 2 ke 4 <i>R</i><sub>E</sub> memerlukan ${f(dE / 1e9, 1)} GJ, namun ia menjadi lebih perlahan: <i>U</i> bertambah ${f(dU / 1e9, 1)} GJ, <i>K</i> berkurang ${f(dE / 1e9, 1)}. Untuk sampai ke <i>r</i> → ∞ memerlukan <i>E</i> ≥ 0:</p>
      <div class="eq">${tex(String.raw`\tfrac12 mv^2 = \frac{GMm}{R} \quad\rightarrow\quad v_\text{esc} = \sqrt{\frac{2GM}{R}}`)}</div>
      <p>${f(M.vEsc(M.EARTH.R) / 1000, 1)} km/s dari tanah, ke mana-mana arah; ${f(M.LAUNCH.vesc / 1000)} km/s = ${tex.inline(String.raw`\sqrt{2}\,v_\text{c}`)} dari 2 <i>R</i><sub>E</sub>. Di bawahnya, elips; pada nilai itu, parabola; di atasnya, hiperbola.</p>
      <div class="charts">${chart({ x0: 1.6, x1: 8, y0: -40, y1: 10, xlabel: "jejari orbit membulat (jejari Bumi)", ylabel: "tenaga (GJ)", label: "U(r) bersama tenaga jumlah dan tenaga kinetik bagi orbit membulat pada 2 dan 4 jejari Bumi",
        series: [{ pts: curve(1.6, 8, x => M.Ugrav(x * RE) / 1e9, 90), tag: [5.6, -17, 'U(r)'] },
          ...[2, 4].flatMap(x => [{ cls: 'curve total', pts: [[x - 0.35, M.circE(x * RE) / 1e9], [x + 0.35, M.circE(x * RE) / 1e9]], tag: [x + 0.35, M.circE(x * RE) / 1e9 - 1, 'E'] },
            { cls: 'trend', pts: [[x, M.Ugrav(x * RE) / 1e9], [x, M.circE(x * RE) / 1e9]], tag: [x - 0.02, (M.Ugrav(x * RE) + M.circE(x * RE)) / 2e9 - 2, 'K'] }]),
          { cls: 'trend', pts: [[6.3, 0], [8, 0]], tag: [5.2, 1, "halaju lepas: E ≥ 0"] }],
        marks: [[2, M.Ugrav(2 * RE) / 1e9, "2 R<tspan dy=\"3\" font-size=\"8\">E</tspan>", 6, 12], [4, M.Ugrav(4 * RE) / 1e9, "4 R<tspan dy=\"3\" font-size=\"8\">E</tspan>", 6, 12]] })}</div>
      <p class="hintline">Klik satu pelancaran untuk membandingkan laju. Dipaparkan ${M.ESC_TIME}×; ${cm(ORBIT.v)} cm setiap km/s.</p>`,
    cam: { target: [STATIONS.escape - 0.8, 1.4, -2.4], az: -8, el: 52, dist: 42 }, lit: 'escape', scene: 'escape', look: {},
    fig: "Dilancarkan secara mendatar dari 2 jejari Bumi",
  },
];

// ---------- click a scene: what it breaks into ----------
export const PLATES = {
  whirl: { text: `Ambil halaju pada dua ketika, berjarak ${f(deg(M.DPHI), 0)}° pada bulatan, dan lukis kedua-duanya dari satu titik. Perubahan Δ<i>v</i> = <i>v</i><sub>f</sub> − <i>v</i><sub>0</sub> (merah) menghala ke pusat bulatan. Kecilkan masa di antara keduanya dan Δ<i>v</i>/Δ<i>t</i> menjadi tepat <i>v</i>²/<i>r</i>, sentiasa menghala ke pusat.`,
    facts: () => { const dt = M.DPHI * M.BALL.r / M.V1; return [["Δv = 2v sin(Δθ/2)", `${f(M.deltaV(M.V1, M.DPHI))} m/s`], ["Δt", `${f(dt, 3)} s`], ["Δv / Δt", `${f(M.avgAccel(M.V1, M.BALL.r, M.DPHI))} m/s²`], ["v²/r (Δt → 0)", `${f(M.ac(M.V1, M.BALL.r))} m/s²`]]; } },
  double: { text: `Setiap bola mengecut menjadi titik: gambar rajah jasad bebasnya. Ke atas dan ke bawah, tolakan meja membatalkan berat. Satu-satunya daya mengufuk ialah tali, maka tegangan <i>ialah</i> daya bersih (merah), menghala ke pin.`,
    facts: () => [["F<sub>N</sub> = mg", `${f(M.BALL.m * M.G)} N, kedua-duanya`], [`T pada ${f(M.V1, 1)} m/s`, `${f(M.tension(M.V1))} N`], [`T pada ${f(M.V2, 1)} m/s`, `${f(M.tension(M.V2))} N`], ['ratio', `(${f(M.V2 / M.V1, 0)})² = ${f(M.tension(M.V2) / M.tension(M.V1), 0)}`]] },
  flatcar: { text: `Kereta mengecut menjadi titik: berat dan daya normal membatalkan; geseran statik, menghala ke pusat, ialah daya bersih. Garis putus-putus ialah laluan kereta jika geseran hilang, di atas ais: lurus sepanjang tangen.`,
    facts: () => [["f<sub>s</sub> = mv²/r", `${f(M.CAR.f)} N`], ["μ<sub>s</sub> F<sub>N</sub> (had)", `${f(M.CAR.fmax)} N`], ["a<sub>c</sub> = v²/r", `${f(M.CAR.v ** 2 / M.CAR.r)} m/s²`], ["v<sub>maks</sub> = √(μ<sub>s</sub> g r)", `${f(M.CAR.vmax)} m/s`]] },
  cone: { text: `Tegangan terpecah kepada komponen menegak, yang menampung bola melawan <i>mg</i>, dan komponen mengufuk, yang menghala ke pusat bulatan. Komponen mengufuk ialah keseluruhan daya bersih (merah).`,
    facts: () => [['T', `${f(M.CONE.T)} N`], ["T cos θ = mg", `${f(M.CONE.Ty)} N`], ["T sin θ = mv²/r", `${f(M.CONE.Tx)} N`], ["tan θ = v²/(rg)", `${f(Math.tan(M.CONE.th), 3)}`]] },
  loop: { text: `Gambar rajah jasad bebas di puncak dan di dasar. Di dasar, landasan menolak ke atas dan mesti mengatasi graviti juga: ${f(Nb / M.LOOP.W, 1)} × berat. Di puncak, landasan dan graviti kedua-duanya menolak ke bawah, ke arah pusat; bersama-sama ia menghasilkan <i>mv</i>²/<i>r</i>.`,
    facts: () => [["dasar: F<sub>N</sub>", `${f(Nb / 1000)} kN pada ${f(vb)} m/s`], ["puncak: F<sub>N</sub>", `${f(Nt / 1000)} kN pada ${f(M.LOOP.vTop)} m/s`], ["berat mg", `${f(M.LOOP.W / 1000)} kN`], ["v<sub>min</sub> = √(gr)", `${f(M.LOOP.vmin)} m/s`]] },
  bank: { text: `Daya normal terpecah kepada komponen menegak, yang mengimbangi berat dengan tepat, dan komponen mengufuk ke arah pusat. Komponen mengufuk itu ialah daya bersih (merah). Tiada geseran diperlukan pada laju yang betul.`,
    facts: () => [["F<sub>N</sub> = mg / cos θ", `${f(M.BANK.N)} N`], ["F<sub>N</sub> cos θ = mg", `${f(M.BANK.Ny)} N`], ["F<sub>N</sub> sin θ = mv²/r", `${f(M.BANK.Nx)} N`], ["laju yang sesuai", `${f(M.BANK.v)} m/s`]] },
  disc: { text: `Dalam masa yang sama kedua-dua blok berputar melalui satu radian. Lengkok luar dua kali lebih panjang, kerana <i>s</i> = <i>r</i>θ. Masa sama, jarak dua kali ganda: laju dua kali ganda.`,
    facts: () => [["Δθ", "1 rad = 57.3°"], ["s₁ = r₁ × 1 rad", `${f(M.DISC.r1)} m`], ["s₂ = r₂ × 1 rad", `${f(M.DISC.r2)} m`], ["masa untuk 1 rad", `${f(1 / M.DISC.w)} s`]] },
  gravity: { text: `Kedua-dua tarikan ialah pasangan hukum ketiga: sama besar, berlawanan arah, walaupun satu sfera berjisim dua kali ganda. Pecutan keduanya (merah, <i>a</i> = <i>F</i>/<i>m</i>) tidak sama: sfera yang lebih ringan mendapat dua kali ganda.`,
    facts: s => { const r = M.sep(s.clock), F = M.gravF(M.SPHERES.m1, M.SPHERES.m2, r); return [['r', `${f(r)} m`], ["F<sub>12</sub> = F<sub>21</sub>", `${f(F * 1e6, 1)} μN`], ["a₁ (1000 kg)", `${f(F / M.SPHERES.m1 * 1e9, 1)} × 10⁻⁹ m/s²`], ["a₂ (2000 kg)", `${f(F / M.SPHERES.m2 * 1e9, 1)} × 10⁻⁹ m/s²`]]; } },
  orbit: { text: `Lengkok menunjukkan jarak yang dilalui setiap satelit dalam satu jam yang sama. Yang dalam menyapu ${f(deg(3600 * M.orbitV(r1) / r1), 0)}°; yang luar, hanya ${f(deg(3600 * M.orbitV(r2) / r2), 0)}°. Tidak seperti titik pada cakera, orbit tidak berkongsi halaju sudut: semakin jauh, semakin perlahan dalam semua segi.`,
    facts: () => [["T₁², T₂² ÷ r³", `${(M.orbitT(r1) ** 2 / r1 ** 3).toExponential(3)} s²/m³, kedua-duanya`], ["4π² / GM", `${(4 * Math.PI ** 2 / M.GM).toExponential(3)} s²/m³`], ["T₂ / T₁", `${f(M.orbitT(r2) / M.orbitT(r1))} = 2√2`], ["v₂ / v₁", `${f(M.orbitV(r2) / M.orbitV(r1), 3)} = 1/√2`]] },
  kepler: { text: `Satelit di perigi dan di apogi. Pada kedua-duanya, <i>v</i> ⟂ <i>r</i>, maka <i>L</i> = <i>mvr</i>. Tiga kali lebih jauh, ia bergerak sepertiga laju. Baji sejam mempunyai luas yang sama: pendek dan lebar berhampiran Bumi, panjang dan nipis di tempat jauh.`,
    facts: () => [["r<sub>p</sub> v<sub>p</sub>", `${f(M.ELL.rp * M.ELL.vp / 1e10, 3)} × 10¹⁰ m²/s`], ["r<sub>a</sub> v<sub>a</sub>", `${f(M.ELL.ra * M.ELL.va / 1e10, 3)} × 10¹⁰ m²/s`], ["luas sejam (RK4)", `${f(M.swept(0, M.SWEEP) / 1e12, 1)} × 10¹² m²`], ["T = 2π√(a³/GM)", `${f(M.ELL.T / 3600)} h`]] },
  orbitE: { text: `Graviti (merah) terpecah kepada komponen sepanjang halaju dan komponen melintanginya. Hanya komponen sepanjang <i>v</i> melakukan kerja: ia melajukan satelit semasa menghampiri dan memperlahankannya semasa menjauh. Di perigi dan apogi ia lenyap, dan laju berada pada nilai ekstremnya.`,
    facts: s => { const p = M.ELL.track.at(s.clock * M.ORBIT_TIME), K = 0.5 * M.SAT_M * p.v ** 2, U = M.Ugrav(p.r); return [['r', `${f(p.r / RE)} R<sub>E</sub>`], ["K = ½mv²", `${f(K / 1e9)} GJ`], ["U = −GMm/r", `${f(U / 1e9)} GJ`], ["E = K + U", `${f((K + U) / 1e9)} GJ`]]; } },
  well: { text: `Garis merah ialah <i>U</i>(<i>R</i>) + <i>mgh</i>, tangen kepada lengkung di tanah dengan kecerunan <i>mg</i>. Ia betul untuk <i>h</i> kecil; lebih tinggi, lengkung sebenar menjadi mendatar apabila <i>g</i> melemah, dan tidak pernah mencapai sifar, manakala garis itu melalui sifar pada ketinggian satu jejari Bumi.`,
    facts: s => { const r = M.wellR(s.clock); return [['r', `${f(r / RE)} R<sub>E</sub>`], ["U = −GMm/r", `${f(M.Ugrav(r) / 1e9)} GJ`], ["F = GMm/r²", `${f(M.GM * M.SAT_M / r ** 2 / 1000)} kN`], ["U(R) + mgh", `${f((M.Ugrav(RE) + M.SAT_M * M.EARTH.g * (r - RE)) / 1e9)} GJ`]]; } },
  escape: { text: `Empat laju pelancaran bersebelahan, semuanya ke sisi dari titik yang sama. Tanda <i>E</i> menentukan: di bawah sifar bola terikat dan kembali berpusing; pada sifar ia baru sahaja terlepas, lajunya menghampiri sifar di tempat jauh; di atas sifar ia pergi dengan laju berlebihan.`,
    facts: () => M.LAUNCH.list.map(o => [`${o.name}: ${f(o.v0 / 1000)} km/s`, `E ${Math.abs(o.E) < 1 ? '0' : f(o.E * M.SAT_M / 1e9, 1)} GJ`]) },
};
