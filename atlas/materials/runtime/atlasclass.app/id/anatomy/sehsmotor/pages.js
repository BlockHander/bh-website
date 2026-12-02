// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tbl } from '../body.js';
import { tex } from '../engine/tex.js';

const f = M.f;
const hickN = s => Math.round(M.hickN(M.U(s, 'hick')));
const sessions = s => M.SESSIONS * 0.999 * M.smooth(0.04, 0.88, M.U(s, 'stages'));

export const PAGES = [
  {
    kicker: "Bab 13", title: "Pembelajaran gerak", sub: "keterampilan dan kemampuan",
    body: `
      <p class="lede">Belajar gerak adalah perubahan yang relatif permanen dalam kemampuan melakukan suatu keterampilan, yang berasal dari latihan dan pengalaman. Pembahasannya dimulai dengan membedakan keterampilan dari kemampuan yang mendasarinya.</p>
      <ul>
        <li><b>Kemampuan</b> (ability) adalah sifat bawaan yang cukup stabil yang mendasari penampilan: koordinasi, keseimbangan, waktu reaksi, daya ledak, kelentukan, ketangkasan tangan. Kemampuan sebagian besar sudah tetap pada masa remaja.</li>
        <li><b>Keterampilan</b> (skill) dipelajari: gerakan yang dibuat dengan tujuan, dengan efisiensi terbesar serta waktu dan energi paling sedikit. Penampilan terampil itu konsisten, lancar, terkendali, dan mudah menyesuaikan diri.</li>
      </ul>
      <p>Setiap keterampilan bertumpu pada beberapa kemampuan. Pada gambar, tiap keterampilan menyalakan kemampuan yang dibutuhkannya:</p>
      ${tbl(['skill', "kemampuan yang menjadi dasarnya"], M.SKILLS.map(s => [s.name, s.uses.map(k => M.ABILITIES[k].toLowerCase()).join(', ')]))}
      <p>Dua orang dengan latihan yang sama bisa mencapai tingkat yang berbeda, karena kemampuan mereka berbeda; dan orang dengan kemampuan tinggi pun tetap harus mempelajari keterampilannya. Program identifikasi bakat menguji kemampuan atlet muda untuk menebak cabang olahraga mana yang cocok bagi mereka.</p>
      <p>Keterampilan dapat bersifat <b>motorik</b> (gerakan), <b>perseptual</b> (membaca permainan), <b>kognitif</b> (memutuskan taktik), atau, yang paling sering dalam olahraga, <b>perseptual-motorik</b>: ketiganya sekaligus.</p>
`,
    cam: { target: [ST.ability - 1, 4.8, 0], az: -6, el: 8, dist: 54 }, lit: 'skill0', look: {}, scene: 'ability',
    fig: "Kemampuan mendasari keterampilan",
  },
  {
    kicker: "C.2.1 · IB SEHS", title: "Mengklasifikasikan keterampilan", sub: "empat kontinum",
    body: `
      <p class="lede">Keterampilan digolongkan pada kontinum, yaitu garis di antara dua kutub, bukan dalam kotak-kotak, karena sebagian besar keterampilan berada di suatu tempat di antaranya. Letak sebuah keterampilan memberi tahu pelatih cara mengajarkannya.</p>
      ${tbl(['continuum', "dari … ke", "apa yang diukurnya"], M.CONTINUA.map(c => [c.name, `${c.ends[0]}${c.mid ? ` – ${c.mid}` : ''} – ${c.ends[1]}`, c.is]))}
      <ul>
        <li><b>Terbuka–tertutup</b>: keterampilan terbuka dilakukan dalam lingkungan yang berubah dan harus menyesuaikan diri (umpan dalam pertandingan); keterampilan tertutup dalam lingkungan yang stabil, sama setiap kali (lemparan bebas).</li>
        <li><b>Diskret–serial–kontinu</b>: keterampilan diskret punya awal dan akhir yang jelas (tendangan); keterampilan serial adalah rangkaian keterampilan diskret (lompat jangkit, rangkaian senam); keterampilan kontinu tidak punya awal atau akhir yang jelas (berlari, berenang).</li>
        <li><b>Kasar–halus</b>: kelompok otot besar (sprint) atau gerakan kecil yang presisi (lemparan dart).</li>
        <li><b>Diatur dari luar–diatur sendiri</b>: lingkungan yang menentukan waktunya (menerima servis) atau pelakunya sendiri (melakukan servis).</li>
      </ul>
      <p>Gambar ini menempatkan enam keterampilan secara bergantian pada keempat kontinum. Keterampilan terbuka yang diatur dari luar cocok dengan latihan bervariasi dan latihan mengambil keputusan; keterampilan tertutup yang diatur sendiri cocok dengan pengulangan teknik yang tetap.</p>
`,
    cam: { target: [ST.classify, 5.0, 0], az: -6, el: 8, dist: 56 }, lit: 'marker', look: {}, scene: 'classify',
    fig: "Keterampilan pada empat kontinum",
  },
  {
    kicker: "C.2.1 · IB SEHS", title: "Model pemrosesan informasi", sub: "masukan, keputusan, keluaran, umpan balik",
    body: `
      <p class="lede">Model pemrosesan informasi memperlakukan pelaku seperti komputer: informasi masuk, diproses, dan sebuah gerakan keluar. Model ini menjelaskan mengapa keputusan memerlukan waktu dan bagaimana kesalahan muncul.</p>
      ${tbl(['stage', "apa yang terjadi"], M.IPM.map(x => [x.name, x.is]))}
      <p><b>Tampilan</b> (display) adalah segala sesuatu yang dapat ditangkap indra pelaku. <b>Persepsi</b> melibatkan tiga langkah: deteksi, perbandingan dengan pengalaman lalu di memori, dan pengenalan (DCR). <b>Perhatian selektif</b> menyaring apa yang tidak relevan sehingga kapasitas terbatas memori jangka pendek tidak kelebihan beban.</p>
      <p>Dalam <b>pengambilan keputusan</b>, pelaku memilih sebuah respons dan memanggil <b>program geraknya</b>, yaitu kumpulan instruksi gerak yang tersimpan, dari memori jangka panjang. <b>Keluaran</b> mengirim program itu ke otot. <b>Umpan balik</b> lalu mengembalikan informasi tentang gerakan, yang dipakai untuk memperbaiki percobaan berikutnya.</p>
      <p>Model ini adalah penyederhanaan: ia memperlakukan pemrosesan sebagai serangkaian tahap yang terpisah, padahal pelaku ahli mengantisipasi, menumpangtindihkan tahap, dan mengambil sebagian keputusan sebelum rangsangan muncul.</p>
`,
    cam: { target: [ST.ipm, 5.6, 0], az: -6, el: 8, dist: 62 }, lit: 'decision', look: {}, scene: 'ipm',
    fig: "Pemrosesan informasi",
  },
  {
    kicker: "C.2.1 · IB SEHS", title: "Waktu reaksi dan hukum Hick", sub: "waktu reaksi sederhana dan pilihan",
    body: `
      <p class="lede">Waktu reaksi adalah waktu dari mulainya rangsangan sampai mulainya respons. Ia adalah tahap pengambilan keputusan yang dapat diukur.</p>
      <ul>
        <li><b>Waktu reaksi sederhana</b>: satu rangsangan, satu respons (pelari cepat dan tembakan pistol).</li>
        <li><b>Waktu reaksi pilihan</b>: beberapa kemungkinan rangsangan, masing-masing dengan responsnya sendiri (kiper menghadapi penalti).</li>
        <li><b>Waktu respons</b> = waktu reaksi + waktu gerak. Dengan waktu reaksi ${f(M.rt(1), 2)} s dan waktu gerak ${M.MOVE} s, waktu responsnya ${f(M.rt(1) + M.MOVE, 2)} s.</li>
      </ul>
      <p><b>Hukum Hick</b>: waktu reaksi pilihan naik seiring logaritma jumlah pilihan <i>N</i>, karena setiap penggandaan menambah satu "bit" informasi untuk diproses:</p>
      <div class="eq">${tex(String.raw`\text{RT} = a + b \log_2 N \qquad (a = ${M.HICK.a}\ \text{s},\ b = ${M.HICK.b}\ \text{s per bit, hypothetical})`)}</div>
      ${tbl(["pilihan N", "log₂N (bit)", "waktu reaksi (s)"], M.NS.map(n => [n, Math.log2(n), f(M.rt(n), 2)]))}
      <p>Diplot terhadap <i>N</i>, kurvanya melandai; terhadap log₂<i>N</i>, kurvanya berupa garis lurus. Pemain dengan banyak pilihan menyamarkan pilihan mana yang akan datang, sehingga reaksi lawan lebih lambat. Uji lapangan sederhana adalah <b>jatuhan penggaris</b>: penggaris yang jatuh ${f(100 * M.RULER.d)} cm sebelum ditangkap memakan waktu √(2 × ${M.RULER.d} / ${M.RULER.g}) = ${f(M.RULER_T, 3)} s.</p>
      <p>Rangsangan kedua yang datang sangat cepat setelah yang pertama (pengalihan, tipuan) baru diproses setelah yang pertama selesai: <b>periode refrakter psikologis</b>, dasar dari tipuan yang berhasil.</p>
`,
    cam: { target: [ST.hick, 4.0, 0], az: -6, el: 8, dist: 58 }, lit: 'hick', look: {}, scene: 'hick',
    fig: "Hukum Hick",
  },
  {
    kicker: "C.2.1 · IB SEHS", title: "Memori", sub: "penyimpanan sensorik, memori jangka pendek dan jangka panjang",
    body: `
      <p class="lede">Memori adalah tempat tampilan ditafsirkan dan tempat program gerak disimpan. Model multi-penyimpanan membaginya menjadi tiga penyimpanan, yang dihubungkan oleh perhatian dan pengulangan.</p>
      ${tbl(['store', 'capacity', 'duration'], M.STORES.map(x => [x.name, x.holds, x.lasts]))}
      <ul>
        <li><b>Penyimpanan sensorik</b> menahan sejenak segala yang ditangkap indra; sebagian besar memudar hampir seketika.</li>
        <li><b>Perhatian selektif</b> meneruskan beberapa butir yang relevan ke <b>memori jangka pendek</b>, "memori kerja" tempat keputusan dibuat. Memori ini menampung sekitar ${M.STM_ITEMS} ± 2 butir selama sekitar 20–30 detik; <b>pengelompokan</b> (menggabungkan beberapa butir sebagai satu, seperti pola permainan) memperluas kapasitas itu.</li>
        <li><b>Pengulangan</b> (latihan) memindahkan informasi ke <b>memori jangka panjang</b>, yang menyimpan program gerak yang telah dipelajari dan pengalaman lampau. Keterampilan yang dikuasai dengan baik sulit dilupakan: kamu bisa naik sepeda setelah bertahun-tahun.</li>
      </ul>
      <p>Pada gambar, sebagian besar butir memudar di penyimpanan sensorik; sedikit yang melewati filter perhatian, sebagian diulang lalu hilang, dan beberapa mencapai memori jangka panjang, yang darinya diambil kembali (biru) saat dibutuhkan. Pelatih membantu penyimpanan dengan menjaga instruksi tetap singkat, mengaitkan keterampilan baru dengan yang sudah dikenal, membuat latihan bermakna, dan menghargai keberhasilan.</p>
`,
    cam: { target: [ST.memory, 5.0, 0], az: -6, el: 8, dist: 58 }, lit: 'stm', look: {}, scene: 'memory',
    fig: "Tiga penyimpan memori",
  },
  {
    kicker: "C.2.1 · IB SEHS", title: "Tahap-tahap belajar", sub: "kognitif, asosiatif, otonom",
    body: `
      <p class="lede">Fitts dan Posner menguraikan tiga tahap yang dilalui pembelajar. Tahap-tahap itu adalah fase pada sebuah kontinum, bukan langkah dengan batas yang jelas.</p>
      ${tbl(['stage', "seperti apa tampaknya"], M.STAGES.map(x => [x.name, x.is]))}
      <p>Gambar ini mengikuti seorang pemain dart hipotetis: seiring latihan berlanjut, sebaran dartnya menyusut (ilustrasi ${M.STAGES.map(x => `${f(x.sd, 1)} cm`).join(', then ')}) dan penampilannya naik sepanjang kurva belajar yang curam di awal lalu melandai.</p>
      <ul>
        <li><b>Kognitif</b>: pembelajar berusaha memahami tugasnya. Pelatih memakai peragaan, instruksi sederhana, dan banyak umpan balik ekstrinsik yang positif.</li>
        <li><b>Asosiatif</b>: program gerak sedang terbentuk. Pembelajar berlatih, mulai merasakan kesalahan (umpan balik intrinsik) dan memperbaikinya. Banyak yang tidak pernah meninggalkan tahap ini.</li>
        <li><b>Otonom</b>: keterampilan menjadi otomatis. Perhatian bebas untuk taktik dan lingkungan; penampilan bertahan di bawah tekanan. Umpan balik menjadi pengetahuan tentang performa, berupa detail halus.</li>
      </ul>
      <p>Pelaku otonom yang mengubah teknik bisa kembali ke tahap yang lebih awal selagi pola baru dipelajari.</p>
`,
    cam: { target: [ST.stages - 1, 4.4, 0], az: -6, el: 8, dist: 54 }, lit: 'darts', look: {}, scene: 'stages',
    fig: "Tahap-tahap belajar",
  },
  {
    kicker: "C.2.1 · IB SEHS", title: "Jenis-jenis latihan", sub: "massal dan terdistribusi, tetap dan bervariasi, keseluruhan dan bagian",
    body: `
      <p class="lede">Cara latihan diatur mengubah seberapa baik keterampilan dipelajari. Jenis yang tepat bergantung pada keterampilan, pembelajar, dan tahap belajar.</p>
      ${tbl(['practice', "apa itu", "paling cocok untuk"], M.PRACTICE.map(p => [p.name, p.is, p.when]))}
      <p>Gambar ini memaparkan tiga rencana untuk satu sesi. Massal: ${M.MASSED.work} menit tanpa henti. Terdistribusi: ${M.DIST.blocks} blok masing-masing ${M.DIST.work} menit dengan istirahat ${M.DIST.rest} menit (kerja:istirahat ${f(M.WORK_REST)}:1), ${M.DIST.blocks * M.DIST.work} menit latihan yang sama tersebar dalam ${M.total(M.DIST)} menit. Istirahat memberi waktu pemulihan dan latihan mental, dan kelelahan lebih rendah, sehingga latihan terdistribusi biasanya cocok untuk pemula dan keterampilan yang melelahkan.</p>
      <p><b>Keseluruhan–bagian–keseluruhan</b>: pembelajar mencoba keterampilan secara utuh, melatih bagian yang lemah sendiri (di sini lemparan bola pada servis tenis), lalu memasukkannya kembali ke keseluruhan. Latihan <b>bagian progresif</b> (rantai) menambahkan bagian satu per satu.</p>
      <p><b>Latihan bervariasi</b> membangun <b>skema</b>: aturan umum yang memungkinkan pelaku menyesuaikan gerakan pada situasi baru, penting untuk keterampilan terbuka. Latihan mental (pencitraan) menambah latihan fisik, terutama bagi pelaku yang berpengalaman.</p>
`,
    cam: { target: [ST.practice, 5.0, 0], az: -6, el: 8, dist: 54 }, lit: 'distributed', look: {}, scene: 'practice',
    fig: "Tiga rencana latihan",
  },
  {
    kicker: "C.2.1 · IB SEHS", title: "Transfer", sub: "bagaimana mempelajari satu keterampilan memengaruhi yang lain",
    body: `
      <p class="lede">Transfer adalah pengaruh yang dimiliki mempelajari atau melakukan satu keterampilan terhadap keterampilan lain. Pelatih memakainya untuk mempercepat belajar dan menghindari kebiasaan yang menghalangi.</p>
      ${tbl(['transfer', 'example'], M.TRANSFER.map(t => [t.name, t.is]))}
      <p>Kurva ilustrasi menunjukkan belajar keterampilan baru B: dengan transfer positif, pembelajar mulai lebih tinggi dan membaik lebih cepat; dengan transfer negatif, kebiasaan lama pada mulanya menarik penampilan turun, meskipun dapat diatasi dengan latihan.</p>
      <p>Jenis lainnya:</p>
      <ul>
        <li><b>Bilateral</b>: dari satu anggota gerak ke yang lain (belajar menggiring bola dengan tangan yang lebih lemah lebih cepat setelah menguasai tangan yang lebih kuat).</li>
        <li><b>Proaktif</b> (keterampilan sebelumnya memengaruhi yang kemudian) dan <b>retroaktif</b> (keterampilan baru memengaruhi yang dipelajari sebelumnya).</li>
        <li><b>Tahap ke tahap</b>: dari latihan ke pertandingan penuh; latihan sebaiknya semirip pertandingan mungkin.</li>
      </ul>
      <p>Transfer positif paling mungkin terjadi ketika keterampilan memiliki unsur yang sama (gerakan, isyarat, dan keputusan yang mirip) dan ketika pelatih menunjukkan kemiripan itu. Transfer negatif paling mungkin terjadi ketika rangsangannya mirip tetapi responsnya berbeda.</p>
`,
    cam: { target: [ST.transfer, 4.4, 0], az: -6, el: 8, dist: 50 }, lit: 'tpos', look: {}, scene: 'transfer',
    fig: "Transfer ke keterampilan baru",
  },
  {
    kicker: "C.2.1 · IB SEHS", title: "Umpan balik", sub: "intrinsik dan ekstrinsik; pengetahuan tentang hasil dan tentang performa",
    body: `
      <p class="lede">Umpan balik adalah informasi tentang suatu gerakan yang dipakai pelaku untuk mengubah gerakan berikutnya. Umpan balik yang mengubah latihan menjadi belajar.</p>
      ${tbl(['type', "apa itu"], M.FEEDBACK.map(x => [x.name, x.is]))}
      <p>Pada gambar, seorang pegolf melakukan putt dari ${M.PUTT.dist} m dan bola berhenti ${f(100 * M.PUTT.short)} cm sebelum lubang. "Kurang ${f(100 * M.PUTT.short)} cm" adalah <b>pengetahuan tentang hasil</b> (KR): ia menyatakan apa yang terjadi tetapi tidak mengapa. "Muka tongkat terbuka ${M.PUTT.face}° saat kontak" adalah <b>pengetahuan tentang performa</b> (KP): ia menyatakan apa yang harus diubah dalam gerakan.</p>
      <ul>
        <li>Pemula (tahap kognitif) membutuhkan umpan balik ekstrinsik yang sederhana dan positif serta KR; terlalu banyak informasi sekaligus membuat mereka kewalahan.</li>
        <li>Ahli memakai umpan balik intrinsik (kinestesis: mereka <i>merasakan</i> kesalahannya) dan KP yang rinci, sering dari video.</li>
        <li>Umpan balik yang diberikan setelah setiap percobaan dapat menimbulkan ketergantungan; menguranginya secara bertahap (umpan balik yang dipudarkan) membantu pembelajar mengandalkan indranya sendiri.</li>
      </ul>
      <p>Umpan balik yang baik itu akurat, spesifik, diberikan segera setelah gerakan, dan dibatasi pada satu atau dua hal.</p>
`,
    cam: { target: [ST.feedback, 3.0, 0], az: -8, el: 12, dist: 48 }, lit: 'kp', look: {}, scene: 'feedback',
    fig: "Umpan balik pada sebuah putt",
  },
  {
    kicker: "C.2.1 · IB SEHS", title: "Kurva belajar", sub: "bentuk peningkatan, dan plato",
    body: `
      <p class="lede">Kurva belajar memplot penampilan terhadap latihan. Bentuknya mengatakan sesuatu tentang keterampilan, pembelajar, dan latihannya.</p>
      ${tbl(['curve', "yang ditunjukkan"], M.CURVES.map(c => [c.name, c.is]))}
      <p>Gambar ini menyalakan tiap bentuk secara bergantian (ilustrasi). Kurva pembelajar yang sebenarnya bergelombang; kurva ini sudah dihaluskan.</p>
      <p><b>Plateau</b> (dataran) adalah periode tanpa peningkatan. Penyebabnya antara lain kelelahan, kebosanan, kurang motivasi, mencapai batas suatu kemampuan, pelatihan yang buruk, atau perubahan teknik yang sedang dimantapkan. Pelatih mengatasi plateau dengan memvariasikan latihan, menetapkan tujuan baru, beristirahat, dan memberi umpan balik yang segar.</p>
      <p>Penampilan tidak sama dengan belajar. Kurva menunjukkan penampilan pada hari itu, yang bisa turun karena kelelahan atau kecemasan meskipun belajar terus berlangsung; belajar dinilai dari <b>retensi</b> (setelah jeda) dan <b>transfer</b> ke situasi baru.</p>
`,
    cam: { target: [ST.curves, 4.2, 0], az: -6, el: 8, dist: 48 }, lit: 'neg', look: {}, scene: 'curves',
    fig: "Kurva belajar",
  },
  {
    kicker: "C.2.2 · IB SEHS", title: "Perhatian selektif", sub: "menyaring tampilan",
    body: `
      <p class="lede">Tampilan memuat jauh lebih banyak daripada yang bisa diproses pelaku. Perhatian selektif memilih isyarat yang relevan dan mengabaikan sisanya, sehingga kapasitas terbatas memori jangka pendek dipakai untuk hal yang penting.</p>
      <p>Pada gambar, seorang pemain tenis yang menerima servis meloloskan ${M.CUES.filter(c => c.on).map(c => c.name).join(', ')} (merah), dan menyaring ${M.CUES.filter(c => !c.on).map(c => c.name).join(', ')}.</p>
      <ul>
        <li>Perhatian selektif yang baik mempercepat waktu reaksi, karena lebih sedikit rangsangan yang bersaing untuk diproses, dan mengurangi peluang terganggu.</li>
        <li>Ahli tahu isyarat <i>mana</i> yang meramalkan apa yang akan terjadi (lemparan bola penyervis, pinggul penendang penalti), sehingga mereka memperhatikan isyarat yang lebih sedikit dan lebih awal serta dapat mengantisipasi.</li>
        <li>Perhatian ditingkatkan oleh latihan, dengan membuat isyarat menonjol (bola yang terang), oleh pelatih yang menyebutkan isyarat yang perlu dilihat, dan dengan tetap berada pada tingkat gairah (arousal) yang tepat: terlalu tinggi, dan perhatian menyempit sampai isyarat yang relevan terlewat.</li>
      </ul>
`,
    cam: { target: [ST.selective, 5.6, 0], az: -6, el: 8, dist: 56 }, lit: 'filter', look: {}, scene: 'selective',
    fig: "Perhatian selektif",
  },
  {
    kicker: "C.2.2 · IB SEHS", title: "Gaya perhatian: Nideffer", sub: "luas atau sempit, internal atau eksternal",
    body: `
      <p class="lede">Nideffer menguraikan perhatian dalam dua dimensi: <b>lebarnya</b> (luas, menangkap banyak isyarat; sempit, satu atau dua) dan <b>arahnya</b> (eksternal, pada lingkungan; internal, pada pikiran dan perasaan sendiri). Bersama-sama keduanya menghasilkan empat gaya.</p>
      ${tbl(['style', 'example'], M.NIDEFFER.map(n => [n.name, n.ex]))}
      <p>Tidak ada gaya yang terbaik: pelaku harus <b>berpindah</b> di antaranya sesuai tuntutan situasi. Seorang pegolf memakai gaya luas eksternal untuk membaca angin dan green, luas internal untuk merencanakan pukulan, sempit internal untuk berlatih dan menenangkan diri, dan sempit eksternal untuk memukul bola. Sorotan lampu pada gambar bergerak mengelilingi keempatnya dalam urutan seperti itu.</p>
      <p>Kesalahan datang dari berada di gaya yang salah atau terjebak dalam satu gaya. Pada gairah yang tinggi, perhatian cenderung menyempit dan mengarah ke dalam, sehingga pemain di bawah tekanan bisa melewatkan rekan setim yang bebas. Latihannya mencakup latihan berpindah perhatian, rutinitas yang memicu tiap gaya, dan keterampilan relaksasi serta pencitraan dari bab psikologi.</p>
`,
    cam: { target: [ST.nideffer, 5.4, 0], az: -6, el: 8, dist: 50 }, lit: 'spot', look: {}, scene: 'nideffer',
    fig: "Gaya perhatian menurut Nideffer",
  },
];

