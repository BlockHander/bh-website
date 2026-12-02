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
    kicker: "Unit 9", title: "Pasifik", sub: "700–1980 CE",
    body: `
      <p class="lede">Lautan Pasifik meliputi satu pertiga permukaan bumi. Lebih daripada ${M.UNIT.islands} pulaunya, kira-kira ${M.UNIT.inhabited} daripadanya berpenghuni, ialah pulau benua, gunung berapi atau atol karang, dan laut itu menghubungkan sekaligus memisahkan bangsa yang tinggal di atasnya.</p>
      <p>Sebelas karya wajib dalam unit ini bermula dari sebuah bandar basalt yang dibina di atas terumbu hingga upacara yang dipersembahkan untuk seorang permaisuri pada 1953. Banyak yang dibuat untuk dipersembahkan, dipakai, dibalut, ditukar atau dimusnahkan: dalam seni Pasifik, <b>perbuatan</b> (tarian, persembahan, pembukaan tirai) sering membawa makna, bukan objek sahaja. Kuasa dan daya hidup, <b>mana</b>, ditunjukkan dan dijaga dengan penutupan dan larangan, <b>tapu</b>.</p>
      <p>Nama tiga wilayah itu berasal dari Eropah: pada 1831 penjelajah Perancis Jules Dumont d’Urville membahagikan lautan itu kepada <b>Mikronesia</b> (“pulau-pulau kecil”), <b>Polinesia</b> (“banyak pulau”) dan <b>Melanesia</b> (“pulau-pulau hitam”). Rajah menjalankan jam dari ${M.MAP.from} hingga ${M.MAP.to} TM pada carta skema: setiap karya muncul, ${red('red')}, di tempatnya pada tahunnya; ${blue('blue')}, segi tiga Polinesia.</p>
      <table class="data">
        <tr><th>topik</th><th></th><th>karya</th></tr>
        <tr><td>9.1</td><td>Bahan, proses dan teknik</td><td>215, 217, 219</td></tr>
        <tr><td>9.2</td><td>Interaksi dalam dan antara budaya</td><td>216, 218, 220, 221, 223</td></tr>
        <tr><td>9.3</td><td>Teori dan tafsiran</td><td>213, 214, 222</td></tr>
      </table>
      <p>Unit 9 ialah kira-kira ${M.UNIT.share} daripada bahagian aneka pilihan.</p>`,
    cam: { target: [ST.map + 0.8, 0, -0.6], az: 0, el: 70, dist: 72 }, lit: 'w213', look: {}, scene: 'map',
    fig: "Sebelas karya di satu lautan",
  },
  {
    kicker: '9.1', title: "‘Ahu ‘ula (jubah bulu)", sub: "jubah ketua daripada bulu merah dan kuning",
    body: `
      ${plate(215)}
      <p class="lede">Di Hawaiʻi, para ketua (<b>aliʻi</b>) memakai jubah dan mantel bulu, <i>ʻahu ʻula</i>, “pakaian merah.” Semakin besar pakaian itu, semakin tinggi pangkat.</p>
      <p>Asasnya ialah jaring gentian daripada tumbuhan <b>olonā</b>, disimpul dalam jaringan halus. Padanya, berbaris-baris, pembuat mengikat berkas kecil bulu supaya bertindih seperti bulu burung: merah daripada <b>ʻiʻiwi</b> dan ʻapapane, kuning daripada <b>ʻōʻō</b> dan mamo. Setiap burung hanya memberi beberapa helai bulu. Penangkap burung memerangkapnya pada dahan yang disapu getah melekit; burung kuning sering dicabut bulunya dan dilepaskan, ʻiʻiwi merah lebih kerap dibunuh. Mantel Kamehameha I mengandungi kira-kira ${n(C.kam)} bulu mamo. Bentuk yang berani, terutamanya bulan sabit, menonjol pada latarnya.</p>
      <p>Kelangkaan bulu dan kerja beribu-ribu jam menjadikan jubah itu pameran kekayaan dan pangkat. Ia lebih daripada pameran: dipakai dalam pertempuran dan upacara, ia melindungi tubuh suci ketua, dan <b>mana</b>-nya mengalir ke dalamnya. Jubah juga hadiah negara. Pada ${C.cook} ketua Kalaniʻōpuʻu menyarungkan mantelnya sendiri kepada Kapten Cook di Teluk Kealakekua; ia dibawa ke England, kemudian ke muzium negara New Zealand, dan pada ${C.back} ia pulang ke Hawaiʻi.</p>
      <p>Dalam peperiksaan: bahan berharga sebagai pameran status, penutupan sebagai perlindungan mana, dan kepakaran pembuatannya. Rajah mengikat bulu pada ${blue("jaring olonā")} baris demi baris dari tepi bawah: ${red('red')} bulu ʻiʻiwi, kertas bagi yang kuning.</p>`,
    cam: { target: [ST.cape, 2.3, 0], az: 0, el: 8, dist: 19 }, lit: 'iiwi', look: {}, scene: 'cape',
    fig: "Bulu diikat pada jaring",
  },
  {
    kicker: '9.1', title: "Dewi", sub: "dewi dari Nukuoro, dikurangkan kepada isi padu geometri yang licin",
    body: `
      ${plate(217)}
      <p class="lede">Nukuoro ialah atol karang di Mikronesia yang penduduknya bertutur dalam bahasa Polinesia: <b>pinggiran Polinesia</b>. Pengukirnya membuat patung kayu dewa, <i>tino aitu</i>, setinggi ${D.cmMin} cm hingga ${D.cmMax} cm, semuanya dengan perkadaran yang hampir sama.</p>
      <p>Bentuknya dikupas kepada yang asas: kepala licin berbentuk telur tanpa wajah, leher panjang, bahu condong, lengan dipegang sedikit jauh dari badan, payudara kecil, lutut sedikit bengkok. Satah dan lengkung bertemu dengan bersih; tiada hiasan permukaan. Di Nukuoro dewa-dewa tinggal dalam haiwan, batu dan kepingan kayu serta dalam patung ini, seperti dewi agung pulau itu, yang berdiri di kuil masyarakat; dan dalam upacara ia dihias dengan jalur anyaman, tikar dan hiasan kepala: apa yang kita lihat terdedah dahulunya dimaksudkan untuk ditutup.</p>
      <p>Kebanyakan patung itu telah meninggalkan pulau sebelum ${D.gone}, dan di muzium ia kehilangan fungsinya. Di Eropah kesederhanaannya menarik pengarca moden seperti Alberto Giacometti dan Henry Moore: penerimaan yang tiada kaitan dengan makna patung itu di Nukuoro, dan contoh bagaimana makna sesuatu objek berubah dengan latarnya.</p>
      <p>Dalam peperiksaan: abstraksi dan bentuk yang dipermudah, kayu sebagai medium, dan jurang antara fungsi asal sesuatu karya dengan penerimaannya kemudian. Rajah memutarnya di atas alas; ${red('red')} kepala tanpa ciri itu.</p>`,
    cam: { target: [ST.deity, 2.0, 0], az: 18, el: 10, dist: 15 }, lit: 'deity', look: {}, scene: 'deity',
    fig: "Isi padu licin, kepala tanpa wajah",
  },
  {
    kicker: '9.1', title: "Hiapo (tapa)", sub: "kain kulit kayu dari Niue, dilukis bebas dengan tangan",
    body: `
      ${plate(219)}
      <p class="lede">Kain kulit kayu, dipanggil tapa di seluruh Polinesia dan <i>hiapo</i> di pulau Niue, dibuat daripada kulit dalam <b>pokok mulberi kertas</b>.</p>
      <p>Kaum wanita mengupas kulit kayu, merendamnya dan memukulnya dengan pemukul kayu beralur di atas landasan sehingga gentian merebak menjadi helaian nipis; kepingan dilapis dan dipukul bersama, <b>difelt</b>, menjadi kain besar. Di tempat lain di Polinesia corak sering digosok di atas papan reka bentuk berukir. Wanita Niue pula melukis <b>bebas dengan tangan</b>, dengan garis gelap yang halus: grid panel yang diisi motif geometri kecil, lingkaran, bulatan dan segi tiga, dan, menjelang akhir abad kesembilan belas, tumbuhan dan tokoh manusia. Orang Niue antara yang pertama di Polinesia meletakkan tokoh manusia pada kain kulit kayu.</p>
      <p>Seni itu sendiri hasil pertemuan budaya. Pada 1830-an guru Samoa dari London Missionary Society membawa pembuatan tapa ke Niue (orang Niue mungkin telah membuat kain kulit kayu sebelumnya). Menjelang akhir 1800-an wanita Niue telah menjadikan gaya itu milik mereka sendiri; menjelang awal 1900-an ia hampir hilang. Di seluruh Polinesia kain kulit kayu ialah kekayaan wanita.</p>
      <p>Dalam peperiksaan: proses (memukul, melekatkan, melukis), peranan wanita, dan bagaimana pengenalan zaman mubaligh menjadi gaya tempatan yang tersendiri. Rajah memukul ${blue("jalur kulit kayu")} menjadi satu helaian, kemudian melukisnya ${red('freehand')}, grid dahulu dan motif kemudian.</p>`,
    cam: { target: [ST.hiapo, 0.2, 0], az: 0, el: 52, dist: 15 }, lit: 'paint', look: {}, scene: 'hiapo',
    fig: "Dipukul, kemudian dilukis bebas dengan tangan",
  },
  {
    kicker: '9.2', title: "Dewa tongkat", sub: "dewa yang dibalut dengan kain kulit kayu, dari Rarotonga",
    body: `
      ${plate(216)}
      <p class="lede">Di Rarotonga, di Kepulauan Cook, dewa dibuat sebagai tongkat kayu panjang: kepala berukir di satu hujung, lajur patung kecil di bawahnya, hujung berukir di hujung yang lain, dan di antaranya segulung besar kain kulit kayu.</p>
      <p>Patung kecil itu, menghadap depan dan dari sisi, biasanya dibaca sebagai generasi nenek moyang yang turun daripada dewa. Pembalutan yang paling penting. Tersembunyi di dalamnya ialah bulu merah dan seutas mutiara kulit kerang yang digilap; mubaligh John Williams, yang melihat tongkat itu pada ${M.STAFF.year}, mencatat bahawa ia dikatakan <i>manava</i>, “jiwa,” dewa itu. Pembalutan menyimpan kuasa dewa di dalam dan menghalang orang di luar: prinsip CED bahawa <b>mana</b> dilindungi dengan penutupan, di bawah <b>tapu</b>.</p>
      <p>Williams memerihalkan ${M.STAFF.idols} “berhala besar” yang diletakkan di kaki para mubaligh oleh mualaf, satu dibalut “hingga lilitannya dua atau tiga ela.” London Missionary Society menanggalkan kain pada banyak daripadanya, membakar sebahagian, menggantung yang lain di gereja kecil, dan menghantar beberapa ke London sebagai cenderamata pertukaran agama. Tongkat yang masih ada di British Museum telah kehilangan kebanyakan balutan dan hujung bawahnya. Dahulunya bukti “penyembahan berhala,” objek ini kini dikaji sebagai rekod kepercayaan Rarotonga dan pertemuan yang memusnahkan kebanyakannya.</p>
      <p>Dalam peperiksaan: pembalutan sebagai perlindungan mana, dan bagaimana hubungan dengan mubaligh mengubah bentuk dan makna sesuatu karya. Rajah membuka balutan ${red("kain kulit kayu")} untuk menunjukkan ${blue("kayu berukir")} dan bulu di tengahnya, kemudian membalutnya semula.</p>`,
    cam: { target: [ST.staff, 4.2, 0], az: 24, el: 8, dist: 30 }, lit: 'tapa', look: {}, scene: 'staff',
    fig: "Membuka balutan dewa",
  },
  {
    kicker: '9.2', title: "Buk (topeng)", sub: "cengkerang penyu dari Selat Torres",
    body: `
      ${plate(218)}
      <p class="lede">Pulau-pulau Selat Torres, antara New Guinea dan Australia, terkenal dengan topeng yang dibuat daripada <b>cengkerang penyu</b>. Yang ini, dari Pulau Mabuiag, setinggi kira-kira ${M.BUK.inch} inci.</p>
      <p>Kepingan cengkerang dipanaskan untuk melembutkannya, dibentuk, ditebuk di sepanjang tepinya dan <b>dijahit</b> bersama dengan gentian menjadi bentuk berongga. Wajah manusia, mungkin wira budaya, dimahkotai <b>burung frigat</b>, mungkin totemnya; jumbai bulu kasuari dahulunya tergantung padanya. Manusia dan haiwan, laut dan langit, disatukan dalam satu topeng.</p>
      <p>Topeng sebegini dilaporkan dipakai, dengan pakaian rumput, dalam upacara pengebumian dan dalam ritual untuk menambah hasil tuaian dan bekalan makanan: topeng itu satu bahagian daripada persembahan. Bagaimana tepatnya yang ini digunakan tidak diketahui. Pada Julai ${M.BUK.lms} London Missionary Society mendarat di Erub (Pulau Darnley), peristiwa yang diperingati penduduk pulau setiap tahun sebagai “Kedatangan Cahaya”; selepas itu, upacara lama pudar dan topeng pergi kepada pengumpul. Yang ini kini berada di Metropolitan Museum of Art.</p>
      <p>Dalam peperiksaan: bahan (cengkerang penyu, dipanaskan dan dijahit), gabungan manusia dan haiwan, dan persembahan sebagai latar. Rajah menyatukan ${red('plates')} menjadi wajah dan ${blue('sews')} jahitan.</p>`,
    cam: { target: [ST.buk, 2.2, 0.6], az: 14, el: 12, dist: 17 }, lit: 'shell', look: {}, scene: 'buk',
    fig: "Kepingan cengkerang, dijahit menjadi wajah",
  },
  {
    kicker: '9.2', title: "Tamati Waka Nene", sub: "ketua Māori dalam potret minyak Eropah",
    body: `
      ${plate(220)}
      <p class="lede">Tāmati Wāka Nene ialah rangatira (ketua) Ngāti Hao di Hokianga, daripada Ngāpuhi. Dia bercakap bagi pihak British di Waitangi pada ${N.treaty}, dan berperang di pihak kerajaan dalam Perang Utara ${N.war[0]}–${N.war[1]}. Dia meninggal pada ${N.died}.</p>
      <p>Gottfried Lindauer, dilahirkan di Bohemia dan dilatih di Vienna, datang ke New Zealand pada ${N.arrived}. Dia melukis potret ini pada ${N.painted}, sembilan belas tahun selepas kematian Nene, daripada sekeping <b>gambar foto</b>. Lindauer menggunakan konvensyen Eropah bagi potret rasmi: minyak pada kanvas, tokoh separuh badan tiga suku berlatarkan latar polos, cahaya yang dimodelkan dengan teliti, realisme yang hampir dengan foto. Tetapi apa yang dipakai dan dipegang Nene ialah Māori: mantel, loket telinga batu hijau, <i>tewhatewha</i> (belantan panjang) bertatah kulit kerang pāua, dan tatu wajah penuh, <b>tā moko</b>, dilukis garis demi garis.</p>
      <p>Penaungnya ialah Henry Partridge, yang menugaskan potret pemimpin Māori dan pada ${N.gift} menyerahkan ${N.portraits} daripadanya kepada Auckland Art Gallery. Peneroka melihatnya sebagai rekod bangsa yang mereka jangka akan lenyap. Orang Māori melihatnya secara berbeza: sebagai <b>taonga</b> (khazanah) tempat nenek moyang hadir, untuk disapa, diajak bercakap dan diratapi.</p>
      <p>Dalam peperiksaan: interaksi merentas budaya (medium dan genre Eropah, subjek Māori dan pakaian kebesarannya), dan dua penerimaan terhadap potret itu. Rajah membawa ${blue('photograph')} ke atas kanvas dengan grid, kemudian melukis ${red('figure')}.</p>`,
    cam: { target: [ST.nene, 2.5, 0], az: 8, el: 8, dist: 18 }, lit: 'figure', look: {}, scene: 'nene',
    fig: "Dari foto ke kanvas",
  },
  {
    kicker: '9.2', title: "Carta pelayaran", sub: "batang dan kulit kerang dari Kepulauan Marshall",
    body: `
      ${plate(221)}
      <p class="lede">Penduduk Kepulauan Marshall belayar antara atol mereka dengan membaca <b>ombak alun</b>, gelombang panjang lautan terbuka. Mereka mengajar corak itu dengan carta yang dibuat daripada batang.</p>
      <p>Carta itu ialah rangka terbuka daripada tulang tengah pelepah kelapa, diikat bersama dengan gentian. Kulit kerang, atau simpang batang, menandakan pulau; batang lurus dan lengkung menandakan ombak alun dan cara ia membengkok (membias) dan bersilang apabila bertemu pulau. Pelayar merasai corak itu dalam gerakan perahu. Sesetengah carta mengajar prinsip, yang lain memetakan satu rantaian atol atau kedua-duanya.</p>
      <p>Carta dibuat oleh seorang pelayar dan hanya dia yang dapat membacanya sepenuhnya. Ia dikaji dan dihafal di darat dan tidak dibawa dalam pelayaran: pengetahuan itu ada pada pelayar, dan carta ialah rekodnya. Orang Eropah mengetahui sistem itu lewat; Kapten Winkler dari tentera laut Jerman memerihalkannya pada ${M.CHARTS.winkler}.</p>
      <p>CED mengaitkan carta itu dengan tema laut, yang menghubungkan dan memisahkan bangsa Pasifik, dan dengan kepakaran belayar yang membawa penghijrahan dan pertukaran merentasinya. Dalam peperiksaan: fungsi (alat pengajaran dan ingatan, bukan peta untuk dibawa), bahan, dan pengetahuan yang dipegang oleh orang tertentu. Rajah menghantar ${blue('swells')} merentasi carta; di mana ia melepasi pulau ia membengkok, seperti yang dirakam oleh ${red("batang lengkung")}nya.</p>`,
    cam: { target: [ST.chart, 0, 0.2], az: 0, el: 58, dist: 15 }, lit: 'curves', look: {}, scene: 'chart',
    fig: "Ombak alun membengkok mengelilingi pulau",
  },
  {
    kicker: '9.2', title: "Persembahan tikar dan kain tapa Fiji kepada Ratu Elizabeth II", sub: "sebuah upacara, dan gambar foto yang merakamnya",
    body: `
      ${plate(223)}
      <p class="lede">Pada ${F.day}, Ratu Elizabeth II tiba di Fiji, ketika itu jajahan British, untuk lawatan ${F.days} hari, persinggahan Pasifik pertama dalam lawatan Komanwelnya. Baginda disambut dengan upacara sambutan dan pertukaran hadiah Fiji.</p>
      <p>Karya ini ialah upacara itu sendiri: <b>persembahan</b> pakaian, minyak wangi, nyanyian dan gerakan, yang di dalamnya wanita dalam perarakan membawa dan mempersembahkan <b>masi</b> (kain kulit kayu Fiji, dipukul daripada kulit mulberi, disambung dengan pes garut dan dilukis) dan tikar halus daripada <b>pandan</b>. Lawatan itu juga merangkumi upacara kava (yaqona), tempat Ratu dihidangkan dahulu. Kita mengetahui persembahan itu daripada gambar foto dan filem pendek, itulah sebabnya CED menyenaraikan dokumentasi fotografi sebagai sebahagian daripada medium.</p>
      <p>Masi dan tikar ialah kekayaan wanita, diberikan pada kelahiran, perkahwinan, pengebumian dan kepada tetamu yang dihormati. Hadiah sebegini tergolong dalam kitaran <b>timbal balik</b>: pemberian mengikat pemberi dan penerima, masing-masing dengan peranan. Dipersembahkan kepada raja British, hadiah itu menghormati tetamu berpangkat tertinggi dan menyatakan taraf serta identiti Fiji dalam tanah jajahan itu pada masa yang sama.</p>
      <p>Dalam peperiksaan: karya yang merupakan peristiwa; pertukaran dan timbal balik; dan bagaimana persembahan melibatkan semua deria. Kapsyen CED menyebut “Polinesia,” walaupun Fiji lazimnya dikira dalam Melanesia. Rajah: wanita membawa ${red('masi')} dalam perarakan dan meletakkan ${red('mats')} di hadapan ${blue('guest')}.</p>`,
    cam: { target: [ST.fiji + 2.0, 1.3, 0.4], az: 4, el: 18, dist: 25 }, lit: 'masi', look: {}, scene: 'fiji',
    fig: "Kain kulit kayu dibawa dalam perarakan",
  },
  {
    kicker: '9.3', title: "Nan Madol", sub: "bandar basalt yang dibina di atas terumbu",
    body: `
      ${plate(213)}
      <p class="lede">Di luar pantai timur Pohnpei, di Mikronesia, hampir seratus pulau kecil buatan berdiri di atas terumbu, dipisahkan oleh terusan: pusat upacara dan politik <b>Dinasti Saudeleur</b>, yang memerintah pulau itu hingga kira-kira 1628.</p>
      <p>Pulau-pulau kecil itu dinaikkan dari terumbu dengan runtuhan karang dan didinding dengan <b>basalt</b>, yang terbentuk secara semula jadi dalam lajur prisma yang panjang. Pembina menyusun lajur itu dalam lapisan berselang-seli, memanjang dan melintang seperti pondok kayu balak (<b>header dan stretcher</b>), dan mengisi terasnya dengan runtuhan karang, tanpa mortar. Di sekeliling pulau kecil mortuari diraja, <b>Nandauwas</b>, dinding menjulang kira-kira ${MD.wallM} m; satu batu penjuru beratnya sekitar ${MD.cornerT} tan. Batu itu datang dari seberang Pohnpei, lebih daripada ${MD.km} km jauhnya; bagaimana ia dipindahkan tidak diketahui.</p>
      <p>Bandar itu mempunyai dua bahagian: Madol Pah, tempat pemerintah tinggal dan memerintah, dan Madol Powe, tempat imam dan makam. Tradisi Pohnpei mengatakan ahli sihir kembar Olisihpa dan Olosohpa membinanya, batu-batu terbang ke tempatnya; Saudeleur yang terakhir digulingkan oleh wira Isokelekel, yang sistem ketuanya masih wujud. Arkeologi telah mengubah tarikh dan bacaan: pembinaan pulau kecil bermula berabad-abad sebelum dinding, yang bertarikh dari kira-kira 1200, dan bandar itu kini dibaca sebagai hasil masyarakat berlapis yang kuat yang dapat mengerahkan tenaga buruh untuk kira-kira ${n(MD.totalT)} tan batu. Pada ${MD.unesco} ia menjadi Tapak Warisan Dunia, dan disenaraikan sebagai terancam pada tahun yang sama.</p>
      <p>Dalam peperiksaan: siapa yang memerintahkannya dan mengapa (kuasa yang dijadikan kelihatan), pembinaan, dan bagaimana tradisi lisan dan arkeologi mentafsirkannya. Rajah menaikkan kawasan berdinding lapisan demi lapisan: ${red('red')} lajur basalt, ${blue('blue')} isian karang.</p>`,
    cam: { target: [ST.madol, 0.8, 0], az: 22, el: 30, dist: 25 }, lit: 'basalt', look: {}, scene: 'madol',
    fig: "Header dan stretcher basalt",
  },
  {
    kicker: '9.3', title: "Moai di atas pelantar (ahu)", sub: "nenek moyang dalam batu di Rapa Nui",
    body: `
      ${plate(214)}
      <p class="lede">Di Rapa Nui (Pulau Paskah), sudut paling timur segi tiga Polinesia, manusia mengukir kira-kira ${MO.count} tokoh monumental, <b>moai</b>, dan meletakkan banyak daripadanya di atas pelantar batu, <b>ahu</b>, di sepanjang pantai.</p>
      <p>Hampir semuanya dipotong daripada tuf gunung berapi dari satu kuari, <b>Rano Raraku</b>. Ia berkongsi satu bentuk: kepala panjang, kening tebal, hidung dan telinga panjang, dagu menonjol, lengan rapat dengan badan dan tangan bertemu di pinggang, badan berakhir di pinggul. Sebahagian memakai sanggul, <i>pukao</i>, daripada skoria merah dari kawah lain, dan mata daripada karang putih dengan anak mata batu gelap dipasang padanya di ahu. Yang tertinggi pernah didirikan, Paro, kira-kira ${MO.paroM} m dan sekitar ${MO.paroT} tan. Di ahu ia berdiri membelakangi laut, menghadap masyarakat.</p>
      <p>Ia mungkin diukir untuk memperingati nenek moyang penting, yang <b>mana</b>-nya melindungi yang hidup. Bagaimana ia dipindahkan dan apa yang berlaku kepada pulau itu ialah soalan besar, dan jawapannya telah berubah. Satu teori mengatakan ia diheret di atas kereta luncur kayu, menebang hutan pulau itu dan membawa keruntuhan. Penduduk pulau berkata moai itu <b>berjalan</b>; pada 2013 Carl Lipo dan Terry Hunt menggoyangkan replika ${MO.replicaT} tan secara tegak, dengan tali, ${MO.m} m dalam ${MO.min} minit dengan ${MO.crew} orang. Hunt dan Lipo juga berhujah bahawa tikus, bukan manusia sahaja, memusnahkan pokok palma, dan bahawa penduduk menurun selepas hubungan dengan Eropah.</p>
      <p>Dalam peperiksaan: menghuraikan tafsiran dan bukti yang menjadi asas setiap satu (analisis visual, tradisi lisan, eksperimen, ekologi). Rajah “menjalankan” ${red('moai')} dengan tali, menggoyangkannya dari sisi ke sisi; di ahu yang lain berdiri membelakangi ${blue('sea')}.</p>`,
    cam: { target: [ST.moai + 1.0, 1.9, 0], az: -24, el: 12, dist: 34 }, lit: 'walker', look: {}, scene: 'moai',
    fig: "Sebuah moai, dijalankan",
  },
  {
    kicker: '9.3', title: "Pameran dan topeng Malagan", sub: "ukiran yang dibuat untuk dilihat sekali, dari New Ireland",
    body: `
      ${plate(222)}
      <p class="lede">Di New Ireland, Papua New Guinea, <b>malagan</b> (perkataan itu bermaksud kira-kira “rupa” atau “mengukir”) ialah upacara yang menghormati dan mengucapkan selamat tinggal kepada si mati, beberapa bulan atau tahun selepas kematian, dan ukiran yang dibuat untuknya.</p>
      <p>Pengukir bekerja selama berbulan-bulan dalam kawasan terpencil, daripada reka bentuk yang dimiliki sesebuah kelan dan mungkin datang dalam mimpi. Ukiran itu ialah <b>kerja tebuk</b> yang rumit: tokoh, ikan, burung dan ular yang saling berjalin, dicat, dengan mata daripada kulit siput laut. Pada upacara ia didedahkan di rumah pameran yang dibina untuk majlis itu; penari membuat persembahan di hadapannya dengan topeng seperti <b>tatanua</b>, daripada kayu, gentian dan kulit kerang, jambulnya dicukur di satu sisi seperti lelaki mencukur kepala ketika berkabung. Ritual itu juga menyelesaikan kewajipan si mati dan menurunkan hak, termasuk hak ke atas tanah.</p>
      <p>Setelah dipertunjukkan, ukiran itu telah menunaikan tugasnya. Ia “panas,” berbahaya, dan dibiarkan reput, dimusnahkan, atau, sejak akhir abad kesembilan belas, dijual kepada orang luar: itulah sebabnya begitu banyak berada di muzium. Yang kekal ialah <b>ingatan</b> dan hak ke atas reka bentuk, yang boleh dipindahkan, seperti hak cipta. CED menggunakan malagan untuk prinsipnya bahawa perbuatan mencipta, persembahan dan juga pemusnahan boleh membawa makna sesuatu karya lebih daripada objeknya. Muzium memamerkan sebagai kekal apa yang dibuat untuk dilihat sekali.</p>
      <p>Dalam peperiksaan: makna dalam persembahan dan ingatan, bukan objek; sifat sementara; fungsi. Rajah mengukir ${red('malagan')} di sebalik tirai, mendedahkannya, menarikan ${blue('tatanua')} di hadapannya, dan melepaskannya.</p>`,
    cam: { target: [ST.malagan, 1.8, 0.4], az: 6, el: 12, dist: 24 }, lit: 'malagan', look: {}, scene: 'malagan',
    fig: "Diukir, dipertunjukkan, dilepaskan",
  },
];

