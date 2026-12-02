// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every digest and count comes from model.js (SHA-256 computed in ../crypto.js).
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const pre = (lines, { r = [], b = [] } = {}) => `<pre class="code">${lines.map((l, i) => r.includes(i) ? `<span class="r">${esc(l)}</span>` : b.includes(i) ? `<span class="b">${esc(l)}</span>` : esc(l)).join('\n')}</pre>`;
const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const n0 = v => v.toLocaleString('en-US');
const at = (s, k) => M.T(s, k);
const FC = M.FIRST_COLLISION;

export const PAGES = [
  {
    kicker: "Bab 1", title: "Fungsi hash", sub: "sidik jari untuk data apa pun",
    body: `
      <p class="lede"><b>Fungsi hash kriptografis</b> menerima input dengan panjang berapa pun dan mengembalikan output pendek berpanjang tetap, yaitu <b>digest</b>-nya. Setiap blockchain dibangun di atasnya.</p>
      <p>Bitcoin memakai <b>SHA-256</b>, yang diterbitkan oleh Institut Standar dan Teknologi Nasional AS (NIST) pada 2001 dan distandarkan dalam FIPS 180-2 pada 2002. Digest-nya selalu ${M.DIGEST_BITS} bit, ditulis sebagai ${M.HEX_DIGITS} digit heksadesimal (setiap digit 4 bit).</p>
      ${pre(M.INPUTS.slice(0, 2).map((x, i) => `SHA-256("${x}") = ${M.DIGESTS[i]}`), { r: [0, 1] })}
      <p>Kedua input hanya berbeda pada satu huruf kapital, dan digest-nya tidak memiliki kesamaan yang terlihat. Sebuah kata lima byte dan catatan pembayaran ${M.bytesOf(M.INPUTS[2])} byte sama-sama menghasilkan ${M.DIGEST_BITS} bit.</p>
      <p>Bab ini membahas apa yang membuat fungsi hash berguna: apa yang harus dibuatnya sulit (1.1), seberapa sulit (1.2), bagaimana SHA-256 bekerja di dalam (1.3), dan tiga struktur yang dibangun setiap blockchain darinya: <b>penunjuk hash</b> (1.4), <b>pohon Merkle</b> (1.5) dan <b>komitmen</b> (1.6).</p>`,
    cam: { target: [ST.hash, 2.0, 0], az: -4, el: 16, dist: 78 }, lit: 'sha', look: {}, scene: 'hash',
    fig: "Sebuah pesan masuk ke SHA-256, sebuah digest keluar",
  },
  {
    kicker: '1.1', title: "Apa yang harus dijamin sebuah hash", sub: "deterministik, cepat, dan sulit dibalik",
    body: `
      <p class="lede">Fungsi hash bersifat <b>deterministik</b> (input yang sama selalu menghasilkan digest yang sama) dan <b>cepat</b> dihitung. Fungsi hash kriptografis menambahkan tiga hal yang harus sulit dilakukan.</p>
      ${tbl(['property', "sulit ditemukan…"], [
        ["<b>ketahanan preimage</b>", "input apa pun dengan digest <i>h</i> tertentu"],
        ["<b>ketahanan preimage kedua</b>", "input lain dengan digest yang sama seperti input yang diberikan"],
        ["<b>ketahanan tabrakan</b>", "dua input berbeda mana pun dengan digest yang sama"]])}
      <p>Tabrakan pasti ada: inputnya tak terhingga banyaknya, sedangkan digest-nya hanya 2<sup>${M.DIGEST_BITS}</sup>. Jaminannya adalah tidak ada yang bisa <i>menemukan</i> satu pun.</p>
      <p>Hash yang baik juga menunjukkan <b>efek longsoran</b>: ubah satu bit input dan setiap bit output berbalik dengan peluang setengah. Pada gambar, “${esc(M.AV[0])}” dan “${esc(M.AV[1])}” berbeda satu karakter, dan <b>${M.AV_FLIP} dari ${M.DIGEST_BITS} bit</b> digest-nya berbeda, mendekati ${M.DIGEST_BITS / 2} yang diharapkan.</p>
      <p>Itulah sebabnya digest berfungsi sebagai sidik jari: ia tidak mengungkapkan bagian input mana yang berubah, hanya bahwa ada yang berubah.</p>`,
    cam: { target: [ST.aval, 1.6, -1.6], az: -6, el: 38, dist: 42 }, lit: 'bits', look: {}, scene: 'aval',
    fig: "Satu karakter berubah, setengah bit terbalik",
  },
  {
    kicker: '1.2', title: "Seberapa sulit itu sulit?", sub: "brute force dan batas ulang tahun",
    body: `
      <p class="lede">Untuk hash <i>n</i>-bit yang ideal, serangan terbaik adalah mencoba input secara acak.</p>
      <p>Untuk mengenai satu digest tertentu (sebuah preimage) dibutuhkan sekitar 2<sup><i>n</i></sup> percobaan: 2<sup>256</sup> ≈ 1.16 × 10<sup>77</sup> untuk SHA-256. Untuk menemukan <i>dua</i> input mana pun yang bertabrakan hanya dibutuhkan sekitar 2<sup><i>n</i>/2</sup>, karena setiap digest baru bisa cocok dengan salah satu digest sebelumnya. Itulah <b>batas ulang tahun</b>:</p>
      <div class="eq">${tex(String.raw`P(\text{collision among } k) \approx 1 - e^{-k(k-1)/2N}`)}</div>
      <p>Dengan <i>N</i> = 365 hari ulang tahun, ${M.HALF_DAYS} orang memberi peluang lebih dari setengah bahwa dua di antaranya berulang tahun pada hari yang sama. Gambar ini memakai hash mainan, ${M.TOY_BITS} bit pertama dari SHA-256 (<i>N</i> = ${n0(M.TOY_N)}). Peluangnya melewati setengah pada <i>k</i> = ${M.HALF_TOY}, sekitar 1.18√<i>N</i>. Dengan meng-hash “tx 0”, “tx 1”, … tabrakan nyata pertama ditemukan pada percobaan ${FC.tries}: “tx ${FC.a}” dan “tx ${FC.b}” sama-sama diawali <code>${FC.h}</code>.</p>
      <p>Untuk SHA-256, √<i>N</i> = 2<sup>128</sup> ≈ 3.4 × 10<sup>38</sup> percobaan, jauh di luar kemampuan komputer mana pun. Hash yang lebih lemah sudah jebol: tabrakan SHA-1 pertama diterbitkan pada 2017, dan SHA-1 tidak lagi dipercaya untuk tanda tangan.</p>`,
    cam: { target: [ST.bday, 3.9, -1], az: -2, el: 6, dist: 58 }, lit: 'bcurve', look: {}, scene: 'bday',
    fig: "Peluang tabrakan seiring bertambahnya output",
  },
  {
    kicker: '1.3', title: "Di dalam SHA-256", sub: "padding, blok, dan chaining value",
    body: `
      <p class="lede">SHA-256 membaca inputnya dalam <b>blok ${M.BLOCK_BITS}-bit</b>. Pertama pesan diberi <b>padding</b>: satu bit 1, lalu nol, lalu panjang pesan sebagai bilangan 64-bit, sehingga totalnya adalah bilangan bulat blok.</p>
      <p>Pesan pada gambar panjangnya ${M.LONG_BYTES} byte. Dengan padding (${M.PAD_BYTES} byte) pesan itu mengisi ${M.LONG_BLOCKS} blok berukuran 64 byte.</p>
      <p><b>Chaining value</b> berupa delapan kata 32-bit dimulai dari konstanta tetap <i>H</i><sub>0</sub>. <b>Fungsi kompresi</b> mencampurkan satu blok ke dalamnya selama ${M.ROUNDS} putaran penjumlahan, rotasi, dan logika bitwise, lalu meneruskan hasilnya. Chaining value terakhir adalah digest-nya.</p>
      ${pre(M.LONG_CHAIN.map((h, i) => `${i === 0 ? 'H0     ' : i === M.LONG_BLOCKS ? 'digest ' : `H${i}     `} ${h}`), { r: [M.LONG_BLOCKS], b: [0] })}
      <p>Rancangan ini (Merkle–Damgård) berarti hash dari berkas yang sangat besar hanya membutuhkan memori untuk satu blok dan satu chaining value pada satu waktu. Bitcoin melakukan hash dua kali, SHA-256 dari SHA-256, untuk header blok dan ID transaksi.</p>`,
    cam: { target: [ST.rounds, 2.4, 0], az: -4, el: 14, dist: 64 }, lit: 'chainval', look: {}, scene: 'rounds',
    fig: "Blok dilipat menjadi chaining value",
  },
  {
    kicker: '1.4', title: "Penunjuk hash", sub: "rantai yang menampakkan setiap perubahan",
    body: `
      <p class="lede"><b>Penunjuk hash</b> adalah referensi ke data beserta hash dari data itu. Ikuti penunjuknya, dan Anda dapat memeriksa bahwa data belum berubah sejak penunjuk dibuat.</p>
      <p>Hubungkan catatan dengan penunjuk hash dan terbentuklah <b>rantai hash</b>: setiap catatan menyimpan hash catatan sebelumnya, dan hash miliknya sendiri juga mencakup nilai tersimpan itu. Gambar ini merantai ${M.RECORDS.length} catatan.</p>
      ${pre(M.RECORDS.map((r, i) => `${String(i + 1)}  prev ${(i ? M.CHAIN[i - 1] : '0'.repeat(64)).slice(0, 8)}  ${r.padEnd(18)} hash ${M.CHAIN[i].slice(0, 8)}`))}
      <p>Sekarang seseorang mengedit catatan ${M.TAMPER.k + 1} menjadi “${esc(M.TAMPER.to)}”. Hash-nya berubah, sehingga penunjuk tersimpan milik catatan ${M.brokenLink + 1} tidak lagi cocok. Untuk menyembunyikan perubahan itu, pemalsu harus menulis ulang setiap catatan sesudahnya juga, sampai ke yang terbaru.</p>
      <p>Jadi siapa pun yang hanya mengingat <b>hash terbaru</b> dapat mendeteksi perubahan di mana saja dalam riwayat. Stuart Haber dan W. Scott Stornetta memakai ini untuk memberi cap waktu pada dokumen pada 1991; blockchain adalah rantai hash dari blok-blok.</p>`,
    cam: { target: [ST.chain, 0.6, 0], az: -4, el: 44, dist: 96 }, lit: 'pointers', look: {}, scene: 'chain',
    fig: "Sebuah edit memutus penunjuk berikutnya",
  },
  {
    kicker: '1.5', title: "Pohon Merkle", sub: "satu hash untuk banyak transaksi, dan bukti yang singkat",
    body: `
      <p class="lede"><b>Pohon Merkle</b> (Ralph Merkle, 1979) meng-hash banyak item menjadi satu. Hash setiap item untuk mendapatkan daun, lalu hash daun-daun itu berpasangan, lalu hash-hash tersebut berpasangan, sampai tersisa satu <b>akar Merkle</b>.</p>
      <p>Pohon pada gambar memuat ${M.TXS.length} transaksi dalam ${M.DEPTH} tingkat; akarnya diawali <code>${M.ROOT.slice(0, 12)}</code>. Ubah transaksi mana pun dan akarnya berubah. (Jika sebuah tingkat punya jumlah hash ganjil, Bitcoin memasangkan hash terakhir dengan dirinya sendiri.)</p>
      <p>Untuk membuktikan “${esc(M.TXS[M.PROVE])}” ada di dalam pohon, Anda hanya mengirim <b>hash saudara di setiap tingkat</b>: ${M.PROOF.length} hash. Pemeriksa meng-hash transaksi itu, menggabungkannya dengan setiap saudara secara bergiliran, dan membandingkan hasilnya dengan akar yang sudah dipercayanya. Di sini hasilnya cocok.</p>
      ${tbl(['transactions', "hash dalam sebuah bukti"], M.SCALE.map(([n, k]) => [n0(n), k]))}
      <p>Bukti tumbuh sebanding dengan log<sub>2</sub> dari jumlah item. Dompet ringan hanya menyimpan header blok (masing-masing dengan akar Merkle-nya) dan meminta bukti singkat ini: <b>verifikasi pembayaran yang disederhanakan</b>, dari whitepaper Bitcoin.</p>`,
    cam: { target: [ST.merkle, 4.2, 0], az: -2, el: 10, dist: 70 }, lit: 'proof', look: {}, scene: 'merkle',
    fig: "Pohon Merkle dan bukti tiga hash",
  },
  {
    kicker: '1.6', title: "Komitmen", sub: "segel sebuah nilai sekarang, buka nanti",
    body: `
      <p class="lede"><b>Komitmen</b> memungkinkan Anda menetapkan sebuah nilai sekarang tanpa menampilkannya, dan membuktikan nanti nilai apa itu. Publikasikan <i>c</i> = H(salt ‖ value); nanti ungkapkan salt dan nilainya, dan siapa pun dapat meng-hash ulang lalu membandingkan.</p>
      <p>Komitmen harus <b>menyembunyikan</b> (<i>c</i> tidak mengungkapkan apa pun tentang nilainya) dan <b>mengikat</b> (Anda tidak dapat membukanya sebagai nilai yang berbeda). Sifat mengikat berasal dari ketahanan tabrakan. Sifat menyembunyikan membutuhkan <b>salt acak</b>: tanpanya, siapa pun bisa meng-hash “heads” dan “tails” lalu melihat mana yang cocok.</p>
      ${pre([`H("heads")       = ${M.short(M.C_NOSALT[0], 16)}`, `H("tails")       = ${M.short(M.C_NOSALT[1], 16)}`, `H(salt+"heads")  = ${M.short(M.C_HASH, 16)}   dipublikasikan`, `H(salt+"tails")  = ${M.short(M.C_OTHER, 16)}`], { b: [2] })}
      <p>Pada gambar, pembuat komitmen menyegel “${M.COMMIT.guess}” dengan salt <code>${M.COMMIT.salt}</code>, memublikasikan hash-nya, dan nanti mengungkapkan keduanya; hash ulang oleh pemverifikasi cocok.</p>
      <p>Sifat terkait, <b>keramahan teka-teki</b> (puzzle-friendliness), menyatakan tidak ada jalan pintas menuju input yang hash-nya jatuh dalam rentang target selain mencoba banyak input: persis yang diandalkan proof of work (Bab 4).</p>`,
    cam: { target: [ST.commit, 2.2, 0], az: -4, el: 14, dist: 80 }, lit: 'commitment', look: {}, scene: 'commit',
    fig: "Komitmen bergaram, dipublikasikan lalu dibuka",
  },
];

