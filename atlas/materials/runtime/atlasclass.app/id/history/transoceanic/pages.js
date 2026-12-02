// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number the figure also uses comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const n = x => x.toLocaleString('en-US');
const ev = y => M.EVENTS.find(e => e.y === y).y;
const post = name => M.POSTS.find(p => p.name === name);
const co = k => M.COMPANIES.find(c => c.key === k);
const red = s => `<span style="color:var(--red)">${s}</span>`, blue = s => `<span style="color:var(--blue)">${s}</span>`;
const Q = M.EMBARKED, RATIO = Math.round(Q[Q.length - 1][2] / Q[0][2]);
const GLOBE = { target: [ST.globe, 0, 0.6], az: 0, el: 64, dist: 92 };

export const PAGES = [
  {
    kicker: "Unit 4", title: "Keterhubungan lintas samudra", sub: `sekitar ${M.PERIOD.from}–${M.PERIOD.to}`,
    body: `
      <p class="lede">Pada ${M.PERIOD.from} belum ada kapal yang berlayar dari Eropa ke India atau melintasi Atlantik dan kembali. Pada ${M.PERIOD.to} samudra telah menjadi jalan raya dunia: perak Amerika membayar sutra Tiongkok, rempah Asia dijual di Amsterdam, jutaan orang Afrika telah dibawa dalam belenggu ke benua Amerika, dan jagung serta kentang dari Amerika memberi makan orang dari Irlandia sampai Tiongkok.</p>
      <p>Unit ini punya empat gagasan besar. <b>Teknologi dan pengetahuan</b>, yang banyak dipinjam dari Asia dan dunia Islam, memungkinkan bangsa Eropa berlayar di samudra lepas. <b>Penjelajahan dan Pertukaran Kolumbus</b> menghubungkan kedua belahan bumi dan memindahkan tumbuhan, hewan, penyakit, dan manusia di antaranya. <b>Kekaisaran maritim</b>, yang dibangun oleh negara dan oleh perusahaan saham gabungan, tumbuh kaya berkat perdagangan dan kerja paksa, terutama perdagangan budak Atlantik. Dan <b>negara serta masyarakat menanggapi</b>: sebagian penguasa Asia dan Afrika menetapkan syarat perdagangan atau mengambil untung darinya, rakyat melawan kekuasaan negara, dan hierarki sosial dibentuk ulang.</p>
      <p>Jangkauan Eropa sebagian besar lewat laut. Di daratan, periode ini milik <b>kekaisaran daratan</b> besar dalam Unit 3: Utsmaniyah, Safawiyah, Mughal, Tiongkok masa Ming dan Qing, serta Rusia, yang meluas melintasi Siberia hingga Pasifik secepat kekaisaran maritim mana pun. Di Asia, bangsa Eropa menguasai benteng dan pos dagang pesisir dengan izin, atau meski ditentang, negara-negara yang jauh lebih kuat.</p>
      <p>Gambar ini adalah dunia seiring berjalannya periode, tahun demi tahun: ${red('red')} kekaisaran Iberia (Portugal dan Spanyol), ${blue('blue')} bangsa Eropa utara dan perusahaan-perusahaan mereka (Belanda, Inggris, dan Prancis), abu-abu kekaisaran daratan. Penanda bermunculan di pusat-pusat baru perdagangan dunia. Wilayah dan tahunnya hanya perkiraan: skema penguasaan dan klaim, bukan survei.</p>
      <table class="data">
        <tr><th>topik</th><th></th></tr>
        <tr><td>4.1</td><td>Inovasi teknologi dari 1450 hingga 1750</td></tr>
        <tr><td>4.2</td><td>Penjelajahan: sebab dan peristiwa dari 1450 hingga 1750</td></tr>
        <tr><td>4.3</td><td>Pertukaran Kolumbus</td></tr>
        <tr><td>4.4</td><td>Berdirinya kekaisaran maritim</td></tr>
        <tr><td>4.5</td><td>Kekaisaran maritim dipertahankan dan dikembangkan</td></tr>
        <tr><td>4.6</td><td>Tantangan dalam dan luar terhadap kekuasaan negara dari 1450 hingga 1750</td></tr>
        <tr><td>4.7</td><td>Perubahan hierarki sosial dari 1450 hingga 1750</td></tr>
        <tr><td>4.8</td><td>Kesinambungan dan perubahan dari 1450 hingga 1750</td></tr>
      </table>
      <p>Unit 4 sekitar ${M.EXAM} dari ujian AP.</p>`,
    cam: GLOBE, lit: 'iberia', look: { voy: 0, ex: 0, trade: 0 }, scene: 'cover',
    fig: `Dunia, ${M.PERIOD.from}–${M.PERIOD.to}`,
  },
  {
    kicker: '4.1', title: "Inovasi teknologi dari 1450 hingga 1750", sub: "pengetahuan pinjaman, kapal baru",
    body: `
      <p class="lede">Pengetahuan, sains, dan teknologi dari dunia klasik, dunia Islam, dan Asia menyebar ke Eropa dan memungkinkan pelayaran jauhnya. Bangsa Eropa tidak menciptakan sebagian besar alat yang mereka pakai berlayar; mereka menggabungkan dan menyempurnakannya.</p>
      <table class="data">
        <tr><th>alat</th><th>asalnya</th></tr>
        ${M.ORIGINS.map(o => `<tr><td>${o.name}</td><td>${o.from}</td></tr>`).join('')}
      </table>
      <p><b>Menemukan arah.</b> <b>Kompas magnetik</b> memberi arah saat mendung atau malam hari. <b>Astrolab</b> (dan kuadran yang lebih sederhana) mengukur tinggi matahari atau Bintang Utara, dan dari situ <b>garis lintang</b>. Pada ekuinoks, matahari tengah hari berada tepat di atas khatulistiwa, sehingga tingginya di atas cakrawala adalah 90° dikurangi lintang: di Lisboa (${M.latText(M.TECH.lat0)}) tingginya ${M.sunAlt(M.TECH.lat0).toFixed(1)}°, di Tanjung Harapan (${M.latText(M.TECH.lat1)}) ${M.sunAlt(M.TECH.lat1).toFixed(1)}°; pada hari-hari lain para navigator mengoreksinya dengan tabel cetak posisi matahari. <b>Garis bujur</b> tetap hanya tebakan sampai kronometer laut pada 1760-an. <b>Peta</b> yang lebih baik membantu: peta portolan untuk pantai dan pelabuhan, <i>Geographia</i> karya Ptolemaios yang ditemukan kembali, dan peta cetak setelah mesin cetak menyebar sejak 1450-an.</p>
      <p><b>Angin dan arus.</b> Para pelaut mempelajari sistem angin samudra. Bangsa Portugis menemukan bahwa kapal yang pulang dari Afrika Barat sebaiknya berbelok jauh ke Atlantik untuk menangkap angin barat menuju rumah (<i>volta do mar</i>), dan da Gama memakai gagasan yang sama untuk mencapai Tanjung. Di Samudra Hindia, pelaut Arab, India, dan Tiongkok sudah lama mengatur pelayaran menurut muson; bangsa Eropa menyewa para pandu mereka. Pada 1565 Andrés de Urdaneta menemukan jalur pulang Pasifik, ke utara menuju angin barat, yang memungkinkan galiung Manila.</p>
      <table class="data">
        <tr><th>kapal</th><th>asal</th><th>fungsinya</th></tr>
        ${M.SHIPS.map(s => `<tr><td>${s.name}</td><td>${s.when}</td><td>${s.text}</td></tr>`).join('')}
      </table>
      <p><b>Kapal dan meriam.</b> <b>Karavel</b> membawa bangsa Portugis menyusuri pantai Afrika; <b>karak</b> yang lebih besar mengangkut kargo dan meriam ke India; <b>fluyt</b> Belanda, murah dibuat dan murah awaknya, mengangkut perdagangan curah abad ke-1600-an. Kapal bersenjata <b>meriam</b> memberi bangsa Eropa keunggulan di laut, seperti pada Pertempuran Diu (1509), ketika armada Portugis mengalahkan kapal-kapal Mamluk dan Gujarat yang berusaha mengusirnya dari Samudra Hindia. Di darat, kekaisaran mesiu Asia tetap jauh lebih kuat.</p>
      <p>Gambar ini: tiga kapal; astrolab yang melacak matahari tengah hari saat sebuah karavel berlayar dari Lisboa ke Tanjung dan kembali (lintangnya, ${red('red')}, pada kertas grafik); jarum kompas yang tetap menunjuk utara.</p>`,
    cam: { target: [ST.tech, 0.6, 0], az: 0, el: 38, dist: 40 }, lit: 'astrolabe', look: { voy: 0, ex: 0, trade: 0 }, scene: 'tech',
    fig: "Kapal dan instrumen",
  },
  {
    kicker: '4.2', title: "Penjelajahan: sebab dan peristiwa dari 1450 hingga 1750", sub: "pelayaran yang disponsori negara",
    body: `
      <p class="lede">Pelayaran baru yang disponsori negara berangkat dari Eropa karena tiga alasan: <b>ekonomi</b> (emas, rempah, dan jalur laut yang menghindari perantara Venesia dan Muslim yang menguasai perdagangan rempah), <b>politik</b> (persaingan antarraja), dan <b>agama</b> (dorongan menyebarkan agama Kristen, yang dipertajam oleh perang panjang melawan kaum Muslim di Iberia).</p>
      <p><b>Portugal</b> datang lebih dulu. Pangeran Henrique “sang Navigator” mensponsori pelayaran menyusuri pantai Afrika; kapten-kapten Portugis menetap di Madeira dan Azores, berdagang emas dan budak, dan membangun Elmina (${post("Elmina").y}). <b>Bartolomeu Dias</b> mengitari Tanjung Harapan (${M.VOY[0].y}), dan <b>Vasco da Gama</b> tiba di Kalikut, India (${ev(1498)}). Teknologi dan keterampilan maritim Portugal membangun <b>kekaisaran pos dagang</b> berupa pelabuhan berbenteng dari Afrika Barat sampai Teluk Persia, India, dan Makau.</p>
      <p><b>Spanyol</b> menyusul. Ferdinand dan Isabella mendukung <b>Christopher Columbus</b>, yang berlayar ke barat menuju Asia dan tiba di Karibia (${ev(1492)}). Perjanjian Tordesillas (1494) membagi dunia di luar Eropa antara Kastilia dan Portugal. Spanyol kemudian mensponsori pelayaran pertama keliling dunia: <b>Ferdinand Magellan</b> memimpin sekitar ${M.MAGELLAN.crew0} orang dengan ${M.MAGELLAN.ships0} kapal dari Spanyol pada 1519, melewati selat di ujung Amerika Selatan dan menyeberangi Pasifik; ia tewas di Filipina (${M.MAGELLAN.mactan}), dan <b>Juan Sebastián Elcano</b> membawa pulang satu kapal dan ${M.MAGELLAN.crew1} orang pada 1522. Pelayaran Spanyol melintasi dua samudra membangkitkan minat Eropa pada perdagangan lintas samudra.</p>
      <p><b>Atlantik utara.</b> Para nelayan dari Inggris, Prancis, dan Portugal menyeberang ke gosong ikan kod di lepas pantai Newfoundland; <b>John Cabot</b> (1497, untuk Inggris), Jacques Cartier (1534, untuk Prancis), dan <b>Henry Hudson</b> (1609, untuk Perusahaan Hindia Timur Belanda) mencari jalur utara ke Asia, dan klaim mereka berujung pada permukiman Prancis, Inggris, dan Belanda pada abad ke-1600-an.</p>
      <p><b>Di tempat lain.</b> Armada besar Ming di bawah Zheng He telah berlayar di Samudra Hindia pada 1405–1433, tetapi dinasti Ming menghentikannya; tidak ada negara Asia yang menandingi dorongan Eropa melintasi samudra. Di Oseania dan Polinesia, jaringan pertukaran dan komunikasi jarak jauh para penduduk pulau berlanjut nyaris tanpa gangguan pada periode ini, karena bangsa Eropa jarang datang dan hanya sedikit menginginkan sesuatu di sana.</p>
      <table class="data">
        <tr><th>pelayaran</th><th>untuk</th><th>hasil</th></tr>
        ${M.VOY.map(v => `<tr><td>${v.who}, ${v.years}</td><td>${v.pow}</td><td>${v.what}</td></tr>`).join('')}
      </table>
      <p>Gambar ini: ${red('red')} pelayaran Portugal, ${blue('blue')} pelayaran Spanyol, abu-abu pencarian di utara.</p>`,
    cam: GLOBE, lit: 'magellan', look: { voy: 1, ex: 0, trade: 0 }, scene: 'voy',
    fig: "Pelayaran penjelajahan",
  },
  {
    kicker: '4.3', title: "Pertukaran Kolumbus", sub: "tumbuhan, hewan, penyakit, dan manusia, dua arah",
    body: `
      <p class="lede">Kontak antara Belahan Timur dan Belahan Barat setelah 1492 memicu <b>Pertukaran Kolumbus</b>: perpindahan tumbuhan, hewan, penyakit, dan manusia di antara keduanya. Pertukaran ini mengubah apa yang dimakan dunia, di mana orang tinggal, dan berapa banyak yang bisa hidup.</p>
      <table class="data">
        <tr><th></th><th>yang berpindah</th><th>di mana dan kapan (perkiraan)</th></tr>
        ${M.EXCH.map(e => `<tr><td>${e.to === 'ow' ? "keluar dari benua Amerika" : "masuk ke benua Amerika"}</td><td>${e.name}</td><td>${e.when}</td></tr>`).join('')}
      </table>
      <p><b>Penyakit.</b> Cacar, campak, dan influenza, serta malaria dan demam kuning yang dibawa dari Afrika, membunuh penduduk asli Amerika yang tidak punya kekebalan. Cacar tiba di Meksiko pada 1520, mendahului dan menyertai bangsa Spanyol. Di seluruh belahan bumi itu, penduduk asli menyusut mungkin 90 persen dalam sekitar satu abad (perkiraan sangat beragam). Kerugian itu mengosongkan tanah bagi para kolonis dan mendorong pencarian pekerja lain.</p>
      <p><b>Hewan.</b> Babi, kuda, dan sapi datang ke benua Amerika. Babi dan sapi berkeliaran liar di ladang penduduk asli; kuda, yang menyebar ke utara setelah Pemberontakan Pueblo 1680, membentuk ulang kehidupan di Dataran Luas bagi bangsa seperti Komanche dan Lakota.</p>
      <p><b>Tanaman pangan.</b> <b>Jagung</b>, <b>kentang</b>, dan <b>singkong</b> (manioc) dari Amerika memberi petani Afro-Eurasia makanan pokok baru yang tumbuh di tempat gandum dan padi kurang berhasil: kentang di Eropa utara, singkong dan jagung di Afrika Barat dan Tengah, jagung dan <b>ubi jalar</b> di lereng-lereng kering Tiongkok. Pola makan yang lebih baik membantu pertumbuhan penduduk; penduduk Tiongkok kira-kira menjadi dua kali lipat pada abad kedelapan belas (perkiraan beragam). Cabai, tomat, dan kakao mengubah masakan dari India sampai Italia.</p>
      <p><b>Tanaman dagang dan manusia.</b> Bangsa Eropa membawa pohon buah, biji-bijian, dan <b>tebu</b> dari Afro-Eurasia ke benua Amerika, dan perkebunan gula di Brasil dan Karibia, lalu tembakau, padi, dan kemudian kopi, menciptakan permintaan akan tenaga kerja budak Afrika. Orang Afrika yang diperbudak membawa makanan dan pengetahuan mereka sendiri: <b>padi</b> dan keahlian menanamnya, yang melahirkan perkebunan padi di Carolina, serta okra.</p>
      <p><b>Tanah itu sendiri.</b> Perkebunan gula dan penggembalaan membuka hutan dan menguras tanah; gulma dan ternak dari Dunia Lama menyebar bersamanya.</p>
      <p>Gambar ini: ${red('red')} apa yang keluar dari benua Amerika, ${blue('blue')} apa yang datang kepadanya, masing-masing dalam perjalanannya.</p>`,
    cam: GLOBE, lit: 'toworld', look: { voy: 0, ex: 1, trade: 0 }, scene: 'ex',
    fig: "Pertukaran itu, di seluruh dunia",
  },
  {
    kicker: '4.4', title: "Berdirinya kekaisaran maritim", sub: "pos dagang, koloni, dan negara yang menetapkan syarat",
    body: `
      <p class="lede">Didorong persaingan politik, agama, dan ekonomi, negara-negara Eropa membangun <b>kekaisaran maritim</b>: Portugis, Spanyol, Belanda, Prancis, dan Inggris. Di Afrika dan Asia, kekaisaran ini sebagian besar berupa rangkaian <b>pos dagang</b> dan benteng di pesisir, yang menguntungkan para penguasa dan pedagang yang terlibat; di benua Amerika, kekaisaran ini menjadi kekaisaran teritorial.</p>
      <p><b>Bangsa Portugis</b> merebut titik-titik sempit perdagangan Samudra Hindia di bawah Afonso de Albuquerque: Goa (${post("Goa").y}), Malaka (${post("Malaka").y}), dan Hormuz (${post("Hormuz").y}). Mereka memaksa kapal-kapal Asia membeli izin lintas (<i>cartaz</i>) dan membayar bea, lalu mengirim lada dan rempah pulang melalui Tanjung. <b>Spanyol</b> mendirikan Manila (${post('Manila').y}) sebagai pelabuhannya untuk Asia.</p>
      <p>Perusahaan Hindia Timur <b>Belanda</b> (VOC) mengambil alih sebagian besar jaringan Portugal: Batavia di Jawa (${post("Batavia").y}) menjadi ibu kotanya; VOC merebut pulau-pulau rempah (di Kepulauan Banda pada 1621 VOC membunuh, memperbudak, atau mengusir sebagian besar penduduk untuk menguasai pala), merebut Malaka (${post("Malaka").end}) dan pesisir Sailan, dan menetap di Tanjung (${post("Kota Tanjung").y}). Perusahaan Hindia Timur <b>Inggris</b> berdagang di Surat (${post("Surat").y}), Madras (${post("Madras").y}), Bombay (${post("Bombay").y}), dan Kalkuta (${post("Kalkuta").y}) atas izin kaisar-kaisar Mughal, yang jauh lebih kuat di darat; <b>bangsa Prancis</b> mendirikan Pondicherry (${post("Pondicherry").y}).</p>
      <p><b>Negara-negara Asia menetapkan batas.</b> Sebagian berusaha membatasi dampak ekonomi dan budaya yang mengganggu dari perdagangan yang didominasi Eropa. <b>Jepang</b> masa Tokugawa melarang agama Kristen (${M.JAPAN.christianBan}), mengeluarkan dekret isolasi (${M.JAPAN.edicts.join('–')}), mengusir bangsa Portugis (${M.JAPAN.portugueseOut}), dan membatasi bangsa Belanda di pulau Dejima di Nagasaki (${M.JAPAN.dejima}). <b>Tiongkok masa Ming dan Qing</b> membatasi perdagangan maritim, dengan Ming melonggarkan larangan lautnya pada ${M.CHINA.haijinLifted}; dinasti Qing membuka kembali pelabuhan pada ${M.CHINA.kangxiOpen} dan kemudian membatasi bangsa Eropa di Kanton (${M.CHINA.canton}).</p>
      <p><b>Negara-negara Afrika tumbuh.</b> Perdagangan dengan bangsa Eropa memperkuat sebagian negara Afrika. Para penguasa <b>Kerajaan Kongo</b> menjadi Katolik dan berdagang dengan Portugal (meskipun Afonso I mengeluh kepada Lisboa pada 1526 bahwa pedagang budak menculik rakyatnya sendiri); <b>Asante</b>, didirikan sekitar ${M.STATES[1].d0}, menjadi kuat dengan menukar emas dan tawanan dengan senjata api. Bangsa Eropa tetap di pesisir; orang Afrika menguasai pedalaman dan pasokan tawanan.</p>
      <p><b>Benua Amerika.</b> Spanyol dan Portugal memerintah dari Meksiko sampai Chili dan di Brasil; bangsa Prancis membangun kekaisaran perdagangan bulu di sepanjang Sungai St. Lawrence; bangsa Belanda mendirikan Nieuw Nederland (hilang ke Inggris, 1664) dan pelabuhan-pelabuhan Karibia; bangsa Inggris menetap di pesisir Atlantik mulai dari Jamestown (1607) dan di pulau-pulau gula seperti Barbados dan Jamaika.</p>
      <p>Gambar ini: pos-pos bermunculan menurut tahun, ${red('red')} Portugis dan Spanyol, ${blue('blue')} Belanda, Inggris, dan Prancis; pos yang berpindah tangan tenggelam. Abu-abu: Kongo, Asante, Jepang, dan Tiongkok.</p>`,
    cam: { target: [ST.posts + 0.4, 0, 0.6], az: 0, el: 62, dist: 74 }, lit: 'ptposts', look: { voy: 0, ex: 0, trade: 0 }, scene: 'posts',
    fig: "Pos dagang, 1480–1750",
  },
  {
    kicker: '4.5', title: "Kekaisaran maritim dipertahankan dan dikembangkan", sub: "merkantilisme, perusahaan dagang, perak, dan perdagangan budak",
    body: `
      <p class="lede">Para penguasa Eropa menjalankan kekaisaran maritim mereka dengan gagasan <b>merkantilis</b>, membiayainya lewat <b>perusahaan saham gabungan</b>, dan mengisinya dengan kerja paksa. Hasilnya adalah ekonomi benar-benar global yang pertama, yang diikat oleh perak Amerika dan perdagangan budak Atlantik.</p>
      <p><b>Merkantilisme</b> berpendapat bahwa kekuatan negara bertumpu pada persediaan emas dan peraknya, sehingga negara harus mengekspor lebih banyak daripada mengimpor, dan koloni harus memasok bahan mentah serta membeli barang manufaktur negara induk. Thomas Mun, direktur Perusahaan Hindia Timur Inggris, merumuskan aturannya sebagai “menjual lebih banyak kepada orang asing setiap tahun daripada nilai yang kita konsumsi dari mereka” (<i>England’s Treasure by Foreign Trade</i>, terbit 1664). Negara mendukungnya dengan undang-undang seperti Undang-Undang Navigasi Inggris (sejak 1651).</p>
      <table class="data">
        <tr><th>perusahaan</th><th>mendapat piagam</th></tr>
        ${M.COMPANIES.map(c => `<tr><td>${c.name}</td><td>${c.date}</td></tr>`).join('')}
      </table>
      <p><b>Perusahaan saham gabungan</b> menghimpun uang banyak penanam modal dan membagi risiko pelayaran jauh. <b>VOC</b> menghimpun sekitar ${co('voc').capital}; sahamnya diperdagangkan di Amsterdam; dan negara Belanda mengizinkannya berperang dan membuat perjanjian, membangun benteng, dan memerintah. Para penguasa memakai perusahaan semacam ini untuk bersaing satu sama lain dalam perdagangan global.</p>
      <p><b>Perak.</b> Tambang Spanyol di Potosí (${M.SILVER_FACTS.potosi}) dan Zacatecas (${M.SILVER_FACTS.zacatecas}) menghasilkan ${M.SILVER_FACTS.americasShare} perak dunia antara 1500 dan 1800 (perkiraan berbeda-beda). Perak itu pergi ke timur menuju Sevilla dalam armada harta karun, dan ke barat dengan <b>galiung Manila</b> (${M.ROUTES[0].years}) untuk membeli sutra dan porselen Tiongkok. Permintaan Tiongkok masa Ming sangat besar, sebab reformasi Cambuk Tunggal (sekitar ${M.SILVER_FACTS.singleWhip}) mewajibkan pajak dibayar dengan perak; sebagian besar perak dunia berakhir di sana. Di Spanyol, banjir perak memicu inflasi.</p>
      <p><b>Sistem Atlantik</b> memindahkan barang, kekayaan, serta pekerja merdeka dan tidak merdeka, dan mencampur bangsa dan budaya Afrika, Amerika, dan Eropa. Intinya adalah <b>perkebunan</b>: gula, lalu tembakau, padi, dan kapas. Barang-barang Eropa pergi ke Afrika Barat untuk ditukar dengan tawanan; <b>Pelayaran Tengah</b> membawa para tawanan ke benua Amerika; gula, rum, dan tembakau pergi ke Eropa. Kapal-kapal Portugal dan Brasil mengangkut paling banyak: ${n(M.FLAGS[0][1])} dari ${n(M.EMBARKED_ALL)} orang yang dinaikkan ke kapal, 1501–1875 (perkiraan SlaveVoyages).</p>
      <table class="data">
        <tr><th>sistem kerja</th><th>lokasi</th><th>siapa</th></tr>
        ${M.LABOR.map(l => `<tr><td>${l.name}</td><td>${l.where}</td><td>${l.who}</td></tr>`).join('')}
      </table>
      <p>Kebutuhan akan tenaga kerja tumbuh seiring ekonomi perkebunan dan tambang. Bangsa Spanyol mengadaptasi <b>mit’a</b> Inka; ketika penduduk pribumi berkurang, para kolonis beralih ke <b>perbudakan barang</b> terhadap orang Afrika, status permanen yang diwariskan, tidak seperti kebanyakan bentuk perbudakan sebelumnya di Afrika dan tempat lain. Percampuran itu melahirkan budaya baru: bahasa kreol, agama Kristen yang berpadu dengan kepercayaan Afrika dan pribumi, pemujaan Perawan Guadalupe.</p>
      <p>Gambar ini: ${red('red')} jalur perak (galiung dan armada harta karun, dengan batangan perak yang diteruskan ke Tiongkok), ${blue('blue')} jalur perdagangan budak, abu-abu sebuah kapal VOC di jalur Tanjung.</p>`,
    cam: GLOBE, lit: 'galleon', look: { voy: 0, ex: 0, trade: 1 }, scene: 'trade',
    fig: "Jalur-jalur ekonomi global",
  },
  {
    kicker: '4.6', title: "Tantangan dalam dan luar terhadap kekuasaan negara dari 1450 hingga 1750", sub: "pemberontakan, perlawanan, dan persaingan",
    body: `
      <p class="lede">Ketika negara-negara meluas dan memusatkan kekuasaan, mereka menghadapi perlawanan dari dalam, dari elite setempat, petani, kaum Kosak, bangsa pribumi, dan kaum budak, serta memerangi saingan di luar, sering kali karena agama, tanah, dan perdagangan.</p>
      <table class="data">
        <tr><th>tantangan</th><th>tahun</th><th>melawan</th></tr>
        ${M.REVOLTS.map(r => `<tr><td>${r.name}</td><td>${r.a}–${r.b}</td><td>${r.against}</td></tr>`).join('')}
      </table>
      <p><b>Elite dan petani.</b> Di Prancis, para bangsawan dan Parlemen Paris bangkit melawan pajak dan pemusatan kekuasaan oleh mahkota dalam <b>Fronde</b> (1648–1653); Louis XIV yang masih muda tak pernah melupakannya dan menjinakkan para bangsawan di Versailles. Di Rusia, <b>Stenka Razin</b> dari Kosak memimpin kaum Kosak dan petani menyusuri Sungai Volga (1670–1671); di Ukraina, kaum Kosak <b>Bohdan Khmelnytsky</b> memisahkan diri dari Polandia–Lituania (1648). Di Tiongkok, pemberontak <b>Li Zicheng</b> merebut Beijing pada 1644, dan bangsa Manchu yang menyusulnya masuk mendirikan dinasti Qing. Di India, <b>bangsa Maratha</b> di bawah Shivaji membentuk negara dan memerangi bangsa Mughal selama puluhan tahun.</p>
      <p><b>Melawan kekuasaan kolonial.</b> <b>Ratu Nzinga</b> dari Ndongo dan Matamba melawan bangsa Portugis di Angola selama kira-kira empat puluh tahun, dengan perang dan dengan persekutuan (dengan Belanda, 1641–1648). Di New England, <b>Perang Metacom</b> (1675–1676) adalah perang paling merusak pada masa kolonial di sana. Di New Mexico, <b>Pemberontakan Pueblo</b> (1680), yang dipimpin Popé, mengusir bangsa Spanyol selama dua belas tahun. Orang yang diperbudak melarikan diri dan membentuk komunitas <b>maroon</b>: <b>Palmares</b> di Brasil bertahan hampir sepanjang 1600-an, dan Maroon Jamaika memenangkan perjanjian pada 1739.</p>
      <p><b>Persaingan antarnegara.</b> Utsmaniyah yang Sunni dan Safawiyah yang Syiah berperang selama lebih dari satu abad, dari <b>Chaldiran</b> (1514) hingga Perjanjian Zuhab (1639); bangsa Mughal dan Safawiyah berperang memperebutkan Kandahar. <b>Toyotomi Hideyoshi</b> dari Jepang menyerbu Korea (1592–1598) dan diusir oleh Korea dan Tiongkok masa Ming. Di Eropa, <b>Perang Tiga Puluh Tahun</b> (1618–1648) dan Perang Inggris–Belanda dilancarkan karena agama, kekuasaan, dan perdagangan; bangsa Belanda memerangi bangsa Portugis demi pos-pos mereka di seluruh dunia.</p>
      <p>Gambar ini: tahun ${M.CHAL.from}–${M.CHAL.to}, ${red('red')} pemberontakan dan perlawanan di atas garis, ${blue('blue')} perang antarnegara di bawah, masing-masing digambar saat tahunnya tiba.</p>`,
    cam: { target: [ST.chal - 0.8, 5.6, 0], az: 0, el: 6, dist: 64 }, lit: 'revolts', look: { voy: 0, ex: 0, trade: 0 }, scene: 'chal',
    fig: "Tantangan terhadap kekuasaan negara",
  },
  {
    kicker: '4.7', title: "Perubahan hierarki sosial dari 1450 hingga 1750", sub: "minoritas penguasa, rakyat yang berguna, hierarki baru",
    body: `
      <p class="lede">Banyak negara memerintah bangsa-bangsa yang berbeda agama dan etnis. Mereka memanfaatkan sumbangan ekonomi kelompok-kelompok ini sambil membatasi kemampuan mereka menantang kewibawaan negara, dan hierarki baru tumbuh di koloni-koloni dan di Afrika.</p>
      <table class="data">
        <tr><th>negara</th><th>penguasa</th><th>dimanfaatkan, tetapi ditekan</th><th>mayoritas</th></tr>
        ${M.PYRAMIDS.map(p => `<tr><td>${p.name}</td><td>${p.tiers[2].name}</td><td>${p.tiers[1].name}</td><td>${p.tiers[0].name}</td></tr>`).join('')}
      </table>
      <p><b>Tiongkok masa Qing.</b> Bangsa Manchu adalah minoritas kecil, ${M.MANCHU.share} dari penduduk (perkiraan berbeda-beda). Mereka mempertahankan ujian Konfusianisme dan pejabat Tionghoa Han, tetapi memasangkan orang Manchu dengan orang Han di puncak pemerintahan, menjaga pasukan panji tetap Manchu, dan memerintahkan laki-laki Han mengenakan kuncir Manchu dengan ancaman hukuman mati.</p>
      <p><b>Kesultanan Utsmaniyah.</b> Rakyat Kristen dan Yahudi diorganisasi dalam komunitas keagamaan (kemudian disebut <b>millet</b>) yang menjalankan hukum dan ibadahnya sendiri serta membayar pajak <i>jizyah</i>; orang Yahudi yang diusir dari Spanyol pada 1492 disambut, dan pedagang serta bankir Yunani, Armenia, dan Yahudi makmur. Lewat <b>devshirme</b>, negara mengambil anak laki-laki Kristen, mengislamkan mereka, dan melatih mereka menjadi janisari dan pejabat yang hanya setia kepada sultan.</p>
      <p><b>Bangsa Mughal.</b> Akbar menghapus <i>jizyah</i> bagi non-Muslim (1564) dan membawa bangsawan Rajput Hindu ke dalam pengabdiannya; Aurangzeb memberlakukannya kembali (1679), memicu perlawanan.</p>
      <p><b>Rusia dan Eropa.</b> Rusia mengikat petaninya pada tanah sebagai <b>serf</b> (kitab hukum 1649) dan bangsawannya pada dinas negara. Di Eropa Barat, <b>gentry</b> dan pedagang kota tumbuh lebih kaya dan lebih berkuasa seiring berkembangnya perdagangan.</p>
      <p><b>Koloni-koloni.</b> Amerika Spanyol menjenjang orang menurut kelahiran dan keturunan (sistem <b>casta</b>): <b>peninsulares</b> yang lahir di Spanyol memegang jabatan tertinggi; <b>criollo</b>, orang Spanyol kelahiran benua Amerika, sering kaya tetapi sebagian besar tetap di bawah mereka; lalu orang keturunan campuran (mestizo, mulato), bangsa pribumi, dan kaum budak.</p>
      <p><b>Afrika.</b> Perdagangan budak mengambil lebih banyak laki-laki daripada perempuan (kira-kira dua dari setiap tiga tawanan adalah laki-laki; perkiraan berbeda-beda), sehingga sebagian wilayah Afrika Barat dan Tengah memiliki lebih banyak perempuan daripada laki-laki, yang mengubah keluarga dan pekerjaan; dan perdagangan itu memperkaya negara dan pedagang yang menjual tawanan.</p>
      <p>Gambar ini: tiap negara sebagai piramida bertingkat, ${red('red')} para penguasa, ${blue('blue')} kelompok yang dimanfaatkan tetapi ditekan, warna kertas mayoritas. Satu orang di tingkat tengah terus berusaha menggapai puncak.</p>`,
    cam: { target: [ST.hier, 1.0, 0.3], az: 0, el: 22, dist: 52 }, lit: 'qing', look: { voy: 0, ex: 0, trade: 0 }, scene: 'hier',
    fig: "Tiga hierarki",
  },
  {
    kicker: '4.8', title: "Kesinambungan dan perubahan dari 1450 hingga 1750", sub: "apa yang diubah samudra, dan apa yang tidak",
    body: `
      <p class="lede">Kesinambungan dan perubahan dari waktu ke waktu berarti menyebutkan apa yang tetap sama, apa yang berubah, dan mengapa. Antara 1450 dan 1750 samudra menyatukan dunia dengan cara yang belum pernah terjadi, sementara di daratan banyak hal berjalan seperti sebelumnya.</p>
      <table class="data">
        <tr><th></th><th>perubahan</th><th>kesinambungan</th></tr>
        <tr><td>perdagangan</td><td>jaringan global lintas samudra, disatukan oleh perak Amerika; perusahaan saham gabungan</td><td>perdagangan Samudra Hindia, Jalur Sutra, dan lintas Sahara terus berjalan; barang Asia masih paling dicari</td></tr>
        <tr><td>kekaisaran</td><td>kekaisaran maritim baru berupa pos dagang dan koloni</td><td>kekaisaran daratan besar tetap menjadi negara terkuat di darat</td></tr>
        <tr><td>tenaga kerja</td><td>perdagangan budak Atlantik tumbuh hingga jutaan; perbudakan barang berbasis ras</td><td>kerja paksa (perbudakan tani, kerja upeti, perbudakan) sudah lama ada</td></tr>
        <tr><td>manusia dan pangan</td><td>Pertukaran Kolumbus: penduduk pribumi runtuh; tanaman baru memberi makan Afro-Eurasia</td><td>sebagian besar orang di mana pun masih bertani</td></tr>
        <tr><td>kepercayaan</td><td>agama Kristen menyebar ke benua Amerika serta sebagian Asia dan Afrika</td><td>sinkretisme: kepercayaan lama berpadu</td></tr>
      </table>
      <table class="data">
        <tr><th>tahun</th><th>orang Afrika yang diperbudak dinaikkan ke kapal</th></tr>
        ${Q.map(([a, b, k]) => `<tr><td>${a}–${b}</td><td>${n(k)}</td></tr>`).join('')}
        <tr><td>1501–1750</td><td>${n(M.EMBARKED_SUM)}</td></tr>
      </table>
      <p>(Perkiraan SlaveVoyages.) Pada seperempat abad 1726–1750 sekitar ${RATIO} kali lipat lebih banyak orang diangkut dibandingkan 1501–1525; secara keseluruhan, sekitar ${n(M.EMBARKED_ALL)} dinaikkan ke kapal hingga 1875.</p>
      <p><b>Mengapa berubah?</b> Teknologi baru dan persaingan negara mengirim bangsa Eropa melintasi samudra; Pertukaran Kolumbus mengosongkan benua Amerika dari penduduknya dan mengisinya dengan tanaman dagang; merkantilisme dan pembiayaan saham gabungan mengatur perdagangannya. <b>Mengapa ada kesinambungan?</b> Di Asia dan Afrika, bangsa Eropa bertemu negara yang cukup kuat untuk menahan mereka di pesisir, dan sebagian besar penduduk dunia hidup dari bertani, di bawah penguasa yang kekuasaannya bertumpu pada tanah.</p>
      <p>Gambar ini: ${red('red')} perdagangan budak per seperempat abad; di bawah garis, masa hidup negara-negara, abu-abu kekaisaran daratan (kesinambungan), ${blue('blue')} kekaisaran maritim dan perusahaan dagang (perubahan).</p>`,
    cam: { target: [ST.cc, 6.0, 0], az: 0, el: 6, dist: 76 }, lit: 'embarked', look: { voy: 0, ex: 0, trade: 0 }, scene: 'cc',
    fig: "Apa yang berubah, apa yang bertahan",
  },
];

