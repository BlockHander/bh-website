// The chapter, page by page: text on the left (each required work as a plate, our drawing of it, with the CED caption),
// and for the figure on the right the camera, the one lit thing and what is shown. Numbers come from model.js; works,
// dates and media from works.js (the CED's own captions).
import * as M from './model.js';
import { ST } from './world.js';
import { work } from '../works.js';
import { plate } from '../plates.js';

const red = t => `<span style="color:var(--red)">${t}</span>`;
const blue = t => `<span style="color:var(--blue)">${t}</span>`;
const yr = y => y < 0 ? `${-y} BCE` : `${y} CE`;
const K = M.KARNAK, P = M.PAN, C = M.COL, T = M.TRAJ, A = M.APA, PA = M.PARTH;

export const PAGES = [
  {
    kicker: "Unit 2", title: "Mediterania Kuno", sub: "3500 SM–300 M",
    body: `
      <p class="lede">Tiga puluh enam karya wajib dari empat ribu tahun di sekitar satu laut: kuil dan raja Mesopotamia dan Persia, makam dan dewa Mesir dinasti, serta kota, atlet, dan kaisar Yunani, Etruria, dan Roma.</p>
      <p>Ini adalah unit pertama dengan kumpulan karya yang besar dan terdokumentasi dengan baik, dan pelajarannya adalah <b>tradisi</b>: bentuk yang diciptakan dalam satu budaya diambil, disesuaikan, dan diubah oleh budaya berikutnya. Sosok melangkah dari Mesir menjadi kouros Yunani; kuil dan patung Yunani ditiru dan digabung ulang oleh bangsa Etruria dan Romawi. Dalam ujian kamu menjelaskan bagaimana sebuah karya melanjutkan tradisi atau memutuskannya, dan mengapa.</p>
      <p>Gambar ini memutar waktu dari ${yr(M.MAP.from)} sampai ${yr(M.MAP.to)}: tiap karya muncul, ${red('red')}, di lokasinya saat waktu mencapai tanggalnya.</p>
      <table class="data">
        <tr><th>topik</th><th></th><th>karya</th></tr>
        <tr><td>2.1</td><td>Konteks budaya</td><td>12–18, 20, 22, 24–26, 28, 29, 32, 33, 36, 38, 40, 41, 46, 47</td></tr>
        <tr><td>2.2</td><td>Interaksi dalam dan antarbudaya</td><td>27, 34, 43, 44</td></tr>
        <tr><td>2.3</td><td>Tujuan dan khalayak</td><td>19, 21, 23, 30, 35, 39, 42, 45</td></tr>
        <tr><td>2.4</td><td>Teori dan tafsir</td><td>31, 37</td></tr>
      </table>
      <p>Seni Yunani dibagi menjadi periode menurut gayanya (<b>Arkaik</b>, <b>Klasik</b>, <b>Helenistik</b>); seni Romawi menurut pemerintahannya (<b>Republik</b>, <b>Kekaisaran</b>, <b>Kekaisaran Akhir</b>). Unit 2 kira-kira ${M.UNIT.share} dari bagian pilihan ganda.</p>`,
    cam: { target: [ST.map, 0, 1.5], az: 0, el: 62, dist: 80 }, lit: 'w46', look: {}, scene: 'map',
    fig: "Tiga puluh enam karya di sekitar satu laut",
  },
  {
    kicker: '2.1', title: "Kuil Putih dan ziggurat-nya", sub: "gunung dari bata lumpur, rumah bagi seorang dewa",
    body: `
      ${plate(12)}
      <p class="lede">Di Uruk, salah satu kota pertama, bangsa Sumeria mendirikan panggung dari bata lumpur setinggi sekitar ${M.ZIG.m} m dan menempatkan sebuah kuil di atasnya, dikapur putih sehingga bersinar di atas dataran yang rata: <b>Kuil Putih</b>, kemungkinan untuk <b>${M.ZIG.god}</b>, dewa langit.</p>
      <p><b>Ziggurat</b> adalah panggung berundak atau miring: gunung buatan yang membawa kuil lebih dekat ke langit. Bata lumpur adalah bahan yang tersedia (Mesopotamia sedikit batu dan kayu); dindingnya yang miring disusun berlapis dan dilapisi agar tahan hujan.</p>
      <p>Pendakiannya tidak lurus. Tangga naik di satu sisi lalu jalannya berbelok, sebuah <b>pendekatan bersumbu bengkok</b>, sehingga tempat suci tidak pernah terlihat dari depan dan pendekatan itu menjadi sebuah ritual. Di dalam, para imam menjaga patung dewa dan menerima persembahan; orang biasa melihat kuil dari bawah. Agama dan kota adalah satu: kuil berdiri di pusat kehidupan dan ekonomi Uruk.</p>
      <p>Dalam ujian: ziggurat sebagai latar monumental untuk ibadah (istilah CED), dan hubungan antara ketinggian, agama, dan kekuasaan kota.</p>
      <p>Gambar ini menyusun ziggurat lapis demi lapis, menempatkan ${red('temple')} di puncaknya, dan menaikkan ${blue("sumbu bengkok")} sampai ke pintu sampingnya.</p>`,
    cam: { target: [ST.zig, 1.4, 0.5], az: 30, el: 26, dist: 32 }, lit: 'temple', look: {}, scene: 'zig',
    fig: "Sebuah ziggurat dan sumbu bengkoknya",
  },
  {
    kicker: '2.1', title: "Palet Raja Narmer", sub: "seorang raja yang menyatukan Mesir, di awal konvensi-konvensi",
    body: `
      ${plate(13)}
      <p class="lede">Lempeng berbentuk perisai dari greywacke setinggi sekitar ${M.NARMER.cm} cm, ditemukan di Hierakonpolis pada ${M.NARMER.found}, diukir dengan relief rendah di kedua sisinya sekitar 3000 SM.</p>
      <p>Bentuknya adalah palet untuk menggiling kosmetik, yang dijadikan benda upacara. Di satu sisi Narmer mengenakan mahkota putih <b>Mesir Hulu</b>; di sisi lain mahkota merah <b>Mesir Hilir</b>: biasanya dibaca sebagai catatan penyatuan Mesir di bawah satu raja, meski masih diperdebatkan apakah itu mencatat peristiwa nyata atau sebuah klaim.</p>
      <p>Di sini konvensi seni Mesir tampak hampir lengkap. Adegan disusun dalam <b>register</b> di atas <b>garis dasar</b>. Sang raja ditampilkan dalam <b>pandangan komposit</b> (kepala dan kaki dari samping, mata dan bahu dari depan) dan dengan <b>skala hierarkis</b>: ia jauh lebih besar daripada musuh yang ia cengkeram rambutnya, dan lebih besar lagi daripada pembawa sandalnya. Horus, dewa elang, menahan tanah yang ditaklukkan dengan seutas tali: sang raja bertindak bersama para dewa.</p>
      <p>Dalam ujian: skala hierarkis dan register sebagai bentuk awal narasi sejarah, dan sang raja yang menyerupai dewa.</p>
      <p>Gambar ini: ${red("Narmer")}, gada terangkat, dan ${blue("musuh yang berlutut")}, dalam register-register palet.</p>`,
    cam: { target: [ST.narmer, 2.0, 0], az: 8, el: 6, dist: 17 }, lit: 'narmer', look: {}, scene: 'narmer',
    fig: "Register dan skala hierarkis",
  },
  {
    kicker: '2.1', title: "Patung-patung persembahan dari Eshnunna", sub: "para penyembah yang tak pernah berhenti berdoa",
    body: `
      ${plate(14)}
      <p class="lede">Pada 1933–34 para penggali dari Oriental Institute menemukan ${M.VOTIVE.n} patung yang dikubur bersama di bawah lantai Kuil Persegi di Eshnunna (Tell Asmar): laki-laki dan perempuan berdiri, yang tertinggi sekitar ${M.VOTIVE.tallest} cm.</p>
      <p>Patung-patung ini adalah <b>patung persembahan</b>: pengganti para penyembah yang membayarnya, ditempatkan di kuil untuk berdoa atas nama mereka di hadapan patung dewa. Tangan mereka terkatup di dada, sebagian memegang cangkir; mata mereka sangat besar, berhiasan inlay dari kerang dan batu kapur hitam, terbuka lebar dalam perhatian yang tak putus.</p>
      <p>Bentuknya disederhanakan: silinder dan kerucut untuk tubuh dan rok, simetris dan frontal. Gipsum lunak dan mudah diukir; inlay memberi mata kekuatannya. Ukuran patung-patung ini berbeda, dan yang lebih besar dibaca sebagai dewa atau donatur yang lebih penting, tetapi mereka berbagi satu sikap: sosoknya, bukan individunya, yang penting.</p>
      <p>Dalam ujian: fungsi (beribadah lewat perwakilan) yang membentuk bentuk (frontalitas, tatapan), dan agama Sumeria di pusat kota.</p>
      <p>Gambar ini: kelompok di atas alasnya, ${red('eyes')} mereka berwarna merah.</p>`,
    cam: { target: [ST.votive, 1.4, 0], az: 14, el: 14, dist: 18 }, lit: 'eyes', look: {}, scene: 'votive',
    fig: "Sebuah jemaat dari batu",
  },
  {
    kicker: '2.1', title: "Juru tulis duduk", sub: "seorang pejabat yang tampak hidup, untuk makam",
    body: `
      ${plate(15)}
      <p class="lede">Seorang juru tulis duduk bersila, papirus terbentang di pangkuannya, tangannya dulu memegang kuas. Batu kapur berwarna, tinggi ${M.SCRIBE.cm} cm, ditemukan di Saqqara pada ${M.SCRIBE.found} oleh Auguste Mariette.</p>
      <p>Matanya diberi inlay kristal batu yang dipasang dalam tembaga, dan tampak mengikuti penonton. Tubuhnya lembut: dada yang kendur, perut di atas kainnya. Bandingkan tubuh ideal dan atletis raja Menkaure: seni Mesir membedakan pangkat, dan <b>naturalisme</b> milik yang lebih rendah. Juru tulis adalah pejabat penting, melek huruf dalam masyarakat yang sedikit orangnya yang bisa membaca, tetapi ia mengabdi kepada raja.</p>
      <p>Seperti kebanyakan patung makam Mesir, ia dibuat untuk menampung <b>ka</b> (daya hidup) setelah kematian, agar sang juru tulis dapat terus hidup dan mengabdi di akhirat. Patung ini dimaksudkan abadi, dibuat dari batu, dicat agar tampak hidup.</p>
      <p>Dalam ujian: pangkat yang ditunjukkan lewat idealisasi versus naturalisme, dan fungsi patung ka.</p>
      <p>Gambar ini: ${red('scribe')}, matanya berinlay, dan ${blue('papyrus')} di pangkuannya.</p>`,
    cam: { target: [ST.scribe, 1.0, 0], az: 18, el: 12, dist: 10 }, lit: 'scribe', look: {}, scene: 'scribe',
    fig: "Duduk, waspada, siap menulis",
  },
  {
    kicker: '2.1', title: "Panji Ur", sub: "perang di satu sisi, damai di sisi lain",
    body: `
      ${plate(16)}
      <p class="lede">Kotak kayu berongga setinggi ${M.UR.h} cm dan sepanjang ${M.UR.l} cm, sisinya diberi inlay kerang, batu kapur merah, dan lapis lazuli, ditemukan oleh Leonard Woolley di Pemakaman Kerajaan di Ur pada ${M.UR.found}. Kegunaannya tidak diketahui: Woolley mengira itu panji yang dibawa pada tiang; mungkin juga kotak resonansi sebuah alat musik.</p>
      <p>Setiap sisi panjang memiliki tiga <b>register</b>, dibaca dari bawah ke atas. Pada sisi <b>Perang</b>, kereta perang yang ditarik keledai menginjak musuh, prajurit menggiring tawanan, dan di atas sang raja berdiri di antara mereka. Pada sisi <b>Damai</b>, orang-orang membawa hewan dan barang, dan di atas sang raja bersama para pengikutnya berpesta diiringi musik kecapi.</p>
      <p>Sang raja lebih besar daripada semua orang lain: kepalanya menembus bingkai register teratas (<b>skala hierarkis</b>). Bahan-bahannya bercerita tentang perdagangan: lapis lazuli berasal dari Afghanistan, jauh di timur. Kotak ini dikubur bersama orang-orang elite Ur yang meninggal, di antara barang-barang mewah lainnya.</p>
      <p>Dalam ujian: register sebagai narasi, skala hierarkis, dan bahan sebagai bukti jaringan dagang yang luas.</p>
      <p>Gambar ini memutar kotak dari sisi Perang ke sisi Damai: ${red('red')}, sang raja di atas.</p>`,
    cam: { target: [ST.ur, 1.3, 0], az: 0, el: 14, dist: 17 }, lit: 'king', look: {}, scene: 'ur',
    fig: "Perang dan Damai, dalam register",
  },
  {
    kicker: '2.1', title: "Piramida Agung dan Sphinx Agung", sub: "makam bagi raja-dewa di Giza",
    body: `
      ${plate(17)}
      <p class="lede">Tiga raja Dinasti Keempat membangun makam mereka di dataran tinggi Giza: milik Khufu, setinggi sekitar ${M.PYR[0].h} m saat dibangun dan ${M.PYR[0].b} m per sisi; milik putranya Khafre, sedikit lebih kecil; milik Menkaure, sekitar ${M.PYR[2].h} m.</p>
      <p>Piramida tumbuh dari <b>mastaba</b> (makam berpuncak datar) dan piramida berundak Djoser; piramida yang halus dan sejati dicapai satu generasi sebelum Khufu. Balok batu kapur yang dipotong ditambang di tempat dan dilapisi batu kapur putih halus dari Tura, yang kini hampir seluruhnya hilang. Setiap piramida memiliki kuil pemakaman di sampingnya dan jalan lintas menuju kuil lembah di tepi Sungai Nil.</p>
      <p>Bentuknya mungkin menggemakan sinar matahari atau gundukan penciptaan: firaun, putra dewa matahari Ra, akan naik bergabung dengan para dewa. <b>Sphinx Agung</b>, sepanjang sekitar ${M.SPHINX.l} m, diukir dari batuan dasar di samping jalan lintas Khafre, memberi tubuh singa kepala sang raja dengan penutup kepala kerajaan: kekuasaan dan penjagaan sekaligus.</p>
      <p>Dalam ujian: keabadian dan pemujaan matahari, sang raja sebagai dewa, dan monumen sebagai karya negara yang mampu mengorganisasi tenaga kerja sebesar ini.</p>
      <p>Gambar ini mendirikan ketiganya sesuai urutan pembangunannya: ${red('Khufu’s')} merah, ${blue("Sphinx")} biru.</p>`,
    cam: { target: [ST.giza - 6, 1, 7.5], az: 20, el: 34, dist: 74 }, lit: 'khufu', look: {}, scene: 'giza',
    fig: "Tiga piramida, berurutan",
  },
  {
    kicker: '2.1', title: "Raja Menkaura dan ratu", sub: "kanon tubuh kerajaan",
    body: `
      ${plate(18)}
      <p class="lede">Seorang raja dan ratu berdiri berdampingan di depan lempeng greywacke setinggi ${M.MENK.cm} cm, ditemukan pada ${M.MENK.found} di kuil lembah Menkaure di Giza. Bagian bawahnya dibiarkan belum selesai.</p>
      <p>Sang raja adalah tubuh <b>ideal</b>: bahu lebar, pinggang ramping, wajah muda, penutup kepala kerajaan, dan janggut palsu. Ia melangkah dengan kaki kirinya, tetapi bobotnya tetap di kedua kaki dan lengannya menggantung di sisi, kepalan tergenggam. Ia tidak berjalan: langkahnya adalah tanda, bukan gerakan. Sang ratu memeluknya dengan satu lengan di punggungnya dan satu tangan di lengannya; tubuhnya tampak lewat gaun yang ketat.</p>
      <p>Sosok-sosok itu tidak pernah lepas dari blok: lempeng belakang dan batu di antara kaki dan tubuh tetap ada. Inilah <b>kanon</b> proporsi Mesir, dipakai selama berabad-abad: frontal, simetris, abadi. Ditempatkan di kuil lembah, patung ini dapat menerima persembahan dan menampung <b>ka</b> sang raja.</p>
      <p>Dalam ujian: kanon dan kesinambungannya, ka, dan pose melangkah yang diambil oleh kouros Yunani.</p>
      <p>Gambar ini: ${red("kaki kiri yang melangkah")} sang raja, ${blue("lengan yang memeluk")} sang ratu, keduanya terikat pada lempeng.</p>`,
    cam: { target: [ST.menkaura, 1.5, 0], az: 16, el: 8, dist: 12 }, lit: 'pair', look: {}, scene: 'menkaura',
    fig: "Langkah yang tidak bergerak",
  },
  {
    kicker: '2.1', title: "Kuil Amun-Re dan Aula Hipostil", sub: "hutan kolom dan klerestori, di Karnak",
    body: `
      ${plate(20)}
      <p class="lede">Karnak, kuil agung dewa Amun-Re dekat Thebes (Luxor modern), diperluas oleh firaun demi firaun selama sekitar dua ribu tahun. <b>Aula hipostil</b>-nya (aula yang atapnya bertumpu pada kolom), sekitar ${K.w} × ${K.d} m, dibangun pada masa Seti I dan Ramesses II.</p>
      <p>Aula ini memuat ${K.cols} kolom dalam ${K.rows} baris. ${K.nave} di sepanjang lorong tengah setinggi sekitar ${K.tall} m, dengan kapital papirus terbuka; sisanya sekitar ${K.short} m, dengan kapital kuncup tertutup. Atap tengah yang lebih tinggi menyisakan pita dinding di atas atap samping yang lebih rendah, ditembus kisi-kisi batu: sebuah <b>klerestori</b>, contoh CED tentang inovasi Mesir yang kemudian dipakai ulang oleh arsitektur (basilika Romawi, gereja Kristen).</p>
      <p>Kuil dimasuki lewat gerbang miring yang masif (<b>pilon</b>), dan menjadi makin gelap dan rendah menuju tempat suci, tempat hanya raja dan imam yang masuk. Kolom-kolomnya, diukir dan dicat dengan tumbuhan, mengisyaratkan rawa penciptaan. Orang biasa tinggal di halaman luar.</p>
      <p>Dalam ujian: klerestori, kuil berpilon, dan arsitektur yang membatasi akses saat mendekati dewa.</p>
      <p>Gambar ini: ${red('clerestory')} di antara atap tinggi dan rendah, dan ${blue('light')} yang melewatinya bergerak sepanjang hari.</p>`,
    cam: { target: [ST.karnak, 1.6, 0], az: 0, el: 26, dist: 34 }, lit: 'clerestory', look: {}, scene: 'karnak',
    fig: "Atap yang ditinggikan, sebuah klerestori",
  },
  {
    kicker: '2.1', title: "Akhenaten, Nefertiti, dan tiga putrinya", sub: "dewa baru, gaya baru",
    body: `
      ${plate(22)}
      <p class="lede">Lempeng batu kapur kecil, ${M.AMARNA.h} × ${M.AMARNA.w} cm, diukir dengan <b>relief cekung</b> (sosok-sosok dipahat ke dalam permukaan): altar rumah dari ibu kota baru Akhenaten di Amarna.</p>
      <p>Akhenaten memutus agama lama dan menjadikan <b>Aten</b>, cakram matahari, satu-satunya dewa negara. Di sini Aten bersinar di atas keluarga kerajaan, sinarnya berakhir pada tangan-tangan, sebagian memegang <b>ankh</b>, tanda kehidupan. Sang raja dan ratu duduk berhadapan; ia mengangkat seorang putri untuk menciumnya, yang lain bermain di pangkuan dan bahu Nefertiti.</p>
      <p><b>Gaya Amarna</b> adalah penyimpangan yang disengaja dari kanon: kepala panjang, bahu sempit, perut lembut dan pinggul lebar, garis tepi yang melengkung, dan sebuah keluarga yang ditampilkan dengan kelembutan, bukan keformalan. Hanya raja dan keluarganya yang dapat mendekati Aten secara langsung; altar semacam ini memungkinkan para punggawa menyembahnya melalui mereka. Setelah Akhenaten wafat dewa-dewa lama dan gaya lama kembali, dan Amarna ditinggalkan.</p>
      <p>Dalam ujian: periode Amarna sebagai “reformasi budaya dan revolusi gaya” menurut CED, sebuah jeda singkat dalam tradisi panjang.</p>
      <p>Gambar ini: ${red("sinar Aten")} yang menjangkau ke bawah ke arah keluarga, ${blue('daughters')} berwarna biru.</p>`,
    cam: { target: [ST.amarna, 1.7, 0], az: 0, el: 6, dist: 13 }, lit: 'aten', look: {}, scene: 'amarna',
    fig: "Sinar yang berakhir pada tangan",
  },
  {
    kicker: '2.1', title: "Penghakiman terakhir Hunefer", sub: "halaman dari Kitab Orang Mati",
    body: `
      ${plate(24)}
      <p class="lede">Sebuah papirus berlukis setinggi sekitar ${M.HUNEFER.cm} cm, dari makam Hunefer, seorang juru tulis kerajaan: selembar <b>Kitab Orang Mati (Book of the Dead)</b>-nya, mantra-mantra yang menuntun orang mati melewati dunia bawah.</p>
      <p>Dibaca dari kiri ke kanan, lukisan ini adalah <b>narasi berkesinambungan</b>. Dewa berkepala serigala <b>Anubis</b> menuntun Hunefer masuk, lalu mengurus timbangan tempat hatinya ditimbang terhadap bulu <b>Maat</b> (kebenaran, tatanan). Ammit, sebagian buaya, sebagian singa, sebagian kuda nil, menunggu untuk melahap hati yang berat oleh dosa. <b>Thoth</b> yang berkepala ibis mencatat hasilnya; <b>Horus</b> menghadapkan Hunefer yang dinyatakan benar kepada <b>Osiris</b> yang bertakhta, dengan Isis dan Nephthys di belakangnya. Pada pita di atasnya, Hunefer berlutut di hadapan para dewa.</p>
      <p>Sosok-sosoknya mengikuti konvensi: tampak gabungan, garis dasar, skala hierarkis (Osiris bertakhta di bawah kanopi). Teks dan gambar bekerja bersama, seperti dalam naskah.</p>
      <p>Dalam ujian: kepercayaan pemakaman Mesir, penghakiman dan kelahiran kembali, serta narasi yang dibaca berurutan.</p>
      <p>Gambar: timbangan, setelah disentuh, berayun dan berhenti seimbang: ${red('heart')} tidak lebih berat daripada ${blue('feather')}.</p>`,
    cam: { target: [ST.hunefer, 1.4, 0], az: 0, el: 10, dist: 22 }, lit: 'heart', look: {}, scene: 'hunefer',
    fig: "Hati melawan bulu",
  },
  {
    kicker: '2.1', title: "Lamassu dari benteng Sargon II", sub: "penjaga gerbang istana",
    body: `
      ${plate(25)}
      <p class="lede">Di gerbang ibu kota baru Sargon II di Dur Sharrukin (Khorsabad) berdiri pasangan-pasangan <b>lamassu</b>: banteng bersayap berkepala manusia berjanggut, dipahat dari balok alabaster tunggal setinggi sekitar ${M.LAMASSU.m} m.</p>
      <p>Lamassu adalah sebagian relief, sebagian patung bulat, yang masih menyatu dengan dinding gerbang. Dilihat dari depan, makhluk itu berdiri diam, kedua kaki depannya rapat; dilihat dari samping, ia melangkah maju dengan empat kaki. Bersama-sama itu menjadi <b>${M.LAMASSU.legs} kaki</b>: pemahat menampilkan setiap tampak secara utuh, bukan satu tubuh yang dilihat dari satu titik.</p>
      <p>Topi bertanduk menandai keilahian; kepala manusia melambangkan kecerdasan, tubuh banteng kekuatan, sayap kecepatan elang. Lamassu bersifat <b>apotropaik</b>: menolak yang jahat dan membuat siapa pun yang masuk terpesona. Istana Neo-Asiria, yang dibentengi kuat, memaklumkan kekuasaan raja, seperti dikatakan CED; relief di dalamnya menampilkan kampanye dan perburuannya.</p>
      <p>Dalam ujian: kelima kaki (pandangan konseptual, bukan optik), dan seni istana sebagai propaganda kerajaan.</p>
      <p>Gambar memutar lamassu dari depan ke samping dan kembali: ${red("kaki kelima")} muncul.</p>`,
    cam: { target: [ST.lamassu, 1.4, 0], az: 0, el: 10, dist: 16 }, lit: 'fifth', look: {}, scene: 'lamassu',
    fig: "Lima kaki, dua tampak",
  },
  {
    kicker: '2.1', title: "Agora Athena", sub: "jantung terbuka sebuah demokrasi",
    body: `
      ${plate(26)}
      <p class="lede">Agora Athena menjadi pusat kota selama sekitar tujuh ratus lima puluh tahun, dari sekitar ${-M.AGORA_SPAN[0]} SM hingga ${M.AGORA_SPAN[1]} M: ruang terbuka yang dikelilingi bangunan publik, dilintasi <b>Jalan Panatenaia</b> yang menuntun arak-arakan besar kota menuju Akropolis.</p>
      <p>Karya dalam CED adalah sebuah <b>denah</b>, karena bangunannya sebagian besar hanya bertahan sebagai fondasi. Di sisi barat berdiri bangunan-bangunan demokrasi: <b>Bouleuterion</b>, tempat dewan bersidang, dan <b>Tholos</b> yang bundar, tempat komite tetapnya makan dan tidur. <b>Stoa</b> yang panjang (serambi berkolom beratap) berjajar di sekeliling lapangan, dipakai untuk perdagangan, pengadilan, dan filsafat: Zeno mengajar di Stoa Berlukis, dan kaum Stoa dinamai menurutnya. Di bukit sebelah barat berdiri Kuil Hephaistos.</p>
      <p>Agora berubah pada setiap periode. Raja-raja Helenistik menyumbangkan stoa (Stoa Attalos, panjangnya sekitar 115 m, dibangun kembali pada 1950-an); di bawah Romawi sebuah gedung konser, Odeion Agrippa, memenuhi pusat yang terbuka.</p>
      <p>Dalam ujian: arsitektur yang melayani cita-cita kewargaan (demokrasi, debat, perdagangan), dan sebuah situs yang tumbuh selama berabad-abad.</p>
      <p>Gambar menaikkan bangunan-bangunan periode demi periode: ${red('red')} milik dewan, ${blue('blue')} Jalan Panatenaia.</p>`,
    cam: { target: [ST.agora - 0.5, 0, 0], az: 0, el: 60, dist: 56 }, lit: 'ag_civic', look: {}, scene: 'agora',
    fig: "Sebuah denah, periode demi periode",
  },
  {
    kicker: '2.1', title: "Kore Peplos dari Akropolis", sub: "seorang gadis berlukis, dan siapa dia mungkin",
    body: `
      ${plate(28)}
      <p class="lede">Seorang perempuan muda berdiri setinggi sekitar ${M.KORE.m} m, dari marmer dengan detail yang dicat, ditemukan di Akropolis pada ${M.KORE.found}. Ia terkubur di antara puing setelah bangsa Persia menjarah Athena pada 480 SM.</p>
      <p>Sebuah <b>kore</b> (gadis; jamak korai) adalah padanan perempuan berbusana dari kouros. Posenya frontal, kaki rapat, dan ia memiliki <b>senyum Arkais</b>. Lengan kanannya terkulai di sisi tubuh; lengan bawah kirinya, kini hilang, terulur ke depan dan mungkin memegang persembahan, dipahat terpisah dan dipasang pada lubang.</p>
      <p>Ia dinamai menurut <b>peplos</b>, gaun wol tebal yang tampak dikenakannya. Sisa cat menceritakan kisah lain: sisa itu menunjukkan pita-pita hewan berlari di bagian depan, dan sebagian sarjana, di antaranya Vinzenz Brinkmann dalam rekonstruksi bercatnya, membaca gaun itu sebagai busana seorang dewi, sehingga ia bukan gadis persembahan melainkan seorang dewi, Artemis atau Athena. Patung Yunani dahulu dicat; warna putihnya adalah akibat hilangnya warna, bukan wujud aslinya.</p>
      <p>Dalam ujian: tipe kore, gaya Arkais, dan penafsiran yang berubah karena bukti baru (analisis cat).</p>
      <p>Gambar: ${red("lengan bawah yang hilang")} berwarna merah, dan ${blue('paint')}-nya, datang dan pergi.</p>`,
    cam: { target: [ST.kore, 1.5, 0], az: 16, el: 8, dist: 12 }, lit: 'kore', look: {}, scene: 'kore',
    fig: "Lengan bawah terulur, dan cat",
  },
  {
    kicker: '2.1', title: "Sarkofagus Pasangan Suami Istri", sub: "pasangan Etruria di perjamuan abadi",
    body: `
      ${plate(29)}
      <p class="lede">Sepasang suami istri berbaring bersama di dipan perjamuan, setinggi ${M.SPOUSES.h} m dan sepanjang ${M.SPOUSES.l} m, dari terakota, ditemukan pada ${M.SPOUSES.found} di pemakaman Banditaccia di Cerveteri. Meskipun namanya demikian, benda ini menyimpan abu hasil kremasi.</p>
      <p>Mereka bersandar pada bantal, lengannya merangkul bahu sang istri, tangan-tangan mereka dulu memegang cangkir, parfum, atau makanan. Wajah mereka memiliki senyum Arkais dan mata sipit seperti buah badam, rambut mereka jatuh dalam kepang panjang, tubuh menjadi pipih di bawah pinggang: tubuh bagian atas memikul kehidupan karya ini.</p>
      <p>Sang istri berbaring di perjamuan sebagai setara suaminya. Perempuan Yunani berstatus tinggi tidak makan bersama laki-laki, dan penulis Yunani terkejut oleh adat Etruria; sarkofagus ini menunjukkan bahwa perempuan Etruria ikut serta dalam kehidupan publik dan sosial. Tanah liat memungkinkan karya besar dimodel dan dibakar: karya ini dibuat dalam dua belahan.</p>
      <p>Dalam ujian: seni pemakaman Etruria, perjamuan dalam kematian, dan status perempuan sebagai konteks.</p>
      <p>Gambar: ${red('wife')} dan ${blue('husband')}, berbaring bersama di satu dipan.</p>`,
    cam: { target: [ST.spouses, 1.1, 0], az: 12, el: 14, dist: 15 }, lit: 'wife', look: {}, scene: 'spouses',
    fig: "Berbaring bersama",
  },
  {
    kicker: '2.1', title: "Makam Triclinium", sub: "ruang makan berlukis untuk orang mati",
    body: `
      ${plate(32)}
      <p class="lede">Sebuah makam bilik yang dipahat pada tufa lunak di Tarquinia, ditemukan pada ${M.TRICLINIUM.found}, dindingnya dilukis dengan fresko: perjamuan di dinding belakang, penari dan pemusik di dinding samping.</p>
      <p>Makam ini dinamai menurut <b>triclinium</b>, ruang makan dengan tiga dipan. Di dinding belakang pasangan-pasangan berbaring di dipan, dilayani para pelayan; di dinding samping laki-laki dan perempuan menari di antara pepohonan dan burung, dengan lira dan seruling ganda. Sosok-sosoknya hidup, diberi garis tepi dan diisi warna datar; langit-langitnya dilukis sebagai atap berbentuk gable, sehingga bilik ini adalah sebuah rumah.</p>
      <p>Makam itu adalah rumah bagi orang mati, dan perjamuan serta tarian itu mungkin menunjukkan pesta pemakaman, atau kehidupan yang akan dilanjutkan orang mati. Lukisan-lukisannya dilepas dari dinding untuk dilestarikan dan kini berada di museum di Tarquinia. Seni Etruria dikenal terutama dari makam-makamnya dan dari apa yang dikatakan para penulis luar: sedikit sekali sastra Etruria yang bertahan.</p>
      <p>Dalam ujian: praktik pemakaman, makam yang menyerupai rumah, dan seberapa banyak budaya Etruria direkonstruksi dari makam-makamnya.</p>
      <p>Gambar: ruangan dibelah terbuka, ${red('banqueters')} di dinding belakang, ${blue('dancers')} di dinding samping.</p>`,
    cam: { target: [ST.triclinium, 1.2, 0], az: 26, el: 20, dist: 18 }, lit: 'banquet', look: {}, scene: 'triclinium',
    fig: "Perjamuan di dinding",
  },
  {
    kicker: '2.1', title: "Krater Niobid", sub: "sosok-sosok dalam ruang, pada vas figur merah",
    body: `
      ${plate(33)}
      <p class="lede">Sebuah krater kaliks (mangkuk lebar untuk mencampur anggur dengan air), setinggi ${M.KRATER.cm} cm, dilukis di Athena oleh seniman yang disebut <b>Pelukis Niobid</b> dan ditemukan di Orvieto, di Etruria.</p>
      <p>Dalam teknik <b>figur merah (red-figure)</b>, pelukis menutupi latar dengan lapisan kilap hitam dan membiarkan sosok-sosoknya berwarna tanah liat, menggambar detailnya dengan kuas. Di satu sisi Apollo dan Artemis memanah anak-anak Niobe, yang membanggakan bahwa ia punya lebih banyak anak daripada ibu mereka: kisah kesombongan yang dihukum. Di sisi lain, Herakles dan Athena berdiri di antara para pahlawan.</p>
      <p>Sosok-sosoknya tidak berdiri pada satu garis di bagian bawah. Mereka berdiri pada beberapa <b>garis dasar</b> dengan ketinggian berbeda, naik turun di lereng bukit, sebagian tersembunyi sebagian oleh medan: upaya menampilkan ruang. Ini mungkin mencerminkan lukisan dinding Polygnotos yang telah hilang, yang digambarkan penulis kuno dengan cara demikian.</p>
      <p>Dalam ujian: teknik figur merah, gerak menuju kedalaman ruang, dan vas Yunani yang diperdagangkan ke Etruria (bangsa Etruria sangat menghargainya).</p>
      <p>Gambar memutar krater: ${red("garis dasar")} pada ketinggian berbeda, sosok-sosok berdiri di atasnya.</p>`,
    cam: { target: [ST.krater, 1.6, 0], az: 0, el: 16, dist: 14 }, lit: 'grounds', look: {}, scene: 'krater',
    fig: "Garis dasar pada ketinggian berbeda",
  },
  {
    kicker: '2.1', title: "Stela makam Hegeso", sub: "duka yang tenang di Athena Klasik",
    body: `
      ${plate(36)}
      <p class="lede">Sebuah penanda makam marmer setinggi sekitar ${M.HEGESO.m} m dari pemakaman Kerameikos di Athena, ditemukan pada ${M.HEGESO.found}. Inskripsinya menyebut Hegeso, putri Proxenos.</p>
      <p>Hegeso duduk di kursi, kakinya di atas bangku kecil, dan memandang sesuatu yang diambilnya dari kotak perhiasan yang disodorkan pelayannya: sebuah kalung, dahulu dicat, kini hilang. Adegan itu dibingkai seperti fasad kuil kecil (<b>naiskos</b>), dengan pilaster dan pedimen. Busananya melekat dan jatuh dalam lipatan dalam; sosok-sosoknya tenang, diidealkan, dan menghadap ke dalam: ketenangan Klasik.</p>
      <p>Stele ini menampilkan perempuan dari keluarga berada dalam peran domestik yang diharapkan darinya (perhiasan sebagai mas kawin dan penanda status). Stele ini menghormati yang meninggal dan menghibur yang hidup, seperti banyak relief makam Athena pada akhir abad kelima, dan dikaitkan dengan bengkel Kallimachos.</p>
      <p>Dalam ujian: gaya Klasik dalam karya pribadi dan pemakaman, serta peran gender yang dicatatnya.</p>
      <p>Gambar: ${red("Hegeso")} duduk, ${blue('maid')} berdiri, dan kalung merah yang dahulu ditampilkan oleh cat.</p>`,
    cam: { target: [ST.hegeso, 1.8, 0], az: 0, el: 6, dist: 14 }, lit: 'hegeso', look: {}, scene: 'hegeso',
    fig: "Kalung yang dahulu dicat",
  },
  {
    kicker: '2.1', title: "Altar Agung Zeus dan Athena di Pergamon", sub: "para dewa melawan raksasa, melampaui bingkai",
    body: `
      ${plate(38)}
      <p class="lede">Sebuah altar monumental yang dibangun di Pergamon, kerajaan Helenistik di Asia Kecil, sekitar 175 SM: sebuah panggung dengan kolonade Ionia di atasnya dan tangga besar yang dipotong di bagian depannya. Digali pada ${M.PERG.dug}, altar ini dibawa ke Berlin, tempat ia dibangun kembali di sebuah museum.</p>
      <p>Di sekeliling dasarnya membentang sebuah friz sepanjang sekitar ${M.PERG.frieze} m dan setinggi ${M.PERG.fh} m: <b>Gigantomakhi</b>, pertempuran para dewa melawan raksasa. Athena menjambak seorang raksasa saat Nike memahkotainya; Zeus melontarkan petir. Sosok-sosoknya dipahat dalam relief sangat tinggi, menggeliat, menegang, wajah penuh rasa sakit: drama dan emosi <b>Helenistik</b>. Di dekat tangga beberapa raksasa merangkak keluar dari friz ke anak tangga yang didaki para penyembah, menembus batas antara seni dan ruang penonton.</p>
      <p>Mitos itu membawa pesan: raja-raja Attalos telah mengalahkan bangsa Galia, dan kemenangan para dewa atas raksasa dibaca sebagai kemenangan peradaban atas barbarisme, dengan Pergamon sebagai Athena yang baru.</p>
      <p>Dalam ujian: gaya Helenistik (drama, gerak, emosi) dan mitos sebagai propaganda politik.</p>
      <p>Gambar: ${red('frieze')} di sekeliling dasar, dan ${blue('giants')} memanjat keluar ke tangga.</p>`,
    cam: { target: [ST.pergamon, 0.9, 0.6], az: 26, el: 22, dist: 26 }, lit: 'frieze', look: {}, scene: 'pergamon',
    fig: "Friz yang meluap ke tangga",
  },
  {
    kicker: '2.1', title: "Mosaik Alexander dari Rumah Faun", sub: "lukisan Yunani, disalin dalam batu",
    body: `
      ${plate(40)}
      <p class="lede">Sebuah mosaik lantai dari Rumah Faun di Pompeii, bidang bergambarnya berukuran sekitar ${M.MOSAIC.w} × ${M.MOSAIC.h} m, tersusun dari ${M.MOSAIC.tesserae} batu kecil yang dipotong (<b>tesserae</b>).</p>
      <p>Mosaik ini menampilkan Alexander Agung menyerbu dari kiri, tanpa penutup kepala, ke arah raja Persia Darius III. Darius, di keretanya, menoleh ke belakang dengan lengan terulur saat kusirnya mencambuk kuda-kuda untuk melarikan diri. Pertempuran itu mungkin Issus (333 SM). Tombak-tombak melawan langit, seekor kuda dilihat dari belakang dengan <b>foreshortening</b> yang tajam, wajah seorang prajurit terpantul di perisai, bayangan dan sorotan cahaya: ilusi ruang dan volume ini milik seorang pelukis.</p>
      <p>Mosaik ini hampir pasti salinan lukisan Yunani sekitar 315 SM, mungkin karya Philoxenos dari Eretria, yang kini hilang. Sebuah keluarga Romawi kaya di Pompeii memasangnya di rumah mereka sedikit lebih dari dua abad kemudian: bangsa Romawi mengagumi dan mengoleksi seni Yunani, dan salinan seperti inilah cara sebagian besarnya bertahan.</p>
      <p>Dalam ujian: mosaik sebagai bukti lukisan Yunani yang hilang, selera Romawi terhadap model Yunani, dan drama kepala yang menoleh.</p>
      <p>Gambar menyusun tesserae, lalu menarik kembali ${red("Serbuan Alexander")} dan ${blue("Tatapan Darius")}.</p>`,
    cam: { target: [ST.mosaic, 1.65, 0], az: 0, el: 6, dist: 18 }, lit: 'alexander', look: {}, scene: 'mosaic',
    fig: "Serbuan dan kepala yang menoleh",
  },
  {
    kicker: '2.1', title: "Petinju duduk", sub: "seorang juara setelah pertarungan",
    body: `
      ${plate(41)}
      <p class="lede">Seorang petinju perunggu, setinggi ${M.BOXER.m} m, duduk lunglai di atas batu, tangannya yang bersarung menumpu pada lutut, kepalanya menengadah dan menoleh ke samping. Ia ditemukan di Roma pada ${M.BOXER.found}, terkubur dengan hati-hati.</p>
      <p>Pematung Helenistik menampilkan apa yang dilewatkan pematung Klasik: usia, rasa sakit, kelelahan. Sang petinju adalah atlet yang kuat, tetapi hidungnya patah, telinganya bengkak, wajahnya terluka; tembaga sisipan menandai darah. Ia mengenakan <b>caestus</b>, tali kulit yang dililitkan di tangan. Apakah ia menengadah kepada seseorang yang memanggilnya, kepada lawan berikutnya, kepada penonton? Momennya dibiarkan terbuka.</p>
      <p>Patung ini dicor dengan metode <b>lilin hilang (lost-wax)</b> dalam beberapa bagian lalu disambung: perunggu memungkinkan pose yang terbuka terhadap ruang di sekelilingnya. Sedikit perunggu kuno yang bertahan, karena kebanyakan dilebur untuk diambil logamnya.</p>
      <p>Dalam ujian: naturalisme dan emosi Helenistik, dibandingkan dengan atlet ideal periode Klasik (Doryphoros).</p>
      <p>Gambar: ${red('head')}-nya menengadah, ${blue('gloves')}-nya beristirahat.</p>`,
    cam: { target: [ST.boxer, 1.1, 0], az: 20, el: 10, dist: 12 }, lit: 'boxer', look: {}, scene: 'boxer',
    fig: "Seorang petinju, menengadah",
  },
  {
    kicker: '2.1', title: "Pantheon", sub: "kubah yang memuat sebuah bola",
    body: `
      ${plate(46)}
      <p class="lede">Sebuah kuil untuk semua dewa, dibangun kembali di Roma pada masa kaisar Hadrianus. Rotundanya selebar ${P.d} m dan setinggi ${P.d} m dari lantai hingga puncak kubah: sebuah bola berukuran itu akan pas persis di dalamnya.</p>
      <p>Kubahnya terbuat dari <b>beton</b>, dituang di atas bekisting kayu, tebal di bagian dasar dan menipis ke arah puncak, agregatnya makin ringan (batu apung) seiring naik. Kubah itu diringankan lagi oleh <b>koffer (coffer)</b>, ${P.rings} lingkaran yang masing-masing berisi ${P.coffers} panel cekung, dan terbuka di puncak pada <b>oculus</b>, selebar sekitar ${P.oculus} m, satu-satunya sumber cahaya. Seiring berjalannya hari, cakram sinar matahari bergerak melintasi koffer dan dinding.</p>
      <p>Di luar, sebuah <b>portiko</b> dengan ${P.cols} kolom granit, ${P.front} di sepanjang bagian depan, dengan pedimen, tampak seperti kuil Yunani; portiko itu menyembunyikan tambur dari siapa pun yang mendekat, sehingga ruang luas di dalamnya mengejutkan. Inskripsinya menyebut Marcus Agrippa, yang membangun Pantheon sebelumnya: Hadrianus mempertahankannya. Bangunan ini bertahan sebagai gereja sejak 609 M.</p>
      <p>Dalam ujian: beton Romawi dan kubah sebagai inovasi teknis, penyatuan serambi Yunani dengan rotunda Romawi, dan interior yang bersifat kosmis.</p>
      <p>Gambar membelah rotunda: ${red('sphere')} yang pas di dalamnya, dan ${blue('sunlight')} melalui oculus.</p>`,
    cam: { target: [ST.pantheon - 1.5, 2.0, 0], az: 18, el: 24, dist: 26 }, lit: 'sphere', look: {}, scene: 'pantheon',
    fig: "Bola di dalam kubah",
  },
  {
    kicker: '2.1', title: "Sarkofagus Pertempuran Ludovisi", sub: "pertempuran yang padat, seorang jenderal yang tenang",
    body: `
      ${plate(47)}
      <p class="lede">Sebuah sarkofagus marmer setinggi ${M.LUDO.m} m, ditemukan di Roma pada ${M.LUDO.found}, bagian depannya dipahat dalam relief sangat tinggi dengan bangsa Romawi melawan orang barbar (bangsa Goth, sosok-sosok berjanggut).</p>
      <p>Tidak ada tanah dan tidak ada ruang: tubuh-tubuh memenuhi bidang dari tepi ke tepi (<b>horror vacui</b>). Tatanannya bersifat moral, bukan fisik: bangsa Romawi, berbaju zirah dan menguasai keadaan, di atas; orang barbar, jatuh dan terinjak, di bawah. Di tengah atas sang jenderal menunggang kuda tanpa penutup kepala dengan lengan terlempar, tenang di tengah kekacauan, tak tersentuh pertempuran. Tanda X di dahinya mungkin tanda pengikut Mithras; ia telah diidentifikasi, secara tentatif, sebagai Hostilian, putra kaisar Decius.</p>
      <p>Gayanya bergerak menjauh dari keseimbangan Klasik menuju <b>Kekaisaran Akhir</b>: sosok-sosok berdesakan dan bertumpuk, sang pahlawan dipisahkan oleh posisinya. Penguburan dalam sarkofagus telah menggantikan kremasi di kalangan Romawi kaya pada masa itu.</p>
      <p>Dalam ujian: hierarki yang ditunjukkan lewat penempatan, horror vacui, dan perubahan Kekaisaran Akhir.</p>
      <p>Gambar memenuhi bagian depan, sosok demi sosok: ${red('general')} yang terakhir, ${blue('barbarians')} di bawah.</p>`,
    cam: { target: [ST.ludovisi, 1.2, 0.5], az: 6, el: 10, dist: 15 }, lit: 'general', look: {}, scene: 'ludovisi',
    fig: "Tak ada ruang tersisa",
  },
  {
    kicker: '2.2', title: "Kouros Anavysos", sub: "langkah gaya Mesir, dibebaskan dari balok",
    body: `
      ${plate(27)}
      <p class="lede">Seorang pemuda telanjang, setinggi sekitar ${M.KOUROS.m} m, dari marmer dengan sisa cat, dibuat untuk berdiri di atas sebuah makam di Anavysos, dekat Athena. Inskripsi pada alasnya meminta pelintas untuk berhenti dan berduka atas Kroisos, yang dibunuh Ares, dewa perang, saat bertempur di barisan depan.</p>
      <p>Sebuah <b>kouros</b> (pemuda; jamak kouroi) adalah tipe berdiri laki-laki Yunani Arkais. Posenya berasal dari Mesir: frontal, kaki kiri di depan, lengan di sisi tubuh, kepalan tangan menggenggam, seperti pada Menkaura. Tetapi kouros telanjang, dan ia berdiri bebas dari balok: tanpa lempeng di punggung, batu dipotong habis di antara kaki dan lengan.</p>
      <p>Kouros Anavysos termasuk Arkais akhir: otot yang membulat dan menggembung, bukan pola datar kouroi yang lebih awal, dengan <b>senyum Arkais</b>, rambut yang digayakan, dan sisa cat. Ia bukan potret Kroisos melainkan ideal masa muda dan kematian heroik.</p>
      <p>Dalam ujian (2.2): kontinuitas dengan kanon Mesir dan perubahan darinya, kasus paling jelas satu budaya mengambil bentuk budaya lain.</p>
      <p>Gambar: ${red('kouros')}, melangkah maju, dan ${blue('block')} yang tetap menyatu dengan sosok-sosok Mesir, memudar.</p>`,
    cam: { target: [ST.kouros, 1.6, 0], az: 22, el: 8, dist: 13 }, lit: 'kouros', look: {}, scene: 'kouros',
    fig: "Keluar dari balok",
  },
  {
    kicker: '2.2', title: "Doryphoros (Pembawa Tombak)", sub: "Kanon Polykleitos, dan contrapposto",
    body: `
      ${plate(34)}
      <p class="lede">Spear Bearer karya Polykleitos adalah patung perunggu dari sekitar 450–440 SM, kini hilang; karya ini bertahan dalam salinan marmer Romawi, yang terbaik dari Pompeii, setinggi ${M.DORY.m} m.</p>
      <p>Polykleitos menulis sebuah risalah, <b>Kanon (Canon)</b>, yang menguraikan proporsi ideal, tiap bagian menjadi ukuran bagi yang lain (kepala sekitar sepertujuh tinggi pada sosok ini); patung itu mewujudkannya. Posenya adalah <b>contrapposto</b>: berat bertumpu pada kaki kanan, kaki kiri rileks dan ditekuk; pinggul miring ke satu arah, bahu ke arah lain; tubuh melengkung membentuk S. Keseimbangan ketegangan dan relaksasi mengalir di sepanjang sosok, lengan melawan kaki.</p>
      <p>Kouros berdiri; Doryphoros dapat bergerak. Inilah ideal Klasik: tubuh sempurna, tenang, diidealkan, harmonis, seperti dikatakan CED, mengungkapkan nilai harmoni dan keteraturan. Salinan marmernya memerlukan penopang batang pohon yang tidak diperlukan oleh versi perunggu.</p>
      <p>Dalam ujian (2.2): perubahan dari kouros Arkais ke sosok Klasik, dan salinan Romawi sebagai bukti (serta perubahannya).</p>
      <p>Gambar menggeser beratnya: ${red("garis pinggul")} dan ${blue("garis bahu")} miring ke arah berlawanan; batang di sampingnya menandai ${M.DORY.heads} tinggi kepala.</p>`,
    cam: { target: [ST.doryphoros + 0.4, 1.7, 0], az: 8, el: 6, dist: 13 }, lit: 'hips', look: {}, scene: 'doryphoros',
    fig: "Contrapposto, dan Kanon",
  },
  {
    kicker: '2.2', title: "Augustus dari Prima Porta", sub: "seorang kaisar dalam sikap Doryphoros",
    body: `
      ${plate(43)}
      <p class="lede">Patung marmer kaisar pertama Roma, setinggi ${M.AUG.m} m, ditemukan pada ${M.AUG.found} di vila istrinya, Livia, di Prima Porta, di luar Roma.</p>
      <p>Tubuhnya adalah <b>Doryphoros</b>: contrapposto dan proporsi yang sama, dipinjam untuk menjadikan Augustus sebuah ideal. Wajahnya muda dan tenang (ia akan digambarkan demikian sepanjang hidupnya). Lengan kanannya yang terangkat adalah gestur seorang orator yang berbicara kepada pasukan (<b>adlocutio</b>). Pada baju zirah dadanya, bangsa Parthia mengembalikan panji militer Romawi yang pernah mereka rebut, keberhasilan diplomatik pada ${-M.AUG.standards} SM, di antara para dewa dan personifikasi.</p>
      <p>Di dekat kaki kanannya, <b>Cupid</b> menunggang lumba-lumba: Cupid adalah putra Venus, yang diklaim sebagai leluhur keluarga Augustus; kakinya yang telanjang mungkin menyiratkan seorang pahlawan atau dewa. Patung ini menyatukan bentuk Yunani dengan pesan politik Romawi: perdamaian (<b>Pax Romana</b>) melalui kemenangan, seorang kaisar yang dekat dengan yang ilahi.</p>
      <p>Dalam ujian (2.2): peminjaman model Yunani oleh Romawi, dan potret sebagai propaganda.</p>
      <p>Gambar: ${red("lengan terangkat")}, dan ${blue("Doryphoros")} di bawahnya, datang dan pergi.</p>`,
    cam: { target: [ST.augustus, 1.8, 0], az: 14, el: 6, dist: 13 }, lit: 'augustus', look: {}, scene: 'augustus',
    fig: "Doryphoros, dijadikan kaisar",
  },
  {
    kicker: '2.2', title: "Colosseum (Amfiteater Flavia)", sub: "Ordo Yunani pada beton Romawi",
    body: `
      ${plate(44)}
      <p class="lede">Amfiteater untuk pertarungan gladiator dan perburuan hewan, dimulai oleh Vespasianus dan dibuka oleh putranya Titus pada 80 M, di bekas danau istana Nero: tanah yang diambil Nero untuk dirinya sendiri, dikembalikan kepada rakyat.</p>
      <p>Bentuknya elips sekitar ${C.a} × ${C.b} m dan setinggi ${C.h} m, dengan tempat duduk untuk sekitar ${C.seats}. Di bawah tempat duduk, sistem lengkung tong dari <b>beton</b> dan dinding radial menopang penonton dan memungkinkan mereka keluar masuk lewat ${C.arches} lengkung di setiap lantai. Rekayasanya Romawi; hiasannya Yunani. Fasadnya menumpuk orde-orde: setengah kolom Tuskan (Doria Romawi) di lantai dasar, Ionia di lantai kedua, Korintus di lantai ketiga, dan pilaster Korintus di attic. Semuanya tidak menopang apa pun: mereka membingkai lengkung-lengkung.</p>
      <p>Hiburan gratis adalah cara memenangkan hati rakyat (roti dan sirkus). Bangunan ini adalah hadiah dari dinasti Flavia, sekaligus monumen bagi mereka.</p>
      <p>Dalam ujian (2.2): perpaduan Romawi antara orde Yunani yang dipinjam dan teknologinya sendiri (beton, lengkung, kubah).</p>
      <p>Gambar ini mendirikan keempat lantai dan membelahnya untuk memperlihatkan ${red('vaults')} di bawah tempat duduk.</p>`,
    cam: { target: [ST.colosseum, 1.4, 0], az: 12, el: 34, dist: 32 }, lit: 'vaults', look: {}, scene: 'colosseum',
    fig: "Lengkung, orde, kubah",
  },
  {
    kicker: '2.3', title: "Kuil pemakaman Hatshepsut", sub: "teras-teras seorang firaun perempuan di tebing",
    body: `
      ${plate(21)}
      <p class="lede">Di Deir el-Bahri, di seberang Sungai Nil dari Thebes, Hatshepsut membangun kuil untuk pemujaan dirinya sendiri dan dewa Amun: ${M.HAT.terraces} teras yang naik ke arah tebing, dihubungkan oleh jalan landai pada satu sumbu, masing-masing berhadapan dengan barisan kolom.</p>
      <p>Hatshepsut memerintah sebagai firaun, bukan sebagai ratu, dan kuil ini adalah klaimnya atas legitimasi. Reliefnya menceritakan kelahiran ilahinya sebagai putri Amun dan ekspedisi dagangnya ke Punt; patung-patung menampilkannya dengan penutup kepala dan janggut palsu raja, kadang sebagai sphinx. Pejabatnya Senenmut dianggap sebagai perancangnya. Teras dan pilar kuil yang horizontal menjawab tebing yang vertikal, dan bangunan itu tampak tumbuh dari batu.</p>
      <p>Setelah ia wafat penerusnya, Thutmose III, menghancurkan banyak citranya dan menghapus namanya: sebuah tindakan memori politik. Kuil ini melayani arak-arakan festival Amun menyeberangi sungai.</p>
      <p>Dalam ujian (2.3): tujuan dan pelindung (seorang penguasa yang perlu membenarkan kekuasaannya) yang membentuk karya, dan penerimaannya setelah ia wafat.</p>
      <p>Gambar ini mendirikan teras-teras di tebing dan menaiki ${red('ramps')} pada sumbunya.</p>`,
    cam: { target: [ST.hatshepsut, 1.4, 0.5], az: 22, el: 26, dist: 34 }, lit: 'ramps', look: {}, scene: 'hatshepsut',
    fig: "Teras dan jalan landai",
  },
  {
    kicker: '2.3', title: "Makam Tutankhamun, peti jenazah terdalam", sub: "emas untuk keabadian",
    body: `
      ${plate(23)}
      <p class="lede">Howard Carter menemukan makam raja muda Tutankhamun di Lembah Para Raja pada ${M.TUT.found}, hampir utuh. Jenazah sang raja terbaring dalam tiga peti bersarang; yang terdalam adalah emas padat, ${M.TUT.kg} kg, bertatahkan enamel dan batu semimulia.</p>
      <p>Peti-peti itu berada dalam sarkofagus batu, di dalam empat kuil kecil kayu berlapis emas yang memenuhi ruang pemakaman. Yang terdalam menampilkan sang raja sebagai <b>Osiris</b>, dewa orang mati dan kelahiran kembali: lengan bersilang memegang <b>tongkat bengkok dan cambuk</b> kerajaan, janggut palsu, penutup kepala kerajaan, kobra dan burung hering dari Mesir Hilir dan Hulu di dahinya, sayap pelindung para dewi membungkus tubuhnya.</p>
      <p>Emas dianggap sebagai daging para dewa, tak dapat rusak: bahan itu sendiri melayani tujuannya. Makam itu dibuat tanpa khalayak selain sang raja dan para dewa; ketenarannya datang dari penemuannya, yang memicu gelombang ketertarikan populer pada Mesir di Barat.</p>
      <p>Dalam ujian (2.3): tujuan pemakaman, pemujaan kelahiran kembali, dan bahan sebagai makna.</p>
      <p>Gambar ini membuka kuil-kuil kecil, sarkofagus, dan dua peti secara bergantian, sampai ke ${red('gold')}.</p>`,
    cam: { target: [ST.tut, 1.2, 0], az: 14, el: 26, dist: 20 }, lit: 'gold', look: {}, scene: 'tut',
    fig: "Kuil kecil, sarkofagus, peti, emas",
  },
  {
    kicker: '2.3', title: "Aula Audiensi (apadana) Darius dan Xerxes", sub: "bangsa-bangsa sebuah kekaisaran, di Persepolis",
    body: `
      ${plate(30)}
      <p class="lede">Di sebuah teras di Persepolis, Darius I dan putranya Xerxes membangun <b>apadana</b>, aula penerimaan: persegi dengan ${A.hall} kolom, enam kali enam, dengan serambi di tiga sisi, ${A.total} kolom seluruhnya, setinggi sekitar ${A.m} m, dimahkotai kapital berupa bagian depan hewan yang saling membelakangi.</p>
      <p>Relief pada tangganya menampilkan ${A.delegations} delegasi dari bangsa-bangsa kekaisaran, masing-masing dengan pakaiannya sendiri, membawa hadiah (upeti) bagi sang raja: kain, bejana, hewan. Pengawal Persia dan Media berbaris di sisi lain. Sosok-sosoknya tenang dan teratur, diulang dalam arak-arakan, tak ada yang berkelahi atau menderita: citra sebuah kekaisaran yang damai dan terorganisasi, berkumpul di sekitar sang raja.</p>
      <p>Bangsa Persia Akhemeniyah memanfaatkan seni semua rakyat mereka (Asyur, Mesir, Yunani, Mesopotamia) dan menciptakan gaya mereka sendiri: apadana dibangun, kata sebuah prasasti Darius, oleh para perajin dari seluruh kekaisaran. Alexander Agung membakar Persepolis pada 330 SM.</p>
      <p>Dalam ujian (2.3): khalayak (mereka yang datang menghadap sang raja) dan tujuan (kekuasaan sang raja atas banyak bangsa) yang membentuk karya.</p>
      <p>Gambar ini: hutan kolom, dan ${red('delegations')} yang berbaris di sepanjang tangga.</p>`,
    cam: { target: [ST.apadana, 1.8, 1.2], az: 16, el: 26, dist: 40 }, lit: 'delegations', look: {}, scene: 'apadana',
    fig: "Kolom dan delegasi",
  },
  {
    kicker: '2.3', title: "Akropolis", sub: "Parthenon dan dewi kota",
    body: `
      ${plate(35)}
      <p class="lede">Setelah bangsa Persia menjarah Akropolis Athena pada 480 SM, Perikles membangunnya kembali dengan uang Liga Delos (aliansi Yunani yang dipimpin Athena). <b>Parthenon</b>, karya Iktinos dan Kallikrates, dibangun ${-PA.built[0]}–${-PA.built[1]} SM, dengan patung-patung di bawah arahan Phidias.</p>
      <p>Parthenon adalah kuil <b>Doria</b> dengan ${PA.ends} kolom di kedua ujungnya dan ${PA.sides} di sepanjang sisinya, ${PA.l} × ${PA.w} m, dengan sentuhan Ionia (fris menerus mengelilingi cella). Proporsinya mengikuti rasio, dan garis-garisnya sedikit melengkung: lantai naik di tengah, kolom menggembung (entasis) dan condong ke dalam, penyempurnaan yang membuatnya tampak lurus dan hidup. Di dalamnya berdiri Athena Parthenos karya Phidias dari emas dan gading, setinggi sekitar 12 m. Di dekatnya ada Propylaia (gerbang), kuil Ionia kecil Athena Nike, dan Erechtheion dengan serambi enam karyatid.</p>
      <p>Akropolis adalah untuk dewi Athena dan untuk kota Athena: arak-arakan Panathenaia mendakinya, fris menampilkan warga, pedimen menampilkan para dewa. Tujuannya religius dan politik, monumen bagi kota, demokrasinya, dan kekaisarannya.</p>
      <p>Dalam ujian (2.3): tujuan dan pelindung (Perikles, dana Liga Delos), khalayak (warga dalam arak-arakan).</p>
      <p>Gambar ini: ${red("Parthenon")} di atas batu, dan ${blue('procession')} naik melewati Propylaia.</p>`,
    cam: { target: [ST.acropolis - 2, 1, 0.5], az: 6, el: 34, dist: 46 }, lit: 'parthenon', look: {}, scene: 'acropolis',
    fig: "Parthenon dan arak-arakan",
  },
  {
    kicker: '2.3', title: "Rumah Vettii", sub: "rumah bekas budak yang dimerdekakan, dibangun untuk dilihat",
    body: `
      ${plate(39)}
      <p class="lede">Sebuah rumah di Pompeii, dibangun ulang setelah gempa ${M.VETTII.rebuilt[0]} M dan terkubur oleh Vesuvius pada ${M.VETTII.rebuilt[1]}, dimiliki dua bersaudara, Aulus Vettius Conviva dan Aulus Vettius Restitutus. Mereka adalah <b>freedmen</b>, bekas budak yang menjadi kaya lewat perdagangan.</p>
      <p><b>Domus</b> Romawi ditata pada satu sumbu. Dari jalan, lorong masuk yang sempit (<b>fauces</b>) terbuka ke <b>atrium</b>, aula dengan lubang di atap (compluvium) di atas kolam penampung air hujan (<b>impluvium</b>); di baliknya terdapat <b>peristilium</b>, taman yang dikelilingi kolom. Pandangan lurus menembus, dari pintu ke taman: rumah ini memang dimaksudkan untuk dilihat ke dalamnya.</p>
      <p>Dindingnya dilukis dalam <b>Gaya Keempat</b>: adegan mitologi berbingkai, seperti di ruang Ixion, ditempatkan di antara arsitektur lukisan dan bidang warna. Di pintu masuk, sebuah lukisan Priapus menimbang phallus-nya terhadap sekantong uang: kekayaan dan kesuburan, lelucon sekaligus kebanggaan. Rumah ini adalah panggung bagi kunjungan pagi para klien pemiliknya.</p>
      <p>Dalam ujian (2.3): para pelindung (uang baru, memamerkan status) dan khalayak (para tamu) yang membentuk rumah.</p>
      <p>Gambar ini: ${red('axis')} dari pintu ke taman, dan ${blue('impluvium')} di atrium.</p>`,
    cam: { target: [ST.vettii, 0, 0], az: 26, el: 48, dist: 32 }, lit: 'axis', look: {}, scene: 'vettii',
    fig: "Pintu, atrium, taman",
  },
  {
    kicker: '2.3', title: "Kepala seorang patrisius Romawi", sub: "usia tua sebagai kebajikan",
    body: `
      ${plate(42)}
      <p class="lede">Kepala potret marmer, setinggi sekitar ${M.PATR.cm} cm, dari Otricoli, dari akhir Republik Romawi: seorang lelaki tua dengan kerutan dalam.</p>
      <p>Gayanya adalah <b>verisme</b> (dari bahasa Latin <i>verus</i>, benar): pipi cekung, dahi berkerut, mulut tipis yang terkatup. Kerutannya dipertahankan, mungkin dilebih-lebihkan, karena bermakna: pengalaman, kesungguhan (<b>gravitas</b>), pengabdian kepada Republik. Ini kebalikan dari cita-cita Yunani, yang membuat tubuh muda dan wajah seragam.</p>
      <p>Keluarga patrisia menyimpan topeng lilin leluhur mereka (<b>imagines</b>) dan membawanya dalam arak-arakan pemakaman, sehingga masa lalu keluarga berdiri di belakang anggotanya yang hidup; potret veristik dari batu mungkin tumbuh dari kebiasaan itu. Wajah seorang lelaki, yang ditandai usia, adalah klaim politik: inilah rupa seumur hidup pengabdian publik.</p>
      <p>Dalam ujian (2.3): tujuan (menghormati leluhur dan menegaskan kedudukan keluarga) dan khalayaknya, serta verisme melawan idealisme Yunani.</p>
      <p>Gambar ini: ${red("kepala veristik")} dengan garis-garisnya, dan sebuah ${blue("kepala yang diidealkan")} di sampingnya.</p>`,
    cam: { target: [ST.patrician, 1.2, 0], az: 0, el: 8, dist: 15 }, lit: 'wrinkles', look: {}, scene: 'patrician',
    fig: "Setiap kerutan dipertahankan",
  },
  {
    kicker: '2.3', title: "Forum Trajanus", sub: "kolom yang dililit sebuah perang",
    body: `
      ${plate(45)}
      <p class="lede">Forum kekaisaran Roma yang terakhir dan terbesar, dirancang oleh Apollodoros dari Damaskus dan dibiayai dari jarahan penaklukan Trajanus atas Dacia (Rumania modern): halaman besar, <b>Basilika Ulpia</b>, dua perpustakaan, Kolom Trajan, dan di lereng bukit Pasar Trajan dari bata dan beton.</p>
      <p>Basilika, aula panjang dengan apsis di setiap ujung, menampung pengadilan dan perniagaan; denahnya, nave dengan lorong-lorong, diterangi klerestori, kelak membentuk gereja-gereja Kristen. Di belakangnya berdiri kolom setinggi ${T.feet} kaki Romawi (sekitar ${T.m} m). Fris sepanjang sekitar ${T.frieze} m melilitnya ${T.turns} kali, sebuah <b>narasi menerus</b> tentang Perang Dacia (${T.wars.join(' and ')} M) dengan ${T.figures.toLocaleString('en-US')} sosok: berbaris, membangun kemah, menyeberangi sungai, pengepungan, Trajanus berpidato kepada pasukannya. Abunya diletakkan di dasarnya.</p>
      <p>Fris itu hampir tak terbaca dari tanah; para penonton mungkin mengikutinya dari teras perpustakaan. Ini adalah monumen bagi kaisar sebagai jenderal dan pembangun, dan bagi pasukan.</p>
      <p>Dalam ujian (2.3): patronase dan propaganda kekaisaran; denah basilika; narasi kolom.</p>
      <p>Gambar ini melilitkan ${red('frieze')} ke atas kolom, dan menata ${blue('basilica')} di sampingnya.</p>`,
    cam: { target: [ST.trajan, 3.8, 0.8], az: 18, el: 14, dist: 30 }, lit: 'helix', look: {}, scene: 'trajan',
    fig: "Spiral dengan 23 lilitan",
  },
  {
    kicker: '2.3', title: "Kode Hammurabi", sub: "hukum yang diberikan oleh dewa matahari",
    body: `
      ${plate(19)}
      <p class="lede">Stela basal setinggi ${M.CODE.m} m, didirikan oleh Hammurabi, raja Babilonia, sekitar 1792–1750 SM. Seorang raja Elam membawanya sebagai jarahan ke Susa, di Iran masa kini, pada abad kedua belas SM; para penggali Prancis menemukannya di sana pada ${M.CODE.found}.</p>
      <p>Di bagian atas, dalam relief, Hammurabi berdiri di hadapan <b>Shamash</b>, dewa matahari dan keadilan, yang duduk di singgasana dengan lidah api naik dari bahunya dan menyerahkan tongkat dan cincin kepada sang raja, lambang wewenang. Tubuh Shamash tampak dari samping, mahkota bertanduknya menghadap kita (pandangan komposit); sambil duduk, ia tetap setinggi sang raja yang berdiri: dialah yang lebih agung. Di bawah dan di belakang, hukum-hukum tertulis dalam huruf paku: sekitar ${M.CODE.laws} pasal, masing-masing berbunyi “jika… maka…”, hukumannya sering disesuaikan dengan pangkat sosial pihak yang terlibat.</p>
      <p>Gambar itu memberi tahu khalayak mengapa harus patuh: hukum datang dari para dewa melalui sang raja. Teksnya adalah salah satu kitab hukum tertulis tertua yang masih ada; stela ini bersifat publik, monumen keadilan kerajaan.</p>
      <p>Dalam ujian (2.3): tujuan (mengesahkan hukum dan raja) yang membentuk bentuk (relief di atas teks).</p>
      <p>Gambar ini: ${red("Pemberian Shamash")} wewenang di atas, ${blue('laws')} memenuhi batu di bawah.</p>`,
    cam: { target: [ST.hammurabi, 2.5, 0], az: 8, el: 6, dist: 11 }, lit: 'relief', look: {}, scene: 'hammurabi',
    fig: "Wewenang dari atas",
  },
  {
    kicker: '2.4', title: "Kuil Minerva dan patung Apollo", sub: "kuil Etruria, dikenal dari Vitruvius",
    body: `
      ${plate(31)}
      <p class="lede">Kuil di Veii, dekat Roma, dibangun dari kayu, bata lumpur, dan tufa, dan hampir tak ada yang tersisa. Patung-patung terakotanya bertahan, di antaranya <b>Apollo dari Veii</b>, setinggi sekitar ${M.VEII.m} m, ditemukan pada ${M.VEII.found}, dinisbahkan kepada pematung ulung <b>Vulca</b>.</p>
      <p>Rupa kuil ini direkonstruksi dari fondasinya dan dari <b>Vitruvius</b>, arsitek Romawi yang menggambarkan kuil Etruria (Tuskan) sekitar lima abad kemudian: <b>podium</b> tinggi dengan <b>tangga hanya di depan</b>, serambi dalam dengan kolom Tuskan berjarak lebar, dan ${M.VEII.cellas} cella di belakang; atap rendah dengan atap menjorok lebar. Berbeda dengan kuil Yunani yang didekati dari segala sisi, kuil ini menghadap satu arah.</p>
      <p>Apollo berdiri di bubungan atap bersama dewa-dewa lain, kisah sang dewa memperebutkan rusa suci dengan Herakles yang diceritakan di hadapan langit. Ia melangkah maju, kain busananya berlipit rapat, senyum Arkaik di wajahnya: pengaruh Yunani, dibuat dari tanah liat, bahan Etruria untuk patung besar.</p>
      <p>Dalam ujian (2.4): bagaimana tafsir bertumpu pada bukti (sisa-sisa galian, teks Romawi, perbandingan dengan karya Yunani), dan betapa sedikitnya yang diceritakan teks bangsa Etruria sendiri.</p>
      <p>Gambar ini: kuil seperti yang digambarkan Vitruvius, ${red("Apollo")} melangkah di bubungan, ${blue("tangga depan")}.</p>`,
    cam: { target: [ST.veii, 2.0, 0.5], az: 30, el: 16, dist: 22 }, lit: 'apollo', look: {}, scene: 'veii',
    fig: "Sebuah kuil dari sebuah teks",
  },
  {
    kicker: '2.4', title: "Kemenangan Bersayap dari Samothrake", sub: "mendarat di kapal, dalam angin",
    body: `
      ${plate(37)}
      <p class="lede">Nike, dewi kemenangan, hinggap di haluan kapal perang, sayapnya terentang ke belakang, angin menekan kain busananya ke tubuhnya. Sosok marmer ini setinggi sekitar ${M.NIKE.m} m; Charles Champoiseau menemukannya di pulau Samothrace pada ${M.NIKE.found}.</p>
      <p>Kain busana adalah pameran terbesar karya ini: tipis dan melekat di tempat angin menekannya, dalam dan tertiup di tempat yang berkibar di belakang, permainan cahaya dan bayangan. Posenya berputar dalam ruang, saat yang tertangkap: gerak dan drama <b>Helenistik</b>.</p>
      <p>Cara karya ini dimaksudkan untuk dilihat berubah seiring bukti. Penggalian berikutnya menemukan tempatnya berdiri, tinggi di Tempat Suci Para Dewa Agung, mungkin dalam kolam air, dilihat dari bawah dan dari samping; tangan kanannya ditemukan pada ${M.NIKE.hand}. Marmer abu-abu kapalnya berasal dari Rhodes, yang menunjukkan persembahan orang Rhodes untuk kemenangan laut; siapa yang menang, dan kapan, masih diperdebatkan.</p>
      <p>Dalam ujian (2.4): bagaimana arkeologi mengubah tafsir tentang tempat, cara melihat, dan makna karya.</p>
      <p>Gambar ini: ${red('wings')} berwarna merah, ${blue('wind')} bertiup melawannya.</p>`,
    cam: { target: [ST.nike, 2.4, 0.4], az: 30, el: 8, dist: 18 }, lit: 'nike', look: {}, scene: 'nike',
    fig: "Kemenangan dalam angin",
  },
];

