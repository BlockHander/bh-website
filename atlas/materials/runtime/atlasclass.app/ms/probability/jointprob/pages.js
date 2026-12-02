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
    kicker: "Bab 5", title: "Taburan tercantum", sub: "dua pemboleh ubah serentak",
    body: `
      <p class="lede">Pada 1888 Francis Galton, ketika mengukur lengan bawah dan ketinggian, memerihalkan satu nombor untuk menunjukkan betapa rapat dua ukuran bergerak bersama. Dia menamakannya “co-relation”; kita memanggilnya <b>korelasi</b>.</p>
      <p>Setiap titik merah dalam rajah ialah satu cabutan pasangan (X, Y). X dan Y masing-masing normal piawai; yang berubah ialah cara kedua-duanya diikat bersama. Pada ρ = 0.9 awan itu ialah jalur menaik yang ketat; pada 0 ia bulat; pada −0.9 ia menurun.</p>
      <p>Satu pemboleh ubah pada satu masa tidak dapat membezakan ini: X sahaja dan Y sahaja mempunyai taburan yang sama dalam setiap bingkai. Yang berbeza ialah <b>taburan tercantum</b> mereka.</p>
      <p>Bab ini memerihalkan pasangan pemboleh ubah rawak melalui taburan tercantum, marginal dan bersyarat mereka, mengukur cara mereka bergerak bersama dengan kovarians dan korelasi, menjumlahkan mereka dengan konvolusi, dan mengira min serta varians dengan terlebih dahulu bersyarat pada salah satu daripadanya.</p>`,
    cam: { target: [ST.cloud + 0.4, 3.4, 0], az: -8, el: 6, dist: 40 }, lit: 'points', look: {}, scene: 'cloud',
    fig: "Korelasi, daripada −0.9 hingga 0.9",
  },
  {
    kicker: '5.1', title: "Taburan tercantum dan marginal", sub: "jadual bagi setiap pasangan",
    body: `
      <p class="lede"><b>PMF tercantum</b> bagi dua pemboleh ubah rawak diskret ialah <i>p</i>(<i>x</i>, <i>y</i>) = P(X = <i>x</i>, Y = <i>y</i>), bagi setiap pasangan nilai. Ia tidak pernah negatif dan berjumlah 1 atas semua pasangan.</p>
      <p>Gulung dua dadu. Biar L ialah nombor yang lebih kecil dan H yang lebih besar. Pasangan dengan L = H, seperti (3, 3), datang daripada satu kesudahan, jadi kebarangkaliannya 1/36. Pasangan dengan L &lt; H, seperti (2, 5), datang daripada dua, (2, 5) dan (5, 2), jadi 2/36. Pasangan dengan L &gt; H adalah mustahil. Rajah itu menegakkan satu palang pada setiap sel jadual itu.</p>
      <p>PMF <b>marginal</b> bagi satu pemboleh ubah diperoleh dengan menambah PMF tercantum atas yang lain:</p>
      <div class="eq">${tex(String.raw`P(H = j) = \sum_i P(L = i, H = j) = \frac{2j - 1}{36}, \qquad P(L = i) = \frac{13 - 2i}{36}`)}</div>
      <p>Menambah ke bawah setiap lajur memberikan palang biru di belakang; menambah sepanjang setiap baris, palang biru di sisi. Dadu yang lebih besar condong tinggi: E(H) = 161/36 = ${f(M.EH, 3)}; yang lebih kecil condong rendah, E(L) = 91/36 = ${f(M.EL, 3)}. Ia berjumlah 7, kerana L + H ialah hasil tambah dadu itu.</p>
      <p>Bagi X dan Y selanjar, PDF tercantum <i>f</i>(<i>x</i>, <i>y</i>) memberikan kebarangkalian sebagai isi padu di bawah satu permukaan, dan PDF marginal mengamirkan pemboleh ubah yang lain: <i>f</i><sub>X</sub>(<i>x</i>) = ∫ <i>f</i>(<i>x</i>, <i>y</i>) <i>dy</i>.</p>`,
    cam: { target: [ST.grid + 2.4, 1.6, 0.4], az: -12, el: 26, dist: 44 }, lit: 'margH', look: {}, scene: 'grid',
    fig: "Yang lebih kecil dan lebih besar bagi dua dadu",
  },
  {
    kicker: '5.2', title: "Taburan bersyarat dan kebebasan", sub: "satu pemboleh ubah, diberi yang lain",
    body: `
      <p class="lede">Tetapkan nilai satu pemboleh ubah dan lihat yang lain. <b>PMF bersyarat</b> bagi H diberi L = <i>i</i> ialah satu hirisan jadual tercantum, diskalakan semula supaya berjumlah 1:</p>
      <div class="eq">${tex(String.raw`P(H = j \mid L = i) = \frac{P(L = i, H = j)}{P(L = i)}`)}</div>
      <p>Hirisan merah dalam rajah melangkah melalui L = 1 hingga 6, dan papan di sebelah kanan menunjukkannya dibahagi dengan P(L = <i>i</i>). Diberi L = 2, H ialah 2 dengan kebarangkalian 1/9 dan setiap satu daripada 3 hingga 6 dengan kebarangkalian 2/9, jadi E(H | L = 2) = ${f(M.E_H_GIVEN_L[1], 3)}. Diberi L = 6, H mestilah 6.</p>
      <p>X dan Y adalah <b>bebas</b> jika PMF tercantum ialah hasil darab marginal bagi setiap pasangan:</p>
      <div class="eq">${tex(String.raw`P(X = x, Y = y) = P(X = x)\,P(Y = y)`)}</div>
      <p>Setara dengan itu, setiap taburan bersyarat Y diberi X adalah sama dengan marginal Y: mengetahui X tidak memberitahu apa-apa tentang Y. L dan H gagal dalam ujian ini. P(L = 6, H = 1) = 0, tetapi P(L = 6) P(H = 1) = (1/36)(1/36) bukan 0. Dua dadu itu sendiri bebas; yang lebih kecil dan yang lebih besar daripadanya tidak.</p>
      <p>Untuk menyemak kebebasan, satu pasangan nilai yang gagal pada petua hasil darab sudah cukup untuk menolaknya. Untuk membuktikannya, petua itu mesti benar di mana-mana, atau terhasil daripada cara pemboleh ubah itu dibuat, seperti dadu yang berasingan atau orang yang berasingan.</p>`,
    cam: { target: [ST.grid + 3.4, 1.8, 0.4], az: -8, el: 22, dist: 42 }, lit: 'slice', look: {}, scene: 'grid',
    fig: "Satu hirisan PMF tercantum, diskalakan semula",
  },
  {
    kicker: '5.3', title: "Kovarians dan korelasi", sub: "cara dua pemboleh ubah bergerak bersama",
    body: `
      <p class="lede"><b>Kovarians</b> X dan Y mengukur sama ada kedua-duanya cenderung berada di atas min masing-masing bersama-sama:</p>
      <div class="eq">${tex(String.raw`\operatorname{Cov}(X, Y) = E\big[(X - EX)(Y - EY)\big] = E(XY) - E(X)E(Y)`)}</div>
      <p>Saiznya bergantung pada unit, jadi ia diskalakan menjadi <b>korelasi</b>, Corr(X, Y) = Cov(X, Y)/(SD(X) SD(Y)), yang sentiasa terletak antara −1 dengan 1. Ia ±1 hanya apabila Y ialah fungsi linear tepat bagi X.</p>
      <p>Bagi yang lebih kecil dan lebih besar daripada dua dadu, L·H ialah hasil darab dua dadu, jadi E(LH) = 3.5² = ${f(M.ELH, 2)}. Kemudian Cov(L, H) = ${f(M.ELH, 2)} − ${f(M.EL, 4)} × ${f(M.EH, 4)} = ${f(M.COV_LH, 4)}, dan dengan Var(L) = Var(H) = ${f(M.VL, 4)}, Corr(L, H) = 35/73 = ${f(M.CORR_LH, 3)}.</p>
      <p>Kovarians ialah apa yang diperlukan oleh varians hasil tambah:</p>
      <div class="eq">${tex(String.raw`\operatorname{Var}(X + Y) = \operatorname{Var}(X) + \operatorname{Var}(Y) + 2\operatorname{Cov}(X, Y)`)}</div>
      <p>Bagi pasangan normal piawai dalam rajah, itu ialah 2 + 2ρ, garis di sebelah kanan. Ketinggian dua adik-beradik, masing-masing dengan SD ${HT.sx} inci dan korelasi ${HT.r} (nombor andaian), memberikan Var(X + Y) = ${M.VAR_SUM_HT} dan Var(X − Y) = ${M.VAR_DIFF_HT}: bezanya kurang berubah, kerana mereka bergerak bersama.</p>
      <p>Pemboleh ubah yang bebas mempunyai kovarians 0, tetapi tidak sebaliknya. Jika Z ~ N(0, 1), maka Cov(Z, Z²) = E(Z³) = 0, namun Z² ialah fungsi Z.</p>`,
    cam: { target: [ST.cloud + 0.8, 3.2, 0], az: 0, el: 3, dist: 40 }, lit: 'varsum', look: {}, scene: 'cloud',
    fig: "Awan itu, dan varians hasil tambah",
  },
  {
    kicker: '5.4', title: "Hasil tambah dan konvolusi", sub: "taburan X + Y",
    body: `
      <p class="lede">Jika X dan Y bebas, taburan hasil tambah mereka T = X + Y ialah satu <b>konvolusi</b>: bagi setiap cara memecahkan <i>t</i> kepada <i>x</i> + (<i>t</i> − <i>x</i>), darabkan dua kebarangkalian itu, dan tambah.</p>
      <div class="eq">${tex(String.raw`P(T = t) = \sum_x P(X = x)\,P(Y = t - x), \qquad f_T(t) = \int f_X(x)\,f_Y(t - x)\,dx`)}</div>
      <p>Ambil dua Unif(0, 1) yang bebas. Pasangan (U<sub>1</sub>, U<sub>2</sub>) tersebar sekata atas petak unit, jadi P(T ≤ <i>t</i>) ialah luas petak di bawah garis <i>u</i><sub>1</sub> + <i>u</i><sub>2</sub> = <i>t</i>. Bagi <i>t</i> ≤ 1 itu ialah segi tiga berluas <i>t</i>²/2; bagi <i>t</i> ≥ 1 ia ialah segala-galanya kecuali satu sudut, 1 − (2 − <i>t</i>)²/2.</p>
      <p>Terbitannya ialah ketumpatan <b>segi tiga</b>, naik ke puncak pada 1. Dua ketumpatan rata yang ditambah memberikan khemah. P(T ≤ 0.5) = ${f(M.P_T_LE_HALF, 3)} dan P(T ≤ 1.5) = ${f(M.P_T_LE_1_5, 3)}. Dalam rajah garis itu menyapu merentasi petak dan pasangan merah di bawahnya dikira bagi luas di sebelah kanan.</p>
      <p>Sesetengah keluarga tertutup di bawah penambahan ahli yang bebas: Pois(λ) + Pois(μ) ialah Pois(λ + μ), Bin(<i>n</i>, <i>p</i>) + Bin(<i>m</i>, <i>p</i>) ialah Bin(<i>n</i> + <i>m</i>, <i>p</i>), dan N(μ<sub>1</sub>, σ<sub>1</sub>²) + N(μ<sub>2</sub>, σ<sub>2</sub>²) ialah N(μ<sub>1</sub> + μ<sub>2</sub>, σ<sub>1</sub>² + σ<sub>2</sub>²). Tambah taburan seragam ketiga dan khemah itu membulat menjadi tiga bahagian kuadratik; teruskan menambah dan bentuknya menuju taburan normal (Bab 6).</p>`,
    cam: { target: [ST.conv - 0.3, 3.2, 0], az: 0, el: 3, dist: 46 }, lit: 'tarea', look: {}, scene: 'conv',
    fig: "Dua taburan seragam membentuk segi tiga",
  },
  {
    kicker: '5.5', title: "Jangkaan bersyarat", sub: "Hukum Adam dan hukum Eve",
    body: `
      <p class="lede">E(Y | X) ialah purata Y setelah X diketahui. Ia sendiri ialah pemboleh ubah rawak, fungsi X. Mengambil puratanya atas X memberikan semula min keseluruhan: <b>hukum Adam</b>, E(Y) = E(E(Y | X)).</p>
      <p>Gulung satu dadu, X, dan lambung X syiling adil. Biar Y ialah bilangan kepala. Diberi X = <i>x</i>, Y ialah Bin(<i>x</i>, 1/2), jadi E(Y | X) = X/2, tanda merah dalam rajah. Maka</p>
      <div class="eq">${tex(String.raw`E(Y) = E\!\left(\frac{X}{2}\right) = \frac{3.5}{2} = ${f(M.E_Y, 2)}`)}</div>
      <p>Varians terbahagi kepada dua, <b>hukum Eve</b>: purata serakan dalam setiap nilai X, tambah serakan min antara nilai-nilai itu.</p>
      <div class="eq">${tex(String.raw`\begin{aligned} \operatorname{Var}(Y) &= E\big(\operatorname{Var}(Y \mid X)\big) + \operatorname{Var}\big(E(Y \mid X)\big) \\ &= E\!\left(\frac{X}{4}\right) + \operatorname{Var}\!\left(\frac{X}{2}\right) = ${f(M.E_VAR, 3)} + ${f(M.VAR_E, 3)} = ${f(M.VAR_Y, 3)} \end{aligned}`)}</div>
      <p>Var(Y | X) = X/4 ialah varians binomial <i>np</i>(1 − <i>p</i>), dan Var(X/2) = (35/12)/4. Titik biru ialah percubaan setakat ini, dan garis biru ialah puratanya, menetap ke arah aras putus-putus ${f(M.E_Y, 2)}.</p>
      <p>Mengira PMF Y dengan hukum kebarangkalian penuh memberikan jawapan yang sama, dengan tujuh hasil tambah enam sebutan. Bersyarat pada apa yang paling ingin anda ketahui sering menjadi jalan terpendek ke min.</p>`,
    cam: { target: [ST.adam - 1.2, 3.8, 0], az: 0, el: 3, dist: 38 }, lit: 'condmean', look: {}, scene: 'adam',
    fig: "Satu dadu, kemudian sebanyak itu syiling",
  },
];

