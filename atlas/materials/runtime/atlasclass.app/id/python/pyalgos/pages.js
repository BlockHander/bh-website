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
    kicker: "Bab 7", title: "Pencarian, pengurutan, dan efisiensi", sub: "seberapa banyak kerja yang dilakukan sebuah program",
    body: `
      <p class="lede">Sebuah <b>algoritma</b> adalah metode langkah demi langkah untuk menyelesaikan masalah. Banyak algoritma menyelesaikan masalah yang sama, dan sebagian bekerja jauh lebih sedikit daripada yang lain. Pencarian paling sederhana memeriksa setiap item satu per satu: <b>pencarian linear</b>.</p>
      ${pre(T.linear.code)}
      ${outPre(T.linear)}
      <p>Pemanggilan pertama menemukan 9 di indeks ${linHit} setelah memeriksa tiga item; pemanggilan kedua memeriksa setiap item, tidak menemukan 5, dan mengembalikan ${linMiss}. Untuk list berisi <i>n</i> item, pencarian linear membutuhkan hingga <i>n</i> pengecekan: list digandakan, kasus terburuknya ikut berlipat dua.</p>
      ${pre(T.unsorted.code)}
      ${outPre(T.unsorted)}
      <p><code>in</code> dan <code>index</code> melakukan pencarian linear untukmu. Bab ini menanyakan bagaimana kerja bertambah seiring <i>n</i>, dan bagaimana mengurangi kerja itu.</p>`,
    cam: cam('linear', -0.4), lit: 'linearF', look: {}, scene: 'linear',
    fig: "Memeriksa setiap item satu per satu",
  },
  {
    kicker: '7.1', title: "Pencarian biner", sub: "membagi dua list terurut",
    body: `
      <p class="lede">Jika list sudah <b>terurut</b>, pencarian bisa melihat item tengah dan langsung menyingkirkan setengah list. Mengulang hal itu disebut <b>pencarian biner</b>.</p>
      ${pre(T.binary.code)}
      ${outPre(T.binary)}
      <p><code>lo</code> dan <code>hi</code> menandai bagian yang masih dicari. Item tengah, ${code(`nums[${M.PROBES[0].mid}]`)}, adalah ${M.PROBES[0].v}, kurang dari ${M.TARGET}, jadi ${M.TARGET} hanya bisa berada di sebelah kanannya: <code>lo</code> bergeser melewatinya. Pengecekan berikutnya, ${M.PROBES[1].v}, masih terlalu kecil. Pengecekan ketiga menemukan ${M.TARGET} di indeks ${M.FOUND}: ${M.PROBES.length} pengecekan untuk ${M.NUMS.length} item.</p>
      <p>Setiap pengecekan membagi dua rentang, jadi <i>n</i> item butuh paling banyak sekitar log₂ <i>n</i> pengecekan: ${G[1].bin} untuk ${fmt(G[1].n)} item, ${big.bin} untuk satu juta, padahal pencarian linear bisa butuh satu juta pengecekan. Harganya adalah menjaga list tetap terurut.</p>
      ${pre(T.bisect.code)}
      ${outPre(T.bisect)}
      <p>Modul <code>bisect</code> milik Python melakukannya untukmu: <code>bisect_left</code> memberi posisi sebuah nilai, atau posisi tempat nilai itu akan disisipkan (${bs[1]} untuk 13).</p>`,
    cam: cam('binary', -0.3, 0.4, 31), lit: 'sorted', look: {}, scene: 'binary',
    fig: "Separuh tersingkir di setiap pengecekan",
  },
  {
    kicker: '7.2', title: "Selection sort", sub: "cari yang terkecil, letakkan berikutnya",
    body: `
      <p class="lede"><b>Selection sort</b> mencari item terkecil dan menukarnya ke depan, lalu yang terkecil dari sisanya ke posisi kedua, dan seterusnya.</p>
      ${pre(T.selection.code)}
      ${outPre(T.selection)}
      <p>Figur menggambar setiap nilai sebagai batang. Setelah lintasan 1, yang terkecil, ${sel[1].xs[0]}, ada di depan; setelah setiap lintasan, satu batang lagi (biru) berada di tempat akhirnya, dan batang yang baru berpindah berwarna merah. Lintasan 2 tidak memindahkan apa pun, karena ${sel[2].xs[1]} memang sudah di posisi kedua.</p>
      <p>Lintasan 1 membandingkan ${sel[0].xs.length - 1} pasangan, lintasan 2 satu pasang lebih sedikit, dan seterusnya: <i>n</i>(<i>n</i> − 1)/2 perbandingan seluruhnya, apa pun urutannya. Untuk ${sel[0].xs.length} item itu adalah ${sel[0].xs.length * (sel[0].xs.length - 1) / 2}; untuk 1,000 item, ${fmt(G[2].pairs)}. Kerjanya bertambah sebanding dengan <i>n</i>².</p>`,
    cam: cam('selection', -0.3, 0.4, 31), lit: 'selectionBars', look: {}, scene: 'selection',
    fig: "Yang terkecil dari sisanya, di setiap lintasan",
  },
  {
    kicker: '7.3', title: "Insertion sort", sub: "geser setiap item ke tempatnya",
    body: `
      <p class="lede"><b>Insertion sort</b> menjaga bagian depan list tetap terurut. Setiap lintasan mengambil item berikutnya dan menggesernya ke kiri melewati item yang lebih besar, ke tempatnya di antara mereka.</p>
      ${pre(T.insertion.code)}
      ${outPre(T.insertion)}
      <p>Setelah lintasan <i>k</i>, <i>k</i> + 1 item pertama (biru) sudah berurutan di antara mereka sendiri, meski item yang datang kemudian masih bisa masuk di antaranya: lintasan 3 menggeser 1 sampai ke paling depan. Lintasan 2 tidak memindahkan apa pun, karena 8 sudah lebih besar daripada semua item sebelumnya.</p>
      <p>Pada list yang hampir terurut, setiap item hanya bergeser sedikit, sehingga insertion sort cepat, mendekati <i>n</i> langkah. Pada list yang terbalik, setiap item bergeser sampai ujung: sekitar <i>n</i>²/2 langkah, seperti selection sort.</p>`,
    cam: cam('insertion', -0.3, 0.4, 31), lit: 'insertionBars', look: {}, scene: 'insertion',
    fig: "Setiap item digeser ke tempatnya",
  },
  {
    kicker: '7.4', title: "Merge sort", sub: "bagi, urutkan, gabungkan",
    body: `
      <p class="lede"><b>Merge sort</b> bersifat rekursif (halaman 3.6): bagi list menjadi dua, urutkan tiap bagian, lalu <b>gabungkan</b> kedua bagian terurut itu dengan berulang kali mengambil item depan yang lebih kecil.</p>
      ${pre(T.merge.code)}
      ${outPre(T.merge)}
      <p>Bagian dengan kurang dari 2 item sudah terurut: itulah kasus dasar. Figur menunjukkan setiap penggabungan saat pemanggilan kembali: pertama pasangan (<code>xs[0:2]</code>, <code>xs[2:4]</code>), lalu separuh kiri <code>xs[0:4]</code>, lalu separuh kanan, lalu seluruh list. Bagian yang baru digabung berwarna biru.</p>
      <p>Membagi dua ${mer[0].xs.length} item sampai ke item tunggal butuh log₂ ${mer[0].xs.length} = 3 tingkat, dan penggabungan di setiap tingkat bersama-sama menyentuh semua <i>n</i> item. Jadi merge sort butuh sekitar <i>n</i> log₂ <i>n</i> langkah: untuk satu juta item, sekitar 20 juta, dibandingkan setengah triliun untuk selection sort.</p>`,
    cam: cam('merge', -0.3, 0.3, 31), lit: 'mergeBars', look: {}, scene: 'merge',
    fig: "Bagian terurut, digabungkan",
  },
  {
    kicker: '7.5', title: "Big-O", sub: "bagaimana kerja bertambah seiring n",
    body: `
      <p class="lede"><b>Notasi Big-O</b> menggambarkan bagaimana langkah sebuah algoritma bertambah seiring masukannya membesar, dengan mengabaikan faktor konstan: pencarian linear adalah O(<i>n</i>), pencarian biner O(log <i>n</i>), selection sort O(<i>n</i>²), merge sort O(<i>n</i> log <i>n</i>).</p>
      ${pre(T.steps.code)}
      ${outPre(T.steps)}
      ${tbl(['n', "pencarian linear", "pencarian biner", "n(n − 1)/2"], G.map(g => [fmt(g.n), fmt(g.lin), g.bin, fmt(g.pairs)]))}
      <p>Figur menggambar kurva untuk <i>n</i> kecil: <i>n</i>² (merah) segera meninggalkan yang lain. Tabel menunjukkan mengapa ini penting: pada satu juta item, pencarian biner butuh ${big.bin} pengecekan dan pengurutan <i>n</i>² sekitar ${fmt(big.pairs)} perbandingan. Pada satu miliar langkah sederhana per detik, itu sekitar 8 menit, dibandingkan sepersekian detik untuk <i>n</i> log <i>n</i>.</p>
      <p>Big-O biasanya berarti <b>kasus terburuk</b>. Komputer yang lebih cepat mengalikan kecepatan dengan sebuah konstanta; algoritma yang lebih baik mengubah kurvanya.</p>`,
    cam: cam('grow', 0, 0.2, 30), lit: 'curves', look: {}, scene: 'grow',
    fig: "log n, n, n log n, n²",
  },
  {
    kicker: '7.6', title: "Menghitung langkah", sub: "membaca Big-O dari kode",
    body: `
      <p class="lede">Big-O dari kode sederhana bisa dibaca dari perulangannya. Satu perulangan atas <i>n</i> item adalah O(<i>n</i>). Perulangan di dalam perulangan, masing-masing atas item-item itu, adalah O(<i>n</i>²).</p>
      ${pre(T.pairs.code)}
      ${outPre(T.pairs)}
      <p>Ini menghitung pasangan dari <i>n</i> item: untuk setiap <code>i</code>, perulangan dalam berjalan atas item-item setelahnya. Dengan <i>n</i> = 4 itu 3 + 2 + 1 = ${pc}, sesuai dengan <i>n</i>(<i>n</i> − 1)/2 = ${pf}. Membandingkan setiap pasangan, seperti pengecekan duplikat sederhana, adalah O(<i>n</i>²).</p>
      <p>Waspadai perulangan tersembunyi: <code>x in a_list</code>, <code>a_list.index(x)</code> dan <code>a_list.remove(x)</code> masing-masing mengulang seluruh list, sehingga menaruhnya di dalam perulangan menghasilkan O(<i>n</i>²). <code>x in a_set</code> dan pencarian dictionary membutuhkan waktu yang kurang lebih sama pada ukuran berapa pun (Bab 5), jadi mengubah list menjadi set lebih dulu sering menyelesaikannya.</p>`,
    cam: cam('pairs', -0.4), lit: 'pairsF', look: {}, scene: 'pairs',
    fig: "Perulangan di dalam perulangan",
  },
  {
    kicker: '7.7', title: "Pengurutan dalam praktik", sub: "sorted, sort, dan key",
    body: `
      <p class="lede">Dalam program sungguhan, gunakan pengurutan bawaan Python: <code>sorted(xs)</code> mengembalikan list terurut yang baru, dan <code>xs.sort()</code> mengurutkan di tempat. Itu adalah <b>Timsort</b>, perpaduan merge sort dan insertion sort: O(<i>n</i> log <i>n</i>) pada kasus terburuk, dan cepat pada list yang sudah sebagian berurutan.</p>
      ${pre(T.practice.code)}
      ${outPre(T.practice)}
      <p><code>key=len</code> mengurutkan berdasarkan panjang setiap kata, bukan kata itu sendiri. <code>min</code> dan <code>max</code> juga menerima key.</p>
      ${pre(T.stable.code)}
      ${outPre(T.stable)}
      <p>Pengurutan Python bersifat <b>stabil</b>: item dengan key sama tetap pada urutannya. “pear” tetap di depan “kiwi” (keduanya 4 huruf), dan (“b”, 2) di depan (“a”, 2). <code>lambda p: p[1]</code> adalah fungsi satu baris yang memberikan item kedua dari setiap pasangan. <code>reverse=True</code> mengurutkan dari yang terbesar.</p>
      <p>Menulis sendiri pengurutannya adalah cara untuk memahaminya; dalam praktik, yang bawaan lebih cepat dan sudah teruji.</p>`,
    cam: cam('practice', -0.4), lit: 'practiceH', look: {}, scene: 'practice',
    fig: "Diurutkan berdasarkan panjang, secara stabil",
  },
];

