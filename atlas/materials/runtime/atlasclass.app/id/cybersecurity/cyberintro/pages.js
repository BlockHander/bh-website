// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js; every person, message, network and log is hypothetical.
import * as M from './model.js';
import { ST } from './world.js';

const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const pre = lines => `<pre class="code">${lines.map(esc).join('\n')}</pre>`;
const sci = v => { const e = Math.floor(Math.log10(v)); return `${(v / 10 ** e).toFixed(1)} × 10<sup>${e}</sup>`; };
const time = s => s < 86400 ? `${(s / 3600).toFixed(1)} hours` : `${sci(s / M.YEAR_S)} years`;
const n0 = v => Math.round(v).toLocaleString('en-US');
const [KP, KF, KR] = M.KINDS;
const lst = a => `${a.slice(0, -1).join(', ')} and ${a[a.length - 1]}`;

export const PAGES = [
  {
    kicker: "Bab 1", title: "Pengantar keamanan", sub: "rekayasa sosial, kata sandi, Wi-Fi publik, dan AI",
    body: `
      <p class="lede">Penyerang jarang menjebol sistem secara frontal. Ia mencari jalan masuk yang paling mudah: orang yang bisa dibujuk bertindak, kata sandi yang bisa ditebak, jaringan yang bisa dipalsukan.</p>
      <p>Figur menjalankan tiga jalur seperti itu terhadap satu target, satu per satu. Sebuah <b>pesan</b> yang dirancang agar target mengklik (rekayasa sosial); rentetan <b>tebakan</b> terhadap kata sandi yang lemah (autentikasi lemah); dan <b>jaringan Wi-Fi palsu</b> dengan nama hampir sama dengan kafe, yang meneruskan lalu lintas target ke penyerang (Wi-Fi publik).</p>
      <p>Bab ini adalah Unit 1 AP Cybersecurity, sekitar ${M.PERIODS} jam pelajaran dalam kerangka kursus. Isinya mencakup rekayasa sosial (1.1), tanda-tanda serangan kata sandi dan autentikasi yang lebih kuat (1.2), penyerang dan serangan pada jaringan publik (1.3), cara penyerang memakai AI (1.4), dan cara pembela memakainya (1.5).</p>
      <p>Unit ini memulai tiga keterampilan kursus: menjelaskan bagaimana sebuah kerentanan menimbulkan <b>risiko</b>, menemukan cara untuk <b>memitigasinya</b>, dan <b>mendeteksi</b> serangan dari tanda aktivitas mencurigakan di log, yang disebut <b>indicators of compromise</b> (IoC). Ujian membobot keterampilan, bukan unit: ${lst(M.SKILLS)} masing-masing ${M.SKILL_W} dari bagian pilihan ganda.</p>`,
    cam: { target: [ST.open - 0.2, 1.2, -0.6], az: -4, el: 26, dist: 44 }, lit: 'adversary', look: {}, scene: 'open',
    fig: "Tiga jalur serangan",
  },
  {
    kicker: '1.1', title: "Rekayasa sosial", sub: "memanipulasi manusia, bukan mesin",
    body: `
      <p class="lede">Serangan <b>rekayasa sosial</b> memakai taktik psikologis untuk memanipulasi pengguna agar mengungkapkan informasi sensitif, mengunduh berkas berbahaya, atau mengklik tautan berbahaya.</p>
      <p>Membuat target mengungkapkan informasi disebut <b>elisitasi</b>. Dua tindakan lainnya memberi penyerang jalan masuk ke perangkat target atau ke halaman tempat target mengetik kata sandi.</p>
      <p>Rekayasa sosial dapat dilakukan secara langsung, tetapi sering lewat <b>email</b>, <b>pesan teks</b>, atau <b>pesan media sosial</b>. Figur mengirim satu pesan lewat tiap saluran dan menunjukkan tindakan yang dituju: lewat ${M.CHANNELS[0][1]}, ${M.ACTIONS[0]}; lewat ${M.CHANNELS[1][1]}, ${M.ACTIONS[1]}; lewat ${M.CHANNELS[2][1]}, ${M.ACTIONS[2]}.</p>
      <p>Tidak diperlukan cacat teknis: serangan berhasil jika target melakukan apa yang diminta pesan. Itulah sebabnya pertahanan dimulai dari mengenali pesannya.</p>`,
    cam: { target: [ST.se - 0.2, 2.2, 0], az: -4, el: 8, dist: 40 }, lit: 'channels', look: {}, scene: 'se',
    fig: "Tiga saluran, tiga tindakan",
  },
  {
    kicker: '1.1', title: "Intimidasi dan desakan", sub: "mengapa orang bertindak sebelum berpikir",
    body: `
      <p class="lede">Penyerang sering memakai dua taktik psikologis. <b>Intimidasi</b> adalah mengancam target dengan akibat buruk jika tidak menurut. <b>Desakan (urgensi)</b> adalah menciptakan alasan agar target bertindak cepat.</p>
      <p>Keduanya bertumpu pada prinsip psikologis yang umum. Intimidasi memanfaatkan keengganan alami manusia terhadap akibat buruk: dengan menyorotinya, penyerang memakai <b>rasa takut</b> untuk mendorong target bertindak. Desakan memanfaatkan reaksi alami untuk bergerak cepat pada kebutuhan yang terikat waktu: target yang merasa ditekan untuk membalas <b>tidak meluangkan waktu</b> menimbang apakah tindakannya wajar atau aman.</p>
      <p>Figur menyalakan petunjuk dari sebuah email phishing hipotetis satu per satu:</p>
      ${pre(M.EMAIL)}
      <p>Desakan: “dalam ${M.DEADLINE_H} jam”, di subjek dan sekali lagi di isi pesan. Intimidasi: akun “dihapus permanen”, berkas “hilang”. Dan dua indikator lain: domain pengirim <code>papertrai1-support.example</code> menirukan <code>papertrail.example</code> yang asli dengan angka satu menggantikan huruf l, dan tautannya menuju domain tiruan itu.</p>
      <p>Respons yang aman adalah memperlambat diri: jangan pakai tautan dari pesan itu; buka sendiri situs atau aplikasi yang asli dan periksa.</p>`,
    cam: { target: [ST.cues + 0.9, 2.4, 0], az: 0, el: 6, dist: 50 }, lit: 'cuetags', look: {}, scene: 'cues',
    fig: "Petunjuk pada email phishing",
  },
  {
    kicker: '1.1', title: "Apa yang hilang dari korban", sub: "informasi, kode, dan kendali atas perangkat",
    body: `
      <p class="lede">Kerugian akibat serangan rekayasa sosial bergantung pada apa yang diserahkan korban.</p>
      <p><b>Informasi pribadi</b> yang dapat mengarah pada peniruan identitas: nama, nomor telepon, alamat, tempat kerja, nama hewan peliharaan, tanggal lahir. Fakta-fakta ini sama dengan yang dipakai banyak situs web sebagai <b>pertanyaan tantangan</b> untuk memverifikasi identitas. Pada figur, ${M.INFO.map(([k]) => k).join(', ')} korban sampai ke penyerang, yang menjawab “${M.CHALLENGE.q}” dengan “${M.CHALLENGE.a}”.</p>
      <p><b>Informasi aman</b> seperti <b>kata sandi sekali pakai</b> (OTP) atau kode login. Dengan kode ${M.OTP}, penyerang dapat login ke sebuah layanan <b>sebagai korban</b>.</p>
      <p><b>Malware.</b> Unduhan atau klik dapat memasang malware di perangkat, mencuri informasi dari browser web (di sini ${lst(M.STOLEN)}), atau mengarahkan korban ke situs web tempat kredensial loginnya ditangkap.</p>`,
    cam: { target: [ST.impact, 2.2, 0], az: 0, el: 8, dist: 36 }, lit: 'handed', look: {}, scene: 'impact',
    fig: "Informasi, sebuah kode, malware",
  },
  {
    kicker: '1.2', title: "Tanda-tanda serangan kata sandi", sub: "membaca log login sebuah akun",
    body: `
      <p class="lede">Pada <b>serangan kata sandi daring</b>, penyerang mencoba login ke perangkat atau layanan memakai kata sandi umum, pola kata sandi umum, atau kata sandi curian.</p>
      <p>Tandanya, dalam log login: <b>banyak percobaan gagal dalam waktu singkat</b>, percobaan login pada <b>waktu yang tidak lazim</b>, dan percobaan dari <b>perangkat tak dikenal</b>.</p>
      <p>Aktivitas sebuah akun hipotetis:</p>
      ${pre([M.LOG_HEAD, ...M.LOG.map(M.logLine)])}
      <p>Pemilik login dari satu laptop yang dikenal pada ${M.HOME.ip}, di akhir pekan dan pada malam hari (biru pada grafik). Lalu, pagi-pagi pada hari Selasa, ${M.failsFrom(M.ATTACK.ip)} percobaan gagal datang dari perangkat tak dikenal di ${M.ATTACK.ip}, berjarak ${M.ATTACK.every} s, ${M.BURST_S} s dari yang pertama hingga yang terakhir: semua tanda sekaligus (merah). Keberhasilan yang menyusul adalah baris terburuk di log: serangan berhasil, dan akun itu tidak lagi milik pemiliknya seorang.</p>
      <p>Lonjakan yang seteratur ini adalah skrip, bukan orang yang mengetik. Menghitung kegagalan per alamat IP dan per menit adalah cara pembela menemukannya.</p>`,
    cam: { target: [ST.log - 1.6, 3.2, 0], az: 0, el: 4, dist: 64 }, lit: 'burst', look: {}, scene: 'log',
    fig: "Lonjakan login yang gagal",
  },
  {
    kicker: '1.2', title: "Autentikasi lemah", sub: "pola, dan kamus yang disusun dari kehidupan seseorang",
    body: `
      <p class="lede">Banyak orang membuat kata sandi dengan pola yang umum, dan penyerang mengetahuinya.</p>
      <p>Polanya: mulai dengan satu atau dua kata, tambahkan angka dua digit (sering tahun), dan taruh karakter khusus di akhir; menyertakan nama keluarga atau hewan peliharaan; menyertakan tanggal yang berarti secara pribadi.</p>
      <p>Jadi penyerang menyusun <b>kamus</b> kata sandi yang mungkin dari informasi pribadi yang dikumpulkan tentang target (ulang tahun, hari jadi, nama hewan peliharaan dan keluarga), dan sebuah <b>alat otomatis</b> mengirimkannya satu demi satu.</p>
      <p>Pada figur, penyerang mengetahui hewan peliharaan (${M.TARGET.pet}), saudari (${M.TARGET.sister}), serta bulan dan tahun lahir (${M.TARGET.month}/${M.TARGET.born}) seorang target hipotetis. ${D()} menghasilkan ${M.DICT.length} kandidat. Kata sandi target, ${M.SECRET}, mengikuti pola itu dengan tepat: ia adalah tebakan ke-${M.HIT + 1}.</p>`,
    cam: { target: [ST.dict - 0.9, 2.6, 0], az: 0, el: 6, dist: 52 }, lit: 'dictionary', look: {}, scene: 'dict',
    fig: "Kamus dari informasi pribadi",
  },
  {
    kicker: '1.2', title: "Panjang, acak, dan unik", sub: "kata sandi yang tidak akan ditemukan kamus",
    body: `
      <p class="lede">Pengguna sebaiknya membuat kata sandi yang <b>panjang</b>, <b>acak</b>, dan <b>unik</b>, serta menghindari nama, tanggal, atau kata atau angka lain yang bermakna pribadi.</p>
      <p>Panjang dan acak membuat tebakan sia-sia. Figur menghitung kata sandi yang harus dicoba penyerang (skala log), pada ${M.RATE.toLocaleString('en-US')} tebakan per detik (hipotetis); rata-rata, yang benar ditemukan di tengah jalan:</p>
      ${tbl(['password', 'possible', "rata-rata waktu"], M.KINDS.map(k => [`${k.name}<br><code>${esc(k.ex)}</code>`, `${k.how} = ${sci(k.count)}`, time(M.avgSeconds(k))]))}
      <p>Pola itu jatuh dalam ${time(M.avgSeconds(KP))}, dan kamus yang berisi kata-kata milik target jauh lebih kecil lagi. Lima kata acak memerlukan sekitar ${time(M.avgSeconds(KF))}.</p>
      <p><b>Unik</b> itu penting karena kata sandi curian dicoba di situs lain: kata sandi yang dipakai ulang dari situs yang bocor bukan lagi tebakan.</p>
      <p><b>Pengelola kata sandi (password manager)</b> dapat membuat dan menyimpan kata sandi yang kuat (seperti 16 karakter acak), atau pengguna dapat membuat <b>passphrase</b> panjang dan unik untuk akunnya.</p>`,
    cam: { target: [ST.strength + 0.2, 2.2, 0], az: 0, el: 6, dist: 30 }, lit: 'krandom', look: {}, scene: 'strength',
    fig: "Berapa banyak kata sandi yang harus dicoba",
  },
  {
    kicker: '1.2', title: "Autentikasi multifaktor", sub: "kata sandi saja tidak cukup",
    body: `
      <p class="lede">Bila tersedia, pengguna sebaiknya mengaktifkan <b>autentikasi multifaktor</b> (MFA), yang meminta bukti identitas tambahan, seperti kode sekali pakai, selain kata sandi.</p>
      <p>MFA adalah lapisan keamanan tambahan: kata sandi yang ditebak, di-phishing, atau dicuri saja tidak lagi membuka akun.</p>
      <p>Figur menjalankan satu formulir login dua kali. Penyerang dengan kata sandi curian lolos langkah pertama, lalu diminta kode yang dikirim ke ponsel pemilik, yang tidak dimilikinya: ditolak. Pemilik mengetik kata sandi yang sama, lalu kode (${M.MFA_CODE}, hipotetis) dari ponsel: berhasil masuk.</p>
      <p>MFA adalah salah satu alasan serangan 1.1 meminta kode sekali pakai. Korban yang membacakan kode kepada penyerang juga menyerahkan faktor keduanya: layanan yang asli tidak pernah memintanya.</p>`,
    cam: { target: [ST.mfa - 0.2, 2.0, 0], az: 0, el: 8, dist: 28 }, lit: 'factor', look: {}, scene: 'mfa',
    fig: "Kata sandi curian, lalu sebuah kode",
  },
  {
    kicker: '1.3', title: "Penyerang", sub: "keterampilan dan motivasi",
    body: `
      <p class="lede">Penyerang dapat digolongkan menurut <b>tingkat keterampilannya</b>.</p>
      <p><b>Penyerang berketerampilan rendah</b> mengandalkan alat siber berbahaya buatan orang lain yang dapat dibeli daring. Alat yang mereka pakai mengeksploitasi <b>kerentanan yang sudah dikenal</b>.</p>
      <p><b>Penyerang berketerampilan tinggi</b> dapat membuat alat siber berbahaya baru atau memodifikasi yang sudah ada untuk menyesuaikan dengan teknik dan alat pertahanan baru. Mereka juga dapat menemukan kerentanan yang belum terdokumentasi, yang dikenal sebagai <b>zero day</b>.</p>
      <p>Pada figur, penyerang berketerampilan rendah membeli sebuah alat dan memakainya pada salah satu dari ${M.KNOWN_VULNS} kerentanan sistem yang sudah dikenal; penyerang berketerampilan tinggi membuatnya sendiri dan menemukan kerentanan yang belum pernah didaftar siapa pun.</p>
      <p>Penyerang juga memiliki berbagai <b>motivasi</b>: ${lst(M.MOTIVES)}. Siapa penyerangnya, dan mengapa, memberi tahu pembela apa yang kemungkinan akan mereka serang dan seberapa gencar.</p>`,
    cam: { target: [ST.adv - 1.4, 2.2, 0], az: 0, el: 10, dist: 50 }, lit: 'highskill', look: {}, scene: 'adv',
    fig: "Berketerampilan rendah dan tinggi",
  },
  {
    kicker: '1.3', title: "Evil twin", sub: "jaringan nirkabel tiruan",
    body: `
      <p class="lede">Pada serangan <b>evil twin</b>, penyerang memasang titik akses nirkabel (WAP) sendiri dengan service set identifier (SSID), yaitu nama jaringan, yang mirip atau sama dengan jaringan target.</p>
      <p>Korban mungkin tanpa sadar memilih dan terhubung ke evil twin, sehingga penyerang dapat menangkap lalu lintas jaringan mereka. Pada figur, jaringan sebuah kafe (hipotetis) bernama “${M.SSID.real}”; jaringan penyerang di sebelahnya bernama “${M.SSID.twin}”. Laptop bergabung ke kembarannya, dan setiap paket melewati tangan penyerang.</p>
      <p>Apa yang dapat dibaca penyerang bergantung pada protokolnya. Ia <b>tidak dapat membaca lalu lintas yang memakai protokol terenkripsi seperti HTTPS</b>: paket-paket itu tetap tersegel. <b>Kueri DNS</b> yang tidak terenkripsi (laptop menanyakan di mana ${M.DNSQ}) dapat dibaca, dan menunjukkan situs yang dikunjungi korban.</p>
      <p>Pertahanannya: pastikan nama jaringan nirkabel apa pun yang kamu masuki <b>persis sama</b> dengan nama jaringan yang kamu tuju. Jaringan palsu juga dapat menampilkan halaman login palsu (captive portal) yang meminta kata sandi akun; jangan berikan.</p>`,
    cam: { target: [ST.twin - 0.6, 1.2, 0.4], az: -4, el: 30, dist: 44 }, lit: 'eviltwin', look: {}, scene: 'twin',
    fig: "Sebuah evil twin",
  },
  {
    kicker: '1.3', title: "Jamming dan war driving", sub: "dua serangan nirkabel lainnya",
    body: `
      <p class="lede">Pada serangan <b>jamming</b>, penyerang membanjiri suatu area dengan sinyal elektromagnetik (EM) yang kuat pada rentang frekuensi yang sama dengan jaringan nirkabel.</p>
      <p>Sinyal jamming menghalangi lalu lintas sah antara titik akses (AP) dan penggunanya. Serangan yang mencegah pengguna mengakses sumber daya adalah serangan <b>denial of service</b> (DoS). Di sisi kiri figur, selama jammer menyala, lalu lintas pengguna terhenti.</p>
      <p>Pada serangan <b>war driving</b>, penyerang berusaha mendeteksi <b>beacon</b> jaringan nirkabel, yaitu pengumuman yang dikirim titik akses, sambil berkendara atau berjalan di sekitar target.</p>
      <p>Sinyal yang terdeteksi memberi tahu penyerang jenis jaringan nirkabel yang dipakai (di sini “${M.BEACON.ssid}” hipotetis, ${M.BEACON.security}) dan menunjukkan di mana sinyal meluas <b>ke luar bangunan fisik</b>. Di sisi kanan, mobil mendengar jaringan staf pada sekitar ${Math.round(M.HEARD_FRAC * 100)}% putarannya, semuanya di luar dinding: tempat yang dapat dipakai penyerang untuk bekerja tanpa pernah masuk.</p>`,
    cam: { target: [ST.jam + 1.0, 0.6, 0], az: -2, el: 38, dist: 64 }, lit: 'jammer', look: {}, scene: 'jam',
    fig: "Sebuah jammer; sebuah mobil yang mendengarkan beacon",
  },
  {
    kicker: '1.3', title: "Melindungi data di Wi-Fi publik", sub: "enkripsi, dan VPN",
    body: `
      <p class="lede">Sebagian besar protokol internet dienkripsi untuk melindungi lalu lintas jaringan. Tetapi tidak semuanya, sehingga setiap orang dapat menimbang <b>kepekaan datanya</b> dalam memutuskan apakah akan bergabung ke jaringan Wi-Fi tanpa enkripsi sama sekali.</p>
      <p>Sebagian data, seperti <b>kueri DNS</b>, bisa rentan di jaringan tanpa enkripsi: siapa pun di dekatnya, atau pemilik jaringan, dapat mengetahui situs apa yang dikunjungi.</p>
      <p>Seseorang dapat mempertimbangkan <b>virtual private network</b> (VPN), yang mengenkripsi seluruh lalu lintasnya sampai ke sistem operator VPN. Pada figur, lalu lintas berjalan di dalam terowongan melewati titik akses kafe dan penyedia layanan, yang hanya melihat data terenkripsi.</p>
      <p>VPN tidak membuat lalu lintas tak terlihat oleh semua orang. Lalu lintas didekripsi di server VPN: <b>penyedia VPN dapat melihat lalu lintasnya</b>. VPN memindahkan kepercayaan dari kafe dan penyedia layanan ke operator VPN.</p>
      <p>Secara keseluruhan, kebiasaannya adalah: bergabunglah hanya ke jaringan yang namanya persis sama dengan yang kamu maksud, pilih koneksi terenkripsi seperti HTTPS, dan pakai VPN ketika datanya penting.</p>`,
    cam: { target: [ST.vpn, 0.8, 0], az: -4, el: 20, dist: 50 }, lit: 'tunnel', look: {}, scene: 'vpn',
    fig: "Terowongan VPN",
  },
  {
    kicker: '1.4', title: "Suara hasil kloning AI", sub: "peniruan identitas, dan rahasia bersama",
    body: `
      <p class="lede">Penyerang dapat memakai alat berbasis AI yang memanfaatkan <b>sampel suara dan gambar</b> seseorang yang sudah ada untuk membuat avatar digital orang itu.</p>
      <p>Dengan alat itu, penyerang dapat menirukan seseorang lewat telepon atau bahkan panggilan video, yang dapat berujung pada kerugian finansial atau terbaginya informasi sensitif atau pribadi. Seiring makin banyak organisasi menerapkan <b>autentikasi berbasis suara</b>, peniruan suara berpotensi berdampak lebih besar.</p>
      <p>Pada figur (hipotetis), ${M.VOICE_S} s suara seorang remaja, dari ${M.POSTS} unggahan video publik, cukup bagi sebuah alat untuk mengkloningnya. Suara hasil kloning itu menelepon seorang kerabat, panik, meminta uang jaminan.</p>
      <p>Perlindungannya: tetapkan <b>rahasia bersama</b> dengan teman dekat dan kerabat, yaitu kata atau frasa rahasia yang hanya diketahui kalian berdua, untuk saling mengautentikasi dalam situasi berisiko tinggi. Kerabat meminta kata itu, dan kloningnya tidak punya jawaban.</p>
      <p>Dan aktifkan <b>MFA</b>: jika penyerang mengkloning suara untuk masuk ke sistem dengan autentikasi suara, mewajibkan faktor kedua tetap dapat menahannya di luar.</p>`,
    cam: { target: [ST.clone - 1.4, 2.6, 0], az: 0, el: 6, dist: 50 }, lit: 'fakecall', look: {}, scene: 'clone',
    fig: "Suara kloning menelepon",
  },
  {
    kicker: '1.4', title: "AI generatif dalam serangan", sub: "phishing, kebocoran, peracunan, dan pengintaian",
    body: `
      <p class="lede">Alat AI generatif, seperti <b>large language model</b> (LLM), membantu penyerang dalam beberapa cara.</p>
      <p><b>Phishing dalam bahasa apa pun.</b> Bahasa yang tidak natural dulu menjadi cara mengenali phishing yang ditulis oleh penutur non-asli. Dengan LLM, pesan dalam bahasa target mana pun terbaca seolah ditulis penutur asli, sehingga petunjuk itu hilang.</p>
      <p><b>Mengekstrak informasi.</b> Penyerang dapat menyusun prompt yang mengekstrak informasi aman atau sensitif dari LLM; informasi itu bisa berasal dari <b>masukan pengguna</b> dan dari kumpulan data besar yang dipakai melatih model. <b>Peracunan (poisoning).</b> Penyerang dapat menerbitkan atau mengubah situs web dengan informasi palsu agar ikut masuk ke kumpulan data pelatihan LLM dan model mengulanginya (pada figur, nomor layanan bantuan palsu).</p>
      <p><b>Pengintaian dan kode.</b> Alat AI dapat menjelajahi internet untuk mengumpulkan apa yang diposting target di media sosial dan situs web publik, dan alat pemrograman AI dapat membantu menulis malware baru, mengubah kode aplikasi agar bertindak jahat, atau menemukan kerentanan pada basis kode besar.</p>
      <p>Perlindungan: jangan masukkan data pribadi atau sensitif ke alat AI seperti chatbot atau asisten virtual (sebagian memasukkan kembali masukan pengguna ke pelatihan), dan nilai keluaran AI dengan cermat, dengan memverifikasinya pada sumber yang bereputasi, stabil, dan bukan berbasis AI.</p>`,
    cam: { target: [ST.llm - 1.0, 2.8, 0], az: 0, el: 6, dist: 50 }, lit: 'llm', look: {}, scene: 'llm',
    fig: "Sebuah LLM yang dipakai melawan penggunanya",
  },
  {
    kicker: '1.5', title: "AI dalam pertahanan, dengan peninjau", sub: "konfigurasi, kode, dan aturan deteksi",
    body: `
      <p class="lede">Pembela juga memakai alat berbasis AI, dan aturannya selalu sama: orang yang berpengetahuan meninjau rekomendasi sebelum dipakai.</p>
      <p>Alat AI dapat meninjau <b>konfigurasi keamanan</b>, seperti aturan firewall dan kontrol akses, dan merekomendasikan pilihan yang lebih aman: diperiksa oleh <b>teknisi keamanan</b> yang berpengetahuan. Alat itu dapat menganalisis <b>kode aplikasi</b> untuk menemukan kerentanan dan merekomendasikan mitigasi: ditinjau oleh <b>programmer</b> yang berpengetahuan. Alat itu dapat menyarankan <b>aturan untuk sistem deteksi otomatis</b>: ditinjau oleh <b>insinyur deteksi</b> yang berpengetahuan sebelum ditambahkan.</p>
      <p>Pada figur (hipotetis), sebuah alat membuat ${M.RECS.length} rekomendasi:</p>
      ${tbl(['recommendation', "ditinjau oleh", 'result'], M.RECS.map(r => [`${r.kind}: ${r.text}`, r.who, r.ok ? 'approved' : 'rejected']))}
      <p>${M.APPLIED} baik dan diteruskan ke sistem yang berjalan. Yang terakhir akan memutus semua pengguna dari file server, sehingga teknisi menolaknya. Alatnya cepat; peninjaunya tahu untuk apa sistem itu.</p>`,
    cam: { target: [ST.review - 0.8, 2.2, 0], az: 0, el: 10, dist: 46 }, lit: 'reviewer', look: {}, scene: 'review',
    fig: "Setiap rekomendasi ditinjau",
  },
  {
    kicker: '1.5', title: "Deteksi yang lebih cepat dan akurat", sub: "jutaan kejadian, beberapa peringatan",
    body: `
      <p class="lede">Dari jutaan peristiwa digital yang terjadi di jaringan setiap hari, sebagian kemungkinan menunjukkan penyerang yang sedang beraksi. Manusia tidak bisa memeriksa semuanya dengan teliti.</p>
      <p>Sebuah jaringan hipotetis mencatat ${n0(M.EVENTS)} kejadian per hari. Seorang analis yang memeriksa satu per menit dengan cermat dapat menangani ${M.PER_SHIFT} dalam satu giliran ${M.SHIFT_H} jam: ${n0(M.DAYS_ALL)} giliran untuk kejadian satu hari.</p>
      <p>Alat berbasis AI dapat <b>dilatih</b> untuk menganalisis peristiwa digital dengan cepat dan memilah yang kemungkinan berbahaya dari yang tidak berbahaya. Jika alat itu menandai ${(M.FLAG_RATE * 100).toFixed(2)}% di antaranya, itu ${n0(M.FLAGGED)} per hari: satu giliran seorang analis.</p>
      <p>Alat ini dapat diprogram untuk <b>memberi peringatan</b> kepada personel keamanan siber manusia ketika aktivitas yang kemungkinan berbahaya terdeteksi, atau mengambil <b>tindakan korektif tertentu</b> sesuai jenisnya: pada figur, memblokir alamat ${M.BLOCKED_IP}.</p>
      <p>Dengan demikian tim pendeteksi dan penanggulangan ancaman menangkap aktivitas berbahaya dan bertindak cepat, mencegah kerugian, bahaya, kerusakan, dan kehancuran pada infrastruktur dan data digital.</p>`,
    cam: { target: [ST.triage - 2.4, 1.6, 0], az: 0, el: 14, dist: 46 }, lit: 'sorter', look: {}, scene: 'triage',
    fig: "Kejadian dipilah menjadi peringatan",
  },
];
function D() { return `${M.D_WORDS.length} kata × ${M.D_NUMS.length} angka (${M.D_NUMS.join(', ')}) × ${M.D_SYMS.length} simbol (${M.D_SYMS.join(' ')})`; }

