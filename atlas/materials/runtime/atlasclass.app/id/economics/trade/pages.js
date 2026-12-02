// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js; Home and all its numbers are hypothetical.
import * as M from './model.js';
import { ST, NOW } from './world.js';

const f = (x, n = 2) => (x < -1e-12 ? '−' : '') + Math.abs(x).toFixed(n);
const sg = v => (v > 0 ? '+' : v < 0 ? '−' : '') + Math.abs(Math.round(v));
const b = v => `$${Math.abs(v)} miliar`;
const pc = (x, n = 0) => `${(100 * Math.abs(x)).toFixed(n)}%`;
const V = M.BOPV, E0 = M.E0, ED = M.ED, ES = M.ES;
const eu = e => `€${e.toFixed(2)}`, us = v => `$${v.toFixed(2)}`;
// the ledger as a table
const bopTable = `<table class="data"><tr><th>Home, satu tahun (miliar dolar)</th><th>kredit +</th><th>debit −</th></tr>
  ${M.BOP.map(e => `<tr><td>${e.name}</td><td>${e.v > 0 ? e.v : ''}</td><td>${e.v < 0 ? -e.v : ''}</td></tr>`).join('')}
  <tr><th>transaksi berjalan (CA)</th><td colspan="2">${sg(M.CA)}</td></tr><tr><th>transaksi modal dan finansial (CFA)</th><td colspan="2">${sg(M.CFA)}</td></tr></table>`;
const Qs1 = M.Qs(M.DISEQ.hi), Qd1 = M.Qd(M.DISEQ.hi), Qs2 = M.Qs(M.DISEQ.lo), Qd2 = M.Qd(M.DISEQ.lo);
const xa = M.exportsAt, ma = M.importsAt, nx = M.nxAt;
const AD_DOWN = M.adEq(M.MULT * nx(ED.e));

