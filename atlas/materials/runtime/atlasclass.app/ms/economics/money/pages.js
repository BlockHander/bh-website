// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const $ = (v, n = 0) => '$' + v.toLocaleString('en-US', { minimumFractionDigits: n, maximumFractionDigits: n });
const pc = (v, n = 0) => (v < -1e-9 ? '−' : '') + (Math.abs(v) * 100).toFixed(n) + '%';
const p2 = v => v.toFixed(2) + '%';
const C = M.CHAIN, T = M.TACCT, Bd = M.BOND, R = M.REAL, S = M.MSTOCK, MM = M.MM, RS = M.RS, LF = M.LF;
const bn = v => `$${v.toLocaleString('en-US', { minimumFractionDigits: 1, maximumFractionDigits: 1 })} bilion`;
const P8 = M.bondPrice(0.08), P2 = M.bondPrice(0.02);
const I_LO = M.md(MM.q0 + MM.sh);
const LFq = q => $(q * 100, Number.isInteger(Math.round(q * 1000) / 10) ? 0 : 1), lfr = r => `${r.toFixed(2)}%`;
const mstockTable = `<table class="data"><tr><th></th><th>$ bilion</th></tr>
  <tr><th>mata wang</th><td>${S.cur.toFixed(1)}</td></tr><tr><th>deposit permintaan</th><td>${S.dd.toFixed(1)}</td></tr>
  <tr><th>deposit cair lain (termasuk simpanan)</th><td>${S.old.toFixed(1)}</td></tr><tr><th>M1</th><td>${S.m1.toFixed(1)}</td></tr>
  <tr><th>deposit tetap kecil, dana wang runcit (bersih)</th><td>${S.rest.toFixed(1)}</td></tr><tr><th>M2</th><td>${S.m2.toFixed(1)}</td></tr></table>`;
const tacctTable = `<table class="data"><tr><th>Aset</th><th></th><th>Liabiliti</th><th></th></tr>
  <tr><td>rizab diperlukan</td><td>+${$(T.req)}</td><td>deposit permintaan</td><td>+${$(T.dep)}</td></tr>
  <tr><td>rizab lebihan</td><td>+${$(T.exc)}</td><td></td><td></td></tr></table>`;

