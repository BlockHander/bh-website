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
    kicker: "Bab 14", title: "Medan magnet", sub: "dihasilkan oleh cas yang bergerak",
    body: `
      <p class="lede"><b>Medan magnet</b> <b>B</b> dihasilkan oleh cas bergerak: arus, atau elektron berputar di dalam magnet. Ia diukur dalam tesla (1 T = 10<sup>4</sup> gauss).</p>
      <p>Di luar magnet, garis medan bergerak dari U ke S; di dalam, dari S kembali ke U, jadi setiap garis bertaut dengan dirinya. Tiada monopol magnet (potong satu dan anda mendapat dua magnet), jadi menerusi mana-mana permukaan tertutup</p>
      <div class="eq">${tex(String.raw`\oint \vec{B}\cdot d\vec{A} = 0`)}</div>
      <p>Magnet ${f(M.MAG.L * 100, 0)} cm ini dilukis seperti yang dibayangkan Ampère, iaitu lembaran arus di sekeliling sisinya. Setiap garis dijejak daripada hasil tambah Biot–Savart bagi arus itu.</p>
      <div class="charts">${chart({ ...R.magnet, xlabel: "x di sepanjang paksi (cm)", ylabel: "B (mT)", label: "Medan di sepanjang paksi magnet", vlines: [[-10, 'S'], [10, 'N']],
        series: [{ pts: curve(x => M.magnetB([x / 100, 0, 0])[0] * 1000, -40, 40, 120) }] })}</div>
      <p class="hintline">Klik magnet untuk melihat kotak tertutup di sekeliling hujung U. Satu petak grid ialah 10 cm.</p>`,
    cam: { target: [STATIONS.magnet, 2.0, 0], az: -18, el: 20, dist: 20 }, lit: 'magnet', scene: 'magnet', look: {},
    fig: "Garis keluar dari U dan masuk semula ke S",
  },
  {
    kicker: '14.1', title: "Daya magnet", sub: "F = qv × B",
    body: `
      <p class="lede">Medan magnet hanya menolak cas yang <b>bergerak</b>, dan ke sisi: pada sudut tegak terhadap <b>v</b> dan <b>B</b>.</p>
      <div class="eq">${tex(String.raw`\vec{F} = q\,\vec{v}\times\vec{B},\quad F = qvB\sin\theta`)}</div>
      <p><b>Petua tangan kanan:</b> ibu jari sepanjang <b>v</b>, jari telunjuk sepanjang <b>B</b>; jari tengah memberi <b>F</b> pada cas +, terbalik untuk cas −. Jika bergerak sepanjang <b>B</b>, tiada daya.</p>
      <p><b>F</b> ⊥ <b>v</b> sentiasa, jadi <b>B</b> <b>tidak melakukan kerja</b>: ia membelokkan cas tetapi tidak pernah melajukannya. Dengan <b>E</b> juga, <b>F</b> = <i>q</i><b>E</b> + <i>q</i><b>v</b> × <b>B</b> (daya Lorentz).</p>
      <div class="charts">${chart({ ...R.rhr, xlabel: "θ antara v dan B (°)", ylabel: "F (10⁻¹⁴ N)", cursor: 'rhr', label: "Daya melawan sudut", series: [{ pts: curve(d => M.RHR.Fmax * Math.sin(d * Math.PI / 180) / 1e-14, 0, 180) }] })}</div>
      <p class="hintline">Klik untuk memecahkan <b>v</b> sepanjang dan melintangi <b>B</b>. <i>v</i> = ${sci(M.RHR.v, 1)} m/s, <i>B</i> = ${f(M.RHR.B)} T; <b>F</b> ialah 1.5 petak pada ${sci(M.RHR.Fmax, 1)} N.</p>`,
    cam: { target: [STATIONS.rhr, 1.9, 0], az: -36, el: 22, dist: 17 }, lit: 'rhr', scene: 'rhr', look: {},
    fig: "Proton dan elektron, halaju sama",
  },
  {
    kicker: '14.2', title: "Bergerak membulat dalam medan", sub: "r = mv/qB",
    body: `
      <p class="lede">Melintangi <b>B</b> seragam, daya kekal pada sudut tegak terhadap halaju. Ia ialah daya memusat: cas bergerak membulat pada laju malar.</p>
      <div class="eq">${tex(String.raw`qvB = \frac{mv^2}{r}\quad\Rightarrow\quad r = \frac{mv}{qB},\quad \omega = \frac{qB}{m}`)}</div>
      <p>Dua proton bermula dari rehat melalui 50 V dan 200 V (50 eV dan 200 eV, dengan ${tex.inline(String.raw`q\,\Delta V = \tfrac12 mv^2`)}). Tenaga empat kali ganda, laju dua kali ganda, jejari dua kali ganda: ${f(M.CYC.r[0] * 100)} dan ${f(M.CYC.r[1] * 100)} cm.</p>
      <p>Namun ${tex.inline(String.raw`T = \frac{2\pi m}{qB} = ${f(M.CYC.T * 1e6, 3)}\ \mu\text{s}`)} untuk kedua-duanya, jadi mereka bertemu di permulaan setiap pusingan. <b>Siklotron</b> menggunakan ini, menendang proton merentasi celah pada ${f(M.CYC.f / 1e6)} MHz.</p>
      <div class="charts">${chart({ ...R.cyclo, xlabel: "v (10⁵ m/s)", ylabel: "r (cm)", label: "Jejari melawan laju", series: [{ pts: curve(v => M.MP * v * 1e5 / (M.QE * M.CYC.B) * 100, 0, 2.5) }],
        marks: M.CYC.v.map((v, i) => [v / 1e5, M.CYC.r[i] * 100, `${M.CYC.dV[i]} V`]) })}</div>
      <p class="hintline">Klik untuk melihat daya dan jejari. <i>B</i> = ${f(M.CYC.B)} T, ke bawah. Satu petak grid ialah 1 cm; masa berjalan ${slow(M.CYC.show / M.CYC.T)}× lebih perlahan.</p>`,
    cam: { target: [STATIONS.cyclo, 0.8, 0], az: -14, el: 40, dist: 17 }, lit: 'cyclo', scene: 'cyclo', look: {},
    fig: "Laju dua kali ganda, jejari dua kali ganda, tempoh sama",
  },
  {
    kicker: '14.3', title: "E dan B bersilang", sub: "pemilih halaju",
    body: `
      <p class="lede"><b>E</b> di antara plat menolak proton ke arah plat − dengan <i>qE</i>. <b>B</b> masuk ke dalam halaman menolaknya kembali dengan <i>qvB</i>. Keduanya terbatal pada satu laju:</p>
      <div class="eq">${tex(String.raw`qE = qvB\quad\Rightarrow\quad v = \frac{E}{B}`)}</div>
      <p>Di sini <i>E</i> = ${f(M.SEL.E, 0)} V/m dan <i>B</i> = ${f(M.SEL.B, 3)} T, jadi ${sci(M.SEL.v0, 1)} m/s bergerak lurus. Lebih perlahan, <i>qE</i> menang dan ia membelok ke bawah; lebih laju, <i>qvB</i> menang dan ia membelok ke atas.</p>
      <p><b>Kesan Hall</b> ialah keseimbangan yang sama dalam wayar: cas terkumpul pada satu tepi sehingga <i>qE</i> = <i>qv</i><sub>d</sub><i>B</i>, meninggalkan ${tex.inline(String.raw`\Delta V_H = v_dBd = \frac{IBd}{nqA}`)}.</p>
      <div class="charts">${chart({ ...R.selector, zero: true, xlabel: "v (10⁵ m/s)", ylabel: "qvB − qE, ke atas (10⁻¹⁶ N)", label: "Daya bersih melawan laju",
        series: [{ pts: curve(v => M.QE * (v * 1e5 * M.SEL.B - M.SEL.E) / 1e-16, 0, 2) }], marks: M.SEL.k.map((k, i) => [k, M.QE * M.SEL.E * (k - 1) / 1e-16, ['0.8', 'E/B', '1.25'][i], i === 1 ? -26 : 6, i === 1 ? -8 : 14]) })}</div>
      <p class="hintline">Klik untuk melihat <i>q</i><b>E</b> dan <i>q</i><b>v</b> × <b>B</b> pada setiap proton. Satu petak grid ialah 1 cm.</p>`,
    cam: { target: [STATIONS.selector + 0.4, 2.5, 0], az: -22, el: 13, dist: 31 }, lit: 'selector', scene: 'selector', look: {},
    fig: "Hanya v = E/B yang lulus lurus",
  },
  {
    kicker: '14.4', title: "Daya pada arus", sub: "dan tork pada gelung",
    body: `
      <p class="lede">Arus ialah banyak cas bergerak. Dengan <i>I</i> = <i>nqAv</i><sub>d</sub>, daya pada cas <i>nqAL</i> dalam wayar menjadi</p>
      <div class="eq">${tex(String.raw`\vec{F} = I\,\vec{L}\times\vec{B}`)}</div>
      <p>Pada gelung dalam medan seragam, daya sisi berjumlah sifar, tetapi dua sisi tegak menolak ke arah bertentangan sepanjang garis yang berbeza. Ia memutar gelung:</p>
      <div class="eq">${tex(String.raw`\vec{\tau} = \vec{\mu}\times\vec{B},\quad \vec{\mu} = I\vec{A}`)}</div>
      <p>Seperti <i>U</i> = −<b>p</b> · <b>E</b> untuk dwikutub cas, <i>U</i> = −<b>μ</b> · <b>B</b>: terendah sepanjang <b>B</b> (stabil), tertinggi berlawanan dengannya (tidak stabil). Di sini μ = ${f(M.LOOP.mu, 2)} A·m².</p>
      <div class="charts">${chart({ ...R.loop, zero: true, xlabel: "θ antara μ dan B (°)", ylabel: "τ (N·m), U (J)", cursor: 'loop', label: "Tork dan tenaga melawan sudut",
        series: [{ pts: curve(d => M.LOOP.tmax * Math.sin(d * Math.PI / 180), 0, 180), tag: [80, M.LOOP.tmax, 'τ'] }, { cls: 'trend', pts: curve(M.loopU, 0, 180), tag: [150, M.loopU(150), 'U'] }] })}</div>
      <p class="hintline">Gelung diputar perlahan melalui setiap sudut. Klik padanya untuk melihat daya pada setiap sisi (4 petak setiap N).</p>`,
    cam: { target: [STATIONS.loop, 2.3, 0], az: -32, el: 16, dist: 20 }, lit: 'loop', scene: 'loop', look: {},
    fig: `${f(M.LOOP.a * 100, 0)} × ${f(M.LOOP.b * 100, 0)} cm, ${f(M.LOOP.I, 1)} A, B = ${f(M.LOOP.B)} T`,
  },
  {
    kicker: '14.5', title: "Hukum Ampère", sub: "B di sekeliling dawai panjang",
    body: `
      <p class="lede">Di sekeliling wayar panjang, garis medan ialah bulatan: ibu jari sepanjang <i>I</i>, jari melengkung mengikut <b>B</b>.</p>
      <div class="eq">${tex(String.raw`\oint \vec{B}\cdot d\vec{s} = \mu_0 I_\text{enc}`)}</div>
      <p>Pada bulatan, <b>B</b> ∥ d<b>s</b>, <i>B</i> malar: <i>B</i>(2π<i>r</i>) = μ<sub>0</sub><i>I</i>, jadi ${tex.inline(String.raw`B = \frac{\mu_0 I}{2\pi r}`)}. Di dalam wayar tebal, ${tex.inline(String.raw`B = \frac{\mu_0 Ir}{2\pi a^2}`)}.</p>
      <p>Melalui segi empat tepat, tambah jalur-jalurnya: ${tex.inline(String.raw`\int_a^{a+c} \frac{\mu_0 I}{2\pi r}\,b\,dr`)}, atau</p>
      <div class="eq">${tex(String.raw`\Phi = \frac{\mu_0 Ib}{2\pi}\ln\left(\frac{a + c}{a}\right)`)}</div>
      <div class="charts">${chart({ ...R.ampere, xlabel: "r (cm)", ylabel: "B (μT)", cursor: 'ampere', label: "Medan melawan jarak daripada wayar tebal", vlines: [[1, 'a']],
        series: [{ pts: curve(r => M.ampereB(r / 100) * 1e6, 0, 15, 150) }] })}</div>
      <p class="hintline">Klik wayar untuk d<b>s</b>, segi empat tepat untuk jalurnya. <b>B</b>: 0.8 petak setiap 100 μT.</p>`,
    cam: { target: [STATIONS.ampere + 0.7, 3.3, 0], az: 34, el: 21, dist: 24 }, lit: 'ampere', scene: 'ampere', look: {},
    fig: `${f(M.AMP.I, 0)} A ke atas sepanjang wayar panjang`,
  },
  {
    kicker: '14.6', title: "Biot–Savart", sub: "menjumlahkan setiap bahagian",
    body: `
      <p class="lede">Tanpa simetri, tambah medan setiap bahagian d<b>l</b> wayar, seperti hukum Coulomb menambah bahagian-bahagian cas. <b>r̂</b> menuju dari d<b>l</b> ke P:</p>
      <div class="eq">${tex(String.raw`d\vec{B} = \frac{\mu_0 I}{4\pi}\,\frac{d\vec{l}\times\hat{r}}{r^2}`)}</div>
      <p>Pada paksi gelung, setiap d<b>l</b> ⊥ <b>r</b>. Bahagian sisi d<b>B</b> terbatal di sekeliling gelung; bahagian sepanjang paksi (${tex.inline(String.raw`\cos\theta = \frac{R}{r}`)}) bertambah:</p>
      <div class="eq">${tex(String.raw`B = \frac{\mu_0 IR^2}{2(R^2 + z^2)^{3/2}}`)}</div>
      <p>Di pusat, ${tex.inline(String.raw`\frac{\mu_0 I}{2R} = ${uT(M.RING.Bc)}\ \mu\text{T}`)}. Jauh dari gelung, ${tex.inline(String.raw`\frac{\mu_0 IR^2}{2z^3}`)}: ${tex.inline(String.raw`\frac{1}{z^3}`)} bagi dwikutub.</p>
      <div class="charts">${chart({ ...R.ring, xlabel: "z di sepanjang paksi (cm)", ylabel: "B (μT)", cursor: 'ring', label: "Medan di sepanjang paksi gelung",
        series: [{ cls: 'trend', pts: curve(z => M.ringFar(z / 100) * 1e6, 12, 36), tag: [24, 13, 'μ₀IR²/2z³'] }, { pts: curve(z => M.ringAxis(z / 100) * 1e6, 0, 36) }] })}</div>
      <p class="hintline">Klik gelung untuk melihat ${M.RING.pieces} bahagian d<b>l</b> dan d<b>B</b> masing-masing (dilukis 5× lebih panjang). <b>B</b>: 1 petak setiap 20 μT.</p>`,
    cam: { target: [STATIONS.ring + 1.0, 2.5, 0], az: -38, el: 14, dist: 22 }, lit: 'ring', scene: 'ring', look: {},
    fig: `R = ${f(M.RING.R * 100, 0)} cm, I = ${f(M.RING.I, 0)} A`,
  },
  {
    kicker: '14.7', title: "Dawai selari", sub: "arus sama arah saling menarik",
    body: `
      <p class="lede">Setiap wayar berada dalam medan wayar yang lain, jadi setiap satu mengalami <b>F</b> = <i>I</i> <b>L</b> × <b>B</b>.</p>
      <div class="eq">${tex(String.raw`B_1 = \frac{\mu_0 I_1}{2\pi d}\quad\Rightarrow\quad \frac{F}{L} = \frac{\mu_0 I_1 I_2}{2\pi d}`)}</div>
      <p>Dengan ${f(M.WIRES.I, 0)} A dalam setiap satu, berjarak ${f(M.WIRES.d * 100, 0)} cm, itu ialah ${f(M.WIRES.FL * 1000)} mN per meter. Arus yang <b>sama</b> arah saling menarik; arah <b>bertentangan</b> saling menolak, bertentangan dengan cas.</p>
      <p>Garis medan menunjukkannya. Arus yang sama arah terbatal di antara wayar (<i>B</i> = 0 di tengah) dan garis luar membungkus kedua-duanya. Arus bertentangan memadatkan medan di antara keduanya.</p>
      <div class="charts">${chart({ ...R.wires, xlabel: "d (cm)", ylabel: "F/L (mN/m)", label: "Daya per panjang melawan jarak pemisahan",
        series: [{ pts: curve(d => M.MU0 * M.WIRES.I ** 2 / (2 * Math.PI * d / 100) * 1000, 2, 40) }], marks: [[M.WIRES.d * 100, M.WIRES.FL * 1000, `${f(M.WIRES.FL * 1000)} mN/m`]] })}</div>
      <p class="hintline">Klik sepasang wayar untuk melihat medan yang dialami setiap wayar daripada yang lain. Daya: 2 petak setiap mN/m.</p>`,
    cam: { target: [(STATIONS.same + STATIONS.opposite) / 2, 2.0, 0], az: -10, el: 30, dist: 34 }, lit: 'same', scene: 'wires', look: {},
    fig: "Arah sama, kemudian arah bertentangan",
  },
  {
    kicker: '14.8', title: "Solenoid", sub: "dan toroid: medan seragam",
    body: `
      <p class="lede">Susun banyak gelung: medannya bertambah di dalam dan hampir terbatal di luar. Itulah <b>solenoid</b>.</p>
      <p>Ambil segi empat tepat yang separuh di dalam. Hanya sisi dalamnya yang diambil kira (<b>B</b> ⊥ d<b>s</b> pada hujung, <i>B</i> ≈ 0 di luar), jadi <i>BL</i> = μ<sub>0</sub><i>NI</i>. Dengan ${tex.inline(String.raw`n = \frac{N}{L}`)} lilitan per meter:</p>
      <div class="eq">${tex(String.raw`B = \mu_0 nI\qquad\text{toroid: } B = \frac{\mu_0 NI}{2\pi r}`)}</div>
      <p>Di sini μ<sub>0</sub><i>nI</i> = ${uT(M.SOL.B)} μT; hasil tambah Biot–Savart memberi ${uT(SOLC)} μT, kerana gegelung ini hanya sepanjang ${f(M.SOL.L / M.SOL.R, 1)} jejari. Jika dibengkokkan menjadi gelang, ia ialah <b>toroid</b>: <i>B</i>(2π<i>r</i>) = μ<sub>0</sub><i>NI</i> di dalam, dan 0 di dalam lubang dan di luar.</p>
      <div class="charts">${chart({ ...R.solenoid, xlabel: "x di sepanjang paksi (cm)", ylabel: "B (μT)", label: "Medan di sepanjang paksi solenoid", vlines: [[-20, 'end'], [20, 'end']],
        series: [{ cls: 'trend', pts: [[-20, M.SOL.B * 1e6], [20, M.SOL.B * 1e6]], tag: [-6, M.SOL.B * 1e6 + 6, 'μ₀nI'] }, { pts: curve(x => M.solB([x / 100, 0, 0])[0] * 1e6, -40, 40, 100) }] })}</div>
      <p class="hintline">Klik solenoid untuk melihat segi empat tepat Ampere, klik toroid untuk melihat dalamnya. <b>B</b>: 1 petak setiap 100 μT.</p>`,
    cam: { target: [(STATIONS.solenoid + STATIONS.toroid) / 2 - 0.4, 1.8, 0], az: -10, el: 30, dist: 31 }, lit: 'solenoid', scene: 'solenoid', look: {},
    fig: `${M.SOL.N} lilitan dan ${M.TOR.N} lilitan, ${f(M.SOL.I, 1)} A`,
  },
];

