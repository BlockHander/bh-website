// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every number comes from model.js.
import * as M from './model.js';
import { SPOT } from './world.js';
import { tex } from '../engine/tex.js';

const g = (x, n = 3) => { const r = +x.toFixed(n); return (r < 0 ? '−' : '') + Math.abs(r); };
const n = (x, d = 3) => String(+x.toFixed(d) || 0);
const NL = String.raw` \\ `;
const mt = A => String.raw`\begin{bmatrix} ${A.map(r => r.map(x => n(x)).join(' & ')).join(NL)} \end{bmatrix}`;
const cv = v => String.raw`\begin{bmatrix} ${v.map(x => n(x)).join(NL)} \end{bmatrix}`;
const vec = v => `⟨${v.map(x => g(x)).join(', ')}⟩`;
const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 3 } = {}) => ({ target: [SPOT[k][0] + dx, SPOT[k][1] + dy, 0], az, el, dist: dist * 1.38 });
const P = (k, s) => M.phase(k, s);
const H = M.H90.map(r => r.map(x => +x.toFixed(9)));

export const PAGES = [
  {
    kicker: "Bab 2", title: "Matriks dan transformasi", sub: "setiap matriks adalah fungsi pada ruang",
    body: `
      <p class="lede">Bab 1 memakai matriks untuk menyimpan sebuah sistem. Bab ini membacanya dari arah sebaliknya: matriks adalah mesin yang menerima sebuah vektor dan mengeluarkan vektor lain, ${tex.inline(String.raw`\mathbf{x} \mapsto A\mathbf{x}`)}. Jika diberi semua vektor pada bidang sekaligus, matriks menggerakkan seluruh bidang.</p>
      <p>Gambar membawa kertas berpetak melalui tiga matriks secara berurutan: sebuah pergeseran (shear), sebuah regangan, lalu sebuah putaran. Bagaimanapun kertas itu didorong, garis-garisnya tetap lurus, garis sejajar tetap sejajar, garis berjarak sama tetap berjarak sama, dan titik asal tidak pernah bergerak. Itulah ciri-ciri <b>transformasi linear</b>.</p>
      <p>Panah merah dan biru menunjukkan tempat kedua vektor satuan ${tex.inline(String.raw`\mathbf{e}_1 = ${cv([1, 0])}`)} dan ${tex.inline(String.raw`\mathbf{e}_2 = ${cv([0, 1])}`)} mendarat. Keduanya adalah kolom-kolom matriks, dan menentukan segala sesuatu yang lain: setiap titik pada petak adalah sekian langkah searah yang satu ditambah sekian langkah searah yang lain.</p>
      <p>Segala yang digambar komputer dalam 2D atau 3D, dari huruf hingga bingkai film, ditempatkan dengan cara ini, yaitu dengan mengalikan koordinat dengan matriks.</p>`,
    cam: cam('open', 12.5, { az: -6, dy: 0.5 }), lit: 'oPaper', look: {}, scene: 'open',
    fig: "Bidang yang digeser, diregangkan, dan diputar",
  },
  {
    kicker: '2.1', title: "Transformasi linear", sub: "penjumlahan dan kelipatan tetap berlaku",
    body: `
      <p class="lede"><b>Transformasi</b> <i>T</i> dari ${tex.inline(String.raw`\mathbb{R}^n`)} ke ${tex.inline(String.raw`\mathbb{R}^m`)} mengaitkan setiap vektor <b>x</b> di ${tex.inline(String.raw`\mathbb{R}^n`)} dengan sebuah <b>bayangan</b> ${tex.inline(String.raw`T(\mathbf{x})`)} di ${tex.inline(String.raw`\mathbb{R}^m`)}. Transformasi itu <b>linear</b> jika, untuk semua vektor dan skalar,</p>
      <div class="eq">${tex(String.raw`T(\mathbf{u} + \mathbf{v}) = T(\mathbf{u}) + T(\mathbf{v}), \qquad T(c\mathbf{u}) = cT(\mathbf{u})`)}</div>
      <p>Setiap transformasi matriks ${tex.inline(String.raw`T(\mathbf{x}) = A\mathbf{x}`)} bersifat linear, karena ${tex.inline(String.raw`A(\mathbf{u} + \mathbf{v}) = A\mathbf{u} + A\mathbf{v}`)} dan ${tex.inline(String.raw`A(c\mathbf{u}) = cA\mathbf{u}`)}. Pemetaan linear selalu mengirim <b>0</b> ke <b>0</b>, sehingga ${tex.inline(String.raw`T(\mathbf{x}) = \mathbf{x} + ${cv([1, 0])}`)}, sebuah translasi, tidak linear.</p>
      <p>Gambar menerapkan ${tex.inline(String.raw`A = ${mt(M.AL)}`)} pada ${tex.inline(String.raw`\mathbf{u} = ${cv(M.LU_)}`)}, ${tex.inline(String.raw`\mathbf{v} = ${cv(M.LV)}`)} dan jumlahnya ${tex.inline(cv(M.LW))}:</p>
      <div class="eq">${tex(String.raw`A\mathbf{u} = ${cv(M.AU)},\quad A\mathbf{v} = ${cv(M.AV)},\quad A(\mathbf{u} + \mathbf{v}) = ${cv(M.AW)} = A\mathbf{u} + A\mathbf{v}`)}</div>
      <p>Jajargenjang pada <b>u</b> dan <b>v</b> dibawa menjadi jajargenjang pada <i>A</i><b>u</b> dan <i>A</i><b>v</b>, diagonalnya menjadi diagonalnya. Hanya itu yang dikatakan kelinearan, yang digambar: <b>pemetaan linear membawa jajargenjang menjadi jajargenjang</b>. Dengan menggabungkan kedua aturan, ${tex.inline(String.raw`T(c_1\mathbf{v}_1 + \cdots + c_p\mathbf{v}_p) = c_1T(\mathbf{v}_1) + \cdots + c_pT(\mathbf{v}_p)`)}: pemetaan linear menghormati setiap kombinasi linear. Para insinyur menyebutnya <b>prinsip superposisi</b>.</p>`,
    cam: cam('lin', 12, { az: 5, dy: 0.4 }), lit: 'lW', look: {}, scene: 'lin',
    fig: "A(u + v) = Au + Av",
  },
  {
    kicker: '2.2', title: "Matriks sebuah transformasi linear", sub: "kolom-kolomnya adalah bayangan e₁ dan e₂",
    body: `
      <p class="lede">Setiap vektor adalah kombinasi dari vektor-vektor satuan, ${tex.inline(String.raw`\mathbf{x} = x_1\mathbf{e}_1 + x_2\mathbf{e}_2`)}, sehingga menurut kelinearan ${tex.inline(String.raw`T(\mathbf{x}) = x_1T(\mathbf{e}_1) + x_2T(\mathbf{e}_2)`)}. Dengan mengetahui ke mana vektor-vektor satuan pergi, kita tahu ke mana segala sesuatu pergi.</p>
      <p>Jadi setiap transformasi linear dari ${tex.inline(String.raw`\mathbb{R}^n`)} ke ${tex.inline(String.raw`\mathbb{R}^m`)} adalah transformasi matriks, dengan <b>matriks standar</b>-nya</p>
      <div class="eq">${tex(String.raw`A = \begin{bmatrix} T(\mathbf{e}_1) & T(\mathbf{e}_2) & \cdots & T(\mathbf{e}_n) \end{bmatrix}`)}</div>
      <p>Untuk mencari matriks, tanyakan ke mana setiap vektor satuan mendarat dan tulis jawabannya sebagai kolom. Keempat matriks pada gambar:</p>
      <ul>
        ${M.GALLERY.map(({ name, A }) => `<li><b>${name}</b>: ${tex.inline(mt(A.map(r => r.map(x => +x.toFixed(3)))))}</li>`).join('')}
      </ul>
      <p>Kolom-kolom rotasi adalah ${tex.inline(String.raw`\langle \cos 60^\circ, \sin 60^\circ \rangle`)} dan ${tex.inline(String.raw`\langle -\sin 60^\circ, \cos 60^\circ \rangle`)}, sehingga komponen eksaknya adalah ${tex.inline(String.raw`\tfrac12`)} dan ${tex.inline(String.raw`\pm\tfrac{\sqrt3}{2}`)}.</p>
      <p>Transformasi bersifat <b>satu-ke-satu</b> jika tidak ada dua vektor yang memiliki bayangan sama, yang untuk matriks berarti kolom-kolomnya bebas linear. Transformasi bersifat <b>pada</b> (onto) jika setiap vektor di ${tex.inline(String.raw`\mathbb{R}^m`)} adalah bayangan, yang berarti kolom-kolomnya merentang ${tex.inline(String.raw`\mathbb{R}^m`)}. Proyeksi tidak keduanya: proyeksi memipihkan bidang ke sumbu <i>x</i>, mengirim ⟨1, 0⟩ dan ⟨1, 1⟩ ke tempat yang sama dan tidak ada vektor di luar sumbu yang menjadi bayangan.</p>`,
    cam: cam('std', 15, { az: 3 }), lit: 'gshear', look: {}, scene: 'std',
    fig: "Empat matriks standar, menurut kolom-kolomnya",
  },
  {
    kicker: '2.3', title: "Operasi matriks", sub: "perkalian berarti melakukan yang satu, lalu yang lain",
    body: `
      <p class="lede">Matriks-matriks berukuran sama dijumlahkan komponen demi komponen dan dikalikan skalar komponen demi komponen. Operasi yang menarik adalah hasil kali. Menerapkan <i>B</i>, lalu <i>A</i>, mengirim <b>x</b> ke ${tex.inline(String.raw`A(B\mathbf{x})`)}; satu matriks yang melakukan keduanya adalah <b>hasil kali</b> <i>AB</i>, yang kolom-kolomnya adalah <i>A</i> dikalikan kolom-kolom <i>B</i>:</p>
      <div class="eq">${tex(String.raw`AB = \begin{bmatrix} A\mathbf{b}_1 & A\mathbf{b}_2 & \cdots & A\mathbf{b}_p \end{bmatrix}`)}</div>
      <p>Komponen demi komponen, inilah <b>aturan baris–kolom</b>: komponen (<i>i</i>, <i>j</i>) dari <i>AB</i> adalah hasil kali titik baris <i>i</i> dari <i>A</i> dengan kolom <i>j</i> dari <i>B</i>. <i>AB</i> terdefinisi jika banyak kolom <i>A</i> sama dengan banyak baris <i>B</i>: matriks <i>m</i> × <i>n</i> dikali matriks <i>n</i> × <i>p</i> menghasilkan matriks <i>m</i> × <i>p</i>.</p>
      <p>Urutan penting. Misalkan <i>A</i> memutar bidang 90° dan <i>B</i> menggesernya (shear):</p>
      <div class="eq">${tex(String.raw`A = ${mt(M.PA)},\ B = ${mt(M.PB)}, \quad AB = ${mt(M.PAB)},\ BA = ${mt(M.PBA)}`)}</div>
      <p>Menggeser lalu memutar (<i>AB</i>, kiri) dan memutar lalu menggeser (<i>BA</i>, kanan) menempatkan bendera di tempat yang berbeda. Pada umumnya ${tex.inline(String.raw`AB \ne BA`)}, dan ${tex.inline(String.raw`AB = AC`)} tidak berarti ${tex.inline(String.raw`B = C`)}. Yang berlaku: ${tex.inline(String.raw`A(BC) = (AB)C`)}, ${tex.inline(String.raw`A(B + C) = AB + AC`)}, dan matriks identitas <i>I</i> tidak mengubah apa pun.</p>
      <p><b>Transpos</b> ${tex.inline(String.raw`A^T`)} menukar baris dan kolom, dan membalik urutan hasil kali: ${tex.inline(String.raw`(AB)^T = B^TA^T`)}. Pangkat adalah hasil kali berulang: ${tex.inline(String.raw`A^k = A \cdots A`)}.</p>`,
    cam: cam('prod', 14, { az: 0, dy: 0.4 }), lit: 'pAB', look: {}, scene: 'prod',
    fig: "AB dan BA: dua gerakan yang sama, dalam dua urutan",
  },
  {
    kicker: '2.4', title: "Invers sebuah matriks", sub: "membatalkan sebuah transformasi",
    body: `
      <p class="lede">Matriks persegi <i>A</i> <b>dapat dibalik</b> (invertibel) jika ada matriks ${tex.inline('A^{-1}')} yang membatalkannya: ${tex.inline(String.raw`A^{-1}A = AA^{-1} = I`)}. Maka ${tex.inline(String.raw`A\mathbf{x} = \mathbf{b}`)} memiliki tepat satu penyelesaian untuk setiap <b>b</b>, yaitu ${tex.inline(String.raw`\mathbf{x} = A^{-1}\mathbf{b}`)}.</p>
      <p>Untuk matriks 2 × 2 ${tex.inline(String.raw`\begin{bmatrix} a & b \\ c & d \end{bmatrix}`)} dengan ${tex.inline(String.raw`ad - bc \ne 0`)}, tukar diagonalnya, negatifkan sisanya, dan bagi dengan ${tex.inline("ad - bc")}. Matriks pada gambar memiliki ${tex.inline(`ad - bc = ${M.det(M.AI)}`)}:</p>
      <div class="eq">${tex(String.raw`A = ${mt(M.AI)}, \quad A^{-1} = ${mt(M.AII)}, \quad A^{-1}${cv(M.IB)} = ${cv(M.IX)}`)}</div>
      <p>Pada gambar, <i>A</i> membawa bendera, dan titik <b>x</b> = ${vec(M.IX)} ke <b>b</b> = ${vec(M.IB)}; kemudian ${tex.inline('A^{-1}')} membawa keduanya pulang.</p>
      <p>Untuk matriks yang lebih besar, reduksi baris <i>A</i> di samping <i>I</i>: jika <i>A</i> tereduksi menjadi <i>I</i>, langkah yang sama mengubah <i>I</i> menjadi ${tex.inline('A^{-1}')}, dan jika tidak, <i>A</i> tidak memiliki invers.</p>
      <div class="eq">${tex(String.raw`\left[\begin{array}{rrr|rrr} 1 & 0 & 1 & 1 & 0 & 0 \\ 0 & 1 & 1 & 0 & 1 & 0 \\ 1 & 1 & 0 & 0 & 0 & 1 \end{array}\right] \to \left[\begin{array}{rrr|rrr} 1 & 0 & 0 & \frac12 & -\frac12 & \frac12 \\ 0 & 1 & 0 & -\frac12 & \frac12 & \frac12 \\ 0 & 0 & 1 & \frac12 & \frac12 & -\frac12 \end{array}\right]`)}</div>
      <p>Invers membalik urutan hasil kali, seperti melepas kaus kaki dan sepatu: ${tex.inline(String.raw`(AB)^{-1} = B^{-1}A^{-1}`)}. Juga ${tex.inline(String.raw`(A^{-1})^{-1} = A`)} dan ${tex.inline(String.raw`(A^T)^{-1} = (A^{-1})^T`)}.</p>`,
    cam: cam('inv', 12, { az: -5, dy: 0.5 }), lit: 'nSolve', look: {}, scene: 'inv',
    fig: "A, lalu A⁻¹ membawanya pulang",
  },
  {
    kicker: '2.5', title: "Teorema matriks yang dapat dibalik", sub: "banyak pertanyaan, satu jawaban",
    body: `
      <p class="lede">Untuk matriks persegi <i>A</i> berukuran <i>n</i> × <i>n</i>, pernyataan-pernyataan berikut <b>semuanya benar atau semuanya salah</b>:</p>
      <ul>
        <li><i>A</i> dapat dibalik.</li>
        <li><i>A</i> tereduksi baris menjadi <i>I</i>; matriks itu memiliki <i>n</i> pivot.</li>
        <li>${tex.inline(String.raw`A\mathbf{x} = \mathbf{0}`)} hanya memiliki penyelesaian trivial; kolom-kolomnya bebas linear; ${tex.inline(String.raw`\mathbf{x} \mapsto A\mathbf{x}`)} bersifat satu-ke-satu.</li>
        <li>${tex.inline(String.raw`A\mathbf{x} = \mathbf{b}`)} memiliki penyelesaian untuk setiap <b>b</b>; kolom-kolomnya merentang ${tex.inline(String.raw`\mathbb{R}^n`)}; ${tex.inline(String.raw`\mathbf{x} \mapsto A\mathbf{x}`)} bersifat pada (onto).</li>
        <li>${tex.inline('A^T')} dapat dibalik; ${tex.inline(String.raw`\det A \ne 0`)} (Bab 3).</li>
      </ul>
      <p>Jadi, untuk matriks persegi, satu-ke-satu dan pada selalu berjalan bersama. Gambar menunjukkan seperti apa kegagalan itu. ${tex.inline(String.raw`S = ${mt(M.SG)}`)} memiliki kolom-kolom pada satu garis, karena ${tex.inline(String.raw`${cv([2, 1])} = 2${cv([1, 0.5])}`)}. Matriks itu menghimpit seluruh bidang ke garis tersebut (biru): setiap keluaran adalah kelipatan ⟨2, 1⟩, sehingga ${tex.inline(String.raw`S\mathbf{x} = \mathbf{b}`)} tidak memiliki penyelesaian untuk <b>b</b> mana pun di luar garis itu.</p>
      <p>Dan matriks itu tidak satu-ke-satu: setiap kelipatan ${vec(M.SG_NULL)} (merah) mendarat di <b>0</b>, karena ${tex.inline(String.raw`S${cv(M.SG_NULL)} = ${cv(M.app(M.SG, M.SG_NULL))}`)}. Seluruh garis titik runtuh menjadi satu titik. Tidak ada yang dapat memulihkan bidang yang telah pipih: <i>S</i> tidak memiliki invers.</p>`,
    cam: cam('imt', 12.5, { az: 4, dy: 0.2 }), lit: 'sNull', look: {}, scene: 'imt',
    fig: "Matriks singular memipihkan bidang",
  },
  {
    kicker: '2.6', title: "Faktorisasi LU", sub: "eliminasi, disimpan untuk dipakai ulang",
    body: `
      <p class="lede">Reduksi baris tanpa pertukaran menuliskan <i>A</i> sebagai <i>LU</i>: <i>U</i> adalah bentuk eselon, segitiga atas, dan <i>L</i> adalah segitiga bawah dengan angka 1 pada diagonalnya, yang menyimpan pengali yang dipakai eliminasi.</p>
      <div class="eq">${tex(String.raw`${mt(M.LA)} = ${mt(M.LL)}${mt(M.LUu)}`)}</div>
      <p>Di sini eliminasi mengurangkan ${M.LL[1][0]} × baris 1 dari baris 2, dan ${M.LL[1][0]} itu berada di <i>L</i>. Sebagai transformasi, <i>A</i> = <i>LU</i> berarti <i>U</i> bekerja lebih dulu (regangan dan pergeseran sepanjang sumbu <i>x</i>), kemudian <i>L</i> (pergeseran sepanjang sumbu <i>y</i>), seperti yang ditunjukkan gambar.</p>
      <p>Untuk menyelesaikan ${tex.inline(String.raw`A\mathbf{x} = \mathbf{b}`)} dengan ${tex.inline(String.raw`\mathbf{b} = ${cv(M.LB)}`)}, selesaikan dua sistem segitiga, masing-masing dengan substitusi:</p>
      <div class="eq">${tex(String.raw`L\mathbf{y} = \mathbf{b} \Rightarrow \mathbf{y} = ${cv(M.LY)}, \qquad U\mathbf{x} = \mathbf{y} \Rightarrow \mathbf{x} = ${cv(M.LX)}`)}</div>
      <p>Periksa: ${tex.inline(String.raw`${mt(M.LA)}${cv(M.LX)} = ${cv(M.app(M.LA, M.LX))}`)}. Mengapa repot? Memfaktorkan matriks <i>n</i> × <i>n</i> memerlukan sekitar ${tex.inline(String.raw`\tfrac23 n^3`)} operasi aritmetika, sekali saja; setiap <b>b</b> baru kemudian hanya memerlukan sekitar ${tex.inline('2n^2')}. Perangkat lunak rekayasa yang menyelesaikan sistem yang sama untuk ribuan ruas kanan (beban pada jembatan, masukan pada rangkaian) memfaktorkan sekali dan memakai ulang <i>L</i> dan <i>U</i>.</p>`,
    cam: cam('lu', 13, { az: 5, dy: 0.9 }), lit: 'uPaper', look: {}, scene: 'lu',
    fig: "U lebih dulu, lalu L: bersama-sama A",
  },
  {
    kicker: '2.7', title: "Matriks dalam grafika komputer", sub: "satu koordinat tambahan, dan perpindahan menjadi hasil kali",
    body: `
      <p class="lede">Matriks 2 × 2 dapat memutar, mencerminkan, menggeser (shear), dan meregangkan, tetapi tidak pernah dapat menggeser posisi (translasi): matriks itu selalu menjaga titik asal tetap. Grafika memerlukan translasi juga, sehingga setiap titik diberi koordinat ketiga, yaitu 1. Dalam <b>koordinat homogen</b> ini, (<i>x</i>, <i>y</i>) menjadi ${tex.inline(String.raw`(x, y, 1)`)}, dan translasi sebesar (<i>h</i>, <i>k</i>) adalah sebuah matriks:</p>
      <div class="eq">${tex(String.raw`\begin{bmatrix} 1 & 0 & h \\ 0 & 1 & k \\ 0 & 0 & 1 \end{bmatrix}${"\\begin{bmatrix} x \\\\ y \\\\ 1 \\end{bmatrix}"} = ${"\\begin{bmatrix} x + h \\\\ y + k \\\\ 1 \\end{bmatrix}"}`)}</div>
      <p>Sekarang setiap gerakan adalah matriks 3 × 3, dan serangkaian gerakan adalah satu hasil kali. Untuk memutar bendera sebesar ${M.HDEG}° terhadap titik (${M.HC.join(', ')}) dan bukan terhadap titik asal: geser (${M.HC.join(', ')}) ke titik asal, putar, lalu geser kembali. Dibaca dari kanan ke kiri,</p>
      <div class="eq">${tex(String.raw`\begin{bmatrix} 1 & 0 & ${M.HC[0]} \\ 0 & 1 & ${M.HC[1]} \\ 0 & 0 & 1 \end{bmatrix}\begin{bmatrix} 0 & -1 & 0 \\ 1 & 0 & 0 \\ 0 & 0 & 1 \end{bmatrix}\begin{bmatrix} 1 & 0 & -${M.HC[0]} \\ 0 & 1 & -${M.HC[1]} \\ 0 & 0 & 1 \end{bmatrix} = ${mt(H)}`)}</div>
      <p>Periksa satu sudut: sudut bendera di (3, 1) pergi ke ${tex.inline(String.raw`${mt(H)}${"\\begin{bmatrix} 3 \\\\ 1 \\\\ 1 \\end{bmatrix}"} = ${cv([...M.happ(M.H90, [3, 1]).map(v => +v.toFixed(9)), 1])}`)}, seperempat putaran terhadap (2, 1).</p>
      <p>Grafika 3D memakai matriks 4 × 4 dengan cara yang sama, dengan koordinat keempat; chip grafis mengalikan jutaan titik dengan matriks-matriks itu pada setiap bingkai. Gambar-gambar dalam buku ini digambar dengan cara itu.</p>`,
    cam: cam('homog', 12, { az: -5, dy: 0.5 }), lit: 'hFlag', look: {}, scene: 'homog',
    fig: "Putaran terhadap sebuah titik, sebagai satu hasil kali 3 × 3",
  },
];

