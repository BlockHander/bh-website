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
    kicker: "Bab 5", title: "Dampak komputasi", sub: "dampak, akses, bias, hukum, dan keamanan",
    body: `
      <p class="lede">Inovasi komputasi dibuat untuk suatu tujuan. Inovasi itu dipakai untuk orang lain, oleh orang-orang yang tidak pernah ditemui pembuatnya, dengan dampak yang tidak direncanakan siapa pun.</p>
      <p>Gambar ini menunjukkan satu perlindungan yang membuat Internet cukup aman untuk perbankan dan kedokteran: <b>enkripsi kunci publik</b>. Penerima membagikan gembok terbuka (biru), yaitu <b>kunci publik</b>-nya. Siapa pun dapat mengatupkannya pada sebuah pesan, tetapi hanya <b>kunci privat</b> penerima (merah) yang dapat membukanya. Penyadap di jaringan melihat kotak itu lewat dan hanya membaca teks teracak: <code>${M.MSG.cipher}</code>.</p>
      <p>Bab ini adalah Gagasan Besar ${M.EXAM.big} AP Computer Science Principles, <b>Dampak Komputasi</b>: ${M.EXAM.weight} dari ${M.EXAM.mcq} soal pilihan ganda pada ujian. Bab ini mencakup bagaimana sebuah inovasi dapat membantu dan merugikan (5.1), siapa yang memiliki akses ke komputasi (5.2), bias (5.3), memecahkan masalah dalam skala besar bersama banyak orang (5.4), hukum dan etika materi digital (5.5), serta menjaga keamanan data dan perangkat (5.6).</p>
      <p>Lima soal ujian datang sebagai satu set tentang bacaan yang menjelaskan sebuah inovasi komputasi: apa yang dilakukannya, data yang dipakainya, dan dampaknya. Setiap inovasi dalam bab ini bersifat hipotetis, dibuat untuk menunjukkan satu gagasan.</p>`,
    cam: { target: [ST.pk, 0.5, 0], az: -8, el: 8, dist: 42 }, lit: 'pubkey', look: {}, scene: 'pk',
    fig: "Kotak terkunci, kunci publik, dan kunci privat",
  },
  {
    kicker: '5.1', title: "Dampak yang bermanfaat dan merugikan", sub: "satu dampak, dua sudut pandang",
    body: `
      <p class="lede"><b>Manusia menciptakan inovasi komputasi</b>, dan cara orang menyelesaikan tugas berubah untuk memanfaatkannya.</p>
      <p>Gambar ini mengikuti sebuah aplikasi navigasi hipotetis. Tujuannya, lingkaran terdalam, adalah ${M.EFFECTS[0].text}. Pada lingkaran berikutnya, cara orang mengerjakan tugas berubah: perusahaan pengiriman merencanakan rutenya dengan aplikasi itu, dan pengemudi berhenti mempelajari jalan.</p>
      <p>Lingkaran terluar memuat dampak yang tidak direncanakan siapa pun. <b>Tidak semua dampak inovasi komputasi dapat diantisipasi sebelumnya.</b> Aplikasi ini mengalihkan ${bySeen[0].text.replace('traffic routed', 'traffic')}; ia mencatat ke mana ponsel pergi; dan data lalu lintasnya ternyata membantu perencana kota.</p>
      <p><b>Satu dampak dapat dipandang sebagai bermanfaat sekaligus merugikan</b>, oleh orang yang berbeda atau bahkan oleh orang yang sama. Lalu lintas yang dialihkan ke jalan sepi berarti perjalanan lebih singkat bagi pengemudi dan kebisingan bagi orang yang tinggal di sana (petak setengah merah, setengah biru). Pengemudi yang berhenti mempelajari jalan menghemat tenaga, lalu tersesat saat ponselnya mati.</p>
      <p>Kemajuan komputasi juga telah melahirkan dan meningkatkan <b>kreativitas di bidang lain</b>, seperti kedokteran, rekayasa, komunikasi, dan seni: instrumen baru, jenis citra baru, cara baru memodelkan rancangan sebelum dibangun.</p>`,
    cam: { target: [ST.fx, 0, 0.6], az: -6, el: 28, dist: 48 }, lit: 'effects', look: {}, scene: 'fx',
    fig: "Dampak yang menyebar dari sebuah aplikasi",
  },
  {
    kicker: '5.1', title: "Di luar tujuan semula", sub: "penggunaan yang tidak direncanakan siapa pun",
    body: `
      <p class="lede">Inovasi komputasi dapat dipakai dengan cara yang semula tidak dimaksudkan penciptanya.</p>
      <p>CED memberikan tiga contoh. <b>World Wide Web</b> awalnya dimaksudkan hanya untuk pertukaran informasi yang cepat dan mudah di kalangan ilmuwan. <b>Iklan bertarget</b> membantu bisnis, tetapi dapat disalahgunakan pada tingkat individu maupun agregat. <b>Pembelajaran mesin dan penambangan data</b> telah memungkinkan inovasi di bidang kedokteran, bisnis, dan sains, tetapi informasi yang ditemukan dengan cara ini juga telah dipakai untuk mendiskriminasi kelompok orang.</p>
      <p><b>Pembagian yang cepat</b> sebuah program, atau menjalankannya dengan banyak pengguna, dapat berdampak besar di luar tujuan atau kendali programmer. Pada gambar, setiap pengguna meneruskan program ke ${S.fan} orang lagi. Setelah ${S.gens} putaran, ${M.USERS} orang memilikinya; programmer hanya mempertimbangkan ${S.foreseen + 1} putaran pertama, dan ${M.UNINTENDED} pengguna (merah) memakainya untuk kegunaan yang tidak dimaksudkan siapa pun.</p>
      <p>Sebagian kegunaan itu dapat merugikan masyarakat, ekonomi, atau budaya. <b>Programmer yang bertanggung jawab</b> berusaha mempertimbangkan cara-cara tak terduga inovasi mereka dapat dipakai, serta dampak bermanfaat dan merugikan dari pemakaian itu. Tetapi <b>seorang programmer tidak mungkin mempertimbangkan semua cara</b> sebuah inovasi dapat dipakai.</p>
      <p>Dampak yang tidak dimaksudkan tidak selalu merugikan. Inovasi komputasi sering memiliki <b>dampak bermanfaat yang tidak dimaksudkan</b> dengan mendorong kemajuan di bidang lain.</p>`,
    cam: { target: [ST.spread, -0.1, 0], az: -4, el: 4, dist: 44 }, lit: 'users', look: {}, scene: 'spread',
    fig: "Sebuah program dibagikan, putaran demi putaran",
  },
  {
    kicker: '5.2', title: "Kesenjangan digital", sub: "siapa yang daring, dan siapa yang tidak",
    body: `
      <p class="lede"><b>Kesenjangan digital</b> merujuk pada perbedaan akses ke perangkat komputasi dan Internet, berdasarkan karakteristik sosial-ekonomi, geografis, atau demografis.</p>
      <p>Akses Internet bervariasi menurut penghasilan dan kekayaan, tempat tinggal, karakteristik seperti usia, dan antarnegara. Gambar ini menunjukkan tiga tempat hipotetis dengan masing-masing ${V0.homes} rumah: ${V0.on} terhubung di ${V0.name}, ${V1.on} di ${V1.name}, ${V2.on} di ${V2.name}, tempat jaringan hanya menjangkau tepinya.</p>
      <p>Kesenjangan ini dapat memengaruhi <b>kelompok maupun individu</b>: satu lembah penuh tanpa jaringan, atau satu siswa di kota yang terhubung yang keluarganya tidak punya komputer di rumah.</p>
      <p>Hal ini menimbulkan masalah <b>kesetaraan, akses, dan pengaruh</b>, baik secara global maupun lokal. Orang yang tidak daring dapat ketinggalan pekerjaan, tugas sekolah, layanan kesehatan, dan layanan pemerintah yang beralih ke daring, dan kebutuhan serta pandangan mereka bisa kurang diperhitungkan di tempat keputusan dibuat secara daring.</p>
      <p>Kesenjangan digital <b>dipengaruhi oleh tindakan individu, organisasi, dan pemerintah</b>. Pada gambar, pemerintah atau organisasi membangun jaringan hingga ke lembah (merah), dan ${V2.after} dari ${V2.homes} rumahnya menjadi terhubung. Perpustakaan yang meminjamkan laptop, perusahaan yang menentukan harga layanannya, keluarga yang memilih paket: masing-masing menggeser kesenjangan itu.</p>`,
    cam: { target: [ST.divide, -1.2, 0.6], az: -4, el: 36, dist: 44 }, lit: 'newline', look: {}, scene: 'divide',
    fig: "Rumah yang daring, dan jaringan baru",
  },
  {
    kicker: '5.3', title: "Bias komputasi", sub: "model mempelajari apa yang diperlihatkan kepadanya",
    body: `
      <p class="lede">Inovasi komputasi dapat mencerminkan bias manusia yang sudah ada, karena <b>bias yang tertulis dalam algoritma</b> atau <b>bias dalam data</b> yang dipakai inovasi itu.</p>
      <p>Pada gambar (hipotetis), sebuah populasi memiliki ${M.POP.a} orang di kelompok A dan ${M.POP.b} di kelompok B. Data latih untuk sebuah model, misalnya asisten suara, dikumpulkan secara tidak merata: ${M.TRAIN.a} dari A dan hanya ${M.TRAIN.b} dari B. Kelompok B adalah ${pc(M.POP_B)} populasi dan ${pc(M.TRAIN_B)} dari apa yang dipelajari model.</p>
      <p>Diuji pada ${M.TEST.n} orang baru dari tiap kelompok, model benar untuk ${M.TEST.a} di kelompok A dan hanya ${M.TEST.b} di kelompok B. Tidak ada yang menulis “perlakukan kelompok B lebih buruk” dalam kodenya. Bias itu masuk bersama data.</p>
      <p><b>Bias dapat tertanam di semua tingkat pengembangan perangkat lunak</b>: dalam masalah yang dipilih, data yang dikumpulkan, cara data diberi label, apa yang diberi ganjaran oleh algoritma, dan cara hasilnya diuji.</p>
      <p><b>Programmer harus bertindak untuk mengurangi bias</b> dalam algoritma yang dipakai inovasi komputasi, sebagai cara melawan bias manusia yang sudah ada: kumpulkan data yang mewakili semua orang yang akan dilayani inovasi itu, dan uji hasilnya untuk setiap kelompok, bukan hanya rata-ratanya.</p>`,
    cam: { target: [ST.bias - 0.4, -0.6, 0], az: -4, el: 30, dist: 44 }, lit: 'training', look: {}, scene: 'bias',
    fig: "Sampel yang miring, keluaran yang miring",
  },
  {
    kicker: '5.4', title: "Crowdsourcing", sub: "memecahkan masalah dalam skala besar",
    body: `
      <p class="lede"><b>Crowdsourcing</b> adalah praktik memperoleh masukan atau informasi dari banyak orang melalui Internet.</p>
      <p>Pada gambar, penghitungan burung hipotetis: ${C.devices} relawan masing-masing mengirim ${C.each} pengamatan dari ponsel mereka, ${C.devices} × ${C.each} = ${M.CROWD_TOTAL} laporan, lebih banyak daripada yang bisa dikumpulkan beberapa peneliti sendirian. Setiap laporan kecil; bersama-sama mereka mencakup seluruh wilayah.</p>
      <p>Itulah <b>sains warga</b>: penelitian ilmiah yang dilakukan seluruhnya atau sebagian oleh individu-individu tersebar, banyak di antaranya bukan ilmuwan, yang menyumbangkan data yang relevan untuk penelitian memakai perangkat komputasi mereka sendiri. Sains telah dipengaruhi oleh pemanfaatan sains terdistribusi dan sains warga untuk memecahkan masalah ilmiah.</p>
      <p>Akses yang luas ke informasi dan data publik mempermudah <b>mengidentifikasi masalah, mengembangkan solusi, dan menyebarkan hasil</b>. Kemampuan manusia dapat ditingkatkan oleh <b>kolaborasi melalui komputasi</b>.</p>
      <p>Crowdsourcing juga menawarkan model kolaborasi baru, seperti <b>menghubungkan bisnis atau tujuan sosial dengan pendanaan</b>: banyak orang masing-masing menyumbang sedikit, secara daring, untuk proyek yang ingin mereka wujudkan.</p>`,
    cam: { target: [ST.crowd, 0, 0], az: -4, el: 30, dist: 40 }, lit: 'project', look: {}, scene: 'crowd',
    fig: "Banyak laporan yang menumpuk",
  },
  {
    kicker: '5.5', title: "Kekayaan intelektual", sub: "menyalin itu mudah; kepemilikan tetap ada",
    body: `
      <p class="lede">Materi yang dibuat di komputer adalah <b>kekayaan intelektual</b> penciptanya atau suatu organisasi.</p>
      <p>Karya digital dapat disalin dengan sempurna, hampir tanpa biaya, dan dikirim ke mana saja dalam hitungan detik. Pada gambar, ${M.COPIES} salinan identik meninggalkan aslinya. <b>Kemudahan akses dan distribusi</b> itu menimbulkan masalah kekayaan intelektual tentang kepemilikan, nilai, dan pemakaian: siapa yang memiliki sebuah salinan, berapa nilai karya itu ketika salinannya gratis, dan siapa yang boleh memakainya, serta bagaimana caranya.</p>
      <p>Perlu diambil langkah untuk <b>melindungi kekayaan intelektual</b>: lisensi yang menyatakan apa yang boleh dilakukan orang lain, dan kehati-hatian tentang di mana sebuah karya dibagikan.</p>
      <p>Memakai materi buatan orang lain <b>tanpa izin dan menyajikannya sebagai milik sendiri adalah plagiarisme</b>, dan dapat berakibat hukum. Pada gambar, salinan ${M.PLAGIARIZED + 1} dicabut nama penciptanya dan diganti dengan nama lain (merah).</p>
      <p>Pemakaian materi buatan orang lain <b>harus selalu dikutip</b>, bahkan ketika pemakaiannya diizinkan.</p>`,
    cam: { target: [ST.ip - 0.6, -0.2, 0], az: -6, el: 6, dist: 40 }, lit: 'copies', look: {}, scene: 'ip',
    fig: "Salinan, dikutip dan tidak",
  },
  {
    kicker: '5.5', title: "Memakai karya orang lain secara sah", sub: "Creative Commons, sumber terbuka, akses terbuka",
    body: `
      <p class="lede">Beberapa cara sah untuk memakai materi buatan orang lain, dari CED:</p>
      <p><b>Creative Commons</b>: lisensi hak cipta publik yang memungkinkan distribusi bebas atas karya yang semestinya dilindungi hak cipta. Lisensi ini dipakai ketika pembuat konten ingin memberi orang lain hak untuk membagikan, memakai, dan mengembangkan karya yang telah dibuatnya. Pada gambar, karya baru (merah) dibangun di atas karya berlisensi.</p>
      <p><b>Sumber terbuka</b>: program yang tersedia secara bebas dan boleh didistribusikan ulang serta dimodifikasi. Pada gambar, sebuah salinan program dibuat dan satu barisnya diubah.</p>
      <p><b>Akses terbuka</b>: hasil penelitian daring yang bebas dari segala pembatasan akses, dan bebas dari banyak pembatasan pemakaian, seperti pembatasan hak cipta atau lisensi. Pembaca mencapai makalah tanpa penghalang apa pun.</p>
      <p>Creative Commons, sumber terbuka, dan akses terbuka telah <b>memungkinkan akses luas ke informasi digital</b>. Semuanya tidak menghapus kewajiban mengutip: materi buatan orang lain tetap harus dicantumkan sumbernya.</p>`,
    cam: { target: [ST.lic, 0, 0], az: -4, el: 12, dist: 42 }, lit: 'cc', look: {}, scene: 'lic',
    fig: "Tiga cara berbagi",
  },
  {
    kicker: '5.5', title: "Masalah hukum dan etika", sub: "ketika komputasi dipakai untuk merugikan",
    body: `
      <p class="lede">Seperti teknologi atau media mana pun, <b>memakai komputasi untuk merugikan individu atau kelompok orang</b> menimbulkan masalah hukum dan etika.</p>
      <p>Contoh CED tentang inovasi yang menimbulkan masalah semacam itu: pengembangan perangkat lunak yang memungkinkan <b>akses ke unduhan dan streaming media digital</b> (dapat membagikan karya yang tidak disetujui pemiliknya untuk dibagikan); pengembangan <b>algoritma yang mengandung bias</b> (5.3); dan adanya <b>perangkat komputasi yang mengumpulkan dan menganalisis data dengan memantau aktivitas secara terus-menerus</b>.</p>
      <p>Gambar ini adalah yang terakhir: sensor rumah hipotetis yang mencatat pembacaan setiap ${M.MON.every} detik. Itu ${n0(M.PER_HOUR)} pembacaan per jam dan ${n0(M.PER_DAY)} per hari, tentang orang-orang di rumah itu, dikirim ke server perusahaan yang mungkin tidak pernah mereka lihat.</p>
      <p>Komputasi dapat berperan dalam <b>isu sosial dan politik</b>, yang pada gilirannya sering menimbulkan masalah hukum dan etika: siapa yang boleh melihat data, siapa yang menentukan apa yang ditampilkan, siapa yang didengar.</p>
      <p>Dan <b>kesenjangan digital</b> (5.2) menimbulkan masalah etika seputar komputasi: siapa yang mendapat manfaat, dan siapa yang tertinggal.</p>`,
    cam: { target: [ST.mon, 0.4, 0], az: -8, el: 14, dist: 40 }, lit: 'log', look: {}, scene: 'mon',
    fig: "Perangkat yang tidak pernah berhenti merekam",
  },
  {
    kicker: '5.6', title: "Informasi yang dapat mengidentifikasi pribadi", sub: "apa yang dikumpulkan, dan mengapa",
    body: `
      <p class="lede"><b>Informasi yang dapat mengidentifikasi pribadi</b> (PII) adalah informasi tentang seseorang yang mengidentifikasi, menghubungkan, menyangkut, atau menggambarkannya.</p>
      <p>Contoh PII: nomor identitas kependudukan, usia, ras, nomor telepon, informasi medis, informasi keuangan, dan data biometrik (sidik jari, wajah).</p>
      <p>Banyak di antaranya dikumpulkan saat orang memakai komputasi. <b>Mesin pencari</b> dapat merekam dan menyimpan riwayat pencarian, lalu memakainya untuk menyarankan situs web atau untuk pemasaran bertarget. <b>Situs web</b> dapat mencatat siapa yang telah melihat halamannya. <b>Perangkat, situs web, dan jaringan</b> dapat mengumpulkan lokasi pengguna; program dapat mencatat ke mana kamu pergi, bagaimana kamu sampai di sana, dan berapa lama kamu tinggal.</p>
      <p>Sebagian dari ini membantu pengguna. PII dan informasi lain yang ditaruh secara daring dapat dipakai untuk <b>meningkatkan pengalaman daring pengguna</b>, dan PII yang tersimpan secara daring dapat <b>mempermudah pembelian daring</b>: alamat dan kartu sudah terisi.</p>
      <p>Teknologi memungkinkan pengumpulan, pemakaian, dan eksploitasi informasi tentang, oleh, dan untuk individu, kelompok, dan lembaga. Gambar ini adalah kota hipotetis berpenduduk ${M.TOWN} orang: halaman berikutnya menunjukkan betapa sedikit yang dibutuhkan untuk menunjuk satu orang di antara mereka.</p>`,
    cam: { target: [ST.pii + 1.8, -0.6, 0], az: -4, el: 40, dist: 44 }, lit: 'town', look: {}, scene: 'pii',
    fig: "Sebuah kota berisi orang-orang",
  },
  {
    kicker: '5.6', title: "Data yang menumpuk", sub: "agregasi, dan apa yang tidak bisa dihapus",
    body: `
      <p class="lede">Data pribadi yang tersebar, seperti <b>geolokasi, cookie, dan riwayat penelusuran</b>, dapat diagregasi untuk menghasilkan pengetahuan tentang seseorang.</p>
      <p>Pada gambar, setiap keping saja cocok dengan banyak orang. ${M.CLUES[0].what[0].toUpperCase() + M.CLUES[0].what.slice(1)} (${M.CLUES[0].says}) menyisakan ${M.LEFT[1]} dari ${M.TOWN}; ${M.CLUES[1].what} (${M.CLUES[1].says}) menyisakan ${M.LEFT[2]}; ${M.CLUES[2].what} (${M.CLUES[2].says}) menyisakan ${M.LEFT[3]}: ${M.TOWN} ÷ ${M.CLUES.map(c => c.keep).join(' ÷ ')} = ${M.LEFT[3]}. <b>Menggabungkan</b> informasi yang diunggah di media sosial dengan sumber lain dapat dipakai untuk <b>menyimpulkan informasi pribadi</b> tentangmu.</p>
      <p>Informasi yang ditaruh secara daring dapat dipakai dengan cara yang tidak dimaksudkan dan mungkin merugikan: email dapat diteruskan, unggahan dibagikan ulang, media sosial dilihat calon pemberi kerja. <b>Setelah informasi ditaruh secara daring, sulit untuk menghapusnya.</b></p>
      <p>PII dapat dipakai untuk <b>menguntit</b> atau <b>mencuri identitas</b> seseorang, atau membantu merencanakan kejahatan lain. <b>Kurasi informasi</b> oleh pihak komersial dan pemerintah dapat dieksploitasi bila privasi dan perlindungan lain diabaikan.</p>`,
    cam: { target: [ST.pii + 2.4, -0.2, 0], az: -6, el: 34, dist: 46 }, lit: 'identified', look: {}, scene: 'pii',
    fig: "Tiga keping data, satu orang",
  },
  {
    kicker: '5.6', title: "Autentikasi", sub: "kata sandi yang kuat dan multifaktor",
    body: `
      <p class="lede">Langkah <b>autentikasi</b> melindungi perangkat dan informasi dari akses tidak sah. Contoh: kata sandi yang kuat dan autentikasi multifaktor.</p>
      <p><b>Kata sandi yang kuat</b> mudah diingat pengguna tetapi sulit ditebak orang lain berdasarkan pengetahuan tentang pengguna itu: bukan nama hewan peliharaan atau tanggal lahir. Panjang juga membantu: ${M.PW[0].what} memiliki ${M.PW[0].sym}<sup>${M.PW[0].len}</sup> = ${n0(M.combos(M.PW[0]))} kemungkinan; kata sandi ${M.PW[1].what} memiliki ${M.PW[1].sym}<sup>${M.PW[1].len}</sup>, lebih dari ${n0(Math.floor(M.combos(M.PW[1]) / 1e12))} triliun.</p>
      <p><b>Autentikasi multifaktor</b> adalah metode kendali akses komputer yang memberi akses kepada pengguna hanya setelah ia berhasil menunjukkan beberapa bukti terpisah, biasanya dalam setidaknya dua kategori: <b>pengetahuan</b> (sesuatu yang ia ketahui), <b>kepemilikan</b> (sesuatu yang ia miliki), dan <b>inherensi</b> (sesuatu yang ia adalah).</p>
      <p>Autentikasi ini membutuhkan setidaknya dua langkah untuk membuka informasi yang dilindungi, dan <b>setiap langkah menambah lapisan keamanan baru</b> yang harus ditembus untuk mendapat akses tidak sah. Pada gambar, pemilik (biru) melewati semua ${M.LAYERS.length} lapisan. Penyerang (merah) yang mencuri kata sandi lolos di lapisan pertama dan terhenti di lapisan kedua: ia tidak punya ponselnya.</p>`,
    cam: { target: [ST.auth + 0.3, 0.6, 0], az: -12, el: 14, dist: 50 }, lit: 'layers', look: {}, scene: 'auth',
    fig: "Tiga lapisan, satu kata sandi yang dicuri",
  },
  {
    kicker: '5.6', title: "Enkripsi", sub: "kunci simetris dan kunci publik",
    body: `
      <p class="lede"><b>Enkripsi</b> adalah proses menyandikan data untuk mencegah akses tidak sah. <b>Dekripsi</b> adalah proses mengurai sandi data itu.</p>
      <p><b>Enkripsi kunci simetris</b> memakai satu kunci untuk enkripsi dan dekripsi (jalur bawah: salinan kunci abu-abu yang sama di tiap ujung). Cara ini berhasil, tetapi kedua pihak harus lebih dulu berbagi kunci tanpa ada orang lain yang mendapat salinannya.</p>
      <p><b>Enkripsi kunci publik</b> memasangkan <b>kunci publik</b> untuk enkripsi dengan <b>kunci privat</b> untuk dekripsi (jalur atas). Pengirim tidak membutuhkan kunci privat penerima untuk mengenkripsi pesan, tetapi kunci privat penerima diperlukan untuk mendekripsinya. Kunci publik dapat diberikan kepada siapa saja, karena ia hanya dapat mengunci.</p>
      <p>Di jaringan, kedua kotak tampak serupa: <code>${M.MSG.cipher}</code>, bukan <code>${M.MSG.plain}</code>. Matematika yang melakukan pengacakan berada di luar kursus dan ujian; yang penting adalah kunci mana melakukan apa.</p>`,
    cam: { target: [ST.pk, -1.0, 0], az: -6, el: 6, dist: 50 }, lit: 'symmetric', look: { sym: 1 }, scene: 'pk',
    fig: "Enkripsi kunci simetris dan kunci publik",
  },
  {
    kicker: '5.6', title: "Otoritas sertifikat", sub: "kunci siapa ini?",
    body: `
      <p class="lede"><b>Otoritas sertifikat</b> menerbitkan <b>sertifikat digital</b> yang mengesahkan kepemilikan kunci enkripsi yang dipakai dalam komunikasi aman.</p>
      <p>Enkripsi kunci publik memiliki titik lemah: pengirim harus yakin gembok terbuka itu benar-benar berasal dari penerima. Penyerang dapat membagikan gembok miliknya sendiri, membaca apa yang dikunci dengannya, lalu meneruskan pesannya.</p>
      <p>Otoritas sertifikat memeriksa siapa pemilik kunci publik dan menerbitkan sertifikat yang menyatakannya. Pada gambar, segel otoritas ikut bersama kunci publik; pengirim memeriksa segel itu sebelum memakai gembok.</p>
      <p>Sistem ini <b>berdasarkan model kepercayaan</b>: pengirim memercayai sertifikat karena ia memercayai otoritas yang menerbitkannya.</p>`,
    cam: { target: [ST.pk, 1.4, 0], az: -8, el: 8, dist: 46 }, lit: 'ca', look: { ca: 1 }, scene: 'pk',
    fig: "Sertifikat pada sebuah kunci publik",
  },
  {
    kicker: '5.6', title: "Malware dan pembaruan", sub: "virus, pemindai, tambalan, izin",
    body: `
      <p class="lede"><b>Malware</b> adalah perangkat lunak yang dimaksudkan untuk merusak sistem komputasi atau mengambil alih sebagian kendali atas pengoperasiannya.</p>
      <p><b>Virus komputer</b> adalah program berbahaya yang dapat menyalin dirinya dan masuk ke komputer secara tidak sah. Virus sering <b>menempelkan diri pada program yang sah</b> dan mulai berjalan sendiri. Pada gambar, satu virus datang bersama unduhan gratis yang tidak tepercaya, menempel pada ${M.PROGS[1]}, dan menyalin dirinya ke ${M.PROGS.slice(2).join(', ').replace(/, (?=[^,]*$)/, ' and ')}.</p>
      <p><b>Perangkat lunak pemindai virus dan malware</b> dapat membantu melindungi sistem komputasi dari infeksi: sapuan biru menemukan dan menghapus salinannya.</p>
      <p><b>Semua sistem di dunia nyata memiliki kesalahan atau cacat rancangan</b> yang dapat dieksploitasi untuk membobolnya (celah gelap). <b>Pembaruan perangkat lunak secara teratur</b> membantu memperbaiki kesalahan yang dapat membahayakan sistem.</p>
      <p>Pengguna dapat mengendalikan <b>izin</b> yang dimiliki program untuk mengumpulkan informasi pengguna, dan sebaiknya meninjau pengaturan itu untuk melindungi privasi mereka: apakah aplikasi senter membutuhkan kontakmu?</p>`,
    cam: { target: [ST.mal - 1, 0.6, 0], az: -6, el: 14, dist: 48 }, lit: 'virus', look: {}, scene: 'mal',
    fig: "Sebuah virus, pemindaian, dan pembaruan",
  },
  {
    kicker: '5.6', title: "Bagaimana akses tidak sah diperoleh", sub: "phishing, keylogging, titik akses palsu",
    body: `
      <p class="lede"><b>Phishing</b> adalah teknik yang berusaha menipu pengguna agar memberikan informasi pribadi, yang kemudian dapat dipakai untuk mengakses sumber daya daring yang sensitif seperti rekening bank dan email.</p>
      <p><b>Keylogging</b> adalah pemakaian program untuk merekam setiap ketukan tombol yang dilakukan pengguna komputer demi memperoleh akses curang ke kata sandi dan informasi rahasia lainnya.</p>
      <p><b>Data yang dikirim melalui jaringan publik dapat disadap, dianalisis, dan diubah.</b> Salah satu caranya adalah <b>titik akses palsu</b>: titik akses nirkabel yang memberi akses tidak sah ke jaringan yang aman. Pada gambar, ia memakai nama kafe, “${M.NET.name}”; laptop bergabung ke sana, dan setiap paket melewatinya, untuk dibaca dan diubah sebelum diteruskan.</p>
      <p><b>Tautan berbahaya</b> dapat disamarkan di halaman web atau di email. <b>Email, lampiran, tautan, dan formulir yang tidak diminta</b> dapat dipakai untuk membobol sistem; semuanya bisa datang dari pengirim tak dikenal, atau dari pengirim yang dikenal tetapi keamanannya telah dibobol. <b>Unduhan yang tidak tepercaya (sering kali gratis)</b> dari situs freeware atau shareware dapat mengandung malware.</p>`,
    cam: { target: [ST.net - 0.5, 0.2, 0], az: -6, el: 10, dist: 46 }, lit: 'rogue', look: {}, scene: 'net',
    fig: "Sebuah titik akses palsu",
  },
];

