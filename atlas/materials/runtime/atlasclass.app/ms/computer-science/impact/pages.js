// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js. Every innovation, place, data set and person is hypothetical.
import * as M from './model.js';
import { ST } from './world.js';

const n0 = v => v.toLocaleString('en-US');
const pc = v => `${Math.round(v * 100)}%`;
const S = M.SHARE, C = M.CROWD;
const [V0, V1, V2] = M.PLACES;
const bySeen = M.EFFECTS.filter(e => e.ring === 2);

export const PAGES = [
  {
    kicker: "Bab 5", title: "Impak pengkomputeran", sub: "kesan, akses, bias, undang-undang dan keselamatan",
    body: `
      <p class="lede">Inovasi pengkomputeran dibina untuk sesuatu tujuan. Ia digunakan untuk orang lain, oleh orang yang tidak pernah ditemui pembinanya, dengan kesan yang tidak dirancang oleh sesiapa.</p>
      <p>Rajah menunjukkan satu perlindungan yang menjadikan Internet cukup selamat untuk perbankan dan perubatan: <b>penyulitan kunci awam</b>. Penerima mengedarkan mangga terbuka (biru), iaitu <b>kunci awam</b>nya. Sesiapa sahaja boleh menutupnya pada mesej, tetapi hanya <b>kunci persendirian</b> penerima (merah) yang membukanya. Pencuri dengar pada rangkaian melihat kotak itu lalu dan hanya membaca teks yang diacak: <code>${M.MSG.cipher}</code>.</p>
      <p>Bab ini ialah Idea Besar ${M.EXAM.big} AP Computer Science Principles, <b>Impak Pengkomputeran</b>: ${M.EXAM.weight} daripada ${M.EXAM.mcq} soalan aneka pilihan dalam peperiksaan. Ia merangkumi bagaimana sesuatu inovasi boleh membantu dan memudaratkan (5.1), siapa yang mempunyai akses kepada pengkomputeran (5.2), bias (5.3), menyelesaikan masalah pada skala besar dengan ramai orang (5.4), undang-undang dan etika bahan digital (5.5), dan memastikan data serta peranti selamat (5.6).</p>
      <p>Lima soalan peperiksaan datang sebagai satu set tentang petikan bacaan yang menerangkan satu inovasi pengkomputeran: apa yang dilakukannya, data yang digunakannya, dan kesannya. Setiap inovasi dalam bab ini ialah hipotesis, dibina untuk menunjukkan satu idea.</p>`,
    cam: { target: [ST.pk, 0.5, 0], az: -8, el: 8, dist: 42 }, lit: 'pubkey', look: {}, scene: 'pk',
    fig: "Kotak berkunci, kunci awam dan kunci persendirian",
  },
  {
    kicker: '5.1', title: "Kesan bermanfaat dan memudaratkan", sub: "satu kesan, dua pandangan",
    body: `
      <p class="lede"><b>Orang mencipta inovasi pengkomputeran</b>, dan cara orang menyelesaikan tugas berubah untuk menggunakannya.</p>
      <p>Rajah mengikuti sebuah apl navigasi hipotesis. Tujuannya, gelang dalam, ialah ${M.EFFECTS[0].text}. Dalam gelang seterusnya, cara orang melakukan tugas berubah: firma penghantaran merancang laluan mereka dengannya, dan pemandu berhenti mempelajari jalan.</p>
      <p>Gelang luar memegang kesan yang tidak dirancang oleh sesiapa. <b>Tidak semua kesan sesuatu inovasi pengkomputeran dijangka lebih awal.</b> Apl itu menghantar ${bySeen[0].text.replace('traffic routed', 'traffic')}; ia merekodkan ke mana telefon pergi; data lalu lintasnya ternyata membantu perancang bandar.</p>
      <p><b>Satu kesan boleh dilihat sebagai bermanfaat dan memudaratkan sekali gus</b>, oleh orang yang berlainan atau bahkan oleh orang yang sama. Lalu lintas yang dihantar ke jalan yang sunyi ialah perjalanan yang lebih singkat bagi pemandu dan bunyi bising bagi orang yang tinggal di situ (jubin separuh merah, separuh biru). Pemandu yang berhenti mempelajari jalan menjimatkan usaha, dan tersesat apabila telefonnya mati.</p>
      <p>Kemajuan dalam pengkomputeran juga telah menjana dan meningkatkan <b>kreativiti dalam bidang lain</b>, seperti perubatan, kejuruteraan, komunikasi dan seni: instrumen baharu, jenis imej baharu, cara baharu untuk memodelkan reka bentuk sebelum ia dibina.</p>`,
    cam: { target: [ST.fx, 0, 0.6], az: -6, el: 28, dist: 48 }, lit: 'effects', look: {}, scene: 'fx',
    fig: "Kesan sesebuah apl yang merebak",
  },
  {
    kicker: '5.1', title: "Melangkaui tujuan asal", sub: "kegunaan yang tidak dirancang oleh sesiapa",
    body: `
      <p class="lede">Inovasi pengkomputeran boleh digunakan dengan cara yang tidak dimaksudkan pada asalnya oleh penciptanya.</p>
      <p>CED memberikan tiga contoh. <b>World Wide Web</b> pada asalnya hanya bertujuan untuk pertukaran maklumat yang pantas dan mudah dalam komuniti saintifik. <b>Pengiklanan bersasar</b> membantu perniagaan, tetapi boleh disalahgunakan pada peringkat individu dan agregat. <b>Pembelajaran mesin dan perlombongan data</b> telah memungkinkan inovasi dalam perubatan, perniagaan dan sains, tetapi maklumat yang ditemui dengan cara ini juga telah digunakan untuk mendiskriminasi kumpulan individu.</p>
      <p><b>Perkongsian pantas</b> sesuatu aturcara, atau menjalankannya dengan sejumlah besar pengguna, boleh membawa impak yang ketara melangkaui tujuan atau kawalan asal pengaturcara. Dalam rajah, setiap pengguna menghantar aturcara itu kepada ${S.fan} orang lagi. Selepas ${S.gens} pusingan, ${M.USERS} orang memilikinya; pengaturcara memikirkan ${S.foreseen + 1} pusingan yang pertama, dan ${M.UNINTENDED} pengguna (merah) menggunakannya untuk kegunaan yang tidak dimaksudkan oleh sesiapa.</p>
      <p>Sesetengah kegunaan itu mungkin memudaratkan masyarakat, ekonomi atau budaya. <b>Pengaturcara yang bertanggungjawab</b> cuba memikirkan cara inovasi mereka boleh digunakan secara tidak dimaksudkan, serta kesan bermanfaat dan memudaratkan kegunaan itu. Tetapi <b>seorang pengaturcara tidak mungkin memikirkan semua cara</b> sesuatu inovasi boleh digunakan.</p>
      <p>Kesan yang tidak dimaksudkan tidak semuanya memudaratkan. Inovasi pengkomputeran sering mempunyai <b>kesan bermanfaat yang tidak dimaksudkan</b> dengan membawa kepada kemajuan dalam bidang lain.</p>`,
    cam: { target: [ST.spread, -0.1, 0], az: -4, el: 4, dist: 44 }, lit: 'users', look: {}, scene: 'spread',
    fig: "Satu aturcara dikongsi, pusingan demi pusingan",
  },
  {
    kicker: '5.2', title: "Jurang digital", sub: "siapa yang dalam talian, dan siapa yang tidak",
    body: `
      <p class="lede"><b>Jurang digital</b> merujuk kepada perbezaan akses kepada peranti pengkomputeran dan Internet, berdasarkan ciri sosioekonomi, geografi atau demografi.</p>
      <p>Akses Internet berbeza mengikut pendapatan dan kekayaan, tempat orang tinggal, ciri seperti umur, dan antara negara. Rajah menunjukkan tiga tempat hipotesis, masing-masing ${V0.homes} rumah: ${V0.on} dalam talian di ${V0.name}, ${V1.on} di ${V1.name}, ${V2.on} di ${V2.name}, tempat rangkaian hanya sampai ke pinggirnya.</p>
      <p>Jurang itu boleh menjejaskan <b>kumpulan dan individu</b>: seluruh lembah tanpa talian, atau seorang pelajar di bandar yang bersambung yang keluarganya tidak mempunyai komputer di rumah.</p>
      <p>Ia menimbulkan isu <b>ekuiti, akses dan pengaruh</b>, baik di peringkat global mahupun tempatan. Orang yang di luar talian mungkin ketinggalan pekerjaan, kerja sekolah, penjagaan kesihatan dan perkhidmatan kerajaan yang beralih ke dalam talian, dan keperluan serta pandangan mereka mungkin kurang diambil kira di tempat keputusan dibuat dalam talian.</p>
      <p>Jurang digital <b>dipengaruhi oleh tindakan individu, organisasi dan kerajaan</b>. Dalam rajah, sebuah kerajaan atau organisasi membina talian ke lembah (merah), dan ${V2.after} daripada ${V2.homes} rumahnya masuk ke dalam talian. Perpustakaan yang meminjamkan komputer riba, syarikat yang menetapkan harga perkhidmatannya, keluarga yang memilih pelan: setiap satu menggerakkan jurang itu.</p>`,
    cam: { target: [ST.divide, -1.2, 0.6], az: -4, el: 36, dist: 44 }, lit: 'newline', look: {}, scene: 'divide',
    fig: "Rumah dalam talian, dan talian baharu",
  },
  {
    kicker: '5.3', title: "Bias pengkomputeran", sub: "model mempelajari apa yang ditunjukkan kepadanya",
    body: `
      <p class="lede">Inovasi pengkomputeran boleh mencerminkan bias manusia yang sedia ada, kerana <b>bias yang ditulis ke dalam algoritma</b> atau <b>bias dalam data</b> yang digunakan oleh inovasi itu.</p>
      <p>Dalam rajah (hipotesis), sesebuah populasi mempunyai ${M.POP.a} orang dalam kumpulan A dan ${M.POP.b} orang dalam kumpulan B. Data latihan untuk sebuah model, katakan pembantu suara, dikumpulkan secara tidak sekata: ${M.TRAIN.a} daripada A dan hanya ${M.TRAIN.b} daripada B. Kumpulan B ialah ${pc(M.POP_B)} populasi dan ${pc(M.TRAIN_B)} daripada apa yang dipelajari oleh model itu.</p>
      <p>Apabila diuji pada ${M.TEST.n} orang baharu daripada setiap kumpulan, model itu betul bagi ${M.TEST.a} dalam kumpulan A dan hanya ${M.TEST.b} dalam kumpulan B. Tiada sesiapa menulis “layan kumpulan B dengan lebih buruk” ke dalam kod. Bias itu masuk bersama data.</p>
      <p><b>Bias boleh tertanam pada semua peringkat pembangunan perisian</b>: dalam masalah yang dipilih, data yang dikumpulkan, cara data dilabel, apa yang diberi ganjaran oleh algoritma, dan cara keputusan diuji.</p>
      <p><b>Pengaturcara harus mengambil tindakan untuk mengurangkan bias</b> dalam algoritma yang digunakan untuk inovasi pengkomputeran, sebagai cara menentang bias manusia yang sedia ada: kumpulkan data yang mewakili semua orang yang akan dilayani oleh inovasi itu, dan uji keputusan bagi setiap kumpulan, bukan hanya secara purata.</p>`,
    cam: { target: [ST.bias - 0.4, -0.6, 0], az: -4, el: 30, dist: 44 }, lit: 'training', look: {}, scene: 'bias',
    fig: "Sampel yang condong, output yang condong",
  },
  {
    kicker: '5.4', title: "Pengumpulan sumber ramai (crowdsourcing)", sub: "menyelesaikan masalah pada skala besar",
    body: `
      <p class="lede"><b>Pengumpulan sumber ramai (crowdsourcing)</b> ialah amalan mendapatkan input atau maklumat daripada ramai orang melalui Internet.</p>
      <p>Dalam rajah, satu pengiraan burung hipotesis: ${C.devices} sukarelawan masing-masing menghantar ${C.each} pemerhatian daripada telefon mereka, ${C.devices} × ${C.each} = ${M.CROWD_TOTAL} laporan, lebih banyak daripada yang dapat dikumpulkan oleh beberapa penyelidik seorang diri. Setiap laporan kecil; bersama-sama ia meliputi seluruh wilayah.</p>
      <p>Itulah <b>sains warga</b>: penyelidikan saintifik yang dijalankan sepenuhnya atau sebahagiannya oleh individu yang tersebar, ramai antaranya mungkin bukan saintis, yang menyumbang data berkaitan kepada penyelidikan menggunakan peranti pengkomputeran mereka sendiri. Sains telah terkesan oleh penggunaan sains teragih dan sains warga untuk menyelesaikan masalah saintifik.</p>
      <p>Akses yang meluas kepada maklumat dan data awam memudahkan <b>pengenalpastian masalah, pembangunan penyelesaian, dan penyebaran keputusan</b>. Keupayaan manusia dapat dipertingkat melalui <b>kolaborasi melalui pengkomputeran</b>.</p>
      <p>Pengumpulan sumber ramai juga menawarkan model baharu untuk kolaborasi, seperti <b>menghubungkan perniagaan atau tujuan sosial dengan pembiayaan</b>: ramai orang masing-masing menderma sedikit, dalam talian, kepada projek yang mereka mahu wujud.</p>`,
    cam: { target: [ST.crowd, 0, 0], az: -4, el: 30, dist: 40 }, lit: 'project', look: {}, scene: 'crowd',
    fig: "Banyak laporan yang bertambah",
  },
  {
    kicker: '5.5', title: "Harta intelek", sub: "menyalin itu mudah; pemilikan kekal",
    body: `
      <p class="lede">Bahan yang dicipta pada komputer ialah <b>harta intelek</b> penciptanya atau sesebuah organisasi.</p>
      <p>Karya digital boleh disalin dengan sempurna, dengan kos yang hampir tiada, dan dihantar ke mana-mana dalam beberapa saat. Dalam rajah, ${M.COPIES} salinan yang serupa meninggalkan yang asal. <b>Kemudahan akses dan pengedaran</b> itu menimbulkan kebimbangan harta intelek tentang pemilikan, nilai dan penggunaan: siapa yang memiliki salinan, berapa nilai karya itu apabila salinan percuma, dan siapa yang boleh menggunakannya, serta bagaimana.</p>
      <p>Langkah harus diambil untuk <b>melindungi harta intelek</b>: lesen yang menyatakan apa yang boleh dilakukan oleh orang lain, dan berhati-hati tentang tempat karya dikongsi.</p>
      <p>Penggunaan bahan yang dicipta oleh orang lain <b>tanpa kebenaran dan dikemukakan sebagai milik sendiri ialah plagiarisme</b>, dan mungkin membawa akibat undang-undang. Dalam rajah, salinan ${M.PLAGIARIZED + 1} dicabut nama penciptanya dan nama lain dipasang (merah).</p>
      <p>Penggunaan bahan yang dicipta oleh orang selain anda <b>sentiasa harus dipetik</b>, walaupun penggunaannya dibenarkan.</p>`,
    cam: { target: [ST.ip - 0.6, -0.2, 0], az: -6, el: 6, dist: 40 }, lit: 'copies', look: {}, scene: 'ip',
    fig: "Salinan, dipetik dan tidak",
  },
  {
    kicker: '5.5', title: "Menggunakan karya orang lain secara sah", sub: "Creative Commons, sumber terbuka, akses terbuka",
    body: `
      <p class="lede">Beberapa cara sah untuk menggunakan bahan yang dicipta oleh orang lain, daripada CED:</p>
      <p><b>Creative Commons</b>: lesen hak cipta awam yang membolehkan pengedaran bebas sesebuah karya yang sebaliknya dilindungi hak cipta. Ia digunakan apabila pencipta kandungan mahu memberi orang lain hak untuk berkongsi, menggunakan dan membina atas karya yang telah dicipta. Dalam rajah, karya baharu (merah) dibina atas karya yang berlesen.</p>
      <p><b>Sumber terbuka</b>: aturcara yang disediakan secara bebas dan boleh diedarkan semula serta diubah suai. Dalam rajah, satu salinan aturcara dibuat dan satu barisnya diubah.</p>
      <p><b>Akses terbuka</b>: hasil penyelidikan dalam talian yang bebas daripada sebarang sekatan akses, dan bebas daripada banyak sekatan penggunaan, seperti sekatan hak cipta atau lesen. Pembaca mencapai kertas kerja itu tanpa sebarang halangan.</p>
      <p>Creative Commons, sumber terbuka dan akses terbuka telah <b>membolehkan akses yang luas kepada maklumat digital</b>. Ia tidak menamatkan kewajipan memetik: bahan yang dibuat oleh orang lain tetap dikreditkan.</p>`,
    cam: { target: [ST.lic, 0, 0], az: -4, el: 12, dist: 42 }, lit: 'cc', look: {}, scene: 'lic',
    fig: "Tiga cara berkongsi",
  },
  {
    kicker: '5.5', title: "Kebimbangan undang-undang dan etika", sub: "apabila pengkomputeran digunakan untuk memudaratkan",
    body: `
      <p class="lede">Seperti mana-mana teknologi atau medium, <b>menggunakan pengkomputeran untuk memudaratkan individu atau kumpulan orang</b> menimbulkan kebimbangan undang-undang dan etika.</p>
      <p>Contoh CED bagi inovasi yang menimbulkan kebimbangan sedemikian: pembangunan perisian yang membolehkan <b>akses kepada muat turun dan penstriman media digital</b> (ia boleh berkongsi karya yang pemiliknya tidak bersetuju untuk dikongsi); pembangunan <b>algoritma yang mengandungi bias</b> (5.3); dan kewujudan <b>peranti pengkomputeran yang mengumpul dan menganalisis data dengan memantau aktiviti secara berterusan</b>.</p>
      <p>Rajah ini ialah yang terakhir: penderia rumah hipotesis yang mengambil satu bacaan setiap ${M.MON.every} saat. Itu ialah ${n0(M.PER_HOUR)} bacaan sejam dan ${n0(M.PER_DAY)} sehari, tentang orang di dalam rumah, dihantar ke pelayan sebuah syarikat yang mungkin tidak pernah mereka lihat.</p>
      <p>Pengkomputeran boleh memainkan peranan dalam <b>isu sosial dan politik</b>, yang seterusnya sering menimbulkan kebimbangan undang-undang dan etika: siapa yang boleh melihat data, siapa yang menentukan apa yang ditunjukkan, siapa yang didengar.</p>
      <p>Dan <b>jurang digital</b> (5.2) menimbulkan kebimbangan etika berkaitan pengkomputeran: siapa yang mendapat manfaat, dan siapa yang tertinggal.</p>`,
    cam: { target: [ST.mon, 0.4, 0], az: -8, el: 14, dist: 40 }, lit: 'log', look: {}, scene: 'mon',
    fig: "Peranti yang tidak pernah berhenti merekod",
  },
  {
    kicker: '5.6', title: "Maklumat boleh kenal pasti peribadi", sub: "apa yang dikumpulkan, dan mengapa",
    body: `
      <p class="lede"><b>Maklumat boleh kenal pasti peribadi</b> (PII) ialah maklumat tentang seseorang individu yang mengenal pasti, menghubungkan, mengaitkan atau menerangkannya.</p>
      <p>Contoh PII: nombor Keselamatan Sosial, umur, bangsa, nombor telefon, maklumat perubatan, maklumat kewangan, dan data biometrik (cap jari, wajah).</p>
      <p>Banyak daripadanya dikumpulkan apabila orang menggunakan pengkomputeran. <b>Enjin carian</b> boleh merekod dan menyimpan sejarah carian, dan menggunakannya untuk mencadangkan laman web atau untuk pemasaran bersasar. <b>Laman web</b> boleh merekod siapa yang telah melihat halamannya. <b>Peranti, laman web dan rangkaian</b> boleh mengumpul lokasi pengguna; aturcara boleh merekod ke mana anda pernah pergi, bagaimana anda sampai ke sana, dan berapa lama anda tinggal.</p>
      <p>Sebahagian daripadanya membantu pengguna. PII dan maklumat lain yang diletakkan dalam talian boleh digunakan untuk <b>meningkatkan pengalaman dalam talian pengguna</b>, dan PII yang disimpan dalam talian boleh <b>memudahkan pembelian dalam talian</b>: alamat dan kad sudah diisi.</p>
      <p>Teknologi membolehkan pengumpulan, penggunaan dan eksploitasi maklumat tentang, oleh dan untuk individu, kumpulan dan institusi. Rajah ini ialah sebuah pekan hipotesis yang mempunyai ${M.TOWN} orang: halaman seterusnya menunjukkan betapa sedikitnya yang diperlukan untuk memilih salah seorang daripada mereka.</p>`,
    cam: { target: [ST.pii + 1.8, -0.6, 0], az: -4, el: 40, dist: 44 }, lit: 'town', look: {}, scene: 'pii',
    fig: "Sebuah pekan yang penuh dengan orang",
  },
  {
    kicker: '5.6', title: "Data yang bertambah", sub: "pengagregatan, dan apa yang tidak boleh dipadam",
    body: `
      <p class="lede">Data peribadi yang berasingan, seperti <b>geolokasi, kuki dan sejarah pelayaran</b>, boleh diagregatkan untuk mencipta pengetahuan tentang seseorang individu.</p>
      <p>Dalam rajah, setiap keping sendirian sepadan dengan ramai orang. ${M.CLUES[0].what[0].toUpperCase() + M.CLUES[0].what.slice(1)} (${M.CLUES[0].says}) meninggalkan ${M.LEFT[1]} daripada ${M.TOWN}; ${M.CLUES[1].what} (${M.CLUES[1].says}) meninggalkan ${M.LEFT[2]}; ${M.CLUES[2].what} (${M.CLUES[2].says}) meninggalkan ${M.LEFT[3]}: ${M.TOWN} ÷ ${M.CLUES.map(c => c.keep).join(' ÷ ')} = ${M.LEFT[3]}. <b>Menggabungkan</b> maklumat yang disiarkan di media sosial dengan sumber lain boleh digunakan untuk <b>menyimpulkan maklumat peribadi</b> tentang anda.</p>
      <p>Maklumat yang diletakkan dalam talian boleh digunakan dengan cara yang tidak dimaksudkan dan mungkin memudaratkan: e-mel boleh dipanjangkan, siaran dikongsi semula, media sosial dilihat oleh bakal majikan. <b>Setelah maklumat diletakkan dalam talian, ia sukar dipadam.</b></p>
      <p>PII boleh digunakan untuk <b>menghendap</b> atau <b>mencuri identiti</b> seseorang, atau untuk membantu merancang jenayah lain. <b>Kurasi maklumat</b> oleh pihak komersial dan kerajaan boleh dieksploitasi jika privasi dan perlindungan lain diabaikan.</p>`,
    cam: { target: [ST.pii + 2.4, -0.2, 0], az: -6, el: 34, dist: 46 }, lit: 'identified', look: {}, scene: 'pii',
    fig: "Tiga keping data, seorang",
  },
  {
    kicker: '5.6', title: "Pengesahan", sub: "kata laluan yang kukuh dan pelbagai faktor",
    body: `
      <p class="lede"><b>Pengesahan</b> melindungi peranti dan maklumat daripada akses tanpa kebenaran. Contoh: kata laluan yang kukuh dan pengesahan berbilang faktor.</p>
      <p><b>Kata laluan yang kukuh</b> mudah diingat oleh pengguna tetapi sukar diteka oleh orang lain berdasarkan pengetahuan tentang pengguna itu: bukan nama haiwan peliharaan atau hari lahir. Panjang juga membantu: ${M.PW[0].what} mempunyai ${M.PW[0].sym}<sup>${M.PW[0].len}</sup> = ${n0(M.combos(M.PW[0]))} kemungkinan; kata laluan ${M.PW[1].what} mempunyai ${M.PW[1].sym}<sup>${M.PW[1].len}</sup>, lebih daripada ${n0(Math.floor(M.combos(M.PW[1]) / 1e12))} trilion.</p>
      <p><b>Pengesahan berbilang faktor</b> ialah kaedah kawalan akses komputer yang memberi akses kepada pengguna hanya selepas berjaya mengemukakan beberapa keping bukti yang berasingan, lazimnya dalam sekurang-kurangnya dua kategori: <b>pengetahuan</b> (sesuatu yang mereka tahu), <b>pemilikan</b> (sesuatu yang mereka miliki), dan <b>keturunan sifat</b> (sesuatu yang mereka ialah).</p>
      <p>Ia memerlukan sekurang-kurangnya dua langkah untuk membuka maklumat yang dilindungi, dan <b>setiap langkah menambah satu lapisan keselamatan baharu</b> yang mesti dipecahkan untuk mendapat akses tanpa kebenaran. Dalam rajah, pemilik (biru) melepasi kesemua ${M.LAYERS.length} lapisan. Penyerang (merah) yang mencuri kata laluan melepasi yang pertama dan dihentikan pada yang kedua: ia tiada telefon.</p>`,
    cam: { target: [ST.auth + 0.3, 0.6, 0], az: -12, el: 14, dist: 50 }, lit: 'layers', look: {}, scene: 'auth',
    fig: "Tiga lapisan, satu kata laluan yang dicuri",
  },
  {
    kicker: '5.6', title: "Penyulitan", sub: "simetri dan kunci awam",
    body: `
      <p class="lede"><b>Penyulitan</b> ialah proses mengekod data untuk menghalang akses tanpa kebenaran. <b>Penyahsulitan</b> ialah proses menyahkod data itu.</p>
      <p><b>Penyulitan kunci simetri</b> melibatkan satu kunci untuk penyulitan dan penyahsulitan (lorong bawah: satu salinan kunci kelabu yang sama di setiap hujung). Ia berfungsi, tetapi kedua-dua pihak mesti berkongsi kunci itu dahulu, tanpa sesiapa lain mendapat salinannya.</p>
      <p><b>Penyulitan kunci awam</b> memasangkan <b>kunci awam</b> untuk penyulitan dengan <b>kunci persendirian</b> untuk penyahsulitan (lorong atas). Penghantar tidak memerlukan kunci persendirian penerima untuk menyulitkan mesej, tetapi kunci persendirian penerima diperlukan untuk menyahsulitkannya. Kunci awam boleh diberikan kepada sesiapa sahaja, kerana ia hanya boleh mengunci.</p>
      <p>Pada rangkaian, kedua-dua kotak kelihatan serupa: <code>${M.MSG.cipher}</code>, bukan <code>${M.MSG.plain}</code>. Matematik yang melakukan pengacakan berada di luar kursus dan peperiksaan; yang penting ialah kunci mana melakukan apa.</p>`,
    cam: { target: [ST.pk, -1.0, 0], az: -6, el: 6, dist: 50 }, lit: 'symmetric', look: { sym: 1 }, scene: 'pk',
    fig: "Penyulitan kunci simetri dan kunci awam",
  },
  {
    kicker: '5.6', title: "Pihak berkuasa sijil", sub: "kunci siapakah ini?",
    body: `
      <p class="lede"><b>Pihak berkuasa sijil</b> mengeluarkan <b>sijil digital</b> yang mengesahkan pemilikan kunci penyulitan yang digunakan dalam komunikasi selamat.</p>
      <p>Penyulitan kunci awam mempunyai satu titik lemah: penghantar mesti pasti bahawa mangga terbuka itu benar-benar datang daripada penerima. Penyerang boleh mengedarkan mangganya sendiri, membaca apa yang dikunci dengannya, lalu menyampaikan mesej itu.</p>
      <p>Pihak berkuasa sijil menyemak siapa pemilik sesuatu kunci awam dan mengeluarkan sijil yang menyatakannya. Dalam rajah, meterai pihak berkuasa itu bergerak bersama kunci awam; penghantar menyemak meterai itu sebelum menggunakan mangga.</p>
      <p>Sistem ini <b>berdasarkan model kepercayaan</b>: penghantar mempercayai sijil itu kerana ia mempercayai pihak berkuasa yang mengeluarkannya.</p>`,
    cam: { target: [ST.pk, 1.4, 0], az: -8, el: 8, dist: 46 }, lit: 'ca', look: { ca: 1 }, scene: 'pk',
    fig: "Sijil pada kunci awam",
  },
  {
    kicker: '5.6', title: "Perisian hasad dan kemas kini", sub: "virus, pengimbas, tampalan, kebenaran",
    body: `
      <p class="lede"><b>Perisian hasad</b> ialah perisian yang bertujuan merosakkan sistem pengkomputeran atau mengambil alih sebahagian kawalan ke atas operasinya.</p>
      <p><b>Virus komputer</b> ialah aturcara berniat jahat yang boleh menyalin dirinya dan memperoleh akses kepada komputer dengan cara tanpa kebenaran. Virus sering <b>melekatkan diri pada aturcara yang sah</b> dan mula berjalan sendiri. Dalam rajah, satu datang bersama muat turun percuma yang tidak boleh dipercayai, melekat pada ${M.PROGS[1]}, dan menyalin dirinya ke ${M.PROGS.slice(2).join(', ').replace(/, (?=[^,]*$)/, ' and ')}.</p>
      <p><b>Perisian pengimbasan virus dan perisian hasad</b> boleh membantu melindungi sistem pengkomputeran daripada jangkitan: sapuan biru mencari dan membuang salinan itu.</p>
      <p><b>Semua sistem dunia sebenar mempunyai ralat atau kecacatan reka bentuk</b> yang boleh dieksploitasi untuk menjejaskannya (slot gelap). <b>Kemas kini perisian yang tetap</b> membantu membetulkan ralat yang boleh menjejaskan sesebuah sistem.</p>
      <p>Pengguna boleh mengawal <b>kebenaran</b> yang dimiliki aturcara untuk mengumpul maklumat pengguna, dan harus menyemak tetapan itu untuk melindungi privasi mereka: adakah apl lampu suluh memerlukan kenalan anda?</p>`,
    cam: { target: [ST.mal - 1, 0.6, 0], az: -6, el: 14, dist: 48 }, lit: 'virus', look: {}, scene: 'mal',
    fig: "Satu virus, satu imbasan dan satu kemas kini",
  },
  {
    kicker: '5.6', title: "Bagaimana akses tanpa kebenaran diperoleh", sub: "pancingan data, pengelogan kekunci, titik akses penyangak",
    body: `
      <p class="lede"><b>Pancingan data (phishing)</b> ialah teknik yang cuba memperdaya pengguna supaya memberikan maklumat peribadi, yang kemudian boleh digunakan untuk mengakses sumber dalam talian yang sensitif seperti akaun bank dan e-mel.</p>
      <p><b>Pengelogan kekunci</b> ialah penggunaan aturcara untuk merekod setiap ketukan kekunci yang dibuat oleh pengguna komputer bagi mendapat akses secara menipu kepada kata laluan dan maklumat sulit lain.</p>
      <p><b>Data yang dihantar melalui rangkaian awam boleh dipintas, dianalisis dan diubah.</b> Satu caranya ialah <b>titik akses penyangak</b>: titik akses wayarles yang memberi akses tanpa kebenaran kepada rangkaian selamat. Dalam rajah, ia mengambil nama kafe itu, “${M.NET.name}”; komputer riba menyambung kepadanya, dan setiap paket melaluinya, untuk dibaca dan diubah sebelum diteruskan.</p>
      <p><b>Pautan berniat jahat</b> boleh disamarkan pada halaman web atau dalam e-mel. <b>E-mel, lampiran, pautan dan borang yang tidak diminta</b> boleh digunakan untuk menjejaskan sesebuah sistem; ia boleh datang daripada penghantar yang tidak dikenali, atau daripada penghantar yang dikenali yang keselamatannya telah dijejaskan. <b>Muat turun yang tidak boleh dipercayai (sering percuma)</b> daripada laman perisian percuma atau perisian kongsi boleh mengandungi perisian hasad.</p>`,
    cam: { target: [ST.net - 0.5, 0.2, 0], az: -6, el: 10, dist: 46 }, lit: 'rogue', look: {}, scene: 'net',
    fig: "Titik akses penyangak",
  },
];