const at = (s, k) => M.U(s, k);
export const PLATES = {
  target: { text: "Target: satu orang dan sebuah laptop. Setiap jalur bekerja lewat orangnya, kata sandi, atau jaringan.", facts: () => [['avenues', M.AVENUES.length]] },
  adversary: { text: "Penyerang: mencoba jalan masuk yang paling mudah.", facts: s => [['now', M.AVENUES[M.openAt(at(s, 'open')).k][2]]] },
  msg: { text: "Rekayasa sosial: pesan yang dirancang agar target mengklik, mengunduh, atau mengungkapkan sesuatu.", facts: () => [["topik unit", '1.1']] },
  login: { text: "Autentikasi lemah: alat otomatis menebak sampai sebuah kata sandi berhasil.", facts: () => [["topik unit", '1.2']] },
  wifi: { text: "Wi-Fi publik: jaringan bernama seperti milik kafe, dijalankan oleh penyerang.", facts: () => [['real', `“${M.SSID.real}”`], ['fake', `“${M.SSID.twin}”`]] },
  seadv: { text: "Penyerang menggarap perilaku target dengan taktik psikologis.", facts: () => [['tactics', "intimidasi, desakan"]] },
  victim: { text: "Target diminta melakukan satu tindakan.", facts: () => M.ACTIONS.map((a, i) => [`${i + 1}`, a]) },
  channels: { text: "Rekayasa sosial sering dilakukan lewat email, pesan teks, atau pesan media sosial; bisa juga secara langsung.", facts: s => [['now', M.CHANNELS[M.seAt(at(s, 'se')).k][1]]] },
  action: { text: "Yang diinginkan penyerang: informasi (elisitasi), unduhan berbahaya, atau klik pada tautan berbahaya.", facts: s => [['now', M.ACTIONS[M.seAt(at(s, 'se')).k]]] },
  email: { text: "Email phishing hipotetis. Layanan dan kedua domainnya fiktif (.example dicadangkan untuk contoh).", facts: () => [['sender', 'papertrai1-support.example'], ["domain asli", 'papertrail.example']] },
  cuetags: { text: "Indikatornya: desakan dan intimidasi (taktiknya), pengirim tiruan, dan tautan tiruan.", facts: s => { const c = M.CUES[M.cuesAt(at(s, 'cues')).k]; return [['cue', c.kind], ['what', c.what]]; } },
  clock: { text: "Desakan: alasan untuk bertindak sekarang, sebelum berhenti memeriksa.", facts: () => [['deadline', `${M.DEADLINE_H} hours`]] },
  victim2: { text: "Korban menyerahkan sesuatu: informasi, sebuah kode, atau klik yang menjalankan malware.", facts: s => [['now', M.IMPACTS[M.impactAt(at(s, 'impact')).k]]] },
  adv2: { text: "Penyerang kemudian bertindak sebagai korban.", facts: () => [["jawaban tantangan", M.CHALLENGE.a], ["kode sekali pakai", M.OTP]] },
  account: { text: "Akun korban: pertanyaan tantangan dan kode sekali pakai berdiri di antaranya dan penyerang, sampai korban menyerahkannya.", facts: () => [['challenge', M.CHALLENGE.q]] },
  handed: { text: "Apa yang diserahkan menentukan dampaknya: peniruan identitas, login sebagai korban, atau perangkat yang menjalankan malware.", facts: () => [['information', M.INFO.map(([k]) => k).join(', ')], ['code', M.OTP], ['malware', M.MALWARE]] },
  logbook: { text: "Log login sebuah akun hipotetis: hari dan waktu, alamat IP, perangkat, hasil.", facts: () => [['entries', M.LOG.length], ['failed', M.LOG.filter(e => !e.ok).length]] },
  burst: { text: "Tanda-tanda serangan kata sandi daring, sekaligus: banyak kegagalan dalam waktu singkat, pada jam tak lazim, dari perangkat tak dikenal.", facts: () => [["alamat IP", M.ATTACK.ip], ["percobaan gagal", M.failsFrom(M.ATTACK.ip)], ['over', `${M.BURST_S} s`], ['then', "satu keberhasilan"]] },
  known: { text: "Login milik pemilik sendiri: satu laptop yang dikenal, pada malam hari dan akhir pekan.", facts: () => [["alamat IP", M.HOME.ip], ['device', "laptop yang dikenal"]] },
  personal: { text: "Informasi pribadi yang dikumpulkan tentang target (hipotetis).", facts: () => [['pet', M.TARGET.pet], ['sister', M.TARGET.sister], ['born', `${M.TARGET.month}/${M.TARGET.born}`]] },
  pattern: { text: "Pola umum: satu atau dua kata, angka dua digit (sering tahun), karakter khusus di akhir.", facts: () => [['example', M.SECRET]] },
  dictionary: { text: "Setiap kombinasi kata, angka, dan simbol umum milik target.", facts: () => [['candidates', M.DICT.length], ["yang benar", `number ${M.HIT + 1}`]] },
  tool: { text: "Alat otomatis mengirim satu kandidat demi satu.", facts: s => { const d = M.dictAt(at(s, 'dict')); return [["tebakan sejauh ini", d.open ? M.HIT + 1 : Math.max(0, d.guess + 1)]]; } },
  tlogin: { text: "Login target. Terbuka pada tebakan yang cocok.", facts: s => [['state', M.dictAt(at(s, 'dict')).open ? `dibuka oleh ${M.SECRET}` : 'locked']] },
  kpattern: { text: `Pola umum: ${KP.how}.`, facts: () => [['possible', sci(KP.count)], ["rata-rata waktu", time(M.avgSeconds(KP))]] },
  kphrase: { text: `Passphrase lima kata acak: ${KF.how.replace(/<[^>]+>/g, '')}.`, facts: () => [['possible', sci(KF.count)], ["rata-rata waktu", time(M.avgSeconds(KF))]] },
  krandom: { text: "Enam belas karakter acak, seperti yang dibuat pengelola kata sandi.", facts: () => [['possible', sci(KR.count)], ["rata-rata waktu", time(M.avgSeconds(KR))]] },
  form: { text: "Login dengan MFA: kata sandi, lalu kode sekali pakai.", facts: s => { const m = M.mfaAt(at(s, 'mfa')); return [['who', m.side ? 'owner' : 'adversary'], ['result', m.end > 0.5 ? (m.side ? "berhasil masuk" : 'denied') : '…']]; } },
  mfaadv: { text: "Penyerang dengan kata sandi curian. Tanpa faktor kedua, itu tidak cukup.", facts: () => [['has', 'password'], ['lacks', "kodenya"]] },
  owner: { text: "Pemilik memiliki kedua faktor: kata sandi dan ponsel yang menerima kode.", facts: () => [['code', M.MFA_CODE]] },
  factor: { text: "Faktor kedua: kode sekali pakai yang dikirim ke ponsel pemilik, bukti identitas tambahan.", facts: () => [['code', M.MFA_CODE]] },
  system: { text: "Sebuah sistem dengan kerentanan yang dikenal, dan satu yang tidak terdokumentasi.", facts: () => [['known', M.KNOWN_VULNS], ['undocumented', 1]] },
  zeroday: { text: "Zero day: kerentanan yang tidak terdokumentasi, ditemukan oleh penyerang berketerampilan tinggi.", facts: () => [['documented', 'no']] },
  lowskill: { text: "Berketerampilan rendah: mengandalkan alat buatan orang lain, dibeli daring, yang mengeksploitasi kerentanan yang sudah dikenal.", facts: () => [['tool', 'bought'], ['target', "kerentanan yang dikenal"]] },
  highskill: { text: "Berketerampilan tinggi: membuat atau memodifikasi alat untuk menyesuaikan dengan pertahanan baru, dan dapat menemukan zero day.", facts: () => [['tool', "dibuat atau dimodifikasi"], ['target', "juga zero day"]] },
  twinlaptop: { text: "Laptop pelanggan: bergabung ke jaringan yang disebutkan kepadanya, berdasarkan nama.", facts: () => M.NEARBY.map((n, i) => [`network ${i + 1}`, n]) },
  realap: { text: "Titik akses asli kafe (hipotetis).", facts: () => [['SSID', M.SSID.real]] },
  eviltwin: { text: "Evil twin: titik akses milik penyerang sendiri dengan SSID yang mirip. Semua yang dikirim lewatnya dapat ditangkap.", facts: () => [['SSID', M.SSID.twin], ["berbeda oleh", "satu tanda hubung"]] },
  internet: { text: "Internet lainnya: kembarannya meneruskan lalu lintas, sehingga korban tidak menyadari apa pun.", facts: () => [] },
  traffic: { text: "Paket HTTPS tetap tersegel: penyerang tidak dapat membacanya. Kueri DNS yang tidak terenkripsi dapat dibaca.", facts: s => { const u = at(s, 'twin'); let k = -1; for (let j = 0; j < M.TWIN_PK; j++) if (M.twinPacket(u, j) >= 0) k = j; return [['packet', k < 0 ? '—' : M.isHttps(k) ? "HTTPS: tak terbaca" : `DNS: ${M.DNSQ}`]]; } },
  jamnet: { text: "Jaringan nirkabel: sebuah titik akses dan perangkat penggunanya.", facts: s => [['traffic', M.jamAt(at(s, 'jam')).jam > 0.5 ? 'blocked' : 'flowing']] },
  jammer: { text: "Jammer membanjiri area dengan sinyal EM yang kuat pada rentang frekuensi jaringan: denial of service.", facts: s => [['jamming', M.jamAt(at(s, 'jam')).jam > 0.5 ? 'on' : 'off']] },
  building: { text: "Gedung target. Sinyal jaringan stafnya meluas melewati dinding (diarsir).", facts: () => [['SSID', M.BEACON.ssid], ['security', M.BEACON.security]] },
  wardriver: { text: "War driver berkendara di sekitar target, mendengarkan beacon.", facts: s => { const p = M.lapPoint(at(s, 'jam')); return [['beacon', M.heard(p) ? 'heard' : "tidak terdengar"], ["porsi putaran yang terdengar", `${Math.round(M.HEARD_FRAC * 100)}%`]]; } },
  hops: { text: "Jalur lalu lintasmu ke sebuah situs web: titik akses kafe, penyedia layanan, server VPN.", facts: () => M.VPN_HOPS.map(([, n], i) => [`${i + 1}`, n]) },
  tunnel: { text: "VPN mengenkripsi semua lalu lintas sampai ke sistem operator VPN.", facts: () => [["terenkripsi hingga melewati", "kafe, penyedia layanan"], ["terbaca di", "server VPN"]] },
  vpnpk: { text: "Lalu lintasmu: tersegel di dalam terowongan, terbaca setelah server VPN, termasuk oleh penyedia VPN.", facts: () => [] },
  posts: { text: "Unggahan video publik: sampel suara yang dapat dikumpulkan siapa saja (hipotetis).", facts: () => [...M.SAMPLE_S.map((v, i) => [`post ${i + 1}`, `${v} s`]), ['total', `${M.VOICE_S} s`]] },
  voicetool: { text: "Alat berbasis AI yang membuat salinan digital suara dari sampel.", facts: () => [] },
  fakecall: { text: "Suara hasil kloning menelepon seorang kerabat dan meminta uang.", facts: () => [["terdengar seperti", "persis seperti target"]] },
  relative: { text: "Kerabat mendengar suara yang dikenalnya, sehingga suara itu tidak membuktikan apa pun.", facts: () => [] },
  secret: { text: "Rahasia bersama: kata atau frasa yang hanya diketahui mereka berdua, ditanyakan dalam panggilan berisiko tinggi.", facts: () => [["kloningnya mengetahuinya", 'no']] },
  llm: { text: "Large language model: dilatih dengan kumpulan data besar, dan pada sebagian alat juga dengan prompt pengguna.", facts: s => [['step', M.LLM_STEPS[M.llmAt(at(s, 'llm')).k]]] },
  webpages: { text: "Halaman web yang dapat menjadi data pelatihan. Salah satunya ditanami informasi palsu.", facts: () => [['planted', M.FALSE_FACT]] },
  prompt: { text: "Prompt pengguna yang berisi data pribadi, yang disimpan sebagian alat untuk pelatihan.", facts: () => [['typed', M.PROMPT_SECRET]] },
  llmadv: { text: "Penyerang menyusun prompt untuk menarik kembali informasi sensitif.", facts: () => [] },
  phish: { text: "Phishing yang ditulis LLM: lancar dalam bahasa apa pun, sehingga kalimat yang janggal tidak lagi mengungkapnya.", facts: () => M.LANGS.map(([l, t]) => [l, t]) },
  aitool: { text: "Alat berbasis AI yang meninjau aturan firewall, kontrol akses, kode, dan aturan deteksi.", facts: () => [['recommendations', M.RECS.length]] },
  reviewer: { text: "Orang yang berpengetahuan memeriksa setiap rekomendasi sebelum dipakai.", facts: s => { const r = M.RECS[M.reviewAt(at(s, 'review')).k]; return [['reviewer', r.who], ['decision', r.ok ? 'approved' : 'rejected']]; } },
  production: { text: "Sistem yang berjalan: hanya perubahan yang telah ditinjau dan disetujui yang sampai ke sana.", facts: () => [['applied', `${M.APPLIED} of ${M.RECS.length}`]] },
  rec: { text: "Satu rekomendasi dalam perjalanan.", facts: s => { const r = M.RECS[M.reviewAt(at(s, 'review')).k]; return [[r.kind, r.text]]; } },
  events: { text: "Kejadian yang dicatat jaringan: login, koneksi, pembacaan berkas (angka hipotetis).", facts: () => [["satu hari", n0(M.EVENTS)], ["giliran analis untuk membaca semuanya", n0(M.DAYS_ALL)]] },
  sorter: { text: "Alat berbasis AI yang dilatih memilah dengan cepat kejadian yang kemungkinan berbahaya dari yang tidak berbahaya.", facts: () => [['flagged', `${(M.FLAG_RATE * 100).toFixed(2)}%`], ["peringatan per hari", n0(M.FLAGGED)]] },
  alerts: { text: "Kejadian yang dipilah sebagai kemungkinan berbahaya, diteruskan sebagai peringatan.", facts: () => [["satu hari", n0(M.FLAGGED)]] },
  analyst: { text: "Analis keamanan: dapat memeriksa beberapa ratus kejadian per giliran, bukan jutaan.", facts: () => [["per giliran", M.PER_SHIFT]] },
  response: { text: "Tindakan korektif yang dilakukan alat sendiri untuk satu jenis aktivitas: memblokir sumbernya.", facts: () => [['blocked', M.BLOCKED_IP]] },
};
