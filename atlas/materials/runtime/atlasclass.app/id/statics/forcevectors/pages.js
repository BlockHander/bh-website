// Chapter 1 of Statics, page by page: force vectors (after the order of a first engineering-mechanics course:
// scalars and vectors, the parallelogram law, components, Cartesian vectors, position vectors, the dot product).
// Text on the left page; on the right, the camera, the lit scene and what is shown. Numbers from model.js.
import * as M from './model.js';
import { STATIONS } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 1) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const P = M.PAR, C = M.CMP, CA = M.CART, PL = M.POLE, D = M.DOT;
const cam = (k, y, o = {}) => ({ target: [STATIONS[k] + (o.dx ?? 0), y, o.dz ?? 0], az: o.az ?? -8, el: o.el ?? 8, dist: o.dist ?? 13 });
const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;

export const PAGES = [
  {
    kicker: "Bab 1", title: "Vektor gaya", sub: "apa itu gaya, dan bagaimana gaya dijumlahkan",
    body: `
      <p class="lede"><b>Statika</b> adalah ilmu tentang benda-benda yang tidak mengalami percepatan: jembatan, derek, rak, tulang. Setiap soal di dalamnya bermuara pada satu tuntutan: gaya-gaya pada benda harus seimbang.</p>
      <p>Jadi pertama-tama, apa itu gaya. Gaya adalah sebuah <b>vektor</b>: ia memiliki <b>besar</b> (seberapa kuat, dalam newton), <b>arah</b> (sebuah sudut, atau garis tempat ia bekerja), dan <b>titik tangkap</b> (tempat ia bekerja pada benda).</p>
      <p>Skalar, seperti massa atau panjang, hanya memiliki besar. Dua skalar dijumlahkan seperti bilangan biasa; dua gaya tidak. Tarikan 300 N dan tarikan 400 N dapat berjumlah apa saja dari 100 N sampai 700 N, bergantung pada sudut di antara keduanya.</p>
      <p>Pada gambar, satu gaya ${M.EYE.F} N menarik sebuah baut cincin sementara arahnya berayun dari ${M.EYE.a0}° ke ${M.EYE.a1}°, diukur berlawanan arah jarum jam dari sumbu <i>x</i>. Besarnya tidak pernah berubah; pengaruhnya pada baut yang berubah.</p>`,
    cam: cam('eyebolt', 1.3), lit: 'eyebolt', scene: 'eyebolt', look: {},
    fig: "Satu gaya pada baut cincin",
  },
  {
    kicker: '1.1', title: "Hukum jajaran genjang", sub: "menjumlahkan dua gaya",
    body: `
      <p class="lede">Dua gaya yang bekerja di satu titik dijumlahkan sebagai diagonal jajaran genjang yang dibentuknya. Diagonal itu adalah <b>resultan</b> <b>F</b><sub>R</sub>.</p>
      <p>Setengah jajaran genjang adalah sebuah segitiga: geser <b>F</b><sub>2</sub> sehingga pangkalnya berada di ujung <b>F</b><sub>1</sub> (ujung ke pangkal), dan <b>F</b><sub>R</sub> membentang dari pangkal pertama ke ujung terakhir. Lalu dua hukum segitiga memberikan jawabannya:</p>
      <div class="eq">${tex(String.raw`F_R^2 = F_1^2 + F_2^2 - 2F_1F_2\cos\phi`)}</div>
      <div class="eq">${tex(String.raw`\frac{F_2}{\sin\alpha} = \frac{F_R}{\sin\phi}`)}</div>
      <p>dengan φ adalah sudut segitiga di antara kedua sisi, di sini 180° − ${P.between}° = ${P.inner}°.</p>
      ${tbl(['', 'magnitude', 'direction'], [["<b>F</b><sub>1</sub>", `${P.F1} N`, `${P.a1}°`], ["<b>F</b><sub>2</sub>", `${P.F2} N`, `${P.a2}°`], ["<b>F</b><sub>R</sub>", `${f(P.R)} N`, `${f(P.aR)}°`]])}
      <p>Aturan sinus menempatkan <b>F</b><sub>R</sub> sebesar ${f(P.alpha)}° setelah <b>F</b><sub>1</sub>, jadi pada ${P.a1}° + ${f(P.alpha)}° = ${f(P.aR)}°. Perhatikan ${f(P.R)} N lebih kecil dari ${P.F1} + ${P.F2} = ${P.F1 + P.F2} N: gaya-gaya yang membentuk sudut sebagian saling melawan.</p>`,
    cam: cam('parallelogram', 1.5, { dx: -0.4 }), lit: 'parallelogram', scene: 'parallelogram', look: {},
    fig: "Hukum jajaran genjang",
  },
  {
    kicker: '1.2', title: "Komponen siku-siku", sub: "satu gaya menjadi dua",
    body: `
      <p class="lede">Setiap gaya pada bidang datar dapat digantikan oleh dua <b>komponen</b> yang saling tegak lurus dan jika dijumlahkan kembali menghasilkan gaya itu: <b>F</b> = <i>F</i><sub>x</sub><b>i</b> + <i>F</i><sub>y</sub><b>j</b>.</p>
      <p>Dengan sudut θ dari sumbu <i>x</i>, <i>F</i><sub>x</sub> = <i>F</i> cos θ dan <i>F</i><sub>y</sub> = <i>F</i> sin θ. Gambar sering memberikan segitiga kemiringan, bukan sudut, dan trigonometri tidak diperlukan: tiap komponen adalah gaya dikali sisinya per sisi miring.</p>
      <p>Gaya ${C.F} N ini bekerja sepanjang kemiringan ${C.rise}-${C.run}-${C.hyp}:</p>
      <div class="eq">${tex(String.raw`F_x = 500\left(\tfrac{4}{5}\right) = 400\ \text{N}, \quad F_y = 500\left(\tfrac{3}{5}\right) = 300\ \text{N}`)}</div>
      <p>Periksa: √(${f(C.Fx, 0)}² + ${f(C.Fy, 0)}²) = ${f(Math.hypot(C.Fx, C.Fy), 0)} N, dan sudutnya tan⁻¹(3/4) = ${f(C.a, 2)}°.</p>
      <p>Tanda sebuah komponen menyatakan arahnya: gaya yang menunjuk ke kiri memiliki <i>F</i><sub>x</sub> negatif. Simpan tanda itu di dalam angka, bukan pada gambar yang akan kamu lupakan.</p>`,
    cam: cam('components', 1.3, { dx: -0.2 }), lit: 'components', scene: 'components', look: {},
    fig: "Gaya 500 N dan komponen-komponennya",
  },
  {
    kicker: '1.3', title: "Menjumlahkan banyak gaya", sub: "jumlahkan komponen-komponennya",
    body: `
      <p class="lede">Untuk tiga gaya atau lebih, jajaran genjang menjadi merepotkan. Uraikan setiap gaya menjadi komponen, jumlahkan bagian <i>x</i>, jumlahkan bagian <i>y</i>, lalu susun kembali satu resultan.</p>
      ${tbl(['force', "<i>F</i><sub>x</sub> (N)", "<i>F</i><sub>y</sub> (N)"], [
        ...M.SUM.map(s => [`${s.name} = ${s.F} N`, f(s.x), f(s.y)]),
        ["<b>jumlah</b>", `<b>${f(M.SUMX)}</b>`, `<b>${f(M.SUMY)}</b>`]])}
      <p><b>F</b><sub>3</sub> mengarah ke bawah dan ke kanan sepanjang kemiringan 12-5-13, sehingga bagian-bagiannya 260(12/13) = 240 N dan −260(5/13) = −100 N.</p>
      <div class="eq">${tex(String.raw`F_R = \sqrt{(\Sigma F_x)^2 + (\Sigma F_y)^2}, \quad \theta = \tan^{-1}\frac{\Sigma F_y}{\Sigma F_x}`)}</div>
      <p>Jadi <i>F</i><sub>R</sub> = ${f(M.SUMR)} N pada ${f(M.SUMA)}° di atas sumbu <i>x</i>. Pada gambar, gaya-gaya digeser ujung ke pangkal dan resultan merah menutup poligonnya: jawaban yang sama, digambar.</p>`,
    cam: cam('sum', 1.4, { dx: -0.2 }), lit: 'sum', scene: 'sum', look: {},
    fig: "Tiga gaya dijumlahkan ujung ke pangkal",
  },
  {
    kicker: '1.4', title: "Vektor Kartesius dalam 3D", sub: "tiga komponen dan tiga sudut",
    body: `
      <p class="lede">Dalam ruang, sebuah gaya memiliki tiga komponen, <b>F</b> = <i>F</i><sub>x</sub><b>i</b> + <i>F</i><sub>y</sub><b>j</b> + <i>F</i><sub>z</sub><b>k</b>, yaitu rusuk-rusuk sebuah kotak yang diagonalnya adalah gaya itu.</p>
      <p>Arahnya diberikan oleh <b>sudut arah koordinat</b> α, β, γ yang dibentuknya dengan sumbu +<i>x</i>, +<i>y</i>, dan +<i>z</i>. Nilai kosinusnya adalah bagian-bagian vektor satuan <b>u</b> = <b>F</b>/<i>F</i>, sehingga ketiganya saling terkait:</p>
      <div class="eq">${tex(String.raw`\cos^2\alpha + \cos^2\beta + \cos^2\gamma = 1`)}</div>
      <p>Gaya ${CA.F} N ini memiliki α = ${CA.alpha}° dan β = ${CA.beta}°. Maka cos²γ = 1 − 0.25 − 0.5 = 0.25, jadi cos γ = ±0.5; gaya mengarah ke atas, sehingga γ = ${f(CA.gamma, 0)}°.</p>
      ${tbl(['component', 'value'], [["<i>F</i><sub>x</sub> = <i>F</i> cos α", `${f(CA.Fx)} N`], ["<i>F</i><sub>y</sub> = <i>F</i> cos β", `${f(CA.Fy)} N`], ["<i>F</i><sub>z</sub> = <i>F</i> cos γ", `${f(CA.Fz)} N`]])}
      <p>Statika menggambar <i>z</i> ke atas, seperti di sini. Menjumlahkan gaya 3D bekerja persis seperti di 1.3, dengan satu kolom tambahan.</p>`,
    cam: cam('cartesian', 1.0, { az: -32, el: 18, dist: 11 }), lit: 'cartesian', scene: 'cartesian', look: {},
    fig: "Gaya 900 N dan kotak komponennya",
  },
  {
    kicker: '1.5', title: "Gaya sepanjang suatu garis", sub: "vektor posisi dan F = F u",
    body: `
      <p class="lede">Kabel dan batang tekan menarik sepanjang dirinya sendiri. Bila gambar memberikan dua titik, bukan sudut, tuliskan gaya sebagai besarnya dikali vektor satuan sepanjang garis itu.</p>
      <p>Sebuah kabel penahan membentang dari puncak tiang ${PL.A[2]} m, A (${PL.A.join(', ')}) m, ke jangkar B (${PL.B.join(', ')}) m, dan menarik dengan ${f(PL.F / 1000)} kN. <b>Vektor posisi</b> dari A ke B adalah kepala dikurangi pangkal:</p>
      <div class="eq">${tex(String.raw`\mathbf r_{AB} = \{4\,\mathbf i + 4\,\mathbf j - 7\,\mathbf k\}\ \text{m}`)}</div>
      <div class="eq">${tex(String.raw`r_{AB} = \sqrt{4^2+4^2+7^2} = 9\ \text{m}`)}</div>
      <p>Bagi dengan panjangnya untuk mendapat vektor satuan, lalu kalikan dengan gayanya:</p>
      <div class="eq">${tex(String.raw`\mathbf F = 1800\left(\tfrac{4}{9}\mathbf i + \tfrac{4}{9}\mathbf j - \tfrac{7}{9}\mathbf k\right)\ \text{N}`)}</div>
      <div class="eq">${tex(String.raw`\mathbf F = \{800\,\mathbf i + 800\,\mathbf j - 1400\,\mathbf k\}\ \text{N}`)}</div>
      <p>Kabel menarik puncak tiang ke arah jangkar: ke luar, ke samping, dan ke bawah. Bagian ke bawah sebesar ${f(-PL.Fv[2], 0)} N inilah sebabnya tiang berkabel penahan membutuhkan pondasi yang kokoh.</p>`,
    cam: cam('cable', 1.4, { az: -30, el: 12, dist: 12 }), lit: 'cable', scene: 'cable', look: {},
    fig: "Kabel penahan dari tiang ke jangkarnya",
  },
  {
    kicker: '1.6', title: "Hasil kali titik", sub: "berapa bagian gaya yang bekerja sepanjang suatu garis",
    body: `
      <p class="lede"><b>Hasil kali titik</b> dua vektor, <b>A</b> · <b>B</b> = <i>A</i><sub>x</sub><i>B</i><sub>x</sub> + <i>A</i><sub>y</sub><i>B</i><sub>y</sub> + <i>A</i><sub>z</sub><i>B</i><sub>z</sub> = <i>AB</i> cos θ, memberikan dua hal yang dibutuhkan statika: sudut antara dua garis, dan bagian gaya sepanjang suatu garis.</p>
      <p>Gaya <b>F</b> = {${D.F.map(c => f(c, 0)).join(', ')}} N bekerja pada pipa yang membentang sepanjang (${D.u.join(', ')}), sehingga vektor satuannya <b>u</b> = (2/7, 3/7, 6/7). Bagian sepanjang pipa:</p>
      <div class="eq">${tex(String.raw`F_\parallel = \mathbf F\cdot\mathbf u = \tfrac{300(2) - 200(3) + 600(6)}{7}`)}</div>
      <div class="eq">${tex(String.raw`F_\parallel = \tfrac{3600}{7} = 514.3\ \text{N}`)}</div>
      <p>Besar gaya itu √(300² + 200² + 600²) = ${f(D.Fm, 0)} N, sehingga sudut antara gaya dan pipa adalah cos⁻¹(${f(D.par)}/${f(D.Fm, 0)}) = ${f(D.theta)}°, dan bagian yang melintang adalah √(${f(D.Fm, 0)}² − ${f(D.par)}²) = ${f(D.perp)} N.</p>
      <p>Bagian sepanjang pipa menariknya memanjang; bagian yang melintang melenturkannya. Bab 3 memakai hasil kali yang sama untuk mencari momen terhadap sebuah sumbu.</p>`,
    cam: cam('dot', 2.0, { dx: -0.2, az: -26, el: 14, dist: 11 }), lit: 'dot', scene: 'dot', look: {},
    fig: "Gaya yang diproyeksikan pada sebuah pipa",
  },
];

