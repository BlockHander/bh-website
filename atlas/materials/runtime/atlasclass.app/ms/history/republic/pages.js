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
    kicker: "Tempoh 4", title: "Republik awal", sub: '1800–1848',
    body: `
      <p class="lede">Antara pemilihan Jefferson pada 1800 dengan tamatnya perang dengan Mexico pada 1848, Amerika Syarikat membesar daripada ${M.statesIn(1800)} negeri kepada ${M.statesIn(1848)}, daripada ${mil(M.POP[1800])} juta penduduk kepada ${mil(M.POP[1850])} juta (menurut banci 1850), dan daripada sebuah republik yang ditadbir oleh golongan bangsawan menjadi sebuah demokrasi massa untuk lelaki kulit putih.</p>
      <p>Rajah ini menggerakkan jam dari 1800 hingga 1848. <b>Merah</b> ialah Amerika Syarikat: negeri dinaikkan, wilayah lebih rendah. <b>Biru</b> ialah Sepanyol dan, selepas 1821, Mexico. Kelabu ialah tanah yang tidak dimiliki oleh mana-mana negara sahaja: Oregon Country, yang diduduki bersama dengan Britain sejak 1818, dan Republik Texas, 1836–45.</p>
      <p>Tiga perubahan besar berlaku sepanjang tempoh ini, dan College Board menyusunnya mengikut tiga perubahan itu:</p>
      <table class="data">
        <tr><th>konsep utama</th><th>apa yang berubah</th></tr>
        ${row(["4.1 demokrasi dan budaya", "pengundian oleh semua lelaki dewasa kulit putih menggantikan syarat harta; parti massa; budaya kebangsaan; kebangkitan agama dan gerakan pembaharuan"])}
        ${row(["4.2 revolusi pasaran", "jalan raya, terusan, bot wap, kereta api dan kilang mengikat ladang kepada pasaran yang jauh dan membentuk semula kerja, keluarga dan wilayah"])}
        ${row(["4.3 pengembangan dan perhambaan", "negara merebak merentasi benua, dan setiap wilayah baharu membuka semula persoalan perhambaan"])}
      </table>
      <p>Tempoh ini tumbuh daripada tempoh sebelumnya. Perlembagaan 1787 membiarkan terbuka persoalan setakat mana kuatnya kerajaan persekutuan, dan parti-parti pada 1790-an, Federalis Hamilton dan Republikan Jefferson, berpecah mengenai bank kebangsaan, tarif, dan Britain berbanding Perancis. Northwest Ordinance telah membuka kawasan Ohio, dan bangsa Orang Asli di sana dan di Selatan terus menentang penempatan. Revolusi Haiti (1791–1804) menakutkan pemilik hamba dan, dengan menyebabkan Perancis kehilangan satu tentera, membantu meyakinkan Napoleon menjual Louisiana.</p>
      <table class="data">
        <tr><th>tahun</th><th>tanah ditambah</th><th>daripada</th></tr>
        ${M.ACQ.slice(1).map(a => row([a.year, a.name, a.from])).join('')}
      </table>
      <p>Pengembangan bukanlah tanah kosong yang diisi. Ia merampas tanah air bangsa Orang Asli, melalui perjanjian, perang dan pemindahan paksa, dan ia membawa perhambaan ke barat bersama kapas. Menjelang 1848, soalan-soalan yang diselesaikan oleh tempoh ini, siapa boleh mengundi, bagaimana ekonomi akan berkembang, sejauh mana negara akan sampai, telah menjadikan soalan yang tidak dapat diselesaikannya, perhambaan di wilayah-wilayah, mustahil dielakkan.</p>`,
    cam: { target: mapP('na', -93, 37), az: 0, el: 62, dist: 68 }, lit: 'us', look: {}, scene: 'cover',
    fig: "Amerika Syarikat, 1800–1848",
  },
  {
    kicker: '4.2', title: "Kebangkitan parti politik dan era Jefferson", sub: '1800–1815',
    body: `
      <p class="lede">Pemilihan 1800 menyerahkan kuasa daripada satu parti kepada parti lain tanpa keganasan: Federalis meninggalkan jawatan dan Demokratik-Republikan Jefferson mengambilnya. Jefferson menamakannya satu revolusi.</p>
      <p>Jefferson dan pasangan calonnya Aaron Burr seri dengan 73 undi elektoral masing-masing, dan Dewan Perwakilan memilih Jefferson pada undian ke-36 pada Februari 1801. <b>Pindaan Kedua Belas</b> (1804) kemudian memberi pemilih elektoral undi berasingan untuk presiden dan naib presiden.</p>
      <table class="data">
        <tr><th></th><th>Federalis</th><th>Demokratik-Republikan</th></tr>
        ${row(['leaders', "Hamilton, John Adams, John Marshall", "Jefferson, Madison, Monroe"])}
        ${row(["Perlembagaan", "tafsiran longgar: kuasa tersirat", "tafsiran ketat: hak negeri"])}
        ${row(['economy', "bank kebangsaan, tarif, perdagangan dan pembuatan", "republik agraria petani bebas"])}
        ${row(['abroad', "lebih dekat dengan Britain", "lebih dekat dengan Perancis"])}
        ${row(['strength', "New England, pedagang", "Selatan dan Barat, petani"])}
      </table>
      <p>Semasa memegang jawatan, Jefferson mengurangkan tentera, tentera laut dan hutang negara serta menamatkan cukai eksais wiski, tetapi dia mengekalkan bank kebangsaan. Federalis mengekalkan mahkamah. Ketua Hakim <b>John Marshall</b> (1801–35) menjadikan Mahkamah Agung hakim terakhir tentang makna Perlembagaan dan meletakkan undang-undang persekutuan di atas undang-undang negeri:</p>
      <table class="data">
        <tr><th>kes</th><th>keputusan</th></tr>
        ${row(["<i>Marbury v. Madison</i> (1803)", "Mahkamah boleh membatalkan akta Kongres: semakan kehakiman"])}
        ${row(["<i>Fletcher v. Peck</i> (1810)", "sesebuah negeri tidak boleh membatalkan kontrak: undang-undang negeri pertama yang dibatalkan"])}
        ${row(["<i>McCulloch v. Maryland</i> (1819)", "Kongres boleh menubuhkan bank (kuasa tersirat); sesebuah negeri tidak boleh mengenakan cukai ke atasnya"])}
        ${row(["<i>Dartmouth College v. Woodward</i> (1819)", "piagam syarikat ialah kontrak yang mesti dihormati oleh negeri"])}
        ${row(["<i>Gibbons v. Ogden</i> (1824)", "Kongres, bukan New York, mengawal selia perdagangan antara negeri"])}
      </table>
      <p><b>Pembelian Louisiana</b> (1803) membeli kira-kira ${n(M.LP.area)} batu persegi daripada Perancis dengan harga kira-kira ${M.ACQ[1].price}, kurang daripada tiga sen seekar. Jefferson mahukan New Orleans, saluran keluar bagi hasil tanaman petani barat; Napoleon, yang tenteranya kalah di Haiti dan perang dengan Britain bakal tiba, menjual segalanya. Jefferson ragu sama ada Perlembagaan membenarkannya tetapi tetap mengambilnya. Corps of Discovery <b>Lewis dan Clark</b> (1804–06), yang sebahagiannya dipandu oleh wanita Shoshone <b>Sacagawea</b>, memetakan Sungai Missouri dan Columbia serta bertemu berpuluh-puluh bangsa Orang Asli: penerokaan untuk kepentingan penguasaan. Zebulon Pike meneroka Barat Daya (1806–07).</p>
      <p>Parti-parti juga berbalah mengenai perang di Eropah. Jefferson memerangi negara Barbary (1801–05) untuk melindungi perdagangan Amerika. Apabila Britain dan Perancis merampas kapal Amerika dan Britain memaksa pelaut menyertai tentera lautnya (peristiwa <i>Chesapeake</i>–<i>Leopard</i>, 1807), <b>Akta Embargo</b>nya (Disember 1807) menghentikan semua eksport. Ia menjejaskan New England jauh lebih teruk daripada Britain, menghidupkan semula Federalis, dan digantikan pada 1809 oleh Akta Non-Intercourse dan pada 1810 oleh Macon’s Bill No. 2.</p>`,
    cam: { target: mapP('na', -103, 42), az: 0, el: 56, dist: 56 }, lit: 'purchase', look: { lc: 1 }, scene: 'lc',
    fig: "Pembelian itu dan Corps of Discovery",
  },
  {
    kicker: '4.3', title: "Politik dan kepentingan wilayah", sub: "Sistem Amerika dan Kompromi Missouri",
    body: `
      <p class="lede">Selepas Perang 1812, Republikan menerima pakai sebahagian besar program Federalis. Tetapi pelan ekonomi kebangsaan membantu sesetengah wilayah lebih daripada yang lain, dan perhambaan di Barat memecah-belahkan mereka lebih daripada segalanya.</p>
      <p><b>Sistem Amerika</b> Henry Clay mempunyai tiga bahagian: <b>tarif</b> perlindungan (Tarif 1816) untuk melindungi pembuatan di utara; <b>Bank Kedua Amerika Syarikat</b> (ditubuhkan pada ${M.BANK2.chartered} selama ${M.BANK2.years} tahun) untuk mata wang yang kukuh; dan <b>penambahbaikan dalaman</b> yang dibiayai oleh persekutuan, jalan raya dan terusan, untuk membawa makanan barat ke timur dan barangan timur ke barat. Madison memveto Bonus Bill untuk penambahbaikan dalaman pada 1817 atas alasan perlembagaan, walaupun wang persekutuan telah pun membina National Road.</p>
      <table class="data">
        <tr><th>wilayah</th><th>ekonomi</th><th>kehendak</th></tr>
        ${row(["Timur Laut", "perdagangan, kemudian pembuatan", "tarif tinggi; bank kebangsaan"])}
        ${row(["Selatan", "kapas dan hasil tanaman lain untuk eksport", "tarif rendah (ia menaikkan harga barangan dan mengundang tindakan balas terhadap kapas); perhambaan dilindungi"])}
        ${row(["Barat (lembah Ohio dan seterusnya)", "bijirin dan ternakan untuk pasaran", "penambahbaikan dalaman; tanah awam murah; kredit mudah"])}
      </table>
      <p>Kepentingan wilayah boleh mengatasi kesetiaan kebangsaan. Federalis New England, yang marah dengan perang, bertemu di <b>Konvensyen Hartford</b> (1814–15) dan mencadangkan pindaan perlembagaan untuk melindungi kawasan mereka, seperti undi dua pertiga Kongres untuk mengisytiharkan perang atau menerima negeri baharu. Perang tamat ketika mereka membuat laporan, dan parti itu tidak pernah pulih. Dengan hanya satu parti yang tinggal, presiden Monroe (1817–25) dipanggil <b>Era Perasaan Baik</b>: pada 1820 dia memenangi ${M.E1820.monroe} daripada ${M.E1820.total} undi elektoral. Kemelesetan 1819, apabila Bank Kedua menuntut balik pinjaman selepas ledakan tanah, menunjukkan sejauh mana perasaan itu.</p>
      <p>Pada 1819 Missouri memohon menyertai Kesatuan sebagai negeri hamba. Wakil James Tallmadge dari New York mencadangkan agar pengimportan lanjut orang yang dihambakan ke Missouri dilarang dan mereka yang dilahirkan di sana dibebaskan pada umur 25 tahun. Ia lulus di Dewan Perwakilan, tempat Utara yang lebih ramai penduduk mempunyai lebih banyak kerusi, dan gagal di Senat, tempat setiap negeri mempunyai dua undi; menjelang akhir 1819 terdapat ${M.FREE_1819.length} negeri bebas dan ${M.SLAVE_1819.length} negeri hamba. <b>Kompromi Missouri</b> (1820) menerima <b>Maine</b> sebagai negeri bebas dan <b>Missouri</b> sebagai negeri hamba serta melarang perhambaan di seluruh baki Pembelian Louisiana di utara <b>36°30′</b>.</p>
      <p>Kompromi itu mengekalkan keseimbangan, tetapi ia hanya menangguhkan pertikaian. Jefferson menulis bahawa persoalan itu, “seperti loceng api pada waktu malam, menyedarkan dan memenuhi saya dengan ketakutan,” dan bahawa dengan perhambaan “kita memegang serigala pada telinganya, dan kita tidak dapat melepaskannya, mahupun melepaskannya dengan selamat.”</p>`,
    cam: { target: mapP('na', -88, 38.5), az: 0, el: 56, dist: 56 }, lit: 'line', look: { mo: 1 }, scene: 'mo',
    fig: "Kompromi Missouri, 1820–21",
  },
  {
    kicker: '4.4', title: "Amerika di pentas dunia", sub: "Perang 1812 dan Doktrin Monroe",
    body: `
      <p class="lede">Republik muda itu cuba berdagang dengan dunia yang sedang berperang, menuntut benua ini, dan menghalang Eropah daripada memasuki hemisfera ini. Ia berperang dengan Britain hingga seri, mengambil Florida daripada Sepanyol, dan menyuruh Eropah menjauhi.</p>
      <p><b>Punca Perang 1812.</b> Britain merampas kapal Amerika yang berdagang dengan Perancis dan memaksa beribu-ribu pelaut Amerika menyertai tentera lautnya. Di Barat Laut, adik-beradik Shawnee <b>Tecumseh</b> dan <b>Tenskwatawa</b> (Nabi) membina satu konfederasi untuk menghentikan penjualan tanah Orang Asli; orang Amerika menyalahkan senjata British kerananya, dan William Henry Harrison menyerang bandar mereka di <b>Tippecanoe</b> (1811). <b>War Hawks</b> dari barat dan selatan di Kongres, yang diketuai oleh Henry Clay dan John C. Calhoun, juga mengidamkan Kanada. Kongres mengisytiharkan perang pada ${M.WAR.declared}; Federalis New England mengundi menentangnya.</p>
      <p><b>Perang.</b> Serangan ke atas Kanada gagal. Oliver Hazard Perry menang di <b>Tasik Erie</b> (1813), dan Harrison menang di <b>Thames</b>, tempat Tecumseh terbunuh. Di Selatan, Andrew Jackson mengalahkan Red Stick Creeks di <b>Horseshoe Bend</b> (1814) dan mengambil kira-kira 23 juta ekar daripada Bangsa Creek dalam Perjanjian Fort Jackson. Pada Ogos 1814 British membakar Washington, tetapi mereka dihentikan di Baltimore (<b>Fort McHenry</b>, tempat Francis Scott Key menulis “The Star-Spangled Banner”) dan di <b>Plattsburgh</b>. <b>Perjanjian Ghent</b> (${M.WAR.ghent}) memulihkan sempadan sebelum perang. Berita bergerak perlahan: Jackson memenangi <b>Pertempuran New Orleans</b> dua minggu kemudian.</p>
      <p><b>Hasilnya:</b> lonjakan nasionalisme; seorang wira, Jackson; berakhirnya Federalis; pembuatan bermula semasa perdagangan terputus; dan berakhirnya sokongan British kepada penentangan Orang Asli di timur Mississippi.</p>
      <table class="data">
        <tr><th>tahun</th><th>diplomasi</th></tr>
        ${row(['1817', "Perjanjian Rush–Bagot: tiada kapal perang di Great Lakes"])}
        ${row(['1818', "Konvensyen 1818: sempadan pada 49° hingga Rockies; Oregon dipegang bersama dengan Britain"])}
        ${row(['1819', "Perjanjian Adams–Onís: Sepanyol menyerahkan Florida (Jackson telah menyerbunya dalam Perang Seminole Pertama, 1817–18) dan satu sempadan dilukis hingga ke Pasifik"])}
        ${row(['1823', "Doktrin Monroe"])}
      </table>
      <p>Apabila tanah jajahan Sepanyol memenangi kemerdekaan (Mexico pada 1821), Setiausaha Negara <b>John Quincy Adams</b> menggubal <b>Doktrin Monroe</b> (Disember 1823): benua Amerika ditutup kepada penjajahan Eropah yang baharu, dan Amerika Syarikat tidak akan campur tangan dalam urusan Eropah. Hanya tentera laut British yang mampu menguatkuasakannya ketika itu, tetapi ia menjadi asas tuntutan A.S. untuk mempunyai pengaruh di hemisfera ini. Matlamat yang sama mendorong tindakan ketenteraan terhadap bangsa Orang Asli, daripada Perang Seminole di Florida (1817–18, 1835–42) hingga pemindahan paksa, dan desakan untuk berdagang, dari Mediterranean hingga China.</p>`,
    cam: { target: mapP('na', -80.5, 37.5), az: 0, el: 52, dist: 48 }, lit: 'battles', look: { war: 1 }, scene: 'war',
    fig: "Perang 1812",
  },
  {
    kicker: '4.5', title: "Revolusi pasaran: perindustrian", sub: "jalan raya, terusan, kereta api dan kilang",
    body: `
      <p class="lede">Pada 1800 kebanyakan orang Amerika menanam kebanyakan makanan dan membuat kebanyakan pakaian mereka sendiri. Menjelang 1850, jalan raya, terusan, bot wap dan kereta api membawa hasil tanaman mereka ke pasaran yang jauh dan membawa balik barangan kilang: satu <b>revolusi pasaran</b>.</p>
      <p><b>Usahawan</b> menyusun pengeluaran. Samuel Slater membina kilang pemintalan berkuasa air pertama yang berjaya di Rhode Island (1790) berdasarkan reka bentuk British yang dihafalnya. Francis Cabot Lowell dan Boston Associates meletakkan pemintalan dan penenunan di bawah satu bumbung di Waltham (${M.MILL.waltham}) dan kemudian membina bandar kilang Lowell (${M.MILL.lowell}).</p>
      <table class="data">
        <tr><th>inovasi</th><th>siapa, bila</th></tr>
        ${row(["jentera tekstil", "Slater (1790); alat tenun kuasa di Waltham (1814)"])}
        ${row(["enjin wap", "bot wap <i>Clermont</i> milik Fulton (1807); bot wap di Sungai Mississippi sejak 1811"])}
        ${row(["bahagian boleh tukar ganti", "dipromosikan oleh Eli Whitney untuk musket; dicapai di gudang senjata persekutuan di Springfield dan Harpers Ferry"])}
        ${row(["ciptaan pertanian", "mesin penuai mekanikal McCormick (1831); bajak keluli Deere (1837)"])}
        ${row(["telegraf", "talian Morse, Washington ke Baltimore (1844)"])}
      </table>
      <p><b>Pengangkutan.</b> <b>National Road</b> yang dibiayai oleh persekutuan sampai ke Wheeling dari Cumberland, Maryland, pada 1818. Negeri New York membina <b>Terusan Erie</b> (dibuka ${M.ERIE.opened}): ${M.ERIE.miles} batu dari Albany ke Buffalo, ${M.ERIE.locks} kunci air, kira-kira ${M.ERIE.cost}. Ia mengurangkan kos penghantaran satu tan kargo antara Buffalo dan New York daripada kira-kira $${M.ERIE.before} kepada kira-kira $${M.ERIE.after} dan menjadikan New York City pelabuhan negara. Negeri-negeri lain bergegas meniru. Kereta api menyusul: Baltimore and Ohio ditubuhkan pada 1827, dan landasan bertambah daripada ${rail(1830)} batu pada 1830 kepada ${rail(1840)} pada 1840 dan ${rail(1850)} pada 1850.</p>
      <table class="data">
        <tr><th>hari dari New York ke</th><th>1800</th><th>1830</th><th>1857</th></tr>
        ${["Charleston", "New Orleans", "Chicago"].map(c => row([c, tr(1800, c), tr(1830, c), tr(1857, c)])).join('')}
      </table>
      <p><b>Undang-undang dan kerajaan</b> membantu. Negeri-negeri menubuhkan syarikat berperbadanan dan membina atau membiayai terusan dan kereta api; <i>Gibbons v. Ogden</i> (1824) membatalkan monopoli bot wap New York; dan <i>Charles River Bridge v. Warren Bridge</i> (1837) oleh Ketua Hakim Taney memutuskan bahawa sesuatu piagam tidak memberi monopoli tersirat, sekali gus memihak kepada pesaing baharu.</p>
      <p>Laluan baharu itu kebanyakannya bergerak dari timur ke barat, jadi ia menghubungkan Utara dan Midwest lebih rapat daripada hubungan mana-mana daripadanya dengan Selatan, yang sungainya membawa kapas ke pantai. Namun kapas selatan menyuap kilang-kilang utara, dan bank, syarikat insurans serta kapal utara membiayai dan membawa hasil tanaman itu: revolusi pasaran mengikat wilayah-wilayah itu bersama secara perdagangan walaupun ia memisahkan mereka.</p>`,
    cam: { target: [ST.east + 4.6, 0, 0.8], az: 0, el: 46, dist: 70 }, lit: 'canals', look: {}, scene: 'east',
    fig: "Revolusi pengangkutan",
  },
  {
    kicker: '4.6', title: "Revolusi pasaran: masyarakat dan budaya", sub: "kerja bergaji, kelas pertengahan dan rumah",
    body: `
      <p class="lede">Revolusi pasaran mengubah siapa yang bekerja, di mana dan untuk siapa. Lebih ramai orang Amerika memperoleh gaji dengan menghasilkan barangan untuk pasaran yang jauh dan bukannya hidup terutamanya daripada ladang sendiri.</p>
      <p>Pekerja kilang dalam jumlah besar yang pertama ialah wanita muda yang belum berkahwin dari ladang New England: <b>wanita kilang Lowell</b>. Syarikat menempatkan mereka di rumah penginapan dengan waktu berkurung dan mewajibkan kehadiran ke gereja, serta membayar gaji tunai yang ramai antara mereka hantar pulang atau simpan. Minggu kerja berlangsung kira-kira ${M.MILL.hours} jam. Apabila syarikat memotong gaji dan menaikkan bayaran penginapan, wanita itu mogok pada ${M.MILL.strikes[0]} dan ${M.MILL.strikes[1]}; pada ${M.MILL.lflra} Sarah Bagley dan yang lain menubuhkan <b>Lowell Female Labor Reform Association</b> untuk menyerahkan petisyen bagi hari kerja sepuluh jam. Menjelang 1840-an pendatang Ireland menggantikan mereka dengan gaji yang lebih rendah.</p>
      <p>Pertumbuhan pembuatan menaikkan taraf hidup bagi sesetengah orang dan melebarkan jurang antara kelas:</p>
      <table class="data">
        <tr><th>kelas</th><th>siapa</th></tr>
        ${row(["elit perniagaan yang kecil dan kaya", "pedagang, pemilik kilang, jurubank"])}
        ${row(["kelas pertengahan yang semakin membesar", "kerani, pemilik kedai, profesional, tukang mahir, petani yang makmur"])}
        ${row(["golongan miskin pekerja yang ramai", "pekerja kilang, buruh harian, tukang upahan yang tidak lagi dapat menjadi tukang mahir, ramai pendatang"])}
      </table>
      <p>Pekerja berpersatuan: Working Men’s Parties di Philadelphia dan New York (1828–29) menuntut sekolah awam percuma dan jam kerja yang lebih pendek, dan dalam <i>Commonwealth v. Hunt</i> (1842) mahkamah tinggi Massachusetts memutuskan bahawa kesatuan sekerja bukanlah konspirasi yang menyalahi undang-undang.</p>
      <p><b>Penghijrahan.</b> Pendatang yang tiba setiap dekad meningkat daripada ${imm(0)} pada 1820-an kepada ${imm(1)} pada 1830-an dan ${imm(2)} pada 1840-an, kebanyakannya orang Ireland dan Jerman, ramai yang melarikan diri daripada kebuluran Ireland selepas 1845. Kebanyakannya menetap di bandar-bandar utara; penganut Katolik antara mereka menghadapi <b>nativisme</b>, seperti apabila sekumpulan perusuh membakar sebuah biara Ursuline berhampiran Boston pada 1834. Sementara itu orang Amerika berpindah ke barat Pergunungan Appalachia, membina bandar di sepanjang Sungai Ohio dan Mississippi: Cincinnati, Louisville, St. Louis.</p>
      <p><b>Jantina dan keluarga.</b> Apabila kerja bergaji meninggalkan rumah, satu ideal kelas pertengahan tentang <b>ruang berasingan</b> berpendapat bahawa lelaki tergolong dalam dunia awam kerja dan politik dan wanita dalam rumah yang peribadi, tempat mereka mesti membesarkan anak yang bermoral dan berjiwa republik (<b>kultus kerumahtanggaan</b>). Penulis seperti Catharine Beecher dan Lydia Maria Child (<i>The American Frugal Housewife</i>, 1829) mengajarkannya. Keluarga kelas pertengahan mempunyai lebih sedikit anak. Ideal itu sesuai dengan sedikit sahaja wanita kelas pekerja, wanita yang dihambakan atau wanita ladang, dan sesetengah wanita menggunakan tuntutan kewibawaan moral itu untuk memasuki kehidupan awam melalui pembaharuan.</p>`,
    cam: { target: [ST.mill + 1.5, 1.3, 0.3], az: 14, el: 24, dist: 50 }, lit: 'workers', look: {}, scene: 'mill',
    fig: "Sebuah kilang Lowell, dipotong untuk dilihat dalamannya",
  },
  {
    kicker: '4.7', title: "Demokrasi yang berkembang", sub: "daripada harta kepada hak mengundi lelaki kulit putih",
    body: `
      <p class="lede">Pada 1800 kebanyakan negeri hanya membenarkan lelaki yang memiliki harta atau membayar cukai mengundi. Menjelang 1840-an hampir setiap lelaki dewasa kulit putih boleh mengundi, dan peratusan keluar mengundi telah meningkat tiga kali ganda. Pada tahun-tahun yang sama, wanita dan kebanyakan lelaki kulit hitam yang bebas disingkirkan.</p>
      <p>Negeri-negeri barat yang baharu menyertai Kesatuan tanpa syarat harta, dan negeri-negeri lama menulis semula perlembagaan mereka untuk membuangnya: New York berbuat demikian untuk lelaki kulit putih pada ${M.SUFF.nyWhite}, sambil menaikkan syarat bagi lelaki kulit hitam kepada harta bernilai $${M.SUFF.nyBlack}. Di Rhode Island, tempat piagam zaman penjajah masih mengehadkan hak mengundi kepada pemilik tanah, kerajaan saingan Thomas Dorr (<b>Pemberontakan Dorr</b>, 1841–42) runtuh, tetapi ia memaksa penggubalan perlembagaan baharu yang meluaskan hak mengundi. Virginia mengekalkan syarat harta sehingga 1851.</p>
      <table class="data">
        <tr><th>disingkirkan</th><th>bagaimana</th></tr>
        ${row(['women', "New Jersey, satu-satunya negeri yang pernah membenarkan wanita pemilik harta mengundi, menamatkannya pada " + M.SUFF.njWomen])}
        ${row(["lelaki kulit hitam yang bebas", "dilarang atau dibebankan di kebanyakan negeri: New York (harta, 1821), North Carolina (1835), Pennsylvania (" + M.SUFF.paBlack + ')'])}
        ${row(["Orang Asli Amerika, orang yang dihambakan", "bukan warganegara"])}
      </table>
      <p>Pengundi juga mendapat lebih banyak pilihan untuk diundi. Menjelang 1832 setiap negeri kecuali South Carolina memilih pemilih elektoral presiden melalui undi popular. Peratusan pengundi layak yang keluar mengundi meningkat daripada ${turnout(1824)}% pada 1824 kepada ${turnout(1828)}% pada 1828 dan ${turnout(1840)}% pada 1840.</p>
      <p><b>1824 dan 1828.</b> Pada 1824 empat calon Demokratik-Republikan bertanding. Andrew Jackson mendahului dengan ${jackson24[1]} undi elektoral dan kira-kira ${M.E1824_POP[0][1]}% undi popular, John Quincy Adams mendapat ${adams24[1]}, William Crawford ${crawford24[1]} dan Henry Clay ${clay24[1]}; tiada siapa mendapat ${M.E1824_MAJ} yang diperlukan. Dewan Perwakilan memilih antara tiga teratas, satu undi setiap negeri, dan Clay, Speaker Dewan, menyokong Adams, yang menang dengan ${adams24[2]} negeri. Apabila Adams melantik Clay sebagai setiausaha negara, penyokong Jackson menjerit “<b>tawar-menawar yang korup</b>.” Pada 1828 Jackson menewaskan Adams ${M.E1828[0][1]} berbanding ${M.E1828[1][1]}.</p>
      <p><b>Parti.</b> Martin Van Buren membina Demokrat menjadi parti massa moden yang pertama: akhbar, jawatankuasa tempatan, perhimpunan, dan kesetiaan dibalas dengan jawatan (<b>sistem ganjaran jawatan</b>, yang dipertahankan Jackson sebagai pusingan jawatan). Konvensyen pencalonan kebangsaan, yang pertama kali diadakan oleh Parti Anti-Mason pada 1831, menggantikan pemilihan calon melalui kaukus Kongres. Penentang Jackson menubuhkan <b>Whig</b> pada pertengahan 1830-an, dan <b>Sistem Parti Kedua</b>, Demokrat menentang Whig, pun lahir. Pada 1840 Whig mengalahkan Demokrat dengan cara mereka sendiri melalui kempen “pondok kayu dan cider keras” untuk William Henry Harrison, yang memenangi ${M.E1840[0][1]} undi elektoral berbanding ${M.E1840[1][1]}.</p>`,
    cam: { target: [ST.vote - 1.4, 1.1, 0], az: 0, el: 6, dist: 46 }, lit: 'turnout', look: {}, scene: 'vote',
    fig: "Peratusan keluar mengundi, dan pemilihan 1824 dan 1828",
  },
  {
    kicker: '4.8', title: "Jackson dan kuasa persekutuan", sub: "Perang Bank, pembatalan, pemindahan paksa Orang Indian",
    body: `
      <p class="lede">Andrew Jackson menggunakan jawatan presiden dengan lebih tegas daripada mana-mana presiden sebelumnya: untuk memusnahkan bank kebangsaan, untuk menentang South Carolina, dan untuk memindahkan bangsa-bangsa tenggara ke barat Mississippi.</p>
      <table class="data">
        <tr><th></th><th>Demokrat (Jackson, Van Buren)</th><th>Whig (Clay, Webster)</th></tr>
        ${row(["bank kebangsaan", "menentang: raksasa keistimewaan", "menyokong: wang dan kredit yang kukuh"])}
        ${row(['tariffs', 'lower', 'protective'])}
        ${row(["penambahbaikan dalaman", "oleh negeri", "dibiayai oleh persekutuan (Sistem Amerika)"])}
        ${row(["jawatan presiden", "kuat, jurucakap rakyat", "lebih lemah; mereka menggelar Jackson “Raja Andrew”"])}
        ${row(['strength', "petani kecil, pekerja, Selatan dan Barat, pendatang", "perniagaan, Utara perdagangan, pembaharu evangelis"])}
      </table>
      <p><b>Perang Bank.</b> Jackson memveto jalan persekutuan di dalam Kentucky (<b>Maysville Road</b>, 1830) dan, pada ${M.BANKWAR.veto}, pembaharuan piagam awal Bank Kedua milik Nicholas Biddle, dengan menggelarnya monopoli istimewa. Dia menewaskan Clay pada 1832, ${M.E1832[0][1]} undi elektoral berbanding ${M.E1832[1][1]}, dan pada ${M.BANKWAR.removal} memindahkan deposit persekutuan ke “bank kesayangan” negeri. Kredit longgar menyuburkan ledakan tanah; <b>Specie Circular</b> (${M.BANKWAR.specie}) Jackson mewajibkan emas atau perak untuk tanah awam, dan <b>Kemelesetan ${M.BANKWAR.panic}</b> menimpa penggantinya, Van Buren.</p>
      <p><b>Pembatalan.</b> <b>Tarif 1828</b> (“Kekejian”) menaikkan kemarahan South Carolina. Naib Presiden John C. Calhoun menulis <i>South Carolina Exposition and Protest</i> tanpa nama, dengan berhujah, seperti Resolusi Kentucky dan Virginia oleh Jefferson dan Madison, bahawa sesebuah negeri boleh membatalkan undang-undang yang tidak berperlembagaan. Pada ${M.NULL.ordinance} South Carolina membatalkan tarif 1828 dan 1832. Jackson mengisytiharkan pembatalan sebagai pengkhianatan terhadap Kesatuan, dan Kongres meluluskan <b>Force Bill</b> dan <b>Tarif Kompromi</b> Clay (${M.NULL.force}), yang menurunkan kadar selama sepuluh tahun. Kedua-dua pihak mendakwa menang.</p>
      <p><b>Pemindahan paksa Orang Indian.</b> Peneroka sempadan mahukan tanah Orang Asli, dan bangsa Cherokee, yang mempunyai bahasa bertulis, akhbar dan perlembagaan, enggan meninggalkan Georgia. <b>Akta Pemindahan Orang Indian</b> (${M.REMOVAL_ACT.signed}) lulus di Senat ${M.REMOVAL_ACT.senate.join('–')} dan di Dewan Perwakilan ${M.REMOVAL_ACT.house.join('–')}. Dalam <i>Cherokee Nation v. Georgia</i> (1831) Mahkamah menggelar bangsa Cherokee “negara bergantung domestik”; dalam <i>Worcester v. Georgia</i> (1832) ia memutuskan bahawa undang-undang Georgia tidak berkuat kuasa di wilayah Cherokee. Jackson tidak menguatkuasakannya. Satu golongan minoriti menandatangani Perjanjian New Echota (1835) walaupun dibantah oleh Ketua <b>John Ross</b>, dan pada 1838–39 tentera memaksa ${M.CHEROKEE.removed} orang Cherokee ke barat melalui <b>Trail of Tears</b>; ${M.CHEROKEE.died} mati, menurut anggaran pada zaman itu. Bangsa Choctaw, Creek, Chickasaw dan Seminole turut dipindahkan. Sesetengah menentang dengan senjata: bangsa Sauk di bawah Black Hawk (1832), dan bangsa Seminole dalam Perang Seminole Kedua (1835–42).</p>`,
    cam: { target: mapP('jack', -86.0, 32.6), az: 0, el: 54, dist: 70 }, lit: 'routes', look: {}, scene: 'removal',
    fig: "Pemindahan paksa Orang Indian dan Perang Bank",
  },
  {
    kicker: '4.9', title: "Perkembangan budaya Amerika", sub: "romantisisme, transendentalisme, sastera kebangsaan",
    body: `
      <p class="lede">Orang Amerika berusaha mencipta budaya mereka sendiri, dan mencipta daripada subjek Amerika, bentuk Eropah dan citarasa wilayah mereka.</p>
      <p><b>Romantisisme</b>, dari Eropah, mengutamakan perasaan, alam semula jadi, individu dan kepercayaan bahawa manusia dan masyarakat boleh disempurnakan. Di Amerika ia bertemu sebuah negara baharu yang mencari suaranya sendiri.</p>
      <table class="data">
        <tr><th>tahun</th><th>siapa</th><th>karya</th></tr>
        ${M.WORKS.map(([y, who, w, note]) => row([y, who, `<i>${w}</i>: ${note}`])).join('')}
      </table>
      <p><b>Sastera.</b> Washington Irving dan James Fenimore Cooper menulis legenda Amerika dan sempadan; kamus Noah Webster menetapkan ejaan Amerika. Edgar Allan Poe menjelajah sisi yang lebih gelap, Gotik Amerika. Nathaniel Hawthorne dan Herman Melville meragui bahawa manusia boleh disempurnakan.</p>
      <p><b>Transendentalisme.</b> Ralph Waldo Emerson (<i>Nature</i>, 1836) mengajar bahawa kebenaran datang daripada intuisi dan alam semula jadi dan bukannya tradisi, dan menggesa orang Amerika kepada kemerdekaan intelek dan berdikari. Henry David Thoreau tinggal di Walden Pond dan dipenjarakan kerana enggan membayar cukai yang menyokong perhambaan dan Perang Mexico (“Civil Disobedience,” 1849). Margaret Fuller menyunting jurnal mereka, <i>The Dial</i>, dan memperjuangkan kesaksamaan wanita. Ideal mereka menyuburkan pembaharuan dan komuniti utopia seperti Brook Farm.</p>
      <p><b>Seni dan seni bina.</b> Thomas Cole dan <b>Hudson River School</b> melukis pemandangan Amerika sebagai agung dan kebangsaan; pelukis Afrika Amerika Robert Duncanson berkarya dalam tradisi yang sama. Bangunan <b>Greek Revival</b>, dari Bank Kedua di Philadelphia hingga bangunan kapitol negeri dan rumah ladang, mengaitkan republik itu dengan demokrasi purba.</p>
      <p><b>Suara lain.</b> Alexis de Tocqueville, seorang Perancis, mendapati orang Amerika bersifat egalitarian, suka menyertai persatuan, dan individualistik (<i>Democracy in America</i>, 1835). Naratif hamba seperti karya Frederick Douglass antara buku yang paling banyak dibaca pada zaman itu. Budaya popular merangkumi akhbar penny dan persembahan minstrel, tempat penghibur kulit putih yang berwajah hitam memperlekehkan orang Afrika Amerika: hiburan kebangsaan yang dibina atas perkauman.</p>`,
    cam: { target: [ST.cult + 0.3, 1.1, 0], az: 0, el: 18, dist: 50 }, lit: 'books', look: {}, scene: 'culture',
    fig: "Buku, bangunan dan pemandangan Amerika",
  },
  {
    kicker: '4.10', title: "Kebangkitan Besar Kedua", sub: "kebangkitan semula dan pendemokrasian agama",
    body: `
      <p class="lede">Dari kira-kira 1800 hingga 1840-an, gelombang kebangkitan semula Protestan melanda negara: Kebangkitan Besar Kedua. Ia mengajar bahawa sesiapa sahaja boleh memilih keselamatan, dan ia menghantar mereka yang diselamatkan keluar untuk menyempurnakan dunia.</p>
      <p><b>Punca</b>, mengikut istilah College Board:</p>
      <table class="data">
        <tr><th>punca</th><th>bagaimana ia menyuburkan kebangkitan semula</th></tr>
        ${row(["kepercayaan demokratik dan individualistik", "jika lelaki biasa boleh memerintah, orang biasa boleh memilih untuk diselamatkan, tanpa kebenaran paderi yang berilmu"])}
        ${row(["tindak balas terhadap rasionalisme", "menentang akal dingin Zaman Pencerahan dan deisme: agama hati"])}
        ${row(["revolusi pasaran", "bandar baharu, kerja bergaji dan kebimbangan tentang minuman keras dan kekacauan; kelas pertengahan baharu mahukan ketenteraman moral"])}
        ${row(["mobiliti sosial dan geografi", "peneroka di sempadan tanpa gereja; penunggang litar dan perhimpunan perkhemahan menjangkau mereka"])}
      </table>
      <p>Di sempadan, <b>perhimpunan perkhemahan</b> menarik seluruh daerah untuk berhari-hari khutbah; anggaran orang ramai di <b>Cane Ridge</b>, Kentucky, pada ${M.REVIVAL.caneRidge} adalah daripada ${M.REVIVAL.crowd}. Penunggang litar Methodist seperti Peter Cartwright dan pendakwah petani Baptist tidak memerlukan ijazah kolej. Methodist berkembang daripada ${M.REVIVAL.meth0}% penganut gereja di Amerika pada 1776 kepada ${M.REVIVAL.meth1}% pada 1850.</p>
      <p>Di bandar-bandar barat New York, yang dilanda begitu banyak kebangkitan semula sehingga dipanggil <b>daerah terbakar</b>, <b>Charles Grandison Finney</b> menggunakan “langkah baharu”: bangku orang yang resah, pertemuan malam demi malam, wanita berdoa di khalayak ramai. Khutbahnya yang bertajuk “Sinners Bound to Change Their Own Hearts” (1834) menyimpang daripada ajaran Calvinis bahawa Tuhan telah memilih mereka yang diselamatkan. Kebangkitan semula Rochesternya (${M.REVIVAL.rochester}) memenangi hati pemilik kilang, yang kemudian menekankan kesederhanaan kepada pekerja mereka.</p>
      <p>Wanita membentuk kebanyakan mualaf dan menjalankan kebanyakan persatuan gereja. Orang Afrika Amerika membina gereja mereka sendiri: <b>African Methodist Episcopal Church</b> milik Richard Allen menjadi sebuah denominasi pada ${M.REVIVAL.ame}, dan pendakwah seperti Jarena Lee dan Harry Hosier menarik pendengar kulit hitam dan putih.</p>
      <p>Kebangkitan itu juga melahirkan kepercayaan baharu. Joseph Smith menerbitkan Book of Mormon pada ${M.REVIVAL.bookMormon} dan mengasaskan Church of Jesus Christ of Latter-day Saints; setelah dihalau dari New York, Ohio, Missouri dan Illinois (tempat Smith dibunuh pada 1844), kaum Mormon mengikut Brigham Young ke Utah pada 1846–47. Pengikut William Miller menjangkakan kedatangan semula Kristus pada 1843–44. Kaum Shaker hidup dalam komuniti yang membujang. Dan keyakinan bahawa orang yang diselamatkan mesti memerangi dosa mencetuskan gerakan pembaharuan pada halaman seterusnya.</p>`,
    cam: { target: [ST.rev + 1.4, 0.6, -0.8], az: 0, el: 34, dist: 48 }, lit: 'converts', look: {}, scene: 'revival',
    fig: "Satu perhimpunan perkhemahan",
  },
  {
    kicker: '4.11', title: "Zaman pembaharuan", sub: "kesederhanaan, penghapusan perhambaan, sekolah, rumah sakit jiwa, hak wanita",
    body: `
      <p class="lede">Diilhamkan oleh kebangkitan semula dan oleh kepercayaan romantik terhadap kesempurnaan manusia, orang Amerika menubuhkan persatuan sukarela untuk mengubah tingkah laku individu dan membentuk semula institusi, kebanyakannya di luar kerajaan.</p>
      <p><b>Kesederhanaan</b> ialah yang terbesar. Orang Amerika berumur 15 tahun ke atas meminum kira-kira ${alc(1830)} gelen alkohol tulen setiap orang pada 1830; American Temperance Society (1826) dan kemudian Washingtonians (1840), kebanyakannya bekas peminum, menggesa ikrar berpantang, dan menjelang 1845 angka itu ialah ${alc(1845)}.</p>
      <p><b>Anti-perhambaan.</b> Negeri-negeri utara telah menghapuskan perhambaan atau meluluskan undang-undang pembebasan beransur-ansur (orang terakhir yang dihambakan di New York dibebaskan pada 1827), maka penduduk kulit hitam yang bebas bertambah, walaupun negeri-negeri mengehadkan hak mengundi, persekolahan dan penempatan orang kulit hitam. <b>American Colonization Society</b> (1816) mencadangkan agar orang kulit hitam Amerika yang bebas dihantar ke Afrika (Liberia); kebanyakan pemimpin kulit hitam yang bebas menolaknya. <i>Liberator</i> milik <b>William Lloyd Garrison</b> (1831) menuntut pembebasan segera, dan <b>American Anti-Slavery Society</b> (1833) membanjiri negara dengan petisyen dan risalah seperti <i>American Slavery As It Is</i> (1839) oleh Theodore Weld dan adik-beradik Grimké. <b>Peraturan penyumbat</b> Dewan Perwakilan (1836–44) mengetepikan petisyen anti-perhambaan tanpa dibaca, dan perusuh menyerang penghapus perhambaan, membunuh editor Elijah Lovejoy (1837). Gerakan itu berpecah pada 1840; Liberty Party membawa perjuangan itu ke dalam politik. Jauh lebih ramai orang utara menentang perhambaan daripada yang menyokong penghapusannya: mereka menentang perhambaan merebak, bukan perhambaan di tempat ia sudah ada.</p>
      <table class="data">
        <tr><th>pembaharuan</th><th>pemimpin dan tonggak</th></tr>
        ${row(["sekolah awam", "Horace Mann, setiausaha pertama Lembaga Pendidikan Massachusetts (1837): sekolah biasa yang dibiayai cukai"])}
        ${row(["rumah sakit jiwa dan penjara", "memorial Dorothea Dix kepada badan perundangan negeri (sejak 1843) untuk hospital bagi pesakit mental; penjara pemulihan"])}
        ${row(["sekolah untuk orang pekak", "Thomas Gallaudet dan Laurent Clerc, Hartford (1817)"])}
        ${row(["pendidikan tinggi", "Oberlin (1833): menerima wanita sejak ditubuhkan, pelajar kulit hitam sejak 1835"])}
        ${row(['utopias', "Brook Farm dan Fruitlands (transendentalis), kaum Shaker, New Harmony, Oneida (1848)"])}
      </table>
      <p><b>Hak wanita</b> tumbuh daripada gerakan penghapusan perhambaan, tempat wanita belajar berorganisasi dan bercakap tetapi diberitahu supaya tidak berbuat demikian. Dilarang masuk ke dewan Konvensyen Anti-Perhambaan Sedunia di London (1840), Lucretia Mott dan Elizabeth Cady Stanton bertemu di sana; bersama Mary M’Clintock dan lain-lain mereka menyeru <b>Konvensyen Seneca Falls</b> (${M.SENECA.dates}). <b>Deklarasi Sentimen</b>nya, yang dicontohkan daripada Deklarasi Kemerdekaan, menyatakan “bahawa semua lelaki dan wanita dicipta sama rata” dan menyenaraikan rungutan wanita: tiada hak mengundi, tiada harta dalam perkahwinan, tiada akses ke kebanyakan kolej dan profesion. ${M.SENECA.women} wanita dan ${M.SENECA.men} lelaki menandatanganinya; tuntutan hak mengundi lulus dengan majoriti tipis, dengan sokongan Frederick Douglass. Lama-kelamaan, timbul perdebatan sama ada matlamat gerakan itu perlu dipersempit kepada wanita kulit putih.</p>`,
    cam: { target: [ST.ref - 0.4, 0.5, 0], az: 0, el: 6, dist: 46 }, lit: 'reforms', look: {}, scene: 'reform',
    fig: "Kesederhanaan dan persatuan pembaharuan",
  },
  {
    kicker: '4.12', title: "Orang Afrika Amerika pada awal republik", sub: "komuniti, penentangan, dan perjuangan untuk kebebasan",
    body: `
      <p class="lede">Orang Afrika Amerika, yang dihambakan dan yang bebas, membina komuniti dan strategi untuk melindungi keluarga dan maruah mereka, menentang perhambaan, dan menyertai usaha politik untuk menamatkannya.</p>
      <table class="data">
        <tr><th>banci</th><th>dihambakan</th><th>bebas</th></tr>
        ${M.CENSUS.map(([y, f, s]) => row([y, n(s), n(f)])).join('')}
      </table>
      <p>Kongres melarang pengimportan orang Afrika yang dihambakan dari ${M.BLACK.importBan}, tetapi penduduk yang dihambakan terus bertambah, melalui pertambahan semula jadi, daripada ${n(census(1800)[2])} pada 1800 kepada ${n(census(1850)[2])} pada 1850. Penduduk kulit hitam yang bebas juga bertambah, kebanyakannya di Utara dan Selatan Atas, apabila negeri-negeri utara menamatkan perhambaan dan sesetengah pemilik membebaskan orang.</p>
      <p><b>Komuniti yang dihambakan.</b> Undang-undang tidak mengiktiraf perkahwinan orang yang dihambakan, dan penjualan boleh memecahkan mana-mana keluarga, maka mereka membina rangkaian saudara-mara yang luas dan menamakan anak sempena saudara. Mereka membentuk agama Kristian mereka sendiri, berkumpul secara rahsia jauh daripada pendakwah pemilik, menyanyikan spiritual tentang pembebasan; sesetengah, seperti sarjana Afrika Barat Omar ibn Said, berpegang kepada Islam. Di New Orleans, orang yang dihambakan dan orang berwarna yang bebas berkumpul pada hari Ahad di Congo Square untuk berdagang, memalu gendang dan menari. Penentangan harian, melambatkan kerja, memecahkan alat, melarikan diri, jauh lebih lazim daripada pemberontakan.</p>
      <p><b>Pemberontakan.</b> Di Selatan, gerakan anti-perhambaan yang teratur sebahagian besarnya terhad kepada pemberontakan oleh orang yang dihambakan, kesemuanya dihancurkan:</p>
      <table class="data">
        <tr><th>tahun</th><th>pemberontakan atau komplot</th></tr>
        ${M.REVOLTS.map(([y, r]) => row([y, r])).join('')}
      </table>
      <p>Pemberontak Nat Turner membunuh kira-kira ${M.BLACK.turnerKilled} orang kulit putih sebelum militia menghancurkan mereka; Turner digantung, berpuluh-puluh orang kulit hitam dibunuh sebagai tindakan balas, dan negeri-negeri selatan memperketat kod hamba, melarang pengajaran membaca kepada orang yang dihambakan, dan mengekang orang kulit hitam yang bebas. Di Bangsa Cherokee, orang yang dihambakan memberontak pada 1842.</p>
      <p><b>Komuniti bebas.</b> Orang kulit hitam yang bebas di utara menubuhkan gereja (Gereja AME; African Meeting House di Boston, 1806), sekolah, persatuan bantu-membantu dan persatuan sastera. Mereka bersuara sendiri dalam bentuk cetakan: surat saudagar James Forten menentang rang undang-undang Pennsylvania untuk menyekat pendatang kulit hitam (1813); <i>Freedom’s Journal</i> (${M.BLACK.freedomsJournal}), akhbar pertama milik orang kulit hitam; <i>Appeal</i> (${M.BLACK.walker}) oleh David Walker, yang menggesa orang yang dihambakan menentang; ucapan Maria Stewart; konvensyen kebangsaan orang kulit hitam sejak 1830. Kebanyakannya menolak penjajahan semula: inilah negara mereka. Frederick Douglass, yang melarikan diri daripada perhambaan pada 1838, menjadi suara paling berpengaruh gerakan penghapusan perhambaan.</p>`,
    cam: { target: [ST.blk, 0.4, 0], az: 0, el: 6, dist: 46 }, lit: 'enslaved', look: {}, scene: 'black',
    fig: "Orang Afrika Amerika yang dihambakan dan yang bebas, 1800–1850",
  },
  {
    kicker: '4.13', title: "Masyarakat Selatan pada awal republik", sub: "kapas, penyebaran perhambaan ke barat, dan identiti wilayah",
    body: `
      <p class="lede">Kapas menjadikan Selatan kaya, membawa perhambaan ke barat, dan membezakan rantau itu. Menjelang 1850 ia menanam kebanyakan kapas dunia dengan tenaga lebih tiga juta orang yang dihambakan.</p>
      <p><b>Mesin pemisah kapas</b> Eli Whitney (${M.SOUTH.gin}; dipatenkan ${M.SOUTH.patent}) menanggalkan serabut daripada biji kapas staple pendek yang melekit, yang boleh tumbuh hampir di mana-mana di Selatan, berkali-kali ganda lebih pantas daripada dengan tangan. Kilang-kilang British dan kemudian New England membeli semua yang mampu ditanam oleh Selatan. Keluaran meningkat daripada kira-kira ${cot(1800)} bal pada 1800 kepada ${cot(1830)} pada 1830 dan ${cot(1850)} pada 1850 (siri berbeza dalam jumlahnya), dan kapas menjadi eksport utama negara.</p>
      <p><b>Ke barat, ke tanah baharu.</b> Tembakau dan kapas menghabiskan kesuburan tanah di Tenggara, maka pemilik hamba memindahkan ladang mereka ke barat Pergunungan Appalachia ke <b>Black Belt</b> yang subur di Alabama dan Mississippi, Lembah Mississippi, Louisiana, Arkansas dan Texas, ke atas tanah yang diambil daripada bangsa-bangsa yang dipindahkan. Mereka membawa orang yang dihambakan bersama dan membeli lebih ramai dari Selatan Atas: <b>perdagangan hamba domestik</b> memaksa kira-kira sejuta orang dari Virginia, Maryland dan Carolina ke Selatan Dalam antara 1790 dan 1860 (anggaran berbeza), memisahkan keluarga sehingga ratusan ribu. Perhambaan berkembang, dan bukannya pupus seperti yang diharapkan oleh sesetengah pengasas.</p>
      <table class="data">
        <tr><th>orang selatan kulit putih</th><th></th></tr>
        ${row(['planters', "golongan elit kecil (menurut satu takrifan lazim, pemilik 20 orang atau lebih yang dihambakan) yang memiliki kebanyakan orang yang dihambakan dan kebanyakan kuasa politik"])}
        ${row(["pemilik hamba yang lebih kecil", "petani yang memiliki beberapa orang"])}
        ${row(["petani yeoman", "majoriti: tidak memiliki orang yang dihambakan; menanam makanan dan sedikit kapas; bercita-cita memiliki tanah dan hamba"])}
        ${row(["orang kulit putih miskin", "penyewa dan buruh di tanah yang miskin"])}
      </table>
      <p>Walaupun kebanyakan orang selatan kulit putih tidak memiliki orang yang dihambakan, kebanyakan pemimpin selatan berhujah bahawa perhambaan adalah sebahagian daripada cara hidup selatan. Mereka beralih daripada menggelarnya “kejahatan yang perlu” kepada mempertahankannya, bersama John C. Calhoun (${M.SOUTH.positiveGood}), sebagai “kebaikan positif” yang memberi tamadun dan menjaga orang yang dihambakan: <b>paternalisme</b>. Bangsa yang sama menyatukan orang kulit putih yang lebih miskin dengan pemilik ladang.</p>
      <p><b>Identiti wilayah yang tersendiri</b> tumbuh daripada pergantungan kepada eksport hasil tanaman utama (kapas, tembakau, beras, gula): lebih sedikit bandar, kilang, kereta api, sekolah dan pendatang berbanding Utara; budaya kehormatan; gereja evangelis yang akan berpecah daripada saudara utara mereka mengenai perhambaan pada 1844–45. Namun kapas selatan mengikat Selatan kepada kilang tekstil, bank dan perkapalan Utara, dan kepada Britain.</p>`,
    cam: { target: [ST.south - 0.4, 0.7, 0], az: 0, el: 12, dist: 48 }, lit: 'gin', look: {}, scene: 'south',
    fig: "Mesin pemisah kapas; kapas dan perhambaan, 1800–1850",
  },
  {
    kicker: '4.14', title: "Sebab-akibat dalam Tempoh 4", sub: "apa menyebabkan apa, 1800–1848",
    body: `
      <p class="lede">Sebab-akibat bertanya mengapa sesuatu berlaku dan apa yang diakibatkannya. Dalam Tempoh 4 tiga enjin, demokrasi, pasaran dan pengembangan, terus mencetuskan satu sama lain, dan setiap satunya menyuburkan konflik mengenai perhambaan.</p>
      <p>Rajah ini menyusun tempoh itu pada satu jalur. Di atas presiden-presiden, setiap lengkung bergerak daripada sebab kepada akibat:</p>
      <table class="data">
        <tr><th>sebab</th><th>akibat</th><th>bagaimana</th></tr>
        ${row(["mesin pemisah kapas (1793)", "Kompromi Missouri (1820)", "kapas yang menguntungkan membawa perhambaan ke barat; setiap negeri baharu memaksa persoalan keseimbangan"])}
        ${row(["Embargo (1807), Perang 1812", "kilang New England (Waltham, 1814)", "terputus daripada barangan British, pedagang melaburkan modal dalam pembuatan"])}
        ${row(["Bank Kedua ditubuhkan (1816)", "Veto bank (1832)", "penyokong Jackson melihat monopoli istimewa; Perang Bank menyusul"])}
        ${row(["Specie Circular (1836)", "Kemelesetan 1837", "menuntut emas dan perak untuk tanah mengetatkan kredit selepas ledakan spekulatif"])}
        ${row(["Cane Ridge dan kebangkitan semula (1801–)", "Anti-Slavery Society (1833)", "Kebangkitan Besar Kedua menjadikan perhambaan satu dosa yang mesti dilawan sekarang"])}
        ${row(["Tarif Kekejian (1828)", "pembatalan (1832)", "pemilik ladang South Carolina melihat tarif sebagai cukai ke atas mereka demi Utara"])}
        ${row(["Akta Pemindahan Orang Indian (1830)", "Trail of Tears (1838)", "tuntutan peneroka terhadap tanah dan kapas, dan keengganan Jackson menguatkuasakan <i>Worcester</i>"])}
        ${row(["wanita dilarang di London (1840)", "Seneca Falls (1848)", "penghapusan perhambaan mengajar wanita berorganisasi dan menunjukkan kepada mereka pengecualian mereka sendiri"])}
      </table>
      <p><b>Sebab jangka panjang.</b> Revolusi pasaran mengikat Utara dan Midwest bersama dan membina kelas pertengahan utara yang nilai-nilainya, kesederhanaan, persekolahan, buruh bebas, mendorong pembaharuan. Kapas mengikat Selatan kepada perhambaan dan kepada pasaran dunia. Hak mengundi lelaki kulit putih yang lebih luas menjadikan parti sebagai jalan ke arah kuasa, dan parti-parti cuba menjauhkan perhambaan daripada agenda; peraturan penyumbat menunjukkan betapa sukarnya itu.</p>
      <p><b>Perubahan dan kesinambungan.</b> Yang berubah: saiz negara, hak mengundi, ekonomi, agama. Yang berterusan: pengecualian wanita, orang kulit hitam dan Orang Asli Amerika daripada demokrasi; perhambaan, kini lebih besar dan lebih menguntungkan; dan pertikaian yang bermula pada 1790-an tentang kuasa persekutuan, daripada Bank hingga pembatalan.</p>
      <p><b>Menuju Tempoh 5.</b> Texas dilampirkan pada 1845; perang dengan Mexico (1846–48) menambah Mexican Cession. Sama ada perhambaan boleh mengikut bendera ke tanah itu, soalan yang hanya ditangguhkan oleh Kompromi Missouri, memecahkan Sistem Parti Kedua dan membawa kepada Perang Saudara.</p>`,
    cam: { target: [ST.cause - 1.8, 0.3, -2.6], az: 0, el: 64, dist: 80 }, lit: 'events', look: {}, scene: 'cause',
    fig: "Tempoh 4: sebab dan akibat",
  },
];

