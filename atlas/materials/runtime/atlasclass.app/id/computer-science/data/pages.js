// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number and every program comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { esc } from '../cs.js';

const code = lines => `<pre class="code">${lines.map(esc).join('\n')}</pre>`;
const neg = v => `${v}`.replace('-', '−');
const list = a => `[${a.map(neg).join(', ')}]`;
const pc = v => `${Math.round(v * 100)}%`;
const supN = n => `2<sup>${n}</sup>`;
const B = M.B2D, D = M.D2B, R = M.RLE, L = M.LOSSY, C = M.CORR, Mt = M.META, Cl = M.CLEAN, Bi = M.BIAS, F = M.FILTER, Ch = M.CHART, [PA, PB] = M.PASSES;
const b2dTable = `<table class="data"><tr><th>posisi</th>${M.PV(8).map((_, i) => `<td>${7 - i}</td>`).join('')}</tr>
  <tr><th>nilai tempat</th>${M.PV(8).map((pv, i) => `<td>${supN(7 - i)} = ${pv}</td>`).join('')}</tr>
  <tr><th>bit</th>${[...B.bits].map(b => `<td>${b}</td>`).join('')}</tr></table>`;
const d2bTable = `<table class="data"><tr><th>nilai tempat</th><th>sisa</th><th>muat?</th><th>bit</th><th>sisa setelahnya</th></tr>
  ${D.steps.map(s => `<tr><td>${s.pv}</td><td>${s.rem}</td><td>${s.fits ? 'yes' : 'no'}</td><td>${+s.fits}</td><td>${s.after}</td></tr>`).join('')}</table>`;
const N26 = 26, CA = M.fromBin(M.CMP.a), CB = M.fromBin(M.CMP.b), cmpPos = 7 - M.CMP.at;
const half = Math.floor(Bi.max / 2);

