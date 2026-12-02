// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and the
// scene. Every number comes from model.js, where the hypothetical company's books are built and checked.
import * as M from './model.js';
import { ST } from './world.js';

const $ = v => (v < -0.5 ? '−' : '') + '$' + Math.round(Math.abs(v)).toLocaleString('en-US');
const $2 = v => '$' + v.toFixed(2);
const pc = (v, n = 1) => `${(v * 100).toFixed(n)}%`;
const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const cam = (key, { dx = 0, dy = 0.4, az = -4, el = 4, dist = 31 } = {}) => ({ target: [ST[key] + dx, dy, 0], az, el, dist });
const { Y1, Y2, Y3, BS1, BS2, CF2, HH } = M;
const N = M.NAME;
const L = (a, k) => a.find(r => r[0] === k)?.[1];

const startTable = tbl(["kos permulaan", 'kind', 'amount'], M.STARTUP.map(s => [s.what, s.kind === 'one' ? 'one-time' : "perbelanjaan awal", $(s.v)]).concat([["<b>jumlah</b>", '', `<b>${$(M.STARTUP_TOTAL)}</b>`]]));
const costTable = tbl(['', 'fixed', 'variable'], [
  ["<b>langsung</b> (kos barang dijual)", `sewa bengkel ${$(M.RENT)} sebulan`, `${M.VAR.map(([n, v]) => `${n} ${$(v)}`).join(', ')}: ${$(M.VC)} semug`],
  ["<b>tidak langsung</b> (perbelanjaan operasi)", `${M.OPEX_M.map(([n, v]) => `${n} ${$(v)}`).join(', ')}: ${$(M.OPEX)} sebulan`, "sedikit: penghantaran dan yuran kad, paling banyak"],
]);
const isRow = (n, k, b) => [b ? `<b>${n}</b>` : n, ...[Y1, Y2].map(y => (b ? `<b>${$(y[k])}</b>` : $(y[k])))];
const isTable = tbl(['', "Tahun 1", "Tahun 2"], [
  isRow("Hasil", 'rev', 1), isRow("Kos barang dijual", 'cogs'), isRow("Untung kasar", 'gp', 1),
  ...Y2.opex.map(([n], i) => [`&nbsp;&nbsp;${n}`, $(Y1.opex[i][1]), $(Y2.opex[i][1])]), ["&nbsp;&nbsp;yuran permulaan (tidak berulang)", $(Y1.fees), $(Y2.fees)],
  isRow("Perbelanjaan operasi", 'opexT'), isRow("Untung operasi", 'op', 1), isRow("Perbelanjaan faedah", 'interest'), isRow("Pendapatan sebelum cukai", 'pretax', 1),
  isRow(`Cukai (${pc(M.TAX, 0)})`, 'tax'), isRow("Untung bersih", 'net', 1)]);
const mTable = tbl(['', "Tahun 1", "Tahun 2", 'change'], [["margin untung kasar", 'gpm'], ["margin untung operasi", 'opm'], ["margin untung bersih", 'npm']].map(([n, k]) => [n, pc(Y1[k]), pc(Y2[k]), `${((Y2[k] - Y1[k]) * 100).toFixed(1)} points`]));
const projTable = tbl(['', "Sebenar Tahun 2", "Unjuran Tahun 3", 'basis'], [
  ["mug dijual", Y2.mugs.toLocaleString('en-US'), Y3.mugs.toLocaleString('en-US'), "penyelidikan pasaran: dua kedai borong baharu"],
  ['price', $(M.PRICE), $(M.PRICE3), "strategi harga"], ['revenue', $(Y2.rev), $(Y3.rev), ''],
  ["kos barang dijual", $(Y2.cogs), $(Y3.cogs), `sebut harga pembekal: ${$(Y3.vc)} semug; sewa tidak berubah`],
  ["perbelanjaan operasi", $(Y2.opexT), $(Y3.opexT), "gaji, pemasaran, R&D yang dirancang"],
  ['interest', $(Y2.interest), $(Y3.interest), "baki pinjaman yang lebih kecil"], ["untung bersih", $(Y2.net), $(Y3.net), `cukai pada ${pc(M.TAX, 0)}`]]);
const budgetTable = tbl(["belanjawan bulanan", 'amount'], [["<b>gaji bersih yang dijangka</b>", `<b>${$(M.NETPAY)}</b>`], ...M.BUDGET.map(([n, v]) => [n, $(v)])]);
const bsRows = (h, k) => [`<b>${h}</b>`, `<b>${$(BS1[k])}</b>`, `<b>${$(BS2[k])}</b>`];
const line = (a, b) => a.map(([n, v], i) => [`&nbsp;&nbsp;${n}`, $(v), $(b[i][1])]);
const bsTable = tbl(['', "akhir Tahun 1", "akhir Tahun 2"], [
  bsRows("Aset semasa", 'CA'), ...line(BS1.ca, BS2.ca), bsRows("Aset jangka panjang", 'LA'), ...line(BS1.la, BS2.la), bsRows("Aset tak ketara", 'IA'), ...line(BS1.ia, BS2.ia),
  bsRows("Jumlah aset", 'A'),
  bsRows("Liabiliti semasa", 'CL'), ...line(BS1.cl, BS2.cl), bsRows("Liabiliti jangka panjang", 'LL'), ...line(BS1.ll, BS2.ll), bsRows("Jumlah liabiliti", 'L'),
  bsRows("Ekuiti pemilik", 'EQ'), ...line(BS1.eq, BS2.eq), ["<b>Liabiliti + ekuiti pemilik</b>", `<b>${$(BS1.L + BS1.EQ)}</b>`, `<b>${$(BS2.L + BS2.EQ)}</b>`]]);
const nwTable = tbl(['assets', '', 'liabilities', ''], Array.from({ length: Math.max(M.HH_A.length, M.HH_L.length) }, (_, i) => [M.HH_A[i]?.[0] ?? '', M.HH_A[i] ? $(M.HH_A[i][1]) : '', M.HH_L[i]?.[0] ?? '', M.HH_L[i] ? $(M.HH_L[i][1]) : ''])
  .concat([["<b>jumlah</b>", `<b>${$(HH.A)}</b>`, "<b>jumlah</b>", `<b>${$(HH.L)}</b>`]]));
const cfTable = tbl(["Tahun 2", "tunai masuk (+) atau keluar (−)"], [["<b>tunai pada awal tahun</b>", `<b>${$(M.CASH1)}</b>`], ...M.CFS.map(([n, v]) => [n, (v > 0 ? '+' : '') + $(v)]),
  ["<b>aliran tunai bersih</b>", `<b>${$(CF2.net)}</b>`], ["<b>tunai pada akhir tahun</b>", `<b>${$(M.CASH2)}</b>`]]);
const bridgeTable = tbl(["daripada untung bersih kepada perubahan tunai", "Tahun 2"], M.BRIDGE.map(([n, v], i) => [n, (v > 0 && i ? '+' : '') + $(v)]).concat([["<b>perubahan tunai</b>", `<b>${$(CF2.net)}</b>`]]));
const S = M.SHARE, Bd = M.BOND;

