// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const $ = (v, n = 0) => '$' + v.toLocaleString('en-US', { minimumFractionDigits: n, maximumFractionDigits: n });
const pc = (v, n = 0) => (v < -1e-9 ? '−' : '') + (Math.abs(v) * 100).toFixed(n) + '%';
const p2 = v => v.toFixed(2) + '%';
const C = M.CHAIN, T = M.TACCT, Bd = M.BOND, R = M.REAL, S = M.MSTOCK, MM = M.MM, RS = M.RS, LF = M.LF;
const bn = v => `$${v.toLocaleString('en-US', { minimumFractionDigits: 1, maximumFractionDigits: 1 })} miliar`;
const P8 = M.bondPrice(0.08), P2 = M.bondPrice(0.02);
const I_LO = M.md(MM.q0 + MM.sh);
const LFq = q => $(q * 100, Number.isInteger(Math.round(q * 1000) / 10) ? 0 : 1), lfr = r => `${r.toFixed(2)}%`;
const mstockTable = `<table class="data"><tr><th></th><th>$ miliar</th></tr>
  <tr><th>uang kartal</th><td>${S.cur.toFixed(1)}</td></tr><tr><th>simpanan giro</th><td>${S.dd.toFixed(1)}</td></tr>
  <tr><th>simpanan likuid lainnya (termasuk tabungan)</th><td>${S.old.toFixed(1)}</td></tr><tr><th>M1</th><td>${S.m1.toFixed(1)}</td></tr>
  <tr><th>deposito berjangka kecil, dana pasar uang ritel (neto)</th><td>${S.rest.toFixed(1)}</td></tr><tr><th>M2</th><td>${S.m2.toFixed(1)}</td></tr></table>`;
const tacctTable = `<table class="data"><tr><th>Aset</th><th></th><th>Kewajiban</th><th></th></tr>
  <tr><td>cadangan wajib</td><td>+${$(T.req)}</td><td>simpanan giro</td><td>+${$(T.dep)}</td></tr>
  <tr><td>cadangan berlebih</td><td>+${$(T.exc)}</td><td></td><td></td></tr></table>`;

