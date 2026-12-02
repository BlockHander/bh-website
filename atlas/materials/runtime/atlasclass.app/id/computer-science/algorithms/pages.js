// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every program, output and count comes from model.js, which runs the programs' own text.
import * as M from './model.js';
import { ST } from './world.js';

const esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
// a program as the exam sets it; hl: line indices to set in red
const pre = (lines, hl = []) => `<pre class="code">${lines.map((l, i) => hl.includes(i) ? `<span class="r">${esc(l)}</span>` : esc(l)).join('\n')}</pre>`;
const c = s => `<code>${esc(s)}</code>`;
const out = S => c(S.text);
const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(x => `<td>${x}</td>`).join('')}</tr>`).join('')}</table>`;
const cam = (key, dx, dy, dist, az = -6, el = 6) => ({ target: [ST[key] + dx, dy, 0], az, el, dist });
const at = (S, key) => s => M.play(S, M.T(s, key));
const lineNo = st => st.line >= 0 ? `line ${st.line + 1}` : 'finished';
const val = v => v === undefined ? '—' : typeof v === 'string' ? `"${v}"` : M.show(v);
const R = M.ROBOT, R2 = M.ROBOT2, CL = M.CLOCK;
const goalSq = `kolom ${R.goal[0] + 1}, baris ${R.goal[1] + 1}`;
const EVEN_IF = ['IF(n MOD 2 = 0)', '{', "  even ← true", '}', 'ELSE', '{', "  even ← false", '}'], EVEN_B = ["even ← (n MOD 2 = 0)"];
const evens = [7, 10].map(n => [n, M.run(["n ← " + n, ...EVEN_IF]).vars.even, M.run(["n ← " + n, ...EVEN_B]).vars.even]);
const SEARCH = ["found ← false", "FOR EACH item IN aList", '{', '  IF(item = target)', '  {', "    found ← true", '  }', '}'];
const CONTRARY = ["PROCEDURE contrary(prog)", '{', '  IF(halts(prog, prog))', '  {', "    REPEAT UNTIL(false)", '    {', '    }', '  }', '}'];
const truth = [[true, true], [true, false], [false, true], [false, false]].map(([p, q]) => [p, q, ...["p AND q", "p OR q", "NOT p"].map(e => M.run([`p ← ${p}`, `q ← ${q}`, `r ← ${e}`]).vars.r)]);
const B0 = M.BOOLS, CN = M.CONDS;
const lastBin = M.BIN[M.BIN.length - 1];

