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
    kicker: "Bab 4", title: "Bukti kerja", sub: "persetujuan yang dibeli dengan pengiraan",
    body: `
      <p class="lede">Siapa yang berhak menambah blok seterusnya? Jika jawapannya “sesiapa yang meminta”, penyerang boleh membuat sejuta nod palsu dan mengatasi undi semua orang (<b>serangan Sybil</b>). Bitcoin sebaliknya meminta sesuatu yang tidak boleh dipalsukan: <b>pengiraan</b>.</p>
      <p>Untuk membuat blok, <b>pelombong</b> mesti menemui pengepala yang hashnya di bawah <b>sasaran</b>. Oleh sebab hash kelihatan rawak (dan SHA-256 mesra teka-teki, 1.6), satu-satunya cara ialah mencuba: ubah <b>nonce</b>, hash, bandingkan, ulang.</p>
      <p>Dalam rajah, setiap percubaan mendarat di suatu tempat pada jalur semua hash yang mungkin. Sasaran hanya membenarkan hash yang bermula dengan ${M.ZEROS} digit heks sifar, kebarangkalian 1 dalam 16<sup>${M.ZEROS}</sup> = ${n0(M.EXPECT)} setiap percubaan. Blok mainan ini ditemui pada percubaan ${n0(M.MINED[0].tries)}:</p>
      ${pre([`${M.MINED[0].data}${M.MINED[0].nonce}`, `→ ${M.MINED[0].hash}`], { r: [1] })}
      <p>Mencari nonce memerlukan ${n0(M.MINED[0].tries)} hash; menyemaknya memerlukan satu. Ketaksimetrian itulah intinya: blok mahal untuk dibuat dan murah untuk disahkan. Bab ini merangkumi kesukaran (4.1), masa (4.2), penetapan semula sasaran (4.3), fork (4.4), serangan (4.5) dan ganjaran yang membayar semuanya (4.6).</p>`,
    cam: { target: [ST.pow - 4, 1.6, 0], az: -4, el: 22, dist: 90 }, lit: 'target', look: {}, scene: 'pow',
    fig: "Percubaan mendarat pada jalur semua hash",
  },
  {
    kicker: '4.1', title: "Sasaran dan kesukaran", sub: "berapa banyak percubaan yang diambil oleh sesebuah blok",
    body: `
      <p class="lede">Jika hash ialah nombor rawak dari 0 hingga 2<sup>256</sup> − 1, kebarangkalian satu percubaan mendarat di bawah sasaran <i>T</i> ialah kira-kira <i>T</i>/2<sup>256</sup>. Jadi sesebuah blok mengambil purata</p>
      <div class="eq">${tex(String.raw`\text{expected tries} = \frac{2^{256}}{T}`)}</div>
      <p>Setiap digit heks sifar tambahan yang diperlukan membahagi <i>T</i> dengan 16 dan mendarab kerja dengan 16. Rajah ini melombong ${M.NBLK} blok mainan dengan ${M.ZEROS} sifar: percubaannya ialah ${M.MINED.map(m => n0(m.tries)).join(', ')}, dengan purata ${n0(Math.round(M.MEAN_TRIES))} berbanding jangkaan ${n0(M.EXPECT)}. Setiap percubaan ialah lambungan syiling yang baharu, jadi sesetengah blok cepat dan sesetengahnya mengambil beberapa kali ganda purata.</p>
      <p>Bitcoin menyatakan sasaran dalam medan <b>bits</b> 4 bait pengepala. <b>Kesukaran</b> <i>D</i> membandingkannya dengan sasaran paling mudah yang dibenarkan (kesukaran 1, bits 0x1d00ffff), yang memerlukan kira-kira 2<sup>32</sup> ≈ ${n0(Math.round(M.D1_TRIES / 1e6) * 1e6)} percubaan. Pada kesukaran <i>D</i>, sesebuah blok mengambil kira-kira <i>D</i> × 2<sup>32</sup> hash.</p>
      <p>Perlombongan hari ini dilakukan oleh cip khas (ASIC) yang hanya mengira SHA-256 berganda, tersusun dalam <b>kolam</b> yang membahagikan ganjaran mengikut kerja yang ditunjukkan oleh setiap ahli.</p>`,
    cam: { target: [ST.tries, 3.8, -1], az: -2, el: 6, dist: 52 }, lit: 'triebars', look: {}, scene: 'tries',
    fig: "Enam blok mainan, dilombong: percubaan setiap blok",
  },
  {
    kicker: '4.2', title: "Masa blok adalah rawak", sub: "penantian eksponen",
    body: `
      <p class="lede">Berjuta-juta percubaan bebas sesaat, masing-masing dengan kebarangkalian yang sangat kecil, membentuk <b>proses Poisson</b>: blok tiba secara rawak pada kadar purata. Penantian untuk blok seterusnya adalah <b>eksponen</b>.</p>
      <div class="eq">${tex(String.raw`P(\text{wait} > t) = e^{-t/${M.MEAN}}`)}</div>
      <p>Dengan min ${M.MEAN} minit, kebarangkalian menunggu lebih daripada 30 minit ialah e<sup>−3</sup> ≈ ${pc(M.P30)}, jadi ia berlaku beberapa kali sehari. Blok dalam masa seminit selepas yang terakhir mempunyai kebarangkalian 1 − e<sup>−0.1</sup> ≈ ${pc(M.P1)}. Separuh daripada semua penantian lebih pendek daripada ${M.MEDIAN.toFixed(1)} minit (${M.MEAN} ln 2), iaitu median.</p>
      <p>Proses ini tidak mempunyai ingatan: jika tiada blok tiba selama 20 minit, jangkaan penantian dari sekarang masih ${M.MEAN} minit. Pelombong tidak “hampir” mendapat blok; setiap percubaan bermula baharu.</p>
      <p>Kerawakan itulah yang menjadikan loteri ini adil: pelombong dengan 5% kuasa hash menemui kira-kira 5% blok, tanpa sesiapa menyelaraskan giliran siapa.</p>`,
    cam: { target: [ST.expo, 3.4, -1], az: -2, el: 6, dist: 50 }, lit: 'tail', look: {}, scene: 'expo',
    fig: "Minit ke blok seterusnya",
  },
  {
    kicker: '4.3', title: "Penetapan semula sasaran", sub: "mengekalkan blok sepuluh minit berselang",
    body: `
      <p class="lede">Lebih ramai pelombong bermakna lebih banyak hash sesaat, jadi blok tiba lebih cepat. Setiap ${n0(M.WINDOW)} blok, setiap nod mengira semula sasaran supaya ${n0(M.WINDOW)} blok seterusnya mengambil dua minggu (${n0(M.WINDOW)} × ${M.MEAN} minit = ${n0(M.WINDOW_MIN)} minit).</p>
      <div class="eq">${tex(String.raw`D_\text{new} = D_\text{old} \times \frac{${M.WINDOW_MIN.toLocaleString('en-US').replace(',', '{,}')}\ \text{min}}{\text{actual minutes}}`)}</div>
      <p>Minit sebenar ialah masa yang diambil oleh ${n0(M.WINDOW)} blok yang terakhir. Perubahan itu dihadkan kepada faktor ${M.CLAMP} sama ada ke atas atau ke bawah. Dalam rajah, kuasa hash meningkat satu perempat dalam tetingkap 3: blok tiba setiap ${W[2].interval.toFixed(0)} minit. Penetapan semula sasaran menaikkan kesukaran kepada ${W[3].d.toFixed(2)} dan sela kembali kepada ${W[3].interval.toFixed(0)}. Apabila kuasa hash jatuh kepada ${M.POWER[5]} daripada permulaan dalam tetingkap 6, blok menjadi perlahan kepada ${W[5].interval.toFixed(1)} minit sehingga penetapan semula seterusnya.</p>
      ${tbl(['window', "kuasa hash", 'difficulty', "minit setiap blok"], W.map((w, i) => [i + 1, `×${w.h}`, w.d.toFixed(2), w.interval.toFixed(1)]))}
      <p>Setiap nod mengira sasaran baharu yang sama daripada cap masa dalam rantaian, jadi tiada siapa perlu mengumumkannya.</p>`,
    cam: { target: [ST.retarget, 3.4, -1], az: -2, el: 6, dist: 52 }, lit: 'interval', look: {}, scene: 'retarget',
    fig: "Kesukaran mengejar kuasa hash",
  },
  {
    kicker: '4.4', title: "Fork dan rantaian terberat", sub: "dua blok serentak",
    body: `
      <p class="lede">Kadang-kadang dua pelombong menemui blok pada ketinggian yang sama dalam beberapa saat. Setiap blok tersebar melalui sebahagian rangkaian, dan nod tidak bersetuju tentang blok terbaharu: satu <b>fork</b>.</p>
      <p>Peraturan yang menyelesaikannya: ikut rantaian dengan <b>kerja terkumpul paling banyak</b> (secara tidak rasmi, rantaian paling panjang). Pelombong terus melombong di atas blok yang mereka lihat dahulu. Apabila blok seterusnya ditemui di atas A, cabang A mempunyai lebih banyak kerja, dan setiap nod beralih kepadanya.</p>
      <p>Blok B menjadi <b>basi</b> (sering dipanggil yatim). Pelombongnya kehilangan ganjaran, dan transaksinya kembali ke mempool; kebanyakannya juga berada dalam A dan sudah disahkan.</p>
      <p>Jadi blok terbaharu belum muktamad. Setiap blok yang dibina di atasnya menjadikan peralihan kurang mungkin; kedalaman sesebuah blok ialah bilangan <b>pengesahan</b>nya.</p>
      <p>Perubahan peraturan yang masih diterima nod lama ialah <b>soft fork</b> (SegWit, 2017); yang ditolak oleh mereka ialah <b>hard fork</b>, yang boleh memecahkan rantaian.</p>`,
    cam: { target: [ST.fork + 3, 0.6, 0], az: -4, el: 44, dist: 76 }, lit: 'blockB', look: {}, scene: 'fork',
    fig: "Fork diselesaikan oleh blok seterusnya",
  },
  {
    kicker: '4.5', title: "Pengesahan dan serangan 51%", sub: "sedalam mana yang selamat?",
    body: `
      <p class="lede">Untuk membalikkan pembayaran, penyerang mesti membina secara peribadi rantaian yang lebih panjang yang tidak memasukkannya, bermula dari sebelumnya, dan memintas rantaian jujur. Dengan bahagian <i>q</i> kuasa hash melawan <i>p</i> = 1 − <i>q</i> yang jujur, perlumbaan itu ialah pergerakan rawak.</p>
      <p>Jika <i>q</i> &lt; <i>p</i>, kebarangkalian mengejar dari <i>z</i> blok di belakang ialah (<i>q</i>/<i>p</i>)<sup><i>z</i></sup>; kertas putih Bitcoin menambah kemajuan penyerang semasa peniaga menunggu dan mendapat jadual ini untuk <i>q</i> = 0.1:</p>
      ${tbl(['z', 'P(attacker catches up)'], M.QTABLE.map(([z, p]) => [z, p.toFixed(7)]))}
      <p>Peluang menurun secara eksponen dengan setiap pengesahan. Untuk mencapai di bawah 0.1%, peniaga memerlukan <i>z</i> = ${M.Z01[0][1]} melawan 10% kuasa hash dan <i>z</i> = ${M.Z01[1][1]} melawan 30%. Petua biasa ialah 6 pengesahan, kira-kira sejam.</p>
      <p>Jika <i>q</i> ≥ ½, penyerang akhirnya sentiasa dapat mengejar: <b>serangan 51%</b>. Walaupun begitu, ia hanya boleh membalikkan atau menapis transaksi terkininya sendiri dan orang lain; ia tidak boleh memalsukan tandatangan untuk membelanjakan syiling orang lain.</p>`,
    cam: { target: [ST.race, 3.8, -1], az: -2, el: 6, dist: 50 }, lit: 'odds', look: {}, scene: 'race',
    fig: "Peluang penyerang mengikut kedalaman",
  },
  {
    kicker: '4.6', title: "Ganjaran dan bekalan", sub: "mengapa orang melombong",
    body: `
      <p class="lede">Transaksi pertama dalam setiap blok, <b>coinbase</b>, tidak mempunyai input: ia membayar pelombong <b>subsidi blok</b> (syiling baharu) tambah semua yuran blok itu.</p>
      <p>Subsidi bermula pada 50 syiling dan berkurang separuh setiap ${n0(M.HALVING)} blok, kira-kira setiap ${M.YEARS_PER_ERA.toFixed(0)} tahun: kepada ${M.HALVINGS.map(([y, s]) => `${s} in ${y}`).join(', ')}. Menjumlahkan setiap era dalam satoshi bulat (setiap pengurangan separuh dibundarkan ke bawah) memberikan jumlah yang akan wujud:</p>
      ${pre([`${M.supplyStr} coins`], { b: [0] })}
      <p>sedikit di bawah 21 juta. Subsidi mencapai sifar selepas ${M.ERAS.length - 1} pengurangan separuh, sekitar tahun 2140; selepas itu, pelombong dibayar oleh yuran sahaja.</p>
      <p>Ganjaran itulah yang menjadikan perlombongan jujur strategi terbaik: pelombong dengan kebanyakan kuasa hash memperoleh lebih banyak dengan memanjangkan rantaian daripada menyerangnya, kerana serangan akan menjejaskan nilai ganjarannya sendiri. Syiling baharu hanya boleh dibelanjakan selepas 100 blok lagi, jadi ganjaran daripada blok yang akhirnya basi tidak pernah dibelanjakan.</p>`,
    cam: { target: [ST.supply - 0.5, 3.6, -1], az: -2, el: 6, dist: 70 }, lit: 'subsidy', look: {}, scene: 'supply',
    fig: "Subsidi dikurangkan separuh, bekalan menjadi rata",
  },
];

