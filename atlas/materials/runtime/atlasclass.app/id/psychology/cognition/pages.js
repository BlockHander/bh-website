// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js; data marked hypothetical or illustrative are invented to show a
// pattern, and the published results (Miller, Ebbinghaus, Loftus and Palmer) are the published figures.
import * as M from './model.js';
import { ST } from './world.js';

const pc = (x, n = 0) => `${(100 * x).toFixed(n)}%`;
const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const MS = M.MILLER, G = M.GLASS, I = M.IQ;
const ebbTable = tbl(["waktu sejak belajar", ...M.EBB_T.slice(0, 4)], [['savings', ...M.EBB.slice(0, 4).map(r => `${r[1]}%`)]]) +
  tbl(["waktu sejak belajar", ...M.EBB_T.slice(4)], [['savings', ...M.EBB.slice(4).map(r => `${r[1]}%`)]]);
const ctxTable = tbl(['learned', "dites di darat", "dites di bawah air"], [["di darat", M.CTX[0].words, M.CTX[1].words], ['underwater', M.CTX[2].words, M.CTX[3].words]]);
const glassTable = tbl(["pertanyaan seminggu sebelumnya", "menjawab ya pada pecahan kaca"], G.map(g => [g.verb === 'no speed question' ? "tanpa pertanyaan tentang kecepatan" : `‘…ketika mereka ${g.verb} satu sama lain?’`, `${g.yes} dari ${g.n} (${pc(g.yes / g.n)})`]));

