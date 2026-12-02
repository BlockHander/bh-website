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
    kicker: "Bab 3", title: "Gerak melingkar", sub: "laju tetap, tetap dipercepat",
    body: `
      <p class="lede">Bola yang diputar pada tali mempertahankan lajunya, tetapi ia terus-menerus mengalami percepatan. Kecepatannya berubah <b>arah</b> di setiap titik pada lingkaran.</p>
      <p>Kecepatan adalah vektor: ia berubah jika besarnya <i>atau</i> arahnya berubah. Bola ini berputar di atas meja licin dengan laju ${f(M.V1, 1)} m/s pada tali ${f(M.BALL.r)} m; bayangan samar, setiap ⅛ putaran, berjarak sama.</p>
      <table class="data">
        <tr><td><i>v</i> (biru)</td><td>menyinggung lingkaran</td></tr>
        <tr><td>${tex.inline(String.raw`a_\text{c} = v^2/r`)} (merah)</td><td>${f(M.ac(M.V1, M.BALL.r))} m/s², menuju pusat, ⟂ <i>v</i></td></tr>
        <tr><td>${tex.inline(String.raw`T = 2\pi r/v`)}</td><td>${f(lapW)} s per putaran</td></tr>
      </table>
      <div class="charts">${chart({ x0: 0, x1: 5, y0: -3, y1: 3, xlabel: "waktu (s)", ylabel: "kecepatan (m/s)", cursor: 'whirl', label: "Satu komponen kecepatan berayun sementara lajunya tetap konstan",
        series: [{ pts: curve(0, 5, t => M.uniform(M.BALL.r, M.V1, t).vx, 120), tag: [0.15, -2.2, "v<tspan dy=\"3\" font-size=\"8\">x</tspan>"] }, { cls: 'trend', pts: [[0, M.V1], [5, M.V1]], tag: [3.6, M.V1 + 0.1, 'speed'] }] })}</div>
      <p class="hintline">Klik bola untuk menemukan Δv. ${cm(V_SCALE)} cm per m/s, ${cm(A_SCALE)} cm per m/s².</p>`,
    cam: { target: [STATIONS.whirl, 0.1, 0.05], az: -18, el: 40, dist: 5.2 }, lit: 'whirl', scene: 'whirl', look: {},
    fig: "Bola pada tali, dilihat dari atas",
  },
  {
    kicker: '3.1', title: "Gaya sentripetal", sub: "sebuah peran, bukan gaya baru",
    body: `
      <p class="lede">Percepatan menuju pusat memerlukan gaya total menuju pusat: ${tex.inline(String.raw`\Sigma F = ma_\text{c} = \frac{mv^2}{r}`)}. Itu bukan jenis gaya baru, melainkan gaya nyata apa pun yang mengarah ke dalam:</p>
      <table class="data">
        <tr><td>bola pada tali</td><td>tegangan tali <i>T</i></td></tr>
        <tr><td>air dalam ember yang diayunkan</td><td>gaya normal dari ember</td></tr>
        <tr><td>mobil di tikungan datar</td><td>gaya gesek statis <i>f</i><sub>s</sub></td></tr>
        <tr><td>mobil di tikungan miring</td><td>sebagian gaya normal</td></tr>
        <tr><td>Bulan mengelilingi Bumi</td><td>gravitasi <i>F</i><sub>g</sub></td></tr>
      </table>
      <p>Di sini <i>F</i><sub>N</sub> = <i>mg</i>, dan ${tex.inline(String.raw`T = \frac{mv^2}{r}`)}: ${f(M.tension(M.V1))} N pada ${f(M.V1, 1)} m/s, <b>${f(M.tension(M.V2))} N</b> pada ${f(M.V2, 1)} m/s. Laju dua kali lipat, tegangan empat kali lipat; jari-jari setengahnya, tegangan dua kali lipat.</p>
      <div class="charts">${chart({ x0: 0, x1: 5, y0: 0, y1: 6, xlabel: "laju v (m/s)", ylabel: "tegangan tali T (N)", label: "Tegangan tali bertambah sebanding kuadrat laju",
        series: [{ pts: curve(0, 5, v => Math.min(M.tension(v), 6)) }], marks: [[M.V1, M.tension(M.V1), `${f(M.tension(M.V1), 1)} N`], [M.V2, M.tension(M.V2), `${f(M.tension(M.V2), 1)} N`, -44, 4]] })}</div>
      <p class="hintline">Klik bola: diagram benda bebas. ${cm(F_SCALE)} cm per N.</p>`,
    cam: { target: [STATIONS.double, 0.1, 0.1], az: -10, el: 38, dist: 11.5 }, lit: 'double', scene: 'double', look: {},
    fig: "2.0 m/s dan 4.0 m/s pada tali yang sama",
  },
  {
    kicker: '3.2', title: "Mobil di tikungan", sub: "gesekan yang membelokkan",
    body: `
      <p class="lede">Di tikungan datar, satu-satunya gaya samping pada mobil adalah <b>gaya gesek statis</b> dari jalan, menuju pusat. Statis, karena ban tidak tergelincir ke samping; nilainya paling besar μ<sub>s</sub><i>F</i><sub>N</sub>.</p>
      <table class="data eqs">
        <tr><td>${tex.inline(String.raw`\Sigma F_y = 0`)}</td><td>${tex.inline(String.raw`F_\text{N} = mg = ${f(M.CAR.W / 1000)}\ \text{kN}`)}</td></tr>
        <tr><td>${tex.inline(String.raw`\Sigma F_x = ma_\text{c}`)}</td><td>${tex.inline(String.raw`f_\text{s} = mv^2/r = ${f(M.CAR.f / 1000)}\ \text{of}\ ${f(M.CAR.fmax / 1000)}\ \text{kN}`)}</td></tr>
      </table>
      <p>${tex.inline(String.raw`\mu_\text{s} mg = \frac{mv^2}{r}`)}; massa saling meniadakan:</p>
      <div class="eq">${tex(String.raw`v_\text{max} = \sqrt{\mu_\text{s} gr} = ${f(M.CAR.vmax)}\ \text{m/s}`)}</div>
      <p>Jika lebih cepat dari itu, mobil tergelincir sepanjang garis singgung: lurus ke depan, bukan terlempar ke luar.</p>
      <div class="charts">${chart({ x0: 0, x1: 12, y0: 0, y1: 16, xlabel: "laju v (m/s)", ylabel: "gesekan yang diperlukan (kN)", cursor: 'flatcar', label: "Gaya gesek yang diperlukan terhadap laju, dan gaya maksimum yang dapat diberikan jalan",
        series: [{ pts: curve(0, 12, v => Math.min(M.CAR.m * v * v / M.CAR.r / 1000, 16)) }, { cls: 'trend', pts: [[0, M.CAR.fmax / 1000], [12, M.CAR.fmax / 1000]], tag: [0.3, M.CAR.fmax / 1000 + 0.3, 'μs·mg'] }],
        marks: [[M.CAR.vmax, M.CAR.fmax / 1000, `v<tspan dy="3" font-size="8">maks</tspan><tspan dy="-3"> ${f(M.CAR.vmax, 1)}</tspan>`, 8, 18]] })}</div>
      <p class="hintline">Klik mobil untuk melihat diagram benda bebasnya. Skala 1:4; ${cm(ROAD.kN)} cm per kN, ${cm(ROAD.v)} cm per m/s.</p>`,
    cam: { target: [STATIONS.flatcar, 0.2, 0.3], az: -14, el: 48, dist: 21 }, lit: 'flatcar', scene: 'flatcar', look: {},
    fig: `Tikungan ${M.CAR.r} m pada ${f(M.CAR.v, 1)} m/s`,
  },
  {
    kicker: '3.3', title: "Diayun membentuk kerucut", sub: "tali miring",
    body: `
      <p class="lede">Putar bola pada tali, dan tali tidak bisa tetap mendatar: sesuatu harus menahan bola melawan gravitasi. Tali miring ke bawah sampai tariknya melakukan kedua tugas itu.</p>
      <p>Ukur θ dari garis vertikal. Maka komponen horizontal memakai sin θ dan komponen vertikal memakai cos θ:</p>
      <table class="data eqs">
        <tr><td>${tex.inline(String.raw`\Sigma F_y = 0`)}</td><td>${tex.inline(String.raw`T\cos\theta = mg`)}, sehingga ${tex.inline(String.raw`T = mg/\cos\theta = ${f(M.CONE.T)}\ \text{N}`)}</td></tr>
        <tr><td>${tex.inline(String.raw`\Sigma F_x = ma_\text{c}`)}</td><td>${tex.inline(String.raw`T\sin\theta = mv^2/r = ${f(M.CONE.Tx)}\ \text{N}`)}</td></tr>
      </table>
      <p>Bagi yang satu dengan yang lain dan tegangan saling meniadakan:</p>
      <div class="eq">${tex(String.raw`g\tan\theta = \frac{v^2}{r} = a_\text{c}`)}</div>
      <p>Di sini tali ${f(M.CONE.L, 1)} m pada θ = ${M.CONE.thetaDeg}° membentuk lingkaran dengan <i>r</i> = ${f(M.CONE.r)} m, sehingga bola harus bergerak ${f(M.CONE.v)} m/s, satu putaran setiap ${f(M.period(M.CONE.v, M.CONE.r))} s. Tali yang benar-benar mendatar mustahil: tidak ada yang menyeimbangkan <i>mg</i>.</p>
      <p class="hintline">Klik bola untuk menguraikan tegangan. Gaya ${cm(F_SCALE)} cm per newton.</p>`,
    cam: { target: [STATIONS.cone, 1.25, 0], az: -14, el: 24, dist: 5.6 }, lit: 'cone', scene: 'cone', look: {},
    fig: `Tali ${f(M.CONE.L, 1)} m pada ${M.CONE.thetaDeg}° dari vertikal`,
  },
  {
    kicker: '3.4', title: "Lingkaran vertikal", sub: "puncak dan dasar lintasan lingkaran",
    body: `
      <p class="lede">Pada lintasan lingkaran vertikal, gravitasi ikut berperan. Di dasar dan di puncak, pusat lingkaran tepat di atas atau di bawah, sehingga gaya totalnya vertikal: ${tex.inline(String.raw`\frac{mv^2}{r}`)}.</p>
      <table class="data eqs">
        <tr><td>dasar: ${tex.inline(String.raw`F_\text{N} - mg = mv^2/r`)}</td><td>${tex.inline(String.raw`F_\text{N} = m(v^2/r + g) = ${f(Nb / 1000, 1)}\ \text{kN}`)}</td></tr>
        <tr><td>puncak: ${tex.inline(String.raw`F_\text{N} + mg = mv^2/r`)}</td><td>${tex.inline(String.raw`F_\text{N} = m(v^2/r - g) = ${f(Nt / 1000, 1)}\ \text{kN}`)}</td></tr>
      </table>
      <div class="eq">${tex(String.raw`F_\text{N top} = 0: \quad v_\text{min} = \sqrt{gr} = ${f(M.LOOP.vmin)}\ \text{m/s}`)}</div>
      <p>Sama halnya dengan seember air yang diayunkan di atas kepala. Kereta ${M.LOOP.m} kg ini melewati puncak lintasan pada ${f(M.LOOP.vTop, 1)} m/s dan mencapai ${f(vb, 1)} m/s di dasar; di antara keduanya, sebagian gaya total mempercepat atau memperlambatnya.</p>
      <div class="charts">${chart({ x0: 0, x1: 360, y0: 0, y1: 35, xlabel: "sudut mengelilingi lintasan dari dasar (°)", ylabel: "gaya normal (kN)", cursor: 'loop', label: "Gaya normal di sepanjang lintasan lingkaran",
        series: [{ pts: curve(0, 360, d => M.loopN(d * Math.PI / 180) / 1000, 90) }, { cls: 'trend', pts: [[0, M.LOOP.W / 1000], [360, M.LOOP.W / 1000]], tag: [8, M.LOOP.W / 1000 + 0.5, 'mg'] }],
        marks: [[180, Nt / 1000, `top ${f(Nt / 1000, 1)}`, 10, -10]] })}</div>
      <p class="hintline">Klik kereta untuk melihat diagram benda bebas. Skala 1:5, gaya ${cm(COASTER.kN)} cm per kN.</p>`,
    cam: { target: [STATIONS.loop + 0.75, 1.3, 0], az: -8, el: 6, dist: 12 }, lit: 'loop', scene: 'loop', look: {},
    fig: `Lintasan ${f(M.LOOP.r, 0)} m, ${f(M.LOOP.vTop, 0)} m/s di puncak`,
  },
  {
    kicker: '3.5', title: "Tikungan miring", sub: "memiringkan jalan",
    body: `
      <p class="lede">Miringkan jalan dan gaya normal ikut miring sebesar sudut kemiringan θ. Komponen horizontalnya membelokkan mobil, tanpa gesekan sama sekali.</p>
      <table class="data eqs">
        <tr><td>${tex.inline(String.raw`\Sigma F_y = 0`)}</td><td>${tex.inline(String.raw`F_\text{N}\cos\theta = mg,\ F_\text{N} = ${f(M.BANK.N / 1000)}\ \text{kN}`)}</td></tr>
        <tr><td>${tex.inline(String.raw`\Sigma F_x = ma_\text{c}`)}</td><td>${tex.inline(String.raw`F_\text{N}\sin\theta = mv^2/r = ${f(M.BANK.Nx / 1000)}\ \text{kN}`)}</td></tr>
      </table>
      <div class="eq">${tex(String.raw`\tan\theta = \frac{v^2}{rg}`)}</div>
      <p>Setiap kemiringan punya satu laju yang tepat, ${tex.inline(String.raw`\sqrt{rg\tan\theta}`)}: ${f(M.BANK.v)} m/s di sini. Jika lebih cepat, mobil naik ke sisi atas; jika lebih lambat, mobil tergelincir turun.</p>
      <div class="charts">${chart({ x0: 0, x1: 45, y0: 0, y1: 10, xlabel: "sudut kemiringan θ (°)", ylabel: "laju yang tepat (m/s)", label: "Laju yang tepat terhadap sudut kemiringan untuk tikungan 10 m",
        series: [{ pts: curve(0, 45, d => M.bankSpeed(d)) }], marks: [[M.BANK.thetaDeg, M.BANK.v, `${M.BANK.thetaDeg}°: ${f(M.BANK.v)} m/s`]] })}</div>
      <p class="hintline">Klik mobil untuk menguraikan gaya normal. Skala 1:4, gaya ${cm(ROAD.kN)} cm per kN.</p>`,
    cam: { target: [STATIONS.bank, 0.3, 0.3], az: -14, el: 30, dist: 21 }, lit: 'bank', scene: 'bank', look: {},
    fig: `Dimiringkan ${M.BANK.thetaDeg}°, tanpa gesekan`,
  },
  {
    kicker: '3.6', title: "Kecepatan sudut", sub: "v = rω",
    body: `
      <p class="lede">Setiap titik pada cakram yang berputar berputar melalui sudut yang sama dalam waktu yang sama: satu <b>kecepatan sudut</b> ω. Titik yang lebih jauh dari pusat menempuh jarak lebih besar, sehingga bergerak lebih cepat.</p>
      <table class="data eqs">
        <tr><td>${tex.inline(String.raw`\omega = \Delta\theta/t`)}</td><td>rad/s (atau rpm)</td></tr>
        <tr><td>${tex.inline(String.raw`s = r\Delta\theta`)}</td><td>panjang busur; 1 rad saat ${tex.inline(String.raw`s = r`)}</td></tr>
        <tr><td>${tex.inline(String.raw`v = r\omega`)}</td><td>laju tangensial; ${tex.inline(String.raw`T = 2\pi/\omega`)}</td></tr>
      </table>
      <p>Pada ω = ${f(M.DISC.w)} rad/s (${f(M.radToRpm(M.DISC.w), 1)} rpm; ${tex.inline(String.raw`\text{rpm} \times \frac{2\pi}{60} = \text{rad/s}`)}) balok pada ${f(M.DISC.r1)} m bergerak dengan ${f(M.DISC.v1)} m/s, balok yang dua kali lebih jauh dengan ${f(M.DISC.v2)} m/s. Keduanya memerlukan ${f(M.DISC.T)} s per putaran; massa tidak berpengaruh.</p>
      <div class="charts">${chart({ x0: 0, x1: 1, y0: 0, y1: 3, xlabel: "jarak dari pusat r (m)", ylabel: "laju v (m/s)", label: "Laju bertambah sebanding dengan jari-jari",
        series: [{ pts: [[0, 0], [1, M.DISC.w]], tag: [0.06, 1.0, "gradien = ω"] }], marks: [[M.DISC.r1, M.DISC.v1, 'v₁'], [M.DISC.r2, M.DISC.v2, 'v₂']] })}</div>
      <p class="hintline">Klik cakram untuk melihat satu radian yang disapu.</p>`,
    cam: { target: [STATIONS.disc, 0.05, 0.05], az: -16, el: 40, dist: 5.6 }, lit: 'disc', scene: 'disc', look: {},
    fig: `ω = ${f(M.DISC.w, 1)} rad/s`,
  },
  {
    kicker: '3.7', title: "Gravitasi", sub: "setiap massa menarik massa lainnya",
    body: `
      <p class="lede">Setiap massa menarik massa lainnya dengan gaya yang sebanding dengan kedua massa dan berbanding terbalik dengan kuadrat jarak antara pusat-pusatnya.</p>
      <div class="eq">${tex(String.raw`F_\text{g} = \frac{G m_1 m_2}{r^2}`)}</div>
      <p><i>G</i> = 6.67 × 10⁻¹¹ N·m²/kg². Bola-bola ini saling menarik dengan ${f(F1 * 1e6, 0)} μN pada ${f(M.SPHERES.rMin, 1)} m (berat setengah butir beras); pada jarak tiga kali lipat, sepersembilannya: ${f(F3 * 1e6, 1)} μN. Bumi memberikan ${tex.inline(String.raw`g = \frac{GM_\text{E}}{R_\text{E}^2} = ${f(M.EARTH.g)}\ \text{m/s}^2`)}: ${f(M.gravF(M.EARTH.M, M.PERSON, M.EARTH.R), 0)} N pada orang ${M.PERSON} kg, tepat <i>mg</i>.</p>
      <table class="data">
        <tr><td>${tex.inline(String.raw`2m_1,\ 2m_2,\ 3r`)}</td><td>${tex.inline(String.raw`2 \times 2 / 3^2`)}</td><td>${tex.inline(String.raw`4/9\,F`)}</td></tr>
        <tr><td>${tex.inline(String.raw`4m_1,\ m_2,\ \tfrac12 r`)}</td><td>${tex.inline(String.raw`4 \times 1 / 0.5^2`)}</td><td>${tex.inline(String.raw`${f(M.ratio(4, 1, 0.5), 0)}\,F`)}</td></tr>
      </table>
      <div class="charts">${chart({ x0: 0.8, x1: 3.2, y0: 0, y1: 220, xlabel: "jarak antar pusat r (m)", ylabel: "gaya (μN)", cursor: 'gravity', label: "Gaya gravitasi terhadap jarak: kuadrat terbalik",
        series: [{ pts: curve(0.8, 3.2, r => M.gravF(M.SPHERES.m1, M.SPHERES.m2, r) * 1e6, 80) }] })}</div>
      <p class="hintline">Klik untuk membandingkan percepatan. ${f(SPACE.uN * 1000, 0)} mm per μN.</p>`,
    cam: { target: [STATIONS.gravity + 0.15, 0.85, 0], az: -10, el: 12, dist: 14 }, lit: 'gravity', scene: 'gravity', look: {},
    fig: `${M.SPHERES.m1} kg dan ${M.SPHERES.m2} kg besi`,
  },
  {
    kicker: '3.8', title: "Orbit", sub: "gravitasi pada seutas tali",
    body: `
      <p class="lede">Satelit pada orbit lingkaran seperti bola pada tali, dengan gravitasi sebagai talinya. Untuk setiap soal di antariksa, mulailah dari <i>F</i><sub>g</sub> = <i>F</i><sub>c</sub>:</p>
      <div class="eq">${tex(String.raw`\frac{GMm}{r^2} = \frac{mv^2}{r} \quad\rightarrow\quad v = \sqrt{\frac{GM}{r}}`)}</div>
      <p>Massa satelit itu sendiri saling meniadakan. Masukkan ${tex.inline(String.raw`v = \frac{2\pi r}{T}`)} dan keluarlah hukum ketiga Kepler, <i>T</i>² ∝ <i>r</i>³:</p>
      <div class="eq">${tex(String.raw`T^2 = \left(\frac{4\pi^2}{GM}\right) r^3`)}</div>
      <table class="data">
        <tr><th>jari-jari orbit</th><th><i>v</i></th><th><i>T</i></th><th><i>a</i></th></tr>
        <tr><td>2 <i>R</i><sub>E</sub> = ${f(r1 / 1e6 * 1000, 0)} km</td><td>${f(M.orbitV(r1) / 1000)} km/s</td><td>${f(M.orbitT(r1) / 3600)} jam</td><td>${f(M.orbitA(r1))} m/s²</td></tr>
        <tr><td>4 <i>R</i><sub>E</sub> = ${f(r2 / 1e6 * 1000, 0)} km</td><td>${f(M.orbitV(r2) / 1000)} km/s</td><td>${f(M.orbitT(r2) / 3600)} jam</td><td>${f(M.orbitA(r2))} m/s²</td></tr>
      </table>
      <p>Orbit lebih tinggi: periode lebih panjang, laju <b>lebih lambat</b>. Itu kebalikan dari cakram, tempat setiap titik memiliki ω yang sama dan bagian luar bergerak paling cepat. Orbit sebenarnya berbentuk elips dengan planet di salah satu fokus (hukum pertama Kepler), menyapu luas yang sama dalam waktu yang sama (hukum keduanya). Halaman berikutnya menggambarkannya.</p>
      <p class="hintline">Ditampilkan 3600× lebih cepat: satu detik di sini adalah satu jam. 1 m per ${f(1 / ORBIT.draw / 1e6 * 1000, 0)} km; ${cm(ORBIT.v)} cm per km/s, ${cm(ORBIT.a)} cm per m/s².</p>`,
    cam: { target: [STATIONS.orbit, 1.6, 0.2], az: -14, el: 36, dist: 34 }, lit: 'orbit', scene: 'orbit', look: {},
    fig: "Orbit pada 2 dan 4 jari-jari Bumi",
  },
  {
    kicker: '3.9', title: "Orbit elips", sub: "luas sapuan sama dalam waktu yang sama",
    body: `
      <p class="lede">Kebanyakan orbit berbentuk elips, dengan Bumi di salah satu fokus (hukum pertama Kepler). Gravitasi tidak memiliki torsi terhadap pusat Bumi, sehingga momentum sudut <i>mvr</i><sub>⊥</sub> kekal. Di perigee dan apogee <i>v</i> ⟂ <i>r</i>:</p>
      <div class="eq">${tex(String.raw`r_\text{p} v_\text{p} = r_\text{a} v_\text{a}`)}</div>
      <table class="data">
        <tr><td>perigee, 2 <i>R</i><sub>E</sub></td><td><i>v</i><sub>p</sub> = ${f(M.ELL.vp / 1000)} km/s</td></tr>
        <tr><td>apogee, 6 <i>R</i><sub>E</sub></td><td><i>v</i><sub>a</sub> = ${f(M.ELL.va / 1000)} km/s</td></tr>
      </table>
      <p>Jarak tiga kali lipat, laju sepertiganya. Jari-jari menyapu luas yang sama dalam waktu yang sama (hukum kedua Kepler); hukum ketiganya berlaku dengan sumbu semi-mayor <i>a</i> sebagai pengganti <i>r</i>.</p>
      <div class="charts">${chart({ x0: 0, x1: 360, y0: 0, y1: 8, xlabel: "sudut dari perigee (°)", ylabel: "laju (km/s)", cursor: 'kepler', label: "Laju mengelilingi elips: tercepat di perigee, terlambat di apogee",
        series: [{ pts: curve(0, 360, d => M.ellV(d * Math.PI / 180) / 1000, 120) }],
        marks: [[180, M.ELL.va / 1000, `apogee ${f(M.ELL.va / 1000)}`, -36, -12]] })}</div>
      <p class="hintline">Klik untuk perigee dan apogee. Juring: masing-masing satu jam (biru: yang terakhir). 3600×; ${cm(ORBIT.v)} cm per km/s.</p>`,
    cam: { target: [STATIONS.kepler + 0.6, 1.8, 0.3], az: -6, el: 62, dist: 41 }, lit: 'kepler', scene: 'kepler', look: {},
    fig: "Perigee 2, apogee 6 jari-jari Bumi",
  },
  {
    kicker: '3.10', title: "Energi pada orbit", sub: "energi kinetik dan energi potensial saling bertukar",
    body: `
      <p class="lede">Hanya gravitasi yang bekerja, dan gravitasi adalah gaya konservatif, sehingga sistem satelit–Bumi mempertahankan energi mekaniknya:</p>
      <div class="eq">${tex(String.raw`\tfrac12 mv^2 - \frac{GMm}{r} = E, \quad \text{constant}`)}</div>
      <p>Saat jatuh menuju perigee, gravitasi memiliki komponen searah <i>v</i>. Gaya itu melakukan usaha positif: ${tex.inline(String.raw`U = -\frac{GMm}{r}`)} turun dan <i>K</i> bertambah sebesar itu juga. Saat naik menjauh, komponen yang sama memperlambatnya.</p>
      <table class="data">
        <tr><th>${M.SAT_M} kg</th><th><i>K</i></th><th><i>U</i></th><th><i>E</i></th></tr>
        <tr><td>perigee</td><td>${f(Kp / 1e9, 1)} GJ</td><td>${f(M.Ugrav(M.ELL.rp) / 1e9, 1)} GJ</td><td>${f(M.ELL.E / 1e9, 1)} GJ</td></tr>
        <tr><td>apogee</td><td>${f(Ka / 1e9, 1)} GJ</td><td>${f(M.Ugrav(M.ELL.ra) / 1e9, 1)} GJ</td><td>${f(M.ELL.E / 1e9, 1)} GJ</td></tr>
      </table>
      <div class="charts">${chart({ x0: 0, x1: 360, y0: -35, y1: 25, xlabel: "sudut dari perigee (°)", ylabel: "energi (GJ)", label: "Energi kinetik, potensial, dan total mengelilingi elips",
        series: [{ pts: curve(0, 360, d => 0.5 * M.SAT_M * M.ellV(d * Math.PI / 180) ** 2 / 1e9, 120), tag: [172, 5, 'K'] },
                 { pts: curve(0, 360, d => M.Ugrav(M.ellR(d * Math.PI / 180)) / 1e9, 120), tag: [172, -20, 'U'] },
                 { cls: 'curve total', pts: [[0, M.ELL.E / 1e9], [360, M.ELL.E / 1e9]], tag: [262, M.ELL.E / 1e9 + 0.5, "E = K + U"] }] }).replace('</svg>', '<circle class="cursor" r="4.5" data-cursor="orbitK"/><circle class="cursor" r="4.5" data-cursor="orbitU"/></svg>')}</div>
      <p class="hintline">Klik satelit untuk menguraikan gravitasi searah dan tegak lurus <i>v</i>. ${f(ORBIT.kN * 100, 0)} cm per kN; batang ${f(ORBIT.GJ * 100, 0)} cm per GJ.</p>`,
    cam: { target: [STATIONS.orbitE + 0.1, 1.9, 0.3], az: -6, el: 36, dist: 36 }, lit: 'orbitE', scene: 'orbitE', look: {},
    fig: `Satelit ${M.SAT_M} kg, K + U = E`,
  },
  {
    kicker: "3.11 · AP Physics C", title: "Energi potensial", sub: "U = −GMm/r, nol di tak hingga",
    body: `
      <p class="lede">Jauh dari permukaan tanah, <i>g</i> berubah dan <i>mgh</i> tidak lagi berlaku. Tetapkan <i>U</i> = 0 di tak hingga; integralkan ${tex.inline(String.raw`F_r = -\frac{GMm}{r^2}`)}:</p>
      <div class="eq">${tex(String.raw`U = -\int_\infty^r F_r\,dr' = GMm\left[-\frac{1}{r'}\right]_\infty^r = -\frac{GMm}{r}`)}</div>
      <p>Hasilnya negatif, karena gravitasi melakukan usaha positif saat menarik <i>m</i> dari tak hingga. Yang penting hanya selisihnya, dan ${tex.inline(String.raw`-\frac{dU}{dr}`)} memberi kembali <i>F</i><sub>r</sub>. Di dekat permukaan tanah, <i>r</i> = <i>R</i> + <i>h</i> dengan <i>h</i> ≪ <i>R</i>:</p>
      <div class="eq">${tex(String.raw`\Delta U \approx \left(\frac{GMm}{R^2}\right) h = mgh`)}</div>
      <div class="charts">${chart({ x0: 0, x1: 2, y0: 0, y1: 130, xlabel: "ketinggian h (jari-jari Bumi)", ylabel: "ΔU dari permukaan tanah (GJ)", label: "mgh terhadap perubahan energi potensial yang tepat, 1000 kg",
        series: [{ pts: curve(0, 2, h => (M.Ugrav(RE * (1 + h)) - M.Ugrav(RE)) / 1e9), tag: [1.5, 34, 'exact'] }, { cls: 'trend', pts: curve(0, 2, h => M.SAT_M * M.EARTH.g * h * RE / 1e9, 2), tag: [1.25, 96, 'mgh'] }] })}</div>
      <p class="hintline"><i>mgh</i> terlalu besar ${f(100e3 / M.EARTH.R * 100, 1)}% pada 100 km; klik kurvanya. 1 m per ${f(1 / ORBIT.draw / 1e6 * 1000, 0)} km melintang, ${cm(WELLS.GJ)} cm per GJ ke bawah, ${cm(WELLS.kN)} cm per kN.</p>`,
    cam: { target: [STATIONS.well + 3.8, 1.3, 0], az: -8, el: 10, dist: 30 }, lit: 'well', scene: 'well', look: {},
    fig: `U(r) untuk satelit ${M.SAT_M} kg`,
  },
  {
    kicker: "3.12 · AP Physics C", title: 'Escape', sub: "terikat di bawah nol",
    body: `
      <p class="lede">Pada orbit lingkaran ${tex.inline(String.raw`mv^2 = \frac{GMm}{r}`)}, sehingga ${tex.inline(String.raw`K = -\frac{U}{2}`)} dan</p>
      <div class="eq">${tex(String.raw`E = K + U = -\frac{GMm}{2r}`)}</div>
      <p>Menaikkan ${M.SAT_M} kg dari 2 ke 4 <i>R</i><sub>E</sub> membutuhkan ${f(dE / 1e9, 1)} GJ, tetapi akhirnya lebih lambat: <i>U</i> bertambah ${f(dU / 1e9, 1)} GJ, <i>K</i> berkurang ${f(dE / 1e9, 1)}. Untuk mencapai <i>r</i> → ∞ diperlukan <i>E</i> ≥ 0:</p>
      <div class="eq">${tex(String.raw`\tfrac12 mv^2 = \frac{GMm}{R} \quad\rightarrow\quad v_\text{esc} = \sqrt{\frac{2GM}{R}}`)}</div>
      <p>${f(M.vEsc(M.EARTH.R) / 1000, 1)} km/s dari permukaan tanah, ke arah mana pun; ${f(M.LAUNCH.vesc / 1000)} km/s = ${tex.inline(String.raw`\sqrt{2}\,v_\text{c}`)} dari 2 <i>R</i><sub>E</sub>. Di bawahnya, lintasan elips; tepat di nilai itu, parabola; di atasnya, hiperbola.</p>
      <div class="charts">${chart({ x0: 1.6, x1: 8, y0: -40, y1: 10, xlabel: "jari-jari orbit lingkaran (jari-jari Bumi)", ylabel: "energi (GJ)", label: "U(r) beserta energi total dan energi kinetik orbit lingkaran pada 2 dan 4 jari-jari Bumi",
        series: [{ pts: curve(1.6, 8, x => M.Ugrav(x * RE) / 1e9, 90), tag: [5.6, -17, 'U(r)'] },
          ...[2, 4].flatMap(x => [{ cls: 'curve total', pts: [[x - 0.35, M.circE(x * RE) / 1e9], [x + 0.35, M.circE(x * RE) / 1e9]], tag: [x + 0.35, M.circE(x * RE) / 1e9 - 1, 'E'] },
            { cls: 'trend', pts: [[x, M.Ugrav(x * RE) / 1e9], [x, M.circE(x * RE) / 1e9]], tag: [x - 0.02, (M.Ugrav(x * RE) + M.circE(x * RE)) / 2e9 - 2, 'K'] }]),
          { cls: 'trend', pts: [[6.3, 0], [8, 0]], tag: [5.2, 1, "lepas: E ≥ 0"] }],
        marks: [[2, M.Ugrav(2 * RE) / 1e9, "2 R<tspan dy=\"3\" font-size=\"8\">E</tspan>", 6, 12], [4, M.Ugrav(4 * RE) / 1e9, "4 R<tspan dy=\"3\" font-size=\"8\">E</tspan>", 6, 12]] })}</div>
      <p class="hintline">Klik sebuah peluncuran untuk membandingkan laju. Ditampilkan ${M.ESC_TIME}×; ${cm(ORBIT.v)} cm per km/s.</p>`,
    cam: { target: [STATIONS.escape - 0.8, 1.4, -2.4], az: -8, el: 52, dist: 42 }, lit: 'escape', scene: 'escape', look: {},
    fig: "Diluncurkan mendatar dari 2 jari-jari Bumi",
  },
];

