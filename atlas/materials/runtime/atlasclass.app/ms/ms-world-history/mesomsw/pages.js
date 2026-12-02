// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every date and number comes from model.js.
import * as M from './model.js';
import { ST, camAt } from './world.js';

const bce = M.bce;
const red = s => `<span style="color:var(--red)">${s}</span>`, blue = s => `<span style="color:var(--blue)">${s}</span>`;

export const PAGES = [
  {
    kicker: "Bab 2", title: "Mesopotamia", sub: "tanah di antara sungai",
    body: `
      <p class="lede">Bandar pertama di dunia tumbuh di Mesopotamia, nama yang bermaksud “tanah di antara sungai” dalam bahasa Yunani. Sungai-sungai itu ialah ${blue("Sungai Tigris dan Eufrat")}, di tempat yang kini ialah Iraq.</p>
      <p>Mesopotamia terletak di hujung timur ${red("Bulan Sabit Subur")}, lengkungan tanah pertanian yang baik dari Teluk Parsi hingga ke pantai Mediterranean. Pertanian bermula di sini, dan menjelang kira-kira ${bce(-3500)} kampung pertanian di selatan, tanah yang dipanggil <b>Sumer</b>, telah berkembang menjadi bandar.</p>
      <p>Dalam bab ini: bagaimana orang bertani di tanah yang kering, bagaimana kehidupan di bandar Sumer, penciptaan tulisan, serta empayar dan undang-undang yang menyusul.</p>`,
    cam: { target: camAt(42, 32), az: 0, el: 62, dist: 54 }, lit: 'crescent', look: { emp: 0 }, scene: 'map',
    fig: "Bulan Sabit Subur",
  },
  {
    kicker: '2.1', title: "Tanah di antara sungai", sub: "banjir, kelodak dan pengairan",
    body: `
      <p class="lede">Selatan Mesopotamia menerima sangat sedikit hujan. Musim panasnya panas dan kering. Namun tanahnya dapat menghasilkan tuaian yang besar, kerana sungai.</p>
      <ul class="rules">
        <li>Setiap musim bunga, salji di pergunungan di utara mencair, dan sungai <b>banjir</b>. Banjir meninggalkan satu lapisan lumpur yang kaya dipanggil <b>kelodak</b>, yang menjadikan tanah subur.</li>
        <li>Tetapi banjir sukar diramal. Pada sesetengah tahun ia terlalu kecil; pada sesetengah tahun ia menghanyutkan ladang dan kampung.</li>
        <li>Maka petani membina <b>benteng</b> (tembok tanah di tepi sungai) untuk menahan banjir, dan menggali <b>terusan pengairan</b> untuk membawa air ke ladang apabila diperlukan.</li>
      </ul>
      <p>Terusan memerlukan ramai orang bekerja bersama, dan seseorang untuk merancang kerja, menyelesaikan pertikaian tentang air, dan membersihkan terusan daripada kelodak. Keperluan itu membantu melahirkan pemimpin dan kerajaan.</p>
      <p>Dalam rajah, sungai banjir dan meninggalkan kelodak; kemudian pintu air dibuka dan terusan membawa ${red('water')} ke ladang.</p>`,
    cam: { target: [ST.canal, 0, 0.8], az: -12, el: 36, dist: 38 }, lit: 'canals', look: { emp: 0 }, scene: 'canal',
    fig: "Setahun di sungai",
  },
  {
    kicker: '2.2', title: "Negara kota Sumer", sub: "tembok, kuil dan kelas sosial",
    body: `
      <p class="lede">Sumer tidak pernah menjadi satu negara. Ia ialah sekumpulan <b>negara kota</b>: masing-masing sebuah bandar dan tanah pertanian di sekelilingnya, dengan pemerintahnya sendiri, tenteranya sendiri dan tuhannya sendiri. Uruk, Ur dan yang lain kerap berperang berebut tanah dan air.</p>
      <ul class="rules">
        <li>Tembok batu bata lumpur yang tebal melindungi setiap bandar. Tembok Uruk sepanjang kira-kira ${M.URUK_WALL} km.</li>
        <li>Di tengah-tengahnya berdiri sebuah <b>ziggurat</b>, kuil bertingkat yang besar. Orang Sumer percaya banyak tuhan mengawal alam semula jadi, dan setiap bandar menghormati tuhannya sendiri di kuil kecil di puncak. Ziggurat Ur mempunyai tapak kira-kira ${M.ZIG.base[0]} kali ${M.ZIG.base[1]} meter.</li>
        <li>Ahli sejarah berpendapat paderi pada mulanya memimpin banyak bandar. Kemudian, pemimpin perang menjadi raja, dan mengatakan tuhan telah memilih mereka.</li>
      </ul>
      <table class="data">
        <tr><th>kelas sosial</th><th>apa yang mereka lakukan</th></tr>
        ${M.CLASSES.map(([a, b]) => `<tr><td>${a}</td><td>${b}</td></tr>`).join('')}
      </table>`,
    cam: { target: [ST.city + 1.5, 0.6, 0], az: -10, el: 34, dist: 30 }, lit: 'ziggurat', look: { emp: 0 }, scene: 'city',
    fig: "Sebuah negara kota Sumer",
  },
  {
    kicker: '2.3', title: "Tulisan dan ciptaan", sub: "cuneiform, roda dan banyak lagi",
    body: `
      <p class="lede">Orang Sumer mencipta salah satu sistem tulisan pertama di dunia, sekitar ${bce(M.WRITING)}. Ia bermula sebagai cara menyimpan rekod: berapa banyak bijirin, berapa ekor biri-biri, siapa berhutang apa.</p>
      <p>Penulis yang dipanggil <b>jurutulis</b> menekan buluh yang dipotong, iaitu stilus, ke dalam tanah liat yang basah, kemudian membiarkan tablet itu kering dan keras. Setiap tanda dibuat daripada baji, maka tulisan itu dipanggil <b>cuneiform</b>, daripada perkataan Latin untuk “baji.” Jurutulis dilatih bertahun-tahun di sekolah. Lama-kelamaan, cuneiform merekodkan undang-undang, surat, doa dan cerita, seperti <i>Epic of Gilgamesh</i>, tentang seorang raja Uruk.</p>
      <table class="data">
        <tr><th>ciptaan</th><th>apa yang dilakukannya</th></tr>
        ${M.INVENTIONS.map(([a, b]) => `<tr><td>${a}</td><td>${b}</td></tr>`).join('')}
      </table>`,
    cam: { target: [ST.tablet - 1.4, 0.4, 1.2], az: 0, el: 40, dist: 20 }, lit: 'newwedge', look: { emp: 0 }, scene: 'tablet',
    fig: "Baji ditekan pada tanah liat",
  },
  {
    kicker: '2.4', title: "Empayar pertama", sub: "Sargon dari Akkad dan Hammurabi dari Babylon",
    body: `
      <p class="lede"><b>Empayar</b> ialah tanah yang mempunyai banyak bangsa dan tempat di bawah seorang pemerintah. Yang pertama di Mesopotamia dibina dengan kekerasan.</p>
      <ul class="rules">
        <li><b>Sargon</b>, raja Akkad, menakluki negara kota Sumer dan tanah di utara. Dia memerintah dari kira-kira ${bce(M.SARGON.from)} hingga ${bce(M.SARGON.to)} (tarikh ini mengikut tradisi dan tidak pasti). Empayar Akkadnya ialah salah satu yang pertama di dunia.</li>
        <li>Kemudian, bandar <b>Babylon</b> bangkit. Rajanya, <b>Hammurabi</b> (memerintah kira-kira ${bce(M.HAMMURABI.from)}–${bce(M.HAMMURABI.to)}), menakluki sebahagian besar Mesopotamia dan menjadikan Babylon sebuah bandar perdagangan yang besar.</li>
      </ul>
      <p>Empayar naik dan jatuh berulang kali di tanah yang terbuka dan rata ini, yang hanya mempunyai sedikit sempadan semula jadi untuk menghalang tentera. Rajah menunjukkannya secara bergilir, dalam ${red('red')}: negara kota Sumer, kemudian setiap empayar pada saiz terbesarnya (garis luar dipermudah).</p>`,
    cam: { target: camAt(41, 32), az: 0, el: 62, dist: 54 }, lit: 'empires', look: { emp: 1 }, scene: 'map',
    fig: "Empayar Mesopotamia",
  },
  {
    kicker: '2.5', title: "Kod Hammurabi", sub: "undang-undang bertulis",
    body: `
      <p class="lede">Hammurabi mengukir kira-kira ${M.HAMMURABI.laws} undang-undang pada sebuah tiang batu, iaitu <b>stele</b>, dan memasangnya supaya orang dapat melihat. Ia ditemui pada ${M.HAMMURABI.found} dan kini berada di muzium Louvre di Paris.</p>
      <p>Undang-undang itu meliputi perdagangan, pertanian, kehidupan keluarga, kecederaan dan jenayah. Dua daripadanya daripada terjemahan lama:</p>
      <blockquote>Undang-undang ${M.LAWS[0].n}: “${M.LAWS[0].text}”<br>Undang-undang ${M.LAWS[2].n}: “${M.LAWS[2].text}”</blockquote>
      <ul class="rules">
        <li>Hukumannya sering keras, dan setimpal dengan jenayah: “mata ganti mata.”</li>
        <li>Tetapi hukuman itu tidak sama rata. Mencederakan seorang bangsawan menanggung kos lebih tinggi daripada mencederakan rakyat biasa atau orang yang diperhambakan.</li>
        <li>Oleh kerana undang-undang itu ditulis dan terbuka kepada umum, semua orang dapat mengetahui peraturan, dan hakim diharapkan mengikutinya. Idea itu, pemerintahan melalui undang-undang bertulis, masih penting hari ini.</li>
      </ul>`,
    cam: { target: [ST.tablet + 4.6, 2.2, 0], az: -8, el: 14, dist: 14 }, lit: 'law', look: { emp: 0 }, scene: 'tablet',
    fig: "Undang-undang pada batu",
  },
  {
    kicker: '2.6', title: "Empayar kemudian dan orang Phoenicia", sub: "Assyria, Babylon sekali lagi, dan abjad",
    body: `
      <p class="lede">Dalam seribu tahun berikutnya, empayar baharu menguasai Mesopotamia.</p>
      <ul class="rules">
        <li><b>Orang Assyria</b>, dari utara, membina tentera yang digeruni dengan senjata besi, kereta kuda perang dan mesin kepungan. Dari ibu negara mereka, Nineveh, mereka memerintah tanah dari Mesopotamia hingga Mesir, sehingga musuh mereka memusnahkan Nineveh pada ${bce(M.NINEVEH)}.</li>
        <li>Babylon bangkit semula. Rajanya, <b>Nebuchadnezzar II</b> (memerintah ${bce(M.NEBU.from)}–${bce(M.NEBU.to)}), membina semula bandar itu dengan Gerbang Ishtar yang bersalut biru. Pada ${bce(M.CYRUS)}, orang Parsi di bawah Cyrus Agung menawan Babylon.</li>
      </ul>
      <p>Di pantai Mediterranean tinggal <b>orang Phoenicia</b>, pedagang laut dari bandar seperti Tyre dan Sidon. ${blue("Kapal mereka")} membawa barangan, dan idea, merentasi laut. Menjelang kira-kira ${bce(M.ALPHABET.y)} mereka menggunakan <b>abjad</b> yang mempunyai ${M.ALPHABET.letters} huruf, masing-masing mewakili satu bunyi. Ia jauh lebih mudah dipelajari daripada ratusan tanda cuneiform. Orang Yunani meminjamnya dan menambah vokal, dan abjad yang anda baca ini berkembang daripada abjad mereka.</p>`,
    cam: { target: camAt(40, 31.5), az: 0, el: 62, dist: 54 }, lit: 'phoenicians', look: { emp: 1 }, scene: 'map',
    fig: "Assyria, Babylon dan pedagang laut",
  },
];