export const PAGES = [
  {
    kicker: "Bab 4", title: "Sektor keuangan", sub: "uang, bank, dan The Fed",
    body: `      <p class="lede">Uang sebagian besar bukan koin dan uang kertas. Uang adalah simpanan di bank, dan bank menciptakannya ketika memberi pinjaman.</p>
      <p>Misalkan bank sentral membeli obligasi senilai ${$(C.d0)} dan membayarnya dengan simpanan baru di Bank 1 (contoh hipotetis, dengan setiap bank menyimpan ${pc(C.rr)} dari simpanannya sebagai cadangan). Bank 1 menyimpan ${$(C.rr * C.d0)} (biru) dan meminjamkan ${$((1 - C.rr) * C.d0)} (merah). Peminjam membelanjakannya, penjual menyimpannya di Bank 2, dan Bank 2 melakukan hal yang sama. Setiap simpanan besarnya ${pc(1 - C.rr)} dari simpanan sebelumnya.</p>
      <p>Setelah ${C.n} bank, simpanan baru berjumlah ${$(M.SUM_N)}; jika berlanjut tanpa akhir, jumlahnya mencapai ${$(C.d0)} × 1/${C.rr} = ${$(M.MAXD)}, sedangkan cadangan yang disimpan berjumlah sebesar ${$(C.d0)} semula.</p>
      <p>Bab ini membahas AP Macroeconomics Unit 4: aset yang dipegang orang dan suku bunga yang diperoleh (4.1–4.2), apa itu uang dan bagaimana uang dihitung (4.3), bagaimana bank memperluasnya (4.4), pasar uang dan cara Federal Reserve menetapkan suku bunga (4.5–4.6), serta pasar dana pinjaman yang menghubungkan tabungan dengan investasi (4.7).</p>`,
    cam: { target: [ST.chain - 2.8, -0.4, 0], az: -16, el: 9, dist: 42 }, lit: 'banks', look: {}, scene: 'chain',
    fig: "Simpanan, dipinjamkan, dan disimpan kembali",
  },
  {
    kicker: '4.1', title: "Aset keuangan", sub: "likuiditas, imbal hasil, dan risiko",
    body: `      <p class="lede"><b>Aset keuangan</b> adalah klaim atas pendapatan atau nilai di masa depan: uang, simpanan bank, obligasi, saham.</p>
      <p><b>Likuiditas</b> adalah seberapa mudah suatu aset diubah menjadi uang untuk dibelanjakan tanpa kehilangan nilai. Uang adalah aset yang paling likuid. Simpanan hampir sama likuidnya. Obligasi atau saham bisa dijual, tetapi harganya mungkin sudah berubah saat Anda menjualnya.</p>
      <p><b>Tingkat pengembalian</b> adalah penghasilan aset, sebagai persentase dari harganya. <b>Risiko</b> adalah seberapa tidak pasti pengembalian itu. Orang memegang aset yang lebih berisiko hanya jika mengharapkan pengembalian lebih tinggi, dan merelakan pengembalian demi memegang aset likuid. Gambar mengurutkan empat aset (urutan, bukan data): likuiditas turun ketika risiko dan pengembalian yang diharapkan naik.</p>
      <p><b>Obligasi</b> adalah pinjaman: pembeli meminjamkan uang kepada perusahaan atau pemerintah, yang menjanjikan pembayaran bunga tetap dan nilai nominal dikembalikan saat jatuh tempo. <b>Saham</b> adalah kepemilikan: bagian dari laba perusahaan, tanpa pembayaran yang dijanjikan sama sekali.</p>
      <p>Uang tunai tidak menghasilkan bunga. Jadi <b>suku bunga adalah biaya peluang memegang uang</b>: apa yang dikorbankan dengan menyimpan kekayaan sebagai uang, bukan dalam aset yang berbunga. Itulah sebabnya orang memegang lebih sedikit uang ketika suku bunga tinggi (4.5).</p>`,
    cam: { target: [ST.assets, -0.4, 0], az: -10, el: 12, dist: 40 }, lit: 'assetbars', look: {}, scene: 'assets',
    fig: "Empat aset, diurutkan",
  },
  {
    kicker: '4.1', title: "Harga obligasi dan suku bunga", sub: "jungkat-jungkit",
    body: `      <p class="lede">Ketika suku bunga pasar naik, harga obligasi yang sudah ada turun; ketika suku bunga turun, harga obligasi naik.</p>
      <p>Ambil contoh obligasi satu tahun hipotetis, diterbitkan seharga ${$(Bd.face)} ketika suku bunga pasar ${pc(Bd.coupon / Bd.face)}: dalam setahun obligasi itu membayar kembali ${$(Bd.face)} ditambah bunga ${$(Bd.coupon)}, total ${$(Bd.face + Bd.coupon)}.</p>
      <p>Sekarang suku bunga pasar naik menjadi 8%. Obligasi baru ${$(Bd.face)} membayar ${$(Bd.face * 0.08)}, jadi tak ada yang mau membayar ${$(Bd.face)} untuk obligasi lama. Harganya turun sampai obligasi itu juga menghasilkan 8%: ${$(Bd.face + Bd.coupon)} ÷ 1.08 = ${$(P8, 2)}. Jika suku bunga turun menjadi 2%, obligasi lama bernilai lebih: ${$(Bd.face + Bd.coupon)} ÷ 1.02 = ${$(P2, 2)}.</p>
      <p>Gambar menggeser suku bunga pasar dari ${pc(Bd.lo)} ke ${pc(Bd.hi)}: harga meluncur turun di sepanjang kurva, dan jungkat-jungkit miring. Pembayaran yang dijanjikan obligasi tidak pernah berubah; hanya apa yang bersedia dibayar orang untuknya yang berubah.</p>
      <p>Hubungan yang sama berlaku sebaliknya. Ketika banyak pembeli menawar obligasi, harga obligasi naik dan suku bunga yang diperoleh turun. Begitulah pembelian obligasi oleh The Fed menekan suku bunga (4.6).</p>`,
    cam: { target: [ST.bond, -0.8, 0], az: -8, el: 6, dist: 36 }, lit: 'bondnow', look: {}, scene: 'bond',
    fig: "Harga obligasi terhadap suku bunga",
  },
  {
    kicker: '4.2', title: "Suku bunga nominal dan riil", sub: "yang diambil kembali oleh inflasi",
    body: `      <p class="lede"><b>Suku bunga nominal</b> adalah suku bunga yang tertera pada pinjaman, dalam dolar. <b>Suku bunga riil</b> adalah daya beli yang didapat setelah inflasi: riil = nominal − inflasi.</p>
      <p>Sebuah pinjaman hipotetis ditulis dengan suku bunga ${pc(R.i)}. Pemberi pinjaman dan peminjam sama-sama mengharapkan inflasi ${pc(R.pe)}, sehingga mereka mengharapkan suku bunga riil ${pc(R.i)} − ${pc(R.pe)} = ${pc(M.REAL_EXP)}. Pemberi pinjaman memasukkan inflasi yang diharapkan ke dalam suku bunga nominal yang mereka minta.</p>
      <p>Gambar membiarkan inflasi aktual berubah. Pada ${pc(R.pe)}, suku bunga riil adalah ${pc(M.REAL_EXP)} seperti yang diharapkan keduanya. Pada 6% menjadi ${pc(M.realRate(R.i, 0.06))}; pada 9% menjadi ${pc(M.realRate(R.i, 0.09))}: pemberi pinjaman dibayar kembali dengan dolar yang daya belinya lebih kecil daripada yang dipinjamkan.</p>
      <p>Jadi <b>inflasi yang tidak terduga</b> memindahkan daya beli dari pemberi pinjaman ke peminjam ketika suku bunga nominal tetap: <b>peminjam untung, pemberi pinjaman rugi</b>. Inflasi yang lebih rendah dari perkiraan berdampak sebaliknya. Inflasi yang sepenuhnya diperkirakan tidak merugikan keduanya, karena sudah diperhitungkan.</p>
      <p>Pasar uang (4.5) menetapkan suku bunga nominal; pasar dana pinjaman (4.7) dan keputusan investasi bergantung pada suku bunga riil.</p>`,
    cam: { target: [ST.real - 0.1, 0.9, 0], az: -10, el: 6, dist: 32 }, lit: 'realrate', look: {}, scene: 'real',
    fig: "Nominal, inflasi, riil",
  },
  {
    kicker: '4.3', title: "Apa itu uang", sub: "fungsinya, serta M1 dan M2",
    body: `      <p class="lede"><b>Uang</b> adalah aset apa pun yang umumnya diterima orang sebagai pembayaran. Uang memiliki tiga fungsi: <b>alat tukar</b>, <b>satuan hitung</b>, dan <b>penyimpan nilai</b>.</p>
      <p>Sebagai alat tukar, uang menghilangkan kebutuhan barter akan kebetulan keinginan ganda. Sebagai satuan hitung, uang adalah ukuran yang dipakai untuk menyebut harga. Sebagai penyimpan nilai, uang membawa daya beli ke masa depan, meskipun inflasi mengikisnya.</p>
      <p><b>Uang komoditas</b> bernilai pada dirinya sendiri, seperti emas. <b>Uang fiat</b> bernilai karena pemerintah menyatakannya sebagai alat pembayaran sah dan orang menerimanya; dolar AS adalah uang fiat.</p>
      <p>Federal Reserve menghitung jumlah uang beredar dengan dua cara. <b>M1</b> adalah uang kartal yang dipegang masyarakat, simpanan giro (rekening cek), dan simpanan likuid lainnya. <b>M2</b> adalah M1 ditambah simpanan berjangka kecil (di bawah $100,000) dan reksa dana pasar uang ritel: <b>mendekati uang</b>, kurang likuid tetapi cepat diubah menjadi M1.</p>
      <p>Sejak ${M.FED.savingsInM1}, The Fed menghitung <b>simpanan tabungan dalam M1</b>, setelah menghapus batas penarikan bulanan yang membedakannya; banyak buku lama mencantumkannya hanya di M2. Bagaimanapun, simpanan itu termasuk dalam M2. Kartu kredit bukan uang: pembelian dengan kartu adalah pinjaman, yang dibayar dengan uang.</p>
      ${mstockTable}
      <p>Rilis H.6 Federal Reserve tanggal ${S.released}, angka untuk ${S.month}, disesuaikan secara musiman: M1 adalah ${pc(M.M1_SHARE)} dari M2.</p>`,
    cam: { target: [ST.mstock - 0.3, 0.2, 0], az: -14, el: 8, dist: 38 }, lit: 'm1', look: {}, scene: 'mstock',
    fig: "M1 di dalam M2",
  },
  {
    kicker: '4.4', title: "Neraca bank", sub: "akun T dan cadangan fraksional",
    body: `      <p class="lede"><b>Akun-T</b> sebuah bank mencantumkan <b>aset</b> (apa yang dimiliki atau menjadi piutangnya) di sisi kiri dan <b>kewajiban</b> (apa yang menjadi utangnya) serta ekuitas pemilik di sisi kanan.</p>
      <p>Aset bank adalah <b>cadangan</b> (uang tunai di brankas dan simpanannya di The Fed), pinjamannya, dan obligasi yang dipegangnya. Kewajiban utamanya adalah simpanan nasabah: uang yang harus dibayarkan kepada mereka sewaktu-waktu.</p>
      <p>Bank hanya menyimpan sebagian simpanan sebagai cadangan: <b>perbankan cadangan fraksional</b>. <b>Cadangan wajib</b> = rasio cadangan × simpanan. Cadangan di atas itu adalah <b>cadangan berlebih</b>, dan satu bank dapat meminjamkan cadangan berlebihnya.</p>
      <p>Seorang nasabah menyimpan ${$(T.dep)} secara tunai, dengan rasio cadangan hipotetis ${pc(T.rr)}:</p>
      ${tacctTable}
      <p>Bank meminjamkan ${$(T.exc)} cadangan berlebihnya. Simpanan itu sendiri tidak mengubah jumlah uang beredar: ${$(T.dep)} uang kartal menjadi ${$(T.dep)} simpanan, keduanya dalam M1. Pinjaman ${$(T.exc)} adalah uang baru.</p>
      <p>Di Amerika Serikat, The Fed menurunkan rasio cadangan wajib menjadi <b>0% efektif ${M.FED.rrSince}</b>, sehingga kini tidak ada bank yang memiliki cadangan wajib. Ujian AP masih menanyakan cadangan wajib, dengan rasio hipotetis seperti ini, karena logika pengganda (halaman berikutnya) bertumpu padanya.</p>`,
    cam: { target: [ST.tacct - 0.4, 0, 0], az: -10, el: 8, dist: 40 }, lit: 'resv', look: {}, scene: 'tacct',
    fig: "Simpanan $1,000 pada akun T",
  },
  {
    kicker: '4.4', title: "Bagaimana bank memperluas jumlah uang beredar", sub: "pengganda uang",
    body: `      <p class="lede">Pinjaman satu bank menjadi simpanan bank lain, sehingga sistem perbankan dapat mengubah cadangan baru menjadi simpanan yang berkali lipat jumlahnya.</p>
      <p>The Fed membeli obligasi senilai ${$(C.d0)} dari seorang dealer, yang menyimpan pembayarannya di Bank 1. Simpanan ${$(C.d0)} itu adalah uang baru. Dengan rasio cadangan ${pc(C.rr)}, Bank 1 menyimpan ${$(C.rr * C.d0)} dan meminjamkan ${$((1 - C.rr) * C.d0)}, yang menjadi simpanan Bank 2, dan seterusnya: ${$(C.d0)} + ${$(M.dep(1))} + ${$(M.dep(2))} + …</p>
      <p>Jumlahnya adalah ${$(C.d0)} × 1/${C.rr}. <b>Pengganda uang</b> adalah 1 ÷ rasio cadangan = ${M.MULT}. Pada gambar, batang mengecil ${pc(1 - C.rr)} setiap kali; totalnya naik mendekati ${$(M.MAXD)} sementara seluruh cadangan yang disimpan berjumlah ${$(C.d0)} yang ditanamkan The Fed.</p>
      <p><b>Perubahan maksimum simpanan</b> = cadangan berlebih × pengganda uang. Perhatikan di mana dolar pertama berada:</p>
      <p>The Fed membeli obligasi dari masyarakat: simpanan langsung naik ${$(C.d0)}, ditambah ${$((1 - C.rr) * C.d0)} × ${M.MULT} = ${$((1 - C.rr) * C.d0 * M.MULT)} lagi: hingga ${$(M.MAXD)}. The Fed membeli obligasi dari bank: cadangannya naik ${$(C.d0)}, semuanya berlebih: hingga ${$(C.d0 * M.MULT)}. Seseorang menyimpan uang tunai ${$(C.d0)}: jumlah uang beredar mula-mula tidak berubah, dan pinjaman dapat bertambah hingga ${$((1 - C.rr) * C.d0 * M.MULT)}.</p>
      <p>Itu adalah nilai maksimum. Ketika bank menahan cadangan berlebih atau peminjam menyimpan sebagian uang tunai, lebih sedikit yang disimpan kembali dan pengganda sebenarnya lebih kecil. Karena tidak ada cadangan wajib sejak 2020, pengganda sederhana tidak menggambarkan AS saat ini; ia tetap menjadi model ujian.</p>`,
    cam: { target: [ST.chain - 2.8, -0.4, 0], az: -4, el: 4, dist: 42 }, lit: 'totals', look: {}, scene: 'chain',
    fig: "Pengganda uang",
  },
  {
    kicker: '4.5', title: "Pasar uang", sub: "suku bunga nominal",
    body: `
      <p class="lede">Dalam <b>pasar uang</b>, permintaan uang dan penawaran uang menentukan <b>suku bunga nominal</b>.</p>
      <p><b>Permintaan uang</b> (<i>MD</i>) miring ke bawah. Orang menyimpan uang untuk <b>transaksi</b> dan sebagai <b>aset</b>. Suku bunga adalah biaya peluang dari menyimpan uang: pada suku bunga yang lebih tinggi, orang menyimpan lebih sedikit uang dan lebih banyak obligasi.</p>
      <p><b>Penawaran uang</b> (<i>MS</i>) vertikal: bank sentral yang menetapkannya, berapa pun suku bunganya.</p>
      <p>Titik potong keduanya adalah suku bunga keseimbangan, di sini ${p2(M.MM_I0)} (angka hipotetis). Di bawahnya, orang menginginkan lebih banyak uang daripada yang tersedia; mereka menjual obligasi, harga obligasi turun, dan suku bunga naik kembali. Di atasnya, mereka membeli obligasi, dan suku bunga turun.</p>
      <p>Gambar ini menggeser <i>MS</i> ke kanan, seperti saat The Fed membeli obligasi: suku bunga turun menjadi ${p2(I_LO)}. Geser ke kiri (The Fed menjual obligasi) dan suku bunga naik.</p>`,
    cam: { target: [ST.mm - 0.2, -0.2, 0], az: -6, el: 4, dist: 31 }, lit: 'ms', look: { md: 0 }, scene: 'mm',
    fig: "Pasar uang",
  },
  {
    kicker: '4.5', title: "Saat permintaan uang bergeser", sub: "harga, output, dan suku bunga",
    body: `
      <p class="lede">Permintaan uang bergeser ketika orang membutuhkan lebih banyak atau lebih sedikit uang pada suku bunga yang sama.</p>
      <p>Permintaan uang untuk transaksi bergantung pada <b>PDB nominal</b>. <b>Tingkat harga</b> yang lebih tinggi atau <b>PDB riil</b> yang lebih tinggi berarti lebih banyak pengeluaran yang harus dibayar, sehingga <i>MD</i> bergeser ke kanan; dengan penawaran uang tetap, suku bunga nominal naik (di sini menjadi ${p2(M.MM_IHI)}). Penurunan salah satunya menggeser <i>MD</i> ke kiri dan suku bunga turun.</p>
      <p>Perubahan cara orang membayar juga berpengaruh: ketika lebih mudah menyimpan kekayaan dalam aset lain dan cepat memindahkannya (transfer daring, kartu), orang menyimpan lebih sedikit uang, dan <i>MD</i> bergeser ke kiri.</p>
      <p>Perubahan suku bunga itu sendiri adalah pergerakan sepanjang <i>MD</i>, bukan pergeseran.</p>
      <p>Baca grafik dengan bertanya apa yang bergerak: <i>MS</i> ke kanan atau <i>MD</i> ke kiri menurunkan suku bunga; <i>MS</i> ke kiri atau <i>MD</i> ke kanan menaikkannya.</p>`,
    cam: { target: [ST.mm - 0.2, -0.2, 0], az: -6, el: 4, dist: 31 }, lit: 'md', look: { md: 1 }, scene: 'mm',
    fig: "Permintaan uang bergeser",
  },
  {
    kicker: '4.6', title: "Kebijakan moneter", sub: "dari pasar uang ke permintaan agregat",
    body: `
      <p class="lede"><b>Kebijakan moneter</b> adalah penggunaan suku bunga dan jumlah uang beredar oleh bank sentral untuk menstabilkan harga dan output. Di AS, kebijakan ini ditetapkan oleh Federal Open Market Committee milik Federal Reserve.</p>
      <p>Suku bunga kebijakan The Fed adalah <b>federal funds rate</b>, yaitu suku bunga yang dikenakan antarbank untuk pinjaman cadangan semalam; Komite menetapkan kisaran targetnya.</p>
      <p>Saat resesi, kebijakan <b>ekspansioner</b>: The Fed membeli obligasi, jumlah uang beredar naik, suku bunga nominal turun (di sini ${p2(M.MM_I0)} → ${p2(I_LO)}). Pinjaman yang lebih murah menaikkan investasi (di sini ${M.inv(M.MM_I0).toFixed(1)} → ${M.inv(I_LO).toFixed(1)}, dalam miliar $) dan konsumsi yang peka terhadap suku bunga. <b>AD bergeser ke kanan</b>: PDB riil naik menuju kesempatan kerja penuh, dan tingkat harga naik.</p>
      <p>Untuk melawan inflasi, kebijakan <b>kontraktif</b> menjalankan rantai ini secara terbalik: jual obligasi, suku bunga naik, investasi turun, AD bergeser ke kiri.</p>
      <p>Pada ujian, tuliskan seluruh rantainya: instrumen → jumlah uang beredar (atau suku bunga) → suku bunga → investasi → AD → PDB riil dan tingkat harga.</p>`,
    cam: { target: [ST.policy + 0.2, -0.2, 0], az: -4, el: 4, dist: 42 }, lit: 'pinv', look: {}, scene: 'policy',
    fig: "Suku bunga, investasi, permintaan agregat",
  },
  {
    kicker: '4.6', title: "Kebijakan dengan cadangan terbatas", sub: "tiga instrumen",
    body: `
      <p class="lede">Ketika cadangan langka, The Fed menggerakkan federal funds rate dengan mengubah jumlah cadangan.</p>
      <p>Dalam <b>pasar cadangan</b>, permintaan bank akan cadangan miring ke bawah. Dengan cadangan yang terbatas, The Fed menjaga penawaran pada bagian yang miring, sehingga perubahan kecil pada penawaran menggerakkan suku bunga. Gambar ini menggeser penawaran ke kanan (suku bunga turun menjadi ${p2(M.RS_LIM[1])}) dan ke kiri (naik menjadi ${p2(M.RS_LIM[2])}), dengan angka hipotetis.</p>
      <p>Tiga instrumen mengubah jumlah uang beredar dengan cara ini.</p>
      <p><b>Operasi pasar terbuka</b>: The Fed membeli obligasi pemerintah untuk menambah cadangan (ekspansioner) atau menjualnya untuk menyerap cadangan (kontraktif). Inilah yang paling sering dipakai The Fed.</p>
      <p><b>Suku bunga diskonto</b>: suku bunga yang dikenakan The Fed kepada bank untuk pinjaman cadangan (sekarang berupa primary credit rate). Menurunkannya membuat pinjaman cadangan lebih murah: ekspansioner.</p>
      <p><b>Rasio cadangan wajib</b>: menurunkannya mengubah cadangan wajib menjadi cadangan kelebihan dan menaikkan pengganda uang: ekspansioner. Menaikkannya bersifat kontraktif. (Di AS rasio ini 0% sejak ${M.FED.rrSince}.)</p>`,
    cam: { target: [ST.reserves + 0.2, -0.3, 0], az: -6, el: 4, dist: 32 }, lit: 'rsupply', look: { ample: 0 }, scene: 'reserves',
    fig: "Pasar cadangan: terbatas",
  },
  {
    kicker: '4.6', title: "Kebijakan dengan cadangan melimpah", sub: "suku bunga administratif",
    body: `
      <p class="lede">Sejak krisis keuangan 2008, The Fed menyediakan cadangan dalam jumlah melimpah, dan mengarahkan suku bunga lewat apa yang dibayarkannya, bukan lewat banyaknya cadangan.</p>
      <p>The Fed membayar <b>bunga atas saldo cadangan</b> (IORB). Tidak ada bank yang mau meminjamkan cadangan semalam dengan bunga lebih rendah daripada yang dibayarkan The Fed untuk menyimpannya, sehingga permintaan cadangan menjadi datar pada suku bunga IORB. Pada 2019 Komite menyatakan akan terus menjalankan kebijakan dengan pasokan cadangan yang <b>melimpah</b>.</p>
      <p>Dengan cadangan yang melimpah, penawaran berada jauh di bagian datar. Gambar ini menggesernya ke kanan lalu kembali: federal funds rate tidak berubah. Operasi pasar terbuka tidak lagi menentukan suku bunga dari hari ke hari.</p>
      <p>Sebagai gantinya, The Fed memakai <b>suku bunga administratif</b>. Ia menggeser suku bunga IORB, bagian datar ikut bergeser, dan federal funds rate ikut bergerak (di sini, dengan suku bunga hipotetis, ${p2(RS.iorb)} → ${p2(RS.iorb - RS.cut)}). Fasilitas <b>perjanjian pembelian kembali terbalik semalam</b> (ON RRP), yang terbuka bagi pemberi pinjaman seperti dana pasar uang yang tidak bisa memperoleh IORB, menetapkan batas bawah suku bunga. Suku bunga diskonto (primary credit), yang dikenakan The Fed kepada bank yang meminjam, ditetapkan di batas atas kisaran target sejak Maret 2020: jika suku bunga pasar naik di atasnya, bank bisa meminjam dari The Fed, sehingga suku bunga ini membantu mencegah suku bunga naik melewati kisaran.</p>
      <p>Suku bunga IORB tunggal berlaku mulai ${M.FED.iorbSince}, menggantikan suku bunga terpisah untuk cadangan wajib dan cadangan kelebihan. Rantai kebijakan dari suku bunga ke AD (4.6) sama saja dalam kedua kasus.</p>`,
    cam: { target: [ST.reserves + 0.2, -0.3, 0], az: -6, el: 4, dist: 32 }, lit: 'admin', look: { ample: 1 }, scene: 'reserves',
    fig: "Pasar cadangan: melimpah",
  },
  {
    kicker: '4.7', title: "Pasar dana pinjaman", sub: "menabung, meminjam, dan suku bunga riil",
    body: `
      <p class="lede">Dalam <b>pasar dana pinjaman</b>, penabung menawarkan dana dan peminjam memintanya, dan <b>suku bunga riil</b> menyamakan keduanya.</p>
      <p><b>Penawaran</b> adalah tabungan: dari rumah tangga, perusahaan, pemerintah yang surplus, dan pihak asing yang meminjamkan di sini. Kurvanya miring ke atas: suku bunga riil yang lebih tinggi menarik lebih banyak tabungan. <b>Permintaan</b> adalah pinjaman: perusahaan untuk investasi, dan pemerintah untuk menutup defisit. Kurvanya miring ke bawah: lebih sedikit proyek yang menguntungkan pada suku bunga yang lebih tinggi.</p>
      <p>Pemerintah yang defisit meminjam lebih banyak: <b>permintaan meningkat</b>. Pada gambar (angka hipotetis, miliar $) suku bunga riil naik dari ${lfr(M.LF0.r)} menjadi ${lfr(M.LF1.r)}, dan pinjaman naik dari ${LFq(M.LF0.q)} menjadi ${LFq(M.LF1.q)}. Pinjaman swasta pada suku bunga yang lebih tinggi turun dari ${LFq(M.LF0.q)} menjadi ${LFq(M.LF_PRIV)}: ${LFq(M.LF0.q - M.LF_PRIV)} investasi <b>terdesak keluar</b>. Investasi yang lebih sedikit sekarang berarti modal yang lebih sedikit, dan pertumbuhan yang lebih lambat, nanti.</p>
      <p>Sebagian buku menggambar defisit sebagai berkurangnya tabungan publik, yaitu penurunan penawaran; suku bunga riil naik dalam kedua cara. Tabungan swasta yang lebih banyak, atau arus modal masuk, menggeser penawaran ke kanan dan menurunkan suku bunga; kredit pajak investasi, atau optimisme tentang laba, menggeser permintaan ke kanan dan menaikkannya.</p>
      <p>Pasar uang menentukan suku bunga nominal dalam jangka pendek; dana pinjaman menentukan suku bunga riil yang direspons oleh tabungan dan investasi.</p>`,
    cam: { target: [ST.lf - 0.3, -0.2, 0], az: -6, el: 4, dist: 31 }, lit: 'lfd', look: {}, scene: 'lf',
    fig: "Dana pinjaman dan defisit",
  },
];

