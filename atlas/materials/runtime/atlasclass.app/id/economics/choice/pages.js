// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const g = x => +x.toFixed(2);                         // a number as short as it can be: 0.5, 2, 0.75
const T = M.TABLE, TR = M.TR, G = M.GIG, B = M.BEST;
const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const sg = v => (v < 0 ? '−' : '') + Math.abs(v);
// the town's table, with the opportunity cost of each step
const ppcTable = tbl(['point', ...T.map(p => p.name)], [["sepeda (ratusan)", ...T.map(p => p.bikes)], ["roti (ribu bungkus)", ...T.map(p => p.bread)], ["roti yang dikorbankan", '–', ...M.OC]]);
const shapeTable = tbl(["roti yang dikorbankan untuk setiap 100 sepeda", '1st', '2nd', '3rd', '4th', '5th'], M.SHAPES.map(s => [s.name, ...s.oc]));
const outTable = tbl(["ton, semua sumber daya untuk satu barang", 'corn', 'steel'], [["Alta", TR.Alta.corn, TR.Alta.steel], ["Bora", TR.Bora.corn, TR.Bora.steel]]);
const ocTable = tbl(["biaya peluang", "dari 1 ton jagung", "dari 1 ton baja"], [["Alta", `${g(M.OCC.Alta)} steel`, `${g(M.OCS.Alta)} corn`], ["Bora", `${g(M.OCC.Bora)} steel`, `${g(M.OCS.Bora)} corn`]]);
const gainTable = tbl(['', "tanpa perdagangan", "dengan perdagangan", 'gain'], [["Alta", TR.aut.Alta, M.CONS.Alta], ["Bora", TR.aut.Bora, M.CONS.Bora]].map(([k, a, c]) => [k, `${a[0]} jagung, ${a[1]} baja`, `${c[0]} jagung, ${c[1]} baja`, `+${c[0] - a[0]} jagung, +${c[1] - a[1]} baja`]));
const crewTable = tbl(['crews', ...M.TB.map((_, i) => i)], [["manfaat total", ...M.TB], ["biaya total", ...M.TC], ["manfaat bersih", ...M.NB.map(sg)]]);
const margTable = tbl(['crew', ...M.MB.map((_, i) => i + 1)], [["manfaat marjinal", ...M.MB], ["biaya marjinal", ...M.MC]]);
const tacoTable = tbl(['tacos', ...M.TUX.map((_, i) => i)], [["utilitas total", ...M.TUX], ["utilitas marjinal", '–', ...M.MUX.map(sg)]]);
const muTable = tbl(['unit', 1, 2, 3, 4, 5, 6], [["MU taco", ...M.MUX.slice(0, M.NX)], [`MU per $ (÷ ${M.PX})`, ...M.MUPX], ["MU smoothie", ...M.MUY], [`MU per $ (÷ ${M.PY})`, ...M.MUPY]]);
const name = b => b.g === 'x' ? `taco ${b.k}` : `smoothie ${b.k}`;
const buyList = M.BUYS.map((b, i) => `${name(b)} (${b.mup}, $${b.spent})`).join(', ');
const NBF = M.NB.map(v => v - M.FIXED);

