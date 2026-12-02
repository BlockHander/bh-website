// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const F = k => M.FORMATS.find(f => f.key === k);
const lvl = (s, key) => M.PORTS[M.cycle(s, key, M.PORTS.length).k];

export const PAGES = [
  {
    kicker: "Bab 2", title: "Prinsip desain 2D", sub: "bagaimana elemen disusun, dan bagaimana penonton membacanya",
    body: `
      <p class="lede">Point, line, shape, value and color are what a design is made of. The principles are how they are put together: what the eye sees first, what holds the parts together, where the eye travels next.</p>
      <p>The figure takes six shapes and arranges them. Scattered, they are only elements: nothing leads, nothing groups. Arranged, one red disc becomes the <b>focal point</b>, three small squares make a <b>rhythm</b>, and the blocks fall into a <b>hierarchy</b> of sizes. Nothing new was added. Only the arrangement changed.</p>
      <p>The CED lists the principles a 2-D portfolio is judged on: unity, variety, rhythm, movement, proportion, scale, balance, emphasis, contrast, repetition, figure/ground relationship, connection, juxtaposition and hierarchy. This chapter takes them in turn, and ends with how the Gestalt grouping rules explain why viewers read a design the way they do.</p>
      <p>The portfolio has no written exam. Readers look for <b>visual evidence</b> of these skills in your images. The 2-D skills row (row D) is ${M.SI_WEIGHT.D}% of the Sustained Investigation score, and skills are one of the three things the Selected Works score weighs. Naming a principle in your writing earns nothing if the image doesn’t show it.</p>`,
    cam: { target: [ST.open, 0.4, 0], az: -8, el: 8, dist: 34 }, lit: 'focalO', look: {}, scene: 'open',
    fig: "Enam bentuk, ditata",
  },
  {
    kicker: '2.1', title: "Kesatuan dan variasi", sub: "apa yang menyatukan desain, dan apa yang menjaganya tetap hidup",
    body: `
      <p class="lede">Kesatuan (unity) adalah kesan bahwa setiap bagian menjadi milik satu keseluruhan. Variasi adalah perbedaan yang menahan mata. Desain yang kuat membutuhkan keduanya.</p>
      <p>Gambar dimulai dengan ${M.UNI_N} ubin yang identik: sangat menyatu, tetapi membosankan. Variasikan ${M.UNI_FEW} di antaranya dalam ukuran, sudut, dan nilai (value) gelap terang, maka kisi itu menjadi hidup tetapi tetap terbaca sebagai satu kelompok. Variasikan semua ${M.UNI_N}, dan kisi itu berantakan. (Titik saat yang satu berubah menjadi yang lain adalah soal penilaian, bukan angka; label pada gambar hanya ilustrasi.)</p>
      <p>Cara membangun <b>kesatuan</b>:</p>
      <ul>
        <li><b>Pengulangan</b> bentuk, warna, nilai, garis, atau tekstur.</li>
        <li><b>Kedekatan</b> (proximity): menempatkan bagian-bagian berdekatan agar berkelompok.</li>
        <li><b>Kelanjutan</b> (continuation): garis atau tepi yang berlanjut dari satu bagian ke bagian berikutnya.</li>
        <li><b>Palet terbatas</b>, bahan yang sama, atau goresan yang konsisten.</li>
        <li><b>Perataan</b> (alignment): bagian-bagian yang berbagi satu tepi atau satu sumbu.</li>
      </ul>
      <p>Cara menambah <b>variasi</b>: ubah ukuran, bentuk, nilai, warna, tekstur, arah, atau jarak, sedikit atau banyak. Pendekatan yang lazim adalah sistem pemersatu yang kuat dengan beberapa penyimpangan yang terkendali.</p>
      <p>Kesatuan juga bekerja pada skala portofolio. Dalam Sustained Investigation, ${M.SI_IMAGES} gambar harus terbaca sebagai satu penyelidikan. Pendekatan bersama atau motif yang berulang menghubungkannya, dan setiap karya baru tetap memvariasikan sesuatu yang sedang kamu selidiki.</p>`,
    cam: { target: [ST.unity, 0, 0], az: -6, el: 8, dist: 36 }, lit: 'tilesU', look: {}, scene: 'unity',
    fig: "Seperti ubin, beberapa bervariasi",
  },
  {
    kicker: '2.2', title: "Keseimbangan simetris dan radial", sub: "cermin pada sebuah sumbu; pengulangan mengelilingi pusat",
    body: `
      <p class="lede">Keseimbangan (balance) adalah kesan bahwa bobot visual suatu desain tersebar merata, sehingga terasa stabil dan tidak seperti hendak terguling.</p>
      <p><b>Keseimbangan simetris</b> (keseimbangan formal): satu sisi menjadi cermin sisi lainnya pada sumbu tengah (gambar kiri). Setiap bentuk punya kembaran dengan jarak yang sama dari sumbu di sisi seberang. Kesannya tenang, stabil, formal, dan teratur. Bisa juga terasa statis. <b>Simetri hampir sama</b> mempertahankan struktur cermin tetapi membiarkan kedua sisi berbeda dalam detail, sehingga kekakuannya berkurang.</p>
      <p><b>Keseimbangan radial</b>: bagian-bagian berulang mengelilingi satu titik pusat (gambar kanan, ${M.RADIAL.n} pengulangan berjarak ${M.RAD_STEP}°), seperti jari-jari roda, kelopak bunga, atau jendela mawar. Pusatnya menjadi titik fokus yang kuat, dan pengulangan yang berputar menimbulkan kesan gerak di sekelilingnya.</p>
      <p>Keduanya mudah dibuat dan mudah dibaca, dan itu juga kelemahannya: portofolio yang hanya berisi tata letak simetris di tengah dapat menunjukkan jangkauan yang terbatas. Gunakan simetri ketika kestabilan atau kesan upacara memang inti karyanya.</p>`,
    cam: { target: [ST.sym, 0, 0], az: -6, el: 8, dist: 46 }, lit: 'radialS', look: {}, scene: 'sym',
    fig: "Bercermin, dan berputar mengelilingi pusat",
  },
  {
    kicker: '2.2', title: "Keseimbangan asimetris", sub: "bagian tak sama, saling ditimbang",
    body: `
      <p class="lede">Desain asimetris menyeimbangkan hal-hal yang tidak sama: area besar yang tenang di satu sisi melawan area kecil yang intens di sisi lain. Bayangkan garis tengah gambar sebagai titik tumpu sebuah balok.</p>
      <p>Pada gambar, balok abu-abu besar memiliki luas ${M.BAL_BIG} dan berada ${M.BAL.bd} satuan di kiri pusat. Persegi merah kecil memiliki luas ${M.BAL_SMALL}. Saat persegi itu bergeser ke kanan, balok menanggapinya. Dekat pusat, persegi itu terlalu ringan, dan balok miring ke kiri. Pada jarak ${M.BAL_D} satuan, ${M.BAL_SMALL} × ${M.BAL_D} sama dengan ${M.BAL_BIG} × ${M.BAL.bd}, dan balok mendatar. Lebih jauh lagi, balok miring ke kanan. Seperti jungkat-jungkit, beban kecil yang jauh dari pusat menyeimbangkan beban besar yang dekat.</p>
      <p>Gambar hanya menghitung bobot dari luas. Dalam desain nyata, banyak hal menambah <b>bobot visual</b>:</p>
      <ul>
        <li><b>Ukuran</b>: yang lebih besar lebih berat.</li>
        <li><b>Nilai dan warna</b>: area gelap, jenuh, atau hangat lebih berat daripada yang terang, kusam, atau dingin.</li>
        <li><b>Keterpencilan</b>: bentuk yang sendirian di ruang kosong lebih berat daripada yang berada di keramaian.</li>
        <li><b>Tekstur dan detail</b>: area yang ramai lebih berat daripada yang polos.</li>
        <li><b>Posisi</b>: bentuk yang jauh dari pusat atau tinggi di dalam gambar lebih berat.</li>
        <li><b>Daya tarik</b>: wajah, kata, atau apa pun yang menarik perhatian.</li>
      </ul>
      <p>Jadi persegi merah itu lebih berat daripada yang ditunjukkan luasnya. Dalam praktik, keseimbangan dinilai dengan mata. Keseimbangan asimetris bersifat informal dan dinamis, dan biasanya menahan perhatian lebih lama daripada simetri.</p>`,
    cam: { target: [ST.beam, 1.4, 0], az: -6, el: 8, dist: 38 }, lit: 'beamB', look: {}, scene: 'beam',
    fig: "Balok menanggapi beban yang bergerak",
  },
  {
    kicker: '2.3', title: "Penekanan dan titik fokus", sub: "apa yang dilihat mata pertama kali, dan bagaimana dibuat demikian",
    body: `
      <p class="lede">Penekanan (emphasis) memberi satu bagian dominasi agar penonton tahu ke mana harus melihat. <b>Titik fokus</b> adalah bagian itu. Tanpa titik fokus, mata mengembara dan tidak ada yang terbaca penting.</p>
      <p>Gambar mengambil hamparan ${M.EMPH.cols * M.EMPH.rows} dan menjadikan satu titik yang sama sebagai titik fokus dengan empat cara:</p>
      <ul>
        <li><b>Kontras</b>: satu hal yang berbeda: ${M.METHODS[0].how}. Kontras nilai, ukuran, bentuk, tekstur, atau arah bekerja dengan cara yang sama.</li>
        <li><b>Ukuran</b>: ${M.METHODS[1].how}.</li>
        <li><b>Keterpencilan</b>: dipisahkan dari kelompok, ia menonjol meskipun tampak sama.</li>
        <li><b>Konvergensi</b>: garis, tepi, atau tatapan yang menunjuk ke arahnya membawa mata ke sana.</li>
      </ul>
      <p>Penempatan juga penting: titik fokus yang sedikit di luar pusat biasanya lebih kuat daripada yang tepat di tengah. Desain boleh punya aksen <b>sekunder</b>, tetapi aksen itu harus tetap bawahan. Beberapa titik fokus yang sama kuat saling bersaing, dan hasilnya terbaca seolah tidak punya titik fokus.</p>
      <p>Penekanan juga bekerja lewat pengurangan: agar satu hal lebih lantang, buat yang lain lebih pelan. Kurangi kontrasnya, sederhanakan, dan dorong ke belakang.</p>`,
    cam: { target: [ST.emph, 0, 0], az: -6, el: 8, dist: 36 }, lit: 'focalE', look: {}, scene: 'emph',
    fig: "Satu titik, dibuat menonjol",
  },
  {
    kicker: '2.4', title: "Kontras", sub: "perbedaan, dan seberapa besar",
    body: `
      <p class="lede">Kontras adalah tingkat perbedaan antarbagian. Kontras tinggi membuat hal-hal terpisah, menonjol, dan terbaca dari jauh. Kontras rendah membuatnya menyatu, mundur, dan terasa tenang.</p>
      <p>Gambar menempatkan dua ubin berdampingan dan membuka empat jenis perbedaan, dari rendah ke tinggi:</p>
      ${tbl(["kontras", 'low', 'high'], M.CONTRASTS.map(c => [c.name, c.low, c.high]))}
      <p>Kontras lain bekerja dengan cara yang sama: tekstur (halus lawan kasar), arah (vertikal lawan diagonal), tepi (keras lawan lembut), suhu (hangat lawan dingin), dan kerapatan (padat lawan jarang).</p>
      <p>Apa yang dilakukan kontras:</p>
      <ul>
        <li><b>Menciptakan penekanan</b>: bagian yang paling kontras menjadi titik fokus.</li>
        <li><b>Menentukan keterbacaan</b>: teks dan figur terbaca ketika nilainya kontras dengan latar.</li>
        <li><b>Menentukan suasana</b>: kontras nilai yang kuat terasa dramatis; nilai yang berdekatan terasa tenang, berkabut, atau lembut.</li>
      </ul>
      <p>Kontras butuh garis dasar. Jika semuanya kontras dengan semuanya, tidak ada yang menonjol. Pilih satu atau dua kontras utama dan pertahankan sisanya tetap konsisten.</p>`,
    cam: { target: [ST.contrast, 0, 0], az: -6, el: 8, dist: 34 }, lit: 'pairC', look: {}, scene: 'contrast',
    fig: "Satu pasang, empat perbedaan",
  },
  {
    kicker: '2.5', title: "Pengulangan dan pola", sub: "motif yang dipakai lagi, dan diulang dalam sebuah sistem",
    body: `
      <p class="lede">Pengulangan (repetition) adalah memakai elemen yang sama lagi: bentuk, warna, garis, goresan. Pola (pattern) adalah pengulangan yang diatur dalam sistem yang dapat diprediksi.</p>
      <p>Gambar dimulai dengan satu <b>motif</b>, persegi terang dengan titik gelap di sudutnya. Diulang sepanjang satu baris, itu adalah <b>pengulangan</b>. Diulang dalam baris dan kolom, ${M.PAT.cols} × ${M.PAT.rows} = ${M.PAT_N} unit, itu adalah <b>pola</b>: penonton dapat memprediksi letak unit berikutnya. Lalu satu unit berputar dan titiknya menjadi merah. <b>Patahan pola</b> itu seketika menjadi titik fokus, karena pola telah mengajari mata apa yang diharapkan.</p>
      <p>Apa yang dilakukan pengulangan:</p>
      <ul>
        <li><b>Menyatukan</b>: bagian yang berulang terbaca sebagai satu kesatuan, bahkan di antara karya yang terpisah.</li>
        <li><b>Membangun irama dan gerak</b>: mata melangkah dari satu pengulangan ke pengulangan berikutnya (halaman berikutnya).</li>
        <li><b>Menyiapkan penekanan</b>: patahan, bagian yang dihilangkan, atau perubahan menonjol di hadapannya.</li>
      </ul>
      <p>Pola dapat dibangun pada kisi (ulangan lurus), digeser setengah unit per baris (half-drop atau bata), dicerminkan, atau diputar. Pengulangan tanpa putus yang terlalu banyak itu monoton, jadi kebanyakan desain memvariasikan skala, warna, atau jarak pola.</p>`,
    cam: { target: [ST.pattern, 0, 0], az: -6, el: 8, dist: 34 }, lit: 'breakP', look: {}, scene: 'pattern',
    fig: "Motif, pola, patahan",
  },
  {
    kicker: '2.5', title: "Irama", sub: "teratur, bergantian, dan progresif",
    body: `
      <p class="lede">Irama (rhythm) adalah pengulangan dengan ketukan: waktu kemunculan elemen yang berulang dan jeda di antaranya, yang dirasakan mata saat bergerak melintasinya.</p>
      <p>Tiga baris pada gambar, masing-masing berisi ${M.RHY.n} batang, menunjukkan tiga jenis irama yang disebut dalam kursus. Garis merah adalah ketukan yang melangkah sepanjang baris.</p>
      <ul>
        <li><b>Irama teratur</b>: ${M.RHYTHMS[0].how}. Mantap, seperti barisan baris-berbaris atau pagar, dan dapat diprediksi.</li>
        <li><b>Irama bergantian</b>: ${M.RHYTHMS[1].how}. Dua motif atau lebih dalam urutan yang berulang (A B A B), seperti garis-garis dua warna atau dinding bata.</li>
        <li><b>Irama progresif</b>: ${M.RHYTHMS[2].how}. Perubahan teratur dalam ukuran, nilai, warna, atau jarak dari satu pengulangan ke yang berikutnya, seperti anak tangga atau riak yang menyebar di air. Irama ini membangun arah dan sering kesan pertumbuhan, pendekatan, atau kedalaman.</li>
      </ul>
      <p>Beberapa buku menyebut irama lain: <b>mengalir</b> (lengkung berulang, seperti ombak) dan <b>acak</b> (ulangan pada jeda tak teratur, seperti daun di tanah).</p>
      <p>Irama juga terjadi di seluruh portofolio. Urutan gambar Sustained Investigation-mu dapat berulang, bergantian, atau progresif: motif yang makin tegas, palet yang bergeser selangkah demi selangkah.</p>`,
    cam: { target: [ST.rhythm, -0.1, 0], az: -6, el: 8, dist: 38 }, lit: 'progressive', look: {}, scene: 'rhythm',
    fig: "Tiga irama, satu ketukan",
  },
  {
    kicker: '2.6', title: "Gerak", sub: "mengarahkan mata, dan kesan gerakan",
    body: `
      <p class="lede">Gerak (movement) adalah jalur yang ditempuh mata penonton melintasi sebuah karya, sekaligus ilusi gerakan di dalamnya.</p>
      <p>Gambar mengikuti satu jalur. Mata ${M.STOPS[0].say}, ${M.STOPS[1].say}, ${M.STOPS[2].say}, ${M.STOPS[3].say}, ${M.STOPS[4].say}, ${M.STOPS[5].say}. Jalur yang baik menjaga mata tetap di dalam bingkai dan membawanya kembali ke hal yang penting. Jalur yang mengarah ke luar tepi, seperti diagonal yang menunjuk ke luar sudut, membuat perhatian bocor.</p>
      <p>Apa yang mengarahkan mata:</p>
      <ul>
        <li><b>Garis dan tepi</b>, nyata atau tersirat: diagonal, deretan bentuk, tatapan, tangan yang menunjuk.</li>
        <li><b>Kontras dan penekanan</b>: mata pertama-tama menuju kontras terkuat, lalu yang terkuat berikutnya.</li>
        <li><b>Pengulangan dan irama</b>: mata melangkah dari ulangan ke ulangan.</li>
        <li><b>Diagonal</b> terasa aktif; horizontal dan vertikal terasa stabil.</li>
        <li><b>Kebiasaan membaca</b>: penonton yang terbiasa membaca teks dari kiri ke kanan sering masuk dari kiri.</li>
      </ul>
      <p>Ilusi gerakan berasal dari keburaman, figur yang diulang pada posisi berurutan, pose diagonal, garis yang menyusul di belakang bentuk, atau urutan bingkai. Ketika <b>waktu</b> menjadi bagian karya (animasi, urutan gambar), gerakannya nyata, bukan tersirat.</p>`,
    cam: { target: [ST.move, 0.4, 0], az: -6, el: 8, dist: 36 }, lit: 'pathM', look: {}, scene: 'move',
    fig: "Jalur mata",
  },
  {
    kicker: '2.7', title: "Proporsi dan skala", sub: "bagian terhadap bagian, dan ukuran terhadap tubuh",
    body: `
      <p class="lede"><b>Proporsi</b> adalah ukuran bagian-bagian dibandingkan satu sama lain dan dengan keseluruhan. <b>Skala</b> adalah ukuran dibandingkan dengan suatu standar, biasanya tubuh manusia atau ukuran lazim suatu benda.</p>
      <p>Proporsi: figur di kiri tingginya tetap, tetapi jumlah kepala yang membentuk tingginya berubah. Digambar kira-kira ${M.PROP.adult} kepala tingginya, ia terbaca sebagai orang dewasa; kira-kira ${M.PROP.child} kepala, sebagai balita. Tinggi tidak berubah sama sekali, hanya perbandingan kepala terhadap tubuh. Desainer memakai proporsi dengan cara yang sama: perbandingan margin terhadap blok, area terang terhadap gelap, lebar suatu bentuk terhadap tingginya. Proporsi yang dilebih-lebihkan adalah alat karikatur, ilustrasi mode, dan distorsi ekspresif.</p>
      <p>Skala: gambar yang sama bisa menjadi kartu pos ${F('postcard').h} × ${F('postcard').w} in, poster ${F('poster').h} × ${F('poster').w} in, atau mural ${F('mural').h} × ${F('mural').w} in. Di samping penonton setinggi ${M.VIEWER} in, kartu pos dipegang di tangan, poster dihadapi muka dengan muka, dan mural mengelilingi tubuh. Skala juga bekerja di dalam gambar. Benda biasa yang dibuat raksasa, atau figur yang dibuat kecil di ruang yang luas, mengubah makna karya.</p>
      <p>Di layar, setiap gambar portofolio tampak berukuran sama, jadi pembaca mengandalkan apa yang kamu isi. CED meminta ukuran tiap karya sebagai tinggi × lebar × kedalaman dalam inci. Untuk karya digital atau virtual, tuliskan ukuran tampilan yang dimaksudkan. Untuk gambar proses atau detail, isi “N/A”.</p>`,
    cam: { target: [ST.scale + 3, 2.6, 0], az: -6, el: 8, dist: 64 }, lit: 'figureP', look: {}, scene: 'scale',
    fig: "Tinggi dalam kepala; format di samping penonton",
  },
  {
    kicker: '2.8', title: "Hubungan figur/latar", sub: "stabil, dapat berbalik, dan ambigu",
    body: `
      <p class="lede">Mata memilah gambar menjadi <b>figur</b> (bentuk positif, bendanya) dan <b>latar</b> (ruang negatif, tempat benda itu berada). Psikolog Denmark Edgar Rubin menggambarkan pemilahan ini pada 1915. Seberapa jelas desain menyelesaikannya adalah sebuah pilihan.</p>
      ${tbl(['kind', "apa yang terjadi"], M.FG_KINDS.map(f => [f.name, f.how]))}
      <ul>
        <li><b>Stabil</b> (kiri): bentuk kecil, gelap, tertutup di atas bidang terang yang luas selalu terbaca sebagai figur. Kebanyakan komunikasi grafis yang jelas bekerja seperti ini.</li>
        <li><b>Dapat berbalik</b> (tengah): dua area berukuran sama berbagi satu tepi. Mata mengambil yang satu sebagai figur, lalu yang lain, bolak-balik. Pada gambar, tiap separuh bergantian maju ke depan. Banyak logo menyembunyikan bentuk kedua di ruang negatifnya dengan cara ini.</li>
        <li><b>Ambigu</b> (kanan): figur dan latar saling terjalin dan tidak bisa diputuskan. Di sini cakram berwarna terang di tempat yang gelap dan gelap di tempat yang terang, sehingga ia milik kedua latar sekaligus.</li>
      </ul>
      <p>Yang cenderung terbaca sebagai figur: area yang lebih kecil, bentuk tertutup, bentuk cembung, area di bawah atau di depan, area yang lebih kontras atau lebih detail, dan bentuk yang dikenal. Merancang ruang negatif dengan sengaja (bukan membiarkannya sebagai sisa) adalah tanda keterampilan yang dapat dilihat pembaca.</p>`,
    cam: { target: [ST.fg, 0, 0], az: -6, el: 8, dist: 48 }, lit: 'reversF', look: {}, scene: 'fg',
    fig: "Stabil, dapat berbalik, ambigu",
  },
  {
    kicker: '2.9', title: "Hubungan dan penjajaran", sub: "apa yang menghubungkan bagian, dan makna menempatkannya bersama",
    body: `
      <p class="lede"><b>Hubungan</b> (connection) adalah segala hal yang menghubungkan bagian atau karya secara visual: garis, warna, bentuk, motif, bahan, atau tepi bersama yang berlanjut dari satu ke yang lain. <b>Penjajaran</b> (juxtaposition) adalah menempatkan hal-hal berdampingan, sering yang berkontras, sehingga pasangan itu sendiri melahirkan makna.</p>
      <p>Gambar menempatkan dua karya berdampingan. Di kiri, ${M.JUX.n * M.JUX.n} persegi dalam kisi yang ketat. Di kanan, ${M.JUX.n * M.JUX.n} persegi yang sama berguguran. Sendiri-sendiri, masing-masing hanya pola. <b>Dijajarkan</b>, keduanya membuat perbandingan yang tidak dibuat oleh salah satunya: tertib dan kacau, sebelum dan sesudah, kendali dan hilangnya kendali. Garis merah yang menembus keduanya adalah <b>hubungan</b>. Bahkan dengan celah di antara karya, garis itu memberi tahu penonton bahwa keduanya saling berkaitan.</p>
      <p>Penjajaran dapat memasangkan:</p>
      <ul>
        <li><b>Bentuk</b> yang berkontras: geometris lawan organik, tajam lawan lembut, besar lawan kecil.</li>
        <li><b>Gambar atau gagasan</b> yang berkontras: alami dan buatan, lama dan baru, publik dan pribadi.</li>
        <li><b>Bahan atau skala</b> yang tak terduga: sesuatu yang ditempatkan di tempat yang bukan miliknya, seperti pada kolase dan citra surealis.</li>
      </ul>
      <p>Dalam portofolio, keduanya bekerja antargambar. Hubungan membantu pembaca melihat bagaimana karya-karya dalam Sustained Investigation saling terkait. Penjajaran yang disengaja, seperti diptik atau pasangan sebelum-sesudah, dapat membawa gagasan yang hanya dirujuk samar oleh tiap gambar.</p>`,
    cam: { target: [ST.juxt, 0.2, 0], az: -6, el: 8, dist: 40 }, lit: 'lineJ', look: {}, scene: 'juxt',
    fig: "Tertib di samping kacau, satu garis menembus keduanya",
  },
  {
    kicker: '2.10', title: "Hierarki", sub: "pertama, kedua, dan terakhir",
    body: `
      <p class="lede">Hierarki (hierarchy) mengurutkan bagian desain menurut kepentingan, sehingga penonton membacanya dalam urutan yang dimaksudkan. Ini adalah penekanan yang diatur dalam tingkatan.</p>
      <p>Gambar dimulai dengan sembilan blok yang sama: tidak ada bagian yang memimpin, dan mata tidak tahu harus mulai dari mana. Lalu blok-blok itu diberi peringkat:</p>
      ${tbl(['level', "dibuat demikian oleh"], M.LEVELS.map((l, i) => [`${i + 1} · ${l.name}`, l.by]))}
      <p>Tiap tingkat menyala merah bergiliran, dalam urutan yang ditempuh mata.</p>
      <p>Alat hierarki adalah prinsip-prinsip lainnya: <b>skala</b> (yang lebih besar dibaca lebih dulu), <b>kontras nilai</b> (yang lebih gelap di atas terang dibaca lebih dulu), <b>warna</b> (aksen jenuh melompat ke depan), <b>posisi</b> (atas dan kiri, bagi penonton yang membaca dari kiri ke kanan), <b>keterpencilan</b> (ruang di sekeliling bagian menaikkan perannya), dan <b>pengelompokan</b> (bagian pada satu tingkat berbagi tampilan).</p>
      <p>Uji yang berguna: sipitkan matamu pada desainmu. Tingkat yang bertahan dari keburaman adalah yang benar-benar memimpin. Jika semuanya bertahan, atau tidak ada yang bertahan, berarti belum ada hierarki. Hierarki paling penting dalam desain grafis, tata letak, dan desain informasi, tetapi sama nyatanya dalam lukisan: subjek utama, bentuk pendukung, dan latar belakang.</p>`,
    cam: { target: [ST.hier, 0.2, 0], az: -6, el: 8, dist: 32 }, lit: 'blocksH', look: {}, scene: 'hier',
    fig: "Sembilan blok, diberi peringkat",
  },
  {
    kicker: '2.11', title: "Pengelompokan Gestalt: kedekatan dan kesamaan", sub: "mengapa mata melihat kelompok, bukan bagian",
    body: `
      <p class="lede">Penonton tidak melihat desain sebagai daftar goresan yang terpisah. Mereka melihat keseluruhan. Para psikolog Gestalt Jerman awal 1900-an, termasuk Max Wertheimer, menggambarkan aturan yang dipakai mata untuk mengelompokkan. Aturan itu menjelaskan mengapa prinsip-prinsip desain bekerja.</p>
      <p>Gambar berisi ${M.GRP.n} × ${M.GRP.n} titik identik dengan jarak merata. Terbaca sebagai kisi, tanpa memihak baris atau kolom. Lalu:</p>
      <ul>
        <li><b>Kedekatan</b> (proximity): hal-hal yang berdekatan dilihat sebagai kelompok. Rapatkan kolom berpasangan, dan ${M.GRP.n * M.GRP.n} titik yang sama terbaca sebagai ${M.GRP.n / 2} kolom ganda. Ruang adalah alat pengelompokan: rapatkan di dalam kelompok dan renggangkan antarkelompok.</li>
        <li><b>Kesamaan</b> (similarity): hal-hal yang tampak serupa (warna, nilai, bentuk, ukuran, tekstur) dilihat sebagai kelompok. Ubah setiap baris selang-seling menjadi merah dan kisi terbaca sebagai baris-baris, meskipun jaraknya tidak berubah.</li>
      </ul>
      <p>Aturan-aturan ini bergabung, dan dapat diadu satu sama lain. Ketika kedekatan dan kesamaan bertentangan, mana yang menang bergantung pada kuat tidaknya tiap petunjuk. Desainer memakainya untuk membuat bagian saling memiliki (kesatuan), membuat satu bagian keluar dari kelompoknya (penekanan lewat keterpencilan atau ketidaksamaan), dan membuat tata letak terbaca dalam potongan yang jelas (hierarki).</p>`,
    cam: { target: [ST.group, 0, 0], az: -6, el: 8, dist: 34 }, lit: 'redG', look: {}, scene: 'group',
    fig: "Titik yang sama, dikelompokkan dua cara",
  },
  {
    kicker: '2.11', title: "Pengelompokan Gestalt: ketertutupan dan kelanjutan", sub: "mata melengkapi, dan mata mengikuti",
    body: `
      <p class="lede">Mata juga mengisi apa yang hilang dan mengikuti apa yang mengalir. Dua aturan Gestalt lagi menggambarkannya.</p>
      <ul>
        <li><b>Ketertutupan</b> (closure) (kiri): mata melengkapi bentuk yang dikenal dari informasi yang tak lengkap. Lingkaran yang terdiri dari ${M.CLO.n} garis putus tetap terbaca sebagai lingkaran meskipun garis putus itu hanya menutupi ${Math.round(100 * M.CLO.min)}% darinya. Desainer sengaja meninggalkan celah: garis tepi yang hanya disarankan melibatkan penonton, dan bentuk yang tersirat oleh tepi di sekitarnya bisa lebih kuat daripada yang digambar.</li>
        <li><b>Kelanjutan</b> (continuation) (kanan): mata mengikuti garis atau lengkung ke arah yang sedang dituju, bahkan melewati hal yang menyelanya. Lengkung merah lewat di belakang sebuah bentuk, namun mata melihat satu garis, bukan dua potongan. Dua garis yang bersilang terbaca sebagai dua garis yang bersambung, bukan empat ruas yang bertemu.</li>
      </ul>
      <p>Kelanjutan adalah cara komposisi mengarahkan mata. Tepi yang sejajar dengan tepi lain, tatapan, atau deretan bentuk yang menunjuk ke suatu tempat, semuanya membawa perhatian penonton (gerak, 2.6). Ketertutupan memungkinkan desain mengatakan lebih banyak dengan lebih sedikit, dan ada di balik banyak kekuatan pemangkasan (cropping) dan bentuk tersirat.</p>
      <p>Gagasan Gestalt lain yang sering diajarkan bersama ini: <b>wilayah bersama</b> (hal-hal di dalam satu batas berkelompok), <b>figur/latar</b> (2.8), dan <b>nasib bersama</b> (hal-hal yang bergerak bersama berkelompok).</p>`,
    cam: { target: [ST.closure, 0, 0], az: -6, el: 8, dist: 46 }, lit: 'dashesC', look: {}, scene: 'closure',
    fig: "Dilengkapi dan dilanjutkan",
  },
  {
    kicker: '2.12', title: "Prinsip dalam portofolio", sub: "bukti visual keterampilan 2-D, dan cara penilaiannya",
    body: `
      <p class="lede">Dalam portofolio, prinsip-prinsip desain dinilai sebagai <b>keterampilan 2-D</b>: penerapan elemen dan prinsip yang dapat dilihat pembaca pada gambar-gambarmu.</p>
      <p><b>Sustained Investigation</b> (${M.SI_SHARE}% dari skor portofolio): baris D, keterampilan 2-D, dinilai 1–3 di seluruh ${M.SI_IMAGES} gambar dan bobotnya ${M.SI_WEIGHT.D}% dari bagian itu (baris A, B, C, D berbobot ${M.SI_WEIGHT.A}%, ${M.SI_WEIGHT.B}%, ${M.SI_WEIGHT.C}%, ${M.SI_WEIGHT.D}%). Pedoman penilaian mengajukan tiga pertanyaan secara berurutan:</p>
      <ol>
        <li>Apakah bukti visual mencakup beberapa karya dengan keterampilan <b>baik</b> (cakap)? Jika tidak: 1.</li>
        <li>Apakah mencakup beberapa karya dengan keterampilan <b>mahir</b> (sangat berkembang)? Jika tidak: 2.</li>
        <li>Apakah bukti visual di <b>semua</b> karya mencakup rentang keterampilan dari baik hingga mahir? Jika tidak: 2. Jika ya: 3.</li>
      </ol>
      <p>Gambar menilai empat portofolio rekaan. Portofolio C punya karya yang mahir tetapi juga yang lebih lemah, jadi berhenti di 2. Hanya D, yang baik hingga mahir di seluruhnya, memperoleh 3. Setiap gambar dihitung, termasuk gambar proses.</p>
      <p><b>Selected Works</b> (${M.SW_SHARE}%): satu skor holistik 1–5 atas bukti tertulis, keterampilan, dan sintesis. Keterampilan di sana digambarkan sebagai dasar (2), sedang (3), baik (4), dan mahir (5).</p>
      <p>Tulisan tentang prinsip masuk ke kolom <b>Processes</b> (Selected Works ${M.FIELDS.processesSW} karakter, Sustained Investigation ${M.FIELDS.processesSI}). Sebutkan pilihan yang spesifik: “memangkas figur agar ruang negatif membentuk bentuk kedua” menunjukkan keterampilan. “Memakai keseimbangan dan kontras” hanyalah label.</p>`,
    cam: { target: [ST.rowd + 0.4, 0.3, 0], az: -6, el: 8, dist: 52 }, lit: 'rulesD', look: {}, scene: 'rowd',
    fig: "Baris D, diputuskan",
  },
];

