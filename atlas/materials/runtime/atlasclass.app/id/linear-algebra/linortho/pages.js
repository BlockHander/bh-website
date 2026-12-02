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
const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 3 } = {}) => ({ target: [SPOT[k][0] + dx, SPOT[k][1] + dy, 0], az, el, dist: dist * 1.38 });
const P = (k, s) => M.phase(k, s);
const ang = v => `⟨${v.map(x => g(x)).join(', ')}⟩`;
const XS = M.DATA.map(p => p[0]), YS = M.DATA.map(p => p[1]);
const DA = XS.map(x => [1, x]);

export const PAGES = [
  {
    kicker: "Bab 6", title: "Ortogonalitas dan kuadrat terkecil", sub: "titik terdekat adalah titik yang tegak lurus",
    body: `
      <p class="lede">Lima pengukuran, ${M.DATA.map(p => `(${p[0]}, ${p[1]})`).join(', ')}, dan tidak ada garis yang melalui semuanya. Dalam bentuk matriks, sistem untuk garis ${tex.inline("y = \\beta_0 + \\beta_1 x")} yang melalui setiap titik tidak memiliki penyelesaian. Jadi, manakah garis yang <i>terbaik</i>?</p>
      <p>Gambar mengayunkan sebuah garis percobaan melalui pusat data dan menggambar apa yang meleset pada setiap titik, yaitu <b>sisaan</b> (residu). Jawaban standarnya, <b>kuadrat terkecil</b>, memilih garis yang membuat jumlah kuadrat sisaan sekecil mungkin: di sini ${tex.inline(`y = ${M.B0} + ${M.B1}x`)}, dengan total galat kuadrat ${n(M.SSE)}.</p>
      <p>Di balik itu ada satu fakta geometris. Titik pada garis atau bidang yang paling dekat dengan sebuah titik tertentu ditemukan dengan menjatuhkan sebuah <b>garis tegak lurus</b>, dan aljabar linear dapat menjatuhkan garis tegak lurus dalam dimensi berapa pun. Legendre menerbitkan metode ini pada 1805; Gauss telah memakainya untuk memprediksi di mana planet kerdil Ceres yang hilang akan muncul kembali, dan planet itu ditemukan lagi pada akhir 1801.</p>`,
    cam: cam('open', 13.5, { az: 4, dy: 0.2 }), lit: 'oRes', look: {}, scene: 'open',
    fig: "Garis percobaan, dan apa yang meleset darinya",
  },
  {
    kicker: '6.1', title: "Hasil kali dalam, panjang, dan ortogonalitas", sub: "u · v dan sudut di antaranya",
    body: `
      <p class="lede"><b>Hasil kali dalam</b> (hasil kali titik) dari <b>u</b> dan <b>v</b> di ${tex.inline('\\mathbb{R}^n')} adalah ${tex.inline(String.raw`\mathbf{u} \cdot \mathbf{v} = \mathbf{u}^T\mathbf{v} = u_1v_1 + \cdots + u_nv_n`)}. Hasil kali ini memberi <b>panjang</b> ${tex.inline(String.raw`\|\mathbf{v}\| = \sqrt{\mathbf{v} \cdot \mathbf{v}}`)}, <b>jarak</b> ${tex.inline(String.raw`\|\mathbf{u} - \mathbf{v}\|`)}, dan sudut:</p>
      <div class="eq">${tex(String.raw`\mathbf{u} \cdot \mathbf{v} = \|\mathbf{u}\|\,\|\mathbf{v}\|\cos\theta`)}</div>
      <p>Pada gambar, ${tex.inline(String.raw`\mathbf{u} = ${cv(M.U)}`)} dengan ${tex.inline(String.raw`\|\mathbf{u}\| = \sqrt{10}`)}, dan <b>v</b> yang panjangnya ${M.VLEN} berputar. Hasil kali itu positif selama θ lancip, nol pada sudut siku-siku, dan negatif setelahnya. <b>u</b> dan <b>v</b> <b>ortogonal</b> jika ${tex.inline(String.raw`\mathbf{u} \cdot \mathbf{v} = 0`)}, seperti untuk ${tex.inline(String.raw`\langle -1, 3\rangle`)}: ${tex.inline('3(-1) + 1(3) = 0')}. Maka teorema Pythagoras berlaku: ${tex.inline(String.raw`\|\mathbf{u} + \mathbf{v}\|^2 = \|\mathbf{u}\|^2 + \|\mathbf{v}\|^2`)}.</p>
      <p>Dua ketaksamaan mengikuti dari rumus sudut: ${tex.inline(String.raw`|\mathbf{u} \cdot \mathbf{v}| \le \|\mathbf{u}\|\,\|\mathbf{v}\|`)} (Cauchy–Schwarz) dan ${tex.inline(String.raw`\|\mathbf{u} + \mathbf{v}\| \le \|\mathbf{u}\| + \|\mathbf{v}\|`)} (ketaksamaan segitiga).</p>
      <p>Himpunan semua vektor yang ortogonal terhadap subruang <i>W</i> adalah <b>komplemen ortogonal</b>-nya ${tex.inline('W^\\perp')}, juga sebuah subruang; pada gambar, garis abu-abu adalah komplemen dari Span{<b>u</b>}. Setiap persamaan dari ${tex.inline("A\\mathbf{x} = \\mathbf{0}")} menyatakan bahwa sebuah baris <i>A</i> ortogonal terhadap <b>x</b>, sehingga</p>
      <div class="eq">${tex(String.raw`(\operatorname{Row} A)^\perp = \operatorname{Nul} A, \qquad (\operatorname{Col} A)^\perp = \operatorname{Nul} A^T`)}</div>
      <p>Itulah sebabnya, pada bab 4, garis nol dari matriks simetris tegak lurus terhadap ruang kolomnya.</p>`,
    cam: cam('inner', 11, { az: 4, dy: 0.2 }), lit: 'iV', look: {}, scene: 'inner',
    fig: "u · v berganti tanda pada sudut siku-siku",
  },
  {
    kicker: '6.2', title: "Proyeksi ortogonal pada sebuah garis", sub: "ŷ = (y · u / u · u) u",
    body: `
      <p class="lede">Diberikan <b>u</b> yang tak nol, setiap <b>y</b> terurai menjadi satu bagian searah <b>u</b> dan satu bagian yang ortogonal terhadapnya: ${tex.inline(String.raw`\mathbf{y} = \hat{\mathbf{y}} + \mathbf{z}`)}. Mensyaratkan ${tex.inline(String.raw`(\mathbf{y} - c\mathbf{u}) \cdot \mathbf{u} = 0`)} memberi kelipatannya:</p>
      <div class="eq">${tex(String.raw`\hat{\mathbf{y}} = \frac{\mathbf{y} \cdot \mathbf{u}}{\mathbf{u} \cdot \mathbf{u}}\,\mathbf{u}`)}</div>
      <p>Untuk ${tex.inline(String.raw`\mathbf{y} = ${cv(M.PY)}`)} dan ${tex.inline(String.raw`\mathbf{u} = ${cv(M.PU)}`)}: ${tex.inline(String.raw`\mathbf{y} \cdot \mathbf{u} = 5`)} dan ${tex.inline(String.raw`\mathbf{u} \cdot \mathbf{u} = 5`)}, sehingga ${tex.inline(String.raw`\hat{\mathbf{y}} = ${cv(M.PYH)}`)} dan ${tex.inline(String.raw`\mathbf{z} = ${cv(M.PZ)}`)}. Periksa: ${tex.inline(String.raw`\mathbf{z} \cdot \mathbf{u} = -2 + 2 = 0`)}. Jarak dari <b>y</b> ke garis adalah ${tex.inline(String.raw`\|\mathbf{z}\| = \sqrt5`)}.</p>
      <p>Pada gambar, <b>y</b> berkelana, dan ŷ mengikuti sepanjang garis sehingga <b>z</b> yang putus-putus selalu bertemu garis itu pada sudut siku-siku.</p>
      <p>Proyeksi paling sederhana dengan <b>basis ortogonal</b>, yaitu basis yang vektor-vektornya saling ortogonal berpasangan. Maka bobot untuk <b>y</b> mana pun langsung diperoleh dari hasil kali dalam, ${tex.inline(String.raw`c_j = \frac{\mathbf{y} \cdot \mathbf{u}_j}{\mathbf{u}_j \cdot \mathbf{u}_j}`)}, tanpa reduksi baris. Jika vektor-vektornya juga berpanjang 1, basis itu <b>ortonormal</b>, dan matriks <i>U</i> dengan kolom-kolom ortonormal memenuhi ${tex.inline("U^TU = I")}: matriks itu mempertahankan panjang dan sudut, ${tex.inline(String.raw`\|U\mathbf{x}\| = \|\mathbf{x}\|`)}. Matriks persegi yang demikian adalah <b>matriks ortogonal</b>, dengan ${tex.inline("U^{-1} = U^T")}.</p>`,
    cam: cam('pline', 10.5, { az: 4, dy: 0.2 }), lit: 'pHat', look: {}, scene: 'pline',
    fig: "ŷ adalah tempat jatuhnya garis tegak lurus dari y",
  },
  {
    kicker: '6.3', title: "Proyeksi ortogonal", sub: "hampiran terbaik dalam sebuah subruang",
    body: `
      <p class="lede">Hal yang sama berlaku untuk subruang <i>W</i> mana pun yang memiliki basis ortogonal ${tex.inline(String.raw`\{\mathbf{u}_1, \dots, \mathbf{u}_p\}`)}: proyeksikan pada setiap vektor basis dan jumlahkan.</p>
      <div class="eq">${tex(String.raw`\hat{\mathbf{y}} = \operatorname{proj}_W \mathbf{y} = \frac{\mathbf{y} \cdot \mathbf{u}_1}{\mathbf{u}_1 \cdot \mathbf{u}_1}\mathbf{u}_1 + \cdots + \frac{\mathbf{y} \cdot \mathbf{u}_p}{\mathbf{u}_p \cdot \mathbf{u}_p}\mathbf{u}_p`)}</div>
      <p>Bidang pada gambar direntang oleh ${tex.inline(String.raw`\mathbf{u}_1 = ${cv(M.W1)}`)} dan ${tex.inline(String.raw`\mathbf{u}_2 = ${cv(M.W2)}`)}, yang ortogonal (${tex.inline('-4 + 5 - 1 = 0')}). Untuk ${tex.inline(String.raw`\mathbf{y} = ${cv(M.WY)}`)},</p>
      <div class="eq">${tex(String.raw`\hat{\mathbf{y}} = \frac{9}{30}\mathbf{u}_1 + \frac{3}{6}\mathbf{u}_2 = ${cv(M.WYH)}, \qquad \mathbf{z} = \mathbf{y} - \hat{\mathbf{y}} = ${cv(M.WZ)}`)}</div>
      <p>dan <b>z</b> ortogonal terhadap ${tex.inline('\\mathbf{u}_1')} maupun ${tex.inline('\\mathbf{u}_2')}, sehingga ortogonal terhadap seluruh bidang.</p>
      <p><b>Teorema hampiran terbaik.</b> ŷ adalah titik di <i>W</i> yang paling dekat dengan <b>y</b>: ${tex.inline(String.raw`\|\mathbf{y} - \hat{\mathbf{y}}\| < \|\mathbf{y} - \mathbf{v}\|`)} untuk setiap <b>v</b> lain di <i>W</i>. Alasannya adalah Pythagoras: ${tex.inline(String.raw`\mathbf{y} - \mathbf{v} = (\mathbf{y} - \hat{\mathbf{y}}) + (\hat{\mathbf{y}} - \mathbf{v})`)}, jumlah dua bagian yang ortogonal, sehingga kuadrat panjangnya adalah jumlah kuadrat panjang keduanya. Di sini jarak dari <b>y</b> ke bidang adalah ${tex.inline(String.raw`\|\mathbf{z}\| = \sqrt{9.8} \approx ${M.norm(M.WZ).toFixed(2)}`)}.</p>
      <p>Dengan basis ortonormal sebagai kolom-kolom <i>U</i>, rumusnya menjadi ${tex.inline(String.raw`\operatorname{proj}_W \mathbf{y} = UU^T\mathbf{y}`)}.</p>`,
    cam: cam('pplane', 11, { az: -30, el: 38, dy: 0.3 }), lit: 'wHat', look: {}, scene: 'pplane',
    fig: "y, bayangannya ŷ pada bidang, dan z yang berdiri tegak lurus",
  },
  {
    kicker: '6.4', title: "Proses Gram–Schmidt", sub: "membuat sebuah basis menjadi ortogonal",
    body: `
      <p class="lede">Basis mana pun dapat dibuat ortogonal: pertahankan vektor pertama, lalu dari setiap vektor berikutnya kurangkan proyeksinya pada vektor-vektor yang sudah dibangun. Untuk ${tex.inline(String.raw`\mathbf{x}_1 = ${cv(M.X1)}`)} dan ${tex.inline(String.raw`\mathbf{x}_2 = ${cv(M.X2)}`)}:</p>
      <div class="eq">${tex(String.raw`\mathbf{v}_1 = \mathbf{x}_1, \qquad \mathbf{v}_2 = \mathbf{x}_2 - \frac{\mathbf{x}_2 \cdot \mathbf{v}_1}{\mathbf{v}_1 \cdot \mathbf{v}_1}\mathbf{v}_1 = ${cv(M.X2)} - \frac{4}{5}${cv(M.X1)} = ${cv(M.GV2)}`)}</div>
      <p>Periksa: ${tex.inline(String.raw`\mathbf{v}_1 \cdot \mathbf{v}_2 = -1.2 + 1.2 = 0`)}. Pada gambar, ${tex.inline('\\mathbf{x}_2')} menjatuhkan bayangannya pada ${tex.inline('\\mathbf{x}_1')} dan berdiri pada sudut siku-siku. Rentangannya tidak pernah berubah: ${tex.inline('\\mathbf{v}_2')} adalah kombinasi dari ${tex.inline('\\mathbf{x}_1')} dan ${tex.inline('\\mathbf{x}_2')}.</p>
      <p>Dengan lebih banyak vektor, setiap ${tex.inline('\\mathbf{v}_k')} yang baru mengurangkan proyeksinya pada setiap ${tex.inline('\\mathbf{v}_j')} sebelumnya. Membagi setiap vektor dengan panjangnya menghasilkan basis ortonormal: di sini ${tex.inline(String.raw`\mathbf{q}_1 = \tfrac{1}{\sqrt5}${cv(M.X1)}`)} dan ${tex.inline(String.raw`\mathbf{q}_2 = \tfrac{1}{\sqrt5}${cv([-1, 2])}`)}.</p>
      <p><b>Faktorisasi QR.</b> Mencatat proses itu sebagai matriks menghasilkan ${tex.inline("A = QR")}, dengan kolom-kolom <i>Q</i> ortonormal dan <i>R</i> segitiga atas, ${tex.inline("R = Q^TA")}:</p>
      <div class="eq">${tex(String.raw`${mt([M.X1, M.X2].map((_, i) => [M.X1[i], M.X2[i]]))} = \begin{bmatrix} \frac{2}{\sqrt5} & -\frac{1}{\sqrt5} \\ \frac{1}{\sqrt5} & \frac{2}{\sqrt5} \end{bmatrix}\begin{bmatrix} \sqrt5 & \frac{4}{\sqrt5} \\ 0 & \frac{3}{\sqrt5} \end{bmatrix}`)}</div>
      <p>Komputer memakai QR untuk menyelesaikan masalah kuadrat terkecil dan untuk mencari nilai eigen.</p>`,
    cam: cam('gram', 10, { az: 4, dy: 0.2 }), lit: 'gV2', look: {}, scene: 'gram',
    fig: "x₂ kehilangan bayangannya pada x₁ dan berdiri pada sudut siku-siku",
  },
  {
    kicker: '6.5', title: "Kuadrat terkecil", sub: "persamaan normal A<sup>T</sup>Ax̂ = A<sup>T</sup>b",
    body: `
      <p class="lede">Ketika ${tex.inline("A\\mathbf{x} = \\mathbf{b}")} tidak memiliki penyelesaian, hal terbaik berikutnya adalah ${tex.inline('\\hat{\\mathbf{x}}')} yang membuat ${tex.inline('A\\hat{\\mathbf{x}}')} sedekat mungkin dengan <b>b</b>: sebuah <b>penyelesaian kuadrat terkecil</b>. ${tex.inline('A\\hat{\\mathbf{x}}')} berada di seluruh Col <i>A</i>, sehingga menurut 6.3 yang terdekat adalah proyeksi <b>b</b>, dan galat ${tex.inline(String.raw`\mathbf{b} - A\hat{\mathbf{x}}`)} ortogonal terhadap setiap kolom <i>A</i>. Itu berarti ${tex.inline(String.raw`A^T(\mathbf{b} - A\hat{\mathbf{x}}) = \mathbf{0}`)}:</p>
      <div class="eq">${tex(String.raw`A^TA\hat{\mathbf{x}} = A^T\mathbf{b}`)}</div>
      <p>Inilah <b>persamaan normal</b>. Untuk garis ${tex.inline("y = \\beta_0 + \\beta_1x")} melalui data (hipotetis) pada halaman pembuka, <i>A</i> memiliki satu kolom berisi 1 dan satu kolom berisi nilai-nilai <i>x</i>:</p>
      <div class="eq">${tex(String.raw`A = ${mt(DA)}, \quad \mathbf{y} = ${cv(YS)}, \quad A^TA = ${mt(M.ATA)}, \quad A^T\mathbf{y} = ${cv(M.ATY)}`)}</div>
      <p>Menyelesaikan ${tex.inline(String.raw`${mt(M.ATA)}\boldsymbol\beta = ${cv(M.ATY)}`)} memberi ${tex.inline(`\\beta_0 = ${M.B0},\\ \\beta_1 = ${M.B1}`)}: garis ${tex.inline(`y = ${M.B0} + ${M.B1}x`)}. Sisaannya adalah −0.4, 0.8, −1, 1.2 dan −0.6; kuadrat-kuadratnya berjumlah ${n(M.SSE)}.</p>
      <p>Gambar menggambar setiap sisaan kuadrat sebagai persegi sungguhan. Saat garis percobaan berayun, luas totalnya bertambah pada kedua sisi garis biru dan paling kecil tepat di garis biru. Persamaan normal yang sama dapat mencocokkan parabola, bidang, dan model apa pun yang linear terhadap koefisien-koefisien yang tak diketahui.</p>`,
    cam: cam('lsq', 13.5, { az: 4, dy: 0.2 }), lit: 'lSq', look: {}, scene: 'lsq',
    fig: "Persegi-persegi paling kecil pada garis kuadrat terkecil",
  },
  {
    kicker: '6.6', title: "Matriks simetris dan SVD", sub: "setiap matriks adalah rotasi, regangan, dan rotasi",
    body: `
      <p class="lede">Matriks <b>simetris</b> (${tex.inline("A^T = A")}) memiliki vektor eigen terbaik yang mungkin. <b>Teorema spektral</b>: nilai eigennya real, vektor eigen untuk nilai eigen yang berbeda saling ortogonal, dan matriks itu dapat ditulis ${tex.inline("A = PDP^T")} dengan <i>P</i> ortogonal. Matriks itu meregangkan ruang sepanjang sumbu-sumbu yang saling tegak lurus.</p>
      <p>Matriks apa pun, persegi atau bukan, mendapat perlakuan yang sama melalui matriks simetris ${tex.inline('A^TA')}. Untuk ${tex.inline(String.raw`A = ${mt(M.SA)}`)},</p>
      <div class="eq">${tex(String.raw`A^TA = ${mt(M.SATA)}, \quad \text{eigenvalues } 45 \text{ and } 5, \quad \mathbf{v}_1 = \tfrac{1}{\sqrt2}${cv([1, 1])},\ \mathbf{v}_2 = \tfrac{1}{\sqrt2}${cv([1, -1])}`)}</div>
      <p><b>Nilai singular</b> adalah akar kuadratnya, ${tex.inline(String.raw`\sigma_1 = \sqrt{45} = 3\sqrt5 \approx ${M.SIG[0].toFixed(2)}`)} dan ${tex.inline(String.raw`\sigma_2 = \sqrt5 \approx ${M.SIG[1].toFixed(2)}`)}. Vektor-vektor ${tex.inline("\\mathbf{v}_1, \\mathbf{v}_2")} yang saling tegak lurus mendarat pada vektor-vektor ${tex.inline(String.raw`A\mathbf{v}_i = \sigma_i\mathbf{u}_i`)} yang saling tegak lurus, dengan ${tex.inline(String.raw`\mathbf{u}_1 = \tfrac{1}{\sqrt{10}}${cv([1, 3])}`)} dan ${tex.inline(String.raw`\mathbf{u}_2 = \tfrac{1}{\sqrt{10}}${cv([3, -1])}`)}: sumbu-sumbu elips pada gambar. Itulah <b>dekomposisi nilai singular</b> (SVD):</p>
      <div class="eq">${tex(String.raw`A = U\Sigma V^T, \qquad \Sigma = \begin{bmatrix} 3\sqrt5 & 0 \\ 0 & \sqrt5 \end{bmatrix}`)}</div>
      <p>Dibaca dari kanan ke kiri: ${tex.inline('V^T')} memutar, Σ meregangkan sepanjang sumbu-sumbu, <i>U</i> memutar lagi. Setiap matriks <i>m</i> × <i>n</i> memiliki SVD. Mempertahankan hanya nilai-nilai singular terbesar menghasilkan hampiran peringkat rendah terbaik dari sebuah matriks, itulah cara SVD memampatkan gambar dan menemukan arah-arah utama dalam data (analisis komponen utama).</p>`,
    cam: cam('svd', 13.5, { az: 4, dy: 0.2 }), lit: 'vAxes', look: {}, scene: 'svd',
    fig: "v₁, v₂ yang saling tegak lurus pada lingkaran mendarat pada sumbu-sumbu elips",
  },
];

