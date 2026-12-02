// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js. The whole unit is AP Calculus BC only.
import * as M from './model.js';
import { SC } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 2) => (x < 0 ? '−' : '') + Math.abs(x).toFixed(n);
const T = s => tex(s), ti = s => tex.inline(s);
let HARM10 = 1; for (let s = 1; s <= 10; s += 1 / ++HARM10);   // the first n with Hₙ > 10

export const PAGES = [
  {
    kicker: "Bab 10", title: "Deret tak hingga", sub: "menjumlahkan tanpa henti, dan sampai",
    body: `
      <p class="lede">Deret tak hingga menjumlahkan takhingga banyak bilangan. Jumlahnya tetap bisa berhingga: ketika jumlah berjalannya menetap pada satu bilangan, bilangan itu adalah jumlahnya.</p>
      <p>Menara ini menumpuk lempengan ${M.GA}, 2, 4/3, 8/9, …, masing-masing dua pertiga setinggi lempengan di bawahnya. Tidak ada lempengan terakhir, namun tumpukan tidak pernah mencapai ${M.GSUM}, dan bisa sedekat mungkin ke ${M.GSUM}.</p>
      <p>Bab ini menanyakan kapan jumlah tak hingga ada (sekumpulan uji kekonvergenan), seberapa jauh jumlah parsial dari jumlah itu (batas galat), lalu membalik gagasannya: fungsi seperti e<sup><i>x</i></sup> dan sin <i>x</i> ditulis sebagai deret pangkat, polinomial yang tak pernah berakhir.</p>
      <p>Seluruh unit ini hanya untuk AP Calculus BC.</p>`,
    cam: { target: [-0.2, 2.45, 0], az: 24, el: 12, dist: 25 }, lit: 'tower', look: { full: 1 }, scene: 'tower',
    fig: "Menara suku-suku, di bawah jumlahnya",
  },
  {
    kicker: '10.1', title: "Deret konvergen dan divergen", sub: "jumlahnya adalah sebuah limit",
    body: `
      <p class="lede"><b>Jumlah parsial</b> ke-<i>n</i>, <i>S<sub>n</sub></i> = <i>a</i><sub>1</sub> + <i>a</i><sub>2</sub> + ⋯ + <i>a<sub>n</sub></i>, adalah jumlah biasa. Deret ${ti(String.raw`\sum a_n`)} <b>konvergen</b> ke <i>S</i> jika ${ti(String.raw`\lim_{n\to\infty} S_n = S`)}; jika jumlah parsialnya tidak memiliki limit berhingga, deret itu <b>divergen</b>.</p>
      <p>Ambil ${ti(String.raw`\sum_{n=1}^{\infty} \frac{1}{n(n+1)}`)}. Setiap suku terpecah menjadi ${ti(String.raw`\frac1n - \frac1{n+1}`)}, sehingga bagian tengah setiap jumlah parsial saling menghapus:</p>
      <div class="eq">${T(String.raw`\begin{aligned} S_n &= \left(1 - \tfrac12\right) + \left(\tfrac12 - \tfrac13\right) + \cdots \\ &\quad + \left(\tfrac1n - \tfrac1{n+1}\right) \\ &= 1 - \frac{1}{n+1} \end{aligned}`)}</div>
      <p>Jadi <i>S</i><sub>4</sub> = ${f(M.teleS(4))}, <i>S</i><sub>99</sub> = ${f(M.teleS(99))}, dan <i>S<sub>n</sub></i> → ${M.TELE_SUM}: deret konvergen ke ${M.TELE_SUM}.</p>
      <p>${ti(String.raw`\sum_{n=0}^{\infty} (-1)^n`)} memiliki jumlah parsial 1, 0, 1, 0, …, yang tidak pernah menetap: deret itu divergen. Begitu pula ${ti(String.raw`\sum n`)}, yang jumlah parsialnya membesar tanpa batas.</p>`,
    cam: { target: [SC.tele, 2.1, 0], az: -8, el: 6, dist: 25 }, lit: 'teleSums', look: {}, scene: 'tele',
    fig: "Jumlah parsial yang naik menuju 1",
  },
  {
    kicker: '10.2', title: "Deret geometri", sub: "rasio yang sama setiap kali",
    body: `
      <p class="lede"><b>Deret geometri</b> dikalikan dengan rasio yang sama <i>r</i> dari suku ke suku berikutnya: <i>a</i> + <i>ar</i> + <i>ar</i>² + ⋯. Deret ini konvergen tepat ketika |<i>r</i>| &lt; 1, dan kemudian</p>
      <div class="eq">${T(String.raw`\sum_{n=0}^{\infty} a r^n = \frac{a}{1-r}, \qquad |r| < 1`)}</div>
      <p>Alasannya: ${ti(String.raw`S_N = a\,\frac{1-r^N}{1-r}`)}, dan <i>r<sup>N</sup></i> → 0 hanya jika |<i>r</i>| &lt; 1. Ketika |<i>r</i>| ≥ 1, suku-sukunya tidak mengecil menuju 0, dan deretnya divergen.</p>
      <p>Menara itu ${ti(String.raw`\sum_{n=0}^{\infty} 3\left(\tfrac23\right)^n`)}: <i>a</i> = ${M.GA}, <i>r</i> = 2/3, sehingga jumlahnya ${ti(String.raw`\frac{3}{1 - 2/3} = ${M.GSUM}`)}.</p>
      <table class="data">
        <tr><th><i>N</i> lempeng</th><td>1</td><td>2</td><td>3</td><td>5</td><td>10</td></tr>
        <tr><th><i>S<sub>N</sub></i></th>${[1, 2, 3, 5, 10].map(N => `<td>${f(M.geoS(N))}</td>`).join('')}</tr>
      </table>
      <p><i>a</i> selalu suku <b>pertama</b>. ${ti(String.raw`\sum_{n=1}^{\infty} 3\left(\tfrac23\right)^n`)} dimulai dari 2, sehingga jumlahnya ${ti(String.raw`\frac{2}{1-2/3} = ${M.GSUM1}`)}.</p>`,
    cam: { target: [-0.4, 2.45, 0], az: -6, el: 5, dist: 24 }, lit: 'ceiling', look: {}, scene: 'tower',
    fig: "Σ 3(2/3)ⁿ = 9",
  },
  {
    kicker: '10.3', title: "Uji suku ke-n", sub: "suku-suku yang tidak mengecil",
    body: `
      <p class="lede">Jika suku-suku suatu deret tidak mendekati 0, deret itu divergen: jika ${ti(String.raw`\lim_{n\to\infty} a_n \ne 0`)} atau limitnya tidak ada, maka ${ti(String.raw`\sum a_n`)} divergen.</p>
      <p>Alasannya: jika jumlah parsial konvergen ke <i>S</i>, maka ${ti(String.raw`a_n = S_n - S_{n-1} \to S - S = 0`)}.</p>
      <p>Ambil ${ti(String.raw`\sum_{n=1}^{\infty} \frac{n}{2n+1}`)}. Suku-sukunya menuju ${ti(String.raw`\lim \frac{n}{2n+1} = \frac12 \ne 0`)}, jadi deret divergen. Pada gambar, setiap suku baru menambah hampir ½ (batang biru mendatar), dan jumlah parsialnya naik seperti tanjakan lurus: <i>S</i><sub>16</sub> = ${f(M.sum(M.nth, 16))}, tanpa batas atas.</p>
      <p>Uji ini hanya pernah membuktikan <b>divergensi</b>. Jika <i>a<sub>n</sub></i> → 0, uji ini tidak menyimpulkan apa-apa: 1/<i>n</i> → 0, namun ${ti(String.raw`\sum \frac1n`)} divergen (10.5), sedangkan 1/<i>n</i>² → 0 dan ${ti(String.raw`\sum \frac1{n^2}`)} konvergen. Gunakan uji ini lebih dulu sebagai pemeriksaan cepat, lalu pakai uji lain.</p>`,
    cam: { target: [SC.nth, 2.15, 0], az: -8, el: 6, dist: 25 }, lit: 'nthTerms', look: {}, scene: 'nth',
    fig: "Suku-suku yang mendatar di ½",
  },
  {
    kicker: '10.4', title: "Uji integral", sub: "sebuah deret dan sebuah luas",
    body: `
      <p class="lede">Jika <i>f</i> positif, kontinu, dan menurun untuk <i>x</i> ≥ 1, serta <i>a<sub>n</sub></i> = <i>f</i>(<i>n</i>), maka ${ti(String.raw`\sum_{n=1}^{\infty} a_n`)} dan ${ti(String.raw`\int_1^{\infty} f(x)\,dx`)} sama-sama konvergen atau sama-sama divergen.</p>
      <p>Gambarlah suku ke-<i>n</i> sebagai batang selebar 1 pada [<i>n</i> − 1, <i>n</i>]. Karena <i>f</i> menurun, batang 2, 3, 4, … muat di bawah kurva mulai dari 1, sehingga luas berhingga menampung semuanya; dan luas tak hingga terlalu besar untuk mereka.</p>
      <p>Ambil ${ti(String.raw`\sum_{n=1}^{\infty}\frac{1}{n^2+1}`)}. Pada [1, ∞), <i>f</i>(<i>x</i>) = 1/(<i>x</i>² + 1) positif, kontinu, dan menurun, dan</p>
      <div class="eq">${T(String.raw`\begin{aligned} \int_1^{\infty}\frac{dx}{x^2+1} &= \lim_{b\to\infty}\Big[\arctan x\Big]_1^b \\ &= \frac{\pi}{2} - \frac{\pi}{4} = \frac{\pi}{4} \end{aligned}`)}</div>
      <p>Integralnya berhingga, jadi deret konvergen. Integral itu <b>bukan</b> jumlah deret: batang-batang itu hanya mengapitnya di antara ${ti(String.raw`\frac{\pi}{4}`)} dan ${ti(String.raw`\frac12 + \frac{\pi}{4}`)}, yaitu ${f(M.IT_LO, 3)} &lt; <i>S</i> &lt; ${f(M.IT_HI, 3)}. (Sebenarnya <i>S</i> ≈ ${f(M.IT_SUM, 3)}.)</p>`,
    cam: { target: [SC.integral, 2.1, 0], az: -8, el: 6, dist: 24 }, lit: 'itBars', look: {}, scene: 'integral',
    fig: "Batang-batang di bawah y = 1/(x² + 1)",
  },
  {
    kicker: '10.5', title: "Deret harmonik dan deret-p", sub: "konvergen jika p > 1",
    body: `
      <p class="lede"><b>Deret-<i>p</i></b> ${ti(String.raw`\sum_{n=1}^{\infty} \frac{1}{n^p}`)} konvergen jika <i>p</i> &gt; 1 dan divergen jika <i>p</i> ≤ 1.</p>
      <p>Ini mengikuti uji integral: ${ti(String.raw`\int_1^{\infty} x^{-p}\,dx`)} berhingga tepat ketika <i>p</i> &gt; 1.</p>
      <p><b>Deret harmonik</b> adalah <i>p</i> = 1: ${ti(String.raw`\sum \frac1n = 1 + \frac12 + \frac13 + \cdots`)} divergen, meskipun suku-sukunya menuju 0. Jumlah parsialnya (merah) tumbuh seperti ln <i>n</i>, begitu lambat sehingga <i>H</i><sub>40</sub> = ${f(M.harmS(40))} dan untuk melewati 10 diperlukan ${HARM10.toLocaleString('en-US')} suku. Tetapi jumlahnya tidak pernah berhenti naik.</p>
      <p><i>p</i> = 2 konvergen (biru): <i>S</i><sub>40</sub> = ${f(M.baselS(40), 3)}, dan jumlahnya ${ti(String.raw`\frac{\pi^2}{6}`)} = ${f(M.ZETA2, 3)}.</p>
      <table class="data">
        <tr><th>deret</th><th><i>p</i></th><th></th></tr>
        <tr><td>${ti(String.raw`\sum 1/\sqrt n`)}</td><td>1/2</td><td>divergen</td></tr>
        <tr><td>${ti(String.raw`\sum 1/n^{1.01}`)}</td><td>1.01</td><td>konvergen</td></tr>
        <tr><td>${ti(String.raw`\sum 1/(n\sqrt n)`)}</td><td>3/2</td><td>konvergen</td></tr>
      </table>`,
    cam: { target: [SC.pser, 2.15, 0], az: -8, el: 6, dist: 25 }, lit: 'harm', look: {}, scene: 'pser',
    fig: "p = 1 dan p = 2, empat puluh suku",
  },
  {
    kicker: '10.6', title: "Uji perbandingan", sub: "terhadap deret yang sudah dikenal",
    body: `
      <p class="lede"><b>Uji perbandingan langsung.</b> Jika 0 ≤ <i>a<sub>n</sub></i> ≤ <i>b<sub>n</sub></i>: bila ${ti(String.raw`\sum b_n`)} konvergen, maka ${ti(String.raw`\sum a_n`)} juga konvergen; bila ${ti(String.raw`\sum a_n`)} divergen, maka ${ti(String.raw`\sum b_n`)} juga divergen.</p>
      <p>${ti(String.raw`\frac{1}{n^2+3} < \frac{1}{n^2}`)}, dan ${ti(String.raw`\sum \frac{1}{n^2}`)} konvergen (deret-<i>p</i>), sehingga ${ti(String.raw`\sum \frac{1}{n^2+3}`)} konvergen: setiap batang merah berada di dalam batang biru.</p>
      <p><b>Uji perbandingan limit.</b> Jika <i>a<sub>n</sub></i>, <i>b<sub>n</sub></i> &gt; 0 dan ${ti(String.raw`\lim \frac{a_n}{b_n} = L`)} dengan 0 &lt; <i>L</i> &lt; ∞, kedua deret sama-sama konvergen atau sama-sama divergen.</p>
      <p>${ti(String.raw`\frac{1}{2^n - 1}`)} <b>lebih besar</b> daripada ${ti(String.raw`\frac1{2^n}`)}, sehingga perbandingan langsung dengan ${ti(String.raw`\sum \frac{1}{2^n}`)} yang konvergen tidak membuktikan apa pun. Tetapi</p>
      <div class="eq">${T(String.raw`\lim_{n\to\infty} \frac{1/(2^n-1)}{1/2^n} = \lim_{n\to\infty} \frac{2^n}{2^n - 1} = 1`)}</div>
      <p>bernilai positif dan berhingga, sehingga ${ti(String.raw`\sum \frac{1}{2^n-1}`)} juga konvergen. Bandingkan dengan bagian dominan dari suku-sukunya: deret geometri atau deret-<i>p</i>.</p>`,
    cam: { target: [SC.cmp, 2.1, 0], az: -10, el: 7, dist: 24 }, lit: 'cmpA', look: {}, scene: 'cmp',
    fig: "1/(n² + 3) di dalam 1/n²",
  },
  {
    kicker: '10.7', title: "Uji deret berganti tanda", sub: "tanda yang bergantian",
    body: `
      <p class="lede">Deret berganti tanda ${ti(String.raw`\sum (-1)^{n+1} b_n`)} dengan <i>b<sub>n</sub></i> &gt; 0 konvergen jika <i>b<sub>n</sub></i> menurun dan ${ti(String.raw`\lim_{n\to\infty} b_n = 0`)}.</p>
      <p>Setiap langkah berlawanan arah dengan langkah sebelumnya dan lebih pendek, sehingga jumlah parsialnya bergerak zigzag dengan ayunan yang makin menyempit di sekitar satu bilangan, lalu mendekatinya.</p>
      <p>Ambil deret harmonik berganti tanda 1 − ½ + ⅓ − ¼ + ⋯. Di sini <i>b<sub>n</sub></i> = 1/<i>n</i> menurun menuju 0, sehingga deret ini konvergen. (Jumlahnya ln 2 ≈ ${f(M.LN2, 4)}, dari deret untuk ln(1 + <i>x</i>).)</p>
      <table class="data">
        <tr><th><i>n</i></th>${[1, 2, 3, 4, 5, 6].map(n => `<td>${n}</td>`).join('')}</tr>
        <tr><th><i>S<sub>n</sub></i></th>${[1, 2, 3, 4, 5, 6].map(n => `<td>${f(M.altS(n), 3)}</td>`).join('')}</tr>
      </table>
      <p>Periksa ketiga syaratnya: tanda berganti, ukuran menurun (cukup mulai dari suatu <i>n</i>), limit 0. Jika <i>b<sub>n</sub></i> tidak menuju 0, jangan pakai uji ini: uji suku ke-<i>n</i> menyatakan deret divergen.</p>`,
    cam: { target: [SC.alt, 2.1, 0], az: -8, el: 6, dist: 24 }, lit: 'altSums', look: {}, scene: 'alt',
    fig: "Berzigzag menuju ln 2",
  },
  {
    kicker: '10.8', title: "Uji rasio", sub: "setiap suku dibandingkan dengan suku sebelumnya",
    body: `
      <p class="lede">Misalkan ${ti(String.raw`L = \lim_{n\to\infty} \left|\frac{a_{n+1}}{a_n}\right|`)}. Jika <i>L</i> &lt; 1 deret konvergen (mutlak); jika <i>L</i> &gt; 1 atau <i>L</i> = ∞ deret divergen; jika <i>L</i> = 1 uji ini tidak dapat menyimpulkan.</p>
      <p>Ketika <i>L</i> &lt; 1, suku-sukunya pada akhirnya mengecil setidaknya secepat deret geometri dengan rasio di bawah 1.</p>
      <p>Ambil ${ti(String.raw`\sum_{n=1}^{\infty} \frac{n}{3^n}`)}:</p>
      <div class="eq">${T(String.raw`\left|\frac{a_{n+1}}{a_n}\right| = \frac{n+1}{3^{n+1}}\cdot\frac{3^n}{n} = \frac{n+1}{3n} \to \frac13`)}</div>
      <p><i>L</i> = ⅓ &lt; 1, sehingga deret konvergen (jumlahnya ${f(M.RAT_SUM)}). Titik merah adalah rasionya, ${f(M.ratQ(1), 3)}, ${f(M.ratQ(2), 3)}, ${f(M.ratQ(3), 3)}, …, yang mendekati ⅓, jauh di bawah garis abu-abu di 1.</p>
      <p>Uji rasio cocok untuk faktorial dan pangkat seperti <i>n</i>! dan 3<sup><i>n</i></sup>. Uji ini gagal pada deret-<i>p</i>: ${ti(String.raw`\sum\frac1n`)} dan ${ti(String.raw`\sum\frac1{n^2}`)} sama-sama menghasilkan <i>L</i> = 1, padahal yang satu divergen dan yang lain konvergen.</p>`,
    cam: { target: [SC.ratio, 2.1, 0], az: -8, el: 6, dist: 24 }, lit: 'ratQ', look: {}, scene: 'ratio',
    fig: "Rasio mendekati ⅓",
  },
  {
    kicker: '10.9', title: "Kekonvergenan mutlak atau bersyarat", sub: "dengan tanda, dan tanpa tanda",
    body: `
      <p class="lede">${ti(String.raw`\sum a_n`)} <b>konvergen mutlak</b> jika ${ti(String.raw`\sum |a_n|`)} konvergen. Konvergen mutlak berarti konvergen. Deret yang konvergen sementara ${ti(String.raw`\sum |a_n|`)} divergen <b>konvergen bersyarat</b>.</p>
      <p>Deret harmonik berganti tanda konvergen (uji deret berganti tanda), tetapi ukuran suku-sukunya membentuk deret harmonik yang divergen: deret ini konvergen bersyarat.</p>
      <table class="data">
        <tr><th>setelah 30 suku</th><th></th></tr>
        <tr><td>${ti(String.raw`\sum (-1)^{n+1}/n`)} (biru)</td><td>${f(M.altS(30), 3)} → ln 2</td></tr>
        <tr><td>${ti(String.raw`\sum 1/n`)} (merah)</td><td>${f(M.harmS(30), 3)} → ∞</td></tr>
      </table>
      <p>${ti(String.raw`\sum (-1)^{n+1}/n^2`)} konvergen mutlak, karena ${ti(String.raw`\sum 1/n^2`)} konvergen.</p>
      <p>Jadi ujilah ${ti(String.raw`\sum |a_n|`)} lebih dulu. Jika konvergen: mutlak. Jika tidak, ujilah deret bertandanya; jika konvergen: bersyarat.</p>`,
    cam: { target: [SC.abs, 2.1, 0], az: -8, el: 6, dist: 24 }, lit: 'condSums', look: {}, scene: 'abs',
    fig: "Dengan tanda dan tanpa tanda",
  },
  {
    kicker: '10.10', title: "Batas galat deret berganti tanda", sub: "selisihnya tidak lebih dari suku berikutnya",
    body: `
      <p class="lede">Jika deret berganti tanda memenuhi syarat uji deret berganti tanda, berhenti setelah <i>n</i> suku menghasilkan galat paling besar sama dengan suku pertama yang dibuang:</p>
      <div class="eq">${T(String.raw`|S - S_n| \le b_{n+1}`)}</div>
      <p>Jumlah deret selalu berada di antara dua jumlah parsial berurutan <i>S<sub>n</sub></i> dan <i>S</i><sub><i>n</i>+1</sub> (pita biru), dan jarak keduanya tepat <i>b</i><sub><i>n</i>+1</sub>.</p>
      <p>Untuk 1 − ½ + ⅓ − ¼ + ⋯:</p>
      <div class="eq">${T(String.raw`\begin{aligned} S_4 &= 1 - \tfrac12 + \tfrac13 - \tfrac14 = \tfrac{7}{12} \\ |S - S_4| &\le b_5 = \tfrac15 \end{aligned}`)}</div>
      <p><i>S</i><sub>4</sub> ≈ ${f(M.ERR_S, 4)}, dan galat sebenarnya ln 2 − 7/12 = ${f(M.ERR_TRUE, 4)}, tidak lebih dari ${f(M.ERR_BOUND, 1)}. Suku berikutnya, +⅕, positif, sehingga <i>S</i><sub>4</sub> adalah taksiran yang terlalu kecil.</p>
      <p>Agar galatnya tidak lebih dari ${M.ERR_TOL} diperlukan ${ti(String.raw`\frac{1}{n+1} \le ${M.ERR_TOL}`)}, sehingga <i>n</i> = ${M.ERR_NEED} suku.</p>`,
    cam: { target: [SC.alt, 2.2, 0], az: -6, el: 5, dist: 24 }, lit: 'altBand', look: { err: 1 }, scene: 'alt',
    fig: "S terletak di antara S₄ dan S₅",
  },
  {
    kicker: '10.11', title: "Polinomial Taylor", sub: "turunan yang sama di suatu titik",
    body: `
      <p class="lede">Polinomial Taylor berderajat <i>n</i> untuk <i>f</i> di sekitar <i>x</i> = <i>a</i> memiliki nilai yang sama dengan <i>f</i> dan <i>n</i> turunan pertamanya di <i>a</i>:</p>
      <div class="eq">${T(String.raw`P_n(x) = \sum_{k=0}^{n} \frac{f^{(k)}(a)}{k!}(x-a)^k`)}</div>
      <p>yaitu, ${ti(String.raw`f(a) + f'(a)(x-a) + \frac{f''(a)}{2!}(x-a)^2 + \cdots`)}: koefisien (<i>x</i> − <i>a</i>)<sup><i>k</i></sup> adalah turunan ke-<i>k</i> dibagi <i>k</i>!. Di sekitar <i>a</i> = 0 polinomial ini juga disebut polinomial Maclaurin.</p>
      <p>Ambil <i>f</i>(<i>x</i>) = e<sup><i>x</i></sup> di sekitar 0. Setiap turunannya adalah e<sup><i>x</i></sup>, sehingga setiap <i>f</i><sup>(<i>k</i>)</sup>(0) = 1:</p>
      <div class="eq">${T(String.raw`P_3(x) = 1 + x + \frac{x^2}{2} + \frac{x^3}{6}`)}</div>
      <p>Pada <i>x</i> = 1: <i>P</i><sub>3</sub>(1) = 8/3 ≈ ${f(M.TP, 4)}, dibandingkan e ≈ ${f(M.TE, 4)}. Pada gambar, setiap derajat baru (merah) mendekati e<sup><i>x</i></sup> pada rentang yang lebih lebar di sekitar 0, dan paling buruk di tempat yang jauh darinya.</p>`,
    cam: { target: [SC.taylor, 2.5, 0], az: -8, el: 6, dist: 25 }, lit: 'taylorP', look: {}, scene: 'taylor',
    fig: "Polinomial Taylor dari eˣ",
  },
  {
    kicker: '10.12', title: "Batas galat Lagrange", sub: "seberapa jauh Pₙ bisa meleset",
    body: `
      <p class="lede">Jika |<i>f</i><sup>(<i>n</i>+1)</sup>(<i>z</i>)| ≤ <i>M</i> untuk setiap <i>z</i> di antara <i>a</i> dan <i>x</i>, maka</p>
      <div class="eq">${T(String.raw`|f(x) - P_n(x)| \le \frac{M\,|x-a|^{n+1}}{(n+1)!}`)}</div>
      <p>Batasi galat <i>P</i><sub>3</sub>(1) = 8/3 untuk e. Turunan keempatnya e<sup><i>z</i></sup>, paling besar e &lt; ${M.LAG_M} pada [0, 1], jadi ambil <i>M</i> = ${M.LAG_M}:</p>
      <div class="eq">${T(String.raw`|e - P_3(1)| \le \frac{${M.LAG_M}\cdot 1^4}{4!} = ${f(M.LAG_B, 3)}`)}</div>
      <p>Galat sebenarnya, e − 8/3 = ${f(M.TE - M.TP, 4)}, berada di bawah batas. Gambar memperbesar keduanya pada [0, 1]: galat sebenarnya e<sup><i>x</i></sup> − <i>P</i><sub>3</sub>(<i>x</i>) (merah) selalu berada di bawah ${M.LAG_M}<i>x</i>⁴/4! (biru).</p>
      <p>Gunakan turunan ke-(<i>n</i> + 1) dan (<i>n</i> + 1)!, jangan turunan ke-<i>n</i>; <i>M</i> harus mencakup seluruh interval dari <i>a</i> sampai <i>x</i>.</p>`,
    cam: { target: [SC.lagrange, 2.1, 0], az: -8, el: 6, dist: 24 }, lit: 'lagErr', look: {}, scene: 'lagrange',
    fig: "Galat, di bawah batasnya",
  },
  {
    kicker: '10.13', title: "Jari-jari dan interval kekonvergenan", sub: "di mana deret pangkat konvergen",
    body: `
      <p class="lede">Deret pangkat ${ti(String.raw`\sum c_n (x-a)^n`)} konvergen untuk |<i>x</i> − <i>a</i>| &lt; <i>R</i>, yaitu <b>jari-jari kekonvergenan</b>, dan divergen untuk |<i>x</i> − <i>a</i>| &gt; <i>R</i>. Setiap titik ujung harus diperiksa tersendiri.</p>
      <p>Ambil ${ti(String.raw`\sum_{n=1}^{\infty} \frac{(x-2)^n}{n\cdot 3^n}`)}. Uji rasio:</p>
      <div class="eq">${T(String.raw`\left|\frac{a_{n+1}}{a_n}\right| = \frac{|x-2|}{3}\cdot\frac{n}{n+1} \to \frac{|x-2|}{3}`)}</div>
      <p>Nilai ini kurang dari 1 bila |<i>x</i> − 2| &lt; 3, sehingga <i>R</i> = ${M.IR}: deret konvergen pada (${M.IA}, ${M.IB}). Sekarang titik-titik ujungnya:</p>
      <table class="data">
        <tr><td><i>x</i> = ${M.IB}</td><td>${ti(String.raw`\sum \frac{1}{n}`)}, harmonik</td><td>divergen</td></tr>
        <tr><td><i>x</i> = ${M.IA}</td><td>${ti(String.raw`\sum \frac{(-1)^n}{n}`)}, berganti tanda</td><td>konvergen</td></tr>
      </table>
      <p>Interval kekonvergenannya adalah [${M.IA}, ${M.IB}). Di dalamnya jumlah parsial mendekati jumlah deret; di luarnya, jumlah parsial menjauh tanpa batas.</p>`,
    cam: { target: [SC.interval, 0.55, 0], az: -8, el: 6, dist: 22 }, lit: 'intInterval', look: {}, scene: 'interval',
    fig: "Konvergen pada [−1, 5)",
  },
  {
    kicker: '10.14', title: "Deret Taylor dan Maclaurin", sub: "polinomial yang tak pernah berakhir",
    body: `
      <p class="lede"><b>Deret Taylor</b> dari <i>f</i> di sekitar <i>a</i> mempertahankan setiap suku: ${ti(String.raw`\sum \frac{f^{(n)}(a)}{n!}(x-a)^n`)}. Di sekitar 0 deret ini disebut <b>deret Maclaurin</b>.</p>
      <p>Untuk sin <i>x</i>, turunan di 0 berulang 0, 1, 0, −1, sehingga hanya pangkat ganjil yang tersisa:</p>
      <div class="eq">${T(String.raw`\begin{aligned} \sin x &= x - \frac{x^3}{3!} + \frac{x^5}{5!} - \cdots \\ &= \sum_{n=0}^{\infty} \frac{(-1)^n x^{2n+1}}{(2n+1)!} \end{aligned}`)}</div>
      <p>Deret ini konvergen untuk setiap <i>x</i>. Dua suku memberikan sin ${M.SIN_X} ≈ ${f(M.SIN_P2, 6)}, dibandingkan ${f(Math.sin(M.SIN_X), 6)}.</p>
      <table class="data">
        <tr><td>e<sup><i>x</i></sup></td><td>${ti(String.raw`1 + x + \frac{x^2}{2!} + \frac{x^3}{3!} + \cdots`)}</td><td>semua <i>x</i></td></tr>
        <tr><td>cos <i>x</i></td><td>${ti(String.raw`1 - \frac{x^2}{2!} + \frac{x^4}{4!} - \cdots`)}</td><td>semua <i>x</i></td></tr>
        <tr><td>${ti(String.raw`\frac{1}{1-x}`)}</td><td>${ti(String.raw`1 + x + x^2 + x^3 + \cdots`)}</td><td>|<i>x</i>| &lt; 1</td></tr>
      </table>`,
    cam: { target: [SC.maclaurin, 0.1, 0], az: -6, el: 5, dist: 25 }, lit: 'sinP', look: {}, scene: 'maclaurin',
    fig: "Deret Maclaurin dari sin x",
  },
  {
    kicker: '10.15', title: "Menyatakan fungsi sebagai deret pangkat", sub: "deret baru dari deret lama",
    body: `
      <p class="lede">Deret yang sudah dikenal dapat menghasilkan deret baru: substitusi, kalikan dengan pangkat <i>x</i>, atau turunkan atau integralkan suku demi suku. Jari-jarinya tetap; titik ujungnya bisa berubah.</p>
      <p>Dengan <i>u</i> = −<i>x</i>² pada ${ti(String.raw`\frac{1}{1-u} = \sum u^n`)}:</p>
      <div class="eq">${T(String.raw`\frac{1}{1+x^2} = \sum_{n=0}^{\infty} (-1)^n x^{2n}, \quad |x| < 1`)}</div>
      <p>Integralkan dari 0 (arctan 0 = 0, sehingga konstantanya 0):</p>
      <div class="eq">${T(String.raw`\arctan x = \sum_{n=0}^{\infty} \frac{(-1)^n x^{2n+1}}{2n+1}`)}</div>
      <p>Pada <i>x</i> = ½, tiga suku memberikan ½ − 1/24 + 1/160 = ${f(M.AT_P3, 4)} (arctan ½ = ${f(M.AT_TRUE, 4)}). Menurunkan ${ti(String.raw`\frac1{1-x}`)} menghasilkan ${ti(String.raw`\frac{1}{(1-x)^2} = \sum_{n=1}^{\infty} n x^{n-1}`)}.</p>`,
    cam: { target: [SC.atan, 0.2, 0], az: -8, el: 6, dist: 18 }, lit: 'atanP', look: {}, scene: 'atan',
    fig: "arctan x dari deret geometri",
  },
];

// ---------- breakdowns: what each thing is, and its live numbers ----------
const n = (s, k) => k === 'tower' && s.full ? M.STEP.tower.max : M.count(s, k).n;
export const PLATES = {
  tower: { text: `Setiap lempengan adalah satu suku dari Σ 3(2/3)ⁿ, tingginya dua pertiga dari lempengan di bawahnya. Tinggi tumpukan setelah N lempengan adalah jumlah parsial S_N.`,
    facts: s => { const N = n(s, 'tower'); return [['slabs', `${N}`], ["lempeng terbaru", f(M.geo(N - 1), 3)], ["tinggi S_N", f(M.geoS(N), 3)], ["sisa yang belum terisi", f(M.GSUM - M.geoS(N), 3)]]; } },
  ceiling: { text: `Limit jumlah parsial: a/(1 − r) = 3/(1 − 2/3) = 9. Setiap lempengan menutup sepertiga dari selisih yang tersisa, sehingga selisih itu mengecil 2/3 kali setiap langkah dan tidak pernah tertutup.`,
    facts: s => [['a', `${M.GA}`], ['r', '2/3'], ['sum', `${M.GSUM}`], ["selisih saat ini", f(M.GSUM - M.geoS(n(s, 'tower')), 3)]] },
  towerSums: { text: `Jumlah parsial yang sama digambar sebagai grafik: S_n terhadap n. Nilainya naik, setiap langkah dua pertiga dari langkah sebelumnya, lalu mendatar di 9.`,
    facts: s => { const N = n(s, 'tower'); return [['n', `${N}`], ['S_n', f(M.geoS(N), 4)]]; } },
  teleTerms: { text: `Suku-suku 1/(n(n + 1)) = 1/n − 1/(n + 1): 1/2, 1/6, 1/12, … Suku-suku ini mengecil menuju 0 cukup cepat sehingga jumlahnya berhingga.`,
    facts: s => { const N = n(s, 'tele'); return [['n', `${N}`], ['a_n', f(M.tele(N), 4)]]; } },
  teleSums: { text: `S_n = 1 − 1/(n + 1): bagian tengah setiap jumlah parsial saling menghapus. Saat n → ∞ nilainya mendekati 1, sehingga deret konvergen ke 1.`,
    facts: s => { const N = n(s, 'tele'); return [['n', `${N}`], ['S_n', f(M.teleS(N), 4)], ["1 − S_n", f(1 - M.teleS(N), 4)]]; } },
  nthTerms: { text: `n/(2n + 1) → 1/2, bukan 0. Deret yang suku-sukunya tidak menuju 0 tidak mungkin konvergen: uji suku ke-n.`,
    facts: s => { const N = n(s, 'nth'); return [['n', `${N}`], ['a_n', f(M.nth(N), 4)], ['limit', '1/2 ≠ 0']]; } },
  nthSums: { text: `Setiap jumlah parsial hampir 1/2 lebih besar daripada sebelumnya, sehingga naik tanpa batas. Deret ini divergen.`,
    facts: s => { const N = n(s, 'nth'); return [['n', `${N}`], ['S_n', f(M.sum(M.nth, N), 3)]]; } },
  itCurve: { text: `Luas di bawah y = 1/(x² + 1) dari 1 sampai b adalah arctan b − π/4, yang menuju π/2 − π/4 = π/4 saat b → ∞. Luasnya berhingga: deret konvergen.`,
    facts: s => { const { n: N, f: fr } = M.count(s, 'integral'), b = Math.min(1 + (N - 1 + fr) * 9 / M.STEP.integral.max, 10); return [['b', f(b)], ["luas 1 sampai b", f(M.itArea(b), 4)], ["luas 1 sampai ∞", `π/4 = ${f(M.IT_INT, 4)}`]]; } },
  itBars: { text: `Batang n berdiri pada [n − 1, n] dengan tinggi 1/(n² + 1). Batang pertama yang abu-abu bernilai 1/2; batang biru 2, 3, 4, … semuanya muat di bawah kurva mulai dari 1, sehingga jumlahnya kurang dari 1/2 + π/4.`,
    facts: s => { const N = Math.min(n(s, 'integral') + 1, 10); return [["batang 1 sampai " + N, f(M.sum(M.itf, N), 4)], ["jumlah sampai ∞", f(M.IT_SUM, 4)], ['bound', `< ${f(M.IT_HI, 4)}`]]; } },
  harm: { text: `Deret harmonik 1 + 1/2 + 1/3 + ⋯ (p = 1). Jumlah parsialnya mengikuti ln n + 0.577 (kurva samar) dan terus bertambah tanpa batas, hanya saja lambat.`,
    facts: s => { const N = n(s, 'pser'); return [['n', `${N}`], ['H_n', f(M.harmS(N), 3)], ["ln n + 0.577", f(Math.log(N) + M.EULER, 3)]]; } },
  basel: { text: `1 + 1/4 + 1/9 + ⋯ (p = 2). Jumlah parsialnya mendatar di π²/6.`,
    facts: s => { const N = n(s, 'pser'); return [['n', `${N}`], ['S_n', f(M.baselS(N), 4)], ['π²/6', f(M.ZETA2, 4)]]; } },
  cmpB: { text: `bₙ = 1/n²: deret-p dengan p = 2, sehingga konvergen. Setiap deret positif yang tetap berada di bawahnya juga konvergen.`,
    facts: s => { const N = n(s, 'cmp'); return [['n', `${N}`], ['b_n', f(M.cmpB(N), 4)]]; } },
  cmpA: { text: `aₙ = 1/(n² + 3) selalu berada di bawah 1/n². Batang-batangnya berada di dalam batang biru, sehingga jumlahnya kurang dari π²/6: deret ini konvergen.`,
    facts: s => { const N = n(s, 'cmp'); return [['n', `${N}`], ['a_n', f(M.cmpA(N), 4)], ["a_n / b_n", f(M.cmpA(N) / M.cmpB(N), 3)]]; } },
  altSums: { text: `Setiap langkah adalah suku berikutnya: turun 1/2, naik 1/3, turun 1/4, … Setiap langkah lebih pendek daripada sebelumnya dan mengecil menuju 0, sehingga zigzag ini mendekati ln 2.`,
    facts: s => { const N = s.err ? M.ERR_N + 1 : n(s, 'alt'); return [['n', `${N}`], ['S_n', f(M.altS(N), 4)], ["ln 2", f(M.LN2, 4)]]; } },
  altBand: { text: `S₄ = 7/12 dan S₅ = 47/60 berjarak b₅ = 1/5, dan jumlah ln 2 berada di antara keduanya. Jadi galat pada S₄ paling besar 1/5.`,
    facts: () => [['S₄', f(M.ERR_S, 4)], ['S₅', f(M.altS(M.ERR_N + 1), 4)], ["batas b₅", f(M.ERR_BOUND, 4)], ["galat sebenarnya", f(M.ERR_TRUE, 4)]] },
  ratTerms: { text: `aₙ = n/3ⁿ: 1/3, 2/9, 3/27, … Pangkat 3 segera mengalahkan n di pembilang.`,
    facts: s => { const N = n(s, 'ratio'); return [['n', `${N}`], ['a_n', f(M.rat(N), 4)]]; } },
  ratQ: { text: `Setiap titik adalah rasio suatu suku terhadap suku sebelumnya, (n + 1)/(3n). Titik-titik itu menuju 1/3, di bawah garis 1, sehingga deret ini konvergen.`,
    facts: s => { const N = n(s, 'ratio'); return [['n', `${N}`], ['a_{n+1}/a_n', f(M.ratQ(N), 4)], ["limit L", '1/3 < 1']]; } },
  absSums: { text: `Jika tanda dibuang, deret harmonik berganti tanda menjadi deret harmonik, yang divergen. Jadi kekonvergenannya tidak mutlak.`,
    facts: s => { const N = n(s, 'abs'); return [['n', `${N}`], ["Σ |a_n|", f(M.harmS(N), 3)]]; } },
  condSums: { text: `Dengan tandanya, deret ini konvergen (ke ln 2) menurut uji deret berganti tanda. Deret ini konvergen, tetapi tidak mutlak: konvergen bersyarat.`,
    facts: s => { const N = n(s, 'abs'); return [['n', `${N}`], ["Σ a_n", f(M.altS(N), 4)], ["ln 2", f(M.LN2, 4)]]; } },
  expCurve: { text: `y = eˣ. Semua turunannya adalah eˣ, sehingga di 0 setiap turunan bernilai 1, dan koefisien Taylor-nya adalah 1/k!.`,
    facts: () => [['f(0)', '1'], ['f⁽ᵏ⁾(0)', '1'], ['e¹', f(M.TE, 4)]] },
  taylorP: { text: `Polinomial Taylor dari eˣ di sekitar 0. Setiap derajat menambah xᵏ/k! dan mencocokkan satu turunan lagi di 0, sehingga kecocokannya meliputi rentang yang lebih lebar.`,
    facts: s => { const d = n(s, 'taylor') - 1; return [['degree', `${d}`], ['P(1)', f(M.expP(d, 1), 4)], ["e − P(1)", f(M.TE - M.expP(d, 1), 4)]]; } },
  lagBand: { text: `Batas Lagrange untuk P₃ pada [0, 1]: M·x⁴/4! dengan M = 3, karena turunan keempat eˣ paling besar e < 3 di sana. Galat sebenarnya tidak pernah melampaui batas ini.`,
    facts: s => { const x = n(s, 'lagrange') / M.STEP.lagrange.max; return [['x', f(x)], ["batas 3x⁴/24", f(M.lagBound(x), 4)], ["di x = 1", f(M.LAG_B, 4)]]; } },
  lagErr: { text: `Galat sebenarnya eˣ − P₃(x), diperbesar. Galat ini mulai dari 0, tumbuh seperti x⁴/24 di dekat 0, dan pada x = 1 bernilai e − 8/3, jauh di bawah batas.`,
    facts: s => { const x = n(s, 'lagrange') / M.STEP.lagrange.max; return [['x', f(x)], ["eˣ − P₃(x)", f(M.lagErr(x), 4)], ['bound', f(M.lagBound(x), 4)]]; } },
  intF: { text: `Di dalam interval, deret ini berjumlah −ln(1 − (x − 2)/3) = ln(3/(5 − x)). Bagian yang pudar, di kiri −1, adalah fungsi yang tidak lagi dicapai oleh deret.`,
    facts: () => [["pada x = −1", f(M.intF(-1), 4)], ["pada x = 2", '0'], ["pada x = 5", 'undefined']] },
  intSums: { text: `Jumlah parsial dengan N suku. Di dalam (−1, 5), menambah suku membuatnya mendekati jumlah; di luar, |x − 2|/3 > 1 dan suku-sukunya membesar, sehingga jumlah parsial berayun makin jauh.`,
    facts: s => { const N = n(s, 'interval'); return [['N', `${N}`], ["pada x = 4", f(M.intP(N, 4), 4)], ["jumlah pada x = 4", f(M.intF(4), 4)], ["pada x = 6", f(M.intP(N, 6), 1)]]; } },
  intInterval: { text: `Pusat 2, jari-jari 3, dari uji rasio. Titik ujung −1 menghasilkan deret harmonik berganti tanda (konvergen, titik terisi); titik ujung 5 menghasilkan deret harmonik (divergen, titik kosong).`,
    facts: () => [['centre', `${M.IC}`], ['radius', `${M.IR}`], ['interval', `[${M.IA}, ${M.IB})`]] },
  sinCurve: { text: `y = sin x. Turunannya berulang sin, cos, −sin, −cos, sehingga di 0 nilainya 0, 1, 0, −1 berulang terus.`,
    facts: () => [["sin 0", '0'], ["turunan di 0", '0, 1, 0, −1, …']] },
  sinP: { text: `Polinomial Maclaurin dari sin x, hanya pangkat ganjil, dengan tanda berganti. Setiap suku baru memperluas kecocokan; deret lengkapnya sama dengan sin x untuk setiap x.`,
    facts: s => { const k = n(s, 'maclaurin'); return [['terms', `${k}`], ['degree', `${2 * k - 1}`], ['P(3)', f(M.sinP(k, 3), 4)], ["sin 3", f(Math.sin(3), 4)]]; } },
  atanGeo: { text: `1 − x² + x⁴ − ⋯: deret geometri dengan rasio −x². Deret ini sama dengan 1/(1 + x²) hanya untuk |x| < 1; di luar itu, suku-sukunya membesar.`,
    facts: s => { const k = n(s, 'atan'); return [['terms', `${k}`], ["pada x = 0.5", f(M.geoP(k, 0.5), 4)], ['1/(1 + 0.25)', f(0.8, 4)]]; } },
  atanP: { text: `x − x³/3 + x⁵/5 − ⋯, deret geometri yang diintegralkan suku demi suku dari 0. Deret ini sama dengan arctan x untuk −1 ≤ x ≤ 1: integrasi menambahkan kedua titik ujung.`,
    facts: s => { const k = n(s, 'atan'); return [['terms', `${k}`], ["pada x = 0.5", f(M.atanP(k, 0.5), 4)], ["arctan 0.5", f(M.AT_TRUE, 4)]]; } },
};
