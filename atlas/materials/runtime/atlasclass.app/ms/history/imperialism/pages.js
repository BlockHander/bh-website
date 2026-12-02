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
    kicker: "Unit 6", title: "Kesan perindustrian", sub: `c. ${M.UNIT.from}–${M.UNIT.to}`,
    body: `
      <p class="lede">Antara ${M.UNIT.from} dengan ${M.UNIT.to}, kuasa-kuasa perindustrian mengarahkan mesin, wang dan keyakinan baharu mereka ke luar. Menjelang 1914, orang Eropah dan keturunan mereka menguasai kira-kira ${share(1914)}% daripada tanah dunia, dan setiap bahagian Afrika kecuali Ethiopia dan Liberia diperintah dari Eropah.</p>
      <p>Unit ini mempunyai tiga idea besar. Pertama, <b>negara yang berindustri meluaskan</b> empayar yang sedia ada dan membina yang baharu di Afrika, Asia dan Pasifik, melalui perang, diplomasi dan tekanan ekonomi, serta mewajarkannya dengan ideologi seperti <b>Darwinisme Sosial</b> dan <b>“misi bertamadun.”</b> Kedua, bangsa yang ditakluk <b>menentang</b>: dalam perang terbuka, dengan membina negara sendiri, dalam gerakan agama, dan dalam nasionalisme antipenjajah yang pertama. Ketiga, industri <b>membentuk semula ekonomi dunia</b>: wilayah yang jauh dari kilang menjadi <b>ekonomi eksport</b> yang menjual satu atau dua bahan mentah, kuasa-kuasa besar mengamalkan <b>imperialisme ekonomi</b> di China dan Amerika Latin, dan berpuluh juta orang <b>berhijrah</b>, ada yang bebas, ramai yang di bawah kontrak atau dirantai.</p>
      <p>Empayar bukan perkara baharu. Sepanyol dan Portugal memiliki tanah jajahan di Amerika sejak 1500-an, dan Syarikat Hindia Timur Belanda dan British berdagang dan berperang di Asia sejak 1600-an. Yang berubah selepas 1750 ialah sebabnya (kilang memerlukan bahan mentah dan pasaran), kaedahnya (kapal stim, kuinin, senjata api laju tembak) dan rentaknya. Pada 1870 orang Eropah memerintah kira-kira ${M.AFR.share1870}% daripada Afrika, kebanyakannya di pesisir pantai; menjelang 1914 mereka memerintah kira-kira ${M.AFR.share1914}% daripadanya.</p>
      <p>Rajah ialah perebutan itu, petak demi petak, ${M.AFR.from}–${M.AFR.to}: ${red('red')} tempat Britain memerintah, ${blue('blue')} Perancis, kelabu kuasa lain (Raja Leopold II dari Belgium, Jerman, Portugal, Itali dan Sepanyol). Dua negara yang masih merdeka pada 1914 berdiri timbul dalam kertas. Tarikh adalah anggaran, mengikut negara moden: gambaran skema penguasaan, bukan tinjauan.</p>
      <table class="data">
        <tr><th>topik</th><th></th></tr>
        <tr><td>6.1</td><td>Rasional imperialisme</td></tr>
        <tr><td>6.2</td><td>Perluasan negara</td></tr>
        <tr><td>6.3</td><td>Tindak balas peribumi terhadap perluasan negara</td></tr>
        <tr><td>6.4</td><td>Pembangunan ekonomi global</td></tr>
        <tr><td>6.5</td><td>Imperialisme ekonomi</td></tr>
        <tr><td>6.6</td><td>Punca penghijrahan dalam dunia yang saling berhubung</td></tr>
        <tr><td>6.7</td><td>Kesan penghijrahan</td></tr>
        <tr><td>6.8</td><td>Sebab-akibat dalam zaman imperial</td></tr>
      </table>
      <p>Unit 6 membentuk kira-kira ${M.UNIT.share} daripada peperiksaan AP.</p>`,
    cam: { target: [ST.afr, 0, 0.6], az: 0, el: 64, dist: 72 }, lit: 'britain', look: { res: 0, eff: 0 }, scene: 'afr',
    fig: "Perebutan Afrika, 1870–1914",
  },
  {
    kicker: '6.1', title: "Rasional imperialisme dari 1750 hingga 1900", sub: "keuntungan, maruah dan rasa misi",
    body: `
      <p class="lede">Negara perindustrian membina empayar atas sebab kebendaan, iaitu bahan mentah, pasaran dan persaingan, dan menjelaskannya dengan idea: bahawa sesetengah bangsa “layak” memerintah bangsa lain, dan bahawa memerintah mereka ialah satu tanggungjawab.</p>
      <table class="data">
        <tr><th>motif</th><th>maksudnya</th><th>contoh</th></tr>
        <tr><td>ekonomi</td><td>bahan mentah untuk kilang; pasaran untuk barangan buatan kilang; tempat untuk melabur</td><td>kapas untuk kilang di Lancashire; minyak sawit untuk sabun dan gris mesin; getah untuk tayar</td></tr>
        <tr><td>nasionalisme</td><td>tanah jajahan sebagai bukti kehebatan sesebuah negara; persaingan; pelabuhan dan stesen bekalan arang batu untuk tentera laut berkuasa stim</td><td>Perancis selepas kekalahan kepada Prusia (1871); Jerman dan Itali, yang baru bersatu, mahukan “tempat di bawah matahari”</td></tr>
        <tr><td>agama dan “tamadun”</td><td>tanggungjawab menyebarkan agama Kristian, persekolahan dan undang-undang Barat</td><td>mubaligh seperti David Livingstone; <i>mission civilisatrice</i> Perancis</td></tr>
        <tr><td>idea perkauman</td><td>Darwinisme Sosial: bangsa dan kaum bersaing, dan yang “paling layak” harus memerintah</td><td>“The White Man’s Burden” oleh Kipling (${M.IDEAS.kipling.y})</td></tr>
      </table>
      <p><b>Darwinisme Sosial.</b> Charles Darwin menghuraikan pemilihan semula jadi dalam kalangan benda hidup (1859). <b>Herbert Spencer</b> dan lain-lain menerapkan idea itu kepada masyarakat manusia; Spencer mencipta frasa “yang paling layak akan terus hidup” (${M.IDEAS.spencer.y}). Penganut Darwinisme Sosial menyusun bangsa dan kaum mengikut peringkat dan berhujah bahawa penguasaan yang “kuat” ke atas yang “lemah” adalah semula jadi, malah satu kemajuan. Sains perkauman kononnya mengukur susunan itu. Idea-idea ini digunakan untuk mewajarkan penaklukan, dan mengetepikan kematian yang disebabkannya.</p>
      <p><b>Misi bertamadun.</b> Ramai orang Eropah dan Amerika percaya mereka bertanggungjawab “membudayakan” orang lain: menamatkan perdagangan hamba di Afrika, menyebarkan agama, membawa sekolah, hospital, kereta api dan undang-undang. Pertubuhan mubaligh antara orang Eropah yang terawal di kebanyakan Afrika dan Pasifik. Sajak Rudyard Kipling, yang ditujukan kepada Amerika Syarikat ketika merampas Filipina, bermula:</p>
      <blockquote>“Pikullah beban Orang Putih— / Hantarlah yang terbaik daripada baka kamu—”<br>— Rudyard Kipling, “The White Man’s Burden,” ${M.IDEAS.kipling.y}</blockquote>
      <p>Ahli politik Perancis <b>${M.IDEAS.ferry.who}</b>, ketika mempertahankan dasar penjajahan pada ${M.IDEAS.ferry.y}, menggabungkan kedua-dua motif: tanah jajahan akan memberi industri Perancis pasaran, dan “bangsa yang unggul” berkewajipan, katanya, membudayakan yang “rendah.” Pengkritik pada masa itu, di Eropah dan di tanah jajahan, menjawab bahawa misi itu hanyalah kedok untuk penaklukan dan keuntungan.</p>
      <p><b>Kaedahnya.</b> Motif memerlukan kaedah. Bot meriam berkuasa stim membawa kekuatan menyusuri sungai; <b>kuinin</b> (diasingkan pada ${M.IDEAS.quinine}) melindungi orang Eropah daripada malaria, supaya mereka dapat tinggal di Afrika tropika; senapang isi dari belakang dan <b>mesingan Maxim</b> (${M.IDEAS.maxim}), mesingan automatik penuh yang pertama, memberi pasukan kecil kuasa tembakan yang mengatasi lawan. Telegraf dan kabel menghubungkan tanah jajahan dengan ibu negara. Sajak Hilaire Belloc menyebutnya terus terang: “Whatever happens, we have got / The Maxim gun, and they have not.”</p>
      <p>Rajah menunjukkan motif pada empat pelantar, ${red('red')} ekonomi, ${blue('blue')} ideologi, kelabu nasionalisme, dan kaedah dalam kertas; di belakangnya, bahagian tanah dunia yang dimiliki Eropah: kira-kira ${share(1800)}% pada 1800, ${share(1878)}% pada 1878 dan ${share(1914)}% pada 1914 (angka D. K. Fieldhouse, dipetik oleh Daniel Headrick; ia termasuk benua Amerika, yang dihuni keturunan orang Eropah).</p>`,
    cam: { target: [ST.why, 1.4, 0], az: 0, el: 20, dist: 35 }, lit: 'econ', look: {}, scene: 'why',
    fig: "Mengapa empayar?",
  },
  {
    kicker: '6.2', title: "Perluasan negara dari 1750 hingga 1900", sub: "tanah jajahan lama dikukuhkan, empayar baharu dibina",
    body: `
      <p class="lede">Negara yang memiliki tanah jajahan mengukuhkan cengkamannya; kuasa imperial baharu, Jerman, Itali, raja Belgium, Amerika Syarikat dan Jepun, menyertai kuasa lama; dan Afrika dibahagikan dalam masa satu generasi.</p>
      <p><b>Mengukuhkan kawalan: British di India.</b> Syarikat Hindia Timur British, syarikat perdagangan yang mempunyai tenteranya sendiri, menang di <b>Plassey</b> pada ${M.INDIA.plassey} dan pada 1765 mendapat hak mengutip cukai Bengal. Dalam sembilan puluh tahun berikutnya ia menakluk atau melampirkan sebahagian besar benua kecil itu dan memerintah selebihnya melalui putera yang bersekutu. Selepas pemberontakan besar ${M.INDIA.revolt[0]}–${M.INDIA.revolt[1]}, Parlimen membubarkan pemerintahan Syarikat dan Mahkota memerintah India secara langsung dari ${M.INDIA.raj} (<b>Raj British</b>); Permaisuri Victoria menjadi Maharani India pada ${M.INDIA.empress}.</p>
      <p><b>Belanda di Indonesia.</b> Selepas Syarikat Hindia Timur Belanda runtuh (1799), Belanda memerintah wilayahnya sendiri. Ia menumpaskan pemberontakan Putera Diponegoro dalam <b>Perang Jawa</b> (1825–1830) dan melaksanakan <b>Sistem Tanaman Paksa</b> (1830), yang memaksa kampung-kampung Jawa menanam tanaman eksport seperti kopi, gula dan nila untuk kerajaan; ia meluaskan pemerintahannya ke pulau-pulau luar sehingga penaklukan Acheh (1904) dan Bali (1908).</p>
      <p><b>Empayar baharu di Asia dan Pasifik.</b> Perancis merampas Cochinchina (1862) dan membina <b>Indochina Perancis</b> (1887, Laos ditambah 1893). Britain menambah Burma dan Tanah Melayu. <b>Jepun</b>, yang berindustri selepas Pemulihan Meiji, merampas Taiwan selepas mengalahkan China (1895) dan melampirkan Korea (1910). <b>Amerika Syarikat</b> melampirkan Hawaii dan merampas Filipina, Guam dan Puerto Rico daripada Sepanyol pada 1898. Sementara itu pengaruh Sepanyol dan Portugal merosot: kebanyakan Amerika Sepanyol merdeka menjelang 1826, dan Sepanyol kehilangan hampir semua tanah jajahan yang tinggal pada 1898.</p>
      <p><b>Afrika: peperangan dan diplomasi.</b> Pada <b>Persidangan Berlin</b> (${M.BERLIN.from}–${M.BERLIN.to}), ${M.BERLIN.powers} negara, tanpa seorang pun orang Afrika, menetapkan peraturan menuntut tanah Afrika: tuntutan mesti berasaskan “pendudukan berkesan.” Perjanjian, yang sering ditandatangani oleh pemerintah Afrika yang tidak sependapat dengan orang Eropah tentang apa yang diserahkan, dan peperangan penaklukan menyusul. Britain bergerak ke Afrika Barat (Asante, Nigeria) dan dari Mesir ke selatan; <b>Raja Leopold II dari Belgium</b> memerintah Negeri Bebas Congo sebagai miliknya sendiri, sehingga Belgium mengambil alihnya pada 1908 selepas bantahan antarabangsa terhadap buruh paksa dalam perdagangan getah.</p>
      <p><b>Tanah jajahan peneroka.</b> Di sesetengah tempat orang Eropah datang untuk menetap dan merampas tanah: British di Afrika selatan, Australia (dari 1788) dan New Zealand (1840), Perancis di Algeria (dari 1830). <b>Empayar darat</b> turut berkembang: Rusia menakluk Asia Tengah (Tashkent 1865, Samarkand 1868), dan Amerika Syarikat bergerak ke barat merentasi Amerika Utara.</p>
      <p>Rajah ialah Asia, ${M.ASIA.from}–${M.ASIA.to}: ${red('red')} pemerintahan British, ${blue('blue')} Perancis, kelabu Belanda, Rusia, Jepun dan Amerika; petak pucat ialah bekas tanah jajahan Sepanyol dan Portugal. China, Jepun dan Siam (Thailand) kekal merdeka, walaupun tidak terjejas (6.5).</p>`,
    cam: { target: [ST.asia, 0, 0.6], az: 0, el: 64, dist: 78 }, lit: 'britishasia', look: {}, scene: 'asia',
    fig: "Empayar di Asia, 1750–1914",
  },
  {
    kicker: '6.3', title: "Tindak balas peribumi terhadap perluasan negara dari 1750 hingga 1900", sub: "perang, negara baharu, ramalan dan nasionalisme",
    body: `
      <p class="lede">Bangsa yang ditakluk dan diancam tidak sekadar tunduk. Mereka berperang, membina negara yang cukup kuat untuk berunding atau menang, beralih kepada ramalan agama, dan, menjelang akhir abad, menyusun diri sebagai bangsa.</p>
      <p><b>Penentangan langsung dalam empayar.</b> Di Peru, <b>Túpac Amaru II</b> memimpin pemberontakan peribumi besar menentang pemerintahan Sepanyol (1780–1781). Di India pada ${M.INDIA.revolt[0]}, askar India Syarikat, <b>sepoi</b>, memberontak kerana kartrij senapang yang dikatakan disapu lemak lembu dan babi, satu penghinaan kepada penganut Hindu dan Islam, dan kerana pelampiran serta pembaharuan; pemberontakan merebak ke seluruh India utara sebelum ditumpaskan. Di Afrika Barat, <b>Samori Touré</b> memerangi Perancis selama enam belas tahun sehingga ditawan pada 1898; pada 1900 ibu permaisuri Asante, <b>Yaa Asantewaa</b>, memimpin Perang Takhta Emas menentang British.</p>
      <p><b>Negara baharu di pinggir empayar.</b> Sesetengah bangsa membina negara yang mampu berurusan dengan pendatang mengikut syarat sendiri. <b>Bangsa Cherokee</b> menerima pakai perlembagaan bertulis (1827), sukuan aksara dan akhbar; Amerika Syarikat tetap menghalau mereka, dalam Jejak Air Mata (1838–1839). <b>Kerajaan Zulu</b>, yang dibina Shaka pada 1810-an dan 1820-an, memusnahkan satu lajur British di Isandlwana (1879) sebelum dikalahkan. <b>Ethiopia</b>, di bawah Menelik II, membeli senapang dan artileri moden dan mengalahkan Itali di <b>Adwa</b> pada 1896: ia kekal merdeka.</p>
      <p><b>Gerakan agama dan milenarian</b> menjanjikan bahawa iman akan memulihkan dunia seperti dahulu. Pada 1856–1857, nabi Xhosa muda Nongqawuse berkata jika rakyat membunuh lembu mereka, orang mati akan bangkit dan British akan disapu bersih; puluhan ribu orang mati kebuluran. Di Sudan, <b>Muhammad Ahmad, sang Mahdi</b>, membina negara Islam yang menghalau orang Mesir dan British (Khartoum, 1885), sehingga ia tumpas di Omdurman (1898). Di Dataran Amerika, <b>Tarian Hantu</b> (1889–1890), yang disebarkan oleh nabi Paiute Wovoka, menjanjikan kembalinya orang mati dan bison; ketakutan tentera terhadapnya membawa kepada pembunuhan beramai-ramai di Wounded Knee (Disember 1890).</p>
      <p><b>Nasionalisme antipenjajah.</b> Golongan elit berpendidikan Barat mula berhujah menggunakan istilah penjajah sendiri tentang kebebasan dan kebangsaan: <b>Kongres Kebangsaan India</b> (ditubuhkan ${M.INDIA.congress}) mendesak suara India yang lebih besar dalam pemerintahan; di Filipina, tulisan José Rizal mengilhamkan revolusi menentang Sepanyol (1896) dan kemudian penentangan terhadap Amerika Syarikat.</p>
      <table class="data">
        <tr><th>dalam rajah</th><th>tahun</th><th>bentuk</th></tr>
        ${M.RESIST.map(r => `<tr><td>${r.name}</td><td>${r.y}${r.end ? `–${r.end}` : ''}</td><td>${r.kind}</td></tr>`).join('')}
      </table>
      <p>Rajah ialah Afrika sekali lagi, ${M.AFR.resFrom}–${M.AFR.to}: ${blue('blue')} setiap petak yang dijajah, siapa pun pemerintahnya; ${red('red')} penentangan, dan dua negara yang mengekalkan kemerdekaan.</p>`,
    cam: { target: [ST.afr + 0.6, 0, 0.6], az: 0, el: 62, dist: 70 }, lit: 'resistance', look: { res: 1, eff: 0 }, scene: 'res',
    fig: "Penentangan di Afrika",
  },
  {
    kicker: '6.4', title: "Pembangunan ekonomi global dari 1750 hingga 1900", sub: "ekonomi eksport dan teras perindustrian",
    body: `
      <p class="lede">Kilang memerlukan bahan mentah dan bandar yang membesar memerlukan makanan. Di seluruh dunia, wilayah menjadi <b>ekonomi eksport</b> yang mengkhusus dalam pengeluaran besar-besaran satu atau dua sumber semula jadi, dan menggunakan keuntungan untuk membeli barangan siap daripada negara perindustrian.</p>
      <table class="data">
        <tr><th>bahan mentah</th><th>di mana</th><th>kegunaan</th></tr>
        <tr><td>kapas</td><td>Selatan AS, Mesir, India</td><td>kilang tekstil di Britain dan New England</td></tr>
        <tr><td>getah</td><td>Congo, Amazon (kemudian Tanah Melayu)</td><td>tayar basikal dan kereta, hos, penebat</td></tr>
        <tr><td>minyak kelapa sawit</td><td>Afrika Barat</td><td>sabun, lilin, pelincir mesin</td></tr>
        <tr><td>gula</td><td>Cuba, Hawaii, Jawa</td><td>kalori murah untuk pekerja industri</td></tr>
        <tr><td>gandum dan daging lembu</td><td>Argentina, Australia (juga Kanada, AS)</td><td>roti dan daging untuk bandar-bandar Eropah (kapal berpendingin dari penghujung 1870-an)</td></tr>
        <tr><td>guano dan nitrat</td><td>Peru, Chile</td><td>baja; nitrat juga untuk bahan letupan</td></tr>
        <tr><td>emas, berlian, tembaga</td><td>Afrika Selatan, Chile</td><td>wang, permata, wayar elektrik</td></tr>
      </table>
      <p><b>Lombong dan ladang.</b> Berlian ditemui di Kimberley di Afrika Selatan (${M.KIMBERLEY}) dan emas di Witwatersrand (${M.RAND}); syarikat De Beers milik Cecil Rhodes (${M.DEBEERS}) menguasai kebanyakan berlian dunia, dan pelombong Afrika bekerja di bawah kontrak, pas dan kompaun. Negara Peru hidup selama satu generasi daripada <b>guano</b>, tahi burung laut yang digali di pulau-pulau di luar pantainya. Di Negeri Bebas Congo, orang dipaksa menoreh getah liar di bawah ancaman dicacatkan dan dibunuh.</p>
      <p><b>Alat pasaran dunia.</b> Kereta api sampai ke pedalaman, kapal stim dan <b>Terusan Suez</b> (${M.SUEZ.opened}) memendekkan pelayaran, dan kabel telegraf membawa harga merentasi lautan dalam beberapa minit. Bank seperti Hongkong and Shanghai Banking Corporation (1865) membiayai perdagangan, dan pelabur di London, Paris dan New York melabur dalam kereta api, lombong dan bon kerajaan asing. <b>Perniagaan transnasional</b> berkembang, seperti United Fruit Company (${M.LATAM.bananas}) di Amerika Tengah.</p>
      <p><b>Perbezaan besar.</b> Kain buatan mesin yang murah menjual lebih murah daripada pemintal dan penenun tangan, dan bahagian pembuatan dunia beralih:</p>
      <table class="data">
        <tr><th>% pembuatan dunia</th>${M.MFG_YEARS.map(y => `<th>${y}</th>`).join('')}</tr>
        <tr><td>China</td>${M.MFG.china.map(v => `<td>${v}</td>`).join('')}</tr>
        <tr><td>India</td>${M.MFG.india.map(v => `<td>${v}</td>`).join('')}</tr>
        <tr><td>United Kingdom</td>${M.MFG.uk.map(v => `<td>${v}</td>`).join('')}</tr>
        <tr><td>Amerika Syarikat</td>${M.MFG.us.map(v => `<td>${v}</td>`).join('')}</tr>
      </table>
      <p>(Anggaran Paul Bairoch, 1982. Sejarawan lain menganggap bahagian awal Asia terlalu tinggi, tetapi bukan arah perubahannya.)</p>
      <p>Rajah: ekonomi eksport dalam ${red('red')}, masing-masing menyala dengan bahan mentahnya apabila dihantar ke London; teras perindustrian dalam ${blue('blue')}; kemudian barangan siap kembali ke arah bertentangan.</p>`,
    cam: { target: [ST.econ, 0, 0.4], az: 0, el: 76, dist: 72 }, lit: 'exports', look: {}, scene: 'econ',
    fig: "Ekonomi eksport",
  },
  {
    kicker: '6.5', title: "Imperialisme ekonomi dari 1750 hingga 1900", sub: "candu, pelabuhan perjanjian dan modal asing",
    body: `
      <p class="lede">Negara perindustrian dan perniagaan mereka tidak perlu menakluk sesebuah negara untuk mengaut untung daripadanya. Di China dan Amerika Latin mereka menggunakan perdagangan, pinjaman, pelaburan dan, apabila perlu, bot meriam: <b>imperialisme ekonomi</b>.</p>
      <p><b>Candu.</b> Britain membeli teh, sutera dan porselin China, tetapi China hanya mahukan sedikit barangan buatan Britain, maka perak mengalir ke China. Jawapan Syarikat Hindia Timur ialah candu, yang ditanam di bawah monopolinya di Bengal dan dijual kepada pedagang persendirian yang menyeludupnya ke China, walaupun Qing telah mengharamkannya. Import meningkat daripada kira-kira ${n(M.OPIUM[0][1])} peti setahun pada ${M.OPIUM[0][0]} kepada kira-kira ${n(M.OPIUM[2][1])} menjelang ${M.OPIUM[2][0]} (anggaran berbeza-beza), ketagihan merebak, dan perak mula mengalir keluar dari China.</p>
      <p><b>Perang Candu.</b> Pada ${M.LIN.y}, pesuruhjaya maharaja, <b>Lin Zexu</b>, merampas dan memusnahkan ${n(M.LIN.chests)} peti di ${M.LIN.place}, dan menulis kepada Permaisuri Victoria bertanya bagaimana Britain boleh menjual ke luar negara dadah yang diharamkannya di negara sendiri. Britain berperang (${M.OPIUM_WARS[0].from}–${M.OPIUM_WARS[0].to}); bot meriam stimnya tidak dapat ditandingi. <b>Perjanjian Nanjing</b> (${M.NANJING.y}) menyerahkan ${M.NANJING.cede}, membuka ${M.NANJING.ports} <b>pelabuhan perjanjian</b> kepada perdagangan British, menetapkan tarif rendah dan mengenakan ganti rugi ${M.NANJING.indemnity} juta dolar perak ke atas China; perjanjian tambahan memberi rakyat British <b>ekstrateritorialiti</b>, iaitu dibicarakan oleh konsul mereka sendiri. Dalam <b>Perang Candu Kedua</b> (${M.OPIUM_WARS[1].from}–${M.OPIUM_WARS[1].to}), Britain dan Perancis memaksa pembukaan lebih banyak pelabuhan dan pedalaman, mengesahkan perdagangan candu dan membakar Istana Musim Panas maharaja. Orang China menyebutnya <b>perjanjian tidak setara</b>.</p>
      <p>Dilemahkan oleh peperangan itu dan Pemberontakan Taiping (1850–1864), China kehilangan Taiwan kepada Jepun (1895); pada 1898 kuasa-kuasa besar membahagikan <b>lingkungan pengaruh</b>, wilayah yang setiap satunya menuntut hak istimewa ke atas kereta api, lombong dan perdagangan. Amerika Syarikat, yang tiada lingkungan pengaruh, meminta “Pintu Terbuka” untuk semua (1899).</p>
      <p><b>Amerika Latin.</b> Negara Amerika Latin yang merdeka mengalu-alukan modal asing. Pelabur British membina dan memiliki sebahagian besar kereta api, pelabuhan dan utiliti Argentina, dan memberi pinjaman kepada kerajaannya; daging lembu, gandum dan nitrat keluar, barangan buatan kilang dan arang batu masuk. Britain tidak mempunyai tanah jajahan di sana, tetapi bank dan saudagarnya sangat berpengaruh, satu “empayar tidak rasmi.” Menjelang 1900, syarikat AS seperti United Fruit mengambil alih peneraju di Amerika Tengah dan Caribbean.</p>
      <p><b>Hutang sebagai tuas.</b> Mesir meminjam banyak untuk memodenkan diri dan membina Terusan Suez; pada ${M.SUEZ.shares} pemerintahnya menjual saham terusan itu kepada Britain, dan dari ${M.SUEZ.egyptDebt} pegawai British dan Perancis menguruskan kewangannya. Pemberontakan nasionalis membawa kepada pendudukan British pada 1882.</p>
      <p>Rajah ialah China, ${M.CHINA.from}–${M.CHINA.to}: laluan candu dari Calcutta dan petinya (${red('red')}, satu bagi setiap seribu) bertimbun di Kanton sehingga ${M.LIN.y}, perak mengalir balik, pelabuhan perjanjian timbul, dan lingkungan pengaruh sekitar 1898 (${red('red')} Britain, ${blue('blue')} Perancis, kelabu Jerman, Rusia dan Jepun).</p>`,
    cam: { target: [ST.china - 0.6, 0, -0.6], az: 0, el: 64, dist: 68 }, lit: 'opium', look: {}, scene: 'china',
    fig: "China dan kuasa-kuasa besar, 1800–1900",
  },
  {
    kicker: '6.6', title: "Punca penghijrahan dalam dunia yang saling berhubung", sub: "pekerjaan, tanah, kebuluran dan kontrak",
    body: `
      <p class="lede">Lebih ramai orang berpindah lebih jauh antara 1846 dengan 1940 berbanding sebelum ini. Kebanyakannya mencari kerja atau tanah; ramai didorong oleh kebuluran, kemiskinan atau penganiayaan; dan ramai pergi di bawah kontrak yang mengikat mereka selama bertahun-tahun.</p>
      <p><b>Lebih ramai orang.</b> Penduduk dunia meningkat daripada kira-kira ${M.WORLDPOP[0][1]} bilion pada ${M.WORLDPOP[0][0]} kepada kira-kira ${M.WORLDPOP[1][1]} bilion pada ${M.WORLDPOP[1][0]}, apabila pertanian bertambah baik, tanaman baharu tersebar dan, kemudian, perubatan dan sanitasi mengurangkan kadar kematian. Bandar perindustrian menarik orang dari desa, dan negara yang lebih ramai penduduk daripada tanah menghantar mereka ke luar negara.</p>
      <p><b>Penghijrahan bebas.</b> Kapal stim dan kereta api menjadikan perjalanan lebih murah, pantas dan selamat. Orang Eropah, dari Ireland, Jerman, Itali, Scandinavia, Poland dan Empayar Rusia, menyeberang ke Amerika Syarikat, Kanada, Argentina dan Brazil; orang China pergi ke Asia Tenggara, dan ke California selepas demam emas 1849; orang Jepun ke Hawaii dan benua Amerika. Kebuluran kentang Ireland (1845–1852) membunuh kira-kira ${M.IRELAND.died} juta orang dan mendorong kira-kira ${M.IRELAND.left} juta atau lebih ke luar negara: banci mencatat ${n(M.IRELAND.c1841)} orang pada 1841 dan ${n(M.IRELAND.c1851)} pada 1851.</p>
      <p><b>Buruh paksaan dan separa paksaan.</b> Ekonomi global baharu masih bergantung pada buruh tidak bebas. Britain memansuhkan perhambaan dalam empayarnya pada 1833, tetapi perhambaan bertahan di Cuba hingga 1886 dan di Brazil hingga 1888. Ladang menggantikan hamba dengan <b>buruh kontrak</b>, terikat oleh kontrak untuk bekerja bertahun-tahun, selalunya lima, dengan tambang dan upah: kira-kira ${M.INDIAN_INDENTURED} juta orang India pergi ke Mauritius, Caribbean, Natal dan Fiji (${M.BOUND[0].y0}–${M.BOUND[0].y1}); kira-kira ${n(M.CUBA_CHINESE)} buruh kontrak China pergi ke Cuba dan kira-kira ${n(M.PERU_CHINESE)} ke Peru, tempat ramai menggali guano. Britain menghantar kira-kira ${n(M.CONVICTS)} banduan ke Australia (${M.BOUND[2].y0}–${M.BOUND[2].y1}).</p>
      <table class="data">
        <tr><th>Litar McKeown, ${M.MCKEOWN.from}–${M.MCKEOWN.to}</th><th>juta</th></tr>
        ${M.CIRCUITS.map(c => `<tr><td>${c.name}</td><td>${c.lo}–${c.hi}</td></tr>`).join('')}
      </table>
      <p>(Anggaran Adam McKeown, 2004. Aliran Atlantik yang terkenal, tetapi kedua-dua aliran Asia hampir sama besar.)</p>
      <p>Rajah melukis litar itu satu demi satu, ${red('red')} orang Eropah ke benua Amerika, ${blue('blue')} orang India dan China selatan ke Asia Tenggara dan Lautan Hindi, kelabu orang Asia timur laut dan Rusia ke Manchuria, Siberia dan Asia Tengah, kemudian laluan terikat dalam warna hitam.</p>`,
    cam: { target: [ST.mig, 0, 0.4], az: 0, el: 76, dist: 72 }, lit: 'atl', look: { res: 0, eff: 0 }, scene: 'mig',
    fig: "Penghijrahan besar",
  },
  {
    kicker: '6.7', title: "Kesan penghijrahan", sub: "enklaf, peranan baharu dan nativisme",
    body: `
      <p class="lede">Penghijrahan mengubah tempat yang ditinggalkan, tempat yang dituju, dan para penghijrah sendiri.</p>
      <p><b>Siapa pergi, siapa tinggal.</b> Kebanyakan penghijrah jarak jauh ialah lelaki muda. Di tempat mereka pergi beramai-ramai, wanita di kampung mengambil peranan baharu, mengurus ladang dan rumah tangga, dan keluarga bergantung pada <b>kiriman wang</b>, wang yang dihantar pulang. Ramai penghijrah berniat untuk pulang, dan ramai yang pulang; orang China dan Itali khususnya berulang-alik.</p>
      <p><b>Enklaf etnik.</b> Penghijrah sering menetap bersama, mengekalkan bahasa, makanan, agama dan persatuan mereka, dan membantu pendatang baharu mencari kerja: komuniti China di Asia Tenggara, Caribbean, Amerika Selatan dan Amerika Utara (Chinatown San Francisco); orang India di Afrika timur dan selatan, Caribbean dan Asia Tenggara; orang Ireland di Boston dan New York; orang Itali di Buenos Aires. Enklaf membawa budaya: kuil Hindu di Trinidad, persatuan China di Singapura, perkataan Itali dalam bahasa Sepanyol di Buenos Aires.</p>
      <p><b>Masyarakat penerima tidak selalu mengalu-alukan mereka.</b> Penghijrah dipersalahkan atas upah rendah dan penyakit, dan idea perkauman mengukuhkan permusuhan. Amerika Syarikat meluluskan <b>Akta Pengecualian China</b> (${M.LIMITS[0].y}), undang-undang AS pertama yang menyekat pendatang mengikut kewarganegaraan; Kanada mengenakan cukai kepala ke atas pendatang China (1885); kerajaan persekutuan baharu Australia meluluskan Akta Sekatan Imigresen (${M.LIMITS[1].y}), permulaan dasar <b>Australia Putih</b>. Jepun dan Amerika Syarikat menghadkan penghijrahan Jepun melalui “Perjanjian Lelaki Budiman” (1907).</p>
      <table class="data">
        <tr><th>enklaf</th><th>dari kira-kira</th></tr>
        ${M.ENCLAVES.map(p => `<tr><td>${p.name}</td><td>${p.y}</td></tr>`).join('')}
      </table>
      <p>Rajah: laluan memudar kembali; ${red('red')} pin timbul di enklaf apabila ia berkembang, ${blue('blue')} di tempat masyarakat penerima menutup pintu kepada penghijrah, ${M.EFF.from}–${M.EFF.to}.</p>`,
    cam: { target: [ST.mig, 0, 0.4], az: 0, el: 74, dist: 70 }, lit: 'enclaves', look: { res: 0, eff: 1 }, scene: 'eff',
    fig: "Enklaf dan sekatan",
  },
  {
    kicker: '6.8', title: "Sebab-akibat dalam zaman imperial", sub: "industri, empayar dan penghijrahan",
    body: `
      <p class="lede">Sebab-akibat bermaksud menerangkan mengapa sesuatu berlaku, membezakan punca utama daripada punca kedua, dan menyusuri sesuatu kesan sehingga kesannya sendiri. Unit 6 ialah satu rantai panjang yang bercabang.</p>
      <table class="data">
        <tr><th>sebab</th><th>akibat</th></tr>
        <tr><td>perindustrian: kilang, stim, permintaan baharu</td><td>pencarian bahan mentah, pasaran dan pelaburan di luar negara</td></tr>
        <tr><td>pencarian itu, nasionalisme dan persaingan, diwajarkan oleh Darwinisme Sosial dan misi bertamadun</td><td>empayar baharu di Afrika, Asia dan Pasifik; pemerintahan lebih ketat ke atas tanah jajahan lama</td></tr>
        <tr><td>kapal stim, kuinin, mesingan Maxim, telegraf</td><td>penaklukan yang pantas dan murah bagi penakluk</td></tr>
        <tr><td>penaklukan, pelampiran, cukai baharu dan tuntutan buruh</td><td>penentangan: pemberontakan, negara baharu, gerakan milenarian, nasionalisme</td></tr>
        <tr><td>permintaan industri dan modal asing</td><td>ekonomi eksport; imperialisme ekonomi di China dan Amerika Latin</td></tr>
        <tr><td>pertumbuhan penduduk, kebuluran, berakhirnya perhambaan, keperluan ladang akan buruh</td><td>penghijrahan beramai-ramai, bebas dan berkontrak</td></tr>
        <tr><td>penghijrahan beramai-ramai</td><td>enklaf etnik, kiriman wang, dan undang-undang pengecualian</td></tr>
      </table>
      <p><b>Kesinambungan dan perubahan.</b> Empayar, buruh paksa dan perdagangan jarak jauh bukan perkara baharu (Unit 4 dan 5). Yang baharu ialah skala dan pendorongnya: permintaan industri, senjata industri, dan idea perkauman. Sebahagian kesannya bertahan lama selepas empayar itu lenyap: sempadan yang dilukis di Berlin, ekonomi yang dibina di sekitar satu eksport, dan diaspora dari Trinidad hingga Singapura.</p>
      <p><b>Membandingkan.</b> Kebanyakan Afrika ditakluk sepenuhnya dalam tiga puluh tahun; China mengekalkan kerajaannya tetapi kehilangan kawalan atas perdagangan, tarif dan pelabuhannya; Jepun mengelak kedua-dua nasib itu dengan berindustri dan menjadi empayar sendiri. Perbezaannya sebahagiannya terletak pada masa dan sebahagiannya pada kekuatan setiap negara apabila kuasa perindustrian tiba.</p>
      <p>Rajah ialah zaman itu pada satu garisan: setiap peristiwa timbul pada tahunnya dalam barisnya, ${red('red')} industri dan perdagangan, ${blue('blue')} empayar dan penentangan, kelabu manusia yang berpindah, dan lengkung menghubungkan sebab dengan akibatnya.</p>`,
    cam: { target: [ST.cause - 1.2, 0.6, -3.4], az: 0, el: 58, dist: 92 }, lit: 'causes', look: {}, scene: 'cause',
    fig: "Zaman imperial pada satu garisan",
  },
];

