// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every program and everything it prints come from programs.js, run in real Python (traces.js).
import * as M from './model.js';
import { ST } from './world.js';
import { PYTHON } from './traces.js';
import { esc, code, pre, outPre, tbl, outLines, memPlates, errText, valueOf } from '../run.js';

const cam = (scene, dx = 0, dy = 0.3, dist = 28, az = -8, el = 6) => ({ target: [ST[scene] + dx, dy, 0], az, el, dist });
const T = M.T, F = M.FLOOR, L = M.FL;
const val = (t, n) => valueOf(t.steps.at(-1), n);
const [a17, m17] = F.rows;
const arPrec = outLines(T.arith)[4], [ar6, ar1] = outLines(T.arith2)[0].split(' '), [neg, tower] = outLines(T.arith2)[1].split(' '), flApprox = outLines(T.arith2)[2];
const [flSum, flEq, flClose, flRound, flBig] = outLines(T.floats);
const [stLen, , , stCat] = outLines(T.strings);
const [, inCat, inAdd] = outLines(T.input), typed = val(T.input, 'age').slice(1, -1);
const fmt = outLines(T.format);
const [cv16, cv169, cvNeg] = outLines(T.convert)[0].split(' '), [cvF, cvS] = outLines(T.convert)[1].split(' ');
const specs = T.fspecs.code.map((l, i) => [l.slice(7, -2), outLines(T.fspecs)[i]]);

