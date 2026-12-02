// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every amount, hash and count comes from model.js; the genesis header is rebuilt and hashed there.
import * as M from './model.js';
import { ST } from './world.js';

const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const pre = (lines, { r = [], b = [] } = {}) => `<pre class="code">${lines.map((l, i) => r.includes(i) ? `<span class="r">${esc(l)}</span>` : b.includes(i) ? `<span class="b">${esc(l)}</span>` : esc(l)).join('\n')}</pre>`;
const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const n0 = v => v.toLocaleString('en-US');
const at = (s, k) => M.T(s, k);
const U = M.UTXO, G = M.GENESIS;

export const PAGES = [
  {
    kicker: "Bab 3", title: "Transaksi dan blok", sub: "buku besar yang disimpan semua orang",
    body: `
      <p class="lede">Bank menyimpan satu buku besar dan semua orang memercayainya. Blockchain tidak punya bank: <b>setiap node menyimpan salinan lengkapnya sendiri</b>, dan mereka harus sepakat tentang isinya.</p>
      <p>Bagian tersulitnya adalah <b>pembelanjaan ganda</b>. Uang digital hanyalah data, dan data bisa disalin. Apa yang mencegah Alice mengirim koin yang sama kepada Bob dan kepada Carol? Dengan satu penjaga buku besar, penjaga itu menolak pembayaran kedua. Tanpa penjaga, setiap node harus sepakat pembayaran mana yang datang lebih dulu.</p>
      <p>Jawabannya punya dua bagian. Bab ini adalah bagian pertama: bagaimana pembayaran ditulis (<b>transaksi</b>, 3.1–3.3) dan dikemas (<b>blok</b>, 3.4–3.5), dan bagaimana node menampung pembayaran yang belum masuk ke blok (3.6). Bab 4 dan 5 adalah bagian kedua: bagaimana node sepakat blok mana yang dianggap sah.</p>
      <p>Pada gambar, sebuah pembayaran meninggalkan satu node dan disiarkan secara peer to peer sampai ke-${M.NODES} node memilikinya.</p>`,
    cam: { target: [ST.ledger, 0.8, 0], az: -4, el: 40, dist: 58 }, lit: 'payment', look: {}, scene: 'ledger',
    fig: "Pembayaran disiarkan ke setiap node",
  },
  {
    kicker: '3.1', title: "Output yang belum dibelanjakan", sub: "Koin Bitcoin adalah output",
    body: `
      <p class="lede">Bitcoin tidak punya saldo akun. Sebuah transaksi <b>membelanjakan output</b> dari transaksi sebelumnya dan <b>membuat output baru</b>. Koin yang Anda miliki adalah <b>output transaksi yang belum dibelanjakan</b> (UTXO) yang terkunci pada kunci Anda.</p>
      <p>Sebuah output dibelanjakan <b>utuh</b>, seperti uang kertas. Untuk membayar Bob ${M.coins(U.outs[0][1])}, Alice membelanjakan outputnya sebesar ${U.ins.map(([, v]) => M.coins(v)).join(' and ')} (total ${M.coins(M.IN_SUM)}), membuat output sebesar ${M.coins(U.outs[0][1])} untuk Bob, dan satu output sebesar ${M.coins(U.outs[1][1])} kembali ke dirinya sendiri sebagai <b>kembalian</b>.</p>
      ${pre([...U.ins.map(([w, v]) => `in    ${M.coins(v).padStart(6)}  ${w}`), ...U.outs.map(([w, v]) => `out   ${M.coins(v).padStart(6)}  ${w}`), `biaya   ${M.coins(M.FEE).padStart(6)}  input − output`], { r: [0, 1], b: [2, 3] })}
      <p>Input dikurangi output, di sini ${M.coins(M.FEE)}, adalah <b>biaya</b> bagi siapa pun yang memasukkan transaksi itu. Jumlahnya berupa <b>satoshi</b> utuh (1 koin = ${n0(M.SAT)}).</p>
      <p>Node memeriksa transaksi terhadap himpunan output yang belum dibelanjakan: setiap input harus ada di dalamnya, dan membelanjakan menghapusnya, sehingga pembelanjaan kedua tidak sah.</p>`,
    cam: { target: [ST.utxo, 1.2, 0.4], az: -4, el: 30, dist: 58 }, lit: 'tx', look: {}, scene: 'utxo',
    fig: "Dua output dibelanjakan, dua dibuat",
  },
  {
    kicker: '3.2', title: "Skrip penguncian", sub: "siapa yang boleh membelanjakan sebuah output",
    body: `
      <p class="lede">Setiap output membawa program kecil, yaitu <b>skrip penguncian</b>-nya. Untuk membelanjakannya, pembelanja menyediakan <b>skrip pembuka kunci</b>. Node menjalankan keduanya bersama pada sebuah stack; output boleh dibelanjakan hanya jika eksekusi berakhir dengan TRUE.</p>
      <p>Kunci “pay to public key hash” (P2PKH) yang umum berbunyi: <i>tunjukkan kunci publik yang di-hash menjadi ini, dan tanda tangan yang sah dengannya</i>.</p>
      ${pre(M.RUN_OK.trace.map(([op, st]) => `${op.padEnd(15)} [${st.join(', ')}]`), { b: [0, 1], r: [M.SCRIPT.length - 1] })}
      <p>OP_DUP menyalin kunci; OP_HASH160 meng-hash-nya (SHA-256 lalu RIPEMD-160); OP_EQUALVERIFY menghentikan skrip jika berbeda dari hash pada kunci; OP_CHECKSIG memeriksa tanda tangan, menyisakan TRUE.</p>
      <p>Dengan kunci yang berbeda, hash-nya akan berbeda dan skrip akan berhenti di OP_EQUALVERIFY (dijalankan di sini: ${M.RUN_BAD.ok ? 'passes' : 'fails'}). Script tidak punya perulangan, sehingga setiap skrip selesai dengan cepat.</p>`,
    cam: { target: [ST.script - 1.4, 2.6, -1], az: 0, el: 10, dist: 46 }, lit: 'stack', look: {}, scene: 'script',
    fig: "Skrip P2PKH dijalankan pada stack",
  },
  {
    kicker: '3.3', title: "Akun dan nonce", sub: "Ethereum menyimpan saldo",
    body: `
      <p class="lede">Ethereum memakai <b>model akun</b>: keadaannya adalah tabel akun, masing-masing dengan <b>saldo</b> dan <b>nonce</b>, yaitu jumlah transaksi yang telah dikirimnya.</p>
      <p>Sebuah transaksi berkata “pindahkan ${M.coins(M.ACCT.send)} dari Alice ke Bob”, membawa nonce Alice (${M.ACCT.nonce}), dan ditandatangani. Transaksi sah hanya jika saldo Alice mencukupi dan nonce-nya sama dengan nonce Alice saat ini. Sesudahnya Alice punya ${M.coins(M.AFTER.alice)} dan nonce ${M.AFTER.nonce}; Bob punya ${M.coins(M.AFTER.bob)}.</p>
      ${tbl(['', "UTXO (Bitcoin)", "akun (Ethereum)"], [['state', "himpunan output yang belum dibelanjakan", "saldo dan nonce per akun"], ["sebuah pembayaran", "membelanjakan output utuh, membuat kembalian", "mengurangi dan menambah saldo"], ["mencegah pemutaran ulang", "sebuah output hanya bisa dibelanjakan sekali", "setiap nonce hanya bisa dipakai sekali"]])}
      <p>Nonce inilah yang mencegah <b>pemutaran ulang</b>: siapa pun bisa menyiarkan ulang transaksi bertanda tangan Alice, tetapi nonce-nya sudah dipakai, sehingga ditolak.</p>`,
    cam: { target: [ST.account, 1.4, 0], az: -4, el: 20, dist: 54 }, lit: 'acctx', look: {}, scene: 'account',
    fig: "Sebuah transfer, dan pemutaran ulang yang ditolak",
  },
  {
    kicker: '3.4', title: "Header blok", sub: "80 byte yang berkomitmen pada segalanya",
    body: `
      <p class="lede"><b>Blok</b> adalah sekumpulan transaksi ditambah sebuah <b>header</b>. Header Bitcoin berukuran ${M.HEADER_BYTES} byte dan punya enam bidang.</p>
      ${tbl(['field', 'bytes', "isinya"], M.FIELDS.map(([f, b], i) => [f, b, ["versi aturan", "hash header sebelumnya", "akar Merkle dari transaksi", "detik sejak 1970", "target (Bab 4)", "yang diubah-ubah penambang"][i]]))}
      <p>Melalui <b>akar Merkle</b>, hash header berkomitmen pada setiap transaksi; melalui hash sebelumnya, pada seluruh sejarah sebelumnya.</p>
      <p>Gambar ini membangun ulang header pertama Bitcoin, yaitu <b>blok genesis</b> (${M.GENESIS_DATE}), dan meng-hash-nya dua kali dengan SHA-256:</p>
      ${pre([M.GENESIS_HASH], { r: [0] })}
      <p>Hasilnya ${G.ok ? 'matches' : "tidak cocok"} hash yang dipublikasikan, dan diawali ${M.ZEROS} digit heks nol (Bab 4).</p>`,
    cam: { target: [ST.header, 1.6, -0.8], az: -4, el: 26, dist: 76 }, lit: 'header', look: {}, scene: 'header',
    fig: "Header genesis, bidang demi bidang",
  },
  {
    kicker: '3.5', title: "Rantai blok", sub: "ubah satu pembayaran, putuskan setiap blok sesudahnya",
    body: `
      <p class="lede">Setiap header menyimpan hash header sebelumnya. Penunjuk hash dan pohon Merkle dari Bab 1 kini bergabung: sebuah transaksi dicakup oleh akar Merkle bloknya, akar itu oleh hash header, dan hash itu oleh header berikutnya.</p>
      <p>Pada gambar, seseorang mengubah “${esc(M.BLOCKS[M.EDIT.b][M.EDIT.i])}” di blok ${M.EDIT.b + 1} menjadi “${esc(M.EDIT.to)}”. Akar Merkle blok itu berubah, sehingga hash headernya berubah, sehingga penunjuk blok sebelumnya milik blok ${M.EDIT.b + 2} tidak lagi cocok. Memperbaikinya mengubah hash blok ${M.EDIT.b + 2}, dan seterusnya sampai blok terbaru.</p>
      ${pre(M.HDR.map((h, i) => `blok ${i + 1}  akar ${h.root.slice(0, 8)} → ${M.HDR_T[i].root.slice(0, 8)}   hash ${h.hash.slice(0, 8)} → ${M.HDR_T[i].hash.slice(0, 8)}`), { r: M.HDR.map((_, i) => i).filter(i => i >= M.EDIT.b) })}
      <p>Jadi node yang hanya mengetahui <b>hash blok terbaru</b> dapat memeriksa seluruh sejarah. Menulis ulang sejarah berarti mengulang setiap blok sesudahnya, dan Bab 4 membuat setiap blok mahal untuk diulang.</p>`,
    cam: { target: [ST.blocks, 0.6, 0], az: -4, el: 52, dist: 100 }, lit: 'edited', look: {}, scene: 'blocks',
    fig: "Pembayaran yang diedit memutus penunjuk berikutnya",
  },
  {
    kicker: '3.6', title: "Mempool dan pembelanjaan ganda", sub: "menunggu sebuah blok",
    body: `
      <p class="lede">Transaksi baru diperiksa oleh setiap node dan disimpan di <b>mempool</b>-nya, kumpulan transaksi sah yang belum masuk blok. Ruang blok terbatas, jadi penambang memilih transaksi yang membayar <b>biaya per satuan ukuran</b> tertinggi.</p>
      <p>Pada gambar, blok punya ruang ${M.CAP} vB (virtual byte). Dengan mengambil transaksi dari tarif biaya tertinggi ke bawah, penambang memuat ${M.BLOCK.inBlock.length}: ${M.BLOCK.inBlock.map(t => t[0]).join(', ')}, memperoleh ${n0(M.BLOCK.fees)} satoshi dari biaya. Blok Bitcoin yang sebenarnya dibatasi hingga ${n0(M.MAX_WEIGHT)} unit bobot (sekitar sejuta vB) sejak pembaruan SegWit pada 2017.</p>
      <p>${M.CONFLICT[0]} dan ${M.CONFLICT[1]} sama-sama membelanjakan output yang sama: sebuah <b>pembelanjaan ganda</b>. Masing-masing sah sendiri-sendiri, tetapi hanya satu yang dapat masuk ke rantai. Penambang mengambil ${M.WINNER}, yang membayar lebih; begitu blok diterima, ${M.LOSER} tidak sah dan dibuang dari setiap mempool.</p>
      <p>Jadi pedagang tidak boleh memercayai pembayaran yang masih di mempool: pembayar dapat memacunya dengan transaksi bertentangan berbiaya lebih tinggi. Seberapa dalam yang aman dibahas di Bab 4.</p>`,
    cam: { target: [ST.mempool, 0.6, 0], az: -4, el: 50, dist: 62 }, lit: 'double', look: {}, scene: 'mempool',
    fig: "Tarif biaya tertinggi mengisi blok",
  },
];

