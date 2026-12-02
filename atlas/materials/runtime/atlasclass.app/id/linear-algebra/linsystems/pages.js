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
    kicker: "Bab 1", title: "Persamaan linear", sub: "garis, bidang, dan titik temunya",
    body: `
      <p class="lede">Persamaan linear menjumlahkan peubah-peubahnya yang tak diketahui, masing-masing dikali sebuah bilangan, dan menyamakan jumlahnya dengan sebuah bilangan: ${tex.inline(String.raw`2x_1 - x_2 + 5x_3 = 7`)}. Tanpa kuadrat, tanpa hasil kali peubah, tanpa akar kuadrat. <b>Sistem</b> adalah beberapa persamaan semacam itu yang harus berlaku sekaligus.</p>
      <p>Setiap persamaan dengan tiga peubah adalah sebuah bidang di ruang. Gambar menunjukkan tiga bidang:</p>
      <div class="eq">${tex(String.raw`\begin{aligned} x_1 + x_2 + x_3 &= ${M.B3[0]} \\ x_1 - x_2 + 2x_3 &= ${M.B3[1]} \\ 2x_1 + x_2 - x_3 &= ${M.B3[2]} \end{aligned}`)}</div>
      <p>Ketika ruas kanan berubah, bidang-bidang bergeser tanpa berputar, dan titik tempat ketiganya bertemu ikut bergerak. Ketika bidang-bidang menetap di tempat yang ditentukan persamaan, ketiganya bertemu di tepat satu titik, ${tex.inline(String.raw`(${M.X3.map(x => n(x)).join(', ')})`)}: periksa bahwa titik itu memenuhi ketiganya.</p>
      <p>Aljabar linear adalah kajian tentang sistem semacam itu, dan tentang vektor serta matriks yang menggambarkannya. Aljabar linear bekerja di balik grafika komputer, pencocokan data, mesin pencari, pembelajaran mesin, rangkaian listrik, dan mekanika kuantum, karena begitu banyak masalah yang linear atau diselesaikan dengan menghampirinya memakai sesuatu yang linear.</p>`,
    cam: cam('open', 13, { az: -28, el: 18, dy: 0.6 }), lit: 'oPoint', look: {}, scene: 'open',
    fig: "Tiga bidang, satu titik",
  },
  {
    kicker: '1.1', title: "Sistem persamaan linear", sub: "satu penyelesaian, tidak ada, atau tak hingga banyaknya",
    body: `
      <p class="lede"><b>Penyelesaian</b> sebuah sistem adalah daftar bilangan yang membuat setiap persamaan benar sekaligus. <b>Himpunan penyelesaian</b> adalah semuanya. Dua sistem <b>ekuivalen</b> jika memiliki himpunan penyelesaian yang sama.</p>
      <p>Dengan dua peubah, setiap persamaan adalah sebuah garis, dan penyelesaian adalah titik yang berada pada setiap garis. Dua garis hanya dapat bertemu dengan tiga cara, yang ditunjukkan dari kiri ke kanan pada gambar:</p>
      <ul>
        <li><b>Sekali.</b> ${tex.inline("x + y = 3")} dan ${tex.inline("x - y = 1")} berpotongan di ${tex.inline(String.raw`(${M.CASE_X.join(', ')})`)}: tepat satu penyelesaian.</li>
        <li><b>Tidak pernah.</b> ${tex.inline("x + y = 3")} dan ${tex.inline("x + y = 1")} sejajar. Tidak ada titik yang jumlahnya 3 sekaligus 1: tidak ada penyelesaian. Sistemnya <b>tidak konsisten</b>.</li>
        <li><b>Di mana-mana.</b> ${tex.inline("2x + 2y = 6")} adalah persamaan pertama yang digandakan, garis yang sama. Setiap titik padanya adalah penyelesaian: tak hingga banyaknya.</li>
      </ul>
      <p>Titik abu-abu bergerak di sepanjang garis pertama. Titik itu menyelesaikan sistem hanya di tempat ia juga berada pada garis biru.</p>
      <p>Tiga kemungkinan yang sama berlaku untuk persamaan dan peubah sebanyak apa pun. Sistem linear memiliki <b>tidak ada penyelesaian, tepat satu, atau tak hingga banyaknya</b>; tidak pernah tepat dua. Jika ada dua, setiap titik pada garis yang melalui keduanya juga akan menjadi penyelesaian.</p>`,
    cam: cam('cases', 22, { az: 4 }), lit: 'c0Sol', look: {}, scene: 'cases',
    fig: "Dua garis bertemu sekali, tidak pernah, atau di mana-mana",
  },
  {
    kicker: '1.2', title: "Reduksi baris dan bentuk eselon", sub: "menyederhanakan persamaan, mempertahankan penyelesaian",
    body: `
      <p class="lede">Sebuah sistem disimpan sebagai <b>matriks yang diperbesar</b> (augmented): koefisien-koefisien, lalu sebuah garis, lalu ruas-ruas kanan. Tiga <b>operasi baris elementer</b> mengubahnya menjadi sistem yang ekuivalen: mengganti sebuah baris dengan dirinya ditambah kelipatan baris lain (<b>penggantian</b>), menukar dua baris (<b>pertukaran</b>), dan mengalikan sebuah baris dengan bilangan tak nol (<b>penskalaan</b>).</p>
      <p>Setiap operasi dapat dibalik, dan setiap operasi mempertahankan semua penyelesaian, sehingga operasi-operasi itu dapat dipakai dengan bebas untuk menyederhanakan. Ambil ${tex.inline("x + 2y = 5")}, ${tex.inline("3x - y = 1")}:</p>
      <div class="eq">${tex(String.raw`\begin{aligned} &${aug(M.AUG)} \\ \xrightarrow{R_2 - 3R_1} &${aug(M.STEP1)} \\ \xrightarrow{-\frac{1}{7}R_2} &${aug(M.STEP2)} \\ \xrightarrow{R_1 - 2R_2} &${aug(M.STEP3)} \end{aligned}`)}</div>
      <p>Matriks terakhir terbaca ${tex.inline(String.raw`x = ${n(M.ROWX[0])},\ y = ${n(M.ROWX[1])}`)}. Pada gambar, setiap operasi memutar sebuah garis, tetapi selalu terhadap titik yang sama (1, 2): baris yang baru adalah kombinasi baris-baris yang sudah dipenuhi oleh (1, 2).</p>
      <p>Matriks berada dalam <b>bentuk eselon</b> jika semua baris nol berada di bawah dan komponen tak nol pertama setiap baris (<b>pivot</b>-nya) berada di sebelah kanan pivot di atasnya. Dalam <b>bentuk eselon tereduksi</b>, setiap pivot bernilai 1 dan merupakan satu-satunya komponen tak nol pada kolomnya. Setiap matriks tereduksi baris menjadi tepat satu bentuk eselon tereduksi.</p>
      <p>Kolom-kolom yang memiliki pivot termasuk <b>variabel basis</b>; sisanya adalah <b>variabel bebas</b>, yang dapat bernilai apa saja. Sebuah sistem konsisten tepat ketika tidak ada baris yang tereduksi menjadi ${tex.inline(String.raw`[\,0 \ \cdots \ 0 \mid c\,]`)} dengan ${tex.inline(String.raw`c \ne 0`)}; maka sistem itu memiliki satu penyelesaian jika tidak ada variabel bebas dan tak hingga banyaknya jika ada paling sedikit satu. Prosedur ini adalah <b>eliminasi Gauss</b>, padahal matematikawan Tiongkok sudah memakainya, pada papan hitung, dalam <i>Sembilan Bab tentang Seni Matematika</i> sekitar dua ribu tahun yang lalu.</p>`,
    cam: cam('rows', 12.5, { az: -6, dy: 0.4 }), lit: 'rSol', look: {}, scene: 'rows',
    fig: "Operasi baris memutar garis-garis, bukan penyelesaiannya",
  },
  {
    kicker: '1.3', title: "Persamaan vektor", sub: "sistem yang sama, dibaca menurut kolom-kolomnya",
    body: `
      <p class="lede"><b>Vektor</b> di ${tex.inline(String.raw`\mathbb{R}^n`)} adalah daftar <i>n</i> bilangan, ditulis sebagai kolom. Vektor dijumlahkan komponen demi komponen dan dikalikan skalar komponen demi komponen. <b>Kombinasi linear</b> dari ${tex.inline(String.raw`\mathbf{v}_1, \dots, \mathbf{v}_p`)} adalah ${tex.inline(String.raw`c_1\mathbf{v}_1 + \cdots + c_p\mathbf{v}_p`)} untuk suatu bobot ${tex.inline('c_i')}.</p>
      <p>Sistem pada halaman sebelumnya menanyakan bobot untuk kolom-kolomnya:</p>
      <div class="eq">${tex(String.raw`x_1${cv(M.A1)} + x_2${cv(M.A2)} = ${cv(M.BV)}`)}</div>
      <p>Dibaca mendatar, ini adalah kedua persamaan tadi. Dibaca sebagai vektor, pertanyaannya: berapa banyak ${tex.inline(String.raw`\mathbf{a}_1 = ${cv(M.A1)}`)} dan berapa banyak ${tex.inline(String.raw`\mathbf{a}_2 = ${cv(M.A2)}`)} yang berjumlah <b>b</b>? Gambar meletakkan ${tex.inline(String.raw`x_1\mathbf{a}_1`)} dan ${tex.inline(String.raw`x_2\mathbf{a}_2`)} ujung ke pangkal. Dengan bobot dari reduksi baris, ${tex.inline(String.raw`x_1 = ${n(M.W[0])}`)} dan ${tex.inline(String.raw`x_2 = ${n(M.W[1])}`)}, keduanya mendarat tepat di <b>b</b>:</p>
      <div class="eq">${tex(String.raw`${n(M.W[0])}${cv(M.A1)} + ${n(M.W[1])}${cv(M.A2)} = ${cv(M.add(M.A1, M.scale(2, M.A2)))}`)}</div>
      <p>Dua gambaran untuk satu masalah: <b>gambaran baris</b> (garis-garis berpotongan) dan <b>gambaran kolom</b> (panah-panah bergabung). Persamaan vektor ${tex.inline(String.raw`x_1\mathbf{a}_1 + \cdots + x_n\mathbf{a}_n = \mathbf{b}`)} memiliki penyelesaian yang sama dengan sistem yang matriks augmented-nya ${tex.inline(String.raw`[\,\mathbf{a}_1 \ \cdots \ \mathbf{a}_n \mid \mathbf{b}\,]`)}.</p>`,
    cam: cam('cols', 12.5, { az: 6, dy: 0.3 }), lit: 'vX1', look: {}, scene: 'cols',
    fig: "x₁a₁ + x₂a₂ = b, ujung ke pangkal",
  },
  {
    kicker: '1.4', title: "Persamaan matriks Ax = b", sub: "dan rentangan kolom-kolom",
    body: `
      <p class="lede">Hasil kali matriks <i>A</i> yang berkolom ${tex.inline(String.raw`\mathbf{a}_1, \dots, \mathbf{a}_n`)} dan vektor <b>x</b> di ${tex.inline(String.raw`\mathbb{R}^n`)} adalah kombinasi kolom-kolom dengan komponen-komponen <b>x</b> sebagai bobot: ${tex.inline(String.raw`A\mathbf{x} = x_1\mathbf{a}_1 + \cdots + x_n\mathbf{a}_n`)}. Jadi sebuah sistem, sebuah persamaan vektor, dan <b>persamaan matriks</b> ${tex.inline(String.raw`A\mathbf{x} = \mathbf{b}`)} adalah tiga cara menuliskan satu masalah.</p>
      <p><b>Rentangan</b> (span) dari sekumpulan vektor adalah setiap kombinasi linearnya. ${tex.inline(String.raw`A\mathbf{x} = \mathbf{b}`)} memiliki penyelesaian tepat ketika <b>b</b> berada dalam rentangan kolom-kolom <i>A</i>.</p>
      <p>Pada gambar, ${tex.inline(String.raw`\mathbf{a}_1 = ${cv(M.S1)}`)} dan ${tex.inline(String.raw`\mathbf{a}_2 = ${cv(M.S2)}`)} merentang sebuah bidang melalui titik asal, yaitu bidang ${tex.inline("x_3 = x_1 + x_2")}. Panah merah adalah kombinasi dengan bobot yang berubah-ubah; panah itu tidak pernah meninggalkan bidang. Vektor ${tex.inline(String.raw`${cv(M.BIN)} = \mathbf{a}_1 + \mathbf{a}_2`)} berada di bidang itu. Vektor ${tex.inline(cv(M.BOUT))} tidak, karena ${tex.inline(`${M.BOUT[0]} + ${M.BOUT[1]} \\ne ${M.BOUT[2]}`)}, dan reduksi baris juga mengatakan demikian:</p>
      <div class="eq">${tex(String.raw`\left[\begin{array}{rr|r} 1 & 0 & 1 \\ 0 & 1 & 1 \\ 1 & 1 & 0 \end{array}\right] \xrightarrow{R_3 - R_1 - R_2} \left[\begin{array}{rr|r} 1 & 0 & 1 \\ 0 & 1 & 1 \\ 0 & 0 & ${n(M.offBy(M.BOUT))} \end{array}\right]`)}</div>
      <p>Baris terakhir menyatakan ${tex.inline(`0 = ${n(M.offBy(M.BOUT))}`)}: tidak ada penyelesaian. Untuk matriks <i>m</i> × <i>n</i>, pernyataan berikut semuanya benar atau semuanya salah: ${tex.inline(String.raw`A\mathbf{x} = \mathbf{b}`)} memiliki penyelesaian untuk setiap <b>b</b>; kolom-kolomnya merentang ${tex.inline(String.raw`\mathbb{R}^m`)}; <i>A</i> memiliki pivot di setiap baris. Dua kolom tidak pernah dapat merentang ${tex.inline(String.raw`\mathbb{R}^3`)}: keduanya menghasilkan paling banyak dua pivot untuk tiga baris.</p>`,
    cam: cam('span', 11.5, { az: -32, el: 20, dy: 0.2 }), lit: 'sComb', look: {}, scene: 'span',
    fig: "Dua vektor merentang sebuah bidang di R³",
  },
  {
    kicker: '1.5', title: "Himpunan penyelesaian sistem linear", sub: "sebuah penyelesaian khusus ditambah penyelesaian-penyelesaian homogen",
    body: `
      <p class="lede">Sistem ${tex.inline(String.raw`A\mathbf{x} = \mathbf{0}`)} disebut <b>homogen</b>. Sistem ini selalu memiliki <b>penyelesaian trivial</b> ${tex.inline(String.raw`\mathbf{x} = \mathbf{0}`)}, dan memiliki penyelesaian lain tepat ketika ada variabel bebas.</p>
      <p>Ambil persamaan tunggal ${tex.inline("x_1 + 2x_2 = 0")}. Misalkan ${tex.inline("x_2 = t")} bebas; maka ${tex.inline("x_1 = -2t")}, dan setiap penyelesaian adalah</p>
      <div class="eq">${tex(String.raw`\mathbf{x} = t${cv(M.NULLV)}`)}</div>
      <p>Inilah <b>bentuk vektor parametrik</b>: garis melalui titik asal, berwarna biru pada gambar. Sekarang ubah ruas kanan menjadi ${M.EQ[2]}: ${tex.inline(`x_1 + 2x_2 = ${M.EQ[2]}`)}. Satu penyelesaiannya adalah ${tex.inline(String.raw`\mathbf{p} = ${cv(M.PART)}`)}, karena ${tex.inline(`${M.PART[0]} + 2(${M.PART[1]}) = ${M.EQ[2]}`)}. Semua penyelesaiannya adalah</p>
      <div class="eq">${tex(String.raw`\mathbf{x} = \mathbf{p} + t\mathbf{v} = ${cv(M.PART)} + t${cv(M.NULLV)}`)}</div>
      <p>garis merah: garis biru yang digeser sejauh <b>p</b>. Gambar menggerakkan <i>t</i>: panah biru ${tex.inline(String.raw`t\mathbf{v}`)} adalah penyelesaian homogen, dan panah yang sama dari ujung <b>p</b> berakhir pada garis merah.</p>
      <p>Hal ini berlaku untuk setiap sistem yang konsisten: <b>penyelesaian</b> ${tex.inline(String.raw`A\mathbf{x} = \mathbf{b}`)} <b>adalah satu penyelesaian khusus ditambah setiap penyelesaian</b> ${tex.inline(String.raw`A\mathbf{x} = \mathbf{0}`)}. Alasannya hanya satu baris: jika ${tex.inline(String.raw`A\mathbf{p} = \mathbf{b}`)} dan ${tex.inline(String.raw`A\mathbf{v} = \mathbf{0}`)}, maka ${tex.inline(String.raw`A(\mathbf{p} + \mathbf{v}) = \mathbf{b} + \mathbf{0} = \mathbf{b}`)}.</p>`,
    cam: cam('sols', 14.5, { az: 5, dy: 0.2 }), lit: 'xT', look: {}, scene: 'sols',
    fig: "x = p + tv, di samping x = tv",
  },
  {
    kicker: '1.6', title: "Kebebasan linear", sub: "ketika tidak ada vektor yang sia-sia",
    body: `
      <p class="lede">Vektor-vektor ${tex.inline(String.raw`\mathbf{v}_1, \dots, \mathbf{v}_p`)} <b>bebas linear</b> jika satu-satunya bobot yang membuat ${tex.inline(String.raw`c_1\mathbf{v}_1 + \cdots + c_p\mathbf{v}_p = \mathbf{0}`)} semuanya nol. Jika ada bobot, tidak semuanya nol, yang membuat jumlahnya nol, vektor-vektor itu <b>bergantung linear</b>, dan persamaan itu adalah <b>hubungan kebergantungan</b>.</p>
      <p>Ambil ${tex.inline(String.raw`\mathbf{v}_1 = ${cv(M.V1)},\ \mathbf{v}_2 = ${cv(M.V2)},\ \mathbf{v}_3 = ${cv(M.V3)}`)}. Karena ${tex.inline(String.raw`\mathbf{v}_3 = \mathbf{v}_1 + \mathbf{v}_2`)},</p>
      <div class="eq">${tex(String.raw`\mathbf{v}_1 + \mathbf{v}_2 - \mathbf{v}_3 = \mathbf{0}`)}</div>
      <p>Pada gambar, ketiga vektor berbobot, diletakkan ujung ke pangkal, membentuk lingkaran tertutup dan berakhir di tempat mereka bermula. Begitulah kebergantungan terlihat: salah satu vektor adalah kombinasi dari yang lain dan tidak menambah apa pun pada rentangan mereka. Di sini ${tex.inline(String.raw`\mathbf{v}_1`)} dan ${tex.inline(String.raw`\mathbf{v}_2`)} saja sudah merentang seluruh ${tex.inline(String.raw`\mathbb{R}^2`)}.</p>
      <p>Mengujinya adalah reduksi baris: kolom-kolom <i>A</i> bebas tepat ketika ${tex.inline(String.raw`A\mathbf{x} = \mathbf{0}`)} hanya memiliki penyelesaian trivial, yaitu tepat ketika setiap kolom memiliki pivot. Beberapa jalan pintas:</p>
      <ul>
        <li>Dua vektor bergantung tepat ketika yang satu adalah kelipatan yang lain.</li>
        <li>Himpunan mana pun yang memuat <b>0</b> bergantung.</li>
        <li>Vektor yang lebih banyak daripada komponennya selalu bergantung: <i>p</i> vektor di ${tex.inline(String.raw`\mathbb{R}^n`)} dengan ${tex.inline("p > n")} tidak mungkin semuanya memiliki pivot, karena hanya ada <i>n</i> baris. Tiga vektor di ${tex.inline(String.raw`\mathbb{R}^2`)}, seperti ini, bergantung sebelum ada hitungan apa pun.</li>
      </ul>`,
    cam: cam('indep', 11.5, { az: -6, dy: 0.3 }), lit: 'iL3', look: {}, scene: 'indep',
    fig: "Hubungan kebergantungan, membentuk lingkaran tertutup",
  },
];

