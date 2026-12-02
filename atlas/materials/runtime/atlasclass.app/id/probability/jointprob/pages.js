// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 2) => (x < -1e-12 ? '−' : '') + Math.abs(x).toFixed(n);
const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const HT = M.HT;

export const PAGES = [
  {
    kicker: "Bab 5", title: "Distribusi gabungan", sub: "dua peubah sekaligus",
    body: `
      <p class="lede">Pada 1888 Francis Galton, yang mengukur lengan bawah dan tinggi badan, menjelaskan satu bilangan untuk seberapa dekat dua pengukuran bergerak bersama. Ia menyebutnya “co-relation”; kita menyebutnya <b>korelasi</b>.</p>
      <p>Setiap titik merah pada gambar adalah satu undian pasangan (X, Y). X dan Y masing-masing normal baku; yang berubah adalah bagaimana keduanya terikat. Pada ρ = 0.9 awan itu berupa goresan menanjak yang rapat; pada 0 ia bulat; pada −0.9 ia menurun.</p>
      <p>Satu peubah pada satu waktu tidak dapat membedakan semuanya: X saja dan Y saja memiliki distribusi yang sama di setiap bingkai. Yang berbeda adalah <b>distribusi gabungan</b> mereka.</p>
      <p>Bab ini menjelaskan pasangan peubah acak melalui distribusi gabungan, marginal, dan bersyarat, mengukur bagaimana mereka bergerak bersama dengan kovariansi dan korelasi, menjumlahkannya dengan konvolusi, dan menghitung rataan serta ragam dengan lebih dulu mensyaratkan salah satunya.</p>`,
    cam: { target: [ST.cloud + 0.4, 3.4, 0], az: -8, el: 6, dist: 40 }, lit: 'points', look: {}, scene: 'cloud',
    fig: "Korelasi, dari −0.9 sampai 0.9",
  },
  {
    kicker: '5.1', title: "Distribusi gabungan dan marginal", sub: "tabel setiap pasangan",
    body: `
      <p class="lede"><b>PMF gabungan</b> dua peubah acak diskret adalah <i>p</i>(<i>x</i>, <i>y</i>) = P(X = <i>x</i>, Y = <i>y</i>), untuk setiap pasangan nilai. Nilainya tidak pernah negatif dan berjumlah 1 atas semua pasangan.</p>
      <p>Lempar dua dadu. Misalkan L adalah bilangan yang lebih kecil dan H yang lebih besar. Pasangan dengan L = H, seperti (3, 3), berasal dari satu hasil, sehingga peluangnya 1/36. Pasangan dengan L &lt; H, seperti (2, 5), berasal dari dua, yaitu (2, 5) dan (5, 2), sehingga 2/36. Pasangan dengan L &gt; H mustahil. Gambar ini menegakkan satu batang pada setiap sel tabel itu.</p>
      <p>PMF <b>marginal</b> satu peubah ditemukan dengan menjumlahkan PMF gabungan atas peubah yang lain:</p>
      <div class="eq">${tex(String.raw`P(H = j) = \sum_i P(L = i, H = j) = \frac{2j - 1}{36}, \qquad P(L = i) = \frac{13 - 2i}{36}`)}</div>
      <p>Menjumlahkan ke bawah tiap kolom memberi batang biru di belakang; menjumlahkan ke samping tiap baris, batang biru di sisi. Dadu yang lebih besar condong tinggi: E(H) = 161/36 = ${f(M.EH, 3)}; yang lebih kecil condong rendah, E(L) = 91/36 = ${f(M.EL, 3)}. Keduanya berjumlah 7, karena L + H adalah jumlah dadu.</p>
      <p>Untuk X dan Y kontinu, PDF gabungan <i>f</i>(<i>x</i>, <i>y</i>) memberi peluang sebagai volume di bawah permukaan, dan PDF marginal mengintegralkan peubah yang lain: <i>f</i><sub>X</sub>(<i>x</i>) = ∫ <i>f</i>(<i>x</i>, <i>y</i>) <i>dy</i>.</p>`,
    cam: { target: [ST.grid + 2.4, 1.6, 0.4], az: -12, el: 26, dist: 44 }, lit: 'margH', look: {}, scene: 'grid',
    fig: "Yang lebih kecil dan lebih besar dari dua dadu",
  },
  {
    kicker: '5.2', title: "Distribusi bersyarat dan kebebasan", sub: "satu peubah, diberikan yang lain",
    body: `
      <p class="lede">Tetapkan nilai satu peubah dan lihat yang lain. <b>PMF bersyarat</b> H diberikan L = <i>i</i> adalah satu irisan tabel gabungan, diskalakan ulang agar berjumlah 1:</p>
      <div class="eq">${tex(String.raw`P(H = j \mid L = i) = \frac{P(L = i, H = j)}{P(L = i)}`)}</div>
      <p>Irisan merah pada gambar melangkah dari L = 1 sampai 6, dan papan di kanan menunjukkannya dibagi dengan P(L = <i>i</i>). Jika L = 2, H adalah 2 dengan peluang 1/9 dan masing-masing dari 3 sampai 6 dengan peluang 2/9, sehingga E(H | L = 2) = ${f(M.E_H_GIVEN_L[1], 3)}. Jika L = 6, H pasti 6.</p>
      <p>X dan Y <b>saling bebas</b> jika PMF gabungan adalah hasil kali marginal untuk setiap pasangan:</p>
      <div class="eq">${tex(String.raw`P(X = x, Y = y) = P(X = x)\,P(Y = y)`)}</div>
      <p>Setara dengan itu, setiap distribusi bersyarat Y diberikan X sama dengan marginal Y: mengetahui X tidak memberitahumu apa pun tentang Y. L dan H gagal memenuhi ini. P(L = 6, H = 1) = 0, tetapi P(L = 6) P(H = 1) = (1/36)(1/36) bukan 0. Kedua dadu itu sendiri saling bebas; yang lebih kecil dan yang lebih besar tidak.</p>
      <p>Untuk memeriksa kebebasan, satu pasangan nilai di mana aturan hasil kali gagal sudah cukup untuk menyingkirkannya. Untuk membuktikannya, aturan itu harus berlaku di mana-mana, atau mengikuti dari cara peubah itu dibuat, seperti dadu terpisah atau orang terpisah.</p>`,
    cam: { target: [ST.grid + 3.4, 1.8, 0.4], az: -8, el: 22, dist: 42 }, lit: 'slice', look: {}, scene: 'grid',
    fig: "Satu irisan PMF gabungan, diskalakan ulang",
  },
  {
    kicker: '5.3', title: "Kovariansi dan korelasi", sub: "bagaimana dua peubah bergerak bersama",
    body: `
      <p class="lede"><b>Kovariansi</b> X dan Y mengukur apakah keduanya cenderung berada di atas rataannya secara bersamaan:</p>
      <div class="eq">${tex(String.raw`\operatorname{Cov}(X, Y) = E\big[(X - EX)(Y - EY)\big] = E(XY) - E(X)E(Y)`)}</div>
      <p>Besarnya bergantung pada satuan, sehingga diskalakan menjadi <b>korelasi</b>, Corr(X, Y) = Cov(X, Y)/(SD(X) SD(Y)), yang selalu berada di antara −1 dan 1. Nilainya ±1 hanya ketika Y adalah fungsi linear eksak dari X.</p>
      <p>Untuk yang lebih kecil dan lebih besar dari dua dadu, L·H adalah hasil kali kedua dadu, sehingga E(LH) = 3.5² = ${f(M.ELH, 2)}. Maka Cov(L, H) = ${f(M.ELH, 2)} − ${f(M.EL, 4)} × ${f(M.EH, 4)} = ${f(M.COV_LH, 4)}, dan dengan Var(L) = Var(H) = ${f(M.VL, 4)}, Corr(L, H) = 35/73 = ${f(M.CORR_LH, 3)}.</p>
      <p>Kovariansi adalah yang diperlukan ragam sebuah jumlah:</p>
      <div class="eq">${tex(String.raw`\operatorname{Var}(X + Y) = \operatorname{Var}(X) + \operatorname{Var}(Y) + 2\operatorname{Cov}(X, Y)`)}</div>
      <p>Untuk pasangan normal baku pada gambar, itu adalah 2 + 2ρ, garis di kanan. Tinggi dua saudara kandung, masing-masing dengan SD ${HT.sx} inci dan korelasi ${HT.r} (bilangan hipotetis), memberi Var(X + Y) = ${M.VAR_SUM_HT} dan Var(X − Y) = ${M.VAR_DIFF_HT}: selisihnya lebih sedikit bervariasi, karena keduanya bergerak bersama.</p>
      <p>Peubah yang saling bebas memiliki kovariansi 0, tetapi tidak sebaliknya. Jika Z ~ N(0, 1), maka Cov(Z, Z²) = E(Z³) = 0, padahal Z² adalah fungsi dari Z.</p>`,
    cam: { target: [ST.cloud + 0.8, 3.2, 0], az: 0, el: 3, dist: 40 }, lit: 'varsum', look: {}, scene: 'cloud',
    fig: "Awan titik, dan ragam jumlahnya",
  },
  {
    kicker: '5.4', title: "Jumlah dan konvolusi", sub: "distribusi X + Y",
    body: `
      <p class="lede">Jika X dan Y saling bebas, distribusi jumlahnya T = X + Y adalah sebuah <b>konvolusi</b>: untuk setiap cara memecah <i>t</i> menjadi <i>x</i> + (<i>t</i> − <i>x</i>), kalikan kedua peluang, lalu jumlahkan.</p>
      <div class="eq">${tex(String.raw`P(T = t) = \sum_x P(X = x)\,P(Y = t - x), \qquad f_T(t) = \int f_X(x)\,f_Y(t - x)\,dx`)}</div>
      <p>Ambil dua Unif(0, 1) yang saling bebas. Pasangan (U<sub>1</sub>, U<sub>2</sub>) tersebar merata di atas persegi satuan, sehingga P(T ≤ <i>t</i>) adalah luas persegi di bawah garis <i>u</i><sub>1</sub> + <i>u</i><sub>2</sub> = <i>t</i>. Untuk <i>t</i> ≤ 1 itu adalah segitiga dengan luas <i>t</i>²/2; untuk <i>t</i> ≥ 1 itu adalah semuanya kecuali satu sudut, 1 − (2 − <i>t</i>)²/2.</p>
      <p>Turunannya adalah kepadatan <b>segitiga</b>, yang naik sampai puncak di 1. Dua kepadatan datar yang dijumlahkan membentuk tenda. P(T ≤ 0.5) = ${f(M.P_T_LE_HALF, 3)} dan P(T ≤ 1.5) = ${f(M.P_T_LE_1_5, 3)}. Pada gambar, garis menyapu persegi dan pasangan merah di bawahnya dihitung sebagai luas di kanan.</p>
      <p>Beberapa keluarga tertutup terhadap penjumlahan anggota yang saling bebas: Pois(λ) + Pois(μ) adalah Pois(λ + μ), Bin(<i>n</i>, <i>p</i>) + Bin(<i>m</i>, <i>p</i>) adalah Bin(<i>n</i> + <i>m</i>, <i>p</i>), dan N(μ<sub>1</sub>, σ<sub>1</sub>²) + N(μ<sub>2</sub>, σ<sub>2</sub>²) adalah N(μ<sub>1</sub> + μ<sub>2</sub>, σ<sub>1</sub>² + σ<sub>2</sub>²). Tambahkan distribusi seragam ketiga dan tenda itu membulat menjadi tiga potongan kuadrat; teruslah menambah dan bentuknya menuju normal (Bab 6).</p>`,
    cam: { target: [ST.conv - 0.3, 3.2, 0], az: 0, el: 3, dist: 46 }, lit: 'tarea', look: {}, scene: 'conv',
    fig: "Dua distribusi seragam membentuk segitiga",
  },
  {
    kicker: '5.5', title: "Nilai harapan bersyarat", sub: "Hukum Adam dan hukum Eve",
    body: `
      <p class="lede">E(Y | X) adalah rata-rata Y setelah X diketahui. Ia sendiri adalah peubah acak, fungsi dari X. Merata-ratakannya atas X mengembalikan rataan keseluruhan: <b>hukum Adam</b>, E(Y) = E(E(Y | X)).</p>
      <p>Lempar sebuah dadu, X, lalu lempar X koin adil. Misalkan Y adalah banyaknya kepala. Jika X = <i>x</i>, Y adalah Bin(<i>x</i>, 1/2), sehingga E(Y | X) = X/2, tanda merah pada gambar. Maka</p>
      <div class="eq">${tex(String.raw`E(Y) = E\!\left(\frac{X}{2}\right) = \frac{3.5}{2} = ${f(M.E_Y, 2)}`)}</div>
      <p>Ragam terpecah menjadi dua, <b>hukum Eve</b>: sebaran rata-rata di dalam tiap nilai X, ditambah sebaran rataan di antara nilai-nilai itu.</p>
      <div class="eq">${tex(String.raw`\begin{aligned} \operatorname{Var}(Y) &= E\big(\operatorname{Var}(Y \mid X)\big) + \operatorname{Var}\big(E(Y \mid X)\big) \\ &= E\!\left(\frac{X}{4}\right) + \operatorname{Var}\!\left(\frac{X}{2}\right) = ${f(M.E_VAR, 3)} + ${f(M.VAR_E, 3)} = ${f(M.VAR_Y, 3)} \end{aligned}`)}</div>
      <p>Var(Y | X) = X/4 adalah ragam binomial <i>np</i>(1 − <i>p</i>), dan Var(X/2) = (35/12)/4. Titik biru adalah percobaan sejauh ini, dan garis biru adalah rata-ratanya, yang menetap menuju tingkat putus-putus ${f(M.E_Y, 2)}.</p>
      <p>Menghitung PMF Y dengan hukum peluang total memberi jawaban yang sama, dengan tujuh jumlah yang masing-masing berisi enam suku. Mensyaratkan hal yang paling ingin kamu ketahui sering kali merupakan jalan terpendek menuju rataan.</p>`,
    cam: { target: [ST.adam - 1.2, 3.8, 0], az: 0, el: 3, dist: 38 }, lit: 'condmean', look: {}, scene: 'adam',
    fig: "Satu dadu, lalu sebanyak itu koin",
  },
];