export const PAGES = [
  {
    kicker: "Bab 4", title: "Sektor kewangan", sub: "wang, bank dan Fed",
    body: `
      <p class="lede">Wang kebanyakannya bukan syiling dan wang kertas. Ia ialah deposit bank, dan bank mencipta wang apabila memberi pinjaman.</p>
      <p>Andaikan bank pusat membeli bon bernilai ${$(C.d0)} dan membayar dengan deposit baharu di Bank 1 (contoh andaian, dengan setiap bank menyimpan ${pc(C.rr)} daripada depositnya sebagai rizab). Bank 1 menyimpan ${$(C.rr * C.d0)} (biru) dan meminjamkan ${$((1 - C.rr) * C.d0)} (merah). Peminjam membelanjakannya, penjual mendepositkannya di Bank 2, dan Bank 2 melakukan perkara yang sama. Setiap deposit ialah ${pc(1 - C.rr)} daripada yang sebelumnya.</p>
      <p>Selepas ${C.n} bank, deposit baharu berjumlah ${$(M.SUM_N)}; jika diteruskan selama-lamanya ia mencapai ${$(C.d0)} × 1/${C.rr} = ${$(M.MAXD)}, manakala rizab yang disimpan berjumlah ${$(C.d0)} yang asal.</p>
      <p>Bab ini ialah AP Macroeconomics Unit 4: aset yang dipegang orang dan kadar faedah yang diperoleh (4.1–4.2), apa itu wang dan bagaimana ia dikira (4.3), bagaimana bank mengembangkannya (4.4), pasaran wang dan bagaimana Federal Reserve menetapkan kadar faedah (4.5–4.6), dan pasaran dana boleh pinjam yang menghubungkan simpanan dengan pelaburan (4.7).</p>`,
    cam: { target: [ST.chain - 2.8, -0.4, 0], az: -16, el: 9, dist: 42 }, lit: 'banks', look: {}, scene: 'chain',
    fig: "Deposit, dipinjamkan dan didepositkan semula",
  },
  {
    kicker: '4.1', title: "Aset kewangan", sub: "kecairan, pulangan dan risiko",
    body: `
      <p class="lede"><b>Aset kewangan</b> ialah tuntutan ke atas pendapatan atau nilai masa depan: wang, deposit bank, bon, saham.</p>
      <p><b>Kecairan</b> ialah betapa mudahnya aset ditukar menjadi wang untuk dibelanjakan, tanpa kehilangan nilai. Wang ialah aset yang paling cair. Deposit hampir sama cair. Bon atau saham boleh dijual, tetapi harganya mungkin telah berubah semasa anda menjualnya.</p>
      <p><b>Kadar pulangan</b> ialah apa yang diperoleh aset, sebagai peratusan harganya. <b>Risiko</b> ialah betapa tidak pastinya pulangan itu. Orang memegang aset berisiko lebih tinggi hanya jika mereka menjangka pulangan lebih tinggi, dan mengorbankan pulangan untuk memegang aset cair. Rajah menyusun empat aset (kedudukan, bukan data): kecairan berkurang apabila risiko dan pulangan dijangka meningkat.</p>
      <p><b>Bon</b> ialah pinjaman: pembeli meminjamkan kepada firma atau kerajaan, yang berjanji membayar faedah tetap dan nilai muka semula pada tarikh matang. <b>Saham</b> ialah pemilikan: sebahagian daripada keuntungan firma, tanpa sebarang bayaran yang dijanjikan.</p>
      <p>Tunai tidak memperoleh faedah. Jadi <b>kadar faedah ialah kos peluang memegang wang</b>: apa yang anda korbankan dengan menyimpan kekayaan sebagai wang dan bukan dalam aset berfaedah. Itulah sebabnya orang memegang kurang wang apabila kadar tinggi (4.5).</p>`,
    cam: { target: [ST.assets, -0.4, 0], az: -10, el: 12, dist: 40 }, lit: 'assetbars', look: {}, scene: 'assets',
    fig: "Empat aset, disusun mengikut kedudukan",
  },
  {
    kicker: '4.1', title: "Harga bon dan kadar faedah", sub: "jongkang-jongket",
    body: `
      <p class="lede">Apabila kadar faedah pasaran naik, harga bon sedia ada jatuh; apabila kadar turun, harga bon naik.</p>
      <p>Ambil sebuah bon hipotetikal satu tahun, diterbitkan pada harga ${$(Bd.face)} ketika kadar pasaran ialah ${pc(Bd.coupon / Bd.face)}: dalam setahun ia membayar balik ${$(Bd.face)} serta faedah ${$(Bd.coupon)}, iaitu ${$(Bd.face + Bd.coupon)} keseluruhannya.</p>
      <p>Kini kadar pasaran naik kepada 8%. Bon baharu ${$(Bd.face)} membayar ${$(Bd.face * 0.08)}, jadi tiada sesiapa akan membayar ${$(Bd.face)} untuk bon lama itu. Harganya jatuh sehingga ia juga memperoleh 8%: ${$(Bd.face + Bd.coupon)} ÷ 1.08 = ${$(P8, 2)}. Jika kadar turun kepada 2%, bon lama itu lebih bernilai: ${$(Bd.face + Bd.coupon)} ÷ 1.02 = ${$(P2, 2)}.</p>
      <p>Rajah ini menyorot kadar pasaran daripada ${pc(Bd.lo)} kepada ${pc(Bd.hi)}: harga menurun di sepanjang lengkung, dan jungkat-jungkit condong. Bayaran yang dijanjikan bon tidak pernah berubah; hanya apa yang sanggup dibayar oleh orang untuknya yang berubah.</p>
      <p>Hubungan yang sama berlaku sebaliknya. Apabila ramai pembeli membida bon, harga bon naik dan kadar faedah yang diperoleh turun. Beginilah pembelian bon oleh Fed menurunkan kadar faedah (4.6).</p>
    `,
    cam: { target: [ST.bond, -0.8, 0], az: -8, el: 6, dist: 36 }, lit: 'bondnow', look: {}, scene: 'bond',
    fig: "Harga bon berbanding kadar faedah",
  },
  {
    kicker: '4.2', title: "Kadar faedah nominal dan benar", sub: "apa yang diambil semula oleh inflasi",
    body: `
      <p class="lede"><b>Kadar faedah nominal</b> ialah kadar yang dinyatakan pada pinjaman, dalam dolar. <b>Kadar faedah benar</b> ialah apa yang dapat dibeli selepas inflasi: benar = nominal − inflasi.</p>
      <p>Sebuah pinjaman hipotetikal ditulis pada ${pc(R.i)}. Pemberi pinjaman dan peminjam sama-sama menjangka inflasi ${pc(R.pe)}, jadi mereka menjangka kadar benar ${pc(R.i)} − ${pc(R.pe)} = ${pc(M.REAL_EXP)}. Pemberi pinjaman memasukkan inflasi yang dijangka ke dalam kadar nominal yang mereka minta.</p>
      <p>Rajah ini membenarkan inflasi sebenar berubah. Pada ${pc(R.pe)} kadar benar ialah ${pc(M.REAL_EXP)} yang dijangka kedua-duanya. Pada 6% ia ialah ${pc(M.realRate(R.i, 0.06))}; pada 9% ia ialah ${pc(M.realRate(R.i, 0.09))}: pemberi pinjaman dibayar balik dengan dolar yang membeli lebih sedikit daripada yang dipinjamkannya.</p>
      <p>Jadi <b>inflasi tidak dijangka</b> memindahkan kuasa beli daripada pemberi pinjaman kepada peminjam apabila kadar nominal tetap: <b>peminjam untung, pemberi pinjaman rugi</b>. Inflasi yang lebih rendah daripada jangkaan berlaku sebaliknya. Inflasi yang dijangka sepenuhnya tidak merugikan sesiapa, kerana ia sudah diambil kira dalam harga.</p>
      <p>Pasaran wang (4.5) menetapkan kadar nominal; pasaran dana boleh pinjam (4.7), dan keputusan pelaburan, bergantung pada kadar benar.</p>
    `,
    cam: { target: [ST.real - 0.1, 0.9, 0], az: -10, el: 6, dist: 32 }, lit: 'realrate', look: {}, scene: 'real',
    fig: "Nominal, inflasi, benar",
  },
  {
    kicker: '4.3', title: "Apakah wang itu", sub: "fungsinya, serta M1 dan M2",
    body: `
      <p class="lede"><b>Wang</b> ialah sebarang aset yang diterima umum sebagai bayaran. Ia melakukan tiga tugas: <b>pengantara pertukaran</b>, <b>unit akaun</b> dan <b>penyimpan nilai</b>.</p>
      <p>Sebagai pengantara pertukaran, ia menghapuskan keperluan barter terhadap persetujuan keinginan dua hala. Sebagai unit akaun, ia ialah ukuran untuk menyebut harga. Sebagai penyimpan nilai, ia membawa kuasa beli ke masa depan, walaupun inflasi menghakisnya.</p>
      <p><b>Wang komoditi</b> mempunyai nilai tersendiri, seperti emas. <b>Wang fiat</b> bernilai kerana kerajaan mengisytiharkannya mata wang sah dan orang menerimanya; dolar AS ialah wang fiat.</p>
      <p>Federal Reserve mengira bekalan wang dengan dua cara. <b>M1</b> ialah mata wang yang dipegang orang ramai, deposit permintaan (akaun semasa) dan deposit cair yang lain. <b>M2</b> ialah M1 tambah deposit berjangka kecil (di bawah $100,000) dan dana pasaran wang runcit: <b>hampir wang</b>, kurang cair tetapi cepat ditukar kepada M1.</p>
      <p>Sejak ${M.FED.savingsInM1} Fed mengira <b>deposit simpanan dalam M1</b>, selepas ia menghapuskan had pengeluaran bulanan yang membezakannya; banyak buku lama menyenaraikannya dalam M2 sahaja. Walau bagaimanapun, ia termasuk dalam M2. Kad kredit bukan wang: pembelian dengan kad ialah pinjaman, yang dibayar balik dengan wang.</p>
      ${mstockTable}
      <p>Siaran H.6 Federal Reserve pada ${S.released}, angka untuk ${S.month}, dilaraskan secara bermusim: M1 ialah ${pc(M.M1_SHARE)} daripada M2.</p>
    `,
    cam: { target: [ST.mstock - 0.3, 0.2, 0], az: -14, el: 8, dist: 38 }, lit: 'm1', look: {}, scene: 'mstock',
    fig: "M1 di dalam M2",
  },
  {
    kicker: '4.4', title: "Kunci kira-kira bank", sub: "akaun-T dan rizab pecahan",
    body: `
      <p class="lede"><b>Akaun-T</b> sesebuah bank menyenaraikan <b>asetnya</b> (apa yang dimiliki atau terhutang kepadanya) di sebelah kiri dan <b>liabilitinya</b> (apa yang terhutang olehnya) serta ekuiti pemilik di sebelah kanan.</p>
      <p>Aset bank ialah <b>rizabnya</b> (tunai dalam bilik kebal dan depositnya di Fed), pinjamannya dan bon yang dipegangnya. Liabiliti utamanya ialah deposit pelanggan: wang yang terhutang kepada mereka apabila diminta.</p>
      <p>Bank menyimpan hanya sebahagian deposit sebagai rizab: <b>perbankan rizab pecahan</b>. <b>Rizab diperlukan</b> = nisbah rizab × deposit. Rizab melebihi itu ialah <b>rizab lebihan</b>, dan sebuah bank boleh meminjamkan rizab lebihannya.</p>
      <p>Seorang pelanggan mendepositkan ${$(T.dep)} tunai, dengan nisbah rizab hipotetikal ${pc(T.rr)}:</p>
      ${tacctTable}
      <p>Bank meminjamkan ${$(T.exc)} rizab lebihannya. Deposit itu sendiri tidak mengubah bekalan wang: ${$(T.dep)} mata wang menjadi ${$(T.dep)} deposit, kedua-duanya dalam M1. Pinjaman ${$(T.exc)} itu ialah wang baharu.</p>
      <p>Di Amerika Syarikat, Fed mengurangkan nisbah keperluan rizab kepada <b>0% berkuat kuasa ${M.FED.rrSince}</b>, jadi tiada bank kini mempunyai rizab diperlukan. Peperiksaan AP masih menanyakan tentang keperluan rizab, dengan nisbah hipotetikal seperti ini, kerana logik pengganda (halaman seterusnya) bergantung padanya.</p>
    `,
    cam: { target: [ST.tacct - 0.4, 0, 0], az: -10, el: 8, dist: 40 }, lit: 'resv', look: {}, scene: 'tacct',
    fig: "Deposit $1,000 pada akaun-T",
  },
  {
    kicker: '4.4', title: "Bagaimana bank mengembangkan bekalan wang", sub: "pengganda wang",
    body: `
      <p class="lede">Pinjaman satu bank menjadi deposit bank lain, jadi sistem perbankan boleh menukar rizab baharu kepada deposit berkali ganda.</p>
      <p>Fed membeli bon bernilai ${$(C.d0)} daripada seorang peniaga, yang mendepositkan bayaran itu di Bank 1. Deposit ${$(C.d0)} itu ialah wang baharu. Dengan nisbah rizab ${pc(C.rr)}, Bank 1 menyimpan ${$(C.rr * C.d0)} dan meminjamkan ${$((1 - C.rr) * C.d0)}, yang menjadi deposit Bank 2, dan seterusnya: ${$(C.d0)} + ${$(M.dep(1))} + ${$(M.dep(2))} + …</p>
      <p>Jumlahnya ialah ${$(C.d0)} × 1/${C.rr}. <b>Pengganda wang</b> ialah 1 ÷ nisbah rizab = ${M.MULT}. Dalam rajah, bar mengecil sebanyak ${pc(1 - C.rr)} setiap kali; jumlah keseluruhan menghampiri ${$(M.MAXD)} sementara semua rizab yang disimpan berjumlah ${$(C.d0)} yang dimasukkan oleh Fed.</p>
      <p><b>Perubahan maksimum dalam deposit</b> = rizab lebihan × pengganda wang. Perhatikan di mana dolar pertama berada:</p>
      <p>Fed membeli bon daripada orang ramai: deposit naik ${$(C.d0)} serta-merta, tambah ${$((1 - C.rr) * C.d0)} × ${M.MULT} = ${$((1 - C.rr) * C.d0 * M.MULT)} lagi: sehingga ${$(M.MAXD)}. Fed membeli bon daripada sebuah bank: rizabnya naik ${$(C.d0)}, semuanya lebihan: sehingga ${$(C.d0 * M.MULT)}. Seseorang mendepositkan ${$(C.d0)} tunai: bekalan wang tidak berubah pada mulanya, dan pinjaman boleh menambah sehingga ${$((1 - C.rr) * C.d0 * M.MULT)}.</p>
      <p>Itu ialah maksimum. Apabila bank menyimpan rizab lebihan atau peminjam menyimpan sebahagian tunai, kurang yang didepositkan semula dan pengganda sebenar lebih kecil. Tanpa keperluan rizab sejak 2020, pengganda mudah tidak menggambarkan AS hari ini; ia kekal sebagai model peperiksaan.</p>
    `,
    cam: { target: [ST.chain - 2.8, -0.4, 0], az: -4, el: 4, dist: 42 }, lit: 'totals', look: {}, scene: 'chain',
    fig: "Pengganda wang",
  },
  {
    kicker: '4.5', title: "Pasaran wang", sub: "kadar faedah nominal",
    body: `
      <p class="lede">Dalam <b>pasaran wang</b>, permintaan wang dan penawaran wang menetapkan <b>kadar faedah nominal</b>.</p>
      <p><b>Permintaan wang</b> (<i>MD</i>) menurun ke bawah. Orang memegang wang untuk <b>transaksi</b> dan sebagai <b>aset</b>. Kadar faedah ialah kos lepas memegangnya: pada kadar lebih tinggi orang memegang kurang wang dan lebih banyak bon.</p>
      <p><b>Penawaran wang</b> (<i>MS</i>) adalah menegak: bank pusat menetapkannya, walau apa pun kadar faedah.</p>
      <p>Tempat keduanya bersilang ialah kadar keseimbangan, di sini ${p2(M.MM_I0)} (nombor hipotetikal). Di bawahnya, orang mahu lebih banyak wang daripada yang ada; mereka menjual bon, harga bon jatuh, dan kadar naik semula. Di atasnya, mereka membeli bon, dan kadar turun.</p>
      <p>Rajah ini menganjak <i>MS</i> ke kanan, seperti apabila Fed membeli bon: kadar turun kepada ${p2(I_LO)}. Anjakkan ke kiri (Fed menjual bon) dan kadar naik.</p>
    `,
    cam: { target: [ST.mm - 0.2, -0.2, 0], az: -6, el: 4, dist: 31 }, lit: 'ms', look: { md: 0 }, scene: 'mm',
    fig: "Pasaran wang",
  },
  {
    kicker: '4.5', title: "Apabila permintaan wang beralih", sub: "harga, output dan kadar",
    body: `
      <p class="lede">Permintaan wang beralih apabila orang memerlukan lebih banyak atau kurang wang pada kadar faedah yang sama.</p>
      <p>Permintaan transaksi untuk wang bergantung pada <b>KDNK nominal</b>. <b>Aras harga</b> yang lebih tinggi atau <b>KDNK benar</b> yang lebih tinggi bermaksud lebih banyak perbelanjaan untuk dibayar, jadi <i>MD</i> beralih ke kanan; dengan bekalan wang tetap, kadar faedah nominal naik (di sini kepada ${p2(M.MM_IHI)}). Kejatuhan salah satunya mengalihkan <i>MD</i> ke kiri dan kadar turun.</p>
      <p>Perubahan cara orang membayar juga penting: apabila lebih mudah menyimpan kekayaan dalam aset lain dan bertukar dengan cepat (pindahan dalam talian, kad), orang memegang kurang wang, dan <i>MD</i> beralih ke kiri.</p>
      <p>Perubahan pada kadar faedah itu sendiri ialah pergerakan di sepanjang <i>MD</i>, bukan anjakan.</p>
      <p>Bacalah graf dengan bertanya apa yang bergerak: <i>MS</i> ke kanan atau <i>MD</i> ke kiri menurunkan kadar; <i>MS</i> ke kiri atau <i>MD</i> ke kanan menaikkannya.</p>
    `,
    cam: { target: [ST.mm - 0.2, -0.2, 0], az: -6, el: 4, dist: 31 }, lit: 'md', look: { md: 1 }, scene: 'mm',
    fig: "Permintaan wang beralih",
  },
  {
    kicker: '4.6', title: "Dasar monetari", sub: "daripada pasaran wang kepada permintaan agregat",
    body: `
      <p class="lede"><b>Dasar monetari</b> ialah penggunaan kadar faedah dan bekalan wang oleh bank pusat untuk menstabilkan harga dan output. Di AS ia ditetapkan oleh Jawatankuasa Pasaran Terbuka Persekutuan Federal Reserve.</p>
      <p>Kadar dasar Fed ialah <b>kadar dana persekutuan</b>, kadar yang dikenakan bank sesama mereka untuk pinjaman rizab semalaman; Jawatankuasa menetapkan julat sasaran untuknya.</p>
      <p>Dalam kemelesetan, dasar <b>mengembang</b>: Fed membeli bon, bekalan wang naik, kadar nominal turun (di sini ${p2(M.MM_I0)} → ${p2(I_LO)}). Pinjaman yang lebih murah meningkatkan pelaburan (di sini ${M.inv(M.MM_I0).toFixed(1)} → ${M.inv(I_LO).toFixed(1)}, dalam $ bilion) dan penggunaan yang sensitif terhadap faedah. <b>AD beralih ke kanan</b>: KDNK benar naik ke arah guna tenaga penuh, dan aras harga naik.</p>
      <p>Terhadap inflasi, dasar <b>mengecut</b> menjalankan rantai itu secara terbalik: jual bon, kadar naik, pelaburan turun, AD ke kiri.</p>
      <p>Dalam peperiksaan, tulis seluruh rantai: alat → bekalan wang (atau kadar) → kadar faedah → pelaburan → AD → KDNK benar dan aras harga.</p>
    `,
    cam: { target: [ST.policy + 0.2, -0.2, 0], az: -4, el: 4, dist: 42 }, lit: 'pinv', look: {}, scene: 'policy',
    fig: "Kadar, pelaburan, permintaan agregat",
  },
  {
    kicker: '4.6', title: "Dasar dengan rizab terhad", sub: "tiga alat",
    body: `
      <p class="lede">Apabila rizab terhad, Fed menggerakkan kadar dana persekutuan dengan mengubah kuantiti rizab.</p>
      <p>Dalam <b>pasaran rizab</b>, permintaan bank terhadap rizab menurun ke bawah. Dengan rizab yang terhad, Fed mengekalkan penawaran pada bahagian yang curam, jadi perubahan kecil dalam penawaran menggerakkan kadar. Rajah menggerakkan penawaran ke kanan (kadar jatuh kepada ${p2(M.RS_LIM[1])}) dan ke kiri (kadar naik kepada ${p2(M.RS_LIM[2])}), dengan nombor hipotesis.</p>
      <p>Tiga alat mengubah penawaran wang dengan cara ini.</p>
      <p><b>Operasi pasaran terbuka</b>: Fed membeli bon kerajaan untuk menambah rizab (ekspansionari) atau menjualnya untuk mengurangkan rizab (kontraksionari). Fed paling kerap menggunakan alat ini.</p>
      <p><b>Kadar diskaun</b>: kadar yang dikenakan Fed kepada bank untuk pinjaman rizab (kini kadar kredit primarinya). Menurunkannya menjadikan rizab lebih murah untuk dipinjam: ekspansionari.</p>
      <p><b>Keperluan rizab</b>: menurunkannya menukar rizab yang diperlukan kepada rizab berlebihan dan menaikkan pengganda wang: ekspansionari. Menaikkannya bersifat kontraksionari. (Di AS ia ialah 0% sejak ${M.FED.rrSince}.)</p>
    `,
    cam: { target: [ST.reserves + 0.2, -0.3, 0], az: -6, el: 4, dist: 32 }, lit: 'rsupply', look: { ample: 0 }, scene: 'reserves',
    fig: "Pasaran rizab: terhad",
  },
  {
    kicker: '4.6', title: "Dasar dengan rizab yang mencukupi", sub: "kadar ditadbir",
    body: `
      <p class="lede">Sejak krisis kewangan 2008, Fed membekalkan rizab secara berlimpah, dan mengemudi kadar melalui apa yang dibayarnya, bukan melalui jumlah rizab.</p>
      <p>Fed membayar <b>faedah ke atas baki rizab</b> (IORB). Tiada bank yang akan meminjamkan rizab semalaman dengan kadar kurang daripada yang dibayar Fed untuk menyimpannya, jadi permintaan terhadap rizab menjadi mendatar pada kadar IORB. Pada 2019, Jawatankuasa menyatakan bahawa ia akan terus melaksanakan dasar dengan bekalan rizab yang <b>berlimpah</b>.</p>
      <p>Dengan rizab yang berlimpah, penawaran terletak jauh pada bahagian mendatar. Rajah menggerakkannya ke kanan dan kembali: kadar dana persekutuan tidak berubah. Operasi pasaran terbuka tidak lagi menetapkan kadar dari hari ke hari.</p>
      <p>Sebaliknya Fed menggunakan <b>kadar ditadbir</b>. Ia menggerakkan kadar IORB, bahagian mendatar bergerak, dan kadar dana persekutuan bergerak bersamanya (di sini, dengan kadar hipotesis, ${p2(RS.iorb)} → ${p2(RS.iorb - RS.cut)}). Kemudahan <b>perjanjian belian semula songsang semalaman</b> (ON RRP), yang terbuka kepada pemberi pinjaman seperti dana pasaran wang yang tidak boleh memperoleh IORB, menetapkan lantai bagi kadar. Kadar diskaun (kredit primari), iaitu yang dikenakan Fed kepada bank untuk meminjam, ditetapkan pada bahagian atas julat sasaran sejak Mac 2020: jika kadar pasaran naik melebihinya, bank boleh meminjam daripada Fed, jadi ia membantu menghalang kadar naik melepasi julat.</p>
      <p>Kadar IORB tunggal berkuat kuasa ${M.FED.iorbSince}, menggantikan kadar berasingan bagi rizab diperlukan dan rizab berlebihan. Rantaian dasar daripada kadar kepada AD (4.6) adalah sama dalam kedua-dua keadaan.</p>
    `,
    cam: { target: [ST.reserves + 0.2, -0.3, 0], az: -6, el: 4, dist: 32 }, lit: 'admin', look: { ample: 1 }, scene: 'reserves',
    fig: "Pasaran rizab: mencukupi",
  },
  {
    kicker: '4.7', title: "Pasaran dana boleh pinjam", sub: "menyimpan, meminjam dan kadar faedah benar",
    body: `
      <p class="lede">Dalam <b>pasaran dana boleh pinjam</b>, penyimpan membekalkan dana dan peminjam memintanya, dan <b>kadar faedah benar</b> menyamakan kedua-duanya.</p>
      <p><b>Penawaran</b> ialah simpanan: oleh isi rumah, firma, kerajaan yang mempunyai lebihan, dan warga asing yang meminjamkan di sini. Ia melengkung ke atas: kadar benar yang lebih tinggi menarik lebih banyak simpanan. <b>Permintaan</b> ialah pinjaman: firma untuk pelaburan, dan kerajaan untuk menampung defisit. Ia menurun ke bawah: lebih sedikit projek yang berbaloi pada kadar yang lebih tinggi.</p>
      <p>Kerajaan yang mengalami defisit meminjam lebih banyak: <b>permintaan meningkat</b>. Dalam rajah (nombor hipotesis, $ bilion) kadar benar naik daripada ${lfr(M.LF0.r)} kepada ${lfr(M.LF1.r)}, dan pinjaman meningkat daripada ${LFq(M.LF0.q)} kepada ${LFq(M.LF1.q)}. Pinjaman swasta pada kadar yang lebih tinggi jatuh daripada ${LFq(M.LF0.q)} kepada ${LFq(M.LF_PRIV)}: ${LFq(M.LF0.q - M.LF_PRIV)} pelaburan <b>tersingkir</b>. Pelaburan yang kurang sekarang bermakna modal yang kurang, dan pertumbuhan yang lebih perlahan, kemudian.</p>
      <p>Sesetengah buku melukis defisit sebagai simpanan awam yang berkurang, iaitu penawaran jatuh; kadar benar naik dalam kedua-dua cara. Lebih banyak simpanan swasta, atau aliran masuk modal, menganjak penawaran ke kanan dan menurunkan kadar; kredit cukai pelaburan, atau keyakinan tentang keuntungan, menganjak permintaan ke kanan dan menaikkannya.</p>
      <p>Pasaran wang menetapkan kadar nominal dalam jangka pendek; dana boleh pinjam menetapkan kadar benar yang direspons oleh simpanan dan pelaburan.</p>
    `,
    cam: { target: [ST.lf - 0.3, -0.2, 0], az: -6, el: 4, dist: 31 }, lit: 'lfd', look: {}, scene: 'lf',
    fig: "Dana boleh pinjam dan defisit",
  },
];

