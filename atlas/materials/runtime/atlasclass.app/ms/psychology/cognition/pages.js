// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js; data marked hypothetical or illustrative are invented to show a
// pattern, and the published results (Miller, Ebbinghaus, Loftus and Palmer) are the published figures.
import * as M from './model.js';
import { ST } from './world.js';

const pc = (x, n = 0) => `${(100 * x).toFixed(n)}%`;
const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const MS = M.MILLER, G = M.GLASS, I = M.IQ;
const ebbTable = tbl(["masa sejak belajar", ...M.EBB_T.slice(0, 4)], [['savings', ...M.EBB.slice(0, 4).map(r => `${r[1]}%`)]]) +
  tbl(["masa sejak belajar", ...M.EBB_T.slice(4)], [['savings', ...M.EBB.slice(4).map(r => `${r[1]}%`)]]);
const ctxTable = tbl(['learned', "diuji di darat", "diuji di bawah air"], [["di darat", M.CTX[0].words, M.CTX[1].words], ['underwater', M.CTX[2].words, M.CTX[3].words]]);
const glassTable = tbl(["soalan seminggu sebelumnya", "menjawab ya kepada kaca pecah"], G.map(g => [g.verb === 'no speed question' ? "tiada soalan tentang kelajuan" : `‘…apabila mereka ${g.verb} satu sama lain?’`, `${g.yes} daripada ${g.n} (${pc(g.yes / g.n)})`]));

