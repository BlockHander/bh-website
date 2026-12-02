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
    kicker: "Bab 12 · IB Computer Science HL", title: "Selain basis data relasional", sub: "NoSQL, gudang data, dan data terdistribusi",
    body: `
      <p class="lede">Tabel relasional cocok untuk sebagian besar data. Tetapi layanan web dengan seratus juta pengguna, jejaring sosial, atau penjualan sepuluh tahun yang harus dianalisis dapat membutuhkan data yang disimpan dalam bentuk lain, pada banyak mesin sekaligus.</p>
      <p>Gambar ini menunjukkan satu pelanggan yang disimpan dengan empat cara: sebagai nilai di bawah sebuah kunci, sebagai dokumen bersarang, dalam kolom yang dikelompokkan menjadi keluarga, dan sebagai simpul dalam sebuah graf. Setiap bentuk membuat sebagian pertanyaan cepat dan sebagian lain lambat.</p>
      <p>Bab ini untuk IB Computer Science A3.4 (HL): basis data alternatif, gudang data dan analisis yang didukungnya (OLAP, ETL, penambangan data), serta basis data terdistribusi beserta pertukarannya. Setiap himpunan data bersifat hipotetis.</p>`,
    cam: { target: [ST.title, -0.3, 0], az: -8, el: 6, dist: 35 }, lit: 't1', look: {}, scene: 'title',
    fig: "Satu pelanggan, empat bentuk",
  },
  {
    kicker: "A3.4 · IB Computer Science HL", title: "Keterbatasan basis data relasional", sub: "scaling up dan scaling out",
    body: `
      <p class="lede">DBMS relasional dirancang untuk berjalan pada satu server dan menjaga setiap transaksi tetap ACID. Pada skala yang sangat besar, rancangan itu menemui tiga batas.</p>
      <p><b>Penskalaan.</b> Pada gambar, permintaan berlipat dua dari ${n0(S.demand[0])} menjadi ${n0(S.demand.at(-1))} permintaan per detik. <b>Scaling up</b> (penskalaan vertikal) membeli server yang lebih besar, tetapi bahkan yang terbesar punya batas atas, di sini ${n0(S.big)}: pada ${n0(S.demand.at(-1))} ia menolak ${n0(S.dropped.at(-1))} per detik. <b>Scaling out</b> (penskalaan horizontal) menambah server biasa berkapasitas ${n0(S.node)} masing-masing, ${S.out.join(', ')} buah seiring permintaan bertambah, tanpa batas atas tetapi dengan lebih banyak mesin untuk dikoordinasikan.</p>
      <p><b>Join lintas mesin.</b> Setelah tabel dipecah ke banyak server, sebuah join harus mengumpulkan baris melalui jaringan, dan menjaga transaksi ACID lintas server itu lambat.</p>
      <p><b>Skema yang tetap.</b> Setiap baris sebuah tabel punya medan yang sama; mengubah struktur tabel yang sangat besar adalah operasi besar. Data yang berbeda dari rekaman ke rekaman, atau datang dalam bentuk baru, kurang cocok.</p>
      <p>Basis data <b>NoSQL</b> (“not only SQL”) melonggarkan sebagian dari batas ini: skema yang fleksibel atau tanpa skema, data disimpan bersama sehingga tidak perlu join, dan rancangan yang dibuat untuk scale out. Kebanyakan melepaskan sebagian konsistensi atau kemampuan kueri untuk itu.</p>`,
    cam: { target: [ST.scale, 0.3, 0], az: -8, el: 6, dist: 29 }, lit: 'scaleout', look: {}, scene: 'scale',
    fig: "Satu server besar, atau banyak",
  },
  {
    kicker: "A3.4 · IB Computer Science HL", title: "Basis data dokumen", sub: "rekaman bersarang yang mendeskripsikan dirinya sendiri",
    body: `
      <p class="lede"><b>Basis data dokumen</b> (seperti MongoDB) menyimpan setiap rekaman sebagai sebuah <b>dokumen</b>, biasanya JSON: medan dan nilai, yang dapat memuat daftar dan dokumen lain secara bersarang. Dokumen dikelompokkan ke dalam koleksi, dan dua dokumen dalam satu koleksi tidak harus punya medan yang sama.</p>
      ${code(D.json)}
      <p>Pesanan Ana <b>disematkan</b> (embedded) dalam dokumennya, sehingga membaca seorang pelanggan beserta semua pesanannya hanya satu pencarian, bukan join. Pada gambar, Ben punya telepon tetapi tidak punya email atau pesanan; Cai punya medan <code>vip</code> yang tidak dimiliki orang lain (${D.fields.join(', ')} medan tingkat atas). Kueri <code>find({ "orders.items": "ink" })</code> menjangkau ke dalam daftar bersarang dan menemukan ${D.filter(d => d.orders.some(o => o.items.includes('ink'))).length} pelanggan.</p>
      <p>Dalam Python, dokumen adalah dictionary, <code>doc["orders"][0]["total"]</code> bernilai ${D[0].orders[0].total}; dalam Java, sebuah <code>Map&lt;String, Object&gt;</code> atau sebuah kelas untuk setiap jenis dokumen.</p>
      <p>Cocok untuk: katalog produk, konten, profil pengguna, data yang bentuknya bervariasi. Harganya: data terduplikasi di antara dokumen (nama produk disalin ke setiap pesanan), dan kueri yang menghubungkan banyak dokumen lebih sulit daripada join SQL.</p>`,
    cam: { target: [ST.doc - 0.4, 0.0, 0], az: -8, el: 6, dist: 30 }, lit: 'nested', look: {}, scene: 'doc',
    fig: "Dokumen dengan pesanan bersarang",
  },
  {
    kicker: "A3.4 · IB Computer Science HL", title: "Penyimpanan kunci–nilai", sub: "satu kunci, satu nilai, langsung ditemukan",
    body: `
      <p class="lede"><b>Penyimpanan kunci–nilai</b> (key–value store, seperti Redis atau DynamoDB) adalah model NoSQL paling sederhana: sebuah kamus raksasa. Setiap nilai disimpan di bawah kunci yang unik, dan satu-satunya operasi adalah <code>PUT(key, value)</code>, <code>GET(key)</code>, dan <code>DELETE(key)</code>. Penyimpanan ini tidak melihat isi nilai.</p>
      <p>Pencarian cepat karena <b>fungsi hash</b> mengubah kunci langsung menjadi lokasi. Pada gambar, hash adalah jumlah kode karakter kunci, dan bucket-nya adalah jumlah itu mod ${K.buckets}:</p>
      <table class="data"><tr><th>kunci</th><th>hash</th><th>bucket</th></tr>${K.keys.map((k, i) => `<tr><td>${k}</td><td>${K.h[i]}</td><td>${K.b[i]}</td></tr>`).join('')}</table>
      <p>Jadi <code>GET ${K.keys[3]}</code> langsung menuju bucket ${K.b[3]}, tanpa mencari di bucket lain: rata-rata sejumlah langkah yang konstan, berapa pun banyaknya kunci. Dua kunci dapat jatuh ke satu bucket (sebuah <b>tabrakan</b>, di sini ${K.keys.filter((_, i) => K.b[i] === 2).join(' and ')}), dan bucket itu lalu menyimpan keduanya.</p>
      <p>Dalam Python ini adalah <code>dict</code> (<code>store["cart:17"] = ["pen", "ink"]</code>); dalam Java sebuah <code>HashMap&lt;String, String&gt;</code>. Cocok untuk: sesi, cache, keranjang belanja, pengaturan. Tidak bisa: mencari berdasarkan selain kunci (“setiap keranjang yang berisi tinta”).</p>`,
    cam: { target: [ST.kv - 0.6, 0.3, 0], az: -8, el: 6, dist: 30 }, lit: 'hashfn', look: {}, scene: 'kv',
    fig: "Kunci di-hash ke dalam bucket",
  },
  {
    kicker: "A3.4 · IB Computer Science HL", title: "Basis data graf", sub: "relasi sebagai data kelas satu",
    body: `
      <p class="lede"><b>Basis data graf</b> (seperti Neo4j) menyimpan <b>simpul</b> (benda, dengan properti) dan <b>sisi</b> (hubungan, yang juga dapat punya properti). Setiap simpul menyimpan rujukan langsung ke tetangganya, sehingga mengikuti sebuah hubungan adalah satu langkah, bukan pencarian.</p>
      <p>Gambar ini mencari teman dari teman Ana: ${G.h1.length} orang berjarak satu lompatan (${G.h1.join(', ')}) lalu ${G.h2.length} berjarak dua lompatan (${G.h2.join(', ')}), dengan menelusuri sisi ke arah luar: pencarian melebar lebih dulu (breadth-first search).</p>
      ${code(["def friends_of_friends(graph, start):", "    hop1 = set(graph[start])", "    hop2 = set()", "    for f in hop1:", "        hop2 |= set(graph[f])", "    return hop2 - hop1 - {start}"])}
      <p>Dalam basis data relasional, pertanyaan yang sama menggabungkan tabel Friendships dengan dirinya sendiri, sekali untuk setiap lompatan; untuk “dalam enam lompatan” pada jutaan orang itu lambat, sedangkan penelusuran graf hanya menyentuh simpul yang dicapainya.</p>
      <p>Cocok untuk: jejaring sosial, rekomendasi (“orang yang membeli ini…”), jaringan penipuan, perencanaan rute, graf pengetahuan. Harganya: kurang cocok untuk total atas semua rekaman, dan lebih sulit disebar ke banyak server, karena sisi melintas di antaranya.</p>`,
    cam: { target: [ST.graph + 0.2, 0.4, 0], az: -8, el: 6, dist: 27 }, lit: 'gedges', look: {}, scene: 'graph',
    fig: "Teman dari teman",
  },
  {
    kicker: "A3.4 · IB Computer Science HL", title: "Penyimpanan famili kolom", sub: "menyimpan data menurut kolom",
    body: `
      <p class="lede">Basis data <b>keluarga kolom</b> (column-family, wide-column; seperti Cassandra atau HBase) mengelompokkan kolom menjadi keluarga yang disimpan bersama, dan membiarkan setiap baris punya himpunan kolomnya sendiri, hingga jutaan jika perlu. Gagasan yang berkaitan, <b>penyimpanan kolumnar</b>, menyimpan nilai-nilai setiap kolom bersama di disk, bukan nilai setiap baris.</p>
      <p>Tabel pada gambar punya ${n0(C.rows)} baris dengan ${C.cols} kolom, masing-masing ${C.bytes} byte: ${C.mb(C.table)} MB. Untuk menghitung <code>AVG(price)</code>, <b>penyimpanan baris</b> harus membaca setiap baris secara penuh untuk mencapai harga di dalamnya, seluruhnya ${C.mb(C.table)} MB. <b>Penyimpanan kolom</b> hanya membaca kolom harga, ${C.mb(C.one)} MB, ${C.ratio} kali lebih sedikit, dan nilai-nilai bertipe sama yang berdampingan juga mudah dikompresi.</p>
      <p>Harganya berlaku sebaliknya: menulis atau membaca satu rekaman utuh menyentuh berkas setiap kolom. Jadi penyimpanan baris cocok untuk transaksi (memasukkan pesanan, membaca pelanggan) dan penyimpanan kolom cocok untuk analisis (menjumlahkan satu medan pada jutaan baris).</p>
      <p>Penyimpanan wide-column dibuat untuk scale out ke banyak server dan menerima laju penulisan yang sangat tinggi: pembacaan sensor, log peristiwa, pengiriman pesan.</p>`,
    cam: { target: [ST.column, 0.4, 0], az: -8, el: 6, dist: 25 }, lit: 'cread', look: {}, scene: 'column',
    fig: "Baris dibaca, atau satu kolom",
  },
  {
    kicker: "A3.4 · IB Computer Science HL", title: "Basis data spasial, in-memory, dan cloud", sub: "di mana dan bagaimana data berada",
    body: `
      <p class="lede">Sebagian basis data lebih ditentukan oleh tujuan pembuatannya daripada oleh model datanya.</p>
      <p><b>Basis data spasial</b> (seperti PostGIS) menyimpan titik, garis, dan area, dan menjawab pertanyaan tentang tempat: “apa yang berada dalam ${P.r} km dari saya?”, “zona pengantaran mana yang memuat alamat ini?”. <b>Indeks spasial</b> menghindari pengukuran jarak ke semuanya. Pada gambar, indeks kisi membagi peta menjadi ${P.grid * P.grid} sel; hanya ${P.cells.length} sel yang beririsan dengan lingkaran pencarian yang dapat memuat jawaban, sehingga ${P.checked} dari ${P.n} tempat diperiksa dan ${P.hits} ditemukan. (Sistem nyata memakai struktur yang lebih halus seperti R-tree.)</p>
      <p><b>Basis data dalam memori</b> (in-memory, seperti Redis) menyimpan datanya di RAM, bukan di disk. Membaca memori utama kira-kira seribu kali lebih cepat daripada membaca bahkan SSD, sehingga cocok untuk cache, papan peringkat, dan penawaran waktu nyata. RAM bersifat volatil dan mahal, sehingga sistem ini juga menulis log atau snapshot ke disk agar bertahan saat listrik padam.</p>
      <p><b>Basis data cloud</b> dijalankan oleh penyedia dan disewa sebagai layanan: tanpa perangkat keras untuk dibeli, kapasitas yang tumbuh sesuai permintaan, pencadangan dan replikasi diurus untukmu. Sebagai gantinya: biaya berkelanjutan, ketergantungan pada penyedia dan jaringan, serta data yang disimpan di bawah kendali organisasi lain, mungkin dalam yurisdiksi negara lain.</p>`,
    cam: { target: [ST.spatial + 0.6, 0.2, 0], az: -8, el: 6, dist: 27 }, lit: 'spindex', look: {}, scene: 'spatial',
    fig: "Pencarian radius pada indeks grid",
  },
  {
    kicker: "A3.4 · IB Computer Science HL", title: "Gudang data", sub: "riwayat, dikumpulkan untuk dianalisis",
    body: `
      <p class="lede">Basis data yang menjalankan sebuah bisnis sehari-hari adalah basis data <b>operasional</b>, dibuat untuk <b>pemrosesan transaksi daring</b> (online transaction processing, OLTP): banyak pembacaan dan penulisan kecil atas data terkini. <b>Gudang data</b> (data warehouse) adalah penyimpanan terpisah yang dibuat untuk analisis: sedikit pengguna, kueri raksasa yang hanya membaca atas riwayat bertahun-tahun.</p>
      <table class="data"><tr><th></th><th>basis data operasional</th><th>gudang data</th></tr>
        <tr><td>tujuan</td><td>menjalankan bisnis saat ini</td><td>menganalisisnya dari waktu ke waktu</td></tr>
        <tr><td>data</td><td>terkini, diperbarui di tempat</td><td>historis, ditambahkan</td></tr>
        <tr><td>kueri</td><td>banyak, kecil, baca dan tulis</td><td>sedikit, besar, hanya baca</td></tr>
        <tr><td>rancangan</td><td>ternormalisasi</td><td>sering didenormalisasi agar cepat dibaca</td></tr></table>
      <p>Data gudang bersifat <b>berorientasi subjek</b> (disusun di sekitar penjualan, pelanggan, produk), <b>terintegrasi</b> (dari banyak sumber ke satu format yang konsisten), <b>bervariasi menurut waktu</b> (setiap rekaman terikat pada tanggal, sehingga tren dapat ditelusuri) dan <b>tidak mudah berubah</b> (dimuat, lalu tidak diubah).</p>
      <p>Pada gambar, tiga sistem memuat data setiap malam: ${W.src.map(([n, r]) => `${n.toLowerCase()} ${n0(r)}`).join(', ')} baris, ${n0(W.night)} per malam. Setelah ${W.nights} malam gudang memuat ${n0(W.total)} baris, dan sistem operasional tidak pernah diperlambat oleh kueri seorang analis.</p>`,
    cam: { target: [ST.warehouse - 0.8, -0.2, 0], az: -8, el: 6, dist: 32 }, lit: 'whstore', look: {}, scene: 'warehouse',
    fig: "Pemuatan malam hari ke gudang data",
  },
  {
    kicker: "A3.4 · IB Computer Science HL", title: "Ekstrak, transformasi, muat", sub: "memasukkan data ke gudang data",
    body: `
      <p class="lede"><b>ETL</b> adalah cara data sampai ke gudang data. <b>Extract</b> (ekstraksi) menyalin rekaman dari sistem sumber; <b>transform</b> (transformasi) membersihkannya dan mengubahnya ke satu format gudang; <b>load</b> (pemuatan) menuliskannya ke dalam gudang.</p>
      <p>${T.src.length} rekaman pada gambar berasal dari tiga sistem yang tidak seragam:</p>
      <table class="data"><tr><th>sumber</th><th>tanggal</th><th>jumlah</th><th>pelanggan</th></tr>${T.src.map(r => `<tr><td>${r.from}</td><td>${r.date}</td><td>${r.amount || '(blank)'}</td><td>${r.email}</td></tr>`).join('')}</table>
      <p>Aturan transformasinya: toko di Uni Eropa menulis hari/bulan, toko di AS bulan/hari, sehingga keduanya menjadi tanggal ISO (<code>${T.out[0].date}</code>); euro menjadi dolar pada kurs hipotetis $${T.rate} per euro (€20.00 → $${f2(T.out[0].usd)}); email diubah menjadi huruf kecil agar “ANA@…” dan “ana@…” menjadi satu pelanggan; rekaman tanpa jumlah ditolak untuk diperiksa, bukan ditebak.</p>
      <p>${T.loaded.length} rekaman dimuat, $${f2(T.total)} seluruhnya, dari ${T.customers} pelanggan; ${T.rejected} ditolak. Tanpa transformasi, gudang akan menghitung ${new Set(T.src.map(r => r.email)).size} pelanggan dan membaca 11/03 dan 03/11 sebagai hari yang berbeda.</p>
      <p>Sebagian sistem memuat dulu lalu mentransformasi di dalam gudang (ELT). Bagaimanapun, langkah transformasi adalah tempat mutu data dimenangkan atau hilang.</p>`,
    cam: { target: [ST.etl + 1.0, 0.3, 0], az: -8, el: 6, dist: 35 }, lit: 'etlrows', look: {}, scene: 'etl',
    fig: "Rekaman dibersihkan saat masuk",
  },
  {
    kicker: "A3.4 · IB Computer Science HL", title: "OLAP", sub: "mengiris dan merangkum kubus data",
    body: `
      <p class="lede"><b>Pemrosesan analitik daring</b> (online analytical processing, OLAP) memungkinkan analis menjelajahi data gudang sepanjang beberapa <b>dimensi</b> sekaligus. Datanya digambarkan sebagai sebuah <b>kubus</b>: di sini penjualan menurut produk (${Cu.prod.join(', ')}), wilayah (${Cu.reg.join(', ')}), dan kuartal: ${Cu.cells} sel, ${Cu.total} unit seluruhnya.</p>
      <ul><li><b>Slice</b> (irisan): tetapkan satu dimensi. Q2 saja adalah tabel ${Cu.prod.length} × ${Cu.reg.length}, ${Cu.sliceTotal} unit:</li></ul>
      <table class="data"><tr><th>Q2</th>${Cu.reg.map(r => `<th>${r}</th>`).join('')}</tr>${Cu.prod.map((p, i) => `<tr><td>${p}</td>${Cu.sliceT[i].map(v => `<td>${v}</td>`).join('')}</tr>`).join('')}</table>
      <ul><li><b>Dice</b>: pilih sub-kubus, misalnya pena dan blok catatan di Utara pada Q1–Q2.</li>
        <li><b>Roll up</b>: meringkas sebuah dimensi hingga hilang. Menjumlahkan wilayah dan kuartal memberi total setahun setiap produk: ${Cu.prod.map((p, i) => `${p} ${Cu.byProdYear[i]}`).join(', ')}. Menjumlahkan sampai tingkat kuartal: ${Cu.qtr.map((q, i) => `${q} ${Cu.byQtr[i]}`).join(', ')}.</li>
        <li><b>Drill down</b>: kebalikannya, dari tahun ke kuartal, atau dari kuartal ke bulan.</li>
        <li><b>Pivot</b>: menukar dimensi mana yang menjadi baris dan kolom.</li></ul>
      <p>OLAP menjawab pertanyaan yang sudah diketahui orang untuk diajukan. Penambangan data, berikutnya, mencari pola yang tidak ditanyakan siapa pun.</p>`,
    cam: { target: [ST.olap + 1.0, 0.4, 0], az: -26, el: 16, dist: 26 }, lit: 'cubeop', look: {}, scene: 'olap',
    fig: "Kubus penjualan, diiris dan dirangkum",
  },
  {
    kicker: "A3.4 · IB Computer Science HL", title: "Penambangan data", sub: "menemukan pola yang tidak ditanyakan siapa pun",
    body: `
      <p class="lede"><b>Penambangan data</b> (data mining) mencari pola yang berguna dalam himpunan data besar secara otomatis. Tugas utamanya:</p>
      <ul><li><b>Klasifikasi</b>: menempatkan rekaman ke dalam kategori yang diketahui (penipuan atau bukan), dipelajari dari contoh masa lalu.</li>
        <li><b>Klasterisasi</b>: mengelompokkan rekaman yang mirip tanpa kategori yang diberikan (segmen pelanggan).</li>
        <li><b>Aturan asosiasi</b>: barang atau peristiwa yang terjadi bersamaan.</li>
        <li><b>Deteksi anomali</b>: rekaman yang tidak seperti yang lain (transaksi kartu yang janggal).</li>
        <li><b>Regresi dan peramalan</b>: memprediksi sebuah bilangan, seperti penjualan bulan depan.</li></ul>
      <p>Gambar ini menambang ${Mi.n} keranjang untuk aturan <b>${Mi.a} → ${Mi.b}</b>. Dua ukuran menilainya:</p>
      <p><b>Support</b> = keranjang yang memuat keduanya ÷ semua keranjang = ${Mi.both} ÷ ${Mi.n} = ${Mi.support}: seberapa umum polanya.<br><b>Confidence</b> = keranjang yang memuat keduanya ÷ keranjang yang memuat ${Mi.a} = ${Mi.both} ÷ ${Mi.nA} = ${Mi.conf}: seberapa sering aturan itu berlaku ketika dapat diterapkan.</p>
      <p>Mentega memang ada di ${Mi.nB} dari ${Mi.n} keranjang, yaitu ${Mi.nB / Mi.n}, sehingga aturan itu menaikkan peluangnya dari ${Mi.nB / Mi.n} menjadi ${Mi.conf} (<b>lift</b> sebesar ${Mi.lift}). Sebuah toko mungkin menata keduanya berdekatan atau menawarkan yang satu bersama yang lain. Pola hasil penambangan adalah korelasi, bukan sebab, dan menambang data pribadi menimbulkan pertanyaan privasi pada A4.4.</p>`,
    cam: { target: [ST.mining + 0.4, 0.0, 0], az: -8, el: 6, dist: 28 }, lit: 'rule', look: {}, scene: 'mining',
    fig: "Aturan asosiasi dalam keranjang belanja",
  },
  {
    kicker: "A3.4 · IB Computer Science HL", title: "Basis data terdistribusi", sub: "satu basis data di banyak mesin",
    body: `
      <p class="lede"><b>Basis data terdistribusi</b> menyimpan satu basis data logis di beberapa server, sering di beberapa tempat, dan menampilkannya kepada pengguna sebagai satu basis data.</p>
      <p><b>Partisi</b> (sharding) membagi data: di sini kunci baris mod ${Sh.nodes} memilih server, sehingga masing-masing dari ${Sh.nodes} server menyimpan ${Sh.per} dari ${Sh.rows} baris dan menangani sepertiga pekerjaan. <b>Replikasi</b> menyimpan salinan: setiap shard juga disalin ke server berikutnya, sehingga setiap baris ada di ${Sh.rf} server dan setiap server menyimpan ${Sh.held} baris. Ketika server 2 gagal, setiap baris masih ada di server yang menyala.</p>
      <p>Manfaat: kapasitas dan kecepatan tumbuh dengan menambah server; tidak ada satu titik kegagalan tunggal; data dapat berada dekat penggunanya (latensi lebih rendah) atau di negara yang diwajibkan. Biaya: lebih rumit dirancang dan dijalankan; kueri dan transaksi yang melintasi server lebih lambat; dan menjaga replika tetap selaras adalah masalah sulit pada halaman berikutnya.</p>
      <p>Gagasan yang sama menjalankan basis data relasional di beberapa server; kebanyakan sistem NoSQL dirancang di sekitarnya sejak awal.</p>`,
    cam: { target: [ST.shard, 0.2, 0], az: -8, el: 6, dist: 33 }, lit: 'replicas', look: {}, scene: 'shard',
    fig: "Baris di-shard dan direplikasi",
  },
  {
    kicker: "A3.4 · IB Computer Science HL", title: "Konsistensi atau ketersediaan?", sub: "pertukaran CAP",
    body: `
      <p class="lede">Replika menyalin setiap penulisan satu sama lain melalui jaringan. Jika jaringan <b>terpartisi</b>, sehingga replika tidak dapat saling menjangkau, penulisan yang tiba di satu replika tidak dapat sampai ke yang lain, dan sistem harus memilih.</p>
      <p>Kedua replika pada gambar sama-sama menyimpan x = ${Cp.x0}. Tautan putus, dan sebuah klien menulis x = ${Cp.x1} ke A.</p>
      <ul><li><b>Konsistensi lebih dulu (CP)</b>: A menolak penulisan (atau B menolak pembacaan) sampai tautan kembali. Setiap jawaban yang diberikan mutakhir, tetapi sebagian permintaan tidak mendapat jawaban.</li>
        <li><b>Ketersediaan lebih dulu (AP)</b>: A menerima penulisan, dan B terus menjawab pembacaan dengan x = ${Cp.x0}, yang sekarang basi. Ketika tautan kembali, B menyusul: <b>konsistensi akhir</b> (eventual consistency).</li></ul>
      <p><b>Teorema CAP</b> menyatakan ini secara tepat: ketika partisi jaringan terjadi, sistem terdistribusi tidak dapat menjamin sekaligus konsistensi (setiap pembacaan melihat penulisan terbaru) dan ketersediaan (setiap permintaan mendapat respons). Partisi tidak dapat disingkirkan dalam jaringan nyata, sehingga pilihannya adalah apa yang dilepaskan <i>selama</i> partisi; ketika jaringan sehat, sistem dapat menyediakan keduanya.</p>
      <p>Saldo bank sebaiknya CP: lebih baik menolak daripada membiarkan uang dibelanjakan dua kali. Jumlah suka di media sosial boleh AP: basi sebentar tidak berbahaya. Banyak sistem NoSQL memilih ketersediaan dan menawarkan <b>BASE</b> (basically available, soft state, eventually consistent) sebagai pengganti ACID.</p>`,
    cam: { target: [ST.cap, 0.6, 0], az: -8, el: 6, dist: 28 }, lit: 'link', look: {}, scene: 'cap',
    fig: "Satu partisi, dua pilihan",
  },
];