export const PLATES = {
  input: { text: "Data apa pun: teks, berkas, transaksi. Fungsi hash membacanya sebagai byte.", facts: s => [['now', `${M.bytesOf(M.INPUTS[M.hashAt(at(s, 'hash')).k])} bytes`]] },
  sha: { text: "SHA-256: deterministik, cepat, dan dirancang agar outputnya tampak acak.", facts: () => [["ukuran blok", `${M.BLOCK_BITS} bits`], ['rounds', M.ROUNDS], ['output', `${M.DIGEST_BITS} bits`]] },
  digest: { text: "Digest, sidik jari input. Perubahan apa pun pada input mengubahnya sepenuhnya.", facts: s => [["digest diawali", M.DIGESTS[M.hashAt(at(s, 'hash')).k].slice(0, 16)]] },
  bits: { text: "256 bit dari dua digest, dibandingkan satu per satu. Bit merah berbeda.", facts: s => { const r = M.avAt(at(s, 'aval')).rows; return [['compared', `${r * M.AV_GRID} bits`], ['differ', M.flippedIn(r)], ["semua 256", `${M.AV_FLIP} differ`]]; } },
  pair: { text: "Dua pesan yang berbeda satu karakter.", facts: () => [['first', esc(M.AV[0])], ['second', esc(M.AV[1])]] },
  bcurve: { text: `Peluang bahwa di antara n output hash ${M.TOY_BITS}-bit, setidaknya dua sama.`, facts: s => { const n = M.bdayAt(at(s, 'bday')).n; return [['n', n], ['chance', `${(100 * M.pApprox(n)).toFixed(1)}%`]]; } },
  half: { text: "Tempat peluang melewati setengah: sekitar 1.18 kali akar dari jumlah output yang mungkin.", facts: () => [['N', n0(M.TOY_N)], ["n untuk ½", M.HALF_TOY]] },
  first: { text: "Tabrakan nyata, ditemukan dengan meng-hash “tx 0”, “tx 1”, … dan mengambil 16 bit pertama.", facts: () => [['inputs', `tx ${FC.a}, tx ${FC.b}`], ["16 bit yang sama", FC.h], ['tries', FC.tries]] },
  blocks: { text: "Pesan setelah padding: satu bit 1, nol, dan panjang sebagai bilangan 64-bit.", facts: () => [['message', `${M.LONG_BYTES} bytes`], ['padding', `${M.PAD_BYTES} bytes`], ['blocks', M.LONG_BLOCKS]] },
  compress: { text: `Fungsi kompresi: ${M.ROUNDS} putaran mencampur satu blok ${M.BLOCK_BITS}-bit ke dalam chaining value.`, facts: s => [['round', M.roundsAt(at(s, 'rounds')).round]] },
  chainval: { text: "Delapan kata 32-bit yang dibawa dari blok ke blok. Dimulai dari konstanta tetap H₀; yang terakhir adalah digest.", facts: () => [["H₀ diawali", M.LONG_CHAIN[0].slice(0, 16)], ["digest diawali", M.LONG_CHAIN.at(-1).slice(0, 16)]] },
  records: { text: "Setiap catatan menyimpan datanya dan hash catatan sebelumnya; hash miliknya sendiri mencakup keduanya.", facts: () => [['records', M.RECORDS.length]] },
  pointers: { text: "Penunjuk hash: di mana catatan sebelumnya berada, dan apa hash-nya.", facts: () => [["hash terbaru", M.CHAIN.at(-1).slice(0, 16)]] },
  tamper: { text: "Sebuah edit setelah kejadian. Ia mengubah hash catatan ini, sehingga memutus penunjuk catatan berikutnya.", facts: () => [["diedit menjadi", esc(M.TAMPER.to)], ["hash baru diawali", M.CHAIN_T[M.TAMPER.k].slice(0, 8)]] },
  leaves: { text: "Transaksi, masing-masing di-hash: daun-daun pohon.", facts: () => [['leaves', M.TXS.length]] },
  nodes: { text: "Setiap node adalah hash dari kedua anaknya yang digabungkan.", facts: () => [['levels', M.DEPTH]] },
  root: { text: "Akar Merkle: satu hash yang berubah jika ada transaksi yang berubah. Bitcoin menaruhnya di header blok.", facts: () => [["akar diawali", M.ROOT.slice(0, 16)]] },
  proof: { text: "Bukti untuk satu transaksi: satu hash saudara per tingkat. Hash ulang ke atas dan bandingkan dengan akar.", facts: () => [['proving', esc(M.TXS[M.PROVE])], ["hash terkirim", M.PROOF.length], ['result', M.PROOF_OK ? "cocok dengan akar" : "tidak cocok"]] },
  committer: { text: "Pembuat komitmen merahasiakan tebakan dan salt acak sampai pengungkapan.", facts: () => [['guess', M.COMMIT.guess], ['salt', M.COMMIT.salt]] },
  commitment: { text: "Komitmennya: H(salt + guess). Menyembunyikan (berkat salt) dan mengikat (berkat ketahanan tabrakan).", facts: () => [['published', M.C_HASH.slice(0, 16)]] },
  verifier: { text: "Pemverifikasi memegang komitmen, dan setelah pengungkapan meng-hash ulang salt + guess untuk memeriksanya.", facts: s => [['status', M.commitAt(at(s, 'commit')).check >= 1 ? 'matches' : "menunggu pengungkapan"]] },
};
