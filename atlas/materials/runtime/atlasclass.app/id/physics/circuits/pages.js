// Chapter 13, page by page (after the AP Physics C E&M organizer, Units 5 and 6). Text and a chart
// on the left page; on the right, the camera, the lit scene and what is shown. Numbers from model.js.
import * as M from './model.js';
import { STATIONS, HS, MAG, SPEEDUP, LEN_SCALE, K_DOT } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 2) => (x < -1e-12 ? '−' : '') + Math.abs(x).toFixed(n);
const sci = (x, n = 2) => { const e = Math.floor(Math.log10(Math.abs(x))); return `${(x / 10 ** e).toFixed(n)} × 10<sup>${e < 0 ? '−' : ''}${Math.abs(e)}</sup>`; };
const heightNote = `Tinggi: satu kotak per ${f(1 / HS, 0)} V.`;

// ---------- small SVG charts for the left page ----------
const W = 420, H = 170, P = { l: 44, r: 14, t: 16, b: 30 };
export const CH = { sx: (x, x0, x1) => P.l + (x - x0) / (x1 - x0) * (W - P.l - P.r), sy: (y, y0, y1) => P.t + (1 - (y - y0) / (y1 - y0)) * (H - P.t - P.b) };
function chart({ x0, x1, y0, y1, series, xlabel, ylabel, marks = [], vlines = [], cursors = [], label }) {
  const sx = x => CH.sx(x, x0, x1), sy = y => CH.sy(y, y0, y1);
  const paths = series.map(s => `<path class="${s.cls || 'curve'}" d="${s.pts.map(([x, y], i) => `${i ? 'L' : 'M'}${sx(x).toFixed(1)},${sy(Math.min(Math.max(y, y0), y1)).toFixed(1)}`).join('')}"/>` + (s.tag ? `<text class="lab" x="${sx(s.tag[0]) + 4}" y="${sy(s.tag[1]) - 6}">${s.tag[2]}</text>` : '')).join('');
  const vl = vlines.map(([x, t]) => `<line class="grid" x1="${sx(x)}" x2="${sx(x)}" y1="${P.t}" y2="${H - P.b}"/><text class="ax" x="${sx(x)}" y="${H - 9}" text-anchor="middle">${t}</text>`).join('');
  const mk = marks.map(([x, y, t, dx = 6, dy = 14]) => `<circle class="mark" cx="${sx(x)}" cy="${sy(y)}" r="3.5"/><text class="ax" x="${sx(x) + dx}" y="${sy(y) + dy}">${t}</text>`).join('');
  const cs = cursors.map(c => `<circle class="cursor" r="4.5" cx="-20" cy="-20" data-cursor="${c}"/>`).join('');
  return `<svg class="chart" viewBox="0 0 ${W} ${H}" role="img" aria-label="${label}">
    <rect class="frame" x="${P.l}" y="${P.t}" width="${W - P.l - P.r}" height="${H - P.t - P.b}"/>${vl}${paths}${mk}
    <text class="ax" x="${P.l - 6}" y="${sy(y1) + 4}" text-anchor="end">${y1}</text><text class="ax" x="${P.l - 6}" y="${sy(y0) + 4}" text-anchor="end">${y0}</text>
    <text class="ax" x="${P.l}" y="${H - 9}">${x0}</text><text class="ax" x="${W - P.r}" y="${H - 9}" text-anchor="end">${x1}</text>
    <text class="lab" x="${P.l + 6}" y="${P.t + 13}">${ylabel}</text><text class="ax" x="${(P.l + W - P.r) / 2 + 40}" y="${H - 9}" text-anchor="middle">${xlabel}</text>
    ${cs}
  </svg>`;
}
const curve = (fn, a, b, n = 120) => Array.from({ length: n + 1 }, (_, i) => { const x = a + (b - a) * i / n; return [x, fn(x)]; });
// chart ranges, shared with main.js for the live cursors
export const R = {
  drude: { x0: 0, x1: 4, y0: 0, y1: 2.4 },
  res: { x0: 0, x1: 2, y0: 0, y1: 12 },
  energy: { x0: 0, x1: M.BULB.run, y0: 0, y1: 60 },
  term: { x0: 0, x1: 6, y0: 0, y1: 12 },
  pload: { x0: 0, x1: 8, y0: 0, y1: 20 },
  rc: { x0: 0, x1: M.RC.cycle, y0: -100, y1: 100 },
};