const latest = (pow, s, res = 0) => { const y = M.afrYear(s.c, res), r = M.afrLatest(pow, y); return [['year', `${Math.round(y)}`], ['latest', r ? `${r.name} (${r.d0})` : '—']]; };
const exp = k => M.EXPORTS.find(e => e.key === k);

export const PLATES = {
  britain: { text: "Empayar Afrika Britain: Mesir (diduduki 1882) dan Sudan, Afrika Timur, Cape dan republik Boer (dirampas dalam perang 1899–1902), Rhodesia, serta Nigeria, Gold Coast, Sierra Leone dan Gambia di barat.", facts: s => latest('br', s) },
  france: { text: "Milik Perancis: Algeria (dari 1830), Tunisia dan Maghribi; Afrika Barat Perancis dan Afrika Khatulistiwa, ditadbir dari Dakar dan Brazzaville; Madagascar (1896).", facts: s => latest('fr', s) },
  others: { text: "Kuasa lain: Negeri Bebas Congo milik Leopold II (milik Belgium dari 1908); Togo, Kamerun, Afrika Barat Daya dan Afrika Timur milik Jerman; Angola, Mozambique dan Guinea milik Portugal; Eritrea, Somaliland dan Libya milik Itali; Sahara dan Guinea milik Sepanyol.", facts: s => latest('ot', s) },
  independent: { text: "Ethiopia dan Liberia, dua negara Afrika yang masih merdeka pada 1914. Liberia diasaskan oleh bekas hamba Afrika Amerika (merdeka 1847); Ethiopia mengalahkan Itali di Adwa pada 1896.", facts: () => [['Adwa', "1 Mac 1896"], ["Liberia", "merdeka 1847"]] },
  colonized: { text: "Setiap petak di bawah pemerintahan Eropah, kuasa mana pun yang memegangnya.", facts: s => [['year', `${Math.round(M.afrYear(s.c, 1))}`]] },
  kept: { text: "Negara yang mengekalkan kemerdekaan. Ethiopia memenanginya dalam pertempuran; Liberia mengekalkannya, walaupun kehilangan tanah sempadan kepada Britain dan Perancis.", facts: () => [["Ethiopia", "Menelik II"], ["Liberia", "Monrovia"]] },
  afrplaces: { text: "Terusan Suez (1869), yang menjadikan Mesir penting kepada Britain; berlian Kimberley (1871); Adwa (1896); Fashoda (1898), tempat ekspedisi British dan Perancis bertemu di Sungai Nil dan Perancis mengalah.", facts: s => { const e = M.afrEvent(M.afrYear(s.c)); return [['latest', e ? `${e.y}: ${e.text}` : '—']]; } },
  resistance: { text: "Penentangan di Afrika: perang langsung, negara yang cukup kuat untuk menang, dan gerakan ramalan agama.", facts: s => { const r = M.resistNow(M.afrYear(s.c, 1)); return r ? [[`${r.y}`, r.name], ['', r.text]] : [['from', `${M.AFR.resFrom}`]]; } },
  econ: { text: "Motif ekonomi: industri memerlukan bahan mentah (kapas, getah, minyak sawit, mineral), pasaran untuk barangannya, dan tempat untuk melabur.", facts: () => [['in', "kapas, getah, minyak sawit, bijih"], ['out', "kain, rel, mesin"]] },
  ideas: { text: "Motif ideologi: misi dan sekolah, “misi bertamadun,” dan dakwaan Darwinisme Sosial bahawa yang kuat patut memerintah yang lemah.", facts: () => [["Spencer", `“yang paling layak akan terus hidup,” ${M.IDEAS.spencer.y}`], ["Kipling", `${M.IDEAS.kipling.what}, ${M.IDEAS.kipling.y}`]] },
  nation: { text: "Nasionalisme dan persaingan: tanah jajahan sebagai maruah, serta stesen bekalan arang batu dan pangkalan tentera laut untuk tentera laut berkuasa stim.", facts: () => [['rivals', "Britain, Perancis, Jerman, Itali, Rusia, AS, Jepun"]] },
  tools: { text: "Kaedah, bukan motif: kapal stim, kuinin menentang malaria, senapang isi dari belakang dan mesingan Maxim menjadikan penaklukan pantas dan murah bagi penakluk.", facts: () => [["kuinin diasingkan", `${M.IDEAS.quinine}`], ["mesingan Maxim", `${M.IDEAS.maxim}`]] },
  share: { text: "Tanah yang diduduki atau dikawal oleh orang Eropah dan keturunan mereka, peratus permukaan tanah dunia (angka Fieldhouse, dipetik oleh Headrick). Benua Amerika dikira, sebagai tanah yang dihuni orang Eropah.", facts: () => M.LANDSHARE.map(([y, p]) => [`${y}`, `${p}%`]) },
  britishasia: { text: "India British, dilampirkan sedikit demi sedikit oleh Syarikat Hindia Timur dari 1757 dan diperintah oleh Mahkota dari 1858; Ceylon, Burma, Tanah Melayu, Singapura, dan Borneo utara.", facts: s => { const e = M.asiaEvent(M.asiaYear(s.c)); return [['year', `${Math.round(M.asiaYear(s.c))}`], ['latest', e ? `${e.y}: ${e.text}` : '—']]; } },
  indochina: { text: "Indochina Perancis: Cochinchina (1862), Kemboja (1863), Annam dan Tonkin (1883–1885), disatukan pada 1887; Laos ditambah pada 1893.", facts: () => [["Saigon", '1859'], ['union', '1887'], ["Laos", '1893']] },
  otherasia: { text: "Hindia Timur Belanda (Jawa dari 1830, pulau luar hingga 1908); Asia Tengah Rusia (1850-an–1880-an) dan Amur (1858–1860); Taiwan milik Jepun (1895) dan Korea (1910); Filipina milik Amerika (1898).", facts: () => [["Perang Jawa", '1825–1830'], ["Tashkent", '1865'], ['Taiwan', '1895'], ["Korea", '1910']] },
  iberian: { text: "Empayar lama: Filipina milik Sepanyol (dari 1571), hilang kepada Amerika Syarikat pada 1898, dan Timor milik Portugal.", facts: () => [["Manila", '1571–1898']] },
  asiaplaces: { text: "Plassey (1757), Singapura (1819), Hong Kong (1842), Meerut, tempat pemberontakan 1857 bermula, Saigon (1859), Tashkent (1865), Seoul (1910).", facts: s => [['year', `${Math.round(M.asiaYear(s.c))}`]] },
  exports: { text: "Ekonomi eksport: wilayah yang mengkhusus dalam pengeluaran besar-besaran satu atau dua bahan mentah untuk negara perindustrian, dan membeli barangan siap dengan keuntungan.", facts: s => { const e = M.exportNow(s.c); return e ? [[e.name, e.where]] : [['now', "barangan siap kembali"]]; } },
  core: { text: "Teras perindustrian: Britain, Eropah barat dan utara Amerika Syarikat, tempat kilang berada.", facts: () => [["UK, 1880", `${M.mfgAt('uk', 1880)}% pembuatan dunia`], ["AS, 1900", `${M.mfgAt('us', 1900)}%`]] },
  goods: { text: "Barangan siap kembali: kain buatan mesin, rel dan lokomotif, mesin dan senjata api.", facts: () => [["India, 1750", `${M.mfgAt('india', 1750)}% pembuatan dunia`], ["India, 1900", `${M.mfgAt('india', 1900)}%`]] },
  ...Object.fromEntries(['cotton', 'rubber', 'palm', 'sugar', 'wheat', 'guano', 'minerals'].map(k => [k, { text: `${exp(k).name[0].toUpperCase() + exp(k).name.slice(1)}: dari ${exp(k).where}.`, facts: () => [['from', exp(k).where]] }])),
  yangtze: { text: "Lingkungan pengaruh Britain, sekitar 1898: lembah Yangtze, wilayah terkaya China, dengan Hong Kong dan Wilayah Barunya serta Weihaiwei.", facts: () => [['from', '1898']] },
  frsphere: { text: "Lingkungan pengaruh Perancis: wilayah selatan bersebelahan Indochina, dan pelabuhan sewaan Guangzhouwan.", facts: () => [['from', '1897–1898']] },
  otsphere: { text: "Shandong milik Jerman (Qingdao disewa 1898), Manchuria milik Rusia (Port Arthur disewa 1898), Fujian milik Jepun; dan Taiwan, tanah jajahan Jepun sejak 1895.", facts: () => [['Taiwan', '1895'], ['spheres', '1898']] },
  opium: { text: "Laluan candu: ditanam di bawah monopoli Syarikat Hindia Timur di Bengal, dilelong di Calcutta, diseludup ke China oleh pedagang persendirian.", facts: s => { const y = M.chinaYear(s.c), o = M.opiumAt(y); return [['year', `${Math.round(y)}`], ["peti setahun", o ? `about ${n(Math.round(o / 500) * 500)}` : "perdagangan sah dari 1858–1860"]]; } },
  silver: { text: "Perak: dahulu mengalir ke China untuk membayar teh; menjelang 1830-an candu menyebabkannya mengalir keluar, dan harganya dalam wang tembaga naik, menjejaskan petani yang membayar cukai dengan perak.", facts: () => [['1830s', "perak keluar dari China"]] },
  chests: { text: `Peti candu yang diimport setahun, satu peti dilukis bagi setiap seribu: kira-kira ${n(M.OPIUM[0][1])} pada ${M.OPIUM[0][0]}, ${n(M.OPIUM[1][1])} pada 1820-an, ${n(M.OPIUM[2][1])} menjelang ${M.OPIUM[2][0]}. Pada ${M.LIN.y} Lin Zexu memusnahkan ${n(M.LIN.chests)}.`, facts: s => { const o = M.opiumAt(M.chinaYear(s.c)); return [['now', o ? `kira-kira ${n(Math.round(o / 500) * 500)} setahun` : "dimusnahkan dan perang, 1839–1842"]]; } },
  ports: { text: "Pelabuhan perjanjian: Guangzhou, Xiamen, Fuzhou, Ningbo dan Shanghai (1842); Tianjin, Hankou dan lain-lain di bawah perjanjian 1858–1860. Orang asing tinggal di situ di bawah undang-undang mereka sendiri.", facts: s => [['open', `${M.PORTS.filter(p => p.y <= M.chinaYear(s.c)).length} daripada ${M.PORTS.length} dipaparkan`]] },
  taiping: { text: "Pemberontakan Taiping (1850–1864), diketuai oleh Hong Xiuquan, yang percaya dirinya adik lelaki Jesus: mungkin 20 juta orang atau lebih terkorban. Ia menguasai Nanjing dari 1853.", facts: () => [['years', '1850–1864'], ['capital', "Nanjing"]] },
  atl: { text: "Orang Eropah ke benua Amerika: terutamanya ke Amerika Syarikat, dan ke Kanada, Argentina dan Brazil.", facts: () => [['millions', `${M.CIRCUITS[0].lo}–${M.CIRCUITS[0].hi}`]] },
  south: { text: "Orang India dan China selatan ke Asia Tenggara, pinggir Lautan Hindi dan Pasifik Selatan: ke lombong, ladang dan pelabuhan.", facts: () => [['millions', `${M.CIRCUITS[1].lo}–${M.CIRCUITS[1].hi}`]] },
  north: { text: "Orang Asia timur laut dan Rusia ke Manchuria, Siberia dan Asia Tengah, selalunya melalui kereta api baharu.", facts: () => [['millions', `${M.CIRCUITS[2].lo}–${M.CIRCUITS[2].hi}`]] },
  bound: { text: "Buruh terikat: orang India yang dikontrakkan, buruh kontrak China, banduan British.", facts: () => M.BOUND.map(b => [b.name, `ke ${b.to}, ${b.y0}–${b.y1}`]) },
  enclaves: { text: "Enklaf etnik: kejiranan dan komuniti tempat penghijrah mengekalkan bahasa, makanan, agama dan persatuan mereka.", facts: () => M.ENCLAVES.map(p => [p.name, `dari kira-kira ${p.y}`]) },
  limits: { text: "Sekatan oleh masyarakat penerima: Akta Pengecualian China AS (1882) dan dasar Australia Putih (1901).", facts: () => M.LIMITS.map(p => [p.name, `${p.y}`]) },
  line: { text: `Zaman imperial pada satu garisan, ${M.CAUSE.from}–${M.CAUSE.to}.`, facts: s => [['year', `${Math.floor(M.causeYear(s.c))}`]] },
  row0: { text: "Industri dan perdagangan: enjin stim, terusan, kapal berpendingin, pelabuhan perjanjian.", facts: () => M.EVENTS.filter(e => e.row === 0).map(e => [`${e.y}`, e.name]) },
  row1: { text: "Empayar dan penentangan: penaklukan, persidangan dan jawapan terhadapnya.", facts: () => M.EVENTS.filter(e => e.row === 1).map(e => [`${e.y}`, e.name]) },
  row2: { text: "Manusia yang berpindah: banduan, buruh kontrak, pendatang akibat kebuluran, dan undang-undang yang menyekat mereka.", facts: () => M.EVENTS.filter(e => e.row === 2).map(e => [`${e.y}`, e.name]) },
  causes: { text: "Setiap lengkung menghubungkan sebab dengan akibatnya: Plassey ke Perang Candu dan pemberontakan 1857, pemberontakan ke Raj, Perang Candu ke pelabuhan perjanjian dan lingkungan pengaruh, enjin stim ke Suez dan kapal berpendingin, Suez ke Persidangan Berlin dan Adwa.", facts: () => M.EVENTS.filter(e => e.cause >= 0).map(e => [M.EVENTS[e.cause].name, e.name]) },
};
