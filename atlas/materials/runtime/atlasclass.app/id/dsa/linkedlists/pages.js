// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every program and number comes from model.js (each listing there has a JS run of it).
import * as M from './model.js';
import { ST } from './world.js';

const esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const pre = (lines, note = () => '') => `<pre class="code">${lines.map((l, i) => esc(l) + (note(i) ? `   <span class="c"># ${esc(note(i))}</span>` : '')).join('\n')}</pre>`;
const C = s => `<code>${esc(String(s))}</code>`;
const cam = (target, dist, az = -6, el = 5) => ({ target, az, el, dist });
const list = a => `[${a.join(', ')}]`;
const arrow = a => a.join(' → ') + " → None";
const RING_DESC = M.RING_OPS.map(o => o === 'd' ? 'dequeue' : `enqueue ${o}`).join(', ');

export const PAGES = [
  {
    kicker: "Bab 2", title: "Senarai, tumpukan, dan antrean", sub: "larik, senarai berantai, dan dua disiplin",
    body: `
      <p class="lede">Sebuah <b>struktur data</b> adalah cara menata data di memori sehingga beberapa operasi menjadi murah. Dua penataan dasar untuk sebuah barisan adalah <b>larik</b>, satu blok yang bersambungan, dan <b>senarai berantai</b>, simpul-simpul terpisah yang masing-masing menunjuk ke simpul berikutnya.</p>
      <p>Gambar ini adalah senarai berantai, ${arrow(M.COVER_VALS)}. Untuk menyisipkan ${M.COVER_NEW} setelah ${M.COVER_VALS[M.COVER_AFTER]}, buat sebuah simpul, arahkan ke penerus ${M.COVER_VALS[M.COVER_AFTER]}, lalu arahkan ${M.COVER_VALS[M.COVER_AFTER]} ke simpul itu:</p>
      ${pre(M.SPLICE)}
      <p>Dua penunjuk berubah, sepanjang apa pun senarainya: <b>O(1)</b>. Urutan kedua penugasan itu penting: jika dibalik, prev.next sudah menunjuk ke simpul baru dan sisa senarai akan hilang.</p>
      <p>Bab ini membandingkan kedua penataan itu (2.1–2.3), lalu membangun dua barisan terbatas di atasnya: <b>tumpukan</b> (2.4) dan <b>antrean</b> (2.5), dan ditutup dengan cara memilih (2.6).</p>`,
    cam: cam([ST.cover - 0.5, -0.9, 0], 30), lit: 'cvNew', look: { p: 0 }, scene: 'cover',
    fig: "Menyisipkan sebuah simpul ke senarai berantai",
  },
  {
    kicker: '2.1', title: "Larik", sub: "satu blok: cepat diindeks, lambat disisipi",
    body: `
      <p class="lede">Sebuah <b>larik</b> menyimpan elemennya berdampingan dalam satu blok memori. Elemen i berada di alamat <b>basis + i × ukuran</b>, sehingga mencapai indeks mana pun hanya butuh satu perkalian dan satu penjumlahan: <b>akses acak O(1)</b>.</p>
      <p>Pada gambar, setiap nilai memakai ${M.ADDR.size} byte dan blok dimulai pada alamat hipotetis ${M.ADDR.base}, sehingga a[${M.ARR_AT}] berada di ${M.addr(M.ARR_AT)} dan a[${M.ARR.length - 1}] di ${M.addr(M.ARR.length - 1)}. Karena bersambungan, larik juga cepat dalam praktik: tetangganya berbagi cache line.</p>
      ${pre(M.INSERT)}
      <p>Harganya ada pada penyisipan. Untuk menaruh ${M.ARR_V} pada indeks ${M.ARR_AT}, setiap elemen dari sana sampai akhir bergeser satu slot ke kanan, yang terakhir lebih dulu agar tidak ada yang tertimpa: ${M.ARR_RUN.moves} perpindahan di sini, menghasilkan ${list(M.ARR_RUN.a)}. Menyisipkan pada indeks i dari n elemen memindahkan n − i di antaranya, sehingga menyisipkan atau menghapus di dekat depan adalah <b>Θ(n)</b>. Menambah di akhir tidak memindahkan apa pun.</p>
      <p>Ketika blok penuh, sebuah <b>larik dinamis</b> mengalokasikan blok dua kali lebih besar dan menyalin (1.7), yang menjaga append tetap O(1) teramortisasi.</p>`,
    cam: cam([ST.array, 0, 0], 26), lit: 'arBlock', look: { p: 1 }, scene: 'array',
    fig: "Menyisipkan ke dalam larik menggeser sisanya",
  },
  {
    kicker: '2.2', title: "Senarai berantai tunggal", sub: "simpul dan penunjuk next",
    body: `
      <p class="lede">Sebuah <b>senarai berantai tunggal</b> adalah rantai <b>simpul</b>. Setiap simpul menyimpan sebuah nilai dan penunjuk <b>next</b> ke simpul berikutnya; yang terakhir menunjuk ke None. Senarainya sendiri hanyalah sebuah penunjuk ke simpul pertama, yaitu <b>head</b>.</p>
      ${pre(M.FIND)}
      <p>Tidak ada aritmetika alamat: satu-satunya jalan ke simpul ke-k adalah mengikuti k penunjuk dari head. Mencari ${M.LL_FIND} di ${arrow(M.LL)} mengunjungi ${M.FIND_STEPS} simpul. Akses berdasarkan posisi, dan pencarian, adalah <b>Θ(n)</b> pada kasus terburuk.</p>
      ${pre(M.PUSH_FRONT)}
      <p>Yang dilakukan senarai berantai dengan baik adalah mengubah bentuk. Mendorong ${M.LL_PUSH} ke depan hanya membuat satu simpul dan memindahkan head: <b>O(1)</b>, tanpa ada yang bergeser. Menyisipkan setelah simpul yang sudah kamu pegang juga O(1), seperti pada halaman pertama bab ini. Setiap simpul memakan memori untuk penunjuknya, dan simpul yang tersebar di memori lebih lambat ditelusuri daripada blok larik.</p>`,
    cam: cam([ST.walk + 1.0, -1.2, 0], 38), lit: 'wkList', look: { p: 2 }, scene: 'walk',
    fig: "Menelusuri senarai berantai, lalu mendorong ke depan",
  },
  {
    kicker: '2.3', title: "Menghapus, dan senarai berantai ganda", sub: "simpul sebelumnyalah yang berubah",
    body: `
      <p class="lede">Untuk menghapus sebuah simpul dari senarai berantai tunggal, ubah penunjuk <b>next</b> milik simpul <b>sebelumnya</b> agar melewatinya.</p>
      ${pre(M.REMOVE)}
      <p>Menghapus ${M.DEL_V} dari ${arrow(M.DEL)}: prev berjalan sampai prev.next berisi ${M.DEL_V}, lalu prev.next = prev.next.next. Tidak ada lagi yang menunjuk ke simpul yang dihapus, dan garbage collector Python mengambil kembali memorinya. Menghapus head adalah kasus khusus: head yang baru adalah head.next.</p>
      <p>Dua penyempurnaan menghilangkan sebagian besar kasus khusus:</p>
      <p><b>Senarai berantai ganda.</b> Setiap simpul juga punya penunjuk <b>prev</b>. Dengan sebuah simpul, ia dapat melepas dirinya sendiri dalam O(1): node.prev.next = node.next dan node.next.prev = node.prev, tanpa menelusuri untuk mencari simpul sebelumnya. Penunjuk tail membuat penambahan di akhir juga O(1). collections.deque di Python dan LinkedList di Java adalah senarai berantai ganda.</p>
      <p><b>Sentinel.</b> Sebuah simpul tiruan sebelum simpul nyata pertama (dan, pada senarai berantai ganda, sesudah yang terakhir) berarti setiap simpul nyata memiliki tetangga di kedua sisinya, sehingga menyisipkan atau menghapus di ujung tidak memerlukan kode khusus.</p>`,
    cam: cam([ST.del + 0.2, -2.6, 0], 31), lit: 'dlList', look: { p: 3 }, scene: 'del',
    fig: "Melepas tautan sebuah simpul",
  },
  {
    kicker: '2.4', title: "Tumpukan", sub: "masuk terakhir, keluar pertama",
    body: `
      <p class="lede">Sebuah <b>tumpukan</b> hanya mengizinkan perubahan di satu ujung, yaitu <b>puncak</b>: <b>push</b> menambahkan elemen di sana dan <b>pop</b> mengeluarkan elemen yang paling baru didorong. Masuk terakhir, keluar pertama (<b>LIFO</b>). Keduanya O(1) pada larik dinamis (push dan pop di akhir) atau pada senarai berantai (di head).</p>
      ${pre(M.MATCH)}
      <p>Memeriksa tanda kurung adalah tugas klasik tumpukan: tanda buka harus ditutup oleh tanda tutup yang sesuai, yang paling baru lebih dulu. Untuk ${C(`"${M.BRACKETS}"`)}, setiap tanda buka di-push dan setiap tanda tutup mem-pop pasangannya; tumpukan tidak pernah lebih dalam dari ${M.BAL.maxDepth} dan berakhir kosong, sehingga seimbang. ${C(`"${M.BRACKETS_BAD}"`)} gagal: ${C(')')} datang ketika ${C('[')} berada di puncak.</p>
      <p>Tumpukan menjalankan setiap program: setiap pemanggilan fungsi mem-push sebuah <b>frame</b> yang memuat variabel lokalnya dan tempat kembali, dan pengembalian mem-pop-nya. <b>Tumpukan pemanggilan</b> (call stack) itulah sebabnya rekursi terurai dalam urutan terbalik. Riwayat undo dan pencarian mendalam (Bab 6) juga merupakan tumpukan.</p>`,
    cam: cam([ST.stack - 0.8, -1.8, 0], 32), lit: 'skStack', look: { p: 4 }, scene: 'stack',
    fig: "Sebuah tumpukan mencocokkan tanda kurung",
  },
  {
    kicker: '2.5', title: "Antrean", sub: "masuk pertama, keluar pertama, dalam ring buffer",
    body: `
      <p class="lede">Sebuah <b>antrean</b> menambah di belakang (<b>enqueue</b>) dan mengeluarkan dari depan (<b>dequeue</b>): masuk pertama, keluar pertama (<b>FIFO</b>), seperti barisan di loket.</p>
      <p>Pada larik biasa, men-dequeue dari indeks 0 akan menggeser semuanya ke kiri: Θ(n). Sebuah <b>ring buffer</b> (larik melingkar) sebaliknya menyimpan indeks <b>head</b> dan ukuran, dan membiarkan indeks berputar kembali dengan %:</p>
      ${pre(M.RING)}
      <p>Gambar menjalankan ${RING_DESC} pada kapasitas ${M.RING_CAP}. Nilai-nilai keluar menurut urutan masuknya, ${M.RING_RUN.out.join(', ')}, dan enqueue 6 berputar ke slot 0 sementara slot 4 dan 5 terpakai. Kedua operasi itu <b>O(1)</b>; ketika buffer penuh ia dapat berlipat dua, seperti larik dinamis.</p>
      <p>Senarai berantai dengan penunjuk head dan tail juga merupakan antrean O(1). Sebuah <b>deque</b> (antrean berujung dua) mengizinkan kedua operasi di kedua ujung. Antrean menjadwalkan pekerjaan cetak dan paket jaringan, dan menggerakkan pencarian melebar (Bab 6).</p>`,
    cam: cam([ST.ring + 0.2, -2.3, 0], 30), lit: 'rgBuf', look: { p: 5 }, scene: 'ring',
    fig: "Sebuah antrean dalam ring buffer",
  },
  {
    kicker: '2.6', title: "Memilih sebuah struktur", sub: "operasinya yang menentukan",
    body: `
      <p class="lede">Sebuah <b>tipe data abstrak</b> (ADT) menyatakan operasi apa yang ditawarkan sebuah struktur (senarai, tumpukan, antrean); sebuah <b>struktur data</b> menyatakan bagaimana operasi itu dilaksanakan. ADT yang sama dapat dibangun di atas kedua penataan, dan biayanya berbeda:</p>
      <table class="data"><tr><th>operasi</th><th>larik dinamis</th><th>senarai berantai</th></tr>
        <tr><td>ambil elemen ke-i</td><td>O(1)</td><td>O(i)</td></tr>
        <tr><td>cari sebuah nilai</td><td>O(n)</td><td>O(n)</td></tr>
        <tr><td>sisip atau hapus di depan</td><td>O(n)</td><td>O(1)</td></tr>
        <tr><td>sisip atau hapus di belakang</td><td>O(1) teramortisasi</td><td>O(1) dengan tail (hapus memerlukan senarai berantai ganda)</td></tr>
        <tr><td>sisip atau hapus di samping simpul yang kamu pegang</td><td>O(n)</td><td>O(1)</td></tr>
        <tr><td>memori per elemen</td><td>nilainya (ditambah kapasitas cadangan)</td><td>nilainya dan satu atau dua penunjuk</td></tr></table>
      <p>Gambar menyisipkan di depan 1 sampai ${M.PRE.length} pada masing-masing. Larik memindahkan 0, 1, 2, … elemen setiap kali, total ${M.preMoves(M.PRE.length)} (n(n − 1)/2 untuk n sisipan: kuadratik). Senarai berantai tidak memindahkan apa pun.</p>
      <p>Dalam praktik, larik dinamis lebih sering menang daripada yang disarankan tabel: elemennya berada berdekatan di memori, yang dihargai cache. Pilih senarai berantai ketika pekerjaannya sebagian besar menyisipkan pada posisi yang sudah diketahui.</p>`,
    cam: cam([ST.choose - 0.6, -0.4, 0], 28), lit: 'chList', look: { p: 6 }, scene: 'choose',
    fig: "Menyisipkan di depan: larik melawan senarai berantai",
  },
];
const nowFacts = key => s => M.at(s, key).cur.ro.split('\n').map((l, i) => [i ? '' : 'now', l]);
export const PLATES = {
  cvList: { text: "Sebuah senarai berantai tunggal: setiap simpul kertas menyimpan sebuah nilai; setiap panah adalah penunjuk next-nya. head (biru) menunjuk ke simpul pertama.", facts: nowFacts('cover') },
  cvNew: { text: `Simpul baru. Ia lebih dulu diarahkan ke penerusnya, lalu pendahulunya diarahkan ke simpul itu.`, facts: () => [['before', M.COVER_VALS.join(', ')], ['after', M.COVER_AFTER_LIST.join(', ')], ["penunjuk yang berubah", 2]] },
  arBlock: { text: `Sebuah larik: satu blok, elemen i di ${M.ADDR.base} + ${M.ADDR.size}·i. Menyisipkan menggeser setiap elemen sesudahnya ke kanan.`, facts: nowFacts('array') },
  arNew: { text: `${M.ARR_V}, ditulis ke dalam lubang setelah penggeseran membuatnya.`, facts: () => [['moves', M.ARR_RUN.moves], ['result', list(M.ARR_RUN.a)]] },
  wkList: { text: "cur (merah) mengikuti penunjuk next dari head; simpul yang sudah dilalui menggelap. Tidak ada jalan pintas ke tengah.", facts: nowFacts('walk') },
  wkNew: { text: "push_front: simpul baru menunjuk ke head lama, dan head berpindah ke simpul itu.", facts: () => [['cost', 'O(1)']] },
  dlList: { text: `prev berhenti di simpul sebelum ${M.DEL_V}; penunjuk next-nya dipindahkan melewatinya.`, facts: nowFacts('del') },
  skStr: { text: "String, dibaca satu karakter demi satu karakter (merah); karakter yang sudah dibaca menggelap.", facts: nowFacts('stack') },
  skStack: { text: "Tumpukan tanda buka yang belum cocok. Tanda tutup harus cocok dengan puncak, atau string itu tidak seimbang.", facts: () => [["kedalaman maks", M.BAL.maxDepth], [`"${M.BRACKETS}"`, M.BAL.ok ? 'balanced' : "tidak seimbang"], [`"${M.BRACKETS_BAD}"`, M.BAD.ok ? 'balanced' : "tidak seimbang"]] },
  rgBuf: { text: "Sebuah ring buffer: head adalah depan antrean, tail adalah slot kosong berikutnya; keduanya berputar dari slot terakhir ke 0.", facts: nowFacts('ring') },
  chArr: { text: "Menyisipkan di depan larik menggeser setiap elemen ke kanan setiap kali.", facts: () => [["perpindahan untuk 5 sisipan di depan", M.preMoves(M.PRE.length)]] },
  chList: { text: "Menyisipkan di depan senarai berantai menambah satu simpul dan satu penunjuk; tidak ada yang berpindah.", facts: () => [['moves', 0]] },
};