const chainN = s => M.chainN(M.U(s, 'chain'));
export const PLATES = {
  banks: { text: `Setiap bank menyimpan ${pc(C.rr)} dari simpanan barunya sebagai cadangan (biru) dan meminjamkan sisanya (merah), yang dibelanjakan dan disimpan di bank berikutnya. Setiap batang adalah ${pc(1 - C.rr)} dari batang sebelumnya.`, facts: s => [["bank sejauh ini", `${Math.min(C.n, Math.floor(chainN(s)))} of ${C.n}`], ["simpanan pertama", $(C.d0)], ["rasio cadangan", pc(C.rr)]] },
  loan: { text: "Pinjaman keluar dari satu bank sebagai pengeluaran dan tiba di bank berikutnya sebagai simpanan. Uang tercipta saat dipinjamkan, bukan saat dicetak.", facts: () => [["pinjaman dari Bank 1", $(M.dep(1))], ["pinjaman dari Bank 2", $(M.dep(2))]] },
  totals: { text: `Semua simpanan baru sejauh ini (merah), menuju ${$(C.d0)} × 1/${C.rr}, dan semua cadangan yang disimpan (biru), menuju ${$(C.d0)} yang pertama kali dimasukkan.`, facts: s => [["simpanan sejauh ini", $(M.depSoFar(chainN(s)))], ["cadangan sejauh ini", $(C.rr * M.depSoFar(chainN(s)))], ["pengganda uang", `1/${C.rr} = ${M.MULT}`], ['limit', $(M.MAXD)]] },
  shelf: { text: "Empat aset keuangan, dari yang paling likuid hingga yang paling tidak likuid. Sebuah urutan untuk menunjukkan pertukaran antara keduanya, bukan data hasil pengukuran.", facts: () => M.ASSETS.map((a, i) => [`${i + 1}`, a.name]) },
  assetbars: { text: "Biru: likuiditas, seberapa mudah aset menjadi uang yang bisa dibelanjakan tanpa kerugian. Merah: risiko dan imbal hasil yang diharapkan. Untuk memperoleh lebih banyak, orang menerima likuiditas yang lebih rendah dan risiko yang lebih tinggi.", facts: () => [["paling likuid", M.ASSETS[0].name], ["imbal hasil yang diharapkan tertinggi", M.ASSETS[3].name]] },
  pick: { text: "Aset yang sedang diamati pada gambar.", facts: s => { const k = M.assetsAt(M.U(s, 'assets')).k; return [['asset', k >= 0 ? M.ASSETS[k].name : '—']]; } },
  pricecurve: { text: `Nilai sekarang sebuah obligasi yang membayar ${$(Bd.face + Bd.coupon)} dalam setahun pada setiap suku bunga pasar: ${$(Bd.face + Bd.coupon)} ÷ (1 + suku bunga). Nilainya turun saat suku bunga naik.`, facts: () => [["pada 2%", $(P2, 2)], ["pada 5%", $(Bd.face)], ["pada 8%", $(P8, 2)]] },
  bondnow: { text: "Harga obligasi lama pada suku bunga pasar saat ini. Harganya menyesuaikan hingga memberi imbal hasil sebesar suku bunga pasar, seperti obligasi baru mana pun.", facts: s => { const i = M.bondI(M.U(s, 'bond')); return [["suku bunga pasar", pc(i, 1)], ['price', $(M.bondPrice(i), 2)], ["imbal hasilnya", pc(M.bondYield(M.bondPrice(i)), 1)]]; } },
  seesaw: { text: "Suku bunga dan harga obligasi seperti jungkat-jungkit: ketika yang satu naik, yang lain turun.", facts: s => { const i = M.bondI(M.U(s, 'bond')); return [['rate', pc(i, 1)], ['price', $(M.bondPrice(i), 2)]]; } },
  nominal: { text: "Suku bunga nominal yang tertulis dalam pinjaman: tetap dalam dolar, berapa pun inflasi yang terjadi.", facts: () => [["suku bunga nominal", pc(R.i)]] },
  inflation: { text: "Inflasi aktual, yang berubah-ubah; garis menandai inflasi yang diharapkan kedua pihak saat menyepakati pinjaman.", facts: s => [['actual', pc(M.realPi(M.U(s, 'real')), 1)], ['expected', pc(R.pe)]] },
  realrate: { text: "Suku bunga riil: nominal dikurangi inflasi aktual. Di bawah garis ekspektasi, pemberi pinjaman rugi dan peminjam untung; di atasnya, sebaliknya.", facts: s => { const pi = M.realPi(M.U(s, 'real')); return [["suku bunga riil", pc(M.realRate(R.i, pi), 1)], ["suku bunga riil yang diharapkan", pc(M.REAL_EXP)]]; } },
  mbase: { text: `Jumlah uang beredar AS, dari rilis H.6 Federal Reserve tanggal ${S.released}: ${S.month}, disesuaikan secara musiman.`, facts: () => [['M1', bn(S.m1)], ['M2', bn(S.m2)]] },
  m1: { text: `M1: uang kartal yang dipegang masyarakat, simpanan giro, dan simpanan likuid lainnya, yang sejak ${M.FED.savingsInM1} mencakup simpanan tabungan.`, facts: () => [['currency', bn(S.cur)], ["simpanan giro", bn(S.dd)], ["simpanan likuid lainnya", bn(S.old)], ['M1', bn(S.m1)]] },
  m2: { text: "M2: seluruh M1 (merah), ditambah simpanan berjangka kecil dan dana pasar uang ritel, tidak termasuk rekening pensiun (biru): hampir uang.", facts: () => [['M1', bn(S.m1)], ["ditambahkan dalam M2", bn(S.rest)], ['M2', bn(S.m2)], ["pangsa M1", pc(M.M1_SHARE, 1)]] },
  tframe: { text: "Sebuah akun-T: aset di sebelah kiri, kewajiban dan ekuitas pemilik di sebelah kanan. Di sini, hanya perubahan dari satu simpanan.", facts: () => [['deposit', $(T.dep)], ["rasio cadangan", pc(T.rr)]] },
  liab: { text: "Simpanan nasabah adalah kewajiban: bank harus mengembalikannya kapan pun diminta.", facts: () => [["simpanan giro", `+${$(T.dep)}`]] },
  resv: { text: "Uang tunai menjadi cadangan. Bagian yang wajib tetap disimpan; kelebihannya bisa dipinjamkan, dan ketika dipinjamkan, ia menjadi kredit, aset bank.", facts: s => { const a = M.tacctAt(M.U(s, 'tacct')); return [['required', $(T.req)], ['excess', a.lend > 0.5 ? "$0 (dipinjamkan)" : $(T.exc)], ['loans', a.lend > 0.5 ? $(T.exc) : '$0']]; } },
  mmghost: { text: "Kurva sebelum pergeseran.", facts: () => [["suku bunga sebelum", p2(M.MM_I0)]] },
  ms: { text: "Penawaran uang: vertikal, karena bank sentral menetapkan jumlahnya berapa pun suku bunganya. Bergeser ke kanan ketika The Fed membeli obligasi.", facts: () => [["suku bunga setelah MS bergeser ke kanan", p2(I_LO)]] },
  md: { text: "Permintaan uang: permintaan transaksi ditambah permintaan aset. Kurvanya menurun karena suku bunga adalah biaya peluang dari memegang uang; kurva bergeser menurut tingkat harga dan PDB riil.", facts: () => [["suku bunga setelah MD bergeser ke kanan", p2(M.MM_IHI)]] },
  mmeq: { text: "Kesetimbangan: suku bunga nominal saat orang ingin memegang uang persis sebesar uang yang tersedia.", facts: s => { const sh = MM.sh * M.mmShift(M.U(s, 'mm')); return [["MS atau MD bergeser sebesar", sh.toFixed(2)]]; } },
  pmm: { text: "The Fed membeli obligasi: penawaran uang bergeser ke kanan dan suku bunga nominal turun.", facts: s => { const q = MM.q0 + MM.sh * M.policyAt(M.U(s, 'policy')).ms; return [["suku bunga", p2(M.md(q))]]; } },
  pinv: { text: "Permintaan investasi: pada suku bunga yang lebih rendah, lebih banyak proyek yang layak dibiayai dengan pinjaman. Ini pergerakan sepanjang kurva, dari suku bunga yang ditentukan di pasar uang.", facts: () => [['at ' + p2(M.MM_I0), `$${M.inv(M.MM_I0).toFixed(1)} miliar`], ['at ' + p2(I_LO), `$${M.inv(I_LO).toFixed(1)} miliar`]] },
  pad: { text: "Investasi yang lebih besar (dan konsumsi yang peka terhadap suku bunga) menggeser AD ke kanan: PDB riil naik mendekati kesempatan kerja penuh, dan tingkat harga naik.", facts: s => { const y = M.eqY(M.AS.s0 * (1 - M.policyAt(M.U(s, 'policy')).ad)); return [["PDB riil", `${y.toFixed(1)} (kesempatan kerja penuh ${M.AS.yf})`], ["tingkat harga", M.srasP(y).toFixed(1)]]; } },
  rdemand: { text: "Permintaan bank akan cadangan: curam saat cadangan langka, datar pada tingkat IORB saat cadangan melimpah.", facts: () => [["suku bunga IORB", p2(RS.iorb)], ["setelah pemangkasan", p2(RS.iorb - RS.cut)]] },
  rsupply: { text: "Penawaran cadangan: ditetapkan oleh The Fed, terutama dengan membeli dan menjual surat berharga. Vertikal.", facts: () => [["terbatas: suku bunga sebelum", p2(M.RS_LIM[0])]] },
  admin: { text: "Saat cadangan melimpah, The Fed menetapkan suku bunga lewat suku bunga administratifnya: bunga atas saldo cadangan (IORB), dan suku bunga reverse repo semalam (ON RRP) sebagai batas bawah, di dalam kisaran target (diarsir).", facts: () => [["kisaran target", `${p2(RS.rrp)}–${p2(RS.top)}`], ['IORB', p2(RS.iorb)], ["ON RRP", p2(RS.rrp)], ["setelah pemangkasan", `−${RS.cut.toFixed(2)} masing-masing`]] },
  ffr: { text: "Suku bunga dana federal: titik temu penawaran cadangan dan permintaannya.", facts: () => [["cadangan terbatas", `${p2(M.RS_LIM[2])} to ${p2(M.RS_LIM[1])}`], ["cadangan melimpah", `${p2(RS.iorb)}, atau ${p2(RS.iorb - RS.cut)} setelah pemotongan`]] },
  lfs: { text: "Penawaran dana pinjaman: tabungan. Naik seiring suku bunga riil.", facts: () => [["ekuilibrium sebelum", `${lfr(M.LF0.r)}, ${LFq(M.LF0.q)} miliar`]] },
  lfd: { text: "Permintaan dana pinjaman: pinjaman untuk investasi, dan oleh pemerintah yang mengalami defisit. Defisit menggesernya ke kanan.", facts: () => [["pinjaman untuk defisit", `${LFq(LF.def)} bn`], ["ekuilibrium sesudah", `${lfr(M.LF1.r)}, ${LFq(M.LF1.q)} miliar`]] },
  lfeq: { text: "Kesetimbangan: suku bunga riil saat tabungan sama dengan pinjaman.", facts: s => { const e = M.lfEq(LF.def * M.lfShift(M.U(s, 'lf'))); return [["suku bunga riil", lfr(e.r)], ['quantity', `${LFq(e.q)} bn`]]; } },
  crowd: { text: "Crowding out: investasi swasta yang hilang karena pinjaman pemerintah menaikkan suku bunga riil.", facts: () => [["pinjaman swasta sebelum", `${LFq(M.LF0.q)} bn`], ['after', `${LFq(M.LF_PRIV)} bn`], ["tergeser (crowding out)", `${LFq(M.LF0.q - M.LF_PRIV)} bn`]] },
};
