// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { AT } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 2) => (x < -0.5 * 10 ** -n ? '−' : '') + Math.abs(x).toFixed(n);
const rows = (head, list) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${list.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const pt = (x, y) => `(${[x, y].map(v => (v < 0 ? '−' : '') + Math.abs(v)).join(', ')})`;
// a camera on scene k, looking at math point (x, y, z): world X = x, Y = z, Z = −y
const cam = (k, [x, y, z], az = 135, el = 24, dist = 19) => ({ target: [AT[k][0] + x, z, -y], az, el, dist });

export const PAGES = [
  {
    kicker: "Bab 4", title: "Gradien dan optimasi", sub: "ke mana arah naik, dan di mana puncaknya",
    body: `
      <p class="lede">Berdiri di lereng bukit, kamu bisa melangkah ke arah mana saja, dan setiap arah punya kemiringannya sendiri. Satu vektor, yaitu <b>gradien</b>, memuat semua kemiringan itu sekaligus.</p>
      <p>Gambar berdiri di (1, 1) pada bukit dari Bab 3. Saat arah biru berputar di lantai, garis singgung merah menunjukkan seberapa curam bukit naik atau turun ke arah itu. Kemiringannya paling curam ke atas ketika panah biru sejajar dengan gradien.</p>
      <p>Separuh kedua bab ini memakai gradien untuk mencari titik tertinggi dan terendah sebuah permukaan. Di dalam suatu daerah, cari tempat gradien bernilai nol. Pada batas atau di bawah kendala, pakai <b>pengali Lagrange</b>.</p>`,
    cam: cam('dir', [0.6, 0.6, 1.4], 140, 26, 18), lit: 'dSlope', look: {}, scene: 'dir',
    fig: "Kemiringan ke segala arah",
  },
  {
    kicker: '4.1', title: "Turunan berarah", sub: "kemiringan ke arah mana pun",
    body: `
      <p class="lede">Turunan parsial memberikan kemiringan ke arah timur dan ke arah utara. Untuk vektor satuan <b>u</b> = ⟨<i>a</i>, <i>b</i>⟩ yang mengarah ke arah lain, kemiringannya adalah <b>turunan berarah</b>:</p>
      <div class="eq">${tex(String.raw`D_{\mathbf u}f = f_x a + f_y b = \nabla f \cdot \mathbf u`)}</div>
      <p>Di (1, 1), ∇<i>f</i> = ⟨−1/4, −3/4⟩. Menghadap timur laut, <b>u</b> = ⟨1, 1⟩/√2:</p>
      <div class="eq">${tex(String.raw`D_{\mathbf u}f = \frac{-\tfrac14 - \tfrac34}{\sqrt2} = -\frac1{\sqrt2} \approx ${f(M.U45, 3)}`)}</div>
      <p>Menghadap ⟨3, 4⟩/5 memberikan −3/20 − 3/5 = ${f(M.U34)}. Arahnya harus berupa vektor <i>satuan</i>. Jika tidak, jawabannya terskala oleh panjangnya.</p>
      <p>Karena ∇<i>f</i> · <b>u</b> = |∇<i>f</i>| cos θ, kemiringan terbesar, |∇<i>f</i>| = √10/4 ≈ ${f(M.GN, 3)}, terjadi ketika <b>u</b> searah ∇<i>f</i>. Nilai paling negatif terjadi saat menghadap arah berlawanan, dan nol pada sudut siku-siku terhadap ∇<i>f</i>, sepanjang kurva ketinggian. Angka pada tampilan mengikuti kemiringan saat arah berputar satu putaran penuh.</p>`,
    cam: cam('dir', [0.6, 0.6, 1.4], 155, 20, 16), lit: 'dU', look: {}, scene: 'dir',
    fig: "D_u f = ∇f · u",
  },
  {
    kicker: '4.2', title: "Gradien", sub: "pendakian tercuram, memotong kurva ketinggian",
    body: `
      <p class="lede"><b>Gradien</b> mengumpulkan turunan-turunan parsial menjadi satu vektor di lantai:</p>
      <div class="eq">${tex(String.raw`\nabla f = \langle f_x,\ f_y\rangle = \left\langle -\frac x2 + \frac y4,\ -y + \frac x4 \right\rangle`)}</div>
      <p>Dua fakta mengikuti dari 4.1. ∇<i>f</i> mengarah ke tempat <i>f</i> bertambah paling cepat, dan panjangnya adalah laju tercepat itu. Dan ∇<i>f</i> <b>tegak lurus terhadap kurva ketinggian</b> yang melalui titik itu, karena sepanjang kurva ketinggian laju perubahannya nol.</p>
      <p>Pada peta, panah gradien merah memotong setiap kontur biru secara tegak lurus. Panah paling panjang di tempat kontur berdesakan. Bola tinta mengikutinya mendaki dari (1.8, −1.6) dan melengkung menuju puncak. Itulah lintasan yang akan ditempuh air dalam arah sebaliknya.</p>
      <p>Pada tiga peubah, ∇<i>F</i> tegak lurus terhadap <b>permukaan ketinggian</b> <i>F</i>(<i>x</i>, <i>y</i>, <i>z</i>) = <i>k</i>, sehingga menjadi vektor normal bagi bidang singgung. Untuk bola <i>x</i>² + <i>y</i>² + <i>z</i>² = 9 di (2, 2, 1), ∇<i>F</i> = ⟨4, 4, 2⟩, dan bidang singgungnya 2<i>x</i> + 2<i>y</i> + <i>z</i> = 9.</p>`,
    cam: cam('grad', [0, 0, 0], 150, 58, 16), lit: 'gField', look: {}, scene: 'grad',
    fig: "Medan gradien di atas peta kontur",
  },
  {
    kicker: '4.3', title: "Ekstrem lokal dan titik pelana", sub: "uji turunan kedua",
    body: `
      <p class="lede">Pada maksimum atau minimum lokal yang mulus, permukaannya datar, sehingga kedua turunan parsial bernilai 0. Titik-titik itu, tempat ∇<i>f</i> = <b>0</b>, adalah <b>titik kritis</b>. Untuk</p>
      <div class="eq">${tex(String.raw`g(x, y) = \frac{x^3 - 3x - y^3 + 3y}{4}`)}</div>
      <p><i>g<sub>x</sub></i> = (3<i>x</i>² − 3)/4 dan <i>g<sub>y</sub></i> = (3 − 3<i>y</i>²)/4 bernilai nol di <i>x</i> = ±1, <i>y</i> = ±1: empat titik kritis. <b>Uji turunan kedua</b> memilahnya menggunakan <i>D</i> = <i>f<sub>xx</sub></i><i>f<sub>yy</sub></i> − <i>f<sub>xy</sub></i>²:</p>
      ${rows(['point', "<i>D</i>", "<i>f<sub>xx</sub></i>", 'type'], M.CRIT.map(c => [pt(c.x, c.y), f(c.D), f(c.fxx, 1), c.kind]))}
      <p>Jika <i>D</i> &gt; 0 titiknya adalah maksimum (<i>f<sub>xx</sub></i> &lt; 0) atau minimum (<i>f<sub>xx</sub></i> &gt; 0). Jika <i>D</i> &lt; 0 titiknya adalah <b>titik pelana</b>, naik ke satu arah dan turun ke arah lain. Jika <i>D</i> = 0 ujinya tidak menyimpulkan apa-apa.</p>
      <p>Cincin-cincin kecil menunjukkannya. Cincin di sekitar maksimum tetap berada di bawah pusatnya, dan cincin di sekitar minimum tetap di atas. Cincin di sekitar pelana naik dan turun dua kali setiap putaran.</p>`,
    cam: cam('crit', [0, 0, 0], 135, 30, 17), lit: 'cSad1', look: {}, scene: 'crit',
    fig: "Sebuah puncak, sebuah lubang, dan dua pelana",
  },
  {
    kicker: '4.4', title: "Ekstrem mutlak", sub: "pada daerah tertutup dan terbatas",
    body: `
      <p class="lede">Pada daerah yang <b>tertutup</b> (termasuk tepinya) dan <b>terbatas</b>, fungsi kontinu selalu mencapai maksimum mutlak dan minimum mutlak. Itulah <b>teorema nilai ekstrem</b>. Kandidatnya adalah titik kritis di dalam dan titik terbaik pada tepi.</p>
      <p>Ambil <i>h</i> = <i>x</i>² + 2<i>y</i>² − 2<i>x</i> pada cakram <i>x</i>² + <i>y</i>² ≤ 4.</p>
      <p><b>Di dalam</b>: <i>h<sub>x</sub></i> = 2<i>x</i> − 2 = 0 dan <i>h<sub>y</sub></i> = 4<i>y</i> = 0 memberikan (1, 0), tempat <i>h</i> = −1.</p>
      <p><b>Pada tepi</b>: <i>y</i>² = 4 − <i>x</i>², sehingga <i>h</i> = 8 − <i>x</i>² − 2<i>x</i> untuk −2 ≤ <i>x</i> ≤ 2. Turunannya −2<i>x</i> − 2 bernilai 0 di <i>x</i> = −1, tempat <i>h</i> = 9. Ujung-ujung selang memberikan <i>h</i>(2, 0) = 0 dan <i>h</i>(−2, 0) = 8.</p>
      ${rows(['candidate', '(1, 0)', '(−1, ±√3)', '(2, 0)', '(−2, 0)'], [["<i>h</i>", '−1', '9', '0', '8']])}
      <p>Nilai terbesar adalah 9 di (−1, ±√3), pada tepi. Yang terkecil adalah −1 di (1, 0), di dalam. Titik yang berlari mengelilingi tepi gambar naik dan turun melewati semua nilai pada tepi.</p>`,
    cam: cam('abs', [0, 0, 1.2], 125, 22, 19), lit: 'aEdge', look: {}, scene: 'abs',
    fig: "Terendah di dalam, tertinggi di tepi",
  },
  {
    kicker: '4.5', title: "Pengali Lagrange", sub: "titik terbaik pada suatu kendala",
    body: `
      <p class="lede">Untuk membuat <i>f</i>(<i>x</i>, <i>y</i>) sebesar mungkin sambil tetap berada pada kurva <i>g</i>(<i>x</i>, <i>y</i>) = <i>k</i>, berjalanlah sepanjang kurva dan perhatikan kurva ketinggian <i>f</i> yang kamu lintasi. Di titik terbaik kamu berhenti memotongnya: kurva ketinggian hanya <b>menyentuh</b> kendala. Kurva yang bersinggungan memiliki normal yang sejajar, sehingga</p>
      <div class="eq">${tex(String.raw`\nabla f = \lambda\,\nabla g, \qquad g(x, y) = k`)}</div>
      <p>Maksimumkan <i>f</i> = <i>xy</i> pada lingkaran <i>x</i>² + <i>y</i>² = 2. Maka ⟨<i>y</i>, <i>x</i>⟩ = λ⟨2<i>x</i>, 2<i>y</i>⟩, sehingga <i>y</i> = 2λ<i>x</i> dan <i>x</i> = 2λ<i>y</i>. Keduanya bersama-sama memaksa <i>x</i>² = <i>y</i>². Dengan kendala, <i>x</i>² = <i>y</i>² = 1:</p>
      ${rows(['point', '(1, 1), (−1, −1)', '(1, −1), (−1, 1)'], [["<i>xy</i>", "maksimum 1", "minimum −1"], ['λ', '1/2', '−1/2']])}
      <p>Pada gambar, ∇<i>f</i> merah dan ∇<i>g</i> biru berkeliling di lingkaran. Keduanya sejajar tepat di tempat lingkaran menyentuh hiperbola merah <i>xy</i> = ±1, yaitu kurva ketinggian <i>f</i> yang dicapainya pada nilai-nilai ekstremnya.</p>
      <p>λ memiliki arti: ia adalah laju perubahan nilai terbaik ketika nilai kendala <i>k</i> berubah.</p>`,
    cam: cam('lagr', [0, 0, 0], 150, 48, 16), lit: 'lGrads', look: {}, scene: 'lagr',
    fig: "∇f sejajar ∇g",
  },
];

export const PLATES = {
  dSurf: { text: "Bukit pada Bab 3, dan titik (1, 1, 2.5) tempat kita berdiri.", facts: () => [['f(1, 1)', '2.5'], ["∇f(1, 1)", '⟨−0.25, −0.75⟩']] },
  dU: { text: "Vektor satuan u di lantai, berputar satu putaran penuh. Setiap arah punya kemiringannya sendiri.", facts: s => [['u', `⟨${f(Math.cos(s.dir))}, ${f(Math.sin(s.dir))}⟩`]] },
  dSlope: { text: "Garis singgung bukit ke arah u. Kemiringannya D_u f = ∇f · u, di antara −|∇f| dan |∇f|.", facts: s => [["D_u f", f(M.DU(s.dir), 3)], ["terbesar yang mungkin", f(M.GN, 3)]] },
  dGrad: { text: "∇f(1, 1) = ⟨−1/4, −3/4⟩, digambar dua kali panjangnya. Menghadap ke arah ini, kemiringannya paling curam, √10/4.", facts: () => [['|∇f|', f(M.GN, 4)], ['direction', `${f(M.UPHILL * 180 / Math.PI, 1)}° dari +x`]] },
  gMap: { text: "Kurva-kurva ketinggian bukit pada ketinggian 0.5 sampai 2.5, dilihat dari atas.", facts: () => [['top', '(0, 0)']] },
  gField: { text: "Gradien di setiap titik kisi, digambar dengan 0.6 panjangnya. Mengarah lurus ke atas bukit, memotong setiap kurva ketinggian pada sudut siku-siku, dan nol hanya di puncak.", facts: () => [["∇f(1, 1)", '⟨−0.25, −0.75⟩'], ["∇f(0, 0)", '⟨0, 0⟩']] },
  gClimb: { text: "Lintasan yang selalu menuju searah ∇f. Ia memotong setiap kurva ketinggian pada sudut siku-siku dan berakhir di puncak, tempat ∇f = 0.", facts: s => [['progress', `${f(100 * s.grad, 0)}%`]] },
  cSurf: { text: "g(x, y) = (x³ − 3x − y³ + 3y)/4, dipotong pada −1.6 ≤ z ≤ 1.6. Gradiennya nol di empat titik.", facts: () => [['g_x', "(3x² − 3)/4"], ['g_y', "(3 − 3y²)/4"]] },
  cMax: { text: "Maksimum lokal: D > 0 dan g_xx < 0. Setiap titik di dekatnya lebih rendah; cincin di sekitarnya tetap di bawah.", facts: () => [['g(−1, 1)', '1'], ['D', '2.25']] },
  cMin: { text: "Minimum lokal: D > 0 dan g_xx > 0. Cincin di sekitarnya tetap di atas.", facts: () => [['g(1, −1)', '−1'], ['D', '2.25']] },
  cSad1: { text: "Pelana: D < 0. Sepanjang x permukaan melengkung ke atas (g_xx > 0), sepanjang y melengkung ke bawah (g_yy < 0). Cincin naik dan turun dua kali setiap putaran.", facts: () => [['g(1, 1)', '0'], ['D', '−2.25']] },
  cSad2: { text: "Pelana yang lain, di (−1, −1): di sini permukaan melengkung ke bawah sepanjang x dan ke atas sepanjang y.", facts: () => [['g(−1, −1)', '0'], ['D', '−2.25']] },
  aSurf: { text: "h(x, y) = x² + 2y² − 2x di atas cakram berjari-jari 2, digambar dengan sepertiga tingginya.", facts: () => [['h_x', "2x − 2"], ['h_y', '4y']] },
  aEdge: { text: "Tepi cakram, diangkat ke permukaan. Di sana h = 8 − x² − 2x, fungsi satu peubah.", facts: s => { const x = M.HR * Math.cos(s.abs), y = M.HR * Math.sin(s.abs); return [['point', `(${f(x)}, ${f(y)})`], ['h', f(M.Hf(x, y))]]; } },
  aMin: { text: "Satu-satunya titik kritis di dalam cakram, dan titik terendah dari semuanya.", facts: () => [['(1, 0)', "h = −1"]] },
  aMax: { text: "Titik-titik tertinggi, pada tepi tempat 8 − x² − 2x mencapai puncak di x = −1. Tidak ada titik kritis di dalam yang bisa menemukannya.", facts: () => [['(−1, ±√3)', "h = 9"]] },
  lSurf: { text: "z = xy, sebuah pelana. Tanpa kendala ia sama sekali tidak punya maksimum.", facts: () => [['∇(xy)', "⟨y, x⟩"]] },
  lCon: { text: "Kendala x² + y² = 2 di lantai, dan diangkat ke permukaan. Kurva yang terangkat naik dua kali dan turun dua kali.", facts: s => [["xy di sini", f(Math.cos(s.lagr) * Math.sin(s.lagr) * 2)]] },
  lLevel: { text: "Hiperbola xy = 1 dan xy = −1. Masing-masing menyentuh lingkaran di dua titik, yaitu ekstrem berkendala.", facts: () => [['max', "1 di (1, 1), (−1, −1)"], ['min', "−1 di (1, −1), (−1, 1)"]] },
  lGrads: { text: "∇f (merah, skala 0.75) dan ∇g (biru, skala 0.3) di titik yang berkeliling lingkaran. Di tempat keduanya sejajar, ∇f = λ∇g.", facts: s => { const t = s.lagr, x = M.LR * Math.cos(t), y = M.LR * Math.sin(t); return [['∇f', `⟨${f(y)}, ${f(x)}⟩`], ['∇g', `⟨${f(2 * x)}, ${f(2 * y)}⟩`]]; } },
};