export const PLATES = {
  eyebolt: { text: `Satu gaya, tiga hal yang perlu diketahui: ${M.EYE.F} N, sudutnya dari sumbu <i>x</i>, dan baut cincin tempatnya bekerja. Hanya sudutnya yang berubah di sini.`,
    facts: s => { const a = M.eyeAt(M.T(s, 'eyebolt')), [x, y] = M.polar(M.EYE.F, a); return [['magnitude', `${M.EYE.F} N`], ['direction', `${f(a)}°`], ["<i>F</i><sub>x</sub>", `${f(x)} N`], ["<i>F</i><sub>y</sub>", `${f(y)} N`]]; } },
  parallelogram: { text: "Dua gaya di satu titik, dan resultannya: diagonal jajaran genjang yang dibentuknya, atau sisi ketiga segitiga ujung ke pangkal.",
    facts: () => [["<i>F</i><sub>1</sub>", `${P.F1} N pada ${P.a1}°`], ["<i>F</i><sub>2</sub>", `${P.F2} N pada ${P.a2}°`], ["<i>F</i><sub>R</sub>", `${f(P.R)} N pada ${f(P.aR)}°`]] },
  components: { text: "Gaya dan dua komponen tegak lurus yang jika dijumlahkan menghasilkan gaya itu. Pada kemiringan 3-4-5, besarnya 4/5 dan 3/5 dari gaya.",
    facts: () => [["<i>F</i>", `${C.F} N`], ["<i>F</i><sub>x</sub> = <i>F</i>(4/5)", `${f(C.Fx, 0)} N`], ["<i>F</i><sub>y</sub> = <i>F</i>(3/5)", `${f(C.Fy, 0)} N`], ['angle', `${f(C.a, 2)}°`]] },
  sum: { text: "Tiga gaya pada pelat buhul, digeser ujung ke pangkal. Resultan menutup poligon; komponennya adalah jumlah komponen ketiga gaya itu.",
    facts: () => [["Σ<i>F</i><sub>x</sub>", `${f(M.SUMX)} N`], ["Σ<i>F</i><sub>y</sub>", `${f(M.SUMY)} N`], ["<i>F</i><sub>R</sub>", `${f(M.SUMR)} N`], ['direction', `${f(M.SUMA)}°`]] },
  cartesian: { text: "Gaya dalam ruang adalah diagonal kotak yang dibentuk tiga komponennya. Kosinus sudut arahnya adalah bagian-bagian vektor satuannya.",
    facts: () => [["α, β, γ", `${CA.alpha}°, ${CA.beta}°, ${f(CA.gamma, 0)}°`], ["<i>F</i><sub>x</sub>", `${f(CA.Fx)} N`], ["<i>F</i><sub>y</sub>", `${f(CA.Fy)} N`], ["<i>F</i><sub>z</sub>", `${f(CA.Fz)} N`]] },
  cable: { text: "Gaya kabel pada tiang mengarah dari A ke B. Vektor satuannya adalah r<sub>AB</sub> dibagi panjang kabel.",
    facts: () => [["<b>r</b><sub>AB</sub>", `(${PL.r.join(', ')}) m`], ['length', `${f(PL.L, 0)} m`], ["<b>F</b>", `(${PL.Fv.map(c => f(c, 0)).join(', ')}) N`]] },
  dot: { text: "Gaya terbagi menjadi bagian sepanjang pipa (F · u) dan bagian yang melintang. Keduanya saling tegak lurus dan jika dijumlahkan menghasilkan F.",
    facts: () => [["<i>F</i>", `${f(D.Fm, 0)} N`], ["sepanjang pipa", `${f(D.par)} N`], ["melintang", `${f(D.perp)} N`], ['angle', `${f(D.theta)}°`]] },
};