const sol = s => M.solve(M.P3, M.openB(P('open', s)));
const at = v => `(${v.map(x => g(x, 2)).join(', ')})`;
export const PLATES = {
  // opener
  oPlane0: { text: "x₁ + x₂ + x₃ = 6: setiap titik yang koordinatnya berjumlah 6. Normalnya, ⟨1, 1, 1⟩, adalah baris koefisien.", facts: () => [['normal', '⟨1, 1, 1⟩'], ["ruas kanan", `${M.B3[0]}`]] },
  oPlane1: { text: "x₁ − x₂ + 2x₃ = 5. Mengubah ruas kanan menggeser bidang sepanjang normalnya ⟨1, −1, 2⟩ tanpa memutarnya.", facts: s => [['normal', '⟨1, −1, 2⟩'], ["ruas kanan saat ini", g(M.openB(P('open', s))[1], 2)]] },
  oPlane2: { text: "2x₁ + x₂ − x₃ = 1, bidang ketiga. Setiap dua bidang bertemu pada sebuah garis; bidang ketiga memotong garis itu di satu titik.", facts: s => [['normal', '⟨2, 1, −1⟩'], ["ruas kanan saat ini", g(M.openB(P('open', s))[2], 2)]] },
  oPoint: { text: "Satu titik pada ketiga bidang. Karena normal setiap bidang bukan kombinasi dari kedua normal lainnya, selalu ada tepat satu titik, ke mana pun bidang-bidang itu bergeser.", facts: s => [["(x₁, x₂, x₃)", at(sol(s))], ["diam", '(1, 2, 3)']] },
  // 1.1
  c0L1: { text: "x + y = 3: semua titik yang koordinatnya berjumlah 3.", facts: () => [['slope', '−1'], ['y-intercept', '3']] },
  c0L2: { text: "x − y = 1, kemiringan 1. Kemiringan berbeda: kedua garis berpotongan tepat sekali.", facts: () => [['slope', '1'], ['y-intercept', '−1']] },
  c0Sol: { text: "Satu titik pada kedua garis: 2 + 1 = 3 dan 2 − 1 = 1.", facts: () => [["(x, y)", '(2, 1)']] },
  c0Ride: { text: "Titik yang bergerak sepanjang x + y = 3. Titik itu menyelesaikan sistem hanya di (2, 1).", facts: s => { const x = M.rideX(P('cases', s)); return [["(x, y)", at([x, 3 - x])], ["x − y", g(2 * x - 3, 2)]]; } },
  c1L1: { text: "x + y = 3.", facts: () => [['slope', '−1']] },
  c1L2: { text: "x + y = 1: kemiringan yang sama, perpotongan sumbu yang berbeda. Garis sejajar tidak pernah bertemu.", facts: () => [['slope', '−1'], ['y-intercept', '1']] },
  c1Ride: { text: "Setiap titik pada garis pertama memiliki x + y = 3, tidak pernah 1: sistemnya tidak konsisten.", facts: s => { const x = M.rideX(P('cases', s)); return [["x + y", '3'], ['needed', '1']]; } },
  c2L1: { text: "x + y = 3.", facts: () => [['slope', '−1']] },
  c2L2: { text: "2x + 2y = 6 adalah x + y = 3 dikalikan 2: titik-titik yang sama, garis yang sama.", facts: () => [['slope', '−1'], ['y-intercept', '3']] },
  c2Ride: { text: "Setiap titik pada garis menyelesaikan kedua persamaan: tak hingga banyaknya penyelesaian, satu untuk setiap x.", facts: s => { const x = M.rideX(P('cases', s)); return [["(x, y)", at([x, 3 - x])], ["2x + 2y", '6']]; } },
  // 1.2
  rR1: { text: "Baris 1. Langkah terakhir mengurangkan 2 × baris 2 darinya, menyisakan x = 1: garis vertikal.", facts: s => [['row', `[${M.rowsAt(P('rows', s))[0].map(x => g(x, 2)).join(', ')}]`]] },
  rR2: { text: "Baris 2. Mengurangkan 3 × baris 1 menghilangkan x, menyisakan −7y = −14: garis horizontal, y = 2.", facts: s => [['row', `[${M.rowsAt(P('rows', s))[1].map(x => g(x, 2)).join(', ')}]`], ['step', M.rowStage(P('rows', s))]] },
  rSol: { text: "Penyelesaiannya. Setiap operasi baris mengganti sebuah baris dengan kombinasi baris-baris, dan setiap kombinasi persamaan yang dipenuhi (1, 2) juga dipenuhi oleh (1, 2).", facts: () => [['x', '1'], ['y', '2']] },
  // 1.3
  vCols: { text: "Kolom-kolom matriks koefisien, a₁ = ⟨1, 3⟩ dan a₂ = ⟨2, −1⟩: koefisien x dan koefisien y.", facts: () => [['a₁', vec(M.A1)], ['a₂', vec(M.A2)]] },
  vX1: { text: "x₁ salinan a₁. Membesarkan x₁ bergeser sepanjang garis melalui a₁.", facts: s => [['x₁', g(M.wts(P('cols', s))[0], 2)], ['x₁a₁', vec(M.scale(M.wts(P('cols', s))[0], M.A1).map(v => +v.toFixed(2)))]] },
  vX2: { text: "x₂ salinan a₂, dimulai dari ujung x₁a₁. Keduanya bersama-sama mencapai b ketika x₁ = 1 dan x₂ = 2.", facts: s => [['x₂', g(M.wts(P('cols', s))[1], 2)], ['x₂a₂', vec(M.scale(M.wts(P('cols', s))[1], M.A2).map(v => +v.toFixed(2)))]] },
  vB: { text: "Ruas kanan sebagai vektor, b = ⟨5, 1⟩.", facts: () => [["1·a₁ + 2·a₂", vec(M.add(M.A1, M.scale(2, M.A2)))]] },
  // 1.4
  sPlane: { text: "Setiap kombinasi a₁ dan a₂. Setiap titik memiliki x₃ = x₁ + x₂, karena kedua kolom memilikinya. Bidang itu melalui titik asal (kedua bobot 0).", facts: () => [['equation', "x₃ = x₁ + x₂"], ['dimension', '2']] },
  sVecs: { text: "Kedua kolom. Tidak ada yang merupakan kelipatan yang lain, sehingga bersama-sama keduanya merentang sebuah bidang, bukan hanya garis.", facts: () => [['a₁', vec(M.S1)], ['a₂', vec(M.S2)]] },
  sComb: { text: "Kombinasi s·a₁ + t·a₂ dengan s dan t yang berubah-ubah. Bagaimanapun bobot berubah, ujungnya tetap pada bidang.", facts: s => { const [a, b] = M.comb(P('span', s)); return [['s', g(a, 2)], ['t', g(b, 2)], ['sum', vec(M.add(M.scale(a, M.S1), M.scale(b, M.S2)).map(v => +v.toFixed(2)))]]; } },
  sIn: { text: "⟨1, 1, 2⟩ = a₁ + a₂. Vektor itu berada dalam rentangan, sehingga Ax = b memiliki penyelesaian x = ⟨1, 1⟩.", facts: () => [["x₁ + x₂", '2'], ['x₃', '2']] },
  sOut: { text: "⟨1, 1, 0⟩ berada di luar bidang: tepat di atasnya bidang berada pada tinggi 2, tempat ⟨1, 1, 2⟩ berada, sedangkan titik itu berada pada 0. Tidak ada bobot yang mencapainya.", facts: () => [["x₁ + x₂", '2'], ['x₃', '0']] },
  // 1.5
  xHom: { text: "Penyelesaian x₁ + 2x₂ = 0: garis melalui titik asal dengan arah v = ⟨−2, 1⟩.", facts: () => [['v', vec(M.NULLV)], ['through', '(0, 0)']] },
  xSol: { text: "Penyelesaian x₁ + 2x₂ = 4: arah yang sama, melalui p. Sejajar dengan garis homogen, tidak pernah melalui titik asal.", facts: s => [['x', at(M.solAt(M.tSol(P('sols', s))))], ["x₁ + 2x₂", '4']] },
  xP: { text: "Satu penyelesaian khusus, p = ⟨2, 1⟩. Penyelesaian lain mana pun juga bisa: ⟨4, 0⟩ memberi garis yang sama.", facts: () => [['p', vec(M.PART)]] },
  xT: { text: "t·v, penyelesaian persamaan homogen, digambar dari titik asal dan sekali lagi dari p.", facts: s => [['t', g(M.tSol(P('sols', s)), 2)], ['t·v', at(M.homAt(M.tSol(P('sols', s))))]] },
  // 1.6
  iVecs: { text: "Tiga vektor di R². Masing-masing hanya memiliki dua komponen, sehingga paling banyak dua pivot: ketiganya pasti bergantung.", facts: () => [['v₁', vec(M.V1)], ['v₂', vec(M.V2)], ['v₃', vec(M.V3)]] },
  iL1: { text: "Ruas pertama, bobot 1 pada v₁.", facts: () => [['weight', '1']] },
  iL2: { text: "Ruas kedua, bobot 1 pada v₂, dari ujung v₁. Bersama-sama keduanya mencapai ⟨3, 3⟩ = v₃.", facts: () => [['weight', '1'], ["sejauh ini", vec(M.V3)]] },
  iL3: { text: "Bobot −1 pada v₃ membawa lintasan pulang: v₁ + v₂ − v₃ = 0, sebuah hubungan kebergantungan.", facts: () => [['weight', '−1'], ['total', '⟨0, 0⟩']] },
};
