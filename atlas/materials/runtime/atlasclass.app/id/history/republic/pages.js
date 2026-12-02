// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST, mapP } from './world.js';

const n = x => x.toLocaleString('en-US');
const mil = x => (x / 1e6).toFixed(1);
const row = cells => `<tr>${cells.map(c => `<td>${c}</td>`).join('')}</tr>`;
const [jackson24, adams24, crawford24, clay24] = M.E1824;
const census = y => M.CENSUS.find(r => r[0] === y);
const turnout = y => M.TURNOUT.find(r => r[0] === y)[1];
const rail = y => n(M.RAIL.find(r => r[0] === y)[1]);
const imm = k => n(M.IMMIG[k][1]);
const alc = y => M.ALCOHOL.find(r => r[0] === y)[1];
const cot = y => n(M.COTTON.find(r => r[0] === y)[1] * 1000);
const tr = (y, c) => M.TRAVEL.find(r => r[0] === y)[1][c];

export const PAGES = [
  {
    kicker: "Periode 4", title: "Republik awal", sub: '1800–1848',
    body: `
      <p class="lede">Antara terpilihnya Jefferson pada 1800 dan berakhirnya perang dengan Meksiko pada 1848, Amerika Serikat tumbuh dari ${M.statesIn(1800)} negara bagian menjadi ${M.statesIn(1848)}, dari ${mil(M.POP[1800])} juta penduduk menjadi ${mil(M.POP[1850])} juta (menurut sensus 1850), dan dari republik yang diurus para bangsawan menjadi demokrasi massa bagi laki-laki kulit putih.</p>
      <p>Gambar ini menjalankan waktu dari 1800 hingga 1848. <b>Merah</b> adalah Amerika Serikat: negara bagian ditinggikan, wilayah teritori lebih rendah. <b>Biru</b> adalah Spanyol dan, setelah 1821, Meksiko. Abu-abu adalah tanah yang tidak dimiliki satu negara saja: Wilayah Oregon, yang diduduki bersama Inggris sejak 1818, dan Republik Texas, 1836–45.</p>
      <p>Tiga perubahan besar mewarnai periode ini, dan College Board menyusunnya di sekitar ketiganya:</p>
      <table class="data">
        <tr><th>konsep kunci</th><th>apa yang berubah</th></tr>
        ${row(["4.1 demokrasi dan budaya", "hak pilih bagi semua laki-laki dewasa kulit putih menggantikan syarat kepemilikan harta; partai massa; budaya nasional; kebangkitan rohani dan gerakan reformasi"])}
        ${row(["4.2 revolusi pasar", "jalan, kanal, kapal uap, rel kereta, dan pabrik menghubungkan pertanian dengan pasar yang jauh dan mengubah pekerjaan, keluarga, dan wilayah"])}
        ${row(["4.3 ekspansi dan perbudakan", "bangsa ini menyebar melintasi benua, dan setiap wilayah baru membuka kembali pertanyaan tentang perbudakan"])}
      </table>
      <p>Periode ini tumbuh dari periode sebelumnya. Konstitusi 1787 membiarkan terbuka seberapa kuat pemerintah federal seharusnya, dan partai-partai 1790-an, Federalis Hamilton dan Republikan Jefferson, terpecah soal bank nasional, tarif, dan memihak Inggris atau Prancis. Ordonansi Barat Laut telah membuka wilayah Ohio, dan bangsa-bangsa pribumi di sana dan di Selatan terus melawan permukiman. Revolusi Haiti (1791–1804) menakutkan para pemilik budak dan, karena menguras satu pasukan Prancis, ikut membujuk Napoleon menjual Louisiana.</p>
      <table class="data">
        <tr><th>tahun</th><th>tanah yang ditambahkan</th><th>dari</th></tr>
        ${M.ACQ.slice(1).map(a => row([a.year, a.name, a.from])).join('')}
      </table>
      <p>Ekspansi bukanlah tanah kosong yang terisi. Ekspansi merebut tanah air bangsa-bangsa pribumi, lewat perjanjian, perang, dan pemindahan paksa, dan membawa perbudakan ke barat bersama kapas. Pada 1848, pertanyaan-pertanyaan yang diselesaikan periode ini, siapa yang boleh memilih, bagaimana ekonomi tumbuh, sejauh mana bangsa ini menjangkau, telah membuat satu pertanyaan yang tak bisa diselesaikannya, perbudakan di wilayah teritori, mustahil dihindari.</p>`,
    cam: { target: mapP('na', -93, 37), az: 0, el: 62, dist: 68 }, lit: 'us', look: {}, scene: 'cover',
    fig: "Amerika Serikat, 1800–1848",
  },
  {
    kicker: '4.2', title: "Munculnya partai politik dan era Jefferson", sub: '1800–1815',
    body: `
      <p class="lede">Pemilu 1800 mengalihkan kekuasaan dari satu partai ke partai lain tanpa kekerasan: kaum Federalis meninggalkan jabatan dan Demokrat-Republik pimpinan Jefferson mengambilnya. Jefferson menyebutnya sebuah revolusi.</p>
      <p>Jefferson dan calon wakilnya Aaron Burr seri dengan 73 suara elektoral masing-masing, dan DPR memilih Jefferson pada pemungutan suara ke-36 pada Februari 1801. <b>Amendemen Kedua Belas</b> (1804) kemudian memberi para elektor suara terpisah untuk presiden dan wakil presiden.</p>
      <table class="data">
        <tr><th></th><th>Federalis</th><th>Demokrat-Republik</th></tr>
        ${row(['leaders', "Hamilton, John Adams, John Marshall", "Jefferson, Madison, Monroe"])}
        ${row(["Konstitusi", "penafsiran luas: kekuasaan tersirat", "penafsiran ketat: hak negara bagian"])}
        ${row(['economy', "bank nasional, tarif, perdagangan dan manufaktur", "republik agraris yang terdiri dari petani mandiri"])}
        ${row(['abroad', "lebih dekat ke Inggris", "lebih dekat ke Prancis"])}
        ${row(['strength', "New England, pedagang", "Selatan dan Barat, petani"])}
      </table>
      <p>Selama menjabat, Jefferson memangkas angkatan darat, angkatan laut, dan utang nasional serta menghapus pajak cukai wiski, tetapi ia mempertahankan bank nasional. Kaum Federalis tetap menguasai pengadilan. Ketua Mahkamah Agung <b>John Marshall</b> (1801–35) menjadikan Mahkamah Agung hakim terakhir tentang makna Konstitusi dan menempatkan hukum federal di atas hukum negara bagian:</p>
      <table class="data">
        <tr><th>perkara</th><th>putusan</th></tr>
        ${row(["<i>Marbury v. Madison</i> (1803)", "Mahkamah dapat membatalkan undang-undang Kongres: judicial review"])}
        ${row(["<i>Fletcher v. Peck</i> (1810)", "negara bagian tidak boleh membatalkan kontrak: hukum negara bagian pertama yang dibatalkan"])}
        ${row(["<i>McCulloch v. Maryland</i> (1819)", "Kongres boleh mendirikan bank (kekuasaan tersirat); negara bagian tidak boleh memajakinya"])}
        ${row(["<i>Dartmouth College v. Woodward</i> (1819)", "piagam korporasi adalah kontrak yang harus dihormati negara bagian"])}
        ${row(["<i>Gibbons v. Ogden</i> (1824)", "Kongres, bukan New York, yang mengatur perdagangan antarnegara bagian"])}
      </table>
      <p><b>Pembelian Louisiana</b> (1803) membeli sekitar ${n(M.LP.area)} mil persegi dari Prancis seharga sekitar ${M.ACQ[1].price}, kurang dari tiga sen per acre. Jefferson menginginkan New Orleans, jalan keluar hasil panen petani barat; Napoleon, yang pasukannya kalah di Haiti dan menghadapi perang dengan Inggris, menjual semuanya. Jefferson meragukan Konstitusi mengizinkannya, tetapi tetap mengambilnya. Korps Penjelajah <b>Lewis dan Clark</b> (1804–06), yang sebagian dipandu perempuan Shoshone <b>Sacagawea</b>, memetakan Sungai Missouri dan Columbia dan bertemu puluhan bangsa pribumi: penjelajahan demi penguasaan. Zebulon Pike menjelajahi Barat Daya (1806–07).</p>
      <p>Partai-partai itu juga berdebat soal perang di Eropa. Jefferson memerangi negara-negara Barbary (1801–05) untuk melindungi perdagangan Amerika. Ketika Inggris dan Prancis menyita kapal-kapal Amerika dan Inggris merampas pelaut (peristiwa <i>Chesapeake</i>–<i>Leopard</i>, 1807), <b>Undang-Undang Embargo</b>-nya (Desember 1807) menghentikan semua ekspor. Dampaknya jauh lebih memukul New England daripada Inggris, menghidupkan kembali kaum Federalis, dan digantikan pada 1809 oleh Undang-Undang Non-Intercourse dan pada 1810 oleh Macon’s Bill No. 2.</p>`,
    cam: { target: mapP('na', -103, 42), az: 0, el: 56, dist: 56 }, lit: 'purchase', look: { lc: 1 }, scene: 'lc',
    fig: "Pembelian itu dan Korps Penjelajah",
  },
  {
    kicker: '4.3', title: "Politik dan kepentingan daerah", sub: "Sistem Amerika dan Kompromi Missouri",
    body: `
      <p class="lede">Setelah Perang 1812, kaum Republikan mengadopsi banyak program kaum Federalis. Tetapi rencana ekonomi nasional menguntungkan sebagian daerah lebih daripada yang lain, dan perbudakan di Barat memecah mereka paling dalam.</p>
      <p><b>Sistem Amerika</b> Henry Clay terdiri dari tiga bagian: <b>tarif</b> proteksi (Tarif 1816) untuk melindungi manufaktur utara; <b>Bank Kedua Amerika Serikat</b> (didirikan pada ${M.BANK2.chartered} untuk ${M.BANK2.years} tahun) demi mata uang yang sehat; dan <b>perbaikan infrastruktur</b> yang dibiayai pemerintah federal, jalan dan kanal, untuk membawa pangan barat ke timur dan barang timur ke barat. Madison memveto Bonus Bill untuk perbaikan infrastruktur pada 1817 dengan alasan konstitusional, meski uang federal telah membangun Jalan Nasional.</p>
      <table class="data">
        <tr><th>daerah</th><th>ekonomi</th><th>yang diinginkan</th></tr>
        ${row(["Timur Laut", "perdagangan, lalu manufaktur", "tarif tinggi; bank nasional"])}
        ${row(["Selatan", "kapas dan hasil pokok lain untuk ekspor", "tarif rendah (tarif menaikkan harga barang dan mengundang pembalasan terhadap kapas); perbudakan dilindungi"])}
        ${row(["Barat (lembah Ohio dan sekitarnya)", "biji-bijian dan ternak untuk dijual ke pasar", "perbaikan infrastruktur; tanah publik murah; kredit mudah"])}
      </table>
      <p>Kepentingan daerah bisa mengalahkan kesetiaan nasional. Kaum Federalis New England, yang marah karena perang, bertemu dalam <b>Konvensi Hartford</b> (1814–15) dan mengusulkan amendemen konstitusi untuk melindungi wilayah mereka, seperti dua pertiga suara Kongres untuk menyatakan perang atau menerima negara bagian baru. Perang berakhir ketika mereka melapor, dan partai itu tak pernah pulih. Dengan tinggal satu partai, kepresidenan Monroe (1817–25) disebut <b>Era Perasaan Baik</b>: pada 1820 ia meraih ${M.E1820.monroe} dari ${M.E1820.total} suara elektoral. Panik 1819, ketika Bank Kedua menarik pinjaman setelah ledakan harga tanah, menunjukkan seberapa jauh perasaan itu berlaku.</p>
      <p>Pada 1819 Missouri meminta masuk sebagai negara bagian budak. Perwakilan James Tallmadge dari New York mengusulkan melarang pemasukan lebih lanjut orang-orang yang diperbudak ke Missouri dan membebaskan yang lahir di sana pada usia 25 tahun. Usul itu lolos di DPR, tempat Utara yang lebih padat punya lebih banyak kursi, dan gagal di Senat, tempat setiap negara bagian punya dua suara; pada akhir 1819 ada ${M.FREE_1819.length} negara bagian bebas dan ${M.SLAVE_1819.length} negara bagian budak. <b>Kompromi Missouri</b> (1820) menerima <b>Maine</b> sebagai negara bagian bebas dan <b>Missouri</b> sebagai negara bagian budak serta melarang perbudakan di sisa Pembelian Louisiana di utara <b>36°30′</b>.</p>
      <p>Kompromi itu menjaga keseimbangan, tetapi hanya menunda pertarungan. Jefferson menulis bahwa persoalan itu, “bagaikan lonceng kebakaran di malam hari, membangunkan dan memenuhi saya dengan ketakutan,” dan bahwa dengan perbudakan “kita memegang serigala di telinganya, dan kita tidak bisa menahannya, tidak pula melepaskannya dengan aman.”</p>`,
    cam: { target: mapP('na', -88, 38.5), az: 0, el: 56, dist: 56 }, lit: 'line', look: { mo: 1 }, scene: 'mo',
    fig: "Kompromi Missouri, 1820–21",
  },
  {
    kicker: '4.4', title: "Amerika di panggung dunia", sub: "Perang 1812 dan Doktrin Monroe",
    body: `
      <p class="lede">Republik muda itu mencoba berdagang dengan dunia yang sedang berperang, mengklaim benua, dan menjauhkan Eropa dari belahan bumi barat. Republik itu bertempur imbang melawan Inggris, mengambil Florida dari Spanyol, dan menyuruh Eropa menjauh.</p>
      <p><b>Penyebab Perang 1812.</b> Inggris menyita kapal-kapal Amerika yang berdagang dengan Prancis dan merampas ribuan pelaut Amerika. Di Barat Laut, dua bersaudara Shawnee, <b>Tecumseh</b> dan <b>Tenskwatawa</b> (sang Nabi), membangun konfederasi untuk menghentikan penjualan tanah pribumi; orang Amerika menyalahkan senjata Inggris atas hal itu, dan William Henry Harrison menyerang kota mereka di <b>Tippecanoe</b> (1811). <b>War Hawks</b> dari Barat dan Selatan di Kongres, dipimpin Henry Clay dan John C. Calhoun, juga mengincar Kanada. Kongres menyatakan perang pada ${M.WAR.declared}; kaum Federalis New England memberikan suara menentangnya.</p>
      <p><b>Perang.</b> Invasi ke Kanada gagal. Oliver Hazard Perry memenangi <b>Danau Erie</b> (1813), dan Harrison menang di <b>Thames</b>, tempat Tecumseh tewas. Di Selatan, Andrew Jackson mengalahkan suku Creek Red Stick di <b>Horseshoe Bend</b> (1814) dan mengambil sekitar 23 juta acre dari Bangsa Creek dalam Perjanjian Fort Jackson. Pada Agustus 1814 Inggris membakar Washington, tetapi mereka dihentikan di Baltimore (<b>Fort McHenry</b>, tempat Francis Scott Key menulis “The Star-Spangled Banner”) dan di <b>Plattsburgh</b>. <b>Perjanjian Ghent</b> (${M.WAR.ghent}) memulihkan perbatasan sebelum perang. Kabar bergerak lambat: Jackson memenangi <b>Pertempuran New Orleans</b> dua pekan kemudian.</p>
      <p><b>Hasilnya:</b> gelombang nasionalisme; seorang pahlawan, Jackson; berakhirnya kaum Federalis; manufaktur dimulai ketika perdagangan terputus; dan berakhirnya dukungan Inggris bagi perlawanan pribumi di timur Mississippi.</p>
      <table class="data">
        <tr><th>tahun</th><th>diplomasi</th></tr>
        ${row(['1817', "Persetujuan Rush–Bagot: tidak ada kapal perang di Danau-Danau Besar"])}
        ${row(['1818', "Konvensi 1818: perbatasan di 49° hingga Pegunungan Rocky; Oregon dikuasai bersama dengan Inggris"])}
        ${row(['1819', "Perjanjian Adams–Onís: Spanyol menyerahkan Florida (Jackson telah menyerbunya dalam Perang Seminole Pertama, 1817–18) dan perbatasan ditarik hingga Pasifik"])}
        ${row(['1823', "Doktrin Monroe"])}
      </table>
      <p>Ketika koloni-koloni Spanyol meraih kemerdekaan (Meksiko pada 1821), Menteri Luar Negeri <b>John Quincy Adams</b> menyusun <b>Doktrin Monroe</b> (Desember 1823): benua Amerika tertutup bagi kolonisasi Eropa yang baru, dan Amerika Serikat akan menjauh dari urusan Eropa. Waktu itu hanya angkatan laut Inggris yang mampu menegakkannya, tetapi doktrin itu menjadi dasar klaim AS atas pengaruh di belahan bumi barat. Tujuan yang sama mendorong tindakan militer terhadap bangsa-bangsa pribumi, dari Perang Seminole di Florida (1817–18, 1835–42) hingga pemindahan paksa, dan dorongan untuk berdagang, dari Laut Tengah hingga Tiongkok.</p>`,
    cam: { target: mapP('na', -80.5, 37.5), az: 0, el: 52, dist: 48 }, lit: 'battles', look: { war: 1 }, scene: 'war',
    fig: "Perang 1812",
  },
  {
    kicker: '4.5', title: "Revolusi pasar: industrialisasi", sub: "jalan, kanal, rel kereta, dan pabrik",
    body: `
      <p class="lede">Pada 1800 kebanyakan orang Amerika menanam sendiri sebagian besar makanan dan pakaian mereka. Pada 1850, jalan, kanal, kapal uap, dan rel kereta membawa hasil panen mereka ke pasar yang jauh dan membawa pulang barang pabrik: sebuah <b>revolusi pasar</b>.</p>
      <p>Para <b>pengusaha</b> mengatur produksi. Samuel Slater membangun pabrik pemintalan bertenaga air pertama yang berhasil di Rhode Island (1790) dari rancangan Inggris yang telah ia hafalkan. Francis Cabot Lowell dan Boston Associates menyatukan pemintalan dan penenunan di bawah satu atap di Waltham (${M.MILL.waltham}) lalu membangun kota pabrik Lowell (${M.MILL.lowell}).</p>
      <table class="data">
        <tr><th>inovasi</th><th>siapa, kapan</th></tr>
        ${row(["mesin tekstil", "Slater (1790); mesin tenun bertenaga di Waltham (1814)"])}
        ${row(["mesin uap", "kapal uap <i>Clermont</i> milik Fulton (1807); kapal uap di Sungai Mississippi sejak 1811"])}
        ${row(["suku cadang yang dapat dipertukarkan", "dipromosikan Eli Whitney untuk senapan; terwujud di gudang senjata federal di Springfield dan Harpers Ferry"])}
        ${row(["penemuan pertanian", "mesin pemanen mekanis McCormick (1831); bajak baja Deere (1837)"])}
        ${row(["telegraf", "Jalur Morse, Washington ke Baltimore (1844)"])}
      </table>
      <p><b>Transportasi.</b> <b>Jalan Nasional</b> yang dibiayai pemerintah federal mencapai Wheeling dari Cumberland, Maryland, pada 1818. Negara Bagian New York membangun <b>Kanal Erie</b> (dibuka ${M.ERIE.opened}): ${M.ERIE.miles} mil dari Albany ke Buffalo, ${M.ERIE.locks} pintu air, sekitar ${M.ERIE.cost}. Kanal itu memangkas biaya pengiriman satu ton barang antara Buffalo dan New York dari sekitar $${M.ERIE.before} menjadi sekitar $${M.ERIE.after} dan menjadikan Kota New York pelabuhan utama negeri ini. Negara bagian lain bergegas menirunya. Rel kereta menyusul: Baltimore dan Ohio didirikan pada 1827, dan panjang rel tumbuh dari ${rail(1830)} mil pada 1830 menjadi ${rail(1840)} pada 1840 dan ${rail(1850)} pada 1850.</p>
      <table class="data">
        <tr><th>hari dari New York ke</th><th>1800</th><th>1830</th><th>1857</th></tr>
        ${["Charleston", "New Orleans", "Chicago"].map(c => row([c, tr(1800, c), tr(1830, c), tr(1857, c)])).join('')}
      </table>
      <p><b>Hukum dan pemerintah</b> ikut membantu. Negara-negara bagian memberi piagam kepada korporasi dan membangun atau mendanai kanal dan rel kereta; <i>Gibbons v. Ogden</i> (1824) membatalkan monopoli kapal uap New York; dan <i>Charles River Bridge v. Warren Bridge</i> (1837) dari Ketua Mahkamah Taney memutuskan bahwa piagam tidak memberi monopoli tersirat, sehingga menguntungkan pesaing baru.</p>
      <p>Rute-rute baru itu kebanyakan membentang timur–barat, sehingga menghubungkan Utara dan Midwest lebih erat daripada salah satunya dengan Selatan, yang sungai-sungainya membawa kapas ke pantai. Namun kapas selatan memberi makan pabrik-pabrik utara, dan bank, perusahaan asuransi, serta kapal utara membiayai dan mengangkut hasil panen itu: revolusi pasar mengikat wilayah-wilayah itu secara dagang bahkan ketika memisahkan mereka.</p>`,
    cam: { target: [ST.east + 4.6, 0, 0.8], az: 0, el: 46, dist: 70 }, lit: 'canals', look: {}, scene: 'east',
    fig: "Revolusi transportasi",
  },
  {
    kicker: '4.6', title: "Revolusi pasar: masyarakat dan budaya", sub: "kerja upahan, kelas menengah, dan rumah tangga",
    body: `
      <p class="lede">Revolusi pasar mengubah siapa yang bekerja, di mana, dan untuk siapa. Semakin banyak orang Amerika memperoleh upah dengan memproduksi barang untuk pasar yang jauh, bukan lagi hidup terutama dari pertanian sendiri.</p>
      <p>Pekerja pabrik dalam jumlah besar yang pertama adalah perempuan muda lajang dari pertanian New England: <b>para perempuan pabrik Lowell</b>. Perusahaan menampung mereka di asrama dengan jam malam dan mewajibkan mereka ke gereja, serta membayar upah tunai yang banyak dikirim pulang atau ditabung. Pekan kerja berlangsung sekitar ${M.MILL.hours} jam. Ketika perusahaan memotong upah dan menaikkan biaya asrama, para perempuan itu mogok pada ${M.MILL.strikes[0]} dan ${M.MILL.strikes[1]}; pada ${M.MILL.lflra} Sarah Bagley dan lainnya mendirikan <b>Lowell Female Labor Reform Association</b> untuk mengajukan petisi hari kerja sepuluh jam. Pada 1840-an imigran Irlandia menggantikan mereka dengan upah lebih rendah.</p>
      <p>Pertumbuhan manufaktur meningkatkan taraf hidup sebagian orang dan memperlebar jurang antarkelas:</p>
      <table class="data">
        <tr><th>kelas</th><th>siapa</th></tr>
        ${row(["elite bisnis kecil yang kaya", "pedagang, pemilik pabrik, bankir"])}
        ${row(["kelas menengah yang tumbuh", "juru tulis, pemilik toko, kaum profesional, pengrajin senior, petani makmur"])}
        ${row(["kaum miskin pekerja yang besar", "buruh pabrik, buruh harian, tukang yang tak lagi bisa menjadi pengrajin senior, banyak imigran"])}
      </table>
      <p>Para pekerja berorganisasi: Working Men’s Parties di Philadelphia dan New York (1828–29) menuntut sekolah umum gratis dan jam kerja lebih pendek, dan dalam <i>Commonwealth v. Hunt</i> (1842) pengadilan tinggi Massachusetts memutuskan bahwa serikat pekerja bukan persekongkolan yang melanggar hukum.</p>
      <p><b>Migrasi.</b> Imigran yang tiba per dekade naik dari ${imm(0)} pada 1820-an menjadi ${imm(1)} pada 1830-an dan ${imm(2)} pada 1840-an, sebagian besar orang Irlandia dan Jerman, banyak yang lari dari kelaparan Irlandia setelah 1845. Kebanyakan menetap di kota-kota utara; orang Katolik di antara mereka menghadapi <b>nativisme</b>, seperti saat massa membakar biara Ursulin dekat Boston pada 1834. Sementara itu orang Amerika pindah ke barat Pegunungan Appalachia, membangun kota di sepanjang Sungai Ohio dan Mississippi: Cincinnati, Louisville, St. Louis.</p>
      <p><b>Gender dan keluarga.</b> Ketika pekerjaan berbayar meninggalkan rumah, muncul ideal kelas menengah tentang <b>ranah terpisah</b>: laki-laki berada di dunia publik, yakni kerja dan politik, dan perempuan di rumah yang privat, tempat mereka membesarkan anak-anak yang bermoral dan berjiwa republik (<b>kultus kerumahtanggaan</b>). Penulis seperti Catharine Beecher dan Lydia Maria Child (<i>The American Frugal Housewife</i>, 1829) mengajarkannya. Keluarga kelas menengah punya lebih sedikit anak. Ideal itu hanya cocok bagi sedikit perempuan kelas pekerja, perempuan budak, atau perempuan petani, dan sebagian perempuan memakai klaim otoritas moral itu untuk masuk ke kehidupan publik lewat reformasi.</p>`,
    cam: { target: [ST.mill + 1.5, 1.3, 0.3], az: 14, el: 24, dist: 50 }, lit: 'workers', look: {}, scene: 'mill',
    fig: "Sebuah pabrik Lowell, dipotong untuk memperlihatkan bagian dalam",
  },
  {
    kicker: '4.7', title: "Demokrasi yang meluas", sub: "dari kepemilikan harta ke hak pilih laki-laki kulit putih",
    body: `
      <p class="lede">Pada 1800 kebanyakan negara bagian hanya mengizinkan laki-laki yang memiliki harta atau membayar pajak untuk memilih. Pada 1840-an hampir setiap laki-laki dewasa kulit putih bisa memilih, dan jumlah pemilih telah menjadi tiga kali lipat. Pada tahun-tahun yang sama, perempuan dan sebagian besar laki-laki kulit hitam yang merdeka dikecualikan.</p>
      <p>Negara-negara bagian baru di Barat masuk ke Uni tanpa syarat kepemilikan harta, dan negara-negara bagian lama menulis ulang konstitusi mereka untuk menghapusnya: New York melakukannya bagi laki-laki kulit putih pada ${M.SUFF.nyWhite}, sambil menaikkan syarat bagi laki-laki kulit hitam menjadi harta senilai $${M.SUFF.nyBlack}. Di Rhode Island, tempat piagam kolonial masih membatasi hak pilih bagi pemilik tanah, pemerintahan tandingan Thomas Dorr (<b>Pemberontakan Dorr</b>, 1841–42) runtuh, tetapi memaksa lahirnya konstitusi baru yang memperluas hak pilih. Virginia mempertahankan syarat kepemilikan harta hingga 1851.</p>
      <table class="data">
        <tr><th>yang dikecualikan</th><th>bagaimana</th></tr>
        ${row(['women', "New Jersey, satu-satunya negara bagian yang pernah mengizinkan perempuan pemilik harta memilih, menghapusnya pada " + M.SUFF.njWomen])}
        ${row(["laki-laki kulit hitam yang merdeka", "dilarang atau dipersulit di sebagian besar negara bagian: New York (harta, 1821), North Carolina (1835), Pennsylvania (" + M.SUFF.paBlack + ')'])}
        ${row(["Penduduk asli Amerika, orang-orang yang diperbudak", "bukan warga negara"])}
      </table>
      <p>Para pemilih juga mendapat lebih banyak pilihan. Pada 1832 setiap negara bagian kecuali South Carolina memilih elektor presiden lewat suara rakyat. Partisipasi pemilih yang berhak naik dari ${turnout(1824)}% pada 1824 menjadi ${turnout(1828)}% pada 1828 dan ${turnout(1840)}% pada 1840.</p>
      <p><b>1824 dan 1828.</b> Pada 1824 empat kandidat Demokrat-Republik maju. Andrew Jackson unggul dengan ${jackson24[1]} suara elektoral dan sekitar ${M.E1824_POP[0][1]}% suara rakyat, John Quincy Adams meraih ${adams24[1]}, William Crawford ${crawford24[1]}, dan Henry Clay ${clay24[1]}; tak seorang pun meraih ${M.E1824_MAJ} yang dibutuhkan. DPR memilih di antara tiga teratas, satu suara per negara bagian, dan Clay, Ketua DPR, mendukung Adams, yang menang dengan ${adams24[2]} negara bagian. Ketika Adams menunjuk Clay sebagai menteri luar negeri, kaum Jacksonian berteriak “<b>kesepakatan korup</b>.” Pada 1828 Jackson mengalahkan Adams ${M.E1828[0][1]} banding ${M.E1828[1][1]}.</p>
      <p><b>Partai.</b> Martin Van Buren membangun Partai Demokrat menjadi partai massa modern yang pertama: surat kabar, komite lokal, rapat umum, dan kesetiaan yang dibalas dengan jabatan (<b>sistem rampasan</b>, yang dibela Jackson sebagai pergiliran jabatan). Konvensi nominasi nasional, yang pertama kali digelar Partai Anti-Mason pada 1831, menggantikan pemilihan kandidat lewat kaukus Kongres. Para penentang Jackson membentuk <b>Whig</b> pada pertengahan 1830-an, dan <b>Sistem Partai Kedua</b>, Demokrat melawan Whig, pun lahir. Pada 1840 kaum Whig mengalahkan Demokrat dengan permainan mereka sendiri lewat kampanye “pondok kayu dan sari apel keras” untuk William Henry Harrison, yang meraih ${M.E1840[0][1]} suara elektoral melawan ${M.E1840[1][1]}.</p>`,
    cam: { target: [ST.vote - 1.4, 1.1, 0], az: 0, el: 6, dist: 46 }, lit: 'turnout', look: {}, scene: 'vote',
    fig: "Partisipasi pemilih, dan pemilu 1824 dan 1828",
  },
  {
    kicker: '4.8', title: "Jackson dan kekuasaan federal", sub: "Perang Bank, nullifikasi, pemindahan paksa suku Indian",
    body: `
      <p class="lede">Andrew Jackson memakai kepresidenan lebih keras daripada presiden mana pun sebelumnya: untuk menghancurkan bank nasional, menghadapi South Carolina, dan memindahkan bangsa-bangsa di tenggara ke barat Sungai Mississippi.</p>
      <table class="data">
        <tr><th></th><th>Demokrat (Jackson, Van Buren)</th><th>Whig (Clay, Webster)</th></tr>
        ${row(["bank nasional", "menentang: monster hak istimewa", "mendukung: uang dan kredit yang sehat"])}
        ${row(['tariffs', 'lower', 'protective'])}
        ${row(["perbaikan infrastruktur", "oleh negara-negara bagian", "dibiayai pemerintah federal (Sistem Amerika)"])}
        ${row(["kepresidenan", "kuat, pembela rakyat", "lebih lemah; mereka menjuluki Jackson “Raja Andrew”"])}
        ${row(['strength', "petani kecil, pekerja, Selatan dan Barat, imigran", "pelaku bisnis, Utara yang komersial, reformis evangelis"])}
      </table>
      <p><b>Perang Bank.</b> Jackson memveto jalan federal di dalam Kentucky (<b>Maysville Road</b>, 1830) dan, pada ${M.BANKWAR.veto}, pembaruan piagam dini Bank Kedua milik Nicholas Biddle, dengan menyebutnya monopoli istimewa. Ia mengalahkan Clay pada 1832, ${M.E1832[0][1]} suara elektoral melawan ${M.E1832[1][1]}, dan pada ${M.BANKWAR.removal} memindahkan simpanan federal ke “bank kesayangan” negara bagian. Kredit longgar memicu ledakan harga tanah; <b>Specie Circular</b> Jackson (${M.BANKWAR.specie}) mewajibkan emas atau perak untuk membeli tanah publik, dan <b>Panik ${M.BANKWAR.panic}</b> menimpa penggantinya, Van Buren.</p>
      <p><b>Nullifikasi.</b> <b>Tarif 1828</b> (“Kekejian”) membuat South Carolina murka. Wakil Presiden John C. Calhoun secara anonim menulis <i>South Carolina Exposition and Protest</i>, dengan berargumen, seperti Resolusi Kentucky dan Virginia dari Jefferson dan Madison, bahwa sebuah negara bagian dapat menolak berlakunya undang-undang yang inkonstitusional. Pada ${M.NULL.ordinance} South Carolina menolak tarif 1828 dan 1832. Jackson menyatakan nullifikasi sebagai pengkhianatan terhadap Uni, dan Kongres meloloskan <b>Force Bill</b> serta <b>Tarif Kompromi</b> (${M.NULL.force}) milik Clay, yang menurunkan tarif selama sepuluh tahun. Kedua pihak mengklaim menang.</p>
      <p><b>Pemindahan paksa suku Indian.</b> Para pemukim perbatasan menginginkan tanah pribumi, dan suku Cherokee, yang punya bahasa tulis, surat kabar, dan konstitusi, menolak meninggalkan Georgia. <b>Undang-Undang Pemindahan Suku Indian</b> (${M.REMOVAL_ACT.signed}) lolos di Senat ${M.REMOVAL_ACT.senate.join('–')} dan di DPR ${M.REMOVAL_ACT.house.join('–')}. Dalam <i>Cherokee Nation v. Georgia</i> (1831) Mahkamah menyebut Cherokee “bangsa dependen domestik”; dalam <i>Worcester v. Georgia</i> (1832) Mahkamah memutuskan bahwa hukum Georgia tidak berlaku di wilayah Cherokee. Jackson tidak menegakkannya. Sekelompok minoritas menandatangani Perjanjian New Echota (1835) meski Kepala Suku <b>John Ross</b> memprotes, dan pada 1838–39 tentara memaksa ${M.CHEROKEE.removed} orang Cherokee ke barat dalam <b>Jalur Air Mata</b>; ${M.CHEROKEE.died} meninggal, menurut perkiraan sezaman. Suku Choctaw, Creek, Chickasaw, dan Seminole juga dipindahkan. Sebagian melawan dengan senjata: suku Sauk di bawah Black Hawk (1832), dan suku Seminole dalam Perang Seminole Kedua (1835–42).</p>`,
    cam: { target: mapP('jack', -86.0, 32.6), az: 0, el: 54, dist: 70 }, lit: 'routes', look: {}, scene: 'removal',
    fig: "Pemindahan paksa suku Indian dan Perang Bank",
  },
  {
    kicker: '4.9', title: "Perkembangan budaya Amerika", sub: "romantisisme, transendentalisme, sastra nasional",
    body: `
      <p class="lede">Orang Amerika berusaha menciptakan budaya sendiri, dan membuatnya dari tema Amerika, bentuk Eropa, dan kepekaan daerah mereka.</p>
      <p><b>Romantisisme</b>, dari Eropa, menjunjung perasaan, alam, individu, dan keyakinan bahwa manusia dan masyarakat dapat disempurnakan. Di Amerika, aliran ini bertemu dengan bangsa baru yang mencari suaranya sendiri.</p>
      <table class="data">
        <tr><th>tahun</th><th>siapa</th><th>karya</th></tr>
        ${M.WORKS.map(([y, who, w, note]) => row([y, who, `<i>${w}</i>: ${note}`])).join('')}
      </table>
      <p><b>Sastra.</b> Washington Irving dan James Fenimore Cooper menulis legenda Amerika dan perbatasan; kamus Noah Webster menetapkan ejaan Amerika. Edgar Allan Poe menjelajahi sisi yang lebih gelap, sebuah Gotik Amerika. Nathaniel Hawthorne dan Herman Melville meragukan bahwa manusia dapat disempurnakan.</p>
      <p><b>Transendentalisme.</b> Ralph Waldo Emerson (<i>Nature</i>, 1836) mengajarkan bahwa kebenaran datang dari intuisi dan alam, bukan tradisi, dan mendorong orang Amerika menuju kemandirian intelektual dan percaya diri. Henry David Thoreau tinggal di Walden Pond dan masuk penjara daripada membayar pajak yang mendukung perbudakan dan Perang Meksiko (“Civil Disobedience,” 1849). Margaret Fuller menyunting jurnal mereka, <i>The Dial</i>, dan memperjuangkan kesetaraan perempuan. Cita-cita mereka menyuburkan gerakan reformasi dan komunitas utopis seperti Brook Farm.</p>
      <p><b>Seni dan arsitektur.</b> Thomas Cole dan <b>Hudson River School</b> melukis lanskap Amerika sebagai agung dan nasional; pelukis Afrika-Amerika Robert Duncanson bekerja dalam tradisi yang sama. Bangunan <b>Kebangkitan Yunani</b>, dari Bank Kedua di Philadelphia hingga gedung parlemen negara bagian dan rumah pertanian, mengaitkan republik dengan demokrasi kuno.</p>
      <p><b>Suara-suara lain.</b> Alexis de Tocqueville, orang Prancis, menilai orang Amerika egaliter, gemar bergabung dalam perkumpulan, dan individualistis (<i>Democracy in America</i>, 1835). Narasi para budak seperti karya Frederick Douglass termasuk buku yang paling banyak dibaca pada zamannya. Budaya populer mencakup penny press dan pertunjukan minstrel, tempat para penampil kulit putih berwajah hitam mengolok-olok orang Afrika-Amerika: hiburan nasional yang dibangun di atas rasisme.</p>`,
    cam: { target: [ST.cult + 0.3, 1.1, 0], az: 0, el: 18, dist: 50 }, lit: 'books', look: {}, scene: 'culture',
    fig: "Buku, bangunan, dan lanskap Amerika",
  },
  {
    kicker: '4.10', title: "Kebangkitan Besar Kedua", sub: "kebangkitan rohani dan demokratisasi agama",
    body: `
      <p class="lede">Dari sekitar 1800 hingga 1840-an, gelombang kebangkitan rohani Protestan melanda negeri ini: Kebangkitan Besar Kedua. Ajaran ini menyatakan bahwa siapa pun dapat memilih keselamatan, dan mengutus orang-orang yang selamat untuk menyempurnakan dunia.</p>
      <p><b>Penyebab</b>, menurut istilah College Board:</p>
      <table class="data">
        <tr><th>penyebab</th><th>bagaimana ia menyuburkan kebangkitan</th></tr>
        ${row(["keyakinan demokratis dan individualistis", "jika orang biasa bisa memerintah, orang biasa juga bisa memilih untuk diselamatkan, tanpa izin dari pendeta yang terpelajar"])}
        ${row(["tanggapan terhadap rasionalisme", "melawan nalar dingin Pencerahan dan deisme: agama dari hati"])}
        ${row(["revolusi pasar", "kota-kota baru, kerja upahan, dan kecemasan tentang minuman keras dan kekacauan; kelas menengah baru menginginkan tatanan moral"])}
        ${row(["mobilitas sosial dan geografis", "pemukim di perbatasan tanpa gereja; penunggang sirkuit dan pertemuan kemah menjangkau mereka"])}
      </table>
      <p>Di perbatasan, <b>pertemuan kemah</b> menarik seluruh distrik selama berhari-hari khotbah; perkiraan jumlah massa di <b>Cane Ridge</b>, Kentucky, pada ${M.REVIVAL.caneRidge} berkisar dari ${M.REVIVAL.crowd}. Penunggang sirkuit Metodis seperti Peter Cartwright dan pengkhotbah-petani Baptis tidak memerlukan gelar perguruan tinggi. Kaum Metodis tumbuh dari ${M.REVIVAL.meth0}% jemaat gereja Amerika pada 1776 menjadi ${M.REVIVAL.meth1}% pada 1850.</p>
      <p>Di kota-kota di barat New York, yang begitu sering disapu kebangkitan rohani hingga dijuluki <b>distrik hangus</b>, <b>Charles Grandison Finney</b> memakai “langkah-langkah baru”: bangku kecemasan, pertemuan malam demi malam, perempuan berdoa di depan umum. Khotbahnya berjudul “Sinners Bound to Change Their Own Hearts” (1834) memutus ajaran Calvinis bahwa Allah telah memilih orang-orang yang selamat. Kebangkitannya di Rochester (${M.REVIVAL.rochester}) meyakinkan para pemilik pabrik, yang kemudian menekankan kesederhanaan hidup kepada para pekerjanya.</p>
      <p>Perempuan merupakan sebagian besar petobat dan mengelola sebagian besar perkumpulan gereja. Orang Afrika-Amerika membangun gereja mereka sendiri: <b>African Methodist Episcopal Church</b> milik Richard Allen menjadi denominasi pada ${M.REVIVAL.ame}, dan pengkhotbah seperti Jarena Lee dan Harry Hosier menarik pendengar kulit hitam dan putih.</p>
      <p>Kebangkitan ini juga melahirkan iman-iman baru. Joseph Smith menerbitkan Kitab Mormon pada ${M.REVIVAL.bookMormon} dan mendirikan Gereja Yesus Kristus dari Orang-Orang Suci Zaman Akhir; terusir dari New York, Ohio, Missouri, dan Illinois (tempat Smith dibunuh pada 1844), kaum Mormon mengikuti Brigham Young ke Utah pada 1846–47. Pengikut William Miller menantikan kedatangan Kristus pada 1843–44. Kaum Shaker hidup dalam komunitas selibat. Dan keyakinan bahwa orang yang selamat harus melawan dosa meluncurkan gerakan-gerakan reformasi pada halaman berikutnya.</p>`,
    cam: { target: [ST.rev + 1.4, 0.6, -0.8], az: 0, el: 34, dist: 48 }, lit: 'converts', look: {}, scene: 'revival',
    fig: "Sebuah pertemuan kemah",
  },
  {
    kicker: '4.11', title: "Zaman reformasi", sub: "antialkohol, penghapusan perbudakan, sekolah, rumah sakit jiwa, hak perempuan",
    body: `
      <p class="lede">Terinspirasi kebangkitan rohani dan keyakinan romantis pada kesempurnaan manusia, orang Amerika membentuk perkumpulan sukarela untuk mengubah perilaku individu dan membenahi lembaga-lembaga, sebagian besar di luar pemerintah.</p>
      <p><b>Gerakan antialkohol</b> adalah yang terbesar. Orang Amerika berusia 15 tahun ke atas minum sekitar ${alc(1830)} galon alkohol murni per orang pada 1830; American Temperance Society (1826) dan kemudian Washingtonians (1840), yang banyak anggotanya mantan pemabuk, mendorong ikrar berpantang, dan pada 1845 angkanya menjadi ${alc(1845)}.</p>
      <p><b>Antiperbudakan.</b> Negara-negara bagian utara telah menghapus perbudakan atau meloloskan undang-undang pembebasan bertahap (orang terakhir yang diperbudak di New York dibebaskan pada 1827), sehingga penduduk kulit hitam yang merdeka bertambah, meski negara bagian membatasi hak pilih, pendidikan, dan permukiman orang kulit hitam. <b>American Colonization Society</b> (1816) mengusulkan mengirim orang kulit hitam merdeka ke Afrika (Liberia); sebagian besar pemimpin kulit hitam merdeka menolaknya. <i>Liberator</i> karya <b>William Lloyd Garrison</b> (1831) menuntut pembebasan segera, dan <b>American Anti-Slavery Society</b> (1833) membanjiri negeri dengan petisi dan pamflet seperti <i>American Slavery As It Is</i> (1839) karya Theodore Weld dan kakak beradik Grimké. <b>Gag rule</b> DPR (1836–44) menyimpan petisi antiperbudakan tanpa dibaca, dan massa menyerang kaum abolisionis, membunuh editor Elijah Lovejoy (1837). Gerakan itu terpecah pada 1840; Liberty Party membawa perjuangan itu ke politik. Jauh lebih banyak orang utara yang antiperbudakan daripada abolisionis: mereka menentang menyebarnya perbudakan, bukan perbudakan di tempat yang sudah ada.</p>
      <table class="data">
        <tr><th>reformasi</th><th>tokoh dan tonggak</th></tr>
        ${row(["sekolah umum", "Horace Mann, sekretaris pertama Dewan Pendidikan Massachusetts (1837): sekolah umum yang dibiayai pajak"])}
        ${row(["rumah sakit jiwa dan penjara", "memorial Dorothea Dix kepada badan legislatif negara bagian (sejak 1843) untuk rumah sakit bagi penderita gangguan jiwa; penitensiari"])}
        ${row(["sekolah untuk tunarungu", "Thomas Gallaudet dan Laurent Clerc, Hartford (1817)"])}
        ${row(["pendidikan tinggi", "Oberlin (1833): perempuan sejak berdiri, mahasiswa kulit hitam sejak 1835"])}
        ${row(['utopias', "Brook Farm dan Fruitlands (transendentalis), kaum Shaker, New Harmony, Oneida (1848)"])}
      </table>
      <p><b>Hak perempuan</b> tumbuh dari gerakan penghapusan perbudakan, tempat perempuan belajar berorganisasi dan berbicara lalu disuruh diam. Dilarang masuk ke ruang sidang World Anti-Slavery Convention di London (1840), Lucretia Mott dan Elizabeth Cady Stanton bertemu di sana; bersama Mary M’Clintock dan lainnya mereka menyerukan <b>Konvensi Seneca Falls</b> (${M.SENECA.dates}). <b>Deklarasi Sentimen</b>-nya, yang meniru Deklarasi Kemerdekaan, menyatakan “bahwa semua laki-laki dan perempuan diciptakan setara” dan mendaftar keluhan perempuan: tidak ada hak pilih, tidak ada hak milik dalam pernikahan, tidak ada akses ke sebagian besar perguruan tinggi dan profesi. ${M.SENECA.women} perempuan dan ${M.SENECA.men} laki-laki menandatanganinya; tuntutan hak pilih lolos tipis, dengan dukungan Frederick Douglass. Seiring waktu, muncul perdebatan tentang apakah tujuan gerakan itu perlu dipersempit hanya untuk perempuan kulit putih.</p>`,
    cam: { target: [ST.ref - 0.4, 0.5, 0], az: 0, el: 6, dist: 46 }, lit: 'reforms', look: {}, scene: 'reform',
    fig: "Gerakan antialkohol dan perkumpulan reformasi",
  },
  {
    kicker: '4.12', title: "Orang Afrika-Amerika di republik awal", sub: "komunitas, perlawanan, dan perjuangan untuk kebebasan",
    body: `
      <p class="lede">Orang Afrika-Amerika, baik yang diperbudak maupun yang bebas, membangun komunitas dan strategi untuk melindungi keluarga dan martabat mereka, melawan perbudakan, dan ikut dalam upaya politik untuk mengakhirinya.</p>
      <table class="data">
        <tr><th>sensus</th><th>diperbudak</th><th>bebas</th></tr>
        ${M.CENSUS.map(([y, f, s]) => row([y, n(s), n(f)])).join('')}
      </table>
      <p>Kongres melarang impor orang Afrika yang diperbudak mulai ${M.BLACK.importBan}, tetapi jumlah penduduk yang diperbudak terus bertambah lewat kelahiran alami, dari ${n(census(1800)[2])} pada 1800 menjadi ${n(census(1850)[2])} pada 1850. Penduduk kulit hitam yang bebas juga bertambah, terutama di Utara dan Selatan Atas, karena negara bagian utara menghapus perbudakan dan sebagian pemilik membebaskan budaknya.</p>
      <p><b>Komunitas yang diperbudak.</b> Hukum tidak mengakui pernikahan orang yang diperbudak, dan penjualan bisa memisahkan keluarga mana pun, sehingga mereka membangun jaringan kerabat yang luas dan menamai anak dengan nama kerabat. Mereka membentuk agama Kristen mereka sendiri, berkumpul diam-diam jauh dari pendeta para pemilik, menyanyikan spiritual tentang pembebasan; sebagian, seperti cendekiawan Afrika Barat Omar ibn Said, tetap memeluk Islam. Di New Orleans, orang kulit berwarna yang diperbudak dan yang bebas berkumpul setiap hari Minggu di Congo Square untuk berdagang, menabuh drum, dan menari. Perlawanan sehari-hari, memperlambat kerja, merusak alat, melarikan diri, jauh lebih umum daripada pemberontakan.</p>
      <p><b>Pemberontakan.</b> Di Selatan, gerakan antiperbudakan yang terorganisasi sebagian besar terbatas pada pemberontakan orang yang diperbudak, yang semuanya dihancurkan:</p>
      <table class="data">
        <tr><th>tahun</th><th>pemberontakan atau komplotan</th></tr>
        ${M.REVOLTS.map(([y, r]) => row([y, r])).join('')}
      </table>
      <p>Pemberontak Nat Turner membunuh sekitar ${M.BLACK.turnerKilled} orang kulit putih sebelum milisi menumpas mereka; Turner digantung, puluhan orang kulit hitam dibunuh sebagai pembalasan, dan negara bagian selatan memperketat aturan perbudakan, melarang mengajar orang yang diperbudak membaca, dan membatasi orang kulit hitam yang bebas. Di Bangsa Cherokee, orang yang diperbudak memberontak pada 1842.</p>
      <p><b>Komunitas bebas.</b> Orang kulit hitam bebas di Utara mendirikan gereja (Gereja AME; African Meeting House di Boston, 1806), sekolah, serta perkumpulan saling membantu dan sastra. Mereka bersuara sendiri lewat cetakan: surat saudagar James Forten menentang rancangan undang-undang Pennsylvania untuk melarang pendatang kulit hitam (1813); <i>Freedom’s Journal</i> (${M.BLACK.freedomsJournal}), surat kabar pertama milik orang kulit hitam; <i>Appeal</i> karya David Walker (${M.BLACK.walker}), yang mendesak orang yang diperbudak untuk melawan; pidato-pidato Maria Stewart; konvensi nasional orang kulit hitam sejak 1830. Sebagian besar menolak kolonisasi: ini negeri mereka. Frederick Douglass, yang lolos dari perbudakan pada 1838, menjadi suara abolisi yang paling kuat.</p>
`,
    cam: { target: [ST.blk, 0.4, 0], az: 0, el: 6, dist: 46 }, lit: 'enslaved', look: {}, scene: 'black',
    fig: "Orang Afrika-Amerika yang diperbudak dan yang bebas, 1800–1850",
  },
  {
    kicker: '4.13', title: "Masyarakat Selatan pada awal republik", sub: "kapas, perluasan perbudakan ke barat, dan identitas kedaerahan",
    body: `
      <p class="lede">Kapas membuat Selatan kaya, membawa perbudakan ke barat, dan membuat kawasan itu berbeda dari yang lain. Pada 1850 Selatan menghasilkan sebagian besar kapas dunia dengan tenaga lebih dari tiga juta orang yang diperbudak.</p>
      <p><b>Mesin pemisah biji kapas</b> buatan Eli Whitney (${M.SOUTH.gin}; dipatenkan ${M.SOUTH.patent}) melepaskan serat dari biji lengket kapas berserat pendek, yang tumbuh hampir di mana saja di Selatan, berkali-kali lebih cepat daripada dengan tangan. Pabrik-pabrik Inggris lalu New England membeli semua yang bisa ditanam Selatan. Hasil panen naik dari sekitar ${cot(1800)} bal pada 1800 menjadi ${cot(1830)} pada 1830 dan ${cot(1850)} pada 1850 (total tiap deret data berbeda), dan kapas menjadi ekspor utama negara itu.</p>
      <p><b>Ke barat, ke tanah baru.</b> Tembakau dan kapas menguras kesuburan tanah di Tenggara, sehingga para pemilik budak memindahkan perkebunan mereka ke barat Pegunungan Appalachia, ke <b>Black Belt</b> yang subur di Alabama dan Mississippi, Lembah Mississippi, Louisiana, Arkansas, dan Texas, di atas tanah yang direbut dari bangsa-bangsa yang dipindahkan paksa. Mereka membawa orang yang diperbudak dan membeli lebih banyak dari Selatan Atas: <b>perdagangan budak dalam negeri</b> memaksa sekitar satu juta orang dari Virginia, Maryland, dan Carolina pindah ke Selatan Dalam antara 1790 dan 1860 (perkiraan beragam), memecah keluarga hingga ratusan ribu. Perbudakan tumbuh, bukannya padam seperti harapan sebagian pendiri negara.</p>
      <table class="data">
        <tr><th>orang kulit putih Selatan</th><th></th></tr>
        ${row(['planters', "elite kecil (menurut satu definisi umum, pemilik 20 budak atau lebih) yang menguasai sebagian besar orang yang diperbudak dan sebagian besar kekuasaan politik"])}
        ${row(["pemilik budak yang lebih kecil", "petani yang memiliki beberapa budak"])}
        ${row(["petani yeoman", "mayoritas: tidak memiliki budak; menanam pangan dan sedikit kapas; bercita-cita memiliki tanah dan budak"])}
        ${row(["orang kulit putih miskin", "penyewa dan buruh di tanah yang tandus"])}
      </table>
      <p>Meskipun sebagian besar orang kulit putih Selatan tidak memiliki budak, sebagian besar pemimpin Selatan berpendapat bahwa perbudakan adalah bagian dari cara hidup Selatan. Mereka beralih dari menyebutnya “kejahatan yang diperlukan” menjadi membelanya, bersama John C. Calhoun (${M.SOUTH.positiveGood}), sebagai “kebaikan positif” yang memberadabkan dan merawat orang yang diperbudak: <b>paternalisme</b>. Ras yang sama menyatukan orang kulit putih miskin dengan para pemilik perkebunan.</p>
      <p><b>Identitas kedaerahan</b> yang khas tumbuh dari ketergantungan pada ekspor komoditas (kapas, tembakau, padi, gula): lebih sedikit kota, pabrik, jalur kereta, sekolah, dan imigran dibanding Utara; budaya kehormatan; gereja-gereja evangelis yang akan berpisah dari saudara-saudara mereka di utara karena perbudakan pada 1844–45. Meski begitu, kapas Selatan mengikat Selatan pada pabrik tekstil, bank, dan pelayaran Utara, serta pada Inggris.</p>
`,
    cam: { target: [ST.south - 0.4, 0.7, 0], az: 0, el: 12, dist: 48 }, lit: 'gin', look: {}, scene: 'south',
    fig: "Mesin pemisah biji kapas; kapas dan perbudakan, 1800–1850",
  },
  {
    kicker: '4.14', title: "Sebab-akibat di Periode 4", sub: "apa menyebabkan apa, 1800–1848",
    body: `
      <p class="lede">Sebab-akibat bertanya mengapa sesuatu terjadi dan apa yang ditimbulkannya. Di Periode 4, tiga penggerak, demokrasi, pasar, dan ekspansi, terus saling memicu, dan masing-masing memberi makan konflik soal perbudakan.</p>
      <p>Gambar ini merangkai periode itu dalam satu lajur. Di atas para presiden, setiap busur berjalan dari sebab ke akibat:</p>
      <table class="data">
        <tr><th>sebab</th><th>akibat</th><th>bagaimana</th></tr>
        ${row(["mesin pemisah biji kapas (1793)", "Kompromi Missouri (1820)", "kapas yang menguntungkan membawa perbudakan ke barat; setiap negara bagian baru memaksa munculnya soal keseimbangan"])}
        ${row(["Embargo (1807), Perang 1812", "pabrik-pabrik New England (Waltham, 1814)", "terputus dari barang Inggris, para saudagar menanamkan modal ke manufaktur"])}
        ${row(["Bank Kedua didirikan (1816)", "Veto atas Bank (1832)", "Kaum Jacksonian melihatnya sebagai monopoli istimewa; Perang Bank pun menyusul"])}
        ${row(["Specie Circular (1836)", "Panik 1837", "tuntutan emas dan perak untuk membeli tanah menekan kredit setelah ledakan spekulasi"])}
        ${row(["Cane Ridge dan kebangkitan rohani (1801–)", "Perhimpunan Antiperbudakan (1833)", "Kebangkitan Besar Kedua menjadikan perbudakan dosa yang harus dilawan sekarang juga"])}
        ${row(["Tarif Kekejian (1828)", "nullifikasi (1832)", "Para pemilik perkebunan Carolina Selatan menganggap tarif itu pajak bagi mereka demi Utara"])}
        ${row(["Undang-Undang Pemindahan Indian (1830)", "Jejak Air Mata (1838)", "tuntutan para pemukim akan tanah dan kapas, dan penolakan Jackson menegakkan putusan <i>Worcester</i>"])}
        ${row(["perempuan dilarang hadir di London (1840)", "Seneca Falls (1848)", "abolisi mengajarkan perempuan berorganisasi dan menunjukkan pengecualian atas diri mereka sendiri"])}
      </table>
      <p><b>Sebab jangka panjang.</b> Revolusi pasar mengikat Utara dan Midwest menjadi satu dan membangun kelas menengah utara yang nilai-nilainya, kesederhanaan, pendidikan, kerja bebas, mendorong reformasi. Kapas mengikat Selatan pada perbudakan dan pada pasar dunia. Hak pilih laki-laki kulit putih yang lebih luas menjadikan partai sebagai jalan menuju kekuasaan, dan partai berusaha menjauhkan perbudakan dari agenda; aturan pembungkaman menunjukkan betapa sulitnya hal itu.</p>
      <p><b>Perubahan dan kesinambungan.</b> Yang berubah: ukuran negara, hak pilih, ekonomi, agama. Yang berlanjut: pengecualian perempuan, orang kulit hitam, dan penduduk asli Amerika dari demokrasi; perbudakan, kini lebih besar dan lebih menguntungkan; dan perdebatan yang dimulai pada 1790-an tentang kekuasaan federal, dari Bank hingga nullifikasi.</p>
      <p><b>Menuju Periode 5.</b> Texas dianeksasi pada 1845; perang dengan Meksiko (1846–48) menambah Cession Meksiko. Apakah perbudakan boleh mengikuti bendera ke tanah itu, pertanyaan yang hanya ditunda oleh Kompromi Missouri, memecah Sistem Partai Kedua dan menuju Perang Saudara.</p>
`,
    cam: { target: [ST.cause - 1.8, 0.3, -2.6], az: 0, el: 64, dist: 80 }, lit: 'events', look: {}, scene: 'cause',
    fig: "Periode 4: sebab dan akibat",
  },
];

