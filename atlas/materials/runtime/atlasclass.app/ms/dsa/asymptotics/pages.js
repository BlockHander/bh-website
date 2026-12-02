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
const growthTable = `<table class="data"><tr><th>growth</th>${M.TABLE_N.map(n => `<th>n = ${big(n)}</th>`).join('')}</tr>${M.GROWTH.map(G => `<tr><td>${G.big}</td>${M.TABLE_N.map(n => `<td>${M.dur(M.secs(G.f, n))}</td>`).join('')}</tr>`).join('')}</table>`;
const R = M.MASTER;

export const PAGES = [
  {
    kicker: "Bab 1", title: "Menganalisis algoritma", sub: "mengira langkah, dan bagaimana ia bertambah",
    body: `
      <p class="lede"><b>Algoritma</b> ialah jujukan langkah tepat yang terhingga untuk menyelesaikan sesuatu masalah. Dua algoritma boleh menyelesaikan masalah yang sama pada kos yang sangat berbeza, dan <b>analisis</b> meramalkan kos itu sebelum sebarang kod dijalankan.</p>
      <p>Rajah mencari ${M.COVER_T} dalam senarai ${M.COVER_A.length} nombor terisih yang sama sebanyak dua kali. <b>Carian linear</b> (atas) menyemak satu unsur pada satu masa dari hadapan dan memerlukan ${M.COVER_LIN.cmp} perbandingan. <b>Carian binari</b> (bawah) menyemak bahagian tengah bagi yang tinggal dan membuang separuh yang tidak mungkin memuatkan sasaran: ${M.COVER_BIN.cmp} perbandingan.</p>
      <p>Jurang itu melebar apabila senarai membesar. Dalam kes terburuk, carian linear memerlukan n perbandingan dan carian binari ⌊log₂ n⌋ + 1:</p>
      <table class="data"><tr><th>n</th><th>linear</th><th>binari</th></tr>${M.SIZES.map(n => `<tr><td>${big(n)}</td><td>${M.worstLinear(n).toLocaleString('en-US')}</td><td>${M.worstBinary(n)}</td></tr>`).join('')}</table>
      <p>Bab ini ialah bahasa untuk perbandingan itu: mengira langkah (1.1), kadar pertumbuhan (1.2), Big-O, Ω dan Θ (1.3), kes terbaik, terburuk dan purata (1.4), rekurans untuk algoritma rekursif (1.5–1.6), dan kos teramortisasi (1.7). Kod sepanjang bab ini ialah Python.</p>
`,
    cam: cam([ST.cover, -0.4, 0], 42), lit: 'cBin', look: { p: 0 }, scene: 'cover',
    fig: "Carian linear berbanding carian binari",
  },
  {
    kicker: '1.1', title: "Mengira langkah", sub: "model kos, dan T(n)",
    body: `
      <p class="lede">Untuk menganalisis sesuatu algoritma, kira <b>langkah asasnya</b> (operasi aritmetik, perbandingan, penugasan, pengindeksan dalam senarai) sebagai fungsi bagi <b>saiz input n</b>. Setiap langkah asas dianggap mengambil masa malar yang sama. Fungsi itu ialah masa larian, <b>T(n)</b>.</p>
      ${pre(M.PAIRS, i => i === 5 ? "langkah yang dikira" : '')}
      <p>Gelung dalam berjalan n − 1 kali apabila i = 0, n − 2 kali apabila i = 1, dan seterusnya sehingga 0, jadi langkah yang dikira berjalan</p>
      <p class="eq">(n − 1) + (n − 2) + … + 1 + 0 = n(n − 1)/2</p>
      <p>kali. Bagi ${M.PAIRS_N} unsur dalam rajah, itu ialah ${M.PAIRS_COUNT}: satu jubin bagi setiap pasangan (i, j) dengan i &lt; j, membentuk segi tiga yang separuh daripada segi empat sama n × n.</p>
      <p>Kiraan tepat bergantung pada apa yang dikira sebagai langkah, tetapi setiap pilihan yang munasabah memberikan n²/2 ditambah sebutan yang bertambah lebih perlahan. <b>Bentuk</b> pertumbuhan itu, kuadratik di sini, kekal tidak berubah bagi setiap pilihan langkah dan setiap mesin. Gelung yang berjalan n kali dengan kerja malar di dalamnya ialah <b>linear</b>; dua gelung bersarang ke atas n ialah <b>kuadratik</b>; gelung yang membahagi dua julatnya setiap kali berjalan kira-kira log₂ n kali.</p>
`,
    cam: cam([ST.count + 2.1, 0.1, 0], 38), lit: 'ctPairs', look: { p: 1 }, scene: 'count',
    fig: "Setiap pasangan sekali: n(n − 1)/2",
  },
  {
    kicker: '1.2', title: "Kadar pertumbuhan", sub: "log n, n, n log n, n², 2ⁿ",
    body: `
      <p class="lede">Bagi input yang besar, sebutan yang bertambah paling pantas menentukan masa larian. Kadar pertumbuhan yang lazim, dari yang paling perlahan: <b>malar</b> 1, <b>logaritma</b> log n, <b>linear</b> n, <b>linearitmik</b> n log n, <b>kuadratik</b> n², <b>kubik</b> n³, <b>eksponen</b> 2ⁿ dan <b>faktorial</b> n!.</p>
      <p>Pada rajah, n bergerak dari 1 hingga 20. Pada n = 20, log₂ n ialah ${M.GROWTH[0].f(20).toFixed(1)}, n log₂ n ialah ${Math.round(M.GROWTH[2].f(20))}, n² ialah ${M.GROWTH[3].f(20)}, dan 2ⁿ sudah lama keluar daripada kertas: ia ialah ${M.GROWTH[4].f(20).toLocaleString('en-US')}.</p>
      <p>Pada sebilion langkah sesaat, masa yang diperlukan oleh setiap satu:</p>
      ${growthTable}
      <p>Komputer yang lebih pantas mendarab setiap baris dengan pemalar yang sama. Ia tidak dapat memindahkan algoritma ke baris yang lebih baik; hanya algoritma yang lebih baik boleh berbuat demikian. Itulah sebabnya analisis menggugurkan faktor malar dan mengekalkan kadar pertumbuhan.</p>
`,
    cam: cam([ST.growth + 0.3, 0.2, 0], 28), lit: 'gBoard', look: { p: 2 }, scene: 'growth',
    fig: "Lima kadar pertumbuhan pada satu helaian",
  },
  {
    kicker: '1.3', title: "Big-O, Ω dan Θ", sub: "batas yang benar bermula dari suatu n₀",
    body: `
      <p class="lede"><b>Tatatanda asimptot</b> menyatakan kadar pertumbuhan dengan mengabaikan faktor malar dan input yang kecil.</p>
      <p><b>f(n) ialah O(g(n))</b> (batas atas) jika wujud pemalar positif c dan n₀ dengan f(n) ≤ c·g(n) untuk setiap n ≥ n₀.</p>
      <p><b>f(n) ialah Ω(g(n))</b> (batas bawah) jika wujud pemalar positif c dan n₀ dengan f(n) ≥ c·g(n) untuk setiap n ≥ n₀.</p>
      <p><b>f(n) ialah Θ(g(n))</b> (batas ketat) jika ia O(g(n)) dan Ω(g(n)) sekaligus.</p>
      <p>Rajah membuktikan f(n) = ${M.BIG.a}n² + ${M.BIG.b}n + ${M.BIG.c} ialah Θ(n²). <b>Atas:</b> ambil c = ${M.BIG.hi}. ${M.BIG.hi}n² ≥ ${M.BIG.a}n² + ${M.BIG.b}n + ${M.BIG.c} bermaksud n² − ${M.BIG.b}n − ${M.BIG.c} ≥ 0, benar bermula dari n = ${M.BIG_N0} (pada n = ${M.BIG_N0 - 1}, f ialah ${M.bigF(M.BIG_N0 - 1)} dan ${M.BIG.hi}n² hanya ${M.BIG.hi * (M.BIG_N0 - 1) ** 2}; pada n = ${M.BIG_N0}, f ialah ${M.bigF(M.BIG_N0)} dan ${M.BIG.hi}n² ialah ${M.BIG.hi * M.BIG_N0 ** 2}). <b>Bawah:</b> ambil c = ${M.BIG.lo}: ${M.BIG.a}n² + ${M.BIG.b}n + ${M.BIG.c} ≥ ${M.BIG.lo}n² untuk setiap n ≥ 1.</p>
      <p>Langkah yang sama menunjukkan bahawa sebarang polinomial berdarjah d ialah Θ(n<sup>d</sup>). Peraturan yang terhasil daripada takrifan: faktor malar digugurkan (5n² ialah Θ(n²)); dalam hasil tambah, sebutan yang bertambah paling pantas menang (n² + n log n ialah Θ(n²)); asas logaritma tidak penting (log₂ n dan log₁₀ n berbeza dengan faktor malar log₂ 10).</p>
      <p>Big-O hanyalah batas atas: n juga O(n²), benar tetapi longgar. Apabila batas itu ketat, Θ menyatakannya.</p>
`,
    cam: cam([ST.bigo + 0.3, 0.2, 0], 27), lit: 'bHi', look: { p: 3 }, scene: 'bigo',
    fig: "f(n) terkandung di antara 3n² dan 4n²",
  },
  {
    kicker: '1.4', title: "Kes terbaik, terburuk dan purata", sub: "saiz input yang sama, input yang berbeza",
    body: `
      <p class="lede">Input yang bersaiz sama boleh menelan kos yang berbeza. <b>Kes terburuk</b> ialah bilangan langkah paling banyak bagi semua input bersaiz n, <b>kes terbaik</b> yang paling sedikit, dan <b>kes purata</b> ialah bilangan jangkaan bagi suatu taburan input yang diandaikan.</p>
      ${pre(M.LINEAR)}
      <p>Carian linear pada ${M.CASE_A.length} nilai dalam rajah: mencari ${M.CASES[0].t}, unsur pertama, mengambil ${M.CASES[0].cmp} perbandingan (kes terbaik, Θ(1)). Mencari ${M.CASES[1].t}, yang terakhir, mengambil ${M.CASES[1].cmp}, dan untuk ${M.CASES[2].t}, yang tiada, juga ${M.CASES[2].cmp} (kes terburuk, Θ(n)).</p>
      <p>Jika sasaran wujud dan sama-sama berkemungkinan berada pada setiap daripada n kedudukan, bilangan perbandingan jangkaan ialah (1 + 2 + … + n)/n = (n + 1)/2: ${M.AVG_HIT} di sini. Kes purata ialah Θ(n), hanya separuh daripada kes terburuk.</p>
      <p>Kes terburuk ialah jaminan yang lazim: ia menghadkan setiap input, tidak memerlukan andaian tentang input yang tiba, dan bagi banyak algoritma ia juga kes yang biasa.</p>
`,
    cam: cam([ST.cases - 0.4, -0.4, 0], 29), lit: 'csList', look: { p: 4 }, scene: 'cases',
    fig: "Carian linear: terbaik, terburuk, tiada",
  },
  {
    kicker: '1.5', title: "Rekurans", sub: "kos bagi algoritma rekursif",
    body: `
      <p class="lede">Masa larian sesuatu algoritma rekursif ialah satu <b>rekurans</b>: T(n) ditakrifkan dalam sebutan T pada input yang lebih kecil.</p>
      ${pre(M.MERGE)}
      <p>Isihan gabung membuat dua panggilan rekursif pada separuh bahagian dan menggabungkannya dalam kira-kira n langkah, jadi</p>
      <p class="eq">T(n) = 2T(n/2) + n,   T(1) = 1</p>
      <p><b>Pokok rekursi</b> melukis setiap panggilan sebagai nod yang memegang saiz inputnya. Aras 0 ialah satu panggilan pada ${M.REC_N}; aras 1 dua panggilan pada ${M.REC_N / 2}; aras ℓ mempunyai 2<sup>ℓ</sup> panggilan pada n/2<sup>ℓ</sup>. Oleh itu setiap aras melakukan 2<sup>ℓ</sup> · n/2<sup>ℓ</sup> = n kerja, dan pembahagian dua mencapai saiz 1 selepas log₂ n aras, jadi terdapat log₂ n + 1 aras.</p>
      <p>Untuk n = ${M.REC_N}: ${M.REC_LEVELS} aras × ${M.REC_N} = ${M.REC_TOTAL}, yang sepadan dengan T(${M.REC_N}) yang dikira daripada rekurans. Secara amnya T(n) = n(log₂ n + 1), iaitu <b>Θ(n log n)</b>.</p>
      <p>Tekaan yang dibaca daripada pokok boleh dibuktikan melalui <b>aruhan</b> (kaedah penggantian): andaikan batas itu benar untuk input yang lebih kecil, dan tunjukkan bahawa rekurans mengekalkannya.</p>
`,
    cam: cam([ST.recur + 0.6, 0, 0], 33), lit: 'rcTree', look: { p: 5 }, scene: 'recur',
    fig: "Pokok rekursi isihan gabung, aras demi aras",
  },
  {
    kicker: '1.6', title: "Teorem induk", sub: 'T(n) = aT(n/b) + f(n)',
    body: `
      <p class="lede">Banyak algoritma bahagi dan takluk memecahkan masalah kepada <b>a</b> submasalah bersaiz <b>n/b</b> dan melakukan kerja <b>Θ(n<sup>d</sup>)</b> untuk memecah dan menggabung. <b>Teorem induk</b> menyelesaikan rekurans itu dengan menyoal di mana letaknya kerja dalam pokok rekursi.</p>
      <p>Aras ℓ mempunyai a<sup>ℓ</sup> submasalah bersaiz n/b<sup>ℓ</sup>, jadi ia melakukan a<sup>ℓ</sup>(n/b<sup>ℓ</sup>)<sup>d</sup> = n<sup>d</sup>(a/b<sup>d</sup>)<sup>ℓ</sup> kerja: siri geometri dengan nisbah a/b<sup>d</sup>.</p>
      <table class="data"><tr><th>kes</th><th>kerja setiap aras</th><th>T(n)</th></tr>
        <tr><td>a &lt; b<sup>d</sup></td><td>mengecil: punca mendominasi</td><td>Θ(n<sup>d</sup>)</td></tr>
        <tr><td>a = b<sup>d</sup></td><td>sama pada setiap aras</td><td>Θ(n<sup>d</sup> log n)</td></tr>
        <tr><td>a &gt; b<sup>d</sup></td><td>membesar: daun mendominasi</td><td>Θ(n<sup>log_b a</sup>)</td></tr></table>
      <p>Rajah melukis kerja pada setiap aras untuk n = ${M.MASTER_N}, setiap rekurans mengikut skalanya sendiri: ${R.map(r => `${r.src} does ${r.levels.join(', ')}`).join('; ')}.</p>
      <p>Carian binari, T(n) = T(n/2) + 1, mempunyai a = 1 = 2⁰: Θ(log n). Pendaraban Karatsuba, T(n) = 3T(n/2) + n, mempunyai 3 &gt; 2: Θ(n<sup>log₂ 3</sup>) ≈ Θ(n<sup>1.585</sup>).</p>
      <p>Teorem ini memerlukan submasalah yang sama saiz. T(n) = T(n − 1) + n (kes terburuk isihan sisipan) mengecil dengan penolakan, bukan pembahagian: mengembangkannya memberikan n + (n − 1) + … + 1 = Θ(n²).</p>
`,
    cam: cam([ST.master, 0.3, 0], 40), lit: 'msEven', look: { p: 6 }, scene: 'master',
    fig: "Kerja bagi setiap aras, tiga rekurans",
  },
  {
    kicker: '1.7', title: "Analisis teramortisasi", sub: "kos purata bagi satu jujukan",
    body: `
      <p class="lede">Sesetengah operasi biasanya murah dan sekali-sekala mahal. <b>Analisis teramortisasi</b> menghadkan jumlah kos bagi sebarang jujukan n operasi, dan membahagikannya dengan n. Tidak seperti kes purata, ia tidak mengandaikan apa-apa tentang input: ia ialah jaminan kes terburuk untuk keseluruhan jujukan.</p>
      ${pre(M.APPEND)}
      <p><b>Tatasusunan dinamik</b> (list dalam Python, ArrayList dalam Java) menyimpan unsurnya dalam blok bersaiz tetap. Apabila blok penuh, append memperuntukkan blok yang <b>dua kali</b> ganda besarnya dan menyalin segala-galanya. Satu append itu menelan kos Θ(n).</p>
      <p>Rajah menambah 1 hingga ${M.AM_N} bermula pada kapasiti 1. Perubahan saiz menyalin ${M.AM.steps.filter(s => s.copy).map(s => s.copy).join(' + ')} = ${M.AM.copies} unsur; dengan ${M.AM_N} penulisan, jumlah kos ialah ${M.AM.cost}, kira-kira ${(M.AM.cost / M.AM_N).toFixed(1)} bagi setiap append.</p>
      <p><b>Kaedah agregat:</b> sepanjang n append, salinannya ialah 1 + 2 + 4 + … + 2ᵏ dengan 2ᵏ &lt; n, yang berjumlah kurang daripada 2n. Dengan menambah n penulisan, jumlahnya di bawah 3n, jadi setiap append ialah <b>O(1) teramortisasi</b>.</p>
      <p>Membesar dengan jumlah malar sebaliknya (katakan 10 slot sekali gus) menyalin kira-kira n²/20 unsur sepanjang n append: Θ(n) teramortisasi. Pengganda duaan itulah yang menjadikannya malar.</p>
`,
    cam: cam([ST.amort + 0.9, -2.4, 0], 44), lit: 'amArr', look: { p: 7 }, scene: 'amort',
    fig: "Tatasusunan dinamik berganda dua apabila ia terisi",
  },
];

