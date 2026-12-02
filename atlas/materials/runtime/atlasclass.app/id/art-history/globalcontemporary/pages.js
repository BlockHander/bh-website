// The chapter, page by page: text on the left (each required work as a plate, our drawing of it, with the CED caption),
// and for the figure on the right the camera, the one lit thing and what is shown. Numbers come from model.js; works,
// dates and media from works.js (the CED's own captions).
import * as M from './model.js';
import { ST } from './world.js';
import { work } from '../works.js';
import { plate } from '../plates.js';

const red = t => `<span style="color:var(--red)">${t}</span>`;
const blue = t => `<span style="color:var(--blue)">${t}</span>`;
const n0 = n => n.toLocaleString('en-US');
const V = M.VVM, G = M.GATES, P = M.PAIK, S = M.SEEDS, B = M.BOOK;

export const PAGES = [
  {
    kicker: "Unit 10", title: "Kontemporer Global", sub: "1980 M hingga Kini",
    body: `
      <p class="lede">Unit terakhir adalah seni masa kini: ${M.UNIT.works} karya yang dibuat sejak sekitar 1980, oleh seniman kelahiran lima benua, dalam setiap medium mulai dari tinta di atas kertas hingga pesawat televisi, biji porselen, dan retakan di lantai museum.</p>
      <p>Poin CED adalah bahwa seni kontemporer kini merupakan bidang <b>global</b>. Berakhirnya kekaisaran kolonial, runtuhnya Komunisme di Eropa Timur, bangkitnya Tiongkok, dan internet telah membentuk gambaran dunia yang saling terhubung, bukan berpusat pada Eropa, dan seniman dari Afrika, Asia, Oseania, dan Bangsa-Bangsa Pertama kini mendapat perhatian sebesar seniman dari Eropa dan Amerika. Sebagian besar seni ini menjawab seni sebelumnya atau sebuah tradisi (selimut, kain kente, lukisan Rokoko, percetakan Tiongkok), sehingga tidak dapat dibaca tanpa mengetahui apa yang dijawabnya.</p>
      <p>Gambar ini menjalankan jam dari ${M.MAP.from} hingga ${M.MAP.to}: setiap karya muncul di tempat kelahiran senimannya pada tahunnya, ${red('red')} untuk seniman kelahiran Afrika, Asia, Oseania, Amerika Latin dan Karibia, atau Bangsa-Bangsa Pertama, ${blue('blue')} untuk Eropa, Amerika Serikat, dan Kanada.</p>
      <table class="data">
        <tr><th>topik</th><th></th><th>karya</th></tr>
        <tr><td>10.1</td><td>Bahan, proses, dan teknik</td><td>226, 228, 232, 238, 246</td></tr>
        <tr><td>10.2</td><td>Tujuan dan khalayak</td><td>225, 227, 229, 231, 234, 240, 241, 243, 248, 249, 250</td></tr>
        <tr><td>10.3</td><td>Interaksi di dalam dan lintas budaya</td><td>230, 233, 235, 236, 237, 242, 244, 245, 247</td></tr>
        <tr><td>10.4</td><td>Teori dan interpretasi</td><td>224, 239</td></tr>
      </table>
      <p>Unit 10 mencakup sekitar ${M.UNIT.share} bagian pilihan ganda, dan karya-karyanya sering muncul dalam esai, yang meminta kamu menghubungkan tampilan sebuah karya, dan asalnya, dengan maknanya.</p>`,
    cam: { target: [ST.map - 0.5, 0, 0], az: 0, el: 72, dist: 108 }, lit: 'w250', look: {}, scene: 'map',
    fig: "Dua puluh tujuh karya, lima benua",
  },
  {
    kicker: '10.1', title: "Peniup Terompet", sub: "Basquiat melukis dua pahlawan jazz, dan kata-kata",
    body: `
      ${plate(226)}
      <p class="lede">Jean-Michel Basquiat melukis saksofonis bebop <b>Charlie Parker</b> dan trompetis <b>Dizzy Gillespie</b> pada ${M.HORN.panels} panel kanvas yang dipasang pada kayu, secara keseluruhan ${M.HORN.in[0]} × ${M.HORN.in[1]} in, di atas latar yang sebagian besar hitam.</p>
      <p>Parker, dengan saksofonnya, berdiri di kiri; Gillespie, pipinya menggembung di atas trompetnya, di kanan; di antara mereka ada kepala besar dengan gigi terbuka. Di sekeliling mereka mengalir kata-kata dengan oilstick: ORNITHOLOGY (sebuah lagu Parker), BIRD (julukannya), DIZZY, PREE (putri bayi Parker) dan kata-kata anatomi seperti EAR dan TEETH. Kata-kata diulang, dan beberapa dicoret. Goresannya cepat dan kasar; figur-figurnya digambar, bukan dimodel.</p>
      <p>Basquiat, lahir di Brooklyn dari ayah Haiti dan ibu keturunan Puerto Riko, memulai sekitar 1978 sebagai separuh dari tag grafiti SAMO, menulis di dinding Manhattan bagian bawah, dan dalam beberapa tahun sudah dipamerkan di galeri. Ia menjadikan musisi dan atlet kulit hitam sebagai pahlawan, menempatkan mereka dalam lukisan di tempat seni Eropa menaruh para santo dan raja. Ia meninggal pada 1988 dalam usia dua puluh tujuh tahun.</p>
      <p>Dalam ujian: bagaimana <b>bahan dan teknik</b> membentuk makna (oilstick yang seperti krayon dan kata-kata yang dicoret-coret dan dicoret kembali membawa energi dan improvisasi bebop), dan bagaimana grafiti dan seni jalanan masuk ke galeri, salah satu <b>hierarki</b> yang ditantang yang disebut CED.</p>
      <p>Gambar: ketiga panel, para pemain dalam ${blue('blue')}, dan ${red('words')} yang ditulis lalu dicoret.</p>`,
    cam: { target: [ST.horn, 3.2, 0], az: 0, el: 6, dist: 26 }, lit: 'words', look: {}, scene: 'horn',
    fig: "Para pemain dan kata-kata",
  },
  {
    kicker: '10.1', title: "Androgyne III", sub: "tubuh berongga dari goni dan resin",
    body: `
      ${plate(228)}
      <p class="lede">Magdalena Abakanowicz menekan goni yang direndam resin ke atas cetakan untuk membuat cangkang kosong sebuah torso tanpa kepala, lalu meletakkannya di atas usungan rendah dari batang kayu. Karya ini berukuran ${M.ANDRO.in[0]} × ${M.ANDRO.in[1]} × ${M.ANDRO.in[2]} in (Metropolitan Museum of Art).</p>
      <p>Kulitnya kasar dan berkerut, berwarna karung; dari satu sisi tampak sebagai tubuh, dari sisi lain sebagai cangkang yang <b>berongga</b>. Judulnya menggabungkan laki-laki dan perempuan: figur ini bukan keduanya. Penyangganya, batang kayu pada kaki-kaki pendek, menggantikan kaki yang tidak ia miliki, dan mengingatkan pada usungan atau tandu jenazah.</p>
      <p>Abakanowicz (1930–2017) hidup melalui Perang Dunia Kedua dan dasawarsa komunis di Polandia. Ia pertama kali dikenal lewat patung serat tenun besar, dan pada 1970-an dan ’80-an beralih ke seri tubuh dan punggung berongga yang nyaris identik, figur yang dilucuti identitasnya. Karya-karya itu dibaca sebagai gambaran individu yang hilang di tengah kerumunan dan tubuh sebagai sesuatu yang rapuh, aus, namun bertahan: tema <b>eksistensial</b>, salah satu tema luas yang tercantum dalam CED.</p>
      <p>Dalam ujian: bahan sederhana (goni, bahan karung) yang dipakai untuk patung, bertentangan dengan perunggu dan marmer tradisi, dan apa arti pilihan itu.</p>
      <p>Gambar memutar torso di atas batang kayunya, dibelah untuk memperlihatkan ${red("bagian dalam yang berongga")}.</p>`,
    cam: { target: [ST.andro, 0.8, 0], az: 20, el: 20, dist: 9 }, lit: 'torso', look: {}, scene: 'andro',
    fig: "Tubuh berongga di atas batang kayu",
  },
  {
    kicker: '10.1', title: "Menari di Louvre", sub: "sebuah selimut cerita",
    body: `
      ${plate(232)}
      <p class="lede">Yang pertama dari ${M.LOUVRE.quilts} selimut cerita dalam <i>The French Collection</i> karya Faith Ringgold: kanvas berlukis yang dibingkai teks tulisan tangan dan tepi dari kain perca, celup ikat, dan cetak, ${M.LOUVRE.in[0]} × ${M.LOUVRE.in[1]} in.</p>
      <p>Dalam gambar itu seorang perempuan, Marcia, dan ${M.LOUVRE.daughters} putri kecilnya menari di Louvre di depan <b>Mona Lisa</b>, yang mereka abaikan. Teksnya, ditulis dengan tulisan tangan Ringgold, dituturkan oleh Willia Marie Simone, perempuan muda kulit hitam fiktif yang pergi ke Paris pada 1920-an untuk menjadi seniman, sebagian diambil dari Ringgold sendiri dan ibunya. Seri ini membawanya melewati dunia seni Eropa yang tidak menyediakan tempat baginya.</p>
      <p>Ringgold (1930–2024) mulai membuat selimut pada ${M.LOUVRE.first} bersama ibunya, seorang penjahit dan perancang busana di Harlem. <b>Selimut cerita</b> menggabungkan dua tradisi: lukisan di atas kanvas, seni tinggi museum, dan menjahit selimut, kerajinan yang diwariskan di antara perempuan Afrika-Amerika. Menempatkan yang kedua mengelilingi yang pertama, dengan kata-kata, menantang hierarki seni dan kerajinan yang disebut CED, dan keluarga yang menari riang melewati lukisan paling terkenal di Barat diam-diam mengklaim museum.</p>
      <p>Gambar: ${blue("tepi kain perca")} selimut, panel-panel tulisannya, Mona Lisa, dan ${red('dancers')}.</p>`,
    cam: { target: [ST.louvre, 2.0, 0], az: 0, el: 8, dist: 14 }, lit: 'dancers', look: {}, scene: 'louvre',
    fig: "Menari melewati Mona Lisa",
  },
  {
    kicker: '10.1', title: "Electronic Superhighway (Jalan Raya Elektronik)", sub: "Amerika Serikat dalam pesawat televisi dan neon",
    body: `
      ${plate(238)}
      <p class="lede">Nam June Paik membangun peta Amerika Serikat dari pesawat televisi, sekitar ${P.tvs} buah, setiap negara bagian diberi garis tepi neon berwarna, sekitar ${P.ft[0]} × ${P.ft[1]} × ${P.ft[2]} ft (Smithsonian American Art Museum).</p>
      <p>Layar setiap negara bagian memutar video tentangnya, klip film, berita, dan gambar yang terkait dengan tempat itu dengan potongan cepat, sehingga dinding berkedip dengan puluhan program sekaligus. Alaska dan Hawaii berdiri terpisah, seperti pada peta. Di Washington, D.C., kamera sirkuit tertutup menampilkan penonton di layar. Ini adalah instalasi video ${P.channels} saluran.</p>
      <p>Paik (1932–2006), lahir di Seoul, bekerja dengan seniman Fluxus dan disebut bapak seni video. Ia mencetuskan frasa “jalan raya super elektronik” pada ${P.coined}, meramalkan jaringan yang akan menghubungkan orang di mana-mana. Karya ini sekaligus potret negara yang dibentuk oleh medianya dan gambaran era informasi: televisi sebagai lanskap tempat orang Amerika hidup.</p>
      <p>Dalam ujian: <b>teknologi</b> sebagai bahan (“perkembangan teknologi” dalam CED), dan bagaimana karya ini merayakan sekaligus mempertanyakan media yang membentuk suatu bangsa.</p>
      <p>Gambar: pesawat televisi yang ditumpuk membentuk garis tepi negara, ${blue('screens')} mereka berubah bergelombang, ${red('neon')} di sekeliling tepinya.</p>`,
    cam: { target: [ST.paik - 0.6, 1.0, 0], az: 0, el: 6, dist: 21 }, lit: 'neon', look: {}, scene: 'paik',
    fig: "Sebuah negara dari layar",
  },
  {
    kicker: '10.1', title: "Stadia II", sub: "sebuah stadion, digambar dan disapu",
    body: `
      ${plate(246)}
      <p class="lede">Kanvas Julie Mehretu, ${M.STADIA.in[0]} × ${M.STADIA.in[1]} in (Carnegie Museum of Art), adalah badai garis dan bentuk di atas gambar arsitektur sebuah stadion.</p>
      <p>Garis tinta halus menata tingkat-tingkat melengkung dan atap sebuah arena; di atasnya, dalam lapisan cat, berputar bentuk-bentuk berwarna: serpihan bendera, lambang, spanduk, dan busur, tertarik ke pusaran di tengah. Gambar dan cat berlapis-lapis, sehingga lukisan ini memiliki kedalaman tanpa satu titik pandang pun. Ini salah satu dari tiga lukisan <i>Stadia</i> tahun 2004.</p>
      <p>Mehretu, lahir di Addis Ababa pada 1970 dan dibesarkan di Michigan, membangun lukisan abstrak dari diagram kota dan bangunan. Stadion mengumpulkan kerumunan untuk sebuah tontonan: olahraga, bangsa-bangsa bersaing di bawah bendera, dan, dengan perluasan, kekuasaan, perang, dan energi kerumunan global. Abstraksinya membawa makna-makna itu tanpa menceritakan kisah.</p>
      <p>Dalam ujian: bagaimana teknik (gambar dan cat berlapis pada kanvas yang sangat besar) membentuk makna, dan bagaimana abstraksi dapat membawa muatan sosial.</p>
      <p>Gambar: ${blue('stadium')} digambar bertingkat, dan ${red("bentuk-bentuk berwarna")} berputar ke dalamnya.</p>`,
    cam: { target: [ST.stadia, 2.0, 0], az: 0, el: 4, dist: 14 }, lit: 'shapes', look: {}, scene: 'stadia',
    fig: "Bendera dalam pusaran",
  },
  {
    kicker: '10.2', title: "Monumen Veteran Vietnam", sub: "dinding nama-nama, dipahat ke dalam tanah",
    body: `
      ${plate(225)}
      <p class="lede">Pada ${V.won}, mahasiswi Yale berusia ${V.age} tahun, Maya Lin, memenangkan sayembara nasional dengan ${n0(V.entries)} peserta lewat rancangan paling sederhana: dua dinding granit hitam yang dipoles, terbenam ke dalam lereng National Mall, bertemu pada sudut ${V.angle}°.</p>
      <p>Setiap dinding sepanjang ${V.len} ft (246 ft 9 in), setinggi ${V.hVertex} ft di titik temu dan menirus hingga 8 in di ujung-ujungnya. Satu sayap menunjuk ke <b>Washington Monument</b>, yang lain ke <b>Lincoln Memorial</b>. Di atasnya dipahat nama-nama yang gugur dan hilang, sekitar ${n0(V.names)} hingga kini, menurut urutan saat mereka gugur: dari ${V.from} di titik temu keluar sepanjang dinding timur, lalu dari ujung jauh dinding barat kembali ke titik temu, berakhir pada ${V.to}. Perang dimulai dan berakhir di titik yang sama. Batunya dipoles sehingga pengunjung melihat bayangan diri mereka di antara nama-nama.</p>
      <p>Tidak ada bendera, tidak ada patung, tidak ada kata kemenangan. Beberapa veteran menyerang rancangan itu sebagai luka hitam yang memalukan; sebagai kompromi, tiang bendera dan patung perunggu tiga prajurit karya Frederick Hart ditambahkan di dekatnya (${V.soldiers}), dan kemudian Vietnam Women’s Memorial (${V.women}). Dindingnya sendiri menjadi salah satu monumen yang paling banyak dikunjungi di negeri itu: orang menyentuh nama-nama itu dan membuat gosokan darinya.</p>
      <p>Dalam ujian: <b>tujuan dan penonton</b>. Monumen untuk perang yang memecah belah menghormati individu, bukan tujuannya, dan penerimaannya berubah dari kontroversi menjadi ziarah.</p>
      <p>Gambar: kedua dinding (tingginya dilipat tiga agar terlihat, monumen-monumen digambar jauh lebih dekat dari sebenarnya); ${red('names')} mengisinya menurut urutan korban; ${blue('blue')} garis-garis ke kedua monumen.</p>`,
    cam: { target: [ST.wall, 1.0, 1.0], az: 0, el: 24, dist: 72 }, lit: 'names', look: {}, scene: 'wall',
    fig: "Nama-nama menurut urutan gugur",
  },
  {
    kicker: '10.2', title: "Pohon-Pohon Musim Panas", sub: "tinta Korea, diperbarui",
    body: `
      ${plate(227)}
      <p class="lede">Song Su-nam menorehkan sapuan tinta vertikal yang lebar berdampingan di sepanjang selembar kertas, basah di atas basah, sehingga masing-masing merembes ke yang berikutnya: hitam beludru dan abu-abu pucat yang terbaca sebagai sekumpulan pohon di kabut musim panas, atau tak lain hanyalah tinta.</p>
      <p>Tinta di atas kertas adalah medium tertua lukisan Asia Timur, goresan kuas seorang pelukis-cendekiawan. Pada 1980-an Song, profesor di Universitas Hongik di Seoul, memimpin gerakan <b>Sumukhwa</b> (lukisan tinta), yang mendorong pelukis Korea kembali ke tinta dan kertas, bukan mengadopsi cat minyak Barat, sambil memperbaruinya. Hasilnya tampak seperti abstraksi Barat, bidang warna para pelukis Amerika tahun 1950-an, namun alat serta rasa terhadap kuas dan kertas yang menyerapnya adalah milik Korea.</p>
      <p>Dalam ujian: karya yang mempertahankan bahan <b>tradisi</b> tetapi mengubah tampilannya, dan mengapa: seni nasional yang didefinisikan berhadapan dengan Barat pada saat Korea memodernisasi diri dengan cepat. CED menyarankannya untuk membahas bagaimana bentuk dan bahan membentuk penerimaan.</p>
      <p>Gambar: ${red('ink')} dibubuhkan sapuan demi sapuan dan menyebar ke dalam kertas.</p>`,
    cam: { target: [ST.trees, 1.8, 0], az: 0, el: 4, dist: 13 }, lit: 'ink', look: {}, scene: 'trees',
    fig: "Tinta merembes ke dalam kertas",
  },
  {
    kicker: '10.2', title: "Buku dari Langit", sub: "ribuan aksara yang tak seorang pun dapat membaca",
    body: `
      ${plate(229)}
      <p class="lede">Xu Bing menghabiskan ${B.years} tahun menciptakan sekitar ${n0(B.chars)} aksara yang tampak seperti aksara Tionghoa tetapi tidak bermakna, memahat sendiri masing-masing dalam huruf cetak lepas dari kayu pir, dan mencetaknya sebagai buku dan gulungan panjang.</p>
      <p>Pencetakannya tradisional: huruf disusun dan halaman dicetak serta dijilid oleh salah satu bengkel terakhir jenis lama, sebanyak ${B.volumes} jilid dengan ${B.pages} halaman. Saat dipasang, karya ini memenuhi ruangan: gulungan menggantung dalam lengkung besar dari langit-langit, panel melapisi dinding, dan buku terbuka tergeletak berderet di lantai, seperti perpustakaan atau kuil. Pembaca aksara Tionghoa mengenali setiap goresan tetapi tidak dapat membaca satu kata pun.</p>
      <p>Karya ini pertama kali dipamerkan di Beijing pada ${B.shown}. Setelah penindasan Lapangan Tiananmen tahun 1989 karya ini diserang di pers resmi, dan pada ${B.left} Xu pindah ke Amerika Serikat. Maknanya terbuka: komentar tentang tulisan sebagai otoritas (kitab klasik, bahasa resmi, propaganda), tentang makna yang dikosongkan, atau tentang kerja keras dan keindahan buku demi dirinya sendiri.</p>
      <p>Dalam ujian: <b>tujuan dan penonton</b>. Karya yang sama terbaca berbeda oleh mereka yang membaca bahasa Tionghoa dan yang tidak, dan di Beijing pada 1988 dan di luar negeri setelah 1990.</p>
      <p>Gambar: ruangan, ${blue('scrolls')} yang menggantung di atas, dan sebuah blok ${red('type')} yang mencetak aksara ciptaan.</p>`,
    cam: { target: [ST.book, 1.8, 0], az: 10, el: 16, dist: 24 }, lit: 'type', look: {}, scene: 'book',
    fig: "Huruf cetak, buku, dan gulungan",
  },
  {
    kicker: '10.2', title: "Tanpa Judul &#35;228", sub: "Cindy Sherman sebagai Judith",
    body: `
      ${plate(231)}
      <p class="lede">Foto berwarna besar, ${M.SHERMAN.cm[0]} × ${M.SHERMAN.cm[1]} cm: seorang perempuan berjubah merah berdiri di depan tirai tebal, mengangkat kepala yang terpenggal. Perempuan itu adalah Cindy Sherman, dengan kostum, wig, dan riasan; kepalanya adalah prostetik.</p>
      <p>Karya ini termasuk dalam <b>History Portraits</b>-nya (${M.SHERMAN.series[0]}–${M.SHERMAN.series[1]}), tempat ia menghadirkan ulang tampilan potret Eropa dan lukisan sejarah Renaisans dan Barok, sering dengan payudara, hidung, dan topeng palsu yang kentara. Di sini ia menjadi <b>Judith</b>, tokoh perempuan Alkitab yang memenggal jenderal Asyur Holofernes, subjek yang dilukis oleh Botticelli, Caravaggio, dan Artemisia Gentileschi. CED mencatat bagaimana ia menciptakan kaitan itu: subjek Alkitab, merah jubah sang tokoh, dan tirai di belakangnya.</p>
      <p>Sherman tidak menyalin satu lukisan pun. Ia tinggal di Roma saat mengerjakan sebagian seri ini tetapi, menurut pengakuannya sendiri, bekerja dari reproduksi dalam buku, bukan dari karya aslinya. Leluconnya dan maksudnya sama: mahakarya lama sudah merupakan gambar dari gambar, dan peran (tokoh pahlawan, korban, model) adalah kostum. Tafsir feminis melihatnya merebut kuasa pelukis laki-laki untuk menggambarkan perempuan.</p>
      <p>Dalam ujian: <b>apropriasi</b> sejarah seni; fotografi sebagai pertunjukan; seniman sebagai modelnya sendiri.</p>
      <p>Gambar: Judith dengan ${red("jubah merah")} mengangkat kepala di depan ${blue('drapery')}.</p>`,
    cam: { target: [ST.sherman, 2.0, 0], az: 10, el: 6, dist: 13 }, lit: 'judith', look: {}, scene: 'sherman',
    fig: "Judith dengan kepala",
  },
  {
    kicker: '10.2', title: "Penciptaan Bumi", sub: "negeri Emily Kame Kngwarreye, dalam titik-titik",
    body: `
      ${plate(234)}
      <p class="lede">${M.EARTH.panels} panel linen disatukan menjadi satu gambar, ${M.EARTH.cm[0]} × ${M.EARTH.cm[1]} cm secara keseluruhan, ditutupi sapuan dan titik warna yang saling bertumpuk: kuning, hijau, biru, putih, tanah setelah hujan.</p>
      <p>Emily Kame Kngwarreye adalah tetua Anmatyerre dari <b>Utopia</b>, di Northern Territory, Australia. Ia mengambil batik bersama perempuan komunitasnya sejak ${M.EARTH.batik} dan mulai melukis di atas kanvas hanya pada ${M.EARTH.began}, di usia tujuh puluhan akhir; dalam delapan tahun sebelum wafat pada 1996 ia membuat ribuan lukisan. Subjeknya adalah <b>Alhalkere</b>, negerinya, serta tumbuhan, musim, dan kisah leluhur yang terikat padanya.</p>
      <p>Bagi banyak penonton, lukisan-lukisan itu tampak seperti abstraksi Barat, Impresionis atau Ekspresionis Abstrak. Sumbernya berbeda: lukisan tubuh dan rancangan tanah dalam upacara Aborigin, serta pengetahuan tentang tanah yang sekaligus merupakan hukum dan agama. Karya ini mengangkat pertanyaan CED tentang bagaimana seni dipahami lintas budaya, dan tentang pasar: pada ${M.EARTH.sold} karya ini terjual seharga A$${M.EARTH.price}, rekor saat itu bagi seniman perempuan Australia maupun seni Aborigin.</p>
      <p>Gambar: keempat panel terhampar datar, titik-titik dibangun lapis demi lapis, ${blue('earlier')} lalu ${red('later')}.</p>`,
    cam: { target: [ST.earth, 0, 1.4], az: 0, el: 55, dist: 20 }, lit: 'dots', look: {}, scene: 'earth',
    fig: "Lapisan titik-titik",
  },
  {
    kicker: '10.2', title: "Museum Guggenheim Bilbao", sub: "bangunan sebagai merek dagang sebuah kota",
    body: `
      ${plate(240)}
      <p class="lede">Museum Frank Gehry di Sungai Nervión di Bilbao, dibuka pada ${M.BILBAO.opened}: gugusan bentuk melengkung yang dilapisi sekitar ${n0(M.BILBAO.sheets)} lembar tipis <b>titanium</b>, bergabung dengan blok-blok berlapis batu kapur dan dinding kaca.</p>
      <p>Lengkungan-lengkungannya dirancang dengan <b>CATIA</b>, perangkat lunak komputer yang dibuat untuk merancang pesawat terbang, yang dapat mengubah model Gehry menjadi rangka baja dan panel yang dapat dibangun. Di dalam, atrium tinggi terbuka ke sungai dan galeri-galeri; sebuah galeri panjang melintas di bawah jembatan La Salve, dan bangunan menjulang melewatinya menjadi menara. Titanium, setipis kurang dari setengah milimeter, berkilau dan berubah mengikuti cuaca. Museum ini seluas sekitar ${n0(M.BILBAO.m2)} m², dengan ${M.BILBAO.galleries} galeri mengelilingi atrium.</p>
      <p>Pemerintah Basque membiayainya untuk menghidupkan kembali kota industri yang merosot; Yayasan Guggenheim menyediakan koleksi dan namanya. Berhasil: pengunjung datang demi bangunannya sendiri, dan <b>efek Bilbao</b>, museum spektakuler sebagai merek sebuah kota, ditiru di seluruh dunia. Itulah tepat maksud CED: <b>bangunan ikonik</b> menjadi merek dagang yang diincar kota-kota, dan desain berbantuan komputer memungkinkan bentuk-bentuk baru.</p>
      <p>Gambar: bentuk-bentuk ${red('titanium')} menjulang di samping blok-blok batu, ${blue('river')} di depan, jembatan melintas di atasnya.</p>`,
    cam: { target: [ST.bilbao, 1.2, 0], az: 20, el: 28, dist: 36 }, lit: 'titanium', look: {}, scene: 'bilbao',
    fig: "Titanium di tepi sungai",
  },
  {
    kicker: '10.2', title: "Pure Land (Tanah Suci)", sub: "seorang dewi di atas laut, dibuat secara digital",
    body: `
      ${plate(241)}
      <p class="lede">Mariko Mori tampil sebagai Kichijōten, dewi keberuntungan dan keindahan dalam agama Buddha, melayang di atas teratai di atas laut yang tenang dan memegang permata pengabul permohonan, dikelilingi ${M.PURE.musicians} pemusik kecil, bundar, mirip makhluk asing di atas awan: foto di atas kaca berukuran ${M.PURE.in[0]} × ${M.PURE.in[1]} in (Los Angeles County Museum of Art).</p>
      <p>Ia memotret adegan itu di Laut Mati dan mengolahnya kembali di komputer, menghaluskan kulitnya menjadi cahaya seperti boneka dan menambahkan para pemusik serta cahaya; formasi garam Laut Mati tampak di tepi pantai. <b>Tanah Murni</b> adalah surga Buddha Amida, tujuan Buddhisme Tanah Murni, yang sejak lama dibayangkan di Jepang dengan pemusik surgawi di atas awan, seperti yang diukir di sekeliling Balai Phoenix di Byōdō-in; Mori menempatkan dirinya di tempat Buddha seharusnya berada. Mori mendandani subjek lama itu dengan tampilan budaya pop Jepang: anime, cosplay, warna mengilap iklan.</p>
      <p>Ini salah satu dari empat karya <i>Esoteric Cosmos</i>-nya, yang menggabungkan tradisi spiritual dengan teknologi. Perpaduan itulah intinya: apakah ini gambaran transendensi atau fantasi konsumen tentangnya? CED mencantumkannya untuk <b>tujuan dan penonton</b> dan untuk campur aduk yang sakral dan yang populer.</p>
      <p>Gambar: ${blue('sea')}, ${red('goddess')} di atas teratainya, para pemusik mengelilinginya.</p>`,
    cam: { target: [ST.pure, 1.5, 0], az: 0, el: 6, dist: 15 }, lit: 'goddess', look: {}, scene: 'pure',
    fig: "Seorang dewi di atas teratai",
  },
  {
    kicker: '10.2', title: "Darkytown Rebellion (Pemberontakan Darkytown)", sub: "siluet, cahaya, dan bayangan penonton",
    body: `
      ${plate(243)}
      <p class="lede">Kara Walker menempelkan figur-figur kertas hitam yang digunting di dinding sebuah ruangan, sekitar ${M.DARKY.ft[0]} × ${M.DARKY.ft[1]} ft, dan menyorotkan cahaya berwarna ke atasnya dari proyektor di atas kepala.</p>
      <p><b>Siluet</b> adalah bentuk potret santun abad kedelapan belas. Walker memakainya untuk kekerasan yang liar di Selatan sebelum Perang Saudara: orang-orang yang diperbudak bangkit melawan para penindasnya, tubuh-tubuh bertarung, melarikan diri, jatuh, banyak yang diambil dari karikatur rasis pada masa itu. Warna yang diproyeksikan membasuh dinding dan langit-langit, dan bayangan pengunjung sendiri jatuh di antara figur-figur itu, sehingga penonton menjadi bagian dari adegan. Ia mengambil judulnya dari lukisan lanskap anonim yang direproduksi dalam katalog lukisan rakyat Amerika tahun ${M.DARKY.catalogue}.</p>
      <p>Walker memenangkan hibah MacArthur pada ${M.DARKY.macarthur} di usia dua puluh tujuh tahun. Pada tahun yang sama seniman Betye Saar berkampanye menentang pemakaian stereotipnya, dengan alasan bahwa itu mengulang gambar-gambar yang diserangnya. Perdebatan tentang siapa yang boleh memakai gambar semacam itu, dan untuk tujuan apa, merupakan bagian dari sejarah karya ini.</p>
      <p>Dalam ujian: <b>tujuan dan penonton</b>; bagaimana medium (kerajinan sopan yang kuno) membuat kekerasan lebih sulit dihindari dan melibatkan penonton.</p>
      <p>Gambar: siluet kertas gunting di dinding dalam ${blue("cahaya berwarna")}, dan seorang penonton yang berjalan melaluinya dan ${red('shadow')}-nya bergabung dengan mereka.</p>`,
    cam: { target: [ST.darky, 1.6, 0], az: 0, el: 10, dist: 24 }, lit: 'shadow', look: {}, scene: 'darky',
    fig: "Bayangan penonton bergabung dengan mereka",
  },
  {
    kicker: '10.2', title: "Shibboleth", sub: "retakan di lantai Tate Modern",
    body: `
      ${plate(248)}
      <p class="lede">Untuk Turbine Hall Tate Modern di London, ${M.SHIB.open} hingga ${M.SHIB.close}, Doris Salcedo membuat retakan sepanjang ${M.SHIB.m} m yang membentang sepanjang lantai beton, sempit di satu ujung dan melebar serta bercabang ke arah ujung lainnya.</p>
      <p>Pengunjung berjalan menyusurinya, mengintip ke dalam, melangkahinya. Salcedo, lahir di Bogotá pada 1958, mengatakan karya ini tentang perbatasan dan pengalaman imigran, segregasi, dan kebencian rasial: jurang antara dunia kaya dan miskin, Barat dan bekas jajahannya. <b>Shibboleth</b> adalah kata yang dipakai untuk membedakan orang dalam dari orang luar: dalam Kitab Hakim-hakim, orang Gilead membunuh mereka yang tidak dapat mengucapkannya. Ketika pameran berakhir retakan itu ditutup, dan garisnya tetap ada di lantai sebagai bekas luka.</p>
      <p>“Saya tidak melihat karya ini sebagai serangan, saya hanya menganggapnya sebagai pengingat,” kata Salcedo (Tate). Karya ini <b>site-specific</b>, dibuat untuk satu bangunan, dan sebagian besar <b>efemeral</b>: yang bertahan adalah bekas lukanya, foto, dan ingatan berdiri di atasnya.</p>
      <p>Dalam ujian: tujuan dan penonton, dan bagaimana bentuk karya (celah di lantai museum) membawa makna politik tanpa satu gambar pun.</p>
      <p>Gambar: ${red('crack')} membuka sepanjang aula, lalu ditutup; sebuah ${blue('visitor')} sebagai skala (digambar sekitar dua kali ukuran sebenarnya).</p>`,
    cam: { target: [ST.shib, 0.9, 0], az: 10, el: 26, dist: 28 }, lit: 'crack', look: {}, scene: 'shib',
    fig: "Retakan sepanjang aula",
  },
  {
    kicker: '10.2', title: "MAXXI", sub: "museum Zaha Hadid dengan galeri-galeri yang mengalir",
    body: `
      ${plate(249)}
      <p class="lede">Museum Nasional Seni Abad XXI di Roma, karya Zaha Hadid: galeri beton panjang yang melengkung, tumpang tindih, dan saling melintas, di lokasi bekas barak tentara di kawasan Flaminio. Hadid memenangi kompetisi pada ${M.MAXXI.won}; museum dibuka pada ${M.MAXXI.opened}.</p>
      <p>Tidak ada ruangan dalam arti biasa: galeri-galerinya adalah volume yang berkesinambungan, seperti aliran yang menyatu dan berpisah, dihubungkan oleh bidang miring dan tangga di atrium yang tinggi, di bawah atap kaca yang digantungi sirip beton. Dindingnya dari beton pemadat sendiri yang halus. Seluas sekitar ${n0(M.MAXXI.m2)} m², bangunan ini menampung dua museum, seni dan arsitektur, dan mempertahankan salah satu bangunan barak lama di lokasinya.</p>
      <p>Hadid, lahir di Baghdad pada 1950, adalah perempuan pertama yang memenangi Pritzker Prize (${M.MAXXI.pritzker}); MAXXI memenangi RIBA Stirling Prize pada ${M.MAXXI.prize}. Bentuk-bentuknya, yang dirancang dengan komputer, termasuk arsitektur <b>aspiratif dan visioner</b> dalam CED, dan bangunan ini dimaksudkan menjadikan Roma, kota monumen kuno, rumah bagi seni kontemporer juga.</p>
      <p>Gambarnya: ${red('galleries')} yang mengalir saling melintas di atas dan di bawah, ${blue("bekas barak")} yang dipertahankan di sampingnya, dan rute seorang pengunjung melewatinya.</p>`,
    cam: { target: [ST.maxxi, 1.5, 0], az: 25, el: 30, dist: 40 }, lit: 'streams', look: {}, scene: 'maxxi',
    fig: "Galeri sebagai aliran",
  },
  {
    kicker: '10.2', title: "Kui Hua Zi (Biji Bunga Matahari)", sub: "seratus juta biji porselen",
    body: `
      ${plate(250)}
      <p class="lede">Ai Weiwei menutupi lantai Turbine Hall di Tate Modern dengan ${S.n / 1e6} juta biji bunga matahari, ${S.open} hingga ${S.close}. Masing-masing dari porselen, dipahat dan dilukis dengan tangan.</p>
      <p>Lebih dari ${n0(S.artisans)} orang di <b>Jingdezhen</b>, kota yang membuat porselen untuk kaisar-kaisar Tiongkok, mengerjakannya selama sekitar ${S.years} tahun, setiap biji melewati sekitar tiga puluh langkah. Biji-biji itu terhampar sedalam sekitar ${S.cm} cm di atas ${n0(S.m2)} m², sekitar ${S.tonnes} ton seluruhnya. Pengunjung awalnya berjalan di atasnya; dalam beberapa hari hamparan itu dipagari tali karena debu porselen berbahaya bagi kesehatan.</p>
      <p>Biji-biji itu membawa beberapa makna. Dalam poster propaganda Mao, sang pemimpin adalah matahari dan rakyat adalah bunga matahari yang menghadap kepadanya. Biji bunga matahari adalah camilan yang dibagikan di masa sulit. Seratus juta biji yang tampak serupa, padahal masing-masing unik dan dibuat dengan tangan, mengangkat hubungan individu dengan massa, dan produksi massal “Made in China” dengan kerajinan. Pada April 2011, saat pameran berlangsung, Ai ditahan oleh otoritas Tiongkok dan ditahan sekitar delapan puluh hari. Tate membeli sekitar ${S.tate / 1e6} juta biji itu pada ${S.bought}.</p>
      <p>Dalam ujian: tujuan dan khalayak; kerajinan dan bahan tradisional yang dipakai untuk karya konseptual; seniman sebagai tokoh politik.</p>
      <p>Gambarnya: biji-biji yang dituang di lantai (setiap biji yang digambar di sini mewakili ${n0(S.n / M.SEEDDRAW)}), dan ${red("satu biji")} yang dilukis dengan tangan.</p>`,
    cam: { target: [ST.seeds, 0.5, 0.5], az: 0, el: 35, dist: 28 }, lit: 'seed', look: {}, scene: 'seeds',
    fig: "Seratus juta biji",
  },
  {
    kicker: '10.3', title: "Pink Panther", sub: "sebuah pin-up dan kartun, dalam porselen",
    body: `
      ${plate(230)}
      <p class="lede">Seorang pirang bertelanjang dada, sering dikenali sebagai bintang film Jayne Mansfield, memeluk tokoh kartun Pink Panther, yang terkulai di pelukannya: porselen berglasir, ${M.PANTHER.in[0]} × ${M.PANTHER.in[1]} × ${M.PANTHER.in[2]} in, salah satu dari edisi ${M.PANTHER.edition} (satu ada di Museum of Modern Art).</p>
      <p>Karya ini termasuk dalam seri <b>Banality</b> karya Jeff Koons, yang dipamerkan pada 1988: patung-patung besar bertema kitsch (selebritas, tokoh kartun, hewan lucu) yang dibuat dengan bahan dan gaya patung porselen kecil dan patung religius berukir. Koons tidak membuatnya dengan tangan; ia merancangnya dan meminta pengrajin terampil di bengkel-bengkel Eropa membuatnya.</p>
      <p>Karya ini memadukan dua citra dari budaya populer Amerika, pin-up dan kartun televisi, dan memberinya kilau barang koleksi berharga. Penonton masih terbelah apakah karya ini mengolok selera pasar massal atau merayakannya.</p>
      <p>Dalam ujian: <b>interaksi</b> antara seni tinggi dan budaya populer; <b>apropriasi</b> citra media massa; seniman sebagai perancang, bukan pembuat.</p>
      <p>Gambar ini memutar kelompok patung itu: ${red('cartoon')}, ${blue('pin-up')} yang memeluknya.</p>`,
    cam: { target: [ST.panther, 1.4, 0], az: 15, el: 8, dist: 10 }, lit: 'cartoon', look: {}, scene: 'panther',
    fig: "Sebuah pin-up dan sebuah kartun",
  },
  {
    kicker: '10.3', title: "Perdagangan (Hadiah untuk Menukar Tanah dengan Orang Kulit Putih)", sub: "sebuah kano kosong dan untaian pernak-pernik",
    body: `
      ${plate(233)}
      <p class="lede">Sebuah kanvas ${M.TRADE.in[0]} × ${M.TRADE.in[1]} in (Chrysler Museum of Art), dilukis oleh Jaune Quick-to-See Smith pada ${work(233).y[0]}, peringatan lima ratus tahun pelayaran pertama Columbus, untuk serangkaian karya yang ia sebut <i>The Quincentenary Non-Celebration</i>. Di tengahnya ada sebuah kano kosong berukuran hampir sebesar aslinya, dilukis di atas kolase guntingan koran.</p>
      <p>Di atas kanvas tergantung rantai yang dirangkai dengan benda-benda: suvenir tim olahraga dengan nama dan maskot penduduk asli Amerika (Washington Redskins, Atlanta Braves, Cleveland Indians), tomahawk mainan, hiasan kepala berbulu milik anak, sabuk manik-manik, boneka “Indian” plastik. Judulnya menjawab kisah lama, lebih mirip legenda daripada fakta, tentang Manhattan yang dibeli dengan barang senilai beberapa dolar: inilah barang yang ditawarkan kini, sebagai ganti sebuah benua.</p>
      <p>Smith (1940–2025) adalah anggota terdaftar Confederated Salish and Kootenai Nation di Montana. Lukisannya memadukan metode seni Barat modern (kolase, sapuan kuas ekspresif) dengan sejarah penduduk asli; guntingan itu berasal dari <i>Char-Koosta</i>, surat kabar bangsanya. Karya ini mengubah perayaan 1992 menjadi pertanyaan tentang siapa yang membayarnya, dan tentang bagaimana bangsa-bangsa penduduk asli diubah menjadi citra komersial.</p>
      <p>Dalam ujian: <b>interaksi lintas budaya</b>; ironi dan apropriasi; kesinambungan dan perubahan dalam seni penduduk asli Amerika, yang di sini memakai bentuk arus utama untuk berbicara melawannya.</p>
      <p>Gambarnya: ${red('canoe')} di tengah, dan ${blue("barang dagangan")} yang berayun pada rantai di atasnya.</p>`,
    cam: { target: [ST.trade, 1.8, 0], az: 0, el: 6, dist: 15 }, lit: 'canoe', look: {}, scene: 'trade',
    fig: "Sebuah kano dan barang dagangan",
  },
  {
    kicker: '10.3', title: "Rebellious Silence", sub: "sebuah wajah, sebuah senapan, dan sebuah puisi",
    body: `
      ${plate(235)}
      <p class="lede">Foto hitam putih Shirin Neshat dalam cadar hitam (chador). Laras senapan menjulur di tengah wajahnya, membelahnya; di sepanjang wajah, ia menulis dengan tinta larik-larik puisi Farsi dengan tangan.</p>
      <p>Foto ini berasal dari seri <b>Women of Allah</b> (1993–1997). Neshat meninggalkan Iran untuk belajar di Amerika Serikat pada ${M.NESHAT.left} dan pertama kali kembali pada ${M.NESHAT.back}, setelah Revolusi Islam 1979, mendapati negara yang telah berubah. Seri ini menggambarkan perempuan sebagai syuhada dan pejuang Revolusi: cadar, senjata, dan teks adalah tiga unsur dalam setiap gambar. Puisinya karya penulis perempuan Iran; di sini adalah “Allegiance with Wakefulness” karya Tahereh Saffarzadeh, yang ditulis untuk para perempuan Revolusi.</p>
      <p>Foto ini menolak satu pembacaan tunggal. Apakah perempuan itu tertindas atau berdaya, dibungkam atau bersenjata? Bagi penonton Barat yang tidak dapat membaca tulisannya, itu hiasan; bagi pembaca bahasa Farsi, itu suara.</p>
      <p>Dalam ujian: <b>interaksi lintas budaya</b>; karya yang dibuat di Barat tentang Iran, dan dibaca berbeda oleh khalayak yang berbeda; kaligrafi, seni utama budaya Islam, yang dipakai pada fotografi.</p>
      <p>Gambarnya: wajah dalam chador, ${blue('rifle')}, dan ${red('script')} yang tertulis melintasinya dari kanan ke kiri.</p>`,
    cam: { target: [ST.neshat, 2.0, 0], az: 0, el: 4, dist: 12 }, lit: 'script', look: {}, scene: 'neshat',
    fig: "Tulisan di atas wajah",
  },
  {
    kicker: '10.3', title: "En la Barberia no se Llora (Dilarang Menangis di Barbershop)", sub: "sebuah tempat cukur yang membuat pria menangis",
    body: `
      ${plate(236)}
      <p class="lede">Pepón Osorio, lahir di Santurce, Puerto Riko, membuat instalasi ini untuk Real Art Ways di Hartford, Connecticut, kota dengan komunitas Puerto Riko yang besar, pada ${work(236).y[0]}; lokakarya dan kolaborasi dengan warga setempat menjadi bagian darinya. Kini karya ini berada di Museo de Arte de Puerto Rico.</p>
      <p>Ruangannya penuh sesak: kursi tukang cukur yang dihias taplak renda dan mawar, potret pria Latin di dinding (yang terbesar adalah ayah sang seniman), benda-benda, dan monitor video, sebagian menayangkan pria yang menangis. Tempat cukur adalah tempat para pria berkumpul dan di mana, seperti kata judulnya, menangis tidak diizinkan. Osorio mengisinya dengan apa yang disembunyikan <b>machismo</b>: kelembutan, duka, kebutuhan untuk dipeluk.</p>
      <p>Karya ini mempertanyakan arti menjadi laki-laki dalam budaya Puerto Riko, dan di Amerika Serikat: dekorasi yang meluap memenuhi ruangan sama-sama bagian dari gaya komunitas itu seperti aturan yang dilanggarnya.</p>
      <p>Dalam ujian: <b>praktik budaya</b> dan kritiknya; instalasi yang dibuat bersama dan untuk sebuah komunitas; kelebihan dekorasi sebagai gaya tersendiri.</p>
      <p>Gambarnya: kursi, ${blue('photographs')} di dinding, dan ${red("monitor video")} yang menyala satu demi satu.</p>`,
    cam: { target: [ST.barber, 1.4, 0], az: 10, el: 14, dist: 23 }, lit: 'screens', look: {}, scene: 'barber',
    fig: "Sebuah kursi, potret-potret, monitor",
  },
  {
    kicker: '10.3', title: "Pisupo Lua Afe (Corned Beef 2000)", sub: "seekor banteng dari kaleng",
    body: `
      ${plate(237)}
      <p class="lede">Michel Tuffery, lahir di Wellington, Selandia Baru, keturunan Samoa, Tahiti, dan Kepulauan Cook, membuat seekor banteng seukuran aslinya dari kaleng kornet sapi yang dipipihkan, disambung dengan puluhan paku keling, ${M.PISUPO.mm.join(' × ')} mm (Museum of New Zealand Te Papa Tongarewa). Karya ini pertama kali dipamerkan di Wellington pada ${work(237).y[0]}.</p>
      <p><b>Pisupo</b> adalah kata Samoa untuk makanan kaleng, dari “pea soup” (sup kacang polong); artinya meluas ke semua makanan kaleng, dan kini kebanyakan daging kaleng. Daging kaleng impor menjadi makanan pokok di Pasifik dan hadiah bergengsi dalam pesta, pernikahan, dan pemakaman. Harganya mahal: ketergantungan pada impor, dan kesehatan buruk akibat pola makan berlemak.</p>
      <p>Tuffery mengubah limbah perdagangan itu kembali menjadi citra hewan asalnya, dan ternak yang dibawa ke pulau-pulau itu. Banteng itu lucu sekaligus monumental, komentar tentang bagaimana perdagangan kolonial mengubah kehidupan Pasifik, dibuat dari sisa-sisa perdagangan itu sendiri.</p>
      <p>Dalam ujian: <b>interaksi lintas budaya</b>; kesinambungan dan perubahan (pemberian hadiah berlanjut dengan hadiah baru); <b>bahan temuan dan daur ulang</b>.</p>
      <p>Gambarnya: banteng yang berputar, ${red('tins')} yang dipasang satu per satu, diambil dari ${blue('stack')} di sampingnya.</p>`,
    cam: { target: [ST.pisupo - 0.6, 1.3, 0.5], az: 20, el: 14, dist: 17 }, lit: 'tins', look: {}, scene: 'pisupo',
    fig: "Seekor banteng dari kaleng",
  },
  {
    kicker: '10.3', title: "Berbaring bersama Serigala", sub: "seorang perempuan, seekor serigala, dan dongeng yang dibalik",
    body: `
      ${plate(242)}
      <p class="lede">Gambar besar karya Kiki Smith, ${M.WOLF.cm[0]} × ${M.WOLF.cm[1]} cm, dengan tinta dan grafit pada lembaran kertas potong yang disambung: seorang perempuan telanjang berbaring di samping seekor serigala, lengannya merangkulnya, tangannya di bulunya.</p>
      <p>Sumber Smith adalah kisah-kisah tentang perempuan dan serigala. Dalam <b>Little Red Riding Hood</b>, serigala adalah bahaya yang harus ditakuti si gadis; di sini perempuan dan hewan itu berbaring bersama dengan damai. Centre Pompidou, pemilik gambar ini, juga mengaitkannya dengan <b>Santa Genoveva</b>, santa pelindung Paris, yang konon menjinakkan serigala. Perempuan itu tenang dan berkuasa; yang liar adalah sesuatu untuk dirangkul, bukan dihindari.</p>
      <p>Smith, lahir pada 1954, membuat patung, cetakan, dan gambar yang berpusat pada tubuh perempuan dan hubungannya dengan dunia hewan. Kertas gambar yang disambung, kusut, dan dikerjakan tangan menjadi bagian dari keintimannya.</p>
      <p>Dalam ujian: <b>interaksi</b> dengan kisah lama dan tradisi keagamaan; penggubahan ulang feminis atas dongeng yang akrab; bagaimana bahan dan skala membentuk makna.</p>
      <p>Gambarnya: ${red('woman')} dan ${blue('wolf')} yang berbaring bersama di atas lembaran itu.</p>`,
    cam: { target: [ST.wolf, 2.1, 0], az: 0, el: 4, dist: 14 }, lit: 'sleeper', look: {}, scene: 'wolf',
    fig: "Seorang perempuan dan seekor serigala",
  },
  {
    kicker: '10.3', title: "Ayunan (menurut Fragonard)", sub: "sebuah lukisan Rokoko, dibuat ulang dalam cetakan Afrika",
    body: `
      ${plate(244)}
      <p class="lede">Yinka Shonibare menata ulang lukisan Rokoko Jean-Honoré Fragonard <i>The Swing</i> (${M.SWING.fragonard}) sebagai instalasi seukuran aslinya: manekin tanpa kepala di atas ayunan, berbusana abad kedelapan belas, menendang lepas sandalnya yang menggantung di udara (Tate).</p>
      <p>Dalam lukisan Fragonard, seorang perempuan muda berayun di antara seorang tua yang mendorongnya dan seorang kekasih muda yang bersembunyi di semak, yang dapat mengintip ke bawah roknya saat ia menendang lepas sepatunya: kesenangan dan kegenitan aristokrasi Prancis sebelum Revolusi. Shonibare menyingkirkan para pria dan meninggalkan perempuan itu sendirian. Gaunnya dipotong dari <b>katun cetak lilin Belanda</b>, dan ia tidak berkepala.</p>
      <p>Kainnya adalah kuncinya. Perusahaan Belanda dan Inggris membuatnya pada abad kesembilan belas meniru batik Indonesia; kain ini tidak laku di Asia dan menemukan pasarnya di Afrika Barat, tempat kain ini menjadi tanda identitas Afrika. Kain yang tampak Afrika tetapi merupakan produk perdagangan kolonial menanyakan apa itu budaya “asli”. Kepala yang hilang mengingatkan pada guillotine Revolusi Prancis. Shonibare, lahir di London pada 1962 dan dibesarkan di Lagos, menyebut dirinya hibrida pascakolonial.</p>
      <p>Dalam ujian: <b>apropriasi</b> mahakarya Eropa; perdagangan dan kolonialisme; bagaimana bahan membawa sejarah.</p>
      <p>Gambarnya: ${red('dress')} wax print pada sosok tanpa kepala yang berayun, dan ${blue('slipper')} di udara.</p>`,
    cam: { target: [ST.swing, 2.4, 0], az: 15, el: 8, dist: 15 }, lit: 'figure', look: {}, scene: 'swing',
    fig: "Sosok tanpa kepala di atas ayunan",
  },
  {
    kicker: '10.3', title: "Kain Lelaki Tua", sub: "kain dari tutup botol",
    body: `
      ${plate(245)}
      <p class="lede">Sebuah gantungan besar, ${M.ANATSUI.size} (Harn Museum of Art), dibuat dari ribuan tutup dan pembungkus botol minuman keras aluminium yang dipipihkan, disambung dengan kawat tembaga.</p>
      <p>Dari kejauhan tampak seperti kain: pita emas dan hitam seperti <b>kente</b>, kain tenun jalur suku Asante dan Ewe di Ghana. Dari dekat, itu logam, disusun oleh asisten studio El Anatsui dari tutup botol yang dikumpulkan di dekat studionya di Nigeria. Karena potongan-potongannya dihubungkan kawat, karya ini lentur: dilipat, dijuntaikan, dan digantung berbeda setiap kali dipasang, dan Anatsui menyerahkan pilihan itu kepada orang yang menggantungnya.</p>
      <p>Anatsui, lahir di Ghana pada 1944, mengajar selama puluhan tahun di University of Nigeria, Nsukka. Ayahnya adalah penenun kente. Tutup botol itu membawa sejarahnya sendiri: minuman keras datang ke Afrika Barat bersama perdagangan Eropa, termasuk perdagangan budak, dan merek pada tutup itu kini menjadi lokal. Kemasan buangan menjadi kain megah; judulnya mengisyaratkan jubah seorang sesepuh.</p>
      <p>Dalam ujian: <b>kesinambungan dan perubahan</b> dalam sebuah tradisi (kain dan tenun, dalam bahan baru); <b>bahan daur ulang</b>; karya yang bentuknya tidak pernah tetap.</p>
      <p>Gambarnya: ${red('caps')} dalam pita-pita, ikatan ${blue('wire')}, dan gantungan yang mengambil satu set lipatan baru.</p>`,
    cam: { target: [ST.cloth, 2.4, 0], az: 15, el: 6, dist: 13 }, lit: 'caps', look: {}, scene: 'cloth',
    fig: "Tutup botol digantung sebagai kain",
  },
  {
    kicker: '10.3', title: "Preying Mantra (Mantra Pemangsa)", sub: "sebuah tubuh yang dikolase dari majalah",
    body: `
      ${plate(247)}
      <p class="lede">Seorang perempuan, setengah manusia, setengah hewan dan mesin, berbaring di atas selimut bermotif. Wangechi Mutu menyusunnya dari potongan majalah yang ditempel pada lembaran Mylar dan dilukis di atasnya.</p>
      <p>Mutu, lahir di Nairobi pada 1972, sedang bekerja di New York ketika membuatnya. <b>Kolase</b>-nya mengambil gambar tubuh perempuan dari majalah mode, pornografi, dan majalah lain lalu menggabungkannya kembali, dengan bagian hewan dan mesin, menjadi sosok hibrida yang indah sekaligus mengganggu. Selimutnya mengingatkan pada kain rafia bermotif suku Kuba di Afrika Tengah. Kaki yang menekuk mengisyaratkan belalang sembah, dan permainan kata pada judulnya mengisyaratkan makhluk yang memangsa ketakutan dan keinginan penonton.</p>
      <p>Karya ini berbicara tentang cara tubuh perempuan Afrika dipandang: oleh antropologi kolonial, oleh dunia mode, dan oleh fantasi Barat, dan tentang identitas campuran budaya global.</p>
      <p>Dalam ujian: <b>interaksi lintas budaya</b>; kolase dan <b>mash-up</b> sebagai metode; tubuh sebagai tempat makna politik.</p>
      <p>Gambarnya: ${red('pieces')} yang beterbangan masuk membentuk sosok itu, dan ${blue('blanket')} tempat ia berbaring.</p>`,
    cam: { target: [ST.mantra, 2.2, 0], az: 0, el: 4, dist: 13 }, lit: 'collage', look: {}, scene: 'mantra',
    fig: "Potongan-potongan tubuh hibrida",
  },
  {
    kicker: '10.4', title: "The Gates (Gerbang-Gerbang)", sub: "kain kunyit di atas jalan setapak Central Park",
    body: `
      ${plate(224)}
      <p class="lede">Selama ${G.days} hari pada Februari 2005, ${n0(G.n)} gerbang berdiri di sepanjang ${G.miles} mil jalan setapak Central Park di New York, masing-masing setinggi ${G.ft} ft, digantungi panel nilon berwarna kunyit yang bergerak ditiup angin.</p>
      <p>Christo dan Jeanne-Claude mengusulkannya pada ${G.proposed}; Dinas Taman menolaknya pada ${G.rejected}; kota menyetujuinya pada ${G.approved}. Bingkainya dari vinil pada dasar baja yang diletakkan di atas jalan setapak, sehingga tidak ada lubang yang digali. Kedua seniman membiayai semuanya, sekitar $${G.cost} juta menurut pengakuan mereka, dengan menjual sketsa persiapan dan kolase Christo, dan semuanya didaur ulang sesudahnya.</p>
      <p>Mereka menegaskan karya ini tidak memiliki pesan atau simbolisme selain sebagai seni. Kritikus dan pengunjung tetap menafsirkannya, sebagian melihat pada deretan gerbang itu torii kuil Shinto Jepang; dan singkatnya waktu, dua minggu yang dingin, adalah bagian dari maknanya. CED memasangkannya dengan <i>The Crossing</i> untuk membandingkan maksud yang dinyatakan seniman dengan tafsiran kritikus.</p>
      <p>Dalam ujian: <b>teori dan interpretasi</b>; seni sementara yang spesifik lokasi; siapa yang menentukan makna sebuah karya.</p>
      <p>Gambarnya: ${red("kain kunyit")} yang bergerak pada gerbang-gerbang di sepanjang jalan setapak yang berkelok, seorang ${blue('walker')} yang lewat di bawahnya.</p>`,
    cam: { target: [ST.gates, 0.5, 0], az: 0, el: 30, dist: 32 }, lit: 'fabric', look: {}, scene: 'gates',
    fig: "Gerbang kunyit di sepanjang jalan setapak",
  },
  {
    kicker: '10.4', title: "The Crossing (Penyeberangan)", sub: "air dan api, di dua sisi satu layar",
    body: `
      ${plate(239)}
      <p class="lede">Di ruangan gelap, setinggi ${M.CROSSING.ft} ft, Bill Viola memproyeksikan dua video pada dua sisi satu layar besar. Pada masing-masing, seorang pria berjalan perlahan ke arahmu dari kegelapan hingga memenuhi layar; lalu, di satu sisi, air jatuh menimpanya dari atas, dari rintik menjadi curahan deras; di sisi lain, api mulai dari kakinya dan menjadi kobaran. Ketika mereda, ia telah hilang.</p>
      <p>Video-video itu, masing-masing berdurasi ${M.CROSSING.time}, berupa <b>gerak lambat</b>, dan suara air dan nyala api terdengar keras. Karya ini berada di Solomon R. Guggenheim Museum. Penonton berjalan mengitari layar untuk melihat keduanya, dan tidak dapat melihat keduanya sekaligus.</p>
      <p>Viola (1951–2024) menimba dari tradisi mistik beberapa agama: air dan api sebagai unsur penyucian dan transformasi, kematian dan kelahiran kembali, diri yang larut. Kritikus membacanya sebagai pembaptisan dan kemartiran, sebagai renungan tentang kefanaan, atau sebagai tontonan semata. Membandingkan pernyataan Viola sendiri dengan pembacaan kritikus adalah latihan CED untuk pasangan karya ini.</p>
      <p>Dalam ujian: <b>teori dan interpretasi</b>; video dan suara sebagai seni rupa; bagaimana gerak penonton melalui ruang menjadi bagian dari karya.</p>
      <p>Gambarnya: layar berputar menampilkan tiap sisi: ${blue('water')} di satu sisi, ${red('fire')} di sisi lain.</p>`,
    cam: { target: [ST.crossing, 2.4, 0], az: 25, el: 8, dist: 18 }, lit: 'water', look: {}, scene: 'crossing',
    fig: "Air, lalu api",
  },
];