// ---------- click a scene: what it breaks into ----------
export const PLATES = {
  whirl: { text: `Ambil kecepatan pada dua saat, terpisah ${f(deg(M.DPHI), 0)}° pada lingkaran, lalu gambar keduanya dari satu titik. Perubahan Δ<i>v</i> = <i>v</i><sub>f</sub> − <i>v</i><sub>0</sub> (merah) mengarah ke pusat lingkaran. Perkecil selang waktunya dan Δ<i>v</i>/Δ<i>t</i> menjadi tepat <i>v</i>²/<i>r</i>, selalu mengarah ke pusat.`,
    facts: () => { const dt = M.DPHI * M.BALL.r / M.V1; return [["Δv = 2v sin(Δθ/2)", `${f(M.deltaV(M.V1, M.DPHI))} m/s`], ["Δt", `${f(dt, 3)} s`], ["Δv / Δt", `${f(M.avgAccel(M.V1, M.BALL.r, M.DPHI))} m/s²`], ["v²/r (Δt → 0)", `${f(M.ac(M.V1, M.BALL.r))} m/s²`]]; } },
  double: { text: `Tiap bola menyusut menjadi titik: diagram benda bebasnya. Pada arah vertikal, gaya dorong meja meniadakan berat. Satu-satunya gaya mendatar adalah tali, jadi tegangan tali <i>adalah</i> gaya total (merah), yang mengarah ke pasak.`,
    facts: () => [["F<sub>N</sub> = mg", `${f(M.BALL.m * M.G)} N, keduanya`], [`T pada ${f(M.V1, 1)} m/s`, `${f(M.tension(M.V1))} N`], [`T pada ${f(M.V2, 1)} m/s`, `${f(M.tension(M.V2))} N`], ['ratio', `(${f(M.V2 / M.V1, 0)})² = ${f(M.tension(M.V2) / M.tension(M.V1), 0)}`]] },
  flatcar: { text: `Mobil menyusut menjadi titik: berat dan gaya normal saling meniadakan; gaya gesek statis, yang mengarah ke pusat, adalah gaya total. Garis putus-putus menunjukkan arah mobil jika gesekan hilang, seperti di atas es: lurus sepanjang garis singgung.`,
    facts: () => [["f<sub>s</sub> = mv²/r", `${f(M.CAR.f)} N`], ["μ<sub>s</sub> F<sub>N</sub> (batasnya)", `${f(M.CAR.fmax)} N`], ["a<sub>c</sub> = v²/r", `${f(M.CAR.v ** 2 / M.CAR.r)} m/s²`], ["v<sub>maks</sub> = √(μ<sub>s</sub> g r)", `${f(M.CAR.vmax)} m/s`]] },
  cone: { text: `Tegangan tali terbagi menjadi komponen vertikal, yang menahan bola melawan <i>mg</i>, dan komponen horizontal, yang mengarah ke pusat lingkaran. Komponen horizontal itulah seluruh gaya total (merah).`,
    facts: () => [['T', `${f(M.CONE.T)} N`], ["T cos θ = mg", `${f(M.CONE.Ty)} N`], ["T sin θ = mv²/r", `${f(M.CONE.Tx)} N`], ["tan θ = v²/(rg)", `${f(Math.tan(M.CONE.th), 3)}`]] },
  loop: { text: `Diagram benda bebas di puncak dan di dasar. Di dasar, lintasan mendorong ke atas dan juga harus melawan gravitasi: ${f(Nb / M.LOOP.W, 1)} × berat. Di puncak, lintasan dan gravitasi sama-sama mendorong ke bawah, ke arah pusat; bersama-sama keduanya menghasilkan <i>mv</i>²/<i>r</i>.`,
    facts: () => [["dasar: F<sub>N</sub>", `${f(Nb / 1000)} kN pada ${f(vb)} m/s`], ["puncak: F<sub>N</sub>", `${f(Nt / 1000)} kN pada ${f(M.LOOP.vTop)} m/s`], ["gaya berat mg", `${f(M.LOOP.W / 1000)} kN`], ["v<sub>min</sub> = √(gr)", `${f(M.LOOP.vmin)} m/s`]] },
  bank: { text: `Gaya normal terbagi menjadi komponen vertikal, yang tepat menyeimbangkan berat, dan komponen horizontal ke arah pusat. Komponen horizontal itu adalah gaya total (merah). Pada laju yang tepat, tidak diperlukan gesekan.`,
    facts: () => [["F<sub>N</sub> = mg / cos θ", `${f(M.BANK.N)} N`], ["F<sub>N</sub> cos θ = mg", `${f(M.BANK.Ny)} N`], ["F<sub>N</sub> sin θ = mv²/r", `${f(M.BANK.Nx)} N`], ["laju yang tepat", `${f(M.BANK.v)} m/s`]] },
  disc: { text: `Pada saat yang sama kedua balok berputar sejauh satu radian. Busur luar dua kali lebih panjang, karena <i>s</i> = <i>r</i>θ. Waktu sama, jarak dua kali lipat: laju dua kali lipat.`,
    facts: () => [["Δθ", "1 rad = 57.3°"], ["s₁ = r₁ × 1 rad", `${f(M.DISC.r1)} m`], ["s₂ = r₂ × 1 rad", `${f(M.DISC.r2)} m`], ["waktu untuk 1 rad", `${f(1 / M.DISC.w)} s`]] },
  gravity: { text: `Kedua gaya tarik itu merupakan pasangan hukum ketiga: sama besar, berlawanan arah, meskipun salah satu bola bermassa dua kali lipat. Percepatan keduanya (merah, <i>a</i> = <i>F</i>/<i>m</i>) tidak sama: bola yang lebih ringan mendapat percepatan dua kali lebih besar.`,
    facts: s => { const r = M.sep(s.clock), F = M.gravF(M.SPHERES.m1, M.SPHERES.m2, r); return [['r', `${f(r)} m`], ["F<sub>12</sub> = F<sub>21</sub>", `${f(F * 1e6, 1)} μN`], ["a₁ (1000 kg)", `${f(F / M.SPHERES.m1 * 1e9, 1)} × 10⁻⁹ m/s²`], ["a₂ (2000 kg)", `${f(F / M.SPHERES.m2 * 1e9, 1)} × 10⁻⁹ m/s²`]]; } },
  orbit: { text: `Busur menunjukkan jarak yang ditempuh tiap satelit dalam satu jam yang sama. Yang dalam menyapu ${f(deg(3600 * M.orbitV(r1) / r1), 0)}°; yang luar hanya ${f(deg(3600 * M.orbitV(r2) / r2), 0)}°. Berbeda dengan titik-titik pada cakram, orbit tidak memiliki kecepatan sudut yang sama: makin jauh, makin lambat dalam segala hal.`,
    facts: () => [["T₁², T₂² ÷ r³", `${(M.orbitT(r1) ** 2 / r1 ** 3).toExponential(3)} s²/m³, keduanya`], ["4π² / GM", `${(4 * Math.PI ** 2 / M.GM).toExponential(3)} s²/m³`], ["T₂ / T₁", `${f(M.orbitT(r2) / M.orbitT(r1))} = 2√2`], ["v₂ / v₁", `${f(M.orbitV(r2) / M.orbitV(r1), 3)} = 1/√2`]] },
  kepler: { text: `Satelit di perigee dan di apogee. Pada keduanya, <i>v</i> ⟂ <i>r</i>, sehingga <i>L</i> = <i>mvr</i>. Pada jarak tiga kali lebih jauh, lajunya sepertiga. Juring selama satu jam memiliki luas yang sama: yang pendek dan lebar dekat Bumi, yang panjang dan sempit di tempat jauh.`,
    facts: () => [["r<sub>p</sub> v<sub>p</sub>", `${f(M.ELL.rp * M.ELL.vp / 1e10, 3)} × 10¹⁰ m²/s`], ["r<sub>a</sub> v<sub>a</sub>", `${f(M.ELL.ra * M.ELL.va / 1e10, 3)} × 10¹⁰ m²/s`], ["luas per jam (RK4)", `${f(M.swept(0, M.SWEEP) / 1e12, 1)} × 10¹² m²`], ["T = 2π√(a³/GM)", `${f(M.ELL.T / 3600)} h`]] },
  orbitE: { text: `Gravitasi (merah) terbagi menjadi komponen searah kecepatan dan komponen tegak lurus kecepatan. Hanya komponen searah <i>v</i> yang melakukan usaha: komponen itu mempercepat satelit saat mendekat dan memperlambatnya saat menjauh. Di perigee dan apogee komponen itu nol, dan lajunya berada pada nilai ekstrem.`,
    facts: s => { const p = M.ELL.track.at(s.clock * M.ORBIT_TIME), K = 0.5 * M.SAT_M * p.v ** 2, U = M.Ugrav(p.r); return [['r', `${f(p.r / RE)} R<sub>E</sub>`], ["K = ½mv²", `${f(K / 1e9)} GJ`], ["U = −GMm/r", `${f(U / 1e9)} GJ`], ["E = K + U", `${f((K + U) / 1e9)} GJ`]]; } },
  well: { text: `Garis merah adalah <i>U</i>(<i>R</i>) + <i>mgh</i>, garis singgung kurva di permukaan tanah dengan kemiringan <i>mg</i>. Garis ini benar untuk <i>h</i> kecil; lebih tinggi, kurva sebenarnya melandai karena <i>g</i> melemah, dan tidak pernah mencapai nol, sedangkan garis memotong nol pada ketinggian satu jari-jari Bumi.`,
    facts: s => { const r = M.wellR(s.clock); return [['r', `${f(r / RE)} R<sub>E</sub>`], ["U = −GMm/r", `${f(M.Ugrav(r) / 1e9)} GJ`], ["F = GMm/r²", `${f(M.GM * M.SAT_M / r ** 2 / 1000)} kN`], ["U(R) + mgh", `${f((M.Ugrav(RE) + M.SAT_M * M.EARTH.g * (r - RE)) / 1e9)} GJ`]]; } },
  escape: { text: `Keempat laju peluncuran berdampingan, semuanya ke samping dari titik yang sama. Tanda <i>E</i> yang menentukan: di bawah nol, bola terikat dan kembali berputar; pada nol, bola tepat lolos, lajunya menuju nol di tempat jauh; di atas nol, bola pergi dengan laju tersisa.`,
    facts: () => M.LAUNCH.list.map(o => [`${o.name}: ${f(o.v0 / 1000)} km/s`, `E ${Math.abs(o.E) < 1 ? '0' : f(o.E * M.SAT_M / 1e9, 1)} GJ`]) },
};
