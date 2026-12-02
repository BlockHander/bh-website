// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 2) => (x < -1e-12 ? '−' : '') + Math.abs(x).toFixed(n);
const pc = (x, n = 0) => `${(100 * x).toFixed(n)}%`;
const F = M.FEMUR, L = M.LS, C = M.CAT;
const A1 = L.a.toFixed(1), B2 = L.b.toFixed(2), R2 = L.r.toFixed(2), R3 = L.r.toFixed(3);
// the femur data, in two rows of seven pairs
const half = F.n / 2;
const femurTable = [0, half].map(o => `<table class="data"><tr><th>tulang paha (cm)</th>${F.x.slice(o, o + half).map(v => `<td>${v.toFixed(1)}</td>`).join('')}</tr><tr><th>tinggi badan (cm)</th>${F.y.slice(o, o + half).map(v => `<td>${v.toFixed(1)}</td>`).join('')}</tr></table>`).join('');
// the two-way table, with its totals
const twoWay = `<table class="data"><tr><th></th>${C.cols.map(c => `<th>${c}</th>`).join('')}<th>total</th></tr>
  ${C.rows.map((r, i) => `<tr><th>${r}</th>${C.n[i].map(v => `<td>${v}</td>`).join('')}<td>${M.ROWT[i]}</td></tr>`).join('')}
  <tr><th>total</th>${M.COLT.map(v => `<td>${v}</td>`).join('')}<td>${M.TOT}</td></tr></table>`;
const condTable = `<table class="data"><tr><th></th>${C.cols.map(c => `<th>${c}</th>`).join('')}</tr>
  ${C.rows.map((r, i) => `<tr><th>${r}</th>${M.COND[i].map(v => `<td>${pc(v)}</td>`).join('')}</tr>`).join('')}
  <tr><th>semua</th>${M.MARG.map(v => `<td>${pc(v)}</td>`).join('')}</tr></table>`;
const K = M.KINDS, XF = M.XFITS, XK = M.XP.keys;
const PRED = M.yhat(M.PRED.x), FAR = M.yhat(M.PRED.far);
const RX = F.x[M.RMAX], RY = F.y[M.RMAX], RYH = M.yhat(RX);
const LG = M.FIT_LOG, LA = LG.a.toFixed(3), LB = LG.b.toFixed(4);

