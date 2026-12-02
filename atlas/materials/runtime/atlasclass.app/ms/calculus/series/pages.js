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
    kicker: "Bab 10", title: "Siri tak terhingga", sub: "menambah tanpa henti, dan sampai",
    body: `
      <p class="lede">Siri tak terhingga menambah nombor yang tak terhingga banyaknya. Ia masih boleh mempunyai hasil tambah terhingga: apabila jumlah berjalan menetap pada satu nombor, nombor itulah hasil tambahnya.</p>
      <p>Menara itu menyusun papak ${M.GA}, 2, 4/3, 8/9, …, setiap satu dua pertiga setinggi papak di bawahnya. Tiada papak terakhir, namun timbunan itu tidak pernah mencapai ${M.GSUM}, dan menghampiri ${M.GSUM} sedekat yang anda mahu.</p>
      <p>Bab ini bertanya bila hasil tambah tak terhingga wujud (satu set ujian penumpuan), sejauh mana hasil tambah separa boleh menyimpang daripadanya (batas ralat), kemudian membalikkan idea itu: fungsi seperti e<sup><i>x</i></sup> dan sin <i>x</i> ditulis sebagai siri kuasa, polinomial yang tidak berkesudahan.</p>
      <p>Seluruh unit ini hanya untuk AP Calculus BC.</p>`,
    cam: { target: [-0.2, 2.45, 0], az: 24, el: 12, dist: 25 }, lit: 'tower', look: { full: 1 }, scene: 'tower',
    fig: "Menara sebutan, di bawah hasil tambahnya",
  },
  {
    kicker: '10.1', title: "Siri menumpu dan mencapah", sub: "hasil tambah ialah suatu had",
    body: `
      <p class="lede"><b>Hasil tambah separa</b> ke-<i>n</i>, <i>S<sub>n</sub></i> = <i>a</i><sub>1</sub> + <i>a</i><sub>2</sub> + ⋯ + <i>a<sub>n</sub></i>, ialah hasil tambah biasa. Siri ${ti(String.raw`\sum a_n`)} <b>menumpu</b> kepada <i>S</i> jika ${ti(String.raw`\lim_{n\to\infty} S_n = S`)}; jika hasil tambah separa tiada had terhingga, siri itu <b>mencapah</b>.</p>
      <p>Ambil ${ti(String.raw`\sum_{n=1}^{\infty} \frac{1}{n(n+1)}`)}. Setiap sebutan dipecahkan sebagai ${ti(String.raw`\frac1n - \frac1{n+1}`)}, jadi bahagian tengah setiap hasil tambah separa saling menghapus:</p>
      <div class="eq">${T(String.raw`\begin{aligned} S_n &= \left(1 - \tfrac12\right) + \left(\tfrac12 - \tfrac13\right) + \cdots \\ &\quad + \left(\tfrac1n - \tfrac1{n+1}\right) \\ &= 1 - \frac{1}{n+1} \end{aligned}`)}</div>
      <p>Jadi <i>S</i><sub>4</sub> = ${f(M.teleS(4))}, <i>S</i><sub>99</sub> = ${f(M.teleS(99))}, dan <i>S<sub>n</sub></i> → ${M.TELE_SUM}: siri itu menumpu kepada ${M.TELE_SUM}.</p>
      <p>${ti(String.raw`\sum_{n=0}^{\infty} (-1)^n`)} mempunyai hasil tambah separa 1, 0, 1, 0, …, yang tidak pernah menetap: ia mencapah. Begitu juga ${ti(String.raw`\sum n`)}, yang hasil tambah separanya bertambah tanpa batas.</p>`,
    cam: { target: [SC.tele, 2.1, 0], az: -8, el: 6, dist: 25 }, lit: 'teleSums', look: {}, scene: 'tele',
    fig: "Hasil tambah separa menghampiri 1",
  },
  {
    kicker: '10.2', title: "Siri geometri", sub: "nisbah sama setiap kali",
    body: `
      <p class="lede"><b>Siri geometri</b> mendarab dengan nisbah <i>r</i> yang sama dari satu sebutan ke sebutan berikutnya: <i>a</i> + <i>ar</i> + <i>ar</i>² + ⋯. Ia menumpu tepat apabila |<i>r</i>| &lt; 1, dan ketika itu</p>
      <div class="eq">${T(String.raw`\sum_{n=0}^{\infty} a r^n = \frac{a}{1-r}, \qquad |r| < 1`)}</div>
      <p>Sebabnya: ${ti(String.raw`S_N = a\,\frac{1-r^N}{1-r}`)}, dan <i>r<sup>N</sup></i> → 0 hanya apabila |<i>r</i>| &lt; 1. Apabila |<i>r</i>| ≥ 1 sebutan tidak mengecil kepada 0, dan siri mencapah.</p>
      <p>Menara itu ialah ${ti(String.raw`\sum_{n=0}^{\infty} 3\left(\tfrac23\right)^n`)}: <i>a</i> = ${M.GA}, <i>r</i> = 2/3, jadi hasil tambahnya ${ti(String.raw`\frac{3}{1 - 2/3} = ${M.GSUM}`)}.</p>
      <table class="data">
        <tr><th>Papak <i>N</i></th><td>1</td><td>2</td><td>3</td><td>5</td><td>10</td></tr>
        <tr><th><i>S<sub>N</sub></i></th>${[1, 2, 3, 5, 10].map(N => `<td>${f(M.geoS(N))}</td>`).join('')}</tr>
      </table>
      <p><i>a</i> sentiasa sebutan <b>pertama</b>. ${ti(String.raw`\sum_{n=1}^{\infty} 3\left(\tfrac23\right)^n`)} bermula pada 2, jadi hasil tambahnya ${ti(String.raw`\frac{2}{1-2/3} = ${M.GSUM1}`)}.</p>`,
    cam: { target: [-0.4, 2.45, 0], az: -6, el: 5, dist: 24 }, lit: 'ceiling', look: {}, scene: 'tower',
    fig: "Σ 3(2/3)ⁿ = 9",
  },
  {
    kicker: '10.3', title: "Ujian sebutan ke-n", sub: "sebutan yang tidak mengecil",
    body: `
      <p class="lede">Jika sebutan sesuatu siri tidak menghampiri 0, siri itu mencapah: jika ${ti(String.raw`\lim_{n\to\infty} a_n \ne 0`)} atau had tidak wujud, maka ${ti(String.raw`\sum a_n`)} mencapah.</p>
      <p>Sebabnya: jika hasil tambah separa menumpu kepada <i>S</i>, maka ${ti(String.raw`a_n = S_n - S_{n-1} \to S - S = 0`)}.</p>
      <p>Ambil ${ti(String.raw`\sum_{n=1}^{\infty} \frac{n}{2n+1}`)}. Sebutannya menuju ${ti(String.raw`\lim \frac{n}{2n+1} = \frac12 \ne 0`)}, jadi ia mencapah. Dalam rajah, setiap sebutan baharu menambah hampir ½ (palang biru mendatar), dan hasil tambah separa naik seperti cerun lurus: <i>S</i><sub>16</sub> = ${f(M.sum(M.nth, 16))}, tanpa siling.</p>
      <p>Ujian ini hanya membuktikan <b>percapahan</b>. Jika <i>a<sub>n</sub></i> → 0 ia tidak menyatakan apa-apa: 1/<i>n</i> → 0, namun ${ti(String.raw`\sum \frac1n`)} mencapah (10.5), manakala 1/<i>n</i>² → 0 dan ${ti(String.raw`\sum \frac1{n^2}`)} menumpu. Gunakannya dahulu sebagai semakan pantas, kemudian gunakan ujian lain.</p>`,
    cam: { target: [SC.nth, 2.15, 0], az: -8, el: 6, dist: 25 }, lit: 'nthTerms', look: {}, scene: 'nth',
    fig: "Sebutan yang mendatar pada ½",
  },
  {
    kicker: '10.4', title: "Ujian kamiran", sub: "sebuah siri dan sebuah luas",
    body: `
      <p class="lede">Jika <i>f</i> positif, selanjar dan menyusut untuk <i>x</i> ≥ 1, dan <i>a<sub>n</sub></i> = <i>f</i>(<i>n</i>), maka ${ti(String.raw`\sum_{n=1}^{\infty} a_n`)} dan ${ti(String.raw`\int_1^{\infty} f(x)\,dx`)} kedua-duanya menumpu atau kedua-duanya mencapah.</p>
      <p>Lukis sebutan <i>n</i> sebagai palang berlebar 1 pada [<i>n</i> − 1, <i>n</i>]. Oleh sebab <i>f</i> menyusut, palang 2, 3, 4, … muat di bawah lengkung dari 1 dan seterusnya, jadi luas terhingga memuatkan semuanya; dan luas tak terhingga terlalu besar untuknya.</p>
      <p>Ambil ${ti(String.raw`\sum_{n=1}^{\infty}\frac{1}{n^2+1}`)}. Pada [1, ∞), <i>f</i>(<i>x</i>) = 1/(<i>x</i>² + 1) positif, selanjar dan menyusut, dan</p>
      <div class="eq">${T(String.raw`\begin{aligned} \int_1^{\infty}\frac{dx}{x^2+1} &= \lim_{b\to\infty}\Big[\arctan x\Big]_1^b \\ &= \frac{\pi}{2} - \frac{\pi}{4} = \frac{\pi}{4} \end{aligned}`)}</div>
      <p>Kamiran itu terhingga, jadi siri menumpu. Kamiran itu <b>bukan</b> hasil tambah: palang hanya mengapit nilainya antara ${ti(String.raw`\frac{\pi}{4}`)} dan ${ti(String.raw`\frac12 + \frac{\pi}{4}`)}, iaitu ${f(M.IT_LO, 3)} &lt; <i>S</i> &lt; ${f(M.IT_HI, 3)}. (Sebenarnya <i>S</i> ≈ ${f(M.IT_SUM, 3)}.)</p>`,
    cam: { target: [SC.integral, 2.1, 0], az: -8, el: 6, dist: 24 }, lit: 'itBars', look: {}, scene: 'integral',
    fig: "Palang di bawah y = 1/(x² + 1)",
  },
  {
    kicker: '10.5', title: "Siri harmonik dan siri-p", sub: "menumpu apabila p > 1",
    body: `
      <p class="lede"><b>Siri-<i>p</i></b> ${ti(String.raw`\sum_{n=1}^{\infty} \frac{1}{n^p}`)} menumpu jika <i>p</i> &gt; 1 dan mencapah jika <i>p</i> ≤ 1.</p>
      <p>Ia terhasil daripada ujian kamiran: ${ti(String.raw`\int_1^{\infty} x^{-p}\,dx`)} terhingga tepat apabila <i>p</i> &gt; 1.</p>
      <p><b>Siri harmonik</b> ialah <i>p</i> = 1: ${ti(String.raw`\sum \frac1n = 1 + \frac12 + \frac13 + \cdots`)} mencapah, walaupun sebutannya menuju 0. Hasil tambah separanya (merah) bertambah seperti ln <i>n</i>, begitu perlahan sehingga <i>H</i><sub>40</sub> = ${f(M.harmS(40))} dan melepasi 10 memerlukan ${HARM10.toLocaleString('en-US')} sebutan. Tetapi ia tidak pernah berhenti.</p>
      <p><i>p</i> = 2 menumpu (biru): <i>S</i><sub>40</sub> = ${f(M.baselS(40), 3)}, dan hasil tambahnya ${ti(String.raw`\frac{\pi^2}{6}`)} = ${f(M.ZETA2, 3)}.</p>
      <table class="data">
        <tr><th>siri</th><th><i>p</i></th><th></th></tr>
        <tr><td>${ti(String.raw`\sum 1/\sqrt n`)}</td><td>1/2</td><td>mencapah</td></tr>
        <tr><td>${ti(String.raw`\sum 1/n^{1.01}`)}</td><td>1.01</td><td>menumpu</td></tr>
        <tr><td>${ti(String.raw`\sum 1/(n\sqrt n)`)}</td><td>3/2</td><td>menumpu</td></tr>
      </table>`,
    cam: { target: [SC.pser, 2.15, 0], az: -8, el: 6, dist: 25 }, lit: 'harm', look: {}, scene: 'pser',
    fig: "p = 1 dan p = 2, empat puluh sebutan",
  },
  {
    kicker: '10.6', title: "Ujian perbandingan", sub: "dengan siri yang anda tahu",
    body: `
      <p class="lede"><b>Perbandingan langsung.</b> Jika 0 ≤ <i>a<sub>n</sub></i> ≤ <i>b<sub>n</sub></i>: apabila ${ti(String.raw`\sum b_n`)} menumpu, maka ${ti(String.raw`\sum a_n`)} juga menumpu; apabila ${ti(String.raw`\sum a_n`)} mencapah, maka ${ti(String.raw`\sum b_n`)} juga mencapah.</p>
      <p>${ti(String.raw`\frac{1}{n^2+3} < \frac{1}{n^2}`)}, dan ${ti(String.raw`\sum \frac{1}{n^2}`)} menumpu (siri-<i>p</i>), maka ${ti(String.raw`\sum \frac{1}{n^2+3}`)} menumpu: setiap bar merah berada di dalam bar biru.</p>
      <p><b>Perbandingan had.</b> Jika <i>a<sub>n</sub></i>, <i>b<sub>n</sub></i> &gt; 0 dan ${ti(String.raw`\lim \frac{a_n}{b_n} = L`)} dengan 0 &lt; <i>L</i> &lt; ∞, kedua-dua siri sama-sama menumpu atau sama-sama mencapah.</p>
      <p>${ti(String.raw`\frac{1}{2^n - 1}`)} adalah <b>lebih besar</b> daripada ${ti(String.raw`\frac1{2^n}`)}, jadi perbandingan langsung dengan ${ti(String.raw`\sum \frac{1}{2^n}`)} yang menumpu tidak membuktikan apa-apa. Tetapi</p>
      <div class="eq">${T(String.raw`\lim_{n\to\infty} \frac{1/(2^n-1)}{1/2^n} = \lim_{n\to\infty} \frac{2^n}{2^n - 1} = 1`)}</div>
      <p>adalah positif dan terhingga, maka ${ti(String.raw`\sum \frac{1}{2^n-1}`)} juga menumpu. Bandingkan dengan bahagian dominan sebutan itu: siri geometri atau siri-<i>p</i>.</p>`,
    cam: { target: [SC.cmp, 2.1, 0], az: -10, el: 7, dist: 24 }, lit: 'cmpA', look: {}, scene: 'cmp',
    fig: "1/(n² + 3) di dalam 1/n²",
  },
  {
    kicker: '10.7', title: "Ujian siri berselang-seli", sub: "tanda yang bergilir-gilir",
    body: `
      <p class="lede">Siri berselang-seli ${ti(String.raw`\sum (-1)^{n+1} b_n`)} dengan <i>b<sub>n</sub></i> &gt; 0 menumpu jika <i>b<sub>n</sub></i> menyusut dan ${ti(String.raw`\lim_{n\to\infty} b_n = 0`)}.</p>
      <p>Setiap langkah bergerak ke arah bertentangan dengan langkah sebelumnya dan lebih pendek, maka hasil tambah separa bergerak zigzag dengan ayunan yang semakin mengecil di sekitar satu nombor, lalu menghampirinya.</p>
      <p>Ambil siri harmonik berselang-seli 1 − ½ + ⅓ − ¼ + ⋯. Di sini <i>b<sub>n</sub></i> = 1/<i>n</i> menyusut kepada 0, jadi ia menumpu. (Hasil tambahnya ialah ln 2 ≈ ${f(M.LN2, 4)}, daripada siri bagi ln(1 + <i>x</i>).)</p>
      <table class="data">
        <tr><th><i>n</i></th>${[1, 2, 3, 4, 5, 6].map(n => `<td>${n}</td>`).join('')}</tr>
        <tr><th><i>S<sub>n</sub></i></th>${[1, 2, 3, 4, 5, 6].map(n => `<td>${f(M.altS(n), 3)}</td>`).join('')}</tr>
      </table>
      <p>Semak ketiga-tiga syarat: tanda berselang-seli, saiz menyusut (mulai suatu <i>n</i> sudah memadai), had 0. Jika <i>b<sub>n</sub></i> tidak menuju 0, jangan gunakan ujian ini: ujian sebutan ke-<i>n</i> menyatakan siri itu mencapah.</p>`,
    cam: { target: [SC.alt, 2.1, 0], az: -8, el: 6, dist: 24 }, lit: 'altSums', look: {}, scene: 'alt',
    fig: "Zigzag menuju ln 2",
  },
  {
    kicker: '10.8', title: "Ujian nisbah", sub: "setiap sebutan berbanding sebutan sebelumnya",
    body: `
      <p class="lede">Biar ${ti(String.raw`L = \lim_{n\to\infty} \left|\frac{a_{n+1}}{a_n}\right|`)}. Jika <i>L</i> &lt; 1 siri menumpu (secara mutlak); jika <i>L</i> &gt; 1 atau <i>L</i> = ∞ ia mencapah; jika <i>L</i> = 1 ujian ini tidak muktamad.</p>
      <p>Apabila <i>L</i> &lt; 1, sebutan akhirnya mengecil sekurang-kurangnya secepat siri geometri dengan nisbah di bawah 1.</p>
      <p>Ambil ${ti(String.raw`\sum_{n=1}^{\infty} \frac{n}{3^n}`)}:</p>
      <div class="eq">${T(String.raw`\left|\frac{a_{n+1}}{a_n}\right| = \frac{n+1}{3^{n+1}}\cdot\frac{3^n}{n} = \frac{n+1}{3n} \to \frac13`)}</div>
      <p><i>L</i> = ⅓ &lt; 1, maka siri menumpu (hasil tambahnya ialah ${f(M.RAT_SUM)}). Titik merah ialah nisbah, ${f(M.ratQ(1), 3)}, ${f(M.ratQ(2), 3)}, ${f(M.ratQ(3), 3)}, …, menghampiri ⅓, jauh di bawah garis kelabu pada 1.</p>
      <p>Ujian nisbah sesuai untuk faktorial dan kuasa seperti <i>n</i>! dan 3<sup><i>n</i></sup>. Ia gagal pada siri-<i>p</i>: ${ti(String.raw`\sum\frac1n`)} dan ${ti(String.raw`\sum\frac1{n^2}`)} kedua-duanya memberi <i>L</i> = 1, namun satu mencapah dan satu lagi menumpu.</p>`,
    cam: { target: [SC.ratio, 2.1, 0], az: -8, el: 6, dist: 24 }, lit: 'ratQ', look: {}, scene: 'ratio',
    fig: "Nisbah menghampiri ⅓",
  },
  {
    kicker: '10.9', title: "Penumpuan mutlak atau bersyarat", sub: "dengan tanda, dan tanpa tanda",
    body: `
      <p class="lede">${ti(String.raw`\sum a_n`)} <b>menumpu secara mutlak</b> jika ${ti(String.raw`\sum |a_n|`)} menumpu. Penumpuan mutlak membawa maksud penumpuan. Siri yang menumpu manakala ${ti(String.raw`\sum |a_n|`)} mencapah <b>menumpu secara bersyarat</b>.</p>
      <p>Siri harmonik berselang-seli menumpu (ujian siri berselang-seli), tetapi saiznya membentuk siri harmonik yang mencapah: ia menumpu secara bersyarat.</p>
      <table class="data">
        <tr><th>selepas 30 sebutan</th><th></th></tr>
        <tr><td>${ti(String.raw`\sum (-1)^{n+1}/n`)} (biru)</td><td>${f(M.altS(30), 3)} → ln 2</td></tr>
        <tr><td>${ti(String.raw`\sum 1/n`)} (merah)</td><td>${f(M.harmS(30), 3)} → ∞</td></tr>
      </table>
      <p>${ti(String.raw`\sum (-1)^{n+1}/n^2`)} menumpu secara mutlak, kerana ${ti(String.raw`\sum 1/n^2`)} menumpu.</p>
      <p>Jadi ujilah ${ti(String.raw`\sum |a_n|`)} dahulu. Jika menumpu: mutlak. Jika tidak, uji siri bertanda; jika itu menumpu: bersyarat.</p>`,
    cam: { target: [SC.abs, 2.1, 0], az: -8, el: 6, dist: 24 }, lit: 'condSums', look: {}, scene: 'abs',
    fig: "Dengan tanda dan tanpa tanda",
  },
  {
    kicker: '10.10', title: "Batas ralat siri berselang-seli", sub: "tidak lebih jauh daripada sebutan seterusnya",
    body: `
      <p class="lede">Jika siri berselang-seli memenuhi syarat ujian siri berselang-seli, berhenti selepas <i>n</i> sebutan menghasilkan ralat paling banyak sebesar sebutan pertama yang ditinggalkan:</p>
      <div class="eq">${T(String.raw`|S - S_n| \le b_{n+1}`)}</div>
      <p>Hasil tambah sentiasa terletak di antara dua hasil tambah separa berturutan <i>S<sub>n</sub></i> dan <i>S</i><sub><i>n</i>+1</sub> (jalur biru), dan jaraknya tepat <i>b</i><sub><i>n</i>+1</sub>.</p>
      <p>Untuk 1 − ½ + ⅓ − ¼ + ⋯:</p>
      <div class="eq">${T(String.raw`\begin{aligned} S_4 &= 1 - \tfrac12 + \tfrac13 - \tfrac14 = \tfrac{7}{12} \\ |S - S_4| &\le b_5 = \tfrac15 \end{aligned}`)}</div>
      <p><i>S</i><sub>4</sub> ≈ ${f(M.ERR_S, 4)}, dan ralat sebenar ialah ln 2 − 7/12 = ${f(M.ERR_TRUE, 4)}, dalam lingkungan ${f(M.ERR_BOUND, 1)}. Sebutan seterusnya, +⅕, adalah positif, maka <i>S</i><sub>4</sub> ialah anggaran terlalu rendah.</p>
      <p>Untuk berada dalam lingkungan ${M.ERR_TOL} anda perlukan ${ti(String.raw`\frac{1}{n+1} \le ${M.ERR_TOL}`)}, maka <i>n</i> = ${M.ERR_NEED} sebutan.</p>`,
    cam: { target: [SC.alt, 2.2, 0], az: -6, el: 5, dist: 24 }, lit: 'altBand', look: { err: 1 }, scene: 'alt',
    fig: "S terletak antara S₄ dan S₅",
  },
  {
    kicker: '10.11', title: "Polinomial Taylor", sub: "memadankan terbitan pada satu titik",
    body: `
      <p class="lede">Polinomial Taylor berdarjah <i>n</i> bagi <i>f</i> di sekitar <i>x</i> = <i>a</i> sepadan dengan <i>f</i> dan <i>n</i> terbitan pertamanya pada <i>a</i>:</p>
      <div class="eq">${T(String.raw`P_n(x) = \sum_{k=0}^{n} \frac{f^{(k)}(a)}{k!}(x-a)^k`)}</div>
      <p>iaitu, ${ti(String.raw`f(a) + f'(a)(x-a) + \frac{f''(a)}{2!}(x-a)^2 + \cdots`)}: pekali bagi (<i>x</i> − <i>a</i>)<sup><i>k</i></sup> ialah terbitan ke-<i>k</i> dibahagi <i>k</i>!. Di sekitar <i>a</i> = 0 ia juga dipanggil polinomial Maclaurin.</p>
      <p>Ambil <i>f</i>(<i>x</i>) = e<sup><i>x</i></sup> di sekitar 0. Setiap terbitan ialah e<sup><i>x</i></sup>, maka setiap <i>f</i><sup>(<i>k</i>)</sup>(0) = 1:</p>
      <div class="eq">${T(String.raw`P_3(x) = 1 + x + \frac{x^2}{2} + \frac{x^3}{6}`)}</div>
      <p>Pada <i>x</i> = 1: <i>P</i><sub>3</sub>(1) = 8/3 ≈ ${f(M.TP, 4)}, berbanding e ≈ ${f(M.TE, 4)}. Dalam rajah, setiap darjah baharu (merah) menghampiri e<sup><i>x</i></sup> pada julat yang lebih luas di sekitar 0, dan paling buruk jauh daripadanya.</p>`,
    cam: { target: [SC.taylor, 2.5, 0], az: -8, el: 6, dist: 25 }, lit: 'taylorP', look: {}, scene: 'taylor',
    fig: "Polinomial Taylor bagi eˣ",
  },
  {
    kicker: '10.12', title: "Batas ralat Lagrange", sub: "sejauh mana Pₙ boleh tersasar",
    body: `
      <p class="lede">Jika |<i>f</i><sup>(<i>n</i>+1)</sup>(<i>z</i>)| ≤ <i>M</i> untuk setiap <i>z</i> di antara <i>a</i> dan <i>x</i>, maka</p>
      <div class="eq">${T(String.raw`|f(x) - P_n(x)| \le \frac{M\,|x-a|^{n+1}}{(n+1)!}`)}</div>
      <p>Hadkan ralat bagi <i>P</i><sub>3</sub>(1) = 8/3 untuk e. Terbitan keempat ialah e<sup><i>z</i></sup>, paling banyak e &lt; ${M.LAG_M} pada [0, 1], maka ambil <i>M</i> = ${M.LAG_M}:</p>
      <div class="eq">${T(String.raw`|e - P_3(1)| \le \frac{${M.LAG_M}\cdot 1^4}{4!} = ${f(M.LAG_B, 3)}`)}</div>
      <p>Ralat sebenar, e − 8/3 = ${f(M.TE - M.TP, 4)}, berada di bawah had. Rajah membesarkan kedua-duanya pada [0, 1]: ralat sebenar e<sup><i>x</i></sup> − <i>P</i><sub>3</sub>(<i>x</i>) (merah) kekal di bawah ${M.LAG_M}<i>x</i>⁴/4! (biru) sepanjang masa.</p>
      <p>Gunakan terbitan ke-(<i>n</i> + 1) dan (<i>n</i> + 1)!, jangan sekali-kali terbitan ke-<i>n</i>; <i>M</i> mesti meliputi seluruh selang dari <i>a</i> hingga <i>x</i>.</p>`,
    cam: { target: [SC.lagrange, 2.1, 0], az: -8, el: 6, dist: 24 }, lit: 'lagErr', look: {}, scene: 'lagrange',
    fig: "Ralat, di bawah batasnya",
  },
  {
    kicker: '10.13', title: "Jejari dan selang penumpuan", sub: "di mana siri kuasa menumpu",
    body: `
      <p class="lede">Siri kuasa ${ti(String.raw`\sum c_n (x-a)^n`)} menumpu untuk |<i>x</i> − <i>a</i>| &lt; <i>R</i>, iaitu <b>jejari penumpuan</b>, dan mencapah untuk |<i>x</i> − <i>a</i>| &gt; <i>R</i>. Setiap titik hujung mesti disemak secara berasingan.</p>
      <p>Ambil ${ti(String.raw`\sum_{n=1}^{\infty} \frac{(x-2)^n}{n\cdot 3^n}`)}. Ujian nisbah:</p>
      <div class="eq">${T(String.raw`\left|\frac{a_{n+1}}{a_n}\right| = \frac{|x-2|}{3}\cdot\frac{n}{n+1} \to \frac{|x-2|}{3}`)}</div>
      <p>Ini kurang daripada 1 apabila |<i>x</i> − 2| &lt; 3, maka <i>R</i> = ${M.IR}: siri menumpu pada (${M.IA}, ${M.IB}). Sekarang titik hujung:</p>
      <table class="data">
        <tr><td><i>x</i> = ${M.IB}</td><td>${ti(String.raw`\sum \frac{1}{n}`)}, harmonik</td><td>mencapah</td></tr>
        <tr><td><i>x</i> = ${M.IA}</td><td>${ti(String.raw`\sum \frac{(-1)^n}{n}`)}, berselang-seli</td><td>menumpu</td></tr>
      </table>
      <p>Selang penumpuan ialah [${M.IA}, ${M.IB}). Di dalamnya hasil tambah separa menghampiri hasil tambah; di luarnya, ia terlari menjauh.</p>`,
    cam: { target: [SC.interval, 0.55, 0], az: -8, el: 6, dist: 22 }, lit: 'intInterval', look: {}, scene: 'interval',
    fig: "Menumpu pada [−1, 5)",
  },
  {
    kicker: '10.14', title: "Siri Taylor dan Maclaurin", sub: "polinomial yang tidak berkesudahan",
    body: `
      <p class="lede"><b>Siri Taylor</b> bagi <i>f</i> di sekitar <i>a</i> mengekalkan setiap sebutan: ${ti(String.raw`\sum \frac{f^{(n)}(a)}{n!}(x-a)^n`)}. Di sekitar 0 ia ialah <b>siri Maclaurin</b>.</p>
      <p>Bagi sin <i>x</i>, terbitan pada 0 berulang 0, 1, 0, −1, maka hanya kuasa ganjil yang kekal:</p>
      <div class="eq">${T(String.raw`\begin{aligned} \sin x &= x - \frac{x^3}{3!} + \frac{x^5}{5!} - \cdots \\ &= \sum_{n=0}^{\infty} \frac{(-1)^n x^{2n+1}}{(2n+1)!} \end{aligned}`)}</div>
      <p>Ia menumpu untuk setiap <i>x</i>. Dua sebutan memberi sin ${M.SIN_X} ≈ ${f(M.SIN_P2, 6)}, berbanding ${f(Math.sin(M.SIN_X), 6)}.</p>
      <table class="data">
        <tr><td>e<sup><i>x</i></sup></td><td>${ti(String.raw`1 + x + \frac{x^2}{2!} + \frac{x^3}{3!} + \cdots`)}</td><td>semua <i>x</i></td></tr>
        <tr><td>cos <i>x</i></td><td>${ti(String.raw`1 - \frac{x^2}{2!} + \frac{x^4}{4!} - \cdots`)}</td><td>semua <i>x</i></td></tr>
        <tr><td>${ti(String.raw`\frac{1}{1-x}`)}</td><td>${ti(String.raw`1 + x + x^2 + x^3 + \cdots`)}</td><td>|<i>x</i>| &lt; 1</td></tr>
      </table>`,
    cam: { target: [SC.maclaurin, 0.1, 0], az: -6, el: 5, dist: 25 }, lit: 'sinP', look: {}, scene: 'maclaurin',
    fig: "Siri Maclaurin bagi sin x",
  },
  {
    kicker: '10.15', title: "Mewakili fungsi sebagai siri kuasa", sub: "siri baharu daripada siri lama",
    body: `
      <p class="lede">Siri yang diketahui menghasilkan siri baharu: gantikan, darab dengan kuasa <i>x</i>, atau bezakan atau kamirkan sebutan demi sebutan. Jejari kekal; titik hujung boleh berubah.</p>
      <p>Dengan <i>u</i> = −<i>x</i>² dalam ${ti(String.raw`\frac{1}{1-u} = \sum u^n`)}:</p>
      <div class="eq">${T(String.raw`\frac{1}{1+x^2} = \sum_{n=0}^{\infty} (-1)^n x^{2n}, \quad |x| < 1`)}</div>
      <p>Kamirkan dari 0 (arctan 0 = 0, maka pemalar ialah 0):</p>
      <div class="eq">${T(String.raw`\arctan x = \sum_{n=0}^{\infty} \frac{(-1)^n x^{2n+1}}{2n+1}`)}</div>
      <p>Pada <i>x</i> = ½, tiga sebutan memberi ½ − 1/24 + 1/160 = ${f(M.AT_P3, 4)} (arctan ½ = ${f(M.AT_TRUE, 4)}). Membezakan ${ti(String.raw`\frac1{1-x}`)} memberi ${ti(String.raw`\frac{1}{(1-x)^2} = \sum_{n=1}^{\infty} n x^{n-1}`)}.</p>`,
    cam: { target: [SC.atan, 0.2, 0], az: -8, el: 6, dist: 18 }, lit: 'atanP', look: {}, scene: 'atan',
    fig: "arctan x daripada siri geometri",
  },
];

// ---------- breakdowns: what each thing is, and its live numbers ----------
const n = (s, k) => k === 'tower' && s.full ? M.STEP.tower.max : M.count(s, k).n;
export const PLATES = {
  tower: { text: `Setiap papak ialah satu sebutan bagi Σ 3(2/3)ⁿ, dua pertiga setinggi papak di bawahnya. Ketinggian timbunan selepas N papak ialah hasil tambah separa S_N.`,
    facts: s => { const N = n(s, 'tower'); return [['slabs', `${N}`], ["papak terbaharu", f(M.geo(N - 1), 3)], ["tinggi S_N", f(M.geoS(N), 3)], ["yang tinggal untuk diisi", f(M.GSUM - M.geoS(N), 3)]]; } },
  ceiling: { text: `Had hasil tambah separa: a/(1 − r) = 3/(1 − 2/3) = 9. Setiap papak menutup satu pertiga daripada jurang yang masih tinggal, maka jurang mengecil sebanyak 2/3 setiap kali dan tidak pernah tertutup.`,
    facts: s => [['a', `${M.GA}`], ['r', '2/3'], ['sum', `${M.GSUM}`], ["jurang sekarang", f(M.GSUM - M.geoS(n(s, 'tower')), 3)]] },
  towerSums: { text: `Hasil tambah separa yang sama dilukis sebagai graf: S_n melawan n. Ia meningkat, setiap langkah dua pertiga daripada langkah sebelumnya, dan mendatar pada 9.`,
    facts: s => { const N = n(s, 'tower'); return [['n', `${N}`], ['S_n', f(M.geoS(N), 4)]]; } },
  teleTerms: { text: `Sebutan 1/(n(n + 1)) = 1/n − 1/(n + 1): 1/2, 1/6, 1/12, … Ia mengecil kepada 0 dengan cukup pantas untuk hasil tambah menjadi terhingga.`,
    facts: s => { const N = n(s, 'tele'); return [['n', `${N}`], ['a_n', f(M.tele(N), 4)]]; } },
  teleSums: { text: `S_n = 1 − 1/(n + 1): bahagian tengah setiap hasil tambah separa saling membatalkan. Apabila n → ∞ ia menghampiri 1, maka siri menumpu kepada 1.`,
    facts: s => { const N = n(s, 'tele'); return [['n', `${N}`], ['S_n', f(M.teleS(N), 4)], ["1 − S_n", f(1 - M.teleS(N), 4)]]; } },
  nthTerms: { text: `n/(2n + 1) → 1/2, bukan 0. Siri yang sebutannya tidak menuju 0 tidak boleh menumpu: ujian sebutan ke-n.`,
    facts: s => { const N = n(s, 'nth'); return [['n', `${N}`], ['a_n', f(M.nth(N), 4)], ['limit', '1/2 ≠ 0']]; } },
  nthSums: { text: `Setiap hasil tambah separa hampir 1/2 lebih besar daripada yang sebelumnya, maka ia meningkat tanpa had. Siri mencapah.`,
    facts: s => { const N = n(s, 'nth'); return [['n', `${N}`], ['S_n', f(M.sum(M.nth, N), 3)]]; } },
  itCurve: { text: `Luas di bawah y = 1/(x² + 1) dari 1 hingga b ialah arctan b − π/4, yang menghampiri π/2 − π/4 = π/4 apabila b → ∞. Luas yang terhingga: siri menumpu.`,
    facts: s => { const { n: N, f: fr } = M.count(s, 'integral'), b = Math.min(1 + (N - 1 + fr) * 9 / M.STEP.integral.max, 10); return [['b', f(b)], ["luas 1 hingga b", f(M.itArea(b), 4)], ["luas 1 hingga ∞", `π/4 = ${f(M.IT_INT, 4)}`]]; } },
  itBars: { text: `Bar n berdiri pada [n − 1, n] dengan tinggi 1/(n² + 1). Bar pertama yang kelabu ialah 1/2; bar biru 2, 3, 4, … semuanya muat di bawah lengkung dari 1 dan seterusnya, maka hasil tambah kurang daripada 1/2 + π/4.`,
    facts: s => { const N = Math.min(n(s, 'integral') + 1, 10); return [["bar 1 hingga " + N, f(M.sum(M.itf, N), 4)], ["hasil tambah hingga ∞", f(M.IT_SUM, 4)], ['bound', `< ${f(M.IT_HI, 4)}`]]; } },
  harm: { text: `Siri harmonik 1 + 1/2 + 1/3 + ⋯ (p = 1). Hasil tambah separanya mengikut ln n + 0.577 (lengkung samar) dan bertambah tanpa henti, cuma perlahan.`,
    facts: s => { const N = n(s, 'pser'); return [['n', `${N}`], ['H_n', f(M.harmS(N), 3)], ["ln n + 0.577", f(Math.log(N) + M.EULER, 3)]]; } },
  basel: { text: `1 + 1/4 + 1/9 + ⋯ (p = 2). Hasil tambah separanya mendatar pada π²/6.`,
    facts: s => { const N = n(s, 'pser'); return [['n', `${N}`], ['S_n', f(M.baselS(N), 4)], ['π²/6', f(M.ZETA2, 4)]]; } },
  cmpB: { text: `bₙ = 1/n²: siri-p dengan p = 2, maka ia menumpu. Apa-apa yang positif dan kekal di bawahnya juga menumpu.`,
    facts: s => { const N = n(s, 'cmp'); return [['n', `${N}`], ['b_n', f(M.cmpB(N), 4)]]; } },
  cmpA: { text: `aₙ = 1/(n² + 3) sentiasa di bawah 1/n². Bar-barnya berada di dalam bar biru, maka hasil tambahnya kurang daripada π²/6: ia menumpu.`,
    facts: s => { const N = n(s, 'cmp'); return [['n', `${N}`], ['a_n', f(M.cmpA(N), 4)], ["a_n / b_n", f(M.cmpA(N) / M.cmpB(N), 3)]]; } },
  altSums: { text: `Setiap langkah ialah sebutan seterusnya: turun 1/2, naik 1/3, turun 1/4, … Setiap satu lebih pendek daripada yang sebelumnya dan semuanya mengecil kepada 0, jadi zigzag itu menghampiri ln 2.`,
    facts: s => { const N = s.err ? M.ERR_N + 1 : n(s, 'alt'); return [['n', `${N}`], ['S_n', f(M.altS(N), 4)], ["ln 2", f(M.LN2, 4)]]; } },
  altBand: { text: `S₄ = 7/12 dan S₅ = 47/60 berbeza sebanyak b₅ = 1/5, dan hasil tambah ln 2 terletak di antara keduanya. Maka ralat dalam S₄ paling banyak 1/5.`,
    facts: () => [['S₄', f(M.ERR_S, 4)], ['S₅', f(M.altS(M.ERR_N + 1), 4)], ["batas b₅", f(M.ERR_BOUND, 4)], ["ralat sebenar", f(M.ERR_TRUE, 4)]] },
  ratTerms: { text: `aₙ = n/3ⁿ: 1/3, 2/9, 3/27, … Kuasa 3 tidak lama kemudian mengatasi n di atas.`,
    facts: s => { const N = n(s, 'ratio'); return [['n', `${N}`], ['a_n', f(M.rat(N), 4)]]; } },
  ratQ: { text: `Setiap titik ialah nisbah satu sebutan kepada sebutan sebelumnya, (n + 1)/(3n). Nisbah ini menghampiri 1/3, di bawah garis pada 1, jadi siri itu menumpu.`,
    facts: s => { const N = n(s, 'ratio'); return [['n', `${N}`], ['a_{n+1}/a_n', f(M.ratQ(N), 4)], ["had L", '1/3 < 1']]; } },
  absSums: { text: `Buang tanda, dan siri harmonik berselang-seli menjadi siri harmonik, yang mencapah. Jadi penumpuan itu tidak mutlak.`,
    facts: s => { const N = n(s, 'abs'); return [['n', `${N}`], ["Σ |a_n|", f(M.harmS(N), 3)]]; } },
  condSums: { text: `Dengan tandanya, siri itu menumpu (kepada ln 2) melalui ujian siri berselang-seli. Ia menumpu, tetapi tidak secara mutlak: menumpu bersyarat.`,
    facts: s => { const N = n(s, 'abs'); return [['n', `${N}`], ["Σ a_n", f(M.altS(N), 4)], ["ln 2", f(M.LN2, 4)]]; } },
  expCurve: { text: `y = eˣ. Semua terbitannya ialah eˣ, jadi pada 0 setiap satu bernilai 1, dan pekali Taylor ialah 1/k!.`,
    facts: () => [['f(0)', '1'], ['f⁽ᵏ⁾(0)', '1'], ['e¹', f(M.TE, 4)]] },
  taylorP: { text: `Polinomial Taylor bagi eˣ di sekitar 0. Setiap darjah menambah xᵏ/k! dan memadankan satu lagi terbitan pada 0, jadi ia menyerupai fungsi itu pada julat yang lebih luas.`,
    facts: s => { const d = n(s, 'taylor') - 1; return [['degree', `${d}`], ['P(1)', f(M.expP(d, 1), 4)], ["e − P(1)", f(M.TE - M.expP(d, 1), 4)]]; } },
  lagBand: { text: `Batas Lagrange bagi P₃ pada [0, 1]: M·x⁴/4! dengan M = 3, kerana terbitan keempat eˣ paling banyak e < 3 di situ. Ralat sebenar tidak boleh melebihinya.`,
    facts: s => { const x = n(s, 'lagrange') / M.STEP.lagrange.max; return [['x', f(x)], ["batas 3x⁴/24", f(M.lagBound(x), 4)], ["pada x = 1", f(M.LAG_B, 4)]]; } },
  lagErr: { text: `Ralat sebenar eˣ − P₃(x), diperbesarkan. Ia bermula pada 0, membesar seperti x⁴/24 berhampiran 0, dan pada x = 1 ialah e − 8/3, jauh di bawah batas itu.`,
    facts: s => { const x = n(s, 'lagrange') / M.STEP.lagrange.max; return [['x', f(x)], ["eˣ − P₃(x)", f(M.lagErr(x), 4)], ['bound', f(M.lagBound(x), 4)]]; } },
  intF: { text: `Di dalam selang itu, siri tersebut berjumlah −ln(1 − (x − 2)/3) = ln(3/(5 − x)). Bahagian pudar, di kiri −1, ialah fungsi itu di tempat siri tidak lagi mencapainya.`,
    facts: () => [["pada x = −1", f(M.intF(-1), 4)], ["pada x = 2", '0'], ["pada x = 5", 'undefined']] },
  intSums: { text: `Hasil tambah separa dengan N sebutan. Di dalam (−1, 5), menambah sebutan menghampirkannya kepada hasil tambah; di luar, |x − 2|/3 > 1 dan sebutan membesar, jadi ia berayun semakin jauh.`,
    facts: s => { const N = n(s, 'interval'); return [['N', `${N}`], ["pada x = 4", f(M.intP(N, 4), 4)], ["hasil tambah pada x = 4", f(M.intF(4), 4)], ["pada x = 6", f(M.intP(N, 6), 1)]]; } },
  intInterval: { text: `Pusat 2, jejari 3, daripada ujian nisbah. Titik hujung −1 memberikan siri harmonik berselang-seli (menumpu, titik penuh); titik hujung 5 memberikan siri harmonik (mencapah, titik kosong).`,
    facts: () => [['centre', `${M.IC}`], ['radius', `${M.IR}`], ['interval', `[${M.IA}, ${M.IB})`]] },
  sinCurve: { text: `y = sin x. Terbitannya berulang sin, cos, −sin, −cos, jadi pada 0 nilainya 0, 1, 0, −1 berulang-ulang.`,
    facts: () => [["sin 0", '0'], ["terbitan pada 0", '0, 1, 0, −1, …']] },
  sinP: { text: `Polinomial Maclaurin bagi sin x, kuasa ganjil sahaja, dengan tanda berselang-seli. Setiap sebutan baharu memperluas padanan; siri penuh itu sama dengan sin x untuk setiap x.`,
    facts: s => { const k = n(s, 'maclaurin'); return [['terms', `${k}`], ['degree', `${2 * k - 1}`], ['P(3)', f(M.sinP(k, 3), 4)], ["sin 3", f(Math.sin(3), 4)]]; } },
  atanGeo: { text: `1 − x² + x⁴ − ⋯: siri geometri dengan nisbah −x². Ia sama dengan 1/(1 + x²) hanya untuk |x| < 1; di luar itu, sebutan membesar.`,
    facts: s => { const k = n(s, 'atan'); return [['terms', `${k}`], ["pada x = 0.5", f(M.geoP(k, 0.5), 4)], ['1/(1 + 0.25)', f(0.8, 4)]]; } },
  atanP: { text: `x − x³/3 + x⁵/5 − ⋯, siri geometri yang diamirkan sebutan demi sebutan dari 0. Ia sama dengan arctan x untuk −1 ≤ x ≤ 1: pengamiran memperoleh kedua-dua titik hujung.`,
    facts: s => { const k = n(s, 'atan'); return [['terms', `${k}`], ["pada x = 0.5", f(M.atanP(k, 0.5), 4)], ["arctan 0.5", f(M.AT_TRUE, 4)]]; } },
};
