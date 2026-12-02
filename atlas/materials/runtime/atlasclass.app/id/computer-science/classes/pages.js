// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every program and every value comes from model.js (each one compiled and run by javac/java).
import * as M from './model.js';
import { ST } from './world.js';

const pre = lines => `<pre class="code">${lines.map(M.esc).join('\n')}</pre>`;
const c = s => `<code>${M.esc(s)}</code>`;
const ind = (lines, n = 2) => lines.map(l => l ? ' '.repeat(n) + l : l);
const P = M.P, last = a => a[a.length - 1];
const lvSteps = M.LV_TRACE.filter(t => t.line === 5);
const testTable = `<table class="data"><tr><th>panggilan</th><th>diharapkan</th><th>dikembalikan</th><th></th></tr>${M.TEST_RES.map(t => `<tr><td>${c(`percent(${t.a}, ${t.b})`)}</td><td>${t.e}</td><td>${t.got}</td><td>${t.pass ? 'pass' : 'fail'}</td></tr>`).join('')}</table>`;
const defTable = `<table class="data"><tr><th>field</th><th>tipe</th><th>nilai default</th></tr>${M.LAMP.map(f => `<tr><td>${c(f.n)}</td><td>${c(f.t)}</td><td>${c(f.d)}</td></tr>`).join('')}</table>`;
const bonusSteps = M.SC_TRACE.filter(t => t.line === 5).map(t => t.bonus);

