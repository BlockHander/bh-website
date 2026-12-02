// Chapter 14, page by page (after the AP Physics C E&M organizer, Unit 7). Text and a chart on the
// left page; on the right, the camera, the lit scene and what is shown. Numbers from model.js.
import * as M from './model.js';
import { STATIONS, SC } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 2) => (x < -1e-12 ? '−' : '') + Math.abs(x).toFixed(n);
const SUP = { '-': '⁻', 0: '⁰', 1: '¹', 2: '²', 3: '³', 4: '⁴', 5: '⁵', 6: '⁶', 7: '⁷', 8: '⁸', 9: '⁹' };
export const sci = (x, n = 2) => { const e = Math.floor(Math.log10(Math.abs(x))), m = x / 10 ** e; return `${f(m, n)}×10${String(e).split('').map(c => SUP[c]).join('')}`; };
const uT = x => f(x * 1e6, 1);

// ---------- small SVG charts for the left page ----------
const W = 420, H = 170, P = { l: 44, r: 14, t: 16, b: 30 };
export const CH = { sx: (x, x0, x1) => P.l + (x - x0) / (x1 - x0) * (W - P.l - P.r), sy: (y, y0, y1) => P.t + (1 - (y - y0) / (y1 - y0)) * (H - P.t - P.b) };
function chart({ x0, x1, y0, y1, series, xlabel, ylabel, marks = [], vlines = [], zero = false, cursor, label }) {
  const sx = x => CH.sx(x, x0, x1), sy = y => CH.sy(y, y0, y1);
  const paths = series.map(s => `<path class="${s.cls || 'curve'}" d="${s.pts.map(([x, y], i) => `${i ? 'L' : 'M'}${sx(x).toFixed(1)},${sy(Math.min(Math.max(y, y0), y1)).toFixed(1)}`).join('')}"/>` + (s.tag ? `<text class="lab" x="${sx(s.tag[0]) + 4}" y="${sy(s.tag[1]) - 6}">${s.tag[2]}</text>` : '')).join('');
  const vl = vlines.map(([x, t]) => `<line class="grid" x1="${sx(x)}" x2="${sx(x)}" y1="${P.t}" y2="${H - P.b}"/><text class="ax" x="${sx(x) + 4}" y="${H - P.b - 6}">${t}</text>`).join('');
  const mk = marks.map(([x, y, t, dx = 6, dy = 14]) => `<circle class="mark" cx="${sx(x)}" cy="${sy(y)}" r="3.5"/><text class="ax" x="${sx(x) + dx}" y="${sy(y) + dy}">${t}</text>`).join('');
  const z = zero ? `<line class="zero" x1="${P.l}" x2="${W - P.r}" y1="${sy(0)}" y2="${sy(0)}"/>` : '';
  return `<svg class="chart" viewBox="0 0 ${W} ${H}" role="img" aria-label="${label}">
    <rect class="frame" x="${P.l}" y="${P.t}" width="${W - P.l - P.r}" height="${H - P.t - P.b}"/>${z}${vl}${paths}${mk}
    <text class="ax" x="${P.l - 6}" y="${sy(y1) + 4}" text-anchor="end">${y1}</text><text class="ax" x="${P.l - 6}" y="${sy(y0) + 4}" text-anchor="end">${y0}</text>
    <text class="ax" x="${P.l}" y="${H - 9}">${x0}</text><text class="ax" x="${W - P.r}" y="${H - 9}" text-anchor="end">${x1}</text>
    <text class="lab" x="${P.l + 6}" y="${P.t + 13}">${ylabel}</text><text class="ax" x="${(P.l + W - P.r) / 2 + 40}" y="${H - 9}" text-anchor="middle">${xlabel}</text>
    ${cursor ? `<circle class="cursor" r="4.5" cx="-20" cy="-20" data-cursor="${cursor}"/>` : ''}
  </svg>`;
}
const curve = (fn, a, b, n = 80) => Array.from({ length: n + 1 }, (_, i) => { const x = a + (b - a) * i / n; return [x, fn(x)]; });
// chart ranges, shared with main.js for the live cursors
export const R = {
  magnet: { x0: -40, x1: 40, y0: 0, y1: 300 },
  rhr: { x0: 0, x1: 180, y0: 0, y1: 2 },
  cyclo: { x0: 0, x1: 2.5, y0: 0, y1: 3 },
  selector: { x0: 0, x1: 2, y0: -2, y1: 2 },
  loop: { x0: 0, x1: 180, y0: -0.08, y1: 0.08 },
  ampere: { x0: 0, x1: 15, y0: 0, y1: 400 },
  ring: { x0: 0, x1: 36, y0: 0, y1: 45 },
  wires: { x0: 0, x1: 40, y0: 0, y1: 2 },
  solenoid: { x0: -40, x1: 40, y0: 0, y1: 300 },
};

