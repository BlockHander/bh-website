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
    kicker: "Bab 6", title: "Ortogonaliti dan kuasa dua terkecil", sub: "titik terdekat ialah titik yang berserenjang",
    body: `
      <p class="lede">Lima ukuran, ${M.DATA.map(p => `(${p[0]}, ${p[1]})`).join(', ')}, dan tiada garis yang melalui kesemuanya. Dalam bentuk matriks, sistem bagi garis ${tex.inline("y = \\beta_0 + \\beta_1 x")} melalui setiap titik tidak mempunyai penyelesaian. Jadi apakah garis yang <i>terbaik</i>?</p>
      <p>Rajah mengayunkan garis cuba-cuba melalui pusat data dan melukis apa yang tersasar pada setiap titik, iaitu <b>reja</b>. Jawapan piawai, <b>kuasa dua terkecil</b>, memilih garis yang menjadikan jumlah kuasa dua reja paling kecil: di sini ${tex.inline(`y = ${M.B0} + ${M.B1}x`)}, dengan jumlah ralat kuasa dua ${n(M.SSE)}.</p>
      <p>Di sebalik kaedah ini ada satu fakta geometri. Titik pada garis atau satah yang paling dekat dengan titik tertentu ditemui dengan menjatuhkan <b>serenjang</b>, dan algebra linear boleh menjatuhkan serenjang dalam sebarang bilangan dimensi. Legendre menerbitkan kaedah ini pada tahun 1805; Gauss telah menggunakannya untuk meramalkan tempat planet kerdil Ceres yang hilang akan muncul semula, dan ia ditemui semula pada penghujung tahun 1801.</p>`,
    cam: cam('open', 13.5, { az: 4, dy: 0.2 }), lit: 'oRes', look: {}, scene: 'open',
    fig: "Garis cuba-cuba, dan apa yang tersasar",
  },
  {
    kicker: '6.1', title: "Hasil darab dalam, panjang dan ortogonaliti", sub: "u · v dan sudut antara keduanya",
    body: `
      <p class="lede"><b>Hasil darab dalam</b> (hasil darab titik) bagi <b>u</b> dan <b>v</b> dalam ${tex.inline('\\mathbb{R}^n')} ialah ${tex.inline(String.raw`\mathbf{u} \cdot \mathbf{v} = \mathbf{u}^T\mathbf{v} = u_1v_1 + \cdots + u_nv_n`)}. Ia memberikan <b>panjang</b> ${tex.inline(String.raw`\|\mathbf{v}\| = \sqrt{\mathbf{v} \cdot \mathbf{v}}`)}, <b>jarak</b> ${tex.inline(String.raw`\|\mathbf{u} - \mathbf{v}\|`)}, dan sudut:</p>
      <div class="eq">${tex(String.raw`\mathbf{u} \cdot \mathbf{v} = \|\mathbf{u}\|\,\|\mathbf{v}\|\cos\theta`)}</div>
      <p>Dalam rajah, ${tex.inline(String.raw`\mathbf{u} = ${cv(M.U)}`)} dengan ${tex.inline(String.raw`\|\mathbf{u}\| = \sqrt{10}`)}, dan <b>v</b> yang panjangnya ${M.VLEN} berputar mengelilinginya. Hasil darab itu positif selagi θ ialah sudut tirus, sifar pada sudut tegak, dan negatif selepasnya. <b>u</b> dan <b>v</b> adalah <b>ortogon</b> apabila ${tex.inline(String.raw`\mathbf{u} \cdot \mathbf{v} = 0`)}, seperti bagi ${tex.inline(String.raw`\langle -1, 3\rangle`)}: ${tex.inline('3(-1) + 1(3) = 0')}. Maka teorem Pythagoras berlaku: ${tex.inline(String.raw`\|\mathbf{u} + \mathbf{v}\|^2 = \|\mathbf{u}\|^2 + \|\mathbf{v}\|^2`)}.</p>
      <p>Dua ketaksamaan terhasil daripada rumus sudut: ${tex.inline(String.raw`|\mathbf{u} \cdot \mathbf{v}| \le \|\mathbf{u}\|\,\|\mathbf{v}\|`)} (Cauchy–Schwarz) dan ${tex.inline(String.raw`\|\mathbf{u} + \mathbf{v}\| \le \|\mathbf{u}\| + \|\mathbf{v}\|`)} (ketaksamaan segi tiga).</p>
      <p>Set semua vektor yang ortogon kepada subruang <i>W</i> ialah <b>pelengkap ortogon</b>nya ${tex.inline('W^\\perp')}, juga subruang; dalam rajah, garis kelabu ialah pelengkap bagi Span{<b>u</b>}. Setiap persamaan ${tex.inline("A\\mathbf{x} = \\mathbf{0}")} menyatakan bahawa satu baris <i>A</i> ortogon kepada <b>x</b>, jadi</p>
      <div class="eq">${tex(String.raw`(\operatorname{Row} A)^\perp = \operatorname{Nul} A, \qquad (\operatorname{Col} A)^\perp = \operatorname{Nul} A^T`)}</div>
      <p>Itulah sebabnya, dalam bab 4, garis nul bagi matriks simetri berserenjang dengan ruang lajurnya.</p>`,
    cam: cam('inner', 11, { az: 4, dy: 0.2 }), lit: 'iV', look: {}, scene: 'inner',
    fig: "u · v bertukar tanda pada sudut tegak",
  },
  {
    kicker: '6.2', title: "Unjuran ortogon ke atas garis", sub: "ŷ = (y · u / u · u) u",
    body: `
      <p class="lede">Diberi <b>u</b> bukan sifar, mana-mana <b>y</b> terpecah kepada satu bahagian sepanjang <b>u</b> dan satu bahagian yang ortogon kepadanya: ${tex.inline(String.raw`\mathbf{y} = \hat{\mathbf{y}} + \mathbf{z}`)}. Dengan mengenakan syarat ${tex.inline(String.raw`(\mathbf{y} - c\mathbf{u}) \cdot \mathbf{u} = 0`)}, kita mendapat gandaan itu:</p>
      <div class="eq">${tex(String.raw`\hat{\mathbf{y}} = \frac{\mathbf{y} \cdot \mathbf{u}}{\mathbf{u} \cdot \mathbf{u}}\,\mathbf{u}`)}</div>
      <p>Bagi ${tex.inline(String.raw`\mathbf{y} = ${cv(M.PY)}`)} dan ${tex.inline(String.raw`\mathbf{u} = ${cv(M.PU)}`)}: ${tex.inline(String.raw`\mathbf{y} \cdot \mathbf{u} = 5`)} dan ${tex.inline(String.raw`\mathbf{u} \cdot \mathbf{u} = 5`)}, jadi ${tex.inline(String.raw`\hat{\mathbf{y}} = ${cv(M.PYH)}`)} dan ${tex.inline(String.raw`\mathbf{z} = ${cv(M.PZ)}`)}. Semak: ${tex.inline(String.raw`\mathbf{z} \cdot \mathbf{u} = -2 + 2 = 0`)}. Jarak daripada <b>y</b> ke garis ialah ${tex.inline(String.raw`\|\mathbf{z}\| = \sqrt5`)}.</p>
      <p>Dalam rajah, <b>y</b> bergerak, dan ŷ mengikut sepanjang garis supaya <b>z</b> yang bergaris putus sentiasa bertemu garis itu pada sudut tegak.</p>
      <p>Unjuran paling mudah dengan <b>asas ortogon</b>, iaitu asas yang vektornya ortogon antara satu sama lain secara berpasangan. Maka pemberat bagi mana-mana <b>y</b> datang terus daripada hasil darab dalam, ${tex.inline(String.raw`c_j = \frac{\mathbf{y} \cdot \mathbf{u}_j}{\mathbf{u}_j \cdot \mathbf{u}_j}`)}, tanpa penurunan baris. Jika vektor itu juga berpanjang 1, asas itu ialah <b>ortonormal</b>, dan matriks <i>U</i> yang lajurnya ortonormal mempunyai ${tex.inline("U^TU = I")}: ia mengekalkan panjang dan sudut, ${tex.inline(String.raw`\|U\mathbf{x}\| = \|\mathbf{x}\|`)}. Matriks segi empat sama yang sedemikian ialah <b>matriks ortogon</b>, dengan ${tex.inline("U^{-1} = U^T")}.</p>`,
    cam: cam('pline', 10.5, { az: 4, dy: 0.2 }), lit: 'pHat', look: {}, scene: 'pline',
    fig: "ŷ ialah tempat serenjang daripada y mendarat",
  },
  {
    kicker: '6.3', title: "Unjuran ortogon", sub: "penghampiran terbaik dalam subruang",
    body: `
      <p class="lede">Perkara yang sama berlaku bagi mana-mana subruang <i>W</i> yang mempunyai asas ortogon ${tex.inline(String.raw`\{\mathbf{u}_1, \dots, \mathbf{u}_p\}`)}: unjurkan ke atas setiap vektor asas dan tambahkan.</p>
      <div class="eq">${tex(String.raw`\hat{\mathbf{y}} = \operatorname{proj}_W \mathbf{y} = \frac{\mathbf{y} \cdot \mathbf{u}_1}{\mathbf{u}_1 \cdot \mathbf{u}_1}\mathbf{u}_1 + \cdots + \frac{\mathbf{y} \cdot \mathbf{u}_p}{\mathbf{u}_p \cdot \mathbf{u}_p}\mathbf{u}_p`)}</div>
      <p>Satah dalam rajah direntang oleh ${tex.inline(String.raw`\mathbf{u}_1 = ${cv(M.W1)}`)} dan ${tex.inline(String.raw`\mathbf{u}_2 = ${cv(M.W2)}`)}, yang ortogon (${tex.inline('-4 + 5 - 1 = 0')}). Bagi ${tex.inline(String.raw`\mathbf{y} = ${cv(M.WY)}`)},</p>
      <div class="eq">${tex(String.raw`\hat{\mathbf{y}} = \frac{9}{30}\mathbf{u}_1 + \frac{3}{6}\mathbf{u}_2 = ${cv(M.WYH)}, \qquad \mathbf{z} = \mathbf{y} - \hat{\mathbf{y}} = ${cv(M.WZ)}`)}</div>
      <p>dan <b>z</b> ortogon kepada ${tex.inline('\\mathbf{u}_1')} dan ${tex.inline('\\mathbf{u}_2')}, jadi kepada seluruh satah.</p>
      <p><b>Teorem penghampiran terbaik.</b> ŷ ialah titik dalam <i>W</i> yang paling dekat dengan <b>y</b>: ${tex.inline(String.raw`\|\mathbf{y} - \hat{\mathbf{y}}\| < \|\mathbf{y} - \mathbf{v}\|`)} bagi setiap <b>v</b> lain dalam <i>W</i>. Sebabnya ialah Pythagoras: ${tex.inline(String.raw`\mathbf{y} - \mathbf{v} = (\mathbf{y} - \hat{\mathbf{y}}) + (\hat{\mathbf{y}} - \mathbf{v})`)}, hasil tambah dua bahagian yang ortogon, jadi kuasa dua panjangnya ialah hasil tambah kuasa dua panjang kedua-duanya. Di sini jarak daripada <b>y</b> ke satah ialah ${tex.inline(String.raw`\|\mathbf{z}\| = \sqrt{9.8} \approx ${M.norm(M.WZ).toFixed(2)}`)}.</p>
      <p>Dengan asas ortonormal sebagai lajur <i>U</i>, rumus itu menjadi ${tex.inline(String.raw`\operatorname{proj}_W \mathbf{y} = UU^T\mathbf{y}`)}.</p>`,
    cam: cam('pplane', 11, { az: -30, el: 38, dy: 0.3 }), lit: 'wHat', look: {}, scene: 'pplane',
    fig: "y, bayangnya ŷ dalam satah, dan z yang berdiri tegak",
  },
  {
    kicker: '6.4', title: "Proses Gram–Schmidt", sub: "menjadikan sesuatu asas ortogon",
    body: `
      <p class="lede">Mana-mana asas boleh dijadikan ortogon: kekalkan vektor pertama, kemudian ambil daripada setiap vektor berikutnya unjurannya ke atas vektor yang telah dibina. Bagi ${tex.inline(String.raw`\mathbf{x}_1 = ${cv(M.X1)}`)} dan ${tex.inline(String.raw`\mathbf{x}_2 = ${cv(M.X2)}`)}:</p>
      <div class="eq">${tex(String.raw`\mathbf{v}_1 = \mathbf{x}_1, \qquad \mathbf{v}_2 = \mathbf{x}_2 - \frac{\mathbf{x}_2 \cdot \mathbf{v}_1}{\mathbf{v}_1 \cdot \mathbf{v}_1}\mathbf{v}_1 = ${cv(M.X2)} - \frac{4}{5}${cv(M.X1)} = ${cv(M.GV2)}`)}</div>
      <p>Semak: ${tex.inline(String.raw`\mathbf{v}_1 \cdot \mathbf{v}_2 = -1.2 + 1.2 = 0`)}. Dalam rajah, ${tex.inline('\\mathbf{x}_2')} menumpahkan bayangnya pada ${tex.inline('\\mathbf{x}_1')} dan berdiri pada sudut tegak. Rentangnya tidak pernah berubah: ${tex.inline('\\mathbf{v}_2')} ialah gabungan ${tex.inline('\\mathbf{x}_1')} dan ${tex.inline('\\mathbf{x}_2')}.</p>
      <p>Dengan lebih banyak vektor, setiap ${tex.inline('\\mathbf{v}_k')} yang baharu menolak unjurannya ke atas setiap ${tex.inline('\\mathbf{v}_j')} sebelumnya. Membahagi setiap satu dengan panjangnya memberikan asas ortonormal: di sini ${tex.inline(String.raw`\mathbf{q}_1 = \tfrac{1}{\sqrt5}${cv(M.X1)}`)} dan ${tex.inline(String.raw`\mathbf{q}_2 = \tfrac{1}{\sqrt5}${cv([-1, 2])}`)}.</p>
      <p><b>Pemfaktoran QR.</b> Merekodkan proses itu sebagai matriks memberikan ${tex.inline("A = QR")}, dengan lajur <i>Q</i> ortonormal dan <i>R</i> segi tiga atas, ${tex.inline("R = Q^TA")}:</p>
      <div class="eq">${tex(String.raw`${mt([M.X1, M.X2].map((_, i) => [M.X1[i], M.X2[i]]))} = \begin{bmatrix} \frac{2}{\sqrt5} & -\frac{1}{\sqrt5} \\ \frac{1}{\sqrt5} & \frac{2}{\sqrt5} \end{bmatrix}\begin{bmatrix} \sqrt5 & \frac{4}{\sqrt5} \\ 0 & \frac{3}{\sqrt5} \end{bmatrix}`)}</div>
      <p>Komputer menggunakan QR untuk menyelesaikan masalah kuasa dua terkecil dan mencari nilai eigen.</p>`,
    cam: cam('gram', 10, { az: 4, dy: 0.2 }), lit: 'gV2', look: {}, scene: 'gram',
    fig: "x₂ kehilangan bayangnya pada x₁ dan berdiri pada sudut tegak",
  },
  {
    kicker: '6.5', title: "Kuasa dua terkecil", sub: "persamaan normal A<sup>T</sup>Ax̂ = A<sup>T</sup>b",
    body: `
      <p class="lede">Apabila ${tex.inline("A\\mathbf{x} = \\mathbf{b}")} tidak mempunyai penyelesaian, pilihan terbaik seterusnya ialah ${tex.inline('\\hat{\\mathbf{x}}')} yang menjadikan ${tex.inline('A\\hat{\\mathbf{x}}')} sedekat mungkin dengan <b>b</b>: <b>penyelesaian kuasa dua terkecil</b>. ${tex.inline('A\\hat{\\mathbf{x}}')} menjangkau Col <i>A</i>, jadi mengikut 6.3 yang terdekat ialah unjuran <b>b</b>, dan ralat ${tex.inline(String.raw`\mathbf{b} - A\hat{\mathbf{x}}`)} ortogon kepada setiap lajur <i>A</i>. Itu bermaksud ${tex.inline(String.raw`A^T(\mathbf{b} - A\hat{\mathbf{x}}) = \mathbf{0}`)}:</p>
      <div class="eq">${tex(String.raw`A^TA\hat{\mathbf{x}} = A^T\mathbf{b}`)}</div>
      <p>Ini ialah <b>persamaan normal</b>. Bagi garis ${tex.inline("y = \\beta_0 + \\beta_1x")} melalui data (andaian) pembuka, <i>A</i> mempunyai satu lajur 1 dan satu lajur nilai-<i>x</i>:</p>
      <div class="eq">${tex(String.raw`A = ${mt(DA)}, \quad \mathbf{y} = ${cv(YS)}, \quad A^TA = ${mt(M.ATA)}, \quad A^T\mathbf{y} = ${cv(M.ATY)}`)}</div>
      <p>Menyelesaikan ${tex.inline(String.raw`${mt(M.ATA)}\boldsymbol\beta = ${cv(M.ATY)}`)} memberikan ${tex.inline(`\\beta_0 = ${M.B0},\\ \\beta_1 = ${M.B1}`)}: garis ${tex.inline(`y = ${M.B0} + ${M.B1}x`)}. Rejanya ialah −0.4, 0.8, −1, 1.2 dan −0.6; kuasa duanya berjumlah ${n(M.SSE)}.</p>
      <p>Rajah melukis setiap reja berkuasa dua sebagai segi empat sama sebenar. Apabila garis cuba-cuba berayun, jumlah luas bertambah pada kedua-dua belah garis biru dan paling kecil pada garis itu. Persamaan normal yang sama memuatkan parabola, satah dan sebarang model yang linear dalam pekali tidak diketahuinya.</p>`,
    cam: cam('lsq', 13.5, { az: 4, dy: 0.2 }), lit: 'lSq', look: {}, scene: 'lsq',
    fig: "Segi empat sama paling kecil pada garis kuasa dua terkecil",
  },
  {
    kicker: '6.6', title: "Matriks simetri dan SVD", sub: "setiap matriks ialah satu putaran, satu regangan dan satu putaran",
    body: `
      <p class="lede">Matriks <b>simetri</b> (${tex.inline("A^T = A")}) mempunyai vektor eigen yang terbaik. <b>Teorem spektrum</b>: nilai eigennya nyata, vektor eigen bagi nilai eigen yang berbeza adalah ortogon, dan ia boleh ditulis ${tex.inline("A = PDP^T")} dengan <i>P</i> ortogon. Ia meregangkan ruang sepanjang paksi yang berserenjang.</p>
      <p>Mana-mana matriks, segi empat sama atau tidak, mendapat layanan yang sama melalui matriks simetri ${tex.inline('A^TA')}. Bagi ${tex.inline(String.raw`A = ${mt(M.SA)}`)},</p>
      <div class="eq">${tex(String.raw`A^TA = ${mt(M.SATA)}, \quad \text{eigenvalues } 45 \text{ and } 5, \quad \mathbf{v}_1 = \tfrac{1}{\sqrt2}${cv([1, 1])},\ \mathbf{v}_2 = \tfrac{1}{\sqrt2}${cv([1, -1])}`)}</div>
      <p><b>Nilai singular</b> ialah punca kuasa duanya, ${tex.inline(String.raw`\sigma_1 = \sqrt{45} = 3\sqrt5 \approx ${M.SIG[0].toFixed(2)}`)} dan ${tex.inline(String.raw`\sigma_2 = \sqrt5 \approx ${M.SIG[1].toFixed(2)}`)}. ${tex.inline("\\mathbf{v}_1, \\mathbf{v}_2")} yang berserenjang mendarat pada vektor berserenjang ${tex.inline(String.raw`A\mathbf{v}_i = \sigma_i\mathbf{u}_i`)}, dengan ${tex.inline(String.raw`\mathbf{u}_1 = \tfrac{1}{\sqrt{10}}${cv([1, 3])}`)} dan ${tex.inline(String.raw`\mathbf{u}_2 = \tfrac{1}{\sqrt{10}}${cv([3, -1])}`)}: paksi elips dalam rajah. Itulah <b>penguraian nilai singular</b>:</p>
      <div class="eq">${tex(String.raw`A = U\Sigma V^T, \qquad \Sigma = \begin{bmatrix} 3\sqrt5 & 0 \\ 0 & \sqrt5 \end{bmatrix}`)}</div>
      <p>Baca dari kanan ke kiri: ${tex.inline('V^T')} memutar, Σ meregang sepanjang paksi, <i>U</i> memutar sekali lagi. Setiap matriks <i>m</i> × <i>n</i> mempunyai SVD. Hanya mengekalkan nilai singular terbesar memberikan penghampiran pangkat rendah terbaik bagi sesuatu matriks, dan itulah cara SVD memampatkan imej dan mencari arah utama dalam data (analisis komponen prinsipal).</p>`,
    cam: cam('svd', 13.5, { az: 4, dy: 0.2 }), lit: 'vAxes', look: {}, scene: 'svd',
    fig: "v₁, v₂ yang berserenjang pada bulatan mendarat pada paksi elips",
  },
];