export const PAGES = [
  {
    kicker: "Bab 2", title: "Kognisi", sub: "persepsi, berpikir, memori, dan inteligensi",
    body: `
<p class="lede">Kognisi adalah segala yang dilakukan pikiran dengan informasi: menerimanya dan memahaminya, berpikir dan memutuskan dengannya, menyimpannya dan mengambilnya kembali, serta kemampuan-kemampuan yang hendak diukur tes inteligensi.</p>
<p>Gambar mengikuti informasi melalui memori sebagaimana digambarkan oleh <b>model multi-penyimpanan</b>. Dalam setiap putaran, ${M.STORE.n} stimulus tiba (ilustrasi, bukan data). Sebagian besar memudar dari <b>memori sensorik</b> dalam sekejap karena tak seorang pun memperhatikannya. ${M.STORE_ATT} yang diperhatikan (merah) masuk ke <b>memori jangka pendek</b> dan dijaga tetap hidup oleh pengulangan; ${M.STORE_LTM} di antaranya <b>disandikan</b> ke dalam <b>memori jangka panjang</b>, dari mana <b>pengambilan kembali</b> dapat membawanya kembali.</p>
<p>Bab ini membahas, secara berurutan:</p>
<ul>
<li><b>Persepsi</b> (2.1): bagaimana otak mengorganisasi sensasi, apa yang dimasukkan perhatian, dan bagaimana kita melihat kedalaman.</li>
<li><b>Berpikir</b> (2.2): konsep dan prototipe, pemecahan masalah, serta jalan pintas dan bias dalam penilaian.</li>
<li><b>Memori</b> (2.3–2.7): sistem-sistemnya, lalu penyandian, penyimpanan, pengambilan kembali, dan lupa, serta bagaimana ingatan dibangun ulang setiap kali diingat.</li>
<li><b>Inteligensi</b> (2.8): teori tentang apa itu, bagaimana tes disusun dan diberi skor, dan apa yang membuat tes andal, valid, dan adil.</li>
</ul>
<p>Ujian AP memberi unit ini 15–25% bobotnya. Sebagian besar soal menggambarkan suatu situasi (siswa yang belajar, seorang saksi, sebuah tes) dan menanyakan konsep mana yang ditunjukkannya, atau meminta Anda membaca desain dan data sebuah studi.</p>`,
    cam: { target: [ST.stores + 0.6, 2.4, 0], az: -8, el: 14, dist: 72 }, lit: 'items', look: {}, scene: 'stores',
    fig: "Informasi melalui memori",
  },
  {
    kicker: '2.1', title: "Persepsi", sub: "pemrosesan bottom-up dan top-down; pengelompokan Gestalt",
    body: `
      <p class="lede"><b>Sensasi</b> adalah indra yang mendeteksi energi; <b>persepsi</b> adalah otak yang mengorganisasi dan menafsirkannya. Masukan yang sama bisa dipersepsikan dengan cara berbeda.</p>
      <ul>
        <li><b>Pemrosesan bottom-up</b> membangun persepsi dari ciri mentah masukan: garis, tepi, warna.</li>
        <li><b>Pemrosesan top-down</b> memakai apa yang sudah kamu ketahui dan harapkan untuk menafsirkannya. Itulah sebabnya kamu bisa membaca kata tulisan tangan yang berantakan, atau mendengar kata-kata dalam lagu yang kamu kenal.</li>
        <li><b>Skema</b> adalah kerangka mental yang mengorganisasi pengetahuan dan memandu apa yang kamu harapkan. <b>Set perseptual</b> adalah kesiapan untuk mempersepsikan satu hal dan bukan hal lain, yang dibentuk oleh skema, konteks, harapan, emosi, dan budaya: kalau diberi tahu sebuah sketsa ambigu adalah bebek, kamu melihat bebek.</li>
      </ul>
      <p><b>Psikologi Gestalt</b> (Wertheimer, Köhler, Koffka) berpendapat bahwa keseluruhan berbeda dari jumlah bagian-bagiannya: pikiran mengelompokkan ciri menjadi keseluruhan menurut aturannya sendiri. Gambar ini memakai ${M.GRID * M.GRID} cakram identik dan mengubah satu hal pada satu waktu:</p>
      <ul>
        <li><b>Figur dan latar</b>: cakram-cakram menonjol sebagai figur di atas papan, yaitu latarnya. Pada gambar yang bisa terbalik (sebuah vas atau dua wajah), keduanya bertukar tempat.</li>
        <li><b>Kedekatan</b>: benda yang berdekatan dikelompokkan. Geser kolom-kolom menjadi berpasangan dan kamu melihat tiga pasang.</li>
        <li><b>Kemiripan</b>: benda yang serupa dalam warna, bentuk, atau ukuran dikelompokkan. Warnai baris selang-seling dan kamu melihat baris.</li>
        <li><b>Penutupan</b>: celah diisi agar terlihat bentuk utuh yang dikenal. Empat busur terlihat sebagai satu lingkaran.</li>
      </ul>
      <p>Tidak ada yang berubah pada cakram-cakram itu dari satu pengelompokan ke pengelompokan berikutnya: pengelompokan dilakukan oleh pengamat.</p>`,
    cam: { target: [ST.gestalt, 3.4, 0], az: -6, el: 6, dist: 46 }, lit: 'discs', look: {}, scene: 'gestalt',
    fig: "Pikiran mengelompokkan apa yang dilihatnya",
  },
  {
    kicker: '2.1', title: "Perhatian", sub: "perhatian selektif, efek pesta koktail, dan apa yang gagal kita lihat",
    body: `
      <p class="lede">Pada setiap saat, indra menerima jauh lebih banyak daripada yang bisa diproses pikiran. <b>Perhatian selektif</b> memusatkan kesadaran pada sebagian kecil darinya, dan sisanya sebagian besar tak diperhatikan.</p>
      <ul>
        <li><b>Efek pesta koktail</b>: di ruangan yang bising kamu mengikuti satu percakapan, namun namamu sendiri yang disebut di tempat lain tetap menarik perhatianmu, jadi masukan yang tidak diperhatikan dipantau sampai taraf tertentu (Cherry, 1953, meneliti pendengaran terhadap salah satu dari dua pesan).</li>
        <li><b>Kebutaan tak sengaja</b> (inattentional blindness): gagal melihat benda yang terlihat jelas ketika perhatian tertuju ke tempat lain. Dalam penelitian Simons dan Chabris (1999), para penonton menghitung operan yang dilakukan pemain berbaju putih. Seseorang berkostum gorila berjalan melewati permainan, berhenti, dan menepuk dadanya; sekitar separuh penonton tidak pernah menyadarinya.</li>
        <li><b>Kebutaan perubahan</b> (change blindness): gagal menyadari perubahan pada pemandangan, seperti lawan bicara yang diganti orang lain ketika sebuah pintu digotong di antara mereka.</li>
      </ul>
      <p>Pada gambar, perhatian (sorotan biru) mengikuti bola yang dioper di antara tim putih, sebanyak ${M.PASSES} operan tiap putaran. Gorila (merah) menyeberangi lantai dengan jelas terlihat, di luar sorotan.</p>
      <p>Pelajaran untuk ujian: kita mempersepsikan apa yang kita perhatikan, bukan semua yang ada di depan kita. Saksi mata, pengemudi yang memakai ponsel, dan siapa pun yang tenggelam dalam suatu tugas rentan terhadapnya.</p>`,
    cam: { target: [ST.attend, 1.8, 0], az: -10, el: 26, dist: 46 }, lit: 'spot', look: {}, scene: 'attend',
    fig: "Menghitung operan, melewatkan gorila",
  },
  {
    kicker: '2.1', title: "Kedalaman, konstansi, dan gerak", sub: "petunjuk binokular dan monokular; konstansi perseptual; gerak semu",
    body: `
      <p class="lede">Bayangan pada setiap retina itu datar, tetapi kita melihat dunia tiga dimensi. Otak memulihkan kedalaman dari berbagai petunjuk; bayi sudah menunjukkan persepsi kedalaman pada saat mulai merangkak (tebing visual Gibson dan Walk, 1960).</p>
      <p><b>Petunjuk binokular</b> membutuhkan kedua mata:</p>
      <ul>
        <li><b>Disparitas retina</b>: kedua mata terpisah beberapa sentimeter, sehingga masing-masing menerima bayangan yang sedikit berbeda. Semakin dekat bendanya, semakin besar perbedaan antara keduanya.</li>
        <li><b>Konvergensi</b>: kedua mata berputar ke dalam untuk melihat benda yang dekat, dan otak membaca seberapa jauh keduanya berputar. Pada gambar, sudut antara garis pandang membesar dari ${M.convergence(M.DEPTH[1]).toFixed(0)}° menjadi ${M.convergence(M.DEPTH[0]).toFixed(0)}° ketika benda datang dari jarak ${M.DEPTH[1]} menjadi ${M.DEPTH[0]} satuan.</li>
      </ul>
      <p><b>Petunjuk monokular</b> bekerja dengan satu mata, dan dipakai pelukis pada kanvas datar (gambar pada figur):</p>
      <ul>
        <li><b>Ukuran relatif</b>: dari dua benda yang dianggap berukuran sama, yang bayangannya lebih kecil tampak lebih jauh (kedua tiang).</li>
        <li><b>Perspektif linear</b>: garis-garis sejajar, seperti rel, tampak bertemu di kejauhan.</li>
        <li><b>Gradien tekstur</b>: tekstur permukaan makin halus dan makin rapat seiring jarak (bantalan rel).</li>
        <li><b>Interposisi</b>: benda yang menutupi sebagian benda lain terlihat lebih dekat.</li>
        <li><b>Kejernihan relatif</b>: benda yang berkabut dan kurang tajam tampak lebih jauh.</li>
      </ul>
      <p><b>Konstansi perseptual</b> menjaga benda tetap stabil sementara bayangannya berubah: <b>konstansi ukuran</b> (orang yang berjalan menjauh tidak tampak mengecil), <b>konstansi bentuk</b> (pintu yang terbuka tetap tampak persegi panjang), dan <b>konstansi kecerahan (warna)</b> (kertas putih tetap tampak putih di bawah bayangan). <b>Gerak semu</b> adalah gerakan yang terlihat padahal tidak ada, seperti pada rangkaian cepat bingkai diam dalam sebuah film.</p>`,
    cam: { target: [ST.depth - 1.2, 2.4, 0], az: -18, el: 30, dist: 50 }, lit: 'sight', look: {}, scene: 'depth',
    fig: "Dua mata dan sebuah gambar",
  },
  {
    kicker: '2.2', title: "Konsep, prototipe, dan skema", sub: "bagaimana berpikir mengorganisasi dunia",
    body: `
      <p class="lede">Berpikir berjalan di atas <b>konsep</b>: pengelompokan mental dari benda, peristiwa, gagasan, atau orang yang serupa. ‘Burung’ membuatmu tahu bahwa sesuatu yang belum pernah kamu temui akan bertelur dan berbulu.</p>
      <ul>
        <li>Kita sering membentuk konsep di sekitar sebuah <b>prototipe</b>, yaitu citra mental atau contoh terbaik dari kategori itu (penelitian Eleanor Rosch). Bagi kebanyakan orang Amerika, robin adalah burung yang lebih khas daripada pinguin.</li>
        <li>Semakin dekat sebuah kasus baru dengan prototipe, semakin cepat dan mudah kita menempatkannya dalam kategori. ‘Apakah burung gereja itu burung?’ dijawab lebih cepat daripada ‘Apakah pinguin itu burung?’, dan kasus yang kabur (apakah tomat itu sayuran?) lambat dan diperdebatkan.</li>
      </ul>
      <p>Pada gambar (sebuah ilustrasi, bukan jarak yang diukur), anggota konsep berada pada jarak dari prototipe menurut seberapa khas mereka. Setiap uji (biru) dinilai dari kemiripannya dengan robin: burung gereja mendarat dekat dan dinilai cepat, pinguin dekat tepi dan dinilai lambat, dan kelelawar di luar.</p>
      <p><b>Skema</b> adalah kerangka konsep yang lebih besar: apa saja yang termasuk dalam kunjungan ke restoran atau suasana ruang kelas. Jean Piaget menggambarkan dua cara skema berubah:</p>
      <ul>
        <li><b>Asimilasi</b>: menafsirkan pengalaman baru berdasarkan skema yang sudah ada (balita menyebut setiap hewan berkaki empat ‘guguk’).</li>
        <li><b>Akomodasi</b>: mengubah skema agar sesuai dengan informasi baru (belajar bahwa kucing bukan anjing).</li>
      </ul>`,
    cam: { target: [ST.proto + 0.8, 0.6, 0], az: -8, el: 38, dist: 40 }, lit: 'proto', look: {}, scene: 'proto',
    fig: "Sebuah konsep di sekitar prototipenya",
  },
  {
    kicker: '2.2', title: "Memecahkan masalah", sub: "algoritma dan heuristik; set mental dan fiksasi fungsional; kreativitas",
    body: `
      <p class="lede">Dua strategi untuk memecahkan masalah: mengikuti prosedur yang pasti berhasil, atau mengambil jalan pintas yang biasanya berhasil.</p>
      <ul>
        <li><b>Algoritma</b> adalah prosedur sistematis langkah demi langkah yang menjamin solusi: mencoba setiap susunan huruf yang mungkin pada sebuah anagram. Pasti, tetapi sering lambat.</li>
        <li><b>Heuristik</b> adalah strategi berpikir sederhana, aturan praktis, yang cepat tetapi bisa gagal: coba dulu kombinasi huruf yang paling mungkin.</li>
      </ul>
      <p>Pada gambar, jawabannya ada di salah satu dari ${M.SEARCH.n} kotak. Algoritma membukanya berurutan dan menemukannya pada pemeriksaan ke-${M.ALG_CHECKS}; heuristik mencoba tempat-tempat yang ditunjukkan oleh pengalaman (biru) dan menemukannya pada pemeriksaan ke-${M.HEU_CHECKS}. Seandainya jawabannya berada di tempat yang tidak terduga, heuristiklah yang akan lambat.</p>
      <p>Hambatan dalam memecahkan masalah:</p>
      <ul>
        <li><b>Mental set</b>: mendekati masalah dengan cara yang berhasil sebelumnya. Dalam soal kendi air Luchins, orang yang telah menyelesaikan beberapa soal dengan satu rumus panjang terus memakainya padahal ada rumus yang lebih sederhana.</li>
        <li><b>Fiksasi fungsional</b>: memikirkan suatu benda hanya menurut fungsi biasanya. Dalam soal lilin Duncker, orang yang diberi lilin, korek api, dan sekotak paku payung kesulitan melihat kotak itu sebagai rak untuk lilin.</li>
      </ul>
      <p><b>Fungsi eksekutif</b>, sebagian besar di lobus frontal, adalah keterampilan kognitif yang mengelola pemecahan masalah: merencanakan, mengorganisasi, menjaga tujuan dalam pikiran, mengganti strategi, dan menahan impuls. Fungsi ini juga memungkinkan <b>berpikir kritis</b>: menimbang bukti dan mempertanyakan asumsi sebelum menarik kesimpulan.</p>
      <p><b>Kreativitas</b> adalah kemampuan menghasilkan gagasan yang baru sekaligus bernilai. Kreativitas memanfaatkan <b>berpikir divergen</b>, yaitu memperluas jumlah solusi yang mungkin (berapa banyak kegunaan sebuah batu bata?), serta <b>berpikir konvergen</b>, yaitu mempersempit kemungkinan menjadi satu yang terbaik (soal pilihan ganda).</p>`,
    cam: { target: [ST.search, 1.4, 0], az: -4, el: 48, dist: 38 }, lit: 'lids', look: {}, scene: 'search',
    fig: "Setiap tempat berurutan, atau yang paling mungkin",
  },
  {
    kicker: '2.2', title: "Penilaian dan keputusan", sub: "heuristik, pembingkaian, priming, dan kekeliruan",
    body: `
      <p class="lede">Amos Tversky dan Daniel Kahneman menunjukkan bahwa penilaian cepat bergantung pada heuristik yang menghasilkan kesalahan yang dapat diprediksi.</p>
      <ul>
        <li><b>Heuristik keterwakilan</b>: menilai kemungkinan sesuatu dari seberapa cocok ia dengan prototipe, dengan mengabaikan angka dasar (base rate). Diberi tahu bahwa seorang pria pendiam menyukai puisi, orang menebak ‘profesor sastra klasik’ daripada ‘sopir truk’, padahal sopir truk jauh lebih banyak daripada profesor sastra klasik.</li>
        <li><b>Heuristik ketersediaan</b>: menilai seberapa mungkin suatu peristiwa dari seberapa mudah contohnya muncul di pikiran. Peristiwa yang mencolok, baru, dan banyak diberitakan (kecelakaan pesawat, serangan hiu) tampak lebih sering terjadi daripada kenyataannya.</li>
        <li><b>Pembingkaian</b> (framing): cara suatu persoalan diajukan mengubah keputusan dan penilaian. Daging giling berlabel ‘75% tanpa lemak’ lebih disukai daripada daging yang sama berlabel ‘25% lemak’; operasi dengan ‘tingkat kelangsungan hidup 90%’ lebih sering dipilih daripada operasi dengan ‘tingkat kematian 10%’.</li>
        <li><b>Priming</b>: mengaktifkan asosiasi, sering tanpa disadari, yang membentuk apa yang kamu persepsikan, ingat, dan putuskan berikutnya.</li>
        <li><b>Kekeliruan biaya hangus</b> (sunk-cost fallacy): terus menanamkan sumber daya pada sesuatu karena apa yang sudah dikeluarkan untuknya (menonton film jelek sampai habis karena tiketnya sudah dibayar).</li>
        <li><b>Kekeliruan penjudi</b> (gambler’s fallacy): meyakini bahwa peristiwa acak dipengaruhi oleh peristiwa sebelumnya, sehingga setelah serangkaian satu hasil, hasil lainnya ‘sudah waktunya’.</li>
      </ul>
      <p>Gambar ini melempar koin yang adil. Sebelum lemparan apa pun, lima kepala berturut-turut punya peluang ½<sup>5</sup> = ${pc(M.RUN5, 1)}. Tetapi setelah empat kepala mendarat, lemparan kelima tetap ${pc(M.P_HEADS)} kepala: koin tidak punya ingatan. Batang untuk lemparan berikutnya tidak pernah bergerak, apa pun rangkaiannya.</p>
      <p>Kesalahan terkait yang mungkin kamu temui: <b>bias konfirmasi</b> (mencari bukti yang mendukung apa yang sudah kamu yakini) dan <b>terlalu percaya diri</b> (lebih yakin daripada benarnya).</p>`,
    cam: { target: [ST.coins - 1.2, 2.2, 0], az: -6, el: 18, dist: 52 }, lit: 'chance', look: {}, scene: 'coins',
    fig: "Koin tidak punya ingatan",
  },
  {
    kicker: '2.3', title: "Pengantar memori", sub: "penyandian, penyimpanan, dan pemanggilan kembali; model multi-penyimpanan",
    body: `
      <p class="lede"><b>Memori</b> adalah pembelajaran yang bertahan seiring waktu. Memori memerlukan tiga proses: <b>penyandian</b> (memasukkan informasi), <b>penyimpanan</b> (menjaganya), dan <b>pemanggilan kembali</b> (mengeluarkannya lagi).</p>
      <p><b>Model multi-penyimpanan</b> (Atkinson dan Shiffrin, 1968) menggambarkan memori sebagai tiga tahap:</p>
      ${tbl(['store', 'holds', "berapa lama"], [["memori sensorik", "rekaman besar dan singkat dari seluruh masukan indra", `ikonik (penglihatan): ${M.SENSE.iconic}; ekoik (suara): ${M.SENSE.echoic[0]}–${M.SENSE.echoic[1]} detik`], ["memori jangka pendek", `sekitar ${MS.span} ± ${MS.pm} butir`, `kurang dari sekitar ${M.STM_S} detik tanpa pengulangan`], ["memori jangka panjang", "pada dasarnya tak terbatas", "hingga seumur hidup"]])}
      <ul>
        <li><b>Perhatian</b> memindahkan informasi dari memori sensorik ke memori jangka pendek; sisanya hilang.</li>
        <li><b>Pengulangan pemeliharaan</b> (maintenance rehearsal), yaitu mengulang informasi, menjaganya di memori jangka pendek (lingkaran di atas kotak pada gambar).</li>
        <li><b>Penyandian</b> memindahkannya ke memori jangka panjang; <b>pemanggilan kembali</b> membawanya kembali ke memori jangka pendek, tempat kamu menyadarinya.</li>
      </ul>
      <p>Peneliti berikutnya menyempurnakan model ini: memori jangka pendek adalah <b>memori kerja</b> yang aktif (halaman berikutnya), dan sebagian informasi mencapai memori jangka panjang secara otomatis, tanpa pengulangan. Model <b>tingkat pemrosesan</b> (Craik dan Lockhart, 1972) menjelaskan retensi dari seberapa dalam informasi diproses, bukan dari penyimpanan mana ia berada (halaman 2.4).</p>`,
    cam: { target: [ST.stores - 1.2, 2.6, 0], az: 8, el: 10, dist: 60 }, lit: 'stm', look: {}, scene: 'stores',
    fig: "Tiga penyimpanan",
  },
  {
    kicker: '2.3', title: "Memori kerja dan memori jangka panjang", sub: "model memori kerja; memori eksplisit dan implisit; memori di otak",
    body: `
      <p class="lede">Alan Baddeley dan Graham Hitch (1974) merumuskan ulang memori jangka pendek sebagai <b>memori kerja</b>: ruang kerja yang menyimpan dan mengolah informasi selagi kamu menggunakannya.</p>
      <ul>
        <li><b>Eksekutif pusat</b> mengarahkan perhatian dan mengoordinasikan bagian-bagian lain (merah pada gambar, mengirim perhatian ke satu pembantu pada satu waktu).</li>
        <li><b>Lingkar fonologis</b> menyimpan bunyi dan kata dengan mengulanginya, seperti mengulang nomor telepon.</li>
        <li><b>Papan sketsa visuospasial</b> menyimpan gambar dan tata ruang, seperti membayangkan rute pulang.</li>
        <li><b>Penyangga episodik</b> (ditambahkan Baddeley pada tahun 2000) menghubungkan bagian-bagian itu dengan memori jangka panjang menjadi satu episode.</li>
      </ul>
      <p>Karena lingkar dan papan sketsa terpisah, tugas verbal dan tugas visual saling mengganggu lebih sedikit daripada dua tugas verbal.</p>
      <p><b>Memori jangka panjang</b> terdiri dari dua jenis besar:</p>
      ${tbl(['kind', "apa itu", 'example'], [["eksplisit (deklaratif)", "fakta dan pengalaman yang kamu ketahui secara sadar dan bisa dinyatakan", ''], ["· episodik", "pengalaman pribadi, terkait waktu dan tempat", "hari pertamamu di SMA"], ["· semantik", "fakta dan pengetahuan umum", "Paris adalah ibu kota Prancis"], ["implisit (nondeklaratif)", "dipertahankan tanpa ingatan sadar", ''], ["· prosedural", "keterampilan dan kebiasaan\n", "bersepeda, mengetik"]])}
      <p><b>Memori prospektif</b> adalah mengingat untuk melakukan sesuatu di masa depan (minum obat pukul 8 malam).</p>
      <p><b>Di otak.</b> <b>Hipokampus</b> kunci untuk membentuk memori eksplisit baru, yang kemudian dikonsolidasikan untuk disimpan di korteks; <b>serebelum</b> dan ganglia basal mendukung memori implisit seperti refleks terkondisi dan keterampilan; lobus frontal mendukung memori kerja. Pada tingkat sinapsis, <b>potensiasi jangka panjang</b> (LTP) adalah peningkatan kekuatan sinapsis yang bertahan lama setelah rangsangan singkat dan cepat, dan diyakini menjadi dasar saraf bagi pembelajaran dan memori.</p>`,
    cam: { target: [ST.wm, 2.8, 0], az: -4, el: 10, dist: 44 }, lit: 'exec', look: {}, scene: 'wm',
    fig: "Sebuah ruang kerja beserta para pembantunya",
  },
  {
    kicker: '2.4', title: "Menyandikan ingatan", sub: "pemrosesan otomatis dan berusaha; tingkat pemrosesan; pemotongan dan mnemonik",
    body: `
      <p class="lede">Sebagian informasi disandikan tanpa usaha; banyak yang butuh usaha, dan cara kamu menyandikannya menentukan seberapa baik kamu mengingatnya.</p>
      <ul>
        <li><b>Pemrosesan otomatis</b>: penyandian tak sadar atas informasi sampingan, seperti di mana kamu berada pagi tadi, seberapa sering kamu melihat sebuah kata, atau urutan peristiwa hari itu.</li>
        <li><b>Pemrosesan dengan usaha</b> (effortful processing): penyandian yang membutuhkan perhatian dan usaha sadar, seperti mempelajari istilah-istilah di halaman ini.</li>
      </ul>
      <p><b>Tingkat pemrosesan</b> (Craik dan Lockhart, 1972): <b>pemrosesan dangkal</b> menyandikan permukaan, yaitu huruf-huruf sebuah kata (struktural) atau bunyinya (fonemik); <b>pemrosesan dalam</b> menyandikan maknanya (semantik). Pemrosesan yang lebih dalam menghasilkan retensi yang lebih baik. Mengaitkan materi dengan diri sendiri, yaitu <b>efek acuan diri</b> (self-reference effect), sangat dalam.</p>
      <p>Cara menyandikan lebih banyak:</p>
      <ul>
        <li><b>Pemotongan</b> (chunking): mengorganisasi butir-butir menjadi satuan yang dikenal dan mudah dikelola. Pada gambar, ${M.LETTERS.length} huruf lebih banyak daripada yang dapat ditampung memori jangka pendek satu per satu (${MS.span} ± ${MS.pm}, Miller, ${MS.year}); dikelompokkan ulang sebagai ${M.CHUNKS.join(', ')}, jumlahnya menjadi ${M.CHUNKS.length} potongan, jauh di dalam batasnya.</li>
        <li><b>Alat bantu mnemonik</b>: pembantu ingatan, sering berupa citra yang hidup atau pengorganisasian. <b>Metode loci</b> menaruh setiap butir pada suatu titik di sepanjang rute yang dikenal dan ‘berjalan’ menyusurinya untuk mengingatnya; akronim (ROY G BIV) dan sajak adalah contoh lain.</li>
        <li><b>Kategori dan hierarki</b>: mengorganisasi materi menjadi konsep luas yang dibagi menjadi konsep yang lebih sempit, seperti kerangka tulisan.</li>
      </ul>`,
    cam: { target: [ST.chunk, 1.4, -0.6], az: -4, el: 26, dist: 42 }, lit: 'chunks', look: {}, scene: 'chunk',
    fig: "Dua belas huruf, empat potongan",
  },
  {
    kicker: '2.4', title: "Posisi serial dan pengaturan jeda", sub: "primasi dan kebaruan; latihan terdistribusi",
    body: `
      <p class="lede">Pelajari sebuah daftar lalu coba ingat seketika: kamu paling baik mengingat butir pertama dan terakhir. Ini adalah <b>efek posisi serial</b>.</p>
      <ul>
        <li><b>Efek primasi</b> (primacy effect): ingatan yang lebih baik atas butir-butir pertama. Butir itu lebih banyak diulang, sehingga lebih banyak yang mencapai memori jangka panjang.</li>
        <li><b>Efek kebaruan</b> (recency effect): ingatan yang lebih baik atas butir-butir terakhir, yang masih berada di memori jangka pendek ketika pengingatan dimulai.</li>
      </ul>
      <p>Gambar ini memplot data rekaan dengan pola klasik: persentase orang yang mengingat setiap kata dari daftar ${M.SERIAL.now.length} kata. Diingat seketika (merah), kurvanya berbentuk U: ${M.SERIAL.now[0]}% untuk kata pertama, ${Math.min(...M.SERIAL.now)}% di tengah, ${M.SERIAL.now.at(-1)}% untuk kata terakhir. Setelah jeda yang diisi dengan berhitung mundur (biru), memori jangka pendek telah dibersihkan: efek kebaruan menghilang dan efek primasi tetap.</p>
      <p>Pola itu menjadi bukti adanya penyimpanan jangka pendek dan jangka panjang yang terpisah. Dalam soal ‘efek mana?’, tanyakan ujung daftar mana yang diuntungkan dan kapan pengingatan terjadi.</p>
      <p><b>Efek jeda</b> (spacing effect): kita menyimpan informasi lebih baik bila belajar disebar sepanjang waktu (<b>latihan terdistribusi</b>) daripada dijejalkan dalam satu sesi (<b>latihan terpusat</b>), bahkan dengan total waktu yang sama. Ebbinghaus mencatatnya pada tahun 1880-an. Belajar berjeda disertai menguji diri mengalahkan semalam membaca ulang.</p>`,
    cam: { target: [ST.serial, 3.0, 0], az: -4, el: 6, dist: 42 }, lit: 'now', look: {}, scene: 'serial',
    fig: "Yang pertama dan terakhir diingat paling baik",
  },
  {
    kicker: '2.5', title: "Menyimpan ingatan", sub: "memori sensorik, jangka pendek, dan jangka panjang; konsolidasi; amnesia",
    body: `
      <p class="lede">Setiap penyimpanan memiliki kapasitas dan durasinya sendiri.</p>
      <ul>
        <li><b>Memori sensorik</b> menyimpan salinan yang hampir lengkap dari apa yang dicatat indra, dalam waktu yang sangat singkat. <b>Memori ikonik</b> (penglihatan) bertahan ${M.SENSE.iconic}: dalam eksperimen George Sperling (1960), orang yang sekilas melihat kisi huruf dapat melaporkan satu baris mana pun yang ditunjuk sesaat setelah kisi itu menghilang, tetapi tidak seluruh kisi. <b>Memori ekoik</b> (pendengaran) bertahan ${M.SENSE.echoic[0]}–${M.SENSE.echoic[1]} detik, sehingga kamu masih bisa ‘memutar ulang’ apa yang baru saja dikatakan seseorang.</li>
        <li><b>Memori jangka pendek</b> menyimpan sekitar ${MS.span} ± ${MS.pm} item (George Miller, ${MS.year}); penelitian yang lebih baru menunjukkan sekitar ${M.COWAN} potongan (chunk). Tanpa pengulangan, memori ini memudar dalam sekitar ${M.STM_S} detik.</li>
        <li><b>Memori jangka panjang</b> berkapasitas hampir tak terbatas dan dapat bertahan seumur hidup.</li>
      </ul>
      <p>Gambar menunjukkan pola yang ditemukan Peterson dan Peterson (1959) ketika mereka memberi orang tiga huruf konsonan lalu meminta mereka menghitung mundur kelipatan tiga agar tidak bisa mengulang (nilai ilustratif): ingatan turun tajam dalam hitungan detik, dari ${Math.round(M.recallAt(0))}% pada awalnya menjadi sekitar ${Math.round(M.recallAt(M.DECAY.max))}% setelah ${M.DECAY.max} detik.</p>
      <p><b>Pengulangan pemeliharaan</b> (pengulangan sederhana) mempertahankan informasi di memori jangka pendek; <b>pengulangan elaboratif</b> (mengaitkannya dengan apa yang sudah kamu ketahui) membantu memindahkannya ke penyimpanan jangka panjang.</p>
      <p><b>Konsolidasi memori</b> adalah penyimpanan saraf dari memori jangka panjang: seiring waktu, dan terutama saat tidur, memori yang terbentuk dengan bantuan hipokampus distabilkan di korteks. <b>Memori autobiografis</b> adalah memori tentang peristiwa dalam hidup sendiri, campuran memori episodik dan semantik. Segelintir orang langka dengan <b>memori autobiografis sangat unggul</b> (hipertimesia) dapat mengingat peristiwa hampir setiap hari dalam hidupnya.</p>
      <p><b>Ketika penyimpanan gagal.</b> Cedera, penyakit, dan perkembangan semuanya dapat mengganggu penyimpanan. <b>Amnesia</b> adalah hilangnya ingatan, biasanya karena cedera atau penyakit otak:</p>
      <ul>
        <li><b>Amnesia anterograd</b>: ketidakmampuan membentuk memori baru setelah cedera. Henry Molaison (‘H.M.’), setelah operasi pada 1953 yang mengangkat sebagian besar kedua lobus temporal medial termasuk hipokampus, tidak dapat membentuk memori eksplisit baru, tetapi ia membaik dengan latihan pada tugas menggambar dengan cermin: memori implisit (prosedural)-nya tetap utuh.</li>
        <li><b>Amnesia retrograd</b>: ketidakmampuan mengambil kembali memori yang terbentuk sebelum cedera.</li>
        <li><b>Amnesia infantil</b>: orang dewasa hanya sedikit atau tidak sama sekali mengingat apa pun dari sebelum usia sekitar 3–4 tahun, ketika area otak untuk memori eksplisit yang tahan lama masih berkembang.</li>
        <li><b>Penyakit Alzheimer</b> adalah penyakit otak progresif yang biasanya diawali dengan kesulitan membentuk memori baru lalu berlanjut mengikis memori yang lebih lama.</li>
      </ul>`,
    cam: { target: [ST.decay, 3.0, 0], az: -4, el: 6, dist: 38 }, lit: 'stmcurve', look: {}, scene: 'decay',
    fig: "Memori jangka pendek tanpa pengulangan",
  },
  {
    kicker: '2.6', title: "Memanggil kembali ingatan", sub: "mengingat, mengenali, dan belajar ulang; petunjuk pemanggilan; konteks dan keadaan",
    body: `
      <p class="lede">Sebuah memori bisa tersimpan namun tidak muncul ketika kamu membutuhkannya. Tiga ukuran pemanggilan kembali menunjukkan jumlah yang berbeda:</p>
      <ul>
        <li><b>Mengingat</b> (recall): memanggil informasi tanpa petunjuk (soal isian).</li>
        <li><b>Mengenali</b> (recognition): mengidentifikasi informasi yang dipelajari sebelumnya di antara pilihan (soal pilihan ganda). Lebih mudah daripada mengingat.</li>
        <li><b>Belajar ulang</b> (relearning): mempelajari sesuatu untuk kedua kalinya lebih cepat daripada yang pertama. Bahkan apa yang tidak bisa kamu ingat atau kenali dapat meninggalkan <b>penghematan</b> (halaman 2.7).</li>
      </ul>
      <p><b>Petunjuk pemanggilan</b> (retrieval cues) adalah jangkar ingatan: semakin banyak petunjuk yang terikat pada memori saat penyandian, semakin baik. <b>Priming</b> mengaktifkan asosiasi yang membuat memori terkait lebih mudah dijangkau. <b>Prinsip kekhususan penyandian</b> menyatakan bahwa petunjuk yang ada saat penyandian adalah petunjuk terbaik untuk pemanggilan, yang menjelaskan tiga hal berikut:</p>
      <ul>
        <li><b>Memori bergantung konteks</b>: ingatan lebih baik di tempat kamu belajar. Godden dan Baddeley (1975) meminta penyelam mempelajari kata di darat atau di bawah air; mereka mengingat lebih banyak ketika dites di tempat mereka belajar. Gambar ini memberi jumlah hipotetis dengan pola itu:</li>
      </ul>
      ${ctxTable}
      <ul>
        <li><b>Memori bergantung keadaan</b>: ingatan lebih baik dalam keadaan internal yang sama seperti saat belajar (sadar penuh, lelah, berkafein).</li>
        <li><b>Memori yang selaras suasana hati</b>: kita cenderung mengingat pengalaman yang cocok dengan suasana hati kita saat ini, baik atau buruk.</li>
      </ul>
      <p><b>Efek pengujian</b> (latihan pemanggilan): memori yang lebih kuat setelah memanggil informasi, bukan sekadar membaca ulang. <b>Metakognisi</b>, yaitu memikirkan pemikiranmu sendiri, membantumu menilai apa yang benar-benar kamu ketahui.</p>`,
    cam: { target: [ST.context, 3.2, 0], az: -6, el: 8, dist: 38 }, lit: 'same', look: {}, scene: 'context',
    fig: "Ingatan terbaik di tempat kamu belajar",
  },
  {
    kicker: '2.7', title: "Pelupaan", sub: "kurva lupa; kegagalan penyandian, peluruhan, dan kegagalan pemanggilan",
    body: `
      <p class="lede">Hermann Ebbinghaus (1885) menghafal daftar suku kata tak bermakna (seperti JIH dan BAZ), lalu mempelajarinya lagi setelah berbagai jeda. Ia mengukur apa yang tersisa sebagai <b>penghematan</b>: seberapa lebih sedikit waktu belajar ulang dibanding belajar pertama.</p>
      ${ebbTable}
      <p>penghematan = (waktu belajar − waktu belajar ulang) ÷ waktu belajar</p>
      <p><b>Kurva lupa</b>: pelupaan cepat pada awalnya, lalu mendatar. Dalam datanya, penghematan turun menjadi ${M.EBB[0][1]}% dalam ${M.EBB_T[0]} dan ${M.EBB[3][1]}% dalam ${M.EBB_T[3]}, tetapi masih ${M.EBB.at(-1)[1]}% setelah ${M.EBB_T.at(-1)}. Gambar ini memplot titik-titiknya pada skala logaritmik waktu.</p>
      <p>Mengapa kita lupa:</p>
      <ul>
        <li><b>Kegagalan penyandian</b>: informasi tidak pernah masuk ke memori jangka panjang. Kebanyakan orang tidak bisa menggambar sisi depan koin yang telah mereka pegang ribuan kali.</li>
        <li><b>Peluruhan penyimpanan</b>: jejak memori fisik memudar seiring waktu.</li>
        <li><b>Kegagalan pemanggilan</b>: memori tersimpan tetapi tidak dapat dijangkau. Fenomena <b>di ujung lidah</b> (tip-of-the-tongue) adalah contoh klasiknya: kamu tahu huruf pertama kata itu tetapi tak bisa memunculkannya, dan sebuah petunjuk dapat membebaskannya.</li>
      </ul>
      <p>Pembelajaran berlebih (overlearning, berlatih melampaui lafal sempurna pertama) meningkatkan retensi, dan belajar ulang berjeda meratakan kurvanya.</p>`,
    cam: { target: [ST.forget, 3.0, 0], az: -4, el: 6, dist: 38 }, lit: 'ebb', look: {}, scene: 'forget',
    fig: "Kurva lupa",
  },
  {
    kicker: '2.7', title: "Interferensi dan represi", sub: "interferensi proaktif dan retroaktif; pelupaan termotivasi",
    body: `
      <p class="lede">Memori saling bersaing. Mempelajari satu hal dapat mengganggu pengambilan hal lain, ke arah mana pun dalam waktu.</p>
      <ul>
        <li><b>Interferensi proaktif</b>: pembelajaran lama mengganggu pengambilan informasi baru (pro = ke depan). Kombinasi loker tahun lalu terus muncul di pikiran saat kamu mencoba mengingat yang tahun ini.</li>
        <li><b>Interferensi retroaktif</b>: pembelajaran baru mengganggu pengambilan informasi lama (retro = ke belakang). Setelah mempelajari kosakata bahasa Spanyol, kata-kata bahasa Prancis yang kamu pelajari sebelumnya lebih sulit diingat.</li>
      </ul>
      <p>Pada gambar, daftar A dipelajari lebih dulu dan daftar B kedua. Ketika diuji pada B, kata-kata dari A mendorong ke depan dan sebagian kata B hilang (proaktif); ketika diuji pada A, B menjangkau ke belakang (retroaktif). Trik mengingat: namai interferensi menurut arah gangguan itu berjalan dari pembelajaran yang <i>mengganggu</i>.</p>
      <p>Sigmund Freud mengemukakan <b>represi</b>, yaitu menyingkirkan memori yang membangkitkan kecemasan dari kesadaran; banyak peneliti meragukan hal itu terjadi seperti yang ia gambarkan, sebab peristiwa traumatis biasanya justru diingat dengan sangat jelas.</p>`,
    cam: { target: [ST.interfere, 2.8, 0], az: -4, el: 10, dist: 42 }, lit: 'pull', look: {}, scene: 'interfere',
    fig: "Yang lama ke depan, yang baru ke belakang",
  },
  {
    kicker: '2.7', title: "Memori sebagai rekonstruksi", sub: "efek informasi keliru, amnesia sumber, dan ingatan palsu",
    body: `
      <p class="lede">Memori bukanlah rekaman. Setiap kali kita mengambil sebuah memori, kita membangunnya kembali, dan apa yang kita pelajari sejak itu dapat terjalin di dalamnya: <b>rekonsolidasi</b> dan <b>memori konstruktif</b>.</p>
      <p><b>Efek misinformasi</b> (Elizabeth Loftus): informasi yang menyesatkan setelah suatu peristiwa mengubah ingatan tentangnya. Loftus dan Palmer (1974) menunjukkan film kecelakaan mobil kepada mahasiswa. Ketika ditanya seberapa cepat mobil-mobil itu melaju saat ‘saling menghantam’, mereka memperkirakan rata-rata sekitar ${M.SPEED.smashed} mil/jam; ketika ditanya tentang mobil yang ‘bersentuhan’, sekitar ${M.SPEED.contacted} mil/jam. Pada eksperimen kedua, seminggu setelah pertanyaan itu, semua ditanya apakah mereka melihat pecahan kaca. Di film tidak ada pecahan kaca:</p>
      ${glassTable}
      <p>Satu kata kerja, seminggu sebelumnya, melipatgandakan lebih dari dua kali jawaban ‘ya’ yang keliru: ${pc(G[0].yes / G[0].n)} dibandingkan ${pc(G[1].yes / G[1].n)} dan ${pc(G[2].yes / G[2].n)}.</p>
      <ul>
        <li><b>Amnesia sumber</b> (salah atribusi sumber): mengingat sesuatu tetapi lupa dari mana asalnya, misalnya mengingat mimpi sebagai peristiwa nyata atau sesuatu yang kamu baca sebagai sesuatu yang kamu lihat.</li>
        <li><b>Inflasi imajinasi</b>: membayangkan suatu peristiwa berulang kali membuatnya terasa lebih seperti memori. Sugesti bahkan dapat melangkah lebih jauh dan menanamkan memori palsu: dalam penelitian ‘tersesat di mal’ oleh Loftus dan Pickrell (1995), ${M.LOST_MALL.yes} dari ${M.LOST_MALL.n} orang dewasa akhirnya mengingat, sepenuhnya atau sebagian, peristiwa masa kecil yang menurut keluarganya tidak pernah terjadi.</li>
      </ul>
      <p>Untuk ujian: kesaksian saksi mata, pertanyaan yang mengarahkan dalam wawancara, dan memori ‘pulih’ tentang trauma yang sudah lama terlupakan semuanya rentan terhadap efek ini. Keyakinan akan sebuah memori bukanlah bukti bahwa memori itu akurat.</p>`,
    cam: { target: [ST.loftus - 2.4, 2.4, 0], az: -6, el: 10, dist: 46 }, lit: 'glass', look: {}, scene: 'loftus',
    fig: "Pecahan kaca yang tidak pernah ada",
  },
  {
    kicker: '2.8', title: "Teori inteligensi", sub: "g, inteligensi majemuk, teori triarki, cair dan terkristalisasi",
    body: `
      <p class="lede"><b>Inteligensi</b> adalah kemampuan belajar dari pengalaman, memecahkan masalah, dan memakai pengetahuan untuk beradaptasi dengan situasi baru. Para psikolog tidak sepakat apakah inteligensi itu satu kemampuan atau beberapa.</p>
      <ul>
        <li><b>Inteligensi umum (<i>g</i>)</b>. Charles Spearman (1904) memperhatikan bahwa orang yang skornya tinggi pada satu jenis tes cenderung tinggi pada yang lain. Dengan <b>analisis faktor</b>, metode statistik yang menemukan kelompok butir yang berhubungan, ia berargumen bahwa ada satu kemampuan umum yang mendasari semuanya. Pada gambar, setiap skor tes bertumpu pada balok merah yang sama, <i>g</i>, ditambah satu balok biru yang khusus untuk tes itu (sebuah ilustrasi).</li>
        <li><b>Kemampuan mental primer</b>: L. L. Thurstone mengidentifikasi tujuh kelompok kemampuan (seperti kelancaran kata, kemampuan spasial, dan memori), tetapi orang yang kuat pada satu cenderung kuat pada yang lain, yang mendukung <i>g</i>.</li>
        <li><b>Inteligensi majemuk</b>: Howard Gardner mengajukan delapan inteligensi yang relatif mandiri: linguistik, logis-matematis, musikal, spasial, kinestetik-jasmani, intrapersonal, interpersonal, dan naturalis. Bukti yang ia kutip: orang dengan <b>sindrom savant</b>, yang memiliki keterampilan luar biasa di satu bidang disertai kemampuan terbatas di bidang lain, dan kerusakan otak yang menghancurkan satu kemampuan tetapi menyisakan yang lain.</li>
        <li><b>Teori triarki</b>: tiga inteligensi menurut Robert Sternberg: <b>analitis</b> (pemecahan masalah akademik), <b>kreatif</b> (beradaptasi dengan situasi baru, menghasilkan gagasan), dan <b>praktis</b> (tugas sehari-hari dengan lebih dari satu solusi).</li>
        <li><b>Inteligensi cair dan terkristalisasi</b> (Raymond Cattell): inteligensi <b>cair</b> (fluid) adalah kemampuan bernalar cepat dan abstrak, yang cenderung menurun pada usia dewasa lanjut; inteligensi <b>terkristalisasi</b> adalah pengetahuan dan keterampilan verbal yang terkumpul, yang cenderung bertahan atau meningkat seiring usia.</li>
      </ul>
      <p><b>Inteligensi emosional</b> (Salovey dan Mayer) adalah kemampuan mempersepsikan, memahami, mengelola, dan memakai emosi.</p>`,
    cam: { target: [ST.g, 2.4, 0], az: -10, el: 14, dist: 40 }, lit: 'gpart', look: {}, scene: 'g',
    fig: "Satu kemampuan di bawah setiap skor",
  },
  {
    kicker: '2.8', title: "Mengukur inteligensi", sub: "usia mental, IQ, standardisasi, dan kurva normal",
    body: `
      <p class="lede">Alfred Binet dan Théodore Simon (1905) menyusun tes praktis pertama untuk menemukan anak sekolah Prancis yang memerlukan bantuan tambahan. Tes itu memperkirakan <b>usia mental</b> anak: tingkat kinerja yang khas untuk usia kronologis tertentu.</p>
      <p>Lewis Terman di Stanford merevisinya untuk orang Amerika (<b>Stanford-Binet</b>, 1916) dan menggunakan <b>hasil bagi kecerdasan</b> (intelligence quotient, IQ):</p>
      <p>IQ = usia mental ÷ usia kronologis × 100</p>
      <p>Anak berusia ${M.RATIO_EX.ca} tahun yang berkinerja seperti anak umumnya yang berusia ${M.RATIO_EX.ma} tahun memiliki IQ ${M.ratioIQ(M.RATIO_EX.ma, M.RATIO_EX.ca)}. Rasio ini kurang cocok untuk orang dewasa, sehingga tes modern seperti <b>WAIS</b> (dewasa) dan <b>WISC</b> (anak) karya David Wechsler membandingkan seseorang dengan orang lain yang seusia. WAIS memberikan skor keseluruhan dan subskor (seperti pemahaman verbal, penalaran perseptual, memori kerja, dan kecepatan pemrosesan). Kini skor IQ sering dipakai untuk mengidentifikasi siswa yang memerlukan layanan pendidikan, seperti pendidikan khusus atau program anak berbakat.</p>
      <p><b>Standardisasi</b> memberikan tes kepada <b>sampel standardisasi</b> yang besar dan representatif dalam kondisi yang sama, untuk menetapkan <b>norma</b> sebagai pembanding skor. Skor ditetapkan agar jatuh pada <b>kurva normal</b> dengan rata-rata ${I.mean} dan simpangan baku ${I.sd}:</p>
      ${tbl(['within', 'scores', "proporsi orang"], M.BANDS.map(b => [`${b.k} SD`, `${I.mean - b.k * I.sd}–${I.mean + b.k * I.sd}`, `${b.pct}%`]))}
      <p>Jadi sekitar ${((100 - M.BANDS[1].pct) / 2).toFixed(1)}% mendapat skor di atas ${I.mean + 2 * I.sd} dan sebanyak itu pula di bawah ${I.mean - 2 * I.sd}. <b>Disabilitas intelektual</b> didiagnosis dari skor sekitar ${I.mean - 2 * I.sd} atau kurang disertai kesulitan menyesuaikan diri dengan tuntutan kehidupan sehari-hari; keberbakatan biasanya ditetapkan di sekitar ${I.mean + 2 * I.sd}.</p>
      <p><b>Efek Flynn</b>: rata-rata kinerja mentah pada tes kecerdasan meningkat sepanjang 1900-an, kira-kira ${M.FLYNN} poin per dekade di banyak negara, sehingga tes harus distandardisasi ulang. Peningkatan ini dikaitkan dengan perubahan masyarakat seperti status sosial ekonomi yang lebih tinggi, layanan kesehatan yang lebih baik, dan gizi yang lebih baik. <b>Tes prestasi</b> mengukur apa yang telah kamu pelajari (ujian AP); <b>tes bakat</b> memprediksi kemampuanmu untuk belajar (SAT dibuat sebagai tes bakat).</p>`,
    cam: { target: [ST.normal - 1.6, 3.0, 0], az: -4, el: 6, dist: 40 }, lit: 'band', look: {}, scene: 'normal',
    fig: "Skor pada kurva normal",
  },
  {
    kicker: '2.8', title: "Reliabilitas, validitas, dan keadilan", sub: "apa yang membuat tes baik; ancaman stereotip; pola pikir",
    body: `
      <p class="lede">Tes yang berguna harus <b>reliabel</b> (konsisten) sekaligus <b>valid</b> (mengukur apa yang diklaim diukurnya).</p>
      <ul>
        <li><b>Reliabilitas</b>: sejauh mana tes menghasilkan hasil yang konsisten. Diperiksa dengan <b>uji-ulang</b> (tes yang sama pada dua kesempatan), <b>belah dua</b> (skor kedua belahan sama) atau bentuk paralel.</li>
        <li><b>Validitas</b>: sejauh mana tes mengukur atau memprediksi apa yang seharusnya. <b>Validitas isi</b>: tes mencuplik perilaku yang diminati (ujian mengemudi yang menguji mengemudi). <b>Validitas prediktif</b>: tes memprediksi perilaku yang hendak diprediksinya (skor bakat dan nilai di kemudian hari). <b>Validitas konstruk</b>: tes mengukur sifat teoretis (kecerdasan, kecemasan) yang diklaimnya.</li>
      </ul>
      <p>Pada gambar, titik pusat sasaran adalah nilai sebenarnya. Anak panah mengelompok di pusat: reliabel dan valid. Mengelompok di satu sisi: reliabel tetapi tidak valid (timbangan yang selalu menunjukkan lima pon lebih berat). Menyebar: tidak keduanya. <b>Tes dapat reliabel tanpa valid, tetapi tidak dapat valid tanpa reliabel.</b></p>
      <p><b>Keadilan dan bias.</b> Tes bias jika memprediksi kurang akurat untuk satu kelompok dibandingkan kelompok lain; butir yang bergantung pada pengalaman satu budaya dapat membuat tes bias budaya. Pada awal 1900-an, tes kecerdasan disalahgunakan di Amerika Serikat untuk mendukung gerakan eugenika, termasuk pembatasan imigrasi dan sterilisasi paksa. Skor juga telah dipakai untuk membatasi akses ke pekerjaan, pangkat militer, dan sekolah.</p>
      <ul>
        <li><b>Ancaman stereotip</b>: kekhawatiran yang meneguhkan diri sendiri bahwa seseorang akan dinilai berdasarkan stereotip negatif, yang dapat menurunkan kinerja (Steele dan Aronson, 1995). <b>Dorongan stereotip</b> (stereotype lift) adalah peningkatan yang dialami sebagian orang dari stereotip positif tentang kelompoknya. Pembuat tes berupaya membuat tes yang responsif secara sosiokultural untuk mengurangi keduanya.</li>
        <li><b>Pola pikir</b> (Carol Dweck): <b>pola pikir bertumbuh</b>, yaitu keyakinan bahwa kemampuan dapat dikembangkan dengan usaha, terkait dengan ketekunan menghadapi kesulitan; <b>pola pikir tetap</b> memandang kemampuan sebagai sesuatu yang tidak dapat diubah.</li>
      </ul>
      <p>Hereditas dan lingkungan sama-sama penting: kembar identik, bahkan yang dibesarkan terpisah, memiliki skor yang lebih mirip daripada kembar fraternal, dan lingkungan yang diperkaya atau kekurangan menaikkan atau menurunkan skor. Skor lebih bervariasi di dalam kelompok mana pun daripada antarkelompok, dan kemiskinan, diskriminasi, serta pendidikan yang tidak setara dapat menurunkan skor individu maupun seluruh kelompok. Perbedaan antarkelompok tidak membuktikan bahwa perbedaan itu bersifat genetik.</p>`,
    cam: { target: [ST.target, 2.4, 0], az: -4, el: 6, dist: 46 }, lit: 'darts', look: {}, scene: 'target',
    fig: "Reliabel, valid, atau tidak keduanya",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const storeFacts = () => [["setiap putaran", `${M.STORE.n} stimuli`], ['attended', `${M.STORE_ATT}`], ['encoded', `${M.STORE_LTM}`], ['', "ilustrasi, bukan data"]];
const flip = s => M.flipsLanded(M.U(s, 'coins'));
export const PLATES = {
  sensory: { text: "Memori sensorik: rekaman besar dan singkat dari segala sesuatu yang diterima indra. Apa yang tidak diperhatikan hilang.", facts: () => [["ikonik (penglihatan)", M.SENSE.iconic], ["ekoik (pendengaran)", `${M.SENSE.echoic[0]}–${M.SENSE.echoic[1]} detik`]] },
  stm: { text: "Memori jangka pendek: beberapa butir yang kamu sadari sekarang. Pengulangan menjaganya; tanpa itu, butir-butir itu memudar.", facts: () => [['capacity', `${M.MILLER.span} ± ${M.MILLER.pm} butir`], ["tanpa pengulangan", `kurang dari sekitar ${M.STM_S} detik`]] },
  ltm: { text: "Memori jangka panjang: penyimpanan yang bertahan, dengan kapasitas yang pada dasarnya tak terbatas.", facts: () => [['in', 'encoding'], ['out', "pemanggilan kembali, ke memori jangka pendek"]] },
  flow: { text: "Proses di antara penyimpanan: perhatian (sensorik ke jangka pendek), penyandian (jangka pendek ke jangka panjang), dan pemanggilan kembali (kembali lagi).", facts: () => [['model', "Atkinson dan Shiffrin, 1968"]] },
  items: { text: "Stimulus yang tiba: yang abu-abu tidak pernah diperhatikan dan memudar dari memori sensorik; yang merah diperhatikan, dan sebagian disandikan.", facts: storeFacts },
  ground: { text: "Latar: bagian belakang tempat sebuah figur menonjol. Pada gambar yang bisa terbalik, figur dan latar dapat bertukar.", facts: () => [['principle', "figur dan latar"]] },
  discs: { text: "Cakram yang sama sepanjang waktu. Hanya jarak, warna, atau susunannya yang berubah, dan pikiran mengelompokkannya kembali.", facts: s => { const g = M.GESTALT[M.part(s, 'gestalt', 4).k]; return [['now', g.name], ['', g.text]]; } },
  players: { text: "Tim putih. Penonton diminta menghitung operan mereka.", facts: () => [['task', "hitung operannya"]] },
  others: { text: "Tim hitam, mengoper bola mereka sendiri. Mengabaikan mereka juga membutuhkan perhatian.", facts: () => [['task', "abaikan mereka"]] },
  ball: { text: "Bola, yang diikuti perhatian dari pemain ke pemain.", facts: s => [["operan sejauh ini", `${M.passCount(M.U(s, 'attend'))} of ${M.PASSES}`]] },
  spot: { text: "Perhatian selektif: memusatkan diri pada sebagian kecil dari apa yang diterima indra.", facts: () => [["di dalamnya", "operan-operan itu"], ["di luarnya", "hampir semua yang lain"]] },
  gorilla: { text: "Seseorang berkostum gorila berjalan melewati, berhenti, dan menepuk dadanya, dengan jelas terlihat. Sekitar separuh penonton dalam penelitian Simons dan Chabris (1999) tidak pernah melihatnya: kebutaan tak sengaja.", facts: () => [['study', "Simons dan Chabris, 1999"], ["melewatkannya", "sekitar separuh"]] },
  eyes: { text: "Dua mata yang terpisah beberapa sentimeter, masing-masing dengan pandangan yang sedikit berbeda: sumber petunjuk binokular.", facts: () => [['cues', "disparitas retina, konvergensi"]] },
  object: { text: "Bendanya, bergerak mendekat dan menjauh.", facts: s => { const d = M.depthD(M.U(s, 'depth')); return [['distance', `${d.toFixed(1)} units`], ['convergence', `${M.convergence(d).toFixed(0)}°`]]; } },
  sight: { text: "Garis pandang dari tiap mata. Semakin dekat bendanya, semakin kedua mata berputar ke dalam (konvergensi) dan semakin berbeda bayangannya (disparitas retina).", facts: s => { const d = M.depthD(M.U(s, 'depth')); return [["sudut di antaranya", `${M.convergence(d).toFixed(0)}°`], ['range', `${M.convergence(M.DEPTH[1]).toFixed(0)}° jauh hingga ${M.convergence(M.DEPTH[0]).toFixed(0)}° dekat`]]; } },
  picture: { text: "Gambar datar yang tetap menunjukkan kedalaman, lewat petunjuk monokular.", facts: () => [['shown', "perspektif linear, gradien tekstur, ukuran relatif"], ['also', "interposisi, kejernihan relatif"]] },
  concept: { text: "Konsep ‘burung’: pengelompokan mental dari hal-hal yang serupa. Tepinya kabur, tidak tajam.", facts: () => [['typicality', "jarak dari pusat (ilustrasi)"]] },
  proto: { text: "Prototipe: contoh terbaik dari kategori, yang dipakai sebagai pembanding kasus baru.", facts: () => [['bird', 'robin'], ['researcher', "Eleanor Rosch"]] },
  members: { text: "Anggota kategori, dari yang khas (dekat robin) hingga yang tidak khas (dekat tepi).", facts: () => [['typical', "burung gereja, blue jay"], ['atypical', "pinguin, burung unta"]] },
  probe: { text: "Kasus baru dinilai dari kemiripannya dengan prototipe: cepat bila dekat, lambat bila jauh.", facts: s => { const p = M.PROBES[M.part(s, 'proto', 3).k]; return [['case', p.name], ['judged', `${p.yes ? "burung, " : ''}${p.speed}`]]; } },
  grid: { text: "Ruang masalah: setiap tempat yang mungkin menyimpan jawaban.", facts: () => [['possibilities', `${M.SEARCH.n}`]] },
  lids: { text: "Setiap tutup yang diangkat berarti satu kemungkinan diperiksa.", facts: s => { const p = M.part(s, 'search', 2); return [['strategy', p.k ? 'heuristic' : 'algorithm'], ['checks', `${M.searchOpen(p.k, p.u)}`]]; } },
  answer: { text: "Jawabannya. Algoritma dijamin menemukannya; heuristik menemukannya dengan cepat di sini karena itulah tempat yang ditunjuk pengalaman.", facts: () => [['algorithm', `${M.ALG_CHECKS} checks`], ['heuristic', `${M.HEU_CHECKS} checks`]] },
  hunch: { text: "Tempat-tempat yang mungkin: aturan praktis heuristik tentang di mana mencari lebih dulu.", facts: () => [["dicoba lebih dulu", `${M.SEARCH.likely.length} places`]] },
  coins: { text: "Lemparan koin yang adil: merah kepala, biru ekor. Serangkaian kepala tidak mengubah apa pun pada lemparan berikutnya.", facts: s => { const n = flip(s); return [['flipped', `${n} of ${M.FLIPS.length}`], ['run', n ? `${M.runOf(n)} ${M.FLIPS[n - 1] === 'H' ? 'heads' : 'tails'}` : '–']]; } },
  chance: { text: "Peluang kepala pada lemparan berikutnya: selalu 50%. Meyakini bahwa ekor ‘sudah waktunya’ setelah serangkaian kepala adalah kekeliruan penjudi.", facts: () => [['heads', pc(M.P_HEADS)], ['tails', pc(1 - M.P_HEADS)], ["lima kepala, sebelum dilempar", pc(M.RUN5, 1)]] },
  ltm2: { text: "Memori jangka panjang, yang dimanfaatkan dan ditambah oleh memori kerja.", facts: () => [['link', "penyangga episodik"]] },
  exec: { text: "Eksekutif pusat: mengarahkan perhatian di antara bagian-bagian lain dan mengoordinasikannya.", facts: s => [["memperhatikan", M.WM[M.part(s, 'wm', 2).k].name]] },
  loop: { text: "Lingkar fonologis: menyimpan kata dan bunyi dengan mengulanginya.", facts: () => [['example', "mengulang nomor telepon"]] },
  pad: { text: "Papan sketsa visuospasial: menyimpan gambar dan tata ruang.", facts: () => [['example', "membayangkan rute pulang"]] },
  buffer: { text: "Penyangga episodik: mengikat bunyi, gambar, dan memori jangka panjang menjadi satu episode.", facts: () => [['added', "Baddeley, 2000"]] },
  letters: { text: "Dua belas huruf terpisah: terlalu banyak untuk disimpan satu per satu.", facts: () => [['letters', M.LETTERS]] },
  chunks: { text: "Potongan: huruf-huruf yang diorganisasi menjadi satuan yang dikenal, masing-masing disimpan sebagai satu butir.", facts: () => [['chunks', M.CHUNKS.join(', ')]] },
  span: { text: "Rentang memori jangka pendek: sekitar tujuh butir, lebih atau kurang dua.", facts: s => [["sedang dipakai", M.chunkW(M.U(s, 'chunk')) < 0.5 ? `seluruh ${M.MILLER.span}, dan lebih` : `${M.CHUNKS.length} of ${M.MILLER.span}`]] },
  now: { text: "Diingat seketika: primasi dan kebaruan (data hipotetis).", facts: () => [["kata pertama", `${M.SERIAL.now[0]}%`], ['middle', `${Math.min(...M.SERIAL.now)}%`], ["kata terakhir", `${M.SERIAL.now.at(-1)}%`]] },
  late: { text: "Diingat setelah 30 detik berhitung mundur: efek kebaruan hilang, efek primasi tetap (data hipotetis).", facts: () => [["kata terakhir", `${M.SERIAL.late.at(-1)}%`]] },
  stmcurve: { text: "Ingatan akan beberapa huruf ketika pengulangan dihalangi: kehilangan tajam dalam hitungan detik. Nilai berupa ilustrasi; bentuknya mengikuti Peterson dan Peterson (1959).", facts: () => [["seketika", `${Math.round(M.recallAt(0))}%`], [`setelah ${M.DECAY.max} detik`, `${Math.round(M.recallAt(M.DECAY.max))}%`]] },
  delay: { text: "Jeda, diisi dengan berhitung mundur kelipatan tiga sehingga huruf-huruf tidak bisa diulang.", facts: s => { const t = M.decayT(M.U(s, 'decay')); return [['delay', `${t.toFixed(1)} s`], ['recalled', `${Math.round(M.recallAt(t))}%`]]; } },
  water: { text: "Di bawah air: salah satu dari dua konteks belajar.", facts: () => [['study', "Godden dan Baddeley, 1975"]] },
  same: { text: "Dites di tempat yang sama dengan belajar: lebih banyak kata diingat (jumlah hipotetis).", facts: () => M.CTX.filter(c => c.learn === c.test).map(c => [`belajar dan dites ${c.test === 'land' ? "di darat" : 'underwater'}`, `${c.words}`]) },
  diff: { text: "Dites di tempat lain: lebih sedikit kata diingat (jumlah hipotetis).", facts: () => M.CTX.filter(c => c.learn !== c.test).map(c => [`belajar ${c.learn === 'land' ? "di darat" : 'underwater'}, dites ${c.test === 'land' ? "di darat" : 'underwater'}
`, `${c.words}`]) },
  ebb: { text: "Penghematan Ebbinghaus pada belajar ulang, setelah tiap selang waktu: turun cepat, lalu ekor panjang yang lambat.", facts: s => { const k = M.ebbShown(M.U(s, 'forget')); return k ? [['after', M.EBB_T[k - 1]], ['savings', `${M.EBB[k - 1][1]}%`]] : [['savings', "Ebbinghaus, 1885"]]; } },
  listA: { text: "Daftar A, dipelajari pertama.", facts: () => [['words', `${M.LIST}`]] },
  listB: { text: "Daftar B, dipelajari kedua.", facts: () => [['words', `${M.LIST}`]] },
  pull: { text: "Interferensi: proaktif bila pembelajaran lama mengganggu yang baru, retroaktif bila pembelajaran baru mengganggu yang lama.", facts: s => { const g = M.INTERFERE[M.part(s, 'interfere', 2).k]; return [['now', g.name], ['', g.text]]; } },
  cars: { text: "Filmnya: dua mobil bertabrakan. Di dalamnya tidak ada pecahan kaca.", facts: () => [['‘smashed’', `sekitar ${M.SPEED.smashed} mph`], ['‘contacted’', `sekitar ${M.SPEED.contacted} mph`]] },
  glass: { text: "Seminggu setelah pertanyaan itu, proporsi yang mengatakan telah melihat pecahan kaca (Loftus dan Palmer, 1974, eksperimen 2).", facts: () => G.map(g => [g.verb, `${g.yes} of ${g.n}`]) },
  tests: { text: "Empat tes dengan kemampuan berbeda. Skornya berkorelasi: orang yang tinggi pada satu cenderung tinggi pada yang lain.", facts: () => [['tests', M.ABIL.map(a => a.name).join(', ')]] },
  gpart: { text: "g, inteligensi umum: kemampuan bersama yang ditemukan Spearman lewat analisis faktor, yang mendasari setiap tes.", facts: () => [["diajukan oleh", "Charles Spearman, 1904"], ['method', "analisis faktor"]] },
  spart: { text: "s: apa yang diukur tiap tes di luar g. Tinggi balok hanyalah ilustrasi.", facts: () => M.ABIL.map(a => [a.name, `${a.s.toFixed(1)}`]) },
  curve: { text: "Kurva normal skor inteligensi, menurut rancangan: rerata 100, simpangan baku 15.", facts: () => [['mean', `${I.mean}`], ['SD', `${I.sd}`]] },
  band: { text: "Skor dalam satu, dua, dan tiga simpangan baku dari rerata.", facts: s => { const b = M.BANDS[M.part(s, 'normal', 3).k]; return [['band', `${I.mean - b.k * I.sd}–${I.mean + b.k * I.sd}`], ['share', `${b.pct}%`]]; } },
  targets: { text: "Tiga tes yang membidik nilai sebenarnya yang sama, yaitu pusat sasaran.", facts: () => M.TARGETS.map(t => [t.name, t.key === 'both' ? "mengelompok tepat sasaran" : t.key === 'rel' ? "mengelompok, meleset dari sasaran" : 'scattered']) },
  darts: { text: "Setiap anak panah adalah satu pengukuran. Berdekatan: reliabel. Berpusat di pusat sasaran: valid.", facts: () => [["per tes", `${M.DARTS}`]] },
};
