// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every program is model.js’s own lines and every output its trace, so nothing is typed twice.
import * as M from './model.js';
import { ST } from './world.js';

const esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const pre = lines => `<pre class="code">${lines.map(esc).join('\n')}</pre>`;
const c = s => `<code>${esc(String(s))}</code>`;
const tf = b => b ? 'true' : 'false';
const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(x => `<td>${x}</td>`).join('')}</tr>`).join('')}</table>`;
const cam = (x, y, dist = 31, az = -8, el = 6) => ({ target: [x, y, 0], az, el, dist });

const R = M.REL, L = M.LADDER, W = M.WHILE, D = M.DIG_END, G = M.GRID;
const relTable = tbl(['', ...R.bs.map(b => `b = ${b}`)], M.REL_OPS.map(([op, f]) => [c(`a ${op} b`), ...R.bs.map(b => tf(f(R.a, b)))]));
const truthTable = tbl(['a', 'b', ...M.LOGIC.slice(2).map(([n]) => c(n))], M.ROWS.map(([a, b]) => [tf(a), tf(b), ...M.LOGIC.slice(2).map(([, f]) => tf(f(a, b)))]));
const demTable = tbl(['a', 'b', ...M.DEM.flatMap(d => [c(d.l), c(d.r)])], M.ROWS.map(([a, b]) => [tf(a), tf(b), ...M.DEM.flatMap(d => [tf(d.fl(a, b)), tf(d.fr(a, b))])]));
const whileTable = tbl(['k', 'sum', c(`k <= ${W.last}`)], M.WHILE_T.at(-1).rows.map(r => [r.k, r.sum, tf(r.c)]));
const forCount = st => M.FOR_COUNT(st);
const digRows = M.DIG_T.filter(t => t.ln === 16).map(t => t.it);
const nBefore = it => Math.trunc(M.DIG.n0 / 10 ** it);
const digTable = tbl(['n', c("n % 10"), c("n / 10")], digRows.map(it => [nBefore(it), nBefore(it) % 10, Math.trunc(nBefore(it) / 10)]));
const nRT = M.RT.show;

