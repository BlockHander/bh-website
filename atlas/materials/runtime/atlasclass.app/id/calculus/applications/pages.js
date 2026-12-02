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
    kicker: "Bab 8", title: "Penerapan integral", sub: "menjumlahkan irisan",
    body: `
      <p class="lede">Integral tentu menjumlahkan irisan-irisan tipis. Ubah apa itu irisan, dan integral yang sama mengukur rata-rata, perubahan bersih, luas, volume, atau panjang.</p>
      <p>Gambar ini memutar daerah antara ${tex.inline(String.raw`y = \sqrt{x}`)} dan ${tex.inline(String.raw`y = x/2`)} mengelilingi garis <i>y</i> = −1. Setiap irisan benda putar itu adalah sebuah <b>cincin</b> (washer), cakram berlubang, dengan tebal ${tex.inline('dx')}, jari-jari luar ${tex.inline(String.raw`R = \sqrt{x} + 1`)}, dan jari-jari dalam ${tex.inline(String.raw`r = \tfrac{x}{2} + 1`)}. Jumlahkan semuanya:</p>
      <div class="eq">${tex(String.raw`V = \pi\int_0^4 (R^2 - r^2)\,dx = \frac{16\pi}{3}`)}</div>
      <p>Setiap halaman bab ini menjalankan tiga langkah yang sama:</p>
      <ul class="rules">
        <li>gambar satu irisan, lalu tulis ukurannya dalam <i>x</i> (atau <i>y</i>)</li>
        <li>tentukan di mana irisan-irisan itu mulai dan berhenti</li>
        <li>integralkan ukuran satu irisan pada rentang itu</li>
      </ul>`,
    cam: { target: [ST.washo + 2, -0.9, 0], az: 26, el: 26, dist: 25 }, lit: 'woSolid', scene: 'washo', look: {},
    fig: "Sebuah daerah diputar menjadi benda padat",
  },
  {
    kicker: '8.1', title: "Nilai rata-rata", sub: "tinggi dengan luas yang sama",
    body: `
      <p class="lede"><b>Nilai rata-rata</b> <i>f</i> pada [<i>a</i>, <i>b</i>] adalah tinggi persegi panjang pada [<i>a</i>, <i>b</i>] yang luasnya sama dengan luas daerah di bawah <i>f</i>:</p>
      <div class="eq">${tex(String.raw`f_\text{avg} = \frac{1}{b - a}\int_a^b f(x)\,dx`)}</div>
      <p>Untuk ${tex.inline(String.raw`f(x) = \tfrac{x^2}{2} + 1`)} pada [0, 3]: ${tex.inline(String.raw`\int_0^3 f\,dx = \left[\tfrac{x^3}{6} + x\right]_0^3 = ${g(M.AV.int)}`)}, sehingga ${tex.inline(String.raw`f_\text{avg} = ${g(M.AV.int)}/3 = ${g(M.AV.avg)}`)}.</p>
      <p>Alasannya: ambil nilai <i>f</i> di tengah <i>n</i> bagian yang sama panjang, lalu rata-ratakan. Rata-rata itu adalah jumlah Riemann dibagi <i>b</i> − <i>a</i>, sehingga menuju rumus integral:</p>
      <table class="data"><tr><th><i>n</i></th>${[1, 4, 32].map(n => `<td>${n}</td>`).join('')}</tr><tr><th>rata-rata</th>${[1, 4, 32].map(n => `<td>${f(M.sampleMean(n), 4)}</td>`).join('')}</tr></table>
      <p>Karena <i>f</i> kontinu, ia mencapai nilai rata-ratanya di suatu titik (Teorema Nilai Rata-rata untuk integral): ${tex.inline(String.raw`f(c) = ${g(M.AV.avg)}`)} di ${tex.inline(String.raw`c = \sqrt3 \approx ${g(M.AV.c)}`)}. Jangan tertukar dengan <i>laju perubahan</i> rata-rata, ${tex.inline(String.raw`\frac{f(3) - f(0)}{3} = ${g((M.AV.f(3) - M.AV.f(0)) / 3)}`)}.</p>`,
    cam: { target: [ST.avg + 1.55, 2.75, 0], az: -10, el: 5, dist: 25 }, lit: 'avgLevel', scene: 'avg', look: {},
    fig: "Merata-ratakan semakin banyak sampel",
  },
  {
    kicker: '8.2', title: "Gerak sepanjang garis lurus", sub: "perpindahan dan jarak total",
    body: `
      <p class="lede">Integralkan kecepatan untuk mendapatkan perubahan posisi. Integralkan laju, |<i>v</i>|, untuk mendapatkan jarak tempuh.</p>
      <div class="eq">${tex(String.raw`\begin{aligned}x(t) &= x(0) + \int_0^t v(u)\,du \\ \text{distance} &= \int_a^b |v(t)|\,dt\end{aligned}`)}</div>
      <p>Sebuah partikel memiliki ${tex.inline(String.raw`v(t) = t^2 - 4t + 3`)} m/s pada 0 ≤ <i>t</i> ≤ 4, mulai dari <i>x</i> = 0. Nilainya nol pada <i>t</i> = 1 dan <i>t</i> = 3, tempat partikel berbalik arah. Pisahkan di sana:</p>
      <table class="data">
        <tr><th>interval</th><th>${tex.inline(String.raw`\int v\,dt`)}</th><th>bergerak</th></tr>
        ${row('0 → 1', `+${f(M.px(1) - M.px(0))} m`, 'forward')}
        ${row('1 → 3', `${f(M.px(3) - M.px(1))} m`, 'backward')}
        ${row('3 → 4', `+${f(M.px(4) - M.px(3))} m`, 'forward')}
      </table>
      <p><b>Perpindahan</b> ${tex.inline(String.raw`\int_0^4 v\,dt = ${g(M.PV_DISP)}`)} m: bagian mundur meniadakan satu bagian maju. <b>Jarak</b> ${tex.inline(String.raw`\int_0^4 |v|\,dt = ${g(M.PV_DIST)}`)} m: setiap bagian dihitung. Partikel berakhir di <i>x</i> = ${f(M.px(4))}.</p>
      <p>Hal yang sama berlaku satu tingkat di bawahnya: ${tex.inline(String.raw`v(t) = v(0) + \int_0^t a(u)\,du`)}.</p>`,
    cam: { target: [ST.pva + 2, 1.7, 0], az: 8, el: 5, dist: 24 }, lit: 'vArea', scene: 'pva', look: {},
    fig: "Luas bertanda di bawah v(t)",
  },
  {
    kicker: '8.3', title: "Akumulasi dalam konteks", sub: "laju masuk, laju keluar",
    body: `
      <p class="lede">Besaran yang bermula dari nilai tertentu dan berubah dengan laju tertentu: nilai awal ditambah integral lajunya.</p>
      <p>Sebuah tangki berisi ${M.TK.A0} L pada <i>t</i> = 0. Air mengalir masuk dengan laju ${tex.inline(String.raw`R(t) = 5 + 3\sin(\pi t/4)`)} dan keluar dengan laju ${tex.inline(String.raw`D(t) = 1 + t`)}, keduanya dalam liter per menit, untuk 0 ≤ <i>t</i> ≤ ${M.TK.T}.</p>
      <div class="eq">${tex(String.raw`A(t) = ${M.TK.A0} + \int_0^t \big(R(s) - D(s)\big)\,ds`)}</div>
      <p>Periksa satuan: L/menit × menit = L. Pada <i>t</i> = ${M.TK.T}: ${tex.inline(String.raw`A(${M.TK.T}) = ${M.TK.A0} + 6 + \tfrac{12}{\pi} \approx ${g(M.TK_END, 2)}`)} L.</p>
      <p><b>Kapan tangki paling penuh?</b> ${tex.inline(String.raw`A'(t) = R(t) - D(t)`)}, yang bernilai nol pada <i>t</i> = ${M.TK_TMAX} dan berubah dari + menjadi −. Bandingkan dengan kedua ujungnya:</p>
      <table class="data"><tr><th><i>t</i></th><td>0</td><td>${M.TK_TMAX}</td><td>${M.TK.T}</td></tr><tr><th><i>A</i> (L)</th><td>${f(M.tA(0), 2)}</td><td><b>${f(M.TK_MAX, 2)}</b></td><td>${f(M.TK_END, 2)}</td></tr></table>
      <p>Daerah biru (masuk lebih banyak dari keluar) menambah air; daerah merah mengurangi air.</p>`,
    cam: { target: [ST.tank + 3.0, 2.8, 0], az: -6, el: 6, dist: 24 }, lit: 'net', scene: 'tank', look: {},
    fig: "Tangki yang terisi dan terkuras",
  },
  {
    kicker: '8.4', title: "Luas daerah di antara kurva", sub: "atas dikurangi bawah, dalam x",
    body: `
      <p class="lede">Bagi daerah menjadi strip vertikal. Tiap strip memiliki tinggi (atas − bawah) dan lebar ${tex.inline('dx')}; jumlahkan semuanya.</p>
      <div class="eq">${tex(String.raw`A = \int_a^b \big(\text{top}(x) - \text{bottom}(x)\big)\,dx`)}</div>
      <p>${tex.inline(String.raw`y = 4x - x^2`)} dan ${tex.inline(String.raw`y = x^2`)} berpotongan di ${tex.inline(String.raw`4x - x^2 = x^2`)}: pada <i>x</i> = 0 dan <i>x</i> = 2. Di antaranya, uji <i>x</i> = 1: 3 dibanding 1, sehingga ${tex.inline(String.raw`4x - x^2`)} berada di atas.</p>
      <div class="eq">${tex(String.raw`\begin{aligned}A &= \int_0^2 \big[(4x - x^2) - x^2\big]\,dx \\ &= \Big[2x^2 - \tfrac{2}{3}x^3\Big]_0^2 = \frac{8}{3}\end{aligned}`)}</div>
      <p>Atas dikurangi bawah tidak pernah negatif, jadi luasnya pun tidak, bahkan ketika daerah itu turun di bawah sumbu-<i>x</i>. Batasnya berasal dari titik potong kedua kurva, bukan dari titik potong dengan sumbu.</p>`,
    cam: { target: [ST.areax + 1.0, 2.0, 0], az: -8, el: 5, dist: 21 }, lit: 'axStrip', scene: 'areax', look: {},
    fig: "Sebuah jalur yang menyapu",
  },
  {
    kicker: '8.5', title: "Luas dalam y", sub: "kanan dikurangi kiri",
    body: `
      <p class="lede">Jika kurva diberikan sebagai <i>x</i> dalam <i>y</i>, iris secara horizontal: panjang (kanan − kiri), tebal ${tex.inline('dy')}.</p>
      <div class="eq">${tex(String.raw`A = \int_c^d \big(\text{right}(y) - \text{left}(y)\big)\,dy`)}</div>
      <p>${tex.inline(String.raw`x = y^2`)} dan ${tex.inline(String.raw`x = y + 2`)} berpotongan di ${tex.inline(String.raw`y^2 = y + 2`)}: <i>y</i> = −1 dan <i>y</i> = 2. Garis berada di sebelah kanan.</p>
      <div class="eq">${tex(String.raw`\begin{aligned}A &= \int_{-1}^{2} (y + 2 - y^2)\,dy \\ &= \Big[\tfrac{y^2}{2} + 2y - \tfrac{y^3}{3}\Big]_{-1}^{2} = \frac{9}{2}\end{aligned}`)}</div>
      <p>Dalam <i>x</i> ini memerlukan dua integral, karena tepi bawah berubah di <i>x</i> = 1 (dari ${tex.inline(String.raw`-\sqrt{x}`)} ke garis):</p>
      <div class="eq">${tex(String.raw`\begin{aligned}&\int_0^1 2\sqrt{x}\,dx + \int_1^4 \big(\sqrt{x} - x + 2\big)\,dx \\ &= \tfrac{4}{3} + \tfrac{19}{6} = \tfrac{9}{2}\end{aligned}`)}</div>
      <p>Pilih variabel yang stripnya selalu terbentang di antara dua kurva yang sama.</p>`,
    cam: { target: [ST.areay + 2.0, 0.5, 0], az: 8, el: 5, dist: 21 }, lit: 'ayStrip', scene: 'areay', look: {},
    fig: "Jalur dalam y",
  },
  {
    kicker: '8.6', title: "Lebih dari dua titik potong", sub: "pisahkan di titik kedua kurva berpotongan",
    body: `
      <p class="lede">Jika kurva berpotongan di dalam interval, posisi atas dan bawah bertukar di sana. Pisahkan di setiap titik potong, atau integralkan |<i>f</i> − <i>g</i>|.</p>
      <p>${tex.inline(String.raw`f(x) = x^3 - 3x`)} dan ${tex.inline(String.raw`g(x) = x`)} berpotongan di ${tex.inline(String.raw`x^3 - 4x = 0`)}: <i>x</i> = −2, 0, 2. Pada [−2, 0], <i>f</i> berada di atas (pada <i>x</i> = −1: 2 dibanding −1); pada [0, 2], <i>g</i> yang di atas.</p>
      <div class="eq">${tex(String.raw`\begin{aligned}A &= \int_{-2}^{0} (x^3 - 4x)\,dx \\ &\quad + \int_0^2 (4x - x^3)\,dx \\ &= ${M.MX.left} + ${M.MX.right} = ${M.MX.area}\end{aligned}`)}</div>
      <p>Tanpa pemisahan, kedua bagian saling meniadakan:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\int_{-2}^{2} \big(f - g\big)\,dx &= ${M.MX.signed} \\ \int_{-2}^{2} |f - g|\,dx &= ${M.MX.area}\end{aligned}`)}</div>
      <p>Pada kalkulator, integralkan nilai mutlaknya; secara manual, cari dulu setiap titik potong.</p>`,
    cam: { target: [ST.multi, 0, 0], az: -6, el: 5, dist: 23 }, lit: 'mRegions', scene: 'multi', look: {},
    fig: "Dua bagian yang saling meniadakan",
  },
  {
    kicker: '8.7', title: "Penampang: persegi dan persegi panjang", sub: "lempengan yang berdiri di atas alas",
    body: `
      <p class="lede">Benda yang irisannya memiliki luas <i>A</i>(<i>x</i>) yang diketahui memiliki volume ${tex.inline(String.raw`V = \int_a^b A(x)\,dx`)}: setiap lempengan adalah luas × tebal.</p>
      <p>Alasnya adalah daerah di bawah ${tex.inline(String.raw`y = 2 - \tfrac{x^2}{2}`)}, di atas sumbu-<i>x</i>. Irisan yang tegak lurus sumbu-<i>x</i> berupa <b>persegi</b> yang berdiri di atas alas, sehingga setiap sisinya adalah lebar alas di titik itu, ${tex.inline(String.raw`s(x) = 2 - \tfrac{x^2}{2}`)}.</p>
      <div class="eq">${tex(String.raw`\begin{aligned}V &= \int_{-2}^{2} \Big(2 - \frac{x^2}{2}\Big)^2 dx \\ &= \frac{128}{15} \approx ${g(M.CS.square)}\end{aligned}`)}</div>
      <p>Untuk <b>persegi panjang</b> yang tingginya setengah alas, ${tex.inline(String.raw`A = s \cdot \tfrac{s}{2}`)} dan ${tex.inline(String.raw`V = \tfrac{64}{15} \approx ${g(M.CS.rect)}`)}.</p>
      <p>Sisinya adalah jarak melintasi alas (atas − bawah), bukan tinggi di atas lantai.</p>`,
    cam: { target: [ST.squares, 0.9, -1.0], az: 28, el: 26, dist: 21 }, lit: 'sqSlabs', scene: 'squares', look: {},
    fig: "Lempengan persegi di atas alas",
  },
  {
    kicker: '8.8', title: "Penampang: segitiga dan setengah lingkaran", sub: "alas sama, bentuk lain",
    body: `
      <p class="lede">Hanya rumus luasnya yang berubah. Tulis dalam sisi <i>s</i>(<i>x</i>) yang melintasi alas, lalu integralkan.</p>
      <table class="data">
        <tr><th>penampang</th><th>luas</th><th><i>V</i> pada alas ini</th></tr>
        ${row("persegi, sisi <i>s</i>", tex.inline('s^2'), f(M.CS.square))}
        ${row("segitiga sama sisi, sisi <i>s</i>", tex.inline(String.raw`\tfrac{\sqrt3}{4}s^2`), f(M.CS.tri))}
        ${row("segitiga siku-siku sama kaki, kaki <i>s</i>", tex.inline(String.raw`\tfrac12 s^2`), f(M.CS.isoRight))}
        ${row("setengah lingkaran, diameter <i>s</i>", tex.inline(String.raw`\tfrac{\pi}{8}s^2`), f(M.CS.semi))}
      </table>
      <p>Alasnya sama seperti sebelumnya, ${tex.inline(String.raw`s(x) = 2 - \tfrac{x^2}{2}`)}, sehingga setiap volume adalah faktornya dikali ${tex.inline(String.raw`\int_{-2}^{2} s^2\,dx = \tfrac{128}{15}`)}:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}V_\triangle &= \frac{\sqrt3}{4}\cdot\frac{128}{15} \approx ${g(M.CS.tri)} \\ V_\text{semi} &= \frac{\pi}{8}\cdot\frac{128}{15} = \frac{16\pi}{15} \approx ${g(M.CS.semi)}\end{aligned}`)}</div>
      <p>Setengah lingkaran dengan diameter <i>s</i> berjari-jari <i>s</i>/2, sehingga luasnya ${tex.inline(String.raw`\tfrac12\pi(s/2)^2`)}. Memakai <i>s</i> sebagai jari-jari adalah kesalahan yang umum.</p>`,
    cam: { target: [ST.tri, 0.7, -1.8], az: 70, el: 22, dist: 27 }, lit: 'triSlice', scene: 'tri', look: {},
    fig: "Segitiga dan setengah lingkaran",
  },
  {
    kicker: '8.9', title: "Metode cakram", sub: "memutar daerah mengelilingi sebuah sumbu",
    body: `
      <p class="lede">Putar suatu daerah mengelilingi sumbu yang disentuhnya sepanjang daerah itu. Setiap irisan yang tegak lurus sumbu adalah sebuah <b>cakram</b> dengan luas ${tex.inline(String.raw`\pi R^2`)}.</p>
      <div class="eq">${tex(String.raw`V = \pi\int_a^b R(x)^2\,dx`)}</div>
      <p>Daerah di bawah ${tex.inline(String.raw`y = \sqrt{x}`)}, 0 ≤ <i>x</i> ≤ 4, diputar mengelilingi sumbu-<i>x</i>: jari-jari di <i>x</i> adalah tinggi kurva, ${tex.inline(String.raw`R = \sqrt{x}`)}.</p>
      <div class="eq">${tex(String.raw`\begin{aligned}V &= \pi\int_0^4 (\sqrt{x})^2\,dx = \pi\int_0^4 x\,dx \\ &= 8\pi \approx ${g(M.DX.vol)}\end{aligned}`)}</div>
      <p><b>Mengelilingi sumbu-<i>y</i></b>, iris secara horizontal dan integralkan dalam <i>y</i>. Daerah antara ${tex.inline(String.raw`x = y^2`)} dan sumbu-<i>y</i>, 0 ≤ <i>y</i> ≤ 2, menghasilkan cakram berjari-jari ${tex.inline('y^2')}: ${tex.inline(String.raw`\pi\int_0^2 y^4\,dy = \tfrac{32\pi}{5} \approx ${g(M.DX.yAxis)}`)}.</p>
      <p>Irisan selalu tegak lurus terhadap sumbu, jadi Anda mengintegralkan sepanjang sumbu itu.</p>`,
    cam: { target: [ST.discx + 2.0, 0, 0], az: 32, el: 18, dist: 22 }, lit: 'dxSolid', scene: 'discx', look: {},
    fig: "Cakram mengelilingi sumbu x",
  },
  {
    kicker: '8.10', title: "Cakram mengelilingi sumbu lain", sub: "jari-jari adalah jarak ke sumbu putar",
    body: `
      <p class="lede">Untuk sumbu mana pun, jari-jari adalah jarak dari sumbu ke kurva: ${tex.inline(String.raw`|f(x) - k|`)} untuk garis <i>y</i> = <i>k</i>, ${tex.inline(String.raw`|h - x(y)|`)} untuk <i>x</i> = <i>h</i>.</p>
      <p>Putar daerah yang sama (di bawah ${tex.inline(String.raw`y = \sqrt{x}`)}, 0 ≤ <i>x</i> ≤ 4) mengelilingi garis vertikal <i>x</i> = 4. Irisannya horizontal, jadi integralkan terhadap <i>y</i> dari 0 sampai 2. Pada ketinggian <i>y</i>, daerah itu membentang dari kurva, ${tex.inline(String.raw`x = y^2`)}, sampai sumbu, <i>x</i> = 4:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}R(y) &= 4 - y^2 \\ V &= \pi\int_0^2 (4 - y^2)^2\,dy = \frac{256\pi}{15}\end{aligned}`)}</div>
      <p>Daerah ini menyentuh sumbu di sepanjang tepinya (<i>x</i> = 4, 0 ≤ <i>y</i> ≤ 2), jadi tidak ada lubang: cakram, bukan cincin.</p>
      <p>Tulis jari-jari sebagai (yang lebih jauh) − (yang lebih dekat) agar hasilnya positif; pengkuadratan menyembunyikan kesalahan tanda, tetapi tidak menyembunyikan jarak yang salah.</p>`,
    cam: { target: [ST.discv, 1.0, 0], az: 24, el: 22, dist: 24 }, lit: 'dvSolid', scene: 'discv', look: {},
    fig: "Cakram mengelilingi x = 4",
  },
  {
    kicker: '8.11', title: "Metode cincin", sub: "cakram dengan lubang",
    body: `
      <p class="lede">Jika daerah tidak menyentuh sumbu, setiap irisan berupa <b>cincin</b> (washer): cakram luar dikurangi cakram dalam.</p>
      <div class="eq">${tex(String.raw`V = \pi\int_a^b \big(R(x)^2 - r(x)^2\big)\,dx`)}</div>
      <p>Daerah di antara ${tex.inline(String.raw`y = \sqrt{x}`)} dan ${tex.inline(String.raw`y = x/2`)} (keduanya bertemu di <i>x</i> = 0 dan 4), diputar mengelilingi sumbu-<i>x</i>. Jari-jari luar adalah kurva yang lebih jauh, ${tex.inline(String.raw`R = \sqrt{x}`)}; jari-jari dalam adalah yang lebih dekat, ${tex.inline(String.raw`r = x/2`)}.</p>
      <div class="eq">${tex(String.raw`\begin{aligned}V &= \pi\int_0^4 \Big(x - \frac{x^2}{4}\Big)dx \\ &= \pi\Big(8 - \frac{16}{3}\Big) = \frac{8\pi}{3}\end{aligned}`)}</div>
      <p>Kuadratkan setiap jari-jari, lalu kurangkan. ${tex.inline(String.raw`\pi\int (R - r)^2\,dx`)} menghasilkan ${f(M.WX.minusSquared)}, volume benda putar yang lain.</p>`,
    cam: { target: [ST.washx + 2.0, 0, 0], az: 30, el: 16, dist: 22 }, lit: 'wxWasher', scene: 'washx', look: {},
    fig: "Cincin mengelilingi sumbu x",
  },
  {
    kicker: '8.12', title: "Cincin mengelilingi sumbu lain", sub: "ukur setiap jari-jari dari sumbu putar",
    body: `
      <p class="lede">Ukur kedua jari-jari dari sumbu putar, bukan dari sumbu-<i>x</i>.</p>
      <p>Daerah yang sama, diputar mengelilingi <i>y</i> = −1. Garis ini berada di bawah daerah, jadi tambahkan 1 pada setiap tinggi:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}R &= \sqrt{x} - (-1) = \sqrt{x} + 1 \\ r &= \tfrac{x}{2} + 1\end{aligned}`)}</div>
      <div class="eq">${tex(String.raw`\begin{aligned}V &= \pi\int_0^4 \big[R^2 - r^2\big]\,dx \\ &= \pi\int_0^4 \Big(2\sqrt{x} - \frac{x^2}{4}\Big)dx = \frac{16\pi}{3}\end{aligned}`)}</div>
      <p>Dua kali volume cincin terhadap sumbu-<i>x</i>: lubang dan cincinnya sama-sama membesar.</p>
      <p>Mengelilingi <i>y</i> = 2, di atas daerah, perannya bertukar. Garis <i>y</i> = <i>x</i>/2 sekarang lebih jauh: ${tex.inline(String.raw`R = 2 - \tfrac{x}{2}`)}, ${tex.inline(String.raw`r = 2 - \sqrt{x}`)}, dan ${tex.inline(String.raw`V = \tfrac{8\pi}{3}`)}.</p>`,
    cam: { target: [ST.washo + 2.0, -1.0, 0], az: 30, el: 14, dist: 27 }, lit: 'woSolid', scene: 'washo', look: {},
    fig: "Cincin mengelilingi y = −1",
  },
  {
    kicker: "8.13 · BC", title: "Panjang busur", sub: "dan jarak yang ditempuh",
    body: `
      <p class="lede">Potongan kurva yang pendek hampir lurus: ${tex.inline(String.raw`\sqrt{dx^2 + dy^2} = \sqrt{1 + f'(x)^2}\,dx`)}. Jumlahkan potongan-potongannya:</p>
      <div class="eq">${tex(String.raw`L = \int_a^b \sqrt{1 + \big(f'(x)\big)^2}\,dx`)}</div>
      <p>Untuk ${tex.inline(String.raw`y = \tfrac23 x^{3/2}`)} pada [0, 3], ${tex.inline(String.raw`f'(x) = \sqrt{x}`)}:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}L &= \int_0^3 \sqrt{1 + x}\,dx \\ &= \tfrac23 (1 + x)^{3/2}\Big|_0^3 = \frac{14}{3} \approx ${g(M.AL.len)}\end{aligned}`)}</div>
      <p>Tali busur dari bawah: setiap poligon lebih pendek daripada kurva, dan semakin mendekatinya.</p>
      <table class="data"><tr><th>tali busur</th>${[1, 4, 16].map(n => `<td>${n}</td>`).join('')}</tr><tr><th>panjang</th>${[1, 4, 16].map(n => `<td>${f(M.chordLen(n))}</td>`).join('')}</tr></table>
      <p>Sebuah partikel di ${tex.inline(String.raw`(x(t), y(t))`)} menempuh ${tex.inline(String.raw`\int_a^b \sqrt{x'(t)^2 + y'(t)^2}\,dt`)}, integral dari lajunya. Dengan <i>x</i> = <i>t</i>, ${tex.inline(String.raw`y = \tfrac23 t^{3/2}`)}, lajunya adalah ${tex.inline(String.raw`\sqrt{1 + t}`)} dan ia menempuh ${g(M.AL.len)} yang sama pada <i>t</i> = 3.</p>`,
    cam: { target: [ST.arc + 1.5, 1.8, 0], az: -8, el: 5, dist: 21 }, lit: 'arcChords', scene: 'arc', look: {},
    fig: "Tali busur mendekati sebuah kurva",
  },
];

