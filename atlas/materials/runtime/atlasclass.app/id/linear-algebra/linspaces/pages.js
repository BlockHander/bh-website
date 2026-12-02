// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every number comes from model.js.
import * as M from './model.js';
import { SPOT } from './world.js';
import { tex } from '../engine/tex.js';

const g = (x, n = 2) => { const r = +x.toFixed(n); return (r < 0 ? '−' : '') + Math.abs(r); };
const n = (x, d = 3) => String(+x.toFixed(d) || 0);
const NL = String.raw` \\ `;
const mt = A => String.raw`\begin{bmatrix} ${A.map(r => r.map(x => n(x)).join(' & ')).join(NL)} \end{bmatrix}`;
const cv = v => String.raw`\begin{bmatrix} ${v.map(x => n(x)).join(NL)} \end{bmatrix}`;
const fr = x => { for (const d of [1, 2, 3, 4, 6]) { const k = Math.round(x * d); if (Math.abs(k / d - x) < 1e-9) return d === 1 ? `${k}` : String.raw`${k < 0 ? '-' : ''}\tfrac{${Math.abs(k)}}{${d}}`; } return n(x); };
const mf = A => String.raw`\begin{bmatrix} ${A.map(r => r.map(fr).join(' & ')).join(NL)} \end{bmatrix}`;
const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 3 } = {}) => ({ target: [SPOT[k][0] + dx, SPOT[k][1] + dy, 0], az, el, dist: dist * 1.38 });
const P = (k, s) => M.phase(k, s);
const ang = v => `⟨${v.map(x => g(x)).join(', ')}⟩`;
const A = M.NA;

