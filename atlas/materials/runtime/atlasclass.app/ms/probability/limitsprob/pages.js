// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 2) => (x < -1e-12 ? '−' : '') + Math.abs(x).toFixed(n);
const A = M.APX;

export const PAGES = [
  {
    kicker: "Bab 6", title: "Ketaksamaan dan teorem had", sub: "mengapa purata menetap dan hasil tambah menjadi normal",
    body: `
      <p class="lede">Gulung satu dadu dan setiap muka sama kemungkinan: taburannya rata. Tambah dua dan ia menjadi khemah. Tambah lima, sepuluh, tiga puluh, dan bentuknya tidak syak lagi. Ia ialah lengkung loceng, walaupun tiada apa pun pada dadu yang berbentuk loceng.</p>
      <p>Rajah itu melukis taburan tepat hasil tambah <i>n</i> dadu, dianjak dan diskalakan kepada min 0 dan SD 1, berbanding ketumpatan normal piawai berwarna merah. Pada <i>n</i> = 5 kedua-duanya sukar dibezakan.</p>
      <p>Itulah <b>teorem had pusat</b>, dan itulah sebabnya taburan normal muncul di mana-mana banyak bahagian kecil yang bebas dicampurkan. Pasangannya ialah <b>hukum nombor besar</b>: purata banyak cabutan bebas menetap pada min.</p>
      <p>Bab ini membuktikan kedua-duanya daripada ketaksamaan mudah, ketaksamaan Markov dan Chebyshev, yang membatasi kebarangkalian hanya dengan menggunakan min atau varians. Sepanjang jalan ia berkenalan dengan fungsi penjana momen, alat di sebalik CLT, dan penghampiran normal yang menjadikan kebarangkalian binomial cepat dianggar.</p>`,
    cam: { target: [ST.clt - 0.6, 3.0, 0], az: -6, el: 5, dist: 38 }, lit: 'sumpmf', look: {}, scene: 'clt',
    fig: "Hasil tambah dadu menjadi normal",
  },
  {
    kicker: '6.1', title: "Markov dan Chebyshev", sub: "batas daripada min dan varians",
    body: `
      <p class="lede">Jika X tidak pernah negatif dan <i>a</i> &gt; 0, <b>ketaksamaan Markov</b> menyatakan</p>
      <div class="eq">${tex(String.raw`P(X \ge a) \le \frac{E(X)}{a}`)}</div>
      <p>Sebabnya: X ≥ <i>a</i> · 1(X ≥ <i>a</i>) sentiasa, dan mengambil jangkaan memberikan E(X) ≥ <i>a</i> P(X ≥ <i>a</i>). Jadi paling banyak 1/5 daripada sesuatu populasi boleh mempunyai pendapatan lebih daripada 5 kali ganda purata, walau apa pun taburannya.</p>
      <p>Batas itu kasar. Bagi X ~ Expo(1), dengan min 1, Markov memberikan P(X ≥ 3) ≤ 1/3, sedangkan yang benar ialah e<sup>−3</sup> = ${f(M.P_GE3, 4)}. Dalam rajah, lengkung biru 1/<i>a</i> sentiasa kekal di atas ekor merah e<sup>−<i>a</i></sup>, seperti yang sepatutnya.</p>
      <p>Gunakan Markov pada (X − μ)², dan gunakan varians: inilah <b>ketaksamaan Chebyshev</b>.</p>
      <div class="eq">${tex(String.raw`P(|X - \mu| \ge k\sigma) \le \frac{1}{k^2}`)}</div>
      <p>Mana-mana taburan mempunyai paling banyak 1/4 kebarangkaliannya pada jarak 2 SD atau lebih daripada minnya, dan paling banyak 1/9 pada 3 atau lebih. Bagi normal, bahagian sebenar pada 2 ialah ${f(M.NORM2, 4)}; bagi Expo(1) ia ialah P(X ≥ 3) = ${f(M.P_GE3, 4)}. Chebyshev longgar bagi mana-mana satu taburan, tetapi ia berlaku bagi semuanya, dan itulah yang menjadikannya berguna untuk bukti.</p>`,
    cam: { target: [ST.ineq + 0.2, 3.2, 0], az: 0, el: 3, dist: 50 }, lit: 'bound', look: {}, scene: 'ineq',
    fig: "Batas Markov di atas ekor sebenar",
  },
  {
    kicker: '6.2', title: "Hukum nombor besar", sub: "purata menetap pada min",
    body: `
      <p class="lede">Biar X<sub>1</sub>, X<sub>2</sub>, … bebas dengan taburan yang sama, min μ dan varians σ². Purata berjalan mereka ialah X̄<sub><i>n</i></sub> = (X<sub>1</sub> + ⋯ + X<sub><i>n</i></sub>)/<i>n</i>.</p>
      <p>E(X̄<sub><i>n</i></sub>) = μ, dan oleh sebab varians sebutan yang bebas bertambah, Var(X̄<sub><i>n</i></sub>) = σ²/<i>n</i>. Chebyshev kemudian memberikan <b>hukum nombor besar lemah</b>: bagi sebarang ε &gt; 0,</p>
      <div class="eq">${tex(String.raw`P\big(|\bar X_n - \mu| \ge \varepsilon\big) \le \frac{\sigma^2}{n\varepsilon^2} \to 0`)}</div>
      <p>Bagi dadu, σ² = 35/12. Selepas 100 gulungan, P(|X̄ − 3.5| ≥ 0.5) ≤ ${f(M.CHEB_100, 4)}. <b>Hukum kuat</b> menyatakan lebih: dengan kebarangkalian 1, jujukan X̄<sub><i>n</i></sub> menumpu kepada μ.</p>
      <p>Rajah itu menunjukkan lima larian setiap satu ${M.LLN.n} gulungan. Pada awalnya ia berayun luas; menjelang akhir kesemuanya hampir 3.5: ${M.PATHS.map(p => f(p[M.LLN.n - 1], 2)).join(', ')}.</p>
      <p>Hukum itu tidak menyatakan bahawa rentetan gulungan tinggi “dibetulkan” oleh gulungan rendah kemudian. Dadu tidak mempunyai ingatan. Lebihan awal tidak dibatalkan, hanya dicairkan oleh banyak gulungan yang menyusul. Mempercayai sebaliknya ialah <b>kekeliruan penjudi</b>.</p>`,
    cam: { target: [ST.lln + 0.8, 3.6, 0], az: 0, el: 3, dist: 38 }, lit: 'path', look: {}, scene: 'lln',
    fig: "Lima larian min berjalan",
  },
  {
    kicker: '6.3', title: "Fungsi penjana momen", sub: "satu taburan dipadatkan dalam satu fungsi",
    body: `
      <p class="lede"><b>Fungsi penjana momen</b> (MGF) bagi X ialah <i>M</i>(<i>t</i>) = E(e<sup><i>tX</i></sup>), apabila ia terhingga bagi <i>t</i> dalam suatu selang sekitar 0.</p>
      <p>Kembangkan e<sup><i>tX</i></sup> sebagai siri kuasa dan ambil jangkaan: pekalinya ialah momen.</p>
      <div class="eq">${tex(String.raw`M(t) = \sum_{n=0}^{\infty} E(X^n)\,\frac{t^n}{n!}, \qquad M^{(n)}(0) = E(X^n)`)}</div>
      <p>Bagi X ~ Expo(1), <i>M</i>(<i>t</i>) = ∫ e<sup><i>tx</i></sup> e<sup>−<i>x</i></sup> <i>dx</i> = 1/(1 − <i>t</i>) bagi <i>t</i> &lt; 1. Itu ialah siri geometri 1 + <i>t</i> + <i>t</i>² + ⋯, jadi E(X<sup><i>n</i></sup>) = <i>n</i>!. Dalam rajah tangen merah menggelongsor sepanjang lengkung; pada <i>t</i> = 0 kecerunannya ialah E(X) = 1. Lengkung biru ialah MGF bagi N(0, 1), e<sup><i>t</i>²/2</sup>, rata pada 0 kerana minnya 0.</p>
      <p>Dua fakta menjadikan MGF berkuasa. Jika X dan Y bebas, MGF bagi X + Y ialah hasil darab, <i>M</i><sub>X</sub>(<i>t</i>) <i>M</i><sub>Y</sub>(<i>t</i>). Dan MGF menentukan taburannya: dua pemboleh ubah dengan MGF yang sama berhampiran 0 mempunyai taburan yang sama.</p>
      <p>Bersama-sama, kedua-duanya menyelesaikan hasil tambah. N(μ<sub>1</sub>, σ<sub>1</sub>²) mempunyai MGF e<sup>μ<sub>1</sub><i>t</i> + σ<sub>1</sub>²<i>t</i>²/2</sup>; darabkan dua daripadanya dan eksponen bertambah, jadi hasil tambah normal yang bebas ialah normal. CLT dibuktikan dengan cara yang sama: MGF bagi hasil tambah yang dipiawaikan menuju e<sup><i>t</i>²/2</sup>.</p>`,
    cam: { target: [ST.mgf + 1.2, 3.6, 0], az: 0, el: 3, dist: 40 }, lit: 'tangent', look: {}, scene: 'mgf',
    fig: "MGF bagi Expo(1)",
  },
  {
    kicker: '6.4', title: "Teorem had memusat", sub: "hasil tambah banyak bahagian hampir normal",
    body: `
      <p class="lede">Biar X<sub>1</sub>, X<sub>2</sub>, … bebas dengan taburan yang sama, min μ dan varians terhingga σ². <b>Teorem had pusat</b> menyatakan hasil tambah yang dipiawaikan menghampiri normal piawai:</p>
      <div class="eq">${tex(String.raw`\frac{X_1 + \cdots + X_n - n\mu}{\sigma\sqrt n} \;\to\; N(0, 1) \quad \text{in distribution}`)}</div>
      <p>Setara dengan itu, bagi <i>n</i> besar hasil tambah S<sub><i>n</i></sub> adalah lebih kurang N(<i>n</i>μ, <i>n</i>σ²), dan min X̄<sub><i>n</i></sub> lebih kurang N(μ, σ²/<i>n</i>). Bentuk taburan asal tidak penting, hanya min dan variansnya.</p>
      <p>Rajah itu melangkah <i>n</i> melalui ${M.CLT.ns.join(', ')} dadu. Setiap palang ialah P(S<sub><i>n</i></sub> = <i>s</i>), dikira tepat dengan konvolusi dan dilukis sebagai ketumpatan pada skala yang dipiawaikan.</p>
      <p><b>Contoh.</b> Gulung 30 dadu. Hasil tambah mempunyai min 105 dan SD √(30 × 35/12) = ${f(Math.sqrt(30 * M.D_VAR), 2)}. CLT memberikan P(S ≤ 100) ≈ Φ((100.5 − 105)/${f(Math.sqrt(30 * M.D_VAR), 2)}) = ${f(M.P30_CLT, 4)}; jawapan tepat ialah ${f(M.P30_EXACT, 4)}.</p>
      <p>Teorem ini memerlukan varians terhingga. Purata taburan Cauchy, yang tidak mempunyainya, tidak pernah menetap: min bagi <i>n</i> cabutan Cauchy sekali lagi ialah Cauchy, sama tersebarnya dengan satu cabutan.</p>`,
    cam: { target: [ST.clt - 0.6, 3.0, 0], az: 0, el: 3, dist: 36 }, lit: 'phi', look: {}, scene: 'clt',
    fig: "Hasil tambah n dadu berbanding normal",
  },
  {
    kicker: '6.5', title: "Penghampiran normal", sub: "kebarangkalian binomial, dengan pantas",
    body: `
      <p class="lede">Bin(<i>n</i>, <i>p</i>) ialah hasil tambah <i>n</i> Bernoulli(<i>p</i>) yang bebas, jadi menurut CLT ia hampir dengan N(<i>np</i>, <i>np</i>(1 − <i>p</i>)) apabila <i>n</i> besar. Satu petua lazim memerlukan <i>np</i> dan <i>n</i>(1 − <i>p</i>) kedua-duanya sekurang-kurangnya 10.</p>
      <p>Lambung syiling adil ${A.n} kali. X ~ Bin(${A.n}, 1/2), dengan min ${M.A_MU} dan SD ${M.A_SD}. Apakah P(X ≥ ${A.cut})?</p>
      <p>Setiap nilai <i>k</i> bagi X ialah palang daripada <i>k</i> − ½ hingga <i>k</i> + ½. Untuk sepadan dengan palang dari ${A.cut} ke atas, luas normal sepatutnya bermula pada ${A.cut - 0.5}: <b>pembetulan kesinambungan</b>.</p>
      <div class="eq">${tex(String.raw`P(X \ge ${A.cut}) \approx P\!\left(Z \ge \frac{${A.cut - 0.5} - ${M.A_MU}}{${M.A_SD}}\right) = 1 - \Phi(${(A.cut - 0.5 - M.A_MU) / M.A_SD}) = ${f(M.P60.cc, 4)}`)}</div>
      <p>Hasil tambah binomial tepat ialah ${f(M.P60.exact, 4)}. Tanpa pembetulan, P(Z ≥ ${(A.cut - M.A_MU) / M.A_SD}) = ${f(M.P60.raw, 4)}, jelas terlalu kecil. Rajah itu menggerakkan potongan daripada ${A.lo} ke ${A.hi} dan membandingkan ketiga-tiganya.</p>
      <p>Apabila <i>p</i> kecil dan <i>n</i> besar, dengan <i>np</i> sederhana, penghampiran Poisson dalam Bab 3 lebih baik daripada penghampiran normal.</p>`,
    cam: { target: [ST.approx - 0.6, 3.4, 0], az: 0, el: 3, dist: 40 }, lit: 'narea', look: {}, scene: 'approx',
    fig: "Bin(100, ½) dan normal",
  },
];

