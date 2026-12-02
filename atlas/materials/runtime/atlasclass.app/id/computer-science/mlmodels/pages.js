// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { esc } from '../cs.js';

const code = lines => `<pre class="code">${lines.map(esc).join('\n')}</pre>`;
const f1 = v => v.toFixed(1), f2 = v => v.toFixed(2), f3 = v => v.toFixed(3), pc = v => `${Math.round(v * 100)}%`, mn = v => String(v).replace('-', '−');
const tbl = (cols, rows) => `<table class="data"><tr>${cols.map(c => `<th>${c}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(v => `<td>${v}</td>`).join('')}</tr>`).join('')}</table>`;
const C = M.CLEAN, S = M.SCL, P = M.PCA, R = M.REG, K = M.KN, T = M.TREE, Km = M.KM, Cm = M.CM, Pe = M.PER, N = M.NET, G = M.GD, Cn = M.CNN, Q = M.QL, Ga = M.GA;
const money = v => `$${v.toLocaleString('en-US')}`, bits = b => b.join('');
const sp = T.splits;

export const PAGES = [
  {
    kicker: "Bab 13 · IB Computer Science HL", title: "Model pembelajaran mesin", sub: "menyiapkan data, memilih model, menilainya",
    body: `
      <p class="lede">Model hanya sebaik data tempatnya belajar dan metode yang mencocokkannya. Bab ini membongkar keduanya: bagaimana data mentah dibersihkan dan diskalakan, dan bagaimana keluarga-keluarga model utama sebenarnya menghitung jawabannya.</p>
      <p>Gambar ini adalah jaringan saraf kecil: dua masukan, dua neuron tersembunyi, dan satu keluaran. Sebuah sinyal melewati koneksi berbobot ke depan; satu neuron tersembunyi menyala dan satu tetap diam. Pada akhir bab, kamu akan menghitung proses itu dengan tangan.</p>
      <p>Bab ini untuk IB Computer Science A4.2 dan A4.3 (HL): prapemrosesan data, dan pendekatan pembelajaran mesin dari regresi sampai algoritma genetika. Setiap himpunan data bersifat hipotetis dan cukup kecil untuk diperiksa dengan kalkulator; kode ditulis dalam Python, dengan Java dicatat jika berbeda.</p>`,
    cam: { target: [ST.title, -0.2, 0], az: -8, el: 6, dist: 31 }, lit: 'tlinks', look: {}, scene: 'title',
    fig: "Sinyal yang merambat maju",
  },
  {
    kicker: "A4.2 · IB Computer Science HL", title: "Membersihkan data", sub: "masukan sampah, keluaran sampah",
    body: `
      <p class="lede">Data nyata datang dengan kesalahan. <b>Pembersihan data</b> menemukan dan memperbaikinya sebelum pelatihan, karena model mempelajari apa pun yang ada dalam data, termasuk kesalahannya.</p>
      <p>${M.RAW.length} baris survei pada gambar punya empat masalah umum, yang diperbaiki dengan empat aturan secara berurutan:</p>
      <ol><li><b>Duplikat</b>: baris 4 mengulang baris 1 persis, sehingga akan menghitung Ana dua kali. Dihapus.</li>
        <li><b>Satuan tidak konsisten</b>: tinggi badan Ben adalah 1.72, dalam meter; semua tinggi lainnya dalam sentimeter. Diubah menjadi ${C.rows[1].h}.</li>
        <li><b>Nilai mustahil (pencilan)</b>: usia Dee, 160, adalah kesalahan ketik. Barisnya dikeluarkan untuk diperiksa; menebak usia sebenarnya berarti mengarang data.</li>
        <li><b>Nilai hilang</b>: usia Cai kosong. Diisi dengan rata-rata usia yang valid, (${C.out.filter((r, i) => r.name !== 'Cai').map(r => r.age).join(' + ')}) ÷ 3 = ${C.fill}. Ini disebut <b>imputasi</b>; alternatifnya adalah membuang barisnya.</li></ol>
      <p>Hasil: ${C.out.length} baris, ${C.dropped} dihapus dan ${C.fixed} dikoreksi. Langkah pembersihan lain: memperbaiki teks yang tidak konsisten (“NY”, “New York”), membuang medan yang tidak relevan, dan memeriksa bahwa label sudah benar.</p>`,
    cam: { target: [ST.clean + 0.6, 0.0, 0], az: -8, el: 6, dist: 27 }, lit: 'craw', look: {}, scene: 'clean',
    fig: "Empat aturan, enam baris",
  },
  {
    kicker: "A4.2 · IB Computer Science HL", title: "Normalisasi dan standardisasi", sub: "menempatkan fitur pada skala yang sama",
    body: `
      <p class="lede">Fitur yang diukur dalam satuan berbeda punya rentang yang sangat berbeda. Banyak algoritma (k-NN, k-means, jaringan saraf, penurunan gradien) menganggap bilangan besar berpengaruh besar, sehingga fitur diskalakan ulang terlebih dahulu.</p>
      <p><b>Normalisasi min–maks</b> memetakan nilai terkecil ke 0 dan terbesar ke 1: x′ = (x − min) ÷ (maks − min). Tinggi badan yang sudah bersih ${S.h.join(', ')} cm punya min ${S.min} dan maks ${S.max}, sehingga 165 milik Ana menjadi (165 − ${S.min}) ÷ ${S.max - S.min} = ${f3(S.mm[0])}.</p>
      <p><b>Standardisasi</b> memberi setiap fitur rata-rata 0 dan simpangan baku 1: z = (x − rata-rata) ÷ σ. Di sini rata-ratanya ${f2(S.mean)} dan σ = ${f3(S.sd)} (populasi), sehingga skor z Ana adalah (165 − ${f2(S.mean)}) ÷ ${f3(S.sd)} = ${mn(f2(S.z[0]))}.</p>
      ${tbl(['', 'height', 'min–max', 'z'], C.out.map((r, i) => [r.name, S.h[i], f3(S.mm[i]), mn(f2(S.z[i]))]))}
      <p>Min–maks menjaga rentang tetap, tetapi satu pencilan menjepit semua nilai lain berdekatan; standardisasi lebih tahan terhadap pencilan. Hitung min, maks, rata-rata, dan σ hanya pada data <i>latih</i>, lalu terapkan angka yang sama pada data uji.</p>
      ${code(["def min_max(xs):", "    lo, hi = min(xs), max(xs)", "    return [(x - lo) / (hi - lo) for x in xs]"])}`,
    cam: { target: [ST.scale, 0.0, 0], az: -8, el: 6, dist: 27 }, lit: 'sz', look: {}, scene: 'scale',
    fig: "Satu set tinggi badan, tiga skala",
  },
  {
    kicker: "A4.2 · IB Computer Science HL", title: "Pemilihan fitur dan reduksi dimensi", sub: "masukan yang lebih sedikit, lebih baik",
    body: `
      <p class="lede">Lebih banyak fitur tidak selalu lebih baik. Fitur yang tidak relevan menambah derau, dan setiap dimensi tambahan membutuhkan lebih banyak data untuk mengisinya: inilah <b>kutukan dimensi</b> (curse of dimensionality).</p>
      <p><b>Pemilihan fitur</b> menyimpan sebagian fitur asli: yang berkorelasi dengan label, atau yang jika dibuang paling sedikit merugikan akurasi. Fitur yang disimpan mempertahankan maknanya, sehingga model tetap dapat dijelaskan.</p>
      <p><b>Reduksi dimensi</b> membangun fitur baru dari yang lama. <b>Analisis komponen utama</b> (principal component analysis, PCA) menemukan arah yang paling banyak divariasikan data. ${P.pts.length} titik pada gambar berkorelasi kuat; komponen utama pertama menunjuk ke ${f1(P.deg)}° dan membawa ${f3(P.l1)} dari total varians ${f3(P.l1 + P.l2)}: <b>${pc(P.kept)}</b>. Mengganti setiap titik dengan posisinya di sepanjang sumbu itu (dari ${mn(f2(P.score[0]))} sampai ${f2(P.score[P.score.length - 1])}) mengubah dua fitur menjadi satu, hanya kehilangan jarak-jarak pendek yang digambar dengan tinta.</p>
      <p>Harganya: sebuah komponen utama adalah campuran fitur, lebih sulit dijelaskan daripada “jam belajar”.</p>`,
    cam: { target: [ST.pca, 0.0, 0], az: -8, el: 6, dist: 25 }, lit: 'paxis', look: {}, scene: 'pca',
    fig: "Dua fitur ke satu sumbu",
  },
  {
    kicker: "A4.3 · IB Computer Science HL", title: "Regresi linear", sub: "sebuah garis, dan seberapa banyak yang dijelaskannya",
    body: `
      <p class="lede"><b>Regresi linear</b> memprediksi sebuah bilangan dengan garis lurus, y = a + b·x, yang dipilih agar jumlah kuadrat <b>residu</b> (aktual − prediksi) sekecil mungkin: kuadrat terkecil.</p>
      ${tbl(['hours', ...R.x], [['score', ...R.y]])}
      <p>Untuk data ini b = Σ(x − x̄)(y − ȳ) ÷ Σ(x − x̄)² = ${f3(R.b)} dan a = ȳ − b·x̄ = ${f2(R.my)} − ${f3(R.b)} × ${R.mx} = ${f2(R.a)}. Setiap tambahan satu jam menambah sekitar ${f1(R.b)} poin.</p>
      <p>Seberapa baik garisnya? Bandingkan galat kuadratnya dengan galat jika selalu memprediksi rata-rata. <b>r²</b> = 1 − SS<sub>res</sub> ÷ SS<sub>tot</sub> = 1 − ${f2(R.ssr)} ÷ ${f2(R.sst)} = <b>${f3(R.r2)}</b>: garis menjelaskan ${pc(R.r2)} dari variasi skor. <b>Galat kuadrat rata-rata</b> (mean squared error) adalah ${f2(R.ssr)} ÷ ${R.x.length} = ${f3(R.mse)}.</p>
      <p>r² mendekati 1 pada data latih belum cukup: periksa galat pada himpunan uji, dan ingat bahwa garis tidak dapat mencocokkan hubungan yang melengkung sebanyak apa pun datanya.</p>`,
    cam: { target: [ST.reg, 0.0, 0], az: -8, el: 6, dist: 25 }, lit: 'rres', look: {}, scene: 'reg',
    fig: "Residu terhadap rata-rata",
  },
  {
    kicker: "A4.3 · IB Computer Science HL", title: "k-tetangga terdekat", sub: "dan mengapa penskalaan mengubah jawabannya",
    body: `
      <p class="lede"><b>k-NN</b> mengklasifikasikan contoh baru berdasarkan label mayoritas dari k contoh latih yang paling dekat dengannya. Ia tidak punya fase pelatihan (ia disebut <b>lazy learner</b>, pembelajar malas); seluruh kerjanya adalah mengukur jarak, sehingga skala setiap fitur penting.</p>
      ${tbl(['', 'age', 'income', 'bought?'], K.train.map((t, i) => [K.names[i], t[0], money(t[1]), K.lab[t[2]]]))}
      <p>Seorang pelanggan baru berusia ${K.q[0]} tahun dengan pendapatan ${money(K.q[1])}. Dengan k = 1 dan fitur mentah, pendapatan mendominasi: yang terdekat adalah ${K.names[K.nRaw]} pada jarak sekitar ${money(Math.round(K.raw[K.nRaw]))}, padahal ${K.names[K.nRaw]} berusia ${K.train[K.nRaw][0]} tahun. Prediksi: ${K.lab[K.train[K.nRaw][2]]}.</p>
      <p>Setelah setiap fitur diskalakan dengan min–maks pada data latih, pelanggan baru berada di (${f3(K.qs[0])}, ${f3(K.qs[1])}) dan jaraknya ${K.scd.map((d, i) => `${K.names[i]} ${f3(d)}`).join(', ')}. Yang terdekat sekarang ${K.names[K.nSc]}: prediksi <b>${K.lab[K.train[K.nSc][2]]}</b>.</p>
      <p>Pilih k dengan pengujian: k = 1 mengikuti derau; k yang besar mengaburkan batas yang sebenarnya. Nilai k ganjil menghindari seri antara dua kelas.</p>`,
    cam: { target: [ST.knn, 0.2, 0], az: -8, el: 6, dist: 25 }, lit: 'knear', look: {}, scene: 'knn',
    fig: "Tanpa skala, lalu berskala",
  },
  {
    kicker: "A4.3 · IB Computer Science HL", title: "Pohon keputusan", sub: "pertanyaan dipilih berdasarkan ketidakmurnian",
    body: `
      <p class="lede"><b>Pohon keputusan</b> (decision tree) mengklasifikasikan dengan mengajukan pertanyaan ya/tidak tentang fitur, satu per simpul, sampai mencapai sebuah daun yang memberi jawaban. Pohon ini mudah dibaca dan dijelaskan.</p>
      <p>Untuk memilih pertanyaan, algoritma mengukur seberapa tercampur setiap kelompok nantinya. <b>Ketakmurnian Gini</b> = 1 − Σ p², dengan p adalah pecahan setiap kelas: 0 untuk kelompok murni, 0.5 untuk pembagian 50/50 dua kelas.</p>
      <p>${T.rows.length} siswa: ${T.pass} lulus, ${T.rows.length - T.pass} gagal. Gini akar = 1 − 0.6² − 0.4² = ${f2(T.root)}.</p>
      <ul><li><b>${T.feats[0]}?</b> ya: ${sp[0].y.length} siswa, Gini ${f3(sp[0].gy)}; tidak: ${sp[0].n.length}, Gini ${f3(sp[0].gn)}. Terbobot: ${sp[0].y.length / 10} × ${f3(sp[0].gy)} + ${sp[0].n.length / 10} × ${f3(sp[0].gn)} = <b>${f3(sp[0].w)}</b>.</li>
        <li><b>${T.feats[1]}?</b> ya: ${sp[1].y.length}, Gini ${f3(sp[1].gy)}; tidak: ${sp[1].n.length}, Gini ${f3(sp[1].gn)}. Terbobot: <b>${f3(sp[1].w)}</b>.</li></ul>
      <p>Ketakmurnian terbobot yang lebih rendah menang: akar bertanya “${T.feats[T.best]}?”. Setiap daun memprediksi kelas mayoritasnya, yang benar untuk ${T.right} dari ${T.rows.length} siswa latih. Menumbuhkan pohon sampai setiap daun murni akan mencocokkan derau (overfitting), sehingga pohon dibatasi kedalamannya atau dipangkas.</p>`,
    cam: { target: [ST.tree, 0.4, 0], az: -8, el: 6, dist: 29 }, lit: 'troot', look: {}, scene: 'tree',
    fig: "Sepuluh siswa, satu pertanyaan",
  },
  {
    kicker: "A4.3 · IB Computer Science HL", title: "Klasterisasi k-means", sub: "tetapkan, pindahkan, ulangi",
    body: `
      <p class="lede"><b>k-means</b> bersifat tak terawasi: dengan titik-titik tak berlabel dan sebuah bilangan k, ia menemukan k kelompok.</p>
      <ol><li>Tempatkan k sentroid (di sini sengaja dengan buruk: di (${Km.c0[0].join(', ')}) dan (${Km.c0[1].join(', ')})).</li>
        <li><b>Tetapkan</b> setiap titik ke sentroid terdekatnya.</li>
        <li><b>Perbarui</b>: pindahkan setiap sentroid ke rata-rata titik-titiknya.</li>
        <li>Ulangi sampai tidak ada penetapan yang berubah.</li></ol>
      ${tbl(['iteration', "sentroid 1", "sentroid 2", "jumlah jarak kuadrat"], Km.it.map((t, i) => [i + 1, `(${t.c[0].map(v => +v.toFixed(2)).join(', ')})`, `(${t.c[1].map(v => +v.toFixed(2)).join(', ')})`, f2(t.sse)]))}
      <p>Setelah pembaruan pertama, sentroid 2 berada di antara kedua kelompok; satu putaran lagi memisahkannya, dan penetapan ketiga tidak mengubah apa-apa, sehingga proses berhenti. Jumlah jarak kuadrat turun di setiap putaran.</p>
      <p>k-means membutuhkan k sebelumnya (coba beberapa dan cari “siku” pada galatnya), bergantung pada sentroid awal, dan membutuhkan fitur yang diskalakan.</p>`,
    cam: { target: [ST.kmeans, 0.0, 0], az: -8, el: 6, dist: 25 }, lit: 'kmcent', look: {}, scene: 'kmeans',
    fig: "Sentroid menemukan kluster",
  },
  {
    kicker: "A4.3 · IB Computer Science HL", title: "Mengevaluasi sebuah pengklasifikasi", sub: "akurasi saja tidak cukup",
    body: `
      <p class="lede">Sebuah tes penyaringan dijalankan pada ${Cm.n} orang, ${Cm.pos} di antaranya memiliki kondisi tersebut. <b>Matriks konfusi</b> menghitung setiap kombinasi kelas aktual dan kelas prediksi:</p>
      ${tbl(['', "prediksi +", "prediksi −"], [["aktual +", `TP ${Cm.tp}`, `FN ${Cm.fn}`], ["aktual −", `FP ${Cm.fp}`, `TN ${Cm.tn}`]])}
      <ul><li><b>Akurasi</b> = (TP + TN) ÷ total = ${Cm.tp + Cm.tn} ÷ ${Cm.n} = ${pc(Cm.acc)}.</li>
        <li><b>Presisi</b> = TP ÷ (TP + FP) = ${Cm.tp} ÷ ${Cm.tp + Cm.fp} = ${pc(Cm.prec)}: dari yang ditandai, berapa yang benar-benar memilikinya.</li>
        <li><b>Recall</b> = TP ÷ (TP + FN) = ${Cm.tp} ÷ ${Cm.pos} = ${pc(Cm.rec)}: dari yang memilikinya, berapa yang ditemukan.</li>
        <li><b>F1</b> = 2PR ÷ (P + R) = ${f3(Cm.f1)}, satu bilangan yang menyeimbangkan keduanya.</li></ul>
      <p>Jebakannya: sebuah “model” yang menjawab <i>tidak</i> untuk semua orang mendapat akurasi ${pc(Cm.lazy)}, lebih baik daripada tes ini, padahal tidak menemukan siapa pun. Pada kelas yang tidak seimbang, lihatlah presisi dan recall. Mana yang lebih penting bergantung pada biaya setiap kesalahan: melewatkan penyakit (FN) atau alarm palsu (FP).</p>`,
    cam: { target: [ST.conf, 0.0, 0], az: -8, el: 6, dist: 25 }, lit: 'cmcells', look: {}, scene: 'conf',
    fig: "Seratus orang dipilah",
  },
  {
    kicker: "A4.3 · IB Computer Science HL", title: "Perseptron", sub: "neuron yang belajar dari kesalahannya",
    body: `
      <p class="lede"><b>Perseptron</b> menghitung jumlah terbobot masukannya ditambah bias dan mengeluarkan 1 jika jumlahnya positif, selain itu 0 (<b>aktivasi</b> tangga). Batas keputusannya w₁x₁ + w₂x₂ + b = 0 adalah garis lurus.</p>
      <p>Ia belajar dengan mengoreksi kesalahan: untuk setiap contoh, jika keluaran y salah, setiap bobot bergerak sebesar laju belajar × (target − y) × masukan:</p>
      ${code(["w = [0.0, 0.0]; b = 0.0; lr = 0.1", "for x, t in data:", "    y = 1 if w[0]*x[0] + w[1]*x[1] + b > 0 else 0", "    w[0] += lr * (t - y) * x[0]", "    w[1] += lr * (t - y) * x[1]", "    b    += lr * (t - y)"])}
      <p>Mempelajari AND dari bobot nol, kesalahan pertama adalah (1, 1), yang mengeluarkan 0: setiap bobot naik 0.1. Setelah ${Pe.updates} pembaruan dalam ${Pe.epochs} putaran, w = (${Pe.w.join(', ')}) dan b = ${mn(Pe.b)} mengklasifikasikan keempatnya: hanya (1, 1) yang memberi jumlah positif, ${f1(Pe.w[0] + Pe.w[1] + Pe.b)}.</p>
      <p>Sebuah perseptron tunggal hanya dapat memisahkan kelas dengan garis lurus. XOR (1 jika tepat satu masukan bernilai 1) tidak dapat dipisahkan dengan cara itu; ia membutuhkan lapisan tersembunyi.</p>`,
    cam: { target: [ST.perc, 0.3, 0], az: -8, el: 6, dist: 24 }, lit: 'pline', look: {}, scene: 'perc',
    fig: "Batas yang digeser oleh kesalahan",
  },
  {
    kicker: "A4.3 · IB Computer Science HL", title: "Jaringan saraf", sub: "lapisan, bobot, dan aktivasi",
    body: `
      <p class="lede"><b>Jaringan saraf</b> menumpuk neuron dalam lapisan-lapisan: sebuah <b>lapisan masukan</b>, satu atau lebih <b>lapisan tersembunyi</b>, dan sebuah <b>lapisan keluaran</b>. Setiap neuron menghitung z = Σ wᵢxᵢ + b dan meneruskannya melalui sebuah <b>fungsi aktivasi</b>.</p>
      <p>Aktivasi menambahkan lekukan yang memungkinkan jaringan mencocokkan kurva: <b>ReLU</b>(z) = max(0, z) pada lapisan tersembunyi; <b>sigmoid</b> σ(z) = 1 ÷ (1 + e<sup>−z</sup>) menjepit keluaran ke 0–1, dibaca sebagai peluang. Tanpa aktivasi, sebanyak apa pun lapisan akan runtuh menjadi satu garis lurus.</p>
      <p>Umpan maju (forward pass) untuk masukan (${N.x.join(', ')}):</p>
      <ul><li>Tersembunyi 1: ${N.W1[0][0]} × ${N.x[0]} + ${N.W1[0][1]} × ${N.x[1]} + ${N.b1[0]} = ${N.z1[0]}; ReLU memberi ${N.h[0]}.</li>
        <li>Tersembunyi 2: ${mn(N.W1[1][0])} × ${N.x[0]} + ${N.W1[1][1]} × ${N.x[1]} + ${N.b1[1]} = ${mn(N.z1[1])}; ReLU memberi ${N.h[1]}: ia tetap diam.</li>
        <li>Keluaran: ${N.W2[0]} × ${N.h[0]} + (${mn(N.W2[1])}) × ${N.h[1]} + (${mn(N.b2)}) = ${N.z2}; σ(${N.z2}) = <b>${f3(N.y)}</b>.</li></ul>
      <p>Jaringan ini punya ${2 * 2 + 2 + 2 + 1} parameter (6 bobot, 3 bias). Jaringan besar punya miliaran; pembelajaran “mendalam” berarti banyak lapisan tersembunyi.</p>`,
    cam: { target: [ST.net, -0.2, 0], az: -8, el: 6, dist: 30 }, lit: 'nlinks', look: {}, scene: 'net',
    fig: "Propagasi maju, secara manual",
  },
  {
    kicker: "A4.3 · IB Computer Science HL", title: "Penurunan gradien dan propagasi mundur", sub: "bagaimana jaringan belajar",
    body: `
      <p class="lede">Pelatihan berarti memilih bobot yang membuat <b>loss</b> (galat pada data latih) kecil. <b>Penurunan gradien</b> (gradient descent) melakukannya selangkah demi selangkah: hitung kemiringan loss terhadap setiap bobot, lalu gerakkan bobot sedikit menuruni lereng.</p>
      <p>Satu bobot, loss L(w) = (w − 3)² + 1, kemiringan 2(w − 3), laju belajar ${G.lr}, mulai dari w = ${mn(G.w0)}:</p>
      ${tbl(['step', ...G.ws.map((_, i) => i)], [['w', ...G.ws.map(mn)], ['loss', ...G.Ls]])}
      <p>Langkah pertama: kemiringan 2(−1 − 3) = −8, sehingga w = −1 − ${G.lr} × (−8) = ${G.ws[1]}. Langkah mengecil seiring kemiringan mendatar di dekat minimum. Laju yang terlalu besar melampaui sasaran: dengan 1.1, w menjadi ${G.big.map(mn).join(' → ')} dan divergen.</p>
      <p><b>Propagasi balik</b> (backpropagation) menemukan kemiringan untuk setiap bobot dalam jaringan sekaligus. Setelah umpan maju, galat keluaran diteruskan mundur lapisan demi lapisan; aturan rantai mengubahnya menjadi bagian kesalahan setiap bobot, dan setiap bobot mengambil satu langkah penurunan gradien. Mengulanginya selama banyak <b>epoch</b> data latih menurunkan loss.</p>`,
    cam: { target: [ST.gd, 0.2, 0], az: -8, el: 6, dist: 25 }, lit: 'gball', look: {}, scene: 'gd',
    fig: "Langkah menuruni kurva kerugian",
  },
  {
    kicker: "A4.3 · IB Computer Science HL", title: "Jaringan saraf konvolusional", sub: "filter yang menemukan fitur pada gambar",
    body: `
      <p class="lede">Sebuah foto punya jutaan piksel; menghubungkan setiap piksel ke setiap neuron akan membutuhkan miliaran bobot. <b>Jaringan saraf konvolusional</b> (CNN) sebaliknya menggeser filter kecil (<b>kernel</b>) melintasi gambar, memakai ulang beberapa bobot yang sama di mana-mana.</p>
      <p>Kernel 3 × 3 pada gambar punya −1 di kolom kirinya dan +1 di kolom kanannya: ia bereaksi di tempat gambar menjadi lebih terang dari kiri ke kanan, yaitu tepi vertikal. Pada jendela pertama jumlahnya ${Cn.fm[0][0]} (satu-satunya piksel bukan nol, yaitu 1, berada di bawah +1); satu kolom ke kanan, kernel melintasi tepi dan memberi ${Cn.fm[0][1]}.</p>
      <ul><li><b>Konvolusi</b>: 16 posisi jendela menghasilkan <b>peta fitur</b> 4 × 4, lalu ReLU.</li>
        <li><b>Pooling</b>: max pooling 2 × 2 menyimpan yang terbesar dari setiap blok (${Cn.pool.flat().join(', ')}), mengecilkan peta dan mentoleransi pergeseran kecil.</li>
        <li><b>Lapisan terhubung penuh</b> di akhir mengubah peta fitur terakhir menjadi skor kelas.</li></ul>
      <p>Kernel tidak dirancang dengan tangan: kernel adalah bobot, dipelajari dengan propagasi balik. Lapisan awal mempelajari tepi, lapisan berikutnya menggabungkannya menjadi bentuk dan objek. CNN menggerakkan pengenalan gambar, pemindaian medis, dan persepsi mobil swakemudi.</p>`,
    cam: { target: [ST.cnn - 0.8, 0.0, 0], az: -8, el: 6, dist: 29 }, lit: 'cker', look: {}, scene: 'cnn',
    fig: "Sebuah tepi ditemukan oleh kernel",
  },
  {
    kicker: "A4.3 · IB Computer Science HL", title: "Pembelajaran penguatan", sub: "agen, imbalan, kebijakan",
    body: `
      <p class="lede">Dalam <b>pembelajaran penguatan</b>, sebuah <b>agen</b> bertindak dalam sebuah <b>lingkungan</b>, berpindah antar-<b>keadaan</b> dan menerima <b>hadiah</b>. Tidak ada yang memberi jawaban benar; agen mempelajari sebuah <b>kebijakan</b> (tindakan yang diambil pada setiap keadaan) yang memberi hadiah terbanyak dari waktu ke waktu.</p>
      <p><b>Q-learning</b> menyimpan tabel Q(s, a): hadiah masa depan yang diharapkan dari tindakan a pada keadaan s. Setelah setiap langkah, ia menggeser entri ke arah hadiah ditambah nilai terbaik terdiskon dari keadaan berikutnya:</p>
      ${code(["Q[s][a] += alpha * (r + gamma * max(Q[s2]) - Q[s][a])"])}
      <p>Di sini α = ${Q.a}, γ = ${Q.g}, dan mencapai sel ${Q.goal} memberi ${Q.r}. Episode 1: Q(2, kanan) = 0 + ${Q.a} × (${Q.r} − 0) = ${f2(Q.hist[0].Q[2][1])}. Episode 2: Q(1, kanan) = ${Q.a} × (0 + ${Q.g} × ${f2(Q.hist[0].Q[2][1])}) = ${f2(Q.hist[1].Q[1][1])}. Nilai menyebar mundur satu sel per episode; setelah ${Q.episodes} episode Q(·, kanan) = ${Q.hist[Q.episodes - 1].Q.slice(0, Q.goal).map(q => f2(q[1])).join(', ')}.</p>
      <p>Kebijakan serakah (greedy) memilih Q yang lebih besar pada setiap keadaan: ke kanan, di mana-mana. Agen nyata menyeimbangkan <b>eksplorasi</b> (mencoba tindakan) dengan <b>eksploitasi</b> (memakai apa yang sudah diketahui), misalnya dengan bertindak acak pada sebagian ε dari waktu.</p>`,
    cam: { target: [ST.rl, 0.4, 0], az: -8, el: 6, dist: 31 }, lit: 'rlq', look: {}, scene: 'rl',
    fig: "Nilai menyebar kembali dari sebuah imbalan",
  },
  {
    kicker: "A4.3 · IB Computer Science HL", title: "Algoritma genetika", sub: "pencarian dengan seleksi, persilangan, dan mutasi",
    body: `
      <p class="lede"><b>Algoritma genetika</b> mencari solusi yang baik dengan meniru evolusi. Solusi kandidat dikodekan (di sini sebagai untai ${Ga.bits} bit) dan dinilai oleh sebuah <b>fungsi kebugaran</b> (di sini sekadar banyaknya angka 1, terbaik ${Ga.bits}).</p>
      <ol><li><b>Seleksi</b>: individu yang lebih bugar lebih mungkin menjadi induk (di sini yang lebih bugar dari dua yang dipilih acak).</li>
        <li><b>Persilangan</b> (crossover): anak mengambil bagian awal dari satu induk dan bagian akhir dari induk lain. ${bits(Ga.ex.p1)} dan ${bits(Ga.ex.p2)} yang dipotong setelah bit ${Ga.ex.cut} menghasilkan ${bits(Ga.ex.child)}.</li>
        <li><b>Mutasi</b>: setiap bit berbalik dengan peluang kecil (1 dari ${Ga.bits}), menambah keragaman. Di sini bit ${Ga.ex.flips.map(i => i + 1).join(' and ')} berbalik: ${bits(Ga.ex.mut)}, kebugaran ${Ga.fit(Ga.ex.mut)}.</li>
        <li>Ulangi dengan <b>generasi</b> baru; individu terbaik dipertahankan (elitisme).</li></ol>
      ${tbl(['generation', ...Ga.best.map((_, i) => i + 1)], [['best', ...Ga.best], ['mean', ...Ga.mean.map(f2)]])}
      <p>Algoritma genetika cocok untuk masalah dengan ruang pencarian yang sangat besar dan tanpa kemiringan yang bisa diikuti (jadwal, rute, rancangan). Algoritma ini memberi jawaban yang baik, bukan yang pasti terbaik, dan bergantung pada fungsi kebugaran yang dipilih dengan baik.</p>`,
    cam: { target: [ST.ga - 0.4, 0.2, 0], az: -8, el: 6, dist: 25 }, lit: 'gpop', look: {}, scene: 'ga',
    fig: "Populasi yang berevolusi",
  },
];

