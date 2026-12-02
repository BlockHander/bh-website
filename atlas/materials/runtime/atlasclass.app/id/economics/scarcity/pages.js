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
const ppcTable = tbl(['point', ...T.map(p => p.name)], [["ikan (ribu ton)", ...T.map(p => p.fish)], ['boats', ...T.map(p => p.boats)], ["perahu yang dikorbankan", '–', ...M.OC]]);
const outTable = tbl(['', 'wheat', 'cloth'], [["Negara A", TR.A.wheat, TR.A.cloth], ["Negara B", TR.B.wheat, TR.B.cloth]]);
const inTable = tbl(["jam untuk satu unit", 'wheat', 'cloth'], [["Negara A", g(M.HRS.A.wheat), g(M.HRS.A.cloth)], ["Negara B", g(M.HRS.B.wheat), g(M.HRS.B.cloth)]]);
const ocTable = tbl(["biaya peluang", "dari 1 gandum", "dari 1 kain"], [["Negara A", `${g(M.OCW.A)} cloth`, `${g(M.OCC.A)} wheat`], ["Negara B", `${g(M.OCW.B)} cloth`, `${g(M.OCC.B)} wheat`]]);
const gainTable = tbl(['', "tanpa perdagangan", "dengan perdagangan", 'gain'], [
  ["Negara A", `${TR.aut.A[0]} gandum, ${TR.aut.A[1]} kain`, `${M.CONS.A[0]} gandum, ${M.CONS.A[1]} kain`, `+${M.CONS.A[0] - TR.aut.A[0]} gandum, +${M.CONS.A[1] - TR.aut.A[1]} kain`],
  ["Negara B", `${TR.aut.B[0]} gandum, ${TR.aut.B[1]} kain`, `${M.CONS.B[0]} gandum, ${M.CONS.B[1]} kain`, `+${M.CONS.B[0] - TR.aut.B[0]} gandum, +${M.CONS.B[1] - TR.aut.B[1]} kain`]]);
const mktTable = tbl(["harga ($ per cangkir)", ...[1.5, 2, 2.5, 3, 3.5, 4, 4.5].map(p => p.toFixed(2))], [["jumlah yang diminta", ...[1.5, 2, 2.5, 3, 3.5, 4, 4.5].map(p => M.qd(p))], ["jumlah yang ditawarkan", ...[1.5, 2, 2.5, 3, 3.5, 4, 4.5].map(p => M.qs(p))]]);
const HI = E0.P + 1, LO = E0.P - 1;
const SE = M.SHIFT_END, DE = M.DBL_END;
const dblTable = tbl(["keduanya bergeser", 'P', 'Q'], [["permintaan ↑, penawaran ↑", '?', '↑'], ["permintaan ↓, penawaran ↓", '?', '↓'], ["permintaan ↑, penawaran ↓", '↑', '?'], ["permintaan ↓, penawaran ↑", '↓', '?']]);

