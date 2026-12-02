// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every date and number comes from model.js.
import * as M from './model.js';
import { ST, camAt } from './world.js';

const bce = M.bce;
const red = s => `<span style="color:var(--red)">${s}</span>`, blue = s => `<span style="color:var(--blue)">${s}</span>`;

export const PAGES = [
  {
    kicker: "Bab 2", title: "Mesopotamia", sub: "tanah di antara sungai-sungai",
    body: `
      <p class="lede">Kota-kota pertama di dunia tumbuh di Mesopotamia, nama yang dalam bahasa Yunani berarti “tanah di antara sungai-sungai”. Sungai-sungai itu adalah ${blue("Tigris dan Efrat")}, di wilayah yang kini disebut Irak.</p>
      <p>Mesopotamia terletak di ujung timur ${red("Bulan Sabit Subur")}, lengkungan tanah pertanian yang subur dari Teluk Persia hingga pantai Laut Tengah. Pertanian dimulai di sini, dan pada sekitar ${bce(-3500)} desa-desa petani di selatan, sebuah negeri bernama <b>Sumer</b>, telah tumbuh menjadi kota-kota.</p>
      <p>Dalam bab ini: bagaimana orang bertani di tanah yang kering, seperti apa kehidupan di kota-kota Sumer, penemuan tulisan, serta kekaisaran dan hukum yang menyusul.</p>`,
    cam: { target: camAt(42, 32), az: 0, el: 62, dist: 54 }, lit: 'crescent', look: { emp: 0 }, scene: 'map',
    fig: "Bulan Sabit Subur",
  },
  {
    kicker: '2.1', title: "Tanah di antara sungai-sungai", sub: "banjir, lumpur subur, dan irigasi",
    body: `
      <p class="lede">Mesopotamia selatan hanya mendapat sedikit hujan. Musim panasnya terik dan kering. Namun tanahnya bisa menghasilkan panen yang melimpah, berkat sungai-sungai itu.</p>
      <ul class="rules">
        <li>Setiap musim semi, salju di pegunungan utara mencair, dan sungai-sungai <b>banjir</b>. Banjir itu meninggalkan lapisan lumpur kaya yang disebut <b>lumpur subur</b> (silt), yang membuat tanah menjadi subur.</li>
        <li>Namun banjir sulit diramalkan. Pada beberapa tahun banjirnya terlalu kecil; pada tahun lain banjir menyapu ladang dan desa.</li>
        <li>Maka para petani membangun <b>tanggul</b> (dinding tanah di tepi sungai) untuk menahan banjir, dan menggali <b>kanal irigasi</b> untuk mengalirkan air ke ladang saat dibutuhkan.</li>
      </ul>
      <p>Kanal membutuhkan banyak orang yang bekerja bersama, dan seseorang yang merencanakan pekerjaan, menyelesaikan pertengkaran soal air, dan menjaga kanal bebas dari lumpur. Kebutuhan itu ikut melahirkan para pemimpin dan pemerintahan.</p>
      <p>Pada gambar, sungai banjir dan meninggalkan lumpur; lalu pintu air dibuka dan kanal-kanal mengalirkan ${red('water')} ke ladang.</p>`,
    cam: { target: [ST.canal, 0, 0.8], az: -12, el: 36, dist: 38 }, lit: 'canals', look: { emp: 0 }, scene: 'canal',
    fig: "Setahun di sungai",
  },
  {
    kicker: '2.2', title: "Negara-negara kota Sumer", sub: "tembok, kuil, dan kelas sosial",
    body: `
      <p class="lede">Sumer tidak pernah menjadi satu negara. Ia adalah kumpulan <b>negara-kota</b>: masing-masing berupa sebuah kota beserta tanah pertanian di sekitarnya, dengan penguasa, tentara, dan dewanya sendiri. Uruk, Ur, dan kota-kota lain sering berperang memperebutkan tanah dan air.</p>
      <ul class="rules">
        <li>Tembok tebal dari bata lumpur melindungi setiap kota. Tembok Uruk panjangnya sekitar ${M.URUK_WALL} km.</li>
        <li>Di pusat kota berdiri sebuah <b>ziggurat</b>, kuil raksasa berundak. Orang Sumeria percaya banyak dewa menguasai alam, dan setiap kota memuliakan dewanya sendiri di tempat suci di puncaknya. Ziggurat Ur memiliki alas sekitar ${M.ZIG.base[0]} kali ${M.ZIG.base[1]} meter.</li>
        <li>Para sejarawan menduga pada awalnya para pendeta memimpin banyak kota. Kemudian, para pemimpin perang menjadi raja, dan mengatakan bahwa para dewa telah memilih mereka.</li>
      </ul>
      <table class="data">
        <tr><th>kelas sosial</th><th>yang mereka kerjakan</th></tr>
        ${M.CLASSES.map(([a, b]) => `<tr><td>${a}</td><td>${b}</td></tr>`).join('')}
      </table>`,
    cam: { target: [ST.city + 1.5, 0.6, 0], az: -10, el: 34, dist: 30 }, lit: 'ziggurat', look: { emp: 0 }, scene: 'city',
    fig: "Sebuah negara-kota Sumeria",
  },
  {
    kicker: '2.3', title: "Tulisan dan penemuan", sub: "aksara paku, roda, dan lainnya",
    body: `
      <p class="lede">Bangsa Sumeria menemukan salah satu sistem tulisan pertama di dunia, sekitar ${bce(M.WRITING)}. Awalnya tulisan itu dipakai untuk mencatat: berapa banyak gandum, berapa ekor domba, siapa berutang apa.</p>
      <p>Para penulis yang disebut <b>juru tulis</b> menekankan alang-alang yang dipotong, yaitu stilus, ke tanah liat basah, lalu membiarkan lempengnya mengering keras. Setiap goresan terdiri dari baji, sehingga tulisan ini disebut <b>aksara paku</b> (cuneiform), dari kata Latin untuk “baji”. Juru tulis berlatih bertahun-tahun di sekolah. Lama-kelamaan, aksara paku mencatat hukum, surat, doa, dan cerita, seperti <i>Epic of Gilgamesh</i>, tentang seorang raja Uruk.</p>
      <table class="data">
        <tr><th>penemuan</th><th>kegunaannya</th></tr>
        ${M.INVENTIONS.map(([a, b]) => `<tr><td>${a}</td><td>${b}</td></tr>`).join('')}
      </table>`,
    cam: { target: [ST.tablet - 1.4, 0.4, 1.2], az: 0, el: 40, dist: 20 }, lit: 'newwedge', look: { emp: 0 }, scene: 'tablet',
    fig: "Baji yang ditekan ke tanah liat",
  },
  {
    kicker: '2.4', title: "Kekaisaran pertama", sub: "Sargon dari Akkad dan Hammurabi dari Babilonia",
    body: `
      <p class="lede"><b>Kekaisaran</b> adalah wilayah dengan banyak bangsa dan tempat di bawah satu penguasa. Yang pertama di Mesopotamia dibangun dengan kekerasan.</p>
      <ul class="rules">
        <li><b>Sargon</b>, raja Akkad, menaklukkan negara-negara kota Sumer dan wilayah di utara. Ia memerintah dari sekitar ${bce(M.SARGON.from)} hingga ${bce(M.SARGON.to)} (tahun-tahun ini bersifat tradisional dan tidak pasti). Kekaisaran Akkadia-nya adalah salah satu yang pertama di dunia.</li>
        <li>Kemudian, kota <b>Babilonia</b> bangkit. Rajanya, <b>Hammurabi</b> (memerintah sekitar ${bce(M.HAMMURABI.from)}–${bce(M.HAMMURABI.to)}), menaklukkan sebagian besar Mesopotamia dan menjadikan Babilonia kota dagang yang besar.</li>
      </ul>
      <p>Kekaisaran bangkit dan runtuh berulang kali di tanah datar dan terbuka ini, yang hampir tidak punya penghalang alam untuk menghentikan pasukan. Gambar memperlihatkannya satu per satu, pada ${red('red')}: negara-negara kota Sumer, lalu setiap kekaisaran saat terluas (garis batas disederhanakan).</p>`,
    cam: { target: camAt(41, 32), az: 0, el: 62, dist: 54 }, lit: 'empires', look: { emp: 1 }, scene: 'map',
    fig: "Kekaisaran-kekaisaran Mesopotamia",
  },
  {
    kicker: '2.5', title: "Hukum Hammurabi", sub: "hukum tertulis",
    body: `
      <p class="lede">Hammurabi memerintahkan sekitar ${M.HAMMURABI.laws} hukum diukir pada sebuah tiang batu, yaitu <b>stela</b>, dan dipasang agar orang dapat melihatnya. Stela itu ditemukan pada ${M.HAMMURABI.found} dan kini berada di Museum Louvre di Paris.</p>
      <p>Hukum-hukum itu mengatur perdagangan, pertanian, kehidupan keluarga, cedera, dan kejahatan. Dua di antaranya, dari terjemahan lama:</p>
      <blockquote>Hukum ${M.LAWS[0].n}: “${M.LAWS[0].text}”<br>Hukum ${M.LAWS[2].n}: “${M.LAWS[2].text}”</blockquote>
      <ul class="rules">
        <li>Hukumannya sering keras, dan setimpal dengan kejahatannya: “mata ganti mata.”</li>
        <li>Namun hukuman itu tidak sama untuk semua orang. Melukai seorang bangsawan lebih mahal daripada melukai rakyat biasa atau orang yang diperbudak.</li>
        <li>Karena hukum itu ditulis dan terbuka untuk umum, semua orang bisa mengetahui aturannya, dan para hakim diharapkan mengikutinya. Gagasan itu, pemerintahan berdasarkan hukum tertulis, masih penting sampai sekarang.</li>
      </ul>`,
    cam: { target: [ST.tablet + 4.6, 2.2, 0], az: -8, el: 14, dist: 14 }, lit: 'law', look: { emp: 0 }, scene: 'tablet',
    fig: "Hukum yang diukir pada batu",
  },
  {
    kicker: '2.6', title: "Kekaisaran-kekaisaran berikutnya dan bangsa Fenisia", sub: "Asiria, Babilonia lagi, dan alfabet",
    body: `
      <p class="lede">Selama seribu tahun berikutnya, kekaisaran-kekaisaran baru menguasai Mesopotamia.</p>
      <ul class="rules">
        <li>Bangsa <b>Asiria</b>, dari utara, membangun pasukan yang ditakuti dengan senjata besi, kereta perang, dan mesin pengepung. Dari ibu kota mereka, Niniveh, mereka menguasai wilayah dari Mesopotamia hingga Mesir, sampai musuh-musuh mereka menghancurkan Niniveh pada ${bce(M.NINEVEH)}.</li>
        <li>Babilonia bangkit lagi. Rajanya, <b>Nebukadnezar II</b> (memerintah ${bce(M.NEBU.from)}–${bce(M.NEBU.to)}), membangun kembali kota itu dengan Gerbang Ishtar yang berlapis kaca biru. Pada ${bce(M.CYRUS)}, bangsa Persia di bawah Koresh Agung merebut Babilonia.</li>
      </ul>
      <p>Di pantai Laut Tengah tinggal bangsa <b>Fenisia</b>, pedagang laut dari kota-kota seperti Tirus dan Sidon. ${blue("Kapal-kapal mereka")} membawa barang, dan gagasan, melintasi laut. Pada sekitar ${bce(M.ALPHABET.y)} mereka memakai <b>alfabet</b> yang terdiri dari ${M.ALPHABET.letters} huruf, masing-masing mewakili satu bunyi. Alfabet itu jauh lebih mudah dipelajari daripada ratusan tanda aksara paku. Bangsa Yunani meminjamnya dan menambahkan huruf vokal, dan alfabet yang sedang kamu baca tumbuh dari alfabet mereka.</p>`,
    cam: { target: camAt(40, 31.5), az: 0, el: 62, dist: 54 }, lit: 'phoenicians', look: { emp: 1 }, scene: 'map',
    fig: "Asiria, Babilonia, dan para pedagang laut",
  },
];