export const PAGES = [
  {
    kicker: "Bab 4", title: "Kewangan dan perakaunan perniagaan", sub: "kos, modal dan tiga penyata",
    body: `
      <p class="lede">Setiap perniagaan berjalan atas angka yang dicatatkannya. Tiga penyata kewangan menunjukkan sama ada ia membuat wang, berapa nilainya, dan sama ada ia mampu membayar bil.</p>
      <p>Bab ini mengikuti satu perniagaan hipotesis sejak dolar pertamanya: <b>${N}</b>, sebuah studio dua orang yang membuat mug buatan tangan dan menjualnya dengan harga ${$(M.PRICE)} setiap satu. Kita menjumlahkan kos untuk membukanya, cara pengasasnya membiayainya, dan apa yang diperoleh, dimiliki, dihutang dan dibelanjakannya dalam dua tahun pertama.</p>
      <p>Rajah menunjukkan tiga penyatanya untuk Tahun 2, satu demi satu langkah:</p>
      <ul>
        <li><b>penyata pendapatan</b>, hasil tolak kos bagi sesuatu tempoh: ${N} memperoleh untung bersih sebanyak ${$(Y2.net)};</li>
        <li><b>kunci kira-kira</b>, gambaran sesaat tentang apa yang dimilikinya berbanding apa yang dihutangnya: aset sebanyak ${$(BS2.A)}, sama dengan liabiliti sebanyak ${$(BS2.L)} campur ekuiti pemilik sebanyak ${$(BS2.EQ)};</li>
        <li><b>penyata aliran tunai</b>, wang masuk dan keluar sepanjang tempoh: tunainya jatuh sebanyak ${$(-CF2.net)} pada tahun ia memperoleh untung itu.</li>
      </ul>
      <p>Baris terakhir itu ialah amaran bab ini: untung dan tunai bukan perkara yang sama. Sepanjang jalan akan dibincangkan kos memulakan dan menjalankan perniagaan, titik pulang modal, dari mana modal kewangan datang dan apa yang diperoleh pemberi pinjaman dan pelabur, margin untung, belanjawan dan nilai bersih bagi isi rumah, serta sebab buku akaun yang jujur penting.</p>
      <p>Ini ialah Unit 3, Bahagian 2, AP Business with Personal Finance. Unit 3 secara keseluruhan ialah 25–35% daripada bahagian aneka pilihan peperiksaan, dan soalan jawapan bebas Business Decision dalam peperiksaan meminta anda menggunakan kriteria kewangan daripada penyata ini.</p>`,
    cam: cam('cover', { dy: 0.2, dist: 64, el: 6 }), lit: 'is', look: {}, scene: 'cover',
    fig: "Tiga penyata, satu perniagaan",
  },
  {
    kicker: '3.3', title: "Mengapa perniagaan menjejaki wang", sub: "transaksi dan persamaan perakaunan",
    body: `
      <p class="lede">Perniagaan membeli sumber, menerima bayaran daripada pelanggan, mengagihkan untung kepada pemilik, menyimpan dan meminjam. Setiap satu daripada ini ialah <b>transaksi kewangan</b> yang mengubah apa yang dimiliki perniagaan, apa yang dihutangnya, atau berapa nilainya kepada pemiliknya.</p>
      <ul>
        <li><b>Aset</b>: segala yang bernilai yang dimiliki perniagaan, daripada tunai hingga ke tanur.</li>
        <li><b>Liabiliti</b>: apa yang dihutangnya kepada pihak lain, seperti pinjaman atau bil yang belum dibayar.</li>
        <li><b>Ekuiti pemilik</b>: nilai perniagaan kepada pemiliknya, iaitu apa yang tinggal jika setiap aset dijual dan setiap hutang dibayar.</li>
      </ul>
      <p>Ketiga-tiganya terikat bersama: <b>aset = liabiliti + ekuiti pemilik</b>. Rajah merekodkan transaksi pertama ${N}. Saham yang dijual kepada pengasas dan seorang pelabur menaikkan tunai dan ekuiti bersama-sama; pinjaman menaikkan tunai dan liabiliti; membeli peralatan dengan tunai menukar satu aset dengan aset lain; tanah liat yang dibeli secara kredit menambah inventori dan hutang kepada pembekal; sebulan yang menguntungkan menambah tunai dan ekuiti. Selepas setiap satu, kedua-dua belah sama paras, berakhir pada ${$(M.LEDGER.at(-1)[0])} = ${$(M.LEDGER.at(-1)[1])} + ${$(M.LEDGER.at(-1)[2])}.</p>
      <p>Perniagaan merekodkan <b>semua</b> transaksinya dan merumuskannya dalam laporan dan penyata kewangan. Ini digunakan untuk memantau kesihatan kewangan perniagaan, membimbing keputusan, memberi maklumat tepat kepada pemegang saham, pelabur dan pemberi pinjaman, serta mematuhi undang-undang dan peraturan pelaporan. <b>Prinsip perakaunan yang diterima umum (GAAP)</b> menghendaki syarikat yang menjual saham kepada orang ramai mendedahkan semua maklumat kewangan yang positif dan negatif secara konsisten, bagi setiap tempoh pelaporan: lazimnya setiap suku tahun (tiga bulan) atau setiap tahun.</p>
      <p>Pengguna juga membuat transaksi (menerima pendapatan, membeli, menyimpan, meminjam) yang mengubah aset, liabiliti dan <b>nilai bersih</b> mereka sendiri. Tiada sesiapa yang mewajibkan mereka merekodkannya, tetapi sistem yang teratur, seperti <b>belanjawan</b>, membantu mereka memantau kewangan dan membuat keputusan yang sesuai dengan matlamat mereka.</p>`,
    cam: cam('ledger', { dx: -0.6, dy: 0.8, dist: 44 }), lit: 'equals', look: {}, scene: 'ledger',
    fig: "Aset = liabiliti + ekuiti pemilik",
  },
  {
    kicker: '3.3', title: "Jabatan perakaunan dan kewangan", sub: "siapa yang menyediakan angka, dan siapa yang menggunakannya",
    body: `
      <p class="lede"><b>Jabatan perakaunan</b> mengenal pasti dan merekodkan setiap transaksi kewangan dalam sesuatu tempoh serta menyediakan penyata kewangan. Kerjanya melayani dua khalayak.</p>
      <ul>
        <li><b>Akauntan pengurusan</b> memberi maklumat dan analisis kewangan kepada pengurus dan pihak berkepentingan <b>dalaman</b> yang lain, untuk perancangan dan keputusan: berapa kos membuat setiap produk, lini mana yang menguntungkan, bagaimana bulan ini berbanding belanjawan.</li>
        <li><b>Akauntan kewangan</b> memberi maklumat dan analisis kewangan terutamanya kepada pihak berkepentingan <b>luaran</b>: pemegang saham, pelabur dan pemberi pinjaman, yang melihat penyata yang diterbitkan.</li>
      </ul>
      <p><b>Jabatan kewangan</b> menganalisis data yang dikumpulkan akauntan dan mengesyorkan strategi untuk mengekalkan atau memperbaik prestasi kewangan perniagaan: cara membiayai pertumbuhan, berapa banyak tunai yang perlu disimpan, kos mana yang dipotong. Perakaunan melihat ke belakang pada apa yang berlaku; kewangan menggunakannya untuk merancang apa yang seterusnya.</p>
      <p>Di studio dua orang seperti ${N}, seorang pemilik melakukan semua ini, dengan seorang kerani akaun atau akauntan luar pada waktu cukai. Syarikat besar mempunyai jabatan sendiri untuk setiap satu.</p>
      <p>Isi rumah mempunyai keperluan yang sama pada skala lebih kecil. Pengguna boleh mengupah <b>penasihat kewangan</b> atau <b>akauntan</b> untuk membantu perancangan dan keputusan kewangan serta menyediakan cukai mereka.</p>`,
    cam: cam('depts', { dx: -1.8, dy: -0.4, dist: 58 }), lit: 'acct', look: {}, scene: 'depts',
    fig: "Daripada transaksi kepada penyata kepada pengguna",
  },
  {
    kicker: '3.4', title: "Kos permulaan", sub: "apa yang diperlukan untuk membuka",
    body: `
      <p class="lede"><b>Kos permulaan</b> ialah perbelanjaan sekali sahaja untuk melancarkan perniagaan atau produk baharu, ditambah perbelanjaan awal untuk menubuhkannya.</p>
      <ul>
        <li><b>Perbelanjaan sekali sahaja</b> termasuk yuran undang-undang, yuran pemerbadanan dan pelesenan, dan dalam sesetengah kes pembelian peralatan (merah dalam rajah).</li>
        <li><b>Perbelanjaan awal</b> termasuk penghunian (sewa), penyelidikan dan pembangunan, pemasaran, insurans, serta menghasilkan atau membeli inventori pertama (biru). Semua ini menjadi kos <b>berterusan</b> setelah perniagaan mula beroperasi.</li>
      </ul>
      <p>Pengasas ${N} menyenaraikan miliknya sebelum menandatangani pajakan:</p>
      ${startTable}
      <p>Itu ${$(M.ONE_TIME)} perbelanjaan sekali sahaja dan ${$(M.INITIAL)} perbelanjaan awal: ${$(M.STARTUP_TOTAL)} sebelum mug pertama dijual. Sebahagiannya membeli barang yang disimpan studio (tanur, tanda dagangan, tanah liat di rak), yang akan muncul pada kunci kira-kira sebagai aset; selebihnya dibelanjakan dan menjadi sebahagian daripada perbelanjaan tahun pertama.</p>`,
    cam: cam('startup', { dy: 0.5, dist: 50 }), lit: 'onetime', look: {}, scene: 'startup',
    fig: "Kos permulaan, dijumlahkan",
  },
  {
    kicker: '3.4', title: "Kos berulang", sub: "langsung atau tidak langsung, tetap atau berubah",
    body: `
      <p class="lede">Setelah dibuka, perniagaan membayar <b>kos berulang</b>, dan mengelaskannya dalam dua cara.</p>
      <ul>
        <li><b>Kos langsung</b> berkaitan dengan penghasilan atau penyampaian barang atau perkhidmatan tertentu. <b>Kos tidak langsung</b>, juga dipanggil <b>perbelanjaan operasi</b>, ialah kos menjalankan perniagaan.</li>
        <li><b>Kos tetap</b> tidak berubah mengikut tahap pengeluaran atau perkhidmatan. <b>Kos berubah</b> meningkat apabila pengeluaran atau perkhidmatan meningkat.</li>
      </ul>
      <p>Perniagaan yang membuat barang memanggil kos langsungnya <b>kos barang dijual (COGS)</b>: bahan mentah, bekalan pengeluaran, gaji dan faedah pengeluaran, serta kos menjalankan kemudahan pengeluaran. COGS boleh tetap atau berubah: sewa kilang ialah tetap, bahan mentah ialah berubah. Perniagaan yang menyediakan perkhidmatan memanggil kos langsungnya <b>kos jualan</b>: buruh langsung, perjalanan dan bahan yang digunakan untuk menyampaikan perkhidmatan.</p>
      ${costTable}
      <p>Perbelanjaan operasi (penghunian, gaji dan faedah pejabat dan jualan, pemasaran dan pengiklanan, bekalan, utiliti, penyelenggaraan, insurans) lazimnya tetap. Dalam rajah, kos tetap ${N} kekal pada ${$(M.FIXED)} sebulan manakala jumlah kosnya naik ${$(M.VC)} dengan setiap mug.</p>
      <p><b>Insurans</b> melindungi perniagaan dan pengguna daripada kerugian kewangan akibat kemalangan, kecederaan atau kerosakan harta benda. Sesetengah insurans diwajibkan, seperti <b>pampasan pekerja</b>, yang diwajibkan oleh undang-undang negeri ke atas kebanyakan majikan; banyak yang lain pilihan. Perniagaan dan pengguna berbeza dalam jumlah risiko yang sanggup diterima dan jumlah yang sanggup dibayar untuk mengurangkannya.</p>`,
    cam: cam('costs', { dx: 0.4, dy: 0.1, dist: 54 }), lit: 'tc', look: {}, scene: 'costs',
    fig: "Kos tetap dan kos berubah",
  },
  {
    kicker: '3.5', title: "Mencapai titik pulang modal", sub: "dan sebab perniagaan baharu mencari modal",
    body: `
      <p class="lede">Ramai usahawan mula-mula membiayai permulaan dengan <b>bootstrapping</b> (simpanan sendiri), pinjaman bank peribadi atau kredit peribadi. Sama ada itu mencukupi bergantung pada dua angka: kos permulaan, dan berapa lama masa yang diperlukan untuk <b>mencapai pulang modal</b>.</p>
      <p>Perniagaan mencapai pulang modal apabila ia menjual cukup sahaja dalam sesuatu tempoh untuk menampung semua kosnya bagi tempoh itu. Setiap mug dijual ${$(M.PRICE)} dan berkos ${$(M.VC)} sebagai kos berubah, jadi ia menyumbang ${$(M.CM)} kepada kos tetap sebanyak ${$(M.FIXED)} sebulan:</p>
      <p class="eq">kuantiti pulang modal = kos tetap ÷ (harga − kos berubah seunit) = ${$(M.FIXED)} ÷ ${$(M.CM)} = <b>${M.BE} mug sebulan</b></p>
      <p>Di bawah ${M.BE} mug studio itu rugi (merah dalam rajah); di atasnya, setiap mug tambahan menambah ${$(M.CM)} untung (biru).</p>
      <p>Seorang usahawan membandingkan dana peribadi dengan keperluan awal perniagaan, dan mencari <b>modal kewangan luaran</b> (tunai daripada orang lain) jika dia tidak dapat membayar kos permulaan dan kos operasi cukup lama untuk mencapai pulang modal. Pengasas ${N} mempunyai simpanan ${$(M.OWNER)} berbanding kos permulaan ${$(M.STARTUP_TOTAL)}, kekurangan ${$(M.SHORT)} sebelum sebulan pun beroperasi.</p>
      <p>Perniagaan yang <b>sudah mantap</b> juga mencari modal: untuk membangunkan produk baharu, menggantikan aset tetap, dan meningkatkan volum jualan dan hasil. Perniagaan baharu dan mantap sama-sama meminjam untuk mengurus <b>aliran tunai</b>, kerana hasil boleh tiba tidak menentu sedangkan perbelanjaan mesti sentiasa dibayar.</p>`,
    cam: cam('breakeven', { dx: 0.4, dy: 0.1, dist: 54 }), lit: 'be', look: {}, scene: 'breakeven',
    fig: "Hasil bertemu jumlah kos",
  },
  {
    kicker: '3.5', title: "Pinjaman dan ekuiti", sub: "dari mana modal kewangan datang",
    body: `
      <p class="lede">Kebanyakan modal kewangan ialah sama ada <b>pinjaman</b> atau <b>pembiayaan ekuiti</b>.</p>
      <ul>
        <li><b>Pinjaman perniagaan</b>, seperti pinjaman peribadi, mesti dibayar balik dengan faedah. Faedah ialah perbelanjaan perniagaan, dan kadar yang lebih tinggi atau pinjaman yang lebih besar menaikkan kos meminjam.</li>
        <li><b>Pembiayaan ekuiti</b> bermaksud mengeluarkan (menjual) <b>saham</b> pemilikan. Perniagaan melepaskan sebahagian kawalan ke atas keputusan dan sebahagian untung masa depan kepada pelabur, yang menjadi pemilik bersama.</li>
      </ul>
      <p>Siapa yang boleh membekalkan yang mana bergantung pada umur perniagaan:</p>
      <ul>
        <li><b>Perniagaan baharu</b>, lazimnya berusia kurang daripada dua tahun, sering meminjam daripada rakan dan keluarga pemilik, atau menjual saham kepada rakan, keluarga atau pelabur luar.</li>
        <li><b>Perniagaan yang sudah mantap</b>, lazimnya berusia sekurang-kurangnya dua tahun, dengan hasil terbukti dan keupayaan membayar balik, boleh memperoleh pinjaman bank perniagaan.</li>
        <li><b>Syarikat</b> boleh mengeluarkan <b>bon</b> atau <b>saham</b>. Bon ialah pinjaman daripada pelabur kepada perniagaan. Sesaham ialah sekeping pemilikan, yang boleh dijual secara persendirian atau awam.</li>
      </ul>
      <p>${N} memerlukan ${$(M.NEED)}: ${$(M.STARTUP_TOTAL)} kos permulaan dan rizab tunai ${$(M.RESERVE)} untuk menampungnya sehingga jualan melepasi pulang modal. Pengasas melabur simpanannya ${$(M.OWNER)} untuk saham; seorang pelabur angel membayar ${$(M.INVESTOR)} untuk ${pc(M.STAKE, 0)} saham; dan ibu saudara pengasas meminjamkan ${$(M.LOAN)} pada ${pc(M.RATE, 0)} setahun, ${$(M.REPAY)} daripadanya dibayar balik pada akhir setiap tahun. Bank belum menjadi pilihan: studio itu belum mempunyai rekod hasil.</p>`,
    cam: cam('capital', { dy: 0.4, dist: 50 }), lit: 'investor', look: {}, scene: 'capital',
    fig: "Apa yang diperlukan permulaan, dan siapa yang membayar",
  },
  {
    kicker: '3.5', title: "Apa yang diperoleh pemberi pinjaman dan pelabur", sub: "pendapatan, keuntungan modal, kadar pulangan dan risiko",
    body: `
      <p class="lede">Sebagai pertukaran untuk modal mereka, pemberi pinjaman dan pelabur mendapat <b>aset kewangan</b>: pinjaman (termasuk bon) atau saham. Ini boleh dijual semula kepada orang lain dalam <b>pasaran sekunder</b>.</p>
      <ul>
        <li><b>Pemberi pinjaman</b> memperoleh faedah. Bon membayar faedah kepada sesiapa yang memegangnya; pengguna yang membeli bon korporat dalam pasaran sekunder menjadi pemberi pinjaman kepada perniagaan itu.</li>
        <li><b>Pelabur</b> boleh menerima <b>dividen</b>, bahagian mereka daripada untung, walaupun sesetengah syarikat melaburkan semula pendapatan dan tidak membayar dividen. Pengguna yang membeli saham dalam pasaran sekunder menjadi pemegang saham.</li>
        <li>Menjual aset dengan harga lebih tinggi daripada yang dibayar memperoleh <b>keuntungan modal</b>. Harga bon dan saham bergerak mengikut prestasi perniagaan, permintaan pelabur dan kuasa PESTEL.</li>
      </ul>
      <p class="eq">kadar pulangan tahunan = (pendapatan + keuntungan modal) ÷ harga dibayar</p>
      <p>Sesaham yang dibeli pada ${$2(S.buy)} membayar dividen ${$2(S.div)} dan dijual setahun kemudian pada ${$2(S.sell)} (rajah, hipotesis): (${$2(S.div)} + ${$2(S.gain)}) ÷ ${$2(S.buy)} = <b>${pc(S.ret)}</b>. Bon ${$(Bd.face)} yang membayar faedah ${pc(Bd.coupon, 0)}, dibeli pada ${$(Bd.buy)} dan dijual pada ${$(Bd.sell)}: (${$(Bd.int)} + ${$(Bd.gain)}) ÷ ${$(Bd.buy)} = <b>${pc(Bd.ret)}</b>. Sesaham yang dibeli pada ${$2(M.SHARE_LOSS.buy)}, tidak membayar apa-apa dan jatuh kepada ${$2(M.SHARE_LOSS.sell)} memberi pulangan <b>${pc(M.SHARE_LOSS.ret)}</b>.</p>
      <p>Kedua-duanya berisiko rugi jika perniagaan itu menjalankan tugas dengan buruk. Pemberi pinjaman rugi jika ia tidak dapat membayar faedah atau membayar balik; pelabur kehilangan dividen dan nilai saham apabila untung jatuh, dan mungkin kehilangan seluruh pelaburan jika ia ditutup. Orang berbeza dalam <b>toleransi risiko</b>: ada yang membiayai idea berisiko yang belum terbukti, ada yang berhati-hati. Semua orang menjangka <b>kadar pulangan yang lebih tinggi untuk aset yang lebih berisiko</b>, itulah sebabnya ekuiti dalam syarikat permulaan mesti menjanjikan jauh lebih banyak daripada pinjaman kepada firma yang mantap.</p>`,
    cam: cam('returns', { dx: -2.2, dy: 0.2, dist: 70 }), lit: 'rets', look: {}, scene: 'returns',
    fig: "Pulangan setahun bagi sesaham",
  },
  {
    kicker: '3.5', title: "Pembentangan", sub: "memujuk pemberi pinjaman dan pelabur",
    body: `
      <p class="lede">Pemberi pinjaman dan pelabur biasanya meminta <b>pelan perniagaan</b> sebelum membiayai: cadangan nilai, penyelidikan pasaran, strategi pemasaran, dan unjuran kewangan yang mewajarkan permintaan, kadar pulangan dan tahap risiko tertentu. Pemilik kemudian meringkaskannya menjadi <b>pembentangan (pitch)</b> yang digilap.</p>
      <p>Permintaan lebih berkemungkinan berjaya apabila perniagaan menunjukkan bukti <b>kesesuaian produk-pasaran</b> (pelanggan mahukan apa yang dihasilkannya) dan asas bagi unjurannya. Pembiaya lebih suka risiko lebih rendah dan pulangan unjuran lebih tinggi. Mereka juga menimbang kelayakan pasukan kepimpinan dan sama ada cadangan nilai dan misi perniagaan itu sesuai dengan matlamat mereka sendiri.</p>
      <p>Bagi perniagaan yang <b>sudah mantap</b>, pemberi pinjaman dan pelabur bergantung pada laporan dan unjuran kewangannya, bersama data industri luar, untuk menganggar <b>penilaian ekonomi</b>: berapa nilai perniagaan itu, dan dengan itu sebahagian daripadanya, dan sama ada ia mampu membayar balik pinjaman.</p>
      <p>Pelabur ${N} membayar ${$(M.INVESTOR)} untuk ${pc(M.STAKE, 0)} saham. Harga itu menilai keseluruhan studio, selepas pelaburan, pada ${$(M.INVESTOR)} ÷ ${pc(M.STAKE, 0)} = <b>${$(M.POST)}</b>, jauh lebih banyak daripada ${$(M.STOCK)} yang dibayar untuk saham. Perbezaannya ialah apa yang dipercayai pelabur akan menjadi nilai kemahiran pengasas, reka bentuk dan pelanggan awalnya.</p>`,
    cam: cam('pitch', { dx: -1.8, dist: 64 }), lit: 'stake', look: {}, scene: 'pitch',
    fig: "Pelan, dan apa yang tersirat daripada pegangan",
  },
  {
    kicker: '3.6', title: "Penyata pendapatan", sub: "hasil, kos dan garis dasar",
    body: `
      <p class="lede"><b>Penyata pendapatan</b>, atau <b>penyata untung rugi</b>, membandingkan jumlah hasil perniagaan dengan jumlah kosnya sepanjang sesuatu tempoh untuk mencari untung atau rugi bersihnya. Ia biasanya menunjukkan beberapa tempoh bersebelahan untuk perbandingan.</p>
      ${isTable}
      <ul>
        <li><b>Hasil</b>: pendapatan daripada aktiviti teras perniagaan, iaitu jualan barang dan perkhidmatannya.</li>
        <li><b>Untung kasar</b> = hasil − kos barang dijual: untung selepas kos langsung pengeluaran sahaja.</li>
        <li><b>Perbelanjaan operasi</b> ialah kos tidak langsung, dikumpulkan sebagai perbelanjaan jualan (pengiklanan, gaji jurujual) dan perbelanjaan am dan pentadbiran (gaji pejabat, sewa pejabat, insurans). Penyelidikan dan pembangunan turut dimasukkan.</li>
        <li><b>Untung operasi</b> = untung kasar − perbelanjaan operasi: pendapatan sebelum faedah dan cukai.</li>
        <li><b>Perbelanjaan faedah</b> ialah kos meminjam, melalui pinjaman atau bon. <b>Pendapatan sebelum cukai</b> = untung operasi − perbelanjaan faedah.</li>
        <li>Jika pendapatan sebelum cukai positif, perniagaan berhutang <b>cukai</b> ke atasnya (andaian ${pc(M.TAX, 0)} di sini).</li>
        <li><b>Untung bersih</b> (pendapatan selepas cukai) = pendapatan sebelum cukai − cukai: <b>garis dasar</b>, apa yang diperoleh pemilik bagi tempoh itu.</li>
      </ul>
      <p>Penyata itu juga menandakan faedah, cukai dan perbelanjaan <b>tidak berulang</b>, seperti yuran permulaan ${N} sebanyak ${$(M.FEES)} pada Tahun 1, yang tidak akan datang lagi.</p>`,
    cam: cam('income', { dx: 0.6, dy: 0.3, dist: 52 }), lit: 'net', look: {}, scene: 'income',
    fig: "Daripada hasil kepada garis dasar",
  },
  {
    kicker: '3.6', title: "Margin untung", sub: "menilai prestasi daripada penyata pendapatan",
    body: `
      <p class="lede">Pengurus, pemilik, pemberi pinjaman dan pelabur menggunakan penyata pendapatan untuk mengikuti arah aliran hasil dan kos, menilai keuntungan, dan memutuskan cara memperbaikinya. Tiga margin meletakkan setiap jenis untung di atas hasil.</p>
      <ul>
        <li><b>Margin untung kasar</b> = untung kasar ÷ hasil: sejauh mana perniagaan menetapkan harga dan mengurus kos langsungnya.</li>
        <li><b>Margin untung operasi</b> = untung operasi ÷ hasil: sejauh mana ia memasarkan dan menjual, menjalankan pentadbirannya, dan mengawal perbelanjaan operasi.</li>
        <li><b>Margin untung bersih</b> = untung bersih ÷ hasil: keuntungan keseluruhan, bahagian hasil yang mengalir kepada pemilik sebagai pendapatan.</li>
      </ul>
      ${mTable}
      <p>Margin kasar Tahun 2 naik walaupun tanah liat berharga ${$(Y2.vc - Y1.vc)} lebih semug, kerana sewa bengkel tetap diagihkan ke atas lebih banyak mug. Margin bersih naik daripada ${pc(Y1.npm)} kepada ${pc(Y2.npm)}, dibantu oleh berakhirnya yuran permulaan sekali sahaja. Margin <b>ditanda aras</b> terhadap unjuran, prestasi lalu dan pesaing, untuk menilai sama ada perniagaan memenuhi jangkaan.</p>
      <p>Sebarang perubahan boleh diukur dengan <b>peratus perubahan</b>:</p>
      <p class="eq">peratus perubahan = (nilai semasa − nilai awal) ÷ nilai awal × 100</p>
      <p>Hasil ${N} naik (${$(Y2.rev)} − ${$(Y1.rev)}) ÷ ${$(Y1.rev)} × 100 = <b>${M.CHG.rev.toFixed(1)}%</b>; untung bersihnya naik ${M.CHG.net.toFixed(0)}%, daripada ${$(Y1.net)} kepada ${$(Y2.net)}.</p>`,
    cam: cam('margins', { dx: -0.4, dy: 0.2, dist: 46 }), lit: 'my2', look: {}, scene: 'margins',
    fig: "Tiga margin, dua tahun",
  },
  {
    kicker: '3.6', title: "Belanjawan dan unjuran", sub: "merancang pendapatan dan perbelanjaan",
    body: `
      <p class="lede">Perniagaan dan pengguna menghadapi ketidakpastian kewangan: pendapatan dan perbelanjaan berubah mengikut keperluan dan kehendak yang berubah, persaingan dan kuasa PESTEL. Perancangan membantu kedua-duanya mencapai matlamat mereka.</p>
      <p>Perniagaan membina <b>penyata pendapatan unjuran</b> dan <b>belanjawan</b>: anggaran setiap perbelanjaan dan hasil bagi sesuatu tempoh, berdasarkan pengeluaran dan jualan yang dirancang. Ia membantu perniagaan merancang kos yang dijangka, mengesan bila ia memerlukan pembiayaan, dan menyimpan tunai yang cukup untuk memenuhi tanggungjawabnya. Untuk membinanya:</p>
      <ul>
        <li><b>hasil</b> dianggar daripada harga yang dirancang dan daripada penyelidikan pasaran tentang permintaan pelanggan dan arah aliran industri;</li>
        <li><b>COGS dan perbelanjaan operasi</b> daripada proses pengeluaran yang dirancang, kos input rantaian bekalan, dan kos lain yang dijangka: penghunian, pemasaran, gaji pejabat dan jualan, penyelidikan dan pembangunan yang dirancang;</li>
        <li><b>cukai</b> dianggar ke atas pendapatan sebelum cukai yang diunjurkan.</li>
      </ul>
      ${projTable}
      <p><b>Belanjawan pengguna</b> menetapkan <b>gaji bersih</b> yang dijangka (pendapatan selepas cukai dan potongan lain) untuk sebulan atau setahun, dan setiap simpanan dan perbelanjaan yang dirancang, termasuk bayaran hutang. Ia menunjukkan corak perbelanjaan dan sama ada isi rumah mencapai matlamatnya: mengurus hutang, menyimpan untuk perbelanjaan masa depan, menderma kepada tujuan yang disokongnya. Satu contoh hipotesis:</p>
      ${budgetTable}`,
    cam: cam('plan', { dx: -0.2, dy: 0.2, dist: 47 }), lit: 'proj', look: {}, scene: 'plan',
    fig: "Sebenar Tahun 2, unjuran Tahun 3",
  },
  {
    kicker: '3.7', title: "Kunci kira-kira", sub: "apa yang dimiliki, dihutang dan bernilai bagi sesebuah perniagaan",
    body: `
      <p class="lede"><b>Kunci kira-kira</b> membandingkan aset perniagaan dengan liabiliti dan ekuiti pemiliknya pada satu titik masa tertentu. Menurut <b>persamaan kunci kira-kira</b> (persamaan perakaunan asas), aset = liabiliti + ekuiti pemilik.</p>
      <p><b>Aset</b> dikumpulkan mengikut <b>kecairan</b>, iaitu betapa mudahnya setiap satu ditukar menjadi tunai:</p>
      <ul>
        <li><b>aset semasa</b> (tunai, pelaburan jangka pendek, <b>akaun belum terima</b> (wang yang dihutang pelanggan), inventori) sangat cair dan membiayai operasi harian;</li>
        <li><b>aset jangka panjang</b> (aset tetap seperti peralatan dan loji, serta pelaburan jangka panjang) kurang cair;</li>
        <li><b>aset tak ketara</b> (paten, nama jenama, tanda dagangan) tidak berbentuk fizikal tetapi bernilai kerana ia mewakili hasil yang berpotensi.</li>
      </ul>
      <p><b>Liabiliti</b> dikumpulkan mengikut masa ia matang. <b>Liabiliti semasa</b> mesti dibayar dalam masa setahun: <b>akaun belum bayar</b> (wang yang dihutang kepada pembekal), hutang jangka pendek, bayaran tahun ini atas hutang jangka panjang, dan perbelanjaan operasi terakru (belum dibayar). <b>Liabiliti jangka panjang</b> (gadai janji, pinjaman bank, bon jangka panjang) matang selepas setahun.</p>
      <p><b>Ekuiti pemilik</b>, nilai bersih perniagaan, ialah aset tolak liabiliti: biasanya saham ditambah <b>pendapatan tertahan</b>, iaitu untung yang disimpan dan bukan dibayar sebagai dividen. Pendapatan tertahan ${N} bertambah dengan untung bersih Tahun 2 sebanyak ${$(Y2.net)} tolak dividen ${$(Y2.div)}.</p>
      ${bsTable}`,
    cam: cam('balance', { dy: 0.6, dist: 50 }), lit: 'bsequal', look: {}, scene: 'balance',
    fig: "Aset = liabiliti + ekuiti pemilik",
  },
  {
    kicker: '3.7', title: "Membaca kunci kira-kira", sub: "nilai bersih, modal kerja dan hutang",
    body: `
      <p class="lede">Pengurus dan pemilik di dalam perniagaan, serta pemberi pinjaman dan pelabur di luarnya, membaca kunci kira-kira untuk menilai keadaan kewangannya pada satu titik masa, seperti akhir tahun atau suku tahun. Membandingkannya dengan tarikh yang sama pada tahun-tahun sebelumnya menunjukkan arah aliran.</p>
      <p>Kunci kira-kira menunjukkan:</p>
      <ul>
        <li>sama ada perniagaan mempunyai <b>nilai bersih positif</b> (ekuiti pemilik melebihi sifar): nilai ${N} naik daripada ${$(BS1.EQ)} kepada ${$(BS2.EQ)};</li>
        <li>sama ada ia mempunyai <b>modal kerja</b> yang cukup untuk membiayai operasi harian, iaitu aset semasa memenuhi atau melebihi liabiliti semasa: modal kerja ${N} ialah ${$(BS1.CA)} − ${$(BS1.CL)} = ${$(BS1.WC)} pada akhir Tahun 1 dan ${$(BS2.WC)} pada akhir Tahun 2;</li>
        <li>sama ada <b>hutang</b>nya selaras dengan perniagaan yang serupa: liabilitinya ${$(BS2.L)}, kira-kira ${BS2.DE.toFixed(2)} dolar bagi setiap dolar ekuiti pemilik.</li>
      </ul>
      <p>Kes ketiga dalam rajah ialah sebuah studio pesaing hipotesis dengan aset semasa ${$(M.DISTRESS.CA)} berbanding liabiliti semasa ${$(M.DISTRESS.CL)}: modal kerja ${$(M.DISTRESS.WC)}. Ia tidak dapat membayar bil yang matang tahun ini daripada apa yang boleh ditukarnya menjadi tunai tahun ini.</p>
      <p>Apabila perniagaan tidak dapat mencapai aset semasa yang cukup untuk membiayai operasi, pemiliknya boleh menutupnya atau menempuh <b>kebankrapan</b>: proses undang-undang yang membolehkan perniagaan melikuidasi aset, menghapuskan atau membayar balik hutang, dan sama ada ditutup atau disusun semula di bawah penyeliaan undang-undang. (Di Amerika Syarikat, Chapter 7 Kod Kebankrapan meliputi pelikuidan dan Chapter 11 penyusunan semula.)</p>`,
    cam: cam('wc', { dy: 0.6, dist: 42 }), lit: 'cl', look: {}, scene: 'wc',
    fig: "Modal kerja",
  },
  {
    kicker: '3.7', title: "Nilai bersih peribadi", sub: "kunci kira-kira untuk isi rumah",
    body: `
      <p class="lede">Isi rumah juga mempunyai kunci kira-kira. <b>Nilai bersih peribadi</b> menjumlahkan semua aset isi rumah (simpanan dan pelaburan, harta, barang peribadi) dan menolak semua liabilitinya. Ia biasanya dikira untuk sebuah isi rumah, yang mungkin merangkumi lebih daripada seorang.</p>
      ${nwTable}
      <p>Nilai bersih isi rumah hipotesis ini ialah ${$(HH.A)} − ${$(HH.L)} = <b>${$(HH.NW)}</b>. Melunaskan baki kad kredit ${$(L(M.HH_L, "baki kad kredit"))} daripada simpanan tidak akan mengubahnya (tunai dan hutang sama-sama turun dengan jumlah yang sama); menyimpan lebih banyak daripada setiap gaji, atau kenaikan nilai akaun persaraan, akan mengubahnya.</p>
      <p>Nilai bersih penting pada dua saat tertentu:</p>
      <ul>
        <li><b>Meminjam</b>: pemberi pinjaman mungkin meminta nilai bersih isi rumah sebagai sebahagian daripada permohonan pinjaman, sebagai tanda bahawa ia mampu membayar balik.</li>
        <li><b>Bersara</b>: pengguna dan perancang kewangan menggunakan nilai bersih untuk menilai sama ada seseorang telah menyimpan cukup untuk berhenti bekerja.</li>
      </ul>`,
    cam: cam('networth', { dy: 0.5, dist: 48 }), lit: 'nw', look: {}, scene: 'networth',
    fig: "Aset tolak liabiliti",
  },
  {
    kicker: '3.8', title: "Penyata aliran tunai", sub: "tunai masuk, tunai keluar, sepanjang sesuatu tempoh",
    body: `
      <p class="lede"><b>Penyata aliran tunai</b> menunjukkan bagaimana tunai masuk dan keluar mengubah baki tunai perniagaan sepanjang tempoh pelaporan. Perniagaan memantau tunainya dengan teliti, untuk memastikan ia dapat membayar perbelanjaan berulang (gaji, sewa), membayar balik pemberi pinjaman, dan menghadapi perkara yang tidak dijangka.</p>
      <ul>
        <li><b>Aliran masuk tunai</b> menaikkan baki: bayaran daripada pelanggan, faedah atau dividen yang diperoleh daripada pelaburan, wang daripada menjual aset perniagaan, dan modal kewangan baharu, seperti pinjaman baharu.</li>
        <li><b>Aliran keluar tunai</b> menurunkannya: bayaran kepada pekerja dan pembekal, faedah atas pinjaman, cukai, pembelian aset, bayaran balik hutang, dan dividen.</li>
      </ul>
      ${cfTable}
      <p>Penyata biasanya mengumpulkan baris kepada tiga: <b>operasi</b> (perniagaan harian: ${$(CF2.operating)}), <b>pelaburan</b> (membeli atau menjual aset jangka panjang: ${$(CF2.investing)}) dan <b>pembiayaan</b> (pinjaman, saham dan dividen: ${$(CF2.financing)}). Aliran tunai bersih mengikat dua kunci kira-kira bersama: ${$(M.CASH1)} + (${$(CF2.net)}) = ${$(M.CASH2)}, tunai pada kunci kira-kira pada akhir Tahun 2.</p>
      <p>Aliran tunai boleh positif atau negatif bagi sesuatu tempoh. Aliran tunai ${N} negatif pada Tahun 2.</p>`,
    cam: cam('cash', { dx: 0.2, dy: 0.2, dist: 46 }), lit: 'cfo', look: {}, scene: 'cash',
    fig: "Tunai Tahun 2, dari awal hingga akhir",
  },
  {
    kicker: '3.8', title: "Untung bukan tunai", sub: "bagaimana pihak berkepentingan menggunakan penyata aliran tunai",
    body: `
      <p class="lede">Penyata aliran tunai memberitahu pihak berkepentingan sama ada perniagaan dapat memenuhi tanggungjawabnya: membayar pekerja, pembekal, pemiutang dan pemegang sahamnya. Perniagaan yang menguntungkan masih boleh kehabisan tunai.</p>
      <p>${N} memperoleh ${$(Y2.net)} pada Tahun 2, namun tunainya jatuh ${$(-CF2.net)}. Rajah menelusuri daripada satu kepada yang lain:</p>
      ${bridgeTable}
      <p>Jualan secara kredit dikira sebagai hasil sebelum tunai tiba; tanah liat yang dibeli untuk rak memerlukan tunai sebelum ia menjadi kos barang dijual; tanur dibayar serta-merta tetapi bukan perbelanjaan operasi; dan prinsipal pinjaman serta dividen keluar daripada akaun bank tanpa menyentuh penyata pendapatan.</p>
      <p><b>Aliran tunai negatif</b> boleh menandakan bahawa perniagaan tidak dapat membayar perbelanjaan semasanya, dan ia boleh membawa kepada penutupan atau kebankrapan <b>walaupun pendapatan bersih positif</b>. Untuk terus beroperasi, perniagaan mungkin perlu mengumpul lebih banyak dana, mengutip akaun belum terimanya dengan lebih cepat, atau mendapatkan syarat yang lebih baik daripada pembekal dan pemberi pinjaman. ${N} boleh meminta pelanggan borongnya membayar dalam 15 hari dan bukan 30, atau meminta pembekal tanah liat memberi masa lebih lama untuk membayar.</p>`,
    cam: cam('bridge', { dx: 0.2, dy: 0.0, dist: 48 }), lit: 'bnet', look: {}, scene: 'bridge',
    fig: "Daripada untung bersih kepada perubahan tunai",
  },
  {
    kicker: '3.9', title: "Etika dan pelaporan kewangan", sub: "mengapa penipuan menggoda, dan apa yang menghalangnya",
    body: `
      <p class="lede">Amalan kewangan yang tidak beretika termasuk <b>salah guna dana</b>, <b>pengelakan cukai</b>, <b>penggelapan wang</b> (mencuri wang yang diamanahkan untuk diurus), <b>rasuah</b>, <b>kurang ketelusan</b>, dan <b>penipuan</b>, yang boleh termasuk memalsukan penyata kewangan.</p>
      <p>Mengapa ada yang melakukannya? Akses kepada jumlah besar tunai perniagaan menggoda orang untuk menggelapkan wang, menyalahgunakan dana atau memalsukan rekod demi faedah peribadi. Dan perniagaan atau pengurus kewangannya mungkin cuba mempengaruhi harga sahamnya, memperoleh syarat pinjaman yang lebih baik, atau mengelak cukai dengan menggambarkan kewangannya kepada pihak berkepentingan dan kerajaan lebih baik atau lebih buruk daripada sebenarnya. Dalam rajah, jualan rekaan ${$(M.FAKE)} akan menaikkan untung bersih yang dilaporkan ${N} daripada ${$(Y2.net)} kepada ${$(M.COOKED.net)} (hipotesis), sehingga audit menemui pelanggan yang tidak wujud.</p>
      <p>Apa yang menggalakkan kejujuran:</p>
      <ul>
        <li><b>Undang-undang.</b> Salah guna dana, pengelakan cukai, penggelapan wang, rasuah dan penipuan adalah haram di sisi undang-undang di kebanyakan negara, walaupun undang-undang dan hukuman berbeza. Di bawah undang-undang A.S., syarikat awam mesti mempunyai rekod kewangannya <b>diaudit setiap tahun oleh firma perakaunan bebas</b>. Peraturan pasaran kewangan bertujuan memberi pelabur maklumat yang tepat dan melindungi mereka daripada penipuan. Selepas penipuan di Enron (muflis pada 2001) dan WorldCom (2002), Kongres meluluskan Sarbanes-Oxley Act of 2002, yang menghendaki eksekutif tertinggi mengesahkan laporan kewangan syarikat mereka.</li>
        <li><b>Kod profesional.</b> Pertubuhan akauntan dan pengurus kewangan mempunyai kod etika yang menekankan kejujuran, integriti, ketelusan, objektiviti dan kerahsiaan.</li>
        <li><b>Kawalan dalaman.</b> Perniagaan menetapkan kod tatakelakuan, keperluan audit dan peraturan pengendalian tunai, seperti meminta dua orang mengira tunai dan memisahkan orang yang merekodkan bayaran daripada orang yang membuatnya.</li>
      </ul>`,
    cam: cam('ethics', { dx: 1.2, dy: 0.2, dist: 60 }), lit: 'controls', look: {}, scene: 'ethics',
    fig: "Untung sebenar dan untung yang dilaporkan",
  },
];

