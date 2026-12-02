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

const startTable = tbl(["biaya awal", 'kind', 'amount'], M.STARTUP.map(s => [s.what, s.kind === 'one' ? 'one-time' : "beban awal", $(s.v)]).concat([["<b>total</b>", '', `<b>${$(M.STARTUP_TOTAL)}</b>`]]));
const costTable = tbl(['', 'fixed', 'variable'], [
  ["<b>langsung</b> (harga pokok penjualan)", `sewa bengkel kerja ${$(M.RENT)} sebulan`, `${M.VAR.map(([n, v]) => `${n} ${$(v)}`).join(', ')}: ${$(M.VC)} per mug`],
  ["<b>tidak langsung</b> (beban operasional)", `${M.OPEX_M.map(([n, v]) => `${n} ${$(v)}`).join(', ')}: ${$(M.OPEX)} sebulan`, "sedikit: paling banyak ongkos kirim dan biaya kartu"],
]);
const isRow = (n, k, b) => [b ? `<b>${n}</b>` : n, ...[Y1, Y2].map(y => (b ? `<b>${$(y[k])}</b>` : $(y[k])))];
const isTable = tbl(['', "Tahun 1", "Tahun 2"], [
  isRow("Pendapatan", 'rev', 1), isRow("Harga pokok penjualan", 'cogs'), isRow("Laba kotor", 'gp', 1),
  ...Y2.opex.map(([n], i) => [`&nbsp;&nbsp;${n}`, $(Y1.opex[i][1]), $(Y2.opex[i][1])]), ["&nbsp;&nbsp;biaya awal usaha (tidak berulang)", $(Y1.fees), $(Y2.fees)],
  isRow("Beban operasional", 'opexT'), isRow("Laba operasional", 'op', 1), isRow("Beban bunga", 'interest'), isRow("Pendapatan sebelum pajak", 'pretax', 1),
  isRow(`Pajak (${pc(M.TAX, 0)})`, 'tax'), isRow("Laba bersih", 'net', 1)]);
const mTable = tbl(['', "Tahun 1", "Tahun 2", 'change'], [["margin laba kotor", 'gpm'], ["margin laba operasional", 'opm'], ["margin laba bersih", 'npm']].map(([n, k]) => [n, pc(Y1[k]), pc(Y2[k]), `${((Y2[k] - Y1[k]) * 100).toFixed(1)} points`]));
const projTable = tbl(['', "Aktual Tahun 2", "Proyeksi Tahun 3", 'basis'], [
  ["mug terjual", Y2.mugs.toLocaleString('en-US'), Y3.mugs.toLocaleString('en-US'), "riset pasar: dua toko grosir baru"],
  ['price', $(M.PRICE), $(M.PRICE3), "strategi penetapan harga"], ['revenue', $(Y2.rev), $(Y3.rev), ''],
  ["harga pokok penjualan", $(Y2.cogs), $(Y3.cogs), `penawaran pemasok: ${$(Y3.vc)} per mug; sewa tidak berubah`],
  ["beban operasional", $(Y2.opexT), $(Y3.opexT), "gaji, pemasaran, R&D yang direncanakan"],
  ['interest', $(Y2.interest), $(Y3.interest), "saldo pinjaman yang lebih kecil"], ["laba bersih", $(Y2.net), $(Y3.net), `pajak ${pc(M.TAX, 0)}`]]);
const budgetTable = tbl(["anggaran bulanan", 'amount'], [["<b>gaji bersih yang diharapkan</b>", `<b>${$(M.NETPAY)}</b>`], ...M.BUDGET.map(([n, v]) => [n, $(v)])]);
const bsRows = (h, k) => [`<b>${h}</b>`, `<b>${$(BS1[k])}</b>`, `<b>${$(BS2[k])}</b>`];
const line = (a, b) => a.map(([n, v], i) => [`&nbsp;&nbsp;${n}`, $(v), $(b[i][1])]);
const bsTable = tbl(['', "akhir Tahun 1", "akhir Tahun 2"], [
  bsRows("Aset lancar", 'CA'), ...line(BS1.ca, BS2.ca), bsRows("Aset jangka panjang", 'LA'), ...line(BS1.la, BS2.la), bsRows("Aset tak berwujud", 'IA'), ...line(BS1.ia, BS2.ia),
  bsRows("Total aset", 'A'),
  bsRows("Liabilitas lancar", 'CL'), ...line(BS1.cl, BS2.cl), bsRows("Liabilitas jangka panjang", 'LL'), ...line(BS1.ll, BS2.ll), bsRows("Total liabilitas", 'L'),
  bsRows("Ekuitas pemilik", 'EQ'), ...line(BS1.eq, BS2.eq), ["<b>Liabilitas + ekuitas pemilik</b>", `<b>${$(BS1.L + BS1.EQ)}</b>`, `<b>${$(BS2.L + BS2.EQ)}</b>`]]);
const nwTable = tbl(['assets', '', 'liabilities', ''], Array.from({ length: Math.max(M.HH_A.length, M.HH_L.length) }, (_, i) => [M.HH_A[i]?.[0] ?? '', M.HH_A[i] ? $(M.HH_A[i][1]) : '', M.HH_L[i]?.[0] ?? '', M.HH_L[i] ? $(M.HH_L[i][1]) : ''])
  .concat([["<b>total</b>", `<b>${$(HH.A)}</b>`, "<b>total</b>", `<b>${$(HH.L)}</b>`]]));
const cfTable = tbl(["Tahun 2", "kas masuk (+) atau keluar (−)"], [["<b>kas pada awal tahun</b>", `<b>${$(M.CASH1)}</b>`], ...M.CFS.map(([n, v]) => [n, (v > 0 ? '+' : '') + $(v)]),
  ["<b>arus kas bersih</b>", `<b>${$(CF2.net)}</b>`], ["<b>kas pada akhir tahun</b>", `<b>${$(M.CASH2)}</b>`]]);
const bridgeTable = tbl(["dari laba bersih ke perubahan kas", "Tahun 2"], M.BRIDGE.map(([n, v], i) => [n, (v > 0 && i ? '+' : '') + $(v)]).concat([["<b>perubahan kas</b>", `<b>${$(CF2.net)}</b>`]]));
const S = M.SHARE, Bd = M.BOND;