export const PAGES = [
  {
    kicker: "Bab 6", title: "Ekonomi terbuka: perdagangan dan keuangan internasional", sub: "neraca pembayaran, nilai tukar, dan arus modal",
    body: `
      <p class="lede">Tidak ada ekonomi yang tertutup. Ekonomi menjual ke seluruh dunia, membeli darinya, meminjam darinya, dan meminjamkan kepadanya, dan setiap pembayaran itu berpindah dari satu mata uang ke mata uang lain.</p>
      <p>Gambar ini adalah catatan satu tahun pembayaran tersebut untuk <b>Home</b>, sebuah ekonomi hipotetis yang mata uangnya dolar. Uang yang mengalir masuk adalah kredit, di sisi kanan; uang yang mengalir keluar adalah debit, di sisi kiri. Home membelanjakan lebih banyak di luar negeri untuk barang, jasa, dan transfer daripada yang diperolehnya di sana: defisit transaksi berjalan sebesar ${b(M.CA)}, merah. Selisih itu dibayar dengan menjual aset kepada pihak asing: surplus transaksi modal dan finansial sebesar ${b(M.CFA)}, biru. Keduanya berjumlah nol, setiap tahun, untuk setiap negara.</p>
      <p>Bab ini mengikuti aliran uang: <b>neraca pembayaran</b> (6.1), <b>nilai tukar</b> yang menyatakan harga satu mata uang dalam mata uang lain (6.2), pasar yang menentukannya (6.3), hal-hal yang menggerakkan pasar itu (6.4), dampak mata uang yang lebih mahal atau lebih murah terhadap ekspor neto dan permintaan agregat (6.5), serta bagaimana perubahan suku bunga riil mengirim modal finansial melintasi perbatasan dan menggerakkan seluruh rantai itu (6.6).</p>
      <p>Unit ini menyumbang 10–13% dari ujian AP Macroeconomics. Grafiknya, pasar valuta asing, harus bisa kamu gambar.</p>`,
    cam: { target: [ST.bop + 0.4, 0, 0], az: -8, el: 6, dist: 46 }, lit: 'cabar', look: {}, scene: 'bop',
    fig: "Setiap pembayaran, masuk dan keluar",
  },
  {
    kicker: '6.1', title: "Transaksi berjalan", sub: "perdagangan, pendapatan, dan transfer",
    body: `
      <p class="lede"><b>Neraca pembayaran</b> (BOP) mencatat semua transaksi suatu negara dengan seluruh dunia selama satu periode, biasanya satu tahun. Neraca ini punya dua bagian: transaksi berjalan dan transaksi modal dan finansial.</p>
      <p>Setiap transaksi yang memasukkan uang ke negara adalah <b>kredit</b> (+); setiap transaksi yang mengirim uang keluar adalah <b>debit</b> (−).</p>
      <p><b>Transaksi berjalan</b> (CA) mencatat tiga hal:</p>
      <ul>
        <li><b>Ekspor neto</b> barang dan jasa, yaitu <b>neraca perdagangan</b>: ekspor (kredit) dikurangi impor (debit). Home: ${V.x} − ${-V.m} = ${sg(M.NX0)}, defisit perdagangan.</li>
        <li><b>Pendapatan neto dari luar negeri</b>: bunga, dividen, dan upah yang diperoleh penduduk Home di luar negeri, dikurangi yang diperoleh pihak asing di Home. Home: ${sg(V.inc)}.</li>
        <li><b>Transfer sepihak neto</b>: pembayaran satu arah tanpa ada yang dibeli, seperti uang kiriman pekerja untuk keluarga di luar negeri, hadiah, dan bantuan luar negeri. Home: ${sg(V.tr)}.</li>
      </ul>
      <p>Jadi transaksi berjalan Home adalah ${sg(M.NX0)} ${V.inc >= 0 ? '+' : '−'} ${Math.abs(V.inc)} ${V.tr >= 0 ? '+' : '−'} ${Math.abs(V.tr)} = <b>${sg(M.CA)}</b>, sebuah defisit. Neraca perdagangan hanyalah sebagian dari transaksi berjalan, dan keduanya bisa surplus atau defisit.</p>
      <p>Klasifikasikan menurut arah uang. Toko di Prancis membeli jeans Home: kredit CA (ekspor). Keluarga Home membeli mobil Jerman: debit CA (impor). Seorang pekerja Home mengirim uang kepada orang tuanya di Meksiko: debit CA (transfer).</p>`,
    cam: { target: [ST.bop - 0.2, 1.6, 0], az: -8, el: 6, dist: 38 }, lit: 'caentries', look: {}, scene: 'bop',
    fig: "Perdagangan, pendapatan, transfer",
  },
  {
    kicker: '6.1', title: "Transaksi modal dan finansial", sub: "aset yang dibeli dan dijual melintasi perbatasan",
    body: `
      <p class="lede"><b>Transaksi modal dan finansial</b> (CFA) mencatat transfer modal finansial serta pembelian dan penjualan aset antarnegara.</p>
      <p>Asetnya berupa saham, obligasi, simpanan bank, properti, dan seluruh bisnis (perusahaan asing yang membangun pabrik adalah <b>investasi langsung asing</b>). Tidak ada barang yang melintasi perbatasan, tetapi uang melintas, jadi aturannya sama:</p>
      <ul>
        <li>Orang asing membeli aset Home: uang mengalir masuk, sebuah <b>kredit</b>, yaitu <b>arus masuk modal finansial</b>. Bank Jepang yang membeli obligasi pemerintah Home adalah contohnya.</li>
        <li>Penduduk Home membeli aset asing: uang mengalir keluar, sebuah <b>debit</b>, yaitu <b>arus keluar modal finansial</b>. Perusahaan Home yang membeli pabrik di Meksiko adalah contohnya.</li>
      </ul>
      <p>Home menjual aset senilai ${b(V.in)} kepada pihak asing dan membeli aset asing senilai ${b(V.out)}: CFA-nya ${V.in} − ${-V.out} = <b>${sg(M.CFA)}</b>, sebuah surplus, yaitu arus masuk modal neto. Defisit CFA berarti arus keluar neto.</p>
      <p>Bedakan aset dari penghasilannya. Membeli obligasi asing adalah debit CFA; bunga yang dibayarkannya setiap tahun sesudahnya adalah kredit CA (pendapatan dari luar negeri).</p>
      <p>Pembelian dan penjualan valuta asing oleh bank sentral (cadangan devisa) juga merupakan transaksi aset: Biro Analisis Ekonomi AS (BEA) mencatatnya dalam akun finansial, dan dalam kursus AP, yang neraca pembayarannya hanya punya CA dan CFA, transaksi itu masuk ke CFA. BEA melaporkan akun modal yang kecil secara terpisah dan akun finansial; kursus AP menggabungkannya menjadi satu.</p>`,
    cam: { target: [ST.bop - 0.2, -1.6, 0], az: -8, el: 6, dist: 38 }, lit: 'cfaentries', look: {}, scene: 'bop',
    fig: "Aset dijual, aset dibeli",
  },
  {
    kicker: '6.1', title: "Mengapa neraca-neraca itu seimbang", sub: "CA + CFA = 0",
    body: `
      <p class="lede">Jumlah semua kredit sama dengan jumlah semua debit. Defisit transaksi berjalan selalu diimbangi surplus transaksi modal dan finansial dengan besar yang sama, dan sebaliknya.</p>
      ${bopTable}
      <p>Total kredit Home adalah ${M.CREDITS} dan total debitnya ${M.DEBITS}: CA + CFA = ${sg(M.CA)} + ${M.CFA} = 0. Pada gambar, total berjalan yang dibawa turun baris demi baris berakhir di tempat ia mulai, yaitu nol.</p>
      <p>Mengapa harus begitu: Home membayar ${b(V.m)} untuk impor. Pihak asing yang menerima dolar itu harus melakukan sesuatu dengannya. Mereka membeli ekspor Home (kredit CA), atau aset Home (kredit CFA). Dolar yang dibelanjakan untuk aset Home adalah dolar yang tidak dibelanjakan untuk barangnya, jadi makin banyak Home meminjam dan menjual aset ke luar negeri, makin banyak ia bisa mengimpor melebihi ekspornya.</p>
      <p>Cara menghitung: CA = ekspor neto + pendapatan neto dari luar negeri + transfer neto. Karena CA + CFA = 0, jika soal memberikan CA, maka CFA adalah negatifnya. Data yang terukur tidak pernah persis berjumlah nol: BEA melaporkan diskrepansi statistik untuk yang terlewat.</p>
      <p>Kasus nyata: Amerika Serikat mengalami defisit transaksi berjalan setiap tahun sejak ${M.US.lastSurplus + 1}; pada 2024 besarnya sekitar $${(M.US.deficit2024 / 1000).toFixed(1)} triliun (BEA). Defisit itu diimbangi arus masuk finansial neto: pihak asing membeli aset AS, seperti obligasi Treasury dan saham, secara neto.</p>`,
    cam: { target: [ST.bop + 0.4, -0.2, 0], az: -5, el: 5, dist: 45 }, lit: 'sum', look: {}, scene: 'bop',
    fig: "Kembali ke nol",
  },
  {
    kicker: '6.2', title: "Nilai tukar", sub: "harga satu mata uang dalam mata uang lain",
    body: `
      <p class="lede">Di pasar valuta asing, satu mata uang ditukar dengan mata uang lain. Harga satu mata uang dalam mata uang lainnya adalah <b>nilai tukar</b>.</p>
      <p>Jika satu dolar ditukar dengan ${eu(M.EX.e1)}, nilai tukarnya adalah ${M.EX.e1.toFixed(2)} <b>euro per dolar</b>: harga satu dolar, dalam euro. Nilai tukar yang sama dibalik adalah harga satu euro dalam dolar: 1 ÷ ${M.EX.e1.toFixed(2)} = ${us(1 / M.EX.e1)} per euro. Perhatikan satuannya: mata uang setelah <i>per</i> adalah yang dihargai.</p>
      <p>Mata uang <b>mengalami apresiasi</b> ketika nilainya naik terhadap mata uang lain: ia dapat membeli lebih banyak. Mata uang <b>mengalami depresiasi</b> ketika ia dapat membeli lebih sedikit.</p>
      <p>Gambar mengikuti satu tahun hipotetis. Di atas, harga satu dolar naik dari ${eu(M.eAtMonth(0))} ke ${eu(M.eAtMonth(6))} lalu turun kembali: selama naik, dolar mengalami apresiasi. Di bawah, harga satu euro dalam dolar bergerak berlawanan: selama dolar terapresiasi, euro terdepresiasi. Satu mata uang tidak bisa terapresiasi terhadap mata uang lain tanpa mata uang lainnya terdepresiasi terhadapnya.</p>
      <p>Jika kedua mata uang mengambang, seperti dolar dan euro, harga-harga ini ditentukan oleh permintaan dan penawaran di pasar valuta asing (6.3), dan berubah dari menit ke menit.</p>`,
    cam: { target: [ST.rate - 0.6, -0.2, 0], az: -4, el: 4, dist: 38 }, lit: 'eur', look: {}, scene: 'rate',
    fig: "Dolar dalam euro, euro dalam dolar",
  },
  {
    kicker: '6.2', title: "Menghitung dengan nilai tukar", sub: "harga lintas perbatasan, dan seberapa jauh mata uang bergerak",
    body: `
      <p class="lede">Untuk menentukan harga suatu barang dalam mata uang lain, kalikan atau bagi dengan nilai tukar, sesuai dengan satuannya.</p>
      <p>Celana jins Home berharga $${M.TAGS.usGood}. Bagi orang Eropa, pada kurs ${eu(M.EX.e1)} per dolar, harganya $${M.TAGS.usGood} × ${M.EX.e1.toFixed(2)} €/$ = ${eu(M.inEuros(M.TAGS.usGood, M.EX.e1))}. Jika dolar terapresiasi menjadi ${eu(M.EX.e2)}, celana jins yang sama berharga ${eu(M.inEuros(M.TAGS.usGood, M.EX.e2))}.</p>
      <p>Sepotong keju Eropa berharga €${M.TAGS.euGood}. Bagi pembeli Home, pada kurs ${eu(M.EX.e1)} per dolar, harganya €${M.TAGS.euGood} ÷ ${M.EX.e1.toFixed(2)} €/$ = ${us(M.inDollars(M.TAGS.euGood, M.EX.e1))}; setelah dolar terapresiasi, ${us(M.inDollars(M.TAGS.euGood, M.EX.e2))}.</p>
      <p>Jadi dolar yang terapresiasi membuat barang Home lebih mahal di luar negeri dan barang asing lebih murah di Home: label merah naik sementara label biru turun. Itulah seluruh isi 6.5 dalam satu kalimat.</p>
      <p><b>Seberapa besar perubahannya?</b> Dolar bergerak dari ${eu(M.EX.e1)} ke ${eu(M.EX.e2)}: dolar terapresiasi sebesar (${M.EX.e2.toFixed(2)} − ${M.EX.e1.toFixed(2)}) ÷ ${M.EX.e1.toFixed(2)} = ${pc(M.pctChange(M.EX.e1, M.EX.e2))}. Euro bergerak dari ${us(1 / M.EX.e1)} ke ${us(1 / M.EX.e2)}: euro terdepresiasi sebesar ${pc(M.pctChange(1 / M.EX.e1, 1 / M.EX.e2))}. Kedua persentase itu berbeda, karena masing-masing dihitung dari harga awalnya sendiri.</p>`,
    cam: { target: [ST.rate + 0.8, -0.6, 0], az: 6, el: 5, dist: 40 }, lit: 'tags', look: {}, scene: 'rate',
    fig: "Dua label harga",
  },
  {
    kicker: '6.3', title: "Pasar valuta asing", sub: "permintaan dan penawaran suatu mata uang",
    body: `
      <p class="lede"><b>Pasar valuta asing</b> adalah tempat mata uang diperdagangkan. Gambarlah grafik pasar satu mata uang seperti pasar lainnya, dengan harganya, dalam mata uang lain, pada sumbu vertikal.</p>
      <p>Pasar dolar: sumbu vertikal adalah harga satu dolar, <b>euro per dolar</b>; sumbu horizontal adalah <b>kuantitas dolar</b>.</p>
      <ul>
        <li><b>Permintaan dolar</b> muncul dari permintaan terhadap barang, jasa, dan aset keuangan Home. Orang Eropa yang membeli celana jins atau obligasi Home harus membeli dolar terlebih dahulu. Kurvanya miring ke bawah: semakin murah dolar, semakin murah barang dan aset Home bagi orang Eropa, dan semakin banyak dolar yang mereka inginkan.</li>
        <li><b>Penawaran dolar</b> muncul dari penduduk Home yang melakukan pembayaran dalam mata uang lain. Untuk membeli keju atau obligasi Eropa, pembeli Home menjual dolar untuk mendapatkan euro. Kurvanya miring ke atas: semakin mahal dolar, semakin murah barang Eropa bagi Home, dan semakin banyak dolar yang ditawarkan.</li>
      </ul>
      <p>Bagi Home, keduanya berpotongan pada <i>e</i>* = ${eu(E0.e)} per dolar, dengan ${b(E0.q)} diperdagangkan.</p>
      <p>Pada ujian, beri label pada semuanya: kedua sumbu (sebutkan kedua mata uang), <i>D</i><sub>$</sub> dan <i>S</i><sub>$</sub>, serta kurs dan kuantitas keseimbangan, <i>e</i><sub>1</sub> dan <i>Q</i><sub>1</sub>. Contoh dari College Board sendiri menggambar pasar euro: dolar per euro terhadap kuantitas euro.</p>`,
    cam: { target: [ST.fx, 0, 0], az: -4, el: 4, dist: 31 }, lit: 'dd', look: {}, scene: 'fx',
    fig: "Pasar dolar",
  },
  {
    kicker: '6.3', title: "Keseimbangan di pasar valuta asing", sub: "surplus dan kekurangan suatu mata uang",
    body: `
      <p class="lede">Pada <b>kurs keseimbangan</b>, kuantitas mata uang yang diminta sama dengan kuantitas yang ditawarkan. Pada kurs lain terdapat surplus atau kekurangan, dan kurs bergerak sampai hal itu hilang.</p>
      <p>Misalkan dolar diperdagangkan pada ${eu(M.DISEQ.hi)}. Penduduk Home akan menawarkan ${b(Qs1)} untuk ditukar dengan euro, tetapi orang Eropa hanya menginginkan ${b(Qd1)}: <b>surplus</b> sebesar ${b(Qs1 - Qd1)}, yaitu selisih berwarna merah. Penjual dolar menerima lebih sedikit euro untuk setiap dolar, dan kurs turun ke ${eu(E0.e)}.</p>
      <p>Pada ${eu(M.DISEQ.lo)}, orang Eropa menginginkan ${b(Qd2)} tetapi hanya ${b(Qs2)} yang ditawarkan: <b>kekurangan</b> sebesar ${b(Qd2 - Qs2)}. Pembeli menawar dolar lebih tinggi, kembali ke ${eu(E0.e)}.</p>
      <p>Ini adalah nilai tukar <b>fleksibel</b> (mengambang): kekuatan pasar mendorongnya menuju keseimbangan, seperti di pasar mana pun. Pemerintah yang ingin mempertahankan mata uangnya pada kurs lain harus membeli atau menjual mata uang itu sendiri untuk menutup selisihnya, dengan menggunakan cadangannya.</p>`,
    cam: { target: [ST.fx + 0.6, 0, 0], az: 3, el: 4, dist: 31 }, lit: 'gap', look: {}, scene: 'fx',
    fig: "Terlalu mahal, terlalu murah",
  },
  {
    kicker: '6.4', title: "Perubahan permintaan suatu mata uang", sub: "dan cerminannya di pasar mata uang lain",
    body: `
      <p class="lede">Apa pun yang mengubah seberapa banyak barang, jasa, atau aset suatu negara yang diinginkan orang asing akan menggeser permintaan terhadap mata uangnya, dan mengubah kurs keseimbangan.</p>
      <p>Permintaan dolar <b>meningkat</b> (bergeser ke kanan) ketika:</p>
      <ul>
        <li><b>selera</b> orang Eropa beralih ke barang Home;</li>
        <li><b>pendapatan</b> Eropa naik, sehingga orang Eropa membeli lebih banyak impor, termasuk barang Home;</li>
        <li><b>tingkat harga</b> Home naik lebih lambat daripada Eropa, sehingga barang Home menjadi relatif lebih murah;</li>
        <li><b>suku bunga riil</b> Home naik relatif terhadap Eropa, sehingga obligasi Home membayar relatif lebih banyak (6.6);</li>
        <li>pedagang <b>memperkirakan</b> dolar akan terapresiasi, dan membelinya sekarang.</li>
      </ul>
      <p>Pada gambar, permintaan dolar naik sebesar ${b(M.FX.shift)} pada setiap kurs. Dolar <b>terapresiasi</b> dari ${eu(E0.e)} menjadi ${eu(ED.e)}, dan kuantitas yang diperdagangkan naik dari ${b(E0.q)} menjadi ${b(ED.q)}.</p>
      <p>Pasar euro di bawah ini menceritakan hal yang sama dari sisi lain. Untuk membeli dolar, orang Eropa menjual euro: <b>penawaran euro</b> meningkat, dan euro <b>terdepresiasi</b>, dari ${us(1 / E0.e)} menjadi ${us(1 / ED.e)}. Ketika soal menanyakan kedua pasar, gambarlah keduanya: peningkatan permintaan satu mata uang berarti peningkatan penawaran mata uang lainnya.</p>`,
    cam: { target: [ST.shift - 0.2, -0.2, 0], az: -4, el: 4, dist: 41 }, lit: 'dmove', look: { supply: 0 }, scene: 'shift',
    fig: "Permintaan dolar bertambah",
  },
  {
    kicker: '6.4', title: "Perubahan penawaran suatu mata uang", sub: "saat Home ingin lebih banyak dari luar negeri",
    body: `
      <p class="lede">Apa pun yang mengubah seberapa banyak barang, jasa, atau aset negara lain yang diinginkan penduduk suatu negara akan menggeser penawaran mata uangnya.</p>
      <p>Penawaran dolar <b>meningkat</b> (bergeser ke kanan) ketika penduduk Home menginginkan lebih banyak dari Eropa:</p>
      <ul>
        <li><b>pendapatan</b> Home naik, sehingga Home membeli lebih banyak impor;</li>
        <li>selera Home beralih ke barang Eropa;</li>
        <li>tingkat harga Home naik lebih cepat daripada Eropa, sehingga barang Eropa menjadi relatif lebih murah (permintaan dolar juga turun);</li>
        <li>suku bunga riil Eropa naik relatif terhadap Home, sehingga penabung Home membeli obligasi Eropa.</li>
      </ul>
      <p>Pada gambar, penawaran dolar naik sebesar ${b(M.FX.shift)}: dolar <b>terdepresiasi</b> dari ${eu(E0.e)} menjadi ${eu(ES.e)}. Pada cerminannya, pembeli Home meminta lebih banyak euro: permintaan euro meningkat dan euro terapresiasi, dari ${us(1 / E0.e)} menjadi ${us(1 / ES.e)}.</p>
      <p><b>Tarif dan kuota.</b> Jika Home memberlakukan tarif atau kuota pada barang Eropa, Home membeli lebih sedikit barang itu, sehingga menawarkan lebih sedikit dolar: penawaran dolar <b>menurun</b> (bergeser ke kiri) dan dolar terapresiasi.</p>
      <p>Tentukan setiap kasus dalam dua langkah: siapa yang sekarang ingin membeli atau menjual mata uang apa, lalu kurva mana itu.</p>`,
    cam: { target: [ST.shift - 0.2, -0.2, 0], az: -4, el: 4, dist: 41 }, lit: 'dmove', look: { supply: 1 }, scene: 'shift',
    fig: "Penawaran dolar bertambah",
  },
  {
    kicker: '6.4', title: "Kebijakan dan nilai tukar", sub: "kebijakan moneter dan fiskal juga menggerakkan mata uang",
    body: `
      <p class="lede">Kebijakan fiskal dan moneter mengubah permintaan agregat, output, tingkat harga, dan suku bunga, dan melalui semuanya itu, nilai tukar.</p>
      <p><b>Kebijakan moneter.</b> Kebijakan kontraktif (bank sentral menaikkan suku bunga acuannya, atau menjual obligasi) menaikkan suku bunga dalam jangka pendek. Aset Home membayar lebih banyak, sehingga orang asing membeli lebih banyak: permintaan dolar meningkat (dan penabung Home mengirim lebih sedikit ke luar negeri, sehingga penawaran dolar menurun). Dolar terapresiasi. Kebijakan ekspansif menurunkan suku bunga, dan dolar terdepresiasi.</p>
      <p><b>Kebijakan fiskal.</b> Kebijakan fiskal ekspansif yang dibiayai dengan pinjaman menaikkan permintaan dana pinjaman dan suku bunga riil: penabung asing membeli obligasi Home, permintaan dolar meningkat, dan dolar terapresiasi (dibahas lebih lanjut di 6.6). Kebijakan fiskal kontraktif bekerja sebaliknya.</p>
      <table class="data"><tr><th>di Home</th><th>dolar</th><th>dolar itu</th></tr>
        <tr><td>suku bunga riil naik</td><td>permintaan ↑ (penawaran ↓)</td><td>terapresiasi</td></tr>
        <tr><td>tingkat harga naik lebih cepat daripada luar negeri</td><td>permintaan ↓, penawaran ↑</td><td>terdepresiasi</td></tr>
        <tr><td>pendapatan naik</td><td>penawaran ↑</td><td>terdepresiasi</td></tr>
        <tr><td>tarif atas impor</td><td>penawaran ↓</td><td>terapresiasi</td></tr>
        <tr><td>pendapatan asing naik</td><td>permintaan ↑</td><td>terapresiasi</td></tr></table>
      <p>Ekspansi juga menaikkan pendapatan Home dan karenanya impornya, yaitu tarikan ke arah sebaliknya. Kecuali soal menunjuk pada jalur itu, ikuti suku bunga.</p>`,
    cam: { target: [ST.shift + 0.2, -3.7, 0], az: -4, el: 4, dist: 28 }, lit: 'emkt', look: { supply: 0 }, scene: 'shift',
    fig: "Perubahan yang sama, dilihat dalam euro",
  },
  {
    kicker: '6.5', title: "Nilai tukar dan ekspor neto", sub: "mata uang yang lebih mahal kurang laku di luar negeri",
    body: `
      <p class="lede">Ketika suatu mata uang terapresiasi, ekspor negara itu turun dan impornya naik, sehingga ekspor neto turun. Ketika terdepresiasi, ekspor neto naik.</p>
      <p>Dolar yang lebih mahal membuat barang Home lebih mahal bagi orang Eropa (celana jins di 6.2) dan barang Eropa lebih murah bagi pembeli Home. Orang Eropa membeli lebih sedikit barang Home; Home membeli lebih banyak barang Eropa.</p>
      <table class="data"><tr><th>euro per dolar</th><th>ekspor</th><th>impor</th><th>ekspor neto</th></tr>
        ${[M.NXRANGE.lo, M.TRADE.e0, M.NXRANGE.hi].map(e => `<tr><td>${e.toFixed(2)}</td><td>${xa(e)}</td><td>${ma(e)}</td><td>${sg(nx(e))}</td></tr>`).join('')}</table>
      <p>(Miliaran dolar per tahun, hipotetis.) Saat kurs pada gambar berayun antara ${eu(M.NXRANGE.lo)} dan ${eu(M.NXRANGE.hi)}, ekspor neto Home berayun antara ${sg(nx(M.NXRANGE.lo))} dan ${sg(nx(M.NXRANGE.hi))}.</p>
      <p>Gabungkan dengan 6.4: apa pun yang membuat mata uang terapresiasi menurunkan ekspor neto, dan apa pun yang membuatnya terdepresiasi menaikkannya. Kenaikan pendapatan asing adalah pengecualian yang perlu diwaspadai: ia langsung menaikkan permintaan atas ekspor Home, meskipun dolar terapresiasi.</p>`,
    cam: { target: [ST.nx - 1.6, 0, 0], az: -4, el: 5, dist: 36 }, lit: 'nxbar', look: {}, scene: 'nx',
    fig: "Dolar yang lebih mahal kurang laku",
  },
  {
    kicker: '6.5', title: "Ekspor neto dan permintaan agregat", sub: "nilai tukar memengaruhi output dan harga",
    body: `
      <p class="lede">Ekspor neto merupakan bagian dari permintaan agregat (<i>C</i> + <i>I</i> + <i>G</i> + <i>X</i><sub>n</sub>). Penurunan ekspor neto menggeser AD ke kiri; kenaikannya menggeser AD ke kanan.</p>
      <p>Pergeseran itu lebih besar daripada perubahan ekspor neto: penjualan ekspor yang hilang berarti pendapatan yang hilang, dan itu pada gilirannya mengurangi pengeluaran. Dengan kecenderungan mengonsumsi marginal sebesar ${M.MPC}, pengganda pengeluaran adalah 1 ÷ (1 − ${M.MPC}) = ${M.MULT}.</p>
      <p>Ketika dolar mengalami apresiasi menjadi ${eu(M.NXRANGE.hi)}, ekspor neto Home turun sebesar ${b(nx(M.NXRANGE.hi))}, dan AD bergeser ke kiri sebesar ${M.MULT} × ${Math.abs(nx(M.NXRANGE.hi))} = ${b(M.MULT * nx(M.NXRANGE.hi))} pada setiap tingkat harga. Dalam jangka pendek PDB riil turun (menjadi ${AD_DOWN.y.toFixed(0)} dari ${M.ADAS.yf} pada gambar), tingkat harga turun (menjadi ${AD_DOWN.p.toFixed(1)} dari ${M.ADAS.p0}), dan pengangguran naik.</p>
      <p>Depresiasi melakukan hal sebaliknya: ekspor neto naik, AD bergeser ke kanan, dan output serta tingkat harga naik. Negara yang sedang resesi terbantu oleh mata uang yang lebih lemah; negara yang mendekati kesempatan kerja penuh mendapat tekanan inflasi.</p>
      <p>Pada ujian, ikuti rantai sampai ke ujung yang ditanyakan soal: mata uang → ekspor neto → AD → output riil, tingkat harga, dan pengangguran.</p>`,
    cam: { target: [ST.nx + 0.2, 0, 0], az: 3, el: 4, dist: 38 }, lit: 'adshift', look: {}, scene: 'nx',
    fig: "Ekspor neto menggeser AD",
  },
  {
    kicker: '6.6', title: "Suku bunga riil dan arus modal", sub: "tabungan mengalir ke tempat yang memberi hasil lebih besar",
    body: `
      <p class="lede">Modal finansial mengalir ke negara dengan suku bunga riil yang relatif lebih tinggi.</p>
      <p>Dalam perekonomian terbuka, penabung dapat membeli aset di mana saja. Perbedaan suku bunga riil antarnegara mengubah nilai relatif aset dalam negeri dan luar negeri: ketika suku bunga riil Home naik dari ${M.R0.r}% menjadi ${M.R1.r}% sementara suku bunga Eropa tetap, obligasi Home menjadi pilihan yang lebih baik.</p>
      <p>Penabung Eropa membelinya, sebuah <b>arus masuk modal finansial</b> ke Home: kredit dalam neraca modal dan finansial Home. Untuk membayar, mereka harus membeli dolar terlebih dahulu, sehingga <b>permintaan dolar meningkat</b> dan dolar <b>mengalami apresiasi</b>, di sini dari ${eu(E0.e)} menjadi ${eu(ED.e)}. (Penabung Home juga menyimpan lebih banyak tabungannya di dalam negeri, sehingga penawaran dolar turun, yang mendorong ke arah yang sama.)</p>
      <p>Penurunan suku bunga riil relatif Home menghasilkan kebalikannya: modal mengalir keluar, permintaan dolar turun, dan dolar mengalami depresiasi.</p>
      <p>Bank sentral dapat memengaruhi suku bunga dalam negeri dalam jangka pendek, dan dengan demikian arus masuk modal neto. Ketika The Fed menaikkan suku bunga kebijakannya, suku bunga AS naik relatif terhadap negara lain dan dolar cenderung mengalami apresiasi.</p>`,
    cam: { target: [ST.chain + 0.8, 0.6, 0], az: -3, el: 5, dist: 56 }, lit: 'inflow', look: {}, scene: 'chain',
    fig: "Modal mengalir masuk",
  },
  {
    kicker: '6.6', title: "Dana pinjaman dalam perekonomian terbuka", sub: "arus masuk menambah penawaran dana",
    body: `
      <p class="lede">Arus masuk modal adalah tabungan asing yang dipinjamkan di Home: arus ini meningkatkan penawaran dana pinjaman di sana. Arus keluar menurunkannya.</p>
      <p>Pada grafik dana pinjaman (suku bunga riil terhadap jumlah dana pinjaman), pemerintah Home meminjam ${b(M.LF.borrow)} lebih banyak: permintaan dana pinjaman bergeser ke kanan, dan suku bunga riil naik dari ${M.R0.r}% menjadi ${M.R1.r}%.</p>
      <p>Suku bunga yang lebih tinggi menarik ${b(M.LF.inflow)} tabungan asing: penawaran dana pinjaman bergeser ke kanan, biru. Suku bunga menetap di ${M.R2.r}%, lebih rendah daripada dalam perekonomian tertutup, dan jumlah dana yang dipinjamkan naik dari ${b(M.R0.q)} menjadi ${b(M.R2.q)}.</p>
      <p>Modal itu datang dari luar negeri, sehingga penawaran dana pinjaman Eropa turun dan suku bunga riilnya naik sedikit. Arus berlanjut sampai selisih yang memulainya menyempit.</p>
      <p>Sebuah soal mungkin meminta kamu menunjukkan salah satunya: pasar dana pinjaman (suku bunga), pasar valuta asing (mata uang), atau keduanya. Sebutkan penggeser pada masing-masing: di sini pinjaman pemerintah menggeser permintaan dana pinjaman; arus masuk menggeser penawaran dana pinjaman dan permintaan dolar.</p>`,
    cam: { target: [ST.chain - 4.0, 2.8, 0], az: -4, el: 5, dist: 23 }, lit: 'lf', look: {}, scene: 'chain',
    fig: "Tabungan asing dipinjamkan di Home",
  },
  {
    kicker: '6.6', title: "Seluruh rantai", sub: "dari suku bunga ke permintaan agregat",
    body: `
      <p class="lede">Satu perubahan, empat grafik. Soal AP sering meminta kamu mengikutinya sampai akhir.</p>
      <ol>
        <li><b>Dana pinjaman.</b> Pemerintah Home membelanjakan ${b(M.SPEND)} lebih banyak dan meminjam untuk membayarnya: permintaan dana pinjaman naik, dan suku bunga riil naik dari ${M.R0.r}% (menjadi ${M.R2.r}% setelah tabungan asing masuk).</li>
        <li><b>Pasar dolar.</b> Modal finansial mengalir masuk; orang asing membeli dolar untuk membeli obligasi Home. Permintaan dolar naik, dan dolar mengalami apresiasi dari ${eu(E0.e)} menjadi ${eu(ED.e)}.</li>
        <li><b>Ekspor neto.</b> Ekspor turun dari ${xa(E0.e)} menjadi ${xa(ED.e)} dan impor naik dari ${ma(E0.e)} menjadi ${ma(ED.e)}: ekspor neto turun sebesar ${b(M.NXC)}.</li>
        <li><b>Permintaan agregat.</b> Pengeluaran mendorong AD ke kanan sebesar ${M.MULT} × ${M.SPEND} = ${b(M.PUSH)}; penurunan ekspor neto menariknya kembali sebesar ${M.MULT} × ${Math.abs(M.NXC)} = ${b(M.DROP)}. AD berakhir ${b(M.PUSH + M.DROP)} di sebelah kanan posisi awalnya.</li>
      </ol>
      <p>Sebagian ekspansi fiskal bocor melalui dolar yang lebih kuat: ekspor neto terdesak, seperti investasi swasta terdesak oleh suku bunga yang lebih tinggi (yang tidak ditampilkan pada gambar, agar hanya ekspor neto yang terlihat).</p>
      <p>Kebijakan moneter ekspansif menjalankan rantai ini ke arah sebaliknya dan saling menguatkan: suku bunga lebih rendah, arus keluar modal, dolar lebih lemah, ekspor neto lebih tinggi, dan AD bergeser lebih jauh ke kanan.</p>`,
    cam: { target: [ST.chain + 0.6, -0.2, 0], az: -3, el: 4, dist: 55 }, lit: 'adc', look: {}, scene: 'chain',
    fig: "Suku bunga, modal, mata uang, perdagangan, output",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const bopA = s => M.bopAt(M.uOf(s, 'bop'));
const fxE = s => M.fxRate(M.uOf(s, 'fx'));
const shiftNow = s => { const u = M.shiftU(M.uOf(s, 'shift')), w = NOW.supply; return M.fxEq(u * (1 - w), u * w); };
const chain = s => M.chainVals(M.chainAt(M.uOf(s, 'chain')));
export const PLATES = {
  caentries: { text: "Entri transaksi berjalan, sesuai urutan munculnya: ekspor (kredit), impor (debit), pendapatan neto dari luar negeri, transfer sepihak neto. Masing-masing dimulai dari akhir yang sebelumnya: total berjalan.", facts: () => [['exports', `+${V.x}`], ['imports', `${sg(V.m)}`], ["pendapatan neto", sg(V.inc)], ["transfer neto", sg(V.tr)]] },
  cfaentries: { text: "Aset yang dijual kepada orang asing mendatangkan uang, sebuah kredit (arus masuk); aset yang dibeli di luar negeri mengirim uang keluar, sebuah debit (arus keluar).", facts: () => [["pembelian aset Home oleh pihak asing", `+${V.in}`], ["pembelian aset asing oleh Home", sg(V.out)]] },
  cabar: { text: "Saldo transaksi berjalan: ekspor neto + pendapatan neto dari luar negeri + transfer neto. Di bawah nol, defisit.", facts: () => [["neraca perdagangan", sg(M.NX0)], ["transaksi berjalan", sg(M.CA)]] },
  cfabar: { text: "Saldo neraca modal dan finansial: surplus, arus masuk neto modal finansial, tepat sebesar defisit transaksi berjalan.", facts: () => [['CFA', sg(M.CFA)], ['CA', sg(M.CA)]] },
  sum: { text: "Neraca pembayaran: setiap kredit diimbangi debit, sehingga CA + CFA = 0. Total berjalan kembali ke nol.", facts: s => { const a = bopA(s); return [["catatan di", `${M.bopShown(M.uOf(s, 'bop'))} of ${M.BOP.length}`], ['credits', `${M.CREDITS}`], ['debits', `${M.DEBITS}`], ["CA + CFA", a.sum > 0.5 ? '0' : '…']]; } },
  eur: { text: "Harga satu dolar dalam euro selama satu tahun hipotetis. Naik: dolar mengalami apresiasi. Turun: dolar mengalami depresiasi.", facts: s => { const e = M.eAtMonth(M.monthAt(s)); return [["euro per dolar", e.toFixed(3)]]; } },
  usd: { text: "Harga satu euro dalam dolar: kebalikan dari euro per dolar. Selalu bergerak ke arah yang berlawanan.", facts: s => { const e = M.eAtMonth(M.monthAt(s)); return [["dolar per euro", (1 / e).toFixed(3)], ["hasil kali keduanya", '1']]; } },
  tags: { text: `Celana jins Home seharga $${M.TAGS.usGood} yang harganya dinyatakan dalam euro (× euro per dolar), dan keju Eropa seharga €${M.TAGS.euGood} yang harganya dinyatakan dalam dolar (÷ euro per dolar).`, facts: s => { const e = M.eAtMonth(M.monthAt(s)); return [["jeans dalam euro", eu(M.inEuros(M.TAGS.usGood, e))], ["keju dalam dolar", us(M.inDollars(M.TAGS.euGood, e))]]; } },
  dd: { text: "Permintaan dolar: orang Eropa yang menginginkan barang, jasa, dan aset Home harus membeli dolar. Kurvanya menurun: dolar yang lebih murah membuat semuanya lebih murah bagi mereka.", facts: () => [["Qd", `${M.FX.d0} − ${M.FX.ds}e`], ["pada e*", `${E0.q}`]] },
  ss: { text: "Penawaran dolar: penduduk Home menjual dolar untuk euro guna membeli barang, jasa, dan aset Eropa. Kurvanya naik: dolar yang lebih mahal membuat barang Eropa lebih murah bagi mereka.", facts: () => [["Qs", `${M.FX.s0} + ${M.FX.ss}e`], ["pada e*", `${E0.q}`]] },
  gap: { text: "Pada kurs di atas kesetimbangan, lebih banyak dolar ditawarkan daripada yang diminta, yaitu surplus, dan kurs turun; di bawahnya, terjadi kekurangan, dan kurs naik.", facts: s => { const e = fxE(s); return [["kurs saat ini", eu(e)], ["jumlah yang diminta", M.Qd(e).toFixed(0)], ["jumlah yang ditawarkan", M.Qs(e).toFixed(0)], ['gap', f(M.Qs(e) - M.Qd(e), 0)]]; } },
  eq: { text: "Titik potong permintaan dan penawaran: kurs kesetimbangan dan jumlah dolar yang diperdagangkan.", facts: () => [['e*', eu(E0.e)], ['Q*', b(E0.q)]] },
  dmkt: { text: "Pasar dolar sebelum perubahan: permintaan D$1 dan penawaran S$1 berpotongan di e1.", facts: () => [['e1', eu(E0.e)], ['Q1', `${E0.q}`]] },
  dmove: { text: "Kurva yang bergeser, merah. Permintaan dolar yang lebih besar menaikkan harganya: dolar mengalami apresiasi. Penawaran yang lebih besar menurunkannya: dolar mengalami depresiasi.", facts: s => { const q = shiftNow(s); return [["euro per dolar", q.e.toFixed(3)], ["jumlah dolar", q.q.toFixed(0)]]; } },
  apprec: { text: "Panah pada sumbu harga: seberapa jauh harga dolar dalam euro telah bergerak.", facts: s => { const q = shiftNow(s); return [['from', eu(E0.e)], ['to', eu(q.e)], ['change', `${q.e >= E0.e ? '+' : '−'}${pc(M.pctChange(E0.e, q.e), 1)}`]]; } },
  emkt: { text: "Pasar euro, dengan harga dalam dolar per euro: cerminan pasar dolar. Orang Eropa yang membeli dolar menawarkan euro; penduduk Home yang membeli euro memintanya. Harganya selalu 1 ÷ (euro per dolar).", facts: s => { const q = shiftNow(s); return [["dolar per euro", (1 / q.e).toFixed(3)], ['before', (1 / E0.e).toFixed(3)]]; } },
  gauge: { text: "Kurs yang berayun antara dolar lemah dan dolar kuat.", facts: s => [["euro per dolar", M.nxRate(s).toFixed(3)]] },
  trade: { text: "Ekspor Home turun ketika dolar makin mahal; impornya naik.", facts: s => { const e = M.nxRate(s); return [['exports', xa(e).toFixed(0)], ['imports', ma(e).toFixed(0)]]; } },
  nxbar: { text: "Ekspor neto: ekspor dikurangi impor. Turun ketika dolar mengalami apresiasi, naik ketika mengalami depresiasi.", facts: s => [["ekspor neto", sg(nx(M.nxRate(s)))]] },
  adas: { text: "Permintaan dan penawaran agregat Home. AD1 adalah posisi AD jika ekspor neto nol.", facts: () => [["output pada kesempatan kerja penuh", `${M.ADAS.yf}`], ["tingkat harga pada AD1", `${M.ADAS.p0}`]] },
  adshift: { text: "AD sekarang: bergeser sebesar perubahan ekspor neto dikali pengganda pengeluaran.", facts: s => { const n = nx(M.nxRate(s)), q = M.adEq(M.MULT * n); return [["perubahan ekspor neto", sg(n)], ["pergeseran AD", sg(M.MULT * n)], ["PDB riil", q.y.toFixed(0)], ["tingkat harga", q.p.toFixed(1)]]; } },
  lf: { text: "Dana pinjaman di Home. Pinjaman pemerintah menggeser permintaan ke kanan (merah); arus masuk modal menggeser penawaran ke kanan (biru).", facts: s => { const v = chain(s); return [["suku bunga riil", `${v.r.toFixed(2)}%`], ["dana yang dipinjamkan", v.q.toFixed(0)]]; } },
  inflow: { text: "Tabungan asing yang tertarik pada suku bunga riil Home yang lebih tinggi: arus masuk modal finansial, sebuah kredit dalam CFA Home.", facts: () => [['inflow', b(M.LF.inflow)], ["Kurs negara asal", `${M.R0.r}% → ${M.R1.r}%`]] },
  fxc: { text: "Orang asing yang membeli obligasi Home harus membeli dolar: permintaan dolar naik dan dolar mengalami apresiasi.", facts: s => [["euro per dolar", chain(s).e.toFixed(3)]] },
  nxc: { text: "Dolar yang lebih mahal: ekspor turun, impor naik, ekspor neto turun.", facts: s => { const v = chain(s); return [['exports', v.x.toFixed(0)], ['imports', v.m.toFixed(0)], ["ekspor neto", sg(v.nx)]]; } },
  adc: { text: "AD didorong ke kanan oleh pengeluaran dan ditarik kembali sebagian oleh penurunan ekspor neto.", facts: s => { const v = chain(s), q = M.adEq(v.shift); return [["pergeseran AD", sg(v.shift)], ["PDB riil", q.y.toFixed(0)], ["tingkat harga", q.p.toFixed(1)]]; } },
};
