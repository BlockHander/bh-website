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
    kicker: "Bab 1", title: "Atom dan hablur", sub: "bagaimana atom berikat, dan bagaimana ia tersusun",
    body: `
      <p class="lede">Dawai kuprum, rasuk keluli dan cip silikon semuanya hablur: atom yang disusun dalam corak yang berulang berbilion kali ke setiap arah. Corak itu, lebih daripada atom itu sendiri, menentukan banyak perkara tentang bagaimana bahan berkelakuan.</p>
      <p>Rajah ialah bahagian terkecil kuprum yang berulang, <b>sel unit</b>nya: kubus dengan satu atom pada setiap sudut dan satu di tengah setiap muka (merah). Kecilkan atom menjadi titik dan kubus kelihatan; besarkan semula kepada saiz sebenar dan ia bersentuhan.</p>
      <p>Bab ini bermula dengan ikatan yang memegang atom bersama, kemudian membina struktur hablur logam yang biasa, mengira seberapa padat ia terpadat, meramal ketumpatan logam daripada selnya sahaja, menamakan satah dan arah di dalam hablur, dan menunjukkan bagaimana sinar-X mengukur semuanya. Ia berakhir dengan pepejal sebenar: banyak hablur yang tumbuh bersama, atau tiada hablur langsung.</p>`,
    cam: { target: [ST.fcc, 0, 0], az: 30, el: 20, dist: 30 }, lit: 'fcccell', look: {}, scene: 'fcc',
    fig: "Sel unit kuprum",
  },
  {
    kicker: '1.1', title: "Ikatan dalam pepejal", sub: "tarikan, tolakan, dan dasar telaga",
    body: `
      <p class="lede">Dua atom yang berjauhan hampir tidak menyedari satu sama lain. Apabila didekatkan, ia saling menarik; apabila ditekan terlalu rapat, awan elektronnya bertindih dan ia saling menolak. Jarak pemisahan tempat kedua-duanya seimbang ialah panjang ikatan.</p>
      <p>Rajah ialah model pasangan ion: Na<sup>+</sup> (biru) tetap, Cl<sup>−</sup> (merah) bergerak. Tenaganya ialah tarikan ditambah tolakan,</p>
      <div class="eq">${tex(String.raw`E(r) = -\frac{A}{r} + \frac{B}{r^{n}},\qquad F = -\frac{dE}{dr}`)}</div>
      <p>dengan <i>A</i> = ${M.PAIR.A} eV·nm dan <i>n</i> = ${M.PAIR.n}. Daya bersih ialah sifar di tempat lengkung itu rata: pada <i>r</i><sub>0</sub> = ${M.PAIR.r0} nm, dasar telaga, pada <i>E</i><sub>0</sub> = ${f(M.E0)} eV. Kedalaman telaga ialah <b>tenaga ikatan</b>: telaga dalam bermakna takat lebur yang tinggi dan bahan yang kaku; telaga yang sempit dan curam bermakna modulus kenyal yang tinggi.</p>
      <table class="data">
        <tr><th>ikatan</th><th>bagaimana</th><th>contoh</th><th>tenaga, arah</th></tr>
        ${M.BONDS.map(b => `<tr>${b.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}
      </table>
      <p>Setiap kelas bahan bergantung pada satu jenis: logam pada ikatan logam, seramik pada ikatan ion dan kovalen, polimer pada ikatan kovalen di sepanjang setiap rantai dan ikatan sekunder antara rantai.</p>`,
    cam: { target: [ST.bond, 1.6, 0], az: 0, el: 4, dist: 42 }, lit: 'pair', look: {}, scene: 'bond',
    fig: "Pasangan ion dan tenaganya",
  },
  {
    kicker: '1.2', title: "Sel unit", sub: "tiga kubus yang membina kebanyakan logam",
    body: `
      <p class="lede"><b>Hablur</b> ialah atom pada <b>kekisi</b>, corak yang berulang dalam tiga dimensi. <b>Sel unit</b> ialah kotak terkecil yang, apabila disusun muka ke muka, membina semula seluruh hablur. Kebanyakan logam mengambil salah satu daripada tiga struktur ringkas.</p>
      <table class="data">
        <tr><th>struktur</th><th>atom setiap sel</th><th>nombor koordinasi</th><th>contoh</th></tr>
        <tr><td>padu ringkas (SC)</td><td>${C.sc.n}</td><td>${C.sc.cn}</td><td>polonium sahaja</td></tr>
        <tr><td>padu berpusat jasad (BCC)</td><td>${C.bcc.n}</td><td>${C.bcc.cn}</td><td>besi (α), kromium, tungsten</td></tr>
        <tr><td>padu berpusat muka (FCC)</td><td>${C.fcc.n}</td><td>${C.fcc.cn}</td><td>kuprum, aluminium, nikel, emas</td></tr>
      </table>
      <p>Mengira atom setiap sel: atom sudut dikongsi oleh 8 sel, maka ia dikira <sup>1</sup>⁄<sub>8</sub>; atom muka (merah) oleh 2, maka <sup>1</sup>⁄<sub>2</sub>; atom pusat jasad (biru) hanya milik satu sel.</p>
      <div class="eq">${tex(String.raw`n_\text{BCC} = 8\cdot\tfrac18 + 1 = 2,\qquad n_\text{FCC} = 8\cdot\tfrac18 + 6\cdot\tfrac12 = 4`)}</div>
      <p><b>Nombor koordinasi</b> ialah bilangan jiran terdekat yang disentuh oleh setiap atom. Lebih banyak jiran, lebih padat susunan.</p>`,
    cam: { target: [ST.cells, 0, 0], az: 18, el: 18, dist: 44 }, lit: 'fcc', look: {}, scene: 'cells',
    fig: "Padu ringkas, padu berpusat jasad dan padu berpusat muka",
  },
  {
    kicker: '1.3', title: "Seberapa padat atom terpadat", sub: "tepi sel daripada jejari, dan faktor pemadatan",
    body: `
      <p class="lede">Anggap atom sebagai sfera keras berjejari <i>R</i>. Dalam setiap sel, ia bersentuhan di sepanjang satu garis, dan itu menetapkan tepi sel <i>a</i>.</p>
      <p>Dalam BCC atom bersentuhan di sepanjang <b>pepenjuru jasad</b> (merah, kiri), yang bermula dari sudut, pusat, sudut: <span class="nowrap">√3 <i>a</i> = 4<i>R</i></span>. Dalam FCC ia bersentuhan di sepanjang <b>pepenjuru muka</b> (kanan), sudut, pusat muka, sudut: <span class="nowrap">√2 <i>a</i> = 4<i>R</i></span>.</p>
      <div class="eq">${tex(String.raw`a_\text{BCC} = \frac{4R}{\sqrt3},\qquad a_\text{FCC} = 2R\sqrt2`)}</div>
      <p><b>Faktor pemadatan atom</b> ialah pecahan sel yang diisi oleh atom:</p>
      <div class="eq">${tex(String.raw`\text{APF} = \frac{n\cdot\frac43\pi R^3}{a^3}`)}</div>
      <p>Padu ringkas memberikan ${f(M.APF('sc'))}, BCC ${f(M.APF('bcc'))}, FCC ${f(M.APF('fcc'))}. Tiada susunan sfera sama saiz yang melebihi ${f(M.APF('fcc'))}: FCC ialah struktur <b>padat</b>. Pemadatan penting melangkaui geometri: satah padat ialah satah yang menggelongsor apabila logam dibengkokkan (Bab 4).</p>`,
    cam: { target: [ST.packing, 0, 0], az: 22, el: 16, dist: 38 }, lit: 'fccdiag', look: {}, scene: 'packing',
    fig: "Sfera bersentuhan di sepanjang pepenjuru",
  },
  {
    kicker: '1.4', title: "Ketumpatan daripada sel unit", sub: "jisim satu sel dibahagi isi padu satu sel",
    body: `
      <p class="lede">Hablur ialah sel unitnya yang diulang, maka ketumpatan hablur ialah ketumpatan sel: jisim atom dalam satu sel dibahagi isi padu sel.</p>
      <div class="eq">${tex(String.raw`\rho = \frac{nA}{V_C N_A}`)}</div>
      <p><i>n</i> atom setiap sel, <i>A</i> berat atom, <i>V<sub>C</sub></i> = <i>a</i><sup>3</sup>, <i>N<sub>A</sub></i> = ${M.NA.toExponential(3).replace('e+', ' × 10<sup>')}</sup> atom/mol.</p>
      <p><b>Contoh: kuprum.</b> FCC, <i>R</i> = ${cu[2]} nm, <i>A</i> = ${cu[3]} g/mol. Maka <i>a</i> = 2<i>R</i>√2 = ${aCu.toFixed(4)} nm = ${(aCu * 1e-7).toExponential(3).replace('e-', ' × 10<sup>−')}</sup> cm, dan</p>
      <div class="eq">${tex(String.raw`\rho = \frac{(4)(${cu[3]})}{(${(aCu * 1e-7).toExponential(3).replace('e-', '\\times10^{-')}})^3\,\text{cm}^3\,(6.022\times10^{23})} = ${f(rhoCu)}\ \text{g/cm}^3`)}</div>
      <p>Ketumpatan yang diukur ialah ${cu[4]} g/cm<sup>3</sup>.</p>
      <table class="data">
        <tr><th>logam</th><th>struktur</th><th><i>R</i> (nm)</th><th>ρ diramalkan</th><th>ρ diukur</th></tr>
        ${M.METALS.map(([n, k, R, A, rho]) => `<tr><td>${n}</td><td>${k.toUpperCase()}</td><td>${R}</td><td>${f(M.density(k, R, A))}</td><td>${rho}</td></tr>`).join('')}
      </table>
      <p>Jurang kecil itu nyata: hablur sebenar mempunyai kekosongan dan bendasing (Bab 2), dan jejari sfera keras itu sendiri ialah purata.</p>`,
    cam: { target: [ST.block, 0, 0], az: 28, el: 22, dist: 30 }, lit: 'onecell', look: {}, scene: 'block',
    fig: "Hablur ialah satu sel yang diulang",
  },
  {
    kicker: '1.5', title: "Susunan padat", sub: "HCP dan FCC daripada lapisan yang sama",
    body: `
      <p class="lede">Letakkan sfera sama saiz serapat mungkin di atas meja dan setiap satu menyentuh enam yang lain: <b>lapisan padat</b>, A. Lapisan seterusnya, B (biru), terletak dalam separuh lekuk A. Lapisan ketiga mempunyai pilihan.</p>
      <p>Di atas A semula: <b>A B A B …</b>, struktur <b>padat heksagon</b> (HCP) (kiri), dengan ${M.HCP.n} atom setiap sel heksagon dan nisbah ketinggian-kepada-lebar unggul <i>c</i>/<i>a</i> = ${M.HCP.ca.toFixed(3)}. Magnesium, titanium, zink dan kobalt ialah HCP.</p>
      <p>Di atas lekuk yang tidak ditutupi A: <b>A B C A B C …</b> (C berwarna merah, kanan). Itulah FCC, dilihat di sepanjang pepenjuru jasadnya: lapisan padatnya ialah satah {111}.</p>
      <p>Kedua-dua susunan mengisi pecahan ruang yang sama, ${f(M.HCP_APF)}, dan kedua-duanya memberi setiap atom ${M.HCP.cn} jiran. Perbezaannya ialah dalam berapa banyak cara lapisan padat boleh menggelongsor: FCC mempunyai empat set satah padat, HCP hanya satu. Itulah sebahagian besar sebab kuprum dan aluminium FCC mudah dibengkokkan pada suhu bilik dan magnesium HCP lebih sukar dibentuk.</p>`,
    cam: { target: [ST.stack, 1.6, 0], az: 16, el: 24, dist: 36 }, lit: 'fccstack', look: {}, scene: 'stack',
    fig: "Menyusun lapisan padat",
  },
  {
    kicker: '1.6', title: "Arah dan satah", sub: "Indeks Miller",
    body: `
      <p class="lede">Gelinciran, pembelauan dan pertumbuhan semuanya berlaku di sepanjang arah tertentu dan pada satah tertentu, maka hablur memerlukan alamat bagi setiap satu. Alamat itu ialah <b>indeks Miller</b>, diukur dalam unit tepi sel.</p>
      <p><b>Satu arah</b> [<i>uvw</i>] (biru): tolak koordinat ekor daripada koordinat kepala dan hapuskan pecahan. Dari (1, 0, 0) ke (0, 1, ½) ialah (−1, 1, ½), maka arahnya ialah [2̄21]: garis di atas menandakan indeks negatif.</p>
      <p><b>Satu satah</b> (<i>hkl</i>) (merah): baca di mana ia memotong tiga paksi, ambil salingan, dan hapuskan pecahan. Satah yang selari dengan paksi memotongnya pada ∞, memberikan indeks 0.</p>
      <table class="data">
        <tr><th>pintasan</th><th>salingan</th><th>satah</th></tr>
        ${M.PLANES.map(([n, ic]) => `<tr><td>${ic.map(v => v === Infinity ? '∞' : v === 0.5 ? '½' : v).join(', ')}</td><td>${M.millerOf(ic).join(', ')}</td><td>${n}</td></tr>`).join('')}
      </table>
      <p>Jika satah melalui asalan, alihkan asalan ke sudut berhampiran dahulu. Satah selari berkongsi indeks: (100) ialah setiap satah yang berjarak satu tepi sel. Keluarga satah setara ditulis dalam kurungan kerinting, {111}; arah setara, dalam kurungan sudut, ⟨110⟩.</p>`,
    cam: { target: [ST.miller, 0, 0], az: 34, el: 22, dist: 30 }, lit: 'plane', look: {}, scene: 'miller',
    fig: "Satah dan arah dalam sel padu",
  },
  {
    kicker: '1.7', title: "Pembelauan sinar-X", sub: "mengukur jarak antara satah",
    body: `
      <p class="lede">Sinar-X mempunyai panjang gelombang hampir sama dengan jarak antara satah atom, sepersepuluh nanometer, maka hablur menyerakkannya seperti parut. Sinar yang memantul daripada satah berturutan keluar dalam fasa hanya pada sudut tertentu.</p>
      <p>Sinar bawah menempuh jarak lebih jauh, sebanyak segmen merah: 2<i>d</i> sin θ. Apabila ia ialah bilangan bulat panjang gelombang, sinar bergabung dan pengesan melihat puncak. Itulah <b>hukum Bragg</b>:</p>
      <div class="eq">${tex(String.raw`n\lambda = 2d_{hkl}\sin\theta,\qquad d_{hkl} = \frac{a}{\sqrt{h^2+k^2+l^2}}\ \text{(cubic)}`)}</div>
      <p><b>Contoh.</b> α-besi (BCC, <i>a</i> = ${X.a} nm), sinar-X kobalt λ = ${X.lambda} nm, satah (220), peringkat pertama:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}d_{220} &= \frac{${X.a}}{\sqrt{8}} = ${M.D220.toFixed(4)}\ \text{nm}\\ \sin\theta &= \frac{${X.lambda}}{2(${M.D220.toFixed(4)})} = ${(X.lambda / (2 * M.D220)).toFixed(4)}\\ 2\theta &= ${(2 * M.THETA).toFixed(1)}^\circ\end{aligned}`)}</div>
      <p>Difraktometer menyapu 2θ dan merekod puncak; sudutnya memberikan jarak antara satah, dan daripadanya struktur dan tepi sel. Tidak semua satah membelau: dalam BCC hanya satah dengan <i>h</i> + <i>k</i> + <i>l</i> genap yang membelau; dalam FCC, hanya yang <i>h</i>, <i>k</i>, <i>l</i>-nya semua ganjil atau semua genap.</p>`,
    cam: { target: [ST.bragg + 1.6, 0, 0], az: 0, el: 2, dist: 40 }, lit: 'extra', look: {}, scene: 'bragg',
    fig: "Pantulan Bragg",
  },
  {
    kicker: '1.8', title: "Butir dan kaca", sub: "polihablur dan pepejal tak berhablur",
    body: `
      <p class="lede">Tuangan logam bukan satu hablur. Apabila ia memejal, hablur bermula pada banyak titik (<b>nukleus</b>) dan tumbuh, masing-masing dengan orientasinya sendiri, sehingga bertembung antara satu sama lain. Setiap hablur yang siap ialah <b>butir</b>; tempat dua butir bertemu ialah <b>sempadan butir</b>.</p>
      <p>Kebanyakan logam dan seramik kejuruteraan ialah <b>polihablur</b>. Butir biasanya berukuran mikrometer hingga milimeter, dan saiznya penting: butir yang lebih kecil menghasilkan logam yang lebih kuat (Bab 4). <b>Hablur tunggal</b>, ditumbuhkan tanpa sebarang sempadan, digunakan di tempat sempadan akan merugikan: wafer silikon, dan bilah turbin enjin jet.</p>
      <p>Polihablur butir yang berorientasi rawak ialah <b>isotropik</b>: sifat yang sama ke setiap arah, walaupun setiap butir secara bersendirian <b>anisotropik</b>.</p>
      <p>Sesetengah pepejal tidak pernah menghablur. Disejukkan dengan cukup pantas, atau terdiri daripada molekul yang terlalu janggal untuk tersusun, ia mengekalkan ketidakteraturan cecair: tiada corak jarak jauh langsung (kanan). Ini ialah pepejal <b>tak berhablur</b> atau <b>amorf</b>: kaca tingkap, kebanyakan polimer sebahagiannya, dan kaca logam.</p>`,
    cam: { target: [ST.grains + 0.6, 0, 0], az: 0, el: 6, dist: 38 }, lit: 'grain', look: {}, scene: 'grains',
    fig: "Butir yang tumbuh, dan kaca",
  },
];

