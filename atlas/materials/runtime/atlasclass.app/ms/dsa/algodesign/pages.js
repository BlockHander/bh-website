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
    kicker: "Bab 7", title: "Reka bentuk algoritma", sub: "bahagi dan takluk, tamak, pengaturcaraan dinamik",
    body: `
      <p class="lede">Bab-bab terdahulu memperkenalkan algoritma satu masalah demi satu masalah. Kebanyakannya datang daripada beberapa <b>strategi reka bentuk</b>, dan mengetahui strategi itulah cara anda mencipta algoritma untuk masalah yang belum diselesaikan oleh sesiapa.</p>
      <p><b>Bahagi dan takluk</b> memecahkan masalah kepada salinan yang lebih kecil bagi dirinya sendiri (isihan gabung, carian binari). Algoritma <b>tamak</b> membuat pilihan yang kelihatan terbaik sekarang dan tidak pernah menariknya balik (Dijkstra, Kruskal). <b>Pengaturcaraan dinamik</b> menyelesaikan setiap submasalah yang lebih kecil sekali sahaja, menyimpan jawapannya dalam jadual, dan membina jawapan besar daripadanya.</p>
      <p>Rajah mengisi jadual pengaturcaraan dinamik baris demi baris: panjang jujukan huruf terpanjang yang muncul, mengikut tertib, dalam kedua-dua ${M.LX} dan ${M.LY}. Jawapannya, ${M.LC.str}, dibaca semula daripada jadual.</p>
      <p>Bab ini membincangkan bahagi dan takluk (7.1), algoritma tamak dan di mana ia gagal (7.2–7.3), pengaturcaraan dinamik (7.4–7.6), dan berakhir dengan masalah yang tiada strategi diketahui dapat menyelesaikannya dengan cepat (7.7).</p>
`,
    cam: cam([ST.cover, -0.1, 0], 30), lit: 'cvTab', look: { p: 0 }, scene: 'cover',
    fig: "Jadual pengaturcaraan dinamik",
  },
  {
    kicker: '7.1', title: "Bahagi dan takluk", sub: "pecahkan, selesaikan bahagian, gabungkan",
    body: `
      <p class="lede"><b>Bahagi dan takluk</b> mempunyai tiga langkah: <b>bahagi</b> masalah kepada contoh yang lebih kecil, <b>takluk</b> contoh itu secara rekursif, <b>gabung</b> jawapannya. Isihan gabung (5.2) dan carian binari (1.1) ialah kes klasik.</p>
      <p>Mengira x<sup>n</sup> dengan mendarab n salinan memerlukan n − 1 pendaraban. Tetapi x<sup>n</sup> = (x<sup>n/2</sup>)² apabila n genap, dan x · (x<sup>(n−1)/2</sup>)² apabila n ganjil, jadi satu jawapan separuh saiz, dikuasaduakan, sudah memadai:</p>
      ${pre(M.POWER)}
      <p>Rajah mengira ${M.PX}<sup>${M.PN}</sup>: panggilan turun ${M.PW.calls.map(c => c.n).join(', ')} peringkat, kemudian jawapan naik semula, dikuasaduakan setiap kali. ${M.PW.mults} pendaraban dan bukan ${M.PN - 1}; untuk n = ${n0(BIG)}, ${PB.mults} dan bukan ${n0(BIG - 1)}.</p>
      <p>Kosnya ialah T(n) = T(n/2) + O(1), yang diselesaikan oleh teorem induk (1.6) sebagai <b>Θ(log n)</b>. Beginilah penyulitan (RSA) menaikkan nombor yang beratus digit panjangnya kepada kuasa yang amat besar. Idea yang sama mendarab lebih pantas daripada aritmetik sekolah: <b>Karatsuba</b> mendarab dua nombor n digit dengan tiga hasil darab separuh saiz dan bukan empat, Θ(n<sup>log₂ 3</sup>) ≈ Θ(n<sup>1.585</sup>), dan <b>Strassen</b> mendarab matriks dalam Θ(n<sup>2.807</sup>).</p>
`,
    cam: cam([ST.power, -2.4, 0], 33), lit: 'pwVals', look: { p: 1 }, scene: 'power',
    fig: "Pemangkatan dengan kuasa dua",
  },
  {
    kicker: '7.2', title: "Algoritma tamak", sub: "pilihan terbaik sekarang, tidak pernah dibatalkan",
    body: `
      <p class="lede">Algoritma <b>tamak</b> membina jawapan satu pilihan demi satu pilihan, sentiasa mengambil yang kelihatan terbaik pada masa itu. Ia pantas dan mudah, dan bagi sesetengah masalah ia terbukti optimum.</p>
      <p><b>Penjadualan selang:</b> satu bilik dan ${M.IVS.length} permintaan mesyuarat, masing-masing dengan masa mula dan tamat. Tempah sebanyak mungkin. Peraturan yang berkesan: <b>ambil mesyuarat yang tamat dahulu</b>, buang semua yang bertindih dengannya, ulang.</p>
      ${pre(M.GREEDY)}
      <p>Rajah menempah ${M.SCH.chosen.map(iv).join(', ')}: ${M.SCH.chosen.length} mesyuarat, paling banyak yang mungkin. Mengapa? Ambil mana-mana jadual terbaik. Mesyuarat pertamanya tamat tidak lebih awal daripada pilihan tamak, jadi menukarkannya dengan pilihan tamak mengekalkan kesahihan dan bilangan yang sama; ulang untuk setiap mesyuarat (satu <b>hujah pertukaran</b>).</p>
      <p>Peraturan lain yang kelihatan sama baik adalah salah. <b>Terpendek dahulu</b> gagal pada 0–5, 4–6, 5–10: ia mengambil 4–6, yang menghalang kedua-dua yang lain, sedangkan 0–5 dan 5–10 muat. <b>Mula paling awal</b> gagal apabila satu mesyuarat panjang bermula dahulu. Pengisihan mendominasi kos: <b>O(n log n)</b>. Dijkstra (6.5), Kruskal (6.7) dan pengekodan Huffman juga tamak.</p>
`,
    cam: cam([ST.greedy, -2.6, 0], 46), lit: 'grIv', look: { p: 2 }, scene: 'greedy',
    fig: "Penjadualan selang, tamat paling awal dahulu",
  },
  {
    kicker: '7.3', title: "Apabila algoritma tamak gagal", sub: "pertukaran syiling, dan jadual yang tidak gagal",
    body: `
      <p class="lede">Bentuk ${M.AMT} sen dengan syiling sesedikit mungkin, daripada syiling bernilai ${M.COINS.join(', ')}. Algoritma tamak mengambil syiling terbesar yang muat: ${M.GC.join(' + ')}, ${M.GC.length} syiling. Tetapi ${M.MC.used.join(' + ')} hanya menggunakan ${M.MC.used.length}. Pilihan pertama itu salah, dan algoritma tamak tidak pernah menarik balik pilihan.</p>
      <p>(Dengan syiling AS, 1, 5, 10 dan 25, algoritma tamak kebetulan optimum; dengan syiling ini ia tidak.)</p>
      <p>Penyelesaiannya ialah mempertimbangkan setiap syiling pertama. Jika syiling c berada dalam jawapan terbaik untuk a, bakinya ialah jawapan terbaik untuk a − c, jadi</p>
      <p class="eq">best[a] = 1 + min over coins c ≤ a of best[a − c]</p>
      ${pre(M.COIN_DP)}
      <p>Rajah mengisi best[0] … best[${M.AMT}] = ${M.MC.best.join(', ')}, setiap satu daripada sel yang sudah diisi (biru), kemudian menyusur balik dari ${M.AMT} untuk membaca syiling. Kos: <b>O(amount × number of coins)</b>.</p>
      <p>Inilah <b>pengaturcaraan dinamik</b>. Ia terpakai apabila masalah mempunyai <b>substruktur optimum</b> (jawapan terbaik dibina daripada jawapan terbaik kepada submasalah) dan <b>submasalah bertindih</b> (submasalah yang sama muncul berulang kali, jadi menyimpannya berbaloi).</p>
`,
    cam: cam([ST.coins, -1.0, 0], 32), lit: 'coBest', look: { p: 3 }, scene: 'coins',
    fig: "Pertukaran syiling: tamak, kemudian jadual",
  },
  {
    kicker: '7.4', title: "Submasalah bertindih", sub: "ingat jawapan dan bukannya mengira semula",
    body: `
      <p class="lede">Nombor Fibonacci 0, 1, 1, 2, 3, 5, 8, … setiap satu menambah dua nombor sebelumnya. Takrifan itu terus menjadi fungsi rekursif:</p>
      ${pre(M.FIB)}
      <p>Ia betul tetapi mustahil digunakan. Rajah melukis setiap panggilan yang dibuat oleh fib(${M.FN}): ${M.FT.nodes.length} panggilan, dan yang gelap mengulang kerja yang sudah dibuat. Bilangan panggilan ialah 2F(n + 1) − 1, bertambah seperti 1.618<sup>n</sup>: fib(40) = ${n0(M.fibVal(40))} memerlukan ${n0(M.naiveCalls(40))} panggilan.</p>
      ${pre(M.FIB_MEMO)}
      <p><b>Memoisasi</b> menyimpan setiap jawapan buat kali pertama ia dikira. Kini fib(${M.FN}) membuat ${M.FT.memo.size} panggilan (${M.FT.hits.size} dijawab terus daripada cache) dan fib(40) membuat ${M.memoCalls(40)}: <b>Θ(n)</b>, berbanding eksponen.</p>
      <p>Memoisasi berfungsi <b>atas-bawah</b>: rekursi seperti biasa, tetapi cari dahulu. <b>Tabulasi</b> berfungsi <b>bawah-atas</b>: isi jadual bermula dari kes terkecil (7.3, 7.5), tanpa rekursi. Kedua-duanya mengira setiap submasalah sekali sahaja; itulah pengaturcaraan dinamik.</p>
`,
    cam: cam([ST.fib, 0, 0], 26), lit: 'fbTree', look: { p: 4 }, scene: 'fib',
    fig: "Setiap panggilan fib(5), kemudian dengan cache",
  },
  {
    kicker: '7.5', title: "Jadual submasalah", sub: "subjujukan sepunya terpanjang",
    body: `
      <p class="lede"><b>Subjujukan</b> mengekalkan sebahagian huruf sesuatu rentetan mengikut tertib, tidak semestinya bersebelahan. <b>Subjujukan sepunya terpanjang</b> (LCS) bagi dua rentetan mengukur betapa serupanya kedua-duanya: ia teras alat diff dan penjajaran jujukan DNA.</p>
      <p>Biarkan L[i][j] ialah panjang LCS bagi i huruf pertama x dan j huruf pertama y. Jika huruf terakhir sepadan, ia memanjangkan LCS bagi bahagian sebelumnya; jika tidak, salah satunya tidak digunakan:</p>
      ${pre(M.LCS)}
      <p>Rajah mengisi jadual ${M.LX.length} × ${M.LY.length} untuk ${M.LX} dan ${M.LY}, satu sel pada satu masa. Setiap sel membaca sel yang menjadi tempat bergantungnya (biru), yang sentiasa berada di atas atau di kirinya, jadi mengisi baris demi baris berkesan. L[${M.LX.length}][${M.LY.length}] = ${M.LC.len}.</p>
      <p>Menyusur balik dari penjuru (secara pepenjuru apabila sepadan, jika tidak ke jiran yang lebih besar) mengeja satu LCS: <b>${M.LC.str}</b>. Mencuba setiap subjujukan bermakna 2<sup>${M.LX.length}</sup> bagi x sahaja; jadual ini ialah <b>Θ(mn)</b> dari segi masa dan ruang.</p>
`,
    cam: cam([ST.lcs, -3.3, 0], 44), lit: 'lcTab', look: { p: 5 }, scene: 'lcs',
    fig: "Mengisi jadual LCS",
  },
  {
    kicker: '7.6', title: "Masalah knapsack", sub: "ambil atau tinggalkan",
    body: `
      <p class="lede">Sebuah beg memuatkan ${M.CAP} kg. Setiap item mempunyai berat dan nilai, dan setiap satu boleh diambil keseluruhannya atau tidak sama sekali (<b>knapsack 0/1</b>). Item manakah yang memberikan nilai terbanyak?</p>
      <p>Algoritma tamak mengikut nilai per kg mengambil ${M.KG.out.join(' and ')} (${M.KG.w} kg, $${M.KG.v}). Yang terbaik ialah ${M.KS.take.join(' and ')}: ${M.ITEMS.filter(i => M.KS.take.includes(i[0])).reduce((s, i) => s + i[1], 0)} kg, <b>$${M.KS.best}</b>.</p>
      <p>Pengaturcaraan dinamik membuat keputusan item demi item. K[i][c] ialah nilai terbaik daripada i item pertama dengan kapasiti c: sama ada tinggalkan item i, K[i − 1][c], atau ambilnya, K[i − 1][c − w] + v.</p>
      ${pre(M.KNAP)}
      <p>Rajah mengisi jadual ${M.ITEMS.length + 1} × ${M.CAP + 1}, kemudian menyusur balik: apabila sesebuah sel berbeza daripada sel di atasnya, itemnya telah diambil. Kosnya ialah <b>Θ(n · W)</b> untuk n item dan kapasiti W, berbanding 2<sup>n</sup> subset yang perlu dicuba secara daya kasar.</p>
      <p>Θ(nW) kelihatan seperti polinomial, tetapi W ialah nombor yang hanya ditulis dengan kira-kira log₂ W digit: kapasiti sebilion menjadikan jadual itu sebilion lajur lebar. Algoritma sebegini dipanggil <b>pseudo-polinomial</b>, dan tiada algoritma polinomial sebenar untuk knapsack yang diketahui.</p>
`,
    cam: cam([ST.knap - 0.8, -2.0, 0], 34), lit: 'ksTab', look: { p: 6 }, scene: 'knap',
    fig: "Jadual knapsack 0/1",
  },
  {
    kicker: '7.7', title: "P dan NP", sub: "mudah disemak, sukar diselesaikan?",
    body: `
      <p class="lede">Setiap algoritma dalam buku ini berjalan dalam <b>masa polinomial</b>, O(n<sup>k</sup>) untuk suatu k tetap. Masalah yang mempunyai algoritma sebegitu membentuk kelas <b>P</b>. Sesetengah masalah menentang setiap percubaan.</p>
      <p><b>Pewarnaan-3:</b> warnakan bucu sesebuah graf dengan tiga warna supaya tiada tepi yang menyambung dua bucu berwarna sama. Tiada sesiapa yang tahu cara pantas untuk mencarinya. Mencuba semua pewarnaan bermakna 3<sup>n</sup>: ${n0(M.tries(M.NV))} untuk ${M.NV} bucu ini, kira-kira ${lead(M.tries(100))} untuk 100.</p>
      <p>Tetapi pewarnaan yang dicadangkan mudah untuk <b>disemak</b>: lihat setiap tepi sekali. Rajah menyemak kesemua ${M.CE.length} tepi.</p>
      ${pre(M.VERIFY)}
      <p>Masalah yang jawapannya boleh disemak dalam masa polinomial membentuk kelas <b>NP</b>. Setiap masalah dalam P berada dalam NP. Masalah <b>NP-lengkap</b> ialah yang paling sukar dalam NP: algoritma pantas untuk mana-mana satu daripadanya akan memberikan algoritma pantas untuk semuanya. Stephen Cook membuktikan yang pertama pada 1971 (kebolehpuasan Boolean), dan Richard Karp menunjukkan 21 lagi pada 1972, termasuk pewarnaan graf; versi keputusan bagi knapsack dan pedagang bergerak juga NP-lengkap.</p>
      <p>Sama ada <b>P = NP</b>, iaitu sama ada setiap masalah yang mudah disemak juga mudah diselesaikan, ialah persoalan terbuka terbesar dalam sains komputer, dengan Hadiah Millennium Clay bernilai $1,000,000. Kebanyakan orang percaya P ≠ NP. Dalam amalan, masalah NP-lengkap diatasi dengan algoritma eksponen yang pantas pada input lazim, dengan penghampiran, atau dengan heuristik.</p>
`,
    cam: cam([ST.pnp, -2.4, 0], 28), lit: 'npGraph', look: { p: 7 }, scene: 'pnp',
    fig: "Menyemak pewarnaan-3",
  },
];

