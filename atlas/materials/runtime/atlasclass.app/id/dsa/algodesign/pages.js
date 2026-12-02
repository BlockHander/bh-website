// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every program and number comes from model.js (each listing there has a JS run of it).
import * as M from './model.js';
import { ST } from './world.js';

const esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const pre = lines => `<pre class="code">${lines.map(esc).join('\n')}</pre>`;
const cam = (target, dist, az = -6, el = 5) => ({ target, az, el, dist });
const n0 = x => x.toLocaleString('en-US');
const BIG = 1000000, PB = M.power(1, BIG);
const iv = ([s, e]) => `${s}–${e}`;
const lead = (x, d = 1) => { const e = Math.floor(Math.log10(x)); return `${(x / 10 ** e).toFixed(d)} × 10<sup>${e}</sup>`; };

export const PAGES = [
  {
    kicker: "Bab 7", title: "Perancangan algoritma", sub: "bagi dan taklukkan, greedy, pemrograman dinamis",
    body: `
      <p class="lede">Bab-bab sebelumnya mengenalkan algoritma satu masalah demi satu masalah. Sebagian besar berasal dari segelintir <b>strategi perancangan</b>, dan menguasai strategi itulah yang membuatmu bisa menciptakan algoritma untuk masalah yang belum dipecahkan siapa pun.</p>
      <p><b>Bagi dan taklukkan</b> memecah masalah menjadi salinan-salinan yang lebih kecil dari dirinya sendiri (merge sort, pencarian biner). Algoritma <b>greedy</b> mengambil pilihan yang tampak terbaik saat ini dan tidak pernah menariknya kembali (Dijkstra, Kruskal). <b>Pemrograman dinamis</b> menyelesaikan setiap submasalah yang lebih kecil sekali saja, menyimpan jawabannya dalam sebuah tabel, dan menyusun jawaban besar dari jawaban-jawaban itu.</p>
      <p>Gambar mengisi tabel pemrograman dinamis baris demi baris: panjang barisan huruf terpanjang yang muncul, secara berurutan, di ${M.LX} maupun ${M.LY}. Jawabannya, ${M.LC.str}, dibaca kembali dari tabel.</p>
      <p>Bab ini membahas bagi dan taklukkan (7.1), algoritma greedy dan kegagalannya (7.2–7.3), pemrograman dinamis (7.4–7.6), dan ditutup dengan masalah-masalah yang belum ada strategi yang menyelesaikannya dengan cepat (7.7).</p>`,
    cam: cam([ST.cover, -0.1, 0], 30), lit: 'cvTab', look: { p: 0 }, scene: 'cover',
    fig: "Sebuah tabel pemrograman dinamis",
  },
  {
    kicker: '7.1', title: "Bagi dan taklukkan", sub: "pecah, selesaikan bagian-bagiannya, gabungkan",
    body: `
      <p class="lede"><b>Bagi dan taklukkan</b> punya tiga langkah: <b>bagi</b> masalah menjadi instans yang lebih kecil, <b>taklukkan</b> secara rekursif, lalu <b>gabungkan</b> jawabannya. Merge sort (5.2) dan pencarian biner (1.1) adalah contoh klasiknya.</p>
      <p>Menghitung x<sup>n</sup> dengan mengalikan n salinan membutuhkan n − 1 perkalian. Tetapi x<sup>n</sup> = (x<sup>n/2</sup>)² bila n genap, dan x · (x<sup>(n−1)/2</sup>)² bila n ganjil, sehingga satu jawaban berukuran setengah, yang dikuadratkan, sudah cukup:</p>
      ${pre(M.POWER)}
      <p>Gambar menghitung ${M.PX}<sup>${M.PN}</sup>: pemanggilan turun ${M.PW.calls.map(c => c.n).join(', ')}, lalu jawaban naik kembali, dikuadratkan setiap kali. ${M.PW.mults} perkalian, bukan ${M.PN - 1}; untuk n = ${n0(BIG)}, ${PB.mults} bukan ${n0(BIG - 1)}.</p>
      <p>Biayanya T(n) = T(n/2) + O(1), yang diselesaikan teorema master (1.6) menjadi <b>Θ(log n)</b>. Beginilah enkripsi (RSA) memangkatkan bilangan yang panjangnya ratusan digit menjadi pangkat yang sangat besar. Gagasan yang sama membuat perkalian lebih cepat daripada aritmetika sekolah: <b>Karatsuba</b> mengalikan dua bilangan n digit dengan tiga perkalian berukuran setengah, bukan empat, Θ(n<sup>log₂ 3</sup>) ≈ Θ(n<sup>1.585</sup>), dan <b>Strassen</b> mengalikan matriks dalam Θ(n<sup>2.807</sup>).</p>`,
    cam: cam([ST.power, -2.4, 0], 33), lit: 'pwVals', look: { p: 1 }, scene: 'power',
    fig: "Perpangkatan dengan pengkuadratan berulang",
  },
  {
    kicker: '7.2', title: "Algoritma greedy", sub: "pilihan terbaik saat ini, tak pernah dibatalkan",
    body: `
      <p class="lede">Algoritma <b>greedy</b> membangun jawaban satu pilihan demi satu pilihan, selalu mengambil yang tampak terbaik saat ini. Algoritma ini cepat dan sederhana, dan untuk beberapa masalah terbukti optimal.</p>
      <p><b>Penjadwalan interval:</b> satu ruangan dan ${M.IVS.length} permintaan rapat, masing-masing dengan waktu mulai dan selesai. Jadwalkan sebanyak mungkin. Aturan yang berhasil: <b>ambil rapat yang selesai paling awal</b>, buang semua yang bertumpang tindih dengannya, ulangi.</p>
      ${pre(M.GREEDY)}
      <p>Gambar menjadwalkan ${M.SCH.chosen.map(iv).join(', ')}: ${M.SCH.chosen.length} rapat, jumlah terbanyak yang mungkin. Mengapa? Ambil sembarang jadwal terbaik. Rapat pertamanya selesai tidak lebih awal daripada pilihan greedy, sehingga menukarnya dengan pilihan greedy tetap valid dan sama panjangnya; ulangi untuk setiap rapat (sebuah <b>argumen pertukaran</b>).</p>
      <p>Aturan lain yang tampak sama baiknya ternyata salah. <b>Yang terpendek dahulu</b> gagal pada 0–5, 4–6, 5–10: ia mengambil 4–6, yang menghalangi kedua rapat lainnya, padahal 0–5 dan 5–10 muat. <b>Mulai paling awal</b> gagal ketika satu rapat panjang dimulai lebih dulu. Pengurutan mendominasi biayanya: <b>O(n log n)</b>. Dijkstra (6.5), Kruskal (6.7), dan pengkodean Huffman juga greedy.</p>`,
    cam: cam([ST.greedy, -2.6, 0], 46), lit: 'grIv', look: { p: 2 }, scene: 'greedy',
    fig: "Penjadwalan interval, yang selesai paling awal dahulu",
  },
  {
    kicker: '7.3', title: "Ketika greedy gagal", sub: "memberi kembalian, dan tabel yang tidak",
    body: `
      <p class="lede">Buat ${M.AMT} sen dengan koin sesedikit mungkin, dari koin bernilai ${M.COINS.join(', ')}. Greedy mengambil koin terbesar yang muat: ${M.GC.join(' + ')}, ${M.GC.length} koin. Tetapi ${M.MC.used.join(' + ')} hanya memakai ${M.MC.used.length}. Pilihan pertama itu salah, dan greedy tidak pernah menarik kembali pilihannya.</p>
      <p>(Dengan koin AS, 1, 5, 10, dan 25, greedy kebetulan optimal; dengan koin ini tidak.)</p>
      <p>Perbaikannya adalah mempertimbangkan setiap koin pertama. Jika koin c ada dalam jawaban terbaik untuk a, sisanya adalah jawaban terbaik untuk a − c, sehingga</p>
      <p class="eq">best[a] = 1 + min untuk koin c ≤ a dari best[a − c]</p>
      ${pre(M.COIN_DP)}
      <p>Gambar mengisi best[0] … best[${M.AMT}] = ${M.MC.best.join(', ')}, masing-masing dari sel yang sudah terisi (biru), lalu berjalan mundur dari ${M.AMT} untuk membaca koin-koinnya. Biaya: <b>O(jumlah × banyak koin)</b>.</p>
      <p>Inilah <b>pemrograman dinamis</b>. Teknik ini berlaku ketika masalah memiliki <b>substruktur optimal</b> (jawaban terbaik dibangun dari jawaban terbaik untuk submasalah) dan <b>submasalah yang tumpang tindih</b> (submasalah yang sama muncul berulang kali, sehingga menyimpannya sangat menguntungkan).</p>`,
    cam: cam([ST.coins, -1.0, 0], 32), lit: 'coBest', look: { p: 3 }, scene: 'coins',
    fig: "Memberi kembalian: greedy, lalu sebuah tabel",
  },
  {
    kicker: '7.4', title: "Submasalah yang tumpang tindih", sub: "ingat jawaban, jangan hitung ulang",
    body: `
      <p class="lede">Bilangan Fibonacci 0, 1, 1, 2, 3, 5, 8, … masing-masing menjumlahkan dua bilangan sebelumnya. Definisinya langsung menjadi fungsi rekursif:</p>
      ${pre(M.FIB)}
      <p>Fungsi ini benar tetapi tak ada harapan. Gambar menggambar setiap pemanggilan yang dilakukan fib(${M.FN}): ${M.FT.nodes.length} pemanggilan, dan yang gelap mengulang pekerjaan yang sudah dilakukan. Banyak pemanggilannya 2F(n + 1) − 1, tumbuh seperti 1.618<sup>n</sup>: fib(40) = ${n0(M.fibVal(40))} membutuhkan ${n0(M.naiveCalls(40))} pemanggilan.</p>
      ${pre(M.FIB_MEMO)}
      <p><b>Memoisasi</b> menyimpan setiap jawaban saat pertama kali dihitung. Sekarang fib(${M.FN}) hanya melakukan ${M.FT.memo.size} pemanggilan (${M.FT.hits.size} dijawab langsung dari cache) dan fib(40) melakukan ${M.memoCalls(40)}: <b>Θ(n)</b>, dari yang tadinya eksponensial.</p>
      <p>Memoisasi bekerja <b>top-down</b>: rekursi seperti sebelumnya, tetapi cari dulu di cache. <b>Tabulasi</b> bekerja <b>bottom-up</b>: isi tabel dari kasus terkecil (7.3, 7.5), tanpa rekursi. Keduanya menghitung setiap submasalah sekali saja; itulah pemrograman dinamis.</p>`,
    cam: cam([ST.fib, 0, 0], 26), lit: 'fbTree', look: { p: 4 }, scene: 'fib',
    fig: "Setiap pemanggilan fib(5), lalu dengan cache",
  },
  {
    kicker: '7.5', title: "Sebuah tabel submasalah", sub: "subsekuens persekutuan terpanjang",
    body: `
      <p class="lede">Sebuah <b>subsekuens</b> mempertahankan sebagian huruf sebuah string secara berurutan, tidak harus bersebelahan. <b>Subsekuens persekutuan terpanjang</b> (LCS) dari dua string mengukur seberapa mirip keduanya: ini inti dari alat diff dan penjajaran urutan DNA.</p>
      <p>Misalkan L[i][j] adalah panjang LCS dari i huruf pertama x dan j huruf pertama y. Jika huruf terakhirnya cocok, keduanya memperpanjang LCS dari bagian sebelumnya; jika tidak, salah satunya tidak dipakai:</p>
      ${pre(M.LCS)}
      <p>Gambar mengisi tabel ${M.LX.length} × ${M.LY.length} untuk ${M.LX} dan ${M.LY}, satu sel pada satu waktu. Setiap sel membaca sel-sel yang menjadi dasarnya (biru), yang selalu berada di atas atau di kirinya, sehingga pengisian baris demi baris berhasil. L[${M.LX.length}][${M.LY.length}] = ${M.LC.len}.</p>
      <p>Berjalan mundur dari sudut (secara diagonal bila cocok, jika tidak ke tetangga yang lebih besar) menghasilkan satu LCS: <b>${M.LC.str}</b>. Mencoba setiap subsekuens berarti 2<sup>${M.LX.length}</sup> untuk x saja; tabelnya <b>Θ(mn)</b> dalam waktu dan ruang.</p>`,
    cam: cam([ST.lcs, -3.3, 0], 44), lit: 'lcTab', look: { p: 5 }, scene: 'lcs',
    fig: "Mengisi tabel LCS",
  },
  {
    kicker: '7.6', title: "Masalah knapsack", sub: "ambil atau lewati",
    body: `
      <p class="lede">Sebuah tas memuat ${M.CAP} kg. Setiap barang punya bobot dan nilai, dan masing-masing hanya bisa diambil utuh atau tidak sama sekali (<b>knapsack 0/1</b>). Barang mana yang memberi nilai terbesar?</p>
      <p>Greedy berdasarkan nilai per kg mengambil ${M.KG.out.join(' and ')} (${M.KG.w} kg, $${M.KG.v}). Yang terbaik adalah ${M.KS.take.join(' and ')}: ${M.ITEMS.filter(i => M.KS.take.includes(i[0])).reduce((s, i) => s + i[1], 0)} kg, <b>$${M.KS.best}</b>.</p>
      <p>Pemrograman dinamis memutuskan barang demi barang. K[i][c] adalah nilai terbaik dari i barang pertama pada kapasitas c: lewati barang i, K[i − 1][c], atau ambil, K[i − 1][c − w] + v.</p>
      ${pre(M.KNAP)}
      <p>Gambar mengisi tabel ${M.ITEMS.length + 1} × ${M.CAP + 1}, lalu berjalan mundur: jika sebuah sel berbeda dari sel di atasnya, barangnya diambil. Biayanya <b>Θ(n · W)</b> untuk n barang dan kapasitas W, dibandingkan dengan 2<sup>n</sup> himpunan bagian yang harus dicoba dengan brute force.</p>
      <p>Θ(nW) tampak polinomial, tetapi W adalah sebuah bilangan, yang hanya ditulis dengan sekitar log₂ W digit: kapasitas satu miliar membuat tabelnya selebar satu miliar kolom. Algoritma seperti ini disebut <b>pseudo-polinomial</b>, dan belum ada algoritma yang benar-benar polinomial untuk knapsack.</p>`,
    cam: cam([ST.knap - 0.8, -2.0, 0], 34), lit: 'ksTab', look: { p: 6 }, scene: 'knap',
    fig: "Tabel knapsack 0/1",
  },
  {
    kicker: '7.7', title: "P dan NP", sub: "mudah diperiksa, sulit diselesaikan?",
    body: `
      <p class="lede">Setiap algoritma dalam buku ini berjalan dalam <b>waktu polinomial</b>, O(n<sup>k</sup>) untuk suatu k tetap. Masalah-masalah yang memiliki algoritma seperti itu membentuk kelas <b>P</b>. Beberapa masalah menolak semua upaya.</p>
      <p><b>Pewarnaan-3:</b> warnai simpul-simpul sebuah graf dengan tiga warna sehingga tidak ada sisi yang menghubungkan dua simpul berwarna sama. Belum ada yang tahu cara cepat untuk menemukannya. Mencoba semua pewarnaan berarti 3<sup>n</sup>: ${n0(M.tries(M.NV))} untuk ${M.NV} simpul ini, sekitar ${lead(M.tries(100))} untuk 100.</p>
      <p>Tetapi sebuah pewarnaan yang diusulkan mudah <b>diperiksa</b>: lihat setiap sisi sekali. Gambar memeriksa semua ${M.CE.length} sisi.</p>
      ${pre(M.VERIFY)}
      <p>Masalah yang jawabannya dapat diperiksa dalam waktu polinomial membentuk kelas <b>NP</b>. Setiap masalah di P ada di NP. Masalah <b>NP-lengkap</b> adalah yang tersulit di NP: algoritma cepat untuk salah satunya akan memberikan algoritma cepat untuk semuanya. Stephen Cook membuktikan yang pertama pada 1971 (satisfiabilitas Boolean), dan Richard Karp menunjukkan 21 lainnya pada 1972, termasuk pewarnaan graf; versi keputusan dari knapsack dan salesman keliling (traveling salesman) juga NP-lengkap.</p>
      <p>Apakah <b>P = NP</b>, yaitu apakah setiap masalah yang mudah diperiksa juga mudah diselesaikan, adalah pertanyaan terbuka terbesar dalam ilmu komputer, dengan Hadiah Milenium Clay senilai $1,000,000. Kebanyakan orang percaya P ≠ NP. Dalam praktik, masalah NP-lengkap diatasi dengan algoritma eksponensial yang cepat pada masukan yang umum, dengan aproksimasi, atau dengan heuristik.</p>`,
    cam: cam([ST.pnp, -2.4, 0], 28), lit: 'npGraph', look: { p: 7 }, scene: 'pnp',
    fig: "Memeriksa pewarnaan-3",
  },
];

