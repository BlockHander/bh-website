// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every program and number comes from model.js (each listing there has a JS run of it).
import * as M from './model.js';
import { ST } from './world.js';

const esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const pre = (lines, note = () => '') => `<pre class="code">${lines.map((l, i) => esc(l) + (note(i) ? `   <span class="c"># ${esc(note(i))}</span>` : '')).join('\n')}</pre>`;
const C = s => `<code>${esc(String(s))}</code>`;
const cam = (target, dist, az = -6, el = 5) => ({ target, az, el, dist });
const list = a => `[${a.join(', ')}]`;
const big = n => n >= 1e6 ? `10<sup>${Math.round(Math.log10(n))}</sup>` : n.toLocaleString('en-US');
const growthTable = `<table class="data"><tr><th>pertumbuhan</th>${M.TABLE_N.map(n => `<th>n = ${big(n)}</th>`).join('')}</tr>${M.GROWTH.map(G => `<tr><td>${G.big}</td>${M.TABLE_N.map(n => `<td>${M.dur(M.secs(G.f, n))}</td>`).join('')}</tr>`).join('')}</table>`;
const R = M.MASTER;

export const PAGES = [
  {
    kicker: "Bab 1", title: "Analisis algoritma", sub: "menghitung langkah, dan cara pertumbuhannya",
    body: `
      <p class="lede">Sebuah <b>algoritma</b> adalah barisan langkah yang tepat dan berhingga untuk menyelesaikan suatu masalah. Dua algoritma dapat menyelesaikan masalah yang sama dengan biaya yang sangat berbeda, dan <b>analisis</b> memprediksi biaya itu sebelum kode apa pun dijalankan.</p>
      <p>Gambar mencari ${M.COVER_T} dua kali pada daftar terurut yang sama berisi ${M.COVER_A.length} bilangan. <b>Pencarian linear</b> (atas) memeriksa satu elemen demi satu dari depan dan membutuhkan ${M.COVER_LIN.cmp} perbandingan. <b>Pencarian biner</b> (bawah) memeriksa bagian tengah dari yang tersisa dan membuang separuh yang tidak mungkin memuat target: ${M.COVER_BIN.cmp} perbandingan.</p>
      <p>Jarak keduanya melebar seiring daftar membesar. Pada kasus terburuk pencarian linear membutuhkan n perbandingan dan pencarian biner ⌊log₂ n⌋ + 1:</p>
      <table class="data"><tr><th>n</th><th>linear</th><th>biner</th></tr>${M.SIZES.map(n => `<tr><td>${big(n)}</td><td>${M.worstLinear(n).toLocaleString('en-US')}</td><td>${M.worstBinary(n)}</td></tr>`).join('')}</table>
      <p>Bab ini adalah bahasa untuk perbandingan itu: menghitung langkah (1.1), laju pertumbuhan (1.2), Big-O, Ω, dan Θ (1.3), kasus terbaik, terburuk, dan rata-rata (1.4), relasi rekurens untuk algoritma rekursif (1.5–1.6), dan biaya teramortisasi (1.7). Kode di seluruh buku ini berbahasa Python.</p>`,
    cam: cam([ST.cover, -0.4, 0], 42), lit: 'cBin', look: { p: 0 }, scene: 'cover',
    fig: "Pencarian linear melawan pencarian biner",
  },
  {
    kicker: '1.1', title: "Menghitung langkah", sub: "model biaya, dan T(n)",
    body: `
      <p class="lede">Untuk menganalisis sebuah algoritma, hitung <b>langkah dasarnya</b> (operasi aritmetika, perbandingan, penugasan, pengindeksan sebuah daftar) sebagai fungsi dari <b>ukuran masukan n</b>. Setiap langkah dasar dianggap berbiaya waktu konstan yang sama. Fungsi itulah waktu eksekusi, <b>T(n)</b>.</p>
      ${pre(M.PAIRS, i => i === 5 ? "langkah yang dihitung" : '')}
      <p>Perulangan dalam berjalan n − 1 kali ketika i = 0, n − 2 kali ketika i = 1, dan seterusnya sampai 0, sehingga langkah yang dihitung berjalan</p>
      <p class="eq">(n − 1) + (n − 2) + … + 1 + 0 = n(n − 1)/2</p>
      <p>kali. Untuk ${M.PAIRS_N} elemen pada gambar, itu adalah ${M.PAIRS_COUNT}: satu ubin untuk setiap pasangan (i, j) dengan i &lt; j, mengisi sebuah segitiga yang setengah dari persegi n × n.</p>
      <p>Hitungan pastinya bergantung pada apa yang dianggap sebagai langkah, tetapi setiap pilihan yang masuk akal menghasilkan n²/2 ditambah suku-suku yang tumbuh lebih lambat. <b>Bentuk</b> pertumbuhannya, di sini kuadratik, adalah yang bertahan pada setiap pilihan langkah dan setiap mesin. Perulangan yang berjalan n kali dengan kerja konstan di dalamnya bersifat <b>linear</b>; dua perulangan bersarang atas n bersifat <b>kuadratik</b>; perulangan yang membagi dua rentangnya setiap kali berjalan sekitar log₂ n kali.</p>`,
    cam: cam([ST.count + 2.1, 0.1, 0], 38), lit: 'ctPairs', look: { p: 1 }, scene: 'count',
    fig: "Setiap pasangan sekali: n(n − 1)/2",
  },
  {
    kicker: '1.2', title: "Laju pertumbuhan", sub: "log n, n, n log n, n², 2ⁿ",
    body: `
      <p class="lede">Untuk masukan besar, suku yang tumbuh paling cepat menentukan waktu eksekusi. Laju pertumbuhan yang umum, dari yang paling lambat: <b>konstan</b> 1, <b>logaritmik</b> log n, <b>linear</b> n, <b>linearitmik</b> n log n, <b>kuadratik</b> n², <b>kubik</b> n³, <b>eksponensial</b> 2ⁿ, dan <b>faktorial</b> n!.</p>
      <p>Pada gambar, n bergerak dari 1 sampai 20. Pada n = 20, log₂ n adalah ${M.GROWTH[0].f(20).toFixed(1)}, n log₂ n adalah ${Math.round(M.GROWTH[2].f(20))}, n² adalah ${M.GROWTH[3].f(20)}, dan 2ⁿ sudah lama keluar dari kertas: nilainya ${M.GROWTH[4].f(20).toLocaleString('en-US')}.</p>
      <p>Pada satu miliar langkah per detik, waktu yang dibutuhkan masing-masing:</p>
      ${growthTable}
      <p>Komputer yang lebih cepat mengalikan setiap baris dengan konstanta yang sama. Ia tidak dapat memindahkan algoritma ke baris yang lebih baik; hanya algoritma yang lebih baik yang bisa. Itulah sebabnya analisis membuang faktor konstan dan mempertahankan laju pertumbuhan.</p>`,
    cam: cam([ST.growth + 0.3, 0.2, 0], 28), lit: 'gBoard', look: { p: 2 }, scene: 'growth',
    fig: "Lima laju pertumbuhan pada satu lembar",
  },
  {
    kicker: '1.3', title: "Big-O, Ω, dan Θ", sub: "batas yang berlaku mulai dari suatu n₀",
    body: `
      <p class="lede"><b>Notasi asimtotik</b> menyatakan laju pertumbuhan dengan mengabaikan faktor konstan dan masukan kecil.</p>
      <p><b>f(n) adalah O(g(n))</b> (batas atas) jika ada konstanta positif c dan n₀ sehingga f(n) ≤ c·g(n) untuk setiap n ≥ n₀.</p>
      <p><b>f(n) adalah Ω(g(n))</b> (batas bawah) jika ada konstanta positif c dan n₀ sehingga f(n) ≥ c·g(n) untuk setiap n ≥ n₀.</p>
      <p><b>f(n) adalah Θ(g(n))</b> (batas ketat) jika ia O(g(n)) sekaligus Ω(g(n)).</p>
      <p>Gambar membuktikan f(n) = ${M.BIG.a}n² + ${M.BIG.b}n + ${M.BIG.c} adalah Θ(n²). <b>Atas:</b> ambil c = ${M.BIG.hi}. ${M.BIG.hi}n² ≥ ${M.BIG.a}n² + ${M.BIG.b}n + ${M.BIG.c} berarti n² − ${M.BIG.b}n − ${M.BIG.c} ≥ 0, benar mulai dari n = ${M.BIG_N0} (pada n = ${M.BIG_N0 - 1}, f bernilai ${M.bigF(M.BIG_N0 - 1)} dan ${M.BIG.hi}n² hanya ${M.BIG.hi * (M.BIG_N0 - 1) ** 2}; pada n = ${M.BIG_N0}, f bernilai ${M.bigF(M.BIG_N0)} dan ${M.BIG.hi}n² adalah ${M.BIG.hi * M.BIG_N0 ** 2}). <b>Bawah:</b> ambil c = ${M.BIG.lo}: ${M.BIG.a}n² + ${M.BIG.b}n + ${M.BIG.c} ≥ ${M.BIG.lo}n² untuk setiap n ≥ 1.</p>
      <p>Langkah yang sama menunjukkan bahwa setiap polinomial berderajat d adalah Θ(n<sup>d</sup>). Aturan yang mengikuti dari definisi: faktor konstan dibuang (5n² adalah Θ(n²)); dalam sebuah jumlah, suku yang tumbuh tercepat menang (n² + n log n adalah Θ(n²)); basis logaritma tidak berpengaruh (log₂ n dan log₁₀ n berbeda oleh faktor konstan log₂ 10).</p>
      <p>Big-O hanyalah batas atas: n juga O(n²), benar tetapi longgar. Ketika batasnya ketat, Θ menyatakannya.</p>`,
    cam: cam([ST.bigo + 0.3, 0.2, 0], 27), lit: 'bHi', look: { p: 3 }, scene: 'bigo',
    fig: "f(n) terjepit antara 3n² dan 4n²",
  },
  {
    kicker: '1.4', title: "Kasus terbaik, terburuk, dan rata-rata", sub: "ukuran masukan sama, masukan berbeda",
    body: `
      <p class="lede">Masukan dengan ukuran yang sama dapat berbiaya berbeda. <b>Kasus terburuk</b> adalah langkah terbanyak di antara semua masukan berukuran n, <b>kasus terbaik</b> yang paling sedikit, dan <b>kasus rata-rata</b> jumlah yang diharapkan menurut suatu distribusi masukan yang diasumsikan.</p>
      ${pre(M.LINEAR)}
      <p>Pencarian linear pada ${M.CASE_A.length} nilai di gambar: mencari ${M.CASES[0].t}, elemen pertama, membutuhkan ${M.CASES[0].cmp} perbandingan (kasus terbaik, Θ(1)). Mencari ${M.CASES[1].t}, yang terakhir, membutuhkan ${M.CASES[1].cmp}, dan untuk ${M.CASES[2].t}, yang tidak ada, juga ${M.CASES[2].cmp} (kasus terburuk, Θ(n)).</p>
      <p>Jika target ada dan sama mungkinnya berada di setiap n posisi, jumlah perbandingan yang diharapkan adalah (1 + 2 + … + n)/n = (n + 1)/2: di sini ${M.AVG_HIT}. Kasus rata-ratanya Θ(n), hanya setengah dari kasus terburuk.</p>
      <p>Kasus terburuk adalah jaminan yang lazim: ia membatasi setiap masukan, tidak memerlukan asumsi tentang masukan mana yang datang, dan bagi banyak algoritma ia juga merupakan kasus yang umum.</p>`,
    cam: cam([ST.cases - 0.4, -0.4, 0], 29), lit: 'csList', look: { p: 4 }, scene: 'cases',
    fig: "Pencarian linear: terbaik, terburuk, tidak ada",
  },
  {
    kicker: '1.5', title: "Relasi rekurens", sub: "biaya sebuah algoritma rekursif",
    body: `
      <p class="lede">Waktu eksekusi sebuah algoritma rekursif adalah sebuah <b>relasi rekurens</b>: T(n) didefinisikan lewat T pada masukan yang lebih kecil.</p>
      ${pre(M.MERGE)}
      <p>Merge sort melakukan dua pemanggilan rekursif pada dua bagian dan menggabungkannya dalam sekitar n langkah, sehingga</p>
      <p class="eq">T(n) = 2T(n/2) + n,   T(1) = 1</p>
      <p><b>Pohon rekursi</b> menggambar setiap pemanggilan sebagai simpul yang memuat ukuran masukannya. Tingkat 0 adalah satu pemanggilan pada ${M.REC_N}; tingkat 1 dua pemanggilan pada ${M.REC_N / 2}; tingkat ℓ memiliki 2<sup>ℓ</sup> pemanggilan pada n/2<sup>ℓ</sup>. Jadi setiap tingkat mengerjakan 2<sup>ℓ</sup> · n/2<sup>ℓ</sup> = n kerja, dan pembagian dua mencapai ukuran 1 setelah log₂ n tingkat, sehingga ada log₂ n + 1 tingkat.</p>
      <p>Untuk n = ${M.REC_N}: ${M.REC_LEVELS} tingkat × ${M.REC_N} = ${M.REC_TOTAL}, yang cocok dengan T(${M.REC_N}) yang dihitung dari relasi rekurens. Secara umum T(n) = n(log₂ n + 1), yaitu <b>Θ(n log n)</b>.</p>
      <p>Dugaan yang dibaca dari sebuah pohon dapat dibuktikan dengan <b>induksi</b> (metode substitusi): anggap batasnya berlaku untuk masukan yang lebih kecil, lalu tunjukkan bahwa relasi rekurens mempertahankannya.</p>`,
    cam: cam([ST.recur + 0.6, 0, 0], 33), lit: 'rcTree', look: { p: 5 }, scene: 'recur',
    fig: "Pohon rekursi merge sort, tingkat demi tingkat",
  },
  {
    kicker: '1.6', title: "Teorema master", sub: 'T(n) = aT(n/b) + f(n)',
    body: `
      <p class="lede">Banyak algoritma bagi dan taklukkan memecah masalah menjadi <b>a</b> submasalah berukuran <b>n/b</b> dan mengerjakan <b>Θ(n<sup>d</sup>)</b> kerja untuk memecah dan menggabungkan. <b>Teorema master</b> menyelesaikan relasi rekurens itu dengan menanyakan di mana letak kerja pada pohon rekursi.</p>
      <p>Tingkat ℓ memiliki a<sup>ℓ</sup> submasalah berukuran n/b<sup>ℓ</sup>, sehingga ia mengerjakan a<sup>ℓ</sup>(n/b<sup>ℓ</sup>)<sup>d</sup> = n<sup>d</sup>(a/b<sup>d</sup>)<sup>ℓ</sup> kerja: sebuah deret geometri dengan rasio a/b<sup>d</sup>.</p>
      <table class="data"><tr><th>kasus</th><th>kerja per tingkat</th><th>T(n)</th></tr>
        <tr><td>a &lt; b<sup>d</sup></td><td>menyusut: akar mendominasi</td><td>Θ(n<sup>d</sup>)</td></tr>
        <tr><td>a = b<sup>d</sup></td><td>sama di setiap tingkat</td><td>Θ(n<sup>d</sup> log n)</td></tr>
        <tr><td>a &gt; b<sup>d</sup></td><td>membesar: daun mendominasi</td><td>Θ(n<sup>log_b a</sup>)</td></tr></table>
      <p>Gambar menggambar kerja pada setiap tingkat untuk n = ${M.MASTER_N}, tiap relasi rekurens dengan skalanya sendiri: ${R.map(r => `${r.src} does ${r.levels.join(', ')}`).join('; ')}.</p>
      <p>Pencarian biner, T(n) = T(n/2) + 1, memiliki a = 1 = 2⁰: Θ(log n). Perkalian Karatsuba, T(n) = 3T(n/2) + n, memiliki 3 &gt; 2: Θ(n<sup>log₂ 3</sup>) ≈ Θ(n<sup>1.585</sup>).</p>
      <p>Teorema ini membutuhkan submasalah berukuran sama. T(n) = T(n − 1) + n (kasus terburuk insertion sort) mengecil dengan pengurangan, bukan pembagian: menjabarkannya menghasilkan n + (n − 1) + … + 1 = Θ(n²).</p>`,
    cam: cam([ST.master, 0.3, 0], 40), lit: 'msEven', look: { p: 6 }, scene: 'master',
    fig: "Kerja per tingkat, tiga relasi rekurens",
  },
  {
    kicker: '1.7', title: "Analisis teramortisasi", sub: "biaya rata-rata sepanjang suatu barisan",
    body: `
      <p class="lede">Beberapa operasi biasanya murah dan sesekali mahal. <b>Analisis teramortisasi</b> membatasi total biaya dari sembarang barisan n operasi, lalu membaginya dengan n. Berbeda dari kasus rata-rata, ia tidak mengasumsikan apa pun tentang masukan: ini adalah jaminan kasus terburuk untuk seluruh barisan.</p>
      ${pre(M.APPEND)}
      <p>Sebuah <b>larik dinamis</b> (list di Python, ArrayList di Java) menyimpan elemennya dalam blok berukuran tetap. Ketika blok penuh, append mengalokasikan blok yang <b>dua kali</b> lebih besar dan menyalin semuanya. Satu append itu berbiaya Θ(n).</p>
      <p>Gambar menambahkan 1 sampai ${M.AM_N} dimulai dari kapasitas 1. Perubahan ukuran menyalin ${M.AM.steps.filter(s => s.copy).map(s => s.copy).join(' + ')} = ${M.AM.copies} elemen; bersama ${M.AM_N} penulisan, total biayanya ${M.AM.cost}, sekitar ${(M.AM.cost / M.AM_N).toFixed(1)} per append.</p>
      <p><b>Metode agregat:</b> dalam n append, salinannya adalah 1 + 2 + 4 + … + 2ᵏ dengan 2ᵏ &lt; n, yang jumlahnya kurang dari 2n. Dengan menambahkan n penulisan, totalnya di bawah 3n, sehingga setiap append adalah <b>O(1) teramortisasi</b>.</p>
      <p>Jika bertambah dengan jumlah konstan (misalnya 10 slot sekaligus), salinannya sekitar n²/20 elemen dalam n append: Θ(n) teramortisasi. Penggandaanlah yang membuatnya konstan.</p>`,
    cam: cam([ST.amort + 0.9, -2.4, 0], 44), lit: 'amArr', look: { p: 7 }, scene: 'amort',
    fig: "Larik dinamis yang berlipat dua saat terisi",
  },
];

