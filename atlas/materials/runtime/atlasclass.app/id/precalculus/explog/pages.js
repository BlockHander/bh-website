// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every number comes from model.js.
import * as M from './model.js';
import { SPOT } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 2) => { const a = Math.abs(x).toFixed(n); return (x < 0 && +a ? '−' : '') + a; };
const g = (x, n = 3) => (x < 0 ? '−' : '') + +Math.abs(x).toFixed(n);     // trailing zeros dropped
// the camera: aimed at a page's sheet (dx, dy from its centre), from az/el degrees, dist metres
const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 3 } = {}) => ({ target: [SPOT[k][0] + dx, SPOT[k][1] + dy, 0], az, el, dist: dist * 1.38 });
const tr = (head, xs, fn) => `<tr><th>${head}</th>${xs.map(x => `<td>${fn(x)}</td>`).join('')}</tr>`;

const [k2, k5] = M.SEQ_K, [j1, j4] = M.GEO_K;
const ln = Math.log, L = M.LIN6, X = M.EXP6;

export const PAGES = [
  {
    kicker: "Bab 2", title: "Fungsi eksponensial dan logaritma", sub: "tumbuh dengan perkalian",
    body: `
      <p class="lede">Ada besaran yang tumbuh dengan menambahkan jumlah yang sama pada setiap langkah. Ada pula yang tumbuh dengan <b>mengalikan</b> faktor yang sama. Jenis kedua mulai lambat, lalu melampaui setiap garis lurus.</p>
      <p>Kurva biru adalah ${tex.inline("y = 2^x")}: setiap langkah 1 ke kanan menggandakan tingginya, dari ${g(M.exp2(-2))} pada <i>x</i> = −2 menjadi ${M.exp2(3)} pada <i>x</i> = 3. Kurva merah membatalkannya. ${tex.inline(String.raw`y = \log_2 x`)} menanyakan pangkat 2 berapa yang menghasilkan <i>x</i>, sehingga mengubah ${M.exp2(3)} kembali menjadi 3.</p>
      <div class="eq">${tex(String.raw`2^3 = 8 \iff \log_2 8 = 3`)}</div>
      <p>Kedua kurva saling mencerminkan terhadap garis putus-putus ${tex.inline("y = x")}: titik (<i>x</i>, 2<sup><i>x</i></sup>) pada kurva yang satu adalah (2<sup><i>x</i></sup>, <i>x</i>) pada kurva yang lain.</p>
      <p>Bab ini bergerak dari barisan ke fungsi eksponensial dan modelnya, lalu melalui komposisi dan invers menuju logaritma, persamaan yang diselesaikannya, dan plot semi-log yang mengubah data eksponensial menjadi garis lurus. Ini adalah Unit 2 AP Precalculus.</p>`,
    cam: cam('open', 17, { az: -10, el: 5, dx: 0.4 }), lit: 'openPair', look: {}, scene: 'open',
    fig: "2ˣ dan log₂ x, saling mencerminkan",
  },
  {
    kicker: '2.1', title: "Barisan aritmetika dan geometri", sub: "menambah, atau mengalikan",
    body: `
      <p class="lede">Sebuah <b>barisan</b> adalah fungsi yang masukannya bilangan bulat <i>n</i>. Pada barisan <b>aritmetika</b>, setiap suku menambahkan <b>beda</b> <i>d</i> yang sama; pada barisan <b>geometri</b>, setiap suku dikalikan dengan <b>rasio</b> <i>r</i> yang sama.</p>
      <div class="eq">${tex(String.raw`a_n = a_0 + dn \qquad\qquad g_n = g_0\, r^n`)}</div>
      <p>Titik-titik biru adalah ${tex.inline(`a_n = ${M.A0} + ${M.D}n`)} dan titik-titik merah ${tex.inline(`g_n = ${M.G0}(${M.R})^n`)}. Keduanya mulai dari ${M.A0}. Barisan aritmetika naik sebesar ${M.D} pada setiap langkah; barisan geometri naik lebih banyak setiap kali, dan pada <i>n</i> = ${M.NSEQ} ia sudah unggul.</p>
      <table class="data">
        ${tr("<i>n</i>", [...Array(M.NSEQ + 1).keys()], n => n)}
        ${tr("<i>a<sub>n</sub></i>", [...Array(M.NSEQ + 1).keys()], n => M.arith(n))}
        ${tr("<i>g<sub>n</sub></i>", [...Array(M.NSEQ + 1).keys()], n => g(M.geom(n), 2))}
      </table>
      <p>Suku mana pun yang diketahui bisa menjadi titik awal: ${tex.inline("a_n = a_k + d(n - k)")} dan ${tex.inline("g_n = g_k\\, r^{\\,n-k}")}. <b>Contoh.</b> Jika ${tex.inline(`a_${k2} = ${M.arith(k2)}`)} dan ${tex.inline(`a_${k5} = ${M.arith(k5)}`)}, bedanya adalah ${tex.inline(String.raw`d = \frac{${M.arith(k5)} - ${M.arith(k2)}}{${k5} - ${k2}} = ${M.D}`)}. Jika ${tex.inline(`g_${j1} = ${M.geom(j1)}`)} dan ${tex.inline(`g_${j4} = ${g(M.geom(j4))}`)}, maka ${tex.inline(`r^${j4 - j1} = ${g(M.geom(j4) / M.geom(j1))}`)}, sehingga <i>r</i> = ${M.R}.</p>
      <p>Dua pola yang sama, untuk setiap masukan bilangan real dan bukan hanya langkah bulat, adalah fungsi linear dan eksponensial.</p>`,
    cam: cam('seq', 14.5, { az: -8 }), lit: 'seqStep', look: {}, scene: 'seq',
    fig: "Tambah 3, atau kalikan 1.5",
  },
  {
    kicker: '2.2', title: "Perubahan linear dan eksponensial", sub: "langkah masukan yang sama, beda atau rasio keluaran yang sama",
    body: `
      <p class="lede">Pada interval masukan yang sama panjang, fungsi <b>linear</b> berubah dengan <b>selisih</b> yang sama; fungsi <b>eksponensial</b> berubah dengan <b>rasio</b> yang sama. Perubahan linear bersifat aditif, perubahan eksponensial bersifat multiplikatif.</p>
      <p>Geser jendela [<i>x</i>, <i>x</i> + ${M.DX}] di sepanjang kedua kurva. Pada ${tex.inline(`f(x) = ${M.A0} + ${M.D}x`)} kenaikannya selalu ${M.D}. Pada ${tex.inline(`g(x) = ${M.G0}(${M.R})^x`)} kenaikannya makin besar, tetapi rasio kedua tingginya selalu ${M.R}:</p>
      <div class="eq">${tex(String.raw`\begin{gathered} f(x + 1) - f(x) = ${M.D} \\ \frac{g(x + 1)}{g(x)} = ${M.R} \end{gathered}`)}</div>
      <p>Kedua bentuk itu mengatakan hal yang sama. ${tex.inline("f(x) = b + mx")} mulai dari <i>b</i> dan menambah <i>m</i> per satuan; ${tex.inline("g(x) = a r^x")} mulai dari <i>a</i> dan mengalikan <i>r</i> per satuan. Barisan aritmetika adalah fungsi linear pada bilangan bulat, dan barisan geometri adalah fungsi eksponensial.</p>
      <p>Pada interval sepanjang 2, fungsi linear menambah ${2 * M.D}, dua kali ${M.D}, sedangkan fungsi eksponensial mengalikan dengan ${tex.inline(`${M.R}^2 = ${g(M.R ** 2)}`)}. Diberikan dua titik, model linearnya adalah ${tex.inline('f(x) = y_i + m(x - x_i)')} dan model eksponensialnya ${tex.inline("g(x) = y_i\\, r^{\\,x - x_i}")}.</p>`,
    cam: cam('lin', 14.5, { az: 8 }), lit: 'linWin', look: {}, scene: 'lin',
    fig: "Selisih 3, rasio 1.5",
  },
  {
    kicker: '2.3', title: "Fungsi eksponensial", sub: "a·bˣ, dan apa yang ditentukan oleh b",
    body: `
      <p class="lede"><b>Fungsi eksponensial</b> berbentuk ${tex.inline("f(x) = a b^x")} dengan nilai awal <i>a</i> ≠ 0 dan basis <i>b</i> &gt; 0, <i>b</i> ≠ 1. Grafiknya melalui (0, <i>a</i>).</p>
      <p>Kurva merah adalah ${tex.inline("y = b^x")} saat <i>b</i> bergerak dari 2 turun melewati 1 ke ${tex.inline(String.raw`\tfrac{1}{2}`)} lalu kembali. Untuk <i>a</i> &gt; 0:</p>
      <ul class="rules">
        <li><i>b</i> &gt; 1: <b>pertumbuhan eksponensial</b>, selalu naik; ${tex.inline(String.raw`f(x) \to \infty`)} saat ${tex.inline(String.raw`x \to \infty`)} dan ${tex.inline(String.raw`f(x) \to 0`)} saat ${tex.inline(String.raw`x \to -\infty`)}.</li>
        <li>0 &lt; <i>b</i> &lt; 1: <b>peluruhan eksponensial</b>, selalu turun; perilaku ujungnya berbalik.</li>
        <li>Daerah asal: semua bilangan real. Daerah hasil: <i>y</i> &gt; 0. Garis <i>y</i> = 0 adalah asimtot mendatar.</li>
        <li>Selalu cekung ke atas, tanpa titik ekstrem dan tanpa titik belok.</li>
      </ul>
      <p>Pada <i>b</i> = 1 kurvanya adalah garis datar <i>y</i> = 1, itulah sebabnya 1 tidak boleh menjadi basis. Jika <i>a</i> &lt; 0, grafiknya terbalik ke bawah sumbu dan kecekungannya berbalik.</p>
      <p><b>Contoh.</b> ${tex.inline(`f(x) = ${M.EX3.a}\\left(\\tfrac{1}{2}\\right)^x`)} mulai dari ${M.EX3.a} dan menjadi separuh pada setiap satuan: ${tex.inline(`f(${M.EX3.x}) = ${M.EX3.a} \\cdot \\tfrac{1}{4} = ${g(M.EX3.a * M.EX3.b ** M.EX3.x)}`)}. Saat <i>x</i> bertambah, nilainya mendekati 0 tetapi tidak pernah mencapainya.</p>`,
    cam: cam('exp', 14, { az: -8 }), lit: 'expLive', look: {}, scene: 'exp',
    fig: "bˣ saat b melewati 1",
  },
  {
    kicker: '2.4', title: "Memanipulasi eksponensial", sub: "pergeseran adalah regangan",
    body: `
      <p class="lede">Sifat-sifat eksponen menuliskan ulang fungsi eksponensial dalam bentuk yang setara, dan setiap bentuk memperlihatkan hal yang berbeda tentang grafiknya.</p>
      <table class="data">
        <tr><th>perkalian</th><td>${tex.inline("b^m b^n = b^{m+n}")}</td></tr>
        <tr><th>pangkat</th><td>${tex.inline("(b^m)^n = b^{mn}")}</td></tr>
        <tr><th>eksponen negatif</th><td>${tex.inline(String.raw`b^{-n} = \dfrac{1}{b^n}`)}</td></tr>
        <tr><th>eksponen rasional</th><td>${tex.inline(String.raw`b^{1/k} = \sqrt[k]{b}`)}</td></tr>
      </table>
      <p>Menurut sifat perkalian, ${tex.inline("2^{x+k} = 2^k \\cdot 2^x")}. Jadi menggeser ${tex.inline("y = 2^x")} ke kiri sejauh <i>k</i> (biru) menghasilkan kurva yang persis sama dengan meregangkannya secara vertikal dengan faktor ${tex.inline('2^k')} (merah). Gambar menyapu <i>k</i> dari 0 sampai 2: titik (${M.X4}, ${2 ** M.X4}) meluncur ke kiri menuju (${M.X4} − <i>k</i>, ${2 ** M.X4}) dan naik ke (${M.X4}, ${tex.inline('2^{1+k}')}), dan keduanya mendarat pada kurva merah.</p>
      <div class="eq">${tex(String.raw`2^{x+${M.SHIFT4}} = 2^${M.SHIFT4} \cdot 2^x = ${2 ** M.SHIFT4} \cdot 2^x`)}</div>
      <p>Translasi horizontal pada fungsi eksponensial selalu merupakan dilatasi vertikal. Sifat-sifat lainnya memberi lebih banyak: ${tex.inline(String.raw`\left(\tfrac{1}{2}\right)^x = 2^{-x}`)} adalah pencerminan ${tex.inline('2^x')} terhadap sumbu-<i>y</i>, dan ${tex.inline("8^{x/3} = (8^{1/3})^x = 2^x")}. Setiap fungsi eksponensial bisa ditulis dengan basis positif mana pun selain 1, termasuk basis natural <i>e</i> ≈ ${f(Math.E, 4)}.</p>`,
    cam: cam('shift', 14, { az: 8 }), lit: 'shiftMoves', look: {}, scene: 'shift',
    fig: "Ke kiri sejauh k, atau ke atas dengan faktor 2ᵏ",
  },
  {
    kicker: '2.5', title: "Model eksponensial", sub: "perubahan persen yang konstan",
    body: `
      <p class="lede">Model eksponensial cocok untuk besaran yang berubah dengan <b>proporsi</b> yang sama dalam waktu yang sama: populasi, investasi, sampel radioaktif.</p>
      <p>Karbon-14 memiliki <b>waktu paruh</b> ${M.HALF.toLocaleString('en-US')} tahun: setiap ${M.HALF.toLocaleString('en-US')} tahun, separuh dari yang tersisa meluruh. Dengan <i>t</i> dalam tahun, persen yang tersisa adalah</p>
      <div class="eq">${tex(String.raw`C(t) = ${M.C0}\left(\tfrac{1}{2}\right)^{t/${M.HALF}}`)}</div>
      <p>Penulisan ulang per satuan memberi faktor tahunan: ${tex.inline(String.raw`\left(\tfrac{1}{2}\right)^{1/${M.HALF}} \approx ${f(0.5 ** (1 / M.HALF), 6)}`)}. Sampel dengan sisa ${M.LEFT5}% berumur sekitar ${Math.round(M.AGE5).toLocaleString('en-US')} tahun, di antara satu dan dua waktu paruh (2.13 menunjukkan cara menyelesaikan <i>t</i>).</p>
      <p>Bentuk lain muncul dari konteksnya:</p>
      <ul class="rules">
        <li><b>Laju persen</b> <i>r</i>: ${tex.inline("f(t) = a(1 + r)^t")} (pertumbuhan) atau ${tex.inline("a(1 - r)^t")} (peluruhan).</li>
        <li><b>Bunga majemuk</b> <i>n</i> kali setahun: $${M.P5.toLocaleString('en-US')} dengan ${M.RATE5 * 100}% per bulan selama ${M.YRS5} tahun menjadi ${tex.inline(String.raw`${M.P5}\left(1 + \tfrac{${M.RATE5}}{${M.NPER5}}\right)^{${M.NPER5 * M.YRS5}} \approx ${f(M.MONTHLY5)}`)}; dengan bunga majemuk kontinu, ${tex.inline(String.raw`${M.P5}e^{${M.RATE5}(${M.YRS5})} \approx ${f(M.CONT5)}`)}.</li>
        <li><b>Dua titik</b> menentukan model ${tex.inline("y = y_i\\, b^{\\,x - x_i}")}. Sebuah kota hipotetis berpenduduk ${M.TWO5[0][1].toLocaleString('en-US')} yang mencapai ${M.TWO5[1][1].toLocaleString('en-US')} dalam ${M.TWO5[1][0]} tahun memiliki ${tex.inline(String.raw`b = \left(\tfrac{${M.TWO5[1][1]}}{${M.TWO5[0][1]}}\right)^{1/${M.TWO5[1][0]}} \approx ${f(M.B5, 4)}`)}: pertumbuhan ${f((M.B5 - 1) * 100)}% per tahun.</li>
        <li><b>Data</b>: regresi eksponensial pada kalkulator mencari <i>a</i> dan <i>b</i> yang paling cocok dengan diagram pencar.</li>
      </ul>
      <p>Sebuah model hanya sebaik asumsinya: model bisa berhenti cocok di luar data, atau begitu batas nyata (makanan, ruang) tercapai.</p>`,
    cam: cam('decay', 17, { az: -8 }), lit: 'decayHalves', look: {}, scene: 'decay',
    fig: "Karbon-14, separuh setiap 5730 tahun",
  },
  {
    kicker: '2.6', title: "Memilih model: residu", sub: "apa yang terlewat oleh model",
    body: `
      <p class="lede"><b>Residu</b> adalah nilai sebenarnya dikurangi nilai yang diprediksi model. Sebuah model sesuai bila <b>plot residunya</b> tidak menunjukkan pola.</p>
      <div class="eq">${tex(String.raw`\text{residual} = y - \hat y`)}</div>
      <p>Jumlahnya hipotetis: biakan bakteri yang dihitung setiap jam. Dua model dicocokkan pada data itu, garis kuadrat terkecil ${tex.inline(`\\hat y = ${f(L.a)} + ${f(L.b)}x`)} (biru) dan fungsi eksponensial ${tex.inline(`\\hat y = ${f(X.a)}(${f(X.b, 3)})^x`)} (merah).</p>
      <table class="data">
        ${tr('hour', M.HOURS, x => x)}
        ${tr('count', M.COUNTS, y => y)}
        ${tr("residu linear", M.RES_LIN, r => f(r, 0))}
        ${tr("residu eksponensial", M.RES_EXP, r => f(r, 0))}
      </table>
      <p>Residu garis itu positif, negatif, lalu positif lagi: berbentuk U, tanda kelengkungan yang tidak bisa diikuti garis. Residu fungsi eksponensial tersebar di atas dan di bawah 0 tanpa pola, jadi model eksponensial adalah pilihan yang lebih baik.</p>
      <p>Tandanya langsung terbaca: residu positif berarti model <b>menaksir terlalu rendah</b> di titik itu, residu negatif berarti model <b>menaksir terlalu tinggi</b>. Pada jam ke-3 garis memprediksi ${f(M.linHat(3), 0)} sedangkan nilai sebenarnya ${M.COUNTS[3]}, taksiran terlalu tinggi sebesar ${f(-M.RES_LIN[3], 0)}.</p>`,
    cam: cam('resid', 16.5, { az: 6, dy: 0.7 }), lit: 'residPlotExp', look: {}, scene: 'resid',
    fig: "Dua model, dua plot residu",
  },
  {
    kicker: '2.7', title: "Komposisi fungsi", sub: "keluaran satu fungsi menjadi masukan fungsi berikutnya",
    body: `
      <p class="lede"><b>Komposisi</b> ${tex.inline('f(g(x))')}, juga ditulis ${tex.inline(String.raw`(f \circ g)(x)`)}, menerapkan <i>g</i> terlebih dahulu lalu <i>f</i> pada hasilnya.</p>
      <p>Di sini ${tex.inline("g(x) = x - 1")} dan ${tex.inline("f(x) = 2^x")}. Ikuti titik-titik ke bawah: <i>x</i> di garis atas, lalu <i>g</i>(<i>x</i>), yaitu kurang satu, lalu 2 dipangkatkan dengan nilai itu.</p>
      <div class="eq">${tex(String.raw`x = ${M.X7} \;\xrightarrow{\;g\;}\; ${M.g7(M.X7)} \;\xrightarrow{\;f\;}\; 2^{${M.g7(M.X7)}} = ${M.f7(M.g7(M.X7))}`)}</div>
      <p>Jadi ${tex.inline("f(g(x)) = 2^{x-1}")}. Urutan sebaliknya adalah fungsi yang berbeda: ${tex.inline("g(f(x)) = 2^x - 1")}, dan ${tex.inline(`g(f(${M.X7})) = ${M.g7(M.f7(M.X7))}`)}, bukan ${M.f7(M.g7(M.X7))}. Secara umum ${tex.inline(String.raw`f(g(x)) \ne g(f(x))`)}.</p>
      <ul class="rules">
        <li>Daerah asal ${tex.inline('f(g(x))')} adalah masukan <i>g</i> yang keluarannya berada di daerah asal <i>f</i>.</li>
        <li><b>Fungsi identitas</b> ${tex.inline("I(x) = x")} tidak mengubah apa pun: ${tex.inline('f(I(x)) = I(f(x)) = f(x)')}.</li>
        <li>Transformasi adalah komposisi: ${tex.inline('f(x - 1)')} mengomposisikan <i>f</i> dengan pergeseran aditif pada masukan, ${tex.inline('3f(x)')} mengomposisikan perkalian dengan 3 setelah <i>f</i>.</li>
        <li><b>Menguraikan</b> sebuah fungsi mencari bagian-bagian yang dikomposisikan: ${tex.inline("h(x) = (x^2 + 1)^3")} adalah ${tex.inline('f(g(x))')} dengan ${tex.inline("g(x) = x^2 + 1")} dan ${tex.inline("f(x) = x^3")}.</li>
      </ul>
      <p>Komposisi juga bisa dibaca dari tabel atau grafik: cari <i>g</i>(<i>x</i>), lalu cari nilai itu sebagai masukan <i>f</i>.</p>`,
    cam: cam('comp', 16, { az: -6, dx: -0.2 }), lit: 'compF', look: {}, scene: 'comp',
    fig: "x, lalu x − 1, lalu 2 dipangkatkan dengan nilai itu",
  },
  {
    kicker: '2.8', title: "Fungsi invers", sub: "membatalkan sebuah fungsi",
    body: `
      <p class="lede"><b>Invers</b> ${tex.inline('f^{-1}')} dari sebuah fungsi membalikkannya: jika ${tex.inline("f(a) = b")} maka ${tex.inline("f^{-1}(b) = a")}, dan ${tex.inline("f^{-1}(f(x)) = f(f^{-1}(x)) = x")}.</p>
      <p>Menukar masukan dan keluaran mencerminkan grafik terhadap ${tex.inline("y = x")}: titik (<i>a</i>, <i>b</i>) pada <i>f</i> menjadi (<i>b</i>, <i>a</i>) pada ${tex.inline('f^{-1}')}. Daerah asal <i>f</i> menjadi daerah hasil ${tex.inline('f^{-1}')}, dan daerah hasilnya menjadi daerah asal.</p>
      <p>Fungsi invers hanya ada jika <i>f</i> <b>satu-satu</b>: setiap keluaran berasal dari satu masukan saja. Garis biru ${tex.inline("y = c")} memotong seluruh parabola ${tex.inline("y = x^2")} dua kali, di ${tex.inline(String.raw`x = \pm\sqrt{c}`)}, sehingga ${tex.inline('x^2')} tidak punya invers pada seluruh bilangan real. <b>Membatasi daerah asal</b> pada <i>x</i> ≥ 0 mempertahankan bagian yang satu-satu, dan di sana inversnya adalah ${tex.inline(String.raw`f^{-1}(x) = \sqrt{x}`)} (merah).</p>
      <p><b>Mencari invers.</b> Tulis ${tex.inline(`y = ${M.LIN8.m}x - ${-M.LIN8.b}`)}, tukar <i>x</i> dan <i>y</i>, lalu selesaikan untuk <i>y</i>:</p>
      <div class="eq">${tex(String.raw`x = ${M.LIN8.m}y - ${-M.LIN8.b} \implies f^{-1}(x) = \frac{x + ${-M.LIN8.b}}{${M.LIN8.m}}`)}</div>
      <p>Periksa: ${tex.inline(`f(${M.LIN8.x}) = ${M.LIN8.m * M.LIN8.x + M.LIN8.b}`)} dan ${tex.inline(String.raw`f^{-1}(${M.LIN8.m * M.LIN8.x + M.LIN8.b}) = \frac{${M.LIN8.m * M.LIN8.x + M.LIN8.b} + ${-M.LIN8.b}}{${M.LIN8.m}} = ${M.LIN8.x}`)}. Invers membatalkan <i>f</i> langkah demi langkah dalam urutan terbalik: tambahkan ${-M.LIN8.b}, lalu bagi dengan ${M.LIN8.m}.</p>`,
    cam: cam('inv', 15, { az: 8 }), lit: 'invMirror', look: {}, scene: 'inv',
    fig: "x² pada x ≥ 0 dan cerminnya √x",
  },
  {
    kicker: '2.9', title: "Ekspresi logaritma", sub: "eksponen yang dicari",
    body: `
      <p class="lede"><b>Logaritma</b> ${tex.inline(String.raw`\log_b c`)} adalah eksponen <i>a</i> yang mengubah basis <i>b</i> menjadi <i>c</i>, untuk <i>b</i> &gt; 0, <i>b</i> ≠ 1 dan <i>c</i> &gt; 0:</p>
      <div class="eq">${tex(String.raw`\log_b c = a \iff b^a = c`)}</div>
      <table class="data">
        <tr><th>ekspresi</th>${M.EX9.map(([b, c]) => `<td>${tex.inline(String.raw`\log_{${b}} ${c < 1 && c > 0 ? String.raw`\tfrac{1}{${1 / c}}` : c}`)}</td>`).join('')}</tr>
        <tr><th>karena</th>${M.EX9.map(([b, c]) => { const a = Math.round(Math.log(c) / Math.log(b)); return `<td>${tex.inline(`${b}^{${a}} = ${c < 1 && c > 0 ? String.raw`\tfrac{1}{${1 / c}}` : c}`)}</td>`; }).join('')}</tr>
        <tr><th>nilai</th>${M.EX9.map(([b, c]) => `<td>${g(Math.round(Math.log(c) / Math.log(b)))}</td>`).join('')}</tr>
      </table>
      <p>Dua basis punya nama sendiri: <b>logaritma biasa</b> ${tex.inline(String.raw`\log x`)} berbasis 10, dan <b>logaritma natural</b> ${tex.inline(String.raw`\ln x`)} berbasis <i>e</i>. Selalu ${tex.inline(String.raw`\log_b 1 = 0`)} dan ${tex.inline(String.raw`\log_b b = 1`)}.</p>
      <p>Gambar meletakkan nilai-nilai ${tex.inline("c = 10^u")} pada <b>skala logaritmik</b> (merah), di bawah eksponennya ${tex.inline(String.raw`u = \log_{10} c`)} (biru). Panjang yang sama pada skala berarti rasio yang sama: 1 ke 10, 10 ke 100, dan 100 ke 1000 berjarak sama. Begitulah skala logaritmik memuat nilai-nilai yang ukurannya sangat berbeda pada satu garis.</p>
      <p>Taksiran diperoleh dari pangkat-pangkat di dekatnya: ${M.EST9} berada di antara 10 dan 100, jadi ${tex.inline(String.raw`\log_{10} ${M.EST9}`)} berada di antara 1 dan 2; nilainya ${f(Math.log10(M.EST9), 3)}.</p>`,
    cam: cam('scale', 16.5, { az: -6, dx: 0.2 }), lit: 'scaleMark', look: {}, scene: 'scale',
    fig: "Eksponen di atas skala logaritmik",
  },
  {
    kicker: '2.10', title: "Invers fungsi eksponensial", sub: "logaritma membatalkan bˣ",
    body: `
      <p class="lede">${tex.inline("f(x) = b^x")} adalah fungsi satu-satu, sehingga punya invers, dan inversnya adalah logaritma ${tex.inline(String.raw`f^{-1}(x) = \log_b x`)}.</p>
      <p>Tukar setiap baris tabel ${tex.inline("y = 2^x")} dan kamu mendapat tabel ${tex.inline(String.raw`y = \log_2 x`)}. Titik-titik merah pada gambar melakukan persis itu: setiap (<i>x</i>, 2<sup><i>x</i></sup>) terbang melintasi ${tex.inline("y = x")} menjadi (2<sup><i>x</i></sup>, <i>x</i>).</p>
      <table class="data">
        ${tr("<i>x</i>", M.XS10, x => g(x))}
        ${tr("2<sup><i>x</i></sup>", M.XS10, x => g(2 ** x))}
      </table>
      <table class="data">
        ${tr("<i>x</i>", M.XS10, x => g(2 ** x))}
        ${tr("log<sub>2</sub> <i>x</i>", M.XS10, x => g(x))}
      </table>
      <p>Jadi kedua fungsi saling menukar cirinya. ${tex.inline('b^x')} berdaerah asal semua bilangan real, daerah hasil <i>y</i> &gt; 0 dan asimtot mendatar <i>y</i> = 0; ${tex.inline(String.raw`\log_b x`)} berdaerah asal <i>x</i> &gt; 0, daerah hasil semua bilangan real dan asimtot tegak <i>x</i> = 0. Masing-masing membatalkan yang lain:</p>
      <div class="eq">${tex(String.raw`\log_b\left(b^x\right) = x \quad\text{for all } x, \qquad b^{\log_b x} = x \quad\text{for } x > 0`)}</div>
      <p>Untuk basis <i>e</i>, ${tex.inline('e^x')} dan ${tex.inline(String.raw`\ln x`)} saling invers: ${tex.inline(String.raw`\ln e^{${M.XS10.at(-1)}} = ${M.XS10.at(-1)}`)} dan ${tex.inline(String.raw`e^{\ln ${M.EST9}} = ${M.EST9}`)}.</p>`,
    cam: cam('swap', 16, { az: 8, dx: 0.4 }), lit: 'swapPts', look: {}, scene: 'swap',
    fig: "Setiap baris 2ˣ, ditukar",
  },
  {
    kicker: '2.11', title: "Fungsi logaritma", sub: "kalikan masukan, tambahkan ke keluaran",
    body: `
      <p class="lede"><b>Fungsi logaritma</b> berbentuk ${tex.inline(String.raw`f(x) = a \log_b x`)} dengan <i>a</i> ≠ 0, <i>b</i> &gt; 0 dan <i>b</i> ≠ 1. Fungsi ini mengubah perubahan multiplikatif menjadi perubahan aditif.</p>
      <p>Pada ${tex.inline(String.raw`y = \log_2 x`)}, setiap penggandaan masukan menambah 1 pada keluaran: tangga biru berjalan dari (1, 0) ke (2, 1), (4, 2), (8, 3), (16, 4). Pada interval masukan dengan <b>rasio</b> yang sama, keluarannya berubah dengan <b>selisih</b> yang sama: persis kebalikan dari fungsi eksponensial.</p>
      <table class="data">
        ${tr("<i>x</i>", M.DOUBLES, x => x)}
        ${tr("log<sub>2</sub> <i>x</i>", M.DOUBLES, x => Math.log2(x))}
      </table>
      <p>Untuk <i>a</i> &gt; 0 dan <i>b</i> &gt; 1:</p>
      <ul class="rules">
        <li>Daerah asal <i>x</i> &gt; 0, daerah hasil semua bilangan real; titik potong sumbu-<i>x</i> adalah (1, 0).</li>
        <li>Sumbu-<i>y</i> adalah asimtot tegak: ${tex.inline(String.raw`\log_b x \to -\infty`)} saat ${tex.inline(String.raw`x \to 0^+`)}.</li>
        <li>Selalu naik dan selalu cekung ke bawah; ${tex.inline(String.raw`\log_b x \to \infty`)} saat ${tex.inline(String.raw`x \to \infty`)}, tetapi lebih lambat daripada pangkat positif mana pun dari <i>x</i>.</li>
        <li>Tanpa titik ekstrem dan tanpa titik belok. Untuk 0 &lt; <i>b</i> &lt; 1 fungsinya selalu turun (dan cekung ke atas).</li>
      </ul>
      <p>Kelambatannya adalah ciri khasnya: keluaran naik 1 setiap kali masukan berlipat dua, sehingga ${tex.inline(String.raw`\log_2 x`)} baru mencapai 10 pada <i>x</i> = ${2 ** 10}.</p>`,
    cam: cam('log', 17.5, { az: -8, dx: 0.2 }), lit: 'logSteps', look: {}, scene: 'log',
    fig: "Gandakan x, tambahkan 1 pada y",
  },
  {
    kicker: '2.12', title: "Memanipulasi logaritma", sub: "regangan adalah pergeseran",
    body: `
      <p class="lede">Setiap sifat eksponen punya kembaran dalam logaritma, karena logaritma adalah eksponen.</p>
      <table class="data">
        <tr><th>perkalian</th><td>${tex.inline(String.raw`\log_b(xy) = \log_b x + \log_b y`)}</td></tr>
        <tr><th>pembagian</th><td>${tex.inline(String.raw`\log_b \dfrac{x}{y} = \log_b x - \log_b y`)}</td></tr>
        <tr><th>pangkat</th><td>${tex.inline(String.raw`\log_b x^n = n \log_b x`)}</td></tr>
        <tr><th>perubahan basis</th><td>${tex.inline(String.raw`\log_b x = \dfrac{\log_a x}{\log_a b}`)}</td></tr>
      </table>
      <p>Menurut sifat perkalian, ${tex.inline(String.raw`\log_2(kx) = \log_2 k + \log_2 x`)}. Menekan ${tex.inline(String.raw`y = \log_2 x`)} ke arah sumbu-<i>y</i> dengan faktor 1/<i>k</i> (biru) menghasilkan kurva yang sama dengan mengangkatnya sebesar ${tex.inline(String.raw`\log_2 k`)} (merah). Saat <i>k</i> bergerak dari 1 sampai 4, titik (${M.X12}, 1) bergerak masuk ke (${M.X12}/<i>k</i>, 1) dan naik ke (${M.X12}, 1 + ${tex.inline(String.raw`\log_2 k`)}), keduanya pada kurva merah.</p>
      <p>Jadi dilatasi horizontal pada logaritma adalah translasi vertikal, kembaran dari 2.4. Sifat pangkat membuat ${tex.inline(String.raw`\log_b x^n`)} menjadi dilatasi vertikal dengan faktor <i>n</i>, dan ${tex.inline(String.raw`\log_b \tfrac{1}{x} = -\log_b x`)} menjadi pencerminan terhadap sumbu-<i>x</i>.</p>
      <p><b>Contoh.</b> ${tex.inline(String.raw`\log_2 ${M.EX12.a * M.EX12.b} = \log_2 ${M.EX12.a} + \log_2 ${M.EX12.b} \approx 3 + ${f(Math.log2(M.EX12.b), 4)} = ${f(Math.log2(M.EX12.a * M.EX12.b), 4)}`)}; ${tex.inline(String.raw`\log_2 ${M.EX12.q[0]} - \log_2 ${M.EX12.q[1]} = \log_2 ${M.EX12.q[0] / M.EX12.q[1]} = ${Math.log2(M.EX12.q[0] / M.EX12.q[1])}`)}; dan dengan perubahan basis, ${tex.inline(String.raw`\log_${M.EX12.cb[0]} ${M.EX12.cb[1]} = \dfrac{\ln ${M.EX12.cb[1]}}{\ln ${M.EX12.cb[0]}} \approx ${f(ln(M.EX12.cb[1]) / ln(M.EX12.cb[0]), 4)}`)}. Setiap fungsi logaritma adalah kelipatan konstan dari ${tex.inline(String.raw`\ln x`)}.</p>`,
    cam: cam('lshift', 14, { az: 8 }), lit: 'lshiftMoves', look: {}, scene: 'lshift',
    fig: "Masuk dengan faktor 1/k, atau naik sebesar log₂ k",
  },
  {
    kicker: '2.13', title: "Persamaan dan pertidaksamaan eksponensial dan logaritma", sub: "batalkan, lalu periksa",
    body: `
      <p class="lede">Untuk menyelesaikan persamaan eksponensial, pisahkan pangkatnya lalu ambil logaritma; untuk menyelesaikan persamaan logaritma, pisahkan lognya lalu eksponenkan. Invers membatalkan fungsinya.</p>
      <p>Gambar menyelesaikan ${tex.inline(`${M.A13} \\cdot 2^x = c`)} untuk setiap taraf <i>c</i> sekaligus: kurva memotong garis biru di ${tex.inline(String.raw`x = \log_2 \tfrac{c}{3}`)}. Pada ${tex.inline(`c = ${M.LEVEL13}`)}:</p>
      <div class="eq">${tex(String.raw`\begin{aligned} ${M.A13} \cdot 2^x &= ${M.LEVEL13} \\ 2^x &= ${M.LEVEL13 / M.A13} \\ x &= \log_2 ${M.LEVEL13 / M.A13} = ${M.solve13(M.LEVEL13)} \end{aligned}`)}</div>
      <p><b>Pertidaksamaan</b> ${tex.inline(`${M.A13} \\cdot 2^x > ${M.LEVEL13}`)} hanya membutuhkan arahnya: ${tex.inline('2^x')} naik, sehingga berlaku untuk <i>x</i> &gt; ${M.solve13(M.LEVEL13)}, bagian sumbu yang merah. Fungsi turun (basis di antara 0 dan 1) membalik tanda pertidaksamaan.</p>
      <p><b>Dengan basis <i>e</i>.</b> ${tex.inline(`${M.EX13.a}e^{${M.EX13.k}t} = ${M.EX13.y}`)} memberi ${tex.inline(`e^{${M.EX13.k}t} = ${M.EX13.y / M.EX13.a}`)}, sehingga ${tex.inline(String.raw`t = \frac{\ln ${M.EX13.y / M.EX13.a}}{${M.EX13.k}} \approx ${f(ln(M.EX13.y / M.EX13.a) / M.EX13.k, 3)}`)}.</p>
      <p><b>Persamaan logaritma.</b> ${tex.inline(String.raw`\log_2 x + \log_2(x - 2) = 3`)} digabung menjadi ${tex.inline(String.raw`\log_2\big(x(x - 2)\big) = 3`)}, sehingga ${tex.inline("x^2 - 2x = 8")} dan <i>x</i> = 4 atau <i>x</i> = −2. Namun −2 berada di luar daerah asal ${tex.inline(String.raw`\log_2 x`)}: ia adalah <b>akar palsu</b>. Satu-satunya penyelesaian adalah <i>x</i> = 4. Selalu periksa penyelesaian pada persamaan semula.</p>
      <p>Langkah yang sama mencari invers: ${tex.inline(`y = ${M.A13} \\cdot 2^x`)} memiliki ${tex.inline(String.raw`f^{-1}(x) = \log_2 \tfrac{x}{3}`)}.</p>`,
    cam: cam('solve', 14.5, { az: -8 }), lit: 'solveRoot', look: {}, scene: 'solve',
    fig: "Tempat 3 · 2ˣ bertemu dengan suatu taraf",
  },
  {
    kicker: '2.14', title: "Model logaritma", sub: "naik cepat dulu, lalu melambat",
    body: `
      <p class="lede">Model logaritma ${tex.inline(String.raw`y = a + b\ln x`)} cocok untuk besaran yang tumbuh cepat pada awalnya lalu makin lambat, atau besaran yang <b>rasio</b> masukan yang sama menghasilkan <b>selisih</b> keluaran yang sama.</p>
      <p>Datanya hipotetis: kecepatan mengetik seorang juru ketik, dalam kata per menit, setelah tiap minggu berlatih. Regresi logaritmik memberi</p>
      <div class="eq">${tex(String.raw`\hat y = ${f(M.LOG14.a)} + ${f(M.LOG14.b)}\ln x`)}</div>
      <p>Setiap penggandaan jumlah minggu menambah ${tex.inline(String.raw`${f(M.LOG14.b)} \ln 2 \approx ${f(M.LOG14.b * ln(2))}`)} kata per menit: dari minggu 1 ke 2 sebanyak dari minggu 4 ke 8. Prediksi pada minggu ke-10, ${tex.inline(`\\hat y \\approx ${f(M.logHat(10), 1)}`)}, adalah <b>ekstrapolasi</b> di luar data, yang kurang bisa dipercaya.</p>
      <p>Skala logaritmik mengukur banyak besaran nyata, karena nilainya mencakup banyak pangkat 10:</p>
      <ul class="rules">
        <li><b>Tingkat bunyi</b> dalam desibel: ${tex.inline(String.raw`L = 10 \log_{10} \tfrac{I}{I_0}`)}. Menggandakan intensitas menambah ${tex.inline(String.raw`10\log_{10} 2 \approx ${f(M.DB14)}`)} dB; mengalikannya dengan 10 menambah 10 dB.</li>
        <li><b>Keasaman</b>: ${tex.inline(String.raw`\text{pH} = -\log_{10}[\text{H}^+]`)}. Larutan dengan ${tex.inline("[\\text{H}^+] = 10^{-3}")} memiliki pH 3; konsentrasi sepuluh kali lipat menurunkan pH sebesar 1.</li>
      </ul>
      <p>Model logaritma dan eksponensial saling invers: jika <i>y</i> tumbuh secara eksponensial terhadap <i>x</i>, maka <i>x</i> tumbuh secara logaritmik terhadap <i>y</i>.</p>`,
    cam: cam('lmodel', 15.5, { az: 8 }), lit: 'lmFit', look: {}, scene: 'lmodel',
    fig: "Kecepatan mengetik terhadap minggu latihan",
  },
  {
    kicker: '2.15', title: "Plot semi-log", sub: "data eksponensial, diluruskan",
    body: `
      <p class="lede"><b>Plot semi-log</b> mempertahankan sumbu-<i>x</i> linear dan menempatkan <i>y</i> pada skala logaritmik. Di dalamnya, data eksponensial jatuh pada garis lurus.</p>
      <p>Ambil logaritma dari model eksponensial ${tex.inline("y = a b^x")}:</p>
      <div class="eq">${tex(String.raw`\log_{10} y = \log_{10} a + x \log_{10} b`)}</div>
      <p>Itu adalah garis dalam ${tex.inline(String.raw`\log_{10} y`)}, dengan gradien ${tex.inline(String.raw`\log_{10} b`)} dan titik potong vertikal ${tex.inline(String.raw`\log_{10} a`)}. Basis <i>n</i> &gt; 1 mana pun bekerja dengan cara yang sama.</p>
      <p>Jumlah bakteri pada 2.6 (hipotetis) melengkung ke atas pada kertas biasa dan sejajar pada kertas semi-log. Garis yang paling cocok adalah ${tex.inline(String.raw`\log_{10}\hat y = ${f(X.la, 4)} + ${f(X.lb, 4)}x`)}, sehingga</p>
      <div class="eq">${tex(String.raw`\begin{aligned} a &= 10^{${f(X.la, 4)}} \approx ${f(X.a)} \\ b &= 10^{${f(X.lb, 4)}} \approx ${f(X.b, 3)} \end{aligned}`)}</div>
      <p>Modelnya ${tex.inline(`\\hat y = ${f(X.a)}(${f(X.b, 3)})^x`)}: sekitar ${f((X.b - 1) * 100, 0)}% bakteri lebih banyak setiap jam.</p>
      <p>Plot semi-log adalah alat sekaligus uji: data yang membentuk garis lurus bersifat eksponensial; data yang tetap melengkung tidak, dan memerlukan model lain.</p>`,
    cam: cam('semi', 18, { az: -6 }), lit: 'semiLine', look: {}, scene: 'semi',
    fig: "Jumlah yang sama pada dua jenis kertas",
  },
];