const { CU, RC } = M;
const ohmI = M.OHM.E / M.OHM.R, bulbI = M.BULB.E / M.BULB.R, bulbP = bulbI * M.BULB.E;
const kr = M.solve(M.KIRCH.edges, 'bl'), kI = n => M.edgeI(M.KIRCH, kr, n), kd = M.solve(M.kirchEdges(false), 'bl');

export const PAGES = [
  {
    kicker: "Bab 13", title: "Arus", sub: "muatan yang bergerak",
    body: `
      <p class="lede">Baterai menjaga dua terminalnya pada beda potensial tetap. Hubungkan keduanya dengan kawat, dan medan di dalam logam mendorong muatan bebasnya bergerak: sebuah <b>arus</b>.</p>
      <div class="eq">${tex(String.raw`I = \frac{dq}{dt} = nqAv_d,\quad J = \frac{I}{A} = nqv_d = \sigma E`)}</div>
      <p>1 A = 1 C/s, dihitung seolah-olah muatan <i>positif</i> yang bergerak; elektron bergeser ke arah sebaliknya. Potongan sepanjang Δ<i>x</i> = <i>v</i><sub>d</sub>Δ<i>t</i> memuat <i>nqA</i>Δ<i>x</i>, dan semuanya melewati <i>A</i> dalam Δ<i>t</i>. Secara umum ${tex.inline(String.raw`I = \int \vec{J}\cdot d\vec{A}`)}.</p>
      <table class="data">
        <tr><td>1 A pada 1 mm² tembaga: <i>n</i></td><td>${sci(CU.n, 1)} m⁻³</td></tr>
        <tr><td>laju geser <i>v</i><sub>d</sub></td><td>${f(CU.vd * 1e3, 3)} mm/s</td></tr>
      </table>
      <p>Setiap elektron dipercepat, menabrak ion, berhenti, lalu mulai lagi (model Drude), dengan rata-rata <i>v</i><sub>d</sub>: ${f(CU.hours, 1)} jam per meter. Lampu tetap menyala seketika, karena medan merambat sangat cepat di sepanjang kawat.</p>
      <div class="charts">${chart({ ...R.drude, xlabel: "waktu (tumbukan)", ylabel: "laju satu elektron / v_d", cursors: ['drude'], label: "Laju gigi gergaji satu elektron, dengan rata-rata laju geser",
        series: [{ pts: curve(t => M.drudeV(t, 1, 1), 0, 3.999, 400) }, { cls: 'trend', pts: [[0, 1], [4, 1]], tag: [3.25, 1, 'v_d'] }] })}</div>
      <p class="hintline">Klik kawat untuk melihat potongan yang melewati <i>A</i>. Digambar ${MAG}× ukuran sebenarnya; pergeseran ${SPEEDUP}× lebih cepat dari aslinya.</p>`,
    cam: { target: [STATIONS.wire, 0.95, 0], az: -16, el: 14, dist: 21 }, lit: 'wire', scene: 'wire', look: {},
    fig: "Elektron bergeser berlawanan arah arus",
  },
  {
    kicker: '13.1', title: "Hambatan", sub: "yang panjang dan tipis lebih menghambat",
    body: `
      <p class="lede"><b>Hambatan</b> ${tex.inline(String.raw`R = \frac{\Delta V}{I}`)}, dalam ohm (V/A), menyatakan seberapa sulit mengalirkan arus melalui sesuatu.</p>
      <div class="eq">${tex(String.raw`R = \frac{\rho L}{A} = \frac{L}{\sigma A}`)}</div>
      <p>Bahan menentukan <b>hambatan jenis</b> ${tex.inline(String.raw`\rho = \frac{1}{\sigma}`)} (tembaga ${sci(M.RHO.copper, 2)}, nikrom ${sci(M.RHO.nichrome, 2)} Ω·m); bentuk menentukan <i>L</i>/<i>A</i>. Dua kali lebih panjang: dua potong seri, <i>R</i> dua kali lipat. Diameter dua kali lipat: empat untai berdampingan, <i>R</i> seperempatnya.</p>
      <p>Kawat nikrom ${f(M.RES.dThin * 1e3, 1)} dan ${f(M.RES.dThick * 1e3, 1)} mm diameternya, masing-masing diberi 1.5 V. Pembawa muatan bergeser sama cepat pada keduanya (sama ${tex.inline(String.raw`E = \frac{\Delta V}{L}`)}); yang tebal memiliki empat kali lebih banyak.</p>
      <div class="charts">${chart({ ...R.res, xlabel: "panjang L (m)", ylabel: "R (Ω)", cursors: ['thin', 'thick'], label: "Hambatan terhadap panjang untuk dua diameter",
        series: [{ pts: curve(M.rThin, 0, 2, 4), tag: [1.15, M.rThin(1.15), 'd'] }, { pts: curve(M.rThick, 0, 2, 4), tag: [1.5, M.rThick(1.5), '2d'] }] })}</div>
      <p class="hintline">Klik untuk membagi kawat tebal menjadi empat. Panjang ${LEN_SCALE * 100} cm per meter; ketebalan diperbesar.</p>`,
    cam: { target: [STATIONS.resist - 0.5, 0.35, 0], az: -14, el: 30, dist: 15 }, lit: 'wires', scene: 'wires', look: {},
    fig: "Sama-sama 1.5 V, bentuk berbeda",
  },
  {
    kicker: '13.2', title: "Hukum Ohm", sub: "V = IR",
    body: `
      <p class="lede">Pada konduktor ohmik, arus sebanding dengan tegangan di antara ujung-ujungnya; perbandingannya adalah hambatannya.</p>
      <p>Mulai dari hukum Ohm pada logam, <i>J</i> = σ<i>E</i>, dengan ${tex.inline(String.raw`E = \frac{\Delta V}{L}`)} sepanjang kawat:</p>
      <div class="eq">${tex(String.raw`I = JA = \frac{\sigma A\,\Delta V}{L}\quad\Rightarrow\quad \Delta V = IR`)}</div>
      <p>${M.OHM.E} V pada ${M.OHM.R} Ω menghasilkan arus ${f(ohmI, 1)} A. Tiap titik digambar pada ketinggian potensialnya: baterai mengangkat muatan sebesar ${M.OHM.E} V, kabel ideal tetap datar, dan resistor berupa lereng turun. Saat mengikuti arus melewati resistor, kamu <i>kehilangan</i> potensial.</p>
      <div class="charts">${chart({ x0: 0, x1: 9, y0: 0, y1: 3, xlabel: "ΔV (V)", ylabel: "I (A)", label: "Arus terhadap tegangan untuk resistor 3 ohm: garis lurus",
        series: [{ pts: [[0, 0], [9, 3]], tag: [6.6, 2.15, "kemiringan 1/R"] }], marks: [[M.OHM.E, ohmI, `${M.OHM.E} V, ${f(ohmI, 1)} A`, 8, 14]] })}</div>
      <p class="hintline">Klik untuk melihat medan di dalam resistor. ${heightNote}</p>`,
    cam: { target: [STATIONS.ohm, 0.8, 0.1], az: -34, el: 16, dist: 14 }, lit: 'ohm', scene: 'ohm', look: { ohm: 1 },
    fig: "Naik melalui baterai, turun melalui resistor",
  },
  {
    kicker: '13.3', title: "Daya", sub: "P = IΔV",
    body: `
      <p class="lede">Setiap coulomb memperoleh Δ<i>V</i> joule di dalam baterai dan melepaskannya di resistor sebagai kalor, dan pada lampu, sebagai cahaya.</p>
      <div class="eq">${tex(String.raw`P = \frac{dU}{dt} = I\,\Delta V = I^2R = \frac{\Delta V^2}{R}`)}</div>
      <p>Dua bentuk terakhir memakai Δ<i>V</i> = <i>IR</i>: <i>I</i>²<i>R</i> bila arusnya diketahui (seri), ${tex.inline(String.raw`\frac{\Delta V^2}{R}`)} bila tegangannya diketahui (paralel). Satuan: watt, J/s.</p>
      <table class="data">
        <tr><td>${tex.inline(String.raw`I\Delta V`)}</td><td>${tex.inline(String.raw`${f(bulbI, 2)}\ \text{A} \times ${M.BULB.E}\ \text{V} = ${f(bulbP, 1)}\ \text{W}`)}</td></tr>
        <tr><td>${tex.inline(String.raw`I^2R`)}</td><td>${tex.inline(String.raw`(${f(bulbI, 2)}\ \text{A})^2 \times ${M.BULB.R}\ \Omega = ${f(bulbI ** 2 * M.BULB.R, 1)}\ \text{W}`)}</td></tr>
        <tr><td>${tex.inline(String.raw`\Delta V^2/R`)}</td><td>${tex.inline(String.raw`(${M.BULB.E}\ \text{V})^2 / ${M.BULB.R}\ \Omega = ${f(M.BULB.E ** 2 / M.BULB.R, 1)}\ \text{W}`)}</td></tr>
      </table>
      <p>Energi <i>E</i> = <i>Pt</i>: ${f(bulbP * M.BULB.run, 0)} J setiap ${M.BULB.run} s.</p>
      <div class="charts">${chart({ ...R.energy, xlabel: "waktu (s)", ylabel: "energi (J)", cursors: ['energy'], label: "Energi yang diberikan terhadap waktu: garis lurus dengan kemiringan P", series: [{ pts: [[0, 0], [M.BULB.run, bulbP * M.BULB.run]], tag: [5.2, 25, "kemiringan P = 6 W"] }] })}</div>
      <p class="hintline">Klik lampu untuk mengangkat kacanya.</p>`,
    cam: { target: [STATIONS.power, 0.25, 0.05], az: -14, el: 42, dist: 12.5 }, lit: 'bulb', scene: 'bulb', look: {},
    fig: "Enam watt kalor dan cahaya",
  },
  {
    kicker: '13.4', title: "GGL", sub: "baterai nyata",
    body: `
      <p class="lede"><b>GGL</b> ℰ adalah energi yang diberikan reaksi kimia baterai pada setiap coulomb. Bukan gaya, meskipun namanya begitu.</p>
      <p>Baterai nyata memiliki <b>hambatan dalam</b> <i>r</i>, dan arus kehilangan <i>Ir</i> di dalamnya:</p>
      <div class="eq">${tex(String.raw`\Delta V_\text{terminal} = \mathcal{E} - Ir,\quad I = \frac{\mathcal{E}}{R + r}`)}</div>
      <p>Di sini ℰ = ${M.CELL.E} V, <i>r</i> = ${M.CELL.r} Ω, dan <i>R</i> lampu divariasikan dari ${M.CELL.Rmin} sampai ${M.CELL.Rmax} Ω. Makin besar arus, makin rendah tegangan jepit, dan <i>I</i>²<i>r</i> memanaskan baterai. Lampu memperoleh ${tex.inline(String.raw`\frac{\mathcal{E}^2 R}{(R + r)^2}`)}; ${tex.inline(String.raw`\frac{dP}{dR} = 0`)} pada <i>R</i> = <i>r</i>, saat lampu paling terang: ${tex.inline(String.raw`\frac{\mathcal{E}^2}{4r} = ${f(M.CELL.E ** 2 / (4 * M.CELL.r), 0)}\ \text{W}`)}.</p>
      <div class="charts">${chart({ ...R.pload, xlabel: "beban R (Ω)", ylabel: "daya pada lampu (W)", cursors: ['pload'], vlines: [[M.CELL.r, 'r']], label: "Daya beban terhadap hambatan beban, puncaknya pada R = r",
        series: [{ pts: curve(M.loadP, 0, 8) }] })}</div>
      <p class="hintline">Klik baterai untuk membukanya. ${heightNote}</p>`,
    cam: { target: [STATIONS.cell, 0.2, 0.05], az: -14, el: 42, dist: 14 }, lit: 'cell', scene: 'cell', look: {},
    fig: "GGL 12 V, hambatan dalam 2 Ω",
  },
  {
    kicker: '13.5', title: "Seri dan paralel", sub: "satu jalur, atau berdampingan",
    body: `
      <p class="lede">Pada rangkaian <b>seri</b>, arus hanya punya satu jalur, sehingga sama besar di setiap resistor dan tegangannya dijumlahkan. Pada rangkaian <b>paralel</b>, setiap cabang menghubungkan dua titik yang sama, sehingga tegangannya sama dan arusnya dijumlahkan.</p>
      <div class="eq">${tex(String.raw`R_s = R_1 + R_2,\quad \frac{1}{R_p} = \frac{1}{R_1} + \frac{1}{R_2} + \cdots`)}</div>
      <table class="data cols">
        <tr><th>seri, 9 V</th><th>paralel, 9 V</th></tr>
        <tr><td>${tex.inline(String.raw`R_\text{eq} = 2 + 4 = 6\ \Omega`)}</td><td>${tex.inline(String.raw`R_\text{eq} = ${f(M.parallelR([2, 4, 6]), 3)}\ \Omega`)}</td></tr>
        <tr><td>${tex.inline(String.raw`I = 9/6 = 1.5\ \text{A}`)}</td><td>${tex.inline(String.raw`I_1 = 9/2 = 4.5\ \text{A}`)}</td></tr>
        <tr><td>${tex.inline(String.raw`\Delta V_1 = 1.5 \times 2 = 3\ \text{V}`)}</td><td>${tex.inline(String.raw`I_2 = 9/4 = 2.25\ \text{A}`)}</td></tr>
        <tr><td>${tex.inline(String.raw`\Delta V_2 = 1.5 \times 4 = 6\ \text{V}`)}</td><td>${tex.inline(String.raw`I_3 = 9/6 = 1.5\ \text{A}`)}</td></tr>
        <tr><td>${tex.inline(String.raw`3 + 6 = 9\ \text{V}`)} ✓</td><td>${tex.inline(String.raw`I = 8.25\ \text{A}`)} ✓</td></tr>
      </table>
      <p>Lebih banyak resistor seri menaikkan <i>R</i><sub>eq</sub>; lebih banyak resistor paralel menurunkannya, hingga di bawah cabang terkecil. Pada rangkaian paralel, titik-titik bergerak lebih cepat di sepanjang rel, tempat arus cabang berkumpul.</p>
      <p class="hintline">Klik salah satu rangkaian untuk menaikkannya. Kecepatan titik ∝ arus (${f(K_DOT.parallel / K_DOT.series, 1)}× lebih cepat per ampere pada rangkaian paralel).</p>`,
    cam: { target: [STATIONS.sp + 0.07, 0.1, 0.1], az: -5, el: 50, dist: 20.5 }, lit: null, scene: 'sp', look: {},
    fig: "2 Ω dan 4 Ω; 2, 4 dan 6 Ω",
  },
  {
    kicker: '13.6', title: "Kombinasi", sub: "sederhanakan, lalu hitung mundur",
    body: `
      <p class="lede">Rangkaian gabungan seri dan paralel dapat disederhanakan, langkah demi langkah, menjadi satu resistor ekuivalen. Lalu hitung mundur untuk tiap tegangan dan arus.</p>
      <ol class="rules">
        <li>R<sub>2</sub>, R<sub>4</sub>, R<sub>5</sub> dialiri arus yang sama: seri, 4 + 2 + 2 = ${M.COMBO.R245} Ω.</li>
        <li>R<sub>3</sub> dan ${M.COMBO.R245} Ω itu menghubungkan dua titik yang sama: paralel, ${tex.inline(String.raw`\frac{1}{\frac12 + \frac18} = ${f(M.COMBO.R2345, 1)}\ \Omega`)}.</li>
        <li>R<sub>1</sub> seri dengannya: <i>R</i><sub>eq</sub> = 2 + ${f(M.COMBO.R2345, 1)} = ${f(M.COMBO.Req, 1)} Ω, sehingga <i>I</i> = 9/${f(M.COMBO.Req, 1)} = ${f(9 / M.COMBO.Req, 1)} A.</li>
      </ol>
      <table class="data">
        <tr><th>dihitung mundur</th><th>Δ<i>V</i></th><th><i>I</i></th></tr>
        <tr><td>R<sub>1</sub></td><td>${tex.inline(String.raw`2.5 \times 2 = 5\ \text{V}`)}</td><td>2.5 A</td></tr>
        <tr><td>R<sub>3</sub> (bagian paralel)</td><td>${tex.inline(String.raw`9 - 5 = 4\ \text{V}`)}</td><td>${tex.inline(String.raw`4/2 = 2.0\ \text{A}`)}</td></tr>
        <tr><td>R<sub>2</sub>, R<sub>4</sub>, R<sub>5</sub></td><td>2, 1, 1 V</td><td>${tex.inline(String.raw`4/8 = 0.5\ \text{A}`)}</td></tr>
      </table>
      <p>Setiap tahap mengalirkan arus yang sama, 2.5 A: itulah arti “ekuivalen”. (Pengorganisasi menulis R<sub>245</sub> = 10 Ω dan 3.667 Ω; sesuai label, 4 + 2 + 2 = 8 Ω.)</p>
      <p class="hintline">Klik rangkaian lengkap (1) untuk mengangkatnya.</p>`,
    cam: { target: [STATIONS.combo, 0.1, 0.15], az: -4, el: 56, dist: 27 }, lit: 'combo', scene: 'combo', look: {},
    fig: "Lima resistor menjadi satu",
  },
  {
    kicker: '13.7', title: "Aturan Kirchhoff", sub: "muatan dan energi kekal",
    body: `
      <p class="lede">Dua baterai pada cabang berbeda tidak dapat disederhanakan menjadi satu resistor. Dua aturan Kirchhoff selalu berlaku.</p>
      <ul class="rules"><li><b>Aturan titik cabang</b> (muatan kekal): masuk = keluar. Di A, <i>I</i><sub>1</sub> = <i>I</i><sub>2</sub> + <i>I</i><sub>3</sub>.</li>
        <li><b>Aturan loop</b> (energi kekal): ${tex.inline(String.raw`\sum \Delta V = 0`)} mengelilingi setiap loop. Searah arus melewati resistor, −<i>IR</i>; melewati baterai dari − ke +, +ℰ.</li></ul>
      <div class="eq">${tex(String.raw`\text{1:}\quad -10I_1 - 5I_2 - 10I_1 + 12 = 0`)}</div>
      <div class="eq">${tex(String.raw`\text{2:}\quad -20I_3 + 6 - 20I_3 + 5I_2 = 0`)}</div>
      <p>Jadi <i>I</i><sub>1</sub> = ${f(kI('R1'), 2)} A, <i>I</i><sub>2</sub> = ${f(kI('R5'), 2)} A, <i>I</i><sub>3</sub> = ${f(kI('R3'), 2)} A, sesuai jawaban pengorganisasi. Ini memerlukan ujung + baterai 6 V di bawah, seperti digambar di sini. Lembar soalnya menggambar + di atas: maka loop 2 memiliki −6 dan <i>I</i><sub>3</sub> = ${f(kd.I[2], 3)} A, dengan arah arus berlawanan.</p>
      <p class="hintline">Klik untuk mengangkatnya dan telusuri tiap loop. ${heightNote}</p>`,
    cam: { target: [STATIONS.kirch, 0.3, 0.1], az: -8, el: 46, dist: 16 }, lit: 'kirch', scene: 'kirch', look: {},
    fig: "I₁ = I₂ + I₃; ΣΔV = 0 mengelilingi setiap loop",
  },
  {
    kicker: '13.8', title: "Rangkaian RC", sub: "pengisian dan pengosongan",
    body: `
      <p class="lede">Pada <b>a</b>, baterai mengisi kapasitor melalui <i>R</i>; pada <b>b</b>, kapasitor mendorong arus kembali melalui <i>R</i> sampai kosong.</p>
      <div class="eq">${tex(String.raw`\mathcal{E} - IR - \frac{q}{C} = 0,\quad I = \frac{dq}{dt}`)}</div><div class="eq">${tex(String.raw`q = \mathcal{E}C\left(1 - e^{-t/RC}\right)`)}</div>
      <p>(Terpisah: ${tex.inline(String.raw`\int \frac{dq}{\mathcal{E}C - q} = \int \frac{dt}{RC}`)}.) ${tex.inline(String.raw`I = \frac{\mathcal{E}}{R}e^{-t/RC}`)}. τ = <i>RC</i> = ${f(RC.tau, 1)} s: setelah satu τ, <i>q</i> sebesar 63.2% dari ℰ<i>C</i> = ${f(RC.Qmax * 1e3, 1)} mC dan <i>I</i> sebesar 36.8% dari ℰ/<i>R</i> = ${f(RC.Imax * 1e3, 1)} mA. Saat pengosongan, <i>q</i> = <i>Q</i><sub>maks</sub>e<sup>−<i>t</i>/<i>RC</i></sup>.</p>
      <p>Saat kosong, kapasitor bertindak seperti kawat; saat penuh, seperti rangkaian terputus. Dari <i>Q</i>ℰ = ${f(RC.Qmax * RC.E * 1e3, 1)} mJ milik baterai, setengahnya tersimpan, setengahnya menjadi kalor.</p>
      <div class="charts">${chart({ ...R.rc, xlabel: "waktu (s)", ylabel: "% dari maks", cursors: ['rcq', 'rci'], vlines: [[RC.tau, 'τ'], [RC.Tch, 'b'], [RC.Tch + RC.tau, 'τ']],
        label: "Muatan dan arus terhadap waktu saat pengisian dan pengosongan",
        series: [{ cls: 'zero', pts: [[0, 0], [RC.cycle, 0]] }, { pts: curve(t => 100 * M.rc(t).Q / RC.Qmax, 0, RC.cycle - 1e-6, 400), tag: [3.5, 92, 'q'] },
          { cls: 'curve total', pts: curve(t => 100 * M.rc(t).I / RC.Imax, 0, RC.cycle - 1e-6, 400), tag: [3.4, 14, 'I'] }],
        marks: [[RC.tau, 63.2, '63.2%'], [RC.tau, 36.8, '36.8%', 6, -6]] })}</div>
      <p class="hintline">Klik untuk mengangkatnya: Δ<i>V</i><sub>R</sub> mengecil saat Δ<i>V</i><sub>C</sub> membesar.</p>`,
    cam: { target: [STATIONS.rc, 0.25, 0.1], az: -10, el: 44, dist: 15 }, lit: 'rc', scene: 'rc', look: {},
    fig: "20 kΩ, 100 µF: τ = 2.0 s",
  },
];