// ---------- click a scene: what it breaks into ----------
const deg = Math.PI / 180;
export const PLATES = {
  magnet: { text: `Magnet dipudarkan supaya garis di dalamnya kelihatan, dan kotak tertutup diletakkan di sekeliling hujung U. Garis keluar melalui muka luar kotak, dan garis yang sama masuk kembali melalui muka yang memotong magnet. Keluar dan masuk terbatal: tiada kutub yang bersendirian.`,
    facts: () => [["fluks keluar", `${sci(MAGFLUX.out)} Wb`], ["fluks masuk", `${sci(MAGFLUX.in)} Wb`], ["jumlah ∮B·dA", `${f(Math.abs(MAGFLUX.total / MAGFLUX.out) * 100, 3)}% daripada fluks keluar: 0`], ["B di pusat", `${f(BC * 1000, 0)} mT`]] },
  rhr: { text: `<b>v</b> terpecah kepada bahagian sepanjang <b>B</b> dan bahagian melintangnya (kelabu). Hanya bahagian melintang yang mengalami daya: <i>F</i> = <i>qv</i><sub>⊥</sub><i>B</i> = <i>qvB</i> sin θ. <b>F</b> adalah ⊥ kepada <b>v</b> dan <b>B</b>. Elektron, yang bercas negatif, ditolak ke arah bertentangan.`,
    facts: s => { const d = M.rhrAngle(s.clock), v = M.RHR.v; return [['θ', `${f(d, 0)}°`], ["v selari B", `${sci(Math.max(Math.abs(v * Math.cos(d * deg)), 1), 2)} m/s`], ["v serenjang B", `${sci(Math.max(v * Math.sin(d * deg), 1), 2)} m/s`], ["F = qv⊥B", `${sci(Math.max(M.RHR.Fmax * Math.sin(d * deg), 1e-30), 2)} N`], ["kerja yang dilakukan oleh F", '0']]; } },
  cyclo: { text: `Daya (merah) menuju ke pusat setiap bulatan, ⊥ kepada <b>v</b>, jadi lajunya tidak pernah berubah. Proton yang lebih laju memerlukan bulatan yang lebih besar, tetapi melengkapkannya dalam masa yang sama.`,
    facts: s => { const t = M.cycTime(s.clock) % M.CYC.T; return [["t dalam satu pusingan ini", `${f(t * 1e6, 3)} μs daripada ${f(M.CYC.T * 1e6, 3)} μs`], ["F pada proton 50 V", `${sci(M.QE * M.CYC.v[0] * M.CYC.B)} N`], ["F pada proton 200 V", `${sci(M.QE * M.CYC.v[1] * M.CYC.B)} N`], ["ω = qB/m", `${sci(M.CYC.omega)} rad/s`]]; } },
  selector: { text: `Pada setiap proton di antara plat: <i>q</i><b>E</b> ke bawah, sama untuk semua, dan <i>q</i><b>v</b> × <b>B</b> ke atas, bertambah dengan laju. Hasil tambahnya (merah) sifar hanya untuk ${tex.inline(String.raw`v = \frac{E}{B}`)}. Hanya <b>E</b> melakukan kerja, jadi proton yang perlahan bertambah laju ketika jatuh ke arah plat −.`,
    facts: () => [["qE (ketiga-tiganya)", `${sci(M.QE * M.SEL.E)} N`], ["qvB pada 0.8 E/B", `${sci(0.8 * M.QE * M.SEL.E)} N`], ["qvB pada E/B", `${sci(M.QE * M.SEL.E)} N`], ["qvB pada 1.25 E/B", `${sci(1.25 * M.QE * M.SEL.E)} N`]] },
  loop: { text: `<b>F</b> = <i>I</i> <b>L</b> × <b>B</b> pada setiap sisi. <b>F</b><sub>1</sub> dan <b>F</b><sub>3</sub> pada sisi menegak sentiasa <i>IbB</i>, tetapi bertindak pada garis yang berbeza, jadi ia memutar. <b>F</b><sub>2</sub> dan <b>F</b><sub>4</sub>, atas dan bawah, sama besar dan bertentangan arah pada garis yang sama: ia hanya meregang atau memampat gelung. Wayar yang bengkok tidak berbeza: separuh bulatan berjejari <i>R</i> mengalami ∫<i>I</i> d<b>s</b> × <b>B</b> = 2<i>IRB</i>, sama seperti perentas lurusnya.`,
    facts: s => { const d = M.loopAngle(s.clock), S = M.loopSides(d); return [['θ', `${f(d, 0)}°`], ["F₁, F₃ (sisi tegak)", `${f(M.len(S[0].F), 3)} N setiap satu`], ["F₂, F₄ (atas, bawah)", `${f(M.len(S[1].F), 3)} N setiap satu`], ['ΣF', "0 N"], ["τ = μB sin θ", `${f(M.len(M.loopTorque(d)), 4)} N·m`]]; } },
  ampere: { text: `Bulatan Ampere dipotong kepada bahagian d<b>s</b>. Pada setiap bahagian <b>B</b> searah dengan d<b>s</b> dan sama besar, jadi ${tex.inline(String.raw`\oint \vec{B}\cdot d\vec{s}`)} ialah <i>B</i> × 2π<i>r</i> sahaja. Apabila bulatan membesar, <i>B</i> mengecil sepadan: jumlahnya kekal μ<sub>0</sub><i>I</i>.`,
    facts: s => { const r = M.ampR(s.clock), B = M.ampereB(r); return [['r', `${f(r * 100, 1)} cm`], ['B', `${uT(B)} μT`], ['2πr', `${f(2 * Math.PI * r * 100, 1)} cm`], ["B · 2πr", `${sci(B * 2 * Math.PI * r)} T·m`], ['μ₀I', `${sci(M.MU0 * M.AMP.I)} T·m`]]; } },
  flux: { text: `Segi empat tepat dipotong kepada ${M.FLUX.strips} jalur berlebar d<i>r</i>. <i>B</i> hampir malar merentasi setiap jalur, jadi fluks setiap jalur ialah <i>B</i>(<i>r</i>) <i>b</i> d<i>r</i>. Jalur yang dekat membawa paling banyak. Menjumlahkannya ialah kamiran.`,
    facts: () => { const s = M.fluxStrips(); return [...s.map((x, i) => [`jalur ${i + 1} (r ${f((M.FLUX.a + (i + 0.5) * M.FLUX.c / M.FLUX.strips) * 100, 1)} cm)`, `${f(x * 1e9, 0)} nWb`]), ['sum', `${f(s.reduce((a, b) => a + b, 0) * 1e9, 0)} nWb`], ["(μ₀Ib/2π) ln((a+c)/a)", `${f(M.FLUX.phi * 1e9, 0)} nWb`]]; } },
  ring: { text: `Dua belas bahagian d<b>l</b> pada gelung, masing-masing dengan d<b>B</b> di P (kelabu). Setiap d<b>B</b> ⊥ kepada d<b>l</b> dan <b>r</b>, jadi bersama-sama ia membentuk kon. Sekeliling gelung, bahagian sisi saling membatalkan secara berpasangan, dan bahagian di sepanjang paksi bertambah menjadi <b>B</b>.`,
    facts: s => { const z = M.ringZ(s.clock), p = M.ringPieces(z), one = M.len(p[0].dB); return [['z', `${f(z * 100, 1)} cm`], ["setiap |dB|", `${f(one * 1e6, 2)} μT`], ["setiap satu di sepanjang paksi", `${f(p[0].dB[0] * 1e6, 2)} μT`], [`hasil tambah ${p.length}`, `${uT(p.reduce((a, q) => a + q.dB[0], 0))} μT`], ['μ₀IR²/2(R²+z²)^{3/2}', `${uT(M.ringAxis(z))} μT`]]; } },
  same: { text: `Pada wayar 2, medan wayar 1 <b>B</b><sub>1</sub> berarah ⊥ kepada wayar. <i>I</i><sub>2</sub><b>L</b> × <b>B</b><sub>1</sub> menuju ke wayar 1. Perkara yang sama berlaku sebaliknya, satu pasangan yang sama besar dan bertentangan arah.`,
    facts: () => [["B₁ pada dawai 2", `${uT(M.ampereB(M.WIRES.d))} μT`], ["F/L pada setiap wayar", `${f(M.WIRES.FL * 1000)} mN/m`], ["B di tengah-tengah", '0'], ['direction', "ke arah satu sama lain"]] },
  opposite: { text: `Songsangkan <i>I</i><sub>2</sub> dan <i>I</i><sub>2</sub><b>L</b> × <b>B</b><sub>1</sub> turut tersongsang: wayar saling menolak. Di antara kedua-duanya, kedua-dua medan kini bertambah.`,
    facts: () => [["B₁ pada dawai 2", `${uT(M.ampereB(M.WIRES.d))} μT`], ["F/L pada setiap wayar", `${f(M.WIRES.FL * 1000)} mN/m`], ["B di tengah-tengah", `${uT(2 * M.ampereB(M.WIRES.d / 2))} μT`], ['direction', 'apart']] },
  solenoid: { text: `Lilitan dipudarkan untuk menunjukkan medan di dalam: hampir seragam, hampir selari. Segi empat tepat Ampere yang bergaris putus mengelilingi ${M.rectTurns()} lilitan. Hanya sisinya di sepanjang paksi menyumbang kepada ${tex.inline(String.raw`\oint \vec{B}\cdot d\vec{s}`)}.`,
    facts: () => { const L = 2 * M.SOL_RECT.h, N = M.rectTurns(); return [["bilangan lilitan terlingkung N", `${N}`], ["sisi dalam, L", `${f(L * 100, 0)} cm`], ["μ₀NI / L", `${uT(M.MU0 * N * M.SOL.I / L)} μT`], ["∮B·ds, dijumlahkan daripada model", `${sci(M.lineIntegral(M.solB, M.rectPath(M.SOL_RECT.h, M.SOL_RECT.Y, 200)))} T·m`], ['μ₀NI', `${sci(M.MU0 * N * M.SOL.I)} T·m`]]; } },
  toroid: { text: `Lilitan dipudarkan. Bulatan bergaris putus bergerak dari lubang, melalui teras, ke luar. Anak panah <b>B</b>nya muncul hanya apabila ia berada di dalam belitan, yang mengelilingi kesemua ${M.TOR.N} lilitan sekali.`,
    facts: s => { const r = M.torR(s.clock); return [['r', `${f(r * 100, 1)} cm`], ["arus terlingkung", r > M.TOR.R0 - M.TOR.a && r < M.TOR.R0 + M.TOR.a ? `NI = ${f(M.TOR.N * M.TOR.I, 0)} A` : '0'], ['μ₀NI/2πr', `${uT(M.torIdeal(r))} μT`], ["daripada model", `${uT(M.len(M.torB([r, 0, 0])))} μT`]]; } },
};
