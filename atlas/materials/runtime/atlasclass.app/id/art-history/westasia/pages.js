// The chapter, page by page: text on the left (each required work as a plate, our drawing of it, with the CED caption),
// and for the figure on the right the camera, the one lit thing and what is shown. Numbers come from model.js; works,
// dates and media from works.js (the CED's own captions).
import * as M from './model.js';
import { ST } from './world.js';
import { work } from '../works.js';
import { plate } from '../plates.js';

const red = t => `<span style="color:var(--red)">${t}</span>`;
const blue = t => `<span style="color:var(--blue)">${t}</span>`;
const B = M.BASIN, C = M.CARPET, K = M.KAABA, J = M.JOWO, G = M.GAYU, P = M.PETRA, BA = M.BAMIYAN, D = M.DOME, F = M.FOLIO, S = M.STAGES;
const mil = n => `${Math.round(n / 1e6)} million`;

export const PAGES = [
  {
    kicker: "Unit 7", title: "Asia Barat dan Tengah", sub: "500 SM–1980 M",
    body: `
      <p class="lede">Wilayah dari Semenanjung Arab dan Levant melalui Anatolia dan Iran sampai Afghanistan dan Tibet adalah jantung Jalur Sutra, rute yang menghubungkan dunia Yunani-Romawi dengan India dan Tiongkok. Sebelas karya wajib unit ini membawa gagasan dan bentuk di sepanjang rute-rute itu: arsitektur Helenistik yang dipahat ke tebing di Yordania, patung Buddha di sebuah lembah Afghanistan, lanskap Tiongkok dalam buku Persia.</p>
      <p>Kebanyakan dibuat untuk sebuah agama, pelindung, atau tempat ziarah. Dua tradisi menyatukan seni religius kawasan ini: <b>Buddhisme</b>, yang bermula di Asia Selatan pada abad ke-6 SM, dan <b>Islam</b>, yang bermula di Asia Barat pada abad ke-7 M. Seni religius Islam memakai kaligrafi, ornamen geometris dan tumbuhan, tanpa sosok; istana-istana Islam menghasilkan banyak seni figuratif, dalam buku, logam, dan tekstil. Seni Buddha pada intinya figuratif.</p>
      <p>Gambar ini memutar waktu dari ${M.fmtYear(M.MAP.from)} sampai ${M.fmtYear(M.MAP.to)}: tiap karya muncul, ${red('red')}, di lokasinya saat waktu mencapai tanggalnya.</p>
      <table class="data">
        <tr><th>topik</th><th></th><th>karya</th></tr>
        <tr><td>7.1</td><td>Bahan, proses, dan teknik</td><td>188, 189, 191</td></tr>
        <tr><td>7.2</td><td>Tujuan dan khalayak</td><td>183, 184, 186, 190</td></tr>
        <tr><td>7.3</td><td>Interaksi dalam dan antarbudaya</td><td>181, 182, 185, 187</td></tr>
      </table>
      <p>Bentuk seni yang disorot CED adalah keramik, logam, tekstil, lukisan, dan kaligrafi. Unit 7 kira-kira ${M.UNIT.share} dari bagian pilihan ganda.</p>`,
    cam: { target: [ST.map + 0.8, 0, 0.5], az: 0, el: 62, dist: 86 }, lit: 'w183', look: {}, scene: 'map',
    fig: "Sebelas karya di Jalur Sutra",
  },
  {
    kicker: '7.1', title: "Baptistère de St. Louis", sub: "baskom Mamluk yang membaptis raja-raja Prancis",
    body: `
      ${plate(188)}
      <p class="lede">Baskom lebar dari kuningan yang dipalu, setinggi sekitar ${B.h} cm dan selebar ${B.d} cm, dibuat di Mesir atau Suriah masa Mamluk sekitar 1320–1340 dan ditutupi di dalam dan luar dengan sosok-sosok tatahan perak dan emas.</p>
      <p><b>Tatahan</b> (inlay) adalah tekniknya: sang pandai logam membentuk baskom dari selembar kuningan, menoreh rancangan pada permukaannya, memalu perak dan emas ke dalam torehan, mengukir detail pada logam mulia, dan mengisi latarnya dengan pasta hitam agar sosok-sosoknya menonjol. Di luar, sebuah <b>fris</b> berisi ${B.onFoot} sosok berjalan kaki (pemburu, pelayan, pejabat istana Mamluk) diselingi ${B.roundels} <b>roundel</b>, masing-masing dengan seorang penunggang kuda; pita hewan berlari ada di atas dan bawahnya, dan ikan serta makhluk air mengisi bagian dasar di dalam. Pembuatnya, <b>Muhammad ibn al-Zain</b>, menandatanganinya ${B.signed} kali, kebanggaan yang tak lazim bagi seorang pandai logam.</p>
      <p>Tak ada prasasti yang menyebut pelindungnya, dan para sarjana masih berselisih tentang siapa sosok-sosok itu dan untuk siapa baskom ini dibuat: seorang emir Mamluk, seorang sultan, atau pembeli Eropa. Pada sekitar 1440 baskom ini berada di perbendaharaan Sainte-Chapelle di Vincennes, dekat Paris. Baskom ini dipakai untuk membaptis calon <b>Louis XIII</b> pada ${B.louis13}, dan untuk terakhir kalinya pada ${B.last}. Namanya adalah legenda kemudian: Louis IX, Saint Louis, wafat pada ${B.saintDied}, beberapa dekade sebelum baskom ini dibuat.</p>
      <p>Dalam ujian: logam Islam, yang banyak dianggap sebagai salah satu seni hias terbaik dunia abad pertengahan; citra figuratif pada benda sekuler; dan karya yang fungsinya berubah saat berpindah dari satu budaya ke budaya lain.</p>
      <p>Gambar ini memutar baskom: ${red('red')} fris sosok, ${blue('blue')} roundel; di sampingnya, sepotong perak dipalu ke dalam torehan pada kuningan.</p>`,
    cam: { target: [ST.basin + 1.3, 0.8, 0], az: 0, el: 24, dist: 16 }, lit: 'frieze', look: {}, scene: 'basin',
    fig: "Perak dipalu ke dalam kuningan",
  },
  {
    kicker: '7.1', title: "Bahram Gur Melawan Karg", sub: "folio dari Shahnama Il-Khan yang Agung",
    body: `
      ${plate(189)}
      <p class="lede"><i>Shahnama</i> (Kitab Raja-Raja), epos Firdausi tentang raja-raja Iran sebelum Islam, rampung pada ${G.poem}. Sekitar tiga abad kemudian para penguasa Mongol Iran, <b>Ilkhan</b>, menyalin dan melukisnya dalam skala besar di istana mereka di Tabriz pada 1330-an; ${M.BAHRAM.survive} lukisannya bertahan, tersebar sejak naskah itu dipisah-pisah pada awal abad ke-20.</p>
      <p>Bahram Gur adalah raja Sasaniyah yang nyata (${M.BAHRAM.reign[0]}–${M.BAHRAM.reign[1]}), dikenang sebagai pemburu. Dalam puisi itu raja India memintanya membebaskan negeri dari <b>karg</b>, monster: Bahram melemahkannya dengan panah dan memenggal kepalanya dengan pedang. Di sini karg adalah serigala bertanduk.</p>
      <p>Lukisan ini memenuhi lebar halaman, dengan syair dalam enam kolom di atas dan bawahnya. Sang pahlawan terlalu besar untuk bingkainya: tepi atas memotongnya. Kepala karg, meneteskan darah, ada dekat dengan kita di tengah, dan tubuhnya yang panjang menarik mata ke kiri; tetapi sebuah lintasan membawa mata kembali ke sang pahlawan, naik melalui tanduk karg, di sepanjang dahan pohon yang melengkung, ke Bahram, dan turun melalui tatapannya dan kudanya. Pohon-pohon berbonggol, bentuk yang saling menumpuk, dan sapuan kuas cepat berasal dari lukisan lanskap <b>Tiongkok</b>, yang dikenal di Tabriz lewat gulungan dan keramik impor: kekaisaran Mongol menyatukan Iran dan Tiongkok.</p>
      <p>Maknanya bagi istana Mongol: raja yang adil mengalahkan kekacauan, teladan bagi dinasti asing yang kini memerintah Iran dan mengklaim pahlawan-pahlawannya. Tinta, cat air buram, emas, dan perak di atas kertas: benda mewah untuk khalayak istana yang privat, tempat lukisan figuratif berada di rumahnya.</p>
      <p>Gambar ini: ${red('red')} lintasan yang ditempuh mata mengelilingi sang pahlawan, ${blue('blue')} karg.</p>`,
    cam: { target: [ST.bahram, 2.1, 0], az: 0, el: 4, dist: 13 }, lit: 'circuit', look: {}, scene: 'bahram',
    fig: "Lintasan mengelilingi sang pahlawan",
  },
  {
    kicker: '7.1', title: "Karpet Ardabil", sub: "karpet Safawi untuk makam suatu dinasti",
    body: `
      ${plate(191)}
      <p class="lede">Salah satu dari sepasang karpet yang ditenun untuk makam Syekh Safi al-Din di Ardabil, di barat laut Iran, tempat dimakamkannya leluhur para syah <b>Safawi</b>. Syah Tahmasp memesannya saat memperluas makam; sebuah panel di salah satu ujung memuat tanggalnya, ${C.ah} H (1539–40), dan nama pemimpin pengerjaannya, <b>Maqsud dari Kashan</b>.</p>
      <p>Panjangnya sekitar ${(C.l / 100).toFixed(1)} m dan lebarnya ${(C.w / 100).toFixed(1)} m. Dasarnya (lusi dan pakan) adalah sutra putih; bulunya wol dalam ${C.colours} warna, disimpul dengan <b>simpul asimetris</b>, rata-rata ${C.perIn2} per inci persegi, sekitar ${mil(M.knotsTotal)} seluruhnya. Kerapatan itulah yang memungkinkan detailnya yang halus.</p>
      <p>Rancangannya: <b>medalion</b> pusat keemasan, bentuk matahari terbit yang dikelilingi ${C.pendants} gantungan lonjong, pada medan biru tua dengan dua lapis sulur tumbuhan berpilin; medalion seperempat di sudut-sudut; dan pada sumbu panjang dua <b>lampu gantung</b>, yang satu lebih besar daripada yang lain. Lampu adalah citra cahaya ilahi (dan klaim Safawi sebagai keturunan Nabi). Mengapa dua ukuran? Satu bacaan: dilihat dari ujung dengan lampu yang lebih kecil, keduanya tampak sama besar. Yang lain meragukan perspektif semacam itu dimaksudkan. Prasastinya adalah bait dari penyair Hafiz: “Selain ambang pintumu, tak ada tempat berlindung bagiku di seluruh dunia. Selain pintu ini, tak ada tempat berbaring bagi kepalaku” (terjemahan V&A).</p>
      <p>Makam itu menjual karpet-karpet tersebut pada 1888; Victoria and Albert Museum membeli yang ini pada ${C.bought}, sebagian dilengkapi dari yang lain, yang kini berada di Los Angeles. Dalam ujian: tekstil sebagai seni dagang besar kawasan ini, bengkel istana, dan karpet yang dibuat untuk tempat suci.</p>
      <p>Gambar ini menenunnya baris demi baris: ${red('red')} medalion dan gantungannya, ${blue('blue')} kedua lampu dan garis pandang ke arahnya dari ujung dekat.</p>`,
    cam: { target: [ST.ardabil, 0, 0.8], az: 0, el: 52, dist: 15 }, lit: 'medallion', look: {}, scene: 'ardabil',
    fig: "Disimpul baris demi baris",
  },
  {
    kicker: '7.2', title: "Ka’bah", sub: "tempat paling suci dalam Islam",
    body: `
      ${plate(183)}
      <p class="lede">Di pusat Masjidil Haram di Mekah berdiri Kakbah (“kubus”): bangunan batu granit, tingginya sekitar ${K.h[0]}–${K.h[1]} m (angka yang diterbitkan beragam), dengan sisi-sisi sekitar ${K.w} dan ${K.d} m. Umat Islam di mana pun salat menghadapnya: arahnya adalah <b>kiblat</b>.</p>
      <p>Ia lebih tua daripada Islam. Tradisi Islam menyatakan Ibrahim dan putranya Ismail yang membangunnya; sebelum Islam ia adalah tempat suci banyak dewa, dengan berhala di dalam dan di sekitarnya. Ketika Muhammad merebut Mekah pada ${K.conquest} ia menyingkirkan berhala-berhala itu dan mengabdikannya kembali kepada Tuhan Yang Esa; CED menanggalkan pengabdian kembali itu pada 631–632. Sejak itu ia diperbaiki dan dibangun ulang berkali-kali: setelah banjir meruntuhkan dindingnya pada 1626 ia dibangun ulang dengan granit. <b>Hajar Aswad</b> dipasang di sudut timurnya.</p>
      <p>Ia ditutupi <b>kiswa</b>, kain sutra hitam yang diganti setiap tahun, dengan pita (<b>hizam</b>) berisi ayat Al-Qur’an yang disulam dengan benang berlapis emas sekitar dua pertiga dari bawah. Tak ada gambar: hanya bentuk, kain, dan kata-kata.</p>
      <p>Kakbah adalah tujuan <b>haji</b>, ziarah ke Mekah yang seharusnya dilakukan setiap Muslim yang mampu sekali seumur hidup. Intinya adalah <b>tawaf</b>: peziarah berjalan ${K.circuits} kali mengelilingi Kakbah, berlawanan arah jarum jam, dimulai dari sudut Hajar Aswad. Dalam ujian: ziarah sebagai tujuan arsitektur, kiblat, dan monumen yang fungsi dan maknanya berubah sementara bentuknya tetap.</p>
      <p>Gambar ini: ${red('red')} hizam dan sudut Hajar Aswad; ${blue('blue')} para peziarah tawaf, berjalan ${K.circuits} putaran.</p>`,
    cam: { target: [ST.kaaba, 0.9, 0], az: 100, el: 30, dist: 19 }, lit: 'hizam', look: {}, scene: 'kaaba',
    fig: "Tujuh putaran, berlawanan arah jarum jam",
  },
  {
    kicker: '7.2', title: "Jowo Rinpoche", sub: "citra paling suci di Tibet",
    body: `
      ${plate(184)}
      <p class="lede">Jowo Rinpoche (“tuan berharga”) adalah patung Buddha Sakyamuni duduk, berlapis emas dan permata, di Kuil Jokhang di Lhasa. Tradisi mengatakan putri Dinasti Tang, Wencheng, membawanya dari Tiongkok sebagai bagian dari mas kawinnya ketika ia menikah dengan raja Tibet Songtsen Gampo; CED menanggalkan kedatangannya pada ${J.brought}.</p>
      <p>Patung ini diyakini menampilkan Buddha pada usia sekitar dua belas tahun, dan tradisi menyatakan patung ini dibuat semasa hidupnya, atas permintaannya sendiri, sebagai rupa dirinya: itulah sebabnya ia begitu dimuliakan. Kuil Songtsen Gampo mulai dibangun sekitar ${J.temple}, dengan perajin Nepal; patung dipindahkan ke sana dari kuil Lhasa lain, Ramoche, setelah sang raja wafat. Rupanya berubah karena kebaktian: pada ${J.crowned} sang pembaru <b>Tsongkhapa</b> mempersembahkan mahkota, dan para peziarah sejak itu menambahkan permata, jubah, dan persembahan. Inilah dasar catatan CED bahwa seni Buddha adalah <b>budaya ikonik</b>: citra dipanggil dan dimuliakan, hadir di tempat suci.</p>
      <p>Peziarah datang dari seluruh Tibet. Mereka berjalan mengelilingi patung <b>searah jarum jam</b>, dalam tiga putaran: <b>Nangkhor</b> di dalam kuil, <b>Barkhor</b> di sekeliling kuil (sekitar ${J.barkhorKm} km, sekaligus jalan pasar Lhasa), dan <b>Lingkhor</b> di sekeliling kota tua, sebagian dari mereka bersujud pada setiap langkah.</p>
      <p>Dalam ujian: ziarah dalam Buddhisme seperti dalam Islam, karya yang pelindung dan khalayaknya adalah generasi demi generasi umat beriman, dan yang maknanya datang dari kisah dan penggunaannya sama seperti dari bentuknya.</p>
      <p>Gambar ini: ${red('red')} Jowo di kapelnya; ${blue('blue')} para peziarah pada tiga putaran, searah jarum jam (lingkarannya skematis, tidak sesuai skala).</p>`,
    cam: { target: [ST.jowo, 0.9, 0.3], az: 0, el: 36, dist: 18 }, lit: 'jowo', look: {}, scene: 'jowo',
    fig: "Tiga putaran, searah jarum jam",
  },
  {
    kicker: '7.2', title: "Masjid Agung Isfahan", sub: "masjid jami yang dibangun selama seribu tahun",
    body: `
      ${plate(186)}
      <p class="lede">Masjid Jami, masjid Jumat (jamaah) Isfahan, mulai dibangun sekitar ${M.MOSQUE.first} dan diubah oleh hampir setiap dinasti yang memerintah Iran sesudahnya. Denahnya adalah catatan perubahan-perubahan itu.</p>
      <ul>
        <li><b>${S[0].when}</b>: masjid <b>hipostil</b>, halaman yang dikelilingi aula tiang bata, sedalam ${M.BAYS.qibla} petak di sisi kiblat (sisi yang menghadap Mekah), ${M.BAYS.back} di seberangnya, ${M.BAYS.side} di sisi-sisinya.</li>
        <li><b>${S[1].when}</b>: di bawah <b>Saljuk</b>, yang menjadikan Isfahan ibu kota mereka, wazir Nizam al-Mulk mengganti tiang-tiang di depan <b>mihrab</b> dengan kubah bata besar, kubah batu terbesar di dunia Islam pada saat itu; pada ${S[2].when} saingannya Taj al-Mulk membangun kubah kedua di utara.</li>
        <li><b>Awal abad ke-12</b>, setelah kebakaran pada ${M.MOSQUE.fire}: empat <b>iwan</b>, aula berkubah yang terbuka ke halaman, satu di tengah setiap sisi, yang terbesar mengarah ke kubah mihrab. <b>Denah empat iwan</b> ini menjadi denah masjid standar di Iran dan sekitarnya.</li>
        <li><b>${M.MOSQUE.mihrab}</b>: mihrab stuko ukir untuk penguasa Ilkhan Uljaytu; sejak abad ke-15, ubin berglasir yang kini menutupi fasad halaman; pada abad ke-17, menara <b>Safawi</b> di samping iwan selatan.</li>
      </ul>
      <p>Iwan dan kubah dilapisi <b>muqarnas</b>, tingkatan relung kecil; permukaannya memuat kaligrafi, ornamen geometris dan tumbuhan, tanpa sosok. Setiap masjid memiliki <b>dinding kiblat</b> dengan mihrabnya, relung yang menandai arah salat; masjid jami menambahkan <b>mimbar</b>, menara, dan halaman untuk jamaah yang berkumpul pada hari Jumat. Dalam ujian: ubin dan bata Persia, denah empat iwan, serta kesinambungan dan perubahan dalam satu bangunan.</p>
      <p>Gambar ini membangun denah bertahap: ${blue('blue')} tiang-tiang hipostil, ${red('red')} empat iwan yang menggantikan sebagian di antaranya.</p>`,
    cam: { target: [ST.isfahan, 0.5, -0.3], az: 18, el: 46, dist: 26 }, lit: 'iwans', look: {}, scene: 'isfahan',
    fig: "Denah yang dibangun selama berabad-abad",
  },
  {
    kicker: '7.2', title: "Istana Gayumars", sub: "Sultan Muhammad, dari Shahnama Syah Tahmasp",
    body: `
      ${plate(190)}
      <p class="lede">Lukisan dari salinan <i>Shahnama</i> paling mewah yang pernah dibuat, dimulai di Tabriz pada 1520-an di bawah syah Safawi pertama, Ismail I, dan diselesaikan untuk putranya yang masih muda <b>Syah Tahmasp</b>, dengan ${G.paintings} lukisan oleh seniman istana terbaik. Lukisan ini, yang dinisbahkan kepada <b>Sultan Muhammad</b>, boleh dibilang yang paling megah di antaranya.</p>
      <p>Gayumars adalah raja pertama dalam puisi itu. Ia memerintah dari pegunungan selama ${G.reign} tahun atas dunia tempat orang mengenakan kulit macan tutul dan hewan liar jinak. Di sini ia duduk di singgasana batu di puncak halaman, istananya mengelilinginya; ia memandang putranya Siyamak, dan di seberang Siyamak berdiri malaikat <b>Surush</b>, yang datang memperingatkannya bahwa Ahriman yang jahat merencanakan sesuatu terhadap putranya. Ketiganya membentuk segitiga, dan di dalamnya terletak duka kisah ini.</p>
      <p>Gayanya menyatukan dua aliran: keanggunan <b>Herat</b> yang terkendali, ibu kota Timuriyah, dan lukisan <b>Tabriz</b> yang lebih berani dan fantastis. Semuanya detail: bulu, air yang memercik, batu-batu yang berubah dari biru ke hijau, puluhan wajah manusia dan hewan tersembunyi dalam batu. Sosok-sosok itu hidup dalam <b>ruang miring dan dangkal</b> yang dijelaskan CED, naik di sepanjang halaman, dan lanskap serta langit emas tumpah melewati bingkai bergaris ke tepi di tiga sisi.</p>
      <p>Bacaannya telah berubah: kesarjanaan lama menyebut sosok yang berdiri itu Hushang, cucu Gayumars; Aga Khan Museum, pemilik halaman ini, membacanya sebagai Surush. Naskah itu dihadiahkan kepada sultan Utsmaniyah Selim II pada ${G.gift}, hadiah diplomatik; ia dipisah-pisah pada abad ke-20. Dalam ujian: patronase kerajaan, buku untuk seorang raja yang mengajarkan kerajaan, dan lukisan Persia, yang membentuk seni Utsmaniyah dan Mughal.</p>
      <p>Gambar ini: ${red('red')} segitiga ketiga sosok; ${blue('blue')} lukisan yang menerobos bingkainya.</p>`,
    cam: { target: [ST.gayumars, 2.2, 0], az: 0, el: 4, dist: 13 }, lit: 'triangle', look: {}, scene: 'gayumars',
    fig: "Sebuah segitiga, dan bingkai yang terobos",
  },
  {
    kicker: '7.3', title: "Petra: Perbendaharaan dan Kuil Agung", sub: "arsitektur Helenistik yang dipahat ke tebing",
    body: `
      ${plate(181)}
      <p class="lede">Petra, di Yordania selatan, adalah ibu kota <b>bangsa Nabatea</b>, bangsa Arab yang menjadi kaya lewat perdagangan kafilah dupa dan rempah. Monumennya tidak dibangun melainkan <b>dipahat dari batu</b>: tebing batu pasir itu sendiri.</p>
      <p><b>Perbendaharaan</b> (al-Khazneh), awal abad ke-1 M, adalah fasad selebar sekitar ${P.w} m dan setinggi hampir ${Math.round(P.h / 10) * 10} m di ujung ngarai sempit (Siq) yang menuju kota. Dua lantainya adalah katalog bentuk <b>Helenistik</b>, mengingatkan pada arsitektur Aleksandria: serambi kolom Korintus dengan pedimen, dan di atasnya, <b>tholos</b> bulat di antara dua belahan <b>pedimen patah</b>, dengan sosok dewa dan Amazon dalam relief. Di belakangnya hanya ada ruang polos: kemungkinan itu makam kerajaan, mungkin milik Raja Aretas IV. Namanya berasal dari legenda kemudian bahwa harta disembunyikan dalam guci di puncaknya, yang sebenarnya batu padat.</p>
      <p><b>Kuil Agung</b>, dari periode yang sama, dibangun, tidak dipahat: kompleks teras dan barisan kolom dengan kapital berkepala gajah, dan aula mirip teater di dalamnya. Apakah itu kuil atau balai dewan masih diperdebatkan. Roma mencaplok Nabatea pada ${P.rome} M, dan kota ini terus berlanjut di bawah kekuasaan Romawi.</p>
      <p>Dalam ujian: alih budaya yang menjadi pokok unit ini, bentuk Yunani dan Romawi yang diambil bangsa Arab di persimpangan perdagangan, dan disesuaikan dengan makam dan dewa mereka sendiri.</p>
      <p>Gambar ini membebaskan fasad dari batu: ${red('red')} bentuk-bentuk Helenistiknya, ${blue('blue')} guci.</p>`,
    cam: { target: [ST.petra, 3.0, 0.3], az: 12, el: 8, dist: 19 }, lit: 'facade', look: {}, scene: 'petra',
    fig: "Fasad yang dipahat dari tebing",
  },
  {
    kicker: '7.3', title: "Buddha Bamiyan", sub: "dua raksasa di Jalur Sutra, dihancurkan pada 2001",
    body: `
      ${plate(182)}
      <p class="lede">Di sebuah lembah di Hindu Kush, di Jalur Sutra antara Tiongkok dan Barat, para biksu memahat dua patung Buddha berdiri di tebing: yang barat setinggi ${BA.west} m, yang timur ${BA.east} m, masing-masing dalam relungnya sendiri, di antara banyak gua tempat para biksu tinggal dan berdoa.</p>
      <p>Inti patung dipahat dari batu, dan permukaannya diselesaikan dengan <b>plester</b> lalu dicat (dalam CED: “batu pahat dengan plester dan cat polikrom”); relungnya juga dicat. Penanggalan radiokarbon dari puing menempatkan Buddha timur pada ${BA.eastC14[0]}–${BA.eastC14[1]} dan Buddha barat pada ${BA.westC14[0]}–${BA.westC14[1]} M. Peziarah Tiongkok <b>Xuanzang</b>, yang melintas pada ${BA.xuanzang}, melihatnya dihiasi emas dan permata. Gayanya berasal dari seni <b>Gandhara</b>, perpaduan bentuk Buddha India dan Yunani-Romawi di wilayah itu, dengan unsur India Gupta dan Sasaniyah pada lukisannya.</p>
      <p>Patung-patung ini dibuat untuk para biksu serta para peziarah dan pedagang di jalur itu, citra Buddha dalam skala yang melampaui manusia. Pada Maret ${BA.destroyed}, Taliban menghancurkan keduanya dan menyebutnya berhala, meski diprotes dari seluruh dunia, termasuk negara-negara Muslim. Relung kosongnya masih ada; bagaimana atau apakah patung akan dibangun kembali masih diperdebatkan.</p>
      <p>Dalam ujian: seni figuratif Buddha yang menyebar dari India ke seluruh Asia Tengah, dan penghancuran sebuah karya sebagai bagian dari sejarah dan penerimaannya.</p>
      <p>Gambar: ${red('red')} Buddha barat, ${blue('blue')} Buddha timur, dengan seseorang sebagai pembanding ukuran; lalu relung kosong, sejak ${BA.destroyed}.</p>`,
    cam: { target: [ST.bamiyan, 2.3, 0.5], az: 0, el: 6, dist: 21 }, lit: 'west', look: {}, scene: 'bamiyan',
    fig: "Dua Buddha dan relungnya",
  },
  {
    kicker: '7.3', title: "Kubah Batu", sub: "monumen besar Islam yang paling awal",
    body: `
      ${plate(185)}
      <p class="lede">Dibangun oleh khalifah Umayyah <b>Abd al-Malik</b> pada 691–692 di atas singkapan batu besar di Bukit Bait Suci (Haram al-Sharif) di Yerusalem, bangunan ini adalah karya arsitektur Islam besar tertua yang masih bertahan. Bangunan ini bukan masjid, melainkan <b>tempat suci</b>.</p>
      <p>Bentuknya dipinjam dari arsitektur Kristen di wilayah itu: segi delapan dengan <b>denah terpusat</b> seperti martirium Bizantium. Kubahnya yang terbuat dari kayu, selebar sekitar ${D.d} m, hampir persis seukuran kubah Gereja Makam Kudus di dekatnya (${D.sepulchre} m). Kubah itu berdiri di atas tambur yang ditopang ${D.drum} penopang (${D.drumPiers} pilar dan ${D.drum - D.drumPiers} kolom), di dalam arkade segi delapan berjumlah ${D.arcade}; di antaranya terdapat dua <b>ambulatorium</b>, lorong yang mengelilingi Batu. Geometri denahnya dapat digambar dari dua persegi yang diputar 45° dalam sebuah lingkaran.</p>
      <p>Di dalam terdapat <b>mosaik</b> bergaya Bizantium dan Sasaniyah, bergambar tumbuhan dan pohon bergaya (sebagian tumbuh dari vas), pola geometris, dan permata, tanpa sosok manusia, serta pita tulisan Kufi, yang paling awal menyatakan Islam dan nabi Muhammad, dan juga menyapa umat Kristen secara langsung: Yesus adalah seorang nabi, Tuhan tidak mempunyai anak. Di luar, mosaiknya diganti pada abad ke-16 oleh sultan Utsmani <b>Suleiman</b> dengan ubin berglasir; kubahnya dilapisi aluminium-perunggu bersepuh emas pada ${D.alloy} dan disepuh ulang pada ${D.gold}.</p>
      <p>Batu itu suci bagi tiga agama: dalam tradisi Yahudi sebagai tempat Bait Suci dan tempat Abraham hampir mengorbankan putranya, dan dalam tradisi Islam sebagai tempat Muhammad naik ke langit dalam Perjalanan Malamnya. Mengapa Abd al-Malik membangunnya masih diperdebatkan: sebagai monumen kemenangan Islam di kota orang Yahudi dan Kristen untuk menyaingi gereja-gerejanya yang indah, atau, seperti klaim sumber-sumber yang memusuhinya, untuk menarik peziarah dari Mekah yang saat itu dikuasai khalifah saingan. Dalam ujian: monumen yang mengambil alih bentuk budaya yang lebih tua untuk menyatakan sesuatu yang baru.</p>
      <p>Gambar menggambar denahnya, menegakkannya, dan menurunkan kubah ke atasnya: ${red('red')} geometri dan kubah, ${blue('blue')} dua ambulatorium.</p>`,
    cam: { target: [ST.dome, 1.2, 0], az: 0, el: 38, dist: 19 }, lit: 'dome', look: {}, scene: 'dome',
    fig: "Dua persegi, segi delapan, sebuah kubah",
  },
  {
    kicker: '7.3', title: "Folio dari Al-Qur’an", sub: "Tulisan Kufi pada perkamen, Abbasiyah",
    body: `
      ${plate(187)}
      <p class="lede">Al-Qur’an (“bacaan”) adalah kitab suci Islam yang diwahyukan kepada Muhammad dalam bahasa Arab. Salinan awalnya, dari abad ke-8 hingga ke-10, ditulis dengan <b>Kufi</b>, aksara Arab besar yang pertama, di atas perkamen: kitab mewah untuk masjid dan para pelindung yang kaya.</p>
      <p>Kufi mengutamakan goresan dengan ketebalan merata, tegak pendek, dan <b>mendatar</b> panjang pada <b>garis dasar</b> yang lurus, dan dibaca dari kanan ke kiri. Para penulis dapat memanjangkan huruf sepanjang baris (<i>mashq</i>) untuk menyeimbangkan halaman. Halamannya <b>mendatar</b>, lebih lebar daripada tinggi, hanya dengan beberapa baris: dalam contoh Smarthistory, sebuah bifolium yang kini ada di Perpustakaan Morgan, yang diberikan kepada Masjid Agung Damaskus pada ${F.gift}, ${F.lines} baris, dengan blok teks setinggi ${F.block[0]} dan selebar ${F.block[1]} yang lebarnya sama dengan tinggi halaman, setiap huruf berukuran sesuai modul yang ditentukan pena. Vokal ditandai dengan titik merah; judul surah (bab) ditulis dengan emas dalam bingkai, dengan <b>palmet</b> yang menjangkau tepi.</p>
      <p>Jaraknya merata, bukan per kata, sehingga teksnya sulit dibaca oleh orang yang belum menghafalnya: kitab itu melayani pembacaan dari hafalan, dan keindahannya memuliakan firman Tuhan. Seperti kata CED, naskah teks suci dapat memuat kaligrafi, iluminasi, serta hiasan geometris dan tumbuhan, tetapi tidak ada sosok.</p>
      <p>Dalam ujian: kaligrafi sebagai seni Islam yang paling dimuliakan, dan kontrasnya dengan lukisan <i>Shahnama</i> yang figuratif dalam unit ini, sakral dan sekuler. Huruf Kufi juga melingkari Kubah Batu.</p>
      <p>Gambar menulis halaman dari kanan ke kiri, baris demi baris: ${red('red')} goresan mendatar yang panjang, ${blue('blue')} judul surah dalam bingkainya.</p>`,
    cam: { target: [ST.quran, 1.6, 0], az: 0, el: 4, dist: 9.5 }, lit: 'kufic', look: {}, scene: 'quran',
    fig: "Dari kanan ke kiri, pada garis dasar",
  },
];