export const PAGES = [
  {
    kicker: "Bab 2", title: "Kognisi", sub: "persepsi, pemikiran, memori dan kecerdasan",
    body: `
      <p class="lede">Kognisi ialah semua yang dilakukan oleh minda dengan maklumat: menerimanya dan memahaminya, berfikir dan membuat keputusan dengannya, menyimpannya dan mendapatkannya semula, dan keupayaan yang cuba diukur oleh ujian kecerdasan.</p>
      <p>Rajah mengikuti maklumat melalui ingatan seperti yang digambarkan oleh <b>model pelbagai stor</b>. Dalam setiap gelung ${M.STORE.n} rangsangan tiba (ilustrasi, bukan data). Kebanyakannya pudar daripada <b>ingatan deria</b> dalam sekejap kerana tiada sesiapa memberi perhatian kepadanya. ${M.STORE_ATT} yang diberi perhatian (merah) memasuki <b>ingatan jangka pendek</b> dan dikekalkan dengan latihan ulangan; ${M.STORE_LTM} daripadanya <b>dikodkan</b> ke dalam <b>ingatan jangka panjang</b>, yang daripadanya <b>dapatan semula</b> boleh membawanya kembali.</p>
      <p>Bab ini meliputi, mengikut urutan:</p>
      <ul>
        <li><b>Persepsi</b> (2.1): bagaimana otak mengatur penderiaan, apa yang dibenarkan masuk oleh perhatian, dan bagaimana kita melihat kedalaman.</li>
        <li><b>Pemikiran</b> (2.2): konsep dan prototaip, penyelesaian masalah, dan jalan pintas serta bias dalam pertimbangan.</li>
        <li><b>Ingatan</b> (2.3–2.7): sistemnya, kemudian pengekodan, penyimpanan, dapatan semula dan pelupaan, dan bagaimana ingatan dibina semula setiap kali ia diingati.</li>
        <li><b>Kecerdasan</b> (2.8): teori tentang apakah itu, bagaimana ujian dibina dan dimarkahkan, dan apa yang menjadikan ujian boleh dipercayai, sah dan adil.</li>
      </ul>
      <p>Peperiksaan AP memberi unit ini 15–25% daripada pemberatnya. Kebanyakan soalan menghuraikan sesuatu situasi (pelajar yang belajar, saksi, ujian) dan bertanya konsep mana yang ditunjukkannya, atau meminta anda membaca reka bentuk dan data sesuatu kajian.</p>`,
    cam: { target: [ST.stores + 0.6, 2.4, 0], az: -8, el: 14, dist: 72 }, lit: 'items', look: {}, scene: 'stores',
    fig: "Maklumat melalui memori",
  },
  {
    kicker: '2.1', title: "Persepsi", sub: "pemprosesan bawah-atas dan atas-bawah; pengelompokan Gestalt",
    body: `
      <p class="lede"><b>Sensasi</b> ialah pengesanan tenaga oleh deria; <b>persepsi</b> ialah penyusunan dan pentafsirannya oleh otak. Input yang sama boleh dipersepsikan dengan cara yang berbeza.</p>
      <ul>
        <li><b>Pemprosesan bawah-atas</b> membina persepsi daripada ciri mentah input: garisan, tepi, warna.</li>
        <li><b>Pemprosesan atas-bawah</b> menggunakan apa yang anda sudah tahu dan jangkakan untuk mentafsirkannya. Inilah sebabnya anda boleh membaca perkataan tulisan tangan yang kemas atau mendengar kata-kata dalam lagu yang anda kenali.</li>
        <li><b>Skema</b> ialah kerangka mental yang menyusun pengetahuan dan membimbing apa yang anda jangkakan. <b>Set persepsi</b> ialah kesediaan untuk mempersepsikan sesuatu dan bukan yang lain, ditetapkan oleh skema, konteks, jangkaan, emosi dan budaya: apabila diberitahu lakaran yang kabur itu ialah itik, anda nampak itik.</li>
      </ul>
      <p><b>Psikologi Gestalt</b> (Wertheimer, Köhler, Koffka) berpendapat bahawa keseluruhan berbeza daripada jumlah bahagiannya: minda mengelompokkan ciri menjadi keseluruhan mengikut peraturannya sendiri. Rajah ini mengambil ${M.GRID * M.GRID} cakera yang serupa dan mengubah satu perkara pada satu masa:</p>
      <ul>
        <li><b>Figura dan latar</b>: cakera menonjol sebagai figura berlatarkan papan, iaitu latarnya. Dalam gambar boleh balik (pasu atau dua wajah), kedua-duanya bertukar tempat.</li>
        <li><b>Keterdekatan</b>: benda yang berdekatan dikelompokkan. Gelongsorkan lajur menjadi pasangan dan anda nampak tiga pasang.</li>
        <li><b>Persamaan</b>: benda yang serupa warna, bentuk atau saiz dikelompokkan. Warnakan baris berselang-seli dan anda nampak baris.</li>
        <li><b>Penutupan</b>: ruang kosong diisi untuk melihat bentuk yang lengkap dan dikenali. Empat lengkok dilihat sebagai satu bulatan.</li>
      </ul>
      <p>Tiada apa-apa pada cakera yang berubah daripada satu pengelompokan ke pengelompokan yang lain: pengelompokan dilakukan oleh pencerap.</p>`,
    cam: { target: [ST.gestalt, 3.4, 0], az: -6, el: 6, dist: 46 }, lit: 'discs', look: {}, scene: 'gestalt',
    fig: "Minda mengelompokkan apa yang dilihatnya",
  },
  {
    kicker: '2.1', title: "Perhatian", sub: "perhatian terpilih, kesan parti koktel, dan apa yang gagal kita lihat",
    body: `
      <p class="lede">Pada setiap saat, deria menerima jauh lebih banyak daripada yang mampu diproses oleh minda. <b>Perhatian terpilih</b> menumpukan kesedaran pada sebahagian kecil daripadanya, dan selebihnya sebahagian besarnya tidak disedari.</p>
      <ul>
        <li><b>Kesan parti koktel</b>: dalam bilik yang bising anda mengikuti satu perbualan, namun nama anda sendiri yang disebut di tempat lain masih menarik perhatian anda, jadi input yang tidak diberi perhatian dipantau sedikit sebanyak (Cherry, 1953, mengkaji pendengaran satu daripada dua mesej).</li>
        <li><b>Kebutaan tidak perhatian</b>: gagal melihat objek yang kelihatan apabila perhatian ditujukan ke tempat lain. Dalam kajian Simons dan Chabris (1999), penonton mengira hantaran yang dibuat oleh pemain berbaju putih. Seseorang berpakaian gorila berjalan melalui permainan itu, berhenti dan memukul dadanya; kira-kira separuh daripada penonton tidak pernah menyedarinya.</li>
        <li><b>Kebutaan perubahan</b>: gagal menyedari perubahan dalam sesuatu adegan, seperti rakan berbual yang digantikan dengan orang lain semasa sebuah pintu dibawa lalu di antara mereka.</li>
      </ul>
      <p>Dalam rajah, perhatian (lampu sorot biru) mengikut bola ketika dihantar sesama pasukan berbaju putih, ${M.PASSES} hantaran bagi setiap gelung. Gorila (merah) melintasi lantai dengan jelas kelihatan, di luar lampu sorot.</p>
      <p>Pengajaran untuk peperiksaan: kita mempersepsikan apa yang kita beri perhatian, bukan semua yang ada di hadapan kita. Saksi mata, pemandu yang menggunakan telefon, dan sesiapa yang tenggelam dalam sesuatu tugas terdedah kepadanya.</p>`,
    cam: { target: [ST.attend, 1.8, 0], az: -10, el: 26, dist: 46 }, lit: 'spot', look: {}, scene: 'attend',
    fig: "Mengira hantaran, terlepas pandang gorila",
  },
  {
    kicker: '2.1', title: "Kedalaman, keteguhan dan gerakan", sub: "petunjuk binokular dan monokular; keteguhan persepsi; gerakan ketara",
    body: `
      <p class="lede">Imej pada setiap retina adalah rata, namun kita melihat dunia dalam tiga dimensi. Otak memulihkan kedalaman daripada petunjuk; bayi menunjukkan persepsi kedalaman pada masa mereka merangkak (tebing visual Gibson dan Walk, 1960).</p>
      <p><b>Petunjuk binokular</b> memerlukan kedua-dua mata:</p>
      <ul>
        <li><b>Disparity retina</b>: mata terpisah beberapa sentimeter, maka setiap satu menerima imej yang sedikit berbeza. Semakin dekat objek, semakin besar perbezaan antara kedua-duanya.</li>
        <li><b>Penumpuan</b>: mata berpusing ke dalam untuk melihat objek yang dekat, dan otak membaca sejauh mana ia berpusing. Dalam rajah, sudut antara garis penglihatan bertambah daripada ${M.convergence(M.DEPTH[1]).toFixed(0)}° kepada ${M.convergence(M.DEPTH[0]).toFixed(0)}° apabila objek datang dari jarak ${M.DEPTH[1]} ke ${M.DEPTH[0]} unit.</li>
      </ul>
      <p><b>Petunjuk monokular</b> berfungsi dengan satu mata, dan itulah yang digunakan oleh pelukis pada kanvas yang rata (gambar dalam rajah):</p>
      <ul>
        <li><b>Saiz relatif</b>: antara dua objek yang dianggap sama saiz, yang imejnya lebih kecil kelihatan lebih jauh (dua tiang).</li>
        <li><b>Perspektif linear</b>: garisan selari, seperti landasan, nampak bertemu apabila semakin jauh.</li>
        <li><b>Kecerunan tekstur</b>: tekstur permukaan menjadi lebih halus dan lebih padat apabila semakin jauh (bantalan).</li>
        <li><b>Tindihan</b>: objek yang menghalang sebahagian objek lain dilihat lebih dekat.</li>
        <li><b>Kejelasan relatif</b>: objek yang berkabus dan kurang tajam kelihatan lebih jauh.</li>
      </ul>
      <p><b>Keteguhan persepsi</b> mengekalkan objek supaya stabil walaupun imejnya berubah: <b>keteguhan saiz</b> (orang yang berjalan menjauh tidak kelihatan mengecil), <b>keteguhan bentuk</b> (pintu yang terbuka masih kelihatan segi empat tepat), dan <b>keteguhan kecerahan (warna)</b> (kertas putih kelihatan putih dalam bayang). <b>Gerakan ketara</b> ialah gerakan yang dilihat di tempat yang tiada gerakan, seperti dalam siri pantas bingkai pegun sebuah filem.</p>`,
    cam: { target: [ST.depth - 1.2, 2.4, 0], az: -18, el: 30, dist: 50 }, lit: 'sight', look: {}, scene: 'depth',
    fig: "Dua mata dan satu gambar",
  },
  {
    kicker: '2.2', title: "Konsep, prototaip dan skema", sub: "cara pemikiran menyusun dunia",
    body: `
      <p class="lede">Pemikiran berjalan atas <b>konsep</b>: pengelompokan mental bagi objek, peristiwa, idea atau orang yang serupa. ‘Burung’ membolehkan anda tahu bahawa sesuatu yang belum pernah anda temui akan bertelur dan berbulu.</p>
      <ul>
        <li>Kita sering membentuk konsep di sekeliling <b>prototaip</b>, iaitu imej mental atau contoh terbaik bagi sesuatu kategori (penyelidikan Eleanor Rosch). Bagi kebanyakan orang Amerika, burung murai lebih tipikal sebagai burung berbanding penguin.</li>
        <li>Semakin dekat sesuatu kes baharu dengan prototaip, semakin cepat dan mudah kita meletakkannya dalam kategori itu. ‘Adakah pipit seekor burung?’ dijawab lebih cepat daripada ‘Adakah penguin seekor burung?’, dan kes yang kabur (adakah tomato sayur?) lambat dijawab dan dipertikaikan.</li>
      </ul>
      <p>Dalam rajah (ilustrasi, bukan jarak yang diukur) ahli konsep berada pada jarak dari prototaip mengikut betapa tipikalnya mereka. Setiap prob (biru) dinilai mengikut persamaannya dengan murai: pipit mendarat dekat dan dinilai dengan cepat, penguin dekat pinggir dan dinilai dengan perlahan, dan kelawar berada di luar.</p>
      <p><b>Skema</b> ialah kerangka konsep yang lebih besar: apa yang melibatkan lawatan ke restoran atau sebuah bilik darjah. Jean Piaget menerangkan dua cara skema berubah:</p>
      <ul>
        <li><b>Asimilasi</b>: mentafsirkan pengalaman baharu berdasarkan skema yang sedia ada (kanak-kanak kecil memanggil setiap haiwan berkaki empat ‘anjing’).</li>
        <li><b>Akomodasi</b>: mengubah skema supaya sesuai dengan maklumat baharu (mengetahui bahawa kucing bukan anjing).</li>
      </ul>`,
    cam: { target: [ST.proto + 0.8, 0.6, 0], az: -8, el: 38, dist: 40 }, lit: 'proto', look: {}, scene: 'proto',
    fig: "Konsep di sekeliling prototaipnya",
  },
  {
    kicker: '2.2', title: "Menyelesaikan masalah", sub: "algoritma dan heuristik; set mental dan kekakuan fungsian; kreativiti",
    body: `
      <p class="lede">Dua strategi untuk sesuatu masalah: mengikut prosedur yang pasti berjaya, atau mengambil jalan pintas yang biasanya berjaya.</p>
      <ul>
        <li><b>Algoritma</b> ialah prosedur berkaedah, langkah demi langkah, yang menjamin penyelesaian: mencuba setiap susunan huruf yang mungkin bagi sebuah anagram. Pasti, tetapi selalunya perlahan.</li>
        <li><b>Heuristik</b> ialah strategi berfikir yang mudah, petua kasar, yang cepat tetapi boleh gagal: cuba gabungan huruf yang paling berkemungkinan dahulu.</li>
      </ul>
      <p>Dalam rajah, jawapan berada dalam salah satu daripada ${M.SEARCH.n} kotak. Algoritma membukanya mengikut urutan dan menemuinya pada semakan ke-${M.ALG_CHECKS}; heuristik mencuba tempat-tempat yang ditunjukkan oleh pengalaman (biru) dan menemuinya pada semakan ke-${M.HEU_CHECKS}. Jika jawapan berada di tempat yang tidak disangka, heuristik pula yang akan menjadi perlahan.</p>
      <p>Halangan dalam menyelesaikan masalah:</p>
      <ul>
        <li><b>Set mental</b>: mendekati masalah dengan cara yang berjaya sebelum ini. Dalam masalah balang air Luchins, orang yang telah menyelesaikan beberapa soalan dengan satu formula panjang terus menggunakannya walaupun formula yang lebih mudah sudah memadai.</li>
        <li><b>Kekakuan fungsian</b>: memikirkan sesuatu objek hanya dalam fungsi biasanya. Dalam masalah lilin Duncker, orang yang diberi sebatang lilin, mancis dan sekotak paku tekan sukar melihat kotak itu sebagai rak untuk lilin.</li>
      </ul>
      <p><b>Fungsi eksekutif</b>, kebanyakannya dalam lobus frontal, ialah kemahiran kognitif yang menguruskan penyelesaian masalah: merancang, mengatur, mengekalkan matlamat dalam minda, menukar strategi dan menghalang dorongan. Fungsi ini juga memungkinkan <b>pemikiran kritis</b>: menimbang bukti dan mempersoalkan andaian sebelum membuat kesimpulan.</p>
      <p><b>Kreativiti</b> ialah keupayaan menghasilkan idea yang baharu dan bernilai. Ia bergantung pada <b>pemikiran bercapah</b>, iaitu menambah bilangan penyelesaian yang mungkin (berapa banyak kegunaan sebuah bata?), serta <b>pemikiran menumpu</b>, iaitu mengecilkan kemungkinan kepada satu yang terbaik (satu soalan aneka pilihan).</p>`,
    cam: { target: [ST.search, 1.4, 0], az: -4, el: 48, dist: 38 }, lit: 'lids', look: {}, scene: 'search',
    fig: "Setiap tempat mengikut urutan, atau yang berkemungkinan",
  },
  {
    kicker: '2.2', title: "Pertimbangan dan keputusan", sub: "heuristik, pembingkaian, priming dan kekeliruan",
    body: `
      <p class="lede">Amos Tversky dan Daniel Kahneman menunjukkan bahawa pertimbangan pantas bergantung pada heuristik yang menghasilkan kesilapan yang boleh diramal.</p>
      <ul>
        <li><b>Heuristik keterwakilan</b>: menilai kebarangkalian sesuatu berdasarkan seberapa baik ia sepadan dengan prototaip, sambil mengabaikan kadar asas. Apabila diberitahu seorang lelaki pendiam suka puisi, orang meneka ‘profesor klasik’ berbanding ‘pemandu lori’, walaupun pemandu lori jauh lebih ramai daripada profesor klasik.</li>
        <li><b>Heuristik ketersediaan</b>: menilai betapa mungkin sesuatu peristiwa berlaku berdasarkan betapa mudah contohnya terlintas di fikiran. Peristiwa yang jelas, baru dan dilaporkan secara meluas (nahas kapal terbang, serangan jerung) kelihatan lebih biasa daripada hakikatnya.</li>
        <li><b>Pembingkaian</b>: cara sesuatu isu dikemukakan mengubah keputusan dan pertimbangan. Daging lembu kisar berlabel ‘75% tanpa lemak’ lebih disukai daripada daging yang sama berlabel ‘25% lemak’; pembedahan dengan ‘kadar kemandirian 90%’ dipilih lebih kerap daripada yang berkadar ‘kematian 10%’.</li>
        <li><b>Priming</b>: mengaktifkan perkaitan, selalunya tanpa disedari, yang membentuk apa yang anda persepsikan, ingat dan putuskan seterusnya.</li>
        <li><b>Kekeliruan kos tenggelam</b>: terus melabur dalam sesuatu kerana apa yang sudah dibelanjakan untuknya (menonton filem yang teruk sehingga habis kerana tiket sudah dibayar).</li>
        <li><b>Kekeliruan penjudi</b>: mempercayai bahawa peristiwa kebetulan dipengaruhi oleh peristiwa sebelumnya, maka selepas satu siri hasil yang sama, hasil yang lain sudah ‘sampai gilirannya’.</li>
      </ul>
      <p>Rajah ini melambung syiling yang adil. Sebelum sebarang lambungan, lima kepala berturut-turut mempunyai kebarangkalian ½<sup>5</sup> = ${pc(M.RUN5, 1)}. Tetapi apabila empat telah mendarat, yang kelima masih ${pc(M.P_HEADS)} kepala: syiling tiada ingatan. Bar bagi lambungan seterusnya tidak pernah bergerak, apa pun siri sebelumnya.</p>
      <p>Kesilapan berkaitan yang mungkin anda temui: <b>kecenderungan pengesahan</b> (mencari bukti yang menyokong apa yang sudah anda percayai) dan <b>keyakinan berlebihan</b> (lebih yakin daripada betul).</p>`,
    cam: { target: [ST.coins - 1.2, 2.2, 0], az: -6, el: 18, dist: 52 }, lit: 'chance', look: {}, scene: 'coins',
    fig: "Syiling tiada ingatan",
  },
  {
    kicker: '2.3', title: "Pengenalan kepada memori", sub: "pengekodan, penyimpanan dan dapatan semula; model pelbagai stor",
    body: `
      <p class="lede"><b>Memori</b> ialah pembelajaran yang kekal dari semasa ke semasa. Ia memerlukan tiga proses: <b>pengekodan</b> (memasukkan maklumat), <b>penyimpanan</b> (mengekalkannya) dan <b>dapatan semula</b> (mengeluarkannya kembali).</p>
      <p><b>Model pelbagai stor</b> (Atkinson dan Shiffrin, 1968) menerangkan memori sebagai tiga peringkat:</p>
      ${tbl(['store', 'holds', "berapa lama"], [["memori deria", "rekod besar dan singkat bagi semua input deria", `ikonik (penglihatan): ${M.SENSE.iconic}; ekoik (bunyi): ${M.SENSE.echoic[0]}–${M.SENSE.echoic[1]} saat`], ["memori jangka pendek", `kira-kira ${MS.span} ± ${MS.pm} item`, `kurang daripada kira-kira ${M.STM_S} saat tanpa ulangan`], ["memori jangka panjang", "pada asasnya tidak terhad", "sehingga seumur hidup"]])}
      <ul>
        <li><b>Perhatian</b> memindahkan maklumat daripada memori deria ke memori jangka pendek; selebihnya hilang.</li>
        <li><b>Ulangan penyelenggaraan</b>, iaitu mengulang maklumat, mengekalkannya dalam memori jangka pendek (gelung di atas kotak dalam rajah).</li>
        <li><b>Pengekodan</b> memindahkannya ke dalam memori jangka panjang; <b>dapatan semula</b> membawanya kembali ke memori jangka pendek, di mana anda menyedarinya.</li>
      </ul>
      <p>Penyelidik kemudian memperhalusi model ini: memori jangka pendek ialah <b>memori kerja</b> yang aktif (halaman seterusnya), dan sesetengah maklumat sampai ke memori jangka panjang secara automatik, tanpa ulangan. Model <b>tahap pemprosesan</b> (Craik dan Lockhart, 1972) menerangkan pengekalan berdasarkan betapa mendalamnya maklumat diproses dan bukannya stor mana ia berada (halaman 2.4).</p>`,
    cam: { target: [ST.stores - 1.2, 2.6, 0], az: 8, el: 10, dist: 60 }, lit: 'stm', look: {}, scene: 'stores',
    fig: "Tiga stor",
  },
  {
    kicker: '2.3', title: "Memori kerja dan memori jangka panjang", sub: "model memori kerja; memori eksplisit dan implisit; memori dalam otak",
    body: `
      <p class="lede">Alan Baddeley dan Graham Hitch (1974) mentakrif semula memori jangka pendek sebagai <b>memori kerja</b>: ruang kerja yang menyimpan dan mengolah maklumat semasa anda menggunakannya.</p>
      <ul>
        <li><b>Eksekutif pusat</b> mengarahkan perhatian dan menyelaraskan bahagian lain (merah dalam rajah, menghantar perhatian kepada satu pembantu pada satu masa).</li>
        <li><b>Gelung fonologi</b> menyimpan bunyi dan perkataan dengan mengulangnya, seperti mengulang nombor telefon.</li>
        <li><b>Papan lakar visuospatial</b> menyimpan imej dan susun atur ruang, seperti membayangkan laluan pulang.</li>
        <li><b>Penimbal episodik</b> (ditambah oleh Baddeley pada tahun 2000) menghubungkan bahagian-bahagian itu dengan memori jangka panjang menjadi satu episod.</li>
      </ul>
      <p>Oleh sebab gelung dan papan lakar adalah berasingan, tugas lisan dan tugas visual kurang mengganggu satu sama lain berbanding dua tugas lisan.</p>
      <p><b>Memori jangka panjang</b> terdiri daripada dua jenis utama:</p>
      ${tbl(['kind', "apa itu", 'example'], [["eksplisit (deklaratif)", "fakta dan pengalaman yang anda ketahui secara sedar dan boleh nyatakan", ''], ["· episodik", "pengalaman peribadi, terikat pada masa dan tempat", "hari pertama anda di sekolah menengah"], ["· semantik", "fakta dan pengetahuan am", "Paris ialah ibu negara Perancis"], ["implisit (tak deklaratif)", "dikekalkan tanpa ingatan sedar", ''], ["· prosedur", "kemahiran dan tabiat", "menunggang basikal, menaip"]])}
      <p><b>Memori prospektif</b> ialah mengingat untuk melakukan sesuatu pada masa depan (mengambil ubat pada pukul 8 malam).</p>
      <p><b>Dalam otak.</b> <b>Hipokampus</b> penting untuk membentuk memori eksplisit baharu, yang kemudian dikukuhkan untuk disimpan dalam korteks; <b>serebelum</b> dan ganglia basal menyokong memori implisit seperti refleks terkondisi dan kemahiran; lobus frontal menyokong memori kerja. Pada peringkat sinaps, <b>potensiasi jangka panjang</b> (LTP) ialah peningkatan kekal kekuatan sinaps selepas rangsangan singkat dan pantas, dan dipercayai menjadi asas saraf bagi pembelajaran dan memori.</p>`,
    cam: { target: [ST.wm, 2.8, 0], az: -4, el: 10, dist: 44 }, lit: 'exec', look: {}, scene: 'wm',
    fig: "Ruang kerja bersama pembantunya",
  },
  {
    kicker: '2.4', title: "Mengekod memori", sub: "pemprosesan automatik dan berusaha; tahap pemprosesan; pengelompokan dan mnemonik",
    body: `
      <p class="lede">Sesetengah maklumat dikodkan tanpa usaha; banyak yang memerlukan usaha, dan cara anda mengekodnya menentukan betapa baik anda akan mengingatinya.</p>
      <ul>
        <li><b>Pemprosesan automatik</b>: pengekodan tanpa sedar bagi maklumat sampingan, seperti tempat anda berada pagi tadi, kekerapan anda melihat sesuatu perkataan, atau urutan peristiwa pada hari itu.</li>
        <li><b>Pemprosesan berusaha</b>: pengekodan yang memerlukan perhatian dan usaha sedar, seperti mempelajari istilah pada halaman ini.</li>
      </ul>
      <p><b>Tahap pemprosesan</b> (Craik dan Lockhart, 1972): <b>pemprosesan cetek</b> mengekod permukaan, iaitu huruf sesuatu perkataan (struktur) atau bunyinya (fonemik); <b>pemprosesan mendalam</b> mengekod maknanya (semantik). Pemprosesan yang lebih mendalam memberikan pengekalan yang lebih baik. Mengaitkan bahan dengan diri sendiri, iaitu <b>kesan rujukan kendiri</b>, amat mendalam.</p>
      <p>Cara untuk mengekod dengan lebih banyak:</p>
      <ul>
        <li><b>Pengelompokan</b> (chunking): menyusun item menjadi unit yang dikenali dan mudah diurus. Dalam rajah, ${M.LETTERS.length} huruf melebihi kapasiti memori jangka pendek untuk menyimpannya satu demi satu (${MS.span} ± ${MS.pm}, Miller, ${MS.year}); apabila dikumpulkan semula sebagai ${M.CHUNKS.join(', ')}, ia menjadi ${M.CHUNKS.length} ketulan, jauh dalam kapasitinya.</li>
        <li><b>Alat mnemonik</b>: bantuan memori, selalunya imejan yang jelas atau penyusunan. <b>Kaedah loci</b> meletakkan setiap item pada satu tempat sepanjang laluan yang dikenali dan ‘menyusurinya’ untuk mengingatinya; akronim (ROY G BIV) dan sajak ialah contoh lain.</li>
        <li><b>Kategori dan hierarki</b>: menyusun bahan menjadi konsep luas yang dibahagikan kepada konsep yang lebih sempit, seperti dalam kerangka karangan.</li>
      </ul>`,
    cam: { target: [ST.chunk, 1.4, -0.6], az: -4, el: 26, dist: 42 }, lit: 'chunks', look: {}, scene: 'chunk',
    fig: "Dua belas huruf, empat ketulan",
  },
  {
    kicker: '2.4', title: "Kedudukan bersiri dan penjarakan", sub: "kesan keutamaan dan kebaruan; latihan teragih",
    body: `
      <p class="lede">Pelajari satu senarai dan cuba mengingatinya serta-merta: anda mengingati item pertama dan terakhir dengan paling baik. Inilah <b>kesan kedudukan bersiri</b>.</p>
      <ul>
        <li><b>Kesan keutamaan</b>: ingatan semula yang lebih baik bagi item pertama. Item ini diulang lebih banyak, maka lebih ramai yang sampai ke memori jangka panjang.</li>
        <li><b>Kesan kebaruan</b>: ingatan semula yang lebih baik bagi item terakhir, yang masih berada dalam memori jangka pendek apabila ingatan semula bermula.</li>
      </ul>
      <p>Rajah ini memplot data rekaan dalam corak klasik: peratusan orang yang mengingati setiap perkataan dalam senarai ${M.SERIAL.now.length} perkataan. Apabila diingati serta-merta (merah), lengkungnya berbentuk U: ${M.SERIAL.now[0]}% bagi perkataan pertama, ${Math.min(...M.SERIAL.now)}% di tengah, ${M.SERIAL.now.at(-1)}% bagi yang terakhir. Selepas tangguhan yang diisi dengan mengira ke belakang (biru), memori jangka pendek telah dikosongkan: kesan kebaruan hilang dan kesan keutamaan kekal.</p>
      <p>Corak itu ialah bukti bahawa stor jangka pendek dan jangka panjang adalah berasingan. Dalam soalan ‘kesan yang mana?’, tanya hujung senarai yang mana yang diutamakan dan bila ingatan semula berlaku.</p>
      <p><b>Kesan penjarakan</b>: kita mengekalkan maklumat dengan lebih baik apabila belajar diagihkan sepanjang masa (<b>latihan teragih</b>) berbanding apabila dipadatkan dalam satu sesi (<b>latihan bertumpu</b>), walaupun jumlah masanya sama. Ebbinghaus menyedarinya pada tahun 1880-an. Belajar berjarak dengan menguji diri lebih baik daripada semalaman membaca semula.</p>`,
    cam: { target: [ST.serial, 3.0, 0], az: -4, el: 6, dist: 42 }, lit: 'now', look: {}, scene: 'serial',
    fig: "Yang pertama dan terakhir paling diingati",
  },
  {
    kicker: '2.5', title: "Menyimpan memori", sub: "ingatan deria, jangka pendek dan jangka panjang; konsolidasi; amnesia",
    body: `
      <p class="lede">Setiap stor mempunyai kapasiti dan tempoh tersendiri.</p>
      <ul>
        <li><b>Ingatan deria</b> menyimpan salinan hampir lengkap bagi apa yang dikesan oleh deria, untuk masa yang sangat singkat. <b>Ingatan ikonik</b> (penglihatan) bertahan selama ${M.SENSE.iconic}: dalam eksperimen George Sperling (1960), orang yang sempat melihat sekilas grid huruf dapat melaporkan mana-mana satu baris yang ditunjukkan sejurus selepas grid itu hilang, tetapi bukan seluruh grid. <b>Ingatan ekoik</b> (pendengaran) bertahan selama ${M.SENSE.echoic[0]}–${M.SENSE.echoic[1]} saat, jadi anda masih boleh ‘memainkan semula’ apa yang baru dikatakan seseorang.</li>
        <li><b>Ingatan jangka pendek</b> menyimpan kira-kira ${MS.span} ± ${MS.pm} item (George Miller, ${MS.year}); kajian kemudian mencadangkan kira-kira ${M.COWAN} ketulan. Tanpa latihan ulangan, ia pudar dalam kira-kira ${M.STM_S} saat.</li>
        <li><b>Ingatan jangka panjang</b> mempunyai kapasiti yang pada dasarnya tidak terhad dan boleh bertahan seumur hidup.</li>
      </ul>
      <p>Rajah menunjukkan bentuk yang ditemui oleh Peterson dan Peterson (1959) apabila mereka memberi orang tiga konsonan dan kemudian meminta mereka mengira ke belakang dengan gandaan tiga supaya mereka tidak dapat mengulang (nilai sebagai ilustrasi): ingatan semula menurun dengan mendadak dalam beberapa saat, daripada ${Math.round(M.recallAt(0))}% serta-merta kepada kira-kira ${Math.round(M.recallAt(M.DECAY.max))}% selepas ${M.DECAY.max} saat.</p>
      <p><b>Latihan ulangan penyelenggaraan</b> (ulangan mudah) mengekalkan maklumat dalam ingatan jangka pendek; <b>latihan ulangan elaboratif</b> (mengaitkannya dengan apa yang anda tahu) membantu memindahkannya ke storan jangka panjang.</p>
      <p><b>Konsolidasi ingatan</b> ialah storan saraf bagi ingatan jangka panjang: dari masa ke masa, dan terutamanya semasa tidur, ingatan yang terbentuk dengan bantuan hipokampus distabilkan dalam korteks. <b>Ingatan autobiografi</b> ialah ingatan tentang peristiwa dalam hidup sendiri, campuran ingatan episodik dan semantik. Segelintir kecil orang yang jarang ditemui dengan <b>ingatan autobiografi yang sangat unggul</b> (hipertimesia) dapat mengingat peristiwa hampir setiap hari dalam hidup mereka.</p>
      <p><b>Apabila storan gagal.</b> Kecederaan, penyakit dan perkembangan semuanya boleh menjejaskan storan. <b>Amnesia</b> ialah kehilangan ingatan, biasanya akibat kecederaan atau penyakit otak:</p>
      <ul>
        <li><b>Amnesia anterograd</b>: ketidakupayaan membentuk ingatan baharu selepas kecederaan. Henry Molaison (‘H.M.’), selepas pembedahan pada 1953 membuang sebahagian besar kedua-dua lobus temporal medial termasuk hipokampus, tidak dapat membentuk ingatan eksplisit baharu, namun dia bertambah baik dengan latihan dalam tugasan melukis di cermin: ingatan implisit (prosedur)nya masih utuh.</li>
        <li><b>Amnesia retrograd</b>: ketidakupayaan mengingat semula ingatan yang terbentuk sebelum kecederaan.</li>
        <li><b>Amnesia kanak-kanak</b>: orang dewasa mengingat sedikit atau tiada apa-apa daripada sebelum umur kira-kira 3–4 tahun, apabila kawasan otak untuk ingatan eksplisit yang kekal masih berkembang.</li>
        <li><b>Penyakit Alzheimer</b> ialah penyakit otak yang progresif, biasanya bermula dengan masalah membentuk ingatan baharu dan seterusnya menghakis ingatan yang lebih lama.</li>
      </ul>`,
    cam: { target: [ST.decay, 3.0, 0], az: -4, el: 6, dist: 38 }, lit: 'stmcurve', look: {}, scene: 'decay',
    fig: "Memori jangka pendek tanpa ulangan",
  },
  {
    kicker: '2.6', title: "Mendapatkan semula memori", sub: "ingatan semula, pengecaman dan belajar semula; petunjuk dapatan semula; konteks dan keadaan",
    body: `
      <p class="lede">Sesuatu memori mungkin tersimpan namun tidak kembali apabila anda memerlukannya. Tiga ukuran dapatan semula menunjukkan jumlah yang berbeza:</p>
      <ul>
        <li><b>Ingatan semula</b>: mendapatkan semula maklumat tanpa petunjuk (soalan isi tempat kosong).</li>
        <li><b>Pengecaman</b>: mengenal pasti maklumat yang dipelajari sebelum ini antara beberapa pilihan (soalan aneka pilihan). Lebih mudah daripada ingatan semula.</li>
        <li><b>Belajar semula</b>: mempelajari sesuatu buat kali kedua dengan lebih cepat daripada kali pertama. Malah apa yang tidak dapat anda ingat atau kenali boleh meninggalkan <b>penjimatan</b> (halaman 2.7).</li>
      </ul>
      <p><b>Petunjuk dapatan semula</b> ialah sauh bagi memori: semakin banyak petunjuk dikaitkan dengan sesuatu memori semasa pengekodan, semakin baik. <b>Priming</b> mengaktifkan perkaitan yang memudahkan memori berkaitan dicapai. <b>Prinsip kekhususan pengekodan</b> menyatakan bahawa petunjuk yang ada semasa pengekodan ialah petunjuk terbaik untuk dapatan semula, yang menerangkan tiga yang berikut:</p>
      <ul>
        <li><b>Memori bergantung konteks</b>: ingatan semula lebih baik di tempat anda belajar. Godden dan Baddeley (1975) meminta penyelam mempelajari perkataan di darat atau di bawah air; mereka mengingati lebih banyak apabila diuji di tempat mereka belajar. Rajah ini memberikan kiraan hipotesis dalam corak itu:</li>
      </ul>
      ${ctxTable}
      <ul>
        <li><b>Memori bergantung keadaan</b>: ingatan semula lebih baik dalam keadaan dalaman yang sama seperti semasa belajar (sedar, letih, mengambil kafein).</li>
        <li><b>Memori sepadan mood</b>: kita cenderung mengingati pengalaman yang sepadan dengan mood semasa kita, baik atau buruk.</li>
      </ul>
      <p><b>Kesan ujian</b> (latihan dapatan semula): memori yang dipertingkat selepas mendapatkan semula maklumat berbanding hanya membacanya semula. <b>Metakognisi</b>, iaitu memikirkan pemikiran sendiri, membantu anda menilai apa yang anda benar-benar tahu.</p>`,
    cam: { target: [ST.context, 3.2, 0], az: -6, el: 8, dist: 38 }, lit: 'same', look: {}, scene: 'context',
    fig: "Ingatan semula paling baik di tempat anda belajar",
  },
  {
    kicker: '2.7', title: "Kelupaan", sub: "lengkung kelupaan; kegagalan pengekodan, pereputan dan kegagalan dapatan semula",
    body: `
      <p class="lede">Hermann Ebbinghaus (1885) menghafal senarai suku kata tak bermakna (seperti JIH dan BAZ), kemudian mempelajarinya semula selepas tangguhan. Dia mengukur apa yang tinggal sebagai <b>penjimatan</b>: berapa kurang masa yang diambil untuk belajar semula berbanding pembelajaran pertama.</p>
      ${ebbTable}
      <p>penjimatan = (masa untuk belajar − masa untuk belajar semula) ÷ masa untuk belajar</p>
      <p><b>Lengkung kelupaan</b>: kelupaan pantas pada mulanya, kemudian mendatar. Dalam angkanya, penjimatan jatuh kepada ${M.EBB[0][1]}% dalam masa ${M.EBB_T[0]} dan kepada ${M.EBB[3][1]}% dalam masa ${M.EBB_T[3]}, tetapi masih ${M.EBB.at(-1)[1]}% selepas ${M.EBB_T.at(-1)}. Rajah ini memplot titik-titiknya pada skala log masa.</p>
      <p>Mengapa kita lupa:</p>
      <ul>
        <li><b>Kegagalan pengekodan</b>: maklumat tidak pernah memasuki memori jangka panjang. Kebanyakan orang tidak dapat melukis bahagian depan syiling yang telah mereka pegang beribu-ribu kali.</li>
        <li><b>Pereputan storan</b>: kesan memori fizikal pudar dari semasa ke semasa.</li>
        <li><b>Kegagalan dapatan semula</b>: memori tersimpan tetapi tidak dapat dicapai. Fenomena <b>di hujung lidah</b> ialah contoh klasik: anda tahu huruf pertama perkataan itu tetapi tidak dapat menyebutnya, dan satu petunjuk mungkin melepaskannya.</li>
      </ul>
      <p>Pembelajaran berlebihan (berlatih melebihi bacaan sempurna pertama) meningkatkan pengekalan, dan pembelajaran semula berjarak meratakan lengkung itu.</p>`,
    cam: { target: [ST.forget, 3.0, 0], az: -4, el: 6, dist: 38 }, lit: 'ebb', look: {}, scene: 'forget',
    fig: "Lengkung kelupaan",
  },
  {
    kicker: '2.7', title: "Interferens dan penindasan", sub: "interferens proaktif dan retroaktif; lupa bermotivasi",
    body: `
      <p class="lede">Ingatan bersaing. Mempelajari satu perkara boleh mengganggu ingatan semula perkara lain, dalam kedua-dua arah masa.</p>
      <ul>
        <li><b>Interferens proaktif</b>: pembelajaran lama mengganggu ingatan semula maklumat baharu (pro = ke hadapan). Kombinasi loker tahun lepas terus datang dalam fikiran apabila anda cuba mengingat kombinasi tahun ini.</li>
        <li><b>Interferens retroaktif</b>: pembelajaran baharu mengganggu ingatan semula maklumat lama (retro = ke belakang). Selepas mempelajari kosa kata bahasa Sepanyol, perkataan Perancis yang dipelajari lebih awal menjadi lebih sukar diingat.</li>
      </ul>
      <p>Dalam rajah, senarai A dipelajari dahulu dan senarai B kedua. Apabila diuji pada B, perkataan daripada A menolak ke hadapan dan sebahagian perkataan B hilang (proaktif); apabila diuji pada A, B mencapai ke belakang (retroaktif). Satu helah ingatan: namakan interferens itu mengikut arah gangguan itu bergerak dari pembelajaran yang <i>mengganggu</i>.</p>
      <p>Sigmund Freud mencadangkan <b>penindasan</b>, iaitu menolak ingatan yang mencetus kebimbangan keluar daripada kesedaran; ramai penyelidik meragui bahawa ia berlaku seperti yang diterangkannya, kerana peristiwa traumatik biasanya diingati dengan terlalu jelas.</p>`,
    cam: { target: [ST.interfere, 2.8, 0], az: -4, el: 10, dist: 42 }, lit: 'pull', look: {}, scene: 'interfere',
    fig: "Lama ke hadapan, baharu ke belakang",
  },
  {
    kicker: '2.7', title: "Memori sebagai pembinaan semula", sub: "kesan maklumat salah, amnesia sumber dan memori palsu",
    body: `
      <p class="lede">Ingatan bukan rakaman. Setiap kali kita mengingat semula sesuatu ingatan, kita membinanya semula, dan apa yang kita pelajari sejak itu boleh teranyam masuk: <b>rekonsolidasi</b> dan <b>ingatan konstruktif</b>.</p>
      <p><b>Kesan maklumat salah</b> (Elizabeth Loftus): maklumat mengelirukan selepas sesuatu peristiwa mengherotkan ingatan tentangnya. Loftus dan Palmer (1974) menunjukkan filem kemalangan kereta kepada pelajar. Apabila ditanya seberapa laju kereta itu bergerak ketika ‘merempuh’ satu sama lain, mereka menganggar purata kira-kira ${M.SPEED.smashed} bsj; apabila ditanya tentang kereta yang ‘bersentuhan’, kira-kira ${M.SPEED.contacted} bsj. Dalam eksperimen kedua, seminggu selepas soalan itu, semua ditanya sama ada mereka nampak kaca pecah. Tiada kaca dalam filem itu:</p>
      ${glassTable}
      <p>Satu kata kerja, seminggu sebelumnya, menggandakan lebih daripada dua kali jawapan ‘ya’ yang palsu: ${pc(G[0].yes / G[0].n)} berbanding ${pc(G[1].yes / G[1].n)} dan ${pc(G[2].yes / G[2].n)}.</p>
      <ul>
        <li><b>Amnesia sumber</b> (salah atribusi sumber): mengingat sesuatu tetapi lupa dari mana datangnya, seperti apabila anda mengingat mimpi sebagai peristiwa sebenar atau sesuatu yang anda baca sebagai sesuatu yang anda lihat.</li>
        <li><b>Pembesaran imaginasi</b>: membayangkan sesuatu peristiwa berulang kali menjadikannya terasa lebih seperti ingatan. Sugesti boleh pergi lebih jauh dan menanam ingatan palsu: dalam kajian ‘hilang di pusat membeli-belah’ oleh Loftus dan Pickrell (1995), ${M.LOST_MALL.yes} daripada ${M.LOST_MALL.n} orang dewasa mengingat, sepenuhnya atau sebahagiannya, satu peristiwa zaman kanak-kanak yang menurut keluarga mereka tidak pernah berlaku.</li>
      </ul>
      <p>Untuk peperiksaan: keterangan saksi mata, soalan mengarah dalam temu bual, dan ingatan ‘terpulih’ tentang trauma yang lama dilupakan semuanya terdedah kepada kesan ini. Keyakinan terhadap sesuatu ingatan bukan bukti bahawa ia tepat.</p>`,
    cam: { target: [ST.loftus - 2.4, 2.4, 0], az: -6, el: 10, dist: 46 }, lit: 'glass', look: {}, scene: 'loftus',
    fig: "Kaca pecah yang tidak pernah ada",
  },
  {
    kicker: '2.8', title: "Teori kecerdasan", sub: "g, kecerdasan pelbagai, teori triarkik, cecair dan terhablur",
    body: `
      <p class="lede"><b>Kecerdasan</b> ialah keupayaan belajar daripada pengalaman, menyelesaikan masalah dan menggunakan pengetahuan untuk menyesuaikan diri dengan keadaan baharu. Ahli psikologi tidak bersetuju sama ada ia satu keupayaan atau beberapa keupayaan.</p>
      <ul>
        <li><b>Kecerdasan am (<i>g</i>)</b>. Charles Spearman (1904) menyedari bahawa orang yang mendapat skor tinggi dalam satu jenis ujian cenderung mendapat skor tinggi dalam yang lain. Dengan menggunakan <b>analisis faktor</b>, kaedah statistik yang mencari kelompok item berkaitan, dia berhujah untuk satu keupayaan am yang mendasari semuanya. Dalam rajah, setiap skor ujian berdiri di atas blok merah yang sama, <i>g</i>, ditambah satu blok biru yang khusus kepada ujian itu (ilustrasi).</li>
        <li><b>Keupayaan mental primer</b>: L. L. Thurstone mengenal pasti tujuh kelompok keupayaan (seperti kefasihan perkataan, keupayaan ruang dan memori), tetapi orang yang kuat dalam satu cenderung kuat dalam yang lain, yang menyokong <i>g</i>.</li>
        <li><b>Kecerdasan pelbagai</b>: Howard Gardner mengemukakan lapan kecerdasan yang agak bebas: linguistik, logik-matematik, muzik, ruang, kinestetik-badan, intrapersonal, interpersonal dan naturalis. Bukti yang dipetiknya: orang dengan <b>sindrom savant</b>, yang mempunyai kemahiran luar biasa dalam satu bidang di samping keupayaan terhad dalam bidang lain, dan kerosakan otak yang memusnahkan satu keupayaan dan membiarkan yang lain.</li>
        <li><b>Teori triarkik</b>: tiga kecerdasan Robert Sternberg: <b>analitikal</b> (penyelesaian masalah akademik), <b>kreatif</b> (menyesuaikan diri dengan keadaan baharu, menjana idea) dan <b>praktikal</b> (tugas harian dengan lebih daripada satu penyelesaian).</li>
        <li><b>Kecerdasan cecair dan terhablur</b> (Raymond Cattell): kecerdasan <b>cecair</b> ialah keupayaan menaakul dengan pantas dan abstrak, yang cenderung menurun pada usia dewasa lewat; kecerdasan <b>terhablur</b> ialah pengetahuan terkumpul dan kemahiran lisan, yang cenderung kekal atau meningkat dengan usia.</li>
      </ul>
      <p><b>Kecerdasan emosi</b> (Salovey dan Mayer) ialah keupayaan mempersepsikan, memahami, mengurus dan menggunakan emosi.</p>`,
    cam: { target: [ST.g, 2.4, 0], az: -10, el: 14, dist: 40 }, lit: 'gpart', look: {}, scene: 'g',
    fig: "Satu keupayaan di bawah setiap skor",
  },
  {
    kicker: '2.8', title: "Mengukur kecerdasan", sub: "umur mental, IQ, penyeragaman dan lengkung normal",
    body: `
      <p class="lede">Alfred Binet dan Théodore Simon (1905) membina ujian praktikal pertama untuk mencari murid sekolah Perancis yang memerlukan bantuan tambahan. Ujian itu menganggar <b>umur mental</b> kanak-kanak: tahap prestasi yang lazim bagi umur kronologi tertentu.</p>
      <p>Lewis Terman di Stanford menyemaknya untuk orang Amerika (<b>Stanford-Binet</b>, 1916) dan menggunakan <b>hasil bahagi kecerdasan</b>:</p>
      <p>IQ = umur mental ÷ umur kronologi × 100</p>
      <p>Seorang kanak-kanak berumur ${M.RATIO_EX.ca} tahun yang berprestasi seperti kanak-kanak biasa berumur ${M.RATIO_EX.ma} tahun mempunyai IQ ${M.ratioIQ(M.RATIO_EX.ma, M.RATIO_EX.ca)}. Nisbah ini kurang sesuai untuk orang dewasa, jadi ujian moden seperti <b>WAIS</b> (dewasa) dan <b>WISC</b> (kanak-kanak) oleh David Wechsler membandingkan seseorang dengan orang lain yang sebaya. WAIS memberikan skor keseluruhan dan skor bahagian (seperti kefahaman verbal, penaakulan persepsi, ingatan kerja dan kelajuan pemprosesan). Hari ini skor IQ sering digunakan untuk mengenal pasti pelajar bagi perkhidmatan pendidikan, seperti pendidikan khas atau program pintar cerdas.</p>
      <p><b>Pemiawaian</b> memberikan ujian kepada <b>sampel pemiawaian</b> yang besar dan mewakili, dalam keadaan yang sama, untuk menetapkan <b>norma</b> yang menjadi perbandingan skor. Skor ditetapkan supaya jatuh dalam <b>lengkung normal</b> dengan min ${I.mean} dan sisihan piawai ${I.sd}:</p>
      ${tbl(['within', 'scores', "peratusan orang"], M.BANDS.map(b => [`${b.k} SD`, `${I.mean - b.k * I.sd}–${I.mean + b.k * I.sd}`, `${b.pct}%`]))}
      <p>Jadi kira-kira ${((100 - M.BANDS[1].pct) / 2).toFixed(1)}% mendapat skor melebihi ${I.mean + 2 * I.sd} dan sebanyak itu juga di bawah ${I.mean - 2 * I.sd}. <b>Ketidakupayaan intelektual</b> didiagnosis daripada skor kira-kira ${I.mean - 2 * I.sd} atau kurang bersama kesukaran menyesuaikan diri dengan tuntutan kehidupan harian; kepintaran cerdas biasanya ditetapkan hampir ${I.mean + 2 * I.sd}.</p>
      <p><b>Kesan Flynn</b>: prestasi mentah purata dalam ujian kecerdasan meningkat sepanjang tahun 1900-an, kira-kira ${M.FLYNN} mata setiap dekad di banyak negara, jadi ujian mesti dipiawai semula. Peningkatan ini dikaitkan dengan perubahan masyarakat seperti status sosioekonomi yang lebih tinggi, penjagaan kesihatan yang lebih baik dan pemakanan yang lebih baik. <b>Ujian pencapaian</b> mengukur apa yang telah anda pelajari (peperiksaan AP); <b>ujian bakat</b> meramalkan keupayaan anda untuk belajar (SAT dibina sebagai ujian bakat).</p>`,
    cam: { target: [ST.normal - 1.6, 3.0, 0], az: -4, el: 6, dist: 40 }, lit: 'band', look: {}, scene: 'normal',
    fig: "Skor pada lengkung normal",
  },
  {
    kicker: '2.8', title: "Kebolehpercayaan, kesahan dan keadilan", sub: "apa yang menjadikan ujian baik; ancaman stereotaip; pemikiran",
    body: `
      <p class="lede">Ujian yang berguna mestilah <b>boleh dipercayai</b> (konsisten) dan <b>sah</b> (mengukur apa yang didakwa diukurnya).</p>
      <ul>
        <li><b>Kebolehpercayaan</b>: sejauh mana ujian memberikan keputusan yang konsisten. Disemak melalui <b>ujian-ujian semula</b> (ujian yang sama pada dua kali), <b>belah dua</b> (skor pada kedua-dua separuh sepadan) atau bentuk alternatif.</li>
        <li><b>Kesahan</b>: sejauh mana ujian mengukur atau meramalkan apa yang sepatutnya. <b>Kesahan kandungan</b>: ia mensampel tingkah laku yang diminati (ujian memandu yang menguji pemanduan). <b>Kesahan ramalan</b>: ia meramalkan tingkah laku yang dimaksudkan untuk diramalkan (skor bakat dan gred kemudian). <b>Kesahan konstruk</b>: ia mengukur sifat teori (kecerdasan, kebimbangan) yang didakwanya.</li>
      </ul>
      <p>Dalam rajah, tengah sasaran ialah nilai sebenar. Dart berkelompok di situ: boleh dipercayai dan sah. Berkelompok di satu sisi: boleh dipercayai tetapi tidak sah (penimbang yang sentiasa membaca lima paun lebih berat). Bertabur: tidak kedua-duanya. <b>Ujian boleh dipercayai tanpa sah, tetapi tidak boleh sah tanpa boleh dipercayai.</b></p>
      <p><b>Keadilan dan bias.</b> Sesuatu ujian bias jika ia meramalkan kurang tepat bagi satu kumpulan berbanding kumpulan lain; item yang bergantung pada pengalaman satu budaya boleh menjadikannya bias budaya. Pada awal 1900-an, ujian kecerdasan disalahgunakan di Amerika Syarikat untuk menyokong gerakan eugenik, termasuk sekatan imigresen dan pensterilan paksa. Skor juga telah digunakan untuk menghadkan akses kepada pekerjaan, pangkat tentera dan sekolah.</p>
      <ul>
        <li><b>Ancaman stereotaip</b>: kebimbangan yang mengesahkan diri bahawa seseorang akan dinilai oleh stereotaip negatif, yang boleh merendahkan prestasi (Steele dan Aronson, 1995). <b>Angkatan stereotaip</b> ialah rangsangan yang diperoleh sesetengah orang daripada stereotaip positif tentang kumpulan mereka. Pembuat ujian bertujuan menghasilkan ujian yang responsif secara sosiobudaya untuk mengurangkan kedua-duanya.</li>
        <li><b>Pola fikir</b> (Carol Dweck): <b>pola fikir berkembang</b>, kepercayaan bahawa keupayaan boleh dibangunkan dengan usaha, dikaitkan dengan ketabahan menghadapi kesukaran; <b>pola fikir tetap</b> menganggap keupayaan tidak boleh berubah.</li>
      </ul>
      <p>Baka dan persekitaran kedua-duanya penting: kembar seiras, walaupun dibesarkan berasingan, mempunyai skor yang lebih serupa daripada kembar tak seiras, dan persekitaran yang diperkaya atau kekurangan menaikkan atau menurunkan skor. Skor berbeza lebih banyak dalam mana-mana kumpulan daripada antara kumpulan, dan kemiskinan, diskriminasi dan persekolahan yang tidak sama rata boleh merendahkan skor individu dan seluruh kumpulan. Perbezaan antara kumpulan tidak menunjukkan bahawa ia bersifat genetik.</p>`,
    cam: { target: [ST.target, 2.4, 0], az: -4, el: 6, dist: 46 }, lit: 'darts', look: {}, scene: 'target',
    fig: "Boleh dipercayai, sah, atau tiada kedua-duanya",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const storeFacts = () => [["setiap gelung", `${M.STORE.n} stimuli`], ['attended', `${M.STORE_ATT}`], ['encoded', `${M.STORE_LTM}`], ['', "ilustrasi, bukan data"]];
const flip = s => M.flipsLanded(M.U(s, 'coins'));
export const PLATES = {
  sensory: { text: "Memori deria: rekod besar dan singkat bagi segala yang diterima oleh deria. Apa yang tidak diberi perhatian akan hilang.", facts: () => [["ikonik (penglihatan)", M.SENSE.iconic], ["ekoik (bunyi)", `${M.SENSE.echoic[0]}–${M.SENSE.echoic[1]} saat`]] },
  stm: { text: "Memori jangka pendek: beberapa item yang anda sedari sekarang. Ulangan mengekalkannya; tanpanya ia pudar.", facts: () => [['capacity', `${M.MILLER.span} ± ${M.MILLER.pm} item`], ["tanpa ulangan", `kurang daripada kira-kira ${M.STM_S} saat`]] },
  ltm: { text: "Memori jangka panjang: stor kekal, dengan kapasiti yang pada asasnya tidak terhad.", facts: () => [['in', 'encoding'], ['out', "dapatan semula, kembali ke memori jangka pendek"]] },
  flow: { text: "Proses antara stor: perhatian (deria ke jangka pendek), pengekodan (jangka pendek ke jangka panjang) dan dapatan semula (kembali semula).", facts: () => [['model', "Atkinson dan Shiffrin, 1968"]] },
  items: { text: "Rangsangan yang tiba: yang kelabu tidak pernah diberi perhatian dan pudar daripada memori deria; yang merah diberi perhatian, dan sebahagiannya dikodkan.", facts: storeFacts },
  ground: { text: "Latar: latar belakang yang menjadi tempat figura menonjol. Dalam figura boleh balik, figura dan latar boleh bertukar tempat.", facts: () => [['principle', "figura dan latar"]] },
  discs: { text: "Cakera yang sama sepanjang masa. Hanya jarak, warna atau susunannya yang berubah, dan minda mengelompokkannya semula.", facts: s => { const g = M.GESTALT[M.part(s, 'gestalt', 4).k]; return [['now', g.name], ['', g.text]]; } },
  players: { text: "Pasukan berbaju putih. Penonton diminta mengira hantaran mereka.", facts: () => [['task', "kira hantaran"]] },
  others: { text: "Pasukan berbaju hitam, menghantar bola mereka sendiri. Mengabaikan mereka juga memerlukan perhatian.", facts: () => [['task', "abaikan mereka"]] },
  ball: { text: "Bola, yang diikuti oleh perhatian dari pemain ke pemain.", facts: s => [["hantaran setakat ini", `${M.passCount(M.U(s, 'attend'))} of ${M.PASSES}`]] },
  spot: { text: "Perhatian terpilih: menumpukan pada sebahagian kecil daripada apa yang diterima oleh deria.", facts: () => [["di dalamnya", "hantaran itu"], ["di luarnya", "hampir semua yang lain"]] },
  gorilla: { text: "Seseorang berpakaian gorila berjalan melalui, berhenti dan memukul dadanya, dengan jelas kelihatan. Kira-kira separuh penonton dalam kajian Simons dan Chabris (1999) tidak pernah melihatnya: kebutaan tidak perhatian.", facts: () => [['study', "Simons dan Chabris, 1999"], ["terlepas pandang", "kira-kira separuh"]] },
  eyes: { text: "Dua mata yang terpisah beberapa sentimeter, masing-masing dengan pandangan yang sedikit berbeza: punca petunjuk binokular.", facts: () => [['cues', "disparity retina, penumpuan"]] },
  object: { text: "Objek, bergerak lebih dekat dan lebih jauh.", facts: s => { const d = M.depthD(M.U(s, 'depth')); return [['distance', `${d.toFixed(1)} units`], ['convergence', `${M.convergence(d).toFixed(0)}°`]]; } },
  sight: { text: "Garis penglihatan dari setiap mata. Semakin dekat objek, semakin banyak mata berpusing ke dalam (penumpuan) dan semakin berbeza imejnya (disparity retina).", facts: s => { const d = M.depthD(M.U(s, 'depth')); return [["sudut antara keduanya", `${M.convergence(d).toFixed(0)}°`], ['range', `${M.convergence(M.DEPTH[1]).toFixed(0)}° jauh hingga ${M.convergence(M.DEPTH[0]).toFixed(0)}° dekat`]]; } },
  picture: { text: "Gambar rata yang masih menunjukkan kedalaman, melalui petunjuk monokular.", facts: () => [['shown', "perspektif linear, kecerunan tekstur, saiz relatif"], ['also', "tindihan, kejelasan relatif"]] },
  concept: { text: "Konsep ‘burung’: pengelompokan mental bagi benda yang serupa. Pinggirnya kabur, bukan tajam.", facts: () => [['typicality', "jarak dari pusat (ilustrasi)"]] },
  proto: { text: "Prototaip: contoh terbaik bagi kategori itu, yang menjadi perbandingan kes baharu.", facts: () => [['bird', 'robin'], ['researcher', "Eleanor Rosch"]] },
  members: { text: "Ahli kategori, daripada tipikal (dekat dengan murai) hingga tidak tipikal (dekat dengan pinggir).", facts: () => [['typical', "pipit, jay biru"], ['atypical', "penguin, burung unta"]] },
  probe: { text: "Kes baharu dinilai mengikut persamaannya dengan prototaip: cepat jika dekat dengannya, perlahan jika jauh daripadanya.", facts: s => { const p = M.PROBES[M.part(s, 'proto', 3).k]; return [['case', p.name], ['judged', `${p.yes ? "seekor burung, " : ''}${p.speed}`]]; } },
  grid: { text: "Ruang masalah: setiap tempat yang mungkin menyimpan jawapan.", facts: () => [['possibilities', `${M.SEARCH.n}`]] },
  lids: { text: "Setiap penutup yang diangkat ialah satu kemungkinan yang disemak.", facts: s => { const p = M.part(s, 'search', 2); return [['strategy', p.k ? 'heuristic' : 'algorithm'], ['checks', `${M.searchOpen(p.k, p.u)}`]]; } },
  answer: { text: "Jawapannya. Algoritma dijamin menemuinya; heuristik menemuinya dengan cepat di sini kerana ia berada di tempat yang ditunjukkan oleh pengalaman.", facts: () => [['algorithm', `${M.ALG_CHECKS} checks`], ['heuristic', `${M.HEU_CHECKS} checks`]] },
  hunch: { text: "Tempat yang berkemungkinan: petua heuristik tentang di mana hendak melihat dahulu.", facts: () => [["dicuba dahulu", `${M.SEARCH.likely.length} places`]] },
  coins: { text: "Lambungan syiling yang adil: merah kepala, biru ekor. Satu siri kepala tidak mengubah apa-apa tentang lambungan seterusnya.", facts: s => { const n = flip(s); return [['flipped', `${n} of ${M.FLIPS.length}`], ['run', n ? `${M.runOf(n)} ${M.FLIPS[n - 1] === 'H' ? 'heads' : 'tails'}` : '–']]; } },
  chance: { text: "Peluang kepala pada lambungan seterusnya: sentiasa 50%. Mempercayai ekor sudah ‘sampai gilirannya’ selepas satu siri kepala ialah kekeliruan penjudi.", facts: () => [['heads', pc(M.P_HEADS)], ['tails', pc(1 - M.P_HEADS)], ["lima kepala, sebelum melambung", pc(M.RUN5, 1)]] },
  ltm2: { text: "Memori jangka panjang, yang digunakan dan ditambah oleh memori kerja.", facts: () => [['link', "penimbal episodik"]] },
  exec: { text: "Eksekutif pusat: mengarahkan perhatian antara bahagian lain dan menyelaraskannya.", facts: s => [["memberi perhatian kepada", M.WM[M.part(s, 'wm', 2).k].name]] },
  loop: { text: "Gelung fonologi: menyimpan perkataan dan bunyi dengan mengulangnya.", facts: () => [['example', "mengulang nombor telefon"]] },
  pad: { text: "Papan lakar visuospatial: menyimpan imej dan susun atur ruang.", facts: () => [['example', "membayangkan laluan pulang"]] },
  buffer: { text: "Penimbal episodik: mengikat bunyi, imej dan memori jangka panjang menjadi satu episod.", facts: () => [['added', "Baddeley, 2000"]] },
  letters: { text: "Dua belas huruf berasingan: terlalu banyak untuk disimpan satu demi satu.", facts: () => [['letters', M.LETTERS]] },
  chunks: { text: "Ketulan: huruf yang disusun menjadi unit yang dikenali, setiap satu disimpan sebagai satu item.", facts: () => [['chunks', M.CHUNKS.join(', ')]] },
  span: { text: "Span memori jangka pendek: kira-kira tujuh item, lebih kurang dua.", facts: s => [["sedang digunakan", M.chunkW(M.U(s, 'chunk')) < 0.5 ? `semua ${M.MILLER.span}, dan lebih` : `${M.CHUNKS.length} of ${M.MILLER.span}`]] },
  now: { text: "Diingati serta-merta: keutamaan dan kebaruan (data hipotesis).", facts: () => [["perkataan pertama", `${M.SERIAL.now[0]}%`], ['middle', `${Math.min(...M.SERIAL.now)}%`], ["perkataan terakhir", `${M.SERIAL.now.at(-1)}%`]] },
  late: { text: "Diingati selepas 30 saat mengira ke belakang: kesan kebaruan hilang, kesan keutamaan kekal (data hipotesis).", facts: () => [["perkataan terakhir", `${M.SERIAL.late.at(-1)}%`]] },
  stmcurve: { text: "Ingatan semula beberapa huruf apabila ulangan disekat: kehilangan curam dalam beberapa saat. Nilai ilustrasi; bentuknya ialah bentuk Peterson dan Peterson (1959).", facts: () => [["serta-merta", `${Math.round(M.recallAt(0))}%`], [`selepas ${M.DECAY.max} s`, `${Math.round(M.recallAt(M.DECAY.max))}%`]] },
  delay: { text: "Tangguhan, dihabiskan dengan mengira ke belakang dengan gandaan tiga supaya huruf tidak dapat diulang.", facts: s => { const t = M.decayT(M.U(s, 'decay')); return [['delay', `${t.toFixed(1)} s`], ['recalled', `${Math.round(M.recallAt(t))}%`]]; } },
  water: { text: "Di bawah air: satu daripada dua konteks pembelajaran.", facts: () => [['study', "Godden dan Baddeley, 1975"]] },
  same: { text: "Diuji di tempat yang sama dengan tempat belajar: lebih banyak perkataan diingati (kiraan hipotesis).", facts: () => M.CTX.filter(c => c.learn === c.test).map(c => [`belajar dan diuji ${c.test === 'land' ? "di darat" : 'underwater'}`, `${c.words}`]) },
  diff: { text: "Diuji di tempat lain: kurang perkataan diingati (kiraan hipotesis).", facts: () => M.CTX.filter(c => c.learn !== c.test).map(c => [`belajar ${c.learn === 'land' ? "di darat" : 'underwater'}, diuji ${c.test === 'land' ? "di darat" : 'underwater'}`, `${c.words}`]) },
  ebb: { text: "Penjimatan Ebbinghaus semasa belajar semula, selepas setiap sela: kehilangan pantas, kemudian ekor panjang yang perlahan.", facts: s => { const k = M.ebbShown(M.U(s, 'forget')); return k ? [['after', M.EBB_T[k - 1]], ['savings', `${M.EBB[k - 1][1]}%`]] : [['savings', "Ebbinghaus, 1885"]]; } },
  listA: { text: "Senarai A, dipelajari dahulu.", facts: () => [['words', `${M.LIST}`]] },
  listB: { text: "Senarai B, dipelajari kedua.", facts: () => [['words', `${M.LIST}`]] },
  pull: { text: "Gangguan: proaktif apabila pembelajaran lama mengganggu yang baharu, retroaktif apabila pembelajaran baharu mengganggu yang lama.", facts: s => { const g = M.INTERFERE[M.part(s, 'interfere', 2).k]; return [['now', g.name], ['', g.text]]; } },
  cars: { text: "Filem: dua kereta berlanggar. Tiada kaca pecah di dalamnya.", facts: () => [['‘smashed’', `kira-kira ${M.SPEED.smashed} mph`], ['‘contacted’', `kira-kira ${M.SPEED.contacted} mph`]] },
  glass: { text: "Seminggu selepas soalan, peratusan yang mengatakan mereka telah melihat kaca pecah (Loftus dan Palmer, 1974, eksperimen 2).", facts: () => G.map(g => [g.verb, `${g.yes} of ${g.n}`]) },
  tests: { text: "Empat ujian bagi keupayaan yang berbeza. Skor padanya berkorelasi: orang yang tinggi dalam satu cenderung tinggi dalam yang lain.", facts: () => [['tests', M.ABIL.map(a => a.name).join(', ')]] },
  gpart: { text: "g, kecerdasan am: keupayaan dikongsi yang ditemui Spearman melalui analisis faktor, yang mendasari setiap ujian.", facts: () => [["dikemukakan oleh", "Charles Spearman, 1904"], ['method', "analisis faktor"]] },
  spart: { text: "s: apa yang diukur oleh setiap ujian selain g. Ketinggiannya ialah ilustrasi.", facts: () => M.ABIL.map(a => [a.name, `${a.s.toFixed(1)}`]) },
  curve: { text: "Lengkung normal skor kecerdasan, mengikut reka bentuk: min 100, sisihan piawai 15.", facts: () => [['mean', `${I.mean}`], ['SD', `${I.sd}`]] },
  band: { text: "Skor dalam lingkungan satu, dua dan tiga sisihan piawai daripada min.", facts: s => { const b = M.BANDS[M.part(s, 'normal', 3).k]; return [['band', `${I.mean - b.k * I.sd}–${I.mean + b.k * I.sd}`], ['share', `${b.pct}%`]]; } },
  targets: { text: "Tiga ujian yang disasarkan pada nilai benar yang sama, iaitu tepat pada sasaran.", facts: () => M.TARGETS.map(t => [t.name, t.key === 'both' ? "berkelompok pada sasaran" : t.key === 'rel' ? "berkelompok, tersasar" : 'scattered']) },
  darts: { text: "Setiap anak panah ialah satu pengukuran. Rapat antara satu sama lain: boleh dipercayai. Berpusat pada sasaran tepat: sah.", facts: () => [["setiap ujian", `${M.DARTS}`]] },
};
