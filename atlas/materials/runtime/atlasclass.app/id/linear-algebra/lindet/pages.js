// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every number comes from model.js.
import * as M from './model.js';
import { SPOT } from './world.js';
import { tex } from '../engine/tex.js';

const g = (x, n = 3) => { const r = +x.toFixed(n); return (r < 0 ? '−' : '') + Math.abs(r); };
const n = (x, d = 3) => String(+x.toFixed(d) || 0);
const NL = String.raw` \\ `;
const mt = A => String.raw`\begin{bmatrix} ${A.map(r => r.map(x => n(x)).join(' & ')).join(NL)} \end{bmatrix}`;
const dt = A => String.raw`\begin{vmatrix} ${A.map(r => r.map(x => n(x)).join(' & ')).join(NL)} \end{vmatrix}`;
const cv = v => String.raw`\begin{bmatrix} ${v.map(x => n(x)).join(NL)} \end{bmatrix}`;
const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 3 } = {}) => ({ target: [SPOT[k][0] + dx, SPOT[k][1] + dy, 0], az, el, dist: dist * 1.38 });
const P = (k, s) => M.phase(k, s);
const A = M.A3;

export const PAGES = [
  {
    kicker: "Bab 3", title: "Determinan", sub: "seberapa besar sebuah matriks merenggangkan ruang",
    body: `
      <p class="lede">Sebuah matriks persegi memiliki satu bilangan yang menyatakan seberapa besar matriks itu merenggangkan ruang: <b>determinan</b>-nya. Terapkan ${tex.inline(String.raw`A = ${mt(A)}`)} pada kubus satuan, maka kubus menjadi kotak miring, sebuah <b>paralelepipedum</b>, dengan kolom-kolom <i>A</i> sebagai rusuknya. Volumenya adalah ${tex.inline(String.raw`|\det A| = ${M.D3}`)}.</p>
      <p>Setiap daerah, bukan hanya kubus, volumenya dikalikan dengan faktor yang sama: bola bervolume 2 menjadi bola miring bervolume ${2 * M.D3}. Pada bidang, determinan 2 × 2 mengalikan luas.</p>
      <p>Tandanya menyatakan apakah matriks mempertahankan orientasi ruang (positif) atau mengubahnya menjadi bayangan cermin (negatif). Determinan 0 berarti matriks memipihkan ruang, yaitu tepat ketika matriks itu tidak dapat dibalik. Uji tunggal itu, ${tex.inline(String.raw`\det A \ne 0`)}, bergabung ke dalam daftar teorema matriks yang dapat dibalik.</p>`,
    cam: cam('open', 11, { az: -30, el: 18, dy: 0.2 }), lit: 'oBox', look: {}, scene: 'open',
    fig: "Kubus satuan menjadi kotak bervolume 5",
  },
  {
    kicker: '3.1', title: "Determinan 2 × 2 sebagai luas", sub: "ad − bc, dipotong dari sebuah persegi panjang",
    body: `
      <p class="lede">Untuk ${tex.inline(String.raw`A = \begin{bmatrix} a & b \\ c & d \end{bmatrix}`)}, ${tex.inline(String.raw`\det A = ad - bc`)}, dan ${tex.inline(String.raw`|\det A|`)} adalah luas jajargenjang pada kolom ${tex.inline(String.raw`\langle a, c\rangle`)} dan ${tex.inline(String.raw`\langle b, d\rangle`)}.</p>
      <p>Gambar memeriksanya untuk ${tex.inline(String.raw`A = ${mt(M.AR)}`)}. Persegi panjang di sekeliling jajargenjang adalah ${tex.inline(`(a + b)(c + d) = ${M.BOX[0]} \\times ${M.BOX[1]} = ${M.BOX[0] * M.BOX[1]}`)}. Di luar jajargenjang terdapat dua segitiga berluas ${tex.inline(String.raw`\tfrac12 ac`)}, dua segitiga berluas ${tex.inline(String.raw`\tfrac12 bd`)}, dan dua persegi panjang kecil berluas <i>bc</i>:</p>
      <div class="eq">${tex(String.raw`(a + b)(c + d) - ac - bd - 2bc = ad - bc`)}</div>
      <p>Dengan bilangan-bilangan ini, ${tex.inline(`${M.BOX[0] * M.BOX[1]} - ${M.PIECE_SUM} = ${M.ARD} = 3(2) - 1(1)`)}. Menjabarkan ruas kiri membuktikan rumus itu untuk setiap jajargenjang dengan posisi seperti ini.</p>
      <p>Notasi: determinan juga ditulis dengan garis tegak, ${tex.inline(String.raw`${dt(M.AR)} = ${M.ARD}`)}. Transformasi matriks ${tex.inline(String.raw`\mathbf{x} \mapsto A\mathbf{x}`)} mengalikan setiap luas dengan ${tex.inline(String.raw`|\det A|`)}: transformasi ini mengubah persegi satuan menjadi jajargenjang ini, dan setiap bangun dapat dipetakan dengan persegi-persegi kecil.</p>`,
    cam: cam('area', 11.5, { az: 4, dy: 0.2 }), lit: 'aPar', look: {}, scene: 'area',
    fig: "ad − bc: persegi panjang, dikurangi sudut-sudutnya",
  },
  {
    kicker: '3.2', title: "Ekspansi kofaktor", sub: "determinan berukuran berapa pun",
    body: `
      <p class="lede">Determinan <i>n</i> × <i>n</i> dibangun dari determinan (<i>n</i> − 1) × (<i>n</i> − 1). Coret baris <i>i</i> dan kolom <i>j</i> dari <i>A</i> untuk mendapatkan <b>minor</b> ${tex.inline('A_{ij}')}; <b>kofaktor</b>-nya adalah ${tex.inline(String.raw`C_{ij} = (-1)^{i+j}\det A_{ij}`)}, dengan tanda berselang-seling seperti papan catur. Kemudian, sepanjang baris pertama,</p>
      <div class="eq">${tex(String.raw`\det A = a_{11}C_{11} + a_{12}C_{12} + \cdots + a_{1n}C_{1n}`)}</div>
      <p>Untuk matriks pada halaman pembuka:</p>
      <div class="eq">${tex(String.raw`\begin{aligned} ${dt(A)} &= ${A[0][0]}${dt(M.minor(A, 0, 0))} - ${A[0][1]}${dt(M.minor(A, 0, 1))} + ${A[0][2]}${dt(M.minor(A, 0, 2))} \\ &= ${A[0][0]}(${M.COF[0]}) - ${A[0][1]}(${-M.COF[1]}) + 0 = ${M.D3} \end{aligned}`)}</div>
      <p>Ekspansi sepanjang baris atau kolom mana pun memberi bilangan yang sama, jadi pilih yang paling banyak nolnya. Untuk matriks <b>segitiga</b>, ekspansi menyusuri kolom pertama berulang kali menyisakan hanya hasil kali diagonalnya: ${tex.inline(String.raw`\det\begin{bmatrix} 2 & 7 & 1 \\ 0 & 3 & 5 \\ 0 & 0 & 4 \end{bmatrix} = 2 \cdot 3 \cdot 4 = 24`)}.</p>
      <p>Ekspansi kofaktor adalah definisi, bukan metode hitung: determinan 25 × 25 memiliki ${tex.inline("25! \\approx 1.6 \\times 10^{25}")} suku. Reduksi baris (halaman berikutnya) memerlukan sekitar ${tex.inline(String.raw`\tfrac23 n^3`)} operasi, kira-kira sepuluh ribu untuk <i>n</i> = 25.</p>
      <p>Pada gambar, rusuk ketiga kotak bergeser sejajar dengan rusuk pertamanya. Kotak itu miring, tetapi volumenya tetap ${M.D3}: menambahkan kelipatan satu kolom ke kolom lain tidak pernah mengubah determinan.</p>`,
    cam: cam('cof', 11, { az: -34, el: 16, dy: 0.2 }), lit: 'cBox', look: {}, scene: 'cof',
    fig: "Kotak itu miring; volumenya tetap 5",
  },
  {
    kicker: '3.3', title: "Sifat-sifat determinan", sub: "apa yang dilakukan operasi baris",
    body: `
      <p class="lede">Setiap operasi baris mengubah determinan dengan cara tertentu:</p>
      <ul>
        <li><b>Penggantian</b> (menambahkan kelipatan satu baris ke baris lain): tidak berubah.</li>
        <li><b>Pertukaran</b> (menukar dua baris): tandanya berbalik.</li>
        <li><b>Penskalaan</b> satu baris dengan <i>k</i>: determinan dikalikan dengan <i>k</i>.</li>
      </ul>
      <p>Karena ${tex.inline(String.raw`\det A^T = \det A`)}, hal yang sama berlaku untuk operasi kolom, seperti yang diperlihatkan gambar. Mulai dari ${tex.inline(String.raw`${mt(M.PR)}`)}, gambar mengganti kolom kedua dengan kolom kedua dikurangi ⅓ kolom pertama. Jajargenjang digeser menjadi tegak, dan luasnya tetap ${M.det2(M.PR)}. Kemudian kolom kedua digandakan, dan luasnya menjadi dua kali lipat, yaitu ${g(M.det2(M.PR_SCALED))}.</p>
      <p>Ini memberi cara praktis untuk menghitung: reduksi baris ke bentuk eselon <i>U</i>, hanya dengan penggantian dan pertukaran, lalu ${tex.inline(String.raw`\det A = (-1)^r \cdot (\text{product of the diagonal of } U)`)}, dengan <i>r</i> adalah banyaknya pertukaran.</p>
      <div class="eq">${tex(String.raw`${dt([[1, 2, 3], [2, 5, 7], [1, 3, 5]])} = ${dt([[1, 2, 3], [0, 1, 1], [0, 1, 2]])} = ${dt([[1, 2, 3], [0, 1, 1], [0, 0, 1]])} = 1`)}</div>
      <p>Ini juga menjelaskan fakta kunci: reduksi baris tidak pernah mengubah determinan tak nol menjadi 0 atau sebaliknya, sehingga <b>A dapat dibalik tepat ketika det A ≠ 0</b>. Matriks dengan dua baris yang sama, baris nol, atau kolom-kolom yang bergantung linear memiliki determinan 0. Perhatikan juga ${tex.inline(String.raw`\det(kA) = k^n \det A`)} untuk matriks <i>n</i> × <i>n</i>: setiap baris diskalakan.</p>`,
    cam: cam('props', 11.5, { az: -4, dy: 0.5 }), lit: 'pPar', look: {}, scene: 'props',
    fig: "Penggantian mempertahankan luas; penskalaan menggandakannya",
  },
  {
    kicker: '3.4', title: "Determinan hasil kali", sub: "faktor regangan saling dikalikan",
    body: `
      <p class="lede">Untuk matriks persegi yang berukuran sama,</p>
      <div class="eq">${tex(String.raw`\det(AB) = (\det A)(\det B)`)}</div>
      <p>Jika dipandang sebagai peregangan, ini tidak mengejutkan. <i>AB</i> menerapkan <i>B</i>, lalu <i>A</i>. <i>B</i> mengalikan setiap luas dengan ${tex.inline(String.raw`|\det B|`)}, kemudian <i>A</i> mengalikannya dengan ${tex.inline(String.raw`|\det A|`)}. Pada gambar,</p>
      <div class="eq">${tex(String.raw`B = ${mt(M.PB)},\ \det B = ${M.det2(M.PB)}; \quad A = ${mt(M.PA)},\ \det A = ${M.det2(M.PA)}; \quad AB = ${mt(M.PAB)},\ \det AB = ${M.det2(M.PAB)}`)}</div>
      <p>Persegi satuan menjadi jajargenjang berluas ${M.det2(M.PB)}, lalu menjadi jajargenjang berluas ${M.det2(M.PAB)}.</p>
      <p>Akibatnya: ${tex.inline(String.raw`\det(A^{-1}) = 1/\det A`)}, karena ${tex.inline(String.raw`\det A \cdot \det A^{-1} = \det I = 1`)}; dan ${tex.inline(String.raw`\det(A^k) = (\det A)^k`)}. Namun penjumlahan tidak berperilaku demikian: ${tex.inline(String.raw`\det(A + B)`)} biasanya bukan ${tex.inline(String.raw`\det A + \det B`)}. Misalnya ${tex.inline(String.raw`\det I + \det I = 2`)}, sedangkan ${tex.inline(String.raw`\det(2I) = 4`)} untuk matriks 2 × 2.</p>`,
    cam: cam('prod', 12, { az: 4, dy: 0.4 }), lit: 'mSq', look: {}, scene: 'prod',
    fig: "Luas ×2, lalu ×3: seluruhnya ×6",
  },
  {
    kicker: '3.5', title: "Orientasi: determinan negatif", sub: "bayangan cermin",
    body: `
      <p class="lede">Luas tidak pernah negatif, tetapi determinan bisa negatif. Tanda itu mencatat <b>orientasi</b>. Bergerak dari kolom pertama ke kolom kedua berlawanan arah jarum jam, seperti dari <b>e</b>₁ ke <b>e</b>₂, memberi determinan positif; searah jarum jam, determinan negatif.</p>
      <p>Gambar menggeser matriks identitas menuju pencerminan ${tex.inline(String.raw`${mt(M.REF)}`)} melalui matriks-matriks ${tex.inline(String.raw`\begin{bmatrix} 1 - 2t & 0 \\ 0 & 1 \end{bmatrix}`)}. Determinan turun dari 1 melewati 0, saat bendera terhimpit menjadi garis vertikal, hingga −1, saat bendera muncul kembali dengan tulisan terbalik. Lintasan kontinu matriks dari satu orientasi ke orientasi lain harus melewati determinan 0: tidak ada cara mengubah tangan kiri menjadi tangan kanan hanya dengan meregangkan dan memutar.</p>
      <p>Menukar dua kolom menukar urutan rusuk, sehingga tanda berbalik. Dalam tiga dimensi, tanda itu menyatakan apakah kolom-kolomnya membentuk himpunan berorientasi tangan kanan, seperti ${tex.inline(String.raw`\mathbf{e}_1, \mathbf{e}_2, \mathbf{e}_3`)}, atau tangan kiri. <b>Hasil kali silang</b> dalam fisika berasal dari sini: ${tex.inline(String.raw`\mathbf{u} \cdot (\mathbf{v} \times \mathbf{w}) = \det[\,\mathbf{u}\ \mathbf{v}\ \mathbf{w}\,]`)}, sebuah volume bertanda.</p>`,
    cam: cam('orient', 10.5, { az: 0, dy: 0.7 }), lit: 'rFlag', look: {}, scene: 'orient',
    fig: "Melalui det 0 menuju bayangan cermin",
  },
  {
    kicker: '3.6', title: "Aturan Cramer", sub: "penyelesaian sebagai rasio determinan",
    body: `
      <p class="lede">Untuk matriks <i>A</i> berukuran <i>n</i> × <i>n</i> yang dapat dibalik, penyelesaian ${tex.inline(String.raw`A\mathbf{x} = \mathbf{b}`)} memiliki komponen</p>
      <div class="eq">${tex(String.raw`x_i = \frac{\det A_i(\mathbf{b})}{\det A}`)}</div>
      <p>dengan ${tex.inline(String.raw`A_i(\mathbf{b})`)} adalah <i>A</i> yang kolom <i>i</i>-nya diganti oleh <b>b</b>. Untuk ${tex.inline(String.raw`A = ${mt(M.CA)}`)} dan ${tex.inline(String.raw`\mathbf{b} = ${cv(M.CB)}`)}:</p>
      <div class="eq">${tex(String.raw`x_1 = \frac{${dt(M.CA1)}}{${dt(M.CA)}} = \frac{${M.CD1}}{${M.CD}} = ${M.CD1 / M.CD}, \qquad x_2 = \frac{${dt(M.CA2)}}{${M.CD}} = \frac{${M.CD2}}{${M.CD}} = ${M.CD2 / M.CD}`)}</div>
      <p>Gambar menunjukkan alasannya, untuk ${tex.inline('x_1')}. Jajargenjang biru pada ${tex.inline(String.raw`\mathbf{a}_1, \mathbf{a}_2`)} memiliki luas det <i>A</i>. Regangkan sisi pertamanya menjadi ${tex.inline(String.raw`x_1\mathbf{a}_1`)}, maka luasnya dikalikan ${tex.inline('x_1')}. Sekarang geser sisi itu sepanjang ${tex.inline(String.raw`\mathbf{a}_2`)} sampai mencapai ${tex.inline(String.raw`\mathbf{b} = x_1\mathbf{a}_1 + x_2\mathbf{a}_2`)}: sebuah pergeseran (shear), yang mempertahankan luas. Jadi jajargenjang pada <b>b</b> dan ${tex.inline(String.raw`\mathbf{a}_2`)}, yang luasnya ${tex.inline(String.raw`\det A_1(\mathbf{b})`)}, adalah ${tex.inline('x_1')} kali jajargenjang biru.</p>
      <p>Aturan Cramer adalah alat yang bagus untuk sistem 2 × 2 dan 3 × 3 serta untuk pembuktian: aturan ini menunjukkan bagaimana penyelesaian berubah ketika komponen-komponennya berubah. Untuk sistem besar, aturan ini jauh terlalu lambat; komputer melakukan reduksi baris. Jika diterapkan pada kolom-kolom <i>I</i>, aturan ini memberi <b>rumus adjugat</b> ${tex.inline(String.raw`A^{-1} = \tfrac{1}{\det A}\operatorname{adj} A`)}, yang untuk 2 × 2 adalah rumus yang sudah dikenal: tukar dan negatifkan.</p>`,
    cam: cam('cramer', 12.5, { az: 4, dy: 0.9 }), lit: 'kB', look: {}, scene: 'cramer',
    fig: "x₁ sebagai rasio luas",
  },
];