export const PAGES = [
  {
    kicker: "Bab 2", title: "Data", sub: "bit, kompresi, dan informasi",
    body: `
      <p class="lede">Semua yang disimpan komputer, bilangan, nama, foto, lagu, pada dasarnya adalah pola bit.</p>
      <p>Sebuah <b>bit</b> (singkatan dari <b>binary digit</b>) bernilai 0 atau 1. Perangkat komputasi merepresentasikan data secara <b>digital</b>: komponen tingkat terendah dari setiap nilai adalah bit.</p>
      <p>Gambar ini menghitung dalam biner. Setiap petak adalah satu bit, sisi kertas untuk 0 dan sisi merah untuk 1, di bawah nilai tempatnya, ${M.PV(8).join(', ')}. Setiap langkah menambah 1: bit paling kanan berbalik, dan setiap kali 1 berbalik menjadi 0, bawaan merambat satu tempat ke kiri, seperti saat ${M.toBin(7, 8)} (7) menjadi ${M.toBin(8, 8)} (8).</p>
      <p>Program menyimpan nilai data dalam <b>variabel</b>, dalam <b>daftar</b> berisi item, atau sebagai <b>konstanta</b> tersendiri, lalu meneruskannya sebagai masukan ke prosedur dan menerimanya kembali sebagai keluaran. Apa pun bentuknya, nilai-nilai itu disimpan sebagai bit, dan program menerjemahkannya ke bentuk yang bisa dibaca orang.</p>
      <p>Bab ini adalah Gagasan Besar 2 AP Computer Science Principles, Data, 17–22% dari ujian pilihan ganda: bilangan biner (2.1), kompresi data (2.2), mengekstrak informasi dari data (2.3), dan memakai program dengan data (2.4).</p>`,
    cam: { target: [ST.count, 0, 0], az: -10, el: 8, dist: 32 }, lit: 'tiles', look: {}, scene: 'count',
    fig: "Menghitung dalam biner",
  },
  {
    kicker: '2.1', title: "Satu pola, banyak makna", sub: "bit dikelompokkan menjadi abstraksi",
    body: `
      <p class="lede">Sebuah <b>byte</b> adalah 8 bit. Sendirian, sebuah byte tidak berarti apa-apa: maknanya bergantung pada apa yang dianggap oleh program yang membacanya.</p>
      <p><b>Abstraksi</b> adalah proses mengurangi kerumitan dengan berfokus pada gagasan utama. Dengan menyembunyikan rincian yang tidak relevan dengan pertanyaan yang dihadapi dan menyatukan rincian yang berkaitan dan berguna, abstraksi memungkinkan kamu memikirkan gagasannya, bukan bit-bitnya.</p>
      <p>Bit dikelompokkan untuk merepresentasikan abstraksi, termasuk (tetapi tidak terbatas pada) <b>bilangan</b>, <b>karakter</b>, dan <b>warna</b>. Gambar ini membaca satu byte, <code>${M.BYTE.bits}</code>, dengan tiga cara:</p>
      <table class="data"><tr><th>dibaca sebagai</th><th>artinya</th></tr>
        <tr><td>bilangan biner</td><td>${M.BYTE.v}</td></tr>
        <tr><td>karakter (kode ASCII dan Unicode ${M.BYTE.v})</td><td>huruf ${M.BYTE.char}</td></tr>
        <tr><td>kecerahan piksel, 0 (hitam) sampai 255 (putih)</td><td>abu-abu tua</td></tr></table>
      <p>Jadi <b>urutan bit yang sama dapat merepresentasikan jenis data yang berbeda dalam konteks yang berbeda</b>. Gambar berwarna biasanya menyimpan tiga bilangan seperti itu untuk setiap piksel, masing-masing untuk merah, hijau, dan biru: 3 byte, 24 bit.</p>`,
    cam: { target: [ST.abstr, 0.2, 0], az: -8, el: 8, dist: 34 }, lit: 'byte', look: {}, scene: 'abstr',
    fig: "Satu byte, tiga bacaan",
  },
  {
    kicker: '2.1', title: "Biner ke desimal", sub: "nilai tempat, bernomor dari 0 di sebelah kanan",
    body: `
      <p class="lede">Basis bilangan, termasuk biner dan desimal, dipakai untuk merepresentasikan data. <b>Desimal</b> (basis 10) hanya memakai angka 0–9; <b>biner</b> (basis 2) hanya memakai 0 dan 1.</p>
      <p>Seperti dalam desimal, <b>posisi</b> sebuah angka menentukan nilainya: nilai numeriknya adalah angka itu dikali <b>nilai tempat</b> posisinya. Nilai tempat adalah basis dipangkatkan posisi, dan posisi diberi nomor mulai dari <b>0 di paling kanan</b>, bertambah 1 ke arah kiri. Dalam desimal, 305 = 3 × 10<sup>2</sup> + 0 × 10<sup>1</sup> + 5 × 10<sup>0</sup>.</p>
      <p>Dalam biner, setiap tempat bernilai dua kali tempat di sebelah kanannya. Untuk <code>${B.bits}</code>:</p>
      ${b2dTable}
      <p>Jumlahkan nilai tempat yang bitnya 1: ${B.terms.join(' + ')} = <b>${B.v}</b>. Bit 0 tidak menambahkan apa-apa. Gambar dibaca dari kiri ke kanan; setiap 1 menjatuhkan nilai tempatnya ke dalam jumlah.</p>`,
    cam: { target: [ST.b2d, 0, 0], az: -8, el: 6, dist: 33 }, lit: 'b2dsum', look: {}, scene: 'b2d',
    fig: `${B.bits} dalam desimal`,
  },
  {
    kicker: '2.1', title: "Desimal ke biner", sub: "ambil nilai tempat terbesar yang muat",
    body: `
      <p class="lede">Untuk menulis bilangan bulat positif dalam biner, bekerjalah dari nilai tempat terbesar ke bawah: bila nilai tempat itu muat dalam sisa, tulis 1 dan kurangkan; bila tidak muat, tulis 0.</p>
      <p>Untuk ${D.v} dengan delapan bit:</p>
      ${d2bTable}
      <p>Jadi ${D.v} = <code>${D.bits}</code>: ${D.steps.filter(s => s.fits).map(s => s.pv).join(' + ')} = ${D.v}. Nol di depan tidak mengubah apa-apa, sehingga <code>${D.bits}</code> dan <code>${D.bits.replace(/^0+/, '')}</code> adalah bilangan yang sama.</p>
      <p>Cara kedua: bagi dengan 2 berulang kali, lalu baca sisa baginya dari yang terakhir ke yang pertama. ${D.div.map(d => `${d.n} ÷ 2 = ${d.q} sisa ${d.r}`).join('; ')}. Dibaca dari bawah ke atas: <code>${D.div.map(d => d.r).reverse().join('')}</code>.</p>
      <p>Pada gambar, batang biru adalah sisa dari ${D.v}; setiap 1 mematahkan nilai tempatnya dari batang dan membuat petaknya menjadi merah.</p>`,
    cam: { target: [ST.d2b, 0, 0], az: -8, el: 6, dist: 33 }, lit: 'd2brem', look: {}, scene: 'd2b',
    fig: `${D.v} dalam biner`,
  },
  {
    kicker: '2.1', title: "n bit, 2ⁿ nilai", sub: "dan membandingkan bilangan biner",
    body: `
      <p class="lede">Satu bit memiliki 2 pola. Setiap bit tambahan menggandakan jumlahnya: setiap pola lama sekali dengan 0 di depan, dan sekali lagi dengan 1. Jadi <b><i>n</i> bit memiliki 2<sup><i>n</i></sup> pola</b>.</p>
      <p>Gambar ini menyusunnya: ${[1, 2, 3, 4].map(n => n > 1 ? `${n} bits, ${M.VALUES(n)}` : `1 bit, ${M.VALUES(1)}`).join('; ')}. Sebuah byte memiliki 2<sup>8</sup> = ${M.VALUES(8)} pola, yaitu bilangan bulat 0 sampai ${M.VALUES(8) - 1}. Bilangan <i>n</i> bit terbesar adalah semuanya 1: 2<sup><i>n</i></sup> − 1.</p>
      <p>Berapa bit yang dibutuhkan agar masing-masing dari ${N26} huruf mendapat polanya sendiri? 2<sup>${M.bitsFor(N26) - 1}</sup> = ${M.VALUES(M.bitsFor(N26) - 1)} terlalu sedikit; 2<sup>${M.bitsFor(N26)}</sup> = ${M.VALUES(M.bitsFor(N26))} cukup: <b>${M.bitsFor(N26)} bit</b>.</p>
      <p><b>Membandingkan dan mengurutkan.</b> Buat kedua bilangan memiliki jumlah bit yang sama (tambahkan nol di depan) dan telusuri dari kiri. Posisi pertama yang berbeda menentukan: bilangan yang memiliki 1 di situ lebih besar, karena satu nilai tempat itu lebih besar daripada seluruh tempat di sebelah kanannya digabungkan (2<sup><i>p</i></sup> &gt; 2<sup><i>p</i></sup> − 1).</p>
      <p><code>${M.CMP.a}</code> dan <code>${M.CMP.b}</code> pertama kali berbeda di posisi ${cmpPos}, tempat ${2 ** cmpPos}, tempat bilangan pertama memiliki 1: ${CA} &gt; ${CB}, apa pun bit sesudahnya.</p>`,
    cam: { target: [ST.double - 0.6, -0.4, 0], az: -8, el: 6, dist: 33 }, lit: 'patterns', look: {}, scene: 'double',
    fig: "Setiap bit menggandakan pola",
  },
  {
    kicker: '2.1', title: "Batas bit yang tetap", sub: "overflow dan galat pembulatan",
    body: `
      <p class="lede">Di banyak bahasa pemrograman, bilangan bulat direpresentasikan dengan jumlah bit yang tetap. Hal itu membatasi rentang nilai bilangan bulat dan perhitungan atasnya, dan dapat menyebabkan <b>overflow</b> atau kesalahan lain.</p>
      <p>Penghitung pada gambar (hipotetis) memiliki ${M.REG.bits} bit: ia menampung 0 sampai ${M.REG.max}. Menambah 1 pada ${M.REG.max} (<code>${M.toBin(M.REG.max, 4)}</code>) membutuhkan bit kelima; bawaannya tidak punya tempat, dan penghitung menunjukkan 0. Itulah overflow.</p>
      <p>Bahasa lain menyediakan abstraksi yang ukuran bilangan bulatnya hanya dibatasi oleh ukuran memori komputer. <b>Bahasa pada lembar referensi ujian termasuk salah satunya</b>: bilangan bulatnya tidak overflow.</p>
      <p>Bilangan riil (dengan bagian pecahan) juga disimpan dalam jumlah bit yang tetap, yang membatasi rentangnya dan perhitungan atasnya serta dapat menyebabkan <b>galat pembulatan</b> dan kesalahan lain: <b>sebagian bilangan riil hanya disimpan sebagai pendekatan</b>. Dengan ${M.FRAC.bits} bit pecahan (pada gambar, hipotetis) hanya kelipatan 1/${2 ** M.FRAC.bits} = ${M.FRAC.q} yang ada; ${M.TENTH.x} disimpan sebagai ${M.TENTH.st}, selisihnya ${M.TENTH.err.toFixed(3)}.</p>
      <p>Bahasa yang sebenarnya memakai jauh lebih banyak bit, sehingga galatnya jauh lebih kecil tetapi tidak hilang: di banyak bahasa, <code>0.1 + 0.2</code> bernilai <code>${M.POINT3}</code>. Batas rentang tertentu untuk bilangan riil berada di luar cakupan kursus dan ujian.</p>`,
    cam: { target: [ST.limits, 0, 0], az: -8, el: 6, dist: 33 }, lit: 'reg', look: {}, scene: 'limits',
    fig: "Overflow dan galat pembulatan",
  },
  {
    kicker: '2.1', title: "Data analog, dicuplik", sub: "pendekatan digital",
    body: `
      <p class="lede"><b>Data analog</b> memiliki nilai yang berubah secara mulus, bukan dalam selang diskret, seiring waktu: nada dan volume musik, warna-warna lukisan, posisi pelari cepat selama perlombaan.</p>
      <p>Komputer menyimpan bit, sehingga hanya dapat mendekati data analog. Memakai data digital untuk mendekati data analog dunia nyata adalah contoh <b>abstraksi</b>.</p>
      <p>Data analog dapat didekati dengan sangat baik secara digital melalui <b>pencuplikan</b>: mengukur nilai sinyal analog pada selang teratur, yang disebut <b>cuplikan</b>. Setiap cuplikan diukur untuk menentukan bit persis yang dibutuhkan untuk menyimpannya.</p>
      <p>Gambar ini mencuplik sinyal mulus yang sama dua kali. Pertama ${PA.n} cuplikan, masing-masing dibulatkan ke salah satu dari ${PA.levels} tingkat (${PA.b} bit): ${PA.n} × ${PA.b} = ${PA.total} bit, anak tangga yang kasar. Lalu ${PB.n} cuplikan pada ${PB.levels} tingkat (${PB.b} bit): ${PB.n} × ${PB.b} = ${PB.total} bit, dan anak tangganya mengikuti kurva lebih dekat (jarak rata-ratanya dari sinyal turun ${pc(1 - PB.err / PA.err)}).</p>
      <p>Lebih banyak cuplikan dan lebih banyak bit per cuplikan memberi pendekatan yang lebih dekat, dan menambah jumlah bit untuk disimpan atau dikirim. Tidak ada jumlah cuplikan terhingga yang membuatnya persis.</p>`,
    cam: { target: [ST.sample, 0, 0], az: -8, el: 6, dist: 35 }, lit: 'samples', look: {}, scene: 'sample',
    fig: "Mencuplik sinyal mulus",
  },
  {
    kicker: '2.2', title: "Kompresi lossless", sub: "lebih kecil, dan kembali persis",
    body: `
      <p class="lede"><b>Kompresi data</b> dapat memperkecil ukuran (jumlah bit) data yang dikirim atau disimpan. Algoritma <b>lossless</b> biasanya dapat memperkecilnya sambil menjamin rekonstruksi data asli secara utuh.</p>
      <p>Baris pada gambar memiliki ${R.before} piksel, masing-masing satu byte: ${R.before} byte (hipotetis). <b>Run-length encoding</b> menyimpan setiap deret satu warna sebagai hitungan dan warna: <code>${R.code}</code>, ${R.runs.length} deret × 2 byte = ${R.after} byte.</p>
      <p>Dekode menuliskan ${R.runs.map(r => `${r.n} ${M.COLOUR[r.c]}`).join(', ')}: persis baris aslinya, piksel demi piksel. Tidak ada yang hilang, jadi <b>bit yang lebih sedikit belum tentu berarti informasi yang lebih sedikit</b>.</p>
      <p>Besarnya pengurangan ukuran bergantung pada <b>banyaknya redundansi</b> dalam data asli dan <b>algoritma kompresi</b> yang dipakai. Deret panjang terkompresi dengan baik. Baris yang berganti warna setiap piksel (<code>${R.alt.slice(0, 6)}…</code>) memiliki ${R.alt.length} deret sepanjang 1: setelah disandikan, ia memakai ${R.altAfter} byte, lebih banyak daripada ${R.alt.length} byte semula.</p>`,
    cam: { target: [ST.rle, 0, 0], az: -8, el: 6, dist: 33 }, lit: 'runs', look: {}, scene: 'rle',
    fig: "Run-length encoding",
  },
  {
    kicker: '2.2', title: "Kompresi lossy", sub: "lebih kecil lagi, tetapi hanya pendekatan",
    body: `
      <p class="lede">Algoritma <b>lossy</b> dapat mengurangi jumlah bit yang disimpan atau dikirim secara signifikan, tetapi hanya memungkinkan rekonstruksi <b>pendekatan</b> dari data asli.</p>
      <p>${L.v.length} piksel pada gambar (kecerahan hipotetis, satu byte masing-masing) hanya menyimpan rata-rata tiap pasangan: ${L.kept.length} byte, setengah ukuran semula. Dekode memberi setiap piksel rata-rata pasangannya: ${L.changed} dari ${L.v.length} kembali berbeda, hingga selisih ${L.maxErr}. Bayangan abu-abu adalah data aslinya, dan tidak ada apa pun dalam ${L.kept.length} byte itu yang dapat mengembalikannya: pasangan ${L.v[0]}, ${L.v[1]} dan ${L.kept[0]}, ${L.kept[0]} sama-sama berrata-rata ${L.kept[0]}.</p>
      <p>Algoritma lossy biasanya dapat mengurangi jumlah bit <b>lebih banyak</b> daripada yang lossless. Mana yang dipilih bergantung pada situasinya:</p>
      <table class="data"><tr><th>yang paling penting</th><th>biasanya dipilih</th></tr>
        <tr><td>kualitas, atau kemampuan merekonstruksi data asli secara persis (berkas program, dokumen teks)</td><td>lossless</td></tr>
        <tr><td>memperkecil ukuran data atau waktu pengiriman (video streaming lewat koneksi lambat)</td><td>lossy</td></tr></table>`,
    cam: { target: [ST.lossy, 0.4, 0], az: -8, el: 6, dist: 33 }, lit: 'approx', look: {}, scene: 'lossy',
    fig: "Merata-ratakan pasangan piksel",
  },
  {
    kicker: '2.3', title: "Informasi dari data", sub: "pola, dan yang tidak dibuktikannya",
    body: `
      <p class="lede"><b>Informasi</b> adalah kumpulan fakta dan pola yang diekstrak dari data. Data memberi peluang untuk mengenali tren, membuat hubungan, dan menyelesaikan masalah.</p>
      <p>Gambar ini memplot ${C.n} hari hipotetis di sebuah kota pantai: es krim yang terjual terhadap kasus kulit terbakar. Saat yang satu naik, yang lain ikut naik: <b>korelasi</b> yang kuat (koefisien korelasi <i>r</i> = ${C.r.toFixed(2)}; 1 berarti garis lurus sempurna).</p>
      <p>Es krim tidak menyebabkan kulit terbakar. Warnai hari-hari menurut suhunya dan alasannya terlihat: ${C.hotN} hari panas (merah, ${C.hot} °C atau lebih) membawa lebih banyak es krim dan lebih banyak sinar matahari. <b>Korelasi yang ditemukan dalam data belum tentu menunjukkan adanya hubungan sebab-akibat</b>; dibutuhkan penelitian tambahan untuk memahami sifat pasti hubungannya.</p>
      <p>Di sini catatan penjualan saja tidak bisa menunjukkannya. Sering kali satu sumber tidak memuat data yang dibutuhkan untuk menarik kesimpulan, dan data dari beberapa sumber (penjualan, kunjungan klinik, catatan cuaca) harus <b>digabungkan</b>.</p>`,
    cam: { target: [ST.corr, 0, 0], az: -8, el: 6, dist: 33 }, lit: 'points', look: {}, scene: 'corr',
    fig: "Berkorelasi, bukan sebab-akibat",
  },
  {
    kicker: '2.3', title: "Metadata", sub: "data tentang data",
    body: `
      <p class="lede"><b>Metadata</b> adalah data tentang data. Fotonya adalah datanya; metadatanya dapat mencakup tanggal pembuatan, ukuran berkas, dimensi, dan tag-nya.</p>
      <p><b>Perubahan dan penghapusan pada metadata tidak mengubah data utama.</b> Pada gambar, tag “sunset” dihapus; tidak satu pun dari ${Mt.w * Mt.h} piksel berubah.</p>
      <p>Metadata dipakai untuk <b>menemukan, mengatur, dan mengelola</b> informasi: pustaka foto dapat mendaftar setiap foto yang diambil pada ${Mt.date}, atau setiap foto bertag “beach”, tanpa melihat satu piksel pun. Metadata meningkatkan efektivitas pemakaian data dengan memberi informasi tambahan, dan memungkinkan data distrukturkan dan diatur.</p>
      <p>Dalam ujian, sebuah skenario memberikan data dan metadata yang dikumpulkan lalu bertanya apa yang dapat ditemukan. Tanyakan apa yang dicatat tiap bidang. Pustaka yang hanya memiliki tanggal dan tag dapat menjawab “berapa foto yang diambil pada bulan Juni?” tetapi tidak “di mana foto ini diambil?”: tidak ada bidang yang mencatat tempat.</p>`,
    cam: { target: [ST.meta, 0.2, 0], az: -8, el: 6, dist: 33 }, lit: 'tag', look: {}, scene: 'meta',
    fig: "Sebuah foto dan metadatanya",
  },
  {
    kicker: '2.3', title: "Membersihkan data", sub: "seragam, tanpa mengubah maknanya",
    body: `
      <p class="lede">Himpunan data menimbulkan tantangan berapa pun ukurannya: perlunya <b>membersihkan</b> data, data yang <b>tidak lengkap</b>, data yang <b>tidak valid</b>, dan perlunya <b>menggabungkan</b> sumber data. Kemampuan memproses data bergantung pada kemampuan pengguna dan alat mereka.</p>
      <p>Bergantung pada cara data dikumpulkan, data mungkin tidak seragam. Saat pengguna mengetik di kolom isian bebas, cara mereka menyingkat, mengeja, atau menulis huruf kapital berbeda-beda dari pengguna ke pengguna. Formulir pendaftaran pada gambar (hipotetis) memiliki ${Cl.before} ejaan berbeda untuk ${Cl.after} kota.</p>
      <p><b>Pembersihan</b> membuat data seragam tanpa mengubah maknanya, dengan mengganti semua singkatan, ejaan, dan huruf kapital yang setara dengan kata yang sama: ${Cl.changed} entri ditulis ulang, dan ${Cl.before} ejaan menjadi ${Cl.after}. Sekarang program yang menghitung pendaftar per kota menghitung dengan benar.</p>
      <p>Pembersihan tidak dapat mengarang apa yang hilang. Satu baris tidak memiliki usia (tidak lengkap) dan satu baris berisi ${Cl.rows.find(r => Cl.flag(r) === 'invalid')[1]} (tidak valid); keduanya ditandai, untuk diperiksa atau dikeluarkan dari analisis, bukan ditebak.</p>`,
    cam: { target: [ST.clean, -0.2, 0], az: -8, el: 6, dist: 33 }, lit: 'table', look: {}, scene: 'clean',
    fig: "Membersihkan formulir isian bebas",
  },
  {
    kicker: '2.3', title: "Bias dan skala", sub: "lebih banyak data bukan berarti data lebih baik",
    body: `
      <p class="lede">Masalah <b>bias</b> sering ditimbulkan oleh jenis atau sumber data yang dikumpulkan. <b>Bias tidak hilang hanya dengan mengumpulkan lebih banyak data.</b></p>
      <p>Jajak pendapat pada gambar (hipotetis) hanya menjangkau sisi kiri populasi, misalnya pembaca satu situs web. Pada seluruh populasi, ${pc(Bi.pop)} berpendapat merah. Setelah ${half} jawaban, jajak pendapat menyatakan ${pc(M.biasShare(half))}; setelah ${Bi.max}, ${pc(M.biasShare(Bi.max))}. Jawaban dua kali lipat, gambaran salah yang sama, karena setiap jawaban berasal dari sumber tak representatif yang sama.</p>
      <p>Ukuran tetap penting: ukuran himpunan data memengaruhi jumlah informasi yang dapat diekstrak darinya. Namun <b>himpunan data besar sulit diproses dengan satu komputer</b> dan mungkin membutuhkan <b>sistem paralel</b>, banyak prosesor yang mengerjakan bagian-bagian data sekaligus.</p>
      <p><b>Skalabilitas</b> sistem merupakan pertimbangan penting saat bekerja dengan himpunan data, karena kapasitas komputasi suatu sistem memengaruhi cara himpunan data diproses dan disimpan.</p>`,
    cam: { target: [ST.bias, -0.2, 0], az: -8, el: 8, dist: 32 }, lit: 'reach', look: {}, scene: 'bias',
    fig: "Jajak pendapat yang hanya menjangkau sebagian",
  },
  {
    kicker: '2.4', title: "Menyaring dan mengubah bentuk", sub: "program yang memproses daftar",
    body: `
      <p class="lede">Program dapat dipakai untuk memproses data guna memperoleh informasi. <b>Alat pencarian</b> berguna untuk menemukan informasi secara efisien, dan <b>sistem penyaringan data</b> adalah alat penting untuk menemukan informasi dan mengenali pola dalam data.</p>
      <p><b>Penyaringan</b> hanya mempertahankan elemen yang memenuhi suatu kondisi, seperti hanya menyimpan bilangan positif dari sebuah daftar, atau hanya siswa yang mendaftar band:</p>
      ${code(M.FILTER_CODE)}
      <p>Gambar ini menjalankannya dengan baris yang sedang berjalan berwarna merah. Setiap <code>n</code> diuji; hanya yang memenuhi <code>n &gt; 0</code> yang ditambahkan. <code>positives</code> berakhir sebagai ${list(F.out)}; 0 tidak disimpan, karena <code>0 &gt; 0</code> bernilai false.</p>
      <p><b>Mengubah bentuk</b> mengubah setiap elemen, seperti menggandakan setiap elemen dalam daftar, atau menambahkan email orang tua ke setiap catatan siswa. Dengan <code>doubled ← []</code> lebih dulu:</p>
      ${code(M.DOUBLE_CODE)}
      <p><code>doubled</code> berakhir sebagai ${list(F.doubled)}. Wawasan bisa datang dari menerjemahkan dan mengubah bentuk data, dan <b>pola dapat muncul saat data diubah bentuknya</b> memakai program. Programmer juga memakai program untuk menyaring dan membersihkan data.</p>`,
    cam: { target: [ST.filter - 0.1, 0.4, 0], az: -6, el: 4, dist: 37 }, lit: 'data', look: {}, scene: 'filter',
    fig: "Menyaring sebuah daftar",
  },
  {
    kicker: '2.4', title: "Menggabungkan dan memvisualisasikan", sub: "satu bilangan dari banyak, dan sebuah diagram",
    body: `
      <p class="lede"><b>Menggabungkan atau membandingkan</b> data mereduksi banyak nilai menjadi satu jawaban: menjumlahkan daftar bilangan, atau mencari siswa dengan IPK tertinggi. <b>Visualisasi</b> menampilkan himpunan data sebagai diagram, grafik, atau representasi visual lainnya.</p>
      <p>Sebuah klub mencatat pendaftaran selama ${Ch.weeks.length} minggu (hipotetis): <code>signups ← ${list(Ch.weeks)}</code>.</p>
      ${code(M.CHART_CODE)}
      <p>Program ini menampilkan <code>${Ch.total} ${Ch.most}</code>: ${Ch.weeks.length} minggu, ${Ch.total} pendaftar secara keseluruhan, ${Ch.most} pada minggu terbaik. <code>most</code> dimulai dari <code>signups[1]</code>, nilai pertama, bukan 0, sehingga tetap bekerja walau semua nilai negatif. Saat berjalan, gambar menggambar setiap minggu sebagai batang: diagram terbentuk seiring data dibaca.</p>
      <p>Tabel, diagram, teks, dan alat visual lain dapat dipakai untuk mengomunikasikan wawasan dan pengetahuan yang diperoleh dari data. Program seperti <b>spreadsheet</b> membantu mengatur dan menemukan tren dalam informasi secara efisien.</p>
      <p>Program dipakai secara <b>iteratif dan interaktif</b>: lihat diagramnya, ajukan pertanyaan baru, saring atau ubah bentuk lagi. Menggabungkan sumber data, <b>pengelompokan</b> data (mengelompokkan item yang mirip) dan <b>klasifikasi</b> data (memilah item ke dalam kategori) adalah bagian dari memakai program untuk memperoleh wawasan dan pengetahuan dari data.</p>`,
    cam: { target: [ST.chart - 0.5, 0, 0], az: -6, el: 4, dist: 38 }, lit: 'bars', look: {}, scene: 'chart',
    fig: "Sebuah total, yang terbanyak, dan sebuah diagram",
  },
];