const yr = y => `${Math.floor(y)}`;
export const PLATES = {
  naland: { text: "Amerika Utara di luar Amerika Serikat: Amerika Utara Britania di utara (biru selama perang), Spanyol lalu Meksiko di selatan dan barat.", facts: () => [] },
  us: { text: "Amerika Serikat: negara bagian lebih tinggi, wilayah lebih rendah. Ia tumbuh lewat pembelian, perjanjian, aneksasi, dan penaklukan.", facts: s => { const y = M.coverYear(s.still ? M.STILL.cover : s.c); return [['year', yr(y)], ['states', `${M.statesIn(y)}`], ["tambahan terbaru", M.lastAcq(y).name]]; } },
  purchase: { text: "Pembelian Louisiana, 1803: separuh barat cekungan Mississippi, dibeli dari Prancis. Luas negara kira-kira berlipat ganda.", facts: () => [['area', `${n(M.LP.area)} mil persegi`], ['price', M.ACQ[1].price], ["per acre", `${M.LP_ACRE.toFixed(1)}¢`]] },
  spain: { text: "Kekaisaran Spanyol di Amerika Utara, merdeka sebagai Meksiko sejak 1821. Amerika Serikat mengambil Florida dari Spanyol (1819), serta Texas (1845) dan Cession Meksiko (1848) dari Meksiko.", facts: () => [["Meksiko merdeka", '1821']] },
  third: { text: "Tanah yang tidak dikuasai satu negara saja: Wilayah Oregon, yang diduduki bersama oleh Amerika Serikat dan Inggris berdasarkan Konvensi 1818 hingga Perjanjian Oregon 1846; dan Republik Texas, 1836–45.", facts: () => [["Oregon dibagi pada", '49°, 1846'], ["Texas dianeksasi", '1845']] },
  lewis: { text: "Corps of Discovery, dipimpin Meriwether Lewis dan William Clark: menyusuri Missouri ke hulu, melintasi Pegunungan Rocky, menyusuri Columbia ke hilir hingga Pasifik, lalu kembali.", facts: s => [['now', M.lcStep(s.still ? M.STILL.lc : s.c)], ['out', "Mei 1804"], ['back', "September 1806"]] },
  free: { text: "Negara bagian bebas, dan bagian Pembelian yang tertutup bagi perbudakan di utara 36°30′ (kecuali Missouri).", facts: s => [["negara bagian bebas", `${M.moCount(s.still ? M.STILL.mo : s.c).free}`]] },
  slave: { text: "Negara bagian budak, termasuk Missouri sejak 1821, dan bagian Pembelian di selatan 36°30′ (Wilayah Arkansas).", facts: s => [["negara bagian budak", `${M.moCount(s.still ? M.STILL.mo : s.c).slave}`]] },
  line: { text: "Garis Kompromi Missouri: perbudakan dilarang di Pembelian Louisiana sebelah utara 36°30′, kecuali di Missouri. Garis ini bertahan hingga Undang-Undang Kansas–Nebraska 1854.", facts: s => { const c = M.moCount(s.still ? M.STILL.mo : s.c); return [['now', M.moStep(s.still ? M.STILL.mo : s.c)], ["bebas · budak", `${c.free} · ${c.slave}`]]; } },
  senate: { text: "Keseimbangan Senat: pada 1819 Uni memiliki negara bagian budak sebanyak negara bagian bebas, sehingga Selatan bisa menghadang di Senat apa yang diloloskan Utara yang lebih padat penduduknya di DPR. Masuknya Maine sebagai negara bagian bebas membuat Missouri bisa masuk sebagai negara bagian budak dengan keseimbangan tetap terjaga.", facts: s => { const c = M.moCount(s.still ? M.STILL.mo : s.c); return [["negara bagian bebas", `${c.free}`], ["negara bagian budak", `${c.slave}`], ['senators', `${c.free * M.SENATORS} · ${c.slave * M.SENATORS}`]]; } },
  canada: { text: "Amerika Utara Britania (Kanada Hulu dan Hilir): invasi Amerika pada 1812–13 gagal.", facts: () => [] },
  battles: { text: "Pertempuran Perang 1812, menyala saat perang mencapainya: merah tempat Amerika menang, biru tempat Inggris menang.", facts: s => { const y = M.warYear(s.still ? M.STILL.war : s.c), b = M.BATTLES.filter(r => r[0] <= y).pop(); return [['date', M.fmtMonth(y)], ['latest', b ? b[1] : "Tippecanoe, Nov 1811"]]; } },
  fleet: { text: "Armada Inggris pada 1814: menyusuri Chesapeake untuk membakar Washington dan menyerang Baltimore, lalu ke Teluk, tempat Jackson menghentikan pasukan yang didaratkan di selatan New Orleans.", facts: () => [["Washington dibakar", "24 Agustus 1814"], ["New Orleans", "8 Januari 1815"]] },
  eastland: { text: "Amerika Serikat bagian timur, dari Atlantik hingga Mississippi.", facts: () => [] },
  roads: { text: "Jalan Nasional (National Road), dimulai di Cumberland, Maryland, pada 1811: dibiayai pemerintah federal, mencapai Wheeling di Sungai Ohio pada 1818 dan terus melintasi Ohio.", facts: s => [['year', yr(M.eastYear(s.still ? M.STILL.east : s.c))]] },
  canals: { text: "Kanal: Kanal Erie (1825) menghubungkan Danau-Danau Besar dengan Sungai Hudson dan Kota New York; Ohio dan Pennsylvania membangun kanal sendiri untuk bersaing.", facts: () => [["Kanal Erie", `${M.ERIE.miles} mil, ${M.ERIE.locks} pintu air`], ["ongkos kirim per ton", `$${M.ERIE.before} → sekitar $${M.ERIE.after}`]] },
  rails: { text: "Jalur kereta: Baltimore and Ohio (berizin 1827) dan Charleston and Hamburg (136 mil, 1833) termasuk yang pertama.", facts: () => M.RAIL.map(([y, mi]) => [`${y}`, `${n(mi)} mi`]) },
  wire: { text: "Jalur telegraf Morse dari Washington ke Baltimore, 1844: berita kini bergerak lebih cepat daripada manusia.", facts: () => [["pesan pertama", "24 Mei 1844"]] },
  steam: { text: "Kapal uap: Clermont milik Robert Fulton berlayar dari New York menyusuri Hudson ke Albany pada 1807, dan sejak 1811 kapal uap hilir-mudik di Ohio dan Mississippi, membawa hasil panen dari barat ke hilir dan barang kembali ke hulu melawan arus.", facts: () => M.RIVERS.map(([r, y]) => [r, `from ${y}`]) },
  cities: { text: "Kota-kota di sepanjang jalur. New York, di muara perdagangan Kanal Erie, menjadi pelabuhan terbesar negara itu; Chicago, Cincinnati, dan Buffalo tumbuh dari lalu lintas barat.", facts: () => [["New York → Chicago, 1800", `${tr(1800, "Chicago")} days`], ['1830', `${tr(1830, "Chicago")} days`], ['1857', `${tr(1857, "Chicago")} days`]] },
  railboard: { text: "Panjang jalur kereta yang beroperasi, dalam mil.", facts: () => M.RAIL.map(([y, mi]) => [`${y}`, `${n(mi)} mi`]) },
  river: { text: "Air terjun Sungai Merrimack, dialirkan lewat kanal ke pabrik-pabrik: Lowell berjalan dengan tenaga air.", facts: () => [] },
  mill: { text: "Pabrik di Lowell: bata, empat lantai atau lebih, setiap proses dari kapas mentah hingga kain di bawah satu atap, sistem Waltham–Lowell.", facts: () => [["Waltham", `${M.MILL.waltham}`], ["Pabrik pertama Lowell", `${M.MILL.lowell}`]] },
  wheel: { text: "Kincir air memutar poros tegak dan poros transmisi di setiap lantai; sabuk kulit menyalurkan tenaga ke setiap mesin.", facts: () => [] },
  looms: { text: "Mesin carding menyisir kapas, rangka pemintal memilinnya menjadi benang, dan alat tenun mesin menenunnya menjadi kain.", facts: () => [] },
  goods: { text: "Kapas masuk, kain keluar: bal kapas Selatan hasil kerja budak masuk di lantai dasar, dan gulungan kain jadi keluar dari lantai paling atas. Pabrik-pabrik itu mengikat buruh upahan New England dengan para budak di Selatan.", facts: s => [['now', M.millStep(s.still ? M.STILL.mill : s.c)]] },
  boarding: { text: "Asrama perusahaan: para perempuan tinggal di bawah aturan pengawas, dengan jam malam dan ibadah gereja hari Minggu.", facts: () => [] },
  workers: { text: "Para perempuan pekerja pabrik: muda, belum menikah, dari pertanian New England, bekerja dengan upah selama beberapa tahun.", facts: s => [['now', M.millStep(s.still ? M.STILL.mill : s.c)], ["pekan kerja", `sekitar ${M.MILL.hours} jam`], ["pemogokan (turn-outs)", M.MILL.strikes.join(', ')]] },
  immig: { text: "Imigran per dasawarsa: sebagian besar datang ke kota-kota utara, terutama orang Irlandia dan Jerman.", facts: () => M.IMMIG.map(([d, v]) => [d, n(v)]) },
  turnout: { text: "Tingkat partisipasi pemilih yang memenuhi syarat dalam pemilu presiden: berakhirnya syarat kepemilikan harta, pemilihan elektor oleh rakyat, dan persaingan partai mendorongnya naik.", facts: () => M.TURNOUT.map(([y, p]) => [`${y}`, `${p}%`]) },
  ev: { text: "Suara elektoral. Pada 1824 tak seorang pun meraih mayoritas; pada 1828 Jackson menang dengan mudah.", facts: () => [...M.E1824.map(([who, v]) => [`1824 ${who}`, `${v}`]), ...M.E1828.map(([who, v]) => [`1828 ${who}`, `${v}`])] },
  house: { text: "Pemilihan di DPR pada Februari 1825: setiap delegasi negara bagian memberikan satu suara di antara tiga teratas.", facts: () => M.E1824.slice(0, 3).map(([who, , st]) => [who, `${st} states`]) },
  southland: { text: "Tenggara dan tanah di barat Mississippi, sekitar 1830.", facts: () => [] },
  nations: { text: "Tanah air lima bangsa di tenggara sekitar 1830 (perkiraan). Masing-masing tenggelam saat perjanjiannya ditandatangani dan rakyatnya dipindahkan paksa.", facts: () => M.NATIONS.map(x => [x.name, `${x.treaty[1]}, ${x.treaty[0]}`]) },
  territory: { text: "Wilayah Indian (Indian Territory): tanah di barat Arkansas yang disisihkan untuk bangsa-bangsa yang dipindahkan, sebagian besar Oklahoma masa kini.", facts: () => [] },
  routes: { text: "Rute ke barat, lewat darat dan sungai. Tentara mengawal sebagian besar rombongan; ribuan orang meninggal karena cuaca, penyakit, dan kelaparan.", facts: s => { const y = M.remYear(s.still ? M.STILL.removal : s.c); const on = M.NATIONS.filter(x => y >= x.go[0] && y <= x.go[1] + 0.6).map(x => x.name); return [['year', yr(y)], ["dalam perjalanan", on.join(', ') || '—'], ["Cherokee dipindahkan", M.CHEROKEE.removed], ["Kematian Cherokee", M.CHEROKEE.died]]; } },
  nullify: { text: "Konvensi Carolina Selatan menyatakan tarif 1828 dan 1832 batal dan tidak berlaku di negara bagian itu. Jackson menjawab dengan proklamasi dan Force Bill; Tarif Kompromi Clay tahun 1833 menurunkan tarif, dan negara bagian itu mencabut ordonansinya.", facts: () => [['ordinance', M.NULL.ordinance], ["Proklamasi Jackson", M.NULL.proclamation], ["Force Bill", M.NULL.force], ["Tarif Kompromi", `${M.NULL.compromise}`]] },
  bank: { text: "Bank Kedua Amerika Serikat, di gedung bergaya kuil Yunani di Philadelphia. Jackson memveto perpanjangan izinnya dan memindahkan simpanan pemerintah ke “bank kesayangan” (pet banks) negara bagian.", facts: () => [['veto', M.BANKWAR.veto], ["simpanan ditarik", `${M.BANKWAR.removal}`], ["izin berakhir", `${M.BANK2.expired}`]] },
  books: { text: "Buku-buku Amerika, masing-masing naik pada tahunnya: sastra Amerika tentang pokok-pokok Amerika.", facts: s => { const y = M.cultYear(s.still ? M.STILL.culture : s.c), w = M.WORKS.filter(r => r[0] <= y).pop(); return [['year', yr(y)], ['latest', w ? `${w[1]}, ${w[2]}` : '—']]; } },
  portico: { text: "Kebangkitan Yunani (Greek Revival): tiang dan kuda-kuda atap segitiga untuk bank, gedung legislatif, gereja, dan rumah, republik yang berbusana Athena.", facts: () => [] },
  easel: { text: "Lanskap Hudson River School: pegunungan, sungai berkelok, cahaya, alam liar Amerika sebagai harta nasional. Sungainya berkelok seperti dalam The Oxbow karya Thomas Cole (1836).", facts: () => [["pelukis terkemuka", "Thomas Cole"]] },
  stand: { text: "Mimbar para pengkhotbah dan, di bawahnya, bangku orang berduka atau bangku cemas, tempat para pendosa maju untuk berdoa memohon keselamatan di depan semua orang.", facts: () => [] },
  tents: { text: "Keluarga-keluarga berkemah selama beberapa hari: pertemuan perkemahan juga menjadi acara sosial terbesar dalam setahun di perbatasan.", facts: () => [] },
  crowd: { text: "Kerumunan di pertemuan perkemahan: laki-laki dan perempuan, kulit hitam dan putih, meski biasanya duduk terpisah.", facts: () => [["Cane Ridge, 1801", M.REVIVAL.crowd]] },
  converts: { text: "Para petobat maju ke depan: dalam teologi baru setiap orang bisa memilih keselamatan.", facts: () => [] },
  meth: { text: "Pangsa kaum Metodis dari seluruh penganut agama di Amerika: denominasi para pengkhotbah keliling dan pertemuan perkemahan.", facts: () => [['1776', `${M.REVIVAL.meth0}%`], ['1850', `${M.REVIVAL.meth1}%`]] },
  alcohol: { text: "Galon alkohol murni per tahun per orang Amerika berusia 15 tahun ke atas (perkiraan Rorabaugh): tinggi hingga 1830, lalu turun cepat seiring meluasnya gerakan antialkohol.", facts: s => { const y = M.refYear(s.still ? M.STILL.reform : s.c); return [['year', yr(y)], ['gallons', M.alcohol(y).toFixed(1)]]; } },
  reforms: { text: "Perhimpunan dan gerakan reformasi, masing-masing bendera saat didirikan.", facts: () => M.REFORMS.map(([y, r]) => [r, `${y}`]) },
  enslaved: { text: "Orang yang diperbudak menurut sensus: jumlahnya lebih dari tiga kali lipat dari 1800 hingga 1850.", facts: () => M.CENSUS.map(([y, , s]) => [`${y}`, n(s)]) },
  freeb: { text: "Orang Afrika-Amerika bebas menurut sensus.", facts: () => M.CENSUS.map(([y, f]) => [`${y}`, n(f)]) },
  revolts: { text: "Pemberontakan dan komplotan orang yang diperbudak. Semuanya dihancurkan, dan masing-masing diikuti aturan perbudakan yang lebih keras. Garis menandai 1808, saat larangan Kongres atas impor orang Afrika yang diperbudak mulai berlaku: sesudahnya jumlah orang yang diperbudak bertambah lewat kelahiran alami.", facts: () => [...M.REVOLTS.map(([y, r]) => [`${y}`, r]), ["larangan impor", `${M.BLACK.importBan}`]] },
  gin: { text: "Mesin pemisah biji kapas: silinder bergigi kawat berputar melewati celah pada kisi, menarik seratnya lewat; bijinya terlalu besar untuk lolos. Silinder sikat melepaskan serat dari gigi-giginya.", facts: () => [['invented', `${M.SOUTH.gin}`], ['patented', `${M.SOUTH.patent}`]] },
  cotton: { text: "Kapas yang ditanam di Amerika Serikat, dalam bal.", facts: () => M.COTTON.map(([y, b]) => [`${y}`, n(b * 1000)]) },
  slavecurve: { text: "Orang yang diperbudak di Amerika Serikat, menurut sensus.", facts: () => M.CENSUS.map(([y, , s]) => [`${y}`, n(s)]) },
  pres: { text: "Presiden, 1801–1849: merah Partai Republik Jeffersonian dan Demokrat Jackson; biru John Quincy Adams dan Whig (Tyler dikeluarkan dari partai pada 1841).", facts: () => M.PRES.map(([a, b, who]) => [who, `${a}–${b}`]) },
  events: { text: "Setiap busur berjalan dari sebab (biru) ke akibat (merah), digambar saat tahun melewati akibatnya.", facts: s => { const y = M.causeYear(s.still ? M.STILL.cause : s.c); return [['year', yr(y)], ...M.CHAINS.filter(r => r[2] <= y).map(r => [r[1], r[3]])]; } },
};
