// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tbl } from '../dt.js';
import { tex } from '../engine/tex.js';

const f = M.f, r0 = M.r0, S = M.SHELF, R = M.ROD, Fo = M.FOS, Tr = M.TRUSS, St = M.STOOL, B = M.BEAM;
const cap = s => s[0].toUpperCase() + s.slice(1);
const [FLAT, EDGE, IB] = M.SECTIONS;
const thDeg = Tr.th * 180 / Math.PI;

export const PAGES = [
  {
    kicker: "Bab 5", title: "Struktur", sub: "bagaimana produk menahan beban",
    body: `
      <p class="lede">Rak, kursi, rangka sepeda, dan botol semuanya adalah struktur: mereka menyalurkan beban ke tanah tanpa patah atau melentur terlalu jauh.</p>
      <p>Bab ini mengikuti beban melalui sebuah struktur. Bab ini mengelompokkan <b>beban</b> menjadi statis dan dinamis, mati dan hidup, dan menamai lima <b>gaya</b> yang ditimbulkannya di dalam batang. Bab ini mengukur apa yang dilakukan gaya-gaya itu dengan <b>tegangan</b>, <b>regangan</b>, dan <b>modulus Young</b>, lalu memasukkan <b>faktor keamanan</b>.</p>
      <p>Kemudian bab ini melihat bentuk: struktur <b>rangka</b>, <b>cangkang</b>, dan <b>massa</b>, mengapa <b>segitiga</b> membuat rangka kaku, bagaimana mencari gaya pada <b>rangka batang</b> (truss) sederhana, mengapa balok <b>penampang I</b> lebih kaku daripada papan dengan berat sama, dan bagaimana perancang memilih struktur untuk sebuah produk.</p>`,
    cam: { target: [ST.loads, 3, 0], az: 16, el: 16, dist: 46 }, lit: 'books', look: {}, scene: 'loads',
    fig: "Rak di bawah beban",
  },
  {
    kicker: "A3.2 · IB Design Technology HL", title: "Beban", sub: "statis dan dinamis, mati dan hidup",
    body: `
      <p class="lede"><b>Beban</b> adalah gaya yang harus ditanggung sebuah struktur. Beban dikelompokkan dalam dua cara: menurut apakah berubah, dan menurut asalnya.</p>
      ${tbl(['load', "apa itu", "pada rak ini"], [
        ["<b>statis</b>", "mantap, atau berubah begitu lambat sehingga dapat dianggap mantap", "papan, buku yang berdiri di atasnya"],
        ["<b>dinamis</b>", "berubah cepat: benturan, getaran, hembusan angin, beban bergerak", "sebuah kotak dijatuhkan di atasnya"],
        ["<b>mati</b>", "berat struktur itu sendiri dan apa pun yang terpasang padanya: selalu ada", `papan, ${S.m} kg`],
        ["<b>hidup</b>", "beban yang datang dan pergi: orang, isi, salju, kendaraan", `buku, ${S.books} kg`],
      ])}
      <p>Rak sepanjang ${S.L} m bermassa ${S.m} kg, beban mati ${S.m} × ${M.G} = ${f(S.Wd, 1)} N. Buku seberat ${S.books} kg menambahkan beban hidup ${f(S.Wl, 1)} N. Dengan buku di tengah, setiap braket mendorong ke atas dengan setengah dari total:</p>
      <div class="eq">${tex(String.raw`R = \frac{W_\text{dead} + W_\text{live}}{2} = \frac{${f(S.Wd, 1)} + ${f(S.Wl, 1)}}{2} = ${f(S.R, 1)}\ \text{N}`)}</div>
      <p>Beban yang bekerja tiba-tiba bersifat dinamis: kotak ${S.box} kg (${f(S.Wb, 1)} N) yang dilepas tepat ketika menyentuh rak melenturkannya <b>dua kali</b> lebih jauh pada mulanya daripada kotak yang sama yang diturunkan perlahan, seolah-olah beratnya ${f(S.peak, 1)} N, sebelum bergetar mereda ke nilai statisnya. Jika dijatuhkan dari ketinggian, hantamannya lebih keras lagi. Karena itu perancang mengalikan beban hidup dengan faktor dinamis.</p>`,
    cam: { target: [ST.loads, 3.2, 0], az: 0, el: 10, dist: 40 }, lit: 'dropbox', look: {}, scene: 'loads',
    fig: "Beban mati, hidup, dan dinamis pada rak",
  },
  {
    kicker: "A3.2 · IB Design Technology HL", title: "Gaya dalam batang struktur", sub: "tarik, tekan, geser, puntir, lentur",
    body: `
      <p class="lede">Di dalam struktur, beban menimbulkan gaya dalam pada setiap <b>batang</b> (member). Ada lima jenis.</p>
      ${tbl(['force', "fungsinya", 'examples'], M.FORCES.map(([n, d, e]) => [`<b>${n}</b>`, d, e]))}
      <p>Batang sering dinamai menurut gaya yang ditanggungnya: <b>batang tarik</b> (tie) berada dalam tarik, <b>batang tekan</b> (strut) dalam tekan. Batang tarik dapat tipis, bahkan kabel, karena batang yang ditarik tidak dapat menekuk; batang tekan harus tegap atau diberi penguat, karena batang ramping dalam tekan melengkung ke samping dan <b>menekuk</b> (buckle) jauh sebelum bahannya sendiri hancur.</p>
      <p><b>Lentur</b> menggabungkan dua yang pertama. Pada balok di gambar, sisi atas memendek dalam tekan dan sisi bawah memanjang dalam tarik; di tengah-tengahnya, di sepanjang <b>sumbu netral</b>, tidak ada keduanya. Itulah sebabnya bahan yang jauh dari sumbu netral melakukan sebagian besar kerja, fakta yang dipakai penampang I nanti dalam bab ini.</p>`,
    cam: { target: [ST.forces, 2.8, 0], az: 6, el: 10, dist: 52 }, lit: 'bending', look: {}, scene: 'forces',
    fig: "Lima gaya",
  },
  {
    kicker: "A3.2 · IB Design Technology HL", title: "Tegangan, regangan, dan kekakuan", sub: "σ = F/A, ε = ΔL/L, E = σ/ε",
    body: `
      <p class="lede">Dua batang dari bahan yang sama, satu tebal dan satu tipis, menanggung beban yang sama dengan cara yang sangat berbeda. <b>Tegangan</b> menghilangkan pengaruh ukuran: ia adalah gaya pada setiap milimeter persegi penampang.</p>
      <p>Batang gantungan aluminium ${R.d} mm, panjang ${R.L / 1000} m, menanggung ${R.F} N:</p>
      <div class="eq">${tex(String.raw`A = \frac{\pi d^2}{4} = \frac{\pi (${R.d})^2}{4} = ${f(R.A, 1)}\ \text{mm}^2, \qquad \sigma = \frac{F}{A} = \frac{${R.F}}{${f(R.A, 1)}} = ${f(R.sigma, 1)}\ \text{MPa}`)}</div>
      <p><b>Regangan</b> adalah pemanjangan sebagai pecahan dari panjang, ε = Δ<i>L</i>/<i>L</i>. Selama bahan elastis, tegangan dan regangan sebanding, dan rasionya adalah <b>modulus Young</b> <i>E</i>, kekakuan bahan. Untuk aluminium <i>E</i> ≈ ${R.E} GPa = ${R.E * 1000} MPa:</p>
      <div class="eq">${tex(String.raw`\varepsilon = \frac{\sigma}{E} = \frac{${f(R.sigma, 1)}}{${R.E * 1000}} = ${f(R.eps * 1000, 3)}\times10^{-3}, \qquad \Delta L = \varepsilon L = ${f(R.eps * 1000, 3)}\times10^{-3}\times${R.L} = ${f(R.dL, 2)}\ \text{mm}`)}</div>
      <p>Pada grafik, batang itu menaiki garis lurus berkemiringan <i>E</i>. <b>Kekuatan luluh</b>-nya, sekitar ${R.sy} MPa, adalah tempat garis itu berakhir: jika dibebani melewatinya, batang akan tetap memanjang ketika beban dilepas.</p>`,
    cam: { target: [ST.stress - 1.4, 4.2, 0], az: 0, el: 6, dist: 44 }, lit: 'rod', look: {}, scene: 'stress',
    fig: "Batang penggantung dan garis tegangan–regangannya",
  },
  {
    kicker: "A3.2 · IB Design Technology HL", title: "Faktor keamanan", sub: "mendesain jauh di bawah titik gagal",
    body: `
      <p class="lede">Beban nyata lebih besar daripada yang diperkirakan, bahan punya cacat, dan perhitungan menyederhanakan. Jadi struktur dirancang agar gagal hanya pada beberapa kali beban kerjanya. Rasionya adalah <b>faktor keamanan</b> (factor of safety):</p>
      <div class="eq">${tex(String.raw`\text{FoS} = \frac{\text{failure stress}}{\text{working stress}} = \frac{\text{failure load}}{\text{working load}}`)}</div>
      <p>Untuk batang gantungan ${R.d} mm, FoS = ${R.sy} ÷ ${f(R.sigma, 1)} = <b>${f(Fo.now, 2)}</b>. Jika brief meminta faktor ${Fo.need}, tegangan kerja paling besar ${R.sy} ÷ ${Fo.need} = ${f(R.sy / Fo.need, 1)} MPa, sehingga batang itu membutuhkan</p>
      <div class="eq">${tex(String.raw`A \ge \frac{F \times \text{FoS}}{\sigma_y} = \frac{${R.F}\times${Fo.need}}{${R.sy}} = ${f(Fo.Areq, 1)}\ \text{mm}^2 \;\Rightarrow\; d \ge ${f(Fo.dreq, 2)}\ \text{mm}`)}</div>
      <p>Ukuran stok berikutnya di atasnya adalah ${Fo.d2} mm: tegangan ${f(Fo.s2, 1)} MPa, FoS ${f(Fo.fos2, 2)}.</p>
      ${tbl(['use', "faktor keamanan tipikal"], M.FOS_TYPICAL)}
      <p>Faktor yang lebih tinggi memakan bahan, massa, dan uang; faktor yang lebih rendah membutuhkan data, pengujian, dan pengendalian mutu yang lebih baik. Pesawat dapat memakai faktor rendah karena beban dan bahannya diketahui dan diperiksa dengan ketat.</p>`,
    cam: { target: [ST.fos - 1, 3.6, 0], az: 0, el: 6, dist: 40 }, lit: 'margin', look: {}, scene: 'fos',
    fig: "Tegangan kerja terhadap kuat luluh",
  },
  {
    kicker: "B3.2 · IB Design Technology HL", title: "Rangka, cangkang, dan massa", sub: "tiga cara menahan beban",
    body: `
      <p class="lede">Struktur, alami maupun buatan, menanggung beban dengan salah satu dari tiga cara, dan banyak produk menggabungkannya.</p>
      ${tbl(['structure', "cara menahan beban", 'examples'], M.KINDS.map(([n, d, e]) => [`<b>${n}</b>`, d, e]))}
      <ul>
        <li><b>Rangka</b> memakai sedikit bahan: beban merambat di sepanjang batang ramping menuju sambungan. Rangka ringan dan mudah dibuat dari tabung, batang, dan profil stok, tetapi setiap sambungan harus dirancang.</li>
        <li><b>Cangkang</b> tipis dan melengkung; lengkungannya menyebarkan beban ke seluruh kulit, sehingga lembaran tipis menjadi kaku. Cangkang cocok untuk produk cetak dan press (botol, helm, bodi mobil) tetapi lemah terhadap beban titik yang tajam dan dapat menekuk atau penyok.</li>
        <li>Struktur <b>massa</b> mengandalkan beratnya sendiri untuk menahan guling dan geser. Struktur ini sederhana dan awet tetapi berat, dan memakai banyak bahan.</li>
      </ul>
      <p>Mobil menggabungkan bodi cangkang dengan rangka ambang dan tiang; dudukan monitor adalah alas massa di bawah lengan rangka.</p>`,
    cam: { target: [ST.kinds, 2.4, 0], az: 10, el: 16, dist: 56 }, lit: 'frame', look: {}, scene: 'kinds',
    fig: "Sebuah rangka, sebuah cangkang, dan sebuah massa",
  },
  {
    kicker: "A3.2 · IB Design Technology HL", title: "Triangulasi", sub: "mengapa rangka dibuat dari segitiga",
    body: `
      <p class="lede">Persegi panjang batang yang disambung pin bukanlah struktur melainkan <b>mekanisme</b>: jika didorong ke samping, ia miring menjadi jajar genjang (<b>racking</b>), karena sudutnya dapat berubah sementara setiap batang mempertahankan panjangnya.</p>
      <p><b>Segitiga</b> tidak dapat melakukannya. Tiga sisi yang panjangnya tetap menetapkan ketiga sudutnya, sehingga segitiga batang berpin bersifat kaku. Menambahkan satu penguat <b>diagonal</b> mengubah persegi menjadi dua segitiga, dan beban samping kini ditanggung di sepanjang diagonal sebagai dorongan atau tarikan, bukan melenturkan sambungan.</p>
      <p>Pada gambar, kedua rangka menerima beban samping yang sama. Persegi miring hingga ${M.RACK}°; rangka berpenguat tidak bergerak.</p>
      <p>Triangulasi ada di mana-mana: berlian rangka sepeda (dua segitiga), pengaku silang rak atau perancah, penguat gerbang, rangka kuda-kuda atap, kisi derek. Sambungan kaku (dilas atau dilem) juga dapat menghentikan racking, tetapi lalu harus menahan lentur, sehingga membutuhkan lebih banyak bahan daripada penguat.</p>`,
    cam: { target: [ST.triang + 0.6, 2.8, 0], az: 0, el: 8, dist: 40 }, lit: 'diagonal', look: {}, scene: 'triang',
    fig: "Persegi yang mengalami racking dan persegi berpenguat yang tidak",
  },
  {
    kicker: "A3.2 · IB Design Technology HL", title: "Rangka batang sederhana", sub: "mencari gaya pada batang-batangnya",
    body: `
      <p class="lede"><b>Rangka batang</b> (truss) adalah rangka bersegitiga yang batang-batangnya hanya menanggung tarik atau tekan. Gaya pada rangka batang sederhana berasal dari keseimbangan gaya pada setiap sambungan.</p>
      <p>Dua kasau sepanjang ${f(Tr.raft, 1)} m bertemu ${Tr.h} m di atas batang tarik sepanjang ${Tr.L} m, sehingga setiap kasau naik pada θ dengan tan θ = ${Tr.h} ÷ ${Tr.L / 2} (θ = ${f(thDeg, 1)}°, sin θ = ${f(Math.sin(Tr.th), 2)}, cos θ = ${f(Math.cos(Tr.th), 2)}). Beban <i>P</i> = ${Tr.P} kN tergantung pada puncak.</p>
      <p>Karena simetri, setiap tumpuan mendorong ke atas dengan <i>P</i>/2 = ${f(Tr.R, 1)} kN. Pada sambungan tumpuan, bagian vertikal kasau harus menyeimbangkan reaksi itu:</p>
      <div class="eq">${tex(String.raw`F_\text{rafter}\sin\theta = \frac{P}{2} \;\Rightarrow\; F_\text{rafter} = \frac{${f(Tr.R, 1)}}{${f(Math.sin(Tr.th), 2)}} = ${f(Tr.Fr, 1)}\ \text{kN (compression)}`)}</div>
      <p>dan bagian horizontalnya diseimbangkan oleh batang tarik:</p>
      <div class="eq">${tex(String.raw`F_\text{tie} = F_\text{rafter}\cos\theta = ${f(Tr.Fr, 1)}\times${f(Math.cos(Tr.th), 2)} = ${f(Tr.Ft, 1)}\ \text{kN (tension)}`)}</div>
      <p>Kasau mendorong sambungan (anak panah menuju sambungan); batang tarik menarik (anak panah menjauh). Setiap gaya batang lebih besar daripada bagian beban, ${f(Tr.Fr / Tr.R, 2)} kali bebannya di sini: semakin landai atap, semakin kecil sin θ dan semakin besar gayanya. Batang tarik dapat berupa batang baja; kasau, dalam tekan, harus menahan tekuk dan dibuat lebih dalam.</p>`,
    cam: { target: [ST.truss, 3, 0], az: 0, el: 6, dist: 34 }, lit: 'rafters', look: {}, scene: 'truss',
    fig: "Rangka batang dua kasau di bawah beban",
  },
  {
    kicker: "B3.2 · IB Design Technology HL", title: "Balok dan profil I", sub: "material yang sama, dibentuk agar kaku",
    body: `
      <p class="lede">Balok menyalurkan beban melintasi celah dengan melentur. Seberapa jauh ia melentur bergantung pada bahannya (<i>E</i>), bentangnya, dan <b>bentuk penampangnya</b>, yang diukur oleh <b>momen kedua luas</b> (momen inersia penampang) <i>I</i>.</p>
      <p><i>I</i> bertambah menurut kuadrat jarak setiap bagian bahan dari sumbu netral. Bahan di dekat sisi atas dan bawah, tempat tegangan lentur terbesar, paling berperan; bahan di dekat tengah hampir tidak membantu. Untuk persegi panjang selebar <i>b</i> dan sedalam <i>h</i>, <i>I</i> = <i>bh</i>³/12, sehingga melipatduakan kedalaman membuat balok delapan kali lebih kaku.</p>
      <p>Gambar ini melenturkan tiga balok aluminium, masing-masing dengan penampang ${FLAT.area} mm² yang sama (jadi massa yang sama), pada bentang ${B.L} mm di bawah ${B.F} N:</p>
      ${tbl(['section', "<i>I</i> (mm⁴)", "lebih kaku daripada pipih", "defleksi (mm)"], M.SECTIONS.map(s => [s.n, s.I.toLocaleString('en-US'), `${r0(s.ratio)}×`, f(s.d, 2)]))}
      <p>dengan δ = <i>FL</i>³/(48<i>EI</i>). Memiringkan papan berdiri membuatnya ${r0(EDGE.ratio)} kali lebih kaku; penampang I menaruh sebagian besar luasnya pada dua <b>sayap</b> yang jauh dari sumbu, dihubungkan oleh <b>badan</b> yang tipis, dan ${r0(IB.ratio)} kali lebih kaku lagi tanpa bahan tambahan. Penampang kotak dan tabung bekerja dengan cara yang sama dan juga menahan puntiran, itulah sebabnya rangka memakai tabung.</p>`,
    cam: { target: [ST.beams - 1, 3.3, 0], az: 20, el: 14, dist: 42 }, lit: 'ibeam', look: {}, scene: 'beams',
    fig: "Tiga balok dengan luas sama",
  },
  {
    kicker: "B3.2 · IB Design Technology HL", title: "Memilih sebuah struktur", sub: "bangku kemah",
    body: `
      <p class="lede">Memilih struktur berarti mencocokkan cara ia menanggung beban dengan apa yang harus dilakukan produk: bebannya (dan bagaimana bervariasi), massa, ukuran, biaya, bahan dan proses yang tersedia, dan cara pengguna menanganinya.</p>
      <p>Bangku berkemah harus menahan orang dewasa, ringan dibawa, dan kecil saat dilipat. <b>Rangka</b> cocok untuknya: tiga kaki tabung aluminium, ditriangulasi oleh dudukan, dengan dudukan <b>tekstil</b> yang hanya pernah menanggung tarik. Tiga kaki selalu berdiri kokoh di tanah yang tidak rata.</p>
      <p>Periksa kaki-kakinya untuk pengguna ${St.m} kg yang duduk dengan keras, melipatduakan beban sesaat (faktor dinamis ${St.dyn}). Setiap kaki miring ${St.ang}° dari vertikal:</p>
      <div class="eq">${tex(String.raw`F_\text{leg} = \frac{${St.dyn}\times${St.m}\times${M.G}}{${St.legs}\cos ${St.ang}^\circ} = ${r0(St.leg)}\ \text{N}, \qquad \sigma = \frac{${r0(St.leg)}}{${f(St.A, 1)}\ \text{mm}^2} = ${f(St.sigma, 1)}\ \text{MPa}`)}</div>
      <p>untuk tabung ${St.D} mm dengan dinding ${St.t} mm. Dibandingkan dengan ${R.sy} MPa aluminium, itu adalah faktor keamanan sekitar ${r0(St.fos)} terhadap hancur; batas sebenarnya adalah tekuk kaki yang ramping dan kekuatan sambungan, yang akan diuji pada purwarupa.</p>
      <ul>
        <li><b>Rangka</b>: ringan, dapat dilipat datar, murah dari tabung stok; sambungan perlu dirancang.</li>
        <li><b>Cangkang</b>: bangku plastik cetak, dapat ditumpuk dan satu komponen, tetapi besar dibawa.</li>
        <li><b>Massa</b>: dudukan dari gelondongan kayu padat: stabil dan sederhana, jauh terlalu berat untuk dibawa.</li>
      </ul>`,
    cam: { target: [ST.choose, 3.6, 0], az: 24, el: 16, dist: 30 }, lit: 'legs', look: {}, scene: 'choose',
    fig: "Bangku berkaki tiga di bawah orang yang duduk",
  },
];