export const PLATES = {
  rail: { text: "Dalam biner, setiap posisi bernilai dua kali posisi di sebelah kanannya: 2<sup>0</sup> = 1 di kanan, sampai 2<sup>7</sup> = 128 di kiri sebuah byte.", facts: () => [['places', M.PV(8).join(', ')], ["jumlah kedelapan-nya", M.VALUES(8) - 1]] },
  tiles: { text: "Delapan bit, satu byte. Saat menghitung naik, bit paling kanan berbalik di setiap langkah; 1 yang berubah menjadi 0 membawa ke tempat berikutnya, sehingga bawaan merambat ke kiri.", facts: s => { const c = M.countAt(M.U(s, 'count')); return [['bits', M.toBin(c.v, 8)], ['value', c.v], ["bit yang berbalik", [...M.toBin(c.v ^ c.prev, 8)].filter(b => b === '1').length]]; } },
  value: { text: "Nilai desimal adalah jumlah nilai tempat yang bitnya 1: data yang sama, diterjemahkan agar bisa dibaca orang.", facts: s => { const c = M.countAt(M.U(s, 'count')); return [['binary', M.toBin(c.v, 8)], ['decimal', c.v]]; } },
  byte: { text: "Delapan bit. Pola itu sendiri tidak menyatakan apakah ia bilangan, huruf, atau warna: program yang membacanyalah yang menentukan.", facts: () => [['bits', M.BYTE.bits], ['bytes', 1]] },
  asnum: { text: "Dibaca dengan nilai tempat biner, byte itu adalah bilangan bulat.", facts: () => [['value', `${M.PV(8).filter((_, i) => M.BYTE.bits[i] === '1').join(' + ')} = ${M.BYTE.v}`]] },
  aschar: { text: "Kode karakter memberi setiap karakter sebuah bilangan. Dalam ASCII, dan dalam Unicode yang memperluasnya, kode untuk huruf kapital A adalah 65.", facts: () => [['code', M.BYTE.v], ['character', M.BYTE.char]] },
  ascol: { text: "Dibaca sebagai kecerahan dari 0 (hitam) sampai 255 (putih), byte itu adalah satu piksel abu-abu. Piksel berwarna biasanya memakai tiga byte: merah, hijau, dan biru.", facts: () => [['brightness', `${M.BYTE.v} dari 255`]] },
  b2dbits: { text: "Bilangan biner yang sedang diubah. Posisi diberi nomor mulai dari 0 di kanan.", facts: () => [['bits', B.bits], ["bit 1", B.terms.length]] },
  reader: { text: "Satu posisi dalam satu waktu: bit dikali nilai tempatnya. Bit 0 tidak menyumbang apa-apa.", facts: s => { const c = M.scanAt(M.U(s, 'b2d')); return c.i >= 0 && c.i < 8 ? [['position', 7 - c.i], ["nilai tempat", M.PV(8)[c.i]], ['bit', B.bits[c.i]]] : [['position', '—']]; } },
  b2dsum: { text: "Nilai desimalnya: nilai tempat dari bit 1, dijumlahkan.", facts: s => { const c = M.scanAt(M.U(s, 'b2d')); return [["jumlah sejauh ini", M.b2dSum(c.i, c.p)], ['final', B.v]]; } },
  d2bbits: { text: "Bit yang sedang ditulis, dari nilai tempat terbesar ke bawah.", facts: s => { const c = M.scanAt(M.U(s, 'd2b')); return [["sudah ditulis", D.bits.slice(0, Math.max(0, Math.min(8, c.i + (c.p > 0.6 ? 1 : 0))))], ['result', D.bits]]; } },
  d2brem: { text: "Yang masih harus ditulis. Setiap nilai tempat yang muat diambil darinya; saat mencapai 0, semua bit yang tersisa adalah 0.", facts: s => { const c = M.scanAt(M.U(s, 'd2b')); return [['remaining', M.d2bRem(c.i, c.p)], ["dimulai dari", D.v]]; } },
  patterns: { text: "Setiap pola 1, 2, 3, dan 4 bit. Setiap kolom adalah kolom sebelumnya dua kali, sekali dengan 0 di depan dan sekali dengan 1, sehingga jumlahnya berlipat dua.", facts: () => [1, 2, 3, 4].map(n => [n > 1 ? `${n} bits` : "1 bit", `${M.VALUES(n)} patterns`]) },
  reg: { text: `Penghitung hipotetis dengan ${M.REG.bits} bit tetap: nilai 0 sampai ${M.REG.max}, tidak lebih.`, facts: s => { const r = M.regAt(M.U(s, 'limits')); return [['bits', M.toBin(r.v, 4)], ['value', r.v], ['largest', M.REG.max]]; } },
  nobit: { text: `${M.REG.max} + 1 = ${M.REG.max + 1} membutuhkan bit kelima. Bit itu tidak ada, sehingga bawaannya hilang dan penghitung menunjukkan 0: overflow.`, facts: () => [[`${M.REG.max} + 1 membutuhkan`, `${M.toBin(M.REG.max + 1, 5)} (5 bit)`], ['stored', M.toBin(0, 4)]] },
  fline: { text: `Dengan ${M.FRAC.bits} bit pecahan, hanya kelipatan ${M.FRAC.q} yang dapat disimpan, yaitu tanda-tanda pada skala.`, facts: () => [['step', M.FRAC.q], ["nilai dari 0 sampai 1", 2 ** M.FRAC.bits + 1]] },
  ftrue: { text: "Bilangan riil yang ingin kita simpan.", facts: s => [["nilai sebenarnya", M.fracX(M.U(s, 'limits')).toFixed(4)]] },
  fstored: { text: "Nilai terdekat yang dapat ditampung bit. Selisihnya adalah galat pembulatan.", facts: s => { const x = M.fracX(M.U(s, 'limits')); return [['stored', M.stored(x).toFixed(3)], ["galat pembulatan", Math.abs(M.stored(x) - x).toFixed(4)]]; } },
  wave: { text: "Sinyal analog: nilainya berubah secara mulus, tanpa anak tangga.", facts: () => [['kind', 'analog']] },
  samples: { text: "Cuplikan: sinyal yang diukur pada selang teratur, masing-masing dibulatkan ke tingkat terdekat yang diizinkan bit. Anak tangga itu adalah pendekatan digitalnya.", facts: s => { const P = M.PASSES[M.sampleAt(M.U(s, 'sample')).k]; return [['samples', P.n], ["bit per cuplikan", P.b], ['levels', P.levels], ["total bit", P.total]]; } },
  scanner: { text: "Pencuplik mengambil satu pengukuran per selang, pada langkah teratur.", facts: s => { const P = M.PASSES[M.sampleAt(M.U(s, 'sample')).k]; return [['interval', `1/${P.n} dari sinyal`]]; } },
  row: { text: `${R.before} piksel, satu byte masing-masing (hipotetis). Deret panjang satu warna adalah redundansi yang dapat dihilangkan kompresi.`, facts: () => [['pixels', R.before], ['bytes', R.before]] },
  runs: { text: "Setiap deret disimpan sebagai hitungan dan warna. Dekode mengulang setiap warna sebanyak hitungannya: persis baris aslinya.", facts: () => [['encoded', R.code], ['bytes', R.after], ['lossless', 'yes']] },
  lbase: { text: "Piksel dalam satu baris; tinggi batang adalah kecerahan piksel.", facts: () => [['pixels', L.v.length]] },
  orig: { text: "Kecerahan aslinya, disimpan di sini hanya sebagai bayangan abu-abu untuk dibandingkan. Data terkompresi tidak lagi menyimpannya.", facts: () => [['values', L.v.join(', ')]] },
  approx: { text: "Satu rata-rata disimpan per pasangan; setelah didekode, kedua piksel dalam pasangan mendapat rata-rata itu.", facts: () => [['stored', L.kept.join(', ')], ['bytes', `${L.v.length} → ${L.kept.length}`], ["piksel berubah", L.changed], ["perubahan terbesar", L.maxErr]] },
  points: { text: `${C.n} hari hipotetis. Hari merah bersuhu ${C.hot} °C atau lebih panas, hari biru lebih sejuk.`, facts: s => [["hari ditampilkan", M.corrAt(M.U(s, 'corr')).k], ["hari panas", C.hotN]] },
  trend: { text: "Tren: lebih banyak es krim, lebih banyak kulit terbakar. Sebuah korelasi, bukan penyebab: panaslah yang mendorong keduanya.", facts: () => [['r', C.r.toFixed(2)]] },
  image: { text: "Data utama: piksel-piksel foto.", facts: () => [['pixels', Mt.w * Mt.h], ["data piksel", `${Mt.bytes} byte (3 per piksel)`]] },
  tag: { text: "Data tentang foto: nama, tanggal, ukuran, dan tag-nya. Mengubah atau menghapusnya tidak menyentuh piksel.", facts: s => [['tags', M.metaAt(M.U(s, 'meta')).edit < 0.5 ? Mt.tags0 : Mt.tags1], ["piksel berubah", 0]] },
  table: { text: "Entri yang diketik di kolom isian bebas: kota yang sama dieja, disingkat, dan ditulis kapital dengan beberapa cara.", facts: s => { const n = Math.min(Cl.rows.length, Math.floor(M.cleanAt(M.U(s, 'clean')).done + 0.5)); return [["baris dibersihkan", `${n} of ${Cl.rows.length}`], ["ejaan sebelumnya", Cl.before], ['after', Cl.after]]; } },
  flags: { text: "Nilai yang hilang (tidak lengkap) dan nilai yang mustahil (tidak valid). Pembersihan menandainya; tidak mengarang nilai.", facts: () => Cl.rows.filter(r => Cl.flag(r)).map(r => [r[0], `usia “${r[1]}”: ${Cl.flag(r)}`]) },
  sweep: { text: "Proses pembersihan mengganti setiap ejaan yang setara dengan satu kata standar. Maknanya tidak berubah.", facts: () => [["entri ditulis ulang", Cl.changed]] },
  pop: { text: "Seluruh populasi (hipotetis). Setiap titik adalah seseorang; merah dan biru adalah dua pendapat.", facts: () => [['people', Bi.dots.length], ['red', pc(Bi.pop)]] },
  reach: { text: "Satu-satunya orang yang dapat dijangkau jajak pendapat. Sebanyak apa pun yang menjawab, sampelnya berasal dari sumber yang sama, sehingga biasnya tetap.", facts: s => { const n = M.biasAt(M.U(s, 'bias')).n; return [['answers', n], ["merah dalam jawaban", n ? pc(M.biasShare(n)) : '—'], ["merah dalam populasi", pc(Bi.pop)]]; } },
  data: { text: "Daftar yang sedang disaring. FOR EACH mengunjungi itemnya secara berurutan, dari pertama sampai terakhir.", facts: s => { const a = M.filterAt(M.U(s, 'filter')); return [['data', list(F.data)], ['n', a.i >= 0 ? neg(F.data[a.i]) : '—']]; } },
  out: { text: "Hasilnya: hanya item yang n > 0-nya bernilai true, dalam urutan aslinya.", facts: s => [['positives', list(F.out.slice(0, M.filterAt(M.U(s, 'filter')).n))]] },
  nvar: { text: "Variabel perulangan: setiap item data secara bergiliran, salinan nilainya.", facts: s => { const a = M.filterAt(M.U(s, 'filter')); return [['n', a.i >= 0 ? neg(F.data[a.i]) : '—']]; } },
  bars: { text: "Diagram: satu batang per minggu, digambar saat program membaca tiap nilai.", facts: s => [["minggu digambar", Math.floor(M.chartAt(M.U(s, 'chart')).bars)], ['data', list(Ch.weeks)]] },
  most: { text: "Nilai terbesar yang terlihat sejauh ini. Setiap nilai baru dibandingkan dengannya dan menggantikannya jika lebih besar.", facts: s => [['most', Ch.weeks[M.chartAt(M.U(s, 'chart')).best]]] },
  vars: { text: "total menjumlahkan setiap nilai; most menyimpan yang terbesar. Dua cara menggabungkan banyak nilai menjadi satu.", facts: s => { const a = M.chartAt(M.U(s, 'chart')); return [['total', a.total], ['most', Ch.weeks[a.best]]]; } },
};
