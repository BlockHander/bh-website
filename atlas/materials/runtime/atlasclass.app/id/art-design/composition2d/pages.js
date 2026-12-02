// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const pc = x => `${Math.round(100 * x)}%`;
const f = M.f;
const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const sq = M.SQUARES.map(q => f(q.s, 3));
const neg = M.NEG.gap.map(g => pc(M.posShare(g)));
const view = k => M.VIEWS.find(v => v.key === k);

export const PAGES = [
  {
    kicker: "Bab 4", title: "Komposisi dan ruang", sub: "bidang gambar, strukturnya, alur mata, dan ilusi kedalaman",
    body: `
      <p class="lede">Komposisi adalah penataan segala sesuatu di dalam tepi sebuah karya: di mana tiap benda diletakkan, seberapa besar, apa yang dibiarkan kosong, dan urutan mata penonton menemukan semuanya.</p>
      <p>Gambar ini menunjukkan keputusan dasarnya. <b>Bidang gambar</b> datar (${M.PLANE.w} × ${M.PLANE.h}, format 3:2) memuat satu <b>titik fokus</b> merah dan sebuah horizon. Titik fokus berpindah dari tengah tepat ke tiap empat tempat garis pembagi sepertiga bidang bersilangan, dan horizon ikut bergerak. Tidak ada hal lain yang berubah, tetapi tiap susunan terasa berbeda: tenang atau gelisah, sesak atau lapang.</p>
      <p><b>Ruang</b> berarti dua hal dalam karya 2D. Ruang adalah luas sebenarnya dari bidang gambar, yang dibagi antara bentuk dan ruang di sekitarnya (<b>hubungan figur/latar</b>). Dan ruang adalah <i>ilusi</i> kedalaman: permukaan datar yang dibuat tampak terbuka ke kejauhan.</p>
      <p>Bab ini mengikuti urutan itu: bidang gambar, format dan pemotongannya; struktur yang menatanya (sepertiga, rasio emas, kisi tata letak); bobot visual dan alur mata; ruang negatif; lalu petunjuk yang menciptakan kedalaman, perspektif linear, pemendekan, dan sudut pandang; dan terakhir sketsa kecil, tempat komposisi direncanakan.</p>
      <p>Portofolio AP Seni dan Desain 2D tidak punya ujian tertulis. Komposisi dinilai sebagai bagian dari <b>keterampilan 2D</b>: baris D rubrik Sustained Investigation dan kriteria B skor Selected Works. Daftar keterampilan 2D dari College Board menyebut ruang, bidang, keseimbangan, gerak, penekanan, proporsi, skala, hierarki, dan hubungan figur/latar, yang semuanya dipakai bab ini.</p>
    `,
    cam: { target: [ST.thirds, 4.4, 0], az: -8, el: 10, dist: 52 }, lit: 'focal', look: {}, scene: 'thirds',
    fig: "Titik fokus menemukan tempatnya",
  },
  {
    kicker: '4.1', title: "Bidang gambar dan formatnya", sub: "permukaan datar, bentuknya, dan rasio aspeknya",
    body: `
      <p class="lede">Setiap karya 2D bermula sebagai permukaan datar yang bertepi: kertas, kanvas, cetakan, layar. Permukaan itu adalah <b>bidang gambar</b>, dan tepinya adalah garis-garis pertama dalam komposisi.</p>
      <p>Ada dua cara memandangnya, dan seniman memakai keduanya. Sebagai <b>permukaan datar</b>, ia adalah bidang yang dibagi dengan bentuk, garis, dan bidang, dan semua yang ada di atasnya berhubungan dengan tepi. Sebagai <b>jendela</b>, ia adalah kaca yang kita tembus untuk melihat ruang khayal; Leon Battista Alberti menggambarkan lukisan sebagai jendela terbuka dalam <i>On Painting</i> (1435).</p>
      <p><b>Format</b> adalah bentuk dan ukuran bidang gambar. <b>Rasio aspek</b>-nya adalah lebar banding tinggi, sering ditulis sebagai perbandingan (3:2) atau desimal (lebar ÷ tinggi). Gambar ini mempertahankan satu luas dan mengubah bentuknya:</p>
      ${tbl(['format', "lebar ÷ tinggi", "ditemukan pada"], M.FORMATS.map(F => [F.name, f(M.ratioOf(F), 3), F.where]))}
      <ul>
        <li>Format <b>horizontal</b> (lanskap) menekankan lebar: panorama, ketenangan, gerak dari sisi ke sisi.</li>
        <li>Format <b>vertikal</b> (potret) menekankan tinggi: sosok berdiri, menara, jatuh dari atas ke bawah.</li>
        <li><b>Persegi</b> menarik ke pusat dan ke ketenangan, karena tak ada arah yang mendominasi.</li>
      </ul>
      <p>Kertas ISO berukuran 1:√2 agar selembar yang dipotong dua punya bentuk yang sama: setengah A4 adalah A5. Pilih format sebelum menyusun komposisi, karena bentuk-bentuk yang ditata untuk format lebar jarang bertahan ketika dijejalkan ke format tinggi.</p>
    `,
    cam: { target: [ST.format, 4.8, 0], az: -6, el: 8, dist: 50 }, lit: 'format', look: {}, scene: 'format',
    fig: "Satu luas, lima format",
  },
  {
    kicker: '4.2', title: "Memotong dan membingkai", sub: "memilih tepi dan apa yang dipotongnya",
    body: `
      <p class="lede"><b>Potongan</b> (crop) menentukan apa yang masuk ke gambar dan apa yang dibuang. Menggeser tepi mengubah ukuran subjek, tempatnya, dan apa yang tampaknya dibicarakan, tanpa mengubah subjeknya sama sekali.</p>
      <p>Gambar ini memotong satu bidang ${M.FIELD.w} × ${M.FIELD.h} dengan empat cara. Pada seluruh bidang, subjek merah mengisi ${pc(M.subjShare(M.CROPS[0]))} dari gambar dan hanyalah satu bentuk di antara banyak. Persegi rapat ${M.CROPS[1].w} × ${M.CROPS[1].h} membuatnya ${pc(M.subjShare(M.CROPS[1]))} dari gambar: jelas apa yang dibicarakan. Potongan vertikal ${M.CROPS[2].w} × ${M.CROPS[2].h} (4:5) menaruhnya di persilangan dua garis sepertiga. Potongan terakhir menarik tepinya lurus menembus subjek.</p>
      <ul>
        <li><b>Potongan rapat</b> menaikkan penekanan, skala, dan keakraban, dan bisa membuat benda yang dikenal sulit dikenali. <b>Potongan longgar</b> memberi konteks dan ruang.</li>
        <li>Komposisi <b>tertutup</b> menjaga semuanya di dalam tepi. Komposisi <b>terbuka</b> membiarkan bentuk keluar dari tepi, menyiratkan bahwa gambar berlanjut melewati bingkai.</li>
        <li>Potongan yang menembus sebuah bentuk menciptakan ketegangan. Jika disengaja, itu pilihan yang kuat; jika tidak sengaja (kepala terpotong di dagu, bentuk yang hanya menyinggung tepi sebagai <b>tangen</b>) ia terbaca sebagai kesalahan.</li>
      </ul>
      <p><b>Pembingkaian</b> adalah menata benda-benda di dalam tepi, termasuk bingkai di dalam gambar, seperti ambang pintu, jendela, atau celah di antara bentuk, yang mengurung subjek dan menunjuk kepadanya.</p>
      <p>Pemotongan bekerja di semua medium: kartu bidik yang diangkat saat menggambar dari pengamatan, bingkai kamera, atau potongan di perangkat lunak. Pemotongan juga mengubah format, sehingga keputusan pada 4.1 dibuat lagi.</p>
    `,
    cam: { target: [ST.crop, 5.2, 0], az: -6, el: 8, dist: 58 }, lit: 'cropFrame', look: {}, scene: 'crop',
    fig: "Empat gambar dalam satu bidang",
  },
  {
    kicker: '4.3', title: "Aturan sepertiga", sub: "kisi sembilan dan empat persilangannya",
    body: `
      <p class="lede">Bagi bidang gambar menjadi sepertiga dengan dua garis vertikal dan dua garis horizontal. <b>Aturan sepertiga</b> menyarankan menaruh titik fokus dekat salah satu dari empat persilangan, dan horizon pada salah satu garis, bukan melintasi tengah.</p>
      <p>Pada bidang ${M.PLANE.w} × ${M.PLANE.h} di gambar, garisnya jatuh pada ${f(M.PLANE.w / 3, 0)} dan ${f(2 * M.PLANE.w / 3, 0)} ke samping dan ${f(M.PLANE.h / 3, 2)} dan ${f(2 * M.PLANE.h / 3, 2)} ke atas. Tiap persilangan membagi kedua arah menjadi bagian yang tidak sama, satu banding dua. Titik fokus di tengah dan horizon melewati tengah membagi bidang menjadi dua bagian sama: simetris dan tenang. Di luar tengah, bagian ruang yang lebih besar menjadi aktif, dan mata punya tempat untuk berpindah.</p>
      <p>Namanya berasal dari <i>Remarks on Rural Scenery</i> (1797) karya John Thomas Smith, tetapi ini pedoman, bukan hukum. Menaruh di tengah juga sebuah pilihan: untuk keformalan, simetri, konfrontasi, atau subjek yang menatap lurus keluar. Penilai tidak menilai portofolio dengan memeriksa sepertiga; mereka mencari keputusan yang jelas melayani karya.</p>
      <p>Pakailah sebagai titik awal. Taruh titik fokus, lalu nilai keseimbangan, sisa ruang, dan alur yang ditempuh mata, yang dibahas satu per satu di halaman berikutnya.</p>
    `,
    cam: { target: [ST.thirds, 4.2, 0], az: -4, el: 6, dist: 44 }, lit: 'thirdsGrid', look: {}, scene: 'thirds',
    fig: "Sepertiga dan empat persilangan",
  },
  {
    kicker: '4.4', title: "Rasio emas", sub: "φ ≈ 1.618: apa itu dan apa yang bukan",
    body: `
      <p class="lede">Bagi sebuah garis sehingga keseluruhan berbanding bagian yang lebih panjang seperti bagian yang lebih panjang berbanding bagian yang lebih pendek. Rasio yang memenuhinya adalah <b>rasio emas</b>, φ (phi) = (1 + √5) ÷ 2 = ${f(M.PHI, 6)}…</p>
      <p>Euklides menjelaskan pembagian ini, sebagai “rasio ekstrem dan rata-rata,” dalam <i>Elements</i> sekitar 300 SM. Angka-angkanya saling terkait: 1 ÷ φ = φ − 1 = ${f(1 / M.PHI, 3)}, dan φ² = φ + 1 = ${f(M.PHI ** 2, 3)}. <b>Persegi panjang emas</b> punya sisi dengan rasio φ. Potong satu persegi dari salah satu ujung dan sisanya kembali menjadi persegi panjang emas, yang dilakukan gambar ini ${M.GOLD.n} kali: dari sisi pendek ${sq[0]}, persegi-persegi itu ${sq.slice(1, 5).join(', ')} dan seterusnya, tiap persegi panjang sisanya tetap ${f(M.PHI, 3)} banding 1.</p>
      <p>Rasio <b>bilangan Fibonacci</b> yang bersebelahan (${M.FIB.join(', ')}…) mendekati φ: 8 ÷ 5 = ${f(8 / 5, 3)}, 13 ÷ 8 = ${f(13 / 8, 3)}, 21 ÷ 13 = ${f(21 / 13, 3)}.</p>
      <p><b>Potongan emas</b> sebuah lebar jatuh ${f(M.GOLDEN_CUT, 3)} dari jalan menyeberang (${f(1 - M.GOLDEN_CUT, 3)} dari sisi lain), dekat dengan garis dua pertiga pada ${f(2 / 3, 3)}. “Kisi phi” adalah kisi sepertiga yang ditarik sedikit ke tengah. Sebagian desainer memakainya dengan sengaja: Le Corbusier membangun sistem proporsi Modulor-nya (1948) di atasnya.</p>
      <p>Berhati-hatilah dengan mitosnya. Klaim bahwa Parthenon, Piramida Agung, <i>Mona Lisa</i>, atau cangkang nautilus dibangun berdasarkan φ tidak bertahan terhadap pengukuran yang cermat; kebanyakan bergantung pada pemilihan titik yang diukur. Percobaan sejak Gustav Fechner pada 1870-an tidak menunjukkan secara meyakinkan bahwa orang lebih menyukai persegi panjang emas. Ini hanya salah satu sistem proporsi di antara yang lain (√2 pada kertas, rasio sederhana seperti 2:3), bukan rumus keindahan.</p>
    `,
    cam: { target: [ST.golden, 4.6, 0], az: -4, el: 6, dist: 46 }, lit: 'squares', look: {}, scene: 'golden',
    fig: "Persegi panjang emas di dalam persegi panjang emas",
  },
  {
    kicker: '4.5', title: "Kisi tata letak", sub: "margin, kolom, talang, dan baris",
    body: `
      <p class="lede"><b>Kisi</b> adalah sekumpulan pemandu tak terlihat yang membagi bidang gambar menjadi bagian-bagian teratur. Elemen yang diletakkan di atasnya berbagi tepi dan lebar, sehingga halaman, poster, atau serangkaian karya tetap menyatu.</p>
      <ul>
        <li><b>Margin</b>: ruang antara tepi halaman dan area aktif tempat isi diletakkan.</li>
        <li><b>Kolom</b>: pembagian vertikal area aktif. <b>Baris</b> membaginya secara horizontal; kolom dan baris bersama-sama membentuk <b>modul</b>.</li>
        <li><b>Talang</b> (gutter): celah antara kolom dan baris.</li>
      </ul>
      <p>Kisi pada gambar adalah halaman ${M.PAGE.w} × ${M.PAGE.h} in dengan margin ${M.PAGE.m} in, menyisakan area aktif ${M.LIVE.w} × ${M.LIVE.h} in. Empat kolom dengan talang ${M.PAGE.gut} in masing-masing lebarnya (${M.LIVE.w} − 3 × ${M.PAGE.gut}) ÷ 4 = ${M.COL} in; lima baris masing-masing tingginya ${M.ROW} in. Blok yang membentang <i>n</i> kolom adalah <i>n</i> lebar kolom ditambah <i>n</i> − 1 talang: dua kolom ${M.spanW(2)} in, tiga ${M.spanW(3)} in, keempatnya ${M.spanW(4)} in.</p>
      <p>Enam blok yang sama berpindah ke tiga tata letak. Tiap blok dimulai dan berakhir di tepi kolom, sehingga gambar, judul, dan teks rata ke mana pun mereka bergeser. Keselarasan itu menciptakan <b>kesatuan</b>; perbedaan ukuran sepanjang kisi menciptakan <b>hierarki</b>, memberi tahu penonton apa yang dibaca lebih dulu.</p>
      <p><i>Grid Systems in Graphic Design</i> (1981) karya Josef Müller-Brockmann memaparkan metodenya bagi desainer. Kisi juga berguna di luar tata letak: rangkaian foto modular, panel dalam urutan, atau struktur dasar seorang pelukis. Melanggar kisi satu kali, dengan sengaja, adalah cara kuat untuk memberi penekanan pada satu elemen.</p>
    `,
    cam: { target: [ST.grid + 0.6, 4.8, 0], az: -4, el: 6, dist: 46 }, lit: 'img', look: {}, scene: 'grid',
    fig: "Satu kisi, tiga tata letak",
  },
  {
    kicker: '4.6', title: "Bobot visual", sub: "apa yang membuat bagian gambar terasa berat",
    body: `
      <p class="lede">Sebagian bagian komposisi menarik mata lebih kuat dari yang lain dan tampak lebih berat. Tarikan itu adalah <b>bobot visual</b>, dan menyeimbangkannya menjaga komposisi agar tidak terasa akan terguling.</p>
      <p>Bobot bertambah karena:</p>
      <ul>
        <li><b>Ukuran</b>: bentuk yang lebih besar lebih berat.</li>
        <li><b>Nilai dan kontras</b>: bentuk gelap di atas latar terang (atau terang di atas gelap) lebih berat daripada bentuk yang nilainya dekat dengan latarnya.</li>
        <li><b>Warna</b>: warna jenuh dan hangat lebih berat daripada yang kusam dan dingin (bab 3).</li>
        <li><b>Keterpencilan</b>: bentuk yang sendirian lebih berat daripada bentuk yang sama di tengah keramaian.</li>
        <li><b>Posisi</b>: bentuk yang jauh dari pusat, dan tinggi dalam gambar, lebih berat.</li>
        <li><b>Detail dan tekstur</b>: area yang ramai lebih berat daripada yang polos; wajah dan kata menarik mata lebih dulu.</li>
      </ul>
      <p>Gambar ini mengubahnya menjadi kaidah praktis rekaan: bobot = luas × faktor nilai (${M.VW.light} untuk terang, ${M.VW.dark} untuk gelap), dan efek putarnya = bobot × jarak dari pusat, seperti jungkat-jungkit. Persegi terang besar (sisi ${M.LEFT.side}, bobot ${M.weightOf(M.LEFT)}) berada ${M.LEFT.d} dari pusat: ${M.weightOf(M.LEFT)} × ${M.LEFT.d} = ${M.MOM_L}. Persegi gelap kecil (sisi ${M.RIGHT.side}, bobot ${M.weightOf(M.RIGHT)}) menyeimbangkannya hanya pada ${f(M.D_EVEN, 2)} dari pusat, karena ${M.weightOf(M.RIGHT)} × ${f(M.D_EVEN, 2)} = ${M.MOM_L}.</p>
      <p>Tak ada yang mengukur bobot dengan cara ini; matalah yang menilainya. Tetapi gagasannya nyata: bentuk kecil, gelap, terpencil di tempat jauh bisa menyeimbangkan bentuk besar yang pucat di dekat tengah. Itulah keseimbangan asimetris, yang di bab 2 disandingkan dengan simetri dan keseimbangan radial.</p>
    `,
    cam: { target: [ST.weight, 4.4, 0], az: -4, el: 6, dist: 48 }, lit: 'dense', look: {}, scene: 'weight',
    fig: "Bobot melawan jarak",
  },
  {
    kicker: '4.7', title: "Alur mata", sub: "pintu masuk, titik fokus, dan gerak melewati sebuah komposisi",
    body: `
      <p class="lede">Penonton tidak menyerap sebuah gambar sekaligus. Mata mendarat di suatu tempat, biasanya titik penekanan terbesar, lalu berpindah dari satu area ke area berikutnya. Merancang rute itu adalah merancang <b>gerak</b>.</p>
      <p>Alur mata pada gambar ini adalah alur yang mungkin untuk gambarnya, perhentian demi perhentian:</p>
      <ol>${M.STOPS.map(q => `<li><b>${q.name[0].toUpperCase() + q.name.slice(1)}</b>: ${q.why}.</li>`).join('')}</ol>
      <p>Dari deretan itu alur berbelok kembali ke titik fokus, sehingga mata berputar di dalam gambar dan tidak keluar darinya.</p>
      <p>Yang menggerakkan mata:</p>
      <ul>
        <li><b>Kontras</b>: mata pertama-tama menuju perbedaan terkuat dalam nilai, warna, ukuran, atau detail.</li>
        <li><b>Garis dan tepi</b>, nyata atau <b>tersirat</b>: garis pandang, gerakan menunjuk, tepi yang sejajar.</li>
        <li><b>Diagonal</b> terasa aktif dan membawa mata sepanjang garisnya; horizontal dan vertikal terasa stabil.</li>
        <li><b>Pengulangan</b> membentuk irama yang diikuti mata.</li>
        <li><b>Hierarki</b>: pertama, kedua, dan ketiga yang jelas, sehingga mata tahu ke mana harus pergi selanjutnya.</li>
      </ul>
      <p>Waspadai jalan keluar. Garis kuat yang berlari lurus ke sudut membawa mata keluar dari gambar; bentuk dekat tepi yang berbelok ke dalam mengirimnya kembali. Studi pelacakan mata pada layar yang penuh teks menemukan bahwa pembaca bahasa yang ditulis dari kiri ke kanan cenderung mulai dari kiri atas, jadi di tempat teks penting, itulah pintu masuk yang wajar.</p>
    `,
    cam: { target: [ST.path, 4.4, 0], az: -4, el: 6, dist: 44 }, lit: 'eyepath', look: {}, scene: 'path',
    fig: "Rute untuk mata",
  },
  {
    kicker: '4.8', title: "Ruang negatif", sub: "hubungan figur/latar; ruang sebagai bentuk",
    body: `
      <p class="lede">Setiap bagian bidang gambar adalah <b>ruang positif</b> (bentuk-bentuk, figur) atau <b>ruang negatif</b> (ruang di sekitar dan di antara bentuk, latar). Ruang negatif bukan sisa: ia punya bentuk sendiri, dan bentuk itu bagian dari komposisi.</p>
      <p>Gambar ini menaruh empat persegi gelap di sudut bidang ${M.NEG.side} × ${M.NEG.side}. Lihat persegi-persegi itu dan ruangnya hanya latar; lihat ruangnya dan ia menjadi tanda silang. Saat celah melebar dari ${M.NEG.gap[0]} ke ${M.NEG.gap[1]}, bagian bidang yang ditempati persegi turun dari ${neg[0]} ke ${neg[1]}, dan tanda silang tumbuh dari retakan menjadi bentuk yang lebih kuat.</p>
      <ul>
        <li><b>Hubungan figur/latar</b>: bagaimana bentuk positif dan negatif berhubungan. Ketika keduanya terbaca sebagai bentuk, hubungannya <b>ambigu</b> dan bisa terbalik bolak-balik, seperti pada gambar vas-atau-dua-wajah yang diterbitkan psikolog Edgar Rubin pada 1915.</li>
        <li>Ruang negatif <b>aktif</b> punya bentuk yang disengaja dan bekerja: memisahkan, membingkai, atau menunjuk. Ruang negatif <b>pasif</b> adalah yang tersisa setelah bentuk-bentuk diletakkan.</li>
        <li><b>Ruang untuk memandang atau bergerak</b>: menyisakan lebih banyak ruang di depan subjek yang menghadap atau bergerak ke suatu arah memberinya tempat untuk pergi.</li>
      </ul>
      <p><i>Composition</i> (1899) karya Arthur Wesley Dow mengajarkan gagasan Jepang <b>notan</b>, keseimbangan massa terang dan gelap, sebagai latihan dasar untuk ini. Menggambar bentuk-bentuk negatif, bukan bendanya, juga cara baku untuk mendapatkan proporsi yang tepat, karena bentuk yang tidak dikenal digambar sebagaimana terlihat, bukan sebagaimana diperkirakan.</p>
    `,
    cam: { target: [ST.negative - 0.8, 5.6, 0], az: -4, el: 6, dist: 48 }, lit: 'cross', look: {}, scene: 'negative',
    fig: "Ruang di antaranya adalah bentuk",
  },
  {
    kicker: '4.9', title: "Tumpang tindih, ukuran, dan penempatan", sub: "membuat permukaan datar tampak dalam",
    body: `
      <p class="lede">Bidang gambar itu datar, tetapi beberapa petunjuk membuatnya terbaca sebagai ruang yang dalam. Masing-masing adalah sesuatu yang sudah dipakai mata untuk menilai jarak di dunia nyata.</p>
      <p>Gambar ini dimulai dengan lima bentuk identik berdampingan, lalu menambahkan petunjuk satu per satu:</p>
      <ul>
        <li><b>Tumpang tindih</b>: bentuk yang menutupi sebagian bentuk lain berada di depannya. Ini petunjuk tunggal terkuat, dan bekerja bahkan tanpa yang lain.</li>
        <li><b>Ukuran relatif</b>: dari benda-benda yang identik, yang lebih kecil tampak lebih jauh. Di sini tiap bentuk berukuran ${f(M.DEPTH.shrink, 2)} dari yang sebelumnya, sehingga yang kelima berukuran ${f(M.scaleOf(M.DEPTH.n - 1), 2)} dari yang pertama.</li>
        <li><b>Penempatan vertikal</b>: di atas tanah, benda yang lebih jauh berada lebih tinggi dalam gambar, lebih dekat ke horizon. (Di atas ketinggian mata sebaliknya: awan yang lebih jauh berada lebih rendah, lebih dekat ke horizon.)</li>
      </ul>
      <p>Dua petunjuk lagi menceritakan hal yang sama: <b>detail dan tekstur</b> menjadi makin halus dan rapat seiring jarak, dan <b>perspektif atmosferik</b>, petunjuk terakhir yang ditambahkan gambar, dibahas di halaman berikutnya.</p>
      <p>Bersama-sama mereka membagi gambar menjadi <b>latar depan</b>, <b>latar tengah</b>, dan <b>latar belakang</b>. Sedikit petunjuk menghasilkan <b>ruang dangkal</b>, seperti lapisan kertas yang berdekatan; banyak petunjuk menghasilkan <b>ruang dalam</b>. Tak ada yang lebih baik. Bidang datar yang saling menumpuk juga keterampilan 2D (bidang dan lapisan sama-sama ada dalam daftar College Board), dan petunjuk yang saling bertentangan, seperti bentuk kecil yang menumpuk bentuk besar, bisa menciptakan ambiguitas dengan sengaja.</p>
    `,
    cam: { target: [ST.depth, 4.6, 0], az: -4, el: 6, dist: 56 }, lit: 'shapes5', look: {}, scene: 'depth',
    fig: "Petunjuk kedalaman ditambahkan satu per satu",
  },
  {
    kicker: '4.10', title: "Perspektif atmosferik", sub: "jarak dalam nilai, kontras, dan warna",
    body: `
      <p class="lede">Udara tidak sepenuhnya jernih. Uap air dan debu menghamburkan cahaya, jadi semakin jauh sesuatu, semakin banyak udara di antaranya dan mata, dan semakin ia memudar. Inilah <b>perspektif</b> <b>atmosferik</b> (atau <b>aerial</b>).</p>
      <p>Seiring jarak, benda menjadi:</p>
      <ul>
        <li><b>Lebih terang dalam nilai</b> dan <b>lebih rendah dalam kontras</b>: bagian gelap naik menuju nilai langit.</li>
        <li><b>Kurang detail</b>, dengan tepi lebih lembut.</li>
        <li><b>Kurang jenuh</b> dan <b>lebih dingin</b>, bergeser menuju biru.</li>
      </ul>
      <p>Pada gambar, tiap bentuk memakai tinta yang sama, dipudarkan lebih banyak semakin jauh ke belakang: yang terjauh sebesar ${pc(M.hazeOf(M.DEPTH.n - 1))}. Dengan tumpang tindih, ukuran, dan penempatan yang sudah ada, kabut menyempurnakan kedalaman. Leonardo da Vinci menggambarkan efek ini dalam catatannya tentang melukis, dan pelukis lanskap memakainya sejak itu.</p>
      <p>Ini bekerja di medium apa pun. Pada gambar, tekan lebih keras dan jaga tepi tetap tajam di depan, lebih ringan dan lebih lembut di belakang. Pada foto, kabut atau halimun yang melakukannya; pada karya digital, lapisan dengan <b>opasitas</b> lebih rendah atau ditutup bidang pucat yang <b>transparan</b>. Membaliknya (jarak gelap dan tajam di belakang latar depan yang pucat) meratakan ruang atau membuatnya aneh, yang juga bisa menjadi tujuannya.</p>
    `,
    cam: { target: [ST.depth - 2.4, 4, 0], az: -4, el: 6, dist: 40 }, lit: 'far', look: {}, scene: 'depth',
    fig: "Makin pucat seiring jarak",
  },
  {
    kicker: '4.11', title: "Perspektif linear: satu titik", sub: "garis horizon, titik hilang, ortogonal",
    body: `
      <p class="lede"><b>Perspektif linear</b> adalah sistem geometris untuk menggambar kedalaman: garis sejajar yang menjauh dari penonton digambar menyatu, sampai bertemu di <b>titik hilang</b> pada <b>garis horizon</b>.</p>
      <p>Filippo Brunelleschi mendemonstrasikannya di Florence pada awal 1400-an, dan Alberti menuliskan metodenya pada 1435. Istilah-istilahnya:</p>
      <ul>
        <li><b>Garis horizon</b>: <b>ketinggian mata</b> penonton. Di sanalah horizon berada, terlihat atau tidak.</li>
        <li><b>Titik hilang</b> (VP): tempat garis sejajar yang menjauh bertemu, di horizon.</li>
        <li><b>Ortogonal</b>: garis menjauh yang digambar menuju VP. Tepi horizontal dan vertikal yang sejajar bidang gambar tetap horizontal dan vertikal.</li>
      </ul>
      <p>Dalam <b>perspektif satu titik</b> benda menghadap kita tepat lurus, sehingga sisi depannya digambar dalam bentuk sebenarnya dan setiap tepi yang menjauh berlari ke satu VP. Kotak pada gambar mempertahankan sisi depan ${M.ONE.box[0]} × ${M.ONE.box[1]} saat mengitari VP; sisi belakangnya adalah sisi depan yang diskalakan ${M.ONE.k} dari jalan menuju VP.</p>
      <p>Letaknya terhadap ketinggian mata menentukan apa yang tampak. <b>Di bawah</b> horizon kita memandang ke bawah dan melihat sisi atasnya; <b>di atas</b>, kita melihat sisi bawahnya; <b>tepat di</b> horizon, tidak keduanya. Di kiri VP sisi kanannya tampak, di kanan sisi kirinya. Lorong, jalan, dan ruangan yang dilihat lurus sepanjang panjangnya adalah pemandangan satu titik.</p>
    `,
    cam: { target: [ST.onept, 4.6, 0], az: -4, el: 6, dist: 50 }, lit: 'orth1', look: {}, scene: 'onept',
    fig: "Satu titik hilang",
  },
  {
    kicker: '4.11', title: "Perspektif linear: dua titik", sub: "sebuah sudut menghadap penonton",
    body: `
      <p class="lede">Putar kotak sehingga satu sudut menunjuk ke penonton, dan tak ada sisi yang lurus terhadap bidang gambar. Kini tepi horizontalnya berlari menjauh ke dua arah, masing-masing ke titik hilangnya sendiri pada garis horizon yang sama: <b>perspektif dua titik</b>.</p>
      <p>Untuk membangunnya, seperti yang dilakukan gambar:</p>
      <ol>
        <li>Gambar garis horizon dan dua titik hilang di atasnya (di sini berjarak ${2 * M.TWO.vp} satuan).</li>
        <li>Gambar <b>tepi depan</b>, sudut vertikal terdekat dengan penonton (tingginya ${M.TWO.edge} satuan).</li>
        <li>Tarik garis dari puncak dan dasarnya ke tiap titik hilang.</li>
        <li>Pilih tempat sisi-sisi berakhir dan gambar tepi vertikal belakangnya di antara garis-garis itu.</li>
        <li>Dari tiap tepi belakang, tarik garis ke titik hilang yang <i>berlawanan</i>. Tempat garis-garis itu bersilang adalah sudut terjauh bagian atas (atau bawah).</li>
      </ol>
      <p>Tepi vertikal tetap vertikal. Aturan yang sama berlaku seperti pada satu titik: di bawah ketinggian mata sisi atas tampak, di atasnya sisi bawah. Titik hilang yang berjauhan memberi pandangan tenang dan wajar; yang berdekatan melebih-lebihkan kedalaman dan mendistorsi kotak.</p>
      <p>Jika dilihat dari jauh di atas atau di bawah, garis vertikal benda yang tinggi juga menyatu, menuju titik hilang ketiga di atas atau di bawah gambar: <b>perspektif tiga titik</b>, pandangan pada 4.13. Perspektif adalah alat untuk ruang yang meyakinkan, tetapi banyak karya 2D yang kuat membengkokkan atau mengabaikannya, meratakan ruang atau mencampur sudut pandang dengan sengaja.</p>
    `,
    cam: { target: [ST.twopt, 4.6, 0], az: -4, el: 6, dist: 54 }, lit: 'vp2', look: {}, scene: 'twopt',
    fig: "Dua titik hilang",
  },
  {
    kicker: '4.12', title: "Pemendekan (foreshortening)", sub: "panjang yang hilang ke dalam kedalaman",
    body: `
      <p class="lede">Bentuk yang menunjuk ke arah atau menjauh dari penonton tampak lebih pendek dari panjang sebenarnya, dan ujung terdekatnya tampak lebih besar. Menggambar itu disebut <b>foreshortening</b> (pemendekan).</p>
      <p>Gambar ini memiringkan kartu ke belakang dari posisi tegak. Dengan mengabaikan konvergensi perspektif, panjang yang miring θ menjauhi bidang gambar digambar sepanjang cos θ: pada 60° kartu ${M.CARD.h} satuan digambar setinggi ${f(M.CARD.h * M.shortOf(60), 0)} satuan (cos 60° = ${f(M.shortOf(60), 2)}); pada ${M.CARD.tilt[1]}° menjadi ${f(M.CARD.h * M.shortOf(M.CARD.tilt[1]), 2)} (× ${f(M.shortOf(M.CARD.tilt[1]), 2)}). Lebarnya, yang tidak miring, tetap sama. Lingkaran di atasnya menjadi <b>elips</b> yang sumbu pendeknya cos θ dari sumbu panjangnya.</p>
      <ul>
        <li>Lengan yang menunjuk ke penonton: tangan menjulang, lengan bawah nyaris lenyap, dan bentuk-bentuknya <b>saling menumpuk</b>.</li>
        <li>Permukaan meja yang dilihat dari kursi: jauh lebih dalam dalam kenyataan daripada di atas kertas.</li>
        <li>Bibir cangkir atau roda yang berputar menjauh: sebuah elips, makin pipih makin dekat ke ketinggian mata.</li>
      </ul>
      <p>Kesalahan yang umum adalah menggambar apa yang kamu tahu (lengan itu panjang) dan bukan apa yang kamu lihat. <b>Membidik</b> (sighting) membantu: pegang pensil sejauh lengan, ukur satu bagian terhadap bagian lain, dan pindahkan perbandingannya. Pemendekan yang dilebih-lebihkan, dengan bagian dekat dibuat lebih besar lagi, adalah cara membuat bentuk seolah meledak ke arah penonton.</p>
    `,
    cam: { target: [ST.fore, 4.6, 0], az: -14, el: 12, dist: 48 }, lit: 'drawn', look: {}, scene: 'fore',
    fig: "Dimiringkan menjauh, digambar lebih pendek",
  },
  {
    kicker: '4.13', title: "Sudut pandang", sub: "setinggi mata, pandangan burung, dan pandangan cacing",
    body: `
      <p class="lede">Tempat penonton berdiri adalah keputusan komposisi. Naikkan atau turunkan mata dan horizon bergerak, sisi-sisi benda yang berbeda muncul, dan watak subjek berubah.</p>
      <p>Gambar ini mempertahankan satu blok ${M.BLOCK.w} × ${M.BLOCK.h} × ${M.BLOCK.d} m dan menggerakkan mata; lembaran di sampingnya adalah gambar yang akan dibuat mata itu.</p>
      <ul>
        <li><b>Setinggi mata</b> (${view('level').eye} m, orang dewasa berdiri): biasa dan netral. Horizon memotong blok tepat pada ${view('level').eye} m, karena apa pun pada ketinggian mata berada di garis horizon. Karena alasan yang sama, di tanah datar, kepala orang dewasa berdiri yang sama tinggi dengan penonton berjajar di sepanjang horizon, dekat atau jauh.</li>
        <li><b>Pandangan burung</b> (${view('bird').eye} m): dari atas. Bagian atas tampak, horizon naik tinggi atau keluar dari gambar, dan subjek bisa tampak kecil, terpetakan, atau rentan.</li>
        <li><b>Pandangan cacing</b> (${view('worm').eye} m): dari dekat tanah. Horizon turun rendah, blok menjulang, dan tepi vertikal mulai menyatu ke atas. Subjek tampak monumental atau mengancam.</li>
      </ul>
      <p>Sudut pandang yang tak terduga adalah salah satu cara paling sederhana untuk membuat subjek yang dikenal terasa baru. Mencoba satu subjek dari beberapa sudut pandang adalah bentuk langsung dari <b>eksperimen</b>, dan serangkaian karya bisa berporos pada bagaimana sudut pandang mengubah makna.</p>
    `,
    cam: { target: [ST.view - 1.8, 4.4, 0], az: -6, el: 8, dist: 66 }, lit: 'eye', look: {}, scene: 'view',
    fig: "Tiga ketinggian mata",
  },
  {
    kicker: '4.14', title: "Sketsa kecil dan studi", sub: "merencanakan komposisi sebelum membuatnya",
    body: `
      <p class="lede">Komposisi jarang tepat pada percobaan pertama. <b>Sketsa kecil</b> (thumbnail) adalah sketsa kecil yang cepat dari bentuk-bentuk besar sebuah komposisi, dibuat untuk membandingkan pilihan sebelum memutuskan satu.</p>
      <p>Gambar ini mencoba ${M.THUMBS.length} susunan dari tiga hal yang sama (subjek, batang gelap, dan horizon), lalu mengerjakan masing-masing pada ukuran studi secara bergiliran:</p>
      <ol>${M.THUMBS.map(t => `<li>${t.name}</li>`).join('')}</ol>
      <ul>
        <li>Gambar sketsa kecil dalam <b>rasio aspek yang sama</b> dengan karya akhir, dengan bingkai digambar lebih dulu, atau rencananya tidak akan bisa dipindahkan.</li>
        <li>Buat kecil dan sederhana: bentuk besar dan tiga atau empat nilai, tanpa detail. Intinya adalah strukturnya.</li>
        <li>Ubah satu hal pada satu waktu: potongan, sudut pandang, horizon, ukuran subjek, pola terang dan gelap.</li>
      </ul>
      <p><b>Studi komposisi</b> membawa sketsa kecil terkuat lebih jauh: lebih besar, dengan nilai yang sudah dikerjakan, kadang warna, dalam bahan karya akhir. Studi menunjukkan masalah selagi masih murah untuk diperbaiki.</p>
      <p>Inilah <b>latihan, eksperimen, dan revisi</b> dalam pengertian College Board, dan hal itu bisa diperlihatkan. 15 gambar Sustained Investigation boleh memuat detail dan gambar proses, sehingga halaman sketsa kecil di samping karya jadi adalah bukti visual tentang bagaimana komposisi itu ditemukan.</p>
    `,
    cam: { target: [ST.thumbs - 0.6, 5, 0], az: -4, el: 6, dist: 64 }, lit: 'pick', look: {}, scene: 'thumbs',
    fig: "Enam rencana dan satu studi",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const foc = s => { const q = M.cycle(s, 'thirds', M.FOCAL.length); return M.FOCAL[q.go > 0.5 ? q.next : q.k]; };
const fmt = s => { const q = M.cycle(s, 'format', M.FORMATS.length, 0.7); return M.FORMATS[q.go > 0.5 ? q.next : q.k]; };
const crop = s => { const q = M.cycle(s, 'crop', M.CROPS.length); return M.CROPS[q.go > 0.5 ? q.next : q.k]; };
const gold = s => M.SQUARES[M.cycle(s, 'golden', M.GOLD.n).k];
const lay = s => { const q = M.cycle(s, 'grid', M.LAYOUTS.length, 0.7); return M.LAYOUTS[q.go > 0.5 ? q.next : q.k]; };
const dW = s => M.dAt(M.clk(s, 'weight'));
const stop = s => { const p = M.pathAt(M.clk(s, 'path')); return M.STOPS[p.move > 0.5 ? p.next : p.k]; };
const gap = s => M.gapAt(M.clk(s, 'negative'));
const cues = s => { const on = M.cuesAt(M.U(s, 'depth')); return M.CUES.filter(q => on[q.key] > 0.5).map(q => q.name).join(', ') || 'none'; };
const one = s => { const c = M.oneAt(M.clk(s, 'onept')); return M.showsOf(c.x, c.y, M.ONE.box[0], M.ONE.box[1], M.ONE.hz); };
const two = s => { const c = M.twoAt(M.clk(s, 'twopt')); return c.y + M.TWO.edge < M.TWO.hz ? 'top' : c.y > M.TWO.hz ? 'underside' : "bukan sisi atas maupun sisi bawah"; };
const tilt = s => M.tiltOf(M.clk(s, 'fore'));
const vw = s => { const v = M.viewAt(s); return { ...v, name: M.VIEWS[v.go > 0.5 ? v.next : v.k].name }; };
const thumb = s => { const q = M.thumbAt(s); return q.go > 0.5 ? q.next : q.k; };
const shows = o => ['top', 'bottom', 'left', 'right'].filter(k => o[k]).map(k => k === 'bottom' ? 'underside' : `${k}${k === 'top' ? '' : ' side'}`).join(' and ') || "hanya sisi depannya";
export const PLATES = {
  plane: { text: "Bidang gambar: permukaan datar karya. Di sini persegi panjang 3:2, format bingkai film 35 mm.", facts: () => [['size', `${M.PLANE.w} × ${M.PLANE.h}`], ["rasio aspek", f(M.PLANE.w / M.PLANE.h, 2)]] },
  horizon: { text: "Garis horizon: tempat tanah bertemu langit. Melewati tengah, ia membagi bidang menjadi dua bagian sama; pada garis sepertiga, ia memberi lebih banyak ruang untuk langit atau tanah.", facts: s => [['height', `${f(M.horizonOf(foc(s)), 2)} dari bawah`]] },
  thirdsGrid: { text: "Kisi sepertiga: dua garis vertikal dan dua garis horizontal yang membagi bidang menjadi sembilan bagian sama. Keempat persilangannya adalah tempat yang lazim untuk titik fokus.", facts: () => [["vertikal pada", `${f(M.PLANE.w / 3, 0)} dan ${f(2 * M.PLANE.w / 3, 0)} ke samping`], ["horizontal pada", `${f(M.PLANE.h / 3, 2)} dan ${f(2 * M.PLANE.h / 3, 2)} ke atas`]] },
  focal: { text: "Titik fokus: area penekanan terbesar, tempat mata mendarat pertama. Menggesernya mengubah keseimbangan dan ruang seluruh gambar.", facts: s => { const p = foc(s); return [["kini pada", p.name], ['effect', p.note]]; } },
  format: { text: "Format: bentuk dan ukuran bidang gambar. Rasio aspeknya adalah lebar ÷ tinggi.", facts: s => { const F = fmt(s), z = M.sizeOf(F); return [['format', F.name], ["lebar ÷ tinggi", f(M.ratioOf(F), 3)], ["digambar di", `${f(z.w, 2)} × ${f(z.h, 2)}`]]; } },
  ghosts: { text: "Lima format standar digambar dengan luas yang sama, sehingga hanya bentuknya yang berbeda.", facts: () => [['area', `masing-masing ${M.FMT_AREA} satuan persegi`]] },
  subject: { text: "Satu subjek di tengah tiap format. Pada format lebar, ruang di sampingnya mendominasi; pada format tinggi, ruang di atas dan bawah.", facts: s => [['format', fmt(s).name]] },
  field: { text: "Bidang: semua yang bisa dimasukkan seniman, sebelum dipotong.", facts: () => [['size', `${M.FIELD.w} × ${M.FIELD.h}`]] },
  subjectC: { text: "Subjek: satu cakram, tidak pernah dipindah. Hanya potongan yang mengubah seberapa besar dan seberapa di tengahnya ia tampak.", facts: s => [["bagian dari potongan", pc(M.subjShare(crop(s)))]] },
  cropFrame: { text: "Potongan: bingkai yang menentukan apa yang ada di gambar. Semua di luarnya terbuang.", facts: s => { const C = crop(s); return [['crop', C.name], ['size', `${C.w} × ${C.h}`], ["subjek mengisi", pc(M.subjShare(C))], ['effect', C.note]]; } },
  gold: { text: "Persegi panjang emas: sisi panjangnya φ ≈ 1.618 kali sisi pendeknya.", facts: () => [['sides', `${f(M.PHI * M.GOLD.h, 3)} × ${M.GOLD.h}`], ['φ', f(M.PHI, 6)]] },
  squares: { text: "Persegi yang dipotong bergiliran dari persegi panjang emas. Sisi tiap persegi adalah sisi pendek persegi panjang tempatnya dipotong; tiap persegi berukuran 1 ÷ φ dari yang sebelumnya.", facts: s => { const q = gold(s); return [["sisi persegi", f(q.s, 3)], ["menyusut sebesar", `× ${f(1 / M.PHI, 3)} setiap kali`]]; } },
  rest: { text: "Persegi panjang yang tersisa setelah tiap potongan: emas lagi, karena φ − 1 = 1 ÷ φ.", facts: s => { const r = gold(s).rest; return [['sides', `${f(Math.max(r.w, r.h), 3)} × ${f(Math.min(r.w, r.h), 3)}`], ['ratio', f(Math.max(r.w, r.h) / Math.min(r.w, r.h), 3)]]; } },
  thirdsLine: { text: "Potongan emas dari lebar (merah, 0.618 ke samping) dibandingkan garis dua pertiga (abu-abu, 0.667): dekat, tetapi tidak sama.", facts: () => [["potongan emas", f(M.GOLDEN_CUT, 3)], ["dua pertiga", f(2 / 3, 3)], ['difference', `${f((2 / 3 - M.GOLDEN_CUT) * M.PHI * M.GOLD.h, 2)} satuan pada persegi panjang ini`]] },
  page: { text: "Halaman ukuran letter dengan margin sama di sekelilingnya.", facts: () => [['page', `${M.PAGE.w} × ${M.PAGE.h} in`], ['margins', `${M.PAGE.m} in`], ["area aktif", `${M.LIVE.w} × ${M.LIVE.h} in`]] },
  columns: { text: "Kisi: empat kolom dan lima baris di dalam margin, dipisahkan talang. Kolom dan baris bersama-sama membentuk modul.", facts: () => [['column', `${M.COL} in`], ['row', `${M.ROW} in`], ['gutter', `${M.PAGE.gut} in`]] },
  img: { text: "Blok gambar: selalu selebar bilangan bulat kolom dan baris, sehingga rata dengan teks bagaimanapun tata letaknya berubah.", facts: s => { const L = lay(s), [, cs, , rs] = L.img; return [['layout', L.name], ['spans', `${cs} kolom × ${rs} baris`], ['size', `${M.spanW(cs)} × ${M.spanH(rs)} in`]]; } },
  blocks: { text: "Blok judul dan teks: masing-masing dimulai dan berakhir pada kisi, yang menjaga tepinya tetap rata.", facts: s => [["judul membentang", `${lay(s).head[1]} column${lay(s).head[1] > 1 ? 's' : ''}`]] },
  fulcrum: { text: "Pusat bidang gambar: bobot visual berputar di sekitarnya, seperti pada jungkat-jungkit.", facts: () => [] },
  wplane: { text: "Bidang gambar, diseimbangkan pada pusatnya. Ia miring ke sisi yang bobot × jaraknya lebih besar (kaidah praktis rekaan).", facts: s => [['left', f(M.MOM_L, 1)], ['right', f(M.weightOf(M.RIGHT) * dW(s), 1)]] },
  heavy: { text: "Persegi besar yang terang: besar, tetapi nilainya dekat dengan latarnya dan berada dekat pusat.", facts: () => [['area', `${M.LEFT.side ** 2}`], ["faktor nilai", `${M.LEFT.value}`], ['distance', `${M.LEFT.d}`], ["bobot × jarak", `${M.MOM_L}`]] },
  dense: { text: "Persegi kecil yang gelap: seperempat luasnya, tetapi gelap terhadap latar pucat. Cukup jauh ke luar, ia menyeimbangkan yang besar.", facts: s => [['area', `${M.RIGHT.side ** 2}`], ["faktor nilai", `${M.RIGHT.value}`], ["jarak kini", f(dW(s), 2)], ["seimbang pada", f(M.D_EVEN, 2)]] },
  pplane: { text: "Bidang gambar yang disusun untuk menggerakkan mata dalam lingkaran. Blok pucat di kanan bawah tenang: alurnya melewatinya.", facts: () => [] },
  focal2: { text: "Titik fokus: kontras terkuat dalam gambar, dan perhentian pertama.", facts: () => [['stop', '1']] },
  diag: { text: "Garis diagonal: aktif dan berarah, ia memandu mata dari titik fokus turun ke kiri.", facts: () => [['stop', '2']] },
  bar: { text: "Batang gelap yang tinggi di dekat tepi kiri: ia menangkap mata sebelum keluar dan membelokkannya ke atas.", facts: () => [['stop', '3']] },
  row: { text: "Tiga cakram berulang: pengulangan membentuk irama yang membawa mata menyeberang dan kembali ke awal.", facts: () => [['stop', '4']] },
  eyepath: { text: "Alur mata: rute yang mungkin, dari titik fokus mengitari gambar dan kembali. Alur tertutup menjaga mata tetap di dalam bingkai.", facts: s => { const q = stop(s); return [['now', q.name], ['why', q.why]]; } },
  negplane: { text: "Bidang gambar: setiap bagiannya adalah bentuk positif atau ruang negatif.", facts: () => [['size', `${M.NEG.side} × ${M.NEG.side}`]] },
  shapes: { text: "Bentuk positif: empat persegi gelap di sudut-sudut.", facts: s => [['side', f(M.squareOf(gap(s)), 2)], ["bagian dari bidang", pc(M.posShare(gap(s)))]] },
  cross: { text: "Ruang negatif: celah antara persegi-persegi, yang terbaca sebagai tanda silang begitu kamu melihatnya.", facts: s => [['width', f(gap(s), 2)], ["bagian dari bidang", pc(1 - M.posShare(gap(s)))]] },
  depthPlane: { text: "Bidang gambar datar dengan tanah di bawah horizon. Kedalamannya sepenuhnya ilusi.", facts: () => [] },
  horizon2: { text: "Horizon: bentuk di tanah berada lebih tinggi, lebih dekat ke horizon, semakin jauh ia dimaksudkan berada.", facts: () => [] },
  shapes5: { text: "Bentuk-bentuk identik. Hanya petunjuk tumpang tindih, ukuran, penempatan, dan kabut yang membuat sebagian tampak lebih jauh.", facts: s => [["petunjuk aktif", cues(s)], ["langkah ukuran", `× ${M.DEPTH.shrink}`]] },
  far: { text: "Bentuk terjauh: terkecil, tertinggi, di belakang yang lain, dan paling pucat.", facts: () => [['size', `${f(M.scaleOf(M.DEPTH.n - 1), 2)} dari yang terdekat`], ['faded', pc(M.hazeOf(M.DEPTH.n - 1))]] },
  onePlane: { text: "Bidang gambar: kotak digambar di atasnya, datar.", facts: () => [] },
  horizon1: { text: "Garis horizon, setinggi mata penonton. Di atasnya kita melihat sisi bawah; di bawahnya, sisi atas.", facts: () => [['height', `${M.ONE.hz}`]] },
  vp1: { text: "Titik hilang: tempat semua tepi yang berlari lurus ke belakang dari penonton bertemu.", facts: () => [['on', "garis horizon"]] },
  orth1: { text: "Ortogonal: garis-garis yang menjauh, ditarik dari tiap sudut sisi depan ke titik hilang.", facts: () => [["semuanya bertemu di", "titik hilang"]] },
  box1: { text: "Kotak dalam perspektif satu titik: sisi depan mempertahankan bentuk sebenarnya; sisi belakang adalah sisi depan yang diskalakan menuju titik hilang.", facts: s => [["sisi depan", `${M.ONE.box[0]} × ${M.ONE.box[1]}`], ["skala sisi belakang", `${M.ONE.k}`], ["kita melihat", shows(one(s))]] },
  twoPlane: { text: "Bidang gambar untuk gambar dua titik.", facts: () => [] },
  horizon3: { text: "Garis horizon setinggi mata: kedua titik hilang berada di atasnya.", facts: () => [['height', `${M.TWO.hz}`]] },
  vp2: { text: "Dua titik hilang: satu untuk tiap kelompok tepi horizontal kotak.", facts: () => [['apart', `${2 * M.TWO.vp} units`]] },
  lines2: { text: "Garis konstruksi dari tepi kotak ke titik hilang. Sudut terjauh adalah tempat garis-garis ke titik hilang yang berlawanan bersilang.", facts: () => [] },
  box2: { text: "Kotak dengan sudut menghadap: tepi vertikal tetap vertikal; tepi horizontal menjauh ke dua titik hilang.", facts: s => [["tepi depan", `${M.TWO.edge} units`], ["kita melihat", `dua sisi dan ${two(s)}`]] },
  table: { text: "Permukaan meja tempat kartu berdiri.", facts: () => [] },
  card: { text: "Kartu, berengsel pada tepi bawahnya dan miring ke belakang menjauhi bidang gambar.", facts: s => [["tinggi sebenarnya", `${M.CARD.h}`], ['tipped', `${Math.round(tilt(s))}°`]] },
  drawn: { text: "Gambar kartu: tingginya menyusut menjadi cos θ dari tinggi sebenarnya; lebarnya tidak berubah; lingkaran menjadi elips.", facts: s => [["tinggi yang digambar", f(M.CARD.h * M.shortOf(tilt(s)), 2)], ["cos θ", f(M.shortOf(tilt(s)), 2)]] },
  ruler: { text: "Tinggi sebenarnya (abu-abu) dibandingkan tinggi yang digambar (merah).", facts: s => [['true', `${M.CARD.h}`], ['drawn', f(M.CARD.h * M.shortOf(tilt(s)), 2)]] },
  ground5: { text: "Tanah datar, dipakai bersama oleh mata dan blok.", facts: () => [] },
  block: { text: "Sebuah blok, diputar sehingga dua sisinya menghadap mata.", facts: () => [['size', `${M.BLOCK.w} × ${M.BLOCK.h} × ${M.BLOCK.d} m`]] },
  eye: { text: "Mata: ketinggiannya menentukan sudut pandang. Ia tetap berada pada jarak sama dari pusat blok dan memandangnya.", facts: s => { const v = vw(s); return [["tinggi mata", `${f(v.eye, 1)} m`], ['view', v.name]]; } },
  level: { text: "Setinggi mata: garis datar dari mata. Dalam gambar, itulah garis horizon.", facts: s => [['height', `${f(vw(s).eye, 1)} m`]] },
  drawing: { text: "Gambar yang akan dibuat mata ini, dengan memproyeksikan tiap sudut blok ke arah mata ke bidang gambar.", facts: s => [['view', vw(s).name]] },
  thumbsA: { text: "Enam sketsa kecil: subjek, batang, dan horizon yang sama ditata dengan enam cara.", facts: () => [['format', "3:2, sama dengan studinya"]] },
  pick: { text: "Sketsa kecil yang sedang ditimbang. Masing-masing dicoba pada ukuran lebih besar sebelum satu dipilih.", facts: s => [['thumbnail', `${thumb(s) + 1} of ${M.THUMBS.length}`], ['plan', M.THUMBS[thumb(s)].name]] },
  study: { text: "Studi komposisi: rencana yang dikerjakan lebih besar, sehingga keseimbangan dan ruangnya bisa dinilai.", facts: s => [["dari sketsa kecil", `${thumb(s) + 1}`]] },
};
