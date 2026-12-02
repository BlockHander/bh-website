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
    kicker: "Unit 2", title: "Mediterranean Purba", sub: "3500 BCE–300 CE",
    body: `
      <p class="lede">Tiga puluh enam karya wajib merentasi empat ribu tahun di sekitar satu laut: kuil dan raja Mesopotamia dan Parsi, makam dan dewa Mesir dinasti, serta bandar, atlet dan maharaja Greece, Etruria dan Rom.</p>
      <p>Ini ialah unit pertama dengan set karya yang besar dan didokumenkan dengan baik, dan pengajarannya ialah <b>tradisi</b>: bentuk yang dicipta dalam satu budaya diambil, disesuaikan dan diubah oleh budaya berikutnya. Sosok melangkah Mesir menjadi kouros Greece; kuil dan patung Greece disalin dan digabungkan semula oleh bangsa Etruscan dan Rom. Dalam peperiksaan anda menerangkan bagaimana sesuatu karya meneruskan tradisi atau menyimpang daripadanya, dan mengapa.</p>
      <p>Rajah menjalankan jam dari ${yr(M.MAP.from)} hingga ${yr(M.MAP.to)}: setiap karya muncul, ${red('red')}, di tapaknya apabila jam sampai pada tarikhnya.</p>
      <table class="data">
        <tr><th>topik</th><th></th><th>karya</th></tr>
        <tr><td>2.1</td><td>Konteks budaya</td><td>12–18, 20, 22, 24–26, 28, 29, 32, 33, 36, 38, 40, 41, 46, 47</td></tr>
        <tr><td>2.2</td><td>Interaksi dalam dan antara budaya</td><td>27, 34, 43, 44</td></tr>
        <tr><td>2.3</td><td>Tujuan dan khalayak</td><td>19, 21, 23, 30, 35, 39, 42, 45</td></tr>
        <tr><td>2.4</td><td>Teori dan tafsiran</td><td>31, 37</td></tr>
      </table>
      <p>Seni Greece dibahagikan kepada zaman mengikut gaya (<b>Archaic</b>, <b>Klasik</b>, <b>Hellenistik</b>); seni Rom mengikut pemerintahan (<b>Republik</b>, <b>Empayar</b>, <b>Empayar Akhir</b>). Unit 2 ialah kira-kira ${M.UNIT.share} daripada bahagian aneka pilihan.</p>`,
    cam: { target: [ST.map, 0, 1.5], az: 0, el: 62, dist: 80 }, lit: 'w46', look: {}, scene: 'map',
    fig: "Tiga puluh enam karya di sekitar satu laut",
  },
  {
    kicker: '2.1', title: "Kuil Putih dan ziggurat-nya", sub: "gunung bata lumpur, rumah untuk sebuah dewa",
    body: `
      ${plate(12)}
      <p class="lede">Di Uruk, salah satu bandar pertama, bangsa Sumer mendirikan pelantar bata lumpur setinggi kira-kira ${M.ZIG.m} m dan meletakkan sebuah kuil di atasnya, dikapur putih supaya bersinar di atas dataran yang rata: <b>Kuil Putih</b>, mungkin untuk <b>${M.ZIG.god}</b>, dewa langit.</p>
      <p><b>Ziggurat</b> ialah pelantar berundak atau condong: gunung buatan yang membawa kuil lebih dekat ke langit. Bata lumpur ialah bahan yang ada (Mesopotamia kurang batu atau kayu); dindingnya yang condong disusun berlapis dan disalut untuk menahan hujan.</p>
      <p>Pendakian itu tidak lurus. Tangga naik di satu sisi dan laluan kemudian membelok, <b>pendekatan paksi bengkok</b>, jadi tempat suci tidak pernah dilihat terus dan pendekatan itu menjadi upacara. Di dalam, para imam menyimpan patung dewa dan menerima persembahan; orang biasa melihat kuil dari bawah. Agama dan bandar adalah satu: kuil berdiri di pusat kehidupan dan ekonomi Uruk.</p>
      <p>Dalam peperiksaan: ziggurat sebagai latar monumental untuk ibadat (istilah CED), dan hubungan antara ketinggian, agama dan kuasa sivik.</p>
      <p>Rajah membina ziggurat lapisan demi lapisan, meletakkan ${red('temple')} di atasnya dan menyuruh ${blue("paksi bengkok")} berjalan naik ke pintu sisinya.</p>`,
    cam: { target: [ST.zig, 1.4, 0.5], az: 30, el: 26, dist: 32 }, lit: 'temple', look: {}, scene: 'zig',
    fig: "Ziggurat dan paksi bengkoknya",
  },
  {
    kicker: '2.1', title: "Palet Raja Narmer", sub: "seorang raja yang menyatukan Mesir, pada permulaan konvensyen",
    body: `
      ${plate(13)}
      <p class="lede">Papak grauwake berbentuk perisai setinggi kira-kira ${M.NARMER.cm} cm, ditemui di Hierakonpolis pada ${M.NARMER.found}, diukir dengan relief rendah pada kedua-dua sisi sekitar 3000 SM.</p>
      <p>Ia berbentuk palet untuk mengisar alat solek, yang dijadikan upacara. Pada satu sisi Narmer memakai mahkota putih <b>Mesir Hulu</b>; pada sisi lain mahkota merah <b>Mesir Hilir</b>: ia lazimnya dibaca sebagai rekod penyatuan Mesir di bawah seorang raja, walaupun sama ada ia merekodkan peristiwa sebenar atau tuntutan masih dipertikaikan.</p>
      <p>Di sini konvensyen seni Mesir muncul hampir lengkap. Adegan disusun dalam <b>register</b> pada <b>garis tanah</b>. Raja ditunjukkan dalam <b>pandangan gubahan</b> (kepala dan kaki dari sisi, mata dan bahu dari depan) dan dengan <b>skala hierarki</b>: dia jauh lebih besar daripada musuh yang dipegangnya pada rambut, dan lebih besar lagi daripada pembawa seliparnya. Horus, dewa helang, memegang tanah yang ditakluk pada seutas tali: raja bertindak bersama dewa.</p>
      <p>Dalam peperiksaan: skala hierarki dan register sebagai bentuk awal naratif sejarah, dan raja sebagai menyerupai dewa.</p>
      <p>Rajah: ${red("Narmer")}, belantan terangkat, dan ${blue("musuh yang melutut")}, dalam register-register palet itu.</p>`,
    cam: { target: [ST.narmer, 2.0, 0], az: 8, el: 6, dist: 17 }, lit: 'narmer', look: {}, scene: 'narmer',
    fig: "Register dan skala hierarki",
  },
  {
    kicker: '2.1', title: "Patung nazar dari Eshnunna", sub: "penyembah yang tidak pernah berhenti berdoa",
    body: `
      ${plate(14)}
      <p class="lede">Pada 1933–34 penggali Oriental Institute menemui ${M.VOTIVE.n} patung yang dikebumikan bersama di bawah lantai Kuil Persegi di Eshnunna (Tell Asmar): lelaki dan wanita berdiri, yang tertinggi kira-kira ${M.VOTIVE.tallest} cm.</p>
      <p>Ia ialah <b>patung nazar</b>: pengganti bagi penyembah yang membayarnya, diletakkan di kuil untuk berdoa bagi pihak mereka di hadapan patung dewa. Tangan mereka dirapatkan di dada, sebahagian memegang cawan; mata mereka sangat besar, ditatah dengan kulit kerang dan batu kapur hitam, terbuka luas dalam perhatian yang berterusan.</p>
      <p>Bentuknya dipermudah: silinder dan kon untuk badan dan skirt, simetri dan menghadap depan. Gipsum lembut dan mudah diukir; tatahan memberi mata itu kekuatannya. Patung-patung itu berbeza saiz, dan yang lebih besar telah ditafsirkan sebagai dewa atau penderma yang lebih penting, tetapi semuanya berkongsi satu postur: sosok, bukan individu, yang penting.</p>
      <p>Dalam peperiksaan: fungsi (ibadat melalui wakil) membentuk rupa (menghadap depan, pandangan mata), dan agama Sumer di pusat bandar.</p>
      <p>Rajah: kumpulan itu di atas alasnya, ${red('eyes')} mereka berwarna merah.</p>`,
    cam: { target: [ST.votive, 1.4, 0], az: 14, el: 14, dist: 18 }, lit: 'eyes', look: {}, scene: 'votive',
    fig: "Jemaah dalam batu",
  },
  {
    kicker: '2.1', title: "Jurutulis duduk", sub: "seorang pegawai yang seperti hidup, untuk makam",
    body: `
      ${plate(15)}
      <p class="lede">Seorang jurutulis duduk bersila, papirus terbentang di ribaannya, tangannya dahulu memegang berus. Batu kapur bercat, ${M.SCRIBE.cm} cm tinggi, ditemui di Saqqara pada ${M.SCRIBE.found} oleh Auguste Mariette.</p>
      <p>Matanya ditatah dengan hablur batu yang dipasang dalam kuprum, dan ia seolah-olah mengikuti penonton. Badannya lembut: dada longgar, perut di atas kilt. Bandingkan badan raja Menkaura yang diidealkan dan atletik: seni Mesir membezakan pangkat, dan <b>naturalisme</b> milik yang lebih rendah. Jurutulis ialah pegawai penting, celik huruf dalam masyarakat yang sedikit orangnya begitu, tetapi dia berkhidmat kepada raja.</p>
      <p>Seperti kebanyakan patung makam Mesir, dia dibuat untuk menempatkan <b>ka</b> (daya hidup) selepas mati, supaya jurutulis itu dapat terus hidup dan berkhidmat di alam akhirat. Patung itu dimaksudkan kekal, dibuat daripada batu, dicat supaya kelihatan hidup.</p>
      <p>Dalam peperiksaan: pangkat yang ditunjukkan melalui pengidealan berbanding naturalisme, dan fungsi patung ka.</p>
      <p>Rajah: ${red('scribe')}, matanya bertatah, dan ${blue('papyrus')} di ribaannya.</p>`,
    cam: { target: [ST.scribe, 1.0, 0], az: 18, el: 12, dist: 10 }, lit: 'scribe', look: {}, scene: 'scribe',
    fig: "Duduk, peka, bersedia menulis",
  },
  {
    kicker: '2.1', title: "Panji Ur", sub: "perang di satu sisi, damai di sisi lain",
    body: `
      ${plate(16)}
      <p class="lede">Kotak kayu berongga setinggi ${M.UR.h} cm dan sepanjang ${M.UR.l} cm, sisinya bertatah kulit kerang, batu kapur merah dan lapis lazuli, ditemui oleh Leonard Woolley di Perkuburan Diraja di Ur pada ${M.UR.found}. Kegunaannya tidak diketahui: Woolley menyangka ia panji yang dibawa pada tiang; ia mungkin kotak bunyi untuk alat muzik.</p>
      <p>Setiap sisi panjang mempunyai tiga <b>register</b>, dibaca dari bawah ke atas. Pada sisi <b>Perang</b>, kereta kuda yang ditarik keldai memijak musuh, askar membawa tawanan, dan di atas sekali raja berdiri di antara mereka. Pada sisi <b>Damai</b>, lelaki membawa haiwan dan barangan, dan di atas sekali raja dan pengikutnya berjamu diiringi muzik lira.</p>
      <p>Raja lebih besar daripada semua orang lain: kepalanya melepasi bingkai register paling atas (<b>skala hierarki</b>). Bahan-bahannya bercerita tentang perdagangan: lapis lazuli datang dari Afghanistan, jauh di timur. Kotak itu dikebumikan bersama golongan elit Ur yang meninggal, antara barangan mewah lain.</p>
      <p>Dalam peperiksaan: register sebagai naratif, skala hierarki, dan bahan sebagai bukti rangkaian perdagangan yang luas.</p>
      <p>Rajah memutar kotak dari sisi Perang ke sisi Damai: ${red('red')}, raja di atas.</p>`,
    cam: { target: [ST.ur, 1.3, 0], az: 0, el: 14, dist: 17 }, lit: 'king', look: {}, scene: 'ur',
    fig: "Perang dan Damai, dalam register",
  },
  {
    kicker: '2.1', title: "Piramid Agung dan Sphinx Agung", sub: "makam untuk raja-dewa di Giza",
    body: `
      ${plate(17)}
      <p class="lede">Tiga raja Dinasti Keempat membina makam mereka di dataran tinggi Giza: makam Khufu, setinggi kira-kira ${M.PYR[0].h} m ketika dibina dan ${M.PYR[0].b} m setiap sisi; makam anaknya Khafre, sedikit lebih kecil; makam Menkaure, kira-kira ${M.PYR[2].h} m.</p>
      <p>Piramid berkembang daripada <b>mastaba</b> (makam berpuncak rata) dan piramid berundak Djoser; piramid licin yang sebenar dicapai pada generasi sebelum Khufu. Blok batu kapur yang dipotong dikuari di tapak dan disalut dengan batu kapur putih halus dari Tura, kini hampir semuanya hilang. Setiap piramid mempunyai kuil mortuari di sisinya dan jalan tambak ke kuil lembah di tepi Sungai Nil.</p>
      <p>Bentuk itu mungkin menggemakan sinar matahari atau busut penciptaan: firaun, putera dewa matahari Ra, akan naik untuk bersama dewa. <b>Sphinx Agung</b>, sepanjang kira-kira ${M.SPHINX.l} m, diukir daripada batuan dasar di sebelah jalan tambak Khafre, memberikan badan singa kepala raja dalam tudung kepala diraja: kuasa dan penjagaan bersama.</p>
      <p>Dalam peperiksaan: kekekalan dan pemujaan matahari, raja sebagai dewa, dan monumen sebagai kerja sebuah negara yang dapat menyusun tenaga buruh pada skala ini.</p>
      <p>Rajah menaikkan ketiga-tiganya mengikut urutan ia dibina: ${red('Khufu’s')} merah, ${blue("Sphinx")} biru.</p>`,
    cam: { target: [ST.giza - 6, 1, 7.5], az: 20, el: 34, dist: 74 }, lit: 'khufu', look: {}, scene: 'giza',
    fig: "Tiga piramid, mengikut urutan",
  },
  {
    kicker: '2.1', title: "Raja Menkaura dan permaisuri", sub: "kanon tubuh diraja",
    body: `
      ${plate(18)}
      <p class="lede">Seorang raja dan permaisuri berdiri bersebelahan di hadapan papak grauwake, ${M.MENK.cm} cm tinggi, ditemui pada ${M.MENK.found} di kuil lembah Menkaura di Giza. Bahagian bawah dibiarkan tidak siap.</p>
      <p>Raja ialah tubuh yang <b>ideal</b>: bahu lebar, pinggang sempit, wajah muda, tudung kepala diraja dan janggut palsu. Dia melangkah ke hadapan dengan kaki kiri, tetapi beratnya kekal pada kedua-dua kaki dan lengannya tergantung di sisi, penumbuk digenggam. Dia tidak berjalan: langkah itu tanda, bukan gerakan. Permaisuri memeluknya dengan satu lengan di belakangnya dan satu tangan pada lengannya; badannya kelihatan melalui gaun yang ketat.</p>
      <p>Tokoh-tokoh itu tidak pernah meninggalkan bongkah: papak belakang dan batu di antara kaki dan badan kekal. Inilah <b>kanon</b> perkadaran Mesir, digunakan selama berabad-abad: menghadap depan, simetri, kekal. Diletakkan di kuil lembah, patung itu dapat menerima persembahan dan menempatkan <b>ka</b> raja.</p>
      <p>Dalam peperiksaan: kanon dan kesinambungannya, ka, dan postur melangkah yang diambil oleh kouros Greece.</p>
      <p>Rajah: ${red("kaki kiri yang melangkah")} raja, ${blue("lengan yang memeluk")} permaisuri, kedua-duanya terikat pada papak.</p>`,
    cam: { target: [ST.menkaura, 1.5, 0], az: 16, el: 8, dist: 12 }, lit: 'pair', look: {}, scene: 'menkaura',
    fig: "Langkah yang tidak bergerak",
  },
  {
    kicker: '2.1', title: "Kuil Amun-Re dan Dewan Hipostil", sub: "hutan tiang dan clerestory, di Karnak",
    body: `
      ${plate(20)}
      <p class="lede">Karnak, kuil agung dewa Amun-Re berhampiran Thebes (Luxor moden), dibesarkan oleh firaun demi firaun selama kira-kira dua ribu tahun. <b>Dewan hipostil</b>-nya (dewan yang bumbungnya bertumpu pada tiang), kira-kira ${K.w} × ${K.d} m, dibina di bawah Seti I dan Ramesses II.</p>
      <p>Ia mempunyai ${K.cols} tiang dalam ${K.rows} baris. ${K.nave} di sepanjang lorong tengah setinggi kira-kira ${K.tall} m, dengan kepala tiang papirus terbuka; selebihnya kira-kira ${K.short} m, dengan kepala tiang kuntum tertutup. Bumbung yang lebih tinggi di tengah meninggalkan jalur dinding di atas bumbung sisi yang lebih rendah, ditebuk dengan jeriji batu: sebuah <b>clerestory</b>, contoh CED tentang inovasi Mesir yang kemudian akan digunakan semula oleh seni bina (basilika Rom, gereja Kristian).</p>
      <p>Kuil dimasuki melalui pintu gerbang condong yang besar (<b>pilon</b>), dan menjadi lebih gelap dan rendah ke arah tempat suci, tempat hanya raja dan imam pergi. Tiang, yang diukir dan dicat dengan tumbuhan, mengisyaratkan paya penciptaan. Orang biasa kekal di halaman luar.</p>
      <p>Dalam peperiksaan: clerestory, kuil pilon, dan seni bina yang menghadkan akses apabila menghampiri dewa.</p>
      <p>Rajah: ${red('clerestory')} antara bumbung tinggi dan rendah, dan ${blue('light')} melaluinya bergerak sepanjang hari.</p>`,
    cam: { target: [ST.karnak, 1.6, 0], az: 0, el: 26, dist: 34 }, lit: 'clerestory', look: {}, scene: 'karnak',
    fig: "Bumbung yang dinaikkan, sebuah clerestory",
  },
  {
    kicker: '2.1', title: "Akhenaten, Nefertiti dan tiga orang puteri", sub: "dewa baharu, gaya baharu",
    body: `
      ${plate(22)}
      <p class="lede">Papak batu kapur kecil, ${M.AMARNA.h} × ${M.AMARNA.w} cm, diukir dalam <b>relief tenggelam</b> (tokoh dipotong ke dalam permukaan): mazbah rumah dari ibu kota baharu Akhenaten di Amarna.</p>
      <p>Akhenaten memutuskan hubungan dengan agama lama dan menjadikan <b>Aten</b>, cakera matahari, satu-satunya dewa negara. Di sini Aten bersinar di atas keluarga diraja, sinarnya berakhir dengan tangan, sebahagian memegang <b>ankh</b>, tanda kehidupan. Raja dan permaisuri duduk berhadapan; dia mengangkat seorang puteri untuk menciumnya, yang lain bermain di ribaan dan bahu Nefertiti.</p>
      <p><b>Gaya Amarna</b> ialah penyimpangan yang disengajakan daripada kanon: kepala panjang, bahu sempit, perut lembut dan pinggul lebar, garis luar melengkung, dan keluarga yang ditunjukkan dengan kelembutan dan bukan dengan formaliti. Hanya raja dan keluarganya boleh menghampiri Aten secara langsung; mazbah sebegini membolehkan pembesar menyembahnya melalui mereka. Selepas kematian Akhenaten dewa lama dan gaya lama kembali, dan Amarna ditinggalkan.</p>
      <p>Dalam peperiksaan: zaman Amarna sebagai “pembaharuan budaya dan revolusi gaya” menurut CED, pemutusan singkat dalam tradisi yang panjang.</p>
      <p>Rajah: ${red("sinar Aten")} menjangkau ke bawah kepada keluarga, ${blue('daughters')} biru.</p>`,
    cam: { target: [ST.amarna, 1.7, 0], az: 0, el: 6, dist: 13 }, lit: 'aten', look: {}, scene: 'amarna',
    fig: "Sinar yang berakhir dengan tangan",
  },
  {
    kicker: '2.1', title: "Penghakiman akhir Hunefer", sub: "sehelai halaman daripada Kitab Orang Mati",
    body: `
      ${plate(24)}
      <p class="lede">Papirus bercat setinggi kira-kira ${M.HUNEFER.cm} cm, dari makam Hunefer, seorang jurutulis diraja: sehelai daripada <b>Kitab Orang Mati</b>-nya, mantera yang memandu si mati melalui alam bawah.</p>
      <p>Dibaca dari kiri ke kanan, ia ialah <b>naratif berterusan</b>. Dewa berkepala serigala <b>Anubis</b> membawa Hunefer masuk, kemudian menjaga neraca tempat jantungnya ditimbang terhadap bulu <b>Maat</b> (kebenaran, ketertiban). Ammit, sebahagian buaya, sebahagian singa, sebahagian badak air, menunggu untuk memakan jantung itu jika ia berat dengan kesalahan. <b>Thoth</b> berkepala burung ibis merekodkan keputusan; <b>Horus</b> membawa Hunefer yang dibenarkan kepada <b>Osiris</b>, yang bersemayam, dengan Isis dan Nephthys di belakangnya. Dalam jalur di atas, Hunefer melutut di hadapan dewa-dewa.</p>
      <p>Tokoh-tokoh itu mengikut konvensyen: pandangan gubahan, garis tanah, skala hierarki (Osiris bersemayam di bawah kanopi). Teks dan imej berfungsi bersama, seperti dalam manuskrip.</p>
      <p>Dalam peperiksaan: kepercayaan pengebumian Mesir, penghakiman dan kelahiran semula, dan naratif yang dibaca berurutan.</p>
      <p>Rajah: neraca, apabila ditolak, berayun dan menjadi lurus: ${red('heart')} tidak lebih berat daripada ${blue('feather')}.</p>`,
    cam: { target: [ST.hunefer, 1.4, 0], az: 0, el: 10, dist: 22 }, lit: 'heart', look: {}, scene: 'hunefer',
    fig: "Jantung melawan bulu",
  },
  {
    kicker: '2.1', title: "Lamassu dari kubu Sargon II", sub: "penjaga di pintu istana",
    body: `
      ${plate(25)}
      <p class="lede">Di pintu gerbang ibu kota baharu Sargon II di Dur Sharrukin (Khorsabad) berdiri pasangan <b>lamassu</b>: lembu jantan bersayap berkepala manusia berjanggut, diukir daripada bongkah alabaster tunggal setinggi kira-kira ${M.LAMASSU.m} m.</p>
      <p>Ia sebahagian relief, sebahagian arca tiga dimensi, masih bercantum dengan dinding pintu gerbang. Dilihat dari depan makhluk itu berdiri diam, dua kaki depannya rapat; dilihat dari sisi ia melangkah ke hadapan dengan empat kaki. Bersama-sama itu menjadikan <b>${M.LAMASSU.legs} kaki</b>: pengukir menunjukkan setiap pandangan secara lengkap, dan bukan satu badan yang dilihat dari satu titik.</p>
      <p>Topi bertanduk menandakan ketuhanan; kepala manusia kecerdasan, badan lembu kekuatan, sayap kepantasan helang. Lamassu bersifat <b>apotropaik</b>: ia menolak kejahatan dan menggerunkan sesiapa yang masuk. Istana Neo-Assyria, yang dikubu kuat, mengisytiharkan kuasa raja, seperti kata CED; reliefnya di dalam menunjukkan kempen dan pemburuannya.</p>
      <p>Dalam peperiksaan: lima kaki (pandangan konseptual, bukan optik), dan seni istana sebagai propaganda diraja.</p>
      <p>Rajah memutar lamassu dari depan ke sisi dan kembali: ${red("kaki kelima")} muncul.</p>`,
    cam: { target: [ST.lamassu, 1.4, 0], az: 0, el: 10, dist: 16 }, lit: 'fifth', look: {}, scene: 'lamassu',
    fig: "Lima kaki, dua pandangan",
  },
  {
    kicker: '2.1', title: "Agora Athens", sub: "jantung terbuka sebuah demokrasi",
    body: `
      ${plate(26)}
      <p class="lede">Agora Athens ialah pusat sivik bandar itu selama kira-kira tujuh ratus lima puluh tahun, dari kira-kira ${-M.AGORA_SPAN[0]} SM hingga ${M.AGORA_SPAN[1]} TM: ruang terbuka yang dikelilingi bangunan awam, dilintasi oleh <b>Panathenaic Way</b> yang memimpin perarakan besar bandar itu ke Acropolis.</p>
      <p>Karya CED ialah sebuah <b>pelan</b>, kerana bangunannya kebanyakannya tinggal asas. Di sebelah barat terdapat bangunan demokrasi: <b>Bouleuterion</b>, tempat majlis bersidang, dan <b>Tholos</b> yang bulat, tempat jawatankuasa tetapnya makan dan tidur. <b>Stoa</b> yang panjang (serambi bertiang berbumbung) memagari dataran, digunakan untuk perniagaan, mahkamah dan falsafah: Zeno mengajar di Painted Stoa, dan golongan Stoik dinamakan sempena tempat itu. Di bukit sebelah barat berdiri Kuil Hephaistos.</p>
      <p>Agora berubah pada setiap zaman. Raja Hellenistik menyumbangkan stoa (Stoa Attalos, sepanjang kira-kira 115 m, dibina semula pada tahun 1950-an); di bawah Rom sebuah dewan konsert, Odeion Agrippa, memenuhi tengah yang terbuka.</p>
      <p>Dalam peperiksaan: seni bina yang berkhidmat kepada cita-cita sivik (demokrasi, perbahasan, perdagangan), dan tapak yang berkembang selama berabad-abad.</p>
      <p>Rajah menaikkan bangunan zaman demi zaman: ${red('red')} milik majlis, ${blue('blue')} Panathenaic Way.</p>`,
    cam: { target: [ST.agora - 0.5, 0, 0], az: 0, el: 60, dist: 56 }, lit: 'ag_civic', look: {}, scene: 'agora',
    fig: "Pelan, zaman demi zaman",
  },
  {
    kicker: '2.1', title: "Kore Peplos dari Acropolis", sub: "seorang gadis berwarna, dan siapa dia mungkin",
    body: `
      ${plate(28)}
      <p class="lede">Seorang wanita muda berdiri setinggi kira-kira ${M.KORE.m} m, daripada marmar dengan perincian berwarna, ditemui di Acropolis pada ${M.KORE.found}. Dia tertimbus dalam serpihan selepas Parsi memusnahkan Athens pada 480 SM.</p>
      <p><b>Kore</b> (gadis; jamak korai) ialah padanan wanita berpakaian bagi kouros. Posturnya menghadap depan, kaki rapat, dan dia mempunyai <b>senyuman Archaic</b>. Lengan kanannya tergantung di sisi; lengan bawah kirinya, kini hilang, terjulur ke hadapan dan mungkin memegang persembahan, diukir berasingan dan dipasang dalam soket.</p>
      <p>Dia dinamakan sempena <b>peplos</b>, pakaian bulu yang tebal yang seolah-olah dipakainya. Kesan cat menceritakan kisah lain: ia menunjukkan jalur haiwan berlari di sepanjang bahagian hadapan, dan sesetengah sarjana, antaranya Vinzenz Brinkmann dalam pembinaan semula berwarnanya, membaca pakaian itu sebagai pakaian seorang dewi, menjadikannya bukan gadis nazar tetapi dewi, Artemis atau Athena. Arca Yunani dicat; warna putihnya ialah kehilangan warna, bukan yang asal.</p>
      <p>Dalam peperiksaan: jenis kore, gaya Archaic, dan tafsiran yang berubah dengan bukti baharu (analisis cat).</p>
      <p>Rajah: ${red("lengan bawah yang hilang")}nya merah, dan ${blue('paint')}nya, datang dan pergi.</p>`,
    cam: { target: [ST.kore, 1.5, 0], az: 16, el: 8, dist: 12 }, lit: 'kore', look: {}, scene: 'kore',
    fig: "Lengan bawah terjulur, dan cat",
  },
  {
    kicker: '2.1', title: "Sarkofagus Pasangan Suami Isteri", sub: "pasangan Etruscan di jamuan abadi",
    body: `
      ${plate(29)}
      <p class="lede">Seorang suami dan isteri berbaring bersama di atas sofa jamuan, setinggi ${M.SPOUSES.h} m dan sepanjang ${M.SPOUSES.l} m, daripada terakota, ditemui pada ${M.SPOUSES.found} di tanah perkuburan Banditaccia di Cerveteri. Walaupun namanya begitu, ia menyimpan abu yang dibakar.</p>
      <p>Mereka bersandar pada kusyen, lengan suami merangkul bahu isteri, tangan mereka dahulu memegang cawan, minyak wangi atau makanan. Wajah mereka mempunyai senyuman Archaic dan mata bak badam, rambut mereka jatuh dalam kepang panjang, badan merata di bawah pinggang: tubuh bahagian atas membawa kehidupan karya itu.</p>
      <p>Isteri berbaring di jamuan sebagai setara dengan suaminya. Wanita Yunani berpangkat tidak makan bersama lelaki, dan penulis Yunani terkejut dengan adat Etruscan; sarkofagus ini menunjukkan wanita Etruscan mengambil bahagian dalam kehidupan awam dan sosial. Tanah liat membolehkan karya besar dimodelkan dan dibakar: ia dibuat dalam dua bahagian.</p>
      <p>Dalam peperiksaan: seni pengebumian Etruscan, jamuan dalam kematian, dan status wanita sebagai konteks.</p>
      <p>Rajah: ${red('wife')} dan ${blue('husband')}, berbaring bersama di atas satu sofa.</p>`,
    cam: { target: [ST.spouses, 1.1, 0], az: 12, el: 14, dist: 15 }, lit: 'wife', look: {}, scene: 'spouses',
    fig: "Berbaring bersama",
  },
  {
    kicker: '2.1', title: "Makam Triclinium", sub: "ruang makan berwarna untuk orang mati",
    body: `
      ${plate(32)}
      <p class="lede">Makam kamar yang dipotong ke dalam tuf lembut di Tarquinia, ditemui pada ${M.TRICLINIUM.found}, dindingnya dilukis dengan fresko: jamuan di dinding belakang, penari dan pemuzik di dinding sisi.</p>
      <p>Makam itu dinamakan sempena <b>triclinium</b>, ruang makan dengan tiga sofa. Di dinding belakang pasangan berbaring di atas sofa, dilayan oleh pelayan; di sisi lelaki dan wanita menari di celah pokok dan burung, dengan lira dan seruling berkembar. Figuranya lincah, bergaris luar dan diisi dengan warna rata; siling dilukis sebagai bumbung gabel, jadi kamar itu ialah sebuah rumah.</p>
      <p>Makam ialah rumah bagi orang mati, dan jamuan serta tarian mungkin menunjukkan kenduri pengebumian, atau kehidupan yang akan diteruskan oleh si mati. Lukisan itu ditanggalkan dari dinding untuk dipelihara dan kini berada di muzium di Tarquinia. Seni Etruscan diketahui terutamanya daripada makamnya dan daripada apa yang ditulis orang luar: sedikit sahaja kesusasteraan Etruscan yang masih ada.</p>
      <p>Dalam peperiksaan: amalan pengebumian, makam menyerupai rumah, dan betapa banyak budaya Etruscan dibina semula daripada makam.</p>
      <p>Rajah: bilik itu dibelah, ${red('banqueters')} di dinding belakang, ${blue('dancers')} di dinding sisi.</p>`,
    cam: { target: [ST.triclinium, 1.2, 0], az: 26, el: 20, dist: 18 }, lit: 'banquet', look: {}, scene: 'triclinium',
    fig: "Jamuan di dinding",
  },
  {
    kicker: '2.1', title: "Kerater Niobid", sub: "figura dalam ruang, pada pasu figura merah",
    body: `
      ${plate(33)}
      <p class="lede">Sebuah krater kaliks (mangkuk lebar untuk mencampur wain dengan air), setinggi ${M.KRATER.cm} cm, dilukis di Athens oleh seniman yang dipanggil <b>Niobid Painter</b> dan ditemui di Orvieto, di Etruria.</p>
      <p>Dalam teknik <b>figura merah</b>, pelukis menutup latar dengan kilat hitam dan membiarkan figura berwarna tanah liat, melukis perinciannya dengan berus. Di satu sisi Apollo dan Artemis memanah anak-anak Niobe, yang bermegah dia mempunyai lebih ramai anak daripada ibu mereka: kisah kesombongan yang dihukum. Di sisi lain, Herakles dan Athena berdiri di tengah pahlawan.</p>
      <p>Figura tidak berdiri pada satu garis di sepanjang bawah. Mereka berdiri pada beberapa <b>garis tanah</b> pada ketinggian berbeza, naik dan turun di lereng bukit, sebahagiannya separuh tersembunyi oleh rupa bumi: percubaan untuk menunjukkan ruang. Ia berkemungkinan mencerminkan lukisan dinding Polygnotos yang telah hilang, yang diperihalkan oleh penulis purba dengan cara ini.</p>
      <p>Dalam peperiksaan: teknik figura merah, perubahan ke arah kedalaman ruang, dan pasu Yunani yang diperdagangkan ke Etruria (orang Etruscan menghargainya).</p>
      <p>Rajah memutar krater: ${red("garis tanah")} pada ketinggian berbeza, figura berdiri di atasnya.</p>`,
    cam: { target: [ST.krater, 1.6, 0], az: 0, el: 16, dist: 14 }, lit: 'grounds', look: {}, scene: 'krater',
    fig: "Garis tanah pada ketinggian berbeza",
  },
  {
    kicker: '2.1', title: "Stele kubur Hegeso", sub: "kesedihan yang tenang di Athens Klasik",
    body: `
      ${plate(36)}
      <p class="lede">Penanda kubur marmar setinggi kira-kira ${M.HEGESO.m} m dari tanah perkuburan Kerameikos di Athens, ditemui pada ${M.HEGESO.found}. Tulisannya menamakan Hegeso, anak perempuan Proxenos.</p>
      <p>Hegeso duduk di atas kerusi, kakinya di atas alas kaki, dan memandang sesuatu yang diambilnya daripada kotak permata yang dihulurkan pembantunya: seutas rantai, dahulu berwarna, kini hilang. Adegan itu dibingkai sebagai muka kuil kecil (<b>naiskos</b>), dengan pilaster dan pedimen. Kain jatuh melekat dan berlipat dalam: figuranya tenang, diidealkan, dan menghala ke dalam: sikap menahan diri Klasik.</p>
      <p>Stele ini menunjukkan seorang wanita daripada keluarga berada dalam peranan domestik yang diharapkan daripadanya (perhiasan sebagai mas kahwin dan status). Ia menghormati si mati dan menghiburkan yang hidup, seperti banyak relief kubur Athens pada akhir abad kelima, dan ia dikaitkan dengan bengkel Kallimachos.</p>
      <p>Dalam peperiksaan: gaya Klasik dalam karya peribadi dan pengebumian, dan peranan jantina yang dirakamkannya.</p>
      <p>Rajah: ${red("Hegeso")} duduk, ${blue('maid')} berdiri, dan rantai, merah, yang dahulu ditunjukkan oleh cat.</p>`,
    cam: { target: [ST.hegeso, 1.8, 0], az: 0, el: 6, dist: 14 }, lit: 'hegeso', look: {}, scene: 'hegeso',
    fig: "Rantai yang dahulu berwarna",
  },
  {
    kicker: '2.1', title: "Mazbah Agung Zeus dan Athena di Pergamon", sub: "dewa menentang gergasi, keluar dari bingkai",
    body: `
      ${plate(38)}
      <p class="lede">Mazbah monumental yang dibina di Pergamon, kerajaan Hellenistik di Asia Kecil, kira-kira 175 SM: pelantar dengan lorong tiang Ionic di atasnya dan tangga besar yang dipotong pada bahagian hadapannya. Digali pada ${M.PERG.dug}, ia dibawa ke Berlin, tempat ia dibina semula di dalam muzium.</p>
      <p>Mengelilingi dasarnya terdapat frieze sepanjang kira-kira ${M.PERG.frieze} m dan setinggi ${M.PERG.fh} m: <b>Gigantomachy</b>, pertempuran dewa dan gergasi. Athena mencengkam seorang gergasi pada rambut ketika Nike memahkotainya; Zeus melontar petir. Figuranya diukir dalam relief yang sangat tinggi, berpusing, meregang, wajah penuh kesakitan: drama dan emosi <b>Hellenistik</b>. Berhampiran tangga beberapa gergasi merangkak keluar dari frieze ke anak tangga yang dipanjat penyembah, memecahkan sempadan antara seni dan ruang penonton.</p>
      <p>Mitos itu mempunyai mesej: raja-raja Attalid telah mengalahkan orang Gaul, dan kemenangan dewa ke atas gergasi dibaca sebagai kemenangan tamadun ke atas kebiadaban, dengan Pergamon sebagai Athens yang baharu.</p>
      <p>Dalam peperiksaan: gaya Hellenistik (drama, pergerakan, emosi) dan mitos sebagai propaganda politik.</p>
      <p>Rajah: ${red('frieze')} mengelilingi dasar, dan ${blue('giants')} memanjat keluar ke tangga.</p>`,
    cam: { target: [ST.pergamon, 0.9, 0.6], az: 26, el: 22, dist: 26 }, lit: 'frieze', look: {}, scene: 'pergamon',
    fig: "Frieze yang melimpah ke tangga",
  },
  {
    kicker: '2.1', title: "Mozek Alexander dari Rumah Faun", sub: "lukisan Yunani, disalin dalam batu",
    body: `
      ${plate(40)}
      <p class="lede">Mozek lantai dari Rumah Faun di Pompeii, medan berfigura kira-kira ${M.MOSAIC.w} × ${M.MOSAIC.h} m, dibuat daripada ${M.MOSAIC.tesserae} batu kecil yang dipotong (<b>tesserae</b>).</p>
      <p>Ia menunjukkan Alexander Agung menyerbu dari kiri, tanpa penutup kepala, ke arah raja Parsi Darius III. Darius, dalam keretanya, menoleh ke belakang dengan lengan terhulur ketika pemandunya menyebat kuda untuk melarikan diri. Pertempuran itu mungkin Issus (333 SM). Tombak menjulang ke langit, seekor kuda dilihat dari belakang dalam <b>pemendekan perspektif</b> (foreshortening) yang tajam, wajah seorang askar terpantul pada perisai, pembayang dan sorotan: ilusi ruang dan isi padu ialah kepunyaan pelukis.</p>
      <p>Ia hampir pasti salinan lukisan Yunani kira-kira 315 SM, mungkin oleh Philoxenos dari Eretria, kini hilang. Sebuah keluarga Rom yang kaya di Pompeii menempatkannya di rumah mereka lebih sedikit daripada dua abad kemudian: orang Rom mengagumi dan mengumpul seni Yunani, dan salinan seperti inilah cara banyak daripadanya terselamat.</p>
      <p>Dalam peperiksaan: mozek sebagai bukti lukisan Yunani yang telah hilang, citarasa Rom terhadap model Yunani, dan drama kepala yang menoleh.</p>
      <p>Rajah menyusun tesserae, kemudian melukis ${red("Serbuan Alexander")} dan ${blue("Pandangan Darius")} kembali.</p>`,
    cam: { target: [ST.mosaic, 1.65, 0], az: 0, el: 6, dist: 18 }, lit: 'alexander', look: {}, scene: 'mosaic',
    fig: "Serbuan dan kepala yang menoleh",
  },
  {
    kicker: '2.1', title: "Peninju duduk", sub: "seorang juara selepas pertarungan",
    body: `
      ${plate(41)}
      <p class="lede">Seorang peninju gangsa, setinggi ${M.BOXER.m} m, duduk terkulai di atas batu, tangannya yang bersarung di atas lutut, kepalanya mendongak dan menoleh ke sisi. Dia ditemui di Rom pada ${M.BOXER.found}, ditanam dengan cermat.</p>
      <p>Pengarca Hellenistik menunjukkan apa yang ditinggalkan oleh pengarca Klasik: usia, kesakitan, keletihan. Peninju itu atlet yang gagah, tetapi hidungnya patah, telinganya bengkak, mukanya luka; kuprum sisipan menandakan darah. Dia memakai <b>caestus</b>, tali kulit yang dililit pada tangan. Adakah dia mendongak kepada seseorang yang memanggilnya, kepada lawan seterusnya, kepada orang ramai? Detik itu dibiarkan terbuka.</p>
      <p>Ia dituang dengan kaedah <b>lilin hilang</b> dalam beberapa bahagian dan disambung: gangsa membenarkan pose yang terbuka kepada ruang sekelilingnya. Hanya sedikit gangsa purba yang terselamat, kerana kebanyakannya dileburkan untuk logamnya.</p>
      <p>Dalam peperiksaan: naturalisme dan emosi Hellenistik, berbanding atlet ideal zaman Klasik (Doryphoros).</p>
      <p>Rajah: ${red('head')}nya mendongak, ${blue('gloves')}nya berehat.</p>`,
    cam: { target: [ST.boxer, 1.1, 0], az: 20, el: 10, dist: 12 }, lit: 'boxer', look: {}, scene: 'boxer',
    fig: "Seorang peninju, mendongak",
  },
  {
    kicker: '2.1', title: "Pantheon", sub: "kubah yang memuatkan sfera",
    body: `
      ${plate(46)}
      <p class="lede">Kuil untuk semua dewa, dibina semula di Rom di bawah maharaja Hadrian. Rotundanya selebar ${P.d} m dan setinggi ${P.d} m dari lantai ke puncak kubah: sfera sebesar itu muat tepat di dalamnya.</p>
      <p>Kubah itu daripada <b>konkrit</b>, dituang di atas acuan kayu, tebal di dasar dan menipis ke arah atas, agregatnya lebih ringan (batu apung) ketika naik. Ia diringankan lagi oleh <b>coffer</b>, ${P.rings} gelang yang masing-masing mempunyai ${P.coffers} panel tenggelam, dan terbuka di puncak pada <b>oculus</b>, selebar kira-kira ${P.oculus} m, satu-satunya cahaya. Apabila hari berlalu cakera matahari bergerak merentasi coffer dan dinding.</p>
      <p>Di luar, <b>portiko</b> dengan ${P.cols} tiang granit, ${P.front} merentasi bahagian hadapan, dengan pedimen, kelihatan seperti kuil Yunani; ia menyembunyikan dram daripada sesiapa yang menghampiri, jadi ruang luas di dalamnya mengejutkan. Tulisan itu menamakan Marcus Agrippa, yang membina Pantheon yang terdahulu: Hadrian mengekalkannya. Bangunan itu bertahan sebagai gereja dari 609 TM.</p>
      <p>Dalam peperiksaan: konkrit Rom dan kubah sebagai inovasi teknikal, gabungan serambi Yunani dengan rotunda Rom, dan bahagian dalam yang kosmik.</p>
      <p>Rajah membelah rotunda: ${red('sphere')} yang dimuatkannya, dan ${blue('sunlight')} melalui oculus.</p>`,
    cam: { target: [ST.pantheon - 1.5, 2.0, 0], az: 18, el: 24, dist: 26 }, lit: 'sphere', look: {}, scene: 'pantheon',
    fig: "Sfera di dalam kubah",
  },
  {
    kicker: '2.1', title: "Sarkofagus Pertempuran Ludovisi", sub: "pertempuran yang sesak, seorang jeneral yang tenang",
    body: `
      ${plate(47)}
      <p class="lede">Sarkofagus marmar setinggi ${M.LUDO.m} m, ditemui di Rom pada ${M.LUDO.found}, bahagian hadapannya diukir dalam relief yang sangat tinggi dengan orang Rom bertempur menentang orang gasar (orang Goth, figura berjanggut).</p>
      <p>Tiada tanah dan tiada ruang: jasad memenuhi medan dari tepi ke tepi (<b>horror vacui</b>). Susunannya bersifat moral, bukan fizikal: orang Rom, berperisai dan berkawal, di atas; orang gasar, jatuh dan dipijak, di bawah. Di tengah atas jeneral menunggang tanpa penutup kepala dengan lengan terhulur, tenang dalam kekacauan, tidak tersentuh pertarungan. Tanda X pada dahinya mungkin tanda pengikut Mithras; dia telah dikenal pasti, secara tentatif, sebagai Hostilian, anak maharaja Decius.</p>
      <p>Gaya ini beralih daripada keseimbangan Klasik ke arah <b>Empayar Akhir</b>: figura bersesak dan bertindan, wira diasingkan oleh kedudukan. Pengebumian dalam sarkofagus telah menggantikan pembakaran mayat dalam kalangan orang Rom yang kaya pada masa ini.</p>
      <p>Dalam peperiksaan: hierarki yang ditunjukkan oleh kedudukan, horror vacui, dan perubahan Empayar Akhir.</p>
      <p>Rajah menyesakkan bahagian hadapan, figura demi figura: ${red('general')} yang terakhir, ${blue('barbarians')} di bawah.</p>`,
    cam: { target: [ST.ludovisi, 1.2, 0.5], az: 6, el: 10, dist: 15 }, lit: 'general', look: {}, scene: 'ludovisi',
    fig: "Tiada ruang tinggal",
  },
  {
    kicker: '2.2', title: "Kouros Anavysos", sub: "langkah Mesir, dibebaskan daripada blok",
    body: `
      ${plate(27)}
      <p class="lede">Seorang pemuda bogel, setinggi kira-kira ${M.KOUROS.m} m, daripada marmar dengan sisa cat, dibuat untuk berdiri di atas kubur di Anavysos, berhampiran Athens. Tulisan pada tapaknya meminta orang yang lalu singgah dan berkabung untuk Kroisos, yang dibunuh oleh Ares, dewa perang, ketika dia berjuang di barisan hadapan.</p>
      <p><b>Kouros</b> (pemuda; jamak kouroi) ialah jenis lelaki berdiri Yunani Archaic. Posturnya datang dari Mesir: menghadap depan, kaki kiri ke hadapan, lengan di sisi, penumbuk digenggam, seperti dalam Menkaura. Tetapi kouros bogel, dan dia berdiri bebas daripada blok: tiada papak belakang, batu dipotong di antara kaki dan lengan.</p>
      <p>Kouros Anavysos ialah Archaic akhir: otot yang bulat dan membengkak, bukan corak rata kouroi yang lebih awal, dengan <b>senyuman Archaic</b>, rambut berstilasi, dan kesan cat. Dia bukan potret Kroisos tetapi ideal belia dan kematian kepahlawanan.</p>
      <p>Dalam peperiksaan (2.2): kesinambungan dengan kanon Mesir dan perubahan daripadanya, contoh paling jelas satu budaya mengambil bentuk budaya lain.</p>
      <p>Rajah: ${red('kouros')}, melangkah ke hadapan, dan ${blue('block')} yang kekal bersambung dengan figura Mesir, semakin pudar.</p>`,
    cam: { target: [ST.kouros, 1.6, 0], az: 22, el: 8, dist: 13 }, lit: 'kouros', look: {}, scene: 'kouros',
    fig: "Keluar dari blok",
  },
  {
    kicker: '2.2', title: "Doryphoros (Pembawa Lembing)", sub: "Kanon Polykleitos, dan contrapposto",
    body: `
      ${plate(34)}
      <p class="lede">Spear Bearer karya Polykleitos ialah gangsa kira-kira 450–440 SM, kini hilang; ia terselamat dalam salinan marmar Rom, yang terbaik dari Pompeii, setinggi ${M.DORY.m} m.</p>
      <p>Polykleitos menulis sebuah risalah, <b>Canon</b>, yang menetapkan perkadaran ideal, setiap bahagian menjadi ukuran bagi yang lain (kepala kira-kira satu per tujuh tinggi dalam figura ini); patung itu mewujudkannya. Posenya <b>contrapposto</b>: berat pada kaki kanan, kaki kiri santai dan bengkok; pinggul condong ke satu arah, bahu ke arah lain; badan melengkung membentuk S. Keseimbangan ketegangan dan kelonggaran merentasi figura, lengan berlawanan kaki.</p>
      <p>Kouros berdiri; Doryphoros boleh bergerak. Ia ialah ideal Klasik: tubuh yang sempurna, tenang, diidealkan, harmoni, seperti kata CED, menyatakan nilai harmoni dan susunan. Salinan marmar memerlukan penyokong tunggul pokok yang tidak diperlukan oleh gangsa.</p>
      <p>Dalam peperiksaan (2.2): perubahan daripada kouros Archaic kepada figura Klasik, dan salinan Rom sebagai bukti (dan perubahannya).</p>
      <p>Rajah mengalihkan beratnya: ${red("garis pinggul")} dan ${blue("garis bahu")} condong ke arah berlawanan; batang di sebelahnya menandakan ${M.DORY.heads} ketinggian kepala.</p>`,
    cam: { target: [ST.doryphoros + 0.4, 1.7, 0], az: 8, el: 6, dist: 13 }, lit: 'hips', look: {}, scene: 'doryphoros',
    fig: "Contrapposto, dan Canon",
  },
  {
    kicker: '2.2', title: "Augustus dari Prima Porta", sub: "maharaja dalam postur Doryphoros",
    body: `
      ${plate(43)}
      <p class="lede">Patung marmar maharaja pertama Rom, setinggi ${M.AUG.m} m, ditemui pada ${M.AUG.found} di vila isterinya Livia di Prima Porta, di luar Rom.</p>
      <p>Tubuhnya ialah <b>Doryphoros</b>: contrapposto dan perkadaran yang sama, dipinjam untuk menjadikan Augustus seorang ideal. Wajahnya muda dan tenang (dia akan ditunjukkan begitu sepanjang hayatnya). Lengan kanannya yang terangkat ialah isyarat seorang orator yang berucap kepada tentera (<b>adlocutio</b>). Pada baju perisainya, orang Parthia menyerahkan balik panji tentera Rom yang telah mereka tawan, kejayaan diplomatik ${-M.AUG.standards} SM, di antara dewa dan lambang peribadi.</p>
      <p>Di kaki kanannya, <b>Cupid</b> menunggang ikan lumba-lumba: Cupid ialah anak Venus, yang daripadanya keluarga Augustus mendakwa keturunan; kakinya yang tidak berkasut mungkin mencadangkan wira atau dewa. Patung ini menggabungkan bentuk Yunani dengan mesej politik Rom: keamanan (<b>Pax Romana</b>) melalui kemenangan, maharaja yang hampir dengan yang ilahi.</p>
      <p>Dalam peperiksaan (2.2): peminjaman model Yunani oleh Rom, dan potret sebagai propaganda.</p>
      <p>Rajah: ${red("lengan terangkat")}, dan ${blue("Doryphoros")} di bawahnya, datang dan pergi.</p>`,
    cam: { target: [ST.augustus, 1.8, 0], az: 14, el: 6, dist: 13 }, lit: 'augustus', look: {}, scene: 'augustus',
    fig: "Doryphoros, dijadikan maharaja",
  },
  {
    kicker: '2.2', title: "Colosseum (Amfiteater Flavian)", sub: "Orde Yunani pada konkrit Rom",
    body: `
      ${plate(44)}
      <p class="lede">Amfiteater untuk pertarungan gladiator dan pemburuan haiwan, dimulakan oleh Vespasian dan dibuka oleh anaknya Titus pada 80 TM, di tapak tasik istana Nero: tanah yang Nero ambil untuk dirinya, dikembalikan kepada rakyat.</p>
      <p>Ia berbentuk elips kira-kira ${C.a} × ${C.b} m dan setinggi ${C.h} m, memuatkan kira-kira ${C.seats} penonton. Di bawah tempat duduk, sistem bumbung gerbang silinder <b>konkrit</b> dan dinding jejari menanggung orang ramai dan membolehkan mereka keluar masuk melalui ${C.arches} gerbang pada setiap tingkat. Kejuruteraannya Rom; hiasannya Yunani. Fasadnya menindan orde: separuh tiang Tuscan (Doric Rom) di tingkat bawah, Ionic di tingkat kedua, Corinthian di tingkat ketiga, dan pilaster Corinthian di loteng. Ia tidak menanggung apa-apa: ia membingkai gerbang.</p>
      <p>Hiburan percuma ialah cara memenangi hati rakyat (roti dan sarkas). Bangunan itu hadiah daripada dinasti Flavian, dan monumen kepadanya.</p>
      <p>Dalam peperiksaan (2.2): gabungan Rom antara orde Yunani yang dipinjam dengan teknologinya sendiri (konkrit, gerbang, bumbung gerbang).</p>
      <p>Rajah menaikkan empat tingkat dan membelahnya pada ${red('vaults')} di bawah tempat duduk.</p>`,
    cam: { target: [ST.colosseum, 1.4, 0], az: 12, el: 34, dist: 32 }, lit: 'vaults', look: {}, scene: 'colosseum',
    fig: "Gerbang, orde, bumbung gerbang",
  },
  {
    kicker: '2.3', title: "Kuil pengebumian Hatshepsut", sub: "teres firaun wanita menentang tebing",
    body: `
      ${plate(21)}
      <p class="lede">Di Deir el-Bahri, seberang Sungai Nil dari Thebes, Hatshepsut membina kuil untuk pemujaannya sendiri dan dewa Amun: ${M.HAT.terraces} teres naik ke arah tebing, disambung oleh tanjakan pada satu paksi, masing-masing dihadapi oleh lorong tiang.</p>
      <p>Hatshepsut memerintah sebagai firaun, bukan sebagai permaisuri, dan kuil itu ialah tuntutannya terhadap kesahihan. Reliefnya menceritakan kelahirannya yang ilahi sebagai anak Amun dan ekspedisi perdagangannya ke Punt; patung menunjukkannya dengan kain kepala raja dan janggut palsu, kadangkala sebagai sphinx. Pegawainya Senenmut dikreditkan dengan reka bentuknya. Teres mendatar dan tiang kuil menjawab tebing yang menegak, dan bangunan itu seolah-olah tumbuh daripada batu.</p>
      <p>Selepas kematiannya penggantinya, Thutmose III, memusnahkan banyak imejnya dan mengeluarkan namanya: tindakan ingatan politik. Kuil itu melayani perarakan perayaan Amun merentasi sungai.</p>
      <p>Dalam peperiksaan (2.3): tujuan dan penaung (pemerintah yang perlu mewajarkan pemerintahannya) membentuk karya itu, dan penerimaannya selepas kematiannya.</p>
      <p>Rajah menaikkan teres menentang tebing dan memanjat ${red('ramps')} pada paksi.</p>`,
    cam: { target: [ST.hatshepsut, 1.4, 0.5], az: 22, el: 26, dist: 34 }, lit: 'ramps', look: {}, scene: 'hatshepsut',
    fig: "Teres dan tanjakan",
  },
  {
    kicker: '2.3', title: "Makam Tutankhamun, keranda paling dalam", sub: "emas untuk keabadian",
    body: `
      ${plate(23)}
      <p class="lede">Howard Carter menemui makam raja muda Tutankhamun di Lembah Raja-raja pada ${M.TUT.found}, hampir utuh. Jasad raja terbaring dalam tiga keranda bersarang; yang paling dalam ialah emas tulen, ${M.TUT.kg} kg, ditatah dengan enamel dan batu separa berharga.</p>
      <p>Keranda-keranda itu terletak dalam sarkofagus batu, di dalam empat mazbah kayu bersadur emas yang memenuhi bilik pengebumian. Yang paling dalam menunjukkan raja sebagai <b>Osiris</b>, dewa orang mati dan kelahiran semula: lengan bersilang memegang <b>cokmar dan cambuk</b> kerajaan, janggut palsu, tudung kepala diraja, ular tedung dan burung hering Mesir Hilir dan Hulu pada dahinya, sayap pelindung dewi-dewi membalut tubuhnya.</p>
      <p>Emas dianggap daging para dewa, tidak membusuk: bahan itu sendiri memenuhi tujuannya. Makam itu dibuat bukan untuk khalayak kecuali raja dan dewa-dewa; kemasyhurannya datang daripada penemuannya, yang mencetuskan gelombang ketakjuban orang ramai terhadap Mesir di Barat.</p>
      <p>Dalam peperiksaan (2.3): tujuan pengebumian, pemujaan kelahiran semula, dan bahan sebagai makna.</p>
      <p>Rajah membuka mazbah, sarkofagus dan dua keranda berturut-turut, sehingga ke ${red('gold')}.</p>`,
    cam: { target: [ST.tut, 1.2, 0], az: 14, el: 26, dist: 20 }, lit: 'gold', look: {}, scene: 'tut',
    fig: "Mazbah, sarkofagus, keranda, emas",
  },
  {
    kicker: '2.3', title: "Dewan Khalayak (apadana) Darius dan Xerxes", sub: "bangsa-bangsa sebuah empayar, di Persepolis",
    body: `
      ${plate(30)}
      <p class="lede">Di sebuah teres di Persepolis, Darius I dan anaknya Xerxes membina <b>apadana</b>, dewan menghadap: segi empat sama ${A.hall} tiang, enam kali enam, dengan serambi di tiga sisi, ${A.total} tiang kesemuanya, kira-kira ${A.m} m tinggi, dengan kepala tiang berbentuk bahagian hadapan haiwan yang saling membelakangi.</p>
      <p>Relief pada tangganya menunjukkan ${A.delegations} perwakilan daripada bangsa-bangsa empayar, masing-masing dengan pakaiannya sendiri, membawa hadiah (ufti) kepada raja: kain, bekas, haiwan. Pengawal Parsi dan Media berbaris di sisi yang lain. Tokoh-tokohnya tenang dan teratur, diulang dalam perarakan, tiada siapa bertarung atau menderita: imej empayar yang aman dan tersusun, berhimpun mengelilingi raja.</p>
      <p>Bangsa Parsi Achaemenid mengambil daripada seni semua rakyat mereka (Assyria, Mesir, Greece, Mesopotamia) dan mencipta gaya mereka sendiri: apadana dibina, menurut inskripsi Darius, oleh tukang dari seluruh empayar. Alexander Agung membakar Persepolis pada 330 SM.</p>
      <p>Dalam peperiksaan (2.3): khalayak (mereka yang datang menghadap raja) dan tujuan (kuasa raja ke atas banyak bangsa) membentuk karya itu.</p>
      <p>Rajah: hutan tiang, dan ${red('delegations')} yang berarak di sepanjang tangga.</p>`,
    cam: { target: [ST.apadana, 1.8, 1.2], az: 16, el: 26, dist: 40 }, lit: 'delegations', look: {}, scene: 'apadana',
    fig: "Tiang dan perwakilan",
  },
  {
    kicker: '2.3', title: "Acropolis", sub: "Parthenon dan dewi bandar itu",
    body: `
      ${plate(35)}
      <p class="lede">Selepas orang Parsi menjarah Acropolis di Athens pada 480 SM, Pericles membinanya semula dengan wang daripada Liga Delos (pakatan Greece yang diketuai Athens). <b>Parthenon</b>, oleh Iktinos dan Kallikrates, dibina ${-PA.built[0]}–${-PA.built[1]} SM, dengan arca diketuai oleh Phidias.</p>
      <p>Parthenon ialah kuil <b>Doric</b> dengan ${PA.ends} tiang di hujung dan ${PA.sides} di sepanjang sisi, ${PA.l} × ${PA.w} m, dengan sentuhan Ionic (frieze berterusan mengelilingi cella). Perkadarannya mengikut nisbah, dan garisnya melengkung sedikit: lantai naik di tengah, tiang membengkak (entasis) dan condong ke dalam, penambahbaikan yang menjadikannya kelihatan lurus dan hidup. Di dalamnya berdiri Athena Parthenos Phidias daripada emas dan gading, kira-kira 12 m tinggi. Berdekatan terdapat Propylaia (pintu gerbang), kuil Ionic kecil Athena Nike dan Erechtheion dengan serambinya yang bertiang enam karyatid.</p>
      <p>Acropolis untuk Athena dan untuk Athens: perarakan Panathenaic mendakinya, frieze menunjukkan warga, pedimen menunjukkan dewa-dewa. Tujuannya keagamaan dan politik, monumen bagi bandar itu, demokrasinya dan empayarnya.</p>
      <p>Dalam peperiksaan (2.3): tujuan dan penaung (Pericles, dana Liga Delos), khalayak (warga dalam perarakan).</p>
      <p>Rajah: ${red("Parthenon")} di atas batu, dan ${blue('procession')} naik melalui Propylaia.</p>`,
    cam: { target: [ST.acropolis - 2, 1, 0.5], az: 6, el: 34, dist: 46 }, lit: 'parthenon', look: {}, scene: 'acropolis',
    fig: "Parthenon dan perarakan",
  },
  {
    kicker: '2.3', title: "Rumah Vettii", sub: "rumah bekas hamba, dibina untuk dilihat",
    body: `
      ${plate(39)}
      <p class="lede">Sebuah rumah di Pompeii, dibina semula selepas gempa bumi ${M.VETTII.rebuilt[0]} TM dan ditimbus oleh Vesuvius pada ${M.VETTII.rebuilt[1]}, dimiliki oleh dua beradik, Aulus Vettius Conviva dan Aulus Vettius Restitutus. Mereka <b>orang merdeka</b> (bekas hamba) yang menjadi kaya dalam perdagangan.</p>
      <p><b>Domus</b> Rom disusun pada satu paksi. Dari jalan, pintu masuk yang sempit (<b>fauces</b>) membuka ke <b>atrium</b>, dewan dengan lubang di bumbung (compluvium) di atas kolam untuk air hujan (<b>impluvium</b>); di luarnya terdapat <b>peristil</b>, taman yang dikelilingi tiang. Pandangan menembusi terus, dari pintu ke taman: rumah itu dimaksudkan untuk dilihat ke dalamnya.</p>
      <p>Dinding dicat dalam <b>Gaya Keempat</b>: adegan mitologi berbingkai, seperti di bilik Ixion, diletakkan di antara seni bina yang dicat dan medan warna. Di pintu masuk, Priapus yang dicat menimbang kemaluannya terhadap sebuah beg wang: kekayaan dan kesuburan, jenaka dan bangga. Rumah itu ialah pentas untuk lawatan pagi para pelanggan pemiliknya.</p>
      <p>Dalam peperiksaan (2.3): penaung (wang baharu, mempamerkan status) dan khalayak (pelawat) membentuk rumah itu.</p>
      <p>Rajah: ${red('axis')} dari pintu ke taman, dan ${blue('impluvium')} di atrium.</p>`,
    cam: { target: [ST.vettii, 0, 0], az: 26, el: 48, dist: 32 }, lit: 'axis', look: {}, scene: 'vettii',
    fig: "Pintu, atrium, taman",
  },
  {
    kicker: '2.3', title: "Kepala seorang patrisian Rom", sub: "usia tua sebagai kebajikan",
    body: `
      ${plate(42)}
      <p class="lede">Kepala potret marmar, kira-kira ${M.PATR.cm} cm tinggi, dari Otricoli, zaman akhir Republik Rom: seorang lelaki tua, berkedut dalam.</p>
      <p>Gayanya ialah <b>verisme</b> (daripada bahasa Latin <i>verus</i>, benar): pipi cengkung, dahi berkerut, mulut nipis yang terkatup. Kedutan dikekalkan, mungkin dibesar-besarkan, kerana ia bermakna: pengalaman, kesungguhan (<b>gravitas</b>), khidmat kepada Republik. Ia bertentangan dengan ideal Greece, yang menjadikan tubuh muda dan wajah serupa.</p>
      <p>Keluarga patrisi menyimpan topeng lilin nenek moyang mereka (<b>imagines</b>) dan membawanya dalam perarakan pengebumian, supaya masa lalu keluarga berdiri di belakang ahli yang masih hidup; potret veristik dalam batu mungkin berkembang daripada adat itu. Wajah seorang lelaki, yang ditandai usia, ialah tuntutan politik: inilah rupa seumur hidup menunaikan tugas awam.</p>
      <p>Dalam peperiksaan (2.3): tujuan (menghormati nenek moyang dan menegaskan kedudukan keluarga) dan khalayaknya, dan verisme berbanding idealisme Greece.</p>
      <p>Rajah: ${red("kepala veristik")} dengan garisnya, dan ${blue("kepala yang diidealkan")} di sebelahnya.</p>`,
    cam: { target: [ST.patrician, 1.2, 0], az: 0, el: 8, dist: 15 }, lit: 'wrinkles', look: {}, scene: 'patrician',
    fig: "Setiap kedutan dikekalkan",
  },
  {
    kicker: '2.3', title: "Forum Trajan", sub: "tiang yang dililit peperangan",
    body: `
      ${plate(45)}
      <p class="lede">Forum empayar Rom yang terakhir dan terbesar, direka oleh Apollodorus dari Damsyik dan dibiayai oleh rampasan penaklukan Trajan ke atas Dacia (Romania moden): halaman besar, <b>Basilika Ulpia</b>, dua perpustakaan, Tiang Trajan, dan di lereng bukit Pasar Trajan daripada bata dan konkrit.</p>
      <p>Basilika, dewan panjang dengan apsis di setiap hujung, menempatkan mahkamah dan perniagaan; pelannya, nave dengan lorong, disinari clerestory, kemudian membentuk gereja Kristian. Di belakangnya berdiri tiang itu, setinggi ${T.feet} kaki Rom (kira-kira ${T.m} m). Frieze sepanjang kira-kira ${T.frieze} m melingkarinya ${T.turns} kali, <b>naratif berterusan</b> Perang Dacia (${T.wars.join(' and ')} TM) dengan ${T.figures.toLocaleString('en-US')} tokoh: berarak, membina kem, menyeberangi sungai, pengepungan, Trajan berucap kepada tenteranya. Abunya diletakkan di tapaknya.</p>
      <p>Ia hampir tidak dapat dibaca dari tanah; penonton mungkin mengikutinya dari teres perpustakaan. Ia monumen kepada maharaja sebagai jeneral dan pembina, dan kepada tentera.</p>
      <p>Dalam peperiksaan (2.3): naungan dan propaganda empayar; pelan basilika; naratif tiang itu.</p>
      <p>Rajah melingkarkan ${red('frieze')} naik pada tiang, dan menyusun ${blue('basilica')} di sebelahnya.</p>`,
    cam: { target: [ST.trajan, 3.8, 0.8], az: 18, el: 14, dist: 30 }, lit: 'helix', look: {}, scene: 'trajan',
    fig: "Lingkaran 23 lilitan",
  },
  {
    kicker: '2.3', title: "Kanun Hammurabi", sub: "undang-undang yang diberikan oleh dewa matahari",
    body: `
      ${plate(19)}
      <p class="lede">Stela basalt setinggi ${M.CODE.m} m, didirikan oleh Hammurabi, raja Babylon, kira-kira 1792–1750 SM. Seorang raja Elam membawanya sebagai rampasan ke Susa, di Iran sekarang, pada abad kedua belas SM; penggali Perancis menemuinya di sana pada ${M.CODE.found}.</p>
      <p>Di atas, dalam relief, Hammurabi berdiri di hadapan <b>Shamash</b>, dewa matahari dan dewa keadilan, yang duduk di atas takhta dengan api naik dari bahunya dan menyerahkan kepada raja sebatang rod dan cincin, lambang kuasa. Badan Shamash dari sisi, mahkota bertanduknya dipusingkan menghadap kita (pandangan gubahan); duduk pun dia masih setinggi raja yang berdiri: dia yang lebih besar. Di bawah dan di belakang terdapat undang-undang, dalam tulisan paku: kira-kira ${M.CODE.laws} daripadanya, masing-masing “jika… maka…”, hukuman sering diskalakan mengikut pangkat sosial mereka yang terlibat.</p>
      <p>Imej itu memberitahu khalayak mengapa mesti patuh: undang-undang datang daripada dewa melalui raja. Teksnya salah satu kod undang-undang bertulis tertua yang masih ada; stela itu terbuka kepada umum, monumen keadilan diraja.</p>
      <p>Dalam peperiksaan (2.3): tujuan (mengesahkan undang-undang dan raja) membentuk rupa (relief di atas teks).</p>
      <p>Rajah: ${red("Pemberian Shamash")} kuasa di atas, ${blue('laws')} memenuhi batu di bawah.</p>`,
    cam: { target: [ST.hammurabi, 2.5, 0], az: 8, el: 6, dist: 11 }, lit: 'relief', look: {}, scene: 'hammurabi',
    fig: "Kuasa dari atas",
  },
  {
    kicker: '2.4', title: "Kuil Minerva dan arca Apollo", sub: "kuil Etruscan, dikenali daripada Vitruvius",
    body: `
      ${plate(31)}
      <p class="lede">Kuil di Veii, berhampiran Rom, dibina daripada kayu, bata lumpur dan tuf, dan hampir tiada yang tinggal. Arca terakotanya masih ada, antaranya <b>Apollo dari Veii</b>, kira-kira ${M.VEII.m} m, ditemui pada ${M.VEII.found}, dikaitkan dengan pengukir ulung <b>Vulca</b>.</p>
      <p>Rupa kuil itu dibina semula daripada asasnya dan daripada <b>Vitruvius</b>, arkitek Rom yang memerihalkan kuil Etruscan (Tuscan) kira-kira lima abad kemudian: <b>podium</b> tinggi dengan <b>tangga di hadapan sahaja</b>, serambi dalam dengan tiang Tuscan yang jarang, dan ${M.VEII.cellas} cella di belakang; bumbung rendah dengan cucur atap yang lebar. Tidak seperti kuil Greece, yang dihampiri dari semua sisi, ia menghadap satu arah.</p>
      <p>Apollo berdiri di atas tunggangan bumbung bersama dewa lain, kisah dewa itu bersaing dengan Herakles memperebutkan seekor rusa suci diceritakan di langit. Dia melangkah ke hadapan, jubahnya berlipat rapat, senyuman Archaic di wajahnya: pengaruh Greece, dibuat dalam tanah liat, bahan Etruscan untuk arca besar.</p>
      <p>Dalam peperiksaan (2.4): bagaimana tafsiran bergantung pada bukti (sisa yang digali, teks Rom, perbandingan dengan karya Greece), dan betapa sedikitnya teks Etruscan sendiri memberitahu kita.</p>
      <p>Rajah: kuil seperti yang diperihalkan Vitruvius, ${red("Apollo")} melangkah di tunggangan bumbung, ${blue("tangga hadapan")}.</p>`,
    cam: { target: [ST.veii, 2.0, 0.5], az: 30, el: 16, dist: 22 }, lit: 'apollo', look: {}, scene: 'veii',
    fig: "Kuil daripada sebuah teks",
  },
  {
    kicker: '2.4', title: "Kemenangan Bersayap Samothrace", sub: "mendarat di atas kapal, dalam angin",
    body: `
      ${plate(37)}
      <p class="lede">Nike, dewi kemenangan, mendarat di haluan kapal perang, sayapnya terbentang ke belakang, angin menekan jubahnya pada badannya. Tokoh marmar ini setinggi kira-kira ${M.NIKE.m} m; Charles Champoiseau menemuinya di pulau Samothrace pada ${M.NIKE.found}.</p>
      <p>Jubah itu ialah pameran utama karya ini: nipis dan melekat di mana angin menekannya, dalam dan ditiup angin di mana ia mengalir di belakang, permainan cahaya dan bayang. Postur itu berpusing dalam ruang, detik itu ditangkap: gerakan dan drama <b>Hellenistik</b>.</p>
      <p>Cara ia dimaksudkan untuk dilihat telah berubah dengan bukti. Penggalian kemudian menemui tempat ia berdiri, tinggi di Sanctuary of the Great Gods, mungkin dalam lembangan air, dilihat dari bawah dan dari sisi; tangan kanannya ditemui pada ${M.NIKE.hand}. Marmar kelabu kapal itu datang dari Rhodes, yang mencadangkan persembahan Rhodes untuk kemenangan laut; siapa yang menang, dan bila, masih diperdebatkan.</p>
      <p>Dalam peperiksaan (2.4): bagaimana arkeologi mengubah tafsiran latar, pemandangan dan makna karya itu.</p>
      <p>Rajah: ${red('wings')} berwarna merah, ${blue('wind')} bertiup ke arahnya.</p>`,
    cam: { target: [ST.nike, 2.4, 0.4], az: 30, el: 8, dist: 18 }, lit: 'nike', look: {}, scene: 'nike',
    fig: "Kemenangan dalam angin",
  },
];

