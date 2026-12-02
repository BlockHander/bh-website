// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every number comes from model.js.
import * as M from './model.js';
import { SPOT } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 2) => { const a = Math.abs(x).toFixed(n); return (x < 0 && +a ? '−' : '') + a; };
const g = (x, n = 3) => { const r = +x.toFixed(n); return (r < 0 ? '−' : '') + Math.abs(r); };   // trailing zeros dropped
// the camera: aimed at a page's sheet (dx, dy from its centre), from az/el degrees, dist metres
const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 3 } = {}) => ({ target: [SPOT[k][0] + dx, SPOT[k][1] + dy, 0], az, el, dist: dist * 1.38 });
const rows = (head, list) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${list.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const sign = v => v > 0 ? '+' : '−';
const [X6, Y6] = M.WIN6;
const FIN = M.FIN12, DOMF = M.dom12(FIN), RANF = M.range12(FIN);

export const PAGES = [
  {
    kicker: "Bab 1", title: "Fungsi polinomial dan rasional", sub: "bagaimana keluaran berubah mengikuti masukan",
    body: `
      <p class="lede">Fungsi memasangkan setiap masukan dengan satu keluaran. Prakalkulus menanyakan bagaimana keluaran <b>berubah</b> saat masukan berubah: di mana naik dan turun, seberapa cepat, dan apa yang terjadi di tempat yang jauh.</p>
      <p>Grafiknya adalah fungsi kubik ${tex.inline(String.raw`p(x) = \tfrac{1}{2}(x + 2)(x - 1)(x - 3)`)}. Faktor-faktornya menunjukkan <b>pembuat nol</b>-nya, ${M.ZEROS0.map(z => g(z)).join(', ')}, tempat grafik bertemu sumbu-<i>x</i>. <b>Sekan</b> merah meluncur di sepanjangnya; gradiennya adalah <b>laju perubahan rata-rata</b> pada intervalnya. Pada [${M.EX0[0]}, ${M.EX0[1]}]:</p>
      <div class="eq">${tex(String.raw`\frac{p(${M.EX0[1]}) - p(${M.EX0[0]})}{${M.EX0[1]} - ${M.EX0[0]}} = \frac{${g(M.p0(M.EX0[1]))} - ${g(M.p0(M.EX0[0]))}}{${M.EX0[1] - M.EX0[0]}} = ${g(M.aroc(M.p0, ...M.EX0))}`)}</div>
      <p>Bab ini adalah Unit 1 AP Precalculus, unit terbesar dalam ujian (sekitar 30–40%). Bab ini membangun alat untuk fungsi <b>polinomial</b> (jumlah pangkat-pangkat <i>x</i>) dan fungsi <b>rasional</b> (satu polinomial dibagi polinomial lain): laju perubahan, pembuat nol, perilaku ujung, asimtot dan lubang, transformasi, dan akhirnya memilih serta membangun fungsi untuk memodelkan data nyata.</p>`,
    cam: cam('open', 15, { az: -10, el: 5 }), lit: 'sec0', look: {}, scene: 'open',
    fig: "Fungsi kubik, pembuat nolnya, dan sebuah sekan",
  },
  {
    kicker: '1.1', title: "Berubah bersama", sub: "masukan dan keluaran, berubah bersama-sama",
    body: `
      <p class="lede">Fungsi <i>f</i> mengirim setiap masukan <i>x</i> ke satu keluaran <i>f</i>(<i>x</i>). Saat masukan berubah, keluaran ikut berubah bersamanya. Grafik menunjukkan keduanya sekaligus: masukan di sepanjang sumbu-<i>x</i>, keluaran sebagai tinggi.</p>
      <p>Ikuti titik pada ${tex.inline("f(x) = x^3 - 3x")} saat <i>x</i> bergerak. Garis bantu abu-abunya membawa masukan turun ke sumbu-<i>x</i> dan keluaran menyamping ke sumbu-<i>y</i>.</p>
      ${rows(["<i>x</i>", ...M.TABLE1.map(x => g(x))], [["<i>f</i>(<i>x</i>)", ...M.TABLE1.map(x => g(M.f1(x)))]])}
      <p><i>f</i> <b>naik</b> pada suatu interval jika, saat masukan bertambah, keluaran selalu bertambah: untuk semua <i>a</i> &lt; <i>b</i> di dalamnya, <i>f</i>(<i>a</i>) &lt; <i>f</i>(<i>b</i>). Fungsi itu <b>turun</b> jika keluarannya selalu berkurang. Di sini <i>f</i> naik untuk <i>x</i> &lt; ${M.TURN1[0]} (merah), turun di antara ${M.TURN1[0]} dan ${M.TURN1[1]} (biru), dan naik lagi setelah ${M.TURN1[1]}.</p>
      <p>Keluaran <b>positif</b> di tempat grafik berada di atas sumbu-<i>x</i> dan <b>negatif</b> di tempat grafik berada di bawahnya. Tanda berubah di <b>pembuat nol</b>, yaitu masukan dengan <i>f</i>(<i>x</i>) = 0: di sini 0 dan ±√3 ≈ ±${f(M.ZERO1)}.</p>
      <p>Dalam konteks nyata, kata-kata yang sama berlaku: saat air dituang ke dalam vas dengan laju tetap, kedalamannya bertambah, cepat di bagian vas yang sempit dan lambat di bagian yang lebar. Grafik kedalaman terhadap volume adalah gambaran bagaimana kedua besaran itu berubah bersama.</p>`,
    cam: cam('tandem', 14.5, { az: 8 }), lit: 'tdPt', look: {}, scene: 'tandem',
    fig: "Sebuah masukan dan keluarannya",
  },
  {
    kicker: '1.2', title: "Laju perubahan", sub: "gradien sebuah sekan, dan gradien di sebuah titik",
    body: `
      <p class="lede"><b>Laju perubahan rata-rata</b> <i>f</i> pada [<i>a</i>, <i>b</i>] adalah perubahan keluaran dibagi perubahan masukan: gradien garis sekan dari (<i>a</i>, <i>f</i>(<i>a</i>)) ke (<i>b</i>, <i>f</i>(<i>b</i>)).</p>
      <div class="eq">${tex(String.raw`\frac{f(b) - f(a)}{b - a}`)}</div>
      <p><b>Laju perubahan di sebuah titik</b> didekati oleh laju perubahan rata-rata pada interval yang makin kecil di sekitarnya. Untuk ${tex.inline(String.raw`f(x) = \tfrac{1}{2}x^2`)} pada <i>x</i> = ${M.A2}, ambil sekan pada [${M.A2} − <i>h</i>, ${M.A2}] (biru) dan [${M.A2}, ${M.A2} + <i>h</i>] (merah):</p>
      ${rows(["<i>h</i>", ...M.HS2.map(h => g(h))], [['left', ...M.HS2.map(h => g(M.aroc(M.f2, M.A2 - h, M.A2), 4))], ['right', ...M.HS2.map(h => g(M.aroc(M.f2, M.A2, M.A2 + h), 4))]])}
      <p>Kedua kolom mendekati ${M.RATE2} dari kedua sisi: laju perubahan pada <i>x</i> = ${M.A2} adalah ${M.RATE2}, gradien garis singgung putus-putus. Perhitungan yang sama pada <i>x</i> = ${M.B2} memberi ${M.RATE2B}.</p>
      <p>Membandingkan keduanya: laju di ${M.A2} lebih besar daripada laju di ${M.B2}, sehingga grafik makin curam saat <i>x</i> bertambah. Dua kaitan yang perlu diingat:</p>
      <ul class="rules">
        <li>laju perubahan positif berarti <i>f</i> naik di situ; laju negatif berarti turun;</li>
        <li>di tempat laju perubahan bertambah, grafik <b>cekung ke atas</b> (melengkung ke atas, seperti yang ini); di tempat laju berkurang, <b>cekung ke bawah</b>.</li>
      </ul>`,
    cam: cam('rates', 14.5, { az: -8 }), lit: 'rtSec', look: {}, scene: 'rates',
    fig: "Sekan mendekat dari kedua sisi",
  },
  {
    kicker: '1.3', title: "Laju perubahan pada fungsi linear dan kuadrat", sub: "perubahan konstan, dan perubahan yang berubah secara teratur",
    body: `
      <p class="lede">Majukan masukan dengan langkah yang sama, lalu amati keluarannya. Pola perubahannya membedakan fungsi linear dari fungsi kuadrat.</p>
      ${rows(["<i>x</i>", ...M.XS3.map(String)], [["2<i>x</i> + 1", ...M.XS3.map(x => g(M.L3(x)))], ['change', ...M.D1L.map(d => sign(d) + Math.abs(d))], ["<i>x</i>² − 4<i>x</i> + 5", ...M.XS3.map(x => g(M.Q3(x)))], ['change', ...M.D1Q.map(d => sign(d) + Math.abs(d))], ["perubahan dari perubahan", ...M.D2Q.map(d => sign(d) + Math.abs(d))]])}
      <p><b>Linear</b>: laju perubahan rata-rata sama pada setiap interval, yaitu gradien, ${M.D1L[0]}. Langkah masukan yang sama memberi perubahan keluaran yang sama.</p>
      <p><b>Kuadrat</b>: pada interval-interval berurutan yang sama panjang, laju perubahan rata-ratanya ${M.D1Q.map(d => g(d)).join(', ')}. Laju itu tidak konstan, tetapi berubah dengan laju konstan, ${M.D2Q[0]} per langkah. Untuk ${tex.inline("ax^2 + bx + c")} dengan langkah 1, konstanta itu adalah 2<i>a</i>.</p>
      <p>Laju-laju itu juga menunjukkan letak titik puncak. Lajunya negatif sampai <i>x</i> = 2 (fungsi turun) dan positif sesudahnya (naik), jadi minimumnya di <i>x</i> = 2. Karena lajunya bertambah, parabola cekung ke atas; dengan <i>a</i> &lt; 0 lajunya akan berkurang, dan parabola akan cekung ke bawah.</p>`,
    cam: cam('linquad', 18.5, { az: 6, dy: 0.2 }), lit: 'lqQSteps', look: {}, scene: 'linquad',
    fig: "Langkah yang sama, dua pola",
  },
  {
    kicker: '1.4', title: "Fungsi polinomial dan laju perubahan", sub: "titik balik, titik belok, ekstrem global",
    body: `
      <p class="lede"><b>Fungsi polinomial</b> adalah ${tex.inline(String.raw`p(x) = a_n x^n + a_{n-1}x^{n-1} + \dots + a_1 x + a_0`)}, dengan koefisien real dan <i>a<sub>n</sub></i> ≠ 0. <b>Derajat</b>-nya adalah <i>n</i>, dan <i>a<sub>n</sub></i> adalah <b>koefisien utama</b>. Konstanta tak nol adalah polinomial berderajat 0.</p>
      <p>Grafiknya adalah ${tex.inline(String.raw`p(x) = \tfrac{1}{4}x^4 - 2x^2 + 1`)}. Garis merah ikut bergerak dengan gradien kurva, yaitu laju perubahannya:</p>
      <ul class="rules">
        <li><b>maksimum lokal</b> adalah tempat laju perubahan berubah dari positif ke negatif: (${M.MAX4}, ${g(M.VMAX4)});</li>
        <li><b>minimum lokal</b>, dari negatif ke positif: (${g(M.MIN4[0])}, ${g(M.VMIN4)}) dan (${M.MIN4[1]}, ${g(M.VMIN4)});</li>
        <li><b>titik belok</b> adalah tempat laju perubahan berubah dari bertambah ke berkurang atau sebaliknya, sehingga kecekungan berubah: di <i>x</i> = ±2/√3 ≈ ±${f(M.INF4)}.</li>
      </ul>
      <p>Nilai terendah yang pernah diambil fungsi, ${g(M.VMIN4)}, adalah <b>minimum global</b>-nya. Polinomial berderajat genap selalu punya maksimum global atau minimum global (minimum bila <i>a<sub>n</sub></i> &gt; 0, seperti di sini); polinomial berderajat ganjil tidak punya keduanya, karena keluarannya menuju ∞ dan −∞.</p>
      <p>Pembuat nolnya adalah ±(√3 − 1) ≈ ±${f(M.ZEROS4[2])} dan ±(√3 + 1) ≈ ±${f(M.ZEROS4[3])}. Di antara dua pembuat nol real yang berbeda pada polinomial tak konstan selalu ada maksimum atau minimum lokal: di sini minimum di ${g(M.MIN4[0])}, maksimum di ${M.MAX4}, minimum di ${M.MIN4[1]}.</p>`,
    cam: cam('polyrate', 15, { az: -6 }), lit: 'p4Tan', look: {}, scene: 'polyrate',
    fig: "Titik balik sebuah fungsi kuartik",
  },
  {
    kicker: '1.5', title: "Fungsi polinomial dan pembuat nol kompleks", sub: "n pembuat nol untuk derajat n, dihitung dengan multiplisitas",
    body: `
      <p class="lede">Polinomial berderajat <i>n</i> memiliki tepat <i>n</i> pembuat nol kompleks, dihitung dengan multiplisitas. Sebagian mungkin real, sebagian tidak.</p>
      <p>Ambil ${tex.inline(String.raw`p(x) = \tfrac{1}{10}(x + 2)^2(x - 1)(x^2 + 1)`)}, berderajat 2 + 1 + 2 = ${M.DEG5}. Pembuat nolnya:</p>
      ${rows(['zero', 'multiplicity', "pada grafik"], [['−2', '2', "menyentuh sumbu-<i>x</i>, tidak memotong"], ['1', '1', "memotong sumbu-<i>x</i>"], ["<i>i</i>, −<i>i</i>", "masing-masing 1", "tidak ada titik potong sumbu-<i>x</i>: bukan real"]])}
      <ul class="rules">
        <li><i>a</i> adalah pembuat nol <i>p</i> tepat ketika (<i>x</i> − <i>a</i>) adalah faktor <i>p</i>(<i>x</i>); bila <i>a</i> real, (<i>a</i>, 0) adalah titik potong sumbu-<i>x</i>.</li>
        <li>Jika (<i>x</i> − <i>a</i>) muncul <i>k</i> kali, <i>a</i> memiliki <b>multiplisitas</b> <i>k</i>. Pada pembuat nol real bermultiplisitas genap, grafik menyentuh sumbu lalu berbalik; pada multiplisitas ganjil, grafik memotongnya.</li>
        <li>Dengan koefisien real, pembuat nol non-real muncul sebagai <b>pasangan sekawan</b>: jika <i>a</i> + <i>bi</i> adalah pembuat nol, maka <i>a</i> − <i>bi</i> juga.</li>
      </ul>
      <p>Gambar menukar faktor terakhir dengan ${tex.inline("x^2 + q")} dan menggeser <i>q</i>. Untuk <i>q</i> &lt; 0, pembuat nolnya ±√(−<i>q</i>) real, dua titik potong sumbu-<i>x</i> merah; keduanya bertemu pada <i>q</i> = 0 lalu meninggalkan sumbu real bersama-sama, naik dan turun di sepanjang sumbu imajiner sebagai ±<i>i</i>√<i>q</i>. Derajat, dan banyaknya pembuat nol, tidak pernah berubah.</p>
      <p><b>Fungsi genap dan ganjil.</b> <i>f</i> <b>genap</b> jika <i>f</i>(−<i>x</i>) = <i>f</i>(<i>x</i>) untuk setiap <i>x</i> (simetris terhadap sumbu-<i>y</i>), seperti ${tex.inline(String.raw`\tfrac{1}{4}x^4 - 2x^2 + 1`)} pada 1.4; <b>ganjil</b> jika <i>f</i>(−<i>x</i>) = −<i>f</i>(<i>x</i>) (simetris terhadap titik asal), seperti ${tex.inline("x^3 - 3x")} pada 1.1. Polinomial yang hanya berpangkat genap adalah genap; yang hanya berpangkat ganjil adalah ganjil.</p>`,
    cam: cam('complex', 20, { az: 6, dx: 0.3 }), lit: 'cxPair', look: {}, scene: 'complex',
    fig: "Pembuat nol real dan sepasang sekawan",
  },
  {
    kicker: '1.6', title: "Fungsi polinomial dan perilaku ujung", sub: "di tempat jauh, hanya suku utama yang berarti",
    body: `
      <p class="lede"><b>Perilaku ujung</b> sebuah fungsi adalah apa yang dilakukan keluarannya saat <i>x</i> → ∞ dan <i>x</i> → −∞. Untuk polinomial, perilaku itu ditentukan oleh suku utama saja.</p>
      <p>Kurva merah adalah ${tex.inline('p(x) = -x^3 + 3x^2 + x - 3 = -(x + 1)(x - 1)(x - 3)')}. Jendela tempatnya berada membesar sampai ${M.ZOOM6} kali ukurannya lalu kembali: perhatikan angka pada sumbu. Saat diperkecil, pembuat nol menumpuk ke titik asal, lekukannya hilang, dan kurva berimpit dengan suku utamanya ${tex.inline('-x^3')} (biru). Pada <i>x</i> = ${X6 * M.ZOOM6}, <i>p</i>(<i>x</i>) adalah ${f(M.p6(X6 * M.ZOOM6) / M.lead6(X6 * M.ZOOM6), 3)} kali −<i>x</i>³.</p>
      <div class="eq">${tex(String.raw`\begin{aligned} \lim_{x\to\infty} p(x) &= -\infty \\ \lim_{x\to -\infty} p(x) &= \infty \end{aligned}`)}</div>
      ${rows(['', "<i>a<sub>n</sub></i> &gt; 0", "<i>a<sub>n</sub></i> &lt; 0"], [["<i>n</i> genap", "naik di kedua ujung", "turun di kedua ujung"], ["<i>n</i> ganjil", "turun di kiri, naik di kanan", "naik di kiri, turun di kanan"]])}
      <p>Alasannya: ${tex.inline(String.raw`p(x) = -x^3\left(1 - \tfrac{3}{x} - \tfrac{1}{x^2} + \tfrac{3}{x^3}\right)`)}, dan setiap suku dalam kurung setelah angka 1 mengecil menuju 0 saat |<i>x</i>| membesar. Baca notasi limit sebagai “saat <i>x</i> bertambah tanpa batas, <i>p</i>(<i>x</i>) berkurang tanpa batas.”</p>`,
    cam: cam('endpoly', 14.5, { az: -6 }), lit: 'endP', look: {}, scene: 'endpoly',
    fig: "Memperkecil hingga suku utama",
  },
  {
    kicker: '1.7', title: "Fungsi rasional dan perilaku ujung", sub: "rasio suku-suku utama",
    body: `
      <p class="lede"><b>Fungsi rasional</b> adalah rasio dua polinomial, ${tex.inline(String.raw`r(x) = \dfrac{p(x)}{q(x)}`)} dengan <i>q</i> bukan polinomial nol. Di tempat yang jauh, setiap polinomial berperilaku seperti suku utamanya, sehingga <i>r</i> berperilaku seperti rasio keduanya.</p>
      ${rows(['degrees', "asimtot mendatar", "di tempat jauh"], [["pembilang &lt; penyebut", "<i>y</i> = 0", "3<i>x</i>/(<i>x</i>² + 1) ≈ 3/<i>x</i> → 0"], ["pembilang = penyebut", "<i>y</i> = rasio koefisien utama", "(2<i>x</i>² − 1)/(<i>x</i>² + 2) ≈ 2<i>x</i>²/<i>x</i>² = 2"], ["pembilang &gt; penyebut", "tidak ada; berperilaku seperti polinomial", "(<i>x</i>² + <i>x</i> + 1)/(<i>x</i> − 1) ≈ <i>x</i>²/<i>x</i> = <i>x</i>"]])}
      <p>Pada setiap lembar, titik merah dan biru berlari menuju −∞ dan ∞, lalu menetap di sepanjang garis putus-putus merah. Dengan derajat yang sama, ${tex.inline(String.raw`r(100) = ${g(M.r7b(100), 4)}`)}: mendekati 2, tetapi tidak pernah tepat mencapainya dari bawah.</p>
      <div class="eq">${tex(String.raw`\lim_{x\to\pm\infty} \frac{2x^2 - 1}{x^2 + 2} = 2`)}</div>
      <p>Bila derajat pembilang tepat satu lebih besar daripada derajat penyebut, grafik mendekati <b>asimtot miring</b>, yaitu garis <i>y</i> = <i>mx</i> + <i>b</i> yang ditemukan dengan pembagian (1.11). Di sini asimtotnya <i>y</i> = <i>x</i> + ${M.SLANT7[1]}. Grafik boleh memotong asimtot mendatar atau miring; asimtot hanya menggambarkan ujung-ujungnya.</p>`,
    cam: cam('endrat', 19.5, { az: 6, dy: 0.1 }), lit: 'erEq', look: {}, scene: 'endrat',
    fig: "Tiga kasus derajat",
  },
  {
    kicker: '1.8', title: "Fungsi rasional dan pembuat nol", sub: "tempat pembilang nol dan penyebut tidak",
    body: `
      <p class="lede">Pembuat nol real dari ${tex.inline(String.raw`r(x) = \dfrac{p(x)}{q(x)}`)} adalah pembuat nol real dari pembilang <i>p</i> yang berada di daerah asal <i>r</i>: masukan tempat <i>p</i> bernilai 0 dan <i>q</i> tidak.</p>
      <p>Untuk ${tex.inline(String.raw`r(x) = \dfrac{(x + 2)(x - 1)}{(x + 1)(x - 3)}`)}, pembuat nolnya adalah ${M.ZEROS8.map(z => g(z)).join(' and ')}. Masukan ${M.VA8.map(z => g(z)).join(' and ')} tidak berada di daerah asal: di sana penyebutnya 0, dan grafiknya memiliki asimtot tegak (1.9).</p>
      <p>Keluaran hanya bisa berganti tanda di pembuat nol atau di tempat <i>r</i> tidak terdefinisi. Jadi keempat masukan itu memotong garis bilangan menjadi interval-interval, dan satu masukan uji pada tiap interval memberi tanda pada seluruh interval:</p>
      ${rows(['interval', "<i>x</i> &lt; −2", "−2 &lt; <i>x</i> &lt; −1", "−1 &lt; <i>x</i> &lt; 1", "1 &lt; <i>x</i> &lt; 3", "<i>x</i> &gt; 3"], [["<i>x</i> uji", ...M.TEST8.map(x => g(x))], ["<i>r</i>(<i>x</i>)", ...M.TEST8.map(x => g(M.r8(x), 2))], ['sign', ...M.TEST8.map(x => sign(M.r8(x)))]])}
      <p>Itu menyelesaikan pertidaksamaan. ${tex.inline(String.raw`r(x) \ge 0`)} di tempat grafik berada pada atau di atas sumbu, merah: <i>x</i> ≤ −2, atau −1 &lt; <i>x</i> ≤ 1, atau <i>x</i> &gt; 3. Pembuat nol disertakan (di sana <i>r</i> = 0); asimtot tidak pernah disertakan.</p>
      <p>Pembuat nol pembilang yang juga pembuat nol penyebut bukan pembuat nol <i>r</i>. Itu adalah lubang atau asimtot (1.10).</p>`,
    cam: cam('ratzero', 16, { az: -6 }), lit: 'r8Zeros', look: {}, scene: 'ratzero',
    fig: "Pembuat nol dan bagan tanda",
  },
  {
    kicker: '1.9', title: "Fungsi rasional dan asimtot tegak", sub: "tempat penyebut nol, dan tetap nol",
    body: `
      <p class="lede">Jika <i>a</i> adalah pembuat nol real penyebut tetapi bukan pembuat nol pembilang, atau pembuat nol penyebut dengan multiplisitas yang lebih tinggi, maka garis <i>x</i> = <i>a</i> adalah <b>asimtot tegak</b> dari <i>r</i>. Di dekatnya, keluaran tumbuh tanpa batas.</p>
      <p>Untuk ${tex.inline(String.raw`r(x) = \dfrac{4}{(x + 1)(x - 2)^2}`)} penyebutnya 0 di ${M.VA9.map(z => g(z)).join(' and ')}, dan pembilangnya tidak pernah 0:</p>
      ${rows(["<i>x</i>", '−1.01', '−0.99', '1.99', '2.01'], [["<i>r</i>(<i>x</i>)", ...[-1.01, -0.99, 1.99, 2.01].map(x => g(M.r9(x), 0))]])}
      <div class="eq">${tex(String.raw`\begin{aligned} \lim_{x\to -1^-} r(x) &= -\infty \\ \lim_{x\to -1^+} r(x) &= \infty \\ \lim_{x\to 2^\pm} r(x) &= \infty \end{aligned}`)}</div>
      <p>Tanda di setiap sisi berasal dari faktor-faktornya. Di dekat <i>x</i> = −1 faktor <i>x</i> + 1 berganti tanda, sehingga kedua sisi menuju arah berlawanan. Di dekat <i>x</i> = 2 faktornya dikuadratkan, positif di kedua sisi, sehingga kedua sisi menuju ke atas. Multiplisitas ganjil: arah berlawanan; genap: arah yang sama.</p>
      <p>${tex.inline(String.raw`\lim_{x\to a^+}`)} berarti <i>x</i> mendekati <i>a</i> dari kanan, melalui nilai yang lebih besar daripada <i>a</i>; ${tex.inline(String.raw`\lim_{x\to a^-}`)}, dari kiri.</p>`,
    cam: cam('vasym', 15, { az: 8 }), lit: 'vaEven', look: {}, scene: 'vasym',
    fig: "Asimtot ganjil dan genap",
  },
  {
    kicker: '1.10', title: "Fungsi rasional dan lubang", sub: "faktor yang saling meniadakan",
    body: `
      <p class="lede">Jika <i>a</i> adalah pembuat nol pembilang sekaligus penyebut, dengan multiplisitas di pembilang paling sedikit sama dengan di penyebut, grafik memiliki <b>lubang</b> di <i>x</i> = <i>a</i>: satu titik yang hilang.</p>
      <div class="eq">${tex(String.raw`\begin{aligned} r(x) &= \frac{x^2 + x - 6}{x^2 - x - 2} \\ &= \frac{(x - 2)(x + 3)}{(x - 2)(x + 1)} \\ &= \frac{x + 3}{x + 1}, \quad x \ne 2 \end{aligned}`)}</div>
      <p>Faktor <i>x</i> − 2 saling meniadakan, sekali di atas dan sekali di bawah, sehingga <i>x</i> = ${M.HOLE10[0]} adalah lubang. Tingginya adalah nilai yang diberikan bentuk sederhana di sana, yang juga merupakan limit yang didekati dari kedua sisi:</p>
      <div class="eq">${tex(String.raw`\lim_{x\to 2} r(x) = \frac{2 + 3}{2 + 1} = \frac{5}{3}`)}</div>
      <p>Faktor <i>x</i> + 1 tidak saling meniadakan, sehingga <i>x</i> = ${M.VA10} adalah asimtot tegak; <i>x</i> + 3 tersisa di atas, sehingga <i>x</i> = ${M.ZERO10} adalah satu-satunya pembuat nol. Perhatikan bahwa 2 bukan pembuat nol, meskipun membuat pembilang bernilai 0.</p>
      <p>Jika multiplisitas lebih tinggi di penyebut, pencoretan menyisakan faktor di bawah, dan hasilnya adalah asimtot, bukan lubang: ${tex.inline(String.raw`\dfrac{x - 2}{(x - 2)^2} = \dfrac{1}{x - 2}`)} memiliki asimtot tegak di <i>x</i> = 2.</p>`,
    cam: cam('holes', 15.5, { az: -8 }), lit: 'hlHole', look: {}, scene: 'holes',
    fig: "Sebuah lubang di (2, 5/3)",
  },
  {
    kicker: '1.11', title: "Representasi setara untuk ekspresi polinomial dan rasional", sub: "difaktorkan, standar, dibagi, dijabarkan",
    body: `
      <p class="lede">Fungsi yang sama dapat ditulis dengan beberapa cara. Setiap bentuk memperlihatkan sesuatu yang disembunyikan bentuk lain.</p>
      <ul class="rules">
        <li><b>Bentuk standar</b> ${tex.inline("x^3 - 2x^2 - 5x + 6")} menunjukkan suku utama (perilaku ujung) dan titik potong sumbu-<i>y</i>, yaitu 6.</li>
        <li><b>Bentuk faktor</b> ${tex.inline("(x + 2)(x - 1)(x - 3)")} menunjukkan pembuat nol, dan pada fungsi rasional juga asimtot dan lubang.</li>
      </ul>
      <p><b>Pembagian panjang polinomial</b> menuliskan fungsi rasional sebagai polinomial ditambah pecahan sisa. Bagi ${tex.inline("x^2 + x + 1")} dengan ${tex.inline("x - 1")}: <i>x</i>(<i>x</i> − 1) mengurangi <i>x</i>² − <i>x</i>, menyisakan 2<i>x</i> + 1; 2(<i>x</i> − 1) mengurangi 2<i>x</i> − 2, menyisakan ${M.REM11}.</p>
      <div class="eq">${tex(String.raw`\begin{gathered} x^2 + x + 1 = (x - 1)(x + ${M.Q11[1]}) + ${M.REM11} \\ \frac{x^2 + x + 1}{x - 1} = x + ${M.Q11[1]} + \frac{${M.REM11}}{x - 1} \end{gathered}`)}</div>
      <p>Saat |<i>x</i>| membesar, suku sisa (celah biru) mengecil menuju 0, sehingga hasil bagi <i>y</i> = <i>x</i> + ${M.Q11[1]} adalah asimtot miring. Secara umum, jika <i>p</i> = <i>q</i>·<i>s</i> + <i>t</i>, maka <i>p</i>/<i>q</i> = <i>s</i> + <i>t</i>/<i>q</i>. Sisa 0 berarti pembagi adalah faktor.</p>
      <p><b>Teorema binomial</b> menjabarkan ${tex.inline("(a + b)^n")} dengan bilangan pada baris ke-<i>n</i> segitiga Pascal, masing-masing jumlah dua bilangan di atasnya:</p>
      <div class="eq">${tex(String.raw`(a + b)^n = \sum_{k=0}^{n} \binom{n}{k} a^{n-k} b^k`)}</div>
      <p>Baris ke-${M.BIN11} adalah ${M.PASCAL[M.BIN11].join(', ')}, sehingga ${tex.inline(String.raw`(x + ${M.B11})^${M.BIN11} = x^3 + 3x^2(${M.B11}) + 3x(${M.B11})^2 + ${M.B11}^3 = x^3 + ${M.binTerms(M.BIN11, M.B11)[1]}x^2 + ${M.binTerms(M.BIN11, M.B11)[2]}x + ${M.binTerms(M.BIN11, M.B11)[3]}`)}.</p>`,
    cam: cam('equiv', 21, { az: 6, dx: 0.1 }), lit: 'eqGap', look: {}, scene: 'equiv',
    fig: "Pembagian, dan segitiga Pascal",
  },
  {
    kicker: '1.12', title: "Transformasi fungsi", sub: "pergeseran, peregangan, dan pencerminan",
    body: `
      <p class="lede">Fungsi baru dapat dibangun dari fungsi induk <i>f</i> dengan menggeser dan meregangkan grafiknya. Grafik merah adalah ${tex.inline(String.raw`g(x) = a\,f\big(b(x - h)\big) + k`)}, dibangun dari ${tex.inline("f(x) = x^3 - 3x")} abu-abu pada [−2, 2]; gambar mengubah <i>h</i>, <i>k</i>, <i>a</i>, dan <i>b</i> satu per satu.</p>
      ${rows(['form', "grafik <i>f</i> adalah"], [["<i>f</i>(<i>x</i>) + <i>k</i>", "digeser secara vertikal sejauh <i>k</i> (ke atas jika <i>k</i> &gt; 0)"], ["<i>f</i>(<i>x</i> − <i>h</i>)", "digeser secara horizontal sejauh <i>h</i> (ke kanan jika <i>h</i> &gt; 0); <i>f</i>(<i>x</i> + <i>h</i>) menggesernya ke kiri"], ["<i>a</i>·<i>f</i>(<i>x</i>)", "didilatasi secara vertikal dengan faktor |<i>a</i>|; dicerminkan terhadap sumbu-<i>x</i> jika <i>a</i> &lt; 0"], ["<i>f</i>(<i>bx</i>)", "didilatasi secara horizontal dengan faktor 1/|<i>b</i>|; dicerminkan terhadap sumbu-<i>y</i> jika <i>b</i> &lt; 0"]])}
      <p>Perubahan aditif menggeser; perubahan multiplikatif melakukan dilatasi. Perubahan di luar <i>f</i> bekerja pada keluaran dan melakukan apa yang dikatakannya; perubahan di dalam bekerja pada masukan dan melakukan kebalikannya: <i>x</i> − ${FIN.h} bergeser ke kanan, dan <i>b</i> = ${FIN.b} menekan grafik menjadi setengah lebarnya.</p>
      <p>Daerah asal dan daerah hasil ikut bergerak bersama grafik. Di akhir gambar, <i>h</i> = ${FIN.h}, <i>k</i> = ${FIN.k}, <i>a</i> = ${FIN.a}, <i>b</i> = ${FIN.b}:</p>
      <div class="eq">${tex(String.raw`g(x) = ${FIN.a}\,f\big(${FIN.b}(x - ${FIN.h})\big) + ${FIN.k}`)}</div>
      <p>Daerah asal [−2, 2] ditekan dengan faktor 1/${FIN.b} dan digeser ${FIN.h}: [${g(DOMF[0])}, ${g(DOMF[1])}]. Daerah hasil [−2, 2] diregangkan dengan faktor ${FIN.a} dan digeser ke atas ${FIN.k}: [${g(RANF[0])}, ${g(RANF[1])}]. Batang biru pada sumbu menunjukkan keduanya.</p>`,
    cam: cam('transform', 15, { az: -6, dy: 0.2 }), lit: 'tfLive', look: {}, scene: 'transform',
    fig: "g(x) = a·f(b(x − h)) + k",
  },
  {
    kicker: '1.13', title: "Pemilihan model fungsi dan penjelasan asumsi", sub: "jenis fungsi mana yang cocok, dan pada daerah asal apa",
    body: `
      <p class="lede">Untuk memodelkan data, pilih jenis fungsi yang pola perubahannya cocok dengan data, lalu nyatakan asumsi dan daerah asal tempat model itu masuk akal.</p>
      <p>Sebuah bola dilempar ke atas; tingginya diukur setiap detik (data hipotetis):</p>
      ${rows(["<i>t</i> (s)", ...M.T13.map(String)], [["<i>h</i> (m)", ...M.H13.map(h => g(h))], ['change', ...M.D1_13.map(d => g(d))], ["perubahan dari perubahan", ...M.D2_13.map(d => g(d))]])}
      <p>Selisih pertama tidak konstan, jadi model linear salah: garis putus-putus melalui dua titik pertama memprediksi ${g(M.lin13(4))} m pada <i>t</i> = 4, padahal hasil ukurnya ${g(M.H13[4])} m. Selisih kedua konstan, ${g(M.D2_13[0])}, sehingga model kuadrat cocok persis:</p>
      <div class="eq">${tex(String.raw`h(t) = -5t^2 + 20t + 1`)}</div>
      <ul class="rules">
        <li><b>linear</b>: laju perubahan kurang lebih konstan;</li>
        <li><b>kuadrat</b>: laju yang berubah dengan laju kurang lebih konstan, atau data yang naik lalu turun secara simetris terhadap satu nilai ekstrem;</li>
        <li><b>kubik</b> atau lebih tinggi: lebih banyak titik balik, atau laju yang lajunya sendiri berubah;</li>
        <li><b>sepotong-sepotong</b>: pola berbeda pada rentang masukan yang berbeda;</li>
        <li><b>rasional</b>: besaran yang berbanding terbalik, atau yang mendatar menuju suatu nilai.</li>
      </ul>
      <p><b>Asumsi.</b> Model ini mengabaikan hambatan udara dan hanya berlaku selama bola berada di udara: dari saat dilempar sampai <i>h</i>(<i>t</i>) = 0, 0 ≤ <i>t</i> ≤ ${f(M.LAND13)}. Di luar daerah asal itu, keluarannya (tinggi negatif) tidak bermakna.</p>`,
    cam: cam('select', 14.5, { az: 6 }), lit: 'selModel', look: {}, scene: 'select',
    fig: "Garis yang gagal, parabola yang cocok",
  },
  {
    kicker: '1.14', title: "Penyusunan dan penerapan model fungsi", sub: "dari suatu situasi ke fungsi, dan kembali",
    body: `
      <p class="lede">Membangun model berarti menamai masukan, menulis keluaran dalam bentuk masukan itu dari geometri atau aturan situasinya, dan mencari daerah asal yang diizinkan situasi itu. Setelah itu model dapat menjawab pertanyaan.</p>
      <p>Potong persegi <i>x</i> × <i>x</i> dari setiap sudut selembar kertas ${M.L14} × ${M.W14} inci, lalu lipat sisi-sisinya ke atas. Kotaknya sedalam <i>x</i>, sepanjang ${M.L14} − 2<i>x</i>, dan selebar ${M.W14} − 2<i>x</i>:</p>
      <div class="eq">${tex(String.raw`\begin{gathered} V(x) = x(${M.L14} - 2x)(${M.W14} - 2x) \\ ${M.DOM14[0]} < x < ${M.DOM14[1]} \end{gathered}`)}</div>
      <p>Daerah asalnya berasal dari situasi: potongan harus berukuran positif, dan sisi ${M.W14} inci habis pada <i>x</i> = ${M.DOM14[1]}. Perilaku lain fungsi kubik itu (volume negatif sesudahnya) berada di luar model.</p>
      <ul class="rules">
        <li><b>Kotak terbesar</b>: dari grafik (atau kalkulator), maksimum terjadi pada <i>x</i> ≈ ${f(M.XMAX14)} in, <i>V</i> ≈ ${f(M.VMAX14, 1)} in³.</li>
        <li><b>Kotak ${M.GOAL14} in³</b>: selesaikan <i>V</i>(<i>x</i>) = ${M.GOAL14}. Satu penyelesaian tepat, <i>x</i> = ${g(M.SOL14[0])}: ${g(M.SOL14[0])} · ${M.L14 - 2 * M.SOL14[0]} · ${M.W14 - 2 * M.SOL14[0]} = ${M.GOAL14}. Yang lain <i>x</i> ≈ ${f(M.SOL14[1])}.</li>
      </ul>
      <p>Model lain dibangun dengan cara yang sama. Polinomial berderajat <i>n</i> dapat dicocokkan melalui <i>n</i> + 1 titik dengan masukan berbeda; model rasional cocok untuk rasio, seperti biaya rata-rata ${tex.inline(String.raw`C(n) = \dfrac{500 + 3n}{n}`)} dolar per barang, yang asimtot mendatarnya, 3, adalah biaya per barang ketika $500 biaya tetap sudah tersebar tipis. Selalu laporkan jawaban dalam satuan situasinya, dan periksa terhadap batas-batasnya.</p>`,
    cam: cam('model', 18.5, { az: -6, dx: 0.5 }), lit: 'mdBox', look: {}, scene: 'model',
    fig: "Kotak terbuka dan volumenya",
  },
];

const r = (x, n = 3) => g(x, n);
const sw = s => s.c;
export const PLATES = {
  // opener
  cubic0: { text: "Polinomial berderajat 3: tiga faktor linear, jadi tiga pembuat nol. Grafik naik ke maksimum lokal, turun ke minimum lokal, lalu naik terus.", facts: () => [['p(0)', r(M.p0(0))], ['degree', '3']] },
  zeros0: { text: "Setiap faktor x − a membuat pembuat nol di x = a. Grafik memotong sumbu-x di masing-masing titik, karena masing-masing bermultiplisitas 1.", facts: () => M.ZEROS0.map(z => [`p(${g(z)})`, '0']) },
  sec0: { text: "Garis yang melalui kurva di kedua ujung interval. Gradiennya, perubahan keluaran dibagi perubahan masukan, adalah laju perubahan rata-rata di sana.", facts: s => { const a = M.sec0(sw(s)), b = a + M.W0; return [['interval', `[${r(a, 2)}, ${r(b, 2)}]`], ['slope', r(M.aroc(M.p0, a, b), 2)]]; } },
  // 1.1
  tdUp: { text: "Tempat f naik: masukan yang lebih besar selalu memberi keluaran yang lebih besar.", facts: () => [['increasing', `x < ${M.TURN1[0]}, x > ${M.TURN1[1]}`]] },
  tdDown: { text: "Tempat f turun: dari (−1, 2) turun ke (1, −2), masukan yang lebih besar memberi keluaran yang lebih kecil.", facts: () => [['decreasing', `${M.TURN1[0]} < x < ${M.TURN1[1]}`]] },
  tdPt: { text: "Satu masukan dan keluarannya. Saat masukan bergerak ke kanan, perhatikan apakah keluaran naik atau turun.", facts: s => { const x = M.pt1(sw(s)); return [['x', r(x, 2)], ['f(x)', r(M.f1(x), 2)]]; } },
  // 1.2
  rtCurve: { text: "f(x) = x²/2. Laju perubahannya di x mana pun adalah x itu sendiri, sehingga makin curam ke arah kanan.", facts: () => [[`f(${M.A2})`, r(M.f2(M.A2))]] },
  rtPoint: { text: "Titik tempat laju perubahan dicari. Satu titik saja tidak menunjukkan perubahan; titik-titik di dekatnya menunjukkan.", facts: () => [['point', `(${M.A2}, ${r(M.f2(M.A2))})`]] },
  rtSec: { text: "Sekan pada [2 − h, 2] dan [2, 2 + h]. Gradien kiri sedikit di bawah laju di 2, gradien kanan sedikit di atasnya; keduanya mendekat saat h mengecil.", facts: s => { const h = M.h2(sw(s)); return [['h', r(h)], ["gradien kiri", r(M.aroc(M.f2, M.A2 - h, M.A2))], ["gradien kanan", r(M.aroc(M.f2, M.A2, M.A2 + h))]]; } },
  rtTan: { text: "Garis singgung di (2, 2), y = 2x − 2. Gradiennya adalah laju perubahan di x = 2.", facts: () => [['slope', `${M.RATE2}`]] },
  // 1.3
  lqLine: { text: "y = 2x + 1. Grafiknya garis lurus: laju perubahan yang sama, 2, di mana-mana.", facts: () => [['slope', `${M.D1L[0]}`]] },
  lqQuad: { text: "y = x² − 4x + 5 = (x − 2)² + 1. Titik puncaknya (2, 1) adalah tempat perubahan beralih dari negatif ke positif.", facts: () => [['vertex', '(2, 1)']] },
  lqLSteps: { text: "Setiap bagian abu-abu bernilai 1; setiap kenaikan merah adalah perubahan keluaran. Pada garis lurus semuanya sama.", facts: () => [['changes', M.D1L.join(', ')]] },
  lqQSteps: { text: "Pada parabola, kenaikan bertambah dengan jumlah yang sama pada setiap langkah: selisih kedua konstan.", facts: () => [['changes', M.D1Q.map(d => g(d)).join(', ')], ["perubahan dari perubahan", `${M.D2Q[0]}`]] },
  // 1.4
  p4Curve: { text: "x⁴/4 − 2x² + 1, fungsi genap berderajat 4. Kedua ujungnya naik, sehingga ia punya minimum global tetapi tidak punya maksimum global.", facts: () => [['degree', '4'], ["koefisien utama", '1/4']] },
  p4Ext: { text: "Titik-titik balik. Di masing-masing titik, laju perubahan berganti tanda: dari positif ke negatif di maksimum, dari negatif ke positif di minimum.", facts: () => [["maks lokal", `(${M.MAX4}, ${g(M.VMAX4)})`], ["min global", `(±2, ${g(M.VMIN4)})`]] },
  p4Inf: { text: "Titik belok. Laju perubahan berhenti berkurang dan mulai bertambah (atau sebaliknya), sehingga grafik berubah dari cekung ke bawah menjadi cekung ke atas.", facts: () => [['x', `±${r(M.INF4)}`], ['y', r(M.p4(M.INF4))]] },
  p4Tan: { text: "Gradien di titik yang bergerak: positif di tempat p naik, negatif di tempat p turun, 0 di setiap titik balik.", facts: s => { const x = M.x4(sw(s)); return [['x', r(x, 2)], ["laju perubahan", r(M.r4(x), 2)]]; } },
  // 1.5
  cxCurve: { text: "Polinomial berderajat 5 dengan faktor terakhir x² + q. Pada q = 1 ia adalah contoh halaman ini; grafiknya menyentuh sumbu di −2 dan memotong di 1.", facts: s => [['q', r(M.q5(sw(s)), 2)], ['degree', `${M.DEG5}`]] },
  cxReal: { text: "Pembuat nol yang tidak pernah bergerak: −2, dari faktor kuadrat (menyentuh), dan 1 (memotong). Keduanya juga terletak pada sumbu real bidang kompleks.", facts: () => M.REAL5.map(([z, k]) => [`x = ${g(z)}`, `multiplicity ${k}`]) },
  cxPair: { text: "Pembuat nol x² + q. Untuk q < 0 keduanya real dan grafik memotong sumbu di sana; untuk q > 0 keduanya sepasang sekawan, ±i√q, dan grafik tidak pernah mencapainya.", facts: s => { const q = M.q5(sw(s)), { real, v } = M.pair5(q); return [['q', r(q, 2)], ['zeros', real ? `±${r(v, 2)}` : `±${r(v, 2)}i`]]; } },
  // 1.6
  endLead: { text: "Suku utama −x³. Memperkecil dengan faktor s mengubah −x³ menjadi −(sx)³/s³ = −x³: tampak sama pada setiap skala.", facts: () => [["x → ∞", '−∞'], ["x → −∞", '∞']] },
  endP: { text: "Polinomial pada pembesaran saat ini. Suku-suku yang lebih rendah tumbuh lebih lambat daripada x³, sehingga bila diperkecil cukup jauh, mereka lenyap ke dalam suku utama.", facts: s => { const z = M.zoom6(sw(s)); return [['window', `|x| ≤ ${r(X6 * z, 1)}`], ["p(x)/(−x³) di tepi", r(M.p6(X6 * z) / M.lead6(X6 * z), 3)]]; } },
  // 1.7
  erLow: { text: "3x/(x² + 1): penyebut tumbuh melampaui pembilang, sehingga keluaran mengecil menuju 0 di kedua ujung.", facts: s => { const x = M.far7(sw(s)); return [['x', `±${r(x, 2)}`], ['r(x)', r(M.r7a(x))]]; } },
  erEq: { text: "(2x² − 1)/(x² + 2): pembilang dan penyebut tumbuh dengan laju yang sama, sehingga keluaran mendekati rasio koefisien utama, 2.", facts: s => { const x = M.far7(sw(s)); return [['x', `±${r(x, 2)}`], ['r(x)', r(M.r7b(x))]]; } },
  erSlant: { text: "(x² + x + 1)/(x − 1): pembilang berderajat satu lebih tinggi, sehingga grafik mengikuti garis y = x + 2. Grafik ini juga punya asimtot tegak di x = 1.", facts: s => { const x = M.far7(sw(s)); return [['r(x) − (x + 2)', r(M.r7c(x) - M.slant11(x))]]; } },
  // 1.8
  r8Sign: { text: "Merah di tempat grafik berada di atas sumbu-x, biru di tempat grafik berada di bawahnya. Warna hanya berubah di pembuat nol atau asimtot.", facts: () => [["r(x) ≥ 0", "x ≤ −2, −1 < x ≤ 1, x > 3"]] },
  r8Curve: { text: "Fungsi rasional. Bila difaktorkan, pembuat nol dan asimtotnya dapat dibaca langsung.", facts: () => [['zeros', M.ZEROS8.map(z => g(z)).join(', ')], ["tidak di daerah asal", M.VA8.map(z => g(z)).join(', ')]] },
  r8VA: { text: "x = −1 dan x = 3 membuat penyebut 0 dan bukan pembilang: asimtot tegak. Derajat yang sama memberi asimtot mendatar y = 1.", facts: () => [['vertical', "x = −1, x = 3"], ['horizontal', `y = ${M.HA8}`]] },
  r8Zeros: { text: "Pembuat nol, tempat pembilang 0 dan penyebut tidak. Masing-masing bermultiplisitas 1, sehingga grafik memotong sumbu di sana.", facts: () => M.ZEROS8.map(z => [`r(${g(z)})`, '0']) },
  r8Probe: { text: "Sebuah masukan uji yang bergerak. Keluarannya bertanda sama dengan seluruh interval tempatnya berada.", facts: s => { const x = M.x8(sw(s)), y = M.r8(x); return [['x', r(x, 2)], ['r(x)', Number.isFinite(y) ? r(y, 2) : 'undefined']]; } },
  // 1.9
  vaCurve: { text: "4/((x + 1)(x − 2)²): tidak pernah 0, karena pembilangnya 4; menuju 0 di kedua ujung.", facts: () => [['r(0)', r(M.r9(0))], ['r(3)', r(M.r9(3))]] },
  vaOdd: { text: "x + 1 berganti tanda di −1, sehingga keluaran terjun ke −∞ di kiri dan naik ke ∞ di kanan.", facts: s => { const h = M.h9(sw(s)); return [['r(−1 − h)', r(M.r9(-1 - h), 1)], ['r(−1 + h)', r(M.r9(-1 + h), 1)]]; } },
  vaEven: { text: "(x − 2)² positif di kedua sisi 2, sehingga keluaran naik ke ∞ di kedua sisi.", facts: s => { const h = M.h9(sw(s)); return [['r(2 − h)', r(M.r9(2 - h), 1)], ['r(2 + h)', r(M.r9(2 + h), 1)]]; } },
  // 1.10
  hlCurve: { text: "Grafik yang sama dengan (x + 3)/(x + 1), dengan satu titik dikeluarkan di x = 2.", facts: () => [['simplified', "(x + 3)/(x + 1)"]] },
  hlHole: { text: "x − 2 adalah faktor pembilang dan penyebut, masing-masing sekali, sehingga saling meniadakan. Titik (2, 5/3) hilang: r(2) tidak terdefinisi, tetapi limitnya di sana adalah 5/3.", facts: () => [['r(2)', 'undefined'], ['limit', r(M.HOLE10[1])]] },
  hlVA: { text: "x + 1 tidak saling meniadakan: asimtot tegak di x = −1. Derajat yang sama: asimtot mendatar di y = 1.", facts: () => [['vertical', `x = ${M.VA10}`], ['horizontal', `y = ${M.HA10}`]] },
  hlZero: { text: "Satu-satunya pembuat nol, −3, dari faktor x + 3 yang tersisa di atas.", facts: () => [[`r(${M.ZERO10})`, '0']] },
  hlPts: { text: "Titik-titik mendekati x = 2 dari tiap sisi. Kedua tinggi menuju 5/3, tinggi lubang.", facts: s => { const h = M.h10(sw(s)); return [['left', r(M.r10(2 - h))], ['right', r(M.r10(2 + h))]]; } },
  // 1.11
  eqCurve: { text: "Fungsi rasional, dan bentuk pembagiannya: x + 2 ditambah pecahan sisa yang memudar di ujung-ujungnya.", facts: () => [['quotient', "x + 2"], ['remainder', `${M.REM11}`]] },
  eqSlant: { text: "Hasil bagi y = x + 2. Jauh dari x = 1, grafik berjalan di sampingnya: asimtot miring.", facts: () => [['slope', `${M.Q11[0]}`], ['intercept', `${M.Q11[1]}`]] },
  eqGap: { text: "Celah antara kurva dan garis pada x yang bergerak: tepat suku sisa 3/(x − 1), mengecil saat x membesar.", facts: s => { const x = M.x11(sw(s)); return [['x', r(x, 2)], ["3/(x − 1)", r(M.REM11 / (x - M.D11))]]; } },
  pascal: { text: "Setiap bilangan adalah jumlah dua bilangan di atasnya. Baris ke-n memberi koefisien (a + b)ⁿ; baris ke-3, berwarna merah, memberi (x + 2)³.", facts: () => [["baris ke-3", M.PASCAL[3].join(' ')], ["baris ke-4", M.PASCAL[4].join(' ')]] },
  // 1.12
  tfParent: { text: "Fungsi induk x³ − 3x, dibatasi pada [−2, 2]. Pada daerah asal itu daerah hasilnya [−2, 2].", facts: () => [['domain', '[−2, 2]'], ['range', '[−2, 2]']] },
  tfLive: { text: "g(x) = a·f(b(x − h)) + k. Animasi mengubah h (ke kanan), k (ke atas), a (lebih tinggi), b (lebih sempit), lalu mengembalikannya.", facts: s => { const p = M.tf12(sw(s)); return [['h', r(p.h, 2)], ['k', r(p.k, 2)], ['a', r(p.a, 2)], ['b', r(p.b, 2)]]; } },
  tfSpans: { text: "Daerah asal g di sepanjang sumbu-x dan daerah hasilnya di sepanjang sumbu-y. h dan b menggeser daerah asal; k dan a menggeser daerah hasil.", facts: s => { const p = M.tf12(sw(s)), d = M.dom12(p), q = M.range12(p); return [['domain', `[${r(d[0], 2)}, ${r(d[1], 2)}]`], ['range', `[${r(q[0], 2)}, ${r(q[1], 2)}]`]]; } },
  // 1.13
  selLine: { text: "h = 15t + 1, melalui dua titik data pertama. Model ini mengandaikan laju perubahan konstan, padahal data tidak demikian.", facts: () => [["memprediksi h(4)", `${g(M.lin13(4))} m`], ['measured', `${g(M.H13[4])} m`]] },
  selModel: { text: "h = −5t² + 20t + 1 melalui setiap titik data: selisih kedua konstan, −10.", facts: () => [['peak', `(2, ${g(M.m13(2))})`], ['lands', `t ≈ ${r(M.LAND13, 2)} s`]] },
  selData: { text: "Tinggi yang diukur sekali setiap detik (hipotetis). Simetris terhadap t = 2, dengan satu maksimum: ciri fungsi kuadrat.", facts: () => M.T13.map((t, i) => [`t = ${t}`, `${g(M.H13[i])} m`]) },
  selDomain: { text: "Masukan tempat model bermakna: dari lemparan, t = 0, sampai pendaratan, saat h = 0.", facts: () => [['domain', `0 ≤ t ≤ ${r(M.LAND13, 2)}`]] },
  selBall: { text: "Tinggi bola menurut model pada waktu yang bergerak.", facts: s => { const t = M.t13(sw(s)); return [['t', `${r(t, 2)} s`], ['h', `${r(M.m13(t), 2)} m`]]; } },
  // 1.14
  mdCurve: { text: "V(x) = x(12 − 2x)(8 − 2x), fungsi kubik, dibatasi pada daerah asal yang diizinkan kotak, 0 < x < 4.", facts: () => [['V(1)', `${g(M.V14(1))} in³`], ['V(2)', `${g(M.V14(2))} in³`]] },
  mdMax: { text: "Volume terbesar, dibaca dari grafik: tempat laju perubahan V beralih dari positif ke negatif.", facts: () => [['x', `≈ ${r(M.XMAX14, 2)} in`], ['V', `≈ ${r(M.VMAX14, 1)} in³`]] },
  mdGoal: { text: `Taraf V = ${M.GOAL14}. Taraf ini memotong grafik dua kali di dalam daerah asal: dua kotak berbeda memuat ${M.GOAL14} in³.`, facts: () => M.SOL14.map(x => ['x', `${r(x, 2)} in`]) },
  mdPt: { text: "Potongan saat ini dan volume kotak yang dibuatnya.", facts: s => { const x = M.x14(sw(s)); return [['x', `${r(x, 2)} in`], ['V(x)', `${r(M.V14(x), 1)} in³`]]; } },
  mdBox: { text: "Kotak untuk potongan saat ini: sedalam x, sepanjang 12 − 2x, selebar 8 − 2x. Garis abu-abu adalah lembar asli; sudut-sudutnya adalah bagian yang dipotong.", facts: s => { const x = M.x14(sw(s)); return [['depth', `${r(x, 2)} in`], ['base', `${r(M.L14 - 2 * x, 2)} × ${r(M.W14 - 2 * x, 2)} in`], ['volume', `${r(M.V14(x), 1)} in³`]]; } },
};
