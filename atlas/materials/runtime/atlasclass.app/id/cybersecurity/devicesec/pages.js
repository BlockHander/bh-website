// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number and every digest comes from model.js. Every person, password, device, address and log
// is hypothetical.
import * as M from './model.js';
import { ST } from './world.js';

const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const pre = (lines, { r = [], b = [] } = {}) => `<pre class="code">${lines.map((l, i) => r.includes(i) ? `<span class="r">${esc(l)}</span>` : b.includes(i) ? `<span class="b">${esc(l)}</span>` : esc(l)).join('\n')}</pre>`;
const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const c = s => `<code>${esc(s)}</code>`;
const list = a => a.length < 2 ? a.join('') : `${a.slice(0, -1).join(', ')} and ${a[a.length - 1]}`;
const n0 = v => v.toLocaleString('en-US');
const [T0a, T0b] = M.TRY0;
const D5 = M.DIG5, h5 = M.HASH_BITS;
const rule = r => `${String(r[0]).padEnd(5)} ${String(r[1]).padEnd(3)} ${String(r[2]).padEnd(3)} port ${String(r[3]).padEnd(3)} ${String(r[4]).padEnd(11)} # ${r[5]}`;
const pk = p => `${p[0]} ${p[1]} port ${p[2]} ${p[0] === 'IN' ? 'from' : 'to'} ${p[3]}`;
const ip = k => M.IP18.find(r => r.kind === k);
const [BF, SP, CS, UN] = ["tebakan daring (brute force)", "password spraying", "credential stuffing", "login tidak lazim"].map(ip);
const lineNo = e => M.LOG18.indexOf(e) + 1;
const linesOf = r => M.LOG18.filter(e => e.ip === r.ip).map(lineNo);
const span = a => `${a[0]}–${a[a.length - 1]}`;
const setRows = M.SETS.map(([nm, n]) => [nm, n, M.sci(n ** M.LEN12), M.human(M.secs(n ** M.LEN12))]);
const lenRows = M.LENS12.map(L => [L, M.sci(94 ** L), M.human(M.secs(94 ** L))]);
const fwRows = M.PKTS15.map((p, i) => [pk(p), `rule ${M.FW15[i] + 1}`, M.RULES15[M.FW15[i]][0]]);