export const PAGES = [
  {
    kicker: "Bab 3", title: "Pembuatan kelas", sub: "cetak biru dan objek yang dibuatnya",
    body: `
      <p class="lede"><b>Kelas</b> adalah cetak biru: data yang disimpan setiap objek dan hal-hal yang dapat dilakukannya. Setiap objek yang dibuat darinya adalah sebuah <b>instans</b> kelas itu, dengan nilai-nilainya sendiri.</p>
      <p>Berikut kelas kecil untuk seorang pemain dalam permainan (contoh yang dipakai sepanjang bab). Kelas ini menyimpan dua data, skor dan jumlah nyawa, dan memiliki sebuah konstruktor dan dua metode:</p>
      ${pre(M.BLUEPRINT)}
      <p>Gambar menjalankan tiga panggilan konstruktor, satu demi satu:</p>
      ${pre(M.STAMP_CALLS)}
      <p>Setiap ${c('new')} membuat objek yang terpisah, dengan ${c('score')} dan ${c('lives')} miliknya sendiri. ${c(M.STAMP[0].v)}, ${c(M.STAMP[1].v)}, dan ${c(M.STAMP[2].v)} tidak menyimpan objeknya sendiri: masing-masing menyimpan sebuah <b>referensi</b> ke satu objek (panahnya). Satu kelas, tiga objek, tiga keadaan yang berbeda.</p>
      <p>Unit 1 dan 2 memakai kelas yang ditulis orang lain (${c("Tali")}, ${c("Matematika")}). Bab ini adalah AP Computer Science A Unit 3, <b>Pembuatan Kelas</b>, 10–18% dari nilai pilihan ganda: merancang kelas dengan abstraksi (3.1) dan memikirkan dampak sebuah program (3.2); lalu menulisnya: anatominya (3.3), konstruktor (3.4), metode (3.5–3.6), variabel dan metode kelas (3.7), cakupan (3.8), dan ${c('this')} (3.9). Soal uraian 2, Class Design, meminta kamu menulis seluruh kelas seperti ini.</p>
      <p>Kelas Java juga dapat saling mewarisi; merancang dan menulis pewarisan berada di luar kursus AP, dan bab ini tidak memakainya.</p>`,
    cam: { target: [ST.stamp - 0.1, 0.2, 0], az: -8, el: 5, dist: 28 }, lit: 'objects', look: {}, scene: 'stamp',
    fig: "Satu kelas, tiga objek",
  },
  {
    kicker: '3.1', title: "Abstraksi", sub: "apa yang dilakukan, bukan bagaimana",
    body: `
      <p class="lede"><b>Abstraksi</b> mengurangi kerumitan dengan berfokus pada gagasan utama: ia menyembunyikan detail yang tidak penting bagi pertanyaan yang sedang dihadapi dan menyatukan detail yang penting.</p>
      <p><b>Abstraksi data</b> memisahkan arti sebuah data dari cara data itu direpresentasikan. ${c('score')} menamai sebuah bilangan; kode yang memakai ${c("Player")} bekerja dengan “skor” dan tidak pernah dengan cara penyimpanannya. Data dapat berupa satu variabel atau kumpulan data, seperti field sebuah kelas.</p>
      <p><b>Abstraksi prosedural</b> memberi nama pada sebuah proses, sehingga metode dapat dipakai dengan hanya mengetahui <i>apa</i> yang dilakukannya, bukan <i>bagaimana</i>. Pemanggil metode ini hanya memerlukan tanda tangannya dan apa yang dikembalikannya:</p>
      ${pre([M.SUM_SIG, '{', ...ind(M.SUM_LOOP), '}'])}
      <p>${c(M.SUM_CALL)} mengatur ${c('t')} menjadi ${M.SUM_T}. Kemudian programmer mengganti perulangan, yang menjumlahkan ${M.SUM_ADDS(M.SUM.n)} bilangan satu per satu, dengan rumus yang memakai tiga operasi yang sama (penjumlahan, perkalian, dan pembagian) berapa pun ${c('n')}:</p>
      ${pre([M.SUM_SIG, '{', ...ind(M.SUM_FORMULA), '}'])}
      <p>${c(`sumTo(${M.SUM.n})`)} tetap mengembalikan ${M.sumFormula(M.SUM.n)}. Karena tanda tangan dan apa yang dilakukan metode dipertahankan, isi dalamnya dapat berubah (lebih cepat, lebih efisien, lebih hemat penyimpanan) <b>tanpa memberi tahu pengguna metode</b>: tidak ada panggilan di mana pun yang perlu diubah. Gambar menjalankan kedua versi, menukar badan metode sementara tutupnya tertutup.</p>`,
    cam: { target: [ST.abstr - 0.4, 0.1, 0], az: -8, el: 6, dist: 28 }, lit: 'blackbox', look: {}, scene: 'abstr',
    fig: "Satu tanda tangan, dua badan",
  },
  {
    kicker: '3.1', title: "Merancang kelas", sub: "atribut dan perilaku, sebelum kode",
    body: `
      <p class="lede">Sebelum menulis kelas, rancanglah: <b>atribut</b> (data) dan <b>perilaku</b> (metode)-nya. Rancangan dapat ditulis dalam bahasa alami atau digambar sebagai diagram.</p>
      <p>Dalam bahasa alami: <i>seorang pemain memiliki skor, jumlah nyawa, dan posisi di papan; semua pemain berbagi hitungan berapa banyak yang telah dibuat. Pemain dapat melaporkan skornya, mendapat poin, dan memainkan satu ronde: melempar dadu, bergerak, dan memeriksa kemenangan.</i> Diagram dalam gambar mengatakan hal yang sama, dengan mendaftar setiap atribut dan perilaku.</p>
      <p><b>Atribut</b> adalah abstraksi data yang didefinisikan di dalam kelas, di luar metode atau konstruktor mana pun. <b>Variabel instans</b> adalah atribut yang nilainya unik untuk setiap instans (${c('score')} milik masing-masing pemain). <b>Variabel kelas</b> adalah atribut yang dibagi oleh semua instans (${c('count')} yang satu itu, 3.7).</p>
      <p><b>Dekomposisi metode</b> memecah perilaku yang lebih besar menjadi perilaku yang lebih kecil, satu metode untuk masing-masing:</p>
      ${pre([...M.PLAYROUND, '', ...M.HELPERS])}
      <p>Setiap bagian pendek dan bernama, serta dapat dipakai ulang: hal lain yang menggerakkan pemain memanggil ${c('move')} alih-alih mengulang kodenya. Abstraksi prosedural juga dapat mengambil apa yang dimiliki bersama oleh beberapa perilaku, untuk menggeneralisasi alih-alih menduplikasi kode. Pemakaian ulang mengelola kerumitan.</p>
      <p><b>Parameter menggeneralisasi</b> sebuah metode. ${c('addPoints(int pts)')} menambahkan poin sebanyak apa pun; tanpa parameter kamu memerlukan ${c('addTen()')}, ${c('addFifty()')}, dan seterusnya. Satu metode melayani seluruh rentang argumen.</p>`,
    cam: { target: [ST.design + 0.1, 0.3, 0], az: -8, el: 5, dist: 28 }, lit: 'decomp', look: {}, scene: 'design',
    fig: "Sebuah rancangan, dan sebuah perilaku yang didekomposisi",
  },
  {
    kicker: '3.2', title: "Dampak desain program", sub: "keandalan, pengaruh, dan hukum",
    body: `
      <p class="lede"><b>Keandalan sistem</b> adalah kemampuan program menjalankan tugasnya sesuai harapan, pada kondisi yang dinyatakan, tanpa kegagalan. Programmer membuatnya seandal mungkin dengan mengujinya pada berbagai kondisi.</p>
      <p>Metode ini dimaksudkan untuk memberikan sebuah bagian sebagai persentase dari keseluruhan (kondisi yang dinyatakan: ${c('whole')} lebih besar dari 0):</p>
      ${pre([M.PCT_SIG, '{', '  ' + M.PCT_BUG, '}'])}
      ${testTable}
      <p>${M.TEST_RES.findIndex(t => !t.pass)} tes pertama lulus, dan penguji yang berhenti di situ akan menganggapnya selesai. Sisanya gagal: ${c("bagian / keseluruhan")} adalah pembagian bilangan bulat, yang hasilnya 0 setiap kali bagian lebih kecil dari keseluruhan. ${M.TESTS_FAILED} dari ${M.TESTS.length} gagal. Dengan mengalikan lebih dulu, ${c(M.PCT_FIX)}, lulus semua ${M.TESTS.length}.</p>
      <p>Program berdampak pada <b>masyarakat, ekonomi, dan budaya</b>, yang bermanfaat maupun yang merugikan. Program yang ditulis untuk memenuhi kebutuhan atau menyelesaikan masalah dapat memiliki <b>pengaruh merugikan yang tidak disengaja</b> di luar tujuan semula: sebuah aplikasi pencari rute hipotetis, yang dibuat untuk menghemat waktu pengemudi, mengalihkan lalu lintas padat ke jalan permukiman yang sepi.</p>
      <p><b>Masalah hukum dan kekayaan intelektual</b>: programmer sering memakai ulang kode yang diterbitkan orang lain sebagai <b>sumber terbuka</b>, bebas dipakai (sesuai ketentuan lisensinya). Kode yang tidak diterbitkan sebagai sumber terbuka adalah milik pemiliknya: memakainya memerlukan <b>izin</b> pemilik, dan sering kali membelinya, sebelum masuk ke programmu.</p>`,
    cam: { target: [ST.impact, -0.2, 0], az: -6, el: 6, dist: 28 }, lit: 'tests', look: {}, scene: 'impact',
    fig: "Diuji pada berbagai kondisi",
  },
  {
    kicker: '3.3', title: "Anatomi sebuah kelas", sub: "public, private, dan enkapsulasi",
    body: `
      <p class="lede"><b>Enkapsulasi data</b> menjaga detail implementasi sebuah kelas tersembunyi dari kelas lain. Kata kunci ${c('public')} dan ${c('private')} menentukan siapa yang dapat mengakses sebuah kelas, datanya, konstruktornya, dan metodenya.</p>
      <p>${c('private')} membatasi akses pada kelas yang mendeklarasikannya; ${c('public')} mengizinkan akses dari kelas di luarnya. Dalam kursus ini, <b>kelas selalu ${c('public')}</b> dan dideklarasikan dengan kata kunci ${c('class')}, dan <b>konstruktor selalu ${c('public')}</b>.</p>
      <p><b>Variabel instans</b> milik objek: setiap objek memiliki salinannya sendiri. Untuk mengenkapsulasinya, jaga akses tetap di dalam kelas: deklarasikan sebagai ${c('private')} kecuali spesifikasi kelas menyatakan lain.</p>
      <p>Metode dapat berupa keduanya. Metode ${c('public')} dapat dipanggil dari dalam maupun luar kelas; metode ${c('private')} (seperti ${c('rollDie')} di halaman sebelumnya) hanya dari dalamnya.</p>
      <p>Pada gambar, kode di kelas lain mencoba kedua jalan masuk:</p>
      ${pre(M.ANAT_CALLS)}
      <p>Baris kedua tidak dapat dikompilasi: <i>${M.ANAT_ERR}</i>. Baris ketiga lewat metode public, sebuah pintu di dinding, dan ${c('score')} menjadi ${P.s + M.ANAT.add}. Hanya metode milik ${c("Player")} yang menyentuh field-nya, sehingga ia dapat memeriksa atau mengubah cara penyimpanannya tanpa merusak kelas lain mana pun.</p>`,
    cam: { target: [ST.anatomy - 0.1, 0.4, 0], az: -10, el: 8, dist: 28 }, lit: 'doors', look: {}, scene: 'anatomy',
    fig: "Field private, pintu public",
  },
  {
    kicker: '3.4', title: "Konstruktor", sub: "mengatur keadaan pertama sebuah objek",
    body: `
      <p class="lede"><b>Keadaan</b> (state) sebuah objek adalah atribut-atributnya beserta nilainya pada waktu tertentu, yang ditentukan oleh variabel instansnya. Seorang pemain <i>memiliki</i> skor dan <i>memiliki</i> nyawa: hubungan <b>has-a</b>.</p>
      <p><b>Konstruktor</b> mengatur keadaan awal sebuah objek, yang sebaiknya mencakup nilai awal untuk setiap variabel instans. Namanya sama dengan nama kelas dan tidak memiliki tipe kembalian:</p>
      ${pre(M.CTOR)}
      <p>Ketika ${c(M.CTOR_CALL)} berjalan, gambar menunjukkan tiap langkahnya:</p>
      <ol><li>${c('new')} mengalokasikan memori untuk objek ${c("Player")} baru (field-nya dimulai dari 0).</li>
      <li>Parameter konstruktor menerima argumen: ${c('s')} adalah ${P.s}, ${c('l')} adalah ${P.l}.</li>
      <li>Badannya menyalin nilai-nilai itu ke field: ${c('score')} menjadi ${P.s}, ${c('lives')} ${P.l}.</li>
      <li>Parameter menghilang, dan referensi ke objek baru dikembalikan lalu disimpan di ${c('p')}.</li></ol>
      <p>Parameter konstruktor, jika ada, menyediakan data untuk menginisialisasi variabel instans.</p>`,
    cam: { target: [ST.ctor - 0.2, 0.6, 0], az: -8, el: 5, dist: 28 }, lit: 'cobj', look: {}, scene: 'ctor',
    fig: "new Player(40, 3), langkah demi langkah",
  },
  {
    kicker: '3.4', title: "Konstruktor default", sub: "ketika tidak ada konstruktor yang ditulis",
    body: `
      <p class="lede">Jika sebuah kelas sama sekali tidak memiliki konstruktor, Java menyediakan satu tanpa parameter, yaitu <b>konstruktor default</b>, dan setiap variabel instans mendapat <b>nilai default</b> sesuai tipenya.</p>
      ${pre([...M.LAMP_CLASS, '', M.LAMP_CALL])}
      ${defTable}
      <p>Bilangan dimulai dari nol, boolean ${c('false')}, dan setiap tipe referensi (${c("Tali")}, atau kelas apa pun) ${c('null')}: ${c('m.room')} belum merujuk ke objek apa pun.</p>
      <p>Java menyediakan konstruktor default hanya jika kelas tidak memilikinya. ${c("Player")} memiliki konstruktor sendiri, sehingga ${c(M.NO_DEFAULT.code)} tidak dapat dikompilasi (<i>${M.NO_DEFAULT.err}</i>).</p>`,
    cam: { target: [ST.defaults - 0.2, 0.3, 0], az: -8, el: 5, dist: 28 }, lit: 'lamp', look: {}, scene: 'defaults',
    fig: "Nilai default",
  },
  {
    kicker: '3.5', title: "Metode yang mengembalikan nilai", sub: "void dan non-void",
    body: `
      <p class="lede">Metode <b>void</b> tidak mengembalikan nilai: headernya memiliki ${c('void')} sebelum nama metode. Metode <b>non-void</b> mengembalikan satu nilai: headernya memiliki tipe kembalian sebagai ganti ${c('void')}.</p>
      <p>Dalam metode non-void, ekspresi ${c('return')} yang kompatibel dengan tipe kembalian dievaluasi dan nilainya dikembalikan: <b>return by value</b>.</p>
      ${pre(M.LEVEL)}
      <p>Kata kunci ${c('return')} mengirim aliran kendali kembali ke tempat metode (atau konstruktor) dipanggil. ${c('return')} di dalam pernyataan seleksi atau iterasi menghentikan pernyataan itu dan langsung keluar dari metode. Telusuri ${c(M.LEVEL_CALL)}:</p>
      <ul>${lvSteps.map(t => `<li>${c('level')} adalah ${t.level}: ${M.LV.points} &lt; ${t.level * M.LV.step} adalah ${t.test}${t.test ? `, jadi ${c("return level;")} mengirim kembali ${t.level}` : ''}.</li>`).join('')}</ul>
      <p>${c('lv')} adalah ${M.LV_RET}. Perulangan tidak pernah memeriksa kondisinya lagi, dan ${c(`return ${M.LV.top};`)} tidak berjalan pada panggilan ini.</p>
      <p>Kode yang ditempatkan berurutan setelah ${c('return')} tidak akan pernah dieksekusi. Java menolak mengompilasi pernyataan tepat setelah ${c('return')} dalam blok yang sama (<i>${M.UNREACH.err}</i>):</p>
      ${pre(M.UNREACH.code)}`,
    cam: { target: [ST.ret - 0.2, 0.6, 0], az: -8, el: 5, dist: 28 }, lit: 'lret', look: {}, scene: 'ret',
    fig: "return, keluar dari perulangan",
  },
  {
    kicker: '3.5', title: "Accessor dan mutator", sub: "membaca field, mengubah field",
    body: `
      <p class="lede">Metode <b>accessor</b> memungkinkan objek dari kelas lain memperoleh salinan nilai variabel instans atau variabel kelas. Metode ini non-void.</p>
      <p>Metode <b>mutator</b> (modifier) mengubah nilai variabel instans atau variabel kelas. Sering kali void.</p>
      ${pre(["public int getScore()", '{', "  return score;", '}', '', "public void addPoints(int pts)", '{', "  score += pts;", '}', '', "public void loseLife()", '{', '  lives--;', '}'])}
      <p>Gambar menjalankan:</p>
      ${pre(M.AM_CALLS)}
      <p>${c(`addPoints(${M.AM.add})`)} adalah mutator: ${c('score')} berubah dari ${M.AM_TRACE[0].score} menjadi ${M.AM_TRACE[1].score}. ${c('getScore()')} adalah accessor: ${c('s')} mendapat salinan, ${M.AM_TRACE[2].s}, dan mengubah ${c('s')} kemudian tidak akan menyentuh objeknya. ${c('loseLife()')} adalah mutator: ${c('lives')} berubah dari ${M.AM_TRACE[2].lives} menjadi ${M.AM_TRACE[3].lives}.</p>
      <p>Field private ditambah accessor dan mutator adalah enkapsulasi yang bekerja: kelas lain hanya dapat membaca dan mengubah seorang pemain dengan cara yang diizinkan kelas (${c('lives')} hanya dapat turun, satu per satu, lewat ${c('loseLife()')}).</p>`,
    cam: { target: [ST.accmut - 0.2, 0.2, 0], az: -8, el: 5, dist: 28 }, lit: 'amobj', look: {}, scene: 'accmut',
    fig: "Sebuah mutator, sebuah accessor, sebuah mutator",
  },
  {
    kicker: '3.5', title: "Parameter primitif", sub: "parameter mendapat salinan",
    body: `
      <p class="lede">Metode yang memiliki parameter menerima nilai lewat parameter itu dan memakainya untuk mengerjakan tugasnya. Ketika argumen adalah nilai primitif, parameter diinisialisasi dengan <b>salinan</b> nilai itu.</p>
      <p>Misalkan ${c('addPoints')} ditulis seperti ini, dengan mengatur ulang parameternya di akhir:</p>
      ${pre(M.PR_METHOD)}
      ${pre(M.PR_CALLS)}
      <p>Panggilan menyalin ${M.PR.bonus} dari ${c('bonus')} ke ${c('pts')}. ${c("score += pts;")} membuat skor menjadi ${M.PR_SCORE}. ${c("pts = 0;")} hanya mengubah salinannya: <b>perubahan pada parameter tidak berpengaruh pada argumen</b>. Ketika metode selesai, ${c('pts')} hilang, dan baris terakhir mencetak ${M.PR_PRINT}.</p>`,
    cam: { target: [ST.prim - 0.2, 0.3, 0], az: -8, el: 5, dist: 28 }, lit: 'pframe', look: {}, scene: 'prim',
    fig: "Sebuah salinan nilai",
  },
  {
    kicker: '3.6', title: "Meneruskan referensi", sub: "panah kedua ke objek yang sama",
    body: `
      <p class="lede">Ketika argumen adalah referensi objek, parameter diinisialisasi dengan <b>salinan referensi itu</b>. Tidak dibuat salinan objek yang baru dan independen: parameter dan argumen merujuk ke objek yang sama.</p>
      <p>Jika objek itu mutable, metode dapat memakai referensi tersebut untuk mengubah keadaannya. Dalam kelas ${c("Coach")}:</p>
      ${pre(M.REF_METHOD)}
      ${pre(["Coach coach = new Coach();", ...M.REF_CALLS])}
      <ul><li>Panggilan menyalin referensi milik ${c('p')} ke ${c('q')}: dua panah, satu objek.</li>
      <li>${c(`q.addPoints(${M.REF.add});`)} mengubah objek itu. ${c('p')} melihatnya: skornya kini ${M.REF_PRINT}.</li>
      <li>${c(`q = new Player(${M.REF.s2}, ${M.REF.l2});`)} hanya menggeser panah milik ${c('q')}, ke objek baru. ${c('p')} tidak tersentuh.</li>
      <li>${c(`q.addPoints(${M.REF.add2});`)} mengubah objek baru (score ${M.REF_B}), bukan milik ${c('p')}.</li>
      <li>${c('train')} selesai, ${c('q')} menghilang, dan tidak ada lagi yang merujuk ke pemain kedua. Program mencetak ${M.REF_PRINT}.</li></ul>
      <p>Mengubah objek lewat parameter terlihat oleh pemanggil; menugaskan ulang parameter tidak terlihat. Praktik yang baik adalah tidak mengubah objek mutable yang diteruskan sebagai parameter kecuali spesifikasi mengharuskannya.</p>`,
    cam: { target: [ST.ref - 0.2, 0.3, 0], az: -8, el: 5, dist: 28 }, lit: 'rframe', look: {}, scene: 'ref',
    fig: "Dua panah, satu objek",
  },
  {
    kicker: '3.6', title: "Mengembalikan referensi", sub: "dan menyalin apa yang masuk",
    body: `
      <p class="lede">Ketika ekspresi return sebuah metode bernilai referensi objek, yang dikembalikan adalah <b>referensi</b> itu, bukan referensi ke salinan baru objeknya.</p>
      ${pre(M.TEAM)}
      ${pre(M.RR_CALLS)}
      <p>${c('t.getCaptain()')} mengembalikan referensi yang disimpan di ${c('captain')}, sehingga ${c('c')} merujuk ke kapten milik tim itu sendiri. ${c(`c.addPoints(${M.RR.add});`)} mengubah satu pemain itu, dan baris terakhir mencetak ${M.RR_PRINT}.</p>
      <p>Kehati-hatian yang sama berlaku untuk apa yang masuk (3.4). Ketika <b>objek mutable menjadi parameter konstruktor</b>, variabel instans sebaiknya diinisialisasi dengan <b>salinan</b>-nya, agar tidak menyimpan referensi ke objek milik pemanggil dan metode kelas tidak dapat mengubah aslinya. Dengan accessor ${c('getLives')} di ${c("Player")}:</p>
      ${pre(M.TEAM_COPY)}
      <p>Sebuah metode dapat memakai field dan metode private dari objek parameter hanya jika parameter itu bertipe sama dengan kelas metode itu sendiri. Di dalam ${c("Player")} ini dapat dikompilasi:</p>
      ${pre(M.BEATS)}
      <p>Di dalam ${c("Team")}, ${c("return captain.score;")} tidak (<i>${M.PEEK.err}</i>): ${c("Team")} harus memanggil ${c('captain.getScore()')}.</p>`,
    cam: { target: [ST.retref - 0.2, 0.4, 0], az: -8, el: 5, dist: 28 }, lit: 'captain', look: {}, scene: 'retref',
    fig: "Referensi yang dikembalikan",
  },
  {
    kicker: '3.7', title: "Variabel kelas", sub: "static: satu salinan, dibagi bersama",
    body: `
      <p class="lede"><b>Variabel kelas</b> milik kelas: semua objek kelas itu berbagi <b>satu salinan</b>. Variabel ini dideklarasikan dengan kata kunci ${c('static')} sebelum tipenya.</p>
      ${pre(M.COUNT_CLASS)}
      <p>Setiap objek mendapat ${c('score')} dan ${c('lives')} sendiri, tetapi hanya ada satu ${c('count')}, yang disimpan bersama kelas. Setiap panggilan konstruktor menambahkan 1 padanya, sehingga setelah tiga panggilan pada gambar nilainya ${M.countAfter(M.STAMP.length)}.</p>
      ${pre(M.STAMP_CALLS)}
      <p>Variabel kelas ${c('public')} diakses dari luar kelas dengan <b>nama kelas</b> dan operator titik, karena ia milik kelas, bukan milik objek mana pun. Variabel yang dideklarasikan ${c('final')} tidak dapat diubah:</p>
      ${pre([`public static final int ${M.COUNT_FINAL.name} = ${M.COUNT_FINAL.v};`])}
      <p>Kelas mana pun dapat membaca ${c(`Player.${M.COUNT_FINAL.name}`)} (nilainya ${M.COUNT_FINAL.v}); tidak ada kode yang dapat mengubahnya. ${c('count')} bersifat private, sehingga kelas lain membacanya lewat metode kelas (halaman berikutnya).</p>`,
    cam: { target: [ST.statv - 0.1, 0.2, 0], az: -8, el: 5, dist: 28 }, lit: 'countcell', look: {}, scene: 'statv',
    fig: "Satu hitungan untuk setiap Player",
  },
  {
    kicker: '3.7', title: "Metode kelas", sub: "metode static, dan apa yang dapat dijangkaunya",
    body: `
      <p class="lede"><b>Metode kelas</b> (dideklarasikan ${c('static')}) juga milik kelas, dan dipanggil dengan nama kelas: ${c('Player.getCount()')} mengembalikan ${M.countAfter(M.STAMP.length)}.</p>
      ${pre(M.STATM)}
      <p>Metode kelas <b>dapat</b> mengakses dan mengubah variabel kelas, dan memanggil metode kelas lain: ${c('getCount')} mengembalikan ${c('count')}.</p>
      <p>Metode kelas <b>tidak dapat</b> mengakses atau mengubah variabel instans, atau memanggil metode instans, kecuali jika diberi sebuah instans kelas lewat parameter. ${c('reset')} tidak dapat dikompilasi (<i>${M.STATM_ERR}</i>): ada tiga ${c('score')}, dan metode kelas tidak punya objek sendiri untuk menentukan milik siapa.</p>
      <p>${c('doubled')} diberi satu: lewat ${c('q')} ia memanggil ${c('getScore()')} pada pemain itu. ${c(`Player.doubled(${M.STAMP[1].v})`)} mengembalikan 2 × ${M.STAMP[1].s} = ${M.STATM_DOUBLED}.</p>`,
    cam: { target: [ST.statm - 0.1, 0.2, 0], az: -8, el: 5, dist: 28 }, lit: 'smreach', look: {}, scene: 'statm',
    fig: "Apa yang dapat dijangkau metode kelas",
  },
  {
    kicker: '3.8', title: "Cakupan", sub: "di mana variabel dapat dipakai",
    body: `
      <p class="lede"><b>Variabel lokal</b> dideklarasikan di header atau badan sebuah blok kode, dan hanya dapat dipakai di blok tempat ia dideklarasikan.</p>
      <p>Konstruktor dan metode adalah blok, sehingga <b>parameternya juga variabel lokal</b>: hanya dapat dipakai di dalam konstruktor atau metode itu. Variabel lokal tidak dapat dideklarasikan ${c('public')} atau ${c('private')}.</p>
      ${pre(M.BONUS)}
      <p>Gambar menjalankan ${c(M.SC_CALL)} pada pemain dengan score ${P.s}:</p>
      <ul><li>${c('level')} (sebuah parameter) muncul ketika panggilan dimulai, berisi ${M.SC.level}.</li>
      <li>${c('bonus')} muncul pada deklarasinya, dan hidup sampai metode berakhir.</li>
      <li>${c('k')}, yang dideklarasikan di header ${c('for')}, hanya ada di dalam perulangan. ${c('bonus')} menjadi ${bonusSteps.join(', then ')}; lalu ${c(`k <= level`)} bernilai false dan ${c('k')} hilang. ${c(M.K_AFTER.line)} setelah perulangan tidak akan dapat dikompilasi (<i>${M.K_AFTER.err}</i>).</li>
      <li>${c("score += bonus;")} membuat score menjadi ${M.SC_SCORE}. Ketika metode berakhir, ${c('level')} dan ${c('bonus')} lenyap; field ${c('score')}, bagian dari objek, tetap ada.</li></ul>`,
    cam: { target: [ST.scope - 0.1, 0.4, 0], az: -8, el: 5, dist: 28 }, lit: 'sframe', look: {}, scene: 'scope',
    fig: "Variabel lokal, ada selama blok-nya berjalan",
  },
  {
    kicker: '3.8', title: "Shadowing", sub: "parameter dengan nama field",
    body: `
      <p class="lede">Ketika variabel lokal atau parameter memiliki nama yang sama dengan variabel instans, di dalam metode atau konstruktor itu nama tersebut merujuk ke <b>variabel lokal</b>, bukan variabel instans.</p>
      <p>Menamai parameter konstruktor sama dengan field-nya enak dibaca, tetapi:</p>
      ${pre(M.SHADOW)}
      ${pre(M.SH_CALLS)}
      <p>Di dalam konstruktor, ${c('score')} berarti parameter. ${c("score = score;")} menugaskan parameter ke dirinya sendiri; field tidak pernah diatur dan tetap pada nilai default-nya. Program mencetak ${M.SH_PRINT[0]}.</p>
      <p>Kode ini dikompilasi tanpa keluhan: kesalahannya baru terlihat saat program berjalan. Halaman berikutnya memperbaikinya.</p>`,
    cam: { target: [ST.shadow + 0.3, 0.4, 0], az: -8, el: 5, dist: 28 }, lit: 'shframe', look: { fix: 0 }, scene: 'shadow',
    fig: "score = score;",
  },
  {
    kicker: '3.9', title: "Kata kunci this", sub: "referensi ke objek saat ini",
    body: `
      <p class="lede">Di dalam metode instans atau konstruktor, kata kunci <b>${c('this')}</b> adalah variabel khusus yang menyimpan referensi ke <b>objek saat ini</b>: objek yang metode atau konstruktornya sedang dipanggil.</p>
      ${pre(M.THIS)}
      <p>${c('this.score')} adalah field milik objek yang sedang dibuat; ${c('score')} saja tetap parameter. Sekarang field mendapat ${P.s} dan ${P.l}, dan program mencetak ${M.SH_PRINT[1]}. Pada gambar, ${c('this')} adalah panah dari dalam panggilan ke objek itu sendiri.</p>
      <p>${c('this')} juga dapat meneruskan objek saat ini sebagai argumen. Sebuah ${c("Player")} dapat menyerahkan dirinya kepada pelatih (halaman 3.6):</p>
      ${pre(M.ASK)}
      <p>${c("p.askCoach(new Coach())")} melatih ${c('p')} sendiri: score-nya menjadi ${M.REF_PRINT}.</p>
      <p><b>Metode kelas tidak punya ${c('this')}</b>: metode itu tidak dipanggil pada suatu objek. Memakainya di dalam metode kelas tidak dapat dikompilasi (<i>${M.STATIC_THIS.err}</i>).</p>`,
    cam: { target: [ST.shadow + 0.3, 0.4, 0], az: -8, el: 5, dist: 28 }, lit: 'shobj', look: { fix: 1 }, scene: 'shadow',
    fig: "this.score = score;",
  },
];