const n = (s, k) => M.U(s, k);
export const PLATES = {
  tnodes: { text: "Neuron: masing-masing menjumlahkan masukan terbobotnya dan menerapkan aktivasi.", facts: () => [['layers', '2 – 2 – 1']] },
  tlinks: { text: "Koneksi: masing-masing mengalikan nilai yang dibawanya dengan bobotnya.", facts: () => [['weights', 6], ['biases', 3]] },
  craw: { text: "Baris survei seperti yang dimasukkan, sebelum dan sesudah pembersihan.", facts: () => [['raw', M.RAW.length], ['kept', C.out.length], ['corrected', C.fixed]] },
  crules: { text: "Aturan pembersihan, diterapkan berurutan.", facts: () => [['duplicates', 1], ['units', 1], ['impossible', 1], ['missing', 1]] },
  sraw: { text: "Tinggi badan dalam sentimeter.", facts: () => [['min', S.min], ['max', S.max], ['mean', f2(S.mean)]] },
  smm: { text: "Min–maks: (x − min) ÷ (maks − min).", facts: () => C.out.map((r, i) => [r.name, f3(S.mm[i])]) },
  sz: { text: "Skor z: (x − rata-rata) ÷ σ.", facts: () => C.out.map((r, i) => [r.name, mn(f2(S.z[i]))]) },
  ppts: { text: "Delapan titik dengan dua fitur berkorelasi.", facts: () => [['mean', `(${f2(P.mx)}, ${f2(P.my)})`]] },
  paxis: { text: "Komponen utama pertama: arah varians terbesar.", facts: () => [['angle', `${f1(P.deg)}°`], ["varians yang dipertahankan", pc(P.kept)]] },
  pproj: { text: "Setiap titik diganti dengan satu bilangan: posisinya di sepanjang sumbu.", facts: () => P.score.slice(0, 4).map((v, i) => [`point ${i + 1}`, mn(f2(v))]) },
  rpts: { text: "Jam berlatih dan nilai ujian.", facts: () => [['students', R.x.length], ["rata-rata nilai", f2(R.my)]] },
  rline: { text: "Garis kuadrat terkecil.", facts: () => [['intercept', f2(R.a)], ['slope', f3(R.b)]] },
  rres: { text: "Residu (merah) dibandingkan dengan simpangan dari rata-rata (biru).", facts: () => [["SS res", f2(R.ssr)], ["SS tot", f2(R.sst)], ['r²', f3(R.r2)]] },
  kpts: { text: "Pelanggan latih, diskalakan ke 0–1 pada setiap fitur.", facts: () => K.train.map((t, i) => [K.names[i], `${t[0]}, ${money(t[1])}`]) },
  kq: { text: "Pelanggan yang akan diklasifikasikan.", facts: () => [['age', K.q[0]], ['income', money(K.q[1])]] },
  knear: { text: "Tetangga terdekat yang menentukan (k = 1).", facts: s => { const m = M.knnAt(n(s, 'knn')); return [['features', m.s > 0.5 ? 'scaled' : 'raw'], ['nearest', K.names[m.near]]]; } },
  troot: { text: "Pertanyaan dengan ketakmurnian Gini terbobot terendah.", facts: () => [["Gini akar", f2(T.root)], ["setelah pemisahan", f3(sp[T.best].w)]] },
  tleaves: { text: "Daun: masing-masing memprediksi kelas mayoritasnya.", facts: () => [['yes', T.leafY ? 'pass' : 'fail'], ['no', T.leafN ? 'pass' : 'fail'], ['right', `${T.right}/${T.rows.length}`]] },
  trows: { text: "Siswa latih, diarahkan menuruni pohon.", facts: () => [['passed', T.pass], ['failed', T.rows.length - T.pass]] },
  kmpts: { text: "Titik tak berlabel, diwarnai menurut sentroid terdekatnya.", facts: () => [['points', Km.pts.length]] },
  kmcent: { text: "Sentroid: masing-masing bergerak ke rata-rata titik-titiknya.", facts: s => { const t = Km.it[Math.min(Km.n - 1, M.kmAt(n(s, 'kmeans')).k + 1)]; return t.c.map((c, k) => [`centroid ${k + 1}`, `(${c.map(f2).join(', ')})`]); } },
  cmcells: { text: "Kelas aktual menurut kelas prediksi.", facts: () => [['accuracy', pc(Cm.acc)], ['precision', pc(Cm.prec)], ['recall', pc(Cm.rec)]] },
  cmpeople: { text: "Orang yang dites: yang merah memiliki kondisi tersebut.", facts: () => [['tested', Cm.n], ['positive', Cm.pos]] },
  ppoints: { text: "Empat contoh AND.", facts: () => Pe.data.map(d => [`(${d[0]}, ${d[1]})`, d[2]]) },
  pline: { text: "Tempat w1·x1 + w2·x2 + b = 0.", facts: s => { const h = Pe.hist[M.percAt(n(s, 'perc')).k]; return [['w1', f1(h.w[0])], ['w2', f1(h.w[1])], ['b', mn(f1(h.b))]]; } },
  nnodes: { text: "Neuron dan nilainya untuk masukan (1, 2).", facts: () => [['hidden', N.h.join(', ')], ['output', f3(N.y)]] },
  nlinks: { text: "Bobot tiap koneksi.", facts: () => [["masukan → tersembunyi", N.W1.flat().map(mn).join(', ')], ["tersembunyi → keluaran", N.W2.map(mn).join(', ')]] },
  gcurve: { text: "Kerugian untuk setiap nilai bobot.", facts: () => [['minimum', "w = 3, L = 1"]] },
  gball: { text: "Bobot saat ini, menuruni lereng.", facts: s => { const k = M.gdAt(n(s, 'gd')).k; return [['w', mn(G.ws[k])], ['loss', G.Ls[k]]]; } },
  cimg: { text: "Gambar skala abu-abu 6 × 6: nilai rendah gelap, nilai tinggi terang.", facts: () => [['pixels', 36]] },
  cker: { text: "Kernel: kalikan 9 piksel di bawahnya dengan bobotnya lalu jumlahkan.", facts: () => [['weights', "−1 0 +1 di setiap baris"]] },
  cfm: { text: "Peta fitur: besar di tempat tepi berada.", facts: () => [['size', '4 × 4'], ['largest', Math.max(...Cn.fm.flat())]] },
  cpool: { text: "Max pooling 2 × 2.", facts: () => [['values', Cn.pool.flat().join(', ')]] },
  rlcells: { text: "Koridor: keadaan 0 sampai 3.", facts: () => [["imbalan di tujuan", Q.r]] },
  rlagent: { text: "Agen, menjelajah dengan bergerak ke kanan.", facts: s => [['episode', M.rlAt(n(s, 'rl')).e + 1]] },
  rlq: { text: "Q(s, kanan) yang dipelajari sejauh ini.", facts: s => M.qAfter(M.rlAt(n(s, 'rl')).k).slice(0, Q.goal).map((v, i) => [`Q(${i}, right)`, f2(v)]) },
  gpop: { text: "Populasi: setiap baris adalah untai bit kandidat.", facts: s => { const g = M.gaAt(n(s, 'ga')).g; return [['generation', g + 1], ['best', Ga.best[g]]]; } },
  gfit: { text: "Kebugaran: banyaknya bit 1.", facts: s => { const g = M.gaAt(n(s, 'ga')).g; return [['mean', f2(Ga.mean[g])]]; } },
};
