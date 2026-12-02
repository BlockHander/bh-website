// The chapter, page by page: text on the left (each required work as a plate, our drawing of it, with the CED caption),
// and for the figure on the right the camera, the one lit thing and what is shown. Numbers come from model.js; works,
// dates and media from works.js (the CED's own captions).
import * as M from './model.js';
import { ST } from './world.js';
import { work } from '../works.js';
import { plate } from '../plates.js';

const red = t => `<span style="color:var(--red)">${t}</span>`;
const blue = t => `<span style="color:var(--blue)">${t}</span>`;
// a flat work's camera: square on to its board, far enough back to frame it
const cp = (sc, w, h, o = {}) => ({ target: [ST[sc], 0.3 + h / 2, 0], az: 0, el: 6, dist: Math.max(w / 0.25, h / 0.33) + 1.5, ...o });
const topics = M.TOPICS.map(t => `<tr><td>${t.t}</td><td>${t.name}</td><td>${t.works.join(', ')}</td></tr>`).join('');

export const PAGES = [
  {
    kicker: "Unit 3", title: "Eropa Awal dan Amerika Kolonial", sub: "200–1750 M",
    body: `
      <p class="lede">Lima belas abad seni dari Eropa dan Amerika Spanyol: katakombe yang digali di luar Roma, kubah-kubah Konstantinopel dan Edirne, katedral Gotik, para pelukis Renaisans dan Barok, serta seni hibrida dari wilayah-wilayah wakil raja Spanyol di Amerika.</p>
      <p>Seni abad pertengahan (di Eropa, sekitar 300–1400) melayani ibadah, baik Yahudi, Kristen, maupun Islam, istana, dan pembelajaran; seni ini menghindari naturalisme, memadukan gambar dengan tulisan, dan beragam gayanya. Seni abad kelima belas beralih ke model klasik, naturalisme, dan pelatihan formal. Pada abad keenam belas, Reformasi Protestan dan Kontra-Reformasi Katolik memisahkan utara, tempat gambar religius meredup dan lanskap, lukisan benda mati, genre, dan potret berkembang, dari selatan, tempat Gereja dan istana memakai drama, warna, dan tontonan. Penjelajahan dan kolonisasi menghubungkan Eropa dengan Amerika, dan seni di sana memadukan sumber Eropa, Pribumi, Afrika, dan Asia.</p>
      <table class="data">
        <tr><th>topik</th><th></th><th>karya</th></tr>
        ${topics}
      </table>
      <p>Ini adalah unit terbesar, sekitar ${M.UNIT.share} dari bagian pilihan ganda. Gambar menjalankan jam dari 200 hingga 1750: setiap karya muncul, ${red('red')}, di tempat ia dibuat atau berdiri ketika jam mencapai tahunnya.</p>`,
    cam: { target: [ST.map - 1, 0, 2], az: 0, el: 62, dist: 96 }, lit: 'w75', look: {}, scene: 'map',
    fig: "Lima puluh satu karya, 200–1750",
  },

  // ---------------- 3.1 Cultural contexts ----------------
  {
    kicker: '3.1', title: "Katakombe Priscilla", sub: "pemakaman dan lukisan Kristen awal di bawah Roma", work: 48,
    body: `
      ${plate(48)}
      <p class="lede">Hukum Romawi menempatkan orang mati di luar tembok kota. Di sepanjang Via Salaria, orang Kristen, seperti orang lain di Roma, menggali galeri ke dalam batuan vulkanik yang lunak, <b>tufa</b>, dan menguburkan jenazah di relung berbentuk rak, <b>loculi</b>, yang ditutup dengan genteng atau marmer.</p>
      <p>Keluarga yang lebih kaya memiliki ruangan kecil, <b>cubicula</b>, yang dilukis dengan <b>fresko</b>. CED memilih tiga gambar: <b>Kapel Yunani</b>, dinamai dari dua prasasti berbahasa Yunani; seorang <b>orant</b>, perempuan dengan lengan terangkat dalam doa; dan <b>Gembala yang Baik</b>, seorang pemuda yang memanggul domba di bahunya. Para pelukis meminjam kosakata Romawi yang kafir (gembala adalah figur pastoral yang akrab) dan memberinya makna Kristen: Kristus yang menjaga kawanan-Nya, jiwa dalam doa, harapan akan keselamatan.</p>
      <p>Katakombe adalah tempat pemakaman dan perjamuan peringatan, bukan gereja rahasia: Kekristenan awal adalah iman minoritas, dan seni pertamanya kecil, simbolis, dan bersifat pemakaman.</p>
      <p>Gambar: galeri-galeri berderet loculi, dan sebuah lampu dibawa menuju ${red('cubiculum')} yang dilukis dengan fresko.</p>`,
    cam: { target: [ST.catacomb, 0.4, -0.6], az: -18, el: 50, dist: 30 }, lit: 'catacomb.cubiculum', look: {}, scene: 'catacomb',
    fig: "Galeri, loculi, sebuah kubikulum",
  },
  {
    kicker: '3.1', title: "Katedral Chartres", sub: "Gotik: batu yang dibukakan bagi cahaya", work: 60,
    body: `
      ${plate(60)}
      <p class="lede">Kebakaran pada ${M.CHARTRES.fire} menghancurkan sebagian besar katedral lama di Chartres; fasad baratnya dengan <b>Gerbang Kerajaan</b> (c. 1145–1155) dan kriptanya selamat, begitu pula relik besar katedral itu, jubah yang konon milik Perawan Maria. Gereja baru dibangun dengan cepat, c. ${M.CHARTRES.fire}–${M.CHARTRES.done}.</p>
      <p>Para pembangun Gotik memadukan <b>lengkung runcing</b>, <b>kubah berusuk</b>, dan <b>penopang terbang</b>. Kubah, sekitar ${M.CHARTRES.vault} m di atas lantai, mendorong ke luar; setengah lengkung di luar bangunan menyalurkan dorongan itu ke pilar-pilar berat, sehingga dinding di antaranya tidak perlu tebal. Nave naik dalam tiga tingkat, <b>arkade</b>, <b>triforium</b>, dan <b>clerestory</b>, dan bukaan-bukaannya diisi <b>kaca patri</b>, seperti <i>Notre-Dame de la Belle Verrière</i>. Pada Gerbang Kerajaan, raja dan ratu Perjanjian Lama berdiri sebagai <b>figur tiang</b>, patung kolom, di bawah Kristus pada tympanum.</p>
      <p>Cahaya dipahami sebagai ilahi; jendela-jendelanya mengajarkan kisah Alkitab, dan perkumpulan pengrajin yang membiayai jendela tampil di dalamnya. Chartres menjadi teladan bagi katedral-katedral berikutnya.</p>
      <p>Gambar: potongan melintang nave. ${blue('thrust')} kubah mendorong ke luar; ${red("penopang terbang")} mendorong balik.</p>`,
    cam: { target: [ST.chartres, 3, 0], az: 24, el: 16, dist: 42 }, lit: 'chartres.buttress', look: {}, scene: 'chartres',
    fig: "Penopang terbang menahan kubah",
  },
  {
    kicker: '3.1', title: "Kapel Arena (Scrovegni)", sub: "Fresko Giotto, dan Ratapan", work: 63,
    body: `
      ${plate(63)}
      <p class="lede">Enrico Scrovegni, bankir kaya dari Padua, membangun kapel ini di samping istananya di lokasi arena Romawi; kapel ini ditahbiskan pada ${M.ARENA.consecrated}. Ayahnya terkenal sebagai rentenir, dan Dante menempatkannya di Neraka bersama para pemakan riba: kapel ini adalah tindakan kesalehan dan, menurut banyak orang, penebusan dosa.</p>
      <p>Di dalamnya, sebuah kotak bata polos di bawah <b>kubah tong</b> yang dicat biru dengan bintang-bintang emas. Giotto menutupi dindingnya dengan <b>buon fresco</b> (pigmen dalam plester basah, satu bidang untuk sehari kerja) dalam ${M.ARENA.tiers} tingkat narasi: kisah hidup Yoakim dan Anna, Perawan Maria, dan Kristus hingga Sengsara-Nya, dengan Kebajikan dan Kejahatan dalam grisaille di bawahnya dan <b>Penghakiman Terakhir</b> di dinding pintu masuk, tempat Enrico mempersembahkan model kapel.</p>
      <p>Dalam <b>Ratapan</b>, para pelayat mengerumuni Kristus yang telah wafat; dua orang duduk membelakangi kita, padat dan berbobot. Punggung bukit berbatu turun secara diagonal ke kepala Kristus, para malaikat meratap di langit, dan Santo Yohanes melempar kedua lengannya ke belakang. Giotto memberi figur-figurnya massa, ruang, dan emosi manusia: langkah menuju naturalisme Renaisans.</p>
      <p>Gambar: kapel yang dibelah, ${blue('vault')}-nya, tingkat-tingkat dibaca berurutan, dan ${red("Ratapan")} dengan punggung bukitnya yang miring.</p>`,
    cam: { target: [ST.arena + 2.4, 1.8, 0], az: 8, el: 16, dist: 31 }, lit: 'arena.lamentation', look: {}, scene: 'arena',
    fig: "Tiga tingkat, dan Ratapan",
  },
  {
    kicker: '3.1', title: "Haggadah Emas", sub: "buku Paskah dari Katalonia", work: 64,
    body: `
      ${plate(64)}
      <p class="lede"><b>Haggadah</b> adalah teks yang dibaca pada <b>seder</b> Paskah, perjamuan yang menceritakan kembali Keluaran dari Mesir. Haggadah ini, dibuat di Katalonia, kemungkinan Barcelona, sekitar 1320, dibuka dengan ${M.HAGGADAH.pages} miniatur satu halaman penuh, masing-masing dibagi menjadi ${M.HAGGADAH.cells} adegan di atas emas yang digosok dan dicap.</p>
      <p>Halaman-halaman CED memperlihatkan <b>Tulah-tulah Mesir</b>, <b>Adegan-adegan Pembebasan</b> (di antaranya Miriam dan para perempuan menari dengan rebana) dan <b>Persiapan Paskah</b>, rumah tangga yang membersihkan dan memanggang untuk perayaan. Adegan-adegannya dibaca <b>dari kanan ke kiri</b>, seperti bahasa Ibrani. Figur-figurnya anggun dan ramping, dengan pose melenggok khas lukisan Gotik Prancis dan Katalan.</p>
      <p>Buku ini milik keluarga Yahudi di Spanyol yang beragama Kristen, dibuat untuk dipakai di rumah: tanda komunitas yang kaya dan terpelajar yang berbagi bahasa visual dengan tetangga Kristennya. Dalam dua abad, orang Yahudi Spanyol diusir (1492).</p>
      <p>Gambar: satu halaman berisi empat adegan, sebuah ${red('frame')} melangkah melaluinya sesuai urutan baca.</p>`,
    cam: cp('haggadah', 3.4, 4.2), lit: 'haggadah.order', look: {}, scene: 'haggadah',
    fig: "Empat adegan, dibaca dari kanan ke kiri",
  },
  {
    kicker: '3.1', title: "Alhambra", sub: "kota istana dinasti Nasrid", work: 65,
    body: `
      ${plate(65)}
      <p class="lede">Di sebuah bukit di atas Granada, dinasti Muslim terakhir di Spanyol, <b>Nasrid</b>, membangun kota istana; namanya berasal dari bahasa Arab untuk “yang merah.” Ferdinand dan Isabella merebut Granada pada ${M.LIONS.fell}.</p>
      <p>CED menampilkan <b>Pelataran Singa</b> dan <b>Balai Dua Saudari</b>, dibangun pada masa Muhammad V. Di sekeliling pelataran, ${M.LIONS.columns} kolom marmer ramping menopang arkade stuko berukir; di tengahnya sebuah kolam bertumpu pada ${M.LIONS.lions} singa, dan ${M.LIONS.channels} saluran mengalirkan air keluar menuju balai-balai, denah taman yang mengingatkan pada empat sungai Firdaus. Di Balai Dua Saudari, kubah <b>muqarnas</b> (ribuan sel kecil seperti sarang lebah) tampak larut dalam cahaya, dan puisi-puisi diukir pada dindingnya.</p>
      <p>Bahannya sederhana, adobe berkapur, kayu, ubin, dan stuko, dibuat tampak berharga dengan cat dan sepuhan emas: yang penting adalah efeknya, bukan bahannya. Air, cahaya, geometri, dan kaligrafi bekerja bersama; singa-singa figuratif ini jarang ada dalam seni yang sebagian besar bersifat <b>anikonik</b>.</p>
      <p>Gambar: kolom-kolom pelataran, ${red('fountain')} singa-singa itu, dan air yang mengalir keluar melalui ${blue("empat saluran")}.</p>`,
    cam: { target: [ST.alhambra, 0.6, 0], az: 18, el: 46, dist: 26 }, lit: 'alhambra.fountain', look: {}, scene: 'alhambra',
    fig: "Kolom, singa, empat saluran",
  },
  {
    kicker: '3.1', title: "Triptik Anunsiasi (Altar Merode)", sub: "Kabar Sukacita di rumah Flemish", work: 66,
    body: `
      ${plate(66)}
      <p class="lede"><b>Tritipik</b> kecil (tiga panel berengsel) untuk doa pribadi, dilukis dengan <b>cat minyak</b> oleh bengkel Robert Campin di Flandria.</p>
      <p>Panel tengah menempatkan <b>Kabar Sukacita</b> di ruangan keluarga kelas menengah. Gabriel tiba ketika Maria sedang membaca; di atas meja, bunga lili dalam kendi (kesuciannya) dan lilin yang baru dipadamkan. Menuruni berkas cahaya dari jendela, meluncur bayi Kristus yang sangat kecil membawa salib. Pada sayap kiri para donatur berlutut di pintu; pada sayap kanan, Yusuf membuat perangkap tikus, mungkin mengingatkan pada uraian Santo Agustinus tentang salib sebagai perangkap tikus bagi iblis. Erwin Panofsky menyebut kebiasaan menyembunyikan makna dalam benda sehari-hari ini <b>simbolisme tersamar</b>.</p>
      <p>Cat minyak, yang dioleskan dalam lapisan glasir tipis tembus cahaya, memungkinkan tekstur yang sangat halus dan cahaya lembut yang dihargai para pelukis Flemish. Dipesan oleh keluarga pedagang, karya ini menunjukkan meningkatnya kesalehan pribadi kaum burgher.</p>
      <p>Gambar: ketiga panel, sayap-sayap menutup dan membuka; ${red('red')} berkas cahaya dan bayi yang meluncur turun di sepanjangnya, ${blue('blue')} para donatur.</p>`,
    cam: cp('merode', 5.6, 2.6, { target: [ST.merode, 1.8, 0], el: 14, dist: 20 }), lit: 'merode.rays', look: {}, scene: 'merode',
    fig: "Tiga panel, satu berkas cahaya",
  },
  {
    kicker: '3.1', title: "Madonna dan Anak dengan Dua Malaikat", sub: "Madonna yang manusiawi oleh seorang biarawan Karmelit", work: 71,
    body: `
      ${plate(71)}
      <p class="lede">Filippo Lippi adalah biarawan Karmelit yang meninggalkan kehidupan biara untuk hidup bersama Lucrezia Buti, seorang biarawati; ia mungkin model bagi Maria ini. Dilukis dengan tempera di atas kayu, sekitar 1465.</p>
      <p>Maria duduk menghadap sang anak, tangan terkatup, di depan jendela yang terbuka ke lanskap: bingkai di dalam bingkai, lukisan sebagai jendela, seperti ditulis Alberti. Dua malaikat mengangkat sang anak, dan satu menyeringai ke arah kita. Figur-figurnya bersifat duniawi: hiasan kepala modis, mutiara, anak yang jenaka, ruang yang meyakinkan.</p>
      <p>Karya ini termasuk dalam kesalehan pribadi di Florence masa Medici, tempat yang sakral dibuat akrab dan indah. Lippi mengajar Botticelli.</p>
      <p>Gambar: bingkai ${blue('window')} dan lanskapnya, serta ${red("tatapan malaikat")} yang menjangkau keluar dari lukisan kepada penonton.</p>`,
    cam: cp('lippi', 2.8, 3.8, { az: 18 }), lit: 'lippi.gaze', look: {}, scene: 'lippi',
    fig: "Sebuah jendela, dan pandangan ke luar",
  },
  {
    kicker: '3.1', title: "Kelahiran Venus", sub: "dewi klasik untuk Florence masa Medici", work: 72,
    body: `
      ${plate(72)}
      <p class="lede">Venus tiba di atas cangkang kerang, ditiup ke pantai oleh Zephyr dan angin perempuan; seorang Hora, dewi musim, menunggu dengan jubah. Sebuah lukisan besar di atas kanvas tentang ketelanjangan kafir, karya Sandro Botticelli, c. 1484–1486.</p>
      <p>Posenya adalah <b>Venus Pudica</b> (Venus yang sopan) dari patung-patung kuno, bobot pada satu kaki, tetapi tubuhnya memanjang dan tak berbobot, garis tepinya digambar dengan garis mengalir; hanya sedikit pemodelan atau kedalaman. Lukisan ini dibuat untuk lingkaran Medici.</p>
      <p>Maknanya diperdebatkan. Tafsir umum bertumpu pada <b>Neoplatonisme</b> Marsilio Ficino dan lingkarannya: Venus sebagai cinta dan keindahan ilahi, yang mengangkat jiwa menuju Tuhan, sehingga mitos klasik dapat membawa gagasan Kristen. Yang lain membacanya lebih sederhana, sebagai perayaan cinta dan pernikahan.</p>
      <p>Gambar: ${red('axis')} tubuhnya, pinggul dan bahu yang miring berlawanan, dan napas ${blue('winds')}.</p>`,
    cam: cp('venus', 5.4, 3.4), lit: 'venus.venus', look: {}, scene: 'venus',
    fig: "Venus Pudica, ditiup ke pantai",
  },
  {
    kicker: '3.1', title: "Langit-langit Kapel Sistina dan fresco dinding altar", sub: "Michelangelo, dari Penciptaan hingga Penghakiman Terakhir", work: 75,
    body: `
      ${plate(75)}
      <p class="lede">Kapel paus di Vatikan. Paus Yulius II meminta Michelangelo, yang menganggap dirinya pematung, melukis langit-langit dengan <b>fresko</b> (${M.SISTINE.ceiling[0]}–${M.SISTINE.ceiling[1]}); satu generasi kemudian ia melukis <b>Penghakiman Terakhir</b> pada dinding altar (${M.SISTINE.judgment[0]}–${M.SISTINE.judgment[1]}) untuk Paulus III.</p>
      <p>Di tengah langit-langit terbentang ${M.SISTINE.scenes} adegan dari <b>Kejadian</b>: Penciptaan, Adam dan Hawa, dan Nuh. Di sekelilingnya duduk ${M.SISTINE.prophets} nabi dan ${M.SISTINE.sibyls} sibyl, para peramal Alkitab Ibrani dan dunia klasik yang dipercaya meramalkan Kristus, di antaranya <b>Sibyl dari Delphi</b>, dengan para pemuda telanjang (ignudi) di sudut-sudut adegan. Ia melukis dari pintu masuk menuju altar; <b>Air Bah</b> yang awal dipenuhi figur-figur kecil, adegan-adegan berikutnya memiliki figur yang lebih sedikit dan lebih besar.</p>
      <p>Dalam Penghakiman Terakhir, Kristus yang berotot dan tanpa jenggot mengangkat yang diselamatkan dan melemparkan yang terkutuk; Santo Bartolomeus memegang kulitnya yang terkelupas, yang wajahnya sering dibaca sebagai potret diri Michelangelo. Ketelanjangannya diserang setelah Konsili Trente, dan kain-kain ditambahkan di atas beberapa figur.</p>
      <p>Gambar: kapel dengan langit-langitnya dibentangkan di atasnya; ${red("adegan Kejadian")} disinari menurut urutan pelukisan, dari pintu ke altar, di antara ${blue("nabi dan sibyl")}.</p>`,
    cam: { target: [ST.sistine + 1.5, 2.4, 0], az: 16, el: 42, dist: 40 }, lit: 'sistine.ceiling', look: {}, scene: 'sistine',
    fig: "Sembilan adegan, dari pintu ke altar",
  },
  {
    kicker: '3.1', title: "Penguburan Kristus", sub: "Pontormo dan Manierisme", work: 78,
    body: `
      ${plate(78)}
      <p class="lede">Sebuah lukisan altar untuk Kapel Capponi di Santa Felicita, Florence, dilukis oleh Jacopo da Pontormo, 1525–1528, ketika keseimbangan Renaisans Tinggi mulai digantikan oleh <b>Manierisme</b>.</p>
      <p>Tidak ada salib, tidak ada makam, dan hampir tidak ada tanah. Figur-figur memanjang dalam warna merah muda, biru, dan hijau yang pucat dan tajam memenuhi panel dan tampak melayang, berputar mengelilingi pusat yang kosong. Dua pemuda menopang tubuh Kristus dengan miring; Maria pingsan; wajah-wajah menatap keluar dengan mata cemas. Pontormo tampaknya menyertakan dirinya di tepi kanan.</p>
      <p>Manierisme sengaja dibuat artifisial: ketidakstabilan, pose yang dipaksakan, dan warna aneh sebagai ganti ruang yang jelas dan ketenangan. Muatan emosinya cocok untuk kapel tempat umat merenungkan wafatnya Kristus.</p>
      <p>Gambar: figur-figur yang mengelilingi ${blue("pusat kosong")}, dan ${red("tubuh Kristus")} yang ditopang dengan miring.</p>`,
    cam: cp('pontormo', 2.6, 4.2), lit: 'pontormo.christ', look: {}, scene: 'pontormo',
    fig: "Pusat kosong, tanpa tanah",
  },
  {
    kicker: '3.1', title: "Alegori Hukum dan Rahmat", sub: "Reformasi, dalam cetakan", work: 79,
    body: `
      ${plate(79)}
      <p class="lede"><b>Cetakan kayu</b> (woodcut) dengan teks <b>letterpress</b> karya Lucas Cranach si Tua, sahabat Martin Luther dan pelukis Reformasi di Wittenberg.</p>
      <p>Sebuah pohon membagi lembaran itu: mati di satu sisi, berdaun di sisi lain. Di sisi <b>Hukum</b>, Musa memegang loh-loh perintah sementara Maut dan Iblis menggiring seorang pria menuju Neraka: tak seorang pun dapat diselamatkan dengan menaati hukum. Di sisi <b>Anugerah</b>, Yohanes Pembaptis menunjukkan kepada pria itu Kristus yang disalibkan, yang darah-Nya mengalir ke arahnya: keselamatan datang melalui anugerah Allah, lewat iman. Ayat-ayat Alkitab dalam bahasa Jerman dicetak di bawahnya.</p>
      <p>Ini adalah gambar pengajaran Lutheran: dicetak dalam jumlah banyak, murah, untuk pembaca biasa dalam bahasa mereka sendiri. Cetakan menyebarkan gagasan Reformasi sebagaimana tak mungkin dilakukan lukisan mana pun.</p>
      <p>Gambar: balok kayu menekan selembar kertas, ${blue("Undang-undang")} pada satu sisi, ${red("Anugerah")} pada sisi lain.</p>`,
    cam: { target: [ST.cranach, 0.8, 0.3], az: 0, el: 50, dist: 19 }, lit: 'cranach.print', look: {}, scene: 'cranach',
    fig: "Hukum dan Anugerah, dicetak",
  },
  {
    kicker: '3.1', title: "Il Gesù", sub: "gereja induk para Yesuit", work: 82,
    body: `
      ${plate(82)}
      <p class="lede">Serikat Yesus, yang disetujui pada ${M.GESU.jesuits}, adalah ujung tombak <b>Kontra-Reformasi</b>. Gerejanya di Roma, yang dibiayai Kardinal Alessandro Farnese, menjadi pola yang ditiru di seluruh Eropa dan Amerika.</p>
      <p>Denah Vignola (${M.GESU.plan}) berbentuk <b>salib Latin</b> dengan satu nave lebar tanpa lorong samping: ${M.GESU.chapels} kapel terbuka di setiap sisinya, sehingga jemaat dapat melihat altar dan mendengar pengkhotbah. Sebuah kubah menerangi persilangan. <b>Fasad</b> karya Della Porta memiliki dua tingkat yang dihubungkan oleh gulungan (volut), rancangan yang ditiru selama dua abad.</p>
      <p>Seabad kemudian Giovanni Battista Gaulli melukis langit-langit nave, <b>Kemenangan Nama Yesus</b> (${M.GESU.ceiling}): monogram IHS bersinar terang, orang-orang terberkati naik menujunya, dan orang-orang terkutuk berjatuhan melewati bingkai, dengan sosok-sosok lukisan dan stuko meluap ke atas kubah. Inilah teater Barok: langit-langit seolah terbuka menjadi surga.</p>
      <p>Gambarnya: ${red("nave lebar")}, ${blue("kapel samping")}, kubah, fasad, dan sosok-sosok yang meluap melewati bingkai langit-langit.</p>`,
    cam: { target: [ST.gesu, 1.4, 0.2], az: 28, el: 36, dist: 32 }, lit: 'gesu.nave', look: {}, scene: 'gesu',
    fig: "Satu nave, kapel-kapel, sebuah kubah",
  },
  {
    kicker: '3.1', title: "Pemburu di Salju", sub: "sebuah musim, bukan seorang santo", work: 83,
    body: `
      ${plate(83)}
      <p class="lede">Salah satu dari serangkaian lukisan tentang waktu-waktu dalam setahun yang dibuat Pieter Bruegel the Elder untuk seorang pedagang Antwerpen, Niclaes Jongelinck, pada 1565.</p>
      <p>Para pemburu yang lelah dan anjing-anjing mereka berjalan susah payah pulang melewati salju dengan seekor rubah. Pohon-pohon gundul menandai sebuah diagonal yang membawa mata turun dari bukit ke lembah, tempat penduduk desa bermain seluncur di kolam beku, menuju pegunungan bergerigi. Sudut pandang yang tinggi, warna hijau dan putih yang redup, serta burung gagak di pepohonan membangun suasana musim dingin yang pekat.</p>
      <p>Ini adalah <b>lanskap</b> dan <b>genre</b> (kehidupan sehari-hari), tema yang berkembang di utara ketika pesanan keagamaan menurun; seorang pedagang memajangnya di rumah. Musim dingin yang keras ini dikaitkan dengan dekade-dekade yang lebih dingin pada <b>Zaman Es Kecil</b>.</p>
      <p>Gambarnya: ${red('hunters')} yang berjalan menuruni diagonal, dan ${blue('skaters')} di kolam-kolam di bawah.</p>`,
    cam: cp('bruegel', 4.8, 3.5), lit: 'bruegel.hunters', look: {}, scene: 'bruegel',
    fig: "Diagonal menuju lembah",
  },
  {
    kicker: '3.1', title: "San Carlo alle Quattro Fontane", sub: "Gereja kecil Borromini, serba bergerak", work: 88,
    body: `
      ${plate(88)}
      <p class="lede">Sebuah gereja dan biara kecil untuk Trinitarian Bertelanjang Kaki Spanyol, di sudut Roma yang sempit tempat empat air mancur menandai persimpangan; Francesco Borromini yang merancangnya.</p>
      <p>Denahnya dibangun dari geometri: dua <b>segitiga sama sisi</b> yang berbagi alas membentuk sebuah oval, dan dinding-dindingnya berombak mengelilinginya. Di atasnya, sebuah <b>kubah oval</b> dilapisi kotak-kotak (koffer) berbentuk salib, segi delapan, dan segi enam yang mengecil menuju lentera, sehingga kubah tampak lebih tinggi daripada aslinya. Di dalam, hampir semuanya stuko putih: bentuk dan cahaya, bukan warna. <b>Fasad</b> yang dibangun kemudian bergelombang cekung, cembung, cekung, seakan-akan dindingnya sendiri bergerak.</p>
      <p>Bentuk-bentuk Borromini yang rumit dan dinamis adalah Barok dalam arsitektur: unsur klasik yang dilengkungkan, ruang yang dibuat mengalir.</p>
      <p>Gambarnya: ${red("dua segitiga")} pada denah lantai, kubah berkoffer yang terangkat, dan ${blue("fasad bergelombang")}.</p>`,
    cam: { target: [ST.sancarlo + 2.2, 1.6, 0], az: 18, el: 30, dist: 30 }, lit: 'sancarlo.plan', look: {}, scene: 'sancarlo',
    fig: "Dua segitiga, sebuah kubah oval",
  },
  {
    kicker: '3.1', title: "Ekstasi Santa Teresa", sub: "Kapel Bernini sebagai teater", work: 89,
    body: `
      ${plate(89)}
      <p class="lede">Kapel Cornaro di Santa Maria della Vittoria, Roma, dibangun untuk Kardinal Federico Cornaro oleh Gian Lorenzo Bernini.</p>
      <p>Santa Teresa dari Ávila, seorang mistikus Spanyol yang dikanonisasi pada 1622, menulis tentang seorang malaikat yang menusuk jantungnya dengan anak panah emas, membuatnya terbakar oleh cinta kepada Allah. Bernini menampilkan saat itu dalam marmer putih: sang santa terkulai di atas awan, jubahnya bergolak; seorang malaikat yang tersenyum memegang anak panah. Sinar-sinar perunggu berlapis emas jatuh di belakang mereka, disinari jendela tersembunyi di atas. Di dinding samping, para anggota keluarga Cornaro duduk di balkon seperti penonton teater, menyaksikan.</p>
      <p>Arsitektur, patung, lukisan, dan cahaya sungguhan dipadukan, yang disebut <b>bel composto</b>. Tujuannya adalah persuasi Kontra-Reformasi: membuat penonton merasakan pengalaman mistik.</p>
      <p>Gambarnya: sang santa dan sang malaikat, ${red('light')} dari jendela tersembunyi dan sinar-sinar emasnya, serta ${blue("Cornaro")} di balkon mereka.</p>`,
    cam: { target: [ST.teresa, 2.4, 0], az: 0, el: 10, dist: 25 }, lit: 'teresa.light', look: {}, scene: 'teresa',
    fig: "Sebuah jendela tersembunyi, sebuah panggung",
  },
  {
    kicker: '3.1', title: "Las Meninas", sub: "siapa yang melihat, dan siapa yang dilihat?", work: 91,
    body: `
      ${plate(91)}
      <p class="lede">Sebuah ruangan di istana kerajaan di Madrid. Infanta Margarita Teresa yang berusia lima tahun berdiri di antara para dayang kehormatannya (meninas), dua orang kerdil istana, dan seekor anjing; Diego Velázquez berdiri di depan kanvas raksasa, kuas terangkat, menatap keluar.</p>
      <p>Sebuah cermin di dinding belakang memantulkan Raja Philip IV dan Ratu Mariana, yang berdiri di tempat kita berdiri: mungkin mereka adalah objek yang ia lukis, mungkin mereka baru saja masuk. Seorang pejabat istana berhenti di ambang pintu yang terang, tempat garis-garis ruangan bertemu. Velázquez mengenakan salib Ordo Santiago, yang dianugerahkan pada ${M.MENINAS.knight}, setelah lukisan ini dibuat: salib itu ditambahkan kemudian.</p>
      <p>Lukisan ini adalah teka-teki tentang melihat dan representasi, sekaligus pernyataan tentang martabat seni lukis, seni intelektual yang layak berada di lingkungan seorang raja. Lukisan ini telah menimbulkan tafsiran tanpa henti, termasuk tafsiran Michel Foucault, dan Picasso melukis puluhan variasinya.</p>
      <p>Gambarnya: ${red('orthogonals')} menuju ambang pintu, serta ${blue('mirror')} dan raja serta ratu yang tersirat olehnya, di tempat penonton berdiri.</p>`,
    cam: { target: [ST.meninas, 2, 0.8], az: 32, el: 12, dist: 24 }, lit: 'meninas.mirror', look: {}, scene: 'meninas',
    fig: "Cermin dan ambang pintu",
  },
  {
    kicker: '3.1', title: "Perempuan Memegang Timbangan", sub: "Vermeer: keheningan, cahaya, dan penghakiman", work: 92,
    body: `
      ${plate(92)}
      <p class="lede">Seorang wanita berdiri di dekat meja di samping jendela di sebuah rumah Delft, memegang neraca kecil yang seimbang. Piringnya kosong. Di atas meja tergeletak mutiara dan emas; di belakangnya tergantung lukisan <b>Penghakiman Terakhir</b>.</p>
      <p>Johannes Vermeer membangun lukisan ini dari cahaya lembut yang jatuh dari kiri, geometri yang tenang dan seimbang, serta sedikit benda. Wanita dan neracanya berada di tengah, di bawah Kristus sang hakim: menimbang harta duniawi terhadap penghakiman jiwa, seruan untuk menahan diri dan hidup seimbang. Sebagian orang melihatnya sedang hamil, yang lain melihatnya mengenakan jaket berpinggiran bulu yang sedang mode pada masa itu.</p>
      <p>Sebuah adegan <b>genre</b> Belanda yang membawa pesan moral, dibuat untuk kolektor pribadi, bukan untuk Gereja. Vermeer kemungkinan menjadi Katolik saat menikah, dan sebagian orang menafsirkan penimbangan itu sebagai pemeriksaan batin ala Katolik dan Jesuit.</p>
      <p>Gambarnya: ${red('balance')} yang menetap seimbang pada garis vertikal tengah lukisan, di bawah ${blue("Penghakiman Terakhir")}.</p>`,
    cam: cp('vermeer', 3, 3.4), lit: 'vermeer.balance', look: {}, scene: 'vermeer',
    fig: "Neraca kosong, dipegang seimbang",
  },
  {
    kicker: '3.1', title: "Buah dan Serangga", sub: "sebuah lukisan benda mati karya Rachel Ruysch", work: 96,
    body: `
      ${plate(96)}
      <p class="lede">Rachel Ruysch, putri seorang ahli anatomi dan botani terkenal dari Amsterdam, menjadi salah satu pelukis benda mati paling sukses pada zamannya dan pelukis istana bagi Elektor Palatina di Düsseldorf.</p>
      <p>Di atas lantai hutan berlumut tergeletak anggur, persik, buah delima yang terbelah, bulir gandum, dengan kupu-kupu, semut, dan serangga lain merayap di atasnya, dilukis dengan ketelitian ilmiah di atas latar gelap.</p>
      <p><b>Lukisan benda mati</b> berkembang di utara yang Protestan. Lukisan ini memamerkan kekayaan dan kajian alam, dan dapat dibaca sebagai <b>vanitas</b>: buah matang yang segera membusuk, serangga yang memakannya, hidup yang berlalu. Gandum dan anggur juga dapat mengingatkan pada roti dan anggur Ekaristi.</p>
      <p>Gambarnya: buah di atas ambang, ${red('insects')} merayap di atasnya, dan seekor kupu-kupu berputar.</p>`,
    cam: { target: [ST.ruysch, 1.4, 0], az: 0, el: 16, dist: 20 }, lit: 'ruysch.insects', look: {}, scene: 'ruysch',
    fig: "Buah matang, serangga merayap",
  },

  // ---------------- 3.2 Interactions within and across cultures ----------------
  {
    kicker: '3.2', title: "Santa Sabina", sub: "basilika Kristen awal", work: 49,
    body: `
      ${plate(49)}
      <p class="lede">Dibangun di Bukit Aventinus di Roma sekitar 422–432, setelah agama Kristen menjadi agama resmi kekaisaran. Gereja ini mengadaptasi bangunan sipil Romawi, yaitu <b>basilika</b>, bukan kuil pagan.</p>
      <p>Denahnya memanjang: sebuah <b>nave</b> tinggi diapit <b>lorong samping</b> yang lebih rendah, mengarah ke <b>apsis</b> tempat altar berdiri. ${M.SABINA.columns} tiang Korintus beralur, yang dipakai ulang dari bangunan lama (<b>spolia</b>), menopang arkade; di atasnya dinding nave dilubangi jendela <b>clerestory</b>; atap kayu menutupinya. Di luar, bata polos; di dalam, cahaya, marmer, dan dahulu mosaik, kontras antara bagian luar yang sederhana dan bagian dalam yang gemilang. Pintu kayu sipresnya yang berukir mencakup salah satu gambar penyaliban tertua yang masih ada.</p>
      <p>Sumbunya mengarahkan jemaat dari pintu ke altar, seperti basilika Romawi mengarah ke kursi hakim: arsitektur kekaisaran yang diubah untuk ibadah Kristen.</p>
      <p>Gambarnya: basilika dengan atap yang terangkat; ${red("dinding nave dan cahaya clerestory")} di atas kolonade.</p>`,
    cam: { target: [ST.sabina, 2.2, 0.5], az: 34, el: 26, dist: 36 }, lit: 'sabina.nave', look: {}, scene: 'sabina',
    fig: "Nave, lorong samping, clerestory",
  },
  {
    kicker: '3.2', title: "Kejadian Wina", sub: "Ribka di sumur, Yakub dan malaikat", work: 50,
    body: `
      ${plate(50)}
      <p class="lede">Salah satu Alkitab bergambar tertua yang masih ada: lembaran vellum yang dicelup <b>ungu</b>, warna kekaisaran, dengan teks Yunani Kitab Kejadian dalam tinta perak di atas dan lukisan di bawah.</p>
      <p>Dalam <b>Ribka dan Eliezer di Sumur</b> (Kejadian 24), Ribka meninggalkan kota, berjalan menyusuri jalan berkolonade menuju mata air, yang digambarkan sebagai nimfa berbaring dalam gaya klasik, dan memberi air kepada Eliezer dan unta-untanya, menunjukkan dirinya mempelai yang tepat bagi Ishak. Dalam <b>Yakub Bergumul dengan Malaikat</b> (Kejadian 32), Yakub menyeberangi jembatan, bergumul dengan malaikat, dan menerima berkatnya. Keduanya memakai <b>narasi berkesinambungan</b>: sosok yang sama muncul lebih dari sekali dalam satu gambar.</p>
      <p>Konvensi klasik (nimfa, kolonade) melayani sebuah kitab Kristen; bahan-bahannya yang mahal menunjukkan pelindung yang kaya, mungkin seorang kaisar, di timur Bizantium.</p>
      <p>Gambarnya: teks di atas, gambar di bawah, dan ${red("Ribka")} bergerak menyusuri jalannya melewati tempat-tempat ia muncul; ${blue('blue')} nimfa mata air itu.</p>`,
    cam: cp('genesis', 4, 3.6), lit: 'genesis.rebecca', look: {}, scene: 'genesis',
    fig: "Satu sosok, beberapa momen",
  },
  {
    kicker: '3.2', title: "Hagia Sophia", sub: "sebuah kubah di atas bujur sangkar", work: 52,
    body: `
      ${plate(52)}
      <p class="lede">Justinianus membangun kembali gereja Hagia Sophia di Konstantinopel dalam lima tahun, ${M.HAGIA.built}, setelah kerusuhan membakar gereja sebelumnya. Para perancangnya, Anthemius dari Tralles dan Isidorus dari Miletus, adalah matematikawan sekaligus pembangun.</p>
      <p>Masalahnya: meletakkan kubah bundar di atas bujur sangkar. Jawabannya adalah <b>pendentif</b>, empat segitiga melengkung yang naik dari sudut-sudut bujur sangkar menuju lingkaran. Kubah itu, selebar sekitar ${M.HAGIA.d} m dan sekitar ${M.HAGIA.h} m di atas lantai, bertumpu pada cincin berisi ${M.HAGIA.windows} jendela, sehingga tampak melayang di atas cahaya; sejarawan Procopius menulis bahwa kubah itu tampak tergantung dari surga. <b>Setengah kubah</b> di timur dan barat memanjangkan denah pusat menjadi nave panjang. Kubah pertama runtuh pada ${M.HAGIA.fell}; kubah yang dibangun kembali selesai pada ${M.HAGIA.rebuilt}.</p>
      <p>Setelah penaklukan Utsmaniyah pada ${M.HAGIA.mosque}, bangunan ini menjadi masjid: menara ditambahkan, dan kemudian medali kaligrafi besar. Bangunan ini dijadikan museum pada ${M.HAGIA.museum} dan menjadi masjid lagi pada ${M.HAGIA.again}. Para arsitek Utsmaniyah, terutama Sinan, mempelajarinya selama satu abad.</p>
      <p>Gambar membangunnya: pilar dan lengkung, ${red('pendentives')}, kubah di atas jendela-jendelanya, dan ${blue('minarets')} yang ditambahkan kemudian.</p>`,
    cam: { target: [ST.hagia, 3.6, 0], az: 30, el: 22, dist: 44 }, lit: 'hagia.pendentives', look: {}, scene: 'hagia',
    fig: "Dari persegi ke lingkaran: pendentif",
  },
  {
    kicker: '3.2', title: "Masjid Agung Córdoba", sub: "hutan tiang di bawah lengkung ganda", work: 56,
    body: `
      ${plate(56)}
      <p class="lede">Abdurrahman I, pangeran dinasti Umayyah yang lolos ketika Abbasiyah menggulingkan keluarganya di Damaskus, menjadikan Córdoba ibu kotanya dan memulai pembangunan Masjid Agungnya pada ${M.CORDOBA.begun}, di lokasi sebuah gereja Visigoth.</p>
      <p>Ruang salatnya bertipe <b>hipostil</b>: kisi-kisi tiang, banyak di antaranya dipakai ulang dari bangunan Romawi dan Visigoth. Untuk mendapatkan tinggi dari tiang pendek, para pembangun menumpuk dua tingkat lengkung, <b>lengkung tapal kuda</b> di bawah dan lengkung bundar di atas, dengan <b>voussoir</b> yang berselang-seling bata merah dan batu putih. Para penguasa kemudian memperluas ruang itu beberapa kali; al-Hakam II menambahkan area berkubah dan sebuah <b>mihrab</b> (relung di dinding <b>kiblat</b>, yang menunjukkan arah salat) berkilau dengan mosaik karya pengrajin dari Bizantium. Kini berdiri ${M.CORDOBA.columns} tiang.</p>
      <p>Setelah Córdoba jatuh ke tangan Kastilia pada ${M.CORDOBA.cathedral}, masjid ini menjadi katedral, dan pada abad keenam belas sebuah gereja Renaisans dibangun di tengahnya. Karya ini memadukan sumber Romawi, Visigoth, Suriah, dan Bizantium: interaksi budaya menurut CED dalam satu bangunan.</p>
      <p>Gambarnya: ruang yang diperluas tahap demi tahap, ${red("lengkung ganda")}-nya, dan ${blue('mihrab')} di dinding kiblat.</p>`,
    cam: { target: [ST.cordoba, 1.2, -3], az: 32, el: 26, dist: 36 }, lit: 'cordoba.arches', look: {}, scene: 'cordoba',
    fig: "Lengkung ganda, tahap demi tahap",
  },
  {
    kicker: '3.2', title: "David (Donatello)", sub: "patung telanjang perunggu berdiri bebas pertama sejak zaman kuno", work: 69,
    body: `
      ${plate(69)}
      <p class="lede">Seorang anak laki-laki bertopi gembala yang dihiasi karangan daun salam, telanjang kecuali sepatu botnya, menaruh satu kaki di atas kepala Goliat yang terpenggal. Perunggu, tinggi ${M.DAVID.cm} cm, dicor dengan proses <b>lilin hilang</b>.</p>
      <p>Ini adalah patung perunggu telanjang berdiri bebas berukuran sebenarnya yang pertama sejak zaman kuno. Donatello menghidupkan kembali <b>kontrapposto</b> klasik: berat tubuh pada satu kaki, pinggul miring ke satu arah dan bahu ke arah lain, tubuh yang santai dan hidup. Namun tubuh remaja yang lembut dan permukaan yang sensual tidak seperti atlet kuno mana pun.</p>
      <p>Patung ini berdiri di halaman istana Medici. Daud, pahlawan kecil yang mengalahkan raksasa, adalah lambang kota Florence melawan musuh yang lebih kuat; di halaman Medici, patung ini juga berbicara untuk keluarga itu. Kesensualannya juga memunculkan tafsiran lain.</p>
      <p>Gambarnya: pose di atas meja putar, ${red("garis pinggul dan bahu")} yang saling dimiringkan, ${blue("kepala Goliat")} di bawah kaki.</p>`,
    cam: { target: [ST.david, 1.4, 0], az: 12, el: 8, dist: 11 }, lit: 'david.david', look: {}, scene: 'david',
    fig: "Kontrapposto dalam perunggu",
  },
  {
    kicker: '3.2', title: "Palazzo Rucellai", sub: "tatanan kuno pada rumah seorang pedagang", work: 70,
    body: `
      ${plate(70)}
      <p class="lede">Leon Battista Alberti, humanis dan ahli teori arsitektur, merancang fasad istana ini untuk Giovanni Rucellai, seorang pedagang Florence yang kaya.</p>
      <p>Alberti memasang kisi-kisi <b>pilaster</b> dan entablatur pada tiga tingkat batu halus dengan sambungan yang digores. Tatanannya ditumpuk seperti pada <b>Koloseum</b> Romawi: <b>Tuscan</b> polos di bawah, kapital rancangan Alberti sendiri di tengah, <b>Korintus</b> di puncak. Jendela berlengkung berpasangan terdapat di setiap bentang, sebuah kornis berat memahkotai blok itu, dan friesnya memuat lambang keluarga, layar kapal.</p>
      <p>Sebuah rumah pribadi dalam bahasa Roma kekaisaran: kebangkitan klasik yang tampak di jalan Florence, dan seorang pedagang yang ditampilkan sebagai warga yang beradab dan berbudi.</p>
      <p>Gambarnya: fasad yang naik tingkat demi tingkat, ${red('pilasters')}-nya yang berganti tatanan saat naik, di samping ${blue("arkade bertumpuk Koloseum")}.</p>`,
    cam: { target: [ST.rucellai + 0.8, 2.9, 0], az: 12, el: 8, dist: 36 }, lit: 'rucellai.orders', look: {}, scene: 'rucellai',
    fig: "Tiga tingkat tatanan",
  },
  {
    kicker: '3.2', title: "Adam dan Hawa (Dürer)", sub: "Cita-cita Italia, ketelitian Utara", work: 74,
    body: `
      ${plate(74)}
      <p class="lede">Sebuah <b>ukiran</b> tahun 1504 karya Albrecht Dürer dari Nuremberg, yang pernah ke Italia dan akan pergi lagi.</p>
      <p>Adam dan Hawa berdiri dalam <b>kontrapposto</b> di depan hutan gelap, tubuh mereka dibangun dengan proporsi ideal yang dipelajari Dürer dari patung kuno dan teori Italia. Di sekeliling mereka, dengan ketelitian garis khas Utara, ada hewan-hewan yang melambangkan empat <b>humor</b> dalam ilmu kedokteran abad pertengahan: kucing (koleris), kelinci (sanguinis), rusa besar (melankolis), dan lembu (flegmatis), yang seimbang hingga Kejatuhan. Sebuah papan yang tergantung pada dahan memuat tanda tangan Latinnya dan tanggalnya.</p>
      <p>Ukiran ini memadukan cita-cita klasik Renaisans Italia dengan detail halus dari Utara. Sebagai cetakan, karya ini menyebar luas dan membuat Dürer terkenal di seluruh Eropa.</p>
      <p>Gambarnya: dua sosok dalam kontrapposto, ${red("garis proporsi")} melintasi mereka, dan ${blue("empat humor")} di kaki mereka.</p>`,
    cam: { target: [ST.durer, 1.9, 0], az: 0, el: 8, dist: 20 }, lit: 'durer.grid', look: {}, scene: 'durer',
    fig: "Tubuh ideal, terukur",
  },
  {
    kicker: '3.2', title: "Masjid Selim II", sub: "Mahakarya Sinan", work: 84,
    body: `
      ${plate(84)}
      <p class="lede">Sinan, arsitek kepala Kekaisaran Utsmaniyah, membangun masjid ini di Edirne untuk Sultan Selim II, 1568–1575, dan menyebutnya mahakaryanya.</p>
      <p>Kubahnya, selebar ${M.SELIM.d} m, bertumpu pada ${M.SELIM.piers} pilar yang disusun membentuk segi delapan, sehingga ruang di bawahnya menjadi satu aula terbuka yang menyatu, diterangi jendela di setiap dinding. Sinan menyamai ukuran kubah Hagia Sophia, tetapi jika Hagia Sophia adalah nave panjang yang tersembunyi di balik sekat, Selimiye berpusat dan lapang. ${M.SELIM.minarets} <b>menara</b> ramping, setinggi sekitar ${M.SELIM.mh} m, berdiri di sudut-sudut ruang salat. Di bawah pusat kubah terdapat panggung tempat muazin melantunkan azan; ubin Iznik yang berwarna-warni melapisi dinding di sekitar mihrab.</p>
      <p>Masjid ini berdiri di dalam kompleks sekolah dan toko: pernyataan tentang kesalehan dan kekuasaan sultan, dan tentang arsitektur Utsmaniyah yang telah menyerap Bizantium dan melampauinya.</p>
      <p>Gambarnya: segi delapan pilar, ${red('dome')} yang terangkat dan menetap, ${blue("panggung muazin")}, dan menara-menara dalam skala sebenarnya.</p>`,
    cam: { target: [ST.selim, 5, 2.5], az: 26, el: 18, dist: 60 }, lit: 'selim.dome', look: {}, scene: 'selim',
    fig: "Satu kubah di atas delapan pilar",
  },
  {
    kicker: '3.2', title: "Malaikat dengan Arkebus, Asiel Timor Dei", sub: "malaikat Andes berpakaian bangsawan istana", work: 90,
    body: `
      ${plate(90)}
      <p class="lede">Dari serangkaian malaikat yang dilukis untuk gereja Calamarca, dekat La Paz di Bolivia masa kini, oleh seniman yang hanya dikenal sebagai Master Calamarca.</p>
      <p>Sang malaikat mengenakan renda, mantel bersulam, dan topi berbulu seorang bangsawan Spanyol dan memegang <b>arquebus</b>, senapan sumbu; prasastinya menyebutnya Asiel Timor Dei, “takut akan Allah”. Posenya berasal dari buku panduan latihan militer Eropa yang dicetak. Malaikat dengan nama dari teks apokrif tidak disukai di Eropa tetapi populer di Andes.</p>
      <p>Malaikat bersenjata membentuk pasukan surgawi dalam busana kekuasaan kolonial. Para sarjana juga mengaitkannya dengan penghormatan orang Andes terhadap makhluk langit, sehingga gambar-gambar itu dapat berbicara kepada penonton pribumi: seni hibrida dari wilayah kerajaan muda Spanyol, bersumber Eropa, dipakai secara Andes.</p>
      <p>Gambarnya: sang malaikat menjalani latihan, ${red('arquebus')} di tangannya, di samping ${blue("sumber ukiran")} pose tersebut.</p>`,
    cam: { target: [ST.angel - 0.6, 1.7, 0], az: 10, el: 8, dist: 14 }, lit: 'angel.arquebus', look: {}, scene: 'angel',
    fig: "Seorang malaikat berlatih",
  },

  // ---------------- 3.3 Materials, processes and techniques ----------------
  {
    kicker: '3.3', title: "San Vitale", sub: "sebuah segi delapan di Ravenna, dan mosaik-mosaiknya", work: 51,
    body: `
      ${plate(51)}
      <p class="lede">Ravenna menjadi pusat kekuasaan Bizantium di Italia setelah pasukan Justinianus merebutnya pada 540. San Vitale, yang dimulai di bawah Uskup Ecclesius dan ditahbiskan pada 547, adalah gereja <b>berdenah pusat</b>.</p>
      <p>Inti berkubah segi delapan dikelilingi ambulatorium dengan galeri di atasnya; serambi masuk, <b>narteks</b>, dipasang miring. Cahaya masuk dari bagian atas inti, dan setiap permukaan berkilau dengan lapisan marmer dan <b>mosaik</b>: kubus-kubus kecil dari kaca berwarna dan emas (tesera), dipasang dengan sudut sedikit miring agar menangkap cahaya.</p>
      <p>Di apsis, dua panel mosaik saling berhadapan. <b>Justinianus</b>, bersama para rohaniwan dan prajurit, membawa roti Ekaristi; <b>Teodora</b>, bersama para dayangnya, membawa anggur, dan para Majus pembawa persembahan disulam pada ujung gaunnya. Sosok-sosoknya menghadap depan, tanpa bobot, dan datar di atas emas: kekuasaan dan kesucian, bukan naturalisme. Kaisar dan permaisuri, yang tidak pernah mengunjungi Ravenna, hadir dalam liturgi untuk selamanya.</p>
      <p>Gambarnya: segi delapan yang dibelah, kubahnya yang terangkat, ${red("dua panel mosaik")} yang berhadapan melintasi apsis, ${blue('narthex')} yang miring.</p>`,
    cam: { target: [ST.vitale, 1.8, -1], az: 160, el: 38, dist: 38 }, lit: 'vitale.mosaics', look: {}, scene: 'vitale',
    fig: "Sebuah segi delapan, dua mosaik",
  },
  {
    kicker: '3.3', title: "Fibula bergelung Merovingia", sub: "emas portabel dari masa migrasi", work: 53,
    body: `
      ${plate(53)}
      <p class="lede">Sepasang bros, dibuat oleh bangsa Frank dari kerajaan Merovingian pada abad keenam dan ditemukan di sebuah makam.</p>
      <p><b>Fibula</b> adalah bros peniti pengaman yang mengancingkan pakaian; pasangan seperti ini dikenakan oleh perempuan. Bros-bros ini dari perak berlapis emas, dikerjakan dengan kawat halus (<b>filigri</b>), dan ditatah <b>garnet</b> yang dipasang dalam sekat-sekat (<b>cloisonné</b>). Simpul-simpul mengelilingi kepala setengah lingkaran; ujung-ujung lainnya berbentuk kepala elang bergaya, dan ikan-ikan kecil tampak pada badannya.</p>
      <p>Kecil, berharga, dan mudah dibawa, cocok bagi orang yang berpindah-pindah: seni sebagai kekayaan untuk dikenakan dan dibawa ke liang kubur, dalam gaya hewan abstrak yang berbeda dari naturalisme Roma. CED menempatkannya di antara tradisi migrasi yang membentuk seni abad pertengahan awal.</p>
      <p>Gambarnya: pasangan yang berputar, ${red('garnets')} dalam sekat-sekatnya.</p>`,
    cam: { target: [ST.fibulae, 0.3, 0.2], az: 0, el: 48, dist: 13 }, lit: 'fibulae.garnets', look: {}, scene: 'fibulae',
    fig: "Garnet dalam sekat emas",
  },
  {
    kicker: '3.3', title: "Injil Lindisfarne", sub: "permadani jalinan", work: 55,
    body: `
      ${plate(55)}
      <p class="lede">Sebuah kitab Injil, ${M.LINDIS.leaves} lembar perkamen, dibuat di biara Lindisfarne (Pulau Suci) di lepas pantai Northumbria; catatan kemudian menyebut pembuatnya Eadfrith, uskup Lindisfarne. Pada abad kesepuluh seorang imam, Aldred, menambahkan terjemahan di antara baris-barisnya dalam bahasa Inggris Kuno.</p>
      <p>CED menampilkan tiga halaman. <b>Halaman permadani salib</b> Santo Matius meletakkan sebuah salib di atas bidang <b>jalinan</b> yang padat: pita, burung, dan anjing yang saling berkelindan di atas dan di bawah satu sama lain, seperti permadani tenun. <b>Potret Santo Lukas</b> mengikuti model Mediterania tentang seorang penginjil yang sedang menulis, dengan lambangnya, anak sapi. Halaman <b>incipit</b> membesarkan huruf-huruf pertama Injil Lukas menjadi hiasan, ditonjolkan oleh ribuan titik merah kecil.</p>
      <p>Ini adalah seni <b>Hiberno-Saxon</b>: pola logam Irlandia dan Anglo-Saxon, dengan rancangan buku Mediterania, untuk melayani Kitab Suci Kristen. Membuatnya memerlukan bertahun-tahun dan kulit banyak anak sapi: persembahan bagi Tuhan.</p>
      <p>Gambar: halaman permadani, ${red('cross')} di atas ${blue('interlace')}, sebuah manik mengikuti satu pita.</p>`,
    cam: cp('lindisfarne', 3, 4.2), lit: 'lindisfarne.cross', look: {}, scene: 'lindisfarne',
    fig: "Salib di atas jalinan",
  },
  {
    kicker: '3.3', title: "Pyxis al-Mughira", sub: "kotak gading berukir untuk putra seorang khalifah", work: 57,
    body: `
      ${plate(57)}
      <p class="lede">Sebuah kotak bundar dengan tutup berkubah, diukir dari gading gajah di bengkel khalifah di Córdoba pada 968 untuk al-Mughira, putra muda mendiang khalifah Abd al-Rahman III. Kotak semacam itu menyimpan minyak wangi atau permata.</p>
      <p>Sebuah prasasti beraksara Arab melingkari tutupnya, mendoakan berkat bagi al-Mughira. Empat <b>medali bergelombang delapan</b> membingkai adegan kehidupan istana, seorang penguasa duduk bersama pemain kecapi, singa menerkam banteng, laki-laki mengambil telur dari sarang elang, di antara sulur dan hewan. Gading, dari Afrika, adalah bahan mewah.</p>
      <p>Beberapa sarjana membaca makna politik dalam adegan-adegan itu, sebuah isyarat klaim al-Mughira atas takhta; ia dibunuh pada 976. Pyxis ini memperlihatkan seni figuratif istana Islam, dibuat untuk kalangan elite secara pribadi.</p>
      <p>Gambar: pyxis yang berputar, ${red('medallions')}-nya, dan ${blue('inscription')} di sekeliling tutup saat terangkat.</p>`,
    cam: { target: [ST.pyxis, 1.3, 0], az: 0, el: 16, dist: 10 }, lit: 'pyxis.medallions', look: {}, scene: 'pyxis',
    fig: "Empat medali bergelombang",
  },
  {
    kicker: '3.3', title: "Permadani Bayeux", sub: "penaklukan Norman, dalam sulaman", work: 59,
    body: `
      ${plate(59)}
      <p class="lede">Sama sekali bukan permadani tenun: sebuah <b>sulaman</b>, benang wol berwarna yang dijahit pada linen, panjangnya sekitar ${M.BAYEUX.m} m dan tingginya hanya ${M.BAYEUX.cm} cm. Sulaman ini menceritakan penaklukan Inggris oleh bangsa Norman pada ${M.BAYEUX.year}.</p>
      <p>Kisahnya mengalir seperti komik strip dari kunjungan Harold ke Normandia dan sumpahnya kepada William hingga Pertempuran Hastings, dengan keterangan berbahasa Latin. Dalam <b>Perjamuan Pertama</b>, bangsa Norman berpesta setelah mendarat, dan Uskup Odo memberkati makanan; dalam <b>Serangan Kavaleri</b>, ksatria Norman menyerbu prajurit pejalan kaki Inggris. Pinggiran atas dan bawah memuat hewan dan dongeng, dan dalam pertempuran, orang mati.</p>
      <p>Sulaman ini kemungkinan dipesan oleh Odo, uskup Bayeux dan saudara tiri William, dan dibuat di Inggris, mungkin untuk katedralnya. Ini adalah propaganda untuk pihak Norman, narasi panjang bersambung yang dibaca sambil berjalan di sepanjangnya, dan catatan kaya tentang baju zirah, kapal, dan kehidupan sehari-hari.</p>
      <p>Gambar: untaian itu berlalu, ${blue('borders')}-nya dan tiga ${red('scenes')}.</p>`,
    cam: { target: [ST.bayeux, 1.5, 0], az: 0, el: 6, dist: 24 }, lit: 'bayeux.scenes', look: {}, scene: 'bayeux',
    fig: "Untaian panjang, adegan demi adegan",
  },
  {
    kicker: '3.3', title: "Kapel Pazzi", sub: "geometri Brunelleschi dalam abu-abu dan putih", work: 67,
    body: `
      ${plate(67)}
      <p class="lede">Sebuah ruang kapitel, ruang pertemuan para biarawan, di samping gereja Santa Croce di Florence, dibiayai oleh keluarga Pazzi dan dirancang oleh Filippo Brunelleschi.</p>
      <p>Balainya berbentuk persegi panjang: bagian tengah persegi ditutup kubah berusuk di atas <b>pendentif</b>, dengan lengan pendek berkubah tong di kedua sisi dan ruang kecil berkubah untuk altar. Batu <b>pietra serena</b> abu-abu menandai pilaster, lengkung, dan moulding di atas plester putih, sehingga geometrinya terbaca seperti gambar. Medali terakota berglasir dari bengkel Luca della Robbia menampilkan para Rasul, dan empat lagi di pendentif (pembuatnya diperdebatkan) menampilkan para Penginjil.</p>
      <p>Proporsi, simetri, dan detail klasik menjadikan ini manifesto arsitektur Renaisans awal. Persekongkolan keluarga Pazzi melawan Medici pada 1478 menjatuhkan keluarga itu.</p>
      <p>Gambar: balai yang dibelah, ${red('dome')} terangkat dari pendentifnya, pietra serena yang gelap, ${blue('roundels')}.</p>`,
    cam: { target: [ST.pazzi, 2.4, 0], az: 16, el: 34, dist: 30 }, lit: 'pazzi.dome', look: {}, scene: 'pazzi',
    fig: "Kubah di atas persegi",
  },
  {
    kicker: '3.3', title: "Sekolah Athena", sub: "filsafat dalam perspektif satu titik", work: 76,
    body: `
      ${plate(76)}
      <p class="lede">Sebuah <b>fresko</b> karya Raphael di Stanza della Segnatura, ruangan di apartemen kepausan yang dilukis untuk Yulius II, 1509–1511. Di seberangnya, <b>Disputa</b> menampilkan teologi; di sini adalah filsafat.</p>
      <p>Di bawah kubah berkotak-kotak seperti rancangan Bramante untuk Santo Petrus yang baru, para filsuf zaman kuno berkumpul. Di tengah, <b>Plato</b> menunjuk ke atas, ke dunia gagasan; <b>Aristoteles</b> membentangkan tangannya mendatar di atas bumi, ke arah dunia yang teramati. <b>Titik hilang</b> dari <b>perspektif satu titik</b> terletak di antara mereka. Raphael memberi beberapa figur wajah orang-orang sezamannya: Plato sering dikatakan adalah Leonardo, Heraklitus adalah Michelangelo, dan Raphael menyertakan dirinya di sebelah kanan.</p>
      <p>Keseimbangan, kejelasan, dan keselarasan ilmu kafir dengan iman Kristen: cita-cita Renaisans Tinggi.</p>
      <p>Gambar: ${red('orthogonals')} ditarik ke titik hilang, dan ${blue("dua gestur")}.</p>`,
    cam: cp('athens', 5.4, 3.6), lit: 'athens.vp', look: {}, scene: 'athens',
    fig: "Setiap garis menuju pusat",
  },
  {
    kicker: '3.3', title: "Venus dari Urbino", sub: "figur telanjang berbaring karya Titian", work: 80,
    body: `
      ${plate(80)}
      <p class="lede">Dilukis dengan cat minyak di atas kanvas di Venesia oleh Titian, sekitar 1538, untuk Guidobaldo della Rovere, kelak Adipati Urbino.</p>
      <p>Seorang perempuan telanjang berbaring di atas seprai putih, menatap lurus ke penonton, dengan mawar di tangannya. Seekor anjing kecil tidur di kakinya; di belakang, tirai gelap memisahkan lukisan dari ruangan tempat para pelayan mencari-cari di dalam <b>cassone</b>, peti pernikahan. Posenya mengikuti <i>Sleeping Venus</i> karya Giorgione, tetapi Venus karya Titian terjaga dan sadar.</p>
      <p>Titian membangun tubuh itu dari warna berlapis dan glasir, <b>colorito</b> Venesia melawan <b>disegno</b> Florence. Dibaca sebagai perayaan pernikahan (peti, anjing yang setia) atau sebagai gambar erotis untuk ruang pribadi, lukisan ini menetapkan tipe figur telanjang berbaring hingga <i>Olympia</i> karya Manet.</p>
      <p>Gambar: ${red('diagonal')} panjang tubuhnya dan tatapannya ke arah kita; ${blue('blue')} para pelayan di peti.</p>`,
    cam: cp('urbino', 5, 3.6, { az: 14 }), lit: 'urbino.pose', look: {}, scene: 'urbino',
    fig: "Sebuah diagonal, tatapan langsung",
  },
  {
    kicker: '3.3', title: "Panggilan Santo Matius", sub: "cahaya Caravaggio", work: 85,
    body: `
      ${plate(85)}
      <p class="lede">Satu dari tiga lukisan Santo Matius untuk Kapel Contarelli di San Luigi dei Francesi, Roma, karya Caravaggio.</p>
      <p>Pemungut pajak Matius duduk menghitung uang bersama rekan-rekannya yang berbusana modern. Kristus, setengah tersembunyi di belakang Petrus di sebelah kanan, menunjuk; Matius menunjuk dirinya sendiri, atau pemuda di sampingnya, yang diperdebatkan. Berkas cahaya tajam jatuh dari kanan atas, arah jendela kapel yang sebenarnya, melintasi ruangan gelap. Tangan Kristus mengingatkan pada tangan Adam di langit-langit Sistina, terbalik.</p>
      <p>Inilah <b>tenebrisme</b>: kontras tajam antara terang dan gelap, figur-figur yang dimodel dari kehidupan nyata, peristiwa suci di sebuah kedai biasa. Ini sesuai dengan seruan Kontra-Reformasi akan gambar yang dapat dirasakan orang biasa.</p>
      <p>Gambar: ${red("berkas cahaya")} melintasi dinding gelap, dengan ${blue("tangan Kristus yang menunjuk")} di bawahnya.</p>`,
    cam: cp('matthew', 4.4, 4.2), lit: 'matthew.light', look: {}, scene: 'matthew',
    fig: "Seberkas cahaya melintasi kegelapan",
  },
  {
    kicker: '3.3', title: "Potret Diri bersama Saskia", sub: "etsa Rembrandt", work: 87,
    body: `
      ${plate(87)}
      <p class="lede">Rembrandt van Rijn menikahi Saskia van Uylenburgh pada 1634. Dua tahun kemudian ia menampilkan dirinya sedang menggambar di meja, dengan baret berbulu, dengan Saskia di belakangnya.</p>
      <p>Dalam <b>etsa</b>, pelat tembaga dilapisi lapisan tahan asam; seniman menggambar menembusnya dengan jarum, bebas seperti dengan pena; lalu pelat dimasukkan ke asam, yang menggigit garis hanya di tempat jarum membuka tembaga. Pelat diberi tinta, dilap, dan dicetak di atas kertas lembap, dan gambarnya keluar terbalik. Etsa memberi Rembrandt garis cepat yang seperti sketsa dan gelap yang kaya.</p>
      <p>Cetakan menjangkau pasar kolektor di Republik Belanda, dan potret diri banyak diminati. Rembrandt menampilkan dirinya sebagai seniman yang sedang bekerja dan seorang suami: gambar yang akrab dan tidak resmi.</p>
      <p>Gambar: jarum menggambar ${red('lines')} menembus lapisan, ${blue("rendaman asam")}, dan cetakannya, terbalik.</p>`,
    cam: { target: [ST.rembrandt, 0.5, 0.2], az: 0, el: 46, dist: 20 }, lit: 'rembrandt.lines', look: {}, scene: 'rembrandt',
    fig: "Jarum, asam, cetakan",
  },
  {
    kicker: '3.3', title: "Layar dengan Pengepungan Beograd dan adegan berburu", sub: "sebuah biombo Meksiko", work: 94,
    body: `
      ${plate(94)}
      <p class="lede">Sebuah layar lipat yang dibuat di Mexico City sekitar 1700 oleh lingkaran keluarga González, ahli Meksiko dalam gambar yang ditatah kerang.</p>
      <p>Bentuknya berasal dari Asia: <b>biombo</b>, dari kata Jepang <i>byōbu</i>, tiba di Spanyol Baru lewat perdagangan galleon Manila dan kedutaan Jepang. Tekniknya, <b>enconchado</b>, menyisipkan potongan mutiara ke permukaan yang dilukis, sehingga gambarnya berkilau. Bagian depan menampilkan <b>Pengepungan Beograd</b> tahun 1688, kemenangan Habsburg atas Utsmaniyah; bagian belakang menampilkan <b>perburuan</b> damai kalangan elite kolonial.</p>
      <p>Layar ini kemungkinan dibuat untuk seorang wakil raja: perang Eropa, benda Asia, dan teknik Meksiko dalam satu karya. Perang ditampilkan di satu sisi untuk dipamerkan di depan umum, kesenangan di sisi lain untuk ruang-ruang pribadi di belakangnya.</p>
      <p>Gambar: layar yang melipat dan berputar, ${red('battle')} di depan, ${blue('hunt')} di belakang.</p>`,
    cam: { target: [ST.biombo, 1.8, 0], az: 16, el: 12, dist: 18 }, lit: 'biombo.screen', look: {}, scene: 'biombo',
    fig: "Pertempuran di depan, perburuan di belakang",
  },

  // ---------------- 3.4 Purpose and audience ----------------
  {
    kicker: '3.4', title: "Perawan (Theotokos) dan Anak di antara Santo Theodore dan Santo George", sub: "sebuah ikon dari Gunung Sinai", work: 54,
    body: `
      ${plate(54)}
      <p class="lede">Sebuah <b>ikon</b>, gambar suci untuk dihormati, dilukis dengan <b>enkaustik</b> (pigmen dalam lilin panas) di atas kayu dan disimpan di Biara Santa Katarina di Gunung Sinai.</p>
      <p>Maria, sang <b>Theotokos</b> (Bunda Allah), duduk bertakhta bersama bayi Kristus, di antara dua santo prajurit, Theodore dan George. Di belakangnya, dua malaikat menengadah ke tangan Allah; para santo menatap lurus ke arah kita; Maria menatap ke samping. Figur-figur berdiri dalam ruang dangkal, dalam hierarki realisme kasar: malaikat paling halus, santo paling padat.</p>
      <p>Ikon dipercaya menghadirkan yang suci; umat berdoa di hadapannya. Dalam <b>Kontroversi Ikonoklastik</b> pada abad kedelapan dan kesembilan, kaisar Bizantium memusnahkan gambar-gambar semacam itu. Ikon ini selamat karena Sinai berada di luar kendali kekaisaran.</p>
      <p>Gambar: ${red("tatapan malaikat")} ke tangan Allah, tatapan para santo ke luar, dan ${blue('Mary’s')} ke samping.</p>`,
    cam: cp('theotokos', 2.8, 3.9, { az: 16 }), lit: 'theotokos.gazes', look: {}, scene: 'theotokos',
    fig: "Tiga arah pandang",
  },
  {
    kicker: '3.4', title: "Gereja Sainte-Foy", sub: "gereja ziarah dan reliknya", work: 58,
    body: `
      ${plate(58)}
      <p class="lede">Conques, di Prancis selatan, terletak pada jalur ziarah menuju Santiago de Compostela. Kekayaannya adalah sebuah relik: jasad Sainte Foy (Santa Iman), seorang gadis yang mati syahid pada akhir masa Romawi, dicuri oleh seorang biarawan Conques dari sebuah gereja di Agen pada abad kesembilan.</p>
      <p>Gereja <b>Romanesque</b> ini memiliki <b>denah ziarah</b>: nave berkubah tong dengan lorong samping dan galeri, transept, dan <b>ambulatorium</b> mengelilingi apsis dengan <b>kapel-kapel radial</b>, sehingga kerumunan dapat mengelilingi relik tanpa mengganggu ibadah para biarawan. Di atas pintu barat, <b>tympanum</b> <b>Penghakiman Terakhir</b> memperingatkan para peziarah saat masuk: Kristus di tengah, yang diselamatkan di sebelah kanan-Nya, yang terkutuk di sebelah kiri-Nya.</p>
      <p><b>Wadah relik</b> Sainte Foy adalah figur duduk dari emas dan perak di atas inti kayu, bertatahkan permata dan kameo pemberian para peziarah; kepalanya mungkin dipakai ulang dari patung masa akhir Romawi. Wadah ini dipercaya mampu melakukan mukjizat.</p>
      <p>Gambar: denah, ${red("jalur para peziarah")} menyusuri lorong, mengelilingi ambulatorium dan kembali, dan ${blue('reliquary')} di pusatnya.</p>`,
    cam: { target: [ST.conques, 0.4, 0.5], az: 0, el: 58, dist: 25 }, lit: 'conques.path', look: {}, scene: 'conques',
    fig: "Mengelilingi ambulatorium",
  },
  {
    kicker: '3.4', title: "Bible moralisée", sub: "Alkitab kerajaan, beserta pelajarannya", work: 61,
    body: `
      ${plate(61)}
      <p class="lede">Alkitab Bermoral dibuat di Paris untuk keluarga kerajaan Prancis. Setiap halaman memasangkan satu adegan dari Alkitab dengan adegan kedua yang memberi makna moral atau teologisnya, dalam <b>medalion</b> yang bertumpuk di samping teks-teks pendek, di atas latar emas.</p>
      <p>CED menampilkan dua halaman dari naskah yang berbeda. Pada <b>halaman persembahan</b>, Blanche dari Kastilia, ratu dan wali raja, duduk bertakhta di samping putranya yang masih muda, Raja Louis IX; di bawahnya, seorang rohaniwan mengarahkan seorang penyalin atau pelukis iluminasi yang mengerjakan halaman yang ditata dalam medalion. Halaman lainnya menampilkan <b>adegan-adegan dari Apokalips</b>. Medalion-medalion itu tampak seperti jendela kaca patri gereja Gotik.</p>
      <p>Sebuah buku yang mahal dan sarat ilmu, dibuat untuk mengajari seorang raja muda tentang kerajaan Kristen, di bawah perlindungan seorang perempuan berkuasa.</p>
      <p>Gambar: halaman persembahan di samping halaman dengan delapan medalion, masing-masing ${red("adegan Alkitab")} dipasangkan dengan ${blue('moral')}-nya, pasangan demi pasangan.</p>`,
    cam: cp('bible', 7, 4.2), lit: 'bible.bible', look: {}, scene: 'bible',
    fig: "Setiap adegan beserta pelajarannya",
  },
  {
    kicker: '3.4', title: "Pietà Röttgen", sub: "gambar yang dibuat untuk dirasakan", work: 62,
    body: `
      ${plate(62)}
      <p class="lede">Sebuah <b>Pietà</b> (Maria meratapi Kristus yang wafat di pangkuannya) yang diukir dari kayu dan dicat, setinggi sekitar ${M.ROTTGEN.cm} cm, dibuat di Jerman pada awal abad keempat belas.</p>
      <p>Kristus kecil, kaku, dan kurus kering, tulang rusuknya tampak, luka-lukanya membengkak menjadi gumpalan darah; wajah Maria terpelintir oleh duka. Adegan ini tidak ada dalam Injil: ia dibayangkan untuk kesalehan.</p>
      <p><b>Andachtsbild</b> (gambar devosi) semacam ini melayani doa pribadi, sering di biara perempuan, tempat ia mengajak penonton ikut merasakan penderitaan Maria. Distorsi ekspresifnya disengaja: yang dituju adalah emosi, bukan keindahan, pada zaman para mistikus yang berusaha merasakan penderitaan Kristus.</p>
      <p>Gambar: Maria duduk, ${red("tubuh Kristus")} terbaring melintang di pangkuannya, di atas piringan putar.</p>`,
    cam: { target: [ST.rottgen, 1.3, 0], az: 0, el: 10, dist: 11 }, lit: 'rottgen.christ', look: {}, scene: 'rottgen',
    fig: "Duka, diukir pada kayu",
  },
  {
    kicker: '3.4', title: "Perjamuan Terakhir", sub: "dinding refektori Leonardo", work: 73,
    body: `
      ${plate(73)}
      <p class="lede">Dilukis untuk refektori, ruang makan, biara Santa Maria delle Grazie di Milan, di bawah perlindungan Adipati Ludovico Sforza. Para biarawan makan di bawahnya.</p>
      <p>Leonardo menampilkan saat Kristus mengatakan bahwa salah satu rasul akan mengkhianati-Nya. Para rasul tersentak dalam ${M.SUPPER.groups} kelompok yang masing-masing terdiri dari ${M.SUPPER.per}; Yudas, dalam bayangan, mencengkeram kantong uangnya. Kristus duduk tenang di tengah, segitiga yang stabil dibingkai oleh jendela. Setiap <b>ortogonal</b> ruangan bertemu di kepala-Nya: <b>titik hilang</b>.</p>
      <p>Leonardo melukis dengan tempera dan minyak di atas plester kering, bukan fresko sejati, agar dapat bekerja perlahan; catnya segera mulai mengelupas. Pemugaran pada ${M.SUPPER.restored} menyingkirkan lapisan cat tambahan berabad-abad. Ukuran sekitar ${M.SUPPER.h} × ${M.SUPPER.w} cm.</p>
      <p>Gambar: ${red('orthogonals')} bertemu di kepala Kristus, dan ${blue("empat kelompok")} yang tersentak.</p>`,
    cam: cp('supper', 6, 3.1, { target: [ST.supper, 1.9, 0] }), lit: 'supper.vp', look: {}, scene: 'supper',
    fig: "Setiap garis menuju Kristus",
  },
  {
    kicker: '3.4', title: "Altar Isenheim", sub: "altar untuk orang sakit", work: 77,
    body: `
      ${plate(77)}
      <p class="lede">Dilukis oleh Matthias Grünewald untuk rumah sakit biarawan Antonit di Isenheim, yang merawat korban Api Santo Antonius, penyakit (ergotisme) yang menimbulkan nyeri terbakar, gangren, dan luka.</p>
      <p>Altar ini memiliki sayap yang terbuka bertahap. <b>Tertutup</b>, ia menampilkan <b>Penyaliban</b>: tubuh Kristus terpelintir dan penuh luka, seperti para pasien, dengan Maria, Santo Yohanes, Maria Magdalena, dan Yohanes Pembaptis. <b>Pembukaan pertama</b> menampilkan Kabar Sukacita, konser para malaikat dan Kelahiran, serta Kebangkitan. <b>Pembukaan kedua</b> menyingkapkan tempat pemujaan berukir Santo Antonius bersama Santo Agustinus dan Hieronimus.</p>
      <p>Para pasien melihat Kristus yang menderita seperti mereka, dan janji kesembuhan serta kebangkitan: gambar yang disesuaikan dengan penontonnya.</p>
      <p>Gambar: Penyaliban ${red('closed')} terbuka ke ${blue("pembukaan pertama")}, lalu ke tempat pemujaan berukir.</p>`,
    cam: { target: [ST.isenheim, 2.4, 0], az: 0, el: 10, dist: 25 }, lit: 'isenheim.closed', look: {}, scene: 'isenheim',
    fig: "Sayap yang terbuka bertahap",
  },
  {
    kicker: '3.4', title: "Henri IV Menerima Potret Marie de’ Medici", sub: "Rubens, membela perkara seorang ratu", work: 86,
    body: `
      ${plate(86)}
      <p class="lede">Dari siklus lukisan tentang hidupnya yang dipesan Marie de’ Medici, ibu suri Prancis, dari Peter Paul Rubens untuk Istana Luxembourg-nya di Paris.</p>
      <p>Raja Henri IV, berbaju zirah, menatap potretnya, yang diangkat oleh Cupid dan Hymen, dewa pernikahan; Prancis berdiri di sisinya, dan di atas, Yupiter dan Juno menyaksikan. Pernikahan politik menjadi cinta pada pandangan pertama, diberkati para dewa.</p>
      <p>Marie menjanda ketika Henri dibunuh pada 1610, memerintah sebagai wali, dan berselisih dengan putranya Louis XIII. Siklus ini adalah <b>propaganda</b>: alegori dan mitos mempertahankan legitimasinya. Sapuan kuas Rubens yang bertenaga, warna kaya, dan diagonal berputar adalah Barok dalam skala penuh.</p>
      <p>Gambar: ${red('gaze')} Henri yang terpaku pada potret, dan ${blue('gods')} di atas.</p>`,
    cam: cp('rubens', 3, 4.4), lit: 'rubens.portrait', look: {}, scene: 'rubens',
    fig: "Seorang raja, sebuah potret, para dewa",
  },
  {
    kicker: '3.4', title: "Istana Versailles", sub: "istana Raja Matahari", work: 93,
    body: `
      ${plate(93)}
      <p class="lede">Louis XIV mengubah pondok berburu ayahnya menjadi salah satu istana terbesar di Eropa dan memindahkan istana ke sana pada ${M.MIRRORS.court}. Louis Le Vau lalu Jules Hardouin-Mansart adalah arsiteknya, Charles Le Brun merancang interior dan André Le Nôtre tamannya.</p>
      <p>Semuanya terletak pada satu sumbu: dari kota, melewati halaman-halaman menuju kamar tidur raja di pusat, keluar melintasi taman hingga Kanal Besar berbentuk salib dan matahari terbenam. <b>Galeri Cermin</b> (${M.MIRRORS.built}), panjang sekitar ${M.MIRRORS.m} m, menempatkan ${M.MIRRORS.arches} jendela berhadapan dengan ${M.MIRRORS.arches} lengkung berisi ${M.MIRRORS.mirrors} cermin, pada masa ketika cermin adalah kemewahan yang mahal; langit-langit karya Le Brun merayakan pemerintahan sang raja. Taman memaksakan geometri pada alam.</p>
      <p>Versailles adalah <b>absolutisme</b> yang dibuat tampak: kaum bangsawan ditahan di istana di bawah pengawasan raja, Apollo dan matahari sebagai lambangnya. Ia ditiru di seluruh Eropa.</p>
      <p>Gambar: istana pada ${red('axis')}-nya, matahari menempuhnya dari kota ke ${blue("Kanal Besar")}.</p>`,
    cam: { target: [ST.versailles - 6, 0.5, 0], az: 0, el: 52, dist: 76 }, lit: 'versailles.axis', look: {}, scene: 'versailles',
    fig: "Semuanya pada satu sumbu",
  },
  {
    kicker: '3.4', title: "Perawan Guadalupe", sub: "gambar Maria dari Meksiko", work: 95,
    body: `
      ${plate(95)}
      <p class="lede">Sebuah salinan, dengan cat minyak dan mutiara tatah (<b>enconchado</b>), Perawan Guadalupe, gambar yang dihormati di basilikanya di Tepeyac, di luar Mexico City.</p>
      <p>Menurut tradisi, pada 1531 Sang Perawan menampakkan diri kepada seorang mualaf Pribumi, Juan Diego, di bukit Tepeyac dan meminta dibangunkan gereja; ketika uskup menginginkan bukti, mawar-mawar jatuh dari jubah Juan Diego, yang memuat gambar Sang Perawan. Di sini ia berdiri dalam <b>mandorla</b> berkas sinar di atas bulan sabit yang dipegang seorang malaikat, dengan penampakan-penampakan di keempat sudut.</p>
      <p>Tepeyac telah menjadi situs suci sebelum penaklukan, dan gambar ini menyatukan kesalehan Pribumi dan Spanyol. Pada abad ketujuh belas, Guadalupe menjadi lambang identitas kelahiran Meksiko (criollo); ia menjadi pelindung Meksiko.</p>
      <p>Gambar: ${red('mandorla')} dan berkas sinarnya, serta ${blue('apparitions')} yang menyala di sudut-sudut.</p>`,
    cam: cp('guadalupe', 3, 4.2), lit: 'guadalupe.mandorla', look: {}, scene: 'guadalupe',
    fig: "Sebuah mandorla dan empat adegan",
  },
  {
    kicker: '3.4', title: "Orang Spanyol dan Orang Indian Menghasilkan Seorang Mestizo", sub: "sebuah lukisan casta", work: 97,
    body: `
      ${plate(97)}
      <p class="lede">Dari rangkaian awal <b>lukisan casta</b>, dikaitkan dengan Juan Rodríguez Juárez dari Mexico City. Setiap kanvas menampilkan satu keluarga: ayah dan ibu dengan asal-usul berbeda beserta anak mereka, dengan prasasti yang menyebut kategori sang anak.</p>
      <p>Di sini seorang ayah Spanyol berbusana Eropa dan seorang ibu Pribumi dengan huipil bersulam memandang anak mereka, seorang <b>mestizo</b>, yang digendong seorang pelayan muda. Keluarga itu diidealkan: berpakaian rapi, tenang, penuh kasih.</p>
      <p>Lukisan casta mencerminkan <b>sistema de castas</b>, gagasan kolonial untuk menjenjang manusia menurut keturunan, dan sering dibuat untuk penonton Spanyol dan Eropa yang penasaran tentang Spanyol Baru. Lukisan ini menampilkan percampuran sebagai sesuatu yang teratur dan, sering kali, keturunan Spanyol di puncak: cara pandang yang membantu membentuk gagasan modern tentang ras.</p>
      <p>Gambar: ${red("segitiga keluarga")}, dan ${blue('label')} yang menyebut percampuran itu.</p>`,
    cam: cp('casta', 3.4, 2.8), lit: 'casta.family', look: {}, scene: 'casta',
    fig: "Sebuah keluarga, dan labelnya",
  },
  {
    kicker: '3.4', title: "Tête à Tête, dari Marriage à la Mode", sub: "satire Hogarth dalam enam adegan", work: 98,
    body: `
      ${plate(98)}
      <p class="lede">Yang kedua dari ${M.HOGARTH.series} lukisan karya William Hogarth yang menceritakan pernikahan yang diatur antara putra seorang earl yang miskin dan angkuh dan putri seorang saudagar kaya: gelarnya untuk uangnya.</p>
      <p>Pagi setelah malam bermain kartu, sang suami muda terkulai di kursi, topi perempuan di sakunya diendus anjing; istrinya meregangkan badan, memandang ke arah lain. Seorang pengurus rumah pergi membawa seikat tagihan yang belum dibayar, tangannya terangkat putus asa. Kursi terbalik, pedang patah, dan kekacauan ruangan menceritakan sisanya.</p>
      <p>Hogarth meminta rangkaian itu diukir dan menjual cetakannya sejak ${M.HOGARTH.prints}, menjangkau publik kelas menengah yang luas. Ini adalah satire moral, kisah modern yang disampaikan dalam gambar untuk dibaca detail demi detail.</p>
      <p>Gambar: rangkaian adegan demi adegan, lalu yang kedua maju ke depan, ${red('gazes')} pasangan itu berpaling satu sama lain dan ${blue('steward')}.</p>`,
    cam: { target: [ST.hogarth, 2.2, 0], az: 0, el: 10, dist: 26 }, lit: 'hogarth.tete', look: {}, scene: 'hogarth',
    fig: "Enam adegan, yang kedua",
  },

  // ---------------- 3.5 Theories and interpretations ----------------
  {
    kicker: '3.5', title: "Potret Arnolfini", sub: "lukisan yang terus berubah maknanya", work: 68,
    body: `
      ${plate(68)}
      <p class="lede">Seorang pedagang Italia yang tinggal di Bruges, Giovanni Arnolfini, dan istrinya, dalam ruangan yang dilukis dengan <b>cat minyak</b> oleh Jan van Eyck; di atas cermin ia menulis “Johannes de eyck fuit hic 1434” (“Jan van Eyck ada di sini 1434”).</p>
      <p>Setiap permukaan digarap dengan teliti: bulu, kuningan, jeruk di ambang jendela (impor yang mahal), seekor anjing kecil. Sebuah cermin cembung memantulkan pasangan itu dari belakang dan dua sosok di ambang pintu, salah satunya mungkin sang pelukis. Perspektifnya dibangun dengan mata: garis-garisnya bertemu di beberapa titik, bukan satu.</p>
      <p>Tafsirannya telah berubah. Erwin Panofsky membacanya pada 1934 sebagai catatan sebuah pernikahan, dengan van Eyck sebagai saksi dan benda-bendanya sebagai simbol terselubung (lilin tunggal, anjing sebagai lambang kesetiaan). Para sarjana kemudian berpendapat bahwa lukisan ini menunjukkan pertunangan, atau pameran kekayaan dan status; ada yang mengusulkan sebuah peringatan, karena istri Arnolfini sebelumnya telah meninggal. Bukti-buktinya (dokumen tentang para tokoh, teknik lukisan) terus membuka kembali pertanyaan itu.</p>
      <p>Gambarnya: ${red('orthogonals')} yang bertemu di beberapa titik, dan ${blue('mirror')} yang menampilkan dua saksi di tempat penonton berdiri.</p>`,
    cam: { target: [ST.arnolfini, 1.8, 0.4], az: 30, el: 12, dist: 20 }, lit: 'arnolfini.perspective', look: {}, scene: 'arnolfini',
    fig: "Sebuah cermin, dua saksi",
  },
  {
    kicker: '3.5', title: "Halaman depan Codex Mendoza", sub: "Pendirian Tenochtitlan, untuk seorang raja Spanyol", work: 81,
    body: `
      ${plate(81)}
      <p class="lede">Kodeks Mendoza dibuat di Mexico City sekitar 1541–1542, di bawah raja muda Antonio de Mendoza, untuk menjelaskan kekaisaran Mexica (Aztek) kepada raja Spanyol. Pelukis pribumi membuat gambar-gambarnya; sebuah komentar berbahasa Spanyol ditambahkan.</p>
      <p>Halaman pertama menunjukkan pendirian <b>Tenochtitlan</b> pada ${M.MENDOZA.founded}: seekor elang di atas kaktus nopal yang tumbuh dari batu, tanda yang dijanjikan dewa Huitzilopochtli. Saluran air membagi kota menjadi empat bagian; ${M.MENDOZA.founders} pendiri, dipimpin Tenoch, duduk di antara alang-alang. Di bawahnya, penaklukan pertama. Sebuah bingkai berisi ${M.MENDOZA.years} lambang tahun menghitung masa pemerintahan Tenoch.</p>
      <p>Ini adalah dokumen kolonial, dibuat di bawah kekuasaan Spanyol untuk pembaca Spanyol, dalam bahasa bergambar pribumi. Kapalnya dirampas bajak laut resmi Prancis, dan akhirnya sampai di Inggris, di Perpustakaan Bodleian, Oxford. Para sarjana membacanya baik sebagai catatan sejarah Mexica maupun sebagai karya yang dibentuk oleh penaklukan yang memesannya. Elang di atas kaktus kini ada pada bendera Meksiko.</p>
      <p>Gambarnya: elang di atas kaktus, ${blue('canals')}, dan ${red("lambang tahun")} yang dihitung mengitari bingkai.</p>`,
    cam: cp('mendoza', 3, 4.2), lit: 'mendoza.years', look: {}, scene: 'mendoza',
    fig: "Seekor elang, sebuah kaktus, tahun-tahun",
  },
];

