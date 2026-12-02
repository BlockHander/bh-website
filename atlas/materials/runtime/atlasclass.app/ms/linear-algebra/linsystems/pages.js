// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every number comes from model.js.
import * as M from './model.js';
import { SPOT } from './world.js';
import { tex } from '../engine/tex.js';

const g = (x, n = 3) => { const r = +x.toFixed(n); return (r < 0 ? '−' : '') + Math.abs(r); };   // trailing zeros dropped
const n = (x, d = 3) => String(+x.toFixed(d) || 0);                                              // a number inside LaTeX
const vec = v => `⟨${v.map(x => g(x)).join(', ')}⟩`;
const NL = String.raw` \\ `;
const cv = v => String.raw`\begin{bmatrix} ${v.map(x => n(x)).join(NL)} \end{bmatrix}`;
const aug = A => String.raw`\left[\begin{array}{rr|r} ${A.map(r => r.map(x => n(x)).join(' & ')).join(NL)} \end{array}\right]`;
// the camera: aimed at a page's sheet (dx, dy from its center), from az/el degrees, dist metres
const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 3 } = {}) => ({ target: [SPOT[k][0] + dx, SPOT[k][1] + dy, 0], az, el, dist: dist * 1.38 });
const P = (k, s) => M.phase(k, s);

