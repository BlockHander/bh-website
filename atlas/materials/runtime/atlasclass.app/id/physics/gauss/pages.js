// Chapter 10, page by page (after the AP Physics C E&M organizer, Unit 2). Text and an E(r) chart on
// the left page; on the right, the camera, the lit scene and what is shown. Numbers from model.js.
import * as M from './model.js';
import { tex } from '../engine/tex.js';
import { STATIONS, SC, Y0 } from './world.js';

const f = (x, n = 2) => (x < -1e-12 ? '−' : '') + Math.abs(x).toFixed(n);
const nC = q => f(q * 1e9, 2);
const arrowNote = s => `Panah: ${f(s, 1)} kotak${s === 1 ? '' : 's'} per kN/C. Satu kotak kisi adalah 10 cm.`;

// ---------- small SVG charts for the left page ----------
const W = 420, H = 170, P = { l: 44, r: 14, t: 16, b: 30 };
export const CH = { sx: (x, x0, x1) => P.l + (x - x0) / (x1 - x0) * (W - P.l - P.r), sy: (y, y0, y1) => P.t + (1 - (y - y0) / (y1 - y0)) * (H - P.t - P.b) };
function chart({ x0, x1, y0, y1, series, xlabel, ylabel, marks = [], vlines = [], zero = false, cursor, cursors = [], label }) {
  const sx = x => CH.sx(x, x0, x1), sy = y => CH.sy(y, y0, y1);
  const paths = series.map(s => `<path class="${s.cls || 'curve'}" d="${s.pts.map(([x, y], i) => `${i ? 'L' : 'M'}${sx(x).toFixed(1)},${sy(Math.min(Math.max(y, y0), y1)).toFixed(1)}`).join('')}"/>` + (s.tag ? `<text class="lab" x="${sx(s.tag[0]) + 4}" y="${sy(s.tag[1]) - 6}">${s.tag[2]}</text>` : '')).join('');
  const vl = vlines.map(([x, t]) => `<line class="grid" x1="${sx(x)}" x2="${sx(x)}" y1="${P.t}" y2="${H - P.b}"/><text class="ax" x="${sx(x)}" y="${H - 9}" text-anchor="middle">${t}</text>`).join('');
  const mk = marks.map(([x, y, t]) => `<circle class="mark" cx="${sx(x)}" cy="${sy(y)}" r="3.5"/><text class="ax" x="${sx(x) + 6}" y="${sy(y) + 14}">${t}</text>`).join('');
  const z = zero ? `<line class="zero" x1="${P.l}" x2="${W - P.r}" y1="${sy(0)}" y2="${sy(0)}"/>` : '';
  const cs = [cursor, ...cursors].filter(Boolean).map(c => `<circle class="cursor" r="4.5" cx="-20" cy="-20" data-cursor="${c}"/>`).join('');
  return `<svg class="chart" viewBox="0 0 ${W} ${H}" role="img" aria-label="${label}">
    <rect class="frame" x="${P.l}" y="${P.t}" width="${W - P.l - P.r}" height="${H - P.t - P.b}"/>${z}${vl}${paths}${mk}
    <text class="ax" x="${P.l - 6}" y="${sy(y1) + 4}" text-anchor="end">${y1}</text><text class="ax" x="${P.l - 6}" y="${sy(y0) + 4}" text-anchor="end">${y0}</text>
    <text class="ax" x="${P.l}" y="${H - 9}">${x0}</text><text class="ax" x="${W - P.r}" y="${H - 9}" text-anchor="end">${x1}</text>
    <text class="lab" x="${P.l + 6}" y="${P.t + 13}">${ylabel}</text><text class="ax" x="${(P.l + W - P.r) / 2 + 40}" y="${H - 9}" text-anchor="middle">${xlabel}</text>
    ${cs}
  </svg>`;
}
const curve = (fn, a, b, n = 80) => Array.from({ length: n + 1 }, (_, i) => { const x = a + (b - a) * i / n; return [x, fn(x)]; });
// chart ranges, shared with main.js for the live cursors
export const R = {
  flux: { x0: 0, x1: 180, y0: -80, y1: 80 },
  point: { x0: 0, x1: 26, y0: 0, y1: 2 },
  line: { x0: 0, x1: 22, y0: 0, y1: 0.8 },
  sheet: { x0: -15, x1: 15, y0: -0.5, y1: 0.5 },
  sphere: { x0: 0, x1: 26, y0: 0, y1: 2 },
  rod: { x0: 0, x1: 17, y0: 0, y1: 0.8 },
  cage: { x0: -40, x1: 40, y0: 0, y1: 3.2 },
};
const kE = fn => r => fn(r / 100) / 1000;     // r in cm → E in kN/C
const sphereChart = (fn, cursor, extra = []) => chart({ ...R.sphere, xlabel: "r (cm)", ylabel: "E (kN/C)", cursor, label: "Kuat medan terhadap jarak dari pusat",
  vlines: [[10, 'R']], series: [...extra, { pts: curve(kE(fn), 0.001, 26, 120) }] });