const uniU = s => M.U(s, 'unity'), balDs = s => M.balD(M.U(s, 'beam')), em = s => M.METHODS[M.cycle(s, 'emph', M.METHODS.length).k];
const ct = s => M.CONTRASTS[M.cycle(s, 'contrast', M.CONTRASTS.length).k];
export const PLATES = {
  frameO: { text: "Bidang gambar: permukaan datar tempat desain berada. Tepinya bagian dari desain: setiap bentuk ditempatkan terhadap tepi itu.", facts: () => [['format', `${M.FRAME_O.w} × ${M.FRAME_O.h} (potret)`]] },
  shapesO: { text: "Lima bentuk abu-abu: satu blok besar, satu blok sedang, tiga persegi kecil. Bentuk yang sama, tersebar atau tertata.", facts: s => [['now', M.openW(M.U(s, 'open')) > 0.5 ? 'arranged' : 'scattered']] },
  focalO: { text: "Cakram merah: kontras terkuat dalam desain. Setelah ditata, ia menjadi titik fokus yang dituju bentuk-bentuk lain.", facts: () => [["penekanan lewat", "warna, ukuran, dan keterpencilan"]] },
  frameU: { text: "Selembar kertas berisi dua puluh ubin dalam kisi.", facts: () => [['grid', `${M.UNI.cols} × ${M.UNI.rows}`]] },
  tilesU: { text: "Seperti ubin dalam kisi: pengulangan dan perataan menyatukannya; yang bervariasi (ukuran, sudut, nilai) menambah variasi.", facts: s => [['varied', `${M.uniK(uniU(s))} of ${M.UNI_N}`], ["terbaca sebagai", M.uniZone(M.uniK(uniU(s)))]] },
  scaleU: { text: "Skala dari monoton (semua sama) sampai kacau (semua beda). Kebanyakan desain yang kuat condong ke ujung yang menyatu, dengan variasi yang terkendali.", facts: s => [['now', M.uniZone(M.uniK(uniU(s)))]] },
  symS: { text: "Keseimbangan simetris (formal): separuh kiri mencerminkan separuh kanan pada sumbu vertikal.", facts: () => [['feels', "stabil, formal, tenang"]] },
  pairs: { text: "Pasangan bercermin: setiap bentuk dipasangkan dengan kembarannya pada jarak yang sama dari sumbu. Bergerak bersama, keduanya tetap seimbang.", facts: () => [['pairs', "3, ditambah satu bentuk pada sumbu"]] },
  radialS: { text: "Keseimbangan radial: satu unit diulang mengelilingi pusat, berputar.", facts: () => [['repeats', `${M.RADIAL.n}`], ["antarulangan", `${M.RAD_STEP}°`]] },
  centre: { text: "Pusat desain radial: setiap ulangan menunjuk ke sana, sehingga pusat menjadi titik fokus.", facts: () => [["penekanan lewat", 'convergence']] },
  frameB: { text: "Bidang gambar. Garis tengah vertikalnya berfungsi sebagai titik tumpu: bobot di kirinya memiringkan desain ke kiri.", facts: () => [['fulcrum', "garis tengah"]] },
  bigB: { text: "Blok abu-abu besar: beban besar yang tenang di dekat pusat.", facts: () => [['area', `${M.BAL_BIG}`], ['distance', `${M.BAL.bd}`], ['moment', `${M.BAL_ML}`]] },
  smallB: { text: "Persegi merah kecil: beban kecil yang bergeser ke luar sampai menyeimbangkan blok.", facts: s => [['area', `${M.BAL_SMALL}`], ['distance', balDs(s).toFixed(1)], ['moment', M.balMR(balDs(s)).toFixed(1)]] },
  beamB: { text: "Balok: bobot visual × jarak dari pusat di tiap sisi. Balok mendatar ketika keduanya sama (di sini bobot dihitung dari luas saja).", facts: s => [['left', `${M.BAL_ML}`], ['right', M.balMR(balDs(s)).toFixed(1)], ['beam', M.balSay(balDs(s))]] },
  frameE: { text: "Hamparan titik sejenis pada bidang gambar.", facts: () => [['dots', `${M.EMPH.cols * M.EMPH.rows}`]] },
  fieldE: { text: "Hamparan: titik-titik yang tetap sama, latar tempat satu titik menonjol.", facts: s => [["dibuat lebih pelan oleh", em(s).key === 'isolation' ? "berkerumun" : "tetap sama"]] },
  focalE: { text: "Titik fokus: satu titik yang dibuat mendominasi.", facts: s => [["penekanan lewat", em(s).name], ['how', em(s).how]] },
  leadsE: { text: "Garis konvergen: garis nyata atau tersirat yang semuanya mengarah ke satu tempat menuntun mata ke sana.", facts: () => [['lines', "4, dari sudut-sudut"]] },
  frameC: { text: "Dua bentuk berdampingan pada bidang gambar.", facts: () => [["jenis yang ditunjukkan", `${M.CONTRASTS.length}`]] },
  pairC: { text: "Sepasang ubin: kontras adalah besarnya perbedaan di antara keduanya.", facts: s => [["kontras", ct(s).name], ['low', ct(s).low], ['high', ct(s).high]] },
  frameP: { text: "Bidang gambar, diisi unit demi unit.", facts: () => [['units', `${M.PAT_N}`]] },
  motifP: { text: "Motif: unit yang berulang. Titik yang ditempatkan di luar pusat persegi memberinya arah, sehingga unit yang diputar terlihat.", facts: () => [['parts', "persegi terang, titik gelap"]] },
  patternP: { text: "Pola: motif yang diulang dalam sistem baris dan kolom yang dapat diprediksi.", facts: s => [['now', M.patSay(M.U(s, 'pattern'))]] },
  breakP: { text: "Patahan: satu unit diputar 90° dan diberi warna. Terhadap pola yang teratur, ia menjadi titik fokus.", facts: () => [['at', `kolom ${M.PAT.brk[0] + 1}, baris ${M.PAT.brk[1] + 1}`]] },
  frameR: { text: "Tiga baris batang pada bidang gambar.", facts: () => [["batang per baris", `${M.RHY.n}`]] },
  regular: { text: "Irama teratur: satu elemen pada satu jeda, berulang terus.", facts: () => [['height', `${M.RHY.reg}`]] },
  alternating: { text: "Irama bergantian: dua elemen bergiliran dalam urutan tetap.", facts: () => [['heights', `${M.RHY.alt[0]}, ${M.RHY.alt[1]}, ${M.RHY.alt[0]}, ${M.RHY.alt[1]} …`]] },
  progressive: { text: "Irama progresif: tiap ulangan berubah dengan langkah yang sama, membangun arah.", facts: () => [['from', `${M.rhyH(2, 0)}`], ['to', `${M.rhyH(2, M.RHY.n - 1).toFixed(2)}`], ['step', `${M.RHY.dp}`]] },
  beatR: { text: "Ketukan: mata melangkah dari batang ke batang. Jeda antarulangan adalah tempo irama.", facts: () => [["lintasan per putaran", `${M.BEATS}`]] },
  frameM: { text: "Tata letak potret yang dirancang untuk mengarahkan mata.", facts: () => [['format', `${M.MOVE.w} × ${M.MOVE.h}`]] },
  layoutM: { text: "Diagonal menuntun masuk dari kiri bawah; dua bentuk sekunder mengoper mata berkeliling dan kembali.", facts: () => [['diagonal', "aktif, menuntun mata masuk"]] },
  focalM: { text: "Titik fokus: tempat jalur berlabuh, dan tempat ia kembali.", facts: () => [['visited', "dua kali per putaran"]] },
  pathM: { text: "Jalur mata melintasi tata letak: masuk, titik fokus, bentuk sekunder, kembali ke titik fokus.", facts: s => [['now', `mata ${M.STOPS[M.moveLeg(M.U(s, 'move')) + 1].say}`]] },
  figureP: { text: "Figur dengan tinggi tetap, proporsinya berubah menurut ukuran kepala terhadap tubuh.", facts: s => [["kepala tingginya", M.headsAt(M.U(s, 'scale')).toFixed(1)], ['adult', `about ${M.PROP.adult}`], ['toddler', `about ${M.PROP.child}`]] },
  headsP: { text: "Tinggi kepala ditandai di sisi: kepala dipakai sebagai satuan untuk mengukur keseluruhan.", facts: s => [['heads', M.headsAt(M.U(s, 'scale')).toFixed(1)]] },
  formatsS: { text: "Gambar yang sama dalam tiga ukuran. Skala mengubah cara penonton bertemu karya: di tangan, berhadapan, atau mengelilingi.", facts: () => M.FORMATS.map(f => [f.name, `${f.h} × ${f.w} in`]) },
  viewerS: { text: "Penonton: standar yang menjadi ukuran skala.", facts: () => [['height', `${M.VIEWER} in`]] },
  stableF: { text: "Stabil: bentuk kecil, gelap, tertutup di atas latar terang yang luas. Selalu terbaca sebagai figur.", facts: () => [['figure', "cakram"], ['ground', "lembaran"]] },
  reversF: { text: "Dapat berbalik: dua separuh berluas sama pada satu tepi bersama. Masing-masing bisa dilihat sebagai figur, bergantian, tetapi tidak keduanya sekaligus.", facts: s => [["figur saat ini", `separuh ${M.fgSide(M.U(s, 'fg'))}`]] },
  ambigF: { text: "Ambigu: cakram terang di latar gelap dan gelap di latar terang, sehingga ia milik keduanya dan figur serta latar tidak bisa diputuskan.", facts: () => [['figure', 'unsettled']] },
  orderJ: { text: "Karya pertama: kisi persegi yang ketat.", facts: () => [['squares', `${M.JUX.n * M.JUX.n}`]] },
  chaosJ: { text: "Karya kedua: persegi yang sama, berguguran. Di samping kisi, ia terbaca sebagai kekacauan.", facts: s => [['scattered', `${Math.round(100 * M.juxW(M.U(s, 'juxt')))}%`]] },
  lineJ: { text: "Garis penghubung: satu elemen yang dibawa melewati kedua karya, sehingga terbaca sebagai sepasang atau satu seri.", facts: () => [["terhubung lewat", "garis dan warna yang sama"]] },
  frameH: { text: "Halaman berisi sembilan blok.", facts: () => [['blocks', `${M.BLOCKS.length}`]] },
  blocksH: { text: "Blok-blok itu, diberi peringkat menjadi tingkatan menurut ukuran, nilai, dan posisi.", facts: s => { const l = M.hierLevel(M.U(s, 'hier')); return l < 0 ? [['levels', `${M.LEVELS.length}`]] : [['reading', `tingkat ${l + 1}: ${M.LEVELS[l].name}`], ['because', M.LEVELS[l].by]]; } },
  frameG: { text: "Hamparan titik identik berjarak merata.", facts: () => [['dots', `${M.GRP.n * M.GRP.n}`]] },
  dotsG: { text: "Titik-titik. Didekatkan berpasangan menurut kolom, mereka berkelompok karena kedekatan.", facts: s => [["pengelompokan menurut", M.grpPhase(M.U(s, 'group'))]] },
  redG: { text: "Titik merah pada setiap baris selang-seling: serupa dalam warna, mereka berkelompok karena kesamaan.", facts: () => [["baris merah", `${M.GRP.n / 2} of ${M.GRP.n}`]] },
  dashesC: { text: "Ketertutupan: lingkaran dari garis putus yang dilengkapi mata. Garis tipis adalah apa yang diisi oleh mata.", facts: s => [['dashes', `${M.CLO.n}`], ['covered', `${Math.round(100 * M.cloCover(M.U(s, 'closure')))}%`]] },
  curveC: { text: "Kelanjutan: garis mulus yang diikuti mata melewati bentuk yang menutupi sebagian darinya.", facts: () => [["terlihat sebagai", "satu garis"]] },
  blockC: { text: "Bentuk penutup. Ke mana pun ia bergeser, garis di belakangnya tetap terbaca bersambung.", facts: () => [['hides', "bagian dari garis"]] },
  worksD: { text: "Lima belas gambar, tiap batang adalah keterampilan yang dilihat pembaca di dalamnya (rekaan). Abu-abu: dasar atau sedang. Biru: baik. Merah: mahir.", facts: s => [4, 3, 2, 1].map(l => [M.SKILL[l], `${M.count(lvl(s, 'rowd').levels, l)}`]) },
  rulesD: { text: "Aturan keputusan baris D: tiga pertanyaan diajukan berurutan, berhenti pada jawaban tidak yang pertama.", facts: s => [['portfolio', lvl(s, 'rowd').key], ['score', `${M.rowD(lvl(s, 'rowd').levels)} dari 3`]] },
  scoreD: { text: "Tempat pertanyaan berhenti, dan skor yang diberikannya.", facts: s => [['score', `${M.rowD(lvl(s, 'rowd').levels)}`]] },
};