// ---------- breakdowns: the facts read the live clock (s.c) ----------
const p = M.revPhase;
const slideX = (c, a, b) => { const u = p(c).slide; return u < 0 ? null : a + u * (b - a); };
export const PLATES = {
  avgCurve: { text: "Fungsi yang dirata-ratakan, dan luas di bawahnya pada [0, 3], yaitu 7.5.", facts: () => [['f(x)', "x²/2 + 1"], ["∫₀³ f dx", f(M.AV.int)], ["b − a", '3']] },
  avgSamples: { text: "f diambil sampelnya di tengah n bagian yang sama panjang. Rata-ratanya adalah (1/n)Σf(xᵢ) = (1/(b − a))Σf(xᵢ)Δx: jumlah Riemann dibagi lebarnya.", facts: s => { const n = M.avgN(s.c); return [['n', `${n}`], ["Δx", f(3 / n, 4)], ["rata-rata sampel", f(M.sampleMean(n), 4)]]; } },
  avgLevel: { text: "Garis merah adalah rata-rata sampel; nilainya menuju nilai rata-rata, 2.5. Titik menunjukkan di mana f mencapainya, x = c.", facts: s => [["rata-rata sekarang", f(M.sampleMean(M.avgN(s.c)), 4)], ['f_avg', f(M.AV.avg)], ['c', `√3 ≈ ${f(M.AV.c)}`]] },
  vGraph: { text: "v(t) = t² − 4t + 3: positif (bergerak maju) sebelum t = 1 dan setelah t = 3, negatif di antaranya.", facts: s => { const t = M.pvTime(s.c); return [['t', f(t, 2)], ['v(t)', `${f(M.pv(t))} m/s`], ['a(t) = v′(t)', `${f(M.pa(t))} m/s²`]]; } },
  vArea: { text: "Luas di atas sumbu menunjukkan gerak maju, luas di bawah gerak mundur. Dengan tanda, hasilnya perpindahan; jika semuanya dihitung positif, jarak.", facts: s => { const t = M.pvTime(s.c); return [["∫₀ᵗ v dt", `${f(M.px(t) - M.px(0))} m`], ["∫₀ᵗ |v| dt", `${f(M.pdist(t))} m`]]; } },
  particle: { text: "Posisi partikel adalah x(0) ditambah luas bertanda sejauh ini. Partikel berbalik arah di mana v = 0.", facts: s => { const t = M.pvTime(s.c); return [['x(t)', `${f(M.px(t))} m`], ['direction', M.pv(t) > 1e-9 ? 'forward' : M.pv(t) < -1e-9 ? 'backward' : 'turning']]; } },
  rates: { text: "Dua laju dalam liter per menit. Di titik potongnya (t = 4) jumlah air berhenti naik dan mulai turun.", facts: s => { const t = M.tkTime(s.c); return [['t', `${f(t, 2)} min`], ['R(t)', `${f(M.tR(t))} L/min`], ['D(t)', `${f(M.tD(t))} L/min`]]; } },
  net: { text: "Luas di antara kurva adalah perubahan bersih air: biru jika R > D (bertambah), merah jika D > R (berkurang).", facts: s => { const t = M.tkTime(s.c); return [["∫₀ᵗ (R − D) ds", `${f(M.tA(t) - M.TK.A0)} L`]]; } },
  tank: { text: "Jumlah = jumlah awal + perubahan bersih. Paling penuh pada t = 4, di mana R − D berubah dari positif ke negatif.", facts: s => { const t = M.tkTime(s.c); return [['A(t)', `${f(M.tA(t), 2)} L`], ["A′(t) = R − D", `${f(M.tR(t) - M.tD(t))} L/min`], ['max', `${f(M.TK_MAX, 2)} L pada t = 4`]]; } },
  axCurves: { text: "Atas y = 4x − x², bawah y = x². Keduanya bertemu di x = 0 dan x = 2, yang menjadi batasnya.", facts: () => [['meet', "x = 0, 2"], ["atas − bawah", "4x − 2x²"]] },
  axRegion: { text: "Luas sejauh ini adalah integral atas − bawah dari 0 sampai x.", facts: s => { const x = M.axX(s.c); return [['x', f(x)], ["luas sejauh ini", f(2 * x * x - 2 / 3 * x ** 3)], ['whole', `8/3 ≈ ${f(M.AX.area)}`]]; } },
  axStrip: { text: "Satu irisan vertikal: tinggi atas − bawah, lebar dx. Luasnya (f − g) dx.", facts: s => { const x = M.axX(s.c); return [['x', f(x)], ['height', f(M.AX.f(x) - M.AX.g(x))]]; } },
  ayCurves: { text: "x = y² terbuka ke kanan; garis x = y + 2 berada di sebelah kanannya antara y = −1 dan y = 2.", facts: () => [['meet', '(1, −1), (4, 2)'], ["kanan − kiri", "y + 2 − y²"]] },
  ayRegion: { text: "Dijumlahkan terhadap y, cukup satu integral. Terhadap x, perlu dua, dipisah di x = 1.", facts: s => { const y = M.ayY(s.c), F = u => u * u / 2 + 2 * u - u ** 3 / 3; return [['y', f(y)], ["luas sejauh ini", f(F(y) - F(-1))], ['whole', '9/2']]; } },
  ayStrip: { text: "Satu irisan horizontal: panjang kanan − kiri, tebal dy.", facts: s => { const y = M.ayY(s.c); return [['y', f(y)], ['length', f(M.AY.right(y) - M.AY.left(y))]]; } },
  mCurves: { text: "f(x) = x³ − 3x dan g(x) = x berpotongan tiga kali: x = −2, 0, 2.", facts: () => [["f − g", "x³ − 4x"], ['crossings', '−2, 0, 2']] },
  mRegions: { text: "Merah: f di atas. Biru: g di atas. Integral bertanda f − g menghitung biru sebagai negatif, sehingga keduanya saling menghapus.", facts: s => { const x = M.mxX(s.c); return [['x', f(x)], ["∫(f − g) dx sejauh ini", f(M.mxSigned(x))], ["∫|f − g| dx sejauh ini", f(M.mxAbs(x))]]; } },
  mStrip: { text: "Irisan selalu membentang dari kurva bawah ke kurva atas, kurva mana pun itu.", facts: s => { const x = M.mxX(s.c); return [['x', f(x)], ["di atas", M.MX.f(x) > M.MX.g(x) ? 'f' : 'g'], ["|f − g|", f(Math.abs(M.MX.f(x) - M.MX.g(x)))]]; } },
  sqBase: { text: "Alasnya terletak di lantai: daerah di antara y = 2 − x²/2 dan sumbu-x. Lebarnya di x adalah sisi persegi di titik itu.", facts: () => [['s(x)', "2 − x²/2"], ['from', "x = −2 sampai 2"]] },
  sqSlabs: { text: "Lempeng setebal dx dengan volume s² dx. Dalam limit, jumlahnya adalah integral.", facts: () => [["lempengan yang ditampilkan", `${M.CS.n}`], ["V = ∫ s² dx", `128/15 ≈ ${f(M.CS.square)}`]] },
  sqSlice: { text: "Penampang di x: persegi dengan sisi s(x).", facts: s => { const x = M.csX(s.c), q = M.CS.s(x); return [['x', f(x)], ['s(x)', f(q)], ["A(x) = s²", f(q * q)]]; } },
  triSolid: { text: "Segitiga sama sisi berdiri di atas alas: luas (√3/4)s².", facts: () => [['V', f(M.CS.tri)]] },
  semiSolid: { text: "Setengah lingkaran berdiri di atas alas, diameter s: jari-jari s/2, luas (π/8)s².", facts: () => [['V', `16π/15 ≈ ${f(M.CS.semi)}`]] },
  triSlice: { text: "Lebar s(x) yang sama pada x yang sama, dengan dua bentuk berbeda di atasnya.", facts: s => { const x = M.csX(s.c), q = M.CS.s(x); return [['s(x)', f(q)], ['triangle', f(Math.sqrt(3) / 4 * q * q)], ['semicircle', f(Math.PI / 8 * q * q)]]; } },
  dxSolid: { text: "Daerah diputar satu putaran penuh mengelilingi sumbu-x. Volumenya π∫R² dx dengan R = √x.", facts: () => [['V', `8π ≈ ${f(M.DX.vol)}`]] },
  dxRegion: { text: "Daerah di bawah y = √x dari 0 sampai 4. Daerah ini menyentuh sumbu di sepanjang panjangnya, jadi irisannya cakram penuh.", facts: () => [['area', `16/3 ≈ ${f(16 / 3)}`]] },
  dxDisc: { text: "Sebuah cakram di x: jari-jari √x, luas πx, volume πx dx.", facts: s => { const x = slideX(s.c, 0.06, 3.94); return x === null ? [['disc', "menunggu putaran selesai"]] : [['x', f(x)], ["R = √x", f(Math.sqrt(x))], ['πR²', f(Math.PI * x)]]; } },
  dvSolid: { text: "Daerah diputar mengelilingi garis x = 4. Irisan tegak lurus terhadapnya horizontal, jadi integralkan terhadap y.", facts: () => [['V', `256π/15 ≈ ${f(M.DV.vol)}`]] },
  dvRegion: { text: "Daerah yang sama, di bawah y = √x. Dalam y, daerah ini membentang dari x = y² sampai x = 4.", facts: () => [['y', "0 sampai 2"]] },
  dvDisc: { text: "Cakram horizontal pada ketinggian y: jari-jarinya adalah jarak dari sumbu x = 4 ke kurva x = y².", facts: s => { const y = slideX(s.c, 0.05, 1.95); return y === null ? [['disc', "menunggu putaran selesai"]] : [['y', f(y)], ["R = 4 − y²", f(4 - y * y)], ['πR²', f(Math.PI * (4 - y * y) ** 2)]]; } },
  wxSolid: { text: "Daerah di antara √x dan x/2 diputar mengelilingi sumbu-x: sebuah mangkuk dengan kerucut yang dikeluarkan.", facts: () => [['V', `8π/3 ≈ ${f(M.WX.vol)}`], ["bukan π∫(R − r)²", f(M.WX.minusSquared)]] },
  wxRegion: { text: "Di antara y = √x (lebih jauh dari sumbu) dan y = x/2 (lebih dekat). Keduanya bertemu di x = 0 dan x = 4.", facts: () => [['area', `4/3 ≈ ${f(4 / 3)}`]] },
  wxWasher: { text: "Sebuah cincin di x: jari-jari luar √x, jari-jari dalam x/2. Luas π(R² − r²).", facts: s => { const x = slideX(s.c, 0.15, 3.85); return x === null ? [['washer', "menunggu putaran selesai"]] : [['x', f(x)], ["R, r", `${f(Math.sqrt(x))}, ${f(x / 2)}`], ["π(R² − r²)", f(Math.PI * (x - x * x / 4))]]; } },
  woSolid: { text: "Daerah yang sama mengelilingi y = −1 (garis merah). Kedua jari-jari diukur dari garis itu.", facts: () => [['V', `16π/3 ≈ ${f(M.WO.vol)}`]] },
  woRegion: { text: "Daerah yang sama seperti di halaman sebelumnya; hanya sumbunya yang berpindah.", facts: () => [['axis', "y = −1"]] },
  woWasher: { text: "Sebuah cincin di x: jari-jari luar √x + 1, jari-jari dalam x/2 + 1.", facts: s => { const x = slideX(s.c, 0.15, 3.85); return x === null ? [['washer', "menunggu putaran selesai"]] : [['x', f(x)], ["R, r", `${f(Math.sqrt(x) + 1)}, ${f(x / 2 + 1)}`], ["π(R² − r²)", f(Math.PI * ((Math.sqrt(x) + 1) ** 2 - (x / 2 + 1) ** 2))]]; } },
  arcCurve: { text: "y = (2/3)x^(3/2), jadi dy/dx = √x dan √(1 + (dy/dx)²) = √(1 + x).", facts: () => [['L', `14/3 ≈ ${f(M.AL.len)}`]] },
  arcChords: { text: "n tali busur di antara titik-titik yang berjarak sama. Masing-masing lebih pendek daripada busurnya, jadi totalnya juga, dan nilainya naik mendekati 14/3.", facts: s => { const n = M.alN(s.c); return [['n', `${n}`], ['chords', f(M.chordLen(n), 4)], ['curve', f(M.AL.len, 4)]]; } },
  arcParticle: { text: "x = t, y = (2/3)t^(3/2). Lajunya √(x′² + y′²) = √(1 + t); jarak sejauh ini adalah integral dari laju itu.", facts: s => { const t = M.alT(s.c); return [['t', f(t, 2)], ['speed', f(Math.sqrt(1 + t))], ['distance', f(M.alDist(t))]]; } },
};
