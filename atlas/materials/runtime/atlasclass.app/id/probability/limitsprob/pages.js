// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 2) => (x < -1e-12 ? '−' : '') + Math.abs(x).toFixed(n);
const A = M.APX;

export const PAGES = [
  {
    kicker: "Bab 6", title: "Pertidaksamaan dan teorema limit", sub: "mengapa rata-rata menetap dan jumlah menjadi normal",
    body: `
      <p class="lede">Lempar satu dadu dan setiap sisi sama mungkin: distribusinya datar. Jumlahkan dua dan ia berbentuk tenda. Jumlahkan lima, sepuluh, tiga puluh, dan bentuknya tak terbantahkan. Itulah kurva lonceng, padahal tidak ada yang berbentuk lonceng pada sebuah dadu.</p>
      <p>Gambar ini menggambar distribusi eksak jumlah <i>n</i> dadu, digeser dan diskalakan ke rataan 0 dan SD 1, terhadap kepadatan normal baku berwarna merah. Pada <i>n</i> = 5 keduanya sulit dibedakan.</p>
      <p>Itulah <b>teorema limit pusat</b>, dan itulah sebabnya distribusi normal muncul di mana pun banyak bagian kecil yang saling bebas dijumlahkan. Pasangannya adalah <b>hukum bilangan besar</b>: rata-rata banyak undian saling bebas menetap pada rataannya.</p>
      <p>Bab ini membuktikan keduanya dari ketaksamaan sederhana, Markov dan Chebyshev, yang membatasi peluang hanya dengan rataan atau ragam. Di tengah jalan ia mengenal fungsi pembangkit momen, alat di balik CLT, dan hampiran normal yang membuat peluang binomial cepat ditaksir.</p>`,
    cam: { target: [ST.clt - 0.6, 3.0, 0], az: -6, el: 5, dist: 38 }, lit: 'sumpmf', look: {}, scene: 'clt',
    fig: "Jumlah dadu yang menjadi normal",
  },
  {
    kicker: '6.1', title: "Markov dan Chebyshev", sub: "batas dari rataan dan ragam",
    body: `
      <p class="lede">Jika X tidak pernah negatif dan <i>a</i> &gt; 0, <b>ketaksamaan Markov</b> menyatakan</p>
      <div class="eq">${tex(String.raw`P(X \ge a) \le \frac{E(X)}{a}`)}</div>
      <p>Alasannya: X ≥ <i>a</i> · 1(X ≥ <i>a</i>) selalu berlaku, dan mengambil nilai harapan memberi E(X) ≥ <i>a</i> P(X ≥ <i>a</i>). Jadi paling banyak 1/5 populasi dapat berpenghasilan lebih dari 5 kali rata-rata, apa pun distribusinya.</p>
      <p>Batas ini kasar. Untuk X ~ Expo(1), dengan rataan 1, Markov memberi P(X ≥ 3) ≤ 1/3, sedangkan nilai sebenarnya adalah e<sup>−3</sup> = ${f(M.P_GE3, 4)}. Pada gambar, kurva biru 1/<i>a</i> selalu berada di atas ekor merah e<sup>−<i>a</i></sup>, seperti seharusnya.</p>
      <p>Terapkan Markov pada (X − μ)², dan gunakan ragam: inilah <b>ketaksamaan Chebyshev</b>.</p>
      <div class="eq">${tex(String.raw`P(|X - \mu| \ge k\sigma) \le \frac{1}{k^2}`)}</div>
      <p>Distribusi mana pun memiliki paling banyak 1/4 peluangnya berjarak 2 SD atau lebih dari rataan, dan paling banyak 1/9 pada 3 atau lebih. Untuk distribusi normal, porsi sebenarnya pada 2 adalah ${f(M.NORM2, 4)}; untuk Expo(1) adalah P(X ≥ 3) = ${f(M.P_GE3, 4)}. Chebyshev longgar untuk satu distribusi mana pun, tetapi berlaku untuk semuanya, dan itulah yang membuatnya berguna dalam pembuktian.</p>`,
    cam: { target: [ST.ineq + 0.2, 3.2, 0], az: 0, el: 3, dist: 50 }, lit: 'bound', look: {}, scene: 'ineq',
    fig: "Batas Markov di atas ekor sebenarnya",
  },
  {
    kicker: '6.2', title: "Hukum bilangan besar", sub: "rata-rata menetap pada rataan",
    body: `
      <p class="lede">Misalkan X<sub>1</sub>, X<sub>2</sub>, … saling bebas dengan distribusi yang sama, rataan μ dan ragam σ². Rata-rata berjalan mereka adalah X̄<sub><i>n</i></sub> = (X<sub>1</sub> + ⋯ + X<sub><i>n</i></sub>)/<i>n</i>.</p>
      <p>E(X̄<sub><i>n</i></sub>) = μ, dan karena ragam suku-suku yang saling bebas dijumlahkan, Var(X̄<sub><i>n</i></sub>) = σ²/<i>n</i>. Chebyshev kemudian memberi <b>hukum lemah bilangan besar</b>: untuk setiap ε &gt; 0,</p>
      <div class="eq">${tex(String.raw`P\big(|\bar X_n - \mu| \ge \varepsilon\big) \le \frac{\sigma^2}{n\varepsilon^2} \to 0`)}</div>
      <p>Untuk sebuah dadu, σ² = 35/12. Setelah 100 lemparan, P(|X̄ − 3.5| ≥ 0.5) ≤ ${f(M.CHEB_100, 4)}. <b>Hukum kuat</b> menyatakan lebih banyak: dengan peluang 1, barisan X̄<sub><i>n</i></sub> konvergen ke μ.</p>
      <p>Gambar ini menunjukkan lima rangkaian masing-masing ${M.LLN.n} lemparan. Di awal mereka berayun lebar; pada akhirnya semuanya dekat dengan 3.5: ${M.PATHS.map(p => f(p[M.LLN.n - 1], 2)).join(', ')}.</p>
      <p>Hukum ini tidak mengatakan bahwa serangkaian lemparan tinggi akan “dikoreksi” oleh lemparan rendah kemudian. Dadu tidak punya ingatan. Kelebihan di awal tidak dibatalkan, hanya diencerkan oleh banyak lemparan yang menyusul. Meyakini yang sebaliknya disebut <b>kekeliruan penjudi</b> (gambler’s fallacy).</p>`,
    cam: { target: [ST.lln + 0.8, 3.6, 0], az: 0, el: 3, dist: 38 }, lit: 'path', look: {}, scene: 'lln',
    fig: "Lima rangkaian rata-rata berjalan",
  },
  {
    kicker: '6.3', title: "Fungsi pembangkit momen", sub: "sebuah distribusi yang dikemas dalam satu fungsi",
    body: `
      <p class="lede"><b>Fungsi pembangkit momen</b> (MGF) X adalah <i>M</i>(<i>t</i>) = E(e<sup><i>tX</i></sup>), jika nilainya berhingga untuk <i>t</i> dalam suatu selang di sekitar 0.</p>
      <p>Uraikan e<sup><i>tX</i></sup> sebagai deret pangkat dan ambil nilai harapan: koefisiennya adalah momen-momen.</p>
      <div class="eq">${tex(String.raw`M(t) = \sum_{n=0}^{\infty} E(X^n)\,\frac{t^n}{n!}, \qquad M^{(n)}(0) = E(X^n)`)}</div>
      <p>Untuk X ~ Expo(1), <i>M</i>(<i>t</i>) = ∫ e<sup><i>tx</i></sup> e<sup>−<i>x</i></sup> <i>dx</i> = 1/(1 − <i>t</i>) untuk <i>t</i> &lt; 1. Itu adalah deret geometri 1 + <i>t</i> + <i>t</i>² + ⋯, sehingga E(X<sup><i>n</i></sup>) = <i>n</i>!. Pada gambar, garis singgung merah bergeser sepanjang kurva; pada <i>t</i> = 0 kemiringannya adalah E(X) = 1. Kurva biru adalah MGF N(0, 1), e<sup><i>t</i>²/2</sup>, datar di 0 karena rataannya 0.</p>
      <p>Dua fakta membuat MGF begitu ampuh. Jika X dan Y saling bebas, MGF X + Y adalah hasil kalinya, <i>M</i><sub>X</sub>(<i>t</i>) <i>M</i><sub>Y</sub>(<i>t</i>). Dan MGF menentukan distribusinya: dua peubah dengan MGF yang sama di dekat 0 memiliki distribusi yang sama.</p>
      <p>Bersama-sama keduanya menyelesaikan jumlah. N(μ<sub>1</sub>, σ<sub>1</sub>²) memiliki MGF e<sup>μ<sub>1</sub><i>t</i> + σ<sub>1</sub>²<i>t</i>²/2</sup>; kalikan dua di antaranya dan eksponennya dijumlahkan, sehingga jumlah peubah normal yang saling bebas adalah normal. CLT dibuktikan dengan cara yang sama: MGF jumlah yang dibakukan menuju e<sup><i>t</i>²/2</sup>.</p>`,
    cam: { target: [ST.mgf + 1.2, 3.6, 0], az: 0, el: 3, dist: 40 }, lit: 'tangent', look: {}, scene: 'mgf',
    fig: "MGF Expo(1)",
  },
  {
    kicker: '6.4', title: "Teorema limit pusat", sub: "jumlah banyak bagian hampir normal",
    body: `
      <p class="lede">Misalkan X<sub>1</sub>, X<sub>2</sub>, … saling bebas dengan distribusi yang sama, rataan μ, dan ragam berhingga σ². <b>Teorema limit pusat</b> menyatakan bahwa jumlah yang dibakukan mendekati normal baku:</p>
      <div class="eq">${tex(String.raw`\frac{X_1 + \cdots + X_n - n\mu}{\sigma\sqrt n} \;\to\; N(0, 1) \quad \text{in distribution}`)}</div>
      <p>Setara dengan itu, untuk <i>n</i> besar jumlah S<sub><i>n</i></sub> hampir N(<i>n</i>μ, <i>n</i>σ²), dan rata-rata X̄<sub><i>n</i></sub> hampir N(μ, σ²/<i>n</i>). Bentuk distribusi asalnya tidak penting, hanya rataan dan ragamnya.</p>
      <p>Gambar ini menggerakkan <i>n</i> melalui ${M.CLT.ns.join(', ')} dadu. Setiap batang adalah P(S<sub><i>n</i></sub> = <i>s</i>), dihitung eksak dengan konvolusi dan digambar sebagai kepadatan pada skala yang dibakukan.</p>
      <p><b>Contoh.</b> Lempar 30 dadu. Jumlahnya memiliki rataan 105 dan SD √(30 × 35/12) = ${f(Math.sqrt(30 * M.D_VAR), 2)}. CLT memberi P(S ≤ 100) ≈ Φ((100.5 − 105)/${f(Math.sqrt(30 * M.D_VAR), 2)}) = ${f(M.P30_CLT, 4)}; jawaban eksaknya adalah ${f(M.P30_EXACT, 4)}.</p>
      <p>Teorema ini memerlukan ragam yang berhingga. Rata-rata distribusi Cauchy, yang tidak memilikinya, tidak pernah menetap: rataan <i>n</i> undian Cauchy kembali Cauchy, sama tersebarnya dengan satu undian.</p>`,
    cam: { target: [ST.clt - 0.6, 3.0, 0], az: 0, el: 3, dist: 36 }, lit: 'phi', look: {}, scene: 'clt',
    fig: "Jumlah n dadu terhadap distribusi normal",
  },
  {
    kicker: '6.5', title: "Hampiran normal", sub: "peluang binomial, dengan cepat",
    body: `
      <p class="lede">Bin(<i>n</i>, <i>p</i>) adalah jumlah <i>n</i> Bernoulli(<i>p</i>) yang saling bebas, sehingga menurut CLT ia mendekati N(<i>np</i>, <i>np</i>(1 − <i>p</i>)) bila <i>n</i> besar. Aturan umum meminta <i>np</i> dan <i>n</i>(1 − <i>p</i>) keduanya setidaknya 10.</p>
      <p>Lempar koin adil ${A.n} kali. X ~ Bin(${A.n}, 1/2), dengan rataan ${M.A_MU} dan SD ${M.A_SD}. Berapa P(X ≥ ${A.cut})?</p>
      <p>Setiap nilai <i>k</i> dari X adalah sebuah batang dari <i>k</i> − ½ sampai <i>k</i> + ½. Agar cocok dengan batang dari ${A.cut} ke atas, luas normal harus dimulai dari ${A.cut - 0.5}: itulah <b>koreksi kontinuitas</b>.</p>
      <div class="eq">${tex(String.raw`P(X \ge ${A.cut}) \approx P\!\left(Z \ge \frac{${A.cut - 0.5} - ${M.A_MU}}{${M.A_SD}}\right) = 1 - \Phi(${(A.cut - 0.5 - M.A_MU) / M.A_SD}) = ${f(M.P60.cc, 4)}`)}</div>
      <p>Jumlah binomial eksaknya adalah ${f(M.P60.exact, 4)}. Tanpa koreksi, P(Z ≥ ${(A.cut - M.A_MU) / M.A_SD}) = ${f(M.P60.raw, 4)}, jelas terlalu kecil. Gambar ini menggeser potongan dari ${A.lo} ke ${A.hi} dan membandingkan ketiganya.</p>
      <p>Ketika <i>p</i> kecil dan <i>n</i> besar, dengan <i>np</i> sedang, hampiran Poisson dari Bab 3 lebih baik daripada hampiran normal.</p>`,
    cam: { target: [ST.approx - 0.6, 3.4, 0], az: 0, el: 3, dist: 40 }, lit: 'narea', look: {}, scene: 'approx',
    fig: "Bin(100, ½) dan distribusi normal",
  },
];

