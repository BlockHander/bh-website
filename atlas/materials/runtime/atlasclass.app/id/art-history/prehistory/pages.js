// The chapter, page by page: text on the left (each required work as a plate, our drawing of it, with the CED caption),
// and for the figure on the right the camera, the one lit thing and what is shown. Numbers come from model.js; works,
// dates and media from works.js (the CED's own captions).
import * as M from './model.js';
import { ST } from './world.js';
import { work } from '../works.js';
import { plate } from '../plates.js';

const red = t => `<span style="color:var(--red)">${t}</span>`;
const W = n => `<i>${work(n).title}</i>`;
const H = M.HENGE, P = M.PLAN, B = M.BEAKER, C = M.CONG, L = M.LASCAUX;

export const PAGES = [
  {
    kicker: "Unit 1", title: "Prasejarah Global", sub: "30,000–500 SM",
    body: `
      <p class="lede">Manusia membuat gambar jauh sebelum mereka menulis. Sebelas karya wajib unit ini berasal dari setiap benua berpenghuni, dan rentangnya lebih dari dua puluh ribu tahun, dari hewan arang di lempeng batu di Namibia sampai lingkaran batu di Inggris dan sepotong tembikar di Kepulauan Solomon.</p>
      <p>Tak satu pun disertai penjelasan tertulis. Maknanya direkonstruksi dari tempat ditemukannya, bahannya, cara pembuatannya, dan apa yang dilakukan bangsa-bangsa kemudian dengan benda serupa. Itulah pelajaran unit ini: seni sebelum tulisan adalah bukti, dan tafsirnya berubah seiring bukti.</p>
      <p>Gambar ini memutar waktu maju pada skala logaritmik (sehingga 25,500 SM dan 1000 SM sama-sama mendapat ruang): tiap karya muncul, ${red('red')}, di lokasi temuannya saat waktu mencapai tanggalnya.</p>
      <table class="data">
        <tr><th>topik</th><th></th><th>karya</th></tr>
        <tr><td>1.1</td><td>Pengaruh budaya pada seni prasejarah</td><td>1, 9, 10</td></tr>
        <tr><td>1.2</td><td>Bahan, proses, dan teknik</td><td>3, 4, 5, 6, 7, 11</td></tr>
        <tr><td>1.3</td><td>Teori dan tafsir</td><td>2, 8</td></tr>
      </table>
      <p>Periode-periode ini dinamai menurut perkakas batu: <b>Paleolitikum</b> (Zaman Batu Tua), <b>Mesolitikum</b> (Zaman Batu Tengah), dan <b>Neolitikum</b> (Zaman Batu Baru: bertani, beternak, desa menetap, tembikar, dan batu yang diasah). Unit 1 kira-kira ${M.UNIT.share} dari bagian pilihan ganda.</p>`,
    cam: { target: [ST.map, 0, 1.2], az: 0, el: 66, dist: 74 }, lit: 'w8', look: {}, scene: 'map',
    fig: "Sebelas karya, empat benua",
  },
  {
    kicker: '1.1', title: "Batu-batu Apollo 11", sub: "karya wajib tertua, dilukis pada lempeng yang dapat dibawa",
    body: `
      ${plate(1)}
      <p class="lede">Pada 1969 arkeolog Wolfgang Erich Wendt sedang menggali sebuah ceruk batu di Pegunungan Huns di Namibia selatan ketika para astronaut Apollo 11 mendarat di Bulan; ia menamai gua itu dengan nama misi tersebut.</p>
      <p>Jauh di dalam lantainya ia menemukan ${M.SLABS} lempeng batu yang dilukisi hewan dengan arang, oker, dan warna putih. Arang dan cangkang telur burung unta dari lapisan yang sama memberi penanggalan radiokarbon ${M.STRATA[2].bp}: ini termasuk gambar figuratif tertua di Afrika. Salah satunya menampilkan hewan mirip kucing dengan apa yang mungkin kaki belakang manusia, kemungkinan seorang <b>therianthrope</b>, setengah hewan setengah manusia, sosok yang berulang dalam seni budaya perdukunan.</p>
      <p>Lempeng-lempeng itu <b>dapat dibawa</b>, dilukis pada batu yang dibawa ke dalam gua, bukan pada dindingnya. Gambar ini menggali parit menembus lantai: ${red('red')} lapisan dengan lempeng-lempeng itu, diangkat satu per satu. Lapisan atas dan bawahnya hanya skema; lapisan dan tanggal lempeng itu berasal dari Wendt.</p>
      <p>Dalam ujian: seni tertua ditemukan di seluruh dunia, dan memiliki perhatian yang sama pada alam, terutama hewan, dan tempat manusia di dalamnya.</p>`,
    cam: { target: [ST.strata + 1.2, -0.9, 0], az: -14, el: 16, dist: 26 }, lit: 'slabs', look: {}, scene: 'strata',
    fig: "Menggali sampai ke lempeng-lempeng",
  },
  {
    kicker: '1.1', title: "Batu Ambum", sub: "makhluk dari batu dari dataran tinggi New Guinea",
    body: `
      ${plate(9)}
      <p class="lede">Sebuah patung kecil, setinggi sekitar ${M.AMBUM.cm} cm, digosok dari greywacke, batu keras: kepala hewan berhidung panjang pada tubuh yang membungkuk, lengan terlipat di dada.</p>
      <p>Patung ini ditemukan di Lembah Ambum di dataran tinggi Enga, Papua Nugini, dan berasal dari sekitar 1500 SM. Apa yang digambarkannya tidak pasti: seekor ekidna (landak semut berduri yang diburu dan dihargai orang dataran tinggi), embrio burung atau hewan, atau roh leluhur. Alasnya mungkin berfungsi sebagai alu untuk menumbuk makanan, dan orang Enga, yang menemukannya berabad-abad kemudian, menyimpan batu semacam itu di rumah-rumah ritual sebagai benda berkekuatan.</p>
      <p>Patung ini menunjukkan dua hal yang ditekankan unit ini: seni Pasifik tertua datang bersama bangsa-bangsa yang mencapai New Guinea lewat jembatan darat dan penyeberangan laut pendek saat permukaan laut lebih rendah, dan benda praktis serta benda ritual tidak perlu terpisah.</p>
      <p>Gambar ini memutarnya di atas alas; ${red('red')}, moncongnya.</p>`,
    cam: { target: [ST.ambum, 1.2, 0], az: 20, el: 12, dist: 9 }, lit: 'ambum', look: {}, scene: 'ambum',
    fig: "Batu Ambum",
  },
  {
    kicker: '1.1', title: "Patung perempuan Tlatilco", sub: "sosok berwajah dua dari makam desa",
    body: `
      ${plate(10)}
      <p class="lede">Tlatilco adalah desa petani di Lembah Meksiko, kini di bawah Kota Meksiko. Makam-makamnya berisi ratusan patung tanah liat kecil, kebanyakan perempuan, dengan pinggul dan paha lebar, lengan kecil, dan tatanan rambut yang rumit.</p>
      <p>Yang satu ini memiliki <b>dua wajah dan tiga mata</b> pada satu kepala. Bahwa patung-patung ini menampilkan perempuan dengan cara yang berlebihan menunjukkan kesuburan; bahwa sebagian ganda atau bertopeng menunjukkan sesuatu di luar keseharian: dualitas, perubahan wujud, yang gaib. CED menghubungkan ciri-ciri ini dengan <b>perdukunan</b>, agama perjalanan roh yang mungkin dibawa orang Amerika pertama dari Asia.</p>
      <p>Patung-patung ini dibuat dengan tangan, bukan cetakan, dan dikubur bersama orang mati, termasuk perempuan dan anak-anak: mereka termasuk praktik budaya permukiman dan pemakaman yang disebut unit ini.</p>
      <p>Gambar ini: sosok kertas dengan proporsi Tlatilco, ${red("wajah kedua")} berwarna merah.</p>`,
    cam: { target: [ST.tlatilco, 1.2, 0], az: 16, el: 10, dist: 8 }, lit: 'tlatilco', look: {}, scene: 'tlatilco',
    fig: "Dua wajah, pinggul lebar",
  },
  {
    kicker: '1.2', title: "Tulang kelangkang unta", sub: "tulang yang sudah menyerupai hewan",
    body: `
      ${plate(3)}
      <p class="lede">Ditemukan pada 1870 di Tequixquiac, utara Kota Meksiko, ini adalah tulang kelangkang (tulang segitiga di pangkal tulang belakang) seekor unta yang telah punah, kerabat llama, berasal dari 14,000–7000 SM.</p>
      <p>Bentuknya sudah menyerupai kepala anjing atau koyote. Sang pengukir hanya menambahkan sedikit: lubang untuk lubang hidung di ujungnya, dan garis yang mempertajam ciri-cirinya. Karya ini tentang memilih bahan yang mengisyaratkan sebuah gambar dan menyelesaikan apa yang telah dimulai alam, kebiasaan yang dicatat CED dalam seni Amerika awal (“menyesuaikan gambar hewan dengan kontur alami bahan yang dipilih”).</p>
      <p>Nama tulang ini mungkin juga penting: <i>os sacrum</i>, “tulang suci” dalam bahasa Latin, nama yang diberikan ahli anatomi Eropa, bukan oleh sang pengukir. Panggul menampung kehidupan baru, dan sebagian sarjana membaca ukiran ini terkait kelahiran kembali; bacaan itu adalah hipotesis.</p>
      <p>Gambar ini: tulangnya, dan ${red("dengan warna merah")} beberapa goresan yang dibuat sang pengukir, muncul satu per satu.</p>`,
    cam: { target: [ST.sacrum, 0.6, 0.2], az: -20, el: 30, dist: 9 }, lit: 'sacrum', look: {}, scene: 'sacrum',
    fig: "Tulang, diselesaikan sebagai kepala",
  },
  {
    kicker: '1.2', title: "Perempuan bertanduk yang berlari", sub: "lukisan batu dari Sahara yang hijau",
    body: `
      ${plate(4)}
      <p class="lede">Dataran tinggi Tassili n’Ajjer di tenggara Aljazair memiliki ribuan lukisan dan ukiran pada ceruk-ceruk batunya. Lukisan ini, 6000–4000 SM, menampilkan seorang perempuan berlari, dengan tanduk di kepalanya, tubuhnya berbintik cat atau bekas luka, dan rumbai-rumbai berjuntai dari lengan dan kakinya.</p>
      <p>Saat dilukis, Sahara adalah padang rumput, dengan danau, sapi, dan orang-orang yang menggembalakannya: <b>Periode Lembap Afrika</b> berlangsung dari sekitar ${-M.SAHARA.wet[0]} sampai ${-M.SAHARA.wet[1]} SM. Ketika periode itu berakhir wilayah ini menjadi gurun, dan lukisan-lukisan mencatat perubahannya: hewan liar dan pemburu lebih dulu, kawanan sapi kemudian, lalu kuda dan unta.</p>
      <p>Tanduknya mungkin hiasan kepala, dan bintik-bintiknya cat tubuh; sosok ini sering dibaca sebagai dewi atau penari dalam ritual, mungkin terkait pertanian. Pigmen digiling dari oker dan mineral lain dan dicampur dengan pengikat (susu, telur, atau getah tumbuhan diduga).</p>
      <p>Gambar ini: ${red('red')} sosok yang berlari di dinding ceruk, selangkah demi selangkah; ${"<span style=\"color:var(--blue)\">biru</span>"} air Sahara yang hijau, mengering saat waktu berjalan dari ${M.fmtYear(M.SAHARA.from)} sampai ${M.fmtYear(M.SAHARA.to)}.</p>`,
    cam: { target: [ST.tassili, 1.7, 0], az: 8, el: 12, dist: 13 }, lit: 'runner', look: {}, scene: 'tassili',
    fig: "Seorang pelari, dan Sahara yang mengering",
  },
  {
    kicker: '1.2', title: "Gelas dengan motif kambing gunung", sub: "tembikar berlukis dari pemakaman di Susa",
    body: `
      ${plate(5)}
      <p class="lede">Cangkir tinggi berdinding tipis, setinggi ${B.h} cm, dibuat di Susa di barat daya Iran sekitar 4200–3500 SM dan dikubur di pemakamannya.</p>
      <p>Lukisannya tersusun dalam <b>register</b> horizontal. Di atas, fris burung air berleher panjang; di bawahnya, pita anjing yang memanjang (kadang dibaca berlari, kadang berbaring); dan memenuhi sebagian besar badan, seekor <b>ibeks</b> (kambing gunung liar) yang tanduk melengkungnya membesar menjadi dua lingkaran besar yang melingkupi motif geometris. Hewan-hewan disederhanakan menjadi beberapa bentuk geometris, dan bentuk itu pas dengan cangkir: abstraksi yang melayani permukaan melengkung.</p>
      <p>Iran menghasilkan keramik sejak milenium kedelapan SM; pada milenium keempat, <b>roda pembuat tembikar</b> (atau meja putar lambat) menyebar dan bentuk bejana makin halus. Apakah gelas ini dibentuk di atas roda masih diperdebatkan, tetapi dindingnya yang tipis dan profilnya yang rata menunjukkan kendali seorang pengrajin terampil. Periuk semacam ini, yang ditempatkan di makam, menunjukkan status dan kepercayaan akan kehidupan setelah mati.</p>
      <p>Gambar ini memutar cangkir: ${red('red')} register ibeks, ${"<span style=\"color:var(--blue)\">biru</span>"} anjing dan burung di atasnya.</p>`,
    cam: { target: [ST.beaker, 1.9, 0], az: 0, el: 10, dist: 13 }, lit: 'ibex', look: {}, scene: 'beaker',
    fig: "Register pada cangkir yang berputar",
  },
  {
    kicker: '1.2', title: "Stela antropomorfik", sub: "batu tegak yang menjadi manusia",
    body: `
      ${plate(6)}
      <p class="lede">Lempeng batu pasir dari Semenanjung Arab, milenium keempat SM, diukir dengan relief rendah dengan secukupnya untuk menjadikannya seorang manusia: wajah, tali ganda di bahu, sabuk, dan <b>belati bermata dua</b> di pinggang.</p>
      <p><b>Stela</b> adalah lempeng batu tegak yang diukir dengan gambar atau tulisan. <i>Antropomorfik</i> berarti “berbentuk manusia”. CED menggolongkannya dalam “stela pemakaman yang mengesankan dari Arab Saudi dan Yaman”: batu semacam itu mungkin berdiri di makam atau tempat suci, menandai dan mungkin mewakili orang mati.</p>
      <p>Ciri-cirinya disederhanakan dan ditempatkan datar pada lempeng; batu tetap batu. Belati dan sabuk berbicara tentang status (senjata, mungkin seorang prajurit), dan tali itu mungkin tanda pangkat atau pakaian.</p>
      <p>Gambar ini: lempeng dan bentuk-bentuknya yang timbul, ${red('red')} belatinya.</p>`,
    cam: { target: [ST.stele, 1.75, 0], az: 14, el: 8, dist: 13 }, lit: 'stele', look: {}, scene: 'stele',
    fig: "Sebuah batu dengan sabuk dan belati",
  },
  {
    kicker: '1.2', title: "Cong giok", sub: "persegi di luar, bulat di dalam: Liangzhu, Tiongkok",
    body: `
      ${plate(7)}
      <p class="lede">Budaya Liangzhu di delta Sungai Yangzi, 3300–2200 SM, menguburkan kaum elitenya dengan giok: cakram (<i>bi</i>), kapak, dan <b>cong</b>, tabung yang persegi di luar dan bulat di dalam.</p>
      <p>Giok (di sini nefrit) berkekerasan sekitar ${C.mohsJade} pada skala Mohs, lebih keras daripada besi (sekitar ${C.mohsIron}): ia tidak dapat diukir dengan logam, apalagi batu. Ia dikerjakan dengan <b>abrasi</b>, digergaji dengan tali atau bilah yang dilumuri pasir basah, lalu digosok dan dibor, proses lambat yang menjadikan tiap benda sebagai pameran tenaga kerja dan nilai. Lubangnya dibor dari kedua ujung.</p>
      <p>Sudut-sudut cong membawa wajah bergaya, mata dan mulut, mungkin dewa atau topeng roh, berulang tingkat demi tingkat. Teks-teks Tiongkok kemudian menyebut <i>bi</i> yang bulat sebagai lambang langit dan yang persegi sebagai lambang bumi; membaca cong, bulat di dalam persegi, sebagai penyatu langit dan bumi adalah tafsir dari sumber yang jauh lebih kemudian, bukan dari Liangzhu sendiri.</p>
      <p>Inilah awal tradisi giok Tiongkok selama lima ribu tahun. Gambar ini: ${red('red')} lubang bulat, ${"<span style=\"color:var(--blue)\">biru</span>"} tali yang menggergaji sebuah sudut.</p>`,
    cam: { target: [ST.cong, 1.6, 0], az: -24, el: 20, dist: 14 }, lit: 'bore', look: {}, scene: 'cong',
    fig: "Bulat di dalam, persegi di luar",
  },
  {
    kicker: '1.2', title: "Pecahan terakota, Lapita", sub: "tembikar para pelaut pertama ke Pasifik yang jauh",
    body: `
      ${plate(11)}
      <p class="lede">Pecahan tanah liat bakar dari Kepulauan Reef, di Kepulauan Solomon, sekitar 1000 SM, dengan pola yang ditekan dan digores sebelum dibakar.</p>
      <p>Para pembuat tembikar Lapita menghias barang mereka dengan <b>cap bergigi</b>: alat bergerigi ditekan pada tanah liat basah sehingga membentuk deretan titik-titik kecil, sesekali menyusun wajah yang digayakan. Namanya berasal dari sebuah situs di Kaledonia Baru yang digali pada 1952. Tembikar ini menandai sebuah migrasi: dari Kepulauan Bismarck, sekitar ${-M.LAPITA[0].y} SM, orang Lapita berlayar ke timur dengan kano bercadik menuju pulau-pulau yang belum pernah dicapai siapa pun, hingga Fiji, Tonga, dan Samoa sekitar ${-M.LAP.to} SM, sejauh kira-kira ${M.lapKm.toLocaleString('en-US')} km. Mereka adalah leluhur bangsa Polinesia.</p>
      <p>CED menunjuk pada kelanjutan desain mereka: pola-pola geometris yang sama muncul kembali di seluruh kawasan ini pada tato, kain kulit kayu (tapa), dan ukiran hingga hari ini.</p>
      <p>Gambarnya: pulau-pulau menyala ${red('red')} pada tahun kemunculan tembikar Lapita pertama mereka (tanggalnya perkiraan), dan di sampingnya pecahan itu, diperbesar, titik-titik capnya membentuk pita dan sebuah wajah.</p>`,
    cam: { target: [ST.lapita, 0, 1.4], az: 0, el: 58, dist: 38 }, lit: 'lapita', look: {}, scene: 'lapita',
    fig: "Lapita, pulau demi pulau",
  },
  {
    kicker: '1.3', title: "Aula Besar Banteng, Lascaux", sub: "lukisan dalam kegelapan, dan untuk apa semua itu",
    body: `
      ${plate(2)}
      <p class="lede">Pada ${L.found} empat remaja menemukan gua Lascaux di Dordogne, Prancis. Ruang pertamanya, <b>Aula Banteng</b>, dilukisi aurochs (sapi liar, yang terbesar sepanjang sekitar ${L.bull} m), kuda, dan rusa, 15,000–13,000 SM.</p>
      <p>Hewan-hewan itu saling tumpang tindih dan berlari ke segala arah, tanpa garis dasar. Banyak yang ditampilkan dalam <b>perspektif terpilin</b>: badan dari samping, tanduk diputar menghadap penonton, setiap bagian dari sisi yang paling mudah dikenali. Para pelukis memakai pigmen mineral (oker untuk merah dan kuning, mangan dan arang untuk hitam), dioleskan dengan bantalan, kuas, dan dengan meniup, bekerja dengan cahaya lampu batu yang membakar lemak hewan. Garis tepinya mengikuti tonjolan batuan.</p>
      <p>Untuk apa semua itu? Orang tidak tinggal jauh di dalam gua, jadi lukisan-lukisan itu dibuat untuk hal lain. Tafsir berubah seiring bukti: <b>sihir perburuan</b> (menurut Henri Breuil, agar perburuan berhasil), tetapi hewan yang dilukis bukan terutama yang menurut tulang-belulang dimakan (rusa kutub); sistem tanda dan pasangan jantan-betina (André Leroi-Gourhan); <b>perdukunan</b>, gua sebagai jalan menuju dunia roh, dibangun di atas analogi etnografis dengan pemburu-pengumpul yang masih hidup (David Lewis-Williams). Tak satu pun terbukti.</p>
      <p>Napas dan lampu para pengunjung merusak lukisan, dan gua ditutup untuk umum pada ${L.closed}; orang kini mengunjungi replikanya. Gambar ini membawa lampu masuk; ${red('frieze')} muncul dari kegelapan saat lampu lewat.</p>`,
    cam: { target: [ST.lascaux, 1.8, -1.0], az: 6, el: 10, dist: 25 }, lit: 'frieze', look: {}, scene: 'lascaux',
    fig: "Sebuah lampu di Aula Banteng",
  },
  {
    kicker: '1.3', title: "Stonehenge", sub: "lingkaran batu yang sejajar dengan matahari",
    body: `
      ${plate(8)}
      <p class="lede">Dibangun dan dibangun ulang selama seribu tahun di Dataran Salisbury, c. 2500–1600 SM menurut penanggalan CED: cincin batu tegak dalam parit dan tanggul melingkar.</p>
      <ul>
        <li><b>Lingkaran sarsen</b>, selebar sekitar ${H.d} m: ${H.sarsens} batu tegak dari batu pasir setempat (sarsen, dari West Woods sekitar ${H.sarsenKm} km di utara) yang menopang cincin ambang.</li>
        <li>Di dalamnya, <b>tapal kuda dari ${H.trilithons} trilithon</b>, masing-masing dua batu tegak dan satu ambang, yang tertinggi di belakang.</li>
        <li><b>Bluestone</b> yang lebih kecil, diseret atau dirakit dari Bukit Preseli di Wales, sekitar ${H.bluestoneKm} km jauhnya.</li>
      </ul>
      <p>Ini adalah konstruksi <b>tiang-dan-balok</b>, dan para pembangunnya menyambung batu seperti tukang kayu menyambung kayu: sambungan <b>purus-dan-lubang</b> (mortise-and-tenon) mengunci ambang pada batu tegak, dan sambungan lidah-dan-alur mengunci ambang satu sama lain.</p>
      <p>Sumbunya menunjuk ke <b>matahari terbit pertengahan musim panas</b> (sekitar ${H.axis}° ke timur dari utara), melewati Heel Stone, dan ke arah sebaliknya ke matahari terbenam pertengahan musim dingin: kesadaran akan siklus astronomi, seperti yang dirumuskan CED. Apakah ini kalender, kuil matahari, pemakaman (kuburan kremasi diletakkan di sana), tempat penyembuhan (bluestone dipercaya menyembuhkan)? Penanggalan radiokarbon, studi tentang sumber batu-batu dan tentang Durrington Walls di dekatnya (lingkaran kayu besar dan desa, mungkin rumah para pembangun) terus mengubah jawabannya.</p>
      <p>Gambar ini memutar satu tahun: titik terbit matahari bergerak di sepanjang cakrawala dan sejajar dengan ${red('axis')} pada pertengahan musim panas.</p>`,
    cam: { target: [ST.henge + 6, 0, 0.3], az: 0, el: 58, dist: 66 }, lit: 'sun', look: {}, scene: 'henge',
    fig: "Matahari terbit pertengahan musim panas pada sumbu",
  },
];

