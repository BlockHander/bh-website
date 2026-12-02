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
    kicker: "Bab 1", title: "Vektor daya", sub: "apakah daya itu, dan bagaimana daya ditambah",
    body: `
      <p class="lede"><b>Statik</b> ialah kajian tentang jasad yang tidak memecut: jambatan, kren, rak, tulang. Setiap masalah di dalamnya berpunca daripada satu tuntutan: daya pada jasad mestilah seimbang.</p>
      <p>Jadi pertama sekali, apakah daya itu. Daya ialah <b>vektor</b>: ia mempunyai <b>magnitud</b> (sekuat mana, dalam newton), <b>arah</b> (sudut, atau garis tempat ia bertindak) dan <b>titik tindakan</b> (tempat ia bertindak pada jasad).</p>
      <p>Skalar, seperti jisim atau panjang, hanya mempunyai saiz. Dua skalar ditambah seperti nombor; dua daya tidak. Tarikan 300 N dan tarikan 400 N boleh menjadi apa sahaja daripada 100 N hingga 700 N, bergantung pada sudut antara keduanya.</p>
      <p>Dalam rajah, satu daya ${M.EYE.F} N menarik bolt bermata sementara arahnya berayun daripada ${M.EYE.a0}° kepada ${M.EYE.a1}°, diukur lawan arah jam daripada paksi <i>x</i>. Magnitud tidak pernah berubah; kesannya pada bolt yang berubah.</p>`,
    cam: cam('eyebolt', 1.3), lit: 'eyebolt', scene: 'eyebolt', look: {},
    fig: "Satu daya pada bolt bermata",
  },
  {
    kicker: '1.1', title: "Hukum segi empat selari", sub: "menambah dua daya",
    body: `
      <p class="lede">Dua daya yang bertindak pada satu titik ditambah sebagai pepenjuru segi empat selari yang dibentuknya. Pepenjuru itu ialah <b>paduan</b> <b>F</b><sub>R</sub>.</p>
      <p>Separuh segi empat selari ialah segi tiga: gelongsorkan <b>F</b><sub>2</sub> supaya pangkalnya berada pada hujung <b>F</b><sub>1</sub> (hujung ke pangkal), dan <b>F</b><sub>R</sub> bermula dari pangkal pertama hingga hujung terakhir. Kemudian dua hukum segi tiga memberikan jawapan:</p>
      <div class="eq">${tex(String.raw`F_R^2 = F_1^2 + F_2^2 - 2F_1F_2\cos\phi`)}</div>
      <div class="eq">${tex(String.raw`\frac{F_2}{\sin\alpha} = \frac{F_R}{\sin\phi}`)}</div>
      <p>dengan φ ialah sudut segi tiga antara dua sisi, di sini 180° − ${P.between}° = ${P.inner}°.</p>
      ${tbl(['', 'magnitude', 'direction'], [["<b>F</b><sub>1</sub>", `${P.F1} N`, `${P.a1}°`], ["<b>F</b><sub>2</sub>", `${P.F2} N`, `${P.a2}°`], ["<b>F</b><sub>R</sub>", `${f(P.R)} N`, `${f(P.aR)}°`]])}
      <p>Hukum sinus meletakkan <b>F</b><sub>R</sub> ${f(P.alpha)}° selepas <b>F</b><sub>1</sub>, jadi pada ${P.a1}° + ${f(P.alpha)}° = ${f(P.aR)}°. Perhatikan ${f(P.R)} N kurang daripada ${P.F1} + ${P.F2} = ${P.F1 + P.F2} N: daya yang bersudut sebahagiannya saling menentang.</p>`,
    cam: cam('parallelogram', 1.5, { dx: -0.4 }), lit: 'parallelogram', scene: 'parallelogram', look: {},
    fig: "Hukum segi empat selari",
  },
  {
    kicker: '1.2', title: "Komponen segi empat tepat", sub: "satu daya sebagai dua",
    body: `
      <p class="lede">Sebarang daya dalam satah boleh digantikan dengan dua <b>komponen</b> berserenjang yang jika ditambah memberikan daya itu semula: <b>F</b> = <i>F</i><sub>x</sub><b>i</b> + <i>F</i><sub>y</sub><b>j</b>.</p>
      <p>Dengan sudut θ daripada paksi <i>x</i>, <i>F</i><sub>x</sub> = <i>F</i> cos θ dan <i>F</i><sub>y</sub> = <i>F</i> sin θ. Lukisan sering memberikan segi tiga cerun dan bukan sudut, dan ketika itu trigonometri tidak diperlukan: setiap komponen ialah daya didarab sisinya per hipotenus.</p>
      <p>Daya ${C.F} N ini bergerak sepanjang cerun ${C.rise}-${C.run}-${C.hyp}:</p>
      <div class="eq">${tex(String.raw`F_x = 500\left(\tfrac{4}{5}\right) = 400\ \text{N}, \quad F_y = 500\left(\tfrac{3}{5}\right) = 300\ \text{N}`)}</div>
      <p>Semak: √(${f(C.Fx, 0)}² + ${f(C.Fy, 0)}²) = ${f(Math.hypot(C.Fx, C.Fy), 0)} N, dan sudutnya ialah tan⁻¹(3/4) = ${f(C.a, 2)}°.</p>
      <p>Tanda komponen menyatakan arahnya: daya yang menuju ke kiri mempunyai <i>F</i><sub>x</sub> negatif. Simpan tanda itu dalam nombor, bukan dalam gambar yang akan anda lupakan.</p>`,
    cam: cam('components', 1.3, { dx: -0.2 }), lit: 'components', scene: 'components', look: {},
    fig: "Daya 500 N dan komponennya",
  },
  {
    kicker: '1.3', title: "Menambah banyak daya", sub: "jumlahkan komponen",
    body: `
      <p class="lede">Bagi tiga daya atau lebih, segi empat selari menjadi meletihkan. Uraikan setiap daya kepada komponen, tambah bahagian <i>x</i>, tambah bahagian <i>y</i>, dan bina semula satu paduan.</p>
      ${tbl(['force', "<i>F</i><sub>x</sub> (N)", "<i>F</i><sub>y</sub> (N)"], [
        ...M.SUM.map(s => [`${s.name} = ${s.F} N`, f(s.x), f(s.y)]),
        ["<b>jumlah</b>", `<b>${f(M.SUMX)}</b>`, `<b>${f(M.SUMY)}</b>`]])}
      <p><b>F</b><sub>3</sub> menuju ke bawah dan ke kanan sepanjang cerun 12-5-13, jadi bahagiannya ialah 260(12/13) = 240 N dan −260(5/13) = −100 N.</p>
      <div class="eq">${tex(String.raw`F_R = \sqrt{(\Sigma F_x)^2 + (\Sigma F_y)^2}, \quad \theta = \tan^{-1}\frac{\Sigma F_y}{\Sigma F_x}`)}</div>
      <p>Jadi <i>F</i><sub>R</sub> = ${f(M.SUMR)} N pada ${f(M.SUMA)}° di atas paksi <i>x</i>. Dalam rajah, daya-daya digelongsorkan hujung ke pangkal dan paduan merah menutup poligon: jawapan yang sama, dilukis.</p>`,
    cam: cam('sum', 1.4, { dx: -0.2 }), lit: 'sum', scene: 'sum', look: {},
    fig: "Tiga daya ditambah hujung ke pangkal",
  },
  {
    kicker: '1.4', title: "Vektor Cartes dalam 3D", sub: "tiga komponen dan tiga sudut",
    body: `
      <p class="lede">Dalam ruang, daya mempunyai tiga komponen, <b>F</b> = <i>F</i><sub>x</sub><b>i</b> + <i>F</i><sub>y</sub><b>j</b> + <i>F</i><sub>z</sub><b>k</b>, iaitu tepi sebuah kotak yang pepenjurunya ialah daya itu.</p>
      <p>Arahnya diberikan oleh <b>sudut arah koordinat</b> α, β, γ yang dibentuknya dengan paksi +<i>x</i>, +<i>y</i> dan +<i>z</i>. Kosinusnya ialah bahagian vektor unit <b>u</b> = <b>F</b>/<i>F</i>, jadi ia berkait antara satu sama lain:</p>
      <div class="eq">${tex(String.raw`\cos^2\alpha + \cos^2\beta + \cos^2\gamma = 1`)}</div>
      <p>Daya ${CA.F} N ini mempunyai α = ${CA.alpha}° dan β = ${CA.beta}°. Maka cos²γ = 1 − 0.25 − 0.5 = 0.25, jadi cos γ = ±0.5; ia menuju ke atas, jadi γ = ${f(CA.gamma, 0)}°.</p>
      ${tbl(['component', 'value'], [["<i>F</i><sub>x</sub> = <i>F</i> cos α", `${f(CA.Fx)} N`], ["<i>F</i><sub>y</sub> = <i>F</i> cos β", `${f(CA.Fy)} N`], ["<i>F</i><sub>z</sub> = <i>F</i> cos γ", `${f(CA.Fz)} N`]])}
      <p>Statik melukis <i>z</i> ke atas, seperti di sini. Menambah daya 3D berlaku tepat seperti dalam 1.3, dengan lajur ketiga.</p>`,
    cam: cam('cartesian', 1.0, { az: -32, el: 18, dist: 11 }), lit: 'cartesian', scene: 'cartesian', look: {},
    fig: "Daya 900 N dan kotak komponennya",
  },
  {
    kicker: '1.5', title: "Daya sepanjang satu garis", sub: "vektor kedudukan dan F = F u",
    body: `
      <p class="lede">Kabel dan topang menarik sepanjang panjangnya sendiri. Apabila lukisan memberikan dua titik dan bukan sudut, tulis daya sebagai magnitudnya didarab vektor unit sepanjang garis itu.</p>
      <p>Kabel penahan bermula dari puncak tiang ${PL.A[2]} m, A (${PL.A.join(', ')}) m, ke sauh B (${PL.B.join(', ')}) m, dan menarik dengan ${f(PL.F / 1000)} kN. <b>Vektor kedudukan</b> dari A ke B ialah kepala tolak pangkal:</p>
      <div class="eq">${tex(String.raw`\mathbf r_{AB} = \{4\,\mathbf i + 4\,\mathbf j - 7\,\mathbf k\}\ \text{m}`)}</div>
      <div class="eq">${tex(String.raw`r_{AB} = \sqrt{4^2+4^2+7^2} = 9\ \text{m}`)}</div>
      <p>Bahagikan dengan panjang untuk mendapat vektor unit, dan darabkan dengan daya:</p>
      <div class="eq">${tex(String.raw`\mathbf F = 1800\left(\tfrac{4}{9}\mathbf i + \tfrac{4}{9}\mathbf j - \tfrac{7}{9}\mathbf k\right)\ \text{N}`)}</div>
      <div class="eq">${tex(String.raw`\mathbf F = \{800\,\mathbf i + 800\,\mathbf j - 1400\,\mathbf k\}\ \text{N}`)}</div>
      <p>Kabel menarik puncak tiang ke arah sauh: ke luar, ke sisi dan ke bawah. Bahagian ke bawah ${f(-PL.Fv[2], 0)} N itulah sebabnya tiang berpenahan memerlukan asas yang kukuh.</p>`,
    cam: cam('cable', 1.4, { az: -30, el: 12, dist: 12 }), lit: 'cable', scene: 'cable', look: {},
    fig: "Kabel penahan dari tiang ke sauhnya",
  },
  {
    kicker: '1.6', title: "Hasil darab titik", sub: "berapa banyak daya yang bertindak sepanjang satu garis",
    body: `
      <p class="lede"><b>Hasil darab titik</b> dua vektor, <b>A</b> · <b>B</b> = <i>A</i><sub>x</sub><i>B</i><sub>x</sub> + <i>A</i><sub>y</sub><i>B</i><sub>y</sub> + <i>A</i><sub>z</sub><i>B</i><sub>z</sub> = <i>AB</i> cos θ, memberikan dua perkara yang diperlukan statik: sudut antara dua garis, dan bahagian daya sepanjang satu garis.</p>
      <p>Daya <b>F</b> = {${D.F.map(c => f(c, 0)).join(', ')}} N bertindak pada paip yang bergerak sepanjang (${D.u.join(', ')}), jadi vektor unitnya ialah <b>u</b> = (2/7, 3/7, 6/7). Bahagian sepanjang paip:</p>
      <div class="eq">${tex(String.raw`F_\parallel = \mathbf F\cdot\mathbf u = \tfrac{300(2) - 200(3) + 600(6)}{7}`)}</div>
      <div class="eq">${tex(String.raw`F_\parallel = \tfrac{3600}{7} = 514.3\ \text{N}`)}</div>
      <p>Magnitud daya ialah √(300² + 200² + 600²) = ${f(D.Fm, 0)} N, jadi sudut antara daya dan paip ialah cos⁻¹(${f(D.par)}/${f(D.Fm, 0)}) = ${f(D.theta)}°, dan bahagian melintangnya ialah √(${f(D.Fm, 0)}² − ${f(D.par)}²) = ${f(D.perp)} N.</p>
      <p>Bahagian sepanjang paip menariknya memanjang; bahagian melintang membengkokkannya. Bab 3 menggunakan hasil darab yang sama untuk mencari momen pada suatu paksi.</p>`,
    cam: cam('dot', 2.0, { dx: -0.2, az: -26, el: 14, dist: 11 }), lit: 'dot', scene: 'dot', look: {},
    fig: "Daya yang diproyeksikan pada paip",
  },
];