const pkFacts = s => { const p = M.pkAt(M.U(s, 'pk')); return p.shut > 0.5 && p.reveal < 0.5 ? M.MSG.cipher : M.MSG.plain; };
export const PLATES = {
  wire: { text: "Jaringan antara pengirim dan penerima. Data di dalamnya melewati mesin-mesin yang tidak dikendalikan keduanya.", facts: s => [["di kabel sekarang", pkFacts(s)]] },
  ends: { text: "Pengirim menulis pesan; penerima satu-satunya yang dimaksudkan untuk membacanya.", facts: () => [['message', M.MSG.plain]] },
  message: { text: "Pesannya: plainteks sebelum dikunci dan sesudah dibuka, ciphertext di antaranya.", facts: s => [['now', pkFacts(s)]] },
  pubkey: { text: "Kunci publik penerima: gembok terbuka yang ia berikan kepada siapa saja. Mengatupkannya adalah enkripsi; gembok itu tidak dapat dibuka lagi tanpa kunci privat.", facts: () => [["dipakai untuk", 'encryption'], ["dibagikan kepada", 'anyone']] },
  prvkey: { text: "Kunci privat penerima. Kunci ini tidak pernah meninggalkan penerima, dan satu-satunya kunci yang mendekripsi apa yang dikunci kunci publik.", facts: () => [["dipakai untuk", 'decryption'], ["dibagikan kepada", "tidak ada"]] },
  eve: { text: "Siapa pun di jalur dapat menyalin apa yang lewat. Tanpa kunci privat, mereka hanya memegang ciphertext.", facts: () => [['sees', M.MSG.cipher]] },
  ca: { text: "Otoritas sertifikat menerbitkan sertifikat digital yang mengesahkan bahwa kunci publik ini milik penerima. Pengirim memercayainya karena ia memercayai otoritas itu.", facts: () => [['issues', "sertifikat digital"], ["berdasarkan", "model kepercayaan"]] },
  symmetric: { text: "Enkripsi kunci simetris: satu kunci mengenkripsi dan mendekripsi. Kedua ujung membutuhkan salinan, dibagikan lebih dulu dan dijaga kerahasiaannya.", facts: () => [['keys', "satu, dibagikan"], ['problem', "membagikannya dengan aman lebih dulu"]] },
  fxfloor: { text: "Tiga lingkaran: tujuan aplikasi dibuat, perubahan cara orang mengerjakan tugas, dan dampak yang tidak terduga.", facts: () => [["dampak ditampilkan", `${M.EFFECTS.length}`]] },
  app: { text: "Aplikasi navigasi hipotetis. Orang membuatnya untuk satu tujuan; dampaknya menyebar jauh lebih luas.", facts: () => [['purpose', M.EFFECTS[0].text]] },
  effects: { text: "Petak biru bermanfaat, merah merugikan. Petak setengah biru setengah merah adalah satu dampak yang dilihat dari dua sisi, oleh orang yang berbeda atau oleh orang yang sama.", facts: () => M.EFFECTS.map(e => [e.text, { good: 'beneficial', bad: 'harmful', both: 'both' }[e.kind]]) },
  foreseen: { text: "Putaran penyebaran yang dibayangkan oleh pemrogram. Semua yang ada di sebelah kanan berada di luar tujuan dan kendalinya.", facts: () => [["putaran yang diperkirakan", `${S.foreseen + 1}`], ["pengguna di dalamnya", `${M.usersThrough(S.foreseen)}`]] },
  users: { text: `Setiap pengguna meneruskan program ke ${S.fan} orang lagi: 1, 2, 4, 8 … Pengguna merah memakainya untuk keperluan yang tidak diinginkan siapa pun.`, facts: s => [["pengguna sejauh ini", `${M.sharedAt(M.U(s, 'spread'))} of ${M.USERS}`], ["penggunaan tak terduga", `${M.UNINTENDED}`]] },
  ground: { text: "Tiga tempat hipotetis dengan jumlah rumah yang sama dan akses yang sangat berbeda.", facts: () => M.PLACES.map(p => [p.name, `${p.homes} homes`]) },
  backbone: { text: "Jalur jaringan. Rumah di dekatnya dapat terhubung; rumah yang tidak terjangkau tidak bisa.", facts: () => [['reaches', `${V0.name}, ${V1.name}`]] },
  newline: { text: "Jalur baru, dibangun oleh pemerintah atau organisasi: tindakan yang mempersempit kesenjangan.", facts: s => { const d = M.divideAt(M.U(s, 'divide')); return [['built', pc(d.build)], [`${V2.name} online`, `${d.valleyOn} of ${V2.homes}`]]; } },
  homes: { text: "Rumah biru sudah daring. Kesenjangan digital adalah perbedaan akses menurut pendapatan, tempat, atau karakteristik lain.", facts: s => { const d = M.divideAt(M.U(s, 'divide')); return [[V0.name, `${V0.on} of ${V0.homes}`], [V1.name, `${V1.on} of ${V1.homes}`], [V2.name, `${d.valleyOn} of ${V2.homes}`]]; } },
  population: { text: "Orang-orang yang akan dilayani model: jumlah yang sama untuk kelompok A (bulat) dan kelompok B (persegi).", facts: () => [["kelompok A", `${M.POP.a}`], ["kelompok B", `${M.POP.b}`], ["porsi B", pc(M.POP_B)]] },
  training: { text: "Data tempat model belajar: dikumpulkan secara tidak merata sehingga kelompok B kurang terwakili. Bias ada di dalam data.", facts: () => [["kelompok A", `${M.TRAIN.a}`], ["kelompok B", `${M.TRAIN.b}`], ["porsi B", pc(M.TRAIN_B)]] },
  model: { text: "Model hanya tahu apa yang ditunjukkan oleh data pelatihan. Tidak ada satu pun bagian kodenya yang menyebut kedua kelompok itu.", facts: () => [["dilatih dengan", `${M.TRAIN.a + M.TRAIN.b} examples`]] },
  outputs: { text: `Model diuji pada ${M.TEST.n} orang baru dari setiap kelompok: biru benar, merah salah.`, facts: () => [["kelompok A benar", `${M.TEST.a} of ${M.TEST.n}`], ["kelompok B benar", `${M.TEST.b} of ${M.TEST.n}`]] },
  crowdfloor: { text: "Sukarelawan dengan ponsel mereka sendiri: ilmuwan warga, sebagian besar bukan ilmuwan.", facts: () => [['volunteers', `${C.devices}`], ["laporan masing-masing", `${C.each}`]] },
  project: { text: "Proyek mengumpulkan setiap laporan melalui Internet: crowdsourcing.", facts: s => [["laporan diterima", `${M.crowdCount(M.U(s, 'crowd'))} of ${M.CROWD_TOTAL}`]] },
  reports: { text: "Satu laporan: kontribusi data kecil yang dikirim dari perangkat milik sukarelawan.", facts: () => [['total', `${C.devices} × ${C.each} = ${M.CROWD_TOTAL}`]] },
  original: { text: "Karya asli beserta nama penciptanya: kekayaan intelektual si pencipta.", facts: () => [['owner', "penciptanya"]] },
  copies: { text: "Salinan digital sempurna dan hampir gratis. Salinan yang mempertahankan nama pencipta berarti mengutipnya; salinan yang diakui sebagai milik orang lain adalah plagiarisme.", facts: s => [['copies', `${M.COPIES}`], ['plagiarized', M.stripAt(M.U(s, 'ip')) > 0.5 ? `copy ${M.PLAGIARIZED + 1}` : "belum ada"]] },
  pedestals: { text: "Tiga cara yang sah untuk memakai materi buatan orang lain. Masing-masing tetap memerlukan kutipan.", facts: () => [['ways', "Creative Commons, sumber terbuka, akses terbuka"]] },
  cc: { text: "Lisensi Creative Commons: lisensi hak cipta publik yang memungkinkan orang lain membagikan, memakai, dan mengembangkan karya tersebut.", facts: s => [["dikembangkan", `${M.licAt(M.U(s, 'lic')).build} times`]] },
  opensource: { text: "Sumber terbuka: program yang tersedia secara bebas, yang boleh didistribusikan ulang dan dimodifikasi.", facts: () => [['may', "pakai, modifikasi, distribusikan ulang"]] },
  openaccess: { text: "Akses terbuka: penelitian daring, bebas dari semua pembatasan akses dan banyak pembatasan penggunaan.", facts: () => [['readers', 'anyone']] },
  device: { text: "Sensor rumah hipotetis yang selalu menyala: perangkat yang mengumpulkan data dengan memantau aktivitas secara terus-menerus.", facts: () => [["satu pembacaan setiap", `${M.MON.every} s`]] },
  house: { text: "Rumah yang diawasi sensor. Hasil pembacaannya keluar dari sana.", facts: () => [["pembacaan keluar", "setiap detik"]] },
  server: { text: "Tempat pembacaan disimpan, di luar rumah, oleh perusahaan yang mungkin tidak pernah berurusan langsung dengan orang-orangnya.", facts: () => [['stores', "setiap pembacaan"]] },
  log: { text: "Setiap pembacaan disimpan. Sendiri-sendiri kecil, tetapi bersama-sama menggambarkan orang-orang di rumah itu jam demi jam.", facts: () => [["satu jam", n0(M.PER_HOUR)], ["satu hari", n0(M.PER_DAY)]] },
  town: { text: `Sebuah kota hipotetis berpenduduk ${M.TOWN} orang. Abu-abu: sudah disingkirkan oleh data sejauh ini.`, facts: s => [["masih cocok", `${M.LEFT[M.clueCount(M.U(s, 'pii'))]}`]] },
  identified: { text: "Satu orang yang cocok dengan semua data. Tidak ada satu data pun yang menyebut namanya.", facts: () => [['from', `${M.TOWN} people`], ["potongan data", `${M.CLUES.length}`]] },
  clues: { text: "Potongan data yang terpisah, masing-masing dari sumber berbeda, digabungkan.", facts: () => M.CLUES.map((c, j) => [c.what, `÷ ${c.keep} → ${M.LEFT[j + 1]}`]) },
  path: { text: "Jalan menuju akun yang dilindungi, melewati setiap lapisan autentikasi.", facts: () => [['layers', `${M.LAYERS.length}`]] },
  account: { text: "Akun: baru terbuka setelah ada bukti dari setiap lapisan.", facts: s => [['owner', M.authAt(M.U(s, 'auth')).own > 3.9 ? 'in' : "dalam perjalanan"]] },
  layers: { text: "Autentikasi multifaktor: pengetahuan, kepemilikan, inherensi. Setiap lapisan harus ditembus satu per satu.", facts: () => M.LAYERS.map(l => [l.cat, `${l.what}: ${l.eg}`]) },
  owner: { text: "Pemilik memiliki semua faktor: kata sandi, ponsel, sidik jari.", facts: () => [['factors', `${M.LAYERS.length} of ${M.LAYERS.length}`]] },
  attacker: { text: "Penyerang dengan kata sandi curian: lolos di lapisan pertama, terhenti di lapisan kedua.", facts: () => [['factors', `1 dari ${M.LAYERS.length}`]] },
  shelf: { text: "Lima program sah pada satu komputer.", facts: s => [["terinfeksi sekarang", `${M.infectedAt(M.U(s, 'mal')).filter(Boolean).length}`]] },
  flaws: { text: "Setiap sistem dunia nyata punya kesalahan atau cacat desain yang bisa dieksploitasi. Pembaruan memperbaikinya.", facts: () => [["diperbaiki oleh", "pembaruan perangkat lunak secara berkala"]] },
  virus: { text: "Virus: menyalin dirinya sendiri, memperoleh akses secara tidak sah, menempel pada program yang sah, dan berjalan sendiri.", facts: s => [["program terinfeksi", `${M.infectedAt(M.U(s, 'mal')).filter(Boolean).length} of ${M.PROGS.length}`]] },
  download: { text: "Unduhan gratis yang tidak tepercaya: cara umum malware masuk.", facts: () => [['brought', "sebuah virus"]] },
  scanner: { text: "Perangkat lunak pemindai virus dan malware: menemukan infeksi dan menghapusnya.", facts: () => [["melindungi dari", 'infection']] },
  laptop: { text: "Laptop yang bergabung ke apa yang tampak seperti Wi-Fi kafe.", facts: () => [['joined', `“${M.NET.name}”`]] },
  rogue: { text: "Titik akses palsu: titik akses nirkabel yang memberi akses tidak sah. Semua yang dikirim melaluinya dapat disadap, dianalisis, dan diubah.", facts: () => [["nama yang ditampilkan", `“${M.NET.name}”`]] },
  realap: { text: "Titik akses asli kafe, dengan nama yang sama.", facts: () => [['name', `“${M.NET.name}”`]] },
  packets: { text: "Data dalam perjalanan melalui jaringan publik. Tanpa enkripsi, data dapat dibaca dan diubah di tengah jalan.", facts: () => [["paket per putaran", `${M.NET.packets}`]] },
};
