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
    kicker: "Bab 13 · IB Sains Komputer HL", title: "Model pembelajaran mesin", sub: "menyediakan data, memilih model, menilainya",
    body: `
      <p class="lede">Model hanya sebaik data yang dipelajarinya dan kaedah yang memadankannya. Bab ini membongkar kedua-duanya: cara data mentah dibersihkan dan diskalakan, dan cara keluarga model utama sebenarnya mengira jawapannya.</p>
      <p>Rajah ialah rangkaian neural yang sangat kecil: dua input, dua neuron tersembunyi dan satu output. Isyarat bergerak ke hadapan melalui sambungan berpemberat; satu neuron tersembunyi mengaktif dan satu lagi senyap. Pada akhir bab ini anda akan mengira hantaran itu dengan tangan.</p>
      <p>Bab ini untuk IB Computer Science A4.2 dan A4.3 (HL): prapemprosesan data, dan pendekatan pembelajaran mesin daripada regresi hingga algoritma genetik. Setiap set data adalah hipotetik dan cukup kecil untuk disemak dengan kalkulator; kod dalam Python, dengan Java dinyatakan di mana ia berbeza.</p>`,
    cam: { target: [ST.title, -0.2, 0], az: -8, el: 6, dist: 31 }, lit: 'tlinks', look: {}, scene: 'title',
    fig: "Satu isyarat bergerak ke hadapan",
  },
  {
    kicker: "A4.2 · IB Sains Komputer HL", title: "Membersihkan data", sub: "sampah masuk, sampah keluar",
    body: `
      <p class="lede">Data sebenar datang dengan ralat. <b>Pembersihan data</b> mencari dan membetulkannya sebelum latihan, kerana model mempelajari apa-apa sahaja yang ada dalam data, termasuk kesilapan.</p>
      <p>${M.RAW.length} baris tinjauan dalam rajah mempunyai empat masalah lazim, dibetulkan oleh empat peraturan mengikut turutan:</p>
      <ol><li><b>Pendua</b>: baris 4 mengulang baris 1 dengan tepat, jadi ia akan mengira Ana dua kali. Dibuang.</li>
      <li><b>Unit tidak konsisten</b>: ketinggian Ben ialah 1.72, dalam meter; setiap ketinggian lain dalam sentimeter. Ditukar kepada ${C.rows[1].h}.</li>
      <li><b>Nilai mustahil (outlier)</b>: umur Dee, 160, ialah kesilapan menaip. Baris itu dibuang untuk disemak; meneka umur sebenar akan mereka-reka data.</li>
      <li><b>Nilai hilang</b>: umur Cai kosong. Ia diisi dengan min umur yang sah, (${C.out.filter((r, i) => r.name !== 'Cai').map(r => r.age).join(' + ')}) ÷ 3 = ${C.fill}. Ini ialah <b>imputasi</b>; alternatifnya ialah membuang baris itu.</li></ol>
      <p>Hasilnya: ${C.out.length} baris, ${C.dropped} dibuang dan ${C.fixed} dibetulkan. Langkah pembersihan lain: membetulkan teks yang tidak konsisten (“NY”, “New York”), membuang medan yang tidak relevan, dan menyemak bahawa label betul.</p>`,
    cam: { target: [ST.clean + 0.6, 0.0, 0], az: -8, el: 6, dist: 27 }, lit: 'craw', look: {}, scene: 'clean',
    fig: "Empat peraturan, enam baris",
  },
  {
    kicker: "A4.2 · IB Sains Komputer HL", title: "Normalisasi dan penstandardan", sub: "meletakkan ciri pada skala yang sama",
    body: `
      <p class="lede">Ciri yang diukur dalam unit berbeza mempunyai julat yang sangat berbeza. Banyak algoritma (k-NN, k-means, rangkaian neural, penurunan kecerunan) menganggap nombor besar sebagai kesan besar, jadi ciri diskalakan semula dahulu.</p>
      <p><b>Normalisasi min–maks</b> memetakan nilai terkecil kepada 0 dan terbesar kepada 1: x′ = (x − min) ÷ (maks − min). Ketinggian yang telah dibersihkan ${S.h.join(', ')} cm mempunyai min ${S.min} dan maks ${S.max}, jadi 165 bagi Ana menjadi (165 − ${S.min}) ÷ ${S.max - S.min} = ${f3(S.mm[0])}.</p>
      <p><b>Pemiawaian</b> memberi setiap ciri min 0 dan sisihan piawai 1: z = (x − min) ÷ σ. Di sini min ialah ${f2(S.mean)} dan σ = ${f3(S.sd)} (populasi), jadi skor-z Ana ialah (165 − ${f2(S.mean)}) ÷ ${f3(S.sd)} = ${mn(f2(S.z[0]))}.</p>
      ${tbl(['', 'height', 'min–max', 'z'], C.out.map((r, i) => [r.name, S.h[i], f3(S.mm[i]), mn(f2(S.z[i]))]))}
      <p>Min–maks mengekalkan julat tetap tetapi satu outlier memampatkan semua yang lain; pemiawaian menangani outlier dengan lebih baik. Kira min, maks, min purata dan σ pada data <i>latihan</i> sahaja, kemudian gunakan nombor yang sama pada data ujian.</p>
      ${code(["def min_max(xs):", "    lo, hi = min(xs), max(xs)", "    return [(x - lo) / (hi - lo) for x in xs]"])}`,
    cam: { target: [ST.scale, 0.0, 0], az: -8, el: 6, dist: 27 }, lit: 'sz', look: {}, scene: 'scale',
    fig: "Satu set ketinggian, tiga skala",
  },
  {
    kicker: "A4.2 · IB Sains Komputer HL", title: "Pemilihan ciri dan pengurangan dimensi", sub: "input yang lebih sedikit dan lebih baik",
    body: `
      <p class="lede">Lebih banyak ciri tidak selalu lebih baik. Ciri yang tidak relevan menambah hingar, dan setiap dimensi tambahan memerlukan lebih banyak data untuk diisi: <b>sumpahan dimensi</b>.</p>
      <p><b>Pemilihan ciri</b> mengekalkan subset ciri asal: yang berkorelasi dengan label, atau yang pembuangannya paling kurang menjejaskan ketepatan. Ciri yang dikekalkan mengekalkan maknanya, jadi model kekal boleh dijelaskan.</p>
      <p><b>Pengurangan dimensi</b> membina ciri baharu daripada yang lama. <b>Analisis komponen prinsipal</b> (PCA) mencari arah yang data paling banyak berubah. ${P.pts.length} titik dalam rajah berkorelasi kuat; komponen prinsipal pertama menunjuk pada ${f1(P.deg)}° dan membawa ${f3(P.l1)} daripada jumlah varians ${f3(P.l1 + P.l2)}: <b>${pc(P.kept)}</b>. Menggantikan setiap titik dengan kedudukannya di sepanjang paksi itu (daripada ${mn(f2(P.score[0]))} hingga ${f2(P.score[P.score.length - 1])}) menukarkan dua ciri kepada satu, dan hanya kehilangan jarak pendek yang dilukis dengan dakwat.</p>
      <p>Kosnya: komponen prinsipal ialah campuran ciri, lebih sukar dijelaskan daripada “jam belajar”.</p>`,
    cam: { target: [ST.pca, 0.0, 0], az: -8, el: 6, dist: 25 }, lit: 'paxis', look: {}, scene: 'pca',
    fig: "Dua ciri pada satu paksi",
  },
  {
    kicker: "A4.3 · IB Sains Komputer HL", title: "Regresi linear", sub: "satu garis, dan berapa banyak yang diterangkannya",
    body: `
      <p class="lede"><b>Regresi linear</b> meramal nombor dengan garis lurus, y = a + b·x, dipilih untuk menjadikan jumlah kuasa dua <b>reja</b> (sebenar − ramalan) sekecil mungkin: kuasa dua terkecil.</p>
      ${tbl(['hours', ...R.x], [['score', ...R.y]])}
      <p>Bagi data ini b = Σ(x − x̄)(y − ȳ) ÷ Σ(x − x̄)² = ${f3(R.b)} dan a = ȳ − b·x̄ = ${f2(R.my)} − ${f3(R.b)} × ${R.mx} = ${f2(R.a)}. Setiap jam tambahan menambah kira-kira ${f1(R.b)} markah.</p>
      <p>Sejauh mana baik garis itu? Bandingkan ralat kuasa duanya dengan ralat jika hanya min diramalkan setiap kali. <b>r²</b> = 1 − SS<sub>res</sub> ÷ SS<sub>tot</sub> = 1 − ${f2(R.ssr)} ÷ ${f2(R.sst)} = <b>${f3(R.r2)}</b>: garis itu menerangkan ${pc(R.r2)} variasi dalam skor. <b>Min ralat kuasa dua</b> ialah ${f2(R.ssr)} ÷ ${R.x.length} = ${f3(R.mse)}.</p>
      <p>r² hampir 1 pada data latihan tidak mencukupi: semak ralat pada set ujian, dan ingat bahawa garis tidak dapat memadankan hubungan melengkung walau sebanyak mana data yang diperolehnya.</p>`,
    cam: { target: [ST.reg, 0.0, 0], az: -8, el: 6, dist: 25 }, lit: 'rres', look: {}, scene: 'reg',
    fig: "Reja berbanding min",
  },
  {
    kicker: "A4.3 · IB Sains Komputer HL", title: "k jiran terdekat", sub: "dan mengapa penskalaan mengubah jawapan",
    body: `
      <p class="lede"><b>k-NN</b> mengelaskan contoh baharu mengikut label majoriti k contoh latihan yang paling dekat dengannya. Ia tidak mempunyai fasa latihan (ia ialah <b>pelajar malas</b>); semua kerja ialah mengukur jarak, jadi skala setiap ciri penting.</p>
      ${tbl(['', 'age', 'income', 'bought?'], K.train.map((t, i) => [K.names[i], t[0], money(t[1]), K.lab[t[2]]]))}
      <p>Seorang pelanggan baharu berumur ${K.q[0]} tahun dengan pendapatan ${money(K.q[1])}. Dengan k = 1 dan ciri mentah, pendapatan mendominasi: yang terdekat ialah ${K.names[K.nRaw]} pada kira-kira ${money(Math.round(K.raw[K.nRaw]))}, walaupun ${K.names[K.nRaw]} berumur ${K.train[K.nRaw][0]} tahun. Ramalan: ${K.lab[K.train[K.nRaw][2]]}.</p>
      <p>Selepas penskalaan min–maks setiap ciri pada data latihan, pelanggan baharu berada pada (${f3(K.qs[0])}, ${f3(K.qs[1])}) dan jaraknya ialah ${K.scd.map((d, i) => `${K.names[i]} ${f3(d)}`).join(', ')}. Yang terdekat kini ${K.names[K.nSc]}: ramalan <b>${K.lab[K.train[K.nSc][2]]}</b>.</p>
      <p>Pilih k melalui ujian: k = 1 mengikut hingar; k yang besar mengaburkan sempadan sebenar. k ganjil mengelakkan seri antara dua kelas.</p>`,
    cam: { target: [ST.knn, 0.2, 0], az: -8, el: 6, dist: 25 }, lit: 'knear', look: {}, scene: 'knn',
    fig: "Tanpa skala, kemudian berskala",
  },
  {
    kicker: "A4.3 · IB Sains Komputer HL", title: "Pokok keputusan", sub: "soalan yang dipilih mengikut ketakmurnian",
    body: `
      <p class="lede"><b>Pokok keputusan</b> mengelaskan dengan bertanya soalan ya/tidak tentang ciri, satu pada setiap nod, sehingga sampai ke daun yang memberi jawapan. Ia mudah dibaca dan dijelaskan.</p>
      <p>Untuk memilih soalan, algoritma mengukur sejauh mana bercampurnya setiap kumpulan. <b>Ketakmurnian Gini</b> = 1 − Σ p², dengan p ialah pecahan setiap kelas: 0 bagi kumpulan tulen, 0.5 bagi pembahagian 50/50 dua kelas.</p>
      <p>${T.rows.length} pelajar: ${T.pass} lulus, ${T.rows.length - T.pass} gagal. Gini akar = 1 − 0.6² − 0.4² = ${f2(T.root)}.</p>
      <ul><li><b>${T.feats[0]}?</b> ya: ${sp[0].y.length} pelajar, Gini ${f3(sp[0].gy)}; tidak: ${sp[0].n.length}, Gini ${f3(sp[0].gn)}. Berwajaran: ${sp[0].y.length / 10} × ${f3(sp[0].gy)} + ${sp[0].n.length / 10} × ${f3(sp[0].gn)} = <b>${f3(sp[0].w)}</b>.</li>
      <li><b>${T.feats[1]}?</b> ya: ${sp[1].y.length}, Gini ${f3(sp[1].gy)}; tidak: ${sp[1].n.length}, Gini ${f3(sp[1].gn)}. Berwajaran: <b>${f3(sp[1].w)}</b>.</li></ul>
      <p>Ketakmurnian berwajaran yang lebih rendah menang: akar bertanya “${T.feats[T.best]}?”. Setiap daun meramal majoritinya, yang betul bagi ${T.right} daripada ${T.rows.length} pelajar latihan. Menumbuhkan pokok sehingga setiap daun tulen akan memadankan hingar (terlebih padan), jadi pokok dihadkan kedalamannya atau dicantas.</p>`,
    cam: { target: [ST.tree, 0.4, 0], az: -8, el: 6, dist: 29 }, lit: 'troot', look: {}, scene: 'tree',
    fig: "Sepuluh pelajar, satu soalan",
  },
  {
    kicker: "A4.3 · IB Sains Komputer HL", title: "Pengklusteran k-means", sub: "tugaskan, alih, ulang",
    body: `
      <p class="lede"><b>k-means</b> tidak diselia: diberi titik tanpa label dan nombor k, ia mencari k kumpulan.</p>
      <ol><li>Letakkan k sentroid (di sini sengaja diletakkan dengan buruk: di (${Km.c0[0].join(', ')}) dan (${Km.c0[1].join(', ')})).</li>
      <li><b>Umpuk</b> setiap titik kepada sentroid yang terdekat.</li>
      <li><b>Kemas kini</b>: gerakkan setiap sentroid ke min titiknya.</li>
      <li>Ulang sehingga tiada umpukan yang berubah.</li></ol>
      ${tbl(['iteration', "sentroid 1", "sentroid 2", "hasil tambah jarak kuasa dua"], Km.it.map((t, i) => [i + 1, `(${t.c[0].map(v => +v.toFixed(2)).join(', ')})`, `(${t.c[1].map(v => +v.toFixed(2)).join(', ')})`, f2(t.sse)]))}
      <p>Selepas kemas kini pertama, sentroid 2 berada di antara kumpulan; satu pusingan lagi memisahkannya, dan umpukan ketiga tidak mengubah apa-apa, jadi ia berhenti. Jumlah jarak kuasa dua jatuh pada setiap pusingan.</p>
      <p>k-means memerlukan k terlebih dahulu (cuba beberapa dan cari “siku” pada ralat), bergantung pada sentroid permulaan, dan memerlukan ciri yang diskalakan.</p>`,
    cam: { target: [ST.kmeans, 0.0, 0], az: -8, el: 6, dist: 25 }, lit: 'kmcent', look: {}, scene: 'kmeans',
    fig: "Sentroid mencari kluster",
  },
  {
    kicker: "A4.3 · IB Sains Komputer HL", title: "Menilai sebuah pengelas", sub: "ketepatan sahaja tidak mencukupi",
    body: `
      <p class="lede">Ujian saringan dijalankan ke atas ${Cm.n} orang, ${Cm.pos} daripadanya mempunyai keadaan itu. <b>Matriks kekeliruan</b> mengira setiap gabungan kelas sebenar dan kelas ramalan:</p>
      ${tbl(['', "diramal +", "diramal −"], [["sebenar +", `TP ${Cm.tp}`, `FN ${Cm.fn}`], ["sebenar −", `FP ${Cm.fp}`, `TN ${Cm.tn}`]])}
      <ul><li><b>Ketepatan</b> = (TP + TN) ÷ jumlah = ${Cm.tp + Cm.tn} ÷ ${Cm.n} = ${pc(Cm.acc)}.</li>
      <li><b>Kepersisan</b> = TP ÷ (TP + FP) = ${Cm.tp} ÷ ${Cm.tp + Cm.fp} = ${pc(Cm.prec)}: daripada yang ditandakan, berapa yang benar-benar mengalaminya.</li>
      <li><b>Dapatan semula</b> = TP ÷ (TP + FN) = ${Cm.tp} ÷ ${Cm.pos} = ${pc(Cm.rec)}: daripada yang mengalaminya, berapa yang ditemui.</li>
      <li><b>F1</b> = 2PR ÷ (P + R) = ${f3(Cm.f1)}, satu nombor yang mengimbangi kedua-duanya.</li></ul>
      <p>Perangkapnya: “model” yang berkata <i>tidak</i> kepada semua orang mendapat ketepatan ${pc(Cm.lazy)}, lebih baik daripada ujian ini, sedangkan ia tidak menemui sesiapa. Dengan kelas yang tidak seimbang, lihat kepersisan dan dapatan semula. Yang mana lebih penting bergantung pada kos setiap ralat: terlepas penyakit (FN) atau penggera palsu (FP).</p>`,
    cam: { target: [ST.conf, 0.0, 0], az: -8, el: 6, dist: 25 }, lit: 'cmcells', look: {}, scene: 'conf',
    fig: "Seratus orang dikelaskan",
  },
  {
    kicker: "A4.3 · IB Sains Komputer HL", title: "Perceptron", sub: "satu neuron yang belajar daripada kesilapannya",
    body: `
      <p class="lede"><b>Perceptron</b> mengira hasil tambah berwajaran inputnya ditambah pincang dan mengeluarkan 1 jika hasil tambahnya positif, jika tidak 0 (<b>pengaktifan</b> langkah). Sempadan keputusannya w₁x₁ + w₂x₂ + b = 0 ialah garis lurus.</p>
      <p>Ia belajar dengan membetulkan ralat: bagi setiap contoh, jika output y salah, setiap pemberat bergerak sebanyak kadar pembelajaran × (sasaran − y) × input:</p>
      ${code(["w = [0.0, 0.0]; b = 0.0; lr = 0.1", "for x, t in data:", "    y = 1 if w[0]*x[0] + w[1]*x[1] + b > 0 else 0", "    w[0] += lr * (t - y) * x[0]", "    w[1] += lr * (t - y) * x[1]", "    b    += lr * (t - y)"])}
      <p>Mempelajari AND daripada pemberat sifar, ralat pertama ialah (1, 1), yang mengeluarkan 0: setiap pemberat naik 0.1. Selepas ${Pe.updates} kemas kini dalam ${Pe.epochs} laluan, w = (${Pe.w.join(', ')}) dan b = ${mn(Pe.b)} mengelaskan kesemua empat: hanya (1, 1) memberi hasil tambah positif, ${f1(Pe.w[0] + Pe.w[1] + Pe.b)}.</p>
      <p>Satu perceptron hanya boleh mengasingkan kelas dengan garis lurus. XOR (1 apabila tepat satu input ialah 1) tidak boleh diasingkan dengan cara itu; ia memerlukan lapisan tersembunyi.</p>`,
    cam: { target: [ST.perc, 0.3, 0], az: -8, el: 6, dist: 24 }, lit: 'pline', look: {}, scene: 'perc',
    fig: "Satu sempadan digerakkan oleh ralat",
  },
  {
    kicker: "A4.3 · IB Sains Komputer HL", title: "Rangkaian neural", sub: "lapisan, pemberat dan pengaktifan",
    body: `
      <p class="lede"><b>Rangkaian neural</b> menyusun neuron dalam lapisan: <b>lapisan input</b>, satu atau lebih <b>lapisan tersembunyi</b>, dan <b>lapisan output</b>. Setiap neuron mengira z = Σ wᵢxᵢ + b dan menghantarnya melalui <b>fungsi pengaktifan</b>.</p>
      <p>Pengaktifan menambah lengkungan yang membolehkan rangkaian memadankan lengkung: <b>ReLU</b>(z) = max(0, z) dalam lapisan tersembunyi; <b>sigmoid</b> σ(z) = 1 ÷ (1 + e<sup>−z</sup>) memampatkan output kepada 0–1, dibaca sebagai kebarangkalian. Tanpanya, sebarang bilangan lapisan runtuh menjadi satu garis lurus.</p>
      <p>Hantaran ke hadapan bagi input (${N.x.join(', ')}):</p>
      <ul><li>Tersembunyi 1: ${N.W1[0][0]} × ${N.x[0]} + ${N.W1[0][1]} × ${N.x[1]} + ${N.b1[0]} = ${N.z1[0]}; ReLU memberi ${N.h[0]}.</li>
      <li>Tersembunyi 2: ${mn(N.W1[1][0])} × ${N.x[0]} + ${N.W1[1][1]} × ${N.x[1]} + ${N.b1[1]} = ${mn(N.z1[1])}; ReLU memberi ${N.h[1]}: ia kekal senyap.</li>
      <li>Output: ${N.W2[0]} × ${N.h[0]} + (${mn(N.W2[1])}) × ${N.h[1]} + (${mn(N.b2)}) = ${N.z2}; σ(${N.z2}) = <b>${f3(N.y)}</b>.</li></ul>
      <p>Rangkaian ini mempunyai ${2 * 2 + 2 + 2 + 1} parameter (6 pemberat, 3 pincang). Yang besar mempunyai berbilion; pembelajaran “mendalam” bermaksud banyak lapisan tersembunyi.</p>`,
    cam: { target: [ST.net, -0.2, 0], az: -8, el: 6, dist: 30 }, lit: 'nlinks', look: {}, scene: 'net',
    fig: "Hantaran ke hadapan, secara manual",
  },
  {
    kicker: "A4.3 · IB Sains Komputer HL", title: "Penurunan kecerunan dan perambatan balik", sub: "bagaimana sebuah rangkaian belajar",
    body: `
      <p class="lede">Melatih bermaksud memilih pemberat yang menjadikan <b>kehilangan</b> (ralat pada data latihan) kecil. <b>Penurunan kecerunan</b> melakukannya langkah demi langkah: kira kecerunan kehilangan terhadap setiap pemberat, dan gerakkan pemberat itu sedikit ke bawah.</p>
      <p>Satu pemberat, kehilangan L(w) = (w − 3)² + 1, kecerunan 2(w − 3), kadar pembelajaran ${G.lr}, bermula pada w = ${mn(G.w0)}:</p>
      ${tbl(['step', ...G.ws.map((_, i) => i)], [['w', ...G.ws.map(mn)], ['loss', ...G.Ls]])}
      <p>Langkah pertama: kecerunan 2(−1 − 3) = −8, jadi w = −1 − ${G.lr} × (−8) = ${G.ws[1]}. Langkah mengecil apabila kecerunan mendatar berhampiran minimum. Kadar yang terlalu besar melampaui: dengan 1.1, w menjadi ${G.big.map(mn).join(' → ')} dan mencapah.</p>
      <p><b>Perambatan balik</b> mencari kecerunan bagi setiap pemberat dalam rangkaian sekali gus. Selepas hantaran ke hadapan, ralat output dihantar ke belakang lapisan demi lapisan; petua rantai menukarnya kepada bahagian kesalahan setiap pemberat, dan setiap pemberat mengambil satu langkah penurunan kecerunan. Mengulang pada banyak <b>epok</b> data latihan merendahkan kehilangan.</p>`,
    cam: { target: [ST.gd, 0.2, 0], az: -8, el: 6, dist: 25 }, lit: 'gball', look: {}, scene: 'gd',
    fig: "Langkah menuruni lengkung kehilangan",
  },
  {
    kicker: "A4.3 · IB Sains Komputer HL", title: "Rangkaian neural konvolusi", sub: "penapis yang mencari ciri dalam imej",
    body: `
      <p class="lede">Satu foto mempunyai berjuta-juta piksel; menyambungkan setiap satu ke setiap neuron memerlukan berbilion pemberat. <b>Rangkaian neural konvolusi</b> (CNN) sebaliknya menggelongsorkan penapis kecil (<b>inti</b>) merentas imej, menggunakan semula beberapa pemberat yang sama di mana-mana.</p>
      <p>Inti 3 × 3 dalam rajah mempunyai −1 pada lajur kirinya dan +1 pada lajur kanannya: ia bertindak balas apabila imej bertambah cerah dari kiri ke kanan, iaitu tepi menegak. Pada tetingkap pertama hasil tambahnya ialah ${Cn.fm[0][0]} (satu-satunya piksel bukan sifarnya, 1, berada di bawah +1); satu lajur ke kanan, ia mengangkangi tepi dan memberi ${Cn.fm[0][1]}.</p>
      <ul><li><b>Konvolusi</b>: 16 kedudukan tetingkap memberi <b>peta ciri</b> 4 × 4, kemudian ReLU.</li>
      <li><b>Pengumpulan</b> (pooling): pengumpulan maks 2 × 2 mengekalkan yang terbesar bagi setiap blok (${Cn.pool.flat().join(', ')}), mengecilkan peta dan bertoleransi terhadap anjakan kecil.</li>
      <li><b>Lapisan bersambung penuh</b> pada akhirnya menukarkan peta ciri akhir kepada skor kelas.</li></ul>
      <p>Inti tidak direka dengan tangan: ia ialah pemberat, dipelajari melalui perambatan balik. Lapisan awal mempelajari tepi, yang kemudian menggabungkannya menjadi bentuk dan objek. CNN menggerakkan pengecaman imej, imbasan perubatan dan persepsi kereta pandu sendiri.</p>`,
    cam: { target: [ST.cnn - 0.8, 0.0, 0], az: -8, el: 6, dist: 29 }, lit: 'cker', look: {}, scene: 'cnn',
    fig: "Satu tepi ditemui oleh sebuah kernel",
  },
  {
    kicker: "A4.3 · IB Sains Komputer HL", title: "Pembelajaran pengukuhan", sub: "ejen, ganjaran, dasar",
    body: `
      <p class="lede">Dalam <b>pembelajaran pengukuhan</b>, seorang <b>ejen</b> bertindak dalam sebuah <b>persekitaran</b>, bergerak antara <b>keadaan</b> dan menerima <b>ganjaran</b>. Tiada sesiapa yang memberi jawapan yang betul; ejen mempelajari <b>polisi</b> (tindakan yang diambil dalam setiap keadaan) yang memperoleh ganjaran paling banyak dari semasa ke semasa.</p>
      <p><b>Pembelajaran-Q</b> menyimpan jadual Q(s, a): ganjaran masa depan yang dijangka bagi tindakan a dalam keadaan s. Selepas setiap langkah ia menolak entri itu ke arah ganjaran ditambah nilai terbaik terdiskaun bagi keadaan seterusnya:</p>
      ${code(["Q[s][a] += alpha * (r + gamma * max(Q[s2]) - Q[s][a])"])}
      <p>Di sini α = ${Q.a}, γ = ${Q.g}, dan mencapai sel ${Q.goal} memberi ${Q.r}. Episod 1: Q(2, kanan) = 0 + ${Q.a} × (${Q.r} − 0) = ${f2(Q.hist[0].Q[2][1])}. Episod 2: Q(1, kanan) = ${Q.a} × (0 + ${Q.g} × ${f2(Q.hist[0].Q[2][1])}) = ${f2(Q.hist[1].Q[1][1])}. Nilai merebak balik satu sel setiap episod; selepas ${Q.episodes} episod Q(·, kanan) = ${Q.hist[Q.episodes - 1].Q.slice(0, Q.goal).map(q => f2(q[1])).join(', ')}.</p>
      <p>Polisi tamak memilih Q yang lebih besar dalam setiap keadaan: ke kanan, di mana-mana. Ejen sebenar mengimbangi <b>penerokaan</b> (mencuba tindakan) dengan <b>eksploitasi</b> (menggunakan apa yang diketahui), misalnya dengan bertindak secara rawak pada pecahan ε masa.</p>`,
    cam: { target: [ST.rl, 0.4, 0], az: -8, el: 6, dist: 31 }, lit: 'rlq', look: {}, scene: 'rl',
    fig: "Nilai merebak kembali daripada ganjaran",
  },
  {
    kicker: "A4.3 · IB Sains Komputer HL", title: "Algoritma genetik", sub: "carian melalui pemilihan, silang dan mutasi",
    body: `
      <p class="lede"><b>Algoritma genetik</b> mencari penyelesaian yang baik dengan meniru evolusi. Penyelesaian calon dikodkan (di sini sebagai rentetan ${Ga.bits} bit) dan dinilai oleh <b>fungsi kecergasan</b> (di sini hanya bilangan 1, terbaik ${Ga.bits}).</p>
      <ol><li><b>Pemilihan</b>: individu yang lebih cergas lebih berkemungkinan menjadi ibu bapa (di sini yang lebih cergas daripada dua yang dipilih secara rawak).</li>
      <li><b>Silang</b>: anak mengambil permulaan seorang ibu bapa dan akhiran yang lain. ${bits(Ga.ex.p1)} dan ${bits(Ga.ex.p2)} dipotong selepas bit ${Ga.ex.cut} memberi ${bits(Ga.ex.child)}.</li>
      <li><b>Mutasi</b>: setiap bit terbalik dengan kebarangkalian kecil (1 daripada ${Ga.bits}), menambah kepelbagaian. Di sini bit ${Ga.ex.flips.map(i => i + 1).join(' and ')} terbalik: ${bits(Ga.ex.mut)}, kecergasan ${Ga.fit(Ga.ex.mut)}.</li>
      <li>Ulang dengan <b>generasi</b> baharu; individu terbaik dikekalkan (elitisme).</li></ol>
      ${tbl(['generation', ...Ga.best.map((_, i) => i + 1)], [['best', ...Ga.best], ['mean', ...Ga.mean.map(f2)]])}
      <p>Algoritma genetik sesuai untuk masalah dengan ruang carian yang amat besar dan tiada kecerunan untuk diikuti (jadual waktu, laluan, reka bentuk). Ia memberi jawapan yang baik, bukan yang pasti terbaik, dan bergantung pada fungsi kecergasan yang dipilih dengan baik.</p>`,
    cam: { target: [ST.ga - 0.4, 0.2, 0], az: -8, el: 6, dist: 25 }, lit: 'gpop', look: {}, scene: 'ga',
    fig: "Satu populasi sedang berevolusi",
  },
];