export const PAGES = [
  {
    kicker: "Bab 1", title: "Nilai, nama, dan tipe", sub: "apa yang dikerjakan sebuah program",
    body: `
      <p class="lede">Sebuah program bekerja dengan <b>nilai</b>: angka, teks, benar dan salah. Di Python setiap nilai adalah <b>objek</b> yang memiliki tipe, dan sebuah <b>nama</b> (variabel) merujuk ke sebuah objek.</p>
      ${pre(T.names.code, ['', "best merujuk ke 42 yang sama", "objek baru, 43; best tidak berubah", '', "dua nama, satu string"])}
      <p>Figur menjalankan baris-baris ini. ${code("score = 42")} membuat objek int 42 dan mengikat nama ${code('score')} padanya. ${code("best = score")} mengikat nama kedua ke objek yang <i>sama</i>: tidak ada yang disalin. ${code("score = score + 1")} menghitung objek baru, ${val(T.names, 'score')}, dan mengarahkan ${code('score')} ke sana; ${code('best')} masih merujuk ke ${val(T.names, 'best')}.</p>
      <p>Itulah arti <code>=</code> dalam Python: <b>penugasan mengikat sebuah nama ke sebuah objek</b>. Ia tidak pernah mengubah objeknya. Int dan string sama sekali tidak bisa diubah (keduanya <b>immutable</b>), jadi bagi keduanya perbedaan ini jarang terlihat. Perbedaan ini penting untuk list (Bab 4), tempat dua nama untuk satu list melihat perubahan satu sama lain.</p>
      <p>Sebuah nama terdiri dari huruf, angka, dan garis bawah, tidak diawali angka, dan huruf besar-kecil berpengaruh (${code('score')} dan ${code("Skor")} adalah nama yang berbeda). Keyword Python (${code('if')}, ${code('for')}, ${code('def')}, ${code("Benar")} …) tidak bisa menjadi nama. Menurut konvensi, nama ditulis huruf kecil dengan garis bawah: ${code('next_year')}.</p>
      <p>Ini bab pertama dari tujuh bab mata kuliah pemrograman pertama di perguruan tinggi (sering disebut CS1), dalam Python 3: nilai dan tipe, keputusan dan perulangan, fungsi, list, dictionary dan file, class dan exception, serta pencarian dan pengurutan. Setiap program di halaman-halaman ini dijalankan di Python ${PYTHON}, dan figur memutar ulang apa yang dilakukannya.</p>`,
    cam: cam('names', 0.4, 1.6, 22), lit: 'namesR', look: {}, scene: 'names',
    fig: "Nama dan objek",
  },
  {
    kicker: '1.1', title: "Program dan error", sub: "interpreter menjalankan satu baris pada satu waktu",
    body: `
      <p class="lede">Program Python adalah file teks berisi <b>pernyataan</b>. <b>Interpreter</b> (CPython, yang standar) membaca seluruh file, menerjemahkannya ke bytecode, dan menjalankan pernyataan secara berurutan, dari atas ke bawah.</p>
      <p>Kode bisa diketik ke interpreter satu baris pada satu waktu (<b>shell interaktif</b>, dengan prompt <code>&gt;&gt;&gt;</code>), atau disimpan sebagai file <code>.py</code> dan dijalankan seluruhnya. Apa pun setelah <code>#</code> pada sebuah baris adalah <b>komentar</b>, untuk manusia; Python mengabaikannya.</p>
      <p>Program bisa salah dengan tiga cara.</p>
      ${pre(T.syntax.code, ['', "tanda : hilang"])}
      <p>Sebuah <b>syntax error</b> (kesalahan sintaks) melanggar aturan bahasa. Python menemukannya saat membaca file, sebelum apa pun berjalan: program ini berhenti dengan ${code(T.syntax.err.type)} pada baris ${T.syntax.err.line + 1}, dan bahkan baris pertamanya tidak pernah tercetak.</p>
      ${pre(T.crash.code)}
      ${outPre(T.crash)}
      <p>Sebuah <b>run-time error</b> (kesalahan saat program berjalan, sebuah <b>exception</b>) terjadi saat program berjalan. Figur menjalankan yang satu ini: baris-baris sebelum baris ${T.crash.err.line + 1} berjalan dan mencetak, lalu pembagian dengan nol memunculkan ${code(T.crash.err.type)}, dan program berhenti dengan sebuah <b>traceback</b> yang menyebut baris dan errornya. Baris ${T.crash.code.length} tidak pernah berjalan. (Bab 6 menunjukkan cara menangkap exception.)</p>
      ${pre(T.logic.code)}
      ${outPre(T.logic)}
      <p>Sebuah <b>logic error</b> (kesalahan logika) berjalan tanpa keluhan dan memberi jawaban yang salah: rata-rata 7 dan 8 adalah 7.5, bukan ${outLines(T.logic)[0]}. Pembagian lebih dulu daripada penjumlahan (halaman 1.3), jadi program ini menghitung 7 + 4.0. Hanya <b>pengujian</b>, menjalankan program pada masukan yang jawabannya diketahui, yang menemukan logic error.</p>`,
    cam: cam('crash', 0, 0.6), lit: 'crashC', look: {}, scene: 'crash',
    fig: "Sebuah exception menghentikan jalannya program",
  },
  {
    kicker: '1.2', title: "Tipe", sub: "int, float, str, bool, dan None",
    body: `
      <p class="lede">Setiap objek memiliki <b>tipe</b>, yang menentukan nilai apa yang bisa dipegangnya dan apa yang bisa dilakukan terhadapnya. <code>type(x)</code> menyebutkannya.</p>
      ${tbl(['type', 'values', 'examples'], [["<code>int</code>", "bilangan bulat, dengan ukuran berapa pun", '<code>7</code>, <code>-40</code>, <code>0</code>'], ["<code>float</code>", "bilangan dengan bagian pecahan", "<code>7.0</code>, <code>2.5</code>, <code>1e-9</code>"], ["<code>str</code>", "teks: urutan karakter", "<code>\"7\"</code>, <code>'Ada'</code>, <code>\"\"</code>"], ["<code>bool</code>", "nilai kebenaran", "<code>True</code>, <code>False</code>"], ["<code>NoneType</code>", "satu nilai yang berarti “tidak ada”", "<code>None</code>"]])}
      ${pre(T.types.code)}
      ${outPre(T.types)}
      <p>Sebuah nama tidak punya tipe sendiri; objek yang dirujuknyalah yang punya. Python bersifat <b>bertipe dinamis</b>: nama yang sama bisa merujuk ke int sekarang dan ke string nanti, dan type error baru muncul saat baris yang tidak bisa bekerja dengan tipe yang diterimanya dijalankan.</p>
      <p><code>n == x</code> membandingkan nilai: int 7 sama dengan float 7.0, jadi <code>ok</code> adalah ${val(T.types, 'ok')}. Tetapi string tidak pernah sama dengan angka, jadi <code>s == n</code> adalah ${outLines(T.types)[2]}: <code>"7"</code> adalah teks yang kebetulan tampak seperti angka.</p>
      <p>Mulai dari sini, figur menulis nilai kecil (angka, string, <code>True</code>, <code>None</code>) langsung di dalam kotak nama yang merujuk ke nilai itu, seperti kebanyakan diagram; list dan objek lain yang bisa berubah mendapat kotak dan anak panah sendiri.</p>`,
    cam: cam('types', 0, 0.6), lit: 'typesF', look: {}, scene: 'types',
    fig: "Lima nilai, empat tipe",
  },
  {
    kicker: '1.3', title: "Aritmetika", sub: '/, //, % and **',
    body: `
      <p class="lede">Python memiliki tujuh operator aritmetika: <code>+</code>, <code>-</code>, <code>*</code>, <code>/</code> (pembagian), <code>//</code> (pembagian lantai), <code>%</code> (sisa bagi), dan <code>**</code> (pangkat).</p>
      ${pre(T.arith.code)}
      ${outPre(T.arith)}
      <p><code>/</code> selalu menghasilkan float, bahkan untuk <code>6 / 3</code> (${ar6}). <code>//</code> menghitung lompatan utuh: ${code(`17 // 5`)} adalah ${a17.q}, dan <code>%</code> memberi apa yang tersisa, ${a17.r}. Keduanya selalu memenuhi <code>(a // b) * b + a % b == a</code>.</p>
      <p>Figur melompat sepanjang garis bilangan. Pembagian lantai membulatkan ke <b>bawah</b>, menuju tak hingga negatif, bukan menuju nol: ${code('-17 // 5')} adalah ${m17.q} (empat lompatan sebesar 5 ke kiri mencapai −20, melewati −17), dan sisanya ${m17.r}, jalan kembali naik ke −17. Java dan C akan memberi ${F.trunc} di sini; Python menjaga tanda sisa agar sama dengan tanda pembagi.</p>
      <p><b>Prioritas</b>: <code>**</code> lebih dulu, lalu <code>*</code> <code>/</code> <code>//</code> <code>%</code>, lalu <code>+</code> <code>-</code>; yang setara berjalan dari kiri ke kanan, kecuali <code>**</code>, yang berjalan dari kanan ke kiri (<code>2 ** 3 ** 2</code> adalah 2<sup>9</sup> = ${tower}). Jadi ${code('2 + 3 * 4 ** 2')} adalah 2 + 3 × 16 = ${arPrec}. Tanda kurung mengalahkan semuanya. Tanda <code>-</code> mengikat lebih longgar daripada <code>**</code>: <code>-2 ** 2</code> adalah ${neg.replace('-', '−')}.</p>
      <p>Sebuah int dan sebuah float bersama-sama menghasilkan float (<code>1 + 2.0</code> adalah ${ar1}). <code>x += 1</code> adalah singkatan dari <code>x = x + 1</code>, dan hal yang sama berlaku untuk <code>-=</code>, <code>*=</code>, <code>/=</code>, <code>//=</code>, <code>%=</code>, dan <code>**=</code>.</p>`,
    cam: cam('floor', 0, 0.4), lit: 'rem', look: {}, scene: 'floor',
    fig: "Pembagian lantai",
  },
  {
    kicker: '1.4', title: "Float dan int", sub: "hampir sama, dan tepat",
    body: `
      <p class="lede">Sebuah <b>float</b> disimpan dalam 64 bit sebagai pecahan biner (sebuah double IEEE 754): sekitar 15 sampai 17 digit signifikan. Kebanyakan pecahan desimal, seperti 0.1, tidak punya bentuk biner yang tepat, jadi sebuah float adalah yang terdekat yang ada.</p>
      ${pre(T.floats.code)}
      ${outPre(T.floats)}
      <p>Figur menjumlahkan 0.1 dan 0.2 pada garis bilangan, lalu memperbesar tempat jumlahnya jatuh. Di dekat 0.3, double berjarak 2<sup>${L.gapExp}</sup> ≈ ${L.gap.toPrecision(3)} satu sama lain. Bilangan real 0.3 jatuh di antara dua double dan disimpan sebagai yang lebih rendah, ${M.exact(L.near, 20)}…; galat pembulatan pada 0.1 dan 0.2 membawa jumlahnya ke yang ${L.isNext ? "berikutnya persis" : 'other'}, ${M.exact(L.sum, 20)}…, yang tercetak sebagai ${flSum}.</p>
      <p>Jadi ${code('0.1 + 0.2 == 0.3')} adalah ${flEq}. Jangan pernah menguji float dengan <code>==</code>: ujilah apakah keduanya berdekatan (${code("abs(total - 0.3) < 1e-9")} adalah ${flClose}, begitu juga <code>math.isclose(total, 0.3)</code>), dan bulatkan hanya untuk ditampilkan: ${code('round(total, 2)')} menghasilkan ${flRound}. (<code>round</code> membulatkan tepat setengah ke tetangga yang genap: <code>round(2.5)</code>, <code>round(3.5)</code>, dan <code>round(-2.5)</code> adalah ${outLines(T.rounding)[0].split(' ').map(v => v.replace('-', '−')).join(', ')}.)</p>
      <p>Int tidak punya batas seperti itu: Python menyimpan setiap digit, sebanyak apa pun. ${code('2 ** 100')} adalah ${flBig}, tepat. (Sebuah float hanya bisa mendekati: <code>2.0 ** 100</code> tercetak sebagai ${code(flApprox)}, ${flApprox.split('e')[0].replace('.', '').length} dari ${flBig.length} digit itu.)</p>`,
    cam: cam('floats', 0, 0.2), lit: 'grid', look: {}, scene: 'floats',
    fig: "0.1 + 0.2, diperbesar",
  },
  {
    kicker: '1.5', title: "Tali", sub: "karakter berurutan, diindeks dari kedua ujung",
    body: `
      <p class="lede">Sebuah <b>string</b> (<code>str</code>) adalah urutan karakter, ditulis dalam tanda kutip tunggal atau ganda: <code>'Ada'</code> dan <code>"Ada"</code> adalah string yang sama.</p>
      ${pre(T.strings.code)}
      ${outPre(T.strings)}
      <p><code>len(word)</code> adalah jumlah karakter, ${stLen}. Setiap karakter memiliki <b>indeks</b>, dihitung dari 0 di depan, jadi yang terakhir ada di <code>len(word) - 1</code>. Indeks negatif menghitung dari belakang: <code>word[-1]</code> adalah karakter terakhir. <code>word[i]</code> menghasilkan string baru berisi satu karakter (Python tidak memiliki tipe karakter tersendiri).</p>
      <p><code>+</code> menggabungkan dua string (<b>konkatenasi</b>) dan <code>*</code> mengulang satu string: ${code("word + \"!\" * 3")} adalah ${stCat} (<code>*</code> lebih dulu, seperti dalam aritmetika). Mencampur string dan angka dengan <code>+</code> adalah error: <code>"Age: " + 16</code> memunculkan <code>TypeError</code>; ubah dulu, dengan <code>str(16)</code>.</p>
      <p>String bersifat <b>immutable</b>: tidak ada operasi yang mengubah objek string. Baris terakhir mencoba melakukannya, dan Python menolak: <i>${esc(errText(T.strings))}</i>. Setiap operasi string (Bab 4 memiliki lebih banyak lagi) membuat string baru. Indeks yang melewati ujung, seperti <code>word[6]</code>, memunculkan <code>IndexError</code>.</p>`,
    cam: cam('tiles', 0, 0.4), lit: 'chars', look: {}, scene: 'tiles',
    fig: "Indeks dari kedua ujung",
  },
  {
    kicker: '1.6', title: "Masukan dan konversi", sub: "input() selalu menghasilkan string",
    body: `
      <p class="lede"><code>input(prompt)</code> mencetak prompt, menunggu pengguna mengetik satu baris dan menekan Enter, lalu mengembalikan apa yang diketik, sebagai <b>string</b>, tanpa baris baru.</p>
      ${pre(T.input.code)}
      <p>Pengguna mengetik ${code(typed)}:</p>
      ${outPre(T.input)}
      <p><code>age</code> merujuk ke string ${val(T.input, 'age')}, bukan angka, jadi <code>age + "1"</code> menggabungkan dua string: ${inCat}. Untuk melakukan aritmetika, ubah dulu: <code>int(age)</code> adalah int ${typed}, dan ${code("int(age) + 1")} adalah ${inAdd}.</p>
      ${tbl(['call', 'gives', 'example'], [["<code>int(x)</code>", "sebuah int", `<code>int("16")</code> adalah ${cv16}; <code>int(16.9)</code> adalah ${cv169} dan <code>int(-16.9)</code> adalah ${cvNeg.replace('-', '−')} (pecahannya dibuang)`], ["<code>float(x)</code>", "sebuah float", `<code>float("2.5")</code> adalah ${cvF}`], ["<code>str(x)</code>", "sebuah string", `<code>str(16)</code> adalah <code>${esc(cvS)}</code>`]])}
      <p>String yang tidak tampak seperti angka yang diminta tidak bisa diubah: <code>int("16.5")</code> dan <code>int("sixteen")</code> memunculkan <code>ValueError</code>. Program sungguhan memeriksa apa yang diketik pengguna, atau menangkap errornya (Bab 6).</p>`,
    cam: cam('input', 0, 0.6), lit: 'inputC', look: {}, scene: 'input',
    fig: "Apa yang dikembalikan input()",
  },
  {
    kicker: '1.7', title: "Mencetak dan f-string", sub: "sep, end, dan spesifikasi format",
    body: `
      <p class="lede"><code>print</code> menulis argumennya ke konsol, dipisahkan oleh spasi dan diikuti baris baru. <code>sep=</code> dan <code>end=</code> mengubah keduanya.</p>
      ${pre(T.format.code)}
      ${outPre(T.format)}
      <p>${code('print(name, score)')} menaruh satu spasi di antara keduanya. Dengan ${code("sep=\" | \"")}, string itu yang berada di antara keduanya. ${code("end=\" \"")} mengakhiri baris dengan spasi, bukan baris baru, sehingga <code>print</code> berikutnya melanjutkan di baris yang sama: ${fmt[2]}.</p>
      <p>Sebuah <b>f-string</b>, string dengan huruf <code>f</code> sebelum tanda kutip pembukanya, memasukkan nilai setiap ekspresi dalam kurung kurawal ke dalam teks. Setelah titik dua datang <b>spesifikasi format</b>: <code>.1f</code> menampilkan float dengan satu digit setelah titik, dibulatkan, sehingga ${val(T.format, 'score')} tampil sebagai ${fmt[3].split(' ').at(-1)}.</p>
      ${tbl(['f-string', 'gives'], specs.map(([f, o]) => [code(f), `<code>${esc(o).replace(/ /g, '&nbsp;')}</code>`]))}
      <p><code>.3f</code>: tiga digit setelah titik. <code>,</code>: koma di antara ribuan. <code>.0%</code>: dikali 100, sebagai persen. <code>5d</code>: sebuah int, lebar 5 karakter, rata kanan.</p>`,
    cam: cam('format', 0, 0.6), lit: 'formatC', look: {}, scene: 'format',
    fig: "Konsol",
  },
];

