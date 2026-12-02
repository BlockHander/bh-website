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
    kicker: "Bab 5", title: "Isihan", sub: "menyusun n item dalam tertib",
    body: `
      <p class="lede"><b>Pengisihan</b> menyusun suatu jujukan dalam tertib. Ia masalah yang paling banyak dikaji dalam pengkomputeran, kerana begitu banyak perkara lain menjadi mudah setelah data terisih: carian binari, mencari pendua, median, menggabungkan dua senarai.</p>
      <p>Rajah ialah teras <b>isihan pantas</b>: satu <b>partisi</b>. Unsur terakhir, ${M.PART.at(-1)}, ialah <b>pangsi</b>. Satu lintasan dengan dua indeks menggerakkan setiap unsur yang lebih kecil daripadanya ke bahagian kiri (biru), kemudian menjatuhkan pangsi di antara dua bahagian itu:</p>
      ${pre(M.PARTITION)}
      <p>${list(M.PART)} menjadi ${list(M.PART_RUN.a)} selepas ${M.PART_RUN.cmp} perbandingan. Pangsi kini berada pada indeks ${M.PART_RUN.at}, tempat akhirnya, dan tiada sisi yang perlu melihat sisi yang lain lagi.</p>
      <p>Bab ini mengisih dengan perbandingan, menggunakan isihan sisipan (5.1), isihan gabung (5.2), isihan pantas (5.3–5.4) dan isihan tumpukan (5.5); membuktikan tiada isihan perbandingan yang dapat mengatasi n log n (5.6); kemudian mengatasinya dengan tidak membandingkan (5.7), dan membandingkan semuanya (5.8).</p>
`,
    cam: cam([ST.cover, -1.7, 0], 28), lit: 'cvArr', look: { p: 0 }, scene: 'cover',
    fig: "Satu partisi di sekeliling pangsi",
  },
  {
    kicker: '5.1', title: "Isihan sisipan", sub: "mudah, stabil, dan kuadratik",
    body: `
      <p class="lede"><b>Isihan sisipan</b> membesarkan bahagian terisih di sebelah kiri. Setiap langkah mengambil unsur seterusnya, iaitu <b>kunci</b>, dan menganjak unsur terisih yang lebih besar satu tempat ke kanan sehingga tempat kunci itu terbuka.</p>
      ${pre(M.INSERTION)}
      <p>Mengisih ${list(M.INS)} mengambil ${M.INS_RUN.cmp} perbandingan dan ${M.INS_RUN.shifts} anjakan. Setiap anjakan membetulkan satu <b>songsangan</b>, pasangan yang tidak dalam tertib, dan senarai ini mempunyai tepat ${M.INS_INV} daripadanya.</p>
      <p>Senarai dalam tertib terbalik mempunyai n(n − 1)/2 songsangan, jadi kes terburuk ialah <b>Θ(n²)</b>; senarai rawak mempunyai kira-kira n²/4 secara purata, masih Θ(n²). Senarai yang sudah terisih tidak mempunyai songsangan: Θ(n). Isihan sisipan pantas pada input kecil atau hampir terisih, itulah sebabnya isihan pustaka menggunakannya untuk larian pendek.</p>
      <p>Ia mengisih <b>di tempat</b> (memori tambahan O(1)) dan <b>stabil</b>: kunci yang sama mengekalkan tertib asalnya, kerana kunci hanya bergerak melepasi yang benar-benar lebih besar. Kestabilan penting apabila mengisih rekod mengikut satu medan demi satu medan, katakan mengikut nama dan kemudian gred.</p>
`,
    cam: cam([ST.insertion + 0.6, -0.6, 0], 22), lit: 'isArr', look: { p: 1 }, scene: 'insertion',
    fig: "Isihan sisipan, kunci demi kunci",
  },
  {
    kicker: '5.2', title: "Isihan gabung", sub: "bahagi, isih, gabung",
    body: `
      <p class="lede"><b>Isihan gabung</b> membahagikan senarai kepada dua, mengisih setiap separuh secara rekursif, dan <b>menggabungkan</b> dua separuh terisih itu. Senarai satu unsur sudah terisih.</p>
      ${pre(M.MERGE)}
      <p>Penggabungan hanya memerlukan dua unsur hadapan: ambil yang lebih kecil, majukan sisi itu, ulang. Menggabungkan ${list(M.ML)} dengan ${list(M.MR)} memberikan ${list(M.MERGED.out)} dalam ${M.MERGED.cmp} perbandingan; tidak pernah lebih daripada n − 1, kerana setiap perbandingan mengeluarkan satu unsur. Menggunakan ≤ (ambil dari kiri apabila sama) menjadikan isihan gabung <b>stabil</b>.</p>
      <p>Pokok rekursi (1.5) mempunyai log₂ n aras yang masing-masing melakukan n kerja: <b>Θ(n log n) dalam setiap kes</b>, terbaik, terburuk dan purata. Harganya ialah memori: menggabungkan ke dalam senarai baharu memerlukan ruang tambahan <b>Θ(n)</b>.</p>
      <p>Isihan gabung juga isihan yang semula jadi untuk senarai terpaut dan untuk data yang terlalu besar untuk memori (<b>pengisihan luaran</b>): ia hanya membaca setiap larian dari depan ke belakang. Isihan Python (Timsort) dan isihan Java untuk objek ialah isihan gabung yang memanfaatkan larian yang sudah tersusun.</p>
`,
    cam: cam([ST.merge - 0.6, -1.6, 0], 28), lit: 'mgOut', look: { p: 2 }, scene: 'merge',
    fig: "Menggabungkan dua separuh terisih",
  },
  {
    kicker: '5.3', title: "Isihan pantas", sub: "partisi, kemudian rekursi",
    body: `
      <p class="lede"><b>Isihan pantas</b> membuat partisi di sekeliling pangsi, yang meletakkan pangsi pada tempat akhirnya, kemudian mengisih kedua-dua sisi secara rekursif. Tiada penggabungan diperlukan: apabila kedua-dua sisi terisih, begitu juga keseluruhannya.</p>
      ${pre(M.QUICK)}
      <p>Rajah mengisih ${list(M.QS)}: setiap partisi (satu demi satu, julatnya dinamakan) menyelesaikan satu pangsi dengan warna biru, dan julat satu unsur sudah siap. Seluruh isihan mengambil ${M.QS_RUN.cmp} perbandingan.</p>
      <p>Apabila pangsi membahagi kira-kira separuh, rekursi sedalam log₂ n aras dengan kira-kira n perbandingan bagi setiap aras: <b>Θ(n log n)</b>. Pada input rawak, itulah kes jangkaan: kira-kira 2n ln n ≈ 1.39 n log₂ n perbandingan.</p>
      <p>Isihan pantas mengisih di tempat (hanya tindanan rekursi, O(log n) apabila pembahagian seimbang), dan gelung dalamnya ialah imbasan yang padat, jadi dalam amalan ia biasanya isihan perbandingan yang paling pantas. Ia <b>tidak stabil</b>: pertukaran membawa unsur melepasi yang sama. Isihan Java untuk jenis primitif ialah isihan pantas (dengan dua pangsi).</p>
`,
    cam: cam([ST.quick + 0.1, -0.6, 0], 26), lit: 'qsArr', look: { p: 3 }, scene: 'quick',
    fig: "Isihan pantas, partisi demi partisi",
  },
  {
    kicker: '5.4', title: "Kes terburuk isihan pantas", sub: "pangsi yang buruk, dan yang rawak",
    body: `
      <p class="lede">Isihan pantas hanya sebaik pangsinya. Jika pangsi sentiasa unsur terbesar (atau terkecil), satu sisi mendapat n − 1 unsur dan yang satu lagi tiada.</p>
      <p>Mengambil unsur terakhir sebagai pangsi berbuat tepat demikian pada <b>input yang sudah terisih</b>. Pada ${list(M.SORTED)} setiap partisi hanya membuang pangsinya: ${M.WORST_N - 1} + ${M.WORST_N - 2} + … + 1 = ${M.WORST.cmp} perbandingan, n(n − 1)/2, berbanding ${M.TYPICAL.cmp} untuk ${list(M.QS)} yang dikocok. Rekursi sedalam n − 1 aras.</p>
      <p>Pada n = ${M.BIG_N.toLocaleString('en-US')}: input terisih memerlukan ${M.BIG_SORTED.cmp.toLocaleString('en-US')} perbandingan dan rekursi sedalam ${M.BIG_SORTED.depth} (cukup untuk mencapai had rekursi lalai Python iaitu 1,000), manakala input terkocok memerlukan ${M.BIG_SHUF.cmp.toLocaleString('en-US')}.</p>
      <p>Penyelesaiannya memilih pangsi supaya tiada input tetap yang buruk: <b>pangsi rawak</b> (Θ(n log n) jangkaan pada <b>setiap</b> input; nasib malang, bukan data yang buruk, diperlukan untuk kes terburuk), atau <b>median tiga</b> (pertama, tengah, terakhir). Merekursi sisi yang lebih kecil dahulu mengekalkan tindanan O(log n). <b>Introsort</b> (pelaksanaan lazim std::sort C++) beralih kepada isihan tumpukan jika rekursi terlalu dalam, menjamin O(n log n).</p>
`,
    cam: cam([ST.worst - 1.0, 0, 0], 28), lit: 'wsArr', look: { p: 4 }, scene: 'worst',
    fig: "Isihan pantas pada input terisih",
  },
  {
    kicker: '5.5', title: "Isihan tumpukan", sub: "satu tumpukan, dikosongkan dari atas",
    body: `
      <p class="lede"><b>Isihan tumpukan</b> menukar tatasusunan kepada <b>tumpukan-maks</b> (4.6) di tempat, kemudian berulang kali menukar maksimum pada punca ke hujung tatasusunan, mengecilkan tumpukan satu, dan menurunkan punca baharu.</p>
      ${pre(M.HEAPSORT)}
      <p>Rajah mengisih ${list(M.HS)}. Membina tumpukan ialah O(n) (4.7). Setiap n − 1 pengeluaran menurunkan paling banyak log₂ n aras, jadi isihan tumpukan ialah <b>Θ(n log n) dalam kes terburuk</b>, mengisih <b>di tempat</b> dengan memori tambahan O(1), dan tidak memerlukan rekursi. Di sini ia membuat ${M.HS_RUN.cmp} perbandingan.</p>
      <p>Ia mempunyai jaminan isihan gabung tanpa memori tambahan, dan digunakan di tempat jaminan itu penting (pilihan sandaran introsort, sistem terbenam). Dalam amalan ia lebih perlahan daripada isihan pantas, kerana penurunan melompat antara bahagian tatasusunan yang berjauhan, yang ditangani dengan buruk oleh cache. Ia tidak stabil.</p>
`,
    cam: cam([ST.heapsort, -0.8, 0], 27), lit: 'hsArr', look: { p: 5 }, scene: 'heapsort',
    fig: "Isihan tumpukan: bina, kemudian keluarkan",
  },
  {
    kicker: '5.6', title: "Had bawah", sub: "mengapa isihan perbandingan memerlukan n log n",
    body: `
      <p class="lede">Bolehkah mana-mana isihan yang hanya membandingkan unsur mengatasi n log n? Tidak. Setiap isihan perbandingan, pada input bersaiz n, boleh dilukis sebagai <b>pokok keputusan</b>: setiap nod dalam ialah satu perbandingan, setiap cabang satu jawapan, setiap daun satu tertib.</p>
      <p>Rajah ialah pokok keputusan untuk tiga unsur a, b, c. Untuk a = ${M.DT_IN.a}, b = ${M.DT_IN.b}, c = ${M.DT_IN.c}, jawapan menuju ke daun c &lt; a &lt; b selepas ${M.DT.out.length} perbandingan. Menjalankan isihan pada input ialah mengikut satu laluan dari punca ke daun, jadi bilangan perbandingan kes terburuk ialah ketinggian pokok.</p>
      <p>Isihan yang betul mesti dapat mengeluarkan setiap satu daripada n! tertib, jadi pokoknya mempunyai sekurang-kurangnya n! daun. Pokok binari berketinggian h mempunyai paling banyak 2<sup>h</sup> daun, jadi</p>
      <p class="eq">2<sup>h</sup> ≥ n!   so   h ≥ log₂(n!) = Ω(n log n)</p>
      <p>kerana separuh faktor yang lebih besar dalam n! masing-masing sekurang-kurangnya n/2, n! ≥ (n/2)<sup>n/2</sup>.</p>
      <table class="data"><tr><th>n</th><th>⌈log₂ n!⌉: perbandingan yang diperlukan</th><th>n log₂ n</th></tr>${M.LB_N.map(n => `<tr><td>${n.toLocaleString('en-US')}</td><td>${Math.ceil(M.log2fact(n)).toLocaleString('en-US')}</td><td>${Math.round(n * Math.log2(n)).toLocaleString('en-US')}</td></tr>`).join('')}</table>
      <p>Jadi isihan gabung dan isihan tumpukan ialah <b>optimum secara asimptot</b> antara isihan perbandingan. Batas itu tidak mengatakan apa-apa tentang isihan yang melihat ke dalam kunci.</p>
`,
    cam: cam([ST.bound + 0.4, -0.2, 0], 22), lit: 'dtTree', look: { p: 6 }, scene: 'bound',
    fig: "Pokok keputusan untuk tiga unsur",
  },
  {
    kicker: '5.7', title: "Mengisih tanpa membandingkan", sub: "isihan bilangan dan isihan radiks",
    body: `
      <p class="lede">Jika kunci ialah integer kecil, isihan boleh menggunakannya sebagai indeks dan bukan membandingkannya, dan mengatasi n log n.</p>
      ${pre(M.COUNTING)}
      <p><b>Isihan bilangan</b> mengira berapa kali setiap nilai 0 … k − 1 muncul, kemudian menulisnya mengikut tertib: <b>Θ(n + k)</b>. Ia linear apabila k ialah O(n), dan tidak berguna apabila k amat besar (integer 32-bit memerlukan 2³² pembilang). Versi yang meletakkan keseluruhan rekod mengikut jumlah berjalan adalah stabil.</p>
      ${pre(M.RADIX_CODE)}
      <p><b>Isihan radiks</b> mengisih satu digit pada satu masa, <b>digit paling tidak bererti dahulu</b>, dengan isihan stabil untuk setiap digit. Rajah mengisih ${list(M.RADIX)}: mengikut satu ia menjadi ${list(M.RADIX_RUN[0].a)}, mengikut puluh ${list(M.RADIX_RUN[1].a)}, mengikut ratus ${list(M.RADIX_RUN[2].a)}. Setiap pas mengekalkan tertib pas sebelumnya antara digit yang sama, itulah sebabnya pas-pas itu bergabung menjadi isihan penuh.</p>
      <p>Dengan d digit dalam asas b, isihan radiks berharga <b>Θ(d(n + b))</b>: linear dalam n untuk kunci berpanjang tetap. Ia mengisih integer, rentetan berpanjang tetap dan tarikh; ia tidak dapat mengisih mengikut perbandingan sewenang-wenangnya.</p>
`,
    cam: cam([ST.radix, -0.3, 0], 27), lit: 'rxBk', look: { p: 7 }, scene: 'radix',
    fig: "Isihan radiks, digit demi digit",
  },
  {
    kicker: '5.8', title: "Memilih isihan", sub: "setiap algoritma pada input yang sama",
    body: `
      <p class="lede">Rajah mengisih ${M.RACE_N} nilai terkocok yang sama dengan setiap algoritma bab ini, mengira perbandingan: isihan sisipan ${R.ins.cmp}, isihan gabung ${R.mrg.cmp}, isihan pantas ${R.qck.cmp}, isihan tumpukan ${R.hp.cmp}. Isihan pantas pada nilai yang sama yang sudah terisih: ${R.qsw.cmp}. Sebagai rujukan, n log₂ n = ${M.RACE_NLOGN} dan had bawah ⌈log₂ ${M.RACE_N}!⌉ = ${M.RACE_LB}.</p>
      <table class="data"><tr><th>isihan</th><th>terbaik</th><th>purata</th><th>terburuk</th><th>memori tambahan</th><th>stabil</th></tr>
        <tr><td>sisipan</td><td>Θ(n)</td><td>Θ(n²)</td><td>Θ(n²)</td><td>O(1)</td><td>ya</td></tr>
        <tr><td>gabung</td><td>Θ(n log n)</td><td>Θ(n log n)</td><td>Θ(n log n)</td><td>Θ(n)</td><td>ya</td></tr>
        <tr><td>pantas</td><td>Θ(n log n)</td><td>Θ(n log n)</td><td>Θ(n²)</td><td>tindanan O(log n)</td><td>tidak</td></tr>
        <tr><td>tumpukan</td><td>Θ(n log n)</td><td>Θ(n log n)</td><td>Θ(n log n)</td><td>O(1)</td><td>tidak</td></tr>
        <tr><td>bilangan / radiks</td><td colspan="3">Θ(n + k) / Θ(d(n + b))</td><td>Θ(n + k)</td><td>ya</td></tr></table>
      <p>Perbandingan bukan keseluruhan kos (gerakan isihan pantas murah dan mesra cache), tetapi bentuknya betul: isihan kuadratik kalah teruk apabila n membesar. Dalam amalan, gunakan isihan terbina dalam bahasa itu; ketahui jaminan yang diberikannya (sorted dalam Python stabil dan O(n log n)), dan gunakan isihan masa linear hanya apabila kunci ialah integer kecil.</p>
`,
    cam: cam([ST.race - 1.6, -0.8, 0], 29), lit: 'rcBars', look: { p: 8 }, scene: 'race',
    fig: "Perbandingan, setiap isihan, satu input",
  },
];

