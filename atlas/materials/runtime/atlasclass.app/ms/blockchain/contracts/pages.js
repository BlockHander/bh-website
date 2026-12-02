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
    kicker: "Bab 6", title: "Kontrak pintar", sub: "program yang tinggal dalam rantaian",
    body: `
      <p class="lede">Skrip Bitcoin hanya menentukan siapa yang boleh membelanjakan syiling. Ethereum (2015) membenarkan sesiapa sahaja menggunakan <b>kontrak pintar</b>: program dengan alamatnya sendiri, bakinya sendiri dan storannya sendiri, dijalankan oleh setiap nod dengan cara yang sama persis.</p>
      <p>Kontrak tidak berbuat apa-apa dengan sendirinya. Ia berjalan apabila transaksi memanggil salah satu fungsinya, dan storannya menyimpan hasilnya untuk panggilan seterusnya. Kontrak ini, dalam Solidity, mengira pemanggilnya:</p>
      ${pre(["contract Counter {", "    uint256 public count;", "    function increment() public {", "        count = count + 1;", '    }', '}'], { r: [3] })}
      <p>Setiap nod menjalankan setiap panggilan dan mesti mencapai stor baharu yang sama, jadi kontrak tidak boleh membaca jam, melambung syiling atau mengambil halaman web dengan sendirinya: apa-apa yang di luar rantaian mesti dibawa masuk melalui transaksi.</p>
      <p>Bab ini merangkumi mesin yang menjalankannya (6.1), cara membayar untuknya (6.2), satu pepijat klasik (6.3), token (6.4), dan dua cara untuk melakukan lebih daripada yang mampu ditampung oleh rantaian asas (6.5, 6.6).</p>`,
    cam: { target: [ST.counter - 3, 1.6, 0], az: -6, el: 26, dist: 52 }, lit: 'storage', look: {}, scene: 'counter',
    fig: "Tiga panggilan kepada increment()",
  },
  {
    kicker: '6.1', title: "EVM", sub: "mesin tindanan, setiap langkah dibayar",
    body: `
      <p class="lede">Kontrak dikompil menjadi bytecode untuk <b>Ethereum Virtual Machine</b>: mesin tindanan dengan perkataan 256 bit, seperti Bitcoin Script tetapi dengan gelung, storan dan panggilan kepada kontrak lain.</p>
      <p>Setiap opcode mengeluarkan inputnya daripada tindanan dan menolak hasilnya. Rajah ini menjalankan program yang mengira (2 + 3) × 4:</p>
      ${tbl(['opcode', "tindanan selepas", "gas setakat ini"], M.TRACE.map(r => [r.op, r.stack.join(', '), r.gas]))}
      <p>Setiap opcode mempunyai kos <b>gas</b> tetap: ${Object.entries(M.GAS).map(([k, v]) => `${k} ${v}`).join(', ')}. Menulis ke storan jauh lebih mahal (beribu-ribu gas), kerana setiap nod mesti menyimpannya selama-lamanya.</p>
      <p>Gelung dibenarkan, jadi sesuatu program mungkin tidak berhenti. Gas menyelesaikan masalah itu: transaksi menetapkan had gas, dan jika program kehabisan gas, ia dihentikan, perubahannya dibatalkan, dan gas yang telah digunakan tetap dibayar.</p>`,
    cam: { target: [ST.evm - 1, 2.4, 0], az: -4, el: 14, dist: 50 }, lit: 'stack', look: {}, scene: 'evm',
    fig: "Bytecode, tindanan dan gas",
  },
  {
    kicker: '6.2', title: "Yuran gas", sub: "yuran asas yang dibakar",
    body: `
      <p class="lede">Yuran transaksi ialah gas yang digunakan × harga setiap gas. Pindahan ether biasa menggunakan ${n0(M.TRANSFER_GAS)} gas. Sejak peningkatan London (Ogos 2021, EIP-1559), harga itu mempunyai dua bahagian:</p>
      <div class="eq">${tex(String.raw`\text{fee} = \text{gas} \times (\text{base fee} + \text{tip})`)}</div>
      <p><b>Yuran asas</b> ditetapkan oleh protokol dan <b>dibakar</b>, iaitu dimusnahkan dan bukan dibayar kepada sesiapa. <b>Tip</b> pula diberikan kepada pencadang blok. Setiap blok mempunyai sasaran gas, separuh daripada hadnya; yuran asas untuk blok seterusnya naik apabila sesuatu blok lebih penuh daripada sasaran dan turun apabila lebih kosong, paling banyak 12.5%:</p>
      <div class="eq">${tex(String.raw`b_{n+1} = b_n\left(1 + \frac{1}{8}\cdot\frac{\text{used} - \text{target}}{\text{target}}\right)`)}</div>
      <p>Dalam rajah, empat blok penuh menaikkan ${M.BASE0} gwei kepada ${M.BASES[4].toFixed(2)} gwei (×1.125 setiap satu); dua blok kosong menurunkannya sebanyak 12.5% setiap satu. Dengan had ${n0(M.LIMIT)} gas, sesebuah blok boleh memuatkan paling banyak ${n0(M.MAX_TRANSFERS)} pindahan biasa, kira-kira ${Math.round(M.MAX_TRANSFERS / M.BLOCK_S)} sesaat.</p>`,
    cam: { target: [ST.fee - 2, 3.2, -1], az: -2, el: 6, dist: 50 }, lit: 'basefee', look: {}, scene: 'fee',
    fig: "Yuran asas mengikut permintaan",
  },
  {
    kicker: '6.3', title: "Reentrancy", sub: "pepijat yang memecahkan Ethereum",
    body: `
      <p class="lede">Kontrak yang menghantar ether menyerahkan kawalan kepada penerima, yang mungkin kontrak lain yang menjalankan kod apabila menerima. Jika penghantar belum selesai mengemas kini keadaannya sendiri, kod itu boleh memanggil masuk semula.</p>
      ${pre(["function withdraw() public {", "    uint256 amount = balance[msg.sender];", "    (bool ok, ) = msg.sender.call{value: amount}(\"\");", '    require(ok);', "    balance[msg.sender] = 0;", '}'], { r: [2], b: [4] })}
      <p>Peti besi menghantar dahulu (merah) dan menolkan baki kemudian (biru). Kontrak penyerang memanggil withdraw() sekali lagi dari dalam penghantaran itu; bakinya masih menunjukkan ${M.DEPOSIT} ETH setiap kali, dan dalam rajah ${M.DRAIN.length} panggilan mengambil kesemua ${M.VAULT} ETH.</p>
      <p>Pembetulannya: kemas kini keadaan sebelum memanggil keluar (“checks, effects, interactions”).</p>
      <p>Pada ${M.DAO.date}, pepijat ini menguras kira-kira ${M.DAO.eth} ETH daripada The DAO, dana usaha teroka yang dibiayai ramai dan dijalankan oleh sebuah kontrak. Pada ${M.DAO.fork}, Ethereum melakukan hard fork untuk memulangkan dana itu. Mereka yang menolak fork tersebut mengekalkan rantaian asal, yang kini dikenali sebagai Ethereum Classic.</p>`,
    cam: { target: [ST.reenter - 1, 1.6, 0], az: -4, el: 22, dist: 48 }, lit: 'attacker', look: {}, scene: 'reenter',
    fig: "Withdraw, berulang kali",
  },
  {
    kicker: '6.4', title: "Token", sub: "lejar di dalam kontrak",
    body: `
      <p class="lede"><b>Token</b> bukan syiling rantaian. Ia ialah kontrak yang menyimpan jadual daripada alamat kepada jumlah dan mengubahnya apabila dipanggil.</p>
      ${pre(["mapping(address => uint256) public balanceOf;", '', "function transfer(address to, uint256 amount) public {", "    require(balanceOf[msg.sender] >= amount);", "    balanceOf[msg.sender] -= amount;", "    balanceOf[to] += amount;", '}'], { r: [4, 5] })}
      <p>Piawaian <b>ERC-20</b> (dicadangkan 2015) menetapkan nama transfer, balanceOf, approve dan beberapa lagi, supaya dompet dan bursa boleh mengendalikan sebarang token dengan cara yang sama. Dalam rajah, ${M.SENDS.length} pindahan menggerakkan token antara tiga pemegang; jumlahnya kekal ${M.SUPPLY}.</p>
      <p>Token <b>ERC-721</b> tidak boleh ditukar ganti: setiap satu mempunyai id sendiri dan seorang pemilik, jadi jadual memetakan id kepada pemilik dan bukan pemilik kepada jumlah.</p>
      <p>Oleh sebab token hanyalah jadual, sesiapa yang menulis kontrak menentukan peraturannya: ada yang boleh mencipta lebih banyak token atau membekukan akaun. Membaca kodnya memberitahu apa sebenarnya token itu.</p>`,
    cam: { target: [ST.token - 1, 3.6, -1], az: -2, el: 6, dist: 48 }, lit: 'changed', look: {}, scene: 'token',
    fig: "Baki dalam satu kontrak",
  },
  {
    kicker: '6.5', title: "Rollup", sub: "laksana di tempat lain, selesaikan di sini",
    body: `
      <p class="lede">Setiap nod menjalankan setiap transaksi, jadi rantaian asas perlahan dan ruangnya terhad. <b>Rollup</b> menjalankan transaksi pada rantaian berasingan dan menyiarkannya ke rantaian asas dalam kelompok termampat, bersama komitmen kepada keadaan yang terhasil.</p>
      <p>Oleh sebab data berada di rantaian asas, sesiapa sahaja boleh membina semula keadaan rollup, dan pengguna sentiasa boleh mengeluarkan dana. Persoalannya ialah bagaimana rantaian asas tahu bahawa keadaan baharu sesuatu kelompok itu betul:</p>
      ${tbl(['', "rollup optimistik", "rollup ZK"], [['assumes', "sah kecuali dicabar", 'nothing'], ['proof', "bukti penipuan, jika ada yang membantah", "bukti kesahan bersama setiap kelompok"], ['withdrawal', `menunggu tempoh cabaran (kira-kira ${M.CHALLENGE_DAYS} hari)`, "sebaik sahaja bukti disahkan"]])}
      <p>Dalam rajah, ${M.BATCH * M.BATCHES} transaksi rollup menjadi ${M.BATCHES} siaran. Sejak peningkatan Dencun (${M.BLOBS}, EIP-4844), rollup menyiarkan datanya sebagai <b>blob</b> yang lebih murah dan disimpan oleh nod selama kira-kira 18 hari.</p>`,
    cam: { target: [ST.rollup + 1.5, 0.8, 0.5], az: -4, el: 40, dist: 64 }, lit: 'batch', look: {}, scene: 'rollup',
    fig: "Banyak transaksi, satu kelompok",
  },
  {
    kicker: '6.6', title: "Saluran pembayaran", sub: "dua transaksi, banyak pembayaran",
    body: `
      <p class="lede">Dua pihak yang kerap membayar satu sama lain boleh mengunci dana dalam <b>saluran</b>: satu transaksi dalam rantaian meletakkan syiling di bawah kontrak (atau multisig 2-daripada-2) yang memerlukan kedua-dua tandatangan mereka.</p>
      <p>Setiap pembayaran hanyalah pembahagian baharu dana itu, ditandatangani oleh kedua-duanya dan disimpan oleh kedua-duanya, tetapi tidak disiarkan. Dalam rajah, Alice membayar Bob ${M.PAY} ETH sebanyak ${M.NPAY} kali; pembahagian berubah daripada ${M.CHAN[0].join(' | ')} kepada ${M.CHAN[M.NPAY].join(' | ')}. Hanya pembahagian terakhir disiarkan, dalam transaksi penutupan.</p>
      <p>Jika satu pihak menyiarkan pembahagian lama yang memihak kepadanya, pihak lain mempunyai tempoh untuk menyiarkan pembahagian bertandatangan yang lebih baharu, dan dalam <b>Lightning Network</b> Bitcoin, penipu kehilangan segala-galanya dalam saluran. Jadi setiap pihak mesti memantau rantaian, atau membayar watchtower untuk berbuat demikian.</p>
      <p>Saluran boleh dihubungkan menjadi rangkaian: Alice boleh membayar Carol melalui Bob tanpa saluran kepada Carol, dengan pembayaran berkunci hash yang diselesaikan di sepanjang seluruh laluan atau tidak langsung.</p>`,
    cam: { target: [ST.channel - 1, 1, 1.5], az: -4, el: 30, dist: 56 }, lit: 'split', look: {}, scene: 'channel',
    fig: "Pembayaran di dalam saluran",
  },
];

