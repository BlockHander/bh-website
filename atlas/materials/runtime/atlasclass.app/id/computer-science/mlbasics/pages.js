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
    kicker: "Bab 11 · IB Computer Science", title: "Pembelajaran mesin", sub: "program yang belajar dari contoh",
    body: `
      <p class="lede">Model pembelajaran mesin tidak diberi tahu aturannya. Model ini diperlihatkan contoh-contoh, lalu menemukan aturan yang cukup cocok dengan contoh-contoh itu sehingga dapat dipakai pada contoh yang belum pernah dilihatnya.</p>
      <p>Gambar ini mengukur ${M.ALL.length} buah hipotetis: lebar dan tinggi dalam sentimeter, apel berwarna merah, pir berwarna biru. Sebuah garis mulai sebagai tebakan lalu berputar sampai memisahkan kedua jenis itu. Garis itu adalah model; buah baru diklasifikasikan menurut sisi tempat ia jatuh.</p>
      <p>Bab ini untuk IB Computer Science A4.1, dasar-dasar pembelajaran mesin (jenis-jenis pembelajaran, cara model dilatih dan diuji, serta perangkat keras yang dibutuhkan), dan A4.4, etika pembelajaran mesin. Bab HL berikutnya membongkar algoritmanya.</p>`,
    cam: { target: [ST.title, 0.2, 0], az: -8, el: 6, dist: 28 }, lit: 'tbound', look: {}, scene: 'title',
    fig: "Batas yang dipelajari dari contoh",
  },
  {
    kicker: "A4.1 · IB Computer Science", title: "Aturan, atau contoh?", sub: "apa itu pembelajaran mesin",
    body: `
      <p class="lede"><b>Pembelajaran mesin</b> (machine learning, ML) adalah cabang kecerdasan buatan tempat sebuah program menjadi lebih baik pada suatu tugas melalui pengalaman: ia membangun <b>model</b> dari data, bukan mengikuti aturan yang ditulis programmer.</p>
      <p>Baris atas pada gambar adalah program tradisional. Seseorang menulis aturannya, misalnya “tinggi &gt; ${M.RULE.h} cm → pir”, dan program menerapkannya pada data untuk menghasilkan jawaban. Baris bawah membalik alurnya: data <i>dan</i> jawabannya masuk ke algoritma pembelajaran, dan yang keluar adalah aturannya, yaitu model.</p>
      <p>ML cocok untuk masalah yang aturannya terlalu rumit atau terlalu sering berubah untuk ditulis tangan: mengenali wajah atau suara, menyaring spam, merekomendasikan video, mendeteksi penipuan, menerjemahkan teks. ML kurang cocok jika aturannya sudah diketahui dan harus tepat (menghitung pajak), jika datanya sedikit, atau jika setiap keputusan harus bisa dijelaskan sepenuhnya.</p>
      <p>Sebuah model mempelajari <b>pola</b>, bukan pemahaman. Kualitasnya hanya sebaik data tempat ia belajar, dan ia bisa salah dengan penuh percaya diri pada kasus yang berbeda dari contoh-contohnya.</p>`,
    cam: { target: [ST.rules, 0.0, 0], az: -8, el: 6, dist: 33 }, lit: 'learning', look: {}, scene: 'rules',
    fig: "Dua cara mendapatkan aturan",
  },
  {
    kicker: "A4.1 · IB Computer Science", title: "Fitur dan label", sub: "mengubah benda menjadi angka",
    body: `
      <p class="lede">Setiap contoh dijelaskan oleh <b>fitur</b> (disebut juga atribut atau masukan): sifat terukur yang dapat dipakai model. Di sini ada dua, lebar dan tinggi, sehingga setiap buah adalah sebuah titik dalam <b>ruang fitur</b> dua dimensi.</p>
      <p><b>Label</b> (target, keluaran) adalah jawaban yang harus dipelajari: apel atau pir. Himpunan data yang contohnya membawa label disebut data <b>berlabel</b>.</p>
      <p>Gambar ini mengambil ${M.SHOW.length} baris dari tabel dan memplot setiap baris sebagai titik, diwarnai menurut labelnya. Polanya sudah tampak: apel lebih lebar dan lebih pendek, pir lebih sempit dan lebih tinggi.</p>
      <p>Memilih fitur sama pentingnya dengan memilih algoritma. Warna akan membantu membedakan apel dari pir; hari buah itu dipetik tidak. Sistem nyata punya jauh lebih banyak: gambar berwarna 100 × 100 piksel punya 100 × 100 × 3 = ${n0(100 * 100 * 3)} fitur, satu untuk setiap nilai warna.</p>`,
    cam: { target: [ST.features - 0.7, 0.3, 0], az: -8, el: 6, dist: 34 }, lit: 'fpoints', look: {}, scene: 'features',
    fig: "Baris menjadi titik",
  },
  {
    kicker: "A4.1 · IB Computer Science", title: "Pelatihan dan pengujian", sub: "jangan pernah menilai model dengan pekerjaan rumahnya sendiri",
    body: `
      <p class="lede">Data dibagi. <b>Himpunan latih</b> dipakai untuk membangun model; <b>himpunan uji</b> ditahan dan hanya dipakai sekali, di akhir, untuk mengukur seberapa baik model pada data yang belum pernah dilihatnya.</p>
      <p>Gambar ini menyimpan ${M.SPLIT.train} buah untuk pelatihan dan memindahkan ${M.SPLIT.test} (${pc(M.SPLIT.share)}) ke samping untuk pengujian; pembagian dengan 70–80% untuk pelatihan lazim dipakai. Model, yaitu garis di tengah antara apel rata-rata dan pir rata-rata, dibangun hanya dari himpunan latih.</p>
      <p>Pada himpunan latih model benar ${M.TRAIN_OK} dari ${M.TRAIN.length}. Pada himpunan uji model benar ${M.TEST_OK} dari ${M.TEST.length}, atau ${pc(M.TEST_OK / M.TEST.length)}: ${pt(M.TEST[M.TEST_WRONG[0]])} ${M.LABEL[M.TEST[M.TEST_WRONG[0]][2]]} berada di sisi yang salah. Skor uji adalah skor yang jujur, perkiraan seberapa baik model saat dipakai.</p>
      <p>Menguji pada data latih membuat model tampak lebih baik: ia mungkin sudah menghafal contoh-contoh itu. Banyak proyek juga menyimpan <b>himpunan validasi</b> ketiga, dipakai untuk menyetel pengaturan (seperti <i>k</i> pada halaman berikutnya) tanpa menyentuh himpunan uji.</p>`,
    cam: { target: [ST.split + 0.8, 0.3, 0], az: -8, el: 6, dist: 30 }, lit: 'stest', look: {}, scene: 'split',
    fig: "Himpunan uji yang disisihkan",
  },
  {
    kicker: "A4.1 · IB Computer Science", title: "Pembelajaran terawasi: klasifikasi", sub: "k-tetangga terdekat",
    body: `
      <p class="lede">Dalam <b>pembelajaran terawasi</b> (supervised learning), model belajar dari contoh berlabel. Jika labelnya berupa kategori (apel atau pir, spam atau bukan), tugasnya adalah <b>klasifikasi</b>.</p>
      <p>Salah satu pengklasifikasi sederhana adalah <b>k-tetangga terdekat</b> (k-nearest neighbors, k-NN). Untuk mengklasifikasikan contoh baru, cari <i>k</i> contoh latih yang paling dekat dengannya dalam ruang fitur, lalu lakukan pemungutan suara. Buah baru pada gambar berukuran ${K.q[0]} × ${K.q[1]} cm. Jaraknya ke tetangga-tetangga terdekatnya, menurut Pythagoras (√(Δlebar² + Δtinggi²)):</p>
      <table class="data"><tr><th>tetangga</th><th>ukuran</th><th>label</th><th>jarak</th></tr>${K.d.slice(0, 5).map((n, j) => `<tr><td>${j + 1}</td><td>${pt(M.TRAIN[n.i])}</td><td>${M.LABEL[n.c]}</td><td>${f2(n.d)}</td></tr>`).join('')}</table>
      <p>Dengan <i>k</i> = ${K.k}, suaranya ${K.vote.v[0]} apel melawan ${K.vote.v[1]} pir: <b>${M.LABEL[K.vote.win]}</b>. Jawabannya bergantung pada <i>k</i>: dengan <i>k</i> = 1 hasilnya ${M.LABEL[K.v1.win]}, dengan <i>k</i> = 5 hasilnya ${M.LABEL[K.v5.win]} (${K.v5.v[0]} lawan ${K.v5.v[1]}). Nilai <i>k</i> ganjil menghindari seri antara dua kelas; memilihnya dengan baik adalah bagian dari membangun model.</p>
      <p>k-NN tidak bekerja saat pelatihan, ia hanya menyimpan data, dan seluruh kerjanya dilakukan saat diminta: setiap prediksi mengukur jarak ke setiap contoh latih.</p>`,
    cam: { target: [ST.knn, 0.3, 0], az: -8, el: 6, dist: 28 }, lit: 'kneigh', look: {}, scene: 'knn',
    fig: "Tiga tetangga memberi suara",
  },
  {
    kicker: "A4.1 · IB Computer Science", title: "Pembelajaran terawasi: memprediksi sebuah bilangan", sub: "regresi linear",
    body: `
      <p class="lede">Jika labelnya berupa bilangan (harga, suhu, skor), tugasnya adalah <b>regresi</b>. Model paling sederhana adalah garis lurus, <i>ŷ</i> = <i>a</i> + <i>bx</i>.</p>
      <p>Gambar ini memuat ${R.x.length} siswa hipotetis: jam belajar dan nilai ujian. Garis mulai mendatar lalu berputar ke kemiringan yang membuat galat kuadrat total, yaitu jumlah kuadrat selisih vertikal (residu) antara setiap titik dan garis, sekecil mungkin. Itulah <b>kuadrat terkecil</b> (least squares):</p>
      <p><i>b</i> = Σ(<i>x</i> − <i>x̄</i>)(<i>y</i> − <i>ȳ</i>) ÷ Σ(<i>x</i> − <i>x̄</i>)² = ${f3(R.b)}, dan <i>a</i> = <i>ȳ</i> − <i>b</i><i>x̄</i> = ${f2(R.my)} − ${f3(R.b)} × ${f3(R.mx)} = ${f2(R.a)}.</p>
      <p>Jadi skor ≈ ${f1(R.a)} + ${f2(R.b)} × jam: setiap tambahan satu jam disertai kenaikan sekitar ${f1(R.b)} poin. Galat kuadrat turun dari ${f1(M.sseOf(0))} untuk garis mendatar menjadi ${f1(R.sse)}. Untuk siswa yang belajar ${R.at} jam, model memprediksi ${f1(R.pred)}.</p>
      <p>Korelasinya <i>r</i> = ${f3(R.r)}, sehingga <i>r</i>² = ${f3(R.r2)}: ${pc(R.r2)} dari variasi skor berkaitan dengan jam belajar. Memprediksi jauh di luar data (20 jam memberi ${f1(R.f(20))}, lebih dari 100) disebut <b>ekstrapolasi</b>, dan tidak boleh dipercaya.</p>`,
    cam: { target: [ST.regress, 0.0, 0], az: -8, el: 6, dist: 29 }, lit: 'rline', look: {}, scene: 'regress',
    fig: "Garis kecocokan terbaik",
  },
  {
    kicker: "A4.1 · IB Computer Science", title: "Underfitting dan overfitting", sub: "terlalu sederhana, terlalu lentur, pas",
    body: `
      <p class="lede">Model harus menangkap pola dalam data, bukan deraunya. Gambar ini mencocokkan tiga kurva dengan tingkat kelenturan berbeda pada ${F.train.length} titik latih yang sama (biru), lalu memeriksa masing-masing pada ${F.test.length} titik uji yang belum pernah dilihatnya (cincin).</p>
      <table class="data"><tr><th>model</th><th>galat latih</th><th>galat uji</th><th></th></tr>${F.models.map((m, k) => `<tr><td>derajat ${m.d}</td><td>${f3(m.train)}</td><td>${f3(m.test)}</td><td>${F.names[k]}</td></tr>`).join('')}</table>
      <p>(Galat adalah galat kuadrat rata-rata.) Garis lurus <b>kurang cocok</b> (underfit): terlalu sederhana untuk kurvanya, sehingga buruk pada kedua himpunan. Polinomial berderajat ${F.degs[2]} melewati setiap titik latih, galat latihnya ${f3(F.models[2].train)}, tetapi berayun liar di antara titik-titik itu: ia telah menghafal derau, dan galat ujinya ${f1(F.models[2].test / F.models[1].test)} kali galat kurva berderajat 3. Itulah <b>overfitting</b> (terlalu cocok).</p>
      <p>Ciri overfitting adalah galat latih yang jauh di bawah galat uji. Obatnya: lebih banyak data latih, model yang lebih sederhana atau fitur yang lebih sedikit, menghentikan pelatihan lebih awal, atau regularisasi (menghukum kerumitan). Underfitting diatasi sebaliknya: lebih banyak fitur atau model yang lebih lentur.</p>`,
    cam: { target: [ST.fit, 0.1, 0], az: -8, el: 6, dist: 30 }, lit: 'fcurve', look: {}, scene: 'fit',
    fig: "Tiga kecocokan pada titik yang sama",
  },
  {
    kicker: "A4.1 · IB Computer Science", title: "Pembelajaran tak terawasi", sub: "menemukan struktur tanpa jawaban",
    body: `
      <p class="lede">Dalam <b>pembelajaran tak terawasi</b> (unsupervised learning), data tidak punya label. Model mencari struktur sendiri: kelompok contoh yang mirip (<b>klasterisasi</b>), hal-hal yang muncul bersama (<b>asosiasi</b>, seperti “pelanggan yang membeli ini juga membeli itu”), atau contoh yang tidak biasa (<b>deteksi anomali</b>).</p>
      <p>Gambar ini mengambil ${M.TRAIN.length} buah latih dengan labelnya disembunyikan lalu menjalankan <b>klasterisasi k-means</b> dengan <i>k</i> = 2. Hasilnya dua klaster berisi ${C.size[0]} dan ${C.size[1]} buah, berpusat di ${pt(C.c[0])} dan ${pt(C.c[1])}. Klaster itu cocok dengan label tersembunyi untuk ${C.agree} dari ${M.TRAIN.length} buah: algoritma menemukan kembali apel dan pir tanpa diberi tahu bahwa keduanya ada.</p>
      <p>Namun algoritma tidak dapat menamainya. “Klaster 1” hanyalah sebuah kelompok; manusia yang memutuskan bahwa artinya “apel”. Dan pada data nyata, kelompok jarang sebersih ini: pembeli, dokumen, atau gen dapat membentuk klaster yang tak diduga siapa pun, dan itulah gunanya.</p>
      <p>Data tanpa label murah dan melimpah; pelabelan lambat dan mahal. Banyak sistem memakai keduanya: pembelajaran <b>semiterawasi</b> melatih model dengan sedikit contoh berlabel dan banyak contoh tak berlabel.</p>`,
    cam: { target: [ST.cluster, 0.3, 0], az: -8, el: 6, dist: 28 }, lit: 'cpoints', look: {}, scene: 'cluster',
    fig: "Kelompok yang ditemukan tanpa label",
  },
  {
    kicker: "A4.1 · IB Computer Science", title: "Pembelajaran penguatan, mendalam, dan transfer", sub: "belajar dengan melakukan, berlapis-lapis, dan memakai ulang",
    body: `
      <p class="lede">Dalam <b>pembelajaran penguatan</b> (reinforcement learning, RL), sebuah <b>agen</b> bertindak dalam sebuah <b>lingkungan</b>. Setelah setiap tindakan ia mendapat <b>keadaan</b> baru dan <b>hadiah</b>, dan ia mempelajari sebuah <b>kebijakan</b> (policy), yaitu tindakan yang diambil pada setiap keadaan, yang memaksimalkan total hadiahnya dari waktu ke waktu.</p>
      <p>Agen pada gambar berjalan di lorong dengan ${RL.cells} keadaan; hanya tujuan yang memberi hadiah, +${RL.reward}. Setelah setiap langkah ia memperbarui perkiraan nilai keadaan yang ditinggalkannya: <i>V</i> ← hadiah + ${RL.gamma} × <i>V</i>(keadaan berikutnya), dengan ${RL.gamma} adalah <b>faktor diskon</b> (hadiah satu langkah kemudian bernilai ${pc(RL.gamma)} kali lipat). Pada setiap episode, nilai menyebar satu keadaan lebih jauh ke belakang: setelah ${RL.episodes} episode nilainya ${RL.final.slice(0, -1).map(f2).join(', ')}. Mengikuti nilai yang naik itulah kebijakannya.</p>
      <p>RL melatih program permainan, robot, dan sistem rekomendasi. Ketegangan utamanya adalah <b>eksplorasi versus eksploitasi</b>: mencoba tindakan baru untuk belajar lebih banyak, atau memakai apa yang sudah berhasil.</p>
      <p><b>Pembelajaran mendalam</b> (deep learning) memakai jaringan saraf dengan banyak lapisan, yang mempelajari fiturnya sendiri dari data mentah (piksel, sampel suara) alih-alih fitur yang dipilih secara manual; ia membutuhkan himpunan data besar dan banyak komputasi. <b>Pembelajaran transfer</b> (transfer learning) berangkat dari model yang sudah dilatih pada tugas umum yang besar lalu menyetelnya halus pada tugas khusus yang kecil, misalnya jaringan yang dilatih dengan jutaan foto, disesuaikan untuk mengenali kelainan kulit dari beberapa ribu foto.</p>`,
    cam: { target: [ST.rl, 0.8, 0], az: -8, el: 8, dist: 26 }, lit: 'rlvalues', look: {}, scene: 'rl',
    fig: "Nilai menyebar kembali dari sebuah imbalan",
  },
  {
    kicker: "A4.1 · IB Computer Science", title: "Perangkat keras untuk pembelajaran mesin", sub: "banyak perhitungan kecil sekaligus",
    body: `
      <p class="lede">Melatih model sebagian besar adalah aritmetika pada larik bilangan yang besar: mengalikan matriks, jutaan atau miliaran kali. Pekerjaan itu terpecah menjadi banyak bagian yang saling bebas, sehingga cocok untuk perangkat keras yang mengerjakan banyak bagian sekaligus.</p>
      <p>Gambar ini menghitung keluaran ${H.n} × ${H.n}, yaitu ${H.cells} nilai dengan masing-masing ${H.n} perkalian-penjumlahan (${H.ops} seluruhnya). Sebuah CPU dengan ${H.cpu} inti mengerjakan ${H.cpu} nilai per langkah dan butuh ${H.cpuSteps} langkah; sebuah GPU dengan ${H.gpu} inti kecil mengerjakan semua ${H.cells} dalam ${H.gpuSteps}. (Inti CPU jauh lebih mampu daripada inti GPU dalam percabangan dan tugas yang beragam, tetapi ML jarang membutuhkannya.)</p>
      <table class="data"><tr><th>perangkat keras</th><th>kekuatan</th><th>penggunaan umum</th></tr>
        <tr><td>CPU</td><td>fleksibel, beberapa inti yang kuat</td><td>persiapan data, model kecil, menjalankan bagian sistem lainnya</td></tr>
        <tr><td>GPU</td><td>ribuan inti sederhana secara paralel</td><td>melatih dan menjalankan jaringan saraf</td></tr>
        <tr><td>TPU dan akselerator AI lainnya</td><td>chip yang dibuat untuk aritmetika matriks</td><td>pelatihan skala besar di pusat data</td></tr>
        <tr><td>FPGA</td><td>chip yang sirkuitnya dapat dikonfigurasi ulang</td><td>inferensi cepat berdaya rendah yang disetel untuk satu model</td></tr>
        <tr><td>ASIC</td><td>chip khusus untuk satu tugas</td><td>inferensi paling efisien di ponsel dan perangkat</td></tr></table>
      <p>Tempat menjalankannya juga penting. Laptop cocok untuk belajar dan proyek kecil; komputasi <b>cloud</b> menyewakan klaster GPU dan TPU untuk pekerjaan pelatihan besar; perangkat <b>edge</b> (ponsel, kamera, mobil) menjalankan model yang sudah dilatih secara lokal, yang cepat, bekerja tanpa internet, dan menjaga data tetap di perangkat, tetapi membatasi ukuran model dan pemakaian daya.</p>`,
    cam: { target: [ST.hw - 0.3, 0.1, 0], az: -8, el: 6, dist: 29 }, lit: 'hwgpu', look: {}, scene: 'hw',
    fig: "Empat inti melawan enam puluh empat",
  },
  {
    kicker: "A4.4 · IB Computer Science", title: "Bias dan keadilan", sub: "model mempelajari apa pun yang diajarkan datanya",
    body: `
      <p class="lede">Model yang dilatih sebagian besar pada satu kelompok dapat melayani kelompok lain dengan buruk, tanpa ada yang bermaksud demikian. Inilah <b>bias algoritmik</b>, dan sumber yang biasa adalah datanya.</p>
      <p>Gambar ini hipotetis. Sebuah model menetapkan satu ambang pada sebuah skor, dipilih agar sebenar mungkin pada data latihnya. Dari ${Bi.train.length} contoh latih, hanya ${Bi.B.length} (${pc(Bi.share)}) berasal dari kelompok B, yang skornya sekitar ${Bi.shift} lebih rendah untuk hasil yang sama. Ambang terbaik untuk data secara keseluruhan adalah ${f2(Bi.t)}.</p>
      <p>Akurasi keseluruhan tampak baik, ${pc(Bi.accAll)}. Namun akurasinya ${pc(Bi.accA)} untuk kelompok A dan ${pc(Bi.accB)} untuk kelompok B: ${Bi.missB} dari ${Bi.posB} positif kelompok B jatuh di bawah ambang. Satu skor keseluruhan menyembunyikan kesenjangan itu, sehingga evaluasi yang adil melaporkan akurasi untuk setiap kelompok.</p>
      <p>Bias masuk melalui sampel yang tidak representatif, data historis yang mencatat diskriminasi masa lalu (perekrutan, pemberian pinjaman, pemolisian), label yang mencerminkan penilaian seseorang, dan fitur yang mewakili ciri yang dilindungi (kode pos sebagai pengganti etnis). Obatnya mencakup data yang lebih representatif, pengujian per kelompok, dan peninjauan manusia atas keputusan yang memengaruhi hidup orang.</p>`,
    cam: { target: [ST.bias + 0.2, 0.4, 0], az: -8, el: 6, dist: 31 }, lit: 'bgroupb', look: {}, scene: 'bias',
    fig: "Satu ambang, dua kelompok",
  },
  {
    kicker: "A4.4 · IB Computer Science", title: "Privasi, akuntabilitas, dan biaya", sub: "pertanyaan yang diajukan pada sistem ML mana pun",
    body: `
      <p class="lede">Selain bias, pertanyaan etika tentang sistem pembelajaran mesin mengikutinya dari datanya sampai keputusannya.</p>
      <ul><li><b>Privasi dan persetujuan.</b> Data latih sering berasal dari orang yang tidak pernah menyetujui pemakaian itu. Model dapat mengungkap data pribadi yang dipakai melatihnya, dan dapat menyimpulkan apa yang tidak pernah diberikan (kesehatan, lokasi, keyakinan) dari apa yang diberikan.</li>
        <li><b>Keamanan.</b> Model dapat diperdaya oleh masukan yang sengaja diubah, dan data serta modelnya sendiri dapat dicuri atau diracuni.</li>
        <li><b>Transparansi.</b> Alasan sebuah jaringan dalam sulit diperiksa. Orang yang terkena sebuah keputusan (pinjaman ditolak, pembebasan bersyarat ditolak) mungkin berhak atas penjelasan.</li>
        <li><b>Akuntabilitas.</b> Ketika model keliru, siapa yang bertanggung jawab: pengembang, perusahaan yang menerapkannya, atau pengguna? Tanggung jawab tidak bisa diserahkan kepada perangkat lunak.</li>
        <li><b>Komunikasi daring.</b> Model generatif menghasilkan teks, gambar, dan suara palsu yang meyakinkan dalam skala besar, yang menyebarkan misinformasi, dan sistem rekomendasi dapat memperkuat konten ekstrem serta mempersempit apa yang dilihat orang.</li>
        <li><b>Masyarakat dan lingkungan.</b> Otomasi mengubah pekerjaan. Melatih dan menjalankan model besar memakai listrik dan air dalam jumlah sangat besar.</li></ul>
      <p>Gambar ini memberi angka pada hal terakhir, semuanya hipotetis. Pelatihan: ${Co.gpus} GPU × ${Co.kw} kW × ${Co.hours} jam = ${n0(Co.train)} kWh, sekitar ${n0(Co.trainCO2)} kg CO₂ pada ${Co.co2} kg per kWh. Menjawab ${n0(Co.perDay)} kueri sehari dengan ${Co.perQuery} kWh masing-masing memakai ${n0(Co.day)} kWh sehari, jadi dalam ${f1(Co.cross)} hari inferensi sudah memakai sebanyak seluruh proses pelatihan, dan ia tidak pernah berhenti.</p>`,
    cam: { target: [ST.cost + 0.2, 0.1, 0], az: -8, el: 6, dist: 27 }, lit: 'cinfer', look: {}, scene: 'cost',
    fig: "Dilatih sekali, menjawab setiap hari",
  },
];