export const PAGES = [
  {
    kicker: "Bab 1", title: "Konsep dasar ekonomi", sub: "kelangkaan, pilihan, perdagangan, dan pasar",
    body: `
      <p class="lede">Tidak pernah ada cukup segalanya. Ilmu ekonomi mempelajari bagaimana orang memilih apa yang dilakukan dengan apa yang mereka miliki.</p>
      <p>Gambar ini menunjukkan sebuah pulau hipotetis yang dapat menangkap ikan atau membuat perahu dengan pekerja, lahan, dan peralatan yang sama. Kurva itu adalah semua kombinasi terbaik yang dapat dihasilkannya. Telusuri dari A ke F: setiap tambahan seribu ton ikan menelan biaya berupa perahu, dan setiap tambahan menelan lebih banyak perahu daripada sebelumnya. Batang merah di sisi kanan adalah biaya-biaya itu, ${M.OC.join(', ')}: biaya tersebut naik.</p>
      <p>Satu gambar itu memuat isi bab ini. Sumber daya bersifat <b>langka</b>, sehingga memilih satu hal berarti melepaskan hal lain: itulah <b>biaya peluang</b>. Orang dan negara yang berbeda memiliki biaya peluang yang berbeda, sehingga mereka beruntung dengan <b>spesialisasi dan perdagangan</b>. Dan di pasar, pilihan pembeli dan penjual bertemu sebagai <b>permintaan</b> dan <b>penawaran</b>, lalu menetap pada satu harga.</p>
      <p>Ini adalah Unit 1 AP Macroeconomics, 5–10% dari bagian pilihan ganda. Unit ini singkat, tetapi setiap unit berikutnya bertumpu padanya: permintaan dan penawaran agregat (Unit 3), pasar uang (Unit 4), dan pasar valuta asing (Unit 6) semuanya digambar dan digeser seperti bab ini menggambar dan menggeser sebuah pasar.</p>
    `,
    cam: { target: [ST.ppc - 1.4, 0.1, 0], az: -16, el: 9, dist: 38 }, lit: 'ocbars', look: {}, scene: 'ppc',
    fig: "Setiap ikan membutuhkan lebih banyak perahu",
  },
  {
    kicker: '1.1', title: "Kelangkaan", sub: "sumber daya terbatas, keinginan tak terbatas",
    body: `      <p class="lede"><b>Kelangkaan</b> berarti keinginan tidak terbatas tetapi sumber daya untuk memenuhinya terbatas. Inilah sebabnya setiap pilihan memiliki biaya.</p>
      <p>Para ekonom menggolongkan sumber daya ke dalam empat <b>faktor produksi</b>, masing-masing dengan balas jasanya sendiri:</p>
      <ul>
        <li><b>Tanah</b>: sumber daya alam, dari ladang hingga stok ikan dan minyak. Dibayar dengan <b>sewa</b>.</li>
        <li><b>Tenaga kerja</b>: usaha manusia, fisik dan mental. Dibayar dengan <b>upah</b>. Keterampilan dan pendidikan adalah <b>modal manusia</b>.</li>
        <li><b>Modal</b>: benda yang dibuat untuk membuat benda lain: alat, mesin, bangunan. Dibayar dengan <b>bunga</b>. Uang bukan modal dalam pengertian ini; uang membeli modal.</li>
        <li><b>Kewirausahaan</b>: mengorganisasi ketiga faktor lainnya dan menanggung risiko usaha baru. Dibayar dengan <b>laba</b>.</li>
      </ul>
      <p>Gambar memberi pulau itu ${M.TOK.n} unit sumber daya. Setiap unit bekerja untuk menangkap ikan atau membuat perahu, tidak keduanya. Memindahkan satu unit ke penangkapan ikan (merah) menghasilkan lebih banyak ikan dan lebih sedikit perahu. Bagaimanapun pembagiannya, hasilnya tidak pernah mencapai yang diinginkan penduduk pulau (abu-abu): ${M.WANT.fish} ribu ton ikan dan ${M.WANT.boats} perahu. Kesenjangan itu tidak pernah tertutup. Itulah kelangkaan.</p>
      <p>Kelangkaan bukan kemiskinan: negara kaya pun menghadapinya, karena keinginannya tumbuh seiring kemampuannya. Dan kelangkaan bukan kekurangan pasokan, yaitu kesenjangan sementara di pasar pada satu harga (1.6).</p>`,
    cam: { target: [ST.scarce - 0.4, -0.6, 0], az: -10, el: 10, dist: 37 }, lit: 'factors', look: {}, scene: 'scarce',
    fig: "Sumber daya terbagi dua",
  },
  {
    kicker: '1.1', title: "Siapa yang memutuskan", sub: "sistem ekonomi, dan cara para ekonom berargumen",
    body: `
      <p class="lede">Karena sumber daya langka, setiap masyarakat menjawab tiga pertanyaan: <b>apa</b> yang diproduksi, <b>bagaimana</b> memproduksinya, dan <b>untuk siapa</b>.</p>
      <ul>
        <li>Dalam <b>ekonomi pasar</b>, individu dan perusahaan menjawabnya, melalui harga, dengan hak milik pribadi dan pertukaran sukarela. <i>Wealth of Nations</i> karya Adam Smith (1776) berpendapat bahwa orang yang mengejar kepentingannya sendiri di pasar dituntun, seakan oleh <b>tangan tak terlihat</b>, untuk melayani orang lain.</li>
        <li>Dalam <b>ekonomi komando</b>, pemerintah yang memutuskan: pemerintah memiliki sumber daya dan merencanakan output.</li>
        <li>Setiap ekonomi nyata adalah <b>ekonomi campuran</b>: sebagian besar pasar, dengan pemerintah menyediakan sebagian barang, menetapkan aturan, dan mendistribusikan ulang pendapatan. Perekonomian berbeda dalam campurannya.</li>
      </ul>
      <p><b>Mikroekonomi</b> mempelajari pilihan masing-masing rumah tangga, perusahaan, dan pasar; <b>makroekonomi</b>, yaitu mata pelajaran ini, mempelajari perekonomian secara keseluruhan: total output, pengangguran, inflasi, pertumbuhan.</p>
      <p>Pernyataan <b>positif</b> menyatakan apa yang ada, dan dapat diuji: ‘upah minimum yang lebih tinggi mengurangi lapangan kerja remaja.’ Pernyataan <b>normatif</b> menyatakan apa yang seharusnya: ‘upah minimum seharusnya dinaikkan.’ Kata seperti <i>seharusnya</i>, <i>adil</i>, atau <i>terlalu banyak</i> menandai pernyataan normatif.</p>
      <p>Model ekonomi juga menganggap hal lain tetap, <b>ceteris paribus</b>, untuk melihat satu sebab pada satu waktu. Setiap kurva dalam bab ini digambar dengan cara itu.</p>
    `,
    cam: { target: [ST.scarce - 0.4, -0.6, 0], az: 7, el: 6, dist: 37 }, lit: 'trays', look: {}, scene: 'scarce',
    fig: "Apa, bagaimana, untuk siapa",
  },
  {
    kicker: '1.2', title: "Biaya peluang", sub: "kurva kemungkinan produksi",
    body: `
      <p class="lede"><b>Biaya peluang</b> dari suatu pilihan adalah nilai alternatif terbaik berikutnya yang dikorbankan.</p>
      <p><b>Kurva kemungkinan produksi</b> (PPC) menunjukkan jumlah maksimum dua barang yang dapat dibuat suatu perekonomian, dengan sumber daya dan teknologi yang tetap dan terpakai penuh. Milik pulau ini:</p>
      ${ppcTable}
      <p>Bergerak dari C ke D menambah 1 ribu ton ikan dan mengorbankan ${T[2].boats} − ${T[3].boats} = ${M.OC[2]} perahu. Biaya peluang ikan itu adalah ${M.OC[2]} perahu. Sebaliknya, dari D ke C, biaya peluang tiap ${M.OC[2]} perahu itu adalah 1/${M.OC[2]} ribu ton ikan: yang satu adalah kebalikan dari yang lain.</p>
      <p>Gambar menunjukkan tiap langkah: biru, satu unit ikan tambahan; merah, perahu yang dikorbankan. Di antara dua titik, biaya peluang adalah kemiringan kurva (tanpa memperhatikan tandanya): besar penurunan pada sumbu vertikal per unit pertambahan pada sumbu horizontal.</p>
      <p>Langkah merah makin besar, ${M.OC.join(', ')}: <b>biaya peluang yang meningkat</b>. Sumber daya pertama yang dialihkan ke penangkapan ikan adalah yang paling mahir menangkap ikan dan paling buruk membuat perahu; yang terakhir adalah pembuat kapal yang terampil, yang hanya menangkap sedikit ikan dan membuat banyak perahu tak terbangun. Karena sumber daya tidak sama cocoknya untuk kedua barang, PPC-nya <b>melengkung ke luar</b> (cekung terhadap titik asal).</p>`,
    cam: { target: [ST.ppc - 1.0, 0.1, 0], az: -3, el: 3, dist: 37 }, lit: 'stairs', look: {}, scene: 'ppc',
    fig: "Perahu yang dikorbankan per ikan",
  },
  {
    kicker: '1.2', title: "Pada, di dalam, dan di luar kurva", sub: "efisiensi, dan biaya konstan",
    body: `
      <p class="lede">Letak sebuah titik terhadap PPC menunjukkan seberapa baik perekonomian memakai sumber dayanya.</p>
      <ul>
        <li><b>Pada</b> kurva: <b>efisien secara produktif</b>. Membuat lebih banyak satu barang berarti membuat lebih sedikit barang lainnya.</li>
        <li><b>Di dalam</b> kurva: <b>tidak efisien</b>, atau sumber daya <b>menganggur</b>. Pada (${M.STOPS[0].fish}, ${M.STOPS[0].boats}) pulau ini dapat membuat ${M.STOPS[1].boats - M.STOPS[0].boats} perahu lagi tanpa mengorbankan ikan. Resesi membawa perekonomian ke sini; resesi tidak menggeser kurva.</li>
        <li><b>Di luar</b> kurva: <b>tidak dapat dicapai</b> dengan sumber daya dan teknologi saat ini, seperti (${M.STOPS[2].fish}, ${M.STOPS[2].boats}). Pertumbuhan atau perdagangan (1.3) dapat mencapainya.</li>
      </ul>
      <p>Setiap titik pada kurva efisien secara produktif, tetapi tidak sama baiknya. Satu-satunya titik yang menghasilkan kombinasi yang paling dihargai masyarakat adalah <b>efisien secara alokatif</b>.</p>
      <p>Jika sumber daya sama baiknya untuk kedua barang, biaya peluang sama di setiap langkah dan PPC berupa <b>garis lurus</b>: <b>biaya peluang konstan</b>. Pada grafik kecil, setiap unit ikan selalu berbiaya ${M.LIN_OC} perahu, yaitu kemiringan garis itu. Soal AP memakai PPC garis lurus untuk keunggulan komparatif (1.3); yang melengkung untuk biaya yang meningkat.</p>`,
    cam: { target: [ST.eff - 0.9, 0.3, 0], az: -3, el: 3, dist: 38 }, lit: 'mover', look: {}, scene: 'eff',
    fig: "Dapat dicapai dan tidak",
  },
  {
    kicker: '1.2', title: "Menggeser kurva", sub: "pertumbuhan ekonomi",
    body: `
      <p class="lede"><b>Pertumbuhan ekonomi</b> adalah pergeseran PPC ke luar: perekonomian dapat membuat lebih banyak kedua barang.</p>
      <p>PPC digambar untuk sumber daya dan teknologi tertentu, sehingga hanya perubahan keduanya yang menggesernya:</p>
      <ul>
        <li><b>Ke luar</b>: lebih banyak sumber daya (angkatan kerja lebih besar, lebih banyak modal, sumber daya alam baru), lebih banyak modal manusia, atau teknologi yang lebih baik.</li>
        <li><b>Berputar</b>: teknologi yang lebih baik untuk satu barang saja. Jaring yang lebih baik menggeser ujung ikan ke luar; ujung perahu tetap di tempatnya, karena hasil bila semuanya perahu tidak berubah. Meski begitu pulau ini kini dapat memiliki lebih banyak perahu juga: membuat ikannya memerlukan sumber daya lebih sedikit, sehingga lebih banyak tersisa untuk perahu.</li>
        <li><b>Ke dalam</b>: sumber daya hancur atau hilang, karena perang, bencana alam, atau emigrasi.</li>
      </ul>
      <p>Bukan penggeser: pengangguran dan resesi (titik di dalam kurva), dan perubahan selera orang (pergerakan sepanjang kurva).</p>
      <p>Pilihan hari ini menggeser kurva esok hari. Perahu adalah <b>barang modal</b>; ikan adalah <b>barang konsumsi</b>. Pulau yang membuat lebih banyak perahu sekarang makan lebih sedikit sekarang, tetapi dengan lebih banyak perahu PPC-nya bergeser lebih jauh ke luar nantinya. Perekonomian yang memilih lebih banyak barang modal tumbuh lebih cepat.</p>`,
    cam: { target: [ST.grow - 0.4, 0, 0], az: -3, el: 3, dist: 28 }, lit: 'ppc1', look: {}, scene: 'grow',
    fig: "Keluar, berputar, masuk",
  },
  {
    kicker: '1.3', title: "Keunggulan komparatif", sub: "siapa yang sebaiknya membuat apa",
    body: `
      <p class="lede">Seorang produsen memiliki <b>keunggulan komparatif</b> dalam suatu barang bila ia dapat membuatnya dengan biaya peluang lebih rendah daripada produsen lain. Perdagangan mengikuti keunggulan komparatif, bukan keunggulan absolut.</p>
      <p>Dua negara hipotetis, masing-masing memakai seluruh sumber dayanya (tabel <b>keluaran</b>):</p>
      ${outTable}
      <p>Negara A memiliki <b>keunggulan absolut</b> dalam kedua barang: dengan sumber dayanya ia membuat lebih banyak dari masing-masing. Itu tidak menentukan siapa yang sebaiknya membuat apa. Biaya peluanglah yang menentukan. A mengorbankan ${TR.A.cloth} kain untuk ${TR.A.wheat} gandum, sehingga 1 gandum berbiaya ${TR.A.cloth}/${TR.A.wheat} = ${g(M.OCW.A)} kain. Dengan data keluaran, bagilah barang <i>lainnya</i> dengan barang yang sedang dihitung biayanya (‘lain per’).</p>
      ${ocTable}
      <p>A membuat gandum lebih murah (${g(M.OCW.A)} dibanding ${g(M.OCW.B)} kain): A memiliki keunggulan komparatif dalam gandum. B membuat kain lebih murah (${g(M.OCC.B)} dibanding ${g(M.OCC.A)} gandum): B memilikinya dalam kain. Biaya peluang saling berkebalikan, sehingga setiap negara selalu memiliki keunggulan komparatif dalam satu barang (kecuali biaya mereka sama).</p>
      <p>Fakta yang sama sebagai tabel <b>masukan</b>, yaitu jam kerja yang dibutuhkan masing-masing untuk satu unit (dengan ${TR.hours} jam kerja):</p>
      ${inTable}
      <p>Jam lebih sedikit berarti keunggulan absolut. Kini bagilah jam barang itu sendiri dengan jam barang lainnya (‘masukan: sendiri per’): 1 gandum berbiaya A ${g(M.HRS.A.wheat)}/${g(M.HRS.A.cloth)} = ${g(M.OCW.A)} kain. Jawabannya sama.</p>
      <p>David Ricardo mengemukakan argumen ini pada 1817 dengan kasus serupa: Portugal membutuhkan lebih sedikit pekerja daripada Inggris untuk anggur maupun kain, namun keduanya beruntung ketika Portugal membuat anggur dan Inggris membuat kain.</p>`,
    cam: { target: [ST.trade, 0, 0], az: -3, el: 3, dist: 50 }, lit: 'ppcA', look: {}, scene: 'trade',
    fig: "Absolut dan komparatif",
  },
  {
    kicker: '1.3', title: "Keuntungan dari perdagangan", sub: "berspesialisasi, berdagang, dan mengonsumsi melampaui kurva",
    body: `
      <p class="lede">Ketika tiap negara berspesialisasi pada barang yang menjadi keunggulan komparatifnya dan mereka berdagang, keduanya dapat mengonsumsi kombinasi di luar PPC masing-masing.</p>
      <p>Tanpa perdagangan setiap negara mengonsumsi apa yang dibuatnya, yaitu titik pada PPC sendiri: A di (${TR.aut.A.join(', ')}), B di (${TR.aut.B.join(', ')}), gandum lebih dulu. Bersama-sama: ${TR.aut.A[0] + TR.aut.B[0]} gandum dan ${TR.aut.A[1] + TR.aut.B[1]} kain.</p>
      <p>Sekarang A hanya membuat gandum (${TR.A.wheat}) dan B hanya kain (${TR.B.cloth}). Bersama-sama: ${TR.A.wheat} gandum dan ${TR.B.cloth} kain, lebih banyak keduanya. A mengirim ${TR.sent} gandum ke B untuk ${M.GOT} kain: ${TR.terms} kain per gandum.</p>
      ${gainTable}
      <p>Setiap titik merah berada di luar PPC negaranya. A sendiri hanya dapat membuat ${M.onPPC('A', M.CONS.A[1])} gandum dengan ${M.CONS.A[1]} kain; B hanya ${M.onPPC('B', M.CONS.B[1])}.</p>
      <p><b>Rasio perdagangan</b>, yaitu harga satu barang dalam barang lain, harus berada di antara kedua biaya peluang, di sini antara ${g(M.OCW.A)} dan ${g(M.OCW.B)} kain per gandum. Pada ${TR.terms}, A mendapat lebih banyak kain untuk gandumnya daripada ${g(M.OCW.A)} yang ia korbankan bila membuat kain sendiri, dan B membayar kurang dari ${g(M.OCW.B)} kain yang akan menjadi biaya gandum itu di negaranya. Di luar rentang itu, satu negara lebih suka membuat sendiri barangnya.</p>`,
    cam: { target: [ST.trade, -0.2, 0], az: 4, el: 6, dist: 50 }, lit: 'consume', look: {}, scene: 'trade',
    fig: "Keduanya mengonsumsi melampaui kurva mereka",
  },
  {
    kicker: '1.4', title: "Tuntutan", sub: "hukum permintaan",
    body: `
      <p class="lede"><b>Permintaan</b> adalah jumlah yang mau dan mampu dibeli pembeli pada setiap harga, ceteris paribus. <b>Hukum permintaan</b>: ketika harga naik, jumlah yang diminta turun.</p>
      <p>Pasar kopi hipotetis, jumlah dalam ribuan cangkir per hari:</p>
      ${mktTable}
      <p>Kurva permintaan miring ke bawah karena tiga alasan:</p>
      <ul>
        <li><b>Efek substitusi</b>: harga yang lebih tinggi membuat barang lain relatif lebih murah, sehingga pembeli beralih ke barang itu.</li>
        <li><b>Efek pendapatan</b>: harga yang lebih tinggi membuat pendapatan yang sama membeli lebih sedikit.</li>
        <li><b>Utilitas marjinal yang menurun</b>: setiap cangkir tambahan memberi kepuasan lebih kecil daripada sebelumnya, sehingga pembeli membayar lebih sedikit untuk jumlah lebih banyak.</li>
      </ul>
      <p>Pada gambar, harga bergerak lebih dulu, dari ${usd(LO)} ke ${usd(HI)}: titik bergeser <b>sepanjang</b> kurva. Itu adalah <b>perubahan jumlah yang diminta</b>, dari ${M.qd(LO)} ke ${M.qd(HI)}. Perubahan harga barang itu sendiri tidak pernah menggeser kurva permintaannya.</p>`,
    cam: { target: [ST.demand + 0.2, 0.2, 0], az: -3, el: 3, dist: 29 }, lit: 'demandpt', look: {}, scene: 'demand',
    fig: "Sepanjang kurva, lalu bergeser",
  },
  {
    kicker: '1.4', title: "Pergeseran permintaan", sub: "perubahan permintaan",
    body: `
      <p class="lede"><b>Perubahan permintaan</b> menggeser seluruh kurva: pada setiap harga, pembeli menginginkan lebih banyak (ke kanan) atau lebih sedikit (ke kiri). Hanya perubahan pada hal selain harga barang itu sendiri yang melakukannya.</p>
      <p><b>Determinan permintaan</b>:</p>
      <ul>
        <li><b>Selera</b> dan preferensi: laporan bahwa kopi menyehatkan menggeser permintaan ke kanan.</li>
        <li><b>Pendapatan</b>: untuk <b>barang normal</b>, pendapatan lebih besar menaikkan permintaan; untuk <b>barang inferior</b> (naik bus, merek toko), pendapatan lebih besar menurunkannya.</li>
        <li><b>Harga barang terkait</b>: kenaikan harga <b>barang substitusi</b> (teh) menaikkan permintaan kopi; kenaikan harga <b>barang komplementer</b> (kue, mesin kopi) menurunkannya.</li>
        <li><b>Ekspektasi</b>: pembeli yang memperkirakan harga atau pendapatannya naik membeli lebih banyak sekarang.</li>
        <li><b>Jumlah pembeli</b>: lebih banyak orang di pasar, permintaan lebih besar.</li>
      </ul>
      <p>Pada gambar, harga tetap di ${usd(E0.P)} dan kurvanya sendiri bergeser, ${M.ALONG.shift} ribu cangkir ke kanan, lalu ke kiri: jumlah pada ${usd(E0.P)} berubah dari ${E0.Q} menjadi ${M.qd(E0.P, M.ALONG.shift)}, lalu menjadi ${M.qd(E0.P, -M.ALONG.shift)}.</p>
      <p>Bedakan istilahnya. ‘Permintaan’ adalah seluruh kurva; ‘jumlah yang diminta’ adalah satu titik pada kurva. Perubahan harga menyebabkan perubahan jumlah yang diminta; sebuah determinan menyebabkan perubahan permintaan.</p>`,
    cam: { target: [ST.demand + 0.2, 0.2, 0], az: 4, el: 5, dist: 29 }, lit: 'demand1', look: {}, scene: 'demand',
    fig: "Kurvanya sendiri yang bergerak",
  },
  {
    kicker: '1.5', title: "Penawaran", sub: "hukum penawaran, dan apa yang menggesernya",
    body: `
      <p class="lede"><b>Penawaran</b> adalah jumlah barang yang bersedia dan mampu dijual oleh penjual pada setiap harga, dengan hal lain tetap (ceteris paribus). <b>Hukum penawaran</b>: ketika harga naik, jumlah yang ditawarkan naik.</p>
      <p>Harga yang lebih tinggi membuat setiap cangkir lebih menguntungkan, dan menutup biaya yang lebih tinggi untuk menghasilkan lebih banyak: menambah output biasanya menelan biaya lebih besar per unit (biaya marjinal yang meningkat), seperti yang ditunjukkan PPC yang melengkung ke luar. Maka kurva penawaran miring ke atas. Pada gambar, kenaikan harga dari ${usd(LO)} ke ${usd(HI)} menaikkan jumlah yang ditawarkan dari ${M.qs(LO)} ke ${M.qs(HI)}: sebuah pergerakan di sepanjang kurva.</p>
      <p><b>Determinan penawaran</b> menggeser seluruh kurva:</p>
      <ul>
        <li><b>Harga input</b>: biji kopi yang lebih mahal atau upah yang lebih tinggi menggeser penawaran ke kiri.</li>
        <li><b>Teknologi</b> dan produktivitas: mesin yang lebih cepat menggesernya ke kanan.</li>
        <li><b>Jumlah penjual</b>: lebih banyak kafe, lebih banyak penawaran.</li>
        <li><b>Pajak dan subsidi</b>: pajak atas setiap unit menggeser penawaran ke kiri; subsidi ke kanan. Regulasi yang menaikkan biaya juga demikian.</li>
        <li><b>Ekspektasi</b> penjual: jika mereka memperkirakan harga lebih tinggi nanti, mereka mungkin menahan penawaran sekarang.</li>
        <li><b>Harga barang lain</b> yang dapat dibuat penjual: jika teh lebih menguntungkan, kafe menawarkan kopi lebih sedikit.</li>
      </ul>
      <p>Pergeseran ke kanan adalah <b>kenaikan penawaran</b>: lebih banyak ditawarkan pada setiap harga. Pada grafik, itu juga berarti <i>turun</i>: setiap jumlah kini ditawarkan pada harga yang lebih rendah. Katakan 'kanan' dan 'kiri', jangan 'atas', agar tidak membingungkan.</p>`,
    cam: { target: [ST.supply + 0.2, 0.2, 0], az: -3, el: 3, dist: 29 }, lit: 'supply1', look: {}, scene: 'supply',
    fig: "Penawaran, sepanjang kurva dan bergeser",
  },
  {
    kicker: '1.6', title: "Keseimbangan pasar", sub: "kelebihan, kekurangan, dan harga yang menyeimbangkan pasar",
    body: `
      <p class="lede">Pasar berada dalam <b>keseimbangan</b> pada harga ketika jumlah yang diminta sama dengan jumlah yang ditawarkan. Di sana, pasar terkosongkan.</p>
      <p>Pada pasar kopi itu adalah <i>P</i>* = ${usd(E0.P)} dan <i>Q</i>* = ${E0.Q} ribu cangkir: pada tabel di ${usd(E0.P)}, keduanya ${E0.Q}.</p>
      <p>Jika harga ditahan di titik lain, pasar berada dalam <b>ketidakseimbangan</b>:</p>
      <ul>
        <li><b>Di atas</b> keseimbangan, pada ${usd(HI)}: penjual menawarkan ${M.qs(HI)} tetapi pembeli hanya membeli ${M.qd(HI)}. Terjadi <b>surplus</b> sebesar ${M.qs(HI) - M.qd(HI)}: kopi tak terjual. Penjual menurunkan harga.</li>
        <li><b>Di bawahnya</b>, pada ${usd(LO)}: pembeli menginginkan ${M.qd(LO)} tetapi penjual menawarkan ${M.qs(LO)}. Terjadi <b>kekurangan</b> sebesar ${M.qd(LO) - M.qs(LO)}: antrean dan rak kosong. Pembeli menawar harga naik.</li>
      </ul>
      <p>Batang merah adalah selisihnya, diukur melintang, dalam jumlah; panah adalah tekanan pada harga. Bagaimanapun, harga terdorong menuju ${usd(E0.P)}, dan selisihnya menutup. Harga maksimum yang ditetapkan hukum di bawah keseimbangan (<b>plafon harga</b>) mempertahankan kekurangan; harga minimum di atasnya (<b>harga dasar</b>) mempertahankan surplus.</p>
      <p>Jumlah yang benar-benar terjual adalah yang lebih kecil dari keduanya: pada ${usd(HI)} hanya ${M.qd(HI)} yang dibeli, pada ${usd(LO)} hanya ${M.qs(LO)} yang dijual.</p>`,
    cam: { target: [ST.eq + 0.2, 0.2, 0], az: -3, el: 3, dist: 29 }, lit: 'gap', look: {}, scene: 'eq',
    fig: "Harga yang ditahan di luar keseimbangan",
  },
  {
    kicker: '1.6', title: "Perubahan keseimbangan", sub: "satu kurva bergeser",
    body: `
      <p class="lede">Ketika permintaan atau penawaran bergeser, keseimbangan bergerak di sepanjang kurva lainnya menuju harga dan jumlah yang baru.</p>
      <p>Kerjakan dalam tiga langkah, dan gambarlah: (1) kurva mana yang bergeser, dan mengapa; (2) ke arah mana; (3) baca perpotongan yang baru dibandingkan yang lama. Beri label sumbu <i>P</i> dan <i>Q</i>, kurva D dan S, keseimbangan lama <i>P</i><sub>1</sub>, <i>Q</i><sub>1</sub> dan yang baru <i>P</i><sub>2</sub>, <i>Q</i><sub>2</sub>, dengan panah untuk pergeseran.</p>
      <ul>
        <li>Permintaan <b>naik</b> (ke kanan): <i>P</i> ↑, <i>Q</i> ↑. Di sini ${M.SHIFT.by} ribu cangkir: ${usd(E0.P)} → ${usd(SE[0].P)}, ${E0.Q} → ${SE[0].Q}.</li>
        <li>Permintaan <b>turun</b> (ke kiri): <i>P</i> ↓, <i>Q</i> ↓: ${usd(SE[1].P)}, ${SE[1].Q}.</li>
        <li>Penawaran <b>naik</b> (ke kanan): <i>P</i> ↓, <i>Q</i> ↑: ${usd(SE[2].P)}, ${SE[2].Q}.</li>
        <li>Penawaran <b>turun</b> (ke kiri): <i>P</i> ↑, <i>Q</i> ↓: ${usd(SE[3].P)}, ${SE[3].Q}.</li>
      </ul>
      <p>Pergeseran permintaan menggerakkan harga dan jumlah ke arah yang <i>sama</i>; pergeseran penawaran menggerakkannya ke arah yang <i>berlawanan</i>.</p>
      <p>Waspadai jebakan: ketika permintaan naik, harga naik, dan penjual menawarkan lebih banyak. Itu adalah pergerakan <i>di sepanjang</i> kurva penawaran, kenaikan jumlah yang ditawarkan, bukan kenaikan penawaran. Kurva penawaran tidak bergeser.</p>`,
    cam: { target: [ST.shift + 0.2, 0.2, 0], az: -3, el: 3, dist: 29 }, lit: 'neweq', look: {}, scene: 'shift',
    fig: "Keseimbangan bergeser",
  },
  {
    kicker: '1.6', title: "Ketika kedua kurva bergeser", sub: "satu perubahan pasti, yang lain tak tentu",
    body: `
      <p class="lede">Ketika permintaan dan penawaran bergeser bersamaan, salah satu dari harga dan jumlah punya arah yang pasti; yang lain bergantung pada pergeseran mana yang lebih besar, dan <b>tak tentu</b> tanpa besarnya.</p>
      ${dblTable}
      <p>Tinjau tiap pergeseran sendiri-sendiri. Permintaan naik menaikkan <i>P</i> dan <i>Q</i>; penawaran naik menurunkan <i>P</i> dan menaikkan <i>Q</i>. Keduanya mendorong <i>Q</i> naik, jadi <i>Q</i> pasti naik. Keduanya menarik <i>P</i> ke arah berlawanan, jadi <i>P</i> bisa ke arah mana saja.</p>
      <p>Gambar menjalankan setiap kasus dua kali. Dengan permintaan bergeser ${M.DBL.big} dan penawaran ${M.DBL.small}, lalu sebaliknya. Pada kasus pertama, <i>Q</i> naik ke ${DE[0][0].Q} kedua kalinya, tetapi <i>P</i> menjadi ${usd(DE[0][0].P)} lalu ${usd(DE[0][1].P)}: naik, lalu turun.</p>
      <p>Pada ujian, jawaban yang menyatakan perubahan pasti pada variabel yang tak tentu adalah salah. Jika soal tidak memberi besarnya, jawaban yang benar menyebut 'tak tentu' atau 'tidak dapat ditentukan'.</p>`,
    cam: { target: [ST.double - 0.25, 0, 0], az: -3, el: 3, dist: 38 }, lit: 'dbl0', look: {}, scene: 'double',
    fig: "Empat pergeseran ganda",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const px = s => M.ppcX(M.clk(s, 'ppc'));
const tok = s => M.tokN(M.clk(s, 'scarce'));
const alongFacts = (key, isD) => s => { const a = M.alongAt(M.clk(s, key)), q = isD ? M.qd(a.P, a.shift) : M.qs(a.P, a.shift); return [['price', usd(a.P)], [isD ? "jumlah yang diminta" : "jumlah yang ditawarkan", q.toFixed(0)], ["kurva bergeser sebesar", `${f(a.shift, 0)} ribu cangkir`]]; };
const held = s => M.heldP(M.clk(s, 'eq'));
const sh = s => M.shiftAt(M.clk(s, 'shift'));
export const PLATES = {
  frontier: { text: "Kurva kemungkinan produksi: jumlah perahu terbanyak yang dapat dibuat pulau untuk setiap hasil tangkapan ikan, dengan sumber daya dan teknologi tetap dan terpakai penuh. Melengkung ke luar, karena setiap ikan tambahan menelan lebih banyak perahu.", facts: () => M.TABLE.map(p => [p.name, `${p.fish} ikan, ${p.boats} perahu`]) },
  stairs: { text: "Di antara tiap pasang titik pada tabel: satu unit ikan tambahan (biru) dan perahu yang dikorbankan untuknya (merah). Langkah merah makin panjang: biaya peluang yang meningkat.", facts: () => M.OC.map((b, k) => [`${M.TABLE[k].name} → ${M.TABLE[k + 1].name}`, `${b} boat${b > 1 ? 's' : ''}`]) },
  walker: { text: "Kombinasi yang dipilih pulau, bergerak di sepanjang kurva. Setiap titik di atasnya efisien secara produktif: lebih banyak ikan berarti lebih sedikit perahu.", facts: s => [['fish', `${f(px(s), 1)} ribu ton`], ['boats', f(M.boats(px(s)), 1)]] },
  ocbars: { text: "Biaya peluang setiap tambahan seribu ton ikan, dalam perahu. Setiap tambahan lebih tinggi dari sebelumnya: sumber daya yang dipindahkan terakhir paling buruk dalam menangkap ikan.", facts: () => M.OC.map((b, k) => [`unit ${k + 1}`, `${b} boats`]) },
  trays: { text: "Dua kegunaan sumber daya pulau. Setiap unit bekerja pada salah satunya: untuk menambah yang satu, ambil sumber daya dari yang lain.", facts: s => [["pada penangkapan ikan", `${Math.floor(tok(s))} of ${M.TOK.n}`], ["pada pembuatan perahu", `${M.TOK.n - Math.floor(tok(s))} of ${M.TOK.n}`]] },
  factors: { text: "Empat faktor produksi: tanah (ubin), tenaga kerja (silinder), modal (kubus), dan kewirausahaan (kerucut). Yang bergerak berwarna merah.", facts: () => M.FACTORS.map((x, i) => [x, `paid ${M.PAYS[i]}`]) },
  outputs: { text: "Apa yang dihasilkan sumber daya: ikan dari yang bekerja menangkap ikan, perahu dari sisanya. Lebih banyak yang satu selalu berarti lebih sedikit yang lain.", facts: s => [['fish', `${f(M.fishOf(tok(s)), 1)} ribu ton`], ['boats', f(M.boats(M.fishOf(tok(s))), 1)]] },
  wants: { text: "Apa yang diinginkan penduduk pulau. Tidak ada pembagian sumber daya yang mencapainya: keinginan melampaui sumber daya. Itulah kelangkaan.", facts: () => [["ikan yang diinginkan", `${M.WANT.fish} ribu ton (maksimum ${M.MAXF})`], ["perahu yang diinginkan", `${M.WANT.boats} (maksimum ${M.MAXB})`]] },
  effcurve: { text: "PPC dan kombinasi yang dapat dicapai pada atau di dalamnya (diarsir). Di luarnya tidak dapat dicapai dengan sumber daya dan teknologi saat ini.", facts: () => [["semua ikan", `${M.MAXF} ribu ton`], ["semua perahu", `${M.MAXB}`]] },
  mover: { text: "Sebuah titik produksi. Di dalam: sumber daya menganggur atau salah pakai. Pada kurva: efisien. Di luar: belum dapat dicapai.", facts: s => { const a = M.effAt(M.clk(s, 'eff')); return [['fish', f(a.fish, 1)], ['boats', f(a.boats, 1)], ['', M.STOPS[a.k].kind]]; } },
  constant: { text: "PPC lurus: sumber daya sama baiknya untuk kedua barang, sehingga setiap unit ikan menelan jumlah perahu yang sama.", facts: () => [["biaya peluang 1 ikan", `${M.LIN_OC} boats`], ["dari 1 perahu", `${g(1 / M.LIN_OC)} fish`]] },
  ppc0: { text: "PPC dengan sumber daya dan teknologi saat ini.", facts: () => [["semua ikan", `${M.MAXF}`], ["semua perahu", `${M.MAXB}`]] },
  ppc1: { text: "PPC setelah perubahan sumber daya atau teknologi. Ke luar: pertumbuhan. Berputar: teknologi untuk satu barang. Ke dalam: sumber daya hilang.", facts: s => { const g0 = M.growAt(M.clk(s, 'grow')); return [['now', M.GROW.cases[g0.k].name], ["semua ikan", f(M.MAXF * g0.kx, 1)], ["semua perahu", f(M.MAXB * g0.ky, 1)]]; } },
  ppcA: { text: `PPC lurus Negara A: ${TR.A.wheat} gandum atau ${TR.A.cloth} kain. Negara A memiliki keunggulan absolut pada keduanya, dan keunggulan komparatif pada gandum.`, facts: () => [["1 gandum berbiaya", `${g(M.OCW.A)} cloth`], ["1 kain berbiaya", `${g(M.OCC.A)} wheat`]] },
  ppcB: { text: `PPC lurus Negara B: ${TR.B.wheat} gandum atau ${TR.B.cloth} kain. Keunggulan komparatifnya adalah kain.`, facts: () => [["1 gandum berbiaya", `${g(M.OCW.B)} cloth`], ["1 kain berbiaya", `${g(M.OCC.B)} wheat`]] },
  consume: { text: "Apa yang dikonsumsi tiap negara. Abu-abu: tanpa perdagangan, pada PPC-nya sendiri. Merah: dengan berspesialisasi lalu berdagang, berakhir di luar PPC-nya.", facts: s => { const t = M.tradeAt(M.clk(s, 'trade')); return [['now', t.phase], ['A', `${t.A[0].toFixed(0)} gandum, ${t.A[1].toFixed(0)} kain`], ['B', `${t.B[0].toFixed(0)} gandum, ${t.B[1].toFixed(0)} kain`]]; } },
  crates: { text: `Perdagangan: A mengirim ${TR.sent} gandum; B mengirim kembali ${M.GOT} kain.`, facts: () => [['terms', `${TR.terms} kain per gandum`], ["A mengirim", `${TR.sent} wheat`], ["B mengirim", `${M.GOT} cloth`]] },
  terms: { text: "Rentang rasio perdagangan yang diterima kedua negara: di antara biaya peluang gandum kedua negara. Titik merah adalah harga yang mereka sepakati.", facts: () => [["biaya gandum bagi A", `${g(M.OCW.A)} cloth`], ["biaya gandum bagi B", `${g(M.OCW.B)} cloth`], ['agreed', `${TR.terms} cloth`]] },
  demand0: { text: `Permintaan awal akan kopi: Qd = ${M.MK.d0} − ${M.MK.dp}P.`, facts: () => [["pada $2", `${M.qd(2)}`], ["pada $4", `${M.qd(4)}`]] },
  demand1: { text: "Permintaan sekarang. Perubahan pada determinan (selera, pendapatan, harga barang terkait, ekspektasi, jumlah pembeli) menggesernya; perubahan harga tidak.", facts: alongFacts('demand', true) },
  demandpt: { text: "Harga dan jumlah yang diminta: satu titik pada kurva permintaan.", facts: alongFacts('demand', true) },
  supply0: { text: `Penawaran awal kopi: Qs = ${M.MK.sp}P − ${-M.MK.s0}.`, facts: () => [["pada $2", `${M.qs(2)}`], ["pada $4", `${M.qs(4)}`]] },
  supply1: { text: "Penawaran sekarang. Perubahan harga input, teknologi, jumlah penjual, pajak atau subsidi, ekspektasi, atau harga barang lain menggesernya.", facts: alongFacts('supply', false) },
  supplypt: { text: "Harga dan jumlah yang ditawarkan: satu titik pada kurva penawaran.", facts: alongFacts('supply', false) },
  mkt: { text: "Permintaan dan penawaran di pasar kopi.", facts: () => [['P*', usd(E0.P)], ['Q*', `${E0.Q} ribu cangkir`]] },
  eqpt: { text: "Keseimbangan: satu-satunya harga ketika jumlah yang diminta sama dengan jumlah yang ditawarkan.", facts: () => [['P*', usd(E0.P)], ['Q*', `${E0.Q}`]] },
  gap: { text: "Pada harga yang ditahan, selisih antara jumlah yang diminta dan jumlah yang ditawarkan: surplus di atas keseimbangan, kekurangan di bawahnya. Panah adalah tekanan pada harga.", facts: s => { const P = held(s), d = M.qs(P) - M.qd(P); return [['price', usd(P)], ["Qd", M.qd(P).toFixed(0)], ["Qs", M.qs(P).toFixed(0)], [d > 0 ? 'surplus' : 'shortage', Math.abs(d).toFixed(0)]]; } },
  pline: { text: "Harga yang ditahan, dan titik temunya dengan tiap kurva: jumlah yang diminta dan jumlah yang ditawarkan.", facts: s => [['price', usd(held(s))]] },
  ghosts: { text: "Kurva dan keseimbangan sebelum pergeseran.", facts: () => [['P₁', usd(E0.P)], ['Q₁', `${E0.Q}`]] },
  dshift: { text: "Permintaan: merah saat bergeser.", facts: s => [["bergeser sebesar", `${f(sh(s).a, 0)} ribu cangkir`]] },
  sshift: { text: "Penawaran: merah saat bergeser.", facts: s => [["bergeser sebesar", `${f(sh(s).b, 0)} ribu cangkir`]] },
  neweq: { text: "Keseimbangan, meluncur di sepanjang kurva yang tidak bergeser menuju titik potong kedua kurva yang baru.", facts: s => { const e = sh(s); return [['P₂', usd(e.P)], ['Q₂', e.Q.toFixed(1)], ["P₁, Q₁", `${usd(E0.P)}, ${E0.Q}`]]; } },
  ...Object.fromEntries(M.DBL.cases.map((_, i) => [`dbl${i}`, { text: `${M.dblNames[i]}: ${M.dblSure[i]} Permintaan merah, penawaran biru; setiap pergeseran dijalankan dua kali, dengan permintaan bergeser lebih besar lalu penawaran.`, facts: s => { const e = M.dblAt(M.clk(s, 'double'), i); return [['P', `${usd(E0.P)} → ${usd(e.P)}`], ['Q', `${E0.Q} → ${e.Q.toFixed(0)}`], ["permintaan berakhir", `${usd(DE[i][0].P)}, ${DE[i][0].Q}`], ["penawaran berakhir", `${usd(DE[i][1].P)}, ${DE[i][1].Q}`]]; } }])),
};