export const PAGES = [
  {
    kicker: "Bab 4", title: "Mengamankan perangkat", sub: "malware, hashing, autentikasi, dan log",
    body: `
      <p class="lede">Perangkat tidak pernah perlu mengetahui kata sandimu. Ia hanya perlu mengetahui hasil <b>hash</b> kata sandimu.</p>
      <p>Pada figur (pengguna hipotetis), ${T0a.u} mengetik kata sandinya. Perangkat menjalankannya melalui fungsi hash dan membandingkan hasilnya dengan hash yang tersimpan untuknya: ${c(M.short(T0a.h))}. Keduanya cocok, dan perangkat terbuka.</p>
      <p>Lalu seseorang mencoba “${esc(T0b.p)}”, berbeda satu huruf. Hash-nya, ${c(M.short(T0b.h))}, sama sekali tidak mirip hash miliknya, sehingga login gagal.</p>
      <p>Bab ini adalah Unit 4 AP Cybersecurity, <b>Securing Devices</b> (sekitar 23 jam pelajaran): jenis-jenis perangkat dan malware yang menyerangnya (4.1), bagaimana perangkat mengautentikasi pengguna dan bagaimana penyerang menyerang kata sandi (4.2), bagaimana perangkat dilindungi (4.3), dan bagaimana serangan terhadapnya dideteksi lewat log (4.4).</p>
      <p>Ujian dibobot berdasarkan keterampilan, bukan unit: Analyze Risk, Mitigate Risk, dan Detect Attacks, masing-masing 25–40%. Soal free-response-nya, Device Security Analysis, memanfaatkan kebijakan, log, dan aturan firewall dari unit ini.</p>`,
    cam: { target: [ST.login + 0.6, 1.4, 0], az: -6, el: 18, dist: 40 }, lit: 'hasher0', look: {}, scene: 'login',
    fig: "Login diperiksa lewat hash-nya",
  },
  {
    kicker: '4.1', title: "Perangkat komputasi", sub: "server, pribadi, genggam, embedded",
    body: `
      <p class="lede">Perangkat menyimpan, memproses, dan mengirim data digital dunia. CED mengelompokkannya menjadi empat jenis.</p>
      <p><b>Komputer server</b> menyediakan satu layanan atau lebih bagi komputer lain (DNS, DHCP, FTP). Komputer apa pun dapat menjadi server; dalam perusahaan, server biasanya memiliki daya pemrosesan dan penyimpanan lebih besar daripada komputer pribadi.</p>
      <p><b>Komputer pribadi</b> dirancang untuk pekerjaan atau rekreasi satu orang: pengolah kata, desain grafis, menjelajah web, media. Termasuk komputer desktop, laptop, dan notebook.</p>
      <p><b>Komputer genggam (handheld)</b> (komputer bergerak, information appliance) lebih kecil dan berjalan dengan daya baterai: tablet, ponsel pintar, dan wearable seperti jam tangan pintar.</p>
      <p><b>Komputer embedded</b> adalah bagian dari sebuah mesin, dengan kumpulan instruksi khusus bagi komponen khususnya. Cenderung lebih lambat dan lebih murah, dengan penyimpanan minimal. Perangkat sehari-hari dengan komputer embedded sering disebut perangkat <b>Internet of Things (IoT)</b>: di mobil, kereta, dan pesawat; di infrastruktur kritis (pemutus sirkuit di gardu induk, pompa di instalasi pengolahan air); di peralatan medis (pompa infus, pemindai MRI, alat pacu jantung, pompa insulin); serta di mesin cuci, pembuat kopi, dan termostat.</p>`,
    cam: { target: [ST.devices + 0.4, 1.0, 0], az: -6, el: 20, dist: 42 }, lit: 'kembedded', look: {}, scene: 'devices',
    fig: "Empat jenis perangkat komputasi",
  },
  {
    kicker: '4.1', title: "Malware", sub: "perangkat lunak berbahaya, menurut apa yang dilakukannya",
    body: `
      <p class="lede"><b>Malware</b> adalah perangkat lunak berbahaya yang dapat merusak atau menghancurkan perangkat atau jaringan, atau memungkinkan penyerang mengakses perangkat dan datanya. Sering kali ia hanya salah satu alat dalam rencana yang lebih besar.</p>
      <p>Figur menunjukkan perbedaan dua jenis pertama. <b>Virus</b> harus diaktifkan oleh pengguna yang menjalankan atau membuka berkas: lampiran yang sama sampai ke semua ${M.NPC} komputer, tetapi hanya ${M.infected(M.VIRUS_AT, M.RUN.malware)} komputer yang penggunanya membukanya yang terinfeksi. <b>Worm</b> menyebar dari satu komputer ke komputer lain <b>tanpa interaksi manusia</b>: ia mencapai semua ${M.NPC} dengan sendirinya.</p>
      <p><b>Trojan</b> disematkan dalam perangkat lunak yang tampak tidak berbahaya; <b>remote access trojan (RAT)</b> memberi penyerang akses jarak jauh ke target. <b>Ransomware</b> mengenkripsi berkas perangkat dan menuntut pembayaran untuk kunci dekripsi dalam batas waktu tertentu. <b>Spyware</b> melacak tindakan pengguna dan melaporkannya kepada penyerang; <b>keylogger</b> (perangkat lunak atau keras) mencatat ketukan tombol, yang darinya nama pengguna dan kata sandi dapat diekstrak.</p>
      <p><b>Logic bomb</b> baru terpicu ketika kondisi tertentu terpenuhi: waktu dan tanggal, jenis atau versi sistem operasi, himpunan karakter. <b>Rootkit</b> masuk ke sistem operasi, mengendalikan hampir setiap aspeknya, dan dapat membuat dirinya tak terlihat oleh deteksi.</p>
      <p>Sebagian besar malware berupa berkas atau kumpulan berkas. <b>Fileless malware</b> berada di RAM dan memakai program sah yang sudah terpasang di perangkat.</p>`,
    cam: { target: [ST.malware, 0.4, 0], az: -4, el: 30, dist: 46 }, lit: 'worm', look: {}, scene: 'malware',
    fig: "Worm menyebar; virus menunggu",
  },
  {
    kicker: '4.1', title: "Kerentanan perangkat", sub: "bagaimana perangkat dibobol",
    body: `
      <p class="lede">Setiap kelemahan di bawah ini memungkinkan penyerang menimbulkan kerugian, kerusakan, gangguan, atau kehancuran.</p>
      <p><b>Perangkat lunak yang belum ditambal.</b> Penyerang mengembangkan eksploit untuk kerentanan yang sudah dikenal. Pada perangkat yang belum ditambal, eksploit dapat membuat sistem mogok, mengawasi pengguna, menyalakan webcam atau mikrofon, atau mengambil alih lalu mencuri atau menghancurkan informasi.</p>
      <p><b>Autentikasi lemah.</b> Penyerang menebak kata sandi pengguna, atau memakai rekayasa sosial agar pengguna membocorkannya.</p>
      <p><b>Tanpa kata sandi BIOS atau UEFI.</b> Penyerang dapat melakukan boot ke mode khusus (seperti mode pemulihan) dengan hak istimewa lebih tinggi, atau memuat sistem operasinya sendiri dari drive eksternal dan mengubah atau membuat profil pengguna, termasuk mengganti kata sandi.</p>
      <p><b>Autorun.</b> Malware pada drive eksternal berjalan begitu drive dicolokkan, jika autorun diaktifkan: drive di ujung putaran figur.</p>
      <p><b>Port terbuka.</b> Penyerang dapat memanfaatkan port terbuka untuk terhubung ke perangkat. Pada figur (hipotetis), pemindaian mencoba port ${list(M.PORTS.map(p => p[0]))}; hanya ${M.OPEN_PORTS.join(', ')} (${M.PORTS.find(p => p[2])[1]}) yang terbuka, dan itulah jalan masuknya.</p>
      <p><b>Tanpa firewall, atau firewall yang salah konfigurasi</b>, tidak dapat menyaring data berbahaya yang dikirim untuk mengganggu atau mengambil alih perangkat; <b>tanpa perangkat lunak anti-malware</b> membuatnya lebih terbuka terhadap pemasangan malware.</p>`,
    cam: { target: [ST.weak - 1.2, 0.6, 0], az: -36, el: 24, dist: 42 }, lit: 'ports', look: {}, scene: 'weak',
    fig: "Memindai port; drive autorun",
  },
  {
    kicker: '4.1', title: "Risiko dari kerentanan perangkat", sub: "tinggi, sedang, rendah",
    body: `
      <p class="lede">Risiko dari kerentanan perangkat berasal dari akses tanpa izin atau malware yang memungkinkan penyerang menyamar sebagai pengguna berwenang, mengendalikan perangkat dari jauh, mengenkripsi drive-nya demi tebusan, atau menghapusnya.</p>
      <p>Seberapa tinggi risikonya bergantung pada <b>kekritisan</b> perangkat, layanan yang disediakannya, dan data yang disimpannya, digabung dengan seberapa mungkin kerentanan itu dieksploitasi. Tiga contoh dari CED, dari tinggi ke rendah:</p>
      ${tbl(['risk', 'example', 'why'], [
        [M.RISKS[0][0], M.RISKS[0][1], "dapat membahayakan data sensitif atau operasi kritis"],
        [M.RISKS[1][0], M.RISKS[1][1], "persyaratan autentikasi yang lemah"],
        [M.RISKS[2][0], M.RISKS[2][1], "dampak kecil bila dieksploitasi"],
      ])}
      <p>Risiko <b>tinggi</b> berpotensi membahayakan data sensitif atau operasi kritis. Risiko <b>sedang</b> muncul dari persyaratan autentikasi yang lemah atau dari kerentanan yang kurang mungkin dieksploitasi. Risiko <b>rendah</b> adalah kerentanan yang dampaknya kecil bila dieksploitasi.</p>
      <p>Menilai sebuah perangkat berarti mendokumentasikan setiap kerentanan beserta kemungkinan dan tingkat keparahannya, lalu memitigasi yang tertinggi lebih dulu.</p>`,
    cam: { target: [ST.risk, 1.2, 0], az: -4, el: 16, dist: 38 }, lit: 'riskhigh', look: {}, scene: 'risk',
    fig: "Tiga kerentanan, diberi peringkat",
  },
  {
    kicker: '4.2', title: "Fungsi hash", sub: "masukan apa pun, digest berpanjang tetap",
    body: `
      <p class="lede"><b>Fungsi hash kriptografis</b> (fungsi message digest) menerima data biner dengan panjang berapa pun, memprosesnya dengan serangkaian instruksi tetap, dan menghasilkan untaian biner berpanjang tetap: <b>hash</b> (disebut juga checksum atau message digest).</p>
      <p>Yang terkenal: MD5; SHA-1, SHA-256, dan SHA-512 (Secure Hash Algorithm); NTHash; RIPEMD-160. Figur memakai SHA-256, yang digest-nya selalu ${h5['SHA-256']} bit, ditulis sebagai ${M.hexLen(h5['SHA-256'])} digit heksadesimal.</p>
      ${tbl(['input', 'SHA-256'], M.INPUTS5.map((s, i) => [esc(s), c(M.short(D5[i], 16))]))}
      <p>Empat sifat: <b>dapat diulang</b>, masukan yang sama selalu menghasilkan hash yang sama (“${M.INPUTS5[0]}” kedua kali); <b>panjang tetap</b>, ${M.hexLen(h5['SHA-256'])} digit untuk ${M.INPUTS5[0].length} karakter atau ${M.INPUTS5[3].length}; <b>tahan pre-image</b>, dengan hash diketahui, mustahil mencari tahu masukannya; <b>tahan tabrakan</b>, sulit menemukan dua masukan dengan hash yang sama.</p>
      <p>Mengubah satu huruf, “${M.INPUTS5[0]}” menjadi “${M.INPUTS5[1]}”, mengubah ${M.DIFF5[1].length} dari ${M.hexLen(h5['SHA-256'])} digit (merah pada figur). Jadi hash dapat menunjukkan bahwa data belum diubah: perubahan sekecil apa pun menghasilkan digest yang berbeda.</p>`,
    cam: { target: [ST.hash + 0.2, 0.8, 0], az: -4, el: 16, dist: 48 }, lit: 'digest5', look: {}, scene: 'hash',
    fig: "Satu huruf mengubah seluruh digest",
  },
  {
    kicker: '4.2', title: "Tabrakan (collision)", sub: "masukan lebih banyak daripada keluaran",
    body: `
      <p class="lede">Hash <i>n</i> bit memiliki 2<sup><i>n</i></sup> kemungkinan keluaran. Jumlah kemungkinan masukan tak terhingga, sehingga dua masukan berbeda pasti akan menghasilkan hash yang sama: sebuah <b>tabrakan (collision)</b>.</p>
      <p>Figur membuatnya cukup kecil untuk dilihat: hash mainan ${M.TOY_BITS} bit (digit heksadesimal pertama SHA-256) hanya punya 2<sup>${M.TOY_BITS}</sup> = ${M.TOY_OUT} keluaran. Masukkan ${M.WORDS6.length} kata dan ada keluaran yang pasti terkena dua kali. Di sini terjadi lebih awal: “${M.WORDS6[M.FIRST6]}”, kata ke-${M.FIRST6 + 1}, jatuh di keluaran ${M.BIN6[M.FIRST6]}, yang sudah ditempati “${M.WORDS6[M.PARTNER6]}”.</p>
      <p>Hash sungguhan memiliki begitu banyak keluaran (2<sup>${h5['SHA-256']}</sup> untuk SHA-256) sehingga menemukan tabrakan dengan mencoba masukan tidak mungkin dilakukan. Itulah arti <b>tahan tabrakan</b>: tabrakan ada, tetapi sulit ditemukan.</p>
      <p>Penyerang berusaha membobol fungsi hash dengan <b>memaksa tabrakan</b>. Jika ada algoritma efisien untuk memaksa tabrakan pada suatu fungsi hash, fungsi itu <b>usang (deprecated)</b>: tidak lagi dipakai dalam lingkungan yang aman. ${list(M.DEPRECATED)} sudah usang.</p>
      ${tbl(['hash', 'bits', 'outputs', ''], Object.entries(h5).map(([k, b]) => [k, b, `2<sup>${b}</sup>`, M.DEPRECATED.includes(k) ? 'deprecated' : '']))}`,
    cam: { target: [ST.collide, 1.4, 0], az: -4, el: 14, dist: 38 }, lit: 'balls6', look: {}, scene: 'collide',
    fig: "Tujuh belas kata, enam belas keluaran",
  },
  {
    kicker: '4.2', title: "Menyimpan kata sandi", sub: "di-hash, dan diberi salt",
    body: `
      <p class="lede">Layanan berbasis kata sandi tidak boleh menyimpan kata sandi sebagai plaintext: penyerang yang menjangkau direktori user:password akan langsung mengetahui kata sandi semua pengguna.</p>
      <p>Sebaliknya setiap kata sandi di-hash dan <b>hash</b>-nya disimpan. Saat login, kata sandi yang dimasukkan di-hash dan dibandingkan dengan hash tersimpan; jika cocok, pengguna terautentikasi (figur pembuka).</p>
      <p>Hash bersifat dapat diulang, sehingga dua pengguna dengan kata sandi yang sama akan memiliki hash identik di direktori. Pada figur (hipotetis), ${M.USERS7[0][0]} dan ${M.USERS7[1][0]} sama-sama memilih “${M.PW7}”: keduanya menyimpan ${c(M.short(M.PLAIN7[0]))}, dan membobol satu berarti membobol keduanya.</p>
      <p>Untuk mencegahnya, beberapa bit acak yang disebut <b>salt</b> di-hash bersama kata sandi setiap pengguna. Salt tiap pengguna unik, sehingga kata sandi yang sama menghasilkan hash yang berbeda:</p>
      ${tbl(['user', 'salt', "SHA-256(salt + password)"], M.USERS7.map(([u, s], i) => [u, c(s), c(M.short(M.SALTED7[i], 16))]))}
      <p>Salt disimpan di samping hash; ia bukan rahasia. Tugasnya adalah membuat hash setiap pengguna berbeda.</p>`,
    cam: { target: [ST.salt, 0.8, 0], az: -4, el: 18, dist: 52 }, lit: 'salt7', look: {}, scene: 'salt',
    fig: "Kata sandi sama, salt berbeda",
  },
  {
    kicker: '4.2', title: "Serangan daring dan luring", sub: "di portal, atau pada berkas curian",
    body: `
      <p class="lede">Jika penyerang membobol kata sandi pengguna yang sah dan organisasi belum mengaktifkan MFA atau perlindungan lain, penyerang dapat bertindak dengan semua akses dan hak pengguna itu.</p>
      <p>Serangan kata sandi bisa <b>daring (online)</b> atau <b>luring (offline)</b>. Serangan <b>daring</b> mencoba kombinasi user:password di portal autentikasi yang aktif. Serangan <b>luring</b> telah menangkap basis data user:password dan menjalankan serangan terhadapnya di komputer penyerang sendiri, yang <b>melewati penguncian akun apa pun</b>.</p>
      <p>Figur mencoba ${M.GUESS8.length} kata sandi umum yang sama (hipotetis) dengan kedua cara terhadap devon, yang kata sandinya adalah yang terakhir. Di portal, akun terkunci setelah ${M.LOCK} percobaan tidak valid, sehingga tebakan ${M.HIT8 + 1} tidak pernah dicoba. Secara luring, setiap tebakan di-hash dan dibandingkan dengan hash curian, tidak ada yang menghentikan proses, dan tebakan ${M.HIT8 + 1}, “${M.GUESS8[M.HIT8]}”, cocok.</p>
      <p>Hash tidak dapat dibalik; alat luring cukup meng-hash kandidat kata sandi sampai salah satunya cocok dengan hash yang ditangkap, dan kata sandi itu lalu dipakai login ke akun yang sebenarnya.</p>`,
    cam: { target: [ST.onoff + 0.6, 0.8, 0], az: -4, el: 22, dist: 48 }, lit: 'offline8', look: {}, scene: 'onoff',
    fig: "Portal terkunci; hash curian",
  },
  {
    kicker: '4.2', title: "Spraying dan credential stuffing", sub: "serangan daring yang memanfaatkan kebiasaan",
    body: `
      <p class="lede">Banyak pengguna memilih kata sandi yang mudah ditebak, dan banyak yang memakai ulang kata sandi yang sama (atau variasinya) di mana-mana, meski sudah diperingatkan agar tidak.</p>
      <p><b>Password spraying</b> mencoba satu kata sandi umum terhadap banyak akun berbeda. Pada figur (kiri, hipotetis), “${M.SPRAY.pw}” dicoba sekali pada masing-masing ${M.SPRAY.users.length} akun, dan berhasil pada ${M.SPRAY.weak}. Satu percobaan per akun tetap di bawah batas penguncian setiap akun.</p>
      <p>Sebagian layanan dan perangkat (switch, router, perangkat IoT) dikirim dengan <b>pengguna dan kata sandi administratif bawaan</b>. <b>Credential stuffing</b> mencoba akses dengan kredensial bawaan yang umum atau dengan kredensial akun yang telah dicuri. Pada figur (kanan), daftar pasangan bawaan dicoba pada sebuah ${M.STUFF.device}; ${c(M.STUFF.pairs[M.STUFF.works].join(':'))} tidak pernah diganti.</p>
      <p>Kredensial curian berasal dari kebocoran: ketika basis data pengguna sebuah organisasi dicuri, nama pengguna, email, dan kata sandi dijual atau diunggah daring, dan penyerang sering mulai dengan mencoba kredensial target yang bocor pada layanan lain. Pemakaian ulang mengubah satu kebocoran menjadi banyak.</p>`,
    cam: { target: [ST.spray - 0.4, 0.6, 0], az: -4, el: 26, dist: 54 }, lit: 'spray9', look: {}, scene: 'spray',
    fig: "Satu kata sandi, banyak akun; banyak pasangan, satu router",
  },
  {
    kicker: '4.2', title: "Brute force, kamus, dan rainbow table", sub: "serangan luring terhadap hash",
    body: `
      <p class="lede">Serangan luring memakai alat pemecah hash otomatis: meng-hash kata sandi yang mungkin dan membandingkan masing-masing dengan hash yang ditangkap.</p>
      <p>Serangan <b>brute force</b> menguji <b>semua</b> kata sandi yang mungkin dimiliki pengguna. PIN ${M.PIN.digits} digit memiliki ${M.PIN.base}<sup>${M.PIN.digits}</sup> = ${n0(M.PIN_ALL)} kemungkinan: paling banyak ${n0(M.PIN_ALL)} tebakan, dan rata-rata ${n0(M.PIN_AVG)}. Serangan <b>kamus</b> hanya menguji <b>daftar kata sandi umum</b>, jauh lebih sedikit, dan menemukan kata sandi apa pun yang ada di daftar.</p>
      <p>Serangan <b>rainbow table</b> meng-hash daftar kata sandi umum lebih dulu menjadi tabel berisi setiap kata sandi dan hash-nya, yang <b>diurutkan menurut hash</b>. Hash yang ditangkap tinggal dicari dalam tabel. Pada figur (hipotetis), tabel memuat ${M.DICT10.length} kata sandi; dari ${M.BREACH10.length} hash yang ditangkap, ${M.FOUND10.length} ditemukan (${list(M.FOUND10.map(f => f.u))}). Kata sandi acak panjang milik ${M.BREACH10.find(b => !M.look10(b.h)).u} tidak ada di tabel.</p>
      <p>Salt mengalahkan tabel. Dengan salt ${c(M.SALT10)}, hash “monkey” menjadi ${c(M.short(M.SALTED10))}, yang tidak ada di tabel prakomputasi mana pun: penyerang harus membangun ulang tabel untuk setiap salt.</p>`,
    cam: { target: [ST.crack - 1.6, 1.0, 0], az: -4, el: 12, dist: 44 }, lit: 'rainbow', look: {}, scene: 'crack',
    fig: "Pencarian pada rainbow table",
  },
  {
    kicker: '4.2', title: "Faktor autentikasi", sub: "tahu, punya, adalah, di mana",
    body: `
      <p class="lede"><b>Mekanisme autentikasi</b> adalah kontrol teknis yang memverifikasi identitas pengguna, sehingga hanya pengguna berwenang yang mengakses sistem. Bukti yang diberikan pengguna disebut <b>faktor</b>.</p>
      ${tbl(['factor', "apa itu", 'examples'], M.FACTORS.map(([k, w, e]) => [k, w, e]))}
      <p><b>Faktor pengetahuan</b> harus sulit ditebak penyerang, dan itu dapat membuatnya lebih sulit diingat pengguna. <b>Faktor kepemilikan</b> adalah benda yang unik bagi pengguna; makin sulit diperoleh atau disalin, makin aman. <b>Faktor biometrik</b> mengukur tubuh (sidik jari, sidik telapak tangan, wajah, iris atau retina, suara) dan sulit digandakan karena unik bagi seseorang. <b>Faktor lokasi</b> memakai sinyal Wi-Fi, GPS, pengaturan zona waktu, dan alamat IP, dengan aturan yang mengizinkan atau menolak akses menurut lokasi.</p>
      <p><b>Autentikasi multifaktor (MFA)</b> memakai lebih dari satu faktor. Ini lebih aman daripada autentikasi satu faktor karena pengguna harus memberikan sedikitnya dua faktor terpisah. Pada figur, pintu terbuka hanya setelah kata sandi (${M.FACTORS[M.MFA[0]][0]}) dan kode dari ponsel pengguna (${M.FACTORS[M.MFA[1]][0]}): kata sandi curian saja tidak cukup.</p>`,
    cam: { target: [ST.factors + 0.2, 1.0, 0], az: -4, el: 18, dist: 44 }, lit: 'mfa', look: {}, scene: 'factors',
    fig: "Empat jenis faktor; dua untuk membuka",
  },
  {
    kicker: '4.2', title: "Pengaturan login", sub: "kompleksitas, panjang, usia, riwayat, penguncian",
    body: `
      <p class="lede">Pengaturan login dikonfigurasi pada perangkat. Masing-masing membuat serangan kata sandi lebih lambat atau berumur lebih pendek.</p>
      <p><b>Kompleksitas</b>: kata sandi baru harus menyertakan sedikitnya satu karakter dari setiap himpunan: huruf kapital (A–Z), huruf kecil (a–z), angka (0–9), dan ${M.SPECIAL.length} karakter khusus. Lebih banyak himpunan berarti lebih banyak kemungkinan per karakter. Untuk ${M.LEN12} karakter, dan alat luring dengan ${M.sci(M.RATE12)} tebakan per detik (hipotetis):</p>
      ${tbl(['sets', 'characters', `Kata sandi ${M.LEN12} karakter`, "untuk mencoba semuanya"], setRows)}
      <p><b>Panjang minimum</b>: setiap karakter tambahan melipatgandakan kemungkinan lagi. Dengan semua ${M.SETS[3][1]} karakter:</p>
      ${tbl(['length', 'passwords', "untuk mencoba semuanya"], lenRows)}
      <p><b>Usia kata sandi maksimum</b> memicu penggantian setiap sekian hari, sering ${M.LOCKOUT.age.join(' or ')}; itu dapat menutup akses penyerang yang memegang kata sandi lama, meski beberapa standar nasional menyarankan agar tidak memaksa penggantian, karena melatih pola seperti PasswordFall2028. <b>Riwayat kata sandi</b> menyimpan ${M.LOCKOUT.history.join('–')} hash sebelumnya agar pengguna tidak dapat memakainya lagi. <b>Penguncian (lockout)</b> mengunci akun selama beberapa waktu setelah ${M.LOCKOUT.after.join('–')} percobaan tidak valid, yang menghentikan penyerang menebak tanpa henti secara daring.</p>`,
    cam: { target: [ST.settings + 0.2, 1.6, 0], az: -4, el: 8, dist: 40 }, lit: 'bars12', look: {}, scene: 'settings',
    fig: "Kata sandi yang mungkin, menurut himpunan dan panjang",
  },
  {
    kicker: '4.3', title: "Kebijakan keamanan perangkat", sub: "kontrol manajerial",
    body: `
      <p class="lede">Kebijakan adalah <b>kontrol manajerial</b>: aturan tertulis tentang cara perangkat organisasi dipakai.</p>
      <p><b>Kebijakan penggunaan yang dapat diterima (acceptable use policy)</b> menjelaskan apa yang boleh, dilarang, atau wajib dilakukan pengguna pada perangkat organisasi: memblokir situs atau jenis situs tertentu (media sosial, gim), mewajibkan perangkat lunak selalu diperbarui, mengizinkan perangkat periferal, melarang drive atau media eksternal.</p>
      <p><b>Kebijakan kata sandi</b> menetapkan persyaratan kata sandi: panjang minimum atau maksimum; waktu minimum atau maksimum pengguna boleh mempertahankan kata sandi; larangan pemakaian ulang; aturan penyusunan (tanpa kata kamus, persyaratan himpunan karakter); dan anjuran memakai alat pengelola kata sandi yang aman alih-alih menuliskannya.</p>
      <p><b>Kebijakan instalasi perangkat lunak</b> menyatakan perangkat lunak apa, jika ada, yang boleh dipasang pengguna, biasanya dengan proses untuk meminta perangkat lunak yang dibutuhkan perannya: larangan memasang, proses permintaan, daftar perangkat lunak yang disetujui.</p>
      <p>Figur menunjukkan masing-masing satu (hipotetis). Kebijakan menyatakan apa yang harus terjadi; kontrol teknis seperti pengaturan login dan firewall host adalah cara perangkat menegakkannya.</p>`,
    cam: { target: [ST.policy, 1.6, 0], az: -4, el: 8, dist: 54 }, lit: 'pol1', look: {}, scene: 'policy',
    fig: "Tiga kebijakan",
  },
  {
    kicker: '4.3', title: "Anti-malware dan pembaruan", sub: "signature, karantina, dan patch",
    body: `
      <p class="lede"><b>Perangkat lunak anti-malware</b> (kadang disebut antivirus) mengarantina dan menghapus malware yang dapat merusak, memata-matai, atau menghancurkan sistem.</p>
      <p>Malware mengandung indikator yang membuatnya dapat dideteksi, disebut <b>signature</b>. Perangkat lunak menyimpan basis data signature malware, memindai berkas perangkat secara berkala, dan memeriksa masing-masing terhadap basis data; yang cocok dikarantina dan dihapus. Pada figur (hipotetis), signature-nya adalah hash SHA-256 sebuah berkas: dari ${M.FILES14.length} berkas, ${M.BAD14.filter(Boolean).length} cocok (${list(M.FILES14.filter((_, i) => M.BAD14[i]).map(f => c(f[0])))}) dan masuk karantina.</p>
      <p>Ketika kerentanan ditemukan pada sistem operasi atau perangkat lunak, vendor memperbaikinya dan mengirim <b>pembaruan (update)</b>; pembaruan kecil disebut <b>patch</b>. Menjaga sistem operasi dan aplikasi tetap diperbarui ke versi terbaru mencegah penyerang memanfaatkan kerentanan yang <b>sudah dikenal</b>.</p>
      <p>Di sisi kanan figur, eksploit yang sama mencapai dua laptop: satu masih pada versi ${M.PATCH.old}, yang diambil alih, dan satu ditambal ke ${M.PATCH.fixed}, tempat celah yang dibutuhkannya sudah tiada.</p>`,
    cam: { target: [ST.antimal - 0.6, 0.8, 0], az: -4, el: 20, dist: 58 }, lit: 'scanner', look: {}, scene: 'antimal',
    fig: "Pemindaian signature; laptop yang ditambal dan yang belum",
  },
  {
    kicker: '4.3', title: "Firewall berbasis host", sub: "aturan secara berurutan, yang cocok pertama menang",
    body: `
      <p class="lede"><b>Firewall berbasis host</b> mengizinkan atau menolak lalu lintas masuk atau keluar dari satu perangkat, lapisan keamanan tambahan kalau-kalau host berada di jaringan yang diretas.</p>
      <p>Ini adalah perangkat lunak pada perangkat yang mengikuti seperangkat aturan, yaitu <b>ACL</b>, seperti firewall jaringan. Aturan diterapkan <b>secara berurutan, dan aturan pertama yang cocok</b> yang menentukan. Aturan dapat mengizinkan atau menolak menurut port atau alamat IP sumber atau tujuan, layanan, protokol, atau aplikasi. Laptop pada figur (hipotetis, ${M.HOST15}):</p>
      ${pre(M.RULES15.map((r, i) => `${i + 1}  ${rule(r)}`))}
      ${tbl(['packet', "kecocokan pertama", 'result'], fwRows)}
      <p>Paket SSH dari ${M.PKTS15[2][3]} tidak dihentikan oleh aturan 2, yang tidak cocok dengannya; paket itu jatuh ke penolakan default. Firewall host juga dapat memblokir lalu lintas <b>keluar</b>: aturan 1 menghentikan FTP keluar, sehingga penyerang dengan akses jarak jauh tidak dapat memakai FTP untuk mengeksfiltrasi berkas ke servernya.</p>
      <p>Firewall host sebaiknya selalu memblokir port dan layanan yang tidak dibutuhkan perangkat.</p>`,
    cam: { target: [ST.fw, 0.8, 0], az: -4, el: 18, dist: 50 }, lit: 'acl', look: {}, scene: 'fw',
    fig: "ACL dibaca dari atas ke bawah",
  },
  {
    kicker: '4.4', title: "Indicators of compromise", sub: "apa yang diungkapkan log dan berkas",
    body: `
      <p class="lede">Sistem komputasi mencatat proses dan pengaturan sistem, percobaan login, percobaan pengunduhan berkas, dan tindakan pengguna dalam log. Log dapat dipakai merekonstruksi keadaan yang mengarah ke dan selama sebuah insiden.</p>
      <p><b>Indicator of compromise (IoC)</b> adalah bukti bahwa penyerang telah membobol perangkat atau jaringan. <b>Log autentikasi</b> mencatat setiap percobaan login, sehingga analisisnya dapat mengungkap upaya serangan. Figur menunjukkan satu contoh dari setiap jenis (hipotetis):</p>
      <p><b>IoC berbasis host</b>, ditemukan di log dan pengaturan konfigurasi: berkas tak lazim yang dibuat atau diubah, proses atau layanan tak terduga, perubahan pengaturan konfigurasi tanpa izin, pemasangan atau pembaruan perangkat lunak tanpa izin.</p>
      <p><b>IoC berbasis berkas</b>, ditemukan di berkas, biasanya executable: berkas yang hash-nya cocok dengan malware yang dikenal (di sini ${c(M.IOC_FILE.name)}, ${c(M.short(M.IOC_FILE.hash, 16))}), nama berkas yang diketahui dibuat oleh malware tertentu, path berkas yang terkait aktivitas berbahaya.</p>
      <p><b>IoC berbasis perilaku</b>, ditemukan di log autentikasi dan akses: beberapa percobaan login gagal, waktu atau lokasi login yang tak lazim, upaya tanpa izin mengakses data sensitif, upaya menaikkan hak istimewa.</p>`,
    cam: { target: [ST.ioc, 1.4, 0], az: -4, el: 8, dist: 54 }, lit: 'ioc_file', look: {}, scene: 'ioc',
    fig: "Indikator host, berkas, dan perilaku",
  },
  {
    kicker: '4.4', title: "Memilih metode deteksi", sub: "kinerja, biaya, kekritisan",
    body: `
      <p class="lede">Alat deteksi memakai memori dan daya pemrosesan perangkat, sehingga memilihnya menimbang <b>kinerja</b>, <b>biaya</b>, dan <b>kepekaan atau kekritisan</b> perangkat.</p>
      <p>Alat <b>berbasis anomali</b> memakai lebih banyak sumber daya daripada yang <b>berbasis signature</b>. Pada figur (satuan hipotetis), alat signature membutuhkan ${M.TOOLS17.signature} dan alat anomali ${M.TOOLS17.anomaly}: server dan laptop dapat menjalankan keduanya, ponsel hanya alat signature, dan termostat tidak keduanya, seperti pada banyak perangkat embedded.</p>
      <p><b>Biaya</b>: lisensi perangkat lunak untuk setiap perangkat yang dipantau. Sebagian organisasi membeli <b>endpoint detection and response (EDR)</b> dari pihak ketiga: mahal, tetapi pendekatan terpadu di seluruh perangkat organisasi, biasanya dengan platform peringatan terpusat.</p>
      <p><b>Kekritisan</b>: perangkat yang menyimpan data sensitif atau menyediakan layanan kritis lebih mungkin menjadi sasaran dan diuntungkan oleh model <b>hibrida</b>, kedua metode, bila memungkinkan: server pada figur.</p>
      <p>Menilai dampak suatu metode: deteksi signature <b>lebih cepat</b>, dan alat yang boros sumber daya menurunkan kinerja perangkat. Deteksi signature memiliki <b>tingkat positif palsu yang rendah</b> tetapi <b>lebih mudah dilewati penyerang</b>. Dan menurut <b>fase</b> serangan, penyerang yang sudah berada di perangkat telah melewati kontrol fisik dan jaringan; mendeteksi dan menghentikannya di sana masih dapat melindungi data sensitif dan layanan kritis.</p>`,
    cam: { target: [ST.choose, 1.4, 0], az: -4, el: 10, dist: 42 }, lit: 'ano17', look: {}, scene: 'choose',
    fig: "Apa yang dapat dijalankan tiap perangkat",
  },
  {
    kicker: '4.4', title: "Membaca log autentikasi", sub: "setiap serangan kata sandi meninggalkan pola",
    body: `
      <p class="lede">Serangan kata sandi daring dapat dideteksi di log autentikasi. Serangan luring <b>tidak bisa</b>: terjadi di komputer penyerang.</p>
      <p>Log pada figur (host hipotetis plant-hmi, ${M.LOG18.length} baris) memuat satu dari setiap pola:</p>
      ${pre(M.LOG18.map((e, i) => `${String(i + 1).padStart(2)} ${M.logLine(e).replace('Nov 10 ', '').replace(' plant-hmi', '')}`), { r: M.LOG18.map((e, i) => (M.kindOf(e) === 'normal' ? -1 : i)).filter(i => i >= 0) })}
      <p><b>Satu pengguna, banyak kata sandi salah</b>: baris ${span(linesOf(BF))}, ${BF.fails} kegagalan untuk ${[...BF.users][0]} dari ${BF.ip} dalam ${BF.span} s, serangan daring pada satu akun.</p>
      <p><b>Password spraying</b>: banyak pengguna mencoba login dalam hitungan detik dari satu alamat IP (atau yang tak lazim). Baris ${span(linesOf(SP))}: ${SP.users.size} akun dari ${SP.ip} dalam ${SP.span} s.</p>
      <p><b>Credential stuffing</b>: serangkaian kombinasi user:password bawaan secara beruntun, sering dari IP yang sama. Baris ${span(linesOf(CS))}: ${list([...CS.users])} dari ${CS.ip} dalam ${CS.span} s.</p>
      <p><b>Kata sandi yang diretas</b>: pengguna berwenang login dari lokasi atau IP yang tak terduga, atau pada waktu yang tak lazim. Baris ${linesOf(UN)[0]}: ${[...UN.users][0]}, diterima pada ${M.LOG18.find(e => e.ip === UN.ip).time} dari ${UN.ip}. Jika basis data hash user:password diretas, setiap kata sandi di dalamnya harus dianggap tidak aman dan semua pengguna dipaksa mengatur ulang.</p>`,
    cam: { target: [ST.authlog + 2.0, 0.6, 0], az: -2, el: 6, dist: 58 }, lit: 'log18', look: {}, scene: 'authlog',
    fig: "Log autentikasi, serangan demi serangan",
  },
];