// the closed surface round the magnet's N end, summed once
export const MAGFLUX = M.boxFlux(M.magnetB, M.MAG_BOX.c, M.MAG_BOX.h, 60);
const BC = M.magnetB([0, 0, 0])[0], SOLC = M.solB([0, 0, 0])[0];
const slow = c => sci(c, 1);

export const PAGES = [
  {
    kicker: "Bab 14", title: "Medan magnet", sub: "dihasilkan oleh muatan yang bergerak",
    body: `
      <p class="lede"><b>Medan magnet</b> <b>B</b> ditimbulkan oleh muatan yang bergerak: arus listrik, atau elektron yang berputar di dalam magnet. Satuannya tesla (1 T = 10<sup>4</sup> gauss).</p>
      <p>Di luar magnet, garis medan berarah dari N ke S; di dalam, dari S kembali ke N, sehingga setiap garis membentuk lingkaran tertutup. Tidak ada monopol magnetik (potong satu magnet dan kamu mendapat dua magnet), sehingga melalui setiap permukaan tertutup</p>
      <div class="eq">${tex(String.raw`\oint \vec{B}\cdot d\vec{A} = 0`)}</div>
      <p>Magnet ${f(M.MAG.L * 100, 0)} cm ini digambar seperti yang dibayangkan Ampère, yaitu lembaran arus di sekeliling sisinya. Setiap garis dilacak dari jumlah Biot–Savart arus itu.</p>
      <div class="charts">${chart({ ...R.magnet, xlabel: "x sepanjang sumbu (cm)", ylabel: "B (mT)", label: "Medan sepanjang sumbu magnet", vlines: [[-10, 'S'], [10, 'N']],
        series: [{ pts: curve(x => M.magnetB([x / 100, 0, 0])[0] * 1000, -40, 40, 120) }] })}</div>
      <p class="hintline">Klik magnet untuk melihat kotak tertutup di sekitar ujung N. Satu kotak grid adalah 10 cm.</p>`,
    cam: { target: [STATIONS.magnet, 2.0, 0], az: -18, el: 20, dist: 20 }, lit: 'magnet', scene: 'magnet', look: {},
    fig: "Garis medan keluar dari N dan masuk kembali ke S",
  },
  {
    kicker: '14.1', title: "Gaya magnetik", sub: "F = qv × B",
    body: `
      <p class="lede">Medan magnet hanya mendorong muatan yang <b>bergerak</b>, dan ke arah samping: tegak lurus terhadap <b>v</b> dan <b>B</b>.</p>
      <div class="eq">${tex(String.raw`\vec{F} = q\,\vec{v}\times\vec{B},\quad F = qvB\sin\theta`)}</div>
      <p><b>Kaidah tangan kanan:</b> ibu jari searah <b>v</b>, jari telunjuk searah <b>B</b>; jari tengah menunjukkan <b>F</b> pada muatan +, dan berkebalikan untuk muatan −. Jika bergerak searah <b>B</b>, tidak ada gaya.</p>
      <p><b>F</b> ⊥ <b>v</b> selalu, sehingga <b>B</b> <b>tidak melakukan usaha</b>: ia membelokkan muatan tetapi tidak pernah mempercepatnya. Dengan adanya <b>E</b>, <b>F</b> = <i>q</i><b>E</b> + <i>q</i><b>v</b> × <b>B</b> (gaya Lorentz).</p>
      <div class="charts">${chart({ ...R.rhr, xlabel: "θ antara v dan B (°)", ylabel: "F (10⁻¹⁴ N)", cursor: 'rhr', label: "Gaya terhadap sudut", series: [{ pts: curve(d => M.RHR.Fmax * Math.sin(d * Math.PI / 180) / 1e-14, 0, 180) }] })}</div>
      <p class="hintline">Klik untuk menguraikan <b>v</b> searah dan tegak lurus <b>B</b>. <i>v</i> = ${sci(M.RHR.v, 1)} m/s, <i>B</i> = ${f(M.RHR.B)} T; <b>F</b> sepanjang 1.5 kotak pada ${sci(M.RHR.Fmax, 1)} N.</p>`,
    cam: { target: [STATIONS.rhr, 1.9, 0], az: -36, el: 22, dist: 17 }, lit: 'rhr', scene: 'rhr', look: {},
    fig: "Sebuah proton dan sebuah elektron, kecepatan sama",
  },
  {
    kicker: '14.2', title: "Berputar dalam medan", sub: "r = mv/qB",
    body: `
      <p class="lede">Dalam <b>B</b> yang seragam, gaya selalu tegak lurus terhadap kecepatan. Gaya ini adalah gaya sentripetal: muatan bergerak melingkar dengan laju konstan.</p>
      <div class="eq">${tex(String.raw`qvB = \frac{mv^2}{r}\quad\Rightarrow\quad r = \frac{mv}{qB},\quad \omega = \frac{qB}{m}`)}</div>
      <p>Dua proton mulai dari diam melalui 50 V dan 200 V (50 eV dan 200 eV, dengan ${tex.inline(String.raw`q\,\Delta V = \tfrac12 mv^2`)}). Energi empat kali lipat, laju dua kali lipat, jari-jari dua kali lipat: ${f(M.CYC.r[0] * 100)} dan ${f(M.CYC.r[1] * 100)} cm.</p>
      <p>Namun ${tex.inline(String.raw`T = \frac{2\pi m}{qB} = ${f(M.CYC.T * 1e6, 3)}\ \mu\text{s}`)} untuk keduanya, sehingga keduanya bertemu di titik awal setiap putaran. <b>Siklotron</b> memanfaatkan hal ini, dengan memberi dorongan melintasi celah pada ${f(M.CYC.f / 1e6)} MHz.</p>
      <div class="charts">${chart({ ...R.cyclo, xlabel: "v (10⁵ m/s)", ylabel: "r (cm)", label: "Jari-jari terhadap laju", series: [{ pts: curve(v => M.MP * v * 1e5 / (M.QE * M.CYC.B) * 100, 0, 2.5) }],
        marks: M.CYC.v.map((v, i) => [v / 1e5, M.CYC.r[i] * 100, `${M.CYC.dV[i]} V`]) })}</div>
      <p class="hintline">Klik untuk melihat gaya dan jari-jari. <i>B</i> = ${f(M.CYC.B)} T, ke bawah. Satu kotak grid adalah 1 cm; waktu berjalan ${slow(M.CYC.show / M.CYC.T)}× lebih lambat.</p>`,
    cam: { target: [STATIONS.cyclo, 0.8, 0], az: -14, el: 40, dist: 17 }, lit: 'cyclo', scene: 'cyclo', look: {},
    fig: "Laju dua kali lipat, jari-jari dua kali lipat, periode sama",
  },
  {
    kicker: '14.3', title: "E dan B saling tegak lurus", sub: "pemilih kecepatan",
    body: `
      <p class="lede"><b>E</b> di antara pelat mendorong proton ke arah pelat − dengan <i>qE</i>. <b>B</b> masuk ke halaman mendorongnya kembali dengan <i>qvB</i>. Keduanya saling meniadakan pada satu laju:</p>
      <div class="eq">${tex(String.raw`qE = qvB\quad\Rightarrow\quad v = \frac{E}{B}`)}</div>
      <p>Di sini <i>E</i> = ${f(M.SEL.E, 0)} V/m dan <i>B</i> = ${f(M.SEL.B, 3)} T, sehingga ${sci(M.SEL.v0, 1)} m/s melaju lurus. Lebih lambat, <i>qE</i> menang dan proton membelok ke bawah; lebih cepat, <i>qvB</i> menang dan proton membelok ke atas.</p>
      <p><b>Efek Hall</b> adalah keseimbangan yang sama di dalam kawat: muatan menumpuk di satu tepi sampai <i>qE</i> = <i>qv</i><sub>d</sub><i>B</i>, menyisakan ${tex.inline(String.raw`\Delta V_H = v_dBd = \frac{IBd}{nqA}`)}.</p>
      <div class="charts">${chart({ ...R.selector, zero: true, xlabel: "v (10⁵ m/s)", ylabel: "qvB − qE, ke atas (10⁻¹⁶ N)", label: "Gaya total terhadap laju",
        series: [{ pts: curve(v => M.QE * (v * 1e5 * M.SEL.B - M.SEL.E) / 1e-16, 0, 2) }], marks: M.SEL.k.map((k, i) => [k, M.QE * M.SEL.E * (k - 1) / 1e-16, ['0.8', 'E/B', '1.25'][i], i === 1 ? -26 : 6, i === 1 ? -8 : 14]) })}</div>
      <p class="hintline">Klik untuk melihat <i>q</i><b>E</b> dan <i>q</i><b>v</b> × <b>B</b> pada setiap proton. Satu kotak grid adalah 1 cm.</p>`,
    cam: { target: [STATIONS.selector + 0.4, 2.5, 0], az: -22, el: 13, dist: 31 }, lit: 'selector', scene: 'selector', look: {},
    fig: "Hanya yang berkecepatan v = E/B yang lolos lurus",
  },
  {
    kicker: '14.4', title: "Gaya pada arus", sub: "dan torsi pada kumparan",
    body: `
      <p class="lede">Arus adalah banyak muatan yang bergerak. Dengan <i>I</i> = <i>nqAv</i><sub>d</sub>, gaya pada muatan <i>nqAL</i> dalam kawat menjadi</p>
      <div class="eq">${tex(String.raw`\vec{F} = I\,\vec{L}\times\vec{B}`)}</div>
      <p>Pada kumparan dalam medan seragam, gaya-gaya pada sisi samping saling menjumlah menjadi nol, tetapi kedua sisi vertikal saling mendorong berlawanan arah sepanjang garis yang berbeda. Keduanya memutar kumparan:</p>
      <div class="eq">${tex(String.raw`\vec{\tau} = \vec{\mu}\times\vec{B},\quad \vec{\mu} = I\vec{A}`)}</div>
      <p>Seperti <i>U</i> = −<b>p</b> · <b>E</b> untuk dipol muatan, <i>U</i> = −<b>μ</b> · <b>B</b>: terendah searah <b>B</b> (stabil), tertinggi berlawanan arah (tidak stabil). Di sini μ = ${f(M.LOOP.mu, 2)} A·m².</p>
      <div class="charts">${chart({ ...R.loop, zero: true, xlabel: "θ antara μ dan B (°)", ylabel: "τ (N·m), U (J)", cursor: 'loop', label: "Torsi dan energi terhadap sudut",
        series: [{ pts: curve(d => M.LOOP.tmax * Math.sin(d * Math.PI / 180), 0, 180), tag: [80, M.LOOP.tmax, 'τ'] }, { cls: 'trend', pts: curve(M.loopU, 0, 180), tag: [150, M.loopU(150), 'U'] }] })}</div>
      <p class="hintline">Kumparan diputar perlahan melalui setiap sudut. Klik untuk melihat gaya pada tiap sisi (4 kotak per N).</p>`,
    cam: { target: [STATIONS.loop, 2.3, 0], az: -32, el: 16, dist: 20 }, lit: 'loop', scene: 'loop', look: {},
    fig: `${f(M.LOOP.a * 100, 0)} × ${f(M.LOOP.b * 100, 0)} cm, ${f(M.LOOP.I, 1)} A, B = ${f(M.LOOP.B)} T`,
  },
  {
    kicker: '14.5', title: "Hukum Ampère", sub: "B di sekitar kawat panjang",
    body: `
      <p class="lede">Di sekitar kawat panjang, garis medan berupa lingkaran: ibu jari searah <i>I</i>, jari-jari melengkung searah <b>B</b>.</p>
      <div class="eq">${tex(String.raw`\oint \vec{B}\cdot d\vec{s} = \mu_0 I_\text{enc}`)}</div>
      <p>Pada lingkaran, <b>B</b> ∥ d<b>s</b>, <i>B</i> konstan: <i>B</i>(2π<i>r</i>) = μ<sub>0</sub><i>I</i>, sehingga ${tex.inline(String.raw`B = \frac{\mu_0 I}{2\pi r}`)}. Di dalam kawat tebal, ${tex.inline(String.raw`B = \frac{\mu_0 Ir}{2\pi a^2}`)}.</p>
      <p>Melalui persegi panjang, jumlahkan strip-stripnya: ${tex.inline(String.raw`\int_a^{a+c} \frac{\mu_0 I}{2\pi r}\,b\,dr`)}, atau</p>
      <div class="eq">${tex(String.raw`\Phi = \frac{\mu_0 Ib}{2\pi}\ln\left(\frac{a + c}{a}\right)`)}</div>
      <div class="charts">${chart({ ...R.ampere, xlabel: "r (cm)", ylabel: "B (μT)", cursor: 'ampere', label: "Medan terhadap jarak dari kawat tebal", vlines: [[1, 'a']],
        series: [{ pts: curve(r => M.ampereB(r / 100) * 1e6, 0, 15, 150) }] })}</div>
      <p class="hintline">Klik kawat untuk melihat d<b>s</b>, klik persegi panjang untuk melihat strip-stripnya. <b>B</b>: 0.8 kotak per 100 μT.</p>`,
    cam: { target: [STATIONS.ampere + 0.7, 3.3, 0], az: 34, el: 21, dist: 24 }, lit: 'ampere', scene: 'ampere', look: {},
    fig: `${f(M.AMP.I, 0)} A naik di sepanjang kawat panjang`,
  },
  {
    kicker: '14.6', title: "Biot–Savart", sub: "menjumlahkan setiap potongan",
    body: `
      <p class="lede">Tanpa simetri, jumlahkan medan dari setiap potongan kawat d<b>l</b>, seperti hukum Coulomb menjumlahkan potongan muatan. <b>r̂</b> menunjuk dari d<b>l</b> ke P:</p>
      <div class="eq">${tex(String.raw`d\vec{B} = \frac{\mu_0 I}{4\pi}\,\frac{d\vec{l}\times\hat{r}}{r^2}`)}</div>
      <p>Pada sumbu kumparan, setiap d<b>l</b> ⊥ <b>r</b>. Komponen samping d<b>B</b> saling meniadakan di sekeliling kumparan; komponen sepanjang sumbu (${tex.inline(String.raw`\cos\theta = \frac{R}{r}`)}) saling menjumlah:</p>
      <div class="eq">${tex(String.raw`B = \frac{\mu_0 IR^2}{2(R^2 + z^2)^{3/2}}`)}</div>
      <p>Di pusat, ${tex.inline(String.raw`\frac{\mu_0 I}{2R} = ${uT(M.RING.Bc)}\ \mu\text{T}`)}. Jauh dari kumparan, ${tex.inline(String.raw`\frac{\mu_0 IR^2}{2z^3}`)}: ${tex.inline(String.raw`\frac{1}{z^3}`)} sebuah dipol.</p>
      <div class="charts">${chart({ ...R.ring, xlabel: "z sepanjang sumbu (cm)", ylabel: "B (μT)", cursor: 'ring', label: "Medan sepanjang sumbu kumparan melingkar",
        series: [{ cls: 'trend', pts: curve(z => M.ringFar(z / 100) * 1e6, 12, 36), tag: [24, 13, 'μ₀IR²/2z³'] }, { pts: curve(z => M.ringAxis(z / 100) * 1e6, 0, 36) }] })}</div>
      <p class="hintline">Klik kumparan untuk melihat ${M.RING.pieces} potongan d<b>l</b> dan d<b>B</b> masing-masing (digambar 5× lebih panjang). <b>B</b>: 1 kotak per 20 μT.</p>`,
    cam: { target: [STATIONS.ring + 1.0, 2.5, 0], az: -38, el: 14, dist: 22 }, lit: 'ring', scene: 'ring', look: {},
    fig: `R = ${f(M.RING.R * 100, 0)} cm, I = ${f(M.RING.I, 0)} A`,
  },
  {
    kicker: '14.7', title: "Kawat sejajar", sub: "arus searah saling tarik",
    body: `
      <p class="lede">Setiap kawat berada dalam medan kawat lainnya, sehingga masing-masing merasakan <b>F</b> = <i>I</i> <b>L</b> × <b>B</b>.</p>
      <div class="eq">${tex(String.raw`B_1 = \frac{\mu_0 I_1}{2\pi d}\quad\Rightarrow\quad \frac{F}{L} = \frac{\mu_0 I_1 I_2}{2\pi d}`)}</div>
      <p>Dengan ${f(M.WIRES.I, 0)} A pada masing-masing kawat, berjarak ${f(M.WIRES.d * 100, 0)} cm, gayanya ${f(M.WIRES.FL * 1000)} mN per meter. Arus yang <b>searah</b> tarik-menarik; arus yang <b>berlawanan arah</b> tolak-menolak, kebalikan dari muatan.</p>
      <p>Garis medan menunjukkannya. Arus searah saling meniadakan di antara kedua kawat (<i>B</i> = 0 di tengah) dan garis luar membungkus keduanya. Arus berlawanan arah memadatkan medan di antara keduanya.</p>
      <div class="charts">${chart({ ...R.wires, xlabel: "d (cm)", ylabel: "F/L (mN/m)", label: "Gaya per panjang terhadap jarak pisah",
        series: [{ pts: curve(d => M.MU0 * M.WIRES.I ** 2 / (2 * Math.PI * d / 100) * 1000, 2, 40) }], marks: [[M.WIRES.d * 100, M.WIRES.FL * 1000, `${f(M.WIRES.FL * 1000)} mN/m`]] })}</div>
      <p class="hintline">Klik sepasang kawat untuk melihat medan yang dirasakan tiap kawat dari kawat lainnya. Gaya: 2 kotak per mN/m.</p>`,
    cam: { target: [(STATIONS.same + STATIONS.opposite) / 2, 2.0, 0], az: -10, el: 30, dist: 34 }, lit: 'same', scene: 'wires', look: {},
    fig: "Searah, lalu berlawanan arah",
  },
  {
    kicker: '14.8', title: "Solenoida", sub: "dan toroida: medan seragam",
    body: `
      <p class="lede">Susun banyak lilitan: medannya saling menjumlah di dalam dan hampir saling meniadakan di luar. Itulah <b>solenoida</b>.</p>
      <p>Ambil sebuah persegi panjang yang separuhnya di dalam. Hanya sisi di dalam yang berperan (<b>B</b> ⊥ d<b>s</b> pada kedua ujung, <i>B</i> ≈ 0 di luar), sehingga <i>BL</i> = μ<sub>0</sub><i>NI</i>. Dengan ${tex.inline(String.raw`n = \frac{N}{L}`)} lilitan per meter:</p>
      <div class="eq">${tex(String.raw`B = \mu_0 nI\qquad\text{toroid: } B = \frac{\mu_0 NI}{2\pi r}`)}</div>
      <p>Di sini μ<sub>0</sub><i>nI</i> = ${uT(M.SOL.B)} μT; jumlah Biot–Savart memberi ${uT(SOLC)} μT, karena kumparan ini hanya sepanjang ${f(M.SOL.L / M.SOL.R, 1)} jari-jari. Jika dibengkokkan menjadi cincin, ia adalah <b>toroida</b>: <i>B</i>(2π<i>r</i>) = μ<sub>0</sub><i>NI</i> di dalam, dan 0 di lubang dan di luar.</p>
      <div class="charts">${chart({ ...R.solenoid, xlabel: "x sepanjang sumbu (cm)", ylabel: "B (μT)", label: "Medan sepanjang sumbu solenoida", vlines: [[-20, 'end'], [20, 'end']],
        series: [{ cls: 'trend', pts: [[-20, M.SOL.B * 1e6], [20, M.SOL.B * 1e6]], tag: [-6, M.SOL.B * 1e6 + 6, 'μ₀nI'] }, { pts: curve(x => M.solB([x / 100, 0, 0])[0] * 1e6, -40, 40, 100) }] })}</div>
      <p class="hintline">Klik solenoida untuk melihat persegi panjang Ampère, klik toroida untuk melihat bagian dalamnya. <b>B</b>: 1 kotak per 100 μT.</p>`,
    cam: { target: [(STATIONS.solenoid + STATIONS.toroid) / 2 - 0.4, 1.8, 0], az: -10, el: 30, dist: 31 }, lit: 'solenoid', scene: 'solenoid', look: {},
    fig: `${M.SOL.N} lilitan dan ${M.TOR.N} lilitan, ${f(M.SOL.I, 1)} A`,
  },
];

