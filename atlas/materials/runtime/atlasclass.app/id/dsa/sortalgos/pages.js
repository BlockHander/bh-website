// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every program and number comes from model.js (each listing there has a JS run of it).
import * as M from './model.js';
import { ST } from './world.js';

const esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const pre = (lines, note = () => '') => `<pre class="code">${lines.map((l, i) => esc(l) + (note(i) ? `   <span class="c"># ${esc(note(i))}</span>` : '')).join('\n')}</pre>`;
const C = s => `<code>${esc(String(s))}</code>`;
const cam = (target, dist, az = -6, el = 5) => ({ target, az, el, dist });
const list = a => `[${a.join(', ')}]`;
const R = Object.fromEntries(M.RACE.map(r => [r.k, r]));

export const PAGES = [
  {
    kicker: "Bab 5", title: "Pengurutan", sub: "mengurutkan n item",
    body: `
      <p class="lede"><b>Pengurutan</b> menyusun sebuah barisan menurut urutan. Ini masalah yang paling banyak dipelajari dalam komputasi, karena begitu banyak hal lain menjadi mudah setelah data terurut: pencarian biner, mencari duplikat, median, menggabungkan dua daftar.</p>
      <p>Gambar ini adalah inti dari <b>quicksort</b>: satu <b>partisi</b>. Elemen terakhir, ${M.PART.at(-1)}, adalah <b>pivot</b>. Satu kali lintasan dengan dua indeks memindahkan setiap elemen yang lebih kecil darinya ke bagian kiri (biru), lalu menjatuhkan pivot di antara kedua bagian:</p>
      ${pre(M.PARTITION)}
      <p>${list(M.PART)} menjadi ${list(M.PART_RUN.a)} setelah ${M.PART_RUN.cmp} perbandingan. Pivot kini berada di indeks ${M.PART_RUN.at}, tempat akhirnya, dan kedua sisi tidak perlu lagi saling memeriksa.</p>
      <p>Bab ini mengurutkan dengan perbandingan, lewat insertion sort (5.1), merge sort (5.2), quicksort (5.3–5.4), dan heapsort (5.5); membuktikan tidak ada pengurutan berbasis perbandingan yang bisa mengalahkan n log n (5.6); lalu mengalahkannya dengan tidak membandingkan (5.7), dan membandingkan semuanya (5.8).</p>`,
    cam: cam([ST.cover, -1.7, 0], 28), lit: 'cvArr', look: { p: 0 }, scene: 'cover',
    fig: "Satu partisi di sekitar sebuah pivot",
  },
  {
    kicker: '5.1', title: "Insertion sort", sub: "sederhana, stabil, dan kuadratik",
    body: `
      <p class="lede"><b>Insertion sort</b> menumbuhkan bagian terurut di sebelah kiri. Setiap langkah mengambil elemen berikutnya, yaitu <b>key</b>, dan menggeser elemen terurut yang lebih besar satu tempat ke kanan sampai tempat untuk key terbuka.</p>
      ${pre(M.INSERTION)}
      <p>Mengurutkan ${list(M.INS)} membutuhkan ${M.INS_RUN.cmp} perbandingan dan ${M.INS_RUN.shifts} pergeseran. Setiap pergeseran memperbaiki satu <b>inversi</b>, yaitu pasangan yang urutannya terbalik, dan daftar ini memiliki tepat ${M.INS_INV} di antaranya.</p>
      <p>Daftar dengan urutan terbalik memiliki n(n − 1)/2 inversi, sehingga kasus terburuknya <b>Θ(n²)</b>; daftar acak rata-rata memiliki sekitar n²/4, tetap Θ(n²). Daftar yang sudah terurut tidak punya inversi: Θ(n). Insertion sort cepat pada masukan kecil atau hampir terurut, itulah sebabnya pengurutan di pustaka memakainya untuk deret pendek.</p>
      <p>Ia mengurutkan <b>di tempat</b> (memori tambahan O(1)) dan <b>stabil</b>: kunci yang sama mempertahankan urutan awalnya, karena sebuah key hanya melewati yang benar-benar lebih besar. Stabilitas penting ketika mengurutkan rekaman berdasarkan satu bidang demi satu bidang, misalnya berdasarkan nama lalu nilai.</p>`,
    cam: cam([ST.insertion + 0.6, -0.6, 0], 22), lit: 'isArr', look: { p: 1 }, scene: 'insertion',
    fig: "Insertion sort, key demi key",
  },
  {
    kicker: '5.2', title: "Merge sort", sub: "bagi, urutkan, gabungkan",
    body: `
      <p class="lede"><b>Merge sort</b> membagi daftar menjadi dua, mengurutkan setiap bagian secara rekursif, lalu <b>menggabungkan</b> kedua bagian terurut itu. Daftar berisi satu elemen sudah terurut.</p>
      ${pre(M.MERGE)}
      <p>Penggabungan hanya membutuhkan dua elemen terdepan: ambil yang lebih kecil, majukan sisi itu, ulangi. Menggabungkan ${list(M.ML)} dengan ${list(M.MR)} menghasilkan ${list(M.MERGED.out)} dalam ${M.MERGED.cmp} perbandingan; tidak pernah lebih dari n − 1, karena setiap perbandingan mengeluarkan satu elemen. Memakai ≤ (ambil dari kiri saat sama) membuat merge sort <b>stabil</b>.</p>
      <p>Pohon rekursi (1.5) memiliki log₂ n tingkat yang masing-masing mengerjakan n kerja: <b>Θ(n log n) pada setiap kasus</b>, terbaik, terburuk, dan rata-rata. Harganya adalah memori: menggabungkan ke dalam daftar baru membutuhkan ruang tambahan <b>Θ(n)</b>.</p>
      <p>Merge sort juga pengurutan alami untuk senarai berantai dan untuk data yang terlalu besar bagi memori (<b>pengurutan eksternal</b>): ia hanya membaca setiap deret dari depan ke belakang. Pengurutan di Python (Timsort) dan pengurutan Java untuk objek adalah merge sort yang memanfaatkan deret yang sudah berurutan.</p>`,
    cam: cam([ST.merge - 0.6, -1.6, 0], 28), lit: 'mgOut', look: { p: 2 }, scene: 'merge',
    fig: "Menggabungkan dua bagian terurut",
  },
  {
    kicker: '5.3', title: "Quicksort", sub: "partisi, lalu rekursi",
    body: `
      <p class="lede"><b>Quicksort</b> mempartisi di sekitar sebuah pivot, yang menaruh pivot di tempat akhirnya, lalu mengurutkan kedua sisi secara rekursif. Tidak perlu penggabungan: ketika kedua sisi terurut, seluruhnya pun terurut.</p>
      ${pre(M.QUICK)}
      <p>Gambar mengurutkan ${list(M.QS)}: setiap partisi (satu per satu, rentangnya disebutkan) menetapkan satu pivot dengan warna biru, dan rentang satu elemen sudah selesai. Seluruh pengurutan membutuhkan ${M.QS_RUN.cmp} perbandingan.</p>
      <p>Ketika pivot membagi kira-kira dua sama besar, rekursinya sedalam log₂ n tingkat dengan sekitar n perbandingan per tingkat: <b>Θ(n log n)</b>. Pada masukan acak itu adalah kasus yang diharapkan: sekitar 2n ln n ≈ 1.39 n log₂ n perbandingan.</p>
      <p>Quicksort mengurutkan di tempat (hanya tumpukan rekursi, O(log n) ketika pembagiannya seimbang), dan perulangan dalamnya adalah pemindaian yang rapat, sehingga dalam praktik ia biasanya pengurutan berbasis perbandingan tercepat. Ia <b>tidak stabil</b>: pertukarannya membawa elemen melewati yang sama. Pengurutan Java untuk tipe primitif adalah quicksort (dengan dua pivot).</p>`,
    cam: cam([ST.quick + 0.1, -0.6, 0], 26), lit: 'qsArr', look: { p: 3 }, scene: 'quick',
    fig: "Quicksort, partisi demi partisi",
  },
  {
    kicker: '5.4', title: "Kasus terburuk quicksort", sub: "pivot yang buruk, dan yang acak",
    body: `
      <p class="lede">Quicksort hanya sebaik pivotnya. Jika pivot selalu elemen terbesar (atau terkecil), satu sisi mendapat n − 1 elemen dan sisi lain tidak ada.</p>
      <p>Mengambil elemen terakhir sebagai pivot melakukan persis itu pada <b>masukan yang sudah terurut</b>. Pada ${list(M.SORTED)}, setiap partisi hanya mengeluarkan pivotnya: ${M.WORST_N - 1} + ${M.WORST_N - 2} + … + 1 = ${M.WORST.cmp} perbandingan, n(n − 1)/2, dibandingkan ${M.TYPICAL.cmp} untuk ${list(M.QS)} yang diacak. Rekursinya sedalam n − 1 tingkat.</p>
      <p>Pada n = ${M.BIG_N.toLocaleString('en-US')}: masukan terurut berbiaya ${M.BIG_SORTED.cmp.toLocaleString('en-US')} perbandingan dan rekursi sedalam ${M.BIG_SORTED.depth} (cukup untuk menabrak batas rekursi bawaan Python sebesar 1,000), sedangkan masukan yang diacak berbiaya ${M.BIG_SHUF.cmp.toLocaleString('en-US')}.</p>
      <p>Perbaikannya memilih pivot sehingga tidak ada masukan tetap yang buruk: <b>pivot acak</b> (Θ(n log n) yang diharapkan pada <b>setiap</b> masukan; kasus terburuk butuh nasib buruk, bukan data buruk), atau <b>median dari tiga</b> (pertama, tengah, terakhir). Merekursi sisi yang lebih kecil lebih dulu menjaga tumpukan tetap O(log n). <b>Introsort</b> (implementasi umum std::sort di C++) beralih ke heapsort jika rekursi terlalu dalam, menjamin O(n log n).</p>`,
    cam: cam([ST.worst - 1.0, 0, 0], 28), lit: 'wsArr', look: { p: 4 }, scene: 'worst',
    fig: "Quicksort pada masukan terurut",
  },
  {
    kicker: '5.5', title: "Heapsort", sub: "sebuah heap, dikosongkan dari puncak",
    body: `
      <p class="lede"><b>Heapsort</b> mengubah larik menjadi <b>max-heap</b> (4.6) di tempat, lalu berulang kali menukar maksimum di akar ke ujung larik, mengecilkan heap satu elemen, dan menurunkan akar baru (sift down).</p>
      ${pre(M.HEAPSORT)}
      <p>Gambar mengurutkan ${list(M.HS)}. Membangun heap adalah O(n) (4.7). Setiap n − 1 pengambilan menurunkan paling banyak log₂ n tingkat, sehingga heapsort adalah <b>Θ(n log n) pada kasus terburuk</b>, mengurutkan <b>di tempat</b> dengan memori tambahan O(1), dan tidak membutuhkan rekursi. Di sini ia melakukan ${M.HS_RUN.cmp} perbandingan.</p>
      <p>Ia memiliki jaminan merge sort tanpa memori tambahan, dan dipakai di tempat jaminan itu penting (cadangan introsort, sistem tertanam). Dalam praktik ia lebih lambat daripada quicksort, karena sift melompat antara bagian larik yang berjauhan, yang ditangani cache dengan buruk. Ia tidak stabil.</p>`,
    cam: cam([ST.heapsort, -0.8, 0], 27), lit: 'hsArr', look: { p: 5 }, scene: 'heapsort',
    fig: "Heapsort: bangun, lalu ambil",
  },
  {
    kicker: '5.6', title: "Batas bawah", sub: "mengapa pengurutan berbasis perbandingan butuh n log n",
    body: `
      <p class="lede">Dapatkah pengurutan yang hanya membandingkan elemen mengalahkan n log n? Tidak. Setiap pengurutan berbasis perbandingan, pada masukan berukuran n, dapat digambar sebagai <b>pohon keputusan</b>: setiap simpul dalam adalah sebuah perbandingan, setiap cabang sebuah jawaban, setiap daun sebuah urutan.</p>
      <p>Gambar ini adalah pohon keputusan untuk tiga elemen a, b, c. Untuk a = ${M.DT_IN.a}, b = ${M.DT_IN.b}, c = ${M.DT_IN.c}, jawabannya menuntun ke daun c &lt; a &lt; b setelah ${M.DT.out.length} perbandingan. Menjalankan pengurutan pada sebuah masukan berarti mengikuti satu jalur akar-ke-daun, sehingga jumlah perbandingan pada kasus terburuk adalah tinggi pohon.</p>
      <p>Pengurutan yang benar harus mampu mengeluarkan setiap dari n! urutan, sehingga pohonnya memiliki paling sedikit n! daun. Pohon biner setinggi h memiliki paling banyak 2<sup>h</sup> daun, sehingga</p>
      <p class="eq">2<sup>h</sup> ≥ n!   maka   h ≥ log₂(n!) = Ω(n log n)</p>
      <p>karena separuh faktor yang lebih besar dalam n! masing-masing paling sedikit n/2, n! ≥ (n/2)<sup>n/2</sup>.</p>
      <table class="data"><tr><th>n</th><th>⌈log₂ n!⌉: perbandingan yang dibutuhkan</th><th>n log₂ n</th></tr>${M.LB_N.map(n => `<tr><td>${n.toLocaleString('en-US')}</td><td>${Math.ceil(M.log2fact(n)).toLocaleString('en-US')}</td><td>${Math.round(n * Math.log2(n)).toLocaleString('en-US')}</td></tr>`).join('')}</table>
      <p>Jadi merge sort dan heapsort <b>optimal secara asimtotik</b> di antara pengurutan berbasis perbandingan. Batas itu tidak mengatakan apa pun tentang pengurutan yang melihat ke dalam kunci.</p>`,
    cam: cam([ST.bound + 0.4, -0.2, 0], 22), lit: 'dtTree', look: { p: 6 }, scene: 'bound',
    fig: "Pohon keputusan untuk tiga elemen",
  },
  {
    kicker: '5.7', title: "Mengurutkan tanpa membandingkan", sub: "counting sort dan radix sort",
    body: `
      <p class="lede">Jika kuncinya bilangan bulat kecil, sebuah pengurutan dapat memakainya sebagai indeks alih-alih membandingkannya, dan mengalahkan n log n.</p>
      ${pre(M.COUNTING)}
      <p><b>Counting sort</b> menghitung berapa kali setiap nilai 0 … k − 1 muncul, lalu menuliskannya secara berurutan: <b>Θ(n + k)</b>. Ia linear ketika k adalah O(n), dan tak berguna ketika k sangat besar (bilangan bulat 32-bit membutuhkan 2³² penghitung). Versi yang menempatkan seluruh rekaman dengan total berjalan bersifat stabil.</p>
      ${pre(M.RADIX_CODE)}
      <p><b>Radix sort</b> mengurutkan satu digit pada satu waktu, <b>dimulai dari yang paling tidak signifikan</b>, dengan pengurutan stabil untuk setiap digit. Gambar mengurutkan ${list(M.RADIX)}: menurut satuan menjadi ${list(M.RADIX_RUN[0].a)}, menurut puluhan ${list(M.RADIX_RUN[1].a)}, menurut ratusan ${list(M.RADIX_RUN[2].a)}. Setiap lintasan mempertahankan urutan lintasan sebelumnya di antara digit yang sama, itulah sebabnya lintasan-lintasan itu bersama-sama menghasilkan pengurutan penuh.</p>
      <p>Dengan d digit berbasis b, radix sort berbiaya <b>Θ(d(n + b))</b>: linear dalam n untuk kunci berpanjang tetap. Ia mengurutkan bilangan bulat, string berpanjang tetap, dan tanggal; ia tidak dapat mengurutkan menurut perbandingan sembarang.</p>`,
    cam: cam([ST.radix, -0.3, 0], 27), lit: 'rxBk', look: { p: 7 }, scene: 'radix',
    fig: "Radix sort, digit demi digit",
  },
  {
    kicker: '5.8', title: "Memilih sebuah pengurutan", sub: "setiap algoritma pada masukan yang sama",
    body: `
      <p class="lede">Gambar mengurutkan ${M.RACE_N} nilai teracak yang sama dengan setiap algoritma di bab ini, menghitung perbandingan: insertion sort ${R.ins.cmp}, merge sort ${R.mrg.cmp}, quicksort ${R.qck.cmp}, heapsort ${R.hp.cmp}. Quicksort pada nilai yang sama yang sudah terurut: ${R.qsw.cmp}. Sebagai acuan, n log₂ n = ${M.RACE_NLOGN} dan batas bawah ⌈log₂ ${M.RACE_N}!⌉ = ${M.RACE_LB}.</p>
      <table class="data"><tr><th>pengurutan</th><th>terbaik</th><th>rata-rata</th><th>terburuk</th><th>memori tambahan</th><th>stabil</th></tr>
        <tr><td>insertion</td><td>Θ(n)</td><td>Θ(n²)</td><td>Θ(n²)</td><td>O(1)</td><td>ya</td></tr>
        <tr><td>merge</td><td>Θ(n log n)</td><td>Θ(n log n)</td><td>Θ(n log n)</td><td>Θ(n)</td><td>ya</td></tr>
        <tr><td>quick</td><td>Θ(n log n)</td><td>Θ(n log n)</td><td>Θ(n²)</td><td>O(log n) tumpukan</td><td>tidak</td></tr>
        <tr><td>heap</td><td>Θ(n log n)</td><td>Θ(n log n)</td><td>Θ(n log n)</td><td>O(1)</td><td>tidak</td></tr>
        <tr><td>counting / radix</td><td colspan="3">Θ(n + k) / Θ(d(n + b))</td><td>Θ(n + k)</td><td>ya</td></tr></table>
      <p>Perbandingan bukan keseluruhan biaya (pemindahan pada quicksort murah dan ramah cache), tetapi bentuknya benar: pengurutan kuadratik kalah telak ketika n membesar. Dalam praktik, pakailah pengurutan bawaan bahasa; ketahui jaminan apa yang diberikannya (sorted di Python stabil dan O(n log n)), dan gunakan pengurutan waktu-linear hanya ketika kuncinya bilangan bulat kecil.</p>`,
    cam: cam([ST.race - 1.6, -0.8, 0], 29), lit: 'rcBars', look: { p: 8 }, scene: 'race',
    fig: "Perbandingan, setiap pengurutan, satu masukan",
  },
];

