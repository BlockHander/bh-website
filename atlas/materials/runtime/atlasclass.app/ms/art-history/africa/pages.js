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
    kicker: "Unit 6", title: "Afrika", sub: "1100–1980 CE",
    body: `
      <p class="lede">Empat belas karya daripada sebuah benua yang mempunyai beratus-ratus bangsa dan bahasa: sebuah kota batu di selatan Afrika, sebuah masjid bata lumpur di dataran banjir Niger, loyang dari istana diraja, sebuah bangku emas, figura, topeng, papan ingatan, dan sebatang tiang berukir yang ditandatangani, hampir secara nyata, oleh seorang tukang agung yang dikenali.</p>
      <p>Pengajaran unit ini ialah tentang <b>konteks</b>. Kebanyakan karya ini dibuat untuk digunakan: dipakai dan ditarikan, dirujuk, dijadikan tempat bersumpah, dinyanyikan, dibawa dalam perarakan. CED menyatakannya dengan jelas: seni Afrika “dimaksudkan untuk dipersembahkan dan bukan sekadar dilihat.” Dilihat dalam bekas kaca muzium, sebuah topeng telah kehilangan pakaiannya, muziknya, penarinya dan khalayaknya; peperiksaan bertanya apakah semua itu.</p>
      <p>Rajah ini menjalankan jam dari ${M.MAP.from} hingga ${M.MAP.to}, memperlahan apabila menghampiri masa kini: setiap karya muncul, ${red('red')}, di wilayah asalnya apabila jam sampai pada tarikhnya. Kebanyakannya terkini, abad kesembilan belas dan kedua puluh: kayu jarang bertahan lebih lama di kawasan tropika.</p>
      <table class="data">
        <tr><th>topik</th><th></th><th>karya</th></tr>
        <tr><td>6.1</td><td>Konteks budaya seni Afrika</td><td>168–173, 176, 178, 180</td></tr>
        <tr><td>6.2</td><td>Tujuan dan khalayak dalam seni Afrika</td><td>174, 175, 177, 179</td></tr>
        <tr><td>6.3</td><td>Teori dan tafsiran seni Afrika</td><td>167</td></tr>
      </table>
      <p>Satu amaran daripada CED: orang luar lama mengumpul dan mempamerkan seni Afrika sebagai <b>primitif, tanpa nama dan statik</b>. Ia bukan semua itu. Artis ialah pakar yang diiktiraf, sering bekerja untuk penaung yang berpengetahuan, dan tradisi berubah melalui perdagangan, penaklukan dan hubungan. Unit 6 merangkumi ${M.UNIT.share} bahagian aneka pilihan.</p>`,
    cam: { target: [ST.map, 0, 1.0], az: 0, el: 70, dist: 112 }, lit: 'w167', look: {}, scene: 'map',
    fig: "Empat belas karya, satu benua",
  },
  {
    kicker: '6.1', title: "Masjid Agung Djenné", sub: "bangunan lumpur yang dibina semula oleh seluruh bandar setiap tahun",
    body: `
      ${plate(168)}
      <p class="lede">Bangunan bata lumpur terbesar di dunia berdiri di dataran banjir Sungai Bani di Mali, didirikan di atas pelantar kira-kira ${D.side} m persegi dan ${D.plat} m di atas dataran pasar.</p>
      <p>Masjid pertama di sini bertarikh abad ketiga belas, apabila, menurut kronik bandar itu, pemerintahnya Koi Kunboro memeluk Islam dan menjadikan istananya sebuah masjid. Pada 1830-an pembaharu Seku Amadu membiarkannya runtuh dan membina yang lebih ringkas. Bangunan sekarang didirikan pada ${D.rebuilt[0]}–${D.rebuilt[1]}, di bawah pemerintahan penjajah Perancis, oleh persatuan tukang batu yang diketuai oleh Ismaila Traoré, di atas tapak masjid lama.</p>
      <p>Ia diperbuat daripada <b>adobe</b>: bata lumpur yang dikeringkan di bawah matahari (<i>ferey</i>) disusun dengan mortar lumpur dan disalut plaster lumpur, dindingnya setebal ${D.wall[0]}–${D.wall[1]} cm. Tiga menara naik dari <b>dinding kiblat</b>, yang menghadap ke timur, ke arah Mekah dan ke pasar; telur burung unta terletak di puncaknya. Penyokong tembok naik pada dinding dan berakhir dengan puncak di atas bumbung. Berkas kayu palma, <b>toron</b>, tersembul dari dinding dalam barisan: ia ialah perancah kekal.</p>
      <p>Ia diperlukan kerana hujan menghanyutkan lumpur. Setiap tahun, sebelum musim hujan, bandar itu mengadakan perayaan <b>plaster semula</b>: budak lelaki mengadun lumpur, wanita membawa air, dan lelaki memanjat toron untuk menyapunya, di bawah arahan persatuan tukang batu. Bangunan itu bertahan kerana sebuah komuniti terus membinanya: bentuknya, bahannya dan kehidupan sosialnya adalah satu. Bandar-bandar lama Djenné ialah tapak Warisan Dunia UNESCO (${D.unesco}).</p>
      <p>Dalam peperiksaan: bagaimana bahan dan iklim membentuk rupa dan penyelenggaraan, dan bahagian masjid (dinding kiblat, menara minaret) dalam tradisi bangunan Afrika. Rajah ini menjalankan satu tahun: ${red("lumpur segar")} memanjat dinding kiblat pada musim bunga, dan ${blue('flood')} meninggi mengelilingi bandar pada musim hujan, ditahan di bawah pelantar.</p>`,
    cam: { target: [ST.djenne, 1.2, 1.2], az: 24, el: 24, dist: 29 }, lit: 'plaster', look: {}, scene: 'djenne',
    fig: "Setahun di masjid",
  },
  {
    kicker: '6.1', title: "Plak dinding, dari istana Oba", sub: "loyang untuk dinding raja Benin",
    body: `
      ${plate(169)}
      <p class="lede">Raja (oba) Benin, di kawasan yang kini selatan Nigeria, menyalut tiang kayu istana mereka dengan plak loyang segi empat tepat: sekitar ${M.PLAQUE.n} masih wujud. Yang ini, di Muzium Metropolitan, tingginya ${M.PLAQUE.cm} cm.</p>
      <p>Seorang ketua pahlawan berdiri di tengah, menghadap ke hadapan dan paling besar, dalam relief tertinggi, memakai topi keledar dan kolar bertatah karang serta rantai gigi harimau bintang. Pahlawan mengapitnya, lebih kecil; lebih kecil lagi ialah pengiring, seorang membawa kipas, seorang meniup tanduk. Ini ialah <b>skala hierarki</b>: saiz menunjukkan pangkat, bukan jarak. Latar belakang dipenuhi corak kecil yang digores.</p>
      <p>Plak itu dituang oleh persatuan diraja tukang tuang loyang, <b>Igun Eronmwon</b>, melalui proses <b>lilin hilang</b>: model lilin disalut tanah liat, lilin dicairkan keluar, dan logam cair dituang ke dalam ruang yang ditinggalkannya. Loyang dan kuprum datang dalam kuantiti besar bersama pedagang Portugis dari akhir abad kelima belas, selalunya sebagai <b>manilla</b> berbentuk ladam yang digunakan sebagai mata wang; loyang, yang tidak berkarat, ialah bahan diraja. Tradisi lisan menarikhkan plak itu kepada Oba Esigie dan anaknya pada abad keenam belas.</p>
      <p>Ia merakam kehidupan istana, upacara dan perang, dan mungkin digantung mengikut tertib bercerita. Pada masa British tiba, plak itu telah diturunkan dan disimpan. Pada ${M.PLAQUE.looted}, <b>Ekspedisi Hukuman</b> British menjarah Kota Benin, membakar istana dan membawa pergi beribu-ribu karya, itulah sebabnya plak itu kini berada di muzium di seluruh dunia, dan sebab pemulangannya kini dirundingkan.</p>
      <p>Rajah ini: ketinggian figura sebagai pecahan daripada plak, naik mengikut tertib pangkat: ${red("ketua")}, ${blue("para pahlawan")}, pengiring. Di belakang, plak pada tiang istana.</p>`,
    cam: { target: [ST.benin - 0.6, 3.0, 0], az: 14, el: 10, dist: 24 }, lit: 'chief', look: {}, scene: 'benin',
    fig: "Saiz ialah pangkat",
  },
  {
    kicker: '6.1', title: "Sika dwa kofi (Bangku Emas)", sub: "jiwa bangsa Asante, yang tiada siapa duduk di atasnya",
    body: `
      ${plate(170)}
      <p class="lede">Bagi orang Asante (Ashanti) di Ghana, bangku bukanlah perabot: bangku seseorang menyimpan sebahagian rohnya. Golden Stool menyimpan roh seluruh bangsa, yang hidup, yang telah mati dan yang belum lahir.</p>
      <p>Menurut tradisi, kira-kira 1700 paderi Okomfo Anokye memanggilnya turun dari langit ke pangkuan Osei Tutu, Asantehene (raja) pertama, lalu menyatukan negeri-negeri Asante di bawah pemerintahannya. Namanya bermaksud “bangku emas yang lahir pada hari Jumaat.” Ia diperbuat daripada kayu bersalut emas, setinggi ${M.STOOL.cm} cm, dengan bentuk Asante yang biasa: tapak segi empat tepat, tiang tengah dengan penyokong di sudut dan tempat duduk yang melengkung. <b>Loceng</b> dan patung kecil musuh yang kalah daripada emas tuangan tergantung padanya.</p>
      <p>Ia tidak pernah diduduki dan tidak pernah menyentuh tanah. Seperti yang dinyatakan dalam CED, ia ditunjukkan <b>pada sisinya</b> dan terletak di atas bangkunya sendiri. Hanya Asantehene yang boleh memegangnya; ia hanya muncul pada majlis besar, dan tempat ia disimpan dirahsiakan. Apabila seorang ketua yang berkhidmat dengan baik meninggal dunia, bangkunya sendiri dihitamkan dan disimpan sebagai pemujaan: bangku membawa roh nenek moyang.</p>
      <p>Pada ${M.STOOL.war} gabenor British Frederick Hodgson menuntut untuk duduk di atasnya. Tuntutan itu mencetuskan <b>Perang Golden Stool</b>, yang dipimpin oleh Yaa Asantewaa, Ibu Permaisuri Ejisu; British tidak pernah mendapat bangku itu. Peristiwa ini ialah contoh paling jelas dalam unit ini tentang objek yang <i>ialah</i> negara itu sendiri, bukan gambaran tentangnya.</p>
      <p>Rajah: ${red("Golden Stool")} turun dari atas, berpusing ke sisinya dan mendarat di atas ${blue("bangkunya sendiri")}.</p>`,
    cam: { target: [ST.stool, 2.4, 0], az: 18, el: 30, dist: 17 }, lit: 'goldstool', look: {}, scene: 'stool',
    fig: "Pada sisinya, di atas bangkunya sendiri",
  },
  {
    kicker: '6.1', title: "Ndop Raja Mishe miShyaang maMbul", sub: "potret yang dikenali melalui lambangnya, bukan wajahnya",
    body: `
      ${plate(171)}
      <p class="lede">Kerajaan Kuba di wilayah Kasai (Republik Demokratik Congo) memperingati raja-rajanya (setiap seorang ialah <i>nyim</i>) dengan patung kayu yang dipanggil <b>ndop</b>. Patung ini, setinggi ${M.NDOP.cm} cm, di Brooklyn Museum, dikenal pasti sebagai Mishe miShyaang maMbul, yang memerintah kira-kira 1760–1780.</p>
      <p>Setiap ndop mengikut satu formula: raja duduk bersila di atas alas, tenang dan simetri, memakai pakaian kebesaran diraja, iaitu topi bervisor (<i>shody</i>), tali pinggang, gelang lengan dan perhiasan bahu. Kepalanya sangat besar, kira-kira satu pertiga daripada patung: perkadarannya mengikut gagasan, bukan anatomi. Wajahnya bukan rupa sebenar. Yang membezakan seorang raja daripada yang lain ialah <b>ibol</b>, lambang peribadi yang diukir pada alas di hadapannya: bagi raja ini, sebuah gendang dengan tangan di atasnya.</p>
      <p>Tradisi Kuba menyatakan bahawa raja pengasas Shyaam aMbul aNgoong memulakan adat ini. Ndop lebih daripada sekadar catatan: ia dipercayai menyimpan kembaran raja. Ia disimpan bersama isteri-isterinya, yang menjaganya seperti menjaga baginda dan menyentuhnya untuk kelahiran yang selamat, dan raja baharu menghabiskan masa bersendirian dengan patung pendahulunya. Permukaannya digosok dengan <i>tukula</i>, serbuk camwood merah.</p>
      <p>Dalam peperiksaan: potret diraja yang diidealkan yang menamakan seorang pemerintah melalui lambang dan bukan wajah; bandingkan formula pemerintah itu dengan patung diraja Mesir. Rajah: ${red("ibol")} di hadapan raja, dan dalam ${blue('blue')} bahagian kepala daripada ketinggiannya.</p>`,
    cam: { target: [ST.ndop, 1.4, 0], az: 18, el: 10, dist: 15 }, lit: 'ibol', look: {}, scene: 'ndop',
    fig: "Kepala dan lambang",
  },
  {
    kicker: '6.1', title: "Figura kuasa (Nkisi n’kondi)", sub: "patung yang memburu pelaku kejahatan, satu paku demi satu paku",
    body: `
      ${plate(172)}
      <p class="lede"><b>Nkisi</b> Kongo ialah bekas untuk kuasa rohani; <b>nkondi</b> (“pemburu”) ialah nkisi yang memburu pelaku kejahatan. Yang ini, setinggi ${M.NKISI.cm} cm, di Detroit Institute of Arts, datang dari kawasan Sungai Chiloango.</p>
      <p>Seorang pengukir membuat patung itu, tetapi seorang pakar ritual, <b>nganga</b>, yang menjadikannya berfungsi: dia mengisinya dengan <b>bilongo</b>, ubat daripada tanah, tumbuhan dan bahan lain, dipadatkan dalam perut dan ditutup di sebalik <b>cermin</b> atau kaca. Cermin itu dipercayai membolehkan roh melihat ke dalam dunia orang mati dan mengintip mangsanya. Patung itu berdiri condong ke hadapan, tangan di pinggang, bersedia bertindak, iaitu sikap patung sejenisnya.</p>
      <p>Permukaannya penuh dengan <b>paku dan bilah</b>. Setiap satu dipacu masuk oleh nganga untuk seorang pelanggan: untuk memeteraikan sumpah atau perjanjian, menyelesaikan pertikaian, atau menjatuhkan hukuman ke atas pencuri atau pembohong. Pasak boleh menandakan perkara yang telah selesai, paku yang dalam menandakan jenayah berat. Pihak dalam perjanjian mungkin menjilat paku itu dahulu. Memacunya masuk membangkitkan nkondi, malah memarahinya, supaya bertindak. Patung ini ialah rekod janji sesebuah masyarakat: ia hanya siap apabila ia tidak lagi digunakan.</p>
      <p>Pada akhir abad kesembilan belas, mubaligh merampas dan membakar patung sebegini sebagai “fetish,” bukti ilmu sihir; pegawai kolonial dan pengumpul membawa yang lain ke Eropah sebagai barang pelik. Dalam peperiksaan: objek yang maknanya terletak pada penggunaannya, dibuat oleh lebih daripada seorang pakar, dan diubah oleh setiap penggunaan. Rajah: ${red('nails')} ditambah satu demi satu melalui setiap gelung (lukisan, bukan kiraan yang sebenar), dan ${blue("cermin")} di atas ubat itu.</p>`,
    cam: { target: [ST.nkisi, 1.8, 0], az: 16, el: 10, dist: 17 }, lit: 'nails', look: {}, scene: 'nkisi',
    fig: "Satu paku bagi setiap sumpah",
  },
  {
    kicker: '6.1', title: "Topeng wanita (Pwo)", sub: "kecantikan wanita, ditarikan oleh lelaki",
    body: `
      ${plate(173)}
      <p class="lede">Topeng <b>pwo</b> Chokwe menunjukkan wanita idaman: muda, cantik, seorang ibu. Topeng ini, setinggi ${S.pwo} cm, di National Museum of African Art milik Smithsonian, ialah kayu ukiran dengan sanggul gentian dan subang logam.</p>
      <p>Wajahnya licin dan tenang, matanya separuh terpejam, mulutnya terbuka dengan gigi yang diasah. Parut hiasan diukir secara timbul: pada dahi terdapat <b>cingelyengelye</b>, tanda berbentuk salib (mungkin dicontohkan daripada salib yang diberikan oleh mubaligh Capuchin, dipakai sebagai lambang), dan tanda seperti air mata di bawah mata. Wanita Chokwe memakai tanda sebegini.</p>
      <p>Pwo menghormati wanita, dan nenek moyang perempuan pengasas keturunan. Tetapi ia diukir oleh lelaki dan <b>dipakai oleh lelaki</b>: penari, dengan topeng dan pakaian, meniru langkah wanita. Pwo muncul pada perayaan dan, pada masa lalu yang tidak jauh, pada <b>mukanda</b>, upacara inisiasi budak lelaki. Seorang pengukir mungkin mencontohkan topeng pada wanita yang dikaguminya, tetapi wajah itu menunjukkan idaman, bukan seseorang; apabila penari meninggal dunia, topeng itu ditanam bersamanya.</p>
      <p>Dalam peperiksaan: jantina dan persembahan (idaman wanita yang dipersembahkan oleh lelaki), dan topeng sebagai satu bahagian daripada keseluruhan: pakaian, muzik, tarian, penonton. Rajah: topeng berputar, ${red('scarification')} berwarna merah dan ${blue('coiffure')} berwarna biru, dan seorang lelaki menarikannya.</p>`,
    cam: { target: [ST.pwo + 1.3, 1.7, 0], az: 8, el: 8, dist: 16 }, lit: 'marks', look: {}, scene: 'pwo',
    fig: "Topeng dan penari",
  },
  {
    kicker: '6.1', title: "Ikenga (figura pemujaan)", sub: "tangan kanan seorang lelaki, kekuatan dan kejayaannya",
    body: `
      ${plate(176)}
      <p class="lede">Dalam kalangan orang Igbo di tenggara Nigeria, kuasa seorang lelaki untuk mencapai kejayaan, bertani, berperang, berdagang dan naik pangkat dipercayai terletak pada <b>tangan kanannya</b>. <b>Ikenga</b> ialah pemujaan kepada kuasa itu.</p>
      <p>Jenis yang paling rumit ialah seorang lelaki duduk dengan <b>tanduk biri-biri jantan</b> di kepalanya, sebilah <b>pisau</b> di tangan kanannya dan gading atau kepala yang terpenggal di tangan kirinya. Tanduk itu melambangkan keazaman: seperti kata peribahasa Igbo, biri-biri jantan berlaga dengan kepala dahulu. Pisau itu ialah tangan yang bertindak. Ikenga yang lebih ringkas hanyalah kepala bertanduk pada sebuah silinder; yang terbesar, dimiliki oleh seluruh keturunan atau kumpulan umur, boleh berdiri lebih daripada satu meter tinggi.</p>
      <p>Sebuah ikenga dimiliki oleh seorang lelaki (kadangkala wanita berkedudukan tinggi). Ia ditahbiskan di hadapan kaum kerabatnya, dan dia membuat persembahan kepadanya, berupa ubi keladi, kola, wain atau seekor ayam jantan. Ia dikaitkan dengan tuhan peribadinya (<i>chi</i>) dan cita-citanya sendiri: apabila dia meninggal dunia, ia dibelah atau dimusnahkan. Perkataan itu biasanya diterangkan sebagai “tempat kekuatan,” walaupun maksud tepatnya diperdebatkan.</p>
      <p>Dalam peperiksaan: seni sebagai sesuatu yang peribadi dan aktif, objek yang memohon kejayaan dan bukan sekadar menunjukkannya. Rajah: ${red("tanduk")} dan ${blue("pisau")} di tangan kanan, pada patung yang duduk.</p>`,
    cam: { target: [ST.ikenga, 1.6, 0], az: 16, el: 10, dist: 14 }, lit: 'horns', look: {}, scene: 'ikenga',
    fig: "Tanduk dan tangan kanan",
  },
  {
    kicker: '6.1', title: "Topeng gajah Aka", sub: "manik, gajah dan harimau bintang: seni istana seorang raja",
    body: `
      ${plate(178)}
      <p class="lede">Di padang rumput tinggi barat Cameroon, kerajaan Bamileke diperintah oleh seorang raja, <b>fon</b>. Hanya satu persatuan, <b>Kuosi</b>, dibenarkan menarikan topeng gajah; ahlinya terdiri daripada kerabat diraja, pemegang gelaran, orang kaya dan pahlawan agung, dan ia bermula sebagai persatuan pahlawan.</p>
      <p>Topeng itu ialah tudung kain yang menutup kepala penari, dengan dua <b>telinga</b> bulat besar dan dua panel panjang, satu tergantung di hadapan, satu di belakang: belalai gajah. Ia ditutup dengan <b>manik kaca</b> yang diimport dari Eropah (dari Venice dan Bohemia), mahal dan tanda kekayaan, dijahit dalam corak <b>segi tiga</b> yang mengingatkan kepada belang harimau bintang. Satu yang terdapat di Metropolitan Museum setinggi ${S.aka} cm.</p>
      <p>Gajah dan harimau bintang ialah haiwan diraja: fon dipercayai boleh bertukar menjadi gajah, dan harimau bintang boleh berupa manusia. Penari juga memakai kulit harimau bintang, hiasan kepala berbulu dan pakaian lengkap, dan membuat persembahan pada perhimpunan Kuosi, yang pada masa lalu diadakan setiap dua tahun, dan pada pengebumian ahli dan raja. Topeng itu mempamerkan kuasa fon dan kekayaan persatuan.</p>
      <p>Dalam peperiksaan: perdagangan (manik import) sebagai bahan kuasa tempatan; topeng sebagai sebahagian daripada pakaian dan persembahan. Rajah: ${red("segi tiga bermanik")} pada panel belalai dan ${blue("telinga")}.</p>`,
    cam: { target: [ST.aka, 2.1, 0], az: 24, el: 10, dist: 17 }, lit: 'beads', look: {}, scene: 'aka',
    fig: "Telinga, belalai dan belang harimau bintang",
  },
  {
    kicker: '6.1', title: "Tiang beranda raja bertakhta dan isteri kanan", sub: "Olowe dari Ise, tukang yang mengukir istana",
    body: `
      ${plate(180)}
      <p class="lede">Pengukir Yoruba <b>${work(180).artist}</b> (meninggal dunia 1938) dikenali dengan namanya, dan dipuji semasa hayatnya dalam <i>oriki</i>, puisi pujian. Kira-kira 1910–1914 dia mengukir tiang untuk beranda istana Ogoga (raja) Ikere; tiang ini, setinggi ${S.olowe} cm, berada di Art Institute of Chicago.</p>
      <p>Ia menyokong bumbung, dan patung-patung itu yang memikulnya. Raja duduk di atas takhtanya memakai mahkota manik berbentuk kon yang tinggi, dengan seekor burung di puncaknya: perlindungan ibu-ibu nenek moyang. Di belakangnya, jauh lebih tinggi, berdiri <b>isteri kanannya</b>, tangannya di belakang takhta, kepalanya mencecah bumbung. Di kakinya, kecil, seorang isteri muda melutut dan seorang peniup seruling berdiri.</p>
      <p>Skala itulah maknanya. Raja kecil; isteri kanan menjulang: dia menjaga kepentingan baginda, dipercayai mempunyai pertimbangan politik dan pengetahuan rohani, dan dalam upacara pertabalan dia meletakkan mahkota di kepala baginda. Olowe mengukir dalam, membebaskan patung dari batang kayu supaya ruang terbuka di antara mereka, dan memanjangkan leher dan kepala mereka. Kesan cat biru, merah dan putih masih ada.</p>
      <p>Dalam peperiksaan: seniman Afrika yang dinamakan, menentang tanggapan lama bahawa seni Afrika tidak bernama; seni diraja dan kuasa wanita; seni bina dan arca sebagai satu. Pada 1924 sepasang pintu istananya dipamerkan di London pada British Empire Exhibition. Rajah: ${red("isteri kanan")} dan ${blue("raja")}, dan sebuah blok hantu, kayu yang dipotong oleh Olowe.</p>`,
    cam: { target: [ST.olowe, 2.7, 0], az: 18, el: 10, dist: 22 }, lit: 'wife', look: {}, scene: 'olowe',
    fig: "Isteri menyokong bumbung",
  },
  {
    kicker: '6.2', title: "Topeng potret (Mblo)", sub: "kembaran seorang wanita, ditarikan di sisinya",
    body: `
      ${plate(174)}
      <p class="lede">Orang Baule di Côte d’Ivoire menarikan topeng untuk hiburan dan juga ritual. Topeng potret <b>Mblo</b> menghormati seseorang yang tertentu dan dikagumi; yang paling terkenal, oleh pengukir Owie Kimou, menggambarkan seorang wanita bernama Moya Yanso, setinggi ${S.mblo} cm.</p>
      <p>Wajahnya diidealkan, bukan rupa sebenar: dahi tinggi (kebijaksanaan), mata menunduk separuh sepet (kesopanan dan kekangan), mulut kecil, hidung panjang, parut hiasan di pelipis, sanggul yang disisir rapi dan permukaan berkilat. Orang Baule memanggil topeng sedemikian <b>ndoma</b> orang itu, “kembaran” atau senama.</p>
      <p>Suaminya menempah topeng itu dan menarikannya sendiri; kemudian anak lelakinya. Bertopeng ialah hak istimewa lelaki, tetapi Moya Yanso, seorang penari yang mahir, tampil bersama topengnya dalam persembahan demi persembahan sepanjang kebanyakan hidup dewasanya. Maka penonton melihat potret dan orangnya bersebelahan: potret yang dilengkapkan oleh subjeknya. Di kampungnya tarian itu dipanggil <i>Gbagba</i>. Tradisi topeng potret berakhir pada awal 1980-an.</p>
      <p>Ahli sejarah seni Susan Vogel, yang bekerja dalam kalangan orang Baule dari 1960-an, mengumpulkan sejarah topeng ini. Dalam peperiksaan: tujuan dan penonton (hiburan, penghormatan), dan bagaimana potret boleh diidealkan namun tetap tentang seseorang. Rajah: penari dalam ${red("topeng")} di sebelah ${blue("wanita yang digambarkannya")}.</p>`,
    cam: { target: [ST.mblo, 1.6, 0], az: 6, el: 10, dist: 16 }, lit: 'mblo', look: {}, scene: 'mblo',
    fig: "Topeng dan subjeknya",
  },
  {
    kicker: '6.2', title: "Topeng Sande Sowei", sub: "topeng jarang yang dipakai oleh wanita",
    body: `
      ${plate(175)}
      <p class="lede">Persatuan <b>Sande</b> orang Mende dan jiran mereka di Sierra Leone dan Liberia ialah persatuan wanita yang mendidik gadis dan membawa mereka ke alam dewasa. Topeng topinya ialah satu-satunya tradisi perarakan bertopeng yang diketahui di mana topeng <b>dipakai oleh wanita</b>.</p>
      <p>Seorang pegawai kanan, <b>sowei</b> (perkataan itu bermaksud ubat persatuan dan wanita yang menjaganya), memakai topeng itu, dengan pakaian rafia, pada akhir latihan para pelatih. Topeng itu menutup seluruh kepala. Ia menunjukkan idaman wanita Mende: sanggul berkepang yang rumit, dahi yang licin dan lebar, mata yang sempit, mulut kecil yang tertutup dan <b>leher bercincin</b>.</p>
      <p>Cincin itu mempunyai dua bacaan yang tidak saling menafikan. Ia ialah lipatan daging yang sihat, tanda wanita yang cukup makan dan cantik; dan ia ialah riak pada permukaan air apabila roh Sande, yang tinggal di dasar sungai, timbul daripadanya. Permukaan hitam berkilat ialah kulit yang disapu minyak, dan gelapnya dasar sungai. Topeng itu diukir oleh lelaki tetapi milik wanita.</p>
      <p>Dalam peperiksaan: siapa yang membuat, siapa yang memakai dan siapa yang memiliki; topeng sebagai roh persatuan yang dihadirkan pada titik perubahan dalam kehidupan gadis. Rajah: topeng timbul dari ${blue("air")}, ${red("cincin leher")} merebak seperti riak.</p>`,
    cam: { target: [ST.sowei, 1.1, 0], az: 14, el: 18, dist: 14 }, lit: 'rings', look: {}, scene: 'sowei',
    fig: "Timbul dari air",
  },
  {
    kicker: '6.2', title: "Lukasa (papan ingatan)", sub: "sejarah yang dibaca melalui sentuhan",
    body: `
      ${plate(177)}
      <p class="lede">Kerajaan Luba muncul di lekukan Upemba di selatan Republik Demokratik Congo. Sejarahnya dipelihara oleh persatuan <b>Mbudye</b>, yang ahlinya ialah “lelaki ingatan,” dengan papan kecil yang dipegang tangan, <b>lukasa</b>.</p>
      <p>Papan itu berbentuk jam pasir, kira-kira ${S.lukasa} cm panjang, sempit di bahagian pinggang supaya muat di tangan kiri. Mukanya bertatah <b>manik</b>, kulit kerang dan pin logam, dalam kelompok dan garisan; bahagian belakang diukir dengan reka bentuk geometri. Seorang pembaca menjalankan jari telunjuk tangan kanan di atasnya, dan manik itu mencetuskan bacaan: manik besar yang dikelilingi manik kecil boleh mewakili ketua dan tempat suci, garisan mewakili jalan dan penghijrahan. Subjeknya ialah asal usul kerajaan, wira pengasasnya dan senarai rajanya.</p>
      <p>Lukasa bukan teks yang mengatakan perkara yang sama setiap kali. Pembaca menyesuaikan ceritanya dengan majlis dan penonton, dan dua pembaca boleh membaca satu papan secara berbeza. Ia ialah alat untuk persembahan, dan ia memberi Mbudye kuasa politik: mereka memelihara dan mentafsir sejarah yang mengesahkan raja-raja.</p>
      <p>Dalam peperiksaan: seni sebagai rekod dan alat bantu ingatan, pengetahuan yang dipegang oleh pakar (CED: sejarah “sering dinyanyikan atau dibacakan” dan “secara tradisinya menjadi tanggungjawab pakar”). Rajah: ${red("laluan seorang pembaca")} dari ${blue("dari manik ke manik")}.</p>`,
    cam: { target: [ST.lukasa, 1.0, 0.3], az: 0, el: 30, dist: 14 }, lit: 'path', look: {}, scene: 'lukasa',
    fig: "Satu bacaan",
  },
  {
    kicker: '6.2', title: "Figura peninggalan suci (byeri)", sub: "penjaga pada kotak tulang nenek moyang",
    body: `
      ${plate(179)}
      <p class="lede">Orang Fang di selatan Cameroon dan Gabon menyimpan tengkorak dan tulang nenek moyang yang penting dalam <b>kotak kulit kayu</b> berbentuk silinder. Di atas penutup terletak patung kayu berukir, kakinya berjuntai di tepi: <b>byeri</b>, penjaga peninggalan. Satu yang terdapat di Brooklyn Museum setinggi ${S.byeri} cm.</p>
      <p>Ia menghadap hadapan dan simetri, kaku dan tanpa riak. Ia menggabungkan kepala besar dan anggota pendek bayi dengan batang tubuh panjang dan berotot orang dewasa: keseimbangan perlawanan yang dikagumi orang Fang, dan mungkin pautan antara kematian dan kelahiran semula. Permukaannya gelap dan berkilat kerana minyak sawit yang disapu sebagai penyucian dan persembahan. Patung ini mewakili nenek moyang; ia bukan potret.</p>
      <p>Peninggalan itulah yang suci; patung itu menjaganya. Pada upacara inisiasi ke dalam kultus byeri, patung-patung itu diangkat dari kotaknya dan digerakkan seperti boneka, dalam persembahan yang mendramakan kebangkitan orang mati.</p>
      <p>Apabila orang Fang meninggalkan sebahagian besar agama lama mereka pada awal abad kedua puluh, kebanyakan patung ini berpindah ke koleksi Barat. Peniaga Paris menjualnya kepada artis: yang ini milik Paul Guillaume, yang menjual karya Afrika kepada Picasso. Pengikut Modernisme menghargai patung sebegini sebagai bentuk, terpisah daripada penggunaannya: satu contoh penerimaan yang diberi amaran oleh CED. Rajah: ${red("penjaga")}, diangkat dari ${blue("kotak")} untuk upacara dan diletakkan semula.</p>`,
    cam: { target: [ST.byeri, 2.0, 0], az: 24, el: 12, dist: 15 }, lit: 'byeri', look: {}, scene: 'byeri',
    fig: "Penjaga peninggalan",
  },
  {
    kicker: '6.3', title: "Great Zimbabwe", sub: "sebuah kota batu, dan perdebatan selama seabad tentang siapa yang membinanya",
    body: `
      ${plate(167)}
      <p class="lede">Di sebuah dataran tinggi di tenggara Zimbabwe berdiri runtuhan sebuah kota yang dibina antara kira-kira 1000 dan 1400 oleh nenek moyang orang <b>Shona</b>: Kompleks Bukit di atas bukit granit, lembah rumah dan <b>Great Enclosure</b>, bangunannya yang terbesar.</p>
      <p>Dinding luarnya kira-kira ${Z.len} m panjang dan setinggi ${Z.h} m, dan di beberapa tempat setebal ${Z.thick} m: <b>blok granit berlapis</b>, dipecahkan dari batuan dasar dan disusun dalam lapisan rata tanpa mortar, melengkung mengikut tanah. Jalur sengkang (zigzag) menjalar di atasnya pada sisi yang paling hampir dengan <b>menara kon</b>, menara pejal setinggi kira-kira ${Z.tower} m dan selebar ${Z.towerD} m. Sebuah <b>lorong selari</b> yang sempit menjalar di antara dinding luar dan dinding dalam ke arahnya. Apa kegunaan menara itu tidak diketahui; ia mungkin melambangkan jelapang, pemerintah sebagai pemberi bijirin.</p>
      <p>Kota itu menjadi kaya melalui perdagangan: emas dan gading dihantar ke pelabuhan Swahili di pantai, dan porselin China serta seramik Parsi dibawa pulang. Lapan ekor burung yang diukir daripada batu sabun, diletakkan di atas tiang, ditemui di tapak itu.</p>
      <p>Ini ialah kes unit ini tentang <b>tafsiran yang dibentuk oleh prasangka</b>. Orang Eropah yang sampai ke tapak itu tidak percaya orang Afrika yang membinanya: Karl Mauch (1871) mengaitkannya dengan Ratu Sheba; J. Theodore Bent (1891) dengan bangsa utara dari Arab; dan penggali awal memusnahkan lapisan yang menyimpan bukti. Ahli arkeologi David Randall-MacIver (1905) dan Gertrude Caton-Thompson (1929) menunjukkan ia berasal dari zaman pertengahan dan dibina oleh orang Afrika. Kerajaan minoriti kulit putih Rhodesia terus mendesak teori asing. Pada kemerdekaan 1980 negara itu mengambil nama runtuhan itu, dan seekor burung batu sabun untuk benderanya; UNESCO menyenaraikan tapak itu pada ${Z.unesco}.</p>
      <p>Rajah: dinding naik ${Z.courses} lapisan sehingga ketinggian penuh di sekeliling ${red("menara kon")}, kemudian bacaan, satu demi satu.</p>`,
    cam: { target: [ST.zimbabwe, 0.6, 0.4], az: 16, el: 34, dist: 36 }, lit: 'tower', look: {}, scene: 'zimbabwe',
    fig: "Lapisan demi lapisan",
  },
];

