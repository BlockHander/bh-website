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
    kicker: "Unit 4", title: "Hubungan merentas lautan", sub: `c. ${M.PERIOD.from}–${M.PERIOD.to}`,
    body: `
      <p class="lede">Pada ${M.PERIOD.from} tiada kapal pernah belayar dari Eropah ke India atau merentasi Atlantik dan pulang. Menjelang ${M.PERIOD.to} lautan menjadi lebuh raya dunia: perak Amerika membayar sutera China, rempah Asia dijual di Amsterdam, berjuta-juta orang Afrika telah dibawa dalam rantai ke benua Amerika, dan jagung serta kentang Amerika memberi makan orang dari Ireland hingga China.</p>
      <p>Unit ini mempunyai empat idea besar. <b>Teknologi dan pengetahuan</b>, yang banyak dipinjam daripada Asia dan dunia Islam, membolehkan orang Eropah belayar merentasi lautan terbuka. <b>Penjelajahan dan Pertukaran Columbus</b> menyatukan kedua-dua hemisfera dan memindahkan tumbuhan, haiwan, penyakit dan manusia merentasinya. <b>Empayar maritim</b>, yang dibina oleh negara dan oleh syarikat saham bersama, menjadi kaya melalui perdagangan dan buruh paksaan, terutamanya perdagangan hamba Atlantik. Dan <b>negara serta masyarakat bertindak balas</b>: sesetengah pemerintah Asia dan Afrika menetapkan syarat perdagangan atau mengaut keuntungan daripadanya, rakyat menentang kuasa negara, dan hierarki sosial dibentuk semula.</p>
      <p>Jangkauan Eropah kebanyakannya melalui laut. Di darat, zaman ini milik <b>empayar daratan</b> besar dalam Unit 3: Uthmaniyah, Safawi, Mughal, China zaman Ming dan Qing, serta Rusia, yang berkembang merentasi Siberia hingga ke Pasifik sepantas mana-mana empayar maritim. Di Asia, orang Eropah memegang kubu dan pos perdagangan di pantai dengan izin, atau walaupun dalam ancaman, negara-negara yang jauh lebih kuat.</p>
      <p>Rajah ini ialah dunia sepanjang zaman itu, tahun demi tahun: ${red('red')} empayar Iberia (Portugal dan Sepanyol), ${blue('blue')} orang Eropah utara dan syarikat mereka (Belanda, England dan Perancis), kelabu empayar daratan. Pin timbul di pusat baharu perdagangan dunia. Wilayah dan tarikh adalah anggaran: skema penguasaan dan tuntutan, bukan tinjauan.</p>
      <table class="data">
        <tr><th>topik</th><th></th></tr>
        <tr><td>4.1</td><td>Inovasi teknologi dari 1450 hingga 1750</td></tr>
        <tr><td>4.2</td><td>Penjelajahan: sebab dan peristiwa dari 1450 hingga 1750</td></tr>
        <tr><td>4.3</td><td>Pertukaran Columbus</td></tr>
        <tr><td>4.4</td><td>Penubuhan empayar maritim</td></tr>
        <tr><td>4.5</td><td>Empayar maritim dikekalkan dan dikembangkan</td></tr>
        <tr><td>4.6</td><td>Cabaran dalaman dan luaran terhadap kuasa negara dari 1450 hingga 1750</td></tr>
        <tr><td>4.7</td><td>Perubahan hierarki sosial dari 1450 hingga 1750</td></tr>
        <tr><td>4.8</td><td>Kesinambungan dan perubahan dari 1450 hingga 1750</td></tr>
      </table>
      <p>Unit 4 kira-kira ${M.EXAM} daripada peperiksaan AP.</p>`,
    cam: GLOBE, lit: 'iberia', look: { voy: 0, ex: 0, trade: 0 }, scene: 'cover',
    fig: `Dunia, ${M.PERIOD.from}–${M.PERIOD.to}`,
  },
  {
    kicker: '4.1', title: "Inovasi teknologi dari 1450 hingga 1750", sub: "pengetahuan pinjaman, kapal baharu",
    body: `
      <p class="lede">Pengetahuan, sains dan teknologi daripada dunia klasik, dunia Islam dan Asia tersebar ke Eropah dan memungkinkan pelayaran jauhnya. Orang Eropah tidak mencipta kebanyakan alat yang mereka gunakan untuk belayar; mereka menggabungkan dan memperbaikinya.</p>
      <table class="data">
        <tr><th>alat</th><th>asalnya</th></tr>
        ${M.ORIGINS.map(o => `<tr><td>${o.name}</td><td>${o.from}</td></tr>`).join('')}
      </table>
      <p><b>Mencari arah.</b> <b>Kompas magnet</b> memberi haluan di bawah awan atau pada waktu malam. <b>Astrolab</b> (dan kuadran yang lebih ringkas) mengukur ketinggian matahari atau Bintang Kutub, dan daripadanya <b>latitud</b>. Pada ekuinoks, matahari tengah hari berada di atas khatulistiwa, maka ketinggiannya di atas ufuk ialah 90° tolak latitud: di Lisbon (${M.latText(M.TECH.lat0)}) ia setinggi ${M.sunAlt(M.TECH.lat0).toFixed(1)}°, di Tanjung Harapan (${M.latText(M.TECH.lat1)}) ${M.sunAlt(M.TECH.lat1).toFixed(1)}°; pada hari lain, pelayar membetulkannya dengan jadual cetakan kedudukan matahari. <b>Longitud</b> kekal sebagai tekaan sehingga kronometer marin pada 1760-an. <b>Peta</b> yang lebih baik membantu: carta portolan pantai dan pelabuhan, <i>Geography</i> Ptolemy yang ditemui semula, dan carta cetakan selepas mesin cetak tersebar dari 1450-an.</p>
      <p><b>Angin dan arus.</b> Pelayar mempelajari sistem angin lautan. Orang Portugis mendapati bahawa kapal yang pulang dari Afrika Barat harus membelok jauh ke Atlantik untuk menangkap angin barat pulang (<i>volta do mar</i>), dan da Gama menggunakan idea yang sama untuk sampai ke Tanjung. Di Lautan Hindi, pelayar Arab, India dan China sudah lama mengatur pelayaran mengikut monsun; orang Eropah mengupah pemandu arah mereka. Pada 1565 Andrés de Urdaneta menemui laluan pulang Pasifik, ke utara menuju angin barat, yang memungkinkan galiun Manila.</p>
      <table class="data">
        <tr><th>kapal</th><th>dari</th><th>fungsinya</th></tr>
        ${M.SHIPS.map(s => `<tr><td>${s.name}</td><td>${s.when}</td><td>${s.text}</td></tr>`).join('')}
      </table>
      <p><b>Kapal dan senjata api.</b> <b>Karavel</b> membawa orang Portugis menyusuri pantai Afrika; <b>karak</b> yang lebih besar membawa kargo dan meriam ke India; <b>fluyt</b> Belanda, murah dibina dan murah anak kapalnya, membawa perdagangan pukal pada 1600-an. Kapal bersenjatakan <b>meriam</b> memberi orang Eropah kelebihan di laut, seperti dalam Pertempuran Diu (1509), tempat armada Portugis menewaskan kapal Mamluk dan Gujarat yang cuba menghalaunya dari Lautan Hindi. Di darat, empayar mesiu Asia kekal jauh lebih kuat.</p>
      <p>Rajah ini: tiga kapal; astrolab menjejaki matahari tengah hari ketika sebuah karavel belayar dari Lisbon ke Tanjung dan kembali (latitudnya, ${red('red')}, pada kertas graf); jarum kompas menunjuk ke utara.</p>`,
    cam: { target: [ST.tech, 0.6, 0], az: 0, el: 38, dist: 40 }, lit: 'astrolabe', look: { voy: 0, ex: 0, trade: 0 }, scene: 'tech',
    fig: "Kapal dan alat",
  },
  {
    kicker: '4.2', title: "Penjelajahan: sebab dan peristiwa dari 1450 hingga 1750", sub: "pelayaran yang ditaja negara",
    body: `
      <p class="lede">Pelayaran baharu yang ditaja negara bertolak dari Eropah atas tiga sebab: <b>ekonomi</b> (emas, rempah dan laluan laut mengelilingi orang tengah Venice dan Islam yang menguasai perdagangan rempah), <b>politik</b> (persaingan antara raja) dan <b>agama</b> (dorongan menyebarkan agama Kristian, yang dipertajam oleh perang panjang menentang orang Islam di Iberia).</p>
      <p><b>Portugal</b> mendahului. Putera Henry “Si Pelayar” menaja pelayaran menyusuri pantai Afrika; kapten Portugis menetap di Madeira dan Azores, berdagang emas dan hamba, dan membina Elmina (${post("Elmina").y}). <b>Bartolomeu Dias</b> mengelilingi Tanjung Harapan (${M.VOY[0].y}), dan <b>Vasco da Gama</b> sampai ke Calicut di India (${ev(1498)}). Teknologi dan kemahiran maritim Portugal membina <b>empayar pos perdagangan</b> berupa pelabuhan berkubu dari Afrika Barat ke Teluk Parsi, India dan Macau.</p>
      <p><b>Sepanyol</b> membalas. Ferdinand dan Isabella menyokong <b>Christopher Columbus</b>, yang belayar ke barat menuju Asia dan sampai ke Caribbean (${ev(1492)}). Perjanjian Tordesillas (1494) membahagikan dunia di luar Eropah antara Castile dan Portugal. Sepanyol kemudian menaja pelayaran pertama mengelilingi dunia: <b>Ferdinand Magellan</b> memimpin kira-kira ${M.MAGELLAN.crew0} orang dalam ${M.MAGELLAN.ships0} buah kapal dari Sepanyol pada 1519, melalui selat di hujung Amerika Selatan dan merentasi Pasifik; beliau terbunuh di Filipina (${M.MAGELLAN.mactan}), dan <b>Juan Sebastián Elcano</b> membawa pulang satu kapal dan ${M.MAGELLAN.crew1} orang pada 1522. Pelayaran Sepanyol merentasi kedua-dua lautan membakar minat Eropah terhadap perdagangan merentasi lautan.</p>
      <p><b>Atlantik utara.</b> Nelayan dari England, Perancis dan Portugal menyeberang ke tebing ikan kod di luar Newfoundland; <b>John Cabot</b> (1497, untuk England), Jacques Cartier (1534, untuk Perancis) dan <b>Henry Hudson</b> (1609, untuk Syarikat Hindia Timur Belanda) mencari laluan utara ke Asia, dan tuntutan mereka membawa kepada petempatan Perancis, Inggeris dan Belanda pada 1600-an.</p>
      <p><b>Di tempat lain.</b> Armada besar Zheng He zaman Ming telah belayar di Lautan Hindi pada 1405–1433, tetapi Ming menamatkannya; tiada negara Asia yang menandingi dorongan Eropah merentasi lautan. Di Oceania dan Polynesia, rangkaian pertukaran dan komunikasi jarak jauh penduduk pulau berjalan hampir tanpa gangguan pada zaman ini, kerana orang Eropah jarang datang dan hanya menginginkan sedikit di sana.</p>
      <table class="data">
        <tr><th>pelayaran</th><th>untuk</th><th>hasil</th></tr>
        ${M.VOY.map(v => `<tr><td>${v.who}, ${v.years}</td><td>${v.pow}</td><td>${v.what}</td></tr>`).join('')}
      </table>
      <p>Rajah ini: ${red('red')} pelayaran Portugal, ${blue('blue')} pelayaran Sepanyol, kelabu pencarian utara.</p>`,
    cam: GLOBE, lit: 'magellan', look: { voy: 1, ex: 0, trade: 0 }, scene: 'voy',
    fig: "Pelayaran penjelajahan",
  },
  {
    kicker: '4.3', title: "Pertukaran Columbus", sub: "tumbuhan, haiwan, penyakit dan manusia, ke kedua-dua arah",
    body: `
      <p class="lede">Hubungan antara Hemisfera Timur dan Barat selepas 1492 mencetuskan <b>Pertukaran Columbus</b>: perpindahan tumbuhan, haiwan, penyakit dan manusia antara keduanya. Ia mengubah apa yang dimakan dunia, tempat manusia tinggal, dan berapa ramai yang hidup.</p>
      <table class="data">
        <tr><th></th><th>apa yang menyeberang</th><th>di mana dan bila (anggaran)</th></tr>
        ${M.EXCH.map(e => `<tr><td>${e.to === 'ow' ? "keluar dari benua Amerika" : "masuk ke benua Amerika"}</td><td>${e.name}</td><td>${e.when}</td></tr>`).join('')}
      </table>
      <p><b>Penyakit.</b> Cacar, campak dan influenza, serta malaria dan demam kuning yang dibawa dari Afrika, membunuh orang Asli Amerika yang tidak mempunyai daya tahan yang diperoleh. Cacar sampai ke Mexico pada 1520, mendahului dan bersama orang Sepanyol. Di seluruh hemisfera, penduduk Orang Asal merosot kira-kira 90 peratus dalam masa kira-kira satu abad (anggaran sangat berbeza). Kehilangan itu mengosongkan tanah untuk penjajah dan mendorong pencarian pekerja lain.</p>
      <p><b>Haiwan.</b> Babi, kuda dan lembu dibawa ke benua Amerika. Babi dan lembu berkeliaran liar di ladang Orang Asal; kuda, yang tersebar ke utara selepas Pemberontakan Pueblo 1680, membentuk semula kehidupan di Great Plains bagi kaum seperti Comanche dan Lakota.</p>
      <p><b>Tanaman makanan.</b> <b>Jagung</b>, <b>kentang</b> dan <b>ubi kayu</b> (manioc) Amerika memberi petani Afro-Eurasia makanan ruji baharu yang tumbuh di tempat gandum dan padi kurang berjaya: kentang di Eropah utara, ubi kayu dan jagung di Afrika Barat dan Tengah, jagung dan <b>keledek</b> di lereng bukit China yang kering. Pemakanan yang lebih baik membantu penduduk bertambah; penduduk China kira-kira berganda pada abad kelapan belas (anggaran berbeza-beza). Cili, tomato dan koko mengubah masakan dari India ke Itali.</p>
      <p><b>Tanaman kontan dan manusia.</b> Orang Eropah membawa pokok buah-buahan, bijirin dan <b>tebu</b> Afro-Eurasia ke benua Amerika, dan ladang gula di Brazil dan Caribbean, kemudian tembakau, padi dan kemudian kopi, mewujudkan permintaan terhadap buruh hamba Afrika. Hamba Afrika membawa makanan dan pengetahuan mereka sendiri: <b>padi</b> dan kemahiran menanamnya, yang melahirkan ladang padi Carolina, dan bendi.</p>
      <p><b>Tanah itu sendiri.</b> Gula dan penternakan meneroka hutan dan menghabiskan kesuburan tanah; rumpai dan ternakan Dunia Lama tersebar bersama.</p>
      <p>Rajah ini: ${red('red')} apa yang meninggalkan benua Amerika, ${blue('blue')} apa yang datang kepadanya, masing-masing dalam perjalanan.</p>`,
    cam: GLOBE, lit: 'toworld', look: { voy: 0, ex: 1, trade: 0 }, scene: 'ex',
    fig: "Pertukaran itu, seluruh dunia",
  },
  {
    kicker: '4.4', title: "Penubuhan empayar maritim", sub: "pos perdagangan, tanah jajahan dan negara yang menetapkan syarat",
    body: `
      <p class="lede">Didorong oleh persaingan politik, agama dan ekonomi, negara Eropah membina <b>empayar maritim</b>: Portugis, Sepanyol, Belanda, Perancis dan Britain. Di Afrika dan Asia ia kebanyakannya rangkaian <b>pos perdagangan</b> dan kubu di pantai, yang menguntungkan pemerintah dan pedagang yang terlibat; di benua Amerika ia menjadi empayar berwilayah.</p>
      <p><b>Orang Portugis</b> merampas titik sempit perdagangan Lautan Hindi di bawah Afonso de Albuquerque: Goa (${post("Goa").y}), Melaka (${post("Melaka").y}) dan Hormuz (${post("Hormuz").y}). Mereka memaksa kapal Asia membeli pas (<i>cartaz</i>) dan membayar duti, dan menghantar lada hitam serta rempah pulang mengelilingi Tanjung. <b>Sepanyol</b> menubuhkan Manila (${post('Manila').y}) sebagai pelabuhannya untuk Asia.</p>
      <p>Syarikat Hindia Timur <b>Belanda</b> (VOC) mengambil alih sebahagian besar rangkaian Portugal: Batavia di Jawa (${post("Batavia").y}) menjadi ibu negaranya; ia merampas kepulauan rempah (di Kepulauan Banda pada 1621 ia membunuh, memperhamba atau menghalau kebanyakan penduduk untuk menguasai buah pala), menawan Melaka (${post("Melaka").end}) dan pantai Ceylon, dan menempatkan penduduk di Tanjung (${post("Cape Town").y}). Syarikat Hindia Timur <b>Inggeris</b> berdagang di Surat (${post("Surat").y}), Madras (${post("Madras").y}), Bombay (${post("Bombay").y}) dan Calcutta (${post("Calcutta").y}) dengan kebenaran maharaja Mughal, yang jauh lebih kuat di darat; <b>orang Perancis</b> menubuhkan Pondicherry (${post("Pondicherry").y}).</p>
      <p><b>Negara Asia menetapkan had.</b> Sesetengahnya berusaha menghadkan kesan ekonomi dan budaya yang mengganggu daripada perdagangan yang dikuasai Eropah. <b>Jepun</b> zaman Tokugawa mengharamkan agama Kristian (${M.JAPAN.christianBan}), mengeluarkan dekri pengasingan (${M.JAPAN.edicts.join('–')}), mengusir orang Portugis (${M.JAPAN.portugueseOut}) dan mengurung orang Belanda di pulau Dejima di Nagasaki (${M.JAPAN.dejima}). <b>China zaman Ming dan Qing</b> menyekat perdagangan maritim, melonggarkan larangan laut Ming pada ${M.CHINA.haijinLifted}; Qing membuka semula pelabuhan pada ${M.CHINA.kangxiOpen} dan kemudian mengurung orang Eropah di Canton (${M.CHINA.canton}).</p>
      <p><b>Negara Afrika berkembang.</b> Perdagangan dengan orang Eropah mengukuhkan sesetengah negara Afrika. Pemerintah <b>Kerajaan Kongo</b> menjadi Katolik dan berdagang dengan Portugal (walaupun Afonso I mengadu kepada Lisbon pada 1526 bahawa pedagang hamba menculik rakyatnya sendiri); <b>Asante</b>, diasaskan sekitar ${M.STATES[1].d0}, menjadi kuat dengan menukar emas dan tawanan dengan senjata api. Orang Eropah kekal di pantai; orang Afrika menguasai pedalaman dan bekalan tawanan.</p>
      <p><b>Benua Amerika.</b> Sepanyol dan Portugal memerintah dari Mexico ke Chile dan di Brazil; orang Perancis membina empayar perdagangan bulu di sepanjang St. Lawrence; orang Belanda menubuhkan New Netherland (hilang kepada England, 1664) dan pelabuhan Caribbean; orang Inggeris menetap di pantai Atlantik dari Jamestown (1607) dan pulau gula seperti Barbados dan Jamaica.</p>
      <p>Rajah ini: pos timbul mengikut tahun, ${red('red')} Portugis dan Sepanyol, ${blue('blue')} Belanda, Inggeris dan Perancis; pos yang bertukar tangan tenggelam. Kelabu: Kongo, Asante, Jepun dan China.</p>`,
    cam: { target: [ST.posts + 0.4, 0, 0.6], az: 0, el: 62, dist: 74 }, lit: 'ptposts', look: { voy: 0, ex: 0, trade: 0 }, scene: 'posts',
    fig: "Pos perdagangan, 1480–1750",
  },
  {
    kicker: '4.5', title: "Empayar maritim dikekalkan dan dikembangkan", sub: "merkantilisme, syarikat, perak dan perdagangan hamba",
    body: `
      <p class="lede">Pemerintah Eropah menjalankan empayar maritim mereka berasaskan idea <b>merkantilisme</b>, membiayainya melalui <b>syarikat saham bersama</b>, dan mengisinya dengan buruh paksaan. Hasilnya ialah ekonomi global sebenar yang pertama, yang disatukan oleh perak Amerika dan perdagangan hamba Atlantik.</p>
      <p><b>Merkantilisme</b> berpendapat bahawa kuasa sesebuah negara bergantung pada simpanan emas dan peraknya, maka ia harus mengeksport lebih daripada mengimport, dan tanah jajahan harus membekalkan bahan mentah serta membeli barangan buatan negara induk. Thomas Mun, seorang pengarah Syarikat Hindia Timur Inggeris, merumuskan peraturan itu sebagai “menjual lebih banyak kepada orang asing setiap tahun daripada nilai yang kita gunakan daripada mereka” (<i>England’s Treasure by Foreign Trade</i>, terbit 1664). Negara menyokongnya dengan undang-undang seperti Akta Navigasi England (dari 1651).</p>
      <table class="data">
        <tr><th>syarikat</th><th>diberi piagam</th></tr>
        ${M.COMPANIES.map(c => `<tr><td>${c.name}</td><td>${c.date}</td></tr>`).join('')}
      </table>
      <p><b>Syarikat saham bersama</b> mengumpulkan wang ramai pelabur dan berkongsi risiko pelayaran jauh. <b>VOC</b> mengumpulkan kira-kira ${co('voc').capital}; sahamnya didagangkan di Amsterdam; dan negara Belanda membenarkannya berperang dan membuat perjanjian, membina kubu dan memerintah. Pemerintah menggunakan syarikat sebegini untuk bersaing antara satu sama lain dalam perdagangan global.</p>
      <p><b>Perak.</b> Lombong Sepanyol di Potosí (${M.SILVER_FACTS.potosi}) dan Zacatecas (${M.SILVER_FACTS.zacatecas}) menghasilkan ${M.SILVER_FACTS.americasShare} perak dunia antara 1500 dan 1800 (anggaran berbeza-beza). Ia dibawa ke timur ke Seville dalam armada harta karun, dan ke barat dengan <b>galiun Manila</b> (${M.ROUTES[0].years}) untuk membeli sutera dan porselin China. Permintaan China zaman Ming sangat besar, kerana pembaharuan Cambuk Tunggal (sekitar ${M.SILVER_FACTS.singleWhip}) mewajibkan cukai dibayar dengan perak; sebahagian besar perak dunia berakhir di sana. Di Sepanyol, limpahan perak menyuburkan inflasi.</p>
      <p><b>Sistem Atlantik</b> memindahkan barangan, kekayaan dan pekerja bebas serta tidak bebas, dan mencampurkan bangsa serta budaya Afrika, Amerika dan Eropah. Terasnya ialah <b>ladang</b>: gula, kemudian tembakau, padi dan kapas. Barangan Eropah dibawa ke Afrika Barat untuk ditukar dengan tawanan; <b>Middle Passage</b> membawa tawanan ke benua Amerika; gula, rum dan tembakau dibawa ke Eropah. Kapal Portugal dan Brazil membawa paling banyak: ${n(M.FLAGS[0][1])} daripada ${n(M.EMBARKED_ALL)} orang yang dinaikkan ke kapal, 1501–1875 (anggaran SlaveVoyages).</p>
      <table class="data">
        <tr><th>sistem buruh</th><th>lokasi</th><th>siapa</th></tr>
        ${M.LABOR.map(l => `<tr><td>${l.name}</td><td>${l.where}</td><td>${l.who}</td></tr>`).join('')}
      </table>
      <p>Permintaan terhadap buruh meningkat bersama ekonomi ladang dan lombong. Orang Sepanyol menyesuaikan <b>mit’a</b> Inca; apabila penduduk Orang Asal merosot, penjajah beralih kepada <b>perhambaan harta alih</b> terhadap orang Afrika, status kekal yang diwarisi, tidak seperti kebanyakan bentuk perhambaan terdahulu di Afrika dan tempat lain. Percampuran itu melahirkan budaya baharu: bahasa kreol, agama Kristian yang bercampur dengan kepercayaan Afrika dan Orang Asal, pemujaan Perawan Guadalupe.</p>
      <p>Rajah ini: ${red('red')} laluan perak (galiun dan armada harta karun, dengan jongkong diteruskan ke China), ${blue('blue')} laluan perdagangan hamba, kelabu kapal VOC di laluan Tanjung.</p>`,
    cam: GLOBE, lit: 'galleon', look: { voy: 0, ex: 0, trade: 1 }, scene: 'trade',
    fig: "Laluan ekonomi global",
  },
  {
    kicker: '4.6', title: "Cabaran dalaman dan luaran terhadap kuasa negara dari 1450 hingga 1750", sub: "pemberontakan, penentangan dan persaingan",
    body: `
      <p class="lede">Apabila negara berkembang dan menjadi lebih berpusat, ia menghadapi penentangan dari dalam, daripada golongan elit tempatan, petani, Kosak, Orang Asal dan golongan hamba, dan berperang dengan pesaing di luar, sering kali merebut agama, tanah dan perdagangan.</p>
      <table class="data">
        <tr><th>cabaran</th><th>tahun</th><th>menentang</th></tr>
        ${M.REVOLTS.map(r => `<tr><td>${r.name}</td><td>${r.a}–${r.b}</td><td>${r.against}</td></tr>`).join('')}
      </table>
      <p><b>Golongan elit dan petani.</b> Di Perancis, bangsawan dan Parlement Paris bangkit menentang cukai dan pemusatan kuasa oleh mahkota dalam <b>Fronde</b> (1648–1653); Louis XIV yang masih muda tidak pernah melupakannya dan menjinakkan bangsawan di Versailles. Di Rusia, <b>Stenka Razin</b> dari kalangan Kosak memimpin Kosak dan petani menyusuri Sungai Volga (1670–1671); di Ukraine, Kosak <b>Bohdan Khmelnytsky</b> memisahkan diri daripada Poland–Lithuania (1648). Di China, pemberontak <b>Li Zicheng</b> menawan Beijing pada 1644, dan orang Manchu yang menyusul masuk menubuhkan Qing. Di India, <b>Maratha</b> di bawah Shivaji mengukir sebuah negara dan memerangi Mughal selama beberapa dekad.</p>
      <p><b>Menentang pemerintahan penjajah.</b> <b>Ratu Nzinga</b> dari Ndongo dan Matamba menentang orang Portugis di Angola selama kira-kira empat puluh tahun, melalui perang dan perikatan (dengan Belanda, 1641–1648). Di New England, <b>Perang Metacom</b> (1675–1676) ialah perang paling dahsyat pada zaman penjajahan di sana. Di New Mexico, <b>Pemberontakan Pueblo</b> (1680), yang diketuai Popé, menghalau orang Sepanyol selama dua belas tahun. Orang yang diperhamba melarikan diri untuk membentuk komuniti <b>maroon</b>: <b>Palmares</b> di Brazil bertahan sepanjang kebanyakan 1600-an, dan Maroon Jamaica memperoleh perjanjian pada 1739.</p>
      <p><b>Persaingan antara negara.</b> Uthmaniyah Sunni dan Safawi Syiah berperang lebih seabad, dari <b>Chaldiran</b> (1514) hingga Perjanjian Zuhab (1639); Mughal dan Safawi berperang merebut Kandahar. <b>Toyotomi Hideyoshi</b> dari Jepun menyerang Korea (1592–1598) dan dihalau oleh Korea dan China zaman Ming. Di Eropah, <b>Perang Tiga Puluh Tahun</b> (1618–1648) dan Perang Inggeris–Belanda berlaku kerana agama, kuasa dan perdagangan; Belanda memerangi Portugal untuk merebut pos mereka di seluruh dunia.</p>
      <p>Rajah ini: tahun ${M.CHAL.from}–${M.CHAL.to}, ${red('red')} pemberontakan dan penentangan di atas garisan, ${blue('blue')} peperangan antara negara di bawah, masing-masing dilukis apabila tahun sampai kepadanya.</p>`,
    cam: { target: [ST.chal - 0.8, 5.6, 0], az: 0, el: 6, dist: 64 }, lit: 'revolts', look: { voy: 0, ex: 0, trade: 0 }, scene: 'chal',
    fig: "Cabaran terhadap kuasa negara",
  },
  {
    kicker: '4.7', title: "Perubahan hierarki sosial dari 1450 hingga 1750", sub: "minoriti pemerintah, rakyat berguna, hierarki baharu",
    body: `
      <p class="lede">Banyak negara memerintah rakyat yang berlainan agama dan etnik. Mereka menggunakan sumbangan ekonomi kumpulan ini sambil menghadkan keupayaan mereka mencabar kuasa negara, dan hierarki baharu tumbuh di tanah jajahan dan di Afrika.</p>
      <table class="data">
        <tr><th>negara</th><th>pemerintah</th><th>digunakan, tetapi ditekan</th><th>majoriti</th></tr>
        ${M.PYRAMIDS.map(p => `<tr><td>${p.name}</td><td>${p.tiers[2].name}</td><td>${p.tiers[1].name}</td><td>${p.tiers[0].name}</td></tr>`).join('')}
      </table>
      <p><b>China zaman Qing.</b> Orang Manchu ialah minoriti kecil, ${M.MANCHU.share} daripada penduduk (anggaran berbeza-beza). Mereka mengekalkan peperiksaan Konfusianisme dan pegawai Han, tetapi memadankan orang Manchu dengan orang Han di puncak kerajaan, mengekalkan tentera panji sebagai orang Manchu, dan mewajibkan lelaki Han memakai tocang Manchu dengan ancaman hukuman mati.</p>
      <p><b>Empayar Uthmaniyah.</b> Rakyat Kristian dan Yahudi diatur dalam komuniti agama (kemudian dipanggil <b>millet</b>) yang menjalankan undang-undang dan ibadat sendiri serta membayar cukai <i>jizyah</i>; orang Yahudi yang diusir dari Sepanyol pada 1492 disambut baik, dan pedagang serta jurubank Yunani, Armenia dan Yahudi makmur. Melalui <b>devshirme</b> negara mengambil budak lelaki Kristian, mengislamkan dan melatih mereka sebagai janisari dan pegawai yang hanya setia kepada sultan.</p>
      <p><b>Mughal.</b> Akbar memansuhkan <i>jizyah</i> ke atas bukan Muslim (1564) dan membawa bangsawan Rajput Hindu ke dalam perkhidmatannya; Aurangzeb mengenakannya semula (1679), mencetuskan penentangan.</p>
      <p><b>Rusia dan Eropah.</b> Rusia mengikat petaninya kepada tanah sebagai <b>serf</b> (kanun undang-undang 1649) dan bangsawannya kepada perkhidmatan negara. Di Eropah Barat, <b>gentri</b> dan pedagang bandar menjadi lebih kaya dan berkuasa apabila perdagangan berkembang.</p>
      <p><b>Tanah jajahan.</b> Amerika Sepanyol menyusun rakyat mengikut kelahiran dan keturunan (sistem <b>casta</b>): <b>peninsulare</b> yang lahir di Sepanyol memegang jawatan tertinggi; <b>criollo</b>, orang Sepanyol yang lahir di benua Amerika, sering kaya tetapi kebanyakannya ditempatkan di bawah mereka; kemudian orang berketurunan campuran (mestizo, mulatto), Orang Asal dan golongan hamba.</p>
      <p><b>Afrika.</b> Perdagangan hamba mengambil lebih ramai lelaki daripada wanita (kira-kira dua daripada setiap tiga tawanan ialah lelaki; anggaran berbeza-beza), menyebabkan sebahagian Afrika Barat dan Tengah mempunyai lebih ramai wanita daripada lelaki, yang mengubah keluarga dan pekerjaan; dan ia memperkaya negara serta pedagang yang menjual tawanan.</p>
      <p>Rajah ini: setiap negara sebagai piramid berundak, ${red('red')} pemerintah, ${blue('blue')} kumpulan yang digunakan tetapi ditekan, kertas majoriti. Satu daripada pangkat tengah sentiasa cuba mencapai puncak.</p>`,
    cam: { target: [ST.hier, 1.0, 0.3], az: 0, el: 22, dist: 52 }, lit: 'qing', look: { voy: 0, ex: 0, trade: 0 }, scene: 'hier',
    fig: "Tiga hierarki",
  },
  {
    kicker: '4.8', title: "Kesinambungan dan perubahan dari 1450 hingga 1750", sub: "apa yang diubah oleh lautan, dan apa yang tidak",
    body: `
      <p class="lede">Kesinambungan dan perubahan dari semasa ke semasa bermaksud menyatakan apa yang kekal sama, apa yang berubah, dan mengapa. Antara 1450 dan 1750, lautan menghubungkan dunia dengan cara yang tidak pernah berlaku sebelumnya, sementara di darat banyak perkara berjalan seperti dahulu.</p>
      <table class="data">
        <tr><th></th><th>perubahan</th><th>kesinambungan</th></tr>
        <tr><td>perdagangan</td><td>rangkaian global merentasi lautan, disatukan oleh perak Amerika; syarikat saham bersama</td><td>perdagangan Lautan Hindi, Jalan Sutera dan merentasi Sahara diteruskan; barangan Asia masih paling dikehendaki</td></tr>
        <tr><td>empayar</td><td>empayar maritim baharu berupa pos perdagangan dan tanah jajahan</td><td>empayar daratan yang besar kekal sebagai negara terkuat di darat</td></tr>
        <tr><td>buruh</td><td>perdagangan hamba Atlantik meningkat kepada berjuta-juta; perhambaan harta alih berasaskan kaum</td><td>buruh paksaan (sistem serf, buruh ufti, perhambaan) sudah lama wujud</td></tr>
        <tr><td>manusia dan makanan</td><td>Pertukaran Columbus: penduduk Orang Asal runtuh; tanaman baharu memberi makan Afro-Eurasia</td><td>kebanyakan orang di mana-mana masih bertani</td></tr>
        <tr><td>kepercayaan</td><td>agama Kristian tersebar ke benua Amerika dan sebahagian Asia serta Afrika</td><td>sinkretisme: kepercayaan lama bercampur</td></tr>
      </table>
      <table class="data">
        <tr><th>tahun</th><th>hamba Afrika dinaikkan ke kapal</th></tr>
        ${Q.map(([a, b, k]) => `<tr><td>${a}–${b}</td><td>${n(k)}</td></tr>`).join('')}
        <tr><td>1501–1750</td><td>${n(M.EMBARKED_SUM)}</td></tr>
      </table>
      <p>(Anggaran SlaveVoyages.) Suku abad 1726–1750 menyaksikan kira-kira ${RATIO} kali ganda lebih ramai orang dibawa pergi berbanding 1501–1525; secara keseluruhan, kira-kira ${n(M.EMBARKED_ALL)} dinaikkan ke kapal menjelang 1875.</p>
      <p><b>Mengapa berubah?</b> Teknologi baharu dan persaingan negara menghantar orang Eropah merentasi lautan; Pertukaran Columbus mengosongkan benua Amerika daripada penduduknya dan memenuhinya dengan tanaman kontan; merkantilisme dan pembiayaan saham bersama mengatur perdagangan itu. <b>Mengapa berterusan?</b> Di Asia dan Afrika, orang Eropah bertemu negara yang cukup kuat untuk menahan mereka di pantai, dan kebanyakan penduduk dunia hidup dengan bertani, di bawah pemerintah yang kuasanya bergantung pada tanah.</p>
      <p>Rajah ini: ${red('red')} perdagangan hamba setiap suku abad; di bawah garisan hayat negara, kelabu empayar daratan (kesinambungan), ${blue('blue')} empayar maritim dan syarikat (perubahan).</p>`,
    cam: { target: [ST.cc, 6.0, 0], az: 0, el: 6, dist: 76 }, lit: 'embarked', look: { voy: 0, ex: 0, trade: 0 }, scene: 'cc',
    fig: "Apa yang berubah, apa yang kekal",
  },
];