export const PAGES = [
  {
    kicker: "Bab 4", title: "Ruang vektor", sub: "rentang, basis, dan dimensi",
    body: `
      <p class="lede">Ambil dua vektor di ruang, ${tex.inline(String.raw`\mathbf{a} = ${cv(M.OA)}`)} dan ${tex.inline(String.raw`\mathbf{b} = ${cv(M.OB)}`)}, dan bentuk setiap kombinasi ${tex.inline(String.raw`s\mathbf{a} + t\mathbf{b}`)}. Kombinasi-kombinasi itu memenuhi sebuah bidang melalui titik asal, ${tex.inline("x_1 - 2x_2 + x_3 = 0")}. Pada gambar, bobotnya berubah-ubah, dan panah merah tidak pernah meninggalkan bidang.</p>
      <p>Bidang itu adalah <b>ruang vektor</b> tersendiri: jumlahkan dua vektornya, atau kalikan satu dengan skalar, dan hasilnya tetap di bidang itu. Bidang itu adalah <b>subruang</b> dari ${tex.inline('\\mathbb{R}^3')}, dengan <b>a</b> dan <b>b</b> sebagai <b>basis</b>, dua vektor yang merentangnya tanpa ada yang berlebih. Jadi <b>dimensi</b>-nya adalah 2.</p>
      <p>Bab ini membuat kata-kata itu eksak, dan menemukan dua subruang yang dimiliki setiap matriks: vektor-vektor yang dikirimnya ke nol, dan vektor-vektor yang dapat dicapainya. Dimensi keduanya selalu berjumlah banyaknya kolom.</p>`,
    cam: cam('open', 10.5, { az: -30, el: 18, dy: 0.4 }), lit: 'oComb', look: {}, scene: 'open',
    fig: "Setiap s·a + t·b terletak pada satu bidang",
  },
  {
    kicker: '4.1', title: "Ruang vektor dan subruang", sub: "tertutup terhadap penjumlahan dan perkalian skalar",
    body: `
      <p class="lede"><b>Ruang vektor</b> adalah himpunan <i>V</i> yang berisi objek-objek yang dapat dijumlahkan dan diskalakan, mengikuti sepuluh aturan (aksioma): jumlah dan kelipatan tetap di <i>V</i>; penjumlahan bersifat komutatif dan asosiatif; ada vektor nol dan setiap <b>u</b> memiliki lawan; dan penskalaan bersifat distributif serta berperilaku seperti bilangan. ${tex.inline('\\mathbb{R}^n')} adalah modelnya, tetapi objeknya dapat berupa apa saja yang mengikuti aturan itu: polinomial berderajat paling tinggi <i>n</i> (${tex.inline('\\mathbb{P}_n')}), matriks <i>m</i> × <i>n</i>, fungsi kontinu pada sebuah interval.</p>
      <p><b>Subruang</b> dari <i>V</i> adalah himpunan bagian <i>H</i> dengan tiga sifat:</p>
      <ul>
        <li>vektor nol dari <i>V</i> berada di <i>H</i>;</li>
        <li><i>H</i> tertutup terhadap penjumlahan: <b>u</b>, <b>v</b> di <i>H</i> berarti <b>u</b> + <b>v</b> di <i>H</i>;</li>
        <li><i>H</i> tertutup terhadap penskalaan: <b>u</b> di <i>H</i> berarti <i>c</i><b>u</b> di <i>H</i> untuk setiap skalar <i>c</i>.</li>
      </ul>
      <p>Gambar menguji dua garis di ${tex.inline('\\mathbb{R}^2')}. Pada ${tex.inline("y = x/2")}, yang melalui titik asal, jumlah dua titik kembali jatuh pada garis. Pada ${tex.inline("y = x/2 + 1")} hal itu tidak pernah terjadi: jumlahnya jatuh pada ${tex.inline("y = x/2 + 2")}. Garis itu juga tidak melalui titik asal, yang dengan sendirinya sudah mendiskualifikasinya.</p>
      <p>Contoh andalan: untuk ${tex.inline("\\mathbf{v}_1, \\dots, \\mathbf{v}_p")} mana pun di <i>V</i>, <b>rentangan</b> ${tex.inline("\\operatorname{Span}\\{\\mathbf{v}_1, \\dots, \\mathbf{v}_p\\}")} adalah subruang, karena jumlah atau kelipatan kombinasi linear adalah kombinasi linear yang lain. Satu-satunya subruang dari ${tex.inline('\\mathbb{R}^2')} adalah titik asal saja, garis-garis melalui titik asal, dan ${tex.inline('\\mathbb{R}^2')} itu sendiri.</p>`,
    cam: cam('sub', 15.5, { az: 4, dy: 0.2 }), lit: 'sSums', look: {}, scene: 'sub',
    fig: "Jumlah tetap pada garis melalui 0, dan keluar dari garis yang tidak melaluinya",
  },
  {
    kicker: '4.2', title: "Ruang nol dan ruang kolom", sub: "apa yang dimatikan matriks, dan apa yang dicapainya",
    body: `
      <p class="lede">Matriks <i>A</i> berukuran <i>m</i> × <i>n</i> membawa dua subruang. <b>Ruang nol</b> ${tex.inline("\\operatorname{Nul} A")} adalah himpunan penyelesaian ${tex.inline("A\\mathbf{x} = \\mathbf{0}")}, subruang dari ${tex.inline('\\mathbb{R}^n')}. <b>Ruang kolom</b> ${tex.inline("\\operatorname{Col} A")} adalah rentangan kolom-kolomnya, himpunan semua <b>b</b> yang membuat ${tex.inline("A\\mathbf{x} = \\mathbf{b}")} memiliki penyelesaian, subruang dari ${tex.inline('\\mathbb{R}^m')}.</p>
      <p>Ambil ${tex.inline(String.raw`A = ${mt(A)}`)}, yang kolom ketiganya adalah jumlah dua kolom pertama. Reduksi baris memberi</p>
      <div class="eq">${tex(String.raw`${mt(A)} \sim \begin{bmatrix} 1 & 0 & 1 \\ 0 & 1 & 1 \\ 0 & 0 & 0 \end{bmatrix}`)}</div>
      <p>sehingga ${tex.inline("x_1 = -x_3")}, ${tex.inline("x_2 = -x_3")} dengan ${tex.inline('x_3')} bebas, dan ${tex.inline(String.raw`\operatorname{Nul} A = \operatorname{Span}\left\{${cv(M.NULL)}\right\}`)}: garis merah. Pivot berada di kolom 1 dan 2, sehingga kolom-kolom <i>A</i> itu merentang ${tex.inline("\\operatorname{Col} A")}: bidang biru ${tex.inline("x_3 = x_1 + x_2")}.</p>
      <p>Pada gambar, sebuah titik <b>x</b> berkelana di seluruh ruang, dan <i>A</i><b>x</b> (digambar setengah skala) mengikutinya, tidak pernah meninggalkan bidang. Vektor <b>b</b> di luar bidang, seperti ${tex.inline(String.raw`\langle 1, 1, 0\rangle`)}, membuat ${tex.inline("A\\mathbf{x} = \\mathbf{b}")} tidak konsisten.</p>
      <p>Istilah yang sama berlaku untuk <b>transformasi linear</b> <i>T</i> mana pun: <b>kernel</b>-nya adalah segala sesuatu yang dikirim ke <b>0</b>, dan <b>daerah hasil</b>-nya adalah segala sesuatu yang dicapainya. Untuk ${tex.inline("T(\\mathbf{x}) = A\\mathbf{x}")}, keduanya adalah Nul <i>A</i> dan Col <i>A</i>. Karena <i>A</i> ini sama dengan transposnya, garis merah kebetulan tegak lurus terhadap bidang; bab 6 menjelaskan alasannya.</p>`,
    cam: cam('nulcol', 10.5, { az: -36, el: 16, dy: 0.3 }), lit: 'nNul', look: {}, scene: 'nulcol',
    fig: "Nul A adalah garis, Col A adalah bidang",
  },
  {
    kicker: '4.3', title: "Basis", sub: "cukup vektor untuk merentang, tanpa ada yang berlebih",
    body: `
      <p class="lede"><b>Basis</b> untuk subruang <i>H</i> adalah himpunan vektor yang bebas linear dan merentang <i>H</i>. Terlalu sedikit vektor tidak dapat merentang; terlalu banyak tidak dapat bebas. Basis adalah titik keseimbangan.</p>
      <p><b>Basis standar</b> dari ${tex.inline('\\mathbb{R}^n')} adalah kolom-kolom ${tex.inline("\\mathbf{e}_1, \\dots, \\mathbf{e}_n")} dari matriks identitas. Namun <i>n</i> vektor bebas mana pun di ${tex.inline('\\mathbb{R}^n')} juga membentuk basis (teorema matriks yang dapat dibalik lagi). Gambar mengubah petak persegi dari ${tex.inline("\\mathbf{e}_1, \\mathbf{e}_2")} menjadi petak miring dari ${tex.inline(String.raw`\mathbf{b}_1 = ${cv(M.B1)}`)} dan ${tex.inline(String.raw`\mathbf{b}_2 = ${cv(M.B2)}`)}. Keduanya bebas, karena ${tex.inline(String.raw`\det ${mt(M.PB)} = ${n(M.PB[0][0] * M.PB[1][1] - M.PB[0][1] * M.PB[1][0])} \ne 0`)}, sehingga petaknya tetap menutupi seluruh bidang.</p>
      <p><b>Teorema himpunan perentang.</b> Jika satu vektor dalam himpunan perentang adalah kombinasi dari yang lain, menghapusnya tidak mengubah rentangan. Teruskan penghapusan, dan sebuah basis tersisa. Untuk matriks pada 4.2, kolom 3 = kolom 1 + kolom 2, sehingga</p>
      <div class="eq">${tex(String.raw`\operatorname{Col} A = \operatorname{Span}\left\{${cv(A.map(r => r[0]))}, ${cv(A.map(r => r[1]))}\right\}`)}</div>
      <p>Secara umum, <b>kolom-kolom pivot dari <i>A</i> membentuk basis untuk Col <i>A</i></b>. Ambillah dari <i>A</i> itu sendiri, bukan dari bentuk eselonnya: operasi baris mempertahankan hubungan kebergantungan di antara kolom-kolom tetapi mengubah ruang kolom.</p>
      <p>Untuk Nul <i>A</i>, menyelesaikan ${tex.inline("A\\mathbf{x} = \\mathbf{0}")} dalam bentuk parametrik menghasilkan satu vektor untuk setiap variabel bebas, dan vektor-vektor itu otomatis bebas: sebuah basis.</p>`,
    cam: cam('basis', 12.5, { az: 4, dy: 0.2 }), lit: 'bGrid', look: {}, scene: 'basis',
    fig: "Petak sebuah basis tetap menutupi bidang",
  },
  {
    kicker: '4.4', title: "Sistem koordinat", sub: "vektor yang sama, dengan kata-kata lain",
    body: `
      <p class="lede">Jika ${tex.inline(String.raw`\mathcal{B} = \{\mathbf{b}_1, \dots, \mathbf{b}_n\}`)} adalah basis untuk <i>V</i>, setiap <b>x</b> di <i>V</i> adalah ${tex.inline(String.raw`c_1\mathbf{b}_1 + \cdots + c_n\mathbf{b}_n`)} untuk tepat satu daftar bobot (dua daftar yang berbeda akan memberi hubungan kebergantungan di antara <b>b</b>). Bobot-bobot itu adalah <b>koordinat x relatif terhadap</b> ${tex.inline('\\mathcal{B}')}:</p>
      <div class="eq">${tex(String.raw`[\mathbf{x}]_{\mathcal{B}} = \begin{bmatrix} c_1 \\ \vdots \\ c_n \end{bmatrix}`)}</div>
      <p>Gambar memperagakannya dengan basis pada 4.3: ${M.XC[0]} langkah sebesar ${tex.inline('\\mathbf{b}_1')}, lalu ${M.XC[1]} langkah sebesar ${tex.inline('\\mathbf{b}_2')}, mendarat di</p>
      <div class="eq">${tex(String.raw`${M.XC[0]}${cv(M.B1)} + ${M.XC[1]}${cv(M.B2)} = ${cv(M.XV)}`)}</div>
      <p>sehingga ${tex.inline(String.raw`[\mathbf{x}]_{\mathcal{B}} = ${cv(M.XC)}`)} sedangkan koordinat standar titik yang sama adalah ${tex.inline(String.raw`${cv(M.XV)}`)}. Pada petak-b, <b>x</b> berada pada sebuah persilangan: 3 garis ke samping, 2 garis ke atas.</p>
      <p><b>Matriks perubahan koordinat</b> ${tex.inline(String.raw`P_{\mathcal{B}} = [\,\mathbf{b}_1\ \mathbf{b}_2\,] = ${mt(M.PB)}`)} mengubah koordinat-${tex.inline('\\mathcal{B}')} menjadi koordinat standar, ${tex.inline(String.raw`\mathbf{x} = P_{\mathcal{B}}[\mathbf{x}]_{\mathcal{B}}`)}. Kembalinya memerlukan inversnya:</p>
      <div class="eq">${tex(String.raw`[\mathbf{x}]_{\mathcal{B}} = P_{\mathcal{B}}^{-1}\mathbf{x} = ${mf(M.PBI)}${cv(M.XV)} = ${cv(M.app(M.PBI, M.XV))}`)}</div>
      <p>Koordinat membuat ruang berdimensi <i>n</i> mana pun tampak seperti ${tex.inline('\\mathbb{R}^n')}. Di ${tex.inline('\\mathbb{P}_2')} dengan basis ${tex.inline("\\{1, t, t^2\\}")}, polinomial ${tex.inline("3 - t + 4t^2")} memiliki koordinat ${tex.inline(String.raw`\langle 3, -1, 4\rangle`)}, dan menjumlahkan polinomial sama dengan menjumlahkan vektor koordinatnya. Pemetaan ${tex.inline(String.raw`\mathbf{x} \mapsto [\mathbf{x}]_{\mathcal{B}}`)} adalah suatu <b>isomorfisma</b>: satu-ke-satu, pada, dan linear.</p>`,
    cam: cam('coord', 14.5, { az: 4, dy: 0.2 }), lit: 'kWalk', look: {}, scene: 'coord',
    fig: "x = 3b₁ + 2b₂: koordinat ⟨3, 2⟩",
  },
  {
    kicker: '4.5', title: "Dimensi dan rank", sub: "rank + nullitas = banyaknya kolom",
    body: `
      <p class="lede">Setiap basis dari ruang vektor <i>V</i> memiliki banyak vektor yang sama (himpunan dengan lebih banyak vektor daripada sebuah basis pasti bergantung linear). Banyaknya itu adalah <b>dimensi</b> <i>V</i>: ${tex.inline("\\dim \\mathbb{R}^n = n")}, ${tex.inline("\\dim \\mathbb{P}_n = n + 1")}, bidang melalui titik asal berdimensi 2, dan ${tex.inline('\\{\\mathbf{0}\\}')} berdimensi 0.</p>
      <p>Untuk sebuah matriks, <b>rank</b> adalah ${tex.inline("\\dim \\operatorname{Col} A")}, banyaknya kolom pivot, dan <b>nullitas</b> adalah ${tex.inline("\\dim \\operatorname{Nul} A")}, banyaknya variabel bebas. Setiap kolom termasuk salah satunya, sehingga untuk matriks <i>m</i> × <i>n</i>:</p>
      <div class="eq">${tex(String.raw`\operatorname{rank} A + \dim \operatorname{Nul} A = n`)}</div>
      <p>Inilah <b>teorema rank</b> (disebut juga rank–nullitas). Untuk matriks pada 4.2, ${tex.inline(`${M.RANK} + ${M.NULLITY} = 3`)}. Gambar menerapkan <i>A</i> pada kisi berisi ${M.LATTICE.length} titik yang memenuhi sebuah kubus. Ruang dihimpit: seluruh kisi mendarat pada ruang kolom berdimensi 2, dan titik-titik merah pada garis nol mendarat di titik asal. Satu dimensi hilang, dan dimensi itu tepat adalah ruang nol.</p>
      <p>Rank juga menghitung <b>baris</b> yang bebas: ${tex.inline("\\dim \\operatorname{Row} A = \\operatorname{rank} A")}, karena baris-baris tak nol dari bentuk eselon adalah basis untuk ruang baris dan ada satu untuk setiap pivot. Jadi ${tex.inline("\\operatorname{rank} A^T = \\operatorname{rank} A")}.</p>
      <p>Dua pemakaian cepat. Matriks 5 × 7 memiliki rank paling besar 5, sehingga ruang nolnya berdimensi paling sedikit 2: ${tex.inline("A\\mathbf{x} = \\mathbf{0}")} memiliki penyelesaian tak trivial. Dan matriks <i>n</i> × <i>n</i> dapat dibalik tepat ketika rank-nya <i>n</i>, atau ruang nolnya ${tex.inline('\\{\\mathbf{0}\\}')}: dua butir lagi untuk teorema matriks yang dapat dibalik.</p>`,
    cam: cam('rank', 10.5, { az: -32, el: 18, dy: 0.4 }), lit: 'rLattice', look: {}, scene: 'rank',
    fig: "Seluruh R³ mendarat pada sebuah bidang: 2 + 1 = 3",
  },
];