const load = s => { const a = M.shelfAt(M.U(s, 'loads')); return S.Wd + S.Wl * a.books + S.Wb * a.ring; };
export const PLATES = {
  shelf: { text: `Papan rak: panjang ${S.L} m, ${S.m} kg. Beratnya adalah beban mati, tersebar di sepanjangnya.`, facts: s => [["beban mati", `${f(S.Wd, 1)} N`], ["total saat ini", `${r0(load(s))} N`]] },
  brackets: { text: "Dua braket menyalurkan rak ke dinding dan lantai.", facts: s => [['each', `${r0(load(s) / 2)} N`]] },
  deadload: { text: "Beban mati: berat struktur itu sendiri. Tidak pernah berubah.", facts: () => [['board', `${f(S.Wd, 1)} N`]] },
  books: { text: "Beban hidup: buku-buku. Diletakkan dan diambil.", facts: () => [['books', `${f(S.Wl, 1)} N`]] },
  dropbox: { text: "Kotak yang dijatuhkan adalah beban dinamis: rak melampaui hingga dua kali lenturan statis, lalu bergetar mereda.", facts: s => [['box', `${f(S.Wb, 1)} N`], ['peak', `${f(S.peak, 1)} N`], ['now', `${r0(S.Wb * M.shelfAt(M.U(s, 'loads')).ring)} N`]] },
  reactions: { text: "Braket mendorong ke atas, masing-masing dengan setengah dari total beban.", facts: s => [['each', `${r0(load(s) / 2)} N`]] },
  ...Object.fromEntries(M.FORCES.map(([n, d, e]) => [n, { text: `${cap(n)} ${d}.`, facts: () => [['examples', e]] }])),
  rod: { text: `Batang gantungan aluminium, lebar ${R.d} mm. Pemanjangannya digambar 200 kali lebih besar.`, facts: s => { const F = R.F * M.sweep(M.U(s, 'stress'), 0, 1), sg = F / R.A; return [['F', `${r0(F)} N`], ['σ', `${f(sg, 1)} MPa`], ['ΔL', `${f(sg / (R.E * 1000) * R.L, 2)} mm`]]; } },
  beamtop: { text: "Balok tempat batang tergantung.", facts: () => [] },
  weight: { text: "Beban pada batang.", facts: () => [['maximum', `${R.F} N`]] },
  ssline: { text: "Tegangan terhadap regangan: garis lurus berkemiringan E sampai kekuatan luluh.", facts: () => [['E', `${R.E} GPa`], ['yield', `${R.sy} MPa`]] },
  working: { text: "Tegangan kerja, F/A, pada setiap batang di bawah beban yang sama.", facts: () => [[`${R.d} mm`, `${f(R.sigma, 1)} MPa`], [`${Fo.d2} mm`, `${f(Fo.s2, 1)} MPa`]] },
  margin: { text: "Selisih antara tegangan kerja dan luluh. FoS = luluh ÷ kerja.", facts: () => [[`${R.d} mm`, `FoS ${f(Fo.now, 2)}`], [`${Fo.d2} mm`, `FoS ${f(Fo.fos2, 2)}`]] },
  yieldline: { text: "Kekuatan luluh aluminium 6061-T6 (umumnya).", facts: () => [['σ_y', `${R.sy} MPa`]] },
  need: { text: `Tegangan kerja terbesar yang mempertahankan faktor keamanan ${Fo.need}.`, facts: () => [['limit', `${f(R.sy / Fo.need, 1)} MPa`], ["batang terkecil", `${f(Fo.dreq, 2)} mm`]] },
  sections: { text: "Kedua batang dilihat dari ujungnya. Luas bertambah menurut kuadrat diameter.", facts: () => [[`${R.d} mm`, `${f(R.A, 1)} mm²`], [`${Fo.d2} mm`, `${f(Fo.A2, 1)} mm²`]] },
  ...Object.fromEntries(M.KINDS.map(([n, d, e]) => [n, { text: `Struktur ${n}: ${d}.`, facts: () => [['examples', e]] }])),
  kload: { text: "Sebuah beban ditekan pada setiap struktur bergantian.", facts: s => [['on', M.KINDS[M.cycle(s, 'kinds', 3).k][0]]] },
  square: { text: "Empat batang dan empat sambungan pin: ia dapat berubah bentuk tanpa ada batang yang berubah panjang.", facts: s => [['lean', `${r0(M.RACK * M.sweep(M.U(s, 'triang'), 0, 1))}°`]] },
  braced: { text: "Persegi yang sama dibagi menjadi dua segitiga. Ia mempertahankan bentuknya.", facts: () => [['lean', '0°']] },
  diagonal: { text: "Penguat diagonal: satu batang membuat rangka kaku. Didorong ke arah ini ia adalah batang tekan; didorong ke arah lain, batang tarik.", facts: () => [] },
  push: { text: "Beban samping yang sama pada kedua rangka.", facts: () => [] },
  rafters: { text: "Kasau menyalurkan beban ke tumpuan dalam tekan.", facts: s => [['force', `${f(Tr.Fr * M.sweep(M.U(s, 'truss'), 0, 1), 1)} kN T`], ["pada beban penuh", `${f(Tr.Fr, 1)} kN`]] },
  tie: { text: "Batang tarik menahan kaki-kaki kasau agar tidak menjauh, dalam tarik.", facts: s => [['force', `${f(Tr.Ft * M.sweep(M.U(s, 'truss'), 0, 1), 1)} kN T`], ["pada beban penuh", `${f(Tr.Ft, 1)} kN`]] },
  supports: { text: "Pin di satu ujung dan rol di ujung lainnya, sehingga rangka batang dapat memuai bebas.", facts: s => [['each', `${f(Tr.R * M.sweep(M.U(s, 'truss'), 0, 1), 1)} kN`]] },
  apexload: { text: "Beban di puncak.", facts: s => [['P', `${f(Tr.P * M.sweep(M.U(s, 'truss'), 0, 1), 1)} kN`]] },
  ...Object.fromEntries(M.SECTIONS.map(x => [x.k, { text: `${cap(x.n)}: penampang ${x.area} mm².`, facts: () => [['I', `${x.I.toLocaleString('en-US')} mm⁴`], ['deflection', `${f(x.d, 2)} mm`]] }])),
  bsupports: { text: "Penyangga di bawah tiap ujung tiap balok.", facts: () => [['span', `${B.L} mm`]] },
  bload: { text: "Beban yang sama di tengah setiap balok.", facts: () => [['F', `${B.F} N`]] },
  legs: { text: `Tiga kaki tabung aluminium, ${St.D} mm × ${St.t} mm, dalam tekan.`, facts: s => [["per kaki saat ini", `${r0(St.W * M.sitAt(M.U(s, 'choose')) / St.legs / Math.cos(St.ang * Math.PI / 180))} N`], ['design', `${r0(St.leg)} N`]] },
  seat: { text: "Dudukan tekstil dalam tarik di antara kaki-kaki.", facts: () => [] },
  sitter: { text: `Seorang pengguna ${St.m} kg. Duduk dengan keras sesaat melipatduakan beban.`, facts: s => [["beban saat ini", `${r0(St.W * M.sitAt(M.U(s, 'choose')))} N`]] },
};
