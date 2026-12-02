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
    kicker: "Bab 1", title: "Nilai, nama dan jenis", sub: "apa yang digunakan oleh atur cara",
    body: `
      <p class="lede">Atur cara menggunakan <b>nilai</b>: nombor, teks, benar dan palsu. Dalam Python setiap nilai ialah <b>objek</b> yang mempunyai jenis, dan <b>nama</b> (pemboleh ubah) merujuk kepada objek.</p>
      ${pre(T.names.code, ['', "best merujuk kepada 42 yang sama", "objek baharu, 43; best tidak berubah", '', "dua nama, satu rentetan"])}
      <p>Rajah menjalankan baris ini. ${code("score = 42")} membuat objek int 42 dan mengikat nama ${code('score')} kepadanya. ${code("best = score")} mengikat nama kedua kepada objek yang <i>sama</i>: tiada apa yang disalin. ${code("score = score + 1")} mengira objek baharu, ${val(T.names, 'score')}, dan menunjuk ${code('score')} kepadanya; ${code('best')} masih merujuk kepada ${val(T.names, 'best')}.</p>
      <p>Itulah maksud <code>=</code> dalam Python: <b>penetapan mengikat nama kepada objek</b>. Ia tidak pernah mengubah objek itu. Int dan rentetan tidak boleh diubah langsung (ia <b>tak boleh ubah</b>), jadi bagi mereka perbezaan ini jarang kelihatan. Ia penting bagi senarai (Bab 4), tempat dua nama untuk satu senarai melihat perubahan antara satu sama lain.</p>
      <p>Nama terdiri daripada huruf, digit dan garis bawah, tidak bermula dengan digit, dan huruf besar kecil penting (${code('score')} dan ${code("Skor")} ialah nama yang berbeza). Kata kunci Python (${code('if')}, ${code('for')}, ${code('def')}, ${code("Benar")} …) tidak boleh menjadi nama. Mengikut konvensyen, nama ditulis dengan huruf kecil dan garis bawah: ${code('next_year')}.</p>
      <p>Ini ialah bab pertama daripada tujuh bab kursus pengaturcaraan tahun pertama kolej (sering dipanggil CS1), dalam Python 3: nilai dan jenis, keputusan dan gelung, fungsi, senarai, kamus dan fail, kelas dan pengecualian, serta pencarian dan pengisihan. Setiap atur cara pada halaman ini telah dijalankan dalam Python ${PYTHON}, dan rajah memainkan semula apa yang dilakukannya.</p>`,
    cam: cam('names', 0.4, 1.6, 22), lit: 'namesR', look: {}, scene: 'names',
    fig: "Nama dan objek",
  },
  {
    kicker: '1.1', title: "Atur cara dan ralat", sub: "jurubahasa menjalankan satu baris pada satu masa",
    body: `
      <p class="lede">Atur cara Python ialah fail teks <b>pernyataan</b>. <b>Jurubahasa</b> (CPython, yang standard) membaca seluruh fail, menterjemahkannya kepada bytecode, dan menjalankan pernyataan mengikut tertib, dari atas ke bawah.</p>
      <p>Kod boleh ditaip ke dalam jurubahasa satu baris pada satu masa (<b>shell interaktif</b>, dengan prompt <code>&gt;&gt;&gt;</code>nya), atau disimpan sebagai fail <code>.py</code> dan dijalankan sepenuhnya. Apa-apa selepas <code>#</code> pada satu baris ialah <b>komen</b>, untuk manusia; Python mengabaikannya.</p>
      <p>Atur cara boleh menjadi salah dalam tiga cara.</p>
      ${pre(T.syntax.code, ['', "tiada titik bertindih :"])}
      <p><b>Ralat sintaks</b> melanggar peraturan bahasa. Python menemuinya semasa membaca fail, sebelum apa-apa dijalankan: atur cara ini berhenti dengan ${code(T.syntax.err.type)} pada baris ${T.syntax.err.line + 1}, dan baris pertamanya pun tidak pernah dicetak.</p>
      ${pre(T.crash.code)}
      ${outPre(T.crash)}
      <p><b>Ralat masa larian</b> (<b>pengecualian</b>) berlaku semasa atur cara berjalan. Rajah menjalankan yang ini: baris sebelum baris ${T.crash.err.line + 1} dijalankan dan dicetak, kemudian pembahagian dengan sifar menimbulkan ${code(T.crash.err.type)}, dan atur cara berhenti dengan <b>traceback</b> yang menamakan baris dan ralat itu. Baris ${T.crash.code.length} tidak pernah dijalankan. (Bab 6 menunjukkan cara menangkap pengecualian sebaliknya.)</p>
      ${pre(T.logic.code)}
      ${outPre(T.logic)}
      <p><b>Ralat logik</b> berjalan tanpa bantahan dan memberi jawapan yang salah: purata 7 dan 8 ialah 7.5, bukan ${outLines(T.logic)[0]}. Pembahagian datang sebelum penambahan (halaman 1.3), jadi ini mengira 7 + 4.0. Hanya <b>pengujian</b>, menjalankan atur cara pada input yang jawapannya diketahui, yang menemui ralat logik.</p>`,
    cam: cam('crash', 0, 0.6), lit: 'crashC', look: {}, scene: 'crash',
    fig: "Pengecualian menghentikan larian",
  },
  {
    kicker: '1.2', title: "Jenis", sub: "int, float, str, bool dan None",
    body: `
      <p class="lede">Setiap objek mempunyai <b>jenis</b>, yang menentukan nilai apa yang boleh dipegangnya dan apa yang boleh dilakukan padanya. <code>type(x)</code> menamakannya.</p>
      ${tbl(['type', 'values', 'examples'], [["<code>int</code>", "nombor bulat, sebarang saiz", '<code>7</code>, <code>-40</code>, <code>0</code>'], ["<code>float</code>", "nombor dengan bahagian pecahan", "<code>7.0</code>, <code>2.5</code>, <code>1e-9</code>"], ["<code>str</code>", "teks: jujukan aksara", "<code>\"7\"</code>, <code>'Ada'</code>, <code>\"\"</code>"], ["<code>bool</code>", "nilai kebenaran", "<code>True</code>, <code>False</code>"], ["<code>NoneType</code>", "satu nilai yang bermaksud “tiada apa-apa”", "<code>None</code>"]])}
      ${pre(T.types.code)}
      ${outPre(T.types)}
      <p>Nama tidak mempunyai jenis sendiri; objek yang dirujuknya yang mempunyai. Python <b>bertaip dinamik</b>: nama yang sama boleh merujuk kepada int sekarang dan rentetan kemudian, dan ralat jenis hanya muncul apabila baris yang tidak boleh berfungsi dengan jenis yang diterimanya dijalankan.</p>
      <p><code>n == x</code> membandingkan nilai: int 7 sama dengan float 7.0, jadi <code>ok</code> ialah ${val(T.types, 'ok')}. Tetapi rentetan tidak pernah sama dengan nombor, jadi <code>s == n</code> ialah ${outLines(T.types)[2]}: <code>"7"</code> ialah teks yang kebetulan kelihatan seperti nombor.</p>
      <p>Mulai sini, rajah menulis nilai kecil (nombor, rentetan, <code>True</code>, <code>None</code>) terus dalam kotak nama yang merujuk kepadanya, seperti kebanyakan gambar rajah; senarai dan objek lain yang boleh berubah mendapat kotak dan anak panah tersendiri.</p>`,
    cam: cam('types', 0, 0.6), lit: 'typesF', look: {}, scene: 'types',
    fig: "Lima nilai, empat jenis",
  },
  {
    kicker: '1.3', title: "Aritmetik", sub: '/, //, % and **',
    body: `
      <p class="lede">Python mempunyai tujuh operator aritmetik: <code>+</code>, <code>-</code>, <code>*</code>, <code>/</code> (pembahagian), <code>//</code> (pembahagian lantai), <code>%</code> (baki) dan <code>**</code> (kuasa).</p>
      ${pre(T.arith.code)}
      ${outPre(T.arith)}
      <p><code>/</code> sentiasa memberi float, malah untuk <code>6 / 3</code> (${ar6}). <code>//</code> mengira lompatan bulat: ${code(`17 // 5`)} ialah ${a17.q}, dan <code>%</code> memberi apa yang tinggal, ${a17.r}. Bersama-sama ia sentiasa memenuhi <code>(a // b) * b + a % b == a</code>.</p>
      <p>Rajah melompat di sepanjang garis nombor. Pembahagian lantai membundar <b>ke bawah</b>, ke arah infiniti negatif, bukan ke arah sifar: ${code('-17 // 5')} ialah ${m17.q} (empat lompatan 5 ke kiri sampai ke −20, melepasi −17), dan bakinya ialah ${m17.r}, jalan naik semula ke −17. Java dan C akan memberi ${F.trunc} di sini; Python mengekalkan tanda baki sama dengan tanda pembahagi.</p>
      <p><b>Keutamaan</b>: <code>**</code> dahulu, kemudian <code>*</code> <code>/</code> <code>//</code> <code>%</code>, kemudian <code>+</code> <code>-</code>; yang sama aras pergi dari kiri ke kanan, kecuali <code>**</code>, yang pergi dari kanan ke kiri (<code>2 ** 3 ** 2</code> ialah 2<sup>9</sup> = ${tower}). Jadi ${code('2 + 3 * 4 ** 2')} ialah 2 + 3 × 16 = ${arPrec}. Kurungan mengatasi semuanya. Tanda <code>-</code> mengikat lebih longgar daripada <code>**</code>: <code>-2 ** 2</code> ialah ${neg.replace('-', '−')}.</p>
      <p>Int dan float bersama-sama memberi float (<code>1 + 2.0</code> ialah ${ar1}). <code>x += 1</code> ialah singkatan bagi <code>x = x + 1</code>, dan begitu juga untuk <code>-=</code>, <code>*=</code>, <code>/=</code>, <code>//=</code>, <code>%=</code> dan <code>**=</code>.</p>`,
    cam: cam('floor', 0, 0.4), lit: 'rem', look: {}, scene: 'floor',
    fig: "Pembahagian lantai",
  },
  {
    kicker: '1.4', title: "Float dan int", sub: "hampir, dan tepat",
    body: `
      <p class="lede"><b>Float</b> disimpan dalam 64 bit sebagai pecahan binari (double IEEE 754): kira-kira 15 hingga 17 digit bererti. Kebanyakan pecahan perpuluhan, seperti 0.1, tidak mempunyai bentuk binari yang tepat, jadi float ialah yang paling hampir yang ada.</p>
      ${pre(T.floats.code)}
      ${outPre(T.floats)}
      <p>Rajah menambah 0.1 dan 0.2 pada garis nombor, kemudian membesarkan tempat hasil tambah itu mendarat. Berhampiran 0.3, nombor double terpisah sejauh 2<sup>${L.gapExp}</sup> ≈ ${L.gap.toPrecision(3)}. Nombor nyata 0.3 jatuh di antara dua daripadanya dan disimpan sebagai yang lebih rendah, ${M.exact(L.near, 20)}…; ralat pembundaran dalam 0.1 dan 0.2 membawa hasil tambah ke yang ${L.isNext ? "yang betul-betul seterusnya" : 'other'}, ${M.exact(L.sum, 20)}…, yang dicetak sebagai ${flSum}.</p>
      <p>Jadi ${code('0.1 + 0.2 == 0.3')} ialah ${flEq}. Jangan sekali-kali menguji float dengan <code>==</code>: uji sama ada ia hampir (${code("abs(total - 0.3) < 1e-9")} ialah ${flClose}, begitu juga <code>math.isclose(total, 0.3)</code>), dan bundarkan hanya untuk paparan: ${code('round(total, 2)')} memberi ${flRound}. (<code>round</code> menghantar setengah tepat ke jiran genap: <code>round(2.5)</code>, <code>round(3.5)</code> dan <code>round(-2.5)</code> ialah ${outLines(T.rounding)[0].split(' ').map(v => v.replace('-', '−')).join(', ')}.)</p>
      <p>Int tidak mempunyai had sebegitu: Python mengekalkan setiap digit, walau berapa banyak pun. ${code('2 ** 100')} ialah ${flBig}, dengan tepat. (Float hanya boleh menghampiri: <code>2.0 ** 100</code> dicetak sebagai ${code(flApprox)}, ${flApprox.split('e')[0].replace('.', '').length} daripada ${flBig.length} digit itu.)</p>`,
    cam: cam('floats', 0, 0.2), lit: 'grid', look: {}, scene: 'floats',
    fig: "0.1 + 0.2, dibesarkan",
  },
  {
    kicker: '1.5', title: "Tali", sub: "aksara mengikut tertib, diindeks dari kedua-dua hujung",
    body: `
      <p class="lede"><b>Rentetan</b> (<code>str</code>) ialah jujukan aksara, ditulis dalam tanda petikan tunggal atau berganda: <code>'Ada'</code> dan <code>"Ada"</code> ialah rentetan yang sama.</p>
      ${pre(T.strings.code)}
      ${outPre(T.strings)}
      <p><code>len(word)</code> ialah bilangan aksara, ${stLen}. Setiap aksara mempunyai <b>indeks</b>, dikira dari 0 di hadapan, jadi yang terakhir berada pada <code>len(word) - 1</code>. Indeks negatif mengira dari belakang: <code>word[-1]</code> ialah aksara terakhir. <code>word[i]</code> memberi rentetan baharu berisi satu aksara (Python tidak mempunyai jenis aksara yang berasingan).</p>
      <p><code>+</code> menggabungkan dua rentetan (<b>penyambungan</b>) dan <code>*</code> mengulang satu: ${code("word + \"!\" * 3")} ialah ${stCat} (<code>*</code> dahulu, seperti dalam aritmetik). Mencampurkan rentetan dan nombor dengan <code>+</code> ialah ralat: <code>"Age: " + 16</code> menimbulkan <code>TypeError</code>; tukar dahulu, dengan <code>str(16)</code>.</p>
      <p>Rentetan <b>tak boleh ubah</b>: tiada operasi yang mengubah objek rentetan. Baris terakhir cuba melakukannya, dan Python menolak: <i>${esc(errText(T.strings))}</i>. Setiap operasi rentetan (Bab 4 mempunyai lebih banyak lagi) sebaliknya membuat rentetan baharu. Indeks melepasi hujung, seperti <code>word[6]</code>, menimbulkan <code>IndexError</code>.</p>`,
    cam: cam('tiles', 0, 0.4), lit: 'chars', look: {}, scene: 'tiles',
    fig: "Indeks dari kedua-dua hujung",
  },
  {
    kicker: '1.6', title: "Input dan penukaran", sub: "input() sentiasa memberi rentetan",
    body: `
      <p class="lede"><code>input(prompt)</code> mencetak prompt, menunggu pengguna menaip satu baris dan menekan Enter, dan memulangkan apa yang ditaip, sebagai <b>rentetan</b>, tanpa baris baharu.</p>
      ${pre(T.input.code)}
      <p>Pengguna menaip ${code(typed)}:</p>
      ${outPre(T.input)}
      <p><code>age</code> merujuk kepada rentetan ${val(T.input, 'age')}, bukan nombor, jadi <code>age + "1"</code> menggabungkan dua rentetan: ${inCat}. Untuk melakukan aritmetik, tukar dahulu: <code>int(age)</code> ialah int ${typed}, dan ${code("int(age) + 1")} ialah ${inAdd}.</p>
      ${tbl(['call', 'gives', 'example'], [["<code>int(x)</code>", "sebuah int", `<code>int("16")</code> ialah ${cv16}; <code>int(16.9)</code> ialah ${cv169} dan <code>int(-16.9)</code> ialah ${cvNeg.replace('-', '−')} (ia membuang pecahan)`], ["<code>float(x)</code>", "satu float", `<code>float("2.5")</code> ialah ${cvF}`], ["<code>str(x)</code>", "satu rentetan", `<code>str(16)</code> ialah <code>${esc(cvS)}</code>`]])}
      <p>Rentetan yang tidak kelihatan seperti nombor yang diminta tidak boleh ditukar: <code>int("16.5")</code> dan <code>int("sixteen")</code> menimbulkan <code>ValueError</code>. Atur cara sebenar menyemak apa yang ditaip pengguna, atau menangkap ralat itu (Bab 6).</p>`,
    cam: cam('input', 0, 0.6), lit: 'inputC', look: {}, scene: 'input',
    fig: "Apa yang dipulangkan oleh input()",
  },
  {
    kicker: '1.7', title: "Pencetakan dan f-string", sub: "sep, end dan spesifikasi format",
    body: `
      <p class="lede"><code>print</code> menulis argumennya ke konsol, dipisahkan oleh satu ruang dan diikuti baris baharu. <code>sep=</code> dan <code>end=</code> mengubah kedua-duanya.</p>
      ${pre(T.format.code)}
      ${outPre(T.format)}
      <p>${code('print(name, score)')} meletakkan satu ruang di antaranya. Dengan ${code("sep=\" | \"")}, rentetan itu berada di antaranya sebaliknya. ${code("end=\" \"")} menamatkan baris dengan ruang dan bukannya baris baharu, jadi <code>print</code> seterusnya menyambung pada baris yang sama: ${fmt[2]}.</p>
      <p><b>f-string</b>, rentetan dengan <code>f</code> sebelum petikan pembukanya, meletakkan nilai setiap ungkapan dalam kurungan kerinting ke dalam teks. Selepas titik bertindih datang <b>spesifikasi format</b>: <code>.1f</code> menunjukkan float dengan satu digit selepas titik, dibundarkan, jadi ${val(T.format, 'score')} dipaparkan sebagai ${fmt[3].split(' ').at(-1)}.</p>
      ${tbl(['f-string', 'gives'], specs.map(([f, o]) => [code(f), `<code>${esc(o).replace(/ /g, '&nbsp;')}</code>`]))}
      <p><code>.3f</code>: tiga digit selepas titik. <code>,</code>: koma di antara ribuan. <code>.0%</code>: didarab 100, sebagai peratus. <code>5d</code>: int, lebar 5 aksara, dilaraskan ke kanan.</p>`,
    cam: cam('format', 0, 0.6), lit: 'formatC', look: {}, scene: 'format',
    fig: "Konsol",
  },
];