// breakdowns: one per assembly; facts are live where the figure moves
const stamp = s => M.stampAt(M.U(s, 'stamp'));
export const PLATES = {
  blueprint: { text: "Kelas: cetak biru yang menamai data yang disimpan setiap Player (score, lives), konstruktor yang mengaturnya, dan metode yang memakainya. Kelas tidak menyimpan score sendiri.", facts: () => [['fields', "score, lives"], ['constructor', 'Player(int s, int l)'], ['methods', "getScore, addPoints"]] },
  objects: { text: "Setiap new membuat objek terpisah: score dan lives miliknya sendiri, diatur oleh konstruktor dari argumen.", facts: s => { const k = stamp(s).k; return M.STAMP.map((o, i) => [o.v, i <= k ? `score ${o.s}, lives ${o.l}` : '—']); } },
  refs: { text: "Variabel bertipe kelas menyimpan referensi ke objek (panah), bukan objeknya.", facts: () => M.STAMP.map(o => [o.v, `→ Player yang dibuat oleh new Player(${o.s}, ${o.l})`]) },
  blackbox: { text: "Metode, dilihat dari luar: tanda tangan dan apa yang dilakukannya. Badannya dapat berubah tanpa pemanggil mana pun berubah.", facts: s => { const a = M.abstrAt(M.U(s, 'abstr')); return [['signature', M.SUM_SIG], ["badan sekarang", a.body ? 'formula' : 'loop'], [`sumTo(${M.SUM.n})`, String(M.SUM_T)]]; } },
  callsite: { text: "Panggilan: sebuah argumen masuk, sebuah nilai kembali. Pemanggil tidak pernah melihat caranya.", facts: () => [['call', M.SUM_CALL], ['t', String(M.SUM_T)]] },
  diagram: { text: "Rancangan: setiap atribut dan setiap perilaku kelas, sebelum ada kode.", facts: () => [['attributes', String(M.DIAGRAM.attrs.length)], ['behaviors', String(M.DIAGRAM.behaviors.length)]] },
  decomp: { text: "Dekomposisi metode: playRound dibangun dari tiga metode yang lebih kecil, masing-masing dengan satu tugas.", facts: s => { const k = M.designAt(M.U(s, 'design')).k; return [["playRound memanggil", M.PARTS.join(', ')], ['now', k >= 0 ? M.PARTS[k] : '—']]; } },
  pct: { text: "Metode yang diuji. part / whole adalah pembagian bilangan bulat: 0 setiap kali part lebih kecil dari whole.", facts: () => [['bug', M.PCT_BUG], ['fix', M.PCT_FIX]] },
  tests: { text: "Tes pada berbagai kondisi. Yang tipikal lulus; yang bagiannya lebih kecil dari keseluruhan menemukan bug-nya.", facts: s => { const t = M.impactAt(M.U(s, 'impact')); const r = M.TEST_RES[Math.max(t.k, 0)]; return [['test', `percent(${r.a}, ${r.b})`], ['expected', String(r.e)], ['returned', String(r.got)], ["gagal di semua", `${M.TESTS_FAILED} of ${M.TESTS.length}`]]; } },
  shell: { text: "Field objek bersifat private: hanya kode di dalam kelas Player yang dapat memakainya.", facts: s => [['score', String(M.anatAt(M.U(s, 'anatomy')).done > 0.5 ? P.s + M.ANAT.add : P.s)], ['lives', String(P.l)]] },
  doors: { text: "Metode public adalah pintunya: kelas lain mencapai field hanya lewat metode itu.", facts: () => [['public', 'getScore(), addPoints(int pts)'], ['private', "score, lives"]] },
  caller: { text: "Kode di kelas lain. p.score ditolak saat kompilasi; p.addPoints diizinkan.", facts: () => [["p.score += 10", "tidak dapat dikompilasi"], [`p.addPoints(${M.ANAT.add})`, `score ${P.s + M.ANAT.add}`]] },
  cobj: { text: "Memori yang dialokasikan new untuk objek. Field-nya dimulai dari nilai default; badan konstruktor mengaturnya.", facts: s => { const c = M.ctorAt(M.U(s, 'ctor')); return [['score', String(c.s > 0.98 ? P.s : 0)], ['lives', String(c.l > 0.98 ? P.l : 0)]]; } },
  cframe: { text: "Parameter konstruktor: variabel lokal yang menyimpan argumen, ada hanya selama konstruktor berjalan.", facts: () => [['s', String(P.s)], ['l', String(P.l)]] },
  cvar: { text: "p menerima referensi yang dikembalikan oleh panggilan konstruktor.", facts: s => [['p', M.ctorAt(M.U(s, 'ctor')).ref > 0.5 ? "→ Player baru" : "belum diatur"]] },
  lamp: { text: "Tidak ada konstruktor yang ditulis, jadi konstruktor default Java membuat objek ini: setiap field bernilai default tipenya.", facts: () => M.LAMP.map(f => [`${f.t} ${f.n}`, f.d]) },
  lvar: { text: "m merujuk ke Lamp baru.", facts: () => [['m', "→ Lamp"]] },
  lframe: { text: "Parameter dan variabel lokal milik panggilan, berganti mengikuti penelusuran.", facts: s => { const r = M.retAt(M.U(s, 'ret')), t = r.k >= 0 ? M.LV_TRACE[r.k] : null; return [['points', String(M.LV.points)], ['level', t ? String(t.level) : '—'], ['line', t ? M.LEVEL[t.line].trim() : '—']]; } },
  lret: { text: "return mengirim nilai kembali ke pemanggilan dan keluar dari metode, perulangan dan semuanya.", facts: () => [['returned', String(M.LV_RET)], ["pemeriksaan perulangan", String(M.LV_TRACE.filter(t => t.line === 3).length)]] },
  amobj: { text: "Objek: field-nya berubah hanya lewat mutator-nya.", facts: s => { const a = M.accmutAt(M.U(s, 'accmut')), t = M.amNow(a); return [['score', String(t.score)], ['lives', String(t.lives)]]; } },
  amvars: { text: "p menyimpan referensi; s menyimpan salinan score, sebuah int tersendiri.", facts: () => [['s', String(M.AM_TRACE[2].s)]] },
  pobj: { text: "score objek bertambah sebesar poin.", facts: () => [["score sesudah", String(M.PR_SCORE)]] },
  pcaller: { text: "bonus milik pemanggil: metode mendapat salinan nilainya, jadi bonus tidak berubah.", facts: () => [['bonus', String(M.PR.bonus)], ['printed', String(M.PR_PRINT)]] },
  pframe: { text: "pts: salinan nilai bonus. Mengaturnya ke 0 tidak mengubah apa pun di luar metode.", facts: s => { const r = M.primAt(M.U(s, 'prim')); return [['pts', r.k >= 4 ? '0' : r.k >= 2 ? String(M.PR.bonus) : '—']]; } },
  rA: { text: "Player milik p. Diubah lewat q, jadi p melihat perubahannya.", facts: () => [['score', `${P.s} → ${M.REF_PRINT}`]] },
  rB: { text: "Player yang dibuat di dalam train. Hanya q yang merujuk ke sana; ketika train selesai, tidak ada lagi.", facts: () => [['score', `${M.REF.s2} → ${M.REF_B}`]] },
  rp: { text: "p: panahnya tidak pernah bergerak.", facts: () => [['printed', String(M.REF_PRINT)]] },
  rframe: { text: "q: salinan referensi p. Menugaskan ulang q hanya menggeser panah q.", facts: s => { const r = M.refAt(M.U(s, 'ref')); return [["q merujuk ke", r.k >= 3 ? "Player baru" : r.k >= 1 ? "Player milik p" : '—']]; } },
  team: { text: "Team: field captain-nya menyimpan referensi ke sebuah Player.", facts: () => [['captain', "→ sebuah Player"]] },
  captain: { text: "Satu Player, dijangkau dua cara: lewat captain milik t dan lewat c. Perubahan lewat salah satunya adalah perubahan padanya.", facts: s => { const r = M.retrefAt(M.U(s, 'retref')); return [['score', String(r.k >= 2 ? M.RR_PRINT : M.RR.s)]]; } },
  rvars: { text: "t merujuk ke tim; c mendapat referensi yang dikembalikan getCaptain.", facts: () => [['printed', String(M.RR_PRINT)]] },
  classplate: { text: "Kelas, dengan satu variabel kelasnya count.", facts: () => [['declaration', "private static int count = 0;"]] },
  countcell: { text: "count: satu salinan, milik kelas. Setiap panggilan konstruktor menambahkan 1.", facts: s => { const st = M.statvAt(M.U(s, 'statv')); return [["objek dibuat", String(st.k < 0 ? 0 : st.k + (st.p > 0.5 ? 1 : 0))]]; } },
  sobjs: { text: "Setiap objek memiliki variabel instansnya sendiri, dan tidak ada yang memiliki count sendiri.", facts: () => M.STAMP.map(o => [o.v, `score ${o.s}, lives ${o.l}`]) },
  smclass: { text: "Kelas: variabel kelas count dan metode kelasnya.", facts: () => [['count', String(M.countAfter(M.STAMP.length))]] },
  smobjs: { text: "Tiga objek, tiga score. Metode kelas tidak dapat menentukan milik siapa tanpa parameter.", facts: () => M.STAMP.map(o => [o.v, `score ${o.s}`]) },
  smreach: { text: "Apa yang dapat dijangkau metode kelas: variabel dan metode kelas secara langsung; variabel dan metode instans hanya lewat parameter.", facts: s => { const k = M.statmAt(M.U(s, 'statm')).k; return [['now', ["getCount: count", "reset: ditolak", `doubled(${M.STAMP[1].v}): ${M.STATM_DOUBLED}`][Math.max(k, 0)]]]; } },
  sobj: { text: "Objek: score adalah field, jadi bertahan melampaui panggilan.", facts: () => [['score', `${P.s} → ${M.SC_SCORE}`]] },
  sframe: { text: "Variabel lokal milik panggilan. level dan bonus hidup selama seluruh metode; k hanya di dalam perulangan for.", facts: s => { const r = M.scopeAt(M.U(s, 'scope')), t = r.k >= 0 ? M.SC_TRACE[r.k] : null; return [['level', t && t.level !== undefined ? String(t.level) : '—'], ['bonus', t && t.bonus !== undefined ? String(t.bonus) : '—'], ['k', t && t.k !== undefined ? String(t.k) : '—']]; } },
  shobj: { text: "Objek yang sedang dibuat: field-nya hanya diatur jika konstruktor menyebutkannya.", facts: (s, look) => [['printed', `${M.SH_PRINT[0]} dengan score = score; ${M.SH_PRINT[1]} dengan this.score = score;`]] },
  shframe: { text: "Parameter score dan lives menutupi (shadow) field; this adalah referensi ke objek yang sedang dibuat.", facts: () => [['score', String(P.s)], ['lives', String(P.l)]] },
  shvar: { text: "p mendapat referensi ke Player baru.", facts: () => [['p', "→ Player baru"]] },
};
