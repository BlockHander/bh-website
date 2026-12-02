// The chapter, page by page: text on the left (each required work as a plate, our drawing of it, with the CED caption),
// and for the figure on the right the camera, the one lit thing and what is shown. Numbers come from model.js; works,
// dates and media from works.js (the CED's own captions).
import * as M from './model.js';
import { ST } from './world.js';
import { work } from '../works.js';
import { plate } from '../plates.js';

const red = t => `<span style="color:var(--red)">${t}</span>`;
const blue = t => `<span style="color:var(--blue)">${t}</span>`;
const n = x => x.toLocaleString('en-US');
const C = M.CAPE, D = M.DEITY, N = M.NENE, MD = M.MADOL, MO = M.MOAI, F = M.FIJI;

export const PAGES = [
  {
    kicker: "Unit 9", title: "Pasifik", sub: "700–1980 M",
    body: `
      <p class="lede">Samudra Pasifik menutupi sepertiga permukaan bumi. Pulau-pulaunya yang berjumlah lebih dari ${M.UNIT.islands}, sekitar ${M.UNIT.inhabited} di antaranya berpenghuni, berupa pulau benua, pulau vulkanik, atau atol karang, dan laut sekaligus menghubungkan dan memisahkan bangsa-bangsa yang tinggal di atasnya.</p>
      <p>Sebelas karya wajib unit ini berentang dari sebuah kota basal yang dibangun di atas terumbu hingga upacara yang ditampilkan untuk seorang ratu pada 1953. Banyak di antaranya dibuat untuk ditampilkan, dikenakan, dibungkus, dipertukarkan, atau dihancurkan: dalam seni Pasifik, <b>tindakannya</b> (tarian, penyerahan, pembukaan selubung) sering kali membawa makna, bukan benda saja. Kekuatan dan daya hidup, <b>mana</b>, ditunjukkan dan dijaga dengan penutupan dan larangan, <b>tapu</b>.</p>
      <p>Nama ketiga wilayah itu berasal dari Eropa: pada 1831 penjelajah Prancis Jules Dumont d’Urville membagi samudra menjadi <b>Mikronesia</b> (“pulau-pulau kecil”), <b>Polinesia</b> (“banyak pulau”), dan <b>Melanesia</b> (“pulau-pulau hitam”). Gambar menjalankan waktu dari ${M.MAP.from} hingga ${M.MAP.to} M pada sebuah bagan skematis: setiap karya naik, ${red('red')}, pada tempatnya di tahunnya; ${blue('blue')}, segitiga Polinesia.</p>
      <table class="data">
        <tr><th>topik</th><th></th><th>karya</th></tr>
        <tr><td>9.1</td><td>Material, proses, dan teknik</td><td>215, 217, 219</td></tr>
        <tr><td>9.2</td><td>Interaksi di dalam dan antarbudaya</td><td>216, 218, 220, 221, 223</td></tr>
        <tr><td>9.3</td><td>Teori dan penafsiran</td><td>213, 214, 222</td></tr>
      </table>
      <p>Unit 9 kira-kira ${M.UNIT.share} dari bagian pilihan ganda.</p>`,
    cam: { target: [ST.map + 0.8, 0, -0.6], az: 0, el: 70, dist: 72 }, lit: 'w213', look: {}, scene: 'map',
    fig: "Sebelas karya di satu samudra",
  },
  {
    kicker: '9.1', title: "‘Ahu ‘ula (jubah bulu)", sub: "jubah kepala suku dari bulu merah dan kuning",
    body: `
      ${plate(215)}
      <p class="lede">Di Hawaiʻi, para kepala suku (<b>aliʻi</b>) mengenakan jubah dan mantel bulu, <i>ʻahu ʻula</i>, “pakaian merah.” Semakin besar pakaiannya, semakin tinggi pangkatnya.</p>
      <p>Dasarnya adalah jaring serat dari tanaman <b>olonā</b>, disimpul menjadi jala halus. Pada jaring itu, berbaris-baris, para pembuat mengikatkan seikat kecil bulu sehingga saling bertumpuk seperti bulu burung: merah dari <b>ʻiʻiwi</b> dan ʻapapane, kuning dari <b>ʻōʻō</b> dan mamo. Setiap burung hanya menyumbangkan beberapa helai bulu. Para penangkap burung menjebaknya di dahan yang dilumuri getah lengket; burung kuning sering dicabut bulunya lalu dilepaskan, ʻiʻiwi merah lebih sering dibunuh. Jubah Kamehameha I memuat sekitar ${n(C.kam)} bulu mamo. Bentuk-bentuk tegas, terutama bulan sabit, menonjol di atas bidangnya.</p>
      <p>Langkanya bulu dan kerja ribuan jam menjadikan jubah itu pameran kekayaan dan pangkat. Fungsinya lebih dari memamerkan: dikenakan dalam perang dan upacara, jubah itu melindungi tubuh sakral sang kepala suku, dan <b>mana</b>-nya berpindah ke dalamnya. Jubah juga menjadi hadiah negara. Pada ${C.cook} kepala suku Kalaniʻōpuʻu mengenakan jubahnya sendiri pada Kapten Cook di Teluk Kealakekua; jubah itu dibawa ke Inggris, lalu ke museum nasional Selandia Baru, dan pada ${C.back} kembali ke Hawaiʻi.</p>
      <p>Dalam ujian: bahan berharga sebagai pameran status, penutupan sebagai perlindungan mana, dan kepiawaian pembuatannya. Gambar mengikat bulu-bulu pada ${blue("jaring olonā")} baris demi baris dari tepi bawah: ${red('red')} bulu ʻiʻiwi, kertas untuk yang kuning.</p>`,
    cam: { target: [ST.cape, 2.3, 0], az: 0, el: 8, dist: 19 }, lit: 'iiwi', look: {}, scene: 'cape',
    fig: "Bulu diikat pada jaring",
  },
  {
    kicker: '9.1', title: "Dewi", sub: "seorang dewi dari Nukuoro, disederhanakan menjadi volume geometris yang halus",
    body: `
      ${plate(217)}
      <p class="lede">Nukuoro adalah atol karang di Mikronesia yang penduduknya berbicara bahasa Polinesia: sebuah <b>Polynesian outlier</b>. Para pemahatnya membuat figur kayu dewa-dewa, <i>tino aitu</i>, setinggi ${D.cmMin} cm hingga ${D.cmMax} cm, semuanya dengan proporsi yang kurang lebih sama.</p>
      <p>Bentuknya dipangkas hingga hakikatnya: kepala lonjong seperti telur yang halus tanpa wajah, leher panjang, bahu miring, lengan sedikit menjauh dari tubuh, dada kecil, lutut sedikit ditekuk. Bidang dan lengkung bertemu dengan bersih; tidak ada hiasan permukaan. Di Nukuoro para dewa bersemayam di hewan, batu, dan potongan kayu selain di figur-figur ini, seperti dewi agung pulau itu, yang berdiri di kuil komunitas; dan dalam upacara mereka didandani dengan pita anyaman, tikar, dan hiasan kepala: apa yang kita lihat telanjang dahulu dimaksudkan untuk ditutupi.</p>
      <p>Sebagian besar figur telah meninggalkan pulau sebelum ${D.gone}, dan di museum mereka kehilangan fungsinya. Di Eropa kesederhanaannya menarik pematung modern seperti Alberto Giacometti dan Henry Moore: sambutan yang tidak ada hubungannya dengan makna figur-figur itu di Nukuoro, dan contoh bagaimana makna sebuah benda berubah menurut lingkungannya.</p>
      <p>Dalam ujian: abstraksi dan bentuk yang disederhanakan, kayu sebagai medium, dan jurang antara fungsi asli sebuah karya dan penerimaannya kemudian. Gambar memutarnya di atas alas; ${red('red')} kepala tanpa rupa itu.</p>`,
    cam: { target: [ST.deity, 2.0, 0], az: 18, el: 10, dist: 15 }, lit: 'deity', look: {}, scene: 'deity',
    fig: "Volume halus, kepala tanpa wajah",
  },
  {
    kicker: '9.1', title: "Hiapo (tapa)", sub: "kain kulit kayu dari Niue, dilukis bebas",
    body: `
      ${plate(219)}
      <p class="lede">Kain kulit kayu, disebut tapa di seluruh Polinesia dan <i>hiapo</i> di pulau Niue, dibuat dari kulit bagian dalam <b>murbei kertas</b>.</p>
      <p>Para perempuan mengelupas kulit kayunya, merendamnya, dan memukulnya dengan pemukul kayu beralur di atas landasan sampai serat-seratnya menyebar menjadi lembaran tipis; potongan-potongan ditumpuk dan dipukul bersama, <b>difelting</b>, menjadi kain besar. Di tempat lain di Polinesia, pola sering digosokkan di atas papan desain berukir. Perempuan Niue justru melukis <b>bebas</b>, dengan garis halus gelap: kisi panel yang diisi motif geometris kecil, spiral, lingkaran, dan segitiga, dan, pada akhir abad kesembilan belas, tumbuhan dan sosok manusia. Orang Niue termasuk yang pertama di Polinesia yang menaruh sosok manusia pada kain kulit kayu.</p>
      <p>Seni itu sendiri adalah produk perjumpaan. Pada 1830-an guru-guru Samoa dari London Missionary Society membawa pembuatan tapa ke Niue (orang Niue mungkin sudah membuat kain kulit kayu sebelumnya). Pada akhir 1800-an perempuan Niue telah menjadikan gaya itu milik mereka sendiri; pada awal 1900-an gaya itu nyaris menghilang. Di seluruh Polinesia kain kulit kayu adalah kekayaan perempuan.</p>
      <p>Dalam ujian: prosesnya (memukul, felting, melukis), peran perempuan, dan bagaimana sesuatu yang diperkenalkan pada masa misionaris menjadi gaya lokal yang khas. Gambar memukul ${blue("potongan kulit kayu")} menjadi satu lembar, lalu melukisnya ${red('freehand')}, kisi lebih dulu dan motif kemudian.</p>`,
    cam: { target: [ST.hiapo, 0.2, 0], az: 0, el: 52, dist: 15 }, lit: 'paint', look: {}, scene: 'hiapo',
    fig: "Dipukul, lalu dilukis bebas",
  },
  {
    kicker: '9.2', title: "Dewa tongkat", sub: "dewa yang dibungkus kain kulit kayu, dari Rarotonga",
    body: `
      ${plate(216)}
      <p class="lede">Di Rarotonga, Kepulauan Cook, dewa-dewa dibuat sebagai tongkat kayu panjang: kepala berukir di satu ujung, deretan sosok kecil di bawahnya, ujung berukir di ujung lainnya, dan di antaranya segulung besar kain kulit kayu.</p>
      <p>Sosok-sosok kecil itu, frontal dan dari samping, biasanya dibaca sebagai generasi leluhur yang turun dari sang dewa. Pembungkusnya paling penting. Tersembunyi di dalamnya ada bulu merah dan seutas mutiara kerang yang dipoles; misionaris John Williams, yang melihat tongkat-tongkat itu pada ${M.STAFF.year}, mencatat bahwa benda-benda itu dikatakan sebagai <i>manava</i>, “jiwa,” sang dewa. Pembungkusan menjaga kekuatan dewa tetap di dalam dan orang tetap di luar: prinsip CED bahwa <b>mana</b> dilindungi oleh penutupan, di bawah <b>tapu</b>.</p>
      <p>Williams menggambarkan ${M.STAFF.idols} “berhala raksasa” yang diletakkan di kaki para misionaris oleh orang-orang yang bertobat, salah satunya dibungkus “hingga lingkarnya mencapai dua atau tiga yard.” London Missionary Society melucuti banyak di antaranya dari kainnya, membakar sebagian, menggantung yang lain di kapel, dan mengirim beberapa ke London sebagai piala pertobatan. Tongkat yang tersisa di British Museum kehilangan sebagian besar bungkusnya dan ujung bawahnya. Dahulu bukti “penyembahan berhala,” benda-benda ini kini dipelajari sebagai catatan kepercayaan Rarotonga dan perjumpaan yang menghancurkan sebagian besar dari mereka.</p>
      <p>Dalam ujian: pembungkusan sebagai perlindungan mana, dan bagaimana kontak dengan misionaris mengubah bentuk dan makna sebuah karya. Gambar membuka ${red("kain kulit kayu")} untuk memperlihatkan ${blue("kayu berukir")} dan bulu-bulu di intinya, lalu membungkusnya kembali.</p>`,
    cam: { target: [ST.staff, 4.2, 0], az: 24, el: 8, dist: 30 }, lit: 'tapa', look: {}, scene: 'staff',
    fig: "Membuka bungkus sang dewa",
  },
  {
    kicker: '9.2', title: "Buk (topeng)", sub: "cangkang penyu dari Selat Torres",
    body: `
      ${plate(218)}
      <p class="lede">Pulau-pulau Selat Torres, di antara Papua Nugini dan Australia, dikenal lewat topeng dari <b>cangkang penyu</b>. Topeng ini, dari Pulau Mabuiag, tingginya sekitar ${M.BUK.inch} inci.</p>
      <p>Lempengan cangkang dipanaskan agar lunak, dibentuk, dilubangi di tepinya, dan <b>dijahit</b> dengan serat menjadi bentuk berongga. Wajah manusia, mungkin pahlawan budaya, dimahkotai <b>burung fregat</b>, mungkin totemnya; rumbai bulu kasuari dahulu menjuntai darinya. Manusia dan hewan, laut dan langit, menyatu dalam satu topeng.</p>
      <p>Topeng seperti ini dilaporkan dikenakan, dengan kostum rumput, dalam upacara pemakaman dan ritus untuk meningkatkan panen dan persediaan pangan: topeng adalah satu bagian dari sebuah pertunjukan. Bagaimana tepatnya topeng ini digunakan tidak diketahui. Pada Juli ${M.BUK.lms} London Missionary Society mendarat di Erub (Pulau Darnley), peristiwa yang diperingati penduduk pulau setiap tahun sebagai “Kedatangan Cahaya”; setelah itu upacara lama memudar dan topeng-topeng jatuh ke tangan kolektor. Topeng ini kini ada di Metropolitan Museum of Art.</p>
      <p>Dalam ujian: bahannya (cangkang penyu, dipanaskan dan dijahit), perpaduan manusia dan hewan, dan pertunjukan sebagai latarnya. Gambar menyatukan ${red('plates')} menjadi wajah dan ${blue('sews')} jahitannya.</p>`,
    cam: { target: [ST.buk, 2.2, 0.6], az: 14, el: 12, dist: 17 }, lit: 'shell', look: {}, scene: 'buk',
    fig: "Lempengan cangkang, dijahit menjadi wajah",
  },
  {
    kicker: '9.2', title: "Tamati Waka Nene", sub: "seorang kepala suku Māori dalam potret cat minyak Eropa",
    body: `
      ${plate(220)}
      <p class="lede">Tāmati Wāka Nene adalah seorang rangatira (kepala suku) Ngāti Hao di Hokianga, dari Ngāpuhi. Ia berbicara mewakili pihak Inggris di Waitangi pada ${N.treaty}, dan bertempur di pihak pemerintah dalam Perang Utara ${N.war[0]}–${N.war[1]}. Ia meninggal pada ${N.died}.</p>
      <p>Gottfried Lindauer, lahir di Bohemia dan dilatih di Wina, datang ke Selandia Baru pada ${N.arrived}. Ia melukis potret ini pada ${N.painted}, sembilan belas tahun setelah kematian Nene, dari sebuah <b>foto</b>. Lindauer memakai konvensi Eropa untuk potret formal: cat minyak di atas kanvas, sosok tiga perempat badan di atas latar polos, cahaya yang dimodel dengan saksama, realisme yang dekat dengan foto. Tetapi apa yang dikenakan dan dipegang Nene adalah Māori: jubah, liontin telinga dari greenstone, <i>tewhatewha</i> (tongkat pemukul panjang) bertatah cangkang pāua, dan tato wajah penuh, <b>tā moko</b>, yang dilukis garis demi garis.</p>
      <p>Pemesannya adalah Henry Partridge, yang memesan potret para pemimpin Māori dan pada ${N.gift} menyumbangkan ${N.portraits} di antaranya kepada Auckland Art Gallery. Para pemukim melihatnya sebagai catatan tentang bangsa yang mereka kira akan lenyap. Orang Māori melihatnya secara berbeda: sebagai <b>taonga</b> (pusaka) tempat para leluhur hadir, untuk disapa, diajak bicara, dan ditangisi.</p>
      <p>Dalam ujian: interaksi lintas budaya (medium dan genre Eropa, subjek dan regalia Māori), dan dua penerimaan atas potret itu. Gambar membawa ${blue('photograph')} ke kanvas dengan kisi, lalu menggambar ${red('figure')}.</p>`,
    cam: { target: [ST.nene, 2.5, 0], az: 8, el: 8, dist: 18 }, lit: 'figure', look: {}, scene: 'nene',
    fig: "Dari foto ke kanvas",
  },
  {
    kicker: '9.2', title: "Peta navigasi", sub: "tongkat dan kerang dari Kepulauan Marshall",
    body: `
      ${plate(221)}
      <p class="lede">Orang Kepulauan Marshall berlayar antar-atol dengan membaca <b>gelombang besar (swell)</b>, ombak panjang di laut lepas. Mereka mengajarkan polanya dengan bagan yang terbuat dari tongkat.</p>
      <p>Bagan itu berupa rangka terbuka dari tulang tengah daun kelapa, diikat dengan serat. Kerang, atau persimpangan tongkat, menandai pulau; tongkat lurus dan melengkung menandai gelombang dan cara gelombang itu membelok (refraksi) dan bersilangan saat bertemu pulau. Seorang navigator merasakan pola-pola itu dalam gerak perahu. Sebagian bagan mengajarkan prinsip-prinsipnya, yang lain memetakan satu rantai atol atau keduanya.</p>
      <p>Sebuah bagan dibuat oleh seorang navigator dan hanya dapat dibaca sepenuhnya olehnya. Bagan itu dipelajari dan dihafalkan di darat dan tidak dibawa dalam pelayaran: pengetahuan ada pada sang navigator, dan bagan adalah catatannya. Orang Eropa mengetahui sistem ini terlambat; Kapten Winkler dari angkatan laut Jerman menggambarkannya pada ${M.CHARTS.winkler}.</p>
      <p>CED mengaitkan bagan ini dengan tema laut, yang menghubungkan dan memisahkan bangsa-bangsa Pasifik, dan dengan keahlian berlayar yang membawa migrasi dan pertukaran melintasinya. Dalam ujian: fungsi (alat pengajaran dan ingatan, bukan peta untuk dibawa), bahan, dan pengetahuan yang dipegang orang-orang tertentu. Gambar mengirim ${blue('swells')} melintasi bagan; saat melewati pulau, gelombang membelok, seperti yang dicatat ${red("tongkat melengkung")}-nya.</p>`,
    cam: { target: [ST.chart, 0, 0.2], az: 0, el: 58, dist: 15 }, lit: 'curves', look: {}, scene: 'chart',
    fig: "Gelombang membelok mengitari sebuah pulau",
  },
  {
    kicker: '9.2', title: "Penyerahan tikar Fiji dan kain tapa kepada Ratu Elizabeth II", sub: "sebuah upacara, dan foto yang mencatatnya",
    body: `
      ${plate(223)}
      <p class="lede">Pada ${F.day}, Ratu Elizabeth II tiba di Fiji, yang saat itu koloni Inggris, untuk kunjungan ${F.days} hari, persinggahan Pasifik pertama dalam lawatan Persemakmurannya. Ia disambut dengan upacara penyambutan dan pertukaran Fiji.</p>
      <p>Karyanya adalah upacara itu sendiri: sebuah <b>pertunjukan</b> kostum, minyak wangi, nyanyian, dan gerak, ketika para perempuan dalam arak-arakan membawa dan menyerahkan <b>masi</b> (kain kulit kayu Fiji, dipukul dari kulit murbei, disambung dengan pasta garut, dan dilukis) dan tikar halus dari <b>pandan</b>. Kunjungan itu juga mencakup upacara kava (yaqona), tempat sang Ratu dilayani lebih dahulu. Kita mengetahui penyerahan itu dari foto dan film pendek, itulah sebabnya CED mencantumkan dokumentasi fotografis sebagai bagian dari medium.</p>
      <p>Masi dan tikar adalah kekayaan perempuan, diberikan pada kelahiran, pernikahan, pemakaman, dan kepada tamu terhormat. Pemberian semacam itu termasuk dalam siklus <b>timbal balik (reciprocity)</b>: pemberian mengikat pemberi dan penerima, masing-masing dengan perannya. Diserahkan kepada monarki Inggris, pemberian itu menghormati tamu berpangkat tertinggi dan sekaligus menyatakan status serta identitas Fiji di dalam koloni.</p>
      <p>Dalam ujian: karya yang berupa peristiwa; pertukaran dan timbal balik; dan bagaimana pertunjukan itu melibatkan semua indra. Keterangan CED menyebut “Polinesia,” meskipun Fiji biasanya dihitung ke Melanesia. Gambar: para perempuan membawa ${red('masi')} dalam arak-arakan dan meletakkan ${red('mats')} di hadapan ${blue('guest')}.</p>`,
    cam: { target: [ST.fiji + 2.0, 1.3, 0.4], az: 4, el: 18, dist: 25 }, lit: 'masi', look: {}, scene: 'fiji',
    fig: "Kain kulit kayu dibawa dalam arak-arakan",
  },
  {
    kicker: '9.3', title: "Nan Madol", sub: "sebuah kota basal yang dibangun di atas terumbu",
    body: `
      ${plate(213)}
      <p class="lede">Di lepas pantai timur Pohnpei, di Mikronesia, hampir seratus pulau buatan berdiri di atas terumbu, dipisahkan oleh kanal: pusat upacara dan politik <b>Dinasti Saudeleur</b>, yang memerintah pulau itu sampai sekitar 1628.</p>
      <p>Pulau-pulau kecil itu ditinggikan dari terumbu dengan puing karang dan diberi dinding <b>basal</b>, yang terbentuk secara alami dalam kolom prismatik panjang. Para pembangun menyusun kolom-kolom itu dalam lapisan bergantian, memanjang dan melintang seperti pondok kayu gelondongan (<b>header dan stretcher</b>), dan mengisi intinya dengan puing karang, tanpa mortar. Di sekitar pulau makam kerajaan, <b>Nandauwas</b>, dinding menjulang sekitar ${MD.wallM} m; satu batu sudut beratnya sekitar ${MD.cornerT} ton. Batunya berasal dari sisi lain Pohnpei, lebih dari ${MD.km} km jauhnya; bagaimana batu itu dipindahkan tidak diketahui.</p>
      <p>Kota itu terdiri dari dua bagian: Madol Pah, tempat para penguasa tinggal dan memerintah, dan Madol Powe, tempat para pendeta dan makam. Tradisi Pohnpei mengatakan pesulap kembar Olisihpa dan Olosohpa membangunnya, batu-batunya terbang ke tempatnya; Saudeleur terakhir digulingkan oleh pahlawan Isokelekel, yang sistem kepala sukunya bertahan. Arkeologi telah mengubah penanggalan dan pembacaannya: pembangunan pulau-pulau kecil bermula berabad-abad sebelum dindingnya, yang berasal dari sekitar 1200, dan kota itu kini dibaca sebagai karya masyarakat yang berstrata kuat yang mampu mengerahkan tenaga kerja untuk sekitar ${n(MD.totalT)} ton batu. Pada ${MD.unesco} kota ini menjadi Situs Warisan Dunia, dan pada tahun yang sama dimasukkan dalam daftar terancam.</p>
      <p>Dalam ujian: siapa yang memerintahkannya dan mengapa (kekuasaan yang dibuat tampak), konstruksinya, dan bagaimana tradisi lisan dan arkeologi menafsirkannya. Gambar menaikkan sebuah pelataran bertembok lapisan demi lapisan: ${red('red')} kolom basal, ${blue('blue')} isian karang.</p>`,
    cam: { target: [ST.madol, 0.8, 0], az: 22, el: 30, dist: 25 }, lit: 'basalt', look: {}, scene: 'madol',
    fig: "Header dan stretcher dari basal",
  },
  {
    kicker: '9.3', title: "Moai di atas pelataran (ahu)", sub: "leluhur dalam batu di Rapa Nui",
    body: `
      ${plate(214)}
      <p class="lede">Di Rapa Nui (Pulau Paskah), sudut paling timur segitiga Polinesia, orang memahat sekitar ${MO.count} figur monumental, <b>moai</b>, dan menempatkan banyak di antaranya di atas platform batu, <b>ahu</b>, di sepanjang pantai.</p>
      <p>Hampir semuanya dipotong dari tuf vulkanik satu tambang, <b>Rano Raraku</b>. Mereka berbagi satu bentuk: kepala panjang, alis berat, hidung dan telinga panjang, dagu menjorok, lengan rapat ke tubuh dan tangan bertemu di pinggang, tubuh berakhir di pinggul. Sebagian membawa sanggul, <i>pukao</i>, dari skoria merah dari kawah lain, dan mata dari karang putih dengan pupil batu gelap dipasang pada mereka di atas ahu. Yang tertinggi yang pernah ditegakkan, Paro, sekitar ${MO.paroM} m dan beratnya sekitar ${MO.paroT} ton. Di atas ahu mereka berdiri membelakangi laut, menghadap komunitas.</p>
      <p>Mereka mungkin dipahat untuk memperingati leluhur penting, yang <b>mana</b>-nya melindungi orang hidup. Bagaimana mereka dipindahkan dan apa yang terjadi pada pulau itu adalah pertanyaan besar, dan jawabannya telah berubah. Satu teori menyatakan mereka diseret di atas kereta luncur kayu, menebangi hutan pulau dan menyebabkan keruntuhan. Penduduk pulau mengatakan moai <b>berjalan</b>; pada 2013 Carl Lipo dan Terry Hunt menggoyang replika ${MO.replicaT} ton dalam posisi tegak, dengan tali, ${MO.m} m dalam ${MO.min} menit dengan ${MO.crew} orang. Hunt dan Lipo juga berpendapat bahwa tikus, bukan hanya manusia, yang menghancurkan pohon palem, dan bahwa jumlah penduduk turun setelah kontak dengan Eropa.</p>
      <p>Dalam ujian: mendeskripsikan penafsiran dan bukti yang mendasari masing-masing (analisis visual, tradisi lisan, eksperimen, ekologi). Gambar “menjalankan” ${red('moai')} dengan tali, menggoyangnya ke kiri dan kanan; di atas ahu yang lain berdiri membelakangi ${blue('sea')}.</p>`,
    cam: { target: [ST.moai + 1.0, 1.9, 0], az: -24, el: 12, dist: 34 }, lit: 'walker', look: {}, scene: 'moai',
    fig: "Sebuah moai, berjalan",
  },
  {
    kicker: '9.3', title: "Pajangan dan topeng Malagan", sub: "ukiran yang dibuat untuk dilihat sekali, dari New Ireland",
    body: `
      ${plate(222)}
      <p class="lede">Di New Ireland, Papua Nugini, <b>malagan</b> (kata itu kira-kira berarti “rupa” atau “mengukir”) adalah upacara yang menghormati dan melepas kepergian orang mati, berbulan-bulan atau bertahun-tahun setelah kematian, beserta ukiran yang dibuat untuknya.</p>
      <p>Para pemahat bekerja berbulan-bulan di pagar tertutup, dari rancangan yang dimiliki sebuah klan dan mungkin datang lewat mimpi. Ukirannya berupa <b>kerawang (openwork)</b> yang rumit: sosok, ikan, burung, dan ular yang saling berjalin, dicat, dengan mata dari cangkang siput laut. Pada upacara, ukiran itu dibuka selubungnya di rumah pameran yang dibangun untuk acara itu; para penari tampil di hadapannya dengan topeng seperti <b>tatanua</b>, dari kayu, serat, dan cangkang, jambul rambutnya dicukur di satu sisi seperti laki-laki mencukur kepala saat berkabung. Ritus itu juga menyelesaikan kewajiban orang yang meninggal dan mewariskan hak, termasuk atas tanah.</p>
      <p>Sekali diperlihatkan, ukiran itu telah menyelesaikan tugasnya. Ia “panas,” berbahaya, dan dibiarkan membusuk, dihancurkan, atau, sejak akhir abad kesembilan belas, dijual kepada orang luar: itulah sebabnya begitu banyak yang berada di museum. Yang bertahan adalah <b>ingatan</b> dan hak atas rancangannya, yang dapat dialihkan, seperti hak cipta. CED memakai malagan untuk prinsipnya bahwa tindakan penciptaan, pertunjukan, bahkan penghancuran dapat membawa makna sebuah karya lebih daripada bendanya. Museum memajang sebagai sesuatu yang abadi apa yang dibuat untuk dilihat sekali.</p>
      <p>Dalam ujian: makna dalam pertunjukan dan ingatan, bukan benda; sifat sementara; fungsi. Gambar mengukir ${red('malagan')} di balik tirai, membuka selubungnya, menarikan ${blue('tatanua')} di hadapannya, dan melepaskannya.</p>`,
    cam: { target: [ST.malagan, 1.8, 0.4], az: 6, el: 12, dist: 24 }, lit: 'malagan', look: {}, scene: 'malagan',
    fig: "Diukir, diperlihatkan, dilepaskan",
  },
];