export const PAGES = [
  {
    kicker: "Bab 2", title: "Seleksi dan iterasi", sub: "if, while, dan for",
    body: `
      <p class="lede">Program menjalankan pernyataannya satu demi satu, berurutan. Dua hal mengubah urutan itu: <b>seleksi</b> memilih pernyataan mana yang dijalankan, dan <b>iterasi</b> menjalankan pernyataan lagi.</p>
      <p>Program pada gambar dimulai dengan ${c(`n = ${M.FLOW.n0}`)}. Selama ${c('n')} bukan 1, program membagi dua ${c('n')} jika genap, atau mengalikannya tiga lalu menambah 1 jika ganjil, dan menghitung satu langkah. Belah ketupat di atas adalah pertanyaan perulangan; belah ketupat di bawahnya milik if. Token merah adalah titik eksekusi, dan kode di sampingnya menyalakan baris yang sedang berjalan.</p>
      ${pre(M.FLOW_CODE)}
      <p>${c('n')} berubah ${M.FLOW_SEQ.join(', ')}. Kondisi perulangan diperiksa ${M.FLOW_TESTS} kali: true ${M.FLOW_STEPS} kali, lalu false sekali, dan program mencetak ${c(M.FLOW_STEPS)}.</p>
      <p>Bab ini adalah AP Computer Science A Unit 2, 25–35% dari nilai pilihan ganda: ekspresi Boolean dan pernyataan if (2.1–2.6), perulangan while dan for (2.7–2.8), algoritma standar yang dibangun darinya (2.9–2.10), perulangan di dalam perulangan (2.11), dan menghitung seberapa sering sebuah pernyataan berjalan (2.12).</p>`,
    cam: cam(ST.flow - 0.9, 0.1, 32), lit: 'token', look: {}, scene: 'flow',
    fig: "Diagram alir dan kodenya",
  },
  {
    kicker: '2.1', title: "Algoritma dengan seleksi dan pengulangan", sub: "tiga blok pembangun",
    body: `
      <p class="lede">Setiap algoritma dibangun dari tiga hal: <b>sekuensial</b> (langkah berurutan), <b>seleksi</b> (keputusan), dan <b>pengulangan</b> (perulangan).</p>
      <p><b>Seleksi</b> terjadi ketika kelanjutan sebuah algoritma bergantung pada keputusan benar atau salah. <b>Pengulangan</b> adalah proses yang berulang sampai hasil yang diinginkan tercapai. Keduanya muncul dalam petunjuk sehari-hari: “jika hujan, bawa payung” adalah seleksi; “aduk sampai gula larut” adalah pengulangan.</p>
      <p>Algoritma dapat ditulis dengan kata-kata atau digambar sebagai diagram alir: kotak untuk setiap langkah, belah ketupat untuk setiap keputusan benar-atau-salah, dan panah yang kembali ke atas untuk pengulangan. Gambar sekarang menuliskan algoritma yang sama dengan kata-kata: “apakah n genap?”, “bagi dua”, “hitung satu langkah”. Kode mengatakan hal yang persis sama dalam Java.</p>
      <p><b>Urutan</b> langkah mengubah hasilnya. Kedua segmen ini memuat pernyataan yang sama:</p>
      ${pre(M.ORDER_A)}${pre(M.ORDER_B)}
      <p>Yang pertama menyisakan ${c('x')} pada ${M.ORDER.a}; yang kedua, pada ${M.ORDER.b}. Pada gambar, menghitung satu langkah setelah perulangan, bukan di dalamnya, akan mencetak 1, seberapa lama pun perulangan berjalan.</p>`,
    cam: cam(ST.flow - 0.9, 0.1, 32, -4), lit: 'chart', look: { words: 1 }, scene: 'flow',
    fig: "Algoritma yang sama, dengan kata-kata",
  },
  {
    kicker: '2.2', title: "Ekspresi Boolean", sub: "operator relasional",
    body: `
      <p class="lede"><b>Ekspresi Boolean</b> bernilai salah satu dari dua nilai, ${c('true')} atau ${c('false')}. Yang paling sederhana membandingkan dua nilai dengan <b>operator relasional</b>.</p>
      <p>${c('==')} dan ${c('!=')} menguji apakah dua nilai sama atau berbeda. ${c('<')}, ${c('>')}, ${c('<=')}, dan ${c('>=')} membandingkan bilangan. Dengan tipe primitif seperti ${c('int')}, ${c('double')}, dan ${c('boolean')}, ${c('==')} membandingkan nilai sebenarnya. Dengan tipe referensi, operator ini membandingkan referensinya: apakah dua variabel merujuk ke objek yang sama (2.6).</p>
      <p>Pada gambar ${c(`a`)} menyimpan ${R.a} dan ${c('b')} mengambil nilai ${R.bs.join(', ')}. Setiap perbandingan menghasilkan sebuah blok, merah untuk true:</p>
      ${relTable}
      <p>${c('=')} menugaskan; ${c('==')} membandingkan. Hasil Boolean dapat disimpan seperti nilai lainnya: ${c("boolean same = a == b;")}</p>`,
    cam: cam(ST.rel - 0.2, 0, 30), lit: 'relres', look: {}, scene: 'rel',
    fig: "Enam perbandingan a dan b",
  },
  {
    kicker: '2.3', title: "Pernyataan if", sub: "seleksi satu arah dan dua arah",
    body: `
      <p class="lede"><b>Pernyataan seleksi</b> mengubah eksekusi pernyataan yang berurutan. <b>Pernyataan if</b> menjalankan segmen kode yang berbeda bergantung pada nilai ekspresi Boolean.</p>
      <p><b>Seleksi satu arah</b> (sebuah if) memiliki satu segmen, yang dijalankan hanya ketika kondisinya true:</p>
      ${pre(M.ONEWAY_CODE)}
      <p>Dengan ${c(`temp`)} bernilai ${M.IFE.temps[0]} program mencetak ${M.oneway(M.IFE.temps[0]).map(c).join(' then ')}; pada ${M.IFE.temps[1]}, hanya ${M.oneway(M.IFE.temps[1]).map(c).join(' ')}. Baris terakhir berada setelah if, sehingga selalu dijalankan.</p>
      <p><b>Seleksi dua arah</b> (if-else) memiliki dua segmen: badan if ketika kondisinya true, badan else ketika false. Tepat satu di antaranya dijalankan.</p>
      ${pre(M.IFE_CODE)}
      <p>Gambar mengirim dua suhu melewatinya. Pada ${M.IFE.temps[0]} token mengambil jalur true dan mencetak ${M.IFE_T[0][1].out.map(c).join(' ')}; pada ${M.IFE.temps[1]} jalur false, ${M.IFE_T[1][1].out.map(c).join(' ')}. Keduanya kemudian mencetak ${c('done')}.</p>`,
    cam: cam(ST.ife - 0.2, 0.3, 31), lit: 'ifefork', look: {}, scene: 'ife',
    fig: "Sebuah if-else: satu jalur atau jalur lainnya",
  },
  {
    kicker: '2.4', title: "Seleksi berganda", sub: "if, else if, else",
    body: `
      <p class="lede"><b>Seleksi berganda</b> (if-else-if) menguji serangkaian kondisi secara berurutan. Kondisi pertama yang true menjalankan segmennya, dan <b>tidak lebih dari satu</b> segmen yang dijalankan.</p>
      ${pre(M.LADDER_CODE)}
      <p>Gambar menjatuhkan tiga nilai ke sepanjang rantai ini. ${L.scores[0]} gagal pada ${c(`score >= ${L.cuts[0]}`)}, lolos pada ${c(`score >= ${L.cuts[1]}`)}, dan tertangkap: grade ${c(`"${M.grade(L.scores[0])}"`)}. Kondisi di bawahnya tidak pernah diperiksa. ${L.scores[1]} tertangkap oleh gerbang pertama, ${c(`"${M.grade(L.scores[1])}"`)}. ${L.scores[2]} gagal di ketiganya, sehingga <b>else</b> penutup dijalankan: ${c(`"${M.grade(L.scores[2])}"`)}. Tanpa else penutup, nilai yang gagal di setiap kondisi tidak menjalankan segmen apa pun.</p>
      <p>Karena kondisi true pertama yang menang, <b>urutan berpengaruh</b>. Uji ${c(`score >= ${L.cuts[2]}`)} lebih dulu dan ${L.scores[1]} mendapat ${c(`"${M.gradeWrongOrder(L.scores[1])}"`)}: setiap nilai ${L.cuts[2]} atau lebih berhenti di gerbang pertama. Taruh uji yang paling ketat lebih dulu.</p>`,
    cam: cam(ST.ladder - 0.6, -0.1, 32), lit: 'gates', look: {}, scene: 'ladder',
    fig: "Tangga kondisi",
  },
  {
    kicker: '2.4', title: "Pernyataan if bersarang", sub: "if di dalam if",
    body: `
      <p class="lede"><b>Pernyataan if bersarang</b> adalah pernyataan if, if-else, atau if-else-if di dalam pernyataan if, if-else, atau if-else-if lainnya.</p>
      ${pre(M.NEST_CODE)}
      <p>Kondisi dalam dievaluasi <b>hanya jika kondisi luar true</b>. Gambar menjalankan tiga orang. Usia ${M.NEST.cases[0][0]} dengan izin lolos keduanya dan mencetak ${c(M.NEST_T[0].at(-2).out[0])}. Usia ${M.NEST.cases[1][0]} tanpa izin lolos uji luar dan gagal pada uji dalam: ${c(M.NEST_T[1].at(-2).out[0])}. Usia ${M.NEST.cases[2][0]} gagal pada uji luar, sehingga token berputar mengelilingi seluruh kotak: ${c('hasPermit')} bahkan tidak pernah dilihat, dan hanya ${c('done')} yang dicetak.</p>
      <p>Kurung kurawal menentukan if mana yang memiliki else tersebut. Di sini else berada di dalam kurung kurawal luar, sehingga berpasangan dengan ${c("if (hasPermit)")}: seseorang di bawah ${M.NEST.age} sama sekali tidak mendapat pesan tentang izin.</p>`,
    cam: cam(ST.nest - 0.3, 0.1, 32), lit: 'inner', look: {}, scene: 'nest',
    fig: "Sebuah if di dalam if",
  },
  {
    kicker: '2.5', title: "Ekspresi Boolean majemuk", sub: "!, &&, dan ||",
    body: `
      <p class="lede"><b>Operator logika</b> ${c('!')} (not), ${c('&&')} (and), dan ${c('||')} (or) menggabungkan ekspresi Boolean menjadi satu ekspresi yang juga bernilai true atau false.</p>
      <p>${c('!a')} bernilai true ketika ${c('a')} false, dan false jika tidak. ${c("a && b")} bernilai true hanya ketika keduanya true. ${c("a || b")} bernilai true ketika ${c('a')} true, ${c('b')} true, atau keduanya. Gambar mengerjakan setiap kombinasi, satu baris pada satu waktu:</p>
      ${truthTable}
      <p>Urutan prioritasnya adalah ${c('!')} lebih dulu, lalu ${c('&&')}, kemudian ${c('||')}. Jadi dengan ${c(`a = ${M.PREC.a}`)}, ${c(`b = ${M.PREC.b}`)}, ${c(`c = ${M.PREC.c}`)}, ekspresi ${c("!a || b && c")} berarti ${c("(!a) || (b && c)")}: ${c(M.PREC.val)}. Mengelompokkannya sebagai ${c("(!a || b) && c")} justru menghasilkan ${c(M.PREC.wrong)}. Tanda kurung membuat urutannya jelas.</p>
      <p>Operator relasional didahulukan daripada operator logika, sehingga ${c("x > 0 && x < 10")} membandingkan lebih dulu dan menggabungkan sesudahnya: bernilai true untuk setiap ${c('x')} yang berada tepat di antara 0 dan 10.</p>`,
    cam: cam(ST.logic, -0.3, 31), lit: 'ops', look: {}, scene: 'logic',
    fig: "Tabel kebenaran",
  },
  {
    kicker: '2.5', title: "Evaluasi hubung singkat", sub: "sisi kanan mungkin tidak pernah dijalankan",
    body: `
      <p class="lede">Ketika operan kiri dari ${c('&&')} atau ${c('||')} sudah menentukan hasilnya, Java tidak mengevaluasi operan kanan. Inilah <b>evaluasi hubung singkat</b>.</p>
      <p>${c("false && anything")} bernilai false, dan ${c("true || anything")} bernilai true, apa pun yang dikatakan sisi kanan. Jadi sisi kanan dilewati. Gambar mengevaluasi dua ekspresi, pertama dengan ${c(`x = ${M.SHORT.xs[0]}`)}, lalu dengan ${c(`x = ${M.SHORT.xs[1]}`)}:</p>
      ${pre(M.SHORT_EXPR)}
      <p>Dengan ${c(`x = ${M.SHORT.xs[0]}`)} kedua sisi dari keduanya dijalankan. ${c(`${M.SHORT.k} / ${M.SHORT.xs[0]}`)} adalah ${Math.trunc(M.SHORT.k / M.SHORT.xs[0])} (pembagian bilangan bulat), tidak lebih dari ${M.SHORT.cut}, sehingga yang pertama ${c(M.SHORT_T[0][0].val)} dan yang kedua juga.</p>
      <p>Dengan ${c(`x = ${M.SHORT.xs[1]}`)}, ${c("x != 0")} bernilai false, sehingga yang pertama langsung ${c(M.SHORT_T[1][0].val)}; dan ${c("x == 0")} bernilai true, sehingga yang kedua langsung ${c(M.SHORT_T[1][1].val)}. Pada keduanya ${c(`${M.SHORT.k} / x`)} tidak dijalankan, dan itu justru baik: membagi sebuah ${c('int')} dengan nol melempar ${c('ArithmeticException')}.</p>
      <p>Itu menjadikan operan kiri sebagai penjaga. Jika ditulis dengan urutan terbalik, ${c(`${M.SHORT.k} / x > ${M.SHORT.cut} && x != 0`)} membagi lebih dulu dan macet ketika ${c('x')} bernilai 0.</p>`,
    cam: cam(ST.short + 0.2, 0.1, 31), lit: 'shortR', look: {}, scene: 'short',
    fig: "Sisi kanan, dilewati",
  },
  {
    kicker: '2.6', title: "Ekspresi Boolean yang ekuivalen", sub: "tabel kebenaran dan hukum De Morgan",
    body: `
      <p class="lede">Dua ekspresi Boolean <b>ekuivalen</b> jika keduanya bernilai sama dalam semua kasus. Tabel kebenaran, dengan satu baris untuk setiap kombinasi masukan, dapat membuktikannya.</p>
      <p><b>Hukum De Morgan</b> memberikan dua ekuivalensi:</p>
      ${pre(M.DEM.map(d => `${d.l}  ekuivalen dengan  ${d.r}`))}
      <p>Untuk memasukkan ${c('!')} ke dalam tanda kurung, negasikan setiap bagian dan tukar ${c('&&')} dengan ${c('||')}, atau ${c('||')} dengan ${c('&&')}. Pada gambar setiap kolom ekspresi kedua bergeser ke ekspresi pertama: warnanya cocok di setiap baris.</p>
      ${demTable}
      <p>Lupa menukar operatornya merusak ekuivalensi: ${c("!(a && b)")} dan ${c("!a && !b")} berbeda pada ${M.DEM_WRONG} dari 4 baris. Perbandingan yang dinegasikan membalik operatornya: ${c("!(x > 5)")} adalah ${c("x <= 5")}. Jadi ${c("!(x >= 1 && x <= 10)")} ekuivalen dengan ${c("x < 1 || x > 10")}.</p>`,
    cam: cam(ST.dem - 0.6, -0.2, 31), lit: 'dem1', look: {}, scene: 'dem',
    fig: "Hukum De Morgan, bertumpuk",
  },
  {
    kicker: '2.6', title: "Membandingkan objek", sub: "== melawan equals",
    body: `
      <p class="lede">Dua variabel berbeda dapat menyimpan referensi ke objek yang sama. ${c('==')} dan ${c('!=')} pada referensi menanyakan apakah keduanya merujuk ke <b>objek yang sama</b>, bukan apakah dua objek memiliki isi yang sama.</p>
      ${pre(M.REFS_CODE)}
      <p>${c("s2 = s1")} menyalin referensi, sehingga ${c('s1')} dan ${c('s2')} menunjuk satu objek: ${c("s1 == s2")} bernilai ${c(tf(M.REFS_CMP[0].v))}. ${c('s3')} merujuk ke objek kedua dengan huruf yang sama: ${c("s1 == s3")} bernilai ${c(tf(M.REFS_CMP[1].v))}.</p>
      <p>Kelas sering mendefinisikan metode ${c('equals')} yang menyatakan kapan dua objek dianggap sama, biasanya dengan membandingkan atributnya. Milik ${c("Tali")} membandingkan karakternya, sehingga ${c('s1.equals(s3)')} bernilai ${c(tf(M.REFS_CMP[2].v))}. Bandingkan string dengan ${c('equals')}, jangan pernah ${c('==')}.</p>
      <p>Referensi dapat dibandingkan dengan ${c('null')} memakai ${c('==')} atau ${c('!=')}, untuk mengetahui apakah referensi itu merujuk ke suatu objek sama sekali: ${c("s4 == null")} bernilai ${c(tf(M.REFS_CMP[3].v))}. (Meng-override metode ${c('equals')} berada di luar cakupan kursus.)</p>`,
    cam: cam(ST.refs - 0.4, 0.2, 31), lit: 'cmp', look: {}, scene: 'refs',
    fig: "Dua referensi ke satu objek",
  },
  {
    kicker: '2.7', title: "Perulangan while", sub: "periksa, jalankan, periksa lagi",
    body: `
      <p class="lede"><b>Iterasi</b> adalah bentuk pengulangan: pernyataan iterasi mengulang segmen kode nol kali atau lebih, selama ekspresi Boolean-nya true.</p>
      <p>Pada <b>perulangan while</b>, ekspresi Boolean dievaluasi sebelum setiap putaran melewati badan, termasuk yang pertama. Selama true, badan dijalankan; ketika false, perulangan berakhir dan program melanjutkan setelahnya.</p>
      ${pre(M.WHILE_CODE)}
      <p><b>Tabel jejak</b> mencatat variabel setiap kali kondisi diperiksa. Gambar mengisinya baris demi baris:</p>
      ${whileTable}
      <p>Kondisi diperiksa ${M.WHILE_TESTS} kali dan badan dijalankan ${M.WHILE_BODY} kali: pemeriksaan terakhir adalah yang false. Perulangan berakhir dengan ${c(`k = ${M.WHILE_T.at(-1).k}`)}, dan ${c(M.WHILE_SUM)} dicetak.</p>`,
    cam: cam(ST.while - 0.4, 0.2, 31), lit: 'trace', look: {}, scene: 'while',
    fig: "Perulangan while, dijejaki",
  },
  {
    kicker: '2.7', title: "Perulangan yang salah", sub: "tidak pernah, selamanya, kurang satu",
    body: `
      <p class="lede">Sebagian besar bug perulangan adalah satu dari tiga: perulangan tidak pernah berjalan, tidak pernah berhenti, atau berjalan satu kali terlalu banyak atau terlalu sedikit.</p>
      <p>Jika ekspresi Boolean false pada pemeriksaan pertama, <b>badan tidak pernah dieksekusi</b>. ${c(M.ERR[0].code[1])} dengan ${c('k')} bernilai ${M.ERR[0].k0} memeriksa sekali lalu lanjut (baris teratas).</p>
      <p><b>Perulangan tak hingga</b> terjadi ketika ekspresi Boolean selalu bernilai true. Pada baris tengah ${c('k')} berubah ${M.ERR_R[1].ks.slice(0, 5).join(', ')}, … dan tidak pernah 6, sehingga ${c(M.ERR[1].code[1])} tidak pernah menjadi false. Perulangan yang badannya tidak pernah mengubah variabel dalam kondisinya melakukan hal yang sama.</p>
      <p><b>Kesalahan selisih satu (off-by-one)</b> adalah perulangan yang berjalan satu kali terlalu banyak atau satu kali terlalu sedikit. Dimaksudkan untuk mencetak 1 sampai ${M.ERR[2].want}, perulangan paling bawah mencetak ${c(M.ERR_PRINT)}: ${c(M.ERR[2].code[1])} berhenti sebelum ${M.ERR[2].want}. ${c(`k <= ${M.ERR[2].want}`)} memperbaikinya.</p>
      ${pre(M.ERR[2].code)}
      <p>Periksa perulangan di tepinya: putaran pertama, putaran terakhir, dan pemeriksaan yang mengakhirinya.</p>`,
    cam: cam(ST.err - 0.4, -0.1, 32), lit: 'forever', look: {}, scene: 'err',
    fig: "Tidak pernah, selamanya, kurang satu",
  },
  {
    kicker: '2.8', title: "Perulangan for", sub: "inisialisasi, ekspresi Boolean, pembaruan",
    body: `
      <p class="lede"><b>Perulangan for</b> menaruh tiga bagian perulangan penghitung di header-nya: <b>inisialisasi</b>, <b>ekspresi Boolean</b>, dan <b>pembaruan</b>.</p>
      ${pre(M.FOR_CODE)}
      <p>Inisialisasi berjalan <b>sekali</b>, sebelum pemeriksaan pertama. Variabel yang diatur olehnya adalah <b>variabel kendali perulangan</b>. Ekspresi Boolean dievaluasi tepat setelah inisialisasi, lalu lagi setelah setiap pembaruan, sampai false. Pada setiap putaran, pembaruan berjalan setelah seluruh badan dan sebelum pemeriksaan berikutnya.</p>
      <p>Token pada gambar bergerak inisialisasi → pemeriksaan → badan → pembaruan → pemeriksaan …. Hitungan di bawah setiap stasiun: inisialisasi ${forCount('init')}, pemeriksaan ${forCount('test')}, badan ${forCount('body')}, pembaruan ${forCount('update')}. Perulangan mencetak ${M.FOR_T.at(-1).out.map(c).join(', ')}, masing-masing di barisnya sendiri.</p>
      <p>Perulangan for dapat ditulis ulang sebagai perulangan while yang ekuivalen, dan sebaliknya:</p>
      ${pre(M.FOR_WHILE)}
      <p>Satu perbedaan: ${c('i')} yang dideklarasikan di header for hanya ada di dalam perulangan; jika dideklarasikan sebelum perulangan while, variabel itu masih ada sesudahnya.</p>`,
    cam: cam(ST.for - 0.4, 0.2, 31), lit: 'forring', look: {}, scene: 'for',
    fig: "Inisialisasi, periksa, badan, pembaruan",
  },
  {
    kicker: '2.9', title: "Digit dan keterbagian", sub: "% 10, / 10, dan % k",
    body: `
      <p class="lede">Dua algoritma standar memakai operator sisa bagi: <b>memecah bilangan bulat digit demi digit</b>, dan menguji apakah satu bilangan bulat <b>habis dibagi</b> oleh bilangan bulat lain.</p>
      <p>Untuk ${c("int n")} positif, ${c("n % 10")} adalah digit terakhirnya dan ${c("n / 10")} (pembagian bilangan bulat) adalah ${c('n')} dengan digit itu dihapus. Ulangi sampai ${c('n')} bernilai 0:</p>
      ${digTable}
      ${pre(M.DIG_CODE)}
      <p>Gambar mengupas digit-digit ${M.DIG.n0} dari kanan, ${M.DIG_DIGITS.slice().reverse().join(', ')}, dan masing-masing melewati ${c('d')}.</p>
      <p>${c("a % b == 0")} bernilai true tepat ketika ${c('a')} habis dibagi ${c('b')}. ${c(`${M.DIV.n} % ${M.DIV.ks[1]}`)} adalah ${M.DIV.rem[1]}, sehingga ${M.DIV.n} habis dibagi ${M.DIV.ks[1]}; ${c(`${M.DIV.n} % ${M.DIV.ks[0]}`)} adalah ${M.DIV.rem[0]}, sehingga tidak habis dibagi ${M.DIV.ks[0]}. Uji yang sama dengan 2 memisahkan genap dari ganjil, seperti yang dilakukan ${c("d % 2 == 1")} dalam perulangan.</p>`,
    cam: cam(ST.dig - 0.5, 0.1, 32), lit: 'digits', look: {}, scene: 'dig',
    fig: "Mengupas digit",
  },
  {
    kicker: '2.9', title: "Jumlah, rata-rata, nilai ekstrem, dan hitungan", sub: "terakumulasi saat perulangan berjalan",
    body: `
      <p class="lede">Tiga algoritma standar lagi menyimpan nilai yang berjalan dalam variabel yang dideklarasikan <b>sebelum</b> perulangan dan diperbarui <b>di dalamnya</b>: jumlah, nilai minimum atau maksimum, dan hitungan.</p>
      <p>Sebuah <b>jumlah</b> dimulai dari 0 dan menambahkan setiap nilai: ${c("sum += d")}. Untuk ${M.DIG.n0}, ${c('sum')} berakhir pada ${D.sum}.</p>
      <p><b>Rata-rata</b> adalah jumlah dibagi banyaknya nilai. Waspadai pembagian bilangan bulat:</p>
      ${pre(M.AVG_CODE)}
      <p>${c('avg')} bernilai ${M.DIG_AVG}; ${c('avgInt')} bernilai ${M.DIG_AVG_INT}, pecahannya dibuang. Lakukan casting sebelum membagi, bukan sesudahnya.</p>
      <p>Sebuah <b>maksimum</b> menyimpan nilai terbesar sejauh ini dan menggantinya setiap kali muncul nilai yang lebih besar: ${c("if (d > max)")}. Di sini ${c('max')} berakhir pada ${D.max}. Mulailah dari nilai pertama, atau dari nilai yang tidak mungkin lebih kecil dari nilai sebenarnya mana pun: 0 berfungsi hanya karena angka digit tidak pernah negatif; secara umum gunakan ${c('Integer.MIN_VALUE')}. Sebuah <b>minimum</b> adalah bayangan cerminnya, dimulai dari ${c('Integer.MAX_VALUE')} dan menguji ${c('<')}; digit terkecil adalah ${M.DIG_MIN}.</p>
      <p>Sebuah <b>hitungan</b> seberapa sering suatu kriteria terpenuhi dimulai dari 0 dan menambahkan 1 di dalam if: ${c("if (d % 2 == 1)")} menghitung digit ganjil, yaitu ${D.odd} digit.</p>`,
    cam: cam(ST.dig - 0.5, 0.1, 32, -12), lit: 'acc', look: {}, scene: 'dig',
    fig: "Jumlah, maksimum, dan hitungan",
  },
  {
    kicker: '2.10', title: "Algoritma String", sub: "membalik, dan menghitung substring",
    body: `
      <p class="lede">Algoritma String menelusuri indeks sepanjang sebuah string dan mengambil substring pada setiap posisi: untuk <b>membangun string baru</b>, atau untuk <b>menguji atau menghitung substring</b> yang memiliki suatu sifat.</p>
      <p>Untuk <b>membalik</b> sebuah string, letakkan setiap karakter di depan apa yang sudah dibangun sejauh ini. ${c('substring(i, i + 1)')} adalah karakter tunggal pada indeks ${c('i')}:</p>
      ${pre(M.REV_CODE)}
      <p>${c('rev')} bertambah ${M.REV_T.map(t => c(`"${t.rev}"`)).join(', ')}. (${c("rev = rev + word.substring(i, i + 1)")} akan menyalin kata itu tanpa perubahan.)</p>
      <p>Untuk <b>menghitung</b> substring yang memenuhi suatu kriteria, geser sebuah jendela sepanjang string dan uji tiap jendela:</p>
      ${pre(M.CNT_CODE)}
      <p>Jendela ${c(`substring(i, i + ${M.STR.find.length})`)} melihat ${M.CNT_T.map(t => c(`"${t.w}"`)).join(', ')}: ${M.CNT} cocok, sehingga ${c('count')} adalah ${M.CNT}. Jendela terakhir dimulai pada indeks ${M.CNT_T.at(-1).i}, jadi ${c('i')} harus berhenti di bawah ${c(`s.length() - ${M.STR.find.length - 1}`)}; satu langkah lebih jauh, ${c(`substring(${M.STR.s.length - M.STR.find.length + 1}, ${M.STR.s.length + 1})`)} melewati ujung string dan melempar ${c('StringIndexOutOfBoundsException')}.</p>
      <p>Bandingkan substring dengan ${c('equals')}. Untuk <b>mencari apakah</b> ada substring yang memiliki sifat itu, perulangan yang sama dapat berhenti pada substring pertama yang ditemukan, atau ${c('indexOf')} mengembalikan posisi pertama kemunculan substring tertentu, −1 jika tidak ada.</p>`,
    cam: cam(ST.str - 0.6, 0.2, 33), lit: 'cnt', look: {}, scene: 'str',
    fig: "Membalik dan menghitung",
  },
  {
    kicker: '2.11', title: "Iterasi bersarang", sub: "perulangan di dalam perulangan",
    body: `
      <p class="lede"><b>Iterasi bersarang</b> adalah perulangan di dalam badan perulangan lain. Perulangan dalam menjalankan semua iterasinya sebelum perulangan luar lanjut ke iterasi berikutnya.</p>
      ${pre(M.GRID_CODE)}
      <p>Untuk ${c("r = 0")} perulangan dalam menjalankan ${c('c')} dari 0 sampai ${G.cols - 1}; lalu ${c('println')} mengakhiri baris, dan baru setelah itu ${c('r')} menjadi 1. Gambar menyalakan kisi sel demi sel, baris demi baris: badan dalam dijalankan ${G.rows} × ${G.cols} = ${M.GRID_INNER} kali dan mencetak</p>
      <pre class="code">${M.GRID_OUT.map(l => esc(l.trimEnd())).join('\n')}</pre>
      <p>Batas perulangan dalam dapat bergantung pada variabel luar. Di sini perulangan dalam dijalankan ${c("r + 1")} kali, sehingga putarannya adalah ${Array.from({ length: M.TRI.rows }, (_, r) => r + 1).join(', ')}:</p>
      ${pre(M.TRI.code)}
      <p>${c('count')} berakhir pada ${M.TRI.count}, sebuah segitiga, bukan persegi panjang.</p>`,
    cam: cam(ST.grid - 0.4, 0.4, 31), lit: 'grid', look: {}, scene: 'grid',
    fig: "Sebuah kisi, baris demi baris",
  },
  {
    kicker: '2.12', title: "Analisis waktu proses informal", sub: "menghitung seberapa sering sebuah pernyataan dijalankan",
    body: `
      <p class="lede"><b>Jumlah eksekusi pernyataan</b> adalah banyaknya sebuah pernyataan dijalankan. Biasanya ditemukan secara informal, dengan menelusuri beberapa putaran dan bernalar tentang perulangannya.</p>
      ${pre(M.RT_ONE)}
      <p>Dengan ${c('i')} dari 0 sampai ${c("n − 1")}, ${c('count++')} dijalankan ${c('n')} kali. Pemeriksaan ${c("i < n")} dijalankan ${c("n + 1")} kali: sekali lebih banyak, untuk mengakhiri perulangan.</p>
      ${pre(M.RT_TWO)}
      <p>Pada perulangan bersarang, setiap dari ${c('n')} putaran luar menjalankan perulangan dalam ${c('n')} kali: ${c('count++')} dijalankan ${c("n × n")} kali. Untuk ${c(`n = ${nRT}`)} itu ${M.countOne(nRT)} berbanding ${M.countTwo(nRT)}; untuk ${c(`n = ${M.RT.nMax}`)}, ${M.countOne(M.RT.nMax)} berbanding ${M.countTwo(M.RT.nMax)}. Gambar tumbuh pada keduanya seiring ${c('n')} naik: menggandakan ${c('n')} menggandakan yang satu dan melipatempatkan yang lain.</p>
      <p>Hitung dari batas perulangan. ${c("for (int i = 1; i <= n; i++)")} juga dijalankan ${c('n')} kali; ${c("i < n")} yang dimulai dari 1 dijalankan ${c("n − 1")}; segitiga seperti pada halaman terakhir dijalankan 1 + 2 + … + ${c('n')} kali. Membandingkan hitungan seperti ini adalah cara mengatakan satu perulangan lebih cepat daripada yang lain tanpa stopwatch.</p>`,
    cam: cam(ST.rt - 0.4, 0, 31), lit: 'rttwo', look: {}, scene: 'rt',
    fig: "n berbanding n × n",
  },
];

