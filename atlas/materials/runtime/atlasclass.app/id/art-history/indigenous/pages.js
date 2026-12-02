// The chapter, page by page: text on the left (each required work as a plate, our drawing of it, with the CED caption),
// and for the figure on the right the camera, the one lit thing and what is shown. Numbers come from model.js; works,
// dates and media from works.js (the CED's own captions).
import * as M from './model.js';
import { ST } from './world.js';
import { work } from '../works.js';
import { plate } from '../plates.js';

const red = t => `<span style="color:var(--red)">${t}</span>`;
const blue = t => `<span style="color:var(--blue)">${t}</span>`;
const MV = M.MESA, HD = M.HEAD, CU = M.CUSCO, TP = M.TEMPLO, SP = M.SERPENT;

export const PAGES = [
  {
    kicker: "Unit 5", title: "Amerika Pribumi", sub: "1000 SM–1980 M",
    body: `
      <p class="lede">Seni Amerika Pribumi termasuk tradisi tertua di dunia. Akarnya berada di Asia utara, tetapi berkembang sendiri selama ribuan tahun, hingga invasi Eropa yang dimulai pada 1492. Keempat belas karya wajib dalam unit ini membentang dari sebuah kuil di dataran tinggi Peru, yang dimulai sekitar 900 SM, hingga sebuah periuk yang dibuat di Pueblo San Ildefonso pada abad kedua puluh.</p>
      <p>CED mengelompokkannya dalam dua cara. <b>Amerika Kuno</b> adalah seni yang dibuat sebelum 1550 di selatan perbatasan Amerika Serikat–Meksiko sekarang: <b>Mesoamerika</b> (suku Maya, Mexica atau Aztek) dan <b>Andes</b> (Chavín, Inka). <b>Amerika Utara Pribumi</b> adalah seni bangsa-bangsa di utara perbatasan itu, dari zaman kuno hingga kini: Barat Daya, Dataran Luas, Hutan Timur, Pesisir Barat Laut. Di antara semuanya mengalir gagasan bersama: seni yang menyimpan daya hidup dan dimaksudkan untuk dipakai, dikenakan, dan ditarikan, bukan hanya dipandang; kesatuan dengan dunia alam; transformasi syamanik; dan penghargaan tinggi pada bahan hewani seperti bulu dan kulit.</p>
      <p>Gambar menjalankan jam dari ${M.fmtYear(M.MAP.from)} hingga ${M.fmtYear(M.MAP.to)}: setiap karya muncul, ${red('red')}, di lokasinya ketika jam mencapai tahunnya. Karya yang tidak punya lokasi temuan berdiri di kota tempat ia dibuat.</p>
      <table class="data">
        <tr><th>topik</th><th></th><th>karya</th></tr>
        <tr><td>5.1</td><td>Interaksi dalam dan antarbudaya</td><td>154, 155, 161, 163, 165</td></tr>
        <tr><td>5.2</td><td>Bahan, proses, dan teknik</td><td>158, 159, 160, 162, 166</td></tr>
        <tr><td>5.3</td><td>Tujuan dan penonton</td><td>157, 164</td></tr>
        <tr><td>5.4</td><td>Teori dan penafsiran</td><td>153, 156</td></tr>
      </table>
      <p>Unit 5 kira-kira ${M.UNIT.share} dari bagian pilihan ganda.</p>`,
    cam: { target: [ST.map - 2, 0, 1.0], az: 0, el: 68, dist: 86 }, lit: 'w157', look: {}, scene: 'map',
    fig: "Empat belas karya, dua benua",
  },
  {
    kicker: '5.1', title: "Rumah tebing Mesa Verde", sub: "Cliff Palace: sebuah desa yang dibangun di dalam ceruk tebing",
    body: `
      ${plate(154)}
      <p class="lede">Di mesa Colorado barat daya, orang Puebloan Leluhur bertani di puncak-puncaknya selama berabad-abad; sekitar 1200 M banyak yang pindah turun ke ceruk-ceruk dinding ngarai dan membangun desa di sana. Cliff Palace, yang terbesar, memiliki ${MV.rooms} ruangan dan ${MV.kivas} kiva, untuk sekitar ${MV.people} orang.</p>
      <p>Dindingnya terbuat dari balok batu pasir yang dibentuk dengan batu sungai yang lebih keras, disusun dengan mortar dari tanah, air, dan abu, dengan batu pengisi kecil pada sambungan, lalu diplester dengan warna tanah. Ruangan satu hingga empat tingkat menjulang menempel pada bagian belakang ceruk. Di depannya ada <b>kiva</b>: ruangan bundar yang terbenam di tanah dan beratap, dimasuki melalui tangga lewat atap, dipakai untuk upacara dan berkumpul. Sebuah lubang kecil di lantai, <b>sipapu</b>, mengingatkan pada tempat para leluhur muncul ke dunia ini. Penanggalan cincin pohon menempatkan sebagian besar pembangunan antara sekitar 1190 dan 1260.</p>
      <p>Situs ini menjawab lingkungannya. Ceruk menghadap selatan-barat daya: di musim panas tonjolan tebing menaungi ruangan dari matahari yang tinggi, di musim dingin matahari rendah menjangkau ke dalamnya. Dalam beberapa generasi, dalam kekeringan panjang pada akhir 1200-an, orang-orangnya pergi dan pindah ke selatan; suku Hopi, Zuni, dan Pueblo Rio Grande menganggap mereka sebagai leluhur. Itulah sebabnya nama lama, <i>Anasazi</i>, kata Navajo, digantikan oleh <b>Puebloan Leluhur</b>. Para peternak menemukan Cliff Palace pada 1888; tempat ini menjadi taman nasional pada 1906.</p>
      <p>Dalam ujian: arsitektur yang dibentuk oleh lingkungannya, fungsi ritual kiva, dan kesinambungan dengan bangsa Pueblo yang masih hidup. Gambar menjalankan satu tahun pada tengah hari: ${red('sun')} mencapai ruangan di musim dingin dan terhalang tonjolan tebing di musim panas; ${blue('blue')}, kiva.</p>`,
    cam: { target: [ST.mesa, 1.6, 0], az: 16, el: 14, dist: 34 }, lit: 'sun', look: {}, scene: 'mesa',
    fig: "Matahari musim dingin, naungan musim panas",
  },
  {
    kicker: '5.1', title: "Yaxchilán", sub: "kota Maya di Usumacinta, dan penglihatan seorang ratu",
    body: `
      ${plate(155)}
      <p class="lede">Yaxchilán berdiri di sebuah lekukan Sungai Usumacinta, di perbatasan Meksiko dan Guatemala sekarang. Para penguasanya membangun kuil di teras-teras yang menanjak dari sungai dan mencatat perbuatan mereka pada batu berukir.</p>
      <p><b>Struktur 23</b> dibangun oleh raja Itzamnaaj Bahlam III (Perisai Jaguar Agung; buku-buku lama menyebutnya Perisai Jaguar II) untuk istri utamanya, <b>Lady K’ab’al Xook</b>, dan ditahbiskan pada ${M.YAX.dedicated}: sering disebut kuil Maya pertama yang dibuat untuk seorang perempuan. Di atas tiga pintunya terletak Ambang ${M.YAX.lintels.join(', ')}, balok batu kapur yang diukir pada <b>sisi bawah</b>, terlihat dengan menengadah saat melewati di bawahnya. Pada Ambang 24 ia menarik tali berduri menembus lidahnya, ritus <b>penumpahan darah</b>, sementara sang raja memegang obor. Pada Ambang 25 seekor <b>ular penglihatan</b> menjulang dari mangkuk kertas berdarah, dan seorang prajurit muncul dari rahangnya: pendiri dinasti, atau sang raja sendiri, para sarjana berbeda pendapat. Teks utamanya diukir dalam bayangan cermin. Kedua ambang ini berada di British Museum sejak Alfred Maudslay memindahkannya pada 1882.</p>
      <p>Kemudian, Bird Jaguar IV (berkuasa 752–768) membangun Struktur 33, kuil dengan <b>jambul atap</b> yang tinggi dan tangga hieroglif, tinggi di atas sungai. Glif pada ambang-ambang itu, dibaca dengan karya Tatiana Proskouriakoff pada awal 1960-an, menunjukkan bahwa prasasti Maya mencatat sejarah: penguasa, tanggal, istri, dan perang.</p>
      <p>Dalam ujian: seni yang memuliakan seorang penguasa dan garis keturunannya, ritual dan penglihatan syamanik, dan peran perempuan bangsawan. Gambar mengangkat Ambang 25 dari Struktur 23 dan memutarnya untuk memperlihatkan sisi yang terukir; ${red('red')} ambang-ambang itu, ${blue('blue')} sungai.</p>`,
    cam: { target: [ST.yax, 1.6, 0.6], az: 18, el: 16, dist: 27 }, lit: 'lintels', look: {}, scene: 'yax',
    fig: "Ambang 25, diukir di bawah",
  },
  {
    kicker: '5.1', title: "Kota Machu Picchu", sub: "kediaman kerajaan Inka di punggung bukit, dibangun menyatu dengan gunung",
    body: `
      ${plate(161)}
      <p class="lede">Machu Picchu berdiri di punggung bukit sekitar ${M.MACHU.alt.toLocaleString('en-US')} m di atas permukaan laut, di antara puncak Machu Picchu dan Huayna Picchu, di atas tikungan Sungai Urubamba. Dibangun sekitar 1450, kemungkinan sebagai kediaman kerajaan penguasa Inka, Pachacuti.</p>
      <p>Para pembangun memakai granit dari punggung bukit itu sendiri. Kuil dan ruangan kerajaan berupa <b>ashlar</b> halus, balok potong yang dipasang tanpa mortar; rumah dan lumbung berupa batu lapangan yang lebih kasar dalam tanah liat. Bangunan mengikuti batuan: <b>Torreón</b>, menara melengkung yang dibangun di atas singkapan berukir, memiliki jendela tempat matahari terbit pada titik balik Juni, dan <b>Intihuatana</b> adalah batuan dasar yang dipahat menjadi batu bertangga. Seni Andes, kata CED, memahat alam itu sendiri dan menyesuaikan arsitektur dengan tanah.</p>
      <p>Lereng curam ditahan oleh <b>teras</b> untuk bertani dan untuk kestabilan. Di balik setiap dinding penahan terdapat timbunan berlapis, batu besar di dasar, lalu kerikil, pasir, dan tanah lapisan atas, sehingga hujan deras mengalir ke bawah tanah dan tidak menghanyutkan gunung. Para insinyur yang mempelajari situs ini, Kenneth Wright dan Alfredo Valencia Zegarra, memperkirakan bahwa hingga ${M.MACHU.under}% upaya para pembangun berada di bawah tanah.</p>
      <p>Orang Spanyol tidak pernah menemukannya. Hiram Bingham dibawa ke sana oleh petani setempat pada 1911, dan keluarga-keluarga tinggal serta bertani di teras-terasnya. Gambar membelah satu teras: ${red('red')} lapisan-lapisannya, ${blue('blue')} hujan yang mengalir melaluinya.</p>`,
    cam: { target: [ST.machu, 3.0, -1.6], az: 34, el: 20, dist: 38 }, lit: 'fill', look: {}, scene: 'machu',
    fig: "Sebuah teras, dibelah",
  },
  {
    kicker: '5.1', title: "Tas selempang manik", sub: "Manik-manik Lenape: bentuk lama dalam bahan baru",
    body: `
      ${plate(163)}
      <p class="lede">Sebuah tas dengan tali lebar, dikenakan di satu bahu dan menyilang di badan sehingga kantongnya menggantung di pinggul. Tas ini, kini di National Museum of the American Indian, berasal dari suku Lenape (Delaware), sekitar 1850: kulit hewan yang ditutupi manik-manik kaca, dengan kain katun, pita sutra, benang wol, dan kerucut logam.</p>
      <p>Bentuknya kemungkinan mengikuti kantong peluru dan tas amunisi prajurit Eropa, dan <b>manik-manik biji kaca</b>-nya datang lewat perdagangan dari Eropa. Sebelum itu, seniman Hutan Timur menghias kulit dengan duri landak yang diwarnai; manik-manik, lebih cerah dan lebih mudah dikerjakan, menggantikannya, dan motif lama berpindah ke bahan baru. Inilah poin CED bahwa bahan impor seperti manik-manik kaca kini dianggap tradisional: “tidak ada seni Pribumi Amerika yang tunggal, abadi, dan asli.”</p>
      <p>Perempuan membuat tas bandolier; laki-laki memakainya, pada upacara dan sebagai tanda status. Motif bunga dan pita sulamnya memperlihatkan tekstil Eropa yang diserap ke dalam bentuk Pribumi. Pada 1850 suku Lenape telah dipaksa meninggalkan tanah air mereka di sepanjang Sungai Delaware, ke barat melalui Ohio, Indiana, dan Kansas hingga Oklahoma, dengan kelompok lain di Wisconsin dan Ontario: tas ini terbuat dari bahan baru oleh sebuah bangsa di tempat-tempat baru, yang bertahan pada praktik lama.</p>
      <p>Gambar: ${red('bag')} pada pemakai yang berputar, dan ${blue('beads')} yang dijahitkan padanya, satu per satu.</p>`,
    cam: { target: [ST.bag, 1.5, 0], az: 12, el: 8, dist: 10 }, lit: 'bag', look: {}, scene: 'bag',
    fig: "Dikenakan menyilang di badan",
  },
  {
    kicker: '5.1', title: "Kulit rusa wapiti berlukis", sub: "Tarian Matahari dan perburuan bison, dilukis di reservasi",
    body: `
      ${plate(165)}
      <p class="lede">Kulit rusa wapiti yang dilukis sekitar 1890–1900 di Wind River Reservation di Wyoming, dikaitkan dengan seniman Shoshone Timur <b>Cotsiogo</b> (Cadzi Cody). Kini di Brooklyn Museum, berukuran sekitar 2 m persegi. Di pusatnya ada perkemahan dan <b>Tarian Matahari</b>, seekor elang di atas tiang pusat dan kepala bison di bawahnya; di sekelilingnya, laki-laki berkuda memburu bison dengan senapan.</p>
      <p>Melukis di atas kulit adalah seni lama Dataran Luas: menurut adat laki-laki melukis figur dan kisah (perbuatan, pertempuran, penglihatan), perempuan melukis motif geometris. Cotsiogo melukis ketika kedua adegan itu sudah menjadi masa lalu. Kawanan besar telah dimusnahkan pada 1880-an, dan pemerintah Amerika Serikat menindas Tarian Matahari bersama upacara lainnya. Di reservasi, Cotsiogo menjual kulit lukis kepada turis dan pembeli non-Pribumi lainnya: kenangan yang dilukis untuk pasar luar.</p>
      <p>Itulah sebabnya kulit ini ada di 5.1. Karya ini memperlihatkan interaksi: kuda, dibawa oleh orang Spanyol, telah menjadi pokok kehidupan dan seni Dataran Luas, seperti dicatat CED; penonton luar membentuk karya; dan lukisan ini menjaga upacara tetap hidup dalam gambar sementara dilarang dalam praktik.</p>
      <p>Gambar: ${red('dancers')} mengitari tiang Tarian Matahari, dan di tepi ${blue('riders')} mengejar bison.</p>`,
    cam: { target: [ST.hide, 2.2, 0], az: 0, el: 6, dist: 17 }, lit: 'sundance', look: {}, scene: 'hide',
    fig: "Tarian, dan perburuan di sekelilingnya",
  },
  {
    kicker: '5.2', title: "Hiasan kepala bulu penguasa", sub: "bulu quetzal dan emas, dari bangsa Mexica",
    body: `
      ${plate(158)}
      <p class="lede">Kipas bulu hijau setinggi ${HD.h} cm dan selebar ${HD.w} cm, kini di Weltmuseum Wien: satu-satunya hiasan kepala bulu semacam itu yang tersisa dari Meksiko sebelum penaklukan.</p>
      <p>Dibuat oleh <b>amanteca</b>, pengrajin bulu profesional bangsa Mexica. Kipas luar terdiri dari ratusan bulu ekor panjang <b>quetzal</b> jantan, burung hutan awan jauh di selatan, yang diperoleh lewat perdagangan dan upeti. Di dalamnya ada pita bulu <b>cotinga</b> biru dan bulu bangau sendok merah muda serta kukuk tupai, dan lebih dari seribu lempeng emas kecil. Bulu diikat pada rangka kayu dan serat.</p>
      <p>Bagi bangsa Mexica, bulu adalah bahan paling berharga yang ada, di atas emas, dan hijau di atas segalanya: bulu quetzal dan jadeit, catat CED, dihargai di seluruh Mesoamerika. Hanya pangkat tertinggi yang boleh memakainya.</p>
      <p>Sejarahnya adalah bagian dari maknanya. Pertama kali tercatat pada 1596, dalam koleksi Adipati Agung Ferdinand II di Istana Ambras di Austria; nama “hiasan kepala Motecuhzoma” adalah label kemudian tanpa dokumen di baliknya, dan museum sendiri menganggapnya lebih mungkin milik seorang imam. Meksiko telah meminta pengembaliannya; studi Meksiko–Austria tahun 2010–2012 menemukan bahwa benda ini terlalu rapuh untuk dibawa bepergian. Gambar membuka kipas: ${red('red')} bulu quetzal, ${blue('blue')} pita cotinga.</p>`,
    cam: { target: [ST.head, 2.6, 0], az: 0, el: 6, dist: 21 }, lit: 'quetzal', look: {}, scene: 'head',
    fig: "Kipas membuka",
  },
  {
    kicker: '5.2', title: "Kota Cusco", sub: "ibu kota Inka, dan biara yang dibangun di atas kuilnya",
    body: `
      ${plate(159)}
      <p class="lede">Cusco adalah ibu kota kekaisaran Inka. Penguasa Pachacuti, sejak sekitar ${CU.built}, membangunnya kembali dari batu; para penulis kronik mengatakan denahnya berbentuk puma, dengan kuil-benteng <b>Saqsa Waman</b> sebagai kepalanya, tafsir yang masih diperdebatkan.</p>
      <p>Pasangan batunya adalah seni Inka yang disorot CED. Balok andesit dibentuk dengan memukul memakai batu pemukul yang lebih keras dan dipasang satu sama lain secara coba-coba, tanpa mortar, begitu rapat hingga tak ada bilah yang bisa masuk ke sambungan. Pintu dan relung berbentuk <b>trapesium</b>, lebih sempit di atas. Tiga tingkat dinding zigzag Saqsa Waman dibangun dari batu yang beratnya lebih dari 100 ton.</p>
      <p><b>Qorikancha</b>, “pagar emas,” adalah kuil Inti, sang matahari; dindingnya dilapisi lembaran emas. Setelah penaklukan orang Spanyol melucutinya dan menyerahkannya kepada Dominikan, yang membangun biara <b>Santo Domingo</b> di atas dindingnya (${CU.convent.join('–')}), memakai ulang dinding melengkung Inka di bawah apsis gereja. Gempa bumi ${CU.quakes[0]} merusak parah gereja itu; gempa ${CU.quakes[1]} merusaknya lagi dan menyingkapkan dinding Inka yang masih berdiri.</p>
      <p>Dalam ujian: ashlar Inka, dan bangunan kolonial di atasnya sebagai penaklukan yang dibuat tampak. Gambar: ${red("Dinding Inka")}, ${blue('convent')} menjulang di atasnya dan bergoyang di setiap gempa.</p>`,
    cam: { target: [ST.cusco - 1, 1.6, -0.6], az: 18, el: 22, dist: 31 }, lit: 'inka', look: {}, scene: 'cusco',
    fig: "Sebuah biara di atas dinding Inka",
  },
  {
    kicker: '5.2', title: "Tongkol jagung", sub: "jagung dari logam, untuk taman emas",
    body: `
      ${plate(160)}
      <p class="lede">Sebuah tongkol jagung yang menyembul dari kelobotnya, terbuat dari lembaran logam tipis: butir-butirnya ditinggikan dengan <b>repoussé</b> (pandai logam memalu lembaran dari belakang sehingga bentuknya menggembung di depan) di antara daun logam yang bergerigi.</p>
      <p>Jagung adalah makanan pokok Andes dan bahan <i>chicha</i>, bir jagung yang diminum dalam setiap ritual Inka. Para penulis kronik Spanyol menggambarkan, di Qorikancha di Cusco, sebuah taman emas dan perak: tanaman jagung, llama dan penggembalanya, semuanya seukuran aslinya dalam logam. Emas adalah keringat matahari, perak air mata bulan, dan karya semacam itu adalah persembahan, bukan uang. Hampir semuanya dilebur oleh orang Spanyol, dimulai dengan tebusan penguasa Atahualpa pada 1532–1533.</p><p>Kelangkaan itu memunculkan pertanyaan lain halaman ini. Tongkol dalam CED, di Ethnologisches Museum Berlin, panjangnya sekitar 26 cm, dan sebuah studi 2017 menemukan bahwa tongkol itu dibeli dari pedagang di New York pada 1960-an dan logamnya adalah perak dan tembaga, tanpa emas. Beberapa sarjana kini meragukan bahwa tongkol itu berasal dari Inka sama sekali: pengingat bahwa riwayat pengoleksian sebuah karya juga bukti.</p>
      <p>CED menempatkannya dalam hierarki bahan Andes: logam berada di tengah, di bawah tekstil, bulu, dan batu hijau, di atas keramik dan kayu. Tongkol ini adalah karya tentang tanaman paling biasa, dibuat dari bahan berharga, untuk tempat suci: penghormatan orang Andes pada dunia tumbuhan dalam satu benda.</p>
      <p>Gambar: tongkol berongga yang dibelah untuk memperlihatkan lembarannya, ${red('kernels')}-nya ditinggikan satu per satu oleh ${blue('punch')} yang bekerja dari dalam.</p>`,
    cam: { target: [ST.maize, 1.8, 0], az: 20, el: 14, dist: 11 }, lit: 'kernels', look: {}, scene: 'maize',
    fig: "Ditinggikan dari belakang",
  },
  {
    kicker: '5.2', title: "Tunik All-T’oqapu", sub: "sebuah tunik yang seluruhnya terdiri dari kotak-kotak Inka",
    body: `
      ${plate(162)}
      <p class="lede">Sebuah tunik sepanjang ${M.TUNIC.h} cm dan selebar ${M.TUNIC.w} cm, kini di Dumbarton Oaks di Washington, DC, ditenun pada lungsin katun tanpa pewarna dengan pakan serat unta-unta yang diwarnai, ${M.TUNIC.wefts.join('–')} per sentimeter, dan hampir seluruhnya ditutupi <b>t’oqapu</b>: kotak-kotak kecil, masing-masing dengan motif geometrisnya sendiri.</p>
      <p>Kain adalah bahan paling berharga di Andes, puncak hierarki yang dijelaskan CED, diberikan sebagai hadiah, dibakar sebagai persembahan, disimpan oleh negara. Yang terhalus, <b>qompi</b>, adalah tapestri yang ditenun dengan begitu banyak benang sehingga sama di kedua sisi; dibuat oleh para ahli, di antaranya <b>aqllakuna</b>, perempuan terpilih yang diasingkan untuk menenun bagi negara dan para dewa. Tunik Andes ditenun menurut bentuknya dalam satu bagian, tidak pernah dipotong (memotong akan merusak daya hidup kain), dilipat di bahu dengan celah untuk kepala dan dijahit di sisi-sisinya.</p>
      <p>Sebagian besar tunik Inka memiliki satu motif, atau pita t’oqapu di pinggang; tidak ada tunik lain yang dikenal memiliki sebanyak ini, atau sevariatif ini. Satu kotak adalah tunik kotak-kotak kecil dengan kerah merah, tunik yang dikenakan prajurit Inka: pakaian lain muncul di dalam pakaian ini. Kehalusan dan keragamannya menunjukkan bahwa ia dibuat untuk penguasa, <b>Sapa Inka</b>; satu tafsir ialah bahwa motifnya mewakili bangsa dan tempat yang ia perintah. Bangsa Inka tidak punya tulisan, dan apakah t’oqapu merupakan sistem tanda masih diperdebatkan.</p>
      <p>Gambar menenun kotak-kotak itu kotak demi kotak; ${red('red')} setiap kotak saat ditenun. Kotak-kotak itu adalah skema, bukan hitungan kotak yang sebenarnya.</p>`,
    cam: { target: [ST.tunic, 2.4, 0], az: 0, el: 4, dist: 16 }, lit: 'toqapu', look: {}, scene: 'tunic',
    fig: "Kisi kotak-kotak",
  },
  {
    kicker: '5.2', title: "Bejana keramik hitam di atas hitam", sub: "Maria dan Julian Martínez, Pueblo San Ildefonso",
    body: `
      ${plate(166)}
      <p class="lede">Sebuah periuk hitam yang motifnya juga hitam: mengilap di tempat yang digosok, doff di tempat yang dilukis. Dibuat oleh <b>Maria Martínez</b> dan suaminya <b>Julian</b> di Pueblo San Ildefonso, New Mexico.</p>
      <p>Pekerjaannya dibagi, seperti tembikar Pueblo: Maria membentuk dan menggosok, Julian melukis. Periuk ini <b>digulung</b> dengan tangan, tidak dibentuk di atas roda, dikerok halus, dilapisi slip dan <b>digosok</b> dengan batu. Julian melukis motif di atas permukaan yang digosok dengan slip doff. Pembakarannya ditimbun: periuk ditutup dengan kotoran kering, yang membuat api kekurangan udara; asapnya mengubah tanah liat merah menjadi hitam, dasar yang digosok mengilap dan motif yang dilukis kusam.</p>
      <p>Gaya ini adalah sebuah <b>kebangkitan</b>. Arkeolog Edgar Lee Hewett, yang menggali situs leluhur di Dataran Tinggi Pajarito sekitar 1908 (Julian bekerja pada penggalian itu), meminta Maria membuat periuk seperti pecahan kuno yang ia temukan; pada sekitar 1919 ia dan Julian telah menemukan cara hitam di atas hitam. CED menyebutnya sebagai kasus ketika kisah Pribumi dan non-Pribumi bertemu: kebangkitan teknik kuno yang didorong oleh antropolog. Mulai sekitar 1923 Maria menandatangani periuknya (mula-mula sebagai “Marie”, kemudian juga dengan nama Julian), dan periuk itu terjual kepada kolektor atas namanya; periuk-periuk itu menjadikannya seniman individu di pasar modern sementara para pembuat tembikar San Ildefonso, yang diajarinya, menjaga tradisi.</p>
      <p>Gambar: gulung, gosok, lukis, bakar; ${red('red')} badan yang digosok, ${blue('blue')} motif doff.</p>`,
    cam: { target: [ST.pot, 1.2, 0], az: 14, el: 14, dist: 14 }, lit: 'polished', look: {}, scene: 'pot',
    fig: "Digulung, digosok, dilukis, ditimbun",
  },
  {
    kicker: '5.3', title: "Templo Mayor", sub: "kuil kembar di pusat Tenochtitlan",
    body: `
      ${plate(157)}
      <p class="lede">Bangsa Mexica mendirikan Tenochtitlan di sebuah pulau di Danau Texcoco, menurut tradisi pada ${TP.founded}. Di pusatnya berdiri Templo Mayor: satu piramida berundak yang memikul <b>kuil kembar</b> dan tangga kembar.</p>
      <p>Di sisi selatan ada kuil <b>Huitzilopochtli</b>, dewa pelindung matahari dan perang bangsa Mexica; di utara, kuil <b>Tlaloc</b>, dewa hujan dan pertanian. Piramida itu melambangkan dua gunung suci: Coatepec, Gunung Ular, tempat Huitzilopochtli dilahirkan, dan Tonacatepetl, Gunung Pangan. Perang dan air, upeti dan pangan: dua hal yang menopang kekaisaran.</p>
      <p>Piramida ini diperluas dalam ${TP.phases} fase utama, masing-masing piramida baru dibangun di atas yang sebelumnya, sebagaimana kata CED tentang situs suci Mesoamerika. Di kaki tangga Huitzilopochtli terletak <b>Batu Coyolxauhqui</b>, cakram batu vulkanik yang ditemukan oleh pekerja listrik pada ${TP.found}: dewi bulan, dipenggal dan dipotong-potong oleh saudaranya Huitzilopochtli ketika ia menyerang ibu mereka di Coatepec. Tawanan yang dikorbankan dilemparkan menuruni tangga untuk mendarat di atasnya, mengulang mitos itu di hadapan khalayak di alun-alun. Persembahan yang dikubur di dalam piramida berisi benda-benda dari seluruh kekaisaran, di antaranya <b>topeng jadeit gaya Olmek</b> yang sudah berusia sekitar dua ribu tahun: pusaka bangsa yang lebih tua. <b>Batu Kalender</b> dari basal ditemukan di dekatnya pada 1790.</p>
      <p>Dalam ujian: tujuan dan penonton (ritual publik besar, dan persembahan hanya untuk para dewa), dan denah kembar. Gambar membelah piramida menjadi dua untuk memperlihatkan fase-fase yang bersarang di dalamnya; ${red('red')} kuil Huitzilopochtli dan Batu Coyolxauhqui, ${blue('blue')} kuil Tlaloc.</p>`,
    cam: { target: [ST.templo - 1.2, 2.0, 0.8], az: -42, el: 22, dist: 33 }, lit: 'huitz', look: {}, scene: 'templo',
    fig: "Tujuh kuil, satu di dalam yang lain",
  },
  {
    kicker: '5.3', title: "Topeng transformasi", sub: "Kwakwaka’wakw: topeng yang membuka dalam tarian",
    body: `
      ${plate(164)}
      <p class="lede">Topeng dari kayu ukir yang dicat, kini di Musée du quai Branly di Paris, yang berubah: dalam tarian, sang penari menarik tali dan wajah luar, seekor burung (gagak atau elang), terbelah terbuka menampakkan wajah kedua di dalamnya, seorang leluhur manusia.</p>
      <p>Suku Kwakwaka’wakw di Pantai Barat Laut Kanada memainkan topeng semacam ini dalam upacara musim dingin dan dalam <b>potlatch</b>, pesta tempat sebuah keluarga memamerkan hak waris, nama, tarian, dan lambang kebesarannya, serta memberi hadiah kepada tamu yang menjadi saksinya. Topeng ini menceritakan asal-usul sebuah keluarga, saat seorang leluhur melepaskan wujud hewannya; hak untuk menunjukkannya dimiliki. Topeng ini dimaksudkan untuk dilihat bergerak, di bawah cahaya api, pada puncak tarian, bukan dalam etalase: seni, seperti kata CED, yang “partisipatif dan aktif.”</p>
      <p>Topeng diukir oleh seniman profesional yang dipesan keluarga-keluarga. Kanada melarang potlatch dari ${M.POTLATCH.ban} hingga ${M.POTLATCH.lifted}; pada 1921, setelah potlatch yang digelar menentang hukum, pemerintah menyita topeng dan perlengkapan upacara, sebagian di antaranya sejak itu kembali ke pusat budaya Kwakwaka’wakw. Banyak topeng akhir abad kesembilan belas berpindah ke museum dan kolektor pada tahun-tahun itu.</p>
      <p>Gambarnya membuka dan menutup topeng pada ${blue('strings')}-nya: ${red("wajah dalam")} muncul.</p>`,
    cam: { target: [ST.mask, 1.8, 0.4], az: 22, el: 12, dist: 14 }, lit: 'face', look: {}, scene: 'mask',
    fig: "Wajah luar terbuka",
  },
  {
    kicker: '5.4', title: "Chavín de Huántar", sub: "sebuah kuil galeri gelap di Andes",
    body: `
      ${plate(153)}
      <p class="lede">Kompleks kuil di ketinggian sekitar ${M.CHAVIN.alt.toLocaleString('en-US')} m di dataran tinggi utara Peru, tempat dua sungai bertemu, di antara pesisir dan Amazon. Para peziarah datang dari jauh.</p>
      <p><b>Kuil Tua</b> adalah bentuk U dari panggung batu yang terbuka ke timur mengelilingi plaza bundar yang cekung. Di dalamnya terdapat <b>galeri</b> sempit tanpa cahaya yang berbelok-belok. Di pusat, tempat dua galeri bersilangan, berdiri <b>Lanzón</b>, tiang granit setinggi sekitar ${M.CHAVIN.lanzon} m, diukir dengan makhluk bertaring berambut ular, satu tangan terangkat dan satu turun; ujung atasnya menembus galeri di atasnya. Pada dinding luar, <b>kepala tenon</b> berukir menampilkan wajah manusia yang berubah, selangkah demi selangkah, menjadi wajah hewan bertaring: transformasi syamanik, mungkin dibantu meskalin kaktus San Pedro. Gerbang Hitam dan Putih Kuil Baru memiliki separuh granit putih dan separuh batu kapur hitam. Pandai logam Chavín menempa <b>paduan emas</b> menjadi perhiasan.</p>
      <p>Tafsirnya berubah seiring buktinya. Julio C. Tello, yang menggali sejak 1919, menyebut Chavín “budaya induk” Andes. Penggalian kemudian (Richard Burger, John Rick) menunjukkan sejarah yang panjang dan bertahap. Tim Rick menemukan terompet kulit kerang di sebuah galeri pada 2001 dan mempelajari saluran air serta bunyi galeri-galeri itu: kuil ini, menurut mereka, dibangun untuk memengaruhi indra para peziarah, kegelapan, gema suara, cahaya yang tiba-tiba, sehingga para imam dapat menunjukkan dewa dan membangun otoritas mereka.</p>
      <p>Dalam ujian: bagaimana situs, ikonografi, dan bukti baru membentuk pembacaan. Gambarnya: seorang ${blue('pilgrim')} berjalan masuk dari plaza melewati kegelapan menuju ${red("Lanzón")}.</p>`,
    cam: { target: [ST.chavin, 1.2, -0.6], az: 24, el: 34, dist: 31 }, lit: 'lanzon', look: {}, scene: 'chavin',
    fig: "Melewati kegelapan menuju Lanzón",
  },
  {
    kicker: '5.4', title: "Gundukan Ular Besar", sub: "sebuah efigi dari tanah, dan perdebatan tentang tarikhnya",
    body: `
      ${plate(156)}
      <p class="lede">Pekerjaan tanah berbentuk ular, panjang sekitar ${SP.ft.toLocaleString('en-US')} ft (${SP.m} m) dan tinggi sekitar 3 ft, berkelok di sepanjang punggung bukit di atas Ohio Brush Creek di Ohio selatan.</p>
      <p>Ini adalah <b>gundukan efigi</b>, gundukan berbentuk hewan: tidak ada yang dikubur di dalamnya. Tubuhnya melengkung tujuh kali antara ekor yang melingkar dan kepala di ujung punggung bukit, dengan oval di rahangnya, yang dibaca sebagai mata, telur, atau matahari. Kepalanya menunjuk ke arah <b>matahari terbenam titik balik musim panas</b>, dan sebagian orang mengusulkan penjajaran lain untuk lengkungannya; seperti semua pembacaan semacam ini, hal itu diperdebatkan. Punggung bukitnya sendiri berada di struktur dampak purba, bidang batuan dasar yang terganggu.</p>
      <p>Siapa yang membangunnya, dan kapan, adalah pelajaran halaman ini tentang interpretasi. Frederic Ward Putnam dari Harvard menggali situs ini pada 1880-an; gundukan makam di dekatnya milik bangsa <b>Adena</b> yang lebih awal. Pada 1991, penanggalan radiokarbon dari arang di dalam ular itu menunjukkan sekitar 1070 M, mengarah ke budaya <b>Fort Ancient</b> yang lebih belakangan: tarikh yang dipakai CED, dan kaitan dengan komet 1066 yang sebagian orang usulkan. Pada 2014, sebuah studi baru menanggali tanah dari gundukan itu sekitar 300 SM dan berpendapat bahwa bangsa Adena membangunnya, dengan perbaikan kemudian; perdebatan berlanjut. Gundukan yang sama, metode baru, jawaban berbeda.</p>
      <p>Gambar ini menggambar ${red('serpent')} dari ekor ke kepala, lalu menempatkan ${blue('sun')} titik balik musim panas sejajar kepalanya.</p>`,
    cam: { target: [ST.serpent - 1.0, 0.6, -0.4], az: -10, el: 52, dist: 46 }, lit: 'serpent', look: {}, scene: 'serpent',
    fig: "Kepala menghadap matahari terbenam titik balik",
  },
];

