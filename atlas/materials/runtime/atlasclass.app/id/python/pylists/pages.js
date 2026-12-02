// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every program and everything it prints come from programs.js, run in real Python (traces.js).
import * as M from './model.js';
import { ST } from './world.js';
import { code, pre, outPre, tbl, outLines, memPlates, valueOf } from '../run.js';

const cam = (scene, dx = 0, dy = 0.5, dist = 29, az = -8, el = 6) => ({ target: [ST[scene] + dx, dy, 0], az, el, dist });
const T = M.T;
const val = (t, n) => valueOf(t.steps.at(-1), n);
// xs after each line of the methods program, read off the trace (a step holds the values after its line ran)
const mSteps = T.methods.steps;
const methodRows = T.methods.code.slice(1, -1).map((l, i) => [code(l), code(valueOf(mSteps[i + 1], 'xs'))]);
// best after each pass of the max loop: the values best took
const bests = [...new Set(T.maxloop.steps.map(s => valueOf(s, 'best')).filter(v => v !== undefined))];
const lo = outLines(T.listops), so = outLines(T.sortnone), sg = outLines(T.single);
const [fnd, cnt] = outLines(T.strmeth)[2].split(' ');
const sl = i => `${code(M.SLICES[i].text)} is ${code(outLines(T.slices)[i])}`;

