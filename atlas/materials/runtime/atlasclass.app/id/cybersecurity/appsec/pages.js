// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number, query result, path, permission string, digest and log line comes from model.js. Every
// person, organization, file, address and log is hypothetical.
import * as M from './model.js';
import { ST } from './world.js';

const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const pre = (lines, { r = [], b = [] } = {}) => `<pre class="code">${lines.map((l, i) => r.includes(i) ? `<span class="r">${esc(l)}</span>` : b.includes(i) ? `<span class="b">${esc(l)}</span>` : esc(l)).join('\n')}</pre>`;
const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const c = s => `<code>${esc(s)}</code>`;
const list = a => a.length < 2 ? a.join('') : `${a.slice(0, -1).join(', ')} and ${a[a.length - 1]}`;
const n0 = v => v.toLocaleString('en-US');
const rowsN = n => (n === 1 ? "1 baris" : `${n} rows`);
const Q_OK = M.query(M.SQL_OK), Q_BAD = M.query(M.SQL_BAD);
const own = M.reach(false).filter(Boolean).length;
const hours = `${M.clock(M.HOURS[0])}–${M.clock(M.HOURS[1])}`;
const reqRow = ([p, o], j) => [M.clock(M.REQ_HOUR(j)), M.PEOPLE[p][0], M.PEOPLE[p][1], M.OBJECTS[o][0], M.REQ_OUT[j] ? `ditolak oleh ${M.REQ_OUT[j]}` : 'allowed'];
const blpRow = ([op, o]) => [`${op} ${M.LEVELS[o]}`, M.blp(op, M.SUBJ, o) ? 'allowed' : op === 'read' ? "ditolak: tidak boleh membaca ke atas" : "ditolak: tidak boleh menulis ke bawah"];
const numRows = M.NUM_SEQ.map(s => [c(`chmod ${s} test`), c(M.rwx(M.fromOctal(s))), ['owner', 'group', 'other'].map((w, i) => `${w} ${M.rwx(M.fromOctal(s)).slice(3 * i, 3 * i + 3)}`).join(', ')]);
const symRows = M.SYM_SEQ.map((cmd, i) => [c(`chmod ${cmd} ${M.PFILE.name}`), c(M.rwx(i ? M.SYM_MODES[i - 1] : M.SYM_START)), c(M.rwx(M.SYM_MODES[i])), M.octal(M.SYM_MODES[i])]);
const keyRows = [1, 2, 3, 8].map(n => [n, n0(M.keyspace(n)), n0(M.avgGuess(n))]);
const flagged = M.LOG.map((r, i) => [i + 1, M.LOG_TAGS[i]]).filter(r => r[1]);

