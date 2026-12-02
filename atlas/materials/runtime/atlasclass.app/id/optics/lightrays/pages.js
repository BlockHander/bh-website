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
    kicker: "Bab 1", title: "Cahaya dan sinar", sub: "kelajuan, indeks, dan lintasan yang ditempuh cahaya",
    body: `
      <p class="lede">Cahaya dari A mencapai B melalui banyak lintasan yang mungkin, tetapi ia hanya menempuh satu. Di batas antara udara dan kaca, lintasan itu membelok.</p>
      <p>Pada gambar, lintasan percobaan berjalan dari A di udara ke B di kaca, melintasi permukaan di sebuah titik yang bergeser maju mundur. Grafik di bawahnya menjumlahkan panjang tiap ruas, dibobot oleh seberapa lambat cahaya bergerak di sana. Lintasan yang sebenarnya ditempuh cahaya berada di dasar kurva itu.</p>
      <p>Bab ini membangun optika geometri dari satu gagasan itu. Cahaya bergerak dengan kelajuan <i>c</i>/<i>n</i> dalam suatu bahan; ia mengikuti lintasan waktu terpendek (prinsip Fermat); dan dari sana muncul hukum pemantulan, hukum Snell, pemantulan sempurna pada serat optik, dan penguraian cahaya putih menjadi warna-warna oleh prisma.</p>
      <p>Sinar adalah garis yang digambar searah perjalanan cahaya. Sinar menggambarkan cahaya dengan baik selama benda dan bukaan yang ditemuinya jauh lebih besar daripada panjang gelombangnya, beberapa ratus nanometer. Bab 5 sampai 7 membahas gambaran gelombang, untuk saat keduanya tidak demikian.</p>
    `,
    cam: { target: [ST.snell, -2.4, 0], az: 0, el: 6, dist: 48 }, lit: 'sPath', look: {}, scene: 'snell',
    fig: "Lintasan waktu terpendek",
  },
  {
    kicker: '1.1', title: "Kelajuan cahaya dan indeks bias", sub: "lebih lambat di kaca, frekuensi tetap sama",
    body: `
      <p class="lede">Dalam ruang hampa, semua cahaya bergerak dengan <i>c</i> = 299 792 458 m/s, tepat (meter telah didefinisikan dari nilai ini sejak 1983). Dalam suatu bahan, cahaya lebih lambat, dengan faktor yang disebut <b>indeks bias</b>:</p>
      <div class="eq">${tex(String.raw`n = \frac{c}{v}`)}</div>
      <p>Udara memiliki <i>n</i> = 1.0003, cukup dekat dengan 1 untuk sebagian besar keperluan; air ${M.N_WATER}; kaca biasa sekitar ${n.toFixed(2)}; intan ${M.N_DIAMOND}. Dalam kaca berindeks ${n.toFixed(2)}, cahaya bergerak dengan kelajuan</p>
      <div class="eq">${tex(String.raw`v = \frac{c}{n} = ${st(M.vIn(n))}\ \text{m/s}`)}</div>
      <p>Saat gelombang memasuki kaca, <b>frekuensinya tidak berubah</b>: setiap puncak yang tiba di permukaan membentuk satu puncak di dalam, sehingga puncak meninggalkan permukaan sesering ia tiba. Puncak yang lebih lambat dengan laju yang sama berada lebih rapat, sehingga panjang gelombang mengecil dengan faktor yang sama:</p>
      <div class="eq">${tex(String.raw`\lambda = \frac{\lambda_0}{n} = \frac{${M.LAM0}\ \text{nm}}{${n.toFixed(2)}} = ${M.lamIn(n).toFixed(0)}\ \text{nm}, \qquad f = \frac{c}{\lambda_0} = ${st(M.FREQ)}\ \text{Hz}`)}</div>
      <p>Gambar menggambarkan ini dengan skala yang benar: gelombang merah di udara dan gelombang biru di kaca naik dan turun bersamaan di permukaan, dan kaca memuat 1.5 panjang gelombangnya dalam ruang sepanjang satu panjang gelombang di udara. Warna ditentukan oleh frekuensi, itulah sebabnya cahaya merah tampak merah di bawah air.</p>
      <p>Cahaya yang melintasi kaca setebal <i>d</i> memerlukan waktu sebanyak yang diperlukan untuk melintasi <i>nd</i> ruang hampa. Hasil kali itu, <b>panjang lintasan optik</b> <i>nd</i>, adalah yang diminimumkan pada dua halaman berikutnya.</p>
    `,
    cam: { target: [ST.index, 0, 0], az: 0, el: 6, dist: 32 }, lit: 'idxIn', look: {}, scene: 'index',
    fig: "Gelombang memasuki kaca",
  },
  {
    kicker: '1.2', title: "Prinsip Fermat dan pemantulan", sub: "lintasan terpendek melalui sebuah cermin",
    body: `
      <p class="lede"><b>Prinsip Fermat</b> (1662): cahaya bergerak di antara dua titik sepanjang lintasan yang memerlukan waktu paling singkat; lebih tepatnya, lintasan yang waktunya tidak berubah, sampai orde pertama, ketika lintasan digeser sedikit.</p>
      <p>Ambil sumber <i>A</i> dan mata <i>B</i> di atas sebuah cermin. Dalam satu bahan, waktu terpendek berarti panjang terpendek. Pada gambar, lintasan percobaan menyentuh cermin di <i>P</i>, dan grafik di bawahnya menggambarkan panjangnya saat <i>P</i> bergeser. Yang terpendek adalah ${M.FMIN.toFixed(2)} satuan, pada <i>x</i> = ${f(M.FX, 0)}.</p>
      <p>Triknya: pantulkan <i>A</i> pada cermin. Setiap lintasan dari <i>A</i> ke <i>P</i> sama panjang dengan garis putus-putus dari bayangan <i>A</i> ke <i>P</i>, jadi lintasan terpendek ke <i>B</i> adalah garis lurus dari bayangan itu, yang memotong cermin di</p>
      <div class="eq">${tex(String.raw`x_P = \frac{x_A y_B + x_B y_A}{y_A + y_B} = ${f(M.FX, 0).replace('−', '-')}`)}</div>
      <p>dengan <i>A</i> = (${f(M.FA.x, 0)}, ${M.FA.y}) dan <i>B</i> = (${M.FB.x}, ${M.FB.y}); dan lintasan itu sama panjang dengan garis lurus tersebut, √(${M.FB.x - M.FA.x}² + ${M.FA.y + M.FB.y}²) = ${M.FMIN.toFixed(2)}.</p>
      <p>Garis lurus membuat sudut yang sama dengan cermin di kedua sisi, dan begitulah <b>hukum pemantulan</b>: sudut datang sama dengan sudut pantul, keduanya diukur dari garis normal, dengan sinar datang, garis normal, dan sinar pantul berada pada satu bidang.</p>
      <div class="eq">${tex(String.raw`\theta_i = \theta_r`)}</div>
      <p>Heron dari Aleksandria membuktikan sifat lintasan terpendek pada cermin ini pada abad pertama. Trik bayangan yang sama adalah cara cermin datar membentuk bayangan (Bab 2).</p>
    `,
    cam: { target: [ST.fermat, -1.4, 0], az: 0, el: 6, dist: 46 }, lit: 'fPath', look: {}, scene: 'fermat',
    fig: "Lintasan terpendek melalui sebuah cermin",
  },
  {
    kicker: '1.3', title: "Hukum Snell", sub: "lintasan waktu terpendek melintasi sebuah batas",
    body: `
      <p class="lede">Dari <i>A</i> di udara ke <i>B</i> di kaca, garis lurus bukan lintasan tercepat. Lebih menguntungkan menempuh sedikit lebih jauh di udara, tempat cahaya lebih cepat, dan memperpendek jarak di kaca, seperti penjaga pantai yang berlari di sepanjang pantai sebelum berenang.</p>
      <p>Waktu sepanjang suatu lintasan adalah panjang optiknya dibagi <i>c</i>, sehingga cahaya meminimumkan <i>n</i><sub>1</sub>·<i>AP</i> + <i>n</i><sub>2</sub>·<i>PB</i>. Menyamakan turunannya terhadap <i>x</i> dengan nol memberikan (<i>x</i> − <i>x</i><sub>A</sub>)/<i>AP</i> = sin θ<sub>1</sub> dan (<i>x</i><sub>B</sub> − <i>x</i>)/<i>PB</i> = sin θ<sub>2</sub>, sehingga</p>
      <div class="eq">${tex(String.raw`n_1 \sin\theta_1 = n_2 \sin\theta_2`)}</div>
      <p>Inilah <b>hukum Snell</b>, ditemukan oleh Ibn Sahl di Baghdad pada 984 dan sekali lagi oleh Willebrord Snell pada 1621. Pada gambar, lintasan optik terkecil adalah ${M.SMIN.toFixed(2)} satuan, dibandingkan ${M.SSTRAIGHT.toFixed(2)} untuk garis lurus, dan ia melintas pada <i>x</i> = ${M.SX.toFixed(2)}, tempat</p>
      <div class="eq">${tex(String.raw`${M.N1.toFixed(2)} \sin ${M.anglesAt(M.SX)[0].toFixed(1)}^\circ = ${M.N2.toFixed(2)} \sin ${M.anglesAt(M.SX)[1].toFixed(1)}^\circ`)}</div>
      <p>Cahaya yang memasuki bahan yang lebih lambat (<i>n</i> lebih tinggi) membelok <b>mendekati</b> garis normal; saat meninggalkannya, menjauhi. Sinar yang mengenai kaca pada ${M.SNELL_EX.th1}° dari garis normal melanjutkan pada</p>
      <div class="eq">${tex(String.raw`\theta_2 = \sin^{-1}\!\left(\frac{${M.N_AIR.toFixed(2)} \sin ${M.SNELL_EX.th1}^\circ}{${n.toFixed(2)}}\right) = ${M.SNELL_EX2.toFixed(1)}^\circ`)}</div>
      <p>Sebagian cahaya juga dipantulkan pada setiap batas, pada θ<sub>r</sub> = θ<sub>1</sub>; sekitar 4% pada datang tegak lurus pada kaca (Bab 7 memberikan besarnya).</p>
    `,
    cam: { target: [ST.snell, -1.8, 0], az: 0, el: 6, dist: 46 }, lit: 'sNormal', look: {}, scene: 'snell',
    fig: "Hukum Snell dari waktu terpendek",
  },
  {
    kicker: '1.4', title: "Pemantulan sempurna dan serat optik", sub: "cahaya terperangkap di dalam kaca",
    body: `
      <p class="lede">Dari indeks yang lebih tinggi ke yang lebih rendah, cahaya membelok menjauhi garis normal. Pada <b>sudut kritis</b> θ<sub>c</sub>, sinar bias akan menyusuri permukaan (θ<sub>2</sub> = 90°); di luar sudut itu tidak ada cahaya yang keluar sama sekali, dan permukaan memantulkan semuanya.</p>
      <div class="eq">${tex(String.raw`\sin\theta_c = \frac{n_2}{n_1} \qquad (n_1 > n_2)`)}</div>
      <p>Dari kaca (${n.toFixed(2)}) ke udara θ<sub>c</sub> = ${deg(M.CRIT_GLASS)}; dari air ${deg(M.CRIT_WATER)}; dari intan hanya ${deg(M.CRIT_DIAMOND)}, itulah sebabnya intan yang dipotong memerangkap cahaya dan mengirimnya kembali keluar melalui bagian atasnya. Pemantulan sempurna lebih lengkap daripada cermin logam mana pun, yang menyerap beberapa persen.</p>
      <p><b>Serat optik</b> adalah inti kaca di dalam selubung berindeks sedikit lebih rendah; di sini ${M.CORE} dan ${M.CLAD}. Cahaya yang mengenai dinding inti melewati θ<sub>c</sub> = ${deg(M.CRIT_FIBER)} tetap berada di dalam inti, pantulan demi pantulan. Hukum Snell pada muka masuk mengubahnya menjadi kerucut cahaya yang diterima serat, yaitu <b>apertur numerik</b>nya:</p>
      <div class="eq">${tex(String.raw`\text{NA} = \sin\theta_{\max} = \sqrt{n_1^2 - n_2^2} = ${M.NA.toFixed(3)}`)}</div>
      <p>sehingga serat menerima cahaya sampai θ<sub>maks</sub> = ${M.ACCEPT.toFixed(1)}° dari sumbunya.</p>
      <p>Pada gambar, sudut masuk bergerak dari ${M.FIB.lo}° ke ${M.FIB.hi}°. Di dalam kerucut, sinar dipandu sepanjang serat; melewati ${M.ACCEPT.toFixed(1)}°, ia mengenai dinding di bawah sudut kritis dan bocor ke dalam selubung. Serat jarak jauh membawa inframerah pada 1550 nm, tempat silika menyerap paling sedikit, kehilangan sekitar 0.2 dB per kilometer: setengah cahaya bertahan sekitar 15 km.</p>
    `,
    cam: { target: [ST.fiber - 3.2, 0, 0], az: 0, el: 6, dist: 50 }, lit: 'fGuided', look: {}, scene: 'fiber',
    fig: "Cahaya yang dipandu serat optik",
  },
  {
    kicker: '1.5', title: "Dispersi dan prisma", sub: "indeks bergantung pada warna",
    body: `
      <p class="lede">Indeks kaca bukan satu bilangan: ia naik ke arah biru. Hukum Snell lalu membelokkan setiap warna dengan besar yang berbeda, dan cahaya putih terkipas menjadi spektrum. Inilah <b>dispersi</b>, yang dipelajari Newton dengan prisma pada 1666.</p>
      <p>Pembuat kaca menyebut indeks pada tiga garis standar: garis F hidrogen yang biru (${M.LINES.F} nm), garis d helium yang kuning (${M.LINES.d} nm), dan garis C hidrogen yang merah (${M.LINES.C} nm). Untuk flinta padat N-SF11 pada gambar, <i>n</i><sub>F</sub> = ${M.NBLUE.toFixed(4)}, <i>n</i><sub>d</sub> = ${M.ND.toFixed(4)}, <i>n</i><sub>C</sub> = ${M.NRED.toFixed(4)}. <b>Bilangan Abbe</b> mengukur seberapa sedikit suatu kaca mendispersikan cahaya:</p>
      <div class="eq">${tex(String.raw`V_d = \frac{n_d - 1}{n_F - n_C} = \frac{${(M.ND - 1).toFixed(4)}}{${(M.NBLUE - M.NRED).toFixed(4)}} = ${M.abbe(M.SF11).toFixed(1)}`)}</div>
      <p>Kaca kron N-BK7 memiliki <i>V</i><sub>d</sub> ≈ ${M.abbe(M.BK7).toFixed(0)}, sehingga ia menyebarkan warna sekitar ${(M.abbe(M.BK7) / M.abbe(M.SF11)).toFixed(1)} kali lebih sedikit.</p>
      <p>Prisma dengan sudut puncak <i>A</i> membelokkan sinar sebesar <b>deviasi</b> δ. Deviasi paling kecil saat sinar melintasi prisma secara simetris, dan minimum itu memberikan indeks secara langsung:</p>
      <div class="eq">${tex(String.raw`n = \frac{\sin\frac{A + \delta_{\min}}{2}}{\sin\frac{A}{2}}`)}</div>
      <p>Dibalik, deviasi minimum prisma ini pada cahaya kuning adalah δ<sub>min</sub> = 2 sin⁻¹(${M.ND.toFixed(4)} × sin 30°) − 60° = ${M.minDev(M.ND).toFixed(2)}°.</p>
      <p>Pada datang ${M.PR_EX}° pada prisma ini, merah keluar dengan deviasi ${deg(ex.dev)} dan biru ${deg(exB.dev)}: kipas selebar ${deg(exB.dev - ex.dev)}. Tetes hujan melakukan hal yang sama dengan air, begitulah pelangi memilah cahaya matahari.</p>
    `,
    cam: { target: [ST.prism + 2.2, 0, 0], az: 0, el: 6, dist: 40 }, lit: 'pBlue', look: {}, scene: 'prism',
    fig: "Prisma menyebarkan cahaya putih",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const fx = (s, k, fn) => fn(M.T(s, k));
export const PLATES = {
  idxGlass: { text: `Kaca berindeks ${n.toFixed(2)}. Cahaya melintasinya dengan kelajuan c/n, sehingga ia membawa ${n.toFixed(2)} panjang gelombang dalam panjang yang memuat satu di ruang hampa.`, facts: () => [['n', n.toFixed(2)], ['v', `${sci(M.vIn(n))} m/s`]] },
  idxAir: { text: `Gelombang di udara (n ≈ 1), digambar pada ${M.LAM0} nm. Puncak-puncaknya bergerak ke kanan dengan kelajuan c.`, facts: () => [['λ₀', `${M.LAM0} nm`], ['f', `${sci(M.FREQ)} Hz`]] },
  idxIn: { text: "Gelombang yang sama di kaca: frekuensi sama, jadi warna sama, tetapi lebih lambat, sehingga puncak-puncaknya lebih rapat.", facts: () => [['λ', `${M.lamIn(n).toFixed(0)} nm`], ['f', `${sci(M.FREQ)} Hz`], ['v', `${sci(M.vIn(n))} m/s`]] },
  fMirror: { text: "Cermin datar di sepanjang dasar papan. Cahaya dari A mencapai B melalui satu titik pada cermin itu.", facts: () => [['A', `(${M.FA.x}, ${M.FA.y})`], ['B', `(${M.FB.x}, ${M.FB.y})`]] },
  fPath: { text: "Lintasan percobaan dari A ke P pada cermin lalu ke B. Cahaya menempuh yang terpendek, di tempat sudut-sudut terhadap garis normal sama.", facts: s => fx(s, 'fermat', c => { const x = M.fermatX(c), [a, b] = M.angleRefl(x); return [["x dari P", f(x, 2)], ['length', M.pathRefl(x).toFixed(2)], ['θi', deg(a)], ['θr', deg(b)]]; }) },
  fImage: { text: "Bayangan A, sejauh di bawah cermin seperti A di atasnya. Lintasan dari A ke P sama panjang dengan lintasan putus-putus dari bayangan ke P, jadi lintasan terpendek ke B berada sepanjang garis lurus dari bayangan.", facts: () => [["panjang terkecil", M.FMIN.toFixed(2)], ["pada x", f(M.FX, 0)]] },
  fPlot: { text: "Panjang lintasan dari A ke P ke B, terhadap letak P. Titik itu adalah lintasan saat ini; titik biru adalah yang terkecil, yang ditempuh cahaya.", facts: s => fx(s, 'fermat', c => [['length', M.pathRefl(M.fermatX(c)).toFixed(2)], ['least', M.FMIN.toFixed(2)]]) },
  sGlass: { text: `Kaca berindeks ${M.N2.toFixed(2)}, di bawah permukaan. Cahaya lebih lambat di sini, sehingga setiap satuan lintasan dihitung ${M.N2.toFixed(2)} kali.`, facts: () => [['n', M.N2.toFixed(2)]] },
  sPath: { text: "Lintasan percobaan dari A di udara ke P pada permukaan ke B di kaca. Cahaya menempuh yang waktunya paling singkat: lintasan optik terkecil n₁·AP + n₂·PB.", facts: s => fx(s, 'snell', c => { const x = M.snellX(c); return [["x dari P", f(x, 2)], ["lintasan optik", M.opl(x).toFixed(3)], ['least', M.SMIN.toFixed(3)]]; }) },
  sNormal: { text: "Garis normal di P, dengan sudut-sudut diukur darinya. Pada lintasan terkecil, n₁ sin θ₁ sama dengan n₂ sin θ₂.", facts: s => fx(s, 'snell', c => { const [a, b] = M.anglesAt(M.snellX(c)); return [['θ₁', deg(a)], ['θ₂', deg(b)], ["n₁ sin θ₁", (M.N1 * M.sind(a)).toFixed(3)], ["n₂ sin θ₂", (M.N2 * M.sind(b)).toFixed(3)]]; }) },
  sPlot: { text: "Panjang lintasan optik terhadap tempat lintasan memotong permukaan. Yang terkecil, berwarna biru, adalah lintasan yang ditempuh cahaya.", facts: () => [["terkecil pada x", M.SX.toFixed(2)], ["lintasan optik", M.SMIN.toFixed(3)], ["garis lurus", M.SSTRAIGHT.toFixed(3)]] },
  fCore: { text: `Inti, indeks ${M.CORE}. Cahaya merambat sepanjang inti melalui pemantulan sempurna pada dindingnya.`, facts: () => [['n₁', `${M.CORE}`], ["sudut kritis", deg(M.CRIT_FIBER)]] },
  fClad: { text: `Selubung, indeks ${M.CLAD}, sedikit lebih rendah daripada inti sehingga dinding inti memantulkan secara sempurna di luar sudut kritis.`, facts: () => [['n₂', `${M.CLAD}`]] },
  fCone: { text: "Kerucut penerimaan: cahaya yang masuk ke muka ujung dalam sudut ini terhadap sumbu akan dipandu; di luarnya, ia bocor keluar.", facts: () => [['NA', M.NA.toFixed(3)], ['half-angle', deg(M.ACCEPT)]] },
  fIn: { text: "Sinar di udara, mengenai pusat muka ujung pada θ terhadap sumbu.", facts: s => fx(s, 'fiber', c => [['θ', deg(M.fiberIn(c))], ['limit', deg(M.ACCEPT)]]) },
  fGuided: { text: "Sinar di dalam inti. Ia mengenai dinding pada 90° dikurangi sudutnya terhadap sumbu; melewati sudut kritis, ia dipantulkan sempurna.", facts: s => fx(s, 'fiber', c => { const a = M.fiberIn(c); return [["sudut terhadap sumbu", deg(M.insideOf(a))], ["pada dinding", deg(M.wallOf(a))], ['guided', a <= M.ACCEPT ? 'yes' : "tidak: bocor"]]; }) },
  prism: { text: `Prisma sama sisi dari kaca flinta padat (Schott N-SF11), sudut puncak ${M.APEX}°.`, facts: () => [["n_C (merah)", M.NRED.toFixed(4)], ["<i>n</i><sub>d</sub>", M.ND.toFixed(4)], ["n_F (biru)", M.NBLUE.toFixed(4)]] },
  pWhite: { text: "Cahaya putih: semua panjang gelombang tampak bersama-sama, mengenai muka kiri.", facts: s => fx(s, 'prism', c => [['θ', deg(M.prismIn(c))]]) },
  pRed: { text: "Cahaya merah (656 nm). Indeks kaca paling rendah untuknya, sehingga ia dibelokkan paling kecil.", facts: s => fx(s, 'prism', c => [['n', M.NRED.toFixed(4)], ['deviation', deg(M.prismPath(M.NRED, M.prismIn(c)).dev)]]) },
  pBlue: { text: "Cahaya biru (486 nm). Indeksnya lebih tinggi, sehingga ia dibelokkan lebih besar.", facts: s => fx(s, 'prism', c => [['n', M.NBLUE.toFixed(4)], ['deviation', deg(M.prismPath(M.NBLUE, M.prismIn(c)).dev)]]) },
  pNormal: { text: "Garis normal pada muka tempat cahaya masuk, dan sudut datang yang diukur darinya.", facts: s => fx(s, 'prism', c => [['θ', deg(M.prismIn(c))]]) },
};