export const PLATES = {
  miner: { text: "Pelombong: membina pengepala, kemudian meng-hashnya dengan nonce demi nonce.", facts: s => [['nonce', M.TRIES[M.powAt(at(s, 'pow')).k].nonce]] },
  hashes: { text: "Setiap hash yang mungkin, dari yang terkecil ke terbesar. Setiap percubaan mendarat di suatu tempat secara rawak.", facts: s => [["percubaan ini", `${M.TRIES[M.powAt(at(s, 'pow')).k].hash.slice(0, 12)}…`]] },
  target: { text: `Sasaran: hanya hash di bawahnya dikira. Di sini, 1 dalam ${n0(M.EXPECT)} percubaan.`, facts: () => [["sifar diperlukan", M.ZEROS], ["kebarangkalian setiap percubaan", `1 daripada ${n0(M.EXPECT)}`]] },
  triebars: { text: "Berapa banyak nonce yang diambil oleh setiap blok mainan. Setiap percubaan bebas, jadi kiraannya sangat berbeza.", facts: () => M.MINED.map((m, i) => [`block ${i + 1}`, n0(m.tries)]) },
  expect: { text: "Bilangan percubaan yang dijangka: 16 bagi setiap digit heks sifar yang diperlukan.", facts: () => [['expected', n0(M.EXPECT)], ["purata di sini", n0(Math.round(M.MEAN_TRIES))]] },
  density: { text: `Ketumpatan eksponen penantian blok seterusnya, min ${M.MEAN} minit.`, facts: () => [['median', `${M.MEDIAN.toFixed(1)} min`]] },
  tail: { text: "Kawasan berlorek: kebarangkalian menunggu lebih lama daripada t.", facts: s => { const x = M.expoAt(at(s, 'expo')).x; return [['t', `${x.toFixed(0)} min`], ['chance', pc(M.pLonger(x))]]; } },
  interval: { text: "Minit setiap blok dalam setiap tetingkap 2016 blok.", facts: () => W.map((w, i) => [`window ${i + 1}`, `${w.interval.toFixed(1)} min`]) },
  power: { text: "Jumlah kuasa hash, relatif kepada tetingkap pertama.", facts: () => M.POWER.map((h, i) => [`window ${i + 1}`, `×${h}`]) },
  mainchain: { text: "Rantaian yang dipersetujui sehingga fork.", facts: () => [['height', M.FORK_H]] },
  blockA: { text: "Blok A: cabang yang mendapat blok seterusnya, lalu menang.", facts: () => [['status', "dalam rantai"]] },
  blockB: { text: "Blok B: sah, tetapi pada cabang dengan kerja yang kurang. Transaksinya kembali ke mempool.", facts: () => [['status', 'stale']] },
  next: { text: "Blok seterusnya, dibina di atas A: cabang A kini mempunyai lebih banyak kerja terkumpul.", facts: () => [['height', M.FORK_H + 2]] },
  odds: { text: "Formula Nakamoto: kebarangkalian penyerang dengan bahagian q akhirnya memintas dari z blok di belakang.", facts: s => { const z = Math.round(M.raceAt(at(s, 'race')).z); return M.QS.map(q => [`q = ${q}, z = ${z}`, M.catchUp(q, z).toFixed(6)]); } },
  zdot: { text: "Kedalaman yang dipilih peniaga: berapa banyak blok di atas pembayaran.", facts: s => [['z', Math.round(M.raceAt(at(s, 'race')).z)]] },
  subsidy: { text: "Syiling baharu setiap blok: 50, berkurang separuh setiap 210,000 blok.", facts: () => M.ERAS.slice(0, 6).map((e, i) => [`era ${i + 1}`, e.sub / M.SAT]) },
  total: { text: "Semua syiling yang pernah dikeluarkan, dijumlahkan dalam satoshi bulat.", facts: () => [['limit', M.supplyStr]] },
};
