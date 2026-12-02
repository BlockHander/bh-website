// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every program and every value comes from model.js; each snippet was compiled and run (Java 8).
import * as M from './model.js';
import { ST } from './world.js';
import { esc } from '../cs.js';

// a listing, with what each line prints (or a note) as a comment beside it
const pre = (lines, notes = []) => `<pre class="code">${lines.map((l, i) => esc(l) + (notes[i] ? `   <span class="c">// ${esc(String(notes[i]))}</span>` : '')).join('\n')}</pre>`;
const out = text => `<pre class="code"><span class="c">${esc(text)}</span></pre>`;
const cam = (scene, dx = -0.2, dy = 0.3, dist = 28, az = -8, el = 6) => ({ target: [ST[scene] + dx, dy, 0], az, el, dist });
const R = M.REFS, A = M.ARITH, C = M.COMP, P = M.POW, RD = M.RAND, B0 = M.BOOKS[0], CMP = M.CMP;
const [syn, exc, lgc] = M.COMPILE;
const rollCounts = M.rollCounts(RD.k);
const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const code = s => `<code>${esc(String(s))}</code>`;

export const PAGES = [
  {
    kicker: "Bab 1", title: "Menggunakan objek dan metode", sub: "nilai, referensi, dan metode yang memakainya",
    body: `
      <p class="lede">Variabel adalah kotak bernama di memori. Variabel <b>primitif</b> menyimpan nilainya; variabel <b>referensi</b> menyimpan lokasi sebuah <b>objek</b>.</p>
      ${pre(R.lines, ['', `salinan mendapat ${R.score} sendiri`, `score masih ${R.score}`, "sebuah referensi", "referensi yang sama"])}
      <p>Gambar menjalankan baris-baris ini. ${code("copy = score")} menyalin nilai ${R.score} ke kotak kedua, sehingga ketika ${code('copy')} menjadi ${R.later}, ${code('score')} tidak berubah. ${code('name')} sama sekali tidak menyimpan karakter: kotaknya berisi panah (merah) ke objek String yang dibuat di tempat lain di memori. ${code("other = name")} menyalin panahnya, bukan objeknya: dua panah, satu objek.</p>
      <p>Perbedaan itu berlaku di seluruh Java, dan di seluruh bab ini: apa yang disimpan variabel, apa yang diberikan kepada metode dan dikembalikannya, apa yang dibuat oleh ${code('new')}, dan mengapa String tidak pernah berubah setelah dibuat.</p>
      <p>Bab ini adalah AP Computer Science A Unit 1, <b>Menggunakan Objek dan Metode</b>, 15–25% dari nilai pilihan ganda: kompilasi dan kesalahan (1.1), tipe, ekspresi, dan penugasan (1.2–1.6), pustaka, dokumentasi, dan metode (1.7–1.11), objek dan pembuatannya (1.12–1.14), serta String (1.15). 42 soal pilihan ganda ujian disertai Java Quick Reference, yang mencantumkan setiap metode pustaka yang boleh dipakai; soal uraian pertamanya memanggil metode String.</p>`,
    cam: cam('refs', -0.2, 0.3), lit: 'refs', look: {}, scene: 'refs',
    fig: "Sebuah primitif dan sebuah referensi",
  },
  {
    kicker: '1.1', title: "Algoritma, program, dan kompilator", sub: "dan tiga jenis kesalahan",
    body: `
      <p class="lede"><b>Algoritma</b> adalah proses langkah demi langkah untuk menyelesaikan suatu tugas atau memecahkan suatu masalah. Algoritma dapat ditulis dengan kata-kata, digambar sebagai diagram, atau ditulis sebagai program.</p>
      <p><b>Sekuensial</b> menempatkan langkah-langkah dalam urutan, dan langkah itu berjalan satu per satu: sebuah metode Java menjalankan pernyataannya dari atas ke bawah kecuali ada yang mengubah alurnya.</p>
      <p>Kode dapat ditulis di editor teks apa pun, tetapi sebagian besar pemrogram memakai <b>lingkungan pengembangan terpadu</b> (IDE), yang memiliki alat untuk menulis, mengompilasi, dan menjalankannya. <b>Kompilator</b> memeriksa kode sumber untuk beberapa kesalahan dan menerjemahkannya; kompilator Java membuat bytecode, yang dijalankan oleh Java Virtual Machine (JVM). Kesalahan yang ditemukan kompilator harus diperbaiki sebelum program dapat berjalan sama sekali.</p>
      <p>Gambar mengirim tiga program melewati jalur ini, masing-masing dengan satu jenis kesalahan.</p>
      ${pre(syn.lines, ["kurang ;"])}
      <p><b>Kesalahan sintaks</b> melanggar aturan bahasa. Kompilator menemukannya (${code(syn.msg)}) dan tidak ada yang berjalan.</p>
      ${pre(exc.lines)}
      <p><b>Kesalahan run-time</b> terjadi saat program berjalan, dan biasanya mengakhirinya secara tidak normal. Yang ini adalah sebuah <b>pengecualian (exception)</b>: kesalahan yang tidak terdeteksi kompilator, yang mengganggu alur eksekusi normal (${code(exc.msg)}).</p>
      ${pre(lgc.lines, ['', `prints ${lgc.out}`])}
      <p><b>Kesalahan logika</b> dapat dikompilasi dan dijalankan, tetapi perilakunya salah: rata-rata dari ${lgc.lines[0].match(/\((.*)\)/)[1].replace(' + ', ' and ')} seharusnya ${lgc.want}. Hanya <b>pengujian</b> dengan data tertentu, dan membandingkannya dengan hasil yang diharapkan, yang menemukannya. (Mengapa mencetak ${lgc.out}: halaman 1.3.)</p>`,
    cam: cam('compile', 0, 0.6, 30.5), lit: 'compiler', look: {}, scene: 'compile',
    fig: "Kompilasi, lalu jalankan",
  },
  {
    kicker: '1.2', title: "Variabel dan tipe data", sub: "int, double, boolean, dan referensi",
    body: `
      <p class="lede"><b>Tipe data</b> adalah himpunan nilai beserta operasi atasnya. Setiap tipe adalah tipe <b>primitif</b> atau tipe <b>referensi</b>.</p>
      <p>Kursus ini memakai tiga tipe primitif, untuk bilangan dan nilai Boolean:</p>
      ${tbl(['type', 'values', 'examples'], [["<code>int</code>", 'integers', '<code>7</code>, <code>-40</code>, <code>0</code>'], ["<code>double</code>", "bilangan real", '<code>2.5</code>, <code>7.0</code>, <code>-0.01</code>'], ["<code>boolean</code>", "<code>true</code> atau <code>false</code>", "<code>true</code>"]])}
      <p>Java memiliki lima tipe primitif lain (<code>long</code>, <code>short</code>, <code>byte</code>, <code>float</code>, <code>char</code>); semuanya berada di luar kursus dan ujian. Apa pun yang bukan primitif, seperti String, adalah objek, dan tipenya adalah <b>tipe referensi</b>.</p>
      <p><b>Variabel</b> adalah lokasi penyimpanan yang menyimpan sebuah nilai, yang dapat berubah saat program berjalan. Setiap variabel memiliki <b>nama</b> dan <b>tipe</b>, dan variabel bertipe primitif menyimpan nilai bertipe itu.</p>
      ${pre(M.TYPES.map(t => t.line), M.TYPES.map(t => t.error ? "tidak dapat dikompilasi" : t.lit !== t.stored ? `stores ${t.stored}` : ''))}
      <p>Sebuah int muat dalam double: ${code("double w = 7;")} menyimpan ${M.TYPES[3].stored}. Sebuah double tidak muat dalam int, sehingga ${code("int m = 2.5;")} adalah kesalahan kompilasi: <i>${M.TYPE_ERR}</i>.</p>
      <p>Pilih tipe berdasarkan kemungkinan nilainya: jumlah siswa adalah <code>int</code>, harga atau rata-rata adalah <code>double</code>, apakah lampu menyala adalah <code>boolean</code>.</p>`,
    cam: cam('types', -0.2, 0.6), lit: 'typed', look: {}, scene: 'types',
    fig: "Variabel bertipe",
  },
  {
    kicker: '1.3', title: "Keluaran dan literal string", sub: "print, println, dan urutan escape",
    body: `
      <p class="lede"><code>System.out.print</code> dan <code>System.out.println</code> menampilkan informasi di layar. <code>println</code> lalu memindahkan kursor ke baris baru; <code>print</code> membiarkannya di tempat.</p>
      <p><b>Literal</b> adalah representasi kode dari nilai tetap: <code>7</code>, <code>2.5</code>, <code>true</code>. <b>Literal string</b> adalah urutan karakter di dalam tanda kutip ganda: <code>"CSA"</code>.</p>
      <p>Beberapa karakter tidak dapat diketik langsung di dalam tanda kutip. <b>Urutan escape</b> diawali garis miring terbalik dan memiliki arti khusus. Kursus ini memakai tiga:</p>
      ${tbl(["urutan escape", 'means'], [['<code>\\"</code>', "tanda kutip ganda"], ['<code>\\\\</code>', "garis miring terbalik"], ["<code>\\n</code>", "baris baru"]])}
      ${pre(M.PRINT)}
      <p>Konsol lalu menampilkan (gambar mengetikkannya):</p>
      ${out(M.consoleAt(M.PRINT.length))}
      <p><code>print</code> pertama meninggalkan kursor setelah <code>AP </code>, sehingga <code>CSA</code> berada di baris yang sama. Pada baris terakhir, <code>\\\\</code> mencetak satu garis miring terbalik dan <code>\\n</code> memulai baris baru di tengah string.</p>`,
    cam: cam('print', -0.2, 0.8), lit: 'console', look: {}, scene: 'print',
    fig: "Konsol",
  },
  {
    kicker: '1.3', title: "Ekspresi aritmetika", sub: "pembagian int, sisa bagi, dan prioritas operator",
    body: `
      <p class="lede">Ekspresi aritmetika menggabungkan nilai numerik, variabel, dan operator <code>+</code>, <code>-</code>, <code>*</code>, <code>/</code>, dan <code>%</code>. Dua nilai <code>int</code> menghasilkan <code>int</code>; setidaknya satu <code>double</code> menghasilkan <code>double</code>.</p>
      ${pre(A.lines, A.out)}
      <p>Membagi dua int hanya menyisakan <b>bagian bilangan bulat</b> dari hasil bagi: ${A.a} blok membentuk ${A.q} kelompok penuh berisi ${A.b}. <b>Operator sisa bagi</b> <code>%</code> memberi apa yang tersisa: ${A.r}. Dengan sebuah double dalam pembagian, hasilnya adalah hasil bagi itu sendiri, ${A.out[2]}. (Kursus ini memakai <code>%</code> hanya dengan <code>a ≥ 0</code> dan <code>b &gt; 0</code>.)</p>
      <p><b>Prioritas operator</b>: <code>*</code>, <code>/</code>, dan <code>%</code> diterapkan sebelum <code>+</code> dan <code>-</code>; operator dengan prioritas sama berjalan dari kiri ke kanan; tanda kurung mengubah pengelompokan. Kompilator mengelompokkan nilai dengan operatornya dengan cara ini pada waktu kompilasi.</p>
      ${tbl(['expression', 'value'], M.PREC.map(([e, v]) => [code(e), code(v)]))}
      <p>Pada <code>1 / 2 * 4.0</code>, <code>1 / 2</code> adalah pembagian int dan sudah bernilai ${M.idiv(1, 2)} sebelum double muncul.</p>
      <p>Membagi sebuah int dengan int nol melempar <b>ArithmeticException</b> saat baris itu dijalankan. (Pembagian dengan nol pada double, dan nilai double khusus yang dihasilkannya, berada di luar kursus.)</p>`,
    cam: cam('arith', -0.2, 0.4), lit: 'blocks', look: {}, scene: 'arith',
    fig: "Tujuh belas dibagi lima",
  },
  {
    kicker: '1.4', title: "Pernyataan penugasan dan masukan", sub: "sisi kanan, disimpan di kiri",
    body: `
      <p class="lede"><b>Operator penugasan</b> <code>=</code> mengevaluasi ekspresi di sebelah kanannya menjadi satu nilai dan menyimpannya di variabel di sebelah kirinya.</p>
      <p>Sebuah variabel harus diberi nilai sebelum dipakai dalam ekspresi, dan nilainya harus bertipe yang sesuai. Penugasan pertama <b>menginisialisasi</b>-nya. Setiap penugasan berikutnya mengganti nilainya: nilai lama hilang.</p>
      ${pre(M.SWAP.lines, M.SWAP.lines.map((_, k) => { const m = M.swapAfter(k); return Object.entries(m).map(([v, x]) => `${v} ${x}`).join(', '); }))}
      <p>Itulah sebabnya menukar dua variabel membutuhkan variabel ketiga. Tanpa <code>temp</code>, <code>a = b</code> akan menghancurkan ${M.SWAP.a} milik a sebelum b sempat mendapatkannya. Gambar memindahkan setiap salinan dari kotak ke kotak: sumbernya tetap menyimpan nilainya.</p>
      <p>Saat program berjalan, ekspresi dievaluasi menjadi satu nilai, dan nilai itu memiliki tipe: <code>a + b</code> adalah <code>int</code>, <code>a + 0.5</code> adalah <code>double</code>. Pernyataan seperti <code>count = count + 1</code> bukan persamaan; pernyataan itu membaca count, menambahkan 1, dan menyimpan hasilnya kembali.</p>
      <p>Variabel referensi dapat diberi objek baru atau <code>null</code>. Literal <b><code>null</code></b> berarti referensi tidak terhubung dengan objek mana pun.</p>
      <p>Penugasan di dalam ekspresi, seperti <code>a = b = 4;</code>, berada di luar kursus.</p>
      <p><b>Masukan</b> dapat berupa sentuhan, audio, visual, atau teks. Kelas <code>Scanner</code> adalah salah satu cara membaca teks yang diketik di papan ketik; ujian tidak menguji bentuk masukan pengguna tertentu.</p>`,
    cam: cam('assign', -0.2, 0.6), lit: 'copy', look: {}, scene: 'assign',
    fig: "Penukaran",
  },
  {
    kicker: '1.5', title: "Casting", sub: "pemotongan, pelebaran, dan pembulatan",
    body: `
      <p class="lede">Operator casting <code>(int)</code> dan <code>(double)</code> mengubah nilai dari satu tipe primitif ke tipe primitif lainnya.</p>
      <p>Meng-cast double ke int <b>memotong</b>: angka setelah koma desimal dibuang, sehingga nilainya bergerak mendekati nol, apa pun tandanya.</p>
      ${tbl(['expression', 'value'], M.CASTEX.map(([e, v]) => [code(e), code(v)]))}
      <p>Cast berlaku pada nilai tepat setelahnya. <code>(double) 7 / 2</code> meng-cast 7, lalu membagi sebagai double; <code>(double) (7 / 2)</code> melakukan pembagian int lebih dulu lalu meng-cast hasilnya, ${M.CASTEX[4][1]}.</p>
      <p>Sebagian kode secara otomatis <b>melebarkan</b> int menjadi double: pada <code>1 + 2.5</code>, dan ketika int disimpan dalam variabel double (halaman 1.2).</p>
      <p>Untuk <b>membulatkan</b> double ke bilangan bulat terdekat, geser setengah satuan menjauhi nol lalu potong: <code>(int) (x + 0.5)</code> untuk <code>x</code> tak negatif, <code>(int) (x - 0.5)</code> untuk <code>x</code> negatif.</p>
      ${tbl(['x', "(int) x", 'rounded'], M.CASTS.map(x => [code(x), code(M.trunc(x)), code(M.round(x))]))}
      <p>Gambar meng-cast masing-masing: merah memotong ke arah nol; biru menggeser setengah, lalu memotong.</p>`,
    cam: cam('cast', -0.2, 0.6), lit: 'trunc', look: {}, scene: 'cast',
    fig: "Pemotongan dan pembulatan",
  },
  {
    kicker: '1.5', title: "Rentang variabel", sub: "overflow bilangan bulat dan galat pembulatan",
    body: `
      <p class="lede"><code>int</code> disimpan dalam memori dengan ukuran tetap, ${M.INT.bytes} byte, sehingga memiliki rentang: dari <code>Integer.MIN_VALUE</code> sampai <code>Integer.MAX_VALUE</code>, termasuk kedua ujungnya.</p>
      ${tbl(['constant', 'value'], [["<code>Integer.MAX_VALUE</code>", code(M.INT.max)], ["<code>Integer.MIN_VALUE</code>", code(M.INT.min)]])}
      ${pre(M.OVF.lines, M.OVF.lines.map((_, k) => `n adalah ${M.ovfAfter(k)}`))}
      <p>Jika suatu ekspresi bernilai int di luar rentang, terjadi <b>overflow bilangan bulat</b>. Hasilnya adalah int di dalam rentang, tetapi bukan nilai yang diharapkan: satu di atas <code>MAX_VALUE</code> adalah <code>MIN_VALUE</code>. Gambar menggambarkan int sebagai cincin (tidak sesuai skala) dengan sambungan di atas. Tidak ada pesan kesalahan; program terus berjalan dengan angka yang salah.</p>
      <p>Double memiliki batas yang berbeda. Double juga disimpan dalam memori berukuran tetap, sehingga hasil yang lebih presisi daripada yang dapat ditampung dibulatkan ke nilai terdekat yang dapat diwakilinya: sebuah <b>galat pembulatan</b>.</p>
      ${pre([`System.out.println(${M.ROUNDOFF.a} + ${M.ROUNDOFF.b});`], [M.ROUNDOFF.sum])}
      <p>Baik ${M.ROUNDOFF.a} maupun ${M.ROUNDOFF.b} tidak memiliki bentuk biner yang tepat, dan galat kecilnya terlihat pada hasil penjumlahan. Untuk menghindari galat pembulatan, pakailah nilai int jika bisa: hitung uang dalam sen, bukan dolar. (Tipe desimal khusus yang menghindarinya berada di luar kursus.)</p>`,
    cam: cam('overflow', -0.2, 0.4), lit: 'n', look: {}, scene: 'overflow',
    fig: "Cincin int",
  },
  {
    kicker: '1.6', title: "Operator penugasan majemuk", sub: "+=, −=, *=, /=, %=, ++, dan −−",
    body: `
      <p class="lede"><b>Operator penugasan majemuk</b> melakukan aritmetika antara nilai variabel dan nilai di sebelah kanan, lalu menugaskan hasilnya ke variabel itu.</p>
      <p><code>score += 5</code> melakukan hal yang sama dengan <code>score = score + 5</code>. Hal yang sama berlaku untuk <code>-=</code>, <code>*=</code>, <code>/=</code>, dan <code>%=</code>; <code>/=</code> pada int adalah pembagian int.</p>
      <p>Operator <b>post-increment</b> <code>++</code> menambah 1 pada variabel numerik dan menyimpannya; operator <b>post-decrement</b> <code>--</code> mengurangi 1.</p>
      ${pre(C.lines, C.vals.map(v => `score adalah ${v}`))}
      <p>Gambar menjalankan baris-baris itu dan menyimpan setiap nilai pada sebuah pita. Telusuri di atas kertas dengan cara yang sama: satu baris, satu nilai baru.</p>
      <p>Bentuk prefiks (<code>++x</code>) dan penambahan di dalam ekspresi lain (<code>arr[x++]</code>) berada di luar kursus.</p>`,
    cam: cam('compound', -0.2, 0.6), lit: 'score', look: {}, scene: 'compound',
    fig: "Satu variabel, banyak penugasan",
  },
  {
    kicker: '1.7–1.8', title: "Pustaka, API, dan komentar", sub: "memakai kelas yang tidak kamu tulis",
    body: `
      <p class="lede"><b>Pustaka</b> adalah kumpulan kelas. Spesifikasi <b>antarmuka pemrograman aplikasi</b> (API) memberi tahu pemrogram cara memakainya.</p>
      <p><b>Kelas</b> mendefinisikan sebuah tipe referensi. Kelas pustaka dikelompokkan dalam <b>paket</b>: String dan Math ada di <code>java.lang</code>, Scanner dan ArrayList di <code>java.util</code>. Kelas yang sudah ada dapat dipakai untuk membuat objek tanpa melihat kodenya; dokumentasinya yang membuatnya dapat dipakai.</p>
      <p><b>Atribut</b> sebuah kelas adalah data terkait kelas itu, disimpan dalam variabel: karakter-karakter sebuah String. <b>Perilaku</b>nya adalah apa yang dapat dilakukan instansnya, atau yang dapat dilakukan terhadapnya, dan didefinisikan oleh <b>metode</b>: <code>length()</code>, <code>substring</code>.</p>
      <p><b>Komentar</b> menjelaskan kode kepada pemrogram aslinya dan kepada orang lain. Kompilator mengabaikannya dan komentar tidak pernah dijalankan. Java memiliki tiga jenis:</p>
      ${pre(['// a comment to the end of the line', '/* a block of comment,', "   over several lines */", '/** a Javadoc comment, used to make API documentation */'])}
      <p>Gambar mengambil String dari rak dan membuka dokumentasinya untuk <code>substring</code>.</p>
      <p><b>Prasyarat (precondition)</b> harus benar tepat sebelum metode dijalankan agar metode itu bekerja seperti yang diharapkan. Metode tidak diharapkan memeriksanya: memanggil <code>substring</code> dengan <code>to</code> melewati ujung akan melanggar prasyarat, dan hasilnya adalah pengecualian, bukan jawaban yang sopan.</p>
      <p><b>Pascasyarat (postcondition)</b> harus selalu benar setelah metode dijalankan. Pascasyarat menggambarkan hasilnya: apa yang dikembalikan, atau nilai atribut objek sesudahnya.</p>`,
    cam: cam('api', -0.2, 0.3), lit: 'doc', look: {}, scene: 'api',
    fig: "Pustaka dan dokumentasinya",
  },
  {
    kicker: '1.9', title: "Tanda tangan metode", sub: "parameter, argumen, nilai kembalian",
    body: `
      <p class="lede"><b>Metode</b> adalah blok kode bernama yang hanya berjalan ketika dipanggil. <b>Blok</b> adalah kode apa pun di dalam kurung kurawal.</p>
      <p><b>Abstraksi prosedural</b>: kamu dapat memakai metode dengan mengetahui apa yang dilakukannya, tanpa tahu bagaimana ia ditulis. Header-nya memberi tahu apa yang kamu butuhkan:</p>
      ${pre(["public static double pow(double base, double exponent)"])}
      <p><b>Parameter</b> adalah variabel yang dideklarasikan di header (<code>base</code>, <code>exponent</code>), dan dipakai di dalam metode. <b>Tanda tangan metode</b> adalah nama metode dan daftar berurutan tipe parameternya: <code>pow(double, double)</code>. Metode tanpa parameter memiliki daftar kosong: <code>length()</code>.</p>
      <p><b>Argumen</b> adalah nilai yang diberikan saat metode dipanggil. Argumen harus sesuai dengan parameter dalam jumlah dan urutan. Argumen diteruskan <b>menurut nilai</b>: setiap parameter dimulai sebagai salinan argumennya. Pada gambar, ${P.base} dan ${P.exp} menjadi salinan ${P.args[0]} dan ${P.args[1]}.</p>
      ${pre(P.lines, ['', P.r])}
      <p>Metode <b>non-void</b> mengembalikan nilai bertipe kembaliannya; untuk memakainya, simpan dalam variabel atau pakai dalam ekspresi. Metode <b>void</b> tidak mengembalikan apa-apa, sehingga tidak dapat menjadi bagian dari ekspresi: <code>int x = System.out.println(5);</code> tidak dapat dikompilasi.</p>
      <p>Metode di-<b>overload</b> ketika beberapa metode memiliki nama yang sama dengan tanda tangan berbeda: <code>Math.abs(int)</code> dan <code>Math.abs(double)</code>. Argumenlah yang menentukan metode mana yang berjalan.</p>
      <p>Pemanggilan menyela urutan pernyataan: pernyataan metode dijalankan lebih dulu, dan ketika pernyataan terakhir (atau sebuah <code>return</code>) selesai, kendali kembali ke tepat setelah pemanggilan.</p>`,
    cam: cam('method', -0.2, 0.4), lit: 'pow', look: {}, scene: 'method',
    fig: "Metode sebagai mesin",
  },
  {
    kicker: '1.10–1.11', title: "Metode kelas dan kelas Math", sub: "metode static, dan Math.random()",
    body: `
      <p class="lede"><b>Metode kelas</b> milik kelas, bukan milik objek tertentu. Header-nya memiliki kata kunci <code>static</code>, dan dipanggil dengan nama kelas dan operator titik: <code>Math.sqrt(2.0)</code>. Di dalam kelas yang mendefinisikannya, nama kelas boleh dihilangkan.</p>
      <p>Kelas <b>Math</b> ada di <code>java.lang</code>, sehingga tersedia tanpa import, dan hanya memiliki metode kelas. Java Quick Reference mencantumkan lima:</p>
      ${tbl(['method', 'returns'], [["<code>static int abs(int x)</code>", "nilai mutlak dari sebuah int"], ["<code>static double abs(double x)</code>", "nilai mutlak dari sebuah double"], ["<code>static double pow(double base, double exponent)</code>", "base dipangkatkan exponent"], ["<code>static double sqrt(double x)</code>", "akar kuadrat tak negatif"], ["<code>static double random()</code>", "sebuah double ≥ 0.0 dan &lt; 1.0"]])}
      <p>Rentang <code>Math.random()</code> mencakup 0.0 (ujung <b>inklusif</b>) dan tidak mencakup 1.0 (ujung <b>eksklusif</b>). Aritmetika dan casting menggesernya ke rentang yang kamu inginkan:</p>
      ${pre([RD.line])}
      <p>Gambar melakukannya selangkah demi selangkah. <code>* ${RD.n}</code> meregangkan [0.0, 1.0) menjadi [0.0, ${RD.n}.0). <code>(int)</code> memotong setiap bagian menjadi 0, 1, …, ${RD.n - 1}: ${RD.n} bagian sama besar, sehingga ada ${RD.n} nilai yang kemungkinannya sama. <code>+ ${RD.lo}</code> menggesernya menjadi ${RD.lo}, …, ${RD.lo + RD.n - 1}. Secara umum, <code>(int) (Math.random() * count) + low</code> menghasilkan salah satu dari <code>count</code> int yang dimulai dari <code>low</code>.</p>
      <p>${RD.k} lemparannya jatuh pada ${rollCounts.map((n, i) => `${n} on ${i + RD.lo}`).join(', ')}: kemungkinan yang sama tidak berarti sama sering dalam percobaan yang singkat.</p>`,
    cam: cam('random', -0.2, 0.3), lit: 'range', look: {}, scene: 'random',
    fig: "Math.random(), diskalakan dan digeser",
  },
  {
    kicker: '1.12', title: "Objek: instans dari kelas", sub: "cetak biru dan apa yang dihasilkannya",
    body: `
      <p class="lede"><b>Kelas</b> adalah implementasi formal, atau cetak biru, dari atribut dan perilaku sebuah objek. <b>Objek</b> adalah <b>instans</b> tertentu dari sebuah kelas, dengan nilai miliknya sendiri untuk atribut-atribut itu.</p>
      <p>Gambar memakai kelas hipotetis, Book, dengan dua atribut (judul dan jumlah halaman) dan dua perilaku (<code>getTitle()</code> dan <code>getPages()</code>). Setiap Book yang dicetak darinya memiliki judul dan halaman sendiri: ${M.BOOKS.map(b => `"${b.title}", ${b.pages}`).join('; ')}.</p>
      <p>Kelas-kelas yang berhubungan dapat berbagi atribut dan perilaku umum dengan menaruhnya dalam satu kelas, yaitu <b>superkelas</b>. Kelas yang memperluasnya, yaitu <b>subkelas</b>, memakai atribut dan perilaku itu tanpa menuliskannya lagi: hubungan <b>pewarisan</b>. (Merancang dan menulis pewarisan berada di luar kursus.)</p>
      <p>Setiap kelas di Java adalah subkelas dari kelas <b>Object</b>, itulah sebabnya setiap objek memiliki metode seperti <code>toString()</code> dan <code>equals</code>.</p>
      <p>Variabel bertipe referensi menyimpan sebuah <b>referensi objek</b>, yang dapat dibayangkan sebagai alamat memori objek: panah pada gambar, bukan objeknya.</p>
      ${pre(["Book b;", "String s;"], ["b dapat menyimpan referensi ke sebuah Book", "s dapat menyimpan referensi ke sebuah String"])}`,
    cam: cam('blueprint', -0.2, 0.4), lit: 'class', look: {}, scene: 'blueprint',
    fig: "Sebuah kelas dan objek-objeknya",
  },
  {
    kicker: '1.13', title: "Pembuatan dan penyimpanan objek", sub: "new, konstruktor, dan null",
    body: `
      <p class="lede">Objek dibuat dengan kata kunci <b><code>new</code></b> diikuti pemanggilan salah satu <b>konstruktor</b> kelas.</p>
      <p>Konstruktor memiliki nama yang sama dengan kelasnya. <b>Tanda tangan</b>-nya adalah nama itu dan daftar berurutan tipe parameter; header-nya mencantumkan tipe dan nama parameter. Dokumentasi Book hipotetis mencantumkan:</p>
      ${pre(M.BOOK_DOC)}
      <p>Dua konstruktor dengan tanda tangan berbeda: konstruktor tersebut di-<b>overload</b>, dan argumenlah yang menentukan mana yang dipanggil. <code>new Book("${B0.title}")</code> memanggil yang kedua.</p>
      ${pre(M.NEWOBJ)}
      <p>Gambar menjalankan baris pertama secara berurutan: <code>new</code> menyediakan memori untuk sebuah Book; konstruktor berjalan, parameternya menentukan nilai awal atribut; lalu referensi ke objek baru disimpan di <code>b</code>. Seperti pemanggilan metode, pemanggilan konstruktor menyela urutan pernyataan, dan kendali kembali ke tepat setelah pemanggilan ketika pernyataan terakhirnya selesai.</p>
      <p>Argumen konstruktor harus sesuai dalam jumlah dan urutan dengan tipe parameter, dan diteruskan menurut nilai: <code>new Book(${B0.pages}, "${B0.title}")</code> tidak dapat dikompilasi, karena tidak ada konstruktor yang menerima int lalu String.</p>
      <p>Variabel bertipe referensi menyimpan referensi objek atau, jika tidak ada objek, <code>null</code>: <code>c</code> tidak merujuk ke apa pun.</p>`,
    cam: cam('newobj', -0.2, 0.4), lit: 'nobj', look: {}, scene: 'newobj',
    fig: "new Book(…)",
  },
  {
    kicker: '1.14', title: "Memanggil metode instans", sub: "operator titik, dan null",
    body: `
      <p class="lede"><b>Metode instans</b> dipanggil pada objek dari kelas itu, dengan nama objek, operator titik, dan metode: <code>b.getPages()</code>.</p>
      ${pre(M.CALL, [`p adalah ${B0.pages}`, 'NullPointerException'])}
      <p>Pemanggilan mengikuti referensi di <code>b</code> ke objeknya, menjalankan <code>getPages()</code> pada objek itu, dan int yang dikembalikannya (${B0.pages}) disimpan di <code>p</code>. Objek Book lain akan menjawab dengan jumlah halamannya sendiri.</p>
      <p><code>c</code> adalah <code>null</code>: tidak ada objek yang dapat dituju panahnya. Memanggil metode pada referensi null melempar <b>NullPointerException</b> saat baris itu dijalankan. Kode ini dapat dikompilasi: kompilator hanya memeriksa bahwa Book memiliki <code>getPages()</code>.</p>
      <p>Bandingkan dengan metode kelas pada halaman 1.10: <code>Math.sqrt(x)</code> dipanggil pada kelas; <code>s.length()</code> dipanggil pada satu objek String, dan menjawab hanya untuk string itu.</p>`,
    cam: cam('call', -0.2, 0.3), lit: 'callpt', look: {}, scene: 'call',
    fig: "Pemanggilan melalui referensi",
  },
  {
    kicker: '1.15', title: "Objek String", sub: "imutabel; penggabungan membuat yang baru",
    body: `
      <p class="lede">Objek <b>String</b> mewakili urutan karakter. Objek ini dibuat dari literal string, <code>"cat"</code>, atau dengan konstruktor, <code>new String("cat")</code>. String ada di <code>java.lang</code>, tersedia secara default.</p>
      <p>Objek String bersifat <b>imutabel</b>: setelah dibuat, karakternya tidak pernah berubah. Metode yang dipanggil pada String tidak mengubahnya; metode itu mengembalikan nilai baru.</p>
      ${pre(M.CONCAT_RUN.map(r => r.line), M.CONCAT_RUN.map(r => `${r.v} adalah "${r.s}"`))}
      <p><code>+</code> dan <code>+=</code> <b>menggabungkan</b> String, membuat objek String yang <b>baru</b>. Pada gambar, <code>s = s + "s"</code> membentuk "${M.CONCAT_RUN[1].s}" dan mengarahkan s ke sana; objek "${M.CONCAT_RUN[0].s}" tetap persis "${M.CONCAT_RUN[0].s}".</p>
      <p>Primitif yang digabungkan dengan String diubah menjadi String. <code>+</code> bekerja dari kiri ke kanan, jadi tempat String pertama kali muncul berpengaruh: pada <code>${M.CONCAT_RUN[2].line.split(' = ')[1].slice(0, -1)}</code>, setiap angka digabungkan sebagai teks; pada <code>${M.CONCAT_RUN[3].line.split(' = ')[1].slice(0, -1)}</code>, 1 + 2 dijumlahkan lebih dulu, sebagai int.</p>
      <p>Objek apa pun dapat digabungkan dengan String: Java memanggil metode <code>toString</code> milik objek itu, yang dimiliki setiap kelas dari Object, dan mengembalikan string yang mewakili objek. Subkelas sering me-<b>override</b>-nya (metode public dengan tanda tangan yang sama dengan milik superkelas, dengan perilaku sendiri); menulis override seperti itu berada di luar kursus.</p>`,
    cam: cam('concat', -0.2, 0.5), lit: 'sobjs', look: {}, scene: 'concat',
    fig: "Penggabungan membuat objek baru",
  },
  {
    kicker: '1.15', title: "Metode String", sub: "indeks, panjang, substring, indexOf",
    body: `
      <p class="lede">Karakter sebuah String memiliki <b>indeks</b> dari 0 sampai satu kurang dari panjangnya. Memakai indeks di luar rentang itu melempar <b>StringIndexOutOfBoundsException</b>.</p>
      <p>Java Quick Reference mencantumkan metode String berikut (dan konstruktornya; <code>split</code> hadir bersama berkas teks, pada topik 4.6):</p>
      ${tbl(['method', 'returns'], [["<code>int length()</code>", "jumlah karakter"], ["<code>String substring(int from, int to)</code>", "karakter dari indeks <code>from</code> sampai indeks <code>to - 1</code>"], ["<code>String substring(int from)</code>", "<code>substring(from, length())</code>"], ["<code>int indexOf(String str)</code>", "indeks kemunculan pertama <code>str</code>; −1 jika tidak ditemukan"], ["<code>boolean equals(Object other)</code>", "halaman berikutnya"], ["<code>int compareTo(String other)</code>", "halaman berikutnya"]])}
      ${pre([`String s = "${M.WORD}";`, ...M.SOPS.map(o => o.code + ';')], ['', ...M.SOPS.map(o => o.res)])}
      <p><code>to</code> adalah indeks pertama yang <b>dilewatkan</b>, sehingga <code>substring(from, to)</code> memiliki <code>to - from</code> karakter. <code>indexOf</code> hanya menemukan kemunculan pertama: "NA" juga dimulai pada indeks ${M.WORD.indexOf('NA', M.SOPS[3].at + 1)}.</p>
      <p>String yang berisi satu karakter pada <code>index</code> adalah <code>substring(index, index + 1)</code>.</p>`,
    cam: cam('tiles', -0.2, 0.5), lit: 'chars', look: {}, scene: 'tiles',
    fig: "Petak di atas indeks",
  },
  {
    kicker: '1.15', title: "Membandingkan string", sub: "equals, compareTo, dan bukan ==",
    body: `
      <p class="lede"><code>equals</code> menanyakan apakah dua String memiliki urutan karakter yang sama. <code>compareTo</code> menanyakan mana yang lebih dulu.</p>
      ${pre(CMP.lines, CMP.out)}
      <p><code>a</code> dan <code>b</code> merujuk ke dua objek berbeda yang menyimpan karakter yang sama. <code>a.equals(b)</code> membandingkan karakternya, pasangan demi pasangan: ${CMP.out[3]}. <code>a == b</code> membandingkan referensinya, yaitu apakah keduanya menunjuk objek yang sama: ${CMP.out[2]}. Bandingkan String dengan <code>equals</code>. (Membandingkan referensi dengan <code>==</code> muncul kembali pada topik 2.6.)</p>
      <p><code>a.compareTo(other)</code> mengembalikan nilai kurang dari 0 jika <code>a</code> berada sebelum <code>other</code>, 0 jika keduanya sama, dan lebih dari 0 jika <code>a</code> berada sesudahnya. String diurutkan berdasarkan abjad: karakter pertama yang berbeda yang menentukan. "${CMP.a}" dan "${CMP.c}" sama sampai indeks ${CMP.diff}, tempat '${CMP.a[CMP.diff]}' berada setelah '${CMP.c[CMP.diff]}', sehingga hasilnya positif. Andalkan hanya tandanya: hanya itu yang dijanjikan Quick Reference.</p>
      <p>Kursus ini memakai <code>equals</code> hanya untuk membandingkan sebuah String dengan String lain.</p>`,
    cam: cam('compare', -0.2, 0.5), lit: 'cmpobjs', look: {}, scene: 'compare',
    fig: "Karakter sama, objek berbeda",
  },
];