const nowFacts = key => s => M.at(s, key).cur.ro.split('\n').map((l, i) => [i ? '' : 'now', l]);
export const PLATES = {
  cvArr: { text: "Partisi Lomuto: i (biru) menandakan hujung bahagian yang lebih kecil, j (merah) mengimbas. Unsur yang lebih kecil ditukar ke i.", facts: nowFacts('cover') },
  isArr: { text: "Isihan sisipan: kunci (merah) terangkat keluar, unsur terisih yang lebih besar beranjak ke kanan, dan ia jatuh ke dalam lubang.", facts: () => [['comparisons', M.INS_RUN.cmp], ['shifts', M.INS_RUN.shifts], ['inversions', M.INS_INV]] },
  mgIn: { text: "Dua separuh terisih. i dan j menuding pada unsur hadapan mereka; hanya kedua-duanya yang pernah dibandingkan.", facts: nowFacts('merge') },
  mgOut: { text: "Output yang digabungkan, dibina dari kiri ke kanan.", facts: () => [['result', list(M.MERGED.out)], ['comparisons', M.MERGED.cmp]] },
  qsArr: { text: "Isihan pantas: setiap partisi menetapkan pangsinya (biru) dan membahagikan julat kepada dua.", facts: nowFacts('quick') },
  wsArr: { text: "Input terisih dengan unsur terakhir sebagai pangsi: setiap partisi mengupas satu unsur.", facts: () => [["perbandingan, terisih", M.WORST.cmp], ["perbandingan, terkocok", M.TYPICAL.cmp], ["n(n − 1)/2", M.worstCmp(M.WORST_N)]] },
  hsTree: { text: "Bahagian tumpukan tatasusunan, dilukis sebagai pokok. Punca sentiasa unsur terbesar yang tinggal.", facts: nowFacts('heapsort') },
  hsArr: { text: "Tatasusunan itu sendiri. Bahagian terisih (biru) bertambah dari hujung kanan.", facts: () => [['input', list(M.HS)], ['comparisons', M.HS_RUN.cmp]] },
  dtTree: { text: "Setiap bujur ialah satu perbandingan; setiap daun satu tertib. Satu larian isihan ialah satu laluan; 3! = 6 daun memaksa ketinggian ≥ 3.", facts: () => [['leaves', 6], ['height', 3], ["⌈log₂ 3!⌉", Math.ceil(M.log2fact(3))]] },
  rxArr: { text: "Senarai, dikumpul daripada baldi mengikut tertib selepas setiap pas.", facts: nowFacts('radix') },
  rxBk: { text: "Sepuluh baldi, satu bagi setiap nilai digit. Unsur masuk mengikut tertib, jadi setiap pas stabil.", facts: () => M.RADIX_RUN.map((p, d) => [['ones', 'tens', 'hundreds'][d], p.a.join(' ')]) },
  rcBars: { text: `Perbandingan yang dibuat oleh setiap algoritma semasa mengisih ${M.RACE_N} nilai terkocok yang sama.`, facts: () => M.RACE.map(r => [r.name, r.cmp]) },
};
