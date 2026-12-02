// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js; curves marked schematic or illustrative are said to be so.
import * as M from './model.js';
import { ST } from './world.js';

const P = M.PIAGET, PN = M.PRENATAL, L = M.LANG, S = M.SCHED;
const ages = p => p.to ? `${p.from}–${p.to}` : `${p.from} ke atas`;
const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const walk = M.MOTOR.at(-1);

export const PAGES = [
  {
    kicker: "Bab 3", title: "Perkembangan dan pembelajaran", sub: "bagaimana manusia berubah sepanjang rentang hidup, dan bagaimana pengalaman mengubah perilaku",
    body: `
      <p class="lede">Bayi yang baru lahir belum bisa menegakkan kepalanya sendiri. Dua puluh tahun kemudian, orang yang sama bernalar tentang hipotesis, bekerja, dan menjaga persahabatan. Bab ini bertanya bagaimana hal itu terjadi, dan bagaimana pengalaman membentuk perilaku pada setiap usia.</p>
      <p>Gambar ini mengajukan pertanyaan tertua di bidang ini. Apakah anak berkembang seperti bidang miring yang naik sedikit demi sedikit setiap hari (biru), atau seperti tangga yang naik lewat bagian datar dan lompatan mendadak (merah)? Perhatikan anak yang sama menaiki keduanya.</p>
      <p>Separuh pertama bab ini mengikuti <b>perkembangan</b> sepanjang rentang hidup: metode yang dipakai peneliti, pertumbuhan fisik dari pembuahan sampai usia tua, gender, pemikiran, bahasa, serta kehidupan sosial dan emosional. Separuh kedua beralih ke <b>pembelajaran</b>: pengondisian klasik, pengondisian operan, serta belajar dengan mengamati dan dengan berpikir.</p>
      <p>Ujian AP memberi unit ini bobot 15–25%. Bersiaplah menghadapi skenario yang belum pernah kamu lihat: sebutkan tahap, gaya kelekatan, stimulus terkondisi, atau jadwal penguatan yang ditunjukkan, dan kenali desain penelitian beserta kelemahannya.</p>`,
    cam: { target: [ST.stairs - 0.2, 0.6, 0], az: -8, el: 8, dist: 32 }, lit: 'stages', look: {}, scene: 'stairs',
    fig: "Bidang miring atau tangga?",
  },
  {
    kicker: '3.1', title: "Tema dalam psikologi perkembangan", sub: "alam dan asuhan, kontinuitas dan tahap, stabilitas dan perubahan",
    body: `
      <p class="lede"><b>Psikologi perkembangan</b> mempelajari perubahan fisik, kognitif, dan sosial sepanjang rentang hidup, dari pembuahan sampai kematian. Tiga perdebatan mewarnai bidang ini.</p>
      <ul>
        <li><b>Alam dan asuhan.</b> Seberapa besar sumbangan gen (alam) dan pengalaman (asuhan)? Jawaban modernnya adalah keduanya berinteraksi: gen menetapkan rentang, pengalaman bekerja di dalamnya, dan pengalaman bahkan bisa mengubah cara gen diekspresikan (epigenetika).</li>
        <li><b>Kontinuitas dan tahap (diskontinuitas).</b> Apakah perkembangan proses yang bertahap dan berkesinambungan (bidang miring biru), atau rangkaian tahap yang berbeda secara kualitatif dari tahap sebelumnya (tangga merah)? Teoretikus tahap seperti Piaget dan Erikson membela anak tangga; peneliti yang menekankan pembelajaran dan pengalaman melihat pendakian yang lebih mulus.</li>
        <li><b>Stabilitas dan perubahan.</b> Apakah sifat bertahan dari masa bayi sampai tua, atau orang berubah? Temperamen menunjukkan stabilitas yang nyata, sementara sebagian besar kepribadian dan gaya sosial berubah, terutama pada masa remaja dan dewasa awal.</li>
      </ul>
      <p>Pada gambar, anak tangga adalah empat tahap Piaget pada usia yang lazim: ${P.map(p => `${p.name.toLowerCase()} (${ages(p)})`).join(', ')}.</p>
      <p>Kebanyakan peneliti mengambil posisi tengah untuk ketiganya: perkembangan memiliki pergeseran mirip tahap di atas dasar yang kontinu, dibentuk oleh alam dan asuhan bersama-sama, dengan bagian yang stabil maupun yang berubah.</p>`,
    cam: { target: [ST.stairs - 0.2, 0.4, 0], az: 10, el: 6, dist: 31 }, lit: 'ramp', look: {}, scene: 'stairs',
    fig: "Kontinuitas dan tahap",
  },
  {
    kicker: '3.1', title: "Metode: cross-sectional dan longitudinal", sub: "membandingkan usia pada satu waktu, atau mengikuti satu kelompok dari waktu ke waktu",
    body: `
      <p class="lede">Untuk mengetahui bagaimana manusia berubah seiring usia, peneliti dapat membandingkan orang dari usia berbeda saat ini, atau mengikuti orang yang sama saat mereka menua.</p>
      <ul>
        <li><b>Studi cross-sectional</b> menguji orang dari usia berbeda pada waktu yang sama (merah: usia ${M.METH.ages.join(', ')}, semuanya pada ${M.METH.year}). Cepat dan murah. Namun setiap kelompok usia juga merupakan <b>kohort kelahiran</b> yang berbeda, dibesarkan pada zaman berbeda dengan pendidikan, gizi, dan teknologi yang berbeda, sehingga perbedaan antarusia bisa merupakan <b>efek kohort</b>, bukan efek penuaan.</li>
        <li><b>Studi longitudinal</b> mengikuti satu kelompok dari waktu ke waktu, menguji orang yang sama berulang kali (biru: satu kohort, lahir ${M.METH.born}, diuji pada ${M.METH.tests.join(', ')}). Studi ini menunjukkan perubahan nyata dalam diri individu. Namun memakan waktu bertahun-tahun, mahal, dan peserta berhenti di tengah jalan (<b>atrisi</b>); mereka yang bertahan bisa berbeda dari mereka yang pergi.</li>
      </ul>
      <p>Kedua desain bisa berbeda hasil. Studi cross-sectional tentang kecerdasan pernah menyiratkan penurunan tajam setelah dewasa awal; studi longitudinal pada kemampuan yang sama menemukan penurunan yang jauh lebih lambat dan lebih kecil, karena kelompok yang lebih tua dalam studi cross-sectional dulu kurang mengenyam pendidikan (halaman 3.4).</p>
      <p>Keduanya biasanya bersifat <b>korelasional</b>: usia tidak bisa ditetapkan secara acak, sehingga tidak satu pun desain, dengan sendirinya, menunjukkan bahwa usia menyebabkan suatu perubahan.</p>`,
    cam: { target: [ST.methods - 0.6, 0.4, 0], az: -5, el: 5, dist: 31 }, lit: 'cross', look: {}, scene: 'methods',
    fig: "Satu tahun, atau satu kohort",
  },
  {
    kicker: '3.2', title: "Perkembangan prenatal dan bayi baru lahir", sub: "teratogen dan waktu paparan; refleks; tebing visual",
    body: `
      <p class="lede">Perkembangan dimulai saat pembuahan, ketika sperma membuahi sel telur. Gambar menjalankan ${M.TERM} minggu hingga kelahiran (sekitar 40 minggu bila dihitung dari haid terakhir, seperti cara dokter menghitung). Apa yang sampai ke anak yang sedang berkembang, dan kapan, dapat membentuknya seumur hidup.</p>
      <p><b>Teratogen</b> adalah zat atau agen, seperti alkohol, nikotin, beberapa obat dan narkoba, serta beberapa virus, yang dapat mencapai anak yang sedang berkembang melalui <b>plasenta</b> dan menyebabkan kerugian. Penyakit ibu, mutasi genetik, dan hormon juga dapat mengubah jalannya perkembangan prenatal.</p>
      <p>Kerusakan bergantung pada dosis dan <b>waktu</b>. Setiap organ memiliki periode kritis, yaitu minggu-minggu saat organ itu terbentuk, dan sebagian besar organ utama terbentuk antara sekitar minggu ke-${PN[1].from} dan ke-${PN[1].to} setelah pembuahan (merah): paparan pada saat itu paling mungkin menyebabkan cacat struktural besar. Paparan yang lebih belakangan terutama memengaruhi pertumbuhan dan fungsi, khususnya otak, yang terus berkembang selama kehamilan dan setelah lahir. Minum alkohol berat selama kehamilan dapat menyebabkan <b>sindrom alkohol janin</b>: kepala kecil, ciri wajah yang khas, serta masalah intelektual dan perilaku yang menetap.</p>
      <p>Bayi baru lahir datang dengan <b>refleks</b>, respons otomatis yang tidak dipelajari dan membantu mereka bertahan hidup:</p>
      <ul>
        <li><b>mencari (rooting)</b>: ketika pipinya disentuh, bayi menoleh ke arah sentuhan dan membuka mulut;</li>
        <li><b>mengisap</b>: apa pun yang diletakkan di mulut diisap;</li>
        <li><b>menggenggam</b>: jari-jari menutup di sekeliling benda yang ditekan ke telapak tangan;</li>
        <li><b>Moro (terkejut)</b>: saat kehilangan sandaran secara tiba-tiba atau mendengar suara keras, lengan terentang lalu ditarik masuk.</li>
      </ul>
      <p>Bayi baru lahir juga menyukai wajah serta suara dan bau ibunya. Peneliti mempelajari apa yang dapat dipersepsi bayi melalui <b>habituasi</b>: bayi makin jarang memandang rangsangan yang berulang, lalu memandang lebih lama pada rangsangan yang ia sadari baru.</p>
      <p>Persepsi kedalaman muncul sejak dini. Pada <b>tebing visual</b> (visual cliff) Eleanor Gibson dan Richard Walk (1960), meja berpermukaan kaca dengan permukaan bermotif tepat di bawah satu sisi dan jurang di bawah sisi lainnya, hampir semua bayi yang merangkak (usia 6 sampai 14 bulan) menolak menyeberang ke ‘tebing’, bahkan ketika ibu mereka memanggil. Alat itu juga menjadi cara baru untuk menguji bayi yang terlalu kecil untuk bicara.</p>`,
    cam: { target: [ST.prenatal - 0.2, 0.6, 0], az: -6, el: 6, dist: 30 }, lit: 'periods', look: {}, scene: 'prenatal',
    fig: "Waktu menentukan",
  },
  {
    kicker: '3.2', title: "Perkembangan motorik dan pematangan", sub: "urutan yang sama, waktu yang berbeda; periode sensitif",
    body: `
      <p class="lede">Bayi duduk sebelum berdiri dan berdiri sebelum berjalan. Urutannya sebagian besar ditentukan oleh <b>pematangan</b> (maturasi), yaitu proses pertumbuhan biologis yang berlangsung menurut jadwal genetik; pengalaman terutama mempercepat atau memperlambatnya.</p>
      <p>Gambar menunjukkan rentang waktu Organisasi Kesehatan Dunia (WHO) untuk enam tonggak perkembangan pada anak sehat dari enam negara (Brasil, Ghana, India, Norwegia, Oman, dan Amerika Serikat). Setiap batang berjalan dari persentil ke-1 hingga ke-99: berjalan sendiri, misalnya, dari ${walk.from} sampai ${walk.to} bulan.</p>
      ${tbl(['milestone', "jendela (bulan)"], M.MOTOR.map(m => [m.name, `${m.from}–${m.to}`]))}
      <p>Dua pelajaran. <b>Urutan</b>nya hampir sama di mana-mana, tetapi <b>waktunya</b> sangat bervariasi di antara anak yang normal: bayi yang berjalan pada usia ${Math.ceil(walk.from)} bulan dan yang berjalan pada usia ${Math.floor(walk.to)} sama-sama tergolong lazim. Dan rentang-rentang itu tumpang tindih, jadi urutan hanyalah kecenderungan, bukan hukum: sebagian anak tidak pernah merangkak dengan tangan dan lutut sama sekali.</p>
      <p>Keterampilan yang bergantung pada pertumbuhan otak tidak dapat dipercepat banyak dengan latihan sebelum sistem saraf siap. Otak tumbuh dengan membentuk koneksi dan dengan <b>pemangkasan</b> (pruning) koneksi yang tidak dipakai.</p>
      <p><b>Periode kritis</b> adalah masa di awal kehidupan ketika pengalaman tertentu harus terjadi agar perkembangan normal (istilah ini dipakai paling ketat untuk hewan: pada <b>imprinting</b>, beberapa burung yang baru menetas, seperti anak angsa, melekat pada benda bergerak pertama yang mereka lihat, halaman 3.6). <b>Periode sensitif</b> adalah masa ketika perkembangan sangat responsif terhadap pengalaman, tetapi tidak tertutup sesudahnya, seperti dalam belajar bahasa (halaman 3.5).</p>`,
    cam: { target: [ST.motor - 0.8, 0.4, 0], az: -4, el: 5, dist: 31 }, lit: 'passed', look: {}, scene: 'motor',
    fig: "Urutan sama, waktu berbeda",
  },
  {
    kicker: '3.2', title: "Remaja dan dewasa", sub: "pubertas, otak remaja, dan penuaan",
    body: `
      <p class="lede"><b>Remaja</b> berlangsung dari pubertas hingga kemandirian. <b>Pubertas</b> adalah masa pematangan seksual, yang didorong oleh lonjakan hormon.</p>
      <ul>
        <li>Pubertas membawa <b>lonjakan pertumbuhan remaja</b>, pertambahan tinggi dan berat badan yang cepat, dimulai sekitar dua tahun lebih awal pada anak perempuan (sekitar 11 tahun) daripada anak laki-laki (sekitar 13 tahun).</li>
        <li><b>Ciri seks primer</b> adalah organ reproduksi dan alat kelamin luar, yang berkembang pesat.</li>
        <li><b>Ciri seks sekunder</b> adalah ciri nonreproduktif: payudara dan pinggul yang lebih lebar pada anak perempuan, rambut wajah dan suara yang lebih dalam pada anak laki-laki, serta rambut kemaluan dan ketiak pada keduanya.</li>
        <li>Tonggaknya adalah <b>menarke</b>, haid pertama, dan <b>spermarke</b>, ejakulasi pertama. Kematangan yang terlalu awal atau terlambat dapat berpengaruh secara sosial: tidak sejalan dengan teman sebaya membawa risiko bagi kedua jenis kelamin.</li>
      </ul>
      <p>Otak remaja berkembang tidak merata. <b>Sistem limbik</b>, yang mendorong emosi dan merespons imbalan, matang lebih awal pada masa remaja. <b>Korteks prefrontal</b>, yang menyediakan pertimbangan, perencanaan, dan pengendalian impuls, terus berkembang hingga pertengahan usia 20-an seiring koneksinya dipangkas dan diberi mielin. Gambar (skematis, bukan hasil pengukuran) menunjukkan kesenjangan di antara keduanya, salah satu sebab remaja lebih berani mengambil risiko, terutama di antara teman sebaya.</p>
      <p>Pada masa dewasa, kemampuan fisik mencapai puncak di pertengahan usia 20-an, lalu menurun perlahan: kekuatan otot, waktu reaksi, ketajaman indra (penglihatan, pendengaran, penciuman), dan curah jantung. Sekitar usia 50 tahun perempuan mencapai <b>menopause</b>, berhentinya menstruasi; kesuburan laki-laki menurun lebih bertahap. Olahraga memperlambat sebagian besar penurunan itu dan juga menunjang otak.</p>`,
    cam: { target: [ST.brain - 0.2, 0.4, 0], az: -5, el: 5, dist: 30 }, lit: 'pfc', look: {}, scene: 'brain',
    fig: "Gas sebelum rem",
  },
  {
    kicker: '3.3', title: "Gender dan orientasi seksual", sub: "seks, gender, peran gender; apa yang ditunjukkan penelitian tentang orientasi",
    body: `
      <p class="lede">Psikolog membedakan <b>seks</b>, ciri yang dipengaruhi secara biologis yang menentukan seseorang sebagai laki-laki, perempuan, atau interseks, dari <b>gender</b>, ciri yang dipengaruhi secara sosial yang dipakai orang untuk mendefinisikan laki-laki dan perempuan.</p>
      <ul>
        <li><b>Peran gender</b> adalah harapan suatu budaya tentang bagaimana laki-laki dan perempuan seharusnya bertindak. Peran ini bervariasi antarbudaya dan berubah seiring waktu.</li>
        <li><b>Identitas gender</b> adalah perasaan seseorang sendiri sebagai laki-laki, perempuan, bukan keduanya, atau gabungan keduanya. Identitas gender seorang <b>transgender</b> berbeda dari jenis kelamin yang ditetapkan saat lahir.</li>
        <li><b>Penjenisan gender</b> (gender typing) adalah memperoleh peran maskulin atau feminin yang tradisional. <b>Androgini</b> adalah menampilkan ciri tradisional maskulin sekaligus feminin.</li>
      </ul>
      <p>Gambar menunjukkan tiga sumber yang membentuk identitas gender. <b>Biologi</b>: kromosom dan hormon, sebelum lahir dan saat pubertas. <b>Teori pembelajaran sosial</b>: anak meniru model dan diberi ganjaran atau hukuman atas perilaku yang sesuai gender. <b>Teori skema gender</b>: anak membangun konsep (skema) mereka sendiri tentang apa yang dilakukan anak laki-laki dan perempuan, lalu mengatur persepsi dan perilaku mereka di sekitarnya.</p>
      <p><b>Orientasi seksual</b> adalah ketertarikan seksual yang bertahan terhadap sesama jenis, lawan jenis, atau keduanya. Penelitian tidak menemukan bukti bahwa orientasi disebabkan oleh pola asuh atau pengalaman masa kecil, dan orientasi tidak mudah diubah dengan pilihan. Studi kembar menunjukkan pengaruh genetik (kembar identik lebih mirip dalam orientasi daripada kembar fraternal, meski jauh dari identik), dan perbedaan paparan hormon prenatal dikaitkan dengannya. Satu temuan yang telah direplikasi adalah <b>efek urutan kelahiran fraternal</b>: laki-laki dengan lebih banyak kakak laki-laki sedikit lebih mungkin menjadi gay.</p>`,
    cam: { target: [ST.gender, 2.6, 0], az: -8, el: 16, dist: 38 }, lit: 'identity', look: {}, scene: 'gender',
    fig: "Tiga sumber gender",
  },
  {
    kicker: '3.4', title: "Tahap perkembangan kognitif Piaget", sub: "skema, asimilasi dan akomodasi, empat tahap",
    body: `
      <p class="lede">Jean Piaget mengamati anak-anak menjawab pertanyaan dengan keliru, dan memperhatikan bahwa anak-anak seusia melakukan kesalahan yang sama. Ia menyimpulkan bahwa anak bukanlah orang dewasa kecil dengan pengetahuan yang lebih sedikit: mereka berpikir dengan cara yang berbeda secara kualitatif.</p>
      <p>Anak membangun <b>skema</b>, kerangka mental yang mengorganisasi pengalaman (skema untuk ‘anjing’, untuk ‘menuang’). Pengalaman baru ditangani dengan dua cara:</p>
      <ul>
        <li><b>Asimilasi</b>: menafsirkan hal baru berdasarkan skema yang sudah ada (balita menyebut sapi ‘guguk’).</li>
        <li><b>Akomodasi</b>: mengubah skema agar sesuai dengan informasi baru (mengetahui bahwa makhluk berkaki empat yang melenguh itu adalah hewan lain).</li>
      </ul>
      ${tbl(['stage', "usia (tahun)", 'hallmarks'], P.map(p => [p.name, ages(p), p.mark]))}
      <ul>
        <li><b>Sensorimotor</b>: bayi mengenal dunia lewat melihat, menyentuh, dan memasukkan benda ke mulut. Pada usia sekitar 8 bulan mereka mengembangkan <b>permanensi objek</b>, kesadaran bahwa benda tetap ada ketika tidak terlihat: mereka mencari di bawah selimut (langkah pertama pada gambar). <b>Kecemasan terhadap orang asing</b> muncul sekitar waktu yang sama.</li>
        <li><b>Praoperasional</b>: anak memakai kata dan gambar untuk melambangkan benda (<b>pemikiran simbolik</b>, <b>bermain pura-pura</b>) tetapi belum dapat melakukan operasi mental: mereka belum memiliki konservasi dan reversibilitas, bersifat <b>egosentris</b>, dan menunjukkan <b>animisme</b>, keyakinan bahwa benda hidup dan punya perasaan (‘bulan mengikutiku’).</li>
        <li><b>Operasional konkret</b>: anak bernalar secara logis tentang peristiwa konkret, memahami <b>konservasi</b> dan transformasi matematika sederhana (jika 8 + 4 = 12, maka 12 − 4 = 8).</li>
        <li><b>Operasional formal</b>: remaja bernalar secara abstrak dan hipotetis: ‘jika ini, maka itu’, bahkan tentang situasi yang hanya dibayangkan. Piaget berpendapat bahwa tidak semua orang mencapai tahap ini.</li>
      </ul>
      <p>Penelitian kemudian menemukan bahwa anak mencapai beberapa kemampuan lebih awal daripada perkiraan Piaget, dan bahwa perkembangan lebih berkesinambungan daripada yang disiratkan tahap-tahapnya. Urutannya, dan pandangannya tentang anak sebagai pembangun pemahaman yang aktif, tetap bertahan.</p>`,
    cam: { target: [ST.piaget, 2.6, 0], az: -10, el: 12, dist: 38 }, lit: 'climber', look: {}, scene: 'piaget',
    fig: "Empat tahap berurutan",
  },
  {
    kicker: '3.4', title: "Konservasi dan egosentrisme", sub: "pikiran praoperasional, dan theory of mind",
    body: `
      <p class="lede"><b>Konservasi</b> adalah prinsip bahwa kuantitas tetap sama meski bentuknya berubah. Anak praoperasional belum memilikinya.</p>
      <p>Dalam tugas Piaget yang paling terkenal (gambar), seorang anak setuju bahwa dua gelas pendek dan lebar berisi air yang sama banyak. Salah satunya dituang ke gelas tinggi dan sempit, tempat air berdiri ${M.CONS_RATIO} kali lebih tinggi. Ditanya mana yang lebih banyak, anak praoperasional (sekitar 2–7) menunjuk gelas yang tinggi: anak terpusat pada satu ciri, yaitu tinggi, dan tidak dapat membalik penuangan itu dalam pikiran. Anak operasional konkret berkata keduanya sama: 'kan tadi cuma dituang.' Hal yang sama berlaku untuk bilangan (sebaris koin yang direnggangkan), massa (bola tanah liat yang digulung jadi sosis), dan panjang.</p>
      <p><b>Egosentrisme</b>: anak praoperasional sulit mengambil sudut pandang orang lain. Dalam tugas tiga gunung Piaget, anak yang ditanya apa yang dilihat sebuah boneka dari seberang model pegunungan menggambarkan pemandangan mereka sendiri. Anak yang menutup matanya dan berkata 'kamu tidak bisa melihatku' egosentris dengan cara yang sama.</p>
      <p><b>Theory of mind</b> adalah pemahaman bahwa orang lain memiliki pikiran, keyakinan, dan perasaan sendiri, yang mungkin berbeda dari miliknya dan dari kenyataan. Kemampuan ini berkembang pada tahun-tahun prasekolah. Dalam <b>tugas keyakinan keliru</b>, seorang anak melihat mainan dipindahkan saat boneka tangan berada di luar ruangan. Ditanya di mana boneka akan mencarinya, kebanyakan anak usia 3 tahun menjawab 'di tempat mainan itu sekarang'; pada usia sekitar 4 atau 5 tahun, kebanyakan anak menjawab 'di tempat boneka meninggalkannya'. Kesulitan dengan theory of mind adalah salah satu ciri yang dikaitkan dengan gangguan spektrum autisme.</p>`,
    cam: { target: [ST.conserve - 0.4, 2.6, 0], az: -6, el: 10, dist: 32 }, lit: 'water', look: {}, scene: 'conserve',
    fig: "Air sama, gelas lebih tinggi",
  },
  {
    kicker: '3.4', title: "Vygotsky dan anak sosial", sub: "zona perkembangan proksimal dan scaffolding",
    body: `
      <p class="lede">Jika Piaget melihat anak menemukan dunia sendirian, Lev Vygotsky menekankan bahwa pemikiran berkembang lewat interaksi sosial dengan orang tua, guru, dan teman sebaya yang lebih terampil, serta lewat bahasa.</p>
      <ul>
        <li><b>Zona perkembangan proksimal</b> (ZPD) adalah jarak antara apa yang dapat dilakukan anak sendiri (biru, pada gambar) dan apa yang dapat dilakukan anak dengan bimbingan (merah). Di luarnya terdapat hal yang masih di luar jangkauan, bahkan dengan bantuan.</li>
        <li><b>Scaffolding</b> adalah dukungan yang diberikan orang yang lebih terampil di dalam zona itu: petunjuk, peragaan, memecah tugas menjadi langkah-langkah. Seiring kompetensi anak bertambah, dukungan ditarik. Pada gambar, apa yang dapat dilakukan anak sendiri tumbuh ke luar, dan zona itu bergeser bersamanya.</li>
        <li>Bahasa adalah inti: anak mula-mula memakai kata untuk membimbing orang lain, lalu berbicara kepada diri sendiri saat mengerjakan tugas (ujaran pribadi), dan akhirnya berpikir dalam ujaran batin.</li>
      </ul>
      <p>Diterapkan di kelas: ajarkan tepat di atas apa yang dapat dilakukan siswa sendiri. Tugas yang sudah bisa dikerjakan siswa hanya sedikit mengajarkan; tugas yang jauh di luar jangkauan, bahkan dengan bantuan, tidak mengajarkan apa-apa.</p>
      <p>Pandangan Vygotsky bersifat <b>sosiokultural</b>: apa yang dipelajari anak, dan caranya, bergantung pada alat dan praktik budaya mereka.</p>`,
    cam: { target: [ST.zpd, 0.4, 0], az: -10, el: 38, dist: 30 }, lit: 'zone', look: {}, scene: 'zpd',
    fig: "Sendiri, dengan bantuan, belum bisa",
  },
  {
    kicker: '3.4', title: "Berpikir pada masa dewasa", sub: "kecerdasan cair dan terkristalisasi; memori; gangguan neurokognitif",
    body: `
      <p class="lede">Perubahan kognitif tidak berhenti pada masa remaja, dan bukan sekadar kemunduran.</p>
      <ul>
        <li><b>Kecerdasan cair</b>, kemampuan bernalar dengan cepat dan abstrak, terutama pada masalah baru, menurun bertahap sejak awal dewasa, dan lebih cepat pada usia lanjut (merah, skematis).</li>
        <li><b>Kecerdasan kristal</b>, pengetahuan yang terkumpul dan keterampilan verbal seperti kosakata, bertahan atau meningkat hingga dewasa lanjut (biru, skematis).</li>
      </ul>
      <p>Desain penelitian penting di sini (halaman 3.1). Studi lintas-seksi membandingkan orang tua dan muda dari kohor yang berbeda, dan kohor yang lebih tua kurang bersekolah; studi ini melebih-lebihkan kemunduran. Studi longitudinal, yang mengikuti orang yang sama, menemukan kecerdasan cukup stabil hingga usia lanjut. Studi ini punya biasnya sendiri: mereka yang masih bisa diuji ulang cenderung lebih sehat dan lebih cerdas.</p>
      <p>Memori berubah secara selektif. Orang dewasa yang lebih tua <b>mengingat kembali</b> (recall) informasi baru lebih buruk daripada orang dewasa muda, terutama materi yang tidak bermakna, tetapi <b>pengenalan</b> (recognition) tetap kuat; memori prospektif (mengingat untuk melakukan sesuatu nanti) bertahan lebih baik dengan petunjuk. Orang dewasa yang lebih tua juga cenderung berfokus pada informasi positif.</p>
      <p><b>Gangguan neurokognitif</b> (dahulu demensia) bukan penuaan yang normal. <b>Penyakit Alzheimer</b>, penyebab yang paling umum, merusak neuron, termasuk yang menghasilkan asetilkolin, dan mengikis memori, lalu penalaran, lalu kemampuan merawat diri sendiri. Olahraga fisik serta aktivitas mental dan sosial dikaitkan dengan penuaan kognitif yang lebih baik.</p>`,
    cam: { target: [ST.fluid - 0.2, 0.4, 0], az: -5, el: 5, dist: 30 }, lit: 'fluidline', look: {}, scene: 'fluid',
    fig: "Cair menurun, terkristalisasi bertahan",
  },
  {
    kicker: '3.5', title: "Komunikasi dan perkembangan bahasa", sub: "unsur pembentuk, tonggak, dan cara anak memperoleh bahasa",
    body: `
      <p class="lede">Bahasa memiliki empat lapisan. <b>Fonem</b> adalah satuan bunyi pembeda terkecil (bunyi <i>c</i>, <i>a</i>, dan <i>t</i> dalam ‘cat’). <b>Morfem</b> adalah satuan terkecil yang membawa makna: ‘cats’ memiliki dua (cat dan -s penanda jamak). <b>Tata bahasa</b> (grammar) adalah sistem aturan untuk memakai bahasa: <b>semantik</b>-nya (menurunkan makna dari morfem, kata, dan kalimat) dan <b>sintaksis</b>-nya (aturan untuk mengurutkan kata menjadi kalimat).</p>
      ${tbl(['stage', "usia tipikal", 'example'], L.map(l => [l.name, l.key === 'more' ? `setelah sekitar ${l.at / 12 | 0} tahun` : `sekitar ${l.at} bulan`, `‘${l.ex}’: ${l.text}`]))}
      <p>Mulai sekitar usia 2 bulan bayi <b>mengoceh lembut (cooing)</b>, mengeluarkan bunyi mirip vokal seperti ‘uuh’ dan ‘aah’. Mulai sekitar usia ${L[0].at} bulan mereka <b>mengoceh (babbling)</b> suku kata dengan bunyi dari banyak bahasa; dalam beberapa bulan ocehannya menyempit menjadi fonem bahasa yang mereka dengar. Kata-kata kemudian muncul satu per satu (sering berupa <b>holofrase</b>: ‘Anjing!’ untuk ‘lihat anjing itu’), lalu berpasangan sebagai <b>ujaran telegrafik</b>, lalu kalimat. Sebelum dan bersamaan dengan kata, bayi berkomunikasi dengan isyarat, seperti menunjuk. Tata bahasa awal menunjukkan <b>generalisasi berlebihan</b> (overregularisasi): anak yang berkata ‘I goed’ atau ‘two mouses’ (dalam bahasa Inggris) sedang menerapkan aturan, bukan meniru.</p>
      <p>Bagaimana anak belajar secepat itu? <b>B. F. Skinner</b> berpendapat bahwa bahasa dipelajari melalui asosiasi, peniruan, dan penguatan. <b>Noam Chomsky</b> berpendapat bahwa anak dilahirkan dengan kesiapan berbahasa, sebuah <b>tata bahasa universal</b> (dahulu disebut perangkat pemerolehan bahasa): mereka menyerap kosakata dan aturan khusus bahasa apa pun yang ada di sekitarnya. Generalisasi berlebihan mendukung Chomsky: tidak ada orang dewasa yang mencontohkan ‘goed’.</p>
      <p>Waktu menentukan. Anak yang terpapar suatu bahasa sejak dini mempelajarinya dengan paling baik; mereka yang kekurangan bahasa sejak dini, atau yang mempelajari bahasa kedua belakangan, jarang menguasai tata bahasanya seperti penutur asli. Ini adalah <b>periode sensitif</b> untuk bahasa.</p>`,
    cam: { target: [ST.language - 0.2, 0.8, 0], az: -5, el: 6, dist: 30 }, lit: 'words', look: {}, scene: 'language',
    fig: "Bunyi, lalu kata",
  },
  {
    kicker: '3.6', title: "Ekologi masa kanak-kanak", sub: "sistem Bronfenbrenner; gaya pengasuhan",
    body: `
      <p class="lede"><b>Teori sistem ekologis</b> Urie Bronfenbrenner menempatkan anak yang sedang berkembang di pusat sistem bersarang, yang masing-masing memengaruhi sistem di dalamnya.</p>
      ${tbl(['system', "apa itu"], M.ECO.map(e => [e.name, e.ex]).concat([["Kronosistem", "perubahan dari waktu ke waktu: pada anak (penuaan) dan di sekitar anak (perceraian, perang, teknologi baru)"]]))}
      <p>Pada gambar, seorang orang tua kehilangan pekerjaan. Tempat kerja berada dalam eksosistem anak: anak tidak pernah ke sana. Namun kehilangan itu merambat ke dalam, lewat stres dan pendapatan keluarga, sampai ke anak.</p>
      <p>Keluarga adalah mikrosistem terdekat, dan Diana Baumrind menggambarkan <b>gaya pengasuhan</b> menurut seberapa menuntut dan seberapa responsif orang tua. Ia menyebut tiga; Eleanor Maccoby dan John Martin kemudian menambahkan yang keempat:</p>
      ${tbl(['style', 'demands', 'responsiveness', "dalam praktik"], [["Otoriter", 'high', 'low', "'Pokoknya begitu': aturan, kepatuhan, sedikit penjelasan"], ["Otoritatif", 'high', 'high', "aturan tegas yang dijelaskan; diskusi terbuka; kemandirian didorong"], ["Permisif", 'low', 'high', "sedikit aturan atau tuntutan; hangat dan memanjakan"], ["Penelantar (tidak terlibat)", 'low', 'low', "ceroboh, tidak peduli; sedikit kehangatan atau kendali"]])}
      <p>Pengasuhan otoritatif dikaitkan dengan harga diri, kemandirian, dan kompetensi sosial yang tertinggi. Ini adalah korelasi: temperamen anak memengaruhi pengasuhan yang diterimanya, dan faktor lain (budaya, pendapatan) memengaruhi keduanya.</p>`,
    cam: { target: [ST.eco, 0.8, 0.8], az: -12, el: 32, dist: 34 }, lit: 'event', look: {}, scene: 'eco',
    fig: "Sistem di dalam sistem",
  },
  {
    kicker: '3.6', title: "Kelekatan", sub: "imprinting, kenyamanan kontak, situasi asing, temperamen",
    body: `
      <p class="lede"><b>Kelekatan</b> (attachment) adalah ikatan emosional dengan orang lain, yang pada anak kecil ditunjukkan dengan mencari kedekatan pada pengasuh dan tertekan saat berpisah.</p>
      <ul>
        <li><b>Imprinting</b>: Konrad Lorenz menemukan bahwa anak angsa yang baru menetas mengikuti benda bergerak pertama yang mereka lihat, biasanya induknya, dan tetap melekat padanya. Jendela waktunya adalah <b>periode kritis</b> sesaat setelah menetas. Kelekatan manusia tidak bekerja seperti ini, tetapi hubungan awal itu penting.</li>
        <li><b>Kenyamanan kontak</b>: Harry Harlow membesarkan bayi monyet rhesus dengan dua induk buatan, satu dari kawat yang memberi susu dan satu dari kain yang tidak memberi. Bayi-bayi itu menghabiskan sebagian besar waktunya bergelayut pada induk kain, mendatangi induk kawat untuk makan, dan berlari ke induk kain ketika ketakutan (gambar). Kelekatan bertumpu pada kontak tubuh dan rasa nyaman, bukan hanya pada makanan.</li>
      </ul>
      <p><b>Situasi asing</b> (strange situation) Mary Ainsworth mengamati balita ketika pengasuhnya meninggalkan ruangan dan kembali, dengan orang asing hadir.</p>
      ${tbl(['attachment', "dengan pengasuh hadir", "saat pengasuh kembali"], [["Aman", "menjelajah dengan senang, memakai pengasuh sebagai basis aman", "mencari kontak, dihibur, kembali bermain"], ['Insecure-avoidant', "menjelajah dengan sedikit mengacu pada pengasuh", "mengabaikan atau menghindari pengasuh"], ["Tidak aman-cemas (ambivalen)", "menempel, sedikit menjelajah", "mencari kontak tetapi menolaknya, tetap gelisah"], ["Tidak teratur", "perilaku bingung dan bertentangan", "membeku, atau mendekat lalu mundur"]])}
      <p>Pengasuhan yang peka dan responsif dikaitkan dengan kelekatan aman, yang selanjutnya memprediksi hubungan yang lebih baik di kemudian hari. Pengabaian sejak dini dapat mengganggu kelekatan, meskipun banyak anak pulih dengan pengasuhan yang konsisten.</p>
      <p>Sekitar waktu permanensi objek muncul, bayi menunjukkan <b>kecemasan perpisahan</b>: tekanan atau ketakutan yang meningkat ketika jauh dari pengasuh atau bersama orang asing. Puncaknya sekitar usia 13 bulan, lalu menurun.</p>
      <p><b>Pengalaman masa kecil yang buruk</b> (adverse childhood experiences, ACE), seperti kekerasan, pengabaian, kekerasan di rumah, atau penyalahgunaan zat, penyakit mental, atau pemenjaraan orang tua, dikaitkan dengan hubungan yang lebih buruk serta kesehatan fisik dan mental yang lebih buruk sepanjang hidup: makin banyak ACE, makin tinggi risikonya. Budaya berbeda dalam hal apa yang dihitung sebagai ACE dan bagaimana ACE memengaruhi hasilnya.</p>
      <p><b>Temperamen</b>, reaktivitas dan intensitas emosi yang menjadi ciri seseorang, terlihat sejak lahir dan cukup stabil. Alexander Thomas dan Stella Chess menggambarkan bayi yang <b>mudah</b>, <b>sulit</b>, dan <b>lambat menghangat</b>. Temperamen sulit dapat memengaruhi kelekatan karena membuat pengasuhan lebih berat.</p>`,
    cam: { target: [ST.attach, 2.4, 0], az: -8, el: 10, dist: 32 }, lit: 'cloth', look: {}, scene: 'attach',
    fig: "Kenyamanan lebih penting daripada susu",
  },
  {
    kicker: '3.6', title: "Erikson, masa remaja dan kehidupan dewasa", sub: "delapan tahap psikososial; identitas; dewasa yang sedang muncul",
    body: `
      <p class="lede">Erik Erikson mengemukakan bahwa setiap tahap kehidupan memiliki tugas psikososialnya sendiri, sebuah krisis yang harus diselesaikan. Gambar membawa seseorang melewati kedelapan tahap itu.</p>
      ${tbl(['stage', 'age', "pertanyaannya"], M.ERIKSON.map(e => [e.name, e.age, e.q]))}
      <p><b>Masa remaja</b> adalah pencarian <b>identitas</b>, rasa tentang diri. Remaja mencoba berbagai peran, dan James Marcia menggambarkan empat <b>status identitas</b> menurut apakah remaja telah menjelajahi pilihan dan membuat komitmen: <b>pencapaian identitas</b> (menjelajah, lalu berkomitmen), <b>foreklosur</b> (berkomitmen tanpa menjelajah, sering pada nilai-nilai orang tua), <b>moratorium</b> (menjelajah, belum berkomitmen), dan <b>difusi identitas</b> (tidak menjelajah dan tidak berkomitmen). Identitas memiliki banyak bagian, di antaranya identitas ras dan etnis, gender, agama, pekerjaan, dan keluarga, dan remaja menimbang <b>diri yang mungkin</b> (possible selves), siapa yang bisa mereka jadi. Remaja juga menunjukkan egosentrisme yang masih tersisa (David Elkind): <b>audiens imajiner</b>, perasaan bahwa semua orang memperhatikan mereka, dan <b>dongeng pribadi</b>, keyakinan bahwa mereka unik dan bahwa hal buruk hanya menimpa orang lain.</p>
      <p>Hubungan dengan teman sebaya dimulai dari bermain. Balita sering terlibat dalam <b>permainan paralel</b>, bermain berdampingan dengan mainan yang mirip tanpa berinteraksi; anak prasekolah makin sering berbagi <b>permainan pura-pura</b>, memerankan tokoh bersama-sama (‘kamu jadi dokter’).</p>
      <p>Hubungan dengan orang tua sering menjadi lebih jauh dan penuh konflik pada masa remaja sementara <b>teman sebaya</b> makin berpengaruh, tetapi sebagian besar remaja tetap berbagi nilai-nilai inti orang tua mereka dan melaporkan hubungan yang positif dengan mereka.</p>
      <p>Di negara-negara kaya, tahun-tahun dari sekitar usia 18 hingga pertengahan 20-an, ketika banyak orang bukan lagi remaja tetapi belum menjadi orang dewasa mandiri, disebut <b>dewasa yang sedang muncul</b> (emerging adulthood; Jeffrey Arnett). Kehidupan dewasa kemudian ditandai oleh cinta dan pekerjaan (keintiman, generativitas), dan, bagi banyak orang, <b>jam sosial</b>: waktu yang disukai suatu budaya untuk meninggalkan rumah, menikah, memiliki anak, dan pensiun. Kepuasan hidup cukup stabil sepanjang masa dewasa; bertentangan dengan stereotip, orang dewasa yang lebih tua melaporkan kesejahteraan yang tidak kalah dibandingkan yang lebih muda.</p>`,
    cam: { target: [ST.erikson, 1.4, 0], az: -6, el: 14, dist: 36 }, lit: 'crisis', look: {}, scene: 'erikson',
    fig: "Satu krisis dalam satu waktu",
  },
  {
    kicker: '3.7', title: "Pengondisian klasik", sub: "Pavlov: NS, UCS, UCR, CS, CR",
    body: `
      <p class="lede"><b>Pembelajaran</b> adalah perubahan perilaku yang relatif menetap akibat pengalaman. Jenis yang paling sederhana adalah <b>habituasi</b>, respons yang menurun terhadap stimulus yang berulang. Berikutnya adalah <b>pembelajaran asosiatif</b>: belajar bahwa peristiwa tertentu terjadi bersamaan.</p>
      <p>Ivan Pavlov, yang sedang meneliti pencernaan, memperhatikan bahwa anjing-anjingnya mulai mengeluarkan air liur sebelum makanan sampai ke mulut: saat melihat makanan, mangkuk, atau mendengar langkah petugas. Ia mengukurnya percobaan demi percobaan, seperti pada gambar:</p>
      <ul>
        <li><b>Sebelum pengondisian.</b> Makanan adalah <b>stimulus tak terkondisi (UCS)</b>: makanan memicu air liur, yaitu <b>respons tak terkondisi (UCR)</b>, tanpa pembelajaran apa pun. Nada adalah <b>stimulus netral (NS)</b>: nada tidak menimbulkan air liur.</li>
        <li><b>Selama pengondisian.</b> Nada dibunyikan sesaat sebelum makanan diberikan, berulang kali.</li>
        <li><b>Setelah pengondisian.</b> Nada saja menimbulkan air liur. Nada kini menjadi <b>stimulus terkondisi (CS)</b>, dan air liur terhadapnya adalah <b>respons terkondisi (CR)</b>. Pada gambar CR sedikit lebih lemah daripada UCR, seperti biasanya.</li>
      </ul>
      <p>Respons yang sama (air liur) adalah UCR terhadap makanan dan CR terhadap nada. Tanyakan apa yang memicunya, dan apakah itu harus dipelajari.</p>
      <p>Waktu itu penting: pengondisian bekerja paling baik ketika NS datang sesaat sebelum UCS (sekitar setengah detik, dalam banyak percobaan), sehingga NS memprediksinya. Jika disajikan setelah UCS, NS jarang terkondisi. Robert Rescorla menunjukkan bahwa yang dipelajari hewan adalah keterprediksian ini, suatu ekspektasi: sisi kognitif dari pengondisian.</p>`,
    cam: { target: [ST.pavlov - 0.4, 0.4, 0], az: -4, el: 5, dist: 29 }, lit: 'tone', look: {}, scene: 'pavlov',
    fig: "Nada, makanan, air liur",
  },
  {
    kicker: '3.7', title: "Akuisisi, pemadaman, dan pemulihan", sub: "generalisasi, diskriminasi, pengondisian tingkat tinggi",
    body: `
      <p class="lede">Gambar (ilustrasi) melacak kekuatan respons terkondisi saat prosedur berubah.</p>
      <ul>
        <li><b>Akuisisi</b>: tahap awal, ketika NS dipasangkan dengan UCS dan akhirnya memunculkan CR. Respons menguat dengan cepat, lalu mendatar.</li>
        <li><b>Pemadaman</b> (ekstingsi): ketika CS disajikan berulang kali tanpa UCS, CR melemah dan memudar.</li>
        <li><b>Pemulihan spontan</b>: setelah jeda, CR yang telah padam muncul kembali, lebih lemah, ketika CS disajikan lagi. Pemadaman menekan respons; ia tidak menghapus pembelajarannya.</li>
        <li><b>Generalisasi</b>: stimulus yang mirip dengan CS juga memunculkan CR, makin lemah jika makin tidak mirip: anjing yang dikondisikan pada satu nada mengeluarkan air liur pada nada-nada di dekatnya.</li>
        <li><b>Diskriminasi</b>: belajar membedakan CS dari stimulus mirip yang tidak menandakan UCS, sehingga hanya CS yang memunculkan CR.</li>
        <li><b>Pengondisian tingkat tinggi (tingkat kedua)</b>: suatu CS dipakai seolah-olah ia UCS. Setelah nada memprediksi makanan, cahaya yang dipasangkan dengan nada akhirnya juga memunculkan air liur, tanpa pernah dipasangkan dengan makanan. Responsnya biasanya lebih lemah.</li>
      </ul>
      <p>Generalisasi dan diskriminasi sama-sama adaptif: menggeneralisasi dari satu ular berbahaya ke yang lain, tetapi membedakan anjing yang ramah dari anjing yang menggeram.</p>`,
    cam: { target: [ST.acq - 0.2, 0.4, 0], az: -5, el: 5, dist: 30 }, lit: 'crline', look: {}, scene: 'acq',
    fig: "Belajar, memudar, kembali",
  },
  {
    kicker: '3.7', title: "Pengondisian dalam kehidupan manusia", sub: "Little Albert, kontrapengondisian, aversi rasa, kesiapan biologis",
    body: `
      <p class="lede">John B. Watson, pendiri behaviorisme, berpendapat bahwa psikologi harus mempelajari perilaku yang dapat diamati, dan bahwa emosi pun dikondisikan.</p>
      <p><b>Little Albert</b> (Watson dan Rayner, 1920). Seorang bayi berusia 11 bulan tidak menunjukkan rasa takut pada seekor tikus putih. Setiap kali ia menyentuhnya, para peneliti memukul batang baja di belakang kepalanya dengan palu; suara keras itu (UCS) membuatnya menangis (UCR). Setelah beberapa kali dipasangkan, tikus itu (CS) saja sudah membuatnya menangis (CR), dan rasa takut itu <b>menggeneralisasi</b> ke kelinci, anjing, dan mantel bulu. Penelitian ini akan dianggap tidak etis sekarang: Albert tidak pernah dikondisikan ulang untuk menghilangkan rasa takutnya.</p>
      <p><b>Pengondisian tandingan</b> (counterconditioning) mengganti CR yang tidak diinginkan dengan CR baru yang tidak sejalan, dengan memasangkan CS dengan UCS baru. Mary Cover Jones (1924) membantu seorang anak laki-laki, Peter, kehilangan rasa takutnya pada kelinci dengan membawa kelinci itu mendekat sedikit demi sedikit sementara ia makan makanan yang disukainya. Terapi perilaku untuk fobia, seperti terapi pemaparan dan desensitisasi sistematis, bertumpu padanya; <b>pengondisian aversif</b> berjalan sebaliknya, memasangkan perilaku yang tidak diinginkan (minum alkohol) dengan keadaan yang tidak menyenangkan (mual).</p>
      <p><b>Aversi rasa</b>. John Garcia menemukan bahwa tikus yang dibuat sakit (dengan radiasi atau obat) lama setelah mencicipi suatu rasa menghindari rasa itu sesudahnya, hanya dari satu kali pemasangan (<b>pembelajaran satu percobaan</b>), dan meskipun ada jeda yang seharusnya mencegah pengondisian. Dan Garcia dan Koelling (1966) menemukan bahwa pemasangan itu selektif: tikus dengan mudah mengaitkan rasa dengan sakit, serta cahaya dan bunyi dengan kejutan, tetapi tidak rasa dengan kejutan atau cahaya dan bunyi dengan sakit.</p>
      <p>Inilah <b>kesiapan biologis</b>: setiap spesies cenderung mempelajari asosiasi yang membantu nenek moyangnya bertahan hidup. Manusia pun demikian, jauh lebih mudah memperoleh rasa takut pada ular, laba-laba, dan ketinggian daripada rasa takut pada mobil atau stop kontak listrik.</p>`,
    cam: { target: [ST.pavlov + 0.4, 0.6, 0], az: 12, el: 8, dist: 29 }, lit: 'drool', look: {}, scene: 'pavlov',
    fig: "Stimulus yang memprediksi",
  },
  {
    kicker: '3.8', title: "Pengondisian operan", sub: "hukum efek; penguatan dan hukuman, positif dan negatif",
    body: `
      <p class="lede">Dalam pengondisian klasik, organisme mempelajari asosiasi antarstimulus yang tidak dikendalikannya. Dalam <b>pengondisian operan</b>, organisme belajar mengaitkan perilakunya sendiri dengan konsekuensi yang menyusul.</p>
      <p>Edward Thorndike menaruh kucing lapar di kotak teka-teki; mereka keluar makin cepat pada setiap percobaan. <b>Hukum efek</b>-nya: perilaku yang diikuti konsekuensi yang menyenangkan menjadi lebih mungkin, dan perilaku yang diikuti konsekuensi yang tidak menyenangkan menjadi kurang mungkin. B. F. Skinner mengembangkannya dengan <b>kamar operan</b> (kotak Skinner), tempat tikus menekan tuas atau merpati mematuk tombol untuk mendapatkan makanan, dan alat perekam menghitung setiap respons.</p>
      <p>Dua pertanyaan mengklasifikasikan konsekuensi apa pun. Apakah perilaku menjadi lebih mungkin (<b>penguatan</b>) atau kurang mungkin (<b>hukuman</b>)? Apakah suatu stimulus ditambahkan (<b>positif</b>) atau dihilangkan (<b>negatif</b>)?</p>
      ${tbl(['', "tambahkan stimulus (positif)", "hilangkan stimulus (negatif)"], [["perilaku meningkat", `<b>penguatan positif</b>: ${M.QUAD[0].ex}`, `<b>penguatan negatif</b>: ${M.QUAD[1].ex}`], ["perilaku menurun", `<b>hukuman positif</b>: ${M.QUAD[2].ex}`, `<b>hukuman negatif</b>: ${M.QUAD[3].ex}`]])}
      <p>Penguatan negatif bukan hukuman: ia <i>meningkatkan</i> perilaku dengan menghilangkan sesuatu yang tidak menyenangkan (minum aspirin menghilangkan sakit kepala, jadi kamu minum aspirin lagi).</p>
      <p>Hukuman punya kelemahan: perilaku sering hanya ditekan selama pemberi hukuman hadir, hukuman mengajarkan rasa takut pada pemberi hukuman dan diskriminasi (di mana perilaku itu aman), hukuman dapat mencontohkan agresi, dan tidak mengajarkan apa yang harus dilakukan sebagai gantinya. Memperkuat perilaku yang lebih baik biasanya lebih efektif.</p>
      <p><b>Penguat primer</b> memenuhi kebutuhan biologis (makanan, air, kehangatan). <b>Penguat terkondisi (sekunder)</b> mendapat daya dari asosiasi dengan penguat primer (uang, nilai, pujian; token dalam ekonomi token).</p>`,
    cam: { target: [ST.quad - 0.4, 3.0, 0], az: -6, el: 12, dist: 44 }, lit: 'negR', look: {}, scene: 'quad',
    fig: "Tambah atau hilangkan; naik atau turun",
  },
  {
    kicker: '3.8', title: "Pembentukan dan jadwal penguatan", sub: "penguatan kontinu dan parsial; rasio dan interval",
    body: `
      <p class="lede">Sebagian besar perilaku pada awalnya belum ada untuk diperkuat. <b>Pembentukan</b> (shaping) membangunnya dengan memperkuat <b>pendekatan bertahap</b>: mula-mula gerakan apa pun menghadap tuas, lalu satu langkah ke arahnya, lalu sentuhan, lalu hanya tekanan.</p>
      <p><b>Penguatan kontinu</b> (setiap respons diperkuat) menghasilkan pembelajaran tercepat tetapi juga pemadaman tercepat setelah penguatan berhenti. <b>Penguatan parsial (intermiten)</b> menghasilkan pembelajaran yang lebih lambat tetapi ketahanan terhadap pemadaman yang jauh lebih besar, yaitu <b>efek penguatan parsial</b>. Empat jadwal, ditunjukkan pada gambar sebagai catatan kumulatif (ilustratif: setiap respons menaikkan garis, jadi garis yang lebih curam berarti laju yang lebih cepat; titik adalah penguat):</p>
      ${tbl(['schedule', 'reinforces', 'pattern'], [["Rasio tetap (FR)", `setelah sejumlah respons yang tetap (di sini setiap respons ke-${S.FR.n})`, "laju tinggi, jeda singkat setelah setiap penguat; upah borongan"], ["Rasio variabel (VR)", `setelah jumlah yang tak terduga (di sini rata-rata sekitar ${Math.round(M.VR_MEAN)})`, "laju tertinggi dan paling stabil; paling tahan terhadap pemadaman; mesin slot"], ["Interval tetap (FI)", `respons pertama setelah waktu yang tetap (di sini ${S.FI.every} s)`, "'kerang': sedikit merespons di awal, lonjakan menjelang tenggat; mengecek oven, belajar kebut semalam"], ["Interval variabel (VI)", "respons pertama setelah waktu yang tak terduga", "laju lambat dan stabil; mengecek pesan atau email"]])}
      <p>Jadwal rasio memberi laju yang lebih tinggi daripada jadwal interval, karena merespons lebih cepat mendapat lebih banyak. Jadwal variabel memberi respons yang lebih stabil daripada jadwal tetap, karena penguat berikutnya bisa datang kapan saja.</p>
      <p>Behaviorisme memiliki batas. Keller dan Marian Breland, yang melatih hewan untuk pertunjukan, menemukan hewan-hewan itu kembali melenceng ke naluri: rakun yang seharusnya menjatuhkan koin ke dalam kotak terus menggosokkannya, seperti mereka mencuci makanan. Ini adalah <b>penyimpangan naluriah</b> (instinctive drift), versi kesiapan biologis dalam pengondisian operan. Dan penguat yang kebetulan mengikuti suatu perilaku dapat menghasilkan <b>perilaku takhayul</b>, seperti yang dilaporkan Skinner pada merpati yang diberi makan pada waktu tetap apa pun yang mereka lakukan. Ketika konsekuensi aversif sama sekali tidak dapat dikendalikan, organisme dapat mempelajari <b>ketidakberdayaan yang dipelajari</b> (learned helplessness): mereka berhenti mencoba melarikan diri, bahkan ketika pelarian menjadi mungkin (halaman 3.9).</p>`,
    cam: { target: [ST.sched - 0.2, 0.4, 0], az: -5, el: 5, dist: 30 }, lit: 'VR', look: {}, scene: 'sched',
    fig: "Empat jadwal, empat kurva",
  },
  {
    kicker: '3.9', title: "Pembelajaran observasional", sub: "boneka Bobo Bandura; pemodelan; neuron cermin",
    body: `
      <p class="lede"><b>Pembelajaran observasional</b> (pembelajaran sosial) adalah belajar dengan mengamati orang lain, tanpa penguatan langsung. Albert Bandura menunjukkan betapa kuatnya hal ini.</p>
      <p>Dalam <b>eksperimen boneka Bobo</b> (Bandura, Ross, dan Ross, 1961), anak-anak prasekolah mengamati seorang model dewasa di ruang bermain. Pada sebagian anak, orang dewasa itu menyerang boneka Bobo tiup, memukulnya dengan palu, menendangnya, dan berteriak; pada yang lain, orang dewasa itu bermain dengan tenang; yang lain lagi tidak melihat model. Kemudian, setelah dibuat sedikit frustrasi dan ditinggal sendirian dengan mainan termasuk boneka itu, anak-anak yang telah melihat model agresif jauh lebih agresif, sering meniru tindakan dan kata-kata model secara persis. Gambar menunjukkan urutannya: lihat, lalu lakukan.</p>
      <p>Bandura menggambarkan empat proses, yang masing-masing diperlukan untuk peniruan: ${M.BANDURA.map(b => `<b>${b.toLowerCase()}</b>`).join(', ')} (pembelajar harus memperhatikan perilaku itu, mengingatnya, mampu melakukannya, dan punya alasan untuk itu).</p>
      <ul>
        <li><b>Pemodelan</b> adalah proses mengamati dan meniru perilaku tertentu. Model yang mirip, berhasil, atau dikagumi paling banyak ditiru.</li>
        <li><b>Pengondisian vikarius</b>: kita belajar dari konsekuensi yang diterima orang lain. Dalam studi berikutnya, anak yang melihat model dihukum lebih sedikit meniru, meski mereka tetap dapat mereproduksi tindakan itu ketika ditawari hadiah: sebenarnya mereka telah mempelajarinya sejak awal.</li>
        <li>Model dapat bersifat <b>prososial</b> (suka menolong, murah hati) atau <b>antisosial</b>. Anak dari orang tua yang berkata 'lakukan seperti kataku, bukan seperti perbuatanku' cenderung berbuat seperti orang tuanya. Penelitian mengaitkan menonton kekerasan di media dengan perilaku yang lebih agresif, meski besar efeknya diperdebatkan.</li>
      </ul>
      <p>Kemungkinan dasar <b>neurologisnya</b>: <b>neuron cermin</b>, ditemukan di lobus frontal monyet, aktif baik ketika monyet melakukan suatu tindakan maupun ketika ia melihat monyet lain melakukannya. Otak manusia menunjukkan aktivitas pencerminan serupa, meski seberapa banyak hal itu menjelaskan peniruan dan empati masih diperdebatkan.</p>`,
    cam: { target: [ST.bandura + 0.6, 2.2, 0], az: -6, el: 10, dist: 30 }, lit: 'hit', look: {}, scene: 'bandura',
    fig: "Lihat, lalu lakukan",
  },
  {
    kicker: '3.9', title: "Faktor kognitif dalam pembelajaran", sub: "pembelajaran laten, peta kognitif, insight, ketidakberdayaan yang dipelajari",
    body: `
      <p class="lede">Behavioris yang ketat berpendapat bahwa pembelajaran adalah perubahan perilaku dan tidak lebih. Beberapa temuan menunjukkan bahwa organisme juga mempelajari pengetahuan yang mungkin tidak langsung tampak dalam perilaku.</p>
      <p><b>Pembelajaran laten.</b> Edward Tolman dan C. H. Honzik (1930) menjalankan tiga kelompok tikus di labirin setiap hari: satu kelompok menemukan makanan di kotak tujuan setiap hari, satu tidak pernah, dan satu menemukan makanan hanya mulai hari ke-${M.LAT.rewardDay}. Kesalahan kelompok ketiga turun tajam begitu makanan muncul, langsung menyamai atau mengungguli tikus yang diberi ganjaran sejak awal (gambar; bentuk hasil mereka, dengan nilai ilustrasi). Tanpa ganjaran, tikus-tikus itu sebenarnya telah mempelajari labirin, yaitu <b>peta kognitif</b> (representasi mental tentang tata letak), dan baru menunjukkannya ketika ada alasan untuk itu.</p>
      <p><b>Pembelajaran insight.</b> Wolfgang Köhler mengamati simpanse yang menghadapi makanan di luar jangkauan. Setelah gagal, seekor simpanse bernama Sultan berhenti sejenak, lalu tiba-tiba menyambung dua tongkat, atau menumpuk kotak, dan menjangkaunya: kesadaran mendadak akan suatu solusi, bukan coba-coba yang bertahap.</p>
      <p><b>Ketidakberdayaan yang dipelajari.</b> Martin Seligman dan Steven Maier memberi anjing sengatan yang tidak dapat mereka hindari. Kemudian, ketika ditempatkan di tempat yang memungkinkan mereka kabur dengan melompati penghalang, anjing-anjing itu berbaring dan menerima sengatan. Mereka telah belajar bahwa tidak ada yang mereka lakukan yang berarti. Orang yang berulang kali mengalami peristiwa buruk yang tak terkendali juga dapat menjadi pasif dan putus asa, salah satu model depresi. Kebalikannya adalah rasa kendali: <b>locus of control internal</b>, keyakinan bahwa kamu mengendalikan nasibmu sendiri.</p>
      <p>Pelajaran dari separuh kedua unit ini: apa yang dipelajari organisme mencakup ekspektasi dan pengetahuan, yang dibentuk oleh biologi, orang lain, dan pikiran, bukan hanya stimulus dan respons.</p>`,
    cam: { target: [ST.latent - 0.2, 0.2, 0], az: -5, el: 5, dist: 30 }, lit: 'delayed', look: {}, scene: 'latent',
    fig: "Pembelajaran yang menunggu",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const age = s => M.stairAge(M.U(s, 'stairs'));
const stg = a => P[M.piagetAt(a)];
const wk = s => M.preWeek(M.U(s, 'prenatal'));
const mo = s => M.motorMonth(M.U(s, 'motor'));
const lang = s => M.langMonth(M.U(s, 'language'));
const trial = s => M.TRIALS[M.pavAt(s).k];
const sch = (k, s) => { const t = M.schedT(M.U(s, 'sched')), c = M.SCH[k]; return [["respons sejauh ini", `${Math.floor(c.y(t))}`], ["penguat sejauh ini", `${M.SCH_R[k].filter(x => x <= t).length}`]]; };
const day = s => M.latDay(M.U(s, 'latent'));
export const PLATES = {
  stages: { text: "Perkembangan sebagai tangga: bagian datar yang panjang, lalu lompatan ke cara berpikir baru yang berbeda secara kualitatif. Di sini, empat tahap Piaget.", facts: s => [['age', `${Math.floor(age(s))}`], ['stage', stg(age(s)).name]] },
  ramp: { text: "Perkembangan sebagai bidang miring: perubahan bertahap dan kumulatif, proses yang sejenis pada setiap usia.", facts: () => [['view', 'continuity'], ["ditekankan oleh", "peneliti pembelajaran dan pengalaman"]] },
  child: { text: "Satu anak pada dua jalur. Keduanya sampai di tempat yang sama pada usia 16; bedanya pada cara menuju ke sana.", facts: s => [['age', `${Math.floor(age(s))}`]] },
  cohorts: { text: "Setiap garis abu-abu adalah satu kohort kelahiran, menua satu tahun setiap tahun. Orang yang lahir pada tahun berbeda tumbuh pada zaman yang berbeda.", facts: () => [['cohorts', M.METH.cohorts.join(', ')]] },
  cross: { text: "Studi cross-sectional: orang berbeda dari usia berbeda, diuji sekali. Cepat, tetapi usia bercampur dengan kohort.", facts: () => [["diuji pada", `${M.METH.year}`], ['ages', M.METH.ages.join(', ')], ['weakness', "efek kohort"]] },
  long: { text: "Studi longitudinal: orang yang sama diuji berulang kali seiring mereka menua. Menunjukkan perubahan nyata, tetapi lambat, mahal, dan peserta keluar di tengah jalan.", facts: () => [['born', `${M.METH.born}`], ['tested', M.METH.tests.join(', ')], ['weakness', "atrisi; waktu dan biaya"]] },
  periods: { text: "Minggu setelah pembuahan. Merah: minggu-minggu saat sebagian besar organ utama terbentuk, ketika teratogen paling merusak struktur.", facts: () => PN.map(p => [p.name, `minggu ${p.from}–${p.to}`]) },
  organism: { text: "Organisme yang sedang berkembang, tumbuh dari satu sel.", facts: s => [['week', `${Math.floor(wk(s))}`], ['now', PN[M.preStage(wk(s))].name]] },
  teratogen: { text: "Teratogen melintasi plasenta. Kerusakan bergantung pada dosis dan waktu; saat organ terbentuk, pada minggu-minggu yang diarsir merah, risiko cacat struktural paling besar.", facts: () => [['examples', "alkohol, nikotin, beberapa narkoba, beberapa virus"], ['alcohol', "sindrom alkohol janin"]] },
  windows: { text: "Jendela pencapaian WHO: usia ketika 1% dan 99% anak sehat telah mencapai tiap tonggak.", facts: () => M.MOTOR.map(m => [m.name, `${m.from}–${m.to} bulan`]) },
  passed: { text: "Usia ini, menyapu melintasi jendela-jendela. Merah: bagian setiap jendela yang sudah terlewati.", facts: s => [['age', `${mo(s).toFixed(1)} months`], ["jendela terbuka", `${M.MOTOR.filter(m => m.from <= mo(s)).length} of ${M.MOTOR.length}`]] },
  limbic: { text: "Sistem limbik, termasuk amigdala dan sirkuit ganjaran: emosi dan kepekaan terhadap ganjaran, mendekati tingkat dewasa di awal masa remaja (skematis).", facts: () => [['drives', "emosi, pencarian ganjaran"]] },
  pfc: { text: "Korteks prefrontal: pertimbangan, perencanaan, dan pengendalian impuls, masih berkembang sampai pertengahan usia 20-an seiring koneksinya dipangkas dan diselubungi mielin (skematis).", facts: () => [['supplies', "pertimbangan, pengendalian impuls"], ['mature', 'mid-20s']] },
  gap: { text: "Kesenjangan antara keduanya: selama masa remaja, gas emosional berkembang lebih dulu daripada rem.", facts: () => [["tampak sebagai", "pengambilan risiko, terutama bersama teman sebaya"]] },
  identity: { text: "Identitas gender: rasa gender seseorang sendiri, dibangun dari biologi, pembelajaran sosial, dan skema anak sendiri.", facts: () => [["berbeda dari", "seks (biologis) dan peran gender (budaya)"]] },
  bio: { text: "Biologi: kromosom seks, hormon prenatal yang membentuk otak dan tubuh yang sedang berkembang, serta hormon pubertas.", facts: () => [['includes', M.GENDER[0].text]] },
  social: { text: "Teori pembelajaran sosial: anak belajar gender dengan mengamati dan meniru model serta dengan diberi ganjaran atau hukuman atas perilaku sesuai gender.", facts: () => [['includes', M.GENDER[1].text]] },
  schema: { text: "Teori skema gender: anak membentuk konsep tentang apa yang maskulin dan feminin, lalu mengatur pemikiran dan perilaku mereka di sekitarnya.", facts: () => [['includes', M.GENDER[2].text]] },
  sensorimotor: { text: `Tahap sensorimotor, usia ${ages(P[0])}: mengenal dunia lewat indra dan tindakan. Mainan di bawah selimut masih ada: permanensi objek.`, facts: () => [['hallmark', P[0].mark]] },
  preop: { text: `Tahap praoperasional, usia ${ages(P[1])}: sebuah balok bisa menjadi mobil (pemikiran simbolik, permainan pura-pura), tetapi belum ada operasi logis.`, facts: () => [['hallmarks', P[1].mark]] },
  concrete: { text: `Tahap operasional konkret, usia ${ages(P[2])}: dua gelas, air yang sama. Logika tentang hal-hal nyata dan konkret.`, facts: () => [['hallmarks', P[2].mark]] },
  formal: { text: `Tahap operasional formal, mulai sekitar ${P[3].from}: sebuah hipotesis bercabang menjadi berbagai kemungkinan. Penalaran abstrak dan hipotetis.`, facts: () => [['hallmark', P[3].mark]] },
  climber: { text: "Seorang anak menaiki tahap-tahap. Piaget berpendapat bahwa setiap anak melewatinya dalam urutan yang sama; usianya hanya perkiraan.", facts: s => { const u = M.U(s, 'piaget'), k = Math.min(3, Math.floor(4 * M.smooth(0.04, 0.86, u))); return [['stage', P[k].name], ['ages', ages(P[k])]]; } },
  glasses: { text: "Dua gelas pendek dan lebar serta satu gelas tinggi dan sempit.", facts: () => [["jari-jari, lebar", `${M.CONS.rWide}`], ["jari-jari, tinggi", `${M.CONS.rTall}`]] },
  water: { text: "Volume air yang sama, dituang dari gelas lebar ke gelas sempit: airnya berdiri lebih tinggi, tetapi tidak bertambah banyak.", facts: () => [["rasio tinggi", `${M.CONS_RATIO} : 1`], ['volume', 'unchanged']] },
  level: { text: "Permukaan air yang lebih tinggi: hal yang menjadi pusat perhatian anak praoperasional saat menilai gelas mana yang lebih banyak.", facts: () => [['judgment', "“yang tinggi lebih banyak”"]] },
  beyond: { text: "Apa yang belum bisa dilakukan anak, bahkan dengan bantuan.", facts: () => [['teaches', "belum ada"]] },
  zone: { text: "Zona perkembangan proksimal: apa yang dapat dilakukan anak dengan bimbingan tetapi tidak sendirian. Tempat pengajaran berhasil.", facts: s => [["keterampilan yang bertambah", `${Math.round(100 * M.zpdW(M.U(s, 'zpd')))}% dari pertumbuhan lingkaran`]] },
  scaffold: { text: "Scaffolding: dukungan sementara dari orang yang lebih terampil, ditarik seiring anak dapat melakukan lebih banyak sendiri.", facts: () => [['examples', "petunjuk, pemodelan, memecah tugas menjadi langkah-langkah"]] },
  alone: { text: "Apa yang dapat dilakukan anak sendiri. Ini tumbuh ke luar seiring keterampilan dalam zona itu dipelajari.", facts: () => [['theorist', "Lev Vygotsky"]] },
  fluidline: { text: "Kecerdasan cair: bernalar dengan cepat dan abstrak tentang masalah baru. Menurun bertahap sejak dewasa awal (skematis).", facts: () => [['examples', "teka-teki baru, kecepatan pemrosesan"]] },
  crystline: { text: "Kecerdasan terkristalisasi: pengetahuan yang terkumpul dan keterampilan verbal. Bertahan atau naik hingga dewasa akhir (skematis).", facts: () => [['examples', "kosakata, pengetahuan umum"]] },
  sounds: { text: "Mengoceh: mulai sekitar usia 6 bulan, bunyi spontan; mula-mula belum terikat pada bahasa di rumah, lalu menyempit menjadi fonemnya.", facts: () => [['example', `‘${L[0].ex}’`]] },
  words: { text: "Kata: satu per satu, lalu pasangan telegrafis, lalu kalimat, dengan tata bahasa yang digeneralisasi berlebihan di sepanjang jalan.", facts: s => { const k = M.langAt(lang(s)); return [['age', `${Math.floor(lang(s))} months`], ['stage', k < 0 ? "sebelum mengoceh" : L[k].name]]; } },
  micro: { text: "Mikrosistem: lingkungan tempat anak berada secara langsung.", facts: () => [['examples', M.ECO[0].ex]] },
  meso: { text: "Mesosistem: hubungan di antara mikrosistem.", facts: () => [['examples', M.ECO[1].ex]] },
  exo: { text: "Eksosistem: lingkungan yang memengaruhi anak tanpa anak berada di dalamnya.", facts: () => [['examples', M.ECO[2].ex]] },
  macro: { text: "Makrosistem: budaya tempat semua sistem lain berada.", facts: () => [['examples', M.ECO[3].ex]] },
  links: { text: "Hubungan antarlingkungan dalam mikrosistem: mesosistem.", facts: () => [['example', "pertemuan orang tua dan guru"]] },
  ecochild: { text: "Anak, di pusat: dipengaruhi oleh setiap sistem, dan sebaliknya memengaruhi sistem yang terdekat.", facts: () => [['theorist', "Urie Bronfenbrenner"]] },
  event: { text: "Seorang orang tua kehilangan pekerjaan. Tempat kerja berada dalam eksosistem anak; dampaknya sampai ke anak lewat keluarga.", facts: () => [['from', 'exosystem'], ['through', "mikrosistem: keluarga"]] },
  wire: { text: "Induk kawat Harlow, dengan sebotol susu. Bayi-bayi makan di sini, lalu pergi.", facts: () => [['gave', 'milk'], ['comfort', 'none']] },
  cloth: { text: "Induk kain Harlow, lembut dan hangat tetapi tanpa susu. Bayi-bayi memeluknya, dan berlari kepadanya saat takut: kenyamanan kontak.", facts: () => [['gave', "kenyamanan kontak"], ['milk', 'none']] },
  infant: { text: "Seekor bayi monyet rhesus: bersama induk kain kecuali saat makan.", facts: s => { const p = M.harlowU(M.U(s, 'attach')), t = p.go * (1 - p.back); return [['now', t > 0.5 ? "makan pada induk kawat" : p.fright > 0.3 ? "memeluk induk kain, ketakutan" : "bersama induk kain"]]; } },
  fright: { text: "Mainan mekanis yang menakutkan. Ketakutan, bayi berlari ke induk kain, dan dari basis aman itu kemudian menjelajah.", facts: () => [["berlari ke", "induk kain"]] },
  eight: { text: "Delapan tahap Erikson, dari masa bayi sampai usia tua.", facts: () => [['stages', `${M.ERIKSON.length}`]] },
  crisis: { text: "Tahap yang sedang dijalani orang itu sekarang, dengan krisis psikososialnya.", facts: s => { const e = M.ERIKSON[M.eriksonAt(s).k]; return [['stage', e.name], ['age', e.age], ['question', e.q]]; } },
  walker: { text: "Seseorang berjalan melewati rentang hidup.", facts: s => [['stage', `${M.eriksonAt(s).k + 1} of ${M.ERIKSON.length}`]] },
  tone: { text: "Nada: stimulus netral pada awalnya; setelah dipasangkan dengan makanan, menjadi stimulus terkondisi.", facts: s => { const t = trial(s); return [["percobaan ini", t ? (t.tone ? (t.phase === 'before' ? 'NS' : t.phase === 'during' ? "NS, dipasangkan dengan makanan" : 'CS') : "tanpa nada") : '—']]; } },
  food: { text: "Makanan: stimulus tak terkondisi, yang memicu air liur tanpa pembelajaran apa pun.", facts: s => { const t = trial(s); return [["percobaan ini", t ? (t.food ? 'UCS' : "tanpa makanan") : '—']]; } },
  drool: { text: "Air liur: UCR ketika mengikuti makanan, CR ketika mengikuti nada saja.", facts: s => { const t = trial(s); return [["percobaan ini", t ? (t.drool === 0 ? 'none' : t.food ? 'UCR' : 'CR') : '—']]; } },
  crline: { text: "Kekuatan respons terkondisi (ilustrasi): naik pada akuisisi, turun pada pemadaman, kembali lebih lemah setelah jeda.", facts: s => [['phase', M.acqPhase(M.acqT(M.U(s, 'acq')))]] },
  phases: { text: "Tempat prosedur berubah: pemasangan berhenti, lalu jeda, lalu CS diuji lagi.", facts: () => [['acquisition', `percobaan 0–${M.ACQ.acq}`], ['extinction', `percobaan ${M.ACQ.acq}–${M.ACQ.ext}`], ['recovery', `mulai percobaan ${M.ACQ.rest}`]] },
  posR: { text: "Penguatan positif: menambahkan stimulus yang diinginkan setelah suatu perilaku, dan perilaku itu menjadi lebih mungkin.", facts: () => [['example', M.QUAD[0].ex]] },
  negR: { text: "Penguatan negatif: menghilangkan stimulus yang tidak menyenangkan setelah suatu perilaku, dan perilaku itu menjadi lebih mungkin. Bukan hukuman.", facts: () => [['example', M.QUAD[1].ex]] },
  posP: { text: "Hukuman positif: menambahkan stimulus yang tidak menyenangkan setelah suatu perilaku, dan perilaku itu menjadi kurang mungkin.", facts: () => [['example', M.QUAD[2].ex]] },
  negP: { text: "Hukuman negatif: menghilangkan stimulus yang diinginkan setelah suatu perilaku, dan perilaku itu menjadi kurang mungkin.", facts: () => [['example', M.QUAD[3].ex]] },
  FR: { text: `Rasio tetap: penguat setelah setiap respons ke-${S.FR.n}. Merespons cepat, dengan jeda setelah setiap penguat (ilustrasi).`, facts: s => sch('FR', s) },
  VR: { text: `Rasio variabel: penguat setelah jumlah respons yang tak terduga, di sini rata-rata sekitar ${Math.round(M.VR_MEAN)}. Laju tertinggi dan paling stabil (ilustrasi).`, facts: s => sch('VR', s) },
  FI: { text: `Interval tetap: respons pertama setelah ${S.FI.every} s diperkuat. Respons melambat setelah setiap penguat dan mempercepat menjelang yang berikutnya: kerang (ilustrasi).`, facts: s => sch('FI', s) },
  VI: { text: "Interval variabel: respons pertama setelah waktu yang tak terduga diperkuat. Lambat dan stabil (ilustrasi).", facts: s => sch('VI', s) },
  bobo: { text: "Boneka Bobo: badut tiup, diberi pemberat di bagian bawah sehingga bangkit kembali saat dipukul.", facts: () => [['study', "Bandura, Ross, dan Ross, 1961"]] },
  model: { text: "Model dewasa, bertindak agresif terhadap boneka sementara anak menonton.", facts: () => [["juga diuji", "model yang tidak agresif; tanpa model"]] },
  observer: { text: "Anak: mengamati, mengingat, dan kemudian mereproduksi tindakan model.", facts: () => [['processes', M.BANDURA.join(', ').toLowerCase()]] },
  hit: { text: "Tindakan agresif: dicontohkan oleh orang dewasa, lalu ditiru anak, sering pukulan demi pukulan.", facts: s => [['now', M.banU(M.U(s, 'bandura')).walk > 0.5 ? "anak yang meniru" : "model yang bertindak, anak yang menonton"]] },
  rewarded: { text: "Tikus dengan makanan di kotak tujuan setiap hari: kesalahan turun stabil (nilai ilustrasi).", facts: s => [['day', `${Math.floor(day(s))}`], ['errors', M.latRewarded(day(s)).toFixed(1)]] },
  never: { text: "Tikus yang tidak pernah diberi ganjaran: kesalahan hanya turun sedikit. Perilaku mereka menunjukkan sedikit pembelajaran (nilai ilustrasi).", facts: s => [['day', `${Math.floor(day(s))}`], ['errors', M.latNever(day(s)).toFixed(1)]] },
  delayed: { text: `Tikus yang diberi ganjaran mulai hari ke-${M.LAT.rewardDay}: tidak lebih baik daripada tikus tanpa ganjaran sampai saat itu, lalu seketika sebaik tikus yang diberi ganjaran: pembelajaran laten (nilai ilustrasi).`, facts: s => [['day', `${Math.floor(day(s))}`], ['errors', M.latDelayed(day(s)).toFixed(1)]] },
  reward: { text: `Hari ke-${M.LAT.rewardDay}: makanan diletakkan di kotak tujuan untuk kelompok ketiga.`, facts: () => [['shows', "pembelajaran yang sebenarnya sudah ada"]] },
};
