// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js; the economies, baskets and people are hypothetical (the text says
// so). Real-world facts were checked against BEA, BLS and NBER (sources in the chapter's report).
import * as M from './model.js';
import { ST } from './world.js';

const pc = (x, n = 1) => `${(100 * x).toFixed(n)}%`;
const $n = v => Math.round(v).toLocaleString('en-US');
const d1 = v => v.toFixed(1);
const sgn = (v, n = 0) => (v < -1e-9 ? '−' : '') + Math.abs(v).toFixed(n);
const E = M.EX, P = M.PEOPLE, B4 = M.BEFORE, A4 = M.AFTER, L = M.LOAN;
const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const basketTable = tbl(['item', "tahun 1", "tahun 2", "tahun 3"], [...M.BASKET.map(b => [b[0], ...b[1].map(v => `$${$n(v)}`)]), ["<b>biaya</b>", ...M.COST.map(v => `<b>$${$n(v)}</b>`)], ['CPI', ...M.CPI.map(v => v.toFixed(0))]]);
const gdpTable = tbl(['year', "PDB nominal", 'deflator', "PDB riil"], M.YEARS.map((y, i) => [y, d1(M.NOM[i]), M.DEFL[i], M.REAL[i]]));
const G4 = M.growth(M.NOM, 3), R4 = M.growth(M.REAL, 3);
const PCAP = M.REAL.map((r, i) => 1000 * r / M.POPN[i]);    // real GDP per person, dollars ($ billions ÷ millions × 1000)
const gapAtTrough = M.gapPct(M.TROUGH.t), uAtTrough = M.ucyc(M.TROUGH.t), gapAtPeak = M.gapPct(M.PEAK.t), uAtPeak = M.ucyc(M.PEAK.t);