export const PLATES = {
  // 6.1
  edens: { text: "Kepadatan Expo(1), e^(−x): tak negatif, dengan rataan 1.", facts: () => [['E(X)', '1'], ['SD(X)', '1']] },
  etail: { text: "Ekor sebenarnya, P(X ≥ a) = e^(−a).", facts: s => { const a = M.aAt(M.clk(s, 'ineq')); return [['a', f(a, 2)], ['P(X ≥ a)', f(M.tailE(a), 4)]]; } },
  bound: { text: "Batas Markov E(X)/a = 1/a: berlaku untuk setiap X tak negatif dengan rataan 1.", facts: s => { const a = M.aAt(M.clk(s, 'ineq')); return [['a', f(a, 2)], ['bound', f(M.markov(a), 4)], ['true', f(M.tailE(a), 4)]]; } },
  truth: { text: "Ekor sebenarnya Expo(1), e^(−a), sebagai pembanding.", facts: () => [['P(X ≥ 3)', f(M.P_GE3, 4)], ["Markov di 3", f(M.MARKOV3, 4)]] },
  // 6.2
  path: { text: "Rata-rata berjalan dari satu barisan lemparan dadu.", facts: s => { const n = M.llnN(M.clk(s, 'lln')); return [['n', `${n}`], ["rata-rata sejauh ini", f(M.PATHS[0][n - 1], 3)]]; } },
  paths: { text: "Empat rangkaian saling bebas lainnya.", facts: s => { const n = M.llnN(M.clk(s, 'lln')); return M.PATHS.slice(1).map((p, i) => [`run ${i + 2}`, f(p[n - 1], 3)]); } },
  mu: { text: "Rataan satu lemparan, 3.5.", facts: () => [['μ', '3.5'], ['σ²', '35/12']] },
  // 6.3
  mgfe: { text: "MGF Expo(1): 1/(1 − t) untuk t < 1. Nilainya tak berhingga setelah t = 1.", facts: () => [['M(0)', '1'], ['M(0.5)', '2'], ['E(Xⁿ)', 'n!']] },
  mgfn: { text: "MGF N(0, 1): e^(t²/2).", facts: () => [['E(Z)', '0'], ['E(Z²)', '1']] },
  tangent: { text: "Garis singgung M di t. Kemiringannya di t = 0 adalah rataan.", facts: s => { const t = M.tAt(M.clk(s, 'mgf')); return [['t', f(t, 2)], ['M(t)', f(M.mgfE(t), 3)], ['M′(t)', f(M.dmgfE(t), 3)]]; } },
  // 6.4
  sumpmf: { text: "PMF eksak jumlah n dadu, dibakukan: setiap batang memiliki luas P(Sₙ = s).", facts: s => { const n = M.nAt(M.clk(s, 'clt')); return [['n', `${n}`], ['mean', f(3.5 * n, 1)], ['SD', f(Math.sqrt(M.D_VAR * n), 3)]]; } },
  phi: { text: "Kepadatan normal baku.", facts: () => [['φ(0)', f(M.normPdf(0), 4)]] },
  // 6.5
  binbars: { text: "PMF Bin(100, 1/2), di bawah potongan.", facts: () => [['mean', `${M.A_MU}`], ['SD', `${M.A_SD}`]] },
  binTail: { text: "Batang-batang pada atau melewati potongan. Jumlahnya adalah P(X ≥ potongan) yang eksak.", facts: s => { const c = M.cutAt(M.clk(s, 'approx')); return [['cut', `${c}`], ['exact', f(M.exactGE(c), 4)]]; } },
  ncurve: { text: "Kepadatan normal dengan rataan 50 dan SD 5.", facts: () => [['μ', `${M.A_MU}`], ['σ', `${M.A_SD}`]] },
  narea: { text: "Luas normal dari potongan − ½: taksiran dengan koreksi kontinuitas.", facts: s => { const c = M.cutAt(M.clk(s, 'approx')); return [['cut', `${c}`], ['corrected', f(M.ccGE(c), 4)], ['uncorrected', f(M.rawGE(c), 4)], ['exact', f(M.exactGE(c), 4)]]; } },
};
