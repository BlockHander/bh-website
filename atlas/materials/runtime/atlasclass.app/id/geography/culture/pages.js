// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number and list the figure also uses comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const red = t => `<span style="color:var(--red)">${t}</span>`, blue = t => `<span style="color:var(--blue)">${t}</span>`;
const MAP = (X, dx = 0) => ({ target: [X + dx, 0, 0.6], az: 0, el: 62, dist: 96 });
const EASEL = X => ({ target: [X + 0.5, 1.5, -2.4], az: 0, el: 54, dist: 100 });
const H = M.hearth, S = M.share, SP = Object.fromEntries(M.SPREAD.map(r => [r.to, r]));
const n = x => x.toLocaleString('en-US');
const list = xs => xs.length < 3 ? xs.join(' and ') : `${xs.slice(0, -1).join(', ')} and ${xs[xs.length - 1]}`;
const D = M.diff, CO = M.COLONIAL, Q = M.QUEBEC, HS = M.HS;
const nIE = M.TOP.filter(r => r.fam === 'Indo-European').length;

export const PAGES = [
  {
    kicker: "Bab 3", title: "Pola dan proses budaya", sub: "lanskap, difusi, agama, dan bahasa",
    body: `
      <p class="lede">Budaya adalah segala sesuatu yang dipelajari dan dibagikan sekelompok orang: bahasa, agama, makanan, pakaian, musik, bangunan, dan keyakinan tentang apa yang benar. Budaya tidak tersebar merata di bumi. Ia bermula di tempat tertentu, ia bergerak, dan di mana pun ia menetap, ia membentuk ulang lahan.</p>
      <p>Geografi manusia bertanya <b>di mana</b> suatu budaya ditemukan, <b>mengapa di sana</b>, dan <b>bagaimana ia sampai di sana</b>. Unit ini punya tiga gagasan besar. Pertama, budaya meninggalkan jejak yang terlihat: <b>lanskap budaya</b> berupa rumah, kuil, ladang, dan tata jalan. Kedua, budaya tersusun dalam <b>pola regional</b> (bahasa, agama, dan etnis) yang bisa menyatukan atau memecah sebuah negara. Ketiga, budaya <b>berdifusi</b>: dibawa migran, menyebar lewat kontak, dipaksakan kekaisaran, disiarkan ponsel, dan diubah oleh tempat yang dijangkaunya.</p>
      <p>Gambar ini adalah gagasan ketiga itu di peta dunia: dari ${red('red')} tempat asal, keempat agama <b>universal</b> menyebar sepanjang jalurnya, masing-masing tiba pada tahunnya (Buddha ke Sri Lanka sekitar ${M.yr(SP['Sri Lanka'].b)}, Kristen ke Roma dalam satu generasi setelah Yesus, Islam ke Spanyol pada ${SP['Spain'].b}); ${blue('blue')} tempat asal agama <b>etnis</b>, Hindu di Asia Selatan dan Yahudi di Levant, sebagian besar tetap berada di tempat asalnya.</p>
      <table class="data">
        <tr><th>topik</th><th></th></tr>
        <tr><td>3.1</td><td>Pengantar budaya</td></tr>
        <tr><td>3.2</td><td>Lanskap budaya</td></tr>
        <tr><td>3.3</td><td>Pola budaya</td></tr>
        <tr><td>3.4</td><td>Jenis difusi</td></tr>
        <tr><td>3.5</td><td>Penyebab historis difusi</td></tr>
        <tr><td>3.6</td><td>Penyebab kontemporer difusi</td></tr>
        <tr><td>3.7</td><td>Difusi agama dan bahasa</td></tr>
        <tr><td>3.8</td><td>Dampak difusi</td></tr>
      </table>
      <p>Unit 3 sekitar 12–17% dari ujian AP.</p>`,
    cam: { target: [ST.cover + 0.5, 0, 0.6], az: 0, el: 70, dist: 96 }, lit: 'spread', look: {}, scene: 'cover',
    fig: "Tempat asal dan jalur agama-agama besar",
  },
  {
    kicker: '3.1', title: "Pengantar budaya", sub: "ciri, budaya rakyat dan budaya populer, dan cara kita menilai orang lain",
    body: `
      <p class="lede">Budaya adalah praktik, teknologi, sikap, dan perilaku bersama yang dipelajari dan diwariskan suatu masyarakat. Para geograf mempelajarinya bagian demi bagian dan tempat demi tempat.</p>
      <p><b>Ciri budaya</b> adalah unsur tunggal suatu budaya: makanan, pakaian, hari raya, kata. Ciri-ciri yang berjalan bersama membentuk <b>kompleks budaya</b> (ciri-ciri budaya Meksiko, misalnya, atau penggembalaan rusa kutub orang Sami). <b>Tempat asal budaya</b> adalah tempat suatu ciri atau kompleks bermula. Suatu ciri bisa berupa benda material, <b>artefak</b> (rumah, perkakas); lembaga sosial, <b>sosiofak</b> (struktur keluarga, sekolah); atau gagasan, <b>mentifak</b> (kepercayaan, nilai).</p>
      <p><b>Budaya rakyat (folk culture)</b> adalah budaya tradisional kelompok kecil yang homogen, sering kali perdesaan dan terpencil: dibuat dengan tangan, lambat berubah, diwariskan lewat kata dan contoh, serta terikat erat dengan lingkungan setempat. Ia berbeda dari tempat ke tempat tetapi sedikit berubah di satu tempat dari waktu ke waktu. <b>Budaya populer</b> adalah budaya masyarakat besar yang beragam, biasanya perkotaan: diproduksi massal, cepat berubah, disebarkan media dan perdagangan, dan sangat mirip dari tempat ke tempat. Saat menyebar, ia bisa menggantikan bentuk lokal, meninggalkan apa yang disebut Edward Relph sebagai <b>placelessness</b> (ketiadaan identitas tempat): lanskap yang tampak sama di mana pun kamu berada.</p>
      <table class="data">
        <tr><th></th><th>budaya rakyat</th><th>budaya populer</th></tr>
        <tr><td>kelompok</td><td>kecil, homogen, sering perdesaan</td><td>besar, beragam, sering perkotaan</td></tr>
        <tr><td>menyebar lewat</td><td>relokasi, lambat</td><td>difusi hierarkis dan menular, cepat</td></tr>
        <tr><td>menurut ruang</td><td>berbeda dari tempat ke tempat</td><td>mirip dari tempat ke tempat</td></tr>
        <tr><td>menurut waktu</td><td>berubah lambat</td><td>berubah cepat (tren sesaat)</td></tr>
        <tr><td>contoh</td><td>pakaian Amish, kain Kente, rumah rakyat</td><td>makanan cepat saji, musik streaming, sepatu kets</td></tr>
      </table>
      <p><b>Rumah rakyat</b> adalah contoh klasik. Geograf Fred Kniffen menelusuri tipe rumah Amerika awal ke tiga tempat asal di timur: ${list(M.FOLK.villages.map(v => `<b>${v.name}</b> (${v.house})`))}. Para pemukim membawa tiap tipe ke barat lewat rute migrasi mereka, sehingga rumah-rumah itu memetakan migrasi. Setelah 1945, rumah pinggiran kota yang dibangun massal, sama dari Maine sampai California, menyebar ke mana-mana.</p>
      <p><b>Tabu</b>, larangan perilaku yang ditetapkan adat, juga merupakan ciri budaya: sebagian besar umat Hindu tidak makan daging sapi, dan umat Muslim serta Yahudi tidak makan daging babi, yang membentuk pertanian dan toko di seluruh wilayah.</p>
      <p><b>Menilai budaya lain.</b> <b>Etnosentrisme</b> adalah menilai budaya lain dengan standar budaya sendiri, biasanya sebagai lebih rendah. <b>Relativisme budaya</b> adalah upaya memahami suatu budaya menurut dirinya sendiri, dengan nilai dan lingkungannya sendiri. Para geograf menerapkan relativisme sebagai metode: untuk menjelaskan mengapa orang melakukan apa yang mereka lakukan di tempat mereka melakukannya, sebelum menilainya.</p>
      <p>Gambar: tiga desa, masing-masing di salah satu tempat asal Kniffen dengan rumahnya sendiri; lalu satu rumah tipe perumahan massal beratap ${red('red')} menggantikan ${M.FOLK.swap[0].length} dari ${M.FOLK.per} rumah di setiap desa, dan ketiga tempat itu mulai tampak sama. (Desa-desa itu hipotetis.)</p>`,
    cam: { target: [ST.folk + 1.0, 0.3, 0.4], az: 0, el: 38, dist: 44 }, lit: 'tract', look: {}, scene: 'folk',
    fig: "Rumah rakyat dan satu rumah tipe perumahan massal",
  },
  {
    kicker: '3.2', title: "Lanskap budaya", sub: "apa yang dibangun orang, dan apa yang dikatakannya tentang mereka",
    body: `
      <p class="lede"><b>Lanskap budaya</b> adalah jejak kasatmata aktivitas manusia di muka bumi: ladang, pagar, rumah, tempat ibadah, jalan, papan tanda. Carl Sauer (1925) merumuskannya sederhana: budaya adalah pelaku, area alami adalah medium, lanskap budaya adalah hasilnya. Membaca lanskap memberitahumu siapa yang tinggal di sana dan apa yang mereka hargai.</p>
      <p><b>Sequent occupance (hunian berurutan).</b> Sebuah tempat dihuni satu kelompok demi kelompok, dan masing-masing meninggalkan satu lapisan: Derwent Whittlesey (1929) menyebutnya <b>sequent occupance</b>. <b>Hagia Sophia</b> di Istanbul adalah contoh buku teksnya. Justinianus membangunnya sebagai gereja, selesai pada ${HS.built}; tentara salib menjadikannya katedral Latin (${HS.latin.join('–')}); setelah penaklukan Utsmaniyah pada ${HS.mosque} ia menjadi masjid, dan empat menara menjulang di sekelilingnya; Republik Turki yang sekuler menjadikannya museum pada ${HS.museum}; pada ${HS.again} ia menjadi masjid lagi. Setiap penggunaan meninggalkan jejaknya: mosaik Kristen di bawah plester Utsmaniyah, medali berhuruf Arab di bawah kubah Bizantium.</p>
      <p><b>Arsitektur tradisional dan postmodern.</b> Arsitektur <b>tradisional</b> memakai bahan dan rancangan setempat yang cocok dengan iklim dan budaya: adobe di Barat Daya yang kering, rumah panggung di daerah tropis yang tergenang, rumah berhalaman dalam berdinding tebal di Timur Tengah. Arsitektur <b>postmodern</b>, sejak akhir abad kedua puluh, memadukan gaya dengan jenaka, sementara <b>pencakar langit</b> kaca dan baja telah menjadi tanda global kekuatan ekonomi (Burj Khalifa di Dubai, 828 m, dibuka pada 2010). Gaya global bisa menghasilkan ketiadaan identitas tempat (placelessness); gaya lokal mengungkapkan identitas.</p>
      <p><b>Ruang sakral</b> adalah tempat yang dianggap suci oleh suatu agama, dan menandai lanskap: Mekah, tempat umat Muslim menghadap saat salat; Kota Tua Yerusalem, suci bagi umat Yahudi (Tembok Barat), Kristen (Gereja Makam Kudus), dan Muslim (Kubah Batu dan Masjid al-Aqsa), dan karenanya lama diperebutkan; Varanasi di Sungai Gangga bagi umat Hindu; Bodh Gaya bagi umat Buddha; Kuil Emas di Amritsar bagi umat Sikh. Agama juga membentuk lanskap sehari-hari: menara gereja, menara masjid, pagoda, pemakaman, tempat pemujaan di tepi jalan.</p>
      <p><b>Pola penggunaan lahan</b> juga membawa budaya. Pemukim Prancis menata <b>long lots</b>, jalur sempit yang memanjang ke belakang dari sungai, di Quebec dan Louisiana; koloni Inggris awal memakai <b>metes and bounds</b>, bidang tak beraturan yang dibatasi pohon, sungai, dan batu; Land Ordinance AS tahun 1785 menerapkan kisi <b>township and range</b> berupa mil persegi di seluruh wilayah Barat. Terbanglah di atas Midwest dan kamu akan melihat kisi itu.</p>
      <table class="data">
        <tr><th>Hagia Sophia</th><th>sejak</th><th>di bawah</th></tr>
        ${M.HS_USE.map(r => `<tr><td>${r.use}</td><td>${r.from}</td><td>${r.who}</td></tr>`).join('')}
      </table>
      <p>Gambar: bangunan itu menjulang di atas lapisan fungsinya, ${blue('blue')} gereja, ${red('red')} masjid (dan menara-menaranya), abu-abu museum; garis waktu di bawahnya berjalan dari ${M.LAND.from} sampai hari ini.</p>`,
    cam: { target: [ST.land, 1.6, 1.8], az: -14, el: 20, dist: 44 }, lit: 'layers', look: {}, scene: 'land',
    fig: "Sequent occupance: Hagia Sophia",
  },
  {
    kicker: '3.3', title: "Pola budaya", sub: "wilayah bahasa, agama, dan etnis",
    body: `
      <p class="lede">Bahasa, agama, dan etnis tersebar di bumi dalam <b>pola regional</b>, dan pola-pola itu membentuk cara orang memakai ruang, siapa yang berada di mana, dan apakah sebuah negara tetap utuh.</p>
      <p><b>Agama.</b> Sebagian besar negara punya agama mayoritas, dan wilayahnya jelas: Kristen di seluruh Amerika, Eropa, Rusia, Afrika bagian selatan, dan Oseania; Islam dari Afrika Utara melalui Timur Tengah dan Asia Tengah hingga Indonesia; Hindu di India dan Nepal; Buddha di Asia Tenggara daratan, Sri Lanka, dan Mongolia. Di Asia Timur kebanyakan orang tidak menganut satu agama saja, atau memadukan agama rakyat, Buddha, dan gagasan Konfusianisme atau Taoisme.</p>
      <table class="data">
        <tr><th>dunia, 2020</th><th>%</th><th>miliar</th></tr>
        ${M.SHARES.map(r => `<tr><td>${r.name}</td><td>${r.pct}</td><td>${r.bn < 0.1 ? "di bawah 0.1" : r.bn.toFixed(1)}</td></tr>`).join('')}
      </table>
      <p>(Pew Research Center, 2025. “Tidak berafiliasi” adalah mereka yang tidak mengaku beragama; sebagian besar tinggal di Tiongkok.)</p>
      <p><b>Bahasa dan etnis.</b> <b>Etnis</b> adalah identitas suatu kelompok dengan leluhur, tradisi budaya, dan sering kali tanah air yang sama; bahasa dan agama sering menjadi penandanya. Dalam satu negara, kelompok etnis berkumpul: <b>kantong etnis</b> seperti Pecinan, Little Havana di Miami, atau permukiman Arab Amerika di Dearborn memungkinkan para migran mempertahankan bahasa, makanan, dan ibadah mereka, dan membentuk ulang lanskap dengan papan tanda, toko, dan kuil.</p>
      <p><b>Gaya sentripetal dan sentrifugal.</b> Gaya <b>sentripetal</b> menyatukan sebuah negara: bahasa atau agama bersama, lagu kebangsaan dan hari libur, transportasi yang baik, musuh bersama. Gaya <b>sentrifugal</b> memecahnya. Di <b>Belgia</b>, wilayah utara Flemish yang berbahasa Belanda dan wilayah selatan Wallonia yang berbahasa Prancis punya partai dan pemerintahan sendiri. <b>Quebec</b> yang berbahasa Prancis memberikan suara soal kemerdekaan pada ${Q.first} (${Q.first_yes}% setuju) dan ${Q.y}, ketika kalah tipis: ${Q.yes}% setuju berbanding ${Q.no}% menolak. Di <b>Sri Lanka</b>, mayoritas yang sebagian besar beragama Buddha dan berbahasa Sinhala serta minoritas yang sebagian besar beragama Hindu dan berbahasa Tamil berperang saudara dari 1983 sampai 2009. Ciri yang sama bisa bekerja dua arah: bahasa bersama menyatukan; dua bahasa bisa memecah.</p>
      <p><b>Etnis dan gender dalam ruang.</b> Budaya menetapkan ruang bagi kelompok-kelompok. Segregasi, secara hukum (apartheid Afrika Selatan) atau menurut adat dan pasar perumahan, menempatkan kelompok etnis di lingkungan yang terpisah. Gender juga membentuk ruang: di banyak tempat akses perempuan ke ruang publik, sekolah, dan pekerjaan terbatas (Arab Saudi baru mengizinkan perempuan mengemudi pada Juni 2018), dan rumah serta pasar adalah tempat yang bergender. Sikap seperti itu berubah dari waktu ke waktu dan berbeda dari tempat ke tempat.</p>
      <p>Gambar: agama mayoritas tiap negara (perkiraan Pew untuk 2010), ${red('red')} Kristen, ${blue('blue')} Muslim, abu-abu Hindu atau Buddha, putih tanpa mayoritas; di belakangnya, pangsa dunia pada 2020.</p>`,
    cam: EASEL(ST.pattern), lit: 'christian', look: {}, scene: 'pattern',
    fig: "Tempat tiap agama menjadi mayoritas",
  },
  {
    kicker: '3.4', title: "Jenis difusi", sub: "bagaimana suatu ciri sampai dari tempat asalnya ke mana-mana",
    body: `
      <p class="lede"><b>Difusi</b> adalah penyebaran suatu ciri dari <b>tempat asalnya</b> ke tempat lain. Ada dua keluarga: dalam <b>difusi relokasi</b>, orang berpindah dan membawa ciri itu bersama mereka; dalam <b>difusi ekspansi</b>, ciri itu menyebar ke luar sambil tetap kuat di tempat asalnya.</p>
      <p><b>Difusi relokasi.</b> Para migran membawa bahasa, agama, dan makanan mereka ke tempat baru, melompati tempat-tempat di antaranya: pengungsi Hmong dari Laos membawa budaya mereka ke Minnesota; umat Katolik Irlandia membawa budaya mereka ke Boston; agama Kristen sampai ke Amerika bersama penjajah Spanyol dan Portugis. Ciri itu belum tentu terus menyebar dari tempat baru tersebut.</p>
      <p><b>Difusi ekspansi</b> punya tiga bentuk:</p>
      <ul>
        <li><b>Menular (contagious)</b>: dari orang ke orang dan tempat ke tempat, yang terdekat lebih dulu, seperti penyakit (COVID-19), kabar burung, atau video viral. Jarak berpengaruh: semakin jauh dari tempat asal, semakin lambat dan lemah (<b>peluruhan jarak</b>).</li>
        <li><b>Hierarkis</b>: dari orang atau tempat terpenting ke yang kurang penting, <b>hierarki perkotaan</b> dari kota besar turun ke kota kecil, melompati perdesaan di antaranya: mode dan teknologi baru sampai ke New York, London, dan Tokyo sebelum kota kecil. Difusi <b>hierarkis terbalik</b> berjalan sebaliknya: Walmart dibuka di ${M.WALMART.y} pada ${M.WALMART.where}, dan menyebar lewat kota kecil sebelum memasuki kota besar; hip-hop naik dari lingkungan di Bronx ke arus utama.</li>
        <li><b>Stimulus</b>: gagasan dasarnya menyebar, tetapi ciri itu sendiri berubah saat diadopsi. Sequoyah, yang tidak bisa membaca bahasa Inggris, melihat bahwa tulisan itu berguna dan pada ${M.SEQUOYAH} menciptakan aksara suku kata untuk bahasa Cherokee; McDonald’s di India tidak menjual daging sapi, Big Mac diubah menjadi burger ayam.</li>
      </ul>
      <p>Difusi nyata mencampur jenis-jenis itu: sebuah lagu baru bisa melompat antarkota besar (hierarkis), menyebar dari teman ke teman (menular), dan diolah ulang di tiap negara (stimulus). <b>Hambatan</b> memperlambatnya: jarak, gunung dan samudra, bahasa, agama, serta pemerintah yang menyensor atau melarang.</p>
      <p>Gambar: satu kelompok ${M.TOWN_N} kota hipotetis, berukuran menurut aturan peringkat-ukuran, lima kali berturut-turut. Pada masing-masing, ciri ${red('red')} menyebar dari tempat asal yang dilingkari dengan urutan berbeda; dalam difusi stimulus ia tiba dalam keadaan berubah (${blue('blue')}); dalam difusi relokasi para migran membawanya melintasi wilayah ke ${M.DIFF.find(d => d.key === 'relocation').t.filter(Number.isFinite).length - 1} kota, dan ${M.RELOC.never} lainnya tidak pernah mendapatkannya.</p>`,
    cam: { target: [ST.types + 1.2, 0, 0.8], az: 0, el: 62, dist: 72 }, lit: 'contagious', look: {}, scene: 'types',
    fig: "Lima cara suatu ciri menyebar",
  },
  {
    kicker: '3.5', title: "Penyebab historis difusi", sub: "kolonialisme, imperialisme, dan perdagangan",
    body: `
      <p class="lede">Sebelum era komunikasi modern, budaya menyebar terutama ke mana orang pergi: lewat <b>kolonialisme</b> (menetap dan memerintah tanah lain), <b>imperialisme</b> (menguasai bangsa lain, dengan atau tanpa menetap di sana), dan <b>perdagangan</b>.</p>
      <p><b>Kolonialisme dan imperialisme.</b> Sejak 1490-an kekaisaran Eropa membawa bahasa, agama, dan adat mereka ke seluruh dunia, lewat relokasi (pemukim) dan dengan memaksakannya kepada yang dijajah (sekolah, gereja, pengadilan, dan kantor yang bekerja dalam bahasa penjajah). Hasilnya ada di peta sekarang: pada peta ini bahasa Inggris menjadi bahasa resmi di ${CO.english.length} negara, Spanyol atau Portugis di ${CO.iberian.length}, dan Prancis di ${CO.french.length}. Misi Spanyol mengubah sebagian besar Amerika menjadi Katolik; pemerintahan Inggris menjadikan bahasa Inggris bahasa pemerintahan di India, Nigeria, dan Kenya. Buruh kontrak yang dipindahkan Inggris dari India ke Trinidad, Fiji, dan Mauritius membawa serta agama Hindu.</p>
      <p><b>Perdagangan.</b> Pedagang menyebarkan gagasan selain barang. Pedagang Muslim membawa Islam menyusuri Samudra Hindia ke pesisir Swahili dan ke Indonesia, yang kini menjadi negara berpenduduk mayoritas Muslim terbesar; Jalur Sutra membawa agama Buddha ke Tiongkok.</p>
      <p><b>Lingua franca.</b> Ketika orang yang berbeda bahasa harus berurusan satu sama lain, mereka memakai <b>lingua franca</b>, bahasa bersama untuk perdagangan dan diplomasi: <b>Swahili</b> di seluruh Afrika Timur, Latin di Eropa abad pertengahan, Arab di seluruh dunia Islam, Rusia di Uni Soviet, dan kini <b>Inggris</b>, bahasa bisnis, sains, penerbangan, dan internet.</p>
      <p><b>Pidgin, kreol, dan kreolisasi.</b> Di tempat penjajah, pedagang, dan pekerja yang diperbudak atau terikat kontrak bertemu, bahasa campuran yang disederhanakan, <b>pidgin</b>, tumbuh untuk komunikasi dasar. Ketika anak-anak tumbuh dengan pidgin sebagai bahasa pertama mereka, ia menjadi <b>kreol</b> yang utuh: ${M.CREOLES.map(c => `${c.name} (berbasis ${c.base}, ${c.where})`).join('; ')}. <b>Kreolisasi</b> adalah pencampuran budaya menjadi sesuatu yang baru ini, dalam bahasa, musik, dan makanan.</p>
      <p>Gambar: jalur laut kekaisaran dari London, Sevilla, Lisboa, dan Paris; lalu negara-negara yang bahasa penjajahnya resmi hingga kini, ${red('red')} Inggris, ${blue('blue')} Spanyol atau Portugis, abu-abu Prancis (bila dua bahasa berlaku, dipilih yang lebih banyak penuturnya; Prancis dihitung di tempat ia kini menjadi bahasa “kerja”).</p>`,
    cam: MAP(ST.hist), lit: 'english', look: {}, scene: 'hist',
    fig: "Bahasa kekaisaran",
  },
  {
    kicker: '3.6', title: "Penyebab kontemporer difusi", sub: "globalisasi, komunikasi, dan dunia yang menyusut",
    body: `
      <p class="lede">Kini budaya menyebar bukan lagi terutama lewat kapal dan tentara, melainkan lewat layar. <b>Globalisasi</b>, makin eratnya keterhubungan ekonomi, politik, dan budaya dunia, membuat difusi lebih cepat dan lebih luas dari sebelumnya.</p>
      <p><b>Teknologi komunikasi.</b> Telepon, radio, televisi, dan terutama <b>internet</b> serta <b>media sosial</b> memungkinkan suatu ciri menyeberangi dunia dalam hitungan jam. Porsi penduduk dunia yang daring naik dari ${M.val(M.INTERNET, 2005)}% pada 2005 menjadi ${M.val(M.INTERNET, 2024)}% pada 2024 (ITU). Musik pop Korea, anime Jepang, dan film Nigeria menjangkau penonton global secara langsung; bahasa Inggris menyebar sebagai bahasa web.</p>
      <p><b>Kompresi ruang-waktu.</b> Seiring transportasi dan komunikasi makin cepat, tempat-tempat terasa makin dekat: David Harvey menyebutnya <b>kompresi ruang-waktu</b>, dan Donald Janelle mengukur <b>konvergensi ruang-waktu</b>, menyusutnya waktu tempuh antartempat. Jarak relatif antartempat menyusut walaupun jarak absolutnya tidak. Salah satu akibatnya adalah <b>peluruhan jarak</b> yang melemah: sebuah tren bisa muncul di Seoul dan São Paulo sekaligus.</p>
      <table class="data">
        <tr><th>era</th><th>perjalanan umum tercepat</th><th>kecepatan</th></tr>
        ${M.ERAS.map(r => `<tr><td>${r.era}</td><td>${r.how}</td><td>${r.text}</td></tr>`).join('')}
      </table>
      <p>(Harvey, 1989, mengikuti McHale.)</p>
      <p><b>Urbanisasi.</b> Kota adalah tempat difusi paling cepat terjadi: padat, beragam, terhubung dengan kota lain. Porsi penduduk perkotaan dunia naik dari sekitar ${M.URBAN[1950]}% pada 1950 menjadi ${M.URBAN[2018]}% pada 2018 dan diproyeksikan mencapai ${M.URBAN[2050]}% pada 2050 (PBB). Migran ke kota menukar budaya rakyat dengan budaya populer, dan membawa ciri mereka sendiri ke kota.</p>
      <p><b>Hasilnya.</b> Globalisasi mendorong <b>konvergensi budaya</b>, budaya yang makin mirip (merek, acara, dan mode yang sama di mana-mana), tetapi juga memicu <b>divergensi</b> dan perlawanan: pemerintah melindungi bahasa dan media nasional, dan komunitas menghidupkan kembali tradisi lokal. Yang global dan lokal berpadu menjadi <b>glokalisasi</b>: produk global yang disesuaikan dengan budaya lokal.</p>
      <p>Gambar: empat bola dunia, masing-masing sebesar waktu yang diperlukan untuk mengelilingi dunia pada eranya; dan porsi ${red('red')} orang yang daring, 2005–2024.</p>`,
    cam: { target: [ST.now - 1.4, 2.8, 0], az: 0, el: 8, dist: 64 }, lit: 'globes', look: {}, scene: 'now',
    fig: "Dunia yang menyusut",
  },
  {
    kicker: '3.7', title: "Difusi agama dan bahasa", sub: "rumpun, cabang, tempat asal, dan jalur",
    body: `
      <p class="lede">Bahasa dan agama adalah ciri terdalam yang dibawa suatu budaya, dan peta keduanya sekarang adalah catatan tentang bagaimana keduanya berdifusi.</p>
      <p><b>Rumpun bahasa.</b> Bahasa dikelompokkan menurut leluhur yang sama: sebuah <b>rumpun</b> (Indo-Eropa), <b>cabang</b>-cabangnya (Jermanik, Romawi), <b>kelompok</b>-kelompoknya (Jermanik Barat), dan bahasa-bahasa itu sendiri (Inggris, Jerman). <b>Indo-Eropa</b> adalah rumpun terbesar menurut jumlah penutur, dituturkan hampir separuh umat manusia; lalu <b>Sino-Tibet</b> (bahasa-bahasa Tionghoa, Tibet, Burma), kemudian Niger-Kongo, Afro-Asia (Arab, Ibrani, Amhara), Austronesia (Indonesia, Melayu, Tagalog, Malagasi), Dravida (Tamil, Telugu), dan lainnya.</p>
      <p><b>Tempat asal Indo-Eropa</b> diperdebatkan. <b>Hipotesis Kurgan</b> menempatkannya di stepa utara Laut Hitam dan Laut Kaspia sekitar 4000–3000 SM, disebarkan penggembala berkuda, sebagian lewat penaklukan. <b>Hipotesis Anatolia</b> menempatkannya di Anatolia (Turki) lebih awal, disebarkan secara damai bersama pertanian. Setelah 1492, kolonisasi membawanya lewat relokasi ke Amerika, Siberia, Australia, dan Selandia Baru.</p>
      <p><b>Bahasa Inggris</b> adalah bahasa Jermanik Barat yang dibawa ke Britania oleh bangsa Angle, Saxon, dan Jute pada 400-an; penaklukan Norman pada 1066 menambahkan ribuan kata Prancis. ${nIE} dari sepuluh bahasa dengan penutur terbanyak adalah Indo-Eropa:</p>
      <table class="data">
        <tr><th>bahasa</th><th>rumpun</th><th>penutur (juta)</th></tr>
        ${M.TOP.map(r => `<tr><td>${r.lang}</td><td>${r.fam}</td><td>${n(r.m)}</td></tr>`).join('')}
      </table>
      <p>(Ethnologue, 2023, bahasa pertama dan kedua.)</p>
      <p><b>Agama universal dan agama etnis.</b> Agama <b>universal</b> mencari pemeluk baru di mana-mana: <b>Kristen</b>, <b>Islam</b>, <b>Buddha</b>, dan <b>Sikh</b>. Masing-masing punya pendiri dan tempat asal, dan masing-masing menyebar lewat relokasi (misionaris, migran) maupun ekspansi (hierarkis, ketika penguasa berpindah agama: raja Armenia pada ${SP['Armenia'].b}, Vladimir dari Kyiv pada ${SP['Kyiv'].b}; menular, lewat perdagangan). Agama <b>etnis</b> terikat pada suatu bangsa dan tanah air serta jarang mencari pemeluk baru: <b>Hindu</b> (sebagian besar pemeluknya tinggal di India dan Nepal) dan <b>Yahudi</b> (tersebar ke seluruh dunia lewat relokasi, diaspora, tetapi tidak lewat perpindahan agama).</p>
      <table class="data">
        <tr><th>agama</th><th>tempat asal</th><th>mulai</th><th>jenis</th></tr>
        ${M.HEARTHS.map(h => `<tr><td>${h.rel}</td><td>${h.place}</td><td>${h.when}</td><td>${h.kind}</td></tr>`).join('')}
      </table>
      <p><b>Cabang.</b> Kristen terpecah menjadi Ortodoks Timur dan Katolik Roma (1054) lalu Protestan (sejak 1517); Islam menjadi Sunni (sekitar 87–90% umat Muslim) dan Syiah (10–13%, kebanyakan di Iran dan Irak); Buddha menjadi Theravada (Sri Lanka dan Asia Tenggara daratan), Mahayana (Asia Timur), dan Vajrayana (Tibet).</p>
      <p>Gambar: Indo-Eropa (${red('red')}) menyebar dari tempat asalnya di stepa melintasi Eurasia, lalu bersama kolonisasi melintasi samudra; ${blue('blue')} Sino-Tibet dan abu-abu Afro-Asia; di belakangnya, pohon silsilah rumpun itu.</p>`,
    cam: EASEL(ST.lang), lit: 'ie', look: {}, scene: 'lang',
    fig: "Rumpun Indo-Eropa",
  },
  {
    kicker: '3.8', title: "Dampak difusi", sub: "asimilasi, akulturasi, sinkretisme, dan multikulturalisme",
    body: `
      <p class="lede">Ketika budaya bertemu, lewat migrasi, penaklukan, atau media, masing-masing bisa mengubah yang lain. Para geograf menamai hasilnya menurut seberapa banyak tiap budaya bertahan.</p>
      <ul>
        <li><b>Asimilasi</b>: suatu kelompok melepaskan ciri-cirinya sendiri dan mengambil ciri budaya dominan sampai tak bisa dibedakan darinya. Sering dipaksakan: sejak 1879 Carlisle Indian Industrial School dan sekolah asrama yang meniru model itu mengambil anak-anak Pribumi Amerika dari keluarga mereka dan melarang bahasa serta agama mereka, dalam kata-kata pendirinya, Richard Henry Pratt, untuk “membunuh si Indian dalam dirinya, dan menyelamatkan si manusia.” Imigran generasi ketiga yang hanya berbahasa Inggris telah berasimilasi dalam hal bahasa.</li>
        <li><b>Akulturasi</b>: suatu kelompok mengadopsi sebagian ciri budaya lain sambil mempertahankan inti miliknya: imigran yang belajar bahasa Inggris dan berpakaian ala Amerika untuk bekerja tetapi mempertahankan agama, makanan, dan perayaan mereka di rumah.</li>
        <li><b>Sinkretisme</b>: ciri dari dua budaya melebur menjadi budaya baru. Santería di Kuba dan Vodou di Haiti memadukan agama Afrika Barat (Yoruba dan Fon) dengan Katolik; Día de los Muertos di Meksiko menggabungkan ritual Mesoamerika untuk orang mati dengan Hari Arwah Katolik; makanan Tex-Mex dan “Spanglish” juga berpadu.</li>
        <li><b>Multikulturalisme</b>: beberapa budaya hidup berdampingan dalam satu masyarakat, masing-masing mempertahankan identitasnya dalam kerangka kewargaan yang sama. Kanada menjadikannya kebijakan nasional pada ${M.CANADA.policy} dan undang-undang lewat Canadian Multiculturalism Act tahun ${M.CANADA.act}; kota besar seperti Toronto, London, dan New York multikultural dalam praktiknya.</li>
      </ul>
      <p><b>Konvergensi dan divergensi.</b> <b>Konvergensi budaya</b> adalah budaya yang makin mirip lewat kontak dan difusi: merek, musik, dan teknologi bersama dalam globalisasi. <b>Divergensi budaya</b> adalah budaya yang makin berjauhan, sering untuk melindungi identitas: orang Amish yang membatasi teknologi; Charter of the French Language Quebec (1977) yang mewajibkan bahasa Prancis di papan tanda dan sekolah; kuota Prancis untuk musik berbahasa Prancis di radio.</p>
      <p>Hasil-hasil itu bukan tahap yang tetap. Satu keluarga bisa berasimilasi dalam bahasa, berakulturasi dalam pakaian, dan mempertahankan agamanya; dan budaya dominan pun berubah (bahasa Inggris mengambil ribuan kata dari bangsa yang dijumpainya).</p>
      <p>Gambar: empat pertemuan antara minoritas ${blue('blue')} dan mayoritas ${red('red')} yang sama, setiap ciri berupa satu balok (${M.TRAITS.join(', ')}). Dalam asimilasi semua ${M.OUTCOMES[0].swap.length} berubah merah; dalam akulturasi hanya ${list(M.OUTCOMES[1].swap.map(j => M.TRAITS[j]))}; dalam sinkretisme ${list(M.OUTCOMES[2].blend.map(j => M.TRAITS[j]))} melebur; dalam multikulturalisme tidak ada yang dilepaskan, dan kerangka kewargaan bersama terbentuk di bawah keduanya. (Hipotetis.)</p>`,
    cam: { target: [ST.effects + 0.4, 1.2, 0.4], az: 0, el: 20, dist: 64 }, lit: 'syncretism', look: {}, scene: 'effects',
    fig: "Empat hasil kontak budaya",
  },
];

