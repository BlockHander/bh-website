// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 1) => (x < -1e-12 ? '−' : '') + Math.abs(x).toFixed(n);
const pc = (x, n = 0) => `${(100 * x).toFixed(n)}%`;
const F = M.FIVE, H = M.HEIGHT, S1 = M.STUDENTS[M.ONE];
const nine = M.NINE, nineS = [...nine].sort((a, b) => a - b), nOut = M.NINE_OUT, top = nine[M.NINE_TOP];
const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const busF = M.BUS5, carF = M.CAR5;
const below2 = M.MEAN - 2 * M.SD;
const within = k => M.TIMES.filter(v => Math.abs(v - M.MEAN) <= k * M.SD).length / M.N;
const PEAK = M.BINS.reduce((a, b) => b.n > a.n ? b : a);
const zEx = M.zOf(M.Z_EX.x), zB = M.zOf(M.CALC.below), zA = M.zOf(M.CALC.between[0]), zP = M.normInv(M.CALC.pct);

export const PAGES = [
  {
    kicker: "Bab 1", title: "Menjelajahi data satu variabel", sub: "bentuk, pusat, dan sebaran",
    body: `
      <p class="lede">Statistika adalah ilmu untuk belajar dari data, dan data itu bervariasi.</p>
      <p>${M.N} siswa dalam satu kelas menjawab dua pertanyaan: bagaimana kamu pergi ke sekolah, dan berapa menit waktu yang dibutuhkan? Pada gambar, setiap bola adalah satu siswa, jatuh ke garis bilangan pada waktu tempuhnya.</p>
      <p>Tidak ada dua pagi yang sama. Waktunya berkisar dari ${F.min} sampai ${F.max} menit, dan sekitar tiga perempatnya ${F.q3} atau kurang. Pola itu, yaitu nilai mana yang muncul dan seberapa sering, adalah <b>distribusi</b> variabel tersebut.</p>
      <p>Di bawah titik-titik, sebuah <b>histogram</b> menghitung waktu yang sama dalam kelas berlebar ${M.BIN.w} menit, dan di bawahnya sebuah <b>grafik kumulatif</b> menjumlahkannya.</p>
      <p>Bab ini menamai jenis-jenis variabel, menggambarnya dalam tabel dan grafik, mendeskripsikan distribusi menurut <b>bentuk</b>, <b>pusat</b>, dan <b>sebaran</b>nya, mengukur masing-masing dengan sebuah angka, dan diakhiri dengan model yang paling berguna: <b>distribusi normal</b>.</p>`,
    cam: { target: [ST.drop, 1.5, 0], az: 0, el: 4, dist: 37 }, lit: 'dots', look: {}, scene: 'drop',
    fig: "Empat puluh perjalanan",
  },
  {
    kicker: '1.1', title: "Pengantar statistika", sub: "apa yang dapat kita pelajari dari data?",
    body: `
      <p class="lede">Data adalah informasi tentang <b>individu</b>; <b>variabel</b> adalah karakteristik yang berubah dari satu individu ke individu lain.</p>
      <p>Di sini individunya adalah ${M.N} siswa. Bola merah adalah siswa ${M.ONE + 1}: berangkat dengan ${S1.mode}, ${S1.time} menit. Satu siswa adalah satu baris data; setiap variabel adalah satu kolom.</p>
      ${tbl(['student', 'mode', "waktu (menit)"], M.STUDENTS.slice(0, 5).map((s, i) => [i + 1, s.mode, s.time]))}
      <p><b>Pertanyaan statistik</b> mengharapkan adanya variasi pada jawabannya. “Berapa lama siswa ${M.ONE + 1} sampai di sekolah?” hanya punya satu jawaban. “Berapa lama siswa di kelas ini sampai di sekolah?” punya ${M.N}, dan menanyakan distribusinya.</p>
      <p>Variasi ada di mana-mana, jadi pola dalam data bisa nyata atau bisa hanya kebetulan. Statistika memisahkan keduanya. Pertanyaan yang diajukan selalu sama: siapa yang diukur, apa yang diukur, bagaimana, dan apa yang dapat disimpulkan tentang siapa.</p>
      <p>${M.N} jawaban ini menggambarkan kelas ini. Kesimpulan tentang semua siswa di sekolah memerlukan sampel acak dari mereka (Bab 3).</p>`,
    cam: { target: [ST.drop + 0.3, 1.8, 0], az: -4, el: 7, dist: 35 }, lit: 'student', look: {}, scene: 'drop',
    fig: "Satu siswa, satu baris",
  },
  {
    kicker: '1.2', title: "Bahasa variasi", sub: "variabel kategorik dan kuantitatif",
    body: `
      <p class="lede">Variabel <b>kategorik</b> menempatkan setiap individu ke dalam suatu kelompok. Variabel <b>kuantitatif</b> memberi setiap individu sebuah angka yang dapat dihitung atau diukur.</p>
      <p>Cara siswa berangkat (jalan kaki, sepeda, bus, mobil) bersifat kategorik. Waktu tempuh dalam menit bersifat kuantitatif: aritmetika pada nilainya bermakna, dan nilainya terletak pada skala bilangan.</p>
      <p>Pada gambar, ${M.N} bola yang sama berpindah di antara dua tampilan. Pada garis bilangan, setiap bola berada pada waktunya; saat diurutkan menurut moda, mereka terbagi menjadi empat kelompok. Individunya tidak berubah, hanya variabel yang kita amati.</p>
      <p>Variabel kuantitatif bersifat <b>diskret</b> (cacah yang dapat didaftar: banyak saudara kandung) atau <b>kontinu</b> (pengukuran pada suatu interval: waktu, tinggi badan).</p>
      <p><b>Hati-hati.</b> Angka tidak selalu kuantitatif. Kode pos atau nomor punggung hanya melabeli kelompok; rata-ratanya tidak bermakna, jadi variabel itu kategorik. Variabel kuantitatif dapat dijadikan kategorik dengan pengelompokan: “lebih dari 20 menit, ya atau tidak.”</p>`,
    cam: { target: [ST.cat - 4.6, 1.5, 0], az: 0, el: 5, dist: 52 }, lit: 'students', look: {}, scene: 'cat',
    fig: "Dua variabel, satu kelas",
  },
  {
    kicker: '1.3', title: "Menyajikan variabel kategorik dengan tabel", sub: "frekuensi dan frekuensi relatif",
    body: `
      <p class="lede"><b>Tabel frekuensi</b> mendaftar setiap kategori beserta cacahnya. <b>Tabel frekuensi relatif</b> memberi setiap cacah sebagai proporsi dari total.</p>
      <div class="eq">${tex(String.raw`\text{relative frequency} = \frac{\text{frequency}}{\text{total}}`)}</div>
      ${tbl(['mode', 'frequency', "frekuensi relatif", 'percent'], [...M.MODES.map(m => [m, M.COUNT[m], M.REL[m].toFixed(3), pc(M.REL[m], 1)]), ['total', M.N, '1.000', '100.0%']])}
      <p>Frekuensi relatif berjumlah 1 (atau 100%), selain pembulatan. Frekuensi relatif memungkinkan kelompok berukuran berbeda dibandingkan: kelas berisi 25 siswa dan sekolah berisi 2000 siswa masing-masing bisa ${pc(M.REL.bus)} pengendara bus.</p>
      <p><b>Dalam konteks.</b> ${M.COUNT.bus} dari ${M.N} siswa, yaitu proporsi ${M.COUNT.bus}/${M.N} = ${M.REL.bus.toFixed(3)}, naik bus: cara paling umum kelas ini berangkat ke sekolah.</p>
      <p>Kategori yang paling sering muncul adalah <b>modus</b> dari variabel kategorik. Tabel dua variabel kategorik sekaligus, yaitu tabel dua arah, dibahas di Bab 2.</p>`,
    cam: { target: [ST.cat + 5.4, 1.2, 0], az: 0, el: 4, dist: 34 }, lit: 'table', look: {}, scene: 'cat',
    fig: "Menghitung menurut kategori",
  },
  {
    kicker: '1.4', title: "Menyajikan variabel kategorik dengan grafik", sub: "diagram batang dan diagram lingkaran",
    body: `
      <p class="lede"><b>Diagram batang</b> menggambarkan setiap kategori sebagai batang yang tingginya sama dengan frekuensi atau frekuensi relatifnya. <b>Diagram lingkaran</b> memberi setiap kategori juring lingkaran yang sebanding.</p>
      <p>Batang pada diagram batang dibuat terpisah, karena di antara kategori tidak ada skala, dan urutannya adalah pilihan. Mengurutkan batang dari yang tertinggi membuat kategori terbesar mudah terlihat.</p>
      <p>Sudut juring lingkaran sama dengan frekuensi relatifnya × 360°: juring bus adalah ${M.REL.bus.toFixed(3)} × 360° = ${(M.REL.bus * 360).toFixed(0)}°. Diagram lingkaran hanya cocok jika kategorinya membentuk satu keseluruhan dan setiap individu berada tepat dalam satu kategori.</p>
      <p><b>Mendeskripsikan distribusi kategorik.</b> Sebutkan kategori yang paling sering dan paling jarang, dan bandingkan dengan proporsi, sesuai konteks: “${pc(M.REL.bus)} siswa naik bus, lebih banyak daripada moda lainnya; ${pc(M.REL.walk, 1)} berjalan kaki.”</p>
      <p><b>Grafik yang menyesatkan.</b> Diagram batang yang sumbu vertikalnya tidak dimulai dari nol melebih-lebihkan perbedaan. Gambar dan diagram lingkaran 3D yang mengubah luas dan kedalaman, bukan hanya tinggi, juga demikian. Baca skalanya sebelum melihat bentuknya.</p>
    `,
    cam: { target: [ST.cat + 18.6, 0.9, 0], az: 0, el: 4, dist: 37 }, lit: 'pie', look: {}, scene: 'cat',
    fig: "Batang dan juring",
  },
  {
    kicker: '1.5', title: "Menyajikan variabel kuantitatif dengan grafik", sub: "plot titik, plot batang-daun, histogram, dan grafik kumulatif",
    body: `
      <p class="lede">Grafik variabel kuantitatif menunjukkan distribusinya pada garis bilangan: di mana nilai-nilainya berada, dan bagaimana nilai itu menggumpal dan menyebar.</p>
      <p><b>Plot titik</b> menempatkan satu titik untuk setiap individu di atas nilainya. <b>Plot batang-daun</b> memisahkan setiap nilai menjadi batang (di sini puluhan) dan daun (satuan):</p>
      <table class="data">${M.STEMS.map(s => `<tr><th>${s.stem}</th><td style="text-align:left">${s.leaves.join(' ') || '&nbsp;'}</td></tr>`).join('')}</table>
      <p>Kunci: 1 | 4 berarti 14 menit. Keduanya mempertahankan setiap nilai.</p>
      <p><b>Histogram</b> menghitung nilai dalam interval yang sama lebar, atau kelas, di sini selebar ${M.BIN.w} menit; batang-batangnya saling menempel, karena skalanya kontinu. Waktu tepat 15 masuk ke kelas 15 sampai 20. Lebar kelas yang berbeda dapat mengubah gambar, jadi pilih lebar yang menunjukkan bentuk tanpa menyembunyikan detail.</p>
      <p><b>Grafik kumulatif</b> memplot, pada ujung setiap kelas, proporsi nilai di bawahnya. Grafik ini menunjukkan persentil: ${pc(M.pctAt(M.PCT.t))} siswa di kelas menempuh waktu kurang dari ${M.PCT.t} menit, dan grafik memotong 0.5 di median, sekitar ${M.OGIVE_MED} menit.</p>
    `,
    cam: { target: [ST.drop, -3.4, 0], az: 0, el: 4, dist: 50 }, lit: 'hist', look: {}, scene: 'drop',
    fig: "Empat cara menggambarnya",
  },
  {
    kicker: '1.6', title: "Mendeskripsikan distribusi variabel kuantitatif", sub: "bentuk, pusat, sebaran, dan ciri tak biasa",
    body: `
      <p class="lede">Deskripsikan distribusi menurut <b>bentuk</b>, <b>pusat</b>, <b>sebaran</b>, dan <b>ciri tak biasa</b>, selalu sesuai konteks data.</p>
      <p><b>Bentuk.</b> <b>Simetris</b>: kedua sisi kurang lebih saling mencerminkan. <b>Miring ke kanan</b>: ekor panjang ke arah nilai yang lebih besar. <b>Miring ke kiri</b>: ekor panjang ke arah nilai yang lebih kecil. Kemiringan dinamai menurut ekornya, bukan puncaknya. Hitung juga puncaknya: <b>unimodal</b>, <b>bimodal</b> (dua gugus, sering kali dua kelompok bercampur), atau <b>seragam</b> (tanpa puncak yang jelas).</p>
      <p><b>Ciri tak biasa.</b> <b>Celah</b> (rentang tanpa nilai), <b>gugus</b>, dan <b>pencilan</b>: nilai yang jauh dari yang lain.</p>
      <p><b>Kelas ini, dideskripsikan.</b> Distribusi waktu perjalanan bersifat unimodal dan miring ke kanan, dengan puncak pada ${PEAK.a} sampai ${PEAK.b} menit. Mediannya sekitar ${F.med} menit, dan waktunya berkisar dari ${F.min} sampai ${F.max} menit. Ada celah dari ${M.WHISK.hi} sampai ${F.max} menit, dan ${F.max} menit mungkin pencilan.</p>
      <p>Kata “sekitar” dan “kurang lebih” pantas dipakai di sini: bentuk dinilai dengan mata. 1.7 dan 1.8 memberi angka pada pusat dan sebaran serta aturan untuk pencilan.</p>
    `,
    cam: { target: [ST.shapes - 0.2, -0.6, 0], az: 0, el: 4, dist: 44 }, lit: 'right', look: {}, scene: 'shapes',
    fig: "Empat bentuk",
  },
  {
    kicker: '1.7', title: "Statistik ringkasan: pemusatan", sub: "mean, median, dan mana yang tahan terhadap pencilan",
    body: `
      <p class="lede"><b>Rata-rata</b> adalah jumlah nilai dibagi banyaknya nilai. <b>Median</b> adalah nilai tengah setelah nilai diurutkan.</p>
      <div class="eq">${tex(String.raw`\bar{x} = \frac{\sum x_i}{n}`)}</div>
      <p>Sembilan siswa dalam kelas, berurutan: ${nineS.join(', ')}. Rata-ratanya ${nineS.reduce((a, b) => a + b)}/${nine.length} = ${M.NINE_MEAN.toFixed(1)} menit. Median adalah nilai ke-5 dari 9 nilai, yaitu ${M.NINE_MED} menit. Jika banyak data genap, median adalah rata-rata dua nilai tengah.</p>
      <p><b>Rata-rata adalah titik keseimbangan.</b> Letakkan nilai-nilai pada sebuah balok: balok seimbang di <i>x̄</i> (merah), tempat jarak di kedua sisi saling meniadakan. Median (biru) hanya menghitung banyaknya: separuh nilai di tiap sisi.</p>
      <p><b>Resistensi.</b> Pada gambar, perjalanan ${top} menit bergeser menjadi ${top + M.SLIDE.by}. Rata-rata ikut bergeser, menjadi ${M.mean(nOut).toFixed(1)} menit; median tetap di ${M.median(nOut)}. Median bersifat <b>resisten</b> terhadap nilai ekstrem; rata-rata tidak.</p>
      <p>Jadi pada distribusi miring ke kanan, rata-rata tertarik ke arah ekor, di atas median: untuk seluruh kelas <i>x̄</i> = ${M.MEAN.toFixed(1)} dan median ${F.med}. Pada distribusi miring ke kiri, rata-rata berada di bawah median. Untuk distribusi miring atau yang memiliki pencilan, laporkan median.</p>
    `,
    cam: { target: [ST.centre + 0.2, 0.6, 0], az: 0, el: 6, dist: 35 }, lit: 'fulcrum', look: {}, scene: 'centre',
    fig: "Titik keseimbangan",
  },
  {
    kicker: '1.7', title: "Statistik ringkasan: sebaran", sub: "jangkauan, IQR, dan simpangan baku",
    body: `
      <p class="lede"><b>Simpangan baku</b> mengukur jarak khas nilai-nilai dari rata-ratanya.</p>
      <div class="eq">${tex(String.raw`s = \sqrt{\frac{\sum (x_i - \bar{x})^2}{n - 1}}`)}</div>
      ${tbl(["<i>x</i>", "<i>x</i> − <i>x̄</i>", "(<i>x</i> − <i>x̄</i>)²"], nine.map((v, i) => [v, f(M.DEV[i], 2), (M.DEV[i] ** 2).toFixed(2)]))}
      <p>Simpangan (merah) berjumlah nol; kuadratnya berjumlah ${M.SS.toFixed(2)}. Bagi dengan <i>n</i> − 1 = ${nine.length - 1} untuk mendapatkan <b>variansi</b>, <i>s</i>² = ${(M.SS / (nine.length - 1)).toFixed(2)}, lalu akarkan: <i>s</i> = ${M.NINE_SD.toFixed(2)} menit.</p>
      <p><b>Interpretasikan sesuai konteks:</b> kesembilan waktu perjalanan ini biasanya menyimpang sekitar ${M.NINE_SD.toFixed(1)} menit dari rata-ratanya, ${M.NINE_MEAN.toFixed(1)} menit. <i>s</i> bernilai 0 hanya jika semua nilai sama, dan seperti rata-rata, ia tidak resisten.</p>
      <p><b>Jangkauan</b> adalah maks − min. <b>Kuartil</b> Q<sub>1</sub> dan Q<sub>3</sub> adalah median dari separuh bawah dan separuh atas (median sendiri dikeluarkan bila <i>n</i> ganjil); <b>jangkauan antarkuartil</b>, IQR = Q<sub>3</sub> − Q<sub>1</sub>, adalah sebaran separuh data bagian tengah, dan resisten. <b>Persentil</b> ke-<i>p</i> adalah nilai yang memiliki <i>p</i>% data di bawahnya.</p>
      <p>Untuk seluruh kelas: jangkauan ${M.RANGE}, IQR ${F.q3} − ${F.q1} = ${M.IQR}, <i>s</i> = ${M.SD.toFixed(1)} menit.</p>
    `,
    cam: { target: [ST.spread + 0.6, 0.5, 0], az: 0, el: 4, dist: 39 }, lit: 'devs', look: {}, scene: 'spread',
    fig: "Simpangan dari mean",
  },
  {
    kicker: '1.7', title: "Mengubah satuan", sub: "menambah dan mengalikan setiap nilai",
    body: `
      <p class="lede">Menambahkan konstanta pada setiap nilai menggeser pusat dan tidak mengubah sebaran. Mengalikan setiap nilai dengan konstanta mengalikan keduanya.</p>
      <p>Sepuluh suhu tertinggi harian dalam °C, diubah ke °F dengan <i>F</i> = 1.8<i>C</i> + 32. Gambar melakukannya dalam dua langkah: setiap nilai × 1.8 (titik-titik menyebar), lalu + 32 (semuanya bergeser bersama).</p>
      ${tbl(['', 'mean', 'median', 'SD', 'IQR'], [['°C', M.C_MEAN.toFixed(1), M.median(M.CELS), M.C_SD.toFixed(2), M.C_IQR], ['°F', M.F_MEAN.toFixed(2), M.median(M.FAHR).toFixed(1), M.F_SD.toFixed(2), (1.8 * M.C_IQR).toFixed(1)]])}
      <div class="eq">${tex(String.raw`\begin{aligned}\bar{x}_F &= 1.8\,\bar{x}_C + 32 = 1.8(${M.C_MEAN.toFixed(1)}) + 32 = ${M.F_MEAN.toFixed(2)} \\ s_F &= 1.8\,s_C = 1.8(${M.C_SD.toFixed(3)}) = ${M.F_SD.toFixed(2)}\end{aligned}`)}</div>
      <p>Untuk <i>y</i> = <i>a</i> + <i>bx</i> (<i>b</i> > 0): ukuran pemusatan dan posisi (rata-rata, median, kuartil, persentil) menjadi <i>a</i> + <i>b</i> × nilai lama. Ukuran sebaran (jangkauan, IQR, simpangan baku) dikalikan <i>b</i> dan tidak terpengaruh <i>a</i>. Variansi dikalikan <i>b</i>². Bentuknya tidak berubah.</p>
      <p><b>Kesalahan umum:</b> menambahkan 32 pada simpangan baku. Menggeser setiap nilai memindahkan semuanya bersama; jarak di antara nilai-nilai itu, dan dari rata-ratanya, tetap sama.</p>
    `,
    cam: { target: [ST.units + 0.2, 0.9, 0], az: 0, el: 4, dist: 37 }, lit: 'convert', look: {}, scene: 'units',
    fig: "°C ke °F",
  },
  {
    kicker: '1.8', title: "Representasi grafis dari statistik ringkasan", sub: "diagram kotak garis dan aturan 1.5 × IQR",
    body: `
      <p class="lede"><b>Diagram kotak garis</b> menggambarkan ringkasan lima angka: kotak dari Q<sub>1</sub> sampai Q<sub>3</sub>, garis pada median, dan garis (whisker) sampai nilai terkecil dan terbesar yang bukan pencilan.</p>
      ${tbl(['min', "Q<sub>1</sub>", 'median', "Q<sub>3</sub>", 'max'], [[F.min, F.q1, F.med, F.q3, F.max]])}
      <p><b>Aturan 1.5 × IQR.</b> Suatu nilai adalah <b>pencilan</b> jika terletak lebih dari 1.5 × IQR di bawah Q<sub>1</sub> atau di atas Q<sub>3</sub>:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\text{IQR} &= ${F.q3} - ${F.q1} = ${M.IQR} \\ Q_1 - 1.5\,\text{IQR} &= ${F.q1} - ${1.5 * M.IQR} = ${f(M.FENCE.lo)} \\ Q_3 + 1.5\,\text{IQR} &= ${F.q3} + ${1.5 * M.IQR} = ${f(M.FENCE.hi)}\end{aligned}`)}</div>
      <p>Tidak ada waktu di bawah ${f(M.FENCE.lo)}; ${M.OUTLIERS.join(', ')} berada di atas ${f(M.FENCE.hi)}, jadi ia pencilan, yang digambar tersendiri. Whisker kanan berhenti di ${M.WHISK.hi}, waktu terbesar yang bukan pencilan. Aturan lain yang dipakai sebagian orang: lebih dari 2 simpangan baku dari rata-rata, di sini di atas ${(M.MEAN + 2 * M.SD).toFixed(1)}.</p>
      <p>Diagram kotak garis menunjukkan kemiringan: di sini whisker kanan lebih panjang dan median lebih dekat ke Q<sub>1</sub>, jadi waktunya miring ke kanan. Diagram ini menyembunyikan hal lain: celah, banyaknya puncak, dan <i>n</i>. Setiap seperempat data, bukan setiap seperempat panjang, memuat sekitar seperempat nilai.</p>
    `,
    cam: { target: [ST.box + 0.2, 0.1, 0], az: 0, el: 4, dist: 37 }, lit: 'boxplot', look: {}, scene: 'box',
    fig: "Lima angka dan sebuah pagar",
  },
  {
    kicker: '1.9', title: "Membandingkan distribusi variabel kuantitatif", sub: "bentuk, pusat, sebaran, dan pencilan, berdampingan",
    body: `
      <p class="lede">Untuk membandingkan distribusi, gambarlah pada satu skala dan bandingkan bentuk, pusat, sebaran, dan ciri tak biasa, sesuai konteks dan dengan kata-kata perbandingan.</p>
      ${tbl(['', "<i>n</i>", 'min', "Q<sub>1</sub>", 'median', "Q<sub>3</sub>", 'max', 'IQR'], [['bus', M.BUS.length, busF.min, busF.q1, busF.med, busF.q3, busF.max, busF.q3 - busF.q1], ['car', M.CAR.length, carF.min, carF.q1, carF.med, carF.q3, carF.max, carF.q3 - carF.q1]])}
      <p><b>Bentuk.</b> Perjalanan dengan bus kurang lebih simetris. Perjalanan dengan mobil miring ke kanan, dengan pencilan pada ${M.CAR_OUT.join(', ')} menit (di atas Q<sub>3</sub> + 1.5 × IQR = ${M.CARF.hi}).</p>
      <p><b>Pusat.</b> Median perjalanan dengan bus, ${busF.med} menit, lebih lama ${busF.med - carF.med} menit daripada median perjalanan dengan mobil, ${carF.med} menit.</p>
      <p><b>Sebaran.</b> Perjalanan dengan mobil lebih bervariasi: IQR ${carF.q3 - carF.q1} menit dibandingkan ${busF.q3 - busF.q1}, dan jangkauan ${carF.max - carF.min} dibandingkan ${busF.max - busF.min}.</p>
      <p>Bandingkan median dan IQR jika distribusi miring atau memiliki pencilan. Daftar angka bukanlah perbandingan: katakan mana yang lebih besar. Grafik untuk membandingkan: plot titik berdampingan, diagram kotak garis paralel, plot batang-daun punggung-bersandar, dan histogram yang ditumpuk pada skala yang sama.</p>
    `,
    cam: { target: [ST.compare + 0.2, 0, 0], az: 0, el: 4, dist: 38 }, lit: 'medians', look: {}, scene: 'compare',
    fig: "Bus melawan mobil",
  },
  {
    kicker: '1.10', title: "Distribusi normal", sub: "aturan empiris dan skor z",
    body: `
      <p class="lede"><b>Distribusi normal</b> bersifat simetris, berpuncak tunggal, dan berbentuk lonceng. Distribusi ini ditentukan oleh rata-rata μ dan simpangan baku σ, ditulis N(μ, σ).</p>
      <p>Tinggi badan perempuan dewasa mendekati N(${H.mu}, ${H.sigma}) dalam cm. Histogramnya adalah ${H.n} mereka, digambar sehingga luasnya 1, dengan kurva normal di atasnya. μ dan σ menggambarkan model atau populasi; <i>x̄</i> dan <i>s</i> menggambarkan data (di sini ${M.H_MEAN.toFixed(1)} dan ${M.H_SD.toFixed(1)} cm).</p>
      <p><b>Aturan empiris.</b> Pada setiap distribusi normal, sekitar 68% nilai berada dalam 1σ dari μ, 95% dalam 2σ, dan 99.7% dalam 3σ.</p>
      ${tbl(['within', "1 SD", "2 SD", "3 SD"], [["model normal", '68%', '95%', '99.7%'], [`tinggi ${H.n} orang`, ...M.WITHIN.map(w => pc(w, 1))]])}
      <p><b>Skor z.</b> <b>Skor standar</b> menyatakan berapa simpangan baku suatu nilai dari rata-rata, dan ke arah mana:</p>
      <div class="eq">${tex(String.raw`z = \frac{x - \mu}{\sigma} = \frac{${M.Z_EX.x} - ${H.mu}}{${H.sigma}} = ${zEx.toFixed(2)}`)}</div>
      <p>Seorang perempuan dengan tinggi ${M.Z_EX.x} cm berada ${zEx.toFixed(2)} simpangan baku di atas rata-rata tinggi. Skor z membandingkan nilai pada skala yang berbeda; standardisasi menghasilkan distribusi dengan rata-rata 0 dan SD 1, yaitu <b>normal baku</b>.</p>
    `,
    cam: { target: [ST.normal, -0.1, 0], az: 0, el: 4, dist: 37 }, lit: 'band', look: {}, scene: 'normal',
    fig: '68, 95, 99.7',
  },
  {
    kicker: '1.10', title: "Perhitungan normal", sub: "luas, persentil, dan nilai pada suatu persentil",
    body: `
      <p class="lede">Pada model normal, proporsi nilai dalam suatu interval adalah luas daerah di bawah kurva pada interval itu.</p>
      <p><b>Di bawah suatu nilai.</b> Berapa proporsi perempuan yang lebih pendek dari ${M.CALC.below} cm?</p>
      <div class="eq">${tex(String.raw`\begin{aligned}z &= \frac{${M.CALC.below} - ${H.mu}}{${H.sigma}} = ${zB.toFixed(2)} \\ P(X < ${M.CALC.below}) &= P(Z < ${zB.toFixed(2)}) \\ &= ${M.P_BELOW.toFixed(3)}\end{aligned}`)}</div>
      <p>Sekitar ${pc(M.P_BELOW, 1)} perempuan lebih pendek dari ${M.CALC.below} cm: ${M.CALC.below} cm berada di sekitar persentil ke-${Math.round(100 * M.P_BELOW)}. Di atasnya adalah 1 − ${M.P_BELOW.toFixed(3)} = ${(1 - M.P_BELOW).toFixed(3)}.</p>
      <p><b>Di antara dua nilai.</b> P(${M.CALC.between[0]} < X < ${M.CALC.between[1]}) = P(${zA.toFixed(2)} < Z < ${zB.toFixed(2)}) = ${M.P_BETWEEN.toFixed(3)}.</p>
      <p><b>Nilai dari persentil.</b> Persentil ke-${Math.round(M.CALC.pct * 100)} memiliki luas ${M.CALC.pct.toFixed(2)} di sebelah kirinya, pada <i>z</i> = ${zP.toFixed(3)}:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}x &= \mu + z\sigma \\ &= ${H.mu} + ${zP.toFixed(3)}(${H.sigma}) = ${M.X_PCT.toFixed(1)}\ \text{cm}\end{aligned}`)}</div>
      <p>Tunjukkan pengerjaan seperti yang diminta ujian: sebutkan distribusi dan parameternya, tandai batas dan luas yang dicari (sebuah sketsa), berikan skor z atau perintah kalkulator dengan masukan yang diberi label (normalcdf: lower ${M.CALC.between[0]}, upper ${M.CALC.between[1]}, μ = ${H.mu}, σ = ${H.sigma}), lalu jawab sesuai konteks.</p>
    `,
    cam: { target: [ST.ncalc, -0.1, 0], az: 0, el: 4, dist: 37 }, lit: 'area', look: {}, scene: 'ncalc',
    fig: "Luas adalah proporsi",
  },
  {
    kicker: '1.10', title: "Apakah model normal masuk akal?", sub: "memeriksa kenormalan data",
    body: `
      <p class="lede">Sebelum memakai model normal untuk data, periksa apakah data tampak normal. Banyak distribusi nyata tidak normal.</p>
      <p><b>Gambarkan datanya.</b> Model normal memerlukan dotplot atau histogram yang kira-kira simetris dan berpuncak tunggal, tanpa pencilan.</p>
      <p><b>Periksa aturan empiris.</b> Hitung nilai yang berada dalam 1, 2, dan 3 simpangan baku dari rata-rata. Data tinggi memberikan ${M.WITHIN.map(w => pc(w, 1)).join(', ')}, mendekati 68, 95, 99.7.</p>
      <p><b>Lihat plot peluang normal.</b> Setiap nilai diplot terhadap skor z yang akan dimilikinya jika data benar-benar normal. Data normal jatuh dekat garis lurus, seperti data tinggi. Data yang menceng melengkung: waktu perjalanan melengkung ke atas di sisi kanan, yaitu ekor kanan yang panjang.</p>
      <p>Aturan empiris saja dapat menyesatkan. ${pc(within(1), 1)} waktu perjalanan berada dalam satu SD dari rata-rata, mendekati 68%. Namun <i>x̄</i> − 2<i>s</i> = ${M.MEAN.toFixed(1)} − 2(${M.SD.toFixed(1)}) = ${f(below2)} menit, waktu yang mustahil: model normal akan menempatkan sekitar ${pc(M.normCdf(-2), 1)} perjalanan di bawahnya. Jika rata-rata kurang dari dua SD di atas batas bawah 0, curigai kemencengan ke kanan.</p>
    `,
    cam: { target: [ST.check, 0.3, 0], az: 0, el: 4, dist: 37 }, lit: 'npTimes', look: {}, scene: 'check',
    fig: "Lurus, atau melengkung?",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const dropN = s => M.landed(M.dropT(M.clk(s, 'drop')));
const sh = k => M.SHAPES.find(x => x.key === k);
const shapeFacts = k => () => { const x = sh(k); return [['mean', x.mean.toFixed(1)], ['median', `${x.median}`], ['n', `${x.data.length}`]]; };
export const PLATES = {
  dots: { text: `Dotplot: satu titik untuk setiap siswa, ditumpuk bila nilainya berulang. Setiap nilai tetap ada, jadi tidak ada yang hilang; paling cocok untuk data kecil.`,
    facts: s => [['landed', `${dropN(s)} of ${M.N}`], ['mean', `${M.MEAN.toFixed(1)} min`], ['median', `${F.med} min`]] },
  student: { text: `Satu individu: satu baris dari himpunan data. Jawaban siswa ini adalah satu nilai dari setiap variabel.`, facts: () => [['student', `${M.ONE + 1}`], ['mode', S1.mode], ['time', `${S1.time} min`]] },
  hist: { text: `Histogram: waktu dihitung dalam kelas selebar ${M.BIN.w} menit. Tinggi batang adalah frekuensinya; batang-batang saling menempel karena waktu bersifat kontinu. Menceng ke kanan, dengan satu celah dan satu perjalanan yang sangat lama.`,
    facts: () => M.BINS.filter(b => b.n).map(b => [`${b.a}–${b.b} menit`, `${b.n}`]) },
  ogive: { text: "Frekuensi relatif kumulatif: di ujung kanan setiap kelas, proporsi siswa yang berada di bawahnya. Di titik yang memotong 0.5 terdapat median; setiap tinggi adalah sebuah persentil.",
    facts: () => [["median, dibaca pada 0.5", `${M.OGIVE_MED} min`], [`di bawah ${M.PCT.t} menit`, pc(M.pctAt(M.PCT.t))]] },
  students: { text: "Ke-40 siswa yang sama, diberi warna menurut cara mereka berangkat. Pada garis bilangan mereka menunjukkan waktu (kuantitatif); jika dipilah ke dalam kolom mereka menunjukkan moda (kategorik).",
    facts: () => M.MODES.map(m => [m, `${M.COUNT[m]}`]) },
  table: { text: "Tabel frekuensi: banyaknya di setiap kategori, dan banyaknya itu sebagai proporsi dari seluruh 40.", facts: () => M.MODES.map(m => [m, `${M.COUNT[m]} · ${M.REL[m].toFixed(3)}`]) },
  barchart: { text: "Diagram batang frekuensi relatif. Batang-batangnya terpisah: kategori tidak memiliki skala di antaranya.", facts: () => M.MODES.map(m => [m, M.REL[m].toFixed(3)]) },
  pie: { text: "Diagram lingkaran: sudut setiap juring sama dengan frekuensi relatifnya × 360°. Hanya untuk bagian-bagian dari satu keseluruhan.", facts: () => M.MODES.map(m => [m, `${(M.REL[m] * 360).toFixed(0)}°`]) },
  sym: { text: "Kira-kira simetris: tinggi badan perempuan. Bagian kiri dan kanan hampir saling mencerminkan, sehingga rata-rata dan median berdekatan.", facts: shapeFacts('sym') },
  right: { text: "Menceng ke kanan: waktu perjalanan siswa di kelas. Sebagian besar singkat; ekor panjang memanjang ke kanan, dengan satu celah dan satu pencilan. Rata-rata tertarik ke arah ekor.", facts: shapeFacts('right') },
  left: { text: "Menceng ke kiri: nilai kuis yang mudah. Sebagian besar tinggi; ekor memanjang ke nilai rendah, dan rata-rata berada di bawah median.", facts: shapeFacts('left') },
  bi: { text: "Bimodal: selang waktu antar letusan sebuah geyser. Dua puncak, sering menandakan dua jenis individu yang bercampur (letusan pendek dan panjang).", facts: shapeFacts('bi') },
  nine: { text: "Sembilan waktu perjalanan pada sebuah balok. Yang merah bergeser keluar dan kembali; yang lain tetap di tempatnya.", facts: s => { const x = M.nineAt(M.clk(s, 'centre')); return [["nilai yang bergerak", `${Math.round(x[M.NINE_TOP])} min`], ['sum', `${x.reduce((a, b) => a + b).toFixed(0)}`]]; } },
  fulcrum: { text: "Rata-rata adalah titik tempat balok seimbang. Satu nilai yang jauh menggesernya cukup jauh: rata-rata tidak resisten.", facts: s => [['x̄', `${M.mean(M.nineAt(M.clk(s, 'centre'))).toFixed(2)} min`]] },
  median: { text: "Median: nilai tengah dari kesembilan nilai yang diurutkan. Menggeser nilai terbesar tidak mengubahnya: resisten.", facts: () => [['median', `${M.NINE_MED} min`], ["nilai di bawah / di atas", '4 / 4']] },
  values: { text: "Kesembilan nilai, satu per baris, beserta rata-ratanya (garis hitam).", facts: () => [['x̄', `${M.NINE_MEAN.toFixed(2)} min`], ['n', `${nine.length}`]] },
  devs: { text: "Setiap simpangan x − x̄. Yang negatif dan positif saling meniadakan tepat, sehingga simpangan dikuadratkan sebelum dirata-ratakan (dibagi n − 1).",
    facts: () => [["jumlah simpangan", '0'], ["jumlah kuadrat", M.SS.toFixed(2)], ['s', `${M.NINE_SD.toFixed(2)} min`]] },
  sdbar: { text: "Satu simpangan baku di kedua sisi rata-rata: jarak khas suatu nilai dari rata-rata.", facts: () => [["x̄ − s", `${(M.NINE_MEAN - M.NINE_SD).toFixed(1)}`], ["x̄ + s", `${(M.NINE_MEAN + M.NINE_SD).toFixed(1)}`]] },
  celsius: { text: "Sepuluh suhu tertinggi harian sebagaimana tercatat, dalam °C.", facts: () => [['mean', `${M.C_MEAN.toFixed(1)} °C`], ['SD', `${M.C_SD.toFixed(2)} °C`]] },
  convert: { text: "Kesepuluh hari yang sama dalam perjalanannya menjadi °F: pertama setiap nilai × 1.8, lalu + 32.", facts: s => { const U = M.unitsAt(M.clk(s, 'units')); return [["× sekarang", U.k.toFixed(2)], ["+ sekarang", U.a.toFixed(1)]]; } },
  meanSd: { text: "Rata-rata (garis) dan satu SD di kedua sisinya (batang). Perkalian meregangkan keduanya; penambahan menggeser rata-rata dan tidak mengubah SD.", facts: s => { const U = M.unitsAt(M.clk(s, 'units')); return [['mean', M.mean(U.vals).toFixed(2)], ['SD', M.sd(U.vals).toFixed(2)]]; } },
  dots5: { text: "Waktu perjalanan kelas, di bawah diagram kotak-garisnya.", facts: () => [['n', `${M.N}`]] },
  outlier: { text: `${M.OUTLIERS.join(', ')} menit: lebih dari 1.5 × IQR di atas Q3. Titik ini digambar sendiri, dan garis whisker berhenti sebelum mencapainya.`, facts: () => [["pagar atas", `${M.FENCE.hi}`], ['value', `${M.OUTLIERS.join(', ')}`]] },
  boxplot: { text: "Ringkasan lima angka yang digambar: setiap bagian memuat sekitar seperempat siswa. Whisker kanan yang lebih panjang dan median dekat Q1: menceng ke kanan.", facts: () => [['min', `${F.min}`], ['Q1', `${F.q1}`], ['median', `${F.med}`], ['Q3', `${F.q3}`], ['max', `${F.max}`]] },
  fences: { text: "Pagar-pagar, 1.5 × IQR di luar kuartil. Hanya pagar atas yang ada pada skala; pagar bawah berada di bawah nol.", facts: () => [["pagar bawah", f(M.FENCE.lo)], ["pagar atas", f(M.FENCE.hi)]] },
  bus: { text: "Perjalanan pengguna bus: kira-kira simetris, tanpa pencilan.", facts: () => [['median', `${busF.med}`], ['IQR', `${busF.q3 - busF.q1}`], ['mean', M.mean(M.BUS).toFixed(1)]] },
  car: { text: "Perjalanan pengguna mobil: menceng ke kanan, dengan satu pencilan.", facts: () => [['median', `${carF.med}`], ['IQR', `${carF.q3 - carF.q1}`], ['mean', M.mean(M.CAR).toFixed(1)]] },
  medians: { text: "Kedua median pada satu skala: perbandingan pusat data, dalam menit.", facts: () => [['bus', `${busF.med}`], ['car', `${carF.med}`], ['difference', `${busF.med - carF.med}`]] },
  heights: { text: `Tinggi ${H.n} perempuan, diskalakan sehingga total luas batang adalah 1, agar sesuai di bawah kurva kepadatan.`, facts: () => [['x̄', `${M.H_MEAN.toFixed(1)} cm`], ['s', `${M.H_SD.toFixed(1)} cm`]] },
  curve: { text: `Kepadatan normal N(${H.mu}, ${H.sigma}): simetris terhadap μ, titik beloknya di μ ± σ, total luas 1.`, facts: () => [['μ', `${H.mu} cm`], ['σ', `${H.sigma} cm`]] },
  band: { text: "Luas dalam k simpangan baku dari rata-rata: sama pada setiap distribusi normal.", facts: s => { const k = M.bandK(M.clk(s, 'normal')); return [['k', `${k}`], ['area', M.RULE[k - 1].toFixed(4)], ["tinggi badan dalam rentang", pc(M.WITHIN[k - 1], 1)]]; } },
  curve2: { text: `Model yang sama, N(${H.mu}, ${H.sigma}).`, facts: () => [['μ', `${H.mu}`], ['σ', `${H.sigma}`]] },
  area: { text: "Luas di sebelah kiri x: proporsi perempuan yang lebih pendek dari x, dan persentil x.", facts: s => { const x = M.calcX(M.clk(s, 'ncalc')); return [['x', `${x.toFixed(1)} cm`], ['z', f(M.zOf(x), 2)], ['area', M.normCdf(x, H.mu, H.sigma).toFixed(3)]]; } },
  npHeights: { text: "Tinggi terhadap skor z harapannya: dekat garis lurus, sehingga model normal masuk akal.", facts: () => [["dalam 1, 2, 3 SD", M.WITHIN.map(w => pc(w, 1)).join(', ')]] },
  npTimes: { text: "Waktu perjalanan terhadap skor z harapannya: titik-titik melengkung ke atas di sisi kanan. Menceng ke kanan; tidak normal.", facts: () => [["x̄ − 2s", `${f(below2)} min`], ["waktu tersingkat", `${F.min} min`]] },
};