export const PLATES = {
  land: { text: "Asia Barat Daya, dengan Laut Mediterranean di barat dan Teluk Parsi di tenggara.", facts: () => [] },
  crescent: { text: "Bulan Sabit Subur: lengkungan tanah yang diairi sungai dan hujan, tempat pertanian bermula.", facts: () => [] },
  rivers: { text: "Sungai Tigris dan Eufrat: kedua-duanya bermula di pergunungan di tempat yang kini ialah Turki dan mengalir ke Teluk Parsi.", facts: () => [] },
  cities: { text: "Beberapa bandar besar Mesopotamia.", facts: () => M.CITIES.map(c => [c.name, c.what]) },
  empires: { text: "Setiap empayar pada saiz terbesarnya, secara bergilir (garis luar dipermudah).", facts: s => { const e = M.EMPIRES[M.empIndex(s.c)]; return [['shown', e.name], ['dates', `kira-kira ${bce(e.from)}–${bce(e.to)}`]]; } },
  phoenicians: { text: "Kapal Phoenicia berdagang merentasi Laut Mediterranean, membawa kayu cedar, kain berwarna ungu, kaca dan abjad mereka.", facts: () => [['alphabet', `${M.ALPHABET.letters} huruf, menjelang kira-kira ${bce(M.ALPHABET.y)}`]] },
  river: { text: "Sungai naik setiap musim bunga dengan salji yang mencair dari pergunungan utara.", facts: s => [['now', M.yearStep(s.c)]] },
  canals: { text: "Terusan pengairan: pintu air membenarkan air sungai masuk ke terusan utama, dan terusan yang lebih kecil membawanya ke setiap ladang.", facts: s => [['now', M.yearStep(s.c)]] },
  fields: { text: "Ladang barli dan gandum, diairi oleh terusan.", facts: () => [] },
  silt: { text: "Kelodak: lumpur halus yang kaya yang ditinggalkan banjir. Ia menjadikan tanah Mesopotamia subur.", facts: () => [] },
  ziggurat: { text: "Ziggurat: kuil bertingkat daripada batu bata lumpur di tengah bandar, dengan kuil kecil tuhan bandar itu di puncak.", facts: () => [["ziggurat Ur, tapak", `kira-kira ${M.ZIG.base[0]} × ${M.ZIG.base[1]} m`]] },
  citywall: { text: "Tembok batu bata lumpur yang tebal menghalang penyerang dan negara kota saingan.", facts: () => [["Tembok Uruk", `kira-kira ${M.URUK_WALL} km panjang`]] },
  homes: { text: "Rumah dan bengkel daripada batu bata lumpur, padat di sepanjang jalan yang sempit.", facts: () => [] },
  worshippers: { text: "Orang membawa persembahan ke kuil, yang juga menyimpan bijirin dan menjalankan bengkel.", facts: () => [] },
  classes: { text: "Kelas sosial Sumer, daripada segelintir di puncak kepada ramai yang bertani.", facts: () => M.CLASSES.map(([a, b]) => [a, b]) },
  tablet: { text: "Tablet tanah liat: ditulis ketika basah, kemudian dikeringkan di bawah matahari atau dibakar supaya tahan lama.", facts: s => [["baji ditekan", `${Math.max(0, M.pressed(s.c))} of ${M.WEDGES}`]] },
  newwedge: { text: "Seorang jurutulis menekan hujung buluh yang dipotong ke atas tanah liat: setiap tekanan menghasilkan satu baji.", facts: () => [["mula digunakan", `kira-kira ${bce(M.WRITING)}, untuk rekod barangan`]] },
  wheel: { text: `Roda: digunakan di Mesopotamia menjelang kira-kira ${bce(M.WHEEL)}, untuk tembikar dan kereta.`, facts: () => [] },
  stele: { text: "Stele Hammurabi: di atas, raja berdiri di hadapan Shamash, tuhan keadilan; undang-undang diukir di bawahnya.", facts: () => [['laws', `about ${M.HAMMURABI.laws}`], ['found', `${M.HAMMURABI.found}, di Susa di Iran`]] },
  law: { text: "Undang-undang sedang dibacakan.", facts: s => { const L = M.lawNow(s.c); return [[`law ${L.n}`, L.text]]; } },
};
