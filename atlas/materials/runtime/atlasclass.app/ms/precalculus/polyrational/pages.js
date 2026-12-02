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
    kicker: "Bab 1", title: "Fungsi polinomial dan nisbah", sub: "bagaimana output berubah mengikut input",
    body: `
      <p class="lede">Satu fungsi memasangkan setiap input dengan satu output. Prakalkulus bertanya bagaimana output <b>berubah</b> apabila input berubah: di mana ia menaik dan menurun, sepantas mana, dan apa yang berlaku jauh di sana.</p>
      <p>Grafnya ialah kubik ${tex.inline(String.raw`p(x) = \tfrac{1}{2}(x + 2)(x - 1)(x - 3)`)}. Faktornya menunjukkan <b>sifar</b>nya, ${M.ZEROS0.map(z => g(z)).join(', ')}, iaitu tempat ia bertemu paksi-<i>x</i>. <b>Sekan</b> merah menggelongsor di sepanjangnya; kecerunannya ialah <b>kadar perubahan purata</b> pada selangnya. Pada [${M.EX0[0]}, ${M.EX0[1]}]:</p>
      <div class="eq">${tex(String.raw`\frac{p(${M.EX0[1]}) - p(${M.EX0[0]})}{${M.EX0[1]} - ${M.EX0[0]}} = \frac{${g(M.p0(M.EX0[1]))} - ${g(M.p0(M.EX0[0]))}}{${M.EX0[1] - M.EX0[0]}} = ${g(M.aroc(M.p0, ...M.EX0))}`)}</div>
      <p>Bab ini ialah Unit 1 AP Precalculus, unit terbesar dalam peperiksaan (kira-kira 30–40%). Ia membina alat untuk fungsi <b>polinomial</b> (hasil tambah kuasa <i>x</i>) dan fungsi <b>nisbah</b> (satu polinomial dibahagi polinomial lain): kadar perubahan, sifar, kelakuan hujung, asimptot dan lubang, penjelmaan, dan akhirnya memilih serta membina fungsi untuk memodelkan data sebenar.</p>`,
    cam: cam('open', 15, { az: -10, el: 5 }), lit: 'sec0', look: {}, scene: 'open',
    fig: "Satu kubik, sifarnya dan satu sekan",
  },
  {
    kicker: '1.1', title: "Berubah serentak", sub: "input dan output, berubah bersama",
    body: `
      <p class="lede">Fungsi <i>f</i> menghantar setiap input <i>x</i> kepada satu output <i>f</i>(<i>x</i>). Apabila input berubah, output turut berubah, serentak. Graf menunjukkan kedua-duanya sekali gus: input di sepanjang paksi-<i>x</i>, output sebagai ketinggian.</p>
      <p>Ikuti titik pada ${tex.inline("f(x) = x^3 - 3x")} semasa <i>x</i> bergerak. Panduan kelabunya membawa input ke bawah ke paksi-<i>x</i> dan output merentas ke paksi-<i>y</i>.</p>
      ${rows(["<i>x</i>", ...M.TABLE1.map(x => g(x))], [["<i>f</i>(<i>x</i>)", ...M.TABLE1.map(x => g(M.f1(x)))]])}
      <p><i>f</i> <b>menokok</b> pada suatu selang jika, apabila input bertambah, output sentiasa bertambah: untuk semua <i>a</i> &lt; <i>b</i> di dalamnya, <i>f</i>(<i>a</i>) &lt; <i>f</i>(<i>b</i>). Ia <b>menyusut</b> jika output sentiasa berkurang. Di sini <i>f</i> menokok untuk <i>x</i> &lt; ${M.TURN1[0]} (merah), menyusut antara ${M.TURN1[0]} dan ${M.TURN1[1]} (biru), dan menokok semula selepas ${M.TURN1[1]}.</p>
      <p>Output <b>positif</b> di mana graf berada di atas paksi-<i>x</i> dan <b>negatif</b> di mana ia berada di bawahnya. Ia bertukar tanda pada <b>sifar</b>, iaitu input dengan <i>f</i>(<i>x</i>) = 0: di sini 0 dan ±√3 ≈ ±${f(M.ZERO1)}.</p>
      <p>Dalam konteks, perkataan yang sama terpakai: apabila air dituang ke dalam pasu pada kadar yang tetap, kedalamannya bertambah, cepat di tempat pasu itu sempit dan perlahan di tempat ia lebar. Graf kedalaman melawan isi padu ialah gambaran bagaimana kedua-dua kuantiti berubah bersama.</p>`,
    cam: cam('tandem', 14.5, { az: 8 }), lit: 'tdPt', look: {}, scene: 'tandem',
    fig: "Satu input dan outputnya",
  },
  {
    kicker: '1.2', title: "Kadar perubahan", sub: "kecerunan sekan, dan kecerunan pada satu titik",
    body: `
      <p class="lede"><b>Kadar perubahan purata</b> bagi <i>f</i> pada [<i>a</i>, <i>b</i>] ialah perubahan output dibahagi perubahan input: kecerunan garis sekan dari (<i>a</i>, <i>f</i>(<i>a</i>)) ke (<i>b</i>, <i>f</i>(<i>b</i>)).</p>
      <div class="eq">${tex(String.raw`\frac{f(b) - f(a)}{b - a}`)}</div>
      <p><b>Kadar perubahan pada satu titik</b> dianggarkan oleh kadar perubahan purata pada selang yang semakin kecil di sekelilingnya. Untuk ${tex.inline(String.raw`f(x) = \tfrac{1}{2}x^2`)} pada <i>x</i> = ${M.A2}, ambil sekan pada [${M.A2} − <i>h</i>, ${M.A2}] (biru) dan [${M.A2}, ${M.A2} + <i>h</i>] (merah):</p>
      ${rows(["<i>h</i>", ...M.HS2.map(h => g(h))], [['left', ...M.HS2.map(h => g(M.aroc(M.f2, M.A2 - h, M.A2), 4))], ['right', ...M.HS2.map(h => g(M.aroc(M.f2, M.A2, M.A2 + h), 4))]])}
      <p>Kedua-dua lajur menghampiri ${M.RATE2} dari kedua-dua sisi: kadar perubahan pada <i>x</i> = ${M.A2} ialah ${M.RATE2}, kecerunan tangen putus-putus. Kerja yang sama pada <i>x</i> = ${M.B2} memberi ${M.RATE2B}.</p>
      <p>Membandingkan keduanya: kadar pada ${M.A2} lebih besar daripada kadar pada ${M.B2}, jadi graf menjadi semakin curam apabila <i>x</i> bertambah. Dua kaitan untuk diingat:</p>
      <ul class="rules">
        <li>kadar perubahan positif bermakna <i>f</i> menokok di situ; yang negatif, menyusut;</li>
        <li>di mana kadar perubahan menokok, graf <b>cekung ke atas</b> (melengkung ke atas, seperti yang ini); di mana ia menyusut, <b>cekung ke bawah</b>.</li>
      </ul>`,
    cam: cam('rates', 14.5, { az: -8 }), lit: 'rtSec', look: {}, scene: 'rates',
    fig: "Sekan menghampiri dari kedua-dua sisi",
  },
  {
    kicker: '1.3', title: "Kadar perubahan dalam fungsi linear dan kuadratik", sub: "perubahan malar, dan perubahan yang berubah secara tetap",
    body: `
      <p class="lede">Langkahkan input dengan jumlah yang sama dan perhatikan output. Corak perubahan itu membezakan fungsi linear daripada fungsi kuadratik.</p>
      ${rows(["<i>x</i>", ...M.XS3.map(String)], [["2<i>x</i> + 1", ...M.XS3.map(x => g(M.L3(x)))], ['change', ...M.D1L.map(d => sign(d) + Math.abs(d))], ["<i>x</i>² − 4<i>x</i> + 5", ...M.XS3.map(x => g(M.Q3(x)))], ['change', ...M.D1Q.map(d => sign(d) + Math.abs(d))], ["perubahan bagi perubahan", ...M.D2Q.map(d => sign(d) + Math.abs(d))]])}
      <p><b>Linear</b>: kadar perubahan purata sama pada setiap selang, iaitu kecerunan, ${M.D1L[0]}. Langkah input yang sama memberi perubahan output yang sama.</p>
      <p><b>Kuadratik</b>: pada selang berturutan yang sama panjang, kadar perubahan purata ialah ${M.D1Q.map(d => g(d)).join(', ')}. Ia tidak malar, tetapi ia berubah pada kadar yang malar, ${M.D2Q[0]} bagi setiap langkah. Untuk ${tex.inline("ax^2 + bx + c")} dengan langkah 1, nilai malar itu ialah 2<i>a</i>.</p>
      <p>Kadar itu juga menentukan bucu. Ia negatif sehingga <i>x</i> = 2 (fungsi menyusut) dan positif selepasnya (menokok), jadi minimum berada pada <i>x</i> = 2. Oleh sebab kadar itu bertambah, parabola cekung ke atas; dengan <i>a</i> &lt; 0 ia akan berkurang, dan parabola cekung ke bawah.</p>`,
    cam: cam('linquad', 18.5, { az: 6, dy: 0.2 }), lit: 'lqQSteps', look: {}, scene: 'linquad',
    fig: "Langkah yang sama, dua corak",
  },
  {
    kicker: '1.4', title: "Fungsi polinomial dan kadar perubahan", sub: "titik pusingan, titik lengkok balas, ekstrem mutlak",
    body: `
      <p class="lede">Satu <b>fungsi polinomial</b> ialah ${tex.inline(String.raw`p(x) = a_n x^n + a_{n-1}x^{n-1} + \dots + a_1 x + a_0`)}, dengan pekali nyata dan <i>a<sub>n</sub></i> ≠ 0. <b>Darjah</b>nya ialah <i>n</i>, dan <i>a<sub>n</sub></i> ialah <b>pekali pendahulu</b>. Pemalar bukan sifar ialah polinomial berdarjah 0.</p>
      <p>Grafnya ialah ${tex.inline(String.raw`p(x) = \tfrac{1}{4}x^4 - 2x^2 + 1`)}. Garis merah bergerak bersama dengan kecerunan lengkung itu, kadar perubahannya:</p>
      <ul class="rules">
        <li><b>maksimum setempat</b> ialah tempat kadar perubahan berubah daripada positif kepada negatif: (${M.MAX4}, ${g(M.VMAX4)});</li>
        <li><b>minimum setempat</b>, daripada negatif kepada positif: (${g(M.MIN4[0])}, ${g(M.VMIN4)}) dan (${M.MIN4[1]}, ${g(M.VMIN4)});</li>
        <li><b>titik lengkok balas</b> ialah tempat kadar perubahan berubah daripada menokok kepada menyusut atau sebaliknya, jadi kecekungan berubah: pada <i>x</i> = ±2/√3 ≈ ±${f(M.INF4)}.</li>
      </ul>
      <p>Nilai terendah yang pernah diambil oleh fungsi itu, ${g(M.VMIN4)}, ialah <b>minimum mutlak</b>nya. Polinomial berdarjah genap sentiasa mempunyai maksimum mutlak atau minimum mutlak (minimum apabila <i>a<sub>n</sub></i> &gt; 0, seperti di sini); polinomial berdarjah ganjil tidak mempunyai kedua-duanya, kerana outputnya menuju ke ∞ dan −∞.</p>
      <p>Sifarnya ialah ±(√3 − 1) ≈ ±${f(M.ZEROS4[2])} dan ±(√3 + 1) ≈ ±${f(M.ZEROS4[3])}. Antara setiap dua sifar nyata yang berbeza bagi polinomial bukan malar, terdapat maksimum atau minimum setempat: di sini minimum pada ${g(M.MIN4[0])}, maksimum pada ${M.MAX4}, minimum pada ${M.MIN4[1]}.</p>`,
    cam: cam('polyrate', 15, { az: -6 }), lit: 'p4Tan', look: {}, scene: 'polyrate',
    fig: "Titik pusingan satu kuartik",
  },
  {
    kicker: '1.5', title: "Fungsi polinomial dan sifar kompleks", sub: "n sifar bagi darjah n, dikira dengan kepelbagaian",
    body: `
      <p class="lede">Polinomial berdarjah <i>n</i> mempunyai tepat <i>n</i> sifar kompleks, dikira dengan kepelbagaian. Sebahagiannya mungkin nyata, sebahagian lagi tidak.</p>
      <p>Ambil ${tex.inline(String.raw`p(x) = \tfrac{1}{10}(x + 2)^2(x - 1)(x^2 + 1)`)}, berdarjah 2 + 1 + 2 = ${M.DEG5}. Sifarnya:</p>
      ${rows(['zero', 'multiplicity', "pada graf"], [['−2', '2', "menyentuh paksi-<i>x</i>, tidak menyilang"], ['1', '1', "menyilang paksi-<i>x</i>"], ["<i>i</i>, −<i>i</i>", "1 setiap satu", "tiada pintasan-<i>x</i>: bukan nyata"]])}
      <ul class="rules">
        <li><i>a</i> ialah sifar bagi <i>p</i> tepat apabila (<i>x</i> − <i>a</i>) ialah faktor bagi <i>p</i>(<i>x</i>); apabila <i>a</i> nyata, (<i>a</i>, 0) ialah pintasan-<i>x</i>.</li>
        <li>Jika (<i>x</i> − <i>a</i>) muncul <i>k</i> kali, <i>a</i> mempunyai <b>kepelbagaian</b> <i>k</i>. Pada sifar nyata berkepelbagaian genap, graf menyentuh paksi dan berpatah balik; pada kepelbagaian ganjil, ia menyilang.</li>
        <li>Dengan pekali nyata, sifar bukan nyata hadir dalam <b>pasangan konjugat</b>: jika <i>a</i> + <i>bi</i> ialah sifar, maka <i>a</i> − <i>bi</i> juga.</li>
      </ul>
      <p>Rajah menukar faktor terakhir dengan ${tex.inline("x^2 + q")} dan menggelongsorkan <i>q</i>. Untuk <i>q</i> &lt; 0, sifarnya ±√(−<i>q</i>) nyata, dua pintasan-<i>x</i> merah; ia bertemu pada <i>q</i> = 0 kemudian meninggalkan paksi nyata bersama-sama, ke atas dan ke bawah paksi khayal sebagai ±<i>i</i>√<i>q</i>. Darjah, dan bilangan sifar, tidak pernah berubah.</p>
      <p><b>Fungsi genap dan ganjil.</b> <i>f</i> ialah <b>genap</b> jika <i>f</i>(−<i>x</i>) = <i>f</i>(<i>x</i>) untuk setiap <i>x</i> (simetri pada paksi-<i>y</i>), seperti ${tex.inline(String.raw`\tfrac{1}{4}x^4 - 2x^2 + 1`)} dalam 1.4; <b>ganjil</b> jika <i>f</i>(−<i>x</i>) = −<i>f</i>(<i>x</i>) (simetri melalui asalan), seperti ${tex.inline("x^3 - 3x")} dalam 1.1. Polinomial yang hanya mempunyai kuasa genap ialah genap; hanya kuasa ganjil, ganjil.</p>`,
    cam: cam('complex', 20, { az: 6, dx: 0.3 }), lit: 'cxPair', look: {}, scene: 'complex',
    fig: "Sifar nyata dan satu pasangan konjugat",
  },
  {
    kicker: '1.6', title: "Fungsi polinomial dan kelakuan hujung", sub: "jauh di sana, hanya sebutan pendahulu yang penting",
    body: `
      <p class="lede"><b>Kelakuan hujung</b> suatu fungsi ialah apa yang output lakukan apabila <i>x</i> → ∞ dan <i>x</i> → −∞. Bagi polinomial, ia ditentukan oleh sebutan pendahulu sahaja.</p>
      <p>Lengkung merah ialah ${tex.inline('p(x) = -x^3 + 3x^2 + x - 3 = -(x + 1)(x - 1)(x - 3)')}. Tetingkap tempat ia berada membesar kepada ${M.ZOOM6} kali ganda saiznya dan kembali: perhatikan nombor pada paksi. Apabila dizum keluar, sifar berkumpul ke asalan, liukan hilang, dan lengkung itu terletak pada sebutan pendahulunya ${tex.inline('-x^3')} (biru). Pada <i>x</i> = ${X6 * M.ZOOM6}, <i>p</i>(<i>x</i>) ialah ${f(M.p6(X6 * M.ZOOM6) / M.lead6(X6 * M.ZOOM6), 3)} kali −<i>x</i>³.</p>
      <div class="eq">${tex(String.raw`\begin{aligned} \lim_{x\to\infty} p(x) &= -\infty \\ \lim_{x\to -\infty} p(x) &= \infty \end{aligned}`)}</div>
      ${rows(['', "<i>a<sub>n</sub></i> &gt; 0", "<i>a<sub>n</sub></i> &lt; 0"], [["<i>n</i> genap", "ke atas pada kedua-dua hujung", "ke bawah pada kedua-dua hujung"], ["<i>n</i> ganjil", "ke bawah di kiri, ke atas di kanan", "ke atas di kiri, ke bawah di kanan"]])}
      <p>Sebabnya: ${tex.inline(String.raw`p(x) = -x^3\left(1 - \tfrac{3}{x} - \tfrac{1}{x^2} + \tfrac{3}{x^3}\right)`)}, dan setiap sebutan dalam kurungan selepas 1 mengecil kepada 0 apabila |<i>x</i>| bertambah. Bacalah tatatanda had sebagai “apabila <i>x</i> bertambah tanpa batas, <i>p</i>(<i>x</i>) berkurang tanpa batas.”</p>`,
    cam: cam('endpoly', 14.5, { az: -6 }), lit: 'endP', look: {}, scene: 'endpoly',
    fig: "Menzum keluar ke sebutan pendahulu",
  },
  {
    kicker: '1.7', title: "Fungsi nisbah dan kelakuan hujung", sub: "nisbah sebutan pendahulu",
    body: `
      <p class="lede"><b>Fungsi nisbah</b> ialah nisbah polinomial, ${tex.inline(String.raw`r(x) = \dfrac{p(x)}{q(x)}`)} dengan <i>q</i> bukan polinomial sifar. Jauh di sana, setiap polinomial berkelakuan seperti sebutan pendahulunya, jadi <i>r</i> berkelakuan seperti nisbah kedua-duanya.</p>
      ${rows(['degrees', "asimptot mengufuk", "jauh di sana"], [["atas &lt; bawah", "<i>y</i> = 0", "3<i>x</i>/(<i>x</i>² + 1) ≈ 3/<i>x</i> → 0"], ["atas = bawah", "<i>y</i> = nisbah pekali pendahulu", "(2<i>x</i>² − 1)/(<i>x</i>² + 2) ≈ 2<i>x</i>²/<i>x</i>² = 2"], ["atas &gt; bawah", "tiada; berkelakuan seperti polinomial", "(<i>x</i>² + <i>x</i> + 1)/(<i>x</i> − 1) ≈ <i>x</i>²/<i>x</i> = <i>x</i>"]])}
      <p>Dalam setiap helaian, titik merah dan biru bergerak ke arah −∞ dan ∞, dan menetap di sepanjang garis putus-putus merah. Dengan darjah yang sama, ${tex.inline(String.raw`r(100) = ${g(M.r7b(100), 4)}`)}: dekat dengan 2, tidak pernah betul-betul sampai dari bawah.</p>
      <div class="eq">${tex(String.raw`\lim_{x\to\pm\infty} \frac{2x^2 - 1}{x^2 + 2} = 2`)}</div>
      <p>Apabila darjah pengangka tepat satu lebih daripada darjah penyebut, graf menghampiri <b>asimptot serong</b>, garis <i>y</i> = <i>mx</i> + <i>b</i> yang ditemui dengan pembahagian (1.11). Di sini ia ialah <i>y</i> = <i>x</i> + ${M.SLANT7[1]}. Graf boleh menyilang asimptot mengufuk atau serong; asimptot hanya menerangkan hujungnya.</p>`,
    cam: cam('endrat', 19.5, { az: 6, dy: 0.1 }), lit: 'erEq', look: {}, scene: 'endrat',
    fig: "Tiga kes darjah",
  },
  {
    kicker: '1.8', title: "Fungsi nisbah dan sifar", sub: "tempat pengangka sifar dan penyebut bukan",
    body: `
      <p class="lede">Sifar nyata bagi ${tex.inline(String.raw`r(x) = \dfrac{p(x)}{q(x)}`)} ialah sifar nyata pengangka <i>p</i> yang berada dalam domain <i>r</i>: input yang <i>p</i> bernilai 0 dan <i>q</i> bukan.</p>
      <p>Untuk ${tex.inline(String.raw`r(x) = \dfrac{(x + 2)(x - 1)}{(x + 1)(x - 3)}`)}, sifarnya ialah ${M.ZEROS8.map(z => g(z)).join(' and ')}. Input ${M.VA8.map(z => g(z)).join(' and ')} tidak berada dalam domain: di situ penyebut ialah 0, dan graf mempunyai asimptot mencancang (1.9).</p>
      <p>Output boleh bertukar tanda hanya pada sifar atau tempat <i>r</i> tidak tertakrif. Jadi keempat-empat input itu memotong garis nombor kepada beberapa selang, dan satu input ujian dalam setiap selang memberi tanda bagi seluruh selang itu:</p>
      ${rows(['interval', "<i>x</i> &lt; −2", "−2 &lt; <i>x</i> &lt; −1", "−1 &lt; <i>x</i> &lt; 1", "1 &lt; <i>x</i> &lt; 3", "<i>x</i> &gt; 3"], [["<i>x</i> ujian", ...M.TEST8.map(x => g(x))], ["<i>r</i>(<i>x</i>)", ...M.TEST8.map(x => g(M.r8(x), 2))], ['sign', ...M.TEST8.map(x => sign(M.r8(x)))]])}
      <p>Itu menyelesaikan ketaksamaan. ${tex.inline(String.raw`r(x) \ge 0`)} di mana graf berada pada atau di atas paksi, merah: <i>x</i> ≤ −2, atau −1 &lt; <i>x</i> ≤ 1, atau <i>x</i> &gt; 3. Sifar disertakan (di situ <i>r</i> = 0); asimptot tidak pernah disertakan.</p>
      <p>Sifar pengangka yang juga sifar penyebut bukan sifar bagi <i>r</i>. Itu ialah lubang atau asimptot (1.10).</p>`,
    cam: cam('ratzero', 16, { az: -6 }), lit: 'r8Zeros', look: {}, scene: 'ratzero',
    fig: "Sifar dan carta tanda",
  },
  {
    kicker: '1.9', title: "Fungsi nisbah dan asimptot mencancang", sub: "tempat penyebut ialah sifar, dan kekal sifar",
    body: `
      <p class="lede">Jika <i>a</i> ialah sifar nyata penyebut dan bukan sifar pengangka, atau sifar penyebut dengan kepelbagaian lebih tinggi, maka garis <i>x</i> = <i>a</i> ialah <b>asimptot mencancang</b> bagi <i>r</i>. Berhampirannya, output bertambah tanpa batas.</p>
      <p>Untuk ${tex.inline(String.raw`r(x) = \dfrac{4}{(x + 1)(x - 2)^2}`)} penyebut ialah 0 pada ${M.VA9.map(z => g(z)).join(' and ')}, dan pengangka tidak pernah 0:</p>
      ${rows(["<i>x</i>", '−1.01', '−0.99', '1.99', '2.01'], [["<i>r</i>(<i>x</i>)", ...[-1.01, -0.99, 1.99, 2.01].map(x => g(M.r9(x), 0))]])}
      <div class="eq">${tex(String.raw`\begin{aligned} \lim_{x\to -1^-} r(x) &= -\infty \\ \lim_{x\to -1^+} r(x) &= \infty \\ \lim_{x\to 2^\pm} r(x) &= \infty \end{aligned}`)}</div>
      <p>Tanda pada setiap sisi datang daripada faktornya. Berhampiran <i>x</i> = −1, faktor <i>x</i> + 1 bertukar tanda, jadi kedua-dua sisi menuju arah bertentangan. Berhampiran <i>x</i> = 2, faktornya dikuasaduakan, positif pada kedua-dua sisi, jadi kedua-dua sisi naik. Kepelbagaian ganjil: arah bertentangan; genap: arah yang sama.</p>
      <p>${tex.inline(String.raw`\lim_{x\to a^+}`)} bermakna <i>x</i> menghampiri <i>a</i> dari kanan, melalui nilai yang lebih besar daripada <i>a</i>; ${tex.inline(String.raw`\lim_{x\to a^-}`)}, dari kiri.</p>`,
    cam: cam('vasym', 15, { az: 8 }), lit: 'vaEven', look: {}, scene: 'vasym',
    fig: "Asimptot ganjil dan genap",
  },
  {
    kicker: '1.10', title: "Fungsi nisbah dan lubang", sub: "faktor yang saling batal",
    body: `
      <p class="lede">Jika <i>a</i> ialah sifar pengangka dan penyebut, dengan kepelbagaian dalam pengangka sekurang-kurangnya sebesar dalam penyebut, graf mempunyai <b>lubang</b> pada <i>x</i> = <i>a</i>: satu titik yang hilang.</p>
      <div class="eq">${tex(String.raw`\begin{aligned} r(x) &= \frac{x^2 + x - 6}{x^2 - x - 2} \\ &= \frac{(x - 2)(x + 3)}{(x - 2)(x + 1)} \\ &= \frac{x + 3}{x + 1}, \quad x \ne 2 \end{aligned}`)}</div>
      <p>Faktor <i>x</i> − 2 saling batal, sekali di atas dan sekali di bawah, jadi <i>x</i> = ${M.HOLE10[0]} ialah lubang. Ketinggiannya ialah nilai yang diberikan oleh bentuk teringkas di situ, yang juga had yang dihampiri oleh kedua-dua sisi:</p>
      <div class="eq">${tex(String.raw`\lim_{x\to 2} r(x) = \frac{2 + 3}{2 + 1} = \frac{5}{3}`)}</div>
      <p>Faktor <i>x</i> + 1 tidak saling batal, jadi <i>x</i> = ${M.VA10} ialah asimptot mencancang; <i>x</i> + 3 tertinggal di atas, jadi <i>x</i> = ${M.ZERO10} ialah satu-satunya sifar. Perhatikan bahawa 2 bukan sifar, walaupun ia menjadikan pengangka 0.</p>
      <p>Jika kepelbagaian lebih tinggi dalam penyebut, pembatalan meninggalkan faktor di bawah, dan hasilnya ialah asimptot, bukan lubang: ${tex.inline(String.raw`\dfrac{x - 2}{(x - 2)^2} = \dfrac{1}{x - 2}`)} mempunyai asimptot mencancang pada <i>x</i> = 2.</p>`,
    cam: cam('holes', 15.5, { az: -8 }), lit: 'hlHole', look: {}, scene: 'holes',
    fig: "Lubang pada (2, 5/3)",
  },
  {
    kicker: '1.11', title: "Perwakilan setara bagi ungkapan polinomial dan nisbah", sub: "difaktorkan, piawai, dibahagi, dikembangkan",
    body: `
      <p class="lede">Fungsi yang sama boleh ditulis dalam beberapa cara. Setiap bentuk menunjukkan sesuatu yang disembunyikan oleh yang lain.</p>
      <ul class="rules">
        <li><b>Bentuk piawai</b> ${tex.inline("x^3 - 2x^2 - 5x + 6")} menunjukkan sebutan pendahulu (kelakuan hujung) dan pintasan-<i>y</i>, 6.</li>
        <li><b>Bentuk terfaktor</b> ${tex.inline("(x + 2)(x - 1)(x - 3)")} menunjukkan sifar, dan dalam fungsi nisbah, asimptot dan lubang.</li>
      </ul>
      <p><b>Pembahagian panjang polinomial</b> menulis semula fungsi nisbah sebagai polinomial tambah pecahan baki. Bahagikan ${tex.inline("x^2 + x + 1")} dengan ${tex.inline("x - 1")}: <i>x</i>(<i>x</i> − 1) menolak <i>x</i>² − <i>x</i>, meninggalkan 2<i>x</i> + 1; 2(<i>x</i> − 1) menolak 2<i>x</i> − 2, meninggalkan ${M.REM11}.</p>
      <div class="eq">${tex(String.raw`\begin{gathered} x^2 + x + 1 = (x - 1)(x + ${M.Q11[1]}) + ${M.REM11} \\ \frac{x^2 + x + 1}{x - 1} = x + ${M.Q11[1]} + \frac{${M.REM11}}{x - 1} \end{gathered}`)}</div>
      <p>Apabila |<i>x</i>| bertambah, sebutan baki (sela biru) mengecil kepada 0, jadi hasil bahagi <i>y</i> = <i>x</i> + ${M.Q11[1]} ialah asimptot serong. Secara amnya, jika <i>p</i> = <i>q</i>·<i>s</i> + <i>t</i>, maka <i>p</i>/<i>q</i> = <i>s</i> + <i>t</i>/<i>q</i>. Baki 0 bermakna pembahagi ialah faktor.</p>
      <p><b>Teorem binomial</b> mengembangkan ${tex.inline("(a + b)^n")} dengan nombor dalam baris <i>n</i> segi tiga Pascal, setiap satunya hasil tambah dua nombor di atasnya:</p>
      <div class="eq">${tex(String.raw`(a + b)^n = \sum_{k=0}^{n} \binom{n}{k} a^{n-k} b^k`)}</div>
      <p>Baris ${M.BIN11} ialah ${M.PASCAL[M.BIN11].join(', ')}, jadi ${tex.inline(String.raw`(x + ${M.B11})^${M.BIN11} = x^3 + 3x^2(${M.B11}) + 3x(${M.B11})^2 + ${M.B11}^3 = x^3 + ${M.binTerms(M.BIN11, M.B11)[1]}x^2 + ${M.binTerms(M.BIN11, M.B11)[2]}x + ${M.binTerms(M.BIN11, M.B11)[3]}`)}.</p>`,
    cam: cam('equiv', 21, { az: 6, dx: 0.1 }), lit: 'eqGap', look: {}, scene: 'equiv',
    fig: "Pembahagian, dan segi tiga Pascal",
  },
  {
    kicker: '1.12', title: "Penjelmaan fungsi", sub: "anjakan, regangan dan pantulan",
    body: `
      <p class="lede">Fungsi baharu boleh dibina daripada fungsi induk <i>f</i> dengan menganjak dan meregangkan grafnya. Graf merah ialah ${tex.inline(String.raw`g(x) = a\,f\big(b(x - h)\big) + k`)}, dibina daripada ${tex.inline("f(x) = x^3 - 3x")} kelabu pada [−2, 2]; rajah mengubah <i>h</i>, <i>k</i>, <i>a</i> dan <i>b</i> satu demi satu.</p>
      ${rows(['form', "graf bagi <i>f</i> ialah"], [["<i>f</i>(<i>x</i>) + <i>k</i>", "ditranslasi secara mencancang sebanyak <i>k</i> (ke atas jika <i>k</i> &gt; 0)"], ["<i>f</i>(<i>x</i> − <i>h</i>)", "ditranslasi secara mengufuk sebanyak <i>h</i> (ke kanan jika <i>h</i> &gt; 0); <i>f</i>(<i>x</i> + <i>h</i>) menggerakkannya ke kiri"], ["<i>a</i>·<i>f</i>(<i>x</i>)", "dibesarkan secara mencancang sebanyak |<i>a</i>|; dipantulkan pada paksi-<i>x</i> jika <i>a</i> &lt; 0"], ["<i>f</i>(<i>bx</i>)", "dibesarkan secara mengufuk sebanyak 1/|<i>b</i>|; dipantulkan pada paksi-<i>y</i> jika <i>b</i> &lt; 0"]])}
      <p>Perubahan penambahan mentranslasikan; perubahan pendaraban membesarkan. Perubahan di luar <i>f</i> bertindak pada output dan melakukan apa yang dikatakan; perubahan di dalam bertindak pada input dan melakukan sebaliknya: <i>x</i> − ${FIN.h} bergerak ke kanan, dan <i>b</i> = ${FIN.b} memampatkan graf kepada separuh lebarnya.</p>
      <p>Domain dan julat bergerak bersama graf. Pada akhir larian rajah, <i>h</i> = ${FIN.h}, <i>k</i> = ${FIN.k}, <i>a</i> = ${FIN.a}, <i>b</i> = ${FIN.b}:</p>
      <div class="eq">${tex(String.raw`g(x) = ${FIN.a}\,f\big(${FIN.b}(x - ${FIN.h})\big) + ${FIN.k}`)}</div>
      <p>Domain [−2, 2] dimampatkan sebanyak 1/${FIN.b} dan dianjak ${FIN.h}: [${g(DOMF[0])}, ${g(DOMF[1])}]. Julat [−2, 2] diregangkan sebanyak ${FIN.a} dan dianjak ke atas ${FIN.k}: [${g(RANF[0])}, ${g(RANF[1])}]. Palang biru pada paksi menunjukkan kedua-duanya.</p>`,
    cam: cam('transform', 15, { az: -6, dy: 0.2 }), lit: 'tfLive', look: {}, scene: 'transform',
    fig: "g(x) = a·f(b(x − h)) + k",
  },
  {
    kicker: '1.13', title: "Pemilihan model fungsi dan penyataan andaian", sub: "jenis fungsi yang sesuai, dan pada domain yang mana",
    body: `
      <p class="lede">Untuk memodelkan data, pilih jenis fungsi yang corak perubahannya sepadan dengan data, kemudian nyatakan andaian dan domain yang menjadikan model itu bermakna.</p>
      <p>Sebiji bola dilontar ke atas; ketinggiannya diukur setiap saat (data hipotesis):</p>
      ${rows(["<i>t</i> (s)", ...M.T13.map(String)], [["<i>h</i> (m)", ...M.H13.map(h => g(h))], ['change', ...M.D1_13.map(d => g(d))], ["perubahan bagi perubahan", ...M.D2_13.map(d => g(d))]])}
      <p>Beza pertama tidak malar, jadi model linear salah: garis putus-putus melalui dua titik pertama meramalkan ${g(M.lin13(4))} m pada <i>t</i> = 4 berbanding ${g(M.H13[4])} m yang diukur. Beza kedua malar, ${g(M.D2_13[0])}, jadi kuadratik sesuai dengan tepat:</p>
      <div class="eq">${tex(String.raw`h(t) = -5t^2 + 20t + 1`)}</div>
      <ul class="rules">
        <li><b>linear</b>: kadar perubahan yang lebih kurang malar;</li>
        <li><b>kuadratik</b>: kadar yang berubah pada kadar yang lebih kurang malar, atau data yang menaik kemudian menurun secara simetri pada satu nilai ekstrem;</li>
        <li><b>kubik</b> atau lebih tinggi: lebih banyak pusingan, atau kadar yang kadarnya sendiri berubah;</li>
        <li><b>cebis demi cebis</b>: corak berbeza pada bahagian input yang berbeza;</li>
        <li><b>nisbah</b>: kuantiti yang berkadar songsang, atau mendatar menuju suatu nilai.</li>
      </ul>
      <p><b>Andaian.</b> Model ini mengabaikan rintangan udara dan hanya sah semasa bola berada di udara: dari lontaran hingga <i>h</i>(<i>t</i>) = 0, 0 ≤ <i>t</i> ≤ ${f(M.LAND13)}. Di luar domain itu, outputnya (ketinggian negatif) tidak bermakna.</p>`,
    cam: cam('select', 14.5, { az: 6 }), lit: 'selModel', look: {}, scene: 'select',
    fig: "Garis yang gagal, parabola yang sesuai",
  },
  {
    kicker: '1.14', title: "Pembinaan dan penggunaan model fungsi", sub: "daripada satu situasi kepada fungsi, dan kembali",
    body: `
      <p class="lede">Membina model bermaksud menamakan input, menulis output dalam sebutan input itu daripada geometri atau peraturan situasi, dan mencari domain yang dibenarkan oleh situasi. Kemudian model menjawab soalan.</p>
      <p>Potong segi empat sama <i>x</i> × <i>x</i> daripada setiap bucu kepingan ${M.L14} × ${M.W14} inci dan lipat sisinya ke atas. Kotak itu sedalam <i>x</i>, ${M.L14} − 2<i>x</i> panjang dan ${M.W14} − 2<i>x</i> lebar:</p>
      <div class="eq">${tex(String.raw`\begin{gathered} V(x) = x(${M.L14} - 2x)(${M.W14} - 2x) \\ ${M.DOM14[0]} < x < ${M.DOM14[1]} \end{gathered}`)}</div>
      <p>Domain datang daripada situasi: potongan mesti bersaiz positif, dan sisi ${M.W14} inci habis pada <i>x</i> = ${M.DOM14[1]}. Kelakuan lain kubik itu (isi padu negatif selepas itu) berada di luar model.</p>
      <ul class="rules">
        <li><b>Kotak terbesar</b>: daripada graf (atau kalkulator), maksimum ialah pada <i>x</i> ≈ ${f(M.XMAX14)} in, <i>V</i> ≈ ${f(M.VMAX14, 1)} in³.</li>
        <li><b>Kotak ${M.GOAL14} in³</b>: selesaikan <i>V</i>(<i>x</i>) = ${M.GOAL14}. Satu penyelesaian tepat, <i>x</i> = ${g(M.SOL14[0])}: ${g(M.SOL14[0])} · ${M.L14 - 2 * M.SOL14[0]} · ${M.W14 - 2 * M.SOL14[0]} = ${M.GOAL14}. Yang lain ialah <i>x</i> ≈ ${f(M.SOL14[1])}.</li>
      </ul>
      <p>Model lain dibina dengan cara yang sama. Polinomial berdarjah <i>n</i> boleh dipadankan melalui <i>n</i> + 1 titik dengan input berbeza; model nisbah sesuai untuk satu nisbah, seperti kos purata ${tex.inline(String.raw`C(n) = \dfrac{500 + 3n}{n}`)} dolar bagi setiap item, yang asimptot mengufuknya, 3, ialah kos setiap item apabila $500 tetap itu diagihkan secara nipis. Sentiasa laporkan jawapan dalam unit situasi itu, dan semaknya dengan had situasi itu.</p>`,
    cam: cam('model', 18.5, { az: -6, dx: 0.5 }), lit: 'mdBox', look: {}, scene: 'model',
    fig: "Kotak terbuka dan isi padunya",
  },
];

