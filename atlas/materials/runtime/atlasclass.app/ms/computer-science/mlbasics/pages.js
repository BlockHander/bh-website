// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { esc } from '../cs.js';

const code = lines => `<pre class="code">${lines.map(esc).join('\n')}</pre>`;
const f1 = v => v.toFixed(1), f2 = v => v.toFixed(2), f3 = v => v.toFixed(3), pc = v => `${Math.round(v * 100)}%`, n0 = v => Math.round(v).toLocaleString('en-US');
const K = M.KNN, R = M.REG, F = M.FIT, C = M.CLU, RL = M.RL, H = M.HW, Bi = M.BIAS, Co = M.COST;
const pt = p => `(${f1(p[0])}, ${f1(p[1])})`;

export const PAGES = [
  {
    kicker: "Bab 11 · IB Sains Komputer", title: "Pembelajaran mesin", sub: "atur cara yang belajar daripada contoh",
    body: `
      <p class="lede">Model pembelajaran mesin tidak diberitahu peraturannya. Ia ditunjukkan contoh, dan ia mencari peraturan yang cukup sesuai dengan contoh itu untuk digunakan pada contoh yang tidak pernah dilihatnya.</p>
      <p>Rajah mengukur ${M.ALL.length} buah hipotetik: lebar dan tinggi dalam sentimeter, epal berwarna merah, pear berwarna biru. Satu garis bermula sebagai tekaan dan berputar sehingga ia memisahkan kedua-dua jenis. Garis itulah model; buah baharu dikelaskan mengikut sebelah mana ia jatuh.</p>
      <p>Bab ini untuk IB Computer Science A4.1, asas pembelajaran mesin (jenis pembelajaran, cara model dilatih dan diuji, dan perkakasan yang diperlukannya), dan A4.4, etika pembelajaran mesin. Bab HL yang menyusul membongkar algoritmanya.</p>`,
    cam: { target: [ST.title, 0.2, 0], az: -8, el: 6, dist: 28 }, lit: 'tbound', look: {}, scene: 'title',
    fig: "Satu sempadan yang dipelajari daripada contoh",
  },
  {
    kicker: "A4.1 · IB Sains Komputer", title: "Peraturan, atau contoh?", sub: "apa itu pembelajaran mesin",
    body: `
      <p class="lede"><b>Pembelajaran mesin</b> (ML) ialah cabang kecerdasan buatan yang atur caranya bertambah baik pada sesuatu tugas melalui pengalaman: ia membina <b>model</b> daripada data dan bukan mengikut peraturan yang ditulis oleh pengatur cara.</p>
      <p>Baris atas rajah ialah atur cara tradisional. Seseorang menulis peraturan, seperti “tinggi &gt; ${M.RULE.h} cm → pear”, dan atur cara menggunakannya pada data untuk menghasilkan jawapan. Baris bawah membalikkan aliran: data <i>dan</i> jawapannya masuk ke dalam algoritma pembelajaran, dan yang keluar ialah peraturan itu, iaitu model.</p>
      <p>ML sesuai untuk masalah yang peraturannya terlalu rumit atau terlalu kerap berubah untuk ditulis dengan tangan: mengecam wajah atau pertuturan, menapis spam, mengesyorkan video, mengesan penipuan, menterjemah teks. Ia kurang sesuai apabila peraturannya sudah diketahui dan mesti tepat (mengira cukai), apabila data terhad, atau apabila setiap keputusan mesti dijelaskan sepenuhnya.</p>
      <p>Model mempelajari <b>corak</b>, bukan kefahaman. Ia hanya sebaik data yang dipelajarinya, dan ia boleh tersilap dengan penuh yakin pada kes yang tidak serupa dengan contohnya.</p>`,
    cam: { target: [ST.rules, 0.0, 0], az: -8, el: 6, dist: 33 }, lit: 'learning', look: {}, scene: 'rules',
    fig: "Dua cara untuk mendapatkan peraturan",
  },
  {
    kicker: "A4.1 · IB Sains Komputer", title: "Ciri dan label", sub: "menukarkan benda kepada nombor",
    body: `
      <p class="lede">Setiap contoh diperihalkan oleh <b>ciri</b> (juga dipanggil atribut atau input): sifat boleh ukur yang boleh digunakan oleh model. Di sini ada dua, lebar dan tinggi, jadi setiap buah ialah satu titik dalam <b>ruang ciri</b> dua dimensi.</p>
      <p><b>Label</b> (sasaran, output) ialah jawapan yang hendak dipelajari: epal atau pear. Set data yang contohnya mempunyai label ialah data <b>berlabel</b>.</p>
      <p>Rajah mengambil ${M.SHOW.length} baris jadual dan memplotkan setiap satu sebagai titik, diwarnakan mengikut labelnya. Coraknya sudah kelihatan: epal lebih lebar dan lebih pendek, pear lebih sempit dan lebih tinggi.</p>
      <p>Memilih ciri sama penting dengan memilih algoritma. Warna akan membantu membezakan epal daripada pear; hari buah itu dipetik tidak. Sistem sebenar mempunyai lebih banyak lagi: imej 100 × 100 piksel berwarna mempunyai 100 × 100 × 3 = ${n0(100 * 100 * 3)} ciri, satu bagi setiap nilai warna.</p>`,
    cam: { target: [ST.features - 0.7, 0.3, 0], az: -8, el: 6, dist: 34 }, lit: 'fpoints', look: {}, scene: 'features',
    fig: "Baris menjadi titik",
  },
  {
    kicker: "A4.1 · IB Sains Komputer", title: "Latihan dan ujian", sub: "jangan sekali-kali menilai model berdasarkan latihannya sendiri",
    body: `
      <p class="lede">Data dipisahkan. <b>Set latihan</b> digunakan untuk membina model; <b>set ujian</b> diasingkan dan digunakan hanya sekali, pada akhir, untuk mengukur sejauh mana model berprestasi pada data yang tidak pernah dilihatnya.</p>
      <p>Rajah menyimpan ${M.SPLIT.train} buah untuk latihan dan mengasingkan ${M.SPLIT.test} (${pc(M.SPLIT.share)}) untuk ujian; pembahagian 70–80% latihan adalah lazim. Model itu, garis di tengah antara purata epal dan purata pear, dibina daripada set latihan sahaja.</p>
      <p>Pada set latihan ia betul ${M.TRAIN_OK} kali daripada ${M.TRAIN.length}. Pada set ujian ia betul ${M.TEST_OK} daripada ${M.TEST.length}, iaitu ${pc(M.TEST_OK / M.TEST.length)}: ${pt(M.TEST[M.TEST_WRONG[0]])} ${M.LABEL[M.TEST[M.TEST_WRONG[0]][2]]} berada di sebelah yang salah. Skor ujian ialah skor yang jujur, anggaran prestasinya semasa digunakan.</p>
      <p>Menguji pada data latihan memuji model secara palsu: mungkin ia telah menghafal contoh itu. Banyak projek juga menyimpan <b>set pengesahan</b> ketiga, yang digunakan untuk melaras tetapan (seperti <i>k</i> pada halaman seterusnya) tanpa menyentuh set ujian.</p>`,
    cam: { target: [ST.split + 0.8, 0.3, 0], az: -8, el: 6, dist: 30 }, lit: 'stest', look: {}, scene: 'split',
    fig: "Satu set ujian yang diketepikan",
  },
  {
    kicker: "A4.1 · IB Sains Komputer", title: "Pembelajaran terselia: pengelasan", sub: "k jiran terdekat",
    body: `
      <p class="lede">Dalam <b>pembelajaran diselia</b>, model belajar daripada contoh berlabel. Apabila label ialah kategori (epal atau pear, spam atau bukan) tugasnya ialah <b>pengelasan</b>.</p>
      <p>Satu pengelas yang mudah ialah <b>k jiran terdekat</b> (k-NN). Untuk mengelaskan contoh baharu, cari <i>k</i> contoh latihan yang paling dekat dengannya dalam ruang ciri dan jalankan undian. Buah baharu dalam rajah ialah ${K.q[0]} × ${K.q[1]} cm. Jaraknya ke jiran terdekatnya, mengikut Pythagoras (√(Δlebar² + Δtinggi²)):</p>
      <table class="data"><tr><th>jiran</th><th>saiz</th><th>label</th><th>jarak</th></tr>${K.d.slice(0, 5).map((n, j) => `<tr><td>${j + 1}</td><td>${pt(M.TRAIN[n.i])}</td><td>${M.LABEL[n.c]}</td><td>${f2(n.d)}</td></tr>`).join('')}</table>
      <p>Dengan <i>k</i> = ${K.k} undiannya ialah ${K.vote.v[0]} epal berbanding ${K.vote.v[1]} pear: <b>${M.LABEL[K.vote.win]}</b>. Jawapannya bergantung pada <i>k</i>: dengan <i>k</i> = 1 ia ${M.LABEL[K.v1.win]}, dengan <i>k</i> = 5 ${M.LABEL[K.v5.win]} (${K.v5.v[0]} berbanding ${K.v5.v[1]}). <i>k</i> ganjil mengelakkan seri antara dua kelas; memilihnya dengan baik adalah sebahagian daripada membina model.</p>
      <p>k-NN tidak melakukan kerja semasa latihan, ia hanya menyimpan data, dan semua kerjanya berlaku apabila diminta: setiap ramalan mengukur jarak ke setiap contoh latihan.</p>`,
    cam: { target: [ST.knn, 0.3, 0], az: -8, el: 6, dist: 28 }, lit: 'kneigh', look: {}, scene: 'knn',
    fig: "Tiga jiran mengundi",
  },
  {
    kicker: "A4.1 · IB Sains Komputer", title: "Pembelajaran diselia: meramal satu nombor", sub: "regresi linear",
    body: `
      <p class="lede">Apabila label ialah nombor (harga, suhu, skor) tugasnya ialah <b>regresi</b>. Model yang paling mudah ialah garis lurus, <i>ŷ</i> = <i>a</i> + <i>bx</i>.</p>
      <p>Rajah ini mempunyai ${R.x.length} pelajar hipotetik: jam belajar dan skor ujian. Garis bermula mendatar dan berputar kepada kecerunan yang menjadikan jumlah ralat kuasa dua, hasil tambah kuasa dua jurang menegak (reja) antara setiap titik dengan garis, sekecil mungkin. Itulah <b>kuasa dua terkecil</b>:</p>
      <p><i>b</i> = Σ(<i>x</i> − <i>x̄</i>)(<i>y</i> − <i>ȳ</i>) ÷ Σ(<i>x</i> − <i>x̄</i>)² = ${f3(R.b)}, dan <i>a</i> = <i>ȳ</i> − <i>b</i><i>x̄</i> = ${f2(R.my)} − ${f3(R.b)} × ${f3(R.mx)} = ${f2(R.a)}.</p>
      <p>Jadi skor ≈ ${f1(R.a)} + ${f2(R.b)} × jam: setiap jam tambahan disertai kira-kira ${f1(R.b)} markah lebih. Ralat kuasa dua jatuh daripada ${f1(M.sseOf(0))} bagi garis mendatar kepada ${f1(R.sse)}. Bagi pelajar yang belajar ${R.at} jam, model meramalkan ${f1(R.pred)}.</p>
      <p>Korelasinya ialah <i>r</i> = ${f3(R.r)}, jadi <i>r</i>² = ${f3(R.r2)}: ${pc(R.r2)} variasi dalam skor berkait dengan jam. Meramal jauh di luar data (20 jam memberi ${f1(R.f(20))}, melebihi 100) ialah <b>ekstrapolasi</b>, dan tidak boleh dipercayai.</p>`,
    cam: { target: [ST.regress, 0.0, 0], az: -8, el: 6, dist: 29 }, lit: 'rline', look: {}, scene: 'regress',
    fig: "Satu garis penyuaian terbaik",
  },
  {
    kicker: "A4.1 · IB Sains Komputer", title: "Kurang padan dan terlebih padan", sub: "terlalu ringkas, terlalu fleksibel, tepat",
    body: `
      <p class="lede">Model sepatutnya menangkap corak dalam data, bukan hingarnya. Rajah memadankan tiga lengkung yang berbeza kelenturannya pada ${F.train.length} titik latihan yang sama (biru), kemudian menyemak setiap satu pada ${F.test.length} titik ujian yang tidak pernah dilihatnya (gelang).</p>
      <table class="data"><tr><th>model</th><th>ralat latihan</th><th>ralat ujian</th><th></th></tr>${F.models.map((m, k) => `<tr><td>darjah ${m.d}</td><td>${f3(m.train)}</td><td>${f3(m.test)}</td><td>${F.names[k]}</td></tr>`).join('')}</table>
      <p>(Ralat ialah min ralat kuasa dua.) Garis lurus itu <b>kurang padan</b>: terlalu mudah untuk lengkung itu, jadi ia lemah pada kedua-dua set. Polinomial darjah ${F.degs[2]} melalui setiap titik latihan, ralat latihan ${f3(F.models[2].train)}, tetapi berayun liar di antaranya: ia telah menghafal hingar, dan ralat ujiannya ${f1(F.models[2].test / F.models[1].test)} kali ganda lengkung darjah 3. Itulah <b>terlebih padan</b>.</p>
      <p>Tanda terlebih padan ialah ralat latihan yang jauh lebih rendah daripada ralat ujian. Penyelesaian: lebih banyak data latihan, model yang lebih mudah atau ciri yang lebih sedikit, menghentikan latihan lebih awal, atau regularisasi (menghukum kerumitan). Kurang padan dibaiki dengan cara sebaliknya: lebih banyak ciri atau model yang lebih fleksibel.</p>`,
    cam: { target: [ST.fit, 0.1, 0], az: -8, el: 6, dist: 30 }, lit: 'fcurve', look: {}, scene: 'fit',
    fig: "Tiga padanan pada titik yang sama",
  },
  {
    kicker: "A4.1 · IB Sains Komputer", title: "Pembelajaran tak terselia", sub: "mencari struktur tanpa jawapan",
    body: `
      <p class="lede">Dalam <b>pembelajaran tidak diselia</b>, data tidak mempunyai label. Model mencari struktur dengan sendirinya: kumpulan contoh yang serupa (<b>pengelompokan</b>), item yang muncul bersama (<b>perkaitan</b>, seperti “pelanggan yang membeli ini turut membeli itu”), atau contoh yang luar biasa (<b>pengesanan anomali</b>).</p>
      <p>Rajah mengambil ${M.TRAIN.length} buah latihan dengan label disembunyikan dan menjalankan <b>pengelompokan k-means</b> dengan <i>k</i> = 2. Ia menemui dua kelompok sebanyak ${C.size[0]} dan ${C.size[1]}, berpusat di ${pt(C.c[0])} dan ${pt(C.c[1])}. Kelompok itu sepadan dengan label tersembunyi bagi ${C.agree} daripada ${M.TRAIN.length} buah: algoritma itu menemui semula epal dan pear tanpa diberitahu bahawa kedua-duanya wujud.</p>
      <p>Namun ia tidak dapat menamakannya. “Kelompok 1” hanyalah satu kumpulan; manusia yang memutuskan bahawa ia bermaksud “epal”. Dan dengan data sebenar, kumpulan jarang sebersih itu: pembeli, dokumen atau gen mungkin membentuk kelompok yang tidak dijangka oleh sesiapa, dan itulah tujuannya.</p>
      <p>Data tanpa label murah dan banyak; pelabelan perlahan dan mahal. Banyak sistem menggunakan kedua-duanya: pembelajaran <b>separa diselia</b> dilatih dengan beberapa contoh berlabel dan banyak contoh tanpa label.</p>`,
    cam: { target: [ST.cluster, 0.3, 0], az: -8, el: 6, dist: 28 }, lit: 'cpoints', look: {}, scene: 'cluster',
    fig: "Kumpulan yang ditemui tanpa label",
  },
  {
    kicker: "A4.1 · IB Sains Komputer", title: "Pembelajaran pengukuhan, mendalam dan pindahan", sub: "belajar dengan melakukan, dengan lapisan, dan dengan menggunakan semula",
    body: `
      <p class="lede">Dalam <b>pembelajaran pengukuhan</b> (RL), seorang <b>ejen</b> bertindak dalam sebuah <b>persekitaran</b>. Selepas setiap tindakan ia mendapat <b>keadaan</b> baharu dan <b>ganjaran</b>, dan ia mempelajari satu <b>polisi</b>, iaitu tindakan yang diambil dalam setiap keadaan, yang memaksimumkan jumlah ganjarannya dari semasa ke semasa.</p>
      <p>Ejen dalam rajah berjalan di koridor yang mempunyai ${RL.cells} keadaan; hanya matlamat yang memberi ganjaran, +${RL.reward}. Selepas setiap langkah ia mengemas kini anggaran nilai keadaan yang ditinggalkannya: <i>V</i> ← ganjaran + ${RL.gamma} × <i>V</i>(keadaan seterusnya), dengan ${RL.gamma} ialah <b>faktor diskaun</b> (ganjaran satu langkah kemudian bernilai ${pc(RL.gamma)} daripadanya). Setiap episod, nilai merebak satu keadaan lebih jauh ke belakang: selepas ${RL.episodes} episod nilainya ialah ${RL.final.slice(0, -1).map(f2).join(', ')}. Mengikut nilai yang meningkat ialah polisinya.</p>
      <p>RL melatih atur cara permainan, robot dan sistem pengesyoran. Ketegangan utamanya ialah <b>penerokaan berbanding eksploitasi</b>: mencuba tindakan baharu untuk belajar lebih banyak, atau menggunakan apa yang sudah berkesan.</p>
      <p><b>Pembelajaran mendalam</b> menggunakan rangkaian neural dengan banyak lapisan, yang mempelajari ciri mereka sendiri daripada data mentah (piksel, sampel bunyi) dan bukannya ciri yang dipilih dengan tangan; ia memerlukan set data yang besar dan banyak pengiraan. <b>Pembelajaran pindahan</b> bermula daripada model yang sudah dilatih pada tugas umum yang besar dan melaraskannya pada tugas khusus yang kecil, seperti rangkaian yang dilatih pada berjuta-juta foto, disesuaikan untuk mengecam keadaan kulit daripada beberapa ribu foto.</p>`,
    cam: { target: [ST.rl, 0.8, 0], az: -8, el: 8, dist: 26 }, lit: 'rlvalues', look: {}, scene: 'rl',
    fig: "Nilai merebak kembali daripada ganjaran",
  },
  {
    kicker: "A4.1 · IB Sains Komputer", title: "Perkakasan untuk pembelajaran mesin", sub: "banyak pengiraan kecil serentak",
    body: `
      <p class="lede">Melatih model kebanyakannya ialah aritmetik pada tatasusunan nombor yang besar: mendarab matriks, berjuta-juta atau berbilion-bilion kali. Kerja itu terpecah kepada banyak bahagian bebas, jadi ia sesuai dengan perkakasan yang melakukan banyak sekali gus.</p>
      <p>Rajah mengira output ${H.n} × ${H.n}, ${H.cells} nilai dengan ${H.n} darab-tambah setiap satu (${H.ops} kesemuanya). CPU dengan ${H.cpu} teras melakukan ${H.cpu} nilai setiap langkah dan memerlukan ${H.cpuSteps} langkah; GPU dengan ${H.gpu} teras kecil melakukan kesemua ${H.cells} dalam ${H.gpuSteps}. (Satu teras CPU jauh lebih berkebolehan daripada teras GPU, dalam percabangan dan tugas yang pelbagai, tetapi ML jarang memerlukannya.)</p>
      <table class="data"><tr><th>perkakasan</th><th>kekuatan</th><th>kegunaan lazim</th></tr>
      <tr><td>CPU</td><td>fleksibel, beberapa teras yang berkuasa</td><td>penyediaan data, model kecil, menjalankan bahagian lain sistem</td></tr>
      <tr><td>GPU</td><td>beribu-ribu teras ringkas secara selari</td><td>melatih dan menjalankan rangkaian neural</td></tr>
      <tr><td>TPU dan pemecut AI lain</td><td>cip yang dibina untuk aritmetik matriks</td><td>latihan berskala besar di pusat data</td></tr>
      <tr><td>FPGA</td><td>cip yang litarnya boleh dikonfigurasi semula</td><td>inferens pantas berkuasa rendah yang ditala untuk satu model</td></tr>
      <tr><td>ASIC</td><td>cip khas untuk satu tugas</td><td>inferens paling cekap dalam telefon dan peranti</td></tr></table>
      <p>Tempat ia dijalankan juga penting. Komputer riba sesuai untuk belajar dan projek kecil; pengkomputeran <b>awan</b> menyewa kluster GPU dan TPU untuk tugas latihan besar; peranti <b>pinggir</b> (telefon, kamera, kereta) menjalankan model terlatih secara setempat, yang pantas, berfungsi tanpa talian dan menyimpan data pada peranti, tetapi mengehadkan saiz dan penggunaan kuasa model.</p>`,
    cam: { target: [ST.hw - 0.3, 0.1, 0], az: -8, el: 6, dist: 29 }, lit: 'hwgpu', look: {}, scene: 'hw',
    fig: "Empat teras berbanding enam puluh empat",
  },
  {
    kicker: "A4.4 · IB Sains Komputer", title: "Bias dan keadilan", sub: "model mempelajari apa-apa sahaja yang diajar oleh datanya",
    body: `
      <p class="lede">Model yang dilatih kebanyakannya pada satu kumpulan boleh melayan kumpulan lain dengan buruk, tanpa sesiapa berniat demikian. Inilah <b>bias algoritma</b>, dan puncanya yang lazim ialah data.</p>
      <p>Rajah ini hipotetik. Model menetapkan satu ambang pada satu skor, dipilih supaya betul sekerap mungkin pada data latihannya. Daripada ${Bi.train.length} contoh latihan, hanya ${Bi.B.length} (${pc(Bi.share)}) datang daripada kumpulan B, yang skornya kira-kira ${Bi.shift} lebih rendah bagi hasil yang sama. Ambang terbaik untuk data secara keseluruhan ialah ${f2(Bi.t)}.</p>
      <p>Ketepatan keseluruhan nampak baik, ${pc(Bi.accAll)}. Tetapi ia ${pc(Bi.accA)} bagi kumpulan A dan ${pc(Bi.accB)} bagi kumpulan B: ${Bi.missB} daripada ${Bi.posB} positif kumpulan B jatuh di bawah ambang. Satu skor keseluruhan menyembunyikan jurang itu, jadi penilaian yang adil melaporkan ketepatan bagi setiap kumpulan.</p>
      <p>Bias masuk melalui sampel yang tidak mewakili, data sejarah yang merekodkan diskriminasi lampau (pengambilan pekerja, pinjaman, pemolisan), label yang mencerminkan pertimbangan seseorang, dan ciri yang mewakili ciri yang dilindungi (poskod bagi etnik). Penyelesaiannya termasuk data yang lebih mewakili, pengujian mengikut kumpulan, dan semakan manusia terhadap keputusan yang menjejaskan kehidupan orang.</p>`,
    cam: { target: [ST.bias + 0.2, 0.4, 0], az: -8, el: 6, dist: 31 }, lit: 'bgroupb', look: {}, scene: 'bias',
    fig: "Satu ambang, dua kumpulan",
  },
  {
    kicker: "A4.4 · IB Sains Komputer", title: "Privasi, akauntabiliti dan kos", sub: "soalan yang perlu ditanya tentang mana-mana sistem ML",
    body: `
      <p class="lede">Selain bias, persoalan etika tentang sistem pembelajaran mesin mengikutinya daripada datanya hingga keputusannya.</p>
      <ul><li><b>Privasi dan persetujuan.</b> Data latihan selalunya datang daripada orang yang tidak pernah bersetuju dengan penggunaan itu. Model boleh mendedahkan data peribadi yang dilatihnya, dan boleh menyimpulkan apa yang tidak pernah diberikan (kesihatan, lokasi, kepercayaan) daripada apa yang diberikan.</li>
      <li><b>Keselamatan.</b> Model boleh diperdaya oleh input yang sengaja diubah, dan data serta model itu sendiri boleh dicuri atau diracuni.</li>
      <li><b>Ketelusan.</b> Sebab-sebab rangkaian mendalam sukar diperiksa. Orang yang terkesan oleh sesuatu keputusan (pinjaman ditolak, parol dinafikan) mungkin berhak mendapat penjelasan.</li>
      <li><b>Kebertanggungjawaban.</b> Apabila model tersilap, siapa yang menjawab: pembangun, syarikat yang menggunakannya, atau pengguna? Tanggungjawab tidak boleh diserahkan kepada perisian.</li>
      <li><b>Komunikasi dalam talian.</b> Model generatif menghasilkan teks, imej dan suara palsu yang meyakinkan secara besar-besaran, yang menyebarkan maklumat salah, dan sistem pengesyor boleh menguatkan kandungan ekstrem dan menyempitkan apa yang dilihat orang.</li>
      <li><b>Masyarakat dan alam sekitar.</b> Automasi mengubah pekerjaan. Melatih dan menjalankan model besar menggunakan banyak elektrik dan air.</li></ul>
      <p>Rajah meletakkan angka pada perkara terakhir, semuanya hipotetik. Latihan: ${Co.gpus} GPU × ${Co.kw} kW × ${Co.hours} j = ${n0(Co.train)} kWj, kira-kira ${n0(Co.trainCO2)} kg CO₂ pada ${Co.co2} kg setiap kWj. Menjawab ${n0(Co.perDay)} pertanyaan sehari pada ${Co.perQuery} kWj setiap satu menggunakan ${n0(Co.day)} kWj sehari, jadi dalam ${f1(Co.cross)} hari inferens telah menggunakan sebanyak keseluruhan larian latihan, dan ia tidak pernah berhenti.</p>`,
    cam: { target: [ST.cost + 0.2, 0.1, 0], az: -8, el: 6, dist: 27 }, lit: 'cinfer', look: {}, scene: 'cost',
    fig: "Dilatih sekali, menjawab setiap hari",
  },
];