const ruleFacts = h => s => { const y = M.coverYear(s.c), r = M.RULE.filter(x => M.HUE[x.pow] === h && x.d0 <= y && x.d0 > 1450).map(x => x.name); return [['year', `${Math.round(y)}`], ['latest', r.length ? r[r.length - 1] : '—']]; };
const voyFact = v => () => [['for', v.pow], ['when', v.years], ['what', v.what]];
const routeFact = k => s => [['now', M.legOf(k, s.c)]];
const postFact = pows => s => { const y = M.postYear(s.c); return [['year', `${Math.round(y)}`], ["pos yang dikuasai", `${M.postsHeld(y, pows)}`]]; };

export const PLATES = {
  iberia: { text: "Pos Portugal dari Elmina ke Macau dan tanah jajahannya di Brazil; empayar Sepanyol di Amerika dan Filipina. Wilayah dan tarikh adalah anggaran.", facts: ruleFacts('red') },
  north: { text: "Belanda, England dan Perancis: lewat tiba di benua Amerika dan Asia, mereka membina tanah jajahan dan pos syarikat dari 1600 dan seterusnya, selalunya dengan merampas pos Portugal.", facts: ruleFacts('blue') },
  land: { text: "Empayar daratan: Uthmaniyah, Parsi Safawi, Mughal, China zaman Ming dan Qing, Jepun zaman Tokugawa, dan Rusia, yang menyeberangi Siberia hingga ke Pasifik menjelang 1647.", facts: ruleFacts('dark') },
  hubs: { text: "Pusat ekonomi dunia baharu: kubu, kilang dagangan dan ibu negara, masing-masing timbul pada tahun ia ditubuhkan atau ditawan.", facts: () => M.HUBS.slice(0, 5).map(h => [h.name, `${h.y}`]) },
  ...Object.fromEntries(M.VOY.map(v => [v.key, { text: `${v.who}, untuk ${v.pow}, ${v.years}: ${v.what}.`, facts: voyFact(v) }])),
  toworld: { text: "Tanaman Amerika dibawa ke Eropah, Afrika dan Asia: makanan ruji yang tumbuh di tempat gandum dan padi kurang berjaya, dan memberi makan penduduk yang bertambah.", facts: s => { const e = M.exNow(s.c); return [['crossing', e && e.to === 'ow' ? e.name : '—'], ['staples', "kentang, jagung, ubi kayu, keledek"]]; } },
  toamericas: { text: "Penyakit, ternakan dan tanaman Dunia Lama dibawa ke benua Amerika, serta tanaman dan pengetahuan Afrika yang dibawa oleh golongan hamba.", facts: s => { const e = M.exNow(s.c); return [['crossing', e && e.to === 'am' ? e.name : '—'], ['deadliest', "cacar, campak"]]; } },
  galleon: { text: "Galiun Manila: sekali atau dua kali setahun dari Acapulco ke Manila dengan perak, pulang dengan sutera dan porselin yang dibeli daripada pedagang China.", facts: routeFact('galleon') },
  fleet: { text: "Armada harta karun Sepanyol: perak dari Veracruz (dan, melalui Panama, dari Peru) ke Seville, pulang melalui Havana dan Arus Teluk.", facts: routeFact('fleet') },
  triangle: { text: "“Segi tiga” Atlantik: barangan ke Afrika Barat, hamba Afrika merentasi Middle Passage, hasil ladang ke Eropah.", facts: routeFact('triangle') },
  southatl: { text: "Laluan Atlantik Selatan: pedagang Brazil berdagang terus dengan Angola, salah satu aliran terbesar dalam perdagangan hamba.", facts: routeFact('southatl') },
  voc: { text: "Kapal VOC: Amsterdam ke Batavia melalui Tanjung, dengan perak keluar dan rempah serta tekstil pulang.", facts: routeFact('voc') },
  silver: { text: "Perak dari Potosí dan Mexico: ke timur ke Seville, ke barat ke Manila, dan seterusnya ke China, yang cukainya dibayar dengan perak.", facts: () => [["Potosí", `${M.SILVER_FACTS.potosi}`], ["Cambuk Tunggal", `about ${M.SILVER_FACTS.singleWhip}`]] },
  caravel: { text: `Karavel: ${M.SHIPS[0].text}. Orang Portugis menjelajah pantai Afrika dengannya.`, facts: () => [['sails', "lateen (segi tiga)"], ['used', M.SHIPS[0].when]] },
  carrack: { text: `Karak: ${M.SHIPS[1].text}. Kapal da Gama dan armada India Portugal ialah karak.`, facts: () => [['sails', "segi empat, dengan lateen di buritan"], ['used', M.SHIPS[1].when]] },
  fluyt: { text: `Fluyt: ${M.SHIPS[2].text}. Ia membawa perdagangan Belanda pada 1600-an.`, facts: () => [['built', M.SHIPS[2].when], ['crew', "kecil untuk kargonya"]] },
  astrolabe: { text: "Astrolab pelaut: gantung, putar alidad ke arah matahari tengah hari, baca ketinggiannya. Pada ekuinoks, latitud = 90° − ketinggian itu.", facts: s => { const l = M.techLat(s.c); return [['latitude', M.latText(l)], ["matahari tengah hari", `${M.sunAlt(l).toFixed(1)}°`]]; } },
  compass: { text: "Kompas magnet, ciptaan China: jarum bermagnet yang menunjuk ke utara, dalam apa jua cuaca.", facts: () => [['from', M.ORIGINS[0].from]] },
  latitude: { text: "Latitud karavel, dari Lisbon ke Tanjung Harapan dan kembali.", facts: s => [['latitude', M.latText(M.techLat(s.c))]] },
  ptposts: { text: "Pos Portugis dan Sepanyol: kubu di titik sempit perdagangan Asia, dan Manila untuk galiun. Yang dirampas pihak lain tenggelam.", facts: postFact(['pt', 'es']) },
  nlposts: { text: "Pos syarikat: Belanda dari 1605, Inggeris dari 1613, Perancis dari 1674.", facts: postFact(['nl', 'en', 'fr']) },
  fleets: { text: "Carreira da Índia Portugal (Lisbon ke Goa) dan kapal VOC ke Batavia, kedua-duanya mengelilingi Tanjung.", facts: () => [['Lisbon–Goa', "kira-kira enam bulan setiap hala"], ['VOC', 'Amsterdam–Batavia']] },
  ...Object.fromEntries(M.STATES.map(st => [st.key, { text: `${st.name}: ${st.sub}.`, facts: () => st.key === 'japan' ? [['edicts', M.JAPAN.edicts.join('–')], ["Belanda di Dejima", `${M.JAPAN.dejima}`]] : st.key === 'china' ? [["larangan laut dilonggarkan", `${M.CHINA.haijinLifted}`], ["pelabuhan Qing dibuka", `${M.CHINA.kangxiOpen}`]] : [['from', st.d0 > 1450 ? `about ${st.d0}` : "sebelum 1450"]] }])),
  revolts: { text: "Pemberontakan dan penentangan di dalam negara dan terhadap pemerintahan penjajah, 1450–1750.", facts: s => { const y = M.chalYear(s.c), on = M.chalNow(y).filter(e => M.REVOLTS.includes(e)); return [['year', `${Math.round(y)}`], ['now', on.length ? on.map(e => e.name).join(', ') : '—']]; } },
  wars: { text: "Peperangan antara negara: persaingan Uthmaniyah–Safawi, Perang Imjin, perang agama dan perdagangan Eropah.", facts: s => { const y = M.chalYear(s.c), on = M.chalNow(y).filter(e => M.WARS.includes(e)); return [['year', `${Math.round(y)}`], ['now', on.length ? on.map(e => e.name).join(', ') : '—']]; } },
  ...Object.fromEntries(M.PYRAMIDS.map(p => [p.key, { text: `${p.name}: ${p.tiers.slice().reverse().map(t => t.name).join('; ')}.`, facts: () => p.tiers.slice().reverse().map((t, i) => [['rulers', "digunakan, ditekan", "majoriti"][i], t.short]) }])),
  embarked: { text: "Hamba Afrika dinaikkan ke kapal untuk benua Amerika, setiap suku abad (anggaran SlaveVoyages).", facts: s => { const r = M.embarkedIn(M.ccYear(s.c)); return [['1501–1750', n(M.EMBARKED_SUM)], ['now', r ? `${r[0]}–${r[1]}: ${n(r[2])}` : '—']]; } },
  landrows: { text: "Empayar daratan: kebanyakannya diasaskan sebelum atau pada awal zaman itu dan bertahan melepasinya.", facts: () => M.DYNASTIES.filter(d => d.kind === 'land').map(d => [d.name, `${d.a}–${d.b}`]) },
  searows: { text: "Empayar maritim dan syarikat: baharu pada zaman itu.", facts: () => M.DYNASTIES.filter(d => d.kind === 'sea').map(d => [d.name, `${d.a}–${d.b}`]) },
};