const mstr = X => `[[${X.map(r => r.map(x => g(x, 2)).join(', ')).join('], [')}]]`;
const vol = X => g(M.det3(X), 2);
export const PLATES = {
  oBox: { text: "Kubus satuan yang dibawa oleh A: kotak pada tiga kolom A. Volumenya tumbuh dari 1 menjadi |det A| = 5.", facts: s => { const X = M.openAt(P('open', s)); return [["volume sekarang", vol(X)], ["det A", `${M.D3}`]]; } },
  oBoxCols: { text: "Bayangan e₁, e₂, e₃: kolom-kolom A, yaitu ⟨2, 0, 1⟩, ⟨1, 2, 0⟩, ⟨0, 1, 1⟩, pada kekuatan penuh.", facts: () => [0, 1, 2].map(j => [`column ${j + 1}`, `⟨${M.col(A, j).join(', ')}⟩`]) },
  aPar: { text: "Jajargenjang pada ⟨3, 1⟩ dan ⟨1, 2⟩. Luasnya 3·2 − 1·1 = 5.", facts: () => [['ad', '6'], ['bc', '1'], ['area', `${M.ARD}`]] },
  aCols: { text: "Kedua kolom A: ⟨a, c⟩ dan ⟨b, d⟩.", facts: () => [["⟨a, c⟩", '⟨3, 1⟩'], ["⟨b, d⟩", '⟨1, 2⟩']] },
  aBox: { text: "Persegi panjang yang memuat jajargenjang itu, (a + b) kali (c + d).", facts: () => [['size', `${M.BOX[0]} × ${M.BOX[1]}`], ['area', `${M.BOX[0] * M.BOX[1]}`]] },
  aCut: { text: "Bagian di luar jajargenjang: empat segitiga dan dua persegi, seluruhnya 7 satuan luas.", facts: () => M.PIECES.map((p, k) => [`${p.kind === 'tri' ? 'triangle' : 'square'} ${k + 1}`, g(p.area)]) },
  cBox: { text: "Kotak pada kolom-kolom A, dengan kolom ketiga diganti oleh a₃ + s·a₁. Miring sepanjang satu rusuk mempertahankan alas dan tinggi, sehingga volume juga tetap.", facts: s => [['volume', vol(M.cofAt(P('cof', s)))]] },
  cBoxCols: { text: "Kolom-kolomnya; kolom ketiga bergeser sejajar dengan kolom pertama.", facts: s => { const X = M.cofAt(P('cof', s)); return [["kolom ketiga", `⟨${M.col(X, 2).map(v => g(v, 2)).join(', ')}⟩`]]; } },
  pGhost: { text: "Jajargenjang dari [[3, 1], [1, 2]] sebelum operasi kolom apa pun.", facts: () => [['area', '5']] },
  pPar: { text: "Jajargenjang dari matriks saat ini.", facts: s => { const X = M.propsAt(P('props', s)); return [['matrix', mstr(X)], ['det', g(M.det2(X), 2)], ['step', M.propsStage(P('props', s))]]; } },
  pCols: { text: "Kolom pertama ⟨3, 1⟩ tetap; kolom kedua digeser menjadi tegak, lalu digandakan.", facts: s => { const X = M.propsAt(P('props', s)); return [["kolom 2", `⟨${M.col(X, 1).map(v => g(v, 2)).join(', ')}⟩`]]; } },
  mUnit: { text: "Persegi satuan, luas 1.", facts: () => [['area', '1']] },
  mSq: { text: "Persegi satuan di bawah B, lalu di bawah A juga. Luasnya adalah hasil kali kedua faktor regangan.", facts: s => [["luas saat ini", g(M.det2(M.prodAt(P('prod', s))), 2)], ["det B", `${M.det2(M.PB)}`], ["det AB", `${M.det2(M.PAB)}`]] },
  rGhost: { text: "Bendera sebelumnya: terbaca dari kiri ke kanan, tiang di sebelah kiri.", facts: () => [['det', '1']] },
  rFlag: { text: "Bendera di bawah [[1 − 2t, 0], [0, 1]]. Pada t = ½ ia menjadi garis (det 0); pada t = 1 ia menjadi bayangan cermin (det −1).", facts: s => [['det', g(M.det2(M.orientAt(P('orient', s))), 2)]] },
  rCols: { text: "Kolom pertama bergerak dari ⟨1, 0⟩ melalui ⟨0, 0⟩ ke ⟨−1, 0⟩: putaran dari kolom itu ke kolom kedua berubah dari berlawanan arah jarum jam menjadi searah jarum jam.", facts: s => [["kolom 1", `⟨${g(M.orientAt(P('orient', s))[0][0], 2)}, 0⟩`]] },
  kA: { text: "Jajargenjang pada kolom-kolom A, luas det A = 5.", facts: () => [['a₁', '⟨2, 1⟩'], ['a₂', '⟨1, 3⟩'], ['area', `${M.CD}`]] },
  kB: { text: "Sisi pertamanya diregangkan menjadi x₁a₁ = 2a₁, lalu digeser sepanjang a₂ ke b. Peregangan menggandakan luas; penggeseran mempertahankannya.", facts: s => { const v = M.cramerSide(P('cramer', s)); return [["sisi pertama", `⟨${v.map(x => g(x, 2)).join(', ')}⟩`], ['area', g(M.det2([[v[0], M.CA[0][1]], [v[1], M.CA[1][1]]]), 2)]]; } },
  kb: { text: "b = 2a₁ + a₂: ruas kanan sistem.", facts: () => [['x₁', `${M.CX[0]}`], ['x₂', `${M.CX[1]}`]] },
  kCols: { text: "a₂, rusuk yang dimiliki bersama oleh kedua jajargenjang.", facts: () => [['a₂', '⟨1, 3⟩']] },
};
