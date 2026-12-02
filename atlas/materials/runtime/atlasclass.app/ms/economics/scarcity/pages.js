// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const f = (x, n = 2) => (x < -1e-12 ? '−' : '') + Math.abs(x).toFixed(n);
const g = x => +x.toFixed(2);                         // a number as short as it can be: 0.5, 2, 0.75
const usd = v => `$${v.toFixed(2)}`;
const T = M.TABLE, TR = M.TR, E0 = M.E0;
const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
// the island's table, with the opportunity cost of each step
const ppcTable = tbl(['point', ...T.map(p => p.name)], [["ikan (ribu t)", ...T.map(p => p.fish)], ['boats', ...T.map(p => p.boats)], ["bot yang dikorbankan", '–', ...M.OC]]);
const outTable = tbl(['', 'wheat', 'cloth'], [["Negara A", TR.A.wheat, TR.A.cloth], ["Negara B", TR.B.wheat, TR.B.cloth]]);
const inTable = tbl(["jam untuk satu unit", 'wheat', 'cloth'], [["Negara A", g(M.HRS.A.wheat), g(M.HRS.A.cloth)], ["Negara B", g(M.HRS.B.wheat), g(M.HRS.B.cloth)]]);
const ocTable = tbl(["kos lepas", "bagi 1 gandum", "bagi 1 kain"], [["Negara A", `${g(M.OCW.A)} cloth`, `${g(M.OCC.A)} wheat`], ["Negara B", `${g(M.OCW.B)} cloth`, `${g(M.OCC.B)} wheat`]]);
const gainTable = tbl(['', "tanpa perdagangan", "dengan perdagangan", 'gain'], [
  ["Negara A", `${TR.aut.A[0]} gandum, ${TR.aut.A[1]} kain`, `${M.CONS.A[0]} gandum, ${M.CONS.A[1]} kain`, `+${M.CONS.A[0] - TR.aut.A[0]} gandum, +${M.CONS.A[1] - TR.aut.A[1]} kain`],
  ["Negara B", `${TR.aut.B[0]} gandum, ${TR.aut.B[1]} kain`, `${M.CONS.B[0]} gandum, ${M.CONS.B[1]} kain`, `+${M.CONS.B[0] - TR.aut.B[0]} gandum, +${M.CONS.B[1] - TR.aut.B[1]} kain`]]);
const mktTable = tbl(["harga ($ secawan)", ...[1.5, 2, 2.5, 3, 3.5, 4, 4.5].map(p => p.toFixed(2))], [["kuantiti diminta", ...[1.5, 2, 2.5, 3, 3.5, 4, 4.5].map(p => M.qd(p))], ["kuantiti ditawarkan", ...[1.5, 2, 2.5, 3, 3.5, 4, 4.5].map(p => M.qs(p))]]);
const HI = E0.P + 1, LO = E0.P - 1;
const SE = M.SHIFT_END, DE = M.DBL_END;
const dblTable = tbl(["kedua-duanya beralih", 'P', 'Q'], [["permintaan ↑, penawaran ↑", '?', '↑'], ["permintaan ↓, penawaran ↓", '?', '↓'], ["permintaan ↑, penawaran ↓", '↑', '?'], ["permintaan ↓, penawaran ↑", '↓', '?']]);

