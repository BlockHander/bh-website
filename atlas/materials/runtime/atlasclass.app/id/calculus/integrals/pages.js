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
    kicker: "Bab 6", title: "Integrasi", sub: "menjumlahkan potongan-potongannya",
    body: `
      <p class="lede">Turunan membongkar besaran yang berubah menjadi lajunya. Integral menyatukannya kembali: ia menjumlahkan laju × lebar, irisan demi irisan, menjadi sebuah total.</p>
      <p>Gambar ini menempatkan persegi panjang di bawah ${ti(R`y = 1 + \tfrac{x^2}{4}`)} dari ${ti("x = 0")} sampai ${ti('4')}. Masing-masing adalah tinggi kali lebar; bersama-sama hampir memenuhi daerahnya. Dengan ${M.N0} persegi panjang jumlahnya ${f(M.sum('right', M.N0), 3)}; dengan ${M.NS.at(-1)} jumlahnya ${f(M.sum('right', M.NS.at(-1)), 3)}; pada limitnya tepat sama dengan luasnya, ${ti(R`\tfrac{28}{3}`)} ≈ ${f(M.EXACT, 3)}.</p>
      <p>Bab ini membahas: arti luas di bawah grafik laju; memperkirakannya dengan jumlah; integral tentu sebagai limit dari jumlah-jumlah itu; Teorema Dasar, yang mengubah luas menjadi antiturunan; dan cara-cara mencari antiturunan: aturan dasar, substitusi dan aljabar, serta untuk BC, integral parsial, pecahan parsial, dan integral tak wajar.</p>
    `,
    cam: { target: [ST.riemann + 0.3, 0.2, 0], az: -34, el: 16, dist: 25 }, lit: 'slabsR', look: { open: 1 }, scene: 'open',
    fig: "Persegi panjang mengisi sebuah daerah",
  },
  {
    kicker: '6.1', title: "Mengakumulasi perubahan", sub: "laju × waktu, dijumlahkan",
    body: `
      <p class="lede">Ketika laju konstan, perubahannya adalah laju × waktu: luas persegi panjang di bawah grafik laju. Ketika laju berubah-ubah, perubahannya tetap berupa luas di bawah grafiknya.</p>
      <p>Sebuah partikel bergerak sepanjang garis lurus dengan kecepatan ${ti(R`v(t) = t(4 - t)`)} m/s selama ${ti(R`0 \le t \le 5`)}. Satu sumbu dalam m/s dan sumbu lainnya dalam s, sehingga luas dalam satuan meter.</p>
      <table class="data">
        <tr><th>selang</th><th>luas</th><th>arti</th></tr>
        <tr><td>0 sampai 4 s, di atas</td><td>${ti(R`\tfrac{32}{3}`)} ≈ ${f(M.FWD1)}</td><td>${f(M.FWD1)} m ke depan</td></tr>
        <tr><td>4 sampai 5 s, di bawah</td><td>${ti(R`\tfrac{7}{3}`)} ≈ ${f(M.BACK1)}</td><td>${f(M.BACK1)} m ke belakang</td></tr>
      </table>
      <p>Luas di bawah sumbu dihitung sebagai perubahan negatif. <b>Perpindahan</b> adalah ${f(M.FWD1)} − ${f(M.BACK1)} = ${f(M.DISP1)} m; <b>jarak tempuh</b> menghitung keduanya sebagai positif, ${f(M.FWD1)} + ${f(M.BACK1)} = ${f(M.DIST1)} m.</p>
      <p>Titik merah pada garis bilangan selalu berada pada luas bertanda sejauh ini: titik bergerak maju selama grafik berada di atas sumbu dan berbalik arah di ${ti("t = 4")}, tempat ${ti('v')} berubah tanda.</p>
    `,
    cam: { target: [ST.flow + 0.5, -1.3, 0], az: -4, el: 4, dist: 33 }, lit: 'track', look: {}, scene: 'flow',
    fig: "Kecepatan, dan jarak yang dihasilkannya",
  },
  {
    kicker: '6.2', title: "Jumlah Riemann", sub: "persegi panjang dan trapesium",
    body: `
      <p class="lede">Untuk memperkirakan luas, potong ${ti("[a, b]")} menjadi beberapa bagian, letakkan persegi panjang atau trapesium pada tiap bagian, lalu jumlahkan luasnya.</p>
      <p>Di bawah ${ti(R`f(x) = 1 + \tfrac{x^2}{4}`)} pada ${ti('[0, 4]')} dengan ${M.N2} bagian selebar 1 (luas eksak ${f(M.EXACT, 3)}):</p>
      <table class="data">
        <tr><th>jumlah</th><th>tinggi tiap bagian</th><th>nilai</th><th></th></tr>
        <tr><td>kiri</td><td>${ti('f')} di ujung kiri</td><td>${f(sums.left)}</td><td>kurang</td></tr>
        <tr><td>kanan</td><td>${ti('f')} di ujung kanan</td><td>${f(sums.right)}</td><td>lebih</td></tr>
        <tr><td>titik tengah</td><td>${ti('f')} di tengah</td><td>${f(sums.midpoint)}</td><td>kurang</td></tr>
        <tr><td>trapesium</td><td>kedua ujung, dirata-rata</td><td>${f(sums.trapezoid)}</td><td>lebih</td></tr>
      </table>
      <p>${ti('f')} <b>naik</b>, sehingga jumlah kiri kurang dari luas sebenarnya dan jumlah kanan melebihinya. Fungsi ini <b>cekung ke atas</b>, sehingga trapesium berada di atas kurva dan jumlah titik tengah terlalu kecil. (Jika turun, atau cekung ke bawah: kebalikannya.)</p>
      <p>Sebuah tabel bisa memiliki lebar yang tidak sama: gunakan masing-masing lebar. Air mengalir masuk dengan laju ${ti('R(t)')} L/menit:</p>
      <table class="data"><tr><th>${ti('t')} (menit)</th>${M.TABLE.t.map(t => `<td>${t}</td>`).join('')}</tr><tr><th>${ti('R(t)')}</th>${M.TABLE.r.map(r => `<td>${r}</td>`).join('')}</tr></table>
      <p>Trapesium dengan lebar ${M.TABLE.t.slice(1).map((t, i) => t - M.TABLE.t[i]).join(', ')}: ${legs.join(' + ')} = ${f(M.tableSum('trapezoid'), 1)} liter.</p>
    `,
    cam: { target: [ST.riemann, 0.15, 0], az: -6, el: 4, dist: 22 }, lit: 'slabsR', look: { cyc: 1 }, scene: 'cycle',
    fig: "Kiri, kanan, titik tengah, trapesium",
  },
  {
    kicker: '6.3', title: "Integral tentu", sub: "limit dari jumlah-jumlahnya",
    body: `
      <p class="lede">Semakin banyak bagian yang semakin tipis, semakin baik perkiraannya. Integral tentu adalah nilai yang didekati jumlah-jumlah itu ketika bagian-bagiannya mengecil menuju nol.</p>
      <p>Sebagai jumlah kanan dalam notasi sigma, dengan ${ti(R`\Delta x = \tfrac{b-a}{n}`)} dan ${ti(R`x_i = a + i\,\Delta x`)}:</p>
      ${td(R`\int_a^b f(x)\,dx = \lim_{n\to\infty} \sum_{i=1}^{n} f(x_i)\,\Delta x`)}
      <p>Untuk ${ti('f')} yang kontinu, limitnya ada, dan jumlah kiri, kanan, dan titik tengah semuanya mencapainya. Di bawah ${ti(R`1 + \tfrac{x^2}{4}`)} pada ${ti('[0, 4]')}:</p>
      <table class="data"><tr><th>${ti('n')}</th>${[4, 16, 64].map(n => `<td>${n}</td>`).join('')}<td>→ ∞</td></tr>
        <tr><th>jumlah kanan</th>${[4, 16, 64].map(n => `<td>${f(M.sum('right', n), 3)}</td>`).join('')}<td>${f(M.EXACT, 3)}</td></tr></table>
      <p>Bacalah limit secara terbalik dengan mencocokkan bagian-bagiannya:</p>
      ${td(R`\lim_{n\to\infty} \sum_{i=1}^{n} \Big(1 + \frac14\Big(\frac{4i}{n}\Big)^2\Big)\frac{4}{n}`)}
      <p>${ti(R`\Delta x = \tfrac4n`)} menyatakan ${ti("b - a = 4")}, dan ${ti(R`x_i = \tfrac{4i}{n}`)} menyatakan ${ti("a = 0")}: nilainya ${ti(R`\int_0^4 \big(1 + \tfrac{x^2}{4}\big)\,dx`)}. Jika dimulai dari ${ti("a = 1")}, bukan dari yang tadi, ${ti(R`x_i = 1 + \tfrac{4i}{n}`)}, jumlah yang sama adalah ${ti(R`\int_1^5 \big(1 + \tfrac{(x-1)^2}{4}\big)\,dx`)}.</p>
    `,
    cam: { target: [ST.riemann, 0.15, 0], az: 8, el: 6, dist: 22 }, lit: 'slabsR', look: {}, scene: 'refine',
    fig: "Menggandakan jumlah potongan",
  },
  {
    kicker: '6.4', title: "Fungsi akumulasi", sub: "Teorema Dasar, bagian pertama",
    body: `
      <p class="lede">Biarkan batas atas bergerak, maka integral menjadi sebuah fungsi: luas sejauh ini.</p>
      <p>Grafik atas adalah ${ti('f')}: setengah lingkaran berjari-jari 2 pada ${ti('[-2, 2]')}, lalu ruas garis menuju ${ti('(4, -2)')} dan ${ti('(6, 0)')}. Di bawahnya adalah ${ti(R`g(x) = \int_{-2}^{x} f(t)\,dt`)}.</p>
      <p>Sejauh ${ti('h')} berikutnya, luas bertambah sekitar ${ti(R`f(x)\,h`)}: ${ti('g')} naik dengan laju ${ti('f(x)')}. Inilah <b>Teorema Dasar Kalkulus</b>:</p>
      ${td(R`\frac{d}{dx}\int_a^x f(t)\,dt = f(x)`)}
      <p>Jadi ${ti(R`g(2) = 2\pi`)} (setengah cakram) dan ${ti(R`g'(1) = f(1) = \sqrt3`)}; garis singgung biru pada ${ti('g')} memiliki kemiringan ${ti('f(x)')}.</p>
      <p>Jika sebuah fungsi ${ti('u(x)')} menjadi batas atas, aturan rantai menambahkan faktor ${ti(R`u'(x)`)}. Untuk ${ti(R`h(x) = \int_{-2}^{x^2} f(t)\,dt`)}:</p>
      ${al(R`h'(x) &= f(x^2)\cdot 2x`, R`h'(1) &= 2f(1) = 2\sqrt3 \approx ${f(M.H1, 3)}`)}
    `,
    cam: { target: [ST.acc, 0.35, 0], az: -4, el: 3, dist: 35 }, lit: 'tangentG', look: {}, scene: 'acc',
    fig: "Luas sejauh ini, dan kemiringannya",
  },
  {
    kicker: '6.5', title: "Membaca fungsi akumulasi", sub: "apa yang dikatakan f tentang g",
    body: `
      <p class="lede">Karena ${ti(R`g' = f`)}, grafik ${ti('f')} adalah grafik kemiringan ${ti('g')}, dan semua yang dipelajari di bab turunan dapat dibaca darinya.</p>
      <table class="data">
        <tr><th>grafik ${ti('f')}</th><th>maka ${ti('g')}</th></tr>
        <tr><td>di atas sumbu</td><td>naik</td></tr>
        <tr><td>melintas dari + ke −</td><td>di maksimum relatif</td></tr>
        <tr><td>naik (${ti(R`g'' = f' > 0`)})</td><td>cekung ke atas</td></tr>
        <tr><td>berbalik arah (maksimum atau minimum ${ti('f')})</td><td>di titik belok</td></tr>
      </table>
      <p>Di sini ${ti('g')} naik pada ${ti('(-2, 2)')} dan turun pada ${ti('(2, 6)')}: maksimumnya ${ti(R`g(2) = 2\pi \approx ${f(2 * Math.PI)}`)}. Untuk minimum mutlak, bandingkan kedua ujungnya, ${ti("g(-2) = 0")} dan ${ti(R`g(6) = 2\pi - 4 \approx ${f(M.gS(6))}`)}: nilainya 0, di ${ti("x = -2")}.</p>
      <p>${ti('f')} naik pada ${ti('(-2, 0)')} dan ${ti('(4, 6)')}, tempat ${ti('g')} cekung ke atas, dan turun pada ${ti('(0, 4)')}, tempat fungsi cekung ke bawah. Titik balik ${ti('f')} di ${ti("x = 0")} dan ${ti('4')} adalah titik belok ${ti('g')}.</p>
    `,
    cam: { target: [ST.acc, 0.35, 0], az: 5, el: 3, dist: 35 }, lit: 'features', look: { feat: 1 }, scene: 'acc',
    fig: "Nilai maksimum dan lekukannya",
  },
  {
    kicker: '6.6', title: "Sifat-sifat integral tentu", sub: "memecah, membalik, mengalikan skala",
    body: `
      <p class="lede">Integral tentu dijumlahkan, dikalikan skalar, dan dibalik seperti yang semestinya pada luas bertanda.</p>
      <table class="data">
        <tr><td>${ti(R`\int_a^a f = 0`)}</td><td>tanpa lebar, tanpa luas</td></tr>
        <tr><td>${ti(R`\int_b^a f = -\int_a^b f`)}</td><td>batas yang dibalik mengubah tanda</td></tr>
        <tr><td>${ti(R`\int_a^c f + \int_c^b f = \int_a^b f`)}</td><td>bagian yang berdampingan dijumlahkan</td></tr>
        <tr><td>${ti(R`\int_a^b (kf \pm g) = k\!\int_a^b f \pm \int_a^b g`)}</td><td>konstanta dan jumlah dapat dikeluarkan</td></tr>
      </table>
      <p>Pemisahan ini berlaku untuk sembarang ${ti('c')}: pada gambar, ${ti('c')} bergeser, dan bagian merah dan biru selalu berjumlah sama.</p>
      <p>Untuk ${ti('f')} ini, setengah cakram memberikan ${ti(R`\int_{-2}^{2} f = 2\pi`)} dan segitiga di bawahnya memberikan ${ti(R`\int_{2}^{6} f = -\tfrac12(4)(2) = -4`)}, sehingga ${ti(R`\int_{-2}^{6} f = 2\pi - 4 \approx ${f(M.intS(-2, 6))}`)} dan ${ti(R`\int_{6}^{2} f = 4`)}. Mengalikan dan menjumlahkan:</p>
      ${al(R`\int_{-2}^{6} (3f + 1)\,dx &= 3(2\pi - 4) + 8`, R`&= 6\pi - 4 \approx ${f(M.SCALED)}`)}
      <p>Konstanta 1 diintegralkan menjadi lebar selang, yaitu 8, bukan 1.</p>
    `,
    cam: { target: [ST.prop + 0.1, -1, 0], az: -3, el: 3, dist: 25 }, lit: 'splitC', look: {}, scene: 'prop',
    fig: "Pecah di sembarang c",
  },
  {
    kicker: '6.7', title: "Teorema Dasar, bagian kedua", sub: "luas dari antiturunan",
    body: `
      <p class="lede">Untuk mencari luas secara eksak, kamu tidak perlu limit jumlah: antiturunan apa pun cukup. Jika ${ti(R`F' = f`)} dan ${ti('f')} kontinu pada ${ti("[a, b]")},</p>
      ${td(R`\int_a^b f(x)\,dx = F(b) - F(a)`)}
      <p>Mengapa: ${ti(R`G(x) = \int_a^x f`)} adalah satu antiturunan (bagian pertama), dengan ${ti("G(a) = 0")}; antiturunan lainnya adalah ${ti("G + C")}, dan ${ti('C')} saling meniadakan pada selisihnya.</p>
      ${al(R`\int_1^2 x^2\,dx &= \Big[\frac{x^3}{3}\Big]_1^2`, R`&= \frac83 - \frac13 = \frac73 \approx ${f(M.FTC7, 3)}`)}
      <p>Pada gambar, luas merah di bawah ${ti('x^2')} bertambah dari ${ti("x = 1")}, dan kenaikan merah ${ti('F(b) - F(a)')} di sebelah kanan bertambah bersamanya. Kurva ${ti(R`\tfrac{x^3}{3} + C`)} naik turun ketika ${ti('C')} berubah; kenaikannya tidak pernah demikian.</p>
      <p>Dibaca dari arah sebaliknya, ini adalah <b>teorema perubahan netto</b>, ${ti(R`F(b) = F(a) + \int_a^b F'(x)\,dx`)}: jika ${ti(`F(1) = ${M.T7.F1}`)} dan ${ti(R`F'(x) = x^2`)}, maka ${ti(R`F(2) = ${M.T7.F1} + \tfrac73 = \tfrac{22}{3}`)}.</p>
    `,
    cam: { target: [ST.ftc - 0.4, 0.3, 0], az: -3, el: 3, dist: 25 }, lit: 'rise', look: {}, scene: 'ftc',
    fig: "Luas adalah kenaikannya",
  },
  {
    kicker: '6.8', title: "Antiturunan", sub: "membalikkan turunan",
    body: `
      <p class="lede">${ti(R`\int f(x)\,dx = F(x) + C`)} berarti ${ti(R`F' = f`)}. ${ti("+ C")} itu penting: setiap pergeseran vertikal ${ti('F')} memiliki turunan yang sama.</p>
      <table class="data">
        <tr><td>${ti(R`\int x^n\,dx = \frac{x^{n+1}}{n+1} + C,\ n \ne -1`)}</td><td>${ti(R`\int \frac1x\,dx = \ln|x| + C`)}</td></tr>
        <tr><td>${ti(R`\int e^x\,dx = e^x + C`)}</td><td>${ti(R`\int a^x\,dx = \frac{a^x}{\ln a} + C`)}</td></tr>
        <tr><td>${ti(R`\int \cos x\,dx = \sin x + C`)}</td><td>${ti(R`\int \sin x\,dx = -\cos x + C`)}</td></tr>
        <tr><td>${ti(R`\int \sec^2 x\,dx = \tan x + C`)}</td><td>${ti(R`\int \sec x\tan x\,dx = \sec x + C`)}</td></tr>
        <tr><td>${ti(R`\int \frac{dx}{1+x^2} = \arctan x + C`)}</td><td>${ti(R`\int \frac{dx}{\sqrt{1-x^2}} = \arcsin x + C`)}</td></tr>
      </table>
      <p>Jumlah dan kelipatan konstanta dikerjakan suku demi suku:</p>
      ${td(R`\int (x^2 - 1)\,dx = \frac{x^3}{3} - x + C`)}
      <p>Gambar menampilkan lima anggota keluarga itu. Di setiap ${ti('x')}, garis singgungnya sejajar, semuanya dengan kemiringan ${ti("x^2 - 1")}: hanya tingginya yang berbeda. Satu fakta lagi menentukan satu kurva: ${ti(`F(0) = ${M.C8}`)} memberikan ${ti(`C = ${M.C8}`)}, yaitu kurva merah.</p>
    `,
    cam: { target: [ST.family + 0.2, 0, 0], az: 3, el: 3, dist: 25 }, lit: 'family', look: {}, scene: 'family',
    fig: "Satu kemiringan, banyak ketinggian",
  },
  {
    kicker: '6.9', title: "Substitusi", sub: "aturan rantai, dijalankan terbalik",
    body: `
      <p class="lede">Aturan rantai menyatakan ${ti(R`\frac{d}{dx}F(g(x)) = f(g(x))\,g'(x)`)}. Jadi, ketika integran berbentuk seperti itu, misalkan ${ti("u = g(x)")} dan ${ti(R`du = g'(x)\,dx`)}:</p>
      ${td(R`\int f(g(x))\,g'(x)\,dx = \int f(u)\,du`)}
      <p>Ubah juga batasnya, dari nilai ${ti('x')} menjadi nilai ${ti('u')}. Dengan ${ti("u = x^2")}:</p>
      ${al(R`&\int_0^{\sqrt{\pi/2}} 2x\cos(x^2)\,dx`, R`&= \int_0^{\pi/2} \cos u\,du`, R`&= \sin\tfrac\pi2 - \sin 0 = 1`)}
      <p>Mengapa: sebuah pita selebar ${ti('dx')} di ${ti('x')} jatuh di ${ti("u = x^2")} dan meregang menjadi selebar ${ti(R`du = 2x\,dx`)}. Faktor ${ti('2x')} tepat sama dengan regangan itu, sehingga pita-pita biru memiliki luas yang sama dan luas-luas merah terisi bersama-sama.</p>
      <p>Konstanta yang kurang dapat diperbaiki, ${ti(R`\int x\cos(x^2)\,dx = \tfrac12\sin(x^2) + C`)}; ${ti('x')} yang kurang tidak dapat.</p>
    `,
    cam: { target: [ST.sub + 0.25, -0.1, 0], az: -3, el: 3, dist: 25 }, lit: 'strips', look: {}, scene: 'sub',
    fig: "Luas yang sama, dalam x dan dalam u",
  },
  {
    kicker: '6.10', title: "Pembagian dan melengkapkan kuadrat", sub: "tulis ulang, lalu integralkan",
    body: `
      <p class="lede">Beberapa fungsi rasional tidak cocok dengan aturan mana pun apa adanya; sedikit aljabar terlebih dahulu mengubahnya menjadi bentuk yang cocok. <b>Pembagian bersusun</b>, ketika derajat pembilang paling sedikit sama dengan derajat penyebut:</p>
      ${td(R`\frac{x^2+2x+2}{x+1} = (x + 1) + \frac{1}{x+1}`)}
      ${al(R`&\int_0^2 \frac{x^2+2x+2}{x+1}\,dx`, R`&= \Big[\frac{x^2}{2} + x + \ln|x+1|\Big]_0^2`, R`&= 4 + \ln 3 \approx ${f(M.DIV10, 3)}`)}
      <p>Di atas, lapisan merah di atas ${ti("x + 1")} terangkat: itu adalah ${ti(R`\tfrac{1}{x+1}`)} saja.</p>
      <p><b>Melengkapkan kuadrat</b>, untuk penyebut kuadrat tanpa akar real, lalu ${ti(R`\int \frac{du}{u^2 + a^2} = \frac1a\arctan\frac ua`)}:</p>
      ${al(R`\int_{-1}^{1} \frac{4\,dx}{(x+1)^2 + 4} &= \Big[2\arctan\frac{x+1}{2}\Big]_{-1}^{1}`, R`&= 2\cdot\frac\pi4 = \frac\pi2`)}
      <p>Di bawah: ${ti(R`\tfrac{4}{x^2+4}`)} bergeser ke kiri sejauh 1 menuju ${ti(R`\tfrac{4}{x^2+2x+5}`)}. Melengkapkan kuadrat adalah sebuah pergeseran.</p>
    `,
    cam: { target: [ST.div + 0.6, 0.55, 0], az: -3, el: 3, dist: 28 }, lit: 'quotient', look: {}, scene: 'div',
    fig: "Hasil bagi ditambah sisa; sebuah pergeseran",
  },
  {
    kicker: "6.11 · BC", title: "Integrasi parsial", sub: "aturan hasil kali, dijalankan terbalik",
    body: `
      <p class="lede">Aturan hasil kali ${ti(R`(uv)' = u'v + uv'`)}, jika diintegralkan dan disusun ulang, memberikan</p>
      ${td(R`\int u\,dv = uv - \int v\,du`)}
      <p>Pilih ${ti('u')} agar menjadi lebih sederhana saat diturunkan dan ${ti('dv')} yang mudah diintegralkan. Untuk ${ti(R`\int_0^1 xe^x\,dx`)} ambil ${ti("u = x")}, ${ti(R`dv = e^x dx`)}, sehingga ${ti("du = dx")}, ${ti(R`v = e^x`)}:</p>
      ${al(R`\int_0^1 x e^x\,dx &= \big[x e^x\big]_0^1 - \int_0^1 e^x\,dx`, R`&= e - (e - 1) = 1`)}
      <p>Gambar memplot ${ti(R`(u, v) = (x, e^x)`)}. Kurva membagi persegi panjang ${ti('uv')} menjadi ${ti(R`\int v\,du`)} di bawahnya (merah) dan ${ti(R`\int u\,dv`)} di sampingnya (biru): di ${ti("x = 1")}, ${ti("(e - 1) + 1 = e")}.</p>
      <p>Pilihan yang sama berlaku untuk ${ti(R`\int x\cos x\,dx = x\sin x + \cos x + C`)}. Untuk ${ti(R`\int \ln x\,dx`)}, ambil ${ti(R`u = \ln x`)}, ${ti("dv = dx")}.</p>
    `,
    cam: { target: [ST.parts + 0.15, 0.1, 0], az: -3, el: 3, dist: 22 }, lit: 'rectP', look: {}, scene: 'parts',
    fig: "uv, dibagi oleh kurva",
  },
  {
    kicker: "6.12 · BC", title: "Pecahan parsial", sub: "pecah, lalu ambil logaritma",
    body: `
      <p class="lede">Jika penyebut dapat difaktorkan menjadi faktor linear yang berbeda, fungsi itu terpecah menjadi pecahan sederhana, yang masing-masing diintegralkan menjadi logaritma.</p>
      ${al(R`\frac{3}{x(x+3)} &= \frac{A}{x} + \frac{B}{x+3}`, R`3 &= A(x+3) + Bx`)}
      <p>Pilih ${ti('x')} untuk meniadakan satu suku: ${ti("x = 0")} memberikan ${ti("3 = 3A")}, sehingga ${ti("A = 1")}; ${ti("x = -3")} memberikan ${ti("3 = -3B")}, sehingga ${ti("B = -1")}.</p>
      ${al(R`&\int_1^3 \Big(\frac1x - \frac{1}{x+3}\Big)dx`, R`&= \Big[\ln\frac{x}{x+3}\Big]_1^3 = \ln\frac12 - \ln\frac14`, R`&= \ln 2 \approx ${f(M.PF12, 3)}`)}
      <p>Pada gambar, ${ti(R`\tfrac1x`)} merah dan ${ti(R`-\tfrac{1}{x+3}`)} biru dijumlahkan, tinggi demi tinggi, menjadi kurva hitam: batang merah naik, batang biru turun kembali, dan keduanya berakhir di kurva itu. Daerah abu-abu adalah ${ti(R`\ln 2`)}. (Jika derajat pembilang tidak kurang dari derajat penyebut, bagi dahulu.)</p>
    `,
    cam: { target: [ST.pf + 0.35, 0.3, 0], az: -3, el: 3, dist: 22 }, lit: 'pieceA', look: {}, scene: 'pf',
    fig: "Dua bagian sederhana, satu kurva",
  },
  {
    kicker: "6.13 · BC", title: "Integral tak wajar", sub: "daerah tak berujung, luas berhingga?",
    body: `
      <p class="lede">Integral pada interval tak hingga, atau dari fungsi yang nilainya membesar tanpa batas, didefinisikan sebagai limit. Jika limitnya ada, integral itu <b>konvergen</b>; jika tidak, integral itu <b>divergen</b>.</p>
      ${al(R`\int_1^\infty \frac{dx}{x^2} &= \lim_{b\to\infty}\Big(1 - \frac1b\Big) = 1`, R`\int_1^\infty \frac{dx}{x} &= \lim_{b\to\infty} \ln b = \infty`)}
      <p>Kedua kurva tampak mirip, tetapi pada gambar bawah daerah merah sejauh ini mendatar di 1, sedangkan yang biru terus naik. Pada ${ti(`b = ${M.B13}`)} keduanya ${f(M.area2(M.B13), 3)} dan ${f(M.area1(M.B13), 3)}; ${ti(R`\ln b`)} melampaui batas mana pun, hanya saja perlahan. Secara umum ${ti(R`\int_1^\infty x^{-p}\,dx`)} konvergen tepat ketika ${ti("p > 1")}.</p>
      <p>Jika fungsi tak terbatas di salah satu ujung, ambil limit di ujung itu:</p>
      ${td(R`\int_0^1 \frac{dx}{\sqrt x} = \lim_{a\to 0^+}\big(2 - 2\sqrt a\big) = 2`)}`,
    cam: { target: [ST.improper + 0.3, -0.45, 0], az: -3, el: 3, dist: 27 }, lit: 'tally', look: {}, scene: 'improper',
    fig: "Satu luas konvergen, satu tidak",
  },
  {
    kicker: '6.14', title: "Memilih teknik", sub: "baca integrannya lebih dulu",
    body: `
      <p class="lede">Sebelum mengintegralkan, perhatikan bentuk integrannya; biasanya bentuk itu menunjukkan metodenya.</p>
      <table class="data">
        <tr><th>integran</th><th>metode</th><th>antiturunan</th><th>${ti(R`\int_0^3`)}</th></tr>
        ${M.PICK.map(p => `<tr><td>${ti(p.tex)}</td><td>${p.how}</td><td>${ti(p.anti)}</td><td>${f(p.val, 3)}</td></tr>`).join('')}
      </table>
      <p>Periksa dengan urutan ini: aturan dasar (setelah dijabarkan, jika perlu); fungsi dikali turunan bagian dalamnya; fungsi rasional dengan derajat pembilang ≥ penyebut; penyebut kuadrat tanpa akar real; pada BC, hasil kali dua jenis fungsi berbeda, atau penyebut dengan faktor linear yang berbeda.</p>
      <p>Waspadai yang mirip: ${ti(R`\frac{2x}{x^2+1}`)} adalah substitusi (logaritma), tetapi ${ti(R`\frac{1}{x^2+1}`)} adalah arctan.</p>`,
    cam: { target: [ST.pick + 0.2, 0.4, 0], az: -3, el: 3, dist: 22 }, lit: 'integrand', look: {}, scene: 'pick',
    fig: "Enam integran, enam metode",
  },
];

const f3 = x => f(x, 3);
export const PLATES = {
  // opener, 6.2, 6.3
  curveR: { text: "Fungsi yang diintegralkan, f(x) = 1 + x²/4 pada [0, 4]. Fungsi ini naik dan cekung ke atas di sana, yang menentukan jumlah mana yang terlalu besar. Luas tepat di bawahnya adalah 28/3.", facts: () => [['f(0), f(4)', '1, 5'], ['antiderivative', "x + x³/12"], ["luas eksak", f3(M.EXACT)]] },
  slabsR: { text: "Setiap lempengan adalah satu suku jumlah: tinggi kali lebar Δx. Tingginya diambil dari ujung kiri, ujung kanan, atau tengah bagiannya; trapesium memakai kedua ujung. Semakin banyak bagian, semakin kecil galatnya.", facts: s => {
    const k = live.cyc ? M.kindAt(s.c) : 'right', n = live.cyc ? M.N2 : live.open ? M.N0 : M.nAt(s.c), v = M.sum(k, n);
    return [['kind', k], ['n', `${n}`], ["Δx", f3(4 / n)], ['sum', f3(v)], ['exact', f3(M.EXACT)], ['error', f3(v - M.EXACT)]]; } },
  // 6.1
  rate: { text: "Kecepatan v(t) = t(4 − t) m/s. Di atas sumbu partikel bergerak maju; di bawahnya, mundur. Luas di bawah kurva, dengan luas di bawah sumbu dihitung negatif, adalah perpindahan.", facts: () => [["luas 0–4 s", `+${f3(M.FWD1)} m`], ["luas 4–5 s", `−${f3(M.BACK1)} m`], ['displacement', `${f3(M.DISP1)} m`], ['distance', `${f3(M.DIST1)} m`]] },
  now: { text: "Saat ketika luas telah tersapu. Lajunya di sini adalah seberapa cepat luas, dan juga posisi, berubah.", facts: s => { const t = M.flowT(s.c); return [['t', `${f(t)} s`], ['v(t)', `${f(M.v1(t))} m/s`], ["luas sejauh ini", `${f3(M.X1(t))} m`]]; } },
  track: { text: "Posisi partikel: luas bertanda dari 0 sampai sekarang. Partikel bergerak maju selama v > 0, berhenti di t = 4 lalu kembali.", facts: s => { const t = M.flowT(s.c), x = M.X1(t), d = t <= 4 ? x : M.FWD1 + (M.FWD1 - x); return [['t', `${f(t)} s`], ['position', `${f3(x)} m`], ["jarak sejauh ini", `${f3(d)} m`]]; } },
  // 6.4–6.5
  fGraph: { text: "f: setengah lingkaran berjari-jari 2 berpusat di titik asal, lalu ruas garis dari (2, 0) ke (4, −2) dan satu lagi naik ke (6, 0). Luas di atas sumbu menambah g; luas di bawah mengurangi.", facts: s => { const x = M.accX(s.c); return [['x', f(x)], ['f(x)', f3(M.fS(x))], ["luas di atas", '2π'], ["luas di bawah", '4']]; } },
  gGraph: { text: "g(x) = ∫ f(t) dt dari −2 sampai x, luas bertanda sejauh ini. Abu-abu adalah seluruh grafik; merah adalah bagian yang telah tersapu.", facts: s => { const x = M.accX(s.c); return [['x', f(x)], ['g(x)', f3(M.gS(x))], ['g(−2), g(2), g(6)', `0, ${f3(2 * Math.PI)}, ${f3(M.gS(6))}`]]; } },
  tangentG: { text: "Garis singgung g di x. Kemiringannya adalah f(x), terbaca langsung dari grafik di atas: Teorema Dasar Kalkulus, d/dx ∫ f(t) dt = f(x).", facts: s => { const x = M.accX(s.c), h = 1e-4; return [['x', f(x)], ["kemiringan g (numerik)", f3((M.gS(x + h) - M.gS(x - h)) / (2 * h))], ['f(x)', f3(M.fS(x))]]; } },
  features: { text: "g mencapai maksimum di tempat f berganti dari positif ke negatif (x = 2), dan memiliki titik belok di tempat f berbalik arah (x = 0, puncaknya, dan x = 4, titik terendahnya).", facts: () => [['max', `g(2) = 2π ≈ ${f3(2 * Math.PI)}`], ['inflection', `g(0) = π ≈ ${f3(Math.PI)}`], ['inflection', `g(4) = 2π − 2 ≈ ${f3(M.gS(4))}`], ["min. mutlak", "g(−2) = 0"]] },
  // 6.6
  fProp: { text: "f yang sama: setengah lingkaran, lalu segitiga di bawah sumbu.", facts: () => [["∫ dari −2 sampai 2", `2π ≈ ${f3(2 * Math.PI)}`], ["∫ dari 2 sampai 6", '−4'], ["∫ dari −2 sampai 6", `2π − 4 ≈ ${f3(M.intS(-2, 6))}`]] },
  splitC: { text: "Bagi [−2, 6] di c: integral dari −2 sampai c (merah) ditambah integral dari c sampai 6 (biru) sama dengan keseluruhan, di mana pun c berada.", facts: s => { const c = M.propC(s.c), l = M.intS(-2, c), r = M.intS(c, 6); return [['c', f(c)], ["∫ dari −2 sampai c", f3(l)], ["∫ dari c sampai 6", f3(r)], ['sum', f3(l + r)]]; } },
  // 6.7
  fFtc: { text: "f(x) = x². Luas merah berjalan dari a = 1 sampai b.", facts: s => { const b = M.ftcB(s.c); return [['b', f(b)], ["luas (Simpson)", f3(M.simpson(M.f7, 1, Math.max(b, 1)))]]; } },
  FFtc: { text: "F(x) = x³/3 + C. Setiap C memberi antiturunan dari x²; gambar terus mengubahnya.", facts: s => [["C sekarang", f(M.ftcC(s.c))], ['F′(x)', 'x²']] },
  rise: { text: "Kenaikan F dari x = a sampai x = b. Nilainya sama dengan luas di bawah f, dan C, yang mengangkat kedua ujung sama besar, saling menghapus.", facts: s => { const b = M.ftcB(s.c), C = M.ftcC(s.c); return [['F(a)', f3(M.F7(1) + C)], ['F(b)', f3(M.F7(b) + C)], ['F(b) − F(a)', f3(M.F7(b) - M.F7(1))], ["pada b = 2", `7/3 ≈ ${f3(M.FTC7)}`]]; } },
  // 6.8
  family: { text: "Antiturunan dari x² − 1 berbeda dengan suatu konstanta: masing-masing adalah x³/3 − x yang digeser ke atas atau ke bawah. Di setiap x garis singgungnya sejajar.", facts: s => { const x = M.famX(s.c); return [['x', f(x)], ["kemiringan masing-masing", f3(M.f8(x))], ["C ditampilkan", '−2, −1, 0, 1, 2']] } },
  picked: { text: "Syarat awal memilih satu anggota: F(0) = 1 memberi 0 − 0 + C = 1, sehingga F(x) = x³/3 − x + 1.", facts: s => { const x = M.famX(s.c); return [['F(x)', "x³/3 − x + 1"], ['F(0)', '1'], [`F(${f(x)})`, f3(M.F8(x) + 1)]]; } },
  // 6.9
  xSide: { text: "Integral seperti yang tertulis, dalam x: 2x cos(x²) dari 0 sampai √(π/2).", facts: s => { const x = M.subX(s.c); return [['x', f3(x)], ["luas sejauh ini", f3(M.simpson(M.h9, 0, x))]]; } },
  uSide: { text: "Setelah u = x²: cos u dari 0 sampai π/2. Luasnya sejauh ini adalah sin u.", facts: s => { const x = M.subX(s.c); return [["u = x²", f3(x * x)], ["luas sejauh ini, sin u", f3(Math.sin(x * x))]]; } },
  strips: { text: "Sebuah jalur selebar dx di x, dan di mana ia mendarat dalam u: di x², lebarnya (x + dx)² − x² ≈ 2x dx. Lebih tinggi dan lebih tipis, atau lebih pendek dan lebih lebar: luasnya sama.", facts: s => { const x = M.subX(s.c), x2 = Math.min(x + M.DX9, M.XB9); return [["lebar dalam x", f3(x2 - x)], ["lebar dalam u", f3(x2 * x2 - x * x)], ["luas dalam x", f3(M.simpson(M.h9, x, x2, 40))], ["luas dalam u", f3(Math.sin(x2 * x2) - Math.sin(x * x))]]; } },
  // 6.10
  quotient: { text: "Pembagian bersusun: (x² + 2x + 2) ÷ (x + 1) = x + 1, sisa 1. Garis biru adalah hasil bagi x + 1; lapisan merah adalah 1/(x + 1).", facts: () => [["∫₀² (x + 1)", '4'], ["∫₀² 1/(x + 1)", `ln 3 ≈ ${f3(Math.log(3))}`], ['total', f3(M.DIV10)]] },
  square: { text: "x² + 2x + 5 = (x + 1)² + 4, jadi kurvanya adalah 4/(u² + 4) yang digeser ke kiri 1, dan integralnya berupa arctan.", facts: s => [["pergeseran sekarang", f(M.shift10(s.c))], ["∫ dari −1 sampai 1", `π/2 ≈ ${f3(M.SQV10)}`]] },
  // 6.11
  curveP: { text: "Kurva yang dilukis oleh (u, v) = (x, eˣ) ketika x berjalan dari 0 sampai 1.", facts: s => { const x = M.partsS(s.c); return [['x', f3(x)], ['u', f3(x)], ['v', f3(Math.exp(x))]]; } },
  rectP: { text: "Persegi panjang dengan sudut (u, v) memiliki luas uv. Kurva membaginya menjadi ∫ v du (merah, di bawah kurva) dan ∫ u dv (biru, di sampingnya). Itulah integrasi parsial, dalam bentuk gambar.", facts: s => { const x = M.partsS(s.c); return [['uv', f3(x * Math.exp(x))], ["∫ v du", f3(M.vdu(x))], ["∫ u dv", f3(M.udv(x))], ['sum', f3(M.vdu(x) + M.udv(x))]]; } },
  // 6.12
  fPf: { text: "Integran 3/(x(x + 3)), jumlah dari dua bagiannya. Luas abu-abu dari 1 sampai 3 adalah ln 2.", facts: s => { const x = M.pfX(s.c); return [['x', f(x)], ['f(x)', f3(M.f12(x))], ["∫ dari 1 sampai 3", `ln 2 ≈ ${f3(M.PF12)}`]]; } },
  pieceA: { text: "1/x: bagian A/x dengan A = 1, diperoleh dengan memasukkan x = 0 ke 3 = A(x + 3) + Bx.", facts: s => { const x = M.pfX(s.c); return [['x', f(x)], ['1/x', f3(M.pA12(x))], ["∫ dari 1 sampai 3", `ln 3 ≈ ${f3(Math.log(3))}`]]; } },
  pieceB: { text: "−1/(x + 3): bagian B/(x + 3) dengan B = −1, diperoleh dengan memasukkan x = −3.", facts: s => { const x = M.pfX(s.c); return [['x', f(x)], ["−1/(x + 3)", f3(M.pB12(x))], ["∫ dari 1 sampai 3", `−ln (6/4) ≈ ${f3(-Math.log(1.5))}`]]; } },
  // 6.13
  inv1: { text: "y = 1/x. Luas dari 1 sampai b adalah ln b, yang tumbuh tanpa batas: ∫ dari 1 sampai ∞ divergen.", facts: s => { const b = M.impB(s.c); return [['b', f(b)], ['area', f3(M.area1(b))], ["saat b → ∞", '∞']]; } },
  inv2: { text: "y = 1/x². Luas dari 1 sampai b adalah 1 − 1/b, yang tidak pernah melampaui 1: ∫ dari 1 sampai ∞ konvergen ke 1.", facts: s => { const b = M.impB(s.c); return [['b', f(b)], ['area', f3(M.area2(b))], ["saat b → ∞", '1']]; } },
  tally: { text: "Kedua luas sebagai fungsi dari b. 1 − 1/b mendekati garis merah di 1; ln b terus naik.", facts: s => { const b = M.impB(s.c); return [['b', f(b)], ["1 − 1/b", f3(M.area2(b))], ["ln b", f3(M.area1(b))], ["pada b = 1000", `${f3(M.area2(1000))}, ${f3(M.area1(1000))}`]]; } },
  // 6.14
  integrand: { text: "Satu integran pada satu waktu, masing-masing berubah menjadi yang berikutnya. Daerah yang diarsir adalah integralnya dari 0 sampai 3.", facts: s => { const p = M.PICK[M.pickAt(s.c).i]; return [['method', p.how], ["∫ dari 0 sampai 3", f3(p.val)]]; } },
};
