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
    kicker: "Bab 3", title: "Transaksi dan blok", sub: "lejar yang disimpan oleh semua orang",
    body: `
      <p class="lede">Bank menyimpan satu lejar dan semua orang mempercayainya. Blockchain tiada bank: <b>setiap nod menyimpan salinan penuhnya sendiri</b>, dan mereka mesti bersetuju tentang apa yang dikatakannya.</p>
      <p>Bahagian yang sukar ialah <b>pembelanjaan berganda</b>. Wang digital hanyalah data, dan data boleh disalin. Apa yang menghalang Alice menghantar syiling yang sama kepada Bob dan kepada Carol? Dengan satu penyimpan lejar, penyimpan itu menolak pembayaran kedua. Tanpa penyimpan, setiap nod mesti bersetuju pembayaran yang mana datang dahulu.</p>
      <p>Jawapannya ada dua bahagian. Bab ini ialah bahagian pertama: bagaimana pembayaran ditulis (<b>transaksi</b>, 3.1–3.3) dan dibungkus (<b>blok</b>, 3.4–3.5), dan bagaimana nod menyimpan pembayaran yang belum berada dalam blok (3.6). Bab 4 dan 5 ialah bahagian kedua: bagaimana nod bersetuju blok yang mana dikira.</p>
      <p>Dalam rajah, satu pembayaran meninggalkan satu nod dan disampaikan rakan ke rakan sehingga kesemua ${M.NODES} memilikinya.</p>`,
    cam: { target: [ST.ledger, 0.8, 0], az: -4, el: 40, dist: 58 }, lit: 'payment', look: {}, scene: 'ledger',
    fig: "Satu pembayaran disampaikan kepada setiap nod",
  },
  {
    kicker: '3.1', title: "Output yang belum dibelanjakan", sub: "Syiling Bitcoin ialah output",
    body: `
      <p class="lede">Bitcoin tidak mempunyai baki akaun. Transaksi <b>membelanjakan output</b> transaksi terdahulu dan <b>mencipta output baharu</b>. Syiling yang anda miliki ialah <b>output transaksi yang belum dibelanjakan</b> (UTXO) yang dikunci kepada kunci anda.</p>
      <p>Output dibelanjakan <b>sepenuhnya</b>, seperti wang kertas. Untuk membayar Bob ${M.coins(U.outs[0][1])}, Alice membelanjakan outputnya sebanyak ${U.ins.map(([, v]) => M.coins(v)).join(' and ')} (${M.coins(M.IN_SUM)} semuanya), mencipta output ${M.coins(U.outs[0][1])} untuk Bob, dan satu output ${M.coins(U.outs[1][1])} kembali kepada dirinya sebagai <b>baki</b>.</p>
      ${pre([...U.ins.map(([w, v]) => `in    ${M.coins(v).padStart(6)}  ${w}`), ...U.outs.map(([w, v]) => `out   ${M.coins(v).padStart(6)}  ${w}`), `yuran   ${M.coins(M.FEE).padStart(6)}  input − output`], { r: [0, 1], b: [2, 3] })}
      <p>Input tolak output, di sini ${M.coins(M.FEE)}, ialah <b>yuran</b> untuk sesiapa yang memasukkan transaksi itu. Jumlah ialah <b>satoshi</b> yang bulat (1 syiling = ${n0(M.SAT)}).</p>
      <p>Nod menyemak transaksi terhadap set output yang belum dibelanjakan: setiap input mesti berada di dalamnya, dan membelanjakan mengeluarkannya, jadi pembelanjaan kedua tidak sah.</p>`,
    cam: { target: [ST.utxo, 1.2, 0.4], az: -4, el: 30, dist: 58 }, lit: 'tx', look: {}, scene: 'utxo',
    fig: "Dua output dibelanjakan, dua dicipta",
  },
  {
    kicker: '3.2', title: "Skrip kunci", sub: "siapa yang boleh membelanjakan output",
    body: `
      <p class="lede">Setiap output membawa program kecil, iaitu <b>skrip kunci</b>nya. Untuk membelanjakannya, pembelanja membekalkan <b>skrip buka kunci</b>. Nod menjalankan kedua-duanya bersama pada tindanan; output boleh dibelanjakan hanya jika larian berakhir dengan TRUE.</p>
      <p>Kunci “bayar kepada hash kunci awam” (P2PKH) yang lazim berkata: <i>tunjukkan kunci awam yang di-hash kepada ini, dan tandatangan yang sah dengannya</i>.</p>
      ${pre(M.RUN_OK.trace.map(([op, st]) => `${op.padEnd(15)} [${st.join(', ')}]`), { b: [0, 1], r: [M.SCRIPT.length - 1] })}
      <p>OP_DUP menyalin kunci; OP_HASH160 meng-hashnya (SHA-256 kemudian RIPEMD-160); OP_EQUALVERIFY menghentikan skrip jika ia berbeza daripada hash kunci itu; OP_CHECKSIG menyemak tandatangan, meninggalkan TRUE.</p>
      <p>Dengan kunci yang berbeza, hash akan berbeza dan skrip akan berhenti pada OP_EQUALVERIFY (dijalankan di sini: ${M.RUN_BAD.ok ? 'passes' : 'fails'}). Script tiada gelung, jadi setiap skrip selesai dengan cepat.</p>`,
    cam: { target: [ST.script - 1.4, 2.6, -1], az: 0, el: 10, dist: 46 }, lit: 'stack', look: {}, scene: 'script',
    fig: "Skrip P2PKH dijalankan pada tindanan",
  },
  {
    kicker: '3.3', title: "Akaun dan nonce", sub: "Ethereum menyimpan baki",
    body: `
      <p class="lede">Ethereum menggunakan <b>model akaun</b> sebaliknya: keadaan ialah jadual akaun, masing-masing dengan <b>baki</b> dan <b>nonce</b>, bilangan transaksi yang telah dihantarnya.</p>
      <p>Transaksi berkata “pindahkan ${M.coins(M.ACCT.send)} daripada Alice kepada Bob”, membawa nonce Alice (${M.ACCT.nonce}), dan ditandatangani. Ia sah hanya jika baki Alice mencukupi dan nonce-nya sama dengan nonce semasa Alice. Selepas itu Alice mempunyai ${M.coins(M.AFTER.alice)} dan nonce ${M.AFTER.nonce}; Bob mempunyai ${M.coins(M.AFTER.bob)}.</p>
      ${tbl(['', "UTXO (Bitcoin)", "akaun (Ethereum)"], [['state', "set output yang belum dibelanjakan", "baki dan nonce bagi setiap akaun"], ["satu pembayaran", "membelanjakan output sepenuhnya, membuat baki", "menolak dan menambah baki"], ["menghalang ulangan", "output boleh dibelanjakan sekali sahaja", "setiap nonce boleh digunakan sekali sahaja"]])}
      <p>Nonce itulah yang menghalang <b>ulangan</b>: sesiapa sahaja boleh menyiarkan semula transaksi bertandatangan Alice, tetapi nonce-nya sudah digunakan, jadi ia ditolak.</p>`,
    cam: { target: [ST.account, 1.4, 0], az: -4, el: 20, dist: 54 }, lit: 'acctx', look: {}, scene: 'account',
    fig: "Satu pindahan, dan ulangan ditolak",
  },
  {
    kicker: '3.4', title: "Pengepala blok", sub: "80 bait yang berkomitmen kepada segala-galanya",
    body: `
      <p class="lede"><b>Blok</b> ialah kelompok transaksi tambah <b>pengepala</b>. Pengepala Bitcoin ialah ${M.HEADER_BYTES} bait dan mempunyai enam medan.</p>
      ${tbl(['field', 'bytes', "apa yang dipegangnya"], M.FIELDS.map(([f, b], i) => [f, b, ["versi peraturan", "hash pengepala sebelumnya", "akar Merkle bagi transaksi", "saat sejak 1970", "sasaran (Bab 4)", "apa yang diubah oleh pelombong"][i]]))}
      <p>Melalui <b>akar Merkle</b>, meng-hash pengepala berkomitmen kepada setiap transaksi; melalui hash sebelumnya, kepada seluruh sejarah sebelumnya.</p>
      <p>Rajah ini membina semula pengepala pertama Bitcoin, <b>blok genesis</b> (${M.GENESIS_DATE}), dan meng-hashnya dua kali dengan SHA-256:</p>
      ${pre([M.GENESIS_HASH], { r: [0] })}
      <p>Ia ${G.ok ? 'matches' : "tidak sepadan"} hash yang diterbitkan, dan bermula dengan ${M.ZEROS} digit heks sifar (Bab 4).</p>`,
    cam: { target: [ST.header, 1.6, -0.8], az: -4, el: 26, dist: 76 }, lit: 'header', look: {}, scene: 'header',
    fig: "Pengepala genesis, medan demi medan",
  },
  {
    kicker: '3.5', title: "Rantaian blok", sub: "ubah satu pembayaran, rosakkan setiap blok selepasnya",
    body: `
      <p class="lede">Setiap pengepala menyimpan hash pengepala sebelumnya. Penuding hash dan pokok Merkle dalam Bab 1 kini bergabung: transaksi dilindungi oleh akar Merkle bloknya, akar itu oleh hash pengepala, dan hash itu oleh pengepala seterusnya.</p>
      <p>Dalam rajah, seseorang mengubah “${esc(M.BLOCKS[M.EDIT.b][M.EDIT.i])}” dalam blok ${M.EDIT.b + 1} menjadi “${esc(M.EDIT.to)}”. Akar Merkle blok itu berubah, jadi hash pengepalanya berubah, jadi penuding blok sebelumnya bagi blok ${M.EDIT.b + 2} tidak lagi sepadan. Membetulkannya mengubah hash blok ${M.EDIT.b + 2}, dan seterusnya hingga blok terbaharu.</p>
      ${pre(M.HDR.map((h, i) => `blok ${i + 1}  akar ${h.root.slice(0, 8)} → ${M.HDR_T[i].root.slice(0, 8)}   hash ${h.hash.slice(0, 8)} → ${M.HDR_T[i].hash.slice(0, 8)}`), { r: M.HDR.map((_, i) => i).filter(i => i >= M.EDIT.b) })}
      <p>Jadi nod yang hanya mengetahui <b>hash blok terkini</b> boleh menyemak seluruh sejarah. Menulis semula sejarah bermakna mengulang setiap blok kemudian, dan Bab 4 menjadikan setiap blok mahal untuk diulang.</p>`,
    cam: { target: [ST.blocks, 0.6, 0], az: -4, el: 52, dist: 100 }, lit: 'edited', look: {}, scene: 'blocks',
    fig: "Pembayaran yang disunting memutuskan penuding seterusnya",
  },
  {
    kicker: '3.6', title: "Mempool dan pembelanjaan berganda", sub: "menunggu blok",
    body: `
      <p class="lede">Transaksi baharu disemak oleh setiap nod dan disimpan dalam <b>mempool</b>nya, kumpulan transaksi sah yang belum berada dalam blok. Ruang blok terhad, jadi pelombong memilih transaksi yang membayar <b>yuran per unit saiz</b> yang paling tinggi.</p>
      <p>Dalam rajah, blok mempunyai ruang untuk ${M.CAP} vB (bait maya). Mengambil transaksi daripada kadar yuran tertinggi ke bawah, pelombong memuatkan ${M.BLOCK.inBlock.length}: ${M.BLOCK.inBlock.map(t => t[0]).join(', ')}, memperoleh ${n0(M.BLOCK.fees)} satoshi dalam yuran. Blok Bitcoin sebenar dihadkan kepada ${n0(M.MAX_WEIGHT)} unit berat (kira-kira sejuta vB) sejak peningkatan SegWit pada 2017.</p>
      <p>${M.CONFLICT[0]} dan ${M.CONFLICT[1]} kedua-duanya membelanjakan output yang sama: <b>pembelanjaan berganda</b>. Setiap satu sah bersendirian, tetapi hanya satu boleh berada dalam rantaian. Pelombong mengambil ${M.WINNER}, yang membayar lebih; apabila blok diterima, ${M.LOSER} tidak sah dan dibuang daripada setiap mempool.</p>
      <p>Jadi peniaga tidak patut mempercayai pembayaran yang masih dalam mempool: pembayar boleh memintasnya dengan konflik berbayar yuran lebih tinggi. Kedalaman yang selamat dibincangkan dalam Bab 4.</p>`,
    cam: { target: [ST.mempool, 0.6, 0], az: -4, el: 50, dist: 62 }, lit: 'double', look: {}, scene: 'mempool',
    fig: "Kadar yuran tertinggi memenuhi blok",
  },
];

