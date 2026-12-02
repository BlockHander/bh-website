// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { esc } from '../cs.js';

const code = lines => `<pre class="code">${lines.map(esc).join('\n')}</pre>`;
const n0 = M.N0, pc = v => `${Math.round(v * 100)}%`, f2 = v => v.toFixed(2);
const S = M.SCALE, D = M.DOCS, K = M.KV, G = M.G, C = M.COL, P = M.SP, W = M.WH, T = M.ETL, Cu = M.CUBE, Mi = M.MINE, Sh = M.SHARD, Cp = M.CAP;

export const PAGES = [
  {
    kicker: "Bab 12 · IB Sains Komputer HL", title: "Melangkaui pangkalan data hubungan", sub: "NoSQL, gudang dan data teragih",
    body: `
      <p class="lede">Jadual hubungan sesuai untuk kebanyakan data. Tetapi perkhidmatan web dengan seratus juta pengguna, rangkaian sosial, atau sepuluh tahun jualan untuk dianalisis mungkin memerlukan data disimpan dalam bentuk lain, pada banyak mesin sekali gus.</p>
      <p>Rajah menunjukkan seorang pelanggan disimpan dalam empat cara: sebagai nilai di bawah satu kunci, sebagai dokumen bersarang, dalam lajur yang dikumpulkan ke dalam keluarga, dan sebagai nod dalam graf. Setiap bentuk menjadikan sesetengah soalan pantas dan yang lain perlahan.</p>
      <p>Bab ini untuk IB Computer Science A3.4 (HL): pangkalan data alternatif, gudang data dan analisis yang disokongnya (OLAP, ETL, perlombongan data), dan pangkalan data teragih serta pertukar gantinya. Setiap set data adalah hipotetik.</p>`,
    cam: { target: [ST.title, -0.3, 0], az: -8, el: 6, dist: 35 }, lit: 't1', look: {}, scene: 'title',
    fig: "Seorang pelanggan, empat bentuk",
  },
  {
    kicker: "A3.4 · IB Sains Komputer HL", title: "Had pangkalan data hubungan", sub: "menaikkan skala dan meluaskan skala",
    body: `
      <p class="lede">DBMS hubungan direka untuk dijalankan pada satu pelayan dan mengekalkan setiap transaksi sebagai ACID. Pada skala yang sangat besar, reka bentuk itu bertemu tiga had.</p>
      <p><b>Penskalaan.</b> Dalam rajah, permintaan berganda daripada ${n0(S.demand[0])} kepada ${n0(S.demand.at(-1))} permintaan sesaat. <b>Menskala ke atas</b> (penskalaan menegak) membeli pelayan yang lebih besar, tetapi pelayan terbesar pun mempunyai siling, di sini ${n0(S.big)}: pada ${n0(S.demand.at(-1))} ia menolak ${n0(S.dropped.at(-1))} sesaat. <b>Menskala ke luar</b> (penskalaan mendatar) menambah pelayan biasa sebanyak ${n0(S.node)} setiap satu, ${S.out.join(', ')} daripadanya apabila permintaan meningkat, tanpa siling tetapi dengan lebih banyak mesin untuk diselaraskan.</p>
      <p><b>Join merentas mesin.</b> Apabila jadual dipecahkan merentas banyak pelayan, join mesti mengumpulkan baris melalui rangkaian, dan mengekalkan transaksi ACID merentas pelayan adalah perlahan.</p>
      <p><b>Skema tetap.</b> Setiap baris jadual mempunyai medan yang sama; mengubah struktur jadual yang besar ialah operasi besar. Data yang berbeza antara rekod, atau tiba dalam bentuk baharu, kurang sesuai.</p>
      <p>Pangkalan data <b>NoSQL</b> (“not only SQL”) melonggarkan sesetengah daripadanya: skema fleksibel atau tiada skema, data disimpan bersama supaya tidak memerlukan join, dan reka bentuk yang dibina untuk menskala ke luar. Kebanyakannya melepaskan sebahagian ketekalan atau kuasa pertanyaan untuk berbuat demikian.</p>`,
    cam: { target: [ST.scale, 0.3, 0], az: -8, el: 6, dist: 29 }, lit: 'scaleout', look: {}, scene: 'scale',
    fig: "Satu pelayan besar, atau banyak pelayan",
  },
  {
    kicker: "A3.4 · IB Sains Komputer HL", title: "Pangkalan data dokumen", sub: "rekod bersarang yang menerangkan dirinya sendiri",
    body: `
      <p class="lede"><b>Pangkalan data dokumen</b> (seperti MongoDB) menyimpan setiap rekod sebagai <b>dokumen</b>, biasanya JSON: medan dan nilai, yang boleh menyarangkan senarai dan dokumen lain. Dokumen dikumpulkan dalam koleksi, dan dua dokumen dalam satu koleksi tidak perlu mempunyai medan yang sama.</p>
      ${code(D.json)}
      <p>Pesanan Ana <b>dibenamkan</b> dalam dokumennya, jadi membaca pelanggan dengan semua pesanannya ialah satu carian, bukan join. Dalam rajah, Ben mempunyai telefon tetapi tiada e-mel atau pesanan; Cai mempunyai medan <code>vip</code> yang tiada orang lain ada (${D.fields.join(', ')} medan peringkat atas). Pertanyaan <code>find({ "orders.items": "ink" })</code> menjangkau ke dalam senarai bersarang dan menemui ${D.filter(d => d.orders.some(o => o.items.includes('ink'))).length} pelanggan.</p>
      <p>Dalam Python, dokumen ialah kamus, <code>doc["orders"][0]["total"]</code> ialah ${D[0].orders[0].total}; dalam Java, <code>Map&lt;String, Object&gt;</code> atau satu kelas bagi setiap jenis dokumen.</p>
      <p>Sesuai untuk: katalog produk, kandungan, profil pengguna, data yang bentuknya berbeza-beza. Kosnya: data diduplikasi merentas dokumen (nama produk disalin ke dalam setiap pesanan), dan pertanyaan yang mengaitkan banyak dokumen lebih sukar daripada join SQL.</p>`,
    cam: { target: [ST.doc - 0.4, 0.0, 0], az: -8, el: 6, dist: 30 }, lit: 'nested', look: {}, scene: 'doc',
    fig: "Dokumen dengan pesanan bersarang",
  },
  {
    kicker: "A3.4 · IB Sains Komputer HL", title: "Stor kunci–nilai", sub: "satu kunci, satu nilai, dijumpai serta-merta",
    body: `
      <p class="lede"><b>Stor kunci–nilai</b> (seperti Redis atau DynamoDB) ialah model NoSQL yang paling mudah: kamus yang sangat besar. Setiap nilai disimpan di bawah kunci yang unik, dan satu-satunya operasi ialah <code>PUT(key, value)</code>, <code>GET(key)</code> dan <code>DELETE(key)</code>. Stor itu tidak melihat ke dalam nilai.</p>
      <p>Carian pantas kerana <b>fungsi cincang</b> menukar kunci terus menjadi lokasi. Dalam rajah, cincang ialah hasil tambah kod aksara kunci, dan baldi ialah hasil tambah itu mod ${K.buckets}:</p>
      <table class="data"><tr><th>kunci</th><th>cincang</th><th>baldi</th></tr>${K.keys.map((k, i) => `<tr><td>${k}</td><td>${K.h[i]}</td><td>${K.b[i]}</td></tr>`).join('')}</table>
      <p>Jadi <code>GET ${K.keys[3]}</code> terus ke baldi ${K.b[3]}, tanpa mencari yang lain: secara purata bilangan langkah yang tetap, tidak kira berapa banyak kunci. Dua kunci boleh mendarat dalam satu baldi (<b>perlanggaran</b>, di sini ${K.keys.filter((_, i) => K.b[i] === 2).join(' and ')}), dan baldi itu kemudian memegang kedua-duanya.</p>
      <p>Dalam Python ini ialah <code>dict</code> (<code>store["cart:17"] = ["pen", "ink"]</code>); dalam Java <code>HashMap&lt;String, String&gt;</code>. Sesuai untuk: sesi, cache, bakul membeli-belah, tetapan. Tidak boleh: mencari mengikut apa-apa selain kunci (“setiap bakul yang mengandungi dakwat”).</p>`,
    cam: { target: [ST.kv - 0.6, 0.3, 0], az: -8, el: 6, dist: 30 }, lit: 'hashfn', look: {}, scene: 'kv',
    fig: "Kunci dicincang ke dalam baldi",
  },
  {
    kicker: "A3.4 · IB Sains Komputer HL", title: "Pangkalan data graf", sub: "hubungan sebagai data kelas pertama",
    body: `
      <p class="lede"><b>Pangkalan data graf</b> (seperti Neo4j) menyimpan <b>nod</b> (benda, dengan sifat) dan <b>tepi</b> (hubungan, yang juga boleh mempunyai sifat). Setiap nod memegang rujukan terus kepada jirannya, jadi mengikut hubungan ialah satu langkah, bukan carian.</p>
      <p>Rajah mencari rakan kepada rakan Ana, ${G.h1.length} orang pada jarak satu hop (${G.h1.join(', ')}) dan kemudian ${G.h2.length} pada jarak dua hop (${G.h2.join(', ')}), dengan menyusuri tepi ke luar: carian meluas dahulu.</p>
      ${code(["def friends_of_friends(graph, start):", "    hop1 = set(graph[start])", "    hop2 = set()", "    for f in hop1:", "        hop2 |= set(graph[f])", "    return hop2 - hop1 - {start}"])}
      <p>Dalam pangkalan data hubungan, soalan yang sama menyertakan jadual Friendships dengan dirinya sendiri, sekali bagi setiap hop; bagi “dalam enam hop” merentas berjuta-juta orang itu perlahan, sedangkan lintasan graf hanya menyentuh nod yang dicapainya.</p>
      <p>Sesuai untuk: rangkaian sosial, pengesyoran (“orang yang membeli ini…”), kumpulan penipuan, perancangan laluan, graf pengetahuan. Kosnya: kurang sesuai untuk jumlah merentas semua rekod, dan lebih sukar disebarkan merentas pelayan, kerana tepi menyeberang antara pelayan.</p>`,
    cam: { target: [ST.graph + 0.2, 0.4, 0], az: -8, el: 6, dist: 27 }, lit: 'gedges', look: {}, scene: 'graph',
    fig: "Kawan kepada kawan",
  },
  {
    kicker: "A3.4 · IB Sains Komputer HL", title: "Stor keluarga lajur", sub: "menyimpan data mengikut lajur",
    body: `
      <p class="lede">Pangkalan data <b>keluarga lajur</b> (lajur lebar) (seperti Cassandra atau HBase) mengumpulkan lajur ke dalam keluarga yang disimpan bersama, dan membolehkan setiap baris mempunyai set lajurnya sendiri, berjuta-juta jika perlu. Idea berkaitan, <b>storan berlajur</b>, menyimpan nilai setiap lajur bersama pada cakera dan bukannya nilai setiap baris.</p>
      <p>Jadual dalam rajah mempunyai ${n0(C.rows)} baris dengan ${C.cols} lajur, ${C.bytes} bait setiap satu: ${C.mb(C.table)} MB. Untuk mengira <code>AVG(price)</code>, <b>stor baris</b> mesti membaca setiap baris sepenuhnya untuk sampai ke harga di dalamnya, kesemua ${C.mb(C.table)} MB. <b>Stor lajur</b> hanya membaca lajur harga, ${C.mb(C.one)} MB, ${C.ratio} kali lebih sedikit, dan nilai satu jenis yang berdampingan juga termampat dengan baik.</p>
      <p>Kosnya berlaku sebaliknya: menulis atau membaca satu rekod penuh menyentuh fail setiap lajur. Jadi stor baris sesuai untuk transaksi (sisip pesanan, baca pelanggan) dan stor lajur sesuai untuk analisis (jumlahkan satu medan merentas berjuta-juta baris).</p>
      <p>Stor lajur lebar dibina untuk menskala ke luar merentas banyak pelayan dan menerima kadar tulis yang sangat tinggi: bacaan penderia, log peristiwa, pemesejan.</p>`,
    cam: { target: [ST.column, 0.4, 0], az: -8, el: 6, dist: 25 }, lit: 'cread', look: {}, scene: 'column',
    fig: "Baris dibaca, atau satu lajur",
  },
  {
    kicker: "A3.4 · IB Sains Komputer HL", title: "Pangkalan data ruang, dalam memori dan awan", sub: "tempat dan cara data berada",
    body: `
      <p class="lede">Sesetengah pangkalan data ditakrifkan kurang oleh model datanya daripada oleh tujuan ia dibina.</p>
      <p><b>Pangkalan data ruang</b> (seperti PostGIS) menyimpan titik, garis dan kawasan, dan menjawab soalan tentang tempat: “apa yang berada dalam ${P.r} km daripada saya?”, “zon penghantaran mana yang mengandungi alamat ini?”. <b>Indeks ruang</b> mengelakkan pengukuran jarak ke segala-galanya. Dalam rajah, indeks grid membahagikan peta kepada ${P.grid * P.grid} sel; hanya ${P.cells.length} sel yang bertindih dengan bulatan carian boleh memegang jawapan, jadi ${P.checked} daripada ${P.n} tempat disemak dan ${P.hits} ditemui. (Sistem sebenar menggunakan struktur yang lebih halus seperti pokok-R.)</p>
      <p><b>Pangkalan data dalam memori</b> (seperti Redis) menyimpan datanya dalam RAM dan bukan pada cakera. Membaca memori utama kira-kira seribu kali lebih pantas daripada membaca pemacu keadaan pepejal sekalipun, jadi ia sesuai untuk cache, papan pendahulu dan pembidaan masa nyata. RAM adalah meruap dan mahal, jadi sistem ini juga menulis log atau syot kilat ke cakera supaya bertahan apabila bekalan elektrik terputus.</p>
      <p><b>Pangkalan data awan</b> dikendalikan oleh penyedia dan disewa sebagai perkhidmatan: tiada perkakasan untuk dibeli, kapasiti yang bertambah mengikut permintaan, sandaran dan replikasi diuruskan untuk anda. Sebagai balasan: kos berterusan, pergantungan pada penyedia dan rangkaian, dan data disimpan di bawah kawalan organisasi lain, mungkin di bawah bidang kuasa negara lain.</p>`,
    cam: { target: [ST.spatial + 0.6, 0.2, 0], az: -8, el: 6, dist: 27 }, lit: 'spindex', look: {}, scene: 'spatial',
    fig: "Carian jejari pada indeks grid",
  },
  {
    kicker: "A3.4 · IB Sains Komputer HL", title: "Gudang data", sub: "sejarah, dikumpulkan untuk analisis",
    body: `
      <p class="lede">Pangkalan data yang menjalankan sesebuah perniagaan setiap hari ialah pangkalan data <b>operasi</b>, dibina untuk <b>pemprosesan transaksi dalam talian</b> (OLTP): banyak bacaan dan tulisan kecil data semasa. <b>Gudang data</b> ialah stor berasingan yang dibina untuk analisis: sedikit pengguna, pertanyaan baca sahaja yang besar ke atas sejarah bertahun-tahun.</p>
      <table class="data"><tr><th></th><th>pangkalan data operasi</th><th>gudang data</th></tr>
      <tr><td>tujuan</td><td>menjalankan perniagaan sekarang</td><td>menganalisisnya dari semasa ke semasa</td></tr>
      <tr><td>data</td><td>semasa, dikemas kini di tempat</td><td>sejarah, ditambah</td></tr>
      <tr><td>pertanyaan</td><td>banyak, kecil, baca dan tulis</td><td>sedikit, besar, baca sahaja</td></tr>
      <tr><td>reka bentuk</td><td>dinormalkan</td><td>sering dinyahnormal untuk bacaan pantas</td></tr></table>
      <p>Data gudang adalah <b>berorientasikan subjek</b> (diatur sekitar jualan, pelanggan, produk), <b>bersepadu</b> (daripada banyak sumber ke dalam satu format yang konsisten), <b>berubah mengikut masa</b> (setiap rekod dikaitkan dengan tarikh, supaya aliran boleh dikesan) dan <b>tidak meruap</b> (dimuatkan, kemudian tidak diubah).</p>
      <p>Dalam rajah, tiga sistem memuatkan data setiap malam: ${W.src.map(([n, r]) => `${n.toLowerCase()} ${n0(r)}`).join(', ')} baris, ${n0(W.night)} semalam. Selepas ${W.nights} malam gudang itu mengandungi ${n0(W.total)} baris, dan sistem operasi tidak pernah diperlahankan oleh pertanyaan seorang penganalisis.</p>`,
    cam: { target: [ST.warehouse - 0.8, -0.2, 0], az: -8, el: 6, dist: 32 }, lit: 'whstore', look: {}, scene: 'warehouse',
    fig: "Muatan malam ke dalam gudang",
  },
  {
    kicker: "A3.4 · IB Sains Komputer HL", title: "Ekstrak, ubah, muat", sub: "memasukkan data ke dalam gudang",
    body: `
      <p class="lede"><b>ETL</b> ialah cara data sampai ke gudang. <b>Extract</b> (ekstrak) menyalin rekod daripada sistem sumber; <b>transform</b> (ubah) membersihkannya dan menukarnya kepada satu format gudang; <b>load</b> (muat) menulisnya ke dalam gudang.</p>
      <p>${T.src.length} rekod dalam rajah datang daripada tiga sistem yang tidak sepakat:</p>
      <table class="data"><tr><th>sumber</th><th>tarikh</th><th>jumlah</th><th>pelanggan</th></tr>${T.src.map(r => `<tr><td>${r.from}</td><td>${r.date}</td><td>${r.amount || '(blank)'}</td><td>${r.email}</td></tr>`).join('')}</table>
      <p>Peraturan ubah: kedai EU menulis hari/bulan, kedai AS bulan/hari, jadi kedua-duanya menjadi tarikh ISO (<code>${T.out[0].date}</code>); euro menjadi dolar pada kadar hipotetik $${T.rate} bagi setiap euro (€20.00 → $${f2(T.out[0].usd)}); e-mel dijadikan huruf kecil supaya “ANA@…” dan “ana@…” ialah seorang pelanggan; rekod tanpa jumlah ditolak untuk disemak, bukan diteka.</p>
      <p>${T.loaded.length} rekod dimuatkan, $${f2(T.total)} kesemuanya, daripada ${T.customers} pelanggan; ${T.rejected} ditolak. Tanpa langkah ubah, gudang akan mengira ${new Set(T.src.map(r => r.email)).size} pelanggan dan membaca 11/03 dan 03/11 sebagai hari yang berbeza.</p>
      <p>Sesetengah sistem memuat dahulu dan mengubah di dalam gudang (ELT). Dalam kedua-dua cara, langkah ubah ialah tempat kualiti data dimenangi atau hilang.</p>`,
    cam: { target: [ST.etl + 1.0, 0.3, 0], az: -8, el: 6, dist: 35 }, lit: 'etlrows', look: {}, scene: 'etl',
    fig: "Rekod dibersihkan semasa masuk",
  },
  {
    kicker: "A3.4 · IB Sains Komputer HL", title: "OLAP", sub: "menghiris dan menggulung kiub data",
    body: `
      <p class="lede"><b>Pemprosesan analitik dalam talian</b> (OLAP) membolehkan penganalisis meneroka data gudang sepanjang beberapa <b>dimensi</b> sekali gus. Data digambarkan sebagai <b>kubus</b>: di sini jualan mengikut produk (${Cu.prod.join(', ')}), wilayah (${Cu.reg.join(', ')}) dan suku tahun: ${Cu.cells} sel, ${Cu.total} unit kesemuanya.</p>
      <ul><li><b>Hiris</b> (slice): tetapkan satu dimensi. S2 sahaja ialah jadual ${Cu.prod.length} × ${Cu.reg.length}, ${Cu.sliceTotal} unit:</li></ul>
      <table class="data"><tr><th>S2</th>${Cu.reg.map(r => `<th>${r}</th>`).join('')}</tr>${Cu.prod.map((p, i) => `<tr><td>${p}</td>${Cu.sliceT[i].map(v => `<td>${v}</td>`).join('')}</tr>`).join('')}</table>
      <ul><li><b>Dadu</b> (dice): pilih sub-kubus, seperti pen dan pad di Utara pada S1–S2.</li>
      <li><b>Gulung ke atas</b> (roll up): ringkaskan satu dimensi. Menjumlahkan wilayah dan suku tahun memberi setahun bagi setiap produk: ${Cu.prod.map((p, i) => `${p} ${Cu.byProdYear[i]}`).join(', ')}. Menjumlahkan sehingga suku tahun: ${Cu.qtr.map((q, i) => `${q} ${Cu.byQtr[i]}`).join(', ')}.</li>
      <li><b>Gerudi ke bawah</b> (drill down): sebaliknya, daripada setahun kepada suku tahun, atau daripada suku tahun kepada bulan.</li>
      <li><b>Pangsi</b> (pivot): tukar dimensi yang menjadi baris dan lajur.</li></ul>
      <p>OLAP menjawab soalan yang sudah diketahui orang untuk ditanya. Perlombongan data, seterusnya, mencari corak yang tiada siapa tanyakan.</p>`,
    cam: { target: [ST.olap + 1.0, 0.4, 0], az: -26, el: 16, dist: 26 }, lit: 'cubeop', look: {}, scene: 'olap',
    fig: "Satu kiub jualan, dihiris dan digulung",
  },
  {
    kicker: "A3.4 · IB Sains Komputer HL", title: "Perlombongan data", sub: "mencari corak yang tiada siapa tanya",
    body: `
      <p class="lede"><b>Perlombongan data</b> mencari corak berguna dalam set data yang besar secara automatik. Tugas utamanya:</p>
      <ul><li><b>Pengelasan</b>: umpuk rekod kepada kategori yang diketahui (menipu atau tidak), dipelajari daripada contoh lampau.</li>
      <li><b>Pengelompokan</b>: kumpulkan rekod yang serupa tanpa kategori diberi (segmen pelanggan).</li>
      <li><b>Peraturan perkaitan</b>: item atau peristiwa yang berlaku bersama.</li>
      <li><b>Pengesanan anomali</b>: rekod yang tidak serupa dengan yang lain (transaksi kad yang luar biasa).</li>
      <li><b>Regresi dan ramalan</b>: meramal nombor, seperti jualan bulan depan.</li></ul>
      <p>Rajah melombong ${Mi.n} bakul untuk peraturan <b>${Mi.a} → ${Mi.b}</b>. Dua ukuran menilainya:</p>
      <p><b>Sokongan</b> = bakul dengan kedua-duanya ÷ semua bakul = ${Mi.both} ÷ ${Mi.n} = ${Mi.support}: sejauh mana lazimnya corak itu.<br><b>Keyakinan</b> = bakul dengan kedua-duanya ÷ bakul dengan ${Mi.a} = ${Mi.both} ÷ ${Mi.nA} = ${Mi.conf}: sekerap mana peraturan itu berlaku apabila ia terpakai.</p>
      <p>Mentega memang ada dalam ${Mi.nB} daripada ${Mi.n} bakul, ${Mi.nB / Mi.n}, jadi peraturan itu menaikkan peluangnya daripada ${Mi.nB / Mi.n} kepada ${Mi.conf} (<b>angkatan</b> ${Mi.lift}). Sebuah kedai mungkin menyusun kedua-duanya bersama atau menawarkan satu dengan yang lain. Corak yang dilombong ialah korelasi, bukan sebab, dan melombong data peribadi menimbulkan persoalan privasi A4.4.</p>`,
    cam: { target: [ST.mining + 0.4, 0.0, 0], az: -8, el: 6, dist: 28 }, lit: 'rule', look: {}, scene: 'mining',
    fig: "Satu peraturan perkaitan dalam bakul",
  },
  {
    kicker: "A3.4 · IB Sains Komputer HL", title: "Pangkalan data teragih", sub: "satu pangkalan data pada banyak mesin",
    body: `
      <p class="lede"><b>Pangkalan data teragih</b> menyimpan satu pangkalan data logik merentas beberapa pelayan, selalunya di beberapa tempat, dan mempersembahkannya kepada pengguna sebagai satu.</p>
      <p><b>Pempartisyenan</b> (sharding) memecahkan data: di sini kunci baris mod ${Sh.nodes} memilih pelayan, jadi setiap daripada ${Sh.nodes} pelayan memegang ${Sh.per} daripada ${Sh.rows} baris dan mengendalikan satu pertiga kerja. <b>Replikasi</b> menyimpan salinan: setiap shard juga disalin ke pelayan seterusnya, jadi setiap baris berada pada ${Sh.rf} pelayan dan setiap pelayan memegang ${Sh.held} baris. Apabila pelayan 2 gagal, setiap baris masih berada pada pelayan yang berfungsi.</p>
      <p>Faedah: kapasiti dan kelajuan bertambah dengan menambah pelayan; tiada titik kegagalan tunggal; data boleh berada dekat dengan penggunanya (kependaman lebih rendah) atau di negara yang dikehendaki. Kos: lebih rumit untuk direka dan dijalankan; pertanyaan dan transaksi yang merentas pelayan lebih perlahan; dan mengekalkan replika selaras ialah masalah sukar pada halaman seterusnya.</p>
      <p>Idea yang sama menjalankan pangkalan data hubungan merentas pelayan; kebanyakan sistem NoSQL direka sekitar idea itu sejak awal.</p>`,
    cam: { target: [ST.shard, 0.2, 0], az: -8, el: 6, dist: 33 }, lit: 'replicas', look: {}, scene: 'shard',
    fig: "Baris dipecah dan direplikasi",
  },
  {
    kicker: "A3.4 · IB Sains Komputer HL", title: "Ketekalan atau ketersediaan?", sub: "pertukaran CAP",
    body: `
      <p class="lede">Replika menyalin setiap tulisan antara satu sama lain melalui rangkaian. Jika rangkaian <b>terpartisyen</b>, sehingga replika tidak dapat mencapai satu sama lain, tulisan yang tiba pada satu replika tidak dapat sampai ke yang lain, dan sistem mesti memilih.</p>
      <p>Kedua-dua replika dalam rajah memegang x = ${Cp.x0}. Pautan gagal, dan seorang klien menulis x = ${Cp.x1} pada A.</p>
      <ul><li><b>Ketekalan dahulu (CP)</b>: A menolak tulisan itu (atau B menolak bacaan) sehingga pautan pulih. Setiap jawapan yang diberi adalah terkini, tetapi sesetengah permintaan tidak mendapat jawapan.</li>
      <li><b>Ketersediaan dahulu (AP)</b>: A menerima tulisan itu, dan B terus menjawab bacaan dengan x = ${Cp.x0}, kini lapuk. Apabila pautan pulih, B mengejar: <b>ketekalan akhirnya</b> (eventual consistency).</li></ul>
      <p><b>Teorem CAP</b> menyatakan ini dengan tepat: apabila partisyen rangkaian berlaku, sistem teragih tidak dapat menjamin kedua-dua ketekalan (setiap bacaan melihat tulisan terkini) dan ketersediaan (setiap permintaan mendapat respons). Partisyen tidak boleh dikecualikan dalam rangkaian sebenar, jadi pilihannya ialah apa yang dilepaskan <i>semasa</i> partisyen; apabila rangkaian sihat, sistem boleh menyediakan kedua-duanya.</p>
      <p>Baki bank sepatutnya CP: lebih baik menolak daripada membenarkan wang dibelanjakan dua kali. Kiraan suka media sosial boleh AP: lapuk seketika tidak berbahaya. Banyak sistem NoSQL memilih ketersediaan dan menawarkan <b>BASE</b> (basically available, soft state, eventually consistent) dan bukannya ACID.</p>`,
    cam: { target: [ST.cap, 0.6, 0], az: -8, el: 6, dist: 28 }, lit: 'link', look: {}, scene: 'cap',
    fig: "Satu partition, dua pilihan",
  },
];

