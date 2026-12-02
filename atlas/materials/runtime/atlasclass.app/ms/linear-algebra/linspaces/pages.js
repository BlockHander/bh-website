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
    kicker: "Bab 4", title: "Ruang vektor", sub: "rentang, asas dan dimensi",
    body: `
      <p class="lede">Ambil dua vektor dalam ruang, ${tex.inline(String.raw`\mathbf{a} = ${cv(M.OA)}`)} dan ${tex.inline(String.raw`\mathbf{b} = ${cv(M.OB)}`)}, dan bentuk setiap gabungan ${tex.inline(String.raw`s\mathbf{a} + t\mathbf{b}`)}. Gabungan itu memenuhi satah melalui asalan, ${tex.inline("x_1 - 2x_2 + x_3 = 0")}. Dalam rajah, pemberat bergerak, dan anak panah merah tidak pernah meninggalkan satah itu.</p>
      <p>Satah itu ialah <b>ruang vektor</b> dengan sendirinya: tambah dua vektornya, atau skalakan satu, dan anda masih berada dalam satah itu. Ia ialah <b>subruang</b> bagi ${tex.inline('\\mathbb{R}^3')}, dengan <b>a</b> dan <b>b</b> sebagai <b>asas</b>, dua vektor yang merentanginya tanpa lebihan. Maka <b>dimensi</b>nya ialah 2.</p>
      <p>Bab ini menjadikan perkataan-perkataan itu tepat, dan mencari dua subruang yang dimiliki setiap matriks: vektor yang dihantarnya ke sifar, dan vektor yang boleh dicapainya. Dimensi kedua-duanya sentiasa berjumlah bilangan lajur.</p>`,
    cam: cam('open', 10.5, { az: -30, el: 18, dy: 0.4 }), lit: 'oComb', look: {}, scene: 'open',
    fig: "Setiap s·a + t·b terletak pada satu satah",
  },
  {
    kicker: '4.1', title: "Ruang vektor dan subruang", sub: "tertutup di bawah hasil tambah dan gandaan",
    body: `
      <p class="lede"><b>Ruang vektor</b> ialah set <i>V</i> yang objeknya boleh ditambah dan diskalakan, mengikut sepuluh petua (aksiom): hasil tambah dan gandaan kekal dalam <i>V</i>; penambahan bertukar tertib dan bersekutu; terdapat vektor sifar dan setiap <b>u</b> mempunyai negatif; dan penskalaan teragih serta berkelakuan seperti nombor. ${tex.inline('\\mathbb{R}^n')} ialah modelnya, tetapi objek itu boleh jadi apa-apa yang mengikut petua tersebut: polinomial berdarjah paling tinggi <i>n</i> (${tex.inline('\\mathbb{P}_n')}), matriks <i>m</i> × <i>n</i>, fungsi selanjar pada suatu selang.</p>
      <p><b>Subruang</b> bagi <i>V</i> ialah subset <i>H</i> dengan tiga sifat:</p>
      <ul>
        <li>vektor sifar <i>V</i> berada dalam <i>H</i>;</li>
        <li><i>H</i> tertutup di bawah penambahan: <b>u</b>, <b>v</b> dalam <i>H</i> bermakna <b>u</b> + <b>v</b> dalam <i>H</i>;</li>
        <li><i>H</i> tertutup di bawah penskalaan: <b>u</b> dalam <i>H</i> bermakna <i>c</i><b>u</b> dalam <i>H</i> bagi setiap skalar <i>c</i>.</li>
      </ul>
      <p>Rajah menguji dua garis dalam ${tex.inline('\\mathbb{R}^2')}. Pada ${tex.inline("y = x/2")}, yang melalui asalan, hasil tambah dua titik mendarat kembali pada garis itu. Pada ${tex.inline("y = x/2 + 1")} ia tidak pernah berlaku: hasil tambahnya mendarat pada ${tex.inline("y = x/2 + 2")}. Garis itu juga tidak melalui asalan, yang dengan sendirinya melayakkannya digugurkan.</p>
      <p>Contoh utama: bagi sebarang ${tex.inline("\\mathbf{v}_1, \\dots, \\mathbf{v}_p")} dalam <i>V</i>, <b>rentang</b> ${tex.inline("\\operatorname{Span}\\{\\mathbf{v}_1, \\dots, \\mathbf{v}_p\\}")} ialah subruang, kerana hasil tambah atau gandaan gabungan linear ialah gabungan linear yang lain. Satu-satunya subruang bagi ${tex.inline('\\mathbb{R}^2')} ialah asalan sahaja, garis melalui asalan, dan ${tex.inline('\\mathbb{R}^2')} itu sendiri.</p>`,
    cam: cam('sub', 15.5, { az: 4, dy: 0.2 }), lit: 'sSums', look: {}, scene: 'sub',
    fig: "Hasil tambah kekal pada garis melalui 0, dan keluar daripada garis yang tidak melaluinya",
  },
  {
    kicker: '4.2', title: "Ruang nul dan ruang lajur", sub: "apa yang dimusnahkan matriks, dan apa yang dicapainya",
    body: `
      <p class="lede">Matriks <i>m</i> × <i>n</i> <i>A</i> membawa dua subruang. <b>Ruang nul</b> ${tex.inline("\\operatorname{Nul} A")} ialah set penyelesaian ${tex.inline("A\\mathbf{x} = \\mathbf{0}")}, subruang bagi ${tex.inline('\\mathbb{R}^n')}. <b>Ruang lajur</b> ${tex.inline("\\operatorname{Col} A")} ialah rentang lajurnya, set semua <b>b</b> yang ${tex.inline("A\\mathbf{x} = \\mathbf{b}")} mempunyai penyelesaian, subruang bagi ${tex.inline('\\mathbb{R}^m')}.</p>
      <p>Ambil ${tex.inline(String.raw`A = ${mt(A)}`)}, yang lajur ketiganya ialah hasil tambah dua lajur pertama. Penurunan baris memberikan</p>
      <div class="eq">${tex(String.raw`${mt(A)} \sim \begin{bmatrix} 1 & 0 & 1 \\ 0 & 1 & 1 \\ 0 & 0 & 0 \end{bmatrix}`)}</div>
      <p>jadi ${tex.inline("x_1 = -x_3")}, ${tex.inline("x_2 = -x_3")} dengan ${tex.inline('x_3')} bebas, dan ${tex.inline(String.raw`\operatorname{Nul} A = \operatorname{Span}\left\{${cv(M.NULL)}\right\}`)}: garis merah. Pangsi terletak pada lajur 1 dan 2, jadi lajur-lajur <i>A</i> itu merentangkan ${tex.inline("\\operatorname{Col} A")}: satah biru ${tex.inline("x_3 = x_1 + x_2")}.</p>
      <p>Dalam rajah, titik <b>x</b> mengembara ke seluruh ruang, dan <i>A</i><b>x</b> (dilukis pada separuh skala) mengikutinya, tanpa pernah meninggalkan satah. Vektor <b>b</b> di luar satah, seperti ${tex.inline(String.raw`\langle 1, 1, 0\rangle`)}, menjadikan ${tex.inline("A\\mathbf{x} = \\mathbf{b}")} tak konsisten.</p>
      <p>Istilah yang sama sesuai bagi sebarang <b>transformasi linear</b> <i>T</i>: <b>inti</b>nya ialah segala yang dihantar ke <b>0</b>, dan <b>julat</b>nya ialah segala yang dicapainya. Bagi ${tex.inline("T(\\mathbf{x}) = A\\mathbf{x}")}, itulah Nul <i>A</i> dan Col <i>A</i>. Oleh sebab <i>A</i> ini sama dengan transposenya, garis merah kebetulan berserenjang dengan satah; bab 6 menerangkan sebabnya.</p>`,
    cam: cam('nulcol', 10.5, { az: -36, el: 16, dy: 0.3 }), lit: 'nNul', look: {}, scene: 'nulcol',
    fig: "Nul A ialah garis, Col A ialah satah",
  },
  {
    kicker: '4.3', title: "Asas", sub: "cukup vektor untuk merentang, tanpa lebihan",
    body: `
      <p class="lede"><b>Asas</b> bagi subruang <i>H</i> ialah set vektor yang tak bersandar linear dan merentangkan <i>H</i>. Terlalu sedikit vektor tidak boleh merentang; terlalu banyak tidak boleh tak bersandar. Asas ialah titik keseimbangan.</p>
      <p><b>Asas piawai</b> bagi ${tex.inline('\\mathbb{R}^n')} ialah lajur ${tex.inline("\\mathbf{e}_1, \\dots, \\mathbf{e}_n")} matriks identiti. Tetapi sebarang <i>n</i> vektor tak bersandar dalam ${tex.inline('\\mathbb{R}^n')} juga membentuk asas (teorem matriks boleh songsang sekali lagi). Rajah menukar grid segi empat sama ${tex.inline("\\mathbf{e}_1, \\mathbf{e}_2")} kepada grid condong ${tex.inline(String.raw`\mathbf{b}_1 = ${cv(M.B1)}`)} dan ${tex.inline(String.raw`\mathbf{b}_2 = ${cv(M.B2)}`)}. Kedua-duanya tak bersandar, kerana ${tex.inline(String.raw`\det ${mt(M.PB)} = ${n(M.PB[0][0] * M.PB[1][1] - M.PB[0][1] * M.PB[1][0])} \ne 0`)}, jadi gridnya masih meliputi seluruh satah.</p>
      <p><b>Teorem set perentang.</b> Jika satu vektor dalam set perentang ialah gabungan yang lain, membuangnya tidak mengubah rentang. Teruskan membuang dan asas akan kekal. Bagi matriks 4.2, lajur 3 = lajur 1 + lajur 2, jadi</p>
      <div class="eq">${tex(String.raw`\operatorname{Col} A = \operatorname{Span}\left\{${cv(A.map(r => r[0]))}, ${cv(A.map(r => r[1]))}\right\}`)}</div>
      <p>Secara amnya, <b>lajur pangsi bagi <i>A</i> membentuk asas bagi Col <i>A</i></b>. Ambil daripada <i>A</i> itu sendiri, bukan daripada bentuk eselonnya: operasi baris mengekalkan hubungan kebersandaran antara lajur tetapi mengubah ruang lajur.</p>
      <p>Bagi Nul <i>A</i>, menyelesaikan ${tex.inline("A\\mathbf{x} = \\mathbf{0}")} dalam bentuk berparameter memberikan satu vektor bagi setiap pemboleh ubah bebas, dan vektor-vektor itu secara automatik tak bersandar: satu asas.</p>`,
    cam: cam('basis', 12.5, { az: 4, dy: 0.2 }), lit: 'bGrid', look: {}, scene: 'basis',
    fig: "Grid sesuatu asas masih meliputi satah",
  },
  {
    kicker: '4.4', title: "Sistem koordinat", sub: "vektor yang sama, dalam perkataan lain",
    body: `
      <p class="lede">Jika ${tex.inline(String.raw`\mathcal{B} = \{\mathbf{b}_1, \dots, \mathbf{b}_n\}`)} ialah asas bagi <i>V</i>, setiap <b>x</b> dalam <i>V</i> ialah ${tex.inline(String.raw`c_1\mathbf{b}_1 + \cdots + c_n\mathbf{b}_n`)} bagi tepat satu senarai pemberat (dua senarai yang berbeza akan memberikan hubungan kebersandaran antara <b>b</b>). Pemberat itu ialah <b>koordinat x relatif kepada</b> ${tex.inline('\\mathcal{B}')}:</p>
      <div class="eq">${tex(String.raw`[\mathbf{x}]_{\mathcal{B}} = \begin{bmatrix} c_1 \\ \vdots \\ c_n \end{bmatrix}`)}</div>
      <p>Rajah menjalankannya dengan asas 4.3: ${M.XC[0]} langkah ${tex.inline('\\mathbf{b}_1')}, kemudian ${M.XC[1]} langkah ${tex.inline('\\mathbf{b}_2')}, mendarat pada</p>
      <div class="eq">${tex(String.raw`${M.XC[0]}${cv(M.B1)} + ${M.XC[1]}${cv(M.B2)} = ${cv(M.XV)}`)}</div>
      <p>jadi ${tex.inline(String.raw`[\mathbf{x}]_{\mathcal{B}} = ${cv(M.XC)}`)} sedangkan koordinat piawai bagi titik yang sama ialah ${tex.inline(String.raw`${cv(M.XV)}`)}. Pada grid-b, <b>x</b> terletak pada satu persilangan: 3 garis ke sisi, 2 garis ke atas.</p>
      <p><b>Matriks penukaran koordinat</b> ${tex.inline(String.raw`P_{\mathcal{B}} = [\,\mathbf{b}_1\ \mathbf{b}_2\,] = ${mt(M.PB)}`)} menukar koordinat-${tex.inline('\\mathcal{B}')} kepada koordinat piawai, ${tex.inline(String.raw`\mathbf{x} = P_{\mathcal{B}}[\mathbf{x}]_{\mathcal{B}}`)}. Untuk kembali, songsangannya diperlukan:</p>
      <div class="eq">${tex(String.raw`[\mathbf{x}]_{\mathcal{B}} = P_{\mathcal{B}}^{-1}\mathbf{x} = ${mf(M.PBI)}${cv(M.XV)} = ${cv(M.app(M.PBI, M.XV))}`)}</div>
      <p>Koordinat menjadikan sebarang ruang berdimensi <i>n</i> kelihatan seperti ${tex.inline('\\mathbb{R}^n')}. Dalam ${tex.inline('\\mathbb{P}_2')} dengan asas ${tex.inline("\\{1, t, t^2\\}")}, polinomial ${tex.inline("3 - t + 4t^2")} mempunyai koordinat ${tex.inline(String.raw`\langle 3, -1, 4\rangle`)}, dan menambah polinomial ialah menambah vektor koordinatnya. Pemetaan ${tex.inline(String.raw`\mathbf{x} \mapsto [\mathbf{x}]_{\mathcal{B}}`)} ialah <b>isomorfisme</b>: satu ke satu, keseluruh dan linear.</p>`,
    cam: cam('coord', 14.5, { az: 4, dy: 0.2 }), lit: 'kWalk', look: {}, scene: 'coord',
    fig: "x = 3b₁ + 2b₂: koordinat ⟨3, 2⟩",
  },
  {
    kicker: '4.5', title: "Dimensi dan pangkat", sub: "pangkat + nulliti = bilangan lajur",
    body: `
      <p class="lede">Setiap asas bagi ruang vektor <i>V</i> mempunyai bilangan vektor yang sama (set yang mempunyai lebih banyak vektor daripada asas mestilah bersandar). Bilangan itu ialah <b>dimensi</b> <i>V</i>: ${tex.inline("\\dim \\mathbb{R}^n = n")}, ${tex.inline("\\dim \\mathbb{P}_n = n + 1")}, satah melalui asalan berdimensi 2, dan ${tex.inline('\\{\\mathbf{0}\\}')} berdimensi 0.</p>
      <p>Bagi matriks, <b>pangkat</b> ialah ${tex.inline("\\dim \\operatorname{Col} A")}, bilangan lajur pangsi, dan <b>nulliti</b> ialah ${tex.inline("\\dim \\operatorname{Nul} A")}, bilangan pemboleh ubah bebas. Setiap lajur sama ada yang satu atau yang lain, jadi bagi matriks <i>m</i> × <i>n</i>:</p>
      <div class="eq">${tex(String.raw`\operatorname{rank} A + \dim \operatorname{Nul} A = n`)}</div>
      <p>Ini ialah <b>teorem pangkat</b> (juga dipanggil pangkat–nulliti). Bagi matriks 4.2, ${tex.inline(`${M.RANK} + ${M.NULLITY} = 3`)}. Rajah mengenakan <i>A</i> pada kekisi ${M.LATTICE.length} titik yang memenuhi sebuah kubus. Ruang dihimpit: seluruh kekisi mendarat pada ruang lajur berdimensi 2, dan titik merah pada garis nul mendarat pada asalan. Satu dimensi hilang, dan ia tepat ruang nul.</p>
      <p>Pangkat juga mengira <b>baris</b> tak bersandar: ${tex.inline("\\dim \\operatorname{Row} A = \\operatorname{rank} A")}, kerana baris bukan sifar bagi bentuk eselon ialah asas bagi ruang baris dan terdapat satu bagi setiap pangsi. Jadi ${tex.inline("\\operatorname{rank} A^T = \\operatorname{rank} A")}.</p>
      <p>Dua kegunaan pantas. Matriks 5 × 7 mempunyai pangkat paling tinggi 5, jadi ruang nulnya berdimensi sekurang-kurangnya 2: ${tex.inline("A\\mathbf{x} = \\mathbf{0}")} mempunyai penyelesaian tak remeh. Dan matriks <i>n</i> × <i>n</i> boleh disongsangkan tepat apabila pangkatnya <i>n</i>, atau ruang nulnya ${tex.inline('\\{\\mathbf{0}\\}')}: dua lagi butiran untuk teorem matriks boleh songsang.</p>`,
    cam: cam('rank', 10.5, { az: -32, el: 18, dy: 0.4 }), lit: 'rLattice', look: {}, scene: 'rank',
    fig: "Semua R³ mendarat pada satah: 2 + 1 = 3",
  },
];