export const PLATES = {
  contract: { text: "Kontrak: kod pada satu alamat, dijalankan oleh setiap nod setiap kali ia dipanggil.", facts: () => [['functions', 'increment()']] },
  storage: { text: "Storan kontrak: satu nombor, disimpan dalam rantaian antara panggilan.", facts: s => [['count', M.counterAt(at(s, 'counter')).count]] },
  callers: { text: "Tiga transaksi, masing-masing memanggil increment().", facts: () => M.CALLS.map(c => [c, 'increment()']) },
  call: { text: "Satu panggilan sedang berjalan: count = count + 1.", facts: () => [['function', 'increment()']] },
  program: { text: "Bytecode, satu opcode setiap langkah.", facts: () => M.PROG.map(([op, a], i) => [`step ${i + 1}`, a === undefined ? op : `${op} ${a}`]) },
  stack: { text: "Tindanan: perkataan teratas berwarna merah.", facts: s => { const r = M.TRACE[M.evmAt(at(s, 'evm')).k]; return [['after', r.op], ['stack', r.stack.join(', ')]]; } },
  gas: { text: "Gas yang digunakan setakat ini: setiap opcode mempunyai kos tetap.", facts: s => [['gas', M.TRACE[M.evmAt(at(s, 'evm')).k].gas], ["keseluruhan program", M.GAS_TOTAL]] },
  basefee: { text: "Yuran asas dalam setiap blok, dalam gwei setiap gas. Ia dibakar.", facts: () => M.BASES.slice(0, 6).map((b, i) => [`block ${i + 1}`, b.toFixed(2)]) },
  fullness: { text: "Gas yang digunakan oleh setiap blok sebagai bahagian daripada hadnya; sasarannya ialah 50%.", facts: () => M.FULL.slice(0, 6).map((f, i) => [`block ${i + 1}`, `${Math.round(f * 100)}%`]) },
  vault: { text: "Peti besi: menghantar sebelum menolkan baki.", facts: s => { const k = M.reenterAt(at(s, 'reenter')).k; return [['left', `${k ? M.DRAIN[k - 1] : M.VAULT} ETH`]]; } },
  attacker: { text: "Kontrak penyerang: apabila menerima ether, ia memanggil withdraw() sekali lagi.", facts: s => [['taken', `${M.reenterAt(at(s, 'reenter')).k * M.DEPOSIT} ETH`], ['deposited', `${M.DEPOSIT} ETH`]] },
  coins: { text: "Ether dalam peti besi: satu syiling ialah deposit penyerang, selebihnya milik orang lain.", facts: () => [['total', `${M.VAULT} ETH`]] },
  loop: { text: "withdraw → send → receive → withdraw, sebelum baki sempat ditetapkan kepada sifar.", facts: () => [["panggilan untuk mengosongkannya", M.DRAIN.length]] },
  balances: { text: "balanceOf: jadual pemegang dan jumlah bagi token.", facts: s => { const k = M.tokenAt(at(s, 'token')).k; return M.HOLDERS.map(([h], i) => [h, M.BALS[k][i]]); } },
  changed: { text: "Dua baki yang diubah oleh pindahan terakhir.", facts: s => { const k = M.tokenAt(at(s, 'token')).k; return k ? [['from', M.HOLDERS[M.SENDS[k - 1][0]][0]], ['to', M.HOLDERS[M.SENDS[k - 1][1]][0]], ['amount', M.SENDS[k - 1][2]]] : [['transfers', 0]]; } },
  l2: { text: "Rollup: rantaian berasingan tempat transaksi dijalankan.", facts: () => [["saiz kelompok", M.BATCH]] },
  txs: { text: "Transaksi rollup yang menunggu kelompok seterusnya.", facts: s => [["setakat ini", Math.floor(M.rollupAt(at(s, 'rollup')).n)]] },
  l1: { text: "Rantaian asas, yang menyimpan data dan komitmen keadaan bagi setiap kelompok.", facts: () => [["data sejak 2024", 'blobs']] },
  batch: { text: "Satu kelompok: banyak transaksi rollup dalam satu siaran rantaian asas.", facts: s => [['posted', Math.floor(M.rollupAt(at(s, 'rollup')).n / M.BATCH)]] },
  parties: { text: "Alice dan Bob: kedua-duanya menandatangani setiap pembahagian baharu.", facts: () => [['locked', `${M.CH.alice + M.CH.bob} ETH`]] },
  split: { text: "Dana saluran, dibahagikan antara Alice (biru) dan Bob (merah).", facts: s => { const k = M.channelAt(at(s, 'channel')).k; return [["Alice", M.CHAN[k][0]], ["Ladung", M.CHAN[k][1]], ['payments', k]]; } },
  onchain: { text: "Dua transaksi sahaja yang dilihat oleh rantaian: buka dan tutup.", facts: () => [["dalam rantaian", 2], ['payments', M.NPAY]] },
};