export const PLATES = {
  fcccell: { text: "Sel unit kuprum: padu berpusat muka. Lapan atom sudut, masing-masing dikongsi oleh lapan sel, dan enam atom muka (merah), masing-masing dikongsi oleh dua: empat atom setiap sel.", facts: () => [['structure', 'FCC'], ["tepi sel a", `${aCu.toFixed(4)} nm`], ["atom setiap sel", `${C.fcc.n}`]] },
  ecurve: { text: "Tenaga keupayaan pasangan melawan pemisahan: tarikan (−A/r) menang di jauh, tolakan (B/rⁿ) menang di dekat. Daya ialah negatif cerun.", facts: () => [['A', `${M.PAIR.A} eV·nm`], ['n', `${M.PAIR.n}`]] },
  well: { text: "Minimum: daya bersih sifar, pemisahan keseimbangan. Kedalamannya ialah tenaga ikatan.", facts: () => [['r₀', `${M.PAIR.r0} nm`], ['E₀', `${f(M.E0)} eV`]] },
  pair: { text: "Na⁺ (biru) tetap dan Cl⁻ (merah) bergerak. Anak panah ialah daya bersih pada Cl⁻: ke dalam apabila tarikan menang, ke luar apabila ia dihimpit.", facts: s => { const r = M.bondR(M.U(s, 'bond')); return [['r', `${r.toFixed(3)} nm`], ['E', `${f(M.Epair(r))} eV`], ['force', M.Fpair(r) > 0 ? 'repulsive' : 'attractive']]; } },
  sc: { text: "Padu ringkas: satu atom pada setiap sudut sahaja. Setiap satu menyentuh 6 jiran. Susunan longgar; hanya polonium mempunyainya.", facts: () => [["atom setiap sel", `${C.sc.n}`], ['coordination', `${C.sc.cn}`], ['APF', f(M.APF('sc'))]] },
  bcc: { text: "Padu berpusat jasad: sudut ditambah satu atom di tengah (biru), yang menyentuh kesemua lapan sudut.", facts: () => [["atom setiap sel", `${C.bcc.n}`], ['coordination', `${C.bcc.cn}`], ['APF', f(M.APF('bcc'))]] },
  fcc: { text: "Padu berpusat muka: sudut ditambah satu atom pada setiap muka (merah). Setiap atom menyentuh 12 yang lain: padat.", facts: () => [["atom setiap sel", `${C.fcc.n}`], ['coordination', `${C.fcc.cn}`], ['APF', f(M.APF('fcc'))]] },
  bcchard: { text: "BCC dengan sfera bersaiz penuh: atom sudut tidak bersentuhan antara satu sama lain, hanya dengan atom tengah.", facts: () => [['a', '4R/√3'], ['APF', f(M.APF('bcc'))]] },
  bccdiag: { text: "Pepenjuru jasad mengandungi sudut, pusat, sudut: empat jejari, panjangnya √3·a.", facts: () => [['√3·a', '4R']] },
  fcchard: { text: "FCC dengan sfera bersaiz penuh: setiap atom muka menyentuh empat sudut mukanya.", facts: () => [['a', '2R√2'], ['APF', f(M.APF('fcc'))]] },
  fccdiag: { text: "Pepenjuru muka mengandungi sudut, pusat muka, sudut: empat jejari, panjangnya √2·a.", facts: () => [['√2·a', '4R']] },
  block: { text: `Hablur kuprum yang kecil: ${4 ** 3} sel unit. Hablur sebenar sebesar satu milimeter mempunyai kira-kira 10¹⁹ daripadanya.`, facts: () => [["sel dipaparkan", `${4 ** 3}`], ["ρ diramalkan", `${f(rhoCu)} g/cm³`]] },
  onecell: { text: "Satu sel unit: jisim empat atom dalam isi padu a³. Dialihkan sebanyak tepi sel yang penuh, ia mendarat di tempat yang serupa: itulah yang menjadikannya hablur.", facts: () => [['n', '4'], ['a³', `${(aCu ** 3).toFixed(5)} nm³`]] },
  hcp: { text: "Padat heksagon: A B A B …, lapisan ketiga tepat di atas yang pertama.", facts: () => [['coordination', `${M.HCP.cn}`], ['APF', f(M.HCP_APF)], ["c/a unggul", M.HCP.ca.toFixed(3)]] },
  fccstack: { text: "Lapisan yang sama disusun A B C (C berwarna merah): padu berpusat muka, dilihat di sepanjang pepenjuru jasad.", facts: () => [['coordination', `${C.fcc.cn}`], ['APF', f(M.APF('fcc'))], ['layers', '{111}']] },
  cube: { text: "Sel rujukan: asalan pada satu sudut, paksi di sepanjang tepi, setiap panjang dalam unit tepi sel a.", facts: () => [['units', 'a']] },
  plane: { text: "Satu satah: pintasan → salingan → hapuskan pecahan. Selari dengan paksi bermaksud pintasan ∞, indeks 0.", facts: s => { const k = M.planeAt(M.U(s, 'miller')).k; return [['plane', M.PLANES[k][0]], ['intercepts', M.PLANES[k][1].map(v => v === Infinity ? '∞' : v).join(', ')]]; } },
  dir: { text: "Satu arah: kepala tolak ekor, diskalakan kepada integer terkecil, dalam kurungan siku.", facts: s => { const k = M.planeAt(M.U(s, 'miller')).k; return [['direction', k < 3 ? M.DIRS[k][0] : '[2̄21]']]; } },
  planes: { text: "Satah atom selari, berjarak d. Dalam hablur padu, d hanya bergantung pada a dan indeks.", facts: () => [["d (padu)", 'a/√(h²+k²+l²)']] },
  rays: { text: "Sinar-X masuk pada θ dan keluar pada θ, seolah-olah dipantulkan. Setiap satah menghantar balik sedikit; bersama-sama ia saling membatalkan melainkan dalam fasa.", facts: s => [['θ', `${M.braggTh(M.U(s, 'bragg')).toFixed(1)}°`]] },
  extra: { text: "Laluan tambahan sinar bawah, 2d sin θ. Bilangan bulat panjang gelombang: satu puncak pembelauan.", facts: s => { const th = M.braggTh(M.U(s, 'bragg')); return [["2d sin θ", `${M.pathDiff(th).toFixed(2)} λ`], ["Sudut Bragg di sini", `${M.BRAGG.theta.toFixed(0)}°`]]; } },
  intensity: { text: "Apa yang direkod pengesan apabila sudut menyapu: hampir tiada apa-apa, kemudian puncak tajam di tempat hukum Bragg berlaku.", facts: () => [["puncak pada", `θ = ${M.BRAGG.theta.toFixed(0)}°`]] },
  grains: { text: "Polihablur memejal: hablur tumbuh daripada nukleus yang berasingan, setiap kekisi berpusing ke arahnya sendiri, sehingga bertemu pada sempadan butir.", facts: () => [['grains', `${M.GRAINS}`]] },
  grain: { text: "Satu butir: hablur tunggal. Sempadannya ialah tempat kekisinya bertemu kekisi jiran dengan ketakpadanan.", facts: () => [['inside', "satu orientasi"]] },
  glass: { text: "Pepejal amorf: atom pada jarak yang hampir betul daripada jirannya, tetapi tiada corak berulang.", facts: () => [["susunan jarak jauh", 'none']] },
};