const nowFacts = key => s => M.at(s, key).cur.ro.split('\n').map((l, i) => [i ? '' : 'now', l]);
export const PLATES = {
  cvTab: { text: `Tabel LCS untuk ${M.LX} dan ${M.LY}. Sel biru adalah kecocokan; jawabannya adalah sel kanan bawah.`, facts: () => [['length', M.LC.len], ["satu LCS", M.LC.str]] },
  pwCalls: { text: "Setiap pemanggilan meminta pangkat dengan n dibagi dua (dibulatkan ke bawah).", facts: () => M.PW.calls.map(c => [`power(${M.PX}, ${c.n})`, n0(c.val)]) },
  pwVals: { text: "Jawaban dalam perjalanan naik: dikuadratkan, dikali x sekali lagi bila n ganjil.", facts: nowFacts('power') },
  grIv: { text: "Permintaan rapat pada garis waktu, diurutkan menurut waktu selesai. Biru dijadwalkan; gelap bertumpang tindih dengan yang dijadwalkan. Garis merah adalah saat ruangan kosong berikutnya.", facts: nowFacts('greedy') },
  coBest: { text: "best[a]: koin paling sedikit yang membentuk a. Setiap sel membaca sel-sel satu koin ke belakang (biru).", facts: () => M.MC.best.map((b, a) => [`best[${a}]`, b]) },
  coGreedy: { text: "Kembalian greedy: selalu koin terbesar yang muat.", facts: () => [['greedy', `${M.GC.join(' + ')}: ${M.GC.length} koin`], ['best', `${M.MC.used.join(' + ')}: ${M.MC.used.length} koin`]] },
  fbTree: { text: "Setiap pemanggilan yang dilakukan fib(5), tiap cakram berlabel k untuk fib(k). Gelap: pekerjaan yang sudah dilakukan di tempat lain pada pohon.", facts: () => [['calls', M.FT.nodes.length], ["dengan cache", M.FT.memo.size], ['fib(5)', M.fibVal(M.FN)]] },
  lcTab: { text: "L[i][j]: panjang LCS dari i huruf pertama (ke bawah) dan j huruf pertama (ke samping).", facts: nowFacts('lcs') },
  ksTab: { text: "K[i][c]: nilai terbaik dengan i barang pertama pada kapasitas c.", facts: nowFacts('knap') },
  npGraph: { text: "Sebuah pewarnaan-3 yang diusulkan (merah, biru, gelap). Memeriksanya cukup satu kali lihat per sisi.", facts: () => [['vertices', M.NV], ["sisi diperiksa", M.CE.length], ["pewarnaan yang harus dicoba", n0(M.tries(M.NV))], ["yang valid", M.colorings(M.CV, M.CE)]] },
};