export const PLATES = {
  eyebolt: { text: `Satu daya, tiga perkara untuk diketahui: ${M.EYE.F} N, sudutnya daripada paksi <i>x</i>, dan bolt bermata tempat ia bertindak. Hanya sudut yang berubah di sini.`,
    facts: s => { const a = M.eyeAt(M.T(s, 'eyebolt')), [x, y] = M.polar(M.EYE.F, a); return [['magnitude', `${M.EYE.F} N`], ['direction', `${f(a)}°`], ["<i>F</i><sub>x</sub>", `${f(x)} N`], ["<i>F</i><sub>y</sub>", `${f(y)} N`]]; } },
  parallelogram: { text: "Dua daya pada satu titik, dan paduannya: pepenjuru segi empat selari yang dibentuknya, atau sisi ketiga segi tiga hujung ke pangkal.",
    facts: () => [["<i>F</i><sub>1</sub>", `${P.F1} N pada ${P.a1}°`], ["<i>F</i><sub>2</sub>", `${P.F2} N pada ${P.a2}°`], ["<i>F</i><sub>R</sub>", `${f(P.R)} N pada ${f(P.aR)}°`]] },
  components: { text: "Daya itu dan dua komponen berserenjang yang jika ditambah memberikan daya itu semula. Pada cerun 3-4-5, ia ialah 4/5 dan 3/5 daripada daya.",
    facts: () => [["<i>F</i>", `${C.F} N`], ["<i>F</i><sub>x</sub> = <i>F</i>(4/5)", `${f(C.Fx, 0)} N`], ["<i>F</i><sub>y</sub> = <i>F</i>(3/5)", `${f(C.Fy, 0)} N`], ['angle', `${f(C.a, 2)}°`]] },
  sum: { text: "Tiga daya pada plat gusset, digelongsorkan hujung ke pangkal. Paduan menutup poligon; komponennya ialah hasil tambah komponen daya-daya itu.",
    facts: () => [["Σ<i>F</i><sub>x</sub>", `${f(M.SUMX)} N`], ["Σ<i>F</i><sub>y</sub>", `${f(M.SUMY)} N`], ["<i>F</i><sub>R</sub>", `${f(M.SUMR)} N`], ['direction', `${f(M.SUMA)}°`]] },
  cartesian: { text: "Daya dalam ruang ialah pepenjuru kotak yang dibentuk oleh tiga komponennya. Kosinus sudut arahnya ialah bahagian vektor unitnya.",
    facts: () => [["α, β, γ", `${CA.alpha}°, ${CA.beta}°, ${f(CA.gamma, 0)}°`], ["<i>F</i><sub>x</sub>", `${f(CA.Fx)} N`], ["<i>F</i><sub>y</sub>", `${f(CA.Fy)} N`], ["<i>F</i><sub>z</sub>", `${f(CA.Fz)} N`]] },
  cable: { text: "Daya kabel pada tiang menuju dari A ke B. Vektor unitnya ialah r<sub>AB</sub> dibahagi panjang kabel.",
    facts: () => [["<b>r</b><sub>AB</sub>", `(${PL.r.join(', ')}) m`], ['length', `${f(PL.L, 0)} m`], ["<b>F</b>", `(${PL.Fv.map(c => f(c, 0)).join(', ')}) N`]] },
  dot: { text: "Daya itu terbahagi kepada bahagian sepanjang paip (F · u) dan bahagian melintangnya. Kedua-duanya berserenjang dan jika ditambah memberikan F semula.",
    facts: () => [["<i>F</i>", `${f(D.Fm, 0)} N`], ["sepanjang paip", `${f(D.par)} N`], ["melintangnya", `${f(D.perp)} N`], ['angle', `${f(D.theta)}°`]] },
};
