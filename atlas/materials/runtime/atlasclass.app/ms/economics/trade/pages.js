// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js; Home and all its numbers are hypothetical.
import * as M from './model.js';
import { ST, NOW } from './world.js';

const f = (x, n = 2) => (x < -1e-12 ? '−' : '') + Math.abs(x).toFixed(n);
const sg = v => (v > 0 ? '+' : v < 0 ? '−' : '') + Math.abs(Math.round(v));
const b = v => `$${Math.abs(v)} bilion`;
const pc = (x, n = 0) => `${(100 * Math.abs(x)).toFixed(n)}%`;
const V = M.BOPV, E0 = M.E0, ED = M.ED, ES = M.ES;
const eu = e => `€${e.toFixed(2)}`, us = v => `$${v.toFixed(2)}`;
// the ledger as a table
const bopTable = `<table class="data"><tr><th>Home, satu tahun (bilion dolar)</th><th>kredit +</th><th>debit −</th></tr>
  ${M.BOP.map(e => `<tr><td>${e.name}</td><td>${e.v > 0 ? e.v : ''}</td><td>${e.v < 0 ? -e.v : ''}</td></tr>`).join('')}
  <tr><th>akaun semasa (CA)</th><td colspan="2">${sg(M.CA)}</td></tr><tr><th>akaun modal dan kewangan (CFA)</th><td colspan="2">${sg(M.CFA)}</td></tr></table>`;
const Qs1 = M.Qs(M.DISEQ.hi), Qd1 = M.Qd(M.DISEQ.hi), Qs2 = M.Qs(M.DISEQ.lo), Qd2 = M.Qd(M.DISEQ.lo);
const xa = M.exportsAt, ma = M.importsAt, nx = M.nxAt;
const AD_DOWN = M.adEq(M.MULT * nx(ED.e));

