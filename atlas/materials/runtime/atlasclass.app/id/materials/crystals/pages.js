// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 2) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const C = M.CELLS, [cu, al, fe, w] = M.METALS, X = M.XRD;
const aCu = M.edge('fcc', cu[2]), rhoCu = M.density('fcc', cu[2], cu[3]);

export const PAGES = [
  {
    kicker: "Bab 1", title: "Atom dan kristal", sub: "bagaimana atom berikatan, dan bagaimana atom bertumpuk",
    body: `
      <p class="lede">Kawat tembaga, balok baja, dan cip silikon semuanya adalah kristal: atom-atom yang tersusun dalam pola yang berulang miliaran kali ke segala arah. Polanya, lebih daripada atom-atomnya sendiri, menentukan sebagian besar perilaku material.</p>
      <p>Gambar menunjukkan bagian terkecil tembaga yang berulang, yaitu <b>sel satuan</b>nya: kubus dengan satu atom di setiap sudut dan satu atom di tengah setiap muka (merah). Kecilkan atom menjadi titik dan kubusnya tampak; besarkan kembali ke ukuran sebenarnya dan atom-atom itu bersentuhan.</p>
      <p>Bab ini dimulai dengan ikatan yang menahan atom bersama, lalu membangun struktur kristal logam yang umum, menghitung seberapa rapat atom-atom itu tersusun, memprediksi massa jenis logam dari selnya saja, menamai bidang dan arah di dalam kristal, dan menunjukkan bagaimana sinar-X mengukur semuanya. Bab ini berakhir dengan zat padat nyata: banyak kristal yang tumbuh bersama, atau tidak ada kristal sama sekali.</p>`,
    cam: { target: [ST.fcc, 0, 0], az: 30, el: 20, dist: 30 }, lit: 'fcccell', look: {}, scene: 'fcc',
    fig: "Sel satuan tembaga",
  },
  {
    kicker: '1.1', title: "Ikatan dalam zat padat", sub: "tarik-menarik, tolak-menolak, dan dasar sumur energi",
    body: `
      <p class="lede">Dua atom yang berjauhan nyaris tidak saling merasakan. Jika didekatkan, keduanya tarik-menarik; jika didesak terlalu dekat, awan elektronnya tumpang tindih dan keduanya tolak-menolak. Jarak ketika keduanya seimbang adalah panjang ikatan.</p>
      <p>Gambar adalah model pasangan ion: Na<sup>+</sup> (biru) tetap, Cl<sup>−</sup> (merah) bergerak. Energinya adalah tarik-menarik ditambah tolak-menolak,</p>
      <div class="eq">${tex(String.raw`E(r) = -\frac{A}{r} + \frac{B}{r^{n}},\qquad F = -\frac{dE}{dr}`)}</div>
      <p>dengan <i>A</i> = ${M.PAIR.A} eV·nm dan <i>n</i> = ${M.PAIR.n}. Gaya netto nol di tempat kurva mendatar: pada <i>r</i><sub>0</sub> = ${M.PAIR.r0} nm, dasar sumur, pada <i>E</i><sub>0</sub> = ${f(M.E0)} eV. Kedalaman sumur adalah <b>energi ikatan</b>: sumur dalam berarti titik leleh tinggi dan material kaku; sumur yang sempit dan curam berarti modulus elastis tinggi.</p>
      <table class="data">
        <tr><th>ikatan</th><th>bagaimana</th><th>contoh</th><th>energi, arah</th></tr>
        ${M.BONDS.map(b => `<tr>${b.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}
      </table>
      <p>Setiap kelas material bertumpu pada satu jenis ikatan: logam pada ikatan logam, keramik pada ikatan ion dan kovalen, polimer pada ikatan kovalen di sepanjang setiap rantai dan ikatan sekunder antarrantai.</p>`,
    cam: { target: [ST.bond, 1.6, 0], az: 0, el: 4, dist: 42 }, lit: 'pair', look: {}, scene: 'bond',
    fig: "Pasangan ion dan energinya",
  },
  {
    kicker: '1.2', title: "Sel satuan", sub: "tiga kubus yang membangun sebagian besar logam",
    body: `
      <p class="lede"><b>Kristal</b> adalah atom-atom pada <b>kisi</b>, yaitu pola yang berulang dalam tiga dimensi. <b>Sel satuan</b> adalah kotak terkecil yang, jika ditumpuk muka ke muka, membangun kembali seluruh kristal. Sebagian besar logam mengambil salah satu dari tiga struktur sederhana.</p>
      <table class="data">
        <tr><th>struktur</th><th>atom per sel</th><th>bilangan koordinasi</th><th>contoh</th></tr>
        <tr><td>kubik sederhana (SC)</td><td>${C.sc.n}</td><td>${C.sc.cn}</td><td>hanya polonium</td></tr>
        <tr><td>kubik berpusat badan (BCC)</td><td>${C.bcc.n}</td><td>${C.bcc.cn}</td><td>besi (α), kromium, tungsten</td></tr>
        <tr><td>kubik berpusat muka (FCC)</td><td>${C.fcc.n}</td><td>${C.fcc.cn}</td><td>tembaga, aluminium, nikel, emas</td></tr>
      </table>
      <p>Menghitung atom per sel: atom sudut dipakai bersama oleh 8 sel, jadi dihitung <sup>1</sup>⁄<sub>8</sub>; atom muka (merah) oleh 2, jadi <sup>1</sup>⁄<sub>2</sub>; atom pusat badan (biru) hanya milik satu sel.</p>
      <div class="eq">${tex(String.raw`n_\text{BCC} = 8\cdot\tfrac18 + 1 = 2,\qquad n_\text{FCC} = 8\cdot\tfrac18 + 6\cdot\tfrac12 = 4`)}</div>
      <p><b>Bilangan koordinasi</b> adalah berapa banyak tetangga terdekat yang disentuh setiap atom. Tetangga lebih banyak, susunan lebih rapat.</p>`,
    cam: { target: [ST.cells, 0, 0], az: 18, el: 18, dist: 44 }, lit: 'fcc', look: {}, scene: 'cells',
    fig: "Kubik sederhana, berpusat badan, dan berpusat muka",
  },
  {
    kicker: '1.3', title: "Seberapa rapat atom tersusun", sub: "rusuk sel dari jari-jari, dan faktor kepadatan",
    body: `
      <p class="lede">Anggap atom sebagai bola keras berjari-jari <i>R</i>. Dalam setiap sel, atom bersentuhan sepanjang satu garis, dan itu menentukan rusuk sel <i>a</i>.</p>
      <p>Pada BCC atom bersentuhan sepanjang <b>diagonal ruang</b> (merah, kiri), yang melewati sudut, pusat, sudut: <span class="nowrap">√3 <i>a</i> = 4<i>R</i></span>. Pada FCC atom bersentuhan sepanjang <b>diagonal muka</b> (kanan), sudut, pusat muka, sudut: <span class="nowrap">√2 <i>a</i> = 4<i>R</i></span>.</p>
      <div class="eq">${tex(String.raw`a_\text{BCC} = \frac{4R}{\sqrt3},\qquad a_\text{FCC} = 2R\sqrt2`)}</div>
      <p><b>Faktor kepadatan atom</b> adalah fraksi sel yang diisi atom:</p>
      <div class="eq">${tex(String.raw`\text{APF} = \frac{n\cdot\frac43\pi R^3}{a^3}`)}</div>
      <p>Kubik sederhana memberikan ${f(M.APF('sc'))}, BCC ${f(M.APF('bcc'))}, FCC ${f(M.APF('fcc'))}. Tidak ada susunan bola sama besar yang melampaui ${f(M.APF('fcc'))}: FCC adalah struktur <b>padat-rapat</b>. Kepadatan itu penting melampaui geometri: bidang padat-rapat adalah bidang yang bergeser ketika logam dibengkokkan (Bab 4).</p>`,
    cam: { target: [ST.packing, 0, 0], az: 22, el: 16, dist: 38 }, lit: 'fccdiag', look: {}, scene: 'packing',
    fig: "Bola yang bersentuhan sepanjang diagonal",
  },
  {
    kicker: '1.4', title: "Massa jenis dari sel satuan", sub: "massa satu sel dibagi volume satu sel",
    body: `
      <p class="lede">Kristal adalah sel satuannya yang diulang, sehingga massa jenis kristal sama dengan massa jenis selnya: massa atom dalam satu sel dibagi volume sel.</p>
      <div class="eq">${tex(String.raw`\rho = \frac{nA}{V_C N_A}`)}</div>
      <p><i>n</i> atom per sel, <i>A</i> massa atom, <i>V<sub>C</sub></i> = <i>a</i><sup>3</sup>, <i>N<sub>A</sub></i> = ${M.NA.toExponential(3).replace('e+', ' × 10<sup>')}</sup> atom/mol.</p>
      <p><b>Contoh: tembaga.</b> FCC, <i>R</i> = ${cu[2]} nm, <i>A</i> = ${cu[3]} g/mol. Maka <i>a</i> = 2<i>R</i>√2 = ${aCu.toFixed(4)} nm = ${(aCu * 1e-7).toExponential(3).replace('e-', ' × 10<sup>−')}</sup> cm, dan</p>
      <div class="eq">${tex(String.raw`\rho = \frac{(4)(${cu[3]})}{(${(aCu * 1e-7).toExponential(3).replace('e-', '\\times10^{-')}})^3\,\text{cm}^3\,(6.022\times10^{23})} = ${f(rhoCu)}\ \text{g/cm}^3`)}</div>
      <p>Massa jenis terukurnya adalah ${cu[4]} g/cm<sup>3</sup>.</p>
      <table class="data">
        <tr><th>logam</th><th>struktur</th><th><i>R</i> (nm)</th><th>ρ prediksi</th><th>ρ terukur</th></tr>
        ${M.METALS.map(([n, k, R, A, rho]) => `<tr><td>${n}</td><td>${k.toUpperCase()}</td><td>${R}</td><td>${f(M.density(k, R, A))}</td><td>${rho}</td></tr>`).join('')}
      </table>
      <p>Selisih kecil itu nyata: kristal nyata punya kekosongan dan pengotor (Bab 2), dan jari-jari bola keras itu sendiri adalah rata-rata.</p>`,
    cam: { target: [ST.block, 0, 0], az: 28, el: 22, dist: 30 }, lit: 'onecell', look: {}, scene: 'block',
    fig: "Kristal adalah satu sel yang diulang",
  },
  {
    kicker: '1.5', title: "Susunan padat-rapat", sub: "HCP dan FCC dari lapisan yang sama",
    body: `
      <p class="lede">Letakkan bola-bola sama besar serapat mungkin di atas meja dan setiap bola menyentuh enam bola lain: <b>lapisan padat-rapat</b>, A. Lapisan berikutnya, B (biru), berada di separuh cekungan A. Lapisan ketiga punya pilihan.</p>
      <p>Di atas A lagi: <b>A B A B …</b>, struktur <b>hexagonal close-packed</b> (HCP) (kiri), dengan ${M.HCP.n} atom per sel heksagonal dan rasio tinggi terhadap lebar ideal <i>c</i>/<i>a</i> = ${M.HCP.ca.toFixed(3)}. Magnesium, titanium, seng, dan kobalt berstruktur HCP.</p>
      <p>Di atas cekungan yang tidak tertutup A: <b>A B C A B C …</b> (C berwarna merah, kanan). Itulah FCC, dilihat sepanjang diagonal ruangnya: lapisan padat-rapatnya adalah bidang {111}.</p>
      <p>Kedua susunan mengisi fraksi ruang yang sama, ${f(M.HCP_APF)}, dan keduanya memberi setiap atom ${M.HCP.cn} tetangga. Bedanya ada pada berapa banyak cara lapisan padat-rapat dapat bergeser: FCC punya empat set bidang padat-rapat, HCP hanya satu. Itulah sebagian besar alasan mengapa tembaga dan aluminium yang berstruktur FCC mudah dibengkokkan pada suhu ruang sedangkan magnesium yang berstruktur HCP lebih sulit dibentuk.</p>`,
    cam: { target: [ST.stack, 1.6, 0], az: 16, el: 24, dist: 36 }, lit: 'fccstack', look: {}, scene: 'stack',
    fig: "Menumpuk lapisan padat-rapat",
  },
  {
    kicker: '1.6', title: "Arah dan bidang", sub: "indeks Miller",
    body: `
      <p class="lede">Slip, difraksi, dan pertumbuhan semuanya terjadi sepanjang arah tertentu dan pada bidang tertentu, sehingga kristal memerlukan alamat untuk masing-masing. Alamat itu adalah <b>indeks Miller</b>, diukur dalam satuan rusuk sel.</p>
      <p><b>Sebuah arah</b> [<i>uvw</i>] (biru): kurangkan koordinat pangkal dari koordinat ujung lalu hilangkan pecahan. Dari (1, 0, 0) ke (0, 1, ½) adalah (−1, 1, ½), sehingga arahnya [2̄21]: garis atas menandai indeks negatif.</p>
      <p><b>Sebuah bidang</b> (<i>hkl</i>) (merah): baca di mana bidang memotong ketiga sumbu, ambil kebalikannya, dan hilangkan pecahan. Bidang yang sejajar dengan suatu sumbu memotongnya di ∞, sehingga indeksnya 0.</p>
      <table class="data">
        <tr><th>perpotongan</th><th>kebalikan</th><th>bidang</th></tr>
        ${M.PLANES.map(([n, ic]) => `<tr><td>${ic.map(v => v === Infinity ? '∞' : v === 0.5 ? '½' : v).join(', ')}</td><td>${M.millerOf(ic).join(', ')}</td><td>${n}</td></tr>`).join('')}
      </table>
      <p>Jika sebuah bidang melewati titik asal, geser dahulu titik asal ke sudut tetangganya. Bidang sejajar memiliki indeks yang sama: (100) adalah setiap bidang yang berjarak satu rusuk sel. Keluarga bidang yang setara ditulis dalam kurung kurawal, {111}; keluarga arah yang setara, dalam kurung siku sudut, ⟨110⟩.</p>`,
    cam: { target: [ST.miller, 0, 0], az: 34, el: 22, dist: 30 }, lit: 'plane', look: {}, scene: 'miller',
    fig: "Bidang dan arah dalam sel kubik",
  },
  {
    kicker: '1.7', title: "Difraksi sinar-X", sub: "mengukur jarak antarbidang",
    body: `
      <p class="lede">Sinar-X memiliki panjang gelombang yang mendekati jarak antarbidang atom, sepersepuluh nanometer, sehingga kristal menghamburkannya seperti kisi. Sinar yang dipantulkan dari bidang-bidang berurutan keluar dalam fase yang sama hanya pada sudut tertentu.</p>
      <p>Sinar bawah menempuh jarak lebih jauh, sebesar segmen merah: 2<i>d</i> sin θ. Ketika selisih itu merupakan bilangan bulat panjang gelombang, sinar-sinar itu menjumlah dan detektor melihat puncak. Itulah <b>hukum Bragg</b>:</p>
      <div class="eq">${tex(String.raw`n\lambda = 2d_{hkl}\sin\theta,\qquad d_{hkl} = \frac{a}{\sqrt{h^2+k^2+l^2}}\ \text{(cubic)}`)}</div>
      <p><b>Contoh.</b> α-besi (BCC, <i>a</i> = ${X.a} nm), sinar-X kobalt λ = ${X.lambda} nm, bidang (220), orde pertama:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}d_{220} &= \frac{${X.a}}{\sqrt{8}} = ${M.D220.toFixed(4)}\ \text{nm}\\ \sin\theta &= \frac{${X.lambda}}{2(${M.D220.toFixed(4)})} = ${(X.lambda / (2 * M.D220)).toFixed(4)}\\ 2\theta &= ${(2 * M.THETA).toFixed(1)}^\circ\end{aligned}`)}</div>
      <p>Difraktometer menyapu 2θ dan merekam puncak-puncaknya; sudut puncak memberikan jarak antarbidang, dan dari situ struktur dan rusuk sel. Tidak setiap bidang mendifraksi: pada BCC hanya bidang dengan <i>h</i> + <i>k</i> + <i>l</i> genap yang mendifraksi; pada FCC, hanya bidang dengan <i>h</i>, <i>k</i>, <i>l</i> semuanya ganjil atau semuanya genap.</p>`,
    cam: { target: [ST.bragg + 1.6, 0, 0], az: 0, el: 2, dist: 40 }, lit: 'extra', look: {}, scene: 'bragg',
    fig: "Pemantulan Bragg",
  },
  {
    kicker: '1.8', title: "Butir dan kaca", sub: "polikristal dan zat padat nonkristalin",
    body: `
      <p class="lede">Cor logam bukanlah satu kristal. Saat membeku, kristal mulai tumbuh di banyak titik (<b>inti</b>) dan membesar, masing-masing dengan orientasinya sendiri, sampai saling bertemu. Setiap kristal yang sudah jadi adalah <b>butir</b>; tempat dua butir bertemu adalah <b>batas butir</b>.</p>
      <p>Sebagian besar logam dan keramik rekayasa bersifat <b>polikristalin</b>. Butirnya biasanya berukuran mikrometer sampai milimeter, dan ukurannya penting: butir yang lebih kecil membuat logam lebih kuat (Bab 4). <b>Kristal tunggal</b>, yang ditumbuhkan tanpa batas butir sama sekali, dipakai di tempat batas butir akan merugikan: wafer silikon, dan bilah turbin mesin jet.</p>
      <p>Polikristal dengan butir yang berorientasi acak bersifat <b>isotropik</b>: sifatnya sama ke segala arah, meskipun setiap butir sendirian bersifat <b>anisotropik</b>.</p>
      <p>Sebagian zat padat tidak pernah mengkristal. Jika didinginkan cukup cepat, atau tersusun dari molekul yang terlalu canggung untuk tertata, zat itu mempertahankan ketidakteraturan cairan: tidak ada pola jarak jauh sama sekali (kanan). Inilah zat padat <b>nonkristalin</b> atau <b>amorf</b>: kaca jendela, sebagian besar polimer sebagian, dan kaca logam.</p>`,
    cam: { target: [ST.grains + 0.6, 0, 0], az: 0, el: 6, dist: 38 }, lit: 'grain', look: {}, scene: 'grains',
    fig: "Butir yang tumbuh, dan kaca",
  },
];