// a whole work's plate: its caption and its date and medium
const W = n => work(n);
const wp = n => ({ text: `${W(n).title}. ${[W(n).artist, W(n).place, W(n).culture].filter(Boolean).join('. ')}. ${W(n).date}. ${W(n).medium}.`, facts: () => [['date', W(n).date], ['medium', W(n).medium]] });
const sceneWork = Object.fromEntries(PAGES.filter(p => p.work).map(p => [p.scene, p.work]));
// a part's plate: one sentence, and the work's date as its fact
const P = (key, text, facts) => [key, { text, facts: facts || (() => [['date', W(sceneWork[key.split('.')[0]]).date]]) }];

export const PLATES = {
  ...Object.fromEntries(Object.keys(M.SITE).map(n => [`w${n}`, wp(+n)])),
  ...Object.fromEntries([
    P('catacomb.galleries', "Galeri-galeri yang digali pada tufa vulkanik lunak, di luar tembok Roma; jenazah diletakkan di loculi, relung berbentuk rak yang disegel dengan genteng atau marmer."),
    P('catacomb.cubiculum', "Sebuah cubiculum: ruang pemakaman keluarga kecil, dindingnya dilukis dengan fresko (orant, Gembala yang Baik)."),
    P('chartres.nave', `Nave: arkade, triforium, dan clerestory di bawah kubah rusuk runcing setinggi sekitar ${M.CHARTRES.vault} m.`, () => [['vault', `sekitar ${M.CHARTRES.vault} m`], ['rebuilt', `${M.CHARTRES.fire}–${M.CHARTRES.done}`]]),
    P('chartres.aisles', "Lorong samping: ruang berkubah yang lebih rendah, dinding luarnya dibuka menjadi kaca patri."),
    P('chartres.buttress', "Penopang melayang: setengah lengkung di luar dinding yang menyalurkan dorongan ke luar dari kubah menuju pilar-pilar berat, sehingga dinding dapat tipis dan penuh kaca."),
    P('arena.chapel', `Kapel Arena: kotak bata polos yang dibangun untuk Enrico Scrovegni, ditahbiskan ${M.ARENA.consecrated}.`),
    P('arena.vault', "Kubah tong, dicat biru tua dan ditaburi bintang emas: surga di atas kisahnya."),
    P('arena.tiers', `${M.ARENA.tiers} tingkat fresko: Yoakim dan Anna, Perawan Maria, kehidupan dan Sengsara Kristus; Kebajikan dan Kejahatan dalam grisaille di bawahnya.`),
    P('arena.lamentation', "Ratapan: para pelayat mengelilingi Kristus yang wafat, punggung berbatu miring ke arah kepalanya, malaikat berduka di langit."),
    P('haggadah.haggadah', `Miniatur satu halaman penuh dalam ${M.HAGGADAH.cells} adegan di atas daun emas yang digosok dan dicetak.`, () => [['miniatures', `${M.HAGGADAH.pages} halaman penuh`], ['date', W(64).date]]),
    P('haggadah.order', "Urutan membaca: kanan ke kiri, baris atas lalu baris bawah, seperti bahasa Ibrani dibaca."),
    P('alhambra.court', `Halaman Singa: ${M.LIONS.columns} tiang marmer ramping yang menopang arkade stuko berukir.`, () => [['columns', `${M.LIONS.columns}`]]),
    P('alhambra.fountain', `Air mancurnya: sebuah kolam di atas ${M.LIONS.lions} singa marmer di tengah halaman.`, () => [['lions', `${M.LIONS.lions}`]]),
    P('alhambra.channels', `${M.LIONS.channels} saluran mengalirkan air dari air mancur ke aula-aula: empat sungai Firdaus.`),
    P('merode.center', "Panel tengah: Pemberitaan di sebuah ruangan kelas menengah Flemish, bunga bakung di atas meja, lilin yang baru dipadamkan."),
    P('merode.rays', "Sinar cahaya dari jendela, dan di atasnya seorang bayi Kristus mungil yang membawa salib."),
    P('merode.wings', "Sayap-sayapnya: para donatur berlutut di pintu (kiri), Yusuf membuat perangkap tikus di bengkelnya (kanan)."),
    ['lippi.lippi', wp(71)],
    P('lippi.window', "Jendela: bingkai di dalam bingkai, terbuka ke lanskap yang jauh."),
    P('lippi.gaze', "Seorang malaikat menyeringai keluar dari lukisan ke arah penonton, menarik kita masuk."),
    ['venus.panel', wp(72)],
    P('venus.venus', "Venus Pudica: pose sederhana dari tipe patung kuno, tubuh dipanjangkan, pinggul dan bahu dimiringkan."),
    P('venus.winds', "Zephyr dan angin perempuan meniup Venus ke pantai, mawar berjatuhan di sekitar mereka."),
    P('sistine.chapel', "Kapel paus, dibangun untuk Sixtus IV; dinding sampingnya dilukis oleh para master terdahulu."),
    P('sistine.judgment', `Penghakiman Terakhir pada dinding altar, ${M.SISTINE.judgment[0]}–${M.SISTINE.judgment[1]}, untuk Paulus III.`, () => [['painted', `${M.SISTINE.judgment[0]}–${M.SISTINE.judgment[1]}`]]),
    P('sistine.ceiling', `${M.SISTINE.scenes} adegan dari Kitab Kejadian di sepanjang tengah langit-langit, dilukis ${M.SISTINE.ceiling[0]}–${M.SISTINE.ceiling[1]}, dari pintu menuju altar.`, s => { const u = M.U(s, 'sistine'), k = Math.min(8, Math.floor(9 * Math.max(0, (u - 0.05) / 0.72))); return [['painting', M.GENESIS9[8 - k]]]; }),
    P('sistine.seers', `${M.SISTINE.prophets} nabi dan ${M.SISTINE.sibyls} sibil di sepanjang tepi, di antaranya Sibil Delfi.`),
    ['pontormo.pontormo', wp(78)],
    P('pontormo.christ', "Kristus yang wafat, ditopang miring oleh dua pemuda: tanpa salib, tanpa makam."),
    P('pontormo.void', "Pusat yang kosong: para sosok mengelilingi ruang tempat mata mengharapkan sebuah objek."),
    P('cranach.print', "Cetakannya: Hukum di satu sisi pohon, Kasih Karunia di sisi lain, ayat-ayat Alkitab berbahasa Jerman di bawahnya dalam cetak letterpress."),
    P('cranach.block', "Balok kayu: garis-garis yang dibiarkan menonjol sebagai relief, sisanya dipotong; diberi tinta dan ditekan, ia mencetak banyak salinan."),
    P('gesu.nave', "Satu nave lebar tanpa lorong samping: semua orang melihat altar dan mendengar pengkhotbah."),
    P('gesu.walls', `Denah salib Latin oleh Vignola, ${M.GESU.plan}: nave, transept pendek, apsis.`),
    P('gesu.chapels', `Kapel samping sebagai pengganti lorong, ${M.GESU.chapels} di tiap sisi.`),
    P('gesu.dome', "Kubah di atas persilangan, menerangi altar."),
    P('gesu.facade', "Fasad Della Porta: dua tingkat yang dihubungkan oleh gulungan, model bagi gereja-gereja Kontra-Reformasi."),
    P('gesu.ceiling', `Kemenangan Nama Yesus karya Gaulli, ${M.GESU.ceiling}: sosok lukisan dan stuko meluap melewati bingkai.`),
    ['bruegel.bruegel', wp(83)],
    P('bruegel.hunters', "Para pemburu dan anjing-anjing mereka, berjalan susah payah pulang dengan seekor rubah, menuruni diagonal ke lembah."),
    P('bruegel.skaters', "Para peluncur di kolam beku: kehidupan musim dingin desa di bawah."),
    P('sancarlo.plan', "Denahnya: dua segitiga sama sisi yang berbagi alas membentuk oval."),
    P('sancarlo.dome', "Kubah oval, koffer-koffernya berbentuk salib, segi delapan, dan segi enam yang mengecil menuju lentera."),
    P('sancarlo.facade', "Fasad: cekung, cembung, cekung, dinding itu sendiri bergerak."),
    P('teresa.teresa', "Santa Teresa terkulai di atas awan, malaikat yang tersenyum memegang anak panah emas: marmer putih."),
    P('teresa.light', "Cahaya dari jendela tersembunyi di atas, digemakan oleh sinar perunggu berlapis emas."),
    P('teresa.cornaro', "Keluarga Cornaro di balkon teater pada dinding samping, menyaksikan."),
    ['meninas.meninas', wp(91)],
    P('meninas.vp', "Garis-garis tegak lurus ruangan bertemu di ambang pintu yang terang."),
    P('meninas.mirror', "Cermin memantulkan Raja Philip IV dan Ratu Mariana, yang pasti berdiri di tempat penonton berdiri."),
    ['vermeer.vermeer', wp(92)],
    P('vermeer.judgment', "Penghakiman Terakhir pada dinding di belakangnya: Kristus menimbang jiwa-jiwa."),
    P('vermeer.balance', "Neraca: kosong, dipegang seimbang, pada garis vertikal tengah di bawah Kristus sang hakim."),
    P('ruysch.fruit', "Buah dan biji-bijian di lantai hutan: matang, hampir membusuk."),
    P('ruysch.insects', "Serangga dan seekor kupu-kupu dilukis dengan ketelitian seorang naturalis; waktu yang berlalu."),
    P('sabina.colonnade', `${M.SABINA.columns} tiang Korintus beralur yang dipakai ulang dari bangunan lama (spolia).`, () => [['columns', `${M.SABINA.columns}`]]),
    P('sabina.nave', "Dinding nave dan jendela clerestory, menerangi nave dari atas."),
    P('sabina.aisles', "Lorong samping, lebih rendah dari nave, bata polos di luar."),
    P('sabina.apse', "Apsis di ujung sumbu, tempat altar berdiri."),
    P('sabina.roof', "Atap rangka kayu di atas nave."),
    P('genesis.page', "Halaman vellum ungu: teks Yunani dengan perak di atas, lukisan di bawah."),
    P('genesis.nymph', "Seorang nimfa berbaring melambangkan mata air: konvensi klasik dalam sebuah kitab Kristen."),
    P('genesis.rebecca', "Narasi berkesinambungan: Ribka muncul lebih dari sekali dalam satu gambar saat ia bergerak menyusuri jalannya."),
    P('hagia.arches', "Empat pilar dan empat lengkung besar: sebuah bujur sangkar, dasar yang harus ditutup kubah."),
    P('hagia.pendentives', "Pendentif: empat segitiga melengkung dari satu bola yang mengubah bujur sangkar menjadi lingkaran tempat kubah bertumpu."),
    P('hagia.dome', `Kubah, selebar sekitar ${M.HAGIA.d} m, di atas cincin berisi ${M.HAGIA.windows} jendela; dibangun kembali setelah runtuh pada ${M.HAGIA.fell}.`, () => [['diameter', `sekitar ${M.HAGIA.d} m`], ['windows', `${M.HAGIA.windows}`]]),
    P('hagia.halfdomes', "Setengah kubah di timur dan barat, memanjangkan bujur sangkar berkubah menjadi nave panjang."),
    P('hagia.minarets', `Menara ditambahkan setelah penaklukan Utsmaniyah pada ${M.HAGIA.mosque}, ketika gereja menjadi masjid.`),
    P('cordoba.arches', "Dua tingkat lengkung, tapal kuda di bawah dan bundar di atas, voussoir berselang-seling bata merah dan batu putih."),
    P('cordoba.columns', `Kisi-kisi tiang, banyak yang dipakai ulang dari bangunan Romawi dan Visigoth; kini ${M.CORDOBA.columns} berdiri.`, () => [['columns', `${M.CORDOBA.columns}`], ['begun', `${M.CORDOBA.begun}`]]),
    P('cordoba.court', "Halaman Jeruk: halaman berdinding yang ditanami pepohonan, untuk bersuci sebelum salat."),
    P('cordoba.mihrab', "Mihrab: relung di dinding kiblat, ditambahkan pada masa al-Hakam II dengan mosaik Bizantium."),
    P('david.david', `David karya Donatello dalam kontrapposto: pinggul dan bahu dimiringkan berlawanan. Perunggu, ${M.DAVID.cm} cm.`, () => [['height', `${M.DAVID.cm} cm`], ['date', W(69).date]]),
    P('david.goliath', "Kepala Goliat yang terpenggal di bawah kaki David, sayap helmnya menyentuh kaki David."),
    P('rucellai.facade', "Fasad: batu halus dengan sambungan yang digores, jendela berlengkung berpasangan, kornis berat."),
    P('rucellai.orders', "Pilaster ditumpuk menurut tatanan, Tuscan di bawah, kapital rancangan Alberti sendiri di tengah, Korintus di puncak, seperti pada Koloseum."),
    P('rucellai.colosseum', "Arkade bertumpuk Koloseum, model kuno bagi fasad Alberti."),
    P('durer.figures', "Adam dan Hawa dalam kontrapposto, tubuh mereka dibangun dengan proporsi ideal."),
    P('durer.grid', "Garis proporsi: tubuh disusun menurut rasio yang dipelajari Dürer dari sumber kuno dan Italia."),
    P('durer.humours', "Kucing, kelinci, rusa besar, dan lembu: keempat humor, seimbang hingga Kejatuhan."),
    P('selim.piers', `${M.SELIM.piers} pilar dalam segi delapan menopang kubah; ruang di bawahnya terbuka ke segala arah.`),
    P('selim.dome', `Kubah, selebar ${M.SELIM.d} m: jawaban Sinan terhadap Hagia Sophia.`, () => [['diameter', `${M.SELIM.d} m`]]),
    P('selim.platform', "Panggung muazin di bawah pusat kubah."),
    P('selim.court', "Halaman dalam: serambi berkubah-kubah kecil di sekeliling air mancur untuk wudu."),
    P('selim.minarets', `${M.SELIM.minarets} menara ramping, setinggi sekitar ${M.SELIM.mh} m, masing-masing dengan tiga balkon.`, () => [['height', `sekitar ${M.SELIM.mh} m`]]),
    P('angel.source', "Buku panduan latihan militer Eropa yang dicetak menyediakan pose-posenya."),
    P('angel.angel', "Asiel Timor Dei, “takut akan Allah”: seorang malaikat berpakaian bangsawan Spanyol."),
    P('angel.arquebus', "Arquebus, senapan sumbu: prajurit surga dipersenjatai seperti prajurit raja."),
    P('vitale.ambulatory', "Ambulatorium dan galeri yang membungkus inti segi delapan."),
    P('vitale.core', "Intinya: delapan pilar menopang kubah di atas tambur, diterangi dari atas."),
    P('vitale.mosaics', "Justinianus dengan roti dan Teodora dengan anggur: mosaik yang berhadapan melintasi apsis."),
    P('vitale.narthex', "Narteks, serambi masuk, dipasang miring terhadap sumbu gereja."),
    P('fibulae.fibulae', "Sepasang fibula berkait: perak berlapis emas dan filigri, dikenakan untuk mengancingkan pakaian."),
    P('fibulae.garnets', "Garnet yang dipasang dalam sekat: cloisonné."),
    P('lindisfarne.interlace', "Jalinan: pita, burung, dan anjing yang dianyam saling menyilang di atas dan di bawah."),
    P('lindisfarne.cross', "Salib yang diletakkan di atas permadani jalinan.", () => [['leaves', `${M.LINDIS.leaves}`], ['date', W(55).date]]),
    ['pyxis.pyxis', wp(57)],
    P('pyxis.inscription', "Tulisan Arab mengelilingi tutupnya, memberkati al-Mughira."),
    P('pyxis.medallions', "Empat medali berlobus delapan berisi adegan istana, singa, dan pemburu dengan elang."),
    P('bayeux.strip', `Wol yang disulam pada linen, panjang sekitar ${M.BAYEUX.m} m dan tinggi ${M.BAYEUX.cm} cm.`, () => [['length', `${M.BAYEUX.m} m`], ['height', `${M.BAYEUX.cm} cm`]]),
    P('bayeux.borders', "Bingkai tepi: hewan dan dongeng, dan dalam pertempuran, orang-orang yang tewas."),
    P('bayeux.scenes', "Adegan-adegan penaklukan, di antaranya Santapan Pertama dan Serangan Kavaleri."),
    P('pazzi.hall', "Aula: pusat berbentuk bujur sangkar di bawah kubah, lengan berkubah tong di kedua sisi."),
    P('pazzi.pilasters', "Pietra serena abu-abu yang menandai geometri di atas plester putih."),
    P('pazzi.roundels', "Medali terakota berglasir karya Luca della Robbia."),
    P('pazzi.dome', "Kubah berrusuk di atas pendentif di atas bujur sangkar."),
    ['athens.athens', wp(76)],
    P('athens.vp', "Perspektif satu titik: setiap garis tegak lurus bertemu di antara Plato dan Aristoteles."),
    P('athens.gestures', "Plato menunjuk ke atas pada yang ideal; Aristoteles menahan tangannya mendatar di atas dunia."),
    ['urbino.urbino', wp(80)],
    P('urbino.room', "Dua pelayan di dekat cassone, peti pernikahan, di ruangan sebelah."),
    P('urbino.pose', "Diagonal panjang tubuh yang berbaring; tatapannya lurus ke arah penonton."),
    ['matthew.matthew', wp(85)],
    P('matthew.christ', "Kristus, setengah tersembunyi di belakang Petrus, menunjuk; tangannya mengingatkan pada tangan Adam di langit-langit Sistina."),
    P('matthew.light', "Seberkas cahaya dari kanan atas, arah jendela kapel: tenebrisme."),
    P('rembrandt.plate', "Pelat tembaga yang dilapisi lapisan tahan asam."),
    P('rembrandt.lines', "Garis-garis digambar dengan jarum menembus lapisan itu, bebas seperti dengan pena."),
    P('rembrandt.acid', "Rendaman asam hanya menggigit tembaga di tempat jarum membukanya."),
    P('rembrandt.print', "Cetakannya: diberi tinta, dilap, ditekan pada kertas lembap, gambar terbalik."),
    P('biombo.screen', "Sebuah biombo: Pengepungan Beograd di sisi depan, perburuan di sisi belakang, ditatah kerang mutiara."),
    ['theotokos.icon', wp(54)],
    P('theotokos.gazes', "Para malaikat menengadah ke tangan Allah."),
    P('theotokos.mary', "Maria memandang ke samping, bukan ke anak itu maupun ke arah kita."),
    P('conques.church', "Denah ziarah: lorong samping, transept, dan ambulatorium mengelilingi apsis."),
    P('conques.chapels', "Kapel-kapel radial dari ambulatorium, masing-masing dengan sebuah altar."),
    P('conques.reliquary', "Relikuarium Sainte Foy: emas dan perak di atas inti kayu, bertatahkan permata."),
    P('conques.path', "Jalur peziarah: naik melalui satu lorong, mengitari ambulatorium, turun melalui lorong yang lain."),
    P('bible.dedication', "Halaman persembahan: Blanche dari Kastilia dan Louis IX yang masih muda bertakhta di atas, seorang rohaniwan dan seorang penyalin bekerja pada buku di bawah."),
    P('bible.page', "Halaman sebuah Bible moralisée: medali-medali di atas emas dengan teks pendek di sampingnya."),
    P('bible.bible', "Medali atas pada setiap pasangan: adegan dari Alkitab."),
    P('bible.moral', "Medali bawah: pelajaran moral atau teologis dari adegan itu."),
    P('rottgen.mary', "Maria, duduk, wajahnya terpilin oleh duka."),
    P('rottgen.christ', `Kristus yang wafat, menyusut dan kaku, luka-lukanya bengkak oleh darah. Kayu yang dicat, sekitar ${M.ROTTGEN.cm} cm.`, () => [['height', `sekitar ${M.ROTTGEN.cm} cm`]]),
    ['supper.supper', wp(73)],
    P('supper.groups', `Para rasul dalam ${M.SUPPER.groups} kelompok beranggota ${M.SUPPER.per}, tersentak mendengar kabar pengkhianatan.`),
    P('supper.vp', "Setiap garis tegak lurus bertemu di kepala Kristus: titik hilang.", () => [['size', `sekitar ${M.SUPPER.h} × ${M.SUPPER.w} cm`]]),
    P('isenheim.shrine', "Kuil berukir: Santo Antonius di antara Santo Agustinus dan Santo Hieronimus."),
    P('isenheim.first', "Pembukaan pertama: Pemberitaan, konser para malaikat dan Kelahiran, Kebangkitan."),
    P('isenheim.closed', "Tertutup: Penyaliban, tubuh Kristus tertutup luka seperti para pasien."),
    ['rubens.rubens', wp(86)],
    P('rubens.gods', "Jupiter dan Juno di atas, memberkati pernikahan itu."),
    P('rubens.portrait', "Potret Marie de’ Medici, diangkat oleh Cupid dan Hymen."),
    P('versailles.palace', `Istana, Aula Cermin (${M.MIRRORS.built}) sepanjang sekitar ${M.MIRRORS.m} m.`, () => [['arches', `${M.MIRRORS.arches}`], ['mirrors', `${M.MIRRORS.mirrors}`]]),
    P('versailles.canal', "Kanal Besar, salib air di ujung sumbu."),
    P('versailles.axis', "Satu sumbu dari kota melalui kamar tidur raja menuju taman dan matahari terbenam."),
    ['guadalupe.guadalupe', wp(95)],
    P('guadalupe.mandorla', "Sebuah mandorla sinar mengelilingi Perawan."),
    P('guadalupe.scenes', "Penampakan kepada Juan Diego di sudut-sudutnya."),
    ['casta.casta', wp(97)],
    P('casta.label', "Prasasti yang menyebut orang tua dan kategori anak itu."),
    P('casta.family', "Ayah, ibu, dan anak: keluarga yang diidealkan."),
    P('hogarth.series', `Serangkaian ${M.HOGARTH.series} lukisan, diukir dan dijual sebagai cetakan sejak ${M.HOGARTH.prints}.`),
    P('hogarth.tete', "Pagi berikutnya: suami dan istri masing-masing memandang ke arah lain."),
    P('hogarth.steward', "Pengurus rumah tangga pergi membawa tagihan yang belum dibayar, tangan terangkat putus asa."),
    ['arnolfini.arnolfini', wp(68)],
    P('arnolfini.perspective', "Perspektif dengan mata: garis-garisnya bertemu di beberapa titik."),
    P('arnolfini.mirror', "Cermin cembung yang memantulkan dua sosok di ambang pintu, di tempat penonton berdiri."),
    P('mendoza.page', `Pendirian Tenochtitlan, ${M.MENDOZA.founded}: seekor elang di atas kaktus.`),
    P('mendoza.canals', "Saluran air yang membagi kota menjadi empat bagian."),
    P('mendoza.years', `Bingkai berisi ${M.MENDOZA.years} lambang tahun.`, s => [['counted', `${M.mendozaYears(M.U(s, 'mendoza'))} of ${M.MENDOZA.years}`]]),
  ]),
};