const spreadFacts = s => { const y = M.coverYear(s.c), k = M.spreadNow(y); return [['year', M.yr(y)], ["kedatangan terbaru", k ? `${H(k.rel).rel} sampai ${k.to}, ${M.yr(k.b)}` : '—'], ["jalur tergambar", `${M.spreadCount(y)} of ${M.SPREAD.length}`]]; };
const diffPlate = d => ({ text: `Difusi ${d.name} (${d.kind}): ${d.rule}. Contohnya: ${d.ex}.`, facts: s => [['adopted', `${M.adopted(s.c, d)} dari ${M.TOWN_N} kota`], ['hearth', `kota peringkat ${d.hearth.rank} menurut ukuran`]] });
const outPlate = (o, k) => ({ text: `${o.name}: ${o.text}.`, facts: s => [["ciri berubah", `${M.effCount(s.c, k)} of ${M.TRAITS.length}`], ['kept', M.TRAITS.filter(t => ![...o.swap, ...o.blend].includes(M.TRAITS.indexOf(t))).join(', ') || 'none']] });
const langPlate = (k, text) => ({ text, facts: () => [["negara di peta", `${CO[k].length}`], ["contohnya", CO[k].slice(0, 4).join(', ')]] });

export const PLATES = {
  spread: { text: "Agama-agama universal menyebar dari tempat asalnya, setiap jalur digambar sampai tahun kedatangannya: lewat misionaris, pedagang, penaklukan, dan perpindahan agama para penguasa, dan setelah 1492 lewat kolonisasi.", facts: spreadFacts },
  hearths: { text: "Tempat asal keempat agama universal, masing-masing dengan pendirinya: Buddha di Bodh Gaya, Kristen di Yerusalem dan Galilea, Islam di Mekah, Sikh di Punjab.", facts: () => M.HEARTHS.filter(h => h.kind === 'universalizing').map(h => [h.rel, `${h.place}, ${h.when}`]) },
  ethnic: { text: "Agama etnis sebagian besar tetap dekat tempat asalnya: Hindu di Asia Selatan (India dan Nepal ditampilkan), Yahudi di Levant, dibawa ke luar negeri oleh diaspora tetapi tidak dengan mencari pemeluk baru.", facts: () => M.HEARTHS.filter(h => h.kind === 'ethnic').map(h => [h.rel, `${h.place}, ${h.when}`]) },
  ...Object.fromEntries(M.FOLK.villages.map((v, i) => [v.key, { text: `Rumah rakyat dari tempat asal ${v.name} (Kniffen, 1965): ${v.house}. Dibangun dengan tangan dari bahan setempat, berbeda dari rumah di tempat asal lain tetapi sedikit berubah dari waktu ke waktu.`, facts: s => [["rumah lokal yang berdiri", `${M.FOLK.per - [0, 1, 2].filter(k => M.folkSwap(s.c, i, k) > 0.5).length} of ${M.FOLK.per}`]] }])),
  tract: { text: "Rumah budaya populer: satu rancangan yang dibangun massal, sama di setiap wilayah, menyebar cepat dan menggantikan gaya lokal (ketiadaan identitas tempat).", facts: s => { const k = M.folkCounts(s.c); return [["rumah tipe perumahan massal", `${k.pop} of ${k.all}`], ["rumah rakyat", `${k.folk} of ${k.all}`]]; } },
  layers: { text: "Sequent occupance (Whittlesey): setiap penghuni suatu tempat meninggalkan satu lapisan budayanya di lanskap, dibangun di atas lapisan sebelumnya.", facts: s => { const y = M.landYear(s.c); return [['year', `${Math.round(y)}`], ['layers', `${M.HS_USE.filter(r => r.from <= y).length} of ${M.HS_USE.length}`]]; } },
  hagia: { text: `Hagia Sophia, Istanbul, dibangun untuk Justinianus dan selesai pada ${HS.built}: sebuah gereja, lalu (sejak ${HS.mosque}) masjid, lalu (sejak ${HS.museum}) museum, dan sejak ${HS.again} menjadi masjid lagi.`, facts: s => { const k = M.hsUse(M.landYear(s.c)); return [['now', k ? k.use : '—'], ['under', k ? k.who : '—']]; } },
  minarets: { text: "Empat menara yang ditambahkan Utsmaniyah setelah 1453, dua yang terakhir dirancang Sinan: jejak sebuah masjid pada gereja Bizantium.", facts: () => [['added', "dari Mehmed II sampai Selim II"], ["penaklukan", `${HS.mosque}`]] },
  uses: { text: "Fungsinya pada garis waktu, dari 500 sampai hari ini: gereja (biru, dengan katedral Latin tentara salib di bawahnya), masjid (merah), museum (abu-abu), masjid lagi.", facts: () => M.HS_USE.map(r => [`${r.from}`, r.use]) },
  christian: { text: "Negara tempat lebih dari separuh penduduknya beragama Kristen (Pew, 2010): Amerika, Eropa, Rusia, sebagian besar Afrika di selatan Sahel, Oseania, dan Filipina.", facts: () => [["negara di peta", `${M.MAJ.christian.length}`], ["Umat Kristen, dunia 2020", `${S('christian').pct}%`]] },
  muslim: { text: "Negara tempat lebih dari separuh penduduknya Muslim (Pew, 2010): Afrika Utara dan Sahel, Timur Tengah, Asia Tengah, Pakistan, Bangladesh, Malaysia, dan Indonesia.", facts: () => [["negara di peta", `${M.MAJ.muslim.length}`], ["Umat Muslim, dunia 2020", `${S('muslim').pct}%`]] },
  dharmic: { text: "India dan Nepal yang mayoritas Hindu, serta Myanmar, Thailand, Laos, Kamboja, Sri Lanka, dan Mongolia yang mayoritas Buddha (Pew, 2010).", facts: () => [["Mayoritas Hindu", list(M.MAJ.hindu)], ["Mayoritas Buddha", `${M.MAJ.buddhist.length} countries`], ["Umat Hindu, dunia 2020", `${S('hindu').pct}%`]] },
  shares: { text: "Penduduk dunia menurut agama pada 2020 (Pew Research Center, 2025): umat Kristen dan Muslim bersama-sama lebih dari separuh; yang tidak berafiliasi seperempat.", facts: () => M.SHARES.map(r => [r.name, `${r.pct}%`]) },
  ...Object.fromEntries(M.DIFF.map(d => [d.key, diffPlate(d)])),
  english: langPlate('english', "Bahasa Inggris sebagai bahasa resmi: warisan Kekaisaran Inggris (dan Amerika Serikat di Filipina dan Liberia), serta koloni pemukim yang menjadi negara berbahasa Inggris."),
  iberian: langPlate('iberian', "Bahasa Spanyol atau Portugis sebagai bahasa resmi: warisan kekaisaran Spanyol dan Portugal, sejak 1490-an, di Amerika Latin serta di Angola dan Mozambik."),
  french: langPlate('french', "Bahasa Prancis sebagai bahasa resmi atau bahasa kerja: kekaisaran Prancis di Afrika Barat dan Tengah serta Samudra Hindia, dan kekaisaran Belgia di Kongo."),
  globes: { text: "Dunia yang menyusut (Harvey, 1989): ukuran tiap bola dunia sebanding dengan waktu perjalanan pada kecepatan rata-rata terbaik di eranya. Perjalanan yang lebih cepat membuat dunia terasa lebih kecil: kompresi ruang-waktu.", facts: s => { const k = M.eraNow(s.c); return k < 0 ? [['era', '—']] : [['era', M.ERAS[k].era], ['by', M.ERAS[k].how], ["ukuran dibandingkan 1500–1840", `1/${Math.round(M.ERAS[k].mph / M.ERAS[0].mph)}`]]; } },
  online: { text: "Porsi penduduk dunia yang memakai internet (ITU, lewat Bank Dunia): saluran difusi terbaru.", facts: s => { const y = M.nowYear(s.c); return [['year', `${Math.floor(y)}`], ['online', `${M.at(M.INTERNET, y).toFixed(0)}%`]]; } },
  ie: { text: "Indo-Eropa, menurut bahasa utama tiap negara: menyebar di seluruh Eurasia dari tempat asalnya (stepa, atau Anatolia), lalu lewat kolonisasi dan permukiman ke Amerika, Siberia, dan Oseania.", facts: () => [["sepuluh bahasa teratas di dalamnya", `${nIE} dari 10`], ['branches', M.IE_TREE.slice(0, 4).map(b => b.branch.split(' ')[0]).join(', ')]] },
  sino: { text: "Sino-Tibet, rumpun terbesar kedua: bahasa-bahasa Tionghoa (terutama Mandarin), Tibet, dan Burma.", facts: () => [["Penutur Mandarin", `${n(M.TOP.find(r => r.id === 'cmn').m)} million`]] },
  afro: { text: "Afro-Asia: bahasa-bahasa Semit (Arab, Ibrani, Amhara), bahasa Berber dan Kushitik (Somali), serta Hausa.", facts: () => [["Penutur bahasa Arab Baku", `${M.TOP.find(r => r.id === 'arb').m} million`]] },
  tree: { text: "Pohon silsilah rumpun Indo-Eropa: Proto-Indo-Eropa, direkonstruksi dari keturunannya, dan cabang-cabangnya dengan beberapa bahasa di masing-masing.", facts: () => M.IE_TREE.map(b => [b.branch, b.langs]) },
  ...Object.fromEntries(M.OUTCOMES.map((o, k) => [o.key, outPlate(o, k)])),
};
