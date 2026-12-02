// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every program and everything it prints come from programs.js, run in real Python (traces.js).
import * as M from './model.js';
import { ST } from './world.js';
import { code, pre, outPre, tbl, outLines, memPlates } from '../run.js';

const cam = (scene, dx = 0, dy = 0.5, dist = 30, az = -8, el = 6) => ({ target: [ST[scene] + dx, dy, 0], az, el, dist });
const T = M.T;
const [linHit, linMiss] = outLines(T.linear)[0].split(' ');
const fmt = n => n.toLocaleString('en-US');
const G = M.GROW, big = G.at(-1);
const [pc, pf] = outLines(T.pairs)[0].split(' ');
const sel = M.SORTS.selection, ins = M.SORTS.insertion, mer = M.SORTS.merge;
const list = xs => `[${xs.join(', ')}]`;
const bs = outLines(T.bisect)[0].split(' ');

export const PAGES = [
  {
    kicker: "Bab 7", title: "Pencarian, pengisihan dan kecekapan", sub: "berapa banyak kerja yang dilakukan oleh atur cara",
    body: `
      <p class="lede"><b>Algoritma</b> ialah kaedah langkah demi langkah untuk menyelesaikan masalah. Banyak algoritma menyelesaikan masalah yang sama, dan sesetengahnya melakukan kerja yang jauh lebih sedikit daripada yang lain. Carian paling mudah menyemak setiap item satu demi satu: <b>carian linear</b>.</p>
      ${pre(T.linear.code)}
      ${outPre(T.linear)}
      <p>Panggilan pertama menemui 9 pada indeks ${linHit} selepas menyemak tiga item; panggilan kedua menyemak setiap item, tidak menemui 5 dan memulangkan ${linMiss}. Bagi senarai berisi <i>n</i> item, carian linear mengambil sehingga <i>n</i> semakan: gandakan senarai dan kes terburuk turut berganda.</p>
      ${pre(T.unsorted.code)}
      ${outPre(T.unsorted)}
      <p><code>in</code> dan <code>index</code> melakukan carian linear untuk anda. Bab ini bertanya bagaimana kerja bertambah dengan <i>n</i>, dan bagaimana mengurangkannya.</p>`,
    cam: cam('linear', -0.4), lit: 'linearF', look: {}, scene: 'linear',
    fig: "Menyemak setiap item satu demi satu",
  },
  {
    kicker: '7.1', title: "Carian binari", sub: "membahagi dua senarai yang telah diisih",
    body: `
      <p class="lede">Jika senarai itu telah <b>diisih</b>, carian boleh melihat item tengah dan menyingkirkan separuh senarai sekali gus. Mengulangi langkah itu ialah <b>carian binari</b>.</p>
      ${pre(T.binary.code)}
      ${outPre(T.binary)}
      <p><code>lo</code> dan <code>hi</code> menandakan bahagian yang masih dipertimbangkan. Item tengah, ${code(`nums[${M.PROBES[0].mid}]`)}, ialah ${M.PROBES[0].v}, kurang daripada ${M.TARGET}, jadi ${M.TARGET} hanya boleh berada di sebelah kanannya: <code>lo</code> bergerak melepasinya. Siasatan seterusnya, ${M.PROBES[1].v}, masih terlalu kecil. Yang ketiga menemui ${M.TARGET} pada indeks ${M.FOUND}: ${M.PROBES.length} siasatan untuk ${M.NUMS.length} item.</p>
      <p>Setiap siasatan membahagi dua julat, jadi <i>n</i> item memerlukan paling banyak kira-kira log₂ <i>n</i> siasatan: ${G[1].bin} untuk ${fmt(G[1].n)} item, ${big.bin} untuk sejuta, sedangkan carian linear mungkin memerlukan sejuta semakan. Harganya ialah mengekalkan senarai itu dalam keadaan terisih.</p>
      ${pre(T.bisect.code)}
      ${outPre(T.bisect)}
      <p>Modul <code>bisect</code> Python melakukannya untuk anda: <code>bisect_left</code> memberi kedudukan sesuatu nilai, atau kedudukan yang sepatutnya (${bs[1]} untuk 13).</p>`,
    cam: cam('binary', -0.3, 0.4, 31), lit: 'sorted', look: {}, scene: 'binary',
    fig: "Separuh disingkirkan pada setiap siasatan",
  },
  {
    kicker: '7.2', title: "Isihan pemilihan", sub: "cari yang terkecil, letakkan seterusnya",
    body: `
      <p class="lede"><b>Isihan pilihan</b> mencari item terkecil dan menukarnya ke hadapan, kemudian yang terkecil daripada selebihnya ke tempat kedua, dan seterusnya.</p>
      ${pre(T.selection.code)}
      ${outPre(T.selection)}
      <p>Rajah melukis setiap nilai sebagai bar. Selepas pusingan 1, yang terkecil, ${sel[1].xs[0]}, berada di hadapan; selepas setiap pusingan satu lagi bar (biru) berada di tempat akhirnya, dan bar yang baru bergerak berwarna merah. Pusingan 2 tidak menggerakkan apa-apa, kerana ${sel[2].xs[1]} sudah pun di tempat kedua.</p>
      <p>Pusingan 1 membandingkan ${sel[0].xs.length - 1} pasangan, pusingan 2 satu kurang, dan seterusnya: <i>n</i>(<i>n</i> − 1)/2 perbandingan semuanya, walau apa pun susunannya. Untuk ${sel[0].xs.length} item itu ialah ${sel[0].xs.length * (sel[0].xs.length - 1) / 2}; untuk 1,000 item, ${fmt(G[2].pairs)}. Kerja bertambah dengan <i>n</i>².</p>`,
    cam: cam('selection', -0.3, 0.4, 31), lit: 'selectionBars', look: {}, scene: 'selection',
    fig: "Yang terkecil daripada selebihnya, setiap pusingan",
  },
  {
    kicker: '7.3', title: "Isihan sisipan", sub: "selitkan setiap item ke tempatnya",
    body: `
      <p class="lede"><b>Isihan sisip</b> mengekalkan bahagian hadapan senarai dalam keadaan terisih. Setiap pusingan mengambil item seterusnya dan menggelongsorkannya ke kiri melepasi yang lebih besar, ke tempatnya di antara item itu.</p>
      ${pre(T.insertion.code)}
      ${outPre(T.insertion)}
      <p>Selepas pusingan <i>k</i>, <i>k</i> + 1 item pertama (biru) tersusun sesama sendiri, walaupun item kemudian mungkin masih masuk di antaranya: pusingan 3 menggelongsorkan 1 sampai ke hadapan sekali. Pusingan 2 tidak menggerakkan apa-apa, kerana 8 sudah lebih besar daripada semua yang sebelumnya.</p>
      <p>Pada senarai yang hampir terisih, setiap item hanya menggelongsor sedikit, jadi isihan sisip pantas, hampir <i>n</i> langkah. Pada senarai yang terbalik, setiap item menggelongsor sepanjang jalan: kira-kira <i>n</i>²/2 langkah, seperti isihan pilihan.</p>`,
    cam: cam('insertion', -0.3, 0.4, 31), lit: 'insertionBars', look: {}, scene: 'insertion',
    fig: "Setiap item digelongsorkan ke tempatnya",
  },
  {
    kicker: '7.4', title: "Isihan gabung", sub: "bahagi, isih, gabung",
    body: `
      <p class="lede"><b>Isihan gabung</b> ialah rekursif (halaman 3.6): bahagikan senarai kepada dua, isih setiap separuh, kemudian <b>gabungkan</b> kedua-dua separuh yang terisih dengan berulang kali mengambil item hadapan yang lebih kecil.</p>
      ${pre(T.merge.code)}
      ${outPre(T.merge)}
      <p>Bahagian yang kurang daripada 2 item sudah terisih: kes asas. Rajah menunjukkan setiap penggabungan apabila panggilan memulangkan nilai: mula-mula pasangan (<code>xs[0:2]</code>, <code>xs[2:4]</code>), kemudian separuh kiri <code>xs[0:4]</code>, kemudian separuh kanan, kemudian seluruh senarai. Bahagian yang baru digabungkan berwarna biru.</p>
      <p>Membahagi dua ${mer[0].xs.length} item sampai ke item tunggal dalam log₂ ${mer[0].xs.length} = 3 aras, dan penggabungan pada setiap aras bersama-sama menyentuh semua <i>n</i> item. Jadi isihan gabung mengambil kira-kira <i>n</i> log₂ <i>n</i> langkah: untuk sejuta item, kira-kira 20 juta, berbanding setengah trilion untuk isihan pilihan.</p>`,
    cam: cam('merge', -0.3, 0.3, 31), lit: 'mergeBars', look: {}, scene: 'merge',
    fig: "Separuh terisih, digabungkan",
  },
  {
    kicker: '7.5', title: "Big-O", sub: "bagaimana kerja bertambah dengan n",
    body: `
      <p class="lede"><b>Tatatanda Big-O</b> menerangkan bagaimana langkah sesuatu algoritma bertambah apabila inputnya bertambah, dengan mengabaikan faktor malar: carian linear ialah O(<i>n</i>), carian binari O(log <i>n</i>), isihan pilihan O(<i>n</i>²), isihan gabung O(<i>n</i> log <i>n</i>).</p>
      ${pre(T.steps.code)}
      ${outPre(T.steps)}
      ${tbl(['n', "carian linear", "carian binari", "n(n − 1)/2"], G.map(g => [fmt(g.n), fmt(g.lin), g.bin, fmt(g.pairs)]))}
      <p>Rajah melukis lengkung untuk <i>n</i> kecil: <i>n</i>² (merah) tidak lama kemudian meninggalkan yang lain. Jadual menunjukkan mengapa ia penting: pada sejuta item, carian binari memerlukan ${big.bin} siasatan dan isihan <i>n</i>² kira-kira ${fmt(big.pairs)} perbandingan. Pada sebilion langkah mudah sesaat, itu kira-kira 8 minit, berbanding sepecahan saat untuk <i>n</i> log <i>n</i>.</p>
      <p>Big-O biasanya bermaksud <b>kes terburuk</b>. Komputer yang lebih pantas mendarabkan kelajuan dengan satu pemalar; algoritma yang lebih baik mengubah lengkungnya.</p>`,
    cam: cam('grow', 0, 0.2, 30), lit: 'curves', look: {}, scene: 'grow',
    fig: "log n, n, n log n, n²",
  },
  {
    kicker: '7.6', title: "Mengira langkah", sub: "membaca Big-O daripada kod",
    body: `
      <p class="lede">Big-O bagi kod mudah boleh dibaca daripada gelungnya. Satu gelung ke atas <i>n</i> item ialah O(<i>n</i>). Gelung di dalam gelung, masing-masing ke atas item, ialah O(<i>n</i>²).</p>
      ${pre(T.pairs.code)}
      ${outPre(T.pairs)}
      <p>Ini mengira pasangan bagi <i>n</i> item: bagi setiap <code>i</code>, gelung dalam berjalan ke atas item selepasnya. Dengan <i>n</i> = 4 itu ialah 3 + 2 + 1 = ${pc}, sepadan dengan <i>n</i>(<i>n</i> − 1)/2 = ${pf}. Membandingkan setiap pasangan, seperti semakan pendua yang mudah, ialah O(<i>n</i>²).</p>
      <p>Berhati-hati dengan gelung tersembunyi: <code>x in a_list</code>, <code>a_list.index(x)</code> dan <code>a_list.remove(x)</code> masing-masing menggelung ke atas senarai, jadi meletakkan satu di dalam gelung menjadikannya O(<i>n</i>²). <code>x in a_set</code> dan carian kamus mengambil masa yang hampir sama pada sebarang saiz (Bab 5), jadi menukar senarai kepada set dahulu selalunya menyelesaikannya.</p>`,
    cam: cam('pairs', -0.4), lit: 'pairsF', look: {}, scene: 'pairs',
    fig: "Gelung di dalam gelung",
  },
  {
    kicker: '7.7', title: "Pengisihan dalam amalan", sub: "sorted, sort dan key",
    body: `
      <p class="lede">Dalam atur cara sebenar, gunakan isihan Python sendiri: <code>sorted(xs)</code> memulangkan senarai terisih yang baharu, dan <code>xs.sort()</code> mengisih di tempat. Ia ialah <b>Timsort</b>, campuran isihan gabung dan isihan sisip: O(<i>n</i> log <i>n</i>) paling teruk, dan pantas pada senarai yang sudah separa tersusun.</p>
      ${pre(T.practice.code)}
      ${outPre(T.practice)}
      <p><code>key=len</code> mengisih mengikut panjang setiap perkataan dan bukannya perkataan itu sendiri. <code>min</code> dan <code>max</code> juga menerima key.</p>
      ${pre(T.stable.code)}
      ${outPre(T.stable)}
      <p>Isihan Python bersifat <b>stabil</b>: item dengan key yang sama mengekalkan tertibnya. “pear” kekal di hadapan “kiwi” (kedua-duanya 4 huruf), dan (“b”, 2) di hadapan (“a”, 2). <code>lambda p: p[1]</code> ialah fungsi satu baris yang memberi item kedua setiap pasangan. <code>reverse=True</code> mengisih yang terbesar dahulu.</p>
      <p>Menulis sendiri isihan ialah cara untuk memahaminya; dalam amalan, isihan terbina dalam lebih pantas dan sudah diuji.</p>`,
    cam: cam('practice', -0.4), lit: 'practiceH', look: {}, scene: 'practice',
    fig: "Diisih mengikut panjang, secara stabil",
  },
];

