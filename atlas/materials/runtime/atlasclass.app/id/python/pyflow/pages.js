// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every program and everything it prints come from programs.js, run in real Python (traces.js).
import * as M from './model.js';
import { ST } from './world.js';
import { code, pre, outPre, tbl, outLines, memPlates, valueOf } from '../run.js';

const cam = (scene, dx = 0, dy = 0.3, dist = 28, az = -8, el = 6) => ({ target: [ST[scene] + dx, dy, 0], az, el, dist });
const T = M.T;
const val = (t, n) => valueOf(t.steps.at(-1), n);
// how many passes a loop made: the times its first body line ran
const passes = (t, line) => t.steps.filter(s => s.line === line && !s.ret).length;
const [dbN, dbSteps] = outLines(T.doubling)[0].split(' ');
const [acTotal, acCount] = outLines(T.accum)[0].split(' ');
const bl = outLines(T.bools);
// a tracing table of the digits loop: n and total after each pass
const digitRows = T.digits.steps.filter(s => s.line === 4).map((s, i) => [String(i + 1), valueOf(s, 'n'), valueOf(s, 'total')]);
const n0 = valueOf(T.digits.steps[0], 'n');
const dbSeq = T.doubling.steps.filter(s => s.line === 3).map(s => valueOf(s, 'n'));
const acSeq = T.accum.steps.filter(s => s.line === 4).map(s => valueOf(s, 'total')), acKs = T.accum.steps.filter(s => s.line === 4).map(s => valueOf(s, 'k'));
const rows = T.nested.steps.filter(s => s.line === 4).map(s => valueOf(s, 'row'));
const j0 = Number(valueOf(T.jump.steps[0], 'n'));

