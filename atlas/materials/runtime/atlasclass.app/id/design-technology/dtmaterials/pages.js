// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tbl } from '../dt.js';
import { tex } from '../engine/tex.js';

const f = M.f, r0 = M.r0, D = M.DENS, R = M.ROD, C = M.CONC, S = M.STIFF, P = M.PAN, W = M.WIRE;
const cap = s => s[0].toUpperCase() + s.slice(1);
const [ST_T, AL_T, CF_T] = M.TUBES;
const strain = E => f(M.SIG / E, 2);

export const PAGES = [
  {
    kicker: "Bab 3", title: "Bahan", sub: "sifat, kelas, dan pemilihan",
    body: `
      <p class="lede">Setiap produk adalah pilihan bahan. Rangka sepeda, cangkir, casing ponsel, dan kemeja masing-masing memakai bahan yang dipilih karena apa yang harus dilakukannya, harganya, dan apa yang terjadi padanya setelah itu.</p>
      <p>Perancang mengelompokkan bahan ke dalam beberapa <b>kelas</b>: logam, polimer, keramik, komposit, kayu, tekstil, dan bahan cerdas. Dalam setiap kelas, anggotanya berbagi struktur, sehingga berbagi keluarga sifat.</p>
      <p>Bab ini mengukur sifat-sifat itu seperti yang dilakukan laboratorium bahan: <b>massa jenis</b>, <b>kekuatan</b>, <b>kekakuan</b>, <b>ketangguhan</b>, <b>kekerasan</b>, dan <b>konduktivitas</b>, masing-masing dengan contoh soal. Kemudian bab ini memakainya untuk <b>memilih</b> bahan bagi sebuah produk, dengan bagan sifat yang menempatkan setiap kelas dalam satu halaman, dan menimbang hasilnya terhadap biaya, ketersediaan, dan keberlanjutan.</p>`,
    cam: { target: [ST.classes, 1.4, 0], az: 0, el: 20, dist: 66 }, lit: 'classmark', look: {}, scene: 'classes',
    fig: "Tujuh kelas material",
  },
  {
    kicker: "A3.1 · IB Design Technology", title: "Kelas material", sub: "logam, polimer, keramik, komposit, kayu, tekstil",
    body: `
      ${tbl(['class', 'examples', "sifat tipikal"], [
        ["<b>logam</b>", "fero: baja karbon rendah, baja nirkarat, besi cor; nonfero: aluminium, tembaga, titanium; paduan seperti kuningan", "kuat, kaku, tangguh, liat; menghantarkan panas dan listrik"],
        ["<b>polimer</b>", "termoplastik: PP, PET, ABS, PLA, akrilik; termoset: epoksi, melamin, resin poliester", "ringan, murah dicetak, isolator; kekakuan rendah"],
        ["<b>keramik</b>", "keramik tanah liat, kaca, alumina, beton", "keras, kaku, tahan panas; getas; lemah dalam tarik"],
        ["<b>komposit</b>", "CFRP, GFRP, beton bertulang, kayu lapis", "dirancang khusus: serat kuat menanggung beban, matriks menahan serat"],
        ["<b>kayu</b>", "kayu keras (ek, beech), kayu lunak (pinus), papan olahan (MDF, kayu lapis)", "ringan, terbarukan; sifatnya bergantung pada arah serat"],
        ["<b>tekstil</b>", "serat alami (kapas, wol, sutra) dan sintetis (poliester, nilon)", "lentur, ringan; ditenun atau dirajut menjadi lembaran"],
      ])}
      <p>Gambar ini memanaskan dua polimer. <b>Termoplastik</b> tersusun dari rantai panjang yang saling terikat hanya oleh gaya lemah. Ketika dihangatkan dari ${M.TEMP.room} °C menuju ${M.TEMP.hot} °C, rantainya bergeser melewati satu sama lain, plastik melunak, dan dapat dicetak berulang kali, sehingga dapat didaur ulang. <b>Termoset</b> mengeras ketika rantainya disambung oleh ikatan silang yang kuat; panas tidak dapat membatalkannya, sehingga ia tetap kaku (sampai hangus) dan tidak dapat dilelehkan lagi. Itulah sebabnya gagang ketel dan perlengkapan listrik terbuat dari termoset.</p>`,
    cam: { target: [ST.plastics, 3, 0], az: 0, el: 12, dist: 58 }, lit: 'xlinks', look: {}, scene: 'plastics',
    fig: "Termoplastik dan termoset, dipanaskan",
  },
  {
    kicker: "A3.1 · IB Design Technology", title: "Material pintar", sub: "sifat yang menanggapi rangsangan",
    body: `
      <p class="lede"><b>Bahan cerdas</b> (smart material) mengubah salah satu sifatnya sebagai tanggapan terhadap perubahan di sekitarnya, seperti suhu, cahaya, tegangan, atau medan listrik, dan kembali seperti semula ketika rangsangan hilang.</p>
      ${tbl(['material', 'stimulus', 'response', "digunakan dalam"], [
        ["<b>paduan memori bentuk</b> (nitinol)", 'temperature', "kembali ke bentuk yang dilatihkan", "bingkai kacamata, aktuator, stent"],
        ["<b>pigmen termokromik</b>", 'temperature', "changes color", "ketel, sendok bayi, cangkir"],
        ["<b>fotokromik</b>", "sinar UV", 'darkens', "lensa yang menggelap di bawah sinar Matahari"],
        ["<b>piezoelektrik</b>", 'stress', "menghasilkan tegangan (dan melengkung di bawah tegangan)", "pemantik gas, sensor, bel"],
        ["<b>fluida elektro- dan magnetoreologis</b>", "medan listrik atau magnet", "mengental hampir menjadi padat", "peredam pada suspensi mobil"],
        ["<b>QTC</b> (komposit penerobosan kuantum)", 'pressure', "isolator menjadi penghantar", "sakelar sentuh"],
      ])}
      <p>Pada gambar, pegas nitinol dipipihkan dalam keadaan dingin dan tetap pipih ketika beban dilepas. Ketika dipanaskan melewati suhu <b>austenit selesai</b> (austenite finish), di sini sekitar ${M.SMA.af} °C, struktur kristalnya berubah kembali dan ia melenting ke panjang yang telah dilatihkan, dengan gaya nyata: cukup untuk menggerakkan aktuator kecil tanpa motor. Ubin termokromik di sampingnya berubah warna pada pemanasan yang sama.</p>`,
    cam: { target: [ST.sma, 2, 0], az: 18, el: 14, dist: 42 }, lit: 'spring', look: {}, scene: 'sma',
    fig: "Pegas memori bentuk dan ubin termokromik",
  },
  {
    kicker: "A3.1 · IB Design Technology", title: "Massa jenis dan kekuatan", sub: "massa per volume; tegangan yang dapat ditanggung suatu bahan",
    body: `
      <p class="lede"><b>Massa jenis</b> adalah massa per satuan volume. Sebuah balok aluminium ${D.a} × ${D.b} × ${D.c} mm dengan massa ${D.m} g:</p>
      <div class="eq">${tex(String.raw`\rho = \frac{m}{V} = \frac{${D.m}\ \text{g}}{${D.V}\ \text{cm}^3} = ${f(D.rho, 1)}\ \text{g/cm}^3`)}</div>
      <p><b>Tegangan</b> adalah gaya pada setiap satuan penampang, σ = <i>F</i>/<i>A</i>, dalam N/mm² (= MPa). Batang aluminium ${R.d} mm yang ditarik dengan ${R.F} N:</p>
      <div class="eq">${tex(String.raw`\sigma = \frac{F}{A} = \frac{${R.F}\ \text{N}}{\pi (${R.d}\ \text{mm})^2/4} = \frac{${R.F}}{${f(R.A, 1)}} = ${f(R.sigma, 1)}\ \text{MPa}`)}</div>
      <p><b>Kekuatan</b> suatu bahan adalah tegangan yang dapat ditanggungnya sebelum gagal, dan dapat bergantung pada arah beban. <b>Kekuatan tarik</b> menahan tarikan; <b>kekuatan tekan</b> menahan pemampatan. Beton adalah contoh klasik: ia hancur pada sekitar ${C.comp} MPa tetapi retak pada sekitar ${C.tens} MPa dalam tarik. Pada gambar, kedua spesimen ${C.d} mm punya penampang ${r0(C.A)} mm² yang sama; batang yang ditarik retak pada ${f(C.Ft, 1)} kN, sedangkan silinder menahan sepuluh kali lipatnya, ${f(C.Fc, 1)} kN, sebelum hancur. Karena itu balok beton diperkuat dengan batang baja di bagian yang ditarik.</p>`,
    cam: { target: [ST.strength - 2, 2.4, 0], az: 12, el: 14, dist: 60 }, lit: 'tensbar', look: {}, scene: 'strength',
    fig: "Beton dalam tekan dan dalam tarik",
  },
  {
    kicker: "A3.1 · IB Design Technology", title: "Kekakuan", sub: "Modulus Young, E = σ/ε",
    body: `
      <p class="lede"><b>Kekakuan</b> adalah hambatan terhadap pelenturan atau peregangan di bawah beban. Kekakuan diukur oleh <b>modulus Young</b> <i>E</i>, perbandingan tegangan terhadap <b>regangan</b> selama bahan masih elastis (melenting kembali ketika beban dilepas).</p>
      <p>Regangan adalah perubahan panjang secara pecahan, ε = Δ<i>L</i>/<i>L</i>, tanpa satuan. Sebuah pengikat baja sepanjang ${S.L} mm memanjang ${S.dL} mm di bawah tegangan ${S.sigma} MPa:</p>
      <div class="eq">${tex(String.raw`\varepsilon = \frac{\Delta L}{L} = \frac{${S.dL}}{${S.L}} = ${S.eps}, \qquad E = \frac{\sigma}{\varepsilon} = \frac{${S.sigma}\ \text{MPa}}{${S.eps}} = ${r0(S.E * 1000)}\ \text{MPa} = ${S.E}\ \text{GPa}`)}</div>
      ${tbl(['material', "<i>E</i> (GPa)"], M.MODS.map(([n, e]) => [n, `${e}`]))}
      <p>Pada gambar, tiga batang menanggung tegangan yang sama, naik sampai ${M.SIG} MPa. Pada grafik σ terhadap ε, setiap bahan adalah garis lurus yang kemiringannya adalah <i>E</i>: semakin curam, semakin kaku. Pada ${M.SIG} MPa baja telah teregang ${strain(200)} × 10⁻³, CFRP ${strain(110)} × 10⁻³ dan aluminium ${strain(70)} × 10⁻³, hampir tiga kali baja. (Pemanjangan batang digambar diperbesar.) <b>Elastisitas</b> adalah sifat melenting kembali ini; melewati batas elastis, bahan berdeformasi secara <b>plastis</b>, secara permanen.</p>`,
    cam: { target: [ST.stiff - 0.8, 2.4, 0], az: 0, el: 8, dist: 58 }, lit: 'e_steel', look: {}, scene: 'stiff',
    fig: "Tiga material di bawah satu tegangan",
  },
  {
    kicker: "A3.1 · IB Design Technology", title: "Ketangguhan, keuletan, dan kekerasan", sub: "bagaimana material gagal",
    body: `
      <p class="lede"><b>Ketangguhan</b> adalah energi yang diserap bahan sebelum patah: luas di bawah kurva tegangan–regangannya. Bahan yang tangguh menahan retak dan benturan; bahan <b>getas</b> patah tanpa banyak peringatan.</p>
      <p>Gambar ini menggambar dua kurva (nilai ilustratif). Logam <b>liat</b> (ductile) luluh pada ${M.DUCT.sy} MPa, mengeras kerja sampai ${M.DUCT.su} MPa, dan memanjang hingga ${M.PCT_EL}% sebelum putus; <b>keliatan</b> (ductility) adalah kemampuan ditarik memanjang (menjadi kawat, misalnya) tanpa putus, dan dinyatakan sebagai persentase perpanjangan. Keramik putus pada ${M.BRIT.sf} MPa setelah regangan hanya ${f(M.BRIT.ef * 1000, 2)} × 10⁻³. Keramik itu hampir sama kuatnya, tetapi luas di bawah kurvanya adalah</p>
      <div class="eq">${tex(String.raw`\text{ductile: } \approx ${r0(M.TOUGH_D)}\ \text{MJ/m}^3, \qquad \text{brittle: } \tfrac12 (${M.BRIT.sf})(${f(M.BRIT.ef, 5)}) = ${f(M.TOUGH_B, 2)}\ \text{MJ/m}^3`)}</div>
      <p>sehingga logam itu sekitar ${r0(M.TOUGH_D / M.TOUGH_B)} kali lebih tangguh. <b>Kemudahan ditempa</b> (malleability) adalah kemampuan padanannya untuk dipalu atau digilas menjadi bentuk dalam tekan.</p>
      <p><b>Kekerasan</b> adalah hambatan terhadap goresan, aus, dan lekukan. Kekerasan diuji dengan menekan indentor keras pada beban tertentu dan mengukur lekukannya:</p>
      ${tbl(['test', "indentor; apa yang diukur"], M.HARD.map(([t, d]) => [`<b>${t}</b>`, d]))}`,
    cam: { target: [ST.tough - 2, 2.2, 0], az: 8, el: 10, dist: 58 }, lit: 'toughness', look: {}, scene: 'tough',
    fig: "Ketangguhan sebagai luas; uji kekerasan",
  },
  {
    kicker: "A3.1 · IB Design Technology", title: "Konduktivitas termal dan listrik", sub: "seberapa baik kalor dan arus melewatinya",
    body: `
      <p class="lede"><b>Konduktivitas termal</b> <i>k</i> mengukur seberapa mudah panas mengalir melalui bahan; <b>resistivitas listrik</b> ρ mengukur seberapa kuat bahan menentang arus (kebalikannya adalah konduktivitas listrik).</p>
      ${tbl(['material', "<i>k</i> (W/m K)", "resistivitas (Ω m)"], M.COND.map(([n, k, , rho]) => [n, `${k}`, rho < 1 ? `${f(rho * 1e8, 1)} × 10⁻⁸` : `sekitar 10¹²`]).concat(M.MORE_K.map(([n, k]) => [n, `${k}`, 'insulator'])))}
      <p>Pada gambar, empat batang 200 mm berdiri di atas satu balok panas. Panas mencapai kira-kira 2√(α<i>t</i>) di sepanjang setiap batang, dengan α adalah difusivitas termal. Setelah ${M.HEAT_T} detik, panas telah merambat ${M.COND.map(([n, , a]) => `${r0(M.front(a, M.HEAT_T) * 1000)} mm sepanjang ${n}`).join(', ')}.</p>
      <p>Panas yang mengalir melalui dasar panci setebal ${P.L * 1000} mm, berluas ${P.A} m², dengan beda suhu ${P.dT} °C di antara kedua sisinya:</p>
      <div class="eq">${tex(String.raw`P = \frac{kA\Delta T}{L} = \frac{${P.k}\times${P.A}\times${P.dT}}{${P.L}} = ${r0(P.P)}\ \text{W}`)}</div>
      <p>dan hambatan kawat tembaga sepanjang ${W.L} m dengan penampang ${f(W.A * 1e6, 1)} mm², <i>R</i> = ρ<i>L</i>/<i>A</i>:</p>
      <div class="eq">${tex(String.raw`R = \frac{(1.7\times10^{-8})(${W.L})}{${f(W.A * 1e6, 1)}\times10^{-6}} = ${f(W.R, 3)}\ \Omega`)}</div>
      <p>Karena itu panci terbuat dari logam dan gagangnya dari polimer atau kayu; kawat terbuat dari tembaga berselubung PVC.</p>`,
    cam: { target: [ST.conduct + 1, 1.8, 0], az: 0, el: 22, dist: 52 }, lit: 'fronts', look: {}, scene: 'conduct',
    fig: "Kalor menjalar sepanjang empat batang",
  },
  {
    kicker: "B3.1 · IB Design Technology", title: "Bagan sifat", sub: "semua material dalam satu halaman",
    body: `
      <p class="lede"><b>Bagan Ashby</b> memplot satu sifat terhadap sifat lain untuk setiap bahan sekaligus, pada skala logaritmik sehingga busa dan baja sama-sama muat. Setiap keluarga bahan mengisi sebuah gelembung, karena setiap mutunya berbeda.</p>
      <p>Gambar ini memplot modulus Young terhadap massa jenis. Logam berada di kanan atas (kaku dan berat), polimer di tengah, elastomer dan busa di kiri bawah. Kayu punya dua gelembung: searah serat ia lebih dari sepuluh kali lebih kaku daripada melintang serat.</p>
      <p>Pada skala logaritmik, garis berkemiringan 1 menghubungkan bahan-bahan dengan <b>kekakuan spesifik</b> <i>E</i>/ρ yang sama. Garis pemandu merah menyapu dari <i>E</i>/ρ = ${M.GUIDE.lo} sampai ${M.GUIDE.hi}; setiap gelembung yang berubah biru di atasnya lebih kaku untuk bobotnya daripada garis itu. Kekakuan spesifik, di tengah setiap gelembung:</p>
      ${tbl(['material', "<i>E</i>/ρ (GPa per Mg/m³)"], [0, 1, 2, 4, 6, 9, 11].map(i => [M.ASHBY[i][0], f(M.specific(M.ASHBY[i]), 1)]))}
      <p>Baja, aluminium, dan titanium semuanya mendekati ${r0(M.specific(M.ASHBY[0]))}: bobot per bobot, kekakuannya hampir sama dalam tarik. CFRP lebih dari dua kali lebih baik, itulah sebabnya ia dipakai di tempat setiap gram berarti. Bagan untuk kekuatan, biaya, energi terkandung, atau konduktivitas dibaca dengan cara yang sama.</p>`,
    cam: { target: [ST.ashby, 1, 0], az: 0, el: 4, dist: 46 }, lit: 'guide', look: {}, scene: 'ashby',
    fig: "Modulus Young terhadap massa jenis",
  },
  {
    kicker: "B3.1 · IB Design Technology", title: "Memilih material", sub: "pipa bawah sepeda",
    body: `
      <p class="lede">Pemilihan bahan dimulai dari apa yang harus dilakukan komponen. Pipa sepeda harus <b>kaku</b> (tidak melentur di bawah pengendara) dan <b>ringan</b>, dan diameternya ditentukan oleh rancangan rangka.</p>
      <p>Untuk pipa berdinding tipis dengan diameter <i>D</i> dan dinding <i>t</i>, kekakuan lenturnya sebanding dengan <i>E t</i>. Jadi untuk kekakuan yang sama, dindingnya harus lebih tebal seiring <i>E</i> turun, <i>t</i> ∝ 1/<i>E</i>, dan massanya, ρπ<i>DtL</i>, berbanding ρ/<i>E</i>: pipa teringan adalah bahan dengan <i>E</i>/ρ tertinggi, yang dibaca langsung dari bagan.</p>
      <p>Ambil pipa ${M.TUBE.D} mm, ${M.TUBE.L * 1000} mm dengan dinding baja ${M.TUBE.t0} mm sebagai acuan:</p>
      ${tbl(['material', "<i>E</i> (GPa)", "dinding (mm)", "massa (g)"], M.TUBES.map(T => [T.n, `${T.E}`, f(T.t, 2), f(T.m * 1000, 0)]))}
      <div class="eq">${tex(String.raw`m_\text{steel} = \rho\pi D t L = ${ST_T.rho}\times\pi\times${M.TUBE.D / 1000}\times${f(ST_T.t / 1000, 3)}\times${M.TUBE.L} = ${f(ST_T.m, 3)}\ \text{kg}`)}</div>
      <p>Ketiga pipa melentur persis sama di bawah beban yang sama. Dinding aluminium ${f(AL_T.t, 2)} mm tetapi massanya, ${f(AL_T.m * 1000, 0)} g, hampir sama dengan baja, seperti yang diramalkan oleh <i>E</i>/ρ keduanya yang sama. Pipa CFRP ${f(CF_T.m * 1000, 0)} g, ${r0(100 * (1 - CF_T.m / ST_T.m))}% lebih ringan. (Dalam praktik, pipa aluminium dibuat lebih lebar, yang membantunya.)</p>`,
    cam: { target: [ST.tubes - 2.6, 2.4, 0], az: 14, el: 10, dist: 58 }, lit: 'tube_CFRP', look: {}, scene: 'tubes',
    fig: "Tiga tabung dengan kekakuan sama",
  },
  {
    kicker: "B3.1 · IB Design Technology", title: "Biaya, ketersediaan, dan keberlanjutan", sub: "sisa pertimbangan pilihan",
    body: `
      <p class="lede">Sifat-sifat mempersempit pilihan; keputusan akhir juga menimbang <b>biaya</b>, <b>ketersediaan</b>, dan <b>keberlanjutan</b>.</p>
      <p>Per kilogram, CFRP sekitar ${CF_T.cost} kali harga baja dan membutuhkan ${r0(CF_T.ee / ST_T.ee)} kali <b>energi terkandung</b> (energi yang dipakai untuk mengekstraksi dan mengolahnya). Tetapi sebuah rancangan memakai pipa, bukan kilogram. Dengan mengalikan massa setiap pipa (nilai kasar yang umum):</p>
      ${tbl(['tube', "massa (g)", "energi terkandung (MJ)", "harga ($)"], M.TUBES.map(T => [T.n, f(T.m * 1000, 0), f(T.energy, 1), f(T.price, 2)]))}
      <p>Pipa CFRP yang ringan kini memakai energi lebih sedikit daripada aluminium, meski masih lebih banyak daripada baja, dan harganya tetap jauh lebih tinggi. Sepeda kota mungkin memilih baja; sepeda balap, CFRP.</p>
      <ul>
        <li><b>Biaya</b>: bahan mentahnya, ditambah pengolahan; bahan murah yang sulit dibentuk bisa berbiaya lebih besar pada akhirnya.</li>
        <li><b>Ketersediaan</b>: bentuk dan ukuran stok, pasokan dari sedikit negara (sebagian logam adalah bahan baku kritis), waktu tunggu, pesanan minimum.</li>
        <li><b>Keberlanjutan</b>: energi dan karbon terkandung, apakah terbarukan atau dapat didaur ulang (baja dan aluminium mudah didaur ulang; termoset dan CFRP hampir tidak), toksisitas, dan masa pakai produk.</li>
        <li><b>Estetika dan budaya</b>: bagaimana tampilannya, rasanya, dan persepsinya; apa yang dipercaya pengguna.</li>
      </ul>`,
    cam: { target: [ST.impact, 1.2, 0], az: 0, el: 4, dist: 56 }, lit: 'pertube', look: {}, scene: 'impact',
    fig: "Per kilogram dan per tabung",
  },
];