export const PAGES = [
  {
    kicker: "Bab 1", title: "Persamaan linear", sub: "garis, satah dan tempat ia bertemu",
    body: `
      <p class="lede">Persamaan linear menjumlahkan anu-anunya, setiap satu didarab dengan suatu nombor, dan menyamakan jumlah itu dengan satu nombor: ${tex.inline(String.raw`2x_1 - x_2 + 5x_3 = 7`)}. Tiada kuasa dua, tiada hasil darab anu, tiada punca kuasa dua. <b>Sistem</b> ialah beberapa persamaan sedemikian yang mesti benar serentak.</p>
      <p>Setiap persamaan dengan tiga anu ialah satah dalam ruang. Rajah menunjukkan tiga satah:</p>
      <div class="eq">${tex(String.raw`\begin{aligned} x_1 + x_2 + x_3 &= ${M.B3[0]} \\ x_1 - x_2 + 2x_3 &= ${M.B3[1]} \\ 2x_1 + x_2 - x_3 &= ${M.B3[2]} \end{aligned}`)}</div>
      <p>Apabila sebelah kanan berubah, satah menggelongsor tanpa berputar, dan titik tempat ketiga-tiganya bertemu bergerak bersamanya. Apabila satah menetap di tempat yang ditentukan oleh persamaan, ia bertemu pada tepat satu titik, ${tex.inline(String.raw`(${M.X3.map(x => n(x)).join(', ')})`)}: semak bahawa ia memenuhi ketiga-tiganya.</p>
      <p>Algebra linear ialah kajian tentang sistem sedemikian, dan tentang vektor dan matriks yang menghuraikannya. Ia berjalan di bawah grafik komputer, penyuaian data, enjin carian, pembelajaran mesin, litar dan mekanik kuantum, kerana begitu banyak masalah yang sama ada linear atau diselesaikan dengan menghampirinya menggunakan sesuatu yang linear.</p>`,
    cam: cam('open', 13, { az: -28, el: 18, dy: 0.6 }), lit: 'oPoint', look: {}, scene: 'open',
    fig: "Tiga satah, satu titik",
  },
  {
    kicker: '1.1', title: "Sistem persamaan linear", sub: "satu penyelesaian, tiada, atau tak terhingga banyak",
    body: `
      <p class="lede"><b>Penyelesaian</b> bagi sesuatu sistem ialah senarai nombor yang menjadikan setiap persamaan benar serentak. <b>Set penyelesaian</b> ialah kesemuanya. Dua sistem adalah <b>setara</b> apabila set penyelesaiannya sama.</p>
      <p>Dengan dua anu, setiap persamaan ialah garis, dan penyelesaian ialah titik pada setiap garis. Dua garis hanya boleh bertemu dalam tiga cara, yang ditunjukkan dari kiri ke kanan dalam rajah:</p>
      <ul>
        <li><b>Sekali.</b> ${tex.inline("x + y = 3")} dan ${tex.inline("x - y = 1")} bersilang pada ${tex.inline(String.raw`(${M.CASE_X.join(', ')})`)}: tepat satu penyelesaian.</li>
        <li><b>Tidak pernah.</b> ${tex.inline("x + y = 3")} dan ${tex.inline("x + y = 1")} selari. Tiada titik yang jumlahnya 3 dan 1 serentak: tiada penyelesaian. Sistem itu <b>tak konsisten</b>.</li>
        <li><b>Di mana-mana.</b> ${tex.inline("2x + 2y = 6")} ialah persamaan pertama digandakan, garis yang sama. Setiap titik padanya ialah penyelesaian: tak terhingga banyak.</li>
      </ul>
      <p>Titik kelabu menunggang garis pertama. Ia menyelesaikan sistem hanya di tempat ia juga terletak pada garis biru.</p>
      <p>Tiga kemungkinan yang sama berlaku bagi sebarang bilangan persamaan dan anu. Sistem linear mempunyai <b>tiada penyelesaian, tepat satu, atau tak terhingga banyak</b>; tidak pernah tepat dua. Jika ada dua, setiap titik pada garis yang melalui keduanya juga ialah penyelesaian.</p>`,
    cam: cam('cases', 22, { az: 4 }), lit: 'c0Sol', look: {}, scene: 'cases',
    fig: "Dua garis bertemu sekali, tidak pernah atau di mana-mana",
  },
  {
    kicker: '1.2', title: "Penurunan baris dan bentuk eselon", sub: "permudahkan persamaan, kekalkan penyelesaian",
    body: `
      <p class="lede">Sistem disimpan sebagai <b>matriks imbuhan</b>nya: pekali, kemudian satu palang, kemudian sebelah kanan. Tiga <b>operasi baris permulaan</b> menukarnya kepada sistem setara: menggantikan satu baris dengan dirinya tambah gandaan baris lain (<b>penggantian</b>), menukar dua baris (<b>pertukaran</b>), dan mendarab satu baris dengan nombor bukan sifar (<b>penskalaan</b>).</p>
      <p>Setiap satu boleh diterbalikkan, dan setiap satu mengekalkan semua penyelesaian, jadi ia boleh digunakan dengan bebas untuk memudahkan. Ambil ${tex.inline("x + 2y = 5")}, ${tex.inline("3x - y = 1")}:</p>
      <div class="eq">${tex(String.raw`\begin{aligned} &${aug(M.AUG)} \\ \xrightarrow{R_2 - 3R_1} &${aug(M.STEP1)} \\ \xrightarrow{-\frac{1}{7}R_2} &${aug(M.STEP2)} \\ \xrightarrow{R_1 - 2R_2} &${aug(M.STEP3)} \end{aligned}`)}</div>
      <p>Matriks terakhir menyatakan ${tex.inline(String.raw`x = ${n(M.ROWX[0])},\ y = ${n(M.ROWX[1])}`)}. Dalam rajah, setiap operasi memutar satu garis, tetapi sentiasa pada titik yang sama (1, 2): baris baharu ialah gabungan baris yang telah dipenuhi oleh (1, 2).</p>
      <p>Matriks berada dalam <b>bentuk eselon</b> apabila sebarang baris yang semuanya sifar berada di bahagian bawah dan unsur bukan sifar pertama setiap baris (<b>pangsi</b>nya) berada di sebelah kanan pangsi di atasnya. Dalam <b>bentuk eselon terturun</b>, setiap pangsi ialah 1 dan merupakan satu-satunya unsur bukan sifar dalam lajurnya. Setiap matriks menurun baris kepada tepat satu bentuk eselon terturun.</p>
      <p>Lajur yang mempunyai pangsi tergolong dalam <b>pemboleh ubah asas</b>; selebihnya ialah <b>pemboleh ubah bebas</b>, yang boleh mengambil sebarang nilai. Sistem konsisten tepat apabila tiada baris yang menurun kepada ${tex.inline(String.raw`[\,0 \ \cdots \ 0 \mid c\,]`)} dengan ${tex.inline(String.raw`c \ne 0`)}; maka ia mempunyai satu penyelesaian jika tiada pemboleh ubah bebas dan tak terhingga banyak jika ada sekurang-kurangnya satu. Prosedur ini ialah <b>penghapusan Gauss</b>, walaupun ahli matematik Cina menggunakannya, pada papan pengiraan, dalam <i>Sembilan Bab tentang Seni Matematik</i> kira-kira dua ribu tahun lalu.</p>`,
    cam: cam('rows', 12.5, { az: -6, dy: 0.4 }), lit: 'rSol', look: {}, scene: 'rows',
    fig: "Operasi baris memutar garis, bukan penyelesaian",
  },
  {
    kicker: '1.3', title: "Persamaan vektor", sub: "sistem yang sama, dibaca menuruni lajurnya",
    body: `
      <p class="lede"><b>Vektor</b> dalam ${tex.inline(String.raw`\mathbb{R}^n`)} ialah senarai <i>n</i> nombor, ditulis sebagai lajur. Vektor ditambah unsur demi unsur dan didarab dengan skalar unsur demi unsur. <b>Gabungan linear</b> ${tex.inline(String.raw`\mathbf{v}_1, \dots, \mathbf{v}_p`)} ialah ${tex.inline(String.raw`c_1\mathbf{v}_1 + \cdots + c_p\mathbf{v}_p`)} bagi suatu pemberat ${tex.inline('c_i')}.</p>
      <p>Sistem pada halaman terakhir meminta pemberat pada lajurnya:</p>
      <div class="eq">${tex(String.raw`x_1${cv(M.A1)} + x_2${cv(M.A2)} = ${cv(M.BV)}`)}</div>
      <p>Dibaca melintang, ini ialah dua persamaan itu lagi. Dibaca sebagai vektor, ia bertanya: berapa banyak ${tex.inline(String.raw`\mathbf{a}_1 = ${cv(M.A1)}`)} dan berapa banyak ${tex.inline(String.raw`\mathbf{a}_2 = ${cv(M.A2)}`)} yang berjumlah <b>b</b>? Rajah menyambung ${tex.inline(String.raw`x_1\mathbf{a}_1`)} dan ${tex.inline(String.raw`x_2\mathbf{a}_2`)} hujung ke pangkal. Dengan pemberat daripada penurunan baris, ${tex.inline(String.raw`x_1 = ${n(M.W[0])}`)} dan ${tex.inline(String.raw`x_2 = ${n(M.W[1])}`)}, ia mendarat tepat pada <b>b</b>:</p>
      <div class="eq">${tex(String.raw`${n(M.W[0])}${cv(M.A1)} + ${n(M.W[1])}${cv(M.A2)} = ${cv(M.add(M.A1, M.scale(2, M.A2)))}`)}</div>
      <p>Dua gambaran bagi satu masalah: <b>gambaran baris</b> (garis bersilang) dan <b>gambaran lajur</b> (anak panah bergabung). Persamaan vektor ${tex.inline(String.raw`x_1\mathbf{a}_1 + \cdots + x_n\mathbf{a}_n = \mathbf{b}`)} mempunyai penyelesaian yang sama dengan sistem yang matriks imbuhannya ialah ${tex.inline(String.raw`[\,\mathbf{a}_1 \ \cdots \ \mathbf{a}_n \mid \mathbf{b}\,]`)}.</p>`,
    cam: cam('cols', 12.5, { az: 6, dy: 0.3 }), lit: 'vX1', look: {}, scene: 'cols',
    fig: "x₁a₁ + x₂a₂ = b, hujung ke pangkal",
  },
  {
    kicker: '1.4', title: "Persamaan matriks Ax = b", sub: "dan rentang lajur",
    body: `
      <p class="lede">Hasil darab matriks <i>A</i> yang berlajur ${tex.inline(String.raw`\mathbf{a}_1, \dots, \mathbf{a}_n`)} dengan vektor <b>x</b> dalam ${tex.inline(String.raw`\mathbb{R}^n`)} ialah gabungan lajur dengan unsur <b>x</b> sebagai pemberat: ${tex.inline(String.raw`A\mathbf{x} = x_1\mathbf{a}_1 + \cdots + x_n\mathbf{a}_n`)}. Jadi sistem, persamaan vektor dan <b>persamaan matriks</b> ${tex.inline(String.raw`A\mathbf{x} = \mathbf{b}`)} ialah tiga cara menulis satu masalah.</p>
      <p><b>Rentang</b> bagi satu set vektor ialah setiap gabungan linear daripadanya. ${tex.inline(String.raw`A\mathbf{x} = \mathbf{b}`)} mempunyai penyelesaian tepat apabila <b>b</b> berada dalam rentang lajur <i>A</i>.</p>
      <p>Dalam rajah, ${tex.inline(String.raw`\mathbf{a}_1 = ${cv(M.S1)}`)} dan ${tex.inline(String.raw`\mathbf{a}_2 = ${cv(M.S2)}`)} merentangkan satah melalui asalan, iaitu satah ${tex.inline("x_3 = x_1 + x_2")}. Anak panah merah ialah gabungan yang pemberatnya bergerak; ia tidak pernah meninggalkan satah. Vektor ${tex.inline(String.raw`${cv(M.BIN)} = \mathbf{a}_1 + \mathbf{a}_2`)} berada padanya. Vektor ${tex.inline(cv(M.BOUT))} tidak, kerana ${tex.inline(`${M.BOUT[0]} + ${M.BOUT[1]} \\ne ${M.BOUT[2]}`)}, dan penurunan baris juga menyatakannya:</p>
      <div class="eq">${tex(String.raw`\left[\begin{array}{rr|r} 1 & 0 & 1 \\ 0 & 1 & 1 \\ 1 & 1 & 0 \end{array}\right] \xrightarrow{R_3 - R_1 - R_2} \left[\begin{array}{rr|r} 1 & 0 & 1 \\ 0 & 1 & 1 \\ 0 & 0 & ${n(M.offBy(M.BOUT))} \end{array}\right]`)}</div>
      <p>Baris terakhir menyatakan ${tex.inline(`0 = ${n(M.offBy(M.BOUT))}`)}: tiada penyelesaian. Bagi matriks <i>m</i> × <i>n</i>, pernyataan berikut semuanya benar atau semuanya palsu: ${tex.inline(String.raw`A\mathbf{x} = \mathbf{b}`)} mempunyai penyelesaian bagi setiap <b>b</b>; lajur merentangkan ${tex.inline(String.raw`\mathbb{R}^m`)}; <i>A</i> mempunyai pangsi dalam setiap baris. Dua lajur tidak pernah merentangkan ${tex.inline(String.raw`\mathbb{R}^3`)}: ia memberikan paling banyak dua pangsi bagi tiga baris.</p>`,
    cam: cam('span', 11.5, { az: -32, el: 20, dy: 0.2 }), lit: 'sComb', look: {}, scene: 'span',
    fig: "Dua vektor merentangkan satah dalam R³",
  },
  {
    kicker: '1.5', title: "Set penyelesaian sistem linear", sub: "satu penyelesaian khusus tambah penyelesaian homogen",
    body: `
      <p class="lede">Sistem ${tex.inline(String.raw`A\mathbf{x} = \mathbf{0}`)} ialah <b>homogen</b>. Ia sentiasa mempunyai <b>penyelesaian remeh</b> ${tex.inline(String.raw`\mathbf{x} = \mathbf{0}`)}, dan mempunyai penyelesaian lain tepat apabila ada pemboleh ubah bebas.</p>
      <p>Ambil persamaan tunggal ${tex.inline("x_1 + 2x_2 = 0")}. Biarkan ${tex.inline("x_2 = t")} bebas; maka ${tex.inline("x_1 = -2t")}, dan setiap penyelesaian ialah</p>
      <div class="eq">${tex(String.raw`\mathbf{x} = t${cv(M.NULLV)}`)}</div>
      <p>Ini ialah <b>bentuk vektor berparameter</b>: garis melalui asalan, berwarna biru dalam rajah. Sekarang ubah sebelah kanan kepada ${M.EQ[2]}: ${tex.inline(`x_1 + 2x_2 = ${M.EQ[2]}`)}. Satu penyelesaian ialah ${tex.inline(String.raw`\mathbf{p} = ${cv(M.PART)}`)}, kerana ${tex.inline(`${M.PART[0]} + 2(${M.PART[1]}) = ${M.EQ[2]}`)}. Semua penyelesaian ialah</p>
      <div class="eq">${tex(String.raw`\mathbf{x} = \mathbf{p} + t\mathbf{v} = ${cv(M.PART)} + t${cv(M.NULLV)}`)}</div>
      <p>garis merah: garis biru yang digelongsorkan sebanyak <b>p</b>. Rajah menggerakkan <i>t</i>: anak panah biru ${tex.inline(String.raw`t\mathbf{v}`)} ialah penyelesaian homogen, dan anak panah yang sama dari hujung <b>p</b> berakhir pada garis merah.</p>
      <p>Ini benar bagi setiap sistem konsisten: <b>penyelesaian bagi</b> ${tex.inline(String.raw`A\mathbf{x} = \mathbf{b}`)} <b>ialah satu penyelesaian khusus tambah setiap penyelesaian bagi</b> ${tex.inline(String.raw`A\mathbf{x} = \mathbf{0}`)}. Sebabnya hanya satu baris: jika ${tex.inline(String.raw`A\mathbf{p} = \mathbf{b}`)} dan ${tex.inline(String.raw`A\mathbf{v} = \mathbf{0}`)}, maka ${tex.inline(String.raw`A(\mathbf{p} + \mathbf{v}) = \mathbf{b} + \mathbf{0} = \mathbf{b}`)}.</p>`,
    cam: cam('sols', 14.5, { az: 5, dy: 0.2 }), lit: 'xT', look: {}, scene: 'sols',
    fig: "x = p + tv, di sebelah x = tv",
  },
  {
    kicker: '1.6', title: "Ketakbersandaran linear", sub: "apabila tiada vektor yang disia-siakan",
    body: `
      <p class="lede">Vektor ${tex.inline(String.raw`\mathbf{v}_1, \dots, \mathbf{v}_p`)} adalah <b>tak bersandar linear</b> jika satu-satunya pemberat yang menjadikan ${tex.inline(String.raw`c_1\mathbf{v}_1 + \cdots + c_p\mathbf{v}_p = \mathbf{0}`)} ialah sifar semuanya. Jika sesetengah pemberat, bukan semuanya sifar, menjadikan hasil tambah sifar, vektor itu <b>bersandar linear</b>, dan persamaan itu ialah <b>hubungan kebersandaran</b>.</p>
      <p>Ambil ${tex.inline(String.raw`\mathbf{v}_1 = ${cv(M.V1)},\ \mathbf{v}_2 = ${cv(M.V2)},\ \mathbf{v}_3 = ${cv(M.V3)}`)}. Oleh sebab ${tex.inline(String.raw`\mathbf{v}_3 = \mathbf{v}_1 + \mathbf{v}_2`)},</p>
      <div class="eq">${tex(String.raw`\mathbf{v}_1 + \mathbf{v}_2 - \mathbf{v}_3 = \mathbf{0}`)}</div>
      <p>Dalam rajah, tiga vektor berpemberat yang diletakkan hujung ke pangkal menutup menjadi gelung dan berakhir di tempat ia bermula. Itulah rupa kebersandaran: satu vektor ialah gabungan yang lain dan tidak menambah apa-apa pada rentangnya. Di sini ${tex.inline(String.raw`\mathbf{v}_1`)} dan ${tex.inline(String.raw`\mathbf{v}_2`)} sahaja sudah merentangkan seluruh ${tex.inline(String.raw`\mathbb{R}^2`)}.</p>
      <p>Mengujinya ialah penurunan baris: lajur <i>A</i> tak bersandar tepat apabila ${tex.inline(String.raw`A\mathbf{x} = \mathbf{0}`)} hanya mempunyai penyelesaian remeh, iaitu tepat apabila setiap lajur mempunyai pangsi. Beberapa jalan pintas:</p>
      <ul>
        <li>Dua vektor bersandar tepat apabila yang satu ialah gandaan yang lain.</li>
        <li>Sebarang set yang mengandungi <b>0</b> bersandar.</li>
        <li>Vektor yang lebih banyak daripada bilangan unsur sentiasa bersandar: <i>p</i> vektor dalam ${tex.inline(String.raw`\mathbb{R}^n`)} dengan ${tex.inline("p > n")} tidak mungkin semuanya mempunyai pangsi, kerana hanya ada <i>n</i> baris. Tiga vektor dalam ${tex.inline(String.raw`\mathbb{R}^2`)}, seperti ini, bersandar sebelum sebarang aritmetik.</li>
      </ul>`,
    cam: cam('indep', 11.5, { az: -6, dy: 0.3 }), lit: 'iL3', look: {}, scene: 'indep',
    fig: "Hubungan kebersandaran, menutup gelung",
  },
];