const workPlate = n => ({ text: `${work(n).title}. ${[work(n).culture, work(n).place].filter(Boolean).join(', ')}. ${work(n).date}. ${work(n).medium}.`, facts: () => [['date', work(n).date], ['medium', work(n).medium]] });
const W = n => [['date', work(n).date], ['medium', work(n).medium]];

export const PLATES = {
  ...Object.fromEntries(Object.keys(M.SITE).map(n => [`w${n}`, workPlate(+n)])),
  // Djenné
  mosque: { text: `Masjid Agung: bata lumpur kering matahari, mortar lumpur dan plaster lumpur; tiga menara pada dinding kiblat, penyangga yang berakhir dengan puncak, dan barisan toron (ikatan kayu palma) yang ditinggalkan dalam dinding sebagai perancah.`, facts: () => [['founded', "abad ketiga belas"], ['rebuilt', `${D.rebuilt[0]}–${D.rebuilt[1]}`]] },
  platform: { text: `Pelantar, kira-kira ${D.side} m persegi dan ${D.plat} m di atas pasar, memastikan masjid berada di atas banjir Bani.`, facts: () => [['side', `kira-kira ${D.side} m`], ['height', `kira-kira ${D.plat} m`]] },
  plaster: { text: "Plaster semula: setiap tahun sebelum musim hujan seluruh bandar menyapu lumpur segar pada dinding, memanjat toron, di bawah persatuan tukang batu.", facts: s => [['month', M.monthOf(M.U(s, 'djenne'))], ['coat', `${Math.round(M.plasterU(M.U(s, 'djenne')) * 100)}% ke atas dinding`]] },
  flood: { text: "Bani ketika banjir. Pada musim hujan air mengelilingi Djenné; pelantar itu memastikan masjid berada di atasnya.", facts: s => [['month', M.monthOf(M.U(s, 'djenne'))]] },
  // Benin
  pillar: { text: `Tiang kayu istana Oba, dibalut dengan plak loyang. Kira-kira ${M.PLAQUE.n} plak masih ada; ia telah diturunkan dan disimpan sebelum ${M.PLAQUE.looted}.`, facts: () => [['plaques', `about ${M.PLAQUE.n}`], ['taken', `${M.PLAQUE.looted}, oleh ekspedisi British`]] },
  plaque: { text: `Plak: loyang tuangan, ${M.PLAQUE.cm} × ${M.PLAQUE.w} cm, dibuat dengan proses lilin hilang oleh persatuan penuang diraja.`, facts: () => [['size', `${M.PLAQUE.cm} × ${M.PLAQUE.w} cm`], ...W(169)] },
  ...Object.fromEntries(M.RANKS.map(r => [r.key, { text: `${r.name}: kira-kira ${Math.round(r.h * 100)}% daripada ketinggian plak. Skala hierarki: semakin penting, semakin besar.`, facts: () => [['height', `${Math.round(r.h * 100)}% daripada plak`]] }])),
  // the Golden Stool
  goldstool: { text: `Golden Stool: kayu bersalut emas, setinggi ${M.STOOL.cm} cm, digantung loceng dan patung emas tuangan. Ia menyimpan jiwa bangsa Asante dan tidak pernah diduduki.`, facts: () => [['height', `${M.STOOL.cm} cm`], ...W(170)] },
  ownstool: { text: "Bangku tempat ia terletak: Golden Stool tidak pernah menyentuh tanah. Ia terbaring pada sisinya di atas bangkunya sendiri.", facts: () => [['never', "di atas tanah"]] },
  // ndop
  ndop: { text: `Ndop: seorang raja Kuba, duduk bersila di atas alas, dalam pakaian kebesarannya. Brooklyn Museum, ${M.NDOP.cm} cm.`, facts: () => [['height', `${M.NDOP.cm} cm`], ...W(171)] },
  head: { text: "Kepala, kira-kira satu pertiga daripada patung: perkadaran sebagai pernyataan kepentingan, bukan anatomi. Topi bervisor ialah pakaian kebesaran diraja.", facts: () => [['head', "kira-kira ⅓ daripada patung"]] },
  ibol: { text: "Ibol: lambang tersendiri setiap raja, diukir di hadapannya. Bagi Mishe miShyaang maMbul, sebuah gendang dengan tangan.", facts: () => [['ibol', "gendang dengan tangan"]] },
  // nkisi
  nkisi: { text: `Patung kuasa: kayu ukiran, diisi dengan ubat dan bertatah paku serta bilah oleh nganga. Detroit Institute of Arts, ${M.NKISI.cm} cm.`, facts: () => [['height', `${M.NKISI.cm} cm`], ...W(172)] },
  nails: { text: "Paku dan bilah: setiap satu ialah sumpah yang dimeteraikan, perjanjian yang dibuat, pelaku kejahatan yang dinamakan. Memacunya masuk membangkitkan patung itu untuk bertindak.", facts: s => [["dalam gelung ini", `${M.nailsIn(M.U(s, 'nkisi'))} paku dilukis`]] },
  mirror: { text: "Bungkusan ubat (bilongo) di dalam perut, dimeterai di belakang cermin, yang dipercayai membolehkan roh melihat melaluinya.", facts: () => [['bilongo', "tanah, tumbuhan dan bahan lain"]] },
  // Pwo
  pwo: { text: `Topeng Pwo: kayu berukir, sanggul gentian, anting-anting logam; mata separuh tertutup, gigi diasah. Smithsonian, ${S.pwo} cm.`, facts: () => [['height', `${S.pwo} cm`], ...W(173)] },
  marks: { text: "Parut hiasan: cingelyengelye berbentuk silang pada dahi dan tanda air mata di bawah mata, tanda kecantikan wanita Chokwe.", facts: () => [['forehead', 'cingelyengelye']] },
  coif: { text: "Sanggul: gentian terpintal, berwarna, dipasang pada kepala berukir.", facts: () => [['material', "gentian tumbuhan"]] },
  dancer: { text: "Penari: seorang lelaki, memakai topeng dan pakaian, menarikan langkah wanita.", facts: () => [["dipakai oleh", 'men']] },
  // Ikenga
  ikenga: { text: "Ikenga: seorang lelaki duduk dengan tanduk biri-biri, sebilah pisau di tangan kanan dan gading di tangan kiri. Sebuah pemujaan untuk pencapaian seorang lelaki.", facts: () => W(176) },
  horns: { text: "Tanduk biri-biri: biri-biri bertarung dengan kepala dahulu. Keazaman, dorongan.", facts: () => [['means', 'determination']] },
  knife: { text: "Pisau, diangkat di tangan kanan: tangan tindakan, tempat kuasa seorang lelaki untuk berjaya terletak.", facts: () => [['hand', 'right']] },
  // Aka
  aka: { text: `Topeng gajah: tudung kain bermanik dengan telinga bulat dan panel depan dan belakang yang panjang. Muzium Metropolitan, ${S.aka} cm.`, facts: () => [['height', `${S.aka} cm`], ...W(178)] },
  ears: { text: "Telinga: dua cakera bermanik yang besar. Gajah, haiwan diraja yang boleh menjadi fon.", facts: () => [['animal', 'elephant']] },
  beads: { text: "Segi tiga bermanik: manik kaca import, mahal, dalam corak yang mengingatkan tompok harimau bintang.", facts: () => [["manik dari", "Venice dan Bohemia"]] },
  // Olowe
  veranda: { text: "Beranda halaman istana di Ikere: bumbung yang ditampung oleh tiang berukir.", facts: () => [['palace', "Ogoga Ikere"]] },
  wife: { text: "Isteri kanan: figura tertinggi, tangannya di atas takhta, kepalanya di bawah bumbung. Dia meletakkan mahkota di atas kepala raja semasa pertabalannya.", facts: () => [['artist', work(180).artist]] },
  king: { text: "Raja, bersemayam, dalam mahkota bermanik berbentuk kon yang dihiasi burung di puncak: kecil di sebelah isterinya.", facts: () => [['crown', "berbentuk kon, bermanik, seekor burung di atas"]] },
  log: { text: `Bongkah: tiang itu diukir daripada sepotong kayu, tinggi ${S.olowe} cm, figuranya dipotong dalam dan bebas, dengan ruang terbuka di antaranya.`, facts: s => [['height', `${S.olowe} cm`], ...W(180)] },
  // Mblo
  mblo: { text: `Topeng potret, ditarikan oleh seorang lelaki: wajah yang diidealkan, dahi tinggi, mata tunduk, sanggul tersusun. Topeng Moya Yanso oleh Owie Kimou berukuran ${S.mblo} cm.`, facts: () => [['height', `${S.mblo} cm`], ...W(174)] },
  sitter: { text: "Wanita yang digambarkannya. Topeng itu ialah ndoma-nya, kembarnya; dia menari di sebelahnya.", facts: () => [["Baule", "ndoma, “kembar”"]] },
  // Sowei
  sowei: { text: "Topeng Sowei: topi keras kayu hitam yang disapu minyak, dipakai menutup seluruh kepala oleh wanita senior persatuan Sande.", facts: () => W(175) },
  rings: { text: "Cincin leher: lipatan daging yang sihat, dan riak pada air apabila roh Sande muncul.", facts: () => [['readings', "kecantikan dan kesihatan; air"]] },
  water: { text: "Air: roh Sande tinggal di dasar sungai; warna hitam topeng ialah dasar sungai.", facts: () => [['spirit', "daripada air"]] },
  // Lukasa
  lukasa: { text: `Lukasa: papan berbentuk jam pasir sepanjang kira-kira ${S.lukasa} cm, dipegang di tangan kiri, mukanya bertatah manik dan pin.`, facts: () => [['length', `kira-kira ${S.lukasa} cm`], ...W(177)] },
  path: { text: "Bacaan: jari telunjuk kanan bergerak dari manik ke manik semasa pembaca bercerita, dan penceritaan berubah mengikut khalayak.", facts: s => [['bead', `${Math.min(Math.floor(M.readU(M.U(s, 'lukasa')) * (M.LUKASA.stops - 1)) + 1, M.LUKASA.stops)} of ${M.LUKASA.stops}`]] },
  // Byeri
  byeri: { text: `Figura penjaga: kepala bayi yang besar dan anggota yang pendek pada badan dewasa, duduk di bibir kotak. Muzium Brooklyn, ${S.byeri} cm.`, facts: s => [['now', M.byeriState(M.U(s, 'byeri'))], ['height', `${S.byeri} cm`]] },
  box: { text: "Kotak kulit kayu yang menyimpan tengkorak dan tulang nenek moyang keturunan itu: benda suci yang dijaga figura itu.", facts: () => [['holds', "tengkorak dan tulang"]] },
  // Great Zimbabwe
  wall: { text: `Dinding luar Kawasan Besar: granit berlapis tanpa mortar, panjang kira-kira ${Z.len} m dan tinggi sehingga ${Z.h} m.`, facts: s => [["lapisan yang disusun", `${Math.round(M.courseU(M.U(s, 'zimbabwe')) * Z.courses)} daripada ${Z.courses} (dilukis)`], ['height', `sehingga ${Z.h} m`]] },
  passage: { text: "Lorong selari: lorong sempit antara dinding luar dan dinding dalam, menuju ke menara.", facts: () => [["membawa kepada", "menara kon"]] },
  tower: { text: `Menara kon: granit pepejal, tinggi kira-kira ${Z.tower} m dan lebar ${Z.towerD} m. Tujuannya tidak diketahui; mungkin jelapang simbolik.`, facts: s => { const r = M.readingAt(M.U(s, 'zimbabwe')); return [['height', `kira-kira ${Z.tower} m`], ['reading', `${r.y}, ${r.who}`]]; } },
};