const ruleFacts = h => s => { const y = M.coverYear(s.c), r = M.RULE.filter(x => M.HUE[x.pow] === h && x.d0 <= y && x.d0 > 1450).map(x => x.name); return [['year', `${Math.round(y)}`], ['latest', r.length ? r[r.length - 1] : '—']]; };
const voyFact = v => () => [['for', v.pow], ['when', v.years], ['what', v.what]];
const routeFact = k => s => [['now', M.legOf(k, s.c)]];
const postFact = pows => s => { const y = M.postYear(s.c); return [['year', `${Math.round(y)}`], ["pos yang dikuasai", `${M.postsHeld(y, pows)}`]]; };

export const PLATES = {
  iberia: { text: "Pos Portugal dari Elmina sampai Makau dan koloninya di Brasil; kekaisaran Spanyol di Amerika dan Filipina. Wilayah dan tahunnya hanya perkiraan.", facts: ruleFacts('red') },
  north: { text: "Belanda, Inggris, dan Prancis: terlambat datang ke benua Amerika dan Asia, mereka membangun koloni dan pos perusahaan sejak 1600, sering kali dengan merebutnya dari Portugal.", facts: ruleFacts('blue') },
  land: { text: "Kekaisaran daratan: Utsmaniyah, Persia Safawiyah, Mughal, Tiongkok masa Ming dan Qing, Jepang masa Tokugawa, dan Rusia, yang menyeberangi Siberia hingga Pasifik pada 1647.", facts: ruleFacts('dark') },
  hubs: { text: "Pusat-pusat ekonomi dunia baru: benteng, kantor dagang, dan ibu kota, masing-masing muncul pada tahun didirikan atau direbut.", facts: () => M.HUBS.slice(0, 5).map(h => [h.name, `${h.y}`]) },
  ...Object.fromEntries(M.VOY.map(v => [v.key, { text: `${v.who}, untuk ${v.pow}, ${v.years}: ${v.what}.`, facts: voyFact(v) }])),
  toworld: { text: "Tanaman Amerika yang dibawa ke Eropa, Afrika, dan Asia: makanan pokok yang tumbuh di tempat gandum dan padi kurang berhasil, dan memberi makan penduduk yang bertambah.", facts: s => { const e = M.exNow(s.c); return [['crossing', e && e.to === 'ow' ? e.name : '—'], ['staples', "kentang, jagung, singkong, ubi jalar"]]; } },
  toamericas: { text: "Penyakit, ternak, dan tanaman Dunia Lama yang dibawa ke benua Amerika, serta tanaman dan pengetahuan Afrika yang dibawa orang-orang yang diperbudak.", facts: s => { const e = M.exNow(s.c); return [['crossing', e && e.to === 'am' ? e.name : '—'], ['deadliest', "cacar, campak"]]; } },
  galleon: { text: "Galiung Manila: sekali atau dua kali setahun dari Acapulco ke Manila membawa perak, pulang membawa sutra dan porselen yang dibeli dari pedagang Tionghoa.", facts: routeFact('galleon') },
  fleet: { text: "Armada harta karun Spanyol: perak dari Veracruz (dan, lewat Panama, dari Peru) ke Sevilla, pulang lewat Havana dan Arus Teluk.", facts: routeFact('fleet') },
  triangle: { text: "“Segitiga” Atlantik: barang ke Afrika Barat, orang Afrika yang diperbudak melintasi Pelayaran Tengah, hasil perkebunan ke Eropa.", facts: routeFact('triangle') },
  southatl: { text: "Jalur Atlantik Selatan: pedagang Brasil berdagang langsung dengan Angola, salah satu arus terbesar dalam perdagangan budak.", facts: routeFact('southatl') },
  voc: { text: "Sebuah kapal VOC: Amsterdam ke Batavia lewat Tanjung, membawa perak keluar dan rempah serta tekstil pulang.", facts: routeFact('voc') },
  silver: { text: "Perak dari Potosí dan Meksiko: ke timur menuju Sevilla, ke barat menuju Manila, dan terus ke Tiongkok, yang pajaknya dibayar dengan perak.", facts: () => [["Potosí", `${M.SILVER_FACTS.potosi}`], ["Cambuk Tunggal", `about ${M.SILVER_FACTS.singleWhip}`]] },
  caravel: { text: `Karavel: ${M.SHIPS[0].text}. Bangsa Portugis menjelajahi pantai Afrika dengannya.`, facts: () => [['sails', "lateen (segitiga)"], ['used', M.SHIPS[0].when]] },
  carrack: { text: `Karak: ${M.SHIPS[1].text}. Kapal-kapal da Gama dan armada India Portugis adalah karak.`, facts: () => [['sails', "persegi, dengan layar lateen di buritan"], ['used', M.SHIPS[1].when]] },
  fluyt: { text: `Fluyt: ${M.SHIPS[2].text}. Kapal ini mengangkut perdagangan Belanda pada 1600-an.`, facts: () => [['built', M.SHIPS[2].when], ['crew', "kecil untuk muatannya"]] },
  astrolabe: { text: "Astrolab pelaut: gantungkan, putar alidade ke arah matahari tengah hari, baca tingginya. Pada ekuinoks, lintang = 90° − tinggi itu.", facts: s => { const l = M.techLat(s.c); return [['latitude', M.latText(l)], ["matahari tengah hari", `${M.sunAlt(l).toFixed(1)}°`]]; } },
  compass: { text: "Kompas magnetik, penemuan Tiongkok: jarum bermagnet yang menunjuk utara, dalam cuaca apa pun.", facts: () => [['from', M.ORIGINS[0].from]] },
  latitude: { text: "Lintang sebuah karavel, dari Lisboa ke Tanjung Harapan dan kembali.", facts: s => [['latitude', M.latText(M.techLat(s.c))]] },
  ptposts: { text: "Pos Portugis dan Spanyol: benteng di titik-titik sempit perdagangan Asia, dan Manila untuk galiung. Pos yang direbut pihak lain tenggelam.", facts: postFact(['pt', 'es']) },
  nlposts: { text: "Pos perusahaan dagang: Belanda sejak 1605, Inggris sejak 1613, Prancis sejak 1674.", facts: postFact(['nl', 'en', 'fr']) },
  fleets: { text: "Carreira da Índia Portugis (Lisboa ke Goa) dan sebuah kapal VOC ke Batavia, keduanya melewati Tanjung.", facts: () => [['Lisbon–Goa', "sekitar enam bulan sekali jalan"], ['VOC', 'Amsterdam–Batavia']] },
  ...Object.fromEntries(M.STATES.map(st => [st.key, { text: `${st.name}: ${st.sub}.`, facts: () => st.key === 'japan' ? [['edicts', M.JAPAN.edicts.join('–')], ["Belanda di Dejima", `${M.JAPAN.dejima}`]] : st.key === 'china' ? [["larangan laut dilonggarkan", `${M.CHINA.haijinLifted}`], ["pelabuhan Qing dibuka", `${M.CHINA.kangxiOpen}`]] : [['from', st.d0 > 1450 ? `about ${st.d0}` : "sebelum 1450"]] }])),
  revolts: { text: "Pemberontakan dan perlawanan di dalam negara dan melawan kekuasaan kolonial, 1450–1750.", facts: s => { const y = M.chalYear(s.c), on = M.chalNow(y).filter(e => M.REVOLTS.includes(e)); return [['year', `${Math.round(y)}`], ['now', on.length ? on.map(e => e.name).join(', ') : '—']]; } },
  wars: { text: "Perang antarnegara: persaingan Utsmaniyah–Safawiyah, Perang Imjin, perang agama dan perdagangan di Eropa.", facts: s => { const y = M.chalYear(s.c), on = M.chalNow(y).filter(e => M.WARS.includes(e)); return [['year', `${Math.round(y)}`], ['now', on.length ? on.map(e => e.name).join(', ') : '—']]; } },
  ...Object.fromEntries(M.PYRAMIDS.map(p => [p.key, { text: `${p.name}: ${p.tiers.slice().reverse().map(t => t.name).join('; ')}.`, facts: () => p.tiers.slice().reverse().map((t, i) => [['rulers', "dimanfaatkan, ditekan", "mayoritas"][i], t.short]) }])),
  embarked: { text: "Orang Afrika yang diperbudak dan dinaikkan ke kapal menuju benua Amerika, per seperempat abad (perkiraan SlaveVoyages).", facts: s => { const r = M.embarkedIn(M.ccYear(s.c)); return [['1501–1750', n(M.EMBARKED_SUM)], ['now', r ? `${r[0]}–${r[1]}: ${n(r[2])}` : '—']]; } },
  landrows: { text: "Kekaisaran daratan: sebagian besar berdiri sebelum atau pada awal periode ini dan bertahan melampauinya.", facts: () => M.DYNASTIES.filter(d => d.kind === 'land').map(d => [d.name, `${d.a}–${d.b}`]) },
  searows: { text: "Kekaisaran maritim dan perusahaan dagang: baru pada periode ini.", facts: () => M.DYNASTIES.filter(d => d.kind === 'sea').map(d => [d.name, `${d.a}–${d.b}`]) },
};
