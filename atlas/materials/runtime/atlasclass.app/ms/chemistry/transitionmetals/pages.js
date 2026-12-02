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
    kicker: "Bab 12", title: "Unsur peralihan", sub: "subperingkat, kompleks dan warna",
    body: `
      <p class="lede">Unsur peralihan ialah logam blok d yang atom atau ionnya mempunyai subaras d yang separa terisi. Satu ciri itu menjelaskan mengapa ia mempunyai beberapa keadaan pengoksidaan, membentuk ion kompleks, menghasilkan sebatian berwarna dan sering bersifat magnet.</p>
      <p>Dalam rajah, ion kuprum(II) mengumpul enam molekul air, masing-masing menderma sepasang elektron kepadanya. Kemudian empat ion klorida mengambil tempatnya, dan kemudian ion perak memegang dua molekul ammonia: tiga ion kompleks, tiga bentuk.</p>
      <p>Bab ini, untuk IB Chemistry peringkat tinggi, bermula dengan bukti subaras daripada tenaga pengionan pertama, kemudian mengikuti baris pertama blok d: konfigurasi elektronnya, keadaan pengoksidaannya, ion kompleksnya, mengapa kompleks itu berwarna, dan mengapa sebahagiannya ditarik ke dalam medan magnet.</p>`,
    cam: { target: [ST.cplx, 0.1, 0], az: 24, el: 14, dist: 19 }, lit: 'coordBonds', look: {}, scene: 'cplx',
    fig: "Tiga ion kompleks",
  },
  {
    kicker: "Struktur 3.1 · IB Kimia HL", title: "Penurunan dalam tenaga pengionan", sub: "bukti bagi subperingkat",
    body: `
      <p class="lede">Merentasi kala 3, tenaga pengionan pertama meningkat, kerana cas nukleus bertambah sedangkan elektron yang disingkirkan berada dalam petala yang sama. Tetapi ia menurun dua kali: daripada magnesium ke aluminium, dan daripada fosforus ke sulfur.</p>
      <p><b>Mg → Al</b> (${P("Mg").ie} → ${P('Al').ie} kJ mol<sup>−1</sup>, turun ${M.DIPS.Al}). Elektron luar magnesium ialah 3s<sup>2</sup>; elektron pertama yang disingkirkan daripada aluminium ialah 3p<sup>1</sup>. Subaras 3p lebih tinggi tenaganya daripada 3s, dan elektron 3p sebahagiannya dilindungi oleh elektron 3s, jadi ia lebih mudah disingkirkan.</p>
      <p><b>P → S</b> (${P('P').ie} → ${P('S').ie} kJ mol<sup>−1</sup>, turun ${M.DIPS.S}). Fosforus mempunyai 3p<sup>3</sup>, satu elektron dalam setiap orbital 3p. Elektron 3p keempat sulfur mesti berpasangan dalam orbital yang sudah diduduki. Tolakan antara elektron berpasangan menjadikannya lebih mudah disingkirkan.</p>
      <p>Kedua-dua lekukan itu tidak akan berlaku jika petala ialah satu aras tenaga tunggal. Ia bukti bahawa setiap petala dibahagikan kepada <b>subaras</b> (s, p, d…) dan setiap subaras ialah set orbital yang masing-masing memuatkan dua elektron. Corak yang sama muncul dalam kala 2, daripada Be ke B dan daripada N ke O.</p>`,
    cam: { target: [ST.ie, 0.2, 0], az: 0, el: 6, dist: 28 }, lit: 'dips', look: {}, scene: 'ie',
    fig: "Kala 3: meningkat, dengan dua penurunan",
  },
  {
    kicker: "Struktur 3.1 · IB Kimia HL", title: "Baris pertama blok d", sub: "3d diisi selepas 4s",
    body: `
      <p class="lede">Daripada skandium (<i>Z</i> = 21) hingga zink (<i>Z</i> = 30), elektron memasuki subaras 3d, selepas 4s terisi: [Ar] 3d<sup>1</sup> 4s<sup>2</sup> bagi Sc hingga [Ar] 3d<sup>10</sup> 4s<sup>2</sup> bagi Zn.</p>
      <p>Dua atom melanggar corak itu. Kromium ialah ${M.config(D("Cr"))}, bukan 3d<sup>4</sup> 4s<sup>2</sup>, dan kuprum ialah ${M.config(D("Cu"))}, bukan 3d<sup>9</sup> 4s<sup>2</sup>. Subaras 3d yang separuh penuh atau penuh, dengan tenaga 3d dan 4s yang begitu hampir, memberi susunan bertenaga lebih rendah.</p>
      <p>Apabila atom ini membentuk ion, <b>elektron 4s disingkirkan dahulu</b>, kerana apabila 3d telah diduduki, 4s ialah subaras luar yang bertenaga lebih tinggi:</p>
      <div class="eq">${tex(String.raw`\text{Fe: [Ar]}\,3d^6\,4s^2 \;\rightarrow\; \text{Fe}^{2+}\text{: [Ar]}\,3d^6 \;\rightarrow\; \text{Fe}^{3+}\text{: [Ar]}\,3d^5`)}</div>
      <p>Jadi ion baris pertama hanya berbeza dalam bilangan elektron 3d, dan nombor itu, d<sup><i>n</i></sup>, menentukan warna dan sifat magnetnya.</p>`,
    cam: { target: [ST.dblock, -0.4, 0], az: 0, el: 6, dist: 24 }, lit: 'dBoxes', look: {}, scene: 'dblock',
    fig: "Skandium hingga zink",
  },
  {
    kicker: "Struktur 3.1 · IB Kimia HL", title: "Apa yang menjadikan sesuatu unsur peralihan", sub: "subperingkat d yang tidak penuh",
    body: `
      <p class="lede"><b>Unsur peralihan</b> mempunyai subaras d yang tidak lengkap dalam atomnya atau dalam salah satu ion lazimnya.</p>
      <p>Skandium (3d<sup>1</sup>) layak melalui atomnya, walaupun satu-satunya ionnya, Sc<sup>3+</sup>, tidak mempunyai elektron d. Zink tidak: atomnya 3d<sup>10</sup> 4s<sup>2</sup> dan satu-satunya ionnya, Zn<sup>2+</sup>, ialah 3d<sup>10</sup>. Sebatian zink berwarna putih, dan zink mempunyai satu keadaan pengoksidaan.</p>
      <p>Subaras d yang tidak lengkap memberi sifat ciri:</p>
      <ul><li><b>keadaan pengoksidaan berubah-ubah</b> (halaman berikutnya);</li>
      <li><b>ion kompleks</b>, dengan ligan terikat pada ion logam;</li>
      <li><b>sebatian berwarna</b>, daripada peralihan elektron antara orbital d yang terpisah;</li>
      <li><b>aktiviti pemangkin</b>: Fe dalam proses Haber, V<sub>2</sub>O<sub>5</sub> dalam proses Sentuh, Ni dalam penghidrogenan, MnO<sub>2</sub> menguraikan H<sub>2</sub>O<sub>2</sub>;</li>
      <li><b>sifat magnet</b>, daripada elektron d tidak berpasangan.</li></ul>
      <p>Seperti logam lain, ia juga tumpat, keras dan bertakat lebur tinggi, dengan elektron ternyahsetempat daripada kedua-dua 4s dan 3d.</p>`,
    cam: { target: [ST.dblock + 1.0, -0.8, 0], az: 0, el: 6, dist: 20 }, lit: 'zinc', look: {}, scene: 'dblock',
    fig: "Zink, pengecualian",
  },
  {
    kicker: "Struktur 3.1 · IB Kimia HL", title: "Keadaan pengoksidaan yang berubah-ubah", sub: "elektron 4s dan 3d, hampir sama tenaga",
    body: `
      <p class="lede">Subaras 4s dan 3d hampir sama tenaganya, jadi unsur peralihan boleh kehilangan bilangan elektron yang berbeza untuk membentuk ion atau sebatian yang stabil: ia mempunyai beberapa keadaan pengoksidaan.</p>
      <p>Kesemuanya menunjukkan +2, daripada kehilangan dua elektron 4s (kecuali skandium, yang sentiasa +3). Daripada skandium hingga mangan, keadaan pengoksidaan tertinggi sama dengan jumlah elektron 4s dan 3d: Sc +3, Ti +4, V +5, Cr +6, Mn +7. Selepas mangan, cas nukleus yang meningkat memegang elektron 3d lebih kuat, dan keadaan tertinggi yang lazim menurun.</p>
      <p>Keadaan pengoksidaan tinggi biasanya muncul dalam oksida dan oksianion, tempat logam terikat kepada oksigen: Mn ialah +7 dalam MnO<sub>4</sub><sup>−</sup> dan Cr ialah +6 dalam Cr<sub>2</sub>O<sub>7</sub><sup>2−</sup>.</p>
      <p><b>Contoh.</b> Dalam KMnO<sub>4</sub>: K ialah +1 dan setiap O ialah −2, jadi</p>
      <div class="eq">${tex(String.raw`+1 + x + 4(-2) = 0 \quad\Rightarrow\quad x = +7`)}</div>`,
    cam: { target: [ST.ox, 0, 0], az: 0, el: 6, dist: 27 }, lit: 'oxMarker', look: {}, scene: 'ox',
    fig: "Keadaan pengoksidaan, Sc hingga Zn",
  },
  {
    kicker: "Struktur 3.1 · IB Kimia HL", title: "Ion kompleks", sub: "ligan dan ikatan koordinat",
    body: `
      <p class="lede"><b>Ion kompleks</b> ialah ion logam pusat yang terikat pada molekul atau ion sekeliling yang dipanggil <b>ligan</b>. Setiap ligan mempunyai pasangan elektron tunggal, yang didermanya ke dalam orbital kosong ion logam, membentuk <b>ikatan koordinat</b> (ikatan kovalen datif).</p>
      <p>Ligan ialah bes Lewis dan ion logam ialah asid Lewis. Ligan lazim: H<sub>2</sub>O, NH<sub>3</sub>, Cl<sup>−</sup>, OH<sup>−</sup>, CN<sup>−</sup>.</p>
      <p><b>Nombor koordinasi</b> ialah bilangan ikatan koordinat kepada ion logam. Ia menentukan bentuk: 6 ialah oktahedron, seperti dalam [Cu(H<sub>2</sub>O)<sub>6</sub>]<sup>2+</sup>; 4 ialah tetrahedron atau satah segi empat sama, seperti dalam [CuCl<sub>4</sub>]<sup>2−</sup>; 2 ialah linear, seperti dalam [Ag(NH<sub>3</sub>)<sub>2</sub>]<sup>+</sup>.</p>
      <p>Cas pada kompleks ialah cas ion logam tambah cas ligan. <b>Contoh.</b> [Fe(CN)<sub>6</sub>]<sup>3−</sup>:</p>
      <div class="eq">${tex(String.raw`x + 6(-1) = -3 \quad\Rightarrow\quad x = +3`)}</div>
      <p>Jadi ia mengandungi besi(III). Dalam [CuCl<sub>4</sub>]<sup>2−</sup>, ${M.CPLX[1].charge} = <i>x</i> + 4(−1), jadi kuprum ialah +${M.oxOf(M.CPLX[1])}, seperti dalam [Cu(H<sub>2</sub>O)<sub>6</sub>]<sup>2+</sup>, tempat ligan air adalah neutral.</p>`,
    cam: { target: [ST.cplx, 0.1, 0], az: 24, el: 14, dist: 19 }, lit: 'metalIon', look: {}, scene: 'cplx',
    fig: "Ligan masuk, ligan keluar",
  },
  {
    kicker: "Struktur 3.1 · IB Kimia HL", title: "Pemecahan orbital d", sub: "ligan menghasilkan dua aras tenaga",
    body: `
      <p class="lede">Dalam ion bebas, lima orbital d mempunyai tenaga yang sama. Dalam kompleks, pasangan elektron ligan menolak elektron d, dan ia menolak sesetengah orbital lebih daripada yang lain, jadi orbital d <b>terpisah</b> kepada dua aras.</p>
      <p>Dalam kompleks oktahedron, dua orbital menghala terus ke ligan dan tenaganya meningkat; tiga menghala di antaranya dan turun. Sela antara aras ialah tenaga pemisahan, Δ<sub>o</sub>.</p>
      <p>Jika aras bawah mempunyai elektron dan aras atas ada ruang, elektron boleh dinaikkan dengan menyerap foton yang tenaganya sepadan dengan sela itu: <i>E</i> = <i>hc</i>/λ. Rajah menunjukkan Cr<sup>3+</sup> (d<sup>3</sup>).</p>
      <p><b>Contoh.</b> [Cr(H<sub>2</sub>O)<sub>6</sub>]<sup>3+</sup> menyerap paling kuat pada kira-kira ${f(H2O.nm)} nm:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}E &= \frac{(6.63\times10^{-34})(3.00\times10^{8})}{${f(H2O.nm)}\times10^{-9}} = ${sci(E575)}\ \text{J} \\ \Delta_o &= ${sci(E575)} \times 6.02\times10^{23} = ${f(M.kJ(H2O.nm))}\ \text{kJ mol}^{-1}\end{aligned}`)}</div>
      <p>Ion tanpa elektron d (Sc<sup>3+</sup>, d<sup>0</sup>) atau subaras d penuh (Zn<sup>2+</sup>, Cu<sup>+</sup>, d<sup>10</sup>) tidak dapat membuat peralihan ini, jadi sebatiannya tidak berwarna atau putih.</p>`,
    cam: { target: [ST.split - 3.2, 0, 0], az: 0, el: 6, dist: 18 }, lit: 'gap', look: {}, scene: 'split',
    fig: "Lima orbital menjadi dua aras",
  },
  {
    kicker: "Struktur 3.1 · IB Kimia HL", title: "Warna kompleks", sub: "apa yang diserap, dan apa yang kelihatan",
    body: `
      <p class="lede">Kompleks menyerap cahaya pada panjang gelombang yang tenaganya sepadan dengan Δ<sub>o</sub>. Warna yang kita lihat ialah cahaya yang tinggal: <b>warna pelengkap</b> bagi yang diserap, bertentangan dengannya pada roda warna.</p>
      <p>[Cr(H<sub>2</sub>O)<sub>6</sub>]<sup>3+</sup> menyerap berhampiran ${f(H2O.nm)} nm, dalam kuning, jadi larutannya kelihatan ungu. [Cr(NH<sub>3</sub>)<sub>6</sub>]<sup>3+</sup> menyerap berhampiran ${f(NH3.nm)} nm, dalam biru, jadi ia kelihatan kuning-jingga. [Cu(H<sub>2</sub>O)<sub>6</sub>]<sup>2+</sup> menyerap dalam jingga dan merah, sebab itulah larutan kuprum(II) berwarna biru.</p>
      <p>Pasangan pada roda: merah dan hijau, jingga dan biru, kuning dan ungu. Pemisahan yang lebih besar bermakna foton bertenaga lebih tinggi, panjang gelombang lebih pendek yang diserap, dan warna yang dilihat lebih ke sebelah merah-jingga-kuning.</p>
      <p>Hanya cahaya dalam julat nampak, kira-kira 400 hingga 700 nm, penting untuk warna. Apabila pemisahan begitu besar sehingga penyerapan beralih ke ultraungu, seperti bagi [Cr(CN)<sub>6</sub>]<sup>3−</sup> pada kira-kira ${f(M.CR[3].nm)} nm, hanya tepi ungu diserap dan sebatian kelihatan kuning pucat.</p>`,
    cam: { target: [ST.split + 2.5, -0.5, 0], az: 0, el: 6, dist: 18 }, lit: 'wheel', look: {}, scene: 'split',
    fig: "Diserap dan kelihatan",
  },
  {
    kicker: "Struktur 3.1 · IB Kimia HL", title: "Siri spektrokimia", sub: "apa yang menentukan saiz pemecahan",
    body: `
      <p class="lede">Tenaga pemisahan, dan seterusnya warna, bergantung pada tiga perkara: logam, keadaan pengoksidaannya, dan ligan.</p>
      <ul><li><b>Logam:</b> cas nukleus dan saiz orbital d yang berbeza memberi pemisahan yang berbeza.</li>
      <li><b>Keadaan pengoksidaan:</b> cas yang lebih tinggi menarik ligan lebih dekat, jadi ia menolak elektron d lebih kuat dan pemisahan lebih besar. Kompleks Fe<sup>3+</sup> terpisah lebih banyak daripada kompleks Fe<sup>2+</sup> dengan ligan yang sama.</li>
      <li><b>Ligan:</b> ligan dengan ketumpatan cas lebih tinggi, atau yang boleh berinteraksi lebih kuat dengan orbital d, memisahkannya lebih banyak.</li></ul>
      <p><b>Siri spektrokimia</b> menyusun ligan daripada medan lemah (Δ kecil) kepada medan kuat (Δ besar):</p>
      <div class="eq">${tex(String.raw`\text{I}^- < \text{Br}^- < \text{S}^{2-} < \text{Cl}^- < \text{F}^- < \text{OH}^- < \text{H}_2\text{O} < \text{SCN}^- < \text{NH}_3 < \text{CN}^- < \text{CO}`)}</div>
      <p>Rajah memberi Cr<sup>3+</sup> enam setiap ligan secara bergilir, sepanjang siri: F<sup>−</sup>, H<sub>2</sub>O, NH<sub>3</sub>, CN<sup>−</sup>. Δ<sub>o</sub> meningkat daripada ${f(M.kJ(M.CR[0].nm))} kepada ${f(M.kJ(M.CR[3].nm))} kJ mol<sup>−1</sup>, dan panjang gelombang yang diserap memendek daripada kira-kira ${f(M.CR[0].nm)} nm kepada ${f(M.CR[3].nm)} nm.</p>
      <p>Menukar ligan mengubah warna: menambah ammonia kepada [Cu(H<sub>2</sub>O)<sub>6</sub>]<sup>2+</sup> yang biru memberi [Cu(NH<sub>3</sub>)<sub>4</sub>(H<sub>2</sub>O)<sub>2</sub>]<sup>2+</sup> biru-ungu pekat, kerana NH<sub>3</sub> memisahkan orbital d lebih banyak daripada H<sub>2</sub>O.</p>`,
    cam: { target: [ST.split - 1.3, -0.1, 0], az: 0, el: 6, dist: 29 }, lit: 'levels', look: {}, scene: 'split',
    fig: "Ligan demi ligan",
  },
  {
    kicker: "Struktur 3.1 · IB Kimia HL", title: "Magnetisme", sub: "elektron tidak berpasangan",
    body: `
      <p class="lede">Setiap elektron berkelakuan seperti magnet kecil. Dalam sepasang, kedua-dua spin bertentangan dan saling membatalkan. Atom atau ion dengan elektron <b>tidak berpasangan</b> mempunyai momen magnet bersih.</p>
      <p>Bahan <b>paramagnet</b> mempunyai elektron tidak berpasangan dan ditarik ke dalam medan magnet; semakin banyak elektron tidak berpasangan, semakin kuat tarikannya. Bahan <b>diamagnet</b> mempunyai semua elektronnya berpasangan dan ditolak lemah keluar daripada medan.</p>
      <p>Untuk mengira elektron d tidak berpasangan, isi lima orbital d secara tunggal dahulu, kemudian berpasangan (petua Hund, untuk kompleks berspin tinggi di sini). Mn<sup>2+</sup> (d<sup>5</sup>) mempunyai 5 elektron tidak berpasangan, paling banyak yang mungkin; Fe<sup>2+</sup> (d<sup>6</sup>) mempunyai 4; Cu<sup>2+</sup> (d<sup>9</sup>) mempunyai 1. Sc<sup>3+</sup> (d<sup>0</sup>) dan Zn<sup>2+</sup> (d<sup>10</sup>) tiada dan bersifat diamagnet.</p>
      <p>Besi, kobalt dan nikel bersifat <b>feromagnet</b>: elektron tidak berpasangan atom jiran tersusun selari dalam kawasan yang dipanggil domain, jadi logam itu boleh dimagnetkan secara kekal. Feromagnetisme milik pepejal; paramagnetisme milik atom atau ion yang berasingan.</p>`,
    cam: { target: [ST.magnet - 0.2, 0.4, 0], az: 0, el: 6, dist: 25 }, lit: 'sample', look: {}, scene: 'magnet',
    fig: "Ditarik masuk oleh elektron tidak berpasangan",
  },
];

const tn = (s, k) => M.tOf(s, k);
export const PLATES = {
  ieGraph: { text: "Tenaga pengionan pertama unsur kala 3, daripada buku data.", facts: () => M.P3.map(p => [p.el, `${p.ie} kJ/mol`]) },
  dips: { text: "Dua penurunan: elektron 3p lebih tinggi tenaganya daripada 3s (Mg → Al); elektron 3p berpasangan ditolak oleh pasangannya (P → S).", facts: () => [["Mg → Al", `−${M.DIPS.Al} kJ/mol`], ["P → S", `−${M.DIPS.S} kJ/mol`]] },
  ieMarker: { text: "Unsur yang sedang ditanda oleh penanda sekarang.", facts: s => { const p = M.P3[M.ieNow(tn(s, 'ie'))]; return [['element', p.el], ["IE pertama", `${p.ie} kJ/mol`], ["elektron terluar", `3s${p.s > 1 ? '²' : '¹'}${p.p ? ` 3p${'¹²³⁴⁵⁶'[p.p - 1]}` : ''}`]]; } },
  ieBoxes: { text: "Orbital 3s dan 3p unsur itu sekarang. Elektron merah ialah yang disingkirkan oleh pengionan pertamanya.", facts: () => [['3s', "satu orbital"], ['3p', "tiga orbital, diisi satu demi satu dahulu"]] },
  tiles: { text: "Baris pertama blok d, skandium hingga zink.", facts: () => [['Z', "21 hingga 30"]] },
  dMarker: { text: "Unsur yang sedang ditanda oleh penanda sekarang.", facts: s => { const d = M.DROW[M.dNow(tn(s, 'dblock'))]; return [['element', `${d.el}, Z = ${d.Z}`], ['configuration', M.config(d)]]; } },
  dBoxes: { text: "Orbital 4s dan 3d atom. Dalam kromium dan kuprum satu elektron 4s (merah) telah berpindah ke 3d.", facts: s => { const d = M.DROW[M.dNow(tn(s, 'dblock'))]; return [['4s', String(d.s)], ['3d', String(d.d)]]; } },
  zinc: { text: "Zink: 3d¹⁰ dalam atom dan dalam Zn²⁺. Tiada subaras d yang tidak lengkap, jadi ia bukan unsur peralihan.", facts: () => [['Zn²⁺', "[Ar] 3d¹⁰"], ['compounds', 'white']] },
  oxStates: { text: "Keadaan pengoksidaan positif yang lazim bagi setiap unsur.", facts: () => M.DROW.map(d => [d.el, M.OX[d.el].map(o => `+${o}`).join(', ')]) },
  oxMax: { text: "Keadaan tertinggi yang lazim: naik satu pada setiap langkah hingga +7 mangan, yang menggunakan kesemua tujuh elektron 4s dan 3d, kemudian turun.", facts: () => [["Mn", "+7 dalam MnO₄⁻"]] },
  oxMarker: { text: "Unsur sekarang, keadaannya dalam warna merah.", facts: s => { const d = M.DROW[M.dNow(tn(s, 'ox'))]; return [['element', d.el], ['states', M.OX[d.el].map(o => `+${o}`).join(', ')]]; } },
  metalIon: { text: "Ion logam pusat. Ia menerima pasangan elektron ke dalam orbital kosong: asid Lewis.", facts: s => { const C = M.CPLX[M.cxNow(tn(s, 'cplx'))]; return [['ion', `${C.metal}, +${M.oxOf(C)}`]]; } },
  coordBonds: { text: "Ikatan koordinat (datif): kedua-dua elektron setiap ikatan datang daripada pasangan elektron tunggal ligan.", facts: s => { const C = M.CPLX[M.cxNow(tn(s, 'cplx'))]; return [["ikatan sekarang", String(C.n)]]; } },
  lig_oct: { text: "Enam ligan air, oktahedron: [Cu(H₂O)₆]²⁺.", facts: () => [["nombor koordinasi", '6'], ['charge', "2+ (air adalah neutral)"]] },
  lig_tet: { text: "Empat ligan klorida, tetrahedron: [CuCl₄]²⁻.", facts: () => [["nombor koordinasi", '4'], ['charge', '+2 + 4(−1) = 2−']] },
  lig_lin: { text: "Dua ligan ammonia, linear: [Ag(NH₃)₂]⁺.", facts: () => [["nombor koordinasi", '2'], ['charge', '1+']] },
  freeIon: { text: "Dalam ion bebas, lima orbital d mempunyai tenaga yang sama.", facts: () => [] },
  levels: { text: "Dalam kompleks oktahedron: tiga orbital lebih rendah (t₂g) dan dua lebih tinggi (e_g).", facts: s => { const R = M.CR[M.spNow(tn(s, 'split'))]; return [['complex', R.html.replace(/<[^>]+>/g, '')], ['ligand', R.lig]]; } },
  gap: { text: "Tenaga pemisahan Δo, ditetapkan oleh ligan.", facts: s => { const R = M.CR[M.spNow(tn(s, 'split'))]; return [["Δo", `${M.kJ(R.nm).toFixed(0)} kJ/mol`], ['wavenumber', `${R.wn} cm⁻¹`]]; } },
  dElectrons: { text: "Cr³⁺ mempunyai tiga elektron d, satu dalam setiap orbital t₂g. Menyerap foton menaikkan satu ke e_g.", facts: () => [['Cr³⁺', "[Ar] 3d³"]] },
  photon: { text: "Cahaya yang diserap: foton yang tenaganya sama dengan Δo.", facts: s => { const R = M.CR[M.spNow(tn(s, 'split'))]; return [['wavelength', `≈ ${R.nm.toFixed(0)} nm`], ['band', M.WHEEL[M.band(R.nm)].hue]]; } },
  wheel: { text: "Roda warna: warna yang dilihat bertentangan dengan warna yang diserap.", facts: () => M.WHEEL.map(b => [b.hue, `${b.lo}–${b.hi} nm`]) },
  solution: { text: "Larutan menunjukkan warna pelengkap bagi cahaya yang diserap.", facts: s => { const R = M.CR[M.spNow(tn(s, 'split'))]; return [['absorbed', M.WHEEL[M.band(R.nm)].hue], ['seen', M.WHEEL[M.opposite(M.band(R.nm))].hue]]; } },
  magnetPoles: { text: "Magnet kuat. Sampel paramagnet ditarik ke arah medan di antara kutubnya.", facts: () => [] },
  sample: { text: "Sampel sebatian ion itu, digantung pada benang: semakin banyak elektron tidak berpasangan, semakin kuat tarikannya.", facts: s => { const I = M.IONS[M.mgNow(tn(s, 'magnet'))]; return [['ion', I.ion], ['unpaired', String(M.unpaired(I.d))]]; } },
  magBoxes: { text: "Lima orbital 3d ion itu, diisi secara tunggal sebelum sebarang pemasangan.", facts: s => { const I = M.IONS[M.mgNow(tn(s, 'magnet'))]; return [["elektron d", String(I.d)], ['unpaired', String(M.unpaired(I.d))]]; } },
};