export const PLATES = {
  oData: { text: "Lima titik, data hipotetis. Sebuah garis yang melalui semuanya akan menyelesaikan sistem yang tidak konsisten.", facts: () => [["x̄, ȳ", `${M.XBAR}, ${M.YBAR}`]] },
  oLine: { text: "Garis percobaan melalui (2, 3), kemiringannya berayun di sekitar 0.8, kemiringan kuadrat terkecil.", facts: s => { const [b0, b1] = M.trial(P('open', s)); return [['line', `y = ${g(b0)} + ${g(b1)}x`], ["jumlah kuadrat", g(M.sse(b0, b1))]]; } },
  oRes: { text: "Sisaan, yᵢ − ŷᵢ. Kuadrat terkecil meminimalkan jumlah kuadratnya, yang paling kecil 3.6.", facts: s => { const [b0, b1] = M.trial(P('open', s)); return [["jumlah kuadrat", g(M.sse(b0, b1))], ["paling kecil", g(M.SSE)]]; } },
  iPerp: { text: "Span{u}⊥: setiap v dengan u · v = 0, garis melalui ⟨−1, 3⟩.", facts: () => [["u · ⟨−1, 3⟩", '0']] },
  iU: { text: "u = ⟨3, 1⟩.", facts: () => [['‖u‖', '√10 ≈ 3.16']] },
  iV: { text: "v, panjang 2, berputar. u · v = ‖u‖‖v‖cos θ: positif untuk θ lancip, 0 pada 90°, negatif setelahnya.", facts: s => { const v = M.vAt(P('inner', s)); return [['v', ang(v)], ["u · v", g(M.dot(M.U, v))], ['θ', `${g(M.angleDeg(M.U, v), 1)}°`]]; } },
  pLine: { text: "Garis L yang direntang oleh u = ⟨2, 1⟩.", facts: () => [["u · u", '5']] },
  pY: { text: "y, berkelana di sekitar ⟨1, 3⟩.", facts: s => [['y', ang(M.yAt(P('pline', s)))]] },
  pHat: { text: "ŷ = (y · u / u · u) u: titik pada L yang paling dekat dengan y.", facts: s => { const y = M.yAt(P('pline', s)); return [["y · u", g(M.dot(y, M.PU))], ['ŷ', ang(M.proj(y, M.PU))]]; } },
  pZ: { text: "z = y − ŷ, bagian y yang ortogonal terhadap L. Panjangnya adalah jarak dari y ke L.", facts: s => { const y = M.yAt(P('pline', s)), z = M.sub(y, M.proj(y, M.PU)); return [['z', ang(z)], ["z · u", g(M.dot(z, M.PU))], ['‖z‖', g(M.norm(z))]]; } },
  wPlane: { text: "Bidang W yang direntang oleh vektor-vektor ortogonal u₁ = ⟨2, 5, −1⟩ dan u₂ = ⟨−2, 1, 1⟩ (digambar lebih pendek).", facts: () => [["u₁ · u₂", '0']] },
  wY: { text: "y, bergerak naik turun melalui ⟨1, 2, 3⟩ tegak lurus terhadap bidang. Bayangannya ŷ tetap di tempat.", facts: s => [['y', ang(M.wyAt(P('pplane', s)))]] },
  wHat: { text: "ŷ = (9/30)u₁ + (3/6)u₂ = ⟨−0.4, 2, 0.2⟩, titik pada W yang paling dekat dengan y.", facts: () => [['ŷ', ang(M.WYH)]] },
  wZ: { text: "z = y − ŷ, ortogonal terhadap u₁ dan u₂. Pada y = ⟨1, 2, 3⟩ nilainya ⟨1.4, 0, 2.8⟩, panjang √9.8.", facts: s => { const y = M.wyAt(P('pplane', s)), z = M.sub(y, M.WYH); return [["z · u₁", g(M.dot(z, M.W1))], ["z · u₂", g(M.dot(z, M.W2))], ['‖z‖', g(M.norm(z))]]; } },
  gLine: { text: "x₁ = ⟨2, 1⟩, dipertahankan sebagai v₁, dan garis yang direntangnya.", facts: () => [['v₁', '⟨2, 1⟩']] },
  gX2: { text: "x₂ = ⟨1, 2⟩, membentuk sudut sekitar 37° terhadap x₁.", facts: () => [["x₁ · x₂", '4']] },
  gShadow: { text: "Proyeksi x₂ pada x₁: (4/5)x₁ = ⟨1.6, 0.8⟩.", facts: () => [['coefficient', '4/5']] },
  gV2: { text: "x₂ dikurangi (sebagian) bayangannya. Jika seluruhnya dikurangkan, v₂ = ⟨−0.6, 1.2⟩, ortogonal terhadap v₁.", facts: s => { const v = M.gramAt(P('gram', s)); return [['v₂', ang(v)], ["v₁ · v₂", g(M.dot(M.X1, v))]]; } },
  lData: { text: "Kelima titik data.", facts: () => [['n', '5']] },
  lBest: { text: "ŷ = 1.4 + 0.8x, dari A<sup>T</sup>Aβ = A<sup>T</sup>y.", facts: () => [['β₀', `${M.B0}`], ['β₁', `${M.B1}`], ["jumlah kuadrat", g(M.SSE)]] },
  lTrial: { text: "Garis percobaan melalui (2, 3).", facts: s => { const [b0, b1] = M.trial(P('lsq', s)); return [['slope', g(b1)]]; } },
  lSq: { text: "Setiap sisaan digambar sebagai persegi. Luas totalnya adalah jumlah kuadrat sisaan.", facts: s => { const [b0, b1] = M.trial(P('lsq', s)); return [["luas total", g(M.sse(b0, b1))], ["paling kecil", g(M.SSE)]]; } },
  vCircle: { text: "Lingkaran satuan (abu-abu) dan bayangannya (merah) di bawah matriks saat ini, dari I hingga A = [[3, 0], [4, 5]].", facts: s => { const B = M.svdAt(P('svd', s)); return [['matrix', JSON.stringify(B.map(r => r.map(x => +x.toFixed(2))))]]; } },
  vAxes: { text: "Bayangan v₁ = ⟨1, 1⟩/√2 dan v₂ = ⟨1, −1⟩/√2. Pada kekuatan penuh, bayangan itu adalah σ₁u₁ dan σ₂u₂: saling tegak lurus, sumbu-sumbu elips.", facts: s => { const B = M.svdAt(P('svd', s)), p = M.app(B, M.SV[0]), q = M.app(B, M.SV[1]); return [['‖Av₁‖', g(M.norm(p))], ['‖Av₂‖', g(M.norm(q))], ["Av₁ · Av₂", g(M.dot(p, q))]]; } },
};