export const PLATES = {
  oPlane: { text: "Satah melalui asalan yang direntang oleh a dan b: setiap titik x₁ − 2x₂ + x₃ = 0. Normalnya ialah a × b = ⟨2, −4, 2⟩.", facts: () => [['equation', "x₁ − 2x₂ + x₃ = 0"], ['dimension', '2']] },
  oVecs: { text: "a = ⟨2, 1, 0⟩ dan b = ⟨0, 1, 2⟩. Tiada satu pun gandaan yang lain, jadi keduanya tak bersandar: asas bagi satah.", facts: () => [['a', ang(M.OA)], ['b', ang(M.OB)]] },
  oComb: { text: "Gabungan s·a + t·b dengan pemberat yang bergerak. Walau apa pun s dan t, ia memenuhi x₁ − 2x₂ + x₃ = 0.", facts: s => { const w = M.owts(P('open', s)), v = M.comb(w, [M.OA, M.OB]); return [["s, t", `${g(w[0])}, ${g(w[1])}`], ["s·a + t·b", ang(v)], ["x₁ − 2x₂ + x₃", g(v[0] - 2 * v[1] + v[2])]]; } },
  sLine: { text: "y = x/2, gandaan ⟨2, 1⟩: garis melalui asalan, jadi subruang.", facts: () => [["mengandungi 0", 'yes'], ['closed', 'yes']] },
  sOff: { text: "y = x/2 + 1: arah yang sama, dianjak ke atas. Ia tidak melalui asalan, jadi bukan subruang.", facts: () => [["mengandungi 0", 'no'], ['closed', 'no']] },
  sSums: { text: "Dua titik pada setiap garis dan hasil tambahnya. Pada y = x/2 hasil tambah kekal pada garis; pada y = x/2 + 1 anjakan bertambah, dan hasil tambah mendarat pada y = x/2 + 2.", facts: s => { const [a, b] = M.subST(P('sub', s)), p = M.add(M.LOFF, M.scale(a, M.LD)), q = M.add(M.LOFF, M.scale(b, M.LD)), r = M.add(p, q); return [["hasil tambah pada garis yang dianjak", ang(r)], ["y − x/2", g(r[1] - r[0] / 2)]]; } },
  nCol: { text: "Col A, direntang oleh lajur pangsi ⟨1, 0, 1⟩ dan ⟨0, 1, 1⟩: satah x₃ = x₁ + x₂. Ax = b konsisten tepat bagi b pada satah itu.", facts: () => [['basis', '⟨1, 0, 1⟩, ⟨0, 1, 1⟩'], ["dimensi (pangkat)", `${M.RANK}`]] },
  nNul: { text: "Nul A, penyelesaian Ax = 0: setiap gandaan ⟨−1, −1, 1⟩. Titik merah menggelongsor sepanjangnya, dan A menghantar setiap titiknya ke 0.", facts: s => { const x = M.scale(M.nullT(P('nulcol', s)), M.unit(M.NULL)); return [['x', ang(x)], ["Ax", ang(M.app(A, x).map(v => Math.abs(v) < 1e-9 ? 0 : v))], ["dimensi (nulliti)", `${M.NULLITY}`]]; } },
  nX: { text: "Titik x yang mengembara ke seluruh ruang (hitam) dan Ax pada separuh skala (biru). Ax kekal pada satah x₃ = x₁ + x₂.", facts: s => { const x = M.wander(P('nulcol', s)), y = M.app(A, x); return [['x', ang(x)], ["Ax", ang(y)], ["x₃ − x₁ − x₂ bagi Ax", g(y[2] - y[0] - y[1])]]; } },
  bGrid: { text: "Garis c₁ = pemalar dan c₂ = pemalar bagi asas pada ketika ini. Asas R² sentiasa memberikan grid yang meliputi satah.", facts: s => { const B = M.basisAt(P('basis', s)); return [["det [b₁ b₂]", g(B[0][0] * B[1][1] - B[0][1] * B[1][0])]]; } },
  bVecs: { text: "Vektor asas, dibawa daripada e₁, e₂ ke b₁ = ⟨2, 1⟩, b₂ = ⟨−1, 1⟩.", facts: s => { const B = M.basisAt(P('basis', s)); return [['b₁', ang([B[0][0], B[1][0]])], ['b₂', ang([B[0][1], B[1][1]])]]; } },
  kGrid: { text: "Grid asas {b₁, b₂}. Persilangannya ialah titik yang berkoordinat-B nombor bulat.", facts: () => [['P_B', '[[2, −1], [1, 1]]']] },
  kBasis: { text: "b₁ = ⟨2, 1⟩ dan b₂ = ⟨−1, 1⟩, langkah perjalanan itu.", facts: () => [['b₁', ang(M.B1)], ['b₂', ang(M.B2)]] },
  kWalk: { text: "Perjalanan dari 0 ke x: 3 langkah b₁ (merah), kemudian 2 langkah b₂ (biru). Bilangan langkah ialah [x]_B.", facts: s => { const [a, b] = M.walk(P('coord', s)); return [['c₁', g(a)], ['c₂', g(b)], ['at', ang(M.comb([a, b], [M.B1, M.B2]))]]; } },
  kX: { text: "x = ⟨4, 5⟩ dalam koordinat piawai; [x]_B = ⟨3, 2⟩. Satu titik, dua huraian.", facts: () => [['x', ang(M.XV)], ['[x]_B', ang(M.XC)]] },
  rCol: { text: "Col A, satah x₃ = x₁ + x₂. Dimensinya, 2, ialah pangkat A.", facts: () => [['rank', `${M.RANK}`]] },
  rLattice: { text: "27 titik berkoordinat −1, 0 atau 1, dibawa oleh A (dilukis pada skala ¾). Pada kekuatan penuh, setiap satunya terletak pada Col A.", facts: s => { const X = M.rankAt(P('rank', s)); return [["di luar satah", `${M.LATTICE.filter(p => { const y = M.app(X, p); return Math.abs(y[2] - y[0] - y[1]) > 1e-6; }).length} of ${M.LATTICE.length}`]]; } },
  rNul: { text: "Garis nul melalui ⟨−1, −1, 1⟩. Titiknya, ±⟨−1, −1, 1⟩ (merah), mendarat pada 0: dimensi yang hilang oleh A, iaitu nulliti.", facts: () => [['nullity', `${M.NULLITY}`], ["pangkat + nulliti", `${M.RANK + M.NULLITY}`]] },
};
