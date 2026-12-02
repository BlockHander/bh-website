// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 2) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const sgn = x => x > 0 ? `+${x}` : x < 0 ? `−${-x}` : '0';
const L = k => M.LATTICE.find(x => x.f === k);
const NaF = L('NaF'), MgO = L('MgO'), RATIO = M.coulomb(MgO) / M.coulomb(NaF);
const sub = s => s.replace(/(\d+)/g, '<sub>$1</sub>');

export const PAGES = [
  {
    kicker: "Bab 2", title: "Struktur dan sifat senyawa", sub: "ikatan dan bentuk yang dibentuknya",
    body: `
      <p class="lede">Atom berikatan karena elektron yang tertarik ke dua inti sekaligus memiliki energi lebih rendah daripada elektron yang dipegang satu inti. Cara elektron berada menentukan sisanya: jenis ikatan, bentuk molekul, dan perilaku zat.</p>
      <p>Elektron dapat dipakai bersama secara merata, dipakai bersama secara tidak merata, diserahkan dari satu atom ke atom lain, atau dikumpulkan bersama dalam sepotong logam. Itulah ikatan kovalen, kovalen polar, ionik, dan logam.</p>
      <p>Dalam molekul, pasangan elektron di sekitar tiap atom saling menolak sejauh mungkin. Itulah yang menentukan bentuk. Gambar ini memperlihatkan satu atom pusat melalui ${M.SHAPES.length} molekul: saat ikatan dan pasangan elektron bebas (merah) ditambah atau ditukar, bentuknya berubah.</p>
      <p>Bab ini membahas jenis-jenis ikatan, kurva energi yang menentukan panjang ikatan, zat padat ionik dan logam, diagram Lewis, resonansi dan muatan formal, serta bentuk, kepolaran, dan hibridisasi yang mengikutinya.</p>`,
    cam: { target: [ST.vsepr, -0.6, 0], az: 18, el: 14, dist: 15 }, lit: 'lone', look: {}, scene: 'vsepr',
    fig: "Domain elektron dan bentuk molekul",
  },
  {
    kicker: '2.1', title: "Jenis-jenis ikatan kimia", sub: "dipakai bersama, ditarik ke satu sisi, diserahkan",
    body: `
      <p class="lede">Ikatan adalah dua inti yang menarik elektron yang sama. Jenis ikatan yang terbentuk bergantung pada seberapa kuat tiap atom menarik elektron itu.</p>
      <p><b>Keelektronegatifan</b> adalah tarikan atom terhadap elektron dalam ikatan. Nilainya naik sepanjang periode dan turun ke bawah dalam golongan; fluorin yang tertinggi. Nilai pada skala Pauling:</p>
      <table class="data">
        <tr>${['H', 'C', 'N', 'O', 'F', "Na", "Cl"].map(e => `<th>${e}</th>`).join('')}</tr>
        <tr>${['H', 'C', 'N', 'O', 'F', "Na", "Cl"].map(e => `<td>${M.EN[e].toFixed(2)}</td>`).join('')}</tr>
      </table>
      <p>Dua atom yang identik berbagi pasangan elektron secara merata: ikatan <b>kovalen nonpolar</b>. Di antara dua nonlogam yang berbeda, pasangan elektron lebih dekat ke atom yang lebih elektronegatif, yang bermuatan parsial negatif, δ−; atom lainnya δ+. Itulah ikatan <b>kovalen polar</b>. Antara logam dan nonlogam, elektron pada dasarnya berpindah, meninggalkan kation dan anion yang terikat oleh tarik-menarik: ikatan <b>ionik</b>.</p>
      <table class="data">
        <tr><th>ikatan</th><th>ΔEN</th><th>jenis</th></tr>
        ${M.BONDS.map(B => `<tr><td>${B.a}–${B.b}</td><td>${f(M.dEN(B.a, B.b))}</td><td>${B.kind}</td></tr>`).join('')}
      </table>
      <p>Semakin besar selisihnya, semakin polar ikatannya; tidak ada batas tegas antara kovalen polar dan ionik. Sebagai aturan praktis, logam dengan nonlogam bersifat ionik dan nonlogam dengan nonlogam bersifat kovalen, tetapi bukti terbaiknya adalah sifat zat tersebut. Atom logam yang saling berikatan berbagi elektron valensinya ke seluruh bagian logam: ikatan <b>logam</b> (2.4).</p>`,
    cam: { target: [ST.types, -0.2, 0], az: 0, el: 6, dist: 22 }, lit: 'cloud', look: {}, scene: 'types',
    fig: "Letak pasangan elektron ikatan",
  },
  {
    kicker: '2.2', title: "Gaya intramolekul dan energi potensial", sub: "mengapa ikatan memiliki panjang",
    body: `
      <p class="lede">Saat dua atom hidrogen mendekat, tiap elektron tertarik ke kedua inti, dan energi turun. Jika didorong lebih dekat lagi, kedua inti saling menolak, dan energi naik tajam.</p>
      <p>Grafik ini memplot energi potensial terhadap jarak <i>r</i> antara kedua inti; nol berarti kedua atom berjauhan. Dasar lembah adalah tempat tarikan dan tolakan seimbang:</p>
      <ul>
        <li>jaraknya adalah <b>panjang ikatan</b>, ${M.H2.re} pm untuk H<sub>2</sub>;</li>
        <li>kedalamannya adalah <b>energi ikatan</b>, ${M.H2.De} kJ/mol: energi yang diperlukan untuk menarik kedua atom hingga terpisah.</li>
      </ul>
      <p>Panah merah pada atom menunjukkan gaya total: ke dalam di luar ${M.H2.re} pm, ke luar di dalamnya.</p>
      <p><b>Per ikatan.</b> ${tex.inline(String.raw`\dfrac{${M.H2.De}\,000\ \text{J/mol}}{6.022\times10^{23}\ \text{mol}^{-1}} = ${(M.perBond(M.H2.De) * 1e19).toFixed(2)}\times10^{-19}\ \text{J}`)} untuk satu ikatan H–H.</p>
      <p>Cl<sub>2</sub> (biru) memiliki atom yang lebih besar: lembahnya lebih jauh, pada ${M.CL2.re} pm, dan lebih dangkal, ${M.CL2.De} kJ/mol. Makin banyak pasangan elektron bersama antara dua atom yang sama, makin pendek dan kuat ikatannya:</p>
      <table class="data">
        <tr><th>ikatan</th><th>orde</th><th>panjang (pm)</th><th>energi (kJ/mol)</th></tr>
        ${M.ORDER.map(b => `<tr><td>${b.name}</td><td>${b.order}</td><td>${b.len}</td><td>${b.E}</td></tr>`).join('')}
      </table>
      <p>Antar ion, tarikannya mengikuti hukum Coulomb, ${tex.inline(String.raw`F \propto \dfrac{q_1 q_2}{r^2}`)}: muatan yang lebih besar dan ion yang lebih kecil menarik lebih kuat.</p>`,
    cam: { target: [ST.pe + 0.3, 0.1, 0], az: 0, el: 3, dist: 37 }, lit: 'h2curve', look: {}, scene: 'pe',
    fig: "Energi dua atom H terhadap jarak",
  },
  {
    kicker: '2.3', title: "Struktur padatan ionik", sub: "kisi dengan muatan yang berselang-seling",
    body: `
      <p class="lede">Zat padat ionik tidak memiliki molekul. Kation dan anion bertumpuk dalam <b>kisi</b> tiga dimensi yang berulang, tersusun sehingga tiap ion dikelilingi ion bermuatan berlawanan.</p>
      <p>Dalam natrium klorida, tiap Na<sup>+</sup> memiliki enam tetangga Cl<sup>−</sup> dan tiap Cl<sup>−</sup> enam Na<sup>+</sup>, berjarak ${M.NACL_D} pm. Susunan ini menjaga tarikan setinggi mungkin dan tolakan serendah mungkin. Cl<sup>−</sup> (${M.ION['Cl−']} pm) jauh lebih besar daripada Na<sup>+</sup> (${M.ION['Na+']} pm): menambah elektron membuat anion lebih besar daripada atomnya, melepas elektron membuat kation lebih kecil.</p>
      <p>Kekuatan kisi mengikuti hukum Coulomb pada muatan ion dan jarak antara pusat ion:</p>
      <table class="data">
        <tr><th>zat padat</th><th>muatan</th><th><i>d</i> (pm)</th><th>energi kisi (kJ/mol)</th></tr>
        ${M.LATTICE.map(x => `<tr><td>${sub(x.f)}</td><td>±${x.q}</td><td>${M.dIon(x)}</td><td>${x.U}</td></tr>`).join('')}
      </table>
      <p><b>Contoh.</b> MgO dibandingkan NaF: jaraknya berdekatan (${M.dIon(MgO)} dan ${M.dIon(NaF)} pm), tetapi muatannya dua kali lipat:</p>
      <div class="eq">${tex(String.raw`\frac{F_\text{MgO}}{F_\text{NaF}} = \frac{2\cdot2/${M.dIon(MgO)}^2}{1\cdot1/${M.dIon(NaF)}^2} = ${RATIO.toFixed(1)}`)}</div>
      <p>Jadi MgO meleleh jauh lebih tinggi (${MgO.mp} °C dibandingkan ${NaF.mp} °C untuk NaF). Muatan lebih berpengaruh daripada ukuran.</p>
      <p>Gambaran yang sama menjelaskan sifat-sifatnya. Zat padat ionik keras, dengan titik leleh tinggi. Zat ini <b>rapuh</b>: geser satu lapisan sejauh satu ion, maka muatan sejenis berhadapan, saling menolak, dan kristal terbelah. Zat ini tidak menghantarkan listrik sebagai padatan, karena ion-ionnya tetap di tempat; saat meleleh atau larut, ion bergerak dan membawa arus.</p>`,
    cam: { target: [ST.ionic, 0.3, 0], az: 24, el: 18, dist: 28 }, lit: 'cations', look: {}, scene: 'ionic',
    fig: "Natrium klorida, tergeser",
  },
  {
    kicker: '2.4', title: "Struktur logam dan paduan logam", sub: "kation dalam lautan elektron",
    body: `      <p class="lede">Pada logam, elektron valensi meninggalkan atomnya dan bergerak melalui seluruh zat padat. Logam adalah kisi kation yang disatukan oleh <b>lautan elektron terdelokalisasi</b> ini.</p>
      <p>Itulah yang menjelaskan sifat-sifat logam. Logam <b>menghantarkan</b> listrik dan kalor, karena elektronnya bebas bergerak. Logam bersifat <b>dapat ditempa</b> dan <b>dapat ditarik</b>: satu lapisan kation dapat bergeser melewati lapisan berikutnya tanpa merusak apa pun, karena elektron ikut bergerak dan tidak pernah ada muatan sejenis yang saling berhadapan. Bandingkan dengan kristal ionik pada 2.3.</p>
      <p><b>Aloi</b> adalah campuran logam dengan unsur lain, dan tetap memiliki sifat logam.</p>
      <ul>
        <li>Pada <b>aloi substitusi</b>, atom-atomnya berukuran mirip, dan yang satu menggantikan yang lain pada posisi kisi. Kuningan: seng (${M.RAD.Zn} pm) dalam tembaga (${M.RAD.Cu} pm), jari-jarinya berbeda ${(M.radiusDiff("Cu", "Zn") * 100).toFixed(1)}%. Massa jenisnya berada di antara kedua logam itu.</li>
        <li>Pada <b>aloi interstisial</b>, atom yang jauh lebih kecil mengisi celah di antara atom yang lebih besar. Baja: karbon (${M.RAD.C} pm) dalam besi (${M.RAD.Fe} pm). Atom kecil itu berikatan dengan kisi dan menahan lapisan-lapisan, sehingga baja lebih kaku, dan kurang dapat ditempa dan ditarik, daripada besi.</li>
      </ul>
      <p>Pada gambar, baris-baris atas digeser satu atom ke samping: tembaga dan kuningan bergeser; baja tersangkut.</p>`,
    cam: { target: [ST.metal, 0.2, 0], az: 0, el: 8, dist: 41 }, lit: 'sea', look: {}, scene: 'metal',
    fig: "Tembaga, kuningan, dan baja",
  },
  {
    kicker: '2.5', title: "Diagram Lewis", sub: "menempatkan elektron valensi",
    body: `      <p class="lede"><b>Diagram Lewis</b> menunjukkan setiap elektron valensi dalam molekul atau ion, sebagai pasangan ikatan (garis) di antara atom dan pasangan elektron bebas (titik) pada satu atom.</p>
      <p>Menggambar CO<sub>2</sub>, langkah demi langkah:</p>
      <ol>
        <li><b>Hitung</b> elektron valensi: ${tex.inline(String.raw`4 + 2\times6 = ${M.CO2_E}`)}. Tambahkan satu untuk setiap muatan negatif pada ion; kurangi satu untuk setiap muatan positif.</li>
        <li><b>Hubungkan</b> atom-atom dengan ikatan tunggal. Atom yang paling tidak elektronegatif berada di tengah; H tidak pernah di tengah. ${4} elektron terpakai.</li>
        <li><b>Isi</b> atom terluar hingga delapan dengan pasangan elektron bebas. Semua ${M.CO2_E} terpakai, tetapi karbon hanya memiliki empat.</li>
        <li>Jika atom pusat kekurangan, <b>pindahkan</b> pasangan elektron bebas dari atom terluar menjadi ikatan. Dua kali pemindahan menghasilkan O=C=O, dan setiap atom memiliki oktet.</li>
      </ol>
      <p>Dalam oktet, pasangan ikatan dihitung milik kedua atom. Hidrogen menampung dua elektron, bukan delapan.</p>
      <p><b>Contoh.</b> NH<sub>3</sub> memiliki ${tex.inline(String.raw`5 + 3\times1 = ${M.NH3_E}`)} elektron valensi: tiga ikatan N–H memakai enam, dan dua terakhir menjadi pasangan elektron bebas pada N.</p>
      <p>Tidak semua molekul menaati aturan oktet. Boron dalam BF<sub>3</sub> memiliki enam elektron. NO memiliki jumlah ganjil, 11, sehingga satu atom pasti kekurangan. Atom pada periode 3 dan seterusnya dapat menampung lebih dari delapan, seperti S dalam SF<sub>6</sub> (dua belas) dan P dalam PCl<sub>5</sub> (sepuluh).</p>`,
    cam: { target: [ST.lewis, 0.1, 0], az: 0, el: 6, dist: 19 }, lit: 'moved', look: {}, scene: 'lewis',
    fig: "Menggambar CO₂",
  },
  {
    kicker: '2.6', title: "Resonansi dan muatan formal", sub: "memilih dan menggabungkan diagram Lewis",
    body: `      <p class="lede">Beberapa molekul dan ion memiliki lebih dari satu diagram Lewis yang sah. Muatan formal memilih yang terbaik; resonansi menggabungkan diagram yang setara.</p>
      <p><b>Muatan formal</b> adalah muatan yang akan dimiliki sebuah atom jika setiap pasangan ikatan dibagi tepat sama rata:</p>
      <div class="eq">${tex(String.raw`\text{FC} = V - L - \tfrac12 B`)}</div>
      <p>dengan <i>V</i> elektron valensi atom, <i>L</i> elektron pada pasangan bebasnya, <i>B</i> elektron ikatannya. Jumlah muatan formal sama dengan muatan spesi tersebut. Diagram terbaik memiliki muatan formal sedekat mungkin dengan nol, dan menempatkan muatan formal negatif pada atom yang lebih elektronegatif.</p>
      <table class="data">
        <tr><th>CO<sub>2</sub></th><th>O</th><th>C</th><th>O</th></tr>
        <tr><td>O=C=O</td>${M.CO2_FC.double.map(v => `<td>${sgn(v)}</td>`).join('')}</tr>
        <tr><td>O≡C–O</td>${M.CO2_FC.triple.map(v => `<td>${sgn(v)}</td>`).join('')}</tr>
      </table>
      <p>O=C=O menang: semuanya nol.</p>
      <p><b>Resonansi.</b> Nitrat, NO<sub>3</sub><sup>−</sup>, memiliki ${M.NO3_E} elektron valensi. Tiga diagram cocok, sama kecuali pada O mana ikatan rangkap berada. Pada masing-masing, N bermuatan formal ${sgn(M.FC_NO3.N)}, O berikatan rangkap ${sgn(M.FC_NO3.Od)}, O berikatan tunggal ${sgn(M.FC_NO3.Os)}: total −1.</p>
      <p>Ion itu bukan salah satu dari diagram tersebut. Ion itu adalah <b>hibrida resonansi</b>, rata-ratanya: pasangan π <b>terdelokalisasi</b> pada ketiga ikatan. Setiap ikatan N–O memiliki orde ikatan (2 + 1 + 1)/3 = 4/3, ketiganya sama panjang, di antara ikatan tunggal dan rangkap, dan setiap O membawa −⅔. Ion tidak berubah-ubah di antara struktur-struktur itu.</p>`,
    cam: { target: [ST.res, -0.1, 0], az: 0, el: 5, dist: 19 }, lit: 'pis', look: {}, scene: 'res',
    fig: "Nitrat: tiga struktur, satu hibrida",
  },
  {
    kicker: '2.7', title: "VSEPR dan bentuk molekul", sub: "domain elektron saling menjauh",
    body: `      <p class="lede">Pasangan elektron di sekitar atom pusat saling tolak dan menyebar sejauh mungkin. Itulah <b>tolakan pasangan elektron kulit valensi</b>, VSEPR.</p>
      <p>Hitung <b>domain elektron</b> pada atom pusat: setiap pasangan elektron bebas dihitung satu, dan setiap ikatan dihitung satu, baik tunggal, rangkap dua, maupun rangkap tiga. Jumlah domain menentukan susunannya; <b>bentuk molekul</b> dinamai hanya dari atom-atomnya.</p>
      <table class="data">
        <tr><th></th><th>domain</th><th>pasangan bebas</th><th>bentuk</th><th>sudut</th></tr>
        ${M.SHAPES.map(S => `<tr><td>${S.f}</td><td>${S.n}</td><td>${S.lone.length}</td><td>${S.shape}</td><td>${S.angle}</td></tr>`).join('')}
      </table>
      <p>Pasangan elektron bebas hanya ditahan oleh satu inti dan menyebar lebih lebar daripada pasangan ikatan, sehingga menekan ikatan-ikatan mendekat: CH<sub>4</sub>, NH<sub>3</sub>, dan H<sub>2</sub>O semuanya memiliki empat domain, tetapi sudutnya turun dari 109.5° ke 107° lalu 104.5°.</p>
      <p>Dengan lima domain, pasangan elektron bebas menempati posisi ekuatorial, tempat ruangnya paling luas. Dengan enam, dua pasangan elektron bebas berada saling berseberangan.</p>`,
    cam: { target: [ST.vsepr, -0.3, 0], az: 10, el: 12, dist: 20 }, lit: 'bonded', look: {}, scene: 'vsepr',
    fig: "Bentuk-bentuk VSEPR",
  },
  {
    kicker: '2.7', title: "Kepolaran molekul", sub: "dipol ikatan saling menjumlah, atau saling meniadakan",
    body: `      <p class="lede">Molekul bersifat <b>polar</b> jika muatannya tidak seimbang: satu ujung δ+, ujung lainnya δ−. Hal itu memerlukan ikatan polar dan bentuk yang tidak membuatnya saling meniadakan.</p>
      <p>Setiap ikatan polar memiliki <b>dipol ikatan</b>, digambar sebagai panah menuju atom yang lebih elektronegatif. <b>Dipol netto</b> molekul adalah jumlah vektor dipol-dipol itu.</p>
      <ul>
        <li>CO<sub>2</sub> berbentuk linear. Kedua dipol C=O-nya sama besar dan berlawanan arah, sehingga molekul ini <b>nonpolar</b>, meskipun kedua ikatannya polar. BF<sub>3</sub> (segitiga planar) serta CH<sub>4</sub> dan CCl<sub>4</sub> (tetrahedral) saling meniadakan dengan cara yang sama.</li>
        <li>H<sub>2</sub>O berbentuk bengkok. Kedua dipol O–H-nya sebagian searah dan menjumlah menjadi dipol netto menuju O: molekul ini <b>polar</b>. Demikian pula NH<sub>3</sub>, piramida dengan pasangan elektron bebas di puncaknya.</li>
        <li>Atom mana pun yang ditukar pada bentuk simetris merusak keseimbangan: CH<sub>2</sub>Cl<sub>2</sub> bersifat polar.</li>
      </ul>
      <p>Di antara pelat bermuatan, molekul polar mengalami gaya yang memutarnya. Air berputar hingga ujung O-nya menghadap pelat positif dan ujung H-nya menghadap pelat negatif. CO<sub>2</sub> tidak mengalami gaya putar netto dan terus berputar bebas.</p>
      <p>Pasangan elektron bebas pada atom pusat biasanya berarti molekul polar, kecuali bentuknya tetap simetris, seperti pada XeF<sub>2</sub> (linear) dan XeF<sub>4</sub> (segi empat planar).</p>`,
    cam: { target: [ST.polar, 0, 0], az: 0, el: 6, dist: 22 }, lit: 'dipole', look: {}, scene: 'polar',
    fig: "Polar dan nonpolar dalam medan",
  },
  {
    kicker: '2.7', title: "Hibridisasi, ikatan σ dan π", sub: "dari apa ikatan rangkap dua terbentuk",
    body: `      <p class="lede">Ikatan pertama antara dua atom adalah <b>ikatan σ (sigma)</b>: orbital tumpang tindih ujung ke ujung, pada garis di antara kedua inti. Ikatan kedua atau ketiga adalah <b>ikatan π (pi)</b>: orbital p tumpang tindih berdampingan, di atas dan di bawah garis itu.</p>
      <table class="data">
        <tr><th></th><th>C–C</th><th>σ</th><th>π</th><th>tiap C</th><th>sudut</th></tr>
        ${M.SIGMA.map(m => `<tr><td>${m.f}</td><td>${m.cc}</td><td>${m.sigma}</td><td>${m.pi}</td><td>${m.hyb}</td><td>${m.angle}</td></tr>`).join('')}
      </table>
      <p>Ikatan tunggal adalah satu σ; ikatan rangkap dua adalah satu σ dan satu π; ikatan rangkap tiga adalah satu σ dan dua π. Setiap ikatan C–H adalah σ.</p>
      <p>Ikatan σ simetris terhadap sumbunya, sehingga kedua ujung etana berputar bebas. Ikatan π memerlukan kedua orbital p-nya sejajar: memutar satu ujung akan memutuskannya, sehingga etena tetap datar, itulah sebabnya ikatan C=C tidak berputar.</p>
      <p><b>Hibridisasi</b> menamai atom pusat menurut jumlah domain elektronnya: dua domain <b>sp</b> (linear, 180°), tiga <b>sp²</b> (segitiga planar, 120°), empat <b>sp³</b> (tetrahedral, 109.5°). Pada nitrat (2.6), N memiliki tiga domain: sp². Ujian AP hanya menanyakan sp, sp², dan sp³, bukan cara orbital hibrida diturunkan.</p>`,
    cam: { target: [ST.sigma, 0, 0], az: 20, el: 12, dist: 27 }, lit: 'pi', look: {}, scene: 'sigma',
    fig: "ikatan σ berputar; ikatan π menahan",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const now21 = s => M.typesNow(M.tOf(s, 'types'));
const nowS = s => M.vseprNow(M.tOf(s, 'vsepr'));
export const PLATES = {
  pair: { text: "Dua atom yang disatukan oleh satu pasangan ikatan. Atom kiri memiliki keelektronegatifan lebih rendah; pasangan elektron digambar tertarik ke arah atom kanan.", facts: s => { const B = now21(s); return [['bond', `${B.a}–${B.b}`], [`EN ${B.a}`, M.EN[B.a].toFixed(2)], [`EN ${B.b}`, M.EN[B.b].toFixed(2)]]; } },
  cloud: { text: "Dua elektron ikatan dan daerah tempat elektron itu mungkin ditemukan. Tarikan yang sama menjaganya tetap di tengah; tarikan tak sama menggesernya, sehingga muncul muatan parsial; dengan perbedaan besar antara logam dan nonlogam, pasangan itu berpindah ke satu atom: terbentuk ion.", facts: s => { const B = now21(s); return [['ΔEN', f(M.dEN(B.a, B.b))], ['type', B.kind]]; } },
  scale: { text: "Selisih keelektronegatifan, dari 0 (atom identik) ke atas. Ini sebuah kontinum: kovalen polar berangsur menjadi ionik tanpa garis batas yang tegas.", facts: s => [["ikatan ini", f(M.dEN(now21(s).a, now21(s).b))]] },
  h2curve: { text: "Energi potensial dua atom hidrogen terhadap jarak antara kedua intinya. Saat berjauhan, nol; saat mendekat, makin rendah karena kedua inti menarik kedua elektron; saat terlalu dekat, naik tajam karena kedua inti saling tolak.", facts: () => [["panjang ikatan", `${M.H2.re} pm`], ["energi ikatan", `${M.H2.De} kJ/mol`]] },
  cl2curve: { text: "Kurva yang sama untuk Cl₂. Atom lebih besar: ikatan lebih panjang dan sumur lebih dangkal.", facts: () => [["panjang ikatan", `${M.CL2.re} pm`], ["energi ikatan", `${M.CL2.De} kJ/mol`]] },
  well: { text: "Titik minimum: jaraknya adalah panjang ikatan, kedalamannya di bawah nol adalah energi ikatan, yaitu energi yang diperlukan untuk memisahkan atom-atom.", facts: () => [["r pada minimum", `${M.H2.re} pm`], ['depth', `${M.H2.De} kJ/mol`], ["per ikatan", `${(M.perBond(M.H2.De) * 1e19).toFixed(2)} × 10⁻¹⁹ J`]] },
  ball: { text: "Energi pasangan atom pada jaraknya saat ini.", facts: s => { const r = M.peR(M.tOf(s, 'pe')); return [['r', `${r.toFixed(0)} pm`], ['E', `${f(M.EH2(r), 0)} kJ/mol`]]; } },
  atoms: { text: "Dua atom H, masing-masing berupa inti (satu proton) dan satu elektron. Panah merah menunjukkan gaya netto pada tiap inti: saling mendekat jika lebih jauh dari panjang ikatan, saling menjauh jika lebih dekat.", facts: s => { const r = M.peR(M.tOf(s, 'pe')); return [['r', `${r.toFixed(0)} pm`], ["gaya total", Math.abs(r - M.H2.re) < 3 ? "tidak ada: seimbang" : r > M.H2.re ? 'attraction' : 'repulsion']]; } },
  anions: { text: "Ion klorida, Cl⁻. Masing-masing dikelilingi enam Na⁺.", facts: () => [['radius', `${M.ION['Cl−']} pm`], ["tetangga terdekat", "6 Na⁺"], ["jarak Na–Cl", `${M.NACL_D} pm`]] },
  cations: { text: "Ion natrium, Na⁺. Lebih kecil daripada atom Na (kehilangan kulit terluarnya), masing-masing dikelilingi enam Cl⁻.", facts: () => [['radius', `${M.ION['Na+']} pm`], ["tetangga terdekat", "6 Cl⁻"]] },
  slip: { text: "Geser lapisan atas satu ion, dan setiap ion berada di atas ion yang bermuatan sama. Tolakan membelah kristal: itulah sebabnya zat padat ionik rapuh.", facts: s => { const h = M.shearAt(M.tOf(s, 'ionic')); return [['slip', `${h.s.toFixed(2)} ion`], ["muatan sejenis berhadapan", h.s > 0.95 ? 'yes' : 'no']]; } },
  sea: { text: "Elektron valensi yang dimiliki seluruh logam dan bergerak di antara kation-kationnya. Elektron ini menghantarkan arus dan kalor, serta menyatukan kation apa pun susunannya.", facts: () => [['in', "tembaga, kuningan, dan baja sama saja"]] },
  cu: { text: "Tembaga murni: satu ukuran kation. Satu baris yang digeser satu atom menghasilkan susunan yang identik, sehingga logam melengkung dan tidak patah.", facts: () => [["jari-jari Cu", `${M.RAD.Cu} pm`]] },
  brass: { text: "Kuningan: atom seng menggantikan atom tembaga pada posisi kisi. Ukurannya mirip, sehingga kisi nyaris tidak berubah.", facts: () => [["jari-jari Zn", `${M.RAD.Zn} pm`], ["selisih dari Cu", `${(M.radiusDiff("Cu", "Zn") * 100).toFixed(1)}%`]] },
  steel: { text: "Baja: atom karbon berada di lubang di antara atom besi. Atom karbon mengunci lapisan-lapisan, sehingga baris atom tidak dapat bergeser: baja lebih kuat dan lebih keras daripada besi, tetapi kurang mudah ditempa.", facts: () => [["jari-jari C", `${M.RAD.C} pm`], ["jari-jari Fe", `${M.RAD.Fe} pm`]] },
  atomsL: { text: "O, C, O. Karbon paling tidak elektronegatif, sehingga ditempatkan di tengah.", facts: () => [["elektron valensi", `4 + 6 + 6 = ${M.CO2_E}`]] },
  bondpairs: { text: "Pasangan elektron ikatan: masing-masing dihitung untuk oktet kedua atom yang dihubungkannya. Berupa garis pada diagram Lewis.", facts: () => [["dalam CO₂", "4 pasang: dua ikatan rangkap dua"]] },
  lonepairs: { text: "Pasangan elektron bebas: elektron pada satu atom saja.", facts: () => [["pada setiap O, akhirnya", "2 pasang"]] },
  moved: { text: "Setelah pasangan elektron bebas ditempatkan, karbon hanya memiliki empat elektron. Satu pasangan elektron bebas dari setiap oksigen menjadi ikatan kedua, dan setiap atom memiliki delapan elektron.", facts: s => [['step', `${M.lewisAt(M.tOf(s, 'lewis')).i + 1} of ${M.LEWIS.steps}`]] },
  nitrogen: { text: "Nitrogen: satu ikatan rangkap dan dua ikatan tunggal pada setiap struktur, delapan elektron ikatan, dan tanpa pasangan elektron bebas.", facts: () => [["muatan formal", `5 − 0 − 8/2 = ${sgn(M.FC_NO3.N)}`]] },
  oxygens: { text: "Ketiga oksigen. Muatan formal 0 jika berikatan rangkap, −1 jika berikatan tunggal; pada hibrida, masing-masing −⅔.", facts: () => [["berikatan rangkap dua", `6 − 4 − 4/2 = ${sgn(M.FC_NO3.Od)}`], ["berikatan tunggal", `6 − 6 − 2/2 = ${sgn(M.FC_NO3.Os)}`]] },
  sigmas: { text: "Ketiga ikatan σ N–O, yang ada pada setiap struktur resonansi.", facts: () => [["ikatan σ", '3']] },
  pis: { text: "Satu pasangan π. Pada setiap struktur, pasangan ini berada pada satu ikatan N–O; pada ion sebenarnya, pasangan ini tersebar pada ketiganya, sepertiga pada masing-masing.", facts: s => { const c = M.tOf(s, 'res'); return [0, 1, 2].map(k => [`orde ikatan ${k + 1}`, (1 + M.piWeight(c, k)).toFixed(2)]); } },
  centre: { text: "Atom pusat. Domain elektronnya, baik ikatan maupun pasangan elektron bebas, menyebar sejauh mungkin.", facts: s => { const S = nowS(s); return [['molecule', M.plain(S.f)], ['domains', `${S.n}`], ['hybridization', S.hyb || "di luar sp³: tidak keluar dalam ujian"]]; } },
  bonded: { text: "Atom-atom yang berikatan dengan atom pusat. Bentuk molekul dinamai berdasarkan posisi atom-atom ini; pasangan elektron bebas tidak tampak dalam namanya.", facts: s => { const S = nowS(s); return [["atom yang berikatan", `${S.n - S.lone.length}`], ['shape', S.shape], ['angle', S.angle]]; } },
  lone: { text: "Pasangan elektron bebas pada atom pusat. Masing-masing menempati satu domain dan membutuhkan ruang lebih besar daripada pasangan elektron ikatan, sehingga menekan ikatan lebih berdekatan.", facts: s => { const S = nowS(s); return [["pasangan elektron bebas", `${S.lone.length}`], ['molecule', M.plain(S.f)]]; } },
  plates: { text: "Dua pelat bermuatan berlawanan: medan listrik di antaranya, dari + ke −.", facts: () => [] },
  water: { text: "Air: bengkok, 104.5°. Dipol ikatan O–H-nya berjumlah menjadi dipol neto, sehingga medan memutarnya hingga O menghadap pelat positif.", facts: s => [["kemiringan terhadap medan", `${(M.waterTilt(M.tOf(s, 'polar')) * 180 / Math.PI).toFixed(0)}°`]] },
  dipole: { text: "Dipol neto air, menuju oksigen δ−. Molekul polar menyejajarkan diri melawan arah medan dengan cara ini.", facts: () => [['polar', 'yes']] },
  co2: { text: "Karbon dioksida: linear. Kedua ikatan polarnya saling meniadakan; tanpa dipol neto, medan tidak dapat memutarnya.", facts: () => [['polar', 'no']] },
  bonddip: { text: "Kedua dipol ikatan CO₂, masing-masing menuju O. Sama besar dan berlawanan arah: jumlahnya nol ke mana pun molekul menghadap.", facts: () => [["dipol neto", '0']] },
  pi: { text: "Ikatan π: dua orbital p yang tumpang tindih berdampingan, satu cuping di atas dan satu di bawah ikatan σ. Tumpang tindih ini hanya terjadi selama orbital tetap sejajar.", facts: s => { const tw = M.etheneTwist(M.tOf(s, 'sigma')); return [["puntiran etena", `${(tw * 180 / Math.PI).toFixed(0)}°`], ["tumpang tindih π, cos θ", Math.cos(tw).toFixed(2)]]; } },
  ethane: { text: "Etana: semua ikatannya ikatan σ. Kedua ujung CH₃ berputar bebas pada ikatan C–C.", facts: () => [['σ', '7'], ['π', '0'], ["setiap C", 'sp³']] },
  ethene: { text: "Etena: C=C, satu σ dan satu π. Datar, 120° pada setiap C; ikatan π menahan puntiran.", facts: () => [['σ', '5'], ['π', '1'], ["setiap C", 'sp²']] },
  ethyne: { text: "Etuna: C≡C, satu σ dan dua π yang saling tegak lurus. Linear.", facts: () => [['σ', '3'], ['π', '2'], ["setiap C", 'sp']] },
};