const at = (s, k) => M.T(s, k);
const PW = 'hypothetical';
export const PLATES = {
  portal0: { text: "Login: sebuah nama pengguna dan kata sandi yang diketik untuknya.", facts: s => { const l = M.loginAt(at(s, 'login')), t = M.TRY0[l.k]; return [['user', t.u], ['typed', esc(t.p)]]; } },
  hasher0: { text: "Fungsi hash (SHA-256): kata sandi masuk, digest berpanjang tetap keluar. Perangkat tidak pernah menyimpan kata sandinya sendiri.", facts: s => { const t = M.TRY0[M.loginAt(at(s, 'login')).k]; return [['digest', c(M.short(t.h, 16))]]; } },
  table0: { text: `Hash tersimpan, satu per pengguna (${PW} pengguna). Digest dari yang diketik dibandingkan dengan baris milik pengguna itu.`, facts: () => M.STORED0.map(([u, h]) => [u, c(M.short(h))]) },
  lock0: { text: "Perangkat: terbuka hanya jika kedua hash cocok persis.", facts: s => { const l = M.loginAt(at(s, 'login')); return [['result', l.res > 0.5 ? (M.TRY0[l.k].ok ? "cocok: terbuka" : "tidak cocok: terkunci") : 'comparing']]; } },
  kserver: { text: M.KINDS[0][2][0].toUpperCase() + M.KINDS[0][2].slice(1) + "; biasanya daya pemrosesan dan penyimpanannya lebih besar daripada komputer pribadi.", facts: () => [['kind', 'server']] },
  kpersonal: { text: "Dirancang untuk satu orang: pekerjaan dan rekreasi.", facts: () => [['kind', "komputer pribadi"]] },
  khandheld: { text: "Lebih kecil daripada komputer pribadi dan bertenaga baterai.", facts: () => [['kind', 'handheld']] },
  kembedded: { text: "Komputer yang menjadi bagian dari sebuah mesin: lebih lambat, lebih murah, penyimpanan minimal, kumpulan instruksi khusus. Yang sehari-hari adalah perangkat IoT.", facts: () => [['kind', "embedded (IoT)"]] },
  worm: { text: "Worm menyebar dari komputer ke komputer dengan sendirinya, tanpa interaksi manusia.", facts: s => [['infected', `${M.infected(M.WORM_AT, at(s, 'malware'))} of ${M.NPC}`], ["berkas dibuka", 0]] },
  virus: { text: "Virus harus diaktifkan oleh pengguna yang menjalankan atau membuka berkas. Lampiran yang sama sampai ke setiap komputer.", facts: s => [['infected', `${M.infected(M.VIRUS_AT, at(s, 'malware'))} of ${M.NPC}`], ["lampiran diterima", M.NPC]] },
  laptop3: { text: "Sebuah laptop tanpa kata sandi BIOS/UEFI dan dengan autorun aktif (hipotetis).", facts: () => [['autorun', 'enabled']] },
  ports: { text: "Port pada laptop. Yang tertutup menolak pemindaian; yang terbuka membiarkan penyerang terhubung.", facts: () => M.PORTS.map(([p, nm, o]) => [`${p} ${nm}`, o ? 'open' : 'closed']) },
  probe: { text: "Pemindaian oleh penyerang, satu port setiap kali.", facts: s => { const w = M.weakAt(at(s, 'weak')); return [['probing', w.k >= 0 && w.k < M.PORTS.length ? `port ${M.PORTS[w.k][0]}` : '—']]; } },
  usb: { text: "Drive eksternal pembawa malware. Dengan autorun aktif, malware berjalan begitu drive dicolokkan.", facts: s => [['malware', M.weakAt(at(s, 'weak')).run ? 'running' : "belum"]] },
  riskhigh: { text: M.RISKS[0][1] + '.', facts: () => [['risk', 'high'], ['why', "data sensitif, operasi kritis"]] },
  riskmod: { text: M.RISKS[1][1] + '.', facts: () => [['risk', 'moderate'], ['why', "autentikasi lemah"]] },
  risklow: { text: M.RISKS[2][1] + '.', facts: () => [['risk', 'low'], ['why', "dampak kecil bila dieksploitasi"]] },
  inputs5: { text: "Masukan dengan panjang berapa pun.", facts: s => { const k = M.hashAt(at(s, 'hash')).k; return [['input', esc(M.INPUTS5[k])], ['characters', M.INPUTS5[k].length]]; } },
  hasher5: { text: "SHA-256: instruksi yang sama untuk setiap masukan.", facts: () => [['output', `${M.HASH_BITS['SHA-256']} bits`]] },
  digest5: { text: "Digest: selalu 64 digit heksadesimal. Digit merah berbeda dari digest “apple”.", facts: s => { const k = M.hashAt(at(s, 'hash')).k; return [["digit berubah", `${M.DIFF5[k].length} dari 64`]]; } },
  bins6: { text: `${M.TOY_OUT} keluaran dari hash mainan ${M.TOY_BITS} bit.`, facts: () => [['outputs', `2^${M.TOY_BITS} = ${M.TOY_OUT}`]] },
  balls6: { text: "Kata-kata dijatuhkan ke keluaran yang ditunjuk hash-nya. Yang pertama jatuh di keluaran yang sudah terisi adalah tabrakan (merah).", facts: s => { const n = M.collideAt(at(s, 'collide')); return [["kata masuk", n], ["tabrakan pertama", n > M.FIRST6 ? `${M.WORDS6[M.FIRST6]} and ${M.WORDS6[M.PARTNER6]}` : "belum ada"]]; } },
  salt7: { text: "Salt acak yang unik untuk setiap pengguna, di-hash bersama kata sandi.", facts: () => M.USERS7.map(([u, s]) => [u, c(s)]) },
  table7: { text: "Direktori tersimpan. Tanpa salt, kata sandi yang sama tampak sebagai hash yang sama (merah).", facts: s => { const st = M.saltAt(at(s, 'salt')); return [['salted', st.salted ? "ya: hash berbeda" : "tidak: hash sama"]]; } },
  portal8: { text: `Serangan daring: tebakan pada portal login yang aktif. Akun terkunci setelah ${M.LOCK} percobaan tidak valid.`, facts: s => [['tried', `${M.triedOnline(at(s, 'onoff'))} of ${M.GUESS8.length}`], ['locked', M.triedOnline(at(s, 'onoff')) >= M.LOCK ? 'yes' : 'no']] },
  offline8: { text: "Serangan luring: hash curian di komputer penyerang sendiri. Tidak ada yang terkunci; setiap tebakan di-hash dan dibandingkan.", facts: () => [["hash curian", c(M.short(M.HASH8))], ['match', `guess ${M.HIT8 + 1}`]] },
  spray9: { text: `Password spraying: satu kata sandi umum (“${M.SPRAY.pw}”) terhadap banyak akun, sekali per akun.`, facts: () => [['accounts', M.SPRAY.users.length], ["berhasil pada", M.SPRAY.weak]] },
  stuff9: { text: "Credential stuffing: pasangan user:password bawaan (atau curian) dicoba pada satu perangkat.", facts: () => [['pairs', M.STUFF.pairs.length], ['worked', c(M.STUFF.pairs[M.STUFF.works].join(':'))]] },
  rainbow: { text: "Rainbow table: kata sandi umum yang di-hash lebih dulu, diurutkan menurut hash sehingga pencarian cepat.", facts: () => [['passwords', M.DICT10.length]] },
  captured: { text: "Hash yang ditangkap dari basis data yang bocor, dicari satu per satu; yang terakhir diberi salt.", facts: s => { const k = M.crackAt(at(s, 'crack')).k, b = M.BREACH10[k]; return [["menengadah", b ? b.u : "hash bersalt"], ['found', b ? (M.look10(b.h) ?? "tidak ada di tabel") : "tidak ada di tabel"]]; } },
  f_knowledge: { text: M.FACTORS[0][1] + ': ' + M.FACTORS[0][2] + '.', facts: () => [['factor', 'knowledge']] },
  f_possession: { text: M.FACTORS[1][1] + ': ' + M.FACTORS[1][2] + '.', facts: () => [['factor', 'possession']] },
  f_biometric: { text: M.FACTORS[2][1] + ': ' + M.FACTORS[2][2] + '.', facts: () => [['factor', 'biometric']] },
  f_location: { text: M.FACTORS[3][1] + ': ' + M.FACTORS[3][2] + '.', facts: () => [['factor', 'location']] },
  mfa: { text: "Autentikasi multifaktor: pintu memerlukan dua faktor terpisah, kata sandi dan kode ponsel.", facts: s => { const f = M.factorsAt(at(s, 'factors')); return [["faktor diberikan", (f.one > 0.5) + (f.two > 0.5)], ['door', f.open > 0.5 ? 'open' : 'shut']]; } },
  bars12: { text: `Berapa banyak kata sandi ${M.LEN12} karakter yang ada seiring penambahan himpunan karakter (tinggi: banyaknya digit pada jumlah itu).`, facts: () => M.SETS.map(([nm, n]) => [nm, M.sci(n ** M.LEN12)]) },
  lens12: { text: "Berapa banyak kata sandi yang ada seiring bertambahnya panjang, dengan semua 94 karakter.", facts: () => M.LENS12.map(L => [`${L} characters`, M.sci(94 ** L)]) },
  pol0: { text: "Penggunaan yang dapat diterima: apa yang diizinkan, dilarang, atau wajib pada perangkat organisasi.", facts: () => [['rules', M.POLICIES[0][1].length]] },
  pol1: { text: "Kata sandi: panjang, usia, pemakaian ulang, penyusunan, dan pengelola kata sandi.", facts: () => [['rules', M.POLICIES[1][1].length]] },
  pol2: { text: "Instalasi perangkat lunak: apa yang boleh dipasang pengguna, dan cara meminta lebih banyak.", facts: () => [['rules', M.POLICIES[2][1].length]] },
  scanner: { text: "Pemindaian: signature setiap berkas (hash-nya) dibandingkan dengan basis data.", facts: s => { const k = M.antimalAt(at(s, 'antimal')).k; return [['scanning', k >= 0 && k < M.FILES14.length ? c(M.FILES14[k][0]) : '—']]; } },
  sigdb: { text: "Basis data signature: hash malware yang dikenal.", facts: () => M.SIG14.map((h, i) => [`${i + 1}`, c(M.short(h))]) },
  quar: { text: "Karantina: berkas yang cocok diisolasi, lalu dihapus.", facts: () => [['quarantined', M.BAD14.filter(Boolean).length]] },
  patch: { text: `Eksploit yang sama terhadap versi ${M.PATCH.old} (belum ditambal) dan ${M.PATCH.fixed} (sudah ditambal).`, facts: () => [['unpatched', "diambil alih"], ['patched', 'unaffected']] },
  acl: { text: "ACL, dibaca dari atas. Aturan pertama yang cocok dengan paket yang menentukan; aturan terakhir menolak semua yang lain.", facts: s => { const k = M.fwAt(at(s, 'fw')).k; return [['packet', pk(M.PKTS15[k])], ["kecocokan pertama", `aturan ${M.FW15[k] + 1}: ${M.RULES15[M.FW15[k]][0]}`]]; } },
  hostfw: { text: `Firewall host di sekitar satu laptop, ${M.HOST15}: menyaring lalu lintas masuk dan keluar.`, facts: () => [['host', M.HOST15]] },
  pkts15: { text: "Paket masuk dan keluar. Yang diizinkan lewat (biru); yang ditolak berhenti di firewall (merah).", facts: s => { const k = M.fwAt(at(s, 'fw')).k; return [['result', M.RULES15[M.FW15[k]][0]]]; } },
  ioc_host: { text: "Berbasis host: ditemukan di log dan pengaturan konfigurasi.", facts: () => M.IOCS[0][3].map((l, i) => [`${i + 1}`, esc(l)]) },
  ioc_file: { text: "Berbasis berkas: ditemukan di berkas, biasanya executable.", facts: () => [['file', c(M.IOC_FILE.name)], ['hash', c(M.short(M.IOC_FILE.hash))], ["malware yang dikenal", M.KNOWN16.includes(M.IOC_FILE.hash) ? 'yes' : 'no']] },
  ioc_behavior: { text: "Berbasis perilaku: ditemukan di log autentikasi dan akses.", facts: () => M.IOCS[2][3].map((l, i) => [`${i + 1}`, esc(l)]) },
  dev17: { text: "Empat perangkat dan sumber daya yang dapat disisihkan masing-masing untuk alat deteksi (satuan hipotetis).", facts: () => M.DEV17.map(([, nm, cap]) => [nm, cap]) },
  sig17: { text: `Alat berbasis signature: ${M.TOOLS17.signature} satuan. Lebih cepat, sedikit positif palsu, lebih mudah dilewati.`, facts: () => [["berjalan di", list(M.DEV17.filter(d => d[2] >= M.TOOLS17.signature).map(d => d[1]))]] },
  ano17: { text: `Alat berbasis anomali: ${M.TOOLS17.anomaly} satuan. Lebih banyak sumber daya, menangkap apa yang tidak punya signature.`, facts: () => [["berjalan di", list(M.DEV17.filter(d => d[2] >= M.TOOLS17.anomaly).map(d => d[1]))]] },
  log18: { text: "Log autentikasi, baris demi baris. Baris merah termasuk pola serangan.", facts: s => { const n = M.authAt(at(s, 'authlog')).n, e = M.LOG18[Math.max(0, n - 1)]; return [['line', n], ['pattern', M.kindOf(e)]]; } },
  tally: { text: "Percobaan dikelompokkan menurut IP sumber: kegagalan, akun yang dicoba, detik dari yang pertama hingga terakhir.", facts: () => M.IP18.filter(r => r.kind !== 'normal').map(r => [r.ip, (r.users.size > 1 ? `${r.kind}: ${r.fails} gagal, ${r.users.size} akun` : `${r.kind}: ${r.fails} gagal, 1 akun`)]) },
};