export const PLATES = {
  oPlane: { text: "Bidang melalui titik asal yang direntang oleh a dan b: setiap titik memenuhi x₁ − 2x₂ + x₃ = 0. Normalnya adalah a × b = ⟨2, −4, 2⟩.", facts: () => [['equation', "x₁ − 2x₂ + x₃ = 0"], ['dimension', '2']] },
  oVecs: { text: "a = ⟨2, 1, 0⟩ dan b = ⟨0, 1, 2⟩. Tidak ada yang merupakan kelipatan yang lain, sehingga keduanya bebas: sebuah basis untuk bidang.", facts: () => [['a', ang(M.OA)], ['b', ang(M.OB)]] },
  oComb: { text: "Kombinasi s·a + t·b dengan bobot yang berubah-ubah. Berapa pun s dan t, kombinasi itu memenuhi x₁ − 2x₂ + x₃ = 0.", facts: s => { const w = M.owts(P('open', s)), v = M.comb(w, [M.OA, M.OB]); return [["s, t", `${g(w[0])}, ${g(w[1])}`], ["s·a + t·b", ang(v)], ["x₁ − 2x₂ + x₃", g(v[0] - 2 * v[1] + v[2])]]; } },
  sLine: { text: "y = x/2, kelipatan ⟨2, 1⟩: garis melalui titik asal, jadi sebuah subruang.", facts: () => [["memuat 0", 'yes'], ['closed', 'yes']] },
  sOff: { text: "y = x/2 + 1: arah yang sama, digeser ke atas. Garis ini tidak melalui titik asal, jadi bukan subruang.", facts: () => [["memuat 0", 'no'], ['closed', 'no']] },
  sSums: { text: "Dua titik pada setiap garis dan jumlahnya. Pada y = x/2 jumlahnya tetap di garis; pada y = x/2 + 1 pergeserannya menjumlah, dan jumlahnya mendarat di y = x/2 + 2.", facts: s => { const [a, b] = M.subST(P('sub', s)), p = M.add(M.LOFF, M.scale(a, M.LD)), q = M.add(M.LOFF, M.scale(b, M.LD)), r = M.add(p, q); return [["jumlah pada garis yang bergeser", ang(r)], ["y − x/2", g(r[1] - r[0] / 2)]]; } },
  nCol: { text: "Col A, direntang oleh kolom-kolom pivot ⟨1, 0, 1⟩ dan ⟨0, 1, 1⟩: bidang x₃ = x₁ + x₂. Ax = b konsisten tepat untuk b pada bidang itu.", facts: () => [['basis', '⟨1, 0, 1⟩, ⟨0, 1, 1⟩'], ["dimensi (rank)", `${M.RANK}`]] },
  nNul: { text: "Nul A, penyelesaian Ax = 0: setiap kelipatan ⟨−1, −1, 1⟩. Titik merah bergeser sepanjang garis itu, dan A mengirim setiap titiknya ke 0.", facts: s => { const x = M.scale(M.nullT(P('nulcol', s)), M.unit(M.NULL)); return [['x', ang(x)], ["Ax", ang(M.app(A, x).map(v => Math.abs(v) < 1e-9 ? 0 : v))], ["dimensi (nullitas)", `${M.NULLITY}`]]; } },
  nX: { text: "Titik x yang berkelana di seluruh ruang (tinta) dan Ax pada setengah skala (biru). Ax tetap pada bidang x₃ = x₁ + x₂.", facts: s => { const x = M.wander(P('nulcol', s)), y = M.app(A, x); return [['x', ang(x)], ["Ax", ang(y)], ["x₃ − x₁ − x₂ dari Ax", g(y[2] - y[0] - y[1])]]; } },
  bGrid: { text: "Garis-garis c₁ = konstan dan c₂ = konstan untuk basis saat ini. Basis R² selalu memberi petak yang menutupi bidang.", facts: s => { const B = M.basisAt(P('basis', s)); return [["det [b₁ b₂]", g(B[0][0] * B[1][1] - B[0][1] * B[1][0])]]; } },
  bVecs: { text: "Vektor-vektor basis, dibawa dari e₁, e₂ ke b₁ = ⟨2, 1⟩, b₂ = ⟨−1, 1⟩.", facts: s => { const B = M.basisAt(P('basis', s)); return [['b₁', ang([B[0][0], B[1][0]])], ['b₂', ang([B[0][1], B[1][1]])]]; } },
  kGrid: { text: "Petak basis {b₁, b₂}. Titik-titik persilangannya adalah titik-titik dengan koordinat-B bilangan bulat.", facts: () => [['P_B', '[[2, −1], [1, 1]]']] },
  kBasis: { text: "b₁ = ⟨2, 1⟩ dan b₂ = ⟨−1, 1⟩, langkah-langkah perjalanan.", facts: () => [['b₁', ang(M.B1)], ['b₂', ang(M.B2)]] },
  kWalk: { text: "Perjalanan dari 0 ke x: 3 langkah b₁ (merah), lalu 2 langkah b₂ (biru). Banyaknya langkah adalah [x]_B.", facts: s => { const [a, b] = M.walk(P('coord', s)); return [['c₁', g(a)], ['c₂', g(b)], ['at', ang(M.comb([a, b], [M.B1, M.B2]))]]; } },
  kX: { text: "x = ⟨4, 5⟩ dalam koordinat standar; [x]_B = ⟨3, 2⟩. Satu titik, dua uraian.", facts: () => [['x', ang(M.XV)], ['[x]_B', ang(M.XC)]] },
  rCol: { text: "Col A, bidang x₃ = x₁ + x₂. Dimensinya, 2, adalah rank A.", facts: () => [['rank', `${M.RANK}`]] },
  rLattice: { text: "27 titik dengan koordinat −1, 0 atau 1, dibawa oleh A (digambar pada skala ¾). Pada kekuatan penuh, semuanya terletak pada Col A.", facts: s => { const X = M.rankAt(P('rank', s)); return [["di luar bidang", `${M.LATTICE.filter(p => { const y = M.app(X, p); return Math.abs(y[2] - y[0] - y[1]) > 1e-6; }).length} of ${M.LATTICE.length}`]]; } },
  rNul: { text: "Garis nol melalui ⟨−1, −1, 1⟩. Titik-titiknya, ±⟨−1, −1, 1⟩ (merah), mendarat di 0: dimensi yang hilang pada A, yaitu nullitas.", facts: () => [['nullity', `${M.NULLITY}`], ["rank + nullitas", `${M.RANK + M.NULLITY}`]] },
};