const workPlate = n => { const w = work(n); return { text: `${w.title}. ${w.artist}. ${w.date}. ${w.medium}.`, facts: () => [['born', `${M.BORN[n][1] >= 0 ? M.BORN[n][1] + "° U" : -M.BORN[n][1] + "° S"}, ${M.BORN[n][0] >= 0 ? M.BORN[n][0] + "° T" : -M.BORN[n][0] + "° B"}`], ['date', w.date]] }; };
const W = (n, text, facts = []) => ({ text, facts: () => [['date', work(n).date], ...facts] });

export const PLATES = {
  ...Object.fromEntries(Object.keys(M.BORN).map(n => [`w${n}`, workPlate(+n)])),
  horn: W(226, "Horn Players: tiga panel kanvas pada penyangga kayu, dilukis dengan akrilik dan oilstick di atas latar yang sebagian besar hitam.", [['size', `${M.HORN.in[0]} × ${M.HORN.in[1]} in`]]),
  players: W(226, "Charlie Parker dengan saksofonnya (kiri) dan Dizzy Gillespie dengan trompetnya (kanan): para perintis bebop, digambar cepat dan datar."),
  words: W(226, "Kata-kata dengan oilstick: ORNITHOLOGY, BIRD, DIZZY, PREE, EAR, TEETH; berulang, dan sebagian dicoret.", [['medium', 'oilstick']]),
  support: W(228, "Penyangga rendah dari kayu gelondongan: menggantikan kaki yang tidak dimiliki tubuh, dan mengingatkan pada usungan jenazah."),
  torso: W(228, "Cangkang torso dari goni dan resin, ditekan di atas cetakan: tanpa kepala, tanpa anggota badan, dan berongga.", [['size', `${M.ANDRO.in.join(' × ')} in`]]),
  quilt: W(232, "Kanvas yang dilukis dan dibingkai kain dan teks: selimut pertama dari The French Collection.", [['size', `${M.LOUVRE.in[0]} × ${M.LOUVRE.in[1]} in`]]),
  border: W(232, "Bingkai tepi: persegi kain celup ikat dan cetak yang disambung mengelilingi kanvas, kerajinan penjahit selimut mengelilingi pelukis."),
  text: W(232, "Ceritanya, ditulis tangan dengan suara Willia Marie Simone, seniman perempuan kulit hitam fiktif di Paris tahun 1920-an."),
  mona: W(232, "Mona Lisa di dinding galeri: lukisan paling terkenal di Louvre, diabaikan para penari."),
  dancers: W(232, `Marcia dan ${M.LOUVRE.daughters} putri kecilnya, menari di galeri.`),
  tvs: W(238, `Pesawat televisi, sekitar ${P.tvs}, ditumpuk membentuk garis luar negara-negara bagian; layar setiap negara bagian memutar video tentangnya.`, [['size', `${P.ft.join(' × ')} ft`]]),
  neon: W(238, `Pipa neon membentuk garis luar setiap negara bagian, sekitar ${P.neonFt} ft panjangnya.`, [['neon', `sekitar ${P.neonFt} ft`]]),
  stadia: W(246, "Tinta dan akrilik di atas kanvas: gambar arsitektur, dilapisi cat.", [['size', `${M.STADIA.in[0]} × ${M.STADIA.in[1]} in`]]),
  stadium: W(246, "Stadion, digambar dengan garis halus: tingkat dan atap sebuah arena dilihat dari atas."),
  shapes: W(246, "Bentuk-bentuk berwarna: serpihan bendera, lambang, dan panji yang tersedot ke dalam pusaran.", [['series', "Stadia I, II, III (2004)"]]),
  cut: W(225, "Dinding-dindingnya dipotong ke dalam tanah: di belakangnya halaman rumput sejajar dengan puncaknya; di depannya sebuah jalan setapak membentang di kakinya.", [['panels', `${V.panels} sebuah dinding`]]),
  walls: W(225, `Dua dinding granit hitam yang dipoles, masing-masing ${V.len} ft, bertemu pada ${V.angle}°; setinggi ${V.hVertex} ft di titik sudut, 8 in di ujung-ujungnya.`, [['angle', `${V.angle}°`], ["tinggi di titik sudut", `${V.hVertex} ft`]]),
  names: { text: `Nama orang yang gugur dan hilang, sekitar ${n0(V.names)} (${V.namesYear}), berurutan menurut waktu korban dari ${V.from} hingga ${V.to}.`, facts: s => [["tahun yang dicapai", `${M.namesYear(M.U(s, 'wall'))}`], ['names', `about ${n0(V.names)}`]] },
  monuments: W(225, "Kedua sayapnya menunjuk ke Washington Monument dan Lincoln Memorial, mengikat dinding itu pada Mall."),
  paper: W(227, "Tinta di atas kertas, medium lukisan cendekiawan Asia Timur."),
  ink: W(227, "Goresan vertikal lebar, basah di atas basah, masing-masing merembes ke yang berikutnya.", [['technique', "basah di atas basah"]]),
  wallsheets: W(229, "Lembaran cetak panjang ditempel pada dinding, dari lantai sampai langit-langit."),
  scrolls: W(229, "Gulungan cetak digantung melengkung dari langit-langit."),
  books: W(229, `Buku jilid tangan yang terbuka di lantai: ${B.volumes} jilid, ${B.pages} halaman.`, [['copies', `${B.copies}`]]),
  type: W(229, `Huruf lepas dari kayu pir, diukir oleh Xu Bing sendiri: sekitar ${n0(B.chars)} karakter ciptaan.`, [['characters', `about ${n0(B.chars)}`]]),
  photo: W(231, "Cetakan warna kromogenik: sang seniman berkostum, difoto oleh dirinya sendiri.", [['size', `${M.SHERMAN.cm[0]} × ${M.SHERMAN.cm[1]} cm`]]),
  drapery: W(231, "Tirai tebal di belakang sosok itu, seperti dalam lukisan sejarah Barok."),
  judith: W(231, "Judith, pahlawan wanita dalam Alkitab, diperankan Sherman dengan wig dan jubah merah."),
  head: W(231, "Kepala Holofernes: topeng prostetik."),
  canvas: W(234, `${M.EARTH.panels} kanvas, dilukis di atas tanah dan dipamerkan bersama.`),
  under: W(234, "Lapisan titik yang lebih awal, sebagian tertutup oleh yang diletakkan di atasnya."),
  dots: W(234, "Sapuan dan titik cat polimer sintetis yang disusun lapis demi lapis.", [['sold', `A$${M.EARTH.price} (${M.EARTH.sold})`]]),
  over: W(234, "Titik pucat diletakkan di atas yang lain, seperti cahaya di atas daratan."),
  river: W(240, "Sungai Nervión: museum terletak di sepanjang tepinya."),
  bridge: W(240, "Jembatan La Salve: bangunan melintas di bawahnya dan menjulang melewatinya."),
  stone: W(240, "Blok berlapis batu kapur: bagian-bagian bangunan yang berbentuk garis lurus."),
  titanium: { text: `Bentuk-bentuk melengkung berlapis sekitar ${n0(M.BILBAO.sheets)} lembar titanium tipis, dirancang dengan perangkat lunak kedirgantaraan CATIA.`, facts: () => [['opened', M.BILBAO.opened], ['cladding', 'titanium']] },
  glass: W(241, "Foto berwarna yang dipasang pada kaca, diolah ulang secara digital."),
  sea: W(241, "Laut: dipotret di Laut Mati."),
  goddess: W(241, "Sang seniman sebagai dewi yang melayang di atas teratai."),
  musicians: W(241, `${M.PURE.musicians} figur bundar kecil, memainkan musik di sekelilingnya.`),
  light: W(243, "Cahaya berwarna yang disorotkan ke dinding oleh proyektor di atas kepala."),
  silhouettes: W(243, `Siluet kertas hitam yang digunting, sebanyak ${M.DARKY.figures}, tentang adegan pemberontakan budak.`, [['size', `sekitar ${M.DARKY.ft[0]} × ${M.DARKY.ft[1]} ft`]]),
  viewer: W(243, "Seorang pengunjung berjalan melewati cahaya yang diproyeksikan."),
  shadow: W(243, "Bayangan pengunjung, jatuh ke dinding di antara figur-figur gunting."),
  crack: { text: `Retakan sepanjang ${M.SHIB.m} m, dipahat ke lantai Turbine Hall; ditutup ketika pameran berakhir, meninggalkan bekas luka.`, facts: s => [['length', `${M.SHIB.m} m`], ['state', M.fillU(M.U(s, 'shib')) > 0.5 ? 'filled' : 'open']] },
  hall: W(248, "Turbine Hall di Tate Modern: ruang turbin sebuah pembangkit listrik, kini aula masuk museum.", [['size', `sekitar ${M.SHIB.hall.join(' × ')} m`]]),
  visitor: W(248, "Seorang pengunjung, sebagai skala: Turbine Hall membuat semua orang di dalamnya tampak kecil."),
  barracks: W(249, "Sebuah bangunan bekas barak tentara, dipertahankan di lokasi."),
  streams: W(249, "Galeri-galeri: volume beton panjang yang melengkung, bertumpang tindih, dan bersilangan.", [['area', `sekitar ${n0(M.MAXXI.m2)} m²`], ["Stirling Prize", `${M.MAXXI.prize}`]]),
  roof: W(249, "Sirip-sirip beton membentang melintasi galeri dengan kaca di antaranya, sehingga cahaya siang mengikuti setiap ruangan yang melengkung."),
  route: W(249, "Rute seorang pengunjung menyusuri satu galeri dan lanjut ke galeri berikutnya."),
  field: { text: `${S.n / 1e6} juta biji porselen, sekitar ${S.tonnes} ton, sedalam sekitar ${S.cm} cm di atas ${n0(S.m2)} m².`, facts: () => [['seeds', `${S.n / 1e6} million`], ["setiap yang digambar mewakili", n0(S.n / M.SEEDDRAW)]] },
  seed: W(250, "Satu biji, dipahat, dibakar, dilukis garis-garis dengan tangan, lalu dibakar lagi.", [['makers', `lebih dari ${n0(S.artisans)}`]]),
  woman: W(230, "Seorang pin-up pirang bertelanjang dada, memegang kartun itu."),
  cartoon: W(230, "Pink Panther, tokoh kartun televisi, lunglai dalam dekapannya.", [['edition', `${M.PANTHER.edition}`], ['size', `${M.PANTHER.in.join(' × ')} in`]]),
  trade: W(233, "Cat minyak dan kolase di atas kanvas: guntingan koran, tetesan cat."),
  canoe: W(233, "Sebuah kano kosong di pusat kanvas."),
  goods: W(233, "Benda-benda pada sebuah rantai: suvenir olahraga dengan maskot Pribumi, tomahawk mainan, hiasan kepala, benda bermanik."),
  portrait: W(235, "Foto hitam putih sang seniman dalam chador hitam."),
  script: W(235, "Puisi berbahasa Farsi, ditulis tangan dengan tinta pada cetakan."),
  rifle: W(235, "Sebuah senapan, larasnya membelah wajah."),
  photos: W(236, "Potret laki-laki Latin, yang terbesar adalah potret ayah sang seniman."),
  chair: W(236, "Kursi tukang cukur, dihias dengan taplak renda dan mawar."),
  screens: W(236, "Monitor video, sebagian menampilkan laki-laki yang menangis."),
  bull: W(237, "Seekor banteng seukuran aslinya, tubuhnya dibangun di atas kerangka."),
  tins: W(237, "Kaleng corned beef yang dipipihkan, dikeling menjadi satu."),
  cans: W(237, "Kaleng yang belum dibuka: pisupo, makanan kaleng, hadiah upacara di Samoa."),
  sheet: W(242, "Tinta dan grafit pada lembaran kertas gunting yang disambung.", [['size', `${M.WOLF.cm[0]} × ${M.WOLF.cm[1]} cm`]]),
  sleeper: W(242, "Seorang perempuan telanjang berbaring bersama serigala, lengannya melingkarinya."),
  wolf: W(242, "Serigala: dalam dongeng ia adalah bahaya, di sini ia adalah kawan."),
  branch: W(244, "Dahan tempat ayunan digantung."),
  figure: W(244, "Manekin tanpa kepala dengan gaun dari katun cetak lilin Belanda.", [['after', `Fragonard, The Swing (${M.SWING.fragonard})`]]),
  shoe: W(244, "Sandal, terlepas dan menggantung di udara."),
  caps: W(245, "Tutup dan pembungkus aluminium pipih dari botol minuman keras, dalam pita-pita seperti kente.", [['size', M.ANATSUI.size]]),
  wire: W(245, "Kawat tembaga yang menyambung potongan-potongan, sehingga keseluruhannya menggantung seperti kain."),
  mylar: W(247, "Selembar Mylar, penyangga kolase."),
  collage: W(247, "Potongan dari majalah (tubuh, mode, hewan, mesin), ditempel dan dilukis di atasnya."),
  blanket: W(247, "Selimut bermotif tempat ia berbaring, seperti kain Kuba."),
  gates: { text: `${n0(G.n)} gerbang vinil pada dudukan baja, tinggi ${G.ft} ft, di sepanjang jalan setapak ${G.miles} mil.`, facts: () => [['gates', n0(G.n)], ['paths', `${G.miles} miles`]] },
  fabric: { text: "Panel nilon berwarna kunyit yang menggantung dari puncak setiap gerbang, bergerak ditiup angin.", facts: () => [['shown', `${G.days} hari, Februari 2005`]] },
  trees: W(224, "Central Park pada bulan Februari: pepohonan gundul, tempat kain safron bersinar terang."),
  walker: W(224, "Seorang pengunjung berjalan di bawah gerbang-gerbang."),
  screen: W(239, "Satu layar besar di ruangan gelap, sebuah video diproyeksikan pada tiap sisinya."),
  water: W(239, "Air jatuh menimpa sang laki-laki, dari rintik menjadi derasnya arus."),
  fire: W(239, "Api di kaki sang laki-laki, membesar menjadi kobaran."),
};