export const PAGES = [
  {
    kicker: "Bab 4", title: "Keuangan dan akuntansi bisnis", sub: "biaya, modal, dan tiga laporan keuangan",
    body: `
      <p class="lede">Setiap bisnis berjalan dengan angka yang dicatatnya. Tiga laporan keuangan menunjukkan apakah bisnis itu menghasilkan uang, berapa nilainya, dan apakah ia mampu membayar tagihannya.</p>
      <p>Bab ini mengikuti satu bisnis hipotetis sejak dolar pertamanya: <b>${N}</b>, studio beranggotakan dua orang yang membuat mug buatan tangan dan menjualnya seharga ${$(M.PRICE)} per buah. Kita menjumlahkan biaya untuk membukanya, bagaimana pendirinya membayarnya, serta apa yang dihasilkan, dimiliki, diutang, dan dibelanjakan bisnis ini selama dua tahun pertamanya.</p>
      <p>Gambar menunjukkan tiga laporannya untuk Tahun 2, satu per satu melangkah maju:</p>
      <ul>
        <li><b>laporan laba rugi</b>, pendapatan dikurangi biaya selama suatu periode: ${N} memperoleh laba bersih ${$(Y2.net)};</li>
        <li><b>neraca</b>, potret apa yang dimiliki dibandingkan apa yang diutang: aset ${$(BS2.A)}, sama dengan liabilitas ${$(BS2.L)} ditambah ekuitas pemilik ${$(BS2.EQ)};</li>
        <li><b>laporan arus kas</b>, uang masuk dan keluar selama periode: kasnya turun ${$(-CF2.net)} pada tahun ketika bisnis itu meraih laba tersebut.</li>
      </ul>
      <p>Baris terakhir itu adalah peringatan bab ini: laba dan kas bukanlah hal yang sama. Sepanjang jalan kita akan membahas biaya memulai dan menjalankan bisnis, titik impas, dari mana modal keuangan berasal dan apa yang diperoleh pemberi pinjaman dan investor, margin laba, anggaran dan kekayaan bersih untuk rumah tangga, serta mengapa pembukuan yang jujur itu penting.</p>
      <p>Ini adalah Unit 3, Bagian 2, dari AP Business with Personal Finance. Unit 3 secara keseluruhan bernilai 25–35% dari bagian pilihan ganda ujian, dan soal esai Business Decision pada ujian meminta Anda menerapkan kriteria keuangan dari laporan-laporan ini.</p>`,
    cam: cam('cover', { dy: 0.2, dist: 64, el: 6 }), lit: 'is', look: {}, scene: 'cover',
    fig: "Tiga laporan, satu bisnis",
  },
  {
    kicker: '3.3', title: "Mengapa bisnis melacak uang", sub: "transaksi dan persamaan akuntansi",
    body: `
      <p class="lede">Bisnis membeli sumber daya, menerima pembayaran dari pelanggan, membagikan laba kepada pemilik, menabung, dan meminjam. Setiap <b>transaksi keuangan</b> ini mengubah apa yang dimiliki bisnis, apa yang diutangnya, atau berapa nilainya bagi para pemiliknya.</p>
      <ul>
        <li><b>Aset</b>: segala sesuatu yang bernilai yang dimiliki bisnis, dari kas sampai tungku pembakaran.</li>
        <li><b>Liabilitas</b>: apa yang diutang kepada pihak lain, seperti pinjaman atau tagihan yang belum dibayar.</li>
        <li><b>Ekuitas pemilik</b>: nilai bisnis bagi para pemiliknya, yaitu apa yang tersisa jika semua aset dijual dan semua utang dilunasi.</li>
      </ul>
      <p>Ketiganya saling terikat: <b>aset = liabilitas + ekuitas pemilik</b>. Gambar mencatat transaksi pertama ${N}. Saham yang dijual kepada pendiri dan seorang investor menambah kas dan ekuitas sekaligus; pinjaman menambah kas dan liabilitas; membeli peralatan secara tunai menukar satu aset dengan aset lain; tanah liat yang dibeli secara kredit menambah persediaan dan utang kepada pemasok; sebulan yang menguntungkan menambah kas dan ekuitas. Setelah masing-masing, kedua sisi tetap sejajar, berakhir pada ${$(M.LEDGER.at(-1)[0])} = ${$(M.LEDGER.at(-1)[1])} + ${$(M.LEDGER.at(-1)[2])}.</p>
      <p>Bisnis mencatat <b>semua</b> transaksinya dan merangkumnya dalam laporan dan laporan keuangan. Semua ini dipakai untuk memantau kesehatan keuangan bisnis, memandu keputusan, memberi informasi yang akurat kepada pemegang saham, investor, dan pemberi pinjaman, serta mematuhi hukum dan aturan pelaporan. <b>Prinsip akuntansi yang berlaku umum (GAAP)</b> mewajibkan perusahaan yang menjual saham kepada publik untuk mengungkapkan semua informasi keuangan, baik positif maupun negatif, secara konsisten untuk setiap periode pelaporan: biasanya setiap kuartal (tiga bulan) atau setiap tahun.</p>
      <p>Konsumen juga melakukan transaksi (menerima penghasilan, membeli, menabung, meminjam) yang mengubah aset, liabilitas, dan <b>kekayaan bersih</b> mereka sendiri. Tidak ada yang mewajibkan mereka mencatatnya, tetapi sistem yang teratur, seperti <b>anggaran</b>, membantu mereka memantau keuangan dan mengambil keputusan yang sesuai dengan tujuan mereka.</p>`,
    cam: cam('ledger', { dx: -0.6, dy: 0.8, dist: 44 }), lit: 'equals', look: {}, scene: 'ledger',
    fig: "Aset = liabilitas + ekuitas pemilik",
  },
  {
    kicker: '3.3', title: "Departemen akuntansi dan keuangan", sub: "siapa yang menyiapkan angka, dan siapa yang memakainya",
    body: `
      <p class="lede"><b>Departemen akuntansi</b> mengidentifikasi dan mencatat setiap transaksi keuangan selama suatu periode serta menyiapkan laporan keuangan. Pekerjaannya melayani dua kelompok pengguna.</p>
      <ul>
        <li><b>Akuntan manajemen</b> memberi informasi dan analisis keuangan kepada para manajer dan pemangku kepentingan <b>internal</b> lainnya, untuk perencanaan dan keputusan: berapa biaya membuat setiap produk, lini mana yang menguntungkan, bagaimana bulan ini dibandingkan dengan anggaran.</li>
        <li><b>Akuntan keuangan</b> memberi informasi dan analisis keuangan terutama kepada pemangku kepentingan <b>eksternal</b>: pemegang saham, investor, dan pemberi pinjaman, yang melihat laporan yang dipublikasikan.</li>
      </ul>
      <p><b>Departemen keuangan</b> menganalisis data yang dihimpun para akuntan dan merekomendasikan strategi untuk mempertahankan atau meningkatkan kinerja keuangan bisnis: cara mendanai pertumbuhan, berapa kas yang disimpan, biaya mana yang dipangkas. Akuntansi menengok ke belakang pada apa yang terjadi; keuangan memakainya untuk merencanakan apa yang datang berikutnya.</p>
      <p>Di studio beranggotakan dua orang seperti ${N} satu pemilik mengerjakan semuanya, dengan pembukuan oleh juru buku atau akuntan luar saat musim pajak. Perusahaan besar memiliki departemen tersendiri untuk masing-masing.</p>
      <p>Rumah tangga memiliki kebutuhan yang sama dalam skala lebih kecil. Konsumen dapat menyewa <b>penasihat keuangan</b> atau <b>akuntan</b> untuk membantu perencanaan dan keputusan keuangan serta menyiapkan pajak mereka.</p>`,
    cam: cam('depts', { dx: -1.8, dy: -0.4, dist: 58 }), lit: 'acct', look: {}, scene: 'depts',
    fig: "Dari transaksi ke laporan ke pengguna",
  },
  {
    kicker: '3.4', title: "Biaya awal usaha", sub: "apa yang dibutuhkan untuk membuka usaha",
    body: `
      <p class="lede"><b>Biaya awal usaha</b> adalah pengeluaran satu kali untuk meluncurkan bisnis atau produk baru, ditambah beban awal untuk mendirikannya.</p>
      <ul>
        <li><b>Pengeluaran satu kali</b> meliputi biaya hukum, biaya pendirian badan usaha dan perizinan, dan dalam beberapa kasus pembelian peralatan (merah pada gambar).</li>
        <li><b>Beban awal</b> meliputi tempat usaha (sewa), riset dan pengembangan, pemasaran, asuransi, serta memproduksi atau membeli persediaan pertama (biru). Semua ini menjadi biaya <b>berkelanjutan</b> begitu bisnis mulai beroperasi.</li>
      </ul>
      <p>Pendiri ${N} mendaftar biaya miliknya sebelum menandatangani sewa:</p>
      ${startTable}
      <p>Itu berarti ${$(M.ONE_TIME)} pengeluaran satu kali dan ${$(M.INITIAL)} beban awal: ${$(M.STARTUP_TOTAL)} sebelum mug pertama terjual. Sebagian membeli barang yang tetap dimiliki studio (tungku, merek dagang, tanah liat di rak), yang akan muncul di neraca sebagai aset; sisanya dibelanjakan dan menjadi bagian dari beban tahun pertama.</p>`,
    cam: cam('startup', { dy: 0.5, dist: 50 }), lit: 'onetime', look: {}, scene: 'startup',
    fig: "Biaya awal usaha, dijumlahkan",
  },
  {
    kicker: '3.4', title: "Biaya berulang", sub: "langsung atau tidak langsung, tetap atau variabel",
    body: `
      <p class="lede">Setelah buka, bisnis membayar <b>biaya berulang</b>, dan menggolongkannya dengan dua cara.</p>
      <ul>
        <li><b>Biaya langsung</b> terkait dengan memproduksi atau menyerahkan barang atau jasa tertentu. <b>Biaya tidak langsung</b>, disebut juga <b>beban operasional</b>, adalah biaya menjalankan bisnis.</li>
        <li><b>Biaya tetap</b> tidak berubah menurut tingkat produksi atau layanan. <b>Biaya variabel</b> naik seiring naiknya produksi atau layanan.</li>
      </ul>
      <p>Bisnis yang membuat barang menyebut biaya langsungnya <b>harga pokok penjualan (HPP)</b>: bahan baku, perlengkapan produksi, upah dan tunjangan produksi, serta biaya menjalankan fasilitas produksi. HPP dapat bersifat tetap atau variabel: sewa pabrik bersifat tetap, bahan baku bersifat variabel. Bisnis yang menyediakan jasa menyebut biaya langsungnya <b>biaya penjualan</b>: tenaga kerja langsung, perjalanan, dan bahan yang dipakai untuk menyerahkan jasa tersebut.</p>
      ${costTable}
      <p>Beban operasional (tempat usaha, gaji dan tunjangan kantor dan penjualan, pemasaran dan periklanan, perlengkapan, utilitas, pemeliharaan, asuransi) biasanya bersifat tetap. Pada gambar, biaya tetap ${N} bertahan di ${$(M.FIXED)} sebulan sementara biaya totalnya naik ${$(M.VC)} untuk setiap mug.</p>
      <p><b>Asuransi</b> melindungi bisnis dan konsumen dari kerugian keuangan akibat kecelakaan, cedera, atau kerusakan properti. Sebagian asuransi diwajibkan, seperti <b>kompensasi pekerja (workers’ compensation)</b>, yang diwajibkan oleh hukum negara bagian bagi sebagian besar pemberi kerja; sebagian besar lainnya bersifat opsional. Bisnis dan konsumen berbeda dalam seberapa besar risiko yang bersedia mereka terima dan seberapa banyak mereka mau membayar untuk menguranginya.</p>`,
    cam: cam('costs', { dx: 0.4, dy: 0.1, dist: 54 }), lit: 'tc', look: {}, scene: 'costs',
    fig: "Biaya tetap dan variabel",
  },
  {
    kicker: '3.5', title: "Mencapai titik impas", sub: "dan mengapa bisnis baru mencari modal",
    body: `
      <p class="lede">Banyak wirausahawan pertama-tama membiayai usaha rintisan dengan <b>bootstrapping</b> (tabungan sendiri), pinjaman bank pribadi, atau kredit pribadi. Cukup tidaknya bergantung pada dua angka: biaya awal usaha, dan berapa lama waktu yang dibutuhkan untuk mencapai <b>titik impas</b>.</p>
      <p>Bisnis mencapai titik impas ketika menjual cukup banyak dalam suatu periode untuk menutup semua biayanya pada periode itu. Setiap mug dijual ${$(M.PRICE)} dan berbiaya variabel ${$(M.VC)}, sehingga menyisakan ${$(M.CM)} untuk biaya tetap ${$(M.FIXED)} sebulan:</p>
      <p class="eq">kuantitas titik impas = biaya tetap ÷ (harga − biaya variabel per unit) = ${$(M.FIXED)} ÷ ${$(M.CM)} = <b>${M.BE} mug sebulan</b></p>
      <p>Di bawah ${M.BE} mug studio merugi (merah pada gambar); di atasnya, setiap mug tambahan menambah laba ${$(M.CM)} (biru).</p>
      <p>Seorang wirausahawan membandingkan dana pribadi dengan kebutuhan awal bisnis, dan mencari <b>modal keuangan eksternal</b> (uang dari pihak lain) jika ia tidak sanggup membayar biaya awal usaha dan biaya operasional cukup lama sampai mencapai titik impas. Pendiri ${N} punya tabungan ${$(M.OWNER)} dibandingkan biaya awal usaha ${$(M.STARTUP_TOTAL)}, kurang ${$(M.SHORT)} bahkan sebelum satu bulan pun beroperasi.</p>
      <p>Bisnis yang <b>sudah mapan</b> juga mencari modal: untuk mengembangkan produk baru, mengganti aset tetap, dan meningkatkan volume penjualan serta pendapatan. Bisnis baru maupun mapan sama-sama meminjam untuk mengelola <b>arus kas</b>, karena pendapatan bisa datang tidak teratur sementara beban harus selalu dibayar.</p>`,
    cam: cam('breakeven', { dx: 0.4, dy: 0.1, dist: 54 }), lit: 'be', look: {}, scene: 'breakeven',
    fig: "Pendapatan bertemu biaya total",
  },
  {
    kicker: '3.5', title: "Pinjaman dan ekuitas", sub: "dari mana modal keuangan berasal",
    body: `
      <p class="lede">Sebagian besar modal keuangan berupa <b>pinjaman</b> atau <b>pendanaan ekuitas</b>.</p>
      <ul>
        <li><b>Pinjaman bisnis</b>, seperti pinjaman pribadi, harus dilunasi beserta bunganya. Bunga adalah beban bisnis, dan suku bunga yang lebih tinggi atau pinjaman yang lebih besar menaikkan biaya meminjam.</li>
        <li><b>Pendanaan ekuitas</b> berarti menerbitkan (menjual) <b>saham</b> kepemilikan. Bisnis melepaskan sebagian kendali atas keputusan dan sebagian laba masa depan kepada para investor, yang menjadi pemilik sebagian.</li>
      </ul>
      <p>Siapa yang dapat menyediakan yang mana bergantung pada usia bisnis:</p>
      <ul>
        <li><b>Bisnis baru</b>, biasanya berusia di bawah dua tahun, sering meminjam dari teman dan keluarga pemiliknya, atau menjual saham kepada teman, keluarga, atau investor luar.</li>
        <li><b>Bisnis yang sudah mapan</b>, biasanya berusia setidaknya dua tahun, dengan pendapatan yang terbukti dan kemampuan membayar kembali, dapat memperoleh pinjaman bank bisnis.</li>
        <li><b>Perseroan</b> dapat menerbitkan <b>obligasi</b> atau <b>saham</b>. Obligasi adalah pinjaman dari investor kepada bisnis. Satu saham adalah sepotong kepemilikan, yang dapat dijual secara privat maupun publik.</li>
      </ul>
      <p>${N} membutuhkan ${$(M.NEED)}: ${$(M.STARTUP_TOTAL)} biaya awal usaha dan cadangan kas ${$(M.RESERVE)} untuk menopangnya sampai penjualan melewati titik impas. Pendiri menyetor tabungannya ${$(M.OWNER)} untuk saham; seorang investor malaikat (angel investor) membayar ${$(M.INVESTOR)} untuk ${pc(M.STAKE, 0)} saham; dan bibi pendiri meminjamkan ${$(M.LOAN)} dengan bunga ${pc(M.RATE, 0)} setahun, ${$(M.REPAY)} di antaranya dilunasi pada akhir setiap tahun. Bank belum menjadi pilihan: studio itu belum punya rekam jejak pendapatan.</p>`,
    cam: cam('capital', { dy: 0.4, dist: 50 }), lit: 'investor', look: {}, scene: 'capital',
    fig: "Apa yang dibutuhkan untuk memulai, dan siapa yang membayar",
  },
  {
    kicker: '3.5', title: "Apa yang didapat pemberi pinjaman dan investor", sub: "penghasilan, keuntungan modal, tingkat pengembalian, dan risiko",
    body: `
      <p class="lede">Sebagai imbalan atas modal mereka, pemberi pinjaman dan investor mendapatkan <b>aset keuangan</b>: pinjaman (termasuk obligasi) atau saham. Aset ini dapat dijual kembali kepada pihak lain di <b>pasar sekunder</b>.</p>
      <ul>
        <li><b>Pemberi pinjaman</b> memperoleh bunga. Obligasi membayar bunga kepada siapa pun yang memegangnya; konsumen yang membeli obligasi perusahaan di pasar sekunder menjadi pemberi pinjaman bagi bisnis itu.</li>
        <li><b>Investor</b> dapat menerima <b>dividen</b>, bagian mereka dari laba, meskipun sebagian perusahaan menginvestasikan kembali labanya alih-alih membayar dividen. Konsumen yang membeli saham di pasar sekunder menjadi pemegang saham.</li>
        <li>Menjual aset dengan harga lebih tinggi daripada yang dibayar menghasilkan <b>keuntungan modal (capital gain)</b>. Harga obligasi dan saham bergerak mengikuti kinerja bisnis, permintaan investor, dan kekuatan PESTEL.</li>
      </ul>
      <p class="eq">tingkat pengembalian tahunan = (penghasilan + keuntungan modal) ÷ harga yang dibayar</p>
      <p>Sebuah saham yang dibeli seharga ${$2(S.buy)} membayar dividen ${$2(S.div)} dan dijual setahun kemudian seharga ${$2(S.sell)} (gambar, hipotetis): (${$2(S.div)} + ${$2(S.gain)}) ÷ ${$2(S.buy)} = <b>${pc(S.ret)}</b>. Obligasi ${$(Bd.face)} dengan bunga ${pc(Bd.coupon, 0)}, dibeli seharga ${$(Bd.buy)} dan dijual seharga ${$(Bd.sell)}: (${$(Bd.int)} + ${$(Bd.gain)}) ÷ ${$(Bd.buy)} = <b>${pc(Bd.ret)}</b>. Sebuah saham yang dibeli seharga ${$2(M.SHARE_LOSS.buy)}, tidak membayar apa pun, dan turun menjadi ${$2(M.SHARE_LOSS.sell)} memberi hasil <b>${pc(M.SHARE_LOSS.ret)}</b>.</p>
      <p>Keduanya berisiko rugi jika bisnis berkinerja buruk. Pemberi pinjaman rugi jika bisnis tidak mampu membayar bunga atau melunasi; investor kehilangan dividen dan nilai saham ketika laba turun, dan dapat kehilangan seluruh modalnya jika bisnis tutup. Orang berbeda dalam <b>toleransi risiko</b>: sebagian mendanai gagasan berisiko yang belum terbukti, sebagian lain berhati-hati. Setiap orang mengharapkan <b>tingkat pengembalian yang lebih tinggi untuk aset yang lebih berisiko</b>, itulah sebabnya ekuitas di perusahaan rintisan harus menjanjikan jauh lebih banyak daripada pinjaman kepada perusahaan mapan.</p>`,
    cam: cam('returns', { dx: -2.2, dy: 0.2, dist: 70 }), lit: 'rets', look: {}, scene: 'returns',
    fig: "Hasil satu tahun dari sebuah saham",
  },
  {
    kicker: '3.5', title: "Pitch", sub: "meyakinkan pemberi pinjaman dan investor",
    body: `
      <p class="lede">Pemberi pinjaman dan investor biasanya meminta <b>rencana bisnis</b> sebelum mendanai: proposisi nilai, riset pasar, strategi pemasaran, dan proyeksi keuangan yang membenarkan permintaan, tingkat pengembalian, dan tingkat risiko tertentu. Pemilik lalu meringkasnya menjadi <b>pitch</b> yang apik.</p>
      <p>Permintaan lebih mungkin berhasil ketika bisnis menunjukkan bukti <b>kecocokan produk-pasar (product-market fit)</b> (pelanggan menginginkan apa yang dibuatnya) dan dasar bagi proyeksinya. Pendana lebih menyukai risiko lebih rendah dan proyeksi pengembalian lebih tinggi. Mereka juga menimbang kualifikasi tim kepemimpinan dan apakah proposisi nilai serta misi bisnis itu sejalan dengan tujuan mereka sendiri.</p>
      <p>Untuk bisnis yang <b>sudah mapan</b>, pemberi pinjaman dan investor mengandalkan laporan dan proyeksi keuangannya, bersama data industri dari luar, untuk memperkirakan <b>penilaian ekonomi</b>: berapa nilai bisnis itu, dan karenanya nilai satu bagiannya, serta apakah ia mampu melunasi pinjaman.</p>
      <p>Investor ${N} membayar ${$(M.INVESTOR)} untuk ${pc(M.STAKE, 0)} saham. Harga itu menilai seluruh studio, setelah investasi, sebesar ${$(M.INVESTOR)} ÷ ${pc(M.STAKE, 0)} = <b>${$(M.POST)}</b>, jauh lebih banyak daripada ${$(M.STOCK)} yang disetor untuk saham. Selisihnya adalah apa yang diyakini investor akan bernilai dari keahlian pendiri, desainnya, dan pelanggan awalnya.</p>`,
    cam: cam('pitch', { dx: -1.8, dist: 64 }), lit: 'stake', look: {}, scene: 'pitch',
    fig: "Rencana, dan apa arti kepemilikan itu",
  },
  {
    kicker: '3.6', title: "Laporan laba rugi", sub: "pendapatan, biaya, dan hasil akhir",
    body: `
      <p class="lede"><b>Laporan laba rugi</b>, atau <b>laporan laba dan rugi</b>, membandingkan total pendapatan bisnis dengan total biayanya selama suatu periode untuk menemukan laba atau rugi bersihnya. Biasanya laporan ini menampilkan beberapa periode berdampingan untuk perbandingan.</p>
      ${isTable}
      <ul>
        <li><b>Pendapatan</b>: penghasilan dari kegiatan inti bisnis, yaitu penjualan barang dan jasanya.</li>
        <li><b>Laba kotor</b> = pendapatan − harga pokok penjualan: laba setelah hanya biaya langsung produksi.</li>
        <li><b>Beban operasional</b> adalah biaya tidak langsung, dikelompokkan menjadi beban penjualan (iklan, gaji tenaga penjual) serta beban umum dan administrasi (gaji kantor, sewa kantor, asuransi). Riset dan pengembangan juga termasuk di dalamnya.</li>
        <li><b>Laba operasional</b> = laba kotor − beban operasional: penghasilan sebelum bunga dan pajak.</li>
        <li><b>Beban bunga</b> adalah biaya meminjam, melalui pinjaman atau obligasi. <b>Pendapatan sebelum pajak</b> = laba operasional − beban bunga.</li>
        <li>Jika pendapatan sebelum pajak positif, bisnis terutang <b>pajak</b> atasnya (di sini diasumsikan ${pc(M.TAX, 0)}).</li>
        <li><b>Laba bersih</b> (penghasilan setelah pajak) = pendapatan sebelum pajak − pajak: <b>hasil akhir (bottom line)</b>, yaitu apa yang diperoleh para pemilik untuk periode itu.</li>
      </ul>
      <p>Laporan ini juga menandai bunga, pajak, dan beban yang <b>tidak berulang</b>, seperti biaya awal usaha ${N} sebesar ${$(M.FEES)} pada Tahun 1, yang tidak akan muncul lagi.</p>`,
    cam: cam('income', { dx: 0.6, dy: 0.3, dist: 52 }), lit: 'net', look: {}, scene: 'income',
    fig: "Dari pendapatan sampai hasil akhir",
  },
  {
    kicker: '3.6', title: "Margin laba", sub: "menilai kinerja dari laporan laba rugi",
    body: `
      <p class="lede">Manajer, pemilik, pemberi pinjaman, dan investor memakai laporan laba rugi untuk mengikuti tren pendapatan dan biaya, menilai profitabilitas, dan memutuskan cara memperbaikinya. Tiga margin menempatkan setiap jenis laba di atas pendapatan.</p>
      <ul>
        <li><b>Margin laba kotor</b> = laba kotor ÷ pendapatan: seberapa baik bisnis menetapkan harga dan mengelola biaya langsungnya.</li>
        <li><b>Margin laba operasional</b> = laba operasional ÷ pendapatan: seberapa baik bisnis memasarkan dan menjual, menjalankan administrasinya, dan mengendalikan beban operasional.</li>
        <li><b>Margin laba bersih</b> = laba bersih ÷ pendapatan: profitabilitas keseluruhan, bagian pendapatan yang mengalir kepada pemilik sebagai penghasilan.</li>
      </ul>
      ${mTable}
      <p>Margin kotor Tahun 2 naik meskipun tanah liat berharga ${$(Y2.vc - Y1.vc)} lebih mahal per mug, karena sewa bengkel yang tetap tersebar ke lebih banyak mug. Margin bersih naik dari ${pc(Y1.npm)} menjadi ${pc(Y2.npm)}, dibantu berakhirnya biaya awal usaha yang hanya sekali. Margin <b>dibandingkan (benchmark)</b> dengan proyeksi, kinerja masa lalu, dan pesaing, untuk menilai apakah bisnis memenuhi harapan.</p>
      <p>Setiap perubahan dapat diukur dengan <b>persentase perubahan</b>:</p>
      <p class="eq">persentase perubahan = (nilai sekarang − nilai awal) ÷ nilai awal × 100</p>
      <p>Pendapatan ${N} naik (${$(Y2.rev)} − ${$(Y1.rev)}) ÷ ${$(Y1.rev)} × 100 = <b>${M.CHG.rev.toFixed(1)}%</b>; laba bersihnya naik ${M.CHG.net.toFixed(0)}%, dari ${$(Y1.net)} menjadi ${$(Y2.net)}.</p>`,
    cam: cam('margins', { dx: -0.4, dy: 0.2, dist: 46 }), lit: 'my2', look: {}, scene: 'margins',
    fig: "Tiga margin, dua tahun",
  },
  {
    kicker: '3.6', title: "Anggaran dan proyeksi", sub: "merencanakan pendapatan dan pengeluaran",
    body: `
      <p class="lede">Bisnis dan konsumen menghadapi ketidakpastian keuangan: penghasilan dan pengeluaran bergerak mengikuti kebutuhan dan keinginan yang berubah, persaingan, dan kekuatan PESTEL. Perencanaan membantu keduanya mencapai tujuan.</p>
      <p>Bisnis menyusun <b>laporan laba rugi proyeksi</b> dan <b>anggaran</b>: perkiraan setiap beban dan pendapatan untuk suatu periode, berdasarkan produksi dan penjualan yang direncanakan. Semua ini membantu bisnis merencanakan biaya yang diharapkan, melihat kapan ia akan membutuhkan dana, dan menjaga kas yang cukup untuk memenuhi kewajibannya. Untuk menyusunnya:</p>
      <ul>
        <li><b>pendapatan</b> diperkirakan dari penetapan harga yang direncanakan dan dari riset pasar tentang permintaan pelanggan serta tren industri;</li>
        <li><b>HPP dan beban operasional</b> dari proses produksi yang direncanakan, biaya masukan rantai pasokan, dan biaya lain yang diharapkan: tempat usaha, pemasaran, gaji kantor dan penjualan, riset dan pengembangan yang direncanakan;</li>
        <li><b>pajak</b> diperkirakan dari pendapatan sebelum pajak yang diproyeksikan.</li>
      </ul>
      ${projTable}
      <p><b>Anggaran konsumen</b> memuat <b>gaji bersih (net pay)</b> yang diharapkan (penghasilan setelah pajak dan potongan lain) untuk sebulan atau setahun, serta setiap rencana tabungan dan pengeluaran, termasuk pembayaran utang. Anggaran ini menunjukkan pola pengeluaran dan apakah rumah tangga memenuhi tujuannya: mengelola utang, menabung untuk pengeluaran mendatang, menyumbang untuk tujuan yang didukung. Contoh hipotetis:</p>
      ${budgetTable}`,
    cam: cam('plan', { dx: -0.2, dy: 0.2, dist: 47 }), lit: 'proj', look: {}, scene: 'plan',
    fig: "Aktual Tahun 2, proyeksi Tahun 3",
  },
  {
    kicker: '3.7', title: "Neraca", sub: "apa yang dimiliki, diutang, dan bernilai bagi sebuah bisnis",
    body: `
      <p class="lede"><b>Neraca</b> membandingkan aset bisnis dengan liabilitas dan ekuitas pemiliknya pada satu titik waktu tertentu. Menurut <b>persamaan neraca</b> (persamaan akuntansi dasar), aset = liabilitas + ekuitas pemilik.</p>
      <p><b>Aset</b> dikelompokkan menurut <b>likuiditas</b>, seberapa mudah masing-masing diubah menjadi kas:</p>
      <ul>
        <li><b>aset lancar</b> (kas, investasi jangka pendek, <b>piutang usaha</b> (uang yang terutang oleh pelanggan), persediaan) sangat likuid dan mendanai operasi sehari-hari;</li>
        <li><b>aset jangka panjang</b> (aset tetap seperti peralatan dan pabrik, serta investasi jangka panjang) kurang likuid;</li>
        <li><b>aset tak berwujud</b> (paten, nama merek, merek dagang) tidak berbentuk fisik tetapi bernilai karena mewakili potensi pendapatan.</li>
      </ul>
      <p><b>Liabilitas</b> dikelompokkan menurut kapan jatuh temponya. <b>Liabilitas lancar</b> harus dibayar dalam setahun: <b>utang usaha</b> (uang yang terutang kepada pemasok), utang jangka pendek, cicilan tahun ini atas utang jangka panjang, dan beban operasional yang masih harus dibayar (akrual). <b>Liabilitas jangka panjang</b> (hipotek, pinjaman bank, obligasi jangka panjang) jatuh tempo lebih dari setahun.</p>
      <p><b>Ekuitas pemilik</b>, kekayaan bersih bisnis, adalah aset dikurangi liabilitas: biasanya saham ditambah <b>laba ditahan</b>, yaitu laba yang disimpan dan tidak dibayarkan sebagai dividen. Laba ditahan ${N} bertambah sebesar laba bersih Tahun 2 yaitu ${$(Y2.net)} dikurangi dividennya ${$(Y2.div)}.</p>
      ${bsTable}`,
    cam: cam('balance', { dy: 0.6, dist: 50 }), lit: 'bsequal', look: {}, scene: 'balance',
    fig: "Aset = liabilitas + ekuitas pemilik",
  },
  {
    kicker: '3.7', title: "Membaca neraca", sub: "kekayaan bersih, modal kerja, dan utang",
    body: `
      <p class="lede">Manajer dan pemilik di dalam bisnis, serta pemberi pinjaman dan investor di luarnya, membaca neraca untuk menilai kondisi keuangannya pada satu titik waktu, seperti akhir tahun atau kuartal. Membandingkannya dengan tanggal yang sama pada tahun-tahun sebelumnya menunjukkan tren.</p>
      <p>Neraca menunjukkan:</p>
      <ul>
        <li>apakah bisnis memiliki <b>kekayaan bersih positif</b> (ekuitas pemilik di atas nol): milik ${N} naik dari ${$(BS1.EQ)} menjadi ${$(BS2.EQ)};</li>
        <li>apakah bisnis memiliki cukup <b>modal kerja</b> untuk mendanai operasi sehari-hari, artinya aset lancar sama dengan atau melebihi liabilitas lancar: milik ${N} adalah ${$(BS1.CA)} − ${$(BS1.CL)} = ${$(BS1.WC)} pada akhir Tahun 1 dan ${$(BS2.WC)} pada akhir Tahun 2;</li>
        <li>apakah <b>utangnya</b> sejalan dengan bisnis serupa: liabilitasnya ${$(BS2.L)}, sekitar ${BS2.DE.toFixed(2)} dolar untuk setiap dolar ekuitas pemilik.</li>
      </ul>
      <p>Kasus ketiga pada gambar adalah studio pesaing hipotetis dengan aset lancar ${$(M.DISTRESS.CA)} melawan liabilitas lancar ${$(M.DISTRESS.CL)}: modal kerja ${$(M.DISTRESS.WC)}. Studio itu tidak dapat membayar tagihan tahun ini dari apa yang dapat ia ubah menjadi kas tahun ini.</p>
      <p>Ketika bisnis tidak dapat mencapai aset lancar yang cukup untuk mendanai operasi, pemiliknya dapat menutupnya atau menempuh <b>kebangkrutan</b>: proses hukum yang memungkinkan bisnis melikuidasi aset, menghapus atau melunasi utang, lalu tutup atau direorganisasi di bawah pengawasan hukum. (Di Amerika Serikat, Chapter 7 dari Bankruptcy Code mengatur likuidasi dan Chapter 11 mengatur reorganisasi.)</p>`,
    cam: cam('wc', { dy: 0.6, dist: 42 }), lit: 'cl', look: {}, scene: 'wc',
    fig: "Modal kerja",
  },
  {
    kicker: '3.7', title: "Kekayaan bersih pribadi", sub: "neraca untuk sebuah rumah tangga",
    body: `
      <p class="lede">Rumah tangga juga memiliki neraca. <b>Kekayaan bersih pribadi</b> menjumlahkan semua aset rumah tangga (tabungan dan investasi, properti, barang pribadi) lalu mengurangkan semua liabilitasnya. Biasanya dihitung untuk satu rumah tangga, yang dapat terdiri dari lebih dari satu orang.</p>
      ${nwTable}
      <p>Kekayaan bersih rumah tangga hipotetis ini adalah ${$(HH.A)} − ${$(HH.L)} = <b>${$(HH.NW)}</b>. Melunasi saldo kartu kredit ${$(L(M.HH_L, "saldo kartu kredit"))} dari tabungan tidak akan mengubahnya (kas dan utang turun dengan jumlah yang sama); menabung lebih banyak dari setiap gaji, atau kenaikan nilai rekening pensiun, akan mengubahnya.</p>
      <p>Kekayaan bersih penting pada dua saat tertentu:</p>
      <ul>
        <li><b>Meminjam</b>: pemberi pinjaman dapat meminta kekayaan bersih rumah tangga sebagai bagian dari pengajuan pinjaman, sebagai tanda bahwa rumah tangga itu mampu membayar kembali.</li>
        <li><b>Pensiun</b>: konsumen dan perencana keuangan memakai kekayaan bersih untuk menilai apakah seseorang telah menabung cukup untuk berhenti bekerja.</li>
      </ul>`,
    cam: cam('networth', { dy: 0.5, dist: 48 }), lit: 'nw', look: {}, scene: 'networth',
    fig: "Aset dikurangi liabilitas",
  },
  {
    kicker: '3.8', title: "Laporan arus kas", sub: "kas masuk, kas keluar, selama satu periode",
    body: `
      <p class="lede"><b>Laporan arus kas</b> menunjukkan bagaimana kas yang masuk dan keluar mengubah saldo kas bisnis selama periode pelaporan. Bisnis mengawasi kasnya dengan cermat, agar yakin dapat membayar beban berulang (gaji karyawan, sewa), melunasi pemberi pinjaman, dan menghadapi hal tak terduga.</p>
      <ul>
        <li><b>Arus kas masuk</b> menaikkan saldo: pembayaran dari pelanggan, bunga atau dividen yang diperoleh dari investasi, uang dari penjualan aset bisnis, dan modal keuangan baru, seperti pinjaman baru.</li>
        <li><b>Arus kas keluar</b> menurunkannya: pembayaran kepada karyawan dan pemasok, bunga pinjaman, pajak, pembelian aset, pelunasan utang, dan dividen.</li>
      </ul>
      ${cfTable}
      <p>Laporan biasanya mengelompokkan barisnya menjadi tiga: <b>operasi</b> (bisnis sehari-hari: ${$(CF2.operating)}), <b>investasi</b> (membeli atau menjual aset jangka panjang: ${$(CF2.investing)}) dan <b>pendanaan</b> (pinjaman, saham, dan dividen: ${$(CF2.financing)}). Arus kas bersih mengaitkan kedua neraca: ${$(M.CASH1)} + (${$(CF2.net)}) = ${$(M.CASH2)}, kas pada neraca akhir Tahun 2.</p>
      <p>Arus kas dapat positif atau negatif untuk suatu periode. Milik ${N} negatif pada Tahun 2.</p>`,
    cam: cam('cash', { dx: 0.2, dy: 0.2, dist: 46 }), lit: 'cfo', look: {}, scene: 'cash',
    fig: "Kas Tahun 2, dari awal sampai akhir",
  },
  {
    kicker: '3.8', title: "Laba bukan kas", sub: "bagaimana pemangku kepentingan memakai laporan arus kas",
    body: `
      <p class="lede">Laporan arus kas memberi tahu pemangku kepentingan apakah bisnis dapat memenuhi kewajibannya: membayar karyawan, pemasok, kreditor, dan pemegang sahamnya. Bisnis yang menguntungkan tetap dapat kehabisan kas.</p>
      <p>${N} memperoleh ${$(Y2.net)} pada Tahun 2, namun kasnya turun ${$(-CF2.net)}. Gambar menelusuri dari yang satu ke yang lain:</p>
      ${bridgeTable}
      <p>Penjualan secara kredit dihitung sebagai pendapatan sebelum kasnya tiba; tanah liat yang dibeli untuk rak memakan kas sebelum menjadi harga pokok penjualan; tungku dibayar sekaligus tetapi bukan beban operasional; dan pokok pinjaman serta dividen keluar dari rekening bank tanpa menyentuh laporan laba rugi.</p>
      <p><b>Arus kas negatif</b> dapat menandakan bahwa bisnis tidak mampu membayar beban saat ini, dan dapat berujung pada penutupan atau kebangkrutan <b>meskipun laba bersihnya positif</b>. Agar tetap beroperasi, bisnis mungkin perlu menghimpun lebih banyak dana, menagih piutang usahanya lebih cepat, atau mendapatkan syarat yang lebih baik dari pemasok dan pemberi pinjaman. ${N} dapat meminta pelanggan grosirnya membayar dalam 15 hari, bukan 30, atau meminta pemasok tanah liat memberi waktu bayar lebih lama.</p>`,
    cam: cam('bridge', { dx: 0.2, dy: 0.0, dist: 48 }), lit: 'bnet', look: {}, scene: 'bridge',
    fig: "Dari laba bersih ke perubahan kas",
  },
  {
    kicker: '3.9', title: "Etika dan pelaporan keuangan", sub: "mengapa kecurangan menggoda, dan apa yang menghentikannya",
    body: `
      <p class="lede">Praktik keuangan yang tidak etis meliputi <b>penyalahgunaan dana</b>, <b>penggelapan pajak</b>, <b>penggelapan uang (embezzlement)</b> (mencuri uang yang dipercayakan untuk dikelola), <b>suap</b>, <b>kurangnya transparansi</b>, dan <b>penipuan</b>, yang dapat mencakup pemalsuan laporan keuangan.</p>
      <p>Mengapa ada yang melakukannya? Akses ke uang kas bisnis dalam jumlah besar menggoda orang untuk menggelapkan, menyalahgunakan dana, atau memalsukan catatan demi keuntungan pribadi. Dan sebuah bisnis atau manajer keuangannya dapat mencoba memengaruhi harga sahamnya, memperoleh syarat pinjaman yang lebih baik, atau menghindari pajak dengan menggambarkan keuangannya kepada pemangku kepentingan dan pemerintah lebih baik atau lebih buruk daripada kenyataannya. Pada gambar, penjualan fiktif senilai ${$(M.FAKE)} akan mengangkat laba bersih yang dilaporkan ${N} dari ${$(Y2.net)} menjadi ${$(M.COOKED.net)} (hipotetis), sampai audit menemukan pelanggan yang tidak ada.</p>
      <p>Apa yang mendorong kejujuran:</p>
      <ul>
        <li><b>Hukum.</b> Penyalahgunaan dana, penggelapan pajak, penggelapan uang, suap, dan penipuan adalah tindakan ilegal di sebagian besar negara, meskipun hukum dan hukumannya berbeda-beda. Menurut hukum AS, perusahaan terbuka wajib <b>diaudit catatan keuangannya setiap tahun oleh kantor akuntan independen</b>. Peraturan pasar keuangan bertujuan memberi investor informasi yang akurat dan melindungi mereka dari penipuan. Setelah penipuan di Enron (bangkrut pada 2001) dan WorldCom (2002), Kongres mengesahkan Sarbanes-Oxley Act of 2002, yang mewajibkan para eksekutif puncak mengesahkan laporan keuangan perusahaan mereka.</li>
        <li><b>Kode etik profesi.</b> Organisasi akuntan dan manajer keuangan memiliki kode etik yang menekankan kejujuran, integritas, transparansi, objektivitas, dan kerahasiaan.</li>
        <li><b>Pengendalian internal.</b> Bisnis menetapkan kode perilaku, kewajiban audit, dan aturan penanganan kas, seperti meminta dua orang menghitung kas dan memisahkan orang yang mencatat pembayaran dari orang yang melakukannya.</li>
      </ul>`,
    cam: cam('ethics', { dx: 1.2, dy: 0.2, dist: 60 }), lit: 'controls', look: {}, scene: 'ethics',
    fig: "Laba sebenarnya dan laba yang dilaporkan",
  },
];

