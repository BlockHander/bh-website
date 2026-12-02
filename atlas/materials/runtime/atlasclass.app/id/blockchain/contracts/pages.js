// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every count, fee and balance comes from model.js (the EVM trace and the drain are run there).
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const pre = (lines, { r = [], b = [] } = {}) => `<pre class="code">${lines.map((l, i) => r.includes(i) ? `<span class="r">${esc(l)}</span>` : b.includes(i) ? `<span class="b">${esc(l)}</span>` : esc(l)).join('\n')}</pre>`;
const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const n0 = v => v.toLocaleString('en-US');
const at = (s, k) => M.T(s, k);
const pct = (a, b) => `${((b / a - 1) * 100).toFixed(1)}%`;

export const PAGES = [
  {
    kicker: "Bab 6", title: "Kontrak pintar", sub: "program yang hidup di dalam rantai",
    body: `
      <p class="lede">Skrip Bitcoin hanya menentukan siapa yang boleh membelanjakan sebuah koin. Ethereum (2015) memungkinkan siapa pun men-deploy <b>kontrak pintar</b>: program dengan alamat, saldo, dan penyimpanannya sendiri, yang dijalankan oleh setiap node dengan cara yang persis sama.</p>
      <p>Kontrak tidak melakukan apa-apa sendiri. Ia berjalan ketika sebuah transaksi memanggil salah satu fungsinya, dan penyimpanannya menyimpan hasilnya untuk panggilan berikutnya. Kontrak ini, dalam Solidity, menghitung pemanggilnya:</p>
      ${pre(["contract Counter {", "    uint256 public count;", "    function increment() public {", "        count = count + 1;", '    }', '}'], { r: [3] })}
      <p>Setiap node menjalankan setiap panggilan dan harus mencapai penyimpanan baru yang sama, sehingga kontrak tidak bisa membaca jam, melempar koin, atau mengambil halaman web sendiri: apa pun dari luar rantai harus dibawa masuk lewat transaksi.</p>
      <p>Bab ini membahas mesin yang menjalankannya (6.1), cara membayarnya (6.2), sebuah bug klasik (6.3), token (6.4), dan dua cara untuk menampung lebih banyak daripada yang sanggup ditampung rantai dasar (6.5, 6.6).</p>`,
    cam: { target: [ST.counter - 3, 1.6, 0], az: -6, el: 26, dist: 52 }, lit: 'storage', look: {}, scene: 'counter',
    fig: "Tiga panggilan ke increment()",
  },
  {
    kicker: '6.1', title: "EVM", sub: "mesin stack, setiap langkah dibayar",
    body: `
      <p class="lede">Kontrak dikompilasi menjadi bytecode untuk <b>Ethereum Virtual Machine</b>: mesin stack dengan kata 256-bit, seperti Bitcoin Script tetapi dengan perulangan, penyimpanan, dan pemanggilan ke kontrak lain.</p>
      <p>Setiap opcode mengambil inputnya dari stack lalu mendorong hasilnya. Gambar ini menjalankan program yang menghitung (2 + 3) × 4:</p>
      ${tbl(['opcode', "stack sesudahnya", "gas sejauh ini"], M.TRACE.map(r => [r.op, r.stack.join(', '), r.gas]))}
      <p>Setiap opcode punya biaya <b>gas</b> tetap: ${Object.entries(M.GAS).map(([k, v]) => `${k} ${v}`).join(', ')}. Menulis ke penyimpanan jauh lebih mahal (ribuan gas), karena setiap node harus menyimpannya selamanya.</p>
      <p>Perulangan diperbolehkan, jadi sebuah program bisa saja tidak pernah berhenti. Gas mengatasinya: transaksi menetapkan batas gas, dan jika program kehabisan gas, program dihentikan, perubahannya dibatalkan, dan gas yang terpakai tetap dibayar.</p>`,
    cam: { target: [ST.evm - 1, 2.4, 0], az: -4, el: 14, dist: 50 }, lit: 'stack', look: {}, scene: 'evm',
    fig: "Bytecode, stack, dan gas",
  },
  {
    kicker: '6.2', title: "Biaya gas", sub: "biaya dasar yang dibakar",
    body: `
      <p class="lede">Biaya sebuah transaksi adalah gas terpakai × harga per gas. Transfer ether biasa memakai ${n0(M.TRANSFER_GAS)} gas. Sejak pembaruan London (Agustus 2021, EIP-1559) harganya terdiri dari dua bagian:</p>
      <div class="eq">${tex(String.raw`\text{fee} = \text{gas} \times (\text{base fee} + \text{tip})`)}</div>
      <p><b>Biaya dasar</b> ditetapkan oleh protokol dan <b>dibakar</b>, dimusnahkan dan tidak dibayarkan kepada siapa pun. <b>Tip</b> diberikan kepada pengusul blok. Setiap blok punya target gas, setengah dari batasnya; biaya dasar untuk blok berikutnya naik ketika sebuah blok lebih penuh daripada target dan turun ketika lebih kosong, paling banyak 12.5%:</p>
      <div class="eq">${tex(String.raw`b_{n+1} = b_n\left(1 + \frac{1}{8}\cdot\frac{\text{used} - \text{target}}{\text{target}}\right)`)}</div>
      <p>Pada gambar, empat blok penuh menaikkan ${M.BASE0} gwei menjadi ${M.BASES[4].toFixed(2)} gwei (×1.125 setiap kali); dua blok kosong memotongnya 12.5% setiap kali. Dengan batas ${n0(M.LIMIT)} gas, sebuah blok muat paling banyak ${n0(M.MAX_TRANSFERS)} transfer biasa, sekitar ${Math.round(M.MAX_TRANSFERS / M.BLOCK_S)} per detik.</p>`,
    cam: { target: [ST.fee - 2, 3.2, -1], az: -2, el: 6, dist: 50 }, lit: 'basefee', look: {}, scene: 'fee',
    fig: "Biaya dasar mengikuti permintaan",
  },
  {
    kicker: '6.3', title: "Reentrancy", sub: "bug yang membelah Ethereum",
    body: `
      <p class="lede">Kontrak yang mengirim ether menyerahkan kendali kepada penerimanya, yang bisa berupa kontrak lain yang menjalankan kode saat menerima. Jika pengirim belum selesai memperbarui keadaannya sendiri, kode itu bisa memanggil balik ke dalam.</p>
      ${pre(["function withdraw() public {", "    uint256 amount = balance[msg.sender];", "    (bool ok, ) = msg.sender.call{value: amount}(\"\");", '    require(ok);', "    balance[msg.sender] = 0;", '}'], { r: [2], b: [4] })}
      <p>Brankas mengirim lebih dulu (merah) dan mengosongkan saldo sesudahnya (biru). Kontrak penyerang memanggil withdraw() lagi dari dalam pengiriman itu; saldonya masih terbaca ${M.DEPOSIT} ETH setiap kali, dan pada gambar ${M.DRAIN.length} panggilan mengambil seluruh ${M.VAULT} ETH.</p>
      <p>Perbaikannya: perbarui keadaan sebelum memanggil ke luar (“checks, effects, interactions”).</p>
      <p>Pada ${M.DAO.date}, bug ini menguras sekitar ${M.DAO.eth} ETH dari The DAO, dana ventura hasil urunan massal yang dijalankan oleh sebuah kontrak. Pada ${M.DAO.fork}, Ethereum melakukan hard fork untuk mengembalikan dana tersebut. Mereka yang menolak fork tetap memakai rantai asli, yang kini menjadi Ethereum Classic.</p>`,
    cam: { target: [ST.reenter - 1, 1.6, 0], az: -4, el: 22, dist: 48 }, lit: 'attacker', look: {}, scene: 'reenter',
    fig: "Menarik dana, lagi dan lagi",
  },
  {
    kicker: '6.4', title: "Token", sub: "buku besar di dalam kontrak",
    body: `
      <p class="lede"><b>Token</b> bukanlah koin milik rantai. Ia adalah kontrak yang menyimpan tabel dari alamat ke jumlah dan mengubahnya ketika dipanggil.</p>
      ${pre(["mapping(address => uint256) public balanceOf;", '', "function transfer(address to, uint256 amount) public {", "    require(balanceOf[msg.sender] >= amount);", "    balanceOf[msg.sender] -= amount;", "    balanceOf[to] += amount;", '}'], { r: [4, 5] })}
      <p>Standar <b>ERC-20</b> (diusulkan 2015) menetapkan nama-namanya, yaitu transfer, balanceOf, approve, dan beberapa lainnya, sehingga dompet dan bursa dapat menangani token apa pun dengan cara yang sama. Pada gambar, ${M.SENDS.length} transfer memindahkan token di antara tiga pemegang; totalnya tetap ${M.SUPPLY}.</p>
      <p>Token <b>ERC-721</b> bersifat non-fungible: masing-masing punya id sendiri dan satu pemilik, sehingga tabelnya memetakan id ke pemilik, bukan pemilik ke jumlah.</p>
      <p>Karena token hanyalah tabel, siapa pun yang menulis kontraknya menentukan aturannya: ada yang bisa mencetak lebih banyak atau membekukan akun. Membaca kodenya menunjukkan apa sebenarnya token itu.</p>`,
    cam: { target: [ST.token - 1, 3.6, -1], az: -2, el: 6, dist: 48 }, lit: 'changed', look: {}, scene: 'token',
    fig: "Saldo dalam satu kontrak",
  },
  {
    kicker: '6.5', title: "Rollup", sub: "dijalankan di tempat lain, diselesaikan di sini",
    body: `
      <p class="lede">Setiap node menjalankan setiap transaksi, sehingga rantai dasar lambat dan ruangnya langka. <b>Rollup</b> menjalankan transaksi di rantai terpisah dan memostingnya ke rantai dasar dalam batch terkompresi, disertai komitmen terhadap keadaan yang dihasilkan.</p>
      <p>Karena datanya ada di rantai dasar, siapa pun dapat membangun ulang keadaan rollup, dan pengguna selalu bisa menarik dananya. Pertanyaannya adalah bagaimana rantai dasar tahu bahwa keadaan baru sebuah batch itu benar:</p>
      ${tbl(['', "rollup optimistis", "rollup ZK"], [['assumes', "dianggap sah kecuali ditantang", 'nothing'], ['proof', "bukti kecurangan, jika ada yang keberatan", "bukti validitas pada setiap batch"], ['withdrawal', `menunggu jendela tantangan (sekitar ${M.CHALLENGE_DAYS} hari)`, "setelah bukti diverifikasi"]])}
      <p>Pada gambar, ${M.BATCH * M.BATCHES} transaksi rollup menjadi ${M.BATCHES} posting. Sejak pembaruan Dencun (${M.BLOBS}, EIP-4844), rollup memposting datanya sebagai <b>blob</b> yang lebih murah, yang disimpan node selama sekitar 18 hari.</p>`,
    cam: { target: [ST.rollup + 1.5, 0.8, 0.5], az: -4, el: 40, dist: 64 }, lit: 'batch', look: {}, scene: 'rollup',
    fig: "Banyak transaksi, satu batch",
  },
  {
    kicker: '6.6', title: "Kanal pembayaran", sub: "dua transaksi, banyak pembayaran",
    body: `
      <p class="lede">Dua pihak yang sering saling membayar dapat mengunci dana dalam sebuah <b>kanal</b>: satu transaksi on-chain menaruh koin di bawah sebuah kontrak (atau multisig 2-of-2) yang membutuhkan tanda tangan keduanya.</p>
      <p>Setiap pembayaran kemudian hanyalah pembagian baru dari dana itu, ditandatangani dan disimpan oleh keduanya, tetapi tidak disiarkan. Pada gambar Alice membayar Bob ${M.PAY} ETH sebanyak ${M.NPAY} kali; pembagiannya bergeser dari ${M.CHAN[0].join(' | ')} menjadi ${M.CHAN[M.NPAY].join(' | ')}. Hanya pembagian akhir yang diposting, dalam transaksi penutupan.</p>
      <p>Jika satu pihak memposting pembagian lama yang menguntungkannya, pihak lain punya jendela waktu untuk memposting yang lebih baru yang sudah ditandatangani, dan dalam <b>Lightning Network</b> milik Bitcoin, si curang kehilangan semua isi kanal. Jadi masing-masing pihak harus memantau rantai, atau membayar watchtower untuk melakukannya.</p>
      <p>Kanal saling terhubung menjadi jaringan: Alice dapat membayar Carol lewat Bob tanpa punya kanal ke Carol, dengan pembayaran terkunci hash yang diselesaikan di sepanjang seluruh jalur atau tidak sama sekali.</p>`,
    cam: { target: [ST.channel - 1, 1, 1.5], az: -4, el: 30, dist: 56 }, lit: 'split', look: {}, scene: 'channel',
    fig: "Pembayaran di dalam kanal",
  },
];