const s = (st, key) => M.clk(st, key);
export const PLATES = {
  // opener
  openExp: { text: "y = 2ˣ: positif untuk setiap x, bernilai 1 pada x = 0, dan berlipat dua setiap bergeser 1 ke kanan.", facts: () => [['2⁻²', g(M.exp2(-2))], ['2³', `${M.exp2(3)}`]] },
  openLog: { text: "y = log₂ x, pangkat 2 yang menghasilkan x. Hanya terdefinisi untuk x > 0; melalui (1, 0) dan (2, 1).", facts: () => [["log₂ 8", `${Math.log2(8)}`], ["log₂ 1", '0']] },
  openMirror: { text: "Pencerminan terhadap y = x menukar koordinat setiap titik, sehingga mengubah grafik sebuah fungsi menjadi grafik inversnya.", facts: () => [["(a, b)", "→ (b, a)"]] },
  openPair: { text: "Sebuah titik pada y = 2ˣ dan bayangan cerminnya pada y = log₂ x. Penghubung abu-abu memotong y = x secara tegak lurus.", facts: st => { const u = M.open(s(st, 'open')); return [["pada 2ˣ", `(${g(u, 2)}, ${g(M.exp2(u), 2)})`], ["pada log₂ x", `(${g(M.exp2(u), 2)}, ${g(u, 2)})`]]; } },
  // 2.1
  seqArith: { text: `Barisan aritmetika: mulai dari ${M.A0}, tambahkan ${M.D}. Titik-titiknya terletak pada satu garis.`, facts: () => [['a₀', `${M.A0}`], ['d', `${M.D}`], ['a₆', `${M.arith(M.NSEQ)}`]] },
  seqGeom: { text: `Barisan geometri: mulai dari ${M.G0}, kalikan ${M.R}. Setiap kenaikan adalah ${M.R} kali kenaikan sebelumnya.`, facts: () => [['g₀', `${M.G0}`], ['r', `${M.R}`], ['g₆', g(M.geom(M.NSEQ), 2)]] },
  seqStep: { text: "Satu langkah dari n ke n + 1. Kenaikan biru selalu sama; kenaikan merah makin besar, tetapi selalu dengan faktor yang sama.", facts: st => { const { k } = M.seqStep(s(st, 'seq')); return [['n', `${k} → ${k + 1}`], ['a', `+${M.arith(k + 1) - M.arith(k)}`], ['g', `${g(M.geom(k), 3)} → ${g(M.geom(k + 1), 3)}`]]; } },
  // 2.2
  linLine: { text: `f(x) = ${M.A0} + ${M.D}x: laju perubahan konstan, ${M.D} per satuan.`, facts: () => [['slope', `${M.D}`], ['f(0)', `${M.A0}`]] },
  linExp: { text: `g(x) = ${M.G0} · ${M.R}ˣ: rasio konstan, ×${M.R} per satuan. Laju perubahannya terus bertambah.`, facts: () => [["rasio per satuan", `${M.R}`], ['g(0)', `${M.G0}`]] },
  linWin: { text: "Interval selebar 1, bergeser. Di mana pun letaknya, garis naik dengan jumlah yang sama dan fungsi eksponensial dengan faktor yang sama.", facts: st => { const x = M.win(s(st, 'lin')); return [["perubahan f", `+${f(M.lin(x + 1) - M.lin(x))}`], ["perubahan g", `+${f(M.expo(x + 1) - M.expo(x))}`], ["rasio g", f(M.expo(x + 1) / M.expo(x))]]; } },
  // 2.3
  expGhosts: { text: "y = 2ˣ dan y = (1/2)ˣ = 2⁻ˣ: pertumbuhan dan peluruhan, masing-masing adalah pencerminan yang lain terhadap sumbu-y.", facts: () => [["2ˣ pada x = 3", '8'], ["(1/2)ˣ pada x = 3", '0.125']] },
  expLive: { text: "y = bˣ saat b berubah. Di atas 1 fungsi tumbuh, di bawah 1 meluruh, dan tepat pada 1 ia adalah konstanta 1.", facts: st => { const b = M.b3(s(st, 'exp')); return [['b', f(b)], ['kind', b > 1.005 ? 'growth' : b < 0.995 ? 'decay' : 'constant']]; } },
  expIntercept: { text: "Setiap bˣ bernilai 1 pada x = 0, karena b⁰ = 1. Untuk a · bˣ titik potongnya adalah a.", facts: () => [['b⁰', '1']] },
  // 2.4
  shiftBase: { text: "y = 2ˣ melalui titik (1, 2).", facts: () => [["di x = 1", `${2 ** M.X4}`]] },
  shiftLive: { text: "y = 2ˣ⁺ᵏ, yang sama dengan 2ᵏ · 2ˣ menurut sifat perkalian.", facts: st => { const k = M.k4(s(st, 'shift')); return [['k', f(k)], ['2ᵏ', f(2 ** k)]]; } },
  shiftMoves: { text: "Gerakan biru menggeser ke kiri sejauh k; gerakan merah meregangkan ke atas sebesar 2ᵏ. Keduanya mendarat pada kurva baru yang sama.", facts: st => { const k = M.k4(s(st, 'shift')); return [['left', f(k)], ["naik ×", f(2 ** k)]]; } },
  // 2.5
  decayCurve: { text: `C(t) = ${M.C0}(1/2)^(t/${M.HALF}): persen karbon-14 yang tersisa setelah t tahun.`, facts: () => [['C(0)', `${M.C0}%`], ["faktor tahunan", f(0.5 ** (1 / M.HALF), 6)]] },
  decayHalves: { text: `Setelah 1, 2, dan 3 waktu paruh (${M.HALF}, ${2 * M.HALF}, dan ${3 * M.HALF} tahun), tersisa 50%, 25%, dan 12.5%.`, facts: () => [['half-life', `${M.HALF.toLocaleString('en-US')} yr`]] },
  decayNow: { text: "Sebuah sampel saat menua. Mengukur persen yang tersisa dan menyelesaikan C(t) untuk t memberi umurnya.", facts: st => { const a = M.age5(s(st, 'decay')); return [['age', `${Math.round(a).toLocaleString('en-US')} yr`], ['left', `${f(M.c14(a), 1)}%`]]; } },
  // 2.6
  residData: { text: "Jumlah hipotetis biakan bakteri, sekali setiap jam selama enam jam.", facts: () => [["jam ke-0", `${M.COUNTS[0]}`], ["jam ke-6", `${M.COUNTS[6]}`]] },
  residLin: { text: `Garis kuadrat terkecil ŷ = ${f(L.a)} + ${f(L.b)}x. Garis ini melewatkan lengkungan pada data.`, facts: () => [['slope', f(L.b)], ['intercept', f(L.a)]] },
  residExp: { text: `Regresi eksponensial ŷ = ${f(X.a)}(${f(X.b, 3)})ˣ.`, facts: () => [['a', f(X.a)], ['b', f(X.b, 3)]] },
  residPlotLin: { text: "Residu garis: positif di ujung-ujung dan negatif di tengah. Adanya pola berarti ada model yang lebih baik.", facts: () => [["jam ke-3", f(M.RES_LIN[3], 1)], ["jam ke-6", f(M.RES_LIN[6], 1)]] },
  residPlotExp: { text: "Residu fungsi eksponensial, pada skala sepuluh kali lebih halus: kecil dan tanpa pola. Model ini sesuai.", facts: () => [['largest', f(Math.max(...M.RES_EXP.map(Math.abs)), 1)]] },
  // 2.7
  compX: { text: "Masukan, pada garis atas.", facts: st => [['x', f(M.x7(s(st, 'comp')))]] },
  compG: { text: "g(x) = x − 1, diterapkan lebih dulu: setiap masukan bergeser 1 ke kiri.", facts: st => { const x = M.x7(s(st, 'comp')); return [['g(x)', f(M.g7(x))]]; } },
  compF: { text: "f(u) = 2^u, diterapkan pada keluaran g. Bersama-sama, f(g(x)) = 2^(x − 1).", facts: st => { const x = M.x7(s(st, 'comp')); return [['f(g(x))', f(M.f7(M.g7(x)))], ['g(f(x))', f(M.g7(M.f7(x)))]]; } },
  // 2.8
  invF: { text: "f(x) = x² dengan daerah asal dibatasi pada x ≥ 0: sekarang setiap keluaran berasal dari satu masukan.", facts: () => [['domain', "x ≥ 0"], ['range', "y ≥ 0"]] },
  invLeft: { text: "Separuh kiri parabola. Dengannya, setiap tinggi positif berasal dari dua masukan, x dan −x, dan tidak ada invers.", facts: () => [['(−2)²', '4'], ['2²', '4']] },
  invInv: { text: "f⁻¹(x) = √x: parabola terbatas yang dicerminkan terhadap y = x.", facts: () => [['domain', "x ≥ 0"], ['range', "y ≥ 0"]] },
  invLine: { text: "Garis mendatar y = c memotong y = x² di x = ±√c: dua masukan, satu keluaran.", facts: st => { const c = M.c8(s(st, 'inv')); return [['c', f(c)], ['x', `±${f(Math.sqrt(c))}`]]; } },
  invMirror: { text: "y = x, dan penghubung dari (√c, c) pada f ke (c, √c) pada f⁻¹: pasangan yang sama dengan koordinat tertukar.", facts: st => { const c = M.c8(s(st, 'inv')); return [["pada f", `(${f(Math.sqrt(c))}, ${f(c)})`], ["pada f⁻¹", `(${f(c)}, ${f(Math.sqrt(c))})`]]; } },
  // 2.9
  scaleExp: { text: "Garis eksponen: log₁₀ c, dari 0 sampai 3, berjarak sama.", facts: () => [["log₁₀ 1", '0'], ["log₁₀ 1000", '3']] },
  scaleLog: { text: "Skala logaritmik: 1 ke 10, 10 ke 100, dan 100 ke 1000 menempuh panjang yang sama, dan 2 berada pada log₁₀ 2 ≈ 0.301 dari jalan.", facts: () => [["log₁₀ 2", f(Math.log10(2), 3)], ["log₁₀ 5", f(Math.log10(5), 3)]] },
  scaleMark: { text: "Nilai c pada skala logaritmik dan eksponennya di atasnya: c = 10^u tepat ketika u = log₁₀ c.", facts: st => { const u = M.u9(s(st, 'scale')); return [['u', f(u, 3)], ["c = 10^u", f(10 ** u)]]; } },
  // 2.10
  swapExp: { text: "y = 2ˣ. Asimtot mendatar y = 0 menjadi asimtot tegak invers x = 0.", facts: () => [['domain', "semua bilangan real"], ['range', "y > 0"]] },
  swapLog: { text: "y = log₂ x, invers dari 2ˣ.", facts: () => [['domain', "x > 0"], ['range', "semua bilangan real"]] },
  swapMirror: { text: "Menukar x dan y mencerminkan setiap titik terhadap y = x.", facts: () => [['(3, 8)', '→ (8, 3)']] },
  swapPts: { text: "Baris-baris tabel 2ˣ. Menukar setiap pasangan memindahkan titik ke y = log₂ x.", facts: st => { const w = M.w10(s(st, 'swap')); return [['progress', `${Math.round(w * 100)}%`]]; } },
  // 2.11
  logCurve: { text: "y = log₂ x: naik, cekung ke bawah, tidak terbatas ke atas, tetapi sangat lambat.", facts: () => [["log₂ 1", '0'], ["log₂ 1024", '10']] },
  logAsym: { text: "Sumbu-y, x = 0. Saat x → 0⁺, log₂ x → −∞; fungsi tidak terdefinisi untuk x ≤ 0.", facts: () => [["log₂ 0.25", '−2']] },
  logSteps: { text: "Masukan berlipat dua dari 1 sampai 16 dan keluaran naik 1 setiap kali: perubahan multiplikatif masuk, perubahan aditif keluar.", facts: () => [["rasio masuk", '× 2'], ["selisih keluar", '+ 1']] },
  logDot: { text: "Sebuah titik pada x = 2^u: tingginya adalah u.", facts: st => { const u = M.u11(s(st, 'log')); return [['x', f(2 ** u)], ["log₂ x", f(u)]]; } },
  // 2.12
  lshiftBase: { text: "y = log₂ x melalui (2, 1).", facts: () => [["log₂ 2", '1']] },
  lshiftLive: { text: "y = log₂(kx) = log₂ k + log₂ x menurut sifat perkalian.", facts: st => { const k = M.k12(s(st, 'lshift')); return [['k', f(k)], ["log₂ k", f(Math.log2(k))]]; } },
  lshiftMoves: { text: "Gerakan biru menekan ke arah sumbu-y sebesar 1/k; gerakan merah mengangkat sebesar log₂ k. Keduanya mendarat pada kurva baru.", facts: st => { const k = M.k12(s(st, 'lshift')); return [["masuk ke", `x = ${f(M.X12 / k)}`], ["naik sebesar", f(Math.log2(k))]]; } },
  // 2.13
  solveCurve: { text: `y = ${M.A13} · 2ˣ: selalu naik, sehingga setiap taraf positif dicapai tepat satu kali.`, facts: () => [["y pada x = 0", `${M.A13}`]] },
  solveLevel: { text: "Taraf y = c: ruas kanan persamaan.", facts: st => [['c', f(M.c13(s(st, 'solve')))]] },
  solveRoot: { text: `Titik potongnya: 3 · 2ˣ = c tepat ketika x = log₂(c/3).`, facts: st => { const c = M.c13(s(st, 'solve')); return [['c', f(c)], ['x', f(M.solve13(c), 3)]]; } },
  solveSet: { text: "Bagian kurva yang berada di atas taraf: himpunan penyelesaian 3 · 2ˣ > c, sebuah interval di sebelah kanan titik potong.", facts: st => [["x >", f(M.solve13(M.c13(s(st, 'solve'))), 3)]] },
  // 2.14
  lmData: { text: "Hipotetis: kecepatan mengetik seorang juru ketik setelah tiap minggu dari 8 minggu berlatih.", facts: () => [["minggu ke-1", `${M.WPM[0]} wpm`], ["minggu ke-8", `${M.WPM[7]} wpm`]] },
  lmFit: { text: `Regresi logaritmik: ŷ = ${f(M.LOG14.a)} + ${f(M.LOG14.b)} ln x. Setiap penggandaan x menambah jumlah yang sama.`, facts: () => [['a', f(M.LOG14.a)], ['b', f(M.LOG14.b)]] },
  lmPredict: { text: "Prediksi model pada minggu ke-x.", facts: st => { const x = M.x14(s(st, 'lmodel')); return [['week', f(x, 1)], ['ŷ', `${f(M.logHat(x), 1)} wpm`]]; } },
  // 2.15
  semiLinear: { text: "Jumlah pada sumbu biasa, dengan model eksponensial: kurva yang melengkung ke atas.", facts: () => [['a', f(X.a)], ['b', f(X.b, 3)]] },
  semiLog: { text: "Jumlah yang sama dengan sumbu vertikal berskala logaritmik: 10, 100, 1000 berjarak sama.", facts: () => [["log₁₀ 52", f(Math.log10(M.COUNTS[0]), 3)], ["log₁₀ 834", f(Math.log10(M.COUNTS[6]), 3)]] },
  semiLine: { text: "Model pada kertas semi-log adalah garis lurus: gradien log₁₀ b, titik potong log₁₀ a.", facts: () => [['slope', f(X.lb, 4)], ['intercept', f(X.la, 4)]] },
  semiDot: { text: "Satu saat dari model, digambar pada kedua plot.", facts: st => { const x = M.x15(s(st, 'semi')), y = M.expHat(x); return [['x', f(x)], ['ŷ', f(y, 1)], ["log₁₀ ŷ", f(Math.log10(y), 3)]]; } },
};
