// Chapter 11, page by page (after the AP Physics C E&M organizer, Unit 3). Text and a chart on the
// left page; on the right, the camera, the lit scene and what is shown. Numbers from model.js.
import * as M from './model.js';
import { tex } from '../engine/tex.js';
import { STATIONS as ST, SC } from './world.js';
import { COLOR } from '../engine/colors.js';

const f = (x, n = 2) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const BLUE = COLOR.blue;
const uJ = J => f(J * 1e6, 3);

// ---------- small SVG charts for the left page ----------
const W = 420, H = 170, P = { l: 44, r: 14, t: 16, b: 30 };
export const CH = { sx: (x, x0, x1) => P.l + (x - x0) / (x1 - x0) * (W - P.l - P.r), sy: (y, y0, y1) => P.t + (1 - (y - y0) / (y1 - y0)) * (H - P.t - P.b) };
function chart({ x0, x1, y0, y1, series, xlabel, ylabel, marks = [], cursors = [], label, zero = false, extra = '' }) {
  const sx = x => CH.sx(x, x0, x1), sy = y => CH.sy(y, y0, y1);
  const paths = series.map(s => `<path class="${s.cls || 'curve'}" style="fill:none${s.color ? `;stroke:${s.color}` : ''}" d="${s.pts.map(([x, y], i) => `${i ? 'L' : 'M'}${sx(x).toFixed(1)},${sy(y).toFixed(1)}`).join('')}"/>` + (s.tag ? `<text class="lab" x="${sx(s.tag[0]) + 4}" y="${sy(s.tag[1]) - 6}"${s.color ? ` style="fill:${s.color}"` : ''}>${s.tag[2]}</text>` : '')).join('');
  const mk = marks.map(([x, y, t, dx = 6, dy = 14]) => `<circle class="mark" cx="${sx(x)}" cy="${sy(y)}" r="3.5"/><text class="ax" x="${sx(x) + dx}" y="${sy(y) + dy}">${t}</text>`).join('');
  return `<svg class="chart" viewBox="0 0 ${W} ${H}" role="img" aria-label="${label}">
    <rect class="frame" x="${P.l}" y="${P.t}" width="${W - P.l - P.r}" height="${H - P.t - P.b}"/>
    ${zero ? `<line class="zero" x1="${P.l}" x2="${W - P.r}" y1="${sy(0)}" y2="${sy(0)}"/><text class="ax" x="${P.l - 6}" y="${sy(0) + 4}" text-anchor="end">0</text>` : ''}${paths}${mk}${extra}
    <text class="ax" x="${P.l - 6}" y="${sy(y1) + 4}" text-anchor="end">${y1}</text><text class="ax" x="${P.l - 6}" y="${sy(y0) + 4}" text-anchor="end">${y0}</text>
    <text class="ax" x="${P.l}" y="${H - 9}">${x0}</text><text class="ax" x="${W - P.r}" y="${H - 9}" text-anchor="end">${x1}</text>
    <text class="lab" x="${P.l + 6}" y="${P.t + 13}">${ylabel}</text><text class="ax" x="${(P.l + W - P.r) / 2}" y="${H - 9}" text-anchor="middle">${xlabel}</text>
    ${cursors.map(([key, color]) => `<circle class="cursor" r="4.5" data-cursor="${key}"${color ? ` style="fill:${color}"` : ''}/>`).join('')}
  </svg>`;
}
const samples = (n, a, b, fn) => Array.from({ length: n + 1 }, (_, i) => { const x = a + (b - a) * i / n; return [x, fn(x)]; });

// chart ranges, shared with the live cursors in main.js
export const R = {
  pair: { x0: 10, x1: 40, y0: -1, y1: 1 },
  square: { x0: 0, x1: 4.8, y0: 0, y1: 1.2 },
  uniform: { x0: 0, x1: 20, y0: -12, y1: 0 },
  hill: { x0: 0, x1: 0.4, y0: 0, y1: 200 },
  rod: { x0: 0, x1: 0.4, y0: 0, y1: 300 },
  ring: { x0: 0, x1: 0.25, y0: 0, y1: 250 },
  sphV: { x0: 0, x1: 0.4, y0: 0, y1: 300 },
  sphE: { x0: 0, x1: 0.4, y0: 0, y1: 2 },
  accel: { x0: 0, x1: 6, y0: 0, y1: 6 },
};

