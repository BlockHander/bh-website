// The chapter, page by page (AP Calculus AB/BC Unit 8): text on the left; for the figure on the right the camera, the
// lit thing and the scene. Every number comes from model.js.
import * as M from './model.js';
import { tex } from '../engine/tex.js';
import { ST } from './world.js';

const f = (x, n = 3) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const g = (x, n = 3) => +x.toFixed(n);   // plain, for inside tex
const row = (...cells) => `<tr>${cells.map(c => `<td>${c}</td>`).join('')}</tr>`;

export const PAGES = [
  {
    kicker: "Bab 8", title: "Aplikasi pengamiran", sub: "menjumlahkan hirisan",
    body: `
      <p class="lede">Kamiran tentu menjumlahkan hirisan nipis. Ubah apa itu hirisan, dan kamiran yang sama mengukur purata, perubahan bersih, luas, isi padu atau panjang.</p>
      <p>Rajah memutar rantau di antara ${tex.inline(String.raw`y = \sqrt{x}`)} dan ${tex.inline(String.raw`y = x/2`)} mengelilingi garis <i>y</i> = −1. Setiap hirisan pepejal ialah <b>cakera berlubang</b>, iaitu cakera dengan lubang, berketebalan ${tex.inline('dx')}, dengan jejari luar ${tex.inline(String.raw`R = \sqrt{x} + 1`)} dan jejari dalam ${tex.inline(String.raw`r = \tfrac{x}{2} + 1`)}. Jumlahkan semuanya:</p>
      <div class="eq">${tex(String.raw`V = \pi\int_0^4 (R^2 - r^2)\,dx = \frac{16\pi}{3}`)}</div>
      <p>Setiap halaman bab ini menjalankan tiga langkah yang sama:</p>
      <ul class="rules">
        <li>lukis satu hirisan, dan tulis saiznya dalam sebutan <i>x</i> (atau <i>y</i>)</li>
        <li>cari di mana hirisan bermula dan berhenti</li>
        <li>kamirkan saiz sehirisan pada julat itu</li>
      </ul>`,
    cam: { target: [ST.washo + 2, -0.9, 0], az: 26, el: 26, dist: 25 }, lit: 'woSolid', scene: 'washo', look: {},
    fig: "Satu rantau diputar menjadi pepejal",
  },
  {
    kicker: '8.1', title: "Nilai purata", sub: "ketinggian dengan luas yang sama",
    body: `
      <p class="lede"><b>Nilai purata</b> bagi <i>f</i> pada [<i>a</i>, <i>b</i>] ialah tinggi segi empat tepat pada [<i>a</i>, <i>b</i>] yang luasnya sama dengan rantau di bawah <i>f</i>:</p>
      <div class="eq">${tex(String.raw`f_\text{avg} = \frac{1}{b - a}\int_a^b f(x)\,dx`)}</div>
      <p>Untuk ${tex.inline(String.raw`f(x) = \tfrac{x^2}{2} + 1`)} pada [0, 3]: ${tex.inline(String.raw`\int_0^3 f\,dx = \left[\tfrac{x^3}{6} + x\right]_0^3 = ${g(M.AV.int)}`)}, maka ${tex.inline(String.raw`f_\text{avg} = ${g(M.AV.int)}/3 = ${g(M.AV.avg)}`)}.</p>
      <p>Sebabnya: sampel <i>f</i> pada tengah <i>n</i> bahagian sama dan purata kan. Min itu ialah hasil tambah Riemann dibahagi <i>b</i> − <i>a</i>, jadi ia menghampiri rumus kamiran:</p>
      <table class="data"><tr><th><i>n</i></th>${[1, 4, 32].map(n => `<td>${n}</td>`).join('')}</tr><tr><th>min</th>${[1, 4, 32].map(n => `<td>${f(M.sampleMean(n), 4)}</td>`).join('')}</tr></table>
      <p>Oleh sebab <i>f</i> selanjar, ia mencapai puratanya di suatu tempat (Teorem Nilai Min untuk kamiran): ${tex.inline(String.raw`f(c) = ${g(M.AV.avg)}`)} pada ${tex.inline(String.raw`c = \sqrt3 \approx ${g(M.AV.c)}`)}. Jangan keliru dengan <i>kadar perubahan</i> purata, ${tex.inline(String.raw`\frac{f(3) - f(0)}{3} = ${g((M.AV.f(3) - M.AV.f(0)) / 3)}`)}.</p>`,
    cam: { target: [ST.avg + 1.55, 2.75, 0], az: -10, el: 5, dist: 25 }, lit: 'avgLevel', scene: 'avg', look: {},
    fig: "Memurnikan purata dengan lebih banyak sampel",
  },
  {
    kicker: '8.2', title: "Gerakan sepanjang garis", sub: "sesaran dan jumlah jarak",
    body: `
      <p class="lede">Kamirkan halaju untuk mendapat perubahan kedudukan. Kamirkan laju, |<i>v</i>|, untuk mendapat jarak yang dilalui.</p>
      <div class="eq">${tex(String.raw`\begin{aligned}x(t) &= x(0) + \int_0^t v(u)\,du \\ \text{distance} &= \int_a^b |v(t)|\,dt\end{aligned}`)}</div>
      <p>Satu zarah mempunyai ${tex.inline(String.raw`v(t) = t^2 - 4t + 3`)} m/s pada 0 ≤ <i>t</i> ≤ 4, bermula pada <i>x</i> = 0. Nilainya sifar pada <i>t</i> = 1 dan <i>t</i> = 3, di mana zarah berpatah balik. Pecahkan di situ:</p>
      <table class="data">
        <tr><th>sela</th><th>${tex.inline(String.raw`\int v\,dt`)}</th><th>bergerak</th></tr>
        ${row('0 → 1', `+${f(M.px(1) - M.px(0))} m`, 'forward')}
        ${row('1 → 3', `${f(M.px(3) - M.px(1))} m`, 'backward')}
        ${row('3 → 4', `+${f(M.px(4) - M.px(3))} m`, 'forward')}
      </table>
      <p><b>Sesaran</b> ${tex.inline(String.raw`\int_0^4 v\,dt = ${g(M.PV_DISP)}`)} m: bahagian ke belakang membatalkan satu bahagian ke depan. <b>Jarak</b> ${tex.inline(String.raw`\int_0^4 |v|\,dt = ${g(M.PV_DIST)}`)} m: setiap bahagian dikira. Zarah berakhir pada <i>x</i> = ${f(M.px(4))}.</p>
      <p>Perkara yang sama berlaku satu peringkat ke bawah: ${tex.inline(String.raw`v(t) = v(0) + \int_0^t a(u)\,du`)}.</p>`,
    cam: { target: [ST.pva + 2, 1.7, 0], az: 8, el: 5, dist: 24 }, lit: 'vArea', scene: 'pva', look: {},
    fig: "Luas bertanda di bawah v(t)",
  },
  {
    kicker: '8.3', title: "Pengumpulan dalam konteks", sub: "kadar masuk, kadar keluar",
    body: `
      <p class="lede">Satu kuantiti yang bermula pada nilai diketahui dan berubah pada kadar diketahui: nilai awal tambah kamiran kadar.</p>
      <p>Sebuah tangki mengandungi ${M.TK.A0} L pada <i>t</i> = 0. Air mengalir masuk pada ${tex.inline(String.raw`R(t) = 5 + 3\sin(\pi t/4)`)} dan mengalir keluar pada ${tex.inline(String.raw`D(t) = 1 + t`)}, kedua-duanya dalam liter seminit, untuk 0 ≤ <i>t</i> ≤ ${M.TK.T}.</p>
      <div class="eq">${tex(String.raw`A(t) = ${M.TK.A0} + \int_0^t \big(R(s) - D(s)\big)\,ds`)}</div>
      <p>Semak unit: L/min × min = L. Pada <i>t</i> = ${M.TK.T}: ${tex.inline(String.raw`A(${M.TK.T}) = ${M.TK.A0} + 6 + \tfrac{12}{\pi} \approx ${g(M.TK_END, 2)}`)} L.</p>
      <p><b>Bilakah tangki paling penuh?</b> ${tex.inline(String.raw`A'(t) = R(t) - D(t)`)}, yang bernilai sifar pada <i>t</i> = ${M.TK_TMAX} dan berubah daripada + kepada −. Bandingkan dengan hujung-hujungnya:</p>
      <table class="data"><tr><th><i>t</i></th><td>0</td><td>${M.TK_TMAX}</td><td>${M.TK.T}</td></tr><tr><th><i>A</i> (L)</th><td>${f(M.tA(0), 2)}</td><td><b>${f(M.TK_MAX, 2)}</b></td><td>${f(M.TK_END, 2)}</td></tr></table>
      <p>Kawasan biru (masuk melebihi keluar) menambah air; kawasan merah mengurangkannya.</p>`,
    cam: { target: [ST.tank + 3.0, 2.8, 0], az: -6, el: 6, dist: 24 }, lit: 'net', scene: 'tank', look: {},
    fig: "Tangki yang diisi dan dialirkan keluar",
  },
  {
    kicker: '8.4', title: "Luas antara lengkung", sub: "atas tolak bawah, dalam x",
    body: `
      <p class="lede">Hiris rantau kepada jalur menegak. Setiap jalur mempunyai tinggi (atas − bawah) dan lebar ${tex.inline('dx')}; jumlahkannya.</p>
      <div class="eq">${tex(String.raw`A = \int_a^b \big(\text{top}(x) - \text{bottom}(x)\big)\,dx`)}</div>
      <p>${tex.inline(String.raw`y = 4x - x^2`)} dan ${tex.inline(String.raw`y = x^2`)} bertemu di mana ${tex.inline(String.raw`4x - x^2 = x^2`)}: pada <i>x</i> = 0 dan <i>x</i> = 2. Di antaranya, uji <i>x</i> = 1: 3 berbanding 1, jadi ${tex.inline(String.raw`4x - x^2`)} berada di atas.</p>
      <div class="eq">${tex(String.raw`\begin{aligned}A &= \int_0^2 \big[(4x - x^2) - x^2\big]\,dx \\ &= \Big[2x^2 - \tfrac{2}{3}x^3\Big]_0^2 = \frac{8}{3}\end{aligned}`)}</div>
      <p>Atas tolak bawah tidak pernah negatif, maka luasnya juga tidak, walaupun rantau itu menurun di bawah paksi-<i>x</i>. Had datang daripada tempat lengkung bertemu, bukan tempat ia menyilang paksi.</p>`,
    cam: { target: [ST.areax + 1.0, 2.0, 0], az: -8, el: 5, dist: 21 }, lit: 'axStrip', scene: 'areax', look: {},
    fig: "Jalur yang menyapu melintang",
  },
  {
    kicker: '8.5', title: "Luas dalam y", sub: "kanan tolak kiri",
    body: `
      <p class="lede">Apabila lengkung diberi sebagai <i>x</i> dalam sebutan <i>y</i>, hiris secara mengufuk: panjang (kanan − kiri), ketebalan ${tex.inline('dy')}.</p>
      <div class="eq">${tex(String.raw`A = \int_c^d \big(\text{right}(y) - \text{left}(y)\big)\,dy`)}</div>
      <p>${tex.inline(String.raw`x = y^2`)} dan ${tex.inline(String.raw`x = y + 2`)} bertemu di mana ${tex.inline(String.raw`y^2 = y + 2`)}: <i>y</i> = −1 dan <i>y</i> = 2. Garis itu berada di sebelah kanan.</p>
      <div class="eq">${tex(String.raw`\begin{aligned}A &= \int_{-1}^{2} (y + 2 - y^2)\,dy \\ &= \Big[\tfrac{y^2}{2} + 2y - \tfrac{y^3}{3}\Big]_{-1}^{2} = \frac{9}{2}\end{aligned}`)}</div>
      <p>Dalam <i>x</i> ini memerlukan dua kamiran, kerana pinggir bawah berubah pada <i>x</i> = 1 (daripada ${tex.inline(String.raw`-\sqrt{x}`)} kepada garis):</p>
      <div class="eq">${tex(String.raw`\begin{aligned}&\int_0^1 2\sqrt{x}\,dx + \int_1^4 \big(\sqrt{x} - x + 2\big)\,dx \\ &= \tfrac{4}{3} + \tfrac{19}{6} = \tfrac{9}{2}\end{aligned}`)}</div>
      <p>Pilih pemboleh ubah yang jalurnya sentiasa berada di antara dua lengkung yang sama.</p>`,
    cam: { target: [ST.areay + 2.0, 0.5, 0], az: 8, el: 5, dist: 21 }, lit: 'ayStrip', scene: 'areay', look: {},
    fig: "Jalur dalam y",
  },
  {
    kicker: '8.6', title: "Lebih daripada dua persilangan", sub: "pisahkan di tempat lengkung bersilang",
    body: `
      <p class="lede">Jika lengkung bersilang di dalam sela, atas dan bawah bertukar di situ. Pecahkan pada setiap persilangan, atau kamirkan |<i>f</i> − <i>g</i>|.</p>
      <p>${tex.inline(String.raw`f(x) = x^3 - 3x`)} dan ${tex.inline(String.raw`g(x) = x`)} bertemu di mana ${tex.inline(String.raw`x^3 - 4x = 0`)}: <i>x</i> = −2, 0, 2. Pada [−2, 0], <i>f</i> berada di atas (pada <i>x</i> = −1: 2 berbanding −1); pada [0, 2], <i>g</i> yang di atas.</p>
      <div class="eq">${tex(String.raw`\begin{aligned}A &= \int_{-2}^{0} (x^3 - 4x)\,dx \\ &\quad + \int_0^2 (4x - x^3)\,dx \\ &= ${M.MX.left} + ${M.MX.right} = ${M.MX.area}\end{aligned}`)}</div>
      <p>Tanpa memecahkan, kedua-dua bahagian saling membatalkan:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\int_{-2}^{2} \big(f - g\big)\,dx &= ${M.MX.signed} \\ \int_{-2}^{2} |f - g|\,dx &= ${M.MX.area}\end{aligned}`)}</div>
      <p>Pada kalkulator, kamirkan nilai mutlak; secara manual, cari setiap persilangan dahulu.</p>`,
    cam: { target: [ST.multi, 0, 0], az: -6, el: 5, dist: 23 }, lit: 'mRegions', scene: 'multi', look: {},
    fig: "Dua bahagian yang saling membatalkan",
  },
  {
    kicker: '8.7', title: "Keratan rentas: segi empat sama dan segi empat tepat", sub: "papak yang berdiri di atas tapak",
    body: `
      <p class="lede">Pepejal yang hirisannya mempunyai luas diketahui <i>A</i>(<i>x</i>) mempunyai isi padu ${tex.inline(String.raw`V = \int_a^b A(x)\,dx`)}: setiap papak ialah luas × ketebalan.</p>
      <p>Tapaknya ialah rantau di bawah ${tex.inline(String.raw`y = 2 - \tfrac{x^2}{2}`)}, di atas paksi-<i>x</i>. Hirisan berserenjang dengan paksi-<i>x</i> ialah <b>segi empat sama</b> yang berdiri di atas tapak, jadi setiap sisi ialah lebar tapak di situ, ${tex.inline(String.raw`s(x) = 2 - \tfrac{x^2}{2}`)}.</p>
      <div class="eq">${tex(String.raw`\begin{aligned}V &= \int_{-2}^{2} \Big(2 - \frac{x^2}{2}\Big)^2 dx \\ &= \frac{128}{15} \approx ${g(M.CS.square)}\end{aligned}`)}</div>
      <p>Untuk <b>segi empat tepat</b> yang tingginya separuh daripada tapak, ${tex.inline(String.raw`A = s \cdot \tfrac{s}{2}`)} dan ${tex.inline(String.raw`V = \tfrac{64}{15} \approx ${g(M.CS.rect)}`)}.</p>
      <p>Sisi ialah jarak merentasi tapak (atas − bawah), bukan tinggi di atas lantai.</p>`,
    cam: { target: [ST.squares, 0.9, -1.0], az: 28, el: 26, dist: 21 }, lit: 'sqSlabs', scene: 'squares', look: {},
    fig: "Papak segi empat sama pada tapak",
  },
  {
    kicker: '8.8', title: "Keratan rentas: segi tiga dan semibulatan", sub: "tapak yang sama, bentuk lain",
    body: `
      <p class="lede">Hanya rumus luas yang berubah. Tulis dalam sebutan sisi <i>s</i>(<i>x</i>) merentasi tapak, kemudian kamirkan.</p>
      <table class="data">
        <tr><th>keratan rentas</th><th>luas</th><th><i>V</i> pada tapak ini</th></tr>
        ${row("segi empat sama, sisi <i>s</i>", tex.inline('s^2'), f(M.CS.square))}
        ${row("segi tiga sama sisi, sisi <i>s</i>", tex.inline(String.raw`\tfrac{\sqrt3}{4}s^2`), f(M.CS.tri))}
        ${row("segi tiga bersudut tegak sama kaki, kaki <i>s</i>", tex.inline(String.raw`\tfrac12 s^2`), f(M.CS.isoRight))}
        ${row("semibulatan, diameter <i>s</i>", tex.inline(String.raw`\tfrac{\pi}{8}s^2`), f(M.CS.semi))}
      </table>
      <p>Tapak sama seperti tadi, ${tex.inline(String.raw`s(x) = 2 - \tfrac{x^2}{2}`)}, jadi setiap isi padu ialah faktor darab ${tex.inline(String.raw`\int_{-2}^{2} s^2\,dx = \tfrac{128}{15}`)}:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}V_\triangle &= \frac{\sqrt3}{4}\cdot\frac{128}{15} \approx ${g(M.CS.tri)} \\ V_\text{semi} &= \frac{\pi}{8}\cdot\frac{128}{15} = \frac{16\pi}{15} \approx ${g(M.CS.semi)}\end{aligned}`)}</div>
      <p>Semibulatan berdiameter <i>s</i> berjejari <i>s</i>/2, jadi luasnya ${tex.inline(String.raw`\tfrac12\pi(s/2)^2`)}. Menggunakan <i>s</i> sebagai jejari ialah kesilapan biasa.</p>`,
    cam: { target: [ST.tri, 0.7, -1.8], az: 70, el: 22, dist: 27 }, lit: 'triSlice', scene: 'tri', look: {},
    fig: "Segi tiga dan separuh bulatan",
  },
  {
    kicker: '8.9', title: "Kaedah cakera", sub: "memutar satu rantau pada paksi",
    body: `
      <p class="lede">Putar rantau mengelilingi paksi yang disentuhnya sepanjang panjangnya. Setiap hirisan berserenjang dengan paksi ialah sebuah <b>cakera</b> berluas ${tex.inline(String.raw`\pi R^2`)}.</p>
      <div class="eq">${tex(String.raw`V = \pi\int_a^b R(x)^2\,dx`)}</div>
      <p>Rantau di bawah ${tex.inline(String.raw`y = \sqrt{x}`)}, 0 ≤ <i>x</i> ≤ 4, diputar mengelilingi paksi-<i>x</i>: jejari pada <i>x</i> ialah tinggi lengkung, ${tex.inline(String.raw`R = \sqrt{x}`)}.</p>
      <div class="eq">${tex(String.raw`\begin{aligned}V &= \pi\int_0^4 (\sqrt{x})^2\,dx = \pi\int_0^4 x\,dx \\ &= 8\pi \approx ${g(M.DX.vol)}\end{aligned}`)}</div>
      <p><b>Mengelilingi paksi-<i>y</i></b>, hiris secara mengufuk dan kamirkan dalam <i>y</i>. Rantau di antara ${tex.inline(String.raw`x = y^2`)} dan paksi-<i>y</i>, 0 ≤ <i>y</i> ≤ 2, menghasilkan cakera berjejari ${tex.inline('y^2')}: ${tex.inline(String.raw`\pi\int_0^2 y^4\,dy = \tfrac{32\pi}{5} \approx ${g(M.DX.yAxis)}`)}.</p>
      <p>Hirisan sentiasa berserenjang dengan paksi, jadi anda mengamir sepanjangnya.</p>`,
    cam: { target: [ST.discx + 2.0, 0, 0], az: 32, el: 18, dist: 22 }, lit: 'dxSolid', scene: 'discx', look: {},
    fig: "Cakera pada paksi-x",
  },
  {
    kicker: '8.10', title: "Cakera pada paksi lain", sub: "jejari ialah jarak ke paksi",
    body: `      <p class="lede">Bagi sebarang paksi, jejari ialah jarak dari paksi ke lengkung: ${tex.inline(String.raw`|f(x) - k|`)} untuk garis <i>y</i> = <i>k</i>, ${tex.inline(String.raw`|h - x(y)|`)} untuk <i>x</i> = <i>h</i>.</p>
      <p>Putarkan rantau yang sama (di bawah ${tex.inline(String.raw`y = \sqrt{x}`)}, 0 ≤ <i>x</i> ≤ 4) mengelilingi garis tegak <i>x</i> = 4. Hirisan adalah mengufuk, jadi kamirkan dalam <i>y</i> dari 0 hingga 2. Pada ketinggian <i>y</i>, rantau itu terbentang dari lengkung, ${tex.inline(String.raw`x = y^2`)}, ke paksi, <i>x</i> = 4:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}R(y) &= 4 - y^2 \\ V &= \pi\int_0^2 (4 - y^2)^2\,dy = \frac{256\pi}{15}\end{aligned}`)}</div>
      <p>Rantau itu menyentuh paksi sepanjang seluruh tepinya (<i>x</i> = 4, 0 ≤ <i>y</i> ≤ 2), jadi tiada lubang: cakera, bukan sesendal.</p>
      <p>Tulis jejari sebagai (lebih jauh) − (lebih dekat) supaya hasilnya positif; penyegian menyembunyikan kesilapan tanda, tetapi tidak jarak yang salah.</p>`,
    cam: { target: [ST.discv, 1.0, 0], az: 24, el: 22, dist: 24 }, lit: 'dvSolid', scene: 'discv', look: {},
    fig: "Cakera pada x = 4",
  },
  {
    kicker: '8.11', title: "Kaedah gelang", sub: "cakera yang berlubang",
    body: `      <p class="lede">Apabila rantau tidak menyentuh paksi, setiap hirisan ialah <b>sesendal</b>: cakera luar ditolak cakera dalam.</p>
      <div class="eq">${tex(String.raw`V = \pi\int_a^b \big(R(x)^2 - r(x)^2\big)\,dx`)}</div>
      <p>Rantau di antara ${tex.inline(String.raw`y = \sqrt{x}`)} dan ${tex.inline(String.raw`y = x/2`)} (bertemu pada <i>x</i> = 0 dan 4), mengelilingi paksi-<i>x</i>. Jejari luar ialah lengkung yang lebih jauh, ${tex.inline(String.raw`R = \sqrt{x}`)}; jejari dalam ialah yang lebih dekat, ${tex.inline(String.raw`r = x/2`)}.</p>
      <div class="eq">${tex(String.raw`\begin{aligned}V &= \pi\int_0^4 \Big(x - \frac{x^2}{4}\Big)dx \\ &= \pi\Big(8 - \frac{16}{3}\Big) = \frac{8\pi}{3}\end{aligned}`)}</div>
      <p>Segikan setiap jejari, kemudian tolak. ${tex.inline(String.raw`\pi\int (R - r)^2\,dx`)} memberikan ${f(M.WX.minusSquared)}, iaitu isi padu pepejal yang lain.</p>`,
    cam: { target: [ST.washx + 2.0, 0, 0], az: 30, el: 16, dist: 22 }, lit: 'wxWasher', scene: 'washx', look: {},
    fig: "Gelang pada paksi-x",
  },
  {
    kicker: '8.12', title: "Gelang pada paksi lain", sub: "ukur setiap jejari dari paksi",
    body: `      <p class="lede">Ukur kedua-dua jejari dari paksi putaran, bukan dari paksi-<i>x</i>.</p>
      <p>Rantau yang sama, diputarkan mengelilingi <i>y</i> = −1. Garis itu berada di bawah rantau, jadi tambah 1 pada setiap ketinggian:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}R &= \sqrt{x} - (-1) = \sqrt{x} + 1 \\ r &= \tfrac{x}{2} + 1\end{aligned}`)}</div>
      <div class="eq">${tex(String.raw`\begin{aligned}V &= \pi\int_0^4 \big[R^2 - r^2\big]\,dx \\ &= \pi\int_0^4 \Big(2\sqrt{x} - \frac{x^2}{4}\Big)dx = \frac{16\pi}{3}\end{aligned}`)}</div>
      <p>Dua kali ganda isi padu sesendal mengelilingi paksi-<i>x</i>: lubang dan cincin kedua-duanya membesar.</p>
      <p>Mengelilingi <i>y</i> = 2, di atas rantau, peranan bertukar. Garis <i>y</i> = <i>x</i>/2 kini lebih jauh: ${tex.inline(String.raw`R = 2 - \tfrac{x}{2}`)}, ${tex.inline(String.raw`r = 2 - \sqrt{x}`)}, dan ${tex.inline(String.raw`V = \tfrac{8\pi}{3}`)}.</p>`,
    cam: { target: [ST.washo + 2.0, -1.0, 0], az: 30, el: 14, dist: 27 }, lit: 'woSolid', scene: 'washo', look: {},
    fig: "Gelang pada y = −1",
  },
  {
    kicker: "8.13 · BC", title: "Panjang lengkok", sub: "dan jarak yang dilalui",
    body: `      <p class="lede">Sekeping pendek lengkung hampir lurus: ${tex.inline(String.raw`\sqrt{dx^2 + dy^2} = \sqrt{1 + f'(x)^2}\,dx`)}. Tambahkan kepingan itu:</p>
      <div class="eq">${tex(String.raw`L = \int_a^b \sqrt{1 + \big(f'(x)\big)^2}\,dx`)}</div>
      <p>Untuk ${tex.inline(String.raw`y = \tfrac23 x^{3/2}`)} pada [0, 3], ${tex.inline(String.raw`f'(x) = \sqrt{x}`)}:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}L &= \int_0^3 \sqrt{1 + x}\,dx \\ &= \tfrac23 (1 + x)^{3/2}\Big|_0^3 = \frac{14}{3} \approx ${g(M.AL.len)}\end{aligned}`)}</div>
      <p>Perentas dari bawah: setiap poligon lebih pendek daripada lengkung, dan semakin menghampirinya.</p>
      <table class="data"><tr><th>perentas</th>${[1, 4, 16].map(n => `<td>${n}</td>`).join('')}</tr><tr><th>panjang</th>${[1, 4, 16].map(n => `<td>${f(M.chordLen(n))}</td>`).join('')}</tr></table>
      <p>Zarah pada ${tex.inline(String.raw`(x(t), y(t))`)} bergerak sejauh ${tex.inline(String.raw`\int_a^b \sqrt{x'(t)^2 + y'(t)^2}\,dt`)}, kamiran lajunya. Dengan <i>x</i> = <i>t</i>, ${tex.inline(String.raw`y = \tfrac23 t^{3/2}`)}, lajunya ialah ${tex.inline(String.raw`\sqrt{1 + t}`)} dan ia bergerak sejauh ${g(M.AL.len)} yang sama pada <i>t</i> = 3.</p>`,
    cam: { target: [ST.arc + 1.5, 1.8, 0], az: -8, el: 5, dist: 21 }, lit: 'arcChords', scene: 'arc', look: {},
    fig: "Perentas menghampiri lengkung",
  },
];