const workPlate = n => ({ text: `${work(n).title}. ${[work(n).place, work(n).culture].filter(Boolean).join(', ')}. ${work(n).date}. ${work(n).medium}.`, facts: () => [['date', work(n).date], ['medium', work(n).medium]] });

export const PLATES = {
  ...Object.fromEntries(Object.keys(M.SITE).map(n => [`w${n}`, workPlate(+n)])),
  ...Object.fromEntries(M.STRATA.map((L, i) => [`layer${i}`, { text: `${L.name}: ${L.bp}.${L.slabs ? " Penanggalan radiokarbon dari arang dan cangkang telur burung unta di lapisan ini (Wendt 1976)." : " Skema galian, bukan penampang terukur."}`, facts: () => [['age', L.bp]] }])),
  slabs: { text: `${M.SLABS} lempeng bercat: hewan dari arang, oker, dan putih, pada batu yang dibawa ke dalam gua. Kini di Museum Nasional Namibia, Windhoek.`, facts: () => [['found', "1969 (Wendt)"], ['dated', M.STRATA[2].bp]] },
  ambum: { text: "Batu Ambum: greywacke, digosok menjadi makhluk berhidung panjang dengan lengan terlipat. Ekidna, embrio, leluhur: maknanya tidak pasti.", facts: () => [['height', `sekitar ${M.AMBUM.cm} cm`], ['date', work(9).date]] },
  snout: { text: "Moncong: panjang dan berbentuk tabung, melengkung ke bawah dari kepala berkubah. Moncong ini mengingatkan pada moncong echidna, paruh burung, atau embrio yang meringkuk; tidak ada yang tahu mana yang dimaksud.", facts: () => [['height', `sekitar ${M.AMBUM.cm} cm`]] },
  faces: { text: "Satu kepala, dua wajah berdampingan: dua hidung, dua mulut, dan tiga mata, dengan mata tengah dipakai bersama. Dibaca sebagai dualitas atau transformasi, bagian dari agama syamanistik.", facts: () => [['faces', '2'], ['eyes', '3']] },
  tlatilco: { text: "Patung Tlatilco: tanah liat buatan tangan, pinggul lebar, lengan kecil, dan kepala dengan dua wajah dan tiga mata. Dikubur bersama orang mati.", facts: () => [['date', work(10).date], ['medium', work(10).medium]] },
  sacrum: { text: "Tulang kelangkang unta yang telah punah, diukir pada ujungnya dengan lubang hidung sehingga tulang itu terbaca sebagai kepala anjing.", facts: () => [['found', "1870, Tequixquiac"], ['date', work(3).date]] },
  water: { text: `Sahara yang hijau: danau dan padang rumput selama Periode Lembap Afrika, sekitar ${-M.SAHARA.wet[0]}–${-M.SAHARA.wet[1]} SM, mengering sesudahnya.`, facts: s => [['year', M.fmtYear(M.saharaYear(M.U(s, 'tassili')))]] },
  runner: { text: "Perempuan bertanduk yang berlari: tanduk, tubuh berbintik, lengan dan kaki berumbai, di tengah langkah. Pigmen pada batu di Tassili n’Ajjer.", facts: () => [['date', work(4).date], ['medium', work(4).medium]] },
  beaker: { text: `Gelas dengan motif ibeks, dari pemakaman di Susa: terakota berlukis berdinding tipis, tinggi ${B.h} cm dan lebar ${B.d} cm.`, facts: () => [['height', `${B.h} cm`], ['date', work(5).date]] },
  ...Object.fromEntries(M.REGISTERS.map(r => [r.key, { text: `${r.name}: salah satu register bercat pada gelas, hewan yang disederhanakan menjadi bentuk geometris yang membungkus cangkir.`, facts: () => [['register', r.name]] }])),
  stele: { text: "Stela antropomorfik: lempeng batu pasir dengan wajah, tali ganda, sabuk, dan belati bermata dua dalam relief rendah.", facts: () => [['date', work(6).date], ['medium', work(6).medium]] },
  cong: { text: `Cong batu giok: ${C.tiers} tingkat, persegi di luar dengan wajah-wajah di sudutnya, lubang bundar dibor dari kedua ujung.`, facts: () => [['date', work(7).date], ['culture', "Liangzhu"]] },
  bore: { text: "Lubang bulat, dibor dari kedua ujung dengan tabung atau bor dan pasir basah. Bulat di dalam persegi: teks-teks kemudian mengaitkan lingkaran dengan langit, persegi dengan bumi.", facts: () => [['drilled', "dari kedua ujung"]] },
  saw: { text: `Abrasi: giok (${C.mohsJade} pada skala Mohs) lebih keras daripada besi (${C.mohsIron}), sehingga digergaji dan digosok dengan pasir abrasif, bukan diukir.`, facts: () => [['jade', `Mohs ${C.mohsJade}`], ['iron', `Mohs ${C.mohsIron}`]] },
  lapita: { text: `Tembikar Lapita menyebar ke timur, pulau demi pulau, dari Kepulauan Bismarck (sekitar ${-M.LAPITA[0].y} SM) sampai Samoa (sekitar ${-M.LAP.to} SM). Tanggalnya perkiraan.`, facts: s => { const y = M.lapYear(M.U(s, 'lapita')), r = M.LAPITA.filter(p => p.y <= y); return [['year', M.fmtYear(y)], ['latest', r.length ? r.sort((a, b) => b.y - a.y)[0].name : '—']]; } },
  shard: { text: `${work(11).title}, Kepulauan Reef: bagian dinding periuk yang dihias sebelum dibakar dengan cap bergigi, deretan titik yang ditekan dengan alat bergerigi, di sini membentuk pita dan sebuah wajah yang digayakan.`, facts: () => [['date', work(11).date], ['technique', "cap bergigi"]] },
  frieze: { text: `Aula Banteng: aurochs, kuda, dan rusa yang saling tumpang tindih di dinding dan langit-langit, banteng terbesar sepanjang sekitar ${L.bull} m.`, facts: () => [['found', `${L.found}`], ['closed', `${L.closed}`]] },
  lamp: { text: "Lampu batu: batu berongga yang menampung lemak hewan dan sumbu. Para pelukis bekerja jauh di dalam gua dengan cahayanya.", facts: () => [['fuel', "lemak hewan"]] },
  circle: { text: `Lingkaran sarsen: selebar sekitar ${H.d} m, ${H.sarsens} batu tegak dan cincin ambang menerus, dikunci dengan sambungan purus-dan-lubang serta lidah-dan-alur.`, facts: () => [['diameter', `sekitar ${H.d} m`], ["sarsen dari", `sekitar ${H.sarsenKm} km`]] },
  trilithons: { text: `${H.trilithons} trilithon, dalam tapal kuda yang terbuka ke arah matahari terbit pertengahan musim panas, yang tertinggi di ujung tertutup.`, facts: () => [['trilithons', `${H.trilithons}`]] },
  earthwork: { text: `Gundukan tanah, fase pertama monumen: parit melingkar dengan tanggul di sisi dalamnya, selebar sekitar ${2 * P.ditchR} m dan terbuka ke arah timur laut, ${P.aubrey} lubang Aubrey di dalam tanggul, dan Avenue, dua tanggul berjarak sekitar ${P.avenue} m yang memanjang di sepanjang sumbu.`, facts: () => [['enclosure', `selebar sekitar ${2 * P.ditchR} m`], ["Heel Stone", `sejauh sekitar ${P.heel} m`]] },
  bluestones: { text: `Batu biru (bluestone), batu-batu yang lebih kecil yang dibawa dari Bukit Preseli di Wales, sekitar ${H.bluestoneKm} km jauhnya: satu lingkaran di dalam batu sarsen dan satu bentuk tapal kuda di dalam trilithon.`, facts: () => [['from', `sekitar ${H.bluestoneKm} km`], ['height', `sekitar ${P.blueH} m`]] },
  heel: { text: "Heel Stone, di luar lingkaran pada sumbu: dari pusat, matahari pertengahan musim panas terbit di dekatnya.", facts: () => [['on', "sumbu titik balik matahari"]] },
  sun: { text: `Matahari terbit sepanjang satu tahun: arahnya berayun antara sekitar 130° (pertengahan musim dingin) dan sekitar ${H.axis}° (pertengahan musim panas) ke timur dari utara.`, facts: s => { const u = M.U(s, 'henge'); return [['month', M.monthOf(u)], ["arah matahari terbit", `${Math.round(M.sunBearing(u))}°`]]; } },
};
