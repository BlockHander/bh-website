// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 2) => (x < -1e-12 ? '−' : '') + Math.abs(x).toFixed(n);
const P = M.POP, O = M.OUT, I95 = M.CI95, I99 = M.CI99;
const ts = I95.ts.toFixed(3), ts99 = I99.ts.toFixed(3);
const R = Math.sqrt(O.r2 / 100);
const iv = I => `(${f(I.lo, 3)}, ${f(I.hi, 3)})`;
const maxRes = Math.max(...M.RES.map(Math.abs));

export const PAGES = [
  {
    kicker: "Bab 9", title: "Inferensi untuk kemiringan", sub: "apakah tren ini nyata?",
    body: `
      <p class="lede">Garis kuadrat terkecil menggambarkan satu sampel. Inferensi bertanya apa yang dikatakan garis itu tentang garis untuk seluruh populasi.</p>
      <p>Seorang guru memilih ${P.n} siswa secara acak dan mencatat berapa jam masing-masing belajar untuk sebuah ujian dan nilai yang diperoleh. Secara umum, makin banyak jam, makin tinggi nilainya. Tetapi apakah tren itu nyata, atau mungkinkah sampel sekecil ini menunjukkannya secara kebetulan?</p>
      <p>Gambar ini membangun sebuah populasi yang jawabannya diketahui. Garis hitam adalah <b>garis regresi populasi</b>-nya: rata-rata nilai pada setiap jumlah jam. Pada setiap <i>x</i>, nilai menyebar normal di sekitar garis (kurva biru). Nilai setiap siswa diambil dari kurva pada jam belajarnya.</p>
      <p>Garis merah dicocokkan pada sampel: kemiringan <i>b</i> = ${f(O.b, 3)}, sedangkan kemiringan populasi β = ${P.beta}. Dalam praktik β tidak pernah diketahui, dan <i>b</i> adalah satu-satunya yang kita punya.</p>
      <p>Bab ini menyatakan modelnya, menunjukkan bagaimana <i>b</i> bervariasi dari sampel ke sampel, memeriksa syarat-syaratnya, membangun <b>selang kepercayaan</b> untuk β, <b>menguji</b> apakah β = 0, membacanya dari keluaran komputer, dan diakhiri dengan memilih prosedur yang tepat di antara semua prosedur dalam kursus ini.</p>`,
    cam: { target: [ST.model + 0.4, 2.7, 0.6], az: 30, el: 13, dist: 33 }, lit: 'sample', look: {}, scene: 'model',
    fig: "Garis populasi, dan satu sampel",
  },
  {
    kicker: '9.1', title: "Model regresi populasi", sub: "distribusi normal y pada setiap x",
    body: `
      <p class="lede">Inferensi untuk kemiringan mengasumsikan sebuah model: pada setiap nilai <i>x</i>, respons <i>y</i> berdistribusi normal, berpusat pada garis lurus, dengan simpangan yang sama.</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\mu_y &= \alpha + \beta x \\ y &= \alpha + \beta x + \varepsilon,\quad \varepsilon \sim N(0,\ \sigma)\end{aligned}`)}</div>
      <p><b>α</b>, <b>β</b>, dan <b>σ</b> adalah parameter: intersep dan kemiringan garis regresi populasi, serta simpangan baku <i>y</i> terhadap garis itu, yang sama untuk setiap <i>x</i>. Sampel menaksir masing-masing dengan sebuah statistik:</p>
      <table class="data">
        <tr><th>parameter</th><th>statistik</th><th>pada gambar</th></tr>
        <tr><td>α (intersep)</td><td><i>a</i></td><td>${P.alpha} → ${f(O.a, 3)}</td></tr>
        <tr><td>β (kemiringan)</td><td><i>b</i></td><td>${P.beta} → ${f(O.b, 3)}</td></tr>
        <tr><td>σ (SD terhadap garis)</td><td><i>s</i></td><td>${P.sigma} → ${f(O.s, 3)}</td></tr>
        <tr><td>μ<sub><i>y</i></sub> (rata-rata <i>y</i> pada <i>x</i>)</td><td><i>ŷ</i></td><td>α + β<i>x</i> → <i>a</i> + <i>bx</i></td></tr>
      </table>
      <p>β adalah perubahan <b>rata-rata</b> nilai untuk setiap tambahan satu jam, di seluruh siswa sekolah itu. Di sini β = ${P.beta}: pada ${M.BELLS[1]} jam rata-ratanya ${M.mu(M.BELLS[1])}, pada ${M.BELLS[2]} jam ${M.mu(M.BELLS[2])}.</p>
      <p><i>s</i> menaksir σ dari residu, dengan membagi oleh <i>n</i> − 2 karena dua bilangan (<i>a</i> dan <i>b</i>) sudah ditaksir lebih dahulu:</p>
      <div class="eq">${tex(String.raw`s = \sqrt{\frac{\sum (y_i - \hat y_i)^2}{n-2}} = ${f(O.s, 3)}`)}</div>
      <p>Pertanyaan di balik setiap uji dalam bab ini: apakah titik-titiknya benar-benar segaris, atau apakah kemiringan seperti <i>b</i> bisa muncul secara kebetulan walaupun β = 0?</p>`,
    cam: { target: [ST.model + 0.6, 2.8, 0.7], az: 42, el: 11, dist: 30 }, lit: 'bells', look: {}, scene: 'model',
    fig: "Normal pada setiap x, σ yang sama",
  },
  {
    kicker: '9.1', title: "Kemiringan sampel bervariasi", sub: "distribusi sampling b",
    body: `
      <p class="lede">Sampel lain dari populasi yang sama memberi garis lain, dan kemiringan lain. Kemiringan dari semua sampel yang mungkin membentuk <b>distribusi sampling <i>b</i></b>.</p>
      <p>Pada gambar, ${P.n} jam yang sama dipertahankan dan nilai baru diambil, sebanyak ${M.NFAN} kali. Setiap garis hasil fit (merah, lalu abu-abu) miring sedikit berbeda di sekitar garis sebenarnya, dan setiap kemiringan jatuh ke dalam diagram titik.</p>
      <p>Jika model terpenuhi, distribusi sampling <i>b</i> berdistribusi normal, berpusat pada β (<i>b</i> adalah penaksir <b>tak bias</b>), dengan simpangan baku</p>
      <div class="eq">${tex(String.raw`\sigma_b = \frac{\sigma}{\sigma_x\sqrt n} = \frac{${P.sigma}}{${f(M.SIGMA_X, 3)}\sqrt{${P.n}}} = ${f(M.SIGMA_B, 3)}`)}</div>
      <p>dengan σ<sub><i>x</i></sub> adalah simpangan baku nilai-nilai <i>x</i> (dibagi <i>n</i>). Kemiringan sebanyak ${M.NFAN} itu memiliki rata-rata ${f(M.FAN_MEAN, 2)} dan simpangan baku ${f(M.FAN_SD, 2)}, mendekati ${P.beta} dan ${f(M.SIGMA_B, 2)}.</p>
      <p><b>Yang membuat <i>b</i> kurang bervariasi:</b> pencaran di sekitar garis lebih kecil (σ lebih kecil), sebaran <i>x</i> lebih lebar (σ<sub><i>x</i></sub> lebih besar), dan sampel lebih besar. Menyebarkan nilai <i>x</i> mengunci sebuah garis lebih baik daripada menumpuknya.</p>
      <p>σ tidak diketahui, sehingga diganti dengan <i>s</i>, dan σ<sub><i>x</i></sub>√<i>n</i> dengan <i>s<sub>x</sub></i>√(<i>n</i> − 1). Itu menghasilkan <b>galat baku</b> kemiringan, dan standardisasi dengannya menghasilkan distribusi <i>t</i> dengan <i>n</i> − 2 derajat kebebasan:</p>
      <div class="eq">${tex(String.raw`SE_b = \frac{s}{s_x\sqrt{n-1}} = \frac{${f(O.s, 3)}}{${f(M.FIT.sx, 3)}\sqrt{${P.n - 1}}} = ${f(O.seB, 3)}`)}</div>
      <div class="eq">${tex(String.raw`t = \frac{b-\beta}{SE_b},\qquad df = n-2`)}</div>`,
    cam: { target: [ST.fan - 0.6, 2.7, 0], az: 0, el: 4, dist: 50 }, lit: 'dotplot', look: {}, scene: 'fan',
    fig: "Satu kemiringan untuk setiap sampel",
  },
  {
    kicker: '9.2', title: "Syarat inferensi", sub: "LINER: linear, independen, normal, SD sama, acak",
    body: `
      <p class="lede">Selang dan uji hanya dapat dipercaya jika modelnya sesuai. Periksa lima syarat, masing-masing dengan data, sebelum menghitung apa pun.</p>
      <table class="data">
        <tr><th>syarat</th><th>cara memeriksa</th></tr>
        <tr><td><b>L</b>inear</td><td>diagram pencar kira-kira lurus; plot residu tidak menunjukkan lengkungan</td></tr>
        <tr><td><b>I</b>ndependen</td><td>pengambilan sampel tanpa pengembalian: <i>n</i> ≤ 10% populasi</td></tr>
        <tr><td><b>N</b>ormal</td><td>histogram atau diagram titik residu: tidak ada kemiringan kuat atau pencilan</td></tr>
        <tr><td><b>E</b>qual SD (SD sama)</td><td>plot residu: tidak melebar seperti kipas, pencaran sama pada setiap <i>x</i></td></tr>
        <tr><td><b>R</b>andom (acak)</td><td>sampel acak atau eksperimen terandomisasi</td></tr>
      </table>
      <p>Untuk ${P.n} siswa ini: plot residu (tengah) berupa pita tanpa pola di sekitar 0, tanpa lengkungan dan tanpa bentuk kipas, sehingga syarat linear dan SD sama terpenuhi. Histogram residu (kanan) memiliki satu puncak dan tidak miring kuat; residu terbesar adalah ${f(maxRes, 1)}, sekitar ${f(maxRes / O.s, 1)} <i>s</i>, bukan pencilan ekstrem. Siswa-siswa itu adalah sampel acak, dan ${P.n} ≤ 10% dari ${M.SCHOOL} siswa di sekolah itu.</p>
      <p><b>Kesalahan umum.</b> Periksa kenormalan pada <b>residu</b>, bukan pada <i>x</i> atau <i>y</i>. Tidak ada aturan “<i>n</i> ≥ 30” yang membenarkan plot residu yang miring di sini. Plot residu yang melengkung berarti kemiringan bukan ringkasan yang tepat: tidak ada selang yang dapat memperbaikinya.</p>`,
    cam: { target: [ST.resid + 3.4, 2.5, 0], az: 0, el: 4, dist: 40 }, lit: 'residplot', look: {}, scene: 'resid',
    fig: "Residu: tanpa lengkung, tanpa pola kipas",
  },
  {
    kicker: '9.2', title: "Membaca keluaran regresi", sub: "Coef, SE Coef, T, P, S, dan R-Sq",
    body: `
      <p class="lede">Perangkat lunak mencetak regresi dalam tabel standar. Setiap angka yang dibutuhkan bab ini ada di dalamnya.</p>
      ${M.OUTPUT}
      <p><b>Koef.</b> Baris Constant memberi intersep <i>a</i>; baris yang bernama variabel penjelas memberi kemiringan <i>b</i>:</p>
      <div class="eq">${tex(String.raw`\widehat{\text{score}} = ${f(O.a, 3)} + ${f(O.b, 3)}\,(\text{hours})`)}</div>
      <p><b>SE Koef</b> untuk Hours adalah <i>SE<sub>b</sub></i> = ${f(O.seB, 3)}. <b>T</b> = Koef/SE Koef = ${O.t}: statistik uji untuk H<sub>0</sub>: β = 0. <b>P</b> = ${O.p.toFixed(3)} adalah nilai-P dua arahnya.</p>
      <p><b>S</b> = <i>s</i> = ${f(O.s, 3)}: nilai sebenarnya biasanya berbeda dari nilai prediksi sekitar ${f(O.s, 1)} poin. <b>R-Sq</b> = <i>r</i><sup>2</sup>: ${O.r2}% variasi nilai dijelaskan oleh model linear terhadap jam belajar. Maka <i>r</i> = +√${(O.r2 / 100).toFixed(3)} = ${R.toFixed(3)}, positif seperti kemiringannya.</p>
      <p><b>Menafsirkan kemiringan:</b> untuk setiap tambahan satu jam belajar, nilai prediksi naik sekitar ${f(O.b, 3)} poin.</p>
      <p><b>Kesalahan umum.</b> T dan P pada baris Constant menguji α = 0, yang jarang layak ditanyakan. S bukan <i>SE<sub>b</sub></i>. R-Sq(adj) tidak diperlukan dalam kursus ini.</p>`,
    cam: { target: [ST.resid - 9.8, 2.8, 0], az: -6, el: 4, dist: 31 }, lit: 'fit', look: {}, scene: 'resid',
    fig: "Garis regresi dari hasil cetak",
  },
  {
    kicker: '9.2', title: "Interval kepercayaan untuk kemiringan", sub: "<i>b</i> ± <i>t</i>*·<i>SE<sub>b</sub></i>, dengan <i>n</i> − 2 derajat kebebasan",
    body: `
      <p class="lede">Interval kepercayaan untuk β adalah kemiringan sampel, ditambah dan dikurangi margin kesalahan.</p>
      <div class="eq">${tex(String.raw`b \pm t^*\,SE_b, \qquad df = n - 2`)}</div>
      <p><b>Hitung.</b> Dengan <i>n</i> = ${P.n}, df = ${M.DF} dan untuk tingkat kepercayaan 95% <i>t</i>* = ${ts}. Dari keluaran:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}${f(O.b, 3)} &\pm ${ts}\,(${f(O.seB, 3)}) \\ = ${f(O.b, 3)} &\pm ${f(I95.me, 3)} = (${f(I95.lo, 3)},\ ${f(I95.hi, 3)})\end{aligned}`)}</div>
      <p><b>Simpulkan.</b> Kita 95% yakin bahwa interval dari ${f(I95.lo, 3)} sampai ${f(I95.hi, 3)} memuat kemiringan garis regresi populasi yang menghubungkan nilai ujian dengan jam belajar untuk siswa di sekolah ini. Artinya, rata-rata nilai naik antara ${f(I95.lo, 2)} dan ${f(I95.hi, 2)} poin untuk setiap tambahan satu jam.</p>
      <p><b>Tingkat kepercayaan</b> berkaitan dengan metodenya: pada sampel yang diulang-ulang, sekitar 95% interval yang dibuat dengan cara ini memuat β. Di sebelah kanan, ${M.NSTACK - M.MISSES} dari ${M.NSTACK} interval dari ${M.NSTACK} sampel memuatnya. Satu interval tertentu pasti memuat β atau tidak.</p>
      <p>Gambar ini mengubah tingkat dari 80% sampai 99%: tingkat yang lebih tinggi membutuhkan <i>t</i>* yang lebih besar dan menghasilkan interval yang lebih lebar. Pada 99%, <i>t</i>* = ${ts99} dan intervalnya adalah ${iv(I99)}.</p>
      <p>Jawaban lengkap menyebutkan prosedurnya (interval <i>t</i> untuk kemiringan), memeriksa syarat-syaratnya, melakukan perhitungan, dan menyimpulkan sesuai konteks.</p>`,
    cam: { target: [ST.ci - 1.7, 2.6, 0], az: 0, el: 4, dist: 46 }, lit: 'interval', look: {}, scene: 'ci',
    fig: "Interval untuk β",
  },
  {
    kicker: '9.3', title: "Membenarkan klaim dengan interval", sub: "apakah kemiringan yang diklaim termasuk nilai yang masuk akal?",
    body: `
      <p class="lede">Nilai-nilai di dalam interval kepercayaan adalah nilai β yang masuk akal. Nilai klaim di luar interval merupakan bukti yang menentang klaim itu.</p>
      <p><b>Apakah ada hubungan?</b> Jika β = 0, rata-rata nilai tidak berubah menurut jam belajar: tidak ada hubungan linear. 0 tidak berada dalam interval 95% ${iv(I95)}, dan semua nilai di dalamnya positif. Jadi data memberi bukti meyakinkan bahwa β > 0: di populasi, lebih banyak jam belajar berkaitan dengan rata-rata nilai yang lebih tinggi.</p>
      <p>Pada 99% intervalnya adalah ${iv(I99)}. Interval ini memuat 0, sehingga pada tingkat itu 0 masuk akal: buktinya belum cukup kuat untuk menyingkirkan kemungkinan tidak ada hubungan.</p>
      <p><b>Sebuah klaim.</b> Sebuah perusahaan les mengatakan setiap tambahan satu jam belajar bernilai ${M.CLAIM} poin rata-rata. ${M.CLAIM} berada di atas kedua interval, sehingga data memberi bukti meyakinkan yang menentang klaim itu: kemiringan sebenarnya tampaknya lebih kecil.</p>
      <p>Interval <i>C</i>% dan uji dua sisi pada α = 1 − <i>C</i> sejalan: uji menolak β = β<sub>0</sub> tepat ketika β<sub>0</sub> berada di luar interval. Interval memberi informasi lebih: seberapa besar kemiringan yang masuk akal.</p>
      <p><b>Kesalahan umum.</b> Nilai di dalam interval itu masuk akal, bukan terbukti: “0 ada di dalam interval, jadi tidak ada hubungan” adalah salah. Begitu pula “ada peluang 95% bahwa β berada di dalam interval” adalah salah: β bersifat tetap; 95% adalah tingkat keberhasilan metode dalam memuat β.</p>`,
    cam: { target: [ST.ci - 5.4, 2.3, 0], az: 0, el: 4, dist: 28 }, lit: 'claims', look: {}, scene: 'ci',
    fig: "Apakah 0 masuk akal? Apakah klaimnya?",
  },
  {
    kicker: '9.4', title: "Menyusun uji untuk kemiringan", sub: "H<sub>0</sub>: β = 0, melawan hipotesis alternatif yang ingin kamu tunjukkan",
    body: `
      <p class="lede">Uji signifikansi untuk kemiringan menanyakan apakah kemiringan sampel terlalu jauh dari nilai hipotesis, biasanya 0, untuk dianggap kebetulan.</p>
      <p><b>Hipotesisnya</b> mengenai kemiringan populasi β, tidak pernah mengenai <i>b</i>:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}H_0\!&: \beta = 0 \\ H_a\!&: \beta > 0,\ \ \beta < 0\ \ \text{or}\ \ \beta \neq 0\end{aligned}`)}</div>
      <p>H<sub>0</sub>: β = 0 berarti tidak ada hubungan linear: rata-rata <i>y</i> sama untuk setiap <i>x</i>. Definisikan β dalam konteks: “kemiringan garis regresi populasi yang menghubungkan nilai ujian dengan jam belajar untuk semua siswa di sekolah”. Pilih H<sub>a</sub> dari soal, sebelum melihat data.</p>
      <p>Guru menanyakan apakah nilai dan jam belajar berhubungan linear sama sekali, jadi H<sub>a</sub>: β ≠ 0, pada α = 0.05. Prosedurnya adalah <b>uji <i>t</i> untuk kemiringan</b>, dengan syarat LINER yang sama, yang diperiksa di 9.2.</p>
      <p><b>Mengapa perlu uji.</b> Di sebelah kanan ada dunia H<sub>0</sub>: garis sebenarnya datar, dan sampel diambil darinya dengan jam belajar dan sebaran yang sama seperti data kita. Garis hasil pencocokannya tetap miring, secara kebetulan. Dari ${M.NNULL} sampel seperti itu, ${M.NULL_STEEP} memiliki kemiringan securam milik kita, ${f(O.b, 3)}, ke arah mana pun. Kemiringan kita tidak lazim jika H<sub>0</sub> benar.</p>
      <p>H<sub>0</sub> dapat menyebut nilai lain, β = β<sub>0</sub>, seperti kemiringan yang diklaim; ujinya sama dengan β<sub>0</sub> menggantikan 0.</p>`,
    cam: { target: [ST.nul + 0.4, 2.8, 0], az: 4, el: 5, dist: 30 }, lit: 'nullfan', look: {}, scene: 'nul',
    fig: "Dunia dengan β = 0",
  },
  {
    kicker: '9.5', title: "Melaksanakan uji untuk kemiringan", sub: "<i>t</i> = (<i>b</i> − β<sub>0</sub>)/<i>SE<sub>b</sub></i>, dan <i>P</i> dari distribusi <i>t</i>",
    body: `
      <p class="lede">Statistik uji menghitung berapa kesalahan baku jarak kemiringan sampel dari kemiringan hipotesis.</p>
      <div class="eq">${tex(String.raw`t = \frac{b - \beta_0}{SE_b} = \frac{${f(O.b, 3)} - 0}{${f(O.seB, 3)}} = ${f(M.T_OBS, 2)}`)}</div>
      <p>dengan df = <i>n</i> − 2 = ${M.DF}. Keluaran mencetak T = ${O.t}, dari <i>b</i> dan <i>SE<sub>b</sub></i> yang belum dibulatkan; keduanya boleh dipakai.</p>
      <p><b>Nilai P</b> adalah peluang, jika H<sub>0</sub> benar, mendapat <i>t</i> sejauh ini atau lebih. H<sub>a</sub> bersisi dua, jadi kedua ekor dihitung: <i>P</i> = 2<i>P</i>(<i>t</i> ≥ ${O.t}) = ${O.p.toFixed(3)}, seperti yang dicetak keluaran. Pada gambar, sampel nol dari 9.4 menjatuhkan nilai <i>t</i>-nya ke kurva <i>t</i>; ${M.NULL_EXTREME} dari ${M.NNULL}, ${(M.NULL_EXTREME / M.NNULL).toFixed(3)}, jatuh di ekor merah.</p>
      <p><b>Menafsirkannya.</b> Dengan anggapan tidak ada hubungan linear antara jam belajar dan nilai di populasi, peluang mendapatkan kemiringan sampel yang sejauh ${f(O.b, 3)} dari 0 atau lebih, hanya karena kebetulan, adalah ${O.p.toFixed(3)}.</p>
      <p><b>Simpulkan.</b> Karena <i>P</i> = ${O.p.toFixed(3)} < α = 0.05, tolak H<sub>0</sub>. Ada bukti meyakinkan adanya hubungan linear antara jam belajar dan nilai ujian untuk siswa di sekolah ini.</p>
      <p><b>Kesalahan umum.</b> Jangan pernah “menerima H<sub>0</sub>”: katakan gagal menolaknya. Nilai P bukan peluang bahwa H<sub>0</sub> benar. Dan siswa-siswa ini menentukan sendiri waktu belajarnya: ini studi observasional, jadi hanya menunjukkan asosiasi, bukan bahwa belajar lebih lama <i>menyebabkan</i> nilai lebih tinggi. Hanya eksperimen acak yang mendukung sebab-akibat.</p>`,
    cam: { target: [ST.tdist, 2.4, 0], az: 0, el: 4, dist: 35 }, lit: 'pvalue', look: {}, scene: 'tdist',
    fig: "Seberapa jauh t kita?",
  },
  {
    kicker: '9.5', title: "Uji satu sisi, klaim lain, dan galat", sub: "saat P yang tercetak bukan jawabannya",
    body: `
      <p class="lede">T dan P pada keluaran menjawab satu pertanyaan: uji dua sisi untuk β = 0. Pertanyaan lain butuh langkah tambahan kecil.</p>
      <p><b>Satu sisi.</b> Untuk H<sub>a</sub>: β > 0, nilai P adalah satu ekor. Bila <i>b</i> berada di sisi yang diprediksi H<sub>a</sub>, bagi dua P yang tercetak: ${O.p.toFixed(3)}/2 = ${M.P_ONE.toFixed(4)}. Bila <i>b</i> berada di sisi lain, nilai P adalah 1 dikurangi itu, dan tidak ada bukti untuk H<sub>a</sub>.</p>
      <p><b>β<sub>0</sub> lain.</b> Untuk menguji klaim perusahaan les, H<sub>0</sub>: β = ${M.CLAIM} melawan H<sub>a</sub>: β < ${M.CLAIM}, hitung <i>t</i> secara manual:</p>
      <div class="eq">${tex(String.raw`t = \frac{${f(O.b, 3)} - ${M.CLAIM}}{${f(O.seB, 3)}} = ${f(M.T_CLAIM, 2)}`)}</div>
      <div class="eq">${tex(String.raw`P = P(t \le ${f(M.T_CLAIM, 2)}) = ${(M.P_CLAIM / 2).toFixed(4)}`)}</div>
      <p>Dengan df = ${M.DF}: ada bukti kuat bahwa kemiringan sebenarnya kurang dari ${M.CLAIM}, seperti yang ditunjukkan interval di 9.3.</p>
      <p><b>Uji dan interval sejalan.</b> <i>P</i> = ${O.p.toFixed(3)} < 0.05, dan interval 95% tidak memuat 0. <i>P</i> = ${O.p.toFixed(3)} > 0.01, dan interval 99% memuat 0.</p>
      <p><b>Kesalahan.</b> <b>Galat Tipe I</b> di sini berarti menyimpulkan bahwa jam belajar dan nilai berhubungan linear padahal di populasi tidak; peluangnya adalah α. <b>Galat Tipe II</b> berarti melewatkan hubungan yang sebenarnya ada. Sampel yang lebih besar, sebaran <i>x</i> yang lebih lebar, dan α yang lebih besar semuanya membuat galat Tipe II lebih kecil kemungkinannya.</p>`,
    cam: { target: [ST.tdist + 0.6, 2.0, 0], az: 0, el: 4, dist: 34 }, lit: 'tstat', look: {}, scene: 'tdist',
    fig: "Ekor di luar t",
  },
  {
    kicker: '9.6', title: "Memilih prosedur inferensi", sub: "cocokkan prosedur dengan pertanyaannya",
    body: `
      <p class="lede">Setiap prosedur dalam pelajaran ini menjawab satu jenis pertanyaan. Tiga pertanyaan tentang data akan menentukannya.</p>
      <p><b>1. Apa yang diukur?</b> Satu kategori untuk tiap individu (proporsi, cacah), satu angka (rata-rata), atau dua angka untuk tiap individu (kemiringan). <b>2. Berapa sampel atau kelompok,</b> dan apakah berpasangan? <b>3. Estimasi atau uji?</b> “Seberapa besar…” atau “estimasikan…” meminta interval; “apakah ada bukti meyakinkan…” meminta uji.</p>
      <table class="data">
        <tr><th>prosedur</th><th>kapan</th></tr>
        <tr><td>1-prop <i>z</i></td><td>satu variabel kategorik, satu sampel: <i>p</i></td></tr>
        <tr><td>2-prop <i>z</i></td><td>satu variabel kategorik, dua kelompok: <i>p</i><sub>1</sub> − <i>p</i><sub>2</sub></td></tr>
        <tr><td>χ² kecocokan</td><td>satu variabel kategorik, seluruh distribusinya terhadap suatu klaim</td></tr>
        <tr><td>1-sampel <i>t</i></td><td>satu variabel kuantitatif, satu sampel: μ</td></tr>
        <tr><td><i>t</i> berpasangan</td><td>dua pengukuran pada tiap individu: μ<sub>diff</sub></td></tr>
        <tr><td>2-sampel <i>t</i></td><td>satu variabel kuantitatif, dua kelompok independen: μ<sub>1</sub> − μ<sub>2</sub></td></tr>
        <tr><td>χ² homogenitas</td><td>satu variabel kategorik, beberapa sampel atau perlakuan terpisah</td></tr>
        <tr><td>χ² independensi</td><td>dua variabel kategorik dalam satu sampel</td></tr>
        <tr><td><i>t</i> untuk kemiringan</td><td>dua variabel kuantitatif, hubungan linear: β</td></tr>
      </table>
      <p><b>Petunjuk pada kalimat soal:</b> “proporsi”, “persen” → <i>z</i>; “rata-rata” → <i>t</i>; “hubungan” antarvariabel kategorik → χ²; antarvariabel kuantitatif → kemiringan.</p>
      <p><b>Kesalahan umum.</b> Data berpasangan dianalisis sebagai dua sampel (orang yang sama diukur dua kali adalah berpasangan). Homogenitas dan independensi tertukar: itu tergantung desainnya, beberapa sampel atau satu. Pertanyaan tentang korelasi membutuhkan uji kemiringan, bukan uji χ².</p>`,
    cam: { target: [ST.choose + 1.1, 3.2, 0], az: 0, el: 6, dist: 39 }, lit: 'pick', look: {}, scene: 'choose',
    fig: "Prosedur mana?",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const n = s => M.fanCount(M.fanT(M.clk(s, 'fan')));
export const PLATES = {
  popline: { text: "Garis regresi populasi, μ<sub>y</sub> = α + βx: rata-rata nilai semua siswa sekolah yang belajar x jam. Di sini dibangun agar dapat dilihat; dalam praktik nilainya tidak diketahui.", facts: () => [['α', `${P.alpha}`], ['β', `${P.beta} poin per jam`]] },
  bells: { text: "Distribusi nilai pada setiap jumlah jam belajar: normal, berpusat pada garis, dengan simpangan baku σ yang sama di setiap x. Itulah model yang diasumsikan inferensi untuk kemiringan.", facts: () => [['σ', `${P.sigma}`], ...M.BELLS.slice(1, 4).map(x => [`rata-rata pada ${x} jam`, `${M.mu(x)}`])] },
  sample: { text: `Satu sampel acak berisi ${P.n} siswa. Setiap titik muncul pada garis lalu bergeser ke nilainya: satu pengambilan dari kurva normal pada jam belajarnya.`,
    facts: s => { const t = M.modelT(M.clk(s, 'model')); return [['drawn', `${M.DATA.x.filter((_, i) => M.drawn(i, t) > 0).length} of ${P.n}`], ["x̄ (jam)", f(M.FIT.mx, 2)], ["ȳ (skor)", f(M.FIT.my, 2)]]; } },
  fit0: { text: "Garis kuadrat terkecil dari sampel ini. Kemiringannya, b, mengestimasi β; sampel yang berbeda akan memberi garis yang berbeda.", facts: () => [['b', f(O.b, 3)], ['β', `${P.beta}`], ['a', f(O.a, 3)]] },
  fan: { text: `Sampel baru berisi ${P.n} nilai pada jam belajar yang sama, masing-masing dengan garis hasil pencocokannya sendiri (merah), beberapa yang terakhir berwarna abu-abu. Garis-garis itu miring di sekitar garis sebenarnya.`,
    facts: s => { const k = n(s), c = M.FAN[Math.max(k - 1, 0)]; return [['sample', `${k}`], ["kemiringannya b", f(c.b, 3)], ["SE_b-nya", f(c.se, 3)]]; } },
  dotplot: { text: "Setiap bola adalah kemiringan satu sampel. Bersama-sama, bola-bola itu menunjukkan distribusi sampling b: berpusat di β, normal, dengan SD σ_b = σ/(σ_x√n).",
    facts: s => { const k = n(s), bs = M.FAN.slice(0, k).map(q => q.b), m = bs.reduce((a, b) => a + b, 0) / Math.max(k, 1); return [['samples', `${k}`], ["rata-rata b sejauh ini", k ? f(m, 3) : '–'], ['β', `${P.beta}`], ['σ_b', f(M.SIGMA_B, 3)]]; } },
  data: { text: `${P.n} siswa: jam belajar dan nilai ujian.`, facts: () => [['n', `${P.n}`], ['r', R.toFixed(3)]] },
  fit: { text: "Garis kuadrat terkecil, seperti yang dicetak pada keluaran: score-hat = a + b(hours).", facts: () => [["a (Coef Constant)", f(O.a, 3)], ["b (Coef Hours)", f(O.b, 3)], ['S', f(O.s, 3)], ['R-Sq', `${O.r2}%`]] },
  resids: { text: "Setiap batang biru adalah sebuah residual, y − ŷ: seberapa jauh titik berada di atas (+) atau di bawah (−) garis.", facts: s => { const t = M.residT(M.clk(s, 'resid')), i = Math.min(Math.floor(t / M.RES_RUN.each), P.n - 1); return [['student', `${i + 1}`], ['hours', `${M.DATA.x[i]}`], ['residual', f(M.RES[i], 2)]]; } },
  residplot: { text: "Residual terhadap x. Pita tanpa pola di sekitar 0 berarti garis lurus cocok (linear) dan sebaran sama di setiap x (SD sama). Kurva atau pola kipas akan melanggar salah satu syarat.", facts: () => [["|residu| terbesar", f(maxRes, 2)], ['s', f(O.s, 3)]] },
  hist: { text: "Histogram residual: satu puncak, kira-kira simetris, tanpa pencilan yang kuat. Jadi syarat kenormalan masuk akal.", facts: () => M.HIST.filter(h => h[2]).map(([a, b, c]) => [`${a} to ${b}`, `${c}`]) },
  sampdist: { text: "Kurva t berpusat di b dengan sebaran SE_b, df = n − 2: tempat β mungkin berada, berdasarkan sampel ini. Daerah merah di tengah adalah tingkat kepercayaan.", facts: s => { const I = M.interval(M.ciC(s)); return [['C', `${(100 * I.C).toFixed(1)}%`], ['t*', I.ts.toFixed(3)]]; } },
  interval: { text: "b ± t*·SE_b. Tingkat kepercayaan yang lebih tinggi membutuhkan t* yang lebih besar dan membuat interval lebih lebar.", facts: s => { const I = M.interval(M.ciC(s)); return [['C', `${(100 * I.C).toFixed(1)}%`], ['t*', I.ts.toFixed(3)], ['interval', `${f(I.lo, 3)} to ${f(I.hi, 3)}`]]; } },
  claims: { text: `Dua nilai β untuk dinilai: 0 (tidak ada hubungan linear) dan ${M.CLAIM} (klaim perusahaan bimbingan belajar). Masing-masing masuk akal hanya selama interval mencakupnya.`,
    facts: s => { const I = M.interval(M.ciC(s)), inn = v => v >= I.lo && v <= I.hi ? "di dalam: masuk akal" : 'outside'; return [['C', `${(100 * I.C).toFixed(1)}%`], ['0', inn(0)], [`${M.CLAIM}`, inn(M.CLAIM)]]; } },
  stack: { text: `Interval dari ${M.NSTACK} sampel berbeda dari populasi yang sama. Sekitar 95% interval seperti itu menangkap β; yang merah meleset.`, facts: () => [["memuat β", `${M.NSTACK - M.MISSES} of ${M.NSTACK}`], ['β', `${P.beta}`]] },
  nullfan: { text: `Populasi dengan β = 0: garis datar di ȳ, dengan sebaran s. Sampel darinya, pada jam belajar yang sama, tetap menghasilkan garis miring secara kebetulan.`, facts: () => [["sampel nol", `${M.NNULL}`], ["kemiringan securam milik kita", `${M.NULL_STEEP}`]] },
  ours: { text: "Sampel kita dan garis hasil pencocokannya. Kemiringannya tidak biasa jika H₀: β = 0 benar.", facts: () => [['b', f(O.b, 3)], ['SE_b', f(O.seB, 3)]] },
  tcurve: { text: `Distribusi t dengan df = n − 2 = ${M.DF}: distribusi sampling t = b/SE_b ketika β = 0. Diskalakan di sini ke ${M.NNULL} sampel nol.`, facts: () => [['df', `${M.DF}`], ["t* untuk 95%", ts]] },
  pvalue: { text: "Nilai-P: kedua ekor di luar ±t, karena Hₐ adalah β ≠ 0. Kecil: data seperti milik kita jarang terjadi jika β bernilai 0.", facts: () => [['t', `${O.t}`], ["P (dua sisi)", O.p.toFixed(3)], ["P (satu sisi)", M.P_ONE.toFixed(4)]] },
  tstat: { text: "Statistik t kita: kemiringan sampel berada sekian galat baku di atas 0.", facts: () => [['b', f(O.b, 3)], ['SE_b', f(O.seB, 3)], ["t = b/SE_b", f(M.T_OBS, 3)], ["T (keluaran)", `${O.t}`]] },
  nullts: { text: "Nilai t setiap sampel nol dari 9.4, dijatuhkan ke kurva t. Yang merah berada sama jauh atau lebih jauh dari milik kita: proporsinya mengestimasi nilai-P.", facts: s => { const t = M.nullT(M.clk(s, 'tdist')), k = Math.min(Math.floor(t / M.NULL_RUN.each) + 1, M.NNULL); return [["sampel nol", `${k}`], ["sama ekstremnya", `${M.NULLS.slice(0, k).filter(q => Math.abs(q.t) >= M.T_OBS).length}`]]; } },
  question: { text: "Sebuah soal, seperti yang mungkin ditanyakan dalam ujian. Baca apa yang diukur, berapa banyak kelompok, dan apakah soal meminta estimasi atau uji.", facts: s => [['now', M.CASES[M.caseAt(M.clk(s, 'choose'))][0]]] },
  pick: { text: "Sembilan prosedur dalam mata pelajaran ini: proporsi dan χ² untuk data kategorik, t untuk rata-rata, uji kemiringan untuk dua variabel kuantitatif.", facts: s => [['fits', M.PROCS[M.CASES[M.caseAt(M.clk(s, 'choose'))][1]][0]]] },
};