const cls = M.CLASSES.reduce((a, [n, sub, ex]) => ({ ...a, [n === 'smart materials' ? 'smart' : n]: { text: `${cap(n)}: ${sub}.`, facts: () => [['sample', ex]] } }), {});
export const PLATES = {
  ...cls,
  classmark: { text: "Sebuah cincin berpindah dari satu kelas ke kelas berikutnya.", facts: s => [['class', M.CLASSES[M.cycle(s, 'classes', 7).k][0]]] },
  tplastic: { text: "Termoplastik: rantai panjang yang ditahan gaya lemah. Ketika dipanaskan, rantai bergeser melewati satu sama lain dan sampel melunak lalu melorot.", facts: s => [['temperature', `${r0(M.tempAt(M.U(s, 'plastics')))} °C`]] },
  tset: { text: "Termoset: rantai yang sama, berikatan silang. Ketika dipanaskan, nyaris tidak bergerak.", facts: () => [['remoldable', 'no']] },
  xlinks: { text: "Ikatan silang: ikatan kovalen kuat yang terbentuk ketika resin mengeras. Inilah sebabnya termoset tidak dapat dilelehkan kembali.", facts: () => [] },
  hotplate: { text: "Pelat panas di bawah kedua sampel.", facts: s => [['temperature', `${r0(M.tempAt(M.U(s, 'plastics')))} °C`], ['range', `${M.TEMP.room}–${M.TEMP.hot} °C`]] },
  spring: { text: "Pegas nitinol: berubah bentuk ketika dingin, ia memulihkan bentuk terlatihnya ketika dipanaskan melewati transisinya.", facts: s => [['heat', `${r0(100 * M.smaAt(M.U(s, 'sma')).heat)}%`], ['A_f', `${M.SMA.af} °C`]] },
  press: { text: "Beban menekan pegas yang dingin.", facts: () => [] },
  heater: { text: "Pemanas di bawah pegas.", facts: () => [] },
  thermo: { text: "Ubin termokromik: pigmennya berubah warna ketika menghangat.", facts: () => [] },
  compcyl: { text: `Silinder beton, selebar ${C.d} mm, dalam tekan.`, facts: s => [['load', `${r0(C.Fc * M.loadAt(M.U(s, 'strength')))} kN`], ["hancur pada", `${f(C.Fc, 1)} kN`]] },
  platens: { text: "Pelat baja mesin uji.", facts: () => [] },
  tensbar: { text: `Batang beton dengan penampang yang sama dalam tarik. Ia retak pada sepersepuluh beban.`, facts: () => [["retak pada", `${f(C.Ft, 1)} kN`], ["kekuatan tarik", `${C.tens} MPa`]] },
  loads: { text: "Beban: mendorong silinder, menarik batang.", facts: () => [['area', `${r0(C.A)} mm²`]] },
  block: { text: "Balok aluminium di atas timbangan.", facts: () => [['volume', `${D.V} cm³`], ['mass', `${D.m} g`], ['density', `${f(D.rho, 1)} g/cm³`]] },
  ...Object.fromEntries(M.ELINES.map(([n, E]) => [`e_${n}`, { text: `${cap(n)}: garis tegangan–regangannya berkemiringan E = ${E} GPa.`, facts: s => { const sg = M.sweep(M.U(s, 'stiff'), 0, M.SIG); return [['σ', `${r0(sg)} MPa`], ['ε', `${f(sg / E, 2)} × 10⁻³`]]; } }])),
  wall: { text: "Penyangga kaku yang menahan ujung kiri batang-batang.", facts: () => [] },
  ductile: { text: "Logam liat (ilustratif): luluh, pengerasan kerja, pengecilan leher, patah.", facts: () => [['yield', `${M.DUCT.sy} MPa`], ["kekuatan tarik", `${M.DUCT.su} MPa`], ['elongation', `${M.PCT_EL}%`]] },
  toughness: { text: "Luas di bawah kurva: energi yang diserap per satuan volume.", facts: () => [['ductile', `${r0(M.TOUGH_D)} MJ/m³`], ['brittle', `${f(M.TOUGH_B, 2)} MJ/m³`]] },
  brittle: { text: "Keramik getas: garis lurus sampai patah.", facts: () => [["patah pada", `${M.BRIT.sf} MPa`], ['strain', `${f(M.BRIT.ef * 1000, 2)} × 10⁻³`]] },
  indenter: { text: "Uji Vickers: piramida berlian ditekan masuk; diagonal lekukan memberi kekerasan.", facts: () => [] },
  hot: { text: "Balok panas yang memanasi salah satu ujung setiap batang.", facts: () => [] },
  fronts: { text: "Sejauh mana panas telah mencapai sepanjang setiap batang, kira-kira 2√(αt).", facts: s => { const t = M.HEAT_T * M.smooth(0.02, 0.85, M.U(s, 'conduct')); return M.COND.map(([n, , a]) => [n, `${r0(Math.min(M.front(a, t) * 1000, 200))} mm`]); } },
  ...Object.fromEntries(M.COND.map(([n, k, a, rho], i) => [`bar_${i}`, { text: `Batang ${n}, panjang 200 mm.`, facts: () => [['k', `${k} W/m K`], ['α', `${f(a * 1e6, 2)} mm²/s`]] }])),
  bubbles: { text: "Setiap keluarga bahan sebagai gelembung rentang massa jenis dan modulusnya.", facts: () => [] },
  beats: { text: "Gelembung di atas garis pemandu: lebih kaku untuk bobotnya.", facts: s => { const c = M.guideAt(M.U(s, 'ashby')); return [["mengalahkan E/ρ = " + f(c, 0), M.ASHBY.filter(r => M.specific(r) > c).map(r => r[0]).join(', ')]]; } },
  guide: { text: "Garis pemandu E/ρ = c, berkemiringan 1 pada skala logaritmik.", facts: s => [['c', f(M.guideAt(M.U(s, 'ashby')), 0)]] },
  supports: { text: "Penyangga di bawah ujung tiap tabung.", facts: () => [['span', `${M.TUBE.L * 1000} mm`]] },
  tload: { text: "Beban yang sama di tengah setiap pipa; masing-masing melentur sama besar (digambar diperbesar).", facts: () => [] },
  ...Object.fromEntries(M.TUBES.map(T => [`tube_${T.n}`, { text: `Pipa ${T.n}, selebar ${M.TUBE.D} mm.`, facts: () => [['E', `${T.E} GPa`], ['wall', `${f(T.t, 2)} mm`], ['mass', `${f(T.m * 1000, 0)} g`]] }])),
  massbars: { text: "Massa tiap tabung.", facts: () => M.TUBES.map(T => [T.n, `${f(T.m * 1000, 0)} g`]) },
  perkg: { text: "Energi terkandung dan harga per kilogram (nilai kasar yang umum).", facts: () => M.TUBES.map(T => [T.n, `${T.ee} MJ/kg, $${f(T.cost, 1)}/kg`]) },
  pertube: { text: "Per pipa: per kilogram dikali massa pipa.", facts: () => M.TUBES.map(T => [T.n, `${f(T.energy, 1)} MJ, $${f(T.price, 2)}`]) },
};