const workPlate = k => ({ text: `${work(k).title}. ${[work(k).artist, work(k).place, work(k).culture].filter(Boolean).join(', ')}. ${work(k).date}. ${work(k).medium}.`, facts: () => [['date', work(k).date], ['medium', work(k).medium]] });

export const PLATES = {
  ...Object.fromEntries(Object.keys(M.SITE).map(k => [`w${k}`, workPlate(+k)])),
  triangle: { text: "Segitiga Polinesia: Hawaiʻi, Aotearoa Selandia Baru, dan Rapa Nui di sudut-sudutnya. Bangsa-bangsa di dalamnya berbagi bahasa yang berkerabat dan keturunan pelaut Lapita.", facts: () => [['corners', "Hawaiʻi, Aotearoa, Rapa Nui"]] },
  net: { text: "Dasarnya: jaring serat olonā yang disimpul menjadi jala halus, tempat ikatan-ikatan bulu diikatkan.", facts: () => [['fibre', 'olonā']] },
  iiwi: { text: "Bulu merah, terutama dari ʻiʻiwi, diikat dalam seikat kecil dalam baris-baris yang saling bertumpuk.", facts: s => [["baris terikat", `${Math.floor(M.capeFill(M.U(s, 'cape')) * C.rows)} of ${C.rows}`]] },
  oo: { text: "Bulu kuning ʻōʻō dan mamo, lebih langka daripada yang merah, di sepanjang tepi dan pada bentuk bulan sabit.", facts: () => [["Jubah Kamehameha", `sekitar ${n(C.kam)} bulu mamo`]] },
  deity: { text: `Dewa perempuan dari Nukuoro: kayu, kepala lonjong tanpa rupa, bahu miring, lutut ditekuk. Figur semacam ini berukuran ${D.cmMin} hingga ${D.cmMax} cm.`, facts: () => [['date', work(217).date], ['medium', work(217).medium]] },
  bark: { text: "Kulit bagian dalam murbei kertas, direndam dan dipukul sampai seratnya menyebar, lalu ditumpuk dan difelting menjadi satu kain.", facts: s => [['beaten', `${Math.round(100 * M.beatU(M.U(s, 'hiapo')))}%`]] },
  ike: { text: "Pemukul: palu kayu beralur, dipakai di atas landasan kayu.", facts: () => [['wood', "pemukul dan landasan"]] },
  paint: { text: "Dilukis bebas dengan garis halus gelap: kisi panel dan motif geometris kecil, kemudian tumbuhan dan sosok manusia.", facts: () => [['date', work(219).date]] },
  carving: { text: "Kayu berukir: kepala sang dewa, deretan sosok kecil (generasi leluhur), tongkat dan ujung berukirnya.", facts: () => [['date', work(216).date]] },
  core: { text: "Di dalam bungkusan: bulu merah dan seutas mutiara kerang yang dipoles, manava atau jiwa sang dewa (Williams, 1827).", facts: () => [['recorded', `${M.STAFF.year}, John Williams`]] },
  tapa: { text: "Pembungkus kain kulit kayu: menahan kekuatan sang dewa di dalam dan sentuhan manusia di luar. Para misionaris melucuti sebagian besar tongkat dari pembungkusnya.", facts: s => [['wrapped', `${Math.round(100 * M.wrapU(M.U(s, 'staff')))}%`]] },
  shell: { text: "Pelat cangkang penyu, dipanaskan, dibentuk, dilubangi di tepinya, dan dijahit menjadi wajah berongga.", facts: () => [['height', `sekitar ${M.BUK.inch} inci`]] },
  stitch: { text: "Jahitan serat melalui lubang yang dibor di sepanjang tepi pelat.", facts: () => [['material', 'fibre']] },
  fringe: { text: "Dahulu seuntai rumbai bulu kasuari menggantung dari tepi bawah topeng.", facts: () => [['feathers', 'cassowary']] },
  bird: { text: "Seekor burung fregat bertengger di atas wajah manusia: mungkin totem pahlawan budaya yang ditampilkan wajah itu.", facts: () => [['island', "Mabuiag"]] },
  canvas: { text: `Cat minyak di atas kanvas, ${N.mm[0]} × ${N.mm[1]} mm. Auckland Art Gallery Toi o Tāmaki, hadiah H. E. Partridge, ${N.gift}.`, facts: () => [['painted', `${N.painted}`], ["sang model telah wafat", `${N.died}`]] },
  photo: { text: "Lindauer melukis banyak potret orang Māori-nya dari foto, sering kali setelah sang model wafat.", facts: () => [["tahun setelah wafat", `${N.painted - N.died}`]] },
  figure: { text: "Sosok sebagaimana dilukis: jubah, liontin telinga dari batu hijau, tewhatewha bertatahkan cangkang pāua, dan tā moko lengkap.", facts: () => [['artist', "Gottfried Lindauer"]] },
  sticks: { text: "Rangka: tulang daun pelepah kelapa yang diikat dengan serat menjadi kisi terbuka.", facts: () => [['described', `${M.CHARTS.winkler}, Winkler`]] },
  shells: { text: "Cangkang yang diikat pada rangka menandai pulau-pulau.", facts: () => [['marks', 'islands']] },
  curves: { text: "Tongkat melengkung: gelombang yang membelok saat bertemu sebuah pulau, dirasakan pelaut lewat gerak perahu.", facts: () => [["dibawa di laut", "tidak: dihafalkan"]] },
  swells: { text: "Gelombang samudra: gelombang panjang yang mempertahankan arahnya melintasi laut terbuka dan membelok mengitari pulau.", facts: () => [["dibaca oleh", "sang navigator"]] },
  masi: { text: "Masi, kain kulit kayu Fiji: kulit murbei yang dipukul, disambung dengan pasta garut, dan dilukis.", facts: () => [['year', `${F.year}`]] },
  mats: { text: "Tikar halus dari daun pandan: seperti masi, harta kaum perempuan, diberikan sebagai pertukaran.", facts: s => [['laid', `${Math.round(5 * M.layU(M.U(s, 'fiji')))} dari 5`]] },
  women: { text: "Para penyaji: perempuan dalam arak-arakan, berbusana dan berminyak wangi, diiringi nyanyian.", facts: () => [['date', F.day]] },
  guest: { text: `Tamu kehormatan: Ratu Elizabeth II, dalam kunjungan ${F.days} hari sejak ${F.day}. Fiji adalah koloni Inggris dari ${F.colony[0]} sampai ${F.colony[1]}.`, facts: () => [['visit', `${F.days} days`]] },
  basalt: { text: `Tiang basal, prisma alami, disusun dalam lapisan bergantian. Dinding Nandauwas menjulang sekitar ${MD.wallM} m.`, facts: s => [['course', `${Math.min(Math.ceil(M.buildU(M.U(s, 'madol')) * MD.courses), MD.courses)} of ${MD.courses}`], ['quarried', `lebih dari ${MD.km} km jauhnya`]] },
  coral: { text: "Puing karang mengisi inti dinding dan meninggikan pulau-pulau kecil dari terumbu. Tidak dipakai mortar.", facts: () => [['mortar', 'none']] },
  tomb: { text: "Makam pusat Nandauwas, tempat persemayaman raja, beratap tiang basal.", facts: () => [['islet', "Nandauwas"]] },
  walker: { text: `Sebuah moai “berjalan”: digoyang ke kiri dan kanan dengan tali, tiap goyangan satu langkah. Lipo dan Hunt memindahkan replika ${MO.replicaT} ton sejauh ${MO.m} m dalam ${MO.min} menit dengan ${MO.crew} orang.`, facts: () => [['crew', `${MO.crew} people`], ['speed', `${MO.m} m dalam ${MO.min} menit`]] },
  ahu: { text: "Ahu: panggung batu di pantai. Moai-nya berdiri membelakangi laut, menghadap masyarakat.", facts: () => [["moai di pulau", `about ${MO.count}`]] },
  sea: { text: "Laut di belakang ahu.", facts: () => [["wajah moai", 'inland']] },
  house: { text: "Rumah pameran, dibangun untuk upacara; saat penyingkapan tirainya diangkat.", facts: s => [['stage', M.malStage(M.U(s, 'malagan'))]] },
  malagan: { text: "Ukiran malagan: sosok-sosok tembus pandang, dicat, bermata cangkang, dibuat untuk satu upacara.", facts: s => [['stage', M.malStage(M.U(s, 'malagan'))]] },
  tatanua: { text: "Topeng tatanua dari kayu, serat, dan cangkang, jambulnya dicukur di satu sisi seperti dalam perkabungan, ditarikan di hadapan pameran.", facts: () => [["dikenakan oleh", "seorang penari"]] },
};
