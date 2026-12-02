// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number the figure also uses comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const ev = s => M.EVENTS.find(e => e.short === s).y;
const nat = k => M.NATIONS.find(r => r.key === k);
const n = x => x.toLocaleString('en-US');
const S = M.SHARE, Y = M.SHARE_YEARS, F = M.FINANCE, L = M.LABOR, T = M.TEXTILE, R = M.FIRSTS;
const sh = (k, y) => `${M.shareCol(k, y)}%`;
const red = t => `<span style="color:var(--red)">${t}</span>`, blue = t => `<span style="color:var(--blue)">${t}</span>`;

export const PAGES = [
  {
    kicker: "Unit 5", title: "Revolusi", sub: "sekitar 1750–1900",
    body: `
      <p class="lede">Antara ${M.PERIOD.from} dan ${M.PERIOD.to}, dua jenis revolusi membentuk ulang dunia. Revolusi politik, yang dipicu Pencerahan, menjatuhkan raja-raja dan kekaisaran di seberang Atlantik serta menyebarkan gagasan baru tentang hak, kebangsaan, dan pemerintahan oleh rakyat. Revolusi Industri, yang dimulai di Inggris, memanfaatkan batu bara dan uap untuk membuat barang di pabrik, dan menggeser kekayaan serta kekuasaan ke negara-negara yang berindustri.</p>
      <p>Unit ini punya tiga gagasan besar. Pertama, <b>pemikiran Pencerahan</b> menantang wibawa raja dan gereja serta mengilhami revolusi, nasionalisme, dan gerakan untuk memperluas hak. Kedua, <b>industrialisasi</b>, yang dimungkinkan oleh mesin baru dan bahan bakar fosil, menyebar dari Inggris ke Eropa barat, Amerika Serikat, Rusia, dan Jepang, sementara bagian India dan Tiongkok dalam manufaktur dunia menurun. Ketiga, <b>kapitalisme industri mengubah masyarakat</b>: kelas-kelas baru, kota-kota baru, ideologi baru seperti sosialisme, serta reformasi dan perlawanan sebagai tanggapannya.</p>
      <p>Pada ${M.PERIOD.from}, hampir seluruh benua Amerika diperintah dari Eropa. Pada ${M.PERIOD.to}, hampir semuanya merdeka, dan Italia serta Jerman, yang terpecah selama berabad-abad, telah menjadi negara tunggal. Pada tahun-tahun yang sama, kereta api, kapal uap, dan telegraf pertama menyatukan dunia ke dalam satu ekonomi yang dikendalikan segelintir negara industri.</p>
      <p>Gambar ini memperlihatkan dunia Atlantik selama masa itu, tahun demi tahun: ${red('red')} negara-negara baru saat masing-masing meraih kemerdekaan atau bersatu (juga Prancis selama menjadi revolusi, ${M.FRANCE_REV[0]}–${M.FRANCE_REV[1]}), ${blue('blue')} koloni yang masih diperintah dari Eropa, abu-abu tanah air kekaisaran.</p>
      <table class="data">
        <tr><th>topik</th><th></th></tr>
        <tr><td>5.1</td><td>Pencerahan</td></tr>
        <tr><td>5.2</td><td>Nasionalisme dan revolusi, 1750–1900</td></tr>
        <tr><td>5.3</td><td>Revolusi Industri dimulai</td></tr>
        <tr><td>5.4</td><td>Industrialisasi menyebar, 1750–1900</td></tr>
        <tr><td>5.5</td><td>Teknologi Zaman Industri</td></tr>
        <tr><td>5.6</td><td>Industrialisasi: peran pemerintah, 1750–1900</td></tr>
        <tr><td>5.7</td><td>Perkembangan dan inovasi ekonomi di Zaman Industri</td></tr>
        <tr><td>5.8</td><td>Reaksi terhadap ekonomi industri, 1750–1900</td></tr>
        <tr><td>5.9</td><td>Masyarakat dan Zaman Industri</td></tr>
        <tr><td>5.10</td><td>Kesinambungan dan perubahan di Zaman Industri</td></tr>
      </table>
      <p>Unit 5 membentuk sekitar ${M.PERIOD.examShare} dari ujian AP.</p>`,
    cam: { target: [ST.atl - 0.5, 0, 0.8], az: 0, el: 66, dist: 76 }, lit: 'nations', look: { rev: 0 }, scene: 'atl',
    fig: "Dunia Atlantik, 1750–1900",
  },
  {
    kicker: '5.1', title: "Pencerahan", sub: "akal budi diterapkan pada manusia dan kekuasaan",
    body: `
      <p class="lede">Pencerahan adalah gerakan intelektual tahun 1600-an dan 1700-an yang menerapkan pada masyarakat manusia metode Revolusi Ilmiah: pengamatan, percobaan, dan akal budi. Jika alam berjalan menurut hukum yang dapat ditemukan akal, mungkin pemerintahan, agama, dan ekonomi pun dapat dinilai dengan akal, bukan dengan tradisi atau wahyu.</p>
      <p>Para pemikir Pencerahan <b>mempertanyakan tempat agama dalam kehidupan publik</b> dan menegaskan <b>akal di atas wahyu</b>. Banyak di antaranya penganut <b>deisme</b>, yang percaya bahwa sang pencipta telah membuat alam semesta lalu membiarkannya berjalan menurut hukum alam. Mereka berkumpul di salon dan kedai kopi, dan menyebarkan gagasan lewat buku, pamflet, serta <i>Encyclopédie</i> besar yang disunting Denis Diderot.</p>
      <table class="data">
        <tr><th>pemikir</th><th>karya</th><th>gagasan</th></tr>
        ${M.BOOKS.map(b => `<tr><td>${b.who}</td><td><i>${b.title}</i> (${b.y})</td><td>${b.idea}</td></tr>`).join('')}
      </table>
      <p><b>John Locke</b> berpendapat bahwa manusia memiliki hak kodrati atas hidup, kebebasan, dan harta, bahwa pemerintahan bertumpu pada <b>persetujuan yang diperintah</b>, dan bahwa rakyat boleh menggulingkan pemerintah yang melanggar hak mereka. <b>Rousseau</b> menempatkan kedaulatan pada rakyat secara keseluruhan: <b>kontrak sosial</b> dan kehendak umum. Bukunya dibuka dengan kalimat: “Manusia dilahirkan bebas, tetapi di mana-mana ia terbelenggu.” <b>Montesquieu</b> mengusulkan pembagian kekuasaan menjadi cabang legislatif, eksekutif, dan yudikatif agar masing-masing saling mengawasi. <b>Voltaire</b> menyerang intoleransi agama dan sensor. <b>Adam Smith</b> menerapkan akal pada ekonomi (5.7).</p>
      <p>Gagasan-gagasan ini langsung masuk ke dokumen-dokumen revolusi. <b>Deklarasi Kemerdekaan</b> (${M.DOCS[0].y}) menyatakan “bahwa semua manusia diciptakan setara, bahwa mereka dianugerahi oleh Penciptanya hak-hak tertentu yang tidak dapat dicabut, di antaranya Hidup, Kebebasan, dan upaya mengejar Kebahagiaan”, yaitu hak kodrati Locke yang dirumuskan kembali. <b>Deklarasi Hak-Hak Manusia dan Warga Negara</b> Prancis (${M.DOCS[1].y}) menyatakan bahwa “manusia dilahirkan dan tetap bebas serta setara dalam hak” dan bahwa hukum adalah “pernyataan kehendak umum”.</p>
      <p><b>Perluasan hak.</b> Gagasan Pencerahan membuat banyak orang mempertanyakan hubungan sosial yang ada, sehingga turut mendorong <b>perluasan hak</b>: hak pilih yang lebih luas, penghapusan perbudakan, dan berakhirnya perbudakan tani. Kaum perempuan menyuarakan tuntutan mereka sendiri: Olympe de Gouges menjawab Hak-Hak Manusia dengan Deklarasi Hak-Hak Perempuan dan Warga Negara Perempuan (1791), dan Mary Wollstonecraft memperjuangkan pendidikan dan kesetaraan bagi perempuan. Perjuangan ini lambat dan tidak merata:</p>
      <table class="data">
        <tr><th>tahun</th><th>perubahan</th></tr>
        ${M.RIGHTS.map(r => `<tr><td>${r.y}</td><td>${r.what}</td></tr>`).join('')}
      </table>
      <p>Gambar ini mengisi sebuah rak seiring berjalannya tahun: setiap buku jatuh ke tempatnya pada tahun terbitnya; buku ${red('red')} adalah yang menjadi landasan deklarasi-deklarasi revolusioner (${blue('blue')}), dan seutas benang menghubungkan masing-masing dengan dokumen yang diilhaminya.</p>`,
    cam: { target: [ST.books + 0.4, 1.6, 0], az: 0, el: 14, dist: 33 }, lit: 'locke', look: { rev: 0 }, scene: 'books',
    fig: "Buku-buku dan deklarasi yang mereka ilhami",
  },
  {
    kicker: '5.2', title: "Nasionalisme dan revolusi pada periode 1750 hingga 1900", sub: "dari dunia Atlantik ke seluruh dunia",
    body: `
      <p class="lede">Gagasan Pencerahan dan ketidakpuasan yang tumbuh terhadap monarki serta kekuasaan imperial memicu gelombang revolusi di sekitar Atlantik. Pada saat yang sama, <b>nasionalisme</b>, rasa memiliki terhadap suatu bangsa yang ditentukan oleh bahasa, agama, adat, dan wilayah yang sama, menjadi salah satu kekuatan terkuat dalam politik.</p>
      <p><b>Revolusi Amerika</b> (1775–1783). Inggris memajaki tiga belas koloninya untuk membiayai Perang Tujuh Tahun; para kolonis, yang tidak diberi perwakilan di Parlemen, melawan. Deklarasi Kemerdekaan (${ev("Kemerdekaan")}) membenarkan pemberontakan atas dasar hak kodrati; kemerdekaan diraih pada ${nat('us').d1}, dan Konstitusi 1787 mendirikan <b>republik demokratis</b> dengan pemisahan kekuasaan.</p>
      <p><b>Revolusi Prancis</b> (sejak ${ev("Revolusi Prancis")}). Monarki yang bangkrut memanggil Dewan Perwakilan Tiga Golongan (Estates-General); Golongan Ketiga, rakyat jelata, menyatakan diri sebagai Majelis Nasional. Massa menyerbu Bastille pada 14 Juli ${ev("Revolusi Prancis")}; Majelis menghapus hak-hak istimewa feodal dan menerbitkan Deklarasi Hak-Hak Manusia. Prancis menjadi republik pada 1792 dan menghukum mati Louis XVI pada 1793; kaum Jakobin yang radikal memerintah lewat Teror (1793–1794). <b>Napoleon Bonaparte</b> merebut kekuasaan pada 1799 dan menobatkan dirinya sebagai kaisar pada ${M.FRANCE_REV[1]}. Penaklukannya menyebarkan kesetaraan hukum hasil revolusi (Kode Napoleon) ke seluruh Eropa, sekaligus membangkitkan nasionalisme yang menentang kekuasaan Prancis.</p>
      <p><b>Revolusi Haiti</b> (${ev('Saint-Domingue')}–${ev('Haiti')}). Saint-Domingue, koloni terkaya Prancis, dihuni sekitar ${n(M.SAINT_DOMINGUE.enslaved)} orang yang diperbudak dan hanya sekitar ${n(M.SAINT_DOMINGUE.white)} orang kulit putih (perkiraan beragam). Orang-orang yang diperbudak memberontak pada ${ev('Saint-Domingue')}; di bawah <b>Toussaint Louverture</b>, mantan budak, mereka memperoleh kebebasan, dan setelah Napoleon berusaha memulihkan perbudakan, Jean-Jacques Dessalines memproklamasikan kemerdekaan <b>Haiti</b> pada ${ev('Haiti')}: satu-satunya pemberontakan budak yang berhasil mendirikan sebuah negara.</p>
      <p><b>Kemerdekaan Amerika Latin</b> (1810–1826). Invasi Napoleon ke Spanyol pada 1808 melemahkan wibawa kerajaan. <b>Kaum kreol</b> (criollos), orang kulit putih kelahiran Amerika yang dilarang menduduki jabatan tertinggi yang dipegang para peninsulares, memimpin gerakan-gerakan itu. <b>Simón Bolívar</b> membebaskan Amerika Selatan bagian utara (dalam pengasingan ia menulis Surat Jamaika, ${M.REVS.find(r => r.name === 'Kingston').y}, yang memaparkan alasan bagi kemerdekaan dan republik); <b>José de San Martín</b> menyeberangi Pegunungan Andes untuk membebaskan Chili (${nat('chile').d1}) dan Peru; pertempuran <b>Ayacucho</b> (${ev("Ayacucho")}) mengakhiri kekuasaan Spanyol di Amerika Selatan. Di Meksiko, pastor <b>Miguel Hidalgo</b> menyerukan kaum miskin untuk memberontak pada ${ev("Hidalgo")}; kemerdekaan datang pada ${nat('mexico').d1}. <b>Brasil</b> berpisah dari Portugal nyaris tanpa kekerasan pada ${nat('brazil').d0} di bawah Pedro I. Kemerdekaan sebagian besar membuat elite kreol tetap berkuasa. Sebelum semua itu, pemberontakan Andes oleh <b>Túpac Amaru II</b> (1780–1781), seorang mestizo yang mengaku keturunan Inka, telah menantang kekuasaan Spanyol dan dihancurkan.</p>
      <p><b>Nasionalisme dan penyatuan.</b> Kaum nasionalis mengaitkan suatu bangsa dengan batas-batas negara, dan sebagian berusaha menyatukan wilayah yang terpecah. Di Italia, perdana menteri Piedmont-Sardinia, <b>Camillo di Cavour</b>, memakai diplomasi dan perang, dan pasukan sukarelawan <b>Giuseppe Garibaldi</b> merebut wilayah selatan; Kerajaan Italia diproklamasikan pada ${ev('Italy')} dan merebut Roma pada 1870. Di Jerman, <b>Otto von Bismarck</b> dari Prusia menjalankan <b>Realpolitik</b>, politik kekuasaan, dan memenangi tiga perang singkat (Denmark 1864, Austria 1866, Prancis 1870–1871); Kekaisaran Jerman diproklamasikan pada ${ev('Germany')}. Di tempat lain nasionalisme menantang kekaisaran: Yunani melepaskan diri dari Utsmaniyah (${nat('greece').d0}–${nat('greece').d1}); di Filipina, <b>Gerakan Propaganda</b> José Rizal menuntut reformasi dari Spanyol pada 1880-an dan 1890-an, dan revolusi menyusul pada 1896.</p>
      <p><b>Ideologi baru.</b> Ketidakpuasan terhadap monarki mendorong <b>demokrasi</b> dan <b>liberalisme</b>: konstitusi, majelis terpilih, hak individu, dan pasar bebas. Pada ${ev("Eropa bergolak")} revolusi melanda Eropa; sebagian besar dikalahkan, tetapi revolusi itu menyebarkan tuntutan akan konstitusi dan persatuan bangsa.</p>
      <p>Gambar ini adalah peta Atlantik yang sama dengan revolusi sebagai penanda, masing-masing muncul pada tahunnya.</p>`,
    cam: { target: [ST.atl + 0.5, 0, 0.8], az: 0, el: 62, dist: 74 }, lit: 'revs', look: { rev: 1 }, scene: 'revs',
    fig: "Zaman revolusi",
  },
  {
    kicker: '5.3', title: "Revolusi Industri dimulai", sub: "batu bara, uap, dan pabrik",
    body: `
      <p class="lede">Revolusi Industri adalah peralihan dari pembuatan barang dengan tangan di rumah atau bengkel menjadi pembuatan dengan mesin di pabrik, yang mula-mula digerakkan air lalu uap dari batu bara. Revolusi ini dimulai di Inggris pada paruh kedua tahun 1700-an.</p>
      <p><b>Mengapa Inggris lebih dulu?</b> Beberapa faktor bertemu sekaligus:</p>
      <table class="data">
        <tr><th>faktor</th><th>di Inggris</th></tr>
        <tr><td>batu bara dan besi</td><td>endapan besar, berdekatan satu sama lain dan dekat air</td></tr>
        <tr><td>sungai, kanal, dan pelabuhan</td><td>angkutan murah; pulau dengan garis pantai yang panjang</td></tr>
        <tr><td>perbaikan pertanian</td><td>pemagaran lahan (enclosure), tanaman baru, dan rotasi tanaman memberi makan lebih banyak orang dengan lebih sedikit petani</td></tr>
        <tr><td>urbanisasi dan tenaga kerja</td><td>penduduk yang bertambah, banyak di antaranya terusir dari tanah, bekerja dengan upah</td></tr>
        <tr><td>modal dan hukum</td><td>bank, laba para pedagang, serta perlindungan hukum atas hak milik pribadi dan paten</td></tr>
        <tr><td>kekaisaran dan perdagangan</td><td>akses ke sumber daya (kapas, gula) dan pasar di luar negeri</td></tr>
      </table>
      <p><b>Proto-industrialisasi</b> datang lebih dulu: dalam sistem “putting-out”, pedagang memasok wol atau kapas mentah kepada keluarga pedesaan yang memintal dan menenun di rumah. Penemuan-penemuan kemudian memindahkan pekerjaan tekstil ke pabrik. Spinning jenny James Hargreaves (sekitar ${T.jenny}), water frame Richard Arkwright (${T.waterFrame}), dan mule Samuel Crompton (${T.mule}) memintal benang; alat tenun mesin Edmund Cartwright (${T.powerLoom}) menenunnya. Pabrik bertenaga air Arkwright di Cromford (${T.cromford}) sering disebut <b>pabrik</b> modern pertama. <b>Sistem pabrik</b> memusatkan produksi di satu tempat dan membagi pekerjaan menjadi tugas-tugas kecil yang berulang: <b>spesialisasi tenaga kerja</b>.</p>
      <p><b>Uap dan bahan bakar fosil.</b> Mesin Thomas Newcomen (${M.ENGINE.newcomen}) memompa air dari tambang tetapi boros bahan bakar. <b>James Watt</b> menambahkan <b>kondensor terpisah</b> (dipatenkan ${M.ENGINE.watt}) dan, bersama Matthew Boulton, gerak putar yang dapat menggerakkan mesin apa pun (${M.ENGINE.rotary}). Mesin uap membebaskan pabrik dari sungai. Batu bara memanaskan mesin dan, setelah dilebur menjadi kokas (Abraham Darby, ${T.darby}), menghasilkan besi murah. Kelak <b>mesin pembakaran dalam</b> (milik Nikolaus Otto, ${ev("Mesin Otto")}) membakar minyak. <b>Revolusi bahan bakar fosil</b> sangat menambah energi yang tersedia bagi masyarakat manusia: energi yang tersimpan selama jutaan tahun, bukan lagi otot, angin, air, dan kayu.</p>
      <table class="data">
        <tr><th>tahun</th>${M.COAL.map(r => `<th>${r[0]}</th>`).join('')}</tr>
        <tr><td>Batu bara Inggris, juta ton (sekitar)</td>${M.COAL.map(r => `<td>${r[1]}</td>`).join('')}</tr>
      </table>
      <p>(Perkiraan sebelum 1854, angka resmi sesudahnya.) Gambar ini memperlihatkan mesin balok Watt yang sedang bekerja: uap (${red('red')}) dari ketel mendorong piston ke bawah lalu ke atas, kondensor dingin (${blue('blue')}) menampung uap bekas, balok berayun dan engkol memutar roda gila, yang menggerakkan pabrik.</p>`,
    cam: { target: [ST.engine + 1.6, 1.9, 0], az: 0, el: 12, dist: 34 }, lit: 'cylinder', look: { rev: 0 }, scene: 'engine',
    fig: "Mesin uap Watt",
  },
  {
    kicker: '5.4', title: "Industrialisasi menyebar pada periode 1750 hingga 1900", sub: "the great divergence (divergensi besar)",
    body: `
      <p class="lede">Dari Inggris, produksi pabrik menyebar pada tahun 1800-an ke bagian lain Eropa barat laut, lalu ke Amerika Serikat, Rusia, dan Jepang. Di mana produksi pabrik tiba, hasil produksi melonjak; di mana tidak, industri lama kehilangan pasarnya.</p>
      <p><b>Belgia</b>, dengan batu bara dan besinya, adalah yang pertama di daratan Eropa yang mengikuti. <b>Prancis</b> berindustri lebih lambat. <b>Negara-negara Jerman</b>, yang bergabung dalam persatuan pabean (Zollverein, 1834) lalu bersatu pada ${ev('Germany')}, menjadi pemimpin Eropa dalam baja, bahan kimia, dan barang listrik pada 1900. Di <b>Amerika Serikat</b>, Samuel Slater menyalin mesin pemintal Inggris dari ingatan (1790), New England dipenuhi pabrik tekstil, dan setelah Perang Saudara, kereta api, baja, dan minyak menjadikannya ekonomi industri terbesar di dunia. <b>Rusia</b> dan <b>Jepang</b> berindustri belakangan dan dengan arahan negara yang kuat (5.6).</p>
      <p><b>Kemunduran di tempat lain.</b> Produksi bertenaga uap di Eropa dan Amerika Serikat turut menyebabkan merosotnya bagian Timur Tengah dan Asia dalam manufaktur dunia. Kapas buatan mesin Inggris dijual lebih murah daripada kain tenun tangan India, yang dulu merupakan pengekspor tekstil terbesar di dunia; India menjadi pemasok kapas mentah dan pasar bagi barang Inggris. Pembuatan kapal di India dan Asia Tenggara, pengolahan besi di India, serta produksi tekstil di India dan Mesir semuanya merosot.</p>
      <table class="data">
        <tr><th>bagian dalam manufaktur dunia, %</th>${Y.map(y => `<th>${y}</th>`).join('')}</tr>
        ${['uk', 'germany', 'france', 'russia', 'usa', 'japan', 'china', 'india'].map(k => `<tr><td>${S[k].name}</td>${S[k].v.map(v => `<td>${v}</td>`).join('')}</tr>`).join('')}
        <tr><td>Eropa (seluruhnya, termasuk Rusia)</td>${M.SHARE_EUROPE.map(v => `<td>${v}</td>`).join('')}</tr>
      </table>
      <p>(Perkiraan Paul Bairoch, sebagaimana ditabulasikan oleh Paul Kennedy. Angka Asia pada masa awal tidak pasti, tetapi setiap perkiraan menunjukkan pergeserannya.) Pada ${Y[0]}, Tiongkok dan India bersama-sama menghasilkan ${(M.shareCol('china', 1750) + M.shareCol('india', 1750)).toFixed(1)}% barang manufaktur dunia dan Inggris ${sh('uk', 1750)}; pada ${Y[5]}, Tiongkok dan India menghasilkan ${(M.shareCol('china', 1900) + M.shareCol('india', 1900)).toFixed(1)}%, Inggris ${sh('uk', 1900)}, dan Amerika Serikat ${sh('usa', 1900)}. Para sejarawan menyebut ini <b>divergensi besar</b> (great divergence) antara Barat yang berindustri dan sisa dunia.</p>
      <p>Gambar ini menaikkan setiap negara menurut bagiannya seiring berjalannya tahun: ${red('red')} Inggris, Eropa barat, dan Amerika Serikat, ${blue('blue')} Tiongkok dan India, abu-abu Rusia dan Jepang.</p>`,
    cam: { target: [ST.world, 0, 0.6], az: 0, el: 46, dist: 96 }, lit: 'uk', look: { net: 0 }, scene: 'world',
    fig: "Bagian dalam manufaktur dunia",
  },
  {
    kicker: '5.5', title: "Teknologi Zaman Industri", sub: "kereta api, kapal uap, dan telegraf",
    body: `
      <p class="lede">Kereta api, kapal uap, dan telegraf memungkinkan penjelajahan, pembangunan, dan komunikasi dengan wilayah pedalaman di seluruh dunia, yang meningkatkan perdagangan dan migrasi. Jarak, bila diukur dengan waktu, mengecil.</p>
      <p><b>Kereta api.</b> <i>Rocket</i> karya George Stephenson memenangi uji coba ${R.rocket}, dan Jalur Kereta Api Liverpool–Manchester (${R.lm}) adalah jalur antarkota pertama yang digerakkan uap. Kereta api membuka benua-benua: jalur pertama India membentang ${R.indiaMiles} mil dari Bombay pada ${R.india}; jalur kereta api transkontinental AS tersambung pada ${R.uspac}; Pasifik Kanada mencapai Samudra Pasifik pada ${R.cpr}; Rusia mulai membangun Trans-Siberia pada ${M.WITTE.transsib}. Kereta membawa bahan mentah ke pelabuhan dan pabrik, barang ke pasar, dan para pemukim ke pedalaman.</p>
      <p><b>Kapal uap.</b> Uap membebaskan kapal dari angin. <i>Great Western</i> menyeberangi Atlantik dalam sekitar ${R.gwDays} hari pada ${R.greatWestern}, kira-kira separuh waktu kapal layar ke arah barat; kapal uap besi dan baja kemudian lebih besar dan lebih cepat lagi. Kapal uap sungai membawa perdagangan dan pasukan menyusuri Sungai Niger, Yangzi, dan Mississippi. <b>Terusan Suez</b> (${R.suez}) memangkas pelayaran dari Inggris ke India sejauh ribuan mil, dan stasiun pengisian batu bara untuk kapal uap menjadi rebutan kekaisaran.</p>
      <p><b>Telegraf</b> mengirim pesan sebagai denyut listrik: jalur Samuel Morse dari Washington ke Baltimore dibuka pada ${R.morse}. Sebuah kabel di bawah Atlantik bekerja sebentar pada ${R.cable1858}; kabel yang awet menyusul pada ${R.cable}, dan pada ${M.ROUTES.find(r => r.key === 'redsea').y} London dapat menghubungi Bombay lewat kabel. Berita, harga, dan pesanan yang dulu memakan waktu berminggu-minggu lewat kapal kini hanya butuh menit atau jam. Telepon (${R.telephone}) menyusul.</p>
      <table class="data">
        <tr><th>tahun</th><th>penghubung</th><th>jenis</th></tr>
        ${M.ROUTES.slice().sort((a, b) => a.y - b.y).map(r => `<tr><td>${r.y}</td><td>${r.name}</td><td>${{ rail: 'railway', cable: "kabel telegraf", steam: "jalur kapal uap" }[r.kind]}</td></tr>`).join('')}
      </table>
      <p>Penemuan lain pada masa itu: <b>proses Bessemer</b> (${ev("Baja Bessemer")}) untuk baja murah, listrik dan tenaga listrik, pewarna dan pupuk kimia, serta mesin pembakaran dalam. Para sejarawan kadang menyebutnya <b>Revolusi Industri Kedua</b>.</p>
      <p>Gambar ini menggambar penghubung-penghubung itu pada tahunnya: ${red('red')} kereta api, ${blue('blue')} kabel telegraf (dengan pesan berjalan di setiap kabel), abu-abu jalur kapal uap.</p>`,
    cam: { target: [ST.world + 0.5, 0, 0.3], az: 0, el: 66, dist: 94 }, lit: 'rt_suez', look: { net: 1 }, scene: 'net',
    fig: "Kereta api, kapal uap, dan kabel",
  },
  {
    kicker: '5.6', title: "Industrialisasi: peran pemerintah dari 1750 hingga 1900", sub: "negara membangun industri",
    body: `
      <p class="lede">Di Inggris dan Amerika Serikat, pengusaha swasta memimpin industrialisasi. Setelah kekuatannya terlihat jelas, sejumlah kecil negara dan pemerintah dengan sengaja berusaha berindustri, dengan uang negara, pabrik negara, dan kereta api buatan negara.</p>
      <p><b>Mesir di bawah Muhammad Ali</b> (memerintah ${M.EGYPT.from}–${M.EGYPT.to}). Gubernur Utsmaniyah di Mesir ini membangun tentara modern dan, untuk memasoknya, <b>pabrik tekstil kapas</b>, gudang senjata, dan galangan kapal milik negara, dengan penasihat Eropa dan dibiayai monopoli negara atas hasil bumi seperti kapas serat panjang. Proyek itu tersendat: perjanjian Inggris–Utsmaniyah ${M.EGYPT.balta} membuka Mesir bagi barang murah Inggris, negara-negara besar memaksanya memperkecil tentaranya pada 1841, dan pabrik-pabriknya merosot. Mesir menjadi pengekspor kapas mentah dengan utang yang menumpuk, dan Inggris menduduki Mesir pada ${M.EGYPT.british}.</p>
      <p><b>Jepang era Meiji.</b> Kedatangan kapal perang AS di bawah Matthew Perry (1853–1854) dan perjanjian-perjanjian yang tidak setara memperlihatkan kelemahan Jepang. Dalam <b>Restorasi Meiji</b> ${M.MEIJI.y}, para pembaru yang memerintah atas nama kaisar berusaha membuat Jepang cukup kuat untuk melawan Barat: “negara kaya, tentara kuat”. Misi Iwakura (${M.MEIJI.iwakura[0]}–${M.MEIJI.iwakura[1]}) mempelajari lembaga-lembaga Barat. Negara menghapus hak istimewa samurai, memberlakukan wajib militer (${M.MEIJI.conscription}), pajak tanah, dan konstitusi (${M.MEIJI.constitution}); negara membangun jalur kereta api Tokyo–Yokohama (${M.MEIJI.rail}) dan pabrik contoh seperti Pabrik Sutra Tomioka (${M.MEIJI.tomioka}), lalu menjual banyak di antaranya kepada perusahaan swasta, yang tumbuh menjadi <b>zaibatsu</b>, konglomerat keluarga seperti Mitsui dan Mitsubishi. Pabrik Baja Yawata milik negara dibuka pada ${M.MEIJI.yawata}. Jepang menjadi <b>kekuatan industri sekaligus imperial</b>: mengalahkan Tiongkok pada 1894–1895 dan Rusia pada 1904–1905.</p>
      <p><b>Rusia.</b> Setelah membebaskan budak tani (${ev("Budak tani dibebaskan")}), para tsar mendorong industri dari atas. <b>Sergei Witte</b>, menteri keuangan ${M.WITTE.from}–${M.WITTE.to}, menaikkan tarif untuk melindungi industri Rusia, berutang besar ke luar negeri (terutama ke Prancis), mengaitkan rubel dengan emas (${M.WITTE.gold}), dan membangun <b>Kereta Api Trans-Siberia</b> (dimulai ${M.WITTE.transsib}, tersambung hingga Vladivostok pada ${M.WITTE.through}). Produksi batu bara, besi, dan minyak melonjak pada 1890-an.</p>
      <table class="data">
        <tr><th></th><th>Mesir</th><th>Jepang</th><th>Rusia</th></tr>
        <tr><td>pemimpin</td><td>Muhammad Ali</td><td>pemerintah Meiji</td><td>para tsar; Witte</td></tr>
        <tr><td>tujuan</td><td>tentara dan kemerdekaan dari Utsmaniyah</td><td>melawan Barat, lalu menyaingi</td><td>mengejar ketertinggalan dari negara-negara besar</td></tr>
        <tr><td>hasil pada 1900</td><td>pabrik merosot; pengekspor kapas mentah, di bawah pendudukan Inggris</td><td>kekaisaran industri yang sedang bangkit</td><td>tumbuh cepat, tetapi terlambat dan bergantung pada pinjaman luar negeri</td></tr>
      </table>
      <p>Gambar ini berjalan dari ${M.STATE.y0} hingga ${M.STATE.y1}: setiap negara naik saat negaranya mendorong industri (${red('red')} Mesir dan Jepang, abu-abu Rusia), penanda menunjukkan pabrik, jalur kereta api, dan pabrik baja, dan Trans-Siberia memanjang melintasi Asia.</p>`,
    cam: { target: [ST.state + 4.0, 0, -3.0], az: 0, el: 60, dist: 70 }, lit: 'japanstate', look: {}, scene: 'state',
    fig: "Negara dan industri",
  },
  {
    kicker: '5.7', title: "Perkembangan dan inovasi ekonomi di Zaman Industri", sub: "modal, perusahaan, dan pasar",
    body: `
      <p class="lede">Kapitalisme industri membutuhkan uang dalam jumlah besar untuk membangun pabrik, jalur kereta api, dan kapal, serta cara-cara baru untuk menghimpun, memindahkan, dan melindunginya. Tahun 1800-an menghasilkan semuanya, bersama sebuah ideologi bahwa ekonomi berjalan paling baik bila pemerintah membiarkannya.</p>
      <p><b>Laissez-faire.</b> Dalam <i>The Wealth of Nations</i> (${F.smith}), <b>Adam Smith</b> berpendapat bahwa individu yang mengejar keuntungannya sendiri di pasar bebas “dituntun oleh tangan tak terlihat” untuk memberi manfaat bagi masyarakat, dan bahwa pembagian kerja melipatgandakan hasil produksi. Ia menyerang merkantilisme, sistem lama berupa monopoli dan tarif yang diberikan negara. <b>John Stuart Mill</b> mengembangkan ekonomi liberal dan, dalam <i>On Liberty</i> (1859), membela kebebasan individu, sambil menerima beberapa reformasi. Inggris mencabut Undang-Undang Gandum (Corn Laws), tarif atas biji-bijian, pada 1846 dan bergerak menuju perdagangan bebas.</p>
      <p><b>Instrumen keuangan.</b> Skala industri melahirkan lembaga keuangan baru:</p>
      <table class="data">
        <tr><th>inovasi</th><th>fungsinya</th><th>contoh</th></tr>
        <tr><td>bursa saham</td><td>memungkinkan investor membeli dan menjual saham perusahaan</td><td>Bursa Efek London (resmi ${F.lse}); New York (${F.nyse})</td></tr>
        <tr><td>perseroan dengan tanggung jawab terbatas</td><td>pemegang saham hanya dapat kehilangan apa yang mereka tanamkan, bukan rumah mereka</td><td>Undang-Undang Tanggung Jawab Terbatas Inggris (${F.limited})</td></tr>
        <tr><td>asuransi</td><td>menyebarkan risiko kapal karam, kebakaran, dan kematian</td><td>Lloyd’s of London</td></tr>
        <tr><td>standar emas</td><td>mata uang yang dapat ditukar dengan emas seberat tetap, menstabilkan penukaran dan pinjaman</td><td>Inggris (${F.ukGold}), Jerman (${F.deGold}), AS (${F.usGold})</td></tr>
      </table>
      <p><b>Bisnis transnasional</b> tumbuh untuk beroperasi melintasi perbatasan dan kekaisaran. <b>Hong Kong and Shanghai Banking Corporation</b> (HSBC, ${F.hsbc}) membiayai perdagangan di Tiongkok dan Asia Tenggara; <b>Lever Brothers</b> (${F.lever}; bagian dari Unilever sejak ${F.unilever}) membuat sabun dari minyak sawit yang diperoleh dari kekaisaran tropis Inggris dan Afrika. Barang konsumsi produksi massal dijual lewat iklan, merek dagang, dan toserba baru seperti Le Bon Marché di Paris (${F.bonMarche}).</p>
      <p>Gambar ini mengikuti jalannya uang: modal para pemegang saham (${red('red')}) masuk lewat bursa saham ke sebuah perusahaan, yang pabriknya mengirim barang ke pasar dan membayar dividen (${blue('blue')}) kembali kepada para pemegang saham. Di samping bursa, ada cadangan emas yang menopang mata uang.</p>`,
    cam: { target: [ST.capital + 0.4, 1.0, 0.2], az: 0, el: 18, dist: 27 }, lit: 'exchange', look: {}, scene: 'capital',
    fig: "Cara sebuah perusahaan menghimpun modal",
  },
  {
    kicker: '5.8', title: "Reaksi terhadap ekonomi industri dari 1750 hingga 1900", sub: "serikat pekerja, sosialisme, dan reformasi",
    body: `
      <p class="lede">Kapitalisme industri membuat sebagian orang kaya dan banyak orang miskin, serta mengubah cara mereka bekerja. Para pekerja, kaum intelektual, dan pemerintah menanggapinya dengan cara berbeda: berorganisasi, membayangkan alternatif, mereformasi, atau menolak.</p>
      <p><b>Para pekerja berorganisasi.</b> Di negara-negara industri, banyak pekerja membentuk <b>serikat pekerja</b> untuk memperbaiki kondisi kerja, membatasi jam kerja, dan memperoleh upah lebih tinggi, sering lewat pemogokan. Tanggapan awal kadang keras: kaum <b>Luddite</b> (${L.luddites[0]}–${L.luddites[1]}) menghancurkan mesin yang mengambil pekerjaan mereka. Kaum <b>Chartist</b> (sejak ${L.charter}) menuntut hak pilih bagi pekerja laki-laki. Serikat pekerja Inggris membentuk Kongres Serikat Buruh (Trades Union Congress) pada ${L.tuc}. Gerakan pekerja dan partai politik seperti Partai Sosial Demokrat Jerman tumbuh di seluruh Eropa.</p>
      <p><b>Sosialisme.</b> Kaum sosialis utopis seperti Robert Owen, yang menjalankan pabrik contoh di New Lanark dan mendirikan New Harmony di Indiana (${L.harmony}), mencoba membangun komunitas koperasi. <b>Karl Marx</b> dan Friedrich Engels, dalam <i>Manifesto Komunis</i> (${L.manifesto}), menyatakan bahwa “sejarah semua masyarakat yang ada hingga kini adalah sejarah perjuangan kelas”, bahwa kelas pekerja industri (proletariat) akan menggulingkan para pemilik modal (borjuasi), dan bahwa hak milik pribadi akan dihapus. <i>Das Kapital</i> karya Marx menyusul pada ${L.kapital}.</p>
      <p><b>Reformasi.</b> Pemerintah mengesahkan undang-undang untuk meredam penyalahgunaan terburuk. Undang-Undang Pabrik Inggris tahun ${ev("Undang-Undang Pabrik")} melarang anak di bawah sembilan tahun bekerja di pabrik tekstil dan membatasi jam kerja anak yang lebih besar; undang-undang berikutnya memperpendek minggu kerja lebih jauh:</p>
      <table class="data">
        <tr><th>Undang-Undang Pabrik</th><th>minggu kerja legal, usia 13–18, pabrik tekstil</th></tr>
        ${M.HOURS.map(([y, h]) => `<tr><td>${y}</td><td>${h} jam</td></tr>`).join('')}
      </table>
      <p>Di Jerman, Bismarck, yang berharap melemahkan kaum sosialis, memperkenalkan asuransi kesehatan, kecelakaan, dan hari tua nasional yang pertama (${L.bismarck[0]}–${L.bismarck[1]}). Para pembaru juga mendorong pendidikan umum serta undang-undang sanitasi dan perumahan.</p>
      <p><b>Reformasi dan perlawanan di luar dunia Barat yang berindustri.</b> Beberapa negara di Asia dan Afrika berusaha memodernisasi ekonomi dan tentaranya sebagai tanggapan terhadap kekuatan-kekuatan industri, dan menghadapi tentangan dari elite yang sudah mapan. Reformasi <b>Tanzimat</b> Utsmaniyah (${L.tanzimat[0]}–${L.tanzimat[1]}) menata ulang hukum, sekolah, dan tentara serta menjanjikan kesetaraan bagi semua warga; sebuah konstitusi tahun ${L.ottoConst} ditangguhkan oleh Sultan Abdul Hamid II dua tahun kemudian. Di Tiongkok, <b>Gerakan Penguatan Diri</b> (${L.selfStr[0]}–${L.selfStr[1]}) membangun gudang senjata dan galangan kapal seperti Arsenal Jiangnan (${L.jiangnan}) sambil mempertahankan pemerintahan Konfusianis; pejabat konservatif membatasinya, kekalahan dari Jepang pada ${L.selfStr[1]} membongkar kelemahannya, dan Janda Permaisuri Cixi mengakhiri <b>Reformasi Seratus Hari</b> tahun ${L.hundredDays}. <b>Pemberontakan Boxer</b> (${L.boxers[0]}–${L.boxers[1]}) berbalik menyerang orang asing dan umat Kristen Tionghoa dengan kekerasan.</p>
      <p>Gambar ini: pabrik berjalan, para pekerjanya (${red('red')}) keluar untuk mogok di bawah sebuah spanduk, lalu kembali bekerja; di sampingnya, minggu kerja legal (${blue('blue')}) memendek dari satu undang-undang ke undang-undang berikutnya.</p>`,
    cam: { target: [ST.labor + 0.7, 1.6, 0.2], az: 0, el: 14, dist: 31 }, lit: 'strikers', look: {}, scene: 'labor',
    fig: "Pemogokan dan hukum",
  },
  {
    kicker: '5.9', title: "Masyarakat dan Zaman Industri", sub: "kelas baru, kota baru",
    body: `
      <p class="lede">Industrialisasi membentuk ulang masyarakat: siapa orang-orang itu, di mana mereka tinggal, dan bagaimana keluarga bekerja. Industrialisasi melahirkan <b>kelas menengah</b> baru dan <b>kelas pekerja</b> industri, dan memindahkan jutaan orang dari pedesaan ke kota-kota yang tumbuh cepat dan padat.</p>
      <p><b>Kelas-kelas baru.</b> Pemilik pabrik, pedagang, bankir, manajer, dan kaum profesional membentuk <b>kelas menengah</b> (borjuasi) yang makin besar, yang menjunjung pendidikan, hemat, dan kepantasan, serta memperoleh kekuasaan politik. <b>Kelas pekerja</b> hidup dari upah yang dapat terhenti karena kelesuan ekonomi atau cedera, bekerja berjam-jam di bawah jam dan mandor, dan menghadapi mesin yang berbahaya. Kaum bangsawan pemilik tanah yang lama kehilangan kekayaan dan kekuasaan secara relatif, meski sebagian besar status mereka bertahan.</p>
      <p><b>Keluarga dan gender.</b> Pekerjaan meninggalkan rumah. Perempuan dan anak-anak bekerja di pabrik tekstil dan tambang, sering dengan upah lebih rendah daripada laki-laki. Dalam keluarga kelas menengah, ideal <b>ruang terpisah</b> (separate spheres) membatasi perempuan terhormat pada rumah dan keluarga sementara laki-laki bekerja di luar; ideal ini jarang terjangkau keluarga kelas pekerja. Sepanjang abad itu, undang-undang kerja anak dan persekolahan menarik anak-anak keluar dari pabrik.</p>
      <p><b>Urbanisasi.</b> Kota tumbuh lebih cepat daripada kemampuan siapa pun untuk menampung dan membersihkannya. Sekitar ${M.URBAN.half}, separuh penduduk Inggris tinggal di kota. Manchester, “Cottonopolis”:</p>
      <table class="data">
        <tr><th>sensus</th>${M.MANCH.map(r => `<th>${r[0]}</th>`).join('')}</tr>
        <tr><td>Manchester (sekitar)</td>${M.MANCH.map(r => `<td>${n(r[1] * 1000)}</td>`).join('')}</tr>
        <tr><td>London (sekitar)</td>${M.LONDON.map(r => `<td>${r[1]} juta</td>`).join('')}</tr>
      </table>
      <p>Para pekerja berjejalan di rumah-rumah petak yang saling membelakangi dan di ruang bawah tanah tanpa air bersih atau selokan; asap batu bara menggelapkan udara. Kolera menyerang pada 1832, 1848–1849, dan 1854; John Snow melacak satu wabah di London (1854) ke sebuah pompa air. Laporan Edwin Chadwick tahun 1842 menemukan bahwa rata-rata usia kematian di Manchester adalah:</p>
      <table class="data">
        <tr><th>kelas</th><th>rata-rata usia kematian</th></tr>
        ${M.CHADWICK.map(([c, a]) => `<tr><td>${c}</td><td>${a}</td></tr>`).join('')}
      </table>
      <p>(Kematian bayi menarik turun setiap rata-rata.) Friedrich Engels menggambarkan kota itu dalam <i>The Condition of the Working Class in England</i> (1845). Pada paruh akhir abad itu, selokan, air bersih, peraturan bangunan, dan taman perlahan memperbaiki kehidupan kota.</p>
      <p>Gambar ini: Manchester tumbuh mengelilingi pabriknya, satu rumah petak ${red('red')} untuk setiap ${n(M.CITY.perHouse * 1000)} orang; ${blue('blue')} vila kelas menengah berdiri di tepi kota, di luar asap; di belakangnya, jumlah penduduk pada kertas grafik.</p>`,
    cam: { target: [ST.city + 0.4, 1.4, 0.3], az: 0, el: 24, dist: 29 }, lit: 'terraces', look: {}, scene: 'city',
    fig: "Kota industri",
  },
  {
    kicker: '5.10', title: "Kesinambungan dan perubahan di Zaman Industri", sub: "apa yang berubah, dan apa yang tidak",
    body: `
      <p class="lede">Menjelaskan kesinambungan dan perubahan berarti menyebutkan apa yang berubah, apa yang tetap, dan mengapa. Antara ${M.PERIOD.from} dan ${M.PERIOD.to}, perubahannya sangat besar, tetapi sebagian besar dunia lama terus berjalan.</p>
      <table class="data">
        <tr><th></th><th>berubah</th><th>bertahan</th></tr>
        <tr><td>kerja dan energi</td><td>pabrik, kerja upahan, batu bara dan uap di negara-negara industri</td><td>sebagian besar penduduk dunia masih bertani; produksi tangan berlanjut di luar inti industri</td></tr>
        <tr><td>ekonomi dunia</td><td>Barat yang berindustri menarik bahan mentah dan menjual barang ke seluruh dunia; bagian Asia dalam manufaktur runtuh</td><td>perdagangan global, yang sudah terhubung sejak tahun 1500-an, terus tumbuh di jalur laut lama</td></tr>
        <tr><td>pemerintahan</td><td>republik dan konstitusi; nasionalisme; negara-negara baru di benua Amerika, Italia, dan Jerman</td><td>monarki dan kekaisaran daratan (Rusia, Utsmaniyah, Qing Tiongkok, Austria-Hongaria) bertahan hingga 1900</td></tr>
        <tr><td>kerja dan hak</td><td>perdagangan budak dan perbudakan dihapus; perbudakan tani berakhir di Rusia</td><td>kerja paksa bertahan dalam bentuk baru, seperti kerja kontrak; perempuan di hampir semua tempat tidak dapat memilih</td></tr>
        <tr><td>masyarakat</td><td>kelas menengah dan kelas pekerja; urbanisasi yang cepat</td><td>kaum bangsawan pemilik tanah mempertahankan sebagian besar statusnya; patriarki bertahan</td></tr>
      </table>
      <p><b>Mengapa berubah?</b> Gagasan Pencerahan memberi orang alasan untuk menggulingkan raja dan menghapus perbudakan; industrialisasi memberi segelintir negara kekayaan dan senjata untuk menguasai yang lain, latar belakang imperialisme dalam Unit 6. <b>Mengapa bertahan?</b> Industri menyebar lambat dan tidak merata; para elite menolak reformasi; dan negara-negara baru, seperti di Amerika Latin, sering mempertahankan hierarki sosial lamanya.</p>
      <p><b>Perbandingan.</b> Industrialisasi di Inggris dipimpin usaha swasta selama satu abad; di Jepang dan Rusia didorong negara dalam beberapa dekade. Revolusi Amerika dan Haiti sama-sama meraih kemerdekaan, tetapi hanya Haiti yang juga mengakhiri perbudakan. Revolusi Amerika Latin menggantikan kekuasaan Spanyol sambil membiarkan elite kreol tetap berkuasa.</p>
      <p>Gambar ini adalah seluruh masa itu pada satu jalur: ${red('red')} revolusi politik dan negara baru di atas garis, ${blue('blue')} industri dan teknologi di bawahnya, abu-abu reformasi dan reaksi.</p>`,
    cam: { target: [ST.time - 0.3, 0.6, 0], az: 0, el: 12, dist: 58 }, lit: 'timeline', look: {}, scene: 'time',
    fig: "Periode dalam satu strip",
  },
];

