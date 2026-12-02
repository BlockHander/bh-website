// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const r0 = Math.round;
const H = `${M.HIGH[0]}–${M.HIGH[1]}%`;
const S = M.STORE, L = M.LOCK;
const sup = n => [...String(n)].map(d => '⁰¹²³⁴⁵⁶⁷⁸⁹'[d]).join('');
const sci = x => { const e = Math.floor(Math.log10(x)); return `${(x / 10 ** e).toFixed(1)} × 10${sup(e)}`; };
const span = M.span;
const pwRows = M.PWS.map(p => [`<code>${p}</code>`, p.length, `${M.poolOf(p)}${sup(p.length)} ≈ ${sci(M.combos(p))}`, span(M.worst(p))]);
const procRows = M.PROCS.map(([n, c, r]) => [n, `${c}%`, `${r.toFixed(1)} GB`]);

export const PAGES = [
  {
    kicker: "Bab 1", title: "Mengelola koneksiku", sub: "satu perangkat: memperbaiki, menghubungkan, dan mengamankannya",
    body: `
      <p class="lede">Kamu membuka laptop untuk menyelesaikan proyek sambil menonton serial. Aplikasi lambat dan videonya terus tersendat. Mulai dari mana?</p>
      <p>Bukan dengan menebak. Gambar memeriksa pembacaan laptop satu per satu: CPU ${M.G0.cpu}%, RAM ${M.G0.ram}%, sisa penyimpanan ${M.G0.free}%, Wi-Fi ${M.G0.bars} dari 4 batang (hipotetis). Hanya RAM yang di luar rentang normal. Menutup aplikasi yang tidak diperlukan menurunkannya menjadi ${M.G0.ramFixed}%, dan videonya berjalan.</p>
      <p>Itulah alur bab ini: temukan akar masalah dengan alat diagnostik, perbaiki dengan solusi paling sederhana yang berhasil, lalu pastikan perbaikannya berhasil.</p>
      <p>Ini adalah Unit 1 AP Networking, <b>Mengelola Koneksiku</b>, yang pertama dari empat unit. Setiap unit memperluas skalanya: satu perangkat di sini, lalu jaringan kantor kecil atau rumahan yang dipakai bersama beberapa orang (Unit 2), jaringan dengan banyak koneksi (Unit 3), dan koneksi global antarjaringan (Unit 4). Setiap unit memecahkan masalah, mengonfigurasi, dan mengamankan pada skalanya masing-masing.</p>
      <p>Unit 1 memiliki empat topik: memecahkan masalah pada perangkat (1.1), menghubungkannya ke jaringan nirkabel dan memaksimalkannya (1.2), apa saja yang bisa salah pada keamanannya (1.3), dan mengamankannya (1.4).</p>`,
    cam: { target: [ST.device - 0.9, 3.4, 0], az: -4, el: 22, dist: 50 }, lit: 'gauges0', look: {}, scene: 'device',
    fig: "Laptop lambat, diperiksa",
  },
  {
    kicker: '1.1', title: "Proses pemecahan masalah", sub: "kumpulkan, teorikan, urutkan, terapkan, verifikasi",
    body: `
      <p class="lede">Pengguna sering menemui perangkat dan jaringan yang lambat atau tidak mau terhubung. Penyebabnya jarang jelas, karena komputer dan jaringannya terdiri atas banyak lapisan perangkat keras dan perangkat lunak yang saling bergantung.</p>
      <p><b>Perbaikan cepat dulu.</b> Banyak masalah hilang dengan perbaikan sederhana yang sudah dikenal, seperti memulai ulang atau memeriksa sambungan fisik. Cobalah sebelum menjalankan proses lengkap: ini menghemat waktu, tenaga, dan sumber daya.</p>
      <p><b>1. Kumpulkan informasi</b> untuk mengidentifikasi masalah: apa yang dilaporkan pengguna, apa yang berhenti berfungsi, dan dalam keadaan apa hal itu terjadi.</p>
      <p><b>2. Susun teori penyebab yang mungkin</b> dengan alat dan teknik diagnostik. Mempersempit penyebab mempersempit solusi. Banyak perangkat memiliki alat pemecahan masalah bawaan yang memeriksa pengaturan.</p>
      <p><b>3. Urutkan solusi yang mungkin</b> berdasarkan waktu, tingkat kesulitan, dan biaya, dan uji yang sederhana dan tidak mengganggu lebih dulu:</p>
      ${tbl(['solution', 'time', 'difficulty', 'expense'], M.RANKED)}
      <p><b>4. Terapkan</b> solusi yang dipilih, lalu <b>5. verifikasi</b> bahwa perangkat atau sistem berfungsi normal.</p>
      <p>Jika belum, mungkin ada <b>lebih dari satu masalah</b>, atau akar masalahnya salah diidentifikasi. Teruskan: terapkan solusi berikutnya, <b>dokumentasikan</b> setiap langkah, verifikasi lagi. Pada gambar, mendekat ke access point saja belum cukup; pembaruan besar pada konsol juga menghabiskan bandwidth.</p>`,
    cam: { target: [ST.process, 4.0, 0], az: -4, el: 24, dist: 42 }, lit: 'case', look: {}, scene: 'process',
    fig: "Memecahkan satu kasus",
  },
  {
    kicker: '1.1', title: "AI sebagai alat pemecahan masalah", sub: "membantu, dan selalu diperiksa",
    body: `
      <p class="lede">Alat AI bisa mempercepat pemecahan masalah, tetapi bekerja <b>berdampingan</b> dengan metode diagnostik tradisional dan penilaian manusia, bukan menggantikannya.</p>
      <p>Alat AI dapat digunakan untuk:</p>
      <ul>
        <li><b>menyarankan kemungkinan penyebab</b> dari pesan kesalahan dan pola dalam laporan pengguna;</li>
        <li><b>mengidentifikasi solusi yang tepat</b> dengan menganalisis data diagnostik, pesan kesalahan, dan perilaku sistem;</li>
        <li><b>membantu menerapkan solusi</b> untuk masalah umum, dengan saran dan cara memverifikasinya berdasarkan data diagnostik.</li>
      </ul>
      <p>Pada gambar (hipotetis) sebuah editor foto macet, dan pembacaan menunjukkan drive memiliki ${r0(M.FREE_PCT)}% ruang kosong (${S.free} GB dari ${S.size} GB). Alat AI membaca pesan kesalahan dan pembacaan itu lalu menyarankan penyimpanan yang hampir penuh sebagai penyebabnya, dengan perbaikan: hapus berkas sementara dan pindahkan foto ke penyimpanan cloud.</p>
      <p>Sebuah saran belum menjadi perbaikan sampai <b>diverifikasi secara manual</b>. Setelah membebaskan ${S.temp} GB berkas sementara dan memindahkan ${S.moved} GB foto, drive memiliki ${S.after} GB kosong, yaitu ${r0(M.AFTER_PCT)}%, dan orang tersebut memastikan bahwa editor membuka berkas secara normal.</p>`,
    cam: { target: [ST.ai, 3.4, 0.6], az: -4, el: 14, dist: 46 }, lit: 'aitool', look: {}, scene: 'ai',
    fig: "Saran AI, diverifikasi",
  },
  {
    kicker: '1.1', title: "CPU dan RAM", sub: "membaca Task Manager",
    body: `
      <p class="lede">Masalah umum pada perangkat ujung: konektivitas jaringan yang lambat atau tidak ada, berkas yang lambat dibuka, dan aplikasi yang lambat merespons, macet, atau mogok.</p>
      <p>Solusi umum sering memperbaikinya: <b>memulai ulang perangkat</b>, <b>menutup aplikasi yang tidak perlu</b>, atau <b>memutuskan lalu menyambungkan kembali ke jaringan</b>. Jika tidak berhasil, kumpulkan informasi diagnostik.</p>
      <p>Penggunaan <b>CPU</b> (central processing unit, prosesor) atau <b>RAM</b> (random access memory, memori jangka pendek) yang tinggi dapat membuat aplikasi lambat atau tidak merespons. <b>Task Manager</b> menunjukkan seberapa banyak yang dipakai setiap proses:</p>
      <ul>
        <li>Penggunaan CPU terus-menerus di atas ${H}: prosesor kelebihan beban.</li>
        <li>Penggunaan RAM terus-menerus di atas ${H}: sedikit tersisa dari memori jangka pendek yang menjaga aplikasi tetap berjalan lancar.</li>
      </ul>
      <p>Pada gambar (laptop hipotetis dengan RAM ${M.RAM_GB} GB) sebuah editor video berhenti merespons:</p>
      ${tbl(['process', 'CPU', 'RAM'], procRows)}
      <p>Secara keseluruhan: CPU ${M.CPU_ALL}%, RAM ${M.RAM_ALL} GB dari ${M.RAM_GB} GB, ${M.RAM_ALL_PCT}%. Perbaikan untuk CPU yang tinggi adalah <b>mengakhiri tugas yang menggunakan banyak sumber daya atau tidak merespons</b>. Mengakhiri editor membuat CPU menjadi ${M.CPU_END}% dan RAM ${M.RAM_END} GB, ${r0(M.RAM_END_PCT)}%.</p>
      <p>Solusi untuk penggunaan RAM yang tinggi meliputi menghapus berkas sementara, dan <b>memasang RAM tambahan</b> jika masalah berlanjut.</p>`,
    cam: { target: [ST.taskmgr - 0.6, 3.8, 0], az: -4, el: 14, dist: 34 }, lit: 'cpu', look: {}, scene: 'taskmgr',
    fig: "Task Manager",
  },
  {
    kicker: '1.1', title: "Penyimpanan, sinyal, dan panas", sub: "tiga penyebab lain, dan perbaikannya",
    body: `
      <p class="lede">Tidak setiap kelambatan disebabkan prosesor. Ada tiga pembacaan lagi yang perlu diperiksa, masing-masing dengan perbaikannya sendiri.</p>
      <p><b>Penyimpanan.</b> Ruang penyimpanan kosong yang terlalu sedikit memperlambat akses berkas dan menurunkan kinerja aplikasi. Penyimpanan sistem dengan sisa kurang dari <b>${M.LOW_STORE}%</b> berarti perangkat mungkin tidak punya cukup ruang untuk bekerja dengan andal. Perbaikan: hapus berkas dan aplikasi sementara atau yang tidak terpakai; pindahkan berkas ke penyimpanan eksternal atau cloud; pasang penyimpanan tambahan jika masalah berlanjut.</p>
      <p><b>Sinyal nirkabel.</b> Sinyal yang lemah, atau koneksi ke access point yang terputus, membuat aplikasi gagal memuat konten atau menyinkronkan data. <b>Ikon jaringan</b> di bilah notifikasi menunjukkan kekuatan sinyal dan status koneksi. Perbaikan: pastikan nama jaringan dan kata sandi benar; mendekatlah ke access point nirkabel. Pada gambar, batang sinyal berkurang saat laptop menjauh (jarak hipotetis).</p>
      <p><b>Panas.</b> Perangkat yang terlalu panas dapat melambat, mati mendadak, atau kehilangan konektivitas untuk melindungi dirinya. Penyebab: ventilasi yang buruk, prosesor yang kelebihan beban dalam waktu lama, tempat yang panas atau terkena sinar matahari. Banyak perangkat memberi peringatan suhu atau menurunkan kinerja agar mendingin. Perbaikan: periksa ventilasi yang memadai, akhiri tugas yang berbeban tinggi, pindahkan perangkat ke tempat yang lebih sejuk atau tidak terkena sinar matahari langsung.</p>
      <p>Setelah perbaikan apa pun, <b>verifikasi</b>: aplikasi merespons secara normal, dan internet serta sumber daya jaringan dapat dijangkau.</p>`,
    cam: { target: [ST.meters + 0.2, 3.8, 0.6], az: -4, el: 22, dist: 46 }, lit: 'signal', look: {}, scene: 'meters',
    fig: "Penyimpanan, sinyal, panas",
  },
  {
    kicker: '1.2', title: "Bergabung ke jaringan nirkabel", sub: "adaptor, SSID, kata sandi, pemeriksaan",
    body: `
      <p class="lede">Empat langkah membawa perangkat ke jaringan nirkabel, dan langkah terakhirnya adalah pemeriksaan.</p>
      <p><b>1. Aktifkan nirkabel.</b> Nyalakan Wi-Fi, atau pastikan adaptor nirkabel aktif.</p>
      <p><b>2. Temukan jaringannya.</b> Kamu memerlukan namanya, yaitu <b>service set identifier (SSID)</b>, dan kata sandinya jika ada. Jaringan yang tersedia tercantum di pengaturan jaringan perangkat, yang sering dibuka dari area notifikasi atau menu pengaturan. Sambungkan hanya ke jaringan yang <b>tepercaya</b>: jaringan yang tidak dikenal atau tidak terlindungi dapat memungkinkan orang lain mengakses datamu atau perangkatmu.</p>
      <p><b>3. Sambungkan.</b> Pilih SSID dari daftar. Jika jaringan dilindungi, perangkat meminta kata sandinya. Kata sandi <b>peka huruf besar-kecil</b>: pada gambar “${M.WRONG}” ditolak dan “${M.PASS}” diterima.</p>
      <p><b>4. Verifikasi.</b> Periksa ikon jaringan untuk melihat adanya kesalahan, dan pastikan kamu dapat mengakses internet dan sumber daya jaringan.</p>`,
    cam: { target: [ST.join + 0.2, 3.8, 0], az: -4, el: 20, dist: 36 }, lit: 'ssids', look: {}, scene: 'join',
    fig: "Bergabung ke HomeNet",
  },
  {
    kicker: '1.2', title: "Kecepatan sesuai tugas", sub: "bandwidth, kekuatan sinyal, kinerja perangkat",
    body: `
      <p class="lede">Bekerja, streaming, dan bermain game menuntut hal yang berbeda dari perangkat dan jaringan. Pengguna dapat mengambil langkah untuk memperbaiki ketiga hal yang membatasi mereka.</p>
      <p><b>Bandwidth</b> adalah jumlah data yang dapat bergerak melalui jaringan pada waktu tertentu; ini menentukan seberapa cepat sebuah koneksi. Pengguna dapat membebaskan bandwidth dengan <b>memutuskan perangkat lain</b> dan <b>menjeda pembaruan atau unduhan besar</b>. Pada gambar (hipotetis, dan disederhanakan menjadi pembagian merata) koneksi ${M.LINK} Mbps yang dibagi oleh ${M.SHARE_DEV.length} perangkat memberi masing-masing ${M.SHARE_ALL} Mbps; dengan pembaruan dijeda dan ponsel dimatikan, laptop mendapat ${M.SHARE_FEW} Mbps.</p>
      <p><b>Kekuatan koneksi</b> penting untuk keandalan: sinyal yang rendah menyebabkan lag. Perbaiki dengan mendekat ke router atau access point nirkabel, mengurangi gangguan dari benda padat seperti dinding, atau beralih ke koneksi <b>Ethernet berkabel</b> bila tersedia.</p>
      <p><b>Pemrosesan dan penyimpanan perangkat</b> penting saat tugas berbeban tinggi. Perbaiki dengan menutup aplikasi dan tab browser yang tidak terpakai, serta menghapus berkas dan aplikasi yang tidak terpakai atau sementara.</p>`,
    cam: { target: [ST.share + 1.6, 3.0, 0], az: -4, el: 34, dist: 42 }, lit: 'lanes', look: {}, scene: 'share',
    fig: "Satu koneksi, dipakai bersama",
  },
  {
    kicker: '1.3', title: "Apa akibat sebuah serangan", sub: "data, uang, reputasi, perangkat itu sendiri",
    body: `
      <p class="lede">Serangan digital dan fisik mengincar satu hal: <b>akses tanpa izin</b> ke akun, data, atau perangkat.</p>
      <p>Akses tanpa izin dapat membuka informasi sensitif atau pribadi: catatan keuangan, data kesehatan, dan <b>informasi pengenal pribadi (PII)</b>. Data yang terbuka dapat bocor atau dijual.</p>
      <p>Informasi dari akun yang diretas atau kredensial yang terbuka dapat dipakai untuk melakukan <b>penipuan</b>, berbelanja, atau mengajukan pinjaman. Korban bisa mengalami kerusakan skor kredit, utang yang tidak pernah mereka ambil, atau penyalahgunaan identitas dalam jangka panjang.</p>
      <p>Bagi <b>usaha kecil atau organisasi</b>, akses tanpa izin dapat merusak reputasi dan mengganggu operasional. Informasi klien yang bocor, pesan tidak profesional yang dikirim dari akunnya, atau gangguan layanan menyebabkan hilangnya kepercayaan, publisitas buruk, dan hilangnya pelanggan.</p>
      <p><b>Malware</b> dapat membuat perangkat berperilaku tidak wajar, melambat, mogok, atau tidak dapat dipakai. Malware dapat memungkinkan penyerang mengakses berkas, memantau aktivitas, atau mengendalikan perangkat dari jarak jauh. Perangkat yang terinfeksi juga dapat menyebarkan malware ke sistem lain, seperti pada gambar.</p>`,
    cam: { target: [ST.attack, 3.2, 0.8], az: -4, el: 30, dist: 44 }, lit: 'stolen', look: {}, scene: 'attack',
    fig: "Data keluar, malware masuk",
  },
  {
    kicker: '1.3', title: "Kontrol keamanan", sub: "satu kontrol untuk setiap kerentanan",
    body: `
      <p class="lede"><b>Kontrol keamanan</b> diterapkan untuk mengurangi kerentanan. Memilih satu kontrol berarti mengetahui kerentanan spesifik perangkat dan apa yang bisa diakibatkannya.</p>
      ${tbl(['vulnerability', 'controls'], [
        ["autentikasi lemah", "kata sandi kuat yang lebih sulit ditebak; <b>autentikasi multifaktor (MFA)</b>, yang menambah lapisan di luar kata sandi; <b>biometrik</b>, seperti pemindaian sidik jari dan pengenalan wajah, yang memakai ciri fisik yang unik"],
        ['phishing', "penyaringan email untuk memblokir pesan berbahaya; melatih pengguna untuk mendeteksi dan melaporkan phishing"],
        ["shoulder surfing", "filter privasi layar yang membuat tampilan hanya terlihat dari depan; layar diposisikan jauh dari area yang ramai dilalui"],
        ['malware', "perangkat lunak antivirus dan antimalware, dipasang dan diperbarui secara berkala; sistem operasi dan aplikasi selalu diperbarui untuk menambal kerentanan yang diketahui"],
      ])}
      <p><b>Phishing</b> adalah ketika musuh mengirim komunikasi yang menipu, seperti email palsu, situs web palsu, atau pesan mendesak, untuk memperdaya pengguna agar menyerahkan kredensial atau mengunduh malware.</p>
      <p><b>Shoulder surfing</b> adalah ketika seseorang tanpa izin mengamati atau merekam layar atau keyboard pengguna untuk mengumpulkan informasi.</p>
      <p>Pada gambar, tanpa kontrol setiap ancaman mencapai laptop. Dengan satu kontrol untuk masing-masing, setiap ancaman dihentikan.</p>`,
    cam: { target: [ST.controls - 2.0, 3.2, 0], az: -4, el: 34, dist: 46 }, lit: 'walls', look: {}, scene: 'controls',
    fig: "Empat ancaman, empat kontrol",
  },
  {
    kicker: '1.4', title: "Kata sandi kuat", sub: "kerumitan dan panjang",
    body: `
      <p class="lede">Kata sandi yang <b>kompleks</b> memakai setidaknya satu karakter dari masing-masing empat set karakter yang sering diwajibkan: huruf kapital (A–Z, ${M.SETS.upper.length}), huruf kecil (a–z, ${M.SETS.lower.length}), angka (0–9, ${M.SETS.digit.length}), dan karakter khusus (<code>${M.SETS.special.replace(/&/g, '&amp;').replace(/</g, '&lt;')}</code>, ${M.SETS.special.length}).</p>
      <p>Kata sandi dengan karakter dari setiap set jauh lebih sulit ditebak daripada yang hanya dari satu atau dua set. <b>Panjang minimum</b> berarti setiap kata sandi memiliki setidaknya sejumlah karakter tertentu. Semakin panjang dan kompleks sebuah kata sandi, semakin lama alat otomatis menemukannya.</p>
      <p>Gambar menghitungnya. Kata sandi dengan panjang <i>n</i> yang diambil dari <i>s</i> karakter yang mungkin memiliki <i>s</i><sup><i>n</i></sup> kombinasi. Terhadap alat hipotetis yang mencoba ${sci(M.RATE)} tebakan per detik, kasus terburuknya:</p>
      ${tbl(['password', 'length', 'combinations', "kasus terburuk"], pwRows)}
      <p>Satu aturan lagi: kata sandi yang kuat tidak memuat <b>kata umum atau yang mudah ditebak</b> atau informasi pribadi seperti tanggal lahir, nama hewan peliharaan, atau nama pengguna. “sunshine” adalah kata umum, sehingga alat yang menebak dari daftar kata langsung menemukannya, jauh sebelum ${span(M.worst('sunshine'))} yang diizinkan huruf-hurufnya.</p>`,
    cam: { target: [ST.pw - 2.0, 3.0, 0], az: -2, el: 8, dist: 36 }, lit: 'pwbars', look: {}, scene: 'pw',
    fig: "Kombinasi, menurut kata sandi",
  },
  {
    kicker: '1.4', title: "Penguncian dan frasa sandi", sub: "memperlambat penebak",
    body: `
      <p class="lede"><b>Masa penguncian</b> setelah sejumlah percobaan masuk yang tidak valid menghentikan musuh menebak kata sandi terus-menerus.</p>
      <p>Banyak organisasi mengunci akun setelah ${M.LOCK_RANGE[0]}–${M.LOCK_RANGE[1]} percobaan yang tidak valid. Lama penguncian bervariasi. Pada gambar (hipotetis) akun terkunci setelah ${L.after} kali gagal selama ${L.minutes} menit, sehingga penebak paling banyak mendapat ${L.after} × ${24 * 60 / L.minutes} = ${M.PER_DAY} tebakan per hari. Mencoba semua ${M.PIN.toLocaleString('en-US')} PIN empat digit akan memakan waktu hingga ${(M.PIN / M.PER_DAY).toFixed(1)} hari, bukan beberapa detik.</p>
      <p>Alat pada gambar mencoba kata sandi umum dan nama pengguna itu sendiri lebih dulu, itulah sebabnya kata sandi tidak boleh memuatnya.</p>
      <p><b>Frasa sandi</b> adalah rangkaian kata, atau kalimat, yang mudah diingat pengguna tetapi sulit ditebak musuh, seperti “${M.PWS[M.PWS.length - 1]}”. Frasa sandi biasanya lebih panjang daripada kata sandi, sehingga menambah jumlah total kombinasi yang mungkin dan membuatnya lebih tahan terhadap serangan otomatis (baris terakhir tabel di halaman sebelumnya).</p>`,
    cam: { target: [ST.lock, 3.8, 0], az: -4, el: 18, dist: 38 }, lit: 'padlock', look: {}, scene: 'lock',
    fig: "Terkunci setelah lima kali gagal",
  },
  {
    kicker: '1.4', title: "Kebiasaan aman di setiap akun", sub: "phishing, jaringan, pembaruan, penggunaan ulang, bawaan, pengaturan",
    body: `
      <p class="lede">Kebiasaan di tingkat perangkat dan akun yang mencegah phishing, pembobolan kredensial, dan kehilangan data.</p>
      <p><b>Phishing.</b> Verifikasi sumber pesan dan berhati-hatilah dengan email atau pesan, terutama yang meminta informasi sensitif: periksa alamat email pengirim, <b>arahkan kursor ke tautan</b> untuk melihat tujuannya sebelum mengeklik, dan hubungi organisasi langsung melalui situs web atau nomor telepon resminya.</p>
      <p><b>Jaringan tidak tepercaya.</b> Gunakan koneksi aman untuk data sensitif: sambungkan lewat jaringan aman seperti <b>virtual private network (VPN)</b>, hindari jaringan publik yang tidak dikenal, dan pastikan situs web memakai <b>HTTPS</b>, yang mengenkripsi lalu lintas.</p>
      <p><b>Pembaruan.</b> Jaga agar perangkat lunak (aplikasi dan sistem operasi) serta <b>firmware</b> (perangkat lunak tertanam yang mengendalikan komponen perangkat keras) tetap mutakhir, dan aktifkan pembaruan otomatis, agar kerentanan yang diketahui ditambal.</p>
      <p><b>Penggunaan ulang.</b> Gunakan kata sandi yang kuat dan <b>unik untuk setiap akun</b>, sehingga satu set kredensial yang bocor tidak membuka apa pun lainnya. Pada gambar situs game dibobol: dengan kata sandi yang sama di mana-mana, kata sandinya yang bocor juga membuka email dan bank.</p>
      <p><b>Pengaturan bawaan.</b> Ganti nama pengguna dan kata sandi bawaan saat penyiapan, terutama pada router dan kamera. Perangkat Internet of Things (IoT), seperti speaker pintar dan termostat, sering dikirim dengan pengaturan bawaan yang tidak aman.</p>
      <p><b>Pengaturan.</b> Aktifkan MFA; aktifkan kunci layar dengan PIN, kata sandi, atau biometrik yang kuat; matikan sambungan otomatis ke jaringan nirkabel terbuka atau publik; matikan izin aplikasi saat tidak dipakai.</p>`,
    cam: { target: [ST.reuse - 0.8, 3.8, 0.4], az: -4, el: 18, dist: 38 }, lit: 'leak', look: {}, scene: 'reuse',
    fig: "Satu pembobolan, tiga akun",
  },
  {
    kicker: '1.4', title: "Mengamankan jaringan nirkabel", sub: "enkripsi, WPS, SSID, kata sandi",
    body: `
      <p class="lede">Jaringan nirkabel memang praktis, tetapi siapa pun dalam jangkauan dapat mencoba bergabung atau menangkap apa yang dibawanya: akses tanpa izin dan penyadapan data.</p>
      <p><b>Mengenkripsi</b> data sebelum dikirim membuat data yang tertangkap jauh lebih sulit dibaca musuh. Konfigurasikan router atau access point nirkabel dengan <b>tingkat enkripsi tertinggi yang tersedia</b>:</p>
      ${tbl(["mode keamanan", "dipakai?"], M.MODES.map(([m, ok], i) => [m, ok ? (M.MODE_NOTE[i] === 'recommended' ? "<b>direkomendasikan</b>" : "persyaratan minimum") : "tidak: tidak aman"]))}
      <p><b>Wi-Fi Protected Setup (WPS)</b> sebaiknya dinonaktifkan.</p>
      <p><b>SSID yang unik</b> dan autentikasi yang kuat mencegah pengguna tanpa izin masuk dengan membobol kata sandi, dan jaringan yang dilindungi kata sandi sebaiknya memiliki kata sandi yang <b>panjang, kompleks, dan unik</b>.</p>
      <p>Pada gambar, seorang penyadap menangkap salinan lalu lintas yang sama pada setiap mode secara bergantian. Tanpa enkripsi, atau dengan WEP atau WPA, login di dalamnya dapat dibaca; dengan WPA2 atau WPA3 salinannya hanya berupa derau.</p>`,
    cam: { target: [ST.wpa - 0.8, 4.0, 0.4], az: -4, el: 22, dist: 44 }, lit: 'wpaset', look: {}, scene: 'wpa',
    fig: "Terenkripsi, atau tidak",
  },
];

