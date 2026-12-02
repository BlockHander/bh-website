// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number the figure also uses comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const n = x => x.toLocaleString('en-US');
const share = y => M.LANDSHARE.find(r => r[0] === y)[1];
const ev = (list, y) => list.find(e => e.y === y).text;
const R = k => M.RESIST.find(r => r.key === k);
const red = s => `<span style="color:var(--red)">${s}</span>`, blue = s => `<span style="color:var(--blue)">${s}</span>`;

export const PAGES = [
  {
    kicker: "Unit 6", title: "Akibat industrialisasi", sub: `sekitar ${M.UNIT.from}–${M.UNIT.to}`,
    body: `
      <p class="lede">Antara ${M.UNIT.from} dan ${M.UNIT.to}, negara-negara industri mengarahkan mesin, uang, dan rasa percaya diri baru mereka ke luar. Pada 1914 orang Eropa dan keturunannya menguasai sekitar ${share(1914)}% daratan dunia, dan setiap bagian Afrika kecuali Etiopia dan Liberia diperintah dari Eropa.</p>
      <p>Unit ini punya tiga gagasan besar. Pertama, <b>negara-negara industri berekspansi</b>: mereka memperkuat imperium yang sudah ada dan membangun yang baru di Afrika, Asia, dan Pasifik, dengan perang, diplomasi, dan tekanan ekonomi, lalu membenarkannya dengan ideologi seperti <b>Darwinisme Sosial</b> dan <b>“misi peradaban.”</b> Kedua, bangsa-bangsa yang ditaklukkan <b>melawan</b>: dalam perang terbuka, dengan membangun negara sendiri, dalam gerakan keagamaan, dan dalam nasionalisme antikolonial yang pertama. Ketiga, industri <b>membentuk ulang ekonomi dunia</b>: wilayah yang jauh dari pabrik menjadi <b>ekonomi ekspor</b> yang menjual satu atau dua bahan mentah, negara-negara besar menjalankan <b>imperialisme ekonomi</b> di Tiongkok dan Amerika Latin, dan puluhan juta orang <b>bermigrasi</b>, sebagian dengan bebas, banyak yang terikat kontrak atau dirantai.</p>
      <p>Imperium bukan hal baru. Spanyol dan Portugal sudah memiliki koloni di Amerika sejak 1500-an, dan Perusahaan Hindia Timur Belanda dan Inggris berdagang dan berperang di Asia sejak 1600-an. Yang berubah setelah 1750 adalah alasannya (pabrik memerlukan bahan mentah dan pasar), sarananya (kapal uap, kina, senapan tembak cepat), dan lajunya. Pada 1870 orang Eropa menguasai sekitar ${M.AFR.share1870}% Afrika, kebanyakan di pesisir; pada 1914 mereka menguasai sekitar ${M.AFR.share1914}%-nya.</p>
      <p>Gambar ini adalah perebutan itu, petak demi petak, ${M.AFR.from}–${M.AFR.to}: ${red('red')} tempat Inggris berkuasa, ${blue('blue')} Prancis, abu-abu kekuatan lain (Raja Leopold II dari Belgia, Jerman, Portugal, Italia, dan Spanyol). Dua negara yang masih merdeka pada 1914 berdiri terangkat dalam kertas. Tanggal-tanggal bersifat perkiraan, menurut negara modern: skema penguasaan, bukan survei.</p>
      <table class="data">
        <tr><th>topik</th><th></th></tr>
        <tr><td>6.1</td><td>Alasan imperialisme</td></tr>
        <tr><td>6.2</td><td>Ekspansi negara</td></tr>
        <tr><td>6.3</td><td>Tanggapan masyarakat adat terhadap ekspansi negara</td></tr>
        <tr><td>6.4</td><td>Perkembangan ekonomi global</td></tr>
        <tr><td>6.5</td><td>Imperialisme ekonomi</td></tr>
        <tr><td>6.6</td><td>Sebab migrasi di dunia yang saling terhubung</td></tr>
        <tr><td>6.7</td><td>Dampak migrasi</td></tr>
        <tr><td>6.8</td><td>Sebab-akibat pada zaman imperial</td></tr>
      </table>
      <p>Unit 6 kira-kira ${M.UNIT.share} dari ujian AP.</p>`,
    cam: { target: [ST.afr, 0, 0.6], az: 0, el: 64, dist: 72 }, lit: 'britain', look: { res: 0, eff: 0 }, scene: 'afr',
    fig: "Perebutan Afrika, 1870–1914",
  },
  {
    kicker: '6.1', title: "Alasan imperialisme dari 1750 sampai 1900", sub: "laba, gengsi, dan rasa misi",
    body: `
      <p class="lede">Negara-negara industri membangun imperium karena alasan material, yaitu bahan mentah, pasar, dan persaingan, lalu menjelaskannya dengan gagasan: bahwa sebagian bangsa “layak” memerintah bangsa lain, dan bahwa memerintah mereka adalah kewajiban.</p>
      <table class="data">
        <tr><th>motif</th><th>artinya</th><th>contoh</th></tr>
        <tr><td>ekonomi</td><td>bahan mentah untuk pabrik; pasar bagi barang jadi; tempat menanam modal</td><td>kapas untuk pabrik-pabrik Lancashire; minyak sawit untuk sabun dan pelumas mesin; karet untuk ban</td></tr>
        <tr><td>nasionalisme</td><td>koloni sebagai bukti kebesaran bangsa; persaingan; pelabuhan dan pangkalan batu bara bagi angkatan laut bertenaga uap</td><td>Prancis setelah dikalahkan Prusia (1871); Jerman dan Italia, yang baru bersatu, menginginkan “tempat di bawah matahari”</td></tr>
        <tr><td>agama dan “peradaban”</td><td>kewajiban menyebarkan agama Kristen, pendidikan, dan hukum Barat</td><td>misionaris seperti David Livingstone; <i>mission civilisatrice</i> Prancis</td></tr>
        <tr><td>gagasan ras</td><td>Darwinisme Sosial: bangsa dan ras bersaing, dan yang “terkuat” seharusnya memerintah</td><td>“The White Man’s Burden” karya Kipling (${M.IDEAS.kipling.y})</td></tr>
      </table>
      <p><b>Darwinisme Sosial.</b> Charles Darwin menjelaskan seleksi alam pada makhluk hidup (1859). <b>Herbert Spencer</b> dan lainnya menerapkan gagasan itu pada masyarakat manusia; Spencer menciptakan ungkapan “yang terkuat yang bertahan” (${M.IDEAS.spencer.y}). Para Darwinis Sosial mengurutkan bangsa dan ras serta berpendapat bahwa dominasi yang “lemah” oleh yang “kuat” adalah wajar, bahkan membawa kemajuan. Ilmu ras mengaku mampu mengukur urutan itu. Gagasan itu dipakai untuk membenarkan penaklukan, dan mengesampingkan kematian yang diakibatkannya.</p>
      <p><b>Misi peradaban.</b> Banyak orang Eropa dan Amerika yakin mereka wajib “memberadabkan” orang lain: mengakhiri perdagangan budak di Afrika, mengkristenkan, membawa sekolah, rumah sakit, rel kereta, dan hukum. Lembaga misionaris termasuk orang Eropa pertama di sebagian besar Afrika dan Pasifik. Puisi Rudyard Kipling, yang ditujukan kepada Amerika Serikat ketika merebut Filipina, dibuka dengan:</p>
      <blockquote>“Take up the White Man’s burden— / Send forth the best ye breed—”<br>— Rudyard Kipling, “The White Man’s Burden,” ${M.IDEAS.kipling.y}</blockquote>
      <p>Politikus Prancis <b>${M.IDEAS.ferry.who}</b>, ketika membela kebijakan kolonial pada ${M.IDEAS.ferry.y}, menggabungkan dua motif itu: koloni akan memberi industri Prancis pasar, dan “ras unggul” menurutnya berkewajiban memberadabkan “ras rendah.” Para pengkritik pada masa itu, di Eropa dan di koloni, menjawab bahwa misi itu hanyalah kedok penaklukan dan laba.</p>
      <p><b>Sarananya.</b> Motif memerlukan sarana. Kapal meriam bertenaga uap membawa kekuatan menyusuri sungai; <b>kina</b> (diisolasi ${M.IDEAS.quinine}) melindungi orang Eropa dari malaria sehingga mereka dapat tinggal di Afrika tropis; senapan isi dari belakang dan <b>senapan Maxim</b> (${M.IDEAS.maxim}), senapan mesin otomatis penuh yang pertama, memberi pasukan kecil daya tembak yang menggetarkan. Telegraf dan kabel mengikat koloni ke ibu kota. Sajak Hilaire Belloc mengatakannya terus terang: “Whatever happens, we have got / The Maxim gun, and they have not.”</p>
      <p>Gambar ini menunjukkan motif-motif pada empat alas, ${red('red')} ekonomi, ${blue('blue')} ideologi, abu-abu nasionalisme, dan sarana dalam kertas; di belakangnya, pangsa Eropa atas daratan dunia: sekitar ${share(1800)}% pada 1800, ${share(1878)}% pada 1878, dan ${share(1914)}% pada 1914 (angka D. K. Fieldhouse, dikutip Daniel Headrick; termasuk benua Amerika, yang dihuni keturunan orang Eropa).</p>`,
    cam: { target: [ST.why, 1.4, 0], az: 0, el: 20, dist: 35 }, lit: 'econ', look: {}, scene: 'why',
    fig: "Mengapa imperium?",
  },
  {
    kicker: '6.2', title: "Ekspansi negara dari 1750 sampai 1900", sub: "koloni lama diperketat, imperium baru dibangun",
    body: `
      <p class="lede">Negara-negara yang punya koloni memperketat cengkeramannya; kekuatan imperial baru, Jerman, Italia, raja Belgia, Amerika Serikat, dan Jepang, bergabung dengan yang lama; dan Afrika dibagi-bagi dalam satu generasi.</p>
      <p><b>Memperketat kendali: Inggris di India.</b> Perusahaan Hindia Timur Inggris, perusahaan dagang dengan tentaranya sendiri, menang di <b>Plassey</b> pada ${M.INDIA.plassey} dan pada 1765 memperoleh hak memungut pajak Bengal. Dalam sembilan puluh tahun berikutnya Perusahaan itu menaklukkan atau mencaplok sebagian besar anak benua dan memerintah sisanya lewat para pangeran sekutu. Setelah pemberontakan besar ${M.INDIA.revolt[0]}–${M.INDIA.revolt[1]}, Parlemen membubarkan kekuasaan Perusahaan dan Mahkota memerintah India secara langsung sejak ${M.INDIA.raj} (<b>Raj Inggris</b>); Ratu Victoria menjadi Maharani India pada ${M.INDIA.empress}.</p>
      <p><b>Belanda di Indonesia.</b> Setelah Perusahaan Hindia Timur Belanda bangkrut (1799), Belanda memerintah wilayahnya sendiri. Belanda menumpas pemberontakan Pangeran Diponegoro dalam <b>Perang Jawa</b> (1825–1830) dan memberlakukan <b>Sistem Tanam Paksa</b> (1830), yang membuat desa-desa Jawa menanam tanaman ekspor seperti kopi, gula, dan nila untuk pemerintah; Belanda memperluas kekuasaannya ke pulau-pulau luar hingga penaklukan Aceh (1904) dan Bali (1908).</p>
      <p><b>Imperium baru di Asia dan Pasifik.</b> Prancis merebut Cochinchina (1862) dan membangun <b>Indochina Prancis</b> (1887, Laos ditambahkan 1893). Inggris menambahkan Burma dan Malaya. <b>Jepang</b>, yang mengindustri setelah Restorasi Meiji, merebut Taiwan setelah mengalahkan Tiongkok (1895) dan mencaplok Korea (1910). <b>Amerika Serikat</b> mencaplok Hawaii dan merebut Filipina, Guam, dan Puerto Riko dari Spanyol pada 1898. Sementara itu pengaruh Spanyol dan Portugal merosot: sebagian besar Amerika Spanyol sudah merdeka pada 1826, dan Spanyol kehilangan hampir semua koloni yang tersisa pada 1898.</p>
      <p><b>Afrika: perang dan diplomasi.</b> Pada <b>Konferensi Berlin</b> (${M.BERLIN.from}–${M.BERLIN.to}) ${M.BERLIN.powers} negara, tanpa seorang Afrika pun hadir, menetapkan aturan mengklaim tanah Afrika: klaim harus bertumpu pada “pendudukan efektif.” Menyusul perjanjian, yang sering ditandatangani penguasa Afrika yang tidak sepaham dengan orang Eropa tentang apa yang mereka serahkan, dan perang penaklukan. Inggris masuk ke Afrika Barat (Asante, Nigeria) dan dari Mesir ke selatan; <b>Raja Leopold II dari Belgia</b> memerintah Negara Bebas Kongo sebagai miliknya sendiri, sampai Belgia mengambil alih pada 1908 setelah kecaman internasional atas kerja paksa dalam perdagangan karet.</p>
      <p><b>Koloni pemukim.</b> Di sejumlah tempat orang Eropa datang untuk menetap dan mengambil tanah: Inggris di Afrika bagian selatan, Australia (sejak 1788) dan Selandia Baru (1840), Prancis di Aljazair (sejak 1830). <b>Imperium daratan</b> pun tumbuh: Rusia menaklukkan Asia Tengah (Tashkent 1865, Samarkand 1868), dan Amerika Serikat bergerak ke barat melintasi Amerika Utara.</p>
      <p>Gambar ini adalah Asia, ${M.ASIA.from}–${M.ASIA.to}: ${red('red')} kekuasaan Inggris, ${blue('blue')} Prancis, abu-abu Belanda, Rusia, Jepang, dan Amerika; petak pucat adalah bekas koloni Spanyol dan Portugal. Tiongkok, Jepang, dan Siam (Thailand) tetap merdeka, meski tidak luput dari campur tangan (6.5).</p>`,
    cam: { target: [ST.asia, 0, 0.6], az: 0, el: 64, dist: 78 }, lit: 'britishasia', look: {}, scene: 'asia',
    fig: "Imperium di Asia, 1750–1914",
  },
  {
    kicker: '6.3', title: "Tanggapan masyarakat adat terhadap ekspansi negara dari 1750 sampai 1900", sub: "perang, negara baru, nubuat, dan nasionalisme",
    body: `
      <p class="lede">Bangsa-bangsa yang ditaklukkan dan terancam tidak sekadar menyerah. Mereka berperang, membangun negara yang cukup kuat untuk berunding atau menang, beralih kepada nubuat keagamaan, dan, menjelang akhir abad, mengorganisasi diri sebagai bangsa.</p>
      <p><b>Perlawanan langsung di dalam imperium.</b> Di Peru, <b>Túpac Amaru II</b> memimpin pemberontakan besar masyarakat adat melawan pemerintahan Spanyol (1780–1781). Di India pada ${M.INDIA.revolt[0]}, tentara India milik Perusahaan, yaitu <b>sepoy</b>, memberontak karena kartrid senapan yang konon diminyaki lemak sapi dan babi, penghinaan bagi umat Hindu dan Muslim sekaligus, dan karena pencaplokan serta pembaruan; pemberontakan menyebar ke seluruh India utara sebelum ditumpas. Di Afrika Barat <b>Samori Touré</b> melawan Prancis selama enam belas tahun hingga ditangkap pada 1898; pada 1900 ibu suri Asante <b>Yaa Asantewaa</b> memimpin Perang Takhta Emas melawan Inggris.</p>
      <p><b>Negara baru di tepi imperium.</b> Sebagian bangsa membangun negara yang mampu menghadapi para pendatang atas syarat sendiri. <b>Bangsa Cherokee</b> menerapkan konstitusi tertulis (1827), aksara suku kata, dan surat kabar; Amerika Serikat tetap mengusir mereka, lewat Jejak Air Mata (1838–1839). <b>Kerajaan Zulu</b>, yang dibangun Shaka pada 1810-an dan 1820-an, menghancurkan satu kolom Inggris di Isandlwana (1879) sebelum akhirnya dikalahkan. <b>Etiopia</b>, di bawah Menelik II, membeli senapan dan artileri modern dan mengalahkan Italia di <b>Adwa</b> pada 1896: ia tetap merdeka.</p>
      <p><b>Gerakan keagamaan dan milenarian</b> menjanjikan bahwa iman akan memulihkan dunia seperti dahulu. Pada 1856–1857 nabi muda Xhosa, Nongqawuse, berkata bahwa bila rakyat membunuh ternak mereka, orang mati akan bangkit dan Inggris tersapu; puluhan ribu orang mati kelaparan. Di Sudan, <b>Muhammad Ahmad, sang Mahdi</b>, membangun negara Islam yang mengusir orang Mesir dan Inggris (Khartoum, 1885), sampai runtuh di Omdurman (1898). Di dataran Amerika, <b>Tari Hantu</b> (1889–1890), yang disebarkan nabi suku Paiute, Wovoka, menjanjikan kembalinya orang mati dan bison; ketakutan tentara terhadapnya berujung pada pembantaian di Wounded Knee (Desember 1890).</p>
      <p><b>Nasionalisme antikolonial.</b> Kaum elite berpendidikan Barat mulai berargumen dengan istilah kebebasan dan kebangsaan milik penjajah sendiri: <b>Kongres Nasional India</b> (didirikan ${M.INDIA.congress}) mendesak suara India yang lebih besar dalam pemerintahan; di Filipina tulisan José Rizal mengilhami revolusi melawan Spanyol (1896) lalu perlawanan terhadap Amerika Serikat.</p>
      <table class="data">
        <tr><th>pada gambar</th><th>tahun</th><th>bentuk</th></tr>
        ${M.RESIST.map(r => `<tr><td>${r.name}</td><td>${r.y}${r.end ? `–${r.end}` : ''}</td><td>${r.kind}</td></tr>`).join('')}
      </table>
      <p>Gambar ini kembali Afrika, ${M.AFR.resFrom}–${M.AFR.to}: ${blue('blue')} setiap petak terjajah, siapa pun yang memerintahnya; ${red('red')} perlawanan, dan dua negara yang mempertahankan kemerdekaannya.</p>`,
    cam: { target: [ST.afr + 0.6, 0, 0.6], az: 0, el: 62, dist: 70 }, lit: 'resistance', look: { res: 1, eff: 0 }, scene: 'res',
    fig: "Perlawanan di Afrika",
  },
  {
    kicker: '6.4', title: "Perkembangan ekonomi global dari 1750 sampai 1900", sub: "ekonomi ekspor dan inti industri",
    body: `
      <p class="lede">Pabrik memerlukan bahan mentah dan kota yang tumbuh memerlukan pangan. Di seluruh dunia, wilayah-wilayah menjadi <b>ekonomi ekspor</b> yang mengkhususkan diri memproduksi massal satu atau dua sumber daya alam, dan memakai labanya untuk membeli barang jadi dari negara-negara industri.</p>
      <table class="data">
        <tr><th>bahan mentah</th><th>di mana</th><th>digunakan untuk</th></tr>
        <tr><td>kapas</td><td>AS bagian selatan, Mesir, India</td><td>pabrik tekstil di Inggris dan New England</td></tr>
        <tr><td>karet</td><td>Kongo, Amazon (kemudian Malaya)</td><td>ban sepeda dan mobil, selang, isolasi</td></tr>
        <tr><td>minyak sawit</td><td>Afrika Barat</td><td>sabun, lilin, pelumas mesin</td></tr>
        <tr><td>gula</td><td>Kuba, Hawaii, Jawa</td><td>kalori murah bagi buruh industri</td></tr>
        <tr><td>gandum dan daging sapi</td><td>Argentina, Australia (juga Kanada, AS)</td><td>roti dan daging untuk kota-kota Eropa (kapal berpendingin sejak akhir 1870-an)</td></tr>
        <tr><td>guano dan nitrat</td><td>Peru, Chili</td><td>pupuk; nitrat juga untuk bahan peledak</td></tr>
        <tr><td>emas, berlian, tembaga</td><td>Afrika Selatan, Chili</td><td>uang, perhiasan, kabel listrik</td></tr>
      </table>
      <p><b>Tambang dan perkebunan.</b> Berlian ditemukan di Kimberley, Afrika Selatan (${M.KIMBERLEY}), dan emas di Witwatersrand (${M.RAND}); perusahaan De Beers milik Cecil Rhodes (${M.DEBEERS}) menguasai sebagian besar berlian dunia, dan penambang Afrika bekerja di bawah kontrak, surat jalan, dan kompleks kerja tertutup. Negara Peru hidup satu generasi dari <b>guano</b>, kotoran burung laut yang digali di pulau-pulau lepas pantainya. Di Negara Bebas Kongo, orang dipaksa menyadap karet liar dengan ancaman pemotongan anggota tubuh dan kematian.</p>
      <p><b>Perangkat pasar dunia.</b> Rel kereta menjangkau pedalaman, kapal uap dan <b>Terusan Suez</b> (${M.SUEZ.opened}) mempersingkat pelayaran, dan kabel telegraf membawa harga melintasi samudra dalam hitungan menit. Bank seperti Hongkong and Shanghai Banking Corporation (1865) membiayai perdagangan, dan investor di London, Paris, dan New York menanam uang pada rel, tambang, dan obligasi pemerintah di luar negeri. <b>Perusahaan transnasional</b> tumbuh, seperti United Fruit Company (${M.LATAM.bananas}) di Amerika Tengah.</p>
      <p><b>Kesenjangan besar.</b> Kain murah buatan mesin menjual lebih murah daripada pemintal dan penenun tangan, dan pangsa manufaktur dunia bergeser:</p>
      <table class="data">
        <tr><th>% manufaktur dunia</th>${M.MFG_YEARS.map(y => `<th>${y}</th>`).join('')}</tr>
        <tr><td>Tiongkok</td>${M.MFG.china.map(v => `<td>${v}</td>`).join('')}</tr>
        <tr><td>India</td>${M.MFG.india.map(v => `<td>${v}</td>`).join('')}</tr>
        <tr><td>Britania Raya</td>${M.MFG.uk.map(v => `<td>${v}</td>`).join('')}</tr>
        <tr><td>Amerika Serikat</td>${M.MFG.us.map(v => `<td>${v}</td>`).join('')}</tr>
      </table>
      <p>(Perkiraan Paul Bairoch, 1982. Sejarawan lain menganggap pangsa awal Asia terlalu tinggi, tetapi bukan arah perubahannya.)</p>
      <p>Gambar ini: ekonomi ekspor dalam ${red('red')}, masing-masing menyala dengan bahan mentahnya saat dikirim ke London; inti industri dalam ${blue('blue')}; lalu barang jadi kembali ke arah sebaliknya.</p>`,
    cam: { target: [ST.econ, 0, 0.4], az: 0, el: 76, dist: 72 }, lit: 'exports', look: {}, scene: 'econ',
    fig: "Ekonomi ekspor",
  },
  {
    kicker: '6.5', title: "Imperialisme ekonomi dari 1750 sampai 1900", sub: "candu, pelabuhan perjanjian, dan modal asing",
    body: `
      <p class="lede">Negara industri dan perusahaannya tidak perlu menaklukkan sebuah negeri untuk meraup laba darinya. Di Tiongkok dan Amerika Latin mereka memakai perdagangan, pinjaman, investasi, dan, bila menguntungkan, kapal meriam: <b>imperialisme ekonomi</b>.</p>
      <p><b>Candu.</b> Inggris membeli teh, sutra, dan porselen Tiongkok, tetapi Tiongkok nyaris tak menginginkan barang buatan Inggris, sehingga perak mengalir ke Tiongkok. Jawaban Perusahaan Hindia Timur adalah candu, ditanam di bawah monopolinya di Bengal dan dijual kepada pedagang swasta yang menyelundupkannya ke Tiongkok, meski Dinasti Qing telah melarangnya. Impor naik dari sekitar ${n(M.OPIUM[0][1])} peti per tahun pada ${M.OPIUM[0][0]} menjadi sekitar ${n(M.OPIUM[2][1])} pada ${M.OPIUM[2][0]} (perkiraan beragam), kecanduan menyebar, dan perak mulai mengalir keluar dari Tiongkok.</p>
      <p><b>Perang Candu.</b> Pada ${M.LIN.y} komisaris kaisar, <b>Lin Zexu</b>, menyita dan memusnahkan ${n(M.LIN.chests)} peti di ${M.LIN.place}, dan menulis kepada Ratu Victoria menanyakan bagaimana Inggris dapat menjual ke luar negeri obat yang dilarangnya di dalam negeri. Inggris berperang (${M.OPIUM_WARS[0].from}–${M.OPIUM_WARS[0].to}); kapal meriam uapnya tak tertandingi. <b>Perjanjian Nanjing</b> (${M.NANJING.y}) menyerahkan ${M.NANJING.cede}, membuka ${M.NANJING.ports} <b>pelabuhan perjanjian</b> bagi perdagangan Inggris, menetapkan tarif rendah, dan membebani Tiongkok ganti rugi ${M.NANJING.indemnity} juta dolar perak; perjanjian tambahan memberi warga Inggris <b>ekstrateritorialitas</b>, yaitu diadili oleh konsul mereka sendiri. Dalam <b>Perang Candu Kedua</b> (${M.OPIUM_WARS[1].from}–${M.OPIUM_WARS[1].to}) Inggris dan Prancis memaksa dibukanya lebih banyak pelabuhan dan pedalaman, melegalkan perdagangan candu, dan membakar Istana Musim Panas kaisar. Orang Tionghoa menyebutnya <b>perjanjian tidak setara</b>.</p>
      <p>Dilemahkan oleh perang-perang itu dan oleh Pemberontakan Taiping (1850–1864), Tiongkok kehilangan Taiwan kepada Jepang (1895); pada 1898 negara-negara besar membagi <b>lingkup pengaruh</b>, wilayah tempat masing-masing mengklaim hak istimewa atas rel kereta, tambang, dan perdagangan. Amerika Serikat, yang tak punya lingkup, meminta “Pintu Terbuka” bagi semua (1899).</p>
      <p><b>Amerika Latin.</b> Negara-negara Amerika Latin yang merdeka menyambut modal asing. Investor Inggris membangun dan memiliki sebagian besar rel kereta, pelabuhan, dan utilitas Argentina, serta meminjamkan uang kepada pemerintahnya; daging sapi, gandum, dan nitrat keluar, barang manufaktur dan batu bara masuk. Inggris tidak punya koloni di sana, tetapi bank dan pedagangnya sangat berpengaruh, sebuah “imperium tidak resmi.” Pada 1900 perusahaan AS, seperti United Fruit, mulai memimpin di Amerika Tengah dan Karibia.</p>
      <p><b>Utang sebagai pengungkit.</b> Mesir meminjam banyak untuk modernisasi dan membangun Terusan Suez; pada ${M.SUEZ.shares} penguasanya menjual saham terusan itu kepada Inggris, dan sejak ${M.SUEZ.egyptDebt} pejabat Inggris dan Prancis mengelola keuangannya. Pemberontakan nasionalis berujung pada pendudukan Inggris pada 1882.</p>
      <p>Gambar ini adalah Tiongkok, ${M.CHINA.from}–${M.CHINA.to}: jalur candu dari Kalkuta dan peti-petinya (${red('red')}, satu per seribu) menumpuk di Kanton hingga ${M.LIN.y}, perak mengalir kembali, pelabuhan perjanjian bermunculan, dan lingkup pengaruh sekitar 1898 (${red('red')} Inggris, ${blue('blue')} Prancis, abu-abu Jerman, Rusia, dan Jepang).</p>`,
    cam: { target: [ST.china - 0.6, 0, -0.6], az: 0, el: 64, dist: 68 }, lit: 'opium', look: {}, scene: 'china',
    fig: "Tiongkok dan kekuatan-kekuatan besar, 1800–1900",
  },
  {
    kicker: '6.6', title: "Sebab migrasi di dunia yang saling terhubung", sub: "pekerjaan, tanah, kelaparan, dan kontrak",
    body: `
      <p class="lede">Lebih banyak orang berpindah lebih jauh antara 1846 dan 1940 daripada sebelumnya. Kebanyakan pergi mencari pekerjaan atau tanah; banyak yang terdorong oleh kelaparan, kemiskinan, atau persekusi; dan banyak yang pergi dengan kontrak yang mengikat mereka bertahun-tahun.</p>
      <p><b>Lebih banyak orang.</b> Penduduk dunia tumbuh dari sekitar ${M.WORLDPOP[0][1]} miliar pada ${M.WORLDPOP[0][0]} menjadi sekitar ${M.WORLDPOP[1][1]} miliar pada ${M.WORLDPOP[1][0]}, ketika pertanian membaik, tanaman baru menyebar, dan kemudian obat-obatan dan sanitasi menurunkan angka kematian. Kota-kota yang mengindustri menarik orang dari pedesaan, dan negara yang penduduknya lebih banyak daripada tanahnya mengirim mereka ke luar negeri.</p>
      <p><b>Migrasi bebas.</b> Kapal uap dan rel kereta membuat perjalanan lebih murah, cepat, dan aman. Orang Eropa, dari Irlandia, Jerman, Italia, Skandinavia, Polandia, dan Kekaisaran Rusia, menyeberang ke Amerika Serikat, Kanada, Argentina, dan Brasil; orang Tionghoa pergi ke Asia Tenggara, dan ke California setelah demam emas 1849; orang Jepang ke Hawaii dan benua Amerika. Kelaparan kentang Irlandia (1845–1852) menewaskan sekitar ${M.IRELAND.died} juta orang dan mendorong sekitar ${M.IRELAND.left} juta orang atau lebih ke luar negeri: sensus mencatat ${n(M.IRELAND.c1841)} orang pada 1841 dan ${n(M.IRELAND.c1851)} pada 1851.</p>
      <p><b>Kerja paksa dan semi-paksa.</b> Ekonomi global baru masih bertumpu pada kerja tidak bebas. Inggris menghapus perbudakan di imperiumnya pada 1833, tetapi perbudakan bertahan di Kuba hingga 1886 dan di Brasil hingga 1888. Perkebunan mengganti budak dengan <b>buruh kontrak</b>, terikat kontrak untuk bekerja bertahun-tahun, sering lima tahun, dengan imbalan ongkos jalan dan upah: sekitar ${M.INDIAN_INDENTURED} juta orang India pergi ke Mauritius, Karibia, Natal, dan Fiji (${M.BOUND[0].y0}–${M.BOUND[0].y1}); sekitar ${n(M.CUBA_CHINESE)} buruh kontrak Tiongkok pergi ke Kuba dan sekitar ${n(M.PERU_CHINESE)} ke Peru, tempat banyak dari mereka menggali guano. Inggris mengirim sekitar ${n(M.CONVICTS)} narapidana ke Australia (${M.BOUND[2].y0}–${M.BOUND[2].y1}).</p>
      <table class="data">
        <tr><th>Sirkuit McKeown, ${M.MCKEOWN.from}–${M.MCKEOWN.to}</th><th>juta</th></tr>
        ${M.CIRCUITS.map(c => `<tr><td>${c.name}</td><td>${c.lo}–${c.hi}</td></tr>`).join('')}
      </table>
      <p>(Perkiraan Adam McKeown, 2004. Arus Atlantik yang terkenal, tetapi dua arus Asia nyaris sama besar.)</p>
      <p>Gambar ini menggambar sirkuit satu per satu, ${red('red')} orang Eropa ke benua Amerika, ${blue('blue')} orang India dan Tiongkok selatan ke Asia Tenggara dan tepi Samudra Hindia, abu-abu orang Asia timur laut dan Rusia ke Manchuria, Siberia, dan Asia Tengah, lalu jalur-jalur terikat dengan warna hitam.</p>`,
    cam: { target: [ST.mig, 0, 0.4], az: 0, el: 76, dist: 72 }, lit: 'atl', look: { res: 0, eff: 0 }, scene: 'mig',
    fig: "Migrasi besar-besaran",
  },
  {
    kicker: '6.7', title: "Dampak migrasi", sub: "kantong permukiman, peran baru, dan nativisme",
    body: `
      <p class="lede">Migrasi mengubah tempat yang ditinggalkan orang, tempat yang dituju, dan para migran itu sendiri.</p>
      <p><b>Siapa yang pergi, siapa yang tinggal.</b> Kebanyakan migran jarak jauh adalah laki-laki muda. Di tempat mereka pergi dalam jumlah besar, perempuan di kampung mengambil peran baru, mengelola ladang dan rumah tangga, dan keluarga bergantung pada <b>remitansi</b>, uang kiriman ke rumah. Banyak migran berniat pulang, dan banyak yang pulang; orang Tionghoa dan Italia khususnya bolak-balik.</p>
      <p><b>Kantong etnis.</b> Para migran sering menetap bersama, menjaga bahasa, makanan, agama, dan perkumpulan mereka, dan membantu pendatang baru mencari kerja: komunitas Tionghoa di Asia Tenggara, Karibia, Amerika Selatan, dan Amerika Utara (Pecinan San Francisco); orang India di Afrika timur dan selatan, Karibia, dan Asia Tenggara; orang Irlandia di Boston dan New York; orang Italia di Buenos Aires. Kantong-kantong itu membawa budaya: pura Hindu di Trinidad, perkumpulan Tionghoa di Singapura, kata-kata Italia dalam bahasa Spanyol Buenos Aires.</p>
      <p><b>Masyarakat penerima tidak selalu menyambut.</b> Para migran disalahkan atas upah rendah dan penyakit, dan gagasan ras mengeraskan permusuhan itu. Amerika Serikat mengesahkan <b>Undang-Undang Pengucilan Orang Tionghoa</b> (${M.LIMITS[0].y}), undang-undang AS pertama yang melarang imigran berdasarkan kebangsaan; Kanada memungut pajak kepala dari imigran Tionghoa (1885); pemerintah federal baru Australia mengesahkan Undang-Undang Pembatasan Imigrasi (${M.LIMITS[1].y}), awal kebijakan <b>Australia Putih</b>. Jepang dan Amerika Serikat membatasi migrasi Jepang lewat “Persetujuan Para Gentleman” (1907).</p>
      <table class="data">
        <tr><th>kantong</th><th>sejak sekitar</th></tr>
        ${M.ENCLAVES.map(p => `<tr><td>${p.name}</td><td>${p.y}</td></tr>`).join('')}
      </table>
      <p>Gambar ini: jalur-jalur memudar; pin ${red('red')} muncul di kantong-kantong saat tumbuh, pin ${blue('blue')} di tempat masyarakat penerima menutup pintu bagi migran, ${M.EFF.from}–${M.EFF.to}.</p>`,
    cam: { target: [ST.mig, 0, 0.4], az: 0, el: 74, dist: 70 }, lit: 'enclaves', look: { res: 0, eff: 1 }, scene: 'eff',
    fig: "Kantong permukiman dan pembatasan",
  },
  {
    kicker: '6.8', title: "Sebab-akibat pada zaman imperial", sub: "industri, imperium, dan migrasi",
    body: `
      <p class="lede">Sebab-akibat berarti menjelaskan mengapa sesuatu terjadi, membedakan sebab utama dari sebab sekunder, dan mengikuti sebuah akibat sampai akibat-akibatnya sendiri. Unit 6 adalah satu rantai panjang, dengan cabang-cabangnya.</p>
      <table class="data">
        <tr><th>sebab</th><th>akibat</th></tr>
        <tr><td>industrialisasi: pabrik, uap, permintaan baru</td><td>pencarian bahan mentah, pasar, dan tempat investasi di luar negeri</td></tr>
        <tr><td>pencarian itu, nasionalisme dan persaingan, dibenarkan oleh Darwinisme Sosial dan misi peradaban</td><td>imperium baru di Afrika, Asia, dan Pasifik; pemerintahan yang lebih ketat atas koloni lama</td></tr>
        <tr><td>kapal uap, kina, senapan Maxim, telegraf</td><td>penaklukan yang cepat dan murah bagi para penakluk</td></tr>
        <tr><td>penaklukan, pencaplokan, pajak baru, dan tuntutan tenaga kerja</td><td>perlawanan: pemberontakan, negara baru, gerakan milenarian, nasionalisme</td></tr>
        <tr><td>permintaan industri dan modal asing</td><td>ekonomi ekspor; imperialisme ekonomi di Tiongkok dan Amerika Latin</td></tr>
        <tr><td>pertumbuhan penduduk, kelaparan, berakhirnya perbudakan, kebutuhan perkebunan akan tenaga kerja</td><td>migrasi massal, bebas dan dengan kontrak</td></tr>
        <tr><td>migrasi massal</td><td>kantong etnis, remitansi, dan undang-undang pengucilan</td></tr>
      </table>
      <p><b>Kesinambungan dan perubahan.</b> Imperium, kerja paksa, dan perdagangan jarak jauh bukan hal baru (Unit 4 dan 5). Yang baru adalah skala dan penggeraknya: permintaan industri, senjata industri, dan gagasan tentang ras. Sebagian akibatnya bertahan lama setelah imperium berakhir: perbatasan yang digambar di Berlin, ekonomi yang dibangun di sekitar satu ekspor, dan diaspora dari Trinidad sampai Singapura.</p>
      <p><b>Membandingkan.</b> Sebagian besar Afrika ditaklukkan sepenuhnya dalam tiga puluh tahun; Tiongkok mempertahankan pemerintahannya tetapi kehilangan kendali atas perdagangan, tarif, dan pelabuhannya; Jepang menghindari kedua nasib itu dengan mengindustri dan sendiri menjadi imperium. Perbedaannya sebagian terletak pada waktu dan sebagian pada kekuatan tiap negara ketika negara-negara industri tiba.</p>
      <p>Gambar ini adalah zaman itu pada satu garis: setiap peristiwa naik pada tahunnya di barisnya, ${red('red')} industri dan perdagangan, ${blue('blue')} imperium dan perlawanan, abu-abu manusia yang berpindah, dan busur-busur menghubungkan sebab dengan akibatnya.</p>`,
    cam: { target: [ST.cause - 1.2, 0.6, -3.4], az: 0, el: 58, dist: 92 }, lit: 'causes', look: {}, scene: 'cause',
    fig: "Zaman imperial pada satu garis",
  },
];