// ---------- breakdowns: the facts read the live clock (s.c) ----------
const p = M.revPhase;
const slideX = (c, a, b) => { const u = p(c).slide; return u < 0 ? null : a + u * (b - a); };
export const PLATES = {
  avgCurve: { text: "Fungsi yang dipurata, dan luas di bawahnya pada [0, 3], 7.5.", facts: () => [['f(x)', "x²/2 + 1"], ["∫₀³ f dx", f(M.AV.int)], ["b − a", '3']] },
  avgSamples: { text: "f disampel pada tengah n bahagian sama. Min sampel ialah (1/n)Σf(xᵢ) = (1/(b − a))Σf(xᵢ)Δx: hasil tambah Riemann ke atas lebar.", facts: s => { const n = M.avgN(s.c); return [['n', `${n}`], ["Δx", f(3 / n, 4)], ["min sampel", f(M.sampleMean(n), 4)]]; } },
  avgLevel: { text: "Garis merah ialah min sampel; ia menghampiri nilai purata, 2.5. Titik itu ialah tempat f mencapainya, x = c.", facts: s => [["min sekarang", f(M.sampleMean(M.avgN(s.c)), 4)], ['f_avg', f(M.AV.avg)], ['c', `√3 ≈ ${f(M.AV.c)}`]] },
  vGraph: { text: "v(t) = t² − 4t + 3: positif (bergerak ke hadapan) sebelum t = 1 dan selepas t = 3, negatif di antaranya.", facts: s => { const t = M.pvTime(s.c); return [['t', f(t, 2)], ['v(t)', `${f(M.pv(t))} m/s`], ['a(t) = v′(t)', `${f(M.pa(t))} m/s²`]]; } },
  vArea: { text: "Luas di atas paksi mewakili gerakan ke hadapan, luas di bawah gerakan ke belakang. Bertanda, ia memberi sesaran; semua dikira positif, jarak.", facts: s => { const t = M.pvTime(s.c); return [["∫₀ᵗ v dt", `${f(M.px(t) - M.px(0))} m`], ["∫₀ᵗ |v| dt", `${f(M.pdist(t))} m`]]; } },
  particle: { text: "Kedudukan zarah ialah x(0) tambah luas bertanda setakat ini. Ia berpatah balik apabila v = 0.", facts: s => { const t = M.pvTime(s.c); return [['x(t)', `${f(M.px(t))} m`], ['direction', M.pv(t) > 1e-9 ? 'forward' : M.pv(t) < -1e-9 ? 'backward' : 'turning']]; } },
  rates: { text: "Dua kadar dalam liter seminit. Apabila bersilang (t = 4), jumlah berhenti meningkat dan mula menurun.", facts: s => { const t = M.tkTime(s.c); return [['t', `${f(t, 2)} min`], ['R(t)', `${f(M.tR(t))} L/min`], ['D(t)', `${f(M.tD(t))} L/min`]]; } },
  net: { text: "Luas di antara lengkung ialah perubahan bersih air: biru apabila R > D (perolehan), merah apabila D > R (kehilangan).", facts: s => { const t = M.tkTime(s.c); return [["∫₀ᵗ (R − D) ds", `${f(M.tA(t) - M.TK.A0)} L`]]; } },
  tank: { text: "Jumlah = jumlah awal + perubahan bersih. Paling penuh pada t = 4, apabila R − D berubah daripada positif kepada negatif.", facts: s => { const t = M.tkTime(s.c); return [['A(t)', `${f(M.tA(t), 2)} L`], ["A′(t) = R − D", `${f(M.tR(t) - M.tD(t))} L/min`], ['max', `${f(M.TK_MAX, 2)} L pada t = 4`]]; } },
  axCurves: { text: "Atas y = 4x − x², bawah y = x². Keduanya bertemu pada x = 0 dan x = 2, iaitu had.", facts: () => [['meet', "x = 0, 2"], ["atas − bawah", "4x − 2x²"]] },
  axRegion: { text: "Luas setakat ini ialah kamiran atas − bawah dari 0 hingga x.", facts: s => { const x = M.axX(s.c); return [['x', f(x)], ["luas setakat ini", f(2 * x * x - 2 / 3 * x ** 3)], ['whole', `8/3 ≈ ${f(M.AX.area)}`]]; } },
  axStrip: { text: "Satu jalur tegak: tinggi atas − bawah, lebar dx. Luasnya ialah (f − g) dx.", facts: s => { const x = M.axX(s.c); return [['x', f(x)], ['height', f(M.AX.f(x) - M.AX.g(x))]]; } },
  ayCurves: { text: "x = y² terbuka ke kanan; garis x = y + 2 berada di sebelah kanannya antara y = −1 dan y = 2.", facts: () => [['meet', '(1, −1), (4, 2)'], ["kanan − kiri", "y + 2 − y²"]] },
  ayRegion: { text: "Dijumlahkan dalam y, satu kamiran sudah cukup. Dalam x, perlu dua, dipisahkan pada x = 1.", facts: s => { const y = M.ayY(s.c), F = u => u * u / 2 + 2 * u - u ** 3 / 3; return [['y', f(y)], ["luas setakat ini", f(F(y) - F(-1))], ['whole', '9/2']]; } },
  ayStrip: { text: "Satu jalur mengufuk: panjang kanan − kiri, ketebalan dy.", facts: s => { const y = M.ayY(s.c); return [['y', f(y)], ['length', f(M.AY.right(y) - M.AY.left(y))]]; } },
  mCurves: { text: "f(x) = x³ − 3x dan g(x) = x bersilang tiga kali: x = −2, 0, 2.", facts: () => [["f − g", "x³ − 4x"], ['crossings', '−2, 0, 2']] },
  mRegions: { text: "Merah: f di atas. Biru: g di atas. Kamiran bertanda f − g menganggap biru negatif, jadi keduanya saling membatalkan.", facts: s => { const x = M.mxX(s.c); return [['x', f(x)], ["∫(f − g) dx setakat ini", f(M.mxSigned(x))], ["∫|f − g| dx setakat ini", f(M.mxAbs(x))]]; } },
  mStrip: { text: "Jalur sentiasa terbentang dari lengkung bawah ke lengkung atas, yang mana pun ia.", facts: s => { const x = M.mxX(s.c); return [['x', f(x)], ["di atas", M.MX.f(x) > M.MX.g(x) ? 'f' : 'g'], ["|f − g|", f(Math.abs(M.MX.f(x) - M.MX.g(x)))]]; } },
  sqBase: { text: "Tapak terletak di lantai: rantau di antara y = 2 − x²/2 dan paksi-x. Lebarnya pada x ialah sisi segi empat sama di situ.", facts: () => [['s(x)', "2 − x²/2"], ['from', "x = −2 hingga 2"]] },
  sqSlabs: { text: "Papak berketebalan dx dan isi padu s² dx. Dalam had, hasil tambahnya ialah kamiran.", facts: () => [["papak dipaparkan", `${M.CS.n}`], ["V = ∫ s² dx", `128/15 ≈ ${f(M.CS.square)}`]] },
  sqSlice: { text: "Keratan rentas pada x: segi empat sama bersisi s(x).", facts: s => { const x = M.csX(s.c), q = M.CS.s(x); return [['x', f(x)], ['s(x)', f(q)], ["A(x) = s²", f(q * q)]]; } },
  triSolid: { text: "Segi tiga sama sisi tegak di atas tapak: luas (√3/4)s².", facts: () => [['V', f(M.CS.tri)]] },
  semiSolid: { text: "Separuh bulatan tegak di atas tapak, diameter s: jejari s/2, luas (π/8)s².", facts: () => [['V', `16π/15 ≈ ${f(M.CS.semi)}`]] },
  triSlice: { text: "Lebar s(x) yang sama pada x yang sama, dengan dua bentuk berbeza di atasnya.", facts: s => { const x = M.csX(s.c), q = M.CS.s(x); return [['s(x)', f(q)], ['triangle', f(Math.sqrt(3) / 4 * q * q)], ['semicircle', f(Math.PI / 8 * q * q)]]; } },
  dxSolid: { text: "Rantau diputarkan satu pusingan penuh mengelilingi paksi-x. Isi padunya ialah π∫R² dx dengan R = √x.", facts: () => [['V', `8π ≈ ${f(M.DX.vol)}`]] },
  dxRegion: { text: "Rantau di bawah y = √x dari 0 hingga 4. Ia menyentuh paksi sepanjang panjangnya, jadi hirisan ialah cakera penuh.", facts: () => [['area', `16/3 ≈ ${f(16 / 3)}`]] },
  dxDisc: { text: "Cakera pada x: jejari √x, luas πx, isi padu πx dx.", facts: s => { const x = slideX(s.c, 0.06, 3.94); return x === null ? [['disc', "menunggu putaran selesai"]] : [['x', f(x)], ["R = √x", f(Math.sqrt(x))], ['πR²', f(Math.PI * x)]]; } },
  dvSolid: { text: "Rantau diputarkan mengelilingi garis x = 4. Hirisan serenjang dengannya adalah mengufuk, jadi kamirkan dalam y.", facts: () => [['V', `256π/15 ≈ ${f(M.DV.vol)}`]] },
  dvRegion: { text: "Rantau yang sama, di bawah y = √x. Dalam sebutan y, ia terbentang dari x = y² hingga x = 4.", facts: () => [['y', "0 hingga 2"]] },
  dvDisc: { text: "Cakera mengufuk pada ketinggian y: jejarinya ialah jarak dari paksi x = 4 ke lengkung x = y².", facts: s => { const y = slideX(s.c, 0.05, 1.95); return y === null ? [['disc', "menunggu putaran selesai"]] : [['y', f(y)], ["R = 4 − y²", f(4 - y * y)], ['πR²', f(Math.PI * (4 - y * y) ** 2)]]; } },
  wxSolid: { text: "Rantau di antara √x dan x/2 diputarkan mengelilingi paksi-x: sebuah mangkuk dengan kon dikeluarkan.", facts: () => [['V', `8π/3 ≈ ${f(M.WX.vol)}`], ["bukan π∫(R − r)²", f(M.WX.minusSquared)]] },
  wxRegion: { text: "Di antara y = √x (lebih jauh dari paksi) dan y = x/2 (lebih dekat). Keduanya bertemu pada x = 0 dan x = 4.", facts: () => [['area', `4/3 ≈ ${f(4 / 3)}`]] },
  wxWasher: { text: "Sesendal pada x: jejari luar √x, jejari dalam x/2. Luas π(R² − r²).", facts: s => { const x = slideX(s.c, 0.15, 3.85); return x === null ? [['washer', "menunggu putaran selesai"]] : [['x', f(x)], ["R, r", `${f(Math.sqrt(x))}, ${f(x / 2)}`], ["π(R² − r²)", f(Math.PI * (x - x * x / 4))]]; } },
  woSolid: { text: "Rantau yang sama mengelilingi y = −1 (garis merah). Kedua-dua jejari diukur dari garis itu.", facts: () => [['V', `16π/3 ≈ ${f(M.WO.vol)}`]] },
  woRegion: { text: "Rantau yang sama seperti halaman lepas; hanya paksi yang berubah.", facts: () => [['axis', "y = −1"]] },
  woWasher: { text: "Sesendal pada x: jejari luar √x + 1, jejari dalam x/2 + 1.", facts: s => { const x = slideX(s.c, 0.15, 3.85); return x === null ? [['washer', "menunggu putaran selesai"]] : [['x', f(x)], ["R, r", `${f(Math.sqrt(x) + 1)}, ${f(x / 2 + 1)}`], ["π(R² − r²)", f(Math.PI * ((Math.sqrt(x) + 1) ** 2 - (x / 2 + 1) ** 2))]]; } },
  arcCurve: { text: "y = (2/3)x^(3/2), jadi dy/dx = √x dan √(1 + (dy/dx)²) = √(1 + x).", facts: () => [['L', `14/3 ≈ ${f(M.AL.len)}`]] },
  arcChords: { text: "n perentas di antara titik yang berjarak sama. Setiap satu lebih pendek daripada lengkungnya, jadi jumlahnya juga, dan ia meningkat menghampiri 14/3.", facts: s => { const n = M.alN(s.c); return [['n', `${n}`], ['chords', f(M.chordLen(n), 4)], ['curve', f(M.AL.len, 4)]]; } },
  arcParticle: { text: "x = t, y = (2/3)t^(3/2). Lajunya ialah √(x′² + y′²) = √(1 + t); jarak setakat ini ialah kamiran laju itu.", facts: s => { const t = M.alT(s.c); return [['t', f(t, 2)], ['speed', f(Math.sqrt(1 + t))], ['distance', f(M.alDist(t))]]; } },
};
