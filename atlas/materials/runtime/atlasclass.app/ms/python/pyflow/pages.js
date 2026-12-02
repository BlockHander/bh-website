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
    kicker: "Bab 2", title: "Keputusan dan gelung", sub: "if, while dan for",
    body: `
      <p class="lede">Baris atur cara dijalankan mengikut tertib, satu demi satu, sehingga sesuatu mengubah aliran: <b>syarat</b> yang menentukan sama ada blok dijalankan, atau <b>gelung</b> yang menjalankan blok berulang kali.</p>
      ${pre(T.digits.code)}
      ${outPre(T.digits)}
      <p>Rajah menjalankannya. Selagi <code>n</code> melebihi 0, badan gelung dijalankan: <code>n % 10</code> ialah digit terakhir, ditambah kepada <code>total</code>, dan <code>n //= 10</code> membuang digit itu. Selepas ${passes(T.digits, 3)} pusingan, <code>n</code> ialah 0, syaratnya False, dan atur cara diteruskan melepasi gelung untuk mencetak ${outLines(T.digits)[0]}, hasil tambah digit bagi ${n0}.</p>
      ${tbl(['pass', "n selepas itu", "total selepas itu"], digitRows)}
      <p>Jadual seperti ini, satu baris bagi setiap pusingan dengan nilai setiap nama, ialah <b>surih</b>: cara paling pasti untuk melihat apa yang dilakukan gelung, dan untuk mencari di mana ia tersasar.</p>
      <p>Baris dalam gelung ialah <b>badan</b>nya, ditandakan oleh <b>lekukan</b>: Python tidak mempunyai kurungan kerinting, jadi lekukan itu sendiri menunjukkan baris mana milik <code>while</code>. Empat ruang bagi setiap aras ialah konvensyen. Baris yang membuka blok berakhir dengan titik bertindih.</p>`,
    cam: cam('digits', -0.4, 0.5), lit: 'digitsF', look: {}, scene: 'digits',
    fig: "Satu gelung, pusingan demi pusingan",
  },
  {
    kicker: '2.1', title: "Syarat", sub: "perbandingan, and, or, not",
    body: `
      <p class="lede"><b>Syarat</b> ialah ungkapan yang nilainya <code>True</code> atau <code>False</code>. Perbandingan <code>==</code>, <code>!=</code>, <code>&lt;</code>, <code>&lt;=</code>, <code>&gt;</code> dan <code>&gt;=</code> masing-masing memberi satu.</p>
      ${pre(T.bools.code)}
      ${outPre(T.bools)}
      <p><code>=</code> menetapkan dan <code>==</code> membandingkan: <code>age == 16</code> bertanya soalan, <code>age = 16</code> mengikat nama. <code>and</code> ialah True apabila kedua-dua belah True, <code>or</code> apabila sekurang-kurangnya satu, dan <code>not</code> membalikkan nilai. <code>not</code> mengikat paling kuat, kemudian <code>and</code>, kemudian <code>or</code>. Python juga membenarkan perbandingan <b>berantai</b>: <code>13 &lt;= age &lt;= 19</code> bermaksud <code>13 &lt;= age and age &lt;= 19</code>.</p>
      <p><code>and</code> dan <code>or</code> <b>litar pintas</b>: ia berhenti sebaik sahaja jawapan diketahui. Pada baris 5, <code>age == 16</code> sudah True, jadi <code>or</code> tidak pernah menilai <code>age / 0</code>, dan tiada ZeroDivisionError: ia mencetak ${bl[3]}. Meletakkan ujian yang selamat dahulu (<code>x != 0 and 10 / x &gt; 1</code>) ialah pengawal yang biasa. Ia juga memulangkan operand yang menentukan, bukan sentiasa True atau False: <code>"" or "guest"</code> dan <code>0 and 5</code> ialah ${outLines(T.operands)[0].split(' ').map(code).join(' and ')}.</p>
      <p>Sebarang nilai boleh menjadi syarat. Nilai <b>falsy</b> dikira sebagai False: <code>False</code>, <code>None</code>, <code>0</code>, <code>0.0</code>, rentetan kosong dan bekas kosong. Semua yang lain <b>truthy</b>, termasuk rentetan <code>"0"</code>: baris terakhir mencetak ${bl[4]}.</p>`,
    cam: cam('bools', -0.4, 0.5), lit: 'boolsC', look: {}, scene: 'bools',
    fig: "Syarat",
  },
  {
    kicker: '2.2', title: "if, elif dan else", sub: "syarat benar yang pertama menang",
    body: `
      <p class="lede"><code>if</code> menjalankan bloknya hanya apabila syaratnya benar. <code>elif</code> (“else if”) menambah ujian lain, dicuba hanya jika setiap ujian di atasnya palsu, dan <code>else</code> menangkap apa sahaja yang tinggal.</p>
      ${pre(T.grade.code)}
      ${outPre(T.grade)}
      <p>Ujian dijalankan dari atas ke bawah, dan yang <b>pertama</b> benar menang: bloknya dijalankan, dan selebihnya rantai dilangkau. Skor ${val(T.grade, 'score')} gagal <code>score &gt;= 90</code>, lulus <code>score &gt;= 80</code>, dan mendapat ${val(T.grade, 'grade')}; ia juga sekurang-kurangnya 70, tetapi ujian itu tidak pernah dibuat. Rajah menjatuhkan empat skor menuruni tangga.</p>
      ${tbl(['score', "ujian benar pertama", 'grade'], M.SCORES.map(s => [String(s), M.rungOf(s) < M.CUTS.length ? `<code>score &gt;= ${M.CUTS[M.rungOf(s)][0]}</code>` : "<code>else</code>", `"${M.gradeOf(s)}"`]))}
      <p>Jadi tertib ujian penting: jika <code>score &gt;= 70</code> diletakkan dahulu, setiap skor lulus akan mendapat C. <code>if</code> tidak memerlukan <code>elif</code> mahupun <code>else</code>; tanpa <code>else</code>, tiada apa-apa dijalankan apabila setiap ujian palsu. Pernyataan <code>if</code> yang berasingan, tidak seperti rantai <code>elif</code>, masing-masing diuji sendiri.</p>`,
    cam: cam('ladder', 0, 0.6), lit: 'rungs', look: {}, scene: 'ladder',
    fig: "Rantai if / elif / else",
  },
  {
    kicker: '2.3', title: "Gelung while", sub: "ulang sehingga syarat palsu",
    body: `
      <p class="lede">Gelung <code>while</code> menguji syaratnya, menjalankan badannya jika syarat itu benar, dan kembali untuk menguji lagi. Apabila ujian palsu, atur cara diteruskan selepas gelung.</p>
      ${pre(T.doubling.code)}
      ${outPre(T.doubling)}
      <p><code>n</code> berganda pada setiap pusingan: ${dbSeq.join(', ')}. Selepas ${dbSteps} pusingan ia ialah ${dbN}, ujian <code>n &lt;= 20</code> palsu, dan gelung tamat. Badan tidak pernah dijalankan dengan <code>n</code> melebihi 20, tetapi <code>n</code> boleh berakhir melebihinya: ujian hanya dibuat di bahagian atas setiap pusingan.</p>
      <p>Setiap pusingan mesti bergerak ke arah menjadikan syarat palsu. Jika tiada apa-apa dalam badan mengubah <code>n</code>, gelung tidak pernah tamat: <b>gelung tak terhingga</b> (hentikan atur cara yang sedang berjalan dengan Ctrl-C). Jika syarat palsu sejak awal, badan dijalankan sifar kali.</p>
      <p>Gunakan <code>while</code> apabila bilangan pusingan tidak diketahui lebih awal: sehingga pengguna menaip “quit”, sehingga nilai cukup hampir, sehingga digit habis.</p>`,
    cam: cam('doubling', -0.4, 0.5), lit: 'doublingF', look: {}, scene: 'doubling',
    fig: "Berganda sehingga melepasi 20",
  },
  {
    kicker: '2.4', title: "gelung for dan range", sub: "satu pusingan bagi setiap item",
    body: `
      <p class="lede">Gelung <code>for</code> menjalankan badannya sekali bagi setiap item dalam jujukan, mengikat pemboleh ubah gelung kepada setiap satu secara bergilir. <code>range</code> membuat jujukan integer untuk digelung.</p>
      ${pre(T.ranges.code)}
      ${outPre(T.ranges)}
      ${tbl(['call', 'counts'], [["<code>range(stop)</code>", "0, 1, 2, … sehingga tetapi tidak termasuk stop"], ["<code>range(start, stop)</code>", "start, start + 1, … tidak termasuk stop"], ["<code>range(start, stop, step)</code>", "start, start + step, …, berhenti sebelum stop; step negatif mengira turun"]])}
      <p>Rajah melompat di sepanjang integer. <code>stop</code> tidak pernah disertakan, jadi <code>range(5)</code> mempunyai tepat 5 nilai, 0 hingga 4, dan <code>range(a, b)</code> mempunyai <code>b - a</code>. ${code('range(2, 11, 3)')} berhenti pada 8, kerana langkah seterusnya, 11, tidak kurang daripada 11. Dengan step negatif, <code>range(10, 0, -3)</code> mengira turun selagi melebihi 0.</p>
      ${pre(T.chars.code)}
      ${outPre(T.chars)}
      <p>Rentetan juga ialah jujukan: <code>for ch in "abc"</code> mengambil aksaranya mengikut tertib. Gunakan <code>for</code> apabila bilangan pusingan diketahui (setiap item, atau <i>n</i> kali), dan <code>while</code> apabila tidak.</p>`,
    cam: cam('ranges', 0, 0.8), lit: 'ints', look: {}, scene: 'ranges',
    fig: 'range(start, stop, step)',
  },
  {
    kicker: '2.5', title: "Pengumpulan", sub: "jumlah dan kiraan, dibina pusingan demi pusingan",
    body: `
      <p class="lede">Banyak gelung membina satu jawapan: nama yang ditetapkan sebelum gelung (<b>pengumpul</b>), dikemas kini pada setiap pusingan, dan digunakan selepasnya.</p>
      ${pre(T.accum.code)}
      ${outPre(T.accum)}
      <p><code>total</code> dan <code>count</code> bermula pada 0. Gelung melawati <code>k</code> = 1 hingga 5; <code>if</code> hanya membenarkan yang ganjil lalu, jadi <code>total</code> menjadi ${acSeq.slice(0, -1).join(', ')}, kemudian ${acTotal} (${acKs.join(' + ')}) dan <code>count</code> ${acCount}. Rajah menunjukkan setiap perubahan nama apabila ia berlaku.</p>
      <p>Corak ini mempunyai tiga bahagian, dan setiap kesilapan mempunyai gejala klasik. Terlupa menetapkan pengumpul sebelum gelung dan <code>+=</code> pertama menimbulkan NameError. Tetapkan <i>di dalam</i> gelung dan ia bermula semula pada setiap pusingan. Cetaknya di dalam gelung dan anda mendapat setiap jumlah separa dan bukannya jawapan.</p>
      <p>Nilai permulaan sesuai dengan operasi: 0 untuk hasil tambah atau kiraan, 1 untuk hasil darab, <code>""</code> untuk membina rentetan, dan item pertama (atau <code>None</code>) untuk nilai maksimum.</p>`,
    cam: cam('accum', -0.4, 0.5), lit: 'accumF', look: {}, scene: 'accum',
    fig: "Hasil tambah dan kiraan nombor ganjil",
  },
  {
    kicker: '2.6', title: "Gelung bersarang", sub: "satu gelung di dalam satu gelung",
    body: `
      <p class="lede">Badan gelung boleh memegang gelung lain. Gelung dalam menjalankan semua pusingannya bagi setiap satu pusingan gelung luar.</p>
      ${pre(T.nested.code)}
      ${outPre(T.nested)}
      <p>Gelung luar menetapkan <code>row</code> kepada 1, 2 dan 3. Bagi setiap satu, <code>line</code> bermula kosong dan gelung dalam menambah satu bintang bagi setiap pusingan, <code>row</code> pusingan semuanya, sebelum baris dicetak. Julat dalam bergantung pada pemboleh ubah luar, yang menghasilkan segi tiga; badan dalam dijalankan ${rows.join(' + ')} = ${passes(T.nested, 3)} kali semuanya.</p>
      <p>Dengan julat tetap, kiraan didarabkan: gelung luar 10 pusingan di sekeliling gelung dalam 10 menjalankan badan dalam 100 kali. Hasil darab itulah yang menjadikan gelung bersarang perlahan pada data besar (Bab 7).</p>
      <p>Lekukan menunjukkan gelung mana yang memiliki sesuatu baris: <code>print(line)</code> berada dalam badan gelung luar tetapi bukan gelung dalam, jadi ia dijalankan sekali bagi setiap baris.</p>`,
    cam: cam('nested', -0.4, 0.5), lit: 'nestedC', look: {}, scene: 'nested',
    fig: "Satu gelung dalam bagi setiap baris",
  },
  {
    kicker: '2.7', title: "break dan continue", sub: "meninggalkan gelung lebih awal",
    body: `
      <p class="lede"><code>continue</code> melangkau selebihnya pusingan semasa dan terus ke yang seterusnya. <code>break</code> meninggalkan gelung serta-merta.</p>
      ${pre(T.jump.code)}
      ${outPre(T.jump)}
      <p><code>while True</code> tidak pernah berhenti sendiri: <code>break</code> ialah satu-satunya jalan keluar. ${j0 + 1} ganjil tetapi bukan gandaan 7; ${j0 + 2} genap, jadi <code>continue</code> melangkau ujian di bawahnya; ${outLines(T.jump)[0]} ganjil dan gandaan 7, jadi <code>break</code> menamatkan gelung. Python pergi ke baris pertama selepas gelung.</p>
      ${pre(T.forelse.code)}
      ${outPre(T.forelse)}
      <p>Gelung boleh mempunyai blok <code>else</code>, yang dijalankan hanya jika gelung selesai tanpa <code>break</code>. Di sini tiada pembahagi dari 2 hingga 6 yang membahagi 7, gelung habis, dan <code>else</code> melaporkan bahawa 7 ialah nombor perdana. <code>break</code> dan <code>continue</code> hanya menjejaskan gelung paling dalam tempat ia berada.</p>`,
    cam: cam('jump', -0.4, 0.5), lit: 'jumpF', look: {}, scene: 'jump',
    fig: "Melangkau, kemudian berhenti",
  },
];