const n = (s, k) => M.U(s, k);
export const PLATES = {
  tnodes: { text: "Neuron: setiap satu menjumlahkan inputnya yang berwajaran dan menggunakan pengaktifan.", facts: () => [['layers', '2 – 2 – 1']] },
  tlinks: { text: "Sambungan: setiap satu mendarab nilai yang dibawanya dengan pemberatnya.", facts: () => [['weights', 6], ['biases', 3]] },
  craw: { text: "Baris tinjauan seperti yang dimasukkan, sebelum dan selepas pembersihan.", facts: () => [['raw', M.RAW.length], ['kept', C.out.length], ['corrected', C.fixed]] },
  crules: { text: "Peraturan pembersihan, dikenakan mengikut urutan.", facts: () => [['duplicates', 1], ['units', 1], ['impossible', 1], ['missing', 1]] },
  sraw: { text: "Ketinggian dalam sentimeter.", facts: () => [['min', S.min], ['max', S.max], ['mean', f2(S.mean)]] },
  smm: { text: "Min–maks: (x − min) ÷ (maks − min).", facts: () => C.out.map((r, i) => [r.name, f3(S.mm[i])]) },
  sz: { text: "skor-z: (x − min) ÷ σ.", facts: () => C.out.map((r, i) => [r.name, mn(f2(S.z[i]))]) },
  ppts: { text: "Lapan titik dengan dua ciri berkorelasi.", facts: () => [['mean', `(${f2(P.mx)}, ${f2(P.my)})`]] },
  paxis: { text: "Komponen prinsipal pertama: arah varians terbesar.", facts: () => [['angle', `${f1(P.deg)}°`], ["varians dikekalkan", pc(P.kept)]] },
  pproj: { text: "Setiap titik digantikan dengan satu nombor: kedudukannya di sepanjang paksi.", facts: () => P.score.slice(0, 4).map((v, i) => [`point ${i + 1}`, mn(f2(v))]) },
  rpts: { text: "Jam berlatih dan skor ujian.", facts: () => [['students', R.x.length], ["min skor", f2(R.my)]] },
  rline: { text: "Garis kuasa dua terkecil.", facts: () => [['intercept', f2(R.a)], ['slope', f3(R.b)]] },
  rres: { text: "Reja (merah) berbanding sisihan daripada min (biru).", facts: () => [["SS res", f2(R.ssr)], ["SS tot", f2(R.sst)], ['r²', f3(R.r2)]] },
  kpts: { text: "Pelanggan latihan, diskalakan kepada 0–1 pada setiap ciri.", facts: () => K.train.map((t, i) => [K.names[i], `${t[0]}, ${money(t[1])}`]) },
  kq: { text: "Pelanggan yang hendak dikelaskan.", facts: () => [['age', K.q[0]], ['income', money(K.q[1])]] },
  knear: { text: "Jiran terdekat menentukan (k = 1).", facts: s => { const m = M.knnAt(n(s, 'knn')); return [['features', m.s > 0.5 ? 'scaled' : 'raw'], ['nearest', K.names[m.near]]]; } },
  troot: { text: "Soalan dengan ketakmurnian Gini berwajaran paling rendah.", facts: () => [["Gini akar", f2(T.root)], ["selepas pemisahan", f3(sp[T.best].w)]] },
  tleaves: { text: "Daun: setiap satu meramal kelas majoritinya.", facts: () => [['yes', T.leafY ? 'pass' : 'fail'], ['no', T.leafN ? 'pass' : 'fail'], ['right', `${T.right}/${T.rows.length}`]] },
  trows: { text: "Pelajar latihan, dihantar menuruni pokok.", facts: () => [['passed', T.pass], ['failed', T.rows.length - T.pass]] },
  kmpts: { text: "Titik tanpa label, diwarnakan mengikut sentroid terdekatnya.", facts: () => [['points', Km.pts.length]] },
  kmcent: { text: "Sentroid: setiap satu bergerak ke min titiknya.", facts: s => { const t = Km.it[Math.min(Km.n - 1, M.kmAt(n(s, 'kmeans')).k + 1)]; return t.c.map((c, k) => [`centroid ${k + 1}`, `(${c.map(f2).join(', ')})`]); } },
  cmcells: { text: "Kelas sebenar mengikut kelas ramalan.", facts: () => [['accuracy', pc(Cm.acc)], ['precision', pc(Cm.prec)], ['recall', pc(Cm.rec)]] },
  cmpeople: { text: "Orang yang diuji: yang merah mempunyai keadaan itu.", facts: () => [['tested', Cm.n], ['positive', Cm.pos]] },
  ppoints: { text: "Empat contoh AND.", facts: () => Pe.data.map(d => [`(${d[0]}, ${d[1]})`, d[2]]) },
  pline: { text: "Di mana w1·x1 + w2·x2 + b = 0.", facts: s => { const h = Pe.hist[M.percAt(n(s, 'perc')).k]; return [['w1', f1(h.w[0])], ['w2', f1(h.w[1])], ['b', mn(f1(h.b))]]; } },
  nnodes: { text: "Neuron dan nilainya bagi input (1, 2).", facts: () => [['hidden', N.h.join(', ')], ['output', f3(N.y)]] },
  nlinks: { text: "Pemberat bagi setiap sambungan.", facts: () => [["input → tersembunyi", N.W1.flat().map(mn).join(', ')], ["tersembunyi → output", N.W2.map(mn).join(', ')]] },
  gcurve: { text: "Kehilangan bagi setiap nilai pemberat.", facts: () => [['minimum', "w = 3, L = 1"]] },
  gball: { text: "Pemberat semasa, melangkah menuruni cerun.", facts: s => { const k = M.gdAt(n(s, 'gd')).k; return [['w', mn(G.ws[k])], ['loss', G.Ls[k]]]; } },
  cimg: { text: "Imej skala kelabu 6 × 6: nilai rendah gelap, nilai tinggi cerah.", facts: () => [['pixels', 36]] },
  cker: { text: "Inti: darabkan 9 piksel di bawahnya dengan pemberatnya dan tambah.", facts: () => [['weights', "−1 0 +1 dalam setiap baris"]] },
  cfm: { text: "Peta ciri: besar di tempat tepi berada.", facts: () => [['size', '4 × 4'], ['largest', Math.max(...Cn.fm.flat())]] },
  cpool: { text: "Pengumpulan maks 2 × 2.", facts: () => [['values', Cn.pool.flat().join(', ')]] },
  rlcells: { text: "Koridor: keadaan 0 hingga 3.", facts: () => [["ganjaran di matlamat", Q.r]] },
  rlagent: { text: "Ejen, meneroka dengan bergerak ke kanan.", facts: s => [['episode', M.rlAt(n(s, 'rl')).e + 1]] },
  rlq: { text: "Q(s, kanan) yang dipelajari setakat ini.", facts: s => M.qAfter(M.rlAt(n(s, 'rl')).k).slice(0, Q.goal).map((v, i) => [`Q(${i}, right)`, f2(v)]) },
  gpop: { text: "Populasi: setiap baris ialah rentetan bit calon.", facts: s => { const g = M.gaAt(n(s, 'ga')).g; return [['generation', g + 1], ['best', Ga.best[g]]]; } },
  gfit: { text: "Kecergasan: bilangan bit 1.", facts: s => { const g = M.gaAt(n(s, 'ga')).g; return [['mean', f2(Ga.mean[g])]]; } },
};
