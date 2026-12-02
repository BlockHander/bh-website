// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 1) => (x < -5e-4 ? '−' : '') + Math.abs(x).toFixed(n);
const sci = (x, n = 2) => { const e = Math.floor(Math.log10(Math.abs(x))); return `${(x / 10 ** e).toFixed(n)} × 10<sup>${e}</sup>`; };
const st = (x, n = 2) => { const e = Math.floor(Math.log10(Math.abs(x))); return `${(x / 10 ** e).toFixed(n)} \\times 10^{${e}}`; };
const deg = x => `${x.toFixed(1)}°`;
const n = M.N_GLASS, ex = M.prismPath(M.NRED, M.PR_EX), exB = M.prismPath(M.NBLUE, M.PR_EX);

export const PAGES = [
  {
    kicker: "Bab 1", title: "Cahaya dan sinar", sub: "laju, indeks, dan lintasan yang diambil oleh cahaya",
    body: `
      <p class="lede">Cahaya daripada A sampai ke B melalui banyak lintasan yang boleh dibayangkan, tetapi ia hanya mengambil satu. Merentasi sempadan antara udara dan kaca, lintasan itu membengkok.</p>
      <p>Dalam rajah, lintasan cubaan bermula daripada A di udara ke B dalam kaca, melintasi permukaan pada satu titik yang bergerak ke depan dan ke belakang. Graf di bawahnya menjumlahkan panjang setiap bahagian, dibebankan oleh betapa perlahannya cahaya bergerak di situ. Lintasan yang sebenarnya diambil oleh cahaya terletak di dasar lengkung itu.</p>
      <p>Bab ini membina optik geometri daripada satu idea itu. Cahaya bergerak pada <i>c</i>/<i>n</i> dalam sesuatu bahan; ia mengikut lintasan masa terpendek (prinsip Fermat); dan daripada itu datang hukum pantulan, hukum Snell, pantulan dalam penuh dalam gentian optik, dan penyebaran cahaya putih menjadi warna oleh prisma.</p>
      <p>Sinar ialah garis yang dilukis mengikut arah cahaya bergerak. Ia menerangkan cahaya dengan baik apabila objek dan bukaan yang ditemuinya jauh lebih besar daripada panjang gelombangnya, beberapa ratus nanometer. Bab 5 hingga 7 membincangkan gambaran gelombang, untuk keadaan apabila ia tidak begitu.</p>
    `,
    cam: { target: [ST.snell, -2.4, 0], az: 0, el: 6, dist: 48 }, lit: 'sPath', look: {}, scene: 'snell',
    fig: "Lintasan masa terpendek",
  },
  {
    kicker: '1.1', title: "Laju cahaya dan indeks biasan", sub: "lebih perlahan dalam kaca, frekuensi yang sama",
    body: `
      <p class="lede">Dalam vakum, semua cahaya bergerak pada <i>c</i> = 299 792 458 m/s, tepat (meter ditakrifkan daripadanya sejak 1983). Dalam sesuatu bahan, ia lebih perlahan, dengan faktor yang dipanggil <b>indeks biasan</b>:</p>
      <div class="eq">${tex(String.raw`n = \frac{c}{v}`)}</div>
      <p>Udara mempunyai <i>n</i> = 1.0003, cukup hampir dengan 1 untuk kebanyakan kerja; air ${M.N_WATER}; kaca biasa kira-kira ${n.toFixed(2)}; berlian ${M.N_DIAMOND}. Dalam kaca berindeks ${n.toFixed(2)}, cahaya bergerak pada</p>
      <div class="eq">${tex(String.raw`v = \frac{c}{n} = ${st(M.vIn(n))}\ \text{m/s}`)}</div>
      <p>Apabila gelombang melintas ke dalam kaca, <b>frekuensinya tidak berubah</b>: setiap puncak yang tiba pada permukaan menghasilkan satu puncak di dalam, maka puncak meninggalkan permukaan sekerap ia sampai kepadanya. Puncak yang lebih perlahan pada kadar yang sama menjadi lebih rapat, maka panjang gelombang mengecil dengan faktor yang sama:</p>
      <div class="eq">${tex(String.raw`\lambda = \frac{\lambda_0}{n} = \frac{${M.LAM0}\ \text{nm}}{${n.toFixed(2)}} = ${M.lamIn(n).toFixed(0)}\ \text{nm}, \qquad f = \frac{c}{\lambda_0} = ${st(M.FREQ)}\ \text{Hz}`)}</div>
      <p>Rajah ini dilukis mengikut skala: gelombang merah di udara dan gelombang biru dalam kaca naik dan turun bersama pada permukaan, dan kaca memuatkan 1.5 panjang gelombangnya dalam ruang satu panjang gelombang di udara. Warna bergantung pada frekuensi, itulah sebabnya cahaya merah kelihatan merah di bawah air.</p>
      <p>Cahaya yang melintasi ketebalan <i>d</i> kaca mengambil masa yang sama seperti melintasi <i>nd</i> vakum. Hasil darab itu, <b>panjang lintasan optik</b> <i>nd</i>, ialah apa yang diminimumkan oleh dua halaman seterusnya.</p>
    `,
    cam: { target: [ST.index, 0, 0], az: 0, el: 6, dist: 32 }, lit: 'idxIn', look: {}, scene: 'index',
    fig: "Gelombang memasuki kaca",
  },
  {
    kicker: '1.2', title: "Prinsip Fermat dan pantulan", sub: "lintasan terpendek melalui cermin",
    body: `
      <p class="lede"><b>Prinsip Fermat</b> (1662): cahaya bergerak antara dua titik di sepanjang lintasan yang mengambil masa paling singkat; lebih tepat lagi, lintasan yang masanya tidak berubah, pada peringkat pertama, apabila lintasan itu digerakkan sedikit.</p>
      <p>Ambil sumber <i>A</i> dan mata <i>B</i> di atas sebuah cermin. Dalam satu bahan, masa paling singkat ialah panjang terpendek. Dalam rajah, lintasan cubaan menyentuh cermin pada <i>P</i>, dan graf di bawah memplotkan panjangnya apabila <i>P</i> bergerak. Yang terpendek ialah ${M.FMIN.toFixed(2)} unit, pada <i>x</i> = ${f(M.FX, 0)}.</p>
      <p>Helah untuk mencarinya: pantulkan <i>A</i> dalam cermin. Setiap lintasan daripada <i>A</i> ke <i>P</i> sama panjang dengan yang putus-putus daripada imej <i>A</i> ke <i>P</i>, maka lintasan terpendek ke <i>B</i> ialah garis lurus daripada imej itu, yang melintasi cermin pada</p>
      <div class="eq">${tex(String.raw`x_P = \frac{x_A y_B + x_B y_A}{y_A + y_B} = ${f(M.FX, 0).replace('−', '-')}`)}</div>
      <p>dengan <i>A</i> = (${f(M.FA.x, 0)}, ${M.FA.y}) dan <i>B</i> = (${M.FB.x}, ${M.FB.y}); dan lintasan itu sama panjang dengan garis lurus itu, √(${M.FB.x - M.FA.x}² + ${M.FA.y + M.FB.y}²) = ${M.FMIN.toFixed(2)}.</p>
      <p>Garis lurus membuat sudut yang sama dengan cermin pada kedua-dua sisi, dan begitulah <b>hukum pantulan</b>: sudut tuju sama dengan sudut pantulan, kedua-duanya diukur daripada normal, dengan sinar tuju, normal dan sinar pantulan berada dalam satu satah.</p>
      <div class="eq">${tex(String.raw`\theta_i = \theta_r`)}</div>
      <p>Heron dari Iskandariah membuktikan sifat lintasan terpendek bagi cermin ini pada abad pertama. Helah imej yang sama ialah cara cermin satah membentuk imej (Bab 2).</p>
    `,
    cam: { target: [ST.fermat, -1.4, 0], az: 0, el: 6, dist: 46 }, lit: 'fPath', look: {}, scene: 'fermat',
    fig: "Lintasan terpendek melalui cermin",
  },
  {
    kicker: '1.3', title: "Hukum Snell", sub: "lintasan masa terpendek merentasi sempadan",
    body: `
      <p class="lede">Daripada <i>A</i> di udara ke <i>B</i> dalam kaca, garis lurus bukanlah lintasan yang paling pantas. Ada gunanya pergi sedikit lebih jauh di udara, tempat cahaya lebih pantas, dan memendekkan jarak dalam kaca, seperti penyelamat yang berlari di sepanjang pantai sebelum berenang.</p>
      <p>Masa di sepanjang lintasan ialah panjang optiknya dibahagi dengan <i>c</i>, maka cahaya meminimumkan <i>n</i><sub>1</sub>·<i>AP</i> + <i>n</i><sub>2</sub>·<i>PB</i>. Menyamakan terbitannya terhadap <i>x</i> dengan sifar memberikan (<i>x</i> − <i>x</i><sub>A</sub>)/<i>AP</i> = sin θ<sub>1</sub> dan (<i>x</i><sub>B</sub> − <i>x</i>)/<i>PB</i> = sin θ<sub>2</sub>, maka</p>
      <div class="eq">${tex(String.raw`n_1 \sin\theta_1 = n_2 \sin\theta_2`)}</div>
      <p>Inilah <b>hukum Snell</b>, ditemui oleh Ibn Sahl di Baghdad pada 984 dan sekali lagi oleh Willebrord Snell pada 1621. Dalam rajah, lintasan optik paling kecil ialah ${M.SMIN.toFixed(2)} unit, berbanding ${M.SSTRAIGHT.toFixed(2)} bagi garis lurus, dan ia melintas pada <i>x</i> = ${M.SX.toFixed(2)}, dengan</p>
      <div class="eq">${tex(String.raw`${M.N1.toFixed(2)} \sin ${M.anglesAt(M.SX)[0].toFixed(1)}^\circ = ${M.N2.toFixed(2)} \sin ${M.anglesAt(M.SX)[1].toFixed(1)}^\circ`)}</div>
      <p>Cahaya yang memasuki bahan yang lebih perlahan (<i>n</i> lebih tinggi) membengkok <b>ke arah</b> normal; apabila keluar, menjauhinya. Sinar yang mengenai kaca pada ${M.SNELL_EX.th1}° daripada normal diteruskan pada</p>
      <div class="eq">${tex(String.raw`\theta_2 = \sin^{-1}\!\left(\frac{${M.N_AIR.toFixed(2)} \sin ${M.SNELL_EX.th1}^\circ}{${n.toFixed(2)}}\right) = ${M.SNELL_EX2.toFixed(1)}^\circ`)}</div>
      <p>Sebahagian cahaya juga memantul pada setiap sempadan, pada θ<sub>r</sub> = θ<sub>1</sub>; kira-kira 4% pada tuju normal pada kaca (Bab 7 memberikan kuantitinya).</p>
    `,
    cam: { target: [ST.snell, -1.8, 0], az: 0, el: 6, dist: 46 }, lit: 'sNormal', look: {}, scene: 'snell',
    fig: "Hukum Snell daripada masa terpendek",
  },
  {
    kicker: '1.4', title: "Pantulan dalam penuh dan gentian optik", sub: "cahaya terperangkap dalam kaca",
    body: `
      <p class="lede">Apabila bergerak daripada indeks yang lebih tinggi ke yang lebih rendah, cahaya membengkok menjauhi normal. Pada <b>sudut genting</b> θ<sub>c</sub>, sinar terbias akan menyentuh permukaan (θ<sub>2</sub> = 90°); melebihinya, tiada cahaya yang keluar sama sekali, dan permukaan memantulkan kesemuanya.</p>
      <div class="eq">${tex(String.raw`\sin\theta_c = \frac{n_2}{n_1} \qquad (n_1 > n_2)`)}</div>
      <p>Daripada kaca (${n.toFixed(2)}) ke udara, θ<sub>c</sub> = ${deg(M.CRIT_GLASS)}; daripada air ${deg(M.CRIT_WATER)}; daripada berlian hanya ${deg(M.CRIT_DIAMOND)}, itulah sebabnya berlian yang dipotong memerangkap cahaya dan menghantarnya kembali keluar melalui bahagian atasnya. Pantulan dalam penuh lebih lengkap daripada mana-mana cermin logam, yang menyerap beberapa peratus.</p>
      <p><b>Gentian optik</b> ialah teras kaca di dalam kelongsong berindeks sedikit lebih rendah; di sini ${M.CORE} dan ${M.CLAD}. Cahaya yang mengenai dinding teras melebihi θ<sub>c</sub> = ${deg(M.CRIT_FIBER)} kekal dalam teras, pantulan demi pantulan. Hukum Snell pada permukaan masuk menjadikannya kon cahaya yang diterima oleh gentian, iaitu <b>apertur berangka</b>-nya:</p>
      <div class="eq">${tex(String.raw`\text{NA} = \sin\theta_{\max} = \sqrt{n_1^2 - n_2^2} = ${M.NA.toFixed(3)}`)}</div>
      <p>maka gentian menerima cahaya sehingga θ<sub>max</sub> = ${M.ACCEPT.toFixed(1)}° daripada paksinya.</p>
      <p>Dalam rajah, sudut masuk bergerak daripada ${M.FIB.lo}° kepada ${M.FIB.hi}°. Di dalam kon, sinar dipandu sepanjang gentian; melepasi ${M.ACCEPT.toFixed(1)}°, ia bertemu dinding di bawah sudut genting dan bocor ke dalam kelongsong. Gentian jarak jauh membawa inframerah pada 1550 nm, tempat silika menyerap paling sedikit, kehilangan kira-kira 0.2 dB setiap kilometer: separuh cahaya bertahan sejauh kira-kira 15 km.</p>
    `,
    cam: { target: [ST.fiber - 3.2, 0, 0], az: 0, el: 6, dist: 50 }, lit: 'fGuided', look: {}, scene: 'fiber',
    fig: "Cahaya dipandu oleh gentian optik",
  },
  {
    kicker: '1.5', title: "Serakan dan prisma", sub: "indeks bergantung pada warna",
    body: `
      <p class="lede">Indeks kaca bukanlah satu nombor: ia meningkat ke arah biru. Hukum Snell kemudian membengkokkan setiap warna dengan jumlah yang berbeza, dan cahaya putih dikipas menjadi spektrum. Inilah <b>serakan</b>, yang dikaji oleh Newton dengan prisma pada 1666.</p>
      <p>Pembuat kaca menyatakan indeks pada tiga garis piawai: garis F hidrogen biru (${M.LINES.F} nm), garis d helium kuning (${M.LINES.d} nm) dan garis C hidrogen merah (${M.LINES.C} nm). Untuk flin tumpat N-SF11 dalam rajah, <i>n</i><sub>F</sub> = ${M.NBLUE.toFixed(4)}, <i>n</i><sub>d</sub> = ${M.ND.toFixed(4)}, <i>n</i><sub>C</sub> = ${M.NRED.toFixed(4)}. <b>Nombor Abbe</b> mengukur betapa sedikitnya sesuatu kaca menyerak:</p>
      <div class="eq">${tex(String.raw`V_d = \frac{n_d - 1}{n_F - n_C} = \frac{${(M.ND - 1).toFixed(4)}}{${(M.NBLUE - M.NRED).toFixed(4)}} = ${M.abbe(M.SF11).toFixed(1)}`)}</div>
      <p>Kaca kron N-BK7 mempunyai <i>V</i><sub>d</sub> ≈ ${M.abbe(M.BK7).toFixed(0)}, maka ia menyebarkan warna kira-kira ${(M.abbe(M.BK7) / M.abbe(M.SF11)).toFixed(1)} kali lebih sedikit.</p>
      <p>Prisma dengan sudut puncak <i>A</i> memesongkan sinar melalui <b>sudut sisihan</b> δ. Ia paling kecil apabila sinar melintasi prisma secara simetri, dan minimum itu terus memberikan indeks:</p>
      <div class="eq">${tex(String.raw`n = \frac{\sin\frac{A + \delta_{\min}}{2}}{\sin\frac{A}{2}}`)}</div>
      <p>Sebaliknya, sisihan minimum prisma ini dalam cahaya kuning ialah δ<sub>min</sub> = 2 sin⁻¹(${M.ND.toFixed(4)} × sin 30°) − 60° = ${M.minDev(M.ND).toFixed(2)}°.</p>
      <p>Pada tuju ${M.PR_EX}° pada prisma ini, merah keluar tersisih ${deg(ex.dev)} dan biru ${deg(exB.dev)}: kipas selebar ${deg(exB.dev - ex.dev)}. Titisan hujan melakukan perkara yang sama dengan air, begitulah pelangi mengasingkan cahaya matahari.</p>
    `,
    cam: { target: [ST.prism + 2.2, 0, 0], az: 0, el: 6, dist: 40 }, lit: 'pBlue', look: {}, scene: 'prism',
    fig: "Prisma menyebarkan cahaya putih",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const fx = (s, k, fn) => fn(M.T(s, k));
export const PLATES = {
  idxGlass: { text: `Kaca berindeks ${n.toFixed(2)}. Cahaya melaluinya pada c/n, maka ia membawa ${n.toFixed(2)} panjang gelombang dalam panjang yang memuatkan satu dalam vakum.`, facts: () => [['n', n.toFixed(2)], ['v', `${sci(M.vIn(n))} m/s`]] },
  idxAir: { text: `Gelombang di udara (n ≈ 1), dilukis pada ${M.LAM0} nm. Puncaknya bergerak ke kanan pada c.`, facts: () => [['λ₀', `${M.LAM0} nm`], ['f', `${sci(M.FREQ)} Hz`]] },
  idxIn: { text: "Gelombang yang sama dalam kaca: frekuensi yang sama, maka warna yang sama, tetapi lebih perlahan, maka puncaknya lebih rapat.", facts: () => [['λ', `${M.lamIn(n).toFixed(0)} nm`], ['f', `${sci(M.FREQ)} Hz`], ['v', `${sci(M.vIn(n))} m/s`]] },
  fMirror: { text: "Cermin satah di sepanjang bahagian bawah papan. Cahaya daripada A sampai ke B melalui satu titik padanya.", facts: () => [['A', `(${M.FA.x}, ${M.FA.y})`], ['B', `(${M.FB.x}, ${M.FB.y})`]] },
  fPath: { text: "Lintasan cubaan daripada A ke P pada cermin ke B. Cahaya mengambil yang paling pendek, di mana sudut daripada normal adalah sama.", facts: s => fx(s, 'fermat', c => { const x = M.fermatX(c), [a, b] = M.angleRefl(x); return [["x bagi P", f(x, 2)], ['length', M.pathRefl(x).toFixed(2)], ['θi', deg(a)], ['θr', deg(b)]]; }) },
  fImage: { text: "Imej A, sejauh di bawah cermin seperti A di atasnya. Lintasan daripada A ke P sama panjang dengan lintasan putus-putus daripada imej ke P, maka lintasan terpendek ke B terletak di sepanjang garis lurus daripada imej.", facts: () => [["panjang terkecil", M.FMIN.toFixed(2)], ["pada x", f(M.FX, 0)]] },
  fPlot: { text: "Panjang lintasan daripada A ke P ke B, melawan kedudukan P. Titik itu ialah lintasan semasa; titik biru ialah yang terkecil, yang diambil oleh cahaya.", facts: s => fx(s, 'fermat', c => [['length', M.pathRefl(M.fermatX(c)).toFixed(2)], ['least', M.FMIN.toFixed(2)]]) },
  sGlass: { text: `Kaca berindeks ${M.N2.toFixed(2)}, di bawah permukaan. Cahaya lebih perlahan di sini, maka setiap unit lintasan dikira ${M.N2.toFixed(2)} kali.`, facts: () => [['n', M.N2.toFixed(2)]] },
  sPath: { text: "Lintasan cubaan daripada A di udara ke P pada permukaan ke B dalam kaca. Cahaya mengambil yang paling singkat masanya: lintasan optik terkecil n₁·AP + n₂·PB.", facts: s => fx(s, 'snell', c => { const x = M.snellX(c); return [["x bagi P", f(x, 2)], ["lintasan optik", M.opl(x).toFixed(3)], ['least', M.SMIN.toFixed(3)]]; }) },
  sNormal: { text: "Normal pada P, dengan sudut diukur daripadanya. Pada lintasan terkecil, n₁ sin θ₁ sama dengan n₂ sin θ₂.", facts: s => fx(s, 'snell', c => { const [a, b] = M.anglesAt(M.snellX(c)); return [['θ₁', deg(a)], ['θ₂', deg(b)], ["n₁ sin θ₁", (M.N1 * M.sind(a)).toFixed(3)], ["n₂ sin θ₂", (M.N2 * M.sind(b)).toFixed(3)]]; }) },
  sPlot: { text: "Panjang lintasan optik melawan tempat lintasan melintasi permukaan. Yang terkecil, berwarna biru, ialah lintasan yang diambil oleh cahaya.", facts: () => [["paling kecil pada x", M.SX.toFixed(2)], ["lintasan optik", M.SMIN.toFixed(3)], ["garis lurus", M.SSTRAIGHT.toFixed(3)]] },
  fCore: { text: `Teras, indeks ${M.CORE}. Cahaya bergerak di sepanjangnya melalui pantulan dalam penuh pada dindingnya.`, facts: () => [['n₁', `${M.CORE}`], ["sudut genting", deg(M.CRIT_FIBER)]] },
  fClad: { text: `Kelongsong, indeks ${M.CLAD}, sedikit lebih rendah daripada teras supaya dinding teras memantulkan sepenuhnya melepasi sudut genting.`, facts: () => [['n₂', `${M.CLAD}`]] },
  fCone: { text: "Kon penerimaan: cahaya yang memasuki muka hujung dalam sudut ini daripada paksi dipandu; melebihinya, ia bocor keluar.", facts: () => [['NA', M.NA.toFixed(3)], ['half-angle', deg(M.ACCEPT)]] },
  fIn: { text: "Sinar di udara, mengenai pusat muka hujung pada θ kepada paksi.", facts: s => fx(s, 'fiber', c => [['θ', deg(M.fiberIn(c))], ['limit', deg(M.ACCEPT)]]) },
  fGuided: { text: "Sinar di dalam teras. Ia bertemu dinding pada 90° tolak sudutnya dengan paksi; melepasi sudut genting, ia dipantulkan sepenuhnya.", facts: s => fx(s, 'fiber', c => { const a = M.fiberIn(c); return [["sudut kepada paksi", deg(M.insideOf(a))], ["pada dinding", deg(M.wallOf(a))], ['guided', a <= M.ACCEPT ? 'yes' : "tidak: bocor"]]; }) },
  prism: { text: `Prisma sama sisi daripada kaca flin tumpat (Schott N-SF11), puncak ${M.APEX}°.`, facts: () => [["n_C (merah)", M.NRED.toFixed(4)], ["<i>n</i><sub>d</sub>", M.ND.toFixed(4)], ["n_F (biru)", M.NBLUE.toFixed(4)]] },
  pWhite: { text: "Cahaya putih: semua panjang gelombang nampak bersama, mengenai muka kiri.", facts: s => fx(s, 'prism', c => [['θ', deg(M.prismIn(c))]]) },
  pRed: { text: "Cahaya merah (656 nm). Indeks kaca paling rendah untuknya, maka ia dibengkokkan paling sedikit.", facts: s => fx(s, 'prism', c => [['n', M.NRED.toFixed(4)], ['deviation', deg(M.prismPath(M.NRED, M.prismIn(c)).dev)]]) },
  pBlue: { text: "Cahaya biru (486 nm). Indeksnya lebih tinggi, maka ia dibengkokkan lebih banyak.", facts: s => fx(s, 'prism', c => [['n', M.NBLUE.toFixed(4)], ['deviation', deg(M.prismPath(M.NBLUE, M.prismIn(c)).dev)]]) },
  pNormal: { text: "Normal kepada muka tempat cahaya masuk, dan sudut tuju diukur daripadanya.", facts: s => fx(s, 'prism', c => [['θ', deg(M.prismIn(c))]]) },
};