export const PAGES = [
  {
    kicker: "Bab 3", title: "Algoritma dan pemrograman", sub: "pseudocode ujian, dijalankan baris demi baris",
    body: `
      <p class="lede"><b>Algoritma</b> adalah sekumpulan instruksi berhingga yang menyelesaikan suatu tugas tertentu. Program adalah algoritma yang ditulis dalam bahasa pemrograman, sehingga komputer dapat menjalankannya.</p>
      <p>Gambar menjalankan sebuah program dalam pseudocode milik ujian itu sendiri. Robot (segitiga merah) mulai di kotak kiri bawah menghadap ke kanan, dan harus mencapai kotak tujuan biru di ${goalSq}. <code>GoalReached()</code> adalah prosedur yang mengembalikan <code>true</code> ketika robot berada di tujuan, seperti prosedur semacam itu didefinisikan dalam soal ujian.</p>
      ${pre(M.MAZE.lines)}
      <p>Setiap kali mengelilingi perulangan, robot maju jika kotak di depannya terbuka, dan jika tidak, ia berbelok ke kiri. Ia memeriksa tujuan ${M.MAZE_CHECKS} kali, bergerak ${M.MAZE_MOVES} kotak, dan berbelok ${M.MAZE_TURNS} kali. Garis merah pada kartu adalah pernyataan yang sedang dijalankan.</p>
      <p>Tiga hal membangun setiap algoritma: <b>urutan</b> (langkah-langkah berurutan), <b>seleksi</b> (<code>IF</code>: langkah mana yang dijalankan bergantung pada suatu kondisi) dan <b>iterasi</b> (<code>REPEAT</code>: langkah dijalankan lagi). Algoritma yang sama dapat ditulis dalam bahasa alami, sebagai diagram, dalam pseudocode, atau dalam bahasa pemrograman.</p>
      <p>Perintah robot ada di lembar referensi ujian: <code>MOVE_FORWARD()</code>, <code>ROTATE_LEFT()</code> dan <code>ROTATE_RIGHT()</code> (90° di tempat), dan <code>CAN_MOVE(direction)</code>, true jika kotak ke arah itu (kiri, kanan, depan, atau belakang, dari arah hadap robot) terbuka. Robot yang disuruh masuk ke kotak yang terhalang atau keluar dari kisi tetap di tempatnya, dan program berhenti.</p>
      <p>Bab ini adalah Gagasan Besar 3 AP Computer Science Principles, yang terbesar dalam ujian: <b>30–35%</b> dari soal pilihan ganda. Lembar referensi, dengan setiap pernyataan yang dipakai di sini, disediakan pada ujian.</p>`,
    cam: cam('maze', -0.65, 0, 23), lit: 'robot', look: {}, scene: 'maze',
    fig: "Robot, dijalankan oleh sebuah perulangan",
  },
  {
    kicker: '3.1', title: "Variabel dan penugasan", sub: "nama untuk sebuah nilai",
    body: `
      <p class="lede"><b>Variabel</b> adalah abstraksi di dalam program yang menyimpan sebuah nilai. Ia memiliki tempat penyimpanan untuk satu nilai pada satu waktu, meski nilai itu bisa berupa daftar yang berisi banyak nilai.</p>
      <p><b>Operator penugasan</b> ${c('←')} mengubah nilai yang diwakili sebuah variabel. ${c("a ← expression")} mengevaluasi ekspresi, lalu menaruh salinan hasilnya di <code>a</code>. Sebuah variabel menyimpan nilai yang paling baru ditugaskan kepadanya:</p>
      ${pre(M.VARS.lines.slice(0, 4), [1])}
      <p>menampilkan ${c(M.VARS.out[0])}: baris 2 menyalin nilai 1 ke <code>b</code>, dan mengubah <code>a</code> sesudahnya tidak menjangkau kembali ke <code>b</code>.</p>
      <p>Sisa program menukar <code>a</code> dan <code>b</code>. Ini membutuhkan variabel ketiga: ${c("a ← b")} saja akan menimpa <code>a</code> sebelum nilainya disimpan. Jadi <code>temp</code> menyimpan salinan terlebih dahulu. Seluruh program menampilkan ${out(M.VARS)}.</p>
      <p>Bahasa pemrograman menyediakan <b>tipe</b> data: bilangan, Boolean, string, dan daftar. Beberapa nilai lebih cocok dengan satu tipe daripada tipe lain: hitungan sebagai bilangan, pengaturan ya-atau-tidak sebagai Boolean, kode pos sebagai string (tidak pernah dijumlahkan, dan bisa diawali 0).</p>
      <p><b>Nama yang bermakna</b>, seperti <code>score</code> atau <code>canVote</code> dan bukan <code>x</code>, membuat kode lebih mudah dibaca dan menyatakan apa yang diwakili setiap nilai.</p>`,
    cam: cam('vars', 0, 0.2, 21), lit: 'cells', look: {}, scene: 'vars',
    fig: "Penugasan menyalin sebuah nilai",
  },
  {
    kicker: '3.2', title: "Daftar dan abstraksi data", sub: "banyak nilai dengan satu nama",
    body: `
      <p class="lede"><b>Daftar</b> adalah barisan <b>elemen</b> yang berurutan. Setiap elemen memiliki <b>indeks</b> yang unik: pada ujian, elemen pertama berada pada indeks 1.</p>
      ${pre(M.LIST.lines)}
      <p>${c(M.LIST.lines[0])} membuat daftar berisi empat elemen; ${c("aList ← []")} akan membuat daftar kosong. ${c(M.LIST.lines[1])} menugaskan <b>salinan</b> daftar, sehingga mengubah <code>scores[1]</code> sesudahnya tidak memengaruhi <code>copy</code>: program menampilkan ${out(M.LIST)}.</p>
      <p>Indeks berjalan dari 1 sampai panjang daftar. Memakai indeks lain mana pun, seperti <code>scores[5]</code> di sini, adalah kesalahan: program menampilkan pesan kesalahan dan berhenti.</p>
      <p><b>Abstraksi data</b> memberi nama pada sekumpulan data, memisahkan apa itu (daftar nilai ujian) dari rincian konkret tentang bagaimana ia disimpan. Program yang ditulis dengan daftar <code>scores</code> bekerja sama saja entah ada empat skor atau empat ratus: lebih mudah dikembangkan dan dipelihara daripada program dengan variabel terpisah untuk setiap skor.</p>
      <p>Daftar memungkinkan banyak item yang berkaitan diperlakukan sebagai satu nilai, dan elemennya bisa bertipe berbeda. Bahasa menyebut daftar dengan nama yang berbeda, seperti <b>array</b>.</p>
      <p><b>String</b> adalah barisan karakter yang berurutan, diindeks dengan cara yang sama: dalam <code>"data"</code>, karakter pada indeks 1 adalah <code>d</code>.</p>`,
    cam: cam('list', -0.2, 0, 22), lit: 'copy', look: {}, scene: 'list',
    fig: "Sebuah daftar dan salinannya",
  },
  {
    kicker: '3.3', title: "Ekspresi matematika", sub: "urutan, aritmetika, dan MOD",
    body: `
      <p class="lede"><b>Urutan</b> adalah menjalankan setiap langkah algoritma dalam urutan pernyataan yang diberikan. <b>Pernyataan kode</b> adalah bagian dari kode program yang menyatakan sebuah aksi yang harus dijalankan.</p>
      <p><b>Ekspresi</b> adalah sebuah nilai, variabel, operator yang dikenakan pada nilai, atau pemanggilan prosedur yang mengembalikan nilai. Setiap ekspresi dievaluasi menjadi satu nilai, mengikuti urutan operasi yang ditetapkan bahasa itu.</p>
      <p>Operator aritmetika ujian adalah <code>+</code>, <code>-</code>, <code>*</code>, <code>/</code> dan <code>MOD</code>. Pembagian memberi hasil yang tepat: ${c(M.EXPR.lines[0].slice(8, -1))} adalah ${c(M.EXPR.out[0])}. <code>a MOD b</code> adalah <b>sisa bagi</b> ketika <code>a</code> dibagi <code>b</code> (untuk bilangan bulat <code>a</code> ≥ 0 dan <code>b</code> &gt; 0).</p>
      <p>Gambar menghitung ${CL.a} langkah mengelilingi jam dengan ${CL.b} posisi. Ia membuat ${Math.floor(CL.a / CL.b)} putaran penuh dan ${CL.a % CL.b} langkah lagi: ${CL.a} ÷ ${CL.b} = ${M.EXPR.out[0]} putaran, dan jarum berhenti di ${M.EXPR.out[1]} = ${CL.a} MOD ${CL.b}.</p>
      ${pre(M.EXPR.lines)}
      <p>Urutan operasinya sama seperti dalam matematika, dengan <code>MOD</code> pada tingkat yang sama dengan <code>*</code> dan <code>/</code>, dikerjakan dari kiri ke kanan. Jadi baris 3 adalah 3 * 4 = 12, lalu 12 MOD 5 = 2, lalu 2 + 2: menampilkan ${c(M.EXPR.out[2])}. Tanda kurung pada baris 4 mengubahnya menjadi 20 MOD 5, yaitu ${c(M.EXPR.out[3])}. Program menampilkan ${out(M.EXPR)}.</p>
      <p>Kode dibaca oleh manusia sekaligus komputer: nama yang jelas, tata letak, dan tanda kurung membuat langkah algoritma lebih mudah diikuti.</p>`,
    cam: cam('expr', 0, 0.1, 22), lit: 'clock', look: {}, scene: 'expr',
    fig: `${CL.a} langkah mengelilingi ${CL.b} posisi`,
  },
  {
    kicker: '3.4', title: "Tali", sub: "penggabungan dan substring",
    body: `
      <p class="lede"><b>Penggabungan string</b> menyambung dua string atau lebih ujung ke ujung untuk membuat string baru. <b>Substring</b> adalah bagian dari string yang ada.</p>
      <p>Lembar referensi ujian tidak punya prosedur string sendiri, jadi soal yang memakai string menjelaskan prosedur yang dipakainya. Halaman ini memakai dua, yang didefinisikan seperti soal akan mendefinisikannya:</p>
      <ul><li><code>concat(str1, str2)</code> mengembalikan satu string: <code>str1</code> diikuti <code>str2</code>.</li>
      <li><code>substring(str, start, length)</code> mengembalikan <code>length</code> karakter dari <code>str</code> yang dimulai pada indeks <code>start</code> (karakter pertama berada pada indeks 1).</li></ul>
      ${pre(M.STR.lines)}
      <p><code>word</code> menjadi ${c(val(M.STR.vars.word))}. Karakter ${M.SUB.start} sampai ${M.SUB.start + M.SUB.len - 1} darinya adalah substring: program menampilkan ${out(M.STR)}.</p>
      <p>Penggabungan menjaga urutan masukannya: <code>concat(second, first)</code> akan menjadi ${c(val(M.run(["x ← concat(\"" + M.STR.vars.second + '", "' + M.STR.vars.first + '")']).vars.x))}. Dan tidak ada prosedur yang mengubah <code>first</code>, <code>second</code> atau <code>word</code>: masing-masing mengembalikan string baru.</p>`,
    cam: cam('str', -0.2, 0, 22), lit: 'tiles', look: {}, scene: 'str',
    fig: "Digabung, lalu dibongkar",
  },
  {
    kicker: '3.5', title: "Ekspresi Boolean", sub: "benar atau salah",
    body: `
      <p class="lede">Nilai <b>Boolean</b> adalah <code>true</code> atau <code>false</code>.</p>
      <p><b>Operator relasional</b> <code>=</code>, <code>≠</code>, <code>&gt;</code>, <code>&lt;</code>, <code>≥</code> dan <code>≤</code> membandingkan dua variabel, ekspresi, atau nilai, dan menghasilkan sebuah Boolean: <code>a = b</code> adalah <code>true</code> jika <code>a</code> dan <code>b</code> sama, dan <code>false</code> jika tidak.</p>
      <p><b>Operator logika</b> menggabungkan Boolean. <code>NOT condition</code> bernilai true jika kondisinya false. <code>condition1 AND condition2</code> bernilai true hanya jika keduanya true. <code>condition1 OR condition2</code> bernilai true jika salah satunya true, atau keduanya. Setiap operan adalah ekspresi Boolean atau satu nilai Boolean.</p>
      ${tbl(["<code>p</code>", "<code>q</code>", "<code>p AND q</code>", "<code>p OR q</code>", "<code>NOT p</code>"], truth.map(r => r.map(v => `<code>${v}</code>`)))}
      <p>Di sebuah negara hipotetis, kamu harus berusia minimal 16 tahun untuk mengemudi dan minimal 18 tahun untuk memilih. Gambar menguji usia ${M.AGES.join(', ')}:</p>
      ${pre(M.BOOL_LINES)}
      <p>Program menampilkan ${B0.map(b => c(b.out)).join(', ')} untuk mereka: hanya ${B0.filter(b => b.out === 'true').map(b => b.age).join(' and ')} yang boleh mengemudi tetapi belum boleh memilih. <code>INPUT()</code> mengambil sebuah nilai dari pengguna.</p>`,
    cam: cam('bool', 0.2, 0.2, 23), lit: 'gates', look: {}, scene: 'bool',
    fig: "Perbandingan menjadi ekspresi logika",
  },
  {
    kicker: '3.6–3.7', title: "Kondisional", sub: "IF, ELSE, dan yang satu di dalam yang lain",
    body: `
      <p class="lede"><b>Seleksi</b> menentukan bagian algoritma mana yang dijalankan, dari apakah suatu kondisi true atau false.</p>
      <p><b>Pernyataan kondisional</b> (pernyataan if) mengubah alur kendali sekuensial. ${c('IF(condition)')} menjalankan bloknya ketika kondisi bernilai <code>true</code>, dan tidak melakukan apa-apa ketika <code>false</code>. Dengan <code>ELSE</code>, blok pertama dijalankan ketika kondisi true dan blok kedua jika tidak: tepat satu dari keduanya.</p>
      <p><b>Kondisional bersarang</b> adalah pernyataan kondisional di dalam pernyataan kondisional. Di sini <code>IF</code> kedua dicapai hanya ketika kondisi pertama false:</p>
      ${pre(M.COND_LINES)}
      <p>Gambar memasukkan ${CN.map(x => x.temp).join(', ')}. ${CN[0].temp} lebih besar dari 30: ${c('"' + CN[0].out + '"')}, dan <code>ELSE</code> tidak pernah dijalankan. ${CN[1].temp} gagal pada ujian pertama dan lolos pada yang kedua: ${c('"' + CN[1].out + '"')}. ${CN[2].temp} gagal pada keduanya: ${c('"' + CN[2].out + '"')}.</p>
      <p>Urutan pengujian itu penting. Setiap masukan mengikuti satu jalur dan menampilkan satu kata; membaca kondisi dari atas ke bawah, seperti yang dilakukan komputer, memberi hasilnya.</p>`,
    cam: cam('cond', -0.4, 0.3, 23), lit: 'temp', look: {}, scene: 'cond',
    fig: "Satu nilai, satu jalur",
  },
  {
    kicker: '3.8', title: "Iterasi", sub: "REPEAT n TIMES dan REPEAT UNTIL",
    body: `
      <p class="lede"><b>Iterasi</b> adalah bagian algoritma yang berulang. Ia berulang sebanyak jumlah tertentu, atau sampai suatu kondisi terpenuhi.</p>
      <p>Pernyataan iterasi mengubah alur kendali sekuensial dengan mengulang sebuah blok pernyataan nol kali atau lebih. ${c("REPEAT n TIMES")} menjalankan bloknya <code>n</code> kali. ${c("REPEAT UNTIL(condition)")} menjalankan bloknya lagi dan lagi sampai kondisinya <code>true</code>:</p>
      ${pre(M.ITER.lines)}
      <p>Perulangan pertama menggandakan <code>n</code> tiga kali dan program menampilkan ${c(M.ITER.out[0])}. Perulangan kedua terus menggandakan sampai <code>n</code> &gt; ${M.ITER_LIMIT}: ia memeriksa kondisi sebelum setiap putaran, menjalankan ${M.ITER.steps.filter(s => s.line === 8).length} putaran lagi, dan menampilkan ${c(M.ITER.out[1])}.</p>
      <p>Dalam <code>REPEAT UNTIL</code>, kondisi diperiksa <b>sebelum</b> setiap putaran. Jika sudah true sejak awal, blok tidak dijalankan sama sekali. Jika kondisi tidak pernah bisa menjadi true (di sini, jika perulangan mengalikan <code>n</code> dengan 1), perulangan tidak pernah berakhir: sebuah <b>perulangan tak hingga</b>.</p>`,
    cam: cam('iter', -0.4, 0, 22), lit: 'nbar', look: {}, scene: 'iter',
    fig: "n menggandakan diri, dibanding garis berhenti",
  },
  {
    kicker: '3.9', title: "Mengembangkan algoritma", sub: "cara berbeda, tugas sama",
    body: `
      <p class="lede">Algoritma dapat ditulis dengan cara berbeda dan tetap menyelesaikan tugas yang sama. Dan algoritma yang tampak mirip dapat memberi hasil berbeda.</p>
      <p>Gambar menjalankan dua algoritma berdampingan. Keduanya memiliki pernyataan yang sama, dengan dua baris bertukar tempat. A menambah sebelum menampilkan, B menampilkan sebelum menambah: A menampilkan ${out(M.DEV_A)}, B menampilkan ${out(M.DEV_B)}.</p>
      <p>Beberapa pernyataan kondisional dapat ditulis sebagai ekspresi Boolean yang ekuivalen, dan sebaliknya. Keduanya berikut menetapkan <code>even</code> sebagai apakah <code>n</code> genap:</p>
      ${pre(EVEN_IF)}
      ${pre(EVEN_B)}
      <p>(Untuk <code>n</code> = ${evens.map(([n, a, b]) => `${n}, keduanya menghasilkan <code>${a}</code>${a === b ? '' : " dan <code>" + b + '</code>'}`).join('; for ')}.)</p>
      <p>Algoritma yang berbeda dapat dikembangkan untuk menyelesaikan masalah yang sama. Algoritma baru dapat berasal dari sebuah gagasan, dari menggabungkan algoritma yang ada, atau dari memodifikasi salah satunya. Beberapa algoritma yang sudah ada yang layak diketahui: mencari maksimum atau minimum dari dua bilangan atau lebih; menghitung jumlah atau rata-rata; menentukan apakah satu bilangan bulat habis dibagi bilangan bulat lain (<code>a MOD b = 0</code>); dan mencari jalur robot melalui labirin.</p>
      <p>Membangun dari algoritma benar yang sudah ada menghemat waktu pengembangan dan pengujian, dan membuat kesalahan lebih mudah ditemukan: bagian-bagiannya sudah diketahui berfungsi.</p>`,
    cam: cam('dev', -0.3, 0.6, 22), lit: 'deva', look: {}, scene: 'dev',
    fig: "Dua baris bertukar, keluaran berbeda",
  },
  {
    kicker: '3.10', title: "Operasi daftar", sub: "INSERT, APPEND, REMOVE, LENGTH",
    body: `
      <p class="lede">Lembar referensi ujian memberi sekumpulan kecil operasi daftar. INSERT dan REMOVE menggeser elemen setelahnya, sehingga indeks selalu berjalan 1, 2, 3 … tanpa celah.</p>
      ${tbl(['operation', "fungsinya"], [
        [c('aList[i]'), "elemen pada indeks <code>i</code>"],
        [c("x ← aList[i]"), "menugaskan elemen pada indeks <code>i</code> ke <code>x</code>"],
        [c("aList[i] ← x"), "menugaskan <code>x</code> ke elemen pada indeks <code>i</code>"],
        [c('INSERT(aList, i, value)'), "menggeser elemen pada indeks ≥ <code>i</code> ke kanan, menaruh <code>value</code> pada <code>i</code>; length + 1"],
        [c('APPEND(aList, value)'), "menaruh <code>value</code> di akhir; length + 1"],
        [c('REMOVE(aList, i)'), "menghapus elemen pada <code>i</code>, menggeser elemen berikutnya ke kiri; length − 1"],
        [c('LENGTH(aList)'), "banyaknya elemen dalam daftar sekarang"],
      ])}
      ${pre(M.OPS.lines)}
      <p>Setelah baris 2 daftarnya ${c(val(M.OPS.steps[2].vars.pets))}, setelah baris 3 ${c(val(M.OPS.steps[3].vars.pets))}, setelah baris 4 ${c(val(M.OPS.steps[4].vars.pets))}. Program menampilkan ${out(M.OPS)}: <code>"bird"</code> pindah dari indeks 2 ke indeks 1 ketika <code>"cat"</code> dihapus.</p>
      <p>Setiap bahasa mengimplementasikan prosedur daftar dengan aturan sintaksisnya sendiri; pada ujian, prosedurnya seperti ini.</p>`,
    cam: cam('ops', -0.2, 0.1, 22), lit: 'pets', look: {}, scene: 'ops',
    fig: "Elemen bergeser sepanjang daftar",
  },
  {
    kicker: '3.10', title: "Menelusuri daftar", sub: "FOR EACH, dan pencarian linear",
    body: `
      <p class="lede"><b>Penelusuran</b> mengakses elemen-elemen daftar satu per satu. <b>Penelusuran lengkap</b> mengakses setiap elemen; <b>penelusuran sebagian</b> hanya sebagian di antaranya.</p>
      <p>${c("FOR EACH item IN aList")} menugaskan setiap elemen daftar ke <code>item</code> secara berurutan, dari pertama sampai terakhir, dan menjalankan bloknya sekali untuk masing-masing. Yang ini mencari nilai terbesar:</p>
      ${pre(M.MAX.lines)}
      <p>Penunjuk pada gambar adalah <code>n</code>; <code>max</code> (biru) menyimpan nilai terbesar sejauh ini, dan diganti hanya ketika <code>n</code> lebih besar. Program menampilkan ${out(M.MAX)}. Pola yang sama mencari minimum (dengan <code>&lt;</code>), atau jumlah (menambahkan setiap <code>n</code> ke total), dan rata-rata (jumlah dibagi <code>LENGTH</code>).</p>
      <p><b>Pencarian linear</b> (pencarian sekuensial) memeriksa setiap elemen secara berurutan sampai menemukan nilai yang diinginkan atau telah memeriksa semuanya. Yang ini ditulis sebagai penelusuran lengkap, jadi ia memeriksa semuanya bagaimanapun hasilnya:</p>
      ${pre(SEARCH)}
      <p>Pernyataan iterasi apa pun dapat menelusuri daftar: <code>REPEAT</code> dengan indeks yang menghitung dari 1 sampai <code>LENGTH(aList)</code> juga bisa, dan dapat berhenti di tengah jalan.</p>`,
    cam: cam('max', -0.6, 0.1, 22), lit: 'pointer', look: {}, scene: 'max',
    fig: "Setiap elemen dikunjungi, yang terbesar disimpan",
  },
  {
    kicker: '3.11', title: "Pencarian biner", sub: "dibagi dua, dan dibagi dua lagi",
    body: `
      <p class="lede"><b>Pencarian biner</b> mulai dari tengah himpunan data yang <b>terurut</b> dan menyingkirkan separuhnya, lalu mengulang pada separuh yang tersisa, sampai menemukan nilainya atau telah menyingkirkan semuanya.</p>
      <p>Gambar mencari ${M.TARGET} di antara ${M.SORTED.length} bilangan terurut. ${M.BIN.map((b, i) => `Pemeriksaan ${i + 1}: bagian tengah dari yang tersisa adalah ${b.v}${b.v === M.TARGET ? ", ditemukan" : b.v < M.TARGET ? `, terlalu kecil, jadi semuanya sampai ke situ dibuang` : `, terlalu besar, jadi ia dan semua setelahnya dibuang`}`).join('. ')}. ${M.BIN.length} pemeriksaan; pencarian linear, dari awal, akan membutuhkan ${M.LINEAR}.</p>
      <p>Ini hanya berhasil karena datanya <b>terurut</b>: mengetahui bahwa nilai tengah terlalu kecil memberitahumu bahwa seluruh separuh kiri terlalu kecil. Pada data yang tidak terurut, pencarian biner tidak dapat dipakai.</p>
      <p>Setiap pemeriksaan membagi dua apa yang tersisa, sehingga menggandakan data hanya menambah satu pemeriksaan. Pemeriksaan terbanyak yang mungkin dibutuhkan sebuah pencarian:</p>
      ${tbl(["elemen terurut", "pemeriksaan terbanyak, pencarian biner", "pemeriksaan terbanyak, pencarian linear"], M.BIN_TABLE.map(r => [r.n.toLocaleString('en-US'), r.checks, r.n.toLocaleString('en-US')]))}
      <p>Jadi pencarian biner sering kali jauh lebih efisien daripada pencarian linear pada data terurut. (Bagaimana program tertentu mengimplementasikannya di luar cakupan mata pelajaran; gagasannya, syaratnya, dan menghitung pemeriksaannya termasuk di dalamnya.)</p>`,
    cam: cam('bin', 0, 0.4, 22), lit: 'middle', look: {}, scene: 'bin',
    fig: `Mencari ${M.TARGET}`,
  },
  {
    kicker: '3.12', title: "Memanggil prosedur", sub: "argumen masuk, nilai kembali",
    body: `
      <p class="lede"><b>Prosedur</b> adalah sekelompok instruksi pemrograman bernama yang dapat memiliki parameter dan nilai kembalian. Bahasa menyebutnya juga metode atau fungsi.</p>
      <p><b>Parameter</b> adalah variabel masukan sebuah prosedur. <b>Argumen</b> adalah nilai yang diberikan kepadanya ketika dipanggil: dalam ${c('rectArea(3, 4)')}, 3 ditugaskan ke <code>w</code> dan 4 ke <code>h</code>.</p>
      ${pre(M.CALL.lines)}
      <p>Pemanggilan <b>menyela</b> urutan: program menjalankan pernyataan prosedur, lalu kendali kembali ke titik tepat setelah pemanggilan. ${c('RETURN(expression)')} mengirim kendali kembali seketika, dengan nilai ekspresinya; ${c("result ← procName(arg1, arg2)")} menugaskan nilai itu. Di sini <code>a</code> menjadi ${val(M.CALL.vars.a)}, <code>b</code> menjadi ${val(M.CALL.vars.b)}, dan program menampilkan ${out(M.CALL)}.</p>
      <p>Prosedur boleh menerima nol argumen atau lebih. Lembar referensi juga menyediakan dua: ${c('DISPLAY(expression)')} menampilkan nilai diikuti spasi, dan ${c('INPUT()')} menerima nilai dari pengguna dan mengembalikannya.</p>`,
    cam: cam('call', -0.5, 0.1, 22), lit: 'procbox', look: {}, scene: 'call',
    fig: "Masuk ke prosedur dan kembali",
  },
  {
    kicker: '3.13', title: "Mengembangkan prosedur", sub: "abstraksi prosedural",
    body: `
      <p class="lede"><b>Abstraksi prosedural</b> memberi nama pada sebuah proses, sehingga dapat dipakai dengan hanya mengetahui apa yang dilakukannya, bukan bagaimana melakukannya.</p>
      ${pre(M.MOVEN.lines)}
      <p>${c('moveN(n)')} menggerakkan robot <code>n</code> kotak ke depan. Dengan sebuah <b>parameter</b>, satu prosedur melayani setiap jarak: kode yang sama menggerakkan robot 3 kotak, lalu 2. Tanpanya, program akan mengulang perulangan setiap kali, dengan hanya hitungannya yang berubah. Abstraksi prosedural mengekstrak ciri bersama dari kode semacam itu untuk menggeneralisasinya, dan penggunaan ulang alih-alih duplikasi membantu mengelola kompleksitas. Robot berakhir di kolom ${M.MOVEN.robot.x + 1}, baris ${M.MOVEN.robot.y + 1}, menghadap ${M.DIRNAME[M.MOVEN.robot.dir]}.</p>
      <p>Masalah besar dapat diselesaikan dengan menyelesaikan submasalah yang lebih kecil, masing-masing dengan prosedurnya sendiri. Membagi program menjadi subprogram terpisah disebut <b>modularitas</b>, dan prosedur yang diberi nama baik membuat kode lebih mudah dibaca.</p>
      <p>Karena pemanggil hanya bergantung pada apa yang dilakukan sebuah prosedur, bagian dalamnya dapat diubah (dibuat lebih cepat, lebih efisien, atau memakai penyimpanan lebih sedikit) tanpa memberi tahu siapa pun yang memakainya, selama apa yang dilakukannya tetap sama.</p>
      <p>Prosedur didefinisikan dengan ${c("PROCEDURE procName(parameter1, parameter2, …)")} dan sebuah blok; dengan ${c('RETURN(expression)')} di dalamnya, ia mengembalikan nilai. <code>RETURN</code> boleh muncul di mana saja dalam prosedur, dan langsung mengembalikan.</p>`,
    cam: cam('proc', -0.5, 0, 23), lit: 'robot2', look: {}, scene: 'proc',
    fig: "Satu prosedur, dua jarak",
  },
  {
    kicker: '3.14', title: "Pustaka dan API", sub: "kode yang sudah ditulis",
    body: `
      <p class="lede"><b>Pustaka perangkat lunak</b> berisi prosedur yang dapat dipakai untuk membuat program baru. Pustaka membuat program kompleks lebih sederhana untuk ditulis.</p>
      <p>Kode yang ada dapat berasal dari dalam proyek (kode yang ditulis sebelumnya) atau dari luarnya (pustaka yang ditulis orang lain). <b>Antarmuka program aplikasi (API)</b> adalah spesifikasi tentang bagaimana prosedur pustaka berperilaku dan dapat dipakai: namanya, apa yang diterimanya, dan apa yang dikembalikannya. <b>Dokumentasi</b>-nya adalah cara programmer mempelajari perilaku itu.</p>
      <p>Pada gambar, sebuah pustaka hipotetis mendokumentasikan tiga prosedur:</p>
      ${tbl(['procedure', 'documentation'], M.API.map(a => [c(a.name), a.doc]))}
      ${pre(M.LIB_PROG)}
      <p>Program tidak pernah melihat kodenya, hanya dokumentasinya, dan menampilkan ${out(M.LIB)}. Ketika memanggil salah satunya, kendali berjalan di dalam pustaka (buku terangkat) dan kembali dengan sebuah nilai.</p>
      <p>Memilih prosedur pustaka yang tepat (yang perilaku terdokumentasinya sesuai dengan tugas) menghemat penulisan, dan pengujian, kode sendiri.</p>`,
    cam: cam('lib', 0, 0.1, 22), lit: 'shelf', look: {}, scene: 'lib',
    fig: "Sebuah program dan pustakanya",
  },
  {
    kicker: '3.15–3.16', title: "Nilai acak dan simulasi", sub: "RANDOM, dan model dunia",
    body: `
      <p class="lede">${c('RANDOM(a, b)')} mengembalikan bilangan bulat acak dari <code>a</code> sampai <code>b</code>, termasuk keduanya, masing-masing sama mungkinnya: <code>RANDOM(1, 3)</code> bisa mengembalikan 1, 2 atau 3. Jadi setiap kali menjalankan program yang memakainya dapat memberi hasil berbeda.</p>
      ${pre(M.DICE.lines)}
      <p>Gambar melempar dadu ${M.ROLLS} kali dan menghitung setiap hasil. Satu kali jalan memberi ${M.DICE_COUNTS.map((n, i) => `${n} ${i + 1}s`).join(', ')}: mendekati ${M.ROLLS / 6} masing-masing, tetapi tidak persis, dan jalan kedua akan berbeda.</p>
      <p><b>Simulasi</b> adalah abstraksi dari objek atau fenomena yang lebih kompleks, dibuat untuk tujuan tertentu. Ia mewakili keadaan fenomena yang berubah dengan kumpulan nilai yang bervariasi, dan generator bilangan acak dapat memodelkan variabilitas dunia nyata.</p>
      <p>Membangunnya berarti menghilangkan rincian dan menyederhanakan: dadu simulasi tidak pernah gompal, mendarat di sisinya, atau menggelinding dari meja. Pilihan tentang apa yang disertakan atau ditinggalkan itu dapat memberi simulasi <b>bias</b>.</p>
      <p>Simulasi meniru kejadian nyata untuk menarik kesimpulan, tanpa kendala dunia nyata. Simulasi paling berguna ketika percobaan nyata tidak praktis: terlalu besar, terlalu kecil, terlalu cepat, terlalu lambat, terlalu mahal, atau terlalu berbahaya. Simulasi membantu membentuk dan menyempurnakan hipotesis tentang hal yang dimodelkannya.</p>`,
    cam: cam('dice', -0.3, 0.1, 22), lit: 'counts', look: {}, scene: 'dice',
    fig: `${M.ROLLS} lemparan RANDOM(1, 6)`,
  },
  {
    kicker: '3.17', title: "Efisiensi algoritma", sub: "waktu yang wajar dan tidak wajar",
    body: `
      <p class="lede"><b>Masalah</b> adalah deskripsi umum sebuah tugas; sebuah <b>instans</b> menambahkan masukan yang spesifik. Mengurutkan adalah masalah; mengurutkan daftar (2, 3, 1, 7) adalah instans.</p>
      <p><b>Masalah keputusan</b> memiliki jawaban ya-atau-tidak (apakah ada jalur dari A ke B?). <b>Masalah optimasi</b> meminta yang terbaik dari banyak solusi (berapa jalur terpendek dari A ke B?).</p>
      <p><b>Efisiensi</b> memperkirakan sumber daya komputasi yang dipakai sebuah algoritma, sebagai fungsi ukuran masukannya. Secara informal, hitung berapa kali sebuah pernyataan atau sekelompok pernyataan dijalankan. Algoritma benar yang berbeda untuk masalah yang sama dapat memiliki efisiensi yang berbeda, seperti pencarian linear dan biner.</p>
      ${tbl(["ukuran masukan <i>n</i>", ...M.GROW.map(g => `${g.name}: ${g.tex} langkah`)], M.GROW_TABLE.map(r => [r.n, ...r.v.map(v => v.toLocaleString('en-US'))]))}
      <p>Algoritma yang jumlah langkahnya tumbuh seperti polinomial (konstan, <i>n</i>, <i>n</i><sup>2</sup>, <i>n</i><sup>3</sup> …) berjalan dalam waktu yang <b>wajar</b>. Pertumbuhan eksponensial (2<sup><i>n</i></sup>) atau faktorial <b>tidak wajar</b>: setiap item yang ditambahkan menggandakan kerja, atau lebih buruk.</p>
      <p>Beberapa masalah tidak dapat diselesaikan dalam waktu yang wajar, karena belum diketahui algoritma efisien untuknya. Mencari rute terpendek melewati banyak kota, mengunjungi masing-masing sekali, adalah salah satunya: memeriksa setiap rute memakan waktu yang tidak wajar lamanya. Maka dicari solusi pendekatan, memakai <b>heuristik</b>: pendekatan yang memberi solusi yang tidak dijamin optimal, dipakai ketika menemukan yang optimal tidak praktis.</p>`,
    cam: cam('eff', 0, -0.4, 23), lit: 'grow2', look: {}, scene: 'eff',
    fig: "Langkah dibanding ukuran masukan",
  },
  {
    kicker: '3.18', title: "Masalah yang tidak dapat diputuskan", sub: "apa yang tidak dapat dijawab algoritma mana pun",
    body: `
      <p class="lede"><b>Masalah yang dapat diputuskan</b> adalah masalah keputusan yang untuknya sebuah algoritma dapat memberi jawaban benar untuk setiap masukan: “apakah bilangan itu genap?” adalah salah satunya (<code>n MOD 2 = 0</code>).</p>
      <p><b>Masalah yang tidak dapat diputuskan</b> adalah masalah yang untuknya tidak ada algoritma yang dapat dibangun yang selalu memberi jawaban ya-atau-tidak yang benar. Beberapa instansnya mungkin dapat diselesaikan oleh suatu algoritma, tetapi tidak ada algoritma yang menyelesaikan semuanya.</p>
      <p>Yang paling terkenal adalah <b>masalah penghentian</b> (halting problem): diberi program apa pun dan masukannya, apakah program itu akan selesai, atau berjalan selamanya? Untuk banyak instans jawabannya mudah: ${c(M.HALT[0].name)} berhenti, dan ${c("REPEAT UNTIL(false)")} tanpa apa pun yang dapat mengubahnya tidak pernah berhenti.</p>
      <p>Tetapi misalkan ada prosedur <code>halts(prog, input)</code> yang selalu menjawab dengan benar. Maka prosedur ini dapat ditulis:</p>
      ${pre(CONTRARY)}
      <p>Berikan <code>contrary</code> kepada dirinya sendiri. Jika <code>halts</code> mengatakan ia berhenti, ia berulang selamanya; jika <code>halts</code> mengatakan ia berjalan selamanya, ia langsung berhenti. Jawaban mana pun salah, sehingga tidak ada <code>halts</code> semacam itu. Pemutus pada gambar mampu menangani tiga program pertama dan tidak dapat menjawab yang keempat.</p>
      <p>(Menentukan apakah suatu masalah tidak dapat diputuskan di luar cakupan mata pelajaran; mengetahui bahwa masalah semacam itu ada termasuk di dalamnya.)</p>`,
    cam: cam('halt', 0, 0.3, 21), lit: 'decider', look: {}, scene: 'halt',
    fig: "Pemutus yang tidak mungkin ada",
  },
];

