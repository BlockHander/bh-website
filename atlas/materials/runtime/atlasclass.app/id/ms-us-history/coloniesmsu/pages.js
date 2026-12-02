// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Kickers name the C3 Framework indicator each page teaches; every number comes from model.js.
import * as M from './model.js';
import { ST, EP, AP } from './world.js';

const k = n => n.toLocaleString('en-US');
const list = r => M.inRegion(r).map(c => `${c[0]} (${c[2]})`).join(', ');
const ALL = { ne: 1, mid: 1, ches: 1, south: 1 };

export const PAGES = [
  {
    kicker: "Bab 1", title: "Tiga belas koloni", sub: `${M.COLONIES[0][2]}–${M.COLONIES[12][2]}`,
    body: `
      <p class="lede">Antara ${M.COLONIES[0][2]} dan ${M.COLONIES[12][2]}, Inggris mendirikan tiga belas koloni di sepanjang pesisir Atlantik Amerika Utara.</p>
      <p>Dalam gambar ini tahun berjalan dari ${M.FOUND.y0} sampai ${M.FOUND.y1}. Setiap koloni muncul ketika didirikan, dan sebuah pin menandai kota pertamanya. Koloni-koloni digambar dengan garis negara bagian masa kini, jadi Maine menjadi bagian dari Massachusetts dan Virginia Barat bagian dari Virginia, seperti pada masa itu.</p>
      <p>Tanah itu tidak kosong. Jutaan orang Indian Amerika tinggal di Amerika Utara, dalam ratusan bangsa, dan koloni-koloni tumbuh di tanah kelahiran mereka, lewat perdagangan, perjanjian, dan perang.</p>
      <p>Para sejarawan mengelompokkan koloni-koloni itu ke dalam wilayah. Masing-masing punya tanah, iklim, penduduk, dan cara mencari nafkah sendiri:</p>
      <ul class="rules">
        <li><b>New England:</b> ${list('ne')}.</li>
        <li><b>Koloni-Koloni Tengah:</b> ${list('mid')}.</li>
        <li><b>Koloni-Koloni Selatan:</b> Chesapeake, ${list('ches')}; dan lebih ke selatan, ${list('south')}.</li>
      </ul>`,
    cam: { target: EP(-77.5, 38.5), az: 0, el: 60, dist: 70 }, lit: 'ches', look: ALL, scene: 'map',
    fig: "Tiga belas koloni, didirikan",
  },
  {
    kicker: '1.1', title: "Jamestown dan Chesapeake", sub: "tembakau, majelis pertama, dan perbudakan",
    body: `
      <p class="lede">Koloni Inggris pertama yang bertahan adalah Jamestown, Virginia, yang didirikan pada Mei ${M.JAMES.year}.</p>
      <p>${M.JAMES.settlers} pria dan anak laki-laki mendarat. Mereka datang untuk mencari emas dan menjadi kaya, bukan untuk bertani. Banyak yang mati karena penyakit dan kelaparan, dan koloni itu hanya bertahan pada tahun-tahun pertamanya berkat makanan yang ditukar, atau diambil, dari bangsa Powhatan.</p>
      <p><b>Tembakau</b> menyelamatkannya. John Rolfe mengirim hasil panen pertamanya pada ${M.JAMES.tobacco}, dan tembakau laku keras di Inggris. Para pemilik perkebunan menginginkan lebih banyak tanah dan lebih banyak pekerja. Pada awalnya kebanyakan pekerja adalah <b>pelayan kontrak</b> (indentured servants), yang bekerja selama beberapa tahun untuk membayar ongkos perjalanan mereka.</p>
      <p>${M.JAMES.burgesses} adalah titik balik dalam dua hal:</p>
      <ul class="rules">
        <li><b>House of Burgesses</b> bersidang, majelis terpilih pertama di koloni-koloni Inggris. Pemerintahan sendiri dimulai di sini.</li>
        <li>Orang Afrika pertama yang tercatat tiba di Virginia milik Inggris. Selama beberapa dekade berikutnya, perbudakan menjadi hukum, dan orang Afrika yang diperbudak menggantikan para pelayan sebagai pekerja utama di perkebunan-perkebunan Chesapeake.</li>
      </ul>
      <p>Maryland, yang didirikan pada ${M.COLONIES[3][2]}, adalah tempat perlindungan bagi umat Katolik Inggris. Undang-Undang Toleransinya pada 1649 melindungi ibadah semua umat Kristen.</p>`,
    cam: { target: EP(-77.5, 38), az: 0, el: 58, dist: 44 }, lit: 'ches', look: { ches: 1 }, scene: 'map',
    fig: "Chesapeake: Virginia dan Maryland",
  },
  {
    kicker: '1.2', title: "New England", sub: "Kaum Pilgrim, kaum Puritan, dan pertemuan kota",
    body: `
      <p class="lede">New England dihuni oleh keluarga-keluarga yang datang karena alasan agama.</p>
      <p><b>Kaum Pilgrim</b> ingin memisahkan diri dari Gereja Inggris. Pada ${M.NE.compact}, ${M.NE.passengers} penumpang berlayar dengan kapal <i>Mayflower</i>. Sebelum mendarat di Plymouth, ${M.NE.signers} pria menandatangani <b>Mayflower Compact</b>, sebuah kesepakatan untuk membuat hukum yang adil dan menaatinya. Ini contoh awal orang-orang yang sepakat untuk memerintah diri sendiri.</p>
      <p><b>Kaum Puritan</b> ingin memurnikan gereja dari dalam. Mulai ${M.NE.bay}, ribuan orang menetap di Koloni Teluk Massachusetts. Setiap kota mengurus urusannya sendiri dalam sebuah <b>pertemuan kota</b> (town meeting), dan kota-kota membangun sekolah supaya anak-anak bisa membaca Alkitab. Harvard College dibuka pada ${M.NE.harvard}.</p>
      <p>Tidak semua orang setuju dengan para pemimpin Puritan. <b>Roger Williams</b> diasingkan dan mendirikan Providence, Rhode Island, pada ${M.COLONIES[5][2]}, tempat gereja dan pemerintah dipisahkan. Anne Hutchinson juga diasingkan.</p>
      <p>Tanahnya berbatu dan musim dinginnya panjang, sehingga orang New England hidup dari pertanian kecil, perikanan, kayu, pembuatan kapal, dan perdagangan.</p>`,
    cam: { target: EP(-71.5, 43), az: 0, el: 58, dist: 40 }, lit: 'ne', look: { ne: 1 }, scene: 'map',
    fig: "New England",
  },
  {
    kicker: '1.3', title: "Koloni-Koloni Tengah", sub: "banyak bangsa, banyak keyakinan, banyak gandum",
    body: `
      <p class="lede">Koloni-Koloni Tengah adalah yang paling beragam dari ketiga wilayah.</p>
      <p>Bangsa Belanda mendirikan New Netherland di Sungai Hudson. Ketika Inggris merebutnya pada ${M.MID.taken}, wilayah itu menjadi New York dan New Jersey. Bangsa Swedia telah menetap di Delaware. Orang Jerman, Scots-Irish, Belanda, Inggris, dan Afrika, yang merdeka maupun yang diperbudak, hidup berdampingan.</p>
      <p><b>William Penn</b>, seorang Quaker, menerima Pennsylvania pada ${M.MID.penn}. Ia menyebutnya “percobaan suci”: pemukim dari agama apa pun diterima, dan Penn membeli tanah dari bangsa Lenape lewat perjanjian. Philadelphia menjadi kota terbesar di koloni-koloni itu.</p>
      <p>Tanah yang subur dan iklim yang lebih sejuk menjadikan wilayah itu <b>lumbung pangan</b> koloni-koloni. Para petani menanam gandum dan jagung dan mengirim tepung dari New York dan Philadelphia.</p>
      <table class="data">
        <tr><th>wilayah</th><th>tanah dan iklim</th><th>cara orang mencari nafkah</th></tr>
        <tr><td>New England</td><td>tanah berbatu, musim dingin yang keras</td><td>pertanian kecil, perikanan, kapal, perdagangan</td></tr>
        <tr><td>Tengah</td><td>tanah subur, lebih sejuk</td><td>gandum dan biji-bijian lain, perdagangan</td></tr>
        <tr><td>Selatan</td><td>tanah subur, musim panas panjang dan hangat</td><td>perkebunan tembakau, beras, dan nila</td></tr>
      </table>`,
    cam: { target: EP(-75.5, 41), az: 0, el: 58, dist: 40 }, lit: 'mid', look: { mid: 1 }, scene: 'map',
    fig: "Koloni-Koloni Tengah",
  },
  {
    kicker: '1.4', title: "Koloni-Koloni Selatan", sub: "perkebunan dan tenaga kerja budak",
    body: `
      <p class="lede">Di Selatan, iklim hangat dan musim tanam yang panjang membuat <b>perkebunan</b> menguntungkan.</p>
      <p>Carolina diberi piagam pada ${M.COLONIES[7][2]}. Di Carolina Selatan, para pemilik perkebunan menanam <b>beras</b> dan <b>nila</b> (pewarna biru) dengan tenaga orang Afrika yang diperbudak, banyak di antaranya sudah tahu cara menanam beras di Afrika Barat. Pada awal 1700-an, jumlah orang yang diperbudak melebihi jumlah kolonis merdeka di sana. Pada 1739, dalam Pemberontakan Stono, orang-orang yang diperbudak bangkit dan berbaris ke selatan menuju kebebasan di Florida milik Spanyol sebelum akhirnya dihentikan.</p>
      <p><b>Georgia</b>, koloni terakhir, diberi piagam pada ${M.COLONIES[12][2]}. James Oglethorpe merencanakannya sebagai awal baru bagi orang Inggris yang miskin dan sebagai penyangga antara Carolina Selatan dan Florida milik Spanyol. Pada awalnya perbudakan dilarang, lalu diizinkan pada 1751.</p>
      <p>Perbudakan sah di ketiga belas koloni. Tetapi perbudakan menjadi dasar ekonomi Selatan, dan orang terkaya di wilayah itu adalah pemilik perkebunan yang punya banyak pekerja budak.</p>`,
    cam: { target: EP(-80.5, 34), az: 0, el: 58, dist: 46 }, lit: 'south', look: { south: 1 }, scene: 'map',
    fig: "Carolina dan Georgia",
  },
  {
    kicker: '1.5', title: "Middle Passage", sub: "perdagangan budak Atlantik",
    body: `
      <p class="lede">Orang Afrika yang diperbudak dibawa menyeberangi Atlantik lewat <b>Jalur Tengah</b> (Middle Passage), etape tengah dari perdagangan segitiga.</p>
      <p>Dari ${M.SLAVE.from} sampai ${M.SLAVE.to}, sekitar ${M.SLAVE.embarked} juta orang Afrika dipaksa naik ke kapal budak. Sekitar ${M.SLAVE.landed} juta selamat dalam pelayaran; sekitar ${M.pctLost()}% mati di laut, karena penyakit, kelaparan, dan kekejaman di palka yang sesak.</p>
      <p>Sebagian besar dibawa ke Karibia dan Brasil. Sekitar ${k(M.SLAVE.mainland)} dibawa langsung ke daratan Amerika Utara. Di sana, jumlah orang yang diperbudak bertambah terutama lewat kelahiran, dan perbudakan diwariskan dari orang tua kepada anak.</p>
      <p>Orang Afrika yang diperbudak menjaga bagian-bagian budayanya tetap hidup: musik, makanan, cerita, dan keyakinan. Mereka melawan dengan bekerja lambat, melarikan diri, dan kadang-kadang memberontak.</p>
      <p>Rute merah adalah Jalur Tengah, dari Afrika Barat ke Hindia Barat.</p>`,
    cam: { target: AP(-38, 26), az: 0, el: 58, dist: 82 }, lit: 'passage', look: {}, scene: 'trade',
    fig: "Middle Passage",
  },
  {
    kicker: '1.6', title: "Perdagangan dan pemerintahan sendiri", sub: "merkantilisme, dan koloni-koloni yang mengurus urusannya sendiri",
    body: `
      <p class="lede">Inggris percaya bahwa koloni ada untuk membuat negara induknya kaya.</p>
      <p>Gagasan ini disebut <b>merkantilisme</b>. Koloni mengirim bahan mentah (tembakau, beras, bulu binatang, kayu) ke Inggris, dan membeli barang buatan pabrik Inggris (kain, perkakas). <b>Undang-Undang Navigasi</b> (Navigation Acts), mulai 1651, menetapkan bahwa banyak barang koloni hanya boleh dikirim ke Inggris, dengan kapal Inggris atau kapal koloni.</p>
      <p>Para pedagang New England juga berlayar dalam <b>perdagangan segitiga</b>: rum ke Afrika Barat, orang Afrika yang diperbudak ke Hindia Barat, dan gula serta molase kembali ke New England untuk membuat lebih banyak rum.</p>
      <p>Inggris jauh, dan sering kali tidak menegakkan hukum dagangnya dengan ketat. Para sejarawan menyebutnya <b>pembiaran yang menguntungkan</b> (salutary neglect). Sementara itu setiap koloni memilih sebuah <b>majelis</b> yang membuat undang-undang dan menyetujui pajak, seperti House of Burgesses dan pertemuan kota di New England. Hanya sebagian kolonis yang boleh memilih, biasanya pria kulit putih yang memiliki tanah. Meskipun begitu, para kolonis terbiasa memerintah diri sendiri, dan kebiasaan itu penting ketika Inggris berusaha memperketat kendalinya.</p>`,
    cam: { target: AP(-40, 32), az: 0, el: 58, dist: 86 }, lit: 'england', look: {}, scene: 'trade',
    fig: "Jalur perdagangan koloni-koloni",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const reg = r => ({ text: `${M.REGIONS[r][0].toUpperCase()}${M.REGIONS[r].slice(1)}: ${M.inRegion(r).map(c => c[0]).join(', ')}.`, facts: s => M.inRegion(r).map(c => [c[0], M.foundYear(s.c) >= c[2] ? `founded ${c[2]}` : `belum (${c[2]})`]) });
export const PLATES = {
  land: { text: "Pesisir Atlantik Amerika Utara, sebagai relief kertas. Koloni-koloni digambar dengan garis negara bagian masa kini.", facts: s => [['year', `${Math.floor(M.foundYear(s.c))}`], ["koloni didirikan", `${M.foundedBy(M.foundYear(s.c))} dari 13`]] },
  ne: reg('ne'), mid: reg('mid'), ches: reg('ches'), south: reg('south'),
  atlantic: { text: "Dunia Atlantik: koloni-koloni berdagang dengan Inggris, Hindia Barat, dan Afrika Barat.", facts: () => [] },
  passage: { text: "Jalur Tengah (Middle Passage): orang Afrika yang diperbudak dibawa dari Afrika Barat ke benua Amerika.", facts: () => [["dipaksa naik kapal, 1501–1866", `sekitar ${M.SLAVE.embarked} juta`], ["selamat dalam pelayaran", `sekitar ${M.SLAVE.landed} juta`], ["ke daratan Amerika Utara", `about ${k(M.SLAVE.mainland)}`]] },
  triangle: { text: "Perdagangan segitiga: rum ke Afrika, orang yang diperbudak ke Hindia Barat, molase ke New England.", facts: s => [["etape yang sedang berlayar", `${M.legOn(s.c)} dari 3`]] },
  england: { text: "Merkantilisme: bahan mentah ke Inggris, barang buatan pabrik kembali ke koloni-koloni.", facts: () => [["ke Inggris", "tembakau, beras, bulu binatang, kayu"], ["ke koloni-koloni", "kain, perkakas, barang lain"]] },
};