export const PLATES = {
  tfruit: { text: "Contoh berlabel: setiap buah diukur (lebar, tinggi) dan dinamakan. Epal merah, pear biru.", facts: () => [['examples', M.ALL.length], ['features', 2]] },
  tbound: { text: "Model: garis di tengah antara purata epal dan purata pear, bersudut tegak dengan tembereng yang menyambungkannya.", facts: () => [["min epal", pt(M.CENT[0])], ["min pir", pt(M.CENT[1])], ["ketepatan latihan", `${M.TRAIN_OK}/${M.TRAIN.length}`]] },
  program: { text: "Atur cara tradisional: seseorang menulis peraturan; komputer menggunakannya.", facts: () => [['rule', `tinggi > ${M.RULE.h} cm → pear`], ["betul pada data latihan", `${M.RULE.ok}/${M.TRAIN.length}`]] },
  learning: { text: "Pembelajaran mesin: contoh dan jawapannya masuk; model, iaitu peraturan, keluar.", facts: () => [['input', "data + label"], ['output', "satu model"]] },
  ftable: { text: "Set data: ciri dalam lajur, satu contoh setiap baris, label di hujung.", facts: () => [["baris dipaparkan", M.SHOW.length], ['features', "lebar, tinggi"], ['label', "epal atau pir"]] },
  fpoints: { text: "Setiap contoh ialah satu titik dalam ruang ciri; labelnya ialah warnanya.", facts: s => [['plotted', Math.min(M.SHOW.length, Math.floor(M.featAt(M.U(s, 'features')).k))]] },
  strain: { text: "Set latihan: satu-satunya data yang digunakan untuk membina model.", facts: () => [['examples', M.SPLIT.train], ['right', `${M.TRAIN_OK}/${M.TRAIN.length}`]] },
  stest: { text: "Set ujian: diasingkan, digunakan sekali untuk menganggar prestasi pada data baharu.", facts: () => [['examples', M.SPLIT.test], ['right', `${M.TEST_OK}/${M.TEST.length}`], ['accuracy', pc(M.TEST_OK / M.TEST.length)]] },
  ktrain: { text: "k-NN menyimpan setiap contoh latihan dan membandingkan setiap contoh baharu dengan kesemuanya.", facts: () => [['examples', M.TRAIN.length]] },
  kquery: { text: "Buah yang belum pernah dilihat model. Labelnya datang daripada jirannya.", facts: () => [['size', `${K.q[0]} × ${K.q[1]} cm`], ["k = 1", M.LABEL[K.v1.win]], ["k = 3", M.LABEL[K.vote.win]], ["k = 5", M.LABEL[K.v5.win]]] },
  kneigh: { text: `${K.k} contoh latihan yang paling dekat dengan buah baharu. Setiap satu mengundi labelnya sendiri.`, facts: () => K.d.slice(0, K.k).map((n, j) => [`${j + 1}: ${M.LABEL[n.c]}`, `${f2(n.d)} cm`]) },
  rpoints: { text: "Data latihan: jam belajar dan skor ujian bagi setiap pelajar (hipotetik).", facts: () => [['students', R.x.length], ["min jam", f3(R.mx)], ["min skor", f2(R.my)]] },
  rline: { text: "Garis kuasa dua terkecil: satu-satunya garis yang jumlah kuasa dua rejanya paling kecil.", facts: s => { const b = M.regAt(M.U(s, 'regress')).b; return [["cerun sekarang", f3(b)], ["ralat kuasa dua", f1(M.sseOf(b))], ["kecerunan terbaik", f3(R.b)], ['intercept', f2(R.a)]]; } },
  rpred: { text: "Ramalan: baca garis itu pada input baharu.", facts: () => [['hours', R.at], ["skor ramalan", f1(R.pred)]] },
  ftrain: { text: "Titik latihan: corak licin ditambah hingar.", facts: () => [['points', F.train.length]] },
  ftest: { text: "Titik baharu daripada corak yang sama, tidak pernah dilatih. Ia mendedahkan terlebih padan.", facts: () => [['points', F.test.length]] },
  fcurve: { text: "Polinomial yang dipadankan. Lengkung yang lebih fleksibel memadankan titik latihan dengan lebih baik, tetapi tidak selalu titik ujian.", facts: s => { const m = F.models[M.fitAt(M.U(s, 'fit')).k]; return [['degree', m.d], ["ralat latihan", f3(m.train)], ["ralat ujian", f3(m.test)]]; } },
  cpoints: { text: "Buah yang sama dengan label disembunyikan; k-means mengumpulkannya melalui jarak sahaja.", facts: () => [["saiz kluster", C.size.join(' and ')], ["sepadan dengan label tersembunyi", `${C.agree}/${M.TRAIN.length}`]] },
  ccent: { text: "Setiap pusat ialah min kelompoknya; setiap titik tergolong dalam pusat yang terdekat.", facts: () => C.c.map((c, k) => [`center ${k + 1}`, pt(c)]) },
  rlenv: { text: "Persekitaran: keadaan berderet. Hanya mencapai matlamat diberi ganjaran.", facts: () => [['states', RL.cells], ["ganjaran di matlamat", `+${RL.reward}`], ['discount', RL.gamma]] },
  rlagent: { text: "Ejen bertindak, memerhati keadaan dan ganjaran seterusnya, dan mengemas kini apa yang diketahuinya.", facts: s => [['episode', M.rlAt(M.U(s, 'rl')).e + 1]] },
  rlvalues: { text: "Nilai yang dipelajari bagi setiap keadaan: ganjaran terdiskaun yang dibawanya. Polisi mendaki ke arah nilai yang lebih tinggi.", facts: s => M.rlAt(M.U(s, 'rl')).V.slice(0, -1).map((v, i) => [`state ${i + 1}`, f2(v)]) },
  hwcpu: { text: "CPU: beberapa teras serba guna yang berkuasa, masing-masing menyiapkan satu nilai output setiap langkah di sini.", facts: s => [['cores', H.cpu], ['done', `${M.hwAt(M.U(s, 'hw')).cpu}/${H.cells}`], ["langkah diperlukan", H.cpuSteps]] },
  hwgpu: { text: "GPU: banyak teras ringkas yang melakukan operasi yang sama pada data berbeza serentak.", facts: s => [['cores', H.gpu], ['done', `${M.hwAt(M.U(s, 'hw')).gpu}/${H.cells}`], ["langkah diperlukan", H.gpuSteps]] },
  bscale: { text: "Satu ciri: satu skor. Di atas ambang, model mengatakan positif.", facts: () => [['threshold', f2(Bi.t)]] },
  bgroupa: { text: "Kebanyakan data latihan. Ambang itu sesuai dengan kumpulan ini.", facts: () => [['examples', Bi.A.length], ['accuracy', pc(Bi.accA)]] },
  bgroupb: { text: "Contoh latihan yang sedikit, skor beralih lebih rendah. Ambang itu menilai kumpulan ini dengan salah jauh lebih kerap.", facts: () => [['examples', Bi.B.length], ['accuracy', pc(Bi.accB)], ["positif yang terlepas", `${Bi.missB} of ${Bi.posB}`]] },
  bthresh: { text: "Ambang dengan ketepatan terbaik pada data latihan secara keseluruhan. Gelang menandakan contoh yang dinilai salah.", facts: () => [['threshold', f2(Bi.t)], ["ketepatan keseluruhan", pc(Bi.accAll)]] },
  ctrain: { text: "Tenaga untuk melatih sekali (angka hipotetik).", facts: () => [['energy', `${n0(Co.train)} kWh`], ['CO₂', `${n0(Co.trainCO2)} kg`]] },
  cinfer: { text: "Tenaga untuk menjawab pertanyaan, dijumlahkan bagi setiap hari model digunakan.", facts: s => [["sehari", `${n0(Co.day)} kWh`], ["setakat ini", `${n0(Co.day * M.costAt(M.U(s, 'cost')).d)} kWh`], ["lulus latihan selepas", `${f1(Co.cross)} days`]] },
};