// ---------- click a scene: what it breaks into ----------
const vC = n => n.toFixed(2);
export const PLATES = {
  wire: { text: `Balok biru adalah bagian kawat antara <i>A</i> dan jarak Δ<i>x</i> = <i>v</i><sub>d</sub>Δ<i>t</i> di hulu. Setiap elektron di dalamnya melewati <i>A</i> dalam Δ<i>t</i>, sehingga muatan yang melewati <i>A</i> adalah <i>nqA</i>Δ<i>x</i> dan arusnya <i>nqAv</i><sub>d</sub>.`,
    facts: () => { const dx = 1.5 / MAG, dt = dx / CU.vd, Q = CU.n * M.E_CH * CU.A * dx; return [["panjang keping Δx", `${f(dx * 1e3, 2)} mm (digambar 1.5 satuan)`], ["waktu melintas Δt = Δx/v_d", `${f(dt, 1)} s`], ["muatan di dalamnya nqAΔx", `${f(Q, 1)} C`], ["I = Q/Δt", `${f(Q / dt, 2)} A`], ["waktu antar tumbukan", `${f(CU.tauC * 1e15, 0)} fs`]]; } },
  wires: { text: `Kawat tebal terurai menjadi empat untai tipis, masing-masing seperti kawat tipis. Empat jalur yang sama, berdampingan, mengalirkan arus empat kali lebih besar pada tegangan yang sama: hambatannya seperempat.`,
    facts: s => { const L = M.resLength(s.clock); return [["panjang L", `${f(L)} m`], ["tipis: R = ρL/A", `${f(M.rThin(L))} Ω, I ${f(1.5 / M.rThin(L))} A`], ["tebal: R/4", `${f(M.rThick(L))} Ω, I ${f(1.5 / M.rThick(L))} A`], ["ρ (nikrom)", `${sci(M.RES.rho, 2)} Ω·m`]]; } },
  ohm: { text: `Panah biru: medan di dalam resistor, mengarah menuruni lereng. Pada kabel ideal tidak ada lereng, sehingga tidak perlu ada medan: hambatan nol, tegangan nol. Seluruh ${M.OHM.E} V terpakai di resistor.`,
    facts: () => [["kenaikan tegangan baterai", `+${M.OHM.E} V`], ['wires', "0 V"], ["penurunan tegangan resistor IR", `−${f(ohmI * M.OHM.R, 1)} V`], ['current', `${f(ohmI, 1)} A`], ["mengelilingi loop", "0 V"]] },
  bulb: { text: `Di bawah kaca ada gulungan kawat tungsten tipis: resistor yang cukup panas hingga berpijar. Lampu ini tidak lain adalah ${M.BULB.R} Ω dalam rangkaian.`,
    facts: s => { const t = s.clock % M.BULB.run; return [["P = IΔV", `${f(bulbP, 1)} W`], ["P = I²R", `${f(bulbI ** 2 * M.BULB.R, 1)} W`], ["P = ΔV²/R", `${f(M.BULB.E ** 2 / M.BULB.R, 1)} W`], ["energi sejauh ini E = Pt", `${f(bulbP * t, 1)} J`]]; } },
  cell: { text: `Di dalam: GGL ideal ${M.CELL.E} V dan resistor ${M.CELL.r} Ω yang dipasang seri. Saat diangkat, baterai mengangkat muatan sebesar ${M.CELL.E} V dan resistor dalam mengambil kembali <i>Ir</i> sebelum terminal.`,
    facts: s => { const R = M.cellLoad(s.clock), I = M.cellI(R); return [["beban R", `${f(R)} Ω`], ["arus I = ℰ/(R + r)", `${f(I)} A`], ["hilang di dalam Ir", `${f(I * M.CELL.r)} V`], ["tegangan jepit ΔV = ℰ − Ir", `${f(M.terminalV(I))} V`], ["daya lampu", `${f(M.loadP(R))} W`], ["terbuang di dalam I²r", `${f(I * I * M.CELL.r)} W`]]; } },
  series: { text: `Saat diangkat, baterai mengangkat 9 V dan arus menuruni dua lereng secara berurutan: turun 3 V pada 2 Ω, lalu 6 V pada 4 Ω. Resistor lebih besar mendapat bagian tegangan lebih besar.`,
    facts: () => [['R_eq', "6 Ω"], ["I (di mana-mana)", "1.5 A"], ['ΔV₁', "3.0 V"], ['ΔV₂', "6.0 V"], ['sum', "9.0 V"]] },
  parallel: { text: `Saat diangkat, rel kiri berada pada 9 V dan rel kanan pada 0 V, sehingga setiap cabang mengalami penurunan penuh 9 V. Tiap cabang mengalirkan arusnya sendiri, ΔV/R; rel membawa jumlahnya.`,
    facts: () => [["ΔV pada tiap cabang", "9.0 V"], ["I₁ (2 Ω)", "4.50 A"], ["I₂ (4 Ω)", "2.25 A"], ["I₃ (6 Ω)", "1.50 A"], ['battery', "8.25 A"], ['R_eq', `${f(M.parallelR([2, 4, 6]), 3)} Ω`]] },
  combo: { text: `Saat diangkat: turun 5 V di R<sub>1</sub>, lalu sisa 4 V melalui dua jalur sekaligus: sekaligus turun di R<sub>3</sub>, atau tiga langkah 2, 1, dan 1 V turun di R<sub>2</sub>, R<sub>4</sub>, R<sub>5</sub>.`,
    facts: () => [['R_eq', `${f(M.COMBO.Req, 1)} Ω`], ["arus baterai", "2.5 A"], ["pada R₁", "5.0 V"], ["pada R₃", "4.0 V, 2.0 A"], ["R₂, R₄, R₅", "2.0, 1.0, 1.0 V pada 0.5 A"]] },
  kirch: { text: `Saat diangkat, tiap titik berada pada potensialnya. Bola biru menyusuri loop 1, lalu loop 2, menjumlahkan setiap kenaikan dan penurunan. Bola selalu kembali ke titik awalnya: ΣΔV = 0.`,
    facts: s => [["V di A", `${f(kr.V.a)} V`], ["V di B", `${f(kr.V.b)} V`], ["I₁ = I₂ + I₃", `${f(kI('R1'), 3)} = ${f(kI('R5'), 3)} + ${f(kI('R3'), 3)} A`], ["menelusuri loop", `${s.walk.loop}`], ["ΣΔV sejauh ini", `${f(s.walk.sum)} V`]] },
  rc: { text: `Saat diangkat: baterai mengangkat 12 V; lereng resistor adalah <i>IR</i>, tangga kapasitor adalah <i>q</i>/<i>C</i>. Saat pengisian, bagian resistor mengecil sementara bagian kapasitor membesar; jumlahnya selalu 12 V. Saat pengosongan, baterai terputus dan tangga kapasitor mendorong arus kembali.`,
    facts: s => { const r = s.rc; return [['switch', r.charging ? "a: mengisi" : "b: mengosongkan"], ["t sejak saklar dipindah", `${f(r.s, 1)} s = ${f(r.s / RC.tau, 2)} τ`], ['q', `${vC(r.Q * 1e3)} mC (${f(100 * r.Q / RC.Qmax, 1)}%)`], ['I', `${f(r.I * 1e3, 3)} mA`], ['ΔV_R', `${f(Math.abs(r.VR))} V`], ['ΔV_C', `${f(r.Vc)} V`], ["energi tersimpan q²/2C", `${f(r.Q ** 2 / (2 * RC.C) * 1e3)} mJ`]]; } },
};