const shareFacts = k => s => { const y = M.shareYear(s.c); return [['year', `${Math.round(y)}`], ['share', `${M.shareAt(k, y).toFixed(1)}%`], ['1750 → 1900', `${S[k].v[0]}% → ${S[k].v[5]}%`]]; };
const bookPlate = b => ({ text: `${b.who}, <i>${b.title}</i> (${b.y}): ${b.idea}.`, facts: () => [['published', `${b.y}`], ['idea', b.idea], ['fed', M.DOCS.filter(d => d.from.includes(b.key)).map(d => d.name).join('; ') || '—']] });
const routePlate = r => ({ text: `${r.name}, ${r.y0 ? `dibangun ${r.y0}–${r.y}` : `from ${r.y}`}.`, facts: () => [['opened', `${r.y}`], ['kind', { rail: 'railway', cable: "kabel telegraf", steam: "jalur kapal uap" }[r.kind]]] });

export const PLATES = {
  nations: { text: "Negara-negara baru di benua Amerika, masing-masing berwarna merah sejak kemerdekaannya; di Eropa, Yunani, Belgia, Italia, dan Jerman saat mereka meraih kemerdekaan atau bersatu. Batas-batas wilayah sekarang menggantikan yang lama: skema tentang kapan, bukan peta tentang di mana.", facts: s => { const y = M.atlYear(s.c), r = M.NATIONS.filter(x => x.d1 <= y).map(x => x.name); return [['year', `${Math.round(y)}`], ['latest', r.length ? r[r.length - 1] : '—'], ["merdeka atau bersatu", `${r.length} of ${M.NATIONS.length}`]]; } },
  colonies: { text: "Koloni yang diperintah dari Eropa. Pada 1900, yang tersisa di benua Amerika sebagian besar milik Inggris (Kanada, Karibia, Guyana), Belanda, Prancis, dan Denmark; Spanyol kehilangan Kuba dan Puerto Riko pada 1898.", facts: () => [["masih koloni pada 1900", "Kanada (dominion berpemerintahan sendiri sejak 1867), Jamaika, Guyana, Greenland"]] },
  empires: { text: "Tanah air kekaisaran: Inggris, Spanyol, Portugal, Prancis, dan Belanda. Spanyol dan Portugal kehilangan hampir seluruh kekaisaran mereka di Amerika pada 1826.", facts: () => [["Spanyol", "kehilangan daratan utama pada 1826"], ["Portugal", "Brasil merdeka 1822"], ["Britania", "kehilangan tiga belas koloni 1783"]] },
  revfrance: { text: `Prancis revolusioner: dari jatuhnya Bastille (${M.FRANCE_REV[0]}) melalui republik (1792) hingga kekaisaran Napoleon (${M.FRANCE_REV[1]}).`, facts: () => [['revolution', `${M.FRANCE_REV[0]}`], ['republic', '1792'], ["Napoleon menjadi kaisar", `${M.FRANCE_REV[1]}`]] },
  revs: { text: "Revolusi dan gerakan nasionalis, setiap penanda muncul pada tahunnya, dari Philadelphia (1776) hingga Havana (1898).", facts: s => { const r = M.revAt(M.atlYear(s.c)); return [['year', `${Math.round(M.atlYear(s.c))}`], ['latest', r ? `${r.name}, ${r.y}: ${r.text}` : '—']]; } },
  ...Object.fromEntries(M.BOOKS.map(b => [b.key, bookPlate(b)])),
  independence: { text: "Deklarasi Kemerdekaan (1776), terutama ditulis oleh Thomas Jefferson: hak kodrati, pemerintahan atas persetujuan rakyat, dan hak untuk membubarkan pemerintah yang merusaknya. Gagasan Locke, hampir kata demi kata.", facts: () => [['adopted', "4 Juli 1776"], ["berpijak pada", "Locke"]] },
  rights: { text: "Deklarasi Hak-Hak Manusia dan Warga Negara (Agustus 1789): hak yang setara, kedaulatan pada bangsa, hukum sebagai kehendak umum, pemisahan kekuasaan.", facts: () => [['adopted', "Agustus 1789"], ["berpijak pada", "Locke, Montesquieu, Rousseau"]] },
  boiler: { text: "Ketel uap: api batu bara mendidihkan air; uap mengalir lewat pipa ke silinder.", facts: () => [['fuel', 'coal']] },
  cylinder: { text: "Silinder, dibelah. Uap masuk di atas piston dan mendorongnya turun, lalu masuk di bawahnya dan mendorongnya naik: mesin kerja ganda Watt.", facts: s => [['stroke', Math.cos(M.crank(s.c)) > 0 ? 'down' : 'up'], ["langkah ditampilkan", `${M.ENGINE.strokes / M.RUN * 60} per menit`]] },
  condenser: { text: `Kondensor terpisah Watt (${M.ENGINE.watt}): uap bekas didinginkan dalam bejana yang direndam air dingin, sehingga silinder tidak perlu didinginkan dan dipanaskan lagi pada setiap langkah. Ini memangkas pemakaian bahan bakar sekitar tiga perempat dibanding mesin Newcomen.`, facts: () => [['patent', `${M.ENGINE.watt}`], ['before', `Newcomen, ${M.ENGINE.newcomen}`]] },
  beam: { text: "Balok berayun pada tiangnya: piston menarik satu ujung, batang penghubung menggantung dari ujung lainnya.", facts: () => [] },
  flywheel: { text: `Engkol dan roda gila mengubah ayunan menjadi putaran, cukup stabil untuk menggerakkan mesin pemintal dan penenun: mesin putar Boulton dan Watt (${M.ENGINE.rotary}).`, facts: () => [["mesin putar", `${M.ENGINE.rotary}`]] },
  coal: { text: "Produksi batu bara Inggris, jutaan ton panjang per tahun: perkiraan sebelum 1854, catatan resmi sesudahnya. Batu bara menghidupi mesin, tungku, dan rumah.", facts: s => { const r = M.coalShown(s.c); return [['shown', r ? `${r[0]}: sekitar ${r[1]} juta ton` : '—'], ['1750 → 1900', `${M.COAL[0][1]} → ${M.COAL[M.COAL.length - 1][1]} juta ton`]]; } },
  ...Object.fromEntries(Object.entries(S).map(([k, v]) => [k, { text: `${v.name}: bagian dalam produksi manufaktur dunia, perkiraan Bairoch.`, facts: shareFacts(k) }])),
  ...Object.fromEntries(M.ROUTES.map(r => [`rt_${r.key}`, routePlate(r)])),
  egypt: { text: `Mesir di bawah Muhammad Ali (${M.EGYPT.from}–${M.EGYPT.to}): pabrik kapas, gudang senjata, dan galangan kapal milik negara untuk mempersenjatai tentara modern. Semuanya meredup setelah perjanjian ${M.EGYPT.balta} membuka Mesir bagi barang Inggris.`, facts: s => [['year', `${Math.round(M.stateYear(s.c))}`], ["dorongan negara", `${Math.round(100 * M.egyptPush(M.stateYear(s.c)))}%`]] },
  japanstate: { text: `Jepang era Meiji, sejak ${M.MEIJI.y}: negara membangun jalur kereta api, pabrik contoh, dan galangan kapal, lalu menjual banyak di antaranya kepada zaibatsu.`, facts: s => [['year', `${Math.round(M.stateYear(s.c))}`], ['railway', `${M.MEIJI.rail}`], ["Pabrik Tomioka", `${M.MEIJI.tomioka}`], ["Baja Yawata", `${M.MEIJI.yawata}`]] },
  russiastate: { text: `Rusia: industri didorong dari atas setelah budak tani dibebaskan (1861), dan terutama di bawah Sergei Witte (${M.WITTE.from}–${M.WITTE.to}): tarif, pinjaman luar negeri, emas, jalur kereta api.`, facts: () => [["standar emas", `${M.WITTE.gold}`], ['loans', "sebagian besar Prancis"]] },
  transsib: { text: `Kereta Api Trans-Siberia, dari Moskow ke Vladivostok: dimulai ${M.WITTE.transsib}, tersambung pada ${M.WITTE.through} (lewat Manchuria; rute yang sepenuhnya di wilayah Rusia pada 1916).`, facts: s => [["dibangun (ditampilkan)", `${Math.round(100 * M.transsibU(M.stateYear(s.c)))}%`]] },
  statepins: { text: "Pabrik, jalur kereta api, dan pabrik baja yang dibangun atau dijalankan negara.", facts: () => M.STATE_PINS.map(p => [p.name, `${p.y}`]) },
  investors: { text: "Pemegang saham: banyak investor kecil mengumpulkan uang dalam sebuah perusahaan. Dengan tanggung jawab terbatas, masing-masing hanya dapat kehilangan apa yang ia tanamkan.", facts: () => [["tanggung jawab terbatas", `${F.limited} (Britain)`]] },
  exchange: { text: "Bursa saham, tempat saham perusahaan dan obligasi pemerintah dibeli dan dijual.", facts: () => [["London", `${F.lse}`], ["New York", `${F.nyse}`]] },
  gold: { text: "Standar emas: uang kertas yang dapat ditukar dengan emas seberat tetap. Pada 1900, sebagian besar negara industri telah memakainya.", facts: () => [["Britania", `${F.ukGold}`], ['Germany', `${F.deGold}`], ["Amerika Serikat", `${F.usGold}`]] },
  company: { text: "Perusahaan: modal para pemegang saham membangun dan menjalankan pabrik; labanya dibayarkan sebagai dividen.", facts: () => [['capital', "dari pemegang saham"], ['returns', 'dividends']] },
  market: { text: "Barang ke pasar: diproduksi massal, dikirim di dalam dan luar negeri, dijual dengan merek dagang dan iklan.", facts: () => [] },
  labmill: { text: "Pabrik tekstil: jam kerja panjang menurut jam, perempuan dan anak-anak di antara para pekerja, asap dari cerobong mesin. Asap berhenti selama para pekerja mogok.", facts: s => [['mill', M.strikeOut(s.c) > 0.5 ? "berhenti (mogok)" : 'running']] },
  strikers: { text: "Para pekerja mogok: dengan berhenti bekerja bersama-sama, sebuah serikat dapat menekan untuk upah lebih tinggi dan jam kerja lebih pendek.", facts: s => [['now', M.strikeOut(s.c) > 0.5 ? "mogok" : "bekerja"], ["TUC didirikan", `${L.tuc}`]] },
  hours: { text: "Minggu kerja legal bagi anak muda usia 13–18 di pabrik tekstil Inggris menurut Undang-Undang Pabrik. Sebelum 1833 tidak ada batasan bagi mereka.", facts: s => { const y = M.labYear(s.c), h = M.hoursAt(y); return [['year', `${Math.round(y)}`], ["minggu kerja legal", h ? `${h} hours` : "tanpa batas"]]; } },
  citymill: { text: "Pabrik di pusat: kota tumbuh di sekitar pekerjaan, dan asap batu baranya menggantung di atas rumah-rumah.", facts: () => [] },
  terraces: { text: `Rumah petak para pekerja, satu untuk setiap ${n(M.CITY.perHouse * 1000)} orang, berjejalan paling dekat dengan pabrik: rumah yang saling membelakangi, ruang bawah tanah, dan pekarangan dengan kakus dan pompa bersama.`, facts: s => [['year', `${Math.round(M.cityYear(s.c))}`], ["rumah ditampilkan", `${Math.min(Math.floor(M.manchAt(M.cityYear(s.c)) / M.CITY.perHouse), Math.ceil(M.MANCH[2][1] / M.CITY.perHouse))}`]] },
  villas: { text: "Vila kelas menengah di tepi kota, di arah datangnya angin dari asap: pinggiran kota pertama.", facts: () => [["dari sekitar", `${M.CITY.villas}`]] },
  manchester: { text: "Jumlah penduduk Manchester pada sensus 1801, 1851, dan 1901 (sekitar), dihubungkan dengan garis lurus.", facts: s => [['year', `${Math.round(M.cityYear(s.c))}`], ['people', `sekitar ${Math.round(M.manchAt(M.cityYear(s.c)))}.000`]] },
  timeline: { text: "Seluruh masa itu pada satu jalur, 1750–1900. Merah: revolusi politik dan negara baru; biru: industri dan teknologi; abu-abu: reformasi dan reaksi.", facts: s => { const y = M.timeYear(s.c), e = M.eventAt(y); return [['year', `${Math.round(y)}`], ['last', e ? `${e.y}: ${e.text}` : '—']]; } },
};