const Ulike = M.pair(M.PAIR.run, 1), Uunl = M.pair(M.PAIR.run, -1);
const steps = [0, 1, 2, 3].map(M.sqStep);
const dipAxis = M.VdipAxis(M.DIP.axisX), rodA = M.VrodAxis(0.1), rodB = M.VrodBis(M.ROD.bisA);
// split a sampled curve into the runs that stay inside ±lim (it blows up at each charge)
const runs = (pts, lim) => pts.reduce((out, p, i) => { if (Math.abs(p[1]) > lim || !isFinite(p[1])) return out; if (i && Math.abs(pts[i - 1][1]) <= lim && out.length) out.at(-1).push(p); else out.push([p]); return out; }, []);

export const PAGES = [
  {
    kicker: "Bab 11", title: "Energi potensial listrik", sub: "usaha yang tersimpan dalam sepasang muatan",
    body: `
      <p class="lede">Mendorong muatan ke muatan lain yang sejenis berarti kamu melakukan usaha melawan tolakan. Usaha itu tersimpan sebagai <b>energi potensial listrik</b>.</p>
      <div class="eq">${tex(String.raw`U = \frac{kq_1q_2}{r}`)}</div>
      <p><i>U</i> = 0 saat kedua muatan berjarak tak hingga. Membawa +2 nC dari ${M.PAIR.r0 * 100} cm ke ${M.PAIR.r1 * 100} cm dari +4 nC memerlukan ${uJ(Ulike.W)} μJ. Muatan berlawanan jenis saling tarik, jadi <i>U</i>-nya <b>negatif</b> dan turun saat keduanya mendekat. <i>U</i> adalah skalar: tanda muatan menentukan tandanya.</p>
      <div class="charts">${chart({ ...R.pair, zero: true, xlabel: "jarak pisah r (cm)", ylabel: "U (μJ)", cursors: [['pairL'], ['pairU', BLUE]], label: "Energi potensial terhadap jarak pisah untuk pasangan sejenis dan berlawanan jenis",
        series: [{ pts: samples(60, 10, 40, r => M.Upair(M.PAIR.q1, M.PAIR.q2, r / 100) * 1e6), tag: [24, 0.38, "sejenis: U > 0"] }, { color: BLUE, pts: samples(60, 10, 40, r => M.Upair(M.PAIR.q1, -M.PAIR.q2, r / 100) * 1e6), tag: [24, -0.18, "berlawanan jenis: U < 0"] }] })}</div>
      <p class="hintline">Klik untuk melihat lintasan bertahap, tiap langkah menambah <i>F</i>Δ<i>r</i>. 1 kotak = 10 cm; gaya ${(SC.F * 10).toFixed(1)} cm per μN.</p>`,
    cam: { target: [ST.pair + 0.2, 0.3, 0], az: -12, el: 32, dist: 16 }, lit: 'pair', scene: 'pair', look: {},
    fig: "Pasangan sejenis dan berlawanan jenis, saling mendekat",
  },
  {
    kicker: '11.1', title: "Merakit muatan", sub: "jumlahkan setiap pasangan",
    body: `
      <p class="lede">Energi sekelompok muatan adalah usaha untuk membawanya dari tak hingga, satu per satu.</p>
      <table class="data">
        <tr><td><i>q</i><sub>1</sub></td><td>belum ada apa-apa</td><td>0</td></tr>
        <tr><td><i>q</i><sub>2</sub></td><td>${tex.inline(String.raw`kq^2/a`)}</td><td>${uJ(steps[1])} μJ</td></tr>
        <tr><td><i>q</i><sub>3</sub></td><td>${tex.inline(String.raw`kq^2/a + kq^2/\sqrt{2}\,a`)}</td><td>${uJ(steps[2])} μJ</td></tr>
        <tr><td><i>q</i><sub>4</sub></td><td>${tex.inline(String.raw`2kq^2/a + kq^2/\sqrt{2}\,a`)}</td><td>${uJ(steps[3])} μJ</td></tr>
      </table>
      <div class="eq">${tex(String.raw`U = \frac{4kq^2}{a} + \frac{2kq^2}{\sqrt2\,a} = ${uJ(M.SQ.U)}\ \mu\text{J}`)}</div>
      <p>Empat muatan +2 nC, <i>a</i> = ${M.SQ.a * 100} cm. Enam pasangan, dalam urutan apa pun.</p>
      <div class="charts">${chart({ ...R.square, xlabel: "waktu (s)", ylabel: "U kelompok (μJ)", cursors: [['square']], label: "Energi kelompok muatan saat muatan-muatan itu datang",
        series: [{ pts: samples(240, 0, M.SQ.run, t => M.square(t).U * 1e6) }] })}</div>
      <p class="hintline">Klik persegi untuk melihat keenam pasangannya.</p>`,
    cam: { target: [ST.square, 0.3, 0], az: -12, el: 40, dist: 15 }, lit: 'square', scene: 'square', look: {},
    fig: "Empat muatan, enam pasangan",
  },
  {
    kicker: '11.2', title: "Potensial listrik", sub: "energi per satuan muatan",
    body: `
      <p class="lede"><b>Potensial</b> <i>V</i> adalah energi potensial per satuan muatan, dalam volt (J/C). Muatan <i>q</i> yang ditempatkan di sana memiliki <i>U</i> = <i>qV</i>.</p>
      <div class="eq">${tex(String.raw`\Delta V = -\int_A^B \vec{E}\cdot d\vec{s}`)}</div>
      <p>Hanya bagian setiap langkah d<b><i>s</i></b> yang searah <b><i>E</i></b> yang dihitung. Dengan <i>E</i> = ${M.UNI.E} N/C: A → B bergerak tegak lurus <b><i>E</i></b> dan menambah 0; B → C sejauh 0.2 m searah medan, −${M.UNI.E} × 0.2 = <b>−10 V</b>. A → C langsung memberi hasil yang sama. Bergerak <b>searah</b> <b><i>E</i></b>, <i>V</i> turun. Lembaran pucat adalah <b>ekuipotensial</b>, yang tegak lurus terhadap <b><i>E</i></b>. Untuk <i>E</i> = 4<i>x</i>: ${tex.inline(String.raw`-\int_0^4 4x\,dx`)} = ${M.VARY.dV} V.</p>
      <div class="charts">${chart({ ...R.uniform, xlabel: "jarak sepanjang E (cm)", ylabel: "V (volt)", cursors: [['uni']], label: "Potensial terhadap jarak sepanjang medan", series: [{ pts: [[0, 0], [20, -10]] }] })}</div>
      <p class="hintline">Klik untuk membagi A → C menjadi langkah-langkah d<b><i>s</i></b>. <b><i>E</i></b>: satu kotak per 25 N/C.</p>`,
    cam: { target: [ST.uniform, 0.4, 0.2], az: -18, el: 34, dist: 19 }, lit: 'uniform', scene: 'uniform', look: {},
    fig: "E = 50 N/C; dari A ke C turun 10 V",
  },
  {
    kicker: '11.3', title: "Bukit potensial", sub: "V = kq/r, dan E = −∇V",
    body: `<p class="lede">Di sekitar muatan titik hanya bagian radial setiap langkah yang dihitung, <b>r̂</b> · d<b><i>s</i></b> = d<i>r</i>:</p>
      <div class="eq">${tex(String.raw`\Delta V = -\int \frac{kq}{r^2}\,dr = kq\left(\frac{1}{r_B} - \frac{1}{r_A}\right)`)}</div>
      <p>Dari tak hingga, ${tex.inline(String.raw`V = kq/r`)}, digambarkan sebagai ketinggian untuk +1 nC. Lingkaran-lingkaran adalah ekipotensial tiap 30 V; lingkaran merapat di tempat bukit curam. <b><i>E</i></b> mengarah lurus ke bawah bukit, sebesar kemiringannya: <b><i>E</i></b> = −∇<i>V</i>, atau <i>E</i> = ${tex.inline(String.raw`-dV/dr`)}.</p>
      <div class="charts">${chart({ ...R.hill, xlabel: "jarak r (m)", ylabel: "V (volt)", cursors: [['hill']], label: "Potensial terhadap jarak, dengan garis singgung di probe",
        series: [{ pts: samples(80, 0.045, 0.4, r => M.Vpoint(M.HILL.Q, r)) }], extra: `<path class="trend" style="fill:none" data-tangent="hill" d=""/>` })}</div>
      <p class="live" id="hilllive"></p>
      <p class="hintline">Klik untuk mengangkat bukit dari petanya. Tinggi: satu kotak per 60 V (dibulatkan di atas 150 V); <b><i>E</i></b>: satu kotak per kN/C.</p>`,
    cam: { target: [ST.hill, 0.9, 0], az: -18, el: 30, dist: 25 }, lit: 'hill', scene: 'hill', look: {},
    fig: "Tinggi = potensial; panah mengarah menuruni bukit",
  },
  {
    kicker: '11.4', title: "Dipol", sub: "potensial dijumlahkan sebagai bilangan",
    body: `
      <p class="lede">Potensial adalah skalar: untuk beberapa muatan, jumlahkan setiap ${tex.inline(String.raw`kq/r`)} beserta tandanya. Tanpa komponen.</p>
      <div class="eq">${tex(String.raw`V_\text{axis} = -\frac{2akq}{x^2 - a^2}`)}</div>
      <p>Itu ${tex.inline(String.raw`kq/(x + a) - kq/(x - a)`)} untuk ±1 nC, berjarak ${2 * M.DIP.a * 100} cm: bukit di samping lembah. Di P, ${M.DIP.axisX * 100} cm ke luar, <i>V</i> = ${f(dipAxis, 1)} V. Setiap titik pada garis bagi tegak lurus berjarak sama dari kedua muatan, jadi <i>V</i> = <b>0</b> di sana, meski <b><i>E</i></b> tidak. Untuk dua muatan sejenis, <i>V</i> pada garis bagi tidak 0: puncaknya di titik tengah.</p>
      <div class="charts">${chart({ x0: -0.36, x1: 0.36, y0: -200, y1: 200, zero: true, xlabel: "posisi sepanjang sumbu (m)", ylabel: "V pada sumbu (volt)", label: "Potensial sepanjang sumbu dipol",
        series: runs(samples(720, -0.36, 0.36, x => M.Vdip([x, 0, 0])), 200).map(pts => ({ pts })),
        marks: [[M.DIP.axisX, dipAxis, `P: ${f(dipAxis, 0)} V`, 6, 16]] })}</div>
      <p class="hintline">Klik untuk melihat bagian tiap muatan di P dan P′. Tinggi: satu kotak per 60 V. Biru: garis medan yang ditelusuri dari model.</p>`,
    cam: { target: [ST.dipole, 0, 0], az: -14, el: 30, dist: 24 }, lit: 'dipole', scene: 'dipole', look: {},
    fig: "Sebuah bukit, sebuah lembah, dan V = 0 di antaranya",
  },
  {
    kicker: '11.5', title: "Batang bermuatan", sub: "jumlahkan setiap dq",
    body: `
      <p class="lede">Potong muatan yang tersebar menjadi bagian-bagian d<i>q</i>, masing-masing menambah ${tex.inline(String.raw`k \,dq/r`)}, lalu integralkan.</p>
      <table class="data eqs">
        <tr><td>${tex.inline(String.raw`\lambda = Q/L`)}, ${tex.inline(String.raw`dq = \lambda\,dx`)}</td><td>${f(M.ROD.lam * 1e9, 0)} nC/m</td></tr>
        <tr><td>P, pada sumbu: ${tex.inline(String.raw`k\lambda \ln((a + L)/a)`)}</td><td>${f(rodA, 1)} V</td></tr>
        <tr><td>P′, pada garis bagi: ${tex.inline(String.raw`k\lambda \ln[(L + s)/(-L + s)]`)}</td><td>${f(rodB, 1)} V</td></tr>
      </table>
      <p>+3 nC sepanjang ${M.ROD.L * 100} cm, nilai pada <i>a</i> = 10 cm, dengan ${tex.inline(String.raw`s = \sqrt{L^2 + 4a^2}`)} dari ${tex.inline(String.raw`\int \,dx/\sqrt{x^2 + a^2} = \ln(x + \sqrt{x^2 + a^2})`)}. Jauh dari batang, batang itu berperilaku seperti muatan titik (garis putus-putus).</p>
      <div class="charts">${chart({ ...R.rod, xlabel: "jarak a dari ujung (m)", ylabel: "V di P (volt)", cursors: [['rod']], label: "Potensial pada sumbu batang terhadap jarak",
        series: [{ pts: samples(60, 0.04, 0.4, M.VrodAxis), tag: [0.09, 175, 'rod'] }, { cls: 'trend', pts: samples(60, 0.04, 0.4, a => M.K * M.ROD.Q / (a + M.ROD.L / 2)), tag: [0.2, 95, "kQ/(a + L/2)"] }] })}</div>
      <p class="hintline">Klik batang untuk memotongnya menjadi 12 bagian d<i>q</i>.</p>`,
    cam: { target: [ST.rod - 0.5, 1.6, 0], az: -12, el: 14, dist: 15 }, lit: 'rod', scene: 'rod', look: {},
    fig: "λ = 10 nC/m; P bergeser sepanjang sumbu",
  },
  {
    kicker: '11.6', title: "Cincin, busur, dan cakram", sub: "ketika setiap dq berjarak sama",
    body: `
      <p class="lede">Di pusat cincin atau busur, setiap d<i>q</i> berjarak sama, yaitu <i>R</i>, sehingga ${tex.inline(String.raw`V_c = (k/R)\int dq = kQ/R`)}.</p>
      <table class="data eqs">
        <tr><td>cincin, pada sumbunya</td><td>${tex.inline(String.raw`kQ/\sqrt{R^2 + z^2}`)}</td></tr>
        <tr><td>cakram, ${tex.inline(String.raw`dq = \sigma\cdot 2\pi r\,dr`)}</td><td>${tex.inline(String.raw`2\pi k\sigma(\sqrt{R^2 + z^2} - z)`)}</td></tr>
        <tr><td>pusat cakram, ${tex.inline(String.raw`\sigma = Q/\pi R^2`)}</td><td>${tex.inline(String.raw`2kQ/R`)}</td></tr>
      </table>
      <p>Masing-masing +2 nC, <i>R</i> = ${M.RING.R * 100} cm. Pusat cincin dan setengah cincin: ${f(M.Varc0, 1)} V. Pusat cakram: ${f(M.Vdisc(0), 1)} V, dua kali lipat, karena muatan yang sama berada lebih dekat.</p>
      <div class="charts">${chart({ ...R.ring, xlabel: "jarak z sepanjang sumbu (m)", ylabel: "V (volt)", cursors: [['ring'], ['disc', BLUE]], label: "Potensial pada sumbu cincin dan cakram",
        series: [{ color: BLUE, pts: samples(60, 0, 0.25, M.Vdisc), tag: [0.1, 160, 'disc'] }, { pts: samples(60, 0, 0.25, M.Vring), tag: [0.1, 70, 'ring'] }, { cls: 'trend', pts: samples(40, 0.075, 0.25, z => M.K * M.RING.Q / z), tag: [0.17, 112, 'kQ/z'] }] })}</div>
      <p class="hintline">Klik cincin, busur, atau cakram untuk menguraikannya menjadi bagian-bagian d<i>q</i>.</p>`,
    cam: { target: [ST.ring - 1.4, 1.8, 0], az: -32, el: 12, dist: 29 }, lit: 'ring', scene: 'ring', look: {},
    fig: "kQ/R di pusat; P di sumbu sebelah luar",
  },
  {
    kicker: '11.7', title: "Bola bermuatan", sub: "konduktor dan isolator",
    body: `
      <p class="lede">Tentukan <b><i>E</i></b> di setiap daerah dengan hukum Gauss, lalu telusuri dari tak hingga: ∞ → <i>R</i> di luar, <i>R</i> → <i>r</i> di dalam.</p>
      <p>Di luar, keduanya berperilaku seperti muatan titik, ${tex.inline(String.raw`V = kQ/r`)}. Di dalam <b>konduktor</b> <i>E</i> = 0, jadi <i>V</i> tetap ${tex.inline(String.raw`kQ/R`)} = ${f(M.Vcond(0), 1)} V. Di dalam <b>isolator</b> ${tex.inline(String.raw`E = kQr/R^3`)} terus bertambah:</p>
      <div class="eq">${tex(String.raw`V = \frac{kQ}{R}\left(\frac32 - \frac{r^2}{2R^2}\right)`)}</div>
      <p>${tex.inline(String.raw`3kQ/2R`)} = ${f(M.Vins(0), 1)} V di pusat (+2 nC, <i>R</i> = ${M.SPH.R * 100} cm). <i>V</i> tidak pernah melompat.</p>
      <div class="charts">${chart({ ...R.sphV, xlabel: "r (m)", ylabel: "V (volt)", cursors: [['sphVc'], ['sphVi', BLUE]], label: "Potensial terhadap r untuk kedua bola",
        series: [{ color: BLUE, pts: samples(120, 0, 0.4, M.Vins), tag: [0.11, 215, 'insulator'] }, { pts: samples(120, 0, 0.4, M.Vcond), tag: [0.13, 150, 'conductor'] }] })}</div>
      <p class="hintline">Klik bola untuk melihat <b><i>E</i></b> sepanjang lintasan. Batang: satu kotak per 150 V; <b><i>E</i></b>: satu kotak per 2.5 kN/C.</p>`,
    cam: { target: [ST.spheres, 1.8, 0], az: -8, el: 10, dist: 27 }, lit: 'conductor', scene: 'spheres', look: {},
    fig: "Berjalan masuk dari 40 cm",
  },
  {
    kicker: '11.8', title: "Elektron volt", sub: "energi dari beda potensial",
    body: `      <p class="lede">Lepaskan sebuah muatan: energi potensial berubah menjadi energi kinetik, dan energi mekanik kekal.</p>
      <div class="eq">${tex(String.raw`qV_0 = qV_\text{f} + \tfrac12 mv^2 \quad\Rightarrow\quad v = \sqrt{\frac{2q\,\Delta V}{m}}`)}</div>
      <p>Sebuah proton meluncur “menuruni bukit” dengan <b><i>E</i></b> dari 7 V ke 1 V; elektron bergerak sebaliknya. Masing-masing memperoleh ${M.ACC.dV} <b>eV</b> (1 eV = ${M.E_CH.toExponential(2).replace('e-', ' × 10⁻')} J, satu <i>e</i> melewati 1 V), tetapi elektron ${Math.round(M.M_P / M.M_E)} kali lebih ringan:</p>
      <table class="data">
        <tr><th></th><th>proton</th><th>elektron</th></tr>
        <tr><td>laju akhir</td><td>${f(M.ACC.vp / 1000, 1)} km/s</td><td>${f(M.ACC.ve / 1e6, 2)} × 10⁶ m/s</td></tr>
        <tr><td>waktu menempuh 6 cm</td><td>${f(M.ACC.Tp * 1e6, 2)} μs</td><td>${f(M.ACC.Te * 1e9, 0)} ns</td></tr>
      </table>
      <div class="charts">${chart({ ...R.accel, xlabel: "jarak dari pelat 7 V (cm)", ylabel: "K (eV)", cursors: [['accP'], ['accE', BLUE]], label: "Energi kinetik terhadap posisi untuk proton dan elektron",
        series: [{ pts: [[0, 0], [6, 6]], tag: [3.6, 3.0, "proton →"] }, { color: BLUE, pts: [[6, 0], [0, 6]], tag: [0.5, 3.4, "← elektron"] }] })}</div>
      <p class="hintline">Masing-masing diperlambat agar menempuhnya dalam ${M.ACC.run} s. Klik untuk melihat gaya dan stroboskop. 1 kotak = 1 cm; <b><i>E</i></b>: satu kotak untuk 50 V/m.</p>`,
    cam: { target: [ST.accel, 2.3, 0], az: -16, el: 10, dist: 21 }, lit: 'accel', scene: 'accel', look: {},
    fig: "Turun 6 V dan naik 6 V: masing-masing 6 eV",
  },
];