export const PLATES = {
  land: { text: "Asia Barat Daya, dengan Laut Tengah di barat dan Teluk Persia di tenggara.", facts: () => [] },
  crescent: { text: "Bulan Sabit Subur: lengkungan tanah yang dialiri sungai dan hujan, tempat pertanian dimulai.", facts: () => [] },
  rivers: { text: "Sungai Tigris dan Efrat: keduanya berhulu di pegunungan yang kini termasuk Turki dan mengalir ke Teluk Persia.", facts: () => [] },
  cities: { text: "Beberapa kota besar Mesopotamia.", facts: () => M.CITIES.map(c => [c.name, c.what]) },
  empires: { text: "Setiap kekaisaran saat terluas, satu per satu (garis batas disederhanakan).", facts: s => { const e = M.EMPIRES[M.empIndex(s.c)]; return [['shown', e.name], ['dates', `sekitar ${bce(e.from)}–${bce(e.to)}`]]; } },
  phoenicians: { text: "Kapal-kapal Fenisia berdagang melintasi Laut Tengah, membawa kayu aras, kain berwarna ungu, kaca, dan alfabet mereka.", facts: () => [['alphabet', `${M.ALPHABET.letters} huruf, pada sekitar ${bce(M.ALPHABET.y)}`]] },
  river: { text: "Sungai naik setiap musim semi oleh salju yang mencair dari pegunungan utara.", facts: s => [['now', M.yearStep(s.c)]] },
  canals: { text: "Kanal irigasi: sebuah pintu air memasukkan air sungai ke kanal utama, dan kanal-kanal yang lebih kecil membawanya ke setiap ladang.", facts: s => [['now', M.yearStep(s.c)]] },
  fields: { text: "Ladang jelai dan gandum, yang diairi oleh kanal.", facts: () => [] },
  silt: { text: "Lumpur subur (silt): lumpur halus dan kaya yang ditinggalkan banjir. Lumpur ini membuat tanah Mesopotamia subur.", facts: () => [] },
  ziggurat: { text: "Ziggurat: kuil berundak dari bata lumpur di jantung kota, dengan tempat suci bagi dewa kota itu di puncaknya.", facts: () => [["ziggurat Ur, alas", `sekitar ${M.ZIG.base[0]} × ${M.ZIG.base[1]} m`]] },
  citywall: { text: "Tembok tebal dari bata lumpur menahan para perampok dan negara-negara kota saingan.", facts: () => [["Tembok Uruk", `panjangnya sekitar ${M.URUK_WALL} km`]] },
  homes: { text: "Rumah dan bengkel dari bata lumpur, berderet rapat di sepanjang jalan sempit.", facts: () => [] },
  worshippers: { text: "Orang membawa persembahan ke kuil, yang juga menyimpan gandum dan mengelola bengkel.", facts: () => [] },
  classes: { text: "Kelas sosial Sumer, dari segelintir orang di puncak hingga banyak orang yang bertani.", facts: () => M.CLASSES.map(([a, b]) => [a, b]) },
  tablet: { text: "Lempeng tanah liat: ditulisi saat basah, lalu dikeringkan di bawah matahari atau dibakar agar awet.", facts: s => [["baji yang ditekan", `${Math.max(0, M.pressed(s.c))} of ${M.WEDGES}`]] },
  newwedge: { text: "Seorang juru tulis menekankan ujung alang-alang yang dipotong ke tanah liat: setiap tekanan membuat satu baji.", facts: () => [["pertama kali dipakai", `sekitar ${bce(M.WRITING)}, untuk mencatat barang`]] },
  wheel: { text: `Roda: dipakai di Mesopotamia pada sekitar ${bce(M.WHEEL)}, untuk tembikar dan kereta.`, facts: () => [] },
  stele: { text: "Stela Hammurabi: di bagian atas, sang raja berdiri di hadapan Syamasy, dewa keadilan; hukum-hukumnya diukir di bawahnya.", facts: () => [['laws', `about ${M.HAMMURABI.laws}`], ['found', `${M.HAMMURABI.found}, di Susa, Iran`]] },
  law: { text: "Hukum yang sedang dibacakan.", facts: s => { const L = M.lawNow(s.c); return [[`law ${L.n}`, L.text]]; } },
};