const workPlate = n => ({ text: `${work(n).title}. ${[work(n).artist, work(n).place, work(n).culture].filter(Boolean).join(', ')}${work(n).artist || work(n).place || work(n).culture ? '. ' : ''}${work(n).date}. ${work(n).medium}.`, facts: () => [['date', work(n).date], ['medium', work(n).medium]] });
const W = n => [['date', work(n).date], ['medium', work(n).medium]];
const st = (text, facts = () => []) => ({ text, facts });

export const PLATES = {
  ...Object.fromEntries(Object.keys(M.SITE).map(n => [`w${n}`, workPlate(+n)])),
  ziggurat: st(`Ziggurat: pelantar bata lumpur kira-kira ${M.ZIG.m} m tinggi, dindingnya condong, disusun lapisan demi lapisan.`, () => [['height', `kira-kira ${M.ZIG.m} m`], ['material', "bata lumpur"]]),
  temple: st(`Kuil Putih di atas, dikapur putih, mungkin untuk ${M.ZIG.god}. Para imam menyimpan patung dewa di dalam.`, () => W(12)),
  climb: st("Pendekatan paksi bengkok: tangga naik di satu sisi, kemudian membelok, jadi tempat suci tidak pernah dihadapi terus dari bawah.", s => [['climbed', `${Math.round(100 * M.zigClimb(M.U(s, 'zig')))}%`]]),
  narmer: st("Narmer, raja, dalam pandangan gubahan dan jauh lebih besar daripada sesiapa pun: skala hierarki.", () => W(13)),
  enemy: st("Musuh yang melutut, dipegang pada rambut: kemenangan raja sebagai tanda, diulang dalam seni Mesir selama beribu-ribu tahun.", () => [['found', `Hierakonpolis, ${M.NARMER.found}`]]),
  registers: st("Register pada garis tanah: yang atas dengan nama raja di antara dewi berkepala lembu, adegan utama, musuh yang gugur di bawah.", () => [['height', `kira-kira ${M.NARMER.cm} cm`]]),
  votive: st(`${M.VOTIVE.n} patung simpanan itu, dikebumikan di bawah lantai Kuil Persegi: penyembah melalui wakil.`, () => [['found', `${M.VOTIVE.found}`], ['tallest', `kira-kira ${M.VOTIVE.tallest} cm`]]),
  eyes: st("Mata: tatahan kulit kerang dan batu kapur hitam, besar dan terbuka luas, memberi perhatian kepada dewa.", () => [['inlay', "kulit kerang, batu kapur hitam"]]),
  scribe: st(`Jurutulis yang Duduk: batu kapur bercat, ${M.SCRIBE.cm} cm, badannya yang lembut menandakan pangkat di bawah raja.`, () => [['found', `Saqqara, ${M.SCRIBE.found}`], ['height', `${M.SCRIBE.cm} cm`]]),
  scroll: st("Papirus, terbentang di atas kiltnya: jawatannya, menulis untuk raja.", () => [['material', "papirus (ditunjukkan dalam batu)"]]),
  box: st(`Kotak: kayu bertatah kulit kerang, lapis lazuli dan batu kapur merah, ${M.UR.h} × ${M.UR.l} cm.`, () => [['found', `Ur, ${M.UR.found}`]]),
  king: st("Raja, di atas pada kedua-dua sisi, lebih besar daripada semua orang, kepalanya melepasi bingkai.", s => [['side', `${M.urSide(M.U(s, 'ur') + 0.07)}`]]),
  figures: st(`${M.UR.registers} register setiap sisi, dibaca dari bawah ke atas: pada Perang, kereta kuda, askar, tawanan; pada Damai, pembawa, ternakan, jamuan.`, () => [['registers', `${M.UR.registers} setiap sisi`]]),
  ...Object.fromEntries(M.PYR.map(p => [p.key, st(`Piramid ${p.name}: kira-kira ${p.h} m tinggi ketika dibina, ${p.b} m setiap sisi, batu kapur yang dipotong dahulunya disalut dengan batu kapur putih.`, s => [['height', `kira-kira ${p.h} m`], ['built', `${Math.round(100 * M.pyrRise(M.U(s, 'giza'), M.PYR.indexOf(p)))}%`]])])),
  sphinx: st(`Sphinx Agung: singa berkepala raja, diukir daripada batuan dasar, kira-kira ${M.SPHINX.l} m panjang dan ${M.SPHINX.h} m tinggi.`, () => [['length', `kira-kira ${M.SPHINX.l} m`]]),
  pair: st(`Raja Menkaura dan permaisuri: grauwake, ${M.MENK.cm} cm, raja melangkah, terikat pada papak belakang.`, () => [['found', `${M.MENK.found}, kuil lembah`], ['height', `${M.MENK.cm} cm`]]),
  queen: st("Permaisuri, memeluk raja: lengannya di belakang raja, tangannya pada lengan raja.", () => W(18)),
  columns: st(`${K.cols} tiang dalam ${K.rows} baris: ${K.nave} di tengah kira-kira ${K.tall} m tinggi, selebihnya kira-kira ${K.short} m.`, () => [['tall', `kira-kira ${K.tall} m`], ['short', `kira-kira ${K.short} m`]]),
  roofs: st("Bumbung: yang di tengah dinaikkan di atas tiang tinggi, yang di sisi lebih rendah.", () => [['difference', `kira-kira ${K.tall - K.short} m`]]),
  clerestory: st("Clerestory: jeriji batu pada jalur dinding antara bumbung tinggi dan rendah, membiarkan cahaya masuk ke dewan.", () => [['hall', `kira-kira ${K.w} × ${K.d} m`]]),
  light: st("Cahaya matahari melalui clerestory, jatuh sebagai berkas ke dalam hutan tiang yang suram.", s => [['sun', `${Math.round(M.sunEl(M.U(s, 'karnak')))}° ke atas`]]),
  aten: st("Aten, cakera matahari, sinarnya berakhir dengan tangan, sebahagian memegang ankh (kehidupan) kepada raja dan permaisuri.", () => [['rays', `${M.AMARNA.rays} drawn`]]),
  family: st("Akhenaten dan Nefertiti, duduk berhadapan: kepala panjang, perut lembut, garis luar melengkung.", () => W(22)),
  daughters: st("Tiga puteri: seorang dicium, dua bermain di riba ibu mereka.", () => [['size', `${M.AMARNA.h} × ${M.AMARNA.w} cm`]]),
  papyrus: st("Papirus, dibaca dari kiri ke kanan: Anubis membawa Hunefer masuk, penimbangan, Thoth, Horus, Osiris.", () => W(24)),
  scale: st("Neraca, dijaga oleh Anubis: jantung mesti tidak lebih berat daripada bulu.", s => [['beam', `${(M.beam(M.U(s, 'hunefer')) * 180 / Math.PI).toFixed(1)}°`]]),
  heart: st("Jantung Hunefer: catatan perbuatannya, ditimbang.", () => [['verdict', 'justified']]),
  feather: st("Bulu Maat: kebenaran, keadilan dan ketertiban.", () => [['goddess', "Maat"]]),
  lamassu: st(`Lamassu: lembu jantan bersayap berkepala manusia daripada alabaster, kira-kira ${M.LAMASSU.m} m, masih bercantum dengan pintu gerbang.`, s => [['view', M.lamView(M.U(s, 'lamassu'))]]),
  fifth: st(`Kaki kelima: dari depan dua kaki berdiri diam; dari sisi empat kaki melangkah. ${M.LAMASSU.legs} kesemuanya.`, () => [['legs', `${M.LAMASSU.legs}`]]),
  ag_civic: st("Bangunan demokrasi: Stoa Diraja, Bouleuterion (dewan majlis) dan Tholos.", s => [['period', M.AGORA_PERIODS[M.agoraPhase(M.U(s, 'agora'))]]]),
  ag_stoas: st("Stoa: lorong bertiang berbumbung untuk perniagaan, mahkamah dan falsafah. Stoa Attalos kira-kira 115 m panjang.", s => [['period', M.AGORA_PERIODS[M.agoraPhase(M.U(s, 'agora'))]]]),
  ag_heph: st("Kuil Hephaistos, kuil Doric di atas bukit di atas agora, masih berdiri.", () => [['period', "Klasik"]]),
  ag_odeion: st("Odeion Agrippa, dewan konsert Rom yang dibina di tengah agora yang terbuka.", () => [['period', "Rom"]]),
  way: st("Jalan Panathenaic: laluan perarakan dari pintu gerbang bandar, merentasi agora, naik ke Acropolis.", () => [['span', `${-M.AGORA_SPAN[0]} SM–${M.AGORA_SPAN[1]} TM`]]),
  kore: st(`Peplos Kore, kira-kira ${M.KORE.m} m: menghadap depan, kaki rapat, senyuman Archaic; lengan bawah kirinya, yang hilang, memegang persembahan.`, () => [['found', `${M.KORE.found}, Acropolis`], ['height', `kira-kira ${M.KORE.m} m`]]),
  paint: st("Catnya, seperti yang ditunjukkan oleh kesan: jalur haiwan dan corak, mungkin pakaian seorang dewi, bukan peplos.", s => [['shown', `${Math.round(100 * M.paintU(M.U(s, 'kore')))}%`]]),
  couch: st(`Divan jamuan terakota, ${M.SPOUSES.h} × ${M.SPOUSES.l} m, dibuat dalam dua bahagian; ia menyimpan abu mayat yang dibakar.`, () => [['found', `Cerveteri, ${M.SPOUSES.found}`]]),
  wife: st("Isteri, berbaring di sebelah suaminya pada jamuan, sebagai setara: adat Etruscan yang dianggap mengejutkan oleh penulis Greece.", () => W(29)),
  husband: st("Suami, lengannya di bahu isterinya, tangannya dahulu memegang sesuatu yang mereka kongsi.", () => W(29)),
  room: st(`Bilik yang dipotong dalam tuf di Tarquinia, siling dicat sebagai bumbung; ditemui ${M.TRICLINIUM.found}.`, () => [['found', `${M.TRICLINIUM.found}`]]),
  banquet: st(`Jamuan pada dinding belakang: pasangan berbaring di atas ${M.TRICLINIUM.couches} divan, dilayan oleh pembantu.`, () => W(32)),
  dancers: st("Penari dan pemuzik pada dinding sisi, dengan lira dan seruling berganda, di antara pokok dan burung.", () => [['technique', 'fresco']]),
  krater: st(`Krater calyx, ${M.KRATER.cm} cm, dalam figura merah: kilat hitam mengelilingi tokoh yang dibiarkan dalam warna tanah liat.`, () => W(33)),
  grounds: st("Beberapa garis tanah pada ketinggian berbeza: tokoh diletakkan ke atas dan ke bawah landskap.", () => [["garis tanah", `${M.KRATER.grounds} drawn`]]),
  kfigures: st("Apollo dan Artemis memanah anak-anak Niobe, pada satu sisi; Herakles dan Athena di antara wira pada sisi yang lain.", () => [['painter', "Pelukis Niobid"]]),
  frame: st("Naiskos: pilaster dan pedimen, muka kuil kecil mengelilingi adegan; inskripsi menamakan Hegeso, anak Proxenos.", () => [['height', `kira-kira ${M.HEGESO.m} m`]]),
  hegeso: st("Hegeso, duduk, melihat permata yang diambilnya daripada kotak.", () => W(36)),
  maid: st("Pembantunya, berdiri, menghulurkan kotak permata.", () => [['found', `Kerameikos, ${M.HEGESO.found}`]]),
  necklace: st("Kalung: dilukis, bukan diukir, dan hilang bersama cat.", s => [['shown', `${Math.round(100 * M.necklace(M.U(s, 'hegeso')))}%`]]),
  altar: st("Mazbah: pelantar dengan lorong bertiang Ionic mengelilingi puncaknya, tangga besar dipotong pada muka baratnya.", () => [['excavated', M.PERG.dug]]),
  frieze: st(`Gigantomachy: dewa menentang gergasi, kira-kira ${M.PERG.frieze} m panjang dan ${M.PERG.fh} m tinggi, dalam relief yang sangat tinggi.`, () => [['length', `kira-kira ${M.PERG.frieze} m`], ['height', `${M.PERG.fh} m`]]),
  giants: st("Gergasi merangkak dari frieze ke atas tangga: pertempuran memasuki ruang penonton.", () => [['style', "Hellenistik"]]),
  tiles: st(`Tessera: ${M.MOSAIC.tesserae} batu kecil yang dipotong, dilekatkan dalam mortar untuk menyalin lukisan.`, s => [['set', `${Math.round(100 * M.tileU(M.U(s, 'mosaic')))}%`]]),
  alexander: st("Alexander, tidak bertopi di atas kudanya, menerpa dari kiri.", () => W(40)),
  darius: st("Darius III, berpaling ke belakang dalam kereta kudanya, lengannya menjangkau, ketika pemandunya melarikan diri.", () => [['battle', "Issus, 333 SM (mungkin)"]]),
  spears: st("Lembing menentang langit, seekor kuda dipendekkan dari belakang: ilusi ruang seorang pelukis, dalam batu.", () => [['after', "lukisan Greece, k. 315 SM"]]),
  boxer: st(`Peninju Duduk: gangsa, ${M.BOXER.m} m, dituang dalam kepingan dengan kaedah lilin hilang; luka dan lebam ditatah dengan kuprum.`, s => [['found', `Rome, ${M.BOXER.found}`], ["kepala dipusingkan", `${Math.round(100 * M.boxerHead(M.U(s, 'boxer')) / 0.55)}%`]]),
  gloves: st("Caestus: tali kulit yang dililit pada tangan dan lengan bawah.", () => W(41)),
  rotunda: st(`Rotunda: konkrit, ${P.d} m lebar dan ${P.d} m tinggi, kubahnya berpetak (${P.rings} gelang daripada ${P.coffers}) dan dibuka dengan oculus.`, () => [['diameter', `${P.d} m`], ['oculus', `kira-kira ${P.oculus} m`]]),
  portico: st(`Portiko: ${P.cols} tiang granit, ${P.front} di hadapan, dan pedimen, seperti muka kuil Greece.`, () => [['columns', `${P.cols}`]]),
  sphere: st(`Sfera yang muat: ${P.d} m lebar, menyentuh lantai dan bahagian dalam kubah.`, () => [["diameter = tinggi", `${P.d} m`]]),
  sun: st("Matahari melalui oculus: cakera cahaya bergerak merentasi bahagian dalam sepanjang hari.", s => [["dari menegak", `${Math.round(Math.abs(M.sunTilt(M.U(s, 'pantheon'))) * 180 / Math.PI)}°`]]),
  chest: st(`Sarkofagus: marmar, ${M.LUDO.m} m tinggi, ditemui ${M.LUDO.found}.`, () => W(47)),
  romans: st("Askar Rom di bahagian atas: berperisai, tersusun, menang.", () => [['position', 'above']]),
  barbarians: st("Orang gasar (Goth) di bawah: berjanggut, jatuh, dipijak.", () => [['position', 'below']]),
  general: st("Jeneral, di tengah atas, tidak bertopi, lengannya dilontar keluar: tenang di tengah pertempuran. Mungkin Hostilian, anak Decius.", s => [['crowding', `${Math.round(100 * M.crowd(M.U(s, 'ludovisi')))}%`]]),
  kouros: st(`Kouros Anavysos: marmar, kira-kira ${M.KOUROS.m} m, kaki kiri ke hadapan, lengan di sisi, bebas daripada bongkah.`, () => W(27)),
  block: st("Bongkah: patung Mesir mengekalkan papak belakang dan batu di antara kaki dan lengan. Kouros tidak mempunyainya.", s => [['block', `${Math.round(100 * M.blockU(M.U(s, 'kouros')))}%`]]),
  dory: st(`Doryphoros: salinan marmar Rom, ${M.DORY.m} m, mengikut gangsa Polykleitos.`, s => [['contrapposto', `${Math.round(100 * M.contra(M.U(s, 'doryphoros')))}%`]]),
  hips: st("Garis pinggul: condong, berat pada kaki kanan, kaki kiri bengkok dan santai.", s => [['tilt', `${(M.HIP * M.contra(M.U(s, 'doryphoros')) * 180 / Math.PI).toFixed(1)}°`]]),
  shoulders: st("Garis bahu: condong ke arah yang bertentangan. Badan melengkung berbentuk S: contrapposto.", s => [['tilt', `${(-M.HIP * M.contra(M.U(s, 'doryphoros')) * 180 / Math.PI).toFixed(1)}°`]]),
  canon: st(`Kanon: bahagian-bahagian dalam perkadaran antara satu sama lain; di sini kepala kira-kira 1/${M.DORY.heads} daripada tinggi.`, () => [['head-heights', `${M.DORY.heads}`]]),
  augustus: st(`Augustus dari Prima Porta: marmar, ${M.AUG.m} m, lengan terangkat, baju perisai, Cupid di atas ikan lumba-lumba.`, () => [['found', `Prima Porta, ${M.AUG.found}`]]),
  ghost: st("Doryphoros di bawahnya: postur dan perkadaran yang sama, dipinjam.", s => [['shown', `${Math.round(100 * M.ghostU(M.U(s, 'augustus')))}%`]]),
  storeys: st(`Empat tingkat, ${C.arches} gerbang mengelilingi setiap satu: separuh tiang Tuscan, Ionic dan Corinthian, kemudian pilaster Corinthian di loteng.`, () => [['size', `kira-kira ${C.a} × ${C.b} m`], ['height', `kira-kira ${C.h} m`]]),
  vaults: st(`Bumbung gerbang silinder konkrit pada dinding jejari, menanggung kira-kira ${C.seats} penonton dan lorong ke tempat duduk mereka.`, () => [['seats', `about ${C.seats}`]]),
  cliff: st("Tebing Deir el-Bahri: tempat suci paling dalam kuil itu dipotong ke dalamnya.", () => [['site', "Deir el-Bahri"]]),
  terraces: st(`${M.HAT.terraces} teres, masing-masing dihadapi oleh lorong tiang daripada tiang segi empat sama.`, () => W(21)),
  ramps: st("Tanjakan, pada satu paksi, membawa perarakan naik dari lembah ke arah tempat suci dalam batu.", s => [['climbed', `${Math.round(100 * M.walk(M.U(s, 'hatshepsut')))}%`]]),
  shrines: st("Empat tabut kayu bersalut emas, bersarang, memenuhi kamar pengebumian.", () => [['found', `${M.TUT.found}`]]),
  sarcophagus: st("Sarkofagus batu, kuarzit, di dalam tabut itu.", () => [['material', 'quartzite']]),
  coffins: st("Keranda luar dan tengah, daripada kayu bersalut emas, dalam bentuk raja.", () => [['coffins', "3 kesemuanya"]]),
  gold: st(`Keranda paling dalam: emas tulen, ${M.TUT.kg} kg, raja sebagai Osiris, memegang tongkat gembala dan cemeti.`, () => [['weight', `${M.TUT.kg} kg`], ['medium', work(23).medium]]),
  hall: st(`Dewan: ${A.hall} tiang, enam kali enam, dan serambi di tiga sisi, ${A.total} kesemuanya, setinggi kira-kira ${A.m} m.`, () => [['columns', `${A.total}`]]),
  stairs: st("Tangga: mukanya diukir dengan pembawa ufti dan pengawal.", () => W(30)),
  delegations: st(`${A.delegations} perwakilan, masing-masing dalam pakaiannya sendiri, membawa hadiah tanah mereka kepada raja.`, () => [['delegations', `${A.delegations}`]]),
  parthenon: st(`Parthenon: Doric, ${PA.ends} × ${PA.sides} tiang, ${PA.l} × ${PA.w} m, dibina ${-PA.built[0]}–${-PA.built[1]} SM.`, () => [['architects', "Iktinos dan Kallikrates"]]),
  others: st("Propylaia (pintu gerbang), Kuil Athena Nike, dan Erechtheion dengan serambinya yang bertiang enam caryatid.", () => [['caryatids', '6']]),
  route: st("Perarakan Panathenaic: naik melalui Propylaia dan menyusuri Parthenon ke mazbah Athena.", s => [['walked', `${Math.round(100 * M.procession(M.U(s, 'acropolis')))}%`]]),
  house: st(`Rumah Vettii: dibina semula selepas ${M.VETTII.rebuilt[0]} TM, tertimbus pada ${M.VETTII.rebuilt[1]}.`, () => [['owners', "adik-beradik Vettii, hamba yang dibebaskan"]]),
  peristyle: st("Peristyle: taman yang dikelilingi tiang, bilik-biliknya dilukis dalam Gaya Keempat.", () => [['style', "Gaya Keempat"]]),
  impluvium: st("Impluvium: kolam di lantai atrium, menakung air hujan melalui compluvium di atas.", () => [['room', 'atrium']]),
  axis: st("Paksi: dari pintu masuk, melalui atrium, ke taman. Pelawat dapat melihat terus ke dalam.", s => [['walked', `${Math.round(100 * M.visit(M.U(s, 'vettii')))}%`]]),
  veristic: st(`Patrisian: marmar, kira-kira ${M.PATR.cm} cm, setiap garis usia dikekalkan.`, () => W(42)),
  wrinkles: st("Kedutan: alur di dahi, pipi cengkung, lipatan di tepi mulut: gravitas dan pengalaman.", () => [['style', 'verism']]),
  ideal: st("Kepala yang diidealkan, Yunani dan Klasik: licin, tidak menua, sama bagi semua orang.", () => [['style', 'idealism']]),
  column: st(`Tugu Trajan: ${T.feet} kaki Rom (kira-kira ${T.m} m) di atas alas yang menyimpan abunya.`, () => [['height', `kira-kira ${T.m} m`]]),
  helix: st(`Frieze: sepanjang kira-kira ${T.frieze} m, ${T.turns} lilitan, ${T.figures.toLocaleString('en-US')} figura: Perang Dacia.`, s => [['wound', `${Math.round(100 * M.frieze(M.U(s, 'trajan')))}%`]]),
  libraries: st("Dua perpustakaan, Yunani dan Latin, di kedua-dua sisi tiang: dari tingkat atasnya pembaca boleh mengikuti frieze itu.", () => [['libraries', '2']]),
  basilica: st("Basilica Ulpia: dewan dengan nave, lorong sisi dan apsis di setiap hujung, untuk mahkamah dan perniagaan.", () => W(45)),
  stele: st(`Stele: basalt, setinggi ${M.CODE.m} m. Dibawa ke Susa sebagai rampasan; ditemui di sana pada ${M.CODE.found}.`, () => W(19)),
  relief: st("Shamash, bersemayam, menyerahkan kepada Hammurabi sebatang tongkat dan cincin: undang-undang raja datang daripada dewa.", () => [['god', "Shamash (matahari, keadilan)"]]),
  laws: st(`Kira-kira ${M.CODE.laws} undang-undang dalam tulisan paku, masing-masing “jika… maka…”.`, s => [['written', `${Math.round(100 * M.write(M.U(s, 'hammurabi')))}%`]]),
  etemple: st(`Kuil Etruscan seperti yang diperihalkan Vitruvius: podium tinggi, serambi dalam, ${M.VEII.cellas} cella, bumbung lebar dan rendah.`, () => [['cellas', `${M.VEII.cellas}`]]),
  front: st("Tangga di hadapan sahaja: kuil menghadap satu arah, tidak seperti kuil Yunani.", () => [['approach', "dari hadapan"]]),
  apollo: st(`Apollo dari Veii: terakota, kira-kira ${M.VEII.m} m, melangkah di sepanjang rabung bumbung; dikaitkan dengan Vulca.`, () => [['found', `${M.VEII.found}`]]),
  prow: st("Haluan kapal, daripada marmar kelabu dari Rhodes.", () => [['marble', "kelabu, dari Rhodes"]]),
  nike: st(`Nike: figura kira-kira ${M.NIKE.m} m, mendarat, sayap ke belakang, kain basah ditiup angin.`, () => [['found', `Samothrace, ${M.NIKE.found}`], ["tangan ditemui", `${M.NIKE.hand}`]]),
  wind: st("Angin dari hadapan, menekan kain pada tubuhnya dan menariknya ke belakang.", () => [['style', "Hellenistik"]]),
};
