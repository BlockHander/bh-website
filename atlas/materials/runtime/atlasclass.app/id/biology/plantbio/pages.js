// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 2) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const t = (x, n = 2) => (x < -1e-9 ? '-' : '') + Math.abs(x).toFixed(n);          // the same, for inside tex
const sg = (x, n = 1) => (x > 1e-9 ? '+' : '') + f(x, n);
const r0 = x => f(x, 0);
const { R, TK } = M;
const TAU = 2 * Math.PI;

export const PAGES = [
  {
    kicker: "Bab 10", title: "Transpor pada tumbuhan dan potensial air", sub: "xilem, floem, dan tarikan penguapan",
    body: `
      <p class="lede">Tumbuhan tidak punya jantung, namun ia mengangkat air dari akar ke daun yang tingginya puluhan meter dan mengirim gula ke mana pun dibutuhkan.</p>
      <p>Dua jaringan melakukan pengangkutan. <b>Xilem</b> membawa air dan ion mineral naik dari akar (biru pada gambar). <b>Floem</b> membawa gula, sebagai sukrosa, dari tempat gula dibuat atau disimpan ke tempat gula dipakai (merah), naik ke kuncup yang sedang tumbuh dan turun ke akar.</p>
      <p>Keduanya tidak memakai pompa dalam arti hewan. Air ditarik naik dari atas, oleh penguapan dari daun. Getah di floem didorong dari atas, oleh tekanan yang terbentuk di tempat gula dimuat.</p>
      <p>Bab ini mengikuti air melalui xilem, daun, dan jaringan batang serta akar; lalu gula melalui floem; kemudian <b>potensial air</b>, besaran yang menentukan arah gerak air dalam setiap kasus.</p>`,
    cam: { target: [ST.plant, 0.6, 0], az: 14, el: 8, dist: 31 }, lit: 'water', look: {}, scene: 'plant',
    fig: "Air naik, gula ke dua arah",
  },
  {
    kicker: "B3.2 · IB Biology", title: "Pembuluh xilem", sub: "tabung mati yang dibuat untuk air di bawah tegangan",
    body: `
      <p class="lede">Pembuluh xilem adalah kolom sel yang telah mati dan kosong, menyisakan dindingnya sebagai satu pipa panjang.</p>
      <table class="data">
        <tr><th>ciri</th><th>mengapa membantu</th></tr>
        <tr><td>dinding ujung larut</td><td>satu tabung berkesinambungan dari akar ke daun, sehingga kolom air tidak terputus</td></tr>
        <tr><td>tanpa sitoplasma atau inti (mati)</td><td>tidak ada yang menghalangi aliran; pembuluh sendiri tidak memakai energi</td></tr>
        <tr><td>dinding menebal oleh <b>lignin</b> berupa cincin atau spiral</td><td>kaku: dinding tidak runtuh ke dalam ketika air berada di bawah tegangan; cincin dan spiral tetap memungkinkan batang muda memanjang</td></tr>
        <tr><td><b>noktah</b>: celah pada lignin</td><td>air melintas ke samping menuju pembuluh berikutnya dan keluar ke sel daun</td></tr>
        <tr><td>sempit: lebarnya sekitar ${M.XYL_DIAM[0]}–${M.XYL_DIAM[1]} µm</td><td>adhesi pada dinding menopang lebih banyak kolom pada tabung yang sempit</td></tr>
      </table>
      <p>Lignin adalah polimer keras kedap air yang diendapkan pada dinding selulosa. Itulah yang membuat kayu berkayu.</p>
      <p>Aliran di xilem satu arah: ke atas, dari akar ke daun. Pada gambar, kolom (biru) naik melalui ${M.XYL.elements} elemen pembuluh, melewati tepi tempat dinding ujungnya dahulu berada.</p>
      <p>Konifer dan paku mengangkut air dalam <b>trakeid</b> sebagai gantinya: sel mati yang lebih sempit dengan ujung meruncing yang bernoktah, sehingga air berpindah dari satu ke yang berikutnya melalui noktah.</p>`,
    cam: { target: [ST.xylem + 0.3, 0, 0], az: 10, el: 10, dist: 27 }, lit: 'lignin', look: {}, scene: 'xylem',
    fig: "Sebuah pembuluh xilem, dipotong terbuka",
  },
  {
    kicker: "B3.2 · IB Biology", title: "Transpirasi", sub: "daun kehilangan air untuk memperoleh karbon dioksida",
    body: `
      <p class="lede"><b>Transpirasi</b> adalah hilangnya uap air dari daun dan batang tumbuhan. Itu adalah harga fotosintesis: stomata yang memasukkan CO<sub>2</sub> juga mengeluarkan air.</p>
      <p>Di dalam daun, air <b>menguap</b> dari dinding sel basah mesofil bunga karang ke ruang udara. Ruang udara itu jenuh, udara luar biasanya tidak, sehingga uap <b>berdifusi</b> keluar melalui stomata yang terbuka. Air yang ditarik dari xilem di tulang daun, melalui dinding sel, menggantikannya.</p>
      <p><b>Kutikula</b> berlilin menghentikan sebagian besar penguapan dari permukaan lainnya. <b>Sel penjaga</b> membuka dan menutup setiap stoma, lebih lebar saat terang, tertutup saat kekeringan (stoma pada gambar membuka dan menyempit).</p>
      <table class="data">
        <tr><th>faktor</th><th>laju</th><th>karena</th></tr>
        ${M.FACTORS.map(([a, d, w]) => `<tr><td>${a} meningkat</td><td>${d === 'up' ? 'rises' : 'falls'}</td><td>${w}</td></tr>`).join('')}
      </table>
      <p><b>Mengukurnya.</b> <b>Potometer</b> mengukur air yang diserap pucuk yang dipotong, yang mendekati air yang hilang. Gelembung udara dalam tabung kapiler bergerak ketika air tersedot masuk.</p>
      <p><b>Contoh.</b> Gelembung bergerak ${M.POTO.dist} mm dalam ${M.POTO.min} menit sepanjang kapiler berjari-jari ${M.POTO.r} mm. Volume yang diserap berbentuk silinder:</p>
      <div class="eq">${tex(String.raw`V = \pi r^2 L = \pi(${M.POTO.r})^2(${M.POTO.dist}) = ${M.POTO_VOL.toFixed(1)}\ \text{mm}^3`)}</div>
      <p>sehingga lajunya ${M.POTO_VOL.toFixed(1)} ÷ ${M.POTO.min} = ${f(M.POTO_RATE)} mm<sup>3</sup> (µL) per menit. Mengulangi dengan kipas, lampu, atau kantong plastik di atas pucuk menguji setiap faktor.</p>`,
    cam: { target: [ST.leaf + 0.3, -0.6, 0], az: 10, el: 12, dist: 41 }, lit: 'vapor', look: {}, scene: 'leaf',
    fig: "Daun dalam irisan",
  },
  {
    kicker: "B3.2 · IB Biology", title: "Kohesi dan tegangan", sub: "air ditarik dari atas",
    body: `
      <p class="lede">Penguapan di daun menarik air di xilem, dan tarikan itu mencapai akar di bawah, karena air saling melekat.</p>
      <p><b>Tegangan.</b> Saat air menguap dari dinding sel daun, lebih banyak air ditarik dari xilem untuk menggantikannya. Air di xilem berada di bawah <b>tegangan</b>: tekanan negatif, sebuah tarikan.</p>
      <p><b>Kohesi.</b> Molekul air bersifat polar dan membentuk ikatan hidrogen satu sama lain, sehingga kolom tetap menyatu dan tarikan diteruskan ke bawah. Rantai molekul pada gambar ditarik naik satu jarak setiap ${M.COH.run} s.</p>
      <p><b>Adhesi.</b> Air juga berikatan hidrogen dengan selulosa dan lignin dinding yang hidrofilik, yang membantu menahan kolom dan menarik air melalui dinding sel daun.</p>
      <p>Tumbuhan tidak mengeluarkan ATP untuk ini: energinya berasal dari Matahari, yang menguapkan air. Dinding berlignin penting di sini, karena di bawah tegangan, tabung lunak akan tersedot pipih.</p>
      <p>Potensial air, Ψ (halaman terakhir bab ini), turun di setiap langkah dari tanah ke udara, dan air bergerak menuruni lereng itu:</p>
      <table class="data">
        <tr>${M.PATH.map(([n]) => `<th>${n}</th>`).join('')}<th>udara, kelembapan ${Math.round(M.RH * 100)}%</th></tr>
        <tr>${M.PATH.map(([, v]) => `<td>${f(v, 1)} MPa</td>`).join('')}<td>${f(M.PSI_AIR, 0)} MPa</td></tr>
      </table>
      <p>Penurunan terbesar adalah dari daun ke udara, itulah sebabnya penguapan menggerakkan aliran. (Nilai dari tanah ke daun bersifat tipikal; nilai udara dihitung dari kelembapannya.)</p>
      <p><b>Seberapa kuat tarikannya?</b> Menahan kolom air memerlukan ${f(1 / M.MPA_HEIGHT * 100, 3)} MPa untuk setiap 100 m (1 MPa menahan ${r0(M.MPA_HEIGHT)} m). Pohon hidup tertinggi, sekitar ${M.TREE} m, memerlukan tegangan sekurang-kurangnya ${f(M.TREE_MPA)} MPa di puncaknya hanya untuk melawan gravitasi.</p>`,
    cam: { target: [ST.coh - 0.1, 0, 0], az: 4, el: 6, dist: 37 }, lit: 'chain', look: {}, scene: 'coh',
    fig: "Kolom yang ditahan oleh kohesi",
  },
  {
    kicker: "B3.2 · IB Biology", title: "Batang dalam irisan", sub: "cincin berkas pembuluh",
    body: `
      <p class="lede">Potong melintang batang muda dikotil (tumbuhan berbunga berdaun lebar), dan xilem serta floem terletak bersama dalam <b>berkas pembuluh</b>, tersusun dalam cincin.</p>
      <table class="data">
        <tr><th>jaringan</th><th>letak</th><th>tugas</th></tr>
        <tr><td>epidermis</td><td>lapisan terluar, setebal satu sel</td><td>perlindungan; kutikula berlilin mengurangi kehilangan air</td></tr>
        <tr><td>korteks</td><td>di antara epidermis dan berkas</td><td>pengisi, penyokong, penyimpan</td></tr>
        <tr><td>floem</td><td>sisi luar setiap berkas</td><td>membawa getah: sukrosa, asam amino</td></tr>
        <tr><td>kambium</td><td>di antara floem dan xilem</td><td>sel yang membelah dan membuat xilem dan floem baru</td></tr>
        <tr><td>xilem</td><td>sisi dalam setiap berkas</td><td>membawa air dan ion naik; ligninnya juga menopang batang</td></tr>
        <tr><td>empulur</td><td>bagian tengah</td><td>pengisi dan penyimpan</td></tr>
      </table>
      <p>Gambar memiliki ${M.STEM.bundles} berkas: xilem biru, floem merah. Air naik dari xilem; getah di floem bergerak ke dua arah.</p>
      <p>Cincin berkas di dekat sisi luar menahan pelengkungan, seperti tabung berongga. Pada akar susunannya berbeda: xilem berada di tengah (halaman berikutnya), yang menahan tarikan.</p>
      <p><b>Menggambar diagram denah.</b> Tunjukkan hanya garis besar jaringan, bukan sel satu per satu; pertahankan proporsi; gambar garis tunggal yang jelas dan beri label dengan garis penunjuk yang dibuat dengan penggaris.</p>`,
    cam: { target: [ST.stem, -0.8, 0], az: 16, el: 38, dist: 33 }, lit: 'sxylem', look: {}, scene: 'stem',
    fig: "Batang dikotil, irisan melintang",
  },
  {
    kicker: "B3.2 · IB Biology HL", title: "Akar dan tekanan akar", sub: "memompa ion untuk mendorong air naik",
    body: `
      <p class="lede">Akar menyerap air dan ion mineral dari tanah. Akar juga dapat mendorong air naik di xilem dari bawah: <b>tekanan akar</b>.</p>
      <p><b>Akar dalam irisan.</b> <b>Epidermis</b> menumbuhkan <b>rambut akar</b>, penjuluran panjang dan tipis yang memperbanyak permukaan yang bersentuhan dengan air tanah. Di dalamnya ada <b>korteks</b> yang lebar. Lalu cincin <b>endodermis</b>, yang pita Kaspari kedap airnya memaksa air dan ion melewati selnya, yang mengendalikan apa yang masuk. Di tengah, <b>xilem</b> membentuk bintang, dengan <b>floem</b> di antara lengannya.</p>
      <p><b>Penyerapan.</b> Ion mineral seperti nitrat dan kalium diambil ke dalam sel rambut akar melalui transpor aktif, melawan gradien konsentrasinya, memakai ATP. Itu menurunkan potensial air di dalam, sehingga air mengikuti melalui osmosis.</p>
      <p><b>Tekanan akar.</b> Sel di sekeliling xilem secara aktif memompa ion mineral ke dalamnya. Getah xilem kini memiliki potensial air lebih rendah daripada sel di sekitarnya, sehingga air masuk melalui osmosis. Air hanya punya satu jalan, ke atas, sehingga terbentuk tekanan positif.</p>
      <table class="data">
        <tr><th>langkah</th><th></th></tr>
        ${M.ROOT_STEPS.map(([, s], k) => `<tr><td>${k + 1}</td><td>${s}</td></tr>`).join('')}
      </table>
      <p>Tekanan akar penting ketika transpirasi lambat: pada malam hari, di udara yang sangat lembap, dan pada musim semi sebelum daun membuka. Tekanan ini dapat mendorong air keluar dari tepi daun sebagai tetesan (<b>gutasi</b>).</p>
      <p>Tekanan akar tipikal ${M.ROOT.pressure} MPa hanya dapat menahan kolom setinggi ${r0(M.ROOT_H)} m, tanpa memperhitungkan gesekan. Pohon tinggi bergantung pada kohesi dan tegangan.</p>`,
    cam: { target: [ST.root + 1.3, 0.8, 0], az: 0, el: 6, dist: 36 }, lit: 'ions', look: {}, scene: 'root',
    fig: "Akar dikotil, irisan melintang",
  },
  {
    kicker: "B3.2 · IB Biology HL", title: "Floem", sub: "pembuluh tapis dan sel pengiring",
    body: `
      <p class="lede">Floem membawa gula dan senyawa organik lain dalam tabung hidup, yang dibuat dari dua jenis sel yang bekerja berpasangan.</p>
      <p><b>Elemen pembuluh tapis</b> bersambung ujung ke ujung menjadi pembuluh tapis. Masing-masing hidup, tetapi saat dewasa telah kehilangan inti, ribosom, dan sebagian besar organelnya, menyisakan selapis tipis sitoplasma di dinding. Itu membiarkan lumen terbuka bagi getah untuk mengalir.</p>
      <p>Dinding ujungnya adalah <b>pelat tapis</b>, berlubang oleh pori besar. Getah mengalir melalui pori dari satu elemen ke elemen berikutnya. Ketika floem rusak, pori cepat tertutup (dengan polisakarida kalosa), sehingga getah tidak hilang.</p>
      <p>Setiap elemen pembuluh tapis memiliki <b>sel pengiring</b> di sampingnya. Sel pengiring mempertahankan inti, ribosom, dan banyak mitokondrianya, dan menyuplai elemen pembuluh tapis dengan protein dan ATP. Mitokondrianya menggerakkan <b>pemuatan aktif</b> sukrosa.</p>
      <p>Keduanya dihubungkan oleh banyak <b>plasmodesmata</b>, saluran melalui dinding tempat sitoplasma keduanya bersambung, sehingga sukrosa dan protein berpindah di antara keduanya.</p>
      <table class="data">
        <tr><th></th><th>pembuluh xilem</th><th>pembuluh tapis</th></tr>
        <tr><td>sel</td><td>mati</td><td>hidup, tanpa inti</td></tr>
        <tr><td>dinding ujung</td><td>hilang</td><td>pelat tapis</td></tr>
        <tr><td>membawa</td><td>air, ion mineral</td><td>sukrosa, asam amino, hormon</td></tr>
        <tr><td>arah</td><td>hanya ke atas</td><td>ke atas atau ke bawah, dari sumber ke penampung</td></tr>
        <tr><td>digerakkan oleh</td><td>tegangan (dan tekanan akar)</td><td>tekanan dari pemuatan aktif</td></tr>
      </table>`,
    cam: { target: [ST.phloem + 0.6, 0, 0], az: 14, el: 10, dist: 28 }, lit: 'companion', look: {}, scene: 'phloem',
    fig: "Pembuluh tapis dan sel pengiring",
  },
  {
    kicker: "B3.2 · IB Biology HL", title: "Translokasi", sub: "aliran massa dari sumber ke penampung",
    body: `
      <p class="lede"><b>Translokasi</b> adalah pergerakan getah melalui floem, dari <b>sumber</b>, tempat gula dibuat atau dilepaskan, ke <b>penampung</b>, tempat gula dipakai atau disimpan.</p>
      <p>Sumber: daun yang berfotosintesis, dan organ penyimpan (umbi kentang, akar bit) ketika melepaskan simpanannya. Penampung: akar, tunas yang tumbuh, bunga, buah, biji, dan organ penyimpan saat sedang terisi. Umbi adalah penampung pada musim panas dan sumber pada musim semi berikutnya.</p>
      <table class="data">
        <tr><th>langkah</th><th></th></tr>
        ${M.FLOW_STEPS.map(([, s], k) => `<tr><td>${k + 1}</td><td>${s}</td></tr>`).join('')}
      </table>
      <p><b>Di sumber</b>, sel pengiring memompa H<sup>+</sup> keluar dengan ATP; H<sup>+</sup> mengalir kembali melalui protein kotransporter yang membawa sukrosa bersamanya, melawan gradiennya. Sukrosa masuk ke pembuluh tapis melalui plasmodesmata. Potensial zat terlarutnya sangat rendah, sehingga air masuk melalui osmosis dari xilem di dekatnya, menaikkan tekanan.</p>
      <p><b>Di penampung</b>, sukrosa dibongkar dan dipakai dalam respirasi atau diubah menjadi pati. Potensial air di sana naik, air keluar ke xilem, dan tekanannya lebih rendah.</p>
      <p>Getah bergerak melalui <b>aliran massa</b> dari tekanan tinggi ke rendah, membawa semua yang terlarut di dalamnya. Nilai ilustrasi, dalam MPa:</p>
      <table class="data">
        <tr><th>floem</th><th>Ψ<sub>s</sub></th><th>Ψ<sub>p</sub></th><th>Ψ</th><th>xilem di sebelahnya</th></tr>
        <tr><td>ujung sumber</td><td>${f(M.SRC.psiS, 1)}</td><td>${sg(M.SRC.psiP)}</td><td>${f(M.SRC_PSI, 1)}</td><td>${f(M.SRC.xylem, 1)}</td></tr>
        <tr><td>ujung penampung</td><td>${f(M.SNK.psiS, 1)}</td><td>${sg(M.SNK.psiP)}</td><td>${f(M.SNK_PSI, 1)}</td><td>${f(M.SNK.xylem, 1)}</td></tr>
      </table>
      <p>Di sumber, Ψ floem (${f(M.SRC_PSI, 1)}) berada di bawah Ψ xilem (${f(M.SRC.xylem, 1)}), sehingga air masuk; di penampung, Ψ floem berada di atasnya (${f(M.SNK_PSI, 1)} dibandingkan ${f(M.SNK.xylem, 1)}), sehingga air keluar. Selisih tekanan yang menggerakkan aliran adalah ${f(M.SRC.psiP, 1)} − ${f(M.SNK.psiP, 1)} = ${f(M.DRIVE, 1)} MPa.</p>
      <p><b>Laju.</b> Daun yang diberi <sup>14</sup>CO<sub>2</sub> membuat sukrosa berlabel; label terdeteksi ${M.TRACER.dist} m ke bawah batang ${M.TRACER.min} menit kemudian: ${M.TRACER.dist} ÷ (${M.TRACER.min}/60) = ${f(M.TRACER_RATE)} m per jam. Kutu daun, yang bagian mulutnya menusuk satu pembuluh tapis, menunjukkan bahwa getah berada di bawah tekanan: setelah dipotong dari kutu daun yang sedang makan, stiletnya terus mengeluarkan getah.</p>`,
    cam: { target: [ST.flow - 1.3, 0, 0], az: 6, el: 6, dist: 32 }, lit: 'sucrose', look: {}, scene: 'flow',
    fig: "Sumber, floem, penampung",
  },
  {
    kicker: "D2.3 · IB Biology", title: "Osmosis dan tonisitas", sub: "air bergerak menuju zat terlarut yang lebih banyak",
    body: `
      <p class="lede">Air adalah pelarut: zat terlarut yang polar dan bermuatan larut di dalamnya karena molekul air berkumpul di sekelilingnya, ditahan oleh ikatan hidrogen atau tertarik oleh muatannya (<b>solvasi</b>).</p>
      <p><b>Osmosis</b> adalah pergerakan neto air melintasi membran semipermeabel, dari daerah berkonsentrasi zat terlarut lebih rendah ke yang lebih tinggi. Zat terlarut yang tidak dapat melintasi membran menentukan arahnya.</p>
      <p>Dibandingkan dengan sebuah sel, larutan bersifat <b>hipotonik</b> (konsentrasi zat terlarut lebih rendah: air masuk ke sel), <b>isotonik</b> (sama: tidak ada pergerakan neto) atau <b>hipertonik</b> (lebih tinggi: air keluar). Pada gambar, rendaman berayun dari ${M.TON.lo} M ke ${M.TON.hi} M di sekitar ${M.TON.C0} M milik sel.</p>
      <table class="data">
        <tr><th></th><th>hipotonik</th><th>hipertonik</th></tr>
        <tr><td>sel tanpa dinding (sel darah merah)</td><td>membengkak dan dapat pecah</td><td>mengerut dan berkerut</td></tr>
        <tr><td>sel berdinding (sel tumbuhan)</td><td>membengkak sampai dinding menahan balik: <b>turgid</b></td><td>protoplas terlepas dari dinding: <b>plasmolisis</b></td></tr>
      </table>
      <p>Sel tumbuhan dalam larutan isotonik bersifat <b>flaksid</b>: tidak ada tambahan air, tidak ada dorongan pada dinding. Sel turgid menopang daun dan batang lunak; tumbuhan layu ketika sel-selnya menjadi flaksid.</p>
      <p>Sel hewan tidak memiliki dinding, sehingga lingkungannya harus dijaga isotonik: plasma darah dan cairan jaringan diatur agar sel tidak membengkak atau mengerut. Protista air tawar, yang selalu berada di air hipotonik, memompa kelebihannya keluar dengan vakuola kontraktil.</p>
      <p><b>Dalam kedokteran</b>, cairan yang menyentuh jaringan bersifat isotonik. Salin normal, ${M.SALINE}% NaCl, adalah ${f(M.SALINE_M, 3)} mol/L; setiap NaCl menghasilkan dua ion, ${f(M.SALINE_OSM, 2)} mol/L partikel, sekitar sama dengan plasma darah. Salin dipakai untuk infus, membilas luka dan mata, dan organ untuk transplantasi disimpan dalam larutan isotonik dingin.</p>`,
    cam: { target: [ST.ton, 0, 0], az: 6, el: 8, dist: 37 }, lit: 'proto', look: {}, scene: 'ton',
    fig: "Dua sel dalam rendaman yang berubah",
  },
  {
    kicker: "D2.3 · IB Biology", title: "Pergerakan air dalam jaringan", sub: "silinder kentang dalam deret sukrosa",
    body: `
      <p class="lede">Sebuah percobaan klasik menemukan konsentrasi zat terlarut yang seimbang dengan suatu jaringan tumbuhan.</p>
      <p><b>Metode.</b> Potong silinder kentang yang sama dengan bor gabus, keringkan dengan menyerap, dan timbang. Masukkan masing-masing ke konsentrasi sukrosa berbeda selama waktu yang sama pada suhu yang sama, lalu keringkan dan timbang lagi. Cari persentase perubahan massa:</p>
      <div class="eq">${tex(String.raw`\%\ \text{change} = \frac{\text{final} - \text{initial}}{\text{initial}} \times 100`)}</div>
      <p>Persentase perubahan, bukan gram, karena silinder mulai dengan massa yang sedikit berbeda. Pakai beberapa silinder pada setiap konsentrasi dan ambil rata-ratanya.</p>
      <table class="data">
        <tr><th>sukrosa (M)</th>${M.POT.C.map(c => `<td>${c}</td>`).join('')}</tr>
        <tr><th>perubahan rata-rata (%)</th>${M.POT.pct.map(p => `<td>${sg(p)}</td>`).join('')}</tr>
      </table>
      <p>(Data kelas hipotetis.) Dalam larutan encer, jaringan memperoleh air melalui osmosis; dalam larutan pekat, jaringan kehilangan air. Garis kecocokan terbaiknya adalah</p>
      <div class="eq">${tex(String.raw`\%\ \text{change} = ${f(M.POT_INT)} ${M.POT_SLOPE < 0 ? '-' : '+'} ${f(Math.abs(M.POT_SLOPE), 1)}\,C`)}</div>
      <p>Garis memotong nol pada <i>C</i> = ${f(M.POT_INT)} ÷ ${f(Math.abs(M.POT_SLOPE), 1)} = <b>${f(M.POT_X0)} M</b>. Larutan dengan konsentrasi itu isotonik dengan sel kentang: tidak ada pergerakan neto air.</p>
      <p><b>Contoh.</b> Sebuah silinder ${f(M.POT_MASS)} g dalam sukrosa ${M.POT.C[6]} M kehilangan ${f(-M.POT.pct[6], 1)}% massanya: ${f(M.POT_MASS * -M.POT.pct[6] / 100)} g, sehingga tersisa ${f(M.POT_MASS * (1 + M.POT.pct[6] / 100))} g.</p>
      <p>Variabel terkendali: kentang, ukuran silinder, waktu, suhu, dan cara mengeringkan. Mengeringkan terlalu keras atau terlalu sedikit adalah sumber kesalahan yang paling umum.</p>`,
    cam: { target: [ST.potato - 0.4, 1.2, 0], az: 0, el: 4, dist: 30 }, lit: 'pcross', look: {}, scene: 'potato',
    fig: "Perubahan massa terhadap konsentrasi",
  },
  {
    kicker: "D2.3 · IB Biology HL", title: "Potensial air", sub: "Ψ = Ψs + Ψp",
    body: `
      <p class="lede"><b>Potensial air</b>, Ψ (psi), adalah energi potensial air per satuan volume, diukur terhadap air murni pada tekanan atmosfer, yang diberi Ψ = 0. Satuannya kilopascal (kPa) atau megapascal (MPa).</p>
      <p>Air selalu bergerak dari potensial air lebih tinggi ke lebih rendah. Dua hal menentukan Ψ:</p>
      <div class="eq">${tex(String.raw`\Psi = \Psi_s + \Psi_p`)}</div>
      <p><b>Potensial zat terlarut</b> Ψ<sub>s</sub>: zat terlarut yang larut mengikat air dan menurunkan potensialnya, sehingga Ψ<sub>s</sub> nol untuk air murni dan negatif untuk larutan apa pun; makin banyak zat terlarut, makin negatif. <b>Potensial tekanan</b> Ψ<sub>p</sub>: tekanan menaikkannya. Nilainya positif pada sel turgid, tempat dinding menahan balik isinya; nol pada sel flaksid atau terplasmolisis; negatif pada xilem di bawah tegangan.</p>
      <p>Pada gambar, lengan kanan berisi sukrosa ${M.OSM.C} M, dengan Ψ<sub>s</sub> = ${r0(M.OSM_PSIS)} kPa. Tanpa tekanan padanya, Ψ-nya berada di bawah Ψ air murni, dan air melintasi membran masuk ke dalamnya. Menekan piston menaikkan Ψ<sub>p</sub>-nya; melewati ${r0(-M.OSM_PSIS)} kPa, Ψ-nya berada di atas nol dan air terdorong keluar lagi.</p>
      <p><b>Contoh 1.</b> Sebuah sel tumbuhan memiliki Ψ<sub>s</sub> = ${M.EX1.psiS} kPa dan Ψ<sub>p</sub> = +${M.EX1.psiP} kPa, sehingga Ψ = ${M.EX1_PSI} kPa. Dalam larutan dengan Ψ = ${M.EX1.bath} kPa ia kehilangan air, karena ${M.EX1_PSI} > ${M.EX1.bath}; ia kehilangan turgor sampai Ψ-nya turun menyamai.</p>
      <p><b>Contoh 2.</b> Sel A: Ψ<sub>s</sub> = ${M.EX2.A.psiS}, Ψ<sub>p</sub> = +${M.EX2.A.psiP}, sehingga Ψ = ${M.EX2_A} kPa. Sel B: Ψ<sub>s</sub> = ${M.EX2.B.psiS}, Ψ<sub>p</sub> = +${M.EX2.B.psiP}, sehingga Ψ = ${M.EX2_B} kPa. Air bergerak dari A ke B, meskipun A memiliki lebih banyak zat terlarut: potensial tekanannya yang lebih tinggi mengalahkan hal itu.</p>
      <p><b>Dari konsentrasi.</b> Ψ<sub>s</sub> dapat diperkirakan sebagai ${tex.inline(String.raw`\Psi_s = -iCRT`)} (<i>i</i> = 1 untuk sukrosa, <i>R</i> = ${R} L·kPa/(mol·K), <i>T</i> dalam kelvin). Pada ${TK - 273} °C, sukrosa ${f(M.POT_X0)} M yang isotonik dengan kentang memberikan</p>
      <div class="eq">${tex(String.raw`\Psi_s = -(1)(${t(M.POT_X0)})(${R})(${TK}) = ${t(M.POT_PSI, 0)}\ \text{kPa}`)}</div>
      <p>Dalam larutan itu sel tepat berada pada titik plasmolisis, Ψ<sub>p</sub> = 0, sehingga potensial air jaringan sekitar ${r0(M.POT_PSI)} kPa.</p>`,
    cam: { target: [ST.osm + 0.3, -0.8, 0], az: 4, el: 6, dist: 29 }, lit: 'piston', look: {}, scene: 'osm',
    fig: "Zat terlarut melawan tekanan",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const cellFacts = s => [['bath', `${f(M.bathC(s.c))} M`], ["terhadap kondisi normal sel", M.tonicity(M.bathC(s.c))]];
export const PLATES = {
  stem: { text: "Batang membawa xilem dan floem berdampingan dalam berkas pembuluh, di antara akar dan daun.", facts: () => [['xylem', "air, ion: naik"], ['phloem', "sukrosa: dari sumber ke penampung"]] },
  leaves: { text: "Daun adalah tempat sebagian besar air hilang (transpirasi) dan tempat gula dibuat melalui fotosintesis: sebuah sumber.", facts: () => [['loses', "uap air"], ['exports', 'sucrose']] },
  bud: { text: "Kuncup yang tumbuh adalah penampung: memakai gula untuk respirasi dan pertumbuhan lebih cepat daripada yang dapat dibuatnya sendiri.", facts: () => [["memperoleh gula dari", "daun, melalui floem"]] },
  roots: { text: "Akar menyerap air dan ion mineral dari tanah, dan merupakan penampung gula, yang dipakai atau disimpannya.", facts: () => [["menyerap", "air, ion"], ['receives', 'sucrose']] },
  water: { text: "Air masuk ke akar, naik di xilem, dan meninggalkan daun sebagai uap.", facts: () => [["satu putaran", `${M.PLANT.run} s`]] },
  sugar: { text: "Sukrosa yang dibuat di daun bergerak di floem menuju penampung: di sini turun ke akar dan naik ke kuncup.", facts: () => [["digeser sebesar", "aliran massa di bawah tekanan"]] },
  vessel: { text: "Pembuluh xilem: sel yang mati dan kehilangan isi serta dinding ujungnya, menyisakan satu tabung panjang dari selulosa dan lignin.", facts: () => [['living?', 'no'], ['diameter', `${M.XYL_DIAM[0]}–${M.XYL_DIAM[1]} µm`]] },
  lignin: { text: "Lignin, diendapkan dalam cincin atau spiral, mengeraskan dinding agar tidak runtuh ke dalam di bawah tegangan.", facts: () => [["cincin per unsur (gambar)", `${M.XYL.rings - 1}`]] },
  endwall: { text: "Di tempat satu elemen pembuluh bertemu elemen berikutnya, dinding ujung telah runtuh, hanya menyisakan tepi.", facts: () => [["unsur (gambar)", `${M.XYL.elements}`]] },
  pits: { text: "Noktah: bagian tanpa lignin, tempat air melintas ke samping antarpembuluh dan keluar ke sel lain.", facts: () => [] },
  column: { text: "Kolom air: bersambung dari akar ke daun, disatukan oleh kohesi dan ditarik dari atas.", facts: () => [["digeser sebesar", "tegangan dari transpirasi"]] },
  flowup: { text: "Aliran di xilem hanya satu arah: ke atas.", facts: () => [] },
  epid: { text: "Epidermis dan kutikula berlilinnya: hampir kedap air, sehingga air keluar terutama melalui stomata.", facts: () => [] },
  palisade: { text: "Mesofil palisade: sel tinggi yang penuh kloroplas, tempat utama fotosintesis.", facts: () => [] },
  spongy: { text: "Mesofil bunga karang: sel yang tersusun longgar dengan dinding lembap di sekeliling ruang udara besar. Air menguap dari dinding ini.", facts: () => [] },
  vein: { text: "Tulang daun: xilem dan floem. Xilem membawa air untuk menggantikan yang menguap.", facts: () => [] },
  stoma: { text: "Sebuah stoma: pori di antara dua sel penjaga, yang membukanya saat terang (untuk CO₂) dan menutupnya saat air kurang.", facts: s => [['aperture', `${Math.round((0.75 + 0.25 * Math.cos(TAU * s.c / M.LEAF.run)) * 100)}% dari yang terlebar`]] },
  vapor: { text: "Uap air berdifusi dari ruang udara yang jenuh keluar melalui stoma ke udara luar yang lebih kering.", facts: s => [["molekul keluar (sejak awal)", `${M.vaporOut(s.c)}`]] },
  ctube: { text: "Pembuluh: lignin menjaganya agar tidak tersedot pipih oleh tegangan di dalamnya.", facts: () => [] },
  chain: { text: "Kohesi: setiap molekul air berikatan hidrogen dengan tetangganya, sehingga kolom tetap menyatu dan meneruskan tarikan.", facts: () => [['bond', "ikatan hidrogen"]] },
  adhesion: { text: "Adhesi: molekul air juga berikatan hidrogen dengan selulosa dan lignin dinding yang hidrofilik.", facts: () => [] },
  pull: { text: "Tegangan, tekanan negatif, ditimbulkan oleh penguapan dari sel daun: tarikan transpirasi.", facts: () => [["untuk menahan 100 m", `${f(100 / M.MPA_HEIGHT, 2)} MPa`]] },
  gradient: { text: "Potensial air turun dari tanah ke daun (dan jauh lebih curam ke udara), sehingga air bergerak ke arah itu.", facts: () => M.PATH.map(([n, v]) => [n, `${f(v, 1)} MPa`]).concat([['air', `${f(M.PSI_AIR, 0)} MPa`]]) },
  cortex: { text: "Korteks di luar berkas dan empulur di dalamnya: sel parenkim untuk pengisi dan penyimpan.", facts: () => [] },
  sepid: { text: "Epidermis: satu lapis sel dengan kutikula berlilin.", facts: () => [] },
  sxylem: { text: "Xilem: sisi dalam setiap berkas. Membawa air naik dan, karena berlignin, menopang batang.", facts: () => [["berkas (gambar)", `${M.STEM.bundles}`]] },
  sphloem: { text: "Floem: sisi luar setiap berkas. Membawa getah ke dua arah.", facts: () => [] },
  cambium: { text: "Kambium: lapisan tipis sel yang membelah. Membuat xilem baru ke dalam dan floem baru ke luar, sehingga batang menebal.", facts: () => [] },
  srise: { text: "Air naik keluar dari xilem yang terpotong; sukrosa bergerak ke dua arah di floem.", facts: () => [] },
  hair: { text: "Epidermis dan rambut akarnya: penjuluran tipis dan panjang yang sangat memperluas area yang bersentuhan dengan air tanah.", facts: () => [] },
  rcortex: { text: "Korteks: air dan ion melintasinya melalui dinding sel dan dari sel ke sel.", facts: () => [] },
  endo: { text: "Endodermis: pita Kasparinya menutup dinding sel, sehingga air dan ion harus melewati membrannya.", facts: () => [] },
  stele: { text: "Stele: xilem berbentuk bintang di tengah, floem di antara lengannya.", facts: () => [] },
  ions: { text: "Ion mineral: diserap melalui transpor aktif dan dipompa ke xilem, menurunkan potensial airnya.", facts: s => [['now', M.rootStep(s.c)]] },
  rwater: { text: "Air mengikuti ion masuk ke xilem melalui osmosis, dari potensial air lebih tinggi ke lebih rendah.", facts: () => [] },
  rpress: { text: "Tekanan akar: air yang masuk ke xilem hanya punya satu jalan, ke atas, sehingga terbentuk tekanan positif.", facts: () => [['typical', `${M.ROOT.pressure} MPa`], ["dapat mengangkat", `${r0(M.ROOT_H)} m`]] },
  sieve: { text: "Elemen pembuluh tapis: sel hidup tanpa inti, bersambung ujung ke ujung menjadi tabung dengan lumen terbuka.", facts: () => [['nucleus', "tidak ada pada saat dewasa"]] },
  plates: { text: "Pelat tapis: dinding ujung berlubang. Getah mengalir melalui pori; kerusakan menutupnya.", facts: () => [] },
  companion: { text: "Sel pengiring: inti, ribosom, dan banyak mitokondria. Menjaga pembuluh tapis tetap hidup dan memuatinya dengan sukrosa.", facts: () => [['loading', "aktif: kotransport H⁺–sukrosa"]] },
  plasmo: { text: "Plasmodesmata: saluran melalui dinding yang menghubungkan sel pengiring dan elemen pembuluh tapis.", facts: () => [] },
  sap: { text: "Getah floem: kebanyakan sukrosa dalam air, dengan asam amino dan hormon, bergerak di bawah tekanan.", facts: () => [] },
  source: { text: "Sebuah sumber: di sini sel daun yang membuat sukrosa melalui fotosintesis dan memuatnya ke floem.", facts: () => [["Ψp floem", `${sg(M.SRC.psiP)} MPa`], ["Ψ floem", `${f(M.SRC_PSI, 1)} MPa`]] },
  sink: { text: "Sebuah penampung: di sini sel akar, memakai sukrosa dalam respirasi atau menyimpannya sebagai pati.", facts: () => [["Ψp floem", `${sg(M.SNK.psiP)} MPa`], ["Ψ floem", `${f(M.SNK_PSI, 1)} MPa`]] },
  phl: { text: "Pembuluh tapis di antara keduanya: tekanan tinggi di ujung sumber, lebih rendah di ujung penampung.", facts: () => [["perbedaan tekanan", `${f(M.DRIVE, 1)} MPa`]] },
  xyl: { text: "Xilem di sampingnya: air masuk ke floem darinya di sumber dan kembali kepadanya di penampung.", facts: () => [] },
  sucrose: { text: "Sukrosa: dimuat di sumber, dibawa oleh aliran massa, dibongkar di penampung.", facts: s => [['now', M.flowStep(s.c)]] },
  fwater: { text: "Air: mengikuti sukrosa masuk ke floem melalui osmosis, dan meninggalkannya lagi di penampung.", facts: () => [] },
  massflow: { text: "Aliran massa: seluruh getah bergerak bersama, menuruni gradien tekanan.", facts: () => [["laju (penjejak)", `${f(M.TRACER_RATE)} m/h`]] },
  tbath: { text: "Rendaman: makin banyak titik tinta, makin tinggi konsentrasi zat terlarutnya.", facts: cellFacts },
  twall: { text: "Dinding sel: selulosa, cukup kuat untuk menahan tekanan protoplas yang membengkak.", facts: s => [["tekanan padanya", `${r0(M.plantPsiP(s.c))} kPa`]] },
  proto: { text: "Protoplas: membran, sitoplasma, dan vakuola (biru). Memenuhi dinding saat turgid dan terlepas saat terplasmolisis.", facts: s => [['state', M.plantState(s.c)], ['volume', `${f(M.plantVol(s.c))} × penuh`], ["Ψp", `${r0(M.plantPsiP(s.c))} kPa`]] },
  rbc: { text: "Sel darah merah tidak memiliki dinding: membengkak dalam rendaman hipotonik dan mengerut dalam rendaman hipertonik.", facts: s => [['volume', `${f(M.rbcVol(s.c))} × normal`], ...cellFacts(s)] },
  tflow: { text: "Pergerakan air neto: melalui osmosis, menuju konsentrasi zat terlarut yang lebih tinggi.", facts: s => [['now', M.cellC(s.c) > M.bathC(s.c) + 0.005 ? "masuk ke sel" : M.cellC(s.c) < M.bathC(s.c) - 0.005 ? "keluar dari sel" : 'none']] },
  pdata: { text: "Setiap titik: rata-rata % perubahan massa silinder pada satu konsentrasi (data kelas hipotetis).", facts: () => M.POT.C.map((c, i) => [`${c} M`, `${sg(M.POT.pct[i])}%`]) },
  pfit: { text: "Garis kuadrat terkecil melalui rata-rata tersebut.", facts: () => [['intercept', `${sg(M.POT_INT)}%`], ['slope', `${f(M.POT_SLOPE, 1)}% per M`]] },
  pcross: { text: "Tempat garis memotong nol: jaringan tidak memperoleh maupun kehilangan air. Larutan itu isotonik dengannya.", facts: () => [['concentration', `${f(M.POT_X0)} M`], ["Ψ (HL)", `${r0(M.POT_PSI)} kPa`]] },
  cores: { text: "Silinder, sebelum dan sesudah direndam (perubahan panjang dilebih-lebihkan): lebih panjang dalam larutan encer, lebih pendek dalam larutan pekat.", facts: () => [] },
  utube: { text: "Sebuah osmometer: air murni dan larutan sukrosa dipisahkan oleh membran.", facts: () => [] },
  membrane: { text: "Membran semipermeabel: air melintasinya; sukrosa tidak.", facts: () => [] },
  purewater: { text: "Air murni pada tekanan atmosfer: Ψ = 0 menurut definisi.", facts: () => [['Ψ', "0 kPa"]] },
  solution: { text: "Larutan sukrosa: zat terlarutnya menurunkan Ψs; tekanan piston menaikkan Ψp.", facts: s => [["Ψs", `${r0(M.OSM_PSIS)} kPa`], ["Ψp", `${sg(M.osmPsiP(s.c), 0)} kPa`], ['Ψ', `${r0(M.osmPsi(s.c))} kPa`]] },
  piston: { text: "Piston: tekanan yang diberikan pada larutan, potensial tekanan positif, seperti yang diberikan dinding sel pada sel turgid.", facts: s => [["Ψp", `${sg(M.osmPsiP(s.c), 0)} kPa`]] },
  omove: { text: "Air bergerak dari Ψ lebih tinggi ke lebih rendah: ke dalam larutan selama Ψ-nya di bawah nol, keluar ketika piston mendorongnya di atas nol.", facts: s => [['now', M.osmPsi(s.c) < -5 ? "ke dalam larutan" : M.osmPsi(s.c) > 5 ? "keluar dari larutan" : "tidak ada pergerakan neto"]] },
};
