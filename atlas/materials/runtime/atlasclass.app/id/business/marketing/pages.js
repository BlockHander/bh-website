// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and the
// scene. Every number comes from model.js; every business in it is hypothetical except New Coke.
import * as M from './model.js';
import { ST } from './world.js';

const { usd, pct } = M;
const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const cap = s => s[0].toUpperCase() + s.slice(1);
const list = a => a.length < 3 ? a.join(' and ') : `${a.slice(0, -1).join(', ')} and ${a.at(-1)}`;
const cam = (key, { x = 0, y = 1, z = 0, az = 0, el = 24, dist = 34 } = {}) => ({ target: [ST[key] + x, y, z], az, el, dist });

const segTable = tbl(['', ...M.SEG_RIDE], M.SEG_AGE.map((a, i) => [a, ...M.SEG_RIDE.map((_, j) => `${M.SEGS.find(s => s.age === i && s.ride === j).n}`)]));
const cacTable = tbl(['advertising', 'marketing', 'sales', "pelanggan baru", 'CAC'], [[usd(M.ACQ.ads), usd(M.ACQ.marketing), usd(M.ACQ.sales), `${M.ACQ.customers}`, usd(M.CAC)]]);
const abTable = tbl(['page', 'visitors', 'orders', "tingkat pesanan"], [['A', M.AB.a, M.AB.A], ['B', M.AB.b, M.AB.B]].map(([k, what, n]) => [`${k}: ${what}`, M.AB.visitors.toLocaleString('en-US'), `${n}`, pct(n / M.AB.visitors)]));
const sampTable = tbl(['', ...M.POP.map(p => p.k)], [['town', ...M.POP.map(p => `${p.n} (${pct(p.n / M.POP_N, 0)})`)], ["sampel kafe", ...M.SKEWED.map(String)], ["sampel yang adil", ...M.FAIR.map(String)]]);
const stratTable = tbl(['strategy', 'price', "laba per unit"], M.STRATS.map(s => [s.k, usd(s.price), usd(s.price - M.UNIT)]));
const powTable = tbl(['', 'price', "unit terjual", 'revenue'], [['before', usd(M.POW.P0), M.POW.Q0.toLocaleString('en-US'), usd(M.REV.before)], ["sesudah, pelanggan responsif", usd(M.POW.P1), `${M.POW.elastic}`, usd(M.REV.elastic)], ["sesudah, pelanggan kurang responsif", usd(M.POW.P1), `${M.POW.inelastic}`, usd(M.REV.inelastic)]]);
const chanTable = tbl(['channel', "pembuat mendapat per unit", 'units', "laba pembuat"], [["langsung (situs web sendiri)", `${usd(M.DIRECT.price)} − ${usd(M.DIRECT.cost)} = ${usd(M.DIRECT_KEEP)}`, M.DIRECT.units.toLocaleString('en-US'), usd(M.DIRECT_PROFIT)], ["tidak langsung (grosir, pengecer)", usd(M.CHAIN[0][1]), M.INDIRECT.units.toLocaleString('en-US'), usd(M.INDIRECT_PROFIT)]]);