const workPlate = n => ({ text: `${work(n).title}. ${[work(n).place, work(n).culture].filter(Boolean).join(', ')}. ${work(n).date}. ${work(n).medium}.`, facts: () => [['date', work(n).date], ['culture', work(n).culture || work(n).place]] });

export const PLATES = {
  ...Object.fromEntries(Object.keys(M.SITE).map(n => [`w${n}`, workPlate(+n)])),
  rooms: { text: `Ruangan-ruangan Cliff Palace: balok batu pasir dalam adukan tanah, air, dan abu, satu hingga empat tingkat bersandar pada bagian belakang relung. ${MV.rooms} ruangan seluruhnya.`, facts: () => [['rooms', `${MV.rooms}`], ['people', `about ${MV.people}`]] },
  kivas: { text: "Kiva: ruangan bundar yang dibenamkan ke tanah, beratap, dimasuki dengan tangga lewat atap; lubang kecil di lantai, sipapu, mengingatkan pada tempat kemunculan.", facts: () => [['kivas', `${MV.kivas}`]] },
  sun: { text: `Matahari tengah hari sepanjang tahun pada ${MV.lat}° U. Di bawah sekitar ${Math.round(M.cutoff)}° (relung dalam gambar) ia menjangkau ruangan; lebih tinggi, tonjolan tebing menaunginya.`, facts: s => { const u = M.U(s, 'mesa'); return [['month', M.monthOf(u)], ["matahari tengah hari", `${Math.round(M.noonAlt(u))}° ke atas`], ['rooms', M.sunlit(u) ? "terkena matahari" : "ternaungi"]]; } },
  river: { text: "Sungai Usumacinta: Yaxchilán berdiri di tikungannya, di perbatasan Meksiko dan Guatemala, kuil-kuilnya di atas teras.", facts: () => [['river', "Usumacinta"]] },
  structure: { text: `Structure 23, dibangun untuk Lady K’ab’al Xook dan diresmikan pada ${M.YAX.dedicated}: bangunan panjang dengan tiga pintu di atas teras.`, facts: () => [['dedicated', `${M.YAX.dedicated} CE`], ['doorways', '3']] },
  lintels: { text: "Lintel 24, 25, dan 26: balok batu kapur di atas pintu, diukir pada sisi bawah. Pada nomor 25, Lady Xook memanggil ular penglihatan; seorang prajurit muncul dari rahangnya.", facts: () => [['carved', "pada sisi bawah"], ["24 dan 25", "British Museum"]] },
  fill: { text: "Teras dalam potongan: batu besar di dasar, kerikil, pasir, dan tanah atas untuk menanam. Lapisan-lapisan itu mengalirkan air hujan ke bawah tanah.", facts: () => [['underground', `hingga ${M.MACHU.under}% dari karya`]] },
  rain: { text: "Hujan: deras pada musim hujan. Air meresap melalui urukan teras dan keluar di dasar, sehingga lereng tidak terkikis.", facts: () => [['altitude', `sekitar ${M.MACHU.alt.toLocaleString('en-US')} m`]] },
  bag: { text: "Tas bandolier: kantong pada tali lebar, dikenakan di satu bahu dan melintang di tubuh, dihiasi manik-manik di seluruh permukaan. Dipakai pria dalam upacara, sebagai tanda status.", facts: () => [['date', work(163).date], ['medium', work(163).medium]] },
  beads: { text: "Manik-manik kaca kecil, dari perdagangan Eropa, menggantikan duri landak yang diwarnai: bahan impor yang kini dianggap tradisional.", facts: s => [['sewn', `${Math.round(M.beadU(M.U(s, 'bag')) * M.BAG.beads)} dari ${M.BAG.beads} (dalam gambar)`]] },
  sundance: { text: "Sun Dance di tengah: para penari mengitari tiang pusat, seekor elang di atasnya. Pemerintah AS menekan upacara ini ketika kulit itu dilukis.", facts: () => [['artist', "Cotsiogo (Cadzi Cody)"], ['date', work(165).date]] },
  hunt: { text: "Perburuan kerbau di sekeliling tepi: penunggang di atas kuda, yang dibawa bangsa Spanyol, mengejar bison yang pada 1880-an sudah nyaris punah.", facts: () => [['riders', `${M.HIDE.riders} (dalam gambar)`]] },
  quetzal: { text: `Kipas luar: ratusan bulu ekor panjang quetzal jantan, bahan paling berharga yang dikenal bangsa Mexica. Hiasan kepala ini setinggi ${HD.h} cm, selebar ${HD.w} cm.`, facts: () => [['height', `${HD.h} cm`], ['width', `${HD.w} cm`]] },
  cotinga: { text: "Di dalam kipas: pita bulu cotinga biru, bulu spoonbill dan cuckoo, serta lebih dari seribu lempeng emas, pada rangka kayu dan serat.", facts: () => [["dibuat oleh", "amanteca (pengrajin bulu)"]] },
  inka: { text: `Dinding Inka Qorikancha: balok andesit yang dipasang tanpa adukan, dinding melengkung yang kini berada di bawah apsis gereja. Dinding ini bertahan melewati gempa ${CU.quakes.join(' and ')}.`, facts: s => [['year', M.fmtYear(M.cuscoYear(M.U(s, 'cusco')))]] },
  convent: { text: `Santo Domingo, biara Dominikan yang dibangun di atas kuil Inka, ${CU.convent.join('–')}. Rusak pada ${CU.quakes[0]} dan sekali lagi pada ${CU.quakes[1]}.`, facts: () => [['built', CU.convent.join('–')]] },
  saqsa: { text: "Saqsa Waman, di atas Cusco: tiga tingkat dinding zigzag dari batu raksasa yang dipasang pas, sebagian lebih dari 100 ton.", facts: () => [['tiers', '3']] },
  cob: { text: "Tongkol jagung dari lembaran logam tipis di antara daun kelobot logam yang bergerigi. Para pencatat sejarah menggambarkan tanaman jagung logam seukuran aslinya di taman emas dan perak Qorikancha.", facts: () => [['date', work(160).date], ['medium', work(160).medium]] },
  kernels: { text: "Biji-bijinya, ditonjolkan dengan repoussé: dipukul dari belakang lembaran sehingga menggembung di depan.", facts: s => [['raised', `${Math.round(M.raiseU(M.U(s, 'maize')) * M.MAIZE.rows * M.MAIZE.per)} dari ${M.MAIZE.rows * M.MAIZE.per} (dalam gambar)`]] },
  punch: { text: "Sebuah pahat, dipukul dengan palu dari dalam lembaran: repoussé dikerjakan dari belakang.", facts: () => [['technique', 'repoussé']] },
  toqapu: { text: `T’oqapu: persegi kecil, masing-masing berupa desain geometris; tunik ini penuh dengannya. ${M.TUNIC.h} × ${M.TUNIC.w} cm, lungsin katun, pakan serat camelid.`, facts: () => [['size', `${M.TUNIC.h} × ${M.TUNIC.w} cm`]] },
  neck: { text: "Celah leher: tunik ini sehelai kain, dilipat di bahu dan dijahit di sisi-sisinya, dengan lubang untuk lengan.", facts: () => [['woven', "sebagai satu potong"]] },
  coils: { text: "Gulungan tanah liat, digulung dengan tangan dan disusun menjadi bejana: tanpa roda tembikar.", facts: () => [['coils', `${M.POT.coils} (dalam gambar)`]] },
  polished: { text: "Badan yang digosok: diberi slip dan digosok dengan batu. Setelah pembakaran tertutup, permukaannya hitam mengilap.", facts: s => [['stage', M.stageOf(M.U(s, 'pot')).name]] },
  matte: { text: "Desainnya, dilukis oleh Julian di atas permukaan yang digosok dengan slip doff: hitam kusam di atas kilap setelah pembakaran.", facts: () => [["dilukis oleh", "Julian Martínez"]] },
  fire: { text: "Pembakaran tertutup: kotoran kering ditumpuk di atas bejana menutup udara; asapnya menghitamkan tanah liat.", facts: () => [['firing', "reduksi (tanpa udara)"]] },
  ...Object.fromEntries(Array.from({ length: TP.phases }, (_, i) => [`phase${i + 1}`, { text: `Tahap pembangunan ${i + 1} dari ${TP.phases}: ${i === TP.phases - 1 ? "yang terakhir, kuil yang dilihat bangsa Spanyol" : "terkubur di dalam yang berikutnya, masing-masing piramida kembar yang lebih besar"}.`, facts: () => [['phase', `${i + 1} of ${TP.phases}`]] }])),
  huitz: { text: "Kuil Huitzilopochtli, di selatan: dewa pelindung matahari dan perang bangsa Mexica, lahir di Coatepec, Gunung Ular.", facts: () => [['side', 'south'], ['mountain', "Coatepec"]] },
  tlaloc: { text: "Kuil Tlaloc, di utara: dewa hujan dan pertanian; Gunung Penghidupan.", facts: () => [['side', 'north'], ['mountain', "Tonacatepetl"]] },
  coyol: { text: `Batu Coyolxauhqui: dewi bulan, dimutilasi oleh Huitzilopochtli, di kaki tangganya. Ditemukan oleh pekerja listrik pada ${TP.found}.`, facts: () => [['found', `${TP.found}`], ['medium', "batu vulkanik"]] },
  face: { text: "Wajah dalam: seorang leluhur manusia, tersingkap ketika makhluk luar terbuka, seperti dalam kisah asal-usul keluarga itu.", facts: s => [['mask', M.openU(M.U(s, 'mask')) > 0.5 ? 'open' : 'closed']] },
  outer: { text: "Topeng luar: kayu ukir yang dicat, kepala makhluk dalam dua belahan yang terayun terbuka.", facts: () => [['medium', work(164).medium]] },
  strings: { text: "Tali: ditarik sang penari, di bawah cahaya api, untuk membuka topeng pada puncak tarian.", facts: () => [["potlatch dilarang", `${M.POTLATCH.ban}–${M.POTLATCH.lifted}`]] },
  temple: { text: "Kuil Tua: bentuk U dari panggung batu yang terbuka ke timur mengelilingi plaza bundar yang cekung, bagian dalamnya berongga seperti sarang lebah oleh galeri.", facts: () => [['altitude', `sekitar ${M.CHAVIN.alt.toLocaleString('en-US')} m`]] },
  lanzon: { text: `Lanzón: tiang granit setinggi sekitar ${M.CHAVIN.lanzon} m tempat dua galeri bersilangan, diukir dengan makhluk bertaring, satu tangan naik, satu turun.`, facts: () => [['height', `sekitar ${M.CHAVIN.lanzon} m`], ['stone', 'granite']] },
  path: { text: "Jalan masuk: dari plaza yang terang ke galeri sempit, gelap, dan berbelok, untuk berhadapan dengan sang dewa.", facts: s => [['walked', `${Math.round(100 * M.walkU(M.U(s, 'chavin')))}%`]] },
  serpent: { text: `Great Serpent Mound: efigi tanah sepanjang sekitar ${SP.ft.toLocaleString('en-US')} ft (${SP.m} m), tinggi sekitar 3 ft, ekor melingkar dan oval di kepala.`, facts: () => [['length', `sekitar ${SP.m} m`], ['dates', "1070 M, atau sekitar 300 SM"]] },
  sunset: { text: `Matahari terbenam titik balik musim panas, sekitar ${Math.round(M.sunsetAz)}° dari utara pada lintang ini: arah yang ditunjuk kepalanya.`, facts: () => [['bearing', `sekitar ${Math.round(M.sunsetAz)}°`]] },
};