// ---------- click a scene: what it breaks into ----------
const deg = Math.PI / 180;
export const PLATES = {
  magnet: { text: `Magnet memudar agar garis di dalamnya terlihat, dan sebuah kotak tertutup diletakkan di sekitar ujung N. Garis keluar melalui sisi luar kotak, dan garis yang sama masuk kembali melalui sisi yang memotong magnet. Yang keluar dan masuk saling meniadakan: tidak ada kutub yang berdiri sendiri.`,
    facts: () => [["fluks keluar", `${sci(MAGFLUX.out)} Wb`], ["fluks masuk", `${sci(MAGFLUX.in)} Wb`], ["total ∮B·dA", `${f(Math.abs(MAGFLUX.total / MAGFLUX.out) * 100, 3)}% dari fluks keluar: 0`], ["B di pusat", `${f(BC * 1000, 0)} mT`]] },
  rhr: { text: `<b>v</b> terurai menjadi komponen searah <b>B</b> dan komponen yang tegak lurus terhadapnya (abu-abu). Hanya komponen yang tegak lurus yang mengalami gaya: <i>F</i> = <i>qv</i><sub>⊥</sub><i>B</i> = <i>qvB</i> sin θ. <b>F</b> tegak lurus terhadap <b>v</b> maupun <b>B</b>. Elektron, yang bermuatan negatif, terdorong ke arah sebaliknya.`,
    facts: s => { const d = M.rhrAngle(s.clock), v = M.RHR.v; return [['θ', `${f(d, 0)}°`], ["v sejajar B", `${sci(Math.max(Math.abs(v * Math.cos(d * deg)), 1), 2)} m/s`], ["v tegak lurus B", `${sci(Math.max(v * Math.sin(d * deg), 1), 2)} m/s`], ["F = qv⊥B", `${sci(Math.max(M.RHR.Fmax * Math.sin(d * deg), 1e-30), 2)} N`], ["usaha oleh F", '0']]; } },
  cyclo: { text: `Gaya (merah) mengarah ke pusat tiap lingkaran, ⊥ terhadap <b>v</b>, sehingga lajunya tidak pernah berubah. Proton yang lebih cepat memerlukan lingkaran yang lebih besar, tetapi menempuhnya dalam waktu yang sama.`,
    facts: s => { const t = M.cycTime(s.clock) % M.CYC.T; return [["t dalam putaran ini", `${f(t * 1e6, 3)} μs dari ${f(M.CYC.T * 1e6, 3)} μs`], ["F pada proton 50 V", `${sci(M.QE * M.CYC.v[0] * M.CYC.B)} N`], ["F pada proton 200 V", `${sci(M.QE * M.CYC.v[1] * M.CYC.B)} N`], ["ω = qB/m", `${sci(M.CYC.omega)} rad/s`]]; } },
  selector: { text: `Pada tiap proton di antara pelat: <i>q</i><b>E</b> ke bawah, sama untuk semua, dan <i>q</i><b>v</b> × <b>B</b> ke atas, membesar seiring laju. Jumlahnya (merah) nol hanya untuk ${tex.inline(String.raw`v = \frac{E}{B}`)}. Hanya <b>E</b> yang melakukan usaha, jadi proton yang lambat bertambah cepat saat jatuh menuju pelat −.`,
    facts: () => [["qE (ketiganya)", `${sci(M.QE * M.SEL.E)} N`], ["qvB pada 0.8 E/B", `${sci(0.8 * M.QE * M.SEL.E)} N`], ["qvB pada E/B", `${sci(M.QE * M.SEL.E)} N`], ["qvB pada 1.25 E/B", `${sci(1.25 * M.QE * M.SEL.E)} N`]] },
  loop: { text: `<b>F</b> = <i>I</i> <b>L</b> × <b>B</b> pada tiap sisi. <b>F</b><sub>1</sub> dan <b>F</b><sub>3</sub> pada sisi-sisi vertikal selalu sebesar <i>IbB</i>, tetapi bekerja pada garis yang berbeda, sehingga memutar kumparan. <b>F</b><sub>2</sub> dan <b>F</b><sub>4</sub>, di atas dan di bawah, sama besar dan berlawanan arah pada garis yang sama: keduanya hanya meregangkan atau menekan kumparan. Kawat yang dibengkokkan pun sama saja: setengah lingkaran berjari-jari <i>R</i> mengalami ∫<i>I</i> d<b>s</b> × <b>B</b> = 2<i>IRB</i>, sama dengan tali busurnya yang lurus.`,
    facts: s => { const d = M.loopAngle(s.clock), S = M.loopSides(d); return [['θ', `${f(d, 0)}°`], ["F₁, F₃ (sisi vertikal)", `${f(M.len(S[0].F), 3)} N masing-masing`], ["F₂, F₄ (sisi atas, bawah)", `${f(M.len(S[1].F), 3)} N masing-masing`], ['ΣF', "0 N"], ["τ = μB sin θ", `${f(M.len(M.loopTorque(d)), 4)} N·m`]]; } },
  ampere: { text: `Lingkaran Ampere dibagi menjadi potongan-potongan d<b>s</b>. Pada setiap potongan, <b>B</b> searah dengan d<b>s</b> dan besarnya sama, sehingga ${tex.inline(String.raw`\oint \vec{B}\cdot d\vec{s}`)} sama dengan <i>B</i> × 2π<i>r</i>. Saat lingkaran membesar, <i>B</i> mengecil menyesuaikan: totalnya tetap μ<sub>0</sub><i>I</i>.`,
    facts: s => { const r = M.ampR(s.clock), B = M.ampereB(r); return [['r', `${f(r * 100, 1)} cm`], ['B', `${uT(B)} μT`], ['2πr', `${f(2 * Math.PI * r * 100, 1)} cm`], ["B · 2πr", `${sci(B * 2 * Math.PI * r)} T·m`], ['μ₀I', `${sci(M.MU0 * M.AMP.I)} T·m`]]; } },
  flux: { text: `Persegi panjang dibagi menjadi ${M.FLUX.strips} irisan selebar d<i>r</i>. <i>B</i> hampir konstan di tiap irisan, sehingga fluks tiap irisan adalah <i>B</i>(<i>r</i>) <i>b</i> d<i>r</i>. Irisan yang paling dekat menyumbang paling besar. Menjumlahkan semuanya adalah integral.`,
    facts: () => { const s = M.fluxStrips(); return [...s.map((x, i) => [`irisan ${i + 1} (r ${f((M.FLUX.a + (i + 0.5) * M.FLUX.c / M.FLUX.strips) * 100, 1)} cm)`, `${f(x * 1e9, 0)} nWb`]), ['sum', `${f(s.reduce((a, b) => a + b, 0) * 1e9, 0)} nWb`], ["(μ₀Ib/2π) ln((a+c)/a)", `${f(M.FLUX.phi * 1e9, 0)} nWb`]]; } },
  ring: { text: `Dua belas potongan d<b>l</b> dari kumparan, masing-masing dengan d<b>B</b> di P (abu-abu). Setiap d<b>B</b> ⊥ terhadap d<b>l</b> dan <b>r</b>, sehingga bersama-sama membentuk kerucut. Mengelilingi kumparan, komponen ke samping saling meniadakan berpasangan, dan komponen sepanjang sumbu dijumlahkan menjadi <b>B</b>.`,
    facts: s => { const z = M.ringZ(s.clock), p = M.ringPieces(z), one = M.len(p[0].dB); return [['z', `${f(z * 100, 1)} cm`], ["masing-masing |dB|", `${f(one * 1e6, 2)} μT`], ["masing-masing sepanjang sumbu", `${f(p[0].dB[0] * 1e6, 2)} μT`], [`jumlah ${p.length}`, `${uT(p.reduce((a, q) => a + q.dB[0], 0))} μT`], ['μ₀IR²/2(R²+z²)^{3/2}', `${uT(M.ringAxis(z))} μT`]]; } },
  same: { text: `Di kawat 2, medan kawat 1, yaitu <b>B</b><sub>1</sub>, tegak lurus kawat. <i>I</i><sub>2</sub><b>L</b> × <b>B</b><sub>1</sub> mengarah ke kawat 1. Hal yang sama berlaku sebaliknya, sepasang gaya yang sama besar dan berlawanan arah.`,
    facts: () => [["B₁ pada kawat 2", `${uT(M.ampereB(M.WIRES.d))} μT`], ["F/L pada masing-masing", `${f(M.WIRES.FL * 1000)} mN/m`], ["B di tengah", '0'], ['direction', "saling mendekat"]] },
  opposite: { text: `Balikkan <i>I</i><sub>2</sub> dan <i>I</i><sub>2</sub><b>L</b> × <b>B</b><sub>1</sub> ikut berbalik: kawat saling menolak. Di antara keduanya, kedua medan kini dijumlahkan.`,
    facts: () => [["B₁ pada kawat 2", `${uT(M.ampereB(M.WIRES.d))} μT`], ["F/L pada masing-masing", `${f(M.WIRES.FL * 1000)} mN/m`], ["B di tengah", `${uT(2 * M.ampereB(M.WIRES.d / 2))} μT`], ['direction', 'apart']] },
  solenoid: { text: `Lilitan memudar untuk menampilkan medan di dalamnya: hampir seragam, hampir sejajar. Persegi panjang Ampere putus-putus melingkupi ${M.rectTurns()} lilitan. Hanya sisinya yang sejajar sumbu yang menyumbang pada ${tex.inline(String.raw`\oint \vec{B}\cdot d\vec{s}`)}.`,
    facts: () => { const L = 2 * M.SOL_RECT.h, N = M.rectTurns(); return [["jumlah lilitan yang dilingkupi N", `${N}`], ["sisi di dalam, L", `${f(L * 100, 0)} cm`], ["μ₀NI / L", `${uT(M.MU0 * N * M.SOL.I / L)} μT`], ["∮B·ds, dijumlahkan dari model", `${sci(M.lineIntegral(M.solB, M.rectPath(M.SOL_RECT.h, M.SOL_RECT.Y, 200)))} T·m`], ['μ₀NI', `${sci(M.MU0 * N * M.SOL.I)} T·m`]]; } },
  toroid: { text: `Lilitan memudar. Lingkaran putus-putus bergerak dari lubang, melewati inti, hingga ke luar. Anak panah <b>B</b>-nya hanya muncul saat lingkaran berada di dalam lilitan, tempat ia melingkupi seluruh ${M.TOR.N} lilitan satu kali.`,
    facts: s => { const r = M.torR(s.clock); return [['r', `${f(r * 100, 1)} cm`], ["arus yang dilingkupi", r > M.TOR.R0 - M.TOR.a && r < M.TOR.R0 + M.TOR.a ? `NI = ${f(M.TOR.N * M.TOR.I, 0)} A` : '0'], ['μ₀NI/2πr', `${uT(M.torIdeal(r))} μT`], ["dari model", `${uT(M.len(M.torB([r, 0, 0])))} μT`]]; } },
};