export const PLATES = {
  // 5.1, 5.2
  floor: { text: "36 hasil yang sama mungkin dari dua dadu, dikelompokkan menurut bilangan yang lebih kecil dan lebih besar.", facts: () => [["sel dengan L = H", '6'], ["sel dengan L < H", '15']] },
  joint: { text: "PMF gabungan L dan H. Batang-batangnya berjumlah 1.", facts: () => [['P(L = H = 3)', '1/36'], ['P(L = 2, H = 5)', '2/36'], ['P(L = 5, H = 2)', '0']] },
  slice: { text: "Satu baris PMF gabungan: pasangan dengan L = i.", facts: s => { const i = M.sliceOf(M.clk(s, 'grid')) + 1; return [['L', `${i}`], ['P(L = i)', `${13 - 2 * i}/36`]]; } },
  margH: { text: "PMF marginal H, dadu yang lebih besar: tiap kolom dijumlahkan.", facts: () => [['P(H = 6)', '11/36'], ['P(H = 1)', '1/36'], ['E(H)', f(M.EH, 4)]] },
  margL: { text: "PMF marginal L, dadu yang lebih kecil: tiap baris dijumlahkan.", facts: () => [['P(L = 1)', '11/36'], ['P(L = 6)', '1/36'], ['E(L)', f(M.EL, 4)]] },
  cond: { text: "PMF bersyarat H diberikan L = i: irisan dibagi dengan P(L = i). Jumlahnya 1.", facts: s => { const i = M.sliceOf(M.clk(s, 'grid')) + 1; return [['L', `${i}`], ['P(H = i | L = i)', f(M.condH(i)[i - 1], 3)], ['E(H | L = i)', f(M.E_H_GIVEN_L[i - 1], 3)]]; } },
  // 5.3
  points: { text: "Undian pasangan normal bivariat baku: X = Z₁, Y = ρZ₁ + √(1 − ρ²) Z₂.", facts: s => { const r = M.rhoAt(M.clk(s, 'cloud')); return [['ρ', f(r, 2)], ["sampel r", f(M.corrOf(r), 3)]]; } },
  rhoLine: { text: "Garis y = ρx. Untuk pasangan ini, E(Y | X = x) = ρx: garis regresi.", facts: s => [['slope', f(M.rhoAt(M.clk(s, 'cloud')), 2)]] },
  varsum: { text: "Var(X + Y) = 1 + 1 + 2ρ. Korelasi positif menambah ragam; korelasi negatif mengurangi.", facts: s => { const r = M.rhoAt(M.clk(s, 'cloud')); return [['ρ', f(r, 2)], ['Var(X + Y)', f(2 + 2 * r, 2)], ['Var(X − Y)', f(2 - 2 * r, 2)]]; } },
  // 5.4
  pairs: { text: "400 pasangan Unif(0, 1) yang saling bebas: merah jika U₁ + U₂ ≤ t.", facts: s => { const t = M.tAt(M.clk(s, 'conv')); return [['t', f(t, 2)], ["porsi di bawah garis", f(M.belowShare(t), 3)]]; } },
  tline: { text: "Garis u₁ + u₂ = t. Luas persegi di bawahnya adalah P(T ≤ t).", facts: s => { const t = M.tAt(M.clk(s, 'conv')); return [['t', f(t, 2)], ["luas di bawah", f(M.triCdf(t), 3)]]; } },
  tri: { text: "Kepadatan T = U₁ + U₂: t untuk t ≤ 1, lalu 2 − t.", facts: () => [['peak', "f(1) = 1"], ['E(T)', '1'], ['Var(T)', '1/6']] },
  tarea: { text: "Luas di bawah segitiga sampai t: P(T ≤ t).", facts: s => { const t = M.tAt(M.clk(s, 'conv')); return [['t', f(t, 2)], ['P(T ≤ t)', f(M.triCdf(t), 4)]]; } },
  // 5.5
  trials: { text: "Setiap percobaan: lempar dadu, lempar sebanyak itu koin, hitung kepalanya.", facts: s => { const k = M.trialAt(M.clk(s, 'adam')); return [['trials', `${k}`], ["rata-rata Y", f(M.meanY(k), 3)]]; } },
  condmean: { text: "Jika X = x, Y adalah Bin(x, 1/2), dengan rataan x/2.", facts: () => [['E(Y | X = 1)', '0.5'], ['E(Y | X = 6)', '3'], ['Var(Y | X = x)', 'x/4']] },
  mean: { text: "E(Y) = E(X/2) = 1.75, menurut hukum Adam.", facts: () => [['E(Y)', f(M.E_Y, 2)], ['Var(Y)', f(M.VAR_Y, 4)]] },
  avg: { text: "Rata-rata banyaknya kepala selama percobaan sejauh ini.", facts: s => { const k = M.trialAt(M.clk(s, 'adam')); return [['trials', `${k}`], ['average', f(M.meanY(k), 3)]]; } },
  coins: { text: "Percobaan ini: dadu, dan sebanyak itu koin. Koin merah mendarat kepala.", facts: s => { const t = M.TRIALS[M.trialAt(M.clk(s, 'adam')) - 1]; return [['X', `${t.x}`], ['Y', `${t.y}`]]; } },
};