export const PAGES = [
  {
    kicker: "Bab 6", title: "Ekonomi terbuka: perdagangan dan kewangan antarabangsa", sub: "imbangan pembayaran, kadar pertukaran dan aliran modal",
    body: `
      <p class="lede">Tiada ekonomi yang tertutup. Ia menjual kepada seluruh dunia, membeli daripadanya, meminjam daripadanya dan memberi pinjaman kepadanya, dan setiap pembayaran itu bertukar daripada satu mata wang kepada mata wang lain.</p>
      <p>Rajah ini ialah rekod satu tahun pembayaran tersebut bagi <b>Home</b>, sebuah ekonomi hipotetikal yang mata wangnya ialah dolar. Wang yang mengalir masuk ialah kredit, ke kanan; wang yang mengalir keluar ialah debit, ke kiri. Home berbelanja lebih di luar negara untuk barangan, perkhidmatan dan pindahan daripada pendapatannya di sana: defisit akaun semasa sebanyak ${b(M.CA)}, merah. Ia menampung jurang itu dengan menjual aset kepada pihak asing: lebihan akaun modal dan kewangan sebanyak ${b(M.CFA)}, biru. Kedua-duanya berjumlah sifar, setiap tahun, bagi setiap negara.</p>
      <p>Bab ini mengikuti aliran wang: <b>imbangan pembayaran</b> (6.1), <b>kadar pertukaran</b> yang meletakkan harga satu mata wang dalam mata wang lain (6.2), pasaran yang menetapkannya (6.3), apa yang menggerakkan pasaran itu (6.4), apa yang dilakukan oleh mata wang yang lebih mahal atau murah terhadap eksport bersih dan permintaan agregat (6.5), dan bagaimana perubahan kadar faedah benar menghantar modal kewangan merentasi sempadan dan menggerakkan seluruh rantaian (6.6).</p>
      <p>Unit ini merangkumi 10–13% peperiksaan AP Macroeconomics. Grafnya, pasaran pertukaran asing, ialah graf yang anda mesti dapat lukis.</p>
    `,
    cam: { target: [ST.bop + 0.4, 0, 0], az: -8, el: 6, dist: 46 }, lit: 'cabar', look: {}, scene: 'bop',
    fig: "Setiap pembayaran, masuk dan keluar",
  },
  {
    kicker: '6.1', title: "Akaun semasa", sub: "perdagangan, pendapatan dan pemindahan",
    body: `
      <p class="lede"><b>Imbangan pembayaran</b> (BOP) merekodkan semua urus niaga sesebuah negara dengan seluruh dunia dalam suatu tempoh, biasanya setahun. Ia mempunyai dua bahagian: akaun semasa dan akaun modal dan kewangan.</p>
      <p>Mana-mana urus niaga yang membawa wang masuk ke negara ialah <b>kredit</b> (+); mana-mana yang menghantar wang keluar ialah <b>debit</b> (−).</p>
      <p><b>Akaun semasa</b> (CA) merekodkan tiga perkara:</p>
      <ul>
        <li><b>Eksport bersih</b> barangan dan perkhidmatan, iaitu <b>imbangan perdagangan</b>: eksport (kredit) ditolak import (debit). Home: ${V.x} − ${-V.m} = ${sg(M.NX0)}, defisit perdagangan.</li>
        <li><b>Pendapatan bersih dari luar negara</b>: faedah, dividen dan gaji yang diperoleh penduduk Home di luar negara, ditolak apa yang diperoleh pihak asing di Home. Home: ${sg(V.inc)}.</li>
        <li><b>Pindahan sehala bersih</b>: bayaran sehala tanpa pembelian, seperti wang yang dihantar pekerja kepada keluarga di luar negara, hadiah dan bantuan asing. Home: ${sg(V.tr)}.</li>
      </ul>
      <p>Jadi akaun semasa Home ialah ${sg(M.NX0)} ${V.inc >= 0 ? '+' : '−'} ${Math.abs(V.inc)} ${V.tr >= 0 ? '+' : '−'} ${Math.abs(V.tr)} = <b>${sg(M.CA)}</b>, satu defisit. Imbangan perdagangan hanyalah sebahagian daripada akaun semasa, dan kedua-duanya boleh berlebihan atau defisit.</p>
      <p>Kelaskan mengikut ke mana wang pergi. Sebuah kedai Perancis membeli jean Home: kredit CA (eksport). Sebuah keluarga Home membeli kereta Jerman: debit CA (import). Seorang pekerja Home menghantar wang kepada ibu bapanya di Mexico: debit CA (pindahan).</p>
    `,
    cam: { target: [ST.bop - 0.2, 1.6, 0], az: -8, el: 6, dist: 38 }, lit: 'caentries', look: {}, scene: 'bop',
    fig: "Perdagangan, pendapatan, pemindahan",
  },
  {
    kicker: '6.1', title: "Akaun modal dan kewangan", sub: "aset yang dibeli dan dijual merentasi sempadan",
    body: `
      <p class="lede"><b>Akaun modal dan kewangan</b> (CFA) merekodkan pemindahan modal kewangan serta pembelian dan penjualan aset antara negara.</p>
      <p>Aset itu ialah saham, bon, deposit bank, hartanah dan seluruh perniagaan (firma asing yang membina kilang ialah <b>pelaburan langsung asing</b>). Tiada barang yang merentasi sempadan, tetapi wang berpindah, jadi peraturan yang sama terpakai:</p>
      <ul>
        <li>Orang asing membeli aset Home: wang mengalir masuk, satu <b>kredit</b>, satu <b>aliran masuk modal kewangan</b>. Bank Jepun yang membeli bon kerajaan Home ialah satu contohnya.</li>
        <li>Penduduk Home membeli aset asing: wang mengalir keluar, satu <b>debit</b>, satu <b>aliran keluar modal kewangan</b>. Firma Home yang membeli sebuah kilang di Mexico ialah satu contohnya.</li>
      </ul>
      <p>Home menjual aset bernilai ${b(V.in)} kepada orang asing dan membeli aset asing bernilai ${b(V.out)}: CFA-nya ialah ${V.in} − ${-V.out} = <b>${sg(M.CFA)}</b>, iaitu lebihan, aliran masuk modal bersih. Defisit CFA ialah aliran keluar bersih.</p>
      <p>Asingkan aset daripada pendapatan yang diperolehinya. Membeli bon asing ialah debit CFA; faedah yang dibayar setiap tahun selepas itu ialah kredit CA (pendapatan dari luar negara).</p>
      <p>Pembelian dan penjualan mata wang asing oleh bank pusat (rizab rasmi) juga ialah transaksi aset: Biro Analisis Ekonomi AS (BEA) merekodkannya dalam akaun kewangan, dan dalam kursus AP, yang imbangan pembayarannya hanya mempunyai CA dan CFA, ia tergolong dalam CFA. BEA melaporkan akaun modal kecil yang berasingan dan akaun kewangan; kursus AP menggabungkannya sebagai satu.</p>
    `,
    cam: { target: [ST.bop - 0.2, -1.6, 0], az: -8, el: 6, dist: 38 }, lit: 'cfaentries', look: {}, scene: 'bop',
    fig: "Aset dijual, aset dibeli",
  },
  {
    kicker: '6.1', title: "Mengapa akaun-akaun seimbang", sub: "CA + CFA = 0",
    body: `
      <p class="lede">Jumlah semua kredit sama dengan jumlah semua debit. Defisit akaun semasa sentiasa diimbangi oleh lebihan akaun modal dan kewangan yang sama saiznya, dan sebaliknya.</p>
      ${bopTable}
      <p>Jumlah kredit Home ialah ${M.CREDITS} dan debitnya ${M.DEBITS}: CA + CFA = ${sg(M.CA)} + ${M.CFA} = 0. Dalam rajah, jumlah berjalan, yang dibawa turun baris demi baris, berakhir di tempat ia bermula, iaitu sifar.</p>
      <p>Mengapa mesti begitu: Home membayar ${b(V.m)} untuk import. Orang asing yang menerima dolar itu mesti melakukan sesuatu dengannya. Mereka membeli eksport Home (kredit CA), atau aset Home (kredit CFA). Dolar yang dibelanjakan untuk aset Home ialah dolar yang tidak dibelanjakan untuk barangannya, jadi lebih banyak Home meminjam dan menjual aset ke luar negara, lebih banyak ia boleh mengimport melebihi eksportnya.</p>
      <p>Untuk mengira: CA = eksport bersih + pendapatan bersih dari luar negara + pemindahan bersih. Oleh sebab CA + CFA = 0, jika soalan memberi CA, CFA ialah negatifnya. Data yang diukur tidak pernah berjumlah tepat sifar: BEA melaporkan percanggahan statistik untuk apa yang terlepas.</p>
      <p>Kes sebenar: Amerika Syarikat mengalami defisit akaun semasa setiap tahun sejak ${M.US.lastSurplus + 1}; pada 2024 ia kira-kira $${(M.US.deficit2024 / 1000).toFixed(1)} trilion (BEA). Ia diimbangi oleh aliran masuk kewangan bersih: orang asing membeli aset AS, seperti bon Perbendaharaan dan saham, secara bersih.</p>
    `,
    cam: { target: [ST.bop + 0.4, -0.2, 0], az: -5, el: 5, dist: 45 }, lit: 'sum', look: {}, scene: 'bop',
    fig: "Kembali kepada sifar",
  },
  {
    kicker: '6.2', title: "Kadar pertukaran", sub: "harga satu mata wang dalam mata wang lain",
    body: `
      <p class="lede">Dalam pasaran pertukaran asing, satu mata wang ditukar dengan mata wang lain. Harga satu mata wang dalam sebutan mata wang yang lain ialah <b>kadar pertukaran</b>.</p>
      <p>Jika satu dolar ditukar dengan ${eu(M.EX.e1)}, kadar pertukaran ialah ${M.EX.e1.toFixed(2)} <b>euro setiap dolar</b>: harga satu dolar, dalam euro. Kadar yang sama dibalikkan ialah harga satu euro dalam dolar: 1 ÷ ${M.EX.e1.toFixed(2)} = ${us(1 / M.EX.e1)} setiap euro. Baca unitnya: mata wang selepas <i>setiap</i> ialah yang sedang diberi harga.</p>
      <p>Sesuatu mata wang <b>menaik nilai</b> apabila ia menjadi lebih bernilai berbanding yang lain: ia membeli lebih banyak. Ia <b>menyusut nilai</b> apabila ia membeli kurang.</p>
      <p>Rajah mengikuti satu tahun hipotesis. Di atas, harga satu dolar naik daripada ${eu(M.eAtMonth(0))} kepada ${eu(M.eAtMonth(6))} dan turun semula: semasa ia naik, dolar menaik nilai. Di bawah, harga satu euro dalam dolar bergerak secara bertentangan: semasa dolar menaik nilai, euro menyusut nilai. Satu mata wang tidak boleh menaik nilai berbanding yang lain tanpa yang lain menyusut nilai terhadapnya.</p>
      <p>Apabila kedua-dua mata wang terapung, seperti dolar dan euro, harga ini ditentukan oleh permintaan dan penawaran dalam pasaran pertukaran asing (6.3), dan berubah dari minit ke minit.</p>
    `,
    cam: { target: [ST.rate - 0.6, -0.2, 0], az: -4, el: 4, dist: 38 }, lit: 'eur', look: {}, scene: 'rate',
    fig: "Dolar dalam euro, euro dalam dolar",
  },
  {
    kicker: '6.2', title: "Mengira dengan kadar pertukaran", sub: "harga merentasi sempadan, dan sejauh mana sesuatu mata wang bergerak",
    body: `
      <p class="lede">Untuk meletakkan harga barang dalam mata wang lain, darab atau bahagi dengan kadar pertukaran, mengikut keperluan unit.</p>
      <p>Seluar jean Home berharga $${M.TAGS.usGood}. Bagi orang Eropah, pada ${eu(M.EX.e1)} setiap dolar, harganya $${M.TAGS.usGood} × ${M.EX.e1.toFixed(2)} €/$ = ${eu(M.inEuros(M.TAGS.usGood, M.EX.e1))}. Jika dolar menaik nilai kepada ${eu(M.EX.e2)}, seluar jean yang sama berharga ${eu(M.inEuros(M.TAGS.usGood, M.EX.e2))}.</p>
      <p>Sebiji keju Eropah berharga €${M.TAGS.euGood}. Bagi pembeli Home, pada ${eu(M.EX.e1)} setiap dolar, harganya €${M.TAGS.euGood} ÷ ${M.EX.e1.toFixed(2)} €/$ = ${us(M.inDollars(M.TAGS.euGood, M.EX.e1))}; selepas dolar menaik nilai, ${us(M.inDollars(M.TAGS.euGood, M.EX.e2))}.</p>
      <p>Jadi dolar yang menaik nilai menjadikan barangan Home lebih mahal di luar negara dan barangan asing lebih murah di Home: tag merah naik manakala tag biru turun. Itulah keseluruhan 6.5 dalam satu baris.</p>
      <p><b>Berapa banyak ia bergerak?</b> Dolar berubah daripada ${eu(M.EX.e1)} kepada ${eu(M.EX.e2)}: ia menaik nilai sebanyak (${M.EX.e2.toFixed(2)} − ${M.EX.e1.toFixed(2)}) ÷ ${M.EX.e1.toFixed(2)} = ${pc(M.pctChange(M.EX.e1, M.EX.e2))}. Euro berubah daripada ${us(1 / M.EX.e1)} kepada ${us(1 / M.EX.e2)}: ia menyusut nilai sebanyak ${pc(M.pctChange(1 / M.EX.e1, 1 / M.EX.e2))}. Kedua-dua peratusan berbeza, kerana setiap satu diukur daripada harga permulaannya sendiri.</p>
    `,
    cam: { target: [ST.rate + 0.8, -0.6, 0], az: 6, el: 5, dist: 40 }, lit: 'tags', look: {}, scene: 'rate',
    fig: "Dua tanda harga",
  },
  {
    kicker: '6.3', title: "Pasaran pertukaran asing", sub: "permintaan dan penawaran sesuatu mata wang",
    body: `
      <p class="lede"><b>Pasaran pertukaran asing</b> ialah tempat mata wang didagangkan. Lukis graf pasaran bagi satu mata wang seperti pasaran lain, dengan harganya, dalam mata wang yang lain, pada paksi menegak.</p>
      <p>Pasaran untuk dolar: paksi menegak ialah harga satu dolar, <b>euro setiap dolar</b>; paksi mengufuk ialah <b>kuantiti dolar</b>.</p>
      <ul>
        <li><b>Permintaan untuk dolar</b> timbul daripada permintaan terhadap barangan, perkhidmatan dan aset kewangan Home. Orang Eropah yang membeli seluar jean atau bon Home mesti membeli dolar dahulu. Ia melengkung ke bawah: semakin murah dolar, semakin murah barangan dan aset Home bagi orang Eropah, dan semakin banyak dolar yang mereka mahu.</li>
        <li><b>Penawaran dolar</b> timbul daripada penduduk Home yang membuat pembayaran dalam mata wang lain. Untuk membeli keju atau bon Eropah, pembeli Home menjual dolar untuk euro. Ia melengkung ke atas: semakin mahal dolar, semakin murah barangan Eropah bagi Home, dan semakin banyak dolar ditawarkan.</li>
      </ul>
      <p>Bagi Home, kedua-duanya bersilang pada <i>e</i>* = ${eu(E0.e)} setiap dolar, dengan ${b(E0.q)} didagangkan.</p>
      <p>Dalam peperiksaan, labelkan segalanya: kedua-dua paksi (menamakan kedua-dua mata wang), <i>D</i><sub>$</sub> dan <i>S</i><sub>$</sub>, serta kadar dan kuantiti keseimbangan, <i>e</i><sub>1</sub> dan <i>Q</i><sub>1</sub>. Contoh College Board sendiri melukis pasaran untuk euro: dolar setiap euro berbanding kuantiti euro.</p>
    `,
    cam: { target: [ST.fx, 0, 0], az: -4, el: 4, dist: 31 }, lit: 'dd', look: {}, scene: 'fx',
    fig: "Pasaran dolar",
  },
  {
    kicker: '6.3', title: "Keseimbangan dalam pasaran pertukaran asing", sub: "lebihan dan kekurangan sesuatu mata wang",
    body: `
      <p class="lede">Pada <b>kadar pertukaran keseimbangan</b>, kuantiti mata wang yang diminta sama dengan kuantiti yang ditawarkan. Pada kadar lain terdapat lebihan atau kekurangan, dan kadar bergerak sehingga ia hilang.</p>
      <p>Andaikan dolar didagangkan pada ${eu(M.DISEQ.hi)}. Penduduk Home akan menawarkan ${b(Qs1)} untuk euro, tetapi orang Eropah hanya mahu ${b(Qd1)}: <b>lebihan</b> sebanyak ${b(Qs1 - Qd1)}, jurang merah. Penjual dolar menerima lebih sedikit euro bagi setiap satu, dan kadar jatuh kepada ${eu(E0.e)}.</p>
      <p>Pada ${eu(M.DISEQ.lo)}, orang Eropah mahu ${b(Qd2)} tetapi hanya ${b(Qs2)} ditawarkan: <b>kekurangan</b> sebanyak ${b(Qd2 - Qs2)}. Pembeli menaikkan harga dolar, kembali kepada ${eu(E0.e)}.</p>
      <p>Ini ialah kadar pertukaran <b>fleksibel</b> (terapung): daya pasaran mendorongnya ke arah keseimbangan, seperti dalam mana-mana pasaran. Kerajaan yang mahu mengekalkan mata wangnya pada kadar lain mesti sendiri membeli atau menjual mata wang itu untuk mengisi jurang, menggunakan rizabnya.</p>
    `,
    cam: { target: [ST.fx + 0.6, 0, 0], az: 3, el: 4, dist: 31 }, lit: 'gap', look: {}, scene: 'fx',
    fig: "Terlalu mahal, terlalu murah",
  },
  {
    kicker: '6.4', title: "Perubahan dalam permintaan sesuatu mata wang", sub: "dan imejnya dalam pasaran mata wang yang lain",
    body: `
      <p class="lede">Apa-apa yang mengubah jumlah barangan, perkhidmatan atau aset sesebuah negara yang dikehendaki orang asing akan mengalihkan permintaan untuk mata wangnya, dan mengubah kadar pertukaran keseimbangan.</p>
      <p>Permintaan untuk dolar <b>meningkat</b> (beralih ke kanan) apabila:</p>
      <ul>
        <li><b>citarasa</b> orang Eropah beralih kepada barangan Home;</li>
        <li><b>pendapatan</b> Eropah meningkat, jadi orang Eropah membeli lebih banyak import, termasuk barangan Home;</li>
        <li><b>paras harga</b> Home naik lebih perlahan daripada Eropah, jadi barangan Home menjadi relatifnya lebih murah;</li>
        <li><b>kadar faedah benar</b> Home meningkat berbanding Eropah, jadi bon Home membayar relatifnya lebih banyak (6.6);</li>
        <li>pedagang <b>menjangka</b> dolar menaik nilai, dan membelinya sekarang.</li>
      </ul>
      <p>Dalam rajah, permintaan untuk dolar meningkat sebanyak ${b(M.FX.shift)} pada setiap kadar. Dolar <b>menaik nilai</b> daripada ${eu(E0.e)} kepada ${eu(ED.e)}, dan kuantiti yang didagangkan meningkat daripada ${b(E0.q)} kepada ${b(ED.q)}.</p>
      <p>Pasaran untuk euro di bawah menceritakan kisah yang sama dari sisi lain. Untuk membeli dolar, orang Eropah menjual euro: <b>penawaran euro</b> meningkat, dan euro <b>menyusut nilai</b>, daripada ${us(1 / E0.e)} kepada ${us(1 / ED.e)}. Apabila soalan bertanya tentang kedua-dua pasaran, lukis kedua-duanya: peningkatan permintaan untuk satu mata wang ialah peningkatan penawaran bagi mata wang yang lain.</p>
    `,
    cam: { target: [ST.shift - 0.2, -0.2, 0], az: -4, el: 4, dist: 41 }, lit: 'dmove', look: { supply: 0 }, scene: 'shift',
    fig: "Lebih banyak permintaan untuk dolar",
  },
  {
    kicker: '6.4', title: "Perubahan dalam penawaran sesuatu mata wang", sub: "apabila Home mahu lebih banyak dari luar negara",
    body: `
      <p class="lede">Apa-apa yang mengubah jumlah barang, perkhidmatan atau aset negara lain yang dikehendaki penduduk sesebuah negara akan menganjakkan penawaran mata wang negara itu.</p>
      <p>Penawaran dolar <b>meningkat</b> (beranjak ke kanan) apabila penduduk Home mahukan lebih banyak daripada Eropah:</p>
      <ul>
        <li><b>Pendapatan</b> Home meningkat, jadi Home membeli lebih banyak import;</li>
        <li>Citarasa Home beralih kepada barangan Eropah;</li>
        <li>Paras harga Home naik lebih pantas daripada Eropah, jadi barangan Eropah menjadi lebih murah secara relatif (permintaan untuk dolar juga jatuh);</li>
        <li>Kadar faedah benar Eropah naik berbanding Home, jadi penyimpan Home membeli bon Eropah.</li>
      </ul>
      <p>Dalam rajah, penawaran dolar meningkat sebanyak ${b(M.FX.shift)}: dolar <b>mengalami susut nilai</b> daripada ${eu(E0.e)} kepada ${eu(ES.e)}. Dalam cermin pasaran itu, pembeli Home menuntut lebih banyak euro: permintaan untuk euro meningkat dan euro mengalami tokokan nilai, daripada ${us(1 / E0.e)} kepada ${us(1 / ES.e)}.</p>
      <p><b>Tarif dan kuota.</b> Jika Home mengenakan tarif atau kuota ke atas barangan Eropah, Home membeli lebih sedikit barangan itu, jadi ia menawarkan lebih sedikit dolar: penawaran dolar <b>menurun</b> (beranjak ke kiri) dan dolar mengalami tokokan nilai.</p>
      <p>Putuskan setiap kes dalam dua langkah: siapa yang kini mahu membeli atau menjual mata wang yang mana, kemudian lengkung yang mana itu.</p>
    `,
    cam: { target: [ST.shift - 0.2, -0.2, 0], az: -4, el: 4, dist: 41 }, lit: 'dmove', look: { supply: 1 }, scene: 'shift',
    fig: "Lebih banyak penawaran dolar",
  },
  {
    kicker: '6.4', title: "Dasar dan kadar pertukaran", sub: "dasar monetari dan fiskal turut menggerakkan mata wang",
    body: `
      <p class="lede">Dasar fiskal dan monetari mengubah permintaan agregat, output, paras harga dan kadar faedah, dan melalui semua itu, kadar pertukaran.</p>
      <p><b>Dasar monetari.</b> Dasar kontraksi (bank pusat menaikkan kadar dasar, atau menjual bon) menaikkan kadar faedah dalam jangka pendek. Aset Home membayar lebih, jadi warga asing membeli lebih banyak: permintaan untuk dolar meningkat (dan penyimpan Home menghantar lebih sedikit ke luar negara, jadi penawaran dolar menurun). Dolar mengalami tokokan nilai. Dasar ekspansi menurunkan kadar faedah, dan dolar mengalami susut nilai.</p>
      <p><b>Dasar fiskal.</b> Dasar fiskal ekspansi yang dibiayai melalui pinjaman menaikkan permintaan untuk dana boleh pinjam dan kadar faedah benar: penyimpan asing membeli bon Home, permintaan untuk dolar meningkat, dan dolar mengalami tokokan nilai (diikuti dalam 6.6). Dasar fiskal kontraksi berfungsi sebaliknya.</p>
      <table class="data"><tr><th>di Home</th><th>dolar</th><th>dolar</th></tr>
        <tr><td>kadar faedah benar naik</td><td>permintaan ↑ (penawaran ↓)</td><td>tokokan nilai</td></tr>
        <tr><td>paras harga naik lebih pantas daripada luar negara</td><td>permintaan ↓, penawaran ↑</td><td>susut nilai</td></tr>
        <tr><td>pendapatan naik</td><td>penawaran ↑</td><td>susut nilai</td></tr>
        <tr><td>tarif ke atas import</td><td>penawaran ↓</td><td>tokokan nilai</td></tr>
        <tr><td>pendapatan asing naik</td><td>permintaan ↑</td><td>tokokan nilai</td></tr></table>
      <p>Ekspansi juga menaikkan pendapatan Home dan seterusnya importnya, satu tarikan ke arah lain. Melainkan soalan menunjuk kepada saluran itu, ikut kadar faedah.</p>
    `,
    cam: { target: [ST.shift + 0.2, -3.7, 0], az: -4, el: 4, dist: 28 }, lit: 'emkt', look: { supply: 0 }, scene: 'shift',
    fig: "Pergerakan yang sama, dilihat dalam euro",
  },
  {
    kicker: '6.5', title: "Kadar pertukaran dan eksport bersih", sub: "mata wang yang lebih mahal kurang laku di luar negara",
    body: `
      <p class="lede">Apabila sesuatu mata wang mengalami tokokan nilai, eksport negara itu jatuh dan importnya naik, jadi eksport bersihnya jatuh. Apabila ia mengalami susut nilai, eksport bersih naik.</p>
      <p>Dolar yang lebih mahal menjadikan barangan Home lebih mahal kepada rakyat Eropah (jean dalam 6.2) dan barangan Eropah lebih murah kepada pembeli Home. Rakyat Eropah membeli lebih sedikit barangan Home; Home membeli lebih banyak barangan Eropah.</p>
      <table class="data"><tr><th>euro setiap dolar</th><th>eksport</th><th>import</th><th>eksport bersih</th></tr>
        ${[M.NXRANGE.lo, M.TRADE.e0, M.NXRANGE.hi].map(e => `<tr><td>${e.toFixed(2)}</td><td>${xa(e)}</td><td>${ma(e)}</td><td>${sg(nx(e))}</td></tr>`).join('')}</table>
      <p>(Bilion dolar setahun, hipotesis.) Apabila kadar dalam rajah berayun antara ${eu(M.NXRANGE.lo)} dan ${eu(M.NXRANGE.hi)}, eksport bersih Home berayun antara ${sg(nx(M.NXRANGE.lo))} dan ${sg(nx(M.NXRANGE.hi))}.</p>
      <p>Gabungkan dengan 6.4: apa-apa yang menyebabkan sesuatu mata wang mengalami tokokan nilai menurunkan eksport bersih, dan apa-apa yang menyebabkannya mengalami susut nilai menaikkannya. Kenaikan pendapatan asing ialah satu pengecualian yang perlu diberi perhatian: ia menaikkan permintaan untuk eksport Home secara langsung, walaupun dolar mengalami tokokan nilai.</p>
    `,
    cam: { target: [ST.nx - 1.6, 0, 0], az: -4, el: 5, dist: 36 }, lit: 'nxbar', look: {}, scene: 'nx',
    fig: "Dolar yang lebih mahal kurang laku",
  },
  {
    kicker: '6.5', title: "Eksport bersih dan permintaan agregat", sub: "kadar pertukaran mempengaruhi output dan harga",
    body: `
      <p class="lede">Eksport bersih ialah sebahagian daripada permintaan agregat (<i>C</i> + <i>I</i> + <i>G</i> + <i>X</i><sub>n</sub>). Penurunan eksport bersih menganjakkan AD ke kiri; kenaikan menganjakkannya ke kanan.</p>
      <p>Anjakan itu lebih besar daripada perubahan eksport bersih: jualan eksport yang hilang bermakna pendapatan yang hilang, dan ini seterusnya mengurangkan perbelanjaan. Dengan kecenderungan sut menggunakan sebanyak ${M.MPC}, pengganda perbelanjaan ialah 1 ÷ (1 − ${M.MPC}) = ${M.MULT}.</p>
      <p>Apabila dolar mengalami tokokan nilai kepada ${eu(M.NXRANGE.hi)}, eksport bersih Home jatuh sebanyak ${b(nx(M.NXRANGE.hi))}, dan AD beranjak ke kiri sebanyak ${M.MULT} × ${Math.abs(nx(M.NXRANGE.hi))} = ${b(M.MULT * nx(M.NXRANGE.hi))} pada setiap paras harga. Dalam jangka pendek KDNK benar jatuh (kepada ${AD_DOWN.y.toFixed(0)} daripada ${M.ADAS.yf} dalam rajah), paras harga jatuh (kepada ${AD_DOWN.p.toFixed(1)} daripada ${M.ADAS.p0}), dan pengangguran meningkat.</p>
      <p>Susut nilai melakukan sebaliknya: eksport bersih naik, AD beranjak ke kanan, dan output serta paras harga meningkat. Negara yang dalam kemelesetan mendapat bantuan daripada mata wang yang lebih lemah; negara yang hampir guna tenaga penuh mendapat tekanan inflasi.</p>
      <p>Dalam peperiksaan, bawa rantaian itu hingga ke hujung yang diminta soalan: mata wang → eksport bersih → AD → output benar, paras harga dan pengangguran.</p>
    `,
    cam: { target: [ST.nx + 0.2, 0, 0], az: 3, el: 4, dist: 38 }, lit: 'adshift', look: {}, scene: 'nx',
    fig: "Eksport bersih menggerakkan AD",
  },
  {
    kicker: '6.6', title: "Kadar faedah benar dan aliran modal", sub: "simpanan pergi ke tempat yang memberi pulangan lebih",
    body: `
      <p class="lede">Modal kewangan mengalir ke negara yang kadar faedah bendanya lebih tinggi secara relatif.</p>
      <p>Dalam ekonomi terbuka, penyimpan boleh membeli aset di mana-mana. Perbezaan kadar faedah benar antara negara mengubah nilai relatif aset domestik dan asing: apabila kadar benar Home naik daripada ${M.R0.r}% kepada ${M.R1.r}% manakala kadar Eropah kekal, bon Home menjadi pilihan yang lebih baik.</p>
      <p>Penyimpan Eropah membelinya, satu <b>aliran masuk modal kewangan</b> ke Home: kredit dalam akaun modal dan kewangan Home. Untuk membayar, mereka mesti membeli dolar dahulu, jadi <b>permintaan untuk dolar meningkat</b> dan dolar <b>mengalami tokokan nilai</b>, di sini daripada ${eu(E0.e)} kepada ${eu(ED.e)}. (Penyimpan Home juga menyimpan lebih banyak simpanan mereka di dalam negara, jadi penawaran dolar jatuh, yang menolak ke arah yang sama.)</p>
      <p>Kejatuhan kadar benar relatif Home melakukan sebaliknya: modal mengalir keluar, permintaan untuk dolar jatuh, dan dolar mengalami susut nilai.</p>
      <p>Bank pusat boleh mempengaruhi kadar faedah domestik dalam jangka pendek, dan seterusnya aliran masuk modal bersih. Apabila Fed menaikkan kadar dasarnya, kadar faedah AS naik berbanding negara lain dan dolar cenderung mengalami tokokan nilai.</p>
    `,
    cam: { target: [ST.chain + 0.8, 0.6, 0], az: -3, el: 5, dist: 56 }, lit: 'inflow', look: {}, scene: 'chain',
    fig: "Modal mengalir masuk",
  },
  {
    kicker: '6.6', title: "Dana boleh pinjam dalam ekonomi terbuka", sub: "aliran masuk menambah penawaran dana",
    body: `
      <p class="lede">Aliran masuk modal ialah simpanan asing yang dipinjamkan di Home: ia meningkatkan penawaran dana boleh pinjam di sana. Aliran keluar menurunkannya.</p>
      <p>Pada graf dana boleh pinjam (kadar faedah benar melawan kuantiti dana boleh pinjam), kerajaan Home meminjam ${b(M.LF.borrow)} lebih banyak: permintaan untuk dana boleh pinjam beranjak ke kanan, dan kadar faedah benar naik daripada ${M.R0.r}% kepada ${M.R1.r}%.</p>
      <p>Kadar yang lebih tinggi menarik masuk ${b(M.LF.inflow)} simpanan asing: penawaran dana boleh pinjam beranjak ke kanan, biru. Kadar menetap pada ${M.R2.r}%, lebih rendah daripada dalam ekonomi tertutup, dan kuantiti dana yang dipinjamkan naik daripada ${b(M.R0.q)} kepada ${b(M.R2.q)}.</p>
      <p>Modal itu datang dari luar negara, jadi penawaran dana boleh pinjam Eropah jatuh dan kadar faedah bendanya naik sedikit. Aliran berterusan sehingga jurang yang memulakannya mengecil.</p>
      <p>Soalan mungkin meminta anda menunjukkan mana-mana daripada ini: pasaran dana boleh pinjam (kadar), pasaran pertukaran asing (mata wang), atau kedua-duanya. Namakan penganjak pada setiap satu: di sini pinjaman kerajaan menganjakkan permintaan untuk dana boleh pinjam; aliran masuk menganjakkan penawaran dana boleh pinjam dan permintaan untuk dolar.</p>
    `,
    cam: { target: [ST.chain - 4.0, 2.8, 0], az: -4, el: 5, dist: 23 }, lit: 'lf', look: {}, scene: 'chain',
    fig: "Simpanan asing dipinjamkan di Home",
  },
  {
    kicker: '6.6', title: "Keseluruhan rantaian", sub: "daripada kadar faedah kepada permintaan agregat",
    body: `
      <p class="lede">Satu perubahan, empat graf. Soalan AP sering meminta anda mengikutinya sehingga akhir.</p>
      <ol>
        <li><b>Dana boleh pinjam.</b> Kerajaan Home membelanjakan ${b(M.SPEND)} lebih banyak dan meminjam untuk membayarnya: permintaan untuk dana boleh pinjam meningkat, dan kadar faedah benar naik daripada ${M.R0.r}% (kepada ${M.R2.r}% apabila simpanan asing tiba).</li>
        <li><b>Pasaran dolar.</b> Modal kewangan mengalir masuk; warga asing membeli dolar untuk membeli bon Home. Permintaan untuk dolar meningkat, dan dolar mengalami tokokan nilai daripada ${eu(E0.e)} kepada ${eu(ED.e)}.</li>
        <li><b>Eksport bersih.</b> Eksport jatuh daripada ${xa(E0.e)} kepada ${xa(ED.e)} dan import naik daripada ${ma(E0.e)} kepada ${ma(ED.e)}: eksport bersih jatuh sebanyak ${b(M.NXC)}.</li>
        <li><b>Permintaan agregat.</b> Perbelanjaan itu menolak AD ke kanan sebanyak ${M.MULT} × ${M.SPEND} = ${b(M.PUSH)}; kejatuhan eksport bersih menariknya kembali sebanyak ${M.MULT} × ${Math.abs(M.NXC)} = ${b(M.DROP)}. AD berakhir ${b(M.PUSH + M.DROP)} di sebelah kanan kedudukan asalnya.</li>
      </ol>
      <p>Sebahagian daripada ekspansi fiskal bocor melalui dolar yang lebih kukuh: eksport bersih tersingkir, sebagaimana pelaburan swasta oleh kadar faedah yang lebih tinggi (yang ditinggalkan rajah, untuk menunjukkan eksport bersih sahaja).</p>
      <p>Dasar monetari ekspansi menjalankan rantaian itu sebaliknya dan menguatkan dirinya: kadar faedah lebih rendah, aliran keluar modal, dolar lebih lemah, eksport bersih lebih tinggi, dan AD beranjak lebih jauh ke kanan.</p>
    `,
    cam: { target: [ST.chain + 0.6, -0.2, 0], az: -3, el: 4, dist: 55 }, lit: 'adc', look: {}, scene: 'chain',
    fig: "Kadar, modal, mata wang, perdagangan, output",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const bopA = s => M.bopAt(M.uOf(s, 'bop'));
const fxE = s => M.fxRate(M.uOf(s, 'fx'));
const shiftNow = s => { const u = M.shiftU(M.uOf(s, 'shift')), w = NOW.supply; return M.fxEq(u * (1 - w), u * w); };
const chain = s => M.chainVals(M.chainAt(M.uOf(s, 'chain')));
export const PLATES = {
  caentries: { text: "Entri akaun semasa, mengikut turutan ia dimasukkan: eksport (kredit), import (debit), pendapatan bersih dari luar negara, pindahan unilateral bersih. Setiap satu bermula di tempat yang terakhir berhenti: jumlah berjalan.", facts: () => [['exports', `+${V.x}`], ['imports', `${sg(V.m)}`], ["pendapatan bersih", sg(V.inc)], ["pemindahan bersih", sg(V.tr)]] },
  cfaentries: { text: "Aset yang dijual kepada warga asing membawa masuk wang, satu kredit (aliran masuk); aset yang dibeli di luar negara menghantar wang keluar, satu debit (aliran keluar).", facts: () => [["pembelian aset Home oleh pihak asing", `+${V.in}`], ["pembelian aset asing oleh Home", sg(V.out)]] },
  cabar: { text: "Baki akaun semasa: eksport bersih + pendapatan bersih dari luar negara + pindahan bersih. Di bawah sifar, defisit.", facts: () => [["imbangan perdagangan", sg(M.NX0)], ["akaun semasa", sg(M.CA)]] },
  cfabar: { text: "Baki akaun modal dan kewangan: lebihan, aliran masuk bersih modal kewangan, sama besar dengan defisit akaun semasa.", facts: () => [['CFA', sg(M.CFA)], ['CA', sg(M.CA)]] },
  sum: { text: "Imbangan pembayaran: setiap kredit dipadankan dengan debit, jadi CA + CFA = 0. Jumlah terkumpul kembali kepada sifar.", facts: s => { const a = bopA(s); return [["catatan dalam", `${M.bopShown(M.uOf(s, 'bop'))} of ${M.BOP.length}`], ['credits', `${M.CREDITS}`], ['debits', `${M.DEBITS}`], ["CA + CFA", a.sum > 0.5 ? '0' : '…']]; } },
  eur: { text: "Harga satu dolar dalam euro sepanjang setahun hipotesis. Naik: dolar mengapresiasi. Turun: ia mendepresiasi.", facts: s => { const e = M.eAtMonth(M.monthAt(s)); return [["euro setiap dolar", e.toFixed(3)]]; } },
  usd: { text: "Harga satu euro dalam dolar: salingan bagi euro per dolar. Ia sentiasa bergerak ke arah bertentangan.", facts: s => { const e = M.eAtMonth(M.monthAt(s)); return [["dolar setiap euro", (1 / e).toFixed(3)], ["hasil darab kedua-duanya", '1']]; } },
  tags: { text: `Seluar jean Home berharga $${M.TAGS.usGood} dinyatakan dalam euro (× euro per dolar), dan keju Eropah berharga €${M.TAGS.euGood} dinyatakan dalam dolar (÷ euro per dolar).`, facts: s => { const e = M.eAtMonth(M.monthAt(s)); return [["jean dalam euro", eu(M.inEuros(M.TAGS.usGood, e))], ["keju dalam dolar", us(M.inDollars(M.TAGS.euGood, e))]]; } },
  dd: { text: "Permintaan untuk dolar: rakyat Eropah yang mahukan barangan, perkhidmatan dan aset Home mesti membeli dolar. Ia condong ke bawah: dolar yang lebih murah menjadikan semua itu lebih murah bagi mereka.", facts: () => [["Qd", `${M.FX.d0} − ${M.FX.ds}e`], ["pada e*", `${E0.q}`]] },
  ss: { text: "Penawaran dolar: penduduk Home menjual dolar untuk euro bagi membeli barangan, perkhidmatan dan aset Eropah. Ia condong ke atas: dolar yang lebih mahal menjadikan barangan Eropah lebih murah bagi mereka.", facts: () => [["Qs", `${M.FX.s0} + ${M.FX.ss}e`], ["pada e*", `${E0.q}`]] },
  gap: { text: "Pada kadar di atas keseimbangan, lebih banyak dolar ditawarkan daripada yang dikehendaki, iaitu lebihan, dan kadar jatuh; di bawahnya, berlaku kekurangan, dan kadar naik.", facts: s => { const e = fxE(s); return [["kadar sekarang", eu(e)], ["kuantiti diminta", M.Qd(e).toFixed(0)], ["kuantiti ditawarkan", M.Qs(e).toFixed(0)], ['gap', f(M.Qs(e) - M.Qd(e), 0)]]; } },
  eq: { text: "Tempat permintaan dan penawaran bersilang: kadar pertukaran keseimbangan dan kuantiti dolar yang didagangkan.", facts: () => [['e*', eu(E0.e)], ['Q*', b(E0.q)]] },
  dmkt: { text: "Pasaran dolar sebelum perubahan: permintaan D$1 dan penawaran S$1 bersilang pada e1.", facts: () => [['e1', eu(E0.e)], ['Q1', `${E0.q}`]] },
  dmove: { text: "Lengkung yang beralih, berwarna merah. Permintaan dolar yang lebih banyak menaikkan harganya: dolar mengapresiasi. Penawaran yang lebih banyak menurunkannya: dolar mendepresiasi.", facts: s => { const q = shiftNow(s); return [["euro setiap dolar", q.e.toFixed(3)], ["kuantiti dolar", q.q.toFixed(0)]]; } },
  apprec: { text: "Anak panah pada paksi harga: sejauh mana harga dolar dalam euro telah bergerak.", facts: s => { const q = shiftNow(s); return [['from', eu(E0.e)], ['to', eu(q.e)], ['change', `${q.e >= E0.e ? '+' : '−'}${pc(M.pctChange(E0.e, q.e), 1)}`]]; } },
  emkt: { text: "Pasaran euro, berharga dolar per euro: cerminan pasaran dolar. Rakyat Eropah yang membeli dolar menawarkan euro; penduduk Home yang membeli euro memintanya. Harganya sentiasa 1 ÷ (euro per dolar).", facts: s => { const q = shiftNow(s); return [["dolar setiap euro", (1 / q.e).toFixed(3)], ['before', (1 / E0.e).toFixed(3)]]; } },
  gauge: { text: "Kadar pertukaran, berayun antara dolar yang lemah dan dolar yang kuat.", facts: s => [["euro setiap dolar", M.nxRate(s).toFixed(3)]] },
  trade: { text: "Eksport Home jatuh apabila dolar menjadi lebih mahal; import naik.", facts: s => { const e = M.nxRate(s); return [['exports', xa(e).toFixed(0)], ['imports', ma(e).toFixed(0)]]; } },
  nxbar: { text: "Eksport bersih: eksport tolak import. Ia jatuh apabila dolar mengapresiasi, naik apabila dolar mendepresiasi.", facts: s => [["eksport bersih", sg(nx(M.nxRate(s)))]] },
  adas: { text: "Permintaan dan penawaran agregat Home. AD1 ialah kedudukan AD jika eksport bersih ialah sifar.", facts: () => [["output guna tenaga penuh", `${M.ADAS.yf}`], ["aras harga pada AD1", `${M.ADAS.p0}`]] },
  adshift: { text: "AD sekarang: beralih sebanyak perubahan eksport bersih darab pengganda perbelanjaan.", facts: s => { const n = nx(M.nxRate(s)), q = M.adEq(M.MULT * n); return [["perubahan dalam eksport bersih", sg(n)], ["anjakan AD", sg(M.MULT * n)], ["KDNK benar", q.y.toFixed(0)], ["tahap harga", q.p.toFixed(1)]]; } },
  lf: { text: "Dana boleh pinjam di Home. Pinjaman kerajaan menganjakkan permintaan ke kanan (merah); aliran masuk modal menganjakkan penawaran ke kanan (biru).", facts: s => { const v = chain(s); return [["kadar faedah benar", `${v.r.toFixed(2)}%`], ["dana yang dipinjamkan", v.q.toFixed(0)]]; } },
  inflow: { text: "Simpanan asing yang tertarik kepada kadar faedah benar Home yang lebih tinggi: aliran masuk modal kewangan, satu kredit dalam CFA Home.", facts: () => [['inflow', b(M.LF.inflow)], ["Kadar negara asal", `${M.R0.r}% → ${M.R1.r}%`]] },
  fxc: { text: "Orang asing yang membeli bon Home mesti membeli dolar: permintaan untuk dolar meningkat dan dolar mengapresiasi.", facts: s => [["euro setiap dolar", chain(s).e.toFixed(3)]] },
  nxc: { text: "Dolar yang lebih mahal: eksport jatuh, import naik, eksport bersih jatuh.", facts: s => { const v = chain(s); return [['exports', v.x.toFixed(0)], ['imports', v.m.toFixed(0)], ["eksport bersih", sg(v.nx)]]; } },
  adc: { text: "AD ditolak ke kanan oleh perbelanjaan dan ditarik semula sebahagiannya oleh kejatuhan eksport bersih.", facts: s => { const v = chain(s), q = M.adEq(v.shift); return [["anjakan AD", sg(v.shift)], ["KDNK benar", q.y.toFixed(0)], ["tahap harga", q.p.toFixed(1)]]; } },
};