export const PLATES = {
  is: { text: "Penyata pendapatan: hasil tolak kos bagi sesuatu tempoh, sehingga untung bersih.", facts: () => [["hasil, Tahun 2", $(Y2.rev)], ["untung bersih", $(Y2.net)], ["margin untung bersih", pc(Y2.npm)]] },
  bs: { text: "Kunci kira-kira: gambaran sesaat aset, liabiliti dan ekuiti pemilik pada satu tarikh.", facts: () => [['assets', $(BS2.A)], ['liabilities', $(BS2.L)], ["ekuiti pemilik", $(BS2.EQ)]] },
  cfs: { text: "Penyata aliran tunai: tunai masuk dan keluar sepanjang sesuatu tempoh, daripada baki pembukaan kepada baki penutup.", facts: () => [["awal Tahun 2", $(M.CASH1)], ["aliran tunai bersih", $(CF2.net)], ["akhir Tahun 2", $(M.CASH2)]] },
  ledgerbase: { text: "Buku akaun: setiap transaksi direkodkan supaya kedua-dua belah persamaan berubah bersama.", facts: () => [["transaksi ditunjukkan", `${M.TXNS.length}`]] },
  assets: { text: "Aset: segala yang bernilai yang dimiliki perniagaan, di sini kebanyakannya tunai pada mulanya, kemudian tanur, tanda dagangan dan tanah liat.", facts: s => [["aset kini", $(M.LEDGER[M.txNow(M.clk(s)).k][0])]] },
  liabilities: { text: "Liabiliti: apa yang dihutang perniagaan, di sini pinjaman dan bil pembekal.", facts: s => [["liabiliti kini", $(M.LEDGER[M.txNow(M.clk(s)).k][1])]] },
  equity: { text: "Ekuiti pemilik: nilai perniagaan kepada pemiliknya, dinaikkan oleh penjualan saham dan oleh untung.", facts: s => [["ekuiti kini", $(M.LEDGER[M.txNow(M.clk(s)).k][2])]] },
  equals: { text: "Aset = liabiliti + ekuiti pemilik, selepas setiap transaksi.", facts: s => { const [A, L2, E] = M.LEDGER[M.txNow(M.clk(s)).k]; return [['assets', $(A)], ["liabiliti + ekuiti", `${$(L2)} + ${$(E)}`]]; } },
  records: { text: "Transaksi kewangan: membeli sumber, bayaran pelanggan, untung yang dibayar kepada pemilik, menyimpan dan meminjam.", facts: () => [] },
  acct: { text: "Jabatan perakaunan mengenal pasti dan merekodkan setiap transaksi dalam sesuatu tempoh serta menyediakan penyata kewangan.", facts: () => [['serves', "pengurus (akauntan pengurusan) dan pihak luar (akauntan kewangan)"]] },
  statements: { text: "Penyata kewangan: penyata pendapatan, kunci kira-kira dan penyata aliran tunai.", facts: () => [["syarikat awam melapor", "setiap suku tahun atau setiap tahun (GAAP)"]] },
  finance: { text: "Jabatan kewangan menganalisis data akauntan dan mengesyorkan strategi untuk mengekalkan atau memperbaik prestasi.", facts: () => [] },
  internal: { text: "Pihak berkepentingan dalaman, pengurus dan pemilik, menggunakan perakaunan pengurusan untuk merancang dan memutuskan.", facts: () => [] },
  external: { text: "Pihak berkepentingan luaran, pemegang saham, pelabur dan pemberi pinjaman, bergantung pada perakaunan kewangan.", facts: () => [] },
  startbase: { text: `Kos permulaan ${N}, sebelum mug pertama dijual.`, facts: () => [['one-time', $(M.ONE_TIME)], ["perbelanjaan awal", $(M.INITIAL)], ['total', $(M.STARTUP_TOTAL)]] },
  onetime: { text: "Perbelanjaan sekali sahaja: yuran undang-undang, yuran pemerbadanan dan pelesenan, serta peralatan.", facts: () => M.STARTUP.filter(s => s.kind === 'one').map(s => [s.what, $(s.v)]) },
  initial: { text: "Perbelanjaan awal, yang menjadi berterusan setelah perniagaan beroperasi.", facts: () => M.STARTUP.filter(s => s.kind === 'init').map(s => [s.what, $(s.v)]) },
  fc: { text: "Kos tetap tidak berubah mengikut output: sewa bengkel (langsung) dan perbelanjaan operasi (tidak langsung).", facts: () => [["sewa bengkel", $(M.RENT)], ["perbelanjaan operasi", $(M.OPEX)], ["kos tetap sebulan", $(M.FIXED)]] },
  tc: { text: `Jumlah kos = kos tetap + kos berubah semug × mug.`, facts: s => { const q = Math.round(M.qAt(M.clk(s))); return [['mugs', `${q}`], ["jumlah kos", $(M.tc(q))]]; } },
  vc: { text: "Kos bulan ini, dipisahkan kepada bahagian tetap dan bahagian berubah, yang bertambah dengan setiap mug.", facts: s => { const q = Math.round(M.qAt(M.clk(s))); return [['fixed', $(M.FIXED)], ['variable', `${q} × ${$(M.VC)} = ${$(q * M.VC)}`]]; } },
  tr: { text: "Hasil = harga × mug dijual.", facts: s => { const q = Math.round(M.qAt(M.clk(s))); return [['mugs', `${q}`], ['revenue', $(M.tr(q))]]; } },
  tc2: { text: "Jumlah kos: kos tetap campur kos berubah.", facts: s => { const q = Math.round(M.qAt(M.clk(s))); return [["jumlah kos", $(M.tc(q))]]; } },
  be: { text: "Pulang modal: kuantiti di mana hasil tepat menampung semua kos bagi tempoh itu.", facts: () => [["kos tetap ÷ (harga − kos berubah)", `${$(M.FIXED)} ÷ ${$(M.CM)}`], ['break-even', `${M.BE} mug sebulan`]] },
  gap: { text: "Untung (biru) atau rugi (merah): hasil tolak jumlah kos pada output ini.", facts: s => { const q = Math.round(M.qAt(M.clk(s))); return [['mugs', `${q}`], [q < M.BE ? 'loss' : 'profit', $(Math.abs(M.tr(q) - M.tc(q)))]]; } },
  capbase: { text: "Modal kewangan: tunai yang dikumpul perniagaan untuk bermula dan beroperasi sehingga mencapai pulang modal.", facts: () => [['needed', $(M.NEED)], ['raised', $(M.RAISED)]] },
  need: { text: "Apa yang diperlukan permulaan: kos permulaan ditambah rizab tunai untuk menampung kos operasi sehingga jualan melepasi pulang modal.", facts: () => [["kos permulaan", $(M.STARTUP_TOTAL)], ["rizab tunai", $(M.RESERVE)]] },
  owner: { text: "Bootstrapping: simpanan sendiri pengasas, dilaburkan untuk saham.", facts: () => [['savings', $(M.OWNER)], ['ownership', pc(1 - M.STAKE, 0)]] },
  investor: { text: "Pembiayaan ekuiti: pelabur menjadi pemilik bersama, berkongsi untung masa depan dan sebahagian kawalan.", facts: () => [['paid', $(M.INVESTOR)], ['shares', pc(M.STAKE, 0)]] },
  loan: { text: "Pinjaman daripada keluarga: dibayar balik dengan faedah, yang merupakan perbelanjaan perniagaan.", facts: () => [['principal', $(M.LOAN)], ['interest', `${pc(M.RATE, 0)} setahun`], ['repaid', `${$(M.REPAY)} setahun`]] },
  price: { text: "Harga sesaham sepanjang tahun ia dipegang (hipotesis). Harga bergerak mengikut prestasi, permintaan pelabur dan kuasa PESTEL.", facts: s => { const m = M.monthAt(M.clk(s)); return [['month', m.toFixed(1)], ['price', $2(M.priceAt(m))]]; } },
  rets: { text: "Kadar pulangan tahunan = (pendapatan + keuntungan modal) ÷ harga dibayar.", facts: () => [['share', `(${$2(S.div)} + ${$2(S.gain)}) ÷ ${$2(S.buy)} = ${pc(S.ret)}`], ['bond', `(${$(Bd.int)} + ${$(Bd.gain)}) ÷ ${$(Bd.buy)} = ${pc(Bd.ret)}`], ["saham yang jatuh", pc(M.SHARE_LOSS.ret)]] },
  plan: { text: "Pelan perniagaan: cadangan nilai, penyelidikan pasaran, strategi pemasaran, unjuran kewangan, dan pasukan di belakangnya.", facts: () => [] },
  stake: { text: "Pemilikan selepas pelaburan. Harga pelabur membayangkan penilaian bagi keseluruhan studio.", facts: () => [['founder', pc(1 - M.STAKE, 0)], ['investor', pc(M.STAKE, 0)], ['valuation', `${$(M.INVESTOR)} ÷ ${pc(M.STAKE, 0)} = ${$(M.POST)}`]] },
  isbars: { text: "Apa yang tinggal pada setiap peringkat: hasil, untung kasar, untung operasi.", facts: () => [["untung kasar, Tahun 2", $(Y2.gp)], ["untung operasi, Tahun 2", $(Y2.op)]] },
  isded: { text: "Apa yang diambil oleh setiap kos: kos barang dijual, perbelanjaan operasi, faedah, cukai.", facts: () => [["COGS, Tahun 2", $(Y2.cogs)], ["perbelanjaan operasi", $(Y2.opexT)], ['interest', $(Y2.interest)], ['taxes', $(Y2.tax)]] },
  net: { text: "Untung bersih, garis dasar: pendapatan sebelum cukai tolak cukai.", facts: () => [["Tahun 1", $(Y1.net)], ["Tahun 2", $(Y2.net)]] },
  my1: { text: "Margin Tahun 1.", facts: () => [['gross', pc(Y1.gpm)], ['operating', pc(Y1.opm)], ['net', pc(Y1.npm)]] },
  my2: { text: "Margin Tahun 2: setiap satu lebih tinggi.", facts: () => [['gross', pc(Y2.gpm)], ['operating', pc(Y2.opm)], ['net', pc(Y2.npm)]] },
  actual: { text: "Tahun 2 seperti yang berlaku.", facts: () => [['revenue', $(Y2.rev)], ["untung bersih", $(Y2.net)]] },
  proj: { text: "Tahun 3 yang diunjurkan: anggaran daripada pelan harga, penyelidikan pasaran dan kos yang dirancang.", facts: () => [['revenue', $(Y3.rev)], ["untung bersih", $(Y3.net)], ["margin untung bersih", pc(Y3.npm)]] },
  bsbase: { text: `Kunci kira-kira ${N} pada akhir Tahun 1 dan Tahun 2.`, facts: () => [["jumlah aset", `${$(BS1.A)} → ${$(BS2.A)}`]] },
  bsa: { text: "Aset mengikut kecairan: semasa (tunai, akaun belum terima, inventori), jangka panjang (peralatan), tak ketara (tanda dagangan).", facts: () => [['current', $(BS2.CA)], ['long-term', $(BS2.LA)], ['intangible', $(BS2.IA)]] },
  bsl: { text: "Liabiliti mengikut tarikh matang: semasa (dalam setahun) dan jangka panjang.", facts: () => [['current', $(BS2.CL)], ['long-term', $(BS2.LL)]] },
  bse: { text: "Ekuiti pemilik: saham ditambah pendapatan tertahan.", facts: () => [['stock', $(L(BS2.eq, "saham (saham pemilik)"))], ["pendapatan tertahan", $(M.RE2)]] },
  bsequal: { text: "Persamaan kunci kira-kira berlaku pada setiap tarikh.", facts: () => [["akhir Tahun 1", `${$(BS1.A)} = ${$(BS1.L)} + ${$(BS1.EQ)}`], ["akhir Tahun 2", `${$(BS2.A)} = ${$(BS2.L)} + ${$(BS2.EQ)}`]] },
  wcbase: { text: "Modal kerja = aset semasa − liabiliti semasa.", facts: () => M.WC_CASES.map(([n, a, b]) => [n, $(a - b)]) },
  ca: { text: "Aset semasa: tunai dan apa yang bertukar menjadi tunai dalam setahun.", facts: () => M.WC_CASES.map(([n, a]) => [n, $(a)]) },
  cl: { text: "Liabiliti semasa: apa yang mesti dibayar dalam setahun.", facts: () => M.WC_CASES.map(([n, , b]) => [n, $(b)]) },
  hhbase: { text: "Penyata nilai bersih sebuah isi rumah hipotesis.", facts: () => [["nilai bersih", $(HH.NW)]] },
  hha: { text: "Aset isi rumah: simpanan dan pelaburan, harta, barang peribadi.", facts: () => M.HH_A.map(([n, v]) => [n, $(v)]) },
  hhl: { text: "Liabiliti isi rumah.", facts: () => M.HH_L.map(([n, v]) => [n, $(v)]) },
  nw: { text: "Nilai bersih = jumlah aset − jumlah liabiliti.", facts: () => [['assets', $(HH.A)], ['liabilities', $(HH.L)], ["nilai bersih", $(HH.NW)]] },
  cashbal: { text: "Baki tunai pada awal dan akhir Tahun 2: angka yang sama seperti pada dua kunci kira-kira.", facts: () => [['start', $(M.CASH1)], ['end', $(M.CASH2)]] },
  cfo: { text: "Aliran tunai operasi: tunai daripada pelanggan tolak tunai yang dibayar untuk menjalankan perniagaan.", facts: () => [['customers', $(CF2.customers)], ["pembekal dan pekerja", $(-CF2.supEmp)], ["faedah dan cukai", $(-CF2.interest - CF2.tax)], ['operating', $(CF2.operating)]] },
  cfi: { text: "Aliran tunai pelaburan: membeli atau menjual aset jangka panjang.", facts: () => [["tanur kedua", $(CF2.investing)]] },
  cff: { text: "Aliran tunai pembiayaan: pinjaman, saham dan dividen.", facts: () => [["prinsipal pinjaman", $(-M.REPAY)], ['dividend', $(-Y2.div)]] },
  bni: { text: "Untung bersih daripada penyata pendapatan: tempat jambatan bermula.", facts: () => [["untung bersih", $(Y2.net)]] },
  badj: { text: "Untung yang terikat dalam modal kerja: jualan kredit yang belum dikutip, inventori yang belum dijual, tolak bil yang belum dibayar.", facts: () => M.BRIDGE.slice(1, 4).map(([n, v]) => [n, $(v)]) },
  bother: { text: "Tunai yang keluar tanpa melalui penyata pendapatan.", facts: () => M.BRIDGE.slice(4).map(([n, v]) => [n, $(v)]) },
  bnet: { text: "Perubahan tunai: negatif dalam tahun yang menguntungkan.", facts: () => [["aliran tunai operasi", $(CF2.operating)], ["aliran tunai bersih", $(CF2.net)]] },
  truth: { text: "Untung bersih sebenar, daripada jualan sebenar.", facts: () => [["untung bersih", $(Y2.net)], ["margin untung bersih", pc(Y2.npm)]] },
  cooked: { text: "Untung bersih yang dilaporkan dengan jualan rekaan: penipuan dengan memalsukan penyata (hipotesis).", facts: s => [["jualan rekaan", $(M.FAKE * M.fakeAt(M.clk(s)))], ["untung bersih seperti yang dilaporkan", $(Y2.net + (M.COOKED.net - Y2.net) * M.fakeAt(M.clk(s)))]] },
  controls: { text: "Kawalan dalaman dan semakan luar yang memastikan buku akaun jujur.", facts: () => M.CONTROLS.map((c, i) => [`${i + 1}`, c]) },
};