export const PAGES = [
  {
    kicker: "Bab 2", title: "Keputusan dan perulangan", sub: "if, while, dan for",
    body: `
      <p class="lede">Baris-baris program berjalan berurutan, satu demi satu, sampai ada yang mengubah alurnya: sebuah <b>kondisi</b> yang menentukan apakah sebuah blok berjalan, atau sebuah <b>perulangan</b> yang menjalankan blok berulang kali.</p>
      ${pre(T.digits.code)}
      ${outPre(T.digits)}
      <p>Figur menjalankannya. Selama <code>n</code> di atas 0, badan perulangan berjalan: <code>n % 10</code> adalah angka terakhir, ditambahkan ke <code>total</code>, dan <code>n //= 10</code> membuang angka itu. Setelah ${passes(T.digits, 3)} lintasan, <code>n</code> adalah 0, kondisinya False, dan program lanjut melewati perulangan untuk mencetak ${outLines(T.digits)[0]}, jumlah angka-angka dari ${n0}.</p>
      ${tbl(['pass', "n sesudahnya", "total sesudahnya"], digitRows)}
      <p>Tabel seperti ini, satu baris per lintasan dengan nilai setiap nama, disebut <b>trace</b>: cara paling pasti untuk melihat apa yang dilakukan perulangan, dan menemukan di mana letak kesalahannya.</p>
      <p>Baris-baris di dalam perulangan adalah <b>badan</b>-nya, yang ditandai oleh <b>indentasi</b>: Python tidak punya kurung kurawal, jadi indentasi itu sendiri menunjukkan baris mana yang termasuk dalam <code>while</code>. Empat spasi per tingkat adalah konvensinya. Baris yang membuka sebuah blok diakhiri titik dua.</p>`,
    cam: cam('digits', -0.4, 0.5), lit: 'digitsF', look: {}, scene: 'digits',
    fig: "Sebuah perulangan, lintasan demi lintasan",
  },
  {
    kicker: '2.1', title: "Kondisi", sub: "perbandingan, and, or, not",
    body: `
      <p class="lede">Sebuah <b>kondisi</b> adalah ekspresi yang nilainya <code>True</code> atau <code>False</code>. Perbandingan <code>==</code>, <code>!=</code>, <code>&lt;</code>, <code>&lt;=</code>, <code>&gt;</code> dan <code>&gt;=</code> masing-masing menghasilkan salah satunya.</p>
      ${pre(T.bools.code)}
      ${outPre(T.bools)}
      <p><code>=</code> menugaskan dan <code>==</code> membandingkan: <code>age == 16</code> mengajukan pertanyaan, <code>age = 16</code> mengikat sebuah nama. <code>and</code> bernilai True bila kedua sisinya True, <code>or</code> bila setidaknya satu, dan <code>not</code> membalik sebuah nilai. <code>not</code> mengikat paling kuat, lalu <code>and</code>, lalu <code>or</code>. Python juga mengizinkan perbandingan <b>berantai</b>: <code>13 &lt;= age &lt;= 19</code> berarti <code>13 &lt;= age and age &lt;= 19</code>.</p>
      <p><code>and</code> dan <code>or</code> bersifat <b>hubung singkat</b> (short-circuit): keduanya berhenti begitu jawabannya sudah diketahui. Pada baris 5, <code>age == 16</code> sudah True, jadi <code>or</code> tidak pernah mengevaluasi <code>age / 0</code>, dan tidak ada ZeroDivisionError: yang tercetak adalah ${bl[3]}. Menaruh pengujian yang aman lebih dulu (<code>x != 0 and 10 / x &gt; 1</code>) adalah pengaman yang umum. Keduanya juga mengembalikan operand yang menentukan hasil, tidak selalu True atau False: <code>"" or "guest"</code> dan <code>0 and 5</code> adalah ${outLines(T.operands)[0].split(' ').map(code).join(' and ')}.</p>
      <p>Nilai apa pun bisa menjadi kondisi. Nilai <b>falsy</b> dianggap False: <code>False</code>, <code>None</code>, <code>0</code>, <code>0.0</code>, string kosong, dan wadah kosong. Yang lainnya <b>truthy</b>, bahkan string <code>"0"</code>: baris terakhir mencetak ${bl[4]}.</p>`,
    cam: cam('bools', -0.4, 0.5), lit: 'boolsC', look: {}, scene: 'bools',
    fig: "Kondisi",
  },
  {
    kicker: '2.2', title: "if, elif, dan else", sub: "kondisi benar pertama yang menang",
    body: `
      <p class="lede"><code>if</code> menjalankan bloknya hanya saat kondisinya benar. <code>elif</code> (“else if”, jika tidak, jika) menambah satu pengujian lagi, yang dicoba hanya jika semua pengujian di atasnya salah, dan <code>else</code> menangkap sisanya.</p>
      ${pre(T.grade.code)}
      ${outPre(T.grade)}
      <p>Pengujian berjalan dari atas ke bawah, dan yang <b>pertama</b> benar yang menang: bloknya berjalan, dan sisa rantai dilewati. Skor ${val(T.grade, 'score')} gagal pada <code>score &gt;= 90</code>, lulus pada <code>score &gt;= 80</code>, dan mendapat ${val(T.grade, 'grade')}; skor itu juga setidaknya 70, tetapi pengujian itu tidak pernah dilakukan. Figur menjatuhkan empat skor menuruni tangga.</p>
      ${tbl(['score', "pengujian benar pertama", 'grade'], M.SCORES.map(s => [String(s), M.rungOf(s) < M.CUTS.length ? `<code>score &gt;= ${M.CUTS[M.rungOf(s)][0]}</code>` : "<code>else</code>", `"${M.gradeOf(s)}"`]))}
      <p>Jadi urutan pengujian itu penting: dengan <code>score &gt;= 70</code> lebih dulu, setiap skor yang lulus akan mendapat C. Sebuah <code>if</code> tidak membutuhkan <code>elif</code> maupun <code>else</code>; tanpa <code>else</code>, tidak ada yang berjalan saat semua pengujian salah. Pernyataan <code>if</code> yang terpisah, berbeda dengan rantai <code>elif</code>, diuji sendiri-sendiri.</p>`,
    cam: cam('ladder', 0, 0.6), lit: 'rungs', look: {}, scene: 'ladder',
    fig: "Rantai if / elif / else",
  },
  {
    kicker: '2.3', title: "Perulangan while", sub: "ulangi sampai kondisinya salah",
    body: `
      <p class="lede">Perulangan <code>while</code> menguji kondisinya, menjalankan badannya jika kondisi benar, dan kembali menguji lagi. Saat pengujiannya salah, program melanjutkan setelah perulangan.</p>
      ${pre(T.doubling.code)}
      ${outPre(T.doubling)}
      <p><code>n</code> berlipat dua pada setiap lintasan: ${dbSeq.join(', ')}. Setelah ${dbSteps} lintasan nilainya ${dbN}, pengujian <code>n &lt;= 20</code> salah, dan perulangan berakhir. Badan tidak pernah berjalan dengan <code>n</code> di atas 20, tetapi <code>n</code> bisa berakhir di atasnya: pengujian hanya terjadi di awal setiap lintasan.</p>
      <p>Setiap lintasan harus mendekatkan kondisi ke salah. Jika tidak ada yang mengubah <code>n</code> di badan, perulangan tidak pernah berakhir: sebuah <b>perulangan tak hingga</b> (hentikan program yang berjalan dengan Ctrl-C). Jika kondisinya salah sejak awal, badan berjalan nol kali.</p>
      <p>Pakai <code>while</code> saat jumlah lintasan tidak diketahui sebelumnya: sampai pengguna mengetik “quit”, sampai sebuah nilai cukup dekat, sampai angka-angkanya habis.</p>`,
    cam: cam('doubling', -0.4, 0.5), lit: 'doublingF', look: {}, scene: 'doubling',
    fig: "Digandakan sampai melewati 20",
  },
  {
    kicker: '2.4', title: "perulangan for dan range", sub: "satu lintasan per item",
    body: `
      <p class="lede">Perulangan <code>for</code> menjalankan badannya sekali untuk setiap item dari sebuah urutan, mengikat variabel perulangan ke masing-masing secara bergantian. <code>range</code> membuat urutan bilangan bulat untuk diulang.</p>
      ${pre(T.ranges.code)}
      ${outPre(T.ranges)}
      ${tbl(['call', 'counts'], [["<code>range(stop)</code>", "0, 1, 2, … sampai tetapi tidak termasuk stop"], ["<code>range(start, stop)</code>", "start, start + 1, … tidak termasuk stop"], ["<code>range(start, stop, step)</code>", "start, start + step, …, berhenti sebelum stop; step negatif menghitung mundur"]])}
      <p>Figur melompat sepanjang bilangan bulat. <code>stop</code> tidak pernah disertakan, jadi <code>range(5)</code> memiliki tepat 5 nilai, 0 sampai 4, dan <code>range(a, b)</code> memiliki <code>b - a</code>. ${code('range(2, 11, 3)')} berhenti di 8, karena langkah berikutnya, 11, tidak di bawah 11. Dengan langkah negatif, <code>range(10, 0, -3)</code> menghitung mundur selama di atas 0.</p>
      ${pre(T.chars.code)}
      ${outPre(T.chars)}
      <p>String juga sebuah urutan: <code>for ch in "abc"</code> mengambil karakternya secara berurutan. Pakai <code>for</code> saat jumlah lintasan diketahui (setiap item, atau <i>n</i> kali), dan <code>while</code> saat tidak.</p>`,
    cam: cam('ranges', 0, 0.8), lit: 'ints', look: {}, scene: 'ranges',
    fig: 'range(start, stop, step)',
  },
  {
    kicker: '2.5', title: "Mengakumulasi", sub: "sebuah total dan sebuah hitungan, dibangun lintasan demi lintasan",
    body: `
      <p class="lede">Banyak perulangan membangun sebuah jawaban: sebuah nama yang diatur sebelum perulangan (<b>akumulator</b>), diperbarui di setiap lintasan, dan dipakai setelahnya.</p>
      ${pre(T.accum.code)}
      ${outPre(T.accum)}
      <p><code>total</code> dan <code>count</code> dimulai dari 0. Perulangan mengunjungi <code>k</code> = 1 sampai 5; <code>if</code> hanya meloloskan yang ganjil, jadi <code>total</code> menjadi ${acSeq.slice(0, -1).join(', ')}, lalu ${acTotal} (${acKs.join(' + ')}) dan <code>count</code> ${acCount}. Figur menunjukkan setiap perubahan nama saat terjadi.</p>
      <p>Polanya punya tiga bagian, dan setiap kesalahan punya gejala klasik. Lupa mengatur akumulator sebelum perulangan, maka <code>+=</code> pertama memunculkan NameError. Mengaturnya <i>di dalam</i> perulangan, maka ia dimulai ulang di setiap lintasan. Mencetaknya di dalam perulangan, maka kamu mendapat setiap total sebagian, bukan jawabannya.</p>
      <p>Nilai awal disesuaikan dengan operasinya: 0 untuk jumlah atau hitungan, 1 untuk hasil kali, <code>""</code> untuk membangun string, dan item pertama (atau <code>None</code>) untuk nilai maksimum.</p>`,
    cam: cam('accum', -0.4, 0.5), lit: 'accumF', look: {}, scene: 'accum',
    fig: "Jumlah dan hitungan bilangan ganjil",
  },
  {
    kicker: '2.6', title: "Perulangan bersarang", sub: "perulangan di dalam perulangan",
    body: `
      <p class="lede">Badan sebuah perulangan bisa memuat perulangan lain. Perulangan dalam menjalankan seluruh lintasannya untuk setiap satu lintasan perulangan luar.</p>
      ${pre(T.nested.code)}
      ${outPre(T.nested)}
      <p>Perulangan luar mengatur <code>row</code> menjadi 1, 2, dan 3. Untuk setiap nilai, <code>line</code> dimulai kosong dan perulangan dalam menambah satu bintang per lintasan, sebanyak <code>row</code> lintasan, sebelum baris dicetak. Rentang dalam bergantung pada variabel luar, yang membentuk segitiga; badan dalam berjalan ${rows.join(' + ')} = ${passes(T.nested, 3)} kali seluruhnya.</p>
      <p>Dengan rentang tetap, jumlahnya dikalikan: perulangan luar 10 lintasan di sekeliling perulangan dalam 10 lintasan menjalankan badan dalam 100 kali. Hasil kali itulah yang membuat perulangan bersarang lambat pada data besar (Bab 7).</p>
      <p>Indentasi menunjukkan perulangan mana yang memuat sebuah baris: <code>print(line)</code> ada di badan perulangan luar tetapi tidak di perulangan dalam, jadi berjalan sekali per baris.</p>`,
    cam: cam('nested', -0.4, 0.5), lit: 'nestedC', look: {}, scene: 'nested',
    fig: "Perulangan dalam untuk setiap baris",
  },
  {
    kicker: '2.7', title: "break dan continue", sub: "keluar dari perulangan lebih awal",
    body: `
      <p class="lede"><code>continue</code> melewati sisa lintasan saat ini dan lanjut ke lintasan berikutnya. <code>break</code> langsung keluar dari perulangan.</p>
      ${pre(T.jump.code)}
      ${outPre(T.jump)}
      <p><code>while True</code> tidak pernah berhenti sendiri: <code>break</code> adalah satu-satunya jalan keluar. ${j0 + 1} ganjil tetapi bukan kelipatan 7; ${j0 + 2} genap, jadi <code>continue</code> melewati pengujian di bawahnya; ${outLines(T.jump)[0]} ganjil dan kelipatan 7, jadi <code>break</code> mengakhiri perulangan. Python menuju baris pertama setelah perulangan.</p>
      ${pre(T.forelse.code)}
      ${outPre(T.forelse)}
      <p>Sebuah perulangan bisa memiliki blok <code>else</code>, yang berjalan hanya jika perulangan selesai tanpa <code>break</code>. Di sini tidak ada pembagi dari 2 sampai 6 yang membagi 7, perulangan habis, dan <code>else</code> melaporkan bahwa 7 adalah bilangan prima. <code>break</code> dan <code>continue</code> hanya memengaruhi perulangan terdalam tempat keduanya berada.</p>`,
    cam: cam('jump', -0.4, 0.5), lit: 'jumpF', look: {}, scene: 'jump',
    fig: "Melewati, lalu berhenti",
  },
];