const ba = s => M.binAt(M.U(s, 'binary'));
const sa = (s, k) => { const st = M.SORTS[k], a = M.seqAt(M.U(s, k), st.length); return { a, S: st[a.k] }; };
const sortPlate = (k, text) => ({ text, facts: s => { const { a, S } = sa(s, k); return [['step', a.k === 0 ? 'before' : a.k], ['list', list(S.xs)], ...(S.done ? [['blue', `indeks ${S.done[0]} hingga ${S.done[1] - 1}`]] : [])]; } });
const ga = s => M.growAt(M.U(s, 'grow'));
export const PLATES = {
  ...M.MEM.reduce((o, k) => ({ ...o, ...memPlates(k, T[k], M.U) }), {}),
  sorted: { text: `Senarai terisih yang dicari untuk ${M.TARGET}. Item di luar lo hingga hi telah disingkirkan (diturunkan); mid, item yang disiasat, berwarna merah.`, facts: s => [['lo', ba(s).P.lo], ['mid', `${ba(s).P.mid} (memegang ${ba(s).P.v})`], ['hi', ba(s).P.hi], ['probe', `${ba(s).i + 1} of ${M.PROBES.length}`]] },
  selectionBars: sortPlate('selection', "Senarai sebagai bar. Setiap pusingan menukar item terkecil yang tinggal ke tempat seterusnya (biru: akhir)."),
  insertionBars: sortPlate('insertion', "Senarai sebagai bar. Setiap pusingan menggelongsorkan item seterusnya ke kiri ke tempatnya dalam bahagian hadapan yang terisih (biru)."),
  mergeBars: sortPlate('merge', "Senarai sebagai bar. Setiap penggabungan menggabungkan dua bahagian terisih yang bersebelahan menjadi satu bahagian terisih (biru)."),
  curves: { text: "Langkah berbanding n untuk log₂ n, n, n log₂ n dan n². Untuk n kecil ia hampir sama; apabila n bertambah, n² menjauh.", facts: s => M.CURVES.map(C => [C.name, `${C.f(ga(s).n).toFixed(1)} pada n = ${ga(s).n.toFixed(1)}`]) },
  n: { text: "Satu saiz input n, dan langkah yang akan diambil oleh setiap algoritma padanya.", facts: s => M.CURVES.map(C => [C.what, C.f(ga(s).n).toFixed(1)]) },
};