export const PLATES = {
  nodes: { text: "Setiap nod penuh menyimpan seluruh rantaian dan menyemak sendiri setiap blok dan transaksi.", facts: () => [['nodes', M.NODES]] },
  payment: { text: "Satu pembayaran, disampaikan dari nod ke nod sehingga semua memilikinya.", facts: s => [['spread', `${Math.round(100 * M.ledgerAt(at(s, 'ledger')).spread)}%`]] },
  inputs: { text: "Output yang belum dibelanjakan milik Alice, masing-masing dibelanjakan sepenuhnya.", facts: () => U.ins.map(([w, v], i) => [`input ${i + 1}`, M.coins(v)]) },
  tx: { text: "Transaksi: rujukan kepada output yang dibelanjakannya, tandatangan Alice, dan output baharu.", facts: () => [['in', M.coins(M.IN_SUM)], ['out', M.coins(M.OUT_SUM)], ['fee', M.coins(M.FEE)]] },
  outputs: { text: "Output baharu: pembayaran kepada Bob, dan baki kembali kepada Alice.", facts: () => U.outs.map(([w, v]) => [esc(w), M.coins(v)]) },
  fee: { text: "Yuran: input tolak output, dikutip oleh pelombong yang memasukkan transaksi.", facts: () => [['fee', `${M.coins(M.FEE)} (${n0(M.FEE)} satoshi)`]] },
  code: { text: "Skrip buka kunci (biru: tandatangan dan kunci awam) diikuti skrip kunci.", facts: () => [['items', M.SCRIPT.length]] },
  stack: { text: "Tindanan. Skrip berjaya jika ia berakhir dengan TRUE di atas.", facts: s => { const k = M.scriptAt(at(s, 'script')).step; return [['step', `${k} of ${M.SCRIPT.length}`], ['op', k ? esc(M.SCRIPT[k - 1]) : '—']]; } },
  accounts: { text: "Dua akaun, masing-masing dengan baki dan nonce.", facts: s => { const a = M.accountAt(at(s, 'account')).applied; return [["Alice", `${M.coins(a ? M.AFTER.alice : M.ACCT.alice)}, nonce ${a ? M.AFTER.nonce : M.ACCT.nonce}`], ["Ladung", M.coins(a ? M.AFTER.bob : M.ACCT.bob)]]; } },
  acctx: { text: "Pindahan bertandatangan, membawa nonce penghantar.", facts: () => [['amount', M.coins(M.ACCT.send)], ['nonce', M.ACCT.nonce]] },
  replay: { text: "Transaksi bertandatangan yang sama, dihantar semula oleh orang lain. Nonce-nya telah digunakan, jadi ia ditolak.", facts: () => [['nonce', `${M.ACCT.nonce} (sudah digunakan)`]] },
  header: { text: "Pengepala blok Bitcoin: enam medan, 80 bait.", facts: () => M.FIELDS.map(([f, b]) => [f, `${b} bytes`]) },
  hdrhash: { text: "Hash blok: SHA-256 digunakan dua kali pada 80 bait pengepala.", facts: () => [["hash genesis", `${M.GENESIS_HASH.slice(0, 16)}…`], ["sepadan dengan yang diterbitkan", G.ok ? 'yes' : 'no']] },
  chain: { text: "Empat blok. Setiap pengepala menyimpan hash pengepala sebelumnya dan akar Merkle transaksinya.", facts: () => [["hash terkini", M.HDR.at(-1).hash.slice(0, 16)]] },
  prevs: { text: "Hash blok sebelumnya: penuding hash yang membentuk rantaian.", facts: () => M.HDR.slice(1).map((h, i) => [`block ${i + 2}`, h.prev.slice(0, 12)]) },
  edited: { text: "Satu transaksi diubah selepas kejadian: akar dan hash bloknya berubah, dan penuding seterusnya terputus.", facts: () => [['was', esc(M.BLOCKS[M.EDIT.b][M.EDIT.i])], ['now', esc(M.EDIT.to)]] },
  pool: { text: "Mempool: transaksi sah yang menunggu untuk dimasukkan, masing-masing membayar kadar yuran dalam satoshi per vB.", facts: () => [['waiting', M.POOL.length]] },
  newblock: { text: `Blok seterusnya: diisi mengikut kadar yuran sehingga tiada yang muat lagi.`, facts: () => [['space', `${M.BLOCK.size} daripada ${M.CAP} vB`], ['fees', `${n0(M.BLOCK.fees)} sat`]] },
  double: { text: "Dua transaksi membelanjakan output yang sama. Pelombong mengekalkan yuran yang lebih tinggi; yang satu lagi menjadi tidak sah.", facts: () => [['kept', M.WINNER], ['dropped', M.LOSER]] },
};