const step = (s, key, n) => M.stepAt(M.U(s, key), n);
export const PLATES = {
  cells: { text: "Setiap variabel adalah kotak di memori dengan nama dan tipe. Kotak int menyimpan nilainya; kotak String menyimpan referensi.", facts: s => { const m = M.refsAfter(step(s, 'refs', 5).k); return [['score', m.score ?? '—'], ['copy', m.copy ?? '—']]; } },
  object: { text: "Objek String: karakternya berada di sini, bukan di variabel mana pun.", facts: () => [['characters', `"${R.name}"`], ["referensi ke objek ini", "name dan other"]] },
  refs: { text: "Referensi digambar sebagai panah. other = name menyalin panahnya, sehingga kedua variabel merujuk ke satu objek yang sama.", facts: () => [['objects', '1'], ['references', '2']] },
  value: { text: "Nilai primitif berpindah antar kotak: penugasan menyalinnya, dan kotak asalnya tetap menyimpan nilainya sendiri.", facts: () => [['copied', R.score], ["lalu copy diisi", R.later]] },
  pipeline: { text: "Kode sumber dikompilasi menjadi bytecode, yang dijalankan Java Virtual Machine. Kesalahan menghentikan program di tempat ia ditemukan.", facts: () => M.STATIONS.map((n, i) => [`${i + 1}`, n]) },
  compiler: { text: "Kompilator memeriksa kode terhadap aturan bahasa. Kesalahan sintaks tertangkap di sini, dan harus diperbaiki sebelum apa pun berjalan.", facts: () => [['catches', "kesalahan sintaks"], ['message', syn.msg]] },
  jvm: { text: "JVM menjalankan program. Kesalahan run-time seperti exception menghentikannya di sini, secara tidak normal.", facts: () => [['catches', "kesalahan run-time"], ['message', exc.msg]] },
  program: { text: "Tiga program, masing-masing dengan satu jenis kesalahan: sintaks, run-time, logika.", facts: s => { const a = M.compileAt(M.U(s, 'compile')); return [['program', `${a.pass + 1} dari 3`], ['error', M.COMPILE[a.pass].kind]]; } },
  typed: { text: "Lima variabel dari tiga tipe primitif. Tipe adalah himpunan nilai: kotak int menerima bilangan bulat, kotak double bilangan real, kotak boolean true atau false.", facts: () => M.TYPES.map(t => [t.line, t.error ? "kesalahan kompilasi" : t.stored]) },
  literal: { text: "Sebuah literal: nilai seperti yang tertulis di kode. Literal int melebar ke variabel double; literal double tidak muat di variabel int.", facts: () => [["7 ke dalam double", M.TYPES[3].stored], ["2.5 ke dalam int", "kesalahan kompilasi"]] },
  console: { text: "Konsol. print meninggalkan kursor setelah yang dicetaknya; println memindahkannya ke baris baru. Urutan escape: \\\" \\\\ \\n.", facts: () => M.consoleAt(M.PRINT.length).split('\n').map((l, i) => [`line ${i + 1}`, esc(l)]) },
  blocks: { text: `${A.a} blok dibagi ke dalam kelompok berisi ${A.b}: kelompok penuh adalah ${A.a} / ${A.b}, blok sisanya adalah ${A.a} % ${A.b}.`, facts: () => A.lines.map((l, i) => [esc(l.slice(19, -2)), A.out[i]]) },
  fraction: { text: `Dengan sebuah double dalam pembagian, blok sisa dihitung sebagai pecahan dari satu kelompok: ${A.r} dari ${A.b}.`, facts: () => [[`${A.a}.0 / ${A.b}`, A.out[2]]] },
  vars: { text: "Tiga variabel int. Setiap penugasan mengganti nilai kotak; nilai lama hilang.", facts: s => { const m = M.swapAfter(step(s, 'assign', 5).k); return ['a', 'b', 'temp'].map(v => [v, m[v] ?? '—']); } },
  copy: { text: "Nilai sisi kanan, disalin ke variabel di sisi kiri.", facts: () => [['before', `a ${M.SWAP.a}, b ${M.SWAP.b}`], ['after', `a ${M.swapAfter(4).a}, b ${M.swapAfter(4).b}`]] },
  numline: { text: "Garis bilangan, dengan int pada tanda-tandanya.", facts: () => M.CASTS.map(x => [`x = ${x}`, `(int) ${M.trunc(x)}, dibulatkan ${M.round(x)}`]) },
  double: { text: "Double sebelum di-cast.", facts: s => [['x', M.castAt(M.U(s, 'cast')).x]] },
  trunc: { text: "(int) membuang angka setelah koma desimal: nilai positif turun, nilai negatif naik. Selalu ke arah nol.", facts: s => { const x = M.castAt(M.U(s, 'cast')).x; return [['x', x], ["(int) x", M.trunc(x)]]; } },
  round: { text: "Tambahkan 0.5 (kurangi, untuk x negatif), lalu potong: bilangan bulat terdekat.", facts: s => { const x = M.castAt(M.U(s, 'cast')).x; return [['x', x], [`(int) (x ${x >= 0 ? '+' : '-'} 0.5)`, M.round(x)]]; } },
  ring: { text: `Setiap int, berurutan, sebagai cincin (tidak sesuai skala): ${M.INT.bytes} byte menyimpan nilai dari MIN_VALUE sampai MAX_VALUE. Menambah 1 pada MAX_VALUE melewati sambungan.`, facts: () => [['MAX_VALUE', M.INT.max], ['MIN_VALUE', M.INT.min]] },
  n: { text: "n, ditambah satu per satu. Melewati MAX_VALUE, nilainya berputar ke MIN_VALUE: overflow bilangan bulat, tanpa pesan kesalahan.", facts: s => { const st = step(s, 'overflow', M.OVF.lines.length); return [['n', M.ovfAfter(Math.max(st.k, 0))]]; } },
  score: { text: "Satu variabel int, diubah oleh setiap penugasan majemuk.", facts: s => { const st = step(s, 'compound', C.lines.length); return [['line', st.k >= 0 ? esc(C.lines[st.k]) : '—'], ['score', st.k >= 0 ? C.vals[st.k] : '—']]; } },
  tape: { text: "Nilai score setelah setiap baris, berurutan.", facts: () => C.lines.map((l, i) => [esc(l), C.vals[i]]) },
  op: { text: "x op= y berarti x = x op y: aritmetika pada nilai lama, lalu penugasan.", facts: () => [["score += 5", "score = score + 5"], ['score++', "score = score + 1"]] },
  library: { text: "Kelas dikelompokkan dalam paket. Kelas di java.lang, seperti String dan Math, tersedia secara default.", facts: () => M.PKGS.map(p => [p.name, p.classes.join(', ')]) },
  doc: { text: "Dokumentasi dari komentar Javadoc: apa yang dilakukan substring, prasyaratnya, dan tanda tangannya. Cukup untuk memakainya tanpa kodenya.", facts: () => [['signature', 'substring(int, int)'], ['returns', "String baru"]] },
  pow: { text: "Math.pow: dua parameter double, dan sebuah double dikembalikan. Argumen int-nya dilebarkan menjadi parameter double.", facts: () => [['signature', 'pow(double, double)'], ['returns', P.r]] },
  println: { text: "println bersifat void: mencetak, dan tidak mengembalikan apa pun untuk disimpan.", facts: () => [['prints', P.r], ['returns', 'nothing']] },
  result: { text: "r menyimpan nilai yang dikembalikan pemanggilan.", facts: () => [['r', P.r]] },
  args: { text: "Argumen. Setiap parameter dimulai sebagai salinan argumennya: pemanggilan menurut nilai.", facts: () => [['base', P.args[0]], ['exponent', P.args[1]]] },
  ret: { text: "Nilai kembalian, bertipe kembalian metode, double.", facts: () => [['Math.pow(' + P.base + ', ' + P.exp + ')', P.r]] },
  range: { text: "Rentang Math.random(), diregangkan oleh perkalian, dipotong oleh (int) menjadi bilangan bulat, digeser oleh penjumlahan.", facts: () => [['Math.random()', "0.0 ≤ x < 1.0"], [`* ${RD.n}`, `0.0 ≤ x < ${RD.n}.0`], ['(int)', `0 … ${RD.n - 1}`], [`+ ${RD.lo}`, `${RD.lo} … ${RD.lo + RD.n - 1}`]] },
  bars: { text: `${RD.k} lemparan. Setiap nilai mendapat bagian rentang yang sama, sehingga kemungkinannya sama.`, facts: s => M.rollCounts(M.randAt(M.U(s, 'random')).drop).map((n, i) => [`${i + RD.lo}`, n]) },
  roll: { text: "Satu lemparan: sebuah double acak, dibawa melalui ekspresi sampai menjadi int.", facts: () => [["peluang setiap nilai", `1 dari ${RD.n}`]] },
  class: { text: "Kelas: cetak biru yang menamai atribut yang dimiliki setiap Book dan perilaku yang dapat dilakukan setiap Book. Hipotetis.", facts: () => [['attributes', "title, pages"], ['behaviors', 'getTitle(), getPages()']] },
  objclass: { text: "Object, superkelas dari setiap kelas di Java.", facts: () => [["Book adalah", "subkelas dari Object"]] },
  instances: { text: "Objek: instans dari Book, masing-masing dengan nilai atributnya sendiri.", facts: () => M.BOOKS.map((b, i) => [`object ${i + 1}`, `"${b.title}", ${b.pages}`]) },
  nvars: { text: "Variabel referensi bertipe Book: b akan menyimpan referensi; c menyimpan null.", facts: () => [['b', "sebuah referensi"], ['c', 'null']] },
  nobj: { text: "Objek yang dibuat new. Konstruktor mengisi atributnya dari parameternya.", facts: () => [['title', `"${B0.title}"`], ['pages', B0.pages]] },
  nref: { text: "Referensi ke objek baru, disimpan di b paling akhir.", facts: () => [['b', "→ objek Book"]] },
  nargs: { text: "Argumen konstruktor, disalin ke parameternya secara berurutan: sebuah String, lalu sebuah int.", facts: () => [['signature', 'Book(String, int)']] },
  cvars: { text: "b merujuk ke sebuah Book; c adalah null.", facts: () => [['b', "→ sebuah Book"], ['c', 'null']] },
  cobj: { text: "Objek yang dirujuk b. getPages()-nya menjawab dengan jumlah halamannya sendiri.", facts: () => [['pages', B0.pages]] },
  cref: { text: "Pemanggilan mengikuti panah ini ke objek.", facts: () => [['b.getPages()', B0.pages]] },
  p: { text: "p menyimpan int yang dikembalikan getPages().", facts: () => [['p', B0.pages]] },
  callpt: { text: "Pemanggilan metode berjalan sepanjang referensi. Dari c tidak ada yang bisa dilalui: NullPointerException.", facts: s => { const c = M.callAt(M.U(s, 'call')); return [['call', c.line >= 0 ? M.CALL[c.line] : '—'], ['result', c.npe ? 'NullPointerException' : c.back > 0.98 ? B0.pages : '—']]; } },
  cret: { text: "int yang dikembalikan, disalin ke p.", facts: () => [['value', B0.pages]] },
  svars: { text: "Variabel String menyimpan referensi, bukan karakter.", facts: () => M.CONCAT_RUN.filter((r, i, a) => a.findLastIndex(x => x.v === r.v) === i).map(r => [r.v, `"${r.s}"`]) },
  sobjs: { text: "Objek String. Setiap penggabungan membuat yang baru; tidak ada yang pernah diubah.", facts: () => M.CONCAT_RUN.map((r, i) => [`object ${i + 1}`, `"${r.s}"`]) },
  srefs: { text: "s diarahkan ke objek baru; objek lama tidak berubah, dan tidak ada variabel di sini yang merujuk ke objek itu sekarang.", facts: () => [["s sebelum", `"${M.CONCAT_RUN[0].s}"`], ["s sesudah", `"${M.CONCAT_RUN[1].s}"`]] },
  chars: { text: `"${M.WORD}": ${M.WORD.length} karakter pada indeks 0 sampai ${M.WORD.length - 1}.`, facts: s => { const op = M.SOPS[M.sopAt(M.U(s, 'tiles')).i]; return [['call', op.code], ['returns', op.res]]; } },
  window: { text: "indexOf menggeser teks di sepanjang string dan berhenti di tempat pertama yang cocok; jika tidak pernah cocok, −1.", facts: () => M.SOPS.filter(o => o.find).map(o => [o.code, o.res]) },
  bounds: { text: "from adalah indeks pertama yang diambil; to adalah indeks pertama yang dilewatkan.", facts: () => M.SOPS.filter(o => o.from !== undefined).map(o => [o.code, o.res]) },
  cmpvars: { text: "Dua variabel String yang menyimpan referensi ke dua objek berbeda.", facts: () => [["a == b", CMP.out[2]]] },
  cmpobjs: { text: "Dua objek dengan karakter yang sama. equals membandingkan karakternya; == membandingkan objek mana.", facts: () => [['a.equals(b)', CMP.out[3]], ["a == b", CMP.out[2]]] },
  cmppeach: { text: `compareTo membandingkan karakter demi karakter; perbedaan pertama menentukan urutan.`, facts: () => [["perbedaan pertama", `index ${CMP.diff}`], [`"${CMP.a}".compareTo("${CMP.c}")`, 'positive']] },
  cmprefs: { text: "Referensi. a == b bernilai true hanya jika kedua panah menunjuk satu objek yang sama.", facts: () => [["objek yang sama", 'no']] },
};
