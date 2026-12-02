// The chapter, page by page: text on the left (each required work as a plate, our drawing of it, with the CED caption),
// and for the figure on the right the camera, the one lit thing and what is shown. Numbers come from model.js; works,
// dates and media from works.js (the CED's own captions).
import * as M from './model.js';
import { ST } from './world.js';
import { work } from '../works.js';
import { plate } from '../plates.js';

const red = t => `<span style="color:var(--red)">${t}</span>`;
const blue = t => `<span style="color:var(--blue)">${t}</span>`;
// a flat work's camera: square on to its board, far enough back to frame it
const cp = (sc, w, h, o = {}) => ({ target: [ST[sc], 0.3 + h / 2, 0], az: 0, el: 6, dist: Math.max(w / 0.25, h / 0.33) + 1.5, ...o });
const topics = M.TOPICS.map(t => `<tr><td>${t.t}</td><td>${t.name}</td><td>${t.works.join(', ')}</td></tr>`).join('');

export const PAGES = [
  {
    kicker: "Unit 3", title: "Eropah Awal dan Amerika Kolonial", sub: "200–1750 CE",
    body: `
      <p class="lede">Lima belas abad seni dari Eropah dan Amerika Sepanyol: katakombe yang digali di luar Rom, kubah Constantinople dan Edirne, katedral Gothic, pelukis Renaissance dan Baroque, dan seni kacukan viceroyalti Sepanyol di Amerika.</p>
      <p>Seni zaman pertengahan (di Eropah, kira-kira 300–1400) berkhidmat untuk ibadat, sama ada Yahudi, Kristian atau Islam, istana dan ilmu; ia mengelak naturalisme, mencampurkan imej dengan teks dan merangkumi pelbagai gaya. Seni abad kelima belas beralih kepada model klasik, naturalisme dan latihan formal. Pada abad keenam belas, Reformasi Protestan dan Counter-Reformation Katolik membahagikan Eropah: utara, tempat imej agama merosot dan landskap, alam benda, genre dan potret berkembang, dan selatan, tempat Gereja dan istana menggunakan drama, warna dan tontonan. Penjelajahan dan penjajahan menghubungkan Eropah dengan Amerika, dan seni di sana menggabungkan sumber Eropah, Orang Asli, Afrika dan Asia.</p>
      <table class="data">
        <tr><th>topik</th><th></th><th>karya</th></tr>
        ${topics}
      </table>
      <p>Ini ialah unit terbesar, kira-kira ${M.UNIT.share} daripada bahagian aneka pilihan. Rajah menjalankan jam dari 200 hingga 1750: setiap karya naik, ${red('red')}, di tempat ia dibuat atau berdiri apabila jam sampai ke tarikhnya.</p>`,
    cam: { target: [ST.map - 1, 0, 2], az: 0, el: 62, dist: 96 }, lit: 'w75', look: {}, scene: 'map',
    fig: "Lima puluh satu karya, 200–1750",
  },

  // ---------------- 3.1 Cultural contexts ----------------
  {
    kicker: '3.1', title: "Katakombe Priscilla", sub: "pengebumian dan lukisan Kristian awal di bawah Rom", work: 48,
    body: `
      ${plate(48)}
      <p class="lede">Undang-undang Rom meletakkan orang mati di luar tembok bandar. Di sepanjang Via Salaria, orang Kristian, seperti orang lain di Rom, menggali galeri ke dalam batuan gunung berapi yang lembut, <b>tufa</b>, dan mengebumikan orang mati mereka dalam relung seperti rak, <b>loculi</b>, yang dimeteraikan dengan jubin atau marmar.</p>
      <p>Keluarga yang lebih berada mempunyai bilik kecil, <b>cubicula</b>, yang dilukis dalam <b>fresco</b>. CED memilih tiga imej: <b>Greek Chapel</b>, dinamakan berdasarkan dua inskripsi Yunani; seorang <b>orant</b>, wanita dengan lengan diangkat dalam doa; dan <b>Good Shepherd</b>, seorang pemuda yang memikul seekor biri-biri di bahunya. Pelukis meminjam kosa kata pagan Rom (gembala ialah tokoh pastoral yang biasa) dan memberinya makna Kristian: Kristus menjaga kawanannya, jiwa dalam doa, harapan keselamatan.</p>
      <p>Katakombe ialah tempat pengebumian dan jamuan peringatan, bukan gereja rahsia: Kristian awal ialah kepercayaan minoriti, dan seni pertamanya kecil, simbolik dan berkaitan pengebumian.</p>
      <p>Rajah: galeri berlapik loculi, dan pelita dibawa melaluinya ke ${red('cubiculum')} yang dilukis dalam fresco.</p>`,
    cam: { target: [ST.catacomb, 0.4, -0.6], az: -18, el: 50, dist: 30 }, lit: 'catacomb.cubiculum', look: {}, scene: 'catacomb',
    fig: "Galeri, loculi, sebuah cubiculum",
  },
  {
    kicker: '3.1', title: "Katedral Chartres", sub: "Gothic: batu dibuka menjadi cahaya", work: 60,
    body: `
      ${plate(60)}
      <p class="lede">Kebakaran pada ${M.CHARTRES.fire} memusnahkan kebanyakan katedral lebih awal di Chartres; bahagian depan baratnya dengan <b>Royal Portal</b> (c. 1145–1155) dan kripta terselamat, begitu juga peninggalan agung katedral itu, tunik yang dikatakan milik Perawan Maria. Gereja baharu didirikan dengan pantas, c. ${M.CHARTRES.fire}–${M.CHARTRES.done}.</p>
      <p>Pembina Gothic menggabungkan <b>gerbang runcing</b>, <b>bumbung bergerigi</b> dan <b>penyangga terbang</b>. Bumbung itu, kira-kira ${M.CHARTRES.vault} m di atas lantai, menolak ke luar; separuh gerbang di luar bangunan membawa tujahan itu ke tiang-tiang berat, supaya dinding di antaranya tidak perlu tebal. Nave naik dalam tiga tingkat, <b>arked</b>, <b>triforium</b> dan <b>klerestori</b>, dan bukaannya diisi dengan <b>kaca berwarna</b>, seperti <i>Notre-Dame de la Belle Verrière</i>. Pada Royal Portal, raja dan permaisuri Perjanjian Lama berdiri sebagai <b>patung jamb</b>, patung tiang, di bawah Kristus di tympanum.</p>
      <p>Cahaya difahami sebagai ilahi; tingkap mengajar kisah Bible, dan persatuan tukang yang membayar tingkap muncul di dalamnya. Chartres menjadi model bagi katedral yang menyusul.</p>
      <p>Rajah: keratan rentas nave. ${blue('thrust')} bumbung menolak ke luar; ${red("penyangga terbang")} menolak kembali.</p>`,
    cam: { target: [ST.chartres, 3, 0], az: 24, el: 16, dist: 42 }, lit: 'chartres.buttress', look: {}, scene: 'chartres',
    fig: "Penyangga terbang menahan bumbung",
  },
  {
    kicker: '3.1', title: "Arena (Scrovegni) Chapel", sub: "Fresco Giotto, dan Ratapan", work: 63,
    body: `
      ${plate(63)}
      <p class="lede">Enrico Scrovegni, seorang jurubank kaya di Padua, membina kapel ini di sebelah istananya di tapak arena Rom; ia ditahbiskan pada ${M.ARENA.consecrated}. Bapanya seorang pemberi pinjam wang yang terkenal buruk, dan Dante meletakkannya di Neraka bersama pemakan riba: kapel itu satu perbuatan ketakwaan dan, menurut ramai, penebusan dosa.</p>
      <p>Di dalam, sebuah kotak bata sederhana di bawah <b>bumbung berbentuk tong</b> yang dicat biru dengan bintang emas. Giotto menutup dinding dengan <b>buon fresco</b> (pigmen dalam plaster basah, satu tampalan sehari) dalam ${M.ARENA.tiers} tingkat naratif: kehidupan Joachim dan Anna, Perawan Maria, dan Kristus hingga Sengsara-Nya, dengan Kebaikan dan Kejahatan dalam grisaille di bawah dan <b>Penghakiman Terakhir</b> pada dinding pintu masuk, tempat Enrico mempersembahkan model kapel.</p>
      <p>Dalam <b>Ratapan</b>, peratap berkerumun di sekeliling Kristus yang mati; dua orang duduk membelakangi kita, pejal dan berat. Rabung berbatu menurun secara pepenjuru ke kepala Kristus, malaikat meratap di langit, dan Santo Yohanes melemparkan lengannya ke belakang. Giotto memberi figura jisim, ruang dan emosi manusia: satu pusingan ke arah naturalisme Renaissance.</p>
      <p>Rajah: kapel dipotong terbuka, ${blue('vault')}-nya, tingkat dibaca mengikut susunan, dan ${red("Ratapan")} dengan rabungnya yang condong.</p>`,
    cam: { target: [ST.arena + 2.4, 1.8, 0], az: 8, el: 16, dist: 31 }, lit: 'arena.lamentation', look: {}, scene: 'arena',
    fig: "Tiga tingkat, dan Ratapan",
  },
  {
    kicker: '3.1', title: "Golden Haggadah", sub: "buku Paskah dari Catalonia", work: 64,
    body: `
      ${plate(64)}
      <p class="lede"><b>Haggadah</b> ialah teks yang dibaca pada <b>seder</b> Paskah, jamuan yang menceritakan semula Eksodus dari Mesir. Yang ini, dibuat di Catalonia, mungkin Barcelona, kira-kira 1320, dibuka dengan ${M.HAGGADAH.pages} miniatur satu muka surat penuh, setiap satu dibahagi kepada ${M.HAGGADAH.cells} adegan pada emas yang digilap dan ditempa.</p>
      <p>Halaman CED menunjukkan <b>Tulah Mesir</b>, <b>Adegan Pembebasan</b> (antaranya Miriam dan wanita menari dengan rebana) dan <b>Persediaan untuk Paskah</b>, isi rumah membersih dan membakar untuk jamuan. Adegan dibaca dari <b>kanan ke kiri</b>, seperti bahasa Ibrani. Figuranya anggun dan langsing, dengan pose melenggok lukisan Gothic Perancis dan Catalan.</p>
      <p>Buku itu milik keluarga Yahudi di Sepanyol Kristian, dibuat untuk kegunaan di rumah: tanda komuniti yang kaya dan berbudaya yang berkongsi bahasa visual jiran Kristiannya. Dalam dua abad orang Yahudi Sepanyol diusir (1492).</p>
      <p>Rajah: satu halaman empat adegan, ${red('frame')} melangkah melaluinya mengikut susunan bacaan.</p>`,
    cam: cp('haggadah', 3.4, 4.2), lit: 'haggadah.order', look: {}, scene: 'haggadah',
    fig: "Empat adegan, dibaca dari kanan ke kiri",
  },
  {
    kicker: '3.1', title: "Alhambra", sub: "kota istana dinasti Nasrid", work: 65,
    body: `
      ${plate(65)}
      <p class="lede">Di atas bukit di Granada, dinasti Muslim terakhir di Sepanyol, <b>Nasrid</b>, membina kota istana; namanya berasal daripada perkataan Arab untuk “yang merah.” Ferdinand dan Isabella menawan Granada pada ${M.LIONS.fell}.</p>
      <p>CED menunjukkan <b>Court of the Lions</b> dan <b>Hall of the Sisters</b>, dibina di bawah Muhammad V. Mengelilingi halaman, ${M.LIONS.columns} tiang marmar langsing menyokong arked stuko ukiran; di tengahnya sebuah kolam terletak di atas ${M.LIONS.lions} singa, dan ${M.LIONS.channels} saluran mengalirkan air ke arah dewan, pelan taman yang mengingatkan empat sungai Syurga. Di Hall of the Sisters, kubah <b>muqarnas</b> (beribu sel kecil seperti sarang lebah) seolah-olah larut menjadi cahaya, dan puisi diukir pada dinding.</p>
      <p>Bahannya sederhana, adobe berkapur putih, kayu, jubin dan stuko, dibuat kelihatan berharga dengan cat dan penyepuhan: kesannya, bukan bahannya, yang penting. Air, cahaya, geometri dan kaligrafi bekerja bersama; singa figural jarang ada dalam seni yang sebahagian besarnya <b>aniconic</b>.</p>
      <p>Rajah: tiang halaman, ${red('fountain')} singa, dan air mengalir keluar sepanjang ${blue("empat saluran")}.</p>`,
    cam: { target: [ST.alhambra, 0.6, 0], az: 18, el: 46, dist: 26 }, lit: 'alhambra.fountain', look: {}, scene: 'alhambra',
    fig: "Tiang, singa, empat saluran",
  },
  {
    kicker: '3.1', title: "Triptik Kabar Gembira (Mezbah Merode)", sub: "Annunciation di rumah Flemish", work: 66,
    body: `
      ${plate(66)}
      <p class="lede"><b>Triptik</b> kecil (tiga panel bersambung engsel) untuk doa peribadi, dilukis dalam <b>minyak</b> oleh bengkel Robert Campin di Flanders.</p>
      <p>Panel tengah meletakkan <b>Annunciation</b> dalam bilik kelas pertengahan. Gabriel tiba ketika Maria membaca; di atas meja, bunga lili dalam jag (kesuciannya) dan lilin yang baru dipadamkan. Menuruni sinar cahaya dari tingkap meluncur anak Kristus kecil yang membawa salib. Pada sayap kiri penderma melutut di pintu; pada kanan, Yusuf membuat perangkap tikus, mungkin mengingatkan penerangan Santo Augustine tentang salib sebagai perangkap tikus untuk syaitan. Erwin Panofsky menamakan kebiasaan menyembunyikan makna dalam objek biasa ini <b>simbolisme tersembunyi</b>.</p>
      <p>Minyak, yang dilumur dalam glaze nipis lut sinar, membolehkan tekstur halus dan cahaya lembut yang dihargai pelukis Flemish. Ditempah oleh keluarga saudagar, ia menunjukkan kebaktian peribadi yang semakin meningkat dalam golongan burgher.</p>
      <p>Rajah: tiga panel, sayap ditutup dan dibuka; ${red('red')} sinar dan kanak-kanak yang meluncur menuruninya, ${blue('blue')} para penderma.</p>`,
    cam: cp('merode', 5.6, 2.6, { target: [ST.merode, 1.8, 0], el: 14, dist: 20 }), lit: 'merode.rays', look: {}, scene: 'merode',
    fig: "Tiga panel, satu sinar cahaya",
  },
  {
    kicker: '3.1', title: "Madonna dan Kanak-kanak dengan Dua Malaikat", sub: "Madonna yang manusiawi oleh seorang sami Carmelite", work: 71,
    body: `
      ${plate(71)}
      <p class="lede">Filippo Lippi ialah sami Carmelite yang meninggalkan kehidupan biaranya untuk tinggal bersama Lucrezia Buti, seorang biarawati; dia mungkin model bagi Maria ini. Dilukis dalam tempera pada kayu, kira-kira 1465.</p>
      <p>Maria duduk menghadap kanak-kanak, tangan dicantumkan, di hadapan tingkap yang terbuka ke arah landskap: bingkai dalam bingkai, lukisan sebagai tingkap, seperti yang ditulis Alberti. Dua malaikat menyokong kanak-kanak itu, dan seorang tersengih kepada kita. Figuranya duniawi: hiasan kepala bergaya, mutiara, kanak-kanak yang nakal, ruang yang meyakinkan.</p>
      <p>Karya ini tergolong dalam kebaktian peribadi di Florence Medici, tempat yang suci dijadikan biasa dan indah. Lippi mengajar Botticelli.</p>
      <p>Rajah: bingkai ${blue('window')} dan landskapnya, dan ${red("pandangan malaikat")} menjangkau keluar lukisan ke arah pemerhati.</p>`,
    cam: cp('lippi', 2.8, 3.8, { az: 18 }), lit: 'lippi.gaze', look: {}, scene: 'lippi',
    fig: "Sebuah tingkap, dan pandangan ke luar",
  },
  {
    kicker: '3.1', title: "Kelahiran Venus", sub: "dewi klasik untuk Florence Medici", work: 72,
    body: `
      ${plate(72)}
      <p class="lede">Venus tiba di atas cangkerang kerang, ditiup ke pantai oleh Zephyr dan angin perempuan; seorang Hora, dewi musim, menunggu dengan jubah. Lukisan besar atas kanvas tentang bogel pagan, oleh Sandro Botticelli, c. 1484–1486.</p>
      <p>Posenya ialah <b>Venus Pudica</b> (Venus yang sopan) patung purba, berat pada satu kaki, tetapi badannya memanjang dan tanpa berat, garis luarnya dilukis dalam garisan mengalir; terdapat sedikit pemodelan atau kedalaman. Lukisan itu dibuat untuk lingkungan Medici.</p>
      <p>Maknanya diperdebatkan. Bacaan lazim berdasarkan <b>Neoplatonisme</b> Marsilio Ficino dan lingkarannya: Venus sebagai cinta dan keindahan ilahi, yang mengangkat jiwa kepada Tuhan, jadi mitos klasik boleh membawa idea Kristian. Yang lain membacanya dengan lebih ringkas, sebagai perayaan cinta dan perkahwinan.</p>
      <p>Rajah: ${red('axis')} badannya, pinggul dan bahu condong berlawanan, dan nafas ${blue('winds')}.</p>`,
    cam: cp('venus', 5.4, 3.4), lit: 'venus.venus', look: {}, scene: 'venus',
    fig: "Venus Pudica, ditiup ke pantai",
  },
  {
    kicker: '3.1', title: "Fresko siling dan dinding altar Kapel Sistine", sub: "Michelangelo, dari Penciptaan hingga Penghakiman Terakhir", work: 75,
    body: `
      ${plate(75)}
      <p class="lede">Kapel paus di Vatican. Paus Julius II meminta Michelangelo, yang menganggap dirinya pengukir, melukis siling dalam <b>fresco</b> (${M.SISTINE.ceiling[0]}–${M.SISTINE.ceiling[1]}); satu generasi kemudian dia melukis <b>Penghakiman Terakhir</b> pada dinding mezbah (${M.SISTINE.judgment[0]}–${M.SISTINE.judgment[1]}) untuk Paulus III.</p>
      <p>Di sepanjang tengah siling terdapat ${M.SISTINE.scenes} adegan dari <b>Genesis</b>: Penciptaan, Adam dan Hawa, dan Nuh. Mengelilinginya duduk ${M.SISTINE.prophets} nabi dan ${M.SISTINE.sibyls} sibyl, pelihat Bible Ibrani dan dunia klasik yang dipercayai meramalkan Kristus, antaranya <b>Delphic Sibyl</b>, dengan pemuda bogel (ignudi) di sudut adegan. Dia melukis dari pintu masuk ke arah mezbah; <b>Banjir Besar</b> yang awal sesak dengan figura kecil, adegan kemudian mempunyai figura yang lebih sedikit dan lebih besar.</p>
      <p>Dalam Penghakiman Terakhir, Kristus yang berotot dan tidak berjanggut mengangkat yang diselamatkan dan menghumban yang terkutuk; Santo Bartholomew memegang kulitnya yang dilapah, yang wajahnya sering dibaca sebagai potret diri Michelangelo. Kebogelannya dikecam selepas Majlis Trent, dan kain dilukis di atas sebahagian figura.</p>
      <p>Rajah: kapel dengan siling dibentangkan di atasnya; cahaya ${red("Adegan Genesis")} mengikut susunan dilukis, dari pintu ke mezbah, antara ${blue("nabi dan sibyl")}.</p>`,
    cam: { target: [ST.sistine + 1.5, 2.4, 0], az: 16, el: 42, dist: 40 }, lit: 'sistine.ceiling', look: {}, scene: 'sistine',
    fig: "Sembilan adegan, dari pintu ke mezbah",
  },
  {
    kicker: '3.1', title: "Pengebumian Kristus", sub: "Pontormo dan Mannerisme", work: 78,
    body: `
      ${plate(78)}
      <p class="lede">Lukisan mezbah untuk Capponi Chapel di Santa Felicita, Florence, dilukis oleh Jacopo da Pontormo, 1525–1528, ketika keseimbangan High Renaissance memberi laluan kepada <b>Mannerisme</b>.</p>
      <p>Tiada salib, tiada makam dan hampir tiada tanah. Figura memanjang dalam warna merah jambu, biru dan hijau pucat yang tajam memenuhi panel dan seolah-olah terapung, mengelilingi pusat yang kosong. Dua pemuda mengangkat jasad Kristus secara condong; Maria pengsan; wajah memandang keluar dengan mata yang cemas. Pontormo seolah-olah memasukkan dirinya di tepi kanan.</p>
      <p>Mannerisme sengaja dibuat tidak semula jadi: ketidakstabilan, pose tegang dan warna aneh menggantikan ruang jelas dan ketenangan. Muatan emosinya sesuai dengan kapel tempat pemerhati bermeditasi tentang kematian Kristus.</p>
      <p>Rajah: figura mengelilingi ${blue("pusat yang kosong")}, dan ${red("jasad Kristus")} yang dipegang condong.</p>`,
    cam: cp('pontormo', 2.6, 4.2), lit: 'pontormo.christ', look: {}, scene: 'pontormo',
    fig: "Pusat yang kosong, tiada tanah",
  },
  {
    kicker: '3.1', title: "Alegori Hukum dan Rahmat", sub: "Reformasi, dalam cetakan", work: 79,
    body: `
      ${plate(79)}
      <p class="lede"><b>Cetakan blok kayu</b> dengan teks <b>letterpress</b> oleh Lucas Cranach the Elder, kawan Martin Luther dan pelukis Reformasi di Wittenberg.</p>
      <p>Sebatang pokok membahagikan helaian: mati di satu sisi, berdaun di sisi lain. Di sisi <b>Hukum</b>, Musa memegang loh perintah sementara Maut dan Iblis menghalau seorang lelaki ke arah Neraka: tiada siapa boleh diselamatkan dengan mematuhi hukum. Di sisi <b>Rahmat</b>, Yohanes Pembaptis menunjukkan lelaki itu kepada Kristus yang disalib, yang darahnya mengalir ke arahnya: keselamatan datang melalui rahmat Tuhan, melalui iman. Ayat Bible dalam bahasa Jerman dicetak di bawah.</p>
      <p>Ia imej pengajaran Lutheran: dicetak dalam bilangan banyak, murah, untuk pembaca biasa dalam bahasa mereka sendiri. Cetakan menyebarkan idea Reformasi seperti yang tidak mungkin dilakukan oleh lukisan.</p>
      <p>Rajah: blok kayu menekan helaian, ${blue("Undang-undang")} pada satu separuh, ${red("Rahmat")} pada separuh lagi.</p>`,
    cam: { target: [ST.cranach, 0.8, 0.3], az: 0, el: 50, dist: 19 }, lit: 'cranach.print', look: {}, scene: 'cranach',
    fig: "Hukum dan Rahmat, dicetak",
  },
  {
    kicker: '3.1', title: "Il Gesù", sub: "gereja induk Jesuit", work: 82,
    body: `
      ${plate(82)}
      <p class="lede">Serikat Yesus, yang diluluskan pada ${M.GESU.jesuits}, ialah ujung tombak <b>Reformasi Tandingan</b>. Gereja mereka di Rom, yang dibiayai oleh Kardinal Alessandro Farnese, menjadi contoh yang ditiru di seluruh Eropah dan benua Amerika.</p>
      <p>Pelan Vignola (${M.GESU.plan}) berbentuk <b>salib Latin</b> dengan satu nave lebar tanpa lorong sisi: ${M.GESU.chapels} kapel terbuka di setiap sisi, supaya jemaah dapat melihat mezbah dan mendengar pendakwah. Sebuah kubah menerangi persilangan. <b>Fasad</b> karya Della Porta mempunyai dua tingkat yang disambung dengan gulungan (volut), rekaan yang ditiru selama dua abad.</p>
      <p>Seabad kemudian Giovanni Battista Gaulli melukis siling nave, <b>Kemenangan Nama Yesus</b> (${M.GESU.ceiling}): monogram IHS bersinar terang, orang yang diberkati naik ke arahnya, dan orang yang terkutuk jatuh melepasi bingkai, dengan figura lukisan dan stuko melimpah ke atas kubah. Ini teater Baroque: siling seolah-olah terbuka menjadi syurga.</p>
      <p>Rajah: ${red("nave lebar")}, ${blue("kapel sisi")}, kubah, fasad, dan figura yang melimpah melepasi bingkai siling.</p>`,
    cam: { target: [ST.gesu, 1.4, 0.2], az: 28, el: 36, dist: 32 }, lit: 'gesu.nave', look: {}, scene: 'gesu',
    fig: "Satu nave, kapel, sebuah kubah",
  },
  {
    kicker: '3.1', title: "Pemburu dalam Salji", sub: "satu musim, bukan seorang santo", work: 83,
    body: `
      ${plate(83)}
      <p class="lede">Salah satu siri lukisan tentang musim dalam setahun yang dihasilkan oleh Pieter Bruegel the Elder untuk seorang saudagar Antwerp, Niclaes Jongelinck, pada 1565.</p>
      <p>Para pemburu yang letih dan anjing mereka berjalan pulang melalui salji dengan seekor musang. Pokok-pokok gondol membentuk pepenjuru yang membawa mata dari bukit ke lembah tempat penduduk kampung meluncur ais di atas kolam beku, ke arah gunung yang bergerigi. Sudut pandangan yang tinggi, warna hijau dan putih yang malap, serta gagak di pokok mewujudkan suasana musim sejuk yang pekat.</p>
      <p>Ini ialah <b>landskap</b> dan <b>genre</b> (kehidupan harian), subjek yang berkembang di utara apabila tempahan keagamaan merosot; seorang saudagar menggantungnya di rumah. Musim sejuk yang keras ini telah dikaitkan dengan dekad-dekad yang lebih dingin pada <b>Zaman Ais Kecil</b>.</p>
      <p>Rajah: ${red('hunters')} yang berjalan menuruni pepenjuru, dan ${blue('skaters')} di atas kolam di bawah.</p>`,
    cam: cp('bruegel', 4.8, 3.5), lit: 'bruegel.hunters', look: {}, scene: 'bruegel',
    fig: "Pepenjuru ke dalam lembah",
  },
  {
    kicker: '3.1', title: "San Carlo alle Quattro Fontane", sub: "Gereja kecil Borromini, penuh dengan gerakan", work: 88,
    body: `
      ${plate(88)}
      <p class="lede">Sebuah gereja kecil dan biara untuk Trinitarian Tanpa Kasut Sepanyol, di sudut Rom yang sempit tempat empat air pancut menandakan persimpangan jalan; direka oleh Francesco Borromini.</p>
      <p>Pelannya dibina daripada geometri: dua <b>segi tiga sama sisi</b> yang berkongsi tapak menjana bentuk bujur, dan dinding berombak mengelilinginya. Di atas, <b>kubah bujur</b> dilapisi petak-petak cekung berbentuk salib, oktagon dan heksagon yang mengecil ke arah lentera, sehingga kubah kelihatan lebih tinggi daripada hakikatnya. Di dalam, hampir segalanya stuko putih: bentuk dan cahaya, bukan warna. <b>Fasad</b> yang kemudian bergelombang cekung, cembung, cekung, seolah-olah dinding itu sendiri bergerak.</p>
      <p>Bentuk Borromini yang rumit dan dinamik ialah Baroque dalam seni bina: unsur klasik dilenturkan menjadi lengkung, ruang dibuat mengalir.</p>
      <p>Rajah: ${red("dua segi tiga")} pada pelan lantai, kubah berpetak cekung yang terangkat, dan ${blue("fasad bergelombang")}.</p>`,
    cam: { target: [ST.sancarlo + 2.2, 1.6, 0], az: 18, el: 30, dist: 30 }, lit: 'sancarlo.plan', look: {}, scene: 'sancarlo',
    fig: "Dua segi tiga, sebuah kubah bujur",
  },
  {
    kicker: '3.1', title: "Ekstasi Saint Teresa", sub: "Kapel Bernini sebagai teater", work: 89,
    body: `
      ${plate(89)}
      <p class="lede">Kapel Cornaro di Santa Maria della Vittoria, Rom, dibina untuk Kardinal Federico Cornaro oleh Gian Lorenzo Bernini.</p>
      <p>Santa Teresa dari Ávila, seorang mistik Sepanyol yang dikanonkan pada 1622, menulis tentang seorang malaikat yang menikam jantungnya dengan anak panah emas, meninggalkannya terbakar dengan kasih Tuhan. Bernini menunjukkan detik itu dalam marmar putih: santa itu pengsan di atas awan, jubahnya berkocak; seorang malaikat yang tersenyum memegang anak panah. Sinar gangsa bersepuh emas jatuh di belakang mereka, disinari oleh tingkap tersembunyi di atas. Pada dinding sisi, ahli keluarga Cornaro duduk di dalam peti seperti penonton teater, memerhati.</p>
      <p>Seni bina, arca, lukisan dan cahaya sebenar bersatu, iaitu <b>bel composto</b>. Matlamatnya ialah pujukan Reformasi Tandingan: membuat penonton merasai pengalaman mistik.</p>
      <p>Rajah: santa dan malaikat, ${red('light')} dari tingkap tersembunyi beserta sinar bersepuh emasnya, dan ${blue("Cornaro")} di dalam peti mereka.</p>`,
    cam: { target: [ST.teresa, 2.4, 0], az: 0, el: 10, dist: 25 }, lit: 'teresa.light', look: {}, scene: 'teresa',
    fig: "Tingkap tersembunyi, sebuah pentas",
  },
  {
    kicker: '3.1', title: "Las Meninas", sub: "siapa yang memandang, dan memandang siapa?", work: 91,
    body: `
      ${plate(91)}
      <p class="lede">Sebuah bilik di istana diraja di Madrid. Infanta Margarita Teresa yang berusia lima tahun berdiri di antara dayang kehormatannya (meninas), dua orang cebol istana dan seekor anjing; Diego Velázquez berdiri di hadapan kanvas yang besar, berus terangkat, memandang keluar.</p>
      <p>Sebuah cermin pada dinding belakang memantulkan Raja Philip IV dan Permaisuri Mariana, yang berdiri di tempat kita berdiri: mungkin merekalah subjek yang dilukisnya, mungkin mereka baru masuk. Seorang pegawai istana berhenti di ambang pintu yang terang, tempat garis-garis bilik bertemu. Velázquez memakai salib Order of Santiago, yang dianugerahkan pada ${M.MENINAS.knight}, selepas lukisan itu siap: salib itu ditambah kemudian.</p>
      <p>Lukisan ini ialah teka-teki tentang penglihatan dan perwakilan, dan tuntutan untuk maruah seni lukis, seni intelektual yang layak berada dalam kalangan raja. Ia telah mencetuskan tafsiran yang tidak berkesudahan, termasuk oleh Michel Foucault, dan Picasso melukis berpuluh-puluh variasinya.</p>
      <p>Rajah: ${red('orthogonals')} ke ambang pintu, dan ${blue('mirror')} serta raja dan permaisuri yang tersirat, tempat penonton berdiri.</p>`,
    cam: { target: [ST.meninas, 2, 0.8], az: 32, el: 12, dist: 24 }, lit: 'meninas.mirror', look: {}, scene: 'meninas',
    fig: "Cermin dan ambang pintu",
  },
  {
    kicker: '3.1', title: "Wanita Memegang Neraca", sub: "Vermeer: keheningan, cahaya dan penghakiman", work: 92,
    body: `
      ${plate(92)}
      <p class="lede">Seorang wanita berdiri di meja berhampiran tingkap di sebuah rumah Delft, memegang neraca kecil secara mendatar. Dulangnya kosong. Di atas meja terdapat mutiara dan emas; di belakangnya tergantung lukisan <b>Penghakiman Terakhir</b>.</p>
      <p>Johannes Vermeer membina gambar ini daripada cahaya lembut yang jatuh dari kiri, geometri yang tenang dan seimbang, serta objek yang sedikit. Wanita dan neracanya berada di tengah, di bawah Kristus yang menghakimi: menimbang harta dunia terhadap penghakiman jiwa, seruan kepada kesederhanaan dan hidup yang seimbang. Ada yang melihatnya sebagai sedang mengandung, yang lain melihatnya memakai jaket berhias bulu yang bergaya pada zamannya.</p>
      <p>Sebuah adegan <b>genre</b> Belanda yang membawa pengajaran moral, dibuat untuk pengumpul persendirian dan bukan untuk Gereja. Vermeer mungkin telah menjadi penganut Katolik ketika berkahwin, dan sebahagian orang menafsirkan penimbangan itu sebagai pemeriksaan hati nurani cara Katolik dan Jesuit.</p>
      <p>Rajah: ${red('balance')} yang mendatar pada garis menegak tengah gambar, di bawah ${blue("Penghakiman Terakhir")}.</p>`,
    cam: cp('vermeer', 3, 3.4), lit: 'vermeer.balance', look: {}, scene: 'vermeer',
    fig: "Neraca kosong, dipegang mendatar",
  },
  {
    kicker: '3.1', title: "Buah-buahan dan Serangga", sub: "lukisan alam benda oleh Rachel Ruysch", work: 96,
    body: `
      ${plate(96)}
      <p class="lede">Rachel Ruysch, anak perempuan seorang ahli anatomi dan botani Amsterdam yang terkenal, menjadi salah seorang pelukis alam benda yang paling berjaya pada zamannya dan pelukis istana kepada Elector Palatine di Düsseldorf.</p>
      <p>Di atas lantai hutan yang berlumut terletak anggur, buah pic, sebiji delima yang terbelah, tangkai gandum, dengan rama-rama, semut dan serangga lain merayap di atasnya, dilukis dengan ketepatan saintifik pada latar yang gelap.</p>
      <p><b>Alam benda</b> berkembang di utara yang beragama Protestan. Ia memperlihatkan kekayaan dan kajian alam, dan boleh ditafsirkan sebagai <b>vanitas</b>: buah ranum yang hampir busuk, serangga yang memakannya, kehidupan yang berlalu. Gandum dan anggur juga mungkin mengingatkan kepada roti dan wain Ekaristi.</p>
      <p>Rajah: buah di atas para, ${red('insects')} merayap di atasnya dan seekor rama-rama berlegar.</p>`,
    cam: { target: [ST.ruysch, 1.4, 0], az: 0, el: 16, dist: 20 }, lit: 'ruysch.insects', look: {}, scene: 'ruysch',
    fig: "Buah ranum, serangga merayap",
  },

  // ---------------- 3.2 Interactions within and across cultures ----------------
  {
    kicker: '3.2', title: "Santa Sabina", sub: "basilika Kristian awal", work: 49,
    body: `
      ${plate(49)}
      <p class="lede">Dibina di Bukit Aventine di Rom sekitar 422–432, selepas agama Kristian menjadi agama rasmi empayar. Gereja ini menyesuaikan sebuah bangunan awam Rom, iaitu <b>basilika</b>, dan bukannya kuil pagan.</p>
      <p>Pelannya membujur: sebuah <b>nave</b> tinggi diapit oleh <b>lorong sisi</b> yang lebih rendah, menuju ke <b>apsis</b> tempat mezbah berdiri. ${M.SABINA.columns} tiang Corinthian beralur, yang digunakan semula daripada bangunan lama (<b>spolia</b>), menyokong arked; di atasnya dinding nave ditebuk dengan tingkap <b>clerestory</b>; bumbung kayu menutupinya. Di luar, bata biasa; di dalam, cahaya, marmar dan dahulunya mozek, kontras antara bahagian luar yang sederhana dan bahagian dalam yang bercahaya. Pintu kayu sipresnya yang berukir termasuk salah satu imej Penyaliban yang terawal masih wujud.</p>
      <p>Paksinya membawa jemaah dari pintu ke mezbah, seperti basilika Rom membawa ke kerusi majistret: seni bina imperial yang diubah untuk ibadat Kristian.</p>
      <p>Rajah: basilika dengan bumbungnya diangkat; ${red("dinding nave dan cahaya clerestory")} di atas barisan tiang.</p>`,
    cam: { target: [ST.sabina, 2.2, 0.5], az: 34, el: 26, dist: 36 }, lit: 'sabina.nave', look: {}, scene: 'sabina',
    fig: "Nave, lorong sisi, clerestory",
  },
  {
    kicker: '3.2', title: "Kejadian Vienna", sub: "Ribka di perigi, Yakub dan malaikat", work: 50,
    body: `
      ${plate(50)}
      <p class="lede">Salah satu Bible bergambar tertua yang masih wujud: halaman velum yang dicelup <b>ungu</b>, warna imperial, dengan teks Yunani Kejadian dalam dakwat perak di atas dan lukisan di bawah.</p>
      <p>Dalam <b>Ribka dan Eliezer di Perigi</b> (Kejadian 24), Ribka keluar dari bandar, berjalan menyusuri jalan berbaris tiang ke sebuah mata air, yang diperlihatkan sebagai peri yang berbaring mengikut gaya klasik, lalu memberi air kepada Eliezer dan unta-untanya, menunjukkan dirinya bakal isteri yang sesuai untuk Ishak. Dalam <b>Yakub Bergelut dengan Malaikat</b> (Kejadian 32), Yakub merentasi sebuah jambatan, bergelut dengan malaikat dan menerima restunya. Kedua-duanya menggunakan <b>naratif berterusan</b>: figura yang sama muncul lebih daripada sekali dalam satu gambar.</p>
      <p>Konvensyen klasik (peri, barisan tiang) berkhidmat untuk sebuah kitab Kristian; bahan yang mahal menunjukkan penaung yang kaya, mungkin imperial, di timur Byzantine.</p>
      <p>Rajah: teks di atas, gambar di bawah, dan ${red("Ribka")} bergerak sepanjang laluannya melepasi tempat-tempat dia muncul; ${blue('blue')} peri mata air itu.</p>`,
    cam: cp('genesis', 4, 3.6), lit: 'genesis.rebecca', look: {}, scene: 'genesis',
    fig: "Satu figura, beberapa detik",
  },
  {
    kicker: '3.2', title: "Hagia Sophia", sub: "sebuah kubah di atas segi empat sama", work: 52,
    body: `
      ${plate(52)}
      <p class="lede">Justinian membina semula gereja Hikmat Suci di Constantinople dalam masa lima tahun, ${M.HAGIA.built}, selepas rusuhan membakar gereja sebelumnya. Para pereka bentuknya, Anthemius dari Tralles dan Isidorus dari Miletus, sama-sama ahli matematik dan juga pembina.</p>
      <p>Masalahnya: meletakkan kubah bulat di atas segi empat sama. Jawapannya ialah <b>pendentif</b>, empat segi tiga melengkung yang naik dari sudut segi empat sama ke sebuah bulatan. Kubah itu, kira-kira ${M.HAGIA.d} m lebarnya dan sekitar ${M.HAGIA.h} m di atas lantai, terletak pada gelang ${M.HAGIA.windows} tingkap, sehingga ia kelihatan terapung di atas cahaya; ahli sejarah Procopius menulis bahawa ia seolah-olah tergantung dari langit. <b>Separuh kubah</b> di timur dan barat meregangkan pelan berpusat itu menjadi nave yang panjang. Kubah pertama runtuh pada ${M.HAGIA.fell}; yang dibina semula siap pada ${M.HAGIA.rebuilt}.</p>
      <p>Selepas penaklukan Uthmaniyyah pada ${M.HAGIA.mosque} ia menjadi masjid: menara ditambah, dan kemudian roundel kaligrafi yang besar. Ia dijadikan muzium pada ${M.HAGIA.museum} dan sekali lagi menjadi masjid pada ${M.HAGIA.again}. Arkitek Uthmaniyyah, terutamanya Sinan, mengkajinya selama seabad.</p>
      <p>Rajah membinanya: tiang penyokong dan gerbang, ${red('pendentives')}, kubah di atas tingkapnya, dan ${blue('minarets')} yang ditambah kemudian.</p>`,
    cam: { target: [ST.hagia, 3.6, 0], az: 30, el: 22, dist: 44 }, lit: 'hagia.pendentives', look: {}, scene: 'hagia',
    fig: "Segi empat sama ke bulatan: pendentif",
  },
  {
    kicker: '3.2', title: "Masjid Agung Córdoba", sub: "hutan tiang di bawah gerbang berganda", work: 56,
    body: `
      ${plate(56)}
      <p class="lede">Abd al-Rahman I, seorang putera dinasti Umayyah yang melarikan diri apabila Abbasiyah menggulingkan keluarganya di Damsyik, menjadikan Córdoba ibu negerinya dan memulakan Masjid Agungnya pada ${M.CORDOBA.begun}, di tapak sebuah gereja Visigoth.</p>
      <p>Dewan solatnya berbentuk <b>hipostil</b>: grid tiang, yang kebanyakannya digunakan semula daripada bangunan Rom dan Visigoth. Untuk mendapat ketinggian daripada tiang yang pendek, pembina menyusun dua tingkat gerbang, <b>gerbang ladam kuda</b> di bawah dan gerbang bulat di atas, <b>voussoir</b> mereka berselang-seli antara bata merah dan batu putih. Pemerintah kemudian membesarkan dewan itu beberapa kali; al-Hakam II menambah kawasan berkubah dan <b>mihrab</b> (ceruk pada dinding <b>kiblat</b>, yang menunjukkan arah solat) yang berkilau dengan mozek hasil tukang dari Byzantium. ${M.CORDOBA.columns} tiang masih berdiri hari ini.</p>
      <p>Selepas Córdoba jatuh ke tangan Castile pada ${M.CORDOBA.cathedral} masjid itu menjadi katedral, dan pada abad keenam belas sebuah gereja Renaissance dibina di tengahnya. Karya ini menggabungkan sumber Rom, Visigoth, Syria dan Byzantine: interaksi budaya dalam CED, dalam satu bangunan.</p>
      <p>Rajah: dewan yang diperluas peringkat demi peringkat, ${red("gerbang berganda")}nya, dan ${blue('mihrab')} pada dinding kiblat.</p>`,
    cam: { target: [ST.cordoba, 1.2, -3], az: 32, el: 26, dist: 36 }, lit: 'cordoba.arches', look: {}, scene: 'cordoba',
    fig: "Gerbang berganda, peringkat demi peringkat",
  },
  {
    kicker: '3.2', title: "David (Donatello)", sub: "bogel gangsa berdiri bebas yang pertama sejak zaman purba", work: 69,
    body: `
      ${plate(69)}
      <p class="lede">Seorang budak lelaki bertopi gembala yang dililit daun laurel, bogel kecuali kasutnya, meletakkan kaki di atas kepala Goliath yang terpenggal. Gangsa, tinggi ${M.DAVID.cm} cm, dituang dengan proses <b>lilin hilang</b>.</p>
      <p>Ia ialah patung gangsa bogel berdiri bebas bersaiz sebenar yang pertama sejak zaman purba. Donatello menghidupkan semula <b>contrapposto</b> klasik: berat badan pada satu kaki, pinggul condong ke satu arah dan bahu ke arah lain, badan santai dan hidup. Namun badan remaja yang lembut dan permukaan yang sensual tidak sama dengan mana-mana atlet purba.</p>
      <p>Ia berdiri di halaman istana Medici. David, wira kecil yang mengalahkan gergasi, ialah lambang sivik Florence terhadap musuh yang lebih berkuasa; di halaman Medici ia juga mewakili keluarga itu. Sensualitinya juga telah membawa kepada tafsiran lain.</p>
      <p>Rajah: pose di atas meja putar, ${red("garis pinggul dan bahu")} yang condong bertentangan, ${blue("Kepala Goliath")} di bawah kaki.</p>`,
    cam: { target: [ST.david, 1.4, 0], az: 12, el: 8, dist: 11 }, lit: 'david.david', look: {}, scene: 'david',
    fig: "Contrapposto dalam gangsa",
  },
  {
    kicker: '3.2', title: "Palazzo Rucellai", sub: "tertib purba pada rumah seorang saudagar", work: 70,
    body: `
      ${plate(70)}
      <p class="lede">Leon Battista Alberti, humanis dan ahli teori seni bina, mereka bentuk fasad istana ini untuk Giovanni Rucellai, seorang saudagar Florence yang kaya.</p>
      <p>Alberti meletakkan grid <b>pilaster</b> dan entablatur di atas tiga tingkat batu licin dengan sambungan yang digores. Tertib disusun seperti pada <b>Colosseum</b> Rom: <b>Tuscan</b> yang ringkas di bawah, kepala tiang rekaan Alberti sendiri di tengah, <b>Corinthian</b> di atas. Tingkap gerbang berpasangan terletak pada setiap petak, kornis berat menjadi mahkota blok itu, dan frieze membawa lambang keluarga, layar kapal.</p>
      <p>Sebuah rumah persendirian dalam bahasa Rom imperial: kebangkitan klasik yang dapat dilihat di jalan Florence, dan seorang saudagar yang ditampilkan sebagai warganegara yang bertamadun dan berbudi.</p>
      <p>Rajah: fasad yang naik tingkat demi tingkat, ${red('pilasters')}nya bertukar tertib semasa naik, di sebelah ${blue("arked bertingkat Colosseum")}.</p>`,
    cam: { target: [ST.rucellai + 0.8, 2.9, 0], az: 12, el: 8, dist: 36 }, lit: 'rucellai.orders', look: {}, scene: 'rucellai',
    fig: "Tiga tingkat tertib",
  },
  {
    kicker: '3.2', title: "Adam dan Hawa (Dürer)", sub: "Cita-cita Itali, ketepatan Utara", work: 74,
    body: `
      ${plate(74)}
      <p class="lede">Sebuah <b>ukiran</b> pada 1504 oleh Albrecht Dürer dari Nuremberg, yang pernah ke Itali dan akan pergi lagi.</p>
      <p>Adam dan Hawa berdiri dalam <b>contrapposto</b> di hadapan hutan gelap, tubuh mereka dibina berdasarkan perkadaran unggul yang dikaji Dürer daripada patung purba dan teori Itali. Di sekeliling mereka, dengan ketepatan garisan gaya Utara, terdapat haiwan yang mewakili empat <b>humor</b> dalam perubatan zaman pertengahan: kucing (kolerik), arnab (sanguin), rusa besar (melankolik) dan lembu (flegmatik), kekal seimbang sehingga Kejatuhan. Sebuah papan yang tergantung pada dahan membawa tandatangan Latinnya dan tarikh.</p>
      <p>Ukiran ini menggabungkan cita-cita klasik Renaissance Itali dengan perincian halus Utara. Sebagai cetakan, ia tersebar luas dan menjadikan Dürer terkenal di seluruh Eropah.</p>
      <p>Rajah: dua figura dalam contrapposto, ${red("garis perkadaran")} merentasi mereka, dan ${blue("empat humor")} di kaki mereka.</p>`,
    cam: { target: [ST.durer, 1.9, 0], az: 0, el: 8, dist: 20 }, lit: 'durer.grid', look: {}, scene: 'durer',
    fig: "Tubuh unggul, diukur",
  },
  {
    kicker: '3.2', title: "Masjid Selim II", sub: "Karya agung Sinan", work: 84,
    body: `
      ${plate(84)}
      <p class="lede">Sinan, arkitek utama Empayar Uthmaniyyah, membina masjid ini di Edirne untuk Sultan Selim II, 1568–1575, dan menamakannya karya agungnya.</p>
      <p>Kubahnya, ${M.SELIM.d} m lebarnya, bersandar pada ${M.SELIM.piers} tiang penyokong yang disusun dalam bentuk oktagon, jadi ruang di bawahnya ialah satu dewan terbuka yang bersatu, diterangi tingkap pada setiap dinding. Sinan menyamai saiz kubah Hagia Sophia, tetapi jika Hagia Sophia ialah nave panjang yang tersembunyi di sebalik tabir, Selimiye berpusat dan jelas. ${M.SELIM.minarets} <b>menara</b> yang langsing, kira-kira ${M.SELIM.mh} m tingginya, berdiri di sudut dewan solat. Di bawah tengah kubah terdapat pelantar tempat muazin melaungkan azan; jubin Iznik yang berwarna-warni melapisi dinding di sekeliling mihrab.</p>
      <p>Masjid ini berdiri dalam kompleks sekolah dan kedai: pernyataan tentang ketakwaan dan kuasa sultan, dan tentang seni bina Uthmaniyyah yang telah menyerap Byzantium dan melampauinya.</p>
      <p>Rajah: oktagon tiang penyokong, ${red('dome')} yang terangkat dan mendarat, ${blue("pelantar muazin")}, dan menara pada skala sebenar.</p>`,
    cam: { target: [ST.selim, 5, 2.5], az: 26, el: 18, dist: 60 }, lit: 'selim.dome', look: {}, scene: 'selim',
    fig: "Satu kubah pada lapan tiang",
  },
  {
    kicker: '3.2', title: "Malaikat dengan Arkebus, Asiel Timor Dei", sub: "malaikat Andes berpakaian pembesar istana", work: 90,
    body: `
      ${plate(90)}
      <p class="lede">Daripada siri malaikat yang dilukis untuk gereja Calamarca, berhampiran La Paz di Bolivia hari ini, oleh seorang artis yang hanya dikenali sebagai Master of Calamarca.</p>
      <p>Malaikat itu memakai renda, kot bersulam dan topi berbulu seorang bangsawan Sepanyol dan mengendalikan sebuah <b>arquebus</b>, senapang sumbu; inskripsi menamakannya Asiel Timor Dei, “takut akan Tuhan”. Posenya berasal daripada manual latihan ketenteraan Eropah yang bercetak. Malaikat yang bernama daripada teks apokrifa tidak digalakkan di Eropah tetapi popular di Andes.</p>
      <p>Malaikat bersenjata membentuk tentera syurga dalam pakaian kuasa kolonial. Para sarjana juga mengaitkannya dengan penghormatan Andes terhadap makhluk samawi, supaya imej itu dapat berbicara kepada penonton Orang Asli: seni hibrid wilayah naib raja Sepanyol, Eropah pada sumbernya, Andes pada penggunaannya.</p>
      <p>Rajah: malaikat yang menjalani latihan, ${red('arquebus')} di tangannya, di sebelah ${blue("sumber ukiran")} pose itu.</p>`,
    cam: { target: [ST.angel - 0.6, 1.7, 0], az: 10, el: 8, dist: 14 }, lit: 'angel.arquebus', look: {}, scene: 'angel',
    fig: "Malaikat sedang berlatih",
  },

  // ---------------- 3.3 Materials, processes and techniques ----------------
  {
    kicker: '3.3', title: "San Vitale", sub: "sebuah oktagon di Ravenna, dan mozeknya", work: 51,
    body: `
      ${plate(51)}
      <p class="lede">Ravenna menjadi pusat pemerintahan Byzantine di Itali selepas tentera Justinian merampasnya pada 540. San Vitale, dimulakan di bawah Uskup Ecclesius dan ditahbiskan pada 547, ialah gereja <b>pelan berpusat</b>.</p>
      <p>Teras berkubah berbentuk oktagon dikelilingi oleh ambulatori dengan galeri di atasnya; beranda masuk, <b>narthex</b>, diletakkan pada sudut. Cahaya masuk ke teras di tempat tinggi, dan setiap permukaan bercahaya dengan salutan marmar dan <b>mozek</b>: kiub kecil kaca berwarna dan emas (tesserae), diletakkan pada sudut yang sedikit condong supaya menangkap cahaya.</p>
      <p>Dalam apsis, dua panel mozek saling berhadapan. <b>Justinian</b>, bersama paderi dan askar, membawa roti Ekaristi; <b>Theodora</b>, bersama pengiringnya, membawa wain, dan Majusi yang membawa hadiah disulam pada hemnya. Figura menghadap ke hadapan, tanpa berat dan rata di atas emas: kuasa dan kesucian, bukan naturalisme. Maharaja dan permaisuri, yang tidak pernah melawat Ravenna, hadir pada liturgi selama-lamanya.</p>
      <p>Rajah: oktagon yang dipotong terbuka, kubahnya terangkat, ${red("dua panel mozek")} yang berhadapan merentasi apsis, ${blue('narthex')} yang senget.</p>`,
    cam: { target: [ST.vitale, 1.8, -1], az: 160, el: 38, dist: 38 }, lit: 'vitale.mosaics', look: {}, scene: 'vitale',
    fig: "Sebuah oktagon, dua mozek",
  },
  {
    kicker: '3.3', title: "Fibula berlingkar Merovingian", sub: "emas mudah alih zaman penghijrahan", work: 53,
    body: `
      ${plate(53)}
      <p class="lede">Sepasang kerongsang, dibuat oleh bangsa Frank dari kerajaan Merovingian pada abad keenam dan ditemui dalam sebuah kubur.</p>
      <p><b>Fibula</b> ialah kerongsang jarum pin keselamatan yang mengancing pakaian; pasangan sebegini dipakai oleh wanita. Ini diperbuat daripada perak sepuh emas, dikerjakan dengan dawai halus (<b>filigri</b>), dan bertatah <b>garnet</b> yang diletakkan dalam sel (<b>cloisonné</b>). Gelung mengelilingi kepala separuh bulat; hujung yang jauh berbentuk kepala helang yang digayakan, dan ikan kecil muncul pada badannya.</p>
      <p>Kecil, berharga dan mudah alih, ia sesuai untuk orang yang sentiasa berpindah: seni sebagai kekayaan untuk dipakai dan dikebumikan bersama, dalam gaya haiwan abstrak yang berbeza daripada naturalisme Rom. CED meletakkannya antara tradisi penghijrahan yang membentuk seni zaman pertengahan awal.</p>
      <p>Rajah: pasangan itu berputar, ${red('garnets')} dalam selnya.</p>`,
    cam: { target: [ST.fibulae, 0.3, 0.2], az: 0, el: 48, dist: 13 }, lit: 'fibulae.garnets', look: {}, scene: 'fibulae',
    fig: "Garnet dalam sel emas",
  },
  {
    kicker: '3.3', title: "Injil Lindisfarne", sub: "permaidani jalinan", work: 55,
    body: `
      ${plate(55)}
      <p class="lede">Sebuah buku Injil, ${M.LINDIS.leaves} helai vellum, dibuat di biara Lindisfarne (Holy Island) di luar pantai Northumbria; nota kemudian menamakan pembuatnya sebagai Eadfrith, uskup Lindisfarne. Pada abad kesepuluh seorang paderi, Aldred, menambah terjemahan antara baris dalam bahasa Inggeris Lama.</p>
      <p>CED menunjukkan tiga halaman. <b>Halaman permaidani salib</b> Santo Matthew meletakkan salib di atas medan <b>jalinan</b> yang padat: reben, burung dan anjing disimpul di atas dan di bawah satu sama lain, sama seperti permaidani tenunan. <b>Potret Santo Lukas</b> mengikut model Mediterranean seorang penginjil yang menulis, dengan simbolnya, anak lembu. Halaman <b>incipit</b> membesarkan huruf pertama Injil Lukas menjadi hiasan, ditonjolkan oleh beribu titik merah kecil.</p>
      <p>Ini ialah seni <b>Hiberno-Saxon</b>: corak kerja logam Ireland dan Anglo-Saxon, dengan reka bentuk buku Mediterranean, untuk khidmat kitab suci Kristian. Membuatnya mengambil masa bertahun-tahun dan kulit banyak anak lembu: hadiah kepada Tuhan.</p>
      <p>Rajah: halaman permaidani, ${red('cross')} di atas ${blue('interlace')}, manik mengikuti satu reben.</p>`,
    cam: cp('lindisfarne', 3, 4.2), lit: 'lindisfarne.cross', look: {}, scene: 'lindisfarne',
    fig: "Salib di atas jalinan",
  },
  {
    kicker: '3.3', title: "Pyxis al-Mughira", sub: "kotak gading berukir untuk anak seorang khalifah", work: 57,
    body: `
      ${plate(57)}
      <p class="lede">Kotak bulat bertutup kubah, diukir daripada gading gajah di bengkel khalifah di Córdoba pada 968 untuk al-Mughira, anak muda mendiang khalifah Abd al-Rahman III. Kotak sebegini menyimpan minyak wangi atau permata.</p>
      <p>Inskripsi dalam tulisan Arab mengelilingi penutup, mengucapkan keberkatan kepada al-Mughira. Empat <b>medalion lapan lobus</b> membingkai adegan kehidupan istana, seorang pemerintah duduk bersama pemain kecapi, singa menyerang lembu jantan, lelaki mengambil telur dari sarang helang, di celah pokok anggur dan haiwan. Gading, dari Afrika, ialah bahan mewah.</p>
      <p>Sesetengah sarjana membaca makna politik dalam adegan itu, petunjuk tentang tuntutan al-Mughira kepada takhta; dia dibunuh pada 976. Pyxis ini menunjukkan seni figural istana Islam, dibuat untuk kegunaan peribadi golongan elit.</p>
      <p>Rajah: pyxis berpusing, ${red('medallions')}-nya, dan ${blue('inscription')} di sekeliling penutup apabila ia diangkat.</p>`,
    cam: { target: [ST.pyxis, 1.3, 0], az: 0, el: 16, dist: 10 }, lit: 'pyxis.medallions', look: {}, scene: 'pyxis',
    fig: "Empat medalion berlobus",
  },
  {
    kicker: '3.3', title: "Permaidani Bayeux", sub: "penaklukan Norman, yang disulam", work: 59,
    body: `
      ${plate(59)}
      <p class="lede">Bukan tapestri langsung: sebuah <b>sulaman</b>, bulu bewarna dijahit pada linen, kira-kira ${M.BAYEUX.m} m panjang dan hanya ${M.BAYEUX.cm} cm tinggi. Ia menceritakan kisah penaklukan England oleh Norman pada ${M.BAYEUX.year}.</p>
      <p>Kisah ini berjalan seperti jalur kartun dari lawatan Harold ke Normandy dan sumpahnya kepada William hingga Pertempuran Hastings, dengan kapsyen Latin. Dalam <b>Jamuan Pertama</b>, orang Norman berpesta selepas mendarat, dan Uskup Odo memberkati makanan; dalam <b>Serangan Berkuda</b>, kesatria Norman menyerbu askar pejalan kaki Inggeris. Sempadan atas dan bawah membawa haiwan dan fabel, dan dalam pertempuran, orang mati.</p>
      <p>Ia mungkin ditempah oleh Odo, uskup Bayeux dan adik-beradik tiri William, dan dibuat di England, mungkin untuk katedralnya. Ia propaganda untuk pihak Norman, naratif berterusan yang panjang untuk dibaca sambil berjalan di sepanjangnya, dan rekod kaya tentang baju besi, kapal dan kehidupan harian.</p>
      <p>Rajah: jalur berlalu, ${blue('borders')}-nya dan tiga ${red('scenes')}.</p>`,
    cam: { target: [ST.bayeux, 1.5, 0], az: 0, el: 6, dist: 24 }, lit: 'bayeux.scenes', look: {}, scene: 'bayeux',
    fig: "Jalur panjang, adegan demi adegan",
  },
  {
    kicker: '3.3', title: "Kapel Pazzi", sub: "geometri Brunelleschi dalam kelabu dan putih", work: 67,
    body: `
      ${plate(67)}
      <p class="lede">Sebuah dewan bab, bilik mesyuarat sami, di sebelah gereja Santa Croce di Florence, dibiayai oleh keluarga Pazzi dan direka oleh Filippo Brunelleschi.</p>
      <p>Dewan itu berbentuk segi empat tepat: pusat segi empat sama ditutup oleh kubah berusuk di atas <b>pendentif</b>, dengan lengan pendek berbumbung tong di kedua-dua sisi dan ruang kecil berkubah untuk mezbah. Batu <b>pietra serena</b> kelabu menandakan pilaster, gerbang dan acuan berbanding plaster putih, supaya geometrinya kelihatan seperti lukisan. Roundel terakota berkaca dari bengkel Luca della Robbia menunjukkan para Rasul, dan empat lagi pada pendentif (penciptanya diperdebatkan) para Penginjil.</p>
      <p>Perkadaran, simetri dan butiran klasik menjadikan ini manifesto seni bina Renaissance awal. Komplot Pazzi menentang Medici pada 1478 menjatuhkan keluarga itu.</p>
      <p>Rajah: dewan dipotong terbuka, ${red('dome')} terangkat dari pendentifnya, pietra serena yang gelap, ${blue('roundels')}.</p>`,
    cam: { target: [ST.pazzi, 2.4, 0], az: 16, el: 34, dist: 30 }, lit: 'pazzi.dome', look: {}, scene: 'pazzi',
    fig: "Kubah di atas segi empat sama",
  },
  {
    kicker: '3.3', title: "Sekolah Athens", sub: "falsafah dalam perspektif satu titik", work: 76,
    body: `
      ${plate(76)}
      <p class="lede"><b>Fresco</b> oleh Raphael di Stanza della Segnatura, bilik di apartmen paus yang dilukis untuk Julius II, 1509–1511. Bertentangan dengannya, <b>Disputa</b> menunjukkan teologi; di sini ialah falsafah.</p>
      <p>Di bawah bumbung berkotak seperti pelan Bramante untuk Saint Peter yang baharu, ahli falsafah zaman purba berkumpul. Di tengah, <b>Plato</b> menunjuk ke atas, ke dunia idea; <b>Aristotle</b> memegang tangannya mendatar di atas bumi, ke arah dunia yang diperhatikan. <b>Titik lenyap</b> <b>perspektif satu titik</b> terletak di antara mereka. Raphael memberi sebahagian figura wajah orang sezamannya: Plato sering dikatakan Leonardo, Heraclitus Michelangelo, dan Raphael memasukkan dirinya di sebelah kanan.</p>
      <p>Keseimbangan, kejelasan dan keharmonian ilmu pagan dengan iman Kristian: cita-cita High Renaissance.</p>
      <p>Rajah: ${red('orthogonals')} ditarik ke titik lenyap, dan ${blue("dua gerak isyarat")}.</p>`,
    cam: cp('athens', 5.4, 3.6), lit: 'athens.vp', look: {}, scene: 'athens',
    fig: "Setiap garisan ke tengah",
  },
  {
    kicker: '3.3', title: "Venus dari Urbino", sub: "Bogel berbaring Titian", work: 80,
    body: `
      ${plate(80)}
      <p class="lede">Dilukis dalam minyak atas kanvas di Venice oleh Titian, kira-kira 1538, untuk Guidobaldo della Rovere, kemudian Duke Urbino.</p>
      <p>Seorang wanita bogel berbaring di atas cadar putih, memandang terus kepada pemerhati, mawar di tangannya. Seekor anjing kecil tidur di kakinya; di belakang, tirai gelap memisahkan lukisan daripada bilik tempat dayang mencari dalam <b>cassone</b>, peti perkahwinan. Posenya mengikut <i>Sleeping Venus</i> karya Giorgione, tetapi Venus Titian sedar dan berjaga.</p>
      <p>Titian membina badan daripada warna berlapis dan glaze, <b>colorito</b> Venice berbanding <b>disegno</b> Florence. Dibaca sebagai perayaan perkahwinan (peti, anjing setia) atau lukisan erotik untuk bilik peribadi, ia menetapkan jenis bogel berbaring hingga <i>Olympia</i> karya Manet.</p>
      <p>Rajah: ${red('diagonal')} panjang badannya dan pandangannya ke arah kita; ${blue('blue')} dayang di peti.</p>`,
    cam: cp('urbino', 5, 3.6, { az: 14 }), lit: 'urbino.pose', look: {}, scene: 'urbino',
    fig: "Pepenjuru, pandangan langsung",
  },
  {
    kicker: '3.3', title: "Panggilan Saint Matthew", sub: "Cahaya Caravaggio", work: 85,
    body: `
      ${plate(85)}
      <p class="lede">Satu daripada tiga lukisan Santo Matthew untuk Contarelli Chapel di San Luigi dei Francesi, Rom, oleh Caravaggio.</p>
      <p>Pemungut cukai Matthew duduk mengira wang bersama sahabat berpakaian moden. Kristus, separuh tersembunyi di belakang Peter di kanan, menunjuk; Matthew menunjuk kepada dirinya, atau kepada pemuda di sebelahnya, yang diperdebatkan. Sinar cahaya tajam jatuh dari kanan atas, arah tingkap sebenar kapel, merentasi bilik gelap. Tangan Kristus mengingatkan tangan Adam di siling Sistine, terbalik.</p>
      <p>Ini ialah <b>tenebrism</b>: kontras kuat antara cahaya dan gelap, figura dimodelkan dari kehidupan, peristiwa suci di kedai minuman biasa. Ia sesuai dengan seruan Counter-Reformation untuk imej yang dirasai oleh orang biasa.</p>
      <p>Rajah: ${red("sinar cahaya")} melintasi dinding gelap, dengan ${blue("tangan Kristus yang menunjuk")} di bawahnya.</p>`,
    cam: cp('matthew', 4.4, 4.2), lit: 'matthew.light', look: {}, scene: 'matthew',
    fig: "Sinar merentasi kegelapan",
  },
  {
    kicker: '3.3', title: "Potret Diri bersama Saskia", sub: "Goresan Rembrandt", work: 87,
    body: `
      ${plate(87)}
      <p class="lede">Rembrandt van Rijn berkahwin dengan Saskia van Uylenburgh pada 1634. Dua tahun kemudian dia menunjukkan dirinya melukis di meja, dengan beret berbulu, dengan Saskia di belakangnya.</p>
      <p>Dalam <b>goresan (etching)</b>, plat tembaga disalut dengan lapisan tahan asid; artis melukis melaluinya dengan jarum, bebas seperti dengan pen; kemudian plat dimasukkan ke dalam asid, yang menghakis garisan hanya di tempat jarum mendedahkan tembaga. Plat didakwat, dilap dan dicetak pada kertas lembap, dan imej keluar terbalik. Goresan memberi Rembrandt garisan cepat, seperti lakaran, dan gelap yang kaya.</p>
      <p>Cetakan sampai kepada pasaran pengumpul di Dutch Republic, dan potret diri mendapat permintaan. Rembrandt memperkenalkan dirinya sebagai artis yang bekerja dan suami: imej yang intim dan tidak formal.</p>
      <p>Rajah: jarum melukis ${red('lines')} melalui lapisan itu, ${blue("mandi asid")}, dan cetakan, terbalik.</p>`,
    cam: { target: [ST.rembrandt, 0.5, 0.2], az: 0, el: 46, dist: 20 }, lit: 'rembrandt.lines', look: {}, scene: 'rembrandt',
    fig: "Jarum, asid, cetakan",
  },
  {
    kicker: '3.3', title: "Tabir dengan Pengepungan Belgrade dan adegan memburu", sub: "biombo Mexico", work: 94,
    body: `
      ${plate(94)}
      <p class="lede">Skrin lipat dibuat di Mexico City sekitar 1700 oleh kalangan keluarga González, pakar Mexico dalam gambar bertatah kulit kerang.</p>
      <p>Bentuknya Asia: <b>biombo</b>, dari bahasa Jepun <i>byōbu</i>, sampai ke New Spain melalui perdagangan galleon Manila dan kedutaan Jepun. Tekniknya, <b>enconchado</b>, meletakkan kepingan mutiara ke dalam permukaan bercat, supaya gambar berkilauan. Bahagian depan menunjukkan <b>Pengepungan Belgrade</b> 1688, kemenangan Habsburg atas Uthmaniyyah; bahagian belakang menunjukkan <b>pemburuan</b> aman golongan elit kolonial.</p>
      <p>Ia mungkin dibuat untuk seorang viceroy: perang Eropah, objek Asia dan teknik Mexico dalam satu karya. Perang ditunjukkan pada satu sisi untuk paparan awam, riadah pada sisi lain untuk bilik peribadi di belakang.</p>
      <p>Rajah: skrin dilipat dan dipusing, ${red('battle')} di depan, ${blue('hunt')} di belakang.</p>`,
    cam: { target: [ST.biombo, 1.8, 0], az: 16, el: 12, dist: 18 }, lit: 'biombo.screen', look: {}, scene: 'biombo',
    fig: "Pertempuran di depan, pemburuan di belakang",
  },

  // ---------------- 3.4 Purpose and audience ----------------
  {
    kicker: '3.4', title: "Perawan (Theotokos) dan Kanak-kanak di antara Santo Theodore dan George", sub: "ikon dari Gunung Sinai", work: 54,
    body: `
      ${plate(54)}
      <p class="lede"><b>Ikon</b>, imej suci untuk dihormati, dilukis dalam <b>encaustic</b> (pigmen dalam lilin panas) pada kayu dan disimpan di Biara Santa Catherine di Gunung Sinai.</p>
      <p>Maria, <b>Theotokos</b> (Pembawa Tuhan), duduk bertakhta bersama anak Kristus, di antara dua santo askar, Theodore dan George. Di belakangnya, dua malaikat memandang ke tangan Tuhan; para santo memandang terus ke arah kita; Maria memandang ke tepi. Figura berdiri dalam ruang cetek, dalam hierarki realisme yang kasar: malaikat paling halus, santo paling pejal.</p>
      <p>Ikon dipercayai menghadirkan yang suci; orang beriman berdoa di hadapannya. Dalam <b>Pertikaian Iconoclastic</b> pada abad kelapan dan kesembilan, maharaja Byzantine memusnahkan imej sebegini. Yang ini terselamat kerana Sinai terletak di luar kawalan empayar.</p>
      <p>Rajah: ${red("pandangan malaikat")} ke atas ke tangan Tuhan, pandangan para santo ke luar, dan ${blue('Mary’s')} ke tepi.</p>`,
    cam: cp('theotokos', 2.8, 3.9, { az: 16 }), lit: 'theotokos.gazes', look: {}, scene: 'theotokos',
    fig: "Tiga arah pandangan",
  },
  {
    kicker: '3.4', title: "Gereja Sainte-Foy", sub: "gereja ziarah dan peninggalannya", work: 58,
    body: `
      ${plate(58)}
      <p class="lede">Conques, di selatan Perancis, terletak di laluan ziarah ke Santiago de Compostela. Rezekinya ialah sebuah peninggalan: jasad Sainte Foy (Santa Faith), gadis yang dibunuh syahid pada akhir zaman Rom, dicuri oleh seorang sami Conques dari gereja di Agen pada abad kesembilan.</p>
      <p>Gereja <b>Romanesque</b> mempunyai <b>pelan ziarah</b>: nave berbumbung tong dengan lorong sisi dan galeri, transept, dan <b>ambulatori</b> mengelilingi apsis dengan <b>kapel memancar</b>, supaya orang ramai dapat mengelilingi peninggalan tanpa mengganggu upacara sami. Di atas pintu barat, <b>tympanum</b> <b>Penghakiman Terakhir</b> memberi amaran kepada penziarah semasa masuk: Kristus di tengah, yang diselamatkan di sebelah kanannya, yang terkutuk di sebelah kirinya.</p>
      <p><b>Reliquary</b> Sainte Foy ialah patung duduk daripada emas dan perak di atas teras kayu, bertatah permata dan kameo yang diberikan oleh penziarah; kepalanya mungkin digunakan semula daripada patung Rom lewat. Ia dipercayai melakukan mukjizat.</p>
      <p>Rajah: pelan, ${red("laluan penziarah")} ke atas lorong, mengelilingi ambulatori dan kembali, dan ${blue('reliquary')} di tengah.</p>`,
    cam: { target: [ST.conques, 0.4, 0.5], az: 0, el: 58, dist: 25 }, lit: 'conques.path', look: {}, scene: 'conques',
    fig: "Mengelilingi ambulatori",
  },
  {
    kicker: '3.4', title: "Bible moralisée", sub: "Bible diraja, dengan pengajarannya", work: 61,
    body: `
      ${plate(61)}
      <p class="lede">Bible Bermoral dibuat di Paris untuk keluarga diraja Perancis. Setiap halaman memadankan satu adegan daripada Bible dengan adegan kedua yang memberi maknanya yang bermoral atau teologi, dalam <b>roundel</b> bertindan di sebelah teks pendek, di atas emas.</p>
      <p>CED menunjukkan dua halaman daripada manuskrip yang berasingan. Pada <b>halaman persembahan</b>, Blanche of Castile, permaisuri dan pemangku raja, duduk bersemayam di sebelah anak lelakinya yang muda, Raja Louis IX; di bawah, seorang paderi mengajar seorang jurutulis atau pengilluminasi yang mengerjakan halaman yang disusun dalam roundel. Halaman lain menunjukkan <b>adegan daripada Apokalips</b>. Roundel itu kelihatan seperti tingkap kaca berwarna gereja Gothic.</p>
      <p>Sebuah buku yang mahal dan berilmu, dibuat untuk mengajar seorang raja muda tentang pemerintahan raja Kristian, di bawah naungan seorang wanita berkuasa.</p>
      <p>Figura: halaman persembahan di sebelah halaman lapan roundel, setiap ${red("adegan Bible")} dipadankan dengan ${blue('moral')}nya, pasangan demi pasangan.</p>`,
    cam: cp('bible', 7, 4.2), lit: 'bible.bible', look: {}, scene: 'bible',
    fig: "Setiap adegan dengan pengajarannya",
  },
  {
    kicker: '3.4', title: "Röttgen Pietà", sub: "imej yang dibuat untuk dirasai", work: 62,
    body: `
      ${plate(62)}
      <p class="lede"><b>Pietà</b> (Maria meratapi Kristus yang mati di ribanya) diukir daripada kayu dan dicat, kira-kira ${M.ROTTGEN.cm} cm tinggi, dibuat di Jerman pada awal abad keempat belas.</p>
      <p>Kristus kecil, kaku dan kurus kering, tulang rusuknya kelihatan, lukanya membengkak menjadi kelompok darah; wajah Maria berkerut kerana duka. Adegan ini tiada dalam Injil: ia dibayangkan untuk kebaktian.</p>
      <p><b>Andachtsbild</b> (imej kebaktian) sebegini digunakan untuk doa peribadi, sering di biara, tempat ia menjemput pemerhati berkongsi penderitaan Maria. Distorsi ekspresifnya disengajakan: tujuannya ialah emosi, bukan keindahan, pada zaman mistik yang berusaha merasai penderitaan Kristus.</p>
      <p>Rajah: Maria duduk, ${red("jasad Kristus")} di ribanya, pada meja putar.</p>`,
    cam: { target: [ST.rottgen, 1.3, 0], az: 0, el: 10, dist: 11 }, lit: 'rottgen.christ', look: {}, scene: 'rottgen',
    fig: "Duka, diukir dalam kayu",
  },
  {
    kicker: '3.4', title: "Jamuan Terakhir", sub: "dinding refektori Leonardo", work: 73,
    body: `
      ${plate(73)}
      <p class="lede">Dilukis untuk refektori, dewan makan, biara Santa Maria delle Grazie di Milan, di bawah naungan Duke Ludovico Sforza. Para sami makan di bawahnya.</p>
      <p>Leonardo menunjukkan detik Kristus berkata bahawa salah seorang rasul akan mengkhianatinya. Para rasul tersentak dalam ${M.SUPPER.groups} kumpulan ${M.SUPPER.per}; Judas, dalam bayang, menggenggam dompetnya. Kristus duduk tenang di tengah, segi tiga yang stabil dibingkai oleh tingkap. Setiap <b>ortogonal</b> bilik bertemu di kepalanya: <b>titik lenyap</b>.</p>
      <p>Leonardo melukis dengan tempera dan minyak pada plaster kering dan bukannya fresco sebenar, untuk bekerja perlahan-lahan; cat itu tidak lama kemudian mula mengelupas. Pemulihan ${M.SUPPER.restored} menanggalkan cat tindan berabad-abad. Kira-kira ${M.SUPPER.h} × ${M.SUPPER.w} cm.</p>
      <p>Rajah: ${red('orthogonals')} bertemu di kepala Kristus, dan ${blue("empat kumpulan")} tersentak.</p>`,
    cam: cp('supper', 6, 3.1, { target: [ST.supper, 1.9, 0] }), lit: 'supper.vp', look: {}, scene: 'supper',
    fig: "Setiap garisan ke Kristus",
  },
  {
    kicker: '3.4', title: "Isenheim Altarpiece", sub: "lukisan mezbah untuk orang sakit", work: 77,
    body: `
      ${plate(77)}
      <p class="lede">Dilukis oleh Matthias Grünewald untuk hospital sami Antonite di Isenheim, yang menjaga mangsa Api Santo Anthony, penyakit (ergotisme) yang menyebabkan sakit terbakar, gangren dan kudis.</p>
      <p>Lukisan mezbah itu mempunyai sayap yang terbuka berperingkat. Apabila <b>tertutup</b>, ia menunjukkan <b>Penyaliban</b>: tubuh Kristus berpintal dan dipenuhi kudis, seperti pesakit, dengan Maria, Santo Yohanes, Maria Magdalena dan Yohanes Pembaptis. <b>Bukaan pertama</b> menunjukkan Annunciation, konsert malaikat dan Nativity, serta Kebangkitan. <b>Bukaan kedua</b> mendedahkan altar berukir Santo Anthony bersama Santo Augustine dan Jerome.</p>
      <p>Pesakit melihat Kristus yang menderita seperti mereka, dan janji penyembuhan serta kebangkitan: imej yang disesuaikan dengan khalayaknya.</p>
      <p>Rajah: Penyaliban ${red('closed')} terbuka kepada ${blue("bukaan pertama")}, kemudian kepada altar berukir.</p>`,
    cam: { target: [ST.isenheim, 2.4, 0], az: 0, el: 10, dist: 25 }, lit: 'isenheim.closed', look: {}, scene: 'isenheim',
    fig: "Sayap yang terbuka berperingkat",
  },
  {
    kicker: '3.4', title: "Henri IV Menerima Potret Marie de’ Medici", sub: "Rubens, melukis kes seorang permaisuri", work: 86,
    body: `
      ${plate(86)}
      <p class="lede">Daripada kitaran lukisan kehidupannya yang ditempah oleh Marie de’ Medici, ibu permaisuri Perancis, daripada Peter Paul Rubens untuk Luxembourg Palace di Paris.</p>
      <p>Raja Henri IV, berbaju besi, merenung potretnya, yang dipegang oleh Cupid dan Hymen, dewa perkahwinan; Perancis berdiri di sisinya, dan di atas, Jupiter dan Juno memerhati. Perkahwinan politik menjadi cinta pandang pertama, diberkati oleh dewa.</p>
      <p>Marie menjadi balu apabila Henri dibunuh pada 1610, memerintah sebagai pemangku raja, dan bertelagah dengan anaknya Louis XIII. Kitaran itu ialah <b>propaganda</b>: alegori dan mitos menghujahkan kesahihannya. Sapuan berus bertenaga Rubens, warna kaya dan pepenjuru berpusar ialah Baroque pada skala penuh.</p>
      <p>Rajah: ${red('gaze')} Henri dipegang oleh potret, dan ${blue('gods')} di atas.</p>`,
    cam: cp('rubens', 3, 4.4), lit: 'rubens.portrait', look: {}, scene: 'rubens',
    fig: "Seorang raja, sebuah potret, dewa-dewa",
  },
  {
    kicker: '3.4', title: "Istana Versailles", sub: "istana Raja Matahari", work: 93,
    body: `
      ${plate(93)}
      <p class="lede">Louis XIV menukar pondok memburu bapanya menjadi salah satu istana terbesar di Eropah dan memindahkan istana ke sana pada ${M.MIRRORS.court}. Louis Le Vau dan kemudian Jules Hardouin-Mansart ialah arkitek, Charles Le Brun mereka dalaman dan André Le Nôtre taman.</p>
      <p>Segala-galanya terletak pada satu paksi: dari bandar, melalui halaman ke bilik tidur raja di tengah, keluar merentasi taman ke Grand Canal berbentuk salib dan matahari terbenam. <b>Hall of Mirrors</b> (${M.MIRRORS.built}), kira-kira ${M.MIRRORS.m} m panjang, meletakkan ${M.MIRRORS.arches} tingkap bertentangan ${M.MIRRORS.arches} gerbang berisi ${M.MIRRORS.mirrors} cermin, pada masa cermin ialah kemewahan yang mahal; siling Le Brun meraikan pemerintahan raja. Taman mengenakan geometri pada alam.</p>
      <p>Versailles ialah <b>absolutisme</b> yang dizahirkan: golongan bangsawan disimpan di istana di bawah pengawasan raja, Apollo dan matahari sebagai lambangnya. Ia disalin di seluruh Eropah.</p>
      <p>Rajah: istana pada ${red('axis')}-nya, matahari bergerak di sepanjangnya dari bandar ke ${blue("Terusan Besar")}.</p>`,
    cam: { target: [ST.versailles - 6, 0.5, 0], az: 0, el: 52, dist: 76 }, lit: 'versailles.axis', look: {}, scene: 'versailles',
    fig: "Segala-galanya pada satu paksi",
  },
  {
    kicker: '3.4', title: "Virgin of Guadalupe", sub: "imej Maria dari Mexico", work: 95,
    body: `
      ${plate(95)}
      <p class="lede">Salinan, dalam minyak dan mutiara bertatah (<b>enconchado</b>), Virgin of Guadalupe, imej yang dihormati di basilikanya di Tepeyac, di luar Mexico City.</p>
      <p>Menurut tradisi, pada 1531 Perawan Maria menampakkan diri kepada seorang mualaf Orang Asli, Juan Diego, di bukit Tepeyac dan meminta sebuah gereja; apabila uskup mahukan bukti, mawar jatuh dari jubah Juan Diego, yang membawa imejnya. Di sini dia berdiri dalam <b>mandorla</b> sinar di atas bulan sabit yang dipegang oleh seorang malaikat, dengan penampakan di empat sudut.</p>
      <p>Tepeyac telah menjadi tapak suci sebelum penaklukan, dan imej itu menggabungkan kebaktian Orang Asli dan Sepanyol. Menjelang abad ketujuh belas, Guadalupe ialah simbol identiti kelahiran Mexico (criollo); dia menjadi santo pelindung Mexico.</p>
      <p>Rajah: ${red('mandorla')} dan sinarnya, dan ${blue('apparitions')} menyala di sudut.</p>`,
    cam: cp('guadalupe', 3, 4.2), lit: 'guadalupe.mandorla', look: {}, scene: 'guadalupe',
    fig: "Mandorla dan empat adegan",
  },
  {
    kicker: '3.4', title: "Orang Sepanyol dan Orang India Menghasilkan Seorang Mestizo", sub: "lukisan casta", work: 97,
    body: `
      ${plate(97)}
      <p class="lede">Daripada siri awal <b>lukisan casta</b>, dikaitkan dengan Juan Rodríguez Juárez dari Mexico City. Setiap kanvas menunjukkan sebuah keluarga: bapa dan ibu daripada asal usul berbeza dan anak mereka, dengan inskripsi yang menamakan kategori anak itu.</p>
      <p>Di sini bapa Sepanyol berpakaian Eropah dan ibu Orang Asli dengan huipil bersulam memandang anak mereka, seorang <b>mestizo</b>, yang dipegang oleh pelayan muda. Keluarga itu diidealkan: berpakaian baik, tenang, penyayang.</p>
      <p>Lukisan casta mencerminkan <b>sistema de castas</b>, idea kolonial yang meletakkan orang mengikut keturunan, dan sering dibuat untuk pemerhati Sepanyol dan Eropah yang ingin tahu tentang New Spain. Ia menggambarkan percampuran sebagai teratur dan, sering kali, keturunan Sepanyol di atas: cara melihat yang membantu membentuk idea moden tentang kaum.</p>
      <p>Rajah: ${red("segi tiga keluarga")}, dan ${blue('label')} yang menamakan campuran itu.</p>`,
    cam: cp('casta', 3.4, 2.8), lit: 'casta.family', look: {}, scene: 'casta',
    fig: "Sebuah keluarga, dan labelnya",
  },
  {
    kicker: '3.4', title: "Tête à Tête, daripada Marriage à la Mode", sub: "satira Hogarth dalam enam adegan", work: 98,
    body: `
      ${plate(98)}
      <p class="lede">Yang kedua daripada ${M.HOGARTH.series} lukisan oleh William Hogarth yang menceritakan kisah perkahwinan yang diatur antara anak seorang earl yang miskin dan bangga dan anak perempuan seorang saudagar kaya: gelarannya untuk wangnya.</p>
      <p>Pagi selepas malam bermain kad, suami muda terkulai di kerusi, topi wanita di dalam poketnya dihidu anjing; isterinya meregangkan badan, memandang ke tempat lain. Seorang pengurus pergi dengan setumpuk bil yang belum dibayar, tangan terangkat putus asa. Kerusi terbalik, pedang patah dan bilik yang bersepah menceritakan yang selebihnya.</p>
      <p>Hogarth meminta siri itu diukir dan menjual cetakannya dari ${M.HOGARTH.prints}, sampai kepada orang ramai kelas pertengahan yang luas. Ia satira moral, kisah moden diceritakan dalam gambar untuk dibaca butir demi butir.</p>
      <p>Rajah: siri adegan demi adegan, kemudian yang kedua ke hadapan, ${red('gazes')} pasangan itu berpaling daripada satu sama lain dan ${blue('steward')}.</p>`,
    cam: { target: [ST.hogarth, 2.2, 0], az: 0, el: 10, dist: 26 }, lit: 'hogarth.tete', look: {}, scene: 'hogarth',
    fig: "Enam adegan, yang kedua",
  },

  // ---------------- 3.5 Theories and interpretations ----------------
  {
    kicker: '3.5', title: "Potret Arnolfini", sub: "lukisan yang sentiasa berubah maknanya", work: 68,
    body: `
      ${plate(68)}
      <p class="lede">Seorang saudagar Itali yang tinggal di Bruges, Giovanni Arnolfini, dan isterinya, dalam sebuah bilik yang dilukis dengan <b>minyak</b> oleh Jan van Eyck; di atas cermin dia menulis “Johannes de eyck fuit hic 1434” (“Jan van Eyck ada di sini 1434”).</p>
      <p>Setiap permukaan dilukis dengan tepat: bulu, tembaga kuning, buah oren di tingkap (barang import yang mahal), seekor anjing kecil. Cermin cembung memantulkan pasangan itu dari belakang dan dua figura di ambang pintu, salah seorangnya mungkin pelukis itu sendiri. Perspektifnya dibina dengan mata: garis-garisnya bertemu di beberapa titik, bukan satu.</p>
      <p>Tafsiran telah berubah. Erwin Panofsky membacanya pada 1934 sebagai rekod perkahwinan, dengan van Eyck sebagai saksi dan objek sebagai simbol tersembunyi (lilin tunggal, anjing sebagai lambang kesetiaan). Sarjana kemudian berhujah bahawa ia menunjukkan pertunangan, atau pameran kekayaan dan kedudukan; seorang mencadangkan ia peringatan, kerana isteri Arnolfini yang terdahulu telah meninggal. Bukti (dokumen tentang subjek lukisan, teknik lukisan itu) terus membuka semula persoalan ini.</p>
      <p>Rajah: ${red('orthogonals')} yang bertemu di beberapa titik, dan ${blue('mirror')} yang menunjukkan dua saksi di tempat penonton berdiri.</p>`,
    cam: { target: [ST.arnolfini, 1.8, 0.4], az: 30, el: 12, dist: 20 }, lit: 'arnolfini.perspective', look: {}, scene: 'arnolfini',
    fig: "Sebuah cermin, dua saksi",
  },
  {
    kicker: '3.5', title: "Muka hadapan Codex Mendoza", sub: "Penubuhan Tenochtitlan, untuk seorang raja Sepanyol", work: 81,
    body: `
      ${plate(81)}
      <p class="lede">Codex Mendoza dibuat di Mexico City sekitar 1541–1542, di bawah naib raja Antonio de Mendoza, untuk menerangkan empayar Mexica (Aztec) kepada raja Sepanyol. Pelukis Orang Asli menghasilkan imej-imejnya; ulasan dalam bahasa Sepanyol ditambah kemudian.</p>
      <p>Halaman pertama menunjukkan penubuhan <b>Tenochtitlan</b> pada ${M.MENDOZA.founded}: seekor helang di atas kaktus nopal yang tumbuh dari batu, tanda yang dijanjikan oleh dewa Huitzilopochtli. Saluran air membahagikan bandar kepada empat bahagian; ${M.MENDOZA.founders} pengasas, diketuai oleh Tenoch, duduk di antara gelagah. Di bawah, penaklukan pertama. Sempadan ${M.MENDOZA.years} tanda tahun mengira pemerintahan Tenoch.</p>
      <p>Ia ialah dokumen kolonial, dibuat di bawah pemerintahan Sepanyol untuk pembaca Sepanyol, dalam bahasa bergambar Orang Asli. Kapalnya dirampas oleh lanun upahan Perancis, dan ia berakhir di England, di Perpustakaan Bodleian, Oxford. Para sarjana membacanya sebagai rekod sejarah Mexica dan sebagai karya yang dibentuk oleh penaklukan yang menugaskannya. Helang di atas kaktus terdapat pada bendera Mexico hari ini.</p>
      <p>Rajah: helang di atas kaktus, ${blue('canals')}, dan ${red("tanda tahun")} yang dikira di sekeliling sempadan.</p>`,
    cam: cp('mendoza', 3, 4.2), lit: 'mendoza.years', look: {}, scene: 'mendoza',
    fig: "Seekor helang, sebatang kaktus, tahun-tahun",
  },
];