const at = (s, k) => M.T(s, k);
export const PLATES = {
  laptop0: { text: "Perangkat yang bermasalah: aplikasi lambat merespons dan video yang terus tersendat.", facts: s => [['now', M.deviceAt(at(s, 'device')).spin ? 'buffering' : "berjalan lancar"]] },
  ap0: { text: "Access point nirkabel tempat laptop terhubung. Sinyalnya baik di sini: 3 dari 4 batang.", facts: () => [['Wi-Fi', `${M.G0.bars} dari 4 batang`]] },
  gauges0: { text: `Pembacaan diagnostik, diperiksa satu per satu. CPU dan RAM tinggi jika terus-menerus di atas ${H}; penyimpanan rendah jika sisanya kurang dari ${M.LOW_STORE}%.`, facts: s => { const f = M.deviceAt(at(s, 'device')).fix; return [['CPU', `${M.G0.cpu}%`], ['RAM', `${r0(M.G0.ram + (M.G0.ramFixed - M.G0.ram) * f)}%`], ["sisa penyimpanan", `${M.G0.free}%`]]; } },
  steps: { text: "Perbaikan cepat dulu; lalu kumpulkan informasi, susun teori penyebab yang mungkin, urutkan solusi, terapkan satu, verifikasi.", facts: () => [['steps', M.STEPS.length - 1], ["sebelum semuanya", "perbaikan cepat"]] },
  case: { text: "Satu kasus dikerjakan melalui prosesnya: video yang terus tersendat. Penyebabnya ada dua.", facts: s => { const p = M.processAt(at(s, 'process')); return [['step', M.STEPS[p.at]], ["catatan terakhir", M.NOTES[Math.max(0, p.notes - 1)]]]; } },
  notes: { text: "Dokumentasi: setiap langkah yang diambil beserta hasilnya, agar solusi berikutnya dimulai dari apa yang sudah diketahui.", facts: s => [['notes', `${Math.min(M.processAt(at(s, 'process')).notes, M.NOTES.length)} of ${M.NOTES.length}`]] },
  loopback: { text: "Jika verifikasi gagal: mungkin ada lebih dari satu masalah, atau penyebabnya salah diidentifikasi. Terapkan solusi berikutnya dan verifikasi lagi.", facts: () => [["penyebab kedua", "pembaruan besar di perangkat lain"]] },
  log: { text: "Data diagnostik: pesan kesalahan dan pembacaan, masukan yang diolah alat AI.", facts: () => [["sisa penyimpanan", `${r0(M.FREE_PCT)}%`]] },
  aitool: { text: "Alat AI menyarankan kemungkinan penyebab dan solusi dari data diagnostik. Ia membantu; ia tidak memutuskan.", facts: () => [["penyebab yang disarankan", "penyimpanan hampir penuh"]] },
  human: { text: "Penilaian manusia: perbaikan yang disarankan diterapkan dan diperiksa secara manual sebelum kasus ditutup.", facts: () => [["sisa penyimpanan sesudahnya", `${r0(M.AFTER_PCT)}%`], ['verified', "oleh seseorang"]] },
  procs: { text: "Task Manager mencantumkan setiap proses yang berjalan beserta CPU dan RAM yang dipakainya. Pilih satu dan akhiri tugasnya.", facts: s => { const t = M.taskAt(at(s, 'taskmgr')); return [['VideoEdit', t.on > 0.02 ? "tidak merespons" : 'ended']]; } },
  cpu: { text: `Penggunaan CPU: terus-menerus di atas ${H}, prosesor kelebihan beban. Perbaikan: akhiri tugas yang berbeban tinggi atau tidak merespons.`, facts: s => [['CPU', `${r0(M.taskAt(at(s, 'taskmgr')).cpu)}%`]] },
  ram: { text: `Penggunaan RAM: terus-menerus di atas ${H}, memori jangka pendek hampir habis. Perbaikan: hapus berkas sementara; tambah RAM jika berlanjut.`, facts: s => [['RAM', `${r0(M.taskAt(at(s, 'taskmgr')).ram)}% dari ${M.RAM_GB} GB`]] },
  storage: { text: `Sisa penyimpanan di bawah ${M.LOW_STORE}%: akses berkas lambat, aplikasi menurun kinerjanya. Perbaikan: hapus berkas sementara dan yang tidak terpakai, pindahkan berkas ke penyimpanan eksternal atau cloud, tambah penyimpanan.`, facts: s => [['free', `${r0(M.metersAt(at(s, 'meters')).free)}%`]] },
  signal: { text: "Kekuatan sinyal menurun seiring jarak dan adanya dinding penghalang. Perbaikan: mendekat ke access point, atau pastikan nama jaringan dan kata sandi benar.", facts: s => { const m = M.metersAt(at(s, 'meters')); return [['distance', `${m.d.toFixed(1)} m (hipotetis)`], ['bars', `${m.bars} dari 4`]]; } },
  heat: { text: "Terlalu panas: perangkat melambat atau mati untuk melindungi dirinya. Perbaikan: ventilasi, akhiri tugas berbeban tinggi, tempat yang lebih sejuk.", facts: s => [['vent', M.metersAt(at(s, 'meters')).vent > 0.5 ? 'clear' : 'blocked']] },
  ap: { text: "Access point menyiarkan SSID-nya, nama jaringan, agar ditemukan perangkat.", facts: () => [['SSID', M.SSIDS[0][0]], ['protected', 'yes']] },
  ssids: { text: "Jaringan yang tersedia, di pengaturan jaringan. Pilih yang tepercaya; hindari jaringan yang tidak dikenal atau terbuka.", facts: () => M.SSIDS.map(([n, sec]) => [n, sec ? 'secured' : 'open']) },
  joiner: { text: "Laptop: adaptor nirkabel menyala, SSID dipilih, kata sandi dimasukkan persis (peka huruf besar-kecil), koneksi diverifikasi.", facts: s => { const j = M.joinAt(at(s, 'join')); return [['status', j.verify > 0.5 ? "terhubung, terverifikasi" : j.wrong > 0.5 ? "kata sandi salah" : j.on > 0.5 ? "Wi-Fi nyala" : "Wi-Fi mati"]]; } },
  router1: { text: `Router rumah dan koneksinya yang ${M.LINK} Mbps (hipotetis): bandwidth yang dipakai bersama semua perangkat.`, facts: () => [['connection', `${M.LINK} Mbps`]] },
  lanes: { text: "Setiap perangkat aktif mengambil sebagian bandwidth. Perangkat yang lebih sedikit dan tanpa unduhan besar menyisakan lebih banyak untuk tugas yang penting.", facts: s => { const n = M.shareAt(at(s, 'share')).n; return [["perangkat aktif", r0(n)], ["bagian laptop", `${r0(M.LINK / n)} Mbps`]]; } },
  hogs: { text: "Kebutuhan lainnya: konsol yang mengunduh pembaruan besar dan ponsel yang tidak memerlukan jaringan saat ini.", facts: () => [['fix', "jeda pembaruan, putuskan ponsel"]] },
  victim: { text: "Perangkat dan data di dalamnya: akun, berkas, dan informasi pribadi.", facts: () => M.DATA.map((d, i) => [`${i + 1}`, d]) },
  stolen: { text: "Salinan data yang terbuka, bocor atau dijual, lalu dipakai untuk penipuan, pembelian, atau pinjaman atas nama korban.", facts: () => [['harm', "kerusakan kredit, utang, penyalahgunaan identitas"]] },
  attacker: { text: "Musuh dengan akses tanpa izin, diperoleh secara digital atau fisik.", facts: () => [['goal', "akun, data, perangkat"]] },
  malware: { text: "Malware: perilaku tidak wajar, kelambatan, mogok; akses ke berkas, pemantauan, kendali jarak jauh; menyebar ke sistem lain.", facts: s => [['spread', M.attackAt(at(s, 'attack')).spread > 0.99 ? "dua perangkat lagi" : "belum"]] },
  threats: { text: "Empat ancaman umum terhadap satu perangkat.", facts: () => M.THREATS.map(([a], i) => [`${i + 1}`, a]) },
  walls: { text: "Satu kontrol keamanan untuk setiap kerentanan: dipilih dengan mengetahui apa kerentanannya dan apa yang bisa diakibatkannya.", facts: () => M.THREATS.map(([a, c]) => [a, c]) },
  protected: { text: "Perangkat yang dilindungi oleh kontrol tersebut.", facts: s => [['controls', M.controlsAt(at(s, 'controls')).walls > 0.5 ? "di tempat" : 'none']] },
  charsets: { text: "Empat set karakter: kata sandi kompleks memuat setidaknya satu dari masing-masing.", facts: () => Object.keys(M.SETS).map(k => [M.SET_NAMES[k], M.SETS[k].length]) },
  pwbars: { text: "Kombinasi: banyaknya karakter yang mungkin, dipangkatkan dengan panjangnya. Pangkat sepuluh: setiap langkah grid ke kanan adalah 10¹⁰ kali lebih banyak.", facts: s => { const p = M.PWS[M.pwAt(at(s, 'pw')).k]; return [['password', p], ['combinations', sci(M.combos(p))], ["kasus terburuk", span(M.worst(p))]]; } },
  guesses: { text: "Alat otomatis yang menebak: kata sandi umum dan data pribadi lebih dulu.", facts: s => [["tebakan yang kena", M.lockAt(at(s, 'lock')).hits]] },
  login: { text: `Login menghitung percobaan yang tidak valid dan mengunci setelah ${L.after}.`, facts: s => [["percobaan tidak valid", `${M.lockAt(at(s, 'lock')).tried} of ${L.after}`]] },
  padlock: { text: `Penguncian: tidak ada tebakan lagi selama ${L.minutes} menit (hipotetis), sehingga paling banyak ${M.PER_DAY} sehari.`, facts: s => [['account', M.lockAt(at(s, 'lock')).locked ? 'locked' : "terbuka untuk percobaan"]] },
  accounts: { text: "Tiga akun. Dengan satu kata sandi untuk semuanya, pembobolan satu akun berarti pembobolan semuanya; dengan kata sandi unik, pembobolan berhenti di satu akun.", facts: s => [['passwords', M.reuseAt(at(s, 'reuse')).unique ? 'unique' : "sama di ketiganya"]] },
  leak: { text: "Kata sandi yang bocor dari situs yang dibobol, dicoba musuh pada akun lain milik pengguna.", facts: s => [['opens', M.reuseAt(at(s, 'reuse')).unique ? "hanya situs game" : "ketiga akun"]] },
  air: { text: "Lalu lintas nirkabel melewati udara: siapa pun dalam jangkauan dapat menangkap salinannya.", facts: () => [['between', "access point dan laptop"]] },
  snoop: { text: "Salinan milik penyadap: dapat dibaca jika jaringan terbuka atau memakai WEP atau WPA, berupa derau pada WPA2 atau WPA3.", facts: s => { const k = M.wpaAt(at(s, 'wpa')).k; return [['mode', M.MODES[k][0]], ['readable', M.MODES[k][1] ? 'no' : 'yes']]; } },
  wpaset: { text: "Pengaturan keamanan nirkabel router: enkripsi tertinggi yang tersedia (WPA3; minimal WPA2), WPS nonaktif, SSID unik, kata sandi panjang dan kompleks.", facts: s => { const k = M.wpaAt(at(s, 'wpa')).k; return [['mode', M.MODES[k][0]], ['verdict', M.MODE_NOTE[k]]]; } },
};