export const PAGES = [
  {
    kicker: "Bab 2", title: "Pemasaran", sub: "pelanggan, riset, dan empat P",
    body: `
      <p class="lede">Setiap tahun bisnis meluncurkan ribuan produk baru ke pasar. Sebagian menguasai pasarnya; yang lain menghilang diam-diam. Sebagian besar perbedaannya terletak pada pemasaran.</p>
      <p><b>Pemasaran</b> adalah segala sesuatu yang dilakukan bisnis untuk mencari tahu masalah, kebutuhan, dan keinginan pelanggan, serta untuk mempromosikan, menjual, dan mengantarkan produk kepada mereka. Pemasaran dimulai dari pelanggan, bukan produk: siapa yang akan membeli, mengapa, dan berapa yang akan mereka bayar.</p>
      <p>Gambar ini menempatkan satu <b>pelanggan sasaran</b> di tengah dan empat keputusan yang diambil pemasar di sekelilingnya, yang sering disebut empat P: <b>produk</b>, <b>harga</b>-nya, <b>tempat</b> pelanggan mendapatkannya, dan <b>promosi</b> yang memberi tahu mereka tentangnya. Masing-masing ditetapkan dengan pelanggan itu dalam pikiran.</p>
      <p>Bab ini mengikuti urutan mata pelajaran: siapa pelanggan dan data apa yang menggambarkan mereka (2.1), bagaimana mereka memutuskan apa yang dibeli (2.2), bagaimana bisnis meneliti pasar dan menguji dugaannya (2.3), lalu empat P secara bergiliran (2.4–2.7).</p>
      <p>Ini adalah Unit 2 dari AP Business with Personal Finance, 20–30% dari bagian pilihan ganda ujian. Soal-soalnya disertai data untuk dibaca: hasil survei, tabel penjualan, grafik, dan iklan.</p>`,
    cam: cam('mix', { y: 0.8, el: 36, dist: 40 }), lit: 'target', look: {}, scene: 'mix',
    fig: "Bauran pemasaran",
  },
  {
    kicker: '2.1', title: "Pelanggan dan datanya", sub: "siapa yang dilayani, dan risiko mengenal mereka",
    body: `
      <p class="lede">Data pelanggan membantu pemasar memutuskan pelanggan mana yang dilayani, produk apa yang dibuat, dan bagaimana memasarkannya secara efektif dan menguntungkan.</p>
      <p>Pemasar mengumpulkan dua jenis karakteristik:</p>
      <ul>
        <li><b>Demografis</b>: ciri terukur yang menggambarkan suatu populasi, seperti ${list(M.DEMO)}.</li>
        <li><b>Psikografis</b>: faktor kognitif dan perilaku, seperti ${list(M.PSYCHO)} orang.</li>
      </ul>
      <p>Data berasal dari perangkat digital (${list(M.SOURCES.filter(s => s.kind === 'digital').map(s => s.k))}), dari riset tradisional (${list(M.SOURCES.filter(s => s.kind === 'traditional').map(s => s.k))}), dan dari bisnis lain, yang menjualnya.</p>
      <p>Dalam gambar, catatan mengalir dari pelanggan melalui setiap sumber ke satu penyimpanan: label biru menandai demografis, merah psikografis.</p>
      <p><b>Risikonya.</b> Mengumpulkan, menyusun, dan menyimpan ${list(M.SENSITIVE)} dapat melanggar privasi pelanggan, terutama ketika mereka tidak tahu datanya dikumpulkan atau bagaimana data itu akan digunakan. Data yang tidak diamankan dengan baik dapat bocor dalam <b>pembobolan data</b> (catatan merah yang meninggalkan penyimpanan dalam gambar), sehingga pelanggan terpapar <b>penipuan</b> dan <b>pencurian identitas</b>.</p>
      <p>Jadi bisnis menimbang manfaat menggunakan data terhadap risikonya sendiri: kehilangan pelanggan, pelanggaran nilai-nilai intinya, dan kerusakan reputasi.</p>
      <p><b>Untuk uang Anda sendiri:</b> bagikan hanya data yang dibutuhkan untuk sebuah pembelian, gunakan kata sandi yang kuat dan berbeda untuk setiap akun, dan periksa laporan bank dan kartu untuk biaya yang tidak Anda lakukan.</p>`,
    cam: cam('data', { x: -1.5, y: 1.2, el: 32, dist: 64 }), lit: 'store', look: {}, scene: 'data',
    fig: "Catatan masuk, catatan keluar",
  },
  {
    kicker: '2.1', title: "Segmen dan pelanggan sasaran", sub: "segmentasi pasar dan profil pelanggan",
    body: `
      <p class="lede"><b>Segmentasi pasar</b> mengelompokkan calon pelanggan ke dalam <b>segmen pasar</b> menurut karakteristik demografis dan psikografis yang sama, sehingga bisnis dapat melihat apa yang dibutuhkan dan diinginkan setiap kelompok, dan bagaimana produknya dapat memenuhinya.</p>
      <p>Sebuah toko sepeda hipotetis mensurvei ${M.SEG_N} pembeli dan memilahnya menurut usia (demografis) dan alasan mereka bersepeda (psikografis):</p>
      ${segTable}
      <p>Toko memilih <b>pelanggan sasarannya</b>: pembeli yang paling mungkin membeli produk tertentu karena keinginan, kebutuhan, dan preferensi mereka. Untuk gembok komuter yang kokoh dan ban antibocor, itu adalah para komuter muda, ${M.SEGS[M.TARGET].n} dari ${M.SEG_N}.</p>
      <p><b>Profil pelanggan</b> mempersonifikasikan sasaran: deskripsi fiktif satu pelanggan contoh, dengan data demografis dan psikografis serta keinginan, kebutuhan, dan preferensinya. Profil toko itu adalah ${M.PROFILE.name}, ${M.PROFILE.age}: ${list(M.PROFILE.lines)}.</p>
      <p>Merancang produk, merek, harga, dan iklan untuk ${M.PROFILE.name} biasanya lebih efektif dan lebih murah daripada mencoba menarik semua orang sekaligus.</p>`,
    cam: cam('seg', { y: 1, el: 44, dist: 52 }), lit: 'targetseg', look: {}, scene: 'seg',
    fig: "Dipilah ke dalam segmen",
  },
  {
    kicker: '2.1', title: "Hubungan pelanggan", sub: "biaya akuisisi dan nilai seumur hidup",
    body: `
      <p class="lede">Bisnis membangun hubungan dengan pelanggan melalui layanan yang dipersonalisasi, <b>program hadiah</b> untuk pembeli yang sering, dan kesempatan memberi <b>umpan balik</b>, seperti survei kepuasan. Media sosial dan internet mempermudah ketiganya.</p>
      <p>Hubungan yang kuat meningkatkan laba dengan dua cara.</p>
      <p><b>Biaya akuisisi pelanggan (CAC)</b> turun, karena pelanggan yang puas merujuk pelanggan baru. CAC adalah total biaya pemasaran, iklan, dan penjualan untuk memperoleh pelanggan dibagi jumlah pelanggan yang diperoleh. Setahun sebuah pemanggang kopi hipotetis:</p>
      ${cacTable}
      <p>${usd(M.ACQ_COST)} ÷ ${M.ACQ.customers} = ${usd(M.CAC)} per pelanggan. Jika rujukan membawa ${M.ACQ.referred} pelanggan lagi tanpa biaya tambahan, CAC turun menjadi ${usd(M.ACQ_COST)} ÷ ${M.ACQ.customers + M.ACQ.referred} = ${usd(M.CAC_REF)}.</p>
      <p><b>Nilai seumur hidup</b> naik: perkiraan jumlah yang akan dibelanjakan pelanggan pada produk bisnis dari waktu ke waktu. Pelanggan yang puas lebih <b>loyal pada merek</b> dan membeli lagi. Pelanggan yang membeli sekantong ${usd(M.LTV.bag)} sebulan membelanjakan ${usd(M.YEAR_SPEND)} setahun. Jika bertahan ${M.LTV.loyal} tahun, nilai seumur hidupnya ${usd(M.LTV_LOYAL)}; jika pergi setelah ${M.LTV.once}, nilainya ${usd(M.LTV_ONCE)}.</p>
      <p>Gambar ini menggambarkan keduanya: batang biaya yang dibagi di antara pelanggan baru, dan pengeluaran setiap pelanggan yang naik dari tahun ke tahun, merah untuk pelanggan setia, biru untuk pembeli sekali.</p>`,
    cam: cam('cac', { x: -2, y: 0.6, el: 4, dist: 68 }), lit: 'loyal', look: {}, scene: 'cac',
    fig: "Biaya untuk meraih, nilai untuk mempertahankan",
  },
  {
    kicker: '2.2', title: "Bagaimana konsumen memutuskan", sub: "pembelian rasional dan kebiasaan, serta apa yang membentuknya",
    body: `
      <p class="lede">Konsumen membeli barang dan jasa untuk memenuhi kebutuhan dan keinginan dasar. Ketika produk pesaing memenuhi kebutuhan yang sama, pilihan bergantung pada ${list(M.RIVAL_BY)}.</p>
      <p>Sebagian keputusan, terutama yang berdampak besar seperti membeli rumah, mengikuti <b>proses rasional</b>: ${list(M.RATIONAL)}, secara sistematis. Proses ini menemukan produk yang paling sesuai dengan kebutuhan dan keinginan pembeli, tetapi punya biaya, terutama waktu yang dihabiskan untuk mengumpulkan informasi. Banyak keputusan yang lebih kecil, seperti secangkir kopi dalam perjalanan ke kantor, bersifat <b>kebiasaan</b> atau rutin. Dalam gambar, pembeli mengambil jalur panjang untuk rumah dan jalur pendek untuk kopi.</p>
      <p>Empat jenis faktor membentuk setiap pembelian, yaitu panah-panah yang menuju pembeli:</p>
      <ul>${M.INFLUENCES.map(f => `<li><b>${cap(f.k)}</b> (${f.eg}) membentuk ${f.how}.</li>`).join('')}</ul>
      <p>Pembeli dengan anggaran ketat (pribadi) yang memercayai saran seorang teman (sosial) mungkin tetap membeli merek yang ia kenal sejak kecil (pembelajaran, faktor psikologis) karena itu satu-satunya merek di rak hari itu (situasional).</p>`,
    cam: cam('decide', { y: 1, el: 34, dist: 64 }), lit: 'buyer', look: {}, scene: 'decide',
    fig: "Jalan panjang, jalan pendek",
  },
  {
    kicker: '2.2', title: "Pola pembelian", sub: "bagaimana hukum dan teknologi mengubahnya",
    body: `
      <p class="lede"><b>Pola pembelian</b> adalah rutinitas khas konsumen dalam membeli: <b>waktu</b>, <b>frekuensi</b>, dan <b>jumlah</b> pembelian.</p>
      <p>Pola bergantung pada tempat seseorang tinggal dan bekerja, penghasilannya, serta pola keluarga dan temannya. Gambar ini mengikuti satu rumah tangga hipotetis selama ${M.WEEKS} minggu: setiap titik adalah satu pembelian, ukurannya adalah jumlah kemasan.</p>
      <p><b>Teknologi</b> dan inovasi membuat produk baru dan cara membeli baru dapat diakses. Ketika ${M.EVENTS[0][1]}, rumah tangga itu beralih dari satu kemasan setiap minggu di toko ke dua kemasan setiap dua minggu secara daring: waktu, frekuensi, dan jumlah yang baru. Dalam skala lebih besar, internet pada 1990-an dan ponsel pintar pada 2010-an mengubah cara orang berbelanja, mencari informasi, dan mencari hiburan.</p>
      <p><b>Hukum</b> mengatur apa yang boleh dibeli konsumen, serta kapan dan di mana. <b>Undang-undang perlindungan konsumen</b> membantu orang menghindari produk yang curang atau tidak aman. Ketika ${M.EVENTS[1][1]}, rumah tangga beralih ke <b>barang pengganti (substitusi)</b>: batasan hukum sering melahirkan produk substitusi, karena konsumen menemukan cara baru untuk memenuhi kebutuhan dan keinginan yang sama.</p>`,
    cam: cam('pattern', { x: -1.2, y: 0.2, el: 4, dist: 62 }), lit: 'buys', look: {}, scene: 'pattern',
    fig: "Dua belas minggu berbelanja",
  },
  {
    kicker: '2.2', title: "Prinsip-prinsip pengaruh", sub: "tujuh prinsip Cialdini, dan taktik yang dibangun di atasnya",
    body: `
      <p class="lede">Psikolog Robert Cialdini menjelaskan <b>prinsip-prinsip pengaruh</b>: faktor psikologis yang membuat orang menuruti suatu permintaan. Pemasar membangun taktik penjualan di atasnya.</p>
      ${tbl(['principle', "orang cenderung…", "taktik pemasar"], M.CIALDINI.map(p => [`<b>${p.k}</b>`, p.rule, p.tactic]))}
      <p>Pada ujian, sebutkan prinsipnya dari taktiknya. Spanduk “kesempatan terakhir” adalah kelangkaan, bukan konsensus; dokter gigi yang merekomendasikan pasta gigi adalah otoritas, bukan kesukaan. Gambar ini menyalakan satu prinsip dalam satu waktu.</p>
      <p><b>Sebagai pembeli</b>, daftar yang sama adalah pertahanan: urgensi, hadiah gratis, dan banyaknya ulasan bintang lima dirancang untuk mempercepat keputusan. Memperlambat diri untuk membandingkan harga dan fitur produk pesaing adalah proses rasional dari 2.2.</p>`,
    cam: cam('cialdini', { y: 1, el: 32, dist: 50 }), lit: 'principles', look: {}, scene: 'cialdini',
    fig: "Tujuh tuas",
  },
  {
    kicker: '2.3', title: "Mengapa bisnis melakukan riset pasar", sub: "diinginkan, layak dilakukan, dan berkelanjutan",
    body: `
      <p class="lede"><b>Riset pasar</b> adalah mengumpulkan informasi terperinci tentang pasar, produk, dan perilaku pelanggan untuk memandu keputusan pemasaran.</p>
      <p>Peneliti mengumpulkan dua jenis data:</p>
      <ul>
        <li><b>Kuantitatif</b>: angka yang dapat diukur dan dianalisis. Menjawab berapa banyak, berapa besar, seberapa sering: dalam survei sebuah pembuat botol hipotetis, ${pct(M.QUANT.share, 0)} pembeli bersedia membayar lebih untuk botol yang lebih ringan.</li>
        <li><b>Kualitatif</b>: deskripsi dalam kata-kata dan gambar. Menjawab mengapa dan bagaimana: salah satu pembeli yang sama menulis, “${M.QUANT.quote}”</li>
      </ul>
      <p>Sebelum mengerahkan sumber daya besar pada <b>produk baru</b>, bisnis menggunakan riset untuk menguji tiga hal, tiga lingkaran dalam gambar:</p>
      <ul>${M.DFV.map(d => `<li><b>${cap(d.k)}</b>: ${d.test}.</li>`).join('')}</ul>
      <p>Produk yang layak diluncurkan berada di tempat ketiganya bertumpang tindih. Sebuah gawai yang disukai pelanggan tetapi biaya pembuatannya lebih tinggi daripada yang mau mereka bayar adalah diinginkan dan layak dilakukan, tetapi tidak berkelanjutan.</p>
      <p>Bisnis dengan <b>produk yang sudah ada</b> juga melakukan riset: untuk mengikuti perubahan kebutuhan dan keinginan pelanggan, menemukan peluang berinovasi, dan merencanakan cara mempertahankan atau menumbuhkan <b>pangsa pasar</b>.</p>`,
    cam: cam('dfv', { y: 0.6, el: 52, dist: 44 }), lit: 'overlap', look: {}, scene: 'dfv',
    fig: "Tempat ketiganya bertumpang tindih",
  },
  {
    kicker: '2.3', title: "Menguji hipotesis", sub: "riset sekunder dan primer",
    body: `
      <p class="lede">Bisnis belajar tentang pelanggan, pesaing, dan lanskap pasar, termasuk faktor-faktor <b>PESTEL</b>-nya, dari dua jenis riset.</p>
      <p><b>Riset sumber sekunder</b> mengumpulkan informasi yang sudah diterbitkan pihak lain: publikasi dan basis data pemerintah, komersial, dan akademik. Mencakup ukuran pasar (dalam dolar dan jumlah pelanggan), tren, segmen, dan apa yang mendorong keputusan pelanggan, termasuk rincian tentang bisnis pesaing. Karena lebih murah daripada riset primer yang ekstensif, bisnis biasanya mulai dari sini untuk menilai potensi kelayakan produk.</p>
      <p><b>Riset sumber primer</b> mengumpulkan data baru untuk menguji <b>hipotesis bisnis</b>: asumsi tentang pelanggan, produk, atau pasar, yang diuji sebelum bisnis berkomitmen pada suatu tindakan. Metodenya mengikuti data yang dibutuhkan:</p>
      <ul>
        <li><b>Survei</b>: banyak data kuantitatif yang mencerminkan pandangan suatu populasi.</li>
        <li><b>Diskusi kelompok terarah (focus group)</b> dan <b>wawancara</b> satu lawan satu: data kualitatif mendalam dari beberapa pelanggan yang terlibat, dengan pertanyaan lanjutan.</li>
        <li><b>Eksperimen</b> dan <b>observasi</b>: apa yang dilakukan pelanggan, bukan apa yang mereka katakan, dalam lingkungan terkendali atau alami.</li>
        <li><b>Uji A/B</b>, sejenis eksperimen: tanggapan pelanggan nyata terhadap dua alternatif yang layak.</li>
      </ul>
      <p>Sebuah toko daring hipotetis menduga bahwa pengiriman gratis lebih laku daripada diskon, dan menunjukkan masing-masing versi halaman pembayaran kepada separuh pengunjungnya:</p>
      ${abTable}
      <p>Versi B mengonversi ${pct(M.AB_RATE.B)} pengunjung dibandingkan ${pct(M.AB_RATE.A)}: bukti mendukung hipotesis.</p>`,
    cam: cam('research', { x: -1, y: 0.8, el: 30, dist: 68 }), lit: 'abbars', look: {}, scene: 'research',
    fig: "Enam cara bertanya",
  },
  {
    kicker: '2.3', title: "Data yang bias", sub: "sampel, pertanyaan netral, dan batas riset",
    body: `
      <p class="lede">Riset hanya membantu jika datanya mencerminkan orang-orang yang dipedulikan bisnis. Dua hal membuatnya bias.</p>
      <p><b>Sampel.</b> Sampel harus cukup besar dan terdiri dari orang-orang seperti populasi yang diteliti. Kota sebuah kedai jus hipotetis memiliki ${M.POP_N} pelanggan tetap. Mensurvei ${M.SAMPLE} orang di kafe kampus, sampel pertama dalam gambar, hampir hanya menemukan mahasiswa; sampel yang adil dari ${M.SAMPLE} orang mengambil tiap kelompok sesuai proporsinya:</p>
      ${sampTable}
      <p><b>Pertanyaan.</b> Kata-kata yang netral menghindari mengarahkan responden ke suatu jawaban. “${M.LEADING.bad}” mengundang jawaban ya; “${M.LEADING.good}” tidak.</p>
      <p><b>Riset yang baik pun bisa meleset.</b> Pada ${M.NEWCOKE.year} Coca-Cola mengganti formulanya dengan yang lebih manis yang telah menang dalam uji rasa buta berskala besar. Banyak pelanggan marah: uji itu mengukur seteguk, bukan keterikatan mereka pada merek yang mereka kenal. Pada Juli ${M.NEWCOKE.year}, kurang dari tiga bulan setelah perubahan, yang asli kembali sebagai Coca-Cola Classic.</p>
      <p>Bisnis tidak selalu dapat memprediksi bagaimana pelanggan dan pasar akan menanggapi. Mereka sering harus berinovasi dan bertindak berdasarkan data yang terbatas, tidak jelas, atau saling bertentangan, dan terus menguji.</p>`,
    cam: cam('bias', { x: -2.4, y: 0.8, el: 36, dist: 76 }), lit: 'sample', look: {}, scene: 'bias',
    fig: "Sampel yang seperti kotanya",
  },
  {
    kicker: '2.3', title: "Visualisasi data", sub: "grafik yang tepat untuk pesannya",
    body: `
      <p class="lede">Grafik membantu pemangku kepentingan melihat pola, tren, dan wawasan dalam data riset, serta membuat keputusan berbasis bukti. Bisnis memilih grafik yang paling baik menunjukkan pesannya.</p>
      <p>Gambar ini menunjukkan satu pasar jus hipotetis dengan empat cara:</p>
      <ul>${M.VIZ.map(v => `<li><b>${cap(v.k)}</b>: ${v.shows}. Di sini, ${v.what}.</li>`).join('')}</ul>
      <p>Bacalah masing-masing untuk apa yang dapat ditunjukkannya. Diagram batang mengatakan Citrus Co. memperoleh pendapatan terbesar tahun lalu, ${usd(M.RIVALS[0][1] * 1000)}. Batang bertumpuk mengatakan total penjualan kami naik dari ${usd(M.LINE_TOT[0] * 1000)} menjadi ${usd(M.LINE_TOT.at(-1) * 1000)}, dan smoothie tumbuh paling cepat, dari ${usd(M.LINES[1][1][0] * 1000)} menjadi ${usd(M.LINES[1][1].at(-1) * 1000)}. Grafik garis menunjukkan pelanggan naik setiap tahun, dari ${M.CUSTOMERS[0].toLocaleString('en-US')} menjadi ${M.CUSTOMERS.at(-1).toLocaleString('en-US')}. Diagram lingkaran menunjukkan pangsa pasar kami: ${usd(M.RIVALS[1][1] * 1000)} dari ${usd(M.RIVAL_TOT * 1000)}, ${pct(M.SHARE[1][1])}.</p>
      <p>Diagram lingkaran tidak dapat menunjukkan perubahan dari waktu ke waktu, dan grafik garis kurang cocok untuk membandingkan empat bisnis dalam satu tahun.</p>`,
    cam: cam('viz', { x: -1.8, y: -1.8, el: 4, dist: 74 }), lit: 'stacked', look: {}, scene: 'viz',
    fig: "Satu pasar, empat grafik",
  },
  {
    kicker: '2.4', title: "Pengembangan produk", sub: "enam tahap, dari ide hingga peluncuran",
    body: `
      <p class="lede"><b>Pengembangan produk</b> menciptakan atau menyempurnakan produk melalui riset dan iterasi, biasanya dalam enam tahap, yaitu alas-alas dalam gambar.</p>
      <ol>
        <li><b>Ideasi</b>: menghasilkan ide produk baru atau yang disempurnakan melalui riset pasar, riset dan pengembangan (R&D) teknis, dan curah gagasan.</li>
        <li><b>Validasi</b>: menguji ide dengan calon pelanggan, sering kali dengan <b>produk minimum yang layak (MVP)</b>, versi dasar yang dibuat untuk mempelajari apakah produk dapat mencapai <b>kecocokan produk-pasar</b> (product-market fit): permintaan pelanggan yang cukup besar untuk menghasilkan laba.</li>
        <li><b>Desain</b>: mencari bahan, membuat <b>prototipe</b>, memperkirakan biaya produksi dan pengiriman, dan menetapkan fitur utama: fungsionalitas (cara kerjanya), pengalaman pengguna, serta ukuran, warna, dan kualitas. Umpan balik pada prototipe menunjukkan siapa yang kemungkinan membeli dan bagaimana mereka bereaksi terhadap fitur.</li>
        <li><b>Penyampaian pesan</b>: strategi pemasaran secara keseluruhan. <b>Proposisi nilai</b> menyatakan siapa yang dilayani produk, masalah atau kebutuhan apa yang ditanganinya, dan bagaimana ia mengungguli alternatif, berdasarkan riset. <b>Pemosisian produk</b> membentuk bagaimana pelanggan memandangnya dibandingkan pesaing.</li>
        <li><b>Produksi</b>: membuatnya, dengan memakai umpan balik desain; menetapkan proses produksi dan rantai pasok; menyesuaikan keluaran dengan permintaan.</li>
        <li><b>Peluncuran</b>: menerima pesanan, mendistribusikan produk akhir, dan memasarkannya ke segmen sasaran.</li>
      </ol>`,
    cam: cam('dev', { x: 0.8, y: 1, el: 30, dist: 66 }), lit: 'mvp', look: {}, scene: 'dev',
    fig: "Enam tahap",
  },
  {
    kicker: '2.4', title: "Merek dan siklus hidup produk", sub: "identitas, produk generik, dan pemasaran pada setiap tahap",
    body: `
      <p class="lede"><b>Branding</b> mengembangkan identitas, sebuah <b>merek</b>, untuk bisnis atau produk: membedakannya dari pesaing, meningkatkan kesadaran, dan membangun loyalitas.</p>
      <p>Identitas merek berawal dari visi bisnis atau proposisi nilai produk: layanan pengantaran yang menjanjikan kecepatan dapat memilih nama dan logo yang menyiratkan gerakan. Identitas itu dibawa oleh sebuah nama, gagasan, istilah, simbol, atau desain, yang sering dilindungi sebagai <b>merek dagang</b>. Sebagian pelanggan lebih peduli menghemat uang daripada merek, sehingga bisnis juga menjual produk <b>generik</b>: di rak dalam gambar, ${usd(M.BRAND.generic)} dibandingkan ${usd(M.BRAND.brand)} untuk merek.</p>
      <p><b>Siklus hidup produk</b> menelusuri produk dari pengenalan, akhir pengembangan, hingga penurunan, seiring perubahan permintaan pelanggan. Pada setiap tahap, pemasaran menyesuaikan diri untuk menghadapi pesaing dan mempertahankan atau menumbuhkan pangsa pasar:</p>
      ${tbl(['stage', 'sales', "fokus pemasaran"], M.PHASES.map(p => [`<b>${p.k}</b>`, p.sales, p.focus]))}
      <p>Pada tahap pertumbuhan, penjualan naik dengan laju yang meningkat, produksi bertambah, dan pesaing masuk. Pada tahap kematangan, pasar jenuh, dan bisnis mempertahankan pangsanya. Pada tahap penurunan, pelanggan beralih ke produk pesaing atau substitusi baru.</p>`,
    cam: cam('plc', { x: -0.3, y: 0.6, el: 6, dist: 82 }), lit: 'cycle', look: {}, scene: 'plc',
    fig: "Naik, mendatar, menurun",
  },
  {
    kicker: '2.5', title: "Strategi penetapan harga", sub: "biaya, nilai, pesaing, dan penetrasi",
    body: `
      <p class="lede"><b>Strategi penetapan harga</b> menentukan berapa yang dikenakan. Harga yang tepat sangat penting bagi kelayakan bisnis: menarik dan mempertahankan pelanggan serta menghasilkan pendapatan dan laba.</p>
      <p>Setiap strategi berawal dari <b>biaya per unit</b> untuk memproduksi dan mendistribusikan produk. Harga rendah mungkin memenangkan pangsa pasar, tetapi produk tidak menguntungkan jika harganya sama dengan atau di bawah biaya per unit. Sebuah botol air hipotetis berbiaya ${usd(M.UNIT)} per unit:</p>
      ${stratTable}
      <ul>
        <li><b>Penetapan harga berbasis biaya</b> menetapkan harga untuk memperoleh laba per unit yang dipilih (harga dikurangi biaya per unit), tanpa mempertimbangkan nilai yang dirasakan pelanggan atau harga pesaing. Cocok untuk bisnis dengan biaya per unit yang jelas dan dapat dijelaskan, seperti kontraktor konstruksi.</li>
        <li><b>Penetapan harga kompetitif</b> menetapkan harga berdasarkan harga pesaing (menyamai harga). Bisnis yang menganggap produknya terdiferensiasi dengan baik dapat mengenakan harga premium; bisnis yang produknya tidak demikian dapat menetapkan harga setara atau di bawah pesaing untuk meraih pangsa dengan mengorbankan laba per unit.</li>
        <li><b>Penetapan harga berbasis nilai</b> menetapkan harga menurut apa yang dianggap pelanggan sebagai nilai produk. Paling sering dipakai oleh produk yang sangat terdiferensiasi atau bernilai unik.</li>
        <li><b>Penetapan harga penetrasi</b> menetapkan harga rendah, mungkin di bawah biaya per unit, dengan rencana menaikkannya nanti (di sini menjadi ${usd(M.PEN.later)}), untuk menarik pelanggan yang peka harga dari pesaing dan menumbuhkan pangsa pasar dengan cepat.</li>
      </ul>`,
    cam: cam('price', { x: 1, y: 0.6, el: 4, dist: 52 }), lit: 'pricebar', look: {}, scene: 'price',
    fig: "Empat harga, satu biaya",
  },
  {
    kicker: '2.5', title: "Kekuatan harga dan hukum", sub: "pelanggan yang responsif, dan apa yang ilegal",
    body: `
      <p class="lede"><b>Kekuatan harga</b> adalah kemampuan menaikkan harga tanpa mempertaruhkan pangsa pasar.</p>
      <p>Bisnis di pasar yang sangat kompetitif dengan sedikit diferensiasi hanya memiliki sedikit kekuatan itu, dan mungkin harus menjaga harga serendah mungkin. Bisnis di pasar yang kurang kompetitif, atau dengan produk yang sangat terdiferensiasi, memiliki lebih banyak, dan dapat menetapkan harga yang lebih menguntungkan.</p>
      <p>Kekuatan harga juga bergantung pada seberapa kuat pelanggan merespons harga, yang diukur dengan <b>elastisitas harga permintaan</b>. Dengan permintaan elastis (responsif), kenaikan harga dapat memangkas pendapatan karena pelanggan membeli jauh lebih sedikit; penurunan harga mungkin menjual lebih banyak tetapi tidak cukup untuk menutup harga yang lebih rendah. Dengan permintaan inelastis (kurang responsif), bisnis dapat menaikkan harga dengan lebih aman. Dua penjual hipotetis menaikkan harga yang sama sebesar 10%:</p>
      ${powTable}
      <p>Pendapatan adalah harga × unit: persegi panjang dalam gambar. Penjual dengan pelanggan responsif kehilangan ${usd(M.REV.before - M.REV.elastic)}; yang lain memperoleh ${usd(M.REV.inelastic - M.REV.before)}. (Ujian tidak meminta Anda menghitung elastisitas.)</p>
      <p><b>Hukum membatasi kekuatan harga:</b></p>
      <ul>${M.LAWS.map(l => `<li><b>${cap(l.k)}</b>, ${l.what}, ${l.when}.</li>`).join('')}</ul>`,
    cam: cam('power', { y: 0.6, el: 4, dist: 62 }), lit: 'revel', look: {}, scene: 'power',
    fig: "Kenaikan yang sama, dua jawaban",
  },
  {
    kicker: '2.6', title: "Tempat dan saluran", sub: "langsung dan tidak langsung, dan cara memilih",
    body: `
      <p class="lede"><b>Tempat</b> adalah di mana dan bagaimana pelanggan mendapatkan produk: di toko ritel, toko milik perusahaan, melalui keanggotaan klub, atau daring.</p>
      <p>Tempat ditentukan oleh <b>saluran pemasaran</b> (atau saluran distribusi) bisnis, tahap akhir dari rantai pasok: setiap orang dan bisnis yang dibutuhkan untuk mengantarkan produk jadi kepada pelanggan akhir. Produk konsumen melalui saluran <b>bisnis ke konsumen (B2C)</b> seperti situs web dan toko ritel; produk bisnis melalui saluran <b>bisnis ke bisnis (B2B)</b> seperti distributor industri. Beberapa produk, seperti obat resep dan produk yang menimbulkan risiko kesehatan atau keselamatan, menurut undang-undang harus melalui saluran tertentu.</p>
      <p><b>Saluran langsung</b> menghubungkan bisnis dengan pelanggannya tanpa perantara. <b>Saluran tidak langsung</b> melewati perantara seperti <b>grosir</b> dan <b>pengecer</b>, yang masing-masing membeli murah dan menjual lebih tinggi. Pembuat ransel hipotetis membuat ransel ${usd(M.CHAIN.at(-1)[1])} dengan biaya ${usd(M.MAKE)}:</p>
      ${chanTable}
      <p>Bisnis memilih dengan membandingkan biaya dan potensi laba setiap saluran, pengalaman pelanggan yang diberikannya, dan apakah saluran itu menjangkau pelanggan sasaran. Saluran langsung mempertahankan kendali atas harga dan pengalaman pelanggan, tetapi bisa lebih mahal untuk dibangun, menjangkau lebih sedikit orang, dan memerlukan keahlian penjualan dan distribusi. Saluran tidak langsung meminjam keahlian dan jaringan mitra, memangkas biaya dan menjangkau lebih banyak pelanggan, meskipun distributor dan ruang rak mungkin sudah dikuasai pesaing.</p>`,
    cam: cam('place', { y: 0.8, el: 32, dist: 66 }), lit: 'indirect', look: {}, scene: 'place',
    fig: "Dua jalan menuju pelanggan",
  },
  {
    kicker: '2.7', title: "Promosi", sub: "bauran promosi, dan pemasaran digital",
    body: `
      <p class="lede"><b>Kampanye pemasaran</b> adalah upaya terkoordinasi untuk mempromosikan produk dengan sebagian atau seluruh lima alat <b>bauran promosi</b>. Masing-masing menyampaikan pesan yang membedakan produk, membangun loyalitas merek, dan meningkatkan penjualan serta pendapatan.</p>
      ${tbl(['tool', "contohnya", "dipilih untuk"], M.TOOLS.map(t => [`<b>${t.k}</b>`, t.eg, t.when]))}
      <p>Alat-alat ini mengikuti cara pelanggan memutuskan. Pembelian yang berdampak besar mungkin memerlukan interaksi pribadi yang terperinci: <b>presentasi penjualan (sales pitch)</b> adalah presentasi singkat tentang proposisi nilai produk. Pembelian rutin dapat dilakukan dari iklan media massa atau selebaran.</p>
      <p><b>Pemasaran digital</b> menggunakan internet dan perangkat digital (${list(M.DIGITAL)}) untuk terhubung dengan dan melayani pelanggan. Pada awal abad ke-21, bisnis memindahkan dana pemasaran dari iklan surat kabar, majalah, radio, dan TV ke perangkat digital. Mereka menjangkau khalayak global atau segmen sasaran dengan personalisasi lebih banyak, dengan biaya lebih rendah.</p>
      <p>Mereka juga mengumpulkan <b>data besar (big data)</b>: bagaimana pelanggan merespons dan apa yang membuat mereka lebih mungkin membeli. Sebuah email hipotetis kepada ${M.EMAIL.sent.toLocaleString('en-US')} pelanggan melaporkan ${M.EMAIL.opened.toLocaleString('en-US')} dibuka, ${M.EMAIL.clicked} klik, dan ${M.EMAIL.bought} pesanan. Penjualan personal memungkinkan hal ini dalam skala kecil; iklan TV atau papan reklame tidak pernah bisa.</p>`,
    cam: cam('promo', { y: 1, el: 32, dist: 66 }), lit: 'tools', look: {}, scene: 'promo',
    fig: "Lima cara menjangkau pelanggan",
  },
];