export const PLATES = {
  nodes: { text: "Setiap full node menyimpan seluruh rantai dan memeriksa sendiri setiap blok dan transaksi.", facts: () => [['nodes', M.NODES]] },
  payment: { text: "Sebuah pembayaran, disiarkan dari node ke node sampai semuanya memilikinya.", facts: s => [['spread', `${Math.round(100 * M.ledgerAt(at(s, 'ledger')).spread)}%`]] },
  inputs: { text: "Output yang belum dibelanjakan milik Alice, masing-masing dibelanjakan penuh.", facts: () => U.ins.map(([w, v], i) => [`input ${i + 1}`, M.coins(v)]) },
  tx: { text: "Transaksi: referensi ke output yang dibelanjakannya, tanda tangan Alice, dan output baru.", facts: () => [['in', M.coins(M.IN_SUM)], ['out', M.coins(M.OUT_SUM)], ['fee', M.coins(M.FEE)]] },
  outputs: { text: "Output baru: pembayaran untuk Bob, dan kembalian untuk Alice.", facts: () => U.outs.map(([w, v]) => [esc(w), M.coins(v)]) },
  fee: { text: "Biaya: input dikurangi output, dikumpulkan oleh penambang yang memasukkan transaksi.", facts: () => [['fee', `${M.coins(M.FEE)} (${n0(M.FEE)} satoshi)`]] },
  code: { text: "Skrip pembuka kunci (biru: tanda tangan dan kunci publik) diikuti skrip penguncian.", facts: () => [['items', M.SCRIPT.length]] },
  stack: { text: "Stack. Skrip berhasil jika berakhir dengan TRUE di puncak.", facts: s => { const k = M.scriptAt(at(s, 'script')).step; return [['step', `${k} of ${M.SCRIPT.length}`], ['op', k ? esc(M.SCRIPT[k - 1]) : '—']]; } },
  accounts: { text: "Dua akun, masing-masing dengan saldo dan nonce.", facts: s => { const a = M.accountAt(at(s, 'account')).applied; return [["Alice", `${M.coins(a ? M.AFTER.alice : M.ACCT.alice)}, nonce ${a ? M.AFTER.nonce : M.ACCT.nonce}`], ["Bandul", M.coins(a ? M.AFTER.bob : M.ACCT.bob)]]; } },
  acctx: { text: "Transfer bertanda tangan, membawa nonce pengirim.", facts: () => [['amount', M.coins(M.ACCT.send)], ['nonce', M.ACCT.nonce]] },
  replay: { text: "Transaksi bertanda tangan yang sama, dikirim lagi oleh orang lain. Nonce-nya sudah dipakai, sehingga ditolak.", facts: () => [['nonce', `${M.ACCT.nonce} (sudah dipakai)`]] },
  header: { text: "Header blok Bitcoin: enam bidang, 80 byte.", facts: () => M.FIELDS.map(([f, b]) => [f, `${b} bytes`]) },
  hdrhash: { text: "Hash blok: SHA-256 diterapkan dua kali pada 80 byte header.", facts: () => [["hash genesis", `${M.GENESIS_HASH.slice(0, 16)}…`], ["cocok dengan yang dipublikasikan", G.ok ? 'yes' : 'no']] },
  chain: { text: "Empat blok. Setiap header menyimpan hash header sebelumnya dan akar Merkle transaksinya.", facts: () => [["hash terbaru", M.HDR.at(-1).hash.slice(0, 16)]] },
  prevs: { text: "Hash blok sebelumnya: penunjuk hash yang membentuk rantai.", facts: () => M.HDR.slice(1).map((h, i) => [`block ${i + 2}`, h.prev.slice(0, 12)]) },
  edited: { text: "Satu transaksi diubah setelah kejadian: akar dan hash bloknya berubah, dan penunjuk berikutnya putus.", facts: () => [['was', esc(M.BLOCKS[M.EDIT.b][M.EDIT.i])], ['now', esc(M.EDIT.to)]] },
  pool: { text: "Mempool: transaksi sah yang menunggu dimasukkan, masing-masing membayar tarif biaya dalam satoshi per vB.", facts: () => [['waiting', M.POOL.length]] },
  newblock: { text: `Blok berikutnya: diisi berdasarkan urutan tarif biaya sampai tidak ada lagi yang muat.`, facts: () => [['space', `${M.BLOCK.size} dari ${M.CAP} vB`], ['fees', `${n0(M.BLOCK.fees)} sat`]] },
  double: { text: "Dua transaksi membelanjakan output yang sama. Penambang mengambil biaya yang lebih tinggi; yang lain menjadi tidak sah.", facts: () => [['kept', M.WINNER], ['dropped', M.LOSER]] },
};