export const PAGES = [
  {
    kicker: "Bab 4", title: "List, tuple, dan string", sub: "urutan, dan dua nama untuk satu list",
    body: `
      <p class="lede">Sebuah <b>list</b> menyimpan urutan nilai secara berurutan, ditulis dalam kurung siku. Tidak seperti int atau string, sebuah list bisa <b>berubah</b>: item bisa ditambah, dihapus, dan diganti, dan ia tetap list yang sama.</p>
      ${pre(T.alias.code)}
      ${outPre(T.alias)}
      <p><code>b = a</code> tidak menyalin list. Ia membuat <code>b</code> merujuk ke objek list yang sama dengan <code>a</code>, sehingga <code>b.append(4)</code> mengubah satu list yang dilihat kedua nama: figur menggambar dua anak panah ke dalamnya. Dua nama untuk satu objek disebut <b>alias</b>.</p>
      <p><code>a[:]</code> adalah slice dari seluruh list (halaman 4.1), yang membangun list baru dengan item yang sama. <code>c</code> merujuk ke salinan itu, jadi menambahkan 5 padanya tidak memengaruhi <code>a</code>. <code>list(a)</code> dan <code>a.copy()</code> membuat salinan sejenis.</p>
      <p>Sebuah <b>tuple</b> (halaman 4.4) adalah urutan yang tidak bisa berubah, dan sebuah <b>string</b> adalah urutan karakter yang juga tidak bisa berubah. Ketiganya sama-sama memiliki pengindeksan, slicing, <code>len</code>, <code>in</code>, dan <code>for</code>.</p>`,
    cam: cam('alias'), lit: 'aliasR', look: {}, scene: 'alias',
    fig: "Dua nama, satu list",
  },
  {
    kicker: '4.1', title: "Pengindeksan dan slicing", sub: "posisi mulai dari 0, jendela di antaranya",
    body: `
      <p class="lede">Setiap item punya <b>indeks</b>, posisinya yang dihitung dari 0. <code>nums[0]</code> adalah item pertama dan <code>nums[len(nums) - 1]</code> yang terakhir; indeks negatif menghitung dari belakang, jadi <code>nums[-1]</code> juga yang terakhir.</p>
      ${pre(T.slices.code)}
      ${outPre(T.slices)}
      <p>Sebuah <b>slice</b> <code>nums[start:stop]</code> adalah list baru berisi item dari indeks <code>start</code> sampai tetapi tidak termasuk <code>stop</code>, seperti <code>range</code>. Bayangkan indeks sebagai tiang pagar di antara item: figur menggambarnya dengan warna biru, dan slice mengambil apa yang terletak di antaranya. Jadi ${sl(0)}, ${M.SLICES[0].idx.length} item.</p>
      ${tbl(['slice', 'takes'], [["<code>s[:stop]</code>", "dari awal"], ["<code>s[start:]</code>", "sampai akhir"], ["<code>s[-k:]</code>", "k item terakhir"], ["<code>s[::step]</code>", "setiap item ke-step"], ["<code>s[::-1]</code>", "setiap item, secara terbalik"]])}
      <p>Angka ketiga adalah <b>langkah</b> (step): ${sl(4)}. Dengan langkah negatif, slice berjalan mundur, dan ${code('nums[::-1]')} adalah list yang dibalik. Figur memberi nomor pada item sesuai urutan slice mengambilnya.</p>
      ${pre(T.oob.code)}
      ${outPre(T.oob)}
      <p>Sebuah slice memangkas batasnya sesuai list, jadi ${code('nums[1:10]')} sekadar berhenti di ujung. Indeks yang melewati ujung adalah error: list berisi 3 item punya indeks 0, 1, dan 2.</p>`,
    cam: cam('slices', 0, 0.3), lit: 'list', look: {}, scene: 'slices',
    fig: "Sebuah slice di antara tiang pagar",
  },
  {
    kicker: '4.2', title: "Mengubah sebuah list", sub: "method yang mengubahnya di tempat",
    body: `
      <p class="lede">Sebuah <b>method</b> adalah fungsi yang dimiliki sebuah objek, dipanggil dengan titik: <code>xs.append(5)</code>. Method list mengubah list itu <b>di tempat</b>; tidak ada list baru yang dibuat.</p>
      ${pre(T.methods.code)}
      ${outPre(T.methods)}
      ${tbl(['line', "xs setelahnya"], methodRows)}
      <p><code>append</code> menambah di akhir dan <code>insert(i, x)</code> di indeks i, menggeser sisanya. Menugaskan ke sebuah indeks mengganti satu item. <code>pop()</code> menghapus item terakhir dan mengembalikannya, jadi <code>last</code> adalah ${val(T.methods, 'last')}; <code>remove(x)</code> menghapus item pertama yang sama dengan x. <code>sort()</code> mengurutkan item.</p>
      ${pre(T.sortnone.code)}
      ${outPre(T.sortnone)}
      <p>Method yang mengubah list mengembalikan <code>None</code>, jadi <code>print(ys.sort())</code> mencetak ${so[0]}, dan <code>ys = ys.sort()</code> akan menghilangkan list-nya. <code>sorted</code> bawaan membiarkan argumennya dan mengembalikan list terurut yang baru.</p>
      ${pre(T.listops.code)}
      ${outPre(T.listops)}
      <p><code>len</code>, <code>in</code>, <code>sum</code>, <code>min</code>, dan <code>max</code> bekerja pada list angka apa pun; <code>+</code> dan <code>*</code> membangun list baru; <code>index(x)</code> mencari di mana x pertama kali berada.</p>`,
    cam: cam('methods'), lit: 'methodsH', look: {}, scene: 'methods',
    fig: "Satu list, diubah di tempat",
  },
  {
    kicker: '4.3', title: "Mengulang atas sebuah list", sub: "setiap item secara berurutan",
    body: `
      <p class="lede"><code>for t in temps</code> mengikat <code>t</code> ke setiap item list secara berurutan. Dengan sebuah akumulator (halaman 2.5), perulangan bisa mencari total, hitungan, atau nilai terbesar.</p>
      ${pre(T.maxloop.code)}
      ${outPre(T.maxloop)}
      <p><code>best</code> dimulai dari item pertama, ${bests[0]}. Setiap lintasan membandingkan suhu berikutnya dengan yang terbaik sejauh ini dan menyimpan yang lebih besar: <code>best</code> bergerak ${bests.join(', then ')}. <code>max(temps)</code> bawaan memberi jawaban yang sama; perulangan itulah cara kerjanya.</p>
      <p>Memulai <code>best</code> dari item pertama, bukan dari 0, menjaga perulangan tetap benar untuk list berisi bilangan negatif.</p>
      ${pre(T.enum.code)}
      ${outPre(T.enum)}
      <p><code>enumerate</code> memberi setiap item beserta indeksnya, untuk saat posisi juga penting. Untuk mengubah item sebuah list, ulangi atas indeksnya, <code>for i in range(len(xs))</code>, dan tugaskan <code>xs[i]</code>: menugaskan ke variabel perulangan hanya mengikat ulang nama itu.</p>`,
    cam: cam('maxloop'), lit: 'maxloopF', look: {}, scene: 'maxloop',
    fig: "Yang terbesar sejauh ini",
  },
  {
    kicker: '4.4', title: "Tuple", sub: "urutan tetap, dan pembongkaran",
    body: `
      <p class="lede">Sebuah <b>tuple</b> adalah urutan dalam tanda kurung yang tidak bisa berubah setelah dibuat. Cocok untuk nilai yang saling terkait, seperti dua koordinat sebuah titik.</p>
      ${pre(T.tuples.code)}
      ${outPre(T.tuples)}
      <p><b>Pembongkaran</b> (unpacking) menugaskan item sebuah urutan ke beberapa nama sekaligus: <code>x, y = point</code> memberi x ${val(T.tuples, 'x')} dan y ${val(T.tuples, 'y')}. Sisi kanan <code>a, b = b, a</code> adalah tuple yang dibangun sebelum nama mana pun berubah, sehingga menukar keduanya, tanpa nama sementara. Baris terakhir mencoba mengubah tuple dan gagal.</p>
      ${pre(T.single.code)}
      ${outPre(T.single)}
      <p>Komalah yang membuat tuple, bukan tanda kurungnya: <code>(5)</code> hanyalah 5, dan tuple satu item ditulis <code>(5,)</code>. String juga urutan, dengan <code>len</code>, <code>in</code>, dan slicing: <code>"Ada"[::-1]</code> adalah ${code(sg[1].split(' ')[2])}.</p>
      <p>Karena tuple tidak bisa berubah, ia bisa menjadi kunci dictionary (Bab 5), dan fungsi bisa mengembalikannya untuk memberi beberapa nilai sekaligus: <code>return lo, hi</code>.</p>`,
    cam: cam('tuples'), lit: 'tuplesH', look: {}, scene: 'tuples',
    fig: "Sebuah tuple, dibongkar",
  },
  {
    kicker: '4.5', title: "Metode String", sub: "masing-masing membuat string baru",
    body: `
      <p class="lede">String tidak bisa berubah, jadi method string tidak pernah mengubah stringnya: ia mengembalikan yang baru. Method bisa dirantai, masing-masing bekerja pada hasil yang sebelumnya.</p>
      ${pre(T.strmeth.code)}
      ${outPre(T.strmeth)}
      <p><code>strip()</code> membuang spasi di kedua ujung. <code>split(",")</code> memotong string di setiap koma menjadi list berisi string, dan <code>" ".join(...)</code> melakukan sebaliknya, merekatkan list berisi string dengan sebuah spasi di antaranya. <code>line</code> sendiri tidak pernah berubah; figur menyimpannya, dan hasil setiap method adalah objek baru.</p>
      ${tbl(['method', 'returns'], [["<code>s.upper()</code>, <code>s.lower()</code>", "string dalam huruf kapital, atau huruf kecil"], ["<code>s.strip()</code>", "tanpa spasi di ujung-ujungnya"], ["<code>s.split(sep)</code>", "list berisi bagian di antara setiap sep"], ["<code>sep.join(parts)</code>", "bagian-bagian, direkatkan dengan sep"], ["<code>s.replace(a, b)</code>", "setiap a diganti dengan b"], ["<code>s.find(t)</code>", "indeks tempat t pertama kali dimulai, atau −1"], ["<code>s.count(t)</code>", "berapa kali t muncul"]])}
      <p><code>clean.find("Love")</code> adalah ${fnd}: “Love” dimulai di indeks ${fnd}. <code>count("a")</code> adalah ${cnt}, karena huruf besar A pada “Ada” adalah karakter yang berbeda dari a.</p>`,
    cam: cam('strmeth'), lit: 'strmethH', look: {}, scene: 'strmeth',
    fig: "String baru, satu per satu",
  },
  {
    kicker: '4.6', title: "List comprehension", sub: "list yang dibangun dalam satu ekspresi",
    body: `
      <p class="lede">Sebuah <b>list comprehension</b> membangun list dari perulangan dalam satu baris: <code>[expression for name in sequence if condition]</code>.</p>
      ${pre(T.comp.code)}
      ${outPre(T.comp)}
      <p><code>evens</code> menyimpan setiap <code>n</code> dari <code>nums</code> yang memenuhi <code>n % 2 == 0</code>: ${outLines(T.comp)[0]}. <code>squares</code> tidak punya kondisi dan malah mengubah setiap nilai. Comprehension pertama melakukan apa yang dilakukan perulangan ini:</p>
      ${pre(["evens = []", "for n in nums:", "    if n % 2 == 0:", '        evens.append(n)'])}
      <p>Pakai comprehension bila setiap item dibangun oleh satu ekspresi; bila badannya butuh beberapa langkah, perulangan lebih jelas.</p>`,
    cam: cam('comp'), lit: 'compH', look: {}, scene: 'comp',
    fig: "Saring, lalu ubah",
  },
  {
    kicker: '4.7', title: "List di dalam list", sub: "sebuah grid, dan baris yang dipakai bersama",
    body: `
      <p class="lede">Sebuah list bisa memuat list. Grid berisi baris-baris adalah list berisi list baris, dan <code>grid[r][c]</code> adalah item baris r pada kolom c.</p>
      ${pre(T.grid.code)}
      ${outPre(T.grid)}
      <p>Comprehension menjalankan <code>[0] * 3</code> sekali per baris, jadi <code>grid</code> memuat dua list baris yang terpisah, dan <code>grid[0][1] = 5</code> hanya mengubah yang pertama.</p>
      <p><code>[[0] * 3] * 2</code> berbeda: ia membuat satu baris dan mengulang sebuah <i>referensi</i> ke baris itu. Kedua slot <code>bad</code> merujuk ke list yang sama (dua anak panah di figur bertemu), jadi mengubah <code>bad[0][1]</code> mengubah “kedua baris”. Ini aliasing lagi, dari halaman pertama bab ini.</p>
      <p>Untuk mengulang atas sebuah grid, sarangkan perulangannya: <code>for row in grid:</code> dan di dalamnya <code>for x in row:</code>.</p>`,
    cam: cam('grid', -0.6, 0.8, 30), lit: 'gridR', look: {}, scene: 'grid',
    fig: "Dua baris, atau satu baris dua kali",
  },
];

const sa = s => M.sliceAt(M.U(s, 'slices'));
export const PLATES = {
  ...M.MEM.reduce((o, k) => ({ ...o, ...memPlates(k, T[k], M.U) }), {}),
  list: { text: "List nums: enam item, masing-masing pada indeks yang dihitung dari 0 (di bawahnya), atau dari belakang dengan indeks negatif (di bawahnya lagi). Item yang diambil slice terangkat, bernomor sesuai urutan pengambilannya.", facts: s => [['slice', sa(s).S.text], ['indices', sa(s).S.idx.join(', ')], ['result', `[${sa(s).S.vals.join(', ')}]`]] },
  posts: { text: "Start dan stop berada di antara item, seperti tiang pagar: slice mengambil semua yang ada di antaranya, jadi jumlah itemnya adalah stop − start.", facts: s => sa(s).S.c === 1 ? [['start', sa(s).S.idx[0]], ['stop', sa(s).S.idx.at(-1) + 1], ['items', sa(s).S.idx.length]] : [['step', sa(s).S.c], ['note', "dengan step, item diberi nomor sebagai gantinya"]] },
};