const workPlate = n => ({ text: `${work(n).title}. ${[work(n).artist, work(n).place, work(n).culture].filter(Boolean).join(', ')}${work(n).artist || work(n).place || work(n).culture ? '. ' : ''}${work(n).date}. ${work(n).medium}.`, facts: () => [['date', work(n).date], ['medium', work(n).medium]] });
const W = n => [['date', work(n).date], ['medium', work(n).medium]];
const st = (text, facts = () => []) => ({ text, facts });

export const PLATES = {
  ...Object.fromEntries(Object.keys(M.SITE).map(n => [`w${n}`, workPlate(+n)])),
  ziggurat: st(`Ziggurat: panggung bata lumpur setinggi sekitar ${M.ZIG.m} m, dindingnya miring, disusun lapis demi lapis.`, () => [['height', `sekitar ${M.ZIG.m} m`], ['material', "bata lumpur"]]),
  temple: st(`Kuil Putih di puncak, dikapur putih, kemungkinan untuk ${M.ZIG.god}. Para imam menyimpan patung dewa di dalamnya.`, () => W(12)),
  climb: st("Pendekatan bersumbu bengkok: tangga naik di satu sisi, lalu berbelok, sehingga tempat suci tak pernah dihadapi lurus dari bawah.", s => [['climbed', `${Math.round(100 * M.zigClimb(M.U(s, 'zig')))}%`]]),
  narmer: st("Narmer, sang raja, dalam pandangan komposit dan jauh lebih besar daripada siapa pun: skala hierarkis.", () => W(13)),
  enemy: st("Musuh yang berlutut, dicengkeram rambutnya: kemenangan sang raja sebagai tanda, diulang dalam seni Mesir selama ribuan tahun.", () => [['found', `Hierakonpolis, ${M.NARMER.found}`]]),
  registers: st("Register di atas garis dasar: di atas nama sang raja di antara dewi berkepala sapi, adegan utama, musuh yang jatuh di bawah.", () => [['height', `sekitar ${M.NARMER.cm} cm`]]),
  votive: st(`${M.VOTIVE.n} patung dalam timbunan, dikubur di bawah lantai Kuil Persegi: penyembah lewat perwakilan.`, () => [['found', `${M.VOTIVE.found}`], ['tallest', `sekitar ${M.VOTIVE.tallest} cm`]]),
  eyes: st("Mata: inlay kerang dan batu kapur hitam, besar dan terbuka lebar, penuh perhatian kepada dewa.", () => [['inlay', "kerang, batu kapur hitam"]]),
  scribe: st(`Juru Tulis Duduk: batu kapur berwarna, ${M.SCRIBE.cm} cm, tubuhnya yang lembut menandakan pangkat di bawah sang raja.`, () => [['found', `Saqqara, ${M.SCRIBE.found}`], ['height', `${M.SCRIBE.cm} cm`]]),
  scroll: st("Papirus, terbentang di atas kainnya: jabatannya, menulis untuk sang raja.", () => [['material', "papirus (ditampilkan dalam batu)"]]),
  box: st(`Kotaknya: kayu berinlay kerang, lapis lazuli, dan batu kapur merah, ${M.UR.h} × ${M.UR.l} cm.`, () => [['found', `Ur, ${M.UR.found}`]]),
  king: st("Sang raja, di puncak kedua sisi, lebih besar daripada semua orang, kepalanya menembus bingkai.", s => [['side', `${M.urSide(M.U(s, 'ur') + 0.07)}`]]),
  figures: st(`${M.UR.registers} register tiap sisi, dibaca dari bawah ke atas: pada Perang, kereta perang, prajurit, tawanan; pada Damai, pembawa barang, ternak, perjamuan.`, () => [['registers', `${M.UR.registers} tiap sisi`]]),
  ...Object.fromEntries(M.PYR.map(p => [p.key, st(`Piramida ${p.name}: setinggi sekitar ${p.h} m saat dibangun, ${p.b} m per sisi, batu kapur potong yang dulu dilapisi batu kapur putih.`, s => [['height', `sekitar ${p.h} m`], ['built', `${Math.round(100 * M.pyrRise(M.U(s, 'giza'), M.PYR.indexOf(p)))}%`]])])),
  sphinx: st(`Sphinx Agung: singa berkepala sang raja, diukir dari batuan dasar, sepanjang sekitar ${M.SPHINX.l} m dan setinggi ${M.SPHINX.h} m.`, () => [['length', `sekitar ${M.SPHINX.l} m`]]),
  pair: st(`Raja Menkaure dan ratu: greywacke, ${M.MENK.cm} cm, sang raja melangkah, terikat pada lempeng belakang.`, () => [['found', `${M.MENK.found}, kuil lembah`], ['height', `${M.MENK.cm} cm`]]),
  queen: st("Sang ratu, memeluk sang raja: lengannya di punggungnya, tangannya di lengannya.", () => W(18)),
  columns: st(`${K.cols} kolom dalam ${K.rows} baris: ${K.nave} di tengah setinggi sekitar ${K.tall} m, sisanya sekitar ${K.short} m.`, () => [['tall', `sekitar ${K.tall} m`], ['short', `sekitar ${K.short} m`]]),
  roofs: st("Atap-atapnya: yang tengah dinaikkan di atas kolom tinggi, yang samping lebih rendah.", () => [['difference', `sekitar ${K.tall - K.short} m`]]),
  clerestory: st("Klerestori: kisi batu pada pita dinding di antara atap tinggi dan rendah, membiarkan cahaya masuk ke aula.", () => [['hall', `sekitar ${K.w} × ${K.d} m`]]),
  light: st("Sinar matahari lewat klerestori, jatuh berkas demi berkas ke hutan kolom yang remang.", s => [['sun', `${Math.round(M.sunEl(M.U(s, 'karnak')))}° ke atas`]]),
  aten: st("Aten, cakram matahari, sinarnya berakhir pada tangan, sebagian memegang ankh (kehidupan) bagi sang raja dan ratu.", () => [['rays', `${M.AMARNA.rays} drawn`]]),
  family: st("Akhenaten dan Nefertiti, duduk berhadapan: kepala panjang, perut lembut, garis tepi melengkung.", () => W(22)),
  daughters: st("Tiga putri: satu dicium, dua bermain di pangkuan ibu mereka.", () => [['size', `${M.AMARNA.h} × ${M.AMARNA.w} cm`]]),
  papyrus: st("Papirus, dibaca dari kiri ke kanan: Anubis menuntun Hunefer masuk, penimbangan, Thoth, Horus, Osiris.", () => W(24)),
  scale: st("Timbangan, dijaga Anubis: hati tidak boleh lebih berat daripada bulu.", s => [['beam', `${(M.beam(M.U(s, 'hunefer')) * 180 / Math.PI).toFixed(1)}°`]]),
  heart: st("Hati Hunefer: catatan perbuatannya, ditimbang.", () => [['verdict', 'justified']]),
  feather: st("Bulu Maat: kebenaran, keadilan, dan ketertiban.", () => [['goddess', "Maat"]]),
  lamassu: st(`Lamassu: banteng bersayap berkepala manusia dari alabaster, sekitar ${M.LAMASSU.m} m, masih menyatu dengan gerbang.`, s => [['view', M.lamView(M.U(s, 'lamassu'))]]),
  fifth: st(`Kaki kelima: dari depan dua kaki berdiri diam; dari samping empat kaki melangkah. ${M.LAMASSU.legs} seluruhnya.`, () => [['legs', `${M.LAMASSU.legs}`]]),
  ag_civic: st("Bangunan-bangunan demokrasi: Royal Stoa, Bouleuterion (gedung dewan), dan Tholos.", s => [['period', M.AGORA_PERIODS[M.agoraPhase(M.U(s, 'agora'))]]]),
  ag_stoas: st("Stoa: barisan kolom beratap untuk perniagaan, pengadilan, dan filsafat. Stoa Attalos panjangnya sekitar 115 m.", s => [['period', M.AGORA_PERIODS[M.agoraPhase(M.U(s, 'agora'))]]]),
  ag_heph: st("Kuil Hephaistos, kuil Doria di bukit di atas agora, masih berdiri.", () => [['period', "Klasik"]]),
  ag_odeion: st("Odeion Agrippa, gedung konser Romawi yang dibangun di tengah agora yang terbuka.", () => [['period', "Romawi"]]),
  way: st("Jalan Panathenaia: rute arak-arakan dari gerbang kota, melintasi agora, naik ke Akropolis.", () => [['span', `${-M.AGORA_SPAN[0]} SM–${M.AGORA_SPAN[1]} M`]]),
  kore: st(`Kore Peplos, sekitar ${M.KORE.m} m: frontal, kaki rapat, senyum Arkaik; lengan bawah kirinya, yang hilang, memegang persembahan.`, () => [['found', `${M.KORE.found}, Akropolis`], ['height', `sekitar ${M.KORE.m} m`]]),
  paint: st("Catnya, seperti yang ditunjukkan jejaknya: pita-pita hewan dan pola, mungkin busana seorang dewi, bukan peplos.", s => [['shown', `${Math.round(100 * M.paintU(M.U(s, 'kore')))}%`]]),
  couch: st(`Dipan perjamuan dari terakota, ${M.SPOUSES.h} × ${M.SPOUSES.l} m, dibuat dalam dua belahan; menyimpan sisa kremasi.`, () => [['found', `Cerveteri, ${M.SPOUSES.found}`]]),
  wife: st("Sang istri, berbaring di samping suaminya pada perjamuan, sebagai setara: adat Etruria yang dianggap mengejutkan oleh penulis Yunani.", () => W(29)),
  husband: st("Sang suami, lengannya melingkari bahunya, tangannya dulu memegang sesuatu yang mereka bagi.", () => W(29)),
  room: st(`Ruang yang dipahat di tufa di Tarquinia, langit-langitnya dilukis seperti atap; ditemukan ${M.TRICLINIUM.found}.`, () => [['found', `${M.TRICLINIUM.found}`]]),
  banquet: st(`Perjamuan di dinding belakang: pasangan berbaring di ${M.TRICLINIUM.couches} dipan, dilayani para pelayan.`, () => W(32)),
  dancers: st("Penari dan pemusik di dinding samping, dengan kecapi dan seruling ganda, di antara pepohonan dan burung.", () => [['technique', 'fresco']]),
  krater: st(`Krater kaliks, ${M.KRATER.cm} cm, bergaya figur merah: kilap hitam mengelilingi sosok-sosok yang dibiarkan berwarna tanah liat.`, () => W(33)),
  grounds: st("Beberapa garis dasar pada ketinggian berbeda: sosok-sosok ditempatkan naik turun dalam lanskap.", () => [["garis dasar", `${M.KRATER.grounds} drawn`]]),
  kfigures: st("Apollo dan Artemis menembaki anak-anak Niobe, di satu sisi; Herakles dan Athena di antara para pahlawan di sisi lain.", () => [['painter', "Pelukis Niobid"]]),
  frame: st("Naiskos: pilaster dan pedimen, fasad kuil kecil mengelilingi adegan; prasasti menyebut Hegeso, putri Proxenos.", () => [['height', `sekitar ${M.HEGESO.m} m`]]),
  hegeso: st("Hegeso, duduk, memandangi perhiasan yang ia ambil dari kotak.", () => W(36)),
  maid: st("Pelayannya, berdiri, mengulurkan kotak perhiasan.", () => [['found', `Kerameikos, ${M.HEGESO.found}`]]),
  necklace: st("Kalung: dilukis, bukan diukir, dan hilang bersama catnya.", s => [['shown', `${Math.round(100 * M.necklace(M.U(s, 'hegeso')))}%`]]),
  altar: st("Altar: panggung dengan barisan kolom Ionia mengelilingi puncaknya, tangga besar dipahat di sisi baratnya.", () => [['excavated', M.PERG.dug]]),
  frieze: st(`Gigantomakhia: para dewa melawan raksasa, sepanjang sekitar ${M.PERG.frieze} m dan setinggi ${M.PERG.fh} m, dalam relief sangat tinggi.`, () => [['length', `sekitar ${M.PERG.frieze} m`], ['height', `${M.PERG.fh} m`]]),
  giants: st("Para raksasa merayap dari fris ke tangga: pertempuran memasuki ruang penonton.", () => [['style', "Helenistik"]]),
  tiles: st(`Tesera: ${M.MOSAIC.tesserae} batu kecil potong, dipasang dalam mortar untuk meniru sebuah lukisan.`, s => [['set', `${Math.round(100 * M.tileU(M.U(s, 'mosaic')))}%`]]),
  alexander: st("Alexander, tanpa penutup kepala di atas kudanya, menyerbu dari kiri.", () => W(40)),
  darius: st("Darius III, berbalik di keretanya, lengannya terulur, sementara kusirnya melarikan diri.", () => [['battle', "Issus, 333 SM (kemungkinan)"]]),
  spears: st("Tombak-tombak melawan langit, seekor kuda dengan foreshortening dari belakang: ilusi ruang sang pelukis, dalam batu.", () => [['after', "sebuah lukisan Yunani, sekitar 315 SM"]]),
  boxer: st(`Petinju Duduk: perunggu, ${M.BOXER.m} m, dicor dalam potongan dengan teknik lilin hilang; luka dan memar diberi inlay tembaga.`, s => [['found', `Rome, ${M.BOXER.found}`], ["kepala menoleh", `${Math.round(100 * M.boxerHead(M.U(s, 'boxer')) / 0.55)}%`]]),
  gloves: st("Caestus: tali kulit yang dililitkan pada tangan dan lengan bawah.", () => W(41)),
  rotunda: st(`Rotunda: beton, selebar ${P.d} m dan setinggi ${P.d} m, kubahnya berkaison (${P.rings} cincin dari ${P.coffers}) dan terbuka pada sebuah oculus.`, () => [['diameter', `${P.d} m`], ['oculus', `sekitar ${P.oculus} m`]]),
  portico: st(`Portiko: ${P.cols} kolom granit, ${P.front} di sepanjang depan, dan sebuah pedimen, seperti fasad kuil Yunani.`, () => [['columns', `${P.cols}`]]),
  sphere: st(`Bola yang pas: selebar ${P.d} m, menyentuh lantai dan sisi dalam kubah.`, () => [["diameter = tinggi", `${P.d} m`]]),
  sun: st("Matahari lewat oculus: cakram cahaya yang bergerak melintasi interior sepanjang hari.", s => [["dari vertikal", `${Math.round(Math.abs(M.sunTilt(M.U(s, 'pantheon'))) * 180 / Math.PI)}°`]]),
  chest: st(`Sarkofagus: marmer, setinggi ${M.LUDO.m} m, ditemukan ${M.LUDO.found}.`, () => W(47)),
  romans: st("Prajurit Romawi di bagian atas: berbaju zirah, teratur, menang.", () => [['position', 'above']]),
  barbarians: st("Kaum barbar (Goth) di bawah: berjanggut, jatuh, terinjak.", () => [['position', 'below']]),
  general: st("Sang jenderal, di tengah atas, tanpa penutup kepala, lengan terlempar: tenang di tengah pertempuran. Mungkin Hostilian, putra Decius.", s => [['crowding', `${Math.round(100 * M.crowd(M.U(s, 'ludovisi')))}%`]]),
  kouros: st(`Kouros Anavysos: marmer, sekitar ${M.KOUROS.m} m, kaki kiri di depan, lengan di sisi tubuh, bebas dari balok.`, () => W(27)),
  block: st("Balok: patung Mesir mempertahankan lempeng punggung dan batu di antara kaki dan lengan. Kouros tidak memilikinya.", s => [['block', `${Math.round(100 * M.blockU(M.U(s, 'kouros')))}%`]]),
  dory: st(`Doryphoros: salinan marmer Romawi, ${M.DORY.m} m, mengikuti patung perunggu Polykleitos.`, s => [['contrapposto', `${Math.round(100 * M.contra(M.U(s, 'doryphoros')))}%`]]),
  hips: st("Garis pinggul: miring, berat pada kaki kanan, kaki kiri ditekuk dan rileks.", s => [['tilt', `${(M.HIP * M.contra(M.U(s, 'doryphoros')) * 180 / Math.PI).toFixed(1)}°`]]),
  shoulders: st("Garis bahu: miring ke arah sebaliknya. Tubuh melengkung membentuk S: contrapposto.", s => [['tilt', `${(-M.HIP * M.contra(M.U(s, 'doryphoros')) * 180 / Math.PI).toFixed(1)}°`]]),
  canon: st(`Kanon: bagian-bagian yang proporsional satu sama lain; di sini kepala sekitar 1/${M.DORY.heads} tinggi badan.`, () => [['head-heights', `${M.DORY.heads}`]]),
  augustus: st(`Augustus dari Prima Porta: marmer, ${M.AUG.m} m, lengan terangkat, baju zirah dada, Cupid di atas lumba-lumba.`, () => [['found', `Prima Porta, ${M.AUG.found}`]]),
  ghost: st("Doryphoros di bawahnya: sikap dan proporsi yang sama, dipinjam.", s => [['shown', `${Math.round(100 * M.ghostU(M.U(s, 'augustus')))}%`]]),
  storeys: st(`Empat tingkat, ${C.arches} lengkung di setiap tingkat: setengah kolom Tuscan, Ionia, dan Korintus, lalu pilaster Korintus pada atik.`, () => [['size', `sekitar ${C.a} × ${C.b} m`], ['height', `sekitar ${C.h} m`]]),
  vaults: st(`Kubah tong beton pada dinding radial, menopang sekitar ${C.seats} penonton dan lorong menuju tempat duduk mereka.`, () => [['seats', `about ${C.seats}`]]),
  cliff: st("Tebing Deir el-Bahri: ruang suci terdalam kuil dipahat ke dalamnya.", () => [['site', "Deir el-Bahri"]]),
  terraces: st(`${M.HAT.terraces} teras, masing-masing di depannya ada kolonade pilar persegi.`, () => W(21)),
  ramps: st("Ramp-ramp pada satu sumbu, membawa arak-arakan naik dari lembah menuju ruang suci di dalam batu.", s => [['climbed', `${Math.round(100 * M.walk(M.U(s, 'hatshepsut')))}%`]]),
  shrines: st("Empat tabernakel kayu berlapis emas, bersarang, memenuhi bilik pemakaman.", () => [['found', `${M.TUT.found}`]]),
  sarcophagus: st("Sarkofagus batu, kuarsit, di dalam tabernakel.", () => [['material', 'quartzite']]),
  coffins: st("Peti mati luar dan tengah, dari kayu berlapis emas, berbentuk sang raja.", () => [['coffins', "3 seluruhnya"]]),
  gold: st(`Peti mati terdalam: emas padat, ${M.TUT.kg} kg, sang raja sebagai Osiris, memegang tongkat gembala dan cambuk.`, () => [['weight', `${M.TUT.kg} kg`], ['medium', work(23).medium]]),
  hall: st(`Aula: ${A.hall} kolom, enam kali enam, dan portiko di tiga sisi, ${A.total} seluruhnya, setinggi sekitar ${A.m} m.`, () => [['columns', `${A.total}`]]),
  stairs: st("Tangga: mukanya dipahat dengan pembawa upeti dan pengawal.", () => W(30)),
  delegations: st(`${A.delegations} delegasi, masing-masing dengan busananya sendiri, membawa persembahan negerinya untuk sang raja.`, () => [['delegations', `${A.delegations}`]]),
  parthenon: st(`Parthenon: Doric, ${PA.ends} × ${PA.sides} kolom, ${PA.l} × ${PA.w} m, dibangun ${-PA.built[0]}–${-PA.built[1]} SM.`, () => [['architects', "Iktinos dan Kallikrates"]]),
  others: st("Propylaia (gerbang), Kuil Athena Nike, dan Erechtheion dengan serambinya yang bertiang enam karyatid.", () => [['caryatids', '6']]),
  route: st("Arak-arakan Panatenaia: naik melalui Propylaia dan menyusuri Parthenon menuju altar Athena.", s => [['walked', `${Math.round(100 * M.procession(M.U(s, 'acropolis')))}%`]]),
  house: st(`Rumah keluarga Vettii: dibangun kembali setelah ${M.VETTII.rebuilt[0]} M, terkubur pada ${M.VETTII.rebuilt[1]}.`, () => [['owners', "kakak beradik Vettii, mantan budak yang dimerdekakan"]]),
  peristyle: st("Peristilium: taman yang dikelilingi kolom, ruangannya dilukis dengan Gaya Keempat.", () => [['style', "Gaya Keempat"]]),
  impluvium: st("Impluvium: kolam dangkal di lantai atrium, menampung hujan dari compluvium di atasnya.", () => [['room', 'atrium']]),
  axis: st("Sumbu: dari pintu masuk, melewati atrium, ke taman. Pengunjung dapat melihat langsung ke dalam.", s => [['walked', `${Math.round(100 * M.visit(M.U(s, 'vettii')))}%`]]),
  veristic: st(`Sang patrisi: marmer, sekitar ${M.PATR.cm} cm, setiap garis usia dipertahankan.`, () => W(42)),
  wrinkles: st("Kerutan: alur di dahi, pipi cekung, lipatan di sudut mulut: gravitas dan pengalaman.", () => [['style', 'verism']]),
  ideal: st("Kepala yang diidealkan, Yunani dan Klasik: halus, tak berumur, sama untuk semua orang.", () => [['style', 'idealism']]),
  column: st(`Tugu Trajanus: ${T.feet} kaki Romawi (sekitar ${T.m} m) di atas alas yang menyimpan abunya.`, () => [['height', `sekitar ${T.m} m`]]),
  helix: st(`Friz: panjang sekitar ${T.frieze} m, ${T.turns} lilitan, ${T.figures.toLocaleString('en-US')} sosok: Perang Dacia.`, s => [['wound', `${Math.round(100 * M.frieze(M.U(s, 'trajan')))}%`]]),
  libraries: st("Dua perpustakaan, Yunani dan Latin, di kedua sisi kolom: dari lantai atasnya para pembaca dapat mengikuti friz.", () => [['libraries', '2']]),
  basilica: st("Basilika Ulpia: aula dengan nave, lorong samping, dan apsis di tiap ujung, untuk pengadilan dan perdagangan.", () => W(45)),
  stele: st(`Stele: basal, setinggi ${M.CODE.m} m. Dibawa ke Susa sebagai jarahan; ditemukan di sana pada ${M.CODE.found}.`, () => W(19)),
  relief: st("Shamash, bertakhta, menyerahkan tongkat dan cincin kepada Hammurabi: hukum sang raja datang dari sang dewa.", () => [['god', "Shamash (matahari, keadilan)"]]),
  laws: st(`Sekitar ${M.CODE.laws} hukum dalam huruf paku, masing-masing “jika… maka…”.`, s => [['written', `${Math.round(100 * M.write(M.U(s, 'hammurabi')))}%`]]),
  etemple: st(`Kuil Etruria seperti yang diuraikan Vitruvius: podium tinggi, serambi dalam, ${M.VEII.cellas} cella, atap lebar yang rendah.`, () => [['cellas', `${M.VEII.cellas}`]]),
  front: st("Tangga hanya di depan: kuil menghadap satu arah, tidak seperti kuil Yunani.", () => [['approach', "dari depan"]]),
  apollo: st(`Apollo dari Veii: terakota, sekitar ${M.VEII.m} m, melangkah di sepanjang bubungan atap; dikaitkan dengan Vulca.`, () => [['found', `${M.VEII.found}`]]),
  prow: st("Haluan kapal, dari marmer abu-abu dari Rhodes.", () => [['marble', "abu-abu, dari Rhodes"]]),
  nike: st(`Nike: sosok setinggi sekitar ${M.NIKE.m} m, mendarat, sayap ke belakang, busana basah tertiup angin.`, () => [['found', `Samothrace, ${M.NIKE.found}`], ["tangan yang ditemukan", `${M.NIKE.hand}`]]),
  wind: st("Angin dari depan, menekan busana ke tubuhnya dan menariknya ke belakang.", () => [['style', "Helenistik"]]),
};