export const PLATES = {
  is: { text: "Laporan laba rugi: pendapatan dikurangi biaya selama satu periode, sampai laba bersih.", facts: () => [["pendapatan, Tahun 2", $(Y2.rev)], ["laba bersih", $(Y2.net)], ["margin laba bersih", pc(Y2.npm)]] },
  bs: { text: "Neraca: potret aset, liabilitas, dan ekuitas pemilik pada satu tanggal.", facts: () => [['assets', $(BS2.A)], ['liabilities', $(BS2.L)], ["ekuitas pemilik", $(BS2.EQ)]] },
  cfs: { text: "Laporan arus kas: kas masuk dan keluar selama satu periode, dari saldo awal ke saldo akhir.", facts: () => [["awal Tahun 2", $(M.CASH1)], ["arus kas bersih", $(CF2.net)], ["akhir Tahun 2", $(M.CASH2)]] },
  ledgerbase: { text: "Pembukuan: setiap transaksi dicatat sehingga kedua sisi persamaan berubah bersamaan.", facts: () => [["transaksi yang ditampilkan", `${M.TXNS.length}`]] },
  assets: { text: "Aset: segala sesuatu yang bernilai yang dimiliki bisnis, di sini mula-mula sebagian besar kas, lalu tungku, merek dagang, dan tanah liat.", facts: s => [["aset sekarang", $(M.LEDGER[M.txNow(M.clk(s)).k][0])]] },
  liabilities: { text: "Liabilitas: apa yang diutang bisnis, di sini pinjaman dan tagihan pemasok.", facts: s => [["liabilitas sekarang", $(M.LEDGER[M.txNow(M.clk(s)).k][1])]] },
  equity: { text: "Ekuitas pemilik: nilai bisnis bagi para pemiliknya, bertambah karena penjualan saham dan laba.", facts: s => [["ekuitas sekarang", $(M.LEDGER[M.txNow(M.clk(s)).k][2])]] },
  equals: { text: "Aset = liabilitas + ekuitas pemilik, setelah setiap transaksi.", facts: s => { const [A, L2, E] = M.LEDGER[M.txNow(M.clk(s)).k]; return [['assets', $(A)], ["liabilitas + ekuitas", `${$(L2)} + ${$(E)}`]]; } },
  records: { text: "Transaksi keuangan: membeli sumber daya, pembayaran pelanggan, laba yang dibayarkan kepada pemilik, menabung, dan meminjam.", facts: () => [] },
  acct: { text: "Departemen akuntansi mengidentifikasi dan mencatat setiap transaksi dalam satu periode serta menyiapkan laporan keuangan.", facts: () => [['serves', "manajer (akuntan manajemen) dan pihak luar (akuntan keuangan)"]] },
  statements: { text: "Laporan keuangan: laporan laba rugi, neraca, dan laporan arus kas.", facts: () => [["perusahaan publik melaporkan", "setiap kuartal atau setiap tahun (GAAP)"]] },
  finance: { text: "Departemen keuangan menganalisis data para akuntan dan merekomendasikan strategi untuk mempertahankan atau meningkatkan kinerja.", facts: () => [] },
  internal: { text: "Pemangku kepentingan internal, yaitu manajer dan pemilik, memakai akuntansi manajemen untuk merencanakan dan memutuskan.", facts: () => [] },
  external: { text: "Pemangku kepentingan eksternal, yaitu pemegang saham, investor, dan pemberi pinjaman, mengandalkan akuntansi keuangan.", facts: () => [] },
  startbase: { text: `Biaya awal usaha ${N}, sebelum mug pertama terjual.`, facts: () => [['one-time', $(M.ONE_TIME)], ["beban awal", $(M.INITIAL)], ['total', $(M.STARTUP_TOTAL)]] },
  onetime: { text: "Pengeluaran satu kali: biaya hukum, biaya pendirian badan usaha dan perizinan, serta peralatan.", facts: () => M.STARTUP.filter(s => s.kind === 'one').map(s => [s.what, $(s.v)]) },
  initial: { text: "Beban awal, yang menjadi berkelanjutan setelah bisnis beroperasi.", facts: () => M.STARTUP.filter(s => s.kind === 'init').map(s => [s.what, $(s.v)]) },
  fc: { text: "Biaya tetap tidak berubah menurut output: sewa bengkel kerja (langsung) dan beban operasional (tidak langsung).", facts: () => [["sewa bengkel kerja", $(M.RENT)], ["beban operasional", $(M.OPEX)], ["biaya tetap sebulan", $(M.FIXED)]] },
  tc: { text: `Biaya total = biaya tetap + biaya variabel per mug × jumlah mug.`, facts: s => { const q = Math.round(M.qAt(M.clk(s))); return [['mugs', `${q}`], ["biaya total", $(M.tc(q))]]; } },
  vc: { text: "Biaya bulan ini, dibagi menjadi bagian tetap dan bagian variabel, yang bertambah dengan setiap mug.", facts: s => { const q = Math.round(M.qAt(M.clk(s))); return [['fixed', $(M.FIXED)], ['variable', `${q} × ${$(M.VC)} = ${$(q * M.VC)}`]]; } },
  tr: { text: "Pendapatan = harga × mug terjual.", facts: s => { const q = Math.round(M.qAt(M.clk(s))); return [['mugs', `${q}`], ['revenue', $(M.tr(q))]]; } },
  tc2: { text: "Biaya total: biaya tetap ditambah biaya variabel.", facts: s => { const q = Math.round(M.qAt(M.clk(s))); return [["biaya total", $(M.tc(q))]]; } },
  be: { text: "Titik impas: kuantitas ketika pendapatan tepat menutup semua biaya periode itu.", facts: () => [["biaya tetap ÷ (harga − biaya variabel)", `${$(M.FIXED)} ÷ ${$(M.CM)}`], ['break-even', `${M.BE} mug sebulan`]] },
  gap: { text: "Laba (biru) atau rugi (merah): pendapatan dikurangi biaya total pada output ini.", facts: s => { const q = Math.round(M.qAt(M.clk(s))); return [['mugs', `${q}`], [q < M.BE ? 'loss' : 'profit', $(Math.abs(M.tr(q) - M.tc(q)))]]; } },
  capbase: { text: "Modal keuangan: kas yang dihimpun bisnis untuk memulai dan menjalankan usaha sampai mencapai titik impas.", facts: () => [['needed', $(M.NEED)], ['raised', $(M.RAISED)]] },
  need: { text: "Apa yang dibutuhkan untuk memulai: biaya awal usaha ditambah cadangan kas untuk menutup biaya operasional sampai penjualan melewati titik impas.", facts: () => [["biaya awal usaha", $(M.STARTUP_TOTAL)], ["cadangan kas", $(M.RESERVE)]] },
  owner: { text: "Bootstrapping: tabungan pendiri sendiri, disetor untuk saham.", facts: () => [['savings', $(M.OWNER)], ['ownership', pc(1 - M.STAKE, 0)]] },
  investor: { text: "Pendanaan ekuitas: investor menjadi pemilik sebagian, berbagi laba masa depan dan sebagian kendali.", facts: () => [['paid', $(M.INVESTOR)], ['shares', pc(M.STAKE, 0)]] },
  loan: { text: "Pinjaman dari keluarga: dilunasi beserta bunga, yang merupakan beban bisnis.", facts: () => [['principal', $(M.LOAN)], ['interest', `${pc(M.RATE, 0)} per tahun`], ['repaid', `${$(M.REPAY)} per tahun`]] },
  price: { text: "Harga sebuah saham sepanjang tahun ia dipegang (hipotetis). Harga bergerak mengikuti kinerja, permintaan investor, dan kekuatan PESTEL.", facts: s => { const m = M.monthAt(M.clk(s)); return [['month', m.toFixed(1)], ['price', $2(M.priceAt(m))]]; } },
  rets: { text: "Tingkat pengembalian tahunan = (penghasilan + keuntungan modal) ÷ harga yang dibayar.", facts: () => [['share', `(${$2(S.div)} + ${$2(S.gain)}) ÷ ${$2(S.buy)} = ${pc(S.ret)}`], ['bond', `(${$(Bd.int)} + ${$(Bd.gain)}) ÷ ${$(Bd.buy)} = ${pc(Bd.ret)}`], ["saham yang turun", pc(M.SHARE_LOSS.ret)]] },
  plan: { text: "Rencana bisnis: proposisi nilai, riset pasar, strategi pemasaran, proyeksi keuangan, dan tim di baliknya.", facts: () => [] },
  stake: { text: "Kepemilikan setelah investasi. Harga investor menyiratkan penilaian untuk seluruh studio.", facts: () => [['founder', pc(1 - M.STAKE, 0)], ['investor', pc(M.STAKE, 0)], ['valuation', `${$(M.INVESTOR)} ÷ ${pc(M.STAKE, 0)} = ${$(M.POST)}`]] },
  isbars: { text: "Apa yang tersisa pada setiap tahap: pendapatan, laba kotor, laba operasional.", facts: () => [["laba kotor, Tahun 2", $(Y2.gp)], ["laba operasional, Tahun 2", $(Y2.op)]] },
  isded: { text: "Apa yang diambil setiap biaya: harga pokok penjualan, beban operasional, bunga, pajak.", facts: () => [["HPP, Tahun 2", $(Y2.cogs)], ["beban operasional", $(Y2.opexT)], ['interest', $(Y2.interest)], ['taxes', $(Y2.tax)]] },
  net: { text: "Laba bersih, hasil akhir: pendapatan sebelum pajak dikurangi pajak.", facts: () => [["Tahun 1", $(Y1.net)], ["Tahun 2", $(Y2.net)]] },
  my1: { text: "Margin Tahun 1.", facts: () => [['gross', pc(Y1.gpm)], ['operating', pc(Y1.opm)], ['net', pc(Y1.npm)]] },
  my2: { text: "Margin Tahun 2: semuanya lebih tinggi.", facts: () => [['gross', pc(Y2.gpm)], ['operating', pc(Y2.opm)], ['net', pc(Y2.npm)]] },
  actual: { text: "Tahun 2 sebagaimana terjadi.", facts: () => [['revenue', $(Y2.rev)], ["laba bersih", $(Y2.net)]] },
  proj: { text: "Proyeksi Tahun 3: perkiraan dari rencana harga, riset pasar, dan biaya yang direncanakan.", facts: () => [['revenue', $(Y3.rev)], ["laba bersih", $(Y3.net)], ["margin laba bersih", pc(Y3.npm)]] },
  bsbase: { text: `Neraca ${N} pada akhir Tahun 1 dan Tahun 2.`, facts: () => [["total aset", `${$(BS1.A)} → ${$(BS2.A)}`]] },
  bsa: { text: "Aset menurut likuiditas: lancar (kas, piutang, persediaan), jangka panjang (peralatan), tak berwujud (merek dagang).", facts: () => [['current', $(BS2.CA)], ['long-term', $(BS2.LA)], ['intangible', $(BS2.IA)]] },
  bsl: { text: "Liabilitas menurut tanggal jatuh tempo: lancar (dalam setahun) dan jangka panjang.", facts: () => [['current', $(BS2.CL)], ['long-term', $(BS2.LL)]] },
  bse: { text: "Ekuitas pemilik: saham ditambah laba ditahan.", facts: () => [['stock', $(L(BS2.eq, "saham (saham pemilik)"))], ["laba ditahan", $(M.RE2)]] },
  bsequal: { text: "Persamaan neraca berlaku pada setiap tanggal.", facts: () => [["akhir Tahun 1", `${$(BS1.A)} = ${$(BS1.L)} + ${$(BS1.EQ)}`], ["akhir Tahun 2", `${$(BS2.A)} = ${$(BS2.L)} + ${$(BS2.EQ)}`]] },
  wcbase: { text: "Modal kerja = aset lancar − liabilitas lancar.", facts: () => M.WC_CASES.map(([n, a, b]) => [n, $(a - b)]) },
  ca: { text: "Aset lancar: kas dan apa yang berubah menjadi kas dalam setahun.", facts: () => M.WC_CASES.map(([n, a]) => [n, $(a)]) },
  cl: { text: "Liabilitas lancar: apa yang harus dibayar dalam setahun.", facts: () => M.WC_CASES.map(([n, , b]) => [n, $(b)]) },
  hhbase: { text: "Laporan kekayaan bersih sebuah rumah tangga hipotetis.", facts: () => [["kekayaan bersih", $(HH.NW)]] },
  hha: { text: "Aset rumah tangga: tabungan dan investasi, properti, barang pribadi.", facts: () => M.HH_A.map(([n, v]) => [n, $(v)]) },
  hhl: { text: "Liabilitas rumah tangga.", facts: () => M.HH_L.map(([n, v]) => [n, $(v)]) },
  nw: { text: "Kekayaan bersih = total aset − total liabilitas.", facts: () => [['assets', $(HH.A)], ['liabilities', $(HH.L)], ["kekayaan bersih", $(HH.NW)]] },
  cashbal: { text: "Saldo kas pada awal dan akhir Tahun 2: angka yang sama dengan kedua neraca.", facts: () => [['start', $(M.CASH1)], ['end', $(M.CASH2)]] },
  cfo: { text: "Arus kas operasi: kas dari pelanggan dikurangi kas yang dibayar untuk menjalankan bisnis.", facts: () => [['customers', $(CF2.customers)], ["pemasok dan karyawan", $(-CF2.supEmp)], ["bunga dan pajak", $(-CF2.interest - CF2.tax)], ['operating', $(CF2.operating)]] },
  cfi: { text: "Arus kas investasi: membeli atau menjual aset jangka panjang.", facts: () => [["tungku kedua", $(CF2.investing)]] },
  cff: { text: "Arus kas pendanaan: pinjaman, saham, dan dividen.", facts: () => [["pokok pinjaman", $(-M.REPAY)], ['dividend', $(-Y2.div)]] },
  bni: { text: "Laba bersih dari laporan laba rugi: tempat jembatan dimulai.", facts: () => [["laba bersih", $(Y2.net)]] },
  badj: { text: "Laba yang terikat dalam modal kerja: penjualan kredit yang belum tertagih, persediaan yang belum terjual, dikurangi tagihan yang belum dibayar.", facts: () => M.BRIDGE.slice(1, 4).map(([n, v]) => [n, $(v)]) },
  bother: { text: "Kas yang keluar tanpa melewati laporan laba rugi.", facts: () => M.BRIDGE.slice(4).map(([n, v]) => [n, $(v)]) },
  bnet: { text: "Perubahan kas: negatif pada tahun yang menguntungkan.", facts: () => [["arus kas operasi", $(CF2.operating)], ["arus kas bersih", $(CF2.net)]] },
  truth: { text: "Laba bersih sebenarnya, dari penjualan nyata.", facts: () => [["laba bersih", $(Y2.net)], ["margin laba bersih", pc(Y2.npm)]] },
  cooked: { text: "Laba bersih yang dilaporkan dengan penjualan fiktif: penipuan dengan memalsukan laporan (hipotetis).", facts: s => [["penjualan fiktif", $(M.FAKE * M.fakeAt(M.clk(s)))], ["laba bersih sebagaimana dilaporkan", $(Y2.net + (M.COOKED.net - Y2.net) * M.fakeAt(M.clk(s)))]] },
  controls: { text: "Pengendalian internal dan pemeriksaan dari luar yang menjaga pembukuan tetap jujur.", facts: () => M.CONTROLS.map((c, i) => [`${i + 1}`, c]) },
};
