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
    kicker: "Bab 3", title: "Variabel acak diskret", sub: "cacahan, dan apa yang bisa diharapkan darinya",
    body: `
      <p class="lede">Pada 1898 ahli statistik Ladislaus von Bortkiewicz menerbitkan tabel prajurit kavaleri Prusia yang tewas karena tendangan kuda mereka. Tabel itu menjadi contoh paling terkenal dari hukum kejadian langka.</p>
      <p>Selama 20 tahun di 10 korps tentara, ada ${M.CY} korps-tahun. Pada ${K.years[0]} di antaranya tidak ada yang tewas; pada ${K.years[1]}, satu prajurit; pada ${K.years[2]}, dua; pada ${K.years[3]}, tiga; pada ${K.years[4]}, empat. Itu berarti ${M.TOTAL} kematian, ${f(M.LAMBDA)} per korps-tahun.</p>
      <p>Tanda merah pada gambar adalah prediksi <b>distribusi Poisson</b> dengan rataan ${f(M.LAMBDA)}. Tanda itu dihitung dari satu bilangan, rata-ratanya, dan hampir persis cocok dengan batang biru: ${M.EXPECT.map(e => f(e, 1)).join(', ')} dibandingkan ${K.years.join(', ')}.</p>
      <p><b>Peubah acak</b> mengubah setiap hasil percobaan menjadi bilangan, seperti cacah kematian dalam satu korps-tahun. Bab ini menjelaskan peubah acak diskret melalui PMF dan CDF-nya, mengenal distribusi bernama yang terus muncul (Bernoulli, binomial, hipergeometrik, geometrik, binomial negatif, Poisson), dan membangun dua bilangan yang meringkasnya: <b>nilai harapan</b> dan <b>ragam</b>.</p>`,
    cam: { target: [ST.poisson + 0.2, 3.0, 0], az: -6, el: 5, dist: 46 }, lit: 'expected', look: {}, scene: 'poisson',
    fig: "Tewas karena tendangan kuda",
  },
  {
    kicker: '3.1', title: "Peubah acak, PMF, dan CDF", sub: "hasil yang diubah menjadi bilangan",
    body: `
      <p class="lede"><b>Peubah acak</b> X adalah fungsi dari ruang sampel ke bilangan real. Ia <b>diskret</b> jika nilai-nilai yang mungkin dapat didaftar: <i>x</i><sub>1</sub>, <i>x</i><sub>2</sub>, ….</p>
      <p>Lempar dua dadu dan misalkan X adalah jumlah keduanya. Hasil (3, 5) memberi X = 8, begitu pula (2, 6), (4, 4), (5, 3), dan (6, 2).</p>
      <p><b>Fungsi massa peluang</b> (PMF) X adalah <i>p</i>(<i>x</i>) = P(X = <i>x</i>). Nilainya tidak pernah negatif, dan berjumlah 1 atas nilai-nilai yang mungkin. Untuk jumlah dua dadu, dengan mencacah 36 hasil yang sama mungkin:</p>
      <div class="eq">${tex(String.raw`P(X = x) = \frac{6 - |x - 7|}{36}, \qquad x = 2, 3, \ldots, 12`)}</div>
      <p><b>Fungsi distribusi kumulatif</b> (CDF) adalah F(<i>x</i>) = P(X ≤ <i>x</i>). Untuk X diskret, ia berbentuk tangga: datar di antara nilai-nilai dan melompat sebesar <i>p</i>(<i>x</i>) pada tiap nilai. Ia naik dari 0 ke 1 dan tidak pernah turun. F(4) = (1 + 2 + 3)/36 = ${f(M.P_SUM_LE4, 3)}.</p>
      <p>Titik merah adalah porsi lemparan yang jatuh pada tiap jumlah sejauh ini. Seiring lemparan bertambah, titik-titik itu menetap pada batang: PMF adalah pola jangka panjang dari nilai-nilai peubah acak.</p>
      <p>Dua peubah acak dapat memiliki distribusi yang sama tanpa sama besar. Jika X adalah dadu pertama dan Y dadu kedua, X dan Y memiliki PMF yang sama, tetapi X = Y hanya 1/6 dari waktu.</p>`,
    cam: { target: [ST.dice - 0.4, 3.0, 0], az: 0, el: 3, dist: 44 }, lit: 'pmf', look: {}, scene: 'dice',
    fig: "Jumlah dua dadu",
  },
  {
    kicker: '3.2', title: "Bernoulli dan binomial", sub: "menghitung keberhasilan dalam n percobaan",
    body: `
      <p class="lede">Peubah acak <b>Bernoulli</b> bernilai 1 (keberhasilan) dengan peluang <i>p</i> dan 0 selainnya. Jumlahkan <i>n</i> percobaan Bernoulli(<i>p</i>) yang saling bebas dan cacah keberhasilan adalah <b>binomial</b>, X ~ Bin(<i>n</i>, <i>p</i>).</p>
      <p>Setiap barisan tertentu dengan <i>k</i> keberhasilan memiliki peluang <i>p</i><sup><i>k</i></sup>(1 − <i>p</i>)<sup><i>n</i>−<i>k</i></sup>, dan ada C(<i>n</i>, <i>k</i>) barisan seperti itu:</p>
      <div class="eq">${tex(String.raw`P(X = k) = \binom{n}{k} p^k (1-p)^{n-k}, \qquad k = 0, 1, \ldots, n`)}</div>
      <p>Gambar ini menahan <i>n</i> = ${M.BIN.n} dan menggeser <i>p</i> dari ${M.BIN.pLo} ke ${M.BIN.pHi}. Pada <i>p</i> kecil, batang menumpuk dekat 0 dan condong ke kanan; pada <i>p</i> = 1/2 batang simetris; pada <i>p</i> besar batang menjadi cerminannya. Baji merah adalah rataan, <i>np</i> (dibuktikan di 3.6).</p>
      <p><b>Contoh: menebak.</b> Sebuah tes memiliki ${G.n} soal pilihan ganda dengan 4 pilihan masing-masing. Seorang siswa menebak semuanya, sehingga X ~ Bin(${G.n}, ${G.p}). Skor yang paling mungkin adalah ${G.n * G.p}, dengan P(X = 5) = ${f(M.GUESS_5, 3)}. Lulus memerlukan ${G.pass}:</p>
      <div class="eq">${tex(String.raw`P(X \ge ${G.pass}) = \sum_{k=${G.pass}}^{${G.n}} \binom{${G.n}}{k} (0.25)^k (0.75)^{${G.n}-k} \approx ${f(M.GUESS_PASS, 4)}`)}</div>
      <p>Sekitar 1 dari ${Math.round(1 / M.GUESS_PASS)}. Jika X ~ Bin(<i>n</i>, <i>p</i>), maka <i>n</i> − X ~ Bin(<i>n</i>, 1 − <i>p</i>): cacahlah kegagalannya. Dan jumlah Bin(<i>n</i>, <i>p</i>) dan Bin(<i>m</i>, <i>p</i>) yang saling bebas adalah Bin(<i>n</i> + <i>m</i>, <i>p</i>).</p>`,
    cam: { target: [ST.binom - 0.1, 2.4, 0], az: 0, el: 3, dist: 33 }, lit: 'binbars', look: {}, scene: 'binom',
    fig: "Dua puluh percobaan, p bergeser",
  },
  {
    kicker: '3.3', title: "Distribusi hipergeometrik", sub: "pengambilan tanpa pengembalian",
    body: `
      <p class="lede">Sebuah guci berisi <i>w</i> bola putih (di sini merah) dan <i>b</i> bola hitam. Ambil <i>n</i> tanpa pengembalian, semua himpunan bagian sama mungkin. Banyaknya bola merah X yang terambil adalah <b>hipergeometrik</b>, X ~ HGeom(<i>w</i>, <i>b</i>, <i>n</i>):</p>
      <div class="eq">${tex(String.raw`P(X = k) = \frac{\binom{w}{k}\binom{b}{n-k}}{\binom{w+b}{n}}`)}</div>
      <p>Pilih <i>k</i> dari bola merah dan <i>n</i> − <i>k</i> dari bola hitam, dari semua cara memilih <i>n</i>. Gambar ini mengambil ${U.n} dari ${U.w} bola merah dan ${U.b} bola hitam, berulang kali.</p>
      <p>Pengambilan tidak saling bebas: setiap bola merah yang terambil membuat bola berikutnya kurang mungkin merah. Jadi X bukan binomial, meskipun rataannya sama, <i>n</i> · <i>w</i>/(<i>w</i> + <i>b</i>) = ${f(M.H_MU, 1)}. Tanpa pengembalian, sebarannya lebih kecil: ragam ${f(M.H_VAR, 3)} dibandingkan ${f(M.B_VAR, 3)} untuk Bin(${U.n}, 0.4).</p>
      ${tbl(["<i>k</i>", ...M.HKS], [['HGeom', ...M.HPMF.map(p => f(p, 3))], ["Kelas", ...M.BPMF.map(p => f(p, 3))]])}
      <p>Ketika guci besar dibandingkan dengan sampel, pengambilan tanpa pengembalian hampir sama dengan dengan pengembalian, dan hipergeometrik mendekati binomial. Itulah sebabnya jajak pendapat 1000 orang dari jutaan orang dapat diperlakukan sebagai binomial.</p>
      <p><b>Kartu as.</b> Banyaknya kartu as dalam tangan poker 5 kartu adalah HGeom(4, 48, 5). P(tidak ada as) = C(48, 5)/C(52, 5) = ${f(M.ACES[0], 4)}, sehingga P(setidaknya satu) = ${f(1 - M.ACES[0], 4)}. Rumus yang sama mencacah ikan bertanda dalam sampel tangkap ulang, dan komponen cacat dalam satu batch yang diperiksa.</p>`,
    cam: { target: [ST.hyper - 0.6, 3.0, 0], az: 0, el: 3, dist: 38 }, lit: 'hpmf', look: {}, scene: 'hyper',
    fig: "Enam dari guci",
  },
  {
    kicker: '3.4', title: "Geometrik dan binomial negatif", sub: "menunggu keberhasilan",
    body: `
      <p class="lede">Jalankan percobaan Bernoulli(<i>p</i>) yang saling bebas. Banyaknya <b>kegagalan sebelum keberhasilan pertama</b> adalah <b>geometrik</b>, X ~ Geom(<i>p</i>): P(X = <i>k</i>) = (1 − <i>p</i>)<sup><i>k</i></sup><i>p</i>, untuk <i>k</i> = 0, 1, 2, ….</p>
      <p>Beberapa buku justru mencacah percobaan sampai dan termasuk keberhasilan pertama; itu adalah X + 1, dengan rataan 1/<i>p</i>. Bacalah definisinya sebelum memakai rumus.</p>
      <p>Kegagalan sebelum keberhasilan ke-<i>r</i> adalah <b>binomial negatif</b>, X ~ NBin(<i>r</i>, <i>p</i>). Percobaan terakhir harus keberhasilan ke-<i>r</i>, dan <i>r</i> − 1 keberhasilan lainnya dapat berada di mana saja di antara <i>k</i> + <i>r</i> − 1 percobaan pertama:</p>
      <div class="eq">${tex(String.raw`P(X = k) = \binom{k + r - 1}{r - 1} p^r (1-p)^k`)}</div>
      <p>Gambar ini menunjukkan <i>r</i> = ${NB.r}, <i>p</i> = ${NB.p}. Setiap rangkaian menggelar percobaannya sampai keberhasilan ketiga, lalu menjatuhkan bola pada nilai X-nya.</p>
      <p>Binomial negatif adalah jumlah <i>r</i> geometrik yang saling bebas: kegagalan sebelum keberhasilan pertama, lalu sebelum yang kedua, dan seterusnya. Masing-masing memiliki rataan (1 − <i>p</i>)/<i>p</i> = ${f(M.GEO_MU, 1)}, sehingga</p>
      <div class="eq">${tex(String.raw`E(X) = \frac{r(1-p)}{p} = \frac{${NB.r}(${f(1 - NB.p, 1)})}{${NB.p}} = ${f(M.NB_MU, 1)}`)}</div>
      <p><b>Sifat tanpa ingatan.</b> P(X ≥ <i>j</i> + <i>k</i> | X ≥ <i>j</i>) = P(X ≥ <i>k</i>) untuk geometrik: setelah <i>j</i> kegagalan, penantian yang masih akan datang memiliki distribusi yang sama seperti di awal. Di antara distribusi diskret pada 0, 1, 2, … hanya geometrik yang memiliki sifat ini.</p>`,
    cam: { target: [ST.nbin - 0.2, 3.0, 0], az: 0, el: 3, dist: 35 }, lit: 'trials', look: {}, scene: 'nbin',
    fig: "Sampai keberhasilan ketiga",
  },
  {
    kicker: '3.5', title: "Distribusi Poisson", sub: "kejadian langka dalam banyak kesempatan",
    body: `
      <p class="lede">X ~ Pois(λ) jika</p>
      <div class="eq">${tex(String.raw`P(X = k) = \frac{e^{-\lambda} \lambda^k}{k!}, \qquad k = 0, 1, 2, \ldots`)}</div>
      <p>Jumlahnya 1 karena Σ λ<sup><i>k</i></sup>/<i>k</i>! = <i>e</i><sup>λ</sup>. Rataan dan ragam Poisson sama-sama λ.</p>
      <p><b>Paradigma Poisson.</b> Ketika ada banyak kesempatan bagi suatu kejadian, masing-masing kecil kemungkinannya dan kira-kira saling bebas, banyaknya yang terjadi mendekati Poisson dengan λ adalah banyak yang diharapkan. Surel dalam satu jam, salah ketik pada satu halaman, kematian akibat tendangan kuda.</p>
      <p>Pada gambar, λ = ${M.TOTAL}/${M.CY} = ${f(M.LAMBDA)} kematian per korps-tahun, dan cacahan yang diharapkan untuk <i>k</i> kematian adalah ${M.CY} × <i>e</i><sup>−0.61</sup>(0.61)<sup><i>k</i></sup>/<i>k</i>!.</p>
      ${tbl(['deaths', ...K.deaths], [['corps-years', ...K.years], ["Poisson", ...M.EXPECT.map(e => f(e, 1))]])}
      <p>Pemeriksaan bahwa ini Poisson: ragam data adalah ${f(M.K_VAR, 3)}, dekat dengan rataannya ${f(M.LAMBDA)}.</p>
      <p><b>Mendekati binomial.</b> Jika <i>n</i> besar dan <i>p</i> kecil, Bin(<i>n</i>, <i>p</i>) ≈ Pois(<i>np</i>). Dengan <i>n</i> = ${M.APPROX.n}, <i>p</i> = ${M.APPROX.p}: P(X = ${M.APPROX.k}) adalah ${f(M.APPROX_BIN, 4)} secara eksak dan ${f(M.APPROX_POIS, 4)} dengan Poisson.</p>
      <p><b>Ulang tahun lagi.</b> 23 orang memiliki C(23, 2) = 253 pasangan, masing-masing cocok dengan peluang 1/365, sehingga banyaknya pasangan cocok yang diharapkan adalah 253/365 = ${f(M.BDAY_L, 3)}. Pasangan-pasangan itu tidak persis saling bebas, tetapi Poisson mengatakan P(tidak ada yang cocok) ≈ <i>e</i><sup>−${f(M.BDAY_L, 3)}</sup>, sehingga P(cocok) ≈ ${f(M.BDAY_APPROX, 3)}. Jawaban eksak dari 1.4 adalah ${f(M.BDAY_EXACT, 3)}.</p>`,
    cam: { target: [ST.poisson + 0.2, 3.0, 0], az: 0, el: 3, dist: 45 }, lit: 'data', look: {}, scene: 'poisson',
    fig: "Hukum bilangan kecil",
  },
  {
    kicker: '3.6', title: "Nilai harapan dan kelinearan", sub: "rata-rata, dan mengapa jumlah itu mudah",
    body: `
      <p class="lede"><b>Nilai harapan</b> peubah diskret X adalah rata-rata nilai-nilainya, masing-masing diboboti peluangnya:</p>
      <div class="eq">${tex(String.raw`E(X) = \sum_x x\, P(X = x)`)}</div>
      <p>Ia adalah titik keseimbangan PMF, dan rata-rata jangka panjang dari banyak salinan X yang saling bebas.</p>
      <p><b>Kelinearan.</b> Untuk peubah acak X dan Y mana pun dan konstanta <i>c</i>,</p>
      <div class="eq">${tex(String.raw`E(X + Y) = E(X) + E(Y), \qquad E(cX) = c\,E(X)`)}</div>
      <p>Ini berlaku bahkan ketika X dan Y bergantung, dan ini adalah fakta paling berguna tentang nilai harapan.</p>
      <p><b>Indikator.</b> Indikator I<sub>A</sub> bernilai 1 jika A terjadi dan 0 jika tidak, sehingga E(I<sub>A</sub>) = P(A). Untuk mencari rataan suatu cacahan, tuliskan sebagai jumlah indikator dan jumlahkan peluangnya. Binomial adalah jumlah <i>n</i> indikator Bernoulli(<i>p</i>), sehingga E(X) = <i>np</i>. Hipergeometrik adalah jumlah <i>n</i> indikator, satu per pengambilan, masing-masing merah dengan peluang <i>w</i>/(<i>w</i> + <i>b</i>); jadi rataannya sama.</p>
      <p><b>Masalah penitipan topi.</b> ${M.HATS.n} orang menitipkan topi mereka, yang dikembalikan dalam urutan acak. Misalkan I<sub><i>j</i></sub> menandakan bahwa orang <i>j</i> mendapat topinya sendiri; P(I<sub><i>j</i></sub> = 1) = 1/${M.HATS.n}. Banyaknya kecocokan adalah jumlah dari ${M.HATS.n} indikator, sehingga</p>
      <div class="eq">${tex(String.raw`E(\text{matches}) = ${M.HATS.n} \cdot \tfrac{1}{${M.HATS.n}} = 1`)}</div>
      <p>untuk berapa pun banyak orang. Indikator-indikator itu bergantung (jika 9 orang cocok, orang ke-10 pasti cocok juga), tetapi kelinearan tidak peduli. Rata-rata pada gambar selama ${M.HATS.rounds} ronde adalah ${f(M.meanSoFar(M.HATS.rounds - 1), 3)}.</p>
      <p>Banyaknya hari ulang tahun yang berbeda yang diharapkan di antara 23 orang, dengan indikator untuk setiap hari dalam setahun: 365(1 − (364/365)<sup>23</sup>) = ${f(M.DISTINCT, 2)}.</p>`,
    cam: { target: [ST.hats + 0.4, 2.6, 0], az: 0, el: 3, dist: 43 }, lit: 'hatsg', look: {}, scene: 'hats',
    fig: "Topi, dikembalikan",
  },
  {
    kicker: '3.7', title: "Ragam dan LOTUS", sub: "seberapa jauh dari rataan, rata-rata",
    body: `
      <p class="lede"><b>Ragam</b> X adalah jarak kuadrat yang diharapkan dari rataannya, μ = E(X). Akar kuadratnya adalah <b>simpangan baku</b>, dalam satuan X.</p>
      <div class="eq">${tex(String.raw`\operatorname{Var}(X) = E\big((X - \mu)^2\big) = E(X^2) - \mu^2`)}</div>
      <p><b>LOTUS</b> (hukum statistikawan tak sadar) mencari E(<i>g</i>(X)) tanpa mencari distribusi <i>g</i>(X): bobotkan setiap <i>g</i>(<i>x</i>) dengan P(X = <i>x</i>).</p>
      <div class="eq">${tex(String.raw`E\big(g(X)\big) = \sum_x g(x)\, P(X = x)`)}</div>
      <p><b>Satu dadu.</b> μ = 3.5 dan, dengan LOTUS, E(X<sup>2</sup>) = (1 + 4 + 9 + 16 + 25 + 36)/6 = 91/6. Jadi Var(X) = 91/6 − 3.5<sup>2</sup> = 35/12 ≈ ${f(M.D_VAR, 3)} dan σ ≈ ${f(M.D_SD, 3)}. Pada gambar, setiap sisi membawa persegi dengan luas (<i>x</i> − 3.5)<sup>2</sup>; ragam adalah luas rata-ratanya.</p>
      <p><b>Aturan.</b> Var(<i>a</i>X + <i>b</i>) = <i>a</i><sup>2</sup> Var(X): pergeseran tidak mengubah apa pun, penskalaan dengan <i>a</i> menskalakan jarak dengan |<i>a</i>|. Tidak seperti nilai harapan, ragam hanya dijumlahkan untuk peubah yang <b>saling bebas</b>: Var(X + Y) = Var(X) + Var(Y). Jumlah dua dadu memiliki ragam 2 × 35/12 = 35/6 ≈ ${f(M.SUM_VAR, 3)}.</p>
      ${tbl(['distribution', 'mean', 'variance'], [['Bern(<i>p</i>)', "<i>p</i>", "<i>p</i>(1 − <i>p</i>)"], ['Bin(<i>n</i>, <i>p</i>)', "<i>np</i>", "<i>np</i>(1 − <i>p</i>)"], ['Geom(<i>p</i>)', "(1 − <i>p</i>)/<i>p</i>", "(1 − <i>p</i>)/<i>p</i><sup>2</sup>"], ['NBin(<i>r</i>, <i>p</i>)', "<i>r</i>(1 − <i>p</i>)/<i>p</i>", "<i>r</i>(1 − <i>p</i>)/<i>p</i><sup>2</sup>"], ['Pois(λ)', 'λ', 'λ']])}
      <p>Ragam binomial adalah jumlah <i>n</i> ragam Bernoulli yang saling bebas. Ragam geometrik berasal dari LOTUS dan deret geometri yang diturunkan.</p>`,
    cam: { target: [ST.spread - 0.6, 2.8, 0], az: 0, el: 3, dist: 40 }, lit: 'squares', look: {}, scene: 'spread',
    fig: "Jarak kuadrat",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
export const PLATES = {
  // dice
  pmf: { text: "PMF jumlah dua dadu: banyaknya dari 36 hasil dengan tiap jumlah, dibagi 36.", facts: () => [['P(X = 7)', f(M.P_SUM_7, 4)], ['P(X = 2)', f(1 / 36, 4)]] },
  rolls: { text: "Porsi lemparan dengan tiap jumlah, sejauh ini.", facts: s => { const n = M.rollN(M.clk(s, 'dice')), fr = M.freqAt(n); return [['rolls', `${n}`], ["porsi angka 7", f(fr[5], 3)], ['P(X = 7)', f(M.P_SUM_7, 3)]]; } },
  cdf: { text: "CDF, F(x) = P(X ≤ x): tangga yang naik dari 0 ke 1.", facts: () => [4, 7, 10].map(x => [`F(${x})`, f(M.CSUM[x - 2], 4)]) },
  // binom
  binbars: { text: "PMF binomial untuk n = 20 pada p saat ini.", facts: s => { const p = M.binP(M.clk(s, 'binom')); return [['p', f(p, 3)], ['P(X = 10)', f(M.binomPdf(10, 20, p), 4)], ["rataan np", f(20 * p, 2)]]; } },
  binmean: { text: "Rataan Bin(n, p) adalah np.", facts: s => { const p = M.binP(M.clk(s, 'binom')); return [['np', f(20 * p, 2)], ["ragam np(1 − p)", f(20 * p * (1 - p), 3)]]; } },
  slider: { text: "p, peluang berhasil pada tiap percobaan.", facts: s => [['p', f(M.binP(M.clk(s, 'binom')), 3)]] },
  // hyper
  urn: { text: `${U.w} bola merah dan ${U.b} bola hitam. Setiap pengambilan mengeluarkan satu, sehingga pengambilan berikutnya bergantung pada sebelumnya.`, facts: s => { const c = M.clk(s, 'hyper'), o = M.ORDERS[M.drawIdx(c)], st = Math.min(M.drawStep(c), U.n); return [['drawn', `${st} of ${U.n}`], ["merah sejauh ini", `${M.redOf(o.slice(0, st))}`]]; } },
  hpmf: { text: "PMF hipergeometrik: k merah di antara 6 yang diambil tanpa pengembalian.", facts: () => M.HPMF.slice(0, 5).map((p, k) => [`P(X = ${k})`, f(p, 4)]) },
  bpmf: { text: "Binomial dengan rataan yang sama: pengambilan yang sama dengan pengembalian. Sebarannya lebih lebar.", facts: () => [['mean', f(M.H_MU, 2)], ["ragam, binomial", f(M.B_VAR, 3)], ["ragam, hipergeometrik", f(M.H_VAR, 3)]] },
  // nbin
  nbars: { text: "PMF binomial negatif: kegagalan sebelum keberhasilan ke-3 pada p = 0.4.", facts: () => M.NPMF.slice(0, 5).map((p, k) => [`P(X = ${k})`, f(p, 4)]) },
  nmean: { text: "Rataan, r(1 − p)/p: tiga penantian geometrik masing-masing (1 − p)/p.", facts: () => [['E(X)', f(M.NB_MU, 2)], ['Var(X)', f(M.NB_VAR, 2)]] },
  trials: { text: "Satu rangkaian percobaan sampai keberhasilan ketiga.", facts: s => { const g = M.nbAt(M.clk(s, 'nbin')), t = M.RUNS[g.i]; return [['run', `${g.i + 1}`], ["percobaan sejauh ini", `${g.open}`], ['X', g.done ? `${t.length - NB.r}` : '…']]; } },
  // poisson
  data: { text: "Data Bortkiewicz: korps-tahun dengan 0, 1, 2, 3, dan 4 kematian, diungkap satu per satu.", facts: s => { const c = M.countsAt(M.kickN(M.clk(s, 'poisson'))); return K.deaths.map(k => [`${k} deaths`, `${c[k]}`]); } },
  expected: { text: "Yang diharapkan model Poisson dengan λ = 0.61 dalam 200 korps-tahun.", facts: () => K.deaths.map(k => [`${k} deaths`, f(M.EXPECT[k], 1)]) },
  grid: { text: "200 korps-tahun, satu petak untuk masing-masing.", facts: s => { const n = M.kickN(M.clk(s, 'poisson')); return [['shown', `${n}`], ['deaths', `${M.YEARS.slice(0, n).reduce((a, b) => a + b, 0)}`]]; } },
  // hats
  people: { text: "Sepuluh orang, masing-masing menunggu topinya sendiri.", facts: () => [['people', `${M.HATS.n}`], ['P(person j matches)', '1/10']] },
  hatsg: { text: "Topi dikembalikan dalam urutan acak. Merah: kembali ke pemiliknya.", facts: s => { const k = M.roundIdx(M.clk(s, 'hats')); return [['round', `${k + 1}`], ['matches', `${M.matches(M.SHUF[k])}`]]; } },
  average: { text: "Rata-rata kecocokan selama ronde sejauh ini. Nilai harapannya 1.", facts: s => { const k = M.roundIdx(M.clk(s, 'hats')); return [['rounds', `${k + 1}`], ['average', f(M.meanSoFar(k), 3)]]; } },
  // spread
  die: { text: "Satu dadu adil: setiap sisi berpeluang 1/6.", facts: () => [['E(X)', '3.5'], ['E(X²)', '91/6']] },
  dmean: { text: "Rataannya, 3.5: bukan nilai yang dapat ditunjukkan dadu.", facts: () => [['μ', '3.5']] },
  dsd: { text: "Satu simpangan baku di kedua sisi rata-rata.", facts: () => [['σ', f(M.D_SD, 4)], ['σ²', f(M.D_VAR, 4)]] },
  squares: { text: "Persegi bersisi |x − 3.5| untuk tiap sisi. Diboboti 1/6 masing-masing, luas rata-ratanya adalah ragam.", facts: s => { const k = M.faceAt(M.clk(s, 'spread')), x = M.DIE[k]; return [['face', `${x}`], ["(x − μ)²", f((x - 3.5) ** 2, 2)], ['Var(X)', f(M.D_VAR, 4)]]; } },
};