const mstr = A => `[[${A.map(r => r.map(x => g(x, 2)).join(', ')).join('], [')}]]`;
const cur = (k, s, f) => mstr(f(P(k, s)));
export const PLATES = {
  oPaper: { text: "Kertas berpetak, dibawa oleh matriks saat ini. Garis-garis tetap lurus, sejajar, dan berjarak sama; titik asal tetap di tempatnya.", facts: s => [['matrix', cur('open', s, u => M.chain(u, M.OPEN))]] },
  oPaperCols: { text: "Bayangan e₁ (merah) dan e₂ (biru): kolom pertama dan kolom kedua matriks.", facts: s => { const A = M.chain(P('open', s), M.OPEN); return [["kolom 1", vec([A[0][0], A[1][0]].map(v => +v.toFixed(2)))], ["kolom 2", vec([A[0][1], A[1][1]].map(v => +v.toFixed(2)))]]; } },
  lGrid: { text: "Petak dibawa oleh A = [[2, −1], [1, 1]], tumbuh dari I dan kembali.", facts: s => [["matriks saat ini", cur('lin', s, u => M.lerpM(M.I2, M.AL, M.hold(u)))]] },
  lGhost: { text: "u = ⟨1, 1⟩, v = ⟨1, −1⟩ dan u + v = ⟨2, 0⟩ sebelum A bekerja.", facts: () => [['u', vec(M.LU_)], ['v', vec(M.LV)], ["u + v", vec(M.LW)]] },
  lU: { text: "Bayangan u: A⟨1, 1⟩ = ⟨2 − 1, 1 + 1⟩.", facts: () => [["Au", vec(M.AU)]] },
  lV: { text: "Bayangan v: A⟨1, −1⟩ = ⟨2 + 1, 1 − 1⟩.", facts: () => [["Av", vec(M.AV)]] },
  lW: { text: "Bayangan u + v. Bayangan itu adalah diagonal jajargenjang pada Au dan Av: A(u + v) = Au + Av.", facts: () => [['A(u + v)', vec(M.AW)], ["Au + Av", vec(M.add(M.AU, M.AV))]] },
  ...Object.fromEntries(M.GALLERY.flatMap(({ key, name, A }) => [[`g${key}`, { text: `${name}. Its columns are where e₁ and e₂ land.`, facts: () => [['matrix', mstr(A)], ['det', g(M.det(A), 3)]] }],
    [`g${key}Cols`, { text: "T(e₁) berwarna merah dan T(e₂) berwarna biru: bacalah sebagai kolom-kolomnya.", facts: () => [['T(e₁)', vec([A[0][0], A[1][0]].map(v => +v.toFixed(3)))], ['T(e₂)', vec([A[0][1], A[1][1]].map(v => +v.toFixed(3)))]] }]])),
  pAB: { text: "AB: geser dulu (B), lalu putar (A). Baca hasil kali dari kanan ke kiri.", facts: () => [['AB', mstr(M.PAB)]] },
  pABCols: { text: "Kolom-kolom hasil kali sejauh ini.", facts: s => { const A = M.prodAt(P('prod', s), M.PB, M.PA); return [["matriks saat ini", mstr(A)]]; } },
  pBA: { text: "BA: putar dulu (A), lalu geser (B). Matriks yang berbeda, sehingga tempatnya berbeda.", facts: () => [['BA', mstr(M.PBA)]] },
  pBACols: { text: "Kolom-kolom hasil kali sejauh ini.", facts: s => [["matriks saat ini", mstr(M.prodAt(P('prod', s), M.PA, M.PB))]] },
  nPaper: { text: "Kertas di bawah A = [[2, 1], [1, 1]], lalu di bawah A⁻¹ = [[1, −1], [−1, 2]], yang mengembalikannya.", facts: s => [["matriks saat ini", cur('inv', s, M.invAt)], ["det A", g(M.det(M.AI))]] },
  nPaperCols: { text: "Kolom-kolom matriks saat ini.", facts: s => [["matriks saat ini", cur('inv', s, M.invAt)]] },
  nSolve: { text: "x = ⟨1, 1⟩ adalah satu-satunya vektor dengan Ax = b = ⟨3, 2⟩; A⁻¹ mencarinya dari b.", facts: () => [['b', vec(M.IB)], ['A⁻¹b', vec(M.IX)]] },
  sDots: { text: "Kisi 5 × 5 titik, dibawa oleh S = [[1, 2], [½, 1]]. Semuanya mendarat pada garis melalui ⟨2, 1⟩.", facts: s => [["matriks saat ini", cur('imt', s, M.imtAt)], ["det saat ini", g(M.det(M.imtAt(P('imt', s))), 3)]] },
  sNull: { text: "Kelipatan ⟨−2, 1⟩. S mengirim semuanya ke 0: ⟨−2 + 2, −1 + 1⟩.", facts: () => [["S⟨−2, 1⟩", vec(M.app(M.SG, M.SG_NULL))]] },
  sCol: { text: "Garis kelipatan ⟨2, 1⟩, tempat setiap keluaran S mendarat. Vektor di luarnya tidak pernah tercapai.", facts: () => [["S⟨1, 0⟩", vec(M.app(M.SG, [1, 0]))], ["S⟨0, 1⟩", vec(M.app(M.SG, [0, 1]))]] },
  uPaper: { text: "Kertas melalui U, lalu L. Hasil kalinya adalah A = [[2, 1], [4, 5]].", facts: s => [["matriks saat ini", cur('lu', s, M.luAt)]] },
  uPaperCols: { text: "Kolom-kolom matriks saat ini; pada akhirnya, kolom-kolom A, yaitu ⟨2, 4⟩ dan ⟨1, 5⟩.", facts: s => [["matriks saat ini", cur('lu', s, M.luAt)]] },
  hFlag: { text: "Bendera, diputar terhadap (2, 1) oleh satu matriks 3 × 3 T(2, 1) R T(−2, −1).", facts: s => [['angle', `${g(M.homogDeg(P('homog', s)), 1)}°`]] },
  hPivot: { text: "Titik yang menjadi pusat putaran. Titik itu tetap di tempatnya: digeser ke 0, diputar (0 tetap 0), digeser kembali.", facts: () => [['pivot', '(2, 1)']] },
  hOrigin: { text: "Titik asal. Matriks 2 × 2 hanya dapat berputar terhadapnya; koordinat homogen memutar terhadap titik mana pun.", facts: () => [["(0, 0) pergi ke", `(${M.happ(M.H90, [0, 0]).map(v => g(v)).join(', ')})`]] },
};