const nowFacts = key => s => M.at(s, key).cur.ro.split('\n').map((l, i) => [i ? '' : 'now', l]);
export const PLATES = {
  cvTab: { text: `Jadual LCS bagi ${M.LX} dan ${M.LY}. Sel biru ialah padanan; jawapannya ialah sel kanan bawah.`, facts: () => [['length', M.LC.len], ["satu LCS", M.LC.str]] },
  pwCalls: { text: "Setiap panggilan meminta kuasa dengan n dibahagi dua (dibundarkan ke bawah).", facts: () => M.PW.calls.map(c => [`power(${M.PX}, ${c.n})`, n0(c.val)]) },
  pwVals: { text: "Jawapan semasa naik semula: dikuasaduakan, didarab x sekali lagi apabila n ganjil.", facts: nowFacts('power') },
  grIv: { text: "Permintaan mesyuarat pada garis masa, diisih mengikut masa tamat. Yang biru ditempah; yang gelap bertindih dengan yang telah ditempah. Garis merah ialah masa bilik itu bebas seterusnya.", facts: nowFacts('greedy') },
  coBest: { text: "best[a]: bilangan syiling paling sedikit yang membentuk a. Setiap sel membaca sel yang satu syiling ke belakang (biru).", facts: () => M.MC.best.map((b, a) => [`best[${a}]`, b]) },
  coGreedy: { text: "Pertukaran tamak: sentiasa syiling terbesar yang muat.", facts: () => [['greedy', `${M.GC.join(' + ')}: ${M.GC.length} syiling`], ['best', `${M.MC.used.join(' + ')}: ${M.MC.used.length} syiling`]] },
  fbTree: { text: "Setiap panggilan yang dibuat oleh fib(5), setiap cakera berlabel k untuk fib(k). Gelap: kerja yang sudah dibuat di tempat lain dalam pokok.", facts: () => [['calls', M.FT.nodes.length], ["dengan cache", M.FT.memo.size], ['fib(5)', M.fibVal(M.FN)]] },
  lcTab: { text: "L[i][j]: panjang LCS bagi i huruf pertama (ke bawah) dan j huruf pertama (melintang).", facts: nowFacts('lcs') },
  ksTab: { text: "K[i][c]: nilai terbaik menggunakan i item pertama dengan kapasiti c.", facts: nowFacts('knap') },
  npGraph: { text: "Satu pewarnaan-3 yang dicadangkan (merah, biru, gelap). Menyemaknya memerlukan satu pandangan bagi setiap tepi.", facts: () => [['vertices', M.NV], ["tepi disemak", M.CE.length], ["pewarnaan untuk dicuba", n0(M.tries(M.NV))], ["yang sah", M.colorings(M.CV, M.CE)]] },
};
