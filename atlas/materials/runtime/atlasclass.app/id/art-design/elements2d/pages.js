// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const pc = x => `${Math.round(100 * x)}%`;
const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const K = k => M.KEYS.find(x => x.key === k);
const rng = k => { const [a, b] = M.rangeOf(M.KEYS.findIndex(x => x.key === k)); return `${a}–${b}`; };

export const PAGES = [
  {
    kicker: "Bab 1", title: "Unsur desain 2D", sub: "bagian-bagian penyusun setiap karya datar",
    body: `
      <p class="lede">Karya 2D ada di atas permukaan datar: selembar kertas, kanvas, cetakan, layar, foto, tata letak halaman. Segala sesuatu di dalamnya dibangun dari daftar bagian yang pendek, yaitu <b>unsur</b>.</p>
      <p>Gambar ini membangun beberapa unsur pertama dari ketiadaan. <b>Titik</b> menandai satu posisi. Digerakkan, ia meninggalkan <b>garis</b>. Ditutup, garis itu membatasi sebuah <b>bentuk</b>. Diisi, bentuk itu mendapat <b>nilai</b>, tingkat terang atau gelap (di sini tingkat ${M.INTRO.valueStep} dari skala ${M.STEPS} tingkat). Unsur lainnya mengikuti cara yang sama: bidang dan lapisan, bentuk tersirat, tekstur, ruang, opasitas dan transparansi, serta waktu.</p>
      <p>Pada portofolio AP Seni dan Desain 2D tidak ada ujian tertulis. Penilai menilai gambarmu, dan satu hal yang mereka cari di setiap gambar adalah <b>bukti visual keterampilan 2D</b>: unsur dan prinsip yang diterapkan dengan kendali dan sengaja. Bab ini membahas unsur; Bab 2 adalah prinsip yang menata unsur-unsur itu, dan warna punya babnya sendiri.</p>
      <p>Tujuan bab ini adalah kosakata kerja: melihat tiap unsur dalam sebuah karya, menamainya dengan tepat, dan menjelaskan apa yang dilakukannya di sana, yang juga akan diminta dari pernyataan tertulismu dan kritik gurumu.</p>
    `,
    cam: { target: [ST.intro, 3.4, 0], az: -6, el: 8, dist: 34 }, lit: 'line0', look: {}, scene: 'intro',
    fig: "Titik, garis, bentuk, nilai",
  },
  {
    kicker: '1.1', title: "Yang dinilai penilai", sub: "keterampilan 2D: unsur, prinsip, dan empat tingkat",
    body: `
      <p class="lede">College Board mendefinisikan keterampilan 2D sebagai “the application of two-dimensional elements and principles.” Daftarnya adalah kosakata seluruh kursus.</p>
      <ul>
        <li><b>Unsur</b> (${M.ELEMENTS.length}): ${M.ELEMENTS.map(e => e.name).join(', ')}.</li>
        <li><b>Prinsip</b> (${M.PRINCIPLES.length}): kesatuan, variasi, irama, gerak, proporsi, skala, keseimbangan, penekanan, kontras, pengulangan, hubungan figur/latar, koneksi, juxtaposisi (penjajaran), hierarki.</li>
      </ul>
      <p>Unsur adalah bagian-bagiannya; prinsip adalah cara bagian-bagian itu ditata. Garis diagonal adalah unsur; gerak yang dikirimkannya melintasi halaman adalah prinsip yang sedang bekerja.</p>
      <p>Kedua bagian portofolio menilai keterampilan ini. Dalam Sustained Investigation (${pc(M.PORTFOLIO.si)} dari skor, ${M.PORTFOLIO.siImages} gambar) keterampilan ini adalah baris D rubrik, dinilai 1 sampai 3; dalam Selected Works (${pc(M.PORTFOLIO.sw)}, ${M.PORTFOLIO.swWorks} karya) keterampilan ini adalah kriteria B dari satu skor holistik 1 sampai 5. Rubrik menggambarkan keterampilan dengan empat kata, dan daftar istilahnya mendefinisikan masing-masing:</p>
      ${tbl(['level', 'means'], M.LEVELS.map(l => [l.name, l.means]))}
      <p>Aturan keputusan baris D: jika tidak ada karya yang menunjukkan keterampilan baik (cakap), 1 poin; jika sebagian menunjukkan keterampilan baik tetapi tak ada yang mahir, 2 poin; jika sebagian menunjukkan keterampilan mahir, 3 poin hanya bila karya-karya di seluruh bagian menunjukkan rentang keterampilan baik sampai mahir, dan 2 bila tidak. Keterampilan dinilai dari gambar saja: penilai mencari bukti visual, jadi bukti itu harus terlihat dalam karya, tidak hanya dijelaskan.</p>
    `,
    cam: { target: [ST.vocab + 3.2, 3.6, 0], az: -4, el: 6, dist: 62 }, lit: 'now', look: {}, scene: 'vocab',
    fig: "Kosakata keterampilan 2D",
  },
  {
    kicker: '1.2', title: "Titik", sub: "sebuah posisi; deretan titik; titik yang menggumpal menjadi tona",
    body: `
      <p class="lede"><b>Titik</b> adalah unsur paling sederhana: satu posisi pada bidang gambar, biasanya dibuat terlihat sebagai noktah atau goresan kecil.</p>
      <p>Sendirian, titik adalah fokus. Letaknya penting: di dekat pusat format ia terasa mantap; di dekat tepi atau sudut ia menarik mata ke sana dan menciptakan ketegangan dengan tepi. Titik merah pada gambar berkeliling di bingkainya untuk menunjukkan bahwa posisi, bukan ukuran, itulah titik.</p>
      <p>Titik juga bekerja berkelompok:</p>
      <ul>
        <li><b>Titik berderet</b> menyiratkan garis. ${M.ROW_N} titik di bingkai tengah tak pernah bersentuhan, namun mata menyambungnya menjadi lengkung. Itulah garis tersirat (halaman 1.3).</li>
        <li><b>Titik yang menggumpal</b> membentuk tona. Dalam <b>teknik titik (stippling)</b>, nilai berasal dari kerapatan titik: makin berdekatan, makin gelap area itu terbaca. Bingkai kanan terisi ${M.STIP.n} titik, jarang di kiri dan rapat di kanan, dan gradasi dari terang ke gelap muncul tanpa satu pun goresan abu-abu.</li>
      </ul>
      <p>Gagasan yang sama berjalan dalam percetakan dan layar. Cetakan halftone membangun gambar dari titik-titik berbagai ukuran, dan citra digital adalah kisi piksel, masing-masing titik dengan satu nilai. Dilihat dari cukup jauh, titik berhenti menjadi titik dan menjadi area, nilai, dan tekstur.</p>
    `,
    cam: { target: [ST.point, 3.0, 0], az: -4, el: 6, dist: 46 }, lit: 'stipple', look: {}, scene: 'point',
    fig: "Sebuah titik, sederet titik, sebuah tona",
  },
  {
    kicker: '1.3', title: "Garis", sub: "nyata, tersirat, kontur, dan gestur",
    body: `
      <p class="lede"><b>Garis</b> adalah titik yang bergerak: jalur dengan panjang dan arah, jauh lebih panjang daripada lebarnya. Garis menggambarkan tepi, memandu mata, dan membawa perasaan.</p>
      <ul>
        <li><b>Garis nyata</b> benar-benar ada: goresan menerus dari pensil, tinta, benang, goresan vektor, tepi potongan.</li>
        <li><b>Garis tersirat</b> tidak digambar tetapi terbaca. Garis putus-putus dengan celah, deretan titik, tepi bentuk terpisah yang sejajar, atau arah tatapan sosok atau tangan yang menunjuk: mata menutup celahnya dan tetap mengikuti garisnya. Pada gambar, garis putus-putus muncul, lalu garis yang dilengkapi mata memudar masuk.</li>
        <li><b>Garis kontur</b> mengikuti tepi sebuah bentuk, luar dan dalam, perlahan dan akurat. Kontur buta digambar tanpa melihat kertas; garis kontur silang berlari melintasi permukaan untuk menggambarkan lengkungnya.</li>
        <li><b>Garis gestur</b> cepat dan longgar. Ia menangkap gerak, bobot, dan pose, bukan tepi yang tepat, sering dalam hitungan detik.</li>
      </ul>
      <p>Jenis-jenis ini bisa tumpang tindih: garis nyata mungkin juga sebuah kontur. Untuk portofolio, yang dihitung adalah kendali: garis yang dipilih karena apa yang dilakukannya, dan melakukannya secara konsisten di seluruh karya.</p>
    `,
    cam: { target: [ST.lines, 3.0, 0], az: -4, el: 6, dist: 52 }, lit: 'implied', look: {}, scene: 'lines',
    fig: "Empat jenis garis",
  },
  {
    kicker: '1.3', title: "Berat, kualitas, dan arah garis", sub: "tebal dan tipis, halus dan bergerigi, datar dan diagonal",
    body: `
      <p class="lede">Dua garis sepanjang jalur yang sama bisa berkata hal yang berbeda. Berat, kualitas, dan arahnya membawa perbedaan itu.</p>
      <p><b>Berat garis</b> adalah seberapa tebal dan gelap sebuah garis. Dengan pensil, kuas, atau stilus peka tekanan, ia mengikuti tekanan: pada gambar, pena menekan ringan di ujung dan penuh di tengah, dan goresan menebal dari setengah lebar ${M.W.min} menjadi ${M.W.max} (satuan gambar). Berat yang bervariasi bisa menyiratkan cahaya dan bayangan (lebih tipis di tepi yang terkena cahaya, lebih berat di sisi bayangan dan di tempat bentuk bertumpuk) dan bisa mendorong garis maju atau mundur.</p>
      <p><b>Kualitas garis</b> adalah watak garis: halus atau bergerigi, menerus atau terputus, yakin atau ragu, mekanis atau digambar tangan. Garis bergerigi terbaca tegang, yang halus terbaca tenang.</p>
      <p><b>Arah</b> membawa perasaannya sendiri:</p>
      ${tbl(['direction', "cenderung terbaca sebagai"], Object.entries(M.DIR))}
      <p>Garis merah pada gambar berputar setengah putaran: horizontal, melewati diagonal, tegak, dan kembali. Diagonal adalah alasan komposisi dengan bentuk-bentuk miring terasa aktif; Bab 2 melanjutkannya sebagai gerak.</p>
    `,
    cam: { target: [ST.weight, 2.4, 0], az: -4, el: 6, dist: 48 }, lit: 'stroke', look: {}, scene: 'weight',
    fig: "Tekanan menjadi berat garis",
  },
  {
    kicker: '1.4', title: "Bentuk", sub: "geometris dan organik",
    body: `
      <p class="lede"><b>Bentuk</b> (shape) adalah area datar yang tertutup: punya tinggi dan lebar tetapi tidak punya kedalaman. Sebuah garis bisa membatasinya, atau perubahan nilai, warna, atau tekstur.</p>
      <ul>
        <li><b>Bentuk geometris</b> teratur dan terukur: lingkaran, persegi, segitiga, persegi panjang. Terbaca sebagai buatan, tertata, dan presisi, dan memenuhi logo, papan petunjuk, dan arsitektur.</li>
        <li><b>Bentuk organik</b> tak beraturan dan mengalir bebas, seperti daun, awan, genangan, atau tubuh. Terbaca alami, lembut, atau hidup.</li>
      </ul>
      <p>Gambar ini melonggarkan satu persegi menjadi garis luar bebas dan kembali lagi. Tak ada yang berubah selain tepinya, namun watak bentuk itu berubah sepenuhnya. Bentuk juga bisa <b>abstrak</b> (disederhanakan dari sesuatu yang nyata) atau <b>nonobjektif</b> (tidak berdasar pada apa pun yang terlihat).</p>
      <p>Mengontraskan kedua jenis dalam satu karya adalah strategi umum: bingkai geometris yang tegas di sekeliling bentuk organik, atau satu bentuk organik dalam kisi persegi panjang, tempat yang berbeda sendiri menjadi titik fokus.</p>
    `,
    cam: { target: [ST.shape, 3.2, 0], az: -4, el: 6, dist: 44 }, lit: 'morph', look: {}, scene: 'shape',
    fig: "Dari geometris ke organik",
  },
  {
    kicker: '1.4', title: "Bentuk positif dan negatif", sub: "bentuk itu, dan bentuk di sekelilingnya",
    body: `
      <p class="lede">Setiap bentuk di dalam format menghasilkan dua bentuk: <b>bentuk positif</b> (figur, bendanya) dan <b>bentuk negatif</b> (area di sekelilingnya, sampai ke tepi).</p>
      <p>Pada gambar, bentuk positif merah terangkat dari formatnya. Yang tersisa, berwarna biru, tidak kosong: ia adalah bentuk dengan tepinya sendiri, dan tepi itu persis sama dengan tepi bentuk positif. Keduanya selalu berbagi batas, jadi mengubah yang satu mengubah yang lain.</p>
      <p>Desainer yang kuat membentuk area negatif dengan sengaja. Biarkan sebuah bentuk menyentuh atau terpotong di tepi format dan ruang negatif terpecah menjadi bentuk-bentuk terpisah; sisakan margin terlalu rata dan ruang negatif menjadi membosankan. Pemeriksaan berguna saat merevisi: menyipitlah, atau balik karya terbalik, dan lihat hanya bentuk negatifnya. Apakah bervariasi dan menarik, atau hanya sisa?</p>
      <p>Ketika positif dan negatif begitu seimbang sehingga keduanya bisa dibaca sebagai figur, hasilnya adalah hubungan figur/latar yang ambigu, salah satu prinsip di Bab 2.</p>
    `,
    cam: { target: [ST.posneg + 2.4, 3.4, 0], az: -14, el: 10, dist: 40 }, lit: 'negative', look: {}, scene: 'posneg',
    fig: "Positif terangkat dari negatif",
  },
  {
    kicker: '1.5', title: "Bidang dan lapisan", sub: "permukaan datar, ditumpuk",
    body: `
      <p class="lede"><b>Bidang</b> (plane) adalah permukaan datar. Yang terpenting adalah <b>bidang gambar</b>, permukaan karya itu sendiri; setiap bidang lain dalam karya 2D ditampilkan di atasnya atau dibangun di atasnya.</p>
      <p><b>Lapisan</b> adalah bidang di atas bidang lain. Karya 2D penuh dengan lapisan:</p>
      <ul>
        <li><b>Kolase</b>: kertas dan foto yang direkatkan satu di atas yang lain.</li>
        <li><b>Lapisan digital</b>: gambar, huruf, dan penyesuaian yang ditumpuk di perangkat lunak penyunting, masing-masing bisa diubah tanpa menyentuh yang lain.</li>
        <li><b>Seni grafis</b>: satu warna atau cetakan dicetak di atas yang lain.</li>
        <li><b>Cat</b>: glasir dan wash di atas lapisan dasar.</li>
      </ul>
      <p>Gambar ini menarik ${M.LAYERS.length} bidang terpisah, lalu memipihkannya. Urutan menentukan apa yang tampak: bidang depan menutupi apa pun di bawahnya, dan lubang yang dipotong di bidang tengah membiarkan bidang belakang terlihat. Saat dipipihkan, tumpukan itu menjadi satu gambar, tetapi urutannya tetap terbaca sebagai dekat dan jauh.</p>
      <p>Sustained Investigation-mu bisa memperlihatkan proses dengan cara ini: gambar karya sebelum dan sesudah sebuah lapisan ditambahkan adalah bukti visual latihan dan revisi.</p>
    `,
    cam: { target: [ST.layers, 3.2, 1.6], az: -38, el: 14, dist: 38 }, lit: 'middle', look: {}, scene: 'layers',
    fig: "Tiga bidang, ditarik terpisah",
  },
  {
    kicker: '1.6', title: "Bentuk tiga dimensi (form)", sub: "volume yang tersirat pada permukaan datar",
    body: `
      <p class="lede"><b>Form</b> (bentuk tiga dimensi) punya tiga dimensi: tinggi, lebar, dan kedalaman. Karya 2D tidak bisa punya kedalaman nyata, jadi ia <b>menyiratkan</b> form, terutama dengan nilai.</p>
      <p>Gambar ini menaruh lingkaran datar (sebuah bentuk) di samping lingkaran yang sama yang dimodelkan dengan enam nilai. Yang kedua terbaca sebagai bola, padahal sama datarnya dengan yang pertama: seret gambar untuk memutarnya dan lihat.</p>
      ${tbl(['part', 'step', "tempat jatuhnya"], [
        ['highlight', M.SPHERE.highlight, "titik paling terang, menghadap cahaya"],
        ['light', M.SPHERE.light, "sisi yang menghadap cahaya"],
        ['halftone', M.SPHERE.halftone, "tempat permukaan berpaling"],
        ['core shadow', M.SPHERE['core shadow'], "pita paling gelap pada bentuk, tempat ia menghadap menjauh"],
        ['reflected light', M.SPHERE['reflected light'], "cahaya yang dipantulkan kembali dari tanah, di tepi bayangan"],
        ['cast shadow', M.SPHERE['cast shadow'], "di tanah, menjauh dari cahaya"],
      ])}
      <p>Tingkat-tingkat itu berada pada skala nilai 1 sampai ${M.STEPS} (halaman 1.7), dipilih untuk gambar ini. Dua kekeliruan umum: membuat cahaya pantul seterang sisi yang terkena cahaya (ia milik bayangan: di sini tingkat ${M.SPHERE['reflected light']}, lebih terang dari bayangan inti ${M.SPHERE['core shadow']} tetapi jauh lebih gelap dari cahaya ${M.SPHERE.light}), dan menggambar garis tepi gelap di sekelilingnya, yang meratakan form kembali menjadi bentuk.</p>
      <p>Saat cahaya berayun, setiap nilai bergerak bersamanya: sorotan menuju cahaya, bayangan jatuh menjauh. Cahaya yang konsisten di seluruh karya adalah bukti visual keterampilan.</p>
    `,
    cam: { target: [ST.form, 3.2, 0], az: -4, el: 6, dist: 40 }, lit: 'sphere', look: {}, scene: 'form',
    fig: "Lingkaran menjadi bola",
  },
  {
    kicker: '1.7', title: "Nilai dan kontras nilai", sub: "skala nilai; kontras membuat benda terlihat",
    body: `
      <p class="lede"><b>Nilai</b> adalah seberapa terang atau gelap sesuatu, dari putih ke hitam. Setiap warna juga punya nilai (Bab 3), itulah sebabnya foto yang diubah menjadi skala abu-abu tetap terbaca.</p>
      <p><b>Skala nilai</b> membagi rentang menjadi tingkat-tingkat yang rata. Skala pada gambar punya ${M.STEPS}: tingkat 1 putih, tingkat ${M.STEPS} hitam, tingkat ${(M.STEPS + 1) / 2} abu-abu tengah. Membuatnya dengan tangan, dengan tiap tingkat tampak berjarak sama dari yang berikutnya, adalah latihan baku untuk kendali.</p>
      <p><b>Kontras nilai</b> adalah perbedaan antara nilai-nilai yang bertetangga. Gambar ini menetapkan sebuah persegi pada tingkat ${M.CONTRAST.fig} dan menyapu latar di bawahnya dari 1 sampai ${M.STEPS}. Di kedua ujung skala persegi itu paling jelas, dengan kontras ${M.CONTRAST.fig - 1} tingkat; saat latar mendekati tingkat ${M.CONTRAST.fig} tepinya memudar, dan saat sama persegi itu lenyap.</p>
      <ul>
        <li><b>Kontras tinggi</b> (nilai berjauhan) membuat tepi tajam dan menarik mata: kontras terkuat dalam karya sering menjadi titik fokusnya.</li>
        <li><b>Kontras rendah</b> (nilai berdekatan) membuat tepi lembut, tenang, dan atmosferik, dan membiarkan bentuk melebur.</li>
      </ul>
      <p>Pemeriksaan cepat untuk karya apa pun: foto dalam skala abu-abu. Jika bagian-bagian penting tidak menonjol, nilainya terlalu dekat, apa pun warnanya.</p>
    `,
    cam: { target: [ST.value, 3.6, 0], az: -4, el: 6, dist: 42 }, lit: 'ground', look: {}, scene: 'value',
    fig: "Satu figur, latar yang menyapu",
  },
  {
    kicker: '1.7', title: "High key, low key, chiaroscuro", sub: "rentang nilai yang dipakai karya",
    body: `
      <p class="lede"><b>Key</b> sebuah karya adalah bagian skala nilai tempat karya itu berada. Subjek yang sama dalam key yang berbeda terasa berbeda.</p>
      <ul>
        <li><b>High key</b>: kebanyakan nilai terang. Pada gambar, hanya tingkat ${rng('high')}. Terbaca ringan, cerah, lembut, atau tenang.</li>
        <li><b>Low key</b>: kebanyakan nilai gelap, di sini tingkat ${rng('low')}. Terbaca muram, misterius, atau akrab.</li>
        <li><b>Chiaroscuro</b> (bahasa Italia untuk “terang-gelap”): kontras kuat antara cahaya dan bayangan yang memodelkan form secara dramatis, di sini seluruh rentang, tingkat ${rng('chiaro')}, dengan cahaya jatuh dari tingkat ${K('chiaro').tones.light} ke ${K('chiaro').tones['core shadow']} melintasi form dan latar gelap. Bentuknya yang paling ekstrem, kebanyakan gelap dengan sedikit area terang, disebut tenebrisme, dikaitkan dengan Caravaggio.</li>
      </ul>
      <p>Gambar ini mempertahankan susunan bola dan hanya mengubah nilainya; tanda kurung merah menandai tingkat yang dipakai tiap key.</p>
      <p>Memilih key adalah keputusan tentang suasana, dan bisa menjadi bagian dari penyelidikan: siswa yang menyelidiki ingatan bisa menjaga satu seri tetap high key dan pudar, lalu beralih ke low key untuk ingatan yang lebih sulit dihadapi. Menuliskan pilihan itu adalah bukti bahwa sebuah keterampilan melayani gagasannya.</p>
    `,
    cam: { target: [ST.key, 3.0, 0], az: -4, el: 6, dist: 38 }, lit: 'bracket', look: {}, scene: 'key',
    fig: "Satu bola, tiga key",
  },
  {
    kicker: '1.8', title: "Tekstur", sub: "nyata, simulasi, dan rekaan",
    body: `
      <p class="lede"><b>Tekstur</b> adalah kualitas permukaan: kasar, halus, lembut, berbutir, licin. Dalam karya 2D, tekstur hadir dalam tiga jenis.</p>
      ${tbl(['kind', "apa itu", 'examples'], [
        ['actual', "benar-benar ada: bisa dirasakan", "cat tebal (impasto), kolase, pasir dalam cat, sulaman, kertas timbul"],
        ['simulated', "digambar atau difoto agar tampak seperti permukaan nyata", "serat kayu digambar dengan pensil, bulu yang dilukis, foto karat"],
        ['invented', "pola goresan yang meniru tak ada permukaan nyata", "arsir, simbol berulang, pola digital"],
      ])}
      <p>Gambar ini menjalankan ujung jari melintasi ketiga panel. Di atas tekstur nyata, jari naik turun mengikuti gigirannya; di atas dua yang lain ia tetap rata, karena keduanya datar. Tekstur simulasi dan rekaan bersifat <b>visual</b>: dilihat, tidak dirasakan.</p>
      <p>Pada portofolio, penilai hanya melihat citra digital, jadi tekstur nyata harus difoto agar terlihat: cahaya dari sudut rendah melintasi permukaan menonjolkan bagian yang timbul, dan gambar detail bisa menunjukkannya dari dekat. Tekstur juga mengubah nilai: area kasar menangkap bayangan kecil dan terbaca lebih gelap daripada area halus dari bahan yang sama.</p>
    `,
    cam: { target: [ST.texture, 2.6, 0], az: -8, el: 26, dist: 46 }, lit: 'tactual', look: {}, scene: 'texture',
    fig: "Dirasakan dan dilihat",
  },
  {
    kicker: '1.9', title: "Ruang", sub: "positif dan negatif; dangkal dan dalam; kedalaman tersirat",
    body: `
      <p class="lede"><b>Ruang</b> adalah area di sekitar, di antara, dan di dalam benda. Dalam karya 2-D, ruang punya dua makna: ruang datar pada permukaan, dan ilusi kedalaman.</p>
      <p><b>Ruang positif dan negatif</b> bekerja seperti bentuk positif dan negatif (halaman 1.4): area yang ditempati benda, dan area di sekelilingnya. Ruang negatif yang lega bisa memisahkan dan menonjolkan objek; ruang yang padat bisa terasa ramai atau tegang.</p>
      <p><b>Ruang dangkal dan ruang dalam.</b> Pada ruang dangkal, semua benda berada dekat dengan bidang gambar, seperti bentuk-bentuk di dinding; pada ruang dalam, gambar terasa terbuka ke belakang seperti jendela. Gambar ini memindahkan tiga bentuk di antara keduanya. Datar: satu ukuran, satu garis dasar, satu nilai. Dalam: bentuk-bentuk memakai empat petunjuk kedalaman:</p>
      <ul>
        <li><b>Tumpang tindih</b>: bentuk yang menutupi bentuk lain terbaca sebagai di depan.</li>
        <li><b>Ukuran</b>: benda yang sama digambar lebih kecil terbaca sebagai lebih jauh.</li>
        <li><b>Penempatan</b>: makin tinggi pada bidang gambar (makin dekat ke cakrawala), makin terbaca jauh.</li>
        <li><b>Nilai dan detail</b>: benda yang jauh lebih terang, kontrasnya lebih rendah, dan detailnya lebih sedikit (perspektif atmosferik).</li>
      </ul>
      <p>Tak satu pun dari ini adalah kedalaman yang nyata; ruangnya hanya <b>diimplikasikan</b>. Perspektif linear, petunjuk yang paling kuat, punya halaman sendiri di Bab 4.</p>`,
    cam: { target: [ST.space, 3.2, 0], az: -4, el: 6, dist: 38 }, lit: 'snear', look: {}, scene: 'space',
    fig: "Dangkal ke dalam",
  },
  {
    kicker: '1.10', title: "Opasitas dan transparansi", sub: "apa yang ditutupi bidang, dan apa yang diteruskannya",
    body: `
      <p class="lede"><b>Opasitas</b> adalah seberapa banyak sebuah bidang menutupi apa yang ada di belakangnya; <b>transparansi</b> adalah seberapa banyak yang diteruskannya. Keduanya satu skala yang dilihat dari dua ujung: opak 100% berarti sama sekali tidak transparan.</p>
      <p>Gambar ini mengubah bidang merah dari ${pc(M.OP.max)} opak menjadi ${pc(M.OP.min)} dan kembali lagi. Saat opak, bidang itu hanya menutupi bidang biru, dan keduanya terbaca sebagai dua bentuk, satu di depan. Saat transparan, bagian yang tumpang tindih muncul sebagai <b>bentuk ketiga</b> dengan nilai dan warna sendiri, dan kedua bidang tampak saling menembus.</p>
      <p>Lapisan transparan juga bertumpuk. Di sebelah kanan, lembaran film berwarna yang sama masing-masing meneruskan ${pc(1 - M.FILM.a)} dari apa yang ada di belakangnya. Satu lembar menggelapkan kertas sebesar ${pc(M.cover(1))}; di tempat dua lembar bertumpuk, ${pc(M.cover(2))} (bukan ${pc(2 * M.FILM.a)}); di tempat tiga lembar bertumpuk, ${pc(M.cover(3))}. Setiap lembar meneruskan ${pc(1 - M.FILM.a)} dari yang sampai kepadanya, sehingga cahaya yang tersisa adalah ${(1 - M.FILM.a).toFixed(1)} × ${(1 - M.FILM.a).toFixed(1)} × … dan penggelapannya adalah 1 dikurangi itu.</p>
      <p>Dalam praktik: glasir cat air, kertas kalkir dan kertas tisu, opasitas layer pada perangkat lunak digital, eksposur ganda dalam fotografi, tinta di atas asetat. Bidang transparan yang bertumpuk adalah cara menampilkan dua hal sekaligus, atau satu hal yang terlihat melalui hal lain, yang sering cocok dengan gagasan tentang ingatan, identitas, atau waktu.</p>`,
    cam: { target: [ST.trans, 3.2, 0], az: -4, el: 6, dist: 42 }, lit: 'frontop', look: {}, scene: 'trans',
    fig: "Opak ke transparan",
  },
  {
    kicker: '1.11', title: "Waktu", sub: "urutan, gerak tersirat, seri",
    body: `
      <p class="lede">Gambar diam hanyalah satu momen, tetapi karya 2-D tetap bisa menunjukkan <b>waktu</b>: perubahan, urutan, dan gerak.</p>
      <ul>
        <li><b>Urutan</b>: frame terpisah yang dibaca berurutan, seperti pada komik, storyboard, dan rangkaian foto. Waktu berlalu di sela-sela frame. Pada gambar ini mata membaca ${M.FRAMES} frame dari kiri ke kanan, dan sebuah bola naik lalu jatuh melintasinya. Foto-foto kuda berlari kencang karya Eadweard Muybridge (${M.MUYBRIDGE}) memecah satu gerakan menjadi urutan.</li>
        <li><b>Gerak tersirat</b>: satu frame menyiratkan gerakan, dengan gambar yang berulang dan memudar (${M.GHOSTS} bayangan di belakang bola), keburaman, garis kecepatan, diagonal, atau sosok yang tertangkap di tengah langkah. <i>Nude Descending a Staircase, No. 2</i> (${M.DUCHAMP}) karya Marcel Duchamp menumpuk banyak posisi dari satu sosok.</li>
        <li><b>Seri</b>: beberapa karya yang dibuat untuk dilihat bersama, masing-masing sebuah variasi, sehingga perubahan di antara karya-karya itu menjadi bagian dari makna. Claude Monet melukis seri tumpukan jerami dalam cahaya dan musim yang berubah (1890–91).</li>
      </ul>
      <p>Waktu juga terbangun dalam portofolio. Gambar diam dari video dan animasi diterima, dan Sustained Investigation sendiri adalah urutan sepanjang waktu: ${M.PORTFOLIO.siImages} gambar yang menunjukkan bagaimana sebuah inkuiri berkembang lewat latihan, eksperimen, dan revisi. Urutan penyajianmu menceritakan kisah itu.</p>`,
    cam: { target: [ST.time, 3.0, 0], az: -4, el: 6, dist: 44 }, lit: 'playhead', look: {}, scene: 'time',
    fig: "Satu urutan dan satu frame",
  },
];