export const PLATES = {
  t0: { text: "Stor kunci–nilai: nilai ditemui melalui kuncinya, tiada yang lain.", facts: () => [['lookup', "mengikut kunci sahaja"]] },
  t1: { text: "Stor dokumen: rekod yang menerangkan dirinya sendiri yang boleh menyarangkan senarai dan subdokumen.", facts: () => [['schema', 'flexible']] },
  t2: { text: "Stor keluarga lajur: lajur dikumpulkan dan disimpan bersama; baris boleh berbeza lajurnya.", facts: () => [['strength', "jadual besar yang jarang"]] },
  t3: { text: "Stor graf: nod dan tepi di antaranya.", facts: () => [['strength', "mengikuti hubungan"]] },
  scaleup: { text: "Penskalaan menegak: pelayan yang lebih berkuasa. Mudah, tetapi ada siling.", facts: s => { const k = M.scaleAt(M.U(s, 'scale')).k; return [['demand', n0(S.demand[k])], ['served', n0(S.up[k])], ["berpaling", n0(S.dropped[k])]]; } },
  scaleout: { text: "Penskalaan mendatar: lebih banyak pelayan biasa berkongsi beban.", facts: s => { const k = M.scaleAt(M.U(s, 'scale')).k; return [['demand', n0(S.demand[k])], ['servers', S.out[k]], ['capacity', n0(S.out[k] * S.node)]]; } },
  docs: { text: "Koleksi dokumen. Setiap satu membawa nama medannya sendiri, jadi dokumen boleh berbeza.", facts: () => D.map((d, i) => [d._id, `${D.fields[i]} fields`]) },
  nested: { text: "Pesanan Ana berada di dalam dokumennya: satu bacaan memulangkan pelanggan dan setiap pesanan.", facts: () => D[0].orders.map(o => [o.id, `$${o.total.toFixed(2)}`]) },
  buckets: { text: "Slot storan. Cincang kunci menentukan baldinya, jadi carian terus ke sana.", facts: () => Array.from({ length: K.buckets }, (_, b) => [`bucket ${b}`, K.keys.filter((_, i) => K.b[i] === b).join(', ') || 'empty']) },
  hashfn: { text: "Cincang menukar kunci menjadi nombor; mod bilangan baldi, menjadi lokasi.", facts: s => { const i = Math.min(K.keys.length - 1, Math.floor(M.kvAt(M.U(s, 'kv')).k)); return [['key', K.keys[i]], ['hash', K.h[i]], ['bucket', K.b[i]]]; } },
  kvpairs: { text: "Setiap kunci disimpan dengan nilainya. Nilainya legap: stor tidak dapat mencari di dalamnya.", facts: () => K.keys.slice(0, 3).map((k, i) => [k, K.vals[i]]) },
  gnodes: { text: "Orang sebagai nod. Merah: satu hop daripada Ana; biru: dua hop.", facts: () => [["1 lompatan", G.h1.join(', ')], ["2 lompatan", G.h2.join(', ')]] },
  gedges: { text: "Setiap tepi disimpan sebagai pautan terus, jadi mengikutnya tidak memerlukan carian atau join.", facts: () => [['edges', G.edges.length]] },
  cgrid: { text: "Sebahagian jadual. Setiap blok ialah satu nilai.", facts: () => [['rows', n0(C.rows)], ['columns', C.cols], ['size', `${C.mb(C.table)} MB`]] },
  cread: { text: "Apa yang dibaca pertanyaan daripada cakera untuk mengira AVG(price).", facts: s => { const h = M.colAt(M.U(s, 'column')).h; return [['layout', h ? "mengikut lajur" : "mengikut baris"], ['read', `${h ? C.mb(C.one) : C.mb(C.table)} MB`]]; } },
  sppoints: { text: "Tempat disimpan beserta koordinatnya.", facts: () => [['places', P.n]] },
  spindex: { text: "Indeks grid: peta dalam sel. Hanya sel yang disentuh bulatan dicari.", facts: () => [['cells', P.grid * P.grid], ['searched', P.cells.length], ["tempat disemak", `${P.checked} of ${P.n}`]] },
  spring: { text: "Pertanyaan: setiap tempat dalam jejari pengguna.", facts: () => [['radius', `${P.r} km`], ['found', P.hits]] },
  whsrc: { text: "Sistem operasi: ia menjalankan perniagaan dan hanya menyimpan data semasa.", facts: () => W.src.map(([n, r]) => [n, `${n0(r)} rows/day`]) },
  whstore: { text: "Gudang: data setiap malam ditambah sebagai lapisan bertarikh, tidak pernah disunting.", facts: s => { const a = M.whAt(M.U(s, 'warehouse')), n = Math.min(5, a.night + (a.w > 0.6 ? 1 : 0)); return [["malam dimuatkan", n], ['rows', n0(n * W.night)]]; } },
  etlstage: { text: "Extract menyalin daripada sumber; transform membersihkan dan menukar; load menulis ke dalam gudang.", facts: () => [['sources', 3]] },
  etlrows: { text: "Rekod, sebelum dan selepas ubah.", facts: () => [['loaded', T.loaded.length], ['rejected', T.rejected], ['total', `$${f2(T.total)}`]] },
  cube: { text: "Jualan sebagai kubus: setiap blok kecil ialah satu produk, wilayah dan suku tahun.", facts: () => [['cells', Cu.cells], ["jumlah unit", Cu.total]] },
  cubeop: { text: "Hiris menetapkan satu dimensi; gulung ke atas menjumlahkan satu dimensi.", facts: s => { const k = M.olapAt(M.U(s, 'olap')).k; return k === 1 ? [['slice', 'Q2'], ['total', Cu.sliceTotal]] : Cu.prod.map((p, i) => [p, Cu.byProdYear[i]]); } },
  baskets: { text: "Bakul membeli-belah: transaksi yang dilombong.", facts: () => [['baskets', Mi.n]] },
  rule: { text: `Jika bakul mempunyai ${Mi.a}, ia cenderung mempunyai ${Mi.b}.`, facts: () => [['support', Mi.support], ['confidence', Mi.conf], ['lift', Mi.lift]] },
  nodes: { text: "Pelayan yang bersama-sama memegang satu pangkalan data.", facts: () => [['servers', Sh.nodes], ["baris setiap satu", Sh.held]] },
  rows: { text: `Salinan utama: kunci baris mod ${Sh.nodes} memilih pelayan.`, facts: () => [0, 1, 2].map(n => [`server ${n + 1}`, Sh.home.map((h, i) => h === n ? i + 1 : 0).filter(Boolean).join(', ')]) },
  replicas: { text: "Salinan pada pelayan seterusnya, jadi satu kegagalan tidak kehilangan apa-apa.", facts: () => [["salinan bagi setiap baris", Sh.rf]] },
  replicaA: { text: "Replika yang menerima tulisan.", facts: s => [['x', M.capAt(M.U(s, 'cap')).a]] },
  replicaB: { text: "Replika yang melayani bacaan.", facts: s => [['x', M.capAt(M.U(s, 'cap')).b]] },
  link: { text: "Replika menyalin setiap tulisan antara satu sama lain melalui pautan ini. Partisyen memotongnya.", facts: s => [['link', M.capAt(M.U(s, 'cap')).cut > 0.5 ? 'cut' : 'up'], ['choice', M.capAt(M.U(s, 'cap')).h ? 'availability' : 'consistency']] },
  write: { text: `Seorang klien menetapkan x = ${Cp.x1} pada replika A; seorang lagi membaca x pada B.`, facts: () => [['write', `x = ${Cp.x1}`]] },
};