export const PLATES = {
  contract: { text: "Sebuah kontrak: kode di sebuah alamat, dijalankan oleh setiap node setiap kali dipanggil.", facts: () => [['functions', 'increment()']] },
  storage: { text: "Penyimpanan kontrak: satu angka, disimpan di rantai di antara panggilan.", facts: s => [['count', M.counterAt(at(s, 'counter')).count]] },
  callers: { text: "Tiga transaksi, masing-masing memanggil increment().", facts: () => M.CALLS.map(c => [c, 'increment()']) },
  call: { text: "Sebuah panggilan yang sedang berjalan: count = count + 1.", facts: () => [['function', 'increment()']] },
  program: { text: "Bytecode, satu opcode per langkah.", facts: () => M.PROG.map(([op, a], i) => [`step ${i + 1}`, a === undefined ? op : `${op} ${a}`]) },
  stack: { text: "Stack: kata teratas berwarna merah.", facts: s => { const r = M.TRACE[M.evmAt(at(s, 'evm')).k]; return [['after', r.op], ['stack', r.stack.join(', ')]]; } },
  gas: { text: "Gas terpakai sejauh ini: setiap opcode punya biaya tetap.", facts: s => [['gas', M.TRACE[M.evmAt(at(s, 'evm')).k].gas], ["seluruh program", M.GAS_TOTAL]] },
  basefee: { text: "Biaya dasar di setiap blok, dalam gwei per gas. Biaya ini dibakar.", facts: () => M.BASES.slice(0, 6).map((b, i) => [`block ${i + 1}`, b.toFixed(2)]) },
  fullness: { text: "Gas yang dipakai setiap blok sebagai bagian dari batasnya; targetnya 50%.", facts: () => M.FULL.slice(0, 6).map((f, i) => [`block ${i + 1}`, `${Math.round(f * 100)}%`]) },
  vault: { text: "Brankas: mengirim sebelum mengosongkan saldo.", facts: s => { const k = M.reenterAt(at(s, 'reenter')).k; return [['left', `${k ? M.DRAIN[k - 1] : M.VAULT} ETH`]]; } },
  attacker: { text: "Kontrak penyerang: saat menerima ether, ia memanggil withdraw() lagi.", facts: s => [['taken', `${M.reenterAt(at(s, 'reenter')).k * M.DEPOSIT} ETH`], ['deposited', `${M.DEPOSIT} ETH`]] },
  coins: { text: "Ether di brankas: satu koin adalah setoran penyerang, sisanya milik orang lain.", facts: () => [['total', `${M.VAULT} ETH`]] },
  loop: { text: "withdraw → send → receive → withdraw, sebelum saldo sempat diatur menjadi nol.", facts: () => [["panggilan untuk mengosongkannya", M.DRAIN.length]] },
  balances: { text: "balanceOf: tabel pemegang dan jumlah milik token.", facts: s => { const k = M.tokenAt(at(s, 'token')).k; return M.HOLDERS.map(([h], i) => [h, M.BALS[k][i]]); } },
  changed: { text: "Dua saldo yang diubah oleh transfer terakhir.", facts: s => { const k = M.tokenAt(at(s, 'token')).k; return k ? [['from', M.HOLDERS[M.SENDS[k - 1][0]][0]], ['to', M.HOLDERS[M.SENDS[k - 1][1]][0]], ['amount', M.SENDS[k - 1][2]]] : [['transfers', 0]]; } },
  l2: { text: "Rollup: rantai terpisah tempat transaksi dijalankan.", facts: () => [["ukuran batch", M.BATCH]] },
  txs: { text: "Transaksi rollup yang menunggu batch berikutnya.", facts: s => [["sejauh ini", Math.floor(M.rollupAt(at(s, 'rollup')).n)]] },
  l1: { text: "Rantai dasar, yang menyimpan data dan komitmen keadaan setiap batch.", facts: () => [["data sejak 2024", 'blobs']] },
  batch: { text: "Sebuah batch: banyak transaksi rollup dalam satu posting ke rantai dasar.", facts: s => [['posted', Math.floor(M.rollupAt(at(s, 'rollup')).n / M.BATCH)]] },
  parties: { text: "Alice dan Bob: keduanya menandatangani setiap pembagian baru.", facts: () => [['locked', `${M.CH.alice + M.CH.bob} ETH`]] },
  split: { text: "Dana kanal, dibagi antara Alice (biru) dan Bob (merah).", facts: s => { const k = M.channelAt(at(s, 'channel')).k; return [["Alice", M.CHAN[k][0]], ["Bandul", M.CHAN[k][1]], ['payments', k]]; } },
  onchain: { text: "Hanya dua transaksi yang dilihat rantai: buka dan tutup.", facts: () => [["di rantai", 2], ['payments', M.NPAY]] },
};