export const PAGES = [
  {
    kicker: "Bab 10", title: "Fluks listrik", sub: "seberapa banyak medan yang menembus",
    body: `
      <p class="lede"><b>Fluks</b> Φ suatu medan melalui sebuah permukaan mengukur seberapa banyak medan yang menembus permukaan itu. Hitunglah garis medan yang menembus permukaan.</p>
      <div class="eq">${tex(String.raw`\Phi = \vec{E}\cdot\vec{A} = EA\cos\theta`)}</div>
      <p>Vektor luas <b>A</b> tegak lurus permukaan, dengan panjang sama dengan luasnya; θ adalah sudut antara <b>E</b> dan <b>A</b>. Medan lebih besar, luas lebih besar, atau lebih menghadap tegak lurus: fluks lebih besar. Satuan: N·m²/C.</p>
      <p>Persegi ${f(M.FLUX.side * 100, 0)} cm ini berputar dalam medan seragam ${f(M.FLUX.E / 1000, 1)} kN/C. Menghadap tegak lurus, Φ = ${f(M.FLUX.max, 0)} N·m²/C; sejajar sisi, 0; diputar melewati 90°, negatif. Melalui permukaan <i>tertutup</i> mana pun, fluks medan seragam adalah 0.</p>
      <div class="charts">${chart({ ...R.flux, zero: true, xlabel: "θ (°)", ylabel: "Φ (N·m²/C)", cursor: 'flux', label: "Fluks terhadap sudut", series: [{ pts: curve(M.flux, 0, 180) }] })}</div>
      <p class="hintline">Klik persegi untuk menguraikan <b>E</b>. ${arrowNote(SC.flux)}</p>`,
    cam: { target: [STATIONS.flux + 0.3, Y0 - 0.2, 0], az: -16, el: 26, dist: 17 }, lit: 'flux', scene: 'flux', look: {},
    fig: "Sebuah persegi berputar dalam medan seragam",
  },
  {
    kicker: '10.1', title: "Hukum Gauss", sub: "fluks keluar = muatan di dalam",
    body: `
      <p class="lede">Melalui permukaan <b>tertutup</b> mana pun, total fluks keluar sama dengan muatan yang dilingkupi dibagi ε<sub>0</sub>.</p>
      <div class="eq">${tex(String.raw`\oint \vec{E}\cdot d\vec{A} = \frac{q_\text{enc}}{\varepsilon_0}`)}</div>
      <p>d<b>A</b> mengarah ke luar. Bola mengembang dan mengempis, tetapi Φ tetap ${f(M.POINT.flux, 0)} N·m²/C: <i>E</i> berkurang sebagai ${tex.inline(String.raw`1/r^2`)}, sedangkan luas 4π<i>r</i>² bertambah sebagai <i>r</i>². Pada bola, <b>E</b> ∥ d<b>A</b> dan <i>E</i> konstan, sehingga</p>
      <div class="eq">${tex(String.raw`E \cdot 4\pi r^2 = \frac{q}{\varepsilon_0} \quad\Rightarrow\quad E = \frac{kq}{r^2}`)}</div>
      <p>yaitu hukum Coulomb. Kotak tidak berisi muatan: setiap garis yang masuk akan keluar lagi, sehingga fluksnya nol.</p>
      <div class="charts">${chart({ ...R.point, xlabel: "r (cm)", ylabel: "E (kN/C)", cursor: 'point', label: "Medan muatan titik terhadap jarak", series: [{ pts: curve(kE(M.pointE), 6.5, 26) }] })}</div>
      <p class="hintline">Klik bola untuk melihat d<b>A</b>, klik kotak untuk melihat tiap sisinya. ${arrowNote(SC.point)}</p>`,
    cam: { target: [STATIONS.gauss + 1.2, Y0, 0], az: -10, el: 14, dist: 29 }, lit: 'gauss', scene: 'gauss', look: {},
    fig: `q = ${nC(M.POINT.q)} nC, dua permukaan tertutup`,
  },
  {
    kicker: '10.2', title: "Sebuah garis muatan", sub: "sebuah silinder di sekelilingnya",
    body: `
      <p class="lede">Garis tak hingga dengan muatan λ per meter. Karena simetri, <b>E</b> mengarah lurus keluar dari garis, jadi selubungi dengan silinder sesumbu berjari-jari <i>r</i> dan panjang <i>L</i>.</p>
      <p>Bagi permukaan menjadi dua tutup dan satu sisi selimut. Pada tutup, <b>E</b> ⊥ d<b>A</b>: tidak ada fluks. Pada sisi selimut, <b>E</b> ∥ d<b>A</b> dan <i>E</i> konstan:</p>
      <div class="eq">${tex(String.raw`E \cdot 2\pi rL = \frac{\lambda L}{\varepsilon_0} \quad\Rightarrow\quad E = \frac{2k\lambda}{r}`)}</div>
      <p><i>L</i> saling meniadakan, dan medan berkurang sebagai ${tex.inline(String.raw`1/r`)}, lebih lambat daripada muatan titik. Di sini λ = ${nC(M.LINE.lam)} nC/m, sehingga <i>E</i> = ${f(M.lineE(0.1), 0)} N/C pada jarak 10 cm.</p>
      <div class="charts">${chart({ ...R.line, xlabel: "r (cm)", ylabel: "E (kN/C)", cursor: 'line', label: "Medan muatan garis terhadap jarak", series: [{ pts: curve(kE(M.lineE), 4.5, 22) }] })}</div>
      <p class="hintline">Klik silinder untuk melepas tutupnya. ${arrowNote(SC.line)}</p>`,
    cam: { target: [STATIONS.line, Y0, 0], az: -32, el: 18, dist: 23 }, lit: 'line', scene: 'line', look: {},
    fig: "Tutup dan selimut",
  },
  {
    kicker: '10.3', title: "Lembaran dan pelat", sub: "kotak pil yang menembus permukaan",
    body: `
      <p class="lede">Sebuah kotak pil mengangkangi setiap permukaan. Sisinya sejajar <b>E</b>, jadi hanya tutupnya yang membawa fluks, dan muatan yang dilingkupi adalah σ<i>A</i>.</p>
      <table class="data">
        <tr><th></th><th>lembaran nonkonduktor</th><th>pelat logam</th></tr>
        <tr><td>fluks keluar dari</td><td>kedua tutup: ${tex.inline(String.raw`2EA`)}</td><td>satu tutup: ${tex.inline(String.raw`EA`)}</td></tr>
        <tr><td>jadi <i>E</i> =</td><td>${tex.inline(String.raw`\sigma/2\varepsilon_0`)} = ${f(M.SHEET.E, 0)} N/C</td><td>${tex.inline(String.raw`\sigma/\varepsilon_0`)} = ${f(M.PLATE.E, 0)} N/C</td></tr>
      </table>
      <p>Di dalam logam <i>E</i> = 0, sehingga tutup bagian dalam pelat tidak membawa fluks. Di sini σ = ${nC(M.SHEET.sigma)} nC/m² adalah muatan per luas pada lembaran dan pada <i>setiap muka</i> pelat. Kedua medan tidak bergantung pada jarak: medannya seragam.</p>
      <div class="charts">${chart({ ...R.sheet, zero: true, xlabel: "tinggi di atas bagian tengah (cm)", ylabel: "E (kN/C, ke atas)", label: "Medan terhadap ketinggian untuk lembaran dan pelat",
        series: [{ cls: 'trend', pts: [[-15, -M.SHEET.E / 1000], [0, -M.SHEET.E / 1000], [0, M.SHEET.E / 1000], [15, M.SHEET.E / 1000]], tag: [-14, -M.SHEET.E / 1000 + 0.1, 'sheet'] },
          { pts: [[-15, -M.PLATE.E / 1000], [-3, -M.PLATE.E / 1000], [-3, 0], [3, 0], [3, M.PLATE.E / 1000], [15, M.PLATE.E / 1000]], tag: [5, M.PLATE.E / 1000 - 0.16, 'plate'] }] })}</div>
      <p class="hintline">Klik salah satunya untuk membuka kotak pilnya. ${arrowNote(SC.sheet)}</p>`,
    cam: { target: [(STATIONS.sheet + STATIONS.plate) / 2, Y0, 0], az: -10, el: 24, dist: 30 }, lit: 'sheet', scene: 'sheet', look: {},
    fig: "Sebuah lembaran dan sebuah pelat logam",
  },
  {
    kicker: '10.4', title: "Sebuah bola logam", sub: "di dalam dan di luar",
    body: `
      <p class="lede">Pada konduktor, muatan menyebar ke <b>permukaan</b>. Bola Gauss di dalam logam tidak melingkupi muatan itu sama sekali.</p>
      <table class="data">
        <tr><td>${tex.inline(String.raw`r < R`)}</td><td>${tex.inline(String.raw`q_\text{enc} = 0`)}</td><td>${tex.inline(String.raw`E = 0`)}</td></tr>
        <tr><td>${tex.inline(String.raw`r > R`)}</td><td>${tex.inline(String.raw`q_\text{enc} = Q`)}</td><td>${tex.inline(String.raw`E \cdot 4\pi r^2 = Q/\varepsilon_0`)} → ${tex.inline(String.raw`E = kQ/r^2`)}</td></tr>
      </table>
      <p>Di luar, bola bertindak seperti muatan titik di pusatnya. Medan melonjak dari 0 menjadi ${tex.inline(String.raw`kQ/R^2`)} = ${f(M.cSphere.E(M.SPH.R), 0)} N/C di permukaan. Di sini <i>Q</i> = ${nC(M.SPH.Q)} nC dan <i>R</i> = ${f(M.SPH.R * 100, 0)} cm. Irisan baji dipotong agar kamu bisa melihat bagian dalamnya.</p>
      <div class="charts">${sphereChart(M.cSphere.E, 'csphere')}</div>
      <p class="hintline">Klik bola untuk melihat apa yang dilingkupi bola Gauss. ${arrowNote(SC.sphere)}</p>`,
    cam: { target: [STATIONS.csphere, Y0, 0], az: -24, el: 16, dist: 16 }, lit: 'csphere', scene: 'csphere', look: {},
    fig: "Muatan hanya di permukaan",
  },
  {
    kicker: '10.5', title: "Bola isolator", sub: "muatan tersebar di seluruh bagian",
    body: `
      <p class="lede">Pada isolator, muatan tetap di tempatnya: di sini tersebar merata di seluruh volume, ${tex.inline(String.raw`\rho = Q/(\tfrac43 \pi R^3)`)} = ${f(M.SPH.rho * 1e6, 3)} μC/m³.</p>
      <p>Di dalam, <i>q</i><sub>enc</sub> = ρ⁴⁄₃π<i>r</i>³: pakai <i>r</i> kecil di dalam, <i>R</i> besar di luar.</p>
      <table class="data eqs">
        <tr><td>${tex.inline(String.raw`E \cdot 4\pi r^2 = \rho\tfrac43 \pi r^3/\varepsilon_0`)}</td><td>${tex.inline(String.raw`E = \rho r/3\varepsilon_0`)}, di dalam</td></tr>
        <tr><td>${tex.inline(String.raw`E \cdot 4\pi r^2 = \rho\tfrac43 \pi R^3/\varepsilon_0`)}</td><td>${tex.inline(String.raw`E = kQ/r^2`)}, di luar</td></tr>
      </table>
      <p><i>E</i> naik secara linear hingga puncak di permukaan, lalu berkurang sebagai ${tex.inline(String.raw`1/r^2`)}. Di luar, nilainya sama dengan bola logam (<i>Q</i>, <i>R</i> sama). Jika berongga, <i>E</i> = 0 di dalam rongga.</p>
      <div class="charts">${sphereChart(M.iSphere.E, 'isphere')}</div>
      <p class="hintline">Klik bola untuk melihat muatan yang dilingkupi. ${arrowNote(SC.sphere)}</p>`,
    cam: { target: [STATIONS.isphere, Y0, 0], az: -24, el: 16, dist: 16 }, lit: 'isphere', scene: 'isphere', look: {},
    fig: "E ∝ r di dalam, 1/r² di luar",
  },
  {
    kicker: '10.6', title: "Batang bermuatan", sub: "logam dan isolator",
    body: `
      <p class="lede">Dua batang panjang berjari-jari <i>R</i> = ${f(M.ROD.R * 100, 0)} cm, masing-masing dengan λ = ${nC(M.ROD.lam)} nC per meter. Masing-masing diselubungi silinder sesumbu; tutupnya tidak membawa fluks.</p>
      <table class="data">
        <tr><th></th><th>logam (σ di permukaan)</th><th>isolator (ρ di dalam)</th></tr>
        <tr><td>${tex.inline(String.raw`r < R`)}</td><td>${tex.inline(String.raw`E = 0`)}</td><td>${tex.inline(String.raw`E = \rho r/2\varepsilon_0`)}</td></tr>
        <tr><td>${tex.inline(String.raw`r > R`)}</td><td>${tex.inline(String.raw`E = \sigma R/\varepsilon_0r`)}</td><td>${tex.inline(String.raw`E = \rho R^2/2\varepsilon_0r`)}</td></tr>
      </table>
      <p>Di dalam isolator, <i>q</i><sub>enc</sub> = ρπ<i>r</i>²<i>L</i> dan ${tex.inline(String.raw`E \cdot 2\pi rL = q_\text{enc}/\varepsilon_0`)}. Di luar, keduanya hanyalah ${tex.inline(String.raw`2k\lambda/r`)}, yaitu garis bermuatan lagi. Batang atau bola isolator berongga memiliki <i>E</i> = 0 di dalam rongganya.</p>
      <div class="charts">${chart({ ...R.rod, xlabel: "r (cm)", ylabel: "E (kN/C)", cursors: ['crod', 'irod'], label: "Medan batang terhadap jarak", vlines: [[5, 'R']],
        series: [{ cls: 'trend', pts: curve(kE(M.cRod.E), 0.001, 17, 120), tag: [1.2, 0.07, 'metal'] }, { pts: curve(kE(M.iRod.E), 0.001, 17, 120), tag: [1.6, 0.36, 'insulator'] }] })}</div>
      <p class="hintline">Klik sebuah batang untuk melihat apa yang dilingkupi silindernya. ${arrowNote(SC.rod)}</p>`,
    cam: { target: [(STATIONS.crod + STATIONS.irod) / 2, Y0 + 0.3, 0], az: -12, el: 14, dist: 19 }, lit: 'irod', scene: 'rods', look: {},
    fig: "Logam di kiri, isolator di kanan",
  },
  {
    kicker: '10.7', title: "Muatan tidak merata", sub: "ρ(r) = br",
    body: `      <p class="lede">Ketika ρ berubah terhadap <i>r</i>, jumlahkan kulit-kulit tipis, masing-masing bermuatan ρ(<i>r</i>) · 4π<i>r</i>² d<i>r</i>.</p>
      <div class="eq">${tex(String.raw`q_\text{enc} = \int_0^r br' \cdot 4\pi r'^2\,dr' = \pi b r^4`)}</div>
      <p>Di dalam, ${tex.inline(String.raw`E \cdot 4\pi r^2 = \pi br^4/\varepsilon_0`)} → ${tex.inline(String.raw`E = br^2/4\varepsilon_0`)}. Di luar, ${tex.inline(String.raw`E = bR^4/4\varepsilon_0r^2`)}. Di sini <i>b</i> = ${f(M.SPH.b * 1e6, 2)} μC/m⁴: ${nC(M.SPH.Q)} nC yang sama.</p>
      <table class="data"><tr><th>${tex.inline(String.raw`\rho(r)`)}</th><td>${tex.inline(String.raw`C`)}</td><td>${tex.inline(String.raw`br`)}</td><td>${tex.inline(String.raw`br^2`)}</td><td>${tex.inline(String.raw`br^3`)}</td></tr><tr><th>E di dalam ∝</th><td>${tex.inline(String.raw`r`)}</td><td>${tex.inline(String.raw`r^2`)}</td><td>${tex.inline(String.raw`r^3`)}</td><td>${tex.inline(String.raw`r^4`)}</td></tr></table>
      <div class="charts">${sphereChart(M.nSphere.E, 'nsphere', [{ cls: 'trend', pts: curve(kE(M.iSphere.E), 0.001, 10, 40), tag: [3.5, 0.95, 'uniform'] }])}</div>
      <p class="hintline">Titik-titik muatan makin jarang ke arah pusat. ${arrowNote(SC.sphere)}</p>`,
    cam: { target: [STATIONS.nsphere, Y0, 0], az: -24, el: 16, dist: 16 }, lit: 'nsphere', scene: 'nsphere', look: {},
    fig: "Makin rapat ke arah permukaan",
  },
  {
    kicker: '10.8', title: "Konduktor", sub: "dalam kesetimbangan: sangkar Faraday",
    body: `      <p class="lede">Setelah muatan dalam konduktor berhenti bergerak:</p>
      <ol class="rules">
        <li><i>E</i> = 0 di mana-mana di dalam logam.</li>
        <li>Muatan berlebih berada di permukaan.</li>
        <li>Tepat di luar, <b>E</b> tegak lurus permukaan, dengan ${tex.inline(String.raw`E = \sigma/\varepsilon_0`)}.</li>
        <li>Rongga di dalam yang tidak berisi muatan tidak memiliki medan: <b>sangkar Faraday</b>.</li>
      </ol>
      <p>Kulit tak bermuatan ini berada dalam medan seragam ${f(M.CAGE.E0 / 1000, 1)} kN/C. Elektron menumpuk di kiri, sehingga kanan menjadi positif; medan keduanya meniadakan <b>E</b><sub>0</sub> di dalam dan membelokkan garis medan agar tegak lurus permukaan. (Pada kawat yang dialiri arus, <i>E</i> tidak nol.)</p>
      <div class="charts">${chart({ ...R.cage, xlabel: "x (cm)", ylabel: "E (kN/C)", label: "Medan sepanjang sumbu melalui kulit", vlines: [[-14, '−R'], [14, 'R']],
        series: [{ pts: curve(x => M.len(M.cageField([x / 100, 0, 0])) / 1000, -40, 40, 400) }] })}</div>
      <p class="hintline">Klik kulit untuk menampilkan permukaan Gauss di dalam logam. ${arrowNote(SC.cage)}</p>`,
    cam: { target: [STATIONS.cage, Y0, 0], az: -18, el: 14, dist: 21 }, lit: 'cage', scene: 'cage', look: {},
    fig: "Tidak ada medan di dalam kulit",
  },
];

// ---------- click a scene: what it breaks into ----------
const rNow = (s, sc) => M.breathe(s.clock, sc.rMin, sc.rMax, sc.T);
const sphereFacts = model => s => { const r = rNow(s, M.SPH); return [["Jari-jari Gauss r", `${f(r * 100, 1)} cm (R = ${f(M.SPH.R * 100, 0)} cm)`], ["q<sub>enc</sub>", `${nC(model.qenc(r))} nC`], ["fluks q<sub>enc</sub>/ε<sub>0</sub>", `${f(model.qenc(r) / M.EPS0, 1)} N·m²/C`], ["E = fluks / 4πr²", `${f(model.E(r), 0)} N/C`]]; };
const rodFacts = model => s => { const r = rNow(s, M.ROD); return [["Jari-jari Gauss r", `${f(r * 100, 1)} cm (R = ${f(M.ROD.R * 100, 0)} cm)`], ["silinder dengan panjang L", `${f(M.ROD.L * 100, 0)} cm`], ["q<sub>enc</sub>", `${f(model.qenc(r) * 1e12, 0)} pC`], ["E = q<sub>enc</sub>/(ε<sub>0</sub> 2πrL)", `${f(model.E(r), 0)} N/C`]]; };
export const PLATES = {
  flux: { text: `<b>E</b> terurai menjadi komponen searah <b>A</b>, yaitu <i>E</i> cos θ, dan komponen yang terletak pada permukaan, yaitu <i>E</i> sin θ, yang hanya melintas tanpa menembus. Hanya komponen pertama yang membawa fluks. Dengan cara lain: bayangan persegi searah medan memiliki luas <i>A</i> cos θ (garis putus-putus).`,
    facts: s => { const d = M.fluxAngle(s.clock); return [['θ', `${f(d, 1)}°`], ["E cos θ", `${f(M.FLUX.E * Math.cos(d * Math.PI / 180), 0)} N/C`], ['A', `${f(M.FLUX.A, 3)} m²`], ["Φ = EA cos θ", `${f(M.flux(d), 1)} N·m²/C`]]; } },
  gauss: { text: `Setiap elemen kecil d<b>A</b> (hitam) mengarah lurus ke luar, searah <b>E</b> (biru). Jadi <b>E</b> · d<b>A</b> = <i>E</i> d<i>A</i> pada setiap elemen, dan karena <i>E</i> sama di seluruh permukaan bola, ${tex.inline(String.raw`\oint E\,dA = E\cdot 4\pi r^2`)}.`,
    facts: s => { const r = rNow(s, M.POINT); return [['r', `${f(r * 100, 1)} cm`], ["E = kq/r²", `${f(M.pointE(r), 0)} N/C`], ['4πr²', `${f(4 * Math.PI * r * r, 4)} m²`], ["Φ = E · 4πr²", `${f(M.pointE(r) * 4 * Math.PI * r * r, 1)} N·m²/C`], ["q/ε<sub>0</sub>", `${f(M.POINT.flux, 1)} N·m²/C`]]; } },
  box: { text: `Keenam sisi dipisahkan, masing-masing diberi label fluksnya sendiri dalam N·m²/C, dihitung secara numerik dari medan muatan. Fluks masuk (−) melalui sisi terdekat dengan muatan, fluks keluar (+) melalui kelima sisi lainnya. Jumlahnya nol: kotak tidak melingkupi muatan.`,
    facts: () => { const b = M.boxFaces(); return [["permukaan dekat (masuk)", `${f(b[1], 1)} N·m²/C`], ["permukaan jauh", `${f(b[0], 1)} N·m²/C`], ["keempat sisi", `${f(b[2] + b[3] + b[4] + b[5], 1)} N·m²/C`], ['total', `${f(Math.abs(b.reduce((a, c) => a + c)) < 0.05 ? 0 : b.reduce((a, c) => a + c), 1)} N·m²/C`]]; } },
  line: { text: `Tutupnya dilepas. Pada tutup, medan sejajar dengan permukaannya (panah abu-abu), sehingga <b>E</b> ⊥ d<b>A</b> dan tidak ada fluks yang menembus. Semua fluks keluar melalui sisi selimut, tempat <b>E</b> ∥ d<b>A</b>.`,
    facts: s => { const r = rNow(s, M.LINE); return [['r', `${f(r * 100, 1)} cm`], ["luas selimut 2πrL", `${f(2 * Math.PI * r * M.LINE.L, 4)} m²`], ["E = 2kλ/r", `${f(M.lineE(r), 0)} N/C`], ["fluks melalui selimut", `${f(M.lineE(r) * 2 * Math.PI * r * M.LINE.L, 2)} N·m²/C`], ["λL/ε<sub>0</sub>", `${f(M.LINE.lam * M.LINE.L / M.EPS0, 2)} N·m²/C`]]; } },
  sheet: { text: `Tutupnya terangkat. Masing-masing membawa <i>EA</i> ke luar; sisi selimut tidak membawa fluks. ${tex.inline(String.raw`2EA = \sigma A/\varepsilon_0`)}, sehingga ${tex.inline(String.raw`E = \sigma/2\varepsilon_0`)}, berapa pun tinggi kotak pil.`,
    facts: () => [['σ', `${nC(M.SHEET.sigma)} nC/m²`], ["luas tutup A", `${f(M.SHEET.Abox * 1e4, 1)} cm²`], ["q<sub>enc</sub> = σA", `${f(M.SHEET.sigma * M.SHEET.Abox * 1e12, 1)} pC`], ["E = σ/2ε<sub>0</sub>", `${f(M.SHEET.E, 0)} N/C`]] },
  plate: { text: `Tutup bagian dalam berada di dalam logam, tempat <i>E</i> = 0, jadi hanya tutup luar yang membawa fluks: ${tex.inline(String.raw`EA = \sigma A/\varepsilon_0`)}. σ sama dengan lembaran tadi, medannya dua kali lipat.`,
    facts: () => [["σ pada setiap permukaan", `${nC(M.PLATE.sigma)} nC/m²`], ["E di dalam logam", '0'], ["E di luar = σ/ε<sub>0</sub>", `${f(M.PLATE.E, 0)} N/C`]] },
  csphere: { text: `Logam memudar. Di dalam, bola Gauss tidak melingkupi apa pun: tidak ada fluks, tidak ada medan. Setelah lebih besar daripada logam, bola itu melingkupi seluruh <i>Q</i> (kulit merah) dan <i>E</i> = <i>kQ</i>/<i>r</i>².`, facts: sphereFacts(M.cSphere) },
  isphere: { text: `Bola merah adalah muatan yang dilingkupi bola Gauss. Di dalam, muatan itu bertambah sebagai <i>r</i>³ sedangkan luas bertambah sebagai <i>r</i>², jadi <i>E</i> bertambah sebagai <i>r</i>. Di luar, muatan berhenti di <i>Q</i>.`, facts: sphereFacts(M.iSphere) },
  nsphere: { text: `Bola merah adalah muatan yang dilingkupi, sekarang π<i>br</i>⁴: kulit-kulit luar memuat lebih banyak, jadi muatan bertambah cepat sebagai <i>r</i>⁴, dan <i>E</i> = <i>q</i><sub>enc</sub>/(4π<i>r</i>²ε<sub>0</sub>) bertambah sebagai <i>r</i>².`, facts: sphereFacts(M.nSphere) },
  crod: { text: `Logam memudar. Silinder Gauss di dalam logam tidak melingkupi muatan. Di luar, silinder melingkupi σ · 2π<i>RL</i> (merah), dan <i>E</i> · 2π<i>rL</i> = σ2π<i>RL</i>/ε<sub>0</sub>.`, facts: rodFacts(M.cRod) },
  irod: { text: `Inti merah adalah muatan di dalam silinder Gauss, ρπ<i>r</i>²<i>L</i> selama <i>r</i> &lt; <i>R</i>. Bagi dengan ε<sub>0</sub> dan dengan luas sisi selimut 2π<i>rL</i>: <i>E</i> = ρ<i>r</i>/2ε<sub>0</sub>.`, facts: rodFacts(M.iRod) },
  cage: { text: `Bola Gauss digambar di dalam logam (garis putus-putus). <i>E</i> = 0 padanya, jadi bola itu tidak melingkupi muatan neto: tidak ada muatan pada dinding dalam, dan tidak ada medan di rongga. Panah di permukaan tegak lurus terhadapnya: masuk di sisi −, keluar di sisi +.`,
    facts: () => [["E<sub>0</sub>", `${f(M.CAGE.E0, 0)} N/C`], ["σ di kutub +", `${f(M.cageSigma(1) * 1e9, 2)} nC/m²`], ["E di kutub = σ/ε<sub>0</sub>", `${f(M.cageSigma(1) / M.EPS0, 0)} N/C`], ["E di rongga", '0'], ["muatan total pada kulit", '0']] },
};
