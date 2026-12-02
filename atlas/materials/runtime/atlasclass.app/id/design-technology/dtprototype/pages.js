// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tbl } from '../dt.js';
import { tex } from '../engine/tex.js';

const f = M.f, r0 = M.r0, F = M.FEA, P = M.PRINT, L = M.LASER;
const yes = b => (b ? "memenuhinya" : "<b>gagal</b>");

export const PAGES = [
  {
    kicker: "Bab 2", title: "Proses desain dan pembuatan prototipe", sub: "dari brief hingga model yang diuji",
    body: `
      <p class="lede">Tidak ada perancang yang membuat produk benar pada percobaan pertama. Gagasan digambar, dimodelkan, diuji pada orang sungguhan, dan diubah, berulang kali, sampai berfungsi.</p>
      <p>Bab ini mengikuti satu produk sampai tuntas: dudukan ponsel di meja. Profil sampingnya adalah alas, lengan miring, dan bibir kecil; ponsel bersandar pada lengan dengan bagian bawahnya menempel pada bibir.</p>
      <p>Pertama datang jenis-jenis <b>purwarupa</b> yang dapat dibuat perancang, dari sketsa cepat, model yang bekerja, sampai simulasi komputer. Lalu <b>proses desain</b> yang mengaturnya: brief, spesifikasi, gagasan, pengembangan, pengujian, dan evaluasi. Terakhir, keterampilan <b>pemodelan</b>: gambar ortografik, isometrik, dan gambar urai, serta mesin purwarupa cepat (printer 3D dan pemotong laser) yang mengubah berkas CAD menjadi benda dalam beberapa jam, siap untuk <b>uji pengguna</b>.</p>`,
    cam: { target: [ST.stand, 2.6, 0], az: 30, el: 18, dist: 52 }, lit: 'stand', look: {}, scene: 'stand',
    fig: "Dudukan ponsel",
  },
  {
    kicker: "A2.2 · IB Design Technology", title: "Teknik pembuatan prototipe", sub: "dari fidelitas rendah ke tinggi",
    body: `
      <p class="lede"><b>Purwarupa</b> (prototype) adalah versi awal sebuah rancangan yang dibuat untuk menjelajahi atau menguji gagasan sebelum barang sebenarnya dibuat. <b>Fidelitas</b>-nya adalah seberapa dekat ia menyerupai produk akhir, dalam tampilan, fungsi, atau keduanya.</p>
      ${tbl(['technique', "apa itu", "cocok untuk"], [["<b>sketsa</b>", "gambar 2D atau 3D dengan tangan, sering diberi catatan; sketsa kecil untuk menjelajahi banyak gagasan", "kecepatan: gagasan dalam hitungan menit, dapat dibagikan kepada siapa saja"], ["<b>CAD</b>", "gambar 2D dan model padat atau permukaan 3D pada komputer", "geometri presisi, perubahan mudah, berkas untuk manufaktur"], ["<b>model fisik</b>", "kartu, busa, tanah liat, kayu, atau cetakan 3D, sering berskala", "bentuk, ukuran, dan rasa di tangan"], ["<b>mock-up</b>", "model ukuran penuh, sering berupa ruang atau antarmuka, yang dapat dimasuki atau dipakai orang", "memeriksa ukuran, jangkauan, dan tata letak bersama pengguna nyata"]])}
      <p>Purwarupa <b>berfidelitas rendah</b> (sketsa, kartu) cepat dan murah, sehingga banyak gagasan dapat dicoba lalu dibuang, dan pengguna bebas mengkritiknya karena tampak belum selesai. Purwarupa <b>berfidelitas tinggi</b> (cetakan jadi, model yang bekerja) memakan lebih banyak waktu dan uang tetapi menguji detail: sudut yang tepat, hasil akhir, bunyi klik engsel. Fidelitas biasanya naik seiring rancangan berkembang.</p>`,
    cam: { target: [ST.fidelity, 2.6, 0], az: 0, el: 16, dist: 80 }, lit: 'fidmark', look: {}, scene: 'fidelity',
    fig: "Empat prototipe, fidelitas yang meningkat",
  },
  {
    kicker: "A2.2 · IB Design Technology", title: "Prototipe tampilan dan fungsi", sub: "tampak seperti, berfungsi seperti",
    body: `
      <p class="lede">Purwarupa biasanya menjawab satu pertanyaan sekaligus: <i>seperti apa tampilannya?</i> atau <i>apakah berfungsi?</i></p>
      <p><b>Model tampilan</b> (appearance model, model estetika) menyerupai produk, dengan warna, hasil akhir, proporsi, dan mereknya, tetapi tidak berfungsi. Ia dipakai untuk menilai bentuk, mengumpulkan tanggapan pengguna, dan untuk pemasaran serta fotografi sebelum produksi. <b>Purwarupa fungsional</b> (working prototype) bekerja seperti produk, sering tampak kasar, dan dipakai untuk menguji mekanisme, kekuatan, ergonomi, dan perakitan. Model fungsional awal yang hanya menunjukkan bahwa sebuah gagasan dapat bekerja disebut <b>bukti konsep</b> (proof of concept).</p>
      <p>Baru mendekati akhir pengembangan keduanya digabungkan dalam <b>purwarupa praproduksi</b> yang tampak dan bekerja seperti produk, dibuat sedapat mungkin dengan proses yang sesungguhnya.</p>
      <p>Pada gambar, model dudukan yang dicat berada di samping purwarupa kartu yang lengannya dipin pada kakinya. Pengguna mencoba sudut dari 50° sampai 80° dengan ponsel mereka sendiri; kebanyakan menyukai sekitar 60° sampai 70°, yang menjadi persyaratan dalam spesifikasi.</p>`,
    cam: { target: [ST.looks, 2.4, 0], az: 18, el: 16, dist: 62 }, lit: 'hinge', look: {}, scene: 'looks',
    fig: "Model tampilan dan purwarupa fungsional",
  },
  {
    kicker: "A2.2 · IB Design Technology", title: "Prototipe virtual dan FEA", sub: "menguji desain yang belum ada",
    body: `
      <p class="lede"><b>Purwarupa virtual</b> adalah model CAD yang dikenai uji simulasi: apakah komponen cocok dan bergerak tanpa bertabrakan, bagaimana manikin manusia digital menjangkau kontrol, bagaimana udara mengalir melewatinya, dan bagaimana komponen melentur dan menerima tegangan di bawah beban.</p>
      <p><b>Analisis elemen hingga</b> (finite element analysis, FEA) membagi model menjadi mesh <b>elemen</b> kecil dan menyelesaikan, untuk masing-masing, bagaimana ia berdeformasi di bawah beban dan tumpuan yang ditetapkan perancang. Hasilnya adalah peta tegangan dan lendutan yang menunjukkan di mana komponen akan gagal lebih dulu, sehingga bahan dapat ditambahkan di sana dan dikurangi di tempat yang tidak berfungsi.</p>
      <p><b>Contoh.</b> Lengan dudukan yang dipotong laser terdiri dari dua pelat akrilik ${F.b / 2} mm (<i>b</i> = ${F.b} mm seluruhnya, <i>h</i> = ${F.h} mm dalamnya), panjang ${r0(F.L)} mm, terpasang pada alas. Ketukan keras mendorong ${F.F} N pada bagian atasnya. Tegangan lentur terbesar di pangkal:</p>
      <div class="eq">${tex(String.raw`\sigma = \frac{M y}{I} = \frac{(${F.F})(${f(F.L, 1)})(${F.h / 2})}{${F.b}\times${F.h}^3/12} = ${f(F.sigma, 1)}\ \text{MPa}`)}</div>
      <p>Dibandingkan dengan kekuatan tarik akrilik sekitar ${F.uts} MPa, itu adalah faktor keamanan ${f(F.fos, 1)}. Ujungnya melendut <i>FL</i><sup>3</sup>/3<i>EI</i> = ${f(F.defl, 2)} mm (<i>E</i> = ${F.E / 1000} GPa). Elemen pada gambar diarsir menurut tegangan: merah di pangkal, memudar menjadi tidak ada di ujung.</p>
      <p>Purwarupa virtual cepat dan murah diubah, dan menguji hal yang terlalu mahal atau berbahaya untuk dicoba secara fisik. Tetapi ia hanya sebaik data bahan, beban, dan tumpuan yang dimasukkan, sehingga hasilnya dipastikan dengan uji fisik.</p>`,
    cam: { target: [ST.fea, -0.4, 0], az: 10, el: 14, dist: 40 }, lit: 'mesh', look: {}, scene: 'fea',
    fig: "Kantilever ber-mesh di bawah beban",
  },
  {
    kicker: "B2.1 · IB Design Technology", title: "Proses desain", sub: "berlian ganda",
    body: `
      <p class="lede">Proses desain digambar dengan banyak cara, tetapi kebanyakan bergantian antara pemikiran <b>divergen</b> (membuka ke banyak kemungkinan) dan pemikiran <b>konvergen</b> (menyempit ke yang terbaik). <b>Berlian ganda</b> (double diamond; UK Design Council, 2005) menggambarkannya dua kali.</p>
      ${tbl(['stage', 'thinking', "apa yang terjadi"], [["<b>Temukan</b> (Discover)", 'divergent', "meneliti masalah dan pengguna: pengamatan, wawancara, produk yang sudah ada"], ["<b>Definisikan</b> (Define)", 'convergent', "memahami temuan; menulis brief desain"], ["<b>Kembangkan</b> (Develop)", 'divergent', "menghasilkan banyak gagasan; membuat sketsa, model, dan purwarupanya"], ["<b>Hasilkan</b> (Deliver)", 'convergent', "menguji, menyempurnakan, dan memilih; menghasilkan solusi akhir"]])}
      <p>Berlian pertama memastikan tim menyelesaikan <i>masalah yang tepat</i>; berlian kedua, bahwa tim menyelesaikannya dengan <i>cara yang tepat</i>.</p>
      <p>Prosesnya <b>iteratif</b>, bukan garis satu arah: pengujian pada tahap terakhir sering mengirim tim kembali untuk mengembangkan lagi, atau bahkan menemukan bahwa masalahnya bukan seperti yang mereka kira. Langkah yang dikerjakan perancang (brief → spesifikasi → gagasan → pengembangan → pengujian → evaluasi) berada di dalamnya, dan dua halaman berikutnya mengikutinya.</p>`,
    cam: { target: [ST.diamond, 0, 0], az: 0, el: 4, dist: 60 }, lit: 'ideas', look: {}, scene: 'diamond',
    fig: "Berlian ganda",
  },
  {
    kicker: "B2.1 · IB Design Technology", title: "Brief dan spesifikasi", sub: "apa yang harus dilakukan desain?",
    body: `
      <p class="lede"><b>Brief desain</b> adalah pernyataan singkat tentang masalah: siapa penggunanya, apa yang mereka butuhkan, konteksnya, dan kendala utamanya. <b>Spesifikasi desain</b> mengubahnya menjadi daftar persyaratan, masing-masing <b>terukur</b>, sehingga setiap rancangan dapat diuji terhadapnya.</p>
      <p><b>Brief.</b> Rancang dudukan meja yang menahan ponsel pada sudut pandang yang nyaman untuk panggilan video, bagi siswa yang belajar di rumah.</p>
      ${tbl(['requirement', 'specification', "desain pertama", ''], M.SPEC.map(([a, b, c, ok]) => [a, b, c, yes(ok)]))}
      <p>“Sudut yang nyaman” tidak dapat diuji; “60° sampai 70° dari meja” dapat. Spesifikasi yang baik mencakup fungsi, pengguna, ergonomi, ukuran, bahan, keselamatan, biaya, lingkungan, dan manufaktur.</p>
      <p><b>Menguji rancangan pertama.</b> Ponsel setebal <i>t</i> yang bersandar pada lengan dengan θ = ${f(M.ARM.angle, 1)}° membutuhkan celah di sepanjang alas sebesar <i>t</i>/sin θ, sehingga celah ${M.GAP} mm muat untuk ponsel hingga</p>
      <div class="eq">${tex(String.raw`t_{\max} = ${M.GAP}\sin ${f(M.ARM.angle, 1)}^\circ = ${f(M.MAXT, 1)}\ \text{mm}`)}</div>
      <p>yang gagal memenuhi persyaratan 12 mm: ponsel dengan casing tebal terangkat naik pada bibirnya. Memajukan bibir ${M.GAP2 - M.GAP} mm memberi ${M.GAP2} sin ${f(M.ARM.angle, 1)}° = ${f(M.MAXT2, 1)} mm, dan rancangan diubah.</p>`,
    cam: { target: [ST.spec, 2.6, 0], az: 12, el: 12, dist: 50 }, lit: 'testphone', look: {}, scene: 'spec',
    fig: "Menguji terhadap spesifikasi",
  },
  {
    kicker: "B2.1 · IB Design Technology", title: "Gagasan, pengembangan, dan evaluasi", sub: "memilih di antara konsep",
    body: `
      <p class="lede">Setelah spesifikasi ditulis, tim menghasilkan sebanyak mungkin gagasan, mengembangkan yang menjanjikan, dan memilih di antaranya berdasarkan bukti, bukan selera.</p>
      <p><b>Menghasilkan gagasan</b>: curah pendapat, membuat sketsa kecil, SCAMPER (substitute, combine, adapt, modify, put to another use, eliminate, reverse), bagan morfologis pilihan untuk setiap fungsi, dan mempelajari produk yang sudah ada. <b>Pengembangan</b> menyempurnakan gagasan terpilih dengan gambar, model, dan uji yang lebih rinci, memastikan bahan, ukuran, dan cara pembuatannya.</p>
      <p><b>Matriks keputusan berbobot</b> membandingkan konsep terhadap spesifikasi. Setiap kriteria diberi bobot menurut kepentingannya; setiap konsep diberi skor dari 5; skor terbobot dijumlahkan:</p>
      ${tbl(['concept', ...M.CRIT.map(([c, w]) => `${c} (×${w})`), 'total'], M.CONCEPTS.map(([n, d, sc], j) => [`<b>${n}</b>: ${d}`, ...sc.map(String), `<b>${M.TOTALS[j]}</b>`]))}
      <p>Konsep A, misalnya: ${M.CONCEPTS[0][2].map((s, i) => `${s}×${M.CRIT[i][1]}`).join(' + ')} = ${M.TOTALS[0]} dari ${M.MAXTOTAL}. ${M.CONCEPTS[M.BEST][0]} menang, tetapi tipis: mengubah satu bobot dapat mengubah jawabannya, sehingga matriks mendukung keputusan, bukan membuatnya.</p>
      <p><b>Evaluasi</b> menilai rancangan akhir terhadap setiap butir spesifikasi, dengan bukti dari uji dan pengguna, dan menyatakan apa yang perlu ditingkatkan berikutnya.</p>`,
    cam: { target: [ST.matrix - 0.6, 0, 0], az: 0, el: 4, dist: 42 }, lit: 'winner', look: {}, scene: 'matrix',
    fig: "Sebuah matriks keputusan berbobot",
  },
  {
    kicker: "B2.2 · IB Design Technology", title: "Gambar ortografis dan isometrik", sub: "gambar yang dapat dibuat dari",
    body: `
      <p class="lede">Gambar <b>ortografik</b> menampilkan benda sebagai himpunan pandangan datar, masing-masing menghadap lurus ke satu sisi, sehingga setiap dimensi dapat ditunjukkan dengan panjang sebenarnya.</p>
      <p>Bayangkan benda itu di dalam kotak kaca. Memandang lurus ke setiap sisi memproyeksikan garis tepinya ke kaca: <b>tampak depan</b> (front elevation), <b>denah</b> (tampak atas), dan <b>tampak sisi</b> (side elevation). Kotak itu dibuka ke atas kertas. Pada <b>proyeksi sudut pertama</b> (dipakai di seluruh Eropa dan banyak dunia), benda berada di antara pengamat dan setiap bidang, sehingga denah berada di bawah tampak depan dan tampak dari kiri berada di kanan (gambar memproyeksikan setiap pandangan ke bidang di belakang benda); pada <b>proyeksi sudut ketiga</b> (AS), bidang berada di antaranya, sehingga denah berada di atas. Sebuah simbol pada gambar menyatakan yang mana.</p>
      <p>Konvensi: tepi tersembunyi sebagai garis putus-putus, garis sumbu sebagai garis rantai, dimensi dalam milimeter, kepala gambar dengan skala.</p>
      <p>Gambar <b>isometrik</b> adalah satu pandangan bergambar: tepi vertikal tetap vertikal dan dua sumbu lainnya digambar pada 30° terhadap horizontal, dengan panjang sebenarnya di sepanjang ketiga sumbu. Ia menunjukkan bentuk sekilas tetapi mengubah lingkaran menjadi elips dan lebih sulit diberi dimensi. Gambar <b>perspektif</b> tampak lebih alami lagi, dengan garis bertemu di titik hilang, tetapi tidak ada panjang yang sebenarnya.</p>`,
    cam: { target: [ST.ortho - 1, -0.5, 0], az: 34, el: 24, dist: 58 }, lit: 'views', look: {}, scene: 'ortho',
    fig: "Tampak yang diproyeksikan pada kotak kaca",
  },
  {
    kicker: "B2.2 · IB Design Technology", title: "Gambar terurai", sub: "bagaimana bagian-bagian dirakit",
    body: `
      <p class="lede"><b>Tampak urai</b> (exploded view) menggambar sebuah rakitan dengan komponen-komponennya ditarik terpisah sepanjang arah pemasangannya, sehingga setiap komponen dan tempatnya terlihat sekaligus.</p>
      <p>Komponen bergerak sepanjang <b>garis sumbu</b> lurus (garis rantai tipis) yang menunjukkan jalur kembali ke tempatnya; masing-masing biasanya diberi nomor dengan <b>balon</b> yang cocok dengan <b>daftar komponen</b> (bill of materials) yang memuat nama, jumlah, dan bahan. Tampak urai muncul dalam petunjuk perakitan, buku panduan perawatan, dan pada furnitur flat-pack.</p>
      <p>Gambar ini menguraikan versi flat-pack dari dudukan: dua pelat samping akrilik ${M.LASER.sheet} mm hasil potong laser, tiga palang aluminium yang masuk ke lubang pada pelat, dan empat kaki karet.</p>
      ${tbl(['part', 'quantity', 'material'], [["pelat samping", 2, `akrilik ${M.LASER.sheet} mm`], ['crossbar', 3, "tabung aluminium"], ['foot', 4, 'rubber']])}
      <p>Perangkat lunak CAD membuat tampak urai langsung dari model rakitan, dan dapat menganimasikan urutan perakitan untuk petunjuk atau memeriksa bahwa setiap komponen benar-benar dapat mencapai tempatnya.</p>`,
    cam: { target: [ST.explode, 2.4, 0], az: 40, el: 22, dist: 50 }, lit: 'sideL', look: {}, scene: 'explode',
    fig: "Sebuah gambar terurai",
  },
  {
    kicker: "B2.2 · IB Design Technology", title: "Pencetakan 3D", sub: "pembuatan prototipe cepat dengan menambah material",
    body: `
      <p class="lede"><b>Purwarupa cepat</b> (rapid prototyping) membuat model fisik langsung dari berkas CAD, dalam hitungan jam, bukan berminggu-minggu perkakas yang dibutuhkan komponen produksi. <b>Pencetakan 3D</b> (manufaktur aditif) membangun komponen lapis demi lapis.</p>
      <p>Model CAD diekspor (misalnya sebagai mesh STL) dan <b>diiris</b> (slice) menjadi lapisan horizontal tipis. Pada <b>fused deposition modeling</b> (FDM), yang paling umum, nozel melelehkan filamen plastik (PLA, ABS, PETG) dan menggambar garis tepi serta isian setiap lapisan; alas atau nozel lalu naik satu lapisan. <b>Stereolitografi</b> (SLA) mengeraskan resin cair dengan cahaya untuk detail halus; <b>selective laser sintering</b> (SLS) melebur serbuk dan tidak membutuhkan penyangga.</p>
      <p><b>Contoh.</b> Dudukan yang dicetak padat dalam PLA, berbaring pada sisinya sehingga lebar ${M.WIDTH} mm menjadi tinggi cetakan:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\text{layers} &= \frac{${M.WIDTH}\ \text{mm}}{${P.layer}\ \text{mm}} = ${P.layers}\\ V &= ${M.AREA}\ \text{mm}^2\times${M.WIDTH}\ \text{mm} = ${M.VOLUME}\ \text{mm}^3\\ t &= \frac{${M.VOLUME}}{${P.flow}\ \text{mm}^3/\text{s}} = ${P.time}\ \text{s} \approx ${f(P.time / 3600, 1)}\ \text{h}\end{aligned}`)}</div>
      <p>Massanya ${M.VOLUME} mm<sup>3</sup> × ${M.PLA * 1000} g/cm<sup>3</sup> = ${f(M.MASS, 0)} g. Mencetak dengan isian jarang alih-alih padat memangkas waktu dan massa. Berbaring datar, ia tidak membutuhkan penyangga, tetapi lapisannya lalu melintang di lengan, tempat ikatan antarlapis paling lemah: orientasi adalah pertukaran antara waktu, penyangga, hasil akhir, dan kekuatan.</p>
      <p>Kekuatan: bentuk rumit, tanpa perkakas, satuan murah. Batas: lambat per komponen, garis lapisan terlihat, lebih lemah daripada komponen cetak.</p>`,
    cam: { target: [ST.print, 1.6, 0], az: 24, el: 64, dist: 40 }, lit: 'nozzle', look: {}, scene: 'print',
    fig: "Mencetak lapis demi lapis",
  },
  {
    kicker: "B2.2 · IB Design Technology", title: "Pemotongan laser", sub: "pembuatan prototipe cepat dari lembaran",
    body: `
      <p class="lede"><b>Pemotong laser</b> mengikuti gambar vektor 2D (misalnya berkas DXF atau SVG) dengan berkas terfokus yang melelehkan, membakar, atau menguapkan garis sempit menembus bahan lembaran: akrilik, kayu lapis, MDF, kartu, kain. Prosesnya <b>subtraktif</b>: komponen dipotong dari lembaran.</p>
      <p>Garis dapat <b>dipotong</b> tembus, <b>digores</b>, atau <b>diukir</b> pada daya lebih rendah. Komponen datar disambung menjadi bentuk 3D dengan tab dan slot, sambungan jari, atau engsel hidup (pola potongan yang membuat lembaran dapat ditekuk).</p>
      <p>Berkas itu membuang jalur sempit, yaitu <b>kerf</b>, di sini sekitar ${L.kerf} mm. Untuk komponen yang harus pas rapat, garis gambar digeser setengah kerf, ${L.kerf / 2} mm, sehingga komponen keluar pada ukuran sebenarnya.</p>
      <p><b>Contoh.</b> Garis tepi satu pelat samping panjangnya ${f(M.PERIM, 0)} mm. Pada ${L.speed} mm/dtk melalui akrilik ${L.sheet} mm:</p>
      <div class="eq">${tex(String.raw`t = \frac{${f(M.PERIM, 1)}\ \text{mm}}{${L.speed}\ \text{mm/s}} = ${f(L.time, 1)}\ \text{s}`)}</div>
      <p>Kekuatan: cepat, presisi, dan murah untuk komponen datar; tepi akrilik keluar terpoles. Batas: hanya lembaran datar, sebagian bahan menghasilkan asap beracun (PVC tidak boleh dipotong), dan logam yang tebal atau memantulkan cahaya membutuhkan mesin industri.</p>`,
    cam: { target: [ST.laser, 0.8, 0], az: 20, el: 52, dist: 40 }, lit: 'laser', look: {}, scene: 'laser',
    fig: "Memotong pelat samping",
  },
  {
    kicker: "B2.2 · IB Design Technology", title: "Uji pengguna dan uji coba", sub: "orang sungguhan, tugas sungguhan",
    body: `
      <p class="lede">Purwarupa baru terbukti ketika orang yang dituju memakainya. <b>Uji pengguna</b> meminta pengguna yang mewakili untuk melakukan tugas tertentu dengan purwarupa sementara perancang mengamati dan mengukur.</p>
      <p>Ukuran yang umum: apakah setiap pengguna menyelesaikan tugas (<b>tingkat keberhasilan</b>), berapa lama, berapa banyak kesalahan, dan seberapa puas pengguna (skala penilaian atau wawancara sesudahnya). Pengguna “berpikir keras” sambil bekerja agar perancang mendengar alasannya. <b>Uji coba pengguna</b> (user trial) lebih jauh: pengguna membawa produk ke konteks sebenarnya, selama berhari-hari atau berminggu-minggu, dan melaporkan bagaimana produk itu cocok dengan hidup mereka. <b>Uji kinerja</b> tanpa pengguna (uji jatuh, uji beban) dan <b>penilaian ahli</b> memeriksa apa yang tidak dapat dilihat pengguna.</p>
      <p><b>Contoh.</b> Enam pengguna (hipotetis) memasang dudukan dengan ponsel berkasing tebal. Waktunya: ${M.TRIAL.map(([n, t]) => `${n} ${t === null ? "menyerah" : `${t} s`}`).join(', ')}. Tingkat keberhasilan ${M.DONE.length}/${M.TRIAL.length} = ${f(M.SUCCESS, 0)}%; waktu rata-rata yang berhasil (${M.DONE.map(t => t[1]).join(' + ')})/${M.DONE.length} = ${f(M.MEANT, 1)} detik. P6 menyerah karena casing tebal tidak dapat turun melewati bibir: kesalahan yang sama yang ditemukan uji spesifikasi, kini dikonfirmasi oleh pengguna.</p>
      <p>Menguji pada manusia etis hanya dengan persetujuan yang diinformasikan, hak untuk berhenti, anonimitas dalam hasil, dan tanpa risiko bahaya.</p>`,
    cam: { target: [ST.testing, 4.6, 0], az: 0, el: 6, dist: 56 }, lit: 'times', look: {}, scene: 'testing',
    fig: "Enam pengguna menguji dudukan",
  },
];

export const PLATES = {
  stand: { text: "Dudukan ponsel: alas, lengan miring, dan bibir, diekstrusi selebar 70 mm.", facts: () => [["sudut lengan", `${f(M.ARM.angle, 1)}°`], ['height', `${M.HEIGHT} mm`], ['footprint', `${M.SIDE[1][0]} × ${M.WIDTH} mm`]] },
  phone: { text: "Ponsel yang bersandar pada lengan dengan bagian bawahnya menempel pada bibir.", facts: () => [['size', `${M.PHONE.len} × ${M.PHONE.wide} × ${M.PHONE.t} mm`]] },
  sketch: { text: "Sketsa: profil dengan pensil. Fidelitas paling rendah, dan paling cepat.", facts: () => [['fidelity', 'low']] },
  mockup: { text: "Maket kartu: dua sisi kartu dan tiga potongan kartu. Ukuran dan proporsi dapat dinilai dengan ponsel sungguhan.", facts: () => [['fidelity', 'low']] },
  foam: { text: "Model busa: bentuk yang benar, dipahat, tanpa detail.", facts: () => [['fidelity', 'medium']] },
  printed: { text: "Cetakan 3D dalam PLA: geometri sebenarnya dan bahan yang hampir sebenarnya.", facts: () => [['fidelity', 'high']] },
  fidmark: { text: "Purwarupa dalam fokus, dari fidelitas rendah ke tinggi.", facts: s => [['now', ['sketch', "maket kartu", "model busa", "cetak 3D"][M.cycle(s, 'fidelity', 4).k]]] },
  appearance: { text: "Model tampilan: dicat dan diselesaikan seperti produk, dengan ponsel tiruan. Ia tidak berfungsi.", facts: () => [] },
  functional: { text: "Purwarupa fungsional dari kartu: kasar, tetapi lengannya bergerak sehingga sudutnya dapat diuji.", facts: () => [] },
  hinge: { text: "Lengan, dipin pada kakinya sehingga pengguna dapat mengatur sudut apa pun.", facts: s => [['angle', `${f(M.sweep(M.U(s, 'looks'), 50, 80), 0)}°`]] },
  fixed: { text: "Tumpuan tetap: pangkal lengan, dimodelkan kaku.", facts: () => [] },
  mesh: { text: `Lengan yang dimesh menjadi ${F.n} elemen, masing-masing diarsir menurut tegangan lenturnya. Lendutan digambar 12 kali aslinya.`, facts: () => [["σ maks", `${f(F.sigma, 1)} MPa`], ["faktor keamanan", f(F.fos, 1)], ["defleksi ujung", `${f(F.defl, 2)} mm`]] },
  load: { text: "Beban: ketukan keras di puncak lengan.", facts: () => [['F', `${F.F} N`], ["momen di pangkal", `${r0(F.M)} N mm`]] },
  diamonds: { text: "Berlian ganda: temukan, definisikan, kembangkan, hasilkan.", facts: () => [] },
  ideas: { text: "Pilihan tim: banyak ketika divergen, sedikit ketika konvergen.", facts: s => { const x = M.smooth(0.04, 0.92, M.U(s, 'diamond')); return [['stage', ["Temukan", "Definisikan", "Kembangkan", "Hasilkan"][Math.min(3, Math.floor(x * 4))]]]; } },
  specstand: { text: "Desain pertama, sesuai spesifikasi.", facts: () => [['angle', `${f(M.ARM.angle, 1)}°`], ['gap', `${M.GAP} mm`]] },
  testphone: { text: "Ponsel setebal 6 mm sampai 13 mm dicoba bergantian. Melewati batas celah, ponsel terangkat naik pada bibir.", facts: s => { const t = M.phoneT(M.U(s, 'spec')); return [['thickness', `${f(t, 1)} mm`], ['fits', t <= M.MAXT ? 'yes' : 'no']]; } },
  gap: { text: "Celah di sepanjang alas antara lengan dan bibir.", facts: () => [['gap', `${M.GAP} mm`], ["ponsel paling tebal", `${f(M.MAXT, 1)} mm`]] },
  ...Object.fromEntries(M.CRIT.map(([c, w], i) => [`crit_${c}`, { text: `${c[0].toUpperCase() + c.slice(1)}, berbobot ×${w}: skor setiap konsep dari 5 dikali bobot.`, facts: () => M.CONCEPTS.map(([n, , sc]) => [n, `${sc[i]} × ${w} = ${sc[i] * w}`]) }])),
  winner: { text: "Konsep dengan total terbobot tertinggi.", facts: () => M.CONCEPTS.map(([n], j) => [n, `${M.TOTALS[j]} / ${M.MAXTOTAL}`]) },
  solid: { text: "Dudukan, di dalam kotak kaca khayalan.", facts: () => [] },
  planes: { text: "Tiga bidang kotak kaca: depan, horizontal, dan sisi.", facts: () => [] },
  views: { text: "Setiap pandangan adalah benda yang dipipihkan sepanjang satu arah: tampak depan, denah, dan tampak sisi (sudut pertama).", facts: () => [] },
  sideL: { text: "Pelat samping, dipotong laser dari akrilik.", facts: () => [['material', `akrilik ${M.LASER.sheet} mm`], ['quantity', '2']] },
  sideR: { text: "Pelat samping yang lain.", facts: () => [] },
  bars: { text: "Tiga palang, didorong ke lubang pada kedua pelat samping.", facts: () => [['quantity', '3']] },
  feet: { text: "Kaki karet di bawah pelat samping.", facts: () => [['quantity', '4']] },
  centre: { text: "Garis sumbu: jalur yang ditempuh komponen kembali ke tempatnya.", facts: () => [] },
  printer: { text: "Printer FDM: pelat cetak dan gantri yang membawa kepala cetak.", facts: () => [["tinggi lapisan", `${P.layer} mm`]] },
  part: { text: `Dudukan yang dicetak pada sisinya: ${P.layers} lapisan, ${M.SHOWN} di antaranya tergambar.`, facts: s => [['progress', `${r0(100 * M.smooth(0.03, 0.85, M.U(s, 'print')))}%`], ['volume', `${M.VOLUME} mm³`], ["waktu, padat", `${f(P.time / 3600, 1)} h`]] },
  nozzle: { text: "Nozel menelusuri garis tepi setiap lapisan, lalu mengisinya.", facts: () => [['flow', `${P.flow} mm³/s`]] },
  sheet: { text: "Selembar akrilik di meja pemotong.", facts: () => [['thickness', `${L.sheet} mm`]] },
  cut: { text: "Garis potong, dan pelat samping yang keluar dari lembaran.", facts: s => [["terpotong sejauh ini", `${r0(M.PERIM * M.smooth(0.04, 0.7, M.U(s, 'laser')))} dari ${r0(M.PERIM)} mm`], ['kerf', `${L.kerf} mm`]] },
  laser: { text: "Kepala laser dan berkasnya, difokuskan pada permukaan lembaran.", facts: () => [['speed', `${L.speed} mm/s`], ['time', `${f(L.time, 1)} s`]] },
  users: { text: "Enam pengguna uji (hipotetis).", facts: () => [] },
  times: { text: "Waktu setiap pengguna memasang dudukan. Merah: menyerah.", facts: () => [["tingkat keberhasilan", `${f(M.SUCCESS, 0)}%`], ["waktu rata-rata", `${f(M.MEANT, 1)} s`]] },
};