const yr = y => `${Math.floor(y)}`;
export const PLATES = {
  naland: { text: "Amerika Utara di luar Amerika Syarikat: Amerika Utara British di utara (biru semasa perang), Sepanyol dan kemudian Mexico di selatan dan barat.", facts: () => [] },
  us: { text: "Amerika Syarikat: negeri dinaikkan, wilayah lebih rendah. Ia berkembang melalui pembelian, perjanjian, pelampiran dan penaklukan.", facts: s => { const y = M.coverYear(s.still ? M.STILL.cover : s.c); return [['year', yr(y)], ['states', `${M.statesIn(y)}`], ["tambahan terkini", M.lastAcq(y).name]]; } },
  purchase: { text: "Pembelian Louisiana, 1803: separuh barat lembangan Mississippi, dibeli daripada Perancis. Ia menggandakan saiz negara.", facts: () => [['area', `${n(M.LP.area)} bt persegi`], ['price', M.ACQ[1].price], ["seekar", `${M.LP_ACRE.toFixed(1)}¢`]] },
  spain: { text: "Empayar Sepanyol di Amerika Utara, merdeka sebagai Mexico pada 1821. Amerika Syarikat mengambil Florida daripada Sepanyol (1819), serta Texas (1845) dan Penyerahan Mexico (1848) daripada Mexico.", facts: () => [["Mexico merdeka", '1821']] },
  third: { text: "Tanah yang tidak dimiliki oleh mana-mana negara seorang diri: Wilayah Oregon, yang diduduki bersama oleh Amerika Syarikat dan Britain di bawah Konvensyen 1818 sehingga Perjanjian Oregon 1846; dan Republik Texas, 1836–45.", facts: () => [["Oregon dibahagikan pada", '49°, 1846'], ["Texas digabungkan", '1845']] },
  lewis: { text: "Corps of Discovery, diketuai oleh Meriwether Lewis dan William Clark: menyusuri Sungai Missouri, melintasi Banjaran Rocky, menuruni Sungai Columbia hingga ke Pasifik, dan kembali.", facts: s => [['now', M.lcStep(s.still ? M.STILL.lc : s.c)], ['out', "Mei 1804"], ['back', "September 1806"]] },
  free: { text: "Negeri bebas, dan bahagian Pembelian yang ditutup kepada perhambaan di utara 36°30′ (kecuali Missouri).", facts: s => [["negeri bebas", `${M.moCount(s.still ? M.STILL.mo : s.c).free}`]] },
  slave: { text: "Negeri hamba, termasuk Missouri mulai 1821, dan Pembelian di selatan 36°30′ (Wilayah Arkansas).", facts: s => [["negeri hamba", `${M.moCount(s.still ? M.STILL.mo : s.c).slave}`]] },
  line: { text: "Garisan Kompromi Missouri: perhambaan dilarang di Pembelian Louisiana di utara 36°30′, kecuali di Missouri. Ia berkuat kuasa sehingga Akta Kansas–Nebraska 1854.", facts: s => { const c = M.moCount(s.still ? M.STILL.mo : s.c); return [['now', M.moStep(s.still ? M.STILL.mo : s.c)], ["bebas · hamba", `${c.free} · ${c.slave}`]]; } },
  senate: { text: "Keseimbangan Senat: pada 1819 Kesatuan mempunyai bilangan negeri hamba yang sama banyak dengan negeri bebas, maka Selatan dapat menyekat di Senat apa yang diluluskan oleh Utara yang lebih ramai penduduknya di Dewan Perwakilan. Kemasukan Maine sebagai negeri bebas membolehkan Missouri masuk sebagai negeri hamba dengan keseimbangan terjaga.", facts: s => { const c = M.moCount(s.still ? M.STILL.mo : s.c); return [["negeri bebas", `${c.free}`], ["negeri hamba", `${c.slave}`], ['senators', `${c.free * M.SENATORS} · ${c.slave * M.SENATORS}`]]; } },
  canada: { text: "Amerika Utara British (Kanada Atas dan Kanada Bawah): pencerobohan Amerika pada 1812–13 gagal.", facts: () => [] },
  battles: { text: "Pertempuran Perang 1812, bercahaya apabila perang sampai ke sana: merah di tempat Amerika menang, biru di tempat British menang.", facts: s => { const y = M.warYear(s.still ? M.STILL.war : s.c), b = M.BATTLES.filter(r => r[0] <= y).pop(); return [['date', M.fmtMonth(y)], ['latest', b ? b[1] : "Tippecanoe, Nov 1811"]]; } },
  fleet: { text: "Armada British pada 1814: menyusuri Chesapeake untuk membakar Washington dan menyerang Baltimore, kemudian ke Teluk, tempat Jackson menghentikan tentera yang mendarat di bawah New Orleans.", facts: () => [["Washington dibakar", "24 Ogos 1814"], ["New Orleans", "8 Januari 1815"]] },
  eastland: { text: "Timur Amerika Syarikat, dari Atlantik hingga Mississippi.", facts: () => [] },
  roads: { text: "Jalan Kebangsaan, dimulakan di Cumberland, Maryland, pada 1811: dibiayai kerajaan persekutuan, ia sampai ke Wheeling di Sungai Ohio pada 1818 dan diteruskan merentasi Ohio.", facts: s => [['year', yr(M.eastYear(s.still ? M.STILL.east : s.c))]] },
  canals: { text: "Terusan: Terusan Erie (1825) menghubungkan Tasik Besar dengan Sungai Hudson dan New York City; Ohio dan Pennsylvania membina terusan sendiri untuk bersaing.", facts: () => [["Terusan Erie", `${M.ERIE.miles} bt, ${M.ERIE.locks} kunci air`], ["kos muatan setiap tan", `$${M.ERIE.before} → kira-kira $${M.ERIE.after}`]] },
  rails: { text: "Kereta api: Baltimore and Ohio (ditubuhkan 1827) dan Charleston and Hamburg (136 batu, 1833) antara yang terawal.", facts: () => M.RAIL.map(([y, mi]) => [`${y}`, `${n(mi)} mi`]) },
  wire: { text: "Talian telegraf Morse dari Washington ke Baltimore, 1844: berita kini bergerak lebih pantas daripada manusia.", facts: () => [["mesej pertama", "24 Mei 1844"]] },
  steam: { text: "Bot wap: Clermont milik Robert Fulton berlayar dari New York menyusuri Sungai Hudson ke Albany pada 1807, dan dari 1811 bot wap berulang-alik di Sungai Ohio dan Mississippi, membawa hasil tanaman barat ke hilir dan barangan kembali ke hulu melawan arus.", facts: () => M.RIVERS.map(([r, y]) => [r, `from ${y}`]) },
  cities: { text: "Bandar-bandar di sepanjang laluan. New York, di muara perdagangan Terusan Erie, menjadi pelabuhan terbesar negara; Chicago, Cincinnati dan Buffalo berkembang melalui lalu lintas barat.", facts: () => [["New York → Chicago, 1800", `${tr(1800, "Chicago")} days`], ['1830', `${tr(1830, "Chicago")} days`], ['1857', `${tr(1857, "Chicago")} days`]] },
  railboard: { text: "Batu landasan kereta api yang beroperasi.", facts: () => M.RAIL.map(([y, mi]) => [`${y}`, `${n(mi)} mi`]) },
  river: { text: "Air terjun Sungai Merrimack, disalurkan melalui terusan ke kilang: Lowell bergerak dengan tenaga air.", facts: () => [] },
  mill: { text: "Sebuah kilang Lowell: bata, empat tingkat atau lebih, setiap proses daripada kapas mentah hingga kain di bawah satu bumbung, sistem Waltham–Lowell.", facts: () => [["Waltham", `${M.MILL.waltham}`], ["Kilang pertama Lowell", `${M.MILL.lowell}`]] },
  wheel: { text: "Roda air memutarkan aci tegak dan aci talian pada setiap tingkat; tali pinggang kulit menyalurkan tenaga ke bawah kepada setiap mesin.", facts: () => [] },
  looms: { text: "Mesin carding menyikat kapas, rangka pemintal memintalnya menjadi benang, dan alat tenun berkuasa menenunnya menjadi kain.", facts: () => [] },
  goods: { text: "Kapas masuk, kain keluar: bal kapas selatan hasil kerja hamba masuk di tingkat bawah, dan gulungan kain siap keluar dari atas. Kilang-kilang itu mengikat pekerja bergaji New England dengan hamba di Selatan.", facts: s => [['now', M.millStep(s.still ? M.STILL.mill : s.c)]] },
  boarding: { text: "Rumah tumpangan syarikat: para wanita tinggal di bawah peraturan seorang penjaga, dengan perintah berkurung dan gereja pada hari Ahad.", facts: () => [] },
  workers: { text: "Pekerja wanita kilang: muda, belum berkahwin, dari ladang New England, bekerja makan gaji selama beberapa tahun.", facts: s => [['now', M.millStep(s.still ? M.STILL.mill : s.c)], ["minggu bekerja", `kira-kira ${M.MILL.hours} jam`], ["turn-out (mogok)", M.MILL.strikes.join(', ')]] },
  immig: { text: "Pendatang mengikut dekad: kebanyakannya datang ke bandar-bandar utara, terutamanya orang Ireland dan Jerman.", facts: () => M.IMMIG.map(([d, v]) => [d, n(v)]) },
  turnout: { text: "Kadar keluar mengundi pengundi layak dalam pilihan raya presiden: pemansuhan syarat harta, pemilihan pemilih secara popular dan persaingan parti menaikkannya.", facts: () => M.TURNOUT.map(([y, p]) => [`${y}`, `${p}%`]) },
  ev: { text: "Undi Kolej Pemilih. Pada 1824 tiada sesiapa mendapat majoriti; pada 1828 Jackson menang dengan mudah.", facts: () => [...M.E1824.map(([who, v]) => [`1824 ${who}`, `${v}`]), ...M.E1828.map(([who, v]) => [`1828 ${who}`, `${v}`])] },
  house: { text: "Pilihan raya Dewan Perwakilan Februari 1825: setiap perwakilan negeri memberi satu undi antara tiga calon teratas.", facts: () => M.E1824.slice(0, 3).map(([who, , st]) => [who, `${st} states`]) },
  southland: { text: "Tenggara dan tanah di barat Mississippi, sekitar 1830.", facts: () => [] },
  nations: { text: "Tanah air lima bangsa tenggara sekitar 1830 (anggaran). Setiap satu tenggelam apabila perjanjiannya ditandatangani dan penduduknya dipindahkan.", facts: () => M.NATIONS.map(x => [x.name, `${x.treaty[1]}, ${x.treaty[0]}`]) },
  territory: { text: "Wilayah Orang Asli: tanah di barat Arkansas yang diketepikan untuk bangsa yang dipindahkan, sebahagian besar Oklahoma hari ini.", facts: () => [] },
  routes: { text: "Laluan ke barat, melalui darat dan sungai. Tentera mengiringi kebanyakan rombongan; beribu-ribu mati akibat kedinginan, penyakit dan kelaparan.", facts: s => { const y = M.remYear(s.still ? M.STILL.removal : s.c); const on = M.NATIONS.filter(x => y >= x.go[0] && y <= x.go[1] + 0.6).map(x => x.name); return [['year', yr(y)], ["dalam perjalanan", on.join(', ') || '—'], ["Cherokee dipindahkan", M.CHEROKEE.removed], ["Kematian Cherokee", M.CHEROKEE.died]]; } },
  nullify: { text: "Konvensyen South Carolina mengisytiharkan tarif 1828 dan 1832 terbatal dan tidak sah di negeri itu. Jackson membalas dengan satu proklamasi dan Force Bill; Tarif Kompromi Clay 1833 menurunkan kadar, dan negeri itu menarik balik ordinansnya.", facts: () => [['ordinance', M.NULL.ordinance], ["Proklamasi Jackson", M.NULL.proclamation], ["Force Bill", M.NULL.force], ["Tarif Kompromi", `${M.NULL.compromise}`]] },
  bank: { text: "Bank Kedua Amerika Syarikat, di kuil gaya Yunaninya di Philadelphia. Jackson memveto pembaharuan piagamnya dan memindahkan simpanan kerajaan ke “bank kesayangan” negeri.", facts: () => [['veto', M.BANKWAR.veto], ["simpanan dipindahkan", `${M.BANKWAR.removal}`], ["piagam tamat tempoh", `${M.BANK2.expired}`]] },
  books: { text: "Buku-buku Amerika, masing-masing muncul pada tahunnya: kesusasteraan Amerika tentang subjek Amerika.", facts: s => { const y = M.cultYear(s.still ? M.STILL.culture : s.c), w = M.WORKS.filter(r => r[0] <= y).pop(); return [['year', yr(y)], ['latest', w ? `${w[1]}, ${w[2]}` : '—']]; } },
  portico: { text: "Kebangkitan Yunani: tiang dan pedimen untuk bank, bangunan kapitol, gereja dan rumah, republik berpakaian seperti Athens.", facts: () => [] },
  easel: { text: "Lanskap Hudson River School: gunung, sungai yang berliku, cahaya, belantara Amerika sebagai harta negara. Sungai itu berliku seperti dalam The Oxbow (1836) karya Thomas Cole.", facts: () => [["pelukis terkemuka", "Thomas Cole"]] },
  stand: { text: "Pentas pendakwah dan, di bawahnya, bangku orang berkabung atau bangku gelisah, tempat orang berdosa tampil ke hadapan untuk berdoa memohon keselamatan di hadapan semua orang.", facts: () => [] },
  tents: { text: "Keluarga berkhemah beberapa hari: perhimpunan khemah juga merupakan acara sosial terbesar dalam setahun di sempadan.", facts: () => [] },
  crowd: { text: "Orang ramai di perhimpunan khemah: lelaki dan wanita, kulit hitam dan putih, walaupun biasanya duduk berasingan.", facts: () => [["Cane Ridge, 1801", M.REVIVAL.crowd]] },
  converts: { text: "Penganut baharu tampil ke hadapan: dalam teologi baharu setiap orang boleh memilih keselamatan.", facts: () => [] },
  meth: { text: "Bahagian penganut Methodist daripada penganut agama di Amerika: mazhab penunggang litar dan perhimpunan khemah.", facts: () => [['1776', `${M.REVIVAL.meth0}%`], ['1850', `${M.REVIVAL.meth1}%`]] },
  alcohol: { text: "Gelen alkohol tulen setahun bagi setiap orang Amerika berumur 15 tahun ke atas (anggaran Rorabaugh): tinggi hingga 1830, kemudian jatuh dengan pantas apabila pantang arak merebak.", facts: s => { const y = M.refYear(s.still ? M.STILL.reform : s.c); return [['year', yr(y)], ['gallons', M.alcohol(y).toFixed(1)]]; } },
  reforms: { text: "Persatuan dan perjuangan pembaharuan, setiap bendera pada waktu penubuhannya.", facts: () => M.REFORMS.map(([y, r]) => [r, `${y}`]) },
  enslaved: { text: "Orang yang diperhambakan seperti dikira banci: bilangan mereka lebih daripada tiga kali ganda dari 1800 hingga 1850.", facts: () => M.CENSUS.map(([y, , s]) => [`${y}`, n(s)]) },
  freeb: { text: "Orang Afrika Amerika bebas seperti dikira banci.", facts: () => M.CENSUS.map(([y, f]) => [`${y}`, n(f)]) },
  revolts: { text: "Pemberontakan dan komplot oleh orang yang diperhambakan. Setiap satu ditumpaskan, dan setiap satu diikuti kod hamba yang lebih keras. Garisan menandakan 1808, apabila larangan Kongres terhadap pengimportan orang Afrika yang diperhambakan berkuat kuasa: selepas itu penduduk yang diperhambakan bertambah melalui pertumbuhan semula jadi.", facts: () => [...M.REVOLTS.map(([y, r]) => [`${y}`, r]), ["larangan import", `${M.BLACK.importBan}`]] },
  gin: { text: "Gin kapas: silinder bergigi dawai berputar melalui alur pada kisi, menarik gentian keluar; bijinya terlalu besar untuk lalu. Silinder berus menanggalkan serabut daripada gigi.", facts: () => [['invented', `${M.SOUTH.gin}`], ['patented', `${M.SOUTH.patent}`]] },
  cotton: { text: "Kapas yang ditanam di Amerika Syarikat, dalam bal.", facts: () => M.COTTON.map(([y, b]) => [`${y}`, n(b * 1000)]) },
  slavecurve: { text: "Orang yang diperhambakan di Amerika Syarikat, mengikut banci.", facts: () => M.CENSUS.map(([y, , s]) => [`${y}`, n(s)]) },
  pres: { text: "Presiden, 1801–1849: merah Republikan Jefferson dan Demokrat Jackson; biru John Quincy Adams dan Whig (Tyler dipecat daripada parti pada 1841).", facts: () => M.PRES.map(([a, b, who]) => [who, `${a}–${b}`]) },
  events: { text: "Setiap lengkok bermula daripada sebab (biru) ke kesan (merah), dilukis apabila tahun melepasi kesan itu.", facts: s => { const y = M.causeYear(s.still ? M.STILL.cause : s.c); return [['year', yr(y)], ...M.CHAINS.filter(r => r[2] <= y).map(r => [r[1], r[3]])]; } },
};