export const PAGES = [
  {
    kicker: "Bab 2", title: "Menjelajahi data dua variabel", sub: "diagram pencar dan garis kuadrat terkecil",
    body: `
      <p class="lede">Dua hal diukur pada setiap individu: apakah yang satu memberi tahu kita tentang yang lain, dan seberapa besar?</p>
      <p>Ilmuwan forensik memperkirakan tinggi badan seseorang dari satu tulang saja. Gambar ini memplot panjang tulang paha (femur) terhadap tinggi badan untuk ${F.n} orang dewasa. Orang yang lebih tinggi memiliki tulang paha yang lebih panjang, dan titik-titiknya berada dekat suatu garis lurus.</p>
      <p>Garis yang mana? Sebuah garis percobaan melewati titik-titik itu dan meleset dari masing-masing sebesar <b>residual</b>, berwarna merah. Kuadratkan setiap residual (persegi merah) lalu jumlahkan luasnya. Saat garis percobaan berputar, luas totalnya berubah; <b>garis kuadrat terkecil</b> adalah garis yang membuatnya paling kecil: di sini <i>ŷ</i> = ${A1} + ${B2}<i>x</i>, dengan luas total ${M.SSE.toFixed(0)} cm².</p>
      <p>Bab ini dimulai dengan variabel kategorik (tabel dua arah, diagram batang, persentase bersyarat), lalu menjelaskan diagram pencar, mengukur asosiasi linear dengan <b>korelasi</b> <i>r</i>, mencocokkan dan memeriksa garis kuadrat terkecil, dan menanyakan apa pengaruh satu titik yang tidak biasa, atau sebuah kurva, terhadap garis itu.</p>`,
    cam: { target: [ST.fit - 0.2, 0.3, 0], az: -4, el: 4, dist: 54 }, lit: 'squares', look: {}, scene: 'fit',
    fig: "Garis kuadrat terkecil",
  },
  {
    kicker: '2.1', title: "Apakah variabelnya berhubungan?", sub: "pola, atau kebetulan?",
    body: `
      <p class="lede">Dua variabel <b>berasosiasi</b> ketika mengetahui nilai yang satu memberi tahu sesuatu tentang nilai yang lain.</p>
      <p>Statistika dimulai dengan pertanyaan tentang variasi. Apakah orang dewasa dengan tulang paha lebih panjang cenderung lebih tinggi? Apakah cara siswa berangkat ke sekolah bergantung pada tempat tinggalnya? Setiap pertanyaan memasangkan dua variabel yang diukur pada individu yang sama.</p>
      <p>Data selalu bervariasi, sehingga suatu pola bisa muncul hanya karena kebetulan. Gambar ini mengujinya. Di kiri adalah pasangan data yang asli, <i>r</i> = ${R2}. Di kanan, ${F.n} tinggi badan yang sama diacak di antara ${F.n} tulang paha yang sama, berulang kali. Pengacakan memutus hubungan yang sebenarnya, sehingga pola apa pun yang tersisa adalah kebetulan.</p>
      <p>Di bawah, korelasi dari masing-masing ${M.SHUF.k} pengacakan. Nilainya tersebar di sekitar 0, dan yang terjauh adalah ${f(M.SHUF_R[M.SHUF_R.map(Math.abs).indexOf(M.SHUF_MAX)])}. Nilai asli ${R2} berada di luar semuanya: kebetulan saja bukan penjelasan yang masuk akal untuk pola sekuat ini.</p>
      <p>Itulah penalaran seluruh mata pelajaran ini dalam bentuk mini: tanyakan apa yang akan dihasilkan oleh kebetulan saja, lalu lihat apakah data tampak seperti itu. Unit-unit berikutnya membuatnya tepat.</p>`,
    cam: { target: [ST.shuffle + 0.1, 0, 0], az: -3, el: 3, dist: 50 }, lit: 'shuffled', look: {}, scene: 'shuffle',
    fig: "Pasangan asli, dan yang diacak",
  },
  {
    kicker: '2.2', title: "Dua variabel kategorik", sub: "tabel dua arah dan diagram batang",
    body: `
      <p class="lede"><b>Tabel dua arah</b> menghitung individu pada setiap kombinasi dua variabel kategorik.</p>
      <p>${M.TOT} siswa ditanya di mana mereka tinggal dan bagaimana biasanya mereka berangkat ke sekolah:</p>
      ${twoWay}
      <p>Total di tepi adalah cacah <b>marginal</b>: masing-masing variabel sendiri. ${M.COLT[2]} dari ${M.TOT} siswa datang dengan mobil, apa pun tempat tinggalnya.</p>
      <p><b>Diagram batang berdampingan</b> (kiri) menggambar cacahnya. Mudah dibaca tetapi sulit dibandingkan ketika ukuran kelompok berbeda: ada ${M.ROWT[1]} siswa pinggiran kota tetapi hanya ${M.ROWT[2]} siswa desa, sehingga cacah menyesatkan.</p>
      <p><b>Diagram batang tersegmen</b> (kanan) mengatasinya: setiap kelompok adalah satu batang setinggi 100%, dibagi menurut proporsi siswanya sendiri. Siswa desa datang dengan mobil sebanyak ${pc(M.COND[2][2])} dari waktu ke waktu, siswa kota ${pc(M.COND[0][2])}. <b>Plot mosaik</b> (2.3) juga membuat lebar setiap batang sesuai dengan ukuran kelompoknya.</p>
      <p>Pilih variabel yang membagi batang berdasarkan pertanyaannya. Untuk membandingkan cara bepergian di tiap tempat, buat satu batang per tempat.</p>`,
    cam: { target: [ST.table - 7.6, 1.8, 0], az: -8, el: 8, dist: 48 }, lit: 'sideby', look: {}, scene: 'table',
    fig: "Frekuensi, dan proporsi",
  },
  {
    kicker: '2.3', title: "Gabungan, marginal, dan bersyarat", sub: "tiga jenis frekuensi relatif",
    body: `
      <p class="lede">Frekuensi relatif membagi sebuah frekuensi dengan suatu total. Total mana yang kamu pakai sebagai pembagi menentukan maknanya.</p>
      <ul>
        <li><b>Gabungan</b>: satu sel dibagi total tabel. ${C.n[2][2]} dari ${M.TOT} siswa tinggal di perdesaan dan datang dengan mobil: ${C.n[2][2]}/${M.TOT} = ${pc(M.JOINT[2][2], 1)}.</li>
        <li><b>Marginal</b>: total satu baris atau kolom dibagi total tabel. ${M.COLT[2]}/${M.TOT} = ${pc(M.MARG[2])} dari seluruh siswa datang dengan mobil.</li>
        <li><b>Bersyarat</b>: satu sel dibagi total baris atau kolomnya sendiri. Dari siswa perdesaan, ${C.n[2][2]}/${M.ROWT[2]} = ${pc(M.COND[2][2])} datang dengan mobil. Dari pengguna mobil, ${C.n[2][2]}/${M.COLT[2]} = ${pc(M.COLCOND[2][2], 1)} tinggal di perdesaan.</li>
      </ul>
      <p>Dua yang terakhir berbeda: 'dari siswa perdesaan, proporsi yang naik mobil' dan 'dari pengguna mobil, proporsi yang tinggal di perdesaan' dibagi dengan total yang berbeda. Baca kalimatnya untuk kelompok yang disebut setelah <i>dari</i>, atau setelah <i>diberikan</i>: total itulah penyebutnya.</p>
      <p><b>Plot mosaik</b> menunjukkan ketiganya sekaligus. Lebar tiap kolom adalah proporsi marginal tempat tinggalnya; tinggi tiap blok adalah proporsi bersyarat dalam tempat tinggal itu; jadi luas tiap blok adalah proporsi gabungan. Blok mobil di perdesaan adalah ${pc(M.JOINT[2][2], 1)} dari seluruh mosaik.</p>`,
    cam: { target: [ST.table + 2.6, 1.8, 0], az: 6, el: 8, dist: 46 }, lit: 'mosaic', look: {}, scene: 'table',
    fig: "Luas adalah proporsi gabungan",
  },
  {
    kicker: '2.3', title: "Asosiasi antara variabel kategorik", sub: "bandingkan distribusi bersyarat",
    body: `
      <p class="lede">Dua variabel kategorik berasosiasi jika distribusi bersyarat salah satunya berbeda di antara kategori variabel yang lain.</p>
      <p>Distribusi bersyarat cara berangkat untuk tiap tempat tinggal, dan untuk semua siswa secara bersama:</p>
      ${condTable}
      <p>Jika cara berangkat tidak bergantung pada tempat tinggal, setiap baris akan sama dengan baris 'semua', dan batang tersegmen akan terpotong pada tinggi yang sama. Ternyata tidak: proporsi pengguna mobil naik dari ${pc(M.COND[0][2])} di kota menjadi ${pc(M.COND[1][2])} di pinggiran kota dan ${pc(M.COND[2][2])} di perdesaan, sedangkan proporsi yang berjalan kaki atau bersepeda turun dari ${pc(M.COND[0][0])} menjadi ${pc(M.COND[2][0])}. Ada asosiasi antara tempat tinggal siswa dan cara mereka berangkat ke sekolah.</p>
      <p>Bandingkan <b>persentase</b>, bukan frekuensi. ${C.n[1][2]} pengguna mobil dari pinggiran kota lebih banyak daripada ${C.n[2][2]} dari perdesaan, tetapi proporsi siswa pinggiran kota yang naik mobil lebih kecil.</p>
      <p>Asosiasi dalam data bukan bukti sebab-akibat. Tinggal di perdesaan belum tentu menjadi penyebab langsung naik mobil: jarak ke sekolah, variabel yang tidak ada dalam tabel, mungkin menjelaskan sebagian besarnya. Bab 8 menguji apakah perbedaan seperti itu bisa terjadi karena kebetulan (uji χ²).</p>`,
    cam: { target: [ST.table - 3.1, 1.8, 0], az: -3, el: 6, dist: 34 }, lit: 'segmented', look: {}, scene: 'table',
    fig: "Apakah batangnya terbagi sama?",
  },
  {
    kicker: '2.4', title: "Diagram pencar", sub: "arah, bentuk, kekuatan, dan keunikan data",
    body: `
      <p class="lede"><b>Diagram pencar</b> menunjukkan dua variabel kuantitatif yang diukur pada individu yang sama, satu titik untuk tiap individu.</p>
      <p>Variabel <b>penjelas</b> diletakkan pada sumbu-<i>x</i>: variabel yang dapat menjelaskan atau memprediksi. Variabel <b>respons</b> diletakkan pada sumbu-<i>y</i>: hasilnya. Di sini panjang tulang paha menjelaskan tinggi badan.</p>
      ${femurTable}
      <p>Deskripsikan diagram pencar dengan empat ciri, sesuai konteks:</p>
      <ul>
        <li><b>Arah</b>: positif (<i>x</i> yang lebih besar disertai <i>y</i> yang lebih besar), negatif, atau tidak keduanya.</li>
        <li><b>Bentuk</b>: linear, melengkung, atau berkelompok.</li>
        <li><b>Kekuatan</b>: seberapa dekat titik-titik mengikuti bentuknya: kuat, sedang, atau lemah.</li>
        <li><b>Keunikan</b>: pencilan, celah, kelompok.</li>
      </ul>
      <p>Di sini: ada asosiasi linear positif yang kuat antara panjang tulang paha dan tinggi badan orang dewasa ini, tanpa pencilan yang jelas. Plot-plot kecil menunjukkan pola lain: pola negatif yang lebih lemah, kurva yang kuat, dan tanpa pola.</p>`,
    cam: { target: [ST.kinds - 3.5, 0.3, 0], az: -3, el: 3, dist: 62 }, lit: 'femur', look: {}, scene: 'kinds',
    fig: "Empat ciri yang dideskripsikan",
  },
  {
    kicker: '2.5', title: "Korelasi", sub: "kekuatan asosiasi linear, sebagai sebuah angka",
    body: `
      <p class="lede"><b>Korelasi</b> <i>r</i> mengukur arah dan kekuatan asosiasi linear antara dua variabel kuantitatif.</p>
      <div class="eq">${tex(String.raw`r = \frac{1}{n-1}\sum \left(\frac{x_i-\bar x}{s_x}\right)\left(\frac{y_i-\bar y}{s_y}\right)`)}</div>
      <p>Standarkan tiap variabel: <i>z<sub>x</sub></i> dan <i>z<sub>y</sub></i> menyatakan berapa simpangan baku suatu nilai berada dari rata-ratanya. Garis pada rata-rata membagi plot menjadi empat kuadran. Titik di kanan atas (atau kiri bawah) memiliki hasil kali positif <i>z<sub>x</sub>z<sub>y</sub></i>, berupa persegi panjang merah; kiri atas atau kanan bawah memiliki hasil kali negatif, berwarna biru.</p>
      <p>Jumlahkan luas bertandanya dan bagi dengan <i>n</i> − 1. Untuk tulang paha, ${F.n} hasil kali berjumlah ${M.PROD_SUM.toFixed(3)}, dan ${M.PROD_SUM.toFixed(3)}/${F.n - 1} = ${R3}. Hampir seluruh luas berwarna merah: asosiasi positif yang kuat.</p>
      <p><i>r</i> berada di antara −1 dan 1. Tandanya adalah arah; besarnya adalah kekuatan: mendekati ±1 titik-titik berada dekat garis, mendekati 0 tidak ada pola <i>linear</i>. Interpretasikan dalam konteks: <i>r</i> = ${R2} berarti ada asosiasi linear positif yang kuat antara panjang tulang paha dan tinggi badan.</p>
      <p>Pada ujian, cari <i>r</i> dengan kalkulator; pahami maknanya.</p>`,
    cam: { target: [ST.corr - 2.4, 0, 0], az: -3, el: 3, dist: 42 }, lit: 'products', look: {}, scene: 'corr',
    fig: "Menjumlahkan hasil kali",
  },
  {
    kicker: '2.5', title: "Apa yang tidak dikatakan r", sub: "hanya linear, sensitif terhadap pencilan, bukan sebab-akibat",
    body: `
      <p class="lede"><i>r</i> adalah ringkasan pola garis lurus. Selalu lihat diagram pencar terlebih dahulu.</p>
      <ul>
        <li><b>Hanya linear.</b> Plot merah memiliki hubungan melengkung yang kuat, tetapi <i>r</i> = ${f(K.curved.r)}. <i>r</i> mendekati 0 berarti tidak ada asosiasi <i>linear</i>, bukan tidak ada asosiasi. <i>r</i> yang tinggi juga tidak membuktikan bahwa garis adalah bentuk yang tepat.</li>
        <li><b>Tanpa satuan.</b> <i>r</i> tidak berubah jika salah satu variabel berganti satuan: dengan tulang paha dalam inci, <i>r</i> tetap ${M.R_IN.toFixed(3)}. Menukar <i>x</i> dan <i>y</i> tidak mengubahnya.</li>
        <li><b>Tidak resisten.</b> Seperti rata-rata, <i>r</i> dapat berubah banyak karena satu titik pencilan (2.9).</li>
        <li><b>Bukan sebab-akibat.</b> Korelasi yang kuat tidak berarti mengubah <i>x</i> akan mengubah <i>y</i>. <b>Variabel pengganggu</b> dapat memengaruhi keduanya (penjualan es krim dan kasus tenggelam sama-sama naik saat cuaca panas), atau hubungannya bisa berlawanan arah. Hanya eksperimen yang dirancang dengan baik (Bab 3) yang menunjukkan sebab-akibat.</li>
      </ul>
      <p>Empat plot kecil: ${K.pos.name}, <i>r</i> = ${f(K.pos.r)}; ${K.neg.name}, <i>r</i> = ${f(K.neg.r)}; ${K.curved.name}, <i>r</i> = ${f(K.curved.r)}; ${K.none.name}, <i>r</i> = ${f(K.none.r)}.</p>`,
    cam: { target: [ST.kinds + 1.8, 0.1, 0], az: 0, el: 3, dist: 37 }, lit: 'curved', look: {}, scene: 'kinds',
    fig: "Kuat, namun r mendekati 0",
  },
  {
    kicker: '2.6', title: "Model regresi linear", sub: "garis untuk memprediksi y dari x",
    body: `
      <p class="lede"><b>Garis regresi</b> memodelkan bagaimana respons <i>y</i> berubah terhadap penjelas <i>x</i>, dan memprediksi <i>y</i> untuk suatu <i>x</i>.</p>
      <div class="eq">${tex(String.raw`\hat y = a + bx = ${A1} + ${B2}\,x`)}</div>
      <p><i>ŷ</i> (y-topi) adalah nilai <b>prediksi</b>, bukan nilai pengamatan: tulislah topinya. <i>b</i> adalah kemiringan dan <i>a</i> adalah perpotongan sumbu-<i>y</i>. Tulis model dalam konteks: tinggi prediksi = ${A1} + ${B2} (panjang tulang paha).</p>
      <p><b>Memprediksi.</b> Untuk tulang paha ${M.PRED.x.toFixed(1)} cm, <i>ŷ</i> = ${A1} + ${B2}(${M.PRED.x.toFixed(1)}) = ${PRED.toFixed(1)} cm. Itulah tinggi rata-rata menurut model untuk orang dewasa dengan panjang tulang paha tersebut; setiap orang bisa lebih tinggi atau lebih pendek.</p>
      <p><b>Ekstrapolasi</b> adalah memprediksi di luar rentang <i>x</i> pada data, di sini ${M.XR[0].toFixed(1)} sampai ${M.XR[1].toFixed(1)} cm. Garis tidak memiliki bukti di sana: bentuknya mungkin berubah. Tulang paha anak sepanjang ${M.PRED.far.toFixed(0)} cm memberi <i>ŷ</i> = ${FAR.toFixed(1)} cm, dari model yang hanya dibangun dari orang dewasa. Pada gambar, titik berubah menjadi abu-abu setiap kali keluar dari rentang data.</p>`,
    cam: { target: [ST.line, 0.1, 0], az: -3, el: 3, dist: 40 }, lit: 'predict', look: {}, scene: 'line',
    fig: "Naik ke garis, lalu ke samping ke ŷ",
  },
  {
    kicker: '2.7', title: "Residual", sub: "apa yang terlewat oleh garis, dan plot residu",
    body: `
      <p class="lede"><b>Residu</b> adalah nilai pengamatan dikurangi nilai prediksinya: seberapa jauh titik berada di atas atau di bawah garis.</p>
      <div class="eq">${tex(String.raw`\text{residual} = y - \hat y`)}</div>
      <p>Orang dewasa dengan tulang paha ${RX.toFixed(1)} cm memiliki tinggi ${RY.toFixed(1)} cm. Garis memprediksi ${RYH.toFixed(1)} cm, sehingga residunya ${RY.toFixed(1)} − ${RYH.toFixed(1)} = ${f(RY - RYH, 1)} cm: ${f(RY - RYH, 1)} cm lebih tinggi dari prediksi. Residu negatif berarti garis melebih-lebihkan. Untuk garis kuadrat terkecil, jumlah residunya 0.</p>
      <p><b>Plot residu</b> menggambarkan setiap residu terhadap <i>x</i> (atau terhadap <i>ŷ</i>). Pada gambar, setiap residu turun dari diagram pencar ke plot di bawahnya: garis diletakkan mendatar pada 0.</p>
      <ul>
        <li><b>Tanpa pola</b>, sebaran merata di sekitar 0: model linear sesuai. Itulah yang ditunjukkan data tulang paha.</li>
        <li><b>Kurva</b> pada residu: hubungannya tidak linear; bentuk lain akan lebih cocok (2.9).</li>
        <li><b>Kipas</b>, sebaran membesar seiring <i>x</i>: prediksi kurang tepat untuk <i>x</i> yang lebih besar.</li>
      </ul>
      <p>Plot residu menunjukkan pola sisa dengan lebih jelas daripada diagram pencar, karena tren garis sudah dihilangkan.</p>`,
    cam: { target: [ST.resid, 0.5, 0], az: -3, el: 3, dist: 44 }, lit: 'residplot', look: {}, scene: 'resid',
    fig: "Garis yang dibaringkan",
  },
  {
    kicker: '2.8', title: "Regresi kuadrat terkecil", sub: "garis yang membuat jumlah kuadrat residu terkecil",
    body: `
      <p class="lede"><b>Garis regresi kuadrat terkecil</b> adalah garis yang membuat jumlah kuadrat residu sekecil mungkin.</p>
      <p>Di sebelah kanan, jumlah kuadrat residu untuk tiap kemiringan (tiap garis melalui titik rata-rata): sebuah parabola, terendah pada <i>b</i> = ${B2}. Kemiringan lain memberi total yang lebih besar.</p>
      <div class="eq">${tex(String.raw`b = r\,\frac{s_y}{s_x} = ${R3}\cdot\frac{${L.sy.toFixed(3)}}{${L.sx.toFixed(3)}} = ${L.b.toFixed(3)} \qquad a = \bar y - b\bar x = ${L.my.toFixed(2)} - ${L.b.toFixed(3)}(${L.mx.toFixed(2)}) = ${L.a.toFixed(1)}`)}</div>
      <p>Jadi garis selalu melalui (<i>x̄</i>, <i>ȳ</i>) = (${L.mx.toFixed(2)}, ${L.my.toFixed(2)}), dan kemiringannya bertanda sama dengan <i>r</i>. Kenaikan satu simpangan baku pada <i>x</i> memprediksi kenaikan <i>r</i> simpangan baku pada <i>y</i>: kurang dari satu, yaitu 'regresi ke rata-rata'.</p>
      <p><b>Menginterpretasi.</b> Kemiringan: untuk setiap tambahan 1 cm panjang tulang paha, tinggi prediksi bertambah sekitar ${B2} cm. Perpotongan: orang dewasa dengan tulang paha 0 cm akan memiliki tinggi prediksi ${A1} cm; itu ekstrapolasi dan tidak bermakna di sini, seperti yang sering terjadi pada perpotongan.</p>
      <p>Meregresikan <i>x</i> terhadap <i>y</i> menghasilkan garis yang berbeda. Prediksikan respons dari variabel penjelas, bukan sebaliknya.</p>`,
    cam: { target: [ST.fit + 0.4, 0.2, 0], az: 4, el: 4, dist: 52 }, lit: 'sse', look: {}, scene: 'fit',
    fig: "Terkecil pada kemiringan kuadrat terkecil",
  },
  {
    kicker: '2.8', title: "r² dan s", sub: "seberapa baik garis cocok, dan seberapa jauh biasanya meleset",
    body: `      <p class="lede">Dua bilangan menunjukkan seberapa baik prediksi garis tersebut: <b>koefisien determinasi</b> <i>r</i><sup>2</sup> dan <b>simpangan baku residual</b> <i>s</i>.</p>
      <p>Perangkat lunak menampilkan garis seperti ini:</p>
      <table class="data"><tr><th>Prediktor</th><th>Koef</th><th>SE Koef</th></tr><tr><td>Konstanta</td><td>${L.a.toFixed(3)}</td><td>${M.SE_A.toFixed(3)}</td></tr><tr><td>Femur</td><td>${L.b.toFixed(4)}</td><td>${L.seB.toFixed(4)}</td></tr></table>
      <p class="data">S = ${L.s.toFixed(4)} &ensp; R-sq = ${pc(L.r2, 1)}</p>
      <p>Baca <i>a</i> di samping Konstanta dan <i>b</i> di samping variabel penjelas: <i>ŷ</i> = ${A1} + ${B2}<i>x</i>. (SE Koef dibahas di Bab 9.)</p>
      <p><b><i>r</i><sup>2</sup></b> = ${pc(L.r2, 1)}: tanpa garis, jumlah kuadrat simpangan tinggi badan dari <i>ȳ</i> adalah ${M.SST.toFixed(0)} cm²; terhadap garis, ${M.SSE.toFixed(0)}. Garis menghilangkan 1 − ${M.SSE.toFixed(0)}/${M.SST.toFixed(0)} = ${pc(L.r2, 1)} dari jumlah itu. Dalam konteks: sekitar ${pc(L.r2, 1)} variasi tinggi badan dijelaskan oleh model linear dengan panjang femur.</p>
      <p><b><i>s</i></b> = ${L.s.toFixed(2)} cm, dihitung dari residual (dibagi <i>n</i> − 2):</p>
      <div class="eq">${tex(String.raw`s = \sqrt{\frac{\sum (y_i - \hat y_i)^2}{n-2}} = \sqrt{\frac{${M.SSE.toFixed(1)}}{${F.n - 2}}} = ${L.s.toFixed(2)}\ \text{cm}`)}</div>
      <p>Dalam konteks: tinggi badan sebenarnya biasanya berbeda sekitar ${L.s.toFixed(1)} cm dari tinggi yang diprediksi garis. Pita biru adalah <i>ŷ</i> ± <i>s</i>.</p>`,
    cam: { target: [ST.line, 0.1, 0], az: 3, el: 3, dist: 40 }, lit: 'band', look: {}, scene: 'line',
    fig: "Biasanya berjarak dalam s dari garis",
  },
  {
    kicker: '2.9', title: "Pencilan, leverage, dan pengaruh", sub: "apa yang dapat dilakukan satu titik terhadap garis",
    body: `      <p class="lede">Satu titik yang tidak biasa dapat mengubah regresi sangat besar, atau hampir tidak sama sekali. Letaknya yang menentukan.</p>
      <ul>
        <li><b>Pencilan</b> dalam regresi adalah titik dengan residual besar: jauh di atas atau di bawah garis.</li>
        <li>Titik <b>berpengaruh tinggi (leverage tinggi)</b> memiliki nilai <i>x</i> yang jauh dari <i>x̄</i>. Titik ini mampu memiringkan garis.</li>
        <li>Titik <b>berpengaruh (influential)</b> adalah titik yang jika dihapus mengubah kemiringan, intersep, atau korelasi secara nyata. Titik leverage tinggi sering kali demikian.</li>
      </ul>
      <p>Titik merah ditambahkan ke ${F.n} orang dewasa dan digeser. Garis abu-abu adalah tanpa titik itu:</p>
      <table class="data"><tr><th>titik ke-15</th><th><i>b</i></th><th><i>a</i></th><th><i>r</i></th></tr>
        <tr><td>tidak ada</td><td>${L.b.toFixed(2)}</td><td>${L.a.toFixed(1)}</td><td>${R3}</td></tr>
        ${XK.map((k, i) => `<tr><td>(${k.x}, ${k.y.toFixed(1)})</td><td>${XF[i].b.toFixed(2)}</td><td>${XF[i].a.toFixed(1)}</td><td>${XF[i].r.toFixed(3)}</td></tr>`).join('')}</table>
      <p>Jauh di kanan dan pada garis: leverage tinggi tetapi tidak berpengaruh pada kemiringan; bahkan menaikkan <i>r</i>. Jauh di kanan dan di bawah garis: titik ini menyeret kemiringan dari ${L.b.toFixed(2)} menjadi ${XF[1].b.toFixed(2)}, berpengaruh. Dekat <i>x̄</i> dan jauh di atas: pencilan yang menurunkan <i>r</i> menjadi ${XF[2].r.toFixed(3)} tetapi nyaris tidak menggeser kemiringan.</p>
      <p>Jangan langsung menghapus titik yang tidak biasa. Periksa apakah ada kesalahan; jika titik itu nyata, laporkan hasil kecocokan dengan dan tanpa titik tersebut.</p>`,
    cam: { target: [ST.infl - 0.5, 0.2, 0], az: -3, el: 3, dist: 40 }, lit: 'mover', look: {}, scene: 'infl',
    fig: "Satu titik, dipindahkan",
  },
  {
    kicker: '2.9', title: "Mentransformasi menjadi garis", sub: "logaritma meluruskan pertumbuhan eksponensial",
    body: `      <p class="lede">Ketika diagram pencar melengkung, transformasi variabel dapat membuatnya linear; lalu garis kuadrat terkecil dapat memodelkannya.</p>
      <p>Kultur bakteri dihitung setiap jam selama ${M.BACT.t.length - 1} jam. Jumlahnya melengkung naik: setiap jam jumlah dikalikan, bukan ditambah. Garis cocok dengan buruk meskipun <i>r</i> = ${M.FIT_RAW.r.toFixed(3)}: plot residualnya jelas melengkung.</p>
      <p>Ambil logaritma dari jumlahnya. Pertumbuhan eksponensial menjadi linear: gambar berpindah di antara keduanya. Terhadap <i>t</i>, log<sub>10</sub>(jumlah) berbentuk lurus, <i>r</i> = ${LG.r.toFixed(3)}, dan residualnya tidak menunjukkan pola.</p>
      <div class="eq">${tex(String.raw`\widehat{\log_{10}(\text{count})} = ${LA} + ${LB}\,t`)}</div>
      <p><b>Memprediksi</b> membutuhkan transformasi dikembalikan. Pada <i>t</i> = ${M.LOGT.at} jam: log<sub>10</sub>(jumlah) = ${LA} + ${LB}(${M.LOGT.at}) = ${(LG.a + LG.b * M.LOGT.at).toFixed(3)}, sehingga jumlah ≈ 10<sup>${(LG.a + LG.b * M.LOGT.at).toFixed(3)}</sup> = ${M.LOG_PRED.toFixed(0)}. Kemiringan menunjukkan bahwa jumlah prediksi dikalikan 10<sup>${LG.b.toFixed(4)}</sup> = ${M.GROWTH.toFixed(3)} setiap jam.</p>
      <p>Kurva lain memerlukan transformasi lain: log <i>y</i> terhadap log <i>x</i> meluruskan model <b>pangkat</b>, <i>y</i> = <i>ax<sup>b</sup></i>; akar kuadrat atau kebalikan dapat meluruskan yang lain. Pilih transformasi yang plot residualnya tidak menunjukkan pola.</p>`,
    cam: { target: [ST.logt, 0.6, 0], az: -3, el: 3, dist: 44 }, lit: 'bactres', look: {}, scene: 'logt',
    fig: "Dari kurva ke garis",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const slope = s => M.fitSlope(M.clk(s, 'fit'));
const lineFacts = () => [['ŷ', `${A1} + ${B2}x`], ['r', R3], ['r²', L.r2.toFixed(3)], ['s', `${L.s.toFixed(2)} cm`]];
const at = s => M.xpAt(M.clk(s, 'infl'));
export const PLATES = {
  points: { text: `${F.n} orang dewasa: panjang femur pada sumbu x, variabel penjelas; tinggi badan pada sumbu y, variabel respons. Pola linear positif yang kuat.`, facts: () => [['n', `${F.n}`], ['x̄', `${L.mx.toFixed(2)} cm`], ['ȳ', `${L.my.toFixed(2)} cm`], ['r', R3]] },
  trial: { text: "Sebuah garis percobaan melalui titik rata-rata (x̄, ȳ), berputar. Setiap garis melalui titik itu menghasilkan residual yang berjumlah 0; kuadrat terkecil memilih di antaranya berdasarkan jumlah kuadrat residual.", facts: s => [["kemiringan sekarang", f(slope(s), 3)], ["kemiringan kuadrat terkecil", L.b.toFixed(3)]] },
  squares: { text: "Setiap persegi merah memiliki sisi sebesar residual, sehingga luasnya adalah kuadrat residual. Kuadrat terkecil membuat total luas sekecil mungkin. Pengkuadratan memperlakukan titik di atas dan di bawah sama, dan paling menghukum kesalahan besar.", facts: s => [["luas total sekarang", `${M.sse(slope(s)).toFixed(1)} cm²`], ["paling kecil", `${M.SSE.toFixed(1)} cm²`]] },
  sse: { text: "Jumlah kuadrat residual untuk setiap kemiringan garis yang melalui (x̄, ȳ). Bentuknya parabola; titik terendahnya adalah kemiringan kuadrat terkecil, b = r·s_y/s_x.", facts: s => [["kemiringan sekarang", f(slope(s), 3)], ["jumlah sekarang", `${M.sse(slope(s)).toFixed(1)} cm²`], ['minimum', `${M.SSE.toFixed(1)} cm² pada b = ${L.b.toFixed(3)}`]] },
  real: { text: "Pasangan data sebenarnya: femur setiap orang dewasa dengan tinggi badan orang itu.", facts: () => [['r', R3]] },
  shuffled: { text: "Tinggi badan yang sama, diberikan kepada femur dalam urutan acak. Hubungan nyata apa pun terputus, sehingga pola yang tersisa hanyalah kebetulan.", facts: s => { const a = M.shufAt(M.clk(s, 'shuffle')); return [['shuffle', `${a.k + 1} of ${M.SHUF.k}`], ["r dari acakan ini", f(M.SHUF_R[a.k])]]; } },
  rdots: { text: "Korelasi setiap pengacakan, satu titik masing-masing. Kebetulan saja menghasilkan nilai yang tersebar di sekitar 0; r sebenarnya, berwarna merah, berada di luar semuanya.", facts: () => [['shuffles', `${M.SHUF.k}`], ["|r| terbesar secara kebetulan", M.SHUF_MAX.toFixed(2)], ["r asli", R3]] },
  sideby: { text: "Banyaknya siswa di setiap tempat, satu batang untuk setiap cara bepergian. Batang dari kelompok berbeda sulit dibandingkan ketika ukuran kelompok berbeda.", facts: () => C.rows.map((r, i) => [r, C.n[i].join(' · ')]) },
  segmented: { text: "Setiap tempat sebagai 100%, dibagi menjadi bagian siswanya yang berjalan kaki atau bersepeda (abu-abu), naik bus (biru), dan datang dengan mobil (merah); batang terakhir adalah semua siswa. Pembagian pada ketinggian berbeda: ada asosiasi.", facts: () => [...C.rows.map((r, i) => [`${r}, dengan mobil`, pc(M.COND[i][2])]), ["semua, dengan mobil", pc(M.MARG[2])]] },
  mosaic: { text: "Lebar setiap kolom sama dengan bagian tempat itu dari seluruh siswa; tinggi setiap blok sama dengan bagian bersyarat di tempat itu. Jadi luas setiap blok adalah bagian gabungan dari seluruh 300.", facts: () => [["pedesaan (lebar)", pc(M.ROWT[2] / M.TOT, 1)], ["dengan mobil, dari pedesaan (tinggi)", pc(M.COND[2][2], 1)], ["pedesaan dan mobil (luas)", pc(M.JOINT[2][2], 1)]] },
  femur: { text: "Panjang femur (penjelas) terhadap tinggi badan (respons): asosiasi linear positif yang kuat tanpa pencilan yang jelas.", facts: () => [['n', `${F.n}`], ['r', R3]] },
  kpos: { text: "Kuat, positif, dan linear: titik-titik berada dekat dengan garis yang naik.", facts: () => [['r', f(K.pos.r, 3)]] },
  kneg: { text: "Sedang, negatif, dan linear: titik-titik turun dari kiri ke kanan, dengan sebaran yang besar.", facts: () => [['r', f(K.neg.r, 3)]] },
  curved: { text: "Hubungan melengkung yang kuat dengan r mendekati 0. r hanya mengukur asosiasi linear: selalu lihat plotnya.", facts: () => [['r', f(K.curved.r, 3)]] },
  knone: { text: "Tidak ada asosiasi: mengetahui x tidak memberi tahu apa pun tentang y.", facts: () => [['r', f(K.none.r, 3)]] },
  zpoints: { text: "Setiap orang dewasa dalam skor-z: (x − x̄)/s_x ke samping, (y − ȳ)/s_y ke atas. Sumbu-sumbunya kini adalah rata-rata.", facts: () => [['x̄', `${L.mx.toFixed(2)} cm`], ['s_x', `${L.sx.toFixed(3)} cm`], ['ȳ', `${L.my.toFixed(2)} cm`], ['s_y', `${L.sy.toFixed(3)} cm`]] },
  products: { text: "Untuk setiap titik, persegi panjang dari (0, 0) ke (z_x, z_y): luasnya adalah hasil kali z_x·z_y, merah jika positif (kanan atas, kiri bawah), biru jika negatif.", facts: s => { const n = Math.floor(M.corrN(M.clk(s, 'corr'))); return [["hasil kali yang dijumlahkan", `${n}`], ["jumlahnya", f(M.partSum(n), 3)], ["semua 14", M.PROD_SUM.toFixed(3)]]; } },
  rbar: { text: "Hasil kali yang sudah dijumlahkan sejauh ini, dibagi n − 1. Setelah semuanya masuk, batang berada pada r.", facts: s => { const n = Math.floor(M.corrN(M.clk(s, 'corr'))); return [["sejauh ini", f(M.partSum(n) / (F.n - 1), 3)], ['r', R3]]; } },
  lpoints: { text: "Ke-14 orang dewasa, pada papan yang lebih lebar: ada ruang untuk melihat di mana data berhenti.", facts: () => [["rentang femur", `${M.XR[0].toFixed(1)} sampai ${M.XR[1].toFixed(1)} cm`]] },
  lsrl: { text: "Garis kuadrat terkecil. Tegas pada rentang x data; putus-putus di luarnya, di mana prediksi merupakan ekstrapolasi.", facts: lineFacts },
  band: { text: "Garis ditambah dan dikurangi s, simpangan baku residual: prediksi biasanya meleset sekitar s.", facts: () => [['s', `${L.s.toFixed(2)} cm`], ['r²', pc(L.r2, 1)]] },
  predict: { text: "Naik dari x ke garis lalu ke samping: tinggi prediksi ŷ. Abu-abu jika x berada di luar data, di mana prediksinya merupakan ekstrapolasi.", facts: s => { const x = M.predX(M.clk(s, 'line')); return [['x', `${x.toFixed(1)} cm`], ['ŷ', `${M.yhat(x).toFixed(1)} cm`], ['', M.inRange(x) ? "dalam data" : 'extrapolation']]; } },
  rpoints: { text: "Data dan garis kuadrat terkecil. Residual setiap titik adalah jarak vertikalnya dari garis, y − ŷ.", facts: lineFacts },
  rods: { text: "Setiap residual sebagai batang merah dari ŷ naik atau turun ke y. Batang di atas garis dan di bawahnya seimbang: residual berjumlah 0.", facts: s => { const k = M.resAt(M.clk(s, 'resid')).k; return k < F.n ? [['x', `${F.x[k].toFixed(1)} cm`], ['y', `${F.y[k].toFixed(1)} cm`], ['ŷ', `${M.yhat(F.x[k]).toFixed(1)} cm`], ['residual', `${f(L.res[k], 1)} cm`]] : [["jumlah residual", f(Math.abs(L.res.reduce((a, b) => a + b, 0)) < 1e-9 ? 0 : L.res.reduce((a, b) => a + b, 0), 1)]]; } },
  residplot: { text: "Setiap residual terhadap x. Sebaran yang merata tanpa pola di sekitar 0: model linear cocok untuk data ini.", facts: () => [['largest', `${f(Math.max(...L.res), 1)} cm`], ['smallest', `${f(Math.min(...L.res), 1)} cm`], ['s', `${L.s.toFixed(2)} cm`]] },
  base: { text: "14 orang dewasa, tidak berubah.", facts: () => [['b', L.b.toFixed(3)], ['r', R3]] },
  oldline: { text: "Garis kuadrat terkecil dari 14 orang dewasa saja, sebagai pembanding.", facts: () => [['ŷ', `${A1} + ${B2}x`], ['r', R3]] },
  newline: { text: "Garis kuadrat terkecil dari semua 15 titik, dihitung ulang saat titik baru bergerak. Seberapa jauh garis ini berayun dari garis abu-abu mengukur pengaruh titik tersebut.", facts: s => { const p = at(s), w = M.withPoint(p.x, p.y); return [['b', w.b.toFixed(3)], ['a', w.a.toFixed(1)], ['r', w.r.toFixed(3)]]; } },
  mover: { text: "Satu titik tambahan. Jauh di kanan, titik ini memiliki leverage tinggi; di bawah garis di sana, titik ini berpengaruh; dekat x̄ dan tinggi, titik ini pencilan dengan sedikit tarikan pada kemiringan.", facts: s => { const p = at(s), w = M.withPoint(p.x, p.y); return [['point', `(${p.x.toFixed(1)}, ${p.y.toFixed(1)})`], ['now', XK[p.key].kind], ["b dengan titik itu", w.b.toFixed(3)], ["b tanpa titik itu", L.b.toFixed(3)]]; } },
  bact: { text: "Jumlah setiap jam: pertumbuhan dengan suatu faktor setiap jam, sehingga kurva melengkung naik. Logaritmanya terletak pada sebuah garis.", facts: () => [['hours', `0 sampai ${M.BACT.t.length - 1}`], ["cacah pertama", `${M.BACT.y[0]}`], ["cacah terakhir", `${M.BACT.y.at(-1)}`]] },
  bactline: { text: "Garis kuadrat terkecil yang dicocokkan pada apa pun yang sedang digambar: jumlah, logaritmanya, atau campuran saat gambar berpindah di antara keduanya.", facts: s => { const w = M.bFit(M.logU(M.clk(s, 'logt'))); return [["r sekarang", w.r.toFixed(3)], ["r, cacah", M.FIT_RAW.r.toFixed(3)], ["r, log cacah", LG.r.toFixed(3)]]; } },
  bactres: { text: "Residual garis tersebut. Untuk jumlah, kurva berbentuk U: garis adalah bentuk yang salah. Untuk logaritma, tidak ada pola.", facts: s => [['showing', M.logU(M.clk(s, 'logt')) < 0.5 ? 'count' : 'log₁₀(count)']] },
};