export const PLATES = {
  tfruit: { text: "Contoh berlabel: setiap buah diukur (lebar, tinggi) dan diberi nama. Apel merah, pir biru.", facts: () => [['examples', M.ALL.length], ['features', 2]] },
  tbound: { text: "Model: garis di tengah antara apel rata-rata dan pir rata-rata, tegak lurus terhadap ruas yang menghubungkan keduanya.", facts: () => [["rata-rata apel", pt(M.CENT[0])], ["rata-rata pir", pt(M.CENT[1])], ["akurasi pelatihan", `${M.TRAIN_OK}/${M.TRAIN.length}`]] },
  program: { text: "Program tradisional: seseorang menulis aturannya; komputer menerapkannya.", facts: () => [['rule', `tinggi > ${M.RULE.h} cm → pir`], ["benar pada data pelatihan", `${M.RULE.ok}/${M.TRAIN.length}`]] },
  learning: { text: "Pembelajaran mesin: contoh dan jawabannya masuk; model, yaitu aturannya, keluar.", facts: () => [['input', "data + label"], ['output', "sebuah model"]] },
  ftable: { text: "Sebuah himpunan data: fitur di kolom, satu contoh per baris, label di paling akhir.", facts: () => [["baris yang ditampilkan", M.SHOW.length], ['features', "lebar, tinggi"], ['label', "apel atau pir"]] },
  fpoints: { text: "Setiap contoh adalah sebuah titik dalam ruang fitur; labelnya adalah warnanya.", facts: s => [['plotted', Math.min(M.SHOW.length, Math.floor(M.featAt(M.U(s, 'features')).k))]] },
  strain: { text: "Himpunan latih: satu-satunya data yang dipakai untuk membangun model.", facts: () => [['examples', M.SPLIT.train], ['right', `${M.TRAIN_OK}/${M.TRAIN.length}`]] },
  stest: { text: "Himpunan uji: ditahan, dipakai sekali untuk memperkirakan kinerja pada data baru.", facts: () => [['examples', M.SPLIT.test], ['right', `${M.TEST_OK}/${M.TEST.length}`], ['accuracy', pc(M.TEST_OK / M.TEST.length)]] },
  ktrain: { text: "k-NN menyimpan setiap contoh latih dan membandingkan setiap contoh baru dengan semuanya.", facts: () => [['examples', M.TRAIN.length]] },
  kquery: { text: "Buah yang belum pernah dilihat model. Labelnya berasal dari tetangga-tetangganya.", facts: () => [['size', `${K.q[0]} × ${K.q[1]} cm`], ["k = 1", M.LABEL[K.v1.win]], ["k = 3", M.LABEL[K.vote.win]], ["k = 5", M.LABEL[K.v5.win]]] },
  kneigh: { text: `${K.k} contoh latih terdekat dari buah baru. Masing-masing memberi suara untuk labelnya sendiri.`, facts: () => K.d.slice(0, K.k).map((n, j) => [`${j + 1}: ${M.LABEL[n.c]}`, `${f2(n.d)} cm`]) },
  rpoints: { text: "Data latih: jam belajar dan nilai ujian setiap siswa (hipotetis).", facts: () => [['students', R.x.length], ["rata-rata jam", f3(R.mx)], ["rata-rata nilai", f2(R.my)]] },
  rline: { text: "Garis kuadrat terkecil: satu garis dengan jumlah kuadrat residu terkecil.", facts: s => { const b = M.regAt(M.U(s, 'regress')).b; return [["kemiringan sekarang", f3(b)], ["galat kuadrat", f1(M.sseOf(b))], ["kemiringan terbaik", f3(R.b)], ['intercept', f2(R.a)]]; } },
  rpred: { text: "Sebuah prediksi: baca garis pada masukan yang baru.", facts: () => [['hours', R.at], ["nilai prediksi", f1(R.pred)]] },
  ftrain: { text: "Titik latih: pola mulus ditambah derau.", facts: () => [['points', F.train.length]] },
  ftest: { text: "Titik baru dari pola yang sama, yang tidak pernah dipakai melatih. Titik-titik ini menyingkap overfitting.", facts: () => [['points', F.test.length]] },
  fcurve: { text: "Polinomial yang dicocokkan. Kurva yang lebih lentur mencocokkan titik latih dengan lebih baik, tetapi tidak selalu titik uji.", facts: s => { const m = F.models[M.fitAt(M.U(s, 'fit')).k]; return [['degree', m.d], ["galat pelatihan", f3(m.train)], ["galat pengujian", f3(m.test)]]; } },
  cpoints: { text: "Buah yang sama dengan label disembunyikan; k-means mengelompokkannya hanya berdasarkan jarak.", facts: () => [["ukuran kluster", C.size.join(' and ')], ["sesuai dengan label tersembunyi", `${C.agree}/${M.TRAIN.length}`]] },
  ccent: { text: "Setiap pusat adalah rata-rata klasternya; setiap titik termasuk ke pusat terdekatnya.", facts: () => C.c.map((c, k) => [`center ${k + 1}`, pt(c)]) },
  rlenv: { text: "Lingkungan: keadaan-keadaan berderet. Hanya mencapai tujuan yang diberi hadiah.", facts: () => [['states', RL.cells], ["imbalan di tujuan", `+${RL.reward}`], ['discount', RL.gamma]] },
  rlagent: { text: "Agen bertindak, mengamati keadaan dan hadiah berikutnya, lalu memperbarui apa yang diketahuinya.", facts: s => [['episode', M.rlAt(M.U(s, 'rl')).e + 1]] },
  rlvalues: { text: "Nilai yang dipelajari untuk setiap keadaan: hadiah terdiskon yang dituju keadaan itu. Kebijakan menanjak ke nilai yang lebih tinggi.", facts: s => M.rlAt(M.U(s, 'rl')).V.slice(0, -1).map((v, i) => [`state ${i + 1}`, f2(v)]) },
  hwcpu: { text: "Sebuah CPU: beberapa inti serbaguna yang kuat, masing-masing menyelesaikan satu nilai keluaran per langkah di sini.", facts: s => [['cores', H.cpu], ['done', `${M.hwAt(M.U(s, 'hw')).cpu}/${H.cells}`], ["langkah yang diperlukan", H.cpuSteps]] },
  hwgpu: { text: "Sebuah GPU: banyak inti sederhana yang mengerjakan operasi yang sama pada data berbeda sekaligus.", facts: s => [['cores', H.gpu], ['done', `${M.hwAt(M.U(s, 'hw')).gpu}/${H.cells}`], ["langkah yang diperlukan", H.gpuSteps]] },
  bscale: { text: "Satu fitur: sebuah skor. Di atas ambang, model menyatakan positif.", facts: () => [['threshold', f2(Bi.t)]] },
  bgroupa: { text: "Sebagian besar data latih. Ambang cocok dengan baik untuk kelompok ini.", facts: () => [['examples', Bi.A.length], ['accuracy', pc(Bi.accA)]] },
  bgroupb: { text: "Sedikit contoh latih, skornya bergeser lebih rendah. Ambang jauh lebih sering keliru menilai kelompok ini.", facts: () => [['examples', Bi.B.length], ['accuracy', pc(Bi.accB)], ["positif yang terlewat", `${Bi.missB} of ${Bi.posB}`]] },
  bthresh: { text: "Ambang dengan akurasi terbaik pada data latih secara keseluruhan. Cincin menandai contoh yang dinilai keliru.", facts: () => [['threshold', f2(Bi.t)], ["akurasi keseluruhan", pc(Bi.accAll)]] },
  ctrain: { text: "Energi untuk melatih sekali (angka hipotetis).", facts: () => [['energy', `${n0(Co.train)} kWh`], ['CO₂', `${n0(Co.trainCO2)} kg`]] },
  cinfer: { text: "Energi untuk menjawab kueri, dijumlahkan setiap hari model dipakai.", facts: s => [["per hari", `${n0(Co.day)} kWh`], ["sejauh ini", `${n0(Co.day * M.costAt(M.U(s, 'cost')).d)} kWh`], ["lulus pelatihan setelah", `${f1(Co.cross)} days`]] },
};