export const PAGES = [
  {
    kicker: "Bab 1", title: "Konsep asas ekonomi", sub: "kekurangan, pilihan, perdagangan dan pasaran",
    body: `
      <p class="lede">Tidak pernah ada cukup segala-galanya. Ekonomi ialah kajian tentang bagaimana manusia memilih apa yang hendak dilakukan dengan apa yang mereka miliki.</p>
      <p>Rajah ini menunjukkan sebuah pulau hipotesis yang boleh menangkap ikan atau membina bot dengan pekerja, tanah dan alatan yang sama. Lengkung itu ialah setiap gabungan terbaik yang boleh dihasilkannya. Bergerak di sepanjangnya dari A ke F: setiap tambahan seribu tan ikan berkos bot, dan setiap satu berkos lebih banyak bot daripada yang sebelumnya. Bar merah di sebelah kanan ialah kos-kos itu, ${M.OC.join(', ')}: ia meningkat.</p>
      <p>Satu gambar itu mengandungi keseluruhan bab ini. Sumber adalah <b>terhad</b>, maka memilih satu perkara bermakna melepaskan perkara lain: itulah <b>kos lepas</b>nya. Orang dan negara yang berbeza mempunyai kos lepas yang berbeza, jadi mereka beroleh faedah daripada <b>pengkhususan dan perdagangan</b>. Dan dalam pasaran, pilihan pembeli dan penjual bertemu sebagai <b>permintaan</b> dan <b>penawaran</b>, lalu menetapkan harga.</p>
      <p>Ini ialah Unit 1 AP Macroeconomics, 5–10% daripada bahagian aneka pilihan. Ia pendek, tetapi setiap unit kemudian bergantung padanya: permintaan dan penawaran agregat (Unit 3), pasaran wang (Unit 4) dan pasaran pertukaran asing (Unit 6) semuanya dilukis dan dianjakkan seperti bab ini melukis dan menganjak sesebuah pasaran.</p>`,
    cam: { target: [ST.ppc - 1.4, 0.1, 0], az: -16, el: 9, dist: 38 }, lit: 'ocbars', look: {}, scene: 'ppc',
    fig: "Setiap ikan menelan lebih banyak bot",
  },
  {
    kicker: '1.1', title: "Kekurangan", sub: "sumber terhad, kehendak tidak terhad",
    body: `
      <p class="lede"><b>Kekurangan</b> bermaksud kehendak tidak terhad tetapi sumber untuk memenuhinya terhad. Itulah sebabnya setiap pilihan ada kos.</p>
      <p>Ahli ekonomi mengelaskan sumber kepada empat <b>faktor pengeluaran</b>, masing-masing dengan bayarannya sendiri:</p>
      <ul>
        <li><b>Tanah</b>: sumber semula jadi, daripada ladang hingga stok ikan dan minyak. Dibayar <b>sewa</b>.</li>
        <li><b>Buruh</b>: usaha manusia, fizikal dan mental. Dibayar <b>upah</b>. Kemahiran dan pendidikan ialah <b>modal insan</b>.</li>
        <li><b>Modal</b>: benda yang dibuat untuk membuat benda lain: alatan, mesin, bangunan. Dibayar <b>faedah</b>. Wang bukan modal dalam maksud ini; ia membeli modal.</li>
        <li><b>Keusahawanan</b>: menyusun tiga faktor lain dan menanggung risiko perniagaan baharu. Dibayar <b>keuntungan</b>.</li>
      </ul>
      <p>Rajah ini memberi pulau itu ${M.TOK.n} unit sumber. Setiap satu bekerja menangkap ikan atau membina bot, bukan kedua-duanya. Memindahkan satu unit kepada penangkapan ikan (merah) menghasilkan lebih banyak ikan dan kurang bot. Walau bagaimanapun pembahagiannya, pengeluaran tidak pernah mencapai apa yang dikehendaki penduduk pulau (kelabu): ${M.WANT.fish} ribu tan ikan dan ${M.WANT.boats} bot. Jurang itu tidak pernah tertutup. Itulah kekurangan.</p>
      <p>Kekurangan bukan kemiskinan: negara kaya pun menghadapinya, kerana kehendaknya bertambah seiring kemampuannya. Dan ia bukan kekurangan bekalan, iaitu jurang sementara sesebuah pasaran pada satu harga (1.6).</p>`,
    cam: { target: [ST.scarce - 0.4, -0.6, 0], az: -10, el: 10, dist: 37 }, lit: 'factors', look: {}, scene: 'scarce',
    fig: "Sumber dibahagi dua cara",
  },
  {
    kicker: '1.1', title: "Siapa yang memutuskan", sub: "sistem ekonomi, dan cara ahli ekonomi berhujah",
    body: `
      <p class="lede">Oleh sebab sumber terhad, setiap masyarakat menjawab tiga soalan: <b>apa</b> yang dikeluarkan, <b>bagaimana</b> mengeluarkannya, dan <b>untuk siapa</b>.</p>
      <ul>
        <li>Dalam <b>ekonomi pasaran</b>, individu dan firma menjawabnya melalui harga, dengan harta persendirian dan pertukaran sukarela. <i>Wealth of Nations</i> (1776) karya Adam Smith berhujah bahawa orang yang mengejar kepentingan sendiri dalam pasaran dipandu, seolah-olah oleh <b>tangan ghaib</b>, untuk berkhidmat kepada orang lain.</li>
        <li>Dalam <b>ekonomi terancang</b>, kerajaan yang memutuskan: ia memiliki sumber dan merancang pengeluaran.</li>
        <li>Setiap ekonomi sebenar ialah <b>ekonomi campuran</b>: kebanyakannya pasaran, dengan kerajaan menyediakan sesetengah barangan, menetapkan peraturan dan mengagihkan semula pendapatan. Ekonomi berbeza dari segi campurannya.</li>
      </ul>
      <p><b>Mikroekonomi</b> mengkaji pilihan isi rumah, firma dan pasaran secara individu; <b>makroekonomi</b>, kursus ini, mengkaji ekonomi secara keseluruhan: jumlah output, pengangguran, inflasi, pertumbuhan.</p>
      <p>Pernyataan <b>positif</b> menyatakan apa yang ada, dan boleh diuji: ‘gaji minimum yang lebih tinggi mengurangkan pekerjaan remaja.’ Pernyataan <b>normatif</b> menyatakan apa yang sepatutnya: ‘gaji minimum patut dinaikkan.’ Perkataan seperti <i>patut</i>, <i>adil</i> atau <i>terlalu banyak</i> menandakan pernyataan normatif.</p>
      <p>Model ekonomi juga memegang segala yang lain tetap, <b>ceteris paribus</b>, untuk melihat satu sebab pada satu masa. Setiap lengkung dalam bab ini dilukis begitu.</p>`,
    cam: { target: [ST.scarce - 0.4, -0.6, 0], az: 7, el: 6, dist: 37 }, lit: 'trays', look: {}, scene: 'scarce',
    fig: "Apa, bagaimana, untuk siapa",
  },
  {
    kicker: '1.2', title: "Kos lepas", sub: "lengkung kemungkinan pengeluaran",
    body: `
      <p class="lede"><b>Kos lepas</b> sesuatu pilihan ialah nilai alternatif terbaik seterusnya yang dilepaskan.</p>
      <p><b>Lengkung kemungkinan pengeluaran</b> (PPC) menunjukkan jumlah paling banyak dua barangan yang boleh dihasilkan oleh sesebuah ekonomi, dengan sumber dan teknologinya tetap dan digunakan sepenuhnya. Milik pulau itu:</p>
      ${ppcTable}
      <p>Bergerak dari C ke D mendapat 1 ribu tan ikan dan berkos ${T[2].boats} − ${T[3].boats} = ${M.OC[2]} bot. Kos lepas ikan itu ialah ${M.OC[2]} bot. Kembali dari D ke C, kos lepas setiap bot daripada ${M.OC[2]} bot itu ialah 1/${M.OC[2]} ribu tan ikan: satu ialah salingan bagi yang lain.</p>
      <p>Rajah melukis setiap langkah: biru, satu lagi unit ikan; merah, bot yang dilepaskan. Antara dua titik, kos lepas ialah kecerunan lengkung (mengabaikan tandanya): apa yang jatuh pada paksi mencancang bagi setiap unit yang diperoleh pada paksi mengufuk.</p>
      <p>Langkah merah membesar, ${M.OC.join(', ')}: <b>kos lepas yang meningkat</b>. Sumber pertama yang dipindahkan kepada penangkapan ikan ialah yang terbaik dalam hal itu dan paling lemah dalam pembinaan bot; yang terakhir ialah tukang kapal yang mahir, yang menangkap sedikit ikan dan meninggalkan banyak bot tidak dibina. Oleh sebab sumber tidak sama sesuai untuk kedua-dua barangan, PPC <b>melengkung keluar</b> (cekung terhadap asalan).</p>`,
    cam: { target: [ST.ppc - 1.0, 0.1, 0], az: -3, el: 3, dist: 37 }, lit: 'stairs', look: {}, scene: 'ppc',
    fig: "Bot yang dikorbankan bagi setiap ikan",
  },
  {
    kicker: '1.2', title: "Pada, di dalam dan di luar lengkung", sub: "kecekapan, dan kos malar",
    body: `      <p class="lede">Kedudukan sesuatu titik berbanding PPC menunjukkan sejauh mana ekonomi menggunakan sumbernya dengan baik.</p>
      <ul>
        <li><b>Pada</b> lengkung: <b>cekap secara pengeluaran</b>. Menghasilkan lebih banyak satu barang bermakna menghasilkan kurang barang yang satu lagi.</li>
        <li><b>Di dalam</b> lengkung: <b>tidak cekap</b>, atau sumber <b>tidak digunakan</b>. Pada (${M.STOPS[0].fish}, ${M.STOPS[0].boats}) pulau itu boleh menghasilkan ${M.STOPS[1].boats - M.STOPS[0].boats} bot lagi tanpa mengorbankan ikan. Kemelesetan meletakkan ekonomi di sini; ia tidak mengalihkan lengkung.</li>
        <li><b>Di luar</b> lengkung: <b>tidak boleh dicapai</b> dengan sumber dan teknologi sekarang, seperti (${M.STOPS[2].fish}, ${M.STOPS[2].boats}). Pertumbuhan atau perdagangan (1.3) boleh mencapainya.</li>
      </ul>
      <p>Setiap titik pada lengkung cekap secara pengeluaran, tetapi titik-titik itu tidak sama baik. Satu titik yang menghasilkan campuran yang paling dinilai oleh masyarakat ialah <b>cekap secara peruntukan</b>.</p>
      <p>Apabila sumber sama baik untuk kedua-dua barang, kos lepas adalah sama pada setiap langkah dan PPC ialah <b>garis lurus</b>: <b>kos lepas malar</b>. Pada graf kecil, setiap unit ikan sentiasa menelan kos ${M.LIN_OC} bot, iaitu kecerunan garis itu. Soalan AP menggunakan PPC garis lurus untuk kelebihan berbanding (1.3); PPC melengkung untuk kos yang meningkat.</p>`,
    cam: { target: [ST.eff - 0.9, 0.3, 0], az: -3, el: 3, dist: 38 }, lit: 'mover', look: {}, scene: 'eff',
    fig: "Boleh dicapai dan tidak",
  },
  {
    kicker: '1.2', title: "Menganjakkan lengkung", sub: "pertumbuhan ekonomi",
    body: `
      <p class="lede"><b>Pertumbuhan ekonomi</b> ialah anjakan PPC ke luar: ekonomi boleh menghasilkan lebih banyak kedua-dua barangan.</p>
      <p>PPC dilukis untuk sumber dan teknologi tertentu, jadi hanya perubahan padanya yang menganjak lengkung:</p>
      <ul>
        <li><b>Keluar</b>: lebih banyak sumber (tenaga buruh lebih besar, lebih banyak modal, sumber semula jadi baharu), lebih banyak modal insan, atau teknologi yang lebih baik.</li>
        <li><b>Berpusing</b>: teknologi yang lebih baik untuk satu barangan sahaja. Pukat yang lebih baik menggerakkan hujung ikan ke luar; hujung bot kekal di tempatnya, kerana output semua-bot tidak berubah. Walaupun begitu pulau itu kini boleh mempunyai lebih banyak bot juga: menghasilkan ikannya memerlukan kurang sumber, meninggalkan lebih banyak untuk bot.</li>
        <li><b>Ke dalam</b>: sumber dimusnahkan atau hilang, akibat perang, bencana alam atau penghijrahan.</li>
      </ul>
      <p>Bukan penganjak: pengangguran dan kemelesetan (titik di dalam lengkung), dan perubahan dalam kehendak orang (gerakan di sepanjangnya).</p>
      <p>Pilihan hari ini menggerakkan lengkung esok. Bot ialah <b>barangan modal</b>; ikan ialah <b>barangan pengguna</b>. Pulau yang membina lebih banyak bot sekarang makan kurang sekarang, tetapi dengan lebih banyak bot PPC-nya beralih lebih jauh ke luar kemudian. Ekonomi yang memilih lebih banyak barangan modal berkembang lebih pantas.</p>`,
    cam: { target: [ST.grow - 0.4, 0, 0], az: -3, el: 3, dist: 28 }, lit: 'ppc1', look: {}, scene: 'grow',
    fig: "Keluar, berputar, masuk",
  },
  {
    kicker: '1.3', title: "Kelebihan berbanding", sub: "siapa patut membuat apa",
    body: `
      <p class="lede">Seseorang pengeluar mempunyai <b>kelebihan perbandingan</b> dalam sesuatu barang apabila ia dapat mengeluarkannya dengan kos peluang yang lebih rendah daripada pengeluar lain. Perdagangan mengikut kelebihan perbandingan, bukan kelebihan mutlak.</p>
      <p>Dua negara hipotesis, masing-masing menggunakan semua sumbernya (jadual <b>output</b>):</p>
      ${outTable}
      <p>Negara A mempunyai <b>kelebihan mutlak</b> dalam kedua-dua barang: dengan sumbernya, ia mengeluarkan lebih banyak setiap barang. Itu tidak menentukan siapa yang patut mengeluarkan apa. Kos peluang yang menentukannya. A mengorbankan ${TR.A.cloth} kain untuk ${TR.A.wheat} gandum, jadi 1 gandum berharga ${TR.A.cloth}/${TR.A.wheat} = ${g(M.OCW.A)} kain kepadanya. Dengan angka output, bahagikan barang <i>yang lain</i> dengan barang yang dikira kosnya (‘lain ke atas’).</p>
      ${ocTable}
      <p>A mengeluarkan gandum dengan lebih murah (${g(M.OCW.A)} berbanding ${g(M.OCW.B)} kain): A mempunyai kelebihan perbandingan dalam gandum. B mengeluarkan kain dengan lebih murah (${g(M.OCC.B)} berbanding ${g(M.OCC.A)} gandum): B mempunyai kelebihan itu dalam kain. Kos peluang ialah salingan, maka setiap negara sentiasa mempunyai kelebihan perbandingan dalam satu barang (kecuali kos mereka sama).</p>
      <p>Fakta yang sama sebagai jadual <b>input</b>, iaitu jam yang diperlukan untuk satu unit (diberi ${TR.hours} jam kerja):</p>
      ${inTable}
      <p>Jam yang lebih sedikit ialah kelebihan mutlak. Sekarang bahagikan jam barang itu sendiri dengan jam barang yang lain (‘input: sendiri ke atas’): 1 gandum berharga ${g(M.HRS.A.wheat)}/${g(M.HRS.A.cloth)} = ${g(M.OCW.A)} kain kepada A. Jawapannya sama.</p>
      <p>David Ricardo mengemukakan hujah ini pada 1817 dengan senario yang sama: Portugal memerlukan lebih sedikit pekerja daripada England untuk wain dan kain, namun kedua-duanya beruntung apabila Portugal mengeluarkan wain dan England mengeluarkan kain.</p>`,
    cam: { target: [ST.trade, 0, 0], az: -3, el: 3, dist: 50 }, lit: 'ppcA', look: {}, scene: 'trade',
    fig: "Mutlak dan berbanding",
  },
  {
    kicker: '1.3', title: "Keuntungan daripada perdagangan", sub: "mengkhusus, berdagang dan menggunakan melebihi lengkung",
    body: `
      <p class="lede">Apabila setiap negara mengkhusus dalam barang yang menjadi kelebihan perbandingannya dan mereka berdagang, kedua-duanya dapat menggunakan gabungan di luar PPC masing-masing.</p>
      <p>Tanpa perdagangan, setiap negara menggunakan apa yang dikeluarkannya, iaitu satu titik pada PPC sendiri: A pada (${TR.aut.A.join(', ')}), B pada (${TR.aut.B.join(', ')}), gandum dahulu. Bersama: ${TR.aut.A[0] + TR.aut.B[0]} gandum dan ${TR.aut.A[1] + TR.aut.B[1]} kain.</p>
      <p>Sekarang A hanya mengeluarkan gandum (${TR.A.wheat}) dan B hanya kain (${TR.B.cloth}). Bersama: ${TR.A.wheat} gandum dan ${TR.B.cloth} kain, lebih banyak kedua-duanya. A menghantar ${TR.sent} gandum kepada B untuk ${M.GOT} kain: ${TR.terms} kain bagi setiap gandum.</p>
      ${gainTable}
      <p>Setiap titik merah berada di luar PPC negaranya. A hanya dapat mengeluarkan ${M.onPPC('A', M.CONS.A[1])} gandum dengan ${M.CONS.A[1]} kain sendirian; B hanya ${M.onPPC('B', M.CONS.B[1])}.</p>
      <p><b>Terma perdagangan</b>, iaitu harga satu barang dalam barang lain, mesti berada antara kedua-dua kos peluang, di sini antara ${g(M.OCW.A)} dan ${g(M.OCW.B)} kain bagi setiap gandum. Pada ${TR.terms}, A mendapat lebih banyak kain untuk gandumnya berbanding ${g(M.OCW.A)} yang perlu dikorbankannya jika mengeluarkan kain sendiri, dan B membayar kurang daripada ${g(M.OCW.B)} kain yang akan menjadi kos gandum itu di negaranya. Di luar julat itu, sesebuah negara lebih suka mengeluarkan barang itu sendiri.</p>`,
    cam: { target: [ST.trade, -0.2, 0], az: 4, el: 6, dist: 50 }, lit: 'consume', look: {}, scene: 'trade',
    fig: "Kedua-duanya menggunakan melebihi lengkung masing-masing",
  },
  {
    kicker: '1.4', title: "Tuntutan", sub: "hukum permintaan",
    body: `
      <p class="lede"><b>Permintaan</b> ialah jumlah yang pembeli sanggup dan mampu beli pada setiap harga, dengan faktor lain tetap. <b>Hukum permintaan</b>: apabila harga naik, kuantiti diminta jatuh.</p>
      <p>Pasaran kopi hipotesis, kuantiti dalam ribu cawan sehari:</p>
      ${mktTable}
      <p>Lengkung permintaan mencerun ke bawah atas tiga sebab:</p>
      <ul>
        <li><b>Kesan penggantian</b>: harga yang lebih tinggi menjadikan barang lain secara relatif lebih murah, jadi pembeli beralih kepadanya.</li>
        <li><b>Kesan pendapatan</b>: harga yang lebih tinggi menjadikan pendapatan yang sama membeli lebih sedikit.</li>
        <li><b>Utiliti sut yang berkurangan</b>: setiap cawan tambahan memberi kepuasan lebih kecil daripada yang sebelumnya, jadi pembeli membayar kurang untuk lebih banyak.</li>
      </ul>
      <p>Dalam rajah, harga bergerak dahulu, dari ${usd(LO)} ke ${usd(HI)}: titik itu menggelongsor <b>sepanjang</b> lengkung. Itulah <b>perubahan kuantiti diminta</b>, dari ${M.qd(LO)} ke ${M.qd(HI)}. Perubahan harga barang itu sendiri tidak pernah menganjak lengkung permintaannya.</p>`,
    cam: { target: [ST.demand + 0.2, 0.2, 0], az: -3, el: 3, dist: 29 }, lit: 'demandpt', look: {}, scene: 'demand',
    fig: "Di sepanjang lengkung, kemudian beralih",
  },
  {
    kicker: '1.4', title: "Anjakan permintaan", sub: "perubahan dalam permintaan",
    body: `
      <p class="lede"><b>Perubahan permintaan</b> menganjak seluruh lengkung: pada setiap harga, pembeli mahu lebih banyak (kanan) atau lebih sedikit (kiri). Hanya perubahan pada sesuatu selain harga barang itu sendiri yang menyebabkannya.</p>
      <p><b>Penentu permintaan</b>:</p>
      <ul>
        <li><b>Citarasa</b> dan pilihan: laporan bahawa kopi menyihatkan menganjak permintaan ke kanan.</li>
        <li><b>Pendapatan</b>: bagi <b>barang normal</b>, pendapatan lebih tinggi menaikkan permintaan; bagi <b>barang inferior</b> (perjalanan bas, jenama kedai), pendapatan lebih tinggi menurunkannya.</li>
        <li><b>Harga barang berkaitan</b>: kenaikan harga <b>barang gantian</b> (teh) menaikkan permintaan kopi; kenaikan harga <b>barang pelengkap</b> (pastri, mesin kopi) menurunkannya.</li>
        <li><b>Jangkaan</b>: pembeli yang menjangka harga atau pendapatan mereka naik akan membeli lebih banyak sekarang.</li>
        <li><b>Bilangan pembeli</b>: lebih ramai orang dalam pasaran, lebih tinggi permintaan.</li>
      </ul>
      <p>Dalam rajah, harga kekal pada ${usd(E0.P)} dan lengkung itu sendiri bergerak, ${M.ALONG.shift} ribu cawan ke kanan, kemudian ke kiri: kuantiti pada ${usd(E0.P)} berubah dari ${E0.Q} ke ${M.qd(E0.P, M.ALONG.shift)}, kemudian ke ${M.qd(E0.P, -M.ALONG.shift)}.</p>
      <p>Bezakan istilahnya. ‘Permintaan’ ialah seluruh lengkung; ‘kuantiti diminta’ ialah satu titik padanya. Perubahan harga menyebabkan perubahan kuantiti diminta; penentu menyebabkan perubahan permintaan.</p>`,
    cam: { target: [ST.demand + 0.2, 0.2, 0], az: 4, el: 5, dist: 29 }, lit: 'demand1', look: {}, scene: 'demand',
    fig: "Lengkung itu sendiri bergerak",
  },
  {
    kicker: '1.5', title: "Penawaran", sub: "hukum penawaran, dan apa yang menganjakkannya",
    body: `
      <p class="lede"><b>Penawaran</b> ialah jumlah yang penjual sanggup dan mampu jual pada setiap harga, dengan faktor lain tetap. <b>Hukum penawaran</b>: apabila harga naik, kuantiti ditawarkan naik.</p>
      <p>Harga yang lebih tinggi menjadikan setiap cawan lebih menguntungkan, dan menampung kos yang lebih tinggi untuk mengeluarkan lebih banyak: output tambahan biasanya memerlukan kos seunit yang lebih tinggi (kos sut meningkat), seperti ditunjukkan oleh PPC yang melengkung ke luar. Maka lengkung penawaran mencerun ke atas. Dalam rajah, kenaikan harga dari ${usd(LO)} ke ${usd(HI)} menaikkan kuantiti ditawarkan dari ${M.qs(LO)} ke ${M.qs(HI)}: pergerakan sepanjang lengkung.</p>
      <p><b>Penentu penawaran</b> menganjak seluruh lengkung:</p>
      <ul>
        <li><b>Harga input</b>: biji kopi yang lebih mahal atau gaji yang lebih tinggi menganjak penawaran ke kiri.</li>
        <li><b>Teknologi</b> dan produktiviti: mesin yang lebih pantas menganjaknya ke kanan.</li>
        <li><b>Bilangan penjual</b>: lebih banyak kafe, lebih banyak penawaran.</li>
        <li><b>Cukai dan subsidi</b>: cukai ke atas setiap unit menganjak penawaran ke kiri; subsidi ke kanan. Begitu juga peraturan, yang menaikkan kos.</li>
        <li><b>Jangkaan</b> penjual: jika mereka menjangka harga lebih tinggi kelak, mereka mungkin menahan penawaran sekarang.</li>
        <li><b>Harga barang lain</b> yang boleh dikeluarkan oleh penjual: jika teh lebih menguntungkan, sebuah kafe menawarkan kurang kopi.</li>
      </ul>
      <p>Anjakan ke kanan ialah <b>peningkatan penawaran</b>: lebih banyak ditawarkan pada setiap harga. Pada graf, itu juga <i>ke bawah</i>: setiap kuantiti kini ditawarkan pada harga yang lebih rendah. Sebut ‘kanan’ dan ‘kiri’, jangan ‘atas’, untuk mengelakkan kekeliruan.</p>`,
    cam: { target: [ST.supply + 0.2, 0.2, 0], az: -3, el: 3, dist: 29 }, lit: 'supply1', look: {}, scene: 'supply',
    fig: "Penawaran, di sepanjang dan beralih",
  },
  {
    kicker: '1.6', title: "Keseimbangan pasaran", sub: "lebihan permintaan, lebihan penawaran, dan harga yang membersihkan pasaran",
    body: `
      <p class="lede">Pasaran berada dalam <b>keseimbangan</b> pada harga yang kuantiti diminta sama dengan kuantiti ditawarkan. Di situ, pasaran bersih.</p>
      <p>Dalam pasaran kopi, itu ialah <i>P</i>* = ${usd(E0.P)} dan <i>Q</i>* = ${E0.Q} ribu cawan: dalam jadual pada ${usd(E0.P)}, kedua-duanya ialah ${E0.Q}.</p>
      <p>Tahan harga di mana-mana yang lain dan pasaran berada dalam <b>ketidakseimbangan</b>:</p>
      <ul>
        <li><b>Di atas</b> keseimbangan, pada ${usd(HI)}: penjual menawarkan ${M.qs(HI)} tetapi pembeli mengambil ${M.qd(HI)}. <b>Lebihan penawaran</b> sebanyak ${M.qs(HI) - M.qd(HI)}: kopi tidak terjual. Penjual menurunkan harga.</li>
        <li><b>Di bawahnya</b>, pada ${usd(LO)}: pembeli mahu ${M.qd(LO)} tetapi penjual menawarkan ${M.qs(LO)}. <b>Kekurangan</b> sebanyak ${M.qd(LO) - M.qs(LO)}: barisan panjang dan rak kosong. Pembeli menawar harga lebih tinggi.</li>
      </ul>
      <p>Bar merah ialah jurang itu, diukur melintang, dalam kuantiti; anak panah ialah tekanan ke atas harga. Dalam kedua-dua kes, harga ditolak ke arah ${usd(E0.P)}, dan jurang itu tertutup. Harga maksimum undang-undang yang ditetapkan di bawah keseimbangan (<b>siling harga</b>) mengekalkan kekurangan; harga minimum undang-undang di atasnya (<b>lantai harga</b>) mengekalkan lebihan penawaran.</p>
      <p>Kuantiti yang sebenarnya dijual ialah yang lebih kecil antara kedua-duanya: pada ${usd(HI)} hanya ${M.qd(HI)} dibeli, pada ${usd(LO)} hanya ${M.qs(LO)} dijual.</p>`,
    cam: { target: [ST.eq + 0.2, 0.2, 0], az: -3, el: 3, dist: 29 }, lit: 'gap', look: {}, scene: 'eq',
    fig: "Harga ditahan jauh dari keseimbangan",
  },
  {
    kicker: '1.6', title: "Perubahan dalam keseimbangan", sub: "satu lengkung beralih",
    body: `
      <p class="lede">Apabila permintaan atau penawaran beranjak, keseimbangan bergerak sepanjang lengkung yang satu lagi ke harga dan kuantiti baharu.</p>
      <p>Selesaikan dalam tiga langkah, dan lukis: (1) lengkung mana yang beranjak, dan mengapa; (2) ke arah mana; (3) baca persilangan baharu berbanding yang lama. Labelkan paksi <i>P</i> dan <i>Q</i>, lengkung D dan S, keseimbangan lama <i>P</i><sub>1</sub>, <i>Q</i><sub>1</sub> dan yang baharu <i>P</i><sub>2</sub>, <i>Q</i><sub>2</sub>, dengan anak panah bagi anjakan itu.</p>
      <ul>
        <li>Permintaan <b>meningkat</b> (kanan): <i>P</i> ↑, <i>Q</i> ↑. Di sini ${M.SHIFT.by} ribu cawan: ${usd(E0.P)} → ${usd(SE[0].P)}, ${E0.Q} → ${SE[0].Q}.</li>
        <li>Permintaan <b>menurun</b> (kiri): <i>P</i> ↓, <i>Q</i> ↓: ${usd(SE[1].P)}, ${SE[1].Q}.</li>
        <li>Penawaran <b>meningkat</b> (kanan): <i>P</i> ↓, <i>Q</i> ↑: ${usd(SE[2].P)}, ${SE[2].Q}.</li>
        <li>Penawaran <b>menurun</b> (kiri): <i>P</i> ↑, <i>Q</i> ↓: ${usd(SE[3].P)}, ${SE[3].Q}.</li>
      </ul>
      <p>Anjakan permintaan menggerakkan harga dan kuantiti ke arah yang <i>sama</i>; anjakan penawaran menggerakkannya ke arah yang <i>bertentangan</i>.</p>
      <p>Awas perangkap ini: apabila permintaan naik, harga naik, dan penjual menawarkan lebih banyak. Itu pergerakan <i>sepanjang</i> lengkung penawaran, peningkatan kuantiti ditawarkan, bukan peningkatan penawaran. Lengkung penawaran tidak beranjak.</p>`,
    cam: { target: [ST.shift + 0.2, 0.2, 0], az: -3, el: 3, dist: 29 }, lit: 'neweq', look: {}, scene: 'shift',
    fig: "Keseimbangan bergerak",
  },
  {
    kicker: '1.6', title: "Apabila kedua-dua lengkung beralih", sub: "satu perubahan pasti, yang satu lagi tidak tentu",
    body: `
      <p class="lede">Apabila permintaan dan penawaran beralih serentak, salah satu daripada harga dan kuantiti mempunyai arah yang pasti; satu lagi bergantung pada anjakan mana yang lebih besar, dan <b>tidak tentu</b> tanpa saiznya.</p>
      ${dblTable}
      <p>Ambil setiap anjakan secara berasingan. Permintaan meningkat menaikkan <i>P</i> dan <i>Q</i>; penawaran meningkat menurunkan <i>P</i> dan menaikkan <i>Q</i>. Kedua-duanya menolak <i>Q</i> ke atas, jadi <i>Q</i> pasti meningkat. Kedua-duanya menarik <i>P</i> ke arah bertentangan, jadi <i>P</i> boleh bergerak ke mana-mana arah.</p>
      <p>Rajah ini menjalankan setiap kes dua kali. Dengan permintaan beralih ${M.DBL.big} dan penawaran ${M.DBL.small}, kemudian sebaliknya. Dalam kes pertama, <i>Q</i> meningkat kepada ${DE[0][0].Q} kedua-dua kali, tetapi <i>P</i> menjadi ${usd(DE[0][0].P)} kemudian ${usd(DE[0][1].P)}: naik, kemudian turun.</p>
      <p>Dalam peperiksaan, jawapan yang menyatakan perubahan yang pasti bagi pemboleh ubah yang tidak tentu adalah salah. Jika soalan tidak memberikan saiz, jawapan yang betul menyatakan 'tidak tentu' atau 'tidak dapat ditentukan'.</p>
    `,
    cam: { target: [ST.double - 0.25, 0, 0], az: -3, el: 3, dist: 38 }, lit: 'dbl0', look: {}, scene: 'double',
    fig: "Empat anjakan berganda",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const px = s => M.ppcX(M.clk(s, 'ppc'));
const tok = s => M.tokN(M.clk(s, 'scarce'));
const alongFacts = (key, isD) => s => { const a = M.alongAt(M.clk(s, key)), q = isD ? M.qd(a.P, a.shift) : M.qs(a.P, a.shift); return [['price', usd(a.P)], [isD ? "kuantiti diminta" : "kuantiti ditawarkan", q.toFixed(0)], ["lengkung dianjak sebanyak", `${f(a.shift, 0)} ribu cawan`]]; };
const held = s => M.heldP(M.clk(s, 'eq'));
const sh = s => M.shiftAt(M.clk(s, 'shift'));
export const PLATES = {
  frontier: { text: "Lengkung kemungkinan pengeluaran: bilangan bot paling banyak yang boleh dibina pulau itu bagi setiap hasil tangkapan ikan, dengan sumber dan teknologinya tetap dan digunakan sepenuhnya. Melengkung ke luar, kerana setiap ikan tambahan menelan kos lebih banyak bot.", facts: () => M.TABLE.map(p => [p.name, `${p.fish} ikan, ${p.boats} bot`]) },
  stairs: { text: "Antara setiap pasangan titik dalam jadual: satu unit ikan tambahan (biru) dan bot yang dikorbankan untuknya (merah). Langkah merah bertambah panjang: kos lepas yang meningkat.", facts: () => M.OC.map((b, k) => [`${M.TABLE[k].name} → ${M.TABLE[k + 1].name}`, `${b} boat${b > 1 ? 's' : ''}`]) },
  walker: { text: "Gabungan yang dipilih oleh pulau itu, bergerak di sepanjang lengkung. Setiap titik padanya cekap secara pengeluaran: lebih banyak ikan bermakna kurang bot.", facts: s => [['fish', `${f(px(s), 1)} ribu t`], ['boats', f(M.boats(px(s)), 1)]] },
  ocbars: { text: "Kos lepas bagi setiap seribu tan ikan tambahan, dalam bot. Setiap satu lebih tinggi daripada yang sebelumnya: sumber yang dipindahkan terakhir adalah yang paling lemah dalam menangkap ikan.", facts: () => M.OC.map((b, k) => [`unit ${k + 1}`, `${b} boats`]) },
  trays: { text: "Dua kegunaan yang boleh diberikan kepada sumber pulau itu. Setiap unit bekerja pada salah satu: untuk menghasilkan lebih banyak yang satu, ambil sumber daripada yang lain.", facts: s => [["dalam penangkapan ikan", `${Math.floor(tok(s))} of ${M.TOK.n}`], ["dalam pembinaan bot", `${M.TOK.n - Math.floor(tok(s))} of ${M.TOK.n}`]] },
  factors: { text: "Empat faktor pengeluaran: tanah (jubin), buruh (silinder), modal (kubus) dan keusahawanan (kon). Yang bergerak berwarna merah.", facts: () => M.FACTORS.map((x, i) => [x, `paid ${M.PAYS[i]}`]) },
  outputs: { text: "Apa yang dihasilkan oleh sumber: ikan daripada sumber yang menangkap ikan, bot daripada yang selebihnya. Lebih banyak yang satu sentiasa bermakna kurang yang lain.", facts: s => [['fish', `${f(M.fishOf(tok(s)), 1)} ribu t`], ['boats', f(M.boats(M.fishOf(tok(s))), 1)]] },
  wants: { text: "Apa yang diingini penduduk pulau. Tiada pembahagian sumber yang mencapainya: kehendak melebihi sumber. Itulah kekurangan.", facts: () => [["ikan yang dikehendaki", `${M.WANT.fish} ribu t (paling banyak yang mungkin ${M.MAXF})`], ["bot yang dikehendaki", `${M.WANT.boats} (paling banyak yang mungkin ${M.MAXB})`]] },
  effcurve: { text: "LKP dan gabungan yang boleh dicapai pada atau di dalamnya (berlorek). Di luarnya tidak boleh dicapai dengan sumber dan teknologi hari ini.", facts: () => [["semua ikan", `${M.MAXF} ribu t`], ["semua bot", `${M.MAXB}`]] },
  mover: { text: "Satu titik pengeluaran. Di dalam: sumber terbiar atau disalahgunakan. Pada lengkung: cekap. Di luar: tidak boleh dicapai buat masa ini.", facts: s => { const a = M.effAt(M.clk(s, 'eff')); return [['fish', f(a.fish, 1)], ['boats', f(a.boats, 1)], ['', M.STOPS[a.k].kind]]; } },
  constant: { text: "LKP lurus: sumber sama baik untuk kedua-dua barang, jadi setiap unit ikan menelan bilangan bot yang sama.", facts: () => [["kos lepas bagi 1 ikan", `${M.LIN_OC} boats`], ["bagi 1 bot", `${g(1 / M.LIN_OC)} fish`]] },
  ppc0: { text: "LKP dengan sumber dan teknologi hari ini.", facts: () => [["semua ikan", `${M.MAXF}`], ["semua bot", `${M.MAXB}`]] },
  ppc1: { text: "LKP selepas perubahan sumber atau teknologi. Ke luar: pertumbuhan. Berputar: teknologi untuk satu barang. Ke dalam: sumber hilang.", facts: s => { const g0 = M.growAt(M.clk(s, 'grow')); return [['now', M.GROW.cases[g0.k].name], ["semua ikan", f(M.MAXF * g0.kx, 1)], ["semua bot", f(M.MAXB * g0.ky, 1)]]; } },
  ppcA: { text: `LKP lurus Negara A: ${TR.A.wheat} gandum atau ${TR.A.cloth} kain. Ia mempunyai kelebihan mutlak dalam kedua-duanya, dan kelebihan berbanding dalam gandum.`, facts: () => [["1 gandum berkos", `${g(M.OCW.A)} cloth`], ["1 kain berkos", `${g(M.OCC.A)} wheat`]] },
  ppcB: { text: `LKP lurus Negara B: ${TR.B.wheat} gandum atau ${TR.B.cloth} kain. Kelebihan bandingannya ialah kain.`, facts: () => [["1 gandum berkos", `${g(M.OCW.B)} cloth`], ["1 kain berkos", `${g(M.OCC.B)} wheat`]] },
  consume: { text: "Apa yang digunakan setiap negara. Kelabu: tanpa perdagangan, pada LKP sendiri. Merah: dengan pengkhususan, kemudian berdagang, ia berakhir melepasi LKP-nya.", facts: s => { const t = M.tradeAt(M.clk(s, 'trade')); return [['now', t.phase], ['A', `${t.A[0].toFixed(0)} gandum, ${t.A[1].toFixed(0)} kain`], ['B', `${t.B[0].toFixed(0)} gandum, ${t.B[1].toFixed(0)} kain`]]; } },
  crates: { text: `Perdagangan: A menghantar ${TR.sent} gandum; B menghantar balik ${M.GOT} kain.`, facts: () => [['terms', `${TR.terms} kain bagi setiap gandum`], ["A menghantar", `${TR.sent} wheat`], ["B menghantar", `${M.GOT} cloth`]] },
  terms: { text: "Julat nisbah pertukaran yang diterima kedua-dua negara: antara kos lepas gandum kedua-dua negara. Titik merah ialah harga yang dipersetujui.", facts: () => [["kos gandum bagi A", `${g(M.OCW.A)} cloth`], ["kos gandum bagi B", `${g(M.OCW.B)} cloth`], ['agreed', `${TR.terms} cloth`]] },
  demand0: { text: `Permintaan asal untuk kopi: Qd = ${M.MK.d0} − ${M.MK.dp}P.`, facts: () => [["pada $2", `${M.qd(2)}`], ["pada $4", `${M.qd(4)}`]] },
  demand1: { text: "Permintaan sekarang. Perubahan pada penentu (citarasa, pendapatan, harga barang berkaitan, jangkaan, bilangan pembeli) menganjakkannya; perubahan harga tidak.", facts: alongFacts('demand', true) },
  demandpt: { text: "Harga dan kuantiti diminta: satu titik pada lengkung permintaan.", facts: alongFacts('demand', true) },
  supply0: { text: `Penawaran asal kopi: Qs = ${M.MK.sp}P − ${-M.MK.s0}.`, facts: () => [["pada $2", `${M.qs(2)}`], ["pada $4", `${M.qs(4)}`]] },
  supply1: { text: "Penawaran sekarang. Perubahan pada harga input, teknologi, bilangan penjual, cukai atau subsidi, jangkaan atau harga barang lain menganjakkannya.", facts: alongFacts('supply', false) },
  supplypt: { text: "Harga dan kuantiti ditawarkan: satu titik pada lengkung penawaran.", facts: alongFacts('supply', false) },
  mkt: { text: "Permintaan dan penawaran dalam pasaran kopi.", facts: () => [['P*', usd(E0.P)], ['Q*', `${E0.Q} ribu cawan`]] },
  eqpt: { text: "Keseimbangan: satu-satunya harga apabila kuantiti diminta sama dengan kuantiti ditawarkan.", facts: () => [['P*', usd(E0.P)], ['Q*', `${E0.Q}`]] },
  gap: { text: "Pada harga yang ditetapkan, jurang antara kuantiti diminta dan kuantiti ditawarkan: lebihan di atas keseimbangan, kekurangan di bawahnya. Anak panah ialah tekanan pada harga.", facts: s => { const P = held(s), d = M.qs(P) - M.qd(P); return [['price', usd(P)], ["Qd", M.qd(P).toFixed(0)], ["Qs", M.qs(P).toFixed(0)], [d > 0 ? 'surplus' : 'shortage', Math.abs(d).toFixed(0)]]; } },
  pline: { text: "Harga yang ditetapkan, dan tempat ia bertemu setiap lengkung: kuantiti diminta dan kuantiti ditawarkan.", facts: s => [['price', usd(held(s))]] },
  ghosts: { text: "Lengkung dan keseimbangan sebelum anjakan.", facts: () => [['P₁', usd(E0.P)], ['Q₁', `${E0.Q}`]] },
  dshift: { text: "Permintaan: merah semasa beralih.", facts: s => [["dianjak sebanyak", `${f(sh(s).a, 0)} ribu cawan`]] },
  sshift: { text: "Penawaran: merah semasa beralih.", facts: s => [["dianjak sebanyak", `${f(sh(s).b, 0)} ribu cawan`]] },
  neweq: { text: "Keseimbangan, bergerak di sepanjang lengkung yang tidak beralih ke tempat kedua-dua lengkung bersilang sekarang.", facts: s => { const e = sh(s); return [['P₂', usd(e.P)], ['Q₂', e.Q.toFixed(1)], ["P₁, Q₁", `${usd(E0.P)}, ${E0.Q}`]]; } },
  ...Object.fromEntries(M.DBL.cases.map((_, i) => [`dbl${i}`, { text: `${M.dblNames[i]}: ${M.dblSure[i]} Permintaan merah, penawaran biru; setiap anjakan dijalankan dua kali, dengan permintaan beralih lebih besar kemudian penawaran.`, facts: s => { const e = M.dblAt(M.clk(s, 'double'), i); return [['P', `${usd(E0.P)} → ${usd(e.P)}`], ['Q', `${E0.Q} → ${e.Q.toFixed(0)}`], ["permintaan berakhir", `${usd(DE[i][0].P)}, ${DE[i][0].Q}`], ["penawaran berakhir", `${usd(DE[i][1].P)}, ${DE[i][1].Q}`]]; } }])),
};
