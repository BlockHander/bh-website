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
    kicker: "Unit 5", title: "Revolusi", sub: "c. 1750–1900",
    body: `
      <p class="lede">Antara ${M.PERIOD.from} dan ${M.PERIOD.to}, dua jenis revolusi mengubah dunia. Revolusi politik, yang disuburkan oleh Pencerahan, menggulingkan raja dan empayar di seluruh Atlantik serta menyebarkan idea baharu tentang hak, kebangsaan dan pemerintahan oleh rakyat. Revolusi Perindustrian, yang bermula di Britain, memanfaatkan arang batu dan wap untuk menghasilkan barangan di kilang, lalu mengalihkan kekayaan dan kuasa kepada negara yang berindustri.</p>
      <p>Unit ini mempunyai tiga idea besar. Pertama, <b>pemikiran Pencerahan</b> mencabar kuasa raja dan gereja serta mengilhamkan revolusi, nasionalisme dan gerakan untuk meluaskan hak. Kedua, <b>perindustrian</b>, yang dimungkinkan oleh mesin baharu dan bahan api fosil, merebak dari Britain ke Eropah barat, Amerika Syarikat, Rusia dan Jepun, sementara bahagian India dan China dalam pembuatan dunia merosot. Ketiga, <b>kapitalisme perindustrian mengubah masyarakat</b>: kelas baharu, bandar baharu, ideologi baharu seperti sosialisme, serta pembaharuan dan tentangan sebagai tindak balas.</p>
      <p>Pada ${M.PERIOD.from}, hampir seluruh benua Amerika diperintah dari Eropah. Menjelang ${M.PERIOD.to}, hampir semuanya telah merdeka, dan Itali serta Jerman, yang berpecah selama berabad-abad, menjadi negara tunggal. Pada tahun-tahun yang sama, kereta api, kapal wap dan telegraf yang pertama mengikat dunia menjadi satu ekonomi, yang dikendalikan oleh beberapa negara perindustrian.</p>
      <p>Rajah ini ialah dunia Atlantik sepanjang zaman ini, tahun demi tahun: ${red('red')} negara baharu apabila masing-masing mencapai kemerdekaan atau bersatu (dan Perancis semasa menjadi revolusi, ${M.FRANCE_REV[0]}–${M.FRANCE_REV[1]}), ${blue('blue')} tanah jajahan yang masih diperintah dari Eropah, kelabu tanah air empayar.</p>
      <table class="data">
        <tr><th>topik</th><th></th></tr>
        <tr><td>5.1</td><td>Pencerahan</td></tr>
        <tr><td>5.2</td><td>Nasionalisme dan revolusi, 1750–1900</td></tr>
        <tr><td>5.3</td><td>Revolusi Perindustrian bermula</td></tr>
        <tr><td>5.4</td><td>Perindustrian merebak, 1750–1900</td></tr>
        <tr><td>5.5</td><td>Teknologi Zaman Perindustrian</td></tr>
        <tr><td>5.6</td><td>Perindustrian: peranan kerajaan, 1750–1900</td></tr>
        <tr><td>5.7</td><td>Perkembangan dan inovasi ekonomi dalam Zaman Perindustrian</td></tr>
        <tr><td>5.8</td><td>Reaksi terhadap ekonomi perindustrian, 1750–1900</td></tr>
        <tr><td>5.9</td><td>Masyarakat dan Zaman Perindustrian</td></tr>
        <tr><td>5.10</td><td>Kesinambungan dan perubahan dalam Zaman Perindustrian</td></tr>
      </table>
      <p>Unit 5 meliputi kira-kira ${M.PERIOD.examShare} daripada peperiksaan AP.</p>`,
    cam: { target: [ST.atl - 0.5, 0, 0.8], az: 0, el: 66, dist: 76 }, lit: 'nations', look: { rev: 0 }, scene: 'atl',
    fig: "Dunia Atlantik, 1750–1900",
  },
  {
    kicker: '5.1', title: "Pencerahan", sub: "akal yang diterapkan pada manusia dan kuasa",
    body: `
      <p class="lede">Pencerahan ialah gerakan intelektual 1600-an dan 1700-an yang menerapkan kaedah Revolusi Saintifik pada masyarakat manusia: pemerhatian, eksperimen dan akal. Jika alam semula jadi berjalan menurut hukum yang dapat ditemui oleh akal, maka mungkin pemerintahan, agama dan ekonomi juga boleh dinilai dengan akal, bukan dengan tradisi atau wahyu.</p>
      <p>Pemikir Pencerahan <b>mencabar kedudukan agama dalam kehidupan awam</b> dan menegaskan <b>akal mengatasi wahyu</b>. Ramai antara mereka ialah <b>deis</b>, yang percaya bahawa seorang pencipta telah mencipta alam semesta lalu membiarkannya berjalan menurut hukum alam. Mereka berkumpul di salon dan kedai kopi serta menyebarkan idea mereka melalui buku cetakan, risalah dan <i>Encyclopédie</i> yang agung, yang disunting oleh Denis Diderot.</p>
      <table class="data">
        <tr><th>pemikir</th><th>karya</th><th>idea</th></tr>
        ${M.BOOKS.map(b => `<tr><td>${b.who}</td><td><i>${b.title}</i> (${b.y})</td><td>${b.idea}</td></tr>`).join('')}
      </table>
      <p><b>John Locke</b> berhujah bahawa manusia mempunyai hak asasi untuk hidup, kebebasan dan harta, bahawa pemerintahan bersandarkan <b>persetujuan orang yang diperintah</b>, dan bahawa rakyat boleh menggulingkan kerajaan yang melanggar hak mereka. <b>Rousseau</b> meletakkan kedaulatan pada rakyat secara keseluruhan: <b>kontrak sosial</b> dan kehendak umum. Bukunya bermula: “Manusia dilahirkan bebas, tetapi di mana-mana dia terbelenggu.” <b>Montesquieu</b> mencadangkan agar kuasa dibahagikan kepada cabang perundangan, eksekutif dan kehakiman supaya setiap satu mengawasi yang lain. <b>Voltaire</b> mengecam sikap tidak bertoleransi agama dan penapisan. <b>Adam Smith</b> menerapkan akal pada ekonomi (5.7).</p>
      <p>Idea-idea ini terus masuk ke dalam dokumen revolusi. <b>Deklarasi Kemerdekaan</b> (${M.DOCS[0].y}) menyatakan “bahawa semua manusia dicipta sama rata, bahawa mereka dianugerahi oleh Pencipta mereka dengan hak-hak tertentu yang tidak boleh dicabut, bahawa antaranya ialah Kehidupan, Kebebasan dan usaha mengejar Kebahagiaan,” iaitu hak asasi Locke yang dinyatakan semula. <b>Deklarasi Hak Asasi Manusia dan Warganegara</b> Perancis (${M.DOCS[1].y}) menyatakan bahawa “manusia dilahirkan dan kekal bebas dan sama rata dari segi hak” dan bahawa undang-undang ialah “pernyataan kehendak umum.”</p>
      <p><b>Hak yang diluaskan.</b> Idea Pencerahan mendorong ramai orang mencabar hubungan sosial yang sedia ada, dan ini menyumbang kepada <b>perluasan hak</b>: hak mengundi yang lebih luas, pemansuhan perhambaan dan berakhirnya sistem hamba abdi. Kaum wanita menuntut hak mereka sendiri: Olympe de Gouges menjawab Hak Asasi Manusia dengan Deklarasi Hak Wanita dan Warganegara Wanita (1791), dan Mary Wollstonecraft berhujah untuk pendidikan dan kesaksamaan wanita. Perjuangan ini perlahan dan tidak sekata:</p>
      <table class="data">
        <tr><th>tahun</th><th>perubahan</th></tr>
        ${M.RIGHTS.map(r => `<tr><td>${r.y}</td><td>${r.what}</td></tr>`).join('')}
      </table>
      <p>Rajah ini mengisi sebuah rak apabila tahun berlalu: setiap buku jatuh ke tempatnya pada tahun penerbitannya; yang ${red('red')} ialah buku yang menjadi sumber deklarasi revolusi (${blue('blue')}), dan seutas benang menghubungkan setiap satu dengan dokumen yang diilhamkannya.</p>`,
    cam: { target: [ST.books + 0.4, 1.6, 0], az: 0, el: 14, dist: 33 }, lit: 'locke', look: { rev: 0 }, scene: 'books',
    fig: "Buku dan deklarasi yang diilhamkannya",
  },
  {
    kicker: '5.2', title: "Nasionalisme dan revolusi dalam tempoh 1750 hingga 1900", sub: "dari dunia Atlantik ke seluruh dunia",
    body: `
      <p class="lede">Idea Pencerahan dan rasa tidak puas hati yang meningkat terhadap monarki dan pemerintahan empayar mencetuskan gelombang revolusi di sekitar Atlantik. Pada masa yang sama, <b>nasionalisme</b>, perasaan menjadi sebahagian daripada sebuah bangsa yang ditakrifkan oleh bahasa, agama, adat dan wilayah yang sama, menjadi salah satu kuasa paling kuat dalam politik.</p>
      <p><b>Revolusi Amerika</b> (1775–1783). Britain mengenakan cukai ke atas tiga belas tanah jajahannya untuk membiayai Perang Tujuh Tahun; para peneroka, yang tidak diwakili dalam Parlimen, menentang. Deklarasi Kemerdekaan (${ev("Kemerdekaan")}) membenarkan pemberontakan atas dasar hak asasi; kemerdekaan dimenangi pada ${nat('us').d1}, dan Perlembagaan 1787 menubuhkan <b>republik demokratik</b> dengan kuasa yang diasingkan.</p>
      <p><b>Revolusi Perancis</b> (bermula ${ev("Revolusi Perancis")}). Sebuah monarki yang muflis memanggil Estates-General; Estet Ketiga, iaitu rakyat biasa, mengisytiharkan dirinya Dewan Negara. Orang ramai menyerbu Bastille pada 14 Julai ${ev("Revolusi Perancis")}; Dewan itu memansuhkan keistimewaan feudal dan mengeluarkan Deklarasi Hak Asasi Manusia. Perancis menjadi republik pada 1792 dan menghukum mati Louis XVI pada 1793; golongan radikal Jacobin memerintah dengan Pemerintahan Ngeri (1793–1794). <b>Napoleon Bonaparte</b> merampas kuasa pada 1799 dan menabalkan dirinya sebagai maharaja pada ${M.FRANCE_REV[1]}. Penaklukannya menyebarkan kesaksamaan undang-undang revolusi itu (Kod Napoleon) ke seluruh Eropah, dan membangkitkan nasionalisme menentang pemerintahan Perancis.</p>
      <p><b>Revolusi Haiti</b> (${ev('Saint-Domingue')}–${ev('Haiti')}). Saint-Domingue, tanah jajahan Perancis yang terkaya, mempunyai kira-kira ${n(M.SAINT_DOMINGUE.enslaved)} orang yang diperhambakan dan hanya kira-kira ${n(M.SAINT_DOMINGUE.white)} orang kulit putih (anggaran berbeza-beza). Orang yang diperhambakan bangkit pada ${ev('Saint-Domingue')}; di bawah <b>Toussaint Louverture</b>, bekas hamba, mereka memperoleh kebebasan, dan selepas Napoleon cuba memulihkan perhambaan, Jean-Jacques Dessalines mengisytiharkan <b>Haiti</b> merdeka pada ${ev('Haiti')}: satu-satunya pemberontakan hamba yang berjaya menubuhkan sebuah negara.</p>
      <p><b>Kemerdekaan Amerika Latin</b> (1810–1826). Pencerobohan Napoleon ke atas Sepanyol pada 1808 melemahkan kuasa diraja. Golongan <b>Creole</b> (criollo), orang kulit putih kelahiran Amerika yang dilarang memegang jawatan tertinggi yang dimiliki peninsulares, memimpin gerakan itu. <b>Simón Bolívar</b> membebaskan utara Amerika Selatan (dalam buangan dia menulis Surat Jamaica, ${M.REVS.find(r => r.name === 'Kingston').y}, yang menghuraikan hujah untuk kemerdekaan dan sebuah republik); <b>José de San Martín</b> menyeberangi Andes untuk membebaskan Chile (${nat('chile').d1}) dan Peru; pertempuran <b>Ayacucho</b> (${ev("Ayacucho")}) menamatkan kuasa Sepanyol di Amerika Selatan. Di Mexico, paderi <b>Miguel Hidalgo</b> menyeru golongan miskin memberontak pada ${ev("Hidalgo")}; kemerdekaan tercapai pada ${nat('mexico').d1}. <b>Brazil</b> berpisah daripada Portugal hampir tanpa pertumpahan darah pada ${nat('brazil').d0} di bawah Pedro I. Kemerdekaan kebanyakannya mengekalkan golongan elit Creole di puncak. Sebelum semua ini, pemberontakan Andes <b>Túpac Amaru II</b> (1780–1781), seorang mestizo yang mendakwa keturunan Inca, telah mencabar pemerintahan Sepanyol lalu dihancurkan.</p>
      <p><b>Nasionalisme dan penyatuan.</b> Golongan nasionalis mengaitkan sesuatu bangsa dengan sempadan negara, dan sebahagian cuba menyatukan wilayah yang berpecah. Di Itali, perdana menteri Piedmont-Sardinia, <b>Camillo di Cavour</b>, menggunakan diplomasi dan perang, dan sukarelawan <b>Giuseppe Garibaldi</b> menawan selatan; Kerajaan Itali diisytiharkan pada ${ev('Italy')} dan menawan Rom pada 1870. Di Jerman, <b>Otto von Bismarck</b> dari Prussia mengamalkan <b>Realpolitik</b>, politik kuasa, dan memenangi tiga perang singkat (Denmark 1864, Austria 1866, Perancis 1870–1871); Empayar Jerman diisytiharkan pada ${ev('Germany')}. Di tempat lain, nasionalisme mencabar empayar: Greece memisahkan diri daripada Uthmaniyah (${nat('greece').d0}–${nat('greece').d1}); di Filipina, <b>Gerakan Propaganda</b> José Rizal mendesak Sepanyol melakukan pembaharuan pada 1880-an dan 1890-an, dan revolusi menyusul pada 1896.</p>
      <p><b>Ideologi baharu.</b> Rasa tidak puas hati terhadap monarki menggalakkan <b>demokrasi</b> dan <b>liberalisme</b>: perlembagaan, dewan yang dipilih, hak individu dan pasaran bebas. Pada ${ev("Eropah bergolak")}, revolusi melanda Eropah; kebanyakannya dikalahkan, tetapi ia menyebarkan tuntutan untuk perlembagaan dan perpaduan negara.</p>
      <p>Rajah ini ialah peta Atlantik yang sama dengan revolusi sebagai pin, setiap satu timbul pada tahunnya.</p>`,
    cam: { target: [ST.atl + 0.5, 0, 0.8], az: 0, el: 62, dist: 74 }, lit: 'revs', look: { rev: 1 }, scene: 'revs',
    fig: "Zaman revolusi",
  },
  {
    kicker: '5.3', title: "Revolusi Perindustrian bermula", sub: "arang batu, wap dan kilang",
    body: `
      <p class="lede">Revolusi Perindustrian ialah peralihan daripada membuat barangan dengan tangan di rumah atau bengkel kepada membuatnya dengan mesin di kilang, yang pada mulanya digerakkan oleh air dan kemudian oleh wap daripada arang batu. Ia bermula di Britain pada separuh kedua 1700-an.</p>
      <p><b>Mengapa Britain dahulu?</b> Beberapa faktor bertemu:</p>
      <table class="data">
        <tr><th>faktor</th><th>di Britain</th></tr>
        <tr><td>arang batu dan besi</td><td>deposit besar, berdekatan antara satu sama lain dan berhampiran air</td></tr>
        <tr><td>sungai, terusan dan pelabuhan</td><td>pengangkutan murah; sebuah pulau dengan pantai yang panjang</td></tr>
        <tr><td>pembaikan pertanian</td><td>pemagaran tanah, tanaman baharu dan penggiliran tanaman memberi makan lebih ramai orang dengan lebih sedikit petani</td></tr>
        <tr><td>pembandaran dan tenaga kerja</td><td>penduduk yang bertambah, ramai yang tersingkir dari tanah, bekerja untuk upah</td></tr>
        <tr><td>modal dan undang-undang</td><td>bank, keuntungan saudagar dan perlindungan undang-undang untuk harta persendirian dan paten</td></tr>
        <tr><td>empayar dan perdagangan</td><td>akses kepada sumber asing (kapas, gula) dan pasaran</td></tr>
      </table>
      <p><b>Proto-perindustrian</b> datang dahulu: dalam sistem “putting-out”, saudagar membekalkan bulu atau kapas mentah kepada keluarga luar bandar yang memintal dan menenun di rumah. Kemudian ciptaan memindahkan kerja tekstil ke kilang. Jenny pemintal James Hargreaves (kira-kira ${T.jenny}), water frame Richard Arkwright (${T.waterFrame}) dan mule Samuel Crompton (${T.mule}) memintal benang; alat tenun kuasa Edmund Cartwright (${T.powerLoom}) menenunnya. Kilang berkuasa air Arkwright di Cromford (${T.cromford}) sering dipanggil <b>kilang</b> moden yang pertama. <b>Sistem kilang</b> memusatkan pengeluaran di satu tempat dan membahagikan kerja kepada tugas kecil yang berulang: <b>pengkhususan buruh</b>.</p>
      <p><b>Wap dan bahan api fosil.</b> Enjin Thomas Newcomen (${M.ENGINE.newcomen}) mengepam air dari lombong tetapi membazirkan bahan api. <b>James Watt</b> menambah <b>pemeluwap berasingan</b> (dipatenkan ${M.ENGINE.watt}) dan, bersama Matthew Boulton, gerakan berputar yang dapat menggerakkan mana-mana mesin (${M.ENGINE.rotary}). Enjin wap membebaskan kilang daripada sungai. Arang batu memanaskan enjin dan, apabila dilebur sebagai kok (Abraham Darby, ${T.darby}), menghasilkan besi murah. Kemudian <b>enjin pembakaran dalam</b> (enjin Nikolaus Otto, ${ev("Enjin Otto")}) akan membakar minyak. <b>Revolusi bahan api fosil</b> menambah tenaga yang tersedia kepada masyarakat manusia dengan banyak: tenaga yang tersimpan selama jutaan tahun, bukan otot, angin, air dan kayu.</p>
      <table class="data">
        <tr><th>tahun</th>${M.COAL.map(r => `<th>${r[0]}</th>`).join('')}</tr>
        <tr><td>arang batu Britain, juta tan (kira-kira)</td>${M.COAL.map(r => `<td>${r[1]}</td>`).join('')}</tr>
      </table>
      <p>(Anggaran sebelum 1854, angka rasmi selepasnya.) Rajah ini ialah enjin rasuk Watt yang sedang bekerja: wap (${red('red')}) dari dandang menolak omboh ke bawah dan kemudian ke atas, pemeluwap sejuk (${blue('blue')}) menerima wap yang telah digunakan, rasuk bergoyang dan engkol memutarkan roda tenaga, yang menggerakkan kilang.</p>`,
    cam: { target: [ST.engine + 1.6, 1.9, 0], az: 0, el: 12, dist: 34 }, lit: 'cylinder', look: { rev: 0 }, scene: 'engine',
    fig: "Enjin wap Watt",
  },
  {
    kicker: '5.4', title: "Perindustrian merebak dalam tempoh 1750 hingga 1900", sub: "perbezaan besar",
    body: `
      <p class="lede">Dari Britain, pengeluaran kilang merebak pada 1800-an ke bahagian lain barat laut Eropah, kemudian ke Amerika Syarikat, Rusia dan Jepun. Di tempat ia tiba, pengeluaran melonjak; di tempat ia tidak tiba, industri lama kehilangan pasarannya.</p>
      <p><b>Belgium</b>, dengan arang batu dan besi, ialah yang pertama di benua Eropah mengikutinya. <b>Perancis</b> berindustri dengan lebih perlahan. <b>Negeri-negeri Jerman</b>, yang bersatu dalam kesatuan kastam (Zollverein, 1834) dan kemudian bersatu pada ${ev('Germany')}, menjadi peneraju Eropah dalam keluli, bahan kimia dan barangan elektrik menjelang 1900. Di <b>Amerika Syarikat</b>, Samuel Slater menyalin mesin pemintal British dari ingatan (1790), New England dipenuhi kilang tekstil, dan selepas Perang Saudara, kereta api, keluli dan minyak menjadikannya ekonomi perindustrian terbesar di dunia. <b>Rusia</b> dan <b>Jepun</b> berindustri lewat dan dengan pimpinan negara yang kuat (5.6).</p>
      <p><b>Kemerosotan di tempat lain.</b> Pengeluaran berkuasa wap di Eropah dan Amerika Syarikat menyumbang kepada kemerosotan bahagian Timur Tengah dan Asia dalam pembuatan dunia. Kapas buatan mesin British dijual lebih murah daripada kain tenunan tangan India, yang pernah menjadi pengeksport tekstil terbesar di dunia; India menjadi pembekal kapas mentah dan pasaran bagi barangan British. Pembinaan kapal di India dan Asia Tenggara, kilang besi di India serta pengeluaran tekstil di India dan Mesir semuanya merosot.</p>
      <table class="data">
        <tr><th>bahagian pembuatan dunia, %</th>${Y.map(y => `<th>${y}</th>`).join('')}</tr>
        ${['uk', 'germany', 'france', 'russia', 'usa', 'japan', 'china', 'india'].map(k => `<tr><td>${S[k].name}</td>${S[k].v.map(v => `<td>${v}</td>`).join('')}</tr>`).join('')}
        <tr><td>Eropah (semua, bersama Rusia)</td>${M.SHARE_EUROPE.map(v => `<td>${v}</td>`).join('')}</tr>
      </table>
      <p>(Anggaran Paul Bairoch, seperti yang dijadualkan oleh Paul Kennedy. Angka awal bagi Asia tidak pasti, tetapi setiap anggaran menunjukkan peralihan itu.) Pada ${Y[0]}, China dan India bersama-sama menghasilkan ${(M.shareCol('china', 1750) + M.shareCol('india', 1750)).toFixed(1)}% barangan buatan dunia dan Britain ${sh('uk', 1750)}; menjelang ${Y[5]}, China dan India menghasilkan ${(M.shareCol('china', 1900) + M.shareCol('india', 1900)).toFixed(1)}%, Britain ${sh('uk', 1900)} dan Amerika Syarikat ${sh('usa', 1900)}. Ahli sejarah menyebutnya <b>perbezaan besar</b> antara Barat yang berindustri dengan negara lain.</p>
      <p>Rajah ini menaikkan setiap negara mengikut bahagiannya apabila tahun berlalu: ${red('red')} Britain, Eropah barat dan Amerika Syarikat, ${blue('blue')} China dan India, kelabu Rusia dan Jepun.</p>`,
    cam: { target: [ST.world, 0, 0.6], az: 0, el: 46, dist: 96 }, lit: 'uk', look: { net: 0 }, scene: 'world',
    fig: "Bahagian dalam pembuatan dunia",
  },
  {
    kicker: '5.5', title: "Teknologi Zaman Perindustrian", sub: "kereta api, kapal wap dan telegraf",
    body: `
      <p class="lede">Kereta api, kapal wap dan telegraf memungkinkan penerokaan, pembangunan dan perhubungan dengan kawasan pedalaman di seluruh dunia, lalu meningkatkan perdagangan dan penghijrahan. Jarak, yang diukur dengan masa, mengecil.</p>
      <p><b>Kereta api.</b> <i>Rocket</i> George Stephenson memenangi ujian pada ${R.rocket}, dan Landasan Kereta Api Liverpool dan Manchester (${R.lm}) ialah laluan antara bandar pertama yang digerakkan oleh wap. Kereta api membuka benua: laluan pertama India sepanjang ${R.indiaMiles} batu dari Bombay pada ${R.india}; landasan kereta api rentas benua A.S. bercantum pada ${R.uspac}; Canadian Pacific sampai ke Pasifik pada ${R.cpr}; Rusia memulakan Trans-Siberia pada ${M.WITTE.transsib}. Kereta api membawa bahan mentah ke pelabuhan dan kilang, barangan ke pasaran, dan peneroka ke pedalaman.</p>
      <p><b>Kapal wap.</b> Wap membebaskan kapal daripada angin. <i>Great Western</i> merentasi Atlantik dalam kira-kira ${R.gwDays} hari pada ${R.greatWestern}, kira-kira separuh masa yang diambil kapal layar ke arah barat; kapal wap besi dan keluli kemudian lebih besar dan lebih laju. Kapal wap sungai membawa perdagangan dan tentera menyusuri Niger, Yangzi dan Mississippi. <b>Terusan Suez</b> (${R.suez}) memendekkan pelayaran dari Britain ke India sejauh beribu-ribu batu, dan stesen pengisian arang batu untuk kapal wap menjadi sasaran empayar.</p>
      <p><b>Telegraf</b> menghantar mesej sebagai denyutan elektrik: talian Samuel Morse dari Washington ke Baltimore dibuka pada ${R.morse}. Kabel di bawah Atlantik berfungsi seketika pada ${R.cable1858}; yang tahan lama menyusul pada ${R.cable}, dan menjelang ${M.ROUTES.find(r => r.key === 'redsea').y} London dapat menghubungi Bombay melalui kabel. Berita, harga dan pesanan yang dahulu mengambil masa berminggu-minggu dengan kapal kini mengambil masa beberapa minit atau jam. Telefon (${R.telephone}) menyusul.</p>
      <table class="data">
        <tr><th>tahun</th><th>hubungan</th><th>jenis</th></tr>
        ${M.ROUTES.slice().sort((a, b) => a.y - b.y).map(r => `<tr><td>${r.y}</td><td>${r.name}</td><td>${{ rail: 'railway', cable: "kabel telegraf", steam: "laluan kapal wap" }[r.kind]}</td></tr>`).join('')}
      </table>
      <p>Ciptaan lain pada zaman itu: <b>proses Bessemer</b> (${ev("Keluli Bessemer")}) untuk keluli murah, cahaya dan kuasa elektrik, pewarna dan baja kimia, serta enjin pembakaran dalam. Ahli sejarah kadangkala menyebutnya <b>Revolusi Perindustrian Kedua</b>.</p>
      <p>Rajah ini melukis hubungan itu apabila tahunnya tiba: ${red('red')} kereta api, ${blue('blue')} kabel telegraf (satu mesej berjalan di sepanjang setiap kabel), kelabu laluan kapal wap.</p>`,
    cam: { target: [ST.world + 0.5, 0, 0.3], az: 0, el: 66, dist: 94 }, lit: 'rt_suez', look: { net: 1 }, scene: 'net',
    fig: "Kereta api, kapal wap dan kabel",
  },
  {
    kicker: '5.6', title: "Perindustrian: peranan kerajaan dari 1750 hingga 1900", sub: "negara membina industri",
    body: `
      <p class="lede">Di Britain dan Amerika Syarikat, usahawan swasta memimpin perindustrian. Apabila kuasanya menjadi jelas, sebilangan kecil negara dan kerajaan bertekad untuk berindustri dengan sengaja, menggunakan wang negara, kilang negara dan landasan kereta api yang dibina negara.</p>
      <p><b>Mesir di bawah Muhammad Ali</b> (m. ${M.EGYPT.from}–${M.EGYPT.to}). Gabenor Uthmaniyah di Mesir itu membina tentera moden dan, untuk membekalkannya, <b>kilang tekstil kapas</b>, gudang senjata dan limbungan kapal milik negara, dengan kakitangan penasihat Eropah dan dibiayai oleh monopoli negara ke atas tanaman seperti kapas serat panjang. Projek itu goyah: perjanjian Anglo-Uthmaniyah ${M.EGYPT.balta} membuka Mesir kepada barangan British yang murah, kuasa-kuasa besar memaksanya mengecilkan tenteranya pada 1841, dan kilang-kilang merosot. Mesir menjadi pengeksport kapas mentah, terbeban dengan hutang, dan Britain menduduki Mesir pada ${M.EGYPT.british}.</p>
      <p><b>Jepun Meiji.</b> Kedatangan kapal perang A.S. di bawah Matthew Perry (1853–1854) dan perjanjian tidak adil menunjukkan kelemahan Jepun. Dalam <b>Pemulihan Meiji</b> ${M.MEIJI.y}, para pembaharu yang memerintah atas nama maharaja bertekad menjadikan Jepun cukup kuat untuk menentang Barat: “negara kaya, tentera kuat.” Misi Iwakura (${M.MEIJI.iwakura[0]}–${M.MEIJI.iwakura[1]}) mempelajari institusi Barat. Negara memansuhkan keistimewaan samurai, memperkenalkan kerahan tenaga tentera (${M.MEIJI.conscription}), cukai tanah dan perlembagaan (${M.MEIJI.constitution}); ia membina landasan kereta api Tokyo–Yokohama (${M.MEIJI.rail}) dan kilang contoh seperti Kilang Sutera Tomioka (${M.MEIJI.tomioka}), kemudian menjual banyak daripadanya kepada syarikat swasta, yang berkembang menjadi <b>zaibatsu</b>, konglomerat keluarga seperti Mitsui dan Mitsubishi. Kilang Besi Keluli Yawata yang dikendalikan negara dibuka pada ${M.MEIJI.yawata}. Jepun menjadi kuasa perindustrian dan <b>kuasa empayar</b>: ia mengalahkan China pada 1894–1895 dan Rusia pada 1904–1905.</p>
      <p><b>Rusia.</b> Selepas membebaskan hamba abdi (${ev("Hamba abdi dibebaskan")}), tsar menggalakkan industri dari atas. <b>Sergei Witte</b>, menteri kewangan ${M.WITTE.from}–${M.WITTE.to}, menaikkan tarif untuk melindungi industri Rusia, banyak berhutang dari luar negara (terutamanya dari Perancis), meletakkan rubel pada standard emas (${M.WITTE.gold}) dan membina <b>Landasan Kereta Api Trans-Siberia</b> (bermula ${M.WITTE.transsib}, hingga ke Vladivostok menjelang ${M.WITTE.through}). Pengeluaran arang batu, besi dan minyak melonjak pada 1890-an.</p>
      <table class="data">
        <tr><th></th><th>Mesir</th><th>Jepun</th><th>Rusia</th></tr>
        <tr><td>pemimpin</td><td>Muhammad Ali</td><td>kerajaan Meiji</td><td>tsar; Witte</td></tr>
        <tr><td>matlamat</td><td>sebuah tentera dan kemerdekaan daripada Uthmaniyah</td><td>menentang Barat, kemudian menyaingi mereka</td><td>mengekalkan kedudukan dengan kuasa-kuasa besar</td></tr>
        <tr><td>hasil menjelang 1900</td><td>kilang merosot; pengeksport kapas mentah, di bawah pendudukan British</td><td>sebuah empayar perindustrian yang sedang meningkat</td><td>pertumbuhan pesat, tetapi lewat dan bergantung pada pinjaman asing</td></tr>
      </table>
      <p>Rajah ini berjalan dari ${M.STATE.y0} hingga ${M.STATE.y1}: setiap negara naik apabila negaranya mendorong industri (${red('red')} Mesir dan Jepun, kelabu Rusia), pin menandakan kilang, landasan kereta api dan kilang keluli, dan Trans-Siberia membesar merentasi Asia.</p>`,
    cam: { target: [ST.state + 4.0, 0, -3.0], az: 0, el: 60, dist: 70 }, lit: 'japanstate', look: {}, scene: 'state',
    fig: "Negara dan industri",
  },
  {
    kicker: '5.7', title: "Perkembangan dan inovasi ekonomi dalam Zaman Perindustrian", sub: "modal, syarikat dan pasaran",
    body: `
      <p class="lede">Kapitalisme perindustrian memerlukan wang yang sangat banyak, untuk membina kilang, landasan kereta api dan kapal, serta cara baharu untuk mengumpul, memindahkan dan melindunginya. Abad 1800-an melahirkan semua itu, bersama satu ideologi bahawa ekonomi berfungsi terbaik apabila kerajaan membiarkannya.</p>
      <p><b>Laissez-faire.</b> Dalam <i>The Wealth of Nations</i> (${F.smith}), <b>Adam Smith</b> berhujah bahawa individu yang mengejar keuntungan sendiri dalam pasaran bebas “dipandu oleh tangan yang tidak kelihatan” untuk memberi manfaat kepada masyarakat, dan bahawa pembahagian kerja melipatgandakan pengeluaran. Dia mengecam merkantilisme, sistem lama monopoli dan tarif yang diberikan negara. <b>John Stuart Mill</b> mengembangkan ekonomi liberal dan, dalam <i>On Liberty</i> (1859), hujah untuk kebebasan individu, sambil menerima beberapa pembaharuan. Britain memansuhkan Undang-Undang Jagung, tarif ke atas bijirin, pada 1846 dan bergerak ke arah perdagangan bebas.</p>
      <p><b>Instrumen kewangan.</b> Skala industri menggalakkan institusi kewangan baharu:</p>
      <table class="data">
        <tr><th>inovasi</th><th>fungsinya</th><th>contoh</th></tr>
        <tr><td>bursa saham</td><td>membenarkan pelabur membeli dan menjual saham syarikat</td><td>Bursa Saham London (secara rasmi ${F.lse}); New York (${F.nyse})</td></tr>
        <tr><td>perbadanan liabiliti terhad</td><td>pemegang saham hanya boleh kehilangan apa yang dilaburkan, bukan rumah mereka</td><td>Akta Liabiliti Terhad Britain (${F.limited})</td></tr>
        <tr><td>insurans</td><td>menyebarkan risiko kapal karam, kebakaran dan kematian</td><td>Lloyd’s of London</td></tr>
        <tr><td>standard emas</td><td>mata wang boleh ditukar kepada berat emas yang tetap, menstabilkan pertukaran dan pinjaman</td><td>Britain (${F.ukGold}), Jerman (${F.deGold}), A.S. (${F.usGold})</td></tr>
      </table>
      <p><b>Perniagaan transnasional</b> berkembang untuk beroperasi merentasi sempadan dan empayar. <b>Hong Kong and Shanghai Banking Corporation</b> (HSBC, ${F.hsbc}) membiayai perdagangan di China dan Asia Tenggara; <b>Lever Brothers</b> (${F.lever}; sebahagian Unilever sejak ${F.unilever}) membuat sabun daripada minyak sawit yang diperoleh dari empayar tropika Britain dan Afrika. Barangan pengguna keluaran besar-besaran dijual melalui pengiklanan, nama jenama dan gedung serbaneka baharu seperti Le Bon Marché di Paris (${F.bonMarche}).</p>
      <p>Rajah ini mengikut aliran wang: modal pemegang saham (${red('red')}) melalui bursa saham masuk ke dalam sebuah syarikat, yang kilangnya menghantar barangan ke pasaran dan membayar dividen (${blue('blue')}) kembali kepada pemegang saham. Di sebelah bursa, simpanan emas yang menyokong mata wang.</p>`,
    cam: { target: [ST.capital + 0.4, 1.0, 0.2], az: 0, el: 18, dist: 27 }, lit: 'exchange', look: {}, scene: 'capital',
    fig: "Bagaimana sebuah syarikat mengumpul modal",
  },
  {
    kicker: '5.8', title: "Reaksi terhadap ekonomi perindustrian dari 1750 hingga 1900", sub: "kesatuan sekerja, sosialisme dan pembaharuan",
    body: `
      <p class="lede">Kapitalisme perindustrian menjadikan sebilangan orang kaya dan ramai orang miskin, dan ia mengubah cara mereka bekerja. Pekerja, golongan intelektual dan kerajaan bertindak balas dengan cara berbeza: berorganisasi, membayangkan alternatif, melakukan pembaharuan, atau menentang.</p>
      <p><b>Pekerja berorganisasi.</b> Di negara perindustrian, ramai pekerja menubuhkan <b>kesatuan sekerja</b> untuk memperbaik keadaan kerja, mengehadkan waktu kerja dan memenangi gaji lebih tinggi, selalunya melalui mogok. Tindak balas awal kadangkala ganas: golongan <b>Luddite</b> (${L.luddites[0]}–${L.luddites[1]}) memecahkan mesin yang mengambil pekerjaan mereka. Golongan <b>Chartist</b> (bermula ${L.charter}) menuntut hak mengundi untuk lelaki pekerja. Kesatuan sekerja Britain menubuhkan Kongres Kesatuan Sekerja pada ${L.tuc}. Gerakan pekerja dan parti politik seperti Sosial Demokrat Jerman berkembang di seluruh Eropah.</p>
      <p><b>Sosialisme.</b> Sosialis utopia seperti Robert Owen, yang menjalankan kilang contoh di New Lanark dan mengasaskan New Harmony di Indiana (${L.harmony}), mencuba komuniti koperasi. <b>Karl Marx</b> dan Friedrich Engels, dalam <i>The Communist Manifesto</i> (${L.manifesto}), berhujah bahawa “sejarah semua masyarakat yang wujud setakat ini ialah sejarah pertentangan kelas,” bahawa kelas pekerja perindustrian (proletariat) akan menggulingkan pemilik modal (borjuasi), dan bahawa harta persendirian akan dimansuhkan. <i>Das Kapital</i> karya Marx menyusul pada ${L.kapital}.</p>
      <p><b>Pembaharuan.</b> Kerajaan meluluskan undang-undang untuk mengurangkan penyalahgunaan yang paling teruk. Akta Kilang Britain ${ev("Akta Kilang")} melarang kanak-kanak di bawah sembilan tahun bekerja di kilang tekstil dan mengehadkan waktu kerja kanak-kanak yang lebih tua; akta kemudian memendekkan lagi seminggu bekerja:</p>
      <table class="data">
        <tr><th>Akta Kilang</th><th>seminggu bekerja yang sah, umur 13–18, kilang tekstil</th></tr>
        ${M.HOURS.map(([y, h]) => `<tr><td>${y}</td><td>${h} jam</td></tr>`).join('')}
      </table>
      <p>Di Jerman, Bismarck, dengan harapan melemahkan golongan sosialis, memperkenalkan insurans kesihatan, kemalangan dan hari tua kebangsaan yang pertama (${L.bismarck[0]}–${L.bismarck[1]}). Para pembaharu juga mendesak undang-undang pendidikan awam, sanitasi dan perumahan.</p>
      <p><b>Pembaharuan dan penentangan di luar Barat perindustrian.</b> Sesetengah negara di Asia dan Afrika berusaha memodenkan ekonomi dan tentera mereka sebagai tindak balas terhadap kuasa perindustrian, dan menghadapi tentangan daripada golongan elit yang mapan. Pembaharuan <b>Tanzimat</b> Uthmaniyah (${L.tanzimat[0]}–${L.tanzimat[1]}) menyusun semula undang-undang, sekolah dan tentera serta menjanjikan kesaksamaan kepada semua rakyat; perlembagaan ${L.ottoConst} digantung oleh Sultan Abdul Hamid II dua tahun kemudian. Di China, <b>Gerakan Pengukuhan Diri</b> (${L.selfStr[0]}–${L.selfStr[1]}) membina gudang senjata dan limbungan kapal seperti Arsenal Jiangnan (${L.jiangnan}) sambil mengekalkan pemerintahan Konfusianisme; pegawai konservatif mengehadkannya, kekalahan kepada Jepun pada ${L.selfStr[1]} mendedahkan kelemahannya, dan Maharani Dowager Cixi menamatkan <b>Pembaharuan Seratus Hari</b> ${L.hundredDays}. <b>Pemberontakan Boxer</b> (${L.boxers[0]}–${L.boxers[1]}) beralih menjadi ganas terhadap orang asing dan penganut Kristian China.</p>
      <p>Rajah ini: kilang berjalan, pekerjanya (${red('red')}) keluar mogok di bawah sepanduk, lalu kembali bekerja; di sebelahnya, seminggu bekerja yang sah (${blue('blue')}) memendek akta demi akta.</p>`,
    cam: { target: [ST.labor + 0.7, 1.6, 0.2], az: 0, el: 14, dist: 31 }, lit: 'strikers', look: {}, scene: 'labor',
    fig: "Mogok, dan undang-undang",
  },
  {
    kicker: '5.9', title: "Masyarakat dan Zaman Perindustrian", sub: "kelas baharu, bandar baharu",
    body: `
      <p class="lede">Perindustrian mengubah masyarakat: siapa manusia itu, di mana mereka tinggal dan bagaimana keluarga bekerja. Ia melahirkan <b>kelas pertengahan</b> yang baharu dan <b>kelas pekerja</b> perindustrian, serta memindahkan berjuta-juta orang dari desa ke bandar yang berkembang pesat dan sesak.</p>
      <p><b>Kelas baharu.</b> Pemilik kilang, saudagar, jurubank, pengurus dan golongan profesional membentuk <b>kelas pertengahan</b> (borjuasi) yang berkembang, yang menghargai pendidikan, kejimatan dan kehormatan serta memperoleh kuasa politik. <b>Kelas pekerja</b> hidup dengan upah yang boleh terhenti akibat kemelesetan atau kecederaan, bekerja berjam-jam di bawah jam dan mandur, dan menghadapi mesin yang berbahaya. Golongan elit pemilik tanah yang lama kehilangan kekayaan dan kuasa secara relatif, walaupun mereka mengekalkan banyak kedudukan mereka.</p>
      <p><b>Keluarga dan jantina.</b> Kerja meninggalkan rumah. Wanita dan kanak-kanak bekerja di kilang tekstil dan lombong, selalunya dengan gaji lebih rendah daripada lelaki. Dalam keluarga kelas pertengahan, cita-cita <b>ruang berasingan</b> mengehadkan wanita yang dihormati kepada rumah dan keluarga sementara lelaki keluar bekerja; keluarga kelas pekerja jarang mampu berbuat demikian. Sepanjang abad itu, undang-undang buruh kanak-kanak dan persekolahan mengeluarkan kanak-kanak daripada kilang.</p>
      <p><b>Pembandaran.</b> Bandar berkembang lebih pantas daripada kemampuan sesiapa untuk menempatkan atau membersihkannya. Menjelang kira-kira ${M.URBAN.half}, separuh penduduk Britain tinggal di bandar. Manchester, “Cottonopolis”:</p>
      <table class="data">
        <tr><th>banci</th>${M.MANCH.map(r => `<th>${r[0]}</th>`).join('')}</tr>
        <tr><td>Manchester (kira-kira)</td>${M.MANCH.map(r => `<td>${n(r[1] * 1000)}</td>`).join('')}</tr>
        <tr><td>London (kira-kira)</td>${M.LONDON.map(r => `<td>${r[1]} juta</td>`).join('')}</tr>
      </table>
      <p>Para pekerja berhimpit di rumah teres belakang-bertemu-belakang dan bilik bawah tanah tanpa air bersih atau pembetung; asap arang batu menggelapkan udara. Taun menyerang pada 1832, 1848–1849 dan 1854; John Snow mengesan satu wabak di London (1854) kepada satu pam air. Laporan Edwin Chadwick pada 1842 mendapati purata umur kematian di Manchester ialah:</p>
      <table class="data">
        <tr><th>kelas</th><th>purata umur kematian</th></tr>
        ${M.CHADWICK.map(([c, a]) => `<tr><td>${c}</td><td>${a}</td></tr>`).join('')}
      </table>
      <p>(Kematian bayi menurunkan setiap purata.) Friedrich Engels menggambarkan bandar itu dalam <i>The Condition of the Working Class in England</i> (1845). Kemudian pada abad itu, pembetung, air bersih, kod bangunan dan taman perlahan-lahan memperbaik kehidupan bandar.</p>
      <p>Rajah ini: Manchester membesar di sekeliling kilangnya, satu rumah teres ${red('red')} bagi setiap ${n(M.CITY.perHouse * 1000)} orang; ${blue('blue')} vila kelas pertengahan timbul di pinggir, jauh daripada asap; di belakangnya, penduduk pada kertas graf.</p>`,
    cam: { target: [ST.city + 0.4, 1.4, 0.3], az: 0, el: 24, dist: 29 }, lit: 'terraces', look: {}, scene: 'city',
    fig: "Bandar perindustrian",
  },
  {
    kicker: '5.10', title: "Kesinambungan dan perubahan dalam Zaman Perindustrian", sub: "apa yang berubah, dan apa yang tidak",
    body: `
      <p class="lede">Menerangkan kesinambungan dan perubahan bermakna menamakan apa yang berubah, apa yang kekal sama, dan sebabnya. Antara ${M.PERIOD.from} dan ${M.PERIOD.to}, perubahannya amat besar, tetapi banyak bahagian dunia lama berterusan.</p>
      <table class="data">
        <tr><th></th><th>berubah</th><th>berterusan</th></tr>
        <tr><td>kerja dan tenaga</td><td>kilang, buruh bergaji, arang batu dan wap di negara perindustrian</td><td>kebanyakan penduduk dunia masih bertani; pengeluaran dengan tangan berterusan di luar teras perindustrian</td></tr>
        <tr><td>ekonomi dunia</td><td>Barat yang berindustri mengambil bahan mentah dan menjual barangan ke seluruh dunia; bahagian Asia dalam pembuatan runtuh</td><td>perdagangan global, yang sudah terjalin sejak 1500-an, terus berkembang di sepanjang laluan laut lama</td></tr>
        <tr><td>pemerintahan</td><td>republik dan perlembagaan; nasionalisme; negara baharu di benua Amerika, Itali dan Jerman</td><td>monarki dan empayar daratan (Rusia, Uthmaniyah, China Qing, Austria-Hungary) bertahan hingga 1900</td></tr>
        <tr><td>buruh dan hak</td><td>perdagangan hamba dan perhambaan dimansuhkan; sistem hamba abdi berakhir di Rusia</td><td>buruh paksaan berterusan dalam bentuk baharu, seperti perhambaan terikat kontrak; wanita hampir di mana-mana tidak boleh mengundi</td></tr>
        <tr><td>masyarakat</td><td>kelas pertengahan dan kelas pekerja; pembandaran pesat</td><td>golongan elit pemilik tanah mengekalkan banyak kedudukan mereka; patriarki kekal</td></tr>
      </table>
      <p><b>Mengapa berubah?</b> Idea Pencerahan memberi orang alasan untuk menggulingkan raja dan memansuhkan perhambaan; perindustrian memberi beberapa negara kekayaan dan senjata untuk menguasai yang lain, latar belakang bagi imperialisme dalam Unit 6. <b>Mengapa berterusan?</b> Industri merebak perlahan dan tidak sekata; golongan elit menentang pembaharuan; dan negara baharu, seperti negara Amerika Latin, sering mengekalkan hierarki sosial lama mereka.</p>
      <p><b>Perbandingan.</b> Perindustrian di Britain dipimpin oleh perusahaan swasta selama satu abad; di Jepun dan Rusia ia didorong oleh negara dalam beberapa dekad. Revolusi Amerika dan Haiti kedua-duanya memenangi kemerdekaan, tetapi hanya Haiti yang turut menamatkan perhambaan. Revolusi Amerika Latin menggantikan pemerintahan Sepanyol sambil membiarkan golongan elit Creole terus berkuasa.</p>
      <p>Rajah ini ialah zaman itu pada satu jalur: ${red('red')} revolusi politik dan negara baharu di atas garisan, ${blue('blue')} industri dan teknologi di bawahnya, kelabu pembaharuan dan tindak balas.</p>`,
    cam: { target: [ST.time - 0.3, 0.6, 0], az: 0, el: 12, dist: 58 }, lit: 'timeline', look: {}, scene: 'time',
    fig: "Tempoh itu pada satu jalur",
  },
];