export const PLATES = {
  oData: { text: "Lima titik, data andaian. Garis yang melalui kesemuanya akan menyelesaikan sistem tak konsisten.", facts: () => [["x̄, ȳ", `${M.XBAR}, ${M.YBAR}`]] },
  oLine: { text: "Garis cuba-cuba melalui (2, 3), cerunnya berayun sekitar 0.8, cerun kuasa dua terkecil.", facts: s => { const [b0, b1] = M.trial(P('open', s)); return [['line', `y = ${g(b0)} + ${g(b1)}x`], ["hasil tambah kuasa dua", g(M.sse(b0, b1))]]; } },
  oRes: { text: "Reja, yᵢ − ŷᵢ. Kuasa dua terkecil meminimumkan hasil tambah kuasa duanya, 3.6 pada yang terbaik.", facts: s => { const [b0, b1] = M.trial(P('open', s)); return [["hasil tambah kuasa dua", g(M.sse(b0, b1))], ["paling kecil", g(M.SSE)]]; } },
  iPerp: { text: "Span{u}⊥: setiap v dengan u · v = 0, garis melalui ⟨−1, 3⟩.", facts: () => [["u · ⟨−1, 3⟩", '0']] },
  iU: { text: "u = ⟨3, 1⟩.", facts: () => [['‖u‖', '√10 ≈ 3.16']] },
  iV: { text: "v, panjang 2, berputar. u · v = ‖u‖‖v‖cos θ: positif bagi θ tirus, 0 pada 90°, negatif selepasnya.", facts: s => { const v = M.vAt(P('inner', s)); return [['v', ang(v)], ["u · v", g(M.dot(M.U, v))], ['θ', `${g(M.angleDeg(M.U, v), 1)}°`]]; } },
  pLine: { text: "Garis L yang direntang oleh u = ⟨2, 1⟩.", facts: () => [["u · u", '5']] },
  pY: { text: "y, bergerak sekitar ⟨1, 3⟩.", facts: s => [['y', ang(M.yAt(P('pline', s)))]] },
  pHat: { text: "ŷ = (y · u / u · u) u: titik pada L yang paling dekat dengan y.", facts: s => { const y = M.yAt(P('pline', s)); return [["y · u", g(M.dot(y, M.PU))], ['ŷ', ang(M.proj(y, M.PU))]]; } },
  pZ: { text: "z = y − ŷ, bahagian y yang ortogon kepada L. Panjangnya ialah jarak daripada y ke L.", facts: s => { const y = M.yAt(P('pline', s)), z = M.sub(y, M.proj(y, M.PU)); return [['z', ang(z)], ["z · u", g(M.dot(z, M.PU))], ['‖z‖', g(M.norm(z))]]; } },
  wPlane: { text: "Satah W yang direntang oleh vektor ortogon u₁ = ⟨2, 5, −1⟩ dan u₂ = ⟨−2, 1, 1⟩ (dilukis dipendekkan).", facts: () => [["u₁ · u₂", '0']] },
  wY: { text: "y, bergerak ke atas dan ke bawah melalui ⟨1, 2, 3⟩ berserenjang dengan satah. Bayangnya ŷ kekal.", facts: s => [['y', ang(M.wyAt(P('pplane', s)))]] },
  wHat: { text: "ŷ = (9/30)u₁ + (3/6)u₂ = ⟨−0.4, 2, 0.2⟩, titik pada W yang paling dekat dengan y.", facts: () => [['ŷ', ang(M.WYH)]] },
  wZ: { text: "z = y − ŷ, ortogon kepada u₁ dan u₂. Pada y = ⟨1, 2, 3⟩ ia ialah ⟨1.4, 0, 2.8⟩, panjang √9.8.", facts: s => { const y = M.wyAt(P('pplane', s)), z = M.sub(y, M.WYH); return [["z · u₁", g(M.dot(z, M.W1))], ["z · u₂", g(M.dot(z, M.W2))], ['‖z‖', g(M.norm(z))]]; } },
  gLine: { text: "x₁ = ⟨2, 1⟩, dikekalkan sebagai v₁, dan garis yang direntanginya.", facts: () => [['v₁', '⟨2, 1⟩']] },
  gX2: { text: "x₂ = ⟨1, 2⟩, kira-kira 37° daripada x₁.", facts: () => [["x₁ · x₂", '4']] },
  gShadow: { text: "Unjuran x₂ pada x₁: (4/5)x₁ = ⟨1.6, 0.8⟩.", facts: () => [['coefficient', '4/5']] },
  gV2: { text: "x₂ tolak (sebahagian) bayangnya. Apabila semuanya dibuang, v₂ = ⟨−0.6, 1.2⟩, ortogon kepada v₁.", facts: s => { const v = M.gramAt(P('gram', s)); return [['v₂', ang(v)], ["v₁ · v₂", g(M.dot(M.X1, v))]]; } },
  lData: { text: "Lima titik data.", facts: () => [['n', '5']] },
  lBest: { text: "ŷ = 1.4 + 0.8x, daripada A<sup>T</sup>Aβ = A<sup>T</sup>y.", facts: () => [['β₀', `${M.B0}`], ['β₁', `${M.B1}`], ["hasil tambah kuasa dua", g(M.SSE)]] },
  lTrial: { text: "Garis cuba-cuba melalui (2, 3).", facts: s => { const [b0, b1] = M.trial(P('lsq', s)); return [['slope', g(b1)]]; } },
  lSq: { text: "Setiap reja dilukis sebagai segi empat sama. Jumlah luasnya ialah hasil tambah reja berkuasa dua.", facts: s => { const [b0, b1] = M.trial(P('lsq', s)); return [["jumlah luas", g(M.sse(b0, b1))], ["paling kecil", g(M.SSE)]]; } },
  vCircle: { text: "Bulatan unit (kelabu) dan imejnya (merah) di bawah matriks pada ketika ini, daripada I ke A = [[3, 0], [4, 5]].", facts: s => { const B = M.svdAt(P('svd', s)); return [['matrix', JSON.stringify(B.map(r => r.map(x => +x.toFixed(2))))]]; } },
  vAxes: { text: "Imej v₁ = ⟨1, 1⟩/√2 dan v₂ = ⟨1, −1⟩/√2. Pada kekuatan penuh, ia ialah σ₁u₁ dan σ₂u₂: berserenjang, paksi elips.", facts: s => { const B = M.svdAt(P('svd', s)), p = M.app(B, M.SV[0]), q = M.app(B, M.SV[1]); return [['‖Av₁‖', g(M.norm(p))], ['‖Av₂‖', g(M.norm(q))], ["Av₁ · Av₂", g(M.dot(p, q))]]; } },
};
