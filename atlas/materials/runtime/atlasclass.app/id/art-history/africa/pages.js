// The chapter, page by page: text on the left (each required work as a plate, our drawing of it, with the CED caption),
// and for the figure on the right the camera, the one lit thing and what is shown. Numbers come from model.js; works,
// dates and media from works.js (the CED's own captions).
import * as M from './model.js';
import { ST } from './world.js';
import { work } from '../works.js';
import { plate } from '../plates.js';

const red = t => `<span style="color:var(--red)">${t}</span>`;
const blue = t => `<span style="color:var(--blue)">${t}</span>`;
const D = M.DJENNE, Z = M.ZIMB, S = M.SIZE;

export const PAGES = [
  {
    kicker: "Unit 6", title: "Afrika", sub: "1100–1980 M",
    body: `
      <p class="lede">Empat belas karya dari sebuah benua dengan ratusan bangsa dan bahasa: kota batu di Afrika bagian selatan, masjid bata lumpur di dataran banjir Sungai Niger, kuningan dari istana kerajaan, bangku emas, figur, topeng, papan ingatan, dan tiang ukir yang bertanda tangan nyaris lengkap oleh seorang master yang dikenal.</p>
      <p>Pelajaran unit ini adalah tentang <b>konteks</b>. Sebagian besar karya ini dibuat untuk dipakai: dikenakan dan ditarikan, dimintai petunjuk, dipakai bersumpah, dinyanyikan, dan diarak. CED menyatakannya dengan jelas: seni Afrika “dimaksudkan untuk dipertunjukkan, bukan sekadar dipandang.” Di dalam etalase museum, sebuah topeng kehilangan kostumnya, musiknya, penarinya, dan penontonnya; ujian menanyakan apa semua itu.</p>
      <p>Gambar ini menjalankan jam dari ${M.MAP.from} hingga ${M.MAP.to}, melambat saat mendekati masa kini: setiap karya muncul, ${red('red')}, di wilayah asalnya ketika jam mencapai tahunnya. Sebagian besar karya itu baru, dari abad kesembilan belas dan kedua puluh: kayu jarang bertahan lebih lama di daerah tropis.</p>
      <table class="data">
        <tr><th>topik</th><th></th><th>karya</th></tr>
        <tr><td>6.1</td><td>Konteks budaya seni Afrika</td><td>168–173, 176, 178, 180</td></tr>
        <tr><td>6.2</td><td>Tujuan dan khalayak dalam seni Afrika</td><td>174, 175, 177, 179</td></tr>
        <tr><td>6.3</td><td>Teori dan tafsir seni Afrika</td><td>167</td></tr>
      </table>
      <p>Peringatan dari CED: orang luar sejak lama mengoleksi dan memamerkan seni Afrika sebagai <b>primitif, anonim, dan statis</b>. Seni itu bukan satu pun dari ketiganya. Para seniman adalah spesialis yang diakui, sering bekerja untuk pelindung yang berpengetahuan, dan tradisinya berubah melalui perdagangan, penaklukan, dan kontak. Unit 6 mencakup sekitar ${M.UNIT.share} dari bagian pilihan ganda.</p>`,
    cam: { target: [ST.map, 0, 1.0], az: 0, el: 70, dist: 112 }, lit: 'w167', look: {}, scene: 'map',
    fig: "Empat belas karya, satu benua",
  },
  {
    kicker: '6.1', title: "Masjid Agung Djenné", sub: "bangunan lumpur yang dibuat ulang oleh seluruh kota setiap tahun",
    body: `
      ${plate(168)}
      <p class="lede">Bangunan bata lumpur terbesar di dunia berdiri di dataran banjir Sungai Bani di Mali, ditinggikan di atas pelataran sekitar ${D.side} m persegi dan ${D.plat} m di atas alun-alun pasar.</p>
      <p>Masjid pertama di sini berasal dari abad ketiga belas, ketika, menurut kronik kota, penguasanya Koi Kunboro masuk Islam dan menjadikan istananya sebuah masjid. Pada tahun 1830-an, sang pembaru Seku Amadu membiarkannya runtuh dan membangun masjid yang lebih sederhana. Bangunan yang sekarang didirikan pada ${D.rebuilt[0]}–${D.rebuilt[1]}, di bawah pemerintahan kolonial Prancis, oleh serikat tukang batu yang dipimpin Ismaila Traoré, di atas bekas dasar masjid lama.</p>
      <p>Bahannya <b>adobe</b>: bata lumpur yang dijemur (<i>ferey</i>) disusun dengan adukan lumpur dan dilapisi plester lumpur, dengan dinding setebal ${D.wall[0]}–${D.wall[1]} cm. Tiga menara naik dari <b>dinding kiblat</b>, yang menghadap ke timur, ke arah Mekah dan ke pasar; telur burung unta diletakkan di puncaknya. Penopang memanjat dinding dan berakhir pada puncak-puncak di atas atap. Ikatan kayu palem, <b>toron</b>, mencuat dari dinding dalam barisan: itu adalah perancah permanen.</p>
      <p>Semua itu diperlukan karena hujan mengikis lumpur. Setiap tahun, sebelum musim hujan, kota mengadakan festival <b>pelapisan ulang plester</b>: anak laki-laki mengaduk lumpur, perempuan membawa air, dan laki-laki memanjat toron untuk mengoleskannya, di bawah arahan serikat tukang batu. Bangunan ini bertahan karena sebuah komunitas terus membuatnya: bentuknya, bahannya, dan kehidupan sosialnya adalah satu. Kota-kota tua Djenné adalah Situs Warisan Dunia UNESCO (${D.unesco}).</p>
      <p>Dalam ujian: bagaimana bahan dan iklim membentuk wujud dan perawatan, serta bagian-bagian masjid (dinding kiblat, menara minaret) dalam tradisi bangunan Afrika. Gambar ini menjalankan satu tahun: ${red("lumpur segar")} naik di dinding kiblat pada musim semi, dan ${blue('flood')} naik mengelilingi kota pada musim hujan, tertahan di bawah pelataran.</p>`,
    cam: { target: [ST.djenne, 1.2, 1.2], az: 24, el: 24, dist: 29 }, lit: 'plaster', look: {}, scene: 'djenne',
    fig: "Setahun di masjid",
  },
  {
    kicker: '6.1', title: "Plakat dinding, dari istana Oba", sub: "kuningan untuk dinding raja Benin",
    body: `
      ${plate(169)}
      <p class="lede">Para raja (oba) Benin, di wilayah yang kini menjadi Nigeria selatan, menyelubungi tiang-tiang kayu istana mereka dengan plakat kuningan persegi panjang: sekitar ${M.PLAQUE.n} masih bertahan. Plakat ini, di Metropolitan Museum, tingginya ${M.PLAQUE.cm} cm.</p>
      <p>Seorang kepala suku prajurit berdiri di tengah, menghadap depan dan paling besar, dalam relief tertinggi, mengenakan helm dan kalung bertatahkan koral serta kalung gigi macan tutul. Para prajurit mengapitnya, lebih kecil; lebih kecil lagi adalah para pelayan, satu membawa kipas, satu meniup terompet. Ini adalah <b>skala hierarkis</b>: ukuran menunjukkan pangkat, bukan jarak. Latar belakangnya dipenuhi pola kecil yang digores.</p>
      <p>Plakat dicor oleh serikat pengecor kuningan kerajaan, <b>Igun Eronmwon</b>, dengan proses <b>lilin hilang</b>: model lilin dilapisi tanah liat, lilinnya dilelehkan keluar, dan logam cair dituangkan ke dalam ruang yang ditinggalkannya. Kuningan dan tembaga datang dalam jumlah besar bersama pedagang Portugis sejak akhir abad kelima belas, sering berupa <b>manilla</b> berbentuk tapal kuda yang dipakai sebagai mata uang; kuningan, yang tidak berkarat, adalah bahan kerajaan. Tradisi lisan menempatkan plakat itu pada masa Oba Esigie dan putranya pada abad keenam belas.</p>
      <p>Plakat-plakat itu merekam kehidupan istana, ritual, dan perang, dan mungkin digantung dalam urutan naratif. Ketika Inggris tiba, plakat-plakat itu sudah diturunkan dan disimpan. Pada ${M.PLAQUE.looted}, <b>Ekspedisi Hukuman</b> Inggris menjarah Benin City, membakar istana, dan membawa pergi ribuan karya, itulah sebabnya plakat-plakat ini kini berada di museum-museum di seluruh dunia, dan mengapa pengembaliannya kini dirundingkan.</p>
      <p>Gambar: tinggi figur-figur sebagai pecahan dari plakat, naik menurut urutan pangkat: ${red("sang kepala suku")}, ${blue("para prajurit")}, para pelayan. Di belakang, plakat-plakat pada tiang istana.</p>`,
    cam: { target: [ST.benin - 0.6, 3.0, 0], az: 14, el: 10, dist: 24 }, lit: 'chief', look: {}, scene: 'benin',
    fig: "Ukuran menunjukkan pangkat",
  },
  {
    kicker: '6.1', title: "Sika dwa kofi (Bangku Emas)", sub: "jiwa bangsa Asante, yang tidak boleh diduduki siapa pun",
    body: `
      ${plate(170)}
      <p class="lede">Bagi orang Asante (Ashanti) di Ghana, bangku bukanlah perabot biasa: bangku seseorang menyimpan sesuatu dari rohnya. Bangku Emas menyimpan roh seluruh bangsa, yang hidup, yang telah mati, dan yang belum lahir.</p>
      <p>Menurut tradisi, sekitar 1700 pendeta Okomfo Anokye memanggilnya turun dari langit ke pangkuan Osei Tutu, Asantehene (raja) pertama, sehingga negara-negara bagian Asante bersatu di bawahnya. Namanya berarti “bangku emas yang lahir pada hari Jumat.” Bangku ini terbuat dari kayu berlapis emas, tingginya ${M.STOOL.cm} cm, dengan bentuk khas Asante: alas persegi panjang, tiang tengah dengan penyangga di sudut-sudutnya, dan dudukan melengkung. <b>Lonceng</b> dan figur-figur kecil musuh yang kalah, dari emas tuang, menggantung padanya.</p>
      <p>Bangku ini tidak pernah diduduki dan tidak pernah menyentuh tanah. Seperti dicatat CED, bangku ini ditampilkan <b>miring pada sisinya</b> dan bertumpu di atas bangkunya sendiri. Hanya Asantehene yang boleh memegangnya; bangku ini muncul hanya pada upacara-upacara besar, dan tempat penyimpanannya dirahasiakan. Ketika seorang kepala suku yang berjasa meninggal, bangkunya sendiri dihitamkan dan disimpan sebagai tempat pemujaan: bangku-bangku membawa para leluhur.</p>
      <p>Pada ${M.STOOL.war} gubernur Inggris Frederick Hodgson menuntut untuk duduk di atasnya. Tuntutan itu memicu <b>Perang Bangku Emas</b>, yang dipimpin Yaa Asantewaa, Ibu Suri Ejisu; Inggris tidak pernah mendapatkan bangku itu. Peristiwa ini adalah contoh paling jelas dalam unit ini tentang benda yang <i>adalah</i> negara itu sendiri, bukan sekadar gambaran tentangnya.</p>
      <p>Gambar: ${red("Bangku Emas")} turun dari atas, berbalik ke sisinya, dan bertumpu pada ${blue("bangkunya sendiri")}.</p>`,
    cam: { target: [ST.stool, 2.4, 0], az: 18, el: 30, dist: 17 }, lit: 'goldstool', look: {}, scene: 'stool',
    fig: "Miring pada sisinya, di atas bangkunya sendiri",
  },
  {
    kicker: '6.1', title: "Ndop Raja Mishe miShyaang maMbul", sub: "potret yang dikenali dari lambangnya, bukan wajahnya",
    body: `
      ${plate(171)}
      <p class="lede">Kerajaan Kuba di wilayah Kasai (Republik Demokratik Kongo) mengenang raja-rajanya (masing-masing disebut <i>nyim</i>) dalam patung kayu yang disebut <b>ndop</b>. Patung ini, setinggi ${M.NDOP.cm} cm, tersimpan di Brooklyn Museum dan dikenali sebagai Mishe miShyaang maMbul, yang memerintah sekitar 1760–1780.</p>
      <p>Setiap ndop mengikuti satu rumus: raja duduk bersila di atas alas, tenang dan simetris, mengenakan perlengkapan kerajaan, yaitu topi berpelindung (<i>shody</i>), sabuk, gelang lengan, dan hiasan bahu. Kepalanya sangat besar, sekitar sepertiga tinggi patung: proporsinya berdasarkan gagasan, bukan anatomi. Wajahnya bukan potret mirip. Yang membedakan satu raja dari raja lain adalah <b>ibol</b>, lambang pribadi yang diukir di alas di depannya: untuk raja ini, sebuah gendang dengan tangan di atasnya.</p>
      <p>Tradisi Kuba menyebut raja pendiri, Shyaam aMbul aNgoong, sebagai pemulai kebiasaan ini. Ndop lebih dari sekadar catatan: ia dianggap menyimpan kembaran sang raja. Ndop disimpan bersama para istri raja, yang merawatnya seperti merawat sang raja dan menyentuhnya demi kelahiran yang selamat, dan raja baru menghabiskan waktu menyendiri bersama patung pendahulunya. Permukaannya digosok dengan <i>tukula</i>, bubuk kayu camwood merah.</p>
      <p>Dalam ujian: potret kerajaan yang diidealkan dan menyebut seorang penguasa lewat lambang, bukan wajah; bandingkan rumus penguasa ini dengan patung raja Mesir. Gambar: ${red("ibol")} di depan raja, dan pada ${blue('blue')} bagian kepala dari tinggi tubuhnya.</p>`,
    cam: { target: [ST.ndop, 1.4, 0], az: 18, el: 10, dist: 15 }, lit: 'ibol', look: {}, scene: 'ndop',
    fig: "Kepala dan lambang",
  },
  {
    kicker: '6.1', title: "Figur kekuatan (Nkisi n’kondi)", sub: "sosok yang memburu pelaku kejahatan, satu paku demi satu paku",
    body: `
      ${plate(172)}
      <p class="lede">Sebuah <b>nkisi</b> Kongo adalah wadah bagi kekuatan roh; sebuah <b>nkondi</b> (“pemburu”) adalah nkisi yang memburu pelaku kejahatan. Patung ini, setinggi ${M.NKISI.cm} cm, tersimpan di Detroit Institute of Arts dan berasal dari wilayah Sungai Chiloango.</p>
      <p>Seorang pemahat membuat patungnya, tetapi seorang ahli ritual, <b>nganga</b>, yang membuatnya bekerja: ia mengisinya dengan <b>bilongo</b>, ramuan dari tanah, tumbuhan, dan bahan lain, dimasukkan ke dalam perut dan ditutup di balik <b>cermin</b> atau kaca. Cermin itu diyakini memungkinkan roh melihat ke dunia orang mati dan mengintai mangsanya. Patung ini berdiri condong ke depan, tangan di pinggang, siap bertindak, sikap khas patung-patung sejenis ini.</p>
      <p>Permukaannya penuh dengan <b>paku dan bilah</b>. Masing-masing dipukulkan oleh nganga untuk seorang klien: untuk mengesahkan sumpah atau perjanjian, menyelesaikan perselisihan, atau menjatuhkan hukuman pada pencuri atau pembohong. Sebuah pasak bisa menandai perkara yang telah selesai, sebuah paku yang dalam menandai kejahatan berat. Pihak-pihak dalam perjanjian kadang menjilat paku itu lebih dulu. Memukulkannya membangunkan nkondi, bahkan membuatnya murka, agar bertindak. Patung ini adalah catatan janji-janji sebuah masyarakat: ia baru selesai ketika tidak lagi dipakai.</p>
      <p>Pada akhir abad kesembilan belas, para misionaris menyita dan membakar patung-patung semacam ini sebagai “fetish,” bukti ilmu sihir; para pejabat kolonial dan kolektor membawa yang lain ke Eropa sebagai barang aneh. Dalam ujian: sebuah benda yang maknanya ada pada pemakaiannya, dibuat oleh lebih dari satu ahli, dan diubah oleh setiap pemakaian. Gambar: ${red('nails')} ditambahkan satu per satu melalui setiap putaran (gambar, bukan hitungan paku yang sebenarnya), dan ${blue("cermin")} di atas ramuan.</p>`,
    cam: { target: [ST.nkisi, 1.8, 0], az: 16, el: 10, dist: 17 }, lit: 'nails', look: {}, scene: 'nkisi',
    fig: "Satu paku untuk setiap sumpah",
  },
  {
    kicker: '6.1', title: "Topeng perempuan (Pwo)", sub: "kecantikan seorang perempuan, ditarikan oleh seorang laki-laki",
    body: `
      ${plate(173)}
      <p class="lede">Topeng <b>pwo</b> suku Chokwe menampilkan perempuan ideal: muda, cantik, seorang ibu. Topeng ini, setinggi ${S.pwo} cm, tersimpan di National Museum of African Art milik Smithsonian, terbuat dari kayu berukir dengan tatanan rambut dari serat dan anting-anting logam.</p>
      <p>Wajahnya halus dan tenang, matanya setengah terpejam, mulutnya terbuka memperlihatkan gigi yang diruncingkan. Tanda skarifikasi diukir secara relief: di dahi ada <b>cingelyengelye</b>, tanda berbentuk salib (kemungkinan dibuat meniru salib yang dibagikan misionaris Kapusin, dipakai sebagai lambang), dan tanda seperti air mata di bawah mata. Perempuan Chokwe dahulu memakai tanda-tanda semacam itu.</p>
      <p>Pwo menghormati perempuan, dan leluhur perempuan pendiri garis keturunan. Namun topeng ini diukir oleh laki-laki dan <b>dikenakan oleh laki-laki</b>: sang penari, dengan topeng dan kostum, meniru langkah seorang perempuan. Pwo tampil pada perayaan dan, pada masa lampau yang belum lama, pada <b>mukanda</b>, upacara inisiasi anak laki-laki. Seorang pemahat bisa membuat topeng berdasarkan perempuan yang ia kagumi, tetapi wajah itu menunjukkan sosok ideal, bukan seseorang yang nyata; ketika sang penari meninggal, topeng itu dikubur bersamanya.</p>
      <p>Dalam ujian: gender dan pertunjukan (sosok perempuan ideal yang ditampilkan oleh laki-laki), dan topeng sebagai satu bagian dari keseluruhan: kostum, musik, tarian, penonton. Gambar: topeng yang berputar, ${red('scarification')} berwarna merah dan ${blue('coiffure')} berwarna biru, dan seorang laki-laki yang menarikannya.</p>`,
    cam: { target: [ST.pwo + 1.3, 1.7, 0], az: 8, el: 8, dist: 16 }, lit: 'marks', look: {}, scene: 'pwo',
    fig: "Topeng dan penari",
  },
  {
    kicker: '6.1', title: "Ikenga (figur kuil)", sub: "tangan kanan seorang laki-laki, kekuatan dan keberhasilannya",
    body: `
      ${plate(176)}
      <p class="lede">Di antara orang Igbo di Nigeria tenggara, kemampuan seorang laki-laki untuk berhasil, bertani, berperang, berdagang, dan naik pangkat, diyakini terletak pada <b>tangan kanannya</b>. Sebuah <b>ikenga</b> adalah tempat pemujaan bagi kekuatan itu.</p>
      <p>Jenis yang paling rumit adalah seorang laki-laki duduk dengan <b>tanduk domba jantan</b> di kepalanya, sebilah <b>pisau</b> di tangan kanannya, dan taring gajah atau kepala yang dipenggal di tangan kirinya. Tanduk melambangkan tekad: seperti kata pepatah Igbo, domba jantan bertarung dengan kepala lebih dulu. Pisau adalah tangan yang bertindak. Ikenga yang lebih sederhana hanyalah kepala bertanduk di atas silinder; yang terbesar, dimiliki oleh seluruh garis keturunan atau kelompok usia, bisa setinggi lebih dari satu meter.</p>
      <p>Sebuah ikenga milik satu orang (kadang seorang perempuan berkedudukan tinggi). Ia ditahbiskan di hadapan kerabatnya, dan pemiliknya memberinya persembahan berupa ubi, kola, anggur, atau ayam jantan. Ikenga terikat pada dewa pribadinya (<i>chi</i>) dan cita-citanya sendiri: ketika ia meninggal, ikenga itu dibelah atau dihancurkan. Kata ini biasanya dijelaskan sebagai “tempat kekuatan,” meskipun makna pastinya masih diperdebatkan.</p>
      <p>Dalam ujian: seni yang bersifat pribadi dan aktif, sebuah benda yang memohon keberhasilan, bukan memamerkannya. Gambar: ${red("tanduknya")} dan ${blue("pisaunya")} di tangan kanan, pada sosok yang duduk.</p>`,
    cam: { target: [ST.ikenga, 1.6, 0], az: 16, el: 10, dist: 14 }, lit: 'horns', look: {}, scene: 'ikenga',
    fig: "Tanduk dan tangan kanan",
  },
  {
    kicker: '6.1', title: "Topeng gajah Aka", sub: "manik-manik, gajah, dan macan tutul: seni istana seorang raja",
    body: `
      ${plate(178)}
      <p class="lede">Di dataran rumput Kamerun barat, kerajaan-kerajaan Bamileke diperintah oleh seorang raja, <b>fon</b>. Hanya satu perkumpulan, <b>Kuosi</b>, yang boleh menarikan topeng gajah; anggotanya adalah bangsawan, pemegang gelar, orang kaya, dan prajurit besar, dan perkumpulan itu awalnya adalah perkumpulan prajurit.</p>
      <p>Topengnya adalah tudung kain yang menutupi kepala penari, dengan dua <b>telinga</b> bundar yang besar dan dua panel panjang, satu menjulur ke depan dan satu ke belakang: belalai gajah. Seluruhnya ditutupi <b>manik-manik kaca</b> yang diimpor dari Eropa (dari Venesia dan Bohemia), mahal dan menjadi tanda kekayaan, dijahit dalam pola <b>segitiga</b> yang mengingatkan pada bintik-bintik macan tutul. Salah satunya di Metropolitan Museum setinggi ${S.aka} cm.</p>
      <p>Gajah dan macan tutul adalah hewan kerajaan: fon diyakini mampu berubah menjadi gajah, dan macan tutul mampu berwujud manusia. Sang penari juga mengenakan kulit macan tutul, mahkota bulu, dan kostum lengkap, serta tampil pada pertemuan Kuosi, yang di masa lalu diadakan dua tahun sekali, dan pada pemakaman anggota dan raja. Topeng itu memamerkan kekuasaan fon dan kekayaan perkumpulan.</p>
      <p>Dalam ujian: perdagangan (manik-manik impor) sebagai bahan kekuasaan lokal; topeng sebagai bagian dari kostum dan pertunjukan. Gambar: ${red("segitiga manik-manik")} pada panel belalai dan ${blue("telinga")}.</p>`,
    cam: { target: [ST.aka, 2.1, 0], az: 24, el: 10, dist: 17 }, lit: 'beads', look: {}, scene: 'aka',
    fig: "Telinga, belalai, dan bintik macan tutul",
  },
  {
    kicker: '6.1', title: "Tiang beranda dengan raja bertakhta dan istri seniornya", sub: "Olowe dari Ise, sang maestro yang mengukir istana",
    body: `
      ${plate(180)}
      <p class="lede">Pematung Yoruba <b>${work(180).artist}</b> (wafat 1938) dikenal dengan namanya, dan dipuji semasa hidupnya dalam <i>oriki</i>, puisi pujian. Sekitar 1910–1914 ia mengukir tiang-tiang beranda istana Ogoga (raja) Ikere; tiang ini, setinggi ${S.olowe} cm, tersimpan di Art Institute of Chicago.</p>
      <p>Tiang itu menopang atap, dan para figur itulah yang memikulnya. Sang raja duduk di singgasananya dengan mahkota manik-manik tinggi berbentuk kerucut, dengan seekor burung di puncaknya: perlindungan dari para ibu leluhur. Di belakangnya, jauh lebih tinggi, berdiri <b>istri seniornya</b>, tangannya di sandaran singgasana, kepalanya menjulang hingga ke atap. Di kakinya, kecil, seorang istri junior berlutut dan seorang peniup seruling berdiri.</p>
      <p>Skalanya adalah maknanya. Sang raja kecil; istri senior menjulang: ia menjaga kepentingan raja, dipercaya memiliki pertimbangan politik dan pengetahuan spiritual, dan pada upacara penobatan ia memasang mahkota di kepala raja. Olowe mengukir dalam-dalam, membebaskan figur-figur dari batang kayu sehingga ruang terbuka di antara mereka, dan memanjangkan leher dan kepala mereka. Sisa-sisa cat biru, merah, dan putih masih ada.</p>
      <p>Dalam ujian: seniman Afrika yang dikenal namanya, bertentangan dengan anggapan lama bahwa seni Afrika bersifat anonim; seni kerajaan dan kekuasaan perempuan; arsitektur dan patung sebagai satu kesatuan. Pada 1924 sepasang pintu istananya dipamerkan di London pada British Empire Exhibition. Gambar: ${red("istri senior")} dan ${blue("sang raja")}, serta balok bayangan, kayu yang dipotong Olowe.</p>`,
    cam: { target: [ST.olowe, 2.7, 0], az: 18, el: 10, dist: 22 }, lit: 'wife', look: {}, scene: 'olowe',
    fig: "Sang istri menopang atap",
  },
  {
    kicker: '6.2', title: "Topeng potret (Mblo)", sub: "kembaran seorang perempuan, ditarikan di sisinya",
    body: `
      ${plate(174)}
      <p class="lede">Orang Baule di Pantai Gading menarikan topeng untuk hiburan dan juga untuk ritual. Topeng potret <b>Mblo</b> menghormati seseorang yang dikagumi; yang paling terkenal, karya pemahat Owie Kimou, menggambarkan seorang perempuan bernama Moya Yanso, setinggi ${S.mblo} cm.</p>
      <p>Wajahnya diidealkan, bukan potret mirip: dahi tinggi (kebijaksanaan), mata menunduk setengah terpejam (kesopanan dan pengendalian diri), mulut kecil, hidung panjang, skarifikasi di pelipis, tatanan rambut yang rapi, dan permukaan yang mengilap. Orang Baule menyebut topeng semacam itu <b>ndoma</b> sang tokoh, yaitu “kembaran” atau namanya.</p>
      <p>Suaminya memesan topeng itu dan menarikannya sendiri; kemudian putra-putranya. Bertopeng adalah hak istimewa laki-laki, tetapi Moya Yanso, seorang penari yang piawai, tampil dengan topengnya dalam pertunjukan demi pertunjukan hampir sepanjang masa dewasanya. Jadi penonton melihat potret dan orangnya berdampingan: sebuah potret yang dilengkapi oleh tokohnya sendiri. Di desanya tarian-tarian itu disebut <i>Gbagba</i>. Tradisi topeng potret berakhir pada awal 1980-an.</p>
      <p>Sejarawan seni Susan Vogel, yang bekerja di tengah orang Baule sejak 1960-an, mengumpulkan sejarah topeng ini. Dalam ujian: tujuan dan penonton (hiburan, penghormatan), dan bagaimana sebuah potret bisa diidealkan dan tetap menggambarkan seseorang. Gambar: penari dalam ${red("topeng")} di samping ${blue("perempuan yang digambarkannya")}.</p>`,
    cam: { target: [ST.mblo, 1.6, 0], az: 6, el: 10, dist: 16 }, lit: 'mblo', look: {}, scene: 'mblo',
    fig: "Topeng dan tokohnya",
  },
  {
    kicker: '6.2', title: "Topeng Sande Sowei", sub: "topeng langka yang dikenakan oleh perempuan",
    body: `
      ${plate(175)}
      <p class="lede">Perkumpulan <b>Sande</b> milik orang Mende dan tetangga-tetangganya di Sierra Leone dan Liberia adalah perkumpulan perempuan yang mendidik anak perempuan dan membawa mereka memasuki masa dewasa. Topeng helmnya adalah satu-satunya tradisi topeng yang dikenal di mana topeng <b>dikenakan oleh perempuan</b>.</p>
      <p>Seorang pejabat senior, <b>sowei</b> (kata ini berarti obat perkumpulan itu dan perempuan yang menjaganya), mengenakan topeng itu, dengan kostum rafia, pada akhir pelatihan para peserta inisiasi. Topeng itu menutupi seluruh kepala. Topeng ini menampilkan perempuan ideal orang Mende: tatanan rambut kepang yang rumit, dahi lebar yang halus, mata sipit, mulut kecil yang tertutup, dan <b>leher bercincin</b>.</p>
      <p>Cincin-cincin itu punya dua tafsir yang tidak saling meniadakan. Itu adalah lipatan daging yang sehat, tanda perempuan yang makmur dan cantik; dan itu adalah riak di permukaan air ketika roh Sande, yang tinggal di dasar sungai, muncul darinya. Permukaannya yang hitam mengilap adalah kulit yang diminyaki, dan gelapnya dasar sungai. Topeng-topeng ini diukir oleh laki-laki tetapi milik perempuan.</p>
      <p>Dalam ujian: siapa yang membuat, siapa yang mengenakan, dan siapa yang memiliki; topeng sebagai roh perkumpulan yang dihadirkan pada titik balik kehidupan anak perempuan. Gambar: topeng yang muncul dari ${blue("air")}, ${red("cincin leher")} menyebar seperti riak.</p>`,
    cam: { target: [ST.sowei, 1.1, 0], az: 14, el: 18, dist: 14 }, lit: 'rings', look: {}, scene: 'sowei',
    fig: "Muncul dari air",
  },
  {
    kicker: '6.2', title: "Lukasa (papan ingatan)", sub: "sejarah yang dibaca lewat sentuhan",
    body: `
      ${plate(177)}
      <p class="lede">Kerajaan Luba bangkit di cekungan Upemba di bagian selatan Republik Demokratik Kongo. Sejarahnya dijaga oleh perkumpulan <b>Mbudye</b>, yang anggotanya adalah “orang-orang ingatan,” dengan sebuah papan kecil genggam, <b>lukasa</b>.</p>
      <p>Papannya berbentuk jam pasir, panjangnya sekitar ${S.lukasa} cm, ramping di bagian pinggang sehingga pas dalam tangan kiri. Permukaannya bertatahkan <b>manik-manik</b>, kerang, dan peniti logam, dalam gugusan dan garis; bagian belakangnya diukir dengan pola geometris. Seorang pembaca menelusurkan jari telunjuk tangan kanan di atasnya, dan manik-manik itu memicu pelafalan: manik besar yang dikelilingi manik kecil dapat melambangkan kepala suku dan tempat suci, garis melambangkan jalan dan perpindahan penduduk. Pokok bahasannya adalah asal-usul kerajaan, pahlawan-pahlawan pendirinya, dan daftar raja-rajanya.</p>
      <p>Lukasa bukan teks yang mengatakan hal yang sama setiap kali. Sang pembaca menyesuaikan penuturannya dengan kesempatan dan penonton, dan dua pembaca bisa membaca satu papan secara berbeda. Ia adalah alat untuk pertunjukan, dan memberi Mbudye bobot politik: mereka menjaga dan menafsirkan sejarah yang mengesahkan kekuasaan raja-raja.</p>
      <p>Dalam ujian: seni sebagai catatan dan alat bantu ingatan, pengetahuan yang dipegang oleh para ahli (CED: sejarah yang “sering dinyanyikan atau dilafalkan” dan “secara tradisional menjadi tanggung jawab para ahli”). Gambar: ${red("jalur seorang pembaca")} dari ${blue("dari manik ke manik")}.</p>`,
    cam: { target: [ST.lukasa, 1.0, 0.3], az: 0, el: 30, dist: 14 }, lit: 'path', look: {}, scene: 'lukasa',
    fig: "Satu pembacaan",
  },
  {
    kicker: '6.2', title: "Figur relikuari (byeri)", sub: "penjaga di atas kotak tulang belulang leluhur",
    body: `
      ${plate(179)}
      <p class="lede">Orang Fang di Kamerun selatan dan Gabon menyimpan tengkorak dan tulang leluhur penting dalam <b>kotak kulit kayu</b> berbentuk silinder. Di atas tutupnya duduk sebuah figur kayu berukir, kakinya menjuntai di tepi: <b>byeri</b>, penjaga peninggalan itu. Salah satunya di Brooklyn Museum setinggi ${S.byeri} cm.</p>
      <p>Figur ini menghadap depan dan simetris, diam dan tanpa ekspresi. Ia memadukan kepala besar dan anggota badan pendek seorang bayi dengan batang tubuh panjang dan berotot seorang dewasa: keseimbangan hal-hal yang berlawanan yang dikagumi orang Fang, dan mungkin penghubung antara kematian dan kelahiran kembali. Permukaannya gelap dan mengilap karena minyak sawit yang digosokkan untuk penyucian dan persembahan. Figur-figur ini mewakili leluhur; mereka bukan potret.</p>
      <p>Peninggalan itulah yang suci; figur itu menjaganya. Pada inisiasi ke dalam pemujaan byeri, figur-figur diambil dari kotaknya dan digerakkan seperti boneka, dalam pertunjukan yang mendramatisasi kebangkitan orang mati.</p>
      <p>Ketika orang Fang meninggalkan sebagian besar agama lama mereka pada awal abad kedua puluh, sebagian besar figur ini berpindah ke koleksi Barat. Para pedagang Paris menjualnya kepada seniman: figur ini dahulu milik Paul Guillaume, yang menjual karya Afrika kepada Picasso. Para modernis menghargai figur semacam itu sebagai bentuk, terlepas dari pemakaiannya: contoh penerimaan yang diperingatkan oleh CED. Gambar: ${red("sang penjaga")}, diangkat dari ${blue("kotaknya")} untuk ritus lalu diletakkan kembali.</p>`,
    cam: { target: [ST.byeri, 2.0, 0], az: 24, el: 12, dist: 15 }, lit: 'byeri', look: {}, scene: 'byeri',
    fig: "Penjaga peninggalan",
  },
  {
    kicker: '6.3', title: "Great Zimbabwe", sub: "sebuah kota batu, dan satu abad perdebatan tentang siapa yang membangunnya",
    body: `
      ${plate(167)}
      <p class="lede">Di sebuah dataran tinggi di Zimbabwe tenggara berdiri reruntuhan kota yang dibangun antara sekitar 1000 dan 1400 oleh leluhur orang <b>Shona</b>: Kompleks Bukit di atas bukit granit, lembah permukiman, dan <b>Kompleks Besar (Great Enclosure)</b>, bangunan terbesarnya.</p>
      <p>Dinding luarnya sepanjang sekitar ${Z.len} m dan setinggi hingga ${Z.h} m, di beberapa tempat setebal ${Z.thick} m: <b>balok granit berlapis</b>, dibelah dari batuan dasar dan disusun dalam lapisan-lapisan mendatar tanpa mortar, melengkung mengikuti kontur tanah. Pita chevron (zigzag) membentang di bagian atas pada sisi yang terdekat dengan <b>menara kerucut</b>, menara padat setinggi sekitar ${Z.tower} m dan selebar ${Z.towerD} m. Sebuah <b>lorong sejajar</b> yang sempit membentang di antara dinding luar dan dinding dalam yang menuju ke arahnya. Apa fungsi menara itu tidak diketahui; mungkin ia melambangkan lumbung, penguasa sebagai pemberi biji-bijian.</p>
      <p>Kota ini menjadi kaya karena perdagangan: emas dan gading dikirim ke pelabuhan Swahili di pesisir, dan porselen Tiongkok serta keramik Persia datang sebagai gantinya. Delapan burung yang dipahat dari batu sabun, diletakkan di atas tiang, ditemukan di situs ini.</p>
      <p>Inilah contoh unit ini tentang <b>penafsiran yang dibentuk oleh prasangka</b>. Orang Eropa yang tiba di situs ini tidak percaya bahwa orang Afrika yang membangunnya: Karl Mauch (1871) mengaitkannya dengan Ratu Sheba; J. Theodore Bent (1891) dengan ras dari utara yang berasal dari Arab; dan para penggali awal menghancurkan lapisan-lapisan yang menyimpan bukti. Arkeolog David Randall-MacIver (1905) dan Gertrude Caton-Thompson (1929) menunjukkan bahwa situs ini berasal dari abad pertengahan dan bercorak Afrika. Pemerintah minoritas kulit putih Rhodesia terus mendesakkan teori asing. Pada kemerdekaan 1980 negara itu mengambil nama reruntuhan tersebut, dan burung batu sabun untuk benderanya; UNESCO memasukkan situs ini ke dalam daftarnya pada ${Z.unesco}.</p>
      <p>Gambar: dinding naik ${Z.courses} lapisan hingga mencapai tinggi penuh di sekeliling ${red("menara kerucut")}, lalu penafsiran-penafsiran itu, satu demi satu.</p>`,
    cam: { target: [ST.zimbabwe, 0.6, 0.4], az: 16, el: 34, dist: 36 }, lit: 'tower', look: {}, scene: 'zimbabwe',
    fig: "Lapisan demi lapisan",
  },
];