const chainN = s => M.chainN(M.U(s, 'chain'));
export const PLATES = {
  banks: { text: `Setiap bank menyimpan ${pc(C.rr)} daripada deposit barunya sebagai rizab (biru) dan meminjamkan bakinya (merah), yang dibelanjakan dan didepositkan di bank seterusnya. Setiap bar ialah ${pc(1 - C.rr)} daripada bar sebelumnya.`, facts: s => [["bank setakat ini", `${Math.min(C.n, Math.floor(chainN(s)))} of ${C.n}`], ["deposit pertama", $(C.d0)], ["nisbah rizab", pc(C.rr)]] },
  loan: { text: "Pinjaman meninggalkan satu bank sebagai perbelanjaan dan tiba di bank seterusnya sebagai deposit. Wang dicipta apabila ia dipinjamkan, bukan apabila ia dicetak.", facts: () => [["pinjaman daripada Bank 1", $(M.dep(1))], ["pinjaman daripada Bank 2", $(M.dep(2))]] },
  totals: { text: `Semua deposit baharu setakat ini (merah), menuju ${$(C.d0)} × 1/${C.rr}, dan semua rizab yang disimpan (biru), menuju ${$(C.d0)} yang mula-mula dimasukkan.`, facts: s => [["deposit setakat ini", $(M.depSoFar(chainN(s)))], ["rizab setakat ini", $(C.rr * M.depSoFar(chainN(s)))], ["pengganda wang", `1/${C.rr} = ${M.MULT}`], ['limit', $(M.MAXD)]] },
  shelf: { text: "Empat aset kewangan, daripada yang paling cair kepada yang paling kurang cair. Satu kedudukan untuk menunjukkan pertukaran ganti, bukan data yang diukur.", facts: () => M.ASSETS.map((a, i) => [`${i + 1}`, a.name]) },
  assetbars: { text: "Biru: kecairan, betapa mudahnya aset menjadi wang yang boleh dibelanjakan tanpa kerugian. Merah: risiko dan pulangan jangkaan. Untuk mendapat lebih banyak, orang menerima kecairan yang lebih rendah dan risiko yang lebih tinggi.", facts: () => [["paling cair", M.ASSETS[0].name], ["pulangan jangkaan tertinggi", M.ASSETS[3].name]] },
  pick: { text: "Aset yang sedang dilihat oleh rajah.", facts: s => { const k = M.assetsAt(M.U(s, 'assets')).k; return [['asset', k >= 0 ? M.ASSETS[k].name : '—']]; } },
  pricecurve: { text: `Nilai bon yang membayar ${$(Bd.face + Bd.coupon)} dalam setahun pada hari ini bagi setiap kadar pasaran: ${$(Bd.face + Bd.coupon)} ÷ (1 + kadar). Ia jatuh apabila kadar naik.`, facts: () => [["pada 2%", $(P2, 2)], ["pada 5%", $(Bd.face)], ["pada 8%", $(P8, 2)]] },
  bondnow: { text: "Harga bon lama pada kadar pasaran hari ini. Harganya diselaraskan sehingga ia memperoleh kadar pasaran, seperti mana-mana bon baharu.", facts: s => { const i = M.bondI(M.U(s, 'bond')); return [["kadar pasaran", pc(i, 1)], ['price', $(M.bondPrice(i), 2)], ["hasilnya", pc(M.bondYield(M.bondPrice(i)), 1)]]; } },
  seesaw: { text: "Kadar faedah dan harga bon pada jongkang-jongket: apabila satu naik, yang lain turun.", facts: s => { const i = M.bondI(M.U(s, 'bond')); return [['rate', pc(i, 1)], ['price', $(M.bondPrice(i), 2)]]; } },
  nominal: { text: "Kadar nominal yang tertulis dalam pinjaman: tetap dalam dolar, apa pun inflasi yang berlaku.", facts: () => [["kadar nominal", pc(R.i)]] },
  inflation: { text: "Inflasi sebenar, yang berubah-ubah; garisan menandakan inflasi yang dijangka kedua-dua pihak apabila mereka bersetuju tentang pinjaman.", facts: s => [['actual', pc(M.realPi(M.U(s, 'real')), 1)], ['expected', pc(R.pe)]] },
  realrate: { text: "Kadar benar: nominal tolak inflasi sebenar. Di bawah garisan jangkaan, pemberi pinjaman rugi dan peminjam untung; di atasnya, sebaliknya.", facts: s => { const pi = M.realPi(M.U(s, 'real')); return [["kadar benar", pc(M.realRate(R.i, pi), 1)], ["kadar benar jangkaan", pc(M.REAL_EXP)]]; } },
  mbase: { text: `Stok wang AS, daripada keluaran H.6 Rizab Persekutuan bertarikh ${S.released}: ${S.month}, dilaraskan secara bermusim.`, facts: () => [['M1', bn(S.m1)], ['M2', bn(S.m2)]] },
  m1: { text: `M1: mata wang yang dipegang orang ramai, deposit permintaan, dan deposit cair lain, yang sejak ${M.FED.savingsInM1} termasuk deposit simpanan.`, facts: () => [['currency', bn(S.cur)], ["deposit permintaan", bn(S.dd)], ["deposit cair lain", bn(S.old)], ['M1', bn(S.m1)]] },
  m2: { text: "M2: semua M1 (merah), campur deposit berjangka kecil dan dana pasaran wang runcit, tolak akaun persaraan (biru): hampir wang.", facts: () => [['M1', bn(S.m1)], ["ditambah dalam M2", bn(S.rest)], ['M2', bn(S.m2)], ["bahagian M1", pc(M.M1_SHARE, 1)]] },
  tframe: { text: "Akaun-T: aset di sebelah kiri, liabiliti dan ekuiti pemilik di sebelah kanan. Di sini, hanya perubahan daripada satu deposit.", facts: () => [['deposit', $(T.dep)], ["nisbah rizab", pc(T.rr)]] },
  liab: { text: "Deposit pelanggan ialah liabiliti: bank berhutang untuk membayarnya semula apabila diminta.", facts: () => [["deposit permintaan", `+${$(T.dep)}`]] },
  resv: { text: "Tunai menjadi rizab. Bahagian yang diperlukan kekal; bahagian berlebihan boleh dipinjamkan, dan apabila dipinjamkan, ia menjadi pinjaman, aset bank.", facts: s => { const a = M.tacctAt(M.U(s, 'tacct')); return [['required', $(T.req)], ['excess', a.lend > 0.5 ? "$0 (dipinjamkan)" : $(T.exc)], ['loans', a.lend > 0.5 ? $(T.exc) : '$0']]; } },
  mmghost: { text: "Lengkung sebelum anjakan.", facts: () => [["kadar sebelum", p2(M.MM_I0)]] },
  ms: { text: "Penawaran wang: menegak, kerana bank pusat menetapkan kuantiti walau apa pun kadar faedah. Ia beralih ke kanan apabila Fed membeli bon.", facts: () => [["kadar selepas MS beralih ke kanan", p2(I_LO)]] },
  md: { text: "Permintaan wang: transaksi campur permintaan aset. Ia menurun ke bawah kerana kadar faedah ialah kos lepas memegang wang; ia beralih mengikut aras harga dan KDNK benar.", facts: () => [["kadar selepas MD beralih ke kanan", p2(M.MM_IHI)]] },
  mmeq: { text: "Keseimbangan: kadar faedah nominal yang pada kadar itu orang mahu memegang tepat sejumlah wang yang ada.", facts: s => { const sh = MM.sh * M.mmShift(M.U(s, 'mm')); return [["MS atau MD beralih sebanyak", sh.toFixed(2)]]; } },
  pmm: { text: "Fed membeli bon: penawaran wang beralih ke kanan dan kadar faedah nominal jatuh.", facts: s => { const q = MM.q0 + MM.sh * M.policyAt(M.U(s, 'policy')).ms; return [["kadar faedah", p2(M.md(q))]]; } },
  pinv: { text: "Permintaan pelaburan: pada kadar faedah yang lebih rendah, lebih banyak projek berbaloi untuk dipinjam. Satu pergerakan di sepanjang lengkung, daripada kadar yang ditetapkan dalam pasaran wang.", facts: () => [['at ' + p2(M.MM_I0), `$${M.inv(M.MM_I0).toFixed(1)} bilion`], ['at ' + p2(I_LO), `$${M.inv(I_LO).toFixed(1)} bilion`]] },
  pad: { text: "Lebih banyak pelaburan (dan penggunaan yang sensitif kepada faedah) menganjak AD ke kanan: KDNK benar naik ke arah guna tenaga penuh, dan aras harga naik.", facts: s => { const y = M.eqY(M.AS.s0 * (1 - M.policyAt(M.U(s, 'policy')).ad)); return [["KDNK benar", `${y.toFixed(1)} (guna tenaga penuh ${M.AS.yf})`], ["tahap harga", M.srasP(y).toFixed(1)]]; } },
  rdemand: { text: "Permintaan bank terhadap rizab: curam apabila rizab terhad, mendatar pada kadar IORB apabila rizab berlimpah.", facts: () => [["kadar IORB", p2(RS.iorb)], ["selepas pemotongan", p2(RS.iorb - RS.cut)]] },
  rsupply: { text: "Penawaran rizab: ditetapkan oleh Fed, kebanyakannya dengan membeli dan menjual sekuriti. Menegak.", facts: () => [["terhad: kadar sebelum", p2(M.RS_LIM[0])]] },
  admin: { text: "Dengan rizab yang berlimpah, Fed menetapkan kadar melalui kadar ditadbirnya: faedah ke atas baki rizab (IORB), dan kadar repo songsang semalaman (ON RRP) sebagai lantai, dalam julat sasaran (berlorek).", facts: () => [["julat sasaran", `${p2(RS.rrp)}–${p2(RS.top)}`], ['IORB', p2(RS.iorb)], ["ON RRP", p2(RS.rrp)], ["selepas pemotongan", `−${RS.cut.toFixed(2)} setiap satu`]] },
  ffr: { text: "Kadar dana persekutuan: tempat penawaran rizab bertemu permintaan.", facts: () => [["rizab terhad", `${p2(M.RS_LIM[2])} to ${p2(M.RS_LIM[1])}`], ["rizab mencukupi", `${p2(RS.iorb)}, atau ${p2(RS.iorb - RS.cut)} selepas pemotongan`]] },
  lfs: { text: "Penawaran dana boleh pinjam: simpanan. Meningkat dengan kadar faedah benar.", facts: () => [["keseimbangan sebelum", `${lfr(M.LF0.r)}, ${LFq(M.LF0.q)} bilion`]] },
  lfd: { text: "Permintaan terhadap dana boleh pinjam: pinjaman untuk pelaburan, dan oleh kerajaan yang mengalami defisit. Defisit menganjaknya ke kanan.", facts: () => [["pinjaman defisit", `${LFq(LF.def)} bn`], ["keseimbangan selepas", `${lfr(M.LF1.r)}, ${LFq(M.LF1.q)} bilion`]] },
  lfeq: { text: "Keseimbangan: kadar faedah benar yang pada kadar itu simpanan sama dengan pinjaman.", facts: s => { const e = M.lfEq(LF.def * M.lfShift(M.U(s, 'lf'))); return [["kadar benar", lfr(e.r)], ['quantity', `${LFq(e.q)} bn`]]; } },
  crowd: { text: "Penyingkiran: pelaburan swasta yang dikorbankan kerana pinjaman kerajaan menaikkan kadar faedah benar.", facts: () => [["pinjaman swasta sebelum", `${LFq(M.LF0.q)} bn`], ['after', `${LFq(M.LF_PRIV)} bn`], ["tersisih", `${LFq(M.LF0.q - M.LF_PRIV)} bn`]] },
};