// ---------- breakdowns: one per assembly ----------
const dat = s => M.dataNow(M.clk(s));
export const PLATES = {
  target: { text: "Pelanggan sasaran: pembeli yang menjadi acuan seluruh bauran.", facts: () => [['decisions', M.MIX.map(m => m.k).join(', ')]] },
  mix: { text: "Empat P, masing-masing satu rangkaian keputusan yang diambil dengan pelanggan sasaran dalam pikiran.", facts: s => { const m = M.MIX[M.mixNow(M.clk(s)).k]; return [['now', m.k], ['decides', m.what], ['topic', m.topic]]; } },
  customers: { text: "Pelanggan, masing-masing satu catatan karakteristik demografis dan psikografis.", facts: () => [['demographic', M.DEMO.join(', ')], ['psychographic', M.PSYCHO.join(', ')]] },
  sources: { text: "Dari mana data pelanggan berasal: perangkat digital, riset tradisional, dan bisnis lain yang menjualnya.", facts: s => [['now', dat(s).src.k], ['kind', dat(s).src.kind]] },
  store: { text: "Penyimpanan data pelanggan milik bisnis. Jika diamankan, ia memandu pemasaran; jika tidak, ia dapat bocor dalam pembobolan.", facts: s => [['state', dat(s).leak > 0.05 ? "dibobol: catatan bocor" : 'collecting']] },
  leak: { text: "Pembobolan data: catatan diambil dari penyimpanan yang tidak aman, terbuka terhadap penipuan dan pencurian identitas.", facts: () => [["berisiko", M.SENSITIVE.join(', ')]] },
  shoppers: { text: `${M.SEG_N} pembeli yang disurvei toko sepeda, dipilah menurut usia (demografis) dan alasan mereka bersepeda (psikografis).`, facts: () => M.SEGS.map(x => [`${M.SEG_AGE[x.age]}, ${M.SEG_RIDE[x.ride]}`, `${x.n}`]) },
  targetseg: { text: "Segmen sasaran: pembeli yang paling mungkin membeli gembok komuter dan ban.", facts: () => [['segment', `${M.SEG_AGE[0]}, ${M.SEG_RIDE[0]}`], ['size', `${M.SEGS[M.TARGET].n} of ${M.SEG_N}`]] },
  profile: { text: "Profil pelanggan: pelanggan contoh fiktif yang mewakili segmen sasaran.", facts: () => [['name', `${M.PROFILE.name}, ${M.PROFILE.age}`], ...M.PROFILE.lines.map((l, i) => [i ? '' : 'notes', l])] },
  costs: { text: "Biaya memperoleh pelanggan sepanjang tahun: iklan, pemasaran, dan penjualan.", facts: () => [['advertising', usd(M.ACQ.ads)], ['marketing', usd(M.ACQ.marketing)], ['sales', usd(M.ACQ.sales)], ['total', usd(M.ACQ_COST)]] },
  cacline: { text: "Biaya akuisisi pelanggan: total biaya akuisisi ÷ pelanggan yang diperoleh.", facts: () => [['CAC', `${usd(M.ACQ_COST)} ÷ ${M.ACQ.customers} = ${usd(M.CAC)}`], ["dengan rujukan", `${usd(M.ACQ_COST)} ÷ ${M.ACQ.customers + M.ACQ.referred} = ${usd(M.CAC_REF)}`]] },
  loyal: { text: `Pengeluaran pelanggan setia, tahun demi tahun: ${usd(M.YEAR_SPEND)} setahun selama ${M.LTV.loyal} tahun.`, facts: s => { const t = M.ltvT(M.clk(s)); return [['year', t.toFixed(1)], ["dibelanjakan sejauh ini", usd(Math.round(M.spendAt(t, M.LTV.loyal)))], ["nilai seumur hidup", usd(M.LTV_LOYAL)]]; } },
  once: { text: "Pelanggan sekali beli, yang pergi setelah tahun pertama.", facts: () => [["nilai seumur hidup", usd(M.LTV_ONCE)]] },
  buyer: { text: "Seorang konsumen yang memutuskan: secara sistematis untuk pembelian besar, berdasarkan kebiasaan untuk pembelian kecil.", facts: s => { const d = M.decideNow(M.clk(s)); return [['now', d.half ? "secangkir kopi: kebiasaan" : "sebuah rumah: rasional"]]; } },
  rational: { text: "Proses rasional: sistematis, dan lebih cocok dengan kebutuhan, tetapi mahal dalam waktu.", facts: () => M.RATIONAL.map((r, i) => [`${i + 1}`, r]) },
  habit: { text: "Pembelian kebiasaan: satu langkah, tanpa pencarian.", facts: () => [['e.g.', "secangkir kopi dalam perjalanan ke kantor"]] },
  influences: { text: "Empat jenis faktor yang membentuk apa yang dibeli konsumen.", facts: s => { const f = M.INFLUENCES[M.decideNow(M.clk(s)).inf.k]; return [['now', f.k], ["seperti", f.eg], ['shape', f.how]]; } },
  buys: { text: "Setiap pembelian: minggunya (waktu), seberapa sering (frekuensi), dan ukurannya (jumlah).", facts: s => { const w = M.weekAt(M.clk(s)); return [['week', `${Math.min(M.WEEKS, Math.max(1, Math.round(w)))}`], ['buying', M.ROWS[M.stretch(w)]]]; } },
  events: { text: "Dua perubahan dari luar: teknologi baru, lalu undang-undang baru.", facts: () => M.EVENTS.map(e => [e[2], e[1]]) },
  principles: { text: "Tujuh prinsip pengaruh Cialdini.", facts: s => { const p = M.CIALDINI[M.cialNow(M.clk(s)).k]; return [['principle', p.k], ['people', p.rule], ['tactic', p.tactic]]; } },
  shopper: { text: "Konsumen yang menjadi sasaran taktik.", facts: () => [] },
  circles: { text: "Tiga ujian untuk produk baru.", facts: () => M.DFV.map(d => [d.k, d.test]) },
  overlap: { text: "Produk yang layak diluncurkan: diinginkan, layak dilakukan, dan berkelanjutan sekaligus.", facts: () => [] },
  secondary: { text: "Sumber sekunder: publikasi dan basis data pemerintah, komersial, dan akademik.", facts: () => [['gives', "ukuran pasar, tren, segmen, pesaing"], ['cost', "lebih rendah daripada riset primer"]] },
  methods: { text: "Metode riset primer, ditempatkan menurut data yang diberikannya: opini atau perilaku, sedikit orang secara mendalam atau banyak orang.", facts: s => { const m = M.METHODS[M.methNow(M.clk(s)).k]; return [['method', m.k], ['gives', m.data]]; } },
  hyp: { text: "Hipotesis: pengiriman gratis (B) lebih laku daripada diskon (A).", facts: () => [["diuji dengan", "uji A/B"]] },
  abbars: { text: "Uji A/B: setiap versi ditunjukkan kepada separuh pengunjung.", facts: () => [['A', `${M.AB.A} dari ${M.AB.visitors} = ${pct(M.AB_RATE.A)}`], ['B', `${M.AB.B} dari ${M.AB.visitors} = ${pct(M.AB_RATE.B)}`]] },
  town: { text: `${M.POP_N} pelanggan kota: ${M.POP.map(p => `${p.n} ${p.k}`).join(', ')}.`, facts: () => M.POP.map(p => [p.k, pct(p.n / M.POP_N, 0)]) },
  sample: { text: "Sampel 10 orang: pertama dari satu kafe (bias), lalu sesuai proporsi (adil).", facts: s => { const h = M.sampNow(M.clk(s)).half, v = h ? M.FAIR : M.SKEWED; return [['sample', h ? 'fair' : 'café'], ...M.POP.map((p, i) => [p.k, `${v[i]}`])]; } },
  bar: { text: M.VIZ[0].what, facts: () => M.RIVALS.map(([k, v]) => [k, usd(v * 1000)]) },
  stacked: { text: M.VIZ[1].what, facts: () => M.YEARS.map((y, i) => [`${y}`, `${M.LINES.map(([k, v]) => `${k} ${v[i]}`).join(', ')}: ${M.LINE_TOT[i]} ribu`]) },
  line: { text: M.VIZ[2].what, facts: () => M.YEARS.map((y, i) => [`${y}`, M.CUSTOMERS[i].toLocaleString('en-US')]) },
  pie: { text: M.VIZ[3].what, facts: () => M.SHARE.map(([k, v]) => [k, pct(v)]) },
  stages: { text: "Enam tahap khas pengembangan produk.", facts: s => { const t = M.STAGES[M.devNow(M.clk(s)).k]; return [['stage', t.k], ['focus', t.focus]]; } },
  mvp: { text: "Produk yang mulai berbentuk: MVP saat validasi, prototipe saat desain, unit jadi saat produksi.", facts: s => [['stage', M.STAGES[M.devNow(M.clk(s)).k].k]] },
  cycle: { text: "Penjualan sepanjang siklus hidup produk (hipotetis, ribu unit per tahun).", facts: s => { const t = M.plcT(M.clk(s)), p = M.phaseAt(t); return [['year', t.toFixed(1)], ['sales', `${Math.round(M.sales(t))} thousand`], ['stage', p.k], ['focus', p.focus]]; } },
  brand: { text: "Sebuah merek: nama dan simbol yang membedakan produk dan membangun loyalitas.", facts: () => [['price', usd(M.BRAND.brand)]] },
  generic: { text: "Produk generik: jenis produk yang sama tanpa merek, untuk pelanggan yang mengutamakan penghematan.", facts: () => [['price', usd(M.BRAND.generic)], ['saves', usd(M.SAVE)]] },
  unitcost: { text: "Biaya per unit untuk memproduksi dan mendistribusikan satu botol. Harga pada atau di bawahnya tidak menghasilkan laba.", facts: () => [["biaya per unit", usd(M.UNIT)]] },
  pricebar: { text: "Harga yang ditetapkan setiap strategi; merah di atas garis biaya adalah laba per unit, di bawahnya adalah kerugian.", facts: s => { const t = M.STRATS[M.priceNow(M.clk(s)).k]; return [['strategy', t.k], ["ditetapkan oleh", t.why], ['price', usd(t.price)], ["laba per unit", usd(t.price - M.UNIT)]]; } },
  revel: { text: "Pendapatan sebelum (abu-abu) dan sesudah kenaikan 10%, ketika pelanggan responsif (elastis).", facts: () => [['before', usd(M.REV.before)], ['after', usd(M.REV.elastic)]] },
  revin: { text: "Kenaikan yang sama ketika pelanggan kurang responsif (inelastis).", facts: () => [['before', usd(M.REV.before)], ['after', usd(M.REV.inelastic)]] },
  maker: { text: `Pembuat: ${usd(M.MAKE)} untuk membuat setiap ransel.`, facts: () => [["laba langsung", usd(M.DIRECT_PROFIT)], ["laba tidak langsung", usd(M.INDIRECT_PROFIT)]] },
  direct: { text: "Saluran langsung: situs web milik pembuat, langsung ke pelanggan.", facts: () => [['price', usd(M.DIRECT.price)], ["biaya saluran", `${usd(M.DIRECT.cost)} per unit`], ['units', M.DIRECT.units.toLocaleString('en-US')]] },
  indirect: { text: "Saluran tidak langsung: grosir dan pengecer di antara pembuat dan pelanggan.", facts: () => M.CHAIN.map(([k, p]) => [`${k} menjual dengan harga`, usd(p)]) },
  buyers: { text: "Pelanggan akhir.", facts: () => [] },
  launchbuyers: { text: "Segmen sasaran, pelanggan pertama produk yang diluncurkan.", facts: () => [] },
  biz: { text: "Bisnis yang menjalankan kampanye.", facts: () => [] },
  tools: { text: "Lima alat bauran promosi.", facts: s => { const t = M.TOOLS[M.toolNow(M.clk(s)).k]; return [['tool', t.k], ['e.g.', t.eg], ['for', t.when]]; } },
  audience: { text: "Calon pelanggan.", facts: () => [["email terkirim", M.EMAIL.sent.toLocaleString('en-US')], ['opened', M.EMAIL.opened.toLocaleString('en-US')], ['clicked', `${M.EMAIL.clicked}`], ['bought', `${M.EMAIL.bought}`]] },
};