const workPlate = n => ({ text: `${work(n).title}. ${[work(n).culture, work(n).place].filter(Boolean).join(', ')}. ${work(n).date}. ${work(n).medium}.`, facts: () => [['date', work(n).date], ['medium', work(n).medium]] });
const W = n => [['date', work(n).date], ['medium', work(n).medium]];

export const PLATES = {
  ...Object.fromEntries(Object.keys(M.SITE).map(n => [`w${n}`, workPlate(+n)])),
  // Djenné
  mosque: { text: `Masjid Agung: bata lumpur yang dijemur, mortar lumpur, dan plester lumpur; tiga menara pada dinding kiblat, penopang yang berakhir pada puncak runcing, dan deretan toron (ikatan kayu palem) yang dibiarkan menempel di dinding sebagai perancah.`, facts: () => [['founded', "abad ketiga belas"], ['rebuilt', `${D.rebuilt[0]}–${D.rebuilt[1]}`]] },
  platform: { text: `Peron, sekitar ${D.side} m persegi dan ${D.plat} m di atas pasar, menjaga masjid tetap di atas banjir sungai Bani.`, facts: () => [['side', `sekitar ${D.side} m`], ['height', `sekitar ${D.plat} m`]] },
  plaster: { text: "Pelapisan ulang plester: setiap tahun sebelum musim hujan seluruh kota melapisi dinding dengan lumpur baru, memanjat toron, di bawah pimpinan perkumpulan tukang batu.", facts: s => [['month', M.monthOf(M.U(s, 'djenne'))], ['coat', `${Math.round(M.plasterU(M.U(s, 'djenne')) * 100)}% ke atas dinding`]] },
  flood: { text: "Sungai Bani banjir. Pada musim hujan air mengelilingi Djenné; peron menjaga masjid tetap di atasnya.", facts: s => [['month', M.monthOf(M.U(s, 'djenne'))]] },
  // Benin
  pillar: { text: `Sebuah tiang kayu istana Oba, berbalut pelat kuningan. Sekitar ${M.PLAQUE.n} pelat bertahan; pelat-pelat itu telah dilepas dan disimpan sebelum ${M.PLAQUE.looted}.`, facts: () => [['plaques', `about ${M.PLAQUE.n}`], ['taken', `${M.PLAQUE.looted}, oleh ekspedisi Inggris`]] },
  plaque: { text: `Pelatnya: kuningan tuang, ${M.PLAQUE.cm} × ${M.PLAQUE.w} cm, dibuat dengan proses cetak lilin hilang oleh perkumpulan pengecor kerajaan.`, facts: () => [['size', `${M.PLAQUE.cm} × ${M.PLAQUE.w} cm`], ...W(169)] },
  ...Object.fromEntries(M.RANKS.map(r => [r.key, { text: `${r.name}: sekitar ${Math.round(r.h * 100)}% dari tinggi pelat. Skala hierarkis: semakin penting, semakin besar.`, facts: () => [['height', `${Math.round(r.h * 100)}% dari pelat`]] }])),
  // the Golden Stool
  goldstool: { text: `Bangku Emas: kayu berlapis emas, setinggi ${M.STOOL.cm} cm, digantungi lonceng dan figur-figur emas tuang. Ia menyimpan jiwa bangsa Asante dan tidak pernah diduduki.`, facts: () => [['height', `${M.STOOL.cm} cm`], ...W(170)] },
  ownstool: { text: "Bangku tempatnya bertumpu: Bangku Emas tidak pernah menyentuh tanah. Ia terbaring miring di atas bangkunya sendiri.", facts: () => [['never', "di tanah"]] },
  // ndop
  ndop: { text: `Ndop: seorang raja Kuba, duduk bersila di atas alas, dengan perlengkapan kerajaannya. Brooklyn Museum, ${M.NDOP.cm} cm.`, facts: () => [['height', `${M.NDOP.cm} cm`], ...W(171)] },
  head: { text: "Kepalanya, sekitar sepertiga dari seluruh figur: proporsi sebagai pernyataan kepentingan, bukan anatomi. Topi dengan pelindungnya adalah perlengkapan kerajaan.", facts: () => [['head', "sekitar ⅓ dari figur"]] },
  ibol: { text: "Ibol: lambang pribadi setiap raja, diukir di hadapannya. Untuk Mishe miShyaang maMbul, sebuah gendang dengan tangan.", facts: () => [['ibol', "sebuah gendang dengan tangan"]] },
  // nkisi
  nkisi: { text: `Figur kekuatan: kayu berukir, diisi ramuan dan ditancapi paku dan bilah oleh nganga. Detroit Institute of Arts, ${M.NKISI.cm} cm.`, facts: () => [['height', `${M.NKISI.cm} cm`], ...W(172)] },
  nails: { text: "Paku dan bilah: masing-masing berarti sumpah yang disahkan, perjanjian yang dibuat, atau pelaku kejahatan yang disebut namanya. Memukulkannya membangunkan figur itu untuk bertindak.", facts: s => [["dalam putaran ini", `${M.nailsIn(M.U(s, 'nkisi'))} paku digambar`]] },
  mirror: { text: "Bungkusan obat (bilongo) di perut, disegel di balik cermin, yang dianggap tempat roh melihat.", facts: () => [['bilongo', "tanah, tumbuhan, dan bahan lain"]] },
  // Pwo
  pwo: { text: `Topeng Pwo: kayu pahatan, tatanan rambut serat, anting logam; mata setengah terpejam, gigi diasah. Smithsonian, ${S.pwo} cm.`, facts: () => [['height', `${S.pwo} cm`], ...W(173)] },
  marks: { text: "Skarifikasi: cingelyengelye berbentuk salib di dahi dan tanda air mata di bawah mata, tanda kecantikan perempuan Chokwe.", facts: () => [['forehead', 'cingelyengelye']] },
  coif: { text: "Tatanan rambut: serat yang dipilin dan diwarnai, dipasang pada kepala pahatan.", facts: () => [['material', "serat tumbuhan"]] },
  dancer: { text: "Sang penari: seorang pria, bertopeng dan berkostum, menarikan langkah perempuan.", facts: () => [["dikenakan oleh", 'men']] },
  // Ikenga
  ikenga: { text: "Ikenga: seorang pria duduk dengan tanduk domba, pisau di tangan kanan, dan gading di tangan kiri. Sebuah kuil untuk pencapaian seorang pria.", facts: () => W(176) },
  horns: { text: "Tanduk domba: domba bertarung dengan kepala lebih dulu. Tekad, dorongan.", facts: () => [['means', 'determination']] },
  knife: { text: "Pisau yang diangkat di tangan kanan: tangan tindakan, tempat kekuatan seorang pria untuk berprestasi berada.", facts: () => [['hand', 'right']] },
  // Aka
  aka: { text: `Topeng gajah: tudung kain bermanik dengan telinga bundar dan panel depan dan belakang yang panjang. Metropolitan Museum, ${S.aka} cm.`, facts: () => [['height', `${S.aka} cm`], ...W(178)] },
  ears: { text: "Telinga: dua cakram besar bermanik. Gajah, hewan kerajaan yang dapat menjadi wujud sang fon.", facts: () => [['animal', 'elephant']] },
  beads: { text: "Segitiga manik: manik kaca impor yang mahal, dalam pola yang mengingatkan pada bintik macan tutul.", facts: () => [["manik dari", "Venesia dan Bohemia"]] },
  // Olowe
  veranda: { text: "Beranda halaman istana di Ikere: atap yang ditopang tiang-tiang ukir.", facts: () => [['palace', "Ogoga dari Ikere"]] },
  wife: { text: "Istri senior: figur tertinggi, tangannya di atas takhta, kepalanya di bawah atap. Ia menaruh mahkota di kepala raja saat penobatannya.", facts: () => [['artist', work(180).artist]] },
  king: { text: "Sang raja, bertakhta, dengan mahkota bermanik berbentuk kerucut yang dihiasi burung di puncaknya: kecil di samping istrinya.", facts: () => [['crown', "berbentuk kerucut, bermanik, dengan burung di puncak"]] },
  log: { text: `Balok: tiang ini dipahat dari satu potong kayu, tinggi ${S.olowe} cm, figur-figurnya dipahat dalam dan lepas, dengan ruang terbuka di antaranya.`, facts: s => [['height', `${S.olowe} cm`], ...W(180)] },
  // Mblo
  mblo: { text: `Topeng potret, ditarikan oleh seorang pria: wajah yang diidealkan, dahi tinggi, mata menunduk, tatanan rambut yang rapi. Topeng Moya Yanso karya Owie Kimou berukuran ${S.mblo} cm.`, facts: () => [['height', `${S.mblo} cm`], ...W(174)] },
  sitter: { text: "Perempuan yang dipotretnya. Topeng itu adalah ndoma-nya, kembarannya; ia menari di samping topeng itu.", facts: () => [["Baule", "ndoma, “kembaran”"]] },
  // Sowei
  sowei: { text: "Topeng Sowei: helm dari kayu hitam yang diminyaki, dikenakan menutupi seluruh kepala oleh seorang perempuan senior perkumpulan Sande.", facts: () => W(175) },
  rings: { text: "Cincin leher: gulungan daging yang sehat, dan riak di air saat roh Sande muncul.", facts: () => [['readings', "keindahan dan kesehatan; air"]] },
  water: { text: "Air: roh Sande tinggal di dasar sungai; warna hitam topeng adalah dasar sungai.", facts: () => [['spirit', "dari air"]] },
  // Lukasa
  lukasa: { text: `Lukasa: papan berbentuk jam pasir sepanjang sekitar ${S.lukasa} cm, dipegang di tangan kiri, permukaannya bertatahkan manik dan peniti.`, facts: () => [['length', `sekitar ${S.lukasa} cm`], ...W(177)] },
  path: { text: "Pembacaan: telunjuk kanan bergerak dari manik ke manik saat pembaca melafalkan, dan penuturannya berubah menurut hadirin.", facts: s => [['bead', `${Math.min(Math.floor(M.readU(M.U(s, 'lukasa')) * (M.LUKASA.stops - 1)) + 1, M.LUKASA.stops)} of ${M.LUKASA.stops}`]] },
  // Byeri
  byeri: { text: `Figur penjaga: kepala besar dan anggota badan pendek seperti bayi pada tubuh orang dewasa, duduk di tepi kotak. Brooklyn Museum, ${S.byeri} cm.`, facts: s => [['now', M.byeriState(M.U(s, 'byeri'))], ['height', `${S.byeri} cm`]] },
  box: { text: "Kotak kulit kayu yang menyimpan tengkorak dan tulang para leluhur garis keturunan: benda sakral yang dijaga figur itu.", facts: () => [['holds', "tengkorak dan tulang"]] },
  // Great Zimbabwe
  wall: { text: `Dinding luar Great Enclosure: granit tersusun berlapis tanpa adukan, panjang sekitar ${Z.len} m dan tinggi hingga ${Z.h} m.`, facts: s => [["lapisan yang disusun", `${Math.round(M.courseU(M.U(s, 'zimbabwe')) * Z.courses)} dari ${Z.courses} (digambar)`], ['height', `hingga ${Z.h} m`]] },
  passage: { text: "Lorong paralel: jalan sempit di antara dinding luar dan dinding dalam, menuju menara.", facts: () => [["mengarah ke", "menara kerucut"]] },
  tower: { text: `Menara kerucut: granit padat, tinggi sekitar ${Z.tower} m dan lebar ${Z.towerD} m. Tujuannya tidak diketahui; mungkin lumbung simbolis.`, facts: s => { const r = M.readingAt(M.U(s, 'zimbabwe')); return [['height', `sekitar ${Z.tower} m`], ['reading', `${r.y}, ${r.who}`]]; } },
};