const la = s => M.ladderAt(M.U(s, 'ladder')), ra = s => M.rangeAt(M.U(s, 'ranges'));
export const PLATES = {
  ...['digits', 'bools', 'doubling', 'accum', 'nested', 'jump'].reduce((o, k) => ({ ...o, ...memPlates(k, T[k], M.U) }), {}),
  rungs: { text: "Kondisi-kondisi, diuji berurutan. Yang pertama benar yang menentukan; sisanya tidak pernah diuji.", facts: s => [['score', la(s).s], ["yang pertama benar", la(s).r < M.CUTS.length ? `score >= ${M.CUTS[la(s).r][0]}` : "tidak ada: else"]] },
  links: { text: "Jika sebuah pengujian salah, lanjut ke berikutnya; jika benar, bloknya berjalan dan rantai berakhir.", facts: () => [['tests', M.CUTS.length], ['blocks', M.CUTS.length + 1]] },
  grades: { text: "Keempat blok. Tepat satu yang berjalan untuk skor apa pun.", facts: () => M.SCORES.map(s => [`score ${s}`, `"${M.gradeOf(s)}"`]) },
  score: { text: "Skor yang sedang dinilai, jatuh ke kondisi pertama yang benar.", facts: s => [['score', la(s).s], ['grade', `"${la(s).g}"`]] },
  ints: { text: "Bilangan bulat 0 sampai 12, yang dihitung maju oleh range.", facts: s => [['call', ra(s).R.call], ['values', ra(s).R.vals.join(', ')]] },
  steps: { text: "Setiap langkah menambahkan step ke nilai terakhir: maju untuk step positif, mundur untuk step negatif.", facts: s => [['start', ra(s).R.start], ['step', ra(s).R.step]] },
  stop: { text: "stop: range berakhir sebelum mencapainya, jadi ia tidak pernah menjadi salah satu nilai.", facts: s => [['stop', ra(s).R.stop], ['count', ra(s).R.vals.length]] },
};