const fl = s => M.floorAt(M.U(s, 'floor')), ft = s => M.floatsAt(M.U(s, 'floats')), ti = s => M.tilesAt(M.U(s, 'tiles'));
export const PLATES = {
  ...memPlates('names', T.names, M.U), ...memPlates('crash', T.crash, M.U), ...memPlates('types', T.types, M.U),
  ...memPlates('input', T.input, M.U), ...memPlates('format', T.format, M.U),
  line: { text: "Bilangan bulat pada garis bilangan, setiap yang kelima diberi nomor.", facts: () => [['b', F.b]] },
  hops: { text: `a // b menghitung lompatan utuh sebesar b dari 0 menuju a, dan berhenti pada yang terakhir yang tidak melewati a. Untuk a negatif itu satu lompatan melewati bagian bulatnya: pembagian lantai membulatkan ke bawah.`, facts: s => [[`${fl(s).R.a} // ${F.b}`, fl(s).R.q]] },
  hopper: { text: "Lompatan yang sedang dihitung.", facts: s => [["lompatan sejauh ini", Math.floor(fl(s).hops)]] },
  rem: { text: "a % b: jarak dari lompatan utuh terakhir ke a. Nilainya tidak pernah negatif bila b positif.", facts: () => F.rows.map(R => [`${R.a} % ${F.b}`, R.r]) },
  target: { text: "a, bilangan yang dibagi.", facts: s => [['a', fl(s).R.a]] },
  ruler: { text: "Garis bilangan dari 0 sampai 0.5.", facts: () => [['0.1 + 0.2', L.sum]] },
  operands: { text: "0.1 dan 0.2, masing-masing disimpan sebagai double terdekat dengannya, tidak ada yang tepat.", facts: () => [["0.1 disimpan sebagai", M.exact(L.a, 22) + '…'], ["0.2 disimpan sebagai", M.exact(L.b, 22) + '…']] },
  grid: { text: `Double di dekat 0.3, diperbesar. Masing-masing adalah bilangan bulat per pangkat 2; di sini jaraknya 2^${L.gapExp}, dan tidak ada apa pun di antaranya.`, facts: () => L.grid.map((v, i) => [['below', "0.3 disimpan sebagai", '0.1 + 0.2', 'above'][i], M.exact(v, 20) + '…']) },
  truth: { text: `Bilangan real 0.3, sekitar ${Math.round(L.truthAt * 100)}% dari jalan menuju double di atasnya dari double di bawahnya, jadi dibulatkan ke yang di bawah.`, facts: s => [['shown', ft(s).zoom > 0.5 ? 'yes' : "belum"]] },
  chars: { text: `String "${M.WORD}": ${M.WORD.length} karakter, indeks 0 sampai ${M.WORD.length - 1} dari depan dan −1 sampai −${M.WORD.length} dari belakang.`, facts: () => [...M.WORD].map((c, i) => [`[${i}] or [${i - M.WORD.length}]`, c]) },
  pointer: { text: "Pengindeksan membaca satu karakter, dan mengembalikannya sebagai string baru dengan panjang 1.", facts: s => [['expression', esc(ti(s).L.code)], ['value', esc(ti(s).L.res)]] },
  assign: { text: "String bersifat immutable: menugaskan ke sebuah indeks adalah TypeError. Buat string baru sebagai gantinya, seperti \"J\" + word[1:].", facts: () => [['error', esc(errText(T.strings))]] },
};
