// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every program and number comes from model.js (each listing there has a JS run of it).
import * as M from './model.js';
import { ST } from './world.js';

const esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const pre = (lines, note = () => '') => `<pre class="code">${lines.map((l, i) => esc(l) + (note(i) ? `   <span class="c"># ${esc(note(i))}</span>` : '')).join('\n')}</pre>`;
const C = s => `<code>${esc(String(s))}</code>`;
const cam = (target, dist, az = -6, el = 5) => ({ target, az, el, dist });
const list = a => `[${a.join(', ')}]`;
const tw = n => (n - 1) * M.DX;

export const PAGES = [
  {
    kicker: "Bab 4", title: "Pohon dan heap", sub: "hierarki yang menjaga data tetap berurutan",
    body: `
      <p class="lede">Sebuah <b>pohon pencarian biner</b> menjaga kunci tetap berurutan sehingga pencarian mirip pencarian biner: pada setiap simpul, kunci yang dicari ada di sini, atau lebih kecil (ke kiri), atau lebih besar (ke kanan).</p>
      ${pre(M.SEARCH)}
      <p>Gambar memuat ${list(M.KEYS)}. Mencari ${M.FIND_K} membandingkannya dengan ${M.FIND.path.join(', ')}: ${M.FIND.path.length} perbandingan dalam pohon berisi ${M.KEYS.length} kunci. Biaya sebuah pencarian adalah panjang satu jalur dari akar ke daun, yaitu <b>tinggi</b> pohon, bukan ukurannya.</p>
      <p>Berbeda dari tabel hash, pohon pencarian juga menjawab pertanyaan tentang urutan: kunci terkecil, kunci berikutnya setelah x, semua kunci di antara a dan b.</p>
      <p>Bab ini membahas kosakata pohon (4.1) dan penelusurannya (4.2), pohon pencarian biner (4.3–4.4), menjaganya tetap seimbang (4.5), dan pohon lain untuk tugas lain, yaitu <b>heap</b> di balik antrean prioritas (4.6–4.7).</p>`,
    cam: cam([ST.cover, -1.9, 0], 29), lit: 'tvTree', look: { p: 0 }, scene: 'cover',
    fig: "Mencari dalam pohon pencarian biner",
  },
  {
    kicker: '4.1', title: "Pepohonan", sub: "akar, anak, daun, kedalaman, dan tinggi",
    body: `
      <p class="lede">Sebuah <b>pohon</b> adalah himpunan <b>simpul</b> yang dihubungkan oleh sisi, dengan satu simpul, yaitu <b>akar</b>, di puncak, dan tepat satu jalur dari akar ke setiap simpul. Dalam <b>pohon biner</b>, setiap simpul memiliki paling banyak dua <b>anak</b>, kiri dan kanan.</p>
      <p>Simpul tanpa anak adalah <b>daun</b>: pada gambar, ${M.LEAVES.join(', ')}. <b>Kedalaman</b> sebuah simpul adalah banyaknya sisi dari akar ke simpul itu (akar berkedalaman 0); <b>tinggi</b> pohon adalah kedalaman terbesar, di sini ${M.H}. Sebuah simpul beserta keturunannya membentuk sebuah <b>subpohon</b>.</p>
      <p>Kedalaman d memuat paling banyak 2<sup>d</sup> simpul, sehingga pohon biner setinggi h memiliki paling banyak 2<sup>h+1</sup> − 1 simpul, dan pohon biner dengan n simpul memiliki tinggi paling sedikit ⌊log₂ n⌋. Untuk ${M.N_NODES} kunci ini minimum itu adalah ${M.minHeight(M.N_NODES)}; pohon ini mencapai ${M.H}. Pada ekstrem yang lain, sebuah pohon bisa berupa satu jalur, tinggi n − 1.</p>
      <p>Pohon memodelkan setiap hierarki: folder pada disk, HTML sebuah halaman web, ekspresi seperti (2 + 3) × 4, bagan organisasi perusahaan. Dalam kode, sebuah simpul adalah objek dengan sebuah kunci dan dua penunjuk anak, persis seperti simpul senarai berantai yang punya satu.</p>`,
    cam: cam([ST.terms + 0.3, 0.4, 0], 34), lit: 'tmTree', look: { p: 1 }, scene: 'terms',
    fig: "Kedalaman demi kedalaman, lalu daunnya",
  },
  {
    kicker: '4.2', title: "Penelusuran", sub: "mengunjungi setiap simpul sekali",
    body: `
      <p class="lede">Sebuah <b>penelusuran</b> mengunjungi setiap simpul pohon sekali. Ketiga urutan depth-first hanya berbeda dalam kapan sebuah simpul dikunjungi dibandingkan dengan subpohonnya:</p>
      <table class="data"><tr><th>urutan</th><th>aturan</th><th>pada pohon di gambar</th></tr>
        <tr><td>preorder</td><td>simpul, kiri, kanan</td><td>${M.ORDERS.pre.join(' ')}</td></tr>
        <tr><td>in-order</td><td>kiri, simpul, kanan</td><td>${M.ORDERS.in.join(' ')}</td></tr>
        <tr><td>postorder</td><td>kiri, kanan, simpul</td><td>${M.ORDERS.post.join(' ')}</td></tr>
        <tr><td>level order</td><td>kedalaman 0, lalu 1, lalu 2 …</td><td>${M.ORDERS.level.join(' ')}</td></tr></table>
      ${pre(M.INORDER)}
      <p>Gambar menjalankan penelusuran in-order. Pada pohon pencarian biner, ia mendaftar kunci dalam <b>urutan terurut</b>: semua yang berada di kiri sebuah simpul lebih kecil dan dikunjungi lebih dulu. Setiap simpul dikunjungi sekali dan setiap pemanggilan mengerjakan kerja konstan selain dua pemanggilan rekursifnya, sehingga setiap penelusuran adalah <b>Θ(n)</b>.</p>
      <p>Preorder menyalin sebuah pohon (induk sebelum anak-anaknya); postorder menghapusnya atau mengevaluasi pohon ekspresi (anak-anak sebelum induk). Level order memakai antrean, bukan rekursi: ia adalah pencarian melebar (Bab 6) pada sebuah pohon.</p>`,
    cam: cam([ST.trav + 2.2, 0.6, 0], 36), lit: 'trOut', look: { p: 2 }, scene: 'trav',
    fig: "Penelusuran in-order, simpul demi simpul",
  },
  {
    kicker: '4.3', title: "Pohon pencarian biner", sub: "cari dan sisip dalam O(h)",
    body: `
      <p class="lede">Sebuah <b>pohon pencarian biner</b> (BST) adalah pohon biner yang, untuk setiap simpul, setiap kunci di subpohon kirinya lebih kecil dan setiap kunci di subpohon kanannya lebih besar. (Kunci yang sama masuk ke satu sisi yang tetap, atau tidak diizinkan.)</p>
      ${pre(M.INSERT)}
      <p>Penyisipan menjalankan pencarian, dan menaruh kunci baru di tempat pencarian keluar dari pohon, sebagai daun. Gambar menyisipkan ${M.INS_KEYS.join(', ')} dalam urutan itu. Yang terakhir, ${M.INS_KEYS.at(-1)}, dibandingkan dengan ${M.INS_PATHS.at(-1).slice(0, -1).join(', ')} dan menjadi anak kiri ${M.INS_PATHS.at(-1).at(-2)}.</p>
      <p>Cari, sisip, minimum (terus ke kiri), maksimum (terus ke kanan), dan suksesor semuanya mengikuti satu jalur ke bawah, sehingga masing-masing berbiaya <b>O(h)</b> untuk pohon setinggi h. Pohon ini memiliki tinggi ${M.height(M.INS_TREE)}.</p>
      <p>Bentuknya bergantung pada urutan penyisipan. Kunci yang sama yang disisipkan dalam urutan berbeda menghasilkan pohon yang berbeda, dan jika disisipkan dalam urutan terurut menghasilkan satu jalur tunggal (4.5).</p>`,
    cam: cam([ST.insert, -1.9, 0], 29), lit: 'inTree', look: { p: 3 }, scene: 'insert',
    fig: "Membangun BST, satu sisipan pada satu waktu",
  },
  {
    kicker: '4.4', title: "Menghapus dari BST", sub: "tiga kasus",
    body: `
      <p class="lede">Menghapus sebuah kunci harus menyisakan BST yang valid. Ada tiga kasus, menurut banyaknya anak simpul itu:</p>
      <p><b>Tanpa anak</b> (sebuah daun): hapus saja. <b>Satu anak</b>: anak itu menggantikan tempat simpul di bawah induknya.</p>
      <p><b>Dua anak</b>: ganti kunci simpul dengan <b>suksesornya</b>, kunci terkecil di subpohon kanannya, yang ditemukan dengan sekali ke kanan lalu sejauh mungkin ke kiri. Suksesor tidak punya anak kiri, sehingga menghapusnya dari tempat lamanya adalah salah satu kasus yang mudah.</p>
      <p>Gambar menghapus ${M.DEL_K}, akarnya, dari ${list(M.DEL_KEYS)}. Suksesornya adalah ${M.DEL.succ}. ${M.DEL.succ} naik ke akar, dan anak kanan ${M.DEL.succ} menempati tempat lama ${M.DEL.succ} sebagai anak kiri ${M.DEL.succParent}. Penelusuran in-order tetap menghasilkan urutan terurut: ${M.inorder(M.DEL.T).join(', ')}.</p>
      <p>Predesesor (kunci terbesar di subpohon kiri) bekerja sama baiknya. Setiap kasus mengerjakan kerja O(h): satu jalur ke bawah untuk menemukan simpul, dan satu untuk menemukan suksesornya.</p>`,
    cam: cam([ST.del, -0.8, 0], 27), lit: 'dlTree', look: { p: 4 }, scene: 'del',
    fig: "Menghapus simpul dengan dua anak",
  },
  {
    kicker: '4.5', title: "Pohon seimbang", sub: "menjaga tinggi tetap logaritmik",
    body: `
      <p class="lede">Sebuah BST hanya secepat ia pendek. Sisipkan ${M.SORTED.join(', ')} dalam urutan terurut dan setiap kunci pergi ke kanan: pohon menjadi satu jalur setinggi ${M.height(M.CHAIN)}, dan pencarian Θ(n), sebuah senarai berantai. Jika disisipkan sebagai 4, 2, 6, 1, 3, 5, 7, kunci yang sama menghasilkan tinggi ${M.height(M.BALANCED)}.</p>
      <p>Sebuah BST <b>menyeimbangkan diri</b> memperbaiki bentuknya setelah setiap sisip dan hapus, menjamin tinggi <b>O(log n)</b>, sehingga setiap operasi O(log n) pada kasus terburuk. Alatnya adalah <b>rotasi</b>, yang mengubah sepasang induk–anak sambil mempertahankan urutan in-order:</p>
      ${pre(M.ROTATE)}
      <p>Gambar menyisipkan ${M.ROT_KEYS.join(', ')}, membentuk sebuah jalur; satu rotasi kiri pada 10 mengangkat 20 ke akar dengan 10 dan 30 sebagai anaknya. Tinggi turun dari 2 menjadi 1, dan in-order tetap 10, 20, 30.</p>
      <p><b>Pohon AVL</b> menjaga tinggi kedua subpohon setiap simpul berselisih paling banyak 1; tingginya paling banyak sekitar 1.44 log₂(n + 2). <b>Pohon merah-hitam</b> mewarnai simpul dan menjaga setiap jalur akar-ke-daun dalam faktor 2 dari yang lain: tinggi paling banyak 2 log₂(n + 1). Untuk satu juta kunci, batas-batas itu adalah ${Math.floor(M.avlBound(1e6))} dan ${Math.floor(M.rbBound(1e6))} tingkat. TreeMap di Java dan std::map di C++ adalah pohon merah-hitam. <b>B-tree</b>, dengan banyak kunci per simpul, menjaga basis data dan sistem berkas tetap dangkal di disk.</p>`,
    cam: cam([ST.balance + 0.6, 0.4, 0], 22), lit: 'blTree', look: { p: 5 }, scene: 'balance',
    fig: "Rotasi kiri memulihkan keseimbangan",
  },
  {
    kicker: '4.6', title: "Heap biner", sub: "pohon lengkap yang disimpan dalam larik",
    body: `
      <p class="lede">Sebuah <b>min-heap</b> adalah pohon biner dengan dua sifat. <b>Bentuk:</b> ia lengkap, setiap tingkat penuh kecuali mungkin yang terakhir, yang terisi dari kiri. <b>Urutan:</b> setiap induk kurang dari atau sama dengan anak-anaknya, sehingga minimum berada di akar. (Sebuah max-heap membalik urutannya.)</p>
      <p>Kelengkapan memungkinkan heap hidup dalam larik biasa tanpa penunjuk: akar pada indeks 0, dan anak-anak indeks i pada <b>2i + 1</b> dan <b>2i + 2</b>, induknya pada <b>(i − 1) // 2</b>. Gambar menunjukkan heap ${list(M.HEAP)} dengan kedua cara.</p>
      ${pre(M.PUSH_CODE)}
      <p>Untuk <b>push</b>, tambahkan nilai baru di akhir (tempat kosong berikutnya pada tingkat paling bawah), lalu <b>naikkan</b> (sift up): tukar dengan induknya selama induknya lebih besar. Mem-push ${M.HEAP_PUSH} membutuhkan ${M.PUSHED.swaps.length} pertukaran, sampai ke akar, menghasilkan ${list(M.PUSHED.a)}.</p>
      <p>Pohon lengkap dengan n simpul memiliki tinggi ⌊log₂ n⌋, sehingga push adalah <b>O(log n)</b>. Heap tidak terurut, hanya berurutan sepanjang setiap jalur: 9 berada di atas 12 dan 10, tetapi lebih besar daripada 3 dan 4 di cabang lain.</p>`,
    cam: cam([ST.heap, -0.2, 0], 26), lit: 'hpArr', look: { p: 6 }, scene: 'heap',
    fig: "Mem-push ke dalam heap: sift up",
  },
  {
    kicker: '4.7', title: "Antrean prioritas", sub: "pop minimum, sift down",
    body: `
      <p class="lede">Sebuah <b>antrean prioritas</b> menyimpan item dengan prioritas dan selalu menyerahkan yang paling mendesak lebih dulu: push, dan pop minimum. Heap biner melakukan keduanya dalam O(log n), dan mengintip minimum dalam O(1).</p>
      ${pre(M.POP_CODE)}
      <p>Untuk <b>pop</b>, ambil akar, pindahkan elemen terakhir ke tempatnya, lalu <b>turunkan</b> (sift down): tukar dengan anak yang lebih kecil selama anak itu lebih kecil. Dari ${list(M.PUSHED.a)}, pop mengembalikan ${M.POPPED.top}; ${M.PUSHED.a.at(-1)} pindah ke akar dan tenggelam ${M.POPPED.swaps.length} tingkat, menyisakan ${list(M.POPPED.a)}.</p>
      <p><b>Heapify.</b> Membangun heap dari n nilai dengan n push berbiaya O(n log n), tetapi menurunkan setiap simpul non-daun dari yang terakhir mundur sampai akar hanya berbiaya <b>O(n)</b>: kebanyakan simpul berada di dekat dasar dan hanya tenggelam satu atau dua tingkat. ${list(M.HEAPIFY_IN)} menjadi ${list(M.HEAPIFIED.a)} dalam ${M.HEAPIFIED.swaps} pertukaran.</p>
      <p>Antrean prioritas menjadwalkan proses, menggabungkan berkas terurut, dan menjalankan algoritma Dijkstra dan Prim (Bab 6). Modul heapq di Python persis min-heap berbasis larik ini. Mem-pop setiap elemen secara bergantian mengurutkannya: <b>heapsort</b> (Bab 5).</p>`,
    cam: cam([ST.pq, -0.2, 0], 26), lit: 'pqTree', look: { p: 7 }, scene: 'pq',
    fig: "Mem-pop minimum: sift down",
  },
];

