// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every count, chance and amount comes from model.js (the toy blocks are mined there for real).
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const pre = (lines, { r = [], b = [] } = {}) => `<pre class="code">${lines.map((l, i) => r.includes(i) ? `<span class="r">${esc(l)}</span>` : b.includes(i) ? `<span class="b">${esc(l)}</span>` : esc(l)).join('\n')}</pre>`;
const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const n0 = v => v.toLocaleString('en-US');
const pc = (v, d = 1) => `${(100 * v).toFixed(d)}%`;
const at = (s, k) => M.T(s, k);
const W = M.WINDOWS;

export const PAGES = [
  {
    kicker: "Bab 4", title: "Bukti kerja", sub: "kesepakatan yang dibeli dengan komputasi",
    body: `
      <p class="lede">Siapa yang berhak menambahkan blok berikutnya? Jika jawabannya “siapa saja yang meminta”, penyerang bisa membuat sejuta node palsu dan mengalahkan suara semua orang (<b>serangan Sybil</b>). Bitcoin justru meminta sesuatu yang tidak bisa dipalsukan: <b>komputasi</b>.</p>
      <p>Untuk membuat blok, seorang <b>penambang</b> harus menemukan header yang hash-nya di bawah sebuah <b>target</b>. Karena hash tampak acak (dan SHA-256 ramah teka-teki, 1.6), satu-satunya cara adalah mencoba: ubah <b>nonce</b>, hash, bandingkan, ulangi.</p>
      <p>Pada gambar, setiap percobaan jatuh di suatu tempat pada jalur semua hash yang mungkin. Target hanya menerima hash yang diawali ${M.ZEROS} digit heks nol, peluang 1 banding 16<sup>${M.ZEROS}</sup> = ${n0(M.EXPECT)} per percobaan. Blok mainan ini ditemukan pada percobaan ${n0(M.MINED[0].tries)}:</p>
      ${pre([`${M.MINED[0].data}${M.MINED[0].nonce}`, `→ ${M.MINED[0].hash}`], { r: [1] })}
      <p>Menemukan nonce membutuhkan ${n0(M.MINED[0].tries)} hash; memeriksanya hanya satu. Ketidaksimetrisan itulah intinya: blok mahal dibuat dan murah diverifikasi. Bab ini membahas tingkat kesulitan (4.1), waktu (4.2), penyesuaian ulang (4.3), fork (4.4), serangan (4.5) dan imbalan yang membayar semuanya (4.6).</p>`,
    cam: { target: [ST.pow - 4, 1.6, 0], az: -4, el: 22, dist: 90 }, lit: 'target', look: {}, scene: 'pow',
    fig: "Percobaan yang jatuh pada jalur semua hash",
  },
  {
    kicker: '4.1', title: "Target dan tingkat kesulitan", sub: "berapa banyak percobaan yang dibutuhkan sebuah blok",
    body: `
      <p class="lede">Jika hash adalah bilangan acak dari 0 sampai 2<sup>256</sup> − 1, peluang satu percobaan jatuh di bawah target <i>T</i> adalah sekitar <i>T</i>/2<sup>256</sup>. Jadi sebuah blok rata-rata membutuhkan</p>
      <div class="eq">${tex(String.raw`\text{expected tries} = \frac{2^{256}}{T}`)}</div>
      <p>Setiap digit heks nol tambahan yang dibutuhkan membagi <i>T</i> dengan 16 dan melipatkan pekerjaan 16 kali. Gambar ini menambang ${M.NBLK} blok mainan dengan ${M.ZEROS} nol: percobaannya ${M.MINED.map(m => n0(m.tries)).join(', ')}, rata-rata ${n0(Math.round(M.MEAN_TRIES))} dibanding yang diharapkan ${n0(M.EXPECT)}. Setiap percobaan adalah lemparan koin baru, jadi ada blok yang cepat dan ada yang membutuhkan beberapa kali lipat rata-rata.</p>
      <p>Bitcoin menyatakan target pada bidang <b>bits</b> 4 byte di header. <b>Tingkat kesulitan</b> <i>D</i> membandingkannya dengan target termudah yang diizinkan (kesulitan 1, bits 0x1d00ffff), yang membutuhkan sekitar 2<sup>32</sup> ≈ ${n0(Math.round(M.D1_TRIES / 1e6) * 1e6)} percobaan. Pada kesulitan <i>D</i>, sebuah blok membutuhkan sekitar <i>D</i> × 2<sup>32</sup> hash.</p>
      <p>Penambangan saat ini dilakukan oleh chip khusus (ASIC) yang hanya menghitung SHA-256 ganda, terorganisasi dalam <b>pool</b> yang membagi imbalan menurut kerja yang ditunjukkan setiap anggota.</p>`,
    cam: { target: [ST.tries, 3.8, -1], az: -2, el: 6, dist: 52 }, lit: 'triebars', look: {}, scene: 'tries',
    fig: "Enam blok mainan, ditambang: percobaan per blok",
  },
  {
    kicker: '4.2', title: "Waktu blok itu acak", sub: "waktu tunggu eksponensial",
    body: `
      <p class="lede">Jutaan percobaan independen per detik, masing-masing dengan peluang sangat kecil, membentuk <b>proses Poisson</b>: blok datang secara acak dengan laju rata-rata. Waktu tunggu blok berikutnya bersifat <b>eksponensial</b>.</p>
      <div class="eq">${tex(String.raw`P(\text{wait} > t) = e^{-t/${M.MEAN}}`)}</div>
      <p>Dengan rata-rata ${M.MEAN} menit, peluang menunggu lebih dari 30 menit adalah e<sup>−3</sup> ≈ ${pc(M.P30)}, sehingga hal itu terjadi beberapa kali sehari. Blok yang datang dalam semenit setelah blok terakhir punya peluang 1 − e<sup>−0.1</sup> ≈ ${pc(M.P1)}. Separuh dari semua waktu tunggu lebih pendek dari ${M.MEDIAN.toFixed(1)} menit (${M.MEAN} ln 2), yaitu median.</p>
      <p>Proses ini tidak punya ingatan: jika tidak ada blok selama 20 menit, waktu tunggu yang diharapkan dari sekarang tetap ${M.MEAN} menit. Penambang tidak “hampir” mendapat blok; setiap percobaan mulai dari awal.</p>
      <p>Keacakan itulah yang membuat undian ini adil: penambang dengan 5% daya hash menemukan sekitar 5% blok, tanpa ada yang mengoordinasikan giliran siapa.</p>`,
    cam: { target: [ST.expo, 3.4, -1], az: -2, el: 6, dist: 50 }, lit: 'tail', look: {}, scene: 'expo',
    fig: "Menit sampai blok berikutnya",
  },
  {
    kicker: '4.3', title: "Penyesuaian ulang", sub: "menjaga blok berjarak sepuluh menit",
    body: `
      <p class="lede">Lebih banyak penambang berarti lebih banyak hash per detik, sehingga blok datang lebih cepat. Setiap ${n0(M.WINDOW)} blok, setiap node menghitung ulang target agar ${n0(M.WINDOW)} blok berikutnya memakan waktu dua minggu (${n0(M.WINDOW)} × ${M.MEAN} menit = ${n0(M.WINDOW_MIN)} menit).</p>
      <div class="eq">${tex(String.raw`D_\text{new} = D_\text{old} \times \frac{${M.WINDOW_MIN.toLocaleString('en-US').replace(',', '{,}')}\ \text{min}}{\text{actual minutes}}`)}</div>
      <p>Menit sebenarnya adalah waktu yang dipakai ${n0(M.WINDOW)} blok terakhir. Perubahannya dibatasi pada faktor ${M.CLAMP} ke kedua arah. Pada gambar, daya hash naik seperempat pada jendela 3: blok datang setiap ${W[2].interval.toFixed(0)} menit. Penyesuaian ulang menaikkan kesulitan menjadi ${W[3].d.toFixed(2)} dan jaraknya kembali ke ${W[3].interval.toFixed(0)}. Ketika daya hash turun menjadi ${M.POWER[5]} dari awal pada jendela 6, blok melambat menjadi ${W[5].interval.toFixed(1)} menit sampai penyesuaian berikutnya.</p>
      ${tbl(['window', "daya hash", 'difficulty', "menit per blok"], W.map((w, i) => [i + 1, `×${w.h}`, w.d.toFixed(2), w.interval.toFixed(1)]))}
      <p>Setiap node menghitung target baru yang sama dari cap waktu di rantai, jadi tidak ada yang perlu mengumumkannya.</p>`,
    cam: { target: [ST.retarget, 3.4, -1], az: -2, el: 6, dist: 52 }, lit: 'interval', look: {}, scene: 'retarget',
    fig: "Kesulitan menyusul daya hash",
  },
  {
    kicker: '4.4', title: "Fork dan rantai terberat", sub: "dua blok sekaligus",
    body: `
      <p class="lede">Kadang dua penambang menemukan blok pada tinggi yang sama dalam hitungan detik. Setiap blok menyebar ke sebagian jaringan, dan node berbeda pendapat tentang blok terbaru: sebuah <b>fork</b>.</p>
      <p>Aturan yang menyelesaikannya: ikuti rantai dengan <b>kerja terakumulasi paling banyak</b> (secara informal, rantai terpanjang). Penambang terus menambang di atas blok yang pertama mereka lihat. Ketika blok berikutnya ditemukan di atas A, cabang A punya kerja lebih banyak, dan setiap node beralih ke sana.</p>
      <p>Blok B menjadi <b>basi</b> (stale, sering disebut yatim). Penambangnya kehilangan imbalan, dan transaksinya kembali ke mempool; sebagian besar juga ada di A dan sudah terkonfirmasi.</p>
      <p>Jadi blok terbaru belum final. Setiap blok yang dibangun di atasnya membuat peralihan makin kecil kemungkinannya; kedalaman sebuah blok adalah jumlah <b>konfirmasi</b>-nya.</p>
      <p>Perubahan aturan yang masih diterima node lama adalah <b>soft fork</b> (SegWit, 2017); yang mereka tolak adalah <b>hard fork</b>, yang dapat membelah rantai.</p>`,
    cam: { target: [ST.fork + 3, 0.6, 0], az: -4, el: 44, dist: 76 }, lit: 'blockB', look: {}, scene: 'fork',
    fig: "Fork diselesaikan oleh blok berikutnya",
  },
  {
    kicker: '4.5', title: "Konfirmasi dan serangan 51%", sub: "seberapa dalam yang aman?",
    body: `
      <p class="lede">Untuk membatalkan sebuah pembayaran, penyerang harus membangun secara privat rantai yang lebih panjang yang tidak memuatnya, mulai dari sebelum pembayaran itu, lalu menyalip rantai jujur. Dengan pangsa <i>q</i> dari daya hash melawan pihak jujur <i>p</i> = 1 − <i>q</i>, balapan ini adalah jalan acak.</p>
      <p>Jika <i>q</i> &lt; <i>p</i>, peluang untuk akhirnya menyusul dari tertinggal <i>z</i> blok adalah (<i>q</i>/<i>p</i>)<sup><i>z</i></sup>; whitepaper Bitcoin menambahkan kemajuan penyerang selama pedagang menunggu dan menghasilkan tabel ini untuk <i>q</i> = 0.1:</p>
      ${tbl(['z', 'P(attacker catches up)'], M.QTABLE.map(([z, p]) => [z, p.toFixed(7)]))}
      <p>Peluangnya turun secara eksponensial dengan setiap konfirmasi. Untuk berada di bawah 0.1%, pedagang membutuhkan <i>z</i> = ${M.Z01[0][1]} melawan 10% daya hash dan <i>z</i> = ${M.Z01[1][1]} melawan 30%. Aturan praktis yang umum adalah 6 konfirmasi, sekitar satu jam.</p>
      <p>Jika <i>q</i> ≥ ½, penyerang pasti akhirnya menyusul: <b>serangan 51%</b>. Bahkan begitu, ia hanya dapat membatalkan atau menyensor transaksi terbaru miliknya dan milik orang lain; ia tidak dapat memalsukan tanda tangan untuk membelanjakan koin orang lain.</p>`,
    cam: { target: [ST.race, 3.8, -1], az: -2, el: 6, dist: 50 }, lit: 'odds', look: {}, scene: 'race',
    fig: "Peluang penyerang menurut kedalaman",
  },
  {
    kicker: '4.6', title: "Imbalan dan pasokan", sub: "mengapa orang menambang",
    body: `
      <p class="lede">Transaksi pertama di setiap blok, yaitu <b>coinbase</b>, tidak punya input: ia membayar penambang <b>subsidi blok</b> (koin baru) ditambah semua biaya di blok itu.</p>
      <p>Subsidi dimulai dari 50 koin dan berkurang separuh setiap ${n0(M.HALVING)} blok, sekitar setiap ${M.YEARS_PER_ERA.toFixed(0)} tahun: menjadi ${M.HALVINGS.map(([y, s]) => `${s} in ${y}`).join(', ')}. Menjumlahkan setiap era dalam satoshi utuh (setiap pengurangan separuh dibulatkan ke bawah) menghasilkan total yang akan pernah ada:</p>
      ${pre([`${M.supplyStr} coins`], { b: [0] })}
      <p>sedikit di bawah 21 juta. Subsidi mencapai nol setelah ${M.ERAS.length - 1} kali pengurangan separuh, sekitar tahun 2140; sesudah itu, penambang hanya dibayar dari biaya.</p>
      <p>Imbalan inilah yang membuat penambangan jujur menjadi strategi terbaik: penambang dengan sebagian besar daya hash mendapat lebih banyak dengan memperpanjang rantai daripada menyerangnya, karena serangan akan merusak nilai imbalannya sendiri. Koin baru baru dapat dibelanjakan setelah 100 blok lagi, sehingga imbalan dari blok yang akhirnya basi tidak pernah dibelanjakan.</p>`,
    cam: { target: [ST.supply - 0.5, 3.6, -1], az: -2, el: 6, dist: 70 }, lit: 'subsidy', look: {}, scene: 'supply',
    fig: "Subsidi berkurang separuh, pasokan mendatar",
  },
];