const nowFacts = key => s => M.at(s, key).cur.ro.split('\n').map((l, i) => [i ? '' : 'now', l]);
export const PLATES = {
  cvArr: { text: "Partisi Lomuto: i (biru) menandai ujung bagian yang lebih kecil, j (merah) memindai. Elemen yang lebih kecil ditukar ke i.", facts: nowFacts('cover') },
  isArr: { text: "Insertion sort: key (merah) terangkat keluar, elemen terurut yang lebih besar bergeser ke kanan, dan key jatuh ke lubangnya.", facts: () => [['comparisons', M.INS_RUN.cmp], ['shifts', M.INS_RUN.shifts], ['inversions', M.INS_INV]] },
  mgIn: { text: "Dua bagian terurut. i dan j menunjuk elemen terdepannya; hanya kedua elemen itu yang pernah dibandingkan.", facts: nowFacts('merge') },
  mgOut: { text: "Keluaran gabungan, dibangun dari kiri ke kanan.", facts: () => [['result', list(M.MERGED.out)], ['comparisons', M.MERGED.cmp]] },
  qsArr: { text: "Quicksort: setiap partisi menetapkan pivotnya (biru) dan membagi rentang menjadi dua.", facts: nowFacts('quick') },
  wsArr: { text: "Masukan terurut dengan elemen terakhir sebagai pivot: setiap partisi mengupas satu elemen.", facts: () => [["perbandingan, terurut", M.WORST.cmp], ["perbandingan, teracak", M.TYPICAL.cmp], ["n(n − 1)/2", M.worstCmp(M.WORST_N)]] },
  hsTree: { text: "Bagian heap dari larik, digambar sebagai pohon. Akarnya selalu elemen terbesar yang tersisa.", facts: nowFacts('heapsort') },
  hsArr: { text: "Larik itu sendiri. Bagian terurut (biru) tumbuh dari ujung kanan.", facts: () => [['input', list(M.HS)], ['comparisons', M.HS_RUN.cmp]] },
  dtTree: { text: "Setiap oval adalah sebuah perbandingan; setiap daun sebuah urutan. Satu kali pengurutan adalah satu jalur; 3! = 6 daun memaksa tinggi ≥ 3.", facts: () => [['leaves', 6], ['height', 3], ["⌈log₂ 3!⌉", Math.ceil(M.log2fact(3))]] },
  rxArr: { text: "Daftar, dikumpulkan dari bucket secara berurutan setelah setiap lintasan.", facts: nowFacts('radix') },
  rxBk: { text: "Sepuluh bucket, satu untuk setiap nilai digit. Elemen masuk secara berurutan, sehingga setiap lintasan stabil.", facts: () => M.RADIX_RUN.map((p, d) => [['ones', 'tens', 'hundreds'][d], p.a.join(' ')]) },
  rcBars: { text: `Perbandingan yang dilakukan setiap algoritma saat mengurutkan ${M.RACE_N} nilai teracak yang sama.`, facts: () => M.RACE.map(r => [r.name, r.cmp]) },
};