const workPlate = k => ({ text: `${work(k).title}. ${[work(k).artist, work(k).place, work(k).culture].filter(Boolean).join(', ')}. ${work(k).date}. ${work(k).medium}.`, facts: () => [['date', work(k).date], ['medium', work(k).medium]] });

export const PLATES = {
  ...Object.fromEntries(Object.keys(M.SITE).map(k => [`w${k}`, workPlate(+k)])),
  triangle: { text: "Segi tiga Polinesia: Hawaiʻi, Aotearoa New Zealand dan Rapa Nui di sudut-sudutnya. Bangsa di dalamnya berkongsi bahasa yang berkaitan dan berketurunan pelayar Lapita.", facts: () => [['corners', "Hawaiʻi, Aotearoa, Rapa Nui"]] },
  net: { text: "Asasnya: jaring gentian olonā yang disimpul dalam jaringan halus, tempat berkas bulu diikat.", facts: () => [['fibre', 'olonā']] },
  iiwi: { text: "Bulu merah, terutamanya daripada ʻiʻiwi, diikat dalam berkas kecil dalam baris yang bertindih.", facts: s => [["baris diikat", `${Math.floor(M.capeFill(M.U(s, 'cape')) * C.rows)} of ${C.rows}`]] },
  oo: { text: "Bulu kuning ʻōʻō dan mamo, lebih jarang daripada yang merah, di sepanjang tepi dan dalam bentuk bulan sabit.", facts: () => [["Mantel Kamehameha", `kira-kira ${n(C.kam)} bulu mamo`]] },
  deity: { text: `Dewi dari Nukuoro: kayu, kepala bujur tanpa ciri, bahu condong, lutut bengkok. Patung sebegini berukuran dari ${D.cmMin} hingga ${D.cmMax} cm.`, facts: () => [['date', work(217).date], ['medium', work(217).medium]] },
  bark: { text: "Kulit dalam mulberi kertas, direndam dan dipukul sehingga gentian merebak, kemudian dilapis dan difelt menjadi satu kain.", facts: s => [['beaten', `${Math.round(100 * M.beatU(M.U(s, 'hiapo')))}%`]] },
  ike: { text: "Pemukul: tukul kayu beralur, digunakan pada landasan kayu.", facts: () => [['wood', "pemukul dan landasan"]] },
  paint: { text: "Dilukis bebas dengan tangan dalam garis gelap yang halus: grid panel dan motif geometri kecil, kemudian tumbuhan dan tokoh manusia.", facts: () => [['date', work(219).date]] },
  carving: { text: "Kayu berukir: kepala dewa, lajur patung kecil (generasi nenek moyang), batang dan hujung berukirnya.", facts: () => [['date', work(216).date]] },
  core: { text: "Di dalam balutan: bulu merah dan seutas mutiara kulit kerang yang digilap, manava atau jiwa dewa (Williams, 1827).", facts: () => [['recorded', `${M.STAFF.year}, John Williams`]] },
  tapa: { text: "Balutan kain kulit kayu: ia menyimpan kuasa dewa di dalam dan menghalang sentuhan manusia di luar. Mubaligh menanggalkannya daripada kebanyakan tongkat.", facts: s => [['wrapped', `${Math.round(100 * M.wrapU(M.U(s, 'staff')))}%`]] },
  shell: { text: "Kepingan cengkerang penyu, dipanaskan, dibentuk, ditebuk di sepanjang tepinya dan dijahit menjadi wajah berongga.", facts: () => [['height', `kira-kira ${M.BUK.inch} in`]] },
  stitch: { text: "Jahitan gentian melalui lubang yang digerudi di sepanjang tepi plat.", facts: () => [['material', 'fibre']] },
  fringe: { text: "Dahulu, jumbai bulu kasuari tergantung pada tepi bawah topeng itu.", facts: () => [['feathers', 'cassowary']] },
  bird: { text: "Seekor burung frigat bertenggek di atas wajah manusia: mungkin totem wira budaya yang ditunjukkan oleh wajah itu.", facts: () => [['island', "Mabuiag"]] },
  canvas: { text: `Minyak pada kanvas, ${N.mm[0]} × ${N.mm[1]} mm. Auckland Art Gallery Toi o Tāmaki, hadiah H. E. Partridge, ${N.gift}.`, facts: () => [['painted', `${N.painted}`], ["model meninggal", `${N.died}`]] },
  photo: { text: "Lindauer melukis banyak potret Māorinya daripada gambar foto, selalunya selepas model meninggal dunia.", facts: () => [["tahun selepas kematian", `${N.painted - N.died}`]] },
  figure: { text: "Figura seperti yang dilukis: jubah, loket telinga batu hijau, tewhatewha bertatah kulit kerang pāua, dan tā moko penuh.", facts: () => [['artist', "Gottfried Lindauer"]] },
  sticks: { text: "Bingkai: tulang tengah pelepah kelapa yang diikat dengan gentian menjadi kekisi terbuka.", facts: () => [['described', `${M.CHARTS.winkler}, Winkler`]] },
  shells: { text: "Kulit kerang yang diikat pada bingkai menandakan pulau.", facts: () => [['marks', 'islands']] },
  curves: { text: "Kayu melengkung: alun yang membengkok apabila bertemu pulau, dirasai oleh jurumudi dalam gerakan kano.", facts: () => [["dibawa di laut", "tidak: dihafal"]] },
  swells: { text: "Alun laut: ombak panjang yang mengekalkan arahnya merentasi air terbuka dan membengkok mengelilingi pulau.", facts: () => [["dibaca oleh", "jurumudi"]] },
  masi: { text: "Masi, kain kulit kayu Fiji: kulit kayu mulberi yang diketuk, disambung dengan pes arrowroot dan dilukis.", facts: () => [['year', `${F.year}`]] },
  mats: { text: "Tikar halus daripada daun pandan: seperti masi, kekayaan wanita, diberikan sebagai pertukaran.", facts: s => [['laid', `${Math.round(5 * M.layU(M.U(s, 'fiji')))} daripada 5`]] },
  women: { text: "Para penyampai: wanita dalam perarakan, berpakaian upacara dan berminyak wangi, dengan nyanyian.", facts: () => [['date', F.day]] },
  guest: { text: `Tetamu kehormat: Ratu Elizabeth II, dalam lawatan ${F.days} hari dari ${F.day}. Fiji ialah tanah jajahan British dari ${F.colony[0]} hingga ${F.colony[1]}.`, facts: () => [['visit', `${F.days} days`]] },
  basalt: { text: `Tiang basalt, prisma semula jadi, disusun dalam lapisan berselang-seli. Dinding Nandauwas naik kira-kira ${MD.wallM} m.`, facts: s => [['course', `${Math.min(Math.ceil(M.buildU(M.U(s, 'madol')) * MD.courses), MD.courses)} of ${MD.courses}`], ['quarried', `lebih daripada ${MD.km} km jauhnya`]] },
  coral: { text: "Runtuhan karang mengisi teras dinding dan menaikkan pulau kecil dari terumbu. Tiada mortar digunakan.", facts: () => [['mortar', 'none']] },
  tomb: { text: "Makam tengah Nandauwas, bilik jenazah diraja, berbumbung tiang basalt.", facts: () => [['islet', "Nandauwas"]] },
  walker: { text: `Moai “berjalan”: diayun dari sisi ke sisi dengan tali, setiap ayunan satu langkah. Lipo dan Hunt menggerakkan replika ${MO.replicaT} tan sejauh ${MO.m} m dalam ${MO.min} minit dengan ${MO.crew} orang.`, facts: () => [['crew', `${MO.crew} people`], ['speed', `${MO.m} m dalam ${MO.min} min`]] },
  ahu: { text: "Ahu: pelantar batu di pantai. Moainya berdiri membelakangi laut, menghadap masyarakat.", facts: () => [["moai di pulau itu", `about ${MO.count}`]] },
  sea: { text: "Laut di belakang ahu.", facts: () => [["wajah moai", 'inland']] },
  house: { text: "Rumah pameran, dibina untuk upacara; semasa pendedahan tirainya ditanggalkan.", facts: s => [['stage', M.malStage(M.U(s, 'malagan'))]] },
  malagan: { text: "Ukiran malagan: figura bertebuk, berwarna, bermata kulit kerang, dibuat untuk satu upacara.", facts: s => [['stage', M.malStage(M.U(s, 'malagan'))]] },
  tatanua: { text: "Topeng tatanua daripada kayu, gentian dan kulit kerang, jambulnya dicukur di satu sisi seperti dalam perkabungan, ditarikan di hadapan pameran.", facts: () => [["dipakai oleh", "seorang penari"]] },
};
