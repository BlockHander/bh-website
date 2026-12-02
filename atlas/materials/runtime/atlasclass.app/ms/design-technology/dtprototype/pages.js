// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tbl } from '../dt.js';
import { tex } from '../engine/tex.js';

const f = M.f, r0 = M.r0, F = M.FEA, P = M.PRINT, L = M.LASER;
const yes = b => (b ? "memenuhinya" : "<b>gagal</b>");

export const PAGES = [
  {
    kicker: "Bab 2", title: "Proses reka bentuk dan pembuatan prototaip", sub: "daripada taklimat kepada model yang diuji",
    body: `
      <p class="lede">Tiada pereka bentuk yang mendapat produk betul pada kali pertama. Idea dilukis, dimodelkan, diuji pada orang sebenar dan diubah, berulang kali, sehingga ia berfungsi.</p>
      <p>Bab ini mengikuti satu produk sepenuhnya: pemegang telefon untuk meja. Profil sisinya ialah tapak, lengan condong dan bibir kecil; telefon bersandar pada lengan dengan bahagian bawahnya pada bibir itu.</p>
      <p>Mula-mula ialah jenis <b>prototaip</b> yang boleh dibuat oleh pereka bentuk, daripada lakaran pantas kepada model berfungsi kepada simulasi komputer. Kemudian <b>proses reka bentuk</b> yang mengaturkannya: taklimat, spesifikasi, idea, pembangunan, ujian dan penilaian. Akhir sekali, kemahiran <b>pemodelan</b>: lukisan ortografik, isometrik dan meletup, dan mesin prototaip pantas (pencetak 3D dan pemotong laser) yang menukar fail CAD menjadi objek dalam beberapa jam, sedia untuk <b>ujian pengguna</b>.</p>`,
    cam: { target: [ST.stand, 2.6, 0], az: 30, el: 18, dist: 52 }, lit: 'stand', look: {}, scene: 'stand',
    fig: "Satu pendiri telefon",
  },
  {
    kicker: "A2.2 · IB Teknologi Reka Bentuk", title: "Teknik pembuatan prototaip", sub: "daripada kesetiaan rendah kepada tinggi",
    body: `
      <p class="lede"><b>Prototaip</b> ialah versi awal reka bentuk yang dibuat untuk meneroka atau menguji idea sebelum benda sebenar dibuat. <b>Kesetiaan</b>nya ialah sejauh mana ia menyerupai produk akhir, dari segi rupa, fungsi, atau kedua-duanya.</p>
      ${tbl(['technique', "apa itu", "bagus untuk"], [["<b>lakaran</b>", "lukisan 2D atau 3D dengan tangan, selalunya beranotasi; lakaran kecil untuk meneroka banyak idea", "kelajuan: idea dalam beberapa minit, dikongsi dengan sesiapa sahaja"], ["<b>CAD</b>", "lukisan 2D dan model pepejal atau permukaan 3D pada komputer", "geometri tepat, perubahan mudah, fail untuk pembuatan"], ["<b>model fizikal</b>", "kad, busa, tanah liat, kayu atau cetakan 3D, selalunya berskala", "bentuk, saiz dan rasa dalam tangan"], ["<b>maket</b>", "model bersaiz penuh, selalunya bagi sesuatu ruang atau antara muka, yang boleh dimasuki atau digunakan orang", "menyemak saiz, capaian dan susun atur dengan pengguna sebenar"]])}
      <p>Prototaip <b>kesetiaan rendah</b> (lakaran, kad) pantas dan murah, jadi banyak idea boleh dicuba dan dibuang, dan pengguna mengkritiknya dengan bebas kerana ia kelihatan belum siap. Prototaip <b>kesetiaan tinggi</b> (cetakan siap, model berfungsi) memerlukan lebih banyak masa dan wang tetapi menguji butirannya: sudut yang tepat, kemasan, bunyi klik engsel. Kesetiaan biasanya meningkat apabila reka bentuk berkembang.</p>`,
    cam: { target: [ST.fidelity, 2.6, 0], az: 0, el: 16, dist: 80 }, lit: 'fidmark', look: {}, scene: 'fidelity',
    fig: "Empat prototaip, kesetiaan yang meningkat",
  },
  {
    kicker: "A2.2 · IB Teknologi Reka Bentuk", title: "Prototaip rupa dan prototaip fungsi", sub: "kelihatan seperti, berfungsi seperti",
    body: `
      <p class="lede">Prototaip biasanya menjawab satu soalan pada satu masa: <i>apakah rupanya?</i> atau <i>adakah ia akan berfungsi?</i></p>
      <p><b>Model rupa</b> (model estetik) kelihatan seperti produk, dengan warna, kemasan, perkadaran dan penjenamaannya, tetapi tidak berfungsi. Ia digunakan untuk menilai bentuk, mengumpul reaksi pengguna, dan dalam pemasaran dan fotografi sebelum pengeluaran. <b>Prototaip berfungsi</b> (prototaip kerja) berfungsi seperti produk, selalunya kelihatan kasar, dan digunakan untuk menguji mekanisme, kekuatan, ergonomik dan pemasangan. Model berfungsi awal yang hanya menunjukkan bahawa idea boleh berfungsi ialah <b>bukti konsep</b>.</p>
      <p>Hanya menjelang akhir pembangunan, kedua-duanya digabungkan dalam <b>prototaip prapengeluaran</b> yang kelihatan dan berfungsi seperti produk, dibuat dengan proses sebenar jika boleh.</p>
      <p>Dalam rajah, model pemegang yang dicat berada di sebelah prototaip kad yang lengannya dipasak pada kakinya. Pengguna mencuba sudut daripada 50° hingga 80° dengan telefon mereka sendiri; kebanyakannya memilih kira-kira 60° hingga 70°, yang menjadi keperluan dalam spesifikasi.</p>`,
    cam: { target: [ST.looks, 2.4, 0], az: 18, el: 16, dist: 62 }, lit: 'hinge', look: {}, scene: 'looks',
    fig: "Model rupa dan prototaip berfungsi",
  },
  {
    kicker: "A2.2 · IB Teknologi Reka Bentuk", title: "Prototaip maya dan FEA", sub: "menguji reka bentuk yang belum wujud",
    body: `
      <p class="lede"><b>Prototaip maya</b> ialah model CAD yang dijalankan melalui ujian simulasi: sama ada bahagian muat dan bergerak tanpa berlanggar, bagaimana manekin manusia digital mencapai kawalan, bagaimana udara mengalir melepasinya, dan bagaimana bahagian melentur dan menerima tegasan di bawah beban.</p>
      <p><b>Analisis unsur terhingga</b> (FEA) membahagikan model kepada mesh <b>elemen</b> kecil dan menyelesaikan, bagi setiap satu, bagaimana ia berubah bentuk di bawah beban dan penyokong yang ditetapkan oleh pereka bentuk. Hasilnya ialah peta tegasan dan pesongan yang menunjukkan di mana bahagian akan gagal dahulu, supaya bahan boleh ditambah di sana dan dibuang di tempat ia tidak berfungsi.</p>
      <p><b>Contoh.</b> Lengan pemegang yang dipotong laser ialah dua plat akrilik ${F.b / 2} mm (<i>b</i> = ${F.b} mm kesemuanya, <i>h</i> = ${F.h} mm dalam), ${r0(F.L)} mm panjang, dipasang pada tapak. Ketukan kuat menolak ${F.F} N pada bahagian atasnya. Tegasan lenturan paling besar di pangkal:</p>
      <div class="eq">${tex(String.raw`\sigma = \frac{M y}{I} = \frac{(${F.F})(${f(F.L, 1)})(${F.h / 2})}{${F.b}\times${F.h}^3/12} = ${f(F.sigma, 1)}\ \text{MPa}`)}</div>
      <p>Berbanding kekuatan tegangan akrilik kira-kira ${F.uts} MPa, itu ialah faktor keselamatan ${f(F.fos, 1)}. Hujung terpesong <i>FL</i><sup>3</sup>/3<i>EI</i> = ${f(F.defl, 2)} mm (<i>E</i> = ${F.E / 1000} GPa). Elemen dalam rajah dilorek mengikut tegasan: merah di pangkal, pudar hingga tiada di hujung.</p>
      <p>Prototaip maya pantas dan murah untuk diubah, dan menguji perkara yang terlalu mahal atau berbahaya untuk dicuba secara fizikal. Tetapi ia hanya sebaik data bahan, beban dan penyokong yang dimasukkan, jadi keputusannya disahkan dengan ujian fizikal.</p>`,
    cam: { target: [ST.fea, -0.4, 0], az: 10, el: 14, dist: 40 }, lit: 'mesh', look: {}, scene: 'fea',
    fig: "Satu julur berjejaring di bawah beban",
  },
  {
    kicker: "B2.1 · IB Teknologi Reka Bentuk", title: "Proses reka bentuk", sub: "berlian berganda",
    body: `
      <p class="lede">Proses reka bentuk dilukis dalam pelbagai cara, tetapi kebanyakannya berselang-seli antara pemikiran <b>mencapah</b> (membuka kepada banyak kemungkinan) dan pemikiran <b>menumpu</b> (menyempit kepada yang terbaik). <b>Berlian berganda</b> (Design Council UK, 2005) melukis ini dua kali.</p>
      ${tbl(['stage', 'thinking', "apa yang berlaku"], [["<b>Teroka</b>", 'divergent', "selidik masalah dan pengguna: pemerhatian, temu bual, produk sedia ada"], ["<b>Takrif</b>", 'convergent', "fahami dapatan; tulis taklimat reka bentuk"], ["<b>Bangun</b>", 'divergent', "hasilkan banyak idea; lakar, modelkan dan buat prototaipnya"], ["<b>Hasilkan</b>", 'convergent', "uji, perhalusi dan pilih; hasilkan penyelesaian akhir"]])}
      <p>Berlian pertama memastikan pasukan menyelesaikan <i>masalah yang betul</i>; berlian kedua, bahawa ia menyelesaikannya dengan <i>cara yang betul</i>.</p>
      <p>Prosesnya <b>berulang</b>, bukan garis sehala: ujian pada peringkat terakhir selalunya menghantar pasukan kembali untuk membangun semula, atau bahkan mendapati bahawa masalahnya bukan seperti yang mereka sangka. Langkah yang dilalui pereka bentuk (taklimat → spesifikasi → idea → pembangunan → ujian → penilaian) berada di dalamnya, dan dua halaman seterusnya mengikutinya.</p>`,
    cam: { target: [ST.diamond, 0, 0], az: 0, el: 4, dist: 60 }, lit: 'ideas', look: {}, scene: 'diamond',
    fig: "Berlian berganda",
  },
  {
    kicker: "B2.1 · IB Teknologi Reka Bentuk", title: "Taklimat dan spesifikasi", sub: "apa yang mesti dilakukan oleh reka bentuk itu?",
    body: `
      <p class="lede"><b>Taklimat reka bentuk</b> ialah pernyataan ringkas tentang masalah: siapa penggunanya, apa yang mereka perlukan, konteksnya, dan kekangan utama. <b>Spesifikasi reka bentuk</b> menukarnya menjadi senarai keperluan, masing-masing <b>boleh diukur</b>, supaya sebarang reka bentuk boleh diuji berdasarkannya.</p>
      <p><b>Taklimat.</b> Reka pemegang meja yang menahan telefon pada sudut tontonan yang selesa untuk panggilan video, bagi pelajar yang belajar di rumah.</p>
      ${tbl(['requirement', 'specification', "reka bentuk pertama", ''], M.SPEC.map(([a, b, c, ok]) => [a, b, c, yes(ok)]))}
      <p>“Sudut yang selesa” tidak boleh diuji; “60° hingga 70° daripada meja” boleh. Spesifikasi yang baik meliputi fungsi, pengguna, ergonomik, saiz, bahan, keselamatan, kos, alam sekitar dan pembuatan.</p>
      <p><b>Menguji reka bentuk pertama.</b> Telefon setebal <i>t</i> yang bersandar pada lengan pada θ = ${f(M.ARM.angle, 1)}° memerlukan jurang di sepanjang tapak sebanyak <i>t</i>/sin θ, jadi jurang ${M.GAP} mm memuatkan telefon sehingga</p>
      <div class="eq">${tex(String.raw`t_{\max} = ${M.GAP}\sin ${f(M.ARM.angle, 1)}^\circ = ${f(M.MAXT, 1)}\ \text{mm}`)}</div>
      <p>yang gagal memenuhi keperluan 12 mm: telefon dalam sarung tebal terangkat ke atas bibir. Mengalihkan bibir ${M.GAP2 - M.GAP} mm ke hadapan memberi ${M.GAP2} sin ${f(M.ARM.angle, 1)}° = ${f(M.MAXT2, 1)} mm, dan reka bentuk diubah.</p>`,
    cam: { target: [ST.spec, 2.6, 0], az: 12, el: 12, dist: 50 }, lit: 'testphone', look: {}, scene: 'spec',
    fig: "Menguji berdasarkan spesifikasi",
  },
  {
    kicker: "B2.1 · IB Teknologi Reka Bentuk", title: "Idea, pembangunan dan penilaian", sub: "memilih antara konsep",
    body: `
      <p class="lede">Dengan spesifikasi yang sudah ditulis, pasukan menghasilkan seberapa banyak idea yang boleh, membangunkan yang menjanjikan, dan memilih antaranya berdasarkan bukti dan bukan citarasa.</p>
      <p><b>Penjanaan idea</b>: sumbang saran, melakar lakaran kecil, SCAMPER (ganti, gabung, suai, ubah, guna untuk kegunaan lain, buang, balikkan), carta morfologi pilihan bagi setiap fungsi, dan mengkaji produk sedia ada. <b>Pembangunan</b> memperhalusi idea yang dipilih dengan lukisan, model dan ujian yang lebih terperinci, menyelesaikan bahan, saiz dan cara ia akan dibuat.</p>
      <p><b>Matriks keputusan berwajaran</b> membandingkan konsep dengan spesifikasi. Setiap kriteria diberi pemberat bagi kepentingannya; setiap konsep diberi skor daripada 5; skor berwajaran dijumlahkan:</p>
      ${tbl(['concept', ...M.CRIT.map(([c, w]) => `${c} (×${w})`), 'total'], M.CONCEPTS.map(([n, d, sc], j) => [`<b>${n}</b>: ${d}`, ...sc.map(String), `<b>${M.TOTALS[j]}</b>`]))}
      <p>Konsep A, misalnya: ${M.CONCEPTS[0][2].map((s, i) => `${s}×${M.CRIT[i][1]}`).join(' + ')} = ${M.TOTALS[0]} daripada ${M.MAXTOTAL}. ${M.CONCEPTS[M.BEST][0]} menang, tetapi tipis: mengubah satu pemberat boleh mengubah jawapan, jadi matriks menyokong keputusan dan bukan membuatnya.</p>
      <p><b>Penilaian</b> menimbang reka bentuk akhir terhadap setiap perkara dalam spesifikasi, dengan bukti daripada ujian dan pengguna, dan menyatakan apa yang patut diperbaiki seterusnya.</p>`,
    cam: { target: [ST.matrix - 0.6, 0, 0], az: 0, el: 4, dist: 42 }, lit: 'winner', look: {}, scene: 'matrix',
    fig: "Matriks keputusan berpemberat",
  },
  {
    kicker: "B2.2 · IB Teknologi Reka Bentuk", title: "Lukisan ortografik dan isometrik", sub: "lukisan yang boleh dibuat daripada",
    body: `
      <p class="lede">Lukisan <b>ortografik</b> menunjukkan objek sebagai set pandangan rata, setiap satu memandang lurus pada satu permukaan, jadi setiap dimensi boleh ditunjukkan pada panjang sebenarnya.</p>
      <p>Bayangkan objek itu di dalam kotak kaca. Memandang lurus pada setiap permukaan mengunjurkan garis luarnya ke atas kaca: <b>pandangan hadapan</b> (dongakan hadapan), <b>pelan</b> (pandangan atas) dan <b>pandangan hujung</b> (dongakan sisi). Kotak itu dibuka ke atas kertas. Dalam <b>unjuran sudut pertama</b> (digunakan di seluruh Eropah dan sebahagian besar dunia) objek berada di antara pemerhati dan setiap satah, jadi pelan diletakkan di bawah pandangan hadapan dan pandangan dari kiri diletakkan di sebelah kanan (rajah mengunjurkan setiap pandangan ke atas satah di belakang objek); dalam <b>unjuran sudut ketiga</b> (AS) satah berada di antara, jadi pelan diletakkan di atas. Simbol pada lukisan menyatakan yang mana.</p>
      <p>Konvensyen: tepi tersembunyi sebagai garis putus-putus, garis pusat sebagai garis rantai, dimensi dalam milimeter, blok tajuk dengan skala.</p>
      <p>Lukisan <b>isometrik</b> ialah satu pandangan bergambar: tepi menegak kekal menegak dan dua paksi lain dilukis pada 30° kepada ufuk, dengan panjang sebenar di sepanjang ketiga-tiganya. Ia menunjukkan bentuk sepintas lalu tetapi mengherotkan bulatan menjadi elips dan lebih sukar diberi dimensi. Lukisan <b>perspektif</b> kelihatan lebih semula jadi, dengan garis bertemu pada titik lenyap, tetapi tiada panjang yang benar.</p>`,
    cam: { target: [ST.ortho - 1, -0.5, 0], az: 34, el: 24, dist: 58 }, lit: 'views', look: {}, scene: 'ortho',
    fig: "Pandangan diunjurkan ke atas kotak kaca",
  },
  {
    kicker: "B2.2 · IB Teknologi Reka Bentuk", title: "Pandangan terbilang", sub: "bagaimana bahagian-bahagian dipasang",
    body: `
      <p class="lede"><b>Pandangan meletup</b> melukis pemasangan dengan bahagiannya ditarik terpisah di sepanjang arah ia dipasang bersama, supaya setiap bahagian dan tempatnya kelihatan sekali gus.</p>
      <p>Bahagian bergerak di sepanjang <b>garis pusat</b> yang lurus (garis rantai nipis) yang menunjukkan laluan kembali ke tempatnya; setiap satu biasanya dinomborkan dengan <b>belon</b> yang sepadan dengan <b>senarai bahagian</b> (bil bahan) yang memberi nama, kuantiti dan bahan. Pandangan meletup muncul dalam arahan pemasangan, manual penyelenggaraan dan pada perabot pek rata.</p>
      <p>Rajah meletupkan versi pek rata pemegang itu: dua plat sisi akrilik ${M.LASER.sheet} mm yang dipotong laser, tiga palang silang aluminium yang ditolak ke dalam lubang pada plat itu, dan empat kaki getah.</p>
      ${tbl(['part', 'quantity', 'material'], [["plat sisi", 2, `akrilik ${M.LASER.sheet} mm`], ['crossbar', 3, "tiub aluminium"], ['foot', 4, 'rubber']])}
      <p>Perisian CAD membuat pandangan meletup terus daripada model pemasangan, dan boleh menganimasikan urutan pemasangan untuk arahan atau menyemak bahawa setiap bahagian benar-benar boleh sampai ke tempatnya.</p>`,
    cam: { target: [ST.explode, 2.4, 0], az: 40, el: 22, dist: 50 }, lit: 'sideL', look: {}, scene: 'explode',
    fig: "Satu pandangan terbilang",
  },
  {
    kicker: "B2.2 · IB Teknologi Reka Bentuk", title: "Pencetakan 3D", sub: "pembuatan prototaip pantas dengan menambah bahan",
    body: `
      <p class="lede"><b>Prototaip pantas</b> membuat model fizikal terus daripada fail CAD, dalam beberapa jam dan bukan berminggu-minggu perkakas yang diperlukan oleh bahagian pengeluaran. <b>Pencetakan 3D</b> (pembuatan tambahan) membina bahagian itu lapisan demi lapisan.</p>
      <p>Model CAD dieksport (contohnya sebagai mesh STL) dan <b>dihiris</b> kepada lapisan mengufuk yang nipis. Dalam <b>pemendapan terlakur</b> (FDM), yang paling biasa, muncung melebur filamen plastik (PLA, ABS, PETG) dan melukis garis luar dan isian setiap lapisan; pelantar atau muncung kemudian bergerak naik satu lapisan. <b>Stereolitografi</b> (SLA) mengawet resin cecair dengan cahaya untuk butiran halus; <b>pensinteran laser terpilih</b> (SLS) melakurkan serbuk dan tidak memerlukan sokongan.</p>
      <p><b>Contoh.</b> Pemegang dicetak pepejal dalam PLA, terbaring di sisinya supaya lebar ${M.WIDTH} mm menjadi ketinggian binaan:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\text{layers} &= \frac{${M.WIDTH}\ \text{mm}}{${P.layer}\ \text{mm}} = ${P.layers}\\ V &= ${M.AREA}\ \text{mm}^2\times${M.WIDTH}\ \text{mm} = ${M.VOLUME}\ \text{mm}^3\\ t &= \frac{${M.VOLUME}}{${P.flow}\ \text{mm}^3/\text{s}} = ${P.time}\ \text{s} \approx ${f(P.time / 3600, 1)}\ \text{h}\end{aligned}`)}</div>
      <p>Jisimnya ialah ${M.VOLUME} mm<sup>3</sup> × ${M.PLA * 1000} g/cm<sup>3</sup> = ${f(M.MASS, 0)} g. Mencetak dengan isian jarang dan bukannya pepejal mengurangkan kedua-dua masa dan jisim. Terbaring rata ia tidak memerlukan sokongan, tetapi lapisannya kemudian berjalan merentasi lengan, tempat ikatan lapisan paling lemah: orientasi ialah pertukar ganti antara masa, sokongan, kemasan dan kekuatan.</p>
      <p>Kekuatan: bentuk rumit, tiada perkakas, satu-satu murah. Had: perlahan bagi setiap bahagian, garis lapisan kelihatan, lebih lemah daripada bahagian yang diacu.</p>`,
    cam: { target: [ST.print, 1.6, 0], az: 24, el: 64, dist: 40 }, lit: 'nozzle', look: {}, scene: 'print',
    fig: "Mencetak lapisan demi lapisan",
  },
  {
    kicker: "B2.2 · IB Teknologi Reka Bentuk", title: "Pemotongan laser", sub: "pembuatan prototaip pantas daripada kepingan",
    body: `
      <p class="lede"><b>Pemotong laser</b> mengikut lukisan vektor 2D (contohnya fail DXF atau SVG) dengan alur terfokus yang melebur, membakar atau mengewapkan garis sempit melalui bahan kepingan: akrilik, papan lapis, MDF, kad, fabrik. Ia bersifat <b>penolakan</b>: bahagian dipotong daripada kepingan.</p>
      <p>Garisan boleh <b>dipotong</b> menembusi, <b>diguris</b> atau <b>diukir</b> pada kuasa lebih rendah. Bahagian rata disambung menjadi bentuk 3D dengan tab dan alur, sambungan jari, atau engsel hidup (corak potongan yang membolehkan kepingan melentur).</p>
      <p>Alur itu membuang jalur sempit, iaitu <b>kerf</b>, di sini kira-kira ${L.kerf} mm. Bagi bahagian yang mesti muat dengan ketat, garisan lukisan diofset sebanyak separuh kerf, ${L.kerf / 2} mm, supaya bahagian itu keluar pada saiz sebenarnya.</p>
      <p><b>Contoh.</b> Garis luar satu plat sisi ialah ${f(M.PERIM, 0)} mm panjang. Pada ${L.speed} mm/s melalui akrilik ${L.sheet} mm:</p>
      <div class="eq">${tex(String.raw`t = \frac{${f(M.PERIM, 1)}\ \text{mm}}{${L.speed}\ \text{mm/s}} = ${f(L.time, 1)}\ \text{s}`)}</div>
      <p>Kekuatan: pantas, tepat dan murah untuk bahagian rata; tepi akrilik keluar berkilat. Had: kepingan rata sahaja, sesetengah bahan mengeluarkan asap toksik (PVC tidak boleh sekali-kali dipotong), dan logam tebal atau pemantul memerlukan mesin industri.</p>`,
    cam: { target: [ST.laser, 0.8, 0], az: 20, el: 52, dist: 40 }, lit: 'laser', look: {}, scene: 'laser',
    fig: "Memotong satu plat sisi",
  },
  {
    kicker: "B2.2 · IB Teknologi Reka Bentuk", title: "Ujian pengguna dan percubaan", sub: "orang sebenar, tugas sebenar",
    body: `
      <p class="lede">Prototaip hanya terbukti apabila orang yang ditujukan kepadanya menggunakannya. <b>Ujian pengguna</b> meminta pengguna yang mewakili melakukan tugas yang ditetapkan dengan prototaip sementara pereka bentuk memerhati dan mengukur.</p>
      <p>Ukuran lazim: sama ada setiap pengguna menyiapkan tugas (<b>kadar kejayaan</b>), berapa lama masa yang diambil, berapa banyak kesilapan yang dibuat, dan sejauh mana pengguna berpuas hati (skala penilaian atau temu bual selepas itu). Pengguna “berfikir dengan lantang” semasa melakukannya supaya pereka bentuk mendengar sebabnya. <b>Percubaan pengguna</b> pergi lebih jauh: pengguna membawa produk ke dalam konteks sebenarnya, selama beberapa hari atau minggu, dan melaporkan bagaimana ia sesuai dengan kehidupan mereka. <b>Ujian prestasi</b> tanpa pengguna (ujian jatuh, ujian beban) dan <b>penilaian pakar</b> menyemak apa yang tidak dapat disemak oleh pengguna.</p>
      <p><b>Contoh.</b> Enam pengguna (hipotetik) menyediakan pemegang dengan telefon dalam sarung tebal. Masa: ${M.TRIAL.map(([n, t]) => `${n} ${t === null ? "menyerah" : `${t} s`}`).join(', ')}. Kadar kejayaan ${M.DONE.length}/${M.TRIAL.length} = ${f(M.SUCCESS, 0)}%; masa min bagi yang berjaya (${M.DONE.map(t => t[1]).join(' + ')})/${M.DONE.length} = ${f(M.MEANT, 1)} s. P6 berputus asa kerana sarung tebal itu tidak dapat turun melepasi bibir: kesalahan yang sama yang ditemui oleh ujian spesifikasi, kini disahkan oleh pengguna.</p>
      <p>Menguji pada orang hanya beretika dengan persetujuan termaklum, hak untuk berhenti, kerahsiaan identiti dalam keputusan, dan tiada risiko bahaya.</p>`,
    cam: { target: [ST.testing, 4.6, 0], az: 0, el: 6, dist: 56 }, lit: 'times', look: {}, scene: 'testing',
    fig: "Enam pengguna menguji pendiri itu",
  },
];

export const PLATES = {
  stand: { text: "Pemegang telefon: tapak, lengan condong dan bibir, disemperit selebar 70 mm.", facts: () => [["sudut lengan", `${f(M.ARM.angle, 1)}°`], ['height', `${M.HEIGHT} mm`], ['footprint', `${M.SIDE[1][0]} × ${M.WIDTH} mm`]] },
  phone: { text: "Telefon, bersandar pada lengan dengan bahagian bawahnya pada bibir.", facts: () => [['size', `${M.PHONE.len} × ${M.PHONE.wide} × ${M.PHONE.t} mm`]] },
  sketch: { text: "Lakaran: profil dengan pensel. Kesetiaan paling rendah, dan paling pantas.", facts: () => [['fidelity', 'low']] },
  mockup: { text: "Maket kad: dua sisi kad dan tiga jalur kad. Saiz dan perkadaran boleh dinilai dengan telefon sebenar.", facts: () => [['fidelity', 'low']] },
  foam: { text: "Model busa: bentuk sebenar, diukir, tanpa butiran.", facts: () => [['fidelity', 'medium']] },
  printed: { text: "Cetakan 3D dalam PLA: geometri sebenar dan hampir bahan sebenar.", facts: () => [['fidelity', 'high']] },
  fidmark: { text: "Prototaip dalam fokus, daripada kesetiaan rendah ke tinggi.", facts: s => [['now', ['sketch', "model kad", "model busa", "cetakan 3D"][M.cycle(s, 'fidelity', 4).k]]] },
  appearance: { text: "Model rupa: dicat dan dikemas seperti produk, dengan telefon palsu. Ia tidak berfungsi.", facts: () => [] },
  functional: { text: "Prototaip berfungsi daripada kad: kasar, tetapi lengannya bergerak supaya sudut boleh diuji.", facts: () => [] },
  hinge: { text: "Lengan, dipasak pada kakinya supaya pengguna boleh menetapkan sebarang sudut.", facts: s => [['angle', `${f(M.sweep(M.U(s, 'looks'), 50, 80), 0)}°`]] },
  fixed: { text: "Penyokong tetap: pangkal lengan, dimodelkan sebagai tegar.", facts: () => [] },
  mesh: { text: `Lengan dimeshkan kepada ${F.n} elemen, setiap satu dilorek mengikut tegasan lenturannya. Pesongan dilukis 12 kali ganda sebenar.`, facts: () => [["σ maks", `${f(F.sigma, 1)} MPa`], ["faktor keselamatan", f(F.fos, 1)], ["pesongan hujung", `${f(F.defl, 2)} mm`]] },
  load: { text: "Beban: ketukan kuat pada bahagian atas lengan.", facts: () => [['F', `${F.F} N`], ["momen pada pangkal", `${r0(F.M)} N mm`]] },
  diamonds: { text: "Berlian berganda: teroka, takrif, bangun, hasilkan.", facts: () => [] },
  ideas: { text: "Pilihan pasukan: banyak semasa mencapah, sedikit semasa menumpu.", facts: s => { const x = M.smooth(0.04, 0.92, M.U(s, 'diamond')); return [['stage', ["Terokai", "Takrif", "Bangunkan", "Serahkan"][Math.min(3, Math.floor(x * 4))]]]; } },
  specstand: { text: "Reka bentuk pertama, seperti yang dinyatakan.", facts: () => [['angle', `${f(M.ARM.angle, 1)}°`], ['gap', `${M.GAP} mm`]] },
  testphone: { text: "Telefon setebal 6 mm hingga 13 mm dicuba secara bergilir. Melepasi had jurang, telefon terangkat ke atas bibir.", facts: s => { const t = M.phoneT(M.U(s, 'spec')); return [['thickness', `${f(t, 1)} mm`], ['fits', t <= M.MAXT ? 'yes' : 'no']]; } },
  gap: { text: "Jurang di sepanjang tapak antara lengan dan bibir.", facts: () => [['gap', `${M.GAP} mm`], ["telefon paling tebal", `${f(M.MAXT, 1)} mm`]] },
  ...Object.fromEntries(M.CRIT.map(([c, w], i) => [`crit_${c}`, { text: `${c[0].toUpperCase() + c.slice(1)}, berwajaran ×${w}: skor setiap konsep daripada 5 darab pemberat.`, facts: () => M.CONCEPTS.map(([n, , sc]) => [n, `${sc[i]} × ${w} = ${sc[i] * w}`]) }])),
  winner: { text: "Konsep dengan jumlah berwajaran tertinggi.", facts: () => M.CONCEPTS.map(([n], j) => [n, `${M.TOTALS[j]} / ${M.MAXTOTAL}`]) },
  solid: { text: "Pemegang, di dalam kotak kaca khayalan.", facts: () => [] },
  planes: { text: "Tiga satah kotak kaca: hadapan, mengufuk dan hujung.", facts: () => [] },
  views: { text: "Setiap pandangan ialah objek yang dipipihkan di sepanjang satu arah: pandangan hadapan, pelan dan pandangan hujung (sudut pertama).", facts: () => [] },
  sideL: { text: "Satu plat sisi, dipotong laser daripada akrilik.", facts: () => [['material', `akrilik ${M.LASER.sheet} mm`], ['quantity', '2']] },
  sideR: { text: "Plat sisi yang satu lagi.", facts: () => [] },
  bars: { text: "Tiga palang silang, ditolak ke dalam lubang pada kedua-dua plat sisi.", facts: () => [['quantity', '3']] },
  feet: { text: "Kaki getah di bawah plat sisi.", facts: () => [['quantity', '4']] },
  centre: { text: "Garis pusat: laluan yang diambil oleh bahagian kembali ke tempatnya.", facts: () => [] },
  printer: { text: "Pencetak FDM: pelantar binaan dan gantri yang membawa kepala cetak.", facts: () => [["ketinggian lapisan", `${P.layer} mm`]] },
  part: { text: `Pemegang dicetak pada sisinya: ${P.layers} lapisan, ${M.SHOWN} daripadanya dilukis.`, facts: s => [['progress', `${r0(100 * M.smooth(0.03, 0.85, M.U(s, 'print')))}%`], ['volume', `${M.VOLUME} mm³`], ["masa, pepejal", `${f(P.time / 3600, 1)} h`]] },
  nozzle: { text: "Muncung menjejak garis luar setiap lapisan, kemudian mengisinya.", facts: () => [['flow', `${P.flow} mm³/s`]] },
  sheet: { text: "Sekeping akrilik pada meja pemotong.", facts: () => [['thickness', `${L.sheet} mm`]] },
  cut: { text: "Garis potongan, dan plat sisi yang keluar daripada kepingan.", facts: s => [["dipotong setakat ini", `${r0(M.PERIM * M.smooth(0.04, 0.7, M.U(s, 'laser')))} daripada ${r0(M.PERIM)} mm`], ['kerf', `${L.kerf} mm`]] },
  laser: { text: "Kepala laser dan alurnya, difokuskan pada permukaan kepingan.", facts: () => [['speed', `${L.speed} mm/s`], ['time', `${f(L.time, 1)} s`]] },
  users: { text: "Enam pengguna ujian (andaian).", facts: () => [] },
  times: { text: "Masa setiap pengguna menyediakan pemegang. Merah: berputus asa.", facts: () => [["kadar kejayaan", `${f(M.SUCCESS, 0)}%`], ["masa min", `${f(M.MEANT, 1)} s`]] },
};
