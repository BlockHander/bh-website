// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST, live } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 2) => (x < -5e-10 ? '−' : '') + Math.abs(x).toFixed(n);
const ti = s => tex.inline(s), td = s => `<div class="eq">${tex(s)}</div>`;
const al = (...rows) => td(String.raw`\begin{aligned}${rows.join(String.raw`\\`)}\end{aligned}`);   // a working, one step per line
const R = String.raw;
const sums = Object.fromEntries(M.KINDS.map(k => [k, M.sum(k, M.N2)]));
const legs = M.TABLE.t.slice(1).map((t, i) => (t - M.TABLE.t[i]) * (M.TABLE.r[i] + M.TABLE.r[i + 1]) / 2);

export const PAGES = [
  {
    kicker: "Bab 6", title: "Pengamiran", sub: "menjumlahkan kepingan",
    body: `
      <p class="lede">Terbitan membongkar kuantiti yang berubah kepada kadarnya. Kamiran menyatukannya semula: ia menjumlahkan kadar × lebar, kepingan demi kepingan, menjadi jumlah keseluruhan.</p>
      <p>Rajah ini meletakkan segi empat tepat di bawah ${ti(R`y = 1 + \tfrac{x^2}{4}`)} dari ${ti("x = 0")} hingga ${ti('4')}. Setiap satu ialah tinggi darab lebar; bersama-sama, ia hampir memenuhi rantau itu. Dengan ${M.N0} daripadanya hasil tambahnya ${f(M.sum('right', M.N0), 3)}; dengan ${M.NS.at(-1)} ia ialah ${f(M.sum('right', M.NS.at(-1)), 3)}; pada had ia tepat sama dengan luas, ${ti(R`\tfrac{28}{3}`)} ≈ ${f(M.EXACT, 3)}.</p>
      <p>Bab ini: maksud luas di bawah graf kadar; menganggarnya dengan hasil tambah; kamiran tentu sebagai had hasil tambah itu; Teorem Asas, yang menukar luas kepada antiterbitan; dan cara mencari antiterbitan: petua asas, penggantian dan algebra, dan untuk BC, kamiran bahagian, pecahan separa dan kamiran tak wajar.</p>
    `,
    cam: { target: [ST.riemann + 0.3, 0.2, 0], az: -34, el: 16, dist: 25 }, lit: 'slabsR', look: { open: 1 }, scene: 'open',
    fig: "Segi empat tepat mengisi suatu luas",
  },
  {
    kicker: '6.1', title: "Mengumpul perubahan", sub: "kadar × masa, dijumlahkan",
    body: `
      <p class="lede">Apabila kadar adalah malar, perubahan ialah kadar × masa: luas segi empat tepat di bawah graf kadar. Apabila kadar berubah, perubahan masih ialah luas di bawah grafnya.</p>
      <p>Satu zarah bergerak sepanjang garis lurus dengan halaju ${ti(R`v(t) = t(4 - t)`)} m/s selama ${ti(R`0 \le t \le 5`)}. Satu paksi dalam m/s dan satu lagi dalam s, jadi luas dalam meter.</p>
      <table class="data">
        <tr><th>selang</th><th>luas</th><th>makna</th></tr>
        <tr><td>0 hingga 4 s, di atas</td><td>${ti(R`\tfrac{32}{3}`)} ≈ ${f(M.FWD1)}</td><td>${f(M.FWD1)} m ke hadapan</td></tr>
        <tr><td>4 hingga 5 s, di bawah</td><td>${ti(R`\tfrac{7}{3}`)} ≈ ${f(M.BACK1)}</td><td>${f(M.BACK1)} m ke belakang</td></tr>
      </table>
      <p>Luas di bawah paksi dikira sebagai perubahan negatif. <b>Sesaran</b> ialah ${f(M.FWD1)} − ${f(M.BACK1)} = ${f(M.DISP1)} m; <b>jarak yang dilalui</b> mengira kedua-duanya sebagai positif, ${f(M.FWD1)} + ${f(M.BACK1)} = ${f(M.DIST1)} m.</p>
      <p>Titik merah pada garis nombor sentiasa berada pada luas bertanda setakat ini: ia bergerak ke hadapan selagi graf berada di atas paksi dan berpatah balik pada ${ti("t = 4")}, apabila ${ti('v')} bertukar tanda.</p>`,
    cam: { target: [ST.flow + 0.5, -1.3, 0], az: -4, el: 4, dist: 33 }, lit: 'track', look: {}, scene: 'flow',
    fig: "Halaju, dan jarak yang dijumlahkannya",
  },
  {
    kicker: '6.2', title: "Hasil tambah Riemann", sub: "segi empat tepat dan trapezium",
    body: `
      <p class="lede">Untuk menganggar luas, bahagikan ${ti("[a, b]")} kepada beberapa bahagian, letakkan segi empat tepat atau trapezium pada setiap satu, dan tambah luasnya.</p>
      <p>Di bawah ${ti(R`f(x) = 1 + \tfrac{x^2}{4}`)} pada ${ti('[0, 4]')} dengan ${M.N2} bahagian berlebar 1 (luas tepat ${f(M.EXACT, 3)}):</p>
      <table class="data">
        <tr><th>hasil tambah</th><th>tinggi setiap bahagian</th><th>nilai</th><th></th></tr>
        <tr><td>kiri</td><td>${ti('f')} pada hujung kiri</td><td>${f(sums.left)}</td><td>kurang</td></tr>
        <tr><td>kanan</td><td>${ti('f')} pada hujung kanan</td><td>${f(sums.right)}</td><td>lebih</td></tr>
        <tr><td>titik tengah</td><td>${ti('f')} pada tengah</td><td>${f(sums.midpoint)}</td><td>kurang</td></tr>
        <tr><td>trapezium</td><td>kedua-dua hujung, dipurata</td><td>${f(sums.trapezoid)}</td><td>lebih</td></tr>
      </table>
      <p>${ti('f')} adalah <b>menokok</b>, jadi hasil tambah kiri kurang daripada luas sebenar dan hasil tambah kanan melebihinya. Ia <b>cekung ke atas</b>, jadi trapezium berada di atas lengkung dan hasil tambah titik tengah terlalu kecil. (Menyusut, atau cekung ke bawah: sebaliknya.)</p>
      <p>Jadual mungkin mempunyai lebar yang tidak sama: gunakan setiap satu. Air mengalir masuk pada ${ti('R(t)')} L/min:</p>
      <table class="data"><tr><th>${ti('t')} (min)</th>${M.TABLE.t.map(t => `<td>${t}</td>`).join('')}</tr><tr><th>${ti('R(t)')}</th>${M.TABLE.r.map(r => `<td>${r}</td>`).join('')}</tr></table>
      <p>Trapezium berlebar ${M.TABLE.t.slice(1).map((t, i) => t - M.TABLE.t[i]).join(', ')}: ${legs.join(' + ')} = ${f(M.tableSum('trapezoid'), 1)} liter.</p>`,
    cam: { target: [ST.riemann, 0.15, 0], az: -6, el: 4, dist: 22 }, lit: 'slabsR', look: { cyc: 1 }, scene: 'cycle',
    fig: "Kiri, kanan, titik tengah, trapezium",
  },
  {
    kicker: '6.3', title: "Kamiran tentu", sub: "had hasil tambah",
    body: `
      <p class="lede">Lebih banyak bahagian yang lebih nipis memberi anggaran yang lebih baik. Kamiran tentu ialah nilai yang didekati hasil tambah apabila bahagian mengecil kepada sifar.</p>
      <p>Sebagai hasil tambah kanan dalam tatatanda sigma, dengan ${ti(R`\Delta x = \tfrac{b-a}{n}`)} dan ${ti(R`x_i = a + i\,\Delta x`)}:</p>
      ${td(R`\int_a^b f(x)\,dx = \lim_{n\to\infty} \sum_{i=1}^{n} f(x_i)\,\Delta x`)}
      <p>Bagi ${ti('f')} yang selanjar, had wujud, dan hasil tambah kiri, kanan dan titik tengah semuanya mencapainya. Di bawah ${ti(R`1 + \tfrac{x^2}{4}`)} pada ${ti('[0, 4]')}:</p>
      <table class="data"><tr><th>${ti('n')}</th>${[4, 16, 64].map(n => `<td>${n}</td>`).join('')}<td>→ ∞</td></tr>
        <tr><th>hasil tambah kanan</th>${[4, 16, 64].map(n => `<td>${f(M.sum('right', n), 3)}</td>`).join('')}<td>${f(M.EXACT, 3)}</td></tr></table>
      <p>Baca had secara songsang dengan memadankan bahagiannya:</p>
      ${td(R`\lim_{n\to\infty} \sum_{i=1}^{n} \Big(1 + \frac14\Big(\frac{4i}{n}\Big)^2\Big)\frac{4}{n}`)}
      <p>${ti(R`\Delta x = \tfrac4n`)} menyatakan ${ti("b - a = 4")}, dan ${ti(R`x_i = \tfrac{4i}{n}`)} menyatakan ${ti("a = 0")}: ia ialah ${ti(R`\int_0^4 \big(1 + \tfrac{x^2}{4}\big)\,dx`)}. Bermula pada ${ti("a = 1")} sebaliknya, ${ti(R`x_i = 1 + \tfrac{4i}{n}`)}, hasil tambah yang sama ialah ${ti(R`\int_1^5 \big(1 + \tfrac{(x-1)^2}{4}\big)\,dx`)}.</p>`,
    cam: { target: [ST.riemann, 0.15, 0], az: 8, el: 6, dist: 22 }, lit: 'slabsR', look: {}, scene: 'refine',
    fig: "Menggandakan bilangan kepingan",
  },
  {
    kicker: '6.4', title: "Fungsi pengumpulan", sub: "Teorem Asas, bahagian pertama",
    body: `
      <p class="lede">Biarkan had atas bergerak dan kamiran menjadi satu fungsi: luas setakat ini.</p>
      <p>Graf atas ialah ${ti('f')}: separuh bulatan berjejari 2 pada ${ti('[-2, 2]')}, kemudian tembereng ke ${ti('(4, -2)')} dan ${ti('(6, 0)')}. Di bawahnya ialah ${ti(R`g(x) = \int_{-2}^{x} f(t)\,dt`)}.</p>
      <p>Pada jalur ${ti('h')} seterusnya, luas telah bertambah kira-kira ${ti(R`f(x)\,h`)}: ${ti('g')} meningkat pada kadar ${ti('f(x)')}. Itulah <b>Teorem Asas Kalkulus</b>:</p>
      ${td(R`\frac{d}{dx}\int_a^x f(t)\,dt = f(x)`)}
      <p>Jadi ${ti(R`g(2) = 2\pi`)} (separuh cakera) dan ${ti(R`g'(1) = f(1) = \sqrt3`)}; tangen biru kepada ${ti('g')} mempunyai kecerunan ${ti('f(x)')}.</p>
      <p>Dengan fungsi ${ti('u(x)')} sebagai had atas, petua rantai menambah faktor ${ti(R`u'(x)`)}. Bagi ${ti(R`h(x) = \int_{-2}^{x^2} f(t)\,dt`)}:</p>
      ${al(R`h'(x) &= f(x^2)\cdot 2x`, R`h'(1) &= 2f(1) = 2\sqrt3 \approx ${f(M.H1, 3)}`)}`,
    cam: { target: [ST.acc, 0.35, 0], az: -4, el: 3, dist: 35 }, lit: 'tangentG', look: {}, scene: 'acc',
    fig: "Luas setakat ini, dan kecerunannya",
  },
  {
    kicker: '6.5', title: "Membaca fungsi pengumpulan", sub: "apa yang f katakan tentang g",
    body: `
      <p class="lede">Oleh sebab ${ti(R`g' = f`)}, graf ${ti('f')} ialah graf kecerunan ${ti('g')}, dan segala yang dipelajari dalam bab terbitan boleh dibaca daripadanya.</p>
      <table class="data">
        <tr><th>graf ${ti('f')} ialah</th><th>jadi ${ti('g')} ialah</th></tr>
        <tr><td>di atas paksi</td><td>menokok</td></tr>
        <tr><td>melintas dari + ke −</td><td>pada maksimum relatif</td></tr>
        <tr><td>menokok (${ti(R`g'' = f' > 0`)})</td><td>cekung ke atas</td></tr>
        <tr><td>berpatah (maksimum atau minimum ${ti('f')})</td><td>pada titik lengkok balas</td></tr>
      </table>
      <p>Di sini ${ti('g')} menokok pada ${ti('(-2, 2)')} dan menyusut pada ${ti('(2, 6)')}: maksimumnya ialah ${ti(R`g(2) = 2\pi \approx ${f(2 * Math.PI)}`)}. Untuk minimum mutlak, banding hujungnya, ${ti("g(-2) = 0")} dan ${ti(R`g(6) = 2\pi - 4 \approx ${f(M.gS(6))}`)}: ia ialah 0, pada ${ti("x = -2")}.</p>
      <p>${ti('f')} menokok pada ${ti('(-2, 0)')} dan ${ti('(4, 6)')}, tempat ${ti('g')} cekung ke atas, dan menyusut pada ${ti('(0, 4)')}, tempat ia cekung ke bawah. Pusingan ${ti('f')} pada ${ti("x = 0")} dan ${ti('4')} ialah titik lengkok balas ${ti('g')}.</p>`,
    cam: { target: [ST.acc, 0.35, 0], az: 5, el: 3, dist: 35 }, lit: 'features', look: { feat: 1 }, scene: 'acc',
    fig: "Maksimum dan lengkungan",
  },
  {
    kicker: '6.6', title: "Sifat kamiran tentu", sub: "memecah, membalikkan, menskala",
    body: `
      <p class="lede">Kamiran tentu boleh ditambah, diskalakan dan diterbalikkan seperti luas bertanda yang sepatutnya.</p>
      <table class="data">
        <tr><td>${ti(R`\int_a^a f = 0`)}</td><td>tiada lebar, tiada luas</td></tr>
        <tr><td>${ti(R`\int_b^a f = -\int_a^b f`)}</td><td>had yang diterbalikkan menukar tanda</td></tr>
        <tr><td>${ti(R`\int_a^c f + \int_c^b f = \int_a^b f`)}</td><td>bahagian bersebelahan ditambah</td></tr>
        <tr><td>${ti(R`\int_a^b (kf \pm g) = k\!\int_a^b f \pm \int_a^b g`)}</td><td>pemalar dan hasil tambah boleh dikeluarkan</td></tr>
      </table>
      <p>Pembahagian ini berlaku untuk sebarang ${ti('c')}: dalam rajah ${ti('c')} menggelongsor merentas, dan bahagian merah dan biru sentiasa menjumlahkan jumlah yang sama.</p>
      <p>Bagi ${ti('f')} ini, separuh cakera memberi ${ti(R`\int_{-2}^{2} f = 2\pi`)} dan segi tiga di bawah memberi ${ti(R`\int_{2}^{6} f = -\tfrac12(4)(2) = -4`)}, jadi ${ti(R`\int_{-2}^{6} f = 2\pi - 4 \approx ${f(M.intS(-2, 6))}`)} dan ${ti(R`\int_{6}^{2} f = 4`)}. Menskala dan menambah:</p>
      ${al(R`\int_{-2}^{6} (3f + 1)\,dx &= 3(2\pi - 4) + 8`, R`&= 6\pi - 4 \approx ${f(M.SCALED)}`)}
      <p>Pemalar 1 dikamir kepada lebar sela, 8, bukan 1.</p>`,
    cam: { target: [ST.prop + 0.1, -1, 0], az: -3, el: 3, dist: 25 }, lit: 'splitC', look: {}, scene: 'prop',
    fig: "Pecah pada sebarang c",
  },
  {
    kicker: '6.7', title: "Teorem Asas, bahagian kedua", sub: "luas daripada antiterbitan",
    body: `
      <p class="lede">Untuk mencari luas dengan tepat, anda tidak perlukan had hasil tambah: sebarang antiterbitan memadai. Jika ${ti(R`F' = f`)} dan ${ti('f')} selanjar pada ${ti("[a, b]")},</p>
      ${td(R`\int_a^b f(x)\,dx = F(b) - F(a)`)}
      <p>Sebabnya: ${ti(R`G(x) = \int_a^x f`)} ialah satu antiterbitan (bahagian satu), dengan ${ti("G(a) = 0")}; mana-mana yang lain ialah ${ti("G + C")}, dan ${ti('C')} terbatal dalam perbezaan.</p>
      ${al(R`\int_1^2 x^2\,dx &= \Big[\frac{x^3}{3}\Big]_1^2`, R`&= \frac83 - \frac13 = \frac73 \approx ${f(M.FTC7, 3)}`)}
      <p>Dalam rajah, luas merah di bawah ${ti('x^2')} bertambah daripada ${ti("x = 1")}, dan kenaikan merah ${ti('F(b) - F(a)')} di sebelah kanan bertambah bersamanya. Lengkung ${ti(R`\tfrac{x^3}{3} + C`)} turun naik apabila ${ti('C')} berubah; kenaikan itu tidak pernah begitu.</p>
      <p>Dibaca sebaliknya, ini ialah <b>teorem perubahan bersih</b>, ${ti(R`F(b) = F(a) + \int_a^b F'(x)\,dx`)}: jika ${ti(`F(1) = ${M.T7.F1}`)} dan ${ti(R`F'(x) = x^2`)}, maka ${ti(R`F(2) = ${M.T7.F1} + \tfrac73 = \tfrac{22}{3}`)}.</p>`,
    cam: { target: [ST.ftc - 0.4, 0.3, 0], az: -3, el: 3, dist: 25 }, lit: 'rise', look: {}, scene: 'ftc',
    fig: "Luas ialah kenaikan",
  },
  {
    kicker: '6.8', title: "Antiterbitan", sub: "membuat asal terbitan",
    body: `
      <p class="lede">${ti(R`\int f(x)\,dx = F(x) + C`)} bermaksud ${ti(R`F' = f`)}. ${ti("+ C")} adalah penting: setiap anjakan menegak ${ti('F')} mempunyai terbitan yang sama.</p>
      <table class="data">
        <tr><td>${ti(R`\int x^n\,dx = \frac{x^{n+1}}{n+1} + C,\ n \ne -1`)}</td><td>${ti(R`\int \frac1x\,dx = \ln|x| + C`)}</td></tr>
        <tr><td>${ti(R`\int e^x\,dx = e^x + C`)}</td><td>${ti(R`\int a^x\,dx = \frac{a^x}{\ln a} + C`)}</td></tr>
        <tr><td>${ti(R`\int \cos x\,dx = \sin x + C`)}</td><td>${ti(R`\int \sin x\,dx = -\cos x + C`)}</td></tr>
        <tr><td>${ti(R`\int \sec^2 x\,dx = \tan x + C`)}</td><td>${ti(R`\int \sec x\tan x\,dx = \sec x + C`)}</td></tr>
        <tr><td>${ti(R`\int \frac{dx}{1+x^2} = \arctan x + C`)}</td><td>${ti(R`\int \frac{dx}{\sqrt{1-x^2}} = \arcsin x + C`)}</td></tr>
      </table>
      <p>Hasil tambah dan gandaan malar dilakukan sebutan demi sebutan:</p>
      ${td(R`\int (x^2 - 1)\,dx = \frac{x^3}{3} - x + C`)}
      <p>Rajah melukis lima ahli keluarga itu. Pada setiap ${ti('x')} tangen mereka selari, semuanya berkecerunan ${ti("x^2 - 1")}: mereka hanya berbeza ketinggian. Satu fakta lagi memilih satu lengkung: ${ti(`F(0) = ${M.C8}`)} memberi ${ti(`C = ${M.C8}`)}, iaitu yang merah.</p>`,
    cam: { target: [ST.family + 0.2, 0, 0], az: 3, el: 3, dist: 25 }, lit: 'family', look: {}, scene: 'family',
    fig: "Satu kecerunan, banyak ketinggian",
  },
  {
    kicker: '6.9', title: "Penggantian", sub: "petua rantai, dijalankan ke belakang",
    body: `
      <p class="lede">Petua rantai menyatakan ${ti(R`\frac{d}{dx}F(g(x)) = f(g(x))\,g'(x)`)}. Jadi apabila kamiran mempunyai bentuk itu, letakkan ${ti("u = g(x)")} dan ${ti(R`du = g'(x)\,dx`)}:</p>
      ${td(R`\int f(g(x))\,g'(x)\,dx = \int f(u)\,du`)}
      <p>Tukar had juga, daripada nilai ${ti('x')} kepada nilai ${ti('u')}. Dengan ${ti("u = x^2")}:</p>
      ${al(R`&\int_0^{\sqrt{\pi/2}} 2x\cos(x^2)\,dx`, R`&= \int_0^{\pi/2} \cos u\,du`, R`&= \sin\tfrac\pi2 - \sin 0 = 1`)}
      <p>Sebabnya: jalur berlebar ${ti('dx')} pada ${ti('x')} mendarat pada ${ti("u = x^2")} dan diregangkan kepada lebar ${ti(R`du = 2x\,dx`)}. Faktor ${ti('2x')} ialah regangan itu, jadi jalur biru sepadan luasnya dan kawasan merah terisi bersama.</p>
      <p>Pemalar yang tertinggal boleh dibetulkan, ${ti(R`\int x\cos(x^2)\,dx = \tfrac12\sin(x^2) + C`)}; ${ti('x')} yang tertinggal tidak boleh.</p>`,
    cam: { target: [ST.sub + 0.25, -0.1, 0], az: -3, el: 3, dist: 25 }, lit: 'strips', look: {}, scene: 'sub',
    fig: "Luas yang sama, dalam x dan dalam u",
  },
  {
    kicker: '6.10', title: "Pembahagian dan penyempurnaan kuasa dua", sub: "tulis semula, kemudian kamirkan",
    body: `
      <p class="lede">Sesetengah fungsi nisbah tidak sepadan dengan sebarang petua seperti yang tertulis; sedikit algebra dahulu mengubahnya menjadi yang sepadan. <b>Pembahagian panjang</b>, apabila darjah pengangka sekurang-kurangnya sama dengan penyebut:</p>
      ${td(R`\frac{x^2+2x+2}{x+1} = (x + 1) + \frac{1}{x+1}`)}
      ${al(R`&\int_0^2 \frac{x^2+2x+2}{x+1}\,dx`, R`&= \Big[\frac{x^2}{2} + x + \ln|x+1|\Big]_0^2`, R`&= 4 + \ln 3 \approx ${f(M.DIV10, 3)}`)}
      <p>Di atas, lapisan merah di atas ${ti("x + 1")} terangkat: ia ialah ${ti(R`\tfrac{1}{x+1}`)} sahaja.</p>
      <p><b>Penyempurnaan kuasa dua</b>, bagi penyebut kuadratik tanpa punca nyata, kemudian ${ti(R`\int \frac{du}{u^2 + a^2} = \frac1a\arctan\frac ua`)}:</p>
      ${al(R`\int_{-1}^{1} \frac{4\,dx}{(x+1)^2 + 4} &= \Big[2\arctan\frac{x+1}{2}\Big]_{-1}^{1}`, R`&= 2\cdot\frac\pi4 = \frac\pi2`)}
      <p>Di bawah: ${ti(R`\tfrac{4}{x^2+4}`)} menggelongsor ke kiri sebanyak 1 ke atas ${ti(R`\tfrac{4}{x^2+2x+5}`)}. Penyempurnaan kuasa dua ialah satu anjakan.</p>`,
    cam: { target: [ST.div + 0.6, 0.55, 0], az: -3, el: 3, dist: 28 }, lit: 'quotient', look: {}, scene: 'div',
    fig: "Satu hasil bahagi tambah baki; satu anjakan",
  },
  {
    kicker: "6.11 · BC", title: "Pengamiran bahagian", sub: "petua darab, dijalankan ke belakang",
    body: `
      <p class="lede">Petua darab ${ti(R`(uv)' = u'v + uv'`)}, dikamir dan disusun semula, memberi</p>
      ${td(R`\int u\,dv = uv - \int v\,du`)}
      <p>Pilih ${ti('u')} supaya menjadi lebih ringkas apabila dibeza, dan ${ti('dv')} mudah dikamir. Bagi ${ti(R`\int_0^1 xe^x\,dx`)} ambil ${ti("u = x")}, ${ti(R`dv = e^x dx`)}, jadi ${ti("du = dx")}, ${ti(R`v = e^x`)}:</p>
      ${al(R`\int_0^1 x e^x\,dx &= \big[x e^x\big]_0^1 - \int_0^1 e^x\,dx`, R`&= e - (e - 1) = 1`)}
      <p>Rajah memplot ${ti(R`(u, v) = (x, e^x)`)}. Lengkung membahagikan segi empat tepat ${ti('uv')} kepada ${ti(R`\int v\,du`)} di bawah (merah) dan ${ti(R`\int u\,dv`)} di sebelahnya (biru): pada ${ti("x = 1")}, ${ti("(e - 1) + 1 = e")}.</p>
      <p>Pilihan yang sama berfungsi untuk ${ti(R`\int x\cos x\,dx = x\sin x + \cos x + C`)}. Bagi ${ti(R`\int \ln x\,dx`)}, ambil ${ti(R`u = \ln x`)}, ${ti("dv = dx")}.</p>`,
    cam: { target: [ST.parts + 0.15, 0.1, 0], az: -3, el: 3, dist: 22 }, lit: 'rectP', look: {}, scene: 'parts',
    fig: "uv, dipecahkan oleh lengkung",
  },
  {
    kicker: "6.12 · BC", title: "Pecahan separa", sub: "pecahkan, kemudian ambil logaritma",
    body: `
      <p class="lede">Jika penyebut dipecahkan kepada faktor linear yang berbeza, fungsi itu terpecah kepada pecahan ringkas, masing-masing dikamir menjadi log.</p>
      ${al(R`\frac{3}{x(x+3)} &= \frac{A}{x} + \frac{B}{x+3}`, R`3 &= A(x+3) + Bx`)}
      <p>Pilih ${ti('x')} untuk menghapuskan satu sebutan: ${ti("x = 0")} memberi ${ti("3 = 3A")}, jadi ${ti("A = 1")}; ${ti("x = -3")} memberi ${ti("3 = -3B")}, jadi ${ti("B = -1")}.</p>
      ${al(R`&\int_1^3 \Big(\frac1x - \frac{1}{x+3}\Big)dx`, R`&= \Big[\ln\frac{x}{x+3}\Big]_1^3 = \ln\frac12 - \ln\frac14`, R`&= \ln 2 \approx ${f(M.PF12, 3)}`)}
      <p>Dalam rajah, ${ti(R`\tfrac1x`)} merah dan ${ti(R`-\tfrac{1}{x+3}`)} biru bertambah, ketinggian demi ketinggian, kepada lengkung hitam: palang merah naik, palang biru turun semula, dan keduanya berakhir padanya. Kawasan kelabu ialah ${ti(R`\ln 2`)}. (Jika darjah pengangka tidak kurang daripada penyebut, bahagi dahulu.)</p>`,
    cam: { target: [ST.pf + 0.35, 0.3, 0], az: -3, el: 3, dist: 22 }, lit: 'pieceA', look: {}, scene: 'pf',
    fig: "Dua kepingan mudah, satu lengkung",
  },
  {
    kicker: "6.13 · BC", title: "Kamiran tak wajar", sub: "rantau tanpa pengakhiran, luas terhingga?",
    body: `
      <p class="lede">Kamiran ke atas selang tak terhingga, atau bagi fungsi yang menjadi tak terbatas, ditakrifkan sebagai had. Jika had itu wujud, kamiran itu <b>menumpu</b>; jika tidak, ia <b>mencapah</b>.</p>
      ${al(R`\int_1^\infty \frac{dx}{x^2} &= \lim_{b\to\infty}\Big(1 - \frac1b\Big) = 1`, R`\int_1^\infty \frac{dx}{x} &= \lim_{b\to\infty} \ln b = \infty`)}
      <p>Kedua-dua lengkung kelihatan serupa, tetapi dalam rajah bawah luas merah setakat ini mendatar pada 1 manakala luas biru terus meningkat. Pada ${ti(`b = ${M.B13}`)} keduanya ialah ${f(M.area2(M.B13), 3)} dan ${f(M.area1(M.B13), 3)}; ${ti(R`\ln b`)} melepasi sebarang batas, cuma perlahan. Secara amnya ${ti(R`\int_1^\infty x^{-p}\,dx`)} menumpu tepat apabila ${ti("p > 1")}.</p>
      <p>Apabila fungsi tidak terbatas pada satu titik hujung, ambil had di situ:</p>
      ${td(R`\int_0^1 \frac{dx}{\sqrt x} = \lim_{a\to 0^+}\big(2 - 2\sqrt a\big) = 2`)}`,
    cam: { target: [ST.improper + 0.3, -0.45, 0], az: -3, el: 3, dist: 27 }, lit: 'tally', look: {}, scene: 'improper',
    fig: "Satu luas menumpu, satu lagi tidak",
  },
  {
    kicker: '6.14', title: "Memilih teknik", sub: "baca kamiran terlebih dahulu",
    body: `
      <p class="lede">Sebelum mengamir, lihat bentuk kamiran itu; biasanya ia menunjukkan kaedahnya.</p>
      <table class="data">
        <tr><th>kamiran</th><th>kaedah</th><th>antiterbitan</th><th>${ti(R`\int_0^3`)}</th></tr>
        ${M.PICK.map(p => `<tr><td>${ti(p.tex)}</td><td>${p.how}</td><td>${ti(p.anti)}</td><td>${f(p.val, 3)}</td></tr>`).join('')}
      </table>
      <p>Semak mengikut urutan ini: petua asas (selepas dikembangkan, jika perlu); fungsi darab terbitan dalamannya; fungsi nisbah, darjah atas ≥ darjah bawah; penyebut kuadratik tanpa punca nyata; dalam BC, hasil darab jenis yang berbeza, atau penyebut dengan faktor linear yang berbeza.</p>
      <p>Berhati-hati dengan yang hampir serupa: ${ti(R`\frac{2x}{x^2+1}`)} ialah penggantian (satu log), tetapi ${ti(R`\frac{1}{x^2+1}`)} ialah arctan.</p>`,
    cam: { target: [ST.pick + 0.2, 0.4, 0], az: -3, el: 3, dist: 22 }, lit: 'integrand', look: {}, scene: 'pick',
    fig: "Enam kamiran, enam kaedah",
  },
];

const f3 = x => f(x, 3);
export const PLATES = {
  // opener, 6.2, 6.3
  curveR: { text: "Fungsi yang diamirkan, f(x) = 1 + x²/4 pada [0, 4]. Ia menokok dan cekung ke atas di situ, dan ini menentukan hasil tambah yang melebihi nilai sebenar. Luas tepat di bawahnya ialah 28/3.", facts: () => [['f(0), f(4)', '1, 5'], ['antiderivative', "x + x³/12"], ["luas tepat", f3(M.EXACT)]] },
  slabsR: { text: "Setiap papak ialah satu sebutan dalam hasil tambah: tinggi darab lebar Δx. Tingginya diambil dari hujung kiri, hujung kanan atau tengah bahagiannya; trapezium menggunakan kedua-dua hujung. Lebih banyak bahagian, ralat lebih kecil.", facts: s => {
    const k = live.cyc ? M.kindAt(s.c) : 'right', n = live.cyc ? M.N2 : live.open ? M.N0 : M.nAt(s.c), v = M.sum(k, n);
    return [['kind', k], ['n', `${n}`], ["Δx", f3(4 / n)], ['sum', f3(v)], ['exact', f3(M.EXACT)], ['error', f3(v - M.EXACT)]]; } },
  // 6.1
  rate: { text: "Halaju v(t) = t(4 − t) m/s. Di atas paksi zarah bergerak ke hadapan; di bawah, ke belakang. Luas di bawahnya, dengan luas di bawah paksi dikira negatif, ialah sesaran.", facts: () => [["luas 0–4 s", `+${f3(M.FWD1)} m`], ["luas 4–5 s", `−${f3(M.BACK1)} m`], ['displacement', `${f3(M.DISP1)} m`], ['distance', `${f3(M.DIST1)} m`]] },
  now: { text: "Detik yang luasnya telah disapu. Kadar di sini ialah kelajuan luas, dan juga kedudukan, berubah.", facts: s => { const t = M.flowT(s.c); return [['t', `${f(t)} s`], ['v(t)', `${f(M.v1(t))} m/s`], ["luas setakat ini", `${f3(M.X1(t))} m`]]; } },
  track: { text: "Kedudukan zarah: luas bertanda dari 0 hingga sekarang. Ia bergerak ke hadapan selagi v > 0, berhenti pada t = 4 dan kembali.", facts: s => { const t = M.flowT(s.c), x = M.X1(t), d = t <= 4 ? x : M.FWD1 + (M.FWD1 - x); return [['t', `${f(t)} s`], ['position', `${f3(x)} m`], ["jarak setakat ini", `${f3(d)} m`]]; } },
  // 6.4–6.5
  fGraph: { text: "f: separuh bulatan berjejari 2 berpusat di asalan, kemudian satu tembereng dari (2, 0) ke (4, −2) dan satu lagi naik semula ke (6, 0). Luas di atas paksi menambah g; luas di bawah mengurangkannya.", facts: s => { const x = M.accX(s.c); return [['x', f(x)], ['f(x)', f3(M.fS(x))], ["luas di atas", '2π'], ["luas di bawah", '4']]; } },
  gGraph: { text: "g(x) = ∫ f(t) dt dari −2 hingga x, luas bertanda setakat ini. Kelabu ialah keseluruhan graf; merah ialah bahagian yang telah disapu.", facts: s => { const x = M.accX(s.c); return [['x', f(x)], ['g(x)', f3(M.gS(x))], ['g(−2), g(2), g(6)', `0, ${f3(2 * Math.PI)}, ${f3(M.gS(6))}`]]; } },
  tangentG: { text: "Tangen kepada g pada x. Kecerunannya ialah f(x), terus dibaca daripada graf di atas: Teorem Asas Kalkulus, d/dx ∫ f(t) dt = f(x).", facts: s => { const x = M.accX(s.c), h = 1e-4; return [['x', f(x)], ["kecerunan g (berangka)", f3((M.gS(x + h) - M.gS(x - h)) / (2 * h))], ['f(x)', f3(M.fS(x))]]; } },
  features: { text: "g mempunyai maksimum di mana f bertukar daripada positif kepada negatif (x = 2), dan titik lengkok balas di mana f berpatah (x = 0, puncaknya, dan x = 4, titik terendahnya).", facts: () => [['max', `g(2) = 2π ≈ ${f3(2 * Math.PI)}`], ['inflection', `g(0) = π ≈ ${f3(Math.PI)}`], ['inflection', `g(4) = 2π − 2 ≈ ${f3(M.gS(4))}`], ["minimum mutlak", "g(−2) = 0"]] },
  // 6.6
  fProp: { text: "f yang sama: separuh bulatan, kemudian segi tiga di bawah paksi.", facts: () => [["∫ dari −2 hingga 2", `2π ≈ ${f3(2 * Math.PI)}`], ["∫ dari 2 hingga 6", '−4'], ["∫ dari −2 hingga 6", `2π − 4 ≈ ${f3(M.intS(-2, 6))}`]] },
  splitC: { text: "Bahagikan [−2, 6] pada c: kamiran dari −2 hingga c (merah) tambah kamiran dari c hingga 6 (biru) ialah keseluruhannya, walau di mana pun c.", facts: s => { const c = M.propC(s.c), l = M.intS(-2, c), r = M.intS(c, 6); return [['c', f(c)], ["∫ dari −2 hingga c", f3(l)], ["∫ dari c hingga 6", f3(r)], ['sum', f3(l + r)]]; } },
  // 6.7
  fFtc: { text: "f(x) = x². Luas merah bermula dari a = 1 hingga b.", facts: s => { const b = M.ftcB(s.c); return [['b', f(b)], ["luas (Simpson)", f3(M.simpson(M.f7, 1, Math.max(b, 1)))]]; } },
  FFtc: { text: "F(x) = x³/3 + C. Sebarang C memberikan antiterbitan bagi x²; rajah ini terus mengubahnya.", facts: s => [["C sekarang", f(M.ftcC(s.c))], ['F′(x)', 'x²']] },
  rise: { text: "Kenaikan F dari x = a hingga x = b. Ia sama dengan luas di bawah f, dan C, yang menaikkan kedua-dua hujung sama banyak, saling batal.", facts: s => { const b = M.ftcB(s.c), C = M.ftcC(s.c); return [['F(a)', f3(M.F7(1) + C)], ['F(b)', f3(M.F7(b) + C)], ['F(b) − F(a)', f3(M.F7(b) - M.F7(1))], ["pada b = 2", `7/3 ≈ ${f3(M.FTC7)}`]]; } },
  // 6.8
  family: { text: "Antiterbitan bagi x² − 1 berbeza dengan pemalar: setiap satu ialah x³/3 − x yang dianjak ke atas atau ke bawah. Pada sebarang x tangen mereka selari.", facts: s => { const x = M.famX(s.c); return [['x', f(x)], ["kecerunan setiap satu", f3(M.f8(x))], ["C ditunjukkan", '−2, −1, 0, 1, 2']] } },
  picked: { text: "Syarat awal memilih satu ahli: F(0) = 1 memberikan 0 − 0 + C = 1, jadi F(x) = x³/3 − x + 1.", facts: s => { const x = M.famX(s.c); return [['F(x)', "x³/3 − x + 1"], ['F(0)', '1'], [`F(${f(x)})`, f3(M.F8(x) + 1)]]; } },
  // 6.9
  xSide: { text: "Kamiran seperti yang ditulis, dalam x: 2x cos(x²) dari 0 hingga √(π/2).", facts: s => { const x = M.subX(s.c); return [['x', f3(x)], ["luas setakat ini", f3(M.simpson(M.h9, 0, x))]]; } },
  uSide: { text: "Selepas u = x²: cos u dari 0 hingga π/2. Luasnya setakat ini ialah sin u.", facts: s => { const x = M.subX(s.c); return [["u = x²", f3(x * x)], ["luas setakat ini, sin u", f3(Math.sin(x * x))]]; } },
  strips: { text: "Jalur berlebar dx pada x, dan di mana ia jatuh dalam u: pada x², lebar (x + dx)² − x² ≈ 2x dx. Lebih tinggi dan lebih nipis, atau lebih rendah dan lebih lebar: luasnya sama.", facts: s => { const x = M.subX(s.c), x2 = Math.min(x + M.DX9, M.XB9); return [["lebar dalam x", f3(x2 - x)], ["lebar dalam u", f3(x2 * x2 - x * x)], ["luas dalam x", f3(M.simpson(M.h9, x, x2, 40))], ["luas dalam u", f3(Math.sin(x2 * x2) - Math.sin(x * x))]]; } },
  // 6.10
  quotient: { text: "Pembahagian panjang: (x² + 2x + 2) ÷ (x + 1) = x + 1, baki 1. Garis biru ialah hasil bahagi x + 1; lapisan merah ialah 1/(x + 1).", facts: () => [["∫₀² (x + 1)", '4'], ["∫₀² 1/(x + 1)", `ln 3 ≈ ${f3(Math.log(3))}`], ['total', f3(M.DIV10)]] },
  square: { text: "x² + 2x + 5 = (x + 1)² + 4, jadi lengkung itu ialah 4/(u² + 4) yang dianjak ke kiri sebanyak 1, dan dikamirkan menjadi arctan.", facts: s => [["anjakan sekarang", f(M.shift10(s.c))], ["∫ dari −1 hingga 1", `π/2 ≈ ${f3(M.SQV10)}`]] },
  // 6.11
  curveP: { text: "Lengkung yang dijejaki oleh (u, v) = (x, eˣ) apabila x berubah dari 0 hingga 1.", facts: s => { const x = M.partsS(s.c); return [['x', f3(x)], ['u', f3(x)], ['v', f3(Math.exp(x))]]; } },
  rectP: { text: "Segi empat tepat dengan bucu (u, v) mempunyai luas uv. Lengkung itu membahagikannya kepada ∫ v du (merah, di bawah lengkung) dan ∫ u dv (biru, di sebelahnya). Inilah pengamiran bahagian demi bahagian, sebagai gambar.", facts: s => { const x = M.partsS(s.c); return [['uv', f3(x * Math.exp(x))], ["∫ v du", f3(M.vdu(x))], ["∫ u dv", f3(M.udv(x))], ['sum', f3(M.vdu(x) + M.udv(x))]]; } },
  // 6.12
  fPf: { text: "Kamiran 3/(x(x + 3)), hasil tambah dua bahagian. Luas kelabu dari 1 hingga 3 ialah ln 2.", facts: s => { const x = M.pfX(s.c); return [['x', f(x)], ['f(x)', f3(M.f12(x))], ["∫ dari 1 hingga 3", `ln 2 ≈ ${f3(M.PF12)}`]]; } },
  pieceA: { text: "1/x: bahagian A/x dengan A = 1, diperoleh dengan meletakkan x = 0 dalam 3 = A(x + 3) + Bx.", facts: s => { const x = M.pfX(s.c); return [['x', f(x)], ['1/x', f3(M.pA12(x))], ["∫ dari 1 hingga 3", `ln 3 ≈ ${f3(Math.log(3))}`]]; } },
  pieceB: { text: "−1/(x + 3): bahagian B/(x + 3) dengan B = −1, diperoleh dengan meletakkan x = −3.", facts: s => { const x = M.pfX(s.c); return [['x', f(x)], ["−1/(x + 3)", f3(M.pB12(x))], ["∫ dari 1 hingga 3", `−ln (6/4) ≈ ${f3(-Math.log(1.5))}`]]; } },
  // 6.13
  inv1: { text: "y = 1/x. Luas dari 1 hingga b ialah ln b, yang bertambah tanpa batas: ∫ dari 1 hingga ∞ mencapah.", facts: s => { const b = M.impB(s.c); return [['b', f(b)], ['area', f3(M.area1(b))], ["apabila b → ∞", '∞']]; } },
  inv2: { text: "y = 1/x². Luas dari 1 hingga b ialah 1 − 1/b, yang tidak pernah melepasi 1: ∫ dari 1 hingga ∞ menumpu kepada 1.", facts: s => { const b = M.impB(s.c); return [['b', f(b)], ['area', f3(M.area2(b))], ["apabila b → ∞", '1']]; } },
  tally: { text: "Kedua-dua luas sebagai fungsi b. 1 − 1/b menghampiri garis merah pada 1; ln b terus meningkat.", facts: s => { const b = M.impB(s.c); return [['b', f(b)], ["1 − 1/b", f3(M.area2(b))], ["ln b", f3(M.area1(b))], ["pada b = 1000", `${f3(M.area2(1000))}, ${f3(M.area1(1000))}`]]; } },
  // 6.14
  integrand: { text: "Satu kamiran pada satu masa, masing-masing berubah bentuk menjadi yang seterusnya. Luas berlorek ialah kamirannya dari 0 hingga 3.", facts: s => { const p = M.PICK[M.pickAt(s.c).i]; return [['method', p.how], ["∫ dari 0 hingga 3", f3(p.val)]]; } },
};