// the breakdowns: one per assembly; facts read the moment shown
const lineFacts = (S, key) => s => { const st = at(S, key)(s); return [['running', lineNo(st)], ["keluaran sejauh ini", st.b.out.join(' ') || '—']]; };
export const PLATES = {
  mazecode: { text: "Program: perulangan REPEAT UNTIL yang membungkus IF/ELSE. Urutan, seleksi, dan iterasi dalam sebelas baris.", facts: s => { const st = at(M.MAZE, 'maze')(s); return [['running', lineNo(st)], ["pemeriksaan tujuan", M.MAZE_CHECKS], ['moves', M.MAZE_MOVES], ["belokan kiri", M.MAZE_TURNS]]; } },
  grid: { text: `Kisi ${R.w} × ${R.h}: kotak terbuka, kotak terhalang (abu-abu) yang tidak boleh dimasuki robot, dan tujuan (biru).`, facts: () => [['size', `${R.w} × ${R.h}`], ['blocked', R.blocked.length], ['goal', goalSq]] },
  robot: { text: "Robot: ia menghadap ke arah yang ditunjuk titiknya, maju satu kotak, atau berbelok 90° di tempat.", facts: s => { const r = at(M.MAZE, 'maze')(s).a.robot; return [['square', `kolom ${r.x + 1}, baris ${r.y + 1}`], ['facing', M.DIRNAME[r.dir]]]; } },
  varscode: { text: "Sembilan pernyataan, dijalankan berurutan: contoh dari CED sendiri, lalu pertukaran lewat temp.", facts: lineFacts(M.VARS, 'vars') },
  cells: { text: "Setiap variabel menyimpan satu nilai pada satu waktu: yang paling baru ditugaskan. Penugasan menyalin sebuah nilai ke dalamnya.", facts: s => { const v = at(M.VARS, 'vars')(s).b.vars; return M.VAR_NAMES.map(n => [n, val(v[n])]); } },
  varsout: { text: "DISPLAY menampilkan sebuah nilai diikuti spasi.", facts: () => [["keluaran akhir", M.VARS.text]] },
  listcode: { text: "Sebuah daftar, salinannya, satu elemen diubah, lalu tiga nilai ditampilkan.", facts: lineFacts(M.LIST, 'list') },
  scores: { text: "Daftar scores: empat elemen pada indeks 1 sampai 4.", facts: s => [['scores', val(at(M.LIST, 'list')(s).b.vars.scores)], ['LENGTH', M.LIST.vars.scores.length]] },
  copy: { text: "copy ← scores menugaskan salinan, jadi mengubah scores[1] tidak mengubahnya.", facts: () => [['copy', val(M.LIST.vars.copy)], ['scores', val(M.LIST.vars.scores)]] },
  listout: { text: "Apa yang ditampilkan ketiga pernyataan DISPLAY.", facts: () => [['output', M.LIST.text]] },
  exprcode: { text: "Empat ekspresi, masing-masing ditampilkan. MOD memiliki prioritas yang sama dengan * dan /.", facts: () => M.EXPR.lines.map((l, i) => [l.slice(8, -1), M.EXPR.out[i]]) },
  clock: { text: `Jam dengan ${CL.b} posisi, 0 sampai ${CL.b - 1}. Menghitung ${CL.a} langkah dari 0 menyisakan jarum di ${CL.a} MOD ${CL.b}.`, facts: s => { const k = Math.floor(M.clockAt(M.U(s, 'expr')).ticks); return [['steps', k], ["putaran penuh", Math.floor(k / CL.b)], ['position', k % CL.b]]; } },
  hand: { text: "Jarum: satu posisi per langkah, kembali ke 0 setelah setiap putaran.", facts: () => [[`${CL.a} / ${CL.b}`, M.EXPR.out[0]], [`${CL.a} MOD ${CL.b}`, M.EXPR.out[1]]] },
  strcode: { text: "Dua string digabung oleh concat, dan empat karakter diambil oleh substring.", facts: lineFacts(M.STR, 'str') },
  tiles: { text: "String adalah barisan karakter yang berurutan, diindeks mulai dari 1.", facts: () => [['first', val(M.STR.vars.first)], ['second', val(M.STR.vars.second)], ['word', val(M.STR.vars.word)], ['part', val(M.STR.vars.part)]] },
  strout: { text: "Apa yang ditampilkan DISPLAY.", facts: () => [['output', M.STR.text]] },
  boolcode: { text: "Dua ekspresi relasional, masing-masing sebuah Boolean, digabung dengan NOT dan AND.", facts: s => { const b = M.boolAt(M.U(s, 'bool')); return [['age', b.age], ['canDrive', `${b.drive}`], ['canVote', `${b.vote}`]]; } },
  gates: { text: "Ekspresi sebagai gerbang: setiap perbandingan menghasilkan true atau false; NOT membaliknya; AND memerlukan keduanya.", facts: s => { const b = M.boolAt(M.U(s, 'bool')); return [["age ≥ 16", `${b.drive}`], ["age ≥ 18", `${b.vote}`], ["NOT canVote", `${!b.vote}`], ['result', b.out]]; } },
  lamp: { text: "Menyala ketika seluruh ekspresi true.", facts: () => B0.map(b => [`age ${b.age}`, b.out]) },
  condcode: { text: "Sebuah IF/ELSE dengan IF/ELSE kedua bersarang di dalam ELSE-nya.", facts: s => { const k = M.condAt(M.U(s, 'cond')); return [['input', k.temp], ['running', k.line >= 0 ? `line ${k.line + 1}` : 'finished'], ['displays', `"${k.out}"`]]; } },
  flow: { text: "Program yang sama sebagai diagram alir: setiap belah ketupat adalah kondisi, setiap kotak adalah hasil.", facts: () => CN.map(x => [`temp ${x.temp}`, `"${x.out}"`]) },
  temp: { text: "Nilai masukan, mengikuti satu jalur yang dipilih kondisinya.", facts: s => { const k = M.condAt(M.U(s, 'cond')); return [['temp', k.temp], ["temp > 30", `${k.temp > 30}`], ["temp > 15", `${k.temp > 15}`]]; } },
  condout: { text: "Tepat satu dari ketiga pernyataan DISPLAY dijalankan.", facts: s => [['output', `"${M.condAt(M.U(s, 'cond')).out}"`]] },
  itercode: { text: "Perulangan yang berjalan tiga kali, lalu satu yang berjalan sampai kondisinya true.", facts: lineFacts(M.ITER, 'iter') },
  nbar: { text: "Variabel n, sebagai kolom: ia menggandakan diri pada setiap putaran.", facts: s => [['n', val(at(M.ITER, 'iter')(s).b.vars.n)]] },
  limit: { text: `Kondisi berhenti: perulangan kedua berakhir begitu n > ${M.ITER_LIMIT}, diperiksa sebelum setiap putaran.`, facts: () => [["putaran perulangan kedua", M.ITER.steps.filter(s => s.line === 8).length]] },
  iterout: { text: "n setelah setiap perulangan.", facts: () => [['output', M.ITER.text]] },
  deva: { text: "Algoritma A menambahkan 2 ke x, lalu menampilkannya.", facts: () => [['output', M.DEV_A.text]] },
  devb: { text: "Algoritma B menampilkan x, lalu menambahkan 2. Pernyataan sama, urutan berbeda.", facts: () => [['output', M.DEV_B.text]] },
  xa: { text: "x dalam algoritma A.", facts: s => [['x', val(at(M.DEV_A, 'dev')(s).b.vars.x)]] },
  xb: { text: "x dalam algoritma B.", facts: s => [['x', val(at(M.DEV_B, 'dev')(s).b.vars.x)]] },
  outa: { text: "Keluaran A.", facts: () => [['output', M.DEV_A.text]] },
  outb: { text: "Keluaran B.", facts: () => [['output', M.DEV_B.text]] },
  opscode: { text: "Sebuah daftar dibangun, diubah oleh INSERT, APPEND dan REMOVE, lalu dibaca.", facts: lineFacts(M.OPS, 'ops') },
  pets: { text: "Elemen bergeser sehingga indeks selalu berjalan dari 1 sampai LENGTH(pets).", facts: s => { const p = at(M.OPS, 'ops')(s).b.vars.pets; return [['pets', val(p)], ['LENGTH', p ? p.length : '—']]; } },
  opsout: { text: "Apa yang ditampilkan DISPLAY.", facts: () => [['output', M.OPS.text]] },
  maxcode: { text: "Penelusuran lengkap: setiap elemen dibandingkan dengan yang terbesar sejauh ini.", facts: lineFacts(M.MAX, 'max') },
  nums: { text: "Daftar yang ditelusuri, dari elemen pertama sampai terakhir.", facts: () => [['nums', val(M.MAX.vars.nums)]] },
  maxcells: { text: "n mengambil setiap elemen secara bergantian; max menyimpan yang terbesar yang pernah terlihat.", facts: s => { const v = at(M.MAX, 'max')(s).b.vars; return [['n', val(v.n)], ['max', val(v.max)]]; } },
  pointer: { text: "FOR EACH n IN nums: elemen yang sekarang dipegang n.", facts: s => [['n', val(at(M.MAX, 'max')(s).b.vars.n)]] },
  maxout: { text: "Nilai terbesar.", facts: () => [['output', M.MAX.text]] },
  sorted: { text: "Pencarian biner memerlukan data terurut: lalu satu perbandingan menyingkirkan separuhnya.", facts: () => [['elements', M.SORTED.length], ['target', M.TARGET], ["ditemukan pada indeks", lastBin.mid]] },
  middle: { text: "Bagian tengah dari yang tersisa, dibandingkan dengan target.", facts: s => { const b = M.binAt(M.U(s, 'bin')); return [['check', b.k + 1], ["indeks tengah", b.mid], ['value', b.v]]; } },
  inplay: { text: "Bagian daftar yang masih mungkin berisi target.", facts: s => { const b = M.binAt(M.U(s, 'bin')); return [['indices', `${b.lo} to ${b.hi}`], ["elemen tersisa", b.hi - b.lo + 1]]; } },
  callcode: { text: "Sebuah prosedur didefinisikan sekali dan dipanggil dua kali; nilai setiap pemanggilan ditugaskan ke sebuah variabel.", facts: lineFacts(M.CALL, 'call') },
  procbox: { text: "Di dalam prosedur: parameter w dan h memegang argumen; RETURN mengirim result kembali.", facts: s => { const v = at(M.CALL, 'call')(s).a; return v.depth ? [['w', val(v.vars.w)], ['h', val(v.vars.h)], ['result', val(v.vars.result)]] : [['called', "bukan sekarang"]]; } },
  callout: { text: "a + b.", facts: () => [['a', val(M.CALL.vars.a)], ['b', val(M.CALL.vars.b)], ['output', M.CALL.text]] },
  proccode: { text: "moveN(n): REPEAT n TIMES MOVE_FORWARD(). Dipanggil dengan 3, lalu dengan 2.", facts: s => { const st = at(M.MOVEN, 'proc')(s); return [['running', lineNo(st)], ['n', st.a.depth ? val(st.a.vars.n) : '—']]; } },
  grid2: { text: `Kisi ${R2.w} × ${R2.h}; kotak terhalang berwarna abu-abu.`, facts: () => [['start', `kolom ${R2.x + 1}, baris ${R2.y + 1}, menghadap ${M.DIRNAME[R2.dir]}`]] },
  robot2: { text: "Robot, digerakkan oleh dua pemanggilan prosedur yang sama.", facts: s => { const r = at(M.MOVEN, 'proc')(s).a.robot; return [['square', `kolom ${r.x + 1}, baris ${r.y + 1}`], ['facing', M.DIRNAME[r.dir]]]; } },
  libcode: { text: "Program: satu daftar, dua pemanggilan pustaka.", facts: () => [['output', M.LIB.text]] },
  temps: { text: "Daftar yang diteruskan ke setiap prosedur pustaka sebagai argumennya.", facts: () => [['temps', val(M.LIB.vars.temps)]] },
  shelf: { text: "Pustaka: prosedur yang dikenal lewat API-nya (nama, masukan, apa yang dikembalikan), kodenya tidak terlihat.", facts: () => M.API.map(a => [a.name, a.doc]) },
  libout: { text: "Nilai yang dikembalikan pustaka, ditampilkan.", facts: () => [['output', M.LIB.text]] },
  dicecode: { text: `Daftar enam hitungan, dan ${M.ROLLS} lemparan, masing-masing menambah 1 pada hitungannya.`, facts: s => [["lemparan sejauh ini", at(M.DICE, 'dice')(s).b.out.length || M.DICE.steps.slice(0, at(M.DICE, 'dice')(s).k + 1).filter(x => x.line === 3).length]] },
  die: { text: "RANDOM(1, 6): bilangan bulat dari 1 sampai 6, masing-masing sama mungkinnya.", facts: s => [["lemparan ini", val(at(M.DICE, 'dice')(s).b.vars.roll)]] },
  counts: { text: "counts[k] adalah berapa kali k muncul.", facts: s => { const v = at(M.DICE, 'dice')(s).b.vars.counts || []; return v.map((n, i) => [`${i + 1}`, n]); } },
  expect: { text: `Dalam jangka panjang setiap angka muncul sekitar ${M.ROLLS} ÷ 6 kali dalam ${M.ROLLS} lemparan; satu kali jalan mana pun bervariasi.`, facts: () => [["diharapkan masing-masing", M.ROLLS / 6]] },
  grow0: { text: "Memeriksa setiap item sekali: langkah tumbuh sebanding dengan n. Polinomial: wajar.", facts: () => M.GROW_TABLE.map(r => [`n = ${r.n}`, r.v[0]]) },
  grow1: { text: "Membandingkan setiap item dengan setiap item: n² langkah. Polinomial: wajar.", facts: () => M.GROW_TABLE.map(r => [`n = ${r.n}`, r.v[1].toLocaleString('en-US')]) },
  grow2: { text: "Mencoba setiap himpunan bagian: 2ⁿ langkah, menggandakan diri dengan setiap item yang ditambahkan. Eksponensial: tidak wajar.", facts: () => M.GROW_TABLE.map(r => [`n = ${r.n}`, r.v[2].toLocaleString('en-US')]) },
  decider: { text: "Prosedur yang akan menjawab “apakah program ini berhenti pada masukan ini?” untuk setiap program. Tidak ada yang dapat ada.", facts: s => { const h = M.haltAt(M.U(s, 'halt')); return [['program', h.name], ['answer', h.halts === null ? "tidak ada yang benar" : h.halts ? 'halts' : "berjalan selamanya"]]; } },
  belt: { text: "Instans-instans masalah penghentian: sebagian dapat diputuskan sendiri-sendiri, tetapi tidak ada satu algoritma pun yang memutuskan semuanya.", facts: () => M.HALT.map(h => [h.name, h.halts === null ? "tidak ada jawaban benar" : h.halts ? 'halts' : "berjalan selamanya"]) },
};