export const PLATES = {
  // 5.1, 5.2
  floor: { text: "36 kesudahan sama kemungkinan bagi dua dadu, dikumpulkan mengikut nombor yang lebih kecil dan lebih besar.", facts: () => [["sel dengan L = H", '6'], ["sel dengan L < H", '15']] },
  joint: { text: "PMF tercantum bagi L dan H. Palang berjumlah 1.", facts: () => [['P(L = H = 3)', '1/36'], ['P(L = 2, H = 5)', '2/36'], ['P(L = 5, H = 2)', '0']] },
  slice: { text: "Satu baris PMF tercantum: pasangan dengan L = i.", facts: s => { const i = M.sliceOf(M.clk(s, 'grid')) + 1; return [['L', `${i}`], ['P(L = i)', `${13 - 2 * i}/36`]]; } },
  margH: { text: "PMF marginal H, dadu yang lebih besar: setiap lajur ditambah.", facts: () => [['P(H = 6)', '11/36'], ['P(H = 1)', '1/36'], ['E(H)', f(M.EH, 4)]] },
  margL: { text: "PMF marginal L, dadu yang lebih kecil: setiap baris ditambah.", facts: () => [['P(L = 1)', '11/36'], ['P(L = 6)', '1/36'], ['E(L)', f(M.EL, 4)]] },
  cond: { text: "PMF bersyarat H diberi L = i: hirisan dibahagi dengan P(L = i). Ia berjumlah 1.", facts: s => { const i = M.sliceOf(M.clk(s, 'grid')) + 1; return [['L', `${i}`], ['P(H = i | L = i)', f(M.condH(i)[i - 1], 3)], ['E(H | L = i)', f(M.E_H_GIVEN_L[i - 1], 3)]]; } },
  // 5.3
  points: { text: "Cabutan pasangan normal dwipemboleh ubah piawai: X = Z₁, Y = ρZ₁ + √(1 − ρ²) Z₂.", facts: s => { const r = M.rhoAt(M.clk(s, 'cloud')); return [['ρ', f(r, 2)], ["r sampel", f(M.corrOf(r), 3)]]; } },
  rhoLine: { text: "Garis y = ρx. Bagi pasangan ini, E(Y | X = x) = ρx: satu garis regresi.", facts: s => [['slope', f(M.rhoAt(M.clk(s, 'cloud')), 2)]] },
  varsum: { text: "Var(X + Y) = 1 + 1 + 2ρ. Korelasi positif menambah varians; korelasi negatif mengurangkannya.", facts: s => { const r = M.rhoAt(M.clk(s, 'cloud')); return [['ρ', f(r, 2)], ['Var(X + Y)', f(2 + 2 * r, 2)], ['Var(X − Y)', f(2 - 2 * r, 2)]]; } },
  // 5.4
  pairs: { text: "400 pasangan Unif(0, 1) yang bebas: merah jika U₁ + U₂ ≤ t.", facts: s => { const t = M.tAt(M.clk(s, 'conv')); return [['t', f(t, 2)], ["bahagian di bawah garis", f(M.belowShare(t), 3)]]; } },
  tline: { text: "Garis u₁ + u₂ = t. Luas petak di bawahnya ialah P(T ≤ t).", facts: s => { const t = M.tAt(M.clk(s, 'conv')); return [['t', f(t, 2)], ["luas di bawah", f(M.triCdf(t), 3)]]; } },
  tri: { text: "Ketumpatan T = U₁ + U₂: t bagi t ≤ 1, kemudian 2 − t.", facts: () => [['peak', "f(1) = 1"], ['E(T)', '1'], ['Var(T)', '1/6']] },
  tarea: { text: "Luas di bawah segi tiga sehingga t: P(T ≤ t).", facts: s => { const t = M.tAt(M.clk(s, 'conv')); return [['t', f(t, 2)], ['P(T ≤ t)', f(M.triCdf(t), 4)]]; } },
  // 5.5
  trials: { text: "Setiap percubaan: gulung dadu, lambung sebanyak itu syiling, kira kepala.", facts: s => { const k = M.trialAt(M.clk(s, 'adam')); return [['trials', `${k}`], ["purata Y", f(M.meanY(k), 3)]]; } },
  condmean: { text: "Diberi X = x, Y ialah Bin(x, 1/2), dengan min x/2.", facts: () => [['E(Y | X = 1)', '0.5'], ['E(Y | X = 6)', '3'], ['Var(Y | X = x)', 'x/4']] },
  mean: { text: "E(Y) = E(X/2) = 1.75, menurut hukum Adam.", facts: () => [['E(Y)', f(M.E_Y, 2)], ['Var(Y)', f(M.VAR_Y, 4)]] },
  avg: { text: "Purata bilangan kepala sepanjang percubaan setakat ini.", facts: s => { const k = M.trialAt(M.clk(s, 'adam')); return [['trials', `${k}`], ['average', f(M.meanY(k), 3)]]; } },
  coins: { text: "Percubaan ini: dadu, dan sebanyak itu syiling. Syiling merah mendarat kepala.", facts: s => { const t = M.TRIALS[M.trialAt(M.clk(s, 'adam')) - 1]; return [['X', `${t.x}`], ['Y', `${t.y}`]]; } },
};