export const PAGES = [
  {
    kicker: "Bab 5", title: "Mengamankan aplikasi dan data", sub: "serangan terhadap data, kontrol akses, kriptografi, dan deteksi",
    body: `
      <p class="lede">Formulir login meminta sebuah nama. Jika aplikasi menempelkan apa pun yang diketik langsung ke kueri basis data, yang diketik itu bisa <b>menjadi bagian dari kueri</b>.</p>
      <p>Pada figur (aplikasi hipotetis dengan tabel users berisi ${M.USERS.length} baris), mengetik “${esc(M.SQL_OK)}” membentuk kueri</p>
      ${pre([Q_OK], { b: [0] })}
      <p>dan mengembalikan ${rowsN(M.SQL_ROWS_OK.length)}. Mengetik ${c(M.SQL_BAD)} membentuk</p>
      ${pre([Q_BAD], { r: [0] })}
      <p>Tanda kutip menutup nama lebih awal, ${c("OR '1'='1'")} bernilai benar untuk setiap baris, dan ${c(';--')} mengakhiri pernyataan lalu menjadikan sisanya komentar. Basis data mengembalikan semua ${M.SQL_ROWS_BAD.length} baris.</p>
      <p>Bab ini adalah Unit 5 AP Cybersecurity, <b>Securing Applications and Data</b> (sekitar 30 jam pelajaran): bagaimana penyerang menyerang aplikasi dan data (5.1), kontrol manajerial dan kontrol akses (5.2), melindungi data tersimpan dengan kriptografi simetris (5.3), kriptografi asimetris (5.4), melindungi aplikasi (5.5), dan mendeteksi serangan terhadap data dan aplikasi lewat log (5.6).</p>
      <p>Ujian dibobot berdasarkan keterampilan, bukan unit: Analyze Risk, Mitigate Risk, dan Detect Attacks, masing-masing 25–40%. Soal free-response-nya ditutup dengan permintaan menemukan serangan aplikasi dalam log web server, beserta baris-baris yang menunjukkannya.</p>`,
    cam: { target: [ST.sqli - 0.6, 2.6, 0], az: -4, el: 12, dist: 50 }, lit: 'query', look: {}, scene: 'sqli',
    fig: "Satu kolom masukan, dua kueri",
  },
  {
    kicker: '5.1', title: "Berkas, akun, dan akses yang lemah", sub: "apa yang bisa dijangkau penyerang",
    body: `
      <p class="lede">Mencuri, mengubah, atau menolak akses ke data sering menjadi tujuan akhir penyerang. Tiga kelemahan membuka jalannya.</p>
      <p><b>Berkas tanpa enkripsi.</b> Penyerang dapat membaca berkas tanpa enkripsi mana pun jika ia punya akses ke perangkat atau drive tempat berkas itu tersimpan.</p>
      <p><b>Pengguna dengan hak administratif.</b> Komputer memiliki pengguna standar dan pengguna administratif. Pengguna administratif dapat mengatur pengaturan sistem dan biasanya dapat mengakses berkas atau aplikasi apa pun. Jika pengguna biasa diberi hak administratif dan penyerang meretas akun pengguna itu, penyerang memperoleh hak istimewa yang lebih tinggi pada sistem.</p>
      <p>Figur (hipotetis) menunjukkan satu akun, sam, yang diretas dua kali. Sebagai pengguna standar, akun itu menjangkau ${own} berkas milik sam sendiri. Sebagai administrator, akun curian yang sama menjangkau semua ${M.FILES.length}, termasuk gaji di bagian HR dan pengaturan sistem.</p>
      <p><b>Pengaturan kontrol akses yang lemah.</b> Ketika kontrol akses dikonfigurasi dengan lemah, banyak pengguna dapat melihat, dan kadang mengubah, berkas yang tidak mereka perlukan. Penyerang memanfaatkan hal ini untuk mencuri atau menghancurkan berkas atau mengganggu sebuah aplikasi.</p>`,
    cam: { target: [ST.files + 0.4, 1.2, 0], az: -4, el: 16, dist: 54 }, lit: 'acct', look: {}, scene: 'files',
    fig: "Akun standar dan akun administratif",
  },
  {
    kicker: '5.1', title: "Masukan, validasi, dan SQL injection", sub: "ketika karakter yang diketik mengubah sebuah program",
    body: `
      <p class="lede">Aplikasi adalah program yang menjalankan instruksi di komputer: aplikasi adalah <b>data yang dapat dieksekusi</b>. Sebagian berjalan secara lokal di komputer pengguna; yang lain, seperti aplikasi web, berjalan di server dan diakses melalui jaringan.</p>
      <p>Banyak aplikasi menerima masukan lewat kolom isian terbuka tempat pengguna dapat mengetik karakter apa pun. Pengembang harus memeriksa bahwa masukan sesuai dengan yang diharapkan (angka ketika diminta jumlah barang) dan menolak apa pun di luar parameter yang diharapkan. Memeriksa masukan sebelum memprosesnya disebut <b>validasi data</b>. Aplikasi yang melewatkannya rentan terhadap <b>serangan tipe injeksi</b>: untaian karakter tak terduga yang diketik ke dalam kolom untuk mengubah perilaku program.</p>
      <p><b>Structured query language (SQL)</b> meminta informasi dari basis data dan mengubahnya. Aplikasi yang menyusun kuerinya dari masukan yang tidak divalidasi atau tidak disanitasi rentan terhadap <b>SQL injection</b>: perintah SQL dan karakter kontrol yang ditaruh di kolom masukan.</p>
      <p>Hasilnya bisa berupa pelanggaran <b>kerahasiaan</b>, yaitu aplikasi mengembalikan lebih banyak dari semestinya (${M.SQL_ROWS_BAD.length} baris pada figur, padahal yang dimaksud ${M.SQL_ROWS_OK.length}), atau pelanggaran <b>integritas</b>, yaitu data di basis data diubah atau dihapus.</p>
      <p>Tanda-tanda yang khas, di kolom isian atau di log, adalah tanda kutip, kondisi yang selalu benar seperti ${c("OR 1=1")}, tanda hubung ganda ${c('--')}, dan kata kontrol SQL seperti WHERE, FROM, dan IN.</p>`,
    cam: { target: [ST.sqli + 2.2, 2.4, 0], az: -10, el: 16, dist: 40 }, lit: 'users', look: {}, scene: 'sqli',
    fig: "Setiap baris dikembalikan",
  },
  {
    kicker: '5.1', title: "Cross site scripting", sub: "skrip yang berjalan di browser orang lain",
    body: `
      <p class="lede">Situs web ditulis dalam HTML, dan banyak yang memakai JavaScript untuk konten dinamis. JavaScript berjalan <b>di browser pengunjung</b>, tempat ia dapat menjangkau data sensitif yang tersimpan di sana: nama pengguna, kata sandi, kunci kriptografi.</p>
      <p>Serangan <b>cross site scripting (XSS)</b> menyuntikkan kode berbahaya ke sebuah situs web, lalu browser pengguna menjalankannya. Figur (situs dan pengunjung hipotetis) menunjukkan kedua jenisnya, dengan pengganti yang tidak berbahaya ${c(M.XSS.script)}:</p>
      <p><b>Reflected (Tipe I).</b> Kode disematkan dalam sebuah tautan. Pengunjung mengkliknya, situs memantulkan kode itu kembali di halamannya, dan browser pengunjung itu saja yang menjalankannya: ${M.XSS_VICTIMS.reflected} korban per klik.</p>
      <p><b>Stored (Tipe II).</b> Kode dimasukkan ke situs itu sendiri, lewat kolom komentar, kiriman forum, atau log pengunjung. Setiap pengguna yang membuka halaman itu menjalankannya: semua ${M.XSS_VICTIMS.stored} pengunjung pada figur.</p>
      <p>Bagaimanapun caranya, situs gagal memvalidasi apa yang diterimanya. Pada masukan atau log, indikatornya adalah tag yang mencurigakan, terutama ${c('<script>…</script>')}.</p>`,
    cam: { target: [ST.xss - 1.0, 2.0, 0], az: -6, el: 22, dist: 50 }, lit: 'visitors', look: {}, scene: 'xss',
    fig: "Dipantulkan lewat tautan, tersimpan dalam komentar",
  },
  {
    kicker: '5.1', title: "Buffer overflow", sub: "masukan lebih banyak daripada memori yang disediakan untuknya",
    body: `
      <p class="lede">Ketika aplikasi menerima masukan, ia menuliskannya ke <b>buffer</b>: bagian memori tertentu dengan ukuran tetap.</p>
      <p>Pada figur, buffer menampung ${M.BUF.size} byte. “${M.BUF.ok}” (${M.BUF.ok.length} byte) muat. Masukan ${M.BUF.bad.length} byte tidak muat: ${M.BUF.over} byte terakhir <b>meluap ke memori di sebelahnya</b> dan menimpa apa pun yang disimpan program di sana.</p>
      <p><b>Serangan buffer overflow</b> sengaja memasukkan data ke memori lebih banyak daripada yang dialokasikan. Serangan ini dapat membuat sistem mogok, atau membuatnya menjalankan kode di luar cakupan kebijakan keamanan program, sehingga penyerang dapat mengakses, mengubah, atau menghapus berkas.</p>
      <p>Pertahanannya adalah memeriksa panjang masukan sebelum menuliskannya (pemeriksaan batas): ${M.BUF.bad.length} &gt; ${M.BUF.size}, sehingga masukan ditolak.</p>
      <p>Pada aplikasi web, upaya overflow tampak sebagai kolom yang panjangnya tidak wajar: URL, cookie, query string, atau seluruh permintaan. Pada log di halaman terakhir figur, satu permintaan membawa nama pengguna sepanjang ${n0(M.LONG)} byte.</p>`,
    cam: { target: [ST.buf + 0.6, 1.4, 0], az: -4, el: 12, dist: 42 }, lit: 'adjacent', look: {}, scene: 'buf',
    fig: "Dua belas byte ke dalam delapan",
  },
  {
    kicker: '5.1', title: "Directory traversal", sub: "path yang naik keluar dari folder web",
    body: `
      <p class="lede">Berkas yang menjalankan aplikasi web disimpan di direktori pada sebuah server. Browser memintanya dengan <b>permintaan GET</b> HTTP, yang mengakses sebuah berkas di suatu tempat dalam sistem berkas server.</p>
      <p>Contoh dari CED: sebuah server menyimpan gambar situs di ${c(M.BASE + '/')}. Penyerang mengubah permintaan gambar menjadi ${c(M.REQ_BAD)}.</p>
      ${pre([M.GET(M.REQ_OK), M.GET(M.REQ_BAD)], { b: [0], r: [1] })}
      <p>Setiap ${c('..')} naik satu direktori. Dari ${c(M.BASE)}, ${M.UPS} di antaranya naik ke ${M.WALK_BAD.slice(1, M.UPS + 1).map(c).join(' → ')}, yaitu root; dari sana path turun ke ${c(M.WALK_BAD.at(-1))}, berkas yang mendaftar setiap nama pengguna yang berwenang pada perangkat.</p>
      <p>Pada <b>serangan directory traversal</b>, penyerang mengubah URL dan permintaan GET untuk menjangkau data sensitif di sistem berkas server. Indikatornya di log server adalah path dengan urutan ${c('../')}. Pertahanannya adalah validasi: tentukan di mana path itu sebenarnya berakhir (${c(M.WALK_BAD.at(-1))}) dan tolak apa pun di luar web root, serta jalankan server web dengan akses sesedikit yang diperlukannya.</p>`,
    cam: { target: [ST.trav - 0.6, 4.0, 0], az: -4, el: 6, dist: 42 }, lit: 'req', look: {}, scene: 'trav',
    fig: "Naik tiga direktori, turun ke passwd",
  },
  {
    kicker: '5.1', title: "Risiko terhadap data", sub: "kerahasiaan, integritas, ketersediaan",
    body: `
      <p class="lede">Risiko keamanan data dapat membahayakan setiap bagian segitiga CIA.</p>
      <p><b>Kerahasiaan</b>, ketika orang yang tidak berwenang dapat mengakses data sensitif; <b>integritas</b>, ketika data dapat dimanipulasi atau diubah dari keadaan semestinya; <b>ketersediaan</b>, ketika data dapat dihancurkan atau dienkripsi sehingga orang lain tidak dapat mengaksesnya. Tiga berkas hipotetis pada figur masing-masing mengalami satu di antaranya.</p>
      <p>Setinggi apa risikonya bergantung pada seberapa sensitif datanya dan seberapa mungkin eksploitasinya terjadi. Contoh dari CED:</p>
      ${tbl(['risk', 'example', 'why'], M.RISKS.map(r => [r[0], r[1], r[2]]))}
      <p>Risiko tinggi sering melibatkan data yang sangat sensitif, seperti data yang diatur undang-undang atau regulasi, yang terpapar lewat eksploitasi yang sangat mungkin terjadi. Risiko sedang melibatkan data sensitif tanpa enkripsi yang cukup kuat atau kontrol akses yang cukup ketat. Risiko rendah melibatkan informasi yang kurang sensitif dengan kunci pendek atau kontrol akses yang longgar.</p>`,
    cam: { target: [ST.cia, 1.2, 0], az: -4, el: 14, dist: 44 }, lit: 'integ', look: {}, scene: 'cia',
    fig: "Dibaca, diubah, dikunci",
  },
  {
    kicker: '5.2', title: "Data saat disimpan, dikirim, dan digunakan", sub: "keadaan data menentukan perlindungannya",
    body: `
      <p class="lede">Organisasi menerapkan kontrol keamanan berdasarkan jenis data yang mereka kumpulkan, simpan, proses, dan kirim, serta <b>keadaan</b> data tersebut.</p>
      <p><b>Data saat disimpan (at rest)</b> berada di sebuah drive. Lindungi drive fisiknya dari kerusakan atau pencurian; enkripsi data agar pencuri tidak bisa langsung membacanya.</p>
      <p><b>Data dalam pengiriman (in transit)</b> sedang dikirim dari satu perangkat ke perangkat lain. Pada media fisik seperti kabel, lindungi medianya; enkripsi data agar siapa pun yang mencegatnya tidak bisa langsung membacanya.</p>
      <p><b>Data yang sedang digunakan (in use)</b> sedang diproses oleh perangkat lunak atau orang. Kontrol akses membatasi siapa atau apa yang dapat menggunakan data dengan cara berbeda (melihat atau mengubah). Data <b>harus tidak terenkripsi agar dapat digunakan</b>, itulah sebabnya pada figur gemboknya terlepas di laptop dan kontrol akses mengambil alih.</p>`,
    cam: { target: [ST.states + 0.2, 0.8, 0], az: -4, el: 20, dist: 46 }, lit: 'transit', look: {}, scene: 'states',
    fig: "Satu berkas dalam tiga keadaan",
  },
  {
    kicker: '5.2', title: "Data teregulasi dan kontrol manajerial", sub: "PII, PHI, PCI; kebijakan kriptografi dan aplikasi web",
    body: `
      <p class="lede">Organisasi mengategorikan data berdasarkan kepekaannya dan memberi keamanan lebih pada data yang lebih sensitif. Undang-undang dan regulasi mewajibkan sebagian data disimpan, dikirim, dan ditangani menurut aturan tertentu.</p>
      ${tbl(['kind', 'includes', 'rule'], [
        ["<b>PII</b>, informasi yang dapat mengidentifikasi pribadi", "nama, tanda tangan, nomor telepon, alamat, data biometrik, nomor Social Security, tanggal lahir, alamat email", "Privacy Act of 1974; COPPA (1998) untuk anak di bawah 13 tahun"],
        ["<b>PHI</b>, informasi kesehatan yang dilindungi", "hasil tes, catatan perawatan, catatan rumah sakit, catatan kunjungan dokter, catatan pembayaran penyedia layanan kesehatan", "HIPAA (1996)"],
        ["<b>PCI</b>, informasi kartu pembayaran", "nama, nomor akun, tanggal kedaluwarsa, alamat, kode CVV", 'PCI-DSS']])}
      <p>Figur memilah ${M.FIELDS.length} bidang dari satu rekaman hipotetis. Organisasi yang mengumpulkan data teregulasi memberinya <b>label</b> dan memiliki kebijakan yang memenuhi aturan penyimpanan, pengiriman, dan penanganannya.</p>
      <p>Dua kontrol manajerial berlaku di sini. <b>Kebijakan kriptografi</b> menetapkan enkripsi yang dapat diterima: algoritma yang disetujui untuk kegunaan tertentu, panjang kunci minimum atau maksimum, dan persyaratan pembuatan serta penyimpanan kunci. <b>Kebijakan keamanan aplikasi web</b> menetapkan kapan sebuah aplikasi mendapat penilaian keamanan, tenggat perbaikan kerentanan menurut tingkat risikonya, dan cara penilaian dilakukan (alat atau kerangka kerja tertentu).</p>`,
    cam: { target: [ST.labels + 1.0, 2.2, 0], az: -4, el: 12, dist: 50 }, lit: 'recordbox', look: {}, scene: 'labels',
    fig: "Satu rekaman, tiga jenis data teregulasi",
  },
  {
    kicker: '5.2', title: "Model kontrol akses", sub: "RBAC, RuBAC, DAC, dan hak akses minimum",
    body: `
      <p class="lede">Kontrol akses menentukan pengguna atau aplikasi mana (<b>subjek</b>) yang dapat mengakses, mengubah, menambah, atau menghapus (<b>operasi</b>) berkas atau aplikasi mana (<b>objek</b>). Model kontrol akses menjelaskan bagaimana hal itu diputuskan.</p>
      <p><b>Role-based access control (RBAC)</b> memberi setiap subjek sebuah peran dan menetapkan peran mana yang punya akses apa ke objek mana: hanya akuntan yang memakai perangkat lunak penggajian.</p>
      <p><b>Rule-based access control (RuBAC)</b> memeriksa sekumpulan aturan dan mengizinkan atau menolak akses berdasarkan aturan itu. Biasanya model ini ditumpuk di atas model lain. Pada figur (hipotetis), sebuah aturan menutup perangkat lunak penggajian di luar ${hours} waktu setempat, bahkan bagi akuntan:</p>
      ${tbl(['time', 'subject', 'role', 'object', 'result'], M.REQS.map(reqRow))}
      <p><b>Discretionary access control (DAC)</b> memungkinkan subjek mengatur akses subjek lain ke objek yang dimilikinya; administrator (super user) dapat menimpanya. Contoh dari CED: Bob membuat sebuah berkas, mengizinkan Alice mengeditnya, mengizinkan Frank hanya melihatnya, dan menolak semua orang lain.</p>
      <p>Apa pun modelnya, berlaku <b>prinsip hak akses minimum (least privilege)</b>: beri setiap entitas akses tepat sebanyak yang ia perlukan untuk menjalankan fungsinya, dan tidak lebih.</p>`,
    cam: { target: [ST.models - 0.6, 1.4, 0], az: -4, el: 34, dist: 50 }, lit: 'rubac', look: {}, scene: 'models',
    fig: "Pemeriksaan peran, lalu aturan",
  },
  {
    kicker: '5.2', title: "Mandatory access control", sub: "Bell-LaPadula: tulis ke atas, baca ke bawah",
    body: `
      <p class="lede"><b>Mandatory access control (MAC)</b> mengikuti aturan ketat tentang apa yang boleh dilakukan setiap tingkat subjek terhadap objek di atas, setara, dan di bawah tingkatnya. Seorang administrator eksternal menetapkan tingkat-tingkat itu.</p>
      <p><b>Model Bell-LaPadula</b> adalah model MAC yang sering dipakai pemerintah dan militer. Dua propertinya:</p>
      <p><b>Simple Security Property</b>: subjek tidak boleh membaca objek di atas tingkatnya. <b>* (Star) Security Property</b>: subjek tidak boleh menulis ke objek di bawah tingkatnya. Bersama-sama: <b>tulis ke atas, baca ke bawah</b> (write up, read down, WURD).</p>
      <p>Subjek pada figur memiliki izin hingga ${M.LEVELS[M.SUBJ]}:</p>
      ${tbl(['operation', 'result'], M.BLP_OPS.map(blpRow))}
      <p>Membaca ke bawah tidak dapat membocorkan apa pun di atas izin subjek; menulis ke atas tidak dapat menyalin rahasia ke tempat yang akan dibaca subjek berizin lebih rendah.</p>`,
    cam: { target: [ST.blp + 0.4, 3.0, 0], az: -6, el: 8, dist: 40 }, lit: 'op', look: {}, scene: 'blp',
    fig: "Baca ke bawah, tulis ke atas",
  },
  {
    kicker: '5.2', title: "Izin Linux: ls -l dan chmod", sub: "sembilan bit, tiga digit",
    body: `
      <p class="lede"><b>Otorisasi</b> adalah pemberian jenis akses tertentu kepada sebuah entitas atas suatu sumber daya. Di Linux, setiap berkas memiliki tiga jenis akses, selalu dalam urutan ini: <b>r</b>ead (melihat isi), <b>w</b>rite (membuat perubahan), e<b>x</b>ecute (menjalankan program). Tanda ${c('-')} menandai akses yang tidak ada: hanya baca dan eksekusi ditulis ${c('r-x')}.</p>
      <p>Ketiganya ditetapkan untuk tiga entitas, selalu dalam urutan ini: <b>pemilik (owner)</b> berkas, <b>grup</b>-nya, dan semua pengguna <b>lain (other)</b>, ditulis tanpa spasi, seperti ${c('rwxrwxrwx')}. ${c("ls -l")} menampilkannya; tanda ${c('+')} di akhir berarti ada izin lain yang ditetapkan, yang dapat dilihat dengan ${c('getfacl')}.</p>
      <p>${c('chmod')} mengubahnya. Pada <b>metode numerik</b>, ${c("chmod ### filename")}, setiap digit (pemilik, grup, lainnya) menjumlahkan 4 untuk baca, 2 untuk tulis, dan 1 untuk eksekusi; 0 berarti tidak ada. Jadi 3 adalah tulis dan eksekusi, 5 baca dan eksekusi, 6 baca dan tulis, 7 ketiganya.</p>
      ${tbl(['command', "ls -l menampilkan", 'meaning'], numRows)}
      <p>Figur menjalankan perintah ini pada sebuah berkas hipotetis ${c(M.PFILE.name)}: setiap bit yang berubah menyala merah.</p>`,
    cam: { target: [ST.perms, 2.8, 0], az: -4, el: 8, dist: 34 }, lit: 'bits9', look: { sym: 0 }, scene: 'perms',
    fig: "chmod dengan angka",
  },
  {
    kicker: '5.2', title: "chmod, metode simbolik", sub: "tambah atau hapus satu izin sekali waktu",
    body: `
      <p class="lede"><b>Metode simbolik</b> adalah ${c("chmod entity+permission filename")} (atau ${c('-')} untuk menghapus).</p>
      <p>Entitas: ${c('u')} pemilik pengguna, ${c('g')} grup, ${c('o')} lainnya, ${c('a')} semuanya. Izin: ${c('r')}, ${c('w')}, ${c('x')}. Entitas dan izin digabung dalam satu perintah: ${c("chmod ug+rx testfile")} menambahkan baca dan eksekusi untuk pemilik dan grup.</p>
      <p>Figur memulai ${c(M.PFILE.name)} pada ${c(M.rwx(M.SYM_START))} (${M.octal(M.SYM_START)}) dan menjalankan:</p>
      ${tbl(['command', 'before', 'after', 'octal'], symRows)}
      <p>Tanda + hanya menambah dan tanda − hanya menghapus, sehingga bit yang sudah diatur (atau sudah kosong) tetap seperti semula.</p>
      <p>Pemeriksaan izin untuk hak akses minimum: ${c(M.rwx(M.fromOctal('777')))} (777) membuat setiap pengguna di sistem dapat mengubah dan menjalankan berkas, dan hampir tidak pernah dibutuhkan oleh sebuah berkas.</p>`,
    cam: { target: [ST.perms, 2.8, 0], az: 4, el: 8, dist: 34 }, lit: 'term', look: { sym: 1 }, scene: 'perms',
    fig: "chmod dengan simbol",
  },
  {
    kicker: '5.3', title: "Enkripsi simetris dan AES", sub: "satu kunci mengunci dan membuka",
    body: `
      <p class="lede">Tujuan kriptografi adalah menyembunyikan informasi. Algoritma enkripsi menggabungkan informasi, yaitu <b>plaintext</b>, dengan <b>kunci</b> yang telah ditentukan untuk menghasilkan <b>ciphertext</b>; dekripsi membalikkannya.</p>
      <p>Jumlah kunci yang mungkin disebut <b>keyspace</b>: makin besar, makin lama penyerang menemukan kunci yang tepat dengan menebak. Algoritma <b>simetris</b> memakai kunci yang sama untuk enkripsi dan dekripsi; algoritma <b>asimetris</b> memakai dua kunci berbeda.</p>
      <p>Enkripsi <b>blok</b> menangani potongan berukuran tetap dan menghasilkan satu blok keluaran untuk setiap blok masukan; enkripsi <b>stream</b> menangani masukan secara kontinu, satu elemen setiap kali.</p>
      <p>Algoritma simetris yang paling umum adalah <b>Advanced Encryption Standard (AES)</b>, dipakai untuk Wi-Fi, penjelajahan web, enkripsi disk, dan pada prosesor. AES adalah block cipher dengan blok ${M.AES.bits} bit (${M.AES.block} byte) dan kunci ${list(M.AES.keys.map(String))} bit: kunci yang lebih panjang lebih aman tetapi lebih lambat. Pesan ${M.AES.len} byte pada figur (hipotetis) memenuhi ${M.AES.blocks} blok, dengan blok terakhir diberi padding.</p>
      <p>Enkripsi dapat dilakukan di command line, dengan perangkat lunak seperti AES Crypt, atau dengan alat web. Dengan OpenSSL (kunci diturunkan dari kata sandi yang diberikan):</p>
      ${pre([M.OSSL_ENC, M.OSSL_DEC])}`,
    cam: { target: [ST.aes, 2.0, 0], az: -4, el: 10, dist: 46 }, lit: 'aeskey', look: {}, scene: 'aes',
    fig: "Tiga blok, satu kunci",
  },
  {
    kicker: '5.4', title: "Enkripsi asimetris", sub: "kunci publik dan kunci privat",
    body: `
      <p class="lede">Enkripsi asimetris memungkinkan orang berkomunikasi dengan aman <b>tanpa menyepakati kunci rahasia bersama lebih dulu</b>.</p>
      <p>Setiap entitas yang akan menerima data lebih dulu membuat <b>pasangan kunci</b>: untaian biner dengan panjang yang sama, dibuat bersamaan, masing-masing merupakan invers matematis dari yang lain. Kunci mana pun dapat mengenkripsi, tetapi hanya kunci pasangannya yang dapat mendekripsi.</p>
      <p>Satu kunci adalah <b>kunci publik</b>, yang diumumkan agar siapa saja dapat melihat dan memakainya. Kunci lainnya, <b>kunci privat</b>, harus disimpan dengan aman. Jika kunci itu terbuka, dibagikan, dicuri, rusak, atau diretas, pasangan kunci harus dihapus dan yang baru dibuat: keamanannya bertumpu pada kunci privat.</p>
      <p>Untuk mengirim informasi dengan aman, pengirim mengenkripsi dengan <b>kunci publik penerima</b>. Hanya penerima, yang memegang kunci privat pasangannya, yang dapat mendekripsinya. Pada figur, penyadap juga memiliki kunci publik, dan itu tidak membantunya.</p>
      <p>Algoritma asimetris yang umum adalah <b>RSA</b> dan <b>elliptic curve cryptography (ECC)</b>, yang dipakai antara lain pada tanda tangan digital dan sertifikat digital. Dengan OpenSSL: buat pasangan RSA 2048 bit, ambil kunci publiknya, enkripsi dengannya, dan dekripsi dengan kunci privat:</p>
      ${pre(M.OSSL_RSA)}`,
    cam: { target: [ST.pair + 0.6, 1.8, 0.8], az: -4, el: 18, dist: 54 }, lit: 'privkey', look: {}, scene: 'pair',
    fig: "Dikunci dengan kunci publik, dibuka dengan kunci privat",
  },
  {
    kicker: '5.4', title: "Panjang kunci", sub: "setiap bit melipatduakan keyspace",
    body: `
      <p class="lede">Kunci yang lebih panjang memberi keyspace yang lebih besar. Kunci <i>n</i> bit memiliki keyspace 2<sup><i>n</i></sup>.</p>
      <p>Penyerang yang menebak secara acak menemukan kunci, rata-rata, setelah 2<sup><i>n</i></sup>/2 = 2<sup><i>n</i>−1</sup> tebakan: setengah keyspace. Pada figur, setiap kubus adalah satu kunci yang mungkin; setiap bit tambahan melipatduakan blok, dan pencarian (biru) mencapai kunci yang benar (merah) di tengah jalan.</p>
      ${tbl(["bit <i>n</i>", "kunci 2<sup><i>n</i></sup>", "rata-rata tebakan 2<sup><i>n</i>−1</sup>"], keyRows)}
      <p>Untuk AES, 2<sup>${M.AES.keys[0]}</sup> ≈ ${M.sci(M.keyspace(M.AES.keys[0]))} dan 2<sup>${M.AES.keys[2]}</sup> ≈ ${M.sci(M.keyspace(M.AES.keys[2]))}.</p>
      <p>Kunci yang lebih panjang lebih aman tetapi membutuhkan lebih banyak waktu untuk enkripsi dan dekripsi. Komputer terus makin cepat menebak, sehingga panjang kunci yang direkomendasikan dinaikkan dari waktu ke waktu.</p>
      <p>Panjang kunci hanya dapat dibandingkan <b>dalam satu algoritma</b>: kunci AES 256 bit lebih aman daripada kunci AES 128 bit, kunci RSA 4096 bit lebih aman daripada kunci RSA 2048 bit, tetapi kunci RSA dan kunci AES tidak dapat dibandingkan dari panjangnya.</p>`,
    cam: { target: [ST.keys + 1.4, 2.6, 0], az: -8, el: 18, dist: 40 }, lit: 'space', look: {}, scene: 'keys',
    fig: "Sebuah keyspace yang berlipat dua",
  },
  {
    kicker: '5.5', title: "Aman sejak desain; menyanitasi masukan", sub: "membangun keamanan sejak awal, dan membersihkan apa yang diketik pengguna",
    body: `
      <p class="lede"><b>Secure by design</b> adalah inisiatif yang meminta perusahaan membangun keamanan ke dalam setiap tahap pengembangan produk, termasuk desain: keamanan sebagai prinsip desain, bukan sekadar fitur teknis.</p>
      <p>Tiga prinsipnya: perusahaan harus <b>bertanggung jawab atas hasil keamanan pelanggan</b>, membangun produk yang memenuhi kebutuhan keamanan pelanggan; <b>menganut transparansi dan akuntabilitas radikal</b>, membagikan kabar dan pembaruan keamanan dengan cepat; dan <b>membangun struktur organisasi dan kepemimpinan</b> yang mengutamakan keamanan.</p>
      <p>Ini mencakup <b>secure by default</b>: fitur keamanan aktif sejak awal, sehingga perangkat lunak dan perangkat aman dipakai tanpa pengguna perlu mengaktifkan apa pun.</p>
      <p>Ketika aplikasi memproses masukan, biasanya ia membungkusnya dengan <b>karakter kontrol</b> khusus: tanda kutip tunggal, tanda kutip ganda, dan titik koma. Program harus melewatkan masukan melalui fungsi yang memeriksa bahwa masukan memenuhi kriteria yang diharapkan dan tidak mengandung karakter kontrol. Fungsi itu dapat <b>menyanitasi</b> masukan dengan membuang karakter yang berpotensi berbahaya, atau memberi pengguna pesan galat dan meminta masukan lain. Ini melindungi dari SQL injection, XSS, dan directory traversal.</p>
      ${tbl(['typed', "setelah disanitasi", 'result'], M.SAN_IN.map((s, k) => [c(s), c(M.SAN_OUT[k]), k === 2 ? "tampil sebagai teks, bukan skrip" : rowsN(M.SAN_ROWS[k])]))}`,
    cam: { target: [ST.san - 0.6, 1.8, 0.4], az: -4, el: 14, dist: 44 }, lit: 'sanitizer', look: {}, scene: 'san',
    fig: "Karakter kontrol dibuang",
  },
  {
    kicker: '5.6', title: "Mendeteksi serangan terhadap data", sub: "akuntansi (accounting), honeypot, dan DLP",
    body: `
      <p class="lede">Perangkat melacak dan mencatat kapan data diakses dan oleh siapa. Merekam dan memantau aktivitas pengguna disebut <b>accounting</b>.</p>
      <p>Analisis log ini dapat mengungkap penyerang yang mencoba mengakses, menyalin, memindahkan, atau menghapus data. Aktivitas mencurigakan mencakup mengakses berkas yang biasanya tidak diakses, mengakses berkas di luar pola normal pengguna (waktu, lokasi, jenis perangkat), dan upaya menghapus atau menyalin berkas sensitif. Pada log hipotetis di figur:</p>
      ${pre(M.ACCESS.map(M.accessLine), { r: M.ACCESS.map((r, i) => (r[0] >= '20' ? i : -1)).filter(i => i >= 0) })}
      <p><b>Honeypot</b> adalah berkas yang tampak berharga (nomor kartu, PII, kata sandi) tetapi berisi data palsu. Tidak ada alasan sah untuk membukanya, sehingga setiap akses merupakan indikator aktivitas berbahaya dan memicu peringatan: di sini baris ${M.ALERT_AT + 1}, ${c(M.HONEY)}.</p>
      <p>Memilih kontrol detektif menimbang <b>biaya</b> (honeypot dan pemeriksaan hash murah; layanan <b>data loss prevention (DLP)</b> pihak ketiga memantau akses, penggunaan, dan pengiriman data di seluruh organisasi, secara kuat tetapi dengan biaya lebih tinggi), <b>kepekaan atau kekritisan</b> data (sasaran yang lebih mungkin layak dipantau lebih ketat), dan <b>klasifikasinya</b> (data pribadi, pendidikan, kesehatan, atau keuangan sering memiliki persyaratan pemantauan menurut hukum).</p>
      <p>Waktu itu penting. Alat DLP, honeypot, dan analisis log otomatis real-time memberi peringatan <b>saat</b> serangan berlangsung; analisis log memerlukan otomatisasi agar dapat mengikutinya. Analisis log retrospektif dan pemeriksaan hash menemukan serangan <b>setelah</b> terjadi. Semuanya bisa luput: hash hanya mendeteksi data yang diubah, bukan data yang dilihat atau dicuri tanpa perubahan, dan honeypot luput terhadap penyerang yang tidak pernah menyentuhnya.</p>`,
    cam: { target: [ST.honey - 0.8, 2.2, 0], az: -4, el: 10, dist: 54 }, lit: 'honeyfile', look: {}, scene: 'honey',
    fig: "Honeypot dibuka pada tengah malam",
  },
  {
    kicker: '5.6', title: "Memverifikasi hash sebuah berkas", sub: "digest yang berubah berarti berkas yang berubah",
    body: `
      <p class="lede">Fungsi hash kriptografis bersifat <b>dapat diulang</b>: masukan yang sama selalu menghasilkan keluaran yang sama. Jadi sebuah berkas dapat di-hash, digest-nya dicatat, lalu berkas di-hash lagi nanti. Jika kedua digest berbeda, berkas telah diubah di antaranya.</p>
      <p>Pada figur, sebuah ${c(M.HFILE.name)} hipotetis berbunyi “${esc(M.HFILE.before)}”. Digest SHA-256-nya dicatat:</p>
      ${pre([M.H_BEFORE.slice(0, 32), M.H_BEFORE.slice(32)], { b: [0, 1] })}
      <p>Seseorang mengubah satu karakter, dari $1,200 menjadi $9,200. Di-hash lagi:</p>
      ${pre([M.H_AFTER.slice(0, 32), M.H_AFTER.slice(32)], { r: [0, 1] })}
      <p>Kedua digest hanya memiliki ${M.H_SAME} dari 64 digit heksadesimal yang sama pada posisinya: berkas telah diubah.</p>
      <p>Hash dapat dihitung di command line, di situs web, atau dengan perangkat lunak khusus:</p>
      ${tbl(['shell', 'command'], M.HASH_CMDS.map(([sh, cmd]) => [sh, c(cmd)]))}`,
    cam: { target: [ST.hash + 0.4, 2.4, 0], az: -4, el: 8, dist: 46 }, lit: 'digests', look: {}, scene: 'hash',
    fig: "Satu karakter berubah, digest berubah",
  },
  {
    kicker: '5.6', title: "Membaca log web server", sub: "setiap serangan aplikasi meninggalkan jejak",
    body: `
      <p class="lede">Serangan aplikasi dapat ditemukan dengan meninjau log aplikasi dan server atas masukan pengguna. Log pada figur (hipotetis, ${M.LOG.length} permintaan) memuat masing-masing satu:</p>
      ${pre(M.LOG.map(M.logLine), { r: M.LOG_TAGS.map((t, i) => (t ? i : -1)).filter(i => i >= 0) })}
      ${tbl(['attack', 'indicator', 'line'], M.INDICATORS.slice().reverse().map(([nm, , what]) => [nm, esc(what), flagged.filter(f => f[1] === nm).map(f => f[0]).join(', ')]))}
      <p><b>SQL injection</b>: tanda kutip tunggal atau ganda, kondisi Boolean seperti ${c("OR 1=1")}, tanda hubung ganda ${c('--')} (komentar dalam SQL), atau kata kontrol SQL (huruf kapital) seperti WHERE, IN, FROM.</p>
      <p><b>XSS</b>: tag mencurigakan pada masukan pengguna, terutama ${c('<script>…</script>')}.</p>
      <p><b>Directory traversal</b>: permintaan GET yang path-nya mengandung urutan ${c('../')}.</p>
      <p><b>Buffer overflow</b>: untaian panjang pada URL, cookie, query string, atau seluruh permintaan. Di sini nama pengguna sepanjang ${n0(M.LONG)} byte, ditandai karena lebih panjang dari ${M.URL_MAX} byte (batas hipotetis).</p>`,
    cam: { target: [ST.logs - 1.4, 2.4, 0], az: -2, el: 4, dist: 44 }, lit: 'weblog', look: {}, scene: 'logs',
    fig: "Log akses, serangan demi serangan",
  },
];