export const PAGES = [
  {
    kicker: "Bab 2", title: "Indikator ekonomi dan siklus bisnis", sub: "mengukur perekonomian",
    body: `
      <p class="lede">Untuk mengarahkan perekonomian, kamu harus lebih dulu mengukurnya: berapa banyak yang dihasilkan, berapa banyak orang yang ingin bekerja tetapi tidak menemukan pekerjaan, dan seberapa cepat harga naik.</p>
      <p>Gambar ini adalah <b>aliran melingkar</b>. Rumah tangga memiliki faktor produksi dan menjual jasanya kepada perusahaan; perusahaan memakainya untuk membuat barang dan jasa lalu menjualnya kembali kepada rumah tangga. Uang (merah) berputar ke satu arah; barang, jasa, dan faktor produksi (biru) berputar ke arah sebaliknya.</p>
      <p>Setiap dolar yang dibelanjakan untuk barang akhir menjadi pendapatan penjualan suatu perusahaan, dan setiap dolar pendapatan itu dibayarkan sebagai pendapatan seseorang: upah, sewa, bunga, atau laba. Jadi total pengeluaran, total pendapatan, dan nilai total output adalah tiga cara memandang satu angka, yaitu <b>produk domestik bruto</b>.</p>
      <p>Bab ini mengukur output (<b>PDB</b>, nominal dan riil), pasar tenaga kerja (<b>tingkat pengangguran</b>), dan harga (<b>indeks harga konsumen</b> dan inflasi), lalu mengikuti ketiganya sepanjang <b>siklus bisnis</b>. Pada ujian AP, unit ini mencakup 12–17% soal pilihan ganda.</p>
    `,
    cam: { target: [ST.flow, 0, -1.2], az: -10, el: 48, dist: 46 }, lit: 'money', look: {}, scene: 'flow',
    fig: "Arus melingkar",
  },
  {
    kicker: '2.1', title: "Arus melingkar", sub: "rumah tangga, perusahaan, pemerintah, dan luar negeri",
    body: `
      <p class="lede">Model aliran melingkar menunjukkan siapa membayar siapa dalam suatu perekonomian, dan sebagai imbalan apa.</p>
      <p>Ada dua pasar. Di <b>pasar produk</b>, rumah tangga membeli barang dan jasa dari perusahaan. Di <b>pasar faktor</b> (pasar sumber daya), perusahaan membeli jasa tenaga kerja, tanah, modal, dan kewirausahaan dari rumah tangga dengan membayar upah, sewa, bunga, dan laba. Uang mengalir berlawanan arah dengan barang dan faktor produksi yang dibayarnya.</p>
      <p><b>Pemerintah</b> masuk ke dalam lingkaran ini: ia memungut <b>pajak</b>, membeli barang dan jasa (<i>G</i>) di pasar produk, dan membayar <b>pembayaran transfer</b> seperti jaminan sosial dan tunjangan pengangguran kepada rumah tangga. Transfer adalah pendapatan bagi rumah tangga, tetapi tidak membeli output, sehingga bukan bagian dari <i>G</i> maupun PDB.</p>
      <p><b>Luar negeri</b> membeli <b>ekspor</b> (<i>X</i>) kita dan menjual <b>impor</b> (<i>M</i>) kepada kita. Pengeluaran orang asing untuk barang buatan dalam negeri adalah injeksi ke dalam aliran; pengeluaran kita untuk barang buatan luar negeri bocor keluar darinya. Tabungan (melalui sektor keuangan) juga merupakan kebocoran; pengeluaran investasi adalah injeksi.</p>
      <p>Dalam perekonomian hipotetis, rumah tangga membelanjakan $${E.C} miliar, perusahaan berinvestasi $${E.I} miliar, pemerintah membeli $${E.G} miliar, orang asing membeli ekspor senilai $${E.X} miliar, dan perekonomian mengimpor $${E.M} miliar. PDB-nya adalah ${E.C} + ${E.I} + ${E.G} + (${E.X} − ${E.M}) = $${M.GDP} miliar.</p>
    `,
    cam: { target: [ST.flow, 0, -2.4], az: -8, el: 54, dist: 52 }, lit: 'gov', look: { sectors: 1 }, scene: 'flow',
    fig: "Pemerintah dan luar negeri ikut bergabung",
  },
  {
    kicker: '2.1', title: "PDB, dihitung dengan tiga cara", sub: "pengeluaran, pendapatan, dan nilai tambah",
    body: `
      <p class="lede"><b>Produk domestik bruto</b> adalah nilai pasar dari semua barang dan jasa <b>akhir</b> yang diproduksi di dalam suatu negara pada periode tertentu.</p>
      <p><b>Akhir</b> berarti dibeli oleh pengguna terakhir. Seorang petani menjual gandum seharga $${M.CHAIN[0][2]}, seorang penggiling mengubahnya menjadi tepung dan menjualnya seharga $${M.CHAIN[1][2]}, dan seorang pembuat roti mengubahnya menjadi roti yang dijual seharga $${M.CHAIN[2][2]}. Menjumlahkan ketiga penjualan itu ($${M.ALL_SALES}) berarti menghitung gandum tiga kali. Gandum dan tepung adalah <b>barang antara</b>, yang habis dipakai untuk membuat roti.</p>
      <p>Hitung hanya <b>nilai tambah</b> setiap perusahaan, yaitu penjualannya dikurangi apa yang dibeli dari perusahaan lain: ${M.VA.join(' + ')} = $${M.CHAIN[2][2]}, persis sama dengan harga barang akhir. Itulah pendekatan <b>nilai tambah</b> (produksi).</p>
      <p><b>Pendekatan pengeluaran</b> menjumlahkan pengeluaran untuk barang dan jasa akhir: <b>PDB = <i>C</i> + <i>I</i> + <i>G</i> + <i>X<sub>n</sub></i></b>, yaitu konsumsi ditambah investasi swasta bruto (modal baru, rumah baru, dan tambahan persediaan) ditambah pembelian pemerintah ditambah ekspor neto (ekspor − impor).</p>
      <p><b>Pendekatan pendapatan</b> menjumlahkan apa yang dibayarkan oleh pengeluaran itu: upah, sewa, bunga, dan laba, ditambah depresiasi dan pajak atas produksi. Untuk perekonomian hipotetis tadi, keduanya menghasilkan $${M.GDP} miliar. Di Amerika Serikat, Bureau of Economic Analysis (BEA) memperkirakan PDB setiap kuartal.</p>
    `,
    cam: { target: [ST.three - 0.6, 0.4, 0], az: -4, el: 6, dist: 55 }, lit: 'vastack', look: {}, scene: 'three',
    fig: "Nilai tambah, pengeluaran, dan pendapatan",
  },
  {
    kicker: '2.2', title: "Yang tidak dihitung dalam PDB", sub: "dan yang tidak dapat ditunjukkannya",
    body: `
      <p class="lede">PDB hanya menghitung barang dan jasa baru dan akhir yang dijual di pasar. Banyak transaksi tidak memenuhi salah satu syarat itu.</p>
      <ul>
        <li><b>Barang antara</b>: sudah termasuk dalam harga barang akhir.</li>
        <li><b>Barang bekas</b>: dihitung pada tahun pembuatannya. (Jasa penyalur dalam menjual kembali barang itu baru, dan dihitung.)</li>
        <li><b>Transaksi keuangan</b>: membeli saham atau obligasi hanya menukar satu aset dengan aset lain; tidak ada yang diproduksi. (Biaya pialang dihitung.)</li>
        <li><b>Pembayaran transfer</b>: jaminan sosial, tunjangan pengangguran, bantuan sosial. Pendapatan berpindah; tidak ada yang dibeli.</li>
        <li><b>Produksi nonpasar</b>: memasak, bersih-bersih, dan mengasuh anak di rumah tanpa dibayar.</li>
        <li><b>Ekonomi bawah tanah</b>: pekerjaan yang tidak dilaporkan dan ilegal adalah output nyata yang tidak tercatat dalam PDB.</li>
        <li><b>Impor</b>: ikut tercatat dalam <i>C</i>, <i>I</i>, atau <i>G</i> saat dibeli, lalu dikurangkan lagi dalam <i>M</i>, sehingga output asing tidak pernah dihitung dalam PDB kita.</li>
      </ul>
      <p>PDB mengukur output, bukan kesejahteraan. PDB mengabaikan waktu luang, kualitas lingkungan, dan cara output dibagi. Jumlah penduduk yang lebih besar juga menaikkan PDB, sehingga untuk membandingkan standar hidup para ekonom memakai <b>PDB riil per kapita</b>: PDB riil dibagi jumlah penduduk.</p>
    `,
    cam: { target: [ST.limits - 2.4, -1.0, 0], az: -8, el: 10, dist: 44 }, lit: 'bin', look: {}, scene: 'limits',
    fig: "Dihitung, atau tidak",
  },
  {
    kicker: '2.3', title: "Siapa yang dihitung sebagai penganggur", sub: "angkatan kerja dan tingkat pengangguran",
    body: `
      <p class="lede">Kamu <b>menganggur</b> hanya jika tidak punya pekerjaan, siap bekerja, dan aktif mencari kerja dalam empat minggu terakhir (atau sedang dirumahkan sementara, menunggu dipanggil kembali).</p>
      <p>Biro Statistik Tenaga Kerja (BLS) mengetahuinya setiap bulan dari Current Population Survey terhadap sekitar 60,000 rumah tangga. Survei ini bermula dari penduduk sipil nonkelembagaan berusia 16 tahun ke atas (tidak termasuk anggota militer, penghuni penjara, dan panti jompo) dan menggolongkan setiap orang dewasa ke dalam satu dari tiga kelompok:</p>
      <ul><li><b>bekerja</b>: melakukan pekerjaan apa pun untuk upah pada minggu survei (bahkan satu jam, sehingga pekerja paruh waktu dihitung), atau punya pekerjaan dan sedang absen sementara;</li>
      <li><b>menganggur</b>: seperti di atas;</li><li><b>bukan angkatan kerja</b>: semua orang lainnya, seperti pelajar penuh waktu, pensiunan, dan orang yang merawat keluarga di rumah.</li></ul>
      <p><b>Angkatan kerja</b> adalah jumlah orang yang bekerja ditambah yang menganggur. Di sebuah negara hipotetis dengan ${P.pop * P.per} juta orang dewasa (setiap angka adalah ${P.per} juta), ${P.emp * P.per} juta orang bekerja dan ${P.unemp * P.per} juta menganggur:</p>
      <p>tingkat pengangguran = penganggur ÷ angkatan kerja = ${P.unemp} ÷ ${B4.lf} = <b>${pc(B4.rate)}</b>; tingkat partisipasi angkatan kerja = angkatan kerja ÷ penduduk dewasa = ${pc(B4.lfpr, 0)}.</p>
      <p>Kemudian ${P.gaveUp * P.per} juta penganggur berhenti mencari kerja karena yakin tidak ada pekerjaan. Para <b>pekerja putus asa</b> ini keluar dari angkatan kerja, sehingga tingkat pengangguran <i>turun</i>, menjadi ${P.unemp - P.gaveUp} ÷ ${A4.lf} = ${pc(A4.rate)}, padahal tidak ada yang mendapat pekerjaan. Tingkat resmi (U-3 dari BLS) juga menghitung pekerja paruh waktu yang <b>setengah menganggur</b> dan menginginkan kerja penuh waktu sebagai orang yang bekerja; U-6 yang lebih luas menambahkan mereka kembali, bersama pekerja putus asa dan pekerja lain yang terikat secara marginal.</p>`,
    cam: { target: [ST.labor, 0, -0.6], az: -4, el: 42, dist: 46 }, lit: 'unemployed', look: {}, scene: 'labor',
    fig: "Menggolongkan orang dewasa",
  },
  {
    kicker: '2.3', title: "Jenis-jenis pengangguran", sub: "friksional, struktural, siklikal, dan tingkat alamiah",
    body: `
      <p class="lede">Selalu ada sebagian pengangguran, bahkan dalam perekonomian yang sehat; sisanya muncul dan hilang bersama siklus bisnis.</p>
      <p><b>Pengangguran friksional</b>: orang yang sedang berpindah pekerjaan atau baru memasuki angkatan kerja, yang mencari pekerjaan yang cocok. Contohnya lulusan yang mencari pekerjaan pertama, atau pekerja yang berhenti untuk mencari pekerjaan yang lebih baik.</p>
      <p><b>Pengangguran struktural</b>: ketidakcocokan antara keterampilan atau lokasi pekerja dan lowongan yang tersedia, sering terjadi setelah teknologi atau perdagangan mengubah suatu industri. Pengangguran ini berlangsung lebih lama, dan obatnya adalah pelatihan ulang atau pindah tempat.</p>
      <p><b>Pengangguran siklis</b>: disebabkan oleh turunnya total pengeluaran saat resesi. Ketika output turun, perusahaan membutuhkan lebih sedikit pekerja.</p>
      <p><b>Tingkat pengangguran alamiah</b> adalah pengangguran friksional ditambah struktural: tingkat saat pengangguran siklis sama dengan nol. Perekonomian saat itu berada pada <b>kesempatan kerja penuh</b>, menghasilkan output potensialnya, meskipun tingkat pengangguran tidak nol. Dalam perekonomian hipotetis pada gambar, tingkat alamiahnya adalah ${M.KIND.fric}% + ${M.KIND.struct}% = ${M.NATURAL.toFixed(1)}%.</p>
      <p>Saat resesi, tingkat pengangguran aktual naik di atas tingkat alamiah (pengangguran siklis positif). Saat ekspansi pesat, tingkat itu turun di bawahnya: pengangguran siklis negatif, karena orang mendapat pekerjaan lebih cepat dari biasanya. Tingkat alamiah itu sendiri dapat berubah seiring waktu, bergantung pada demografi, kebijakan seperti asuransi pengangguran, dan seberapa baik pekerja dan lowongan saling cocok.</p>
    `,
    cam: { target: [ST.types - 1.0, 0.2, 0], az: -6, el: 6, dist: 46 }, lit: 'cyclical', look: {}, scene: 'types',
    fig: "Pengangguran sepanjang siklus",
  },
  {
    kicker: '2.4', title: "Indeks harga konsumen", sub: "menghitung harga paket barang yang tetap",
    body: `
      <p class="lede"><b>Indeks harga</b> mengukur biaya sebuah <b>keranjang pasar</b> tetap berisi barang dan jasa pada tahun tertentu relatif terhadap biayanya pada <b>tahun dasar</b>.</p>
      <div class="eq">indeks harga = biaya keranjang tahun ini ÷ biaya pada tahun dasar × 100</div>
      <p>Indeks tahun dasar adalah 100 menurut definisi. Keranjang bulanan sebuah rumah tangga hipotetis, dengan harga pada tiga tahun:</p>
      ${basketTable}
      <p>Indeks tahun 2 adalah ${$n(M.COST[1])} ÷ ${$n(M.COST[0])} × 100 = ${M.CPI[1].toFixed(0)}: keranjang itu ${pc(M.INFL[1], 0)} lebih mahal daripada pada tahun dasar. Indeks tahun 3 adalah ${M.CPI[2].toFixed(0)}.</p>
      <p><b>Indeks harga konsumen</b> (IHK, CPI), yang diterbitkan setiap bulan oleh BLS, memuat harga barang dan jasa yang dibeli konsumen perkotaan, kelompok yang mencakup lebih dari 90% penduduk AS. Basis acuannya adalah 1982–84 = 100, dan bobot keranjangnya berasal dari survei pengeluaran rumah tangga (diperbarui setiap tahun sejak 2023).</p>
      <p><b>Deflator PDB</b> (2.6) adalah indeks yang berbeda: indeks ini mencakup semua yang ada dalam PDB, termasuk investasi dan pembelian pemerintah, dan tidak mencakup impor.</p>
    `,
    cam: { target: [ST.cpi - 1.4, 0, 0], az: -6, el: 6, dist: 38 }, lit: 'year3', look: {}, scene: 'cpi',
    fig: "Satu paket barang, tiga tahun",
  },
  {
    kicker: '2.4', title: "Inflasi, diukur", sub: "tingkat inflasi, upah riil, dan bias IHK",
    body: `
      <p class="lede"><b>Tingkat inflasi</b> adalah perubahan persentase indeks harga dari satu periode ke periode berikutnya.</p>
      <div class="eq">tingkat inflasi = (indeks tahun ini − indeks tahun lalu) ÷ indeks tahun lalu × 100</div>
      <p>Dari tahun 2 ke tahun 3: (${M.CPI[2].toFixed(0)} − ${M.CPI[1].toFixed(0)}) ÷ ${M.CPI[1].toFixed(0)} × 100 = ${pc(M.INFL[2], 2)}. Bukan 4%: perubahan dibagi dengan indeks tahun sebelumnya, bukan tahun dasar. <b>Deflasi</b> adalah turunnya tingkat harga (inflasi negatif); <b>disinflasi</b> adalah inflasi yang melambat tetapi masih positif.</p>
      <p>Indeks harga mengubah dolar <b>nominal</b> menjadi dolar <b>riil</b> (dolar dengan daya beli tahun dasar): nilai riil = nilai nominal ÷ indeks harga × 100. Seorang pekerja yang berpenghasilan $${$n(M.WAGE.y1)} pada tahun 1 dan $${$n(M.WAGE.y3)} pada tahun 3 mendapat kenaikan ${pc(M.WAGE.y3 / M.WAGE.y1 - 1)}, tetapi dalam dolar tahun 1, gaji tahun 3 adalah ${$n(M.WAGE.y3)} ÷ ${M.CPI[2].toFixed(0)} × 100 = $${$n(M.REAL_WAGE)}: <b>upah riil</b> yang turun.</p>
      <p>IHK cenderung <b>melebih-lebihkan</b> kenaikan biaya hidup:</p>
      <ul><li><b>bias substitusi</b>: keranjang tetap mengabaikan bahwa orang membeli lebih sedikit barang yang menjadi lebih mahal;</li>
      <li><b>perubahan kualitas</b>: sebagian dari harga yang lebih tinggi mungkin membeli produk yang lebih baik;</li>
      <li><b>barang baru</b>: produk baru masuk ke keranjang hanya setelah tertunda.</li></ul>
      <p>BLS menangani masing-masing bias ini, misalnya dengan memakai, sejak 1999, rumus yang memungkinkan substitusi dalam kategori barang (misalnya antarjenis apel).</p>
    `,
    cam: { target: [ST.cpi + 0.4, 0.2, 0], az: 8, el: 8, dist: 32 }, lit: 'baseline', look: {}, scene: 'cpi',
    fig: "Tahun 2 ke tahun 3",
  },
  {
    kicker: '2.5', title: "Biaya inflasi", sub: "siapa yang untung dan siapa yang rugi",
    body: `
      <p class="lede">Inflasi yang diperkirakan orang dapat dimasukkan ke dalam kontrak; inflasi yang <b>tak terduga</b> memindahkan daya beli dari sebagian orang ke orang lain.</p>
      <p><b>Suku bunga riil</b> adalah apa yang diperoleh pinjaman dalam daya beli: <b>suku bunga riil = suku bunga nominal − inflasi</b>. Sebuah bank meminjamkan $${$n(L.amt)} dengan suku bunga nominal ${L.i}%, kedua pihak memperkirakan inflasi ${L.pe}%, sehingga suku bunga riilnya ${M.EXP_REAL}%.</p>
      <p>Jika inflasi ternyata ${L.hi}%, suku bunga riilnya ${sgn(M.realRate(L.hi))}%: $${$n(L.amt * (1 + L.i / 100))} yang dibayarkan kembali hanya membeli barang senilai $${$n(M.repaidReal(L.hi))} menurut harga hari ini. <b>Peminjam diuntungkan</b> dan <b>pemberi pinjaman dirugikan</b>. Jika inflasinya ${L.lo}%, pemberi pinjaman yang diuntungkan. Gambar memperlihatkan inflasi aktual dari ${L.lo}% sampai ${L.hi}%.</p>
      <p>Jadi inflasi tak terduga <b>merugikan</b> pemberi pinjaman, penabung, dan orang yang berpenghasilan tetap atau berupah tetap, dan <b>menguntungkan</b> peminjam serta mereka yang pendapatannya naik bersama harga. <b>Deflasi</b> tak terduga berdampak sebaliknya, yaitu menaikkan beban riil utang. Tunjangan Social Security dan beberapa obligasi diindeks pada indeks harga untuk melindungi dari hal ini.</p>
      <p>Bahkan inflasi yang diperkirakan pun ada biayanya: <b>biaya menu</b> (mengubah harga), <b>biaya sol sepatu</b> (upaya yang dikeluarkan untuk menyimpan lebih sedikit uang tunai), dan <b>biaya satuan hitung</b> (uang menjadi ukuran yang kurang andal, yang mendistorsi kontrak dan pajak).</p>
    `,
    cam: { target: [ST.costs - 1.4, 0.4, 0], az: -6, el: 6, dist: 46 }, lit: 'seesaw', look: {}, scene: 'costs',
    fig: "Sebuah pinjaman, dan inflasi",
  },
  {
    kicker: '2.6', title: "PDB riil dan nominal", sub: "menghilangkan kenaikan harga",
    body: `
      <p class="lede"><b>PDB nominal</b> menilai output menurut harga pada tahun output itu diproduksi; <b>PDB riil</b> menilainya menurut harga tahun dasar, sehingga hanya berubah ketika output berubah.</p>
      <p><b>Deflator PDB</b> adalah indeks harga yang menghubungkan keduanya:</p>
      <div class="eq">deflator PDB = PDB nominal ÷ PDB riil × 100 &emsp; sehingga &emsp; PDB riil = PDB nominal ÷ deflator × 100</div>
      <p>Sebuah perekonomian hipotetis, tahun dasar ${M.BASE + 1} (miliar $):</p>
      ${gdpTable}
      <p>Pada tahun dasar, deflatornya 100 dan nilai riil sama dengan nominal. Sebelum tahun itu, harga lebih rendah, sehingga PDB riil <i>di atas</i> nominal; sesudahnya, di bawah.</p>
      <p>Dari tahun 3 ke tahun 4, PDB nominal naik ${pc(G4)}, tetapi PDB riil <i>turun</i> ${pc(-R4)}: seluruh kenaikan berasal dari harga yang lebih tinggi. Pertumbuhan diukur dalam nilai riil: laju pertumbuhan PDB riil = (tahun ini − tahun lalu) ÷ tahun lalu. Tingkat inflasi menurut deflator pada tahun 4 adalah ${pc(M.DEFL[3] / M.DEFL[2] - 1)}.</p>
      <p>Dibagi jumlah penduduk, PDB riil per kapita naik dari $${$n(PCAP[0])} menjadi $${$n(PCAP[4])} per orang selama lima tahun.</p>
    `,
    cam: { target: [ST.real - 0.2, 0.2, 0], az: -5, el: 5, dist: 40 }, lit: 'realgdp', look: {}, scene: 'real',
    fig: "PDB nominal dan riil",
  },
  {
    kicker: '2.7', title: "Siklus bisnis", sub: "ekspansi, puncak, resesi, dasar",
    body: `
      <p class="lede">PDB riil tidak tumbuh dengan mulus. PDB riil naik dan turun di sekitar tren jangka panjang, yaitu <b>output potensial</b>: apa yang dihasilkan perekonomian pada kesempatan kerja penuh.</p>
      <p><b>Siklus bisnis</b> memiliki empat fase:</p>
      <ul><li><b>ekspansi</b>: PDB riil naik, pengangguran turun;</li>
      <li><b>puncak</b>: titik tertinggi, tempat ekspansi berakhir;</li>
      <li><b>resesi</b> (kontraksi): PDB riil turun, pengangguran naik;</li>
      <li><b>lembah</b>: titik terendah, tempat pemulihan dimulai.</li></ul>
      <p>Aturan praktis yang umum menyebut dua kuartal berturut-turut PDB riil yang turun sebagai resesi. Penanggalan resmi di AS justru berasal dari National Bureau of Economic Research, yang mendefinisikan resesi sebagai “penurunan aktivitas ekonomi yang signifikan dan tersebar di seluruh perekonomian” yang berlangsung lebih dari beberapa bulan, dan yang memperhatikan lapangan kerja, pendapatan, dan pengeluaran selain PDB. Lembaga ini menetapkan resesi 2007–09 dari Desember 2007 sampai Juni 2009 (18 bulan) dan resesi COVID-19 dari Februari sampai April 2020 (dua bulan).</p>
      <p>Dalam perekonomian hipotetis pada gambar, output potensial tumbuh ${M.CY.trend} per tahun; output aktual berayun di sekitarnya. Resesi (diarsir) lebih pendek daripada ekspansi, seperti yang terjadi di AS sejak Perang Dunia II.</p>
    `,
    cam: { target: [ST.cycle - 0.3, -0.4, 0], az: -5, el: 5, dist: 46 }, lit: 'actual', look: {}, scene: 'cycle',
    fig: "PDB riil di sekitar trennya",
  },
  {
    kicker: '2.7', title: "Kesenjangan output dan pengangguran", sub: "di bawah potensial, di atas potensial",
    body: `
      <p class="lede"><b>Kesenjangan output</b> adalah PDB riil aktual dikurangi output potensial. Tandanya menunjukkan posisi perekonomian dalam siklus.</p>
      <p><b>Kesenjangan negatif (resesi)</b>: output di bawah potensial, berwarna merah pada gambar. Sumber daya menganggur: pengangguran siklis positif dan tingkat pengangguran di atas tingkat alamiah. Pada lembah di sini, kesenjangannya −${pc(-gapAtTrough / 100)} dari potensial dan pengangguran ${d1(uAtTrough)}%.</p>
      <p><b>Kesenjangan positif (inflasi)</b>: output di atas potensial, berwarna biru. Pekerja dan pabrik dipakai lebih intensif daripada yang dapat bertahan; pengangguran di bawah tingkat alamiah (${d1(uAtPeak)}% pada puncak di sini, dengan kesenjangan +${pc(gapAtPeak / 100)}), dan harga cenderung naik lebih cepat.</p>
      <p>Pada kesempatan kerja penuh, kesenjangan sama dengan nol dan pengangguran sama dengan tingkat alamiah. Pada gambar, setiap satu poin persentase kesenjangan menggerakkan pengangguran ${1 / M.OKUN} poin ke arah berlawanan, aturan praktis kasar yang dikenal sebagai hukum Okun.</p>
      <p>Pada kurva kemungkinan produksi, perekonomian dengan kesenjangan resesi berada <b>di dalam</b> kurva: perekonomian itu dapat menghasilkan lebih banyak kedua barang dengan sumber daya yang sudah dimilikinya. Pertumbuhan output potensial, dari sumber daya yang lebih banyak atau teknologi yang lebih baik, menggeser kurva ke luar (Bab 1).</p>
    `,
    cam: { target: [ST.cycle - 0.3, -1.6, 0], az: 5, el: 5, dist: 42 }, lit: 'unemp', look: {}, scene: 'cycle',
    fig: "Kesenjangan dan pengangguran",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const flowU = s => M.U(s, 'flow');
const lab = s => { const u = M.U(s, 'labor'); return u > M.LAB.quit[1] && u < M.LAB.back[0] ? A4 : B4; };
const tyNow = s => M.tyT(M.U(s, 'types'));
const piNow = s => M.piAt(M.U(s, 'costs'));
const cyNow = s => M.cyT(M.U(s, 'cycle'));
const item = s => { const u = M.U(s, 'limits'), k = Math.min(Math.floor(u / (0.9 / M.ITEMS.length)), M.ITEMS.length - 1); return M.ITEMS[k]; };
export const PLATES = {
  households: { text: "Rumah tangga memiliki faktor produksi (tenaga kerja, tanah, modal, kewirausahaan). Mereka menjual jasanya di pasar faktor dan membelanjakan pendapatannya di pasar produk.", facts: () => [["belanja (C)", `$${E.C} miliar`], ["pendapatan yang diterima", `$${M.INC_SUM} miliar`]] },
  firms: { text: "Perusahaan mempekerjakan faktor produksi di pasar faktor dan menjual hasil produksinya di pasar produk. Penerimaan mereka dibayarkan sebagai upah, sewa, bunga, dan laba.", facts: () => [["penerimaan dari penjualan akhir", `$${M.GDP} miliar`]] },
  product: { text: "Pasar produk: barang dan jasa dijual kepada rumah tangga, perusahaan (investasi), pemerintah, dan pihak asing.", facts: () => [["C + I + G + Xn", `$${M.GDP} miliar`]] },
  factor: { text: "Pasar faktor (sumber daya): tenaga kerja memperoleh upah, tanah memperoleh sewa, modal memperoleh bunga, dan kewirausahaan memperoleh laba.", facts: () => M.INCOME.slice(0, 4).map(r => [r[1], `$${r[2]} miliar`]) },
  money: { text: "Aliran uang, searah jarum jam: pengeluaran → pendapatan perusahaan → pembayaran faktor produksi → pendapatan rumah tangga → pengeluaran lagi.", facts: s => [["pengeluaran sejauh ini tahun ini", `$${$n(flowU(s) * M.GDP)} miliar`], ["selama setahun", `$${M.GDP} miliar`]] },
  real: { text: "Aliran riil, arah sebaliknya: barang dan jasa mengalir dari perusahaan ke rumah tangga; tenaga kerja, tanah, dan modal mengalir dari rumah tangga ke perusahaan.", facts: () => [["PDB, nilai output akhir", `$${M.GDP} miliar`]] },
  gov: { text: "Pemerintah menerima pajak, membeli barang dan jasa (G, bagian dari PDB), dan membayar transfer (bukan bagian dari PDB: tidak ada yang dibeli).", facts: () => [['G', `$${E.G} miliar`], ['taxes', `$${M.TAX} miliar`], ['transfers', `$${M.TRANSFER} miliar`]] },
  world: { text: "Seluruh dunia lainnya: ekspor adalah pengeluaran pihak asing untuk output kita; impor adalah pengeluaran kita untuk output mereka.", facts: () => [["ekspor X", `$${E.X} miliar`], ["impor M", `$${E.M} miliar`], ["ekspor neto", `$${M.XN} miliar`]] },
  chain: { text: "Harga jual tiap perusahaan: abu-abu, yang dibelinya dari tahap sebelumnya (barang antara); merah, nilai tambahnya.", facts: () => M.CHAIN.map((c, i) => [`${c[0]} (${c[1]})`, `menjual $${c[2]}, menambah $${M.VA[i]}`]) },
  vastack: { text: "Balok merah yang ditumpuk: nilai tambah di setiap tahap berjumlah sama dengan harga barang akhir. Menjumlahkan semua penjualan akan menghitung gandum tiga kali.", facts: () => [["nilai tambah", `${M.VA.join(' + ')} = $${M.CHAIN[2][2]}`], ["semua penjualan (penghitungan ganda)", `$${M.ALL_SALES}`]] },
  spend: { text: "Pendekatan pengeluaran: PDB = C + I + G + (X − M).", facts: () => [...M.SPEND.map(r => [`${r[0]} ${r[1]}`, `$${r[2]} miliar`]), ['GDP', `$${M.GDP} miliar`]] },
  income: { text: "Pendekatan pendapatan: apa yang dibayarkan oleh pengeluaran, ditambah penyusutan dan pajak atas produksi.", facts: () => [...M.INCOME.map(r => [r[1], `$${r[2]} miliar`]), ['total', `$${M.INC_SUM} miliar`]] },
  belt: { text: "Transaksi sepanjang tahun, satu per satu. PDB hanya menghitung transaksi jika membeli barang atau jasa akhir yang baru, yang diproduksi di dalam negeri pada tahun ini.", facts: s => [['now', item(s)[0]], ['verdict', item(s)[1] ? 'counted' : "tidak dihitung"]] },
  bin: { text: "Dihitung dalam PDB: barang dan jasa akhir yang baru pada harga pasar, siapa pun pembelinya: rumah tangga (C), perusahaan (I), pemerintah (G), pihak asing (X).", facts: () => M.ITEMS.filter(i => i[1]).map(i => [i[0], i[2]]) },
  left: { text: "Tidak dihitung dalam PDB, masing-masing karena suatu alasan.", facts: () => M.ITEMS.filter(i => !i[1]).map(i => [i[0], i[2]]) },
  adults: { text: "Penduduk sipil non-institusional berusia 16 tahun ke atas: orang-orang yang dikelompokkan dalam survei. Setiap gambar mewakili 2 juta orang (hipotetis).", facts: () => [['adults', `${P.pop * P.per} million`]] },
  nilf: { text: "Bukan angkatan kerja: tidak bekerja dan tidak mencari kerja. Pelajar, pensiunan, ibu rumah tangga, dan pekerja putus asa.", facts: s => [['people', `${(P.pop - lab(s).lf) * P.per} million`]] },
  employed: { text: "Bekerja: bekerja minimal satu jam dengan upah pada minggu survei, atau punya pekerjaan dan sementara tidak masuk. Pekerja paruh waktu dihitung sebagai bekerja.", facts: () => [['people', `${P.emp * P.per} million`]] },
  unemployed: { text: "Menganggur: tidak bekerja, siap bekerja, dan aktif mencari kerja dalam empat minggu terakhir (atau dirumahkan sementara). Tidak harus menerima tunjangan pengangguran.", facts: s => { const l = lab(s); return [['unemployed', `${l.lf - P.emp} of ${l.lf}`], ["tingkat pengangguran", pc(l.rate)], ["tingkat partisipasi", pc(l.lfpr, 0)]]; } },
  kinds: { text: "Friksional (gelap): di antara dua pekerjaan, sedang mencari. Struktural (terang): keterampilan atau lokasi tidak cocok dengan pekerjaan yang ada. Bersama-sama, keduanya membentuk tingkat alamiah.", facts: () => [['frictional', `${M.KIND.fric}%`], ['structural', `${M.KIND.struct}%`]] },
  natural: { text: "Tingkat alamiah: pengangguran friksional + struktural, yaitu tingkat pada kesempatan kerja penuh dan output potensial.", facts: () => [["tingkat alamiah", `${M.NATURAL.toFixed(1)}%`]] },
  cyclical: { text: "Pengangguran siklis: tingkat aktual dikurangi tingkat alamiah. Positif saat resesi (merah), negatif saat ledakan ekonomi (biru).", facts: s => { const t = tyNow(s); return [['year', t.toFixed(1)], ["tingkat pengangguran", `${M.urate(t).toFixed(1)}%`], ['cyclical', `${sgn(M.cyc(t), 1)} points`]]; } },
  stack: { text: "Tingkat saat ini, sebagai tumpukan: friksional + struktural + siklis. Jika siklis negatif, bagian itu dipotong dari atas (biru).", facts: s => { const t = tyNow(s); return [['frictional', `${M.KIND.fric}%`], ['structural', `${M.KIND.struct}%`], ['cyclical', `${sgn(M.cyc(t), 1)}%`], ['total', `${M.urate(t).toFixed(1)}%`]]; } },
  base: { text: "Keranjang pada harga tahun dasar (biru). Biayanya menjadi patokan: indeksnya 100.", facts: () => [...M.BASKET.map(b => [b[0], `$${$n(b[1][0])}`]), ['cost', `$${$n(M.COST[0])}`]] },
  year2: { text: "Paket barang yang sama pada harga tahun 2.", facts: () => [['cost', `$${$n(M.COST[1])}`], ['CPI', `${$n(M.COST[1])} ÷ ${$n(M.COST[0])} × 100 = ${M.CPI[1].toFixed(0)}`], ["inflasi dari tahun 1", pc(M.INFL[1])]] },
  year3: { text: "Keranjang yang sama pada harga tahun 3. Bensin menjadi lebih murah; keranjang secara keseluruhan tidak.", facts: () => [['cost', `$${$n(M.COST[2])}`], ['CPI', M.CPI[2].toFixed(0)], ["inflasi dari tahun 2", pc(M.INFL[2], 2)]] },
  baseline: { text: "Biaya tahun dasar, ditarik melintang: indeks setiap tahun adalah biaya tahun itu dibagi biaya ini, × 100.", facts: () => [["biaya tahun dasar", `$${$n(M.COST[0])}`], ['index', '100']] },
  rline: { text: "Suku bunga riil pada pinjaman: suku bunga nominal dikurangi inflasi aktual. Setiap satu poin inflasi mengurangi satu poin.", facts: s => { const p = piNow(s); return [["inflasi aktual", `${p.toFixed(1)}%`], ["suku bunga riil", `${sgn(M.realRate(p), 1)}%`], ["pelunasan, dalam dolar masa kini", `$${$n(M.repaidReal(p))}`]]; } },
  zones: { text: "Suku bunga riil yang diharapkan adalah garis melintang. Inflasi di atas 2% yang diharapkan membuat suku bunga riil di bawahnya (peminjam untung, merah); di bawah 2%, di atasnya (pemberi pinjaman untung, biru).", facts: () => [["suku bunga riil yang diharapkan", `${M.EXP_REAL}%`]] },
  seesaw: { text: "Pemberi pinjaman (biru) dan peminjam (merah): pihak yang diuntungkan oleh kejutan inflasi akan naik.", facts: s => { const p = piNow(s); return [["inflasi aktual − inflasi yang diharapkan", `${sgn(p - L.pe, 1)} points`], ['gains', Math.abs(p - L.pe) < 0.05 ? 'neither' : p > L.pe ? 'borrower' : 'lender']]; } },
  nominal: { text: "PDB nominal: output tiap tahun pada harga tahun itu. Naik karena output dan harga.", facts: () => M.YEARS.map((y, i) => [`year ${y}`, `$${d1(M.NOM[i])} miliar`]) },
  realgdp: { text: "PDB riil: PDB nominal ÷ deflator × 100, yaitu output tiap tahun pada harga tahun dasar.", facts: () => M.YEARS.map((y, i) => [`year ${y}`, `$${M.REAL[i]} miliar (deflator ${M.DEFL[i]})`]) },
  baseyear: { text: "Tahun dasar: deflatornya 100, sehingga PDB nominal dan riil sama.", facts: () => [["tahun dasar", `${M.BASE + 1}`], ['GDP', `$${M.REAL[M.BASE]} miliar`]] },
  potential: { text: "Output potensial: PDB riil saat pengangguran berada pada tingkat alamiahnya. Tumbuh seiring sumber daya dan teknologi.", facts: s => [['now', d1(M.potential(cyNow(s)))]] },
  actual: { text: "PDB riil aktual, bergerak di sekitar trennya: ekspansi menuju puncak, resesi menuju lembah, lalu ekspansi lagi.", facts: s => { const t = cyNow(s); return [['year', t.toFixed(1)], ["PDB riil", d1(M.actual(t))], ['phase', M.phaseAt(t)]]; } },
  gaps: { text: "Kesenjangan output = aktual − potensial. Merah, negatif: kesenjangan resesi. Biru, positif: kesenjangan inflasi.", facts: s => { const t = cyNow(s); return [['gap', `${M.gapPct(t) < 0 ? '−' : '+'}${Math.abs(M.gapPct(t)).toFixed(1)}% dari potensial`]]; } },
  recessions: { text: "Setiap resesi berlangsung dari puncak hingga lembah berikutnya.", facts: () => [['peak', `year ${M.PEAK.t.toFixed(1)}`], ['trough', `year ${M.TROUGH.t.toFixed(1)}`]] },
  unemp: { text: "Pengangguran bergerak berlawanan dengan output: di atas tingkat alamiah (garis abu-abu) saat output di bawah potensial, dan di bawahnya saat output di atas potensial.", facts: s => { const t = cyNow(s); return [['unemployment', `${M.ucyc(t).toFixed(1)}%`], ["tingkat alamiah", `${M.NATURAL.toFixed(1)}%`]]; } },
};