export const PLATES = {
  t0: { text: "Penyimpanan kunci–nilai: sebuah nilai yang ditemukan lewat kuncinya, tidak lebih.", facts: () => [['lookup', "hanya menurut kunci"]] },
  t1: { text: "Penyimpanan dokumen: rekaman yang menjelaskan dirinya sendiri dan dapat memuat daftar dan sub-dokumen secara bersarang.", facts: () => [['schema', 'flexible']] },
  t2: { text: "Penyimpanan keluarga kolom: kolom dikelompokkan dan disimpan bersama; baris boleh berbeda kolomnya.", facts: () => [['strength', "tabel besar yang jarang terisi"]] },
  t3: { text: "Penyimpanan graf: simpul dan sisi di antaranya.", facts: () => [['strength', "menelusuri relasi"]] },
  scaleup: { text: "Penskalaan vertikal: server yang lebih kuat. Sederhana, tetapi punya batas atas.", facts: s => { const k = M.scaleAt(M.U(s, 'scale')).k; return [['demand', n0(S.demand[k])], ['served', n0(S.up[k])], ["berbalik", n0(S.dropped[k])]]; } },
  scaleout: { text: "Penskalaan horizontal: lebih banyak server biasa yang berbagi beban.", facts: s => { const k = M.scaleAt(M.U(s, 'scale')).k; return [['demand', n0(S.demand[k])], ['servers', S.out[k]], ['capacity', n0(S.out[k] * S.node)]]; } },
  docs: { text: "Sebuah koleksi dokumen. Setiap dokumen membawa nama medannya sendiri, sehingga dokumen dapat berbeda.", facts: () => D.map((d, i) => [d._id, `${D.fields[i]} fields`]) },
  nested: { text: "Pesanan Ana ada di dalam dokumennya: satu pembacaan mengembalikan pelanggan beserta setiap pesanannya.", facts: () => D[0].orders.map(o => [o.id, `$${o.total.toFixed(2)}`]) },
  buckets: { text: "Slot penyimpanan. Hash sebuah kunci menentukan bucket-nya, sehingga pencarian langsung menuju ke sana.", facts: () => Array.from({ length: K.buckets }, (_, b) => [`bucket ${b}`, K.keys.filter((_, i) => K.b[i] === b).join(', ') || 'empty']) },
  hashfn: { text: "Hash mengubah kunci menjadi bilangan; mod jumlah bucket, menjadi sebuah lokasi.", facts: s => { const i = Math.min(K.keys.length - 1, Math.floor(M.kvAt(M.U(s, 'kv')).k)); return [['key', K.keys[i]], ['hash', K.h[i]], ['bucket', K.b[i]]]; } },
  kvpairs: { text: "Setiap kunci disimpan bersama nilainya. Nilainya buram: penyimpanan tidak dapat mencari di dalamnya.", facts: () => K.keys.slice(0, 3).map((k, i) => [k, K.vals[i]]) },
  gnodes: { text: "Orang sebagai simpul. Merah: satu lompatan dari Ana; biru: dua lompatan.", facts: () => [["1 lompatan", G.h1.join(', ')], ["2 lompatan", G.h2.join(', ')]] },
  gedges: { text: "Setiap sisi disimpan sebagai tautan langsung, sehingga mengikutinya tidak butuh pencarian atau join.", facts: () => [['edges', G.edges.length]] },
  cgrid: { text: "Sebagian tabel. Setiap blok adalah satu nilai.", facts: () => [['rows', n0(C.rows)], ['columns', C.cols], ['size', `${C.mb(C.table)} MB`]] },
  cread: { text: "Apa yang dibaca kueri dari disk untuk menghitung AVG(price).", facts: s => { const h = M.colAt(M.U(s, 'column')).h; return [['layout', h ? "menurut kolom" : "menurut baris"], ['read', `${h ? C.mb(C.one) : C.mb(C.table)} MB`]]; } },
  sppoints: { text: "Tempat disimpan bersama koordinatnya.", facts: () => [['places', P.n]] },
  spindex: { text: "Indeks kisi: peta dalam sel-sel. Hanya sel yang disentuh lingkaran yang dicari.", facts: () => [['cells', P.grid * P.grid], ['searched', P.cells.length], ["tempat diperiksa", `${P.checked} of ${P.n}`]] },
  spring: { text: "Kuerinya: setiap tempat dalam radius pengguna.", facts: () => [['radius', `${P.r} km`], ['found', P.hits]] },
  whsrc: { text: "Sistem operasional: menjalankan bisnis dan hanya menyimpan data terkini.", facts: () => W.src.map(([n, r]) => [n, `${n0(r)} rows/day`]) },
  whstore: { text: "Gudang data: data setiap malam ditambahkan sebagai lapisan bertanggal, tidak pernah diedit.", facts: s => { const a = M.whAt(M.U(s, 'warehouse')), n = Math.min(5, a.night + (a.w > 0.6 ? 1 : 0)); return [["malam dimuat", n], ['rows', n0(n * W.night)]]; } },
  etlstage: { text: "Extract menyalin dari sumber; transform membersihkan dan mengubah; load menuliskan ke gudang.", facts: () => [['sources', 3]] },
  etlrows: { text: "Rekaman, sebelum dan sesudah transformasi.", facts: () => [['loaded', T.loaded.length], ['rejected', T.rejected], ['total', `$${f2(T.total)}`]] },
  cube: { text: "Penjualan sebagai kubus: setiap balok kecil adalah satu produk, wilayah, dan kuartal.", facts: () => [['cells', Cu.cells], ["total unit", Cu.total]] },
  cubeop: { text: "Slice menetapkan satu dimensi; roll-up menjumlahkan sebuah dimensi hingga hilang.", facts: s => { const k = M.olapAt(M.U(s, 'olap')).k; return k === 1 ? [['slice', 'Q2'], ['total', Cu.sliceTotal]] : Cu.prod.map((p, i) => [p, Cu.byProdYear[i]]); } },
  baskets: { text: "Keranjang belanja: transaksi yang ditambang.", facts: () => [['baskets', Mi.n]] },
  rule: { text: `Jika sebuah keranjang berisi ${Mi.a}, biasanya ia juga berisi ${Mi.b}.`, facts: () => [['support', Mi.support], ['confidence', Mi.conf], ['lift', Mi.lift]] },
  nodes: { text: "Server yang bersama-sama menyimpan satu basis data.", facts: () => [['servers', Sh.nodes], ["baris masing-masing", Sh.held]] },
  rows: { text: `Salinan primer: kunci baris mod ${Sh.nodes} memilih server.`, facts: () => [0, 1, 2].map(n => [`server ${n + 1}`, Sh.home.map((h, i) => h === n ? i + 1 : 0).filter(Boolean).join(', ')]) },
  replicas: { text: "Salinan di server berikutnya, sehingga satu kegagalan tidak menghilangkan apa pun.", facts: () => [["salinan per baris", Sh.rf]] },
  replicaA: { text: "Replika yang menerima penulisan.", facts: s => [['x', M.capAt(M.U(s, 'cap')).a]] },
  replicaB: { text: "Replika yang melayani pembacaan.", facts: s => [['x', M.capAt(M.U(s, 'cap')).b]] },
  link: { text: "Replika menyalin setiap penulisan satu sama lain melalui tautan ini. Partisi memutusnya.", facts: s => [['link', M.capAt(M.U(s, 'cap')).cut > 0.5 ? 'cut' : 'up'], ['choice', M.capAt(M.U(s, 'cap')).h ? 'availability' : 'consistency']] },
  write: { text: `Sebuah klien menetapkan x = ${Cp.x1} pada replika A; klien lain membaca x di B.`, facts: () => [['write', `x = ${Cp.x1}`]] },
};