const latest = (pow, s, res = 0) => { const y = M.afrYear(s.c, res), r = M.afrLatest(pow, y); return [['year', `${Math.round(y)}`], ['latest', r ? `${r.name} (${r.d0})` : '—']]; };
const exp = k => M.EXPORTS.find(e => e.key === k);

export const PLATES = {
  britain: { text: "Imperium Inggris di Afrika: Mesir (diduduki 1882) dan Sudan, Afrika Timur, Tanjung dan republik Boer (direbut dalam perang 1899–1902), Rhodesia, serta Nigeria, Pantai Emas, Sierra Leone, dan Gambia di barat.", facts: s => latest('br', s) },
  france: { text: "Milik Prancis: Aljazair (sejak 1830), Tunisia dan Maroko; Afrika Barat Prancis dan Afrika Khatulistiwa, dikelola dari Dakar dan Brazzaville; Madagaskar (1896).", facts: s => latest('fr', s) },
  others: { text: "Kekuatan lain: Negara Bebas Kongo milik Leopold II (milik Belgia sejak 1908); Togo, Kamerun, Afrika Barat Daya, dan Afrika Timur milik Jerman; Angola, Mozambik, dan Guinea milik Portugal; Eritrea, Somaliland, dan Libya milik Italia; Sahara dan Guinea milik Spanyol.", facts: s => latest('ot', s) },
  independent: { text: "Etiopia dan Liberia, dua negara Afrika yang masih merdeka pada 1914. Liberia didirikan oleh orang Afrika-Amerika yang dibebaskan (merdeka 1847); Etiopia mengalahkan Italia di Adwa pada 1896.", facts: () => [['Adwa', "1 Maret 1896"], ["Liberia", "merdeka 1847"]] },
  colonized: { text: "Setiap petak di bawah kekuasaan Eropa, siapa pun yang memegangnya.", facts: s => [['year', `${Math.round(M.afrYear(s.c, 1))}`]] },
  kept: { text: "Negara-negara yang mempertahankan kemerdekaan. Etiopia memenangkannya dalam pertempuran; Liberia mempertahankannya, meski kehilangan tanah perbatasan kepada Inggris dan Prancis.", facts: () => [["Etiopia", "Menelik II"], ["Liberia", "Monrovia"]] },
  afrplaces: { text: "Terusan Suez (1869), yang membuat Mesir vital bagi Inggris; berlian Kimberley (1871); Adwa (1896); Fashoda (1898), tempat ekspedisi Inggris dan Prancis bertemu di Sungai Nil dan Prancis mundur.", facts: s => { const e = M.afrEvent(M.afrYear(s.c)); return [['latest', e ? `${e.y}: ${e.text}` : '—']]; } },
  resistance: { text: "Perlawanan di Afrika: perang langsung, negara yang cukup kuat untuk menang, dan gerakan nubuat keagamaan.", facts: s => { const r = M.resistNow(M.afrYear(s.c, 1)); return r ? [[`${r.y}`, r.name], ['', r.text]] : [['from', `${M.AFR.resFrom}`]]; } },
  econ: { text: "Motif ekonomi: industri memerlukan bahan mentah (kapas, karet, minyak sawit, mineral), pasar untuk barangnya, dan tempat menanam modal.", facts: () => [['in', "kapas, karet, minyak sawit, bijih"], ['out', "kain, rel, mesin"]] },
  ideas: { text: "Motif ideologi: misi dan sekolah, “misi peradaban,” dan klaim Darwinisme Sosial bahwa yang kuat patut memerintah yang lemah.", facts: () => [["Spencer", `“yang terkuat yang bertahan,” ${M.IDEAS.spencer.y}`], ["Kipling", `${M.IDEAS.kipling.what}, ${M.IDEAS.kipling.y}`]] },
  nation: { text: "Nasionalisme dan persaingan: koloni sebagai gengsi, serta pangkalan batu bara dan pangkalan angkatan laut bagi armada bertenaga uap.", facts: () => [['rivals', "Inggris, Prancis, Jerman, Italia, Rusia, AS, Jepang"]] },
  tools: { text: "Sarana, bukan motif: kapal uap, kina melawan malaria, senapan isi dari belakang, dan senapan Maxim membuat penaklukan cepat dan murah bagi para penakluk.", facts: () => [["kina diisolasi", `${M.IDEAS.quinine}`], ["senapan Maxim", `${M.IDEAS.maxim}`]] },
  share: { text: "Tanah yang diduduki atau dikuasai orang Eropa dan keturunannya, persen dari luas daratan dunia (angka Fieldhouse, dikutip Headrick). Benua Amerika dihitung, sebagai tanah yang dihuni orang Eropa.", facts: () => M.LANDSHARE.map(([y, p]) => [`${y}`, `${p}%`]) },
  britishasia: { text: "India Inggris, dicaplok sepotong demi sepotong oleh Perusahaan Hindia Timur sejak 1757 dan diperintah Mahkota sejak 1858; Ceylon, Burma, Malaya, Singapura, dan Kalimantan utara.", facts: s => { const e = M.asiaEvent(M.asiaYear(s.c)); return [['year', `${Math.round(M.asiaYear(s.c))}`], ['latest', e ? `${e.y}: ${e.text}` : '—']]; } },
  indochina: { text: "Indochina Prancis: Cochinchina (1862), Kamboja (1863), Annam dan Tonkin (1883–1885), disatukan sebagai uni pada 1887; Laos ditambahkan pada 1893.", facts: () => [["Saigon", '1859'], ['union', '1887'], ["Laos", '1893']] },
  otherasia: { text: "Hindia Belanda (Jawa sejak 1830, pulau-pulau luar hingga 1908); Asia Tengah Rusia (1850-an–1880-an) dan Amur (1858–1860); Taiwan milik Jepang (1895) dan Korea (1910); Filipina milik Amerika (1898).", facts: () => [["Perang Jawa", '1825–1830'], ["Tashkent", '1865'], ['Taiwan', '1895'], ["Korea", '1910']] },
  iberian: { text: "Imperium lama: Filipina milik Spanyol (sejak 1571), lepas ke Amerika Serikat pada 1898, dan Timor milik Portugal.", facts: () => [["Manila", '1571–1898']] },
  asiaplaces: { text: "Plassey (1757), Singapura (1819), Hong Kong (1842), Meerut, tempat pemberontakan 1857 bermula, Saigon (1859), Tashkent (1865), Seoul (1910).", facts: s => [['year', `${Math.round(M.asiaYear(s.c))}`]] },
  exports: { text: "Ekonomi ekspor: wilayah yang mengkhususkan diri memproduksi massal satu atau dua bahan mentah untuk negara industri, dan membeli barang jadi dengan labanya.", facts: s => { const e = M.exportNow(s.c); return e ? [[e.name, e.where]] : [['now', "barang jadi kembali"]]; } },
  core: { text: "Inti industri: Inggris, Eropa barat, dan Amerika Serikat bagian utara, tempat pabrik-pabrik berada.", facts: () => [["Britania Raya, 1880", `${M.mfgAt('uk', 1880)}% manufaktur dunia`], ["AS, 1900", `${M.mfgAt('us', 1900)}%`]] },
  goods: { text: "Barang jadi kembali: kain buatan mesin, rel dan lokomotif, mesin dan senjata.", facts: () => [["India, 1750", `${M.mfgAt('india', 1750)}% manufaktur dunia`], ["India, 1900", `${M.mfgAt('india', 1900)}%`]] },
  ...Object.fromEntries(['cotton', 'rubber', 'palm', 'sugar', 'wheat', 'guano', 'minerals'].map(k => [k, { text: `${exp(k).name[0].toUpperCase() + exp(k).name.slice(1)}: dari ${exp(k).where}.`, facts: () => [['from', exp(k).where]] }])),
  yangtze: { text: "Lingkup pengaruh Inggris, sekitar 1898: lembah Sungai Yangtze, wilayah terkaya Tiongkok, dengan Hong Kong beserta Wilayah Baru dan Weihaiwei.", facts: () => [['from', '1898']] },
  frsphere: { text: "Lingkup Prancis: provinsi-provinsi selatan di sebelah Indochina, dan pelabuhan sewaan Guangzhouwan.", facts: () => [['from', '1897–1898']] },
  otsphere: { text: "Shandong milik Jerman (Qingdao disewa 1898), Manchuria milik Rusia (Port Arthur disewa 1898), Fujian milik Jepang; dan Taiwan, koloni Jepang sejak 1895.", facts: () => [['Taiwan', '1895'], ['spheres', '1898']] },
  opium: { text: "Jalur candu: ditanam di bawah monopoli Perusahaan Hindia Timur di Bengal, dilelang di Kalkuta, diselundupkan ke Tiongkok oleh pedagang swasta.", facts: s => { const y = M.chinaYear(s.c), o = M.opiumAt(y); return [['year', `${Math.round(y)}`], ["peti per tahun", o ? `about ${n(Math.round(o / 500) * 500)}` : "perdagangan legal sejak 1858–1860"]]; } },
  silver: { text: "Perak: dulu mengalir ke Tiongkok untuk membayar teh; pada 1830-an candu membuatnya mengalir keluar, dan harganya dalam koin tembaga naik, merugikan petani yang membayar pajak dengan perak.", facts: () => [['1830s', "perak meninggalkan Tiongkok"]] },
  chests: { text: `Peti candu yang diimpor per tahun, satu peti digambar untuk setiap seribu: sekitar ${n(M.OPIUM[0][1])} pada ${M.OPIUM[0][0]}, ${n(M.OPIUM[1][1])} pada 1820-an, ${n(M.OPIUM[2][1])} pada ${M.OPIUM[2][0]}. Pada ${M.LIN.y} Lin Zexu memusnahkan ${n(M.LIN.chests)}.`, facts: s => { const o = M.opiumAt(M.chinaYear(s.c)); return [['now', o ? `sekitar ${n(Math.round(o / 500) * 500)} per tahun` : "dimusnahkan dan perang, 1839–1842"]]; } },
  ports: { text: "Pelabuhan perjanjian: Guangzhou, Xiamen, Fuzhou, Ningbo, dan Shanghai (1842); Tianjin, Hankou, dan lainnya berdasarkan perjanjian 1858–1860. Orang asing tinggal di sana di bawah hukum mereka sendiri.", facts: s => [['open', `${M.PORTS.filter(p => p.y <= M.chinaYear(s.c)).length} dari ${M.PORTS.length} ditampilkan`]] },
  taiping: { text: "Pemberontakan Taiping (1850–1864), dipimpin Hong Xiuquan, yang yakin dirinya adik Yesus: mungkin 20 juta orang atau lebih tewas. Ia menguasai Nanjing sejak 1853.", facts: () => [['years', '1850–1864'], ['capital', "Nanjing"]] },
  atl: { text: "Orang Eropa ke benua Amerika: terutama ke Amerika Serikat, dan ke Kanada, Argentina, dan Brasil.", facts: () => [['millions', `${M.CIRCUITS[0].lo}–${M.CIRCUITS[0].hi}`]] },
  south: { text: "Orang India dan Tiongkok selatan ke Asia Tenggara, tepi Samudra Hindia, dan Pasifik Selatan: ke tambang, perkebunan, dan pelabuhan.", facts: () => [['millions', `${M.CIRCUITS[1].lo}–${M.CIRCUITS[1].hi}`]] },
  north: { text: "Orang Asia timur laut dan Rusia ke Manchuria, Siberia, dan Asia Tengah, sering lewat rel kereta baru.", facts: () => [['millions', `${M.CIRCUITS[2].lo}–${M.CIRCUITS[2].hi}`]] },
  bound: { text: "Buruh terikat: orang India yang dikontrak, buruh kontrak Tiongkok, narapidana Inggris.", facts: () => M.BOUND.map(b => [b.name, `ke ${b.to}, ${b.y0}–${b.y1}`]) },
  enclaves: { text: "Kantong etnis: lingkungan dan komunitas tempat para migran mempertahankan bahasa, makanan, iman, dan perkumpulan mereka.", facts: () => M.ENCLAVES.map(p => [p.name, `sejak sekitar ${p.y}`]) },
  limits: { text: "Pembatasan oleh masyarakat penerima: Undang-Undang Pengucilan Orang Tionghoa di AS (1882) dan kebijakan Australia Putih (1901).", facts: () => M.LIMITS.map(p => [p.name, `${p.y}`]) },
  line: { text: `Zaman imperial pada satu garis, ${M.CAUSE.from}–${M.CAUSE.to}.`, facts: s => [['year', `${Math.floor(M.causeYear(s.c))}`]] },
  row0: { text: "Industri dan perdagangan: mesin uap, kanal, kapal berpendingin, pelabuhan perjanjian.", facts: () => M.EVENTS.filter(e => e.row === 0).map(e => [`${e.y}`, e.name]) },
  row1: { text: "Imperium dan perlawanan: penaklukan, konferensi, dan jawaban atasnya.", facts: () => M.EVENTS.filter(e => e.row === 1).map(e => [`${e.y}`, e.name]) },
  row2: { text: "Manusia yang berpindah: narapidana, buruh kontrak, pengungsi kelaparan, dan hukum yang menutup pintu bagi mereka.", facts: () => M.EVENTS.filter(e => e.row === 2).map(e => [`${e.y}`, e.name]) },
  causes: { text: "Setiap busur menghubungkan sebab dengan akibatnya: Plassey ke Perang Candu dan pemberontakan 1857, pemberontakan ke Raj, Perang Candu ke pelabuhan perjanjian dan lingkup pengaruh, mesin uap ke Suez dan kapal berpendingin, Suez ke Konferensi Berlin dan Adwa.", facts: () => M.EVENTS.filter(e => e.cause >= 0).map(e => [M.EVENTS[e.cause].name, e.name]) },
};