const nowFacts = key => s => M.at(s, key).cur.ro.split('\n').map((l, i) => [i ? '' : 'now', l]);
export const PLATES = {
  cLin: { text: "Pencarian linear memeriksa setiap elemen dari depan sampai menemukan target: sampai n perbandingan.", facts: () => [["perbandingan untuk " + M.COVER_T, M.COVER_LIN.cmp], ["kasus terburuk", `${M.COVER_A.length}`]] },
  cBin: { text: "Pencarian biner membutuhkan daftar terurut. Setiap perbandingan dengan elemen tengah menyingkirkan separuh dari yang tersisa (digelapkan).", facts: () => [["perbandingan untuk " + M.COVER_T, M.COVER_BIN.cmp], ["elemen tengah diperiksa", M.COVER_BIN.mids.join(', ')], ["kasus terburuk", M.worstBinary(M.COVER_A.length)]] },
  ctList: { text: "Daftar: i (merah) memilih elemen pertama sebuah pasangan, j (biru) setiap elemen sesudahnya.", facts: nowFacts('count') },
  ctPairs: { text: "Satu ubin per pasangan yang dihitung. Baris i berisi pasangan (i, j) untuk j > i: sebuah segitiga, setengah dari n × n.", facts: () => [['n', M.PAIRS_N], ['pairs', M.PAIRS_COUNT], ['n²/2', M.PAIRS_N ** 2 / 2]] },
  gBoard: { text: "Langkah terhadap ukuran masukan untuk lima laju pertumbuhan. Faktor konstan menggeser kurva ke atas atau ke bawah; ia tidak pernah mengubah mana yang menang untuk n besar.", facts: s => { const n = M.growthN(s); return M.GROWTH.map(G => [G.name, (+G.f(n).toFixed(1)).toLocaleString('en-US')]); } },
  gN: { text: "Ukuran masukan saat ini, dan nilai tiap fungsi di sana.", facts: s => [['n', M.growthN(s).toFixed(1)]] },
  bF: { text: `f(n) = ${M.BIG.a}n² + ${M.BIG.b}n + ${M.BIG.c}: Θ(n²).`, facts: s => { const n = M.bigN(s); return [['n', n.toFixed(1)], ['f(n)', M.bigF(n).toFixed(0)]]; } },
  bHi: { text: `c·g(n) dengan c = ${M.BIG.hi}, g(n) = n². Ia tetap di atas f mulai dari n₀ = ${M.BIG_N0}, yang dituntut oleh O(n²).`, facts: () => [[`f(${M.BIG_N0 - 1})`, M.bigF(M.BIG_N0 - 1)], [`${M.BIG.hi}·${M.BIG_N0 - 1}²`, M.BIG.hi * (M.BIG_N0 - 1) ** 2], [`f(${M.BIG_N0})`, M.bigF(M.BIG_N0)], [`${M.BIG.hi}·${M.BIG_N0}²`, M.BIG.hi * M.BIG_N0 ** 2]] },
  bLo: { text: `c·g(n) dengan c = ${M.BIG.lo}: di bawah f untuk setiap n ≥ 1, sehingga f adalah Ω(n²). Keduanya bersama: Θ(n²).`, facts: () => [['c', M.BIG.lo], ['n₀', 1]] },
  bN0: { text: "n₀: batas hanya perlu berlaku mulai dari sini. Masukan kecil tidak dihitung.", facts: () => [['n₀', M.BIG_N0]] },
  csList: { text: "Pencarian linear pada enam nilai. Banyaknya perbandingan bergantung pada letak target, bukan hanya pada n.", facts: nowFacts('cases') },
  csT: { text: "Tiga target: elemen pertama (kasus terbaik), yang terakhir, dan yang tidak ada (keduanya kasus terburuk).", facts: () => M.CASES.map(c => [`${c.t}`, c.cmp > 1 ? `${c.cmp} comparisons` : "1 perbandingan"]) },
  rcTree: { text: "Setiap pemanggilan merge sort pada n = 8, beserta ukuran masukannya. Setiap tingkat mengerjakan n kerja secara keseluruhan; ada log₂ n + 1 tingkat.", facts: () => [['levels', M.REC_LEVELS], ["kerja per tingkat", M.REC_N], ['total', M.REC_TOTAL]] },
  msLeaf: { text: `${R[0].src}: setiap tingkat mengerjakan dua kali kerja tingkat di atasnya, sehingga ${MAX(R[0])} di daun melampaui sisanya.`, facts: () => [["per tingkat", R[0].levels.join(', ')], ['total', R[0].total], ['solution', R[0].ans]] },
  msEven: { text: `${R[1].src}: setiap tingkat mengerjakan kerja yang sama, n, pada log n + 1 tingkat.`, facts: () => [["per tingkat", R[1].levels.join(', ')], ['total', R[1].total], ['solution', R[1].ans]] },
  msRoot: { text: `${R[2].src}: setiap tingkat mengerjakan setengah kerja tingkat di atasnya, sehingga n² di akar mendominasi.`, facts: () => [["per tingkat", R[2].levels.join(', ')], ['total', R[2].total], ['solution', R[2].ans]] },
  amArr: { text: "Sebuah larik dinamis: saat penuh, ia berlipat dua dan menyalin. Append mahal yang jarang terjadi dibayar oleh banyak append murah.", facts: nowFacts('amort') },
};
function MAX(r) { return Math.max(...r.levels); }