const nowFacts = key => s => M.at(s, key).cur.ro.split('\n').map((l, i) => [i ? '' : 'now', l]);
export const PLATES = {
  cLin: { text: "Carian linear menyemak setiap unsur dari hadapan sehingga menemui sasaran: sehingga n perbandingan.", facts: () => [["perbandingan untuk " + M.COVER_T, M.COVER_LIN.cmp], ["kes terburuk", `${M.COVER_A.length}`]] },
  cBin: { text: "Carian binari memerlukan senarai terisih. Setiap perbandingan dengan bahagian tengah menyingkirkan separuh daripada yang tinggal (digelapkan).", facts: () => [["perbandingan untuk " + M.COVER_T, M.COVER_BIN.cmp], ["bahagian tengah diperiksa", M.COVER_BIN.mids.join(', ')], ["kes terburuk", M.worstBinary(M.COVER_A.length)]] },
  ctList: { text: "Senarai: i (merah) memilih unsur pertama bagi sepasang, j (biru) setiap unsur selepasnya.", facts: nowFacts('count') },
  ctPairs: { text: "Satu jubin bagi setiap pasangan yang dikira. Baris i memuatkan pasangan (i, j) untuk j > i: segi tiga, separuh daripada n × n.", facts: () => [['n', M.PAIRS_N], ['pairs', M.PAIRS_COUNT], ['n²/2', M.PAIRS_N ** 2 / 2]] },
  gBoard: { text: "Langkah berbanding saiz input untuk lima kadar pertumbuhan. Faktor malar menggerakkan lengkung ke atas atau ke bawah; ia tidak pernah mengubah yang mana menang untuk n yang besar.", facts: s => { const n = M.growthN(s); return M.GROWTH.map(G => [G.name, (+G.f(n).toFixed(1)).toLocaleString('en-US')]); } },
  gN: { text: "Saiz input semasa, dan nilai setiap fungsi di situ.", facts: s => [['n', M.growthN(s).toFixed(1)]] },
  bF: { text: `f(n) = ${M.BIG.a}n² + ${M.BIG.b}n + ${M.BIG.c}: Θ(n²).`, facts: s => { const n = M.bigN(s); return [['n', n.toFixed(1)], ['f(n)', M.bigF(n).toFixed(0)]]; } },
  bHi: { text: `c·g(n) dengan c = ${M.BIG.hi}, g(n) = n². Ia kekal di atas f bermula dari n₀ = ${M.BIG_N0}, itulah yang dikehendaki oleh O(n²).`, facts: () => [[`f(${M.BIG_N0 - 1})`, M.bigF(M.BIG_N0 - 1)], [`${M.BIG.hi}·${M.BIG_N0 - 1}²`, M.BIG.hi * (M.BIG_N0 - 1) ** 2], [`f(${M.BIG_N0})`, M.bigF(M.BIG_N0)], [`${M.BIG.hi}·${M.BIG_N0}²`, M.BIG.hi * M.BIG_N0 ** 2]] },
  bLo: { text: `c·g(n) dengan c = ${M.BIG.lo}: di bawah f untuk setiap n ≥ 1, jadi f ialah Ω(n²). Kedua-duanya bersama: Θ(n²).`, facts: () => [['c', M.BIG.lo], ['n₀', 1]] },
  bN0: { text: "n₀: batas hanya perlu benar dari sini ke atas. Input kecil tidak diambil kira.", facts: () => [['n₀', M.BIG_N0]] },
  csList: { text: "Carian linear pada enam nilai. Bilangan perbandingan bergantung pada kedudukan sasaran, bukan sahaja pada n.", facts: nowFacts('cases') },
  csT: { text: "Tiga sasaran: unsur pertama (kes terbaik), yang terakhir, dan yang tiada (kedua-duanya kes terburuk).", facts: () => M.CASES.map(c => [`${c.t}`, c.cmp > 1 ? `${c.cmp} comparisons` : "1 perbandingan"]) },
  rcTree: { text: "Setiap panggilan isihan gabung pada n = 8, dengan saiz inputnya. Setiap aras melakukan n kerja kesemuanya; terdapat log₂ n + 1 aras.", facts: () => [['levels', M.REC_LEVELS], ["kerja bagi setiap aras", M.REC_N], ['total', M.REC_TOTAL]] },
  msLeaf: { text: `${R[0].src}: setiap aras melakukan kerja dua kali ganda aras di atasnya, jadi ${MAX(R[0])} pada daun mengatasi yang lain.`, facts: () => [["setiap aras", R[0].levels.join(', ')], ['total', R[0].total], ['solution', R[0].ans]] },
  msEven: { text: `${R[1].src}: setiap aras melakukan kerja yang sama, n, pada log n + 1 aras.`, facts: () => [["setiap aras", R[1].levels.join(', ')], ['total', R[1].total], ['solution', R[1].ans]] },
  msRoot: { text: `${R[2].src}: setiap aras melakukan separuh kerja aras di atasnya, jadi n² pada punca mendominasi.`, facts: () => [["setiap aras", R[2].levels.join(', ')], ['total', R[2].total], ['solution', R[2].ans]] },
  amArr: { text: "Tatasusunan dinamik: apabila penuh, ia berganda dua dan menyalin. Append mahal yang jarang berlaku dibayar oleh banyak append yang murah.", facts: nowFacts('amort') },
};
function MAX(r) { return Math.max(...r.levels); }
