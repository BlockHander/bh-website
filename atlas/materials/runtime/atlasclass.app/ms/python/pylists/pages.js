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
    kicker: "Bab 4", title: "Senarai, tuple dan rentetan", sub: "jujukan, dan dua nama untuk satu senarai",
    body: `
      <p class="lede"><b>Senarai</b> memegang jujukan nilai mengikut tertib, ditulis dalam kurungan siku. Tidak seperti int atau rentetan, senarai boleh <b>berubah</b>: item boleh ditambah, dibuang dan diganti, dan ia masih senarai yang sama.</p>
      ${pre(T.alias.code)}
      ${outPre(T.alias)}
      <p><code>b = a</code> tidak menyalin senarai. Ia menjadikan <code>b</code> merujuk kepada objek senarai yang sama dengan <code>a</code>, jadi <code>b.append(4)</code> mengubah satu senarai yang dilihat oleh kedua-dua nama: rajah melukis dua anak panah ke dalamnya. Dua nama untuk satu objek ialah <b>alias</b>.</p>
      <p><code>a[:]</code> ialah hirisan seluruh senarai (halaman 4.1), yang membina senarai baharu dengan item yang sama. <code>c</code> merujuk kepada salinan itu, jadi menambah 5 padanya tidak menjejaskan <code>a</code>. <code>list(a)</code> dan <code>a.copy()</code> membuat salinan jenis yang sama.</p>
      <p><b>Tuple</b> (halaman 4.4) ialah jujukan yang tidak boleh berubah, dan <b>rentetan</b> ialah jujukan aksara yang juga tidak boleh berubah. Ketiga-tiganya berkongsi pengindeksan, penghirisan, <code>len</code>, <code>in</code> dan <code>for</code>.</p>`,
    cam: cam('alias'), lit: 'aliasR', look: {}, scene: 'alias',
    fig: "Dua nama, satu senarai",
  },
  {
    kicker: '4.1', title: "Pengindeksan dan penghirisan", sub: "kedudukan bermula dari 0, tetingkap di antaranya",
    body: `
      <p class="lede">Setiap item mempunyai <b>indeks</b>, kedudukannya yang dikira dari 0. <code>nums[0]</code> ialah item pertama dan <code>nums[len(nums) - 1]</code> yang terakhir; indeks negatif mengira dari hujung, jadi <code>nums[-1]</code> juga yang terakhir.</p>
      ${pre(T.slices.code)}
      ${outPre(T.slices)}
      <p><b>Hirisan</b> <code>nums[start:stop]</code> ialah senarai baharu berisi item dari indeks <code>start</code> sehingga tetapi tidak termasuk <code>stop</code>, seperti <code>range</code>. Bayangkan indeks sebagai tiang pagar di antara item: rajah melukisnya dengan warna biru, dan hirisan mengambil apa yang terletak di antaranya. Jadi ${sl(0)}, ${M.SLICES[0].idx.length} item.</p>
      ${tbl(['slice', 'takes'], [["<code>s[:stop]</code>", "dari permulaan"], ["<code>s[start:]</code>", "hingga hujung"], ["<code>s[-k:]</code>", "k item terakhir"], ["<code>s[::step]</code>", "setiap item ke-step"], ["<code>s[::-1]</code>", "setiap item, secara terbalik"]])}
      <p>Nombor ketiga ialah <b>step</b>: ${sl(4)}. Dengan step negatif, hirisan berjalan ke belakang, dan ${code('nums[::-1]')} ialah senarai yang diterbalikkan. Rajah menomborkan item mengikut tertib hirisan mengambilnya.</p>
      ${pre(T.oob.code)}
      ${outPre(T.oob)}
      <p>Hirisan memangkas sempadannya mengikut senarai, jadi ${code('nums[1:10]')} hanya berhenti di hujung. Indeks melepasi hujung ialah ralat: senarai berisi 3 item mempunyai indeks 0, 1 dan 2.</p>`,
    cam: cam('slices', 0, 0.3), lit: 'list', look: {}, scene: 'slices',
    fig: "Hirisan di antara tiang pagar",
  },
  {
    kicker: '4.2', title: "Mengubah senarai", sub: "kaedah yang mengubahnya di tempat",
    body: `
      <p class="lede"><b>Kaedah</b> ialah fungsi yang dimiliki oleh objek, dipanggil dengan titik: <code>xs.append(5)</code>. Kaedah senarai mengubah senarai itu <b>di tempat</b>; tiada senarai baharu dibuat.</p>
      ${pre(T.methods.code)}
      ${outPre(T.methods)}
      ${tbl(['line', "xs selepas itu"], methodRows)}
      <p><code>append</code> menambah di hujung dan <code>insert(i, x)</code> pada indeks i, menganjakkan yang lain. Menetapkan kepada indeks menggantikan satu item. <code>pop()</code> membuang item terakhir dan memulangkannya, jadi <code>last</code> ialah ${val(T.methods, 'last')}; <code>remove(x)</code> membuang item pertama yang sama dengan x. <code>sort()</code> menyusun item mengikut tertib.</p>
      ${pre(T.sortnone.code)}
      ${outPre(T.sortnone)}
      <p>Kaedah yang mengubah senarai memulangkan <code>None</code>, jadi <code>print(ys.sort())</code> mencetak ${so[0]}, dan <code>ys = ys.sort()</code> akan menghilangkan senarai. Fungsi terbina dalam <code>sorted</code> membiarkan argumennya dan memulangkan senarai terisih yang baharu.</p>
      ${pre(T.listops.code)}
      ${outPre(T.listops)}
      <p><code>len</code>, <code>in</code>, <code>sum</code>, <code>min</code> dan <code>max</code> berfungsi pada sebarang senarai nombor; <code>+</code> dan <code>*</code> membina senarai baharu; <code>index(x)</code> mencari kedudukan pertama x.</p>`,
    cam: cam('methods'), lit: 'methodsH', look: {}, scene: 'methods',
    fig: "Satu senarai, diubah di tempat",
  },
  {
    kicker: '4.3', title: "Menggelung senarai", sub: "setiap item secara bergilir",
    body: `
      <p class="lede"><code>for t in temps</code> mengikat <code>t</code> kepada setiap item senarai mengikut tertib. Dengan pengumpul (halaman 2.5), gelung boleh mencari jumlah, kiraan, atau nilai terbesar.</p>
      ${pre(T.maxloop.code)}
      ${outPre(T.maxloop)}
      <p><code>best</code> bermula sebagai item pertama, ${bests[0]}. Setiap pusingan membandingkan suhu seterusnya dengan yang terbaik setakat ini dan mengekalkan yang lebih besar: <code>best</code> berjalan ${bests.join(', then ')}. Fungsi terbina dalam <code>max(temps)</code> memberi jawapan yang sama; gelung itulah cara ia berfungsi.</p>
      <p>Memulakan <code>best</code> pada item pertama, bukan pada 0, memastikan gelung betul untuk senarai nombor negatif.</p>
      ${pre(T.enum.code)}
      ${outPre(T.enum)}
      <p><code>enumerate</code> memberi setiap item bersama indeksnya, apabila kedudukan juga penting. Untuk mengubah item senarai, gelung ke atas indeksnya, <code>for i in range(len(xs))</code>, dan tetapkan <code>xs[i]</code>: menetapkan kepada pemboleh ubah gelung hanya mengikat semula nama itu.</p>`,
    cam: cam('maxloop'), lit: 'maxloopF', look: {}, scene: 'maxloop',
    fig: "Yang terbesar setakat ini",
  },
  {
    kicker: '4.4', title: "Tuple", sub: "jujukan tetap, dan penyahpakan",
    body: `
      <p class="lede"><b>Tuple</b> ialah jujukan dalam kurungan yang tidak boleh berubah selepas dibuat. Ia sesuai untuk nilai yang saling berkaitan, seperti dua koordinat bagi satu titik.</p>
      ${pre(T.tuples.code)}
      ${outPre(T.tuples)}
      <p><b>Penyahpakan</b> menetapkan item jujukan kepada beberapa nama sekali gus: <code>x, y = point</code> memberi x ${val(T.tuples, 'x')} dan y ${val(T.tuples, 'y')}. Sebelah kanan <code>a, b = b, a</code> ialah tuple yang dibina sebelum mana-mana nama berubah, jadi ia menukar keduanya, tanpa nama sementara. Baris terakhir cuba mengubah tuple dan gagal.</p>
      ${pre(T.single.code)}
      ${outPre(T.single)}
      <p>Komalah yang membuat tuple, bukan kurungan: <code>(5)</code> hanyalah 5, dan tuple satu item ialah <code>(5,)</code>. Rentetan juga jujukan, dengan <code>len</code>, <code>in</code> dan penghirisan: <code>"Ada"[::-1]</code> ialah ${code(sg[1].split(' ')[2])}.</p>
      <p>Oleh sebab tuple tidak boleh berubah, ia boleh menjadi kunci kamus (Bab 5), dan fungsi boleh memulangkannya untuk memberi beberapa nilai: <code>return lo, hi</code>.</p>`,
    cam: cam('tuples'), lit: 'tuplesH', look: {}, scene: 'tuples',
    fig: "Satu tuple, dinyahpak",
  },
  {
    kicker: '4.5', title: "Kaedah String", sub: "setiap satu membuat rentetan baharu",
    body: `
      <p class="lede">Rentetan tidak boleh berubah, jadi kaedah rentetan tidak pernah mengubah rentetannya: ia memulangkan yang baharu. Kaedah boleh dirantaikan, masing-masing bekerja pada hasil yang sebelumnya.</p>
      ${pre(T.strmeth.code)}
      ${outPre(T.strmeth)}
      <p><code>strip()</code> membuang ruang di kedua-dua hujung. <code>split(",")</code> memotong rentetan pada setiap koma menjadi senarai rentetan, dan <code>" ".join(...)</code> melakukan sebaliknya, menyambung senarai rentetan dengan satu ruang di antaranya. <code>line</code> sendiri tidak pernah diubah; rajah mengekalkannya, dan hasil setiap kaedah ialah objek baharu.</p>
      ${tbl(['method', 'returns'], [["<code>s.upper()</code>, <code>s.lower()</code>", "rentetan dalam huruf besar, atau huruf kecil"], ["<code>s.strip()</code>", "tanpa ruang di hujung"], ["<code>s.split(sep)</code>", "senarai bahagian di antara setiap sep"], ["<code>sep.join(parts)</code>", "bahagian itu, disambung dengan sep"], ["<code>s.replace(a, b)</code>", "setiap a digantikan dengan b"], ["<code>s.find(t)</code>", "indeks tempat t mula-mula bermula, atau −1"], ["<code>s.count(t)</code>", "berapa kali t muncul"]])}
      <p><code>clean.find("Love")</code> ialah ${fnd}: “Love” bermula pada indeks ${fnd}. <code>count("a")</code> ialah ${cnt}, kerana A besar dalam “Ada” ialah aksara yang berbeza daripada a.</p>`,
    cam: cam('strmeth'), lit: 'strmethH', look: {}, scene: 'strmeth',
    fig: "Rentetan baharu, satu demi satu",
  },
  {
    kicker: '4.6', title: "Pemahaman senarai", sub: "senarai yang dibina dalam satu ungkapan",
    body: `
      <p class="lede"><b>Pemahaman senarai</b> membina senarai daripada gelung dalam satu baris: <code>[expression for name in sequence if condition]</code>.</p>
      ${pre(T.comp.code)}
      ${outPre(T.comp)}
      <p><code>evens</code> mengekalkan setiap <code>n</code> dalam <code>nums</code> yang <code>n % 2 == 0</code>: ${outLines(T.comp)[0]}. <code>squares</code> tiada syarat dan sebaliknya mengubah setiap nilai. Pemahaman pertama melakukan apa yang dilakukan oleh gelung ini:</p>
      ${pre(["evens = []", "for n in nums:", "    if n % 2 == 0:", '        evens.append(n)'])}
      <p>Gunakan pemahaman apabila setiap item dibina oleh satu ungkapan; apabila badan memerlukan beberapa langkah, gelung lebih jelas.</p>`,
    cam: cam('comp'), lit: 'compH', look: {}, scene: 'comp',
    fig: "Tapis, kemudian ubah",
  },
  {
    kicker: '4.7', title: "Senarai bagi senarai", sub: "grid, dan baris yang dikongsi",
    body: `
      <p class="lede">Senarai boleh memegang senarai. Grid baris ialah senarai senarai baris, dan <code>grid[r][c]</code> ialah item baris r pada lajur c.</p>
      ${pre(T.grid.code)}
      ${outPre(T.grid)}
      <p>Pemahaman menjalankan <code>[0] * 3</code> sekali bagi setiap baris, jadi <code>grid</code> memegang dua senarai baris yang berasingan, dan <code>grid[0][1] = 5</code> hanya mengubah yang pertama.</p>
      <p><code>[[0] * 3] * 2</code> berbeza: ia membuat satu baris dan mengulang <i>rujukan</i> kepadanya. Kedua-dua slot <code>bad</code> merujuk kepada senarai yang sama (dua anak panah dalam rajah bertemu), jadi menetapkan <code>bad[0][1]</code> mengubah “kedua-dua baris”. Ini aliasing sekali lagi, daripada halaman pertama bab ini.</p>
      <p>Untuk menggelung grid, sarangkan gelung: <code>for row in grid:</code> dan di dalamnya <code>for x in row:</code>.</p>`,
    cam: cam('grid', -0.6, 0.8, 30), lit: 'gridR', look: {}, scene: 'grid',
    fig: "Dua baris, atau satu baris dua kali",
  },
];

const sa = s => M.sliceAt(M.U(s, 'slices'));
export const PLATES = {
  ...M.MEM.reduce((o, k) => ({ ...o, ...memPlates(k, T[k], M.U) }), {}),
  list: { text: "Senarai nums: enam item, masing-masing pada indeks yang dikira dari 0 (di bawahnya), atau dari hujung dengan indeks negatif (di bawah itu). Item yang diambil oleh hirisan naik, dinomborkan mengikut tertib hirisan mengambilnya.", facts: s => [['slice', sa(s).S.text], ['indices', sa(s).S.idx.join(', ')], ['result', `[${sa(s).S.vals.join(', ')}]`]] },
  posts: { text: "Start dan stop terletak di antara item, seperti tiang pagar: hirisan mengambil segala-galanya di antaranya, jadi ia mempunyai stop − start item.", facts: s => sa(s).S.c === 1 ? [['start', sa(s).S.idx[0]], ['stop', sa(s).S.idx.at(-1) + 1], ['items', sa(s).S.idx.length]] : [['step', sa(s).S.c], ['note', "dengan step, item dinomborkan"]] },
};