const la = s => M.ladderAt(M.U(s, 'ladder')), ra = s => M.rangeAt(M.U(s, 'ranges'));
export const PLATES = {
  ...['digits', 'bools', 'doubling', 'accum', 'nested', 'jump'].reduce((o, k) => ({ ...o, ...memPlates(k, T[k], M.U) }), {}),
  rungs: { text: "Syarat, diuji mengikut tertib. Yang pertama benar menentukan; selebihnya tidak pernah diuji.", facts: s => [['score', la(s).s], ["yang pertama benar", la(s).r < M.CUTS.length ? `score >= ${M.CUTS[la(s).r][0]}` : "tiada: else"]] },
  links: { text: "Jika ujian palsu, terus ke yang seterusnya; jika benar, bloknya dijalankan dan rantai tamat.", facts: () => [['tests', M.CUTS.length], ['blocks', M.CUTS.length + 1]] },
  grades: { text: "Empat blok. Tepat satu dijalankan bagi sebarang skor.", facts: () => M.SCORES.map(s => [`score ${s}`, `"${M.gradeOf(s)}"`]) },
  score: { text: "Skor yang sedang digredkan, jatuh ke syarat pertama yang benar.", facts: s => [['score', la(s).s], ['grade', `"${la(s).g}"`]] },
  ints: { text: "Integer 0 hingga 12, yang dikira oleh range.", facts: s => [['call', ra(s).R.call], ['values', ra(s).R.vals.join(', ')]] },
  steps: { text: "Setiap langkah menambah step kepada nilai terakhir: ke hadapan untuk step positif, ke belakang untuk step negatif.", facts: s => [['start', ra(s).R.start], ['step', ra(s).R.step]] },
  stop: { text: "stop: range berakhir sebelum mencapainya, jadi ia tidak pernah menjadi salah satu nilai.", facts: s => [['stop', ra(s).R.stop], ['count', ra(s).R.vals.length]] },
};
