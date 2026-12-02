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
    kicker: "Bab 2", title: "Fungsi eksponen dan logaritma", sub: "pertumbuhan secara pendaraban",
    body: `
      <p class="lede">Sesetengah kuantiti bertambah dengan menambah jumlah yang sama pada setiap langkah. Yang lain bertambah dengan <b>mendarab</b> dengan faktor yang sama. Jenis kedua bermula perlahan, kemudian memintas setiap garis lurus.</p>
      <p>Lengkung biru ialah ${tex.inline("y = 2^x")}: setiap langkah 1 ke kanan menggandakan ketinggian, daripada ${g(M.exp2(-2))} pada <i>x</i> = −2 kepada ${M.exp2(3)} pada <i>x</i> = 3. Lengkung merah membuat asalnya. ${tex.inline(String.raw`y = \log_2 x`)} bertanya kuasa 2 yang manakah memberi <i>x</i>, jadi ia menukarkan ${M.exp2(3)} kembali kepada 3.</p>
      <div class="eq">${tex(String.raw`2^3 = 8 \iff \log_2 8 = 3`)}</div>
      <p>Kedua-dua lengkung ialah imej cermin merentasi garis sengkang ${tex.inline("y = x")}: titik (<i>x</i>, 2<sup><i>x</i></sup>) pada satu lengkung ialah (2<sup><i>x</i></sup>, <i>x</i>) pada lengkung yang satu lagi.</p>
      <p>Bab ini bermula daripada jujukan kepada fungsi eksponen dan modelnya, kemudian melalui gubahan dan fungsi songsang kepada logaritma, persamaan yang diselesaikannya, dan plot separa log yang menukarkan data eksponen kepada garis lurus. Ini ialah Unit 2 AP Precalculus.</p>`,
    cam: cam('open', 17, { az: -10, el: 5, dx: 0.4 }), lit: 'openPair', look: {}, scene: 'open',
    fig: "2ˣ dan log₂ x, bercermin",
  },
  {
    kicker: '2.1', title: "Jujukan aritmetik dan geometri", sub: "menambah, atau mendarab",
    body: `
      <p class="lede">Satu <b>jujukan</b> ialah fungsi yang inputnya nombor bulat <i>n</i>. Dalam jujukan <b>aritmetik</b>, setiap sebutan menambah <b>beza sepunya</b> <i>d</i> yang sama; dalam jujukan <b>geometri</b>, setiap sebutan didarab dengan <b>nisbah sepunya</b> <i>r</i> yang sama.</p>
      <div class="eq">${tex(String.raw`a_n = a_0 + dn \qquad\qquad g_n = g_0\, r^n`)}</div>
      <p>Titik biru ialah ${tex.inline(`a_n = ${M.A0} + ${M.D}n`)} dan titik merah ${tex.inline(`g_n = ${M.G0}(${M.R})^n`)}. Kedua-duanya bermula pada ${M.A0}. Jujukan aritmetik naik sebanyak ${M.D} setiap langkah; jujukan geometri naik lebih banyak setiap kali, dan pada <i>n</i> = ${M.NSEQ} ia sudah mendahului.</p>
      <table class="data">
        ${tr("<i>n</i>", [...Array(M.NSEQ + 1).keys()], n => n)}
        ${tr("<i>a<sub>n</sub></i>", [...Array(M.NSEQ + 1).keys()], n => M.arith(n))}
        ${tr("<i>g<sub>n</sub></i>", [...Array(M.NSEQ + 1).keys()], n => g(M.geom(n), 2))}
      </table>
      <p>Mana-mana sebutan yang diketahui boleh menjadi titik permulaan: ${tex.inline("a_n = a_k + d(n - k)")} dan ${tex.inline("g_n = g_k\\, r^{\\,n-k}")}. <b>Contoh.</b> Jika ${tex.inline(`a_${k2} = ${M.arith(k2)}`)} dan ${tex.inline(`a_${k5} = ${M.arith(k5)}`)}, bezanya ialah ${tex.inline(String.raw`d = \frac{${M.arith(k5)} - ${M.arith(k2)}}{${k5} - ${k2}} = ${M.D}`)}. Jika ${tex.inline(`g_${j1} = ${M.geom(j1)}`)} dan ${tex.inline(`g_${j4} = ${g(M.geom(j4))}`)}, maka ${tex.inline(`r^${j4 - j1} = ${g(M.geom(j4) / M.geom(j1))}`)}, jadi <i>r</i> = ${M.R}.</p>
      <p>Dua corak yang sama, untuk setiap input nyata dan bukan langkah bulat sahaja, ialah fungsi linear dan fungsi eksponen.</p>`,
    cam: cam('seq', 14.5, { az: -8 }), lit: 'seqStep', look: {}, scene: 'seq',
    fig: "Tambah 3, atau darab dengan 1.5",
  },
  {
    kicker: '2.2', title: "Perubahan linear dan eksponen", sub: "langkah input yang sama, beza atau nisbah output yang sama",
    body: `
      <p class="lede">Pada selang input yang sama panjang, fungsi <b>linear</b> berubah mengikut <b>beza</b> yang sama; fungsi <b>eksponen</b> berubah mengikut <b>nisbah</b> yang sama. Perubahan linear bersifat penambahan, perubahan eksponen bersifat pendaraban.</p>
      <p>Gelongsorkan tetingkap [<i>x</i>, <i>x</i> + ${M.DX}] di sepanjang kedua-dua lengkung. Pada ${tex.inline(`f(x) = ${M.A0} + ${M.D}x`)} kenaikannya sentiasa ${M.D}. Pada ${tex.inline(`g(x) = ${M.G0}(${M.R})^x`)} kenaikannya bertambah, tetapi nisbah kedua-dua ketinggian sentiasa ${M.R}:</p>
      <div class="eq">${tex(String.raw`\begin{gathered} f(x + 1) - f(x) = ${M.D} \\ \frac{g(x + 1)}{g(x)} = ${M.R} \end{gathered}`)}</div>
      <p>Bentuk-bentuk ini menyatakan perkara yang sama. ${tex.inline("f(x) = b + mx")} bermula pada <i>b</i> dan menambah <i>m</i> bagi setiap unit; ${tex.inline("g(x) = a r^x")} bermula pada <i>a</i> dan mendarab dengan <i>r</i> bagi setiap unit. Jujukan aritmetik ialah fungsi linear pada nombor bulat, dan jujukan geometri ialah fungsi eksponen.</p>
      <p>Pada selang sepanjang 2, fungsi linear menambah ${2 * M.D}, dua kali ${M.D}, manakala fungsi eksponen mendarab dengan ${tex.inline(`${M.R}^2 = ${g(M.R ** 2)}`)}. Diberi dua titik, model linear ialah ${tex.inline('f(x) = y_i + m(x - x_i)')} dan model eksponen ialah ${tex.inline("g(x) = y_i\\, r^{\\,x - x_i}")}.</p>`,
    cam: cam('lin', 14.5, { az: 8 }), lit: 'linWin', look: {}, scene: 'lin',
    fig: "Beza 3, nisbah 1.5",
  },
  {
    kicker: '2.3', title: "Fungsi eksponen", sub: "a·bˣ, dan perkara yang ditentukan oleh b",
    body: `
      <p class="lede">Satu <b>fungsi eksponen</b> berbentuk ${tex.inline("f(x) = a b^x")} dengan nilai awal <i>a</i> ≠ 0 dan asas <i>b</i> &gt; 0, <i>b</i> ≠ 1. Grafnya melalui (0, <i>a</i>).</p>
      <p>Lengkung merah ialah ${tex.inline("y = b^x")} apabila <i>b</i> disapu dari 2 turun melalui 1 hingga ${tex.inline(String.raw`\tfrac{1}{2}`)} dan kembali. Untuk <i>a</i> &gt; 0:</p>
      <ul class="rules">
        <li><i>b</i> &gt; 1: <b>pertumbuhan eksponen</b>, sentiasa menokok; ${tex.inline(String.raw`f(x) \to \infty`)} apabila ${tex.inline(String.raw`x \to \infty`)} dan ${tex.inline(String.raw`f(x) \to 0`)} apabila ${tex.inline(String.raw`x \to -\infty`)}.</li>
        <li>0 &lt; <i>b</i> &lt; 1: <b>susutan eksponen</b>, sentiasa menyusut; kelakuan hujung terbalik.</li>
        <li>Domain: semua nombor nyata. Julat: <i>y</i> &gt; 0. Garis <i>y</i> = 0 ialah asimptot mengufuk.</li>
        <li>Sentiasa cekung ke atas, tanpa ekstrem dan tanpa titik lengkok balas.</li>
      </ul>
      <p>Pada <i>b</i> = 1, lengkung itu ialah garis mendatar <i>y</i> = 1, sebab itulah 1 tidak dibenarkan sebagai asas. Jika <i>a</i> &lt; 0, graf terbalik ke bawah paksi dan kecekungannya terbalik.</p>
      <p><b>Contoh.</b> ${tex.inline(`f(x) = ${M.EX3.a}\\left(\\tfrac{1}{2}\\right)^x`)} bermula pada ${M.EX3.a} dan menjadi separuh pada setiap unit: ${tex.inline(`f(${M.EX3.x}) = ${M.EX3.a} \\cdot \\tfrac{1}{4} = ${g(M.EX3.a * M.EX3.b ** M.EX3.x)}`)}. Apabila <i>x</i> bertambah, ia menghampiri 0 tetapi tidak pernah mencapainya.</p>`,
    cam: cam('exp', 14, { az: -8 }), lit: 'expLive', look: {}, scene: 'exp',
    fig: "bˣ apabila b melalui 1",
  },
  {
    kicker: '2.4', title: "Memanipulasi eksponen", sub: "anjakan ialah regangan",
    body: `
      <p class="lede">Hukum indeks menulis semula fungsi eksponen dalam bentuk setara, dan setiap bentuk menunjukkan sesuatu yang berbeza tentang graf itu.</p>
      <table class="data">
        <tr><th>hasil darab</th><td>${tex.inline("b^m b^n = b^{m+n}")}</td></tr>
        <tr><th>kuasa</th><td>${tex.inline("(b^m)^n = b^{mn}")}</td></tr>
        <tr><th>indeks negatif</th><td>${tex.inline(String.raw`b^{-n} = \dfrac{1}{b^n}`)}</td></tr>
        <tr><th>indeks nisbah</th><td>${tex.inline(String.raw`b^{1/k} = \sqrt[k]{b}`)}</td></tr>
      </table>
      <p>Mengikut hukum hasil darab, ${tex.inline("2^{x+k} = 2^k \\cdot 2^x")}. Jadi menggerakkan ${tex.inline("y = 2^x")} ke kiri sebanyak <i>k</i> (biru) memberikan lengkung yang betul-betul sama dengan meregangkannya secara mencancang dengan ${tex.inline('2^k')} (merah). Rajah menyapu <i>k</i> dari 0 hingga 2: titik (${M.X4}, ${2 ** M.X4}) menggelongsor ke kiri ke (${M.X4} − <i>k</i>, ${2 ** M.X4}) dan naik ke (${M.X4}, ${tex.inline('2^{1+k}')}), dan kedua-duanya mendarat pada lengkung merah.</p>
      <div class="eq">${tex(String.raw`2^{x+${M.SHIFT4}} = 2^${M.SHIFT4} \cdot 2^x = ${2 ** M.SHIFT4} \cdot 2^x`)}</div>
      <p>Translasi mengufuk bagi satu fungsi eksponen sentiasa merupakan pembesaran mencancang. Hukum-hukum lain memberi lebih banyak: ${tex.inline(String.raw`\left(\tfrac{1}{2}\right)^x = 2^{-x}`)} ialah pantulan ${tex.inline('2^x')} pada paksi-<i>y</i>, dan ${tex.inline("8^{x/3} = (8^{1/3})^x = 2^x")}. Setiap fungsi eksponen boleh ditulis dengan sebarang asas positif selain 1, termasuk asas asli <i>e</i> ≈ ${f(Math.E, 4)}.</p>`,
    cam: cam('shift', 14, { az: 8 }), lit: 'shiftMoves', look: {}, scene: 'shift',
    fig: "Ke kiri sebanyak k, atau ke atas dengan faktor 2ᵏ",
  },
  {
    kicker: '2.5', title: "Model eksponen", sub: "peratus perubahan yang tetap",
    body: `
      <p class="lede">Model eksponen sesuai untuk kuantiti yang berubah mengikut <b>kadar</b> yang sama dalam masa yang sama: populasi, pelaburan, sampel radioaktif.</p>
      <p>Karbon-14 mempunyai <b>separuh hayat</b> ${M.HALF.toLocaleString('en-US')} tahun: setiap ${M.HALF.toLocaleString('en-US')} tahun, separuh daripada yang tinggal mereput. Dengan <i>t</i> dalam tahun, peratusan yang tinggal ialah</p>
      <div class="eq">${tex(String.raw`C(t) = ${M.C0}\left(\tfrac{1}{2}\right)^{t/${M.HALF}}`)}</div>
      <p>Penulisan semula per unit memberi faktor tahunan: ${tex.inline(String.raw`\left(\tfrac{1}{2}\right)^{1/${M.HALF}} \approx ${f(0.5 ** (1 / M.HALF), 6)}`)}. Sampel yang tinggal ${M.LEFT5}% berusia kira-kira ${Math.round(M.AGE5).toLocaleString('en-US')} tahun, antara satu dengan dua separuh hayat (2.13 menunjukkan cara menyelesaikan <i>t</i>).</p>
      <p>Bentuk lain datang daripada konteks:</p>
      <ul class="rules">
        <li><b>Kadar peratus</b> <i>r</i>: ${tex.inline("f(t) = a(1 + r)^t")} (pertumbuhan) atau ${tex.inline("a(1 - r)^t")} (susutan).</li>
        <li><b>Pengkompaunan</b> <i>n</i> kali setahun: $${M.P5.toLocaleString('en-US')} pada ${M.RATE5 * 100}% sebulan selama ${M.YRS5} tahun ialah ${tex.inline(String.raw`${M.P5}\left(1 + \tfrac{${M.RATE5}}{${M.NPER5}}\right)^{${M.NPER5 * M.YRS5}} \approx ${f(M.MONTHLY5)}`)}; dikompaun secara berterusan, ${tex.inline(String.raw`${M.P5}e^{${M.RATE5}(${M.YRS5})} \approx ${f(M.CONT5)}`)}.</li>
        <li><b>Dua titik</b> menentukan model ${tex.inline("y = y_i\\, b^{\\,x - x_i}")}. Sebuah pekan hipotesis berpenduduk ${M.TWO5[0][1].toLocaleString('en-US')} yang mencapai ${M.TWO5[1][1].toLocaleString('en-US')} dalam ${M.TWO5[1][0]} tahun mempunyai ${tex.inline(String.raw`b = \left(\tfrac{${M.TWO5[1][1]}}{${M.TWO5[0][1]}}\right)^{1/${M.TWO5[1][0]}} \approx ${f(M.B5, 4)}`)}: pertumbuhan ${f((M.B5 - 1) * 100)}% setahun.</li>
        <li><b>Data</b>: regresi eksponen pada kalkulator mencari <i>a</i> dan <i>b</i> yang paling sesuai dengan plot serakan.</li>
      </ul>
      <p>Model hanya sebaik andaiannya: ia mungkin tidak lagi sesuai di luar data, atau apabila had sebenar (makanan, ruang) dicapai.</p>`,
    cam: cam('decay', 17, { az: -8 }), lit: 'decayHalves', look: {}, scene: 'decay',
    fig: "Karbon-14, menjadi separuh setiap 5730 tahun",
  },
  {
    kicker: '2.6', title: "Memilih model: reja", sub: "perkara yang terlepas daripada model",
    body: `
      <p class="lede">Satu <b>reja</b> ialah nilai sebenar tolak nilai yang diramalkan oleh model. Model sesuai apabila <b>plot rejanya</b> tidak menunjukkan corak.</p>
      <div class="eq">${tex(String.raw`\text{residual} = y - \hat y`)}</div>
      <p>Bilangan ini hipotesis: kultur bakteria yang dibilang setiap jam. Dua model dipadankan dengannya, garis kuasa dua terkecil ${tex.inline(`\\hat y = ${f(L.a)} + ${f(L.b)}x`)} (biru) dan fungsi eksponen ${tex.inline(`\\hat y = ${f(X.a)}(${f(X.b, 3)})^x`)} (merah).</p>
      <table class="data">
        ${tr('hour', M.HOURS, x => x)}
        ${tr('count', M.COUNTS, y => y)}
        ${tr("reja linear", M.RES_LIN, r => f(r, 0))}
        ${tr("reja eksponen", M.RES_EXP, r => f(r, 0))}
      </table>
      <p>Reja garis itu positif, negatif, kemudian positif semula: bentuk U, tanda kelengkungan yang tidak dapat diikuti oleh garis itu. Reja fungsi eksponen bertaburan di atas dan di bawah 0 tanpa corak, jadi model eksponen ialah pilihan yang lebih baik.</p>
      <p>Tandanya boleh dibaca terus: reja positif bermakna model <b>menganggar terlalu rendah</b> di situ, reja negatif bermakna ia <b>menganggar terlalu tinggi</b>. Pada jam 3, garis itu meramalkan ${f(M.linHat(3), 0)} berbanding ${M.COUNTS[3]} sebenar, anggaran terlalu tinggi sebanyak ${f(-M.RES_LIN[3], 0)}.</p>`,
    cam: cam('resid', 16.5, { az: 6, dy: 0.7 }), lit: 'residPlotExp', look: {}, scene: 'resid',
    fig: "Dua model, dua plot reja",
  },
  {
    kicker: '2.7', title: "Gubahan fungsi", sub: "output satu fungsi, input fungsi seterusnya",
    body: `
      <p class="lede"><b>Gubahan</b> ${tex.inline('f(g(x))')}, juga ditulis ${tex.inline(String.raw`(f \circ g)(x)`)}, menggunakan <i>g</i> dahulu kemudian <i>f</i> pada hasilnya.</p>
      <p>Di sini ${tex.inline("g(x) = x - 1")} dan ${tex.inline("f(x) = 2^x")}. Ikut titik-titik ke bawah: <i>x</i> pada garis atas, kemudian <i>g</i>(<i>x</i>), kurang satu, kemudian 2 kepada kuasa itu.</p>
      <div class="eq">${tex(String.raw`x = ${M.X7} \;\xrightarrow{\;g\;}\; ${M.g7(M.X7)} \;\xrightarrow{\;f\;}\; 2^{${M.g7(M.X7)}} = ${M.f7(M.g7(M.X7))}`)}</div>
      <p>Jadi ${tex.inline("f(g(x)) = 2^{x-1}")}. Susunan yang satu lagi ialah fungsi yang berbeza: ${tex.inline("g(f(x)) = 2^x - 1")}, dan ${tex.inline(`g(f(${M.X7})) = ${M.g7(M.f7(M.X7))}`)}, bukan ${M.f7(M.g7(M.X7))}. Secara amnya ${tex.inline(String.raw`f(g(x)) \ne g(f(x))`)}.</p>
      <ul class="rules">
        <li>Domain ${tex.inline('f(g(x))')} ialah input <i>g</i> yang outputnya berada dalam domain <i>f</i>.</li>
        <li><b>Fungsi identiti</b> ${tex.inline("I(x) = x")} tidak mengubah apa-apa: ${tex.inline('f(I(x)) = I(f(x)) = f(x)')}.</li>
        <li>Penjelmaan ialah gubahan: ${tex.inline('f(x - 1)')} menggubah <i>f</i> dengan anjakan input secara penambahan, ${tex.inline('3f(x)')} menggubah pendaraban dengan 3 selepas <i>f</i>.</li>
        <li><b>Menguraikan</b> satu fungsi mencari bahagian untuk digubah: ${tex.inline("h(x) = (x^2 + 1)^3")} ialah ${tex.inline('f(g(x))')} dengan ${tex.inline("g(x) = x^2 + 1")} dan ${tex.inline("f(x) = x^3")}.</li>
      </ul>
      <p>Gubahan juga boleh dibaca daripada jadual atau graf: cari <i>g</i>(<i>x</i>), kemudian cari nilai itu sebagai input <i>f</i>.</p>`,
    cam: cam('comp', 16, { az: -6, dx: -0.2 }), lit: 'compF', look: {}, scene: 'comp',
    fig: "x, kemudian x − 1, kemudian 2 kepada kuasa itu",
  },
  {
    kicker: '2.8', title: "Fungsi songsang", sub: "membuat asal satu fungsi",
    body: `
      <p class="lede">Fungsi <b>songsang</b> ${tex.inline('f^{-1}')} bagi suatu fungsi membalikkannya: jika ${tex.inline("f(a) = b")} maka ${tex.inline("f^{-1}(b) = a")}, dan ${tex.inline("f^{-1}(f(x)) = f(f^{-1}(x)) = x")}.</p>
      <p>Menukar input dan output memantulkan graf merentasi ${tex.inline("y = x")}: titik (<i>a</i>, <i>b</i>) pada <i>f</i> menjadi (<i>b</i>, <i>a</i>) pada ${tex.inline('f^{-1}')}. Domain <i>f</i> menjadi julat ${tex.inline('f^{-1}')}, dan julatnya menjadi domain.</p>
      <p>Fungsi songsang wujud hanya jika <i>f</i> ialah <b>satu dengan satu</b>: setiap output datang daripada satu input sahaja. Garis biru ${tex.inline("y = c")} bertemu keseluruhan parabola ${tex.inline("y = x^2")} dua kali, pada ${tex.inline(String.raw`x = \pm\sqrt{c}`)}, jadi ${tex.inline('x^2')} tiada songsang pada semua nombor nyata. <b>Menghadkan domain</b> kepada <i>x</i> ≥ 0 mengekalkan separuh yang satu dengan satu, dan di situ songsangnya ialah ${tex.inline(String.raw`f^{-1}(x) = \sqrt{x}`)} (merah).</p>
      <p><b>Mencari songsang.</b> Tulis ${tex.inline(`y = ${M.LIN8.m}x - ${-M.LIN8.b}`)}, tukar <i>x</i> dan <i>y</i>, dan selesaikan untuk <i>y</i>:</p>
      <div class="eq">${tex(String.raw`x = ${M.LIN8.m}y - ${-M.LIN8.b} \implies f^{-1}(x) = \frac{x + ${-M.LIN8.b}}{${M.LIN8.m}}`)}</div>
      <p>Semak: ${tex.inline(`f(${M.LIN8.x}) = ${M.LIN8.m * M.LIN8.x + M.LIN8.b}`)} dan ${tex.inline(String.raw`f^{-1}(${M.LIN8.m * M.LIN8.x + M.LIN8.b}) = \frac{${M.LIN8.m * M.LIN8.x + M.LIN8.b} + ${-M.LIN8.b}}{${M.LIN8.m}} = ${M.LIN8.x}`)}. Songsang itu membuat asal <i>f</i> langkah demi langkah dalam susunan terbalik: tambah ${-M.LIN8.b}, kemudian bahagi dengan ${M.LIN8.m}.</p>`,
    cam: cam('inv', 15, { az: 8 }), lit: 'invMirror', look: {}, scene: 'inv',
    fig: "x² pada x ≥ 0 dan cerminnya √x",
  },
  {
    kicker: '2.9', title: "Ungkapan logaritma", sub: "eksponen yang dicari",
    body: `
      <p class="lede"><b>Logaritma</b> ${tex.inline(String.raw`\log_b c`)} ialah eksponen <i>a</i> yang menukarkan asas <i>b</i> kepada <i>c</i>, untuk <i>b</i> &gt; 0, <i>b</i> ≠ 1 dan <i>c</i> &gt; 0:</p>
      <div class="eq">${tex(String.raw`\log_b c = a \iff b^a = c`)}</div>
      <table class="data">
        <tr><th>ungkapan</th>${M.EX9.map(([b, c]) => `<td>${tex.inline(String.raw`\log_{${b}} ${c < 1 && c > 0 ? String.raw`\tfrac{1}{${1 / c}}` : c}`)}</td>`).join('')}</tr>
        <tr><th>kerana</th>${M.EX9.map(([b, c]) => { const a = Math.round(Math.log(c) / Math.log(b)); return `<td>${tex.inline(`${b}^{${a}} = ${c < 1 && c > 0 ? String.raw`\tfrac{1}{${1 / c}}` : c}`)}</td>`; }).join('')}</tr>
        <tr><th>nilai</th>${M.EX9.map(([b, c]) => `<td>${g(Math.round(Math.log(c) / Math.log(b)))}</td>`).join('')}</tr>
      </table>
      <p>Dua asas mempunyai nama tersendiri: <b>logaritma biasa</b> ${tex.inline(String.raw`\log x`)} berasas 10, dan <b>logaritma asli</b> ${tex.inline(String.raw`\ln x`)} berasas <i>e</i>. Sentiasa ${tex.inline(String.raw`\log_b 1 = 0`)} dan ${tex.inline(String.raw`\log_b b = 1`)}.</p>
      <p>Rajah meletakkan nilai ${tex.inline("c = 10^u")} pada <b>skala logaritma</b> (merah), di bawah eksponennya ${tex.inline(String.raw`u = \log_{10} c`)} (biru). Panjang yang sama pada skala ialah nisbah yang sama: 1 ke 10, 10 ke 100 dan 100 ke 1000 berjarak sama. Begitulah skala log memuatkan nilai yang saiznya sangat berbeza pada satu garisan.</p>
      <p>Anggaran datang daripada kuasa yang bersebelahan: ${M.EST9} berada antara 10 dan 100, jadi ${tex.inline(String.raw`\log_{10} ${M.EST9}`)} berada antara 1 dan 2; nilainya ${f(Math.log10(M.EST9), 3)}.</p>`,
    cam: cam('scale', 16.5, { az: -6, dx: 0.2 }), lit: 'scaleMark', look: {}, scene: 'scale',
    fig: "Eksponen di atas skala log",
  },
  {
    kicker: '2.10', title: "Songsang bagi fungsi eksponen", sub: "logaritma membuat asal bˣ",
    body: `
      <p class="lede">${tex.inline("f(x) = b^x")} ialah satu dengan satu, jadi ia mempunyai songsang, dan songsang itu ialah logaritma ${tex.inline(String.raw`f^{-1}(x) = \log_b x`)}.</p>
      <p>Tukarkan setiap baris jadual ${tex.inline("y = 2^x")} dan anda mendapat jadual ${tex.inline(String.raw`y = \log_2 x`)}. Titik merah dalam rajah melakukan perkara itu: setiap (<i>x</i>, 2<sup><i>x</i></sup>) terbang merentasi ${tex.inline("y = x")} ke (2<sup><i>x</i></sup>, <i>x</i>).</p>
      <table class="data">
        ${tr("<i>x</i>", M.XS10, x => g(x))}
        ${tr("2<sup><i>x</i></sup>", M.XS10, x => g(2 ** x))}
      </table>
      <table class="data">
        ${tr("<i>x</i>", M.XS10, x => g(2 ** x))}
        ${tr("log<sub>2</sub> <i>x</i>", M.XS10, x => g(x))}
      </table>
      <p>Jadi kedua-dua fungsi bertukar ciri. ${tex.inline('b^x')} mempunyai domain semua nombor nyata, julat <i>y</i> &gt; 0 dan asimptot mengufuk <i>y</i> = 0; ${tex.inline(String.raw`\log_b x`)} mempunyai domain <i>x</i> &gt; 0, julat semua nombor nyata dan asimptot mencancang <i>x</i> = 0. Setiap satu membuat asal yang lain:</p>
      <div class="eq">${tex(String.raw`\log_b\left(b^x\right) = x \quad\text{for all } x, \qquad b^{\log_b x} = x \quad\text{for } x > 0`)}</div>
      <p>Bagi asas <i>e</i>, ${tex.inline('e^x')} dan ${tex.inline(String.raw`\ln x`)} ialah songsang: ${tex.inline(String.raw`\ln e^{${M.XS10.at(-1)}} = ${M.XS10.at(-1)}`)} dan ${tex.inline(String.raw`e^{\ln ${M.EST9}} = ${M.EST9}`)}.</p>`,
    cam: cam('swap', 16, { az: 8, dx: 0.4 }), lit: 'swapPts', look: {}, scene: 'swap',
    fig: "Setiap baris 2ˣ, ditukar",
  },
  {
    kicker: '2.11', title: "Fungsi logaritma", sub: "darab input, tambah pada output",
    body: `
      <p class="lede">Satu <b>fungsi logaritma</b> berbentuk ${tex.inline(String.raw`f(x) = a \log_b x`)} dengan <i>a</i> ≠ 0, <i>b</i> &gt; 0 dan <i>b</i> ≠ 1. Ia menukarkan perubahan pendaraban kepada perubahan penambahan.</p>
      <p>Pada ${tex.inline(String.raw`y = \log_2 x`)}, setiap kali input menjadi dua kali ganda, output bertambah 1: tangga biru bergerak dari (1, 0) ke (2, 1), (4, 2), (8, 3), (16, 4). Pada selang input dengan <b>nisbah</b> yang sama, output berubah mengikut <b>beza</b> yang sama: tepat bertentangan dengan fungsi eksponen.</p>
      <table class="data">
        ${tr("<i>x</i>", M.DOUBLES, x => x)}
        ${tr("log<sub>2</sub> <i>x</i>", M.DOUBLES, x => Math.log2(x))}
      </table>
      <p>Untuk <i>a</i> &gt; 0 dan <i>b</i> &gt; 1:</p>
      <ul class="rules">
        <li>Domain <i>x</i> &gt; 0, julat semua nombor nyata; pintasan-<i>x</i> ialah (1, 0).</li>
        <li>Paksi-<i>y</i> ialah asimptot mencancang: ${tex.inline(String.raw`\log_b x \to -\infty`)} apabila ${tex.inline(String.raw`x \to 0^+`)}.</li>
        <li>Sentiasa menokok dan sentiasa cekung ke bawah; ${tex.inline(String.raw`\log_b x \to \infty`)} apabila ${tex.inline(String.raw`x \to \infty`)}, tetapi lebih perlahan daripada sebarang kuasa positif <i>x</i>.</li>
        <li>Tiada ekstrem dan tiada titik lengkok balas. Untuk 0 &lt; <i>b</i> &lt; 1, ia sentiasa menyusut (dan cekung ke atas).</li>
      </ul>
      <p>Kelajuannya yang perlahan itu ialah ciri: output naik 1 setiap kali input menjadi dua kali ganda, jadi ${tex.inline(String.raw`\log_2 x`)} hanya mencapai 10 pada <i>x</i> = ${2 ** 10}.</p>`,
    cam: cam('log', 17.5, { az: -8, dx: 0.2 }), lit: 'logSteps', look: {}, scene: 'log',
    fig: "Gandakan x, tambah 1 pada y",
  },
  {
    kicker: '2.12', title: "Memanipulasi logaritma", sub: "regangan ialah anjakan",
    body: `
      <p class="lede">Setiap hukum indeks mempunyai kembarnya dalam logaritma, kerana logaritma ialah eksponen.</p>
      <table class="data">
        <tr><th>hasil darab</th><td>${tex.inline(String.raw`\log_b(xy) = \log_b x + \log_b y`)}</td></tr>
        <tr><th>hasil bahagi</th><td>${tex.inline(String.raw`\log_b \dfrac{x}{y} = \log_b x - \log_b y`)}</td></tr>
        <tr><th>kuasa</th><td>${tex.inline(String.raw`\log_b x^n = n \log_b x`)}</td></tr>
        <tr><th>pertukaran asas</th><td>${tex.inline(String.raw`\log_b x = \dfrac{\log_a x}{\log_a b}`)}</td></tr>
      </table>
      <p>Mengikut hukum hasil darab, ${tex.inline(String.raw`\log_2(kx) = \log_2 k + \log_2 x`)}. Memampatkan ${tex.inline(String.raw`y = \log_2 x`)} ke arah paksi-<i>y</i> dengan faktor 1/<i>k</i> (biru) memberikan lengkung yang sama dengan mengangkatnya sebanyak ${tex.inline(String.raw`\log_2 k`)} (merah). Apabila <i>k</i> disapu dari 1 hingga 4, titik (${M.X12}, 1) bergerak masuk ke (${M.X12}/<i>k</i>, 1) dan naik ke (${M.X12}, 1 + ${tex.inline(String.raw`\log_2 k`)}), kedua-duanya pada lengkung merah.</p>
      <p>Jadi pembesaran mengufuk bagi satu logaritma ialah translasi mencancang, kembar kepada 2.4. Hukum kuasa menjadikan ${tex.inline(String.raw`\log_b x^n`)} pembesaran mencancang dengan <i>n</i>, dan ${tex.inline(String.raw`\log_b \tfrac{1}{x} = -\log_b x`)} pantulan pada paksi-<i>x</i>.</p>
      <p><b>Contoh.</b> ${tex.inline(String.raw`\log_2 ${M.EX12.a * M.EX12.b} = \log_2 ${M.EX12.a} + \log_2 ${M.EX12.b} \approx 3 + ${f(Math.log2(M.EX12.b), 4)} = ${f(Math.log2(M.EX12.a * M.EX12.b), 4)}`)}; ${tex.inline(String.raw`\log_2 ${M.EX12.q[0]} - \log_2 ${M.EX12.q[1]} = \log_2 ${M.EX12.q[0] / M.EX12.q[1]} = ${Math.log2(M.EX12.q[0] / M.EX12.q[1])}`)}; dan melalui pertukaran asas, ${tex.inline(String.raw`\log_${M.EX12.cb[0]} ${M.EX12.cb[1]} = \dfrac{\ln ${M.EX12.cb[1]}}{\ln ${M.EX12.cb[0]}} \approx ${f(ln(M.EX12.cb[1]) / ln(M.EX12.cb[0]), 4)}`)}. Setiap fungsi logaritma ialah gandaan malar bagi ${tex.inline(String.raw`\ln x`)}.</p>`,
    cam: cam('lshift', 14, { az: 8 }), lit: 'lshiftMoves', look: {}, scene: 'lshift',
    fig: "Ke dalam sebanyak 1/k, atau naik sebanyak log₂ k",
  },
  {
    kicker: '2.13', title: "Persamaan dan ketaksamaan eksponen dan logaritma", sub: "buat asal, kemudian semak",
    body: `
      <p class="lede">Untuk menyelesaikan persamaan eksponen, asingkan kuasa itu dan ambil logaritma; untuk menyelesaikan persamaan logaritma, asingkan log itu dan eksponenkan. Songsang membuat asal fungsi.</p>
      <p>Rajah menyelesaikan ${tex.inline(`${M.A13} \\cdot 2^x = c`)} untuk setiap aras <i>c</i> serentak: lengkung bertemu garis biru pada ${tex.inline(String.raw`x = \log_2 \tfrac{c}{3}`)}. Pada ${tex.inline(`c = ${M.LEVEL13}`)}:</p>
      <div class="eq">${tex(String.raw`\begin{aligned} ${M.A13} \cdot 2^x &= ${M.LEVEL13} \\ 2^x &= ${M.LEVEL13 / M.A13} \\ x &= \log_2 ${M.LEVEL13 / M.A13} = ${M.solve13(M.LEVEL13)} \end{aligned}`)}</div>
      <p><b>Ketaksamaan</b> ${tex.inline(`${M.A13} \\cdot 2^x > ${M.LEVEL13}`)} hanya memerlukan arah: ${tex.inline('2^x')} menokok, jadi ia benar untuk <i>x</i> &gt; ${M.solve13(M.LEVEL13)}, bahagian paksi berwarna merah. Fungsi menyusut (asas antara 0 dan 1) membalikkan ketaksamaan itu.</p>
      <p><b>Dengan asas <i>e</i>.</b> ${tex.inline(`${M.EX13.a}e^{${M.EX13.k}t} = ${M.EX13.y}`)} memberi ${tex.inline(`e^{${M.EX13.k}t} = ${M.EX13.y / M.EX13.a}`)}, jadi ${tex.inline(String.raw`t = \frac{\ln ${M.EX13.y / M.EX13.a}}{${M.EX13.k}} \approx ${f(ln(M.EX13.y / M.EX13.a) / M.EX13.k, 3)}`)}.</p>
      <p><b>Persamaan logaritma.</b> ${tex.inline(String.raw`\log_2 x + \log_2(x - 2) = 3`)} digabungkan menjadi ${tex.inline(String.raw`\log_2\big(x(x - 2)\big) = 3`)}, jadi ${tex.inline("x^2 - 2x = 8")} dan <i>x</i> = 4 atau <i>x</i> = −2. Tetapi −2 berada di luar domain ${tex.inline(String.raw`\log_2 x`)}: ia <b>punca palsu</b>. Satu-satunya penyelesaian ialah <i>x</i> = 4. Sentiasa semak penyelesaian dalam persamaan asal.</p>
      <p>Langkah yang sama mencari songsang: ${tex.inline(`y = ${M.A13} \\cdot 2^x`)} mempunyai ${tex.inline(String.raw`f^{-1}(x) = \log_2 \tfrac{x}{3}`)}.</p>`,
    cam: cam('solve', 14.5, { az: -8 }), lit: 'solveRoot', look: {}, scene: 'solve',
    fig: "Tempat 3 · 2ˣ bertemu satu aras",
  },
  {
    kicker: '2.14', title: "Model logaritma", sub: "pertambahan pantas, kemudian perlahan",
    body: `
      <p class="lede">Model logaritma ${tex.inline(String.raw`y = a + b\ln x`)} sesuai untuk kuantiti yang bertambah pantas pada mulanya dan kemudian semakin perlahan, atau yang <b>nisbah</b> input yang sama memberi <b>beza</b> output yang sama.</p>
      <p>Data ini hipotesis: kelajuan menaip seorang jurutaip, dalam perkataan seminit, selepas setiap minggu latihan. Regresi logaritma memberi</p>
      <div class="eq">${tex(String.raw`\hat y = ${f(M.LOG14.a)} + ${f(M.LOG14.b)}\ln x`)}</div>
      <p>Setiap kali bilangan minggu menjadi dua kali ganda, ia menambah ${tex.inline(String.raw`${f(M.LOG14.b)} \ln 2 \approx ${f(M.LOG14.b * ln(2))}`)} perkataan seminit: dari minggu 1 ke 2 sama banyak seperti dari minggu 4 ke 8. Diramalkan pada minggu 10, ${tex.inline(`\\hat y \\approx ${f(M.logHat(10), 1)}`)}, satu <b>ekstrapolasi</b> melangkaui data, yang kurang boleh dipercayai.</p>
      <p>Skala logaritma mengukur banyak kuantiti sebenar, kerana nilainya merangkumi banyak kuasa 10:</p>
      <ul class="rules">
        <li><b>Aras bunyi</b> dalam desibel: ${tex.inline(String.raw`L = 10 \log_{10} \tfrac{I}{I_0}`)}. Menggandakan keamatan menambah ${tex.inline(String.raw`10\log_{10} 2 \approx ${f(M.DB14)}`)} dB; mendarabnya dengan 10 menambah 10 dB.</li>
        <li><b>Keasidan</b>: ${tex.inline(String.raw`\text{pH} = -\log_{10}[\text{H}^+]`)}. Larutan dengan ${tex.inline("[\\text{H}^+] = 10^{-3}")} mempunyai pH 3; kepekatan sepuluh kali ganda menurunkan pH sebanyak 1.</li>
      </ul>
      <p>Model logaritma dan eksponen ialah songsang: jika <i>y</i> bertambah secara eksponen dengan <i>x</i>, maka <i>x</i> bertambah secara logaritma dengan <i>y</i>.</p>`,
    cam: cam('lmodel', 15.5, { az: 8 }), lit: 'lmFit', look: {}, scene: 'lmodel',
    fig: "Kelajuan menaip melawan minggu latihan",
  },
  {
    kicker: '2.15', title: "Plot separa log", sub: "data eksponen, diluruskan",
    body: `
      <p class="lede">Satu <b>plot separa log</b> mengekalkan paksi-<i>x</i> linear dan meletakkan <i>y</i> pada skala logaritma. Padanya, data eksponen terletak pada garis lurus.</p>
      <p>Ambil log bagi model eksponen ${tex.inline("y = a b^x")}:</p>
      <div class="eq">${tex(String.raw`\log_{10} y = \log_{10} a + x \log_{10} b`)}</div>
      <p>Itulah garis dalam ${tex.inline(String.raw`\log_{10} y`)}, dengan kecerunan ${tex.inline(String.raw`\log_{10} b`)} dan pintasan mencancang ${tex.inline(String.raw`\log_{10} a`)}. Sebarang asas <i>n</i> &gt; 1 berfungsi dengan cara yang sama.</p>
      <p>Bilangan bakteria dalam 2.6 (hipotesis) melengkung ke atas pada kertas biasa dan tersusun lurus pada kertas separa log. Garis penyuaian terbaiknya ialah ${tex.inline(String.raw`\log_{10}\hat y = ${f(X.la, 4)} + ${f(X.lb, 4)}x`)}, jadi</p>
      <div class="eq">${tex(String.raw`\begin{aligned} a &= 10^{${f(X.la, 4)}} \approx ${f(X.a)} \\ b &= 10^{${f(X.lb, 4)}} \approx ${f(X.b, 3)} \end{aligned}`)}</div>
      <p>Modelnya ialah ${tex.inline(`\\hat y = ${f(X.a)}(${f(X.b, 3)})^x`)}: kira-kira ${f((X.b - 1) * 100, 0)}% lebih banyak bakteria setiap jam.</p>
      <p>Plot separa log ialah ujian sekaligus alat: data yang tersusun lurus ialah eksponen; data yang masih melengkung bukan eksponen, dan memerlukan model lain.</p>`,
    cam: cam('semi', 18, { az: -6 }), lit: 'semiLine', look: {}, scene: 'semi',
    fig: "Bilangan yang sama pada dua jenis kertas",
  },
];