const nowFacts = key => s => M.at(s, key).cur.ro.split('\n').map((l, i) => [i ? '' : 'now', l]);
export const PLATES = {
  tvTree: { text: `Sebuah BST berisi ${M.KEYS.length} kunci. Sebuah pencarian mengikuti satu jalur (merah) dari akar.`, facts: () => [["cari", M.FIND_K], ['path', M.FIND.path.join(' → ')], ['height', M.H]] },
  tmTree: { text: "Simpul pada setiap kedalaman (merah), lalu daun (biru), yang tidak punya anak.", facts: () => [['nodes', M.N_NODES], ['height', M.H], ['leaves', M.LEAVES.length], ["tinggi minimum yang mungkin", M.minHeight(M.N_NODES)]] },
  trTree: { text: "In-order: semua yang di kiri sebuah simpul, lalu simpul itu, lalu semua yang di kanannya.", facts: nowFacts('trav') },
  trOut: { text: "Kunci menurut urutan dikunjungi: terurut, karena pohonnya adalah BST.", facts: () => [['in-order', M.ORDERS.in.join(' ')], ['preorder', M.ORDERS.pre.join(' ')], ['postorder', M.ORDERS.post.join(' ')]] },
  inTree: { text: "Setiap kunci baru (biru) mengikuti jalur pencarian (merah) dan menjadi daun di tempat ia keluar dari pohon.", facts: nowFacts('insert') },
  dlTree: { text: `${M.DEL_K} memiliki dua anak, sehingga suksesornya ${M.DEL.succ} menggantikan tempatnya.`, facts: nowFacts('del') },
  blTree: { text: "Rotasi kiri: anak kanan naik, akar lama menjadi anak kirinya, dan urutan in-order terjaga.", facts: nowFacts('balance') },
  hpTree: { text: "Heap sebagai pohon: setiap induk ≤ anak-anaknya. Kunci baru naik (sift up) sampai induknya lebih kecil.", facts: nowFacts('heap') },
  hpArr: { text: "Heap yang sama sebagai larik, tingkat demi tingkat. Induk dari i: (i − 1) // 2.", facts: () => [['before', list(M.HEAP)], ["setelah push", list(M.PUSHED.a)]] },
  pqTree: { text: "Pop: akar keluar, elemen terakhir menggantikannya dan turun melewati anak-anaknya yang lebih kecil.", facts: nowFacts('pq') },
  pqArr: { text: "Larik setelah pop.", facts: () => [['popped', M.POPPED.top], ['after', list(M.POPPED.a)]] },
};