const sol = s => M.solve(M.P3, M.openB(P('open', s)));
const at = v => `(${v.map(x => g(x, 2)).join(', ')})`;
export const PLATES = {
  // opener
  oPlane0: { text: "x₁ + x₂ + x₃ = 6: setiap titik yang koordinatnya berjumlah 6. Normalnya, ⟨1, 1, 1⟩, ialah baris pekali.", facts: () => [['normal', '⟨1, 1, 1⟩'], ["belah kanan", `${M.B3[0]}`]] },
  oPlane1: { text: "x₁ − x₂ + 2x₃ = 5. Mengubah sebelah kanan menggelongsorkan satah sepanjang normalnya ⟨1, −1, 2⟩ tanpa memutarkannya.", facts: s => [['normal', '⟨1, −1, 2⟩'], ["sebelah kanan kini", g(M.openB(P('open', s))[1], 2)]] },
  oPlane2: { text: "2x₁ + x₂ − x₃ = 1, satah ketiga. Mana-mana dua satah bertemu pada satu garis; satah ketiga memotong garis itu pada satu titik.", facts: s => [['normal', '⟨2, 1, −1⟩'], ["sebelah kanan kini", g(M.openB(P('open', s))[2], 2)]] },
  oPoint: { text: "Satu titik pada ketiga-tiga satah. Oleh sebab normal tiada satah yang menjadi gabungan dua yang lain, sentiasa ada tepat satu, walau ke mana pun satah menggelongsor.", facts: s => [["(x₁, x₂, x₃)", at(sol(s))], ["pegun", '(1, 2, 3)']] },
  // 1.1
  c0L1: { text: "x + y = 3: semua titik yang koordinatnya berjumlah 3.", facts: () => [['slope', '−1'], ['y-intercept', '3']] },
  c0L2: { text: "x − y = 1, cerun 1. Cerun berbeza: garis bersilang tepat sekali.", facts: () => [['slope', '1'], ['y-intercept', '−1']] },
  c0Sol: { text: "Satu titik pada kedua-dua garis: 2 + 1 = 3 dan 2 − 1 = 1.", facts: () => [["(x, y)", '(2, 1)']] },
  c0Ride: { text: "Satu titik bergerak sepanjang x + y = 3. Ia menyelesaikan sistem hanya pada (2, 1).", facts: s => { const x = M.rideX(P('cases', s)); return [["(x, y)", at([x, 3 - x])], ["x − y", g(2 * x - 3, 2)]]; } },
  c1L1: { text: "x + y = 3.", facts: () => [['slope', '−1']] },
  c1L2: { text: "x + y = 1: cerun yang sama, pintasan yang berbeza. Garis selari tidak pernah bertemu.", facts: () => [['slope', '−1'], ['y-intercept', '1']] },
  c1Ride: { text: "Setiap titik pada garis pertama mempunyai x + y = 3, tidak pernah 1: sistem itu tak konsisten.", facts: s => { const x = M.rideX(P('cases', s)); return [["x + y", '3'], ['needed', '1']]; } },
  c2L1: { text: "x + y = 3.", facts: () => [['slope', '−1']] },
  c2L2: { text: "2x + 2y = 6 ialah x + y = 3 didarab 2: titik yang sama, garis yang sama.", facts: () => [['slope', '−1'], ['y-intercept', '3']] },
  c2Ride: { text: "Setiap titik pada garis menyelesaikan kedua-dua persamaan: tak terhingga banyak penyelesaian, satu bagi setiap x.", facts: s => { const x = M.rideX(P('cases', s)); return [["(x, y)", at([x, 3 - x])], ["2x + 2y", '6']]; } },
  // 1.2
  rR1: { text: "Baris 1. Langkah terakhir menolak 2 × baris 2 daripadanya, meninggalkan x = 1: garis menegak.", facts: s => [['row', `[${M.rowsAt(P('rows', s))[0].map(x => g(x, 2)).join(', ')}]`]] },
  rR2: { text: "Baris 2. Menolak 3 × baris 1 menghapuskan x, meninggalkan −7y = −14: garis mengufuk, y = 2.", facts: s => [['row', `[${M.rowsAt(P('rows', s))[1].map(x => g(x, 2)).join(', ')}]`], ['step', M.rowStage(P('rows', s))]] },
  rSol: { text: "Penyelesaian. Setiap operasi baris menggantikan satu baris dengan gabungan baris, dan setiap gabungan persamaan yang dipenuhi oleh (1, 2) dipenuhi oleh (1, 2).", facts: () => [['x', '1'], ['y', '2']] },
  // 1.3
  vCols: { text: "Lajur matriks pekali, a₁ = ⟨1, 3⟩ dan a₂ = ⟨2, −1⟩: pekali-x dan pekali-y.", facts: () => [['a₁', vec(M.A1)], ['a₂', vec(M.A2)]] },
  vX1: { text: "x₁ salinan a₁. Apabila x₁ membesar, ia menggelongsor sepanjang garis melalui a₁.", facts: s => [['x₁', g(M.wts(P('cols', s))[0], 2)], ['x₁a₁', vec(M.scale(M.wts(P('cols', s))[0], M.A1).map(v => +v.toFixed(2)))]] },
  vX2: { text: "x₂ salinan a₂, bermula di tempat x₁a₁ berakhir. Kedua-duanya bersama-sama sampai ke b apabila x₁ = 1 dan x₂ = 2.", facts: s => [['x₂', g(M.wts(P('cols', s))[1], 2)], ['x₂a₂', vec(M.scale(M.wts(P('cols', s))[1], M.A2).map(v => +v.toFixed(2)))]] },
  vB: { text: "Sebelah kanan sebagai vektor, b = ⟨5, 1⟩.", facts: () => [["1·a₁ + 2·a₂", vec(M.add(M.A1, M.scale(2, M.A2)))]] },
  // 1.4
  sPlane: { text: "Setiap gabungan a₁ dan a₂. Setiap titik mempunyai x₃ = x₁ + x₂, kerana kedua-dua lajur begitu. Ia melalui asalan (kedua-dua pemberat 0).", facts: () => [['equation', "x₃ = x₁ + x₂"], ['dimension', '2']] },
  sVecs: { text: "Dua lajur itu. Tiada satu pun gandaan yang lain, jadi bersama-sama ia merentangkan satah, bukan hanya garis.", facts: () => [['a₁', vec(M.S1)], ['a₂', vec(M.S2)]] },
  sComb: { text: "Gabungan s·a₁ + t·a₂ dengan s dan t yang bergerak. Walau bagaimanapun pemberat berubah, hujungnya kekal pada satah.", facts: s => { const [a, b] = M.comb(P('span', s)); return [['s', g(a, 2)], ['t', g(b, 2)], ['sum', vec(M.add(M.scale(a, M.S1), M.scale(b, M.S2)).map(v => +v.toFixed(2)))]]; } },
  sIn: { text: "⟨1, 1, 2⟩ = a₁ + a₂. Ia berada dalam rentang, jadi Ax = b mempunyai penyelesaian x = ⟨1, 1⟩.", facts: () => [["x₁ + x₂", '2'], ['x₃', '2']] },
  sOut: { text: "⟨1, 1, 0⟩ berada di luar satah: tepat di atasnya satah berada pada ketinggian 2, tempat ⟨1, 1, 2⟩ berada, dan ia berada pada 0. Tiada pemberat yang sampai kepadanya.", facts: () => [["x₁ + x₂", '2'], ['x₃', '0']] },
  // 1.5
  xHom: { text: "Penyelesaian x₁ + 2x₂ = 0: garis melalui asalan dalam arah v = ⟨−2, 1⟩.", facts: () => [['v', vec(M.NULLV)], ['through', '(0, 0)']] },
  xSol: { text: "Penyelesaian x₁ + 2x₂ = 4: arah yang sama, melalui p. Selari dengan garis homogen, tidak pernah melalui asalan.", facts: s => [['x', at(M.solAt(M.tSol(P('sols', s))))], ["x₁ + 2x₂", '4']] },
  xP: { text: "Satu penyelesaian khusus, p = ⟨2, 1⟩. Yang lain juga boleh: ⟨4, 0⟩ memberikan garis yang sama.", facts: () => [['p', vec(M.PART)]] },
  xT: { text: "t·v, penyelesaian persamaan homogen, dilukis dari asalan dan sekali lagi dari p.", facts: s => [['t', g(M.tSol(P('sols', s)), 2)], ['t·v', at(M.homAt(M.tSol(P('sols', s))))]] },
  // 1.6
  iVecs: { text: "Tiga vektor dalam R². Setiap satu hanya dua unsur, jadi paling banyak dua pangsi: ia mesti bersandar.", facts: () => [['v₁', vec(M.V1)], ['v₂', vec(M.V2)], ['v₃', vec(M.V3)]] },
  iL1: { text: "Bahagian pertama, pemberat 1 pada v₁.", facts: () => [['weight', '1']] },
  iL2: { text: "Bahagian kedua, pemberat 1 pada v₂, dari hujung v₁. Bersama-sama ia sampai ke ⟨3, 3⟩ = v₃.", facts: () => [['weight', '1'], ["setakat ini", vec(M.V3)]] },
  iL3: { text: "Pemberat −1 pada v₃ membawa laluan pulang: v₁ + v₂ − v₃ = 0, satu hubungan kebersandaran.", facts: () => [['weight', '−1'], ['total', '⟨0, 0⟩']] },
};
