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
    kicker: "Bab 1", title: "Meneroka data satu pemboleh ubah", sub: "bentuk, pusat dan serakan",
    body: `
      <p class="lede">Statistik ialah sains belajar daripada data, dan data berubah-ubah.</p>
      <p>${M.N} pelajar dalam satu kelas menjawab dua soalan: bagaimana anda ke sekolah, dan berapa minit masa yang diambil? Dalam rajah, setiap bola ialah seorang pelajar, jatuh ke atas garis nombor pada masa perjalanannya.</p>
      <p>Tiada dua pagi yang serupa. Masanya antara ${F.min} hingga ${F.max} minit, kira-kira tiga perempat daripadanya ${F.q3} atau kurang. Corak itu, nilai yang mana berlaku dan seberapa kerap, ialah <b>taburan</b> pemboleh ubah itu.</p>
      <p>Di bawah titik-titik itu, <b>histogram</b> mengira masa yang sama dalam selang ${M.BIN.w} minit, dan di bawahnya <b>graf longgokan</b> menjumlahkannya.</p>
      <p>Bab ini menamakan jenis pemboleh ubah, melukisnya dalam jadual dan graf, memerihalkan taburan melalui <b>bentuk</b>, <b>pusat</b> dan <b>serakan</b>, mengukur setiap satu dengan nombor, dan berakhir dengan model yang paling berguna: <b>taburan normal</b>.</p>
    `,
    cam: { target: [ST.drop, 1.5, 0], az: 0, el: 4, dist: 37 }, lit: 'dots', look: {}, scene: 'drop',
    fig: "Empat puluh perjalanan",
  },
  {
    kicker: '1.1', title: "Pengenalan kepada statistik", sub: "apakah yang boleh kita pelajari daripada data?",
    body: `
      <p class="lede">Data ialah maklumat tentang <b>individu</b>; <b>pemboleh ubah</b> ialah ciri yang berubah dari satu individu ke individu seterusnya.</p>
      <p>Di sini individunya ialah ${M.N} pelajar. Bola merah ialah pelajar ${M.ONE + 1}: pergi dengan ${S1.mode}, ${S1.time} minit. Seorang pelajar ialah satu baris set data; setiap pemboleh ubah ialah satu lajur.</p>
      ${tbl(['student', 'mode', "masa (min)"], M.STUDENTS.slice(0, 5).map((s, i) => [i + 1, s.mode, s.time]))}
      <p><b>Soalan statistik</b> menjangkakan kebolehubahan dalam jawapannya. “Berapa lama pelajar ${M.ONE + 1} mengambil masa untuk ke sekolah?” hanya ada satu jawapan. “Berapa lama pelajar dalam kelas ini mengambil masa untuk ke sekolah?” ada ${M.N}, dan bertanya tentang taburannya.</p>
      <p>Kepelbagaian ada di mana-mana, jadi corak dalam data mungkin benar atau mungkin kebetulan. Statistik membezakan kedua-duanya. Soalan yang ditanya sentiasa sama: siapa yang diukur, apa yang diukur, bagaimana, dan apa yang boleh disimpulkan tentang siapa.</p>
      <p>${M.N} jawapan ini memerihalkan kelas ini. Kesimpulan tentang semua pelajar di sekolah memerlukan sampel rawak daripada mereka (Bab 3).</p>
    `,
    cam: { target: [ST.drop + 0.3, 1.8, 0], az: -4, el: 7, dist: 35 }, lit: 'student', look: {}, scene: 'drop',
    fig: "Seorang pelajar, satu baris",
  },
  {
    kicker: '1.2', title: "Bahasa variasi", sub: "pemboleh ubah kategori dan kuantitatif",
    body: `
      <p class="lede">Pemboleh ubah <b>kategori</b> meletakkan setiap individu dalam satu kumpulan. Pemboleh ubah <b>kuantitatif</b> memberi setiap individu satu nombor yang boleh dikira atau diukur.</p>
      <p>Cara pelajar pergi ke sekolah (jalan kaki, basikal, bas, kereta) ialah kategori. Masa perjalanan dalam minit ialah kuantitatif: aritmetik padanya bermakna, dan nilainya terletak pada skala nombor.</p>
      <p>Dalam rajah, ${M.N} bola yang sama bergerak antara dua paparan. Pada garis nombor, setiap satu terletak pada masanya; apabila diisih mengikut cara perjalanan, ia jatuh ke dalam empat kumpulan. Individunya tidak berubah, hanya pemboleh ubah yang kita lihat.</p>
      <p>Pemboleh ubah kuantitatif ialah <b>diskret</b> (bilangan yang boleh disenaraikan: bilangan adik-beradik) atau <b>selanjar</b> (ukuran pada suatu selang: masa, ketinggian).</p>
      <p><b>Berhati-hati.</b> Nombor tidak selalunya kuantitatif. Poskod atau nombor jersi melabelkan kumpulan; puratanya tidak bermakna, jadi ia kategori. Pemboleh ubah kuantitatif boleh dijadikan kategori melalui pengumpulan: “lebih daripada 20 minit, ya atau tidak.”</p>
    `,
    cam: { target: [ST.cat - 4.6, 1.5, 0], az: 0, el: 5, dist: 52 }, lit: 'students', look: {}, scene: 'cat',
    fig: "Dua pemboleh ubah, satu kelas",
  },
  {
    kicker: '1.3', title: "Mewakilkan pemboleh ubah kategori dengan jadual", sub: "kekerapan dan kekerapan relatif",
    body: `
      <p class="lede"><b>Jadual kekerapan</b> menyenaraikan setiap kategori dengan bilangannya. <b>Jadual kekerapan relatif</b> memberikan setiap bilangan sebagai perkadaran daripada jumlah.</p>
      <div class="eq">${tex(String.raw`\text{relative frequency} = \frac{\text{frequency}}{\text{total}}`)}</div>
      ${tbl(['mode', 'frequency', "kekerapan relatif", 'percent'], [...M.MODES.map(m => [m, M.COUNT[m], M.REL[m].toFixed(3), pc(M.REL[m], 1)]), ['total', M.N, '1.000', '100.0%']])}
      <p>Kekerapan relatif berjumlah 1 (atau 100%), selain pembundaran. Ia membolehkan kumpulan yang berbeza saiz dibandingkan: kelas 25 orang dan sekolah 2000 orang masing-masing boleh ${pc(M.REL.bus)} penumpang bas.</p>
      <p><b>Dalam konteks.</b> ${M.COUNT.bus} daripada ${M.N} pelajar, perkadaran ${M.COUNT.bus}/${M.N} = ${M.REL.bus.toFixed(3)}, menaiki bas: cara paling biasa kelas ini ke sekolah.</p>
      <p>Kategori yang paling biasa ialah <b>mod</b> bagi pemboleh ubah kategori. Jadual bagi dua pemboleh ubah kategori bersama, jadual dua hala, terdapat dalam Bab 2.</p>
    `,
    cam: { target: [ST.cat + 5.4, 1.2, 0], az: 0, el: 4, dist: 34 }, lit: 'table', look: {}, scene: 'cat',
    fig: "Mengira mengikut kategori",
  },
  {
    kicker: '1.4', title: "Mewakilkan pemboleh ubah kategori dengan graf", sub: "carta bar dan carta pai",
    body: `
      <p class="lede"><b>Carta palang</b> melukis setiap kategori sebagai palang yang tingginya ialah frekuensi atau frekuensi relatifnya. <b>Carta pai</b> memberi setiap kategori satu sektor bulatan secara berkadar.</p>
      <p>Palang dalam carta palang berasingan, kerana kategori tidak mempunyai skala di antaranya, dan susunannya ialah satu pilihan. Menyusunnya mengikut ketinggian memudahkan kategori terbesar dilihat.</p>
      <p>Sudut sektor pai ialah frekuensi relatifnya × 360°: sektor bas ialah ${M.REL.bus.toFixed(3)} × 360° = ${(M.REL.bus * 360).toFixed(0)}°. Carta pai hanya sesuai apabila kategori membentuk satu keseluruhan dan setiap individu berada dalam tepat satu kategori.</p>
      <p><b>Memerihalkan taburan kategori.</b> Namakan kategori yang paling kerap dan paling jarang, dan bandingkan dengan perkadaran, dalam konteks: “${pc(M.REL.bus)} pelajar menaiki bas, lebih daripada mana-mana mod lain; ${pc(M.REL.walk, 1)} berjalan kaki.”</p>
      <p><b>Graf mengelirukan.</b> Carta palang yang paksi mencancangnya tidak bermula pada sifar membesar-besarkan perbezaan. Gambar dan carta pai 3D yang mengubah luas dan kedalaman selain ketinggian juga begitu. Baca skala sebelum melihat bentuk.</p>
    `,
    cam: { target: [ST.cat + 18.6, 0.9, 0], az: 0, el: 4, dist: 37 }, lit: 'pie', look: {}, scene: 'cat',
    fig: "Bar dan baji",
  },
  {
    kicker: '1.5', title: "Mewakili pemboleh ubah kuantitatif dengan graf", sub: "plot titik, plot batang dan daun, histogram dan graf longgokan",
    body: `
      <p class="lede">Graf pemboleh ubah kuantitatif menunjukkan taburannya pada garis nombor: di mana nilai berada, dan bagaimana ia berkelompok dan tersebar.</p>
      <p><b>Plot titik</b> meletakkan satu titik bagi setiap individu di atas nilainya. <b>Plot batang dan daun</b> memisahkan setiap nilai kepada batang (di sini puluh) dan daun (sa):</p>
      <table class="data">${M.STEMS.map(s => `<tr><th>${s.stem}</th><td style="text-align:left">${s.leaves.join(' ') || '&nbsp;'}</td></tr>`).join('')}</table>
      <p>Kunci: 1 | 4 bermaksud 14 minit. Kedua-duanya mengekalkan setiap nilai.</p>
      <p><b>Histogram</b> mengira nilai dalam sela yang sama, atau bin, di sini selebar ${M.BIN.w} minit; palangnya bersentuhan, kerana skalanya selanjar. Masa tepat 15 masuk dalam bin 15 hingga 20. Lebar bin yang berbeza boleh mengubah gambaran, maka pilih satu yang menunjukkan bentuk tanpa menyembunyikan butiran.</p>
      <p><b>Graf longgokan</b> memplot, pada hujung setiap bin, perkadaran nilai di bawahnya. Ia membaca persentil: ${pc(M.pctAt(M.PCT.t))} kelas mengambil masa kurang daripada ${M.PCT.t} minit, dan graf merentas 0.5 pada median, kira-kira ${M.OGIVE_MED} minit.</p>
    `,
    cam: { target: [ST.drop, -3.4, 0], az: 0, el: 4, dist: 50 }, lit: 'hist', look: {}, scene: 'drop',
    fig: "Empat cara melukisnya",
  },
  {
    kicker: '1.6', title: "Memerihalkan taburan pemboleh ubah kuantitatif", sub: "bentuk, pusat, serakan dan ciri luar biasa",
    body: `
      <p class="lede">Perihalkan taburan melalui <b>bentuk</b>, <b>pusat</b>, <b>serakan</b> dan sebarang <b>ciri luar biasa</b>, sentiasa dalam konteks data.</p>
      <p><b>Bentuk.</b> <b>Simetri</b>: kedua-dua belah lebih kurang mencerminkan satu sama lain. <b>Pencong kanan</b>: ekor panjang ke arah nilai lebih besar. <b>Pencong kiri</b>: ekor panjang ke arah nilai lebih kecil. Pencongan dinamakan mengikut ekornya, bukan puncaknya. Kira juga puncaknya: <b>unimodal</b>, <b>bimodal</b> (dua kelompok, selalunya dua kumpulan bercampur), atau <b>seragam</b> (tiada puncak yang jelas).</p>
      <p><b>Ciri luar biasa.</b> <b>Jurang</b> (rentang tanpa nilai), <b>kelompok</b>, dan <b>data terpencil</b>: nilai yang jauh daripada yang lain.</p>
      <p><b>Kelas itu, diperihalkan.</b> Taburan masa perjalanan ialah unimodal dan pencong kanan, memuncak pada ${PEAK.a} hingga ${PEAK.b} minit. Median kira-kira ${F.med} minit, dan masa berjulat daripada ${F.min} hingga ${F.max} minit. Terdapat jurang daripada ${M.WHISK.hi} hingga ${F.max} minit, dan ${F.max} minit mungkin data terpencil.</p>
      <p>Perkataan “kira-kira” dan “lebih kurang” sesuai di sini: bentuk dinilai dengan mata. 1.7 dan 1.8 memberi angka kepada pusat dan serakan serta memberi petua untuk data terpencil.</p>
    `,
    cam: { target: [ST.shapes - 0.2, -0.6, 0], az: 0, el: 4, dist: 44 }, lit: 'right', look: {}, scene: 'shapes',
    fig: "Empat bentuk",
  },
  {
    kicker: '1.7', title: "Statistik ringkasan: pusat", sub: "min, median, dan yang mana tahan terhadap nilai ekstrem",
    body: `
      <p class="lede"><b>Min</b> ialah jumlah nilai dibahagi bilangannya. <b>Median</b> ialah nilai tengah apabila nilai disusun mengikut tertib.</p>
      <div class="eq">${tex(String.raw`\bar{x} = \frac{\sum x_i}{n}`)}</div>
      <p>Sembilan murid dalam kelas, mengikut tertib: ${nineS.join(', ')}. Min ialah ${nineS.reduce((a, b) => a + b)}/${nine.length} = ${M.NINE_MEAN.toFixed(1)} minit. Median ialah nilai ke-5 daripada 9 nilai, ${M.NINE_MED} minit. Jika bilangannya genap, median ialah min bagi dua nilai tengah.</p>
      <p><b>Min ialah titik imbang.</b> Letakkan nilai pada alang: ia seimbang pada <i>x̄</i> (merah), di mana jarak pada kedua-dua belah saling membatalkan. Median (biru) hanya mengira: separuh nilai pada setiap belah.</p>
      <p><b>Kerintangan.</b> Dalam rajah, perjalanan ${top} minit bergerak ke ${top + M.SLIDE.by}. Min mengikutinya, ke ${M.mean(nOut).toFixed(1)} minit; median kekal pada ${M.median(nOut)}. Median adalah <b>rintang</b> terhadap nilai ekstrem; min tidak.</p>
      <p>Maka dalam taburan pencong kanan min tertarik ke arah ekor, melebihi median: bagi seluruh kelas <i>x̄</i> = ${M.MEAN.toFixed(1)} dan median ialah ${F.med}. Jika pencong kiri, min di bawah median. Bagi taburan pencong atau yang mempunyai data terpencil, laporkan median.</p>
    `,
    cam: { target: [ST.centre + 0.2, 0.6, 0], az: 0, el: 6, dist: 35 }, lit: 'fulcrum', look: {}, scene: 'centre',
    fig: "Titik seimbang",
  },
  {
    kicker: '1.7', title: "Statistik ringkasan: serakan", sub: "julat, IQR dan sisihan piawai",
    body: `
      <p class="lede"><b>Sisihan piawai</b> mengukur jarak tipikal nilai daripada minnya.</p>
      <div class="eq">${tex(String.raw`s = \sqrt{\frac{\sum (x_i - \bar{x})^2}{n - 1}}`)}</div>
      ${tbl(["<i>x</i>", "<i>x</i> − <i>x̄</i>", "(<i>x</i> − <i>x̄</i>)²"], nine.map((v, i) => [v, f(M.DEV[i], 2), (M.DEV[i] ** 2).toFixed(2)]))}
      <p>Sisihan (merah) berjumlah sifar; kuasa duanya berjumlah ${M.SS.toFixed(2)}. Bahagi dengan <i>n</i> − 1 = ${nine.length - 1} untuk mendapat <b>varians</b>, <i>s</i>² = ${(M.SS / (nine.length - 1)).toFixed(2)}, dan ambil punca kuasa dua: <i>s</i> = ${M.NINE_SD.toFixed(2)} minit.</p>
      <p><b>Tafsirkan dalam konteks:</b> sembilan masa perjalanan ini biasanya berbeza kira-kira ${M.NINE_SD.toFixed(1)} minit daripada minnya iaitu ${M.NINE_MEAN.toFixed(1)} minit. <i>s</i> ialah 0 hanya apabila setiap nilai sama, dan seperti min ia tidak rintang.</p>
      <p><b>Julat</b> ialah maks − min. <b>Kuartil</b> Q<sub>1</sub> dan Q<sub>3</sub> ialah median bagi separuh bawah dan separuh atas (median itu sendiri ditinggalkan apabila <i>n</i> ganjil); <b>julat antara kuartil</b>, IQR = Q<sub>3</sub> − Q<sub>1</sub>, ialah serakan bagi separuh tengah, dan rintang. <b>Persentil</b> ke-<i>p</i> ialah nilai dengan <i>p</i>% data di bawahnya.</p>
      <p>Bagi seluruh kelas: julat ${M.RANGE}, IQR ${F.q3} − ${F.q1} = ${M.IQR}, <i>s</i> = ${M.SD.toFixed(1)} minit.</p>
    `,
    cam: { target: [ST.spread + 0.6, 0.5, 0], az: 0, el: 4, dist: 39 }, lit: 'devs', look: {}, scene: 'spread',
    fig: "Sisihan daripada min",
  },
  {
    kicker: '1.7', title: "Menukar unit", sub: "menambah dan mendarab setiap nilai",
    body: `
      <p class="lede">Menambah pemalar pada setiap nilai menganjakkan pusat dan tidak mengubah serakan. Mendarab setiap nilai dengan pemalar mendarabkan kedua-duanya.</p>
      <p>Sepuluh suhu tertinggi harian dalam °C, ditukar kepada °F melalui <i>F</i> = 1.8<i>C</i> + 32. Rajah melakukannya dalam dua langkah: setiap nilai × 1.8 (titik-titik merenggang), kemudian + 32 (semuanya bergerak bersama).</p>
      ${tbl(['', 'mean', 'median', 'SD', 'IQR'], [['°C', M.C_MEAN.toFixed(1), M.median(M.CELS), M.C_SD.toFixed(2), M.C_IQR], ['°F', M.F_MEAN.toFixed(2), M.median(M.FAHR).toFixed(1), M.F_SD.toFixed(2), (1.8 * M.C_IQR).toFixed(1)]])}
      <div class="eq">${tex(String.raw`\begin{aligned}\bar{x}_F &= 1.8\,\bar{x}_C + 32 = 1.8(${M.C_MEAN.toFixed(1)}) + 32 = ${M.F_MEAN.toFixed(2)} \\ s_F &= 1.8\,s_C = 1.8(${M.C_SD.toFixed(3)}) = ${M.F_SD.toFixed(2)}\end{aligned}`)}</div>
      <p>Bagi <i>y</i> = <i>a</i> + <i>bx</i> (<i>b</i> > 0): ukuran pusat dan kedudukan (min, median, kuartil, persentil) menjadi <i>a</i> + <i>b</i> × nilai lama. Ukuran serakan (julat, IQR, SD) didarab dengan <i>b</i> dan tidak dipengaruhi <i>a</i>. Varians didarab dengan <i>b</i>². Bentuk tidak berubah.</p>
      <p><b>Kesilapan lazim:</b> menambah 32 pada sisihan piawai. Menganjakkan setiap nilai menggerakkan semuanya bersama; jarak antara nilai, dan daripada minnya, kekal sama.</p>
    `,
    cam: { target: [ST.units + 0.2, 0.9, 0], az: 0, el: 4, dist: 37 }, lit: 'convert', look: {}, scene: 'units',
    fig: "°C kepada °F",
  },
  {
    kicker: '1.8', title: "Perwakilan grafik bagi statistik ringkasan", sub: "plot kotak dan peraturan 1.5 × IQR",
    body: `
      <p class="lede"><b>Plot kotak</b> melukis ringkasan lima nombor: kotak daripada Q<sub>1</sub> hingga Q<sub>3</sub>, garis pada median, dan misai ke nilai terkecil dan terbesar yang bukan data terpencil.</p>
      ${tbl(['min', "Q<sub>1</sub>", 'median', "Q<sub>3</sub>", 'max'], [[F.min, F.q1, F.med, F.q3, F.max]])}
      <p><b>Petua 1.5 × IQR.</b> Nilai ialah <b>data terpencil</b> jika ia terletak lebih daripada 1.5 × IQR di bawah Q<sub>1</sub> atau di atas Q<sub>3</sub>:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\text{IQR} &= ${F.q3} - ${F.q1} = ${M.IQR} \\ Q_1 - 1.5\,\text{IQR} &= ${F.q1} - ${1.5 * M.IQR} = ${f(M.FENCE.lo)} \\ Q_3 + 1.5\,\text{IQR} &= ${F.q3} + ${1.5 * M.IQR} = ${f(M.FENCE.hi)}\end{aligned}`)}</div>
      <p>Tiada masa di bawah ${f(M.FENCE.lo)}; ${M.OUTLIERS.join(', ')} berada di atas ${f(M.FENCE.hi)}, maka ia data terpencil, dilukis berasingan. Misai kanan berhenti pada ${M.WHISK.hi}, masa terbesar yang bukan data terpencil. Petua lain yang digunakan sesetengah orang: lebih daripada 2 sisihan piawai daripada min, di sini melebihi ${(M.MEAN + 2 * M.SD).toFixed(1)}.</p>
      <p>Plot kotak menunjukkan pencongan: di sini misai kanan lebih panjang dan median lebih dekat dengan Q<sub>1</sub>, maka masa adalah pencong kanan. Ia menyembunyikan yang lain: jurang, bilangan puncak, dan <i>n</i>. Setiap suku data, bukan setiap suku panjang, memuatkan kira-kira suku daripada nilai.</p>
    `,
    cam: { target: [ST.box + 0.2, 0.1, 0], az: 0, el: 4, dist: 37 }, lit: 'boxplot', look: {}, scene: 'box',
    fig: "Lima nombor dan satu pagar",
  },
  {
    kicker: '1.9', title: "Membandingkan taburan pemboleh ubah kuantitatif", sub: "bentuk, pusat, serakan dan data terpencil, bersebelahan",
    body: `
      <p class="lede">Untuk membandingkan taburan, lukis pada satu skala dan bandingkan bentuk, pusat, serakan dan ciri luar biasa, dalam konteks dan dengan perkataan perbandingan.</p>
      ${tbl(['', "<i>n</i>", 'min', "Q<sub>1</sub>", 'median', "Q<sub>3</sub>", 'max', 'IQR'], [['bus', M.BUS.length, busF.min, busF.q1, busF.med, busF.q3, busF.max, busF.q3 - busF.q1], ['car', M.CAR.length, carF.min, carF.q1, carF.med, carF.q3, carF.max, carF.q3 - carF.q1]])}
      <p><b>Bentuk.</b> Perjalanan dengan bas lebih kurang simetri. Perjalanan dengan kereta pencong kanan, dengan data terpencil pada ${M.CAR_OUT.join(', ')} minit (melebihi Q<sub>3</sub> + 1.5 × IQR = ${M.CARF.hi}).</p>
      <p><b>Pusat.</b> Median perjalanan dengan bas, ${busF.med} minit, ialah ${busF.med - carF.med} minit lebih lama daripada median perjalanan dengan kereta, ${carF.med} minit.</p>
      <p><b>Serakan.</b> Perjalanan dengan kereta lebih berubah-ubah: IQR ${carF.q3 - carF.q1} minit berbanding ${busF.q3 - busF.q1}, dan julat ${carF.max - carF.min} berbanding ${busF.max - busF.min}.</p>
      <p>Bandingkan median dan IQR apabila taburan pencong atau mempunyai data terpencil. Senarai nombor bukan perbandingan: nyatakan yang mana lebih besar. Graf untuk membandingkan: plot titik bersebelahan, plot kotak selari, plot batang dan daun berbelakang-belakang, dan histogram yang disusun pada skala yang sama.</p>
    `,
    cam: { target: [ST.compare + 0.2, 0, 0], az: 0, el: 4, dist: 38 }, lit: 'medians', look: {}, scene: 'compare',
    fig: "Bas lawan kereta",
  },
  {
    kicker: '1.10', title: "Taburan normal", sub: "peraturan empirik dan skor-z",
    body: `
      <p class="lede"><b>Taburan normal</b> adalah simetri, berpuncak tunggal dan berbentuk loceng. Ia ditentukan oleh min μ dan sisihan piawai σ, ditulis N(μ, σ).</p>
      <p>Ketinggian wanita dewasa hampir mengikut N(${H.mu}, ${H.sigma}) dalam cm. Histogram ialah ${H.n} daripada mereka, dilukis supaya luasnya 1, dengan lengkung normal di atasnya. μ dan σ memerihalkan model atau populasi; <i>x̄</i> dan <i>s</i> memerihalkan data (di sini ${M.H_MEAN.toFixed(1)} dan ${M.H_SD.toFixed(1)} cm).</p>
      <p><b>Petua empirik.</b> Dalam sebarang taburan normal, kira-kira 68% nilai terletak dalam lingkungan 1σ daripada μ, 95% dalam 2σ dan 99.7% dalam 3σ.</p>
      ${tbl(['within', "1 SD", "2 SD", "3 SD"], [["model normal", '68%', '95%', '99.7%'], [`ketinggian ${H.n}`, ...M.WITHIN.map(w => pc(w, 1))]])}
      <p><b>Skor-z.</b> <b>Skor piawai</b> menyatakan berapa sisihan piawai suatu nilai daripada min, dan ke arah mana:</p>
      <div class="eq">${tex(String.raw`z = \frac{x - \mu}{\sigma} = \frac{${M.Z_EX.x} - ${H.mu}}{${H.sigma}} = ${zEx.toFixed(2)}`)}</div>
      <p>Seorang wanita setinggi ${M.Z_EX.x} cm ialah ${zEx.toFixed(2)} sisihan piawai di atas min ketinggian. Skor-z membandingkan nilai pada skala berbeza; pempiawaian menghasilkan taburan dengan min 0 dan SD 1, iaitu <b>normal piawai</b>.</p>`,
    cam: { target: [ST.normal, -0.1, 0], az: 0, el: 4, dist: 37 }, lit: 'band', look: {}, scene: 'normal',
    fig: '68, 95, 99.7',
  },
  {
    kicker: '1.10', title: "Pengiraan normal", sub: "luas, persentil dan nilai pada suatu persentil",
    body: `
      <p class="lede">Dalam model normal, perkadaran nilai dalam suatu selang ialah luas di bawah lengkung di atasnya.</p>
      <p><b>Di bawah suatu nilai.</b> Berapakah perkadaran wanita yang lebih pendek daripada ${M.CALC.below} cm?</p>
      <div class="eq">${tex(String.raw`\begin{aligned}z &= \frac{${M.CALC.below} - ${H.mu}}{${H.sigma}} = ${zB.toFixed(2)} \\ P(X < ${M.CALC.below}) &= P(Z < ${zB.toFixed(2)}) \\ &= ${M.P_BELOW.toFixed(3)}\end{aligned}`)}</div>
      <p>Kira-kira ${pc(M.P_BELOW, 1)} wanita lebih pendek daripada ${M.CALC.below} cm: ${M.CALC.below} cm berada pada persentil ke-${Math.round(100 * M.P_BELOW)} kira-kira. Di atasnya ialah 1 − ${M.P_BELOW.toFixed(3)} = ${(1 - M.P_BELOW).toFixed(3)}.</p>
      <p><b>Antara dua nilai.</b> P(${M.CALC.between[0]} < X < ${M.CALC.between[1]}) = P(${zA.toFixed(2)} < Z < ${zB.toFixed(2)}) = ${M.P_BETWEEN.toFixed(3)}.</p>
      <p><b>Nilai daripada persentil.</b> Persentil ke-${Math.round(M.CALC.pct * 100)} mempunyai luas ${M.CALC.pct.toFixed(2)} di sebelah kirinya, pada <i>z</i> = ${zP.toFixed(3)}:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}x &= \mu + z\sigma \\ &= ${H.mu} + ${zP.toFixed(3)}(${H.sigma}) = ${M.X_PCT.toFixed(1)}\ \text{cm}\end{aligned}`)}</div>
      <p>Tunjukkan penyelesaian seperti yang dikehendaki dalam peperiksaan: namakan taburan dan parameternya, tandakan sempadan dan luas yang dikehendaki (lakaran), berikan skor-z atau arahan kalkulator dengan input berlabel (normalcdf: lower ${M.CALC.between[0]}, upper ${M.CALC.between[1]}, μ = ${H.mu}, σ = ${H.sigma}), dan jawab dalam konteks.</p>`,
    cam: { target: [ST.ncalc, -0.1, 0], az: 0, el: 4, dist: 37 }, lit: 'area', look: {}, scene: 'ncalc',
    fig: "Luas ialah kadaran",
  },
  {
    kicker: '1.10', title: "Adakah model normal munasabah?", sub: "menyemak kenormalan data",
    body: `
      <p class="lede">Sebelum menggunakan model normal untuk data, semak bahawa data kelihatan normal. Banyak taburan sebenar tidak normal.</p>
      <p><b>Lukis graf data.</b> Model normal memerlukan plot titik atau histogram yang kira-kira simetri dan berpuncak tunggal, tanpa data terpencil.</p>
      <p><b>Semak petua empirik.</b> Kira nilai dalam 1, 2 dan 3 sisihan piawai daripada min. Ketinggian memberikan ${M.WITHIN.map(w => pc(w, 1)).join(', ')}, hampir 68, 95, 99.7.</p>
      <p><b>Lihat plot kebarangkalian normal.</b> Setiap nilai diplot terhadap skor-z yang akan dimilikinya jika data betul-betul normal. Data normal jatuh dekat satu garis lurus, seperti ketinggian. Data pencong melengkung: masa perjalanan melengkung ke atas di sebelah kanan, iaitu ekor kanan yang panjang.</p>
      <p>Petua empirik sahaja boleh mengelirukan. ${pc(within(1), 1)} masa perjalanan berada dalam lingkungan satu SD daripada min, hampir 68%. Tetapi <i>x̄</i> − 2<i>s</i> = ${M.MEAN.toFixed(1)} − 2(${M.SD.toFixed(1)}) = ${f(below2)} minit, masa yang mustahil: model normal akan meletakkan kira-kira ${pc(M.normCdf(-2), 1)} perjalanan di bawahnya. Apabila min kurang daripada dua SD di atas lantai 0, syaki pencongan ke kanan.</p>`,
    cam: { target: [ST.check, 0.3, 0], az: 0, el: 4, dist: 37 }, lit: 'npTimes', look: {}, scene: 'check',
    fig: "Lurus, atau melengkung?",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const dropN = s => M.landed(M.dropT(M.clk(s, 'drop')));
const sh = k => M.SHAPES.find(x => x.key === k);
const shapeFacts = k => () => { const x = sh(k); return [['mean', x.mean.toFixed(1)], ['median', `${x.median}`], ['n', `${x.data.length}`]]; };
export const PLATES = {
  dots: { text: `Plot titik: satu titik bagi setiap pelajar, ditindan apabila nilai berulang. Setiap nilai disimpan, jadi tiada yang hilang; ia paling sesuai untuk set data kecil.`,
    facts: s => [['landed', `${dropN(s)} of ${M.N}`], ['mean', `${M.MEAN.toFixed(1)} min`], ['median', `${F.med} min`]] },
  student: { text: `Satu individu: satu baris set data. Jawapan pelajar ini ialah satu nilai bagi setiap pemboleh ubah.`, facts: () => [['student', `${M.ONE + 1}`], ['mode', S1.mode], ['time', `${S1.time} min`]] },
  hist: { text: `Histogram: masa dikira dalam bin ${M.BIN.w} minit. Tinggi bar ialah kekerapan; bar bersentuhan, kerana masa bersifat selanjar. Pencong kanan, dengan satu jurang dan satu perjalanan yang panjang.`,
    facts: () => M.BINS.filter(b => b.n).map(b => [`${b.a}–${b.b} min`, `${b.n}`]) },
  ogive: { text: "Kekerapan relatif longgokan: pada hujung kanan setiap bin, perkadaran pelajar di bawahnya. Tempat ia melintasi 0.5 ialah median; mana-mana ketinggian ialah persentil.",
    facts: () => [["median, dibaca pada 0.5", `${M.OGIVE_MED} min`], [`di bawah ${M.PCT.t} min`, pc(M.pctAt(M.PCT.t))]] },
  students: { text: "40 pelajar yang sama, diwarnakan mengikut cara mereka bergerak. Pada garis nombor, mereka menunjukkan masa (kuantitatif); apabila disusun dalam lajur, mereka menunjukkan cara perjalanan (kategori).",
    facts: () => M.MODES.map(m => [m, `${M.COUNT[m]}`]) },
  table: { text: "Jadual kekerapan: bilangan dalam setiap kategori, dan bilangan itu sebagai perkadaran daripada kesemua 40.", facts: () => M.MODES.map(m => [m, `${M.COUNT[m]} · ${M.REL[m].toFixed(3)}`]) },
  barchart: { text: "Carta bar kekerapan relatif. Bar-bar berjauhan: kategori tiada skala di antaranya.", facts: () => M.MODES.map(m => [m, M.REL[m].toFixed(3)]) },
  pie: { text: "Carta pai: sudut setiap baji ialah kekerapan relatifnya × 360°. Hanya untuk bahagian bagi satu keseluruhan.", facts: () => M.MODES.map(m => [m, `${(M.REL[m] * 360).toFixed(0)}°`]) },
  sym: { text: "Kira-kira simetri: ketinggian wanita. Separuh kiri dan kanan hampir sama seperti cermin, jadi min dan median hampir sama.", facts: shapeFacts('sym') },
  right: { text: "Pencong kanan: masa perjalanan kelas. Kebanyakannya singkat; ekor panjang menjulur ke kanan, dengan satu jurang dan satu data terpencil. Min tertarik ke arah ekor.", facts: shapeFacts('right') },
  left: { text: "Pencong kiri: markah kuiz yang mudah. Kebanyakannya tinggi; ekor menjulur ke arah markah rendah, dan min berada di bawah median.", facts: shapeFacts('left') },
  bi: { text: "Dwimod: masa antara letusan sebuah geiser. Dua puncak, selalunya tanda dua jenis individu bercampur (letusan pendek dan panjang).", facts: shapeFacts('bi') },
  nine: { text: "Sembilan masa perjalanan pada sebuah alang. Yang merah meluncur keluar dan kembali; yang lain kekal di tempatnya.", facts: s => { const x = M.nineAt(M.clk(s, 'centre')); return [["nilai bergerak", `${Math.round(x[M.NINE_TOP])} min`], ['sum', `${x.reduce((a, b) => a + b).toFixed(0)}`]]; } },
  fulcrum: { text: "Min ialah titik alang itu seimbang. Satu nilai yang jauh menggerakkannya jauh: min tidak rintang.", facts: s => [['x̄', `${M.mean(M.nineAt(M.clk(s, 'centre'))).toFixed(2)} min`]] },
  median: { text: "Median: nilai tengah daripada sembilan yang tersusun. Menggerakkan nilai terbesar tidak mengubahnya: rintang.", facts: () => [['median', `${M.NINE_MED} min`], ["nilai di bawah / di atas", '4 / 4']] },
  values: { text: "Sembilan nilai, satu setiap baris, dan min mereka (garis hitam).", facts: () => [['x̄', `${M.NINE_MEAN.toFixed(2)} min`], ['n', `${nine.length}`]] },
  devs: { text: "Setiap sisihan x − x̄. Nilai negatif dan positif saling membatalkan tepat, jadi sisihan dikuasaduakan sebelum dipuratakan (dengan n − 1).",
    facts: () => [["hasil tambah sisihan", '0'], ["hasil tambah kuasa dua", M.SS.toFixed(2)], ['s', `${M.NINE_SD.toFixed(2)} min`]] },
  sdbar: { text: "Satu sisihan piawai pada kedua-dua belah min: jarak tipikal suatu nilai daripada min.", facts: () => [["x̄ − s", `${(M.NINE_MEAN - M.NINE_SD).toFixed(1)}`], ["x̄ + s", `${(M.NINE_MEAN + M.NINE_SD).toFixed(1)}`]] },
  celsius: { text: "Sepuluh suhu tertinggi harian seperti direkodkan, dalam °C.", facts: () => [['mean', `${M.C_MEAN.toFixed(1)} °C`], ['SD', `${M.C_SD.toFixed(2)} °C`]] },
  convert: { text: "Sepuluh hari yang sama dalam perjalanan ke °F: mula-mula setiap nilai × 1.8, kemudian + 32.", facts: s => { const U = M.unitsAt(M.clk(s, 'units')); return [["× sekarang", U.k.toFixed(2)], ["+ sekarang", U.a.toFixed(1)]]; } },
  meanSd: { text: "Min (garis) dan satu SD pada kedua-dua belah (bar). Pendaraban meregangkan kedua-duanya; penambahan menggerakkan min dan membiarkan SD.", facts: s => { const U = M.unitsAt(M.clk(s, 'units')); return [['mean', M.mean(U.vals).toFixed(2)], ['SD', M.sd(U.vals).toFixed(2)]]; } },
  dots5: { text: "Masa perjalanan kelas, di bawah plot kotak mereka.", facts: () => [['n', `${M.N}`]] },
  outlier: { text: `${M.OUTLIERS.join(', ')} minit: lebih daripada 1.5 × IQR di atas Q3. Ia diplot berasingan, dan sungutnya berhenti sebelum mencapainya.`, facts: () => [["pagar atas", `${M.FENCE.hi}`], ['value', `${M.OUTLIERS.join(', ')}`]] },
  boxplot: { text: "Ringkasan lima nombor yang dilukis: setiap bahagian memuatkan kira-kira suku pelajar. Sungut kanan yang lebih panjang dan median dekat Q1: pencong kanan.", facts: () => [['min', `${F.min}`], ['Q1', `${F.q1}`], ['median', `${F.med}`], ['Q3', `${F.q3}`], ['max', `${F.max}`]] },
  fences: { text: "Pagar, 1.5 × IQR di luar kuartil. Hanya yang atas berada pada skala; yang bawah di bawah sifar.", facts: () => [["pagar bawah", f(M.FENCE.lo)], ["pagar atas", f(M.FENCE.hi)]] },
  bus: { text: "Perjalanan penumpang bas: kira-kira simetri, tanpa data terpencil.", facts: () => [['median', `${busF.med}`], ['IQR', `${busF.q3 - busF.q1}`], ['mean', M.mean(M.BUS).toFixed(1)]] },
  car: { text: "Perjalanan penumpang kereta: pencong kanan, dengan satu data terpencil.", facts: () => [['median', `${carF.med}`], ['IQR', `${carF.q3 - carF.q1}`], ['mean', M.mean(M.CAR).toFixed(1)]] },
  medians: { text: "Dua median, pada satu skala: perbandingan pusat, dalam minit.", facts: () => [['bus', `${busF.med}`], ['car', `${carF.med}`], ['difference', `${busF.med - carF.med}`]] },
  heights: { text: `Ketinggian ${H.n} wanita, diskalakan supaya jumlah luas bar ialah 1, untuk diletakkan di bawah lengkung ketumpatan.`, facts: () => [['x̄', `${M.H_MEAN.toFixed(1)} cm`], ['s', `${M.H_SD.toFixed(1)} cm`]] },
  curve: { text: `Ketumpatan normal N(${H.mu}, ${H.sigma}): simetri tentang μ, titik lengkokannya pada μ ± σ, jumlah luas 1.`, facts: () => [['μ', `${H.mu} cm`], ['σ', `${H.sigma} cm`]] },
  band: { text: "Luas dalam lingkungan k sisihan piawai daripada min: sama dalam setiap taburan normal.", facts: s => { const k = M.bandK(M.clk(s, 'normal')); return [['k', `${k}`], ['area', M.RULE[k - 1].toFixed(4)], ["ketinggian dalam lingkungan", pc(M.WITHIN[k - 1], 1)]]; } },
  curve2: { text: `Model yang sama, N(${H.mu}, ${H.sigma}).`, facts: () => [['μ', `${H.mu}`], ['σ', `${H.sigma}`]] },
  area: { text: "Luas di sebelah kiri x: perkadaran wanita yang lebih pendek daripada x, dan persentil x.", facts: s => { const x = M.calcX(M.clk(s, 'ncalc')); return [['x', `${x.toFixed(1)} cm`], ['z', f(M.zOf(x), 2)], ['area', M.normCdf(x, H.mu, H.sigma).toFixed(3)]]; } },
  npHeights: { text: "Ketinggian melawan skor-z jangkaan: dekat satu garis lurus, jadi model normal munasabah.", facts: () => [["dalam lingkungan 1, 2, 3 SD", M.WITHIN.map(w => pc(w, 1)).join(', ')]] },
  npTimes: { text: "Masa perjalanan melawan skor-z jangkaan: titik melengkung ke atas di sebelah kanan. Pencong kanan; tidak normal.", facts: () => [["x̄ − 2s", `${f(below2)} min`], ["masa terpendek", `${F.min} min`]] },
};