// ---------- click a scene: what it breaks into ----------
const pairFacts = s => { const a = M.pair(s.pair.t, 1), b = M.pair(s.pair.t, -1);
  return [["jarak pisah r", `${f(a.r * 100, 1)} cm`], ["sejenis: F pada +2 nC", `${f(a.F * 1e6)} μN, menjauh`], ["sejenis: U", `${uJ(a.U)} μJ`], ["sejenis: usaha yang dilakukan sejauh ini", `${uJ(a.W)} μJ`], ["berlawanan: U", `${uJ(b.U)} μJ`], ["berlawanan: usaha yang dilakukan sejauh ini", `${uJ(b.W)} μJ`]]; };
export const PLATES = {
  pair: { text: `Bayangan menandai lintasan dengan langkah 5 cm, masing-masing dengan gaya listrik di titik itu. Gaya membesar sebagai 1/<i>r</i>², sehingga tiap langkah membutuhkan lebih banyak usaha daripada sebelumnya; totalnya, ${tex.inline(String.raw`-\int F\,dr`)}, adalah perubahan <i>U</i>. Untuk pasangan senama, kamu mendorong melawan gaya (usaha positif); untuk pasangan berlawanan, gaya yang menarik dan kamu menahan (usaha negatif).`, facts: pairFacts },
  square: { text: `Keenam tautan itu adalah keenam pasangan. Masing-masing menyimpan ${tex.inline(String.raw`kq^2/r`)}: keempat sisi pada <i>r</i> = <i>a</i>, kedua diagonal pada ${tex.inline(String.raw`\sqrt{2}\,a`)}. Jumlahnya adalah energi kelompok muatan itu.`,
    facts: s => { const st = M.square(s.square.t); return [["muatan sudah di tempatnya", `${st.n} dari 4`], ["U sekarang", `${uJ(st.U)} μJ`], ["setiap sisi kq²/a", `${uJ(M.K * M.SQ.q ** 2 / M.SQ.a)} μJ`], ["setiap diagonal kq²/√2a", `${uJ(M.K * M.SQ.q ** 2 / (Math.SQRT2 * M.SQ.a))} μJ`], ["keenamnya", `${uJ(M.SQ.U)} μJ`]]; } },
  uniform: { text: `A → C dibagi menjadi empat langkah d<b><i>s</i></b> (hitam). Hanya bagian abu-abu d<i>x</i>, searah <b><i>E</i></b>, yang dihitung: <b><i>E</i></b> · d<b><i>s</i></b> = <i>E</i> d<i>x</i>. Empat langkah masing-masing 5 cm menurunkan potensial sebesar 2.5 V. Bagian menyamping dari tiap langkah berada sepanjang ekipotensial dan tidak menambah apa pun, itulah sebabnya lintasan tidak berpengaruh.`,
    facts: s => { const r = M.uniPath(s.uniform.t); return [["setiap langkah: −E dx", `−${M.UNI.E} × 0.05 = −2.5 V`], ["A → C, empat langkah", "−10.00 V"], ["muatan di", `x = ${f(r.p[0] * 100, 1)} cm`], ["V di situ", `${f(r.V)} V`], ["U = qV (q = +1 nC)", `${f(r.U * 1e9)} nJ`]]; } },
  hill: { text: `Permukaan terangkat dari peta lantai. Tiap cincin kontur jatuh ke lingkaran ekipotensialnya: ekipotensial adalah lintasan datar mengelilingi bukit. Panah biru <b><i>E</i></b> memotong lingkaran secara tegak lurus, menunjuk ke bawah bukit, paling panjang di tempat lingkaran rapat.`,
    facts: s => { const r = M.hillProbe(s.clock); return [["probe di r", `${f(r * 100, 1)} cm`], ["V = kq/r", `${f(M.Vpoint(M.HILL.Q, r), 1)} V`], ["E = kq/r²", `${f(M.Epoint(M.HILL.Q, r), 0)} N/C`], ["gradien −dV/dr", `${f(M.Epoint(M.HILL.Q, r), 0)} V/m`]]; } },
  dipole: { text: `Di setiap titik, batang merah adalah ${tex.inline(String.raw`kq/r`)} milik +1 nC, batang biru milik −1 nC, dan batang hitam jumlah keduanya. Pada sumbu, −q yang lebih dekat menang. Pada garis bagi P′ keduanya saling meniadakan tepat: <i>V</i> = 0, dan batang hitam menghilang.`,
    facts: () => { const a = M.DIP.axisX, z = M.DIP.bisZ, v1 = M.Vpoint(M.DIP.q, a + M.DIP.a), v2 = M.Vpoint(-M.DIP.q, a - M.DIP.a), w = M.Vpoint(M.DIP.q, Math.hypot(M.DIP.a, z));
      return [["P: dari +q", `${f(v1, 1)} V`], ["P: dari −q", `${f(v2, 1)} V`], ["P: total", `${f(v1 + v2, 1)} V`], ["P′: ±q masing-masing", `±${f(w, 1)} V`], ["P′: total", "0 V"]]; } },
  rod: { text: `Batang dibagi menjadi ${12} irisan dengan d<i>q</i> = λΔ<i>x</i> = 0.25 nC, masing-masing sebuah muatan titik. Setiap irisan mengirim ${tex.inline(String.raw`k \,dq/r`)} ke P dan ke P′; garis-garisnya adalah jarak <i>r</i> itu. Dua belas irisan sudah mendekati hasil integral.`,
    facts: s => { const a = M.rodProbe(s.clock); return [["P: jarak a", `${f(a * 100, 1)} cm`], ["P: kλ ln((a+L)/a)", `${f(M.VrodAxis(a), 1)} V`], ["P: jumlah 12 irisan", `${f(M.rodSum(12, [-a, 0, 0]), 1)} V`], ["P′: bentuk tertutup", `${f(rodB, 1)} V`], ["P′: jumlah 12 irisan", `${f(M.rodSum(12, [M.ROD.L / 2, 0, -M.ROD.bisA]), 1)} V`]]; } },
  ring: { text: `Enam belas bagian masing-masing 0.125 nC, semuanya berjarak sama ${tex.inline(String.raw`\sqrt{R^2 + z^2}`)} dari P, sehingga jumlahnya hanyalah <i>kQ</i> dibagi jarak itu.`,
    facts: s => { const z = M.axisProbe(s.clock); return [["P di z", `${f(z * 100, 1)} cm`], ["setiap potongan adalah", `berjarak ${f(Math.hypot(M.RING.R, z) * 100, 1)} cm`], ["kQ/√(R² + z²)", `${f(M.Vring(z), 1)} V`], ["jumlah 16 potongan", `${f(M.ringSum(16, z), 1)} V`]]; } },
  arc: { text: `Setengah cincin, delapan bagian masing-masing 0.25 nC, semuanya berjarak ${M.ARC.R * 100} cm dari pusat C. Panjang busur tidak berpengaruh, hanya muatan totalnya: ${tex.inline(String.raw`V_c = kQ/R`)}. (Medannya di C bergantung pada bentuk; potensialnya tidak.)`,
    facts: () => [["setiap potongan", `k(0.25 nC)/0.15 m = ${f(M.Varc0 / 8, 2)} V`], ["delapan potongan", `${f(M.arcSum(8), 1)} V`], ['kQ/R', `${f(M.Varc0, 1)} V`]] },
  disc: { text: `Lima cincin, digeser terpisah. Masing-masing adalah cincin bermuatan d<i>q</i> = σ · 2π<i>r</i> d<i>r</i> pada jarak ${tex.inline(String.raw`\sqrt{r^2 + z^2}`)} dari P; cincin luar menyimpan lebih banyak muatan tetapi lebih jauh. Menjumlahkannya adalah integral terhadap <i>r</i>.`,
    facts: s => { const z = M.axisProbe(s.clock); return [["P di z", `${f(z * 100, 1)} cm`], ['σ', `${f(M.DISC.sigma * 1e9, 1)} nC/m²`], ["2πkσ(√(R² + z²) − z)", `${f(M.Vdisc(z), 1)} V`], ["jumlah 5 cincin", `${f(M.discSum(5, z), 1)} V`]]; } },
  conductor: { text: `Perjalanan masuk, dalam dua tahap. Dari ∞ ke <i>R</i> medannya ${tex.inline(String.raw`kQ/r^2`)} (biru) dan <i>V</i> naik hingga ${tex.inline(String.raw`kQ/R`)}. Di dalam, <i>E</i> = 0: tidak ada panah, tidak ada yang ditambahkan, sehingga <i>V</i> tetap datar. Seluruh konduktor adalah satu ekipotensial.`,
    facts: s => { const r = M.sphProbe(s.spheres.t); return [["probe di r", `${f(r * 100, 1)} cm`], ["E di sana", `${f(M.Econd(r), 0)} N/C`], ["V di situ", `${f(M.Vcond(r), 1)} V`], ["∞ → R menambah", `${f(M.Vcond(M.SPH.R), 1)} V`], ["R → 0 menambah", "0 V"]]; } },
  insulator: { text: `Perjalanan yang sama. Di luar, medannya sama yaitu ${tex.inline(String.raw`kQ/r^2`)}. Di dalam, medan mengecil menuju pusat sebagai ${tex.inline(String.raw`kQr/R^3`)} (hanya muatan di dalam <i>r</i> yang dihitung) tetapi tidak nol, sehingga <i>V</i> terus naik, sebesar ${tex.inline(String.raw`kQ/2R`)} lagi di pusat.`,
    facts: s => { const r = M.sphProbe(s.spheres.t); return [["probe di r", `${f(r * 100, 1)} cm`], ["E di sana", `${f(M.Eins(r), 0)} N/C`], ["V di situ", `${f(M.Vins(r), 1)} V`], ["∞ → R menambah", `${f(M.Vins(M.SPH.R), 1)} V`], ["R → 0 menambah", `${f(M.Vins(0) - M.Vins(M.SPH.R), 1)} V`]]; } },
  accel: { text: `Gaya <i>eE</i> yang sama bekerja pada masing-masing, dengan arah berlawanan: muatan positif terdorong searah <b><i>E</i></b>, muatan negatif berlawanan arah. Citra stroboskop, dengan selang waktu yang sama, makin renggang saat tiap partikel makin cepat. Gaya sama pada jarak sama: usaha sama, masing-masing 6 eV.`,
    facts: s => { const u = s.accel.t / M.ACC.run, p = M.accel(u, 'p'), e = M.accel(u, 'e');
      return [["gaya eE pada masing-masing", `${(M.E_CH * M.ACC.E).toExponential(2)} N`], ["proton: V, K", `${f(p.V)} V, ${f(M.eV(p.K))} eV`], ["proton: v", `${f(p.v / 1000, 1)} km/s`], ["elektron: V, K", `${f(e.V)} V, ${f(M.eV(e.K))} eV`], ["elektron: v", `${f(e.v / 1e6, 3)} × 10⁶ m/s`]]; } },
};