const r = (x, n = 3) => g(x, n);
const sw = s => s.c;
export const PLATES = {
  // opener
  cubic0: { text: "Polinomial berdarjah 3: tiga faktor linear, jadi tiga sifar. Ia naik ke maksimum setempat, turun ke minimum setempat, kemudian naik selama-lamanya.", facts: () => [['p(0)', r(M.p0(0))], ['degree', '3']] },
  zeros0: { text: "Setiap faktor x − a menghasilkan sifar pada x = a. Graf menyilang paksi-x pada setiap satu, kerana setiap satu mempunyai kepelbagaian 1.", facts: () => M.ZEROS0.map(z => [`p(${g(z)})`, '0']) },
  sec0: { text: "Garis yang memotong lengkung pada kedua-dua hujung suatu selang. Kecerunannya, perubahan output dibahagi perubahan input, ialah kadar perubahan purata di situ.", facts: s => { const a = M.sec0(sw(s)), b = a + M.W0; return [['interval', `[${r(a, 2)}, ${r(b, 2)}]`], ['slope', r(M.aroc(M.p0, a, b), 2)]]; } },
  // 1.1
  tdUp: { text: "Tempat f menokok: input yang lebih besar sentiasa memberi output yang lebih besar.", facts: () => [['increasing', `x < ${M.TURN1[0]}, x > ${M.TURN1[1]}`]] },
  tdDown: { text: "Tempat f menyusut: dari (−1, 2) ke bawah hingga (1, −2), input yang lebih besar memberi output yang lebih kecil.", facts: () => [['decreasing', `${M.TURN1[0]} < x < ${M.TURN1[1]}`]] },
  tdPt: { text: "Satu input dan outputnya. Apabila input bergerak ke kanan, perhatikan sama ada output naik atau turun.", facts: s => { const x = M.pt1(sw(s)); return [['x', r(x, 2)], ['f(x)', r(M.f1(x), 2)]]; } },
  // 1.2
  rtCurve: { text: "f(x) = x²/2. Kadar perubahannya pada sebarang x ialah x sendiri, jadi ia semakin curam apabila bergerak ke kanan.", facts: () => [[`f(${M.A2})`, r(M.f2(M.A2))]] },
  rtPoint: { text: "Titik yang kadar perubahannya dikehendaki. Satu titik sahaja tidak menunjukkan perubahan; titik berdekatan menunjukkannya.", facts: () => [['point', `(${M.A2}, ${r(M.f2(M.A2))})`]] },
  rtSec: { text: "Sekan pada [2 − h, 2] dan [2, 2 + h]. Kecerunan kiri sedikit di bawah kadar pada 2, kecerunan kanan sedikit di atas; kedua-duanya menghampiri apabila h mengecil.", facts: s => { const h = M.h2(sw(s)); return [['h', r(h)], ["kecerunan kiri", r(M.aroc(M.f2, M.A2 - h, M.A2))], ["kecerunan kanan", r(M.aroc(M.f2, M.A2, M.A2 + h))]]; } },
  rtTan: { text: "Tangen pada (2, 2), y = 2x − 2. Kecerunannya ialah kadar perubahan pada x = 2.", facts: () => [['slope', `${M.RATE2}`]] },
  // 1.3
  lqLine: { text: "y = 2x + 1. Grafnya ialah garis: kadar perubahan yang sama, 2, di mana-mana.", facts: () => [['slope', `${M.D1L[0]}`]] },
  lqQuad: { text: "y = x² − 4x + 5 = (x − 2)² + 1. Bucunya (2, 1) ialah tempat perubahan berubah daripada negatif kepada positif.", facts: () => [['vertex', '(2, 1)']] },
  lqLSteps: { text: "Setiap larian kelabu ialah 1; setiap kenaikan merah ialah perubahan output. Pada garis lurus, semuanya sama.", facts: () => [['changes', M.D1L.join(', ')]] },
  lqQSteps: { text: "Pada parabola, kenaikan bertambah dengan jumlah yang sama pada setiap langkah: beza kedua malar.", facts: () => [['changes', M.D1Q.map(d => g(d)).join(', ')], ["perubahan bagi perubahan", `${M.D2Q[0]}`]] },
  // 1.4
  p4Curve: { text: "x⁴/4 − 2x² + 1, fungsi genap berdarjah 4. Kedua-dua hujungnya naik, jadi ia mempunyai minimum mutlak tetapi tiada maksimum mutlak.", facts: () => [['degree', '4'], ["pekali pendahulu", '1/4']] },
  p4Ext: { text: "Titik pusingan. Pada setiap satu, kadar perubahan bertukar tanda: positif kepada negatif pada maksimum, negatif kepada positif pada minimum.", facts: () => [["maks setempat", `(${M.MAX4}, ${g(M.VMAX4)})`], ["min mutlak", `(±2, ${g(M.VMIN4)})`]] },
  p4Inf: { text: "Titik lengkok balas. Kadar perubahan berhenti berkurang dan mula bertambah (atau sebaliknya), jadi graf berubah daripada cekung ke bawah kepada cekung ke atas.", facts: () => [['x', `±${r(M.INF4)}`], ['y', r(M.p4(M.INF4))]] },
  p4Tan: { text: "Kecerunan pada titik yang bergerak: positif di mana p menokok, negatif di mana ia menyusut, 0 pada setiap titik pusingan.", facts: s => { const x = M.x4(sw(s)); return [['x', r(x, 2)], ["kadar perubahan", r(M.r4(x), 2)]]; } },
  // 1.5
  cxCurve: { text: "Polinomial berdarjah 5 dengan faktor terakhir x² + q. Pada q = 1 ia ialah contoh halaman ini; grafnya menyentuh paksi pada −2 dan menyilang pada 1.", facts: s => [['q', r(M.q5(sw(s)), 2)], ['degree', `${M.DEG5}`]] },
  cxReal: { text: "Sifar yang tidak pernah bergerak: −2, daripada faktor kuasa dua (menyentuh), dan 1 (menyilang). Ia juga terletak pada paksi nyata satah kompleks.", facts: () => M.REAL5.map(([z, k]) => [`x = ${g(z)}`, `multiplicity ${k}`]) },
  cxPair: { text: "Sifar bagi x² + q. Untuk q < 0 ia nyata dan graf menyilang paksi di situ; untuk q > 0 ia ialah pasangan konjugat, ±i√q, dan graf tidak pernah sampai kepadanya.", facts: s => { const q = M.q5(sw(s)), { real, v } = M.pair5(q); return [['q', r(q, 2)], ['zeros', real ? `±${r(v, 2)}` : `±${r(v, 2)}i`]]; } },
  // 1.6
  endLead: { text: "Sebutan pendahulu −x³. Menzum keluar sebanyak s menukar −x³ kepada −(sx)³/s³ = −x³: ia kelihatan sama pada setiap skala.", facts: () => [["x → ∞", '−∞'], ["x → −∞", '∞']] },
  endP: { text: "Polinomial pada zum semasa. Sebutan yang lebih rendah bertambah lebih perlahan daripada x³, jadi apabila dizum keluar cukup jauh, ia hilang ke dalam sebutan pendahulu.", facts: s => { const z = M.zoom6(sw(s)); return [['window', `|x| ≤ ${r(X6 * z, 1)}`], ["p(x)/(−x³) di tepi", r(M.p6(X6 * z) / M.lead6(X6 * z), 3)]]; } },
  // 1.7
  erLow: { text: "3x/(x² + 1): penyebut membesar lebih pantas daripada pengangka, jadi output mengecil menuju 0 pada kedua-dua hujung.", facts: s => { const x = M.far7(sw(s)); return [['x', `±${r(x, 2)}`], ['r(x)', r(M.r7a(x))]]; } },
  erEq: { text: "(2x² − 1)/(x² + 2): pengangka dan penyebut bertambah pada kadar yang sama, jadi output menghampiri nisbah pekali pendahulu, 2.", facts: s => { const x = M.far7(sw(s)); return [['x', `±${r(x, 2)}`], ['r(x)', r(M.r7b(x))]]; } },
  erSlant: { text: "(x² + x + 1)/(x − 1): pengangka lebih tinggi satu darjah, jadi graf mengikut garis y = x + 2. Ia juga mempunyai asimptot mencancang pada x = 1.", facts: s => { const x = M.far7(sw(s)); return [['r(x) − (x + 2)', r(M.r7c(x) - M.slant11(x))]]; } },
  // 1.8
  r8Sign: { text: "Merah di mana graf berada di atas paksi-x, biru di mana ia berada di bawah. Warna berubah hanya pada sifar atau asimptot.", facts: () => [["r(x) ≥ 0", "x ≤ −2, −1 < x ≤ 1, x > 3"]] },
  r8Curve: { text: "Fungsi nisbah. Apabila difaktorkan, sifar dan asimptotnya boleh dibaca terus.", facts: () => [['zeros', M.ZEROS8.map(z => g(z)).join(', ')], ["bukan dalam domain", M.VA8.map(z => g(z)).join(', ')]] },
  r8VA: { text: "x = −1 dan x = 3 menjadikan penyebut 0 dan bukan pengangka: asimptot mencancang. Darjah yang sama memberi asimptot mengufuk y = 1.", facts: () => [['vertical', "x = −1, x = 3"], ['horizontal', `y = ${M.HA8}`]] },
  r8Zeros: { text: "Sifar, tempat pengangka ialah 0 dan penyebut bukan. Setiap satu mempunyai kepelbagaian 1, jadi graf menyilang paksi di situ.", facts: () => M.ZEROS8.map(z => [`r(${g(z)})`, '0']) },
  r8Probe: { text: "Input ujian yang menyapu. Outputnya mempunyai tanda seluruh selang tempat ia berada.", facts: s => { const x = M.x8(sw(s)), y = M.r8(x); return [['x', r(x, 2)], ['r(x)', Number.isFinite(y) ? r(y, 2) : 'undefined']]; } },
  // 1.9
  vaCurve: { text: "4/((x + 1)(x − 2)²): tidak pernah 0, kerana pengangkanya 4; ia menuju 0 pada kedua-dua hujung.", facts: () => [['r(0)', r(M.r9(0))], ['r(3)', r(M.r9(3))]] },
  vaOdd: { text: "x + 1 bertukar tanda pada −1, jadi output menjunam ke −∞ di kiri dan mendaki ke ∞ di kanan.", facts: s => { const h = M.h9(sw(s)); return [['r(−1 − h)', r(M.r9(-1 - h), 1)], ['r(−1 + h)', r(M.r9(-1 + h), 1)]]; } },
  vaEven: { text: "(x − 2)² positif pada kedua-dua sisi 2, jadi output mendaki ke ∞ pada kedua-dua sisi.", facts: s => { const h = M.h9(sw(s)); return [['r(2 − h)', r(M.r9(2 - h), 1)], ['r(2 + h)', r(M.r9(2 + h), 1)]]; } },
  // 1.10
  hlCurve: { text: "Graf yang sama seperti (x + 3)/(x + 1), dengan satu titik dikeluarkan pada x = 2.", facts: () => [['simplified', "(x + 3)/(x + 1)"]] },
  hlHole: { text: "x − 2 ialah faktor bagi pengangka dan penyebut, sekali setiap satu, jadi ia saling batal. Titik (2, 5/3) hilang: r(2) tidak tertakrif, tetapi hadnya di situ ialah 5/3.", facts: () => [['r(2)', 'undefined'], ['limit', r(M.HOLE10[1])]] },
  hlVA: { text: "x + 1 tidak saling batal: asimptot mencancang pada x = −1. Darjah yang sama: asimptot mengufuk pada y = 1.", facts: () => [['vertical', `x = ${M.VA10}`], ['horizontal', `y = ${M.HA10}`]] },
  hlZero: { text: "Satu-satunya sifar, −3, daripada faktor x + 3 yang tertinggal di atas.", facts: () => [[`r(${M.ZERO10})`, '0']] },
  hlPts: { text: "Titik menghampiri x = 2 dari setiap sisi. Kedua-dua ketinggian menuju 5/3, ketinggian lubang itu.", facts: s => { const h = M.h10(sw(s)); return [['left', r(M.r10(2 - h))], ['right', r(M.r10(2 + h))]]; } },
  // 1.11
  eqCurve: { text: "Fungsi nisbah, dan bentuk terbahaginya: x + 2 tambah pecahan baki yang pudar pada hujung.", facts: () => [['quotient', "x + 2"], ['remainder', `${M.REM11}`]] },
  eqSlant: { text: "Hasil bahagi y = x + 2. Jauh dari x = 1, graf berjalan di sebelahnya: asimptot serong.", facts: () => [['slope', `${M.Q11[0]}`], ['intercept', `${M.Q11[1]}`]] },
  eqGap: { text: "Sela antara lengkung dan garis pada x yang bergerak: tepat sebutan baki 3/(x − 1), mengecil apabila x bertambah.", facts: s => { const x = M.x11(sw(s)); return [['x', r(x, 2)], ["3/(x − 1)", r(M.REM11 / (x - M.D11))]]; } },
  pascal: { text: "Setiap nombor ialah hasil tambah dua nombor di atasnya. Baris n memberi pekali (a + b)ⁿ; baris 3, berwarna merah, memberi (x + 2)³.", facts: () => [["baris 3", M.PASCAL[3].join(' ')], ["baris 4", M.PASCAL[4].join(' ')]] },
  // 1.12
  tfParent: { text: "Fungsi induk x³ − 3x, dikekalkan pada [−2, 2]. Pada domain itu julatnya ialah [−2, 2].", facts: () => [['domain', '[−2, 2]'], ['range', '[−2, 2]']] },
  tfLive: { text: "g(x) = a·f(b(x − h)) + k. Larian ini mengubah h (ke kanan), k (ke atas), a (lebih tinggi), b (lebih sempit), kemudian mengembalikannya.", facts: s => { const p = M.tf12(sw(s)); return [['h', r(p.h, 2)], ['k', r(p.k, 2)], ['a', r(p.a, 2)], ['b', r(p.b, 2)]]; } },
  tfSpans: { text: "Domain g di sepanjang paksi-x dan julatnya di sepanjang paksi-y. h dan b menggerakkan domain; k dan a menggerakkan julat.", facts: s => { const p = M.tf12(sw(s)), d = M.dom12(p), q = M.range12(p); return [['domain', `[${r(d[0], 2)}, ${r(d[1], 2)}]`], ['range', `[${r(q[0], 2)}, ${r(q[1], 2)}]`]]; } },
  // 1.13
  selLine: { text: "h = 15t + 1, melalui dua titik data pertama. Ia mengandaikan kadar perubahan malar, yang tidak ada pada data.", facts: () => [["meramalkan h(4)", `${g(M.lin13(4))} m`], ['measured', `${g(M.H13[4])} m`]] },
  selModel: { text: "h = −5t² + 20t + 1 melalui setiap titik data: beza kedua malar, −10.", facts: () => [['peak', `(2, ${g(M.m13(2))})`], ['lands', `t ≈ ${r(M.LAND13, 2)} s`]] },
  selData: { text: "Ketinggian diukur sekali sesaat (hipotesis). Simetri pada t = 2, dengan satu maksimum: tanda kuadratik.", facts: () => M.T13.map((t, i) => [`t = ${t}`, `${g(M.H13[i])} m`]) },
  selDomain: { text: "Input yang menjadikan model bermakna: dari lontaran, t = 0, hingga pendaratan, tempat h = 0.", facts: () => [['domain', `0 ≤ t ≤ ${r(M.LAND13, 2)}`]] },
  selBall: { text: "Ketinggian bola mengikut model pada masa yang bergerak.", facts: s => { const t = M.t13(sw(s)); return [['t', `${r(t, 2)} s`], ['h', `${r(M.m13(t), 2)} m`]]; } },
  // 1.14
  mdCurve: { text: "V(x) = x(12 − 2x)(8 − 2x), satu kubik, dihadkan kepada domain yang dibenarkan oleh kotak itu, 0 < x < 4.", facts: () => [['V(1)', `${g(M.V14(1))} in³`], ['V(2)', `${g(M.V14(2))} in³`]] },
  mdMax: { text: "Isi padu terbesar, dibaca daripada graf: tempat kadar perubahan V berubah daripada positif kepada negatif.", facts: () => [['x', `≈ ${r(M.XMAX14, 2)} in`], ['V', `≈ ${r(M.VMAX14, 1)} in³`]] },
  mdGoal: { text: `Aras V = ${M.GOAL14}. Ia bertemu graf dua kali dalam domain: dua kotak berbeza memuatkan ${M.GOAL14} in³.`, facts: () => M.SOL14.map(x => ['x', `${r(x, 2)} in`]) },
  mdPt: { text: "Potongan semasa dan isi padu kotak yang dihasilkannya.", facts: s => { const x = M.x14(sw(s)); return [['x', `${r(x, 2)} in`], ['V(x)', `${r(M.V14(x), 1)} in³`]]; } },
  mdBox: { text: "Kotak untuk potongan semasa: sedalam x, sepanjang 12 − 2x, selebar 8 − 2x. Garis luar kelabu ialah kepingan asal; bucu ialah bahagian yang dipotong.", facts: s => { const x = M.x14(sw(s)); return [['depth', `${r(x, 2)} in`], ['base', `${r(M.L14 - 2 * x, 2)} × ${r(M.W14 - 2 * x, 2)} in`], ['volume', `${r(M.V14(x), 1)} in³`]]; } },
};