const ba = s => M.binAt(M.U(s, 'binary'));
const sa = (s, k) => { const st = M.SORTS[k], a = M.seqAt(M.U(s, k), st.length); return { a, S: st[a.k] }; };
const sortPlate = (k, text) => ({ text, facts: s => { const { a, S } = sa(s, k); return [['step', a.k === 0 ? 'before' : a.k], ['list', list(S.xs)], ...(S.done ? [['blue', `indeks ${S.done[0]} sampai ${S.done[1] - 1}`]] : [])]; } });
const ga = s => M.growAt(M.U(s, 'grow'));
export const PLATES = {
  ...M.MEM.reduce((o, k) => ({ ...o, ...memPlates(k, T[k], M.U) }), {}),
  sorted: { text: `List terurut yang sedang dicari untuk ${M.TARGET}. Item di luar lo sampai hi sudah disingkirkan (diturunkan); mid, item yang dicek, berwarna merah.`, facts: s => [['lo', ba(s).P.lo], ['mid', `${ba(s).P.mid} (berisi ${ba(s).P.v})`], ['hi', ba(s).P.hi], ['probe', `${ba(s).i + 1} of ${M.PROBES.length}`]] },
  selectionBars: sortPlate('selection', "List sebagai batang. Setiap lintasan menukar item sisa terkecil ke tempat berikutnya (biru: final)."),
  insertionBars: sortPlate('insertion', "List sebagai batang. Setiap lintasan menggeser item berikutnya ke kiri ke tempatnya di antara bagian depan yang terurut (biru)."),
  mergeBars: sortPlate('merge', "List sebagai batang. Setiap penggabungan menyatukan dua bagian terurut yang bersebelahan menjadi satu bagian terurut (biru)."),
  curves: { text: "Langkah terhadap n untuk log₂ n, n, n log₂ n dan n². Untuk n kecil, nilainya berdekatan; saat n bertambah, n² menjauh.", facts: s => M.CURVES.map(C => [C.name, `${C.f(ga(s).n).toFixed(1)} pada n = ${ga(s).n.toFixed(1)}`]) },
  n: { text: "Satu ukuran masukan n, dan langkah yang akan ditempuh setiap algoritma pada ukuran itu.", facts: s => M.CURVES.map(C => [C.what, C.f(ga(s).n).toFixed(1)]) },
};