const shareFacts = k => s => { const y = M.shareYear(s.c); return [['year', `${Math.round(y)}`], ['share', `${M.shareAt(k, y).toFixed(1)}%`], ['1750 → 1900', `${S[k].v[0]}% → ${S[k].v[5]}%`]]; };
const bookPlate = b => ({ text: `${b.who}, <i>${b.title}</i> (${b.y}): ${b.idea}.`, facts: () => [['published', `${b.y}`], ['idea', b.idea], ['fed', M.DOCS.filter(d => d.from.includes(b.key)).map(d => d.name).join('; ') || '—']] });
const routePlate = r => ({ text: `${r.name}, ${r.y0 ? `dibina ${r.y0}–${r.y}` : `from ${r.y}`}.`, facts: () => [['opened', `${r.y}`], ['kind', { rail: 'railway', cable: "kabel telegraf", steam: "laluan kapal wap" }[r.kind]]] });

export const PLATES = {
  nations: { text: "Negara baharu di benua Amerika, setiap satu merah sejak kemerdekaannya; di Eropah, Greece, Belgium, Itali dan Jerman apabila mereka merdeka atau bersatu. Sempadan hari ini mewakili sempadan lama: skema tentang bila, bukan tinjauan tentang di mana.", facts: s => { const y = M.atlYear(s.c), r = M.NATIONS.filter(x => x.d1 <= y).map(x => x.name); return [['year', `${Math.round(y)}`], ['latest', r.length ? r[r.length - 1] : '—'], ["bebas atau bersatu", `${r.length} of ${M.NATIONS.length}`]]; } },
  colonies: { text: "Tanah jajahan yang diperintah dari Eropah. Menjelang 1900, yang tinggal di benua Amerika kebanyakannya milik British (Kanada, Caribbean, Guiana), Belanda, Perancis dan Denmark; Sepanyol kehilangan Cuba dan Puerto Rico pada 1898.", facts: () => [["masih tanah jajahan pada 1900", "Kanada (dominion berkerajaan sendiri sejak 1867), Jamaica, Guiana, Greenland"]] },
  empires: { text: "Tanah air empayar: Britain, Sepanyol, Portugal, Perancis dan Belanda. Sepanyol dan Portugal kehilangan hampir seluruh empayar Amerika mereka menjelang 1826.", facts: () => [["Sepanyol", "kehilangan tanah besar menjelang 1826"], ["Portugal", "Brazil merdeka 1822"], ["Britain", "kehilangan tiga belas tanah jajahan 1783"]] },
  revfrance: { text: `Perancis revolusi: dari jatuhnya Bastille (${M.FRANCE_REV[0]}) melalui republik (1792) hingga empayar Napoleon (${M.FRANCE_REV[1]}).`, facts: () => [['revolution', `${M.FRANCE_REV[0]}`], ['republic', '1792'], ["Napoleon maharaja", `${M.FRANCE_REV[1]}`]] },
  revs: { text: "Revolusi dan gerakan nasionalis, setiap pin timbul pada tahunnya, dari Philadelphia (1776) hingga Havana (1898).", facts: s => { const r = M.revAt(M.atlYear(s.c)); return [['year', `${Math.round(M.atlYear(s.c))}`], ['latest', r ? `${r.name}, ${r.y}: ${r.text}` : '—']]; } },
  ...Object.fromEntries(M.BOOKS.map(b => [b.key, bookPlate(b)])),
  independence: { text: "Deklarasi Kemerdekaan (1776), ditulis terutamanya oleh Thomas Jefferson: hak asasi, pemerintahan atas persetujuan, dan hak untuk memansuhkan kerajaan yang memusnahkannya. Idea Locke, hampir perkataan demi perkataan.", facts: () => [['adopted', "4 Julai 1776"], ["bersumberkan", "Locke"]] },
  rights: { text: "Deklarasi Hak Asasi Manusia dan Warganegara (Ogos 1789): hak sama rata, kedaulatan pada bangsa, undang-undang sebagai kehendak umum, pengasingan kuasa.", facts: () => [['adopted', "Ogos 1789"], ["bersumberkan", "Locke, Montesquieu, Rousseau"]] },
  boiler: { text: "Dandang: api arang batu mendidihkan air; wap pergi melalui paip ke silinder.", facts: () => [['fuel', 'coal']] },
  cylinder: { text: "Silinder, dipotong. Wap masuk di atas omboh dan menolaknya ke bawah, kemudian di bawahnya dan menolaknya ke atas: enjin dwi-tindakan Watt.", facts: s => [['stroke', Math.cos(M.crank(s.c)) > 0 ? 'down' : 'up'], ["lejang ditunjukkan", `${M.ENGINE.strokes / M.RUN * 60} seminit`]] },
  condenser: { text: `Pemeluwap berasingan Watt (${M.ENGINE.watt}): wap yang telah digunakan disejukkan dalam bekas yang disimpan dalam air sejuk, jadi silinder tidak perlu disejukkan dan dipanaskan semula setiap lejang. Ia mengurangkan penggunaan bahan api kira-kira tiga perempat berbanding enjin Newcomen.`, facts: () => [['patent', `${M.ENGINE.watt}`], ['before', `Newcomen, ${M.ENGINE.newcomen}`]] },
  beam: { text: "Rasuk bergoyang pada tiangnya: omboh menarik satu hujung, rod penyambung tergantung dari hujung yang lain.", facts: () => [] },
  flywheel: { text: `Engkol dan roda tenaga menukar goyangan menjadi putaran, cukup mantap untuk menggerakkan mesin pemintal dan penenun: enjin berputar Boulton dan Watt (${M.ENGINE.rotary}).`, facts: () => [["enjin berputar", `${M.ENGINE.rotary}`]] },
  coal: { text: "Pengeluaran arang batu Britain, berjuta-juta tan panjang setahun: anggaran sebelum 1854, penyata rasmi selepasnya. Arang batu menggerakkan enjin, relau dan rumah.", facts: s => { const r = M.coalShown(s.c); return [['shown', r ? `${r[0]}: kira-kira ${r[1]} juta tan` : '—'], ['1750 → 1900', `${M.COAL[0][1]} → ${M.COAL[M.COAL.length - 1][1]} juta tan`]]; } },
  ...Object.fromEntries(Object.entries(S).map(([k, v]) => [k, { text: `${v.name}: bahagian pengeluaran pembuatan dunia, anggaran Bairoch.`, facts: shareFacts(k) }])),
  ...Object.fromEntries(M.ROUTES.map(r => [`rt_${r.key}`, routePlate(r)])),
  egypt: { text: `Mesir di bawah Muhammad Ali (${M.EGYPT.from}–${M.EGYPT.to}): kilang kapas, gudang senjata dan limbungan kapal milik negara untuk mempersenjatai tentera moden. Semuanya pudar selepas perjanjian ${M.EGYPT.balta} membuka Mesir kepada barangan British.`, facts: s => [['year', `${Math.round(M.stateYear(s.c))}`], ["dorongan negara", `${Math.round(100 * M.egyptPush(M.stateYear(s.c)))}%`]] },
  japanstate: { text: `Jepun Meiji, sejak ${M.MEIJI.y}: negara membina landasan kereta api, kilang contoh dan limbungan kapal, kemudian menjual banyak daripadanya kepada zaibatsu.`, facts: s => [['year', `${Math.round(M.stateYear(s.c))}`], ['railway', `${M.MEIJI.rail}`], ["kilang Tomioka", `${M.MEIJI.tomioka}`], ["keluli Yawata", `${M.MEIJI.yawata}`]] },
  russiastate: { text: `Rusia: industri didorong dari atas selepas hamba abdi dibebaskan (1861), dan terutamanya di bawah Sergei Witte (${M.WITTE.from}–${M.WITTE.to}): tarif, pinjaman asing, emas, kereta api.`, facts: () => [["standard emas", `${M.WITTE.gold}`], ['loans', "kebanyakannya Perancis"]] },
  transsib: { text: `Landasan Kereta Api Trans-Siberia, dari Moscow ke Vladivostok: bermula ${M.WITTE.transsib}, siap menjelang ${M.WITTE.through} (melalui Manchuria; laluan sepenuhnya dalam Rusia pada 1916).`, facts: s => [["dibina (ditunjukkan)", `${Math.round(100 * M.transsibU(M.stateYear(s.c)))}%`]] },
  statepins: { text: "Kilang, landasan kereta api dan kilang keluli yang dibina atau dikendalikan negara.", facts: () => M.STATE_PINS.map(p => [p.name, `${p.y}`]) },
  investors: { text: "Pemegang saham: ramai pelabur kecil mengumpulkan wang dalam sebuah syarikat. Dengan liabiliti terhad, setiap seorang hanya boleh kehilangan apa yang dilaburkannya.", facts: () => [["liabiliti terhad", `${F.limited} (Britain)`]] },
  exchange: { text: "Bursa saham, tempat saham syarikat dan bon kerajaan dibeli dan dijual.", facts: () => [["London", `${F.lse}`], ["New York", `${F.nyse}`]] },
  gold: { text: "Standard emas: wang kertas yang boleh ditukar kepada berat emas yang tetap. Menjelang 1900, kebanyakan negara perindustrian menggunakannya.", facts: () => [["Britain", `${F.ukGold}`], ['Germany', `${F.deGold}`], ["Amerika Syarikat", `${F.usGold}`]] },
  company: { text: "Syarikat: modal pemegang saham membina dan menjalankan kilang; keuntungannya dibayar sebagai dividen.", facts: () => [['capital', "daripada pemegang saham"], ['returns', 'dividends']] },
  market: { text: "Barangan ke pasaran: dikeluarkan secara besar-besaran, dihantar di dalam dan luar negara, dijual dengan nama jenama dan pengiklanan.", facts: () => [] },
  labmill: { text: "Kilang tekstil: waktu kerja panjang mengikut jam, wanita dan kanak-kanak antara pekerja, asap dari serombong enjin. Asap berhenti semasa pekerja mogok.", facts: s => [['mill', M.strikeOut(s.c) > 0.5 ? "terbiar (mogok)" : 'running']] },
  strikers: { text: "Pekerja mogok: dengan berhenti kerja bersama-sama, sesebuah kesatuan dapat mendesak gaji lebih tinggi dan waktu kerja lebih pendek.", facts: s => [['now', M.strikeOut(s.c) > 0.5 ? "sedang mogok" : "sedang bekerja"], ["TUC ditubuhkan", `${L.tuc}`]] },
  hours: { text: "Seminggu bekerja yang sah bagi remaja berumur 13–18 di kilang tekstil Britain di bawah Akta Kilang. Tiada had untuk mereka sebelum 1833.", facts: s => { const y = M.labYear(s.c), h = M.hoursAt(y); return [['year', `${Math.round(y)}`], ["seminggu bekerja yang sah", h ? `${h} hours` : "tanpa had"]]; } },
  citymill: { text: "Kilang di tengah: bandar membesar di sekeliling kerja, dan asap arang batunya menyelubungi rumah-rumah.", facts: () => [] },
  terraces: { text: `Rumah teres pekerja, satu bagi setiap ${n(M.CITY.perHouse * 1000)} orang, berhimpit paling hampir dengan kilang: rumah belakang-bertemu-belakang, bilik bawah tanah dan halaman dengan tandas dan pam kongsi.`, facts: s => [['year', `${Math.round(M.cityYear(s.c))}`], ["rumah ditunjukkan", `${Math.min(Math.floor(M.manchAt(M.cityYear(s.c)) / M.CITY.perHouse), Math.ceil(M.MANCH[2][1] / M.CITY.perHouse))}`]] },
  villas: { text: "Vila kelas pertengahan di pinggir bandar, di arah angin dari asap: pinggir bandar yang pertama.", facts: () => [["dari kira-kira", `${M.CITY.villas}`]] },
  manchester: { text: "Penduduk Manchester pada banci 1801, 1851 dan 1901 (kira-kira), dihubungkan dengan garis lurus.", facts: s => [['year', `${Math.round(M.cityYear(s.c))}`], ['people', `kira-kira ${Math.round(M.manchAt(M.cityYear(s.c)))},000`]] },
  timeline: { text: "Zaman itu pada satu jalur, 1750–1900. Merah: revolusi politik dan negara baharu; biru: industri dan teknologi; kelabu: pembaharuan dan tindak balas.", facts: s => { const y = M.timeYear(s.c), e = M.eventAt(y); return [['year', `${Math.round(y)}`], ['last', e ? `${e.y}: ${e.text}` : '—']]; } },
};