export const PLATES = {
  // 6.1
  edens: { text: "Ketumpatan Expo(1), e^(−x): tak negatif, dengan min 1.", facts: () => [['E(X)', '1'], ['SD(X)', '1']] },
  etail: { text: "Ekor sebenar, P(X ≥ a) = e^(−a).", facts: s => { const a = M.aAt(M.clk(s, 'ineq')); return [['a', f(a, 2)], ['P(X ≥ a)', f(M.tailE(a), 4)]]; } },
  bound: { text: "Batas Markov E(X)/a = 1/a: ia benar bagi setiap X tak negatif dengan min 1.", facts: s => { const a = M.aAt(M.clk(s, 'ineq')); return [['a', f(a, 2)], ['bound', f(M.markov(a), 4)], ['true', f(M.tailE(a), 4)]]; } },
  truth: { text: "Ekor sebenar Expo(1), e^(−a), untuk perbandingan.", facts: () => [['P(X ≥ 3)', f(M.P_GE3, 4)], ["Markov pada 3", f(M.MARKOV3, 4)]] },
  // 6.2
  path: { text: "Min berjalan bagi satu jujukan gulungan dadu.", facts: s => { const n = M.llnN(M.clk(s, 'lln')); return [['n', `${n}`], ["min setakat ini", f(M.PATHS[0][n - 1], 3)]]; } },
  paths: { text: "Empat larian bebas lagi.", facts: s => { const n = M.llnN(M.clk(s, 'lln')); return M.PATHS.slice(1).map((p, i) => [`run ${i + 2}`, f(p[n - 1], 3)]); } },
  mu: { text: "Min satu gulungan, 3.5.", facts: () => [['μ', '3.5'], ['σ²', '35/12']] },
  // 6.3
  mgfe: { text: "MGF bagi Expo(1): 1/(1 − t) bagi t < 1. Ia tak terhingga selepas t = 1.", facts: () => [['M(0)', '1'], ['M(0.5)', '2'], ['E(Xⁿ)', 'n!']] },
  mgfn: { text: "MGF bagi N(0, 1): e^(t²/2).", facts: () => [['E(Z)', '0'], ['E(Z²)', '1']] },
  tangent: { text: "Tangen kepada M pada t. Kecerunannya pada t = 0 ialah min.", facts: s => { const t = M.tAt(M.clk(s, 'mgf')); return [['t', f(t, 2)], ['M(t)', f(M.mgfE(t), 3)], ['M′(t)', f(M.dmgfE(t), 3)]]; } },
  // 6.4
  sumpmf: { text: "PMF tepat hasil tambah n dadu, dipiawaikan: setiap palang mempunyai luas P(Sₙ = s).", facts: s => { const n = M.nAt(M.clk(s, 'clt')); return [['n', `${n}`], ['mean', f(3.5 * n, 1)], ['SD', f(Math.sqrt(M.D_VAR * n), 3)]]; } },
  phi: { text: "Ketumpatan normal piawai.", facts: () => [['φ(0)', f(M.normPdf(0), 4)]] },
  // 6.5
  binbars: { text: "PMF Bin(100, 1/2), di bawah potongan.", facts: () => [['mean', `${M.A_MU}`], ['SD', `${M.A_SD}`]] },
  binTail: { text: "Palang pada atau selepas potongan. Hasil tambahnya ialah P(X ≥ potongan) yang tepat.", facts: s => { const c = M.cutAt(M.clk(s, 'approx')); return [['cut', `${c}`], ['exact', f(M.exactGE(c), 4)]]; } },
  ncurve: { text: "Ketumpatan normal dengan min 50 dan SD 5.", facts: () => [['μ', `${M.A_MU}`], ['σ', `${M.A_SD}`]] },
  narea: { text: "Luas normal daripada potongan − ½: anggaran dengan pembetulan kesinambungan.", facts: s => { const c = M.cutAt(M.clk(s, 'approx')); return [['cut', `${c}`], ['corrected', f(M.ccGE(c), 4)], ['uncorrected', f(M.rawGE(c), 4)], ['exact', f(M.exactGE(c), 4)]]; } },
};