export const PLATES = {
  fcccell: { text: "Sel satuan tembaga: kubik berpusat muka. Delapan atom sudut, masing-masing dipakai bersama oleh delapan sel, dan enam atom muka (merah), masing-masing dipakai bersama oleh dua: empat atom per sel.", facts: () => [['structure', 'FCC'], ["rusuk sel a", `${aCu.toFixed(4)} nm`], ["atom per sel", `${C.fcc.n}`]] },
  ecurve: { text: "Energi potensial pasangan itu terhadap jarak pisah: tarikan (−A/r) menang di kejauhan, tolakan (B/rⁿ) menang di dekat. Gaya adalah negatif dari kemiringan.", facts: () => [['A', `${M.PAIR.A} eV·nm`], ['n', `${M.PAIR.n}`]] },
  well: { text: "Minimum: gaya netto nol, jarak pisah kesetimbangan. Kedalamannya adalah energi ikatan.", facts: () => [['r₀', `${M.PAIR.r0} nm`], ['E₀', `${f(M.E0)} eV`]] },
  pair: { text: "Na⁺ (biru) tetap dan Cl⁻ (merah) bergerak. Panah adalah gaya netto pada Cl⁻: ke dalam selama tarikan menang, ke luar ketika keduanya terdesak.", facts: s => { const r = M.bondR(M.U(s, 'bond')); return [['r', `${r.toFixed(3)} nm`], ['E', `${f(M.Epair(r))} eV`], ['force', M.Fpair(r) > 0 ? 'repulsive' : 'attractive']]; } },
  sc: { text: "Kubik sederhana: atom hanya di setiap sudut. Masing-masing menyentuh 6 tetangga. Tersusun longgar; hanya polonium yang memilikinya.", facts: () => [["atom per sel", `${C.sc.n}`], ['coordination', `${C.sc.cn}`], ['APF', f(M.APF('sc'))]] },
  bcc: { text: "Kubik berpusat badan: sudut ditambah satu atom di pusat (biru), yang menyentuh kedelapan sudut.", facts: () => [["atom per sel", `${C.bcc.n}`], ['coordination', `${C.bcc.cn}`], ['APF', f(M.APF('bcc'))]] },
  fcc: { text: "Kubik berpusat muka: sudut ditambah satu atom di setiap muka (merah). Setiap atom menyentuh 12 atom lain: padat-rapat.", facts: () => [["atom per sel", `${C.fcc.n}`], ['coordination', `${C.fcc.cn}`], ['APF', f(M.APF('fcc'))]] },
  bcchard: { text: "BCC dengan bola berukuran penuh: atom sudut tidak saling bersentuhan, hanya atom pusat yang menyentuh.", facts: () => [['a', '4R/√3'], ['APF', f(M.APF('bcc'))]] },
  bccdiag: { text: "Diagonal ruang memuat sudut, pusat, sudut: empat jari-jari, sepanjang √3·a.", facts: () => [['√3·a', '4R']] },
  fcchard: { text: "FCC dengan bola berukuran penuh: setiap atom muka menyentuh keempat sudut mukanya.", facts: () => [['a', '2R√2'], ['APF', f(M.APF('fcc'))]] },
  fccdiag: { text: "Diagonal muka memuat sudut, pusat muka, sudut: empat jari-jari, sepanjang √2·a.", facts: () => [['√2·a', '4R']] },
  block: { text: `Kristal tembaga kecil: ${4 ** 3} sel satuan. Kristal nyata selebar satu milimeter punya sekitar 10¹⁹ sel.`, facts: () => [["sel ditampilkan", `${4 ** 3}`], ["ρ prediksi", `${f(rhoCu)} g/cm³`]] },
  onecell: { text: "Satu sel satuan: massa empat atom dalam volume a³. Jika digeser sejauh rusuk sel utuh, ia mendarat di tempat yang identik: itulah yang membuatnya kristal.", facts: () => [['n', '4'], ['a³', `${(aCu ** 3).toFixed(5)} nm³`]] },
  hcp: { text: "Heksagonal padat-rapat: A B A B …, lapisan ketiga tepat di atas lapisan pertama.", facts: () => [['coordination', `${M.HCP.cn}`], ['APF', f(M.HCP_APF)], ["c/a ideal", M.HCP.ca.toFixed(3)]] },
  fccstack: { text: "Lapisan yang sama ditumpuk A B C (C berwarna merah): kubik berpusat muka, dilihat sepanjang diagonal ruang.", facts: () => [['coordination', `${C.fcc.cn}`], ['APF', f(M.APF('fcc'))], ['layers', '{111}']] },
  cube: { text: "Sel acuan: titik asal di sebuah sudut, sumbu sepanjang rusuk, setiap panjang dalam satuan rusuk sel a.", facts: () => [['units', 'a']] },
  plane: { text: "Sebuah bidang: perpotongan → kebalikan → hilangkan pecahan. Sejajar dengan sumbu berarti perpotongan ∞, indeks 0.", facts: s => { const k = M.planeAt(M.U(s, 'miller')).k; return [['plane', M.PLANES[k][0]], ['intercepts', M.PLANES[k][1].map(v => v === Infinity ? '∞' : v).join(', ')]]; } },
  dir: { text: "Sebuah arah: ujung dikurangi pangkal, diskalakan ke bilangan bulat terkecil, dalam kurung siku.", facts: s => { const k = M.planeAt(M.U(s, 'miller')).k; return [['direction', k < 3 ? M.DIRS[k][0] : '[2̄21]']]; } },
  planes: { text: "Bidang-bidang atom yang sejajar, berjarak d. Pada kristal kubik, d hanya bergantung pada a dan indeksnya.", facts: () => [["d (kubik)", 'a/√(h²+k²+l²)']] },
  rays: { text: "Sinar-X datang pada θ dan pergi pada θ, seakan dipantulkan. Setiap bidang mengirim kembali sedikit; bersama-sama sinar itu saling meniadakan kecuali jika sefase.", facts: s => [['θ', `${M.braggTh(M.U(s, 'bragg')).toFixed(1)}°`]] },
  extra: { text: "Jalur tambahan sinar bawah, 2d sin θ. Bilangan bulat panjang gelombang: sebuah puncak difraksi.", facts: s => { const th = M.braggTh(M.U(s, 'bragg')); return [["2d sin θ", `${M.pathDiff(th).toFixed(2)} λ`], ["Sudut Bragg di sini", `${M.BRAGG.theta.toFixed(0)}°`]]; } },
  intensity: { text: "Yang direkam detektor saat sudut disapu: hampir tidak ada apa-apa, lalu puncak tajam di tempat hukum Bragg berlaku.", facts: () => [["puncak pada", `θ = ${M.BRAGG.theta.toFixed(0)}°`]] },
  grains: { text: "Polikristal yang membeku: kristal tumbuh dari inti yang terpisah, setiap kisi berputar ke arahnya sendiri, sampai bertemu pada batas butir.", facts: () => [['grains', `${M.GRAINS}`]] },
  grain: { text: "Satu butir: satu kristal tunggal. Batasnya adalah tempat kisinya bertemu kisi tetangga dengan ketidakcocokan.", facts: () => [['inside', "satu orientasi"]] },
  glass: { text: "Zat padat amorf: atom pada jarak yang kira-kira tepat dari tetangganya, tetapi tanpa pola yang berulang.", facts: () => [["keteraturan jarak jauh", 'none']] },
};