export const PLATES = {
  miner: { text: "Seorang penambang: membangun header, lalu meng-hash-nya dengan nonce demi nonce.", facts: s => [['nonce', M.TRIES[M.powAt(at(s, 'pow')).k].nonce]] },
  hashes: { text: "Setiap hash yang mungkin, dari terkecil ke terbesar. Setiap percobaan jatuh di suatu tempat secara acak.", facts: s => [["percobaan ini", `${M.TRIES[M.powAt(at(s, 'pow')).k].hash.slice(0, 12)}…`]] },
  target: { text: `Target: hanya hash di bawahnya yang dihitung. Di sini, 1 dari ${n0(M.EXPECT)} percobaan.`, facts: () => [["nol yang dibutuhkan", M.ZEROS], ["peluang per percobaan", `1 dari ${n0(M.EXPECT)}`]] },
  triebars: { text: "Berapa nonce yang dibutuhkan setiap blok mainan. Setiap percobaan independen, jadi jumlahnya sangat bervariasi.", facts: () => M.MINED.map((m, i) => [`block ${i + 1}`, n0(m.tries)]) },
  expect: { text: "Jumlah percobaan yang diharapkan: 16 untuk setiap digit heks nol yang dibutuhkan.", facts: () => [['expected', n0(M.EXPECT)], ["rata-rata di sini", n0(Math.round(M.MEAN_TRIES))]] },
  density: { text: `Kepadatan eksponensial waktu tunggu blok berikutnya, rata-rata ${M.MEAN} menit.`, facts: () => [['median', `${M.MEDIAN.toFixed(1)} min`]] },
  tail: { text: "Area yang diarsir: peluang menunggu lebih lama dari t.", facts: s => { const x = M.expoAt(at(s, 'expo')).x; return [['t', `${x.toFixed(0)} min`], ['chance', pc(M.pLonger(x))]]; } },
  interval: { text: "Menit per blok pada setiap jendela 2016 blok.", facts: () => W.map((w, i) => [`window ${i + 1}`, `${w.interval.toFixed(1)} min`]) },
  power: { text: "Total daya hash, relatif terhadap jendela pertama.", facts: () => M.POWER.map((h, i) => [`window ${i + 1}`, `×${h}`]) },
  mainchain: { text: "Rantai yang disepakati sampai titik fork.", facts: () => [['height', M.FORK_H]] },
  blockA: { text: "Blok A: cabang yang mendapat blok berikutnya, sehingga menang.", facts: () => [['status', "dalam rantai"]] },
  blockB: { text: "Blok B: sah, tetapi berada di cabang dengan kerja lebih sedikit. Transaksinya kembali ke mempool.", facts: () => [['status', 'stale']] },
  next: { text: "Blok berikutnya, dibangun di atas A: cabang A kini punya kerja terakumulasi lebih banyak.", facts: () => [['height', M.FORK_H + 2]] },
  odds: { text: "Rumus Nakamoto: peluang penyerang dengan pangsa q pernah menyalip dari tertinggal z blok.", facts: s => { const z = Math.round(M.raceAt(at(s, 'race')).z); return M.QS.map(q => [`q = ${q}, z = ${z}`, M.catchUp(q, z).toFixed(6)]); } },
  zdot: { text: "Kedalaman pilihan pedagang: berapa blok di atas pembayaran.", facts: s => [['z', Math.round(M.raceAt(at(s, 'race')).z)]] },
  subsidy: { text: "Koin baru per blok: 50, berkurang separuh setiap 210,000 blok.", facts: () => M.ERAS.slice(0, 6).map((e, i) => [`era ${i + 1}`, e.sub / M.SAT]) },
  total: { text: "Semua koin yang pernah diterbitkan, dijumlahkan dalam satoshi utuh.", facts: () => [['limit', M.supplyStr]] },
};