const tones = s => { const c = M.cycle(s, 'key', M.KEYS.length); return M.KEYS[c.k]; };
export const PLATES = {
  point0: { text: "Sebuah titik: satu posisi pada bidang gambar. Digerakkan, ia menggambar garis.", facts: () => [['dimensions', "tidak ada: hanya posisi"]] },
  line0: { text: "Garis yang ditinggalkan titik yang bergerak. Jika tertutup, ia membatasi sebuah bentuk.", facts: s => [['now', M.introStage(M.U(s, 'intro'))]] },
  shape0: { text: "Bentuk yang dibatasi garis tertutup, lalu diisi dengan satu nilai.", facts: () => [['value', `langkah ${M.INTRO.valueStep} dari ${M.STEPS}`]] },
  elements: { text: "Tiga belas elemen keterampilan 2-D dalam CED: bagian-bagian penyusun sebuah karya 2-D.", facts: () => [['count', `${M.ELEMENTS.length}`], ['color', "bab tersendiri, Bab 3"]] },
  principles: { text: "Prinsip-prinsip: bagaimana elemen-elemen disusun. Bab 2.", facts: () => [['count', `${M.PRINCIPLES.length}`]] },
  now: { text: "Satu elemen sekali waktu, beserta pengertiannya.", facts: s => { const e = M.ELEMENTS[M.cycle(s, 'vocab', M.ELEMENTS.length).k]; return [[e.name, e.is]]; } },
  levels: { text: "Empat kata dalam rubrik untuk tingkat keterampilan yang ditunjukkan bukti visual, sebagaimana didefinisikan oleh istilah-istilahnya.", facts: () => M.LEVELS.map(l => [l.name, l.means]) },
  lone: { text: "Satu titik: posisinya, dekat pusat atau dekat tepi, menciptakan ketegangan dengan format.", facts: s => { const [x, y] = M.pointAt(M.U(s, 'point')); return [["dari pusat", `${Math.hypot(x, y).toFixed(1)} units`]]; } },
  row: { text: "Titik-titik berderet: tidak bersentuhan, tetapi mata menyambungnya menjadi garis tersirat.", facts: s => [['shown', `${M.rowShown(M.U(s, 'point'))} of ${M.ROW_N}`]] },
  stipple: { text: "Stippling: titik-titik yang dirapatkan sehingga kerapatannya membentuk nilai. Makin banyak titik, makin gelap.", facts: s => [['dots', `${M.stipShown(M.U(s, 'point'))} of ${M.STIP.n}`], ['density', "naik dari kiri ke kanan"]] },
  actual: { text: "Garis nyata: goresan menerus yang benar-benar digambar.", facts: () => [['examples', "pensil, tinta, benang, goresan vektor"]] },
  implied: { text: "Garis tersirat: garis putus-putus dengan celah. Mata menutup celahnya dan membaca satu garis.", facts: () => [['also', "tepi yang sejajar, deretan titik, arah pandang"]] },
  contour: { text: "Garis kontur: tepi sebuah wujud, diikuti dengan pelan dan cermat.", facts: () => [['variants', "kontur buta, kontur silang"]] },
  gesture: { text: "Garis gestur: cepat dan bebas, untuk gerak, bobot, dan pose.", facts: () => [['speed', "hitungan detik, bukan menit"]] },
  stroke: { text: "Satu goresan yang ketebalannya mengikuti tekanan pena.", facts: s => { const x = M.penAt(M.U(s, 'weight')); return [['pressure', pc(M.pressure(x))], ['half-width', M.weightAt(x).toFixed(2)]]; } },
  pressure: { text: "Tekanan sepanjang goresan (angka dari gambar ini sendiri): ringan di ujung, penuh di tengah.", facts: () => [["rentang setengah lebar", `${M.W.min} to ${M.W.max}`]] },
  quality: { text: "Kualitas garis: karakter sebuah garis, terlepas dari jalurnya.", facts: () => M.QUALITY.map((q, i) => [q, ["tenang, mengalir", "tegang, gelisah", "ragu-ragu, tersirat"][i]]) },
  dir: { text: "Garis berbelok setengah putaran, dan apa yang cenderung disiratkan tiap arah.", facts: s => { const a = M.angleAt(M.U(s, 'weight')); return [['angle', `${Math.round(a)}°`], [M.dirOf(a), M.DIR[M.dirOf(a)]]]; } },
  morph: { text: "Satu bentuk, dari persegi (geometris) hingga garis bebas (organik). Hanya tepinya yang berubah.", facts: s => [['organic', pc(M.organicAt(M.U(s, 'shape')))]] },
  geo: { text: "Bentuk geometris: teratur, terukur, buatan manusia.", facts: () => [['shapes', "lingkaran, segitiga, persegi"]] },
  org: { text: "Bentuk organik: tidak teratur dan bebas, seperti makhluk hidup.", facts: () => [["terbaca sebagai", "alami, lembut, hidup"]] },
  format: { text: "Format: tepi-tepi karya. Di dalamnya, segalanya adalah positif atau negatif.", facts: () => [["ukuran di sini", `${M.FORMAT.w} × ${M.FORMAT.h}`]] },
  positive: { text: "Bentuk positif: sosoknya, hal yang ditangkap mata sebagai objek utama.", facts: s => [['now', M.liftAt(M.U(s, 'posneg')) > 0.5 ? "diangkat keluar" : "di tempat"]] },
  negative: { text: "Bentuk negatif: area di sekitar bentuk positif. Ia berbagi setiap tepi dengannya.", facts: () => [["revisi dengan", "melihatnya sendirian: apakah menarik?"]] },
  back: { text: "Bidang belakang: dasar tempat lapisan lain berada.", facts: () => [['order', "1 dari 3, terjauh"]] },
  middle: { text: "Bidang tengah: pita dengan lubang, sehingga bidang belakang terlihat melaluinya.", facts: () => [['order', "2 dari 3"]] },
  front: { text: "Bidang depan: paling dekat, dan menutupi apa yang ada di bawahnya.", facts: () => [['order', "3 dari 3, terdekat"]] },
  flat: { text: "Sebuah lingkaran: bentuk, satu nilai datar, tanpa volume.", facts: () => [['values', '1']] },
  sphere: { text: "Lingkaran yang sama dimodelkan dengan enam nilai: terbaca sebagai bola, padahal datar.", facts: () => M.PARTS.map(p => [p, `step ${M.SPHERE[p]}`]) },
  light: { text: "Cahaya: arahnya menentukan di mana setiap nilai jatuh.", facts: s => [['from', `${Math.round(M.lightAt(M.U(s, 'form')))}° (90° berarti tepat dari atas)`]] },
  legend: { text: "Enam nilai yang dipakai untuk memodelkan bola, pada skala 1 sampai 9.", facts: () => M.PARTS.map(p => [p, `${M.SPHERE[p]}`]) },
  scale: { text: `Skala nilai dengan ${M.STEPS} langkah sama besar, dari putih ke hitam.`, facts: () => [["tahap 1", 'white'], [`step ${(M.STEPS + 1) / 2}`, "abu-abu tengah"], [`step ${M.STEPS}`, 'black']] },
  ground: { text: "Latar di bawah sosok, menyapu seluruh skala.", facts: s => [['step', `${Math.round(M.groundAt(M.U(s, 'value')))}`]] },
  figure: { text: `Sosok, tetap pada langkah ${M.CONTRAST.fig}. Keterlihatannya hanya bergantung pada kontras dengan latarnya.`, facts: s => [['contrast', `${Math.abs(Math.round(M.groundAt(M.U(s, 'value'))) - M.CONTRAST.fig)} steps`]] },
  marker: { text: "Posisi latar pada skala nilai saat ini.", facts: s => [['step', `${Math.round(M.groundAt(M.U(s, 'value')))}`]] },
  keyground: { text: "Latar: nilai latar belakang, ditentukan oleh kunci nada.", facts: s => [['step', `${tones(s).tones.ground}`]] },
  keysphere: { text: "Bola termodel yang sama pada setiap kunci nada: hanya nilainya yang berubah.", facts: s => [['key', tones(s).name]] },
  keyscale: { text: "Skala nilai yang menjadi sumber kunci nada.", facts: () => [['steps', `1 sampai ${M.STEPS}`]] },
  bracket: { text: "Rentang langkah yang dipakai kunci nada ini.", facts: s => { const k = M.cycle(s, 'key', M.KEYS.length).k, [a, b] = M.rangeOf(k); return [['key', M.KEYS[k].name], ['steps', `${a}–${b}`]]; } },
  tactual: { text: "Tekstur nyata: rusuk yang timbul, benar-benar ada. Ujung jari bisa merasakannya.", facts: () => [['ridges', `${M.RIDGES}`], ['felt', 'yes']] },
  tsimulated: { text: "Tekstur simulasi: serat kayu, digambar. Tampak seperti permukaan tetapi sebenarnya datar.", facts: () => [['felt', "tidak: hanya visual"]] },
  tinvented: { text: "Tekstur rekaan: pola goresan yang tidak meniru apa pun yang nyata.", facts: () => [['felt', "tidak: hanya visual"]] },
  tip: { text: "Ujung jari yang bergerak melintasi tiga panel: hanya naik di atas tekstur nyata.", facts: s => { const t = M.tipAt(M.U(s, 'texture')), k = Math.min(Math.floor(t * 3), 2); return [['over', M.TEXTURE[k].name]]; } },
  spaceplane: { text: "Bidang gambar. Area di sekitar bentuk-bentuk adalah ruang negatif.", facts: () => [["petunjuk kedalaman", M.CUES.join(', ')]] },
  snear: { text: "Bentuk dekat: pada ruang dalam, terbesar, terendah, tergelap, dan menumpuk di atas bentuk tengah.", facts: s => [['depth', pc(M.deepAt(M.U(s, 'space')))]] },
  smid: { text: "Bentuk tengah: tertutup oleh bentuk dekat, sehingga terbaca sebagai di belakangnya.", facts: s => [['depth', pc(M.deepAt(M.U(s, 'space')))]] },
  sfar: { text: "Bentuk jauh: terkecil, tertinggi, dan terterang.", facts: s => [['depth', pc(M.deepAt(M.U(s, 'space')))]] },
  horizon: { text: "Garis cakrawala: bentuk yang ditempatkan lebih dekat dengannya terbaca lebih jauh.", facts: () => [['cue', 'placement']] },
  behind: { text: "Bidang di belakang: selalu opak.", facts: () => [['opacity', '100%']] },
  frontop: { text: "Bidang depan: opasitasnya berubah-ubah. Saat opak, ia menyembunyikan bagian yang tumpang tindih; saat transparan, bagian itu menjadi bentuk ketiga.", facts: s => [['opacity', pc(M.opAt(M.U(s, 'trans')))]] },
  film: { text: `Lembaran film berwarna yang sama. Masing-masing meneruskan ${pc(1 - M.FILM.a)} dari apa yang ada di belakangnya, sehingga bagian yang bertumpuk menjadi lebih gelap sebesar 1 − ${(1 - M.FILM.a).toFixed(1)}ⁿ.`, facts: () => [1, 2, 3].map(k => [`${k} sheet${k > 1 ? 's' : ''}`, pc(M.cover(k))]) },
  frames: { text: `Urutan ${M.FRAMES} frame: satu momen tiap frame, dibaca berurutan.`, facts: () => [["waktu berlalu", "di antara frame"]] },
  playhead: { text: "Frame yang sedang dibaca.", facts: s => [['frame', `${M.cycle(s, 'time', M.FRAMES).k + 1} of ${M.FRAMES}`]] },
  motion: { text: "Gerak tersirat dalam satu frame: bola dan tempat ia baru saja berada.", facts: () => [['devices', "gambar berulang, keburaman, garis kecepatan"]] },
  ghosts: { text: "Gambar bola yang berulang dan memudar: mata membacanya sebagai lintasannya.", facts: () => [['ghosts', `${M.GHOSTS}`]] },
};