const pkFacts = s => { const p = M.pkAt(M.U(s, 'pk')); return p.shut > 0.5 && p.reveal < 0.5 ? M.MSG.cipher : M.MSG.plain; };
export const PLATES = {
  wire: { text: "Rangkaian antara penghantar dan penerima. Data padanya melalui mesin yang tidak dikawal oleh kedua-duanya.", facts: s => [["di atas wayar sekarang", pkFacts(s)]] },
  ends: { text: "Penghantar menulis mesej; penerima sahaja yang dimaksudkan untuk membacanya.", facts: () => [['message', M.MSG.plain]] },
  message: { text: "Mesej: teks biasa sebelum dikunci dan selepas dibuka, teks sifer di antaranya.", facts: s => [['now', pkFacts(s)]] },
  pubkey: { text: "Kunci awam penerima: mangga terbuka yang diberikannya kepada sesiapa sahaja. Menutupnya ialah penyulitan; ia tidak boleh dibuka semula tanpa kunci persendirian.", facts: () => [["digunakan untuk", 'encryption'], ["dikongsi dengan", 'anyone']] },
  prvkey: { text: "Kunci persendirian penerima. Ia tidak pernah meninggalkan penerima, dan ia satu-satunya kunci yang menyahsulit apa yang dikunci oleh kunci awam.", facts: () => [["digunakan untuk", 'decryption'], ["dikongsi dengan", "tiada sesiapa"]] },
  eve: { text: "Sesiapa pada laluan boleh menyalin apa yang melaluinya. Tanpa kunci persendirian, mereka hanya memegang teks sifer.", facts: () => [['sees', M.MSG.cipher]] },
  ca: { text: "Pihak berkuasa sijil mengeluarkan sijil digital yang mengesahkan bahawa kunci awam ini milik penerima. Penghantar mempercayainya kerana mempercayai pihak berkuasa itu.", facts: () => [['issues', "sijil digital"], ["berdasarkan", "model kepercayaan"]] },
  symmetric: { text: "Penyulitan kunci simetri: satu kunci menyulit dan menyahsulit. Kedua-dua hujung memerlukan satu salinan, dikongsi lebih awal dan dirahsiakan.", facts: () => [['keys', "satu, dikongsi"], ['problem', "berkongsi dengannya dengan selamat dahulu"]] },
  fxfloor: { text: "Tiga gelang: tujuan aplikasi itu dibina, perubahan cara orang melakukan tugas, dan kesan yang tidak dijangka oleh sesiapa.", facts: () => [["kesan dipaparkan", `${M.EFFECTS.length}`]] },
  app: { text: "Sebuah aplikasi navigasi hipotesis. Orang mencipta aplikasi ini untuk satu tujuan; kesannya merebak jauh lebih luas.", facts: () => [['purpose', M.EFFECTS[0].text]] },
  effects: { text: "Jubin biru bermanfaat, merah memudaratkan. Jubin separuh-separuh ialah satu kesan yang dilihat dengan dua cara, oleh orang yang berbeza atau oleh orang yang sama.", facts: () => M.EFFECTS.map(e => [e.text, { good: 'beneficial', bad: 'harmful', both: 'both' }[e.kind]]) },
  foreseen: { text: "Pusingan perkongsian yang difikirkan oleh pengaturcara. Semua yang di sebelah kanan berada di luar tujuan asal dan kawalannya.", facts: () => [["pusingan dijangka", `${S.foreseen + 1}`], ["pengguna di dalamnya", `${M.usersThrough(S.foreseen)}`]] },
  users: { text: `Setiap pengguna menyampaikan aturcara itu kepada ${S.fan} orang lagi: 1, 2, 4, 8 … Pengguna merah menggunakannya untuk kegunaan yang tidak diniatkan oleh sesiapa.`, facts: s => [["pengguna setakat ini", `${M.sharedAt(M.U(s, 'spread'))} of ${M.USERS}`], ["kegunaan tidak diniatkan", `${M.UNINTENDED}`]] },
  ground: { text: "Tiga tempat hipotesis dengan bilangan rumah yang sama tetapi akses yang sangat berbeza.", facts: () => M.PLACES.map(p => [p.name, `${p.homes} homes`]) },
  backbone: { text: "Talian rangkaian. Rumah yang berdekatan boleh bersambung; rumah yang tidak dicapainya tidak boleh.", facts: () => [['reaches', `${V0.name}, ${V1.name}`]] },
  newline: { text: "Talian baharu, dibina oleh kerajaan atau sebuah organisasi: tindakan yang mengecilkan jurang.", facts: s => { const d = M.divideAt(M.U(s, 'divide')); return [['built', pc(d.build)], [`${V2.name} online`, `${d.valleyOn} of ${V2.homes}`]]; } },
  homes: { text: "Rumah biru berada dalam talian. Jurang ini ialah perbezaan akses, mengikut pendapatan, tempat atau ciri-ciri lain.", facts: s => { const d = M.divideAt(M.U(s, 'divide')); return [[V0.name, `${V0.on} of ${V0.homes}`], [V1.name, `${V1.on} of ${V1.homes}`], [V2.name, `${d.valleyOn} of ${V2.homes}`]]; } },
  population: { text: "Orang yang akan dilayani oleh model: bilangan yang sama bagi kumpulan A (bulat) dan kumpulan B (segi empat sama).", facts: () => [["kumpulan A", `${M.POP.a}`], ["kumpulan B", `${M.POP.b}`], ["bahagian B", pc(M.POP_B)]] },
  training: { text: "Data yang dipelajari oleh model: dikumpulkan secara tidak sekata, jadi kumpulan B kurang diwakili. Bias itu terletak dalam data.", facts: () => [["kumpulan A", `${M.TRAIN.a}`], ["kumpulan B", `${M.TRAIN.b}`], ["bahagian B", pc(M.TRAIN_B)]] },
  model: { text: "Model hanya tahu apa yang ditunjukkan oleh data latihan kepadanya. Tiada apa-apa dalam kodnya yang menamakan sama ada kumpulan.", facts: () => [["dilatih dengan", `${M.TRAIN.a + M.TRAIN.b} examples`]] },
  outputs: { text: `Model diuji ke atas ${M.TEST.n} orang baharu daripada setiap kumpulan: biru betul, merah salah.`, facts: () => [["kumpulan A betul", `${M.TEST.a} of ${M.TEST.n}`], ["kumpulan B betul", `${M.TEST.b} of ${M.TEST.n}`]] },
  crowdfloor: { text: "Sukarelawan dengan telefon sendiri: saintis warga, kebanyakannya bukan saintis.", facts: () => [['volunteers', `${C.devices}`], ["laporan setiap orang", `${C.each}`]] },
  project: { text: "Projek ini mengumpulkan setiap laporan melalui Internet: pengumpulan sumber ramai (crowdsourcing).", facts: s => [["laporan diterima", `${M.crowdCount(M.U(s, 'crowd'))} of ${M.CROWD_TOTAL}`]] },
  reports: { text: "Satu laporan: sumbangan data yang kecil, dihantar daripada peranti sendiri sukarelawan.", facts: () => [['total', `${C.devices} × ${C.each} = ${M.CROWD_TOTAL}`]] },
  original: { text: "Karya asal, dengan nama penciptanya: harta intelek pencipta itu.", facts: () => [['owner', "penciptanya"]] },
  copies: { text: "Salinan digital adalah sempurna dan hampir percuma. Salinan yang mengekalkan nama pencipta merujuk kepadanya; salinan yang didakwa milik orang lain ialah plagiarisme.", facts: s => [['copies', `${M.COPIES}`], ['plagiarized', M.stripAt(M.U(s, 'ip')) > 0.5 ? `copy ${M.PLAGIARIZED + 1}` : "belum ada"]] },
  pedestals: { text: "Tiga cara yang sah untuk menggunakan bahan yang dicipta oleh orang lain. Setiap satu masih memerlukan petikan sumber.", facts: () => [['ways', "Creative Commons, sumber terbuka, akses terbuka"]] },
  cc: { text: "Lesen Creative Commons: lesen hak cipta awam yang membenarkan orang lain berkongsi, menggunakan dan membina atas karya itu.", facts: s => [["dibina atas", `${M.licAt(M.U(s, 'lic')).build} times`]] },
  opensource: { text: "Sumber terbuka: aturcara yang disediakan secara percuma, yang boleh diedarkan semula dan diubah suai.", facts: () => [['may', "guna, ubah suai, edar semula"]] },
  openaccess: { text: "Akses terbuka: penyelidikan dalam talian, bebas daripada semua sekatan akses dan banyak sekatan penggunaan.", facts: () => [['readers', 'anyone']] },
  device: { text: "Penderia rumah hipotesis yang sentiasa hidup: peranti yang mengumpul data dengan memantau aktiviti secara berterusan.", facts: () => [["satu bacaan setiap", `${M.MON.every} s`]] },
  house: { text: "Rumah yang diperhatikan oleh penderia. Bacaannya keluar daripadanya.", facts: () => [["bacaan keluar", "setiap saat"]] },
  server: { text: "Tempat bacaan disimpan, di luar rumah, oleh sebuah syarikat yang mungkin tidak pernah berurusan secara langsung dengan penghuninya.", facts: () => [['stores', "setiap bacaan"]] },
  log: { text: "Setiap bacaan disimpan. Kecil jika bersendirian, tetapi bersama-sama bacaan itu menggambarkan penghuni rumah jam demi jam.", facts: () => [["sejam", n0(M.PER_HOUR)], ["sehari", n0(M.PER_DAY)]] },
  town: { text: `Sebuah pekan hipotesis dengan ${M.TOWN} orang. Kelabu: telah disingkirkan oleh data setakat ini.`, facts: s => [["masih sepadan", `${M.LEFT[M.clueCount(M.U(s, 'pii'))]}`]] },
  identified: { text: "Satu-satunya orang yang sepadan dengan setiap keping data. Tiada satu keping pun yang menamakannya.", facts: () => [['from', `${M.TOWN} people`], ["keping data", `${M.CLUES.length}`]] },
  clues: { text: "Keping data yang berasingan, masing-masing daripada sumber yang berbeza, digabungkan.", facts: () => M.CLUES.map((c, j) => [c.what, `÷ ${c.keep} → ${M.LEFT[j + 1]}`]) },
  path: { text: "Jalan menuju akaun yang dilindungi, melalui setiap lapisan pengesahan.", facts: () => [['layers', `${M.LAYERS.length}`]] },
  account: { text: "Akaun: hanya terbuka selepas bukti daripada setiap lapisan.", facts: s => [['owner', M.authAt(M.U(s, 'auth')).own > 3.9 ? 'in' : "dalam perjalanan"]] },
  layers: { text: "Pengesahan berbilang faktor: pengetahuan, pemilikan, keterwarisan. Setiap lapisan mesti dipecahkan secara berasingan.", facts: () => M.LAYERS.map(l => [l.cat, `${l.what}: ${l.eg}`]) },
  owner: { text: "Pemilik mempunyai setiap faktor: kata laluan, telefon, cap jari.", facts: () => [['factors', `${M.LAYERS.length} of ${M.LAYERS.length}`]] },
  attacker: { text: "Penyerang dengan kata laluan yang dicuri: lepas lapisan pertama, terhenti pada lapisan kedua.", facts: () => [['factors', `1 daripada ${M.LAYERS.length}`]] },
  shelf: { text: "Lima aturcara sah pada satu komputer.", facts: s => [["dijangkiti sekarang", `${M.infectedAt(M.U(s, 'mal')).filter(Boolean).length}`]] },
  flaws: { text: "Setiap sistem dunia sebenar mempunyai ralat atau kecacatan reka bentuk yang boleh dieksploitasi. Kemas kini membaikinya.", facts: () => [["dibaiki oleh", "kemas kini perisian berkala"]] },
  virus: { text: "Virus: menyalin dirinya, mendapat akses secara tanpa kebenaran, melekat pada aturcara yang sah dan berjalan dengan sendirinya.", facts: s => [["aturcara dijangkiti", `${M.infectedAt(M.U(s, 'mal')).filter(Boolean).length} of ${M.PROGS.length}`]] },
  download: { text: "Muat turun percuma yang tidak boleh dipercayai: cara biasa perisian hasad masuk.", facts: () => [['brought', "virus"]] },
  scanner: { text: "Perisian pengimbas virus dan perisian hasad: mencari jangkitan dan membuangnya.", facts: () => [["melindungi daripada", 'infection']] },
  laptop: { text: "Komputer riba menyertai apa yang kelihatan seperti Wi-Fi kafe.", facts: () => [['joined', `“${M.NET.name}”`]] },
  rogue: { text: "Titik akses penyangak: titik akses wayarles yang memberikan akses tanpa kebenaran. Segala yang dihantar melaluinya boleh dipintas, dianalisis dan diubah suai.", facts: () => [["nama dipaparkan", `“${M.NET.name}”`]] },
  realap: { text: "Titik akses sebenar kafe, dengan nama yang sama.", facts: () => [['name', `“${M.NET.name}”`]] },
  packets: { text: "Data dalam transit melalui rangkaian awam. Tanpa penyulitan, data boleh dibaca dan diubah dalam perjalanan.", facts: () => [["paket setiap gelung", `${M.NET.packets}`]] },
};
