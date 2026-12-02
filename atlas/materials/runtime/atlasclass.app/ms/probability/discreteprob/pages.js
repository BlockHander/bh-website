// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 2) => (x < -1e-12 ? '−' : '') + Math.abs(x).toFixed(n);
const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const K = M.KICKS, U = M.URN, NB = M.NB, G = M.GUESS;

export const PAGES = [
  {
    kicker: "Bab 3", title: "Pemboleh ubah rawak diskret", sub: "bilangan kejadian, dan apa yang dijangka daripadanya",
    body: `
      <p class="lede">Pada 1898 ahli statistik Ladislaus von Bortkiewicz menerbitkan jadual askar dalam pasukan berkuda Prussia yang terbunuh akibat tendangan kuda mereka. Ia menjadi contoh paling terkenal bagi hukum peristiwa jarang.</p>
      <p>Sepanjang 20 tahun dalam 10 kor tentera, terdapat ${M.CY} kor-tahun. Dalam ${K.years[0]} daripadanya tiada siapa terbunuh; dalam ${K.years[1]}, seorang askar; dalam ${K.years[2]}, dua; dalam ${K.years[3]}, tiga; dalam ${K.years[4]}, empat. Itu ialah ${M.TOTAL} kematian, ${f(M.LAMBDA)} setiap kor-tahun.</p>
      <p>Tanda merah dalam rajah ialah apa yang diramalkan oleh <b>taburan Poisson</b> dengan min ${f(M.LAMBDA)}. Ia dikira daripada satu nombor, purata, dan hampir sepadan sepenuhnya dengan palang biru: ${M.EXPECT.map(e => f(e, 1)).join(', ')} berbanding ${K.years.join(', ')}.</p>
      <p><b>Pemboleh ubah rawak</b> menukar setiap kesudahan eksperimen kepada nombor, seperti bilangan kematian dalam satu kor-tahun. Bab ini memerihalkan pemboleh ubah rawak diskret melalui PMF dan CDF mereka, berkenalan dengan taburan bernama yang kerap berulang (Bernoulli, binomial, hipergeometrik, geometri, binomial negatif, Poisson), dan membina dua nombor yang meringkaskannya: <b>nilai jangkaan</b> dan <b>varians</b>nya.</p>`,
    cam: { target: [ST.poisson + 0.2, 3.0, 0], az: -6, el: 5, dist: 46 }, lit: 'expected', look: {}, scene: 'poisson',
    fig: "Terbunuh akibat tendangan kuda",
  },
  {
    kicker: '3.1', title: "Pemboleh ubah rawak, PMF dan CDF", sub: "kesudahan ditukar kepada nombor",
    body: `
      <p class="lede"><b>Pemboleh ubah rawak</b> X ialah fungsi daripada ruang sampel kepada nombor nyata. Ia <b>diskret</b> jika nilai-nilai yang mungkin boleh disenaraikan: <i>x</i><sub>1</sub>, <i>x</i><sub>2</sub>, ….</p>
      <p>Gulung dua dadu dan biar X ialah hasil tambah mereka. Kesudahan (3, 5) memberikan X = 8, begitu juga (2, 6), (4, 4), (5, 3) dan (6, 2).</p>
      <p><b>Fungsi jisim kebarangkalian</b> (PMF) bagi X ialah <i>p</i>(<i>x</i>) = P(X = <i>x</i>). Ia tidak pernah negatif, dan berjumlah 1 atas nilai-nilai yang mungkin. Bagi hasil tambah dua dadu, dengan mengira 36 kesudahan yang sama kemungkinan:</p>
      <div class="eq">${tex(String.raw`P(X = x) = \frac{6 - |x - 7|}{36}, \qquad x = 2, 3, \ldots, 12`)}</div>
      <p><b>Fungsi taburan longgokan</b> (CDF) ialah F(<i>x</i>) = P(X ≤ <i>x</i>). Bagi X diskret ia ialah tangga: rata antara nilai dan melonjak sebanyak <i>p</i>(<i>x</i>) pada setiap satu. Ia naik daripada 0 ke 1 dan tidak pernah menurun. F(4) = (1 + 2 + 3)/36 = ${f(M.P_SUM_LE4, 3)}.</p>
      <p>Titik merah ialah bahagian gulungan yang mendarat pada setiap hasil tambah setakat ini. Apabila gulungan bertambah, ia menetap pada palang: PMF ialah corak jangka panjang bagi nilai pemboleh ubah rawak.</p>
      <p>Dua pemboleh ubah rawak boleh mempunyai taburan yang sama tanpa sama nilai. Jika X ialah dadu pertama dan Y dadu kedua, X dan Y mempunyai PMF yang sama, tetapi X = Y hanya 1/6 daripada masa.</p>`,
    cam: { target: [ST.dice - 0.4, 3.0, 0], az: 0, el: 3, dist: 44 }, lit: 'pmf', look: {}, scene: 'dice',
    fig: "Hasil tambah dua dadu",
  },
  {
    kicker: '3.2', title: "Bernoulli dan binomial", sub: "mengira kejayaan dalam n percubaan",
    body: `
      <p class="lede">Pemboleh ubah rawak <b>Bernoulli</b> ialah 1 (kejayaan) dengan kebarangkalian <i>p</i> dan 0 jika tidak. Tambahkan <i>n</i> percubaan Bernoulli(<i>p</i>) yang bebas dan bilangan kejayaan ialah <b>binomial</b>, X ~ Bin(<i>n</i>, <i>p</i>).</p>
      <p>Mana-mana jujukan tertentu dengan <i>k</i> kejayaan mempunyai kebarangkalian <i>p</i><sup><i>k</i></sup>(1 − <i>p</i>)<sup><i>n</i>−<i>k</i></sup>, dan terdapat C(<i>n</i>, <i>k</i>) jujukan sebegitu:</p>
      <div class="eq">${tex(String.raw`P(X = k) = \binom{n}{k} p^k (1-p)^{n-k}, \qquad k = 0, 1, \ldots, n`)}</div>
      <p>Rajah itu mengekalkan <i>n</i> = ${M.BIN.n} dan menggelongsorkan <i>p</i> daripada ${M.BIN.pLo} ke ${M.BIN.pHi}. Pada <i>p</i> kecil palang bertimbun hampir 0 dan condong ke kanan; pada <i>p</i> = 1/2 ia simetri; pada <i>p</i> besar ia menjadi imej cermin. Baji merah ialah min, <i>np</i> (dibuktikan dalam 3.6).</p>
      <p><b>Contoh: meneka.</b> Satu ujian mempunyai ${G.n} soalan aneka pilihan dengan 4 pilihan setiap satu. Seorang pelajar meneka setiap satu, jadi X ~ Bin(${G.n}, ${G.p}). Skor yang paling berkemungkinan ialah ${G.n * G.p}, dengan P(X = 5) = ${f(M.GUESS_5, 3)}. Untuk lulus diperlukan ${G.pass}:</p>
      <div class="eq">${tex(String.raw`P(X \ge ${G.pass}) = \sum_{k=${G.pass}}^{${G.n}} \binom{${G.n}}{k} (0.25)^k (0.75)^{${G.n}-k} \approx ${f(M.GUESS_PASS, 4)}`)}</div>
      <p>Kira-kira 1 daripada ${Math.round(1 / M.GUESS_PASS)}. Jika X ~ Bin(<i>n</i>, <i>p</i>), maka <i>n</i> − X ~ Bin(<i>n</i>, 1 − <i>p</i>): kira kegagalan sebaliknya. Dan hasil tambah Bin(<i>n</i>, <i>p</i>) dan Bin(<i>m</i>, <i>p</i>) yang bebas ialah Bin(<i>n</i> + <i>m</i>, <i>p</i>).</p>`,
    cam: { target: [ST.binom - 0.1, 2.4, 0], az: 0, el: 3, dist: 33 }, lit: 'binbars', look: {}, scene: 'binom',
    fig: "Dua puluh percubaan, p digelongsorkan",
  },
  {
    kicker: '3.3', title: "Hipergeometrik", sub: "mencabut tanpa pengembalian",
    body: `
      <p class="lede">Sebuah tempayan mengandungi <i>w</i> bola putih (di sini merah) dan <i>b</i> bola hitam. Cabut <i>n</i> tanpa pengembalian, semua subset sama kemungkinan. Bilangan X bola merah yang dicabut ialah <b>hipergeometrik</b>, X ~ HGeom(<i>w</i>, <i>b</i>, <i>n</i>):</p>
      <div class="eq">${tex(String.raw`P(X = k) = \frac{\binom{w}{k}\binom{b}{n-k}}{\binom{w+b}{n}}`)}</div>
      <p>Pilih <i>k</i> daripada yang merah dan <i>n</i> − <i>k</i> daripada yang hitam, daripada semua cara memilih <i>n</i>. Rajah itu mencabut ${U.n} daripada ${U.w} merah dan ${U.b} hitam, berulang kali.</p>
      <p>Cabutan itu tidak bebas: setiap bola merah yang dicabut menjadikan yang seterusnya kurang berkemungkinan merah. Jadi X bukan binomial, walaupun minnya sama, <i>n</i> · <i>w</i>/(<i>w</i> + <i>b</i>) = ${f(M.H_MU, 1)}. Tanpa pengembalian ia kurang tersebar: varians ${f(M.H_VAR, 3)} berbanding ${f(M.B_VAR, 3)} bagi Bin(${U.n}, 0.4).</p>
      ${tbl(["<i>k</i>", ...M.HKS], [['HGeom', ...M.HPMF.map(p => f(p, 3))], ["Selang kelas", ...M.BPMF.map(p => f(p, 3))]])}
      <p>Apabila tempayan besar berbanding sampel, mencabut tanpa pengembalian hampir sama dengan dengan pengembalian, dan hipergeometrik menghampiri binomial. Itulah sebabnya tinjauan pendapat 1000 orang daripada berjuta-juta boleh dianggap binomial.</p>
      <p><b>Daun as.</b> Bilangan daun as dalam tangan poker 5 daun ialah HGeom(4, 48, 5). P(tiada as) = C(48, 5)/C(52, 5) = ${f(M.ACES[0], 4)}, jadi P(sekurang-kurangnya satu) = ${f(1 - M.ACES[0], 4)}. Rumus yang sama mengira ikan bertanda dalam sampel tangkapan semula, dan bahagian rosak dalam kelompok yang diperiksa.</p>`,
    cam: { target: [ST.hyper - 0.6, 3.0, 0], az: 0, el: 3, dist: 38 }, lit: 'hpmf', look: {}, scene: 'hyper',
    fig: "Enam daripada tempayan",
  },
  {
    kicker: '3.4', title: "Geometri dan binomial negatif", sub: "menunggu kejayaan",
    body: `
      <p class="lede">Jalankan percubaan Bernoulli(<i>p</i>) yang bebas. Bilangan <b>kegagalan sebelum kejayaan pertama</b> ialah <b>geometri</b>, X ~ Geom(<i>p</i>): P(X = <i>k</i>) = (1 − <i>p</i>)<sup><i>k</i></sup><i>p</i>, bagi <i>k</i> = 0, 1, 2, ….</p>
      <p>Sesetengah buku mengira percubaan sehingga dan termasuk kejayaan pertama; itu ialah X + 1, dengan min 1/<i>p</i>. Baca takrifan sebelum menggunakan rumus.</p>
      <p>Kegagalan sebelum kejayaan ke-<i>r</i> ialah <b>binomial negatif</b>, X ~ NBin(<i>r</i>, <i>p</i>). Percubaan terakhir mestilah kejayaan ke-<i>r</i>, dan <i>r</i> − 1 kejayaan yang lain boleh berada di mana-mana antara <i>k</i> + <i>r</i> − 1 percubaan pertama:</p>
      <div class="eq">${tex(String.raw`P(X = k) = \binom{k + r - 1}{r - 1} p^r (1-p)^k`)}</div>
      <p>Rajah itu menunjukkan <i>r</i> = ${NB.r}, <i>p</i> = ${NB.p}. Setiap larian menyusun percubaannya sehingga kejayaan ketiga, kemudian menjatuhkan sebiji bola pada nilai X-nya.</p>
      <p>Binomial negatif ialah hasil tambah <i>r</i> geometri yang bebas: kegagalan sebelum kejayaan pertama, kemudian sebelum yang kedua, dan seterusnya. Setiap satu mempunyai min (1 − <i>p</i>)/<i>p</i> = ${f(M.GEO_MU, 1)}, jadi</p>
      <div class="eq">${tex(String.raw`E(X) = \frac{r(1-p)}{p} = \frac{${NB.r}(${f(1 - NB.p, 1)})}{${NB.p}} = ${f(M.NB_MU, 1)}`)}</div>
      <p><b>Tanpa ingatan.</b> P(X ≥ <i>j</i> + <i>k</i> | X ≥ <i>j</i>) = P(X ≥ <i>k</i>) bagi geometri: selepas <i>j</i> kegagalan, masa menunggu yang masih akan datang mempunyai taburan yang sama seperti pada permulaan. Antara taburan diskret pada 0, 1, 2, … hanya geometri yang mempunyai sifat ini.</p>`,
    cam: { target: [ST.nbin - 0.2, 3.0, 0], az: 0, el: 3, dist: 35 }, lit: 'trials', look: {}, scene: 'nbin',
    fig: "Sehingga kejayaan ketiga",
  },
  {
    kicker: '3.5', title: "Taburan Poisson", sub: "peristiwa jarang dalam banyak peluang",
    body: `
      <p class="lede">X ~ Pois(λ) jika</p>
      <div class="eq">${tex(String.raw`P(X = k) = \frac{e^{-\lambda} \lambda^k}{k!}, \qquad k = 0, 1, 2, \ldots`)}</div>
      <p>Ini berjumlah 1 kerana Σ λ<sup><i>k</i></sup>/<i>k</i>! = <i>e</i><sup>λ</sup>. Min dan varians bagi Poisson kedua-duanya ialah λ.</p>
      <p><b>Paradigma Poisson.</b> Apabila terdapat banyak peluang bagi sesuatu peristiwa, setiap satu tidak mungkin dan kira-kira bebas daripada yang lain, bilangan yang berlaku adalah lebih kurang Poisson dengan λ bilangan jangkaan. E-mel dalam sejam, salah taip pada satu halaman, kematian akibat tendangan kuda.</p>
      <p>Dalam rajah, λ = ${M.TOTAL}/${M.CY} = ${f(M.LAMBDA)} kematian setiap kor-tahun, dan bilangan jangkaan bagi <i>k</i> kematian ialah ${M.CY} × <i>e</i><sup>−0.61</sup>(0.61)<sup><i>k</i></sup>/<i>k</i>!.</p>
      ${tbl(['deaths', ...K.deaths], [['corps-years', ...K.years], ["Poisson", ...M.EXPECT.map(e => f(e, 1))]])}
      <p>Semakan bahawa ia Poisson: varians data ialah ${f(M.K_VAR, 3)}, hampir dengan minnya ${f(M.LAMBDA)}.</p>
      <p><b>Menganggar binomial.</b> Jika <i>n</i> besar dan <i>p</i> kecil, Bin(<i>n</i>, <i>p</i>) ≈ Pois(<i>np</i>). Dengan <i>n</i> = ${M.APPROX.n}, <i>p</i> = ${M.APPROX.p}: P(X = ${M.APPROX.k}) ialah ${f(M.APPROX_BIN, 4)} secara tepat dan ${f(M.APPROX_POIS, 4)} melalui Poisson.</p>
      <p><b>Hari lahir sekali lagi.</b> 23 orang mempunyai C(23, 2) = 253 pasangan, masing-masing sepadan dengan kebarangkalian 1/365, jadi bilangan pasangan sepadan yang dijangka ialah 253/365 = ${f(M.BDAY_L, 3)}. Pasangan itu tidak benar-benar bebas, tetapi Poisson menyatakan P(tiada padanan) ≈ <i>e</i><sup>−${f(M.BDAY_L, 3)}</sup>, memberikan P(padanan) ≈ ${f(M.BDAY_APPROX, 3)}. Jawapan tepat daripada 1.4 ialah ${f(M.BDAY_EXACT, 3)}.</p>`,
    cam: { target: [ST.poisson + 0.2, 3.0, 0], az: 0, el: 3, dist: 45 }, lit: 'data', look: {}, scene: 'poisson',
    fig: "Hukum nombor kecil",
  },
  {
    kicker: '3.6', title: "Jangkaan dan kelinearan", sub: "purata, dan sebab hasil tambah mudah",
    body: `
      <p class="lede"><b>Nilai jangkaan</b> bagi X diskret ialah purata nilainya, setiap satu dibebankan dengan kebarangkaliannya:</p>
      <div class="eq">${tex(String.raw`E(X) = \sum_x x\, P(X = x)`)}</div>
      <p>Ia ialah titik imbang PMF, dan purata jangka panjang bagi banyak salinan X yang bebas.</p>
      <p><b>Kelinearan.</b> Bagi sebarang pemboleh ubah rawak X dan Y dan pemalar <i>c</i>,</p>
      <div class="eq">${tex(String.raw`E(X + Y) = E(X) + E(Y), \qquad E(cX) = c\,E(X)`)}</div>
      <p>Ini benar walaupun X dan Y bersandar, dan ia ialah fakta paling berguna tentang jangkaan.</p>
      <p><b>Penunjuk.</b> Penunjuk I<sub>A</sub> ialah 1 jika A berlaku dan 0 jika tidak, jadi E(I<sub>A</sub>) = P(A). Untuk mencari min suatu bilangan, tulis ia sebagai hasil tambah penunjuk dan tambahkan kebarangkalian mereka. Binomial ialah hasil tambah <i>n</i> penunjuk Bernoulli(<i>p</i>), jadi E(X) = <i>np</i>. Hipergeometrik ialah hasil tambah <i>n</i> penunjuk, satu bagi setiap cabutan, masing-masing merah dengan kebarangkalian <i>w</i>/(<i>w</i> + <i>b</i>); jadi minnya sama.</p>
      <p><b>Masalah penyimpanan topi.</b> ${M.HATS.n} orang menyimpan topi mereka, yang dipulangkan dalam susunan rawak. Biar I<sub><i>j</i></sub> menunjukkan bahawa orang <i>j</i> mendapat topinya sendiri; P(I<sub><i>j</i></sub> = 1) = 1/${M.HATS.n}. Bilangan padanan ialah hasil tambah ${M.HATS.n} penunjuk, jadi</p>
      <div class="eq">${tex(String.raw`E(\text{matches}) = ${M.HATS.n} \cdot \tfrac{1}{${M.HATS.n}} = 1`)}</div>
      <p>bagi sebarang bilangan orang. Penunjuk itu bersandar (jika 9 orang sepadan, orang ke-10 mesti sepadan juga), tetapi kelinearan tidak peduli. Purata dalam rajah sepanjang ${M.HATS.rounds} pusingan ialah ${f(M.meanSoFar(M.HATS.rounds - 1), 3)}.</p>
      <p>Bilangan jangkaan hari lahir yang berbeza dalam kalangan 23 orang, dengan satu penunjuk bagi setiap hari dalam setahun: 365(1 − (364/365)<sup>23</sup>) = ${f(M.DISTINCT, 2)}.</p>`,
    cam: { target: [ST.hats + 0.4, 2.6, 0], az: 0, el: 3, dist: 43 }, lit: 'hatsg', look: {}, scene: 'hats',
    fig: "Topi, dipulangkan",
  },
  {
    kicker: '3.7', title: "Varians dan LOTUS", sub: "sejauh mana daripada min, secara purata",
    body: `
      <p class="lede"><b>Varians</b> X ialah jarak kuasa dua jangkaan daripada minnya, μ = E(X). Punca kuasa duanya ialah <b>sisihan piawai</b>, dalam unit X.</p>
      <div class="eq">${tex(String.raw`\operatorname{Var}(X) = E\big((X - \mu)^2\big) = E(X^2) - \mu^2`)}</div>
      <p><b>LOTUS</b> (hukum ahli statistik tidak sedar) mencari E(<i>g</i>(X)) tanpa mencari taburan <i>g</i>(X): bebankan setiap <i>g</i>(<i>x</i>) dengan P(X = <i>x</i>).</p>
      <div class="eq">${tex(String.raw`E\big(g(X)\big) = \sum_x g(x)\, P(X = x)`)}</div>
      <p><b>Satu dadu.</b> μ = 3.5 dan, menurut LOTUS, E(X<sup>2</sup>) = (1 + 4 + 9 + 16 + 25 + 36)/6 = 91/6. Jadi Var(X) = 91/6 − 3.5<sup>2</sup> = 35/12 ≈ ${f(M.D_VAR, 3)} dan σ ≈ ${f(M.D_SD, 3)}. Dalam rajah setiap muka membawa satu segi empat sama berluas (<i>x</i> − 3.5)<sup>2</sup>; varians ialah purata luasnya.</p>
      <p><b>Peraturan.</b> Var(<i>a</i>X + <i>b</i>) = <i>a</i><sup>2</sup> Var(X): anjakan tidak mengubah apa-apa, penskalaan dengan <i>a</i> menskalakan jarak dengan |<i>a</i>|. Tidak seperti jangkaan, varians hanya bertambah bagi pemboleh ubah yang <b>bebas</b>: Var(X + Y) = Var(X) + Var(Y). Hasil tambah dua dadu mempunyai varians 2 × 35/12 = 35/6 ≈ ${f(M.SUM_VAR, 3)}.</p>
      ${tbl(['distribution', 'mean', 'variance'], [['Bern(<i>p</i>)', "<i>p</i>", "<i>p</i>(1 − <i>p</i>)"], ['Bin(<i>n</i>, <i>p</i>)', "<i>np</i>", "<i>np</i>(1 − <i>p</i>)"], ['Geom(<i>p</i>)', "(1 − <i>p</i>)/<i>p</i>", "(1 − <i>p</i>)/<i>p</i><sup>2</sup>"], ['NBin(<i>r</i>, <i>p</i>)', "<i>r</i>(1 − <i>p</i>)/<i>p</i>", "<i>r</i>(1 − <i>p</i>)/<i>p</i><sup>2</sup>"], ['Pois(λ)', 'λ', 'λ']])}
      <p>Varians binomial ialah hasil tambah <i>n</i> varians Bernoulli yang bebas. Varians geometri datang daripada LOTUS dan siri geometri yang dibezakan.</p>`,
    cam: { target: [ST.spread - 0.6, 2.8, 0], az: 0, el: 3, dist: 40 }, lit: 'squares', look: {}, scene: 'spread',
    fig: "Jarak kuasa dua",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
export const PLATES = {
  // dice
  pmf: { text: "PMF hasil tambah dua dadu: bilangan daripada 36 kesudahan bagi setiap hasil tambah, per 36.", facts: () => [['P(X = 7)', f(M.P_SUM_7, 4)], ['P(X = 2)', f(1 / 36, 4)]] },
  rolls: { text: "Bahagian gulungan bagi setiap hasil tambah, setakat ini.", facts: s => { const n = M.rollN(M.clk(s, 'dice')), fr = M.freqAt(n); return [['rolls', `${n}`], ["bahagian 7", f(fr[5], 3)], ['P(X = 7)', f(M.P_SUM_7, 3)]]; } },
  cdf: { text: "CDF, F(x) = P(X ≤ x): tangga yang naik daripada 0 ke 1.", facts: () => [4, 7, 10].map(x => [`F(${x})`, f(M.CSUM[x - 2], 4)]) },
  // binom
  binbars: { text: "PMF binomial bagi n = 20 pada p semasa.", facts: s => { const p = M.binP(M.clk(s, 'binom')); return [['p', f(p, 3)], ['P(X = 10)', f(M.binomPdf(10, 20, p), 4)], ["min np", f(20 * p, 2)]]; } },
  binmean: { text: "Min Bin(n, p) ialah np.", facts: s => { const p = M.binP(M.clk(s, 'binom')); return [['np', f(20 * p, 2)], ["varians np(1 − p)", f(20 * p * (1 - p), 3)]]; } },
  slider: { text: "p, kebarangkalian kejayaan pada setiap percubaan.", facts: s => [['p', f(M.binP(M.clk(s, 'binom')), 3)]] },
  // hyper
  urn: { text: `${U.w} bola merah dan ${U.b} bola hitam. Setiap cabutan mengeluarkan satu, jadi cabutan kemudian bergantung pada yang terdahulu.`, facts: s => { const c = M.clk(s, 'hyper'), o = M.ORDERS[M.drawIdx(c)], st = Math.min(M.drawStep(c), U.n); return [['drawn', `${st} of ${U.n}`], ["merah setakat ini", `${M.redOf(o.slice(0, st))}`]]; } },
  hpmf: { text: "PMF hipergeometrik: k merah antara 6 yang dicabut tanpa pengembalian.", facts: () => M.HPMF.slice(0, 5).map((p, k) => [`P(X = ${k})`, f(p, 4)]) },
  bpmf: { text: "Binomial dengan min yang sama: cabutan yang sama dengan pengembalian. Ia lebih tersebar.", facts: () => [['mean', f(M.H_MU, 2)], ["varians, binomial", f(M.B_VAR, 3)], ["varians, hipergeometrik", f(M.H_VAR, 3)]] },
  // nbin
  nbars: { text: "PMF binomial negatif: kegagalan sebelum kejayaan ke-3 pada p = 0.4.", facts: () => M.NPMF.slice(0, 5).map((p, k) => [`P(X = ${k})`, f(p, 4)]) },
  nmean: { text: "Min, r(1 − p)/p: tiga masa menunggu geometri masing-masing (1 − p)/p.", facts: () => [['E(X)', f(M.NB_MU, 2)], ['Var(X)', f(M.NB_VAR, 2)]] },
  trials: { text: "Satu larian percubaan sehingga kejayaan ketiga.", facts: s => { const g = M.nbAt(M.clk(s, 'nbin')), t = M.RUNS[g.i]; return [['run', `${g.i + 1}`], ["percubaan setakat ini", `${g.open}`], ['X', g.done ? `${t.length - NB.r}` : '…']]; } },
  // poisson
  data: { text: "Data Bortkiewicz: kor-tahun dengan 0, 1, 2, 3 dan 4 kematian, didedahkan satu demi satu.", facts: s => { const c = M.countsAt(M.kickN(M.clk(s, 'poisson'))); return K.deaths.map(k => [`${k} deaths`, `${c[k]}`]); } },
  expected: { text: "Apa yang dijangka oleh model Poisson dengan λ = 0.61 dalam 200 kor-tahun.", facts: () => K.deaths.map(k => [`${k} deaths`, f(M.EXPECT[k], 1)]) },
  grid: { text: "200 kor-tahun, satu jubin setiap satu.", facts: s => { const n = M.kickN(M.clk(s, 'poisson')); return [['shown', `${n}`], ['deaths', `${M.YEARS.slice(0, n).reduce((a, b) => a + b, 0)}`]]; } },
  // hats
  people: { text: "Sepuluh orang, masing-masing menunggu topinya sendiri.", facts: () => [['people', `${M.HATS.n}`], ['P(person j matches)', '1/10']] },
  hatsg: { text: "Topi dipulangkan dalam susunan rawak. Merah: kembali kepada pemiliknya.", facts: s => { const k = M.roundIdx(M.clk(s, 'hats')); return [['round', `${k + 1}`], ['matches', `${M.matches(M.SHUF[k])}`]]; } },
  average: { text: "Purata bilangan padanan sepanjang pusingan setakat ini. Jangkaannya ialah 1.", facts: s => { const k = M.roundIdx(M.clk(s, 'hats')); return [['rounds', `${k + 1}`], ['average', f(M.meanSoFar(k), 3)]]; } },
  // spread
  die: { text: "Satu dadu adil: setiap muka mempunyai kebarangkalian 1/6.", facts: () => [['E(X)', '3.5'], ['E(X²)', '91/6']] },
  dmean: { text: "Min, 3.5: bukan nilai yang boleh ditunjukkan oleh dadu.", facts: () => [['μ', '3.5']] },
  dsd: { text: "Satu sisihan piawai di kedua-dua belah min.", facts: () => [['σ', f(M.D_SD, 4)], ['σ²', f(M.D_VAR, 4)]] },
  squares: { text: "Satu segi empat sama bersisi |x − 3.5| bagi setiap muka. Dibebankan 1/6 setiap satu, purata luasnya ialah varians.", facts: s => { const k = M.faceAt(M.clk(s, 'spread')), x = M.DIE[k]; return [['face', `${x}`], ["(x − μ)²", f((x - 3.5) ** 2, 2)], ['Var(X)', f(M.D_VAR, 4)]]; } },
};