// a whole work's plate: its caption and its date and medium
const W = n => work(n);
const wp = n => ({ text: `${W(n).title}. ${[W(n).artist, W(n).place, W(n).culture].filter(Boolean).join('. ')}. ${W(n).date}. ${W(n).medium}.`, facts: () => [['date', W(n).date], ['medium', W(n).medium]] });
const sceneWork = Object.fromEntries(PAGES.filter(p => p.work).map(p => [p.scene, p.work]));
// a part's plate: one sentence, and the work's date as its fact
const P = (key, text, facts) => [key, { text, facts: facts || (() => [['date', W(sceneWork[key.split('.')[0]]).date]]) }];

export const PLATES = {
  ...Object.fromEntries(Object.keys(M.SITE).map(n => [`w${n}`, wp(+n)])),
  ...Object.fromEntries([
    P('catacomb.galleries', "Lorong-lorong yang digali dalam tuf gunung berapi yang lembut, di luar tembok Rom; si mati dibaringkan dalam loculi, ceruk berbentuk para yang ditutup dengan jubin atau marmar."),
    P('catacomb.cubiculum', "Sebuah cubiculum: bilik pengebumian keluarga yang kecil, dindingnya dilukis dengan fresko (orant, Gembala Baik)."),
    P('chartres.nave', `Nave: arked, triforium dan clerestory di bawah kubah rusuk tajam setinggi kira-kira ${M.CHARTRES.vault} m.`, () => [['vault', `kira-kira ${M.CHARTRES.vault} m`], ['rebuilt', `${M.CHARTRES.fire}–${M.CHARTRES.done}`]]),
    P('chartres.aisles', "Lorong sisi: ruang berkubah yang lebih rendah, dindingnya yang luar dibuka menjadi kaca berwarna."),
    P('chartres.buttress', "Sokongan terbang: separuh gerbang di luar dinding yang menyalurkan tujahan keluar kubah ke tiang berat, supaya dinding boleh nipis dan penuh dengan kaca."),
    P('arena.chapel', `Kapel Arena: kotak bata biasa yang dibina untuk Enrico Scrovegni, ditahbiskan pada ${M.ARENA.consecrated}.`),
    P('arena.vault', "Kubah silinder, dicat biru tua dan bertaburan bintang emas: syurga di atas naratif."),
    P('arena.tiers', `${M.ARENA.tiers} peringkat fresko: Joachim dan Anna, Perawan Maria, kehidupan dan Sengsara Kristus; Kebajikan dan Kejahatan dalam grisaille di bawah.`),
    P('arena.lamentation', "Ratapan: pelayat mengelilingi Kristus yang mati, permatang berbatu yang melandai ke kepalanya, malaikat berdukacita di langit."),
    P('haggadah.haggadah', `Miniatur satu halaman penuh dalam ${M.HAGGADAH.cells} adegan pada daun emas yang digilap dan diukir.`, () => [['miniatures', `${M.HAGGADAH.pages} halaman penuh`], ['date', W(64).date]]),
    P('haggadah.order', "Susunan bacaan: dari kanan ke kiri, baris atas kemudian bawah, seperti bahasa Ibrani dibaca."),
    P('alhambra.court', `Halaman Singa: ${M.LIONS.columns} tiang marmar yang langsing menyokong arked stuko berukir.`, () => [['columns', `${M.LIONS.columns}`]]),
    P('alhambra.fountain', `Air pancut: kolam di atas ${M.LIONS.lions} singa marmar di tengah halaman.`, () => [['lions', `${M.LIONS.lions}`]]),
    P('alhambra.channels', `${M.LIONS.channels} saluran membawa air dari air pancut ke dewan-dewan: empat sungai Firdaus.`),
    P('merode.center', "Panel tengah: Pemberitahuan Malaikat dalam bilik kelas pertengahan Flemish, bunga lili di atas meja, lilin yang baru dipadamkan."),
    P('merode.rays', "Sinar cahaya dari tingkap, dan di atasnya seorang bayi Kristus kecil membawa salib."),
    P('merode.wings', "Sayap: para penderma melutut di pintu (kiri), Yusuf membuat perangkap tikus di bengkelnya (kanan)."),
    ['lippi.lippi', wp(71)],
    P('lippi.window', "Tingkap: bingkai dalam bingkai, terbuka ke arah landskap yang jauh."),
    P('lippi.gaze', "Seorang malaikat tersengih keluar dari gambar kepada penonton, menarik kita masuk."),
    ['venus.panel', wp(72)],
    P('venus.venus', "Venus Pudica: pose sopan jenis patung purba, badan dipanjangkan, pinggul dan bahu condong."),
    P('venus.winds', "Zephyr dan angin perempuan meniup Venus ke pantai, bunga ros berguguran di sekeliling mereka."),
    P('sistine.chapel', "Kapel paus, dibina untuk Sixtus IV; dinding sisinya dilukis oleh pelukis terdahulu."),
    P('sistine.judgment', `Penghakiman Terakhir pada dinding mezbah, ${M.SISTINE.judgment[0]}–${M.SISTINE.judgment[1]}, untuk Paul III.`, () => [['painted', `${M.SISTINE.judgment[0]}–${M.SISTINE.judgment[1]}`]]),
    P('sistine.ceiling', `${M.SISTINE.scenes} adegan daripada Kejadian di tengah siling, dilukis ${M.SISTINE.ceiling[0]}–${M.SISTINE.ceiling[1]}, dari pintu ke arah mezbah.`, s => { const u = M.U(s, 'sistine'), k = Math.min(8, Math.floor(9 * Math.max(0, (u - 0.05) / 0.72))); return [['painting', M.GENESIS9[8 - k]]]; }),
    P('sistine.seers', `${M.SISTINE.prophets} nabi dan ${M.SISTINE.sibyls} sibil di tepi, antaranya Sibil Delphi.`),
    ['pontormo.pontormo', wp(78)],
    P('pontormo.christ', "Kristus yang mati, diangkat secara condong oleh dua pemuda: tiada salib, tiada makam."),
    P('pontormo.void', "Pusat yang kosong: figura-figura mengelilingi ruang tempat mata menjangka sebuah subjek."),
    P('cranach.print', "Cetakan: Hukum di satu sisi pokok, Rahmat di sisi lain, ayat Bible bahasa Jerman di bawah dalam cetakan letterpress."),
    P('cranach.block', "Blok kayu: garisan dibiarkan timbul secara relief, selebihnya dipotong; didakwat dan ditekan, ia mencetak banyak salinan."),
    P('gesu.nave', "Satu nave lebar tanpa lorong sisi: semua orang nampak mezbah dan dengar pendakwah."),
    P('gesu.walls', `Pelan salib Latin oleh Vignola, ${M.GESU.plan}: nave, transept pendek, apsis.`),
    P('gesu.chapels', `Kapel sisi sebagai ganti lorong sisi, ${M.GESU.chapels} di setiap sisi.`),
    P('gesu.dome', "Kubah di atas persilangan, menerangi mezbah."),
    P('gesu.facade', "Fasad Della Porta: dua tingkat disambung dengan gulungan, contoh bagi gereja Reformasi Tandingan."),
    P('gesu.ceiling', `Kemenangan Nama Yesus karya Gaulli, ${M.GESU.ceiling}: figura lukisan dan stuko melimpah melepasi bingkai.`),
    ['bruegel.bruegel', wp(83)],
    P('bruegel.hunters', "Para pemburu dan anjing mereka, berjalan pulang dengan seekor musang, menuruni pepenjuru ke dalam lembah."),
    P('bruegel.skaters', "Peluncur ais di atas kolam beku: kehidupan musim sejuk kampung di bawah."),
    P('sancarlo.plan', "Pelan: dua segi tiga sama sisi yang berkongsi tapak menjana bentuk bujur."),
    P('sancarlo.dome', "Kubah bujur, petak cekungnya berbentuk salib, oktagon dan heksagon yang mengecil ke arah lentera."),
    P('sancarlo.facade', "Fasad: cekung, cembung, cekung, dinding itu sendiri bergerak."),
    P('teresa.teresa', "Santa Teresa pengsan di atas awan, malaikat yang tersenyum memegang anak panah emas: marmar putih."),
    P('teresa.light', "Cahaya dari tingkap tersembunyi di atas, disambut oleh sinar gangsa bersepuh emas."),
    P('teresa.cornaro', "Keluarga Cornaro dalam peti teater pada dinding sisi, memerhati."),
    ['meninas.meninas', wp(91)],
    P('meninas.vp', "Ortogonal bilik bertemu di ambang pintu yang terang."),
    P('meninas.mirror', "Cermin memantulkan Raja Philip IV dan Permaisuri Mariana, yang pasti berdiri di tempat penonton berdiri."),
    ['vermeer.vermeer', wp(92)],
    P('vermeer.judgment', "Penghakiman Terakhir pada dinding di belakangnya: Kristus menimbang jiwa."),
    P('vermeer.balance', "Neraca: kosong, dipegang mendatar, pada garis menegak tengah di bawah Kristus yang menghakimi."),
    P('ruysch.fruit', "Buah dan bijirin di lantai hutan: ranum, hampir reput."),
    P('ruysch.insects', "Serangga dan seekor rama-rama dilukis dengan ketepatan ahli naturalis; masa berlalu."),
    P('sabina.colonnade', `${M.SABINA.columns} tiang Corinthian beralur yang digunakan semula daripada bangunan lama (spolia).`, () => [['columns', `${M.SABINA.columns}`]]),
    P('sabina.nave', "Dinding nave dan tingkap clerestory, menerangi nave dari atas."),
    P('sabina.aisles', "Lorong sisi, lebih rendah daripada nave, bata biasa di luar."),
    P('sabina.apse', "Apsis di hujung paksi, tempat mezbah berdiri."),
    P('sabina.roof', "Bumbung kasau kayu di atas nave."),
    P('genesis.page', "Sehelai velum ungu: teks Yunani dalam perak di atas, lukisan di bawah."),
    P('genesis.nymph', "Seorang peri yang berbaring melambangkan mata air: konvensyen klasik dalam sebuah kitab Kristian."),
    P('genesis.rebecca', "Naratif berterusan: Ribka muncul lebih daripada sekali dalam satu gambar semasa dia bergerak sepanjang laluannya."),
    P('hagia.arches', "Empat tiang penyokong dan empat gerbang besar: segi empat sama, tapak yang mesti ditutup oleh kubah."),
    P('hagia.pendentives', "Pendentif: empat segi tiga melengkung daripada satu sfera yang mengubah segi empat sama menjadi bulatan tempat kubah terletak."),
    P('hagia.dome', `Kubah, kira-kira ${M.HAGIA.d} m lebarnya, pada gelang ${M.HAGIA.windows} tingkap; dibina semula selepas runtuh pada ${M.HAGIA.fell}.`, () => [['diameter', `kira-kira ${M.HAGIA.d} m`], ['windows', `${M.HAGIA.windows}`]]),
    P('hagia.halfdomes', "Separuh kubah di timur dan barat, meregangkan segi empat sama berkubah menjadi nave yang panjang."),
    P('hagia.minarets', `Menara ditambah selepas penaklukan Uthmaniyyah pada ${M.HAGIA.mosque}, apabila gereja itu menjadi masjid.`),
    P('cordoba.arches', "Dua tingkat gerbang, ladam kuda di bawah dan bulat di atas, voussoir berselang-seli antara bata merah dan batu putih."),
    P('cordoba.columns', `Grid tiang, kebanyakannya digunakan semula daripada bangunan Rom dan Visigoth; ${M.CORDOBA.columns} masih berdiri hari ini.`, () => [['columns', `${M.CORDOBA.columns}`], ['begun', `${M.CORDOBA.begun}`]]),
    P('cordoba.court', "Halaman Limau Manis: halaman bertembok yang ditanam pokok, untuk berwuduk sebelum bersembahyang."),
    P('cordoba.mihrab', "Mihrab: ceruk pada dinding kiblat, ditambah pada zaman al-Hakam II dengan mozek Byzantine."),
    P('david.david', `David karya Donatello dalam contrapposto: pinggul dan bahu condong bertentangan. Gangsa, ${M.DAVID.cm} cm.`, () => [['height', `${M.DAVID.cm} cm`], ['date', W(69).date]]),
    P('david.goliath', "Kepala Goliath yang terpenggal di bawah kaki David, sebelah sayap topi keledarnya menyentuh kaki David."),
    P('rucellai.facade', "Fasad: batu licin dengan sambungan yang digores, tingkap gerbang berpasangan, kornis berat."),
    P('rucellai.orders', "Pilaster disusun mengikut tertib, Tuscan di bawah, kepala tiang rekaan Alberti sendiri di tengah, Corinthian di atas, seperti pada Colosseum."),
    P('rucellai.colosseum', "Arked bertingkat Colosseum, model purba bagi fasad Alberti."),
    P('durer.figures', "Adam dan Hawa dalam contrapposto, tubuh mereka dibina berdasarkan perkadaran unggul."),
    P('durer.grid', "Garis perkadaran: badan disusun mengikut nisbah yang dikaji Dürer daripada sumber purba dan Itali."),
    P('durer.humours', "Kucing, arnab, rusa besar dan lembu: empat humor, seimbang sehingga Kejatuhan."),
    P('selim.piers', `${M.SELIM.piers} tiang penyokong dalam bentuk oktagon menyokong kubah; ruang di bawah terbuka ke semua arah.`),
    P('selim.dome', `Kubah, ${M.SELIM.d} m lebarnya: jawapan Sinan kepada Hagia Sophia.`, () => [['diameter', `${M.SELIM.d} m`]]),
    P('selim.platform', "Pelantar muazin di bawah tengah kubah."),
    P('selim.court', "Halaman dalam: serambi berkubah kecil mengelilingi sebuah air pancut untuk berwuduk."),
    P('selim.minarets', `${M.SELIM.minarets} menara langsing, kira-kira ${M.SELIM.mh} m tingginya, masing-masing dengan tiga balkoni.`, () => [['height', `kira-kira ${M.SELIM.mh} m`]]),
    P('angel.source', "Manual latihan ketenteraan Eropah yang bercetak membekalkan pose-posenya."),
    P('angel.angel', "Asiel Timor Dei, “takut akan Tuhan”: seorang malaikat berpakaian seperti bangsawan Sepanyol."),
    P('angel.arquebus', "Arquebus, senapang sumbu: askar syurga bersenjata seperti askar raja."),
    P('vitale.ambulatory', "Ambulatori dan galeri yang membalut teras oktagon."),
    P('vitale.core', "Teras: lapan tiang penyokong menyokong kubah pada dram, diterangi dari atas."),
    P('vitale.mosaics', "Justinian dengan roti dan Theodora dengan wain: mozek yang berhadapan merentasi apsis."),
    P('vitale.narthex', "Narthex, beranda masuk, diletakkan pada sudut terhadap paksi gereja."),
    P('fibulae.fibulae', "Sepasang fibula bergelung: perak sepuh emas dan filigri, dipakai untuk mengancing pakaian."),
    P('fibulae.garnets', "Garnet dalam sel: cloisonné."),
    P('lindisfarne.interlace', "Jalinan: reben, burung dan anjing yang bersimpul di atas dan di bawah satu sama lain."),
    P('lindisfarne.cross', "Salib diletakkan di atas permaidani jalinan.", () => [['leaves', `${M.LINDIS.leaves}`], ['date', W(55).date]]),
    ['pyxis.pyxis', wp(57)],
    P('pyxis.inscription', "Tulisan Arab mengelilingi penutup, memberkati al-Mughira."),
    P('pyxis.medallions', "Empat medalion lapan cuping dengan adegan istana, singa dan pemburu helang."),
    P('bayeux.strip', `Bulu biri-biri disulam pada linen, kira-kira ${M.BAYEUX.m} m panjang dan ${M.BAYEUX.cm} cm tinggi.`, () => [['length', `${M.BAYEUX.m} m`], ['height', `${M.BAYEUX.cm} cm`]]),
    P('bayeux.borders', "Sempadan: haiwan dan fabel, dan dalam pertempuran, si mati."),
    P('bayeux.scenes', "Adegan daripada penaklukan, antaranya Jamuan Pertama dan Serangan Berkuda."),
    P('pazzi.hall', "Dewan: pusat segi empat sama di bawah kubah, lengan berkubah silinder di kedua-dua sisi."),
    P('pazzi.pilasters', "Pietra serena kelabu menandakan geometri pada plaster putih."),
    P('pazzi.roundels', "Roundel terakota berkaca oleh Luca della Robbia."),
    P('pazzi.dome', "Kubah berrusuk pada pendentif di atas segi empat sama."),
    ['athens.athens', wp(76)],
    P('athens.vp', "Perspektif satu titik: setiap ortogonal bertemu di antara Plato dan Aristotle."),
    P('athens.gestures', "Plato menunjuk ke atas kepada yang unggul; Aristotle meletakkan tangannya mendatar di atas dunia."),
    ['urbino.urbino', wp(80)],
    P('urbino.room', "Dua orang dayang di cassone, peti perkahwinan, di bilik sebelah sana."),
    P('urbino.pose', "Pepenjuru panjang badan yang berbaring; pandangannya lurus ke arah penonton."),
    ['matthew.matthew', wp(85)],
    P('matthew.christ', "Kristus, separuh tersembunyi di belakang Petrus, menunjuk; tangannya mengingatkan kepada tangan Adam pada siling Sistine."),
    P('matthew.light', "Seberkas cahaya dari kanan atas, arah tingkap kapel: tenebrisme."),
    P('rembrandt.plate', "Plat tembaga yang disaluti lapisan tahan asid."),
    P('rembrandt.lines', "Garisan dilukis dengan jarum menerusi lapisan itu, bebas seperti dengan pen."),
    P('rembrandt.acid', "Rendaman asid hanya memakan tembaga di tempat jarum mendedahkannya."),
    P('rembrandt.print', "Cetakan: didakwat, dilap, ditekan pada kertas lembap, imej terbalik."),
    P('biombo.screen', "Sebuah biombo: Pengepungan Belgrade di hadapan, pemburuan di belakang, bertatah mutiara."),
    ['theotokos.icon', wp(54)],
    P('theotokos.gazes', "Para malaikat memandang ke atas kepada tangan Tuhan."),
    P('theotokos.mary', "Maria memandang ke tepi, bukan kepada bayi dan bukan kepada kita."),
    P('conques.church', "Pelan ziarah: lorong sisi, transept dan ambulatori mengelilingi apsis."),
    P('conques.chapels', "Kapel memancar dari ambulatori, masing-masing dengan mezbah."),
    P('conques.reliquary', "Peti relikuari Sainte Foy: emas dan perak di atas teras kayu, bertatah permata."),
    P('conques.path', "Laluan penziarah: naik satu lorong, mengelilingi ambulatori, turun lorong yang satu lagi."),
    P('bible.dedication', "Halaman persembahan: Blanche of Castile dan Louis IX yang muda bersemayam di atas, seorang paderi dan seorang jurutulis mengerjakan buku itu di bawah."),
    P('bible.page', "Halaman Bible moralisée: roundel di atas emas dengan teks pendek di sebelahnya."),
    P('bible.bible', "Roundel atas bagi setiap pasangan: adegan dari Bible."),
    P('bible.moral', "Roundel bawah: pengajaran moral atau teologi adegan itu."),
    P('rottgen.mary', "Maria, duduk, wajahnya berkerut kerana duka."),
    P('rottgen.christ', `Kristus yang mati, mengecut dan kaku, luka membengkak dengan darah. Kayu bercat, kira-kira ${M.ROTTGEN.cm} cm.`, () => [['height', `kira-kira ${M.ROTTGEN.cm} cm`]]),
    ['supper.supper', wp(73)],
    P('supper.groups', `Para rasul dalam ${M.SUPPER.groups} kumpulan ${M.SUPPER.per}, tersentak mendengar berita pengkhianatan.`),
    P('supper.vp', "Setiap ortogonal bertemu di kepala Kristus: titik lenyap.", () => [['size', `kira-kira ${M.SUPPER.h} × ${M.SUPPER.w} cm`]]),
    P('isenheim.shrine', "Altar berukir: Santo Anthony di antara Santo Augustine dan Jerome."),
    P('isenheim.first', "Bukaan pertama: Annunciation, konsert malaikat dan Nativity, Kebangkitan."),
    P('isenheim.closed', "Tertutup: Penyaliban, tubuh Kristus dipenuhi kudis seperti pesakit."),
    ['rubens.rubens', wp(86)],
    P('rubens.gods', "Jupiter dan Juno di atas, memberkati perkahwinan itu."),
    P('rubens.portrait', "Potret Marie de’ Medici, dipegang oleh Cupid dan Hymen."),
    P('versailles.palace', `Istana, Hall of Mirrors-nya (${M.MIRRORS.built}) kira-kira ${M.MIRRORS.m} m panjang.`, () => [['arches', `${M.MIRRORS.arches}`], ['mirrors', `${M.MIRRORS.mirrors}`]]),
    P('versailles.canal', "Grand Canal, salib air di hujung paksi."),
    P('versailles.axis', "Satu paksi dari bandar melalui bilik tidur raja ke taman dan matahari terbenam."),
    ['guadalupe.guadalupe', wp(95)],
    P('guadalupe.mandorla', "Mandorla sinar mengelilingi Perawan Maria."),
    P('guadalupe.scenes', "Penampakan kepada Juan Diego di sudut."),
    ['casta.casta', wp(97)],
    P('casta.label', "Inskripsi yang menamakan ibu bapa dan kategori anak."),
    P('casta.family', "Bapa, ibu dan anak: keluarga yang diidealkan."),
    P('hogarth.series', `Siri ${M.HOGARTH.series} lukisan, diukir dan dijual sebagai cetakan dari ${M.HOGARTH.prints}.`),
    P('hogarth.tete', "Pagi selepas itu: suami dan isteri masing-masing memandang ke tempat lain."),
    P('hogarth.steward', "Pengurus pergi dengan bil yang belum dibayar, tangan terangkat putus asa."),
    ['arnolfini.arnolfini', wp(68)],
    P('arnolfini.perspective', "Perspektif mengikut mata: garisan bertemu di beberapa titik."),
    P('arnolfini.mirror', "Cermin cembung yang memantulkan dua figura di ambang pintu, tempat pemerhati berdiri."),
    P('mendoza.page', `Penubuhan Tenochtitlan, ${M.MENDOZA.founded}: seekor helang di atas kaktus.`),
    P('mendoza.canals', "Laluan air yang membahagikan kota kepada empat bahagian."),
    P('mendoza.years', `Sempadan ${M.MENDOZA.years} tanda tahun.`, s => [['counted', `${M.mendozaYears(M.U(s, 'mendoza'))} of ${M.MENDOZA.years}`]]),
  ]),
};