const fl = s => M.floorAt(M.U(s, 'floor')), ft = s => M.floatsAt(M.U(s, 'floats')), ti = s => M.tilesAt(M.U(s, 'tiles'));
export const PLATES = {
  ...memPlates('names', T.names, M.U), ...memPlates('crash', T.crash, M.U), ...memPlates('types', T.types, M.U),
  ...memPlates('input', T.input, M.U), ...memPlates('format', T.format, M.U),
  line: { text: "Integer pada garis nombor, setiap yang kelima dinomborkan.", facts: () => [['b', F.b]] },
  hops: { text: `a // b mengira lompatan bulat sebanyak b dari 0 ke arah a, dan berhenti pada yang terakhir yang tidak melepasi a. Bagi a negatif, itu ialah satu lompatan melepasi bahagian integer: pembahagian lantai membundar ke bawah.`, facts: s => [[`${fl(s).R.a} // ${F.b}`, fl(s).R.q]] },
  hopper: { text: "Lompatan yang sedang dikira.", facts: s => [["lompatan setakat ini", Math.floor(fl(s).hops)]] },
  rem: { text: "a % b: jarak dari lompatan bulat terakhir ke a. Ia tidak pernah negatif apabila b positif.", facts: () => F.rows.map(R => [`${R.a} % ${F.b}`, R.r]) },
  target: { text: "a, nombor yang dibahagi.", facts: s => [['a', fl(s).R.a]] },
  ruler: { text: "Garis nombor dari 0 hingga 0.5.", facts: () => [['0.1 + 0.2', L.sum]] },
  operands: { text: "0.1 dan 0.2, masing-masing disimpan sebagai double yang paling hampir dengannya, tidak ada yang tepat.", facts: () => [["0.1 disimpan sebagai", M.exact(L.a, 22) + '…'], ["0.2 disimpan sebagai", M.exact(L.b, 22) + '…']] },
  grid: { text: `Nombor double berhampiran 0.3, dibesarkan. Setiap satu ialah nombor bulat per kuasa 2; di sini ia terpisah sejauh 2^${L.gapExp}, dan tiada apa-apa di antaranya.`, facts: () => L.grid.map((v, i) => [['below', "0.3 disimpan sebagai", '0.1 + 0.2', 'above'][i], M.exact(v, 20) + '…']) },
  truth: { text: `Nombor nyata 0.3, kira-kira ${Math.round(L.truthAt * 100)}% daripada jarak dari double di bawahnya ke double di atasnya, jadi ia dibundarkan kepada yang di bawah.`, facts: s => [['shown', ft(s).zoom > 0.5 ? 'yes' : "belum"]] },
  chars: { text: `Rentetan "${M.WORD}": ${M.WORD.length} aksara, indeks 0 hingga ${M.WORD.length - 1} dari hadapan dan −1 hingga −${M.WORD.length} dari belakang.`, facts: () => [...M.WORD].map((c, i) => [`[${i}] atau [${i - M.WORD.length}]`, c]) },
  pointer: { text: "Pengindeksan membaca satu aksara, dan memulangkannya sebagai rentetan baharu berpanjang 1.", facts: s => [['expression', esc(ti(s).L.code)], ['value', esc(ti(s).L.res)]] },
  assign: { text: "Rentetan tak boleh ubah: menetapkan kepada indeks ialah TypeError. Buat rentetan baharu sebaliknya, seperti \"J\" + word[1:].", facts: () => [['error', esc(errText(T.strings))]] },
};