const at = (s, k) => M.T(s, k);
export const PLATES = {
  form: { text: "Kolom masukan terbuka: pengguna dapat mengetik karakter apa pun. Tanpa validasi, semuanya sampai ke kueri.", facts: s => [['typed', esc(M.sqliAt(at(s, 'sqli')).input)]] },
  query: { text: "Kueri yang disusun aplikasi: masukan ditempel di antara dua tanda kutip.", facts: s => [['query', c(M.query(M.sqliAt(at(s, 'sqli')).input))]] },
  users: { text: `Tabel users (${M.USERS.length} baris hipotetis). Baris yang dikembalikan bergeser ke depan.`, facts: s => { const q = M.sqliAt(at(s, 'sqli')); return [['returned', `${q.rows.length} of ${M.USERS.length}`]]; } },
  drive6: { text: "Sebuah drive berisi berkas tanpa enkripsi: siapa pun yang dapat menjangkau drive dapat membacanya.", facts: () => M.FILES.map(([o, f]) => [o, f]) },
  acct: { text: "Akun yang diretas. Hak istimewanya menentukan apa yang dapat dijangkau penyerang.", facts: s => { const f = M.filesAt(at(s, 'files')); return [['privileges', f.admin ? 'administrative' : 'standard'], ["berkas yang dapat dijangkau", M.reach(f.admin).filter(Boolean).length]]; } },
  site5: { text: "Situs web. Papan komentarnya menerima apa pun yang diposting, tanpa validasi.", facts: s => [["skrip tersimpan", M.xssAt(at(s, 'xss')).stored ? 'yes' : 'no']] },
  adv5: { text: "Penyerang menyusun skrip dan menyampaikannya ke korban, lewat tautan atau komentar tersimpan.", facts: () => [['script', c(M.XSS.script)]] },
  visitors: { text: "Browser para pengunjung. Skrip berjalan di sini, dengan akses ke apa yang disimpan browser.", facts: s => { const x = M.xssAt(at(s, 'xss')); return [['kind', x.stored ? "tersimpan (Tipe II)" : "terefleksi (Tipe I)"], ["menjalankan skrip", x.run.filter(r => r > 0.5).length]]; } },
  buffer: { text: `Buffer: ${M.BUF.size} byte, ukuran tetap.`, facts: s => [['written', `${Math.min(M.bufAt(at(s, 'buf')).shown.length, M.BUF.size)} dari ${M.BUF.size} byte`]] },
  adjacent: { text: "Memori tepat setelah buffer, yang menyimpan data lain yang diandalkan program. Overflow menimpanya.", facts: s => [['overwritten', `${Math.max(0, M.bufAt(at(s, 'buf')).shown.length - M.BUF.size)} bytes`]] },
  bufin: { text: "Masukan. Pemeriksaan batas membandingkan panjangnya dengan panjang buffer sebelum menuliskannya.", facts: s => { const b = M.bufAt(at(s, 'buf')); return [['length', b.input.length], ['buffer', M.BUF.size]]; } },
  tree: { text: "Sistem berkas server, dari root.", facts: () => [['images', c(M.BASE)], ['target', c(M.WALK_BAD.at(-1))]] },
  webroot: { text: "Web root: satu-satunya bagian sistem berkas yang semestinya dilayani situs.", facts: () => [["web root", c(M.BASE.split('/').slice(0, 3).join('/'))]] },
  req: { text: "Path yang diminta, diikuti satu segmen demi satu. Setiap .. naik satu direktori.", facts: s => { const v = M.travAt(at(s, 'trav')); return [['request', c(v.bad ? M.REQ_BAD : M.REQ_OK)], ["beresolusi ke", c(v.path.at(-1))]]; } },
  conf: { text: "Kerahasiaan hilang: berkas dibaca oleh pihak yang tidak berwenang.", facts: () => [['file', M.CIA[0][2]]] },
  integ: { text: "Integritas hilang: berkas diubah dari keadaan semestinya.", facts: () => [['file', M.CIA[1][2]]] },
  avail: { text: "Ketersediaan hilang: berkas dihancurkan atau dienkripsi sehingga orang lain tidak dapat memakainya.", facts: () => [['file', M.CIA[2][2]]] },
  rest: { text: "Data saat disimpan (at rest): tersimpan di drive. Lindungi drive; enkripsi data.", facts: () => [["lindungi dengan", M.STATES[0][2]]] },
  transit: { text: "Data dalam pengiriman (in transit): dikirim dari satu perangkat ke perangkat lain. Lindungi media; enkripsi data.", facts: () => [["lindungi dengan", M.STATES[1][2]]] },
  use: { text: "Data yang sedang digunakan (in use): diproses oleh perangkat lunak atau orang. Data harus tidak terenkripsi, sehingga kontrol akses yang melindunginya.", facts: () => [["lindungi dengan", M.STATES[2][2]]] },
  data: { text: "Data yang sama dalam setiap keadaan; gembok adalah enkripsinya.", facts: s => { const d = M.statesAt(at(s, 'states')); return [['state', d.open > 0.5 ? "sedang dipakai" : d.go2 > 0.01 ? "dalam pengiriman" : "diam"]]; } },
  recordbox: { text: "Satu rekaman pelanggan hipotetis.", facts: () => M.FIELDS.map(([f, k]) => [f, k]) },
  binPII: { text: "Informasi yang dapat mengidentifikasi pribadi: data yang mengidentifikasi seseorang.", facts: () => [['rule', M.LAWS.PII[1]]] },
  binPHI: { text: "Informasi kesehatan yang dilindungi: kesehatan, perawatan, dan pembayaran layanan kesehatan.", facts: () => [['rule', M.LAWS.PHI[1]]] },
  binPCI: { text: "Informasi kartu pembayaran: yang diperlukan untuk memproses pembayaran kartu.", facts: () => [['rule', M.LAWS.PCI[1]]] },
  people: { text: "Para subjek, masing-masing diberi satu peran (hipotetis).", facts: () => M.PEOPLE.map(([n, r]) => [n, r]) },
  rbac: { text: "Pemeriksaan peran: akuntan boleh memakai perangkat lunak penggajian, insinyur boleh memakai berkas desain.", facts: () => M.OBJECTS.map(([o, r]) => [o, `${r}s`]) },
  rubac: { text: `Aturan yang ditumpuk di atasnya: tidak ada akses penggajian di luar ${hours} waktu setempat, apa pun perannya.`, facts: s => { const h = M.modelsAt(at(s, 'models')).h; return [["waktu setempat", M.clock(h)], ['rule', M.inHours(h) ? 'open' : 'closed']]; } },
  objs: { text: "Objek yang dilindungi.", facts: () => M.OBJECTS.map(([o, r]) => [o, `role: ${r}`]) },
  levels: { text: "Tingkat klasifikasi, dari Tidak Diklasifikasikan hingga Sangat Rahasia, ditetapkan oleh administrator.", facts: () => M.LEVELS.map((l, i) => [i + 1, l]) },
  subject: { text: `Subjek, berizin hingga ${M.LEVELS[M.SUBJ]}.`, facts: () => [["boleh membaca", M.LEVELS.filter((l, i) => M.blp('read', M.SUBJ, i)).join(', ')], ["boleh menulis", M.LEVELS.filter((l, i) => M.blp('write', M.SUBJ, i)).join(', ')]] },
  op: { text: "Satu operasi setiap kali: informasi bergerak turun ke subjek (baca) atau naik darinya (tulis).", facts: s => { const b = M.blpAt(at(s, 'blp')); return [['operation', `${b.op[0]} ${M.LEVELS[b.op[1]]}`], ['result', b.ok ? 'allowed' : 'refused']]; } },
  bits9: { text: "Sembilan bit izin: r w x untuk pemilik, grup, dan lainnya. Setiap kelompok menyumbang satu digit oktal (4 + 2 + 1).", facts: s => { const p = M.permsAt(at(s, 'perms'), false); return [['permissions', c(M.rwx(p.mode))], ['octal', M.octal(p.mode)]]; } },
  term: { text: "Terminal: perintah chmod, dan ls -l yang menampilkan hasilnya.", facts: s => { const p = M.permsAt(at(s, 'perms'), true); return [['command', c(p.cmd)], ["ls -l", c(M.rwx(p.mode))]]; } },
  plain: { text: `Plaintext, ${M.AES.len} byte, dibagi menjadi blok ${M.AES.block} byte; blok terakhir diberi padding.`, facts: () => M.AES.chunks.map((ch, i) => [`block ${i + 1}`, esc(ch)]) },
  aesenc: { text: "Enkripsi AES: setiap blok plaintext dan kunci masuk, satu blok ciphertext keluar.", facts: () => [['block', `${M.AES.bits} bits`], ['command', c(M.OSSL_ENC)]] },
  aesdec: { text: "Dekripsi AES dengan kunci yang sama mengembalikan plaintext.", facts: () => [['command', c(M.OSSL_DEC)]] },
  aeskey: { text: "Satu kunci yang dipakai kedua mesin: enkripsi simetris.", facts: () => [["panjang kunci", M.AES.keys.join(', ') + ' bits']] },
  sender: { text: "Pengirim mengenkripsi dengan kunci publik penerima.", facts: () => [['uses', "kunci publik penerima"]] },
  receiver: { text: "Penerima membuat pasangan kunci, mengumumkan kunci publik, dan menyimpan kunci privat.", facts: () => [['command', c(M.OSSL_RSA[0])]] },
  eve: { text: "Penyadap juga bisa memiliki kunci publik. Ia tidak dapat mendekripsi apa yang telah ia enkripsi.", facts: () => [["dapat mendekripsi", 'no']] },
  pubkey: { text: "Kunci publik: diumumkan agar siapa saja dapat mengenkripsi dengannya.", facts: () => [['shared', "dengan semua orang"]] },
  privkey: { text: "Kunci privat: disimpan dengan aman. Jika terbuka, pasangan kunci dihapus dan yang baru dibuat.", facts: () => [['shared', "dengan tak seorang pun"]] },
  msg5: { text: "Pesan: ciphertext setelah dikunci dengan kunci publik.", facts: s => [['state', M.pairAt(at(s, 'pair')).open > 0.5 ? 'decrypted' : M.pairAt(at(s, 'pair')).lock > 0.5 ? 'encrypted' : 'plaintext']] },
  space: { text: "Keyspace: satu kubus untuk setiap kunci yang mungkin. Kubus biru sudah ditebak; yang merah adalah kuncinya.", facts: s => { const n = M.keysAt(at(s, 'keys')).n; return [['bits', n], ['keys', M.keyspace(n)], ["rata-rata tebakan", M.avgGuess(n)]]; } },
  sanin: { text: "Masukan seperti yang diketik. Karakter kontrol berwarna merah.", facts: s => [['input', c(M.SAN_IN[M.sanAt(at(s, 'san')).k])]] },
  sanitizer: { text: "Fungsi verifikasi: membuang karakter yang berpotensi berbahaya sebelum masukan dipakai.", facts: () => [['removes', [...M.CONTROL, ...M.TAGS].map(c).join(' ')]] },
  sanout: { text: "Yang sebenarnya dipakai aplikasi.", facts: s => { const k = M.sanAt(at(s, 'san')).k; return [['output', c(M.SAN_OUT[k])]]; } },
  acclog: { text: "Log akses file share: accounting. Baris merah berada di luar pola normal.", facts: () => M.ACCESS.map(r => [r[0], `${r[1]} ${r[2]} ${r[3]}`]) },
  share: { text: "File share (hipotetis).", facts: () => [['files', M.SHARE.length]] },
  honeyfile: { text: "Honeypot: tampak berharga, tetapi datanya palsu, sehingga tak seorang pun punya alasan membukanya.", facts: s => [['alert', M.honeyAt(at(s, 'honey')).alarm > 0.5 ? `dibuka oleh ${M.ACCESS[M.ALERT_AT][1]}` : "belum ada"]] },
  hfile: { text: "Berkas yang diperiksa.", facts: () => [['before', esc(M.HFILE.before)], ['after', esc(M.HFILE.after)]] },
  hasher5: { text: "SHA-256: dapat diulang, sehingga berkas yang tidak berubah selalu menghasilkan digest yang tercatat.", facts: () => [['digest', "256 bit, 64 digit heksadesimal"]] },
  digests: { text: "Digest yang tercatat dan yang baru. Digit merah berbeda.", facts: () => [['recorded', c(M.H_BEFORE.slice(0, 16) + '…')], ['now', c(M.H_AFTER.slice(0, 16) + '…')], ["digit yang sama", `${M.H_SAME} dari 64`]] },
  weblog: { text: "Log akses sebuah web server (hipotetis). Baris dengan indikator serangan berubah merah.", facts: () => flagged.map(([n, t]) => [`line ${n}`, t]) },
  scanner: { text: "Pemeriksaan: setiap baris diuji terhadap indikator setiap serangan.", facts: () => M.INDICATORS.map(([nm, , w]) => [nm, esc(w)]) },
};