export const PAGES = [
  {
    kicker: "Bab 1", title: "Konsep dasar ekonomi", sub: "kelangkaan, pilihan, dan margin",
    body: `
      <p class="lede">Tidak pernah ada cukup segala sesuatu, sehingga setiap pilihan mengorbankan sesuatu. Mikroekonomi mempelajari pilihan-pilihan itu: bagaimana orang, perusahaan, dan pasar memutuskan apa yang dilakukan dengan sumber daya yang mereka miliki.</p>
      <p>Gambar ini menunjukkan alat yang menjadi dasar seluruh pelajaran ini. Sebuah kota hipotetis sedang memutuskan berapa banyak regu pembersih sampah yang akan dipekerjakan. Setiap regu tambahan menambah manfaat yang lebih kecil bagi kota daripada regu sebelumnya (biru: ${M.MB.join(', ')} ribu dolar sebulan) dan biayanya lebih besar (merah: ${M.MC.join(', ')}). Tambahkan satu per satu: pekerjakan selama manfaat tambahan menutupi biaya tambahan. Artinya ${M.QSTAR} regu. Regu ke-${M.QSTAR + 1} akan menambah $${M.MB[M.QSTAR]} ribu dan berbiaya $${M.MC[M.QSTAR]} ribu.</p>
      <p>Bab ini membangun gagasan itu secara bertahap. Sumber daya itu <b>langka</b>, sehingga memilih satu hal memiliki <b>biaya peluang</b>, yang digambarkan sebagai <b>kurva kemungkinan produksi</b>. Produsen yang berbeda memiliki biaya peluang yang berbeda, sehingga mereka beruntung dengan <b>spesialisasi dan perdagangan</b>. Dan keputusan yang rasional menimbang biaya terhadap manfaat, <b>pada margin</b>: satu regu lagi, satu taco lagi, satu dolar lagi.</p>
      <p>Ini adalah Unit 1 AP Microeconomics, 12–15% dari bagian pilihan ganda. Setiap unit berikutnya menggunakan aturan marjinalnya: perusahaan berproduksi di titik penerimaan marjinal sama dengan biaya marjinal (Unit 3 dan 4), mempekerjakan di titik produk penerimaan marjinal seorang pekerja sama dengan biaya sumber daya marjinal (Unit 5), dan masyarakat paling sejahtera ketika manfaat sosial marjinal sama dengan biaya sosial marjinal (Unit 6).</p>`,
    cam: { target: [ST.margin + 0.2, 0.2, 0], az: -14, el: 9, dist: 26 }, lit: 'stop', look: {}, scene: 'margin',
    fig: "Satu regu lagi, atau tidak",
  },
  {
    kicker: '1.1', title: "Kelangkaan", sub: "sumber daya terbatas, keinginan tak terbatas",
    body: `
      <p class="lede"><b>Kelangkaan</b>: keinginan dan kebutuhan masyarakat lebih besar daripada sumber daya yang tersedia untuk memenuhinya. Karena sumber daya langka, menggunakannya dengan satu cara berarti tidak menggunakannya dengan cara lain. Setiap pilihan adalah sebuah <b>trade-off</b>.</p>
      <p>Sumber daya adalah <b>faktor produksi</b>, masing-masing dibayar dengan pendapatannya sendiri:</p>
      <ul>
        <li><b>Tanah</b>: sumber daya alam, dari lahan pertanian hingga air dan mineral. Dibayar dengan <b>sewa</b>.</li>
        <li><b>Tenaga kerja</b>: usaha manusia, fisik dan mental. Dibayar dengan <b>upah</b>. Keterampilan dan pelatihan pekerja adalah <b>modal manusia</b>.</li>
        <li><b>Modal</b>: barang yang dibuat untuk membuat barang lain: oven, mesin, bangunan. Dibayar dengan <b>bunga</b>. Uang bukan modal dalam pengertian ini; uang membeli modal.</li>
        <li><b>Kewirausahaan</b>: menggabungkan faktor lainnya dan menanggung risiko usaha. Dibayar dengan <b>laba</b>.</li>
      </ul>
      <p>Gambar ini memberi sebuah kota hipotetis ${M.RES.n} unit sumber daya. Setiap unit bekerja di toko roti atau di pabrik sepeda, tidak pernah keduanya: pindahkan satu ke sepeda (merah) dan roti berkurang. Apa pun pembagiannya, output tidak pernah mencapai yang diinginkan orang (abu-abu): ${M.WANT.bread} ribu roti dan ${M.WANT.bikes} ratus sepeda, padahal paling banyak kota ini dapat membuat ${M.MAXY} dan ${M.MAXX}.</p>
      <p>Sebagian besar faktor produksi langka, tetapi tidak semua sumber daya langka. Resep roti adalah <b>pengetahuan yang sudah mapan</b>: toko roti yang menggunakannya tetap menyisakan seluruhnya untuk pabrik sepeda dan semua orang lain. Pengetahuan bersifat <b>non-rival</b>, sehingga tidak harus langka. Lembar biru berada di kedua toko sekaligus.</p>`,
    cam: { target: [ST.scarce - 0.4, -0.7, 0], az: -10, el: 9, dist: 33 }, lit: 'factors', look: {}, scene: 'scarce',
    fig: "Sumber daya terbagi dua",
  },
  {
    kicker: '1.2', title: "Alokasi sumber daya dan sistem ekonomi", sub: "apa, bagaimana, dan untuk siapa",
    body: `
      <p class="lede">Sumber daya yang langka harus dialokasikan. Setiap masyarakat menjawab tiga pertanyaan: <b>apa</b> barang dan jasa yang diproduksi, <b>bagaimana</b> memproduksinya, dan <b>siapa</b> yang mengonsumsinya.</p>
      <p>Jawabannya bergantung pada <b>sistem ekonomi</b>-nya. Setiap sistem memiliki lembaganya sendiri dan caranya sendiri untuk mengoordinasikan siapa mengerjakan apa dengan sumber daya dan siapa yang mendapat hasilnya:</p>
      <ul>
        <li><b>Ekonomi komando</b>: pemerintah memiliki sebagian besar sumber daya dan memutuskan melalui rencana pusat. Di Uni Soviet, sebuah badan perencana, Gosplan, menetapkan target output untuk pabrik-pabrik. Rencana itulah yang mengoordinasikan.</li>
        <li><b>Ekonomi pasar</b>: individu dan perusahaan memutuskan, dengan hak milik pribadi dan pertukaran sukarela. Harga yang mengoordinasikan: harga yang naik memberi tahu produsen untuk membuat lebih banyak dan pembeli untuk memakai lebih sedikit. Tidak ada yang perlu merencanakannya.</li>
        <li><b>Ekonomi campuran</b>: pasar memutuskan sebagian besar hal, dan pemerintah menyediakan beberapa barang, menetapkan aturan, dan meredistribusi pendapatan. Setiap ekonomi nyata bersifat campuran; yang berbeda adalah komposisinya.</li>
      </ul>
      <p>Pada gambar, setiap batang adalah salah satu dari tiga pertanyaan: abu-abu jika dijawab oleh rencana, biru jika dijawab oleh harga. Penanda merah bergerak dari komando ke pasar. Pada ekonomi campuran batang-batangnya berbeda: pemerintah yang meredistribusi pendapatan menyimpan lebih banyak bagian ‘untuk siapa’ bagi dirinya sendiri daripada bagian ‘bagaimana’.</p>
      <p>Sisa pelajaran ini mempelajari bagaimana pasar menjawab ketiga pertanyaan itu, dan kapan pasar menjawabnya dengan buruk (Unit 6).</p>`,
    cam: { target: [ST.systems + 0.6, 0, 0], az: -8, el: 8, dist: 26 }, lit: 'pointer', look: {}, scene: 'systems',
    fig: "Rencana atau harga",
  },
  {
    kicker: '1.3', title: "Kurva kemungkinan produksi", sub: "biaya peluang, digambarkan",
    body: `
      <p class="lede"><b>Biaya peluang</b> suatu pilihan adalah nilai alternatif terbaik berikutnya yang dikorbankan. <b>Kurva kemungkinan produksi</b> (PPC) menunjukkan trade-off antara dua barang.</p>
      <p>PPC menunjukkan jumlah terbanyak yang dapat dibuat suatu perekonomian dari dua barang ketika semua sumber dayanya digunakan, dengan sumber daya dan teknologinya tetap. Milik kota ini, dalam ratusan sepeda dan ribuan roti per minggu:</p>
      ${ppcTable}
      <p>Bergerak dari C ke D menambah 1 ratus sepeda dan mengorbankan ${T[2].bread} − ${T[3].bread} = ${M.OC[2]} ribu roti. Roti itulah biaya peluang sepeda tersebut. Kembali dari D ke C, setiap seribu roti berbiaya 1/${M.OC[2]} dari seratus sepeda, yaitu ${g(100 / M.OC[2])} sepeda. Setiap biaya peluang adalah kebalikan dari yang lain.</p>
      <p>Gambar ini menggambar setiap langkah: biru, seratus sepeda tambahan; merah, roti yang dikorbankan. Di antara dua titik, biaya peluang adalah kemiringan kurva, tanpa tanda minusnya: perubahan pada sumbu vertikal per satuan pada sumbu horizontal.</p>
      <p>Biaya peluang tidak harus berupa uang. Memilih lebih banyak satu barang berarti memiliki lebih sedikit barang lain, sehingga pilihan yang gratis pun ada biayanya. Titik-titik pada kurva menunjukkan <b>kelangkaan</b>: kota tidak dapat memiliki lebih banyak keduanya.</p>`,
    cam: { target: [ST.ppc + 0.2, 0.1, 0], az: -4, el: 3, dist: 25 }, lit: 'steps', look: {}, scene: 'ppc',
    fig: "Roti yang dikorbankan per seratus sepeda",
  },
  {
    kicker: '1.3', title: "Efisien dan tidak efisien", sub: "pada, di dalam, dan di luar kurva",
    body: `
      <p class="lede">Letak suatu titik terhadap PPC menunjukkan seberapa baik perekonomian menggunakan sumber dayanya.</p>
      <ul>
        <li><b>Pada</b> kurva: <b>efisien secara produktif</b>. Setiap sumber daya terpakai, sehingga lebih banyak satu barang berarti lebih sedikit barang lain.</li>
        <li><b>Di dalam</b> kurva: <b>tidak efisien</b>. Sumber daya <b>kurang dimanfaatkan</b>: menganggur, atau dipakai di tempat yang paling tidak cocok. Pada (${M.STOPS[0].bikes}, ${M.STOPS[0].bread}) kota dapat memanggang ${M.STOPS[1].bread - M.STOPS[0].bread} ribu roti lagi tanpa mengorbankan satu sepeda pun. Di dalam kurva, lebih banyak satu barang tidak memiliki biaya peluang.</li>
        <li><b>Di luar</b> kurva: <b>tidak dapat dicapai</b> dengan sumber daya dan teknologi kota, seperti (${M.STOPS[2].bikes}, ${M.STOPS[2].bread}). Dengan ${M.STOPS[2].bikes} ratus sepeda, kota hanya dapat membuat ${M.bread(M.STOPS[2].bikes)} ribu roti. Pertumbuhan (1.3) atau perdagangan (1.4) dapat membawanya ke sana.</li>
      </ul>
      <p>Titik-titik pada kurva semuanya efisien secara produktif, tetapi tidak sama-sama diinginkan. Titik yang menghasilkan kombinasi yang paling dihargai masyarakat adalah <b>efisien secara alokatif</b>. PPC saja tidak dapat mengatakan titik mana itu: untuk itu perlu diketahui apa yang diinginkan orang, yang diungkapkan oleh pasar (Unit 2).</p>
      <p>Kenaikan pengangguran menggerakkan perekonomian ke dalam PPC-nya; kurvanya tidak bergeser. Sumber dayanya masih ada, hanya menganggur.</p>`,
    cam: { target: [ST.eff + 0.2, 0.3, 0], az: -4, el: 3, dist: 25 }, lit: 'mover', look: {}, scene: 'eff',
    fig: "Dapat dicapai dan tidak",
  },
  {
    kicker: '1.3', title: "Bentuk kurva", sub: "biaya tetap, meningkat, atau menurun",
    body: `
      <p class="lede">Bentuk PPC menunjukkan bagaimana biaya peluangnya berubah: tetap, meningkat, atau menurun.</p>
      <p>Gambar ini menggambar tiga perekonomian yang masing-masing dapat membuat ${M.MAXY} ribu roti atau ${M.MAXX} ratus sepeda, dan setiap titik dilalui satu langkah demi satu langkah:</p>
      ${shapeTable}
      <ul>
        <li><b>Biaya peluang tetap</b>: garis lurus. Setiap seratus sepeda selalu berbiaya ${M.SHAPES[0].oc[0]} ribu roti, yaitu kemiringan garis. Sumber daya sama baiknya untuk kedua barang. Soal keunggulan komparatif (1.4) menggunakan PPC lurus.</li>
        <li><b>Biaya peluang meningkat</b>: melengkung ke luar, <i>cekung</i> terhadap titik asal, kasus yang umum. Sumber daya pertama yang dipindahkan ke sepeda adalah yang paling pandai membuat sepeda dan paling buruk membuat roti; yang terakhir adalah pembuat roti ulung yang hanya membuat sedikit sepeda dan membiarkan banyak roti tak terpanggang. Sumber daya <b>tidak sama cocoknya</b> untuk kedua barang.</li>
        <li><b>Biaya peluang menurun</b>: melengkung ke dalam, <i>cembung</i> terhadap titik asal. Setiap unit tambahan berbiaya lebih rendah daripada yang sebelumnya, seperti ketika membuat lebih banyak suatu barang membuat produsennya makin mahir. Hal ini jarang terjadi dalam praktik, tetapi ujian dapat menggambarkannya.</li>
      </ul>
      <p>Untuk membaca bentuknya, hitung biaya peluang setiap langkah dari tabel. Jika langkah-langkahnya sama, PPC lurus; jika membesar, melengkung ke luar; jika mengecil, melengkung ke dalam.</p>`,
    cam: { target: [ST.shapes - 0.6, 0.2, 0], az: -3, el: 3, dist: 34 }, lit: 'increasing', look: {}, scene: 'shapes',
    fig: "Lurus, melengkung ke luar, melengkung ke dalam",
  },
  {
    kicker: '1.3', title: "Pertumbuhan dan kontraksi", sub: "menggeser kurva",
    body: `
      <p class="lede"><b>Pertumbuhan ekonomi</b> adalah pergeseran PPC ke luar: perekonomian dapat membuat lebih banyak kedua barang. Pergeseran ke dalam adalah <b>kontraksi</b>.</p>
      <p>PPC digambar untuk faktor produksi dan teknologi yang tertentu, sehingga hanya perubahan pada keduanya yang menggesernya:</p>
      <ul>
        <li><b>Ke luar</b>: lebih banyak sumber daya (angkatan kerja yang lebih besar, lebih banyak modal, lahan atau mineral baru), lebih banyak modal manusia, atau produktivitas dan teknologi yang lebih baik untuk kedua barang.</li>
        <li><b>Berputar ke luar</b>: teknologi yang lebih baik untuk satu barang. Tukang las rangka yang lebih cepat menggeser ujung sepeda ke luar; ujung roti tetap, karena kota yang hanya membuat roti tidak menghasilkan lebih banyak roti. Meskipun begitu, kota kini dapat memiliki lebih banyak keduanya: sepedanya memerlukan lebih sedikit sumber daya, sehingga lebih banyak tersisa untuk memanggang.</li>
        <li><b>Berputar ke dalam</b>: kerugian yang menimpa satu barang, seperti ketika banjir merusak lahan pertanian dan hanya ujung roti yang bergeser ke dalam.</li>
        <li><b>Ke dalam</b>: sumber daya hilang secara menyeluruh, karena perang, bencana, atau emigrasi.</li>
      </ul>
      <p>Bukan penggeser: pengangguran (titik di dalam kurva), dan perubahan keinginan orang (gerakan sepanjang kurva).</p>
      <p>Pilihan hari ini menggerakkan kurva esok hari. Perekonomian yang kini membuat lebih banyak <b>barang modal</b> (mesin, perkakas, bangunan) dan lebih sedikit <b>barang konsumsi</b> mengorbankan sebagian konsumsi hari ini, tetapi PPC-nya bergeser lebih jauh ke luar kelak.</p>`,
    cam: { target: [ST.grow + 0.2, 0, 0], az: -3, el: 3, dist: 26 }, lit: 'ppc1', look: {}, scene: 'grow',
    fig: "Keluar, berputar, masuk",
  },
  {
    kicker: '1.4', title: "Keunggulan absolut dan komparatif", sub: "siapa yang sebaiknya membuat apa",
    body: `
      <p class="lede">Produsen memiliki <b>keunggulan absolut</b> dalam suatu barang jika ia dapat membuat lebih banyak barang itu daripada produsen lain dengan sumber daya yang sama. Ia memiliki <b>keunggulan komparatif</b> jika ia dapat membuat barang itu dengan biaya peluang yang lebih rendah.</p>
      <p>Dua negara hipotetis, masing-masing dengan jumlah sumber daya yang sama, menaruh seluruhnya pada satu barang (tabel <b>output</b>):</p>
      ${outTable}
      <p>Alta memiliki keunggulan absolut dalam keduanya: ${TR.Alta.corn} ton jagung dibanding ${TR.Bora.corn} milik Bora, dan ${TR.Alta.steel} baja dibanding ${TR.Bora.steel}. Itu belum menentukan siapa yang sebaiknya membuat apa. Biaya peluanglah yang menentukan. Alta mengorbankan ${TR.Alta.steel} baja untuk ${TR.Alta.corn} jagung, sehingga 1 ton jagung berbiaya ${TR.Alta.steel}/${TR.Alta.corn} = ${g(M.OCC.Alta)} ton baja. Dengan angka output, bagilah barang <i>yang lain</i> dengan barang yang sedang dihitung harganya.</p>
      ${ocTable}
      <p>Jagung lebih murah di Alta (${g(M.OCC.Alta)} baja dibanding ${g(M.OCC.Bora)}): Alta memiliki keunggulan komparatif dalam jagung. Baja lebih murah di Bora (${g(M.OCS.Bora)} jagung dibanding ${g(M.OCS.Alta)}): Bora memilikinya dalam baja, meskipun Alta membuat lebih banyak baja. Kedua biaya peluang suatu negara saling berkebalikan, jadi kecuali biayanya sama, setiap negara memiliki keunggulan komparatif dalam satu barang.</p>
      <p>Jika tabel memberikan <b>input</b> (jam atau pekerja untuk membuat satu unit), jam yang lebih sedikit berarti keunggulan absolut, dan biaya peluang suatu barang adalah jam barang itu dibagi jam barang yang lain.</p>`,
    cam: { target: [ST.trade, 0, 0], az: -3, el: 3, dist: 52 }, lit: 'ppcA', look: {}, scene: 'trade',
    fig: "Absolut dan komparatif",
  },
  {
    kicker: '1.4', title: "Keuntungan dari perdagangan", sub: "berspesialisasi, berdagang, dan mengonsumsi melampaui kurva",
    body: `
      <p class="lede">Ketika setiap produsen berspesialisasi pada barang yang menjadi keunggulan komparatifnya, dan mereka berdagang dengan syarat di antara biaya peluang keduanya, keduanya dapat mengonsumsi melampaui PPC masing-masing.</p>
      <p>Tanpa perdagangan, setiap negara mengonsumsi apa yang dibuatnya, sebuah titik pada PPC-nya sendiri: Alta (${TR.aut.Alta.join(', ')}) dan Bora (${TR.aut.Bora.join(', ')}), jagung lebih dulu. Bersama-sama: ${TR.aut.Alta[0] + TR.aut.Bora[0]} ton jagung dan ${TR.aut.Alta[1] + TR.aut.Bora[1]} baja.</p>
      <p>Sekarang Alta hanya membuat jagung (${TR.Alta.corn}) dan Bora hanya baja (${TR.Bora.steel}): total keduanya lebih banyak. Alta mengirim ${TR.sent} ton jagung dan mendapat ${M.GOT} ton baja sebagai gantinya, ${TR.terms} baja per ton jagung.</p>
      ${gainTable}
      <p>Keduanya berakhir melampaui PPC masing-masing. Dengan ${M.CONS.Alta[1]} ton baja, Alta sendirian hanya bisa memiliki ${M.onPPC(TR.Alta, M.CONS.Alta[1])} ton jagung, bukan ${M.CONS.Alta[0]}. Dengan ${M.CONS.Bora[1]} baja, Bora bisa memiliki ${M.onPPC(TR.Bora, M.CONS.Bora[1])} jagung, bukan ${M.CONS.Bora[0]}.</p>
      <p><b>Syarat perdagangan</b> (terms of trade) harus berada di antara kedua biaya peluang, di sini antara ${g(M.OCC.Alta)} dan ${g(M.OCC.Bora)} ton baja per ton jagung. Pada ${TR.terms}, Alta mendapat lebih banyak baja untuk jagungnya daripada ${g(M.OCC.Alta)} yang harus ia korbankan untuk membuat baja itu, dan Bora membayar lebih sedikit daripada ${g(M.OCC.Bora)} yang harus ia korbankan untuk menanam jagung itu. Di luar kisaran itu, salah satu pihak lebih suka membuat barang itu sendiri, dan tidak ada kesepakatan.</p>`,
    cam: { target: [ST.trade, -0.2, 0], az: 4, el: 6, dist: 52 }, lit: 'consume', look: {}, scene: 'trade',
    fig: "Keduanya mengonsumsi melampaui kurva mereka",
  },
  {
    kicker: '1.5', title: "Biaya eksplisit dan implisit", sub: "biaya peluang penuh dari suatu pilihan",
    body: `
      <p class="lede">Biaya ekonomi suatu pilihan adalah seluruh biaya peluangnya: biaya <b>eksplisit</b> yang dibayar dengan uang, ditambah biaya <b>implisit</b> dari apa yang dikorbankan, meskipun tidak ada uang yang berpindah tangan.</p>
      <p>Sam, seorang siswa hipotetis, sedang memutuskan apakah akan pergi ke konser. Tiketnya $${G.ticket} dan perjalanan pergi-pulang $${G.travel}: $${M.EXPLICIT} biaya eksplisit. Untuk pergi, ia juga harus melewatkan shift kerja yang bergaji $${G.shift}. Gaji itu adalah biaya implisit: ia tidak pernah menyerahkannya, tetapi ia tetap kehilangannya.</p>
      <p>Konser itu bernilai $${G.worth} baginya: jumlah terbanyak yang bersedia ia bayar untuk pergi.</p>
      <ul>
        <li>Menghitung uang saja: manfaat $${G.worth} dibanding $${M.EXPLICIT}, jadi pergi.</li>
        <li>Menghitung seluruh biaya peluang: $${G.worth} dibanding $${M.EXPLICIT} + $${G.shift} = $${M.ECON}, jadi tetap bekerja. Itulah pilihan yang rasional.</li>
      </ul>
      <p>Pengambil keputusan yang rasional menghitung kedua jenis biaya. Biaya implisit sebuah perusahaan mencakup gaji yang dikorbankan pemiliknya untuk menjalankannya dan bunga yang dapat diperoleh uang pemiliknya sendiri di tempat lain.</p>
      <p>Dari sisi manfaat, manfaat total konsumen diukur sebagai <b>utilitas</b>, kepuasan dari mengonsumsi (1.6). Manfaat perusahaan adalah <b>penerimaan totalnya</b>.</p>`,
    cam: { target: [ST.cost, 0, 0], az: -10, el: 8, dist: 24 }, lit: 'implicit', look: {}, scene: 'cost',
    fig: "Biaya yang tidak dibayar tunai",
  },
  {
    kicker: '1.5', title: "Manfaat total dan biaya total", sub: "pilihan optimal memaksimalkan manfaat bersih",
    body: `
      <p class="lede">Pilihan terbaik membuat <b>manfaat bersih total</b>, yaitu manfaat total dikurangi biaya total, sebesar mungkin.</p>
      <p>Regu pembersih sampah di kota itu lagi, dalam ribuan dolar per bulan:</p>
      ${crewTable}
      <p>Manfaat bersih naik hingga $${M.NB[M.QSTAR]} ribu pada ${M.QSTAR} regu lalu turun: pada ${M.QSTAR + 1} regu manfaatnya lebih besar (${M.TB[M.QSTAR + 1]}), tetapi biayanya bertambah lebih banyak. ${M.QSTAR} regu adalah pilihan optimal. Itu bukan pilihan dengan manfaat total terbesar (yaitu ${M.NC} regu), dan bukan pula pilihan dengan biaya terendah (tidak ada regu).</p>
      <p>Pada gambar, biru adalah manfaat total, merah biaya total; batang hitam adalah selisih di antara keduanya, dan batang di sebelah kanan adalah selisih itu pada setiap jumlah regu.</p>
      <p>Perekrutan dapat dilakukan satu regu demi satu regu, sehingga jawaban yang sama diperoleh dengan membandingkan satu regu demi satu regu (1.6). Beberapa keputusan tidak dapat dibagi menjadi tambahan kecil: jembatan dibangun atau tidak. Maka bandingkan totalnya. Jembatan yang bernilai $${M.BRIDGE.tb} ribu bagi kota dan berbiaya $${M.BRIDGE.tc} ribu sebaiknya dibangun: manfaat bersih $${M.BRIDGE.tb - M.BRIDGE.tc} ribu.</p>`,
    cam: { target: [ST.net - 0.6, 0, 0], az: -3, el: 3, dist: 40 }, lit: 'nb', look: {}, scene: 'net',
    fig: "Selisih terlebar",
  },
  {
    kicker: '1.6', title: "Utilitas total dan marjinal", sub: "utilitas marjinal yang menurun",
    body: `
      <p class="lede"><b>Utilitas</b> adalah kepuasan yang diperoleh konsumen dari mengonsumsi. <b>Utilitas total</b> (TU) berasal dari semua unit; <b>utilitas marjinal</b> (MU) adalah tambahan dari satu unit lagi: MU = ΔTU ÷ ΔQ.</p>
      <p>Jo, seorang konsumen hipotetis, makan taco. Utilitas dihitung dalam satuan rekaan, util:</p>
      ${tacoTable}
      <p>Setiap taco menambah lebih sedikit daripada sebelumnya: <b>utilitas marjinal yang menurun</b>. Taco pertama, yang dimakan saat lapar, menambah ${M.MUX[0]} util; yang keempat, ${M.MUX[3]}. Hal ini berlaku untuk hampir semua yang dikonsumsi orang, dan menjadi salah satu alasan kurva permintaan miring ke bawah: pembeli membayar lebih sedikit untuk jumlah yang lebih banyak.</p>
      <p>Utilitas total terus naik selama MU positif, hanya saja makin lambat, seperti ditunjukkan anak tangga pada gambar. Utilitas total mencapai puncaknya, ${M.TUMAX}, pada ${M.SATED} taco; taco ke-${M.SATED + 1} menambah ${M.MUX[M.SATED]}, dan taco ke-${M.SATED + 2} mengurangi ${-M.MUX[M.SATED + 1]} (merah). Utilitas total terbesar ketika utilitas marjinal turun menjadi nol.</p>
      <p>Jadi jika taco gratis, Jo akan berhenti pada ${M.SATED}. Taco tidak gratis: masing-masing memerlukan uang yang bisa membeli hal lain. Dua halaman berikutnya memberi harga pada taco.</p>`,
    cam: { target: [ST.utility - 0.2, 0.2, 0], az: -3, el: 3, dist: 38 }, lit: 'mu', look: {}, scene: 'utility',
    fig: "Setiap taco menambah lebih sedikit",
  },
  {
    kicker: '1.6', title: "Membelanjakan anggaran", sub: "utilitas marjinal per dolar",
    body: `
      <p class="lede">Konsumen dengan pendapatan terbatas memperoleh utilitas terbesar dengan membelanjakan setiap dolar di tempat yang menambah paling banyak: pada barang dengan <b>utilitas marjinal per dolar</b> tertinggi, MU ÷ P.</p>
      <p>Teori pilihan konsumen mengasumsikan konsumen bersifat rasional: mereka berusaha membuat utilitas totalnya sebesar mungkin, dengan kendala yang tidak dapat mereka ubah, yaitu pendapatan dan harga yang mereka hadapi. Dan utilitas marjinal mereka menurun.</p>
      <p>Jo memiliki $${M.INCOME}. Taco berharga $${M.PX}, smoothie $${M.PY}:</p>
      ${muTable}
      <p>Membandingkan utilitas marjinal saja akan keliru: smoothie pertama memberi ${M.MUY[0]} util, tetapi harganya dua kali taco. Per dolar, smoothie memberi ${M.MUPY[0]}.</p>
      <p>Jadi Jo membelanjakan unit demi unit, selalu pada MU per dolar yang lebih tinggi: ${buyList}. Setiap langkah digambar pada gambar; batang merah adalah anggaran yang sudah dibelanjakan. Setelah pembelian ke-${M.BUYS.length}, $${M.INCOME} habis, pada ${B.x} taco dan ${B.y} smoothie.</p>
      <p>Taco pertama datang kedua, meskipun ${M.MUX[0]} util-nya lebih sedikit daripada ${M.MUY[1]} milik smoothie kedua: per dolar, ${M.MUPX[0]} mengalahkan ${M.MUPY[1]}.</p>`,
    cam: { target: [ST.budget - 2.1, 0.2, 0], az: -3, el: 3, dist: 36 }, lit: 'wallet', look: {}, scene: 'budget',
    fig: "Setiap dolar di tempat yang menambah paling banyak",
  },
  {
    kicker: '1.6', title: "Aturan memaksimalkan utilitas", sub: "MU per dolar sama untuk semua barang",
    body: `
      <p class="lede">Utilitas total terbesar ketika seluruh pendapatan dibelanjakan dan utilitas marjinal per dolar dari unit terakhir sama untuk setiap barang:</p>
      <p><b>MU<sub>x</sub> / P<sub>x</sub> = MU<sub>y</sub> / P<sub>y</sub></b>, dengan P<sub>x</sub> × Q<sub>x</sub> + P<sub>y</sub> × Q<sub>y</sub> = pendapatan.</p>
      <p>Jo berakhir pada ${B.x} taco dan ${B.y} smoothie. Taco terakhir: ${M.MUX[B.x - 1]} ÷ ${M.PX} = ${M.MUPX[B.x - 1]}. Smoothie terakhir: ${M.MUY[B.y - 1]} ÷ ${M.PY} = ${M.MUPY[B.y - 1]}. Sama (garis hitam pada gambar). Pengeluaran: ${B.x} × $${M.PX} + ${B.y} × $${M.PY} = $${B.x * M.PX + B.y * M.PY}, seluruhnya. Utilitas total: ${M.TUX[B.x]} + ${M.TUY[B.y]} = ${M.TU(B.x, B.y)}.</p>
      <p>Setiap cara lain membelanjakan tepat $${M.INCOME} memberi lebih sedikit. ${M.ALT[0][0]} taco dan ${M.ALT[0][1]} smoothie memberi ${M.TU(...M.ALT[0])}; ${M.ALT[1][0]} taco dan ${M.ALT[1][1]} smoothie memberi ${M.TU(...M.ALT[1])}.</p>
      <p>Ketika rasionya tidak sama, geser pengeluaran ke barang dengan MU per dolar yang lebih tinggi. Pada ${M.ALT[1][0]} taco dan ${M.ALT[1][1]} smoothie, taco terakhir memberi ${M.MUPX[M.ALT[1][0] - 1]} per dolar dan smoothie terakhir ${M.MUPY[M.ALT[1][1] - 1]}. Melepas smoothie itu kehilangan ${M.MUY[M.ALT[1][1] - 1]} util dan membebaskan $${M.PY}, cukup untuk dua taco lagi senilai ${M.MUX[2]} + ${M.MUX[3]} = ${M.MUX[2] + M.MUX[3]}. Membeli lebih banyak taco menurunkan MU-nya; membeli lebih sedikit smoothie menaikkan MU-nya, sampai keduanya sama.</p>
      <p>Jika MU<sub>x</sub>/P<sub>x</sub> &gt; MU<sub>y</sub>/P<sub>y</sub>: beli lebih banyak x dan lebih sedikit y. Aturan ini juga menghasilkan hukum permintaan: harga taco yang lebih rendah menaikkan MU per dolarnya, sehingga Jo membeli lebih banyak.</p>`,
    cam: { target: [ST.budget - 2.1, 0.2, 0], az: 4, el: 5, dist: 36 }, lit: 'level', look: {}, scene: 'budget',
    fig: "Dolar terakhir, sama",
  },
  {
    kicker: '1.6', title: "Analisis marjinal", sub: "manfaat marjinal dan biaya marjinal",
    body: `
      <p class="lede"><b>Analisis marjinal</b> membandingkan manfaat tambahan dari melakukan sedikit lebih banyak sesuatu dengan biaya tambahannya. Lakukan lebih banyak selama <b>manfaat marjinal</b> (MB) lebih besar daripada <b>biaya marjinal</b> (MC); lakukan lebih sedikit jika MB kurang dari MC; berhenti di titik keduanya sama.</p>
      ${margTable}
      <p>Regu 1 menambah manfaat $${M.MB[0]} ribu dengan biaya $${M.MC[0]} ribu: pekerjakan. Regu 2 dan 3 juga menutup biayanya. Regu ke-${M.QSTAR + 1} akan menambah $${M.MB[M.QSTAR]} ribu dengan biaya $${M.MC[M.QSTAR]} ribu: ia menurunkan manfaat bersih sebesar $${M.MC[M.QSTAR] - M.MB[M.QSTAR]} ribu. Jadi berhenti pada ${M.QSTAR}, jawaban yang sama dengan hasil perhitungan total (1.5), ketika manfaat bersih terbesar.</p>
      <p>Dengan kurva yang mulus, titik optimum tepat di MB = MC. Dalam tabel, ambil setiap unit yang MB-nya setidaknya sama dengan MC-nya dan berhenti sebelum unit pertama yang gagal.</p>
      <p>MB setiap langkah adalah perubahan manfaat total, dan MC adalah perubahan biaya total: ${M.TB[M.QSTAR]} − ${M.TB[M.QSTAR - 1]} = ${M.MB[M.QSTAR - 1]}, ${M.TC[M.QSTAR]} − ${M.TC[M.QSTAR - 1]} = ${M.MC[M.QSTAR - 1]}. Jika sesuatu tidak berbiaya pada margin, MC = 0, sehingga aturan ini berkata teruskan sampai MB = 0, ketika manfaat total terbesar, seperti taco gratis milik Jo.</p>
      <p>Beginilah seseorang, perusahaan, atau pemerintah yang rasional memutuskan apakah akan menambah, mengurangi, atau mempertahankan suatu kegiatan.</p>`,
    cam: { target: [ST.margin + 0.2, 0.2, 0], az: -3, el: 3, dist: 24 }, lit: 'mc', look: {}, scene: 'margin',
    fig: "Pekerjakan selama MB menutup MC",
  },
  {
    kicker: '1.6', title: "Biaya hangus", sub: "apa yang sudah dibelanjakan tidak mengubah margin",
    body: `
      <p class="lede">Kuantitas optimal tidak bergantung pada <b>biaya hangus</b> (sunk cost), yaitu biaya tetap yang sudah dibayar dan tidak dapat diubah oleh pilihan apa pun sekarang, atau pada manfaat tetap yang sudah ditentukan oleh pilihan masa lalu.</p>
      <p>Misalkan kota sudah membeli sebuah truk untuk regu-regu itu, $${M.FIXED} ribu, dan uangnya tidak dapat kembali. Setiap biaya total dalam tabel naik $${M.FIXED} ribu, dan setiap manfaat bersih turun dengan jumlah yang sama:</p>
      ${tbl(['crews', ...M.NB.map((_, i) => i)], [["manfaat bersih sebelum", ...M.NB.map(sg)], ["setelah membeli truk", ...NBF.map(sg)]])}
      <p>Jumlah regu terbaik tetap ${M.QSTAR}. Truk tidak menambah biaya satu regu lagi, sehingga tidak ada biaya marjinal yang berubah, dan tidak ada manfaat marjinal pula. Pada gambar, garis biaya total terangkat $${M.FIXED} ribu, sejajar dengan dirinya sendiri; semua batang tenggelam, dan yang tertinggi tetap pada ${M.QSTAR}.</p>
      <p><b>Kekeliruan biaya hangus</b> (sunk cost fallacy) adalah membiarkan uang yang sudah dibelanjakan menentukan keputusan: bertahan menonton film yang buruk karena tiketnya sudah dibayar, atau perusahaan yang menanam lebih banyak lagi pada proyek yang gagal karena sudah begitu banyak yang masuk. Tiket itu hilang dalam kedua kasus; hanya apa yang terjadi berikutnya yang dapat berubah.</p>`,
    cam: { target: [ST.net - 0.6, 0, 0], az: 4, el: 5, dist: 40 }, lit: 'tc', look: { fixed: 1 }, scene: 'net',
    fig: "Seluruh garis biaya terangkat",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const mq = s => Math.min(M.NC, Math.max(1, Math.round(M.margQ(M.clk(s, 'margin')) + 0.4)));
const rn = s => M.resN(M.clk(s, 'scarce'));
const px = s => M.ppcX(M.clk(s, 'ppc'));
const nq = s => M.netQ(M.clk(s, 'net'));
const lin = (a, x) => { const i = Math.min(Math.floor(x), a.length - 2); return a[i] + (a[i + 1] - a[i]) * (x - i); };
const eat = s => Math.min(M.MUX.length, Math.max(1, Math.round(M.eatN(M.clk(s, 'utility')))));
const bought = s => { const n = Math.floor(M.buyN(M.clk(s, 'budget'))); return n ? M.BUYS[Math.min(n, M.BUYS.length) - 1] : null; };
const cases = M.SHAPES.map(sh => [sh.key, { text: { constant: "Biaya peluang tetap: setiap seratus sepeda berbiaya roti yang sama. Garis lurus.", increasing: "Biaya peluang meningkat: setiap seratus sepeda berbiaya lebih banyak roti daripada sebelumnya. Melengkung ke luar (cekung terhadap titik asal).", decreasing: "Biaya peluang menurun: setiap seratus sepeda berbiaya lebih sedikit roti daripada sebelumnya. Melengkung ke dalam (cembung terhadap titik asal)." }[sh.key],
  facts: () => sh.oc.map((h, k) => [`${k + 1}${['st', 'nd', 'rd', 'th', 'th'][k]} hundred`, `${h} ribu roti`]) }]);
export const PLATES = {
  mb: { text: "Manfaat marjinal setiap regu: apa yang ditambahkannya pada manfaat total kota. Masing-masing menambah lebih sedikit daripada sebelumnya, karena jalan yang paling kotor dibersihkan lebih dulu.", facts: () => M.MB.map((v, i) => [`crew ${i + 1}`, `$${v} ribu`]) },
  mc: { text: "Biaya marjinal setiap regu: apa yang ditambahkannya pada biaya total. Masing-masing berbiaya lebih besar daripada sebelumnya. Batang yang memudar adalah regu yang tidak layak dipekerjakan.", facts: () => M.MC.map((v, i) => [`crew ${i + 1}`, `$${v} ribu`]) },
  stop: { text: "Jumlah regu yang optimal: pekerjakan setiap regu yang manfaat marjinalnya menutup biaya marjinalnya, dan berhenti sebelum yang pertama yang tidak.", facts: s => { const k = mq(s); return [['optimal', `${M.QSTAR} crews`], [`crew ${k}`, `MB ${M.MB[k - 1]}, MC ${M.MC[k - 1]}`], ["manfaat bersih pada titik optimum", `$${M.NB[M.QSTAR]} ribu`]]; } },
  shops: { text: "Dua penggunaan sumber daya kota. Setiap unit bekerja di salah satunya: untuk membuat lebih banyak sepeda, ambil sumber daya dari toko roti.", facts: s => [["di pabrik sepeda", `${Math.floor(rn(s))} of ${M.RES.n}`], ["di toko roti", `${M.RES.n - Math.floor(rn(s))} of ${M.RES.n}`]] },
  factors: { text: "Faktor produksi: tanah (ubin), tenaga kerja (silinder), modal (kubus), dan kewirausahaan (kerucut). Yang bergerak berwarna merah.", facts: () => M.FACTORS.map((x, i) => [x, `paid ${M.PAYS[i]}`]) },
  knowhow: { text: "Pengetahuan yang sudah mapan, seperti resep atau metode. Menggunakannya di satu tempat tidak menghabiskannya di tempat lain: ia non-rival, sehingga tidak harus langka.", facts: () => [["digunakan oleh", "kedua toko sekaligus"], ["habis terpakai", 'never']] },
  outputs: { text: "Apa yang dihasilkan sumber daya: roti dari yang ada di toko roti, sepeda dari yang ada di pabrik sepeda. Lebih banyak satu berarti lebih sedikit yang lain.", facts: s => { const x = M.bikesOf(rn(s)); return [['bread', `${x ? (M.bread(x)).toFixed(1) : M.MAXY} ribu roti`], ['bicycles', `${x.toFixed(1)} hundred`]]; } },
  wants: { text: "Apa yang diinginkan warga kota. Tidak ada pembagian sumber daya yang mencapainya: keinginan melampaui sumber daya. Itulah kelangkaan.", facts: () => [["roti yang diinginkan", `${M.WANT.bread} (maksimum ${M.MAXY})`], ["sepeda yang diinginkan", `${M.WANT.bikes} (maksimum ${M.MAXX})`]] },
  plan: { text: "Abu-abu: bagian dari setiap pertanyaan yang dijawab oleh rencana pemerintah.", facts: () => [["dikoordinasikan oleh", "rencana pusat"], ["sumber daya dimiliki oleh", "sebagian besar pemerintah"]] },
  prices: { text: "Biru: bagian dari setiap pertanyaan yang dijawab oleh pasar, melalui harga.", facts: () => [["dikoordinasikan oleh", 'prices'], ["bertumpu pada", "hak milik pribadi, pertukaran sukarela"]] },
  spectrum: { text: "Sistem ekonomi, dari komando (semuanya direncanakan) hingga pasar (semuanya diserahkan pada harga). Semua ekonomi nyata bersifat campuran.", facts: () => M.SYS.names.map((n, i) => [['left', 'middle', 'right'][i], n]) },
  pointer: { text: "Perekonomian yang ditampilkan: komando, campuran, atau pasar. Pada ekonomi campuran setiap pertanyaan dijawab sebagian oleh rencana dan sebagian oleh harga.", facts: s => [['now', M.SYS.names[M.sysAt(M.clk(s, 'systems')).k]]] },
  frontier: { text: "Kurva kemungkinan produksi: roti terbanyak yang dapat dipanggang kota untuk setiap jumlah sepeda, dengan semua sumber daya terpakai dan teknologinya tetap.", facts: () => M.TABLE.map(p => [p.name, `${p.bikes} ratus sepeda, ${p.bread} ribu roti`]) },
  steps: { text: "Di antara setiap pasang titik: seratus sepeda tambahan (biru) dan roti yang dikorbankan untuknya (merah), yaitu biaya peluang.", facts: () => M.OC.map((b, k) => [`${M.TABLE[k].name} → ${M.TABLE[k + 1].name}`, `${b} ribu roti`]) },
  walker: { text: "Kombinasi yang dipilih kota, bergerak sepanjang kurva. Setiap titik padanya efisien secara produktif.", facts: s => [['bicycles', `${px(s).toFixed(1)} hundred`], ['bread', `${M.bread(px(s)).toFixed(1)} ribu roti`]] },
  effcurve: { text: "PPC, dan kombinasi yang dapat dicapai pada atau di dalamnya (diarsir). Di luarnya tidak dapat dicapai dengan sumber daya dan teknologi saat ini.", facts: () => [["semua roti", `${M.MAXY} ribu roti`], ["semua sepeda", `${M.MAXX} hundred`]] },
  mover: { text: "Sebuah titik produksi. Di dalam: sumber daya menganggur atau salah pakai. Pada kurva: efisien secara produktif. Di luar: belum dapat dicapai.", facts: s => { const a = M.effAt(M.clk(s, 'eff')); return [['bicycles', a.bikes.toFixed(1)], ['bread', a.bread.toFixed(1)], ['', M.STOPS[a.k].kind]]; } },
  waste: { text: "Dari titik di dalam kurva, roti yang dapat ditambahkan oleh sumber daya yang menganggur tanpa mengorbankan sepeda sedikit pun.", facts: () => [['at', `(${M.STOPS[0].bikes}, ${M.STOPS[0].bread})`], ["dapat menambah", `${M.bread(M.STOPS[0].bikes) - M.STOPS[0].bread} ribu roti`]] },
  ...Object.fromEntries(cases),
  ppc0: { text: "PPC dengan sumber daya dan teknologi saat ini.", facts: () => [["semua roti", `${M.MAXY}`], ["semua sepeda", `${M.MAXX}`]] },
  ppc1: { text: "PPC setelah perubahan sumber daya atau teknologi. Ke luar: pertumbuhan. Berputar: perubahan untuk satu barang. Ke dalam: kontraksi.", facts: s => { const c = M.growAt(M.clk(s, 'grow')); return [['now', M.GROW.cases[c.k].name], ["semua sepeda", (M.MAXX * c.kx).toFixed(1)], ["semua roti", (M.MAXY * c.ky).toFixed(1)]]; } },
  ppcA: { text: `PPC lurus milik Alta: ${TR.Alta.corn} ton jagung atau ${TR.Alta.steel} baja. Alta memiliki keunggulan absolut dalam keduanya, keunggulan komparatif dalam jagung.`, facts: () => [["1 jagung berbiaya", `${g(M.OCC.Alta)} steel`], ["1 baja berbiaya", `${g(M.OCS.Alta)} corn`]] },
  ppcB: { text: `PPC lurus milik Bora: ${TR.Bora.corn} ton jagung atau ${TR.Bora.steel} baja. Keunggulan komparatifnya adalah baja.`, facts: () => [["1 jagung berbiaya", `${g(M.OCC.Bora)} steel`], ["1 baja berbiaya", `${g(M.OCS.Bora)} corn`]] },
  consume: { text: "Apa yang dikonsumsi setiap negara. Abu-abu: tanpa perdagangan, pada PPC-nya sendiri. Hitam: setelah berspesialisasi dan berdagang, melampauinya.", facts: s => { const t = M.tradeAt(M.clk(s, 'trade')); return [['now', t.phase], ["Alta", `${t.Alta[0].toFixed(0)} jagung, ${t.Alta[1].toFixed(0)} baja`], ["Bora", `${t.Bora[0].toFixed(0)} jagung, ${t.Bora[1].toFixed(0)} baja`]]; } },
  crates: { text: `Perdagangan: Alta mengirim ${TR.sent} ton jagung; Bora mengirim ${M.GOT} ton baja sebagai gantinya.`, facts: () => [['terms', `${TR.terms} baja per jagung`], ["Alta mengirim", `${TR.sent} corn`], ["Bora mengirim", `${M.GOT} steel`]] },
  terms: { text: "Syarat perdagangan yang diterima kedua negara: di antara biaya peluang jagung keduanya. Titik adalah harga yang mereka sepakati.", facts: () => [["Biaya jagung Alta", `${g(M.OCC.Alta)} steel`], ["Biaya jagung Bora", `${g(M.OCC.Bora)} steel`], ['agreed', `${TR.terms} steel`]] },
  explicit: { text: "Biaya eksplisit: uang yang benar-benar dibayar Sam untuk pergi.", facts: () => [['ticket', `$${G.ticket}`], ['travel', `$${G.travel}`], ["total eksplisit", `$${M.EXPLICIT}`]] },
  implicit: { text: "Biaya implisit: gaji dari shift yang dikorbankan Sam. Tidak ada uang yang berpindah tangan, tetapi itu bagian dari biaya peluang.", facts: () => [["shift yang dikorbankan", `$${G.shift}`], ["biaya ekonomi", `$${M.ECON}`]] },
  benefit: { text: "Nilai konser bagi Sam: jumlah terbanyak yang bersedia ia bayar untuk pergi.", facts: () => [['benefit', `$${G.worth}`], ["terhadap biaya eksplisit", `+$${G.worth - M.EXPLICIT}`], ["terhadap biaya ekonomi", `−$${M.ECON - G.worth}`]] },
  tb: { text: "Manfaat total regu-regu bagi kota: naik, makin lama makin lambat.", facts: () => M.TB.slice(1).map((v, i) => [`${i + 1} crews`, `$${v} ribu`]) },
  tc: { text: "Biaya total regu-regu: naik makin cepat. Biaya hangus mengangkat seluruh garis dengan jumlah yang sama.", facts: () => M.TC.slice(1).map((v, i) => [`${i + 1} crews`, `$${v} ribu`]) },
  tc0: { text: "Biaya total sebelum truk yang hangus. Setiap titik lebih rendah dengan jumlah yang sama, sehingga setiap langkah, setiap biaya marjinal, sama.", facts: () => [["biaya hangus", `$${M.FIXED} ribu`]] },
  nb: { text: "Manfaat bersih, manfaat total dikurangi biaya total, pada setiap jumlah regu. Batang tertinggi adalah pilihan optimal.", facts: () => M.NB.map((v, i) => [`${i} crews`, `$${sg(v)} ribu`]) },
  cursor: { text: "Suatu jumlah regu, dan selisih antara manfaat total dan biaya total di sana.", facts: s => { const q = nq(s); return [['crews', q.toFixed(1)], ["manfaat total", lin(M.TB, q).toFixed(0)], ["biaya total", lin(M.TC, q).toFixed(0)]]; } },
  tu: { text: "Utilitas total Jo, taco demi taco: setiap balok baru adalah utilitas marjinal taco itu, ditumpuk di atas semua yang sebelumnya.", facts: s => { const k = eat(s); return [['tacos', `${k}`], ["utilitas total", `${M.TUX[k]}`]]; } },
  mu: { text: "Utilitas marjinal setiap taco: menurun, utilitas marjinal yang menurun. Di bawah nol, satu taco lagi membuat Jo lebih buruk keadaannya.", facts: s => { const k = eat(s); return [['taco', `${k}`], ["utilitas marjinal", sg(M.MUX[k - 1])]]; } },
  tacos: { text: `Taco seharga $${M.PX}: utilitas marjinal per dolar masing-masing. Biru setelah dibeli.`, facts: () => M.MUPX.map((v, i) => [`taco ${i + 1}`, `${M.MUX[i]} ÷ ${M.PX} = ${v}`]) },
  smoothies: { text: `Smoothie seharga $${M.PY}: utilitas marjinal per dolar masing-masing. Biru setelah dibeli.`, facts: () => M.MUPY.map((v, i) => [`smoothie ${i + 1}`, `${M.MUY[i]} ÷ ${M.PY} = ${v}`]) },
  wallet: { text: `$${M.INCOME} milik Jo, terisi merah saat dibelanjakan.`, facts: s => { const b = bought(s); return [['spent', `$${b ? b.spent : 0}`], ['bought', b ? `${b.x} taco, ${b.y} smoothie` : "belum ada"]]; } },
  level: { text: "Utilitas marjinal per dolar dari pembelian terakhir, digambar melintasi kedua barang. Pada akhirnya ia bertemu taco terakhir dan smoothie terakhir pada ketinggian yang sama.", facts: () => [["taco terakhir", `${M.MUPX[B.x - 1]} per $`], ["smoothie terakhir", `${M.MUPY[B.y - 1]} per $`], ["utilitas total", `${M.TU(B.x, B.y)}`]] },
};
