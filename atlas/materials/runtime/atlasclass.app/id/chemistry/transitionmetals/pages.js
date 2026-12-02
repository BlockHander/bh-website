// The chapter, page by page (IB Chemistry Structure 3.1, HL: transition elements): text on the left, and for the figure
// on the right the camera, the one lit thing and what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 0) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const P = el => M.P3.find(p => p.el === el), D = el => M.DROW.find(d => d.el === el);
const H2O = M.CR[1], NH3 = M.CR[2];
const sci = (x, n = 3) => { const e = Math.floor(Math.log10(Math.abs(x))), m = x / 10 ** e; return `${m.toFixed(n - 1)} \\times 10^{${e}}`; };
const E575 = M.H_PLANCK * M.C_LIGHT / (H2O.nm * 1e-9);

export const PAGES = [
  {
    kicker: "Bab 12", title: "Unsur transisi", sub: "subtingkat, kompleks, dan warna",
    body: `
      <p class="lede">Unsur transisi adalah logam blok d yang atom atau ionnya memiliki subtingkat d yang terisi sebagian. Ciri tunggal itu menjelaskan mengapa mereka memiliki beberapa bilangan oksidasi, membentuk ion kompleks, membuat senyawa berwarna, dan sering bersifat magnetik.</p>
      <p>Pada gambar, ion tembaga(II) mengumpulkan enam molekul air, yang masing-masing menyumbangkan sepasang elektron kepadanya. Lalu empat ion klorida menggantikan tempatnya, kemudian ion perak memegang dua molekul amonia: tiga ion kompleks, tiga bentuk.</p>
      <p>Bab ini, untuk IB Chemistry tingkat lanjut (HL), dimulai dengan bukti adanya subtingkat dari energi ionisasi pertama, lalu menelusuri baris pertama blok d: konfigurasi elektronnya, bilangan oksidasinya, ion kompleksnya, mengapa kompleks itu berwarna, dan mengapa sebagian di antaranya tertarik ke medan magnet.</p>`,
    cam: { target: [ST.cplx, 0.1, 0], az: 24, el: 14, dist: 19 }, lit: 'coordBonds', look: {}, scene: 'cplx',
    fig: "Tiga ion kompleks",
  },
  {
    kicker: "Struktur 3.1 · IB Chemistry HL", title: "Penurunan energi ionisasi", sub: "bukti adanya subtingkat",
    body: `
      <p class="lede">Sepanjang periode 3 energi ionisasi pertama naik, karena muatan inti bertambah sementara elektron yang dilepas berada pada kulit yang sama. Namun ia turun dua kali: dari magnesium ke aluminium, dan dari fosfor ke belerang.</p>
      <p><b>Mg → Al</b> (${P("Mg").ie} → ${P('Al').ie} kJ mol<sup>−1</sup>, turun ${M.DIPS.Al}). Elektron terluar magnesium adalah 3s<sup>2</sup>; elektron pertama aluminium yang dilepas adalah 3p<sup>1</sup>. Subtingkat 3p energinya lebih tinggi daripada 3s, dan elektron 3p sebagian terlindung oleh elektron 3s, sehingga lebih mudah dilepas.</p>
      <p><b>P → S</b> (${P('P').ie} → ${P('S').ie} kJ mol<sup>−1</sup>, turun ${M.DIPS.S}). Fosfor memiliki 3p<sup>3</sup>, satu elektron pada tiap orbital 3p. Elektron 3p keempat belerang harus berpasangan dalam orbital yang sudah terisi. Tolakan antara elektron yang berpasangan membuatnya lebih mudah dilepas.</p>
      <p>Kedua penurunan itu tidak akan terjadi jika kulit hanyalah satu tingkat energi. Keduanya adalah bukti bahwa tiap kulit terbagi menjadi <b>subtingkat</b> (s, p, d…) dan bahwa tiap subtingkat adalah sekumpulan orbital yang masing-masing menampung dua elektron. Pola yang sama muncul pada periode 2, dari Be ke B dan dari N ke O.</p>`,
    cam: { target: [ST.ie, 0.2, 0], az: 0, el: 6, dist: 28 }, lit: 'dips', look: {}, scene: 'ie',
    fig: "Periode 3: naik, dengan dua penurunan",
  },
  {
    kicker: "Struktur 3.1 · IB Chemistry HL", title: "Baris pertama blok d", sub: "3d terisi setelah 4s",
    body: `
      <p class="lede">Dari skandium (<i>Z</i> = 21) sampai seng (<i>Z</i> = 30), elektron masuk ke subtingkat 3d, setelah 4s terisi penuh: [Ar] 3d<sup>1</sup> 4s<sup>2</sup> untuk Sc hingga [Ar] 3d<sup>10</sup> 4s<sup>2</sup> untuk Zn.</p>
      <p>Dua atom menyimpang dari pola ini. Kromium adalah ${M.config(D("Cr"))}, bukan 3d<sup>4</sup> 4s<sup>2</sup>, dan tembaga adalah ${M.config(D("Cu"))}, bukan 3d<sup>9</sup> 4s<sup>2</sup>. Subtingkat 3d yang setengah penuh atau penuh, dengan energi 3d dan 4s yang sangat berdekatan, menghasilkan susunan berenergi lebih rendah.</p>
      <p>Ketika atom-atom ini membentuk ion, <b>elektron 4s dilepas lebih dulu</b>, karena begitu 3d terisi, 4s adalah subtingkat terluar yang berenergi lebih tinggi:</p>
      <div class="eq">${tex(String.raw`\text{Fe: [Ar]}\,3d^6\,4s^2 \;\rightarrow\; \text{Fe}^{2+}\text{: [Ar]}\,3d^6 \;\rightarrow\; \text{Fe}^{3+}\text{: [Ar]}\,3d^5`)}</div>
      <p>Jadi ion-ion baris pertama hanya berbeda dalam jumlah elektron 3d-nya, dan jumlah itu, d<sup><i>n</i></sup>, menentukan warna dan sifat magnetnya.</p>`,
    cam: { target: [ST.dblock, -0.4, 0], az: 0, el: 6, dist: 24 }, lit: 'dBoxes', look: {}, scene: 'dblock',
    fig: "Skandium hingga seng",
  },
  {
    kicker: "Struktur 3.1 · IB Chemistry HL", title: "Apa yang membuat unsur transisi", sub: "subtingkat d yang tidak penuh",
    body: `
      <p class="lede"><b>Unsur transisi</b> memiliki subtingkat d yang tidak penuh pada atomnya atau pada salah satu ionnya yang umum.</p>
      <p>Skandium (3d<sup>1</sup>) memenuhi syarat melalui atomnya, meskipun satu-satunya ionnya, Sc<sup>3+</sup>, tidak memiliki elektron d. Seng tidak: atomnya 3d<sup>10</sup> 4s<sup>2</sup> dan satu-satunya ionnya, Zn<sup>2+</sup>, adalah 3d<sup>10</sup>. Senyawa seng berwarna putih, dan seng hanya memiliki satu bilangan oksidasi.</p>
      <p>Subtingkat d yang tidak penuh memberi sifat-sifat khas:</p>
      <ul><li><b>bilangan oksidasi yang bervariasi</b> (halaman berikutnya);</li>
      <li><b>ion kompleks</b>, dengan ligan yang terikat pada ion logam;</li>
      <li><b>senyawa berwarna</b>, dari transisi elektron antara orbital d yang terbelah;</li>
      <li><b>aktivitas katalitik</b>: Fe pada proses Haber, V<sub>2</sub>O<sub>5</sub> pada proses kontak, Ni pada hidrogenasi, MnO<sub>2</sub> yang menguraikan H<sub>2</sub>O<sub>2</sub>;</li>
      <li><b>sifat magnetik</b>, dari elektron d yang tak berpasangan.</li></ul>
      <p>Seperti logam lain, mereka juga rapat, keras, dan bertitik leleh tinggi, dengan elektron terdelokalisasi dari 4s maupun 3d.</p>`,
    cam: { target: [ST.dblock + 1.0, -0.8, 0], az: 0, el: 6, dist: 20 }, lit: 'zinc', look: {}, scene: 'dblock',
    fig: "Seng, sebuah pengecualian",
  },
  {
    kicker: "Struktur 3.1 · IB Chemistry HL", title: "Bilangan oksidasi yang bervariasi", sub: "elektron 4s dan 3d, energinya berdekatan",
    body: `
      <p class="lede">Subtingkat 4s dan 3d berdekatan dalam energi, sehingga unsur transisi dapat melepas jumlah elektron yang berbeda untuk membentuk ion atau senyawa yang stabil: ia memiliki beberapa bilangan oksidasi.</p>
      <p>Semuanya menunjukkan +2, dari pelepasan dua elektron 4s (kecuali skandium, yang selalu +3). Dari skandium sampai mangan, bilangan oksidasi tertinggi sama dengan jumlah total elektron 4s dan 3d: Sc +3, Ti +4, V +5, Cr +6, Mn +7. Setelah mangan, muatan inti yang meningkat menahan elektron 3d lebih erat, dan keadaan tertinggi yang umum menurun.</p>
      <p>Bilangan oksidasi tinggi biasanya muncul pada oksida dan oksianion, tempat logam terikat pada oksigen: Mn adalah +7 dalam MnO<sub>4</sub><sup>−</sup> dan Cr adalah +6 dalam Cr<sub>2</sub>O<sub>7</sub><sup>2−</sup>.</p>
      <p><b>Contoh.</b> Dalam KMnO<sub>4</sub>: K adalah +1 dan tiap O adalah −2, sehingga</p>
      <div class="eq">${tex(String.raw`+1 + x + 4(-2) = 0 \quad\Rightarrow\quad x = +7`)}</div>`,
    cam: { target: [ST.ox, 0, 0], az: 0, el: 6, dist: 27 }, lit: 'oxMarker', look: {}, scene: 'ox',
    fig: "Bilangan oksidasi, Sc hingga Zn",
  },
  {
    kicker: "Struktur 3.1 · IB Chemistry HL", title: "Ion kompleks", sub: "ligan dan ikatan koordinasi",
    body: `
      <p class="lede"><b>Ion kompleks</b> adalah ion logam pusat yang terikat pada molekul atau ion di sekitarnya yang disebut <b>ligan</b>. Setiap ligan memiliki pasangan elektron bebas, yang disumbangkannya ke orbital kosong ion logam, membentuk <b>ikatan koordinasi</b> (ikatan kovalen datif).</p>
      <p>Ligan adalah basa Lewis dan ion logam adalah asam Lewis. Ligan yang umum: H<sub>2</sub>O, NH<sub>3</sub>, Cl<sup>−</sup>, OH<sup>−</sup>, CN<sup>−</sup>.</p>
      <p><b>Bilangan koordinasi</b> adalah jumlah ikatan koordinasi pada ion logam. Ia menentukan bentuk: 6 oktahedral, seperti pada [Cu(H<sub>2</sub>O)<sub>6</sub>]<sup>2+</sup>; 4 tetrahedral atau segiempat planar, seperti pada [CuCl<sub>4</sub>]<sup>2−</sup>; 2 linear, seperti pada [Ag(NH<sub>3</sub>)<sub>2</sub>]<sup>+</sup>.</p>
      <p>Muatan suatu kompleks adalah muatan ion logam ditambah muatan ligan-liganya. <b>Contoh.</b> [Fe(CN)<sub>6</sub>]<sup>3−</sup>:</p>
      <div class="eq">${tex(String.raw`x + 6(-1) = -3 \quad\Rightarrow\quad x = +3`)}</div>
      <p>Jadi ia mengandung besi(III). Dalam [CuCl<sub>4</sub>]<sup>2−</sup>, ${M.CPLX[1].charge} = <i>x</i> + 4(−1), sehingga tembaga adalah +${M.oxOf(M.CPLX[1])}, seperti dalam [Cu(H<sub>2</sub>O)<sub>6</sub>]<sup>2+</sup>, tempat ligan air bersifat netral.</p>`,
    cam: { target: [ST.cplx, 0.1, 0], az: 24, el: 14, dist: 19 }, lit: 'metalIon', look: {}, scene: 'cplx',
    fig: "Ligan masuk, ligan keluar",
  },
  {
    kicker: "Struktur 3.1 · IB Chemistry HL", title: "Pemisahan orbital d", sub: "ligan membentuk dua tingkat energi",
    body: `
      <p class="lede">Pada ion bebas, kelima orbital d memiliki energi yang sama. Pada kompleks, pasangan elektron ligan menolak elektron d, dan menolak sebagian orbital lebih kuat daripada yang lain, sehingga orbital d <b>terbelah</b> menjadi dua tingkat.</p>
      <p>Pada kompleks oktahedral, dua orbital mengarah lurus ke ligan dan naik energinya; tiga mengarah di antara ligan dan turun. Celah antara kedua tingkat adalah energi pembelahan, Δ<sub>o</sub>.</p>
      <p>Jika tingkat bawah berisi elektron dan tingkat atas masih punya ruang, sebuah elektron dapat dipromosikan dengan menyerap foton yang energinya sesuai dengan celah itu: <i>E</i> = <i>hc</i>/λ. Gambar menunjukkan Cr<sup>3+</sup> (d<sup>3</sup>).</p>
      <p><b>Contoh.</b> [Cr(H<sub>2</sub>O)<sub>6</sub>]<sup>3+</sup> menyerap paling kuat pada sekitar ${f(H2O.nm)} nm:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}E &= \frac{(6.63\times10^{-34})(3.00\times10^{8})}{${f(H2O.nm)}\times10^{-9}} = ${sci(E575)}\ \text{J} \\ \Delta_o &= ${sci(E575)} \times 6.02\times10^{23} = ${f(M.kJ(H2O.nm))}\ \text{kJ mol}^{-1}\end{aligned}`)}</div>
      <p>Ion tanpa elektron d (Sc<sup>3+</sup>, d<sup>0</sup>) atau dengan subtingkat d yang penuh (Zn<sup>2+</sup>, Cu<sup>+</sup>, d<sup>10</sup>) tidak dapat melakukan transisi ini, sehingga senyawanya tidak berwarna atau putih.</p>`,
    cam: { target: [ST.split - 3.2, 0, 0], az: 0, el: 6, dist: 18 }, lit: 'gap', look: {}, scene: 'split',
    fig: "Lima orbital menjadi dua tingkat",
  },
  {
    kicker: "Struktur 3.1 · IB Chemistry HL", title: "Warna kompleks", sub: "apa yang diserap, dan apa yang terlihat",
    body: `
      <p class="lede">Kompleks menyerap cahaya dengan panjang gelombang yang energinya sesuai dengan Δ<sub>o</sub>. Warna yang kita lihat adalah cahaya yang tersisa: <b>warna komplementer</b> dari warna yang diserap, yang berseberangan dengannya pada roda warna.</p>
      <p>[Cr(H<sub>2</sub>O)<sub>6</sub>]<sup>3+</sup> menyerap di dekat ${f(H2O.nm)} nm, pada warna kuning, sehingga larutannya tampak ungu. [Cr(NH<sub>3</sub>)<sub>6</sub>]<sup>3+</sup> menyerap di dekat ${f(NH3.nm)} nm, pada warna biru, sehingga tampak kuning jingga. [Cu(H<sub>2</sub>O)<sub>6</sub>]<sup>2+</sup> menyerap pada warna jingga dan merah, itulah sebabnya larutan tembaga(II) berwarna biru.</p>
      <p>Pasangan pada roda: merah dan hijau, jingga dan biru, kuning dan ungu. Pembelahan yang lebih besar berarti foton berenergi lebih tinggi, panjang gelombang yang diserap lebih pendek, dan warna yang terlihat bergeser ke sisi merah-jingga-kuning.</p>
      <p>Hanya cahaya pada rentang tampak, sekitar 400 sampai 700 nm, yang berperan dalam warna. Ketika pembelahan begitu besar sehingga serapan bergeser ke ultraviolet, seperti pada [Cr(CN)<sub>6</sub>]<sup>3−</sup> di sekitar ${f(M.CR[3].nm)} nm, hanya tepi ungu yang diserap dan senyawa tampak kuning pucat.</p>`,
    cam: { target: [ST.split + 2.5, -0.5, 0], az: 0, el: 6, dist: 18 }, lit: 'wheel', look: {}, scene: 'split',
    fig: "Diserap dan terlihat",
  },
  {
    kicker: "Struktur 3.1 · IB Chemistry HL", title: "Deret spektrokimia", sub: "apa yang menentukan besar pemisahan",
    body: `
      <p class="lede">Energi pembelahan, dan karenanya warna, bergantung pada tiga hal: logam, bilangan oksidasinya, dan ligan.</p>
      <ul><li><b>Logam:</b> muatan inti dan ukuran orbital d yang berbeda memberi pembelahan yang berbeda.</li>
      <li><b>Bilangan oksidasi:</b> muatan yang lebih tinggi menarik ligan lebih dekat, sehingga mereka menolak elektron d lebih kuat dan pembelahannya lebih besar. Kompleks Fe<sup>3+</sup> membelah lebih besar daripada kompleks Fe<sup>2+</sup> dengan ligan yang sama.</li>
      <li><b>Ligan:</b> ligan dengan rapatan muatan lebih tinggi, atau yang dapat berinteraksi lebih kuat dengan orbital d, membelahnya lebih besar.</li></ul>
      <p><b>Deret spektrokimia</b> mengurutkan ligan dari medan lemah (Δ kecil) ke medan kuat (Δ besar):</p>
      <div class="eq">${tex(String.raw`\text{I}^- < \text{Br}^- < \text{S}^{2-} < \text{Cl}^- < \text{F}^- < \text{OH}^- < \text{H}_2\text{O} < \text{SCN}^- < \text{NH}_3 < \text{CN}^- < \text{CO}`)}</div>
      <p>Gambar memberi Cr<sup>3+</sup> enam ligan dari tiap jenis secara bergiliran, menurut deret: F<sup>−</sup>, H<sub>2</sub>O, NH<sub>3</sub>, CN<sup>−</sup>. Δ<sub>o</sub> bertambah dari ${f(M.kJ(M.CR[0].nm))} menjadi ${f(M.kJ(M.CR[3].nm))} kJ mol<sup>−1</sup>, dan panjang gelombang yang diserap memendek dari sekitar ${f(M.CR[0].nm)} nm menjadi ${f(M.CR[3].nm)} nm.</p>
      <p>Menukar ligan mengubah warna: menambahkan amonia ke [Cu(H<sub>2</sub>O)<sub>6</sub>]<sup>2+</sup> yang biru menghasilkan [Cu(NH<sub>3</sub>)<sub>4</sub>(H<sub>2</sub>O)<sub>2</sub>]<sup>2+</sup> biru-ungu tua, karena NH<sub>3</sub> membelah orbital d lebih besar daripada H<sub>2</sub>O.</p>`,
    cam: { target: [ST.split - 1.3, -0.1, 0], az: 0, el: 6, dist: 29 }, lit: 'levels', look: {}, scene: 'split',
    fig: "Ligan demi ligan",
  },
  {
    kicker: "Struktur 3.1 · IB Chemistry HL", title: "Kemagnetan", sub: "elektron tidak berpasangan",
    body: `
      <p class="lede">Setiap elektron berperilaku seperti magnet kecil. Dalam sepasang, kedua spin berlawanan dan saling meniadakan. Atom atau ion dengan elektron <b>tak berpasangan</b> memiliki momen magnetik bersih.</p>
      <p>Zat <b>paramagnetik</b> memiliki elektron tak berpasangan dan tertarik ke dalam medan magnet; semakin banyak elektron tak berpasangan, semakin kuat tarikannya. Zat <b>diamagnetik</b> semua elektronnya berpasangan dan didorong lemah keluar dari medan.</p>
      <p>Untuk menghitung elektron d tak berpasangan, isi kelima orbital d satu per satu lebih dulu, baru kemudian berpasangan (kaidah Hund, untuk kompleks spin tinggi di sini). Mn<sup>2+</sup> (d<sup>5</sup>) memiliki 5 elektron tak berpasangan, yang terbanyak mungkin; Fe<sup>2+</sup> (d<sup>6</sup>) memiliki 4; Cu<sup>2+</sup> (d<sup>9</sup>) memiliki 1. Sc<sup>3+</sup> (d<sup>0</sup>) dan Zn<sup>2+</sup> (d<sup>10</sup>) tidak memiliki satu pun dan bersifat diamagnetik.</p>
      <p>Besi, kobalt, dan nikel bersifat <b>feromagnetik</b>: elektron tak berpasangan pada atom-atom yang bertetangga sejajar bersama dalam daerah yang disebut domain, sehingga logam itu dapat dimagnetkan secara permanen. Feromagnetisme dimiliki zat padat; paramagnetisme dimiliki atom atau ion yang terpisah.</p>`,
    cam: { target: [ST.magnet - 0.2, 0.4, 0], az: 0, el: 6, dist: 25 }, lit: 'sample', look: {}, scene: 'magnet',
    fig: "Tertarik oleh elektron tidak berpasangan",
  },
];

const tn = (s, k) => M.tOf(s, k);
export const PLATES = {
  ieGraph: { text: "Energi ionisasi pertama unsur-unsur periode 3, dari buku data.", facts: () => M.P3.map(p => [p.el, `${p.ie} kJ/mol`]) },
  dips: { text: "Dua penurunan: elektron 3p berenergi lebih tinggi daripada 3s (Mg → Al); elektron 3p yang berpasangan ditolak oleh pasangannya (P → S).", facts: () => [["Mg → Al", `−${M.DIPS.Al} kJ/mol`], ["P → S", `−${M.DIPS.S} kJ/mol`]] },
  ieMarker: { text: "Unsur yang sedang ditunjuk penanda.", facts: s => { const p = M.P3[M.ieNow(tn(s, 'ie'))]; return [['element', p.el], ["EI pertama", `${p.ie} kJ/mol`], ["elektron terluar", `3s${p.s > 1 ? '²' : '¹'}${p.p ? ` 3p${'¹²³⁴⁵⁶'[p.p - 1]}` : ''}`]]; } },
  ieBoxes: { text: "Orbital 3s dan 3p unsur saat ini. Elektron merah adalah yang dilepas oleh ionisasi pertamanya.", facts: () => [['3s', "satu orbital"], ['3p', "tiga orbital, terisi satu-satu terlebih dahulu"]] },
  tiles: { text: "Baris pertama blok d, dari skandium sampai seng.", facts: () => [['Z', "21 sampai 30"]] },
  dMarker: { text: "Unsur yang sedang ditunjuk penanda.", facts: s => { const d = M.DROW[M.dNow(tn(s, 'dblock'))]; return [['element', `${d.el}, Z = ${d.Z}`], ['configuration', M.config(d)]]; } },
  dBoxes: { text: "Orbital 4s dan 3d atom. Pada kromium dan tembaga, satu elektron 4s (merah) telah pindah ke 3d.", facts: s => { const d = M.DROW[M.dNow(tn(s, 'dblock'))]; return [['4s', String(d.s)], ['3d', String(d.d)]]; } },
  zinc: { text: "Seng: 3d¹⁰ dalam atom dan dalam Zn²⁺. Tidak ada subtingkat d yang tak penuh, sehingga ia bukan unsur transisi.", facts: () => [['Zn²⁺', "[Ar] 3d¹⁰"], ['compounds', 'white']] },
  oxStates: { text: "Bilangan oksidasi positif yang umum dari tiap unsur.", facts: () => M.DROW.map(d => [d.el, M.OX[d.el].map(o => `+${o}`).join(', ')]) },
  oxMax: { text: "Keadaan tertinggi yang umum: naik satu pada tiap langkah hingga +7 pada mangan, yang memakai ketujuh elektron 4s dan 3d, lalu turun.", facts: () => [["Mn", "+7 dalam MnO₄⁻"]] },
  oxMarker: { text: "Unsur saat ini, bilangan oksidasinya berwarna merah.", facts: s => { const d = M.DROW[M.dNow(tn(s, 'ox'))]; return [['element', d.el], ['states', M.OX[d.el].map(o => `+${o}`).join(', ')]]; } },
  metalIon: { text: "Ion logam pusat. Ia menerima pasangan elektron ke dalam orbital kosong: asam Lewis.", facts: s => { const C = M.CPLX[M.cxNow(tn(s, 'cplx'))]; return [['ion', `${C.metal}, +${M.oxOf(C)}`]]; } },
  coordBonds: { text: "Ikatan koordinasi (datif): kedua elektron pada tiap ikatan berasal dari pasangan elektron bebas ligan.", facts: s => { const C = M.CPLX[M.cxNow(tn(s, 'cplx'))]; return [["ikatan saat ini", String(C.n)]]; } },
  lig_oct: { text: "Enam ligan air, oktahedral: [Cu(H₂O)₆]²⁺.", facts: () => [["bilangan koordinasi", '6'], ['charge', "2+ (air netral)"]] },
  lig_tet: { text: "Empat ligan klorida, tetrahedral: [CuCl₄]²⁻.", facts: () => [["bilangan koordinasi", '4'], ['charge', '+2 + 4(−1) = 2−']] },
  lig_lin: { text: "Dua ligan amonia, linear: [Ag(NH₃)₂]⁺.", facts: () => [["bilangan koordinasi", '2'], ['charge', '1+']] },
  freeIon: { text: "Pada ion bebas, kelima orbital d memiliki energi yang sama.", facts: () => [] },
  levels: { text: "Pada kompleks oktahedral: tiga orbital lebih rendah (t₂g) dan dua lebih tinggi (e_g).", facts: s => { const R = M.CR[M.spNow(tn(s, 'split'))]; return [['complex', R.html.replace(/<[^>]+>/g, '')], ['ligand', R.lig]]; } },
  gap: { text: "Energi pembelahan Δo, ditentukan oleh ligan.", facts: s => { const R = M.CR[M.spNow(tn(s, 'split'))]; return [["Δo", `${M.kJ(R.nm).toFixed(0)} kJ/mol`], ['wavenumber', `${R.wn} cm⁻¹`]]; } },
  dElectrons: { text: "Cr³⁺ memiliki tiga elektron d, satu pada tiap orbital t₂g. Menyerap sebuah foton mempromosikan satu ke e_g.", facts: () => [['Cr³⁺', "[Ar] 3d³"]] },
  photon: { text: "Cahaya yang diserap: foton yang energinya sama dengan Δo.", facts: s => { const R = M.CR[M.spNow(tn(s, 'split'))]; return [['wavelength', `≈ ${R.nm.toFixed(0)} nm`], ['band', M.WHEEL[M.band(R.nm)].hue]]; } },
  wheel: { text: "Roda warna: warna yang terlihat berseberangan dengan warna yang diserap.", facts: () => M.WHEEL.map(b => [b.hue, `${b.lo}–${b.hi} nm`]) },
  solution: { text: "Larutan menampilkan warna komplementer dari cahaya yang diserap.", facts: s => { const R = M.CR[M.spNow(tn(s, 'split'))]; return [['absorbed', M.WHEEL[M.band(R.nm)].hue], ['seen', M.WHEEL[M.opposite(M.band(R.nm))].hue]]; } },
  magnetPoles: { text: "Magnet kuat. Sampel paramagnetik tertarik ke arah medan di antara kutub-kutubnya.", facts: () => [] },
  sample: { text: "Sampel senyawa ion itu, digantung pada benang: semakin banyak elektron tak berpasangan, semakin kuat tarikannya.", facts: s => { const I = M.IONS[M.mgNow(tn(s, 'magnet'))]; return [['ion', I.ion], ['unpaired', String(M.unpaired(I.d))]]; } },
  magBoxes: { text: "Kelima orbital 3d ion itu, diisi satu per satu sebelum ada yang berpasangan.", facts: s => { const I = M.IONS[M.mgNow(tn(s, 'magnet'))]; return [["elektron d", String(I.d)], ['unpaired', String(M.unpaired(I.d))]]; } },
};