const s = (st, key) => M.clk(st, key);
export const PLATES = {
  // opener
  openExp: { text: "y = 2ˣ: positif untuk setiap x, 1 pada x = 0, dan menjadi dua kali ganda dengan setiap langkah 1 ke kanan.", facts: () => [['2⁻²', g(M.exp2(-2))], ['2³', `${M.exp2(3)}`]] },
  openLog: { text: "y = log₂ x, kuasa 2 yang memberi x. Hanya tertakrif untuk x > 0; ia melalui (1, 0) dan (2, 1).", facts: () => [["log₂ 8", `${Math.log2(8)}`], ["log₂ 1", '0']] },
  openMirror: { text: "Pantulan pada y = x menukar koordinat setiap titik, jadi ia menukarkan graf suatu fungsi kepada graf songsangnya.", facts: () => [["(a, b)", "→ (b, a)"]] },
  openPair: { text: "Satu titik pada y = 2ˣ dan imej cerminnya pada y = log₂ x. Pautan kelabu menyilang y = x pada sudut tegak.", facts: st => { const u = M.open(s(st, 'open')); return [["pada 2ˣ", `(${g(u, 2)}, ${g(M.exp2(u), 2)})`], ["pada log₂ x", `(${g(M.exp2(u), 2)}, ${g(u, 2)})`]]; } },
  // 2.1
  seqArith: { text: `Jujukan aritmetik: bermula pada ${M.A0}, tambah ${M.D}. Titik-titiknya terletak pada satu garis.`, facts: () => [['a₀', `${M.A0}`], ['d', `${M.D}`], ['a₆', `${M.arith(M.NSEQ)}`]] },
  seqGeom: { text: `Jujukan geometri: bermula pada ${M.G0}, darab dengan ${M.R}. Setiap kenaikan ialah ${M.R} kali kenaikan sebelumnya.`, facts: () => [['g₀', `${M.G0}`], ['r', `${M.R}`], ['g₆', g(M.geom(M.NSEQ), 2)]] },
  seqStep: { text: "Satu langkah dari n ke n + 1. Kenaikan biru sentiasa sama; kenaikan merah bertambah, tetapi sentiasa dengan faktor yang sama.", facts: st => { const { k } = M.seqStep(s(st, 'seq')); return [['n', `${k} → ${k + 1}`], ['a', `+${M.arith(k + 1) - M.arith(k)}`], ['g', `${g(M.geom(k), 3)} → ${g(M.geom(k + 1), 3)}`]]; } },
  // 2.2
  linLine: { text: `f(x) = ${M.A0} + ${M.D}x: kadar perubahan malar, ${M.D} bagi setiap unit.`, facts: () => [['slope', `${M.D}`], ['f(0)', `${M.A0}`]] },
  linExp: { text: `g(x) = ${M.G0} · ${M.R}ˣ: nisbah malar, ×${M.R} bagi setiap unit. Kadar perubahannya terus bertambah.`, facts: () => [["nisbah bagi setiap unit", `${M.R}`], ['g(0)', `${M.G0}`]] },
  linWin: { text: "Selang selebar 1, menggelongsor. Di mana-mana ia berada, garis itu naik dengan jumlah yang sama dan fungsi eksponen dengan faktor yang sama.", facts: st => { const x = M.win(s(st, 'lin')); return [["perubahan f", `+${f(M.lin(x + 1) - M.lin(x))}`], ["perubahan g", `+${f(M.expo(x + 1) - M.expo(x))}`], ["nisbah g", f(M.expo(x + 1) / M.expo(x))]]; } },
  // 2.3
  expGhosts: { text: "y = 2ˣ dan y = (1/2)ˣ = 2⁻ˣ: pertumbuhan dan susutan, masing-masing pantulan yang lain pada paksi-y.", facts: () => [["2ˣ pada x = 3", '8'], ["(1/2)ˣ pada x = 3", '0.125']] },
  expLive: { text: "y = bˣ apabila b berubah. Di atas 1 ia bertambah, di bawah 1 ia menyusut, dan tepat pada 1 ia ialah malar 1.", facts: st => { const b = M.b3(s(st, 'exp')); return [['b', f(b)], ['kind', b > 1.005 ? 'growth' : b < 0.995 ? 'decay' : 'constant']]; } },
  expIntercept: { text: "Setiap bˣ ialah 1 pada x = 0, kerana b⁰ = 1. Untuk a · bˣ, pintasannya ialah a.", facts: () => [['b⁰', '1']] },
  // 2.4
  shiftBase: { text: "y = 2ˣ melalui titik (1, 2).", facts: () => [["pada x = 1", `${2 ** M.X4}`]] },
  shiftLive: { text: "y = 2ˣ⁺ᵏ, yang sama dengan 2ᵏ · 2ˣ mengikut hukum hasil darab.", facts: st => { const k = M.k4(s(st, 'shift')); return [['k', f(k)], ['2ᵏ', f(2 ** k)]]; } },
  shiftMoves: { text: "Gerakan biru beralih ke kiri sebanyak k; yang merah meregang ke atas dengan 2ᵏ. Kedua-duanya mendarat pada lengkung baharu yang sama.", facts: st => { const k = M.k4(s(st, 'shift')); return [['left', f(k)], ["naik ×", f(2 ** k)]]; } },
  // 2.5
  decayCurve: { text: `C(t) = ${M.C0}(1/2)^(t/${M.HALF}): peratusan karbon-14 yang tinggal selepas t tahun.`, facts: () => [['C(0)', `${M.C0}%`], ["faktor tahunan", f(0.5 ** (1 / M.HALF), 6)]] },
  decayHalves: { text: `Selepas 1, 2 dan 3 separuh hayat (${M.HALF}, ${2 * M.HALF} dan ${3 * M.HALF} tahun), tinggal 50%, 25% dan 12.5%.`, facts: () => [['half-life', `${M.HALF.toLocaleString('en-US')} yr`]] },
  decayNow: { text: "Sampel semasa ia menua. Mengukur peratusan yang tinggal dan menyelesaikan C(t) untuk t memberi usianya.", facts: st => { const a = M.age5(s(st, 'decay')); return [['age', `${Math.round(a).toLocaleString('en-US')} yr`], ['left', `${f(M.c14(a), 1)}%`]]; } },
  // 2.6
  residData: { text: "Bilangan hipotesis kultur bakteria, sekali sejam selama enam jam.", facts: () => [["jam 0", `${M.COUNTS[0]}`], ["jam 6", `${M.COUNTS[6]}`]] },
  residLin: { text: `Garis kuasa dua terkecil ŷ = ${f(L.a)} + ${f(L.b)}x. Ia tidak mengikut lengkungan pada data.`, facts: () => [['slope', f(L.b)], ['intercept', f(L.a)]] },
  residExp: { text: `Regresi eksponen ŷ = ${f(X.a)}(${f(X.b, 3)})ˣ.`, facts: () => [['a', f(X.a)], ['b', f(X.b, 3)]] },
  residPlotLin: { text: "Reja garis itu: positif di hujung dan negatif di tengah. Corak bermakna wujud model yang lebih baik.", facts: () => [["jam 3", f(M.RES_LIN[3], 1)], ["jam 6", f(M.RES_LIN[6], 1)]] },
  residPlotExp: { text: "Reja fungsi eksponen, pada skala sepuluh kali lebih halus: kecil dan tanpa corak. Model ini sesuai.", facts: () => [['largest', f(Math.max(...M.RES_EXP.map(Math.abs)), 1)]] },
  // 2.7
  compX: { text: "Input, pada garis atas.", facts: st => [['x', f(M.x7(s(st, 'comp')))]] },
  compG: { text: "g(x) = x − 1, digunakan dahulu: setiap input bergerak 1 ke kiri.", facts: st => { const x = M.x7(s(st, 'comp')); return [['g(x)', f(M.g7(x))]]; } },
  compF: { text: "f(u) = 2^u, digunakan pada output g. Bersama-sama, f(g(x)) = 2^(x − 1).", facts: st => { const x = M.x7(s(st, 'comp')); return [['f(g(x))', f(M.f7(M.g7(x)))], ['g(f(x))', f(M.g7(M.f7(x)))]]; } },
  // 2.8
  invF: { text: "f(x) = x² dengan domainnya dihadkan kepada x ≥ 0: setiap output kini datang daripada satu input.", facts: () => [['domain', "x ≥ 0"], ['range', "y ≥ 0"]] },
  invLeft: { text: "Separuh kiri parabola. Dengannya, setiap ketinggian positif datang daripada dua input, x dan −x, dan tiada songsang.", facts: () => [['(−2)²', '4'], ['2²', '4']] },
  invInv: { text: "f⁻¹(x) = √x: parabola terhad yang dipantulkan pada y = x.", facts: () => [['domain', "x ≥ 0"], ['range', "y ≥ 0"]] },
  invLine: { text: "Garis mengufuk y = c bertemu y = x² pada x = ±√c: dua input, satu output.", facts: st => { const c = M.c8(s(st, 'inv')); return [['c', f(c)], ['x', `±${f(Math.sqrt(c))}`]]; } },
  invMirror: { text: "y = x, dan pautan dari (√c, c) pada f ke (c, √c) pada f⁻¹: pasangan yang sama dengan koordinatnya bertukar.", facts: st => { const c = M.c8(s(st, 'inv')); return [["pada f", `(${f(Math.sqrt(c))}, ${f(c)})`], ["pada f⁻¹", `(${f(c)}, ${f(Math.sqrt(c))})`]]; } },
  // 2.9
  scaleExp: { text: "Garis eksponen: log₁₀ c, dari 0 hingga 3, jaraknya sama.", facts: () => [["log₁₀ 1", '0'], ["log₁₀ 1000", '3']] },
  scaleLog: { text: "Skala logaritma: 1 ke 10, 10 ke 100 dan 100 ke 1000 mengambil panjang yang sama, dan 2 terletak pada log₁₀ 2 ≈ 0.301 sepanjang jalan itu.", facts: () => [["log₁₀ 2", f(Math.log10(2), 3)], ["log₁₀ 5", f(Math.log10(5), 3)]] },
  scaleMark: { text: "Nilai c pada skala log dan eksponennya di atasnya: c = 10^u tepat apabila u = log₁₀ c.", facts: st => { const u = M.u9(s(st, 'scale')); return [['u', f(u, 3)], ["c = 10^u", f(10 ** u)]]; } },
  // 2.10
  swapExp: { text: "y = 2ˣ. Asimptot mengufuk y = 0 menjadi asimptot mencancang x = 0 bagi songsangnya.", facts: () => [['domain', "semua nombor nyata"], ['range', "y > 0"]] },
  swapLog: { text: "y = log₂ x, songsang bagi 2ˣ.", facts: () => [['domain', "x > 0"], ['range', "semua nombor nyata"]] },
  swapMirror: { text: "Menukar x dan y memantulkan setiap titik pada y = x.", facts: () => [['(3, 8)', '→ (8, 3)']] },
  swapPts: { text: "Baris jadual 2ˣ. Menukar setiap pasangan membawa titik itu ke y = log₂ x.", facts: st => { const w = M.w10(s(st, 'swap')); return [['progress', `${Math.round(w * 100)}%`]]; } },
  // 2.11
  logCurve: { text: "y = log₂ x: menokok, cekung ke bawah, tidak terbatas di atas, tetapi sangat perlahan.", facts: () => [["log₂ 1", '0'], ["log₂ 1024", '10']] },
  logAsym: { text: "Paksi-y, x = 0. Apabila x → 0⁺, log₂ x → −∞; fungsi itu tidak tertakrif untuk x ≤ 0.", facts: () => [["log₂ 0.25", '−2']] },
  logSteps: { text: "Input menjadi dua kali ganda dari 1 hingga 16 dan output naik 1 setiap kali: perubahan pendaraban masuk, perubahan penambahan keluar.", facts: () => [["nisbah masuk", '× 2'], ["beza keluar", '+ 1']] },
  logDot: { text: "Satu titik pada x = 2^u: tingginya ialah u.", facts: st => { const u = M.u11(s(st, 'log')); return [['x', f(2 ** u)], ["log₂ x", f(u)]]; } },
  // 2.12
  lshiftBase: { text: "y = log₂ x through (2, 1).", facts: () => [["log₂ 2", '1']] },
  lshiftLive: { text: "y = log₂(kx) = log₂ k + log₂ x mengikut hukum hasil darab.", facts: st => { const k = M.k12(s(st, 'lshift')); return [['k', f(k)], ["log₂ k", f(Math.log2(k))]]; } },
  lshiftMoves: { text: "Gerakan biru memampat ke arah paksi-y sebanyak 1/k; yang merah mengangkat sebanyak log₂ k. Kedua-duanya mendarat pada lengkung baharu.", facts: st => { const k = M.k12(s(st, 'lshift')); return [["ke dalam ke", `x = ${f(M.X12 / k)}`], ["naik sebanyak", f(Math.log2(k))]]; } },
  // 2.13
  solveCurve: { text: `y = ${M.A13} · 2ˣ: sentiasa menokok, jadi setiap aras positif dicapai tepat sekali.`, facts: () => [["y pada x = 0", `${M.A13}`]] },
  solveLevel: { text: "Aras y = c: sebelah kanan persamaan itu.", facts: st => [['c', f(M.c13(s(st, 'solve')))]] },
  solveRoot: { text: `Persilangan: 3 · 2ˣ = c tepat apabila x = log₂(c/3).`, facts: st => { const c = M.c13(s(st, 'solve')); return [['c', f(c)], ['x', f(M.solve13(c), 3)]]; } },
  solveSet: { text: "Tempat lengkung berada di atas aras itu: set penyelesaian 3 · 2ˣ > c, satu selang di sebelah kanan persilangan.", facts: st => [["x >", f(M.solve13(M.c13(s(st, 'solve'))), 3)]] },
  // 2.14
  lmData: { text: "Hipotesis: kelajuan menaip seorang jurutaip selepas setiap satu daripada 8 minggu latihan.", facts: () => [["minggu 1", `${M.WPM[0]} wpm`], ["minggu 8", `${M.WPM[7]} wpm`]] },
  lmFit: { text: `Regresi logaritma: ŷ = ${f(M.LOG14.a)} + ${f(M.LOG14.b)} ln x. Setiap kali x menjadi dua kali ganda, jumlah yang sama ditambah.`, facts: () => [['a', f(M.LOG14.a)], ['b', f(M.LOG14.b)]] },
  lmPredict: { text: "Ramalan model pada minggu x.", facts: st => { const x = M.x14(s(st, 'lmodel')); return [['week', f(x, 1)], ['ŷ', `${f(M.logHat(x), 1)} wpm`]]; } },
  // 2.15
  semiLinear: { text: "Bilangan itu pada paksi biasa, dengan model eksponen: lengkung yang melentur ke atas.", facts: () => [['a', f(X.a)], ['b', f(X.b, 3)]] },
  semiLog: { text: "Bilangan yang sama dengan paksi mencancang pada skala log: 10, 100, 1000 berjarak sama.", facts: () => [["log₁₀ 52", f(Math.log10(M.COUNTS[0]), 3)], ["log₁₀ 834", f(Math.log10(M.COUNTS[6]), 3)]] },
  semiLine: { text: "Model pada kertas separa log ialah garis lurus: kecerunan log₁₀ b, pintasan log₁₀ a.", facts: () => [['slope', f(X.lb, 4)], ['intercept', f(X.la, 4)]] },
  semiDot: { text: "Satu detik model, dilukis pada kedua-dua plot.", facts: st => { const x = M.x15(s(st, 'semi')), y = M.expHat(x); return [['x', f(x)], ['ŷ', f(y, 1)], ["log₁₀ ŷ", f(Math.log10(y), 3)]]; } },
};