const store = x => ({ text: `${x.name}: menampung ${x.holds}; bertahan ${x.lasts}.`, facts: () => [['capacity', x.holds], ['duration', x.lasts]] });
export const PLATES = {
  abilities: { text: "Kemampuan: sifat bawaan yang stabil, dasar bagi keterampilan.", facts: () => [['examples', `${M.ABILITIES.length} shown`]] },
  ...Object.fromEntries(M.SKILLS.map((sk, i) => [`skill${i}`, { text: `${sk.name}: sebuah keterampilan yang dipelajari.`, facts: () => [["memanfaatkan", sk.uses.map(k => M.ABILITIES[k].toLowerCase()).join(', ')]] }])),
  rails: { text: "Empat kontinum: lingkungan, kesinambungan, otot, pengaturan waktu.", facts: () => M.CONTINUA.map(c => [c.name.toLowerCase(), `${c.ends[0]} to ${c.ends[1]}`]) },
  marker: { text: "Posisi keterampilan pada tiap kontinum.", facts: s => { const sk = M.CSKILLS[M.cycle(s, 'classify', M.CSKILLS.length).k]; return M.CONTINUA.map((c, i) => [c.name.toLowerCase(), sk.at[i] < 0.5 ? c.ends[0] : c.ends[1]]); } },
  ...Object.fromEntries(M.IPM.slice(0, 5).map(x => [x.key, { text: `${x.name}: ${x.is}.`, facts: () => [['stage', x.name]] }])),
  memorybox: { text: "Memori: memori jangka panjang ditelusuri saat persepsi dan pengambilan keputusan.", facts: () => [['holds', "program motorik, pengalaman masa lalu"]] },
  flow: { text: "Informasi bergerak melalui tahap-tahap.", facts: () => [['order', "masukan → persepsi → keputusan → keluaran → umpan balik"]] },
  lamps: { text: "Uji reaksi pilihan: satu dari N lampu menyala.", facts: s => [["pilihan saat ini", hickN(s)]] },
  hick: { text: "Hukum Hick: RT = a + b log₂N.", facts: s => [['N', hickN(s)], ["waktu reaksi", `${f(M.rt(hickN(s)), 2)} s`]] },
  bits: { text: "Waktu reaksi terhadap bit informasi: garis lurus.", facts: () => [['slope', `${M.HICK.b} s per bit`], ['intercept', `${M.HICK.a} s`]] },
  sensory: store(M.STORES[0]), stm: store(M.STORES[1]), ltm: store(M.STORES[2]),
  attention: { text: "Perhatian selektif: filter antara penyimpanan sensorik dan memori jangka pendek.", facts: () => [['passes', "sedikit butir yang relevan"]] },
  rehearsal: { text: "Pengulangan (latihan) menyimpan informasi ke memori jangka panjang; pengambilan kembali memanggilnya.", facts: () => [["dibantu oleh", "pengulangan, makna, pengelompokan"]] },
  dartboard: { text: "Papan dart.", facts: () => [["dart yang ditampilkan", M.DARTS]] },
  darts: { text: "Dua belas dart terakhir: sebarannya menyusut seiring latihan (ilustrasi).", facts: s => [['stage', M.STAGES[M.stageOf(sessions(s))].name]] },
  stage: { text: "Kurva belajar, dengan ketiga tahap diarsir.", facts: s => [['sessions', f(sessions(s))], ['performance', `${f(100 * M.perfAt(sessions(s)))}% dari maksimum`]] },
  massed: { text: "Latihan terpusat: tanpa istirahat.", facts: () => [['plan', `${M.MASSED.work} min`]] },
  distributed: { text: "Latihan terdistribusi: kerja yang diselingi istirahat.", facts: () => [['plan', `${M.DIST.blocks} × ${M.DIST.work} menit, istirahat ${M.DIST.rest} menit`], ['work:rest', `${f(M.WORK_REST)}:1`]] },
  wholepart: { text: "Keseluruhan–bagian–keseluruhan: bagian yang lemah dilatih sendiri, lalu dikembalikan.", facts: () => [['example', "lambungan bola pada servis tenis"]] },
  now: { text: "Waktu dalam sesi.", facts: () => [['session', `${M.total(M.DIST)} min`]] },
  ...Object.fromEntries(M.TRANSFER.map(t => [`t${t.key}`, { text: `Transfer ${t.name}: ${t.is}.`, facts: () => [["efek di awal", t.shift > 0 ? 'higher' : t.shift < 0 ? 'lower' : 'none']] }])),
  green: { text: "Green.", facts: () => [['putt', `${M.PUTT.dist} m`]] },
  putter: { text: "Putter: sudut mukanya saat kontak menentukan arah.", facts: () => [['face', `terbuka ${M.PUTT.face}°`]] },
  golfball: { text: "Bola berhenti sebelum sampai.", facts: () => [["kurang sebesar", `${f(100 * M.PUTT.short)} cm`]] },
  kr: { text: "Pengetahuan tentang hasil: luarannya.", facts: () => [['here', `kurang ${f(100 * M.PUTT.short)} cm`]] },
  kp: { text: "Pengetahuan tentang performa: gerakan yang menyebabkannya.", facts: () => [['here', `muka tongkat terbuka ${M.PUTT.face}°`]] },
  ...Object.fromEntries(M.CURVES.map(c => [c.key, { text: `Kurva belajar ${c.name}: ${c.is}.`, facts: () => [["setengah jalan latihan", `${f(100 * c.fn(0.5))}% dari tingkat akhir`]] }])),
  learner: { text: "Pembelajar yang bergerak di sepanjang kurva.", facts: s => [['curve', M.CURVES[M.cycle(s, 'curves', M.CURVES.length).k].name]] },
  filter: { text: "Perhatian selektif: isyarat yang relevan lolos, sisanya disaring.", facts: () => [['relevant', `${M.CUES.filter(c => c.on).length} cues`], ['ignored', `${M.CUES.filter(c => !c.on).length} cues`]] },
  cues: { text: "Tampilan: setiap isyarat yang bisa diperhatikan penerima.", facts: () => [['cues', M.CUES.length]] },
  ...Object.fromEntries(M.NIDEFFER.map(n => [n.key, { text: `${n.name}: ${n.ex}.`, facts: () => [['width', n.width], ['direction', n.dir]] }])),
  spot: { text: "Fokus perhatian, berpindah antargaya.", facts: s => [['now', M.NIDEFFER[M.cycle(s, 'nideffer', 4).k].name]] },
};