const workPlate = n => ({ text: `${work(n).title}. ${[work(n).artist, work(n).place, work(n).culture].filter(Boolean).join(', ')}. ${work(n).date}. ${work(n).medium}.`, facts: () => [['date', work(n).date], ['medium', work(n).medium]] });

export const PLATES = {
  ...Object.fromEntries(Object.keys(M.SITE).map(n => [`w${n}`, { ...workPlate(+n), ...(n === '187' ? { text: `${workPlate(187).text} Tempat pembuatannya tidak diketahui; penanda berada di Baghdad, ibu kota Abbasiyah.` } : n === '188' ? { text: `${workPlate(188).text} Dibuat di Mesir atau Suriah masa Mamluk; penanda berada di Damaskus.` } : {}) }])),
  basin: { text: `Baskom: satu lembar kuningan, ditempa menjadi bentuk, tinggi sekitar ${B.h} cm dan lebar ${B.d} cm. Louvre, Paris.`, facts: () => [['height', `sekitar ${B.h} cm`], ['diameter', `${B.d} cm`]] },
  frieze: { text: `Friz luar: ${B.onFoot} sosok berjalan kaki, masing-masing berbeda busana dan posenya, di atas latar dedaunan; inlai perak dan emas dengan rincian yang diukir.`, facts: () => [['figures', `${B.onFoot}`], ['signed', `${B.signed} times`]] },
  animals: { text: "Friz hewan berlari, di atas dan di bawah friz utama, diselingi medali kecil berlambang.", facts: () => [['on', "kedua sisi friz"]] },
  roundels: { text: `${B.roundels} medali bulat: masing-masing seorang penunggang kuda, seorang pemburu dengan tombak, seorang pemain polo, seorang pemanah, seorang penunggang yang menombak naga.`, facts: () => [['roundels', `${B.roundels}`]] },
  inlay: { text: "Inlai: desain dipahat ke dalam kuningan, perak dan emas ditempa ke dalam pahatan lalu diukir, dan pasta hitam mengisi latar sebagai kontras.", facts: () => [['metals', "kuningan, perak, emas"]] },
  text: { text: "Teks: bait-bait Firdawsi, ditulis dalam enam kolom di atas dan di bawah lukisan.", facts: () => [['folio', `${M.BAHRAM.h} × ${M.BAHRAM.w} cm`]] },
  karg: { text: "Karg, di sini serigala bertanduk: kepalanya dekat dengan kita di tengah, tubuhnya membentang ke kiri.", facts: () => [["dalam syair", "dipanah, dipenggal dengan pedang"]] },
  hero: { text: `Bahram Gur menunggang kuda, bermahkota dan bersenjata, terlalu besar untuk bingkai: seorang raja Sasaniyah (${M.BAHRAM.reign[0]}–${M.BAHRAM.reign[1]}) sebagai teladan pemerintahan yang adil.`, facts: () => [['reigned', `${M.BAHRAM.reign[0]}–${M.BAHRAM.reign[1]}`]] },
  tree: { text: "Pohon berbonggol yang rantingnya melengkung di atas adegan: salah satu motif yang diambil dari lukisan pemandangan Tiongkok.", facts: () => [['source', "gulungan dan keramik Tiongkok"]] },
  circuit: { text: "Lintasan: naik di sepanjang tanduk karg, menyusuri ranting ke Bahram Gur, lalu turun melalui tatapannya dan kudanya kembali ke karg.", facts: s => [["mata telah berjalan", `${Math.round(100 * Math.min(Math.max((M.U(s, 'bahram') - 0.05) / 0.75, 0), 1))}% dari putaran`]] },
  medallion: { text: `Medali tengah, pancaran matahari (shamsa), dengan ${C.pendants} gantungan lonjong; medali seperempat mengulanginya di sudut-sudut.`, facts: () => [['pendants', `${C.pendants}`]] },
  border: { text: "Bingkai utama: kartus yang dipisahkan roset besar, di antara dua bingkai sempit bermotif meander.", facts: () => [['borders', '3']] },
  field: { text: "Bidang dasar: biru tua, ditutupi dua lapis sulur tumbuhan berputar, satu lebih halus daripada yang lain, dengan bunga pada setiap belokannya.", facts: () => [["warna-warna pada bulu karpet", `${C.colours}`]] },
  inscription: { text: `Panel prasasti di salah satu ujung: bait Hafiz, lalu “karya hamba ambang pintu Maqsud dari Kashan pada tahun ${C.ah}” (terjemahan V&A).`, facts: () => [['date', `${C.ah} H (1539–40)`]] },
  lamps: { text: "Dua lampu gantung, satu lebih besar daripada yang lain: citra cahaya ilahi. Dari ujung dengan lampu yang lebih kecil, keduanya mungkin tampak sama besar.", facts: () => [['lamps', "2, dengan ukuran berbeda"]] },
  sight: { text: "Dilihat dari ujung: lampu yang lebih dekat lebih kecil, sehingga garis pandangnya terbuka kira-kira selebar garis pandang lampu yang lebih jauh dan lebih besar (skema).", facts: () => [['reading', 'debated']] },
  kaaba: { text: `Kakbah: batu granit, denah sekitar ${K.w} × ${K.d} m dan tinggi ${K.h[0]}–${K.h[1]} m, dalam kiswah dari sutra hitam.`, facts: () => [['kiswa', "diganti setiap tahun"]] },
  hizam: { text: "Hizam: pita ayat Al-Qur’an yang disulam dengan benang berlapis emas, sekitar dua pertiga ke atas kiswah.", facts: () => [['height', "sekitar dua pertiga ke atas"]] },
  stone: { text: "Batu Hitam, dipasang di sudut timur dalam bingkai perak. Setiap putaran tawaf dimulai dan berakhir di sini.", facts: () => [['corner', 'eastern']] },
  tawaf: { text: `Tawaf: ${K.circuits} putaran mengelilingi Kakbah, berlawanan arah jarum jam, dimulai dari Batu Hitam.`, facts: s => [['circuit', `${M.circuitOf(M.U(s, 'kaaba'))} of ${K.circuits}`], ['direction', 'counterclockwise']] },
  jowo: { text: `Jowo Rinpoche: Buddha Shakyamuni duduk, bersepuh emas dan bertatahkan permata; menurut tradisi dibawa ke Tibet pada ${J.brought}; dimahkotai oleh Tsongkhapa pada ${J.crowned}.`, facts: () => [['arrived', `${J.brought}`], ['crowned', `${J.crowned}`]] },
  chapel: { text: "Kapel Jowo, di jantung Jokhang, tempat para peziarah berbaris melewati patung untuk mempersembahkan sesaji.", facts: () => [['in', "Jokhang, Lhasa"]] },
  temple: { text: `Jokhang, mulai dibangun sekitar ${J.temple} oleh Songtsen Gampo bersama para pengrajin Nepal: kuil paling suci di Tibet.`, facts: () => [['begun', `about ${J.temple}`]] },
  ring0: { text: "Nangkhor: lintasan di dalam kuil, melewati kapel-kapel dan roda doanya.", facts: () => [['direction', 'clockwise']] },
  ring1: { text: `Barkhor: lintasan mengelilingi kuil, sekitar ${J.barkhorKm} km, sekaligus jalan pasar Lhasa.`, facts: () => [['length', `sekitar ${J.barkhorKm} km`], ['direction', 'clockwise']] },
  ring2: { text: "Lingkhor: lintasan luar yang mengelilingi kota tua Lhasa.", facts: () => [['direction', 'clockwise']] },
  hypostyle: { text: `Aula bertiang banyak (${S[0].when}): aula-aula berpilar bata mengelilingi halaman, dalam ${M.BAYS.qibla} bentang di sisi kiblat, ${M.BAYS.back} di seberangnya, ${M.BAYS.side} di sisi-sisinya.`, facts: () => [['built', `${S[0].when}`]] },
  domes: { text: `Kubah-kubah Seljuk: kubah Nizam al-Mulk di atas mihrab (${S[1].when}), saat itu kubah batu terbesar di dunia Islam, dan kubah Taj al-Mulk di utara (${S[2].when}).`, facts: () => [["kubah selatan", S[1].when], ["kubah utara", S[2].when]] },
  iwans: { text: "Empat iwan, aula berlengkung yang terbuka ke halaman, satu di setiap sisi; yang terbesar, di sisi kiblat, menuju kubah mihrab. Dilapisi muqarnas.", facts: s => [['stage', S[Math.max(M.stageOf(M.U(s, 'isfahan')), 0)].name]] },
  minarets: { text: "Menara-menara Safawi yang mengapit iwan selatan, abad ke-17; ubin berglasir telah menutupi fasad halaman sejak abad ke-15.", facts: () => [['dynasty', "Safawiyah"]] },
  qibla: { text: "Kiblat: arah Mekah. Dinding kiblat memuat mihrab, relung kosong yang menandai arah salat.", facts: () => [['faces', "Mekah"]] },
  frame: { text: "Bingkai bergaris pada lukisan, dan tepi halaman di sekelilingnya.", facts: () => [['page', `${G.h} × ${G.w} cm`]] },
  margin: { text: "Pemandangan dan langit emas melampaui bingkai hingga ke tepi di tiga sisi.", facts: () => [['sides', '3']] },
  triangle: { text: "Gayumars di atas singgasana batunya, putranya Siyamak, dan malaikat Surush, yang memperingatkan tentang rencana jahat Ahriman: sebuah segitiga dari tiga sosok.", facts: () => [['reign', `${G.reign} years`]] },
  court: { text: "Istana: rakyat Gayumars, berpakaian kulit macan tutul, tersebar mengelilingi gunung pada tebing-tebingnya, dengan hewan jinak di antara mereka.", facts: () => [['reign', `${G.reign} years`]] },
  rocks: { text: "Wajah-wajah di batu: puluhan wajah manusia dan hewan tersembunyi di dalam batu, kegemaran khas Tabriz.", facts: () => [['faces', 'scores']] },
  facade: { text: `Fasad Perbendaharaan (Al-Khazneh), dipahat dari tebing: serambi kolom Korintus dan pedimen di bawah, sebuah tholos dalam pedimen patah di atas. Lebar sekitar ${P.w} m.`, facts: s => [["batu yang dipahat habis", `${Math.round(100 * M.cutU(M.U(s, 'petra')))}%`]] },
  urn: { text: "Guci yang memahkotai tholos: batu pasir padat. Legenda bahwa guci itu menyimpan harta firaun memberi nama pada bangunan ini.", facts: () => [['inside', "tidak ada: batu padat"]] },
  west: { text: `Buddha barat, tinggi ${BA.west} m dalam relung setinggi ${BA.nicheW} m: penanggalan radiokarbon ${BA.westC14[0]}–${BA.westC14[1]} M.`, facts: () => [['height', `${BA.west} m`], ['destroyed', `${BA.destroyed}`]] },
  east: { text: `Buddha timur, tinggi ${BA.east} m: penanggalan radiokarbon ${BA.eastC14[0]}–${BA.eastC14[1]} M, yang lebih tua dari keduanya.`, facts: () => [['height', `${BA.east} m`], ['destroyed', `${BA.destroyed}`]] },
  person: { text: `Seseorang, tinggi sekitar ${BA.person} m, sebagai pembanding ukuran.`, facts: () => [['ratio', `Buddha barat sekitar ${Math.round(BA.west / BA.person)} kali lebih tinggi`]] },
  plan: { text: "Geometri denah: dua persegi yang diputar 45° dalam lingkaran menghasilkan segi delapan dinding luar.", facts: () => [['squares', '2'], ['sides', '8']] },
  octagon: { text: `Dinding luar segi delapan dan, di dalamnya, arkade dengan ${D.arcade} penopang (${D.arcadePiers} pilar, ${D.arcade - D.arcadePiers} kolom).`, facts: () => [['arcade', `${D.arcade}`]] },
  rock: { text: "Batu: batu polos yang dilingkupi bangunan, suci dalam tradisi Yahudi dan Islam.", facts: () => [['under', "kubah"]] },
  dome: { text: `Kubah dari kayu, lebar sekitar ${D.d} m di atas tambur dengan ${D.drum} penopang. Dibangun kembali setelah runtuh pada ${D.collapse}; dilapisi aluminium-perunggu bersepuh emas pada ${D.alloy}.`, facts: () => [['diameter', `sekitar ${D.d} m`], ["Makam Kudus", `${D.sepulchre} m`]] },
  ambulatories: { text: "Dua ambulatorium: lingkaran lorong, satu di dalam arkade, satu di luarnya, mengelilingi Batu.", facts: () => [['rings', '2']] },
  block: { text: `Blok teks, tinggi ${F.block[0]} dan lebar ${F.block[1]}, lebarnya sama dengan tinggi halaman: halaman ditata sebelum satu kata pun ditulis.`, facts: () => [['lines', `${F.lines} (contoh Smarthistory)`]] },
  sura: { text: "Judul surah, ditulis dengan emas dalam bingkai sulur emas, dengan palmet yang menjangkau tepi agar pembaca dapat menemukannya.", facts: () => [['ink', 'gold']] },
  kufic: { text: "Aksara Kufi: goresan dengan ketebalan merata, mendatar panjang pada garis dasar yang lurus, tegak pendek, dibaca dari kanan ke kiri; beberapa huruf dipanjangkan (mashq).", facts: s => [['line', `${Math.min(Math.floor(M.penU(M.U(s, 'quran')) * F.lines) + 1, F.lines)} of ${F.lines}`]] },
};