// ---------- breakdowns ----------
const step = (T, key, s) => T[M.stepAt(T.length, M.U(s, key)).k];
const caseOf = (Ts, key, s) => M.casesAt(Ts, M.U(s, key), 0.25).j;
export const PLATES = {
  chart: { text: "Algoritma sebagai diagram alir: kotak adalah langkah, belah ketupat adalah keputusan benar-atau-salah, dan panah yang naik kembali di sisi kiri adalah pengulangannya.", facts: () => [['decisions', "2 (perulangan, if)"], ["pemeriksaan kondisi", M.FLOW_TESTS], ["langkah yang dihitung", M.FLOW_STEPS]] },
  token: { text: "Titik eksekusi: satu pernyataan pada satu waktu, berurutan, kecuali saat sebuah keputusan mengirimkannya ke satu jalur atau kembali naik ke perulangan.", facts: s => { const t = step(M.FLOW_T, 'flow', s); return [['at', t.node], ['line', t.ln + 1]]; } },
  flowmem: { text: "Variabel-variabelnya, sebagai kotak yang menyimpan nilai. Sebuah nilai berubah hanya ketika sebuah pernyataan menugaskan nilai ke dalamnya.", facts: s => { const t = step(M.FLOW_T, 'flow', s); return [['n', t.n ?? '—'], ['steps', t.steps ?? '—'], ["n menjadi", M.FLOW_SEQ.join(' → ')]]; } },
  relcells: { text: "Dua variabel int. Membandingkannya membaca nilainya dan tidak mengubah keduanya.", facts: s => [['a', R.a], ['b', M.relAt(M.U(s, 'rel')).b]] },
  relres: { text: "Setiap ekspresi relasional dievaluasi menjadi sebuah boolean: merah untuk true, polos untuk false.", facts: s => { const b = M.relAt(M.U(s, 'rel')).b; return M.REL_OPS.map(([op, f]) => [`a ${esc(op)} b`, tf(f(R.a, b))]); } },
  numline: { text: "Posisi a (merah) dan b (biru) pada garis bilangan: < dan > menanyakan mana yang lebih ke kiri.", facts: s => [['a', R.a], ['b', M.relAt(M.U(s, 'rel')).b]] },
  ifefork: { text: "Sebuah if-else: kondisi diperiksa sekali, lalu tepat satu dari kedua badan dijalankan, dan kedua jalur bertemu lagi sesudahnya.", facts: s => { const t = M.IFE.temps[caseOf(M.IFE_T, 'ife', s)]; return [['temp', t], [esc(`temp >= ${M.IFE.cut}`), tf(t >= M.IFE.cut)], ['prints', M.ifeTrace(t).at(-1).out.join(', ')]]; } },
  ifemem: { text: "Variabel yang dibaca kondisi, dan apa yang sudah dicetak sejauh ini.", facts: () => M.IFE.temps.map(t => [`temp ${t}`, M.ifeTrace(t).at(-1).out.join(', ')]) },
  gates: { text: "Kondisi-kondisinya, diperiksa dari atas. Kondisi pertama yang true menangkap nilainya; yang di bawahnya dilewati, tidak pernah diperiksa.", facts: s => { const sc = L.scores[caseOf(M.LADDER_T, 'ladder', s)]; return [['score', sc], ['checked', M.ladderTrace(sc).filter(t => t.cond !== undefined && t.gate < 3).length], ['grade', `"${M.grade(sc)}"`]]; } },
  bins: { text: "Keempat segmen. Tidak lebih dari satu yang dijalankan; else dijalankan hanya jika tidak ada kondisi yang true.", facts: () => L.scores.map(sc => [`score ${sc}`, `"${M.grade(sc)}"`]) },
  ladmem: { text: "Skor yang dinilai, dan nilai yang ditetapkan oleh rangkaian itu.", facts: () => [['scores', L.scores.join(', ')], [`dalam urutan yang salah, ${L.scores[1]} mendapat`, `"${M.gradeWrongOrder(L.scores[1])}"`]] },
  outer: { text: "if luar. Ketika kondisinya false, token berputar mengelilingi semua yang ada di dalamnya.", facts: s => { const [a] = M.NEST.cases[caseOf(M.NEST_T, 'nest', s)]; return [['age', a], [esc(`age >= ${M.NEST.age}`), tf(a >= M.NEST.age)]]; } },
  inner: { text: "if-else dalam, di dalam badan if luar. Kondisinya dievaluasi hanya ketika kondisi luar true.", facts: s => { const [a, p] = M.NEST.cases[caseOf(M.NEST_T, 'nest', s)]; return [['hasPermit', String(p)], ['evaluated', a >= M.NEST.age ? 'yes' : 'no']]; } },
  nestmem: { text: "Kedua variabel, dan keluarannya.", facts: () => M.NEST.cases.map((cs, i) => [`age ${cs[0]}, ${cs[1] ? 'permit' : "tanpa izin"}`, M.NEST_T[i].at(-1).out.join(', ')]) },
  inputs: { text: "Dua boolean memiliki empat kombinasi, sehingga tabel memiliki empat baris.", facts: () => [['rows', M.ROWS.length]] },
  ops: { text: "&amp;&amp; true hanya ketika keduanya true; || ketika salah satunya; ! membalik. Merah adalah true.", facts: s => { const [a, b] = M.ROWS[Math.min(3, Math.floor(M.U(s, 'logic') * 4))]; return [["a, b", `${a}, ${b}`], ["a &amp;&amp; b", tf(a && b)], ["a || b", tf(a || b)], ['!a', tf(!a)]]; } },
  shortL: { text: "Operan kiri selalu dievaluasi lebih dulu.", facts: s => { const j = Math.floor(M.U(s, 'short') * 2); return [['x', M.SHORT.xs[j]], ["x != 0", tf(M.SHORT_T[j][0].left)], ["x == 0", tf(M.SHORT_T[j][1].left)]]; } },
  shortR: { text: "Operan kanan dijalankan hanya ketika operan kiri tidak dapat menentukan jawabannya. Melewatkannya di sini menghindari pembagian dengan nol.", facts: s => { const j = Math.floor(M.U(s, 'short') * 2); return [['x', M.SHORT.xs[j]], ["dievaluasi dalam &amp;&amp;", M.SHORT_T[j][0].ran ? 'yes' : 'no'], ["dievaluasi dalam ||", M.SHORT_T[j][1].ran ? 'yes' : 'no']]; } },
  shortRes: { text: "Nilai seluruh ekspresi.", facts: s => { const j = Math.floor(M.U(s, 'short') * 2); return M.SHORT_EXPR.map((e, i) => [esc(e), tf(M.SHORT_T[j][i].val)]); } },
  shortmem: { text: "Variabel yang diuji kedua ekspresi.", facts: () => [['values', M.SHORT.xs.join(', ')]] },
  demab: { text: "Setiap kombinasi a dan b: tabel kebenaran memerlukan keempatnya.", facts: () => [['rows', 4]] },
  dem1: { text: `${esc(M.DEM[0].l)} dan ${esc(M.DEM[0].r)}: sama di setiap baris, sehingga keduanya ekuivalen.`, facts: () => [["baris yang cocok", `${M.ROWS.filter(([a, b]) => M.DEM[0].fl(a, b) === M.DEM[0].fr(a, b)).length} dari 4`]] },
  dem2: { text: `${esc(M.DEM[1].l)} dan ${esc(M.DEM[1].r)}: sama di setiap baris, sehingga keduanya ekuivalen.`, facts: () => [["baris yang cocok", `${M.ROWS.filter(([a, b]) => M.DEM[1].fl(a, b) === M.DEM[1].fr(a, b)).length} dari 4`]] },
  vars: { text: "Setiap variabel menyimpan sebuah referensi (panah), atau null. s1 dan s2 menyimpan referensi yang sama.", facts: () => [["s1, s2", "objek 1"], ['s3', "objek 2"], ['s4', 'null']] },
  objs: { text: `Dua objek String terpisah, keduanya "${M.REFS.word}". == membedakannya; equals tidak.`, facts: () => [["s1 == s3", tf(M.REFS_CMP[1].v)], ['s1.equals(s3)', tf(M.REFS_CMP[2].v)]] },
  cmp: { text: "== pada referensi: objek yang sama? equals: isi yang sama?", facts: s => { const C = M.REFS_CMP[M.refsAt(M.U(s, 'refs')).j]; return [[esc(C.e), tf(C.v)]]; } },
  whilemem: { text: "Variabel perulangan: sum mengakumulasi, k menghitung dan mengendalikan perulangan.", facts: s => { const t = step(M.WHILE_T, 'while', s); return [['sum', t.sum], ['k', t.k ?? '—']]; } },
  whileout: { text: "println setelah perulangan dijalankan sekali, ketika kondisinya akhirnya false.", facts: () => [['prints', M.WHILE_SUM]] },
  trace: { text: "Satu baris setiap kali kondisi diperiksa. Baris terakhir false: perulangan berakhir di situ.", facts: () => [['checks', M.WHILE_TESTS], ["badan dijalankan", M.WHILE_BODY]] },
  never: { text: "Kondisinya false pada pemeriksaan pertama, sehingga badan dijalankan nol kali.", facts: () => [["k di awal", M.ERR[0].k0], ["badan dijalankan", 0]] },
  forever: { text: "k naik 2 dari 1, jadi tidak pernah 6: k != 6 selalu true dan perulangan tidak pernah berakhir.", facts: () => [['k', `${M.ERR_R[1].ks.slice(0, 6).join(', ')}, …`]] },
  offby: { text: "k &lt; 5 false ketika k adalah 5, sehingga 5 tidak pernah dicetak: kurang satu putaran.", facts: () => [['prints', M.ERR_PRINT], ['fix', esc(`k <= ${M.ERR[2].want}`)]] },
  forinit: { text: "Inisialisasi dijalankan sekali, sebelum yang lain, dan mendeklarasikan variabel kendali perulangan.", facts: () => [['runs', forCount('init')]] },
  forring: { text: "Perulangan: periksa, badan, pembaruan, periksa lagi. Pembaruan datang setelah seluruh badan.", facts: () => [['checks', forCount('test')], ['body', forCount('body')], ['updates', forCount('update')]] },
  formem: { text: "Variabel kendali perulangan, dan keluarannya.", facts: s => { const t = step(M.FOR_T, 'for', s); return [['i', t.i], ['printed', t.out.join(', ') || '—']]; } },
  digits: { text: "n % 10 adalah digit terakhir; n / 10 membuangnya. Ulangi sampai n adalah 0.", facts: s => { const t = step(M.DIG_T, 'dig', s); return [['n', t.n], ['d', t.d ?? '—']]; } },
  acc: { text: "Dideklarasikan sebelum perulangan, diperbarui di dalamnya: jumlah, maksimum, dan hitungan digit ganjil.", facts: s => { const t = step(M.DIG_T, 'dig', s); return [['sum', t.sum], ['max', t.max], ['odd', t.odd], ['average', `${D.sum} / ${M.DIG_COUNT} = ${M.DIG_AVG}`]]; } },
  rev: { text: "Setiap karakter diletakkan di depan apa yang sudah dibangun: yang terakhir berakhir di depan.", facts: () => [['word', `"${M.STR.word}"`], ['rev', `"${M.REV}"`]] },
  cnt: { text: "Jendela dua huruf bergeser; setiap kali substring-nya sama dengan target, count bertambah.", facts: () => [['windows', M.CNT_T.length], ['matches', M.CNT]] },
  grid: { text: "Setiap baris adalah satu putaran perulangan luar; setiap sel, satu putaran perulangan dalam. Perulangan dalam selesai sebelum yang luar melanjutkan.", facts: s => { const t = step(M.GRID_T, 'grid', s); return [['r', t.r], ['c', Math.min(t.c, G.cols - 1)], ["badan dalam dijalankan", `${t.inner} of ${M.GRID_INNER}`]]; } },
  gridout: { text: "print tetap di baris yang sama; println mengakhirinya setelah setiap baris.", facts: () => M.GRID_OUT.map((l, r) => [`row ${r}`, l.trimEnd()]) },
  rtone: { text: "Satu perulangan: badan dijalankan n kali.", facts: s => { const n = M.rtAt(M.U(s, 'rt')); return [['n', n], ["count++ dijalankan", M.countOne(n)], ["i < n diperiksa", M.testsOne(n)]]; } },
  rttwo: { text: "Perulangan bersarang: n putaran dari perulangan n putaran, n × n seluruhnya.", facts: s => { const n = M.rtAt(M.U(s, 'rt')); return [['n', n], ["count++ dijalankan", M.countTwo(n)]]; } },
};
