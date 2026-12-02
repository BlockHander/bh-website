// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { SC } from './world.js';
import { tex } from '../engine/tex.js';

const f2 = (x, n = 2) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const g = v => (v < 0 ? '−' : '') + +Math.abs(v).toFixed(3);      // short exact-looking numbers: 4.125, 5, 0.845
const sgn = v => v > 1e-9 ? '+' : v < -1e-9 ? '−' : '0';
const I = s => tex.inline(s);
const D = s => `<div class="eq">${tex(s)}</div>`;
const R = String.raw;
const [c1, c2] = M.MC;
const hmin = M.h(M.HC);

export const PAGES = [
  {
    kicker: "Bab 5", title: "Menganalisis fungsi", sub: "apa kata turunan-turunannya",
    body: `
      <p class="lede">Turunan adalah kemiringan sebuah fungsi. Baca tandanya, dan kamu tahu di mana fungsi naik dan turun; baca tanda turunan kedua, dan kamu tahu ke arah mana fungsi melengkung.</p>
      <p>Sebagian besar bab ini membaca satu fungsi, ditumpuk di atas turunan pertama dan keduanya:</p>
      ${D(R`\begin{aligned} f(x) &= x^3 - 6x^2 + 9x + 1 \\ f'(x) &= 3(x - 1)(x - 3) \\ f''(x) &= 6x - 12 \end{aligned}`)}
      <p>Di titik ${I(R`f'`)} bernilai nol, ${I('f')} datar: sebuah puncak di (${M.MAX[0]}, ${M.MAX[1]}) dan sebuah lembah di (${M.MIN[0]}, ${M.MIN[1]}). Di titik ${I(R`f''`)} berganti tanda, ${I('f')} berganti arah lengkungnya: di (${M.INFL[0]}, ${M.INFL[1]}). Garis-garis vertikal menghubungkan setiap ciri dengan penyebabnya.</p>
      <p>Bab ini ditutup dengan hasil akhirnya: lahan terluas yang bisa dipagari, kotak terbesar yang bisa dilipat dari selembar bahan, dan titik tertinggi pada kurva yang bukan fungsi.</p>`,
    cam: { target: [SC.stack + 0.3, 7.2, 0], az: -24, el: 8, dist: 46 }, lit: 'stackNow', look: {}, scene: 'stack',
    fig: "Sebuah fungsi di atas turunan-turunannya",
  },
  {
    kicker: '5.1', title: "Teorema Nilai Rata-rata", sub: "di suatu titik, nilai sesaat sama dengan rata-rata",
    body: `
      <p class="lede">Jika ${I('f')} kontinu pada ${I("[a, b]")} dan terdiferensialkan pada ${I("(a, b)")}, maka di suatu ${I('c')} di antaranya, garis singgung sejajar dengan garis sekan:</p>
      ${D(R`f'(c) = \frac{f(b) - f(a)}{b - a}`)}
      <p>Pada ${I(`[${M.MA}, ${M.MB}]`)} garis sekan biru berjalan dari (${M.MA}, ${M.f(M.MA)}) ke (${M.MB}, ${M.f(M.MB)}), dengan kemiringan ${I(R`\tfrac{${M.f(M.MB)} - ${M.f(M.MA)}}{${M.MB} - ${M.MA}} = ${M.MS}`)}. Dengan menetapkan ${I(R`3c^2 - 12c + 9 = ${M.MS}`)}:</p>
      ${D(R`c = 2 \pm \tfrac{2}{\sqrt3} \approx ${f2(c1, 3)},\ ${f2(c2, 3)}`)}
      <p>Keduanya terletak di dalam interval, jadi di sini ada dua. Teorema menjamin sedikitnya satu; teorema tidak menyebutkan di mana.</p>
      <p><b>Teorema Rolle</b> adalah kasus datarnya: jika juga ${I('f(a) = f(b)')}, maka ada ${I(R`f'(c) = 0`)}. Di sini ${I(`f(${M.RA}) = f(${M.RB}) = ${M.f(M.RA)}`)}, dan ${I(R`f'(1) = 0`)}.</p>
      <p>Syaratnya penting: ${I('|x|')} pada ${I('[-1, 1]')} memiliki ujung yang sama tetapi ada sudut tajam, dan tidak ada garis singgung datar di mana pun.</p>`,
    cam: { target: [SC.mvt, 3.1, 0], az: -8, el: 5, dist: 25 }, lit: 'mvtTan', look: {}, scene: 'mvt',
    fig: "Garis sekan dan garis singgung yang sejajar",
  },
  {
    kicker: '5.2', title: "Nilai ekstrem", sub: "global dan lokal, serta ke mana harus mencari",
    body: `
      <p class="lede">Maksimum <b>mutlak</b> (global) adalah nilai terbesar pada seluruh daerah asal yang ditinjau. Maksimum <b>relatif</b> (lokal) hanya terbesar di antara nilai-nilai di sekitarnya. Minimum juga demikian.</p>
      <p><b>Teorema Nilai Ekstrem.</b> Fungsi yang kontinu pada interval tertutup ${I("[a, b]")} memiliki maksimum mutlak dan minimum mutlak di sana. Kedua syarat itu penting: pada seluruh garis bilangan real, ${I('f')} ini tidak memiliki keduanya, karena menuju ${I(R`\pm\infty`)}.</p>
      <p>Nilai ekstrem hanya dapat terjadi di <b>titik kritis</b>, yaitu ${I('x')} di bagian dalam interval tempat ${I(R`f'(x) = 0`)} atau ${I(R`f'(x)`)} tidak ada, atau di titik ujung. Untuk ${I('f')} kita:</p>
      ${D(R`f'(x) = 3(x - 1)(x - 3)`)}
      <p>bernilai nol di ${I("x = 1")} dan ${I("x = 3")}, yaitu titik-titik kritis. Pada ${I(`[${M.EA}, ${M.EB}]`)} garis biru yang turun pertama kali menyentuh grafik pada ketinggian ${M.f(M.C1)} (maksimum mutlak, di ${I("x = 1")}) dan terakhir di ${M.f(M.C2)} (minimum mutlak, di ${I("x = 3")}). Masing-masing juga merupakan nilai ekstrem relatif.</p>
      <p>Titik kritis hanyalah kandidat: ${I(R`f'`)} bisa nol tanpa adanya nilai ekstrem (5.4).</p>`,
    cam: { target: [SC.evt, 3.1, 0], az: 7, el: 5, dist: 25 }, lit: 'interval', look: {}, scene: 'evt',
    fig: `f pada [${M.EA}, ${M.EB}]`,
  },
  {
    kicker: '5.3', title: "Naik dan turun", sub: "tanda f′",
    body: `
      <p class="lede">Jika ${I(R`f'(x) > 0`)} pada suatu interval, maka ${I('f')} naik di sana; jika ${I(R`f'(x) < 0`)}, maka turun. Garis singgung miring ke atas atau ke bawah, dan kemiringannya adalah tinggi ${I(R`f'`)}.</p>
      <p>Untuk menentukan interval, cari di mana ${I(R`f'`)} bernilai nol atau tidak terdefinisi, lalu uji satu titik pada setiap bagian. ${I(R`f'`)} hanya dapat berganti tanda di titik-titik itu.</p>
      <table class="data">
        <tr><th>interval</th><th>uji</th><th>${I(R`f'`)}</th><th>${I('f')}</th></tr>
        <tr><td>${I("x < 1")}</td><td>${I(`f'(0) = ${M.df(0)}`)}</td><td>+</td><td>naik</td></tr>
        <tr><td>${I("1 < x < 3")}</td><td>${I(`f'(2) = ${M.df(2)}`)}</td><td>−</td><td>turun</td></tr>
        <tr><td>${I("x > 3")}</td><td>${I(`f'(4) = ${M.df(4)}`)}</td><td>+</td><td>naik</td></tr>
      </table>
      <p>Jadi ${I('f')} naik pada ${I(R`(-\infty, 1]`)} dan ${I(R`[3, \infty)`)}, dan turun pada ${I('[1, 3]')}. Biru berarti naik, merah berarti turun, di atas dan di bawah.</p>
      <p>Pada ujian AP, berikan alasan dengan tanda: “${I('f')} turun pada ${I('(1, 3)')} karena ${I(R`f'(x) < 0`)} di sana.”</p>`,
    cam: { target: [SC.inc, 5.0, 0], az: -6, el: 4, dist: 35 }, lit: 'incNow', look: {}, scene: 'inc',
    fig: "Tanda f′",
  },
  {
    kicker: '5.4', title: "Uji turunan pertama", sub: "apakah tandanya berubah?",
    body: `
      <p class="lede">Pada titik kritis ${I('c')}, perhatikan tanda ${I(R`f'`)} di kedua sisinya. Dari + ke −, ${I('f')} memiliki maksimum relatif; dari − ke +, minimum relatif; jika tidak berubah, bukan keduanya.</p>
      <p>Ambil ${I(R`g(x) = \tfrac{x^4 - 4x^3}{9}`)}, sehingga</p>
      ${D(R`g'(x) = \frac{4x^2(x - 3)}{9}`)}
      <p>bernilai nol di ${I("x = 0")} dan ${I("x = 3")}. Uji setiap bagian:</p>
      <table class="data">
        <tr><th></th><th>${I("x < 0")}</th><th>${I("0 < x < 3")}</th><th>${I("x > 3")}</th></tr>
        <tr><td>${I(R`g'`)}</td><td>${I(`g'(-1) = ${g(M.dg(-1))}`)}</td><td>${I(`g'(1) = ${g(M.dg(1))}`)}</td><td>${I(`g'(4) = ${g(M.dg(4))}`)}</td></tr>
        <tr><td>tanda</td><td>−</td><td>−</td><td>+</td></tr>
      </table>
      <p>Di ${I("x = 0")} garis singgungnya datar, tetapi ${I('g')} turun sebelum dan sesudahnya: tidak ada ekstrem. Di ${I("x = 3")}, ${I(R`g'`)} berubah dari − ke +, sehingga ${I('g')} memiliki minimum relatif, ${I(`g(3) = ${M.g(3)}`)}.</p>
      <p>Berikan alasan dengan kata-kata itu: “${I('g')} memiliki minimum relatif di ${I("x = 3")} karena ${I(R`g'`)} berubah dari negatif ke positif di sana.” Hanya menulis “${I(R`g'(3) = 0`)}” tidak cukup.</p>`,
    cam: { target: [SC.fdt + 0.1, 4.9, 0], az: 6, el: 4, dist: 35 }, lit: 'fdtMin', look: {}, scene: 'fdt',
    fig: "Perubahan tanda g′",
  },
  {
    kicker: '5.5', title: "Uji kandidat", sub: "nilai ekstrem mutlak pada interval tertutup",
    body: `
      <p class="lede">Pada interval tertutup, Teorema Nilai Ekstrem menjamin adanya maksimum dan minimum mutlak, dan keduanya hanya dapat berada di titik kritis atau titik ujung. Jadi daftarkan kandidatnya, hitung nilainya, lalu bandingkan.</p>
      <p>Ambil ${I(R`h(x) = x - 2\sin x`)} pada ${I(R`[0, \pi]`)}. Maka ${I(R`h'(x) = 1 - 2\cos x = 0`)} ketika ${I(R`\cos x = \tfrac12`)}, di ${I(R`x = \tfrac{\pi}{3}`)}.</p>
      <table class="data">
        <tr><th>kandidat</th><th>${I('h(x)')}</th></tr>
        <tr><td>${I("x = 0")} (titik ujung)</td><td>${I(`${g(M.h(0))}`)}</td></tr>
        <tr><td>${I(R`x = \tfrac{\pi}{3}`)} (kritis)</td><td>${I(R`\tfrac{\pi}{3} - \sqrt3 \approx ${f2(hmin, 3)}`)}</td></tr>
        <tr><td>${I(R`x = \pi`)} (titik ujung)</td><td>${I(R`\pi \approx ${f2(M.HB, 3)}`)}</td></tr>
      </table>
      <p>Maksimum mutlaknya adalah ${I(R`\pi`)}, di titik ujung ${I(R`x = \pi`)}, tempat ${I(R`h'`)} sama sekali tidak nol. Minimum mutlaknya adalah ${I(R`\tfrac{\pi}{3} - \sqrt3`)}, di ${I(R`x = \tfrac{\pi}{3}`)}. Batang-batang itu menunjukkan ketiga tinggi tersebut.</p>
      <p>Tidak perlu diagram tanda: cukup nilai-nilainya. Lupa memeriksa titik ujung adalah kesalahan klasik.</p>`,
    cam: { target: [SC.cand + 0.2, 1.5, 0], az: -10, el: 8, dist: 26 }, lit: 'candidates', look: {}, scene: 'cand',
    fig: "Tiga kandidat",
  },
  {
    kicker: '5.6', title: "Kecekungan", sub: "ke arah mana grafik melengkung",
    body: `
      <p class="lede">${I('f')} <b>cekung ke atas</b> di tempat ${I(R`f'`)} naik: kemiringannya bertambah, dan grafik berada di atas garis-garis singgungnya. Grafik <b>cekung ke bawah</b> di tempat ${I(R`f'`)} turun. Jadi tanda ${I(R`f''`)} yang menentukannya.</p>
      ${D(R`f''(x) = 6x - 12\ \begin{cases} < 0, & x < 2 \\ > 0, & x > 2 \end{cases}`)}
      <p>sehingga ${I('f')} cekung ke bawah pada ${I(R`(-\infty, 2)`)} dan cekung ke atas pada ${I(R`(2, \infty)`)}.</p>
      <p><b>Titik belok</b> adalah titik di mana ${I('f')} kontinu dan kecekungannya berubah: di sini ${I(`(${M.INFL[0]}, ${M.INFL[1]})`)}. Celah berarsir antara kurva dan garis singgungnya berpindah sisi saat melewati titik itu.</p>
      <p>${I(R`f''(c) = 0`)} saja tidak cukup. Untuk ${I("y = x^4")}, ${I(R`y''(0) = 0`)}, namun ${I(R`y'' = 12x^2 \ge 0`)} di kedua sisi: cekung ke atas seluruhnya, tanpa titik belok. Seperti pada ekstrem, carilah <b>perubahan tanda</b>.</p>`,
    cam: { target: [SC.conc, 5.0, 0], az: -6, el: 4, dist: 35 }, lit: 'concNow', look: {}, scene: 'conc',
    fig: "Cekung ke bawah, lalu cekung ke atas",
  },
  {
    kicker: '5.7', title: "Uji turunan kedua", sub: "tutup atau mangkuk",
    body: `
      <p class="lede">Di tempat ${I(R`f'(c) = 0`)}, kecekungan yang menentukan: jika ${I(R`f''(c) < 0`)} grafiknya berbentuk topi dan ${I('f(c)')} adalah maksimum relatif; jika ${I(R`f''(c) > 0`)}, berbentuk cangkir dan merupakan minimum relatif.</p>
      ${D(R`\begin{aligned} f''(1) &= ${M.d2f(1)} < 0 &&\Rightarrow \text{max} \\ f''(3) &= ${M.d2f(3)} > 0 &&\Rightarrow \text{min} \end{aligned}`)}
      <p>sehingga ${I(`f(1) = ${M.f(1)}`)} adalah maksimum relatif dan ${I(`f(3) = ${M.f(3)}`)} minimum relatif.</p>
      <p>Parabola merah memiliki tinggi, kemiringan, dan turunan kedua yang sama dengan titik ini. Parabola itu terbuka ke bawah di mana pun ${I(R`f'' < 0`)}, ke atas di mana pun ${I(R`f'' > 0`)}, dan berada datar tepat di puncak.</p>
      <p>Jika ${I(R`f''(c) = 0`)} uji ini tidak memberi kesimpulan. Untuk ${I('g')} pada halaman 5.4, ${I(R`g''(0) = 0`)} dan ${I("x = 0")} bukan ekstrem, tetapi ${I('x^4')} memiliki ${I(R`y''(0) = 0`)} dan sebuah minimum. Gunakan uji turunan pertama.</p>
      <p>Jika fungsi kontinu hanya memiliki satu titik kritis pada suatu interval, dan titik itu ekstrem relatif, maka titik itu juga ekstrem mutlak di sana. Optimasi memakai hal ini.</p>`,
    cam: { target: [SC.sdt, 3.1, 0], az: 6, el: 5, dist: 25 }, lit: 'sdtNow', look: {}, scene: 'sdt',
    fig: "Parabola yang cocok",
  },
  {
    kicker: '5.8', title: "Membuat sketsa f, f′ dan f″", sub: "satu tabel, tiga grafik",
    body: `
      <p class="lede">Setiap grafik adalah kemiringan dari grafik di atasnya. Gabungkan tanda-tandanya dalam satu tabel, maka bentuk ${I('f')} mengikuti.</p>
      <table class="data">
        <tr><th></th><th>${I(R`f'`)}</th><th>${I(R`f''`)}</th><th>${I('f')}</th></tr>
        <tr><td>${I("x < 1")}</td><td>+</td><td>−</td><td>naik, cekung ke bawah</td></tr>
        <tr><td>${I("1 < x < 2")}</td><td>−</td><td>−</td><td>turun, cekung ke bawah</td></tr>
        <tr><td>${I("2 < x < 3")}</td><td>−</td><td>+</td><td>turun, cekung ke atas</td></tr>
        <tr><td>${I("x > 3")}</td><td>+</td><td>+</td><td>naik, cekung ke atas</td></tr>
      </table>
      <p>Sejajarkan ciri-cirinya sepanjang kolom:</p>
      <ul class="rules">
        <li>nol dari ${I(R`f'`)} dengan perubahan tanda ↔ ekstrem dari ${I('f')}</li>
        <li>ekstrem dari ${I(R`f'`)} (nol dari ${I(R`f''`)} dengan perubahan tanda) ↔ titik belok dari ${I('f')}</li>
        <li>${I(R`f'`)} positif ↔ ${I('f')} naik; ${I(R`f'`)} naik ↔ ${I('f')} cekung ke atas</li>
      </ul>
      <p>Untuk membuat sketsa ${I(R`f'`)} dari ${I('f')}: tandai di mana ${I('f')} datar (titik nol), lalu di mana paling curam (puncak dan lembah ${I(R`f'`)}).</p>`,
    cam: { target: [SC.stack, 6.9, 0], az: 0, el: 3, dist: 48 }, lit: 'stackD', look: {}, scene: 'stack',
    fig: "f, f′ dan f″",
  },
  {
    kicker: '5.9', title: "Membaca f dari f′", sub: "ketika yang kamu punya hanya turunannya",
    body: `
      <p class="lede">Soal AP sering hanya memberi grafik turunan. Semua hal tentang di mana ${I('p')} naik dan melengkung dapat dibaca darinya; hanya tinggi ${I('p')} yang memerlukan satu nilai, di sini ${I(`p(0) = ${M.P0}`)}.</p>
      ${D(R`p'(x) = \tfrac14\,x(x - 3)^2`)}
      <ul class="rules">
        <li>${I(R`p' < 0`)} untuk ${I("x < 0")} dan ${I(R`p' > 0`)} setelahnya, kecuali ${I(R`p'(3) = 0`)}: ${I('p')} menurun, lalu meningkat.</li>
        <li>Di ${I("x = 0")}, ${I(R`p'`)} melintas dari − ke +: minimum relatif.</li>
        <li>Di ${I("x = 3")}, ${I(R`p'`)} menyentuh nol tanpa melintas: tidak ada ekstrem.</li>
        <li>${I(R`p'`)} naik pada ${I(R`(-\infty, 1)`)} dan ${I(R`(3, \infty)`)}: ${I('p')} cekung ke atas di sana, cekung ke bawah pada ${I('(1, 3)')}.</li>
        <li>${I(R`p'`)} memiliki maksimum di ${I("x = 1")} dan minimum di ${I("x = 3")}: ${I('p')} memiliki titik belok di keduanya.</li>
      </ul>
      <p>Jadi titik datar di ${I("x = 3")} bukan puncak, melainkan titik belok dengan garis singgung horizontal. Garis singgung merah pada ${I('p')} selalu memiliki kemiringan yang ditunjukkan titik merah pada ${I(R`p'`)}.</p>`,
    cam: { target: [SC.read, 4.8, 0], az: 6, el: 4, dist: 34 }, lit: 'readKey', look: {}, scene: 'read',
    fig: "Diketahui p′, tentukan p",
  },
  {
    kicker: '5.10', title: "Pengantar optimasi", sub: "satu besaran yang dibuat sebesar mungkin",
    body: `
      <p class="lede">Soal optimasi meminta nilai terbesar atau terkecil dari suatu besaran. Tuliskan sebagai fungsi satu variabel, tentukan domain variabel itu, lalu gunakan uji kandidat.</p>
      <p>Seorang petani memiliki pagar sepanjang ${M.FENCE} m untuk mengelilingi sebuah persegi panjang di tepi sungai; sisi sungai tidak memerlukan pagar. Sebut dua sisi yang tegak lurus sungai ${I('x')}. Sisi yang berseberangan dengan sungai mendapat sisanya, ${I(R`${M.FENCE} - 2x`)}:</p>
      ${D(R`A(x) = x(${M.FENCE} - 2x) = ${M.FENCE}x - 2x^2`)}
      <p>untuk ${I(R`0 \le x \le ${M.FENCE / 2}`)}. Maka</p>
      ${D(R`A'(x) = ${M.FENCE} - 4x = 0 \implies x = ${M.FX}`)}
      <table class="data">
        <tr><th>${I('x')} (m)</th><td>0</td><td>${M.FX}</td><td>${M.FENCE / 2}</td></tr>
        <tr><th>${I('A')} (m²)</th><td>0</td><td>${M.FAREA}</td><td>0</td></tr>
      </table>
      <p>Ladang terbesar berukuran ${M.FX} m kali ${M.FENCE - 2 * M.FX} m, yaitu ${M.FAREA} m². Perhatikan bahwa sisi di sepanjang sungai dua kali sisi lainnya. Ladang dan titik pada grafik bergerak bersama.</p>`,
    cam: { target: [SC.fence, 1.4, 0.4], az: -6, el: 26, dist: 31 }, lit: 'field', look: {}, scene: 'fence',
    fig: `Pagar ${M.FENCE} m`,
  },
  {
    kicker: '5.11', title: "Menyelesaikan soal optimasi", sub: "kotak terbuka",
    body: `
      <p class="lede">Selembar kertas persegi ${M.SHEET} cm dipotong persegi berukuran sisi ${I('x')} dari setiap sudutnya, lalu sisi-sisinya dilipat ke atas menjadi kotak terbuka. ${I('x')} manakah yang menampung paling banyak?</p>
      <p>Alasnya berukuran ${I(R`${M.SHEET} - 2x`)} pada tiap sisi dan tingginya ${I('x')}, sehingga</p>
      ${D(R`V(x) = x(${M.SHEET} - 2x)^2, \quad 0 \le x \le ${M.SHEET / 2}`)}
      <p>Dengan aturan hasil kali dan aturan rantai,</p>
      ${D(R`\begin{aligned} V'(x) &= (${M.SHEET} - 2x)^2 - 4x(${M.SHEET} - 2x) \\ &= (${M.SHEET} - 2x)(${M.SHEET} - 6x) \end{aligned}`)}
      <p>${I(R`V' = 0`)} di ${I(`x = ${M.BX}`)} dan ${I(`x = ${M.SHEET / 2}`)}, sebuah titik ujung. Kandidatnya:</p>
      <table class="data">
        <tr><th>${I('x')} (cm)</th><td>0</td><td>${M.BX}</td><td>${M.SHEET / 2}</td></tr>
        <tr><th>${I('V')} (cm³)</th><td>0</td><td>${M.BVOL}</td><td>0</td></tr>
      </table>
      <p>Kotak terbesar: dalamnya ${M.BX} cm dengan alas persegi ${M.SHEET - 2 * M.BX} cm, ${M.BVOL} cm³. Sebagai pemeriksaan, ${I(R`V' > 0`)} sebelum ${I(`x = ${M.BX}`)} dan ${I(R`V' < 0`)} sesudahnya, sehingga ini satu-satunya maksimum relatif dan karena itu maksimum mutlak.</p>
      <p>Terlalu dangkal, kotak menjadi nampan; terlalu dalam, alasnya hilang.</p>`,
    cam: { target: [SC.box, 2.6, -0.8], az: -18, el: 20, dist: 31 }, lit: 'box', look: {}, scene: 'box',
    fig: "Kotak terbuka terbesar",
  },
  {
    kicker: '5.12', title: "Relasi implisit", sub: "garis singgung dan nilai ekstrem tanpa y = f(x)",
    body: `
      <p class="lede">Kurva seperti ${I(R`x^2 - xy + y^2 = ${M.K}`)} bukan grafik suatu fungsi, tetapi diferensiasi implisit tetap memberi kemiringannya, dan kemiringan itu tetap menemukan titik-titik datar dan vertikalnya.</p>
      ${D(R`2x - y - xy' + 2yy' = 0`)}
      ${D(R`\frac{dy}{dx} = \frac{y - 2x}{2y - x}`)}
      <p><b>Garis singgung horizontal</b>: pembilangnya 0, sehingga ${I("y = 2x")}. Substitusi, ${I(R`x^2 - 2x^2 + 4x^2 = 3`)}, sehingga ${I(R`x = \pm 1`)}: (1, 2) dan (−1, −2).</p>
      <p><b>Garis singgung vertikal</b>: penyebutnya 0 (dan pembilangnya bukan 0), sehingga ${I("x = 2y")}: ${I(R`y = \pm1`)}, di (2, 1) dan (−2, −1).</p>
      <p>Apakah (1, 2) titik tertinggi? Turunkan ${I(R`\frac{dy}{dx}`)} sekali lagi dengan aturan hasil bagi. Di (1, 2), ${I(R`y'`)} dan ${I("y - 2x")} sama-sama 0, sehingga satu suku bertahan:</p>
      ${D(R`\frac{d^2y}{dx^2} = \frac{(y' - 2)(2y - x)}{(2y - x)^2}`)}
      ${D(R`= \frac{(0 - 2)(4 - 1)}{(4 - 1)^2} = ${M.d2yTop < 0 ? '-' : ''}\tfrac{${Math.round(Math.abs(M.d2yTop) * 3)}}{3}`)}
      <p>Sebuah topi: ${I('y')} memiliki maksimum relatif 2 di sana, uji turunan kedua, pada sebuah kurva.</p>`,
    cam: { target: [SC.impl, 0, 0], az: -6, el: 5, dist: 27 }, lit: 'implNow', look: {}, scene: 'impl',
    fig: "x² − xy + y² = 3",
  },
];

const at = (fn, x) => `${f2(fn(x))}`;
const now = (name, x, fn, dfn) => [[name, f2(x)], ['height', at(fn, x)], ['slope', at(dfn, x)]];
export const PLATES = {
  stackF: { text: `Fungsi f(x) = x³ − 6x² + 9x + 1. Fungsi ini naik ke maksimum relatif (${M.MAX[0]}, ${M.MAX[1]}), turun ke minimum relatif (${M.MIN[0]}, ${M.MIN[1]}), dan berubah kecekungan di (${M.INFL[0]}, ${M.INFL[1]}).`, facts: s => now('x', M.stackX(s.c), M.f, M.df) },
  stackD: { text: "f′ adalah kemiringan f. Nilainya nol di tempat f datar (x = 1, 3), positif di tempat f naik, dan negatif di tempat f turun. Titik terendahnya, di x = 2, adalah tempat f turun paling cepat: titik belok.", facts: s => [['x', f2(M.stackX(s.c))], ['f′(x)', at(M.df, M.stackX(s.c))], ["jadi f", M.df(M.stackX(s.c)) > 0 ? 'increasing' : 'decreasing']] },
  stackDD: { text: "f″ adalah kemiringan f′. Negatif di sebelah kiri 2, tempat f cekung ke bawah; positif di sebelah kanan, cekung ke atas.", facts: s => [['x', f2(M.stackX(s.c))], ['f″(x)', at(M.d2f, M.stackX(s.c))], ["jadi f", M.d2f(M.stackX(s.c)) > 0 ? "cekung ke atas" : "cekung ke bawah"]] },
  stackNow: { text: "Nilai x yang sama pada ketiga grafik. Garis singgung merah pada f memiliki kemiringan sama dengan tinggi titik pada f′; garis singgung biru pada f′ memiliki kemiringan sama dengan tinggi titik pada f″.", facts: s => { const x = M.stackX(s.c); return [['x', f2(x)], ['f(x)', at(M.f, x)], ['f′(x)', at(M.df, x)], ['f″(x)', at(M.d2f, x)]]; } },
  mvtF: { text: "f adalah polinomial, sehingga kontinu pada [0, 4] dan terdiferensialkan pada (0, 4): Teorema Nilai Rata-rata berlaku.", facts: () => [['f(0)', `${M.f(0)}`], ['f(4)', `${M.f(4)}`]] },
  secant: { text: `Garis sekan menghubungkan kedua ujung interval. Kemiringannya adalah laju perubahan rata-rata, (${M.f(M.MB)} − ${M.f(M.MA)})/(${M.MB} − ${M.MA}) = ${M.MS}.`, facts: () => [["laju rata-rata", `${M.MS}`]] },
  mvtC: { text: "Pada kedua titik ini laju sesaat sama dengan laju rata-rata: f′(c) = 1. Teorema menjamin sedikitnya satu titik; f ini memiliki dua.", facts: () => M.MC.map((c, i) => [`c${i + 1}`, `${f2(c, 3)}: f′ = ${f2(M.df(c), 3)}`]) },
  rolle: { text: "Teorema Rolle: f(0) = f(3) = 1, jadi di suatu titik pada (0, 3) garis singgungnya mendatar. Titik itu di x = 1, puncaknya.", facts: () => [['f(0) = f(3)', `${M.f(0)}`], ['f′(1)', `${M.df(1)}`]] },
  mvtTan: { text: "Garis singgung bergeser sepanjang interval. Kemiringannya naik dan turun; dua kali ia melewati kemiringan garis sekan, dan di situ ia sejajar dengan garis biru.", facts: s => { const x = M.mvtX(s.c); return [['x', f2(x)], ['f′(x)', f2(M.df(x))], ["kemiringan garis sekan", `${M.MS}`]]; } },
  interval: { text: `Pada interval tertutup [${M.EA}, ${M.EB}], f kontinu, sehingga Teorema Nilai Ekstrem menjamin adanya maksimum dan minimum mutlak. Keduanya berada di antara titik ujung dan titik kritis.`, facts: () => M.ECAND.map(([x, y]) => [`f(${x})`, g(y)]) },
  outside: { text: "Di luar interval, f terus berlanjut: naik tanpa batas ke kanan dan turun tanpa batas ke kiri, sehingga pada seluruh bilangan real f tidak memiliki maksimum atau minimum mutlak.", facts: () => [['f(−0.5)', g(M.f(-0.5))], ['f(4.5)', g(M.f(4.5))]] },
  crit: { text: "Titik kritis: tempat f′ = 0 (atau f′ tidak terdefinisi) di dalam domain. Di sini f′ = 3(x − 1)(x − 3), bernilai nol di 1 dan 3. Keduanya ekstrem relatif; pada interval ini keduanya juga ekstrem mutlak.", facts: () => [['f′(1)', `${M.df(1)}`], ['f(1)', `${M.f(1)}`], ['f′(3)', `${M.df(3)}`], ['f(3)', `${M.f(3)}`]] },
  level: { text: "Sebuah garis mendatar turun melewati interval. Tinggi pertama yang menyentuh grafik adalah maksimum mutlak; yang terakhir adalah minimum mutlak.", facts: s => { const y = M.evtY(s.c); return [["garis di y", f2(y)], ["memotong grafik", y <= M.f(M.C1) && y >= M.f(M.C2) ? 'yes' : 'no']]; } },
  incr: { text: "Di mana f′ > 0 (daerah biru di atas sumbu), f naik (kurva biru).", facts: () => [['f′(0)', `${M.df(0)}`], ['f′(4)', `${M.df(4)}`]] },
  decr: { text: "Di mana f′ < 0 (daerah merah di bawah sumbu), f turun (kurva merah).", facts: () => [['f′(2)', `${M.df(2)}`]] },
  incD: { text: "f′(x) = 3(x − 1)(x − 3) bernilai nol di 1 dan 3, dan hanya bisa berganti tanda di sana. Satu nilai uji per interval menentukan tandanya.", facts: s => [['x', f2(M.incX(s.c))], ['f′(x)', at(M.df, M.incX(s.c))]] },
  incNow: { text: "Garis singgung f dan titik pada f′ memiliki x yang sama. Garis singgung naik, titik di atas sumbu; garis singgung turun, titik di bawah sumbu.", facts: s => { const x = M.incX(s.c), d = M.df(x); return [['x', f2(x)], ['f′(x)', f2(d)], ["f bersifat", d > 0 ? 'increasing' : 'decreasing']]; } },
  fdtG: { text: "g(x) = (x⁴ − 4x³)/9. Merah saat turun, biru setelah naik. Ada dua titik datar tetapi hanya satu ekstrem.", facts: s => now('x', M.fdtX(s.c), M.g, M.dg) },
  fdtD: { text: "g′(x) = 4x²(x − 3)/9. Faktor x² tidak pernah berganti tanda, jadi g′ menyentuh nol di 0 dan tetap negatif; faktor (x − 3) membalik tanda di 3.", facts: s => [['x', f2(M.fdtX(s.c))], ['g′(x)', at(M.dg, M.fdtX(s.c))]] },
  shelf: { text: "Di x = 0 garis singgung mendatar, tetapi g′ negatif di kedua sisi: g terus turun melewati sebuah anak tangga datar. Titik kritis, bukan ekstrem.", facts: () => [['g′(−1)', g(M.dg(-1))], ['g′(0)', '0'], ['g′(1)', g(M.dg(1))]] },
  fdtMin: { text: "Di x = 3, g′ berubah dari negatif ke positif: g berhenti turun dan mulai naik. Minimum relatif, g(3) = −3.", facts: () => [['g′(2)', g(M.dg(2))], ['g′(3)', '0'], ['g′(4)', g(M.dg(4))], ['g(3)', g(M.g(3))]] },
  fdtNow: { text: "Garis singgung g dan titik pada g′ memiliki x yang sama.", facts: s => now('x', M.fdtX(s.c), M.g, M.dg) },
  candH: { text: "h(x) = x − 2 sin x pada [0, π]: turun dahulu, lalu naik. Kontinu pada interval tertutup, jadi ekstrem mutlaknya ada.", facts: s => now('x', M.candX(s.c), M.h, M.dh) },
  candidates: { text: "Tiga kandidat: titik ujung 0 dan π, serta titik kritis π/3 tempat h′ = 0. Bandingkan tingginya; yang terbesar dan terkecil menang.", facts: () => [['h(0)', f2(M.h(0), 3)], ['h(π/3)', f2(hmin, 3)], ['h(π)', f2(M.h(Math.PI), 3)]] },
  candNow: { text: "Garis singgung datar hanya di π/3. Di titik ujung kanan ia masih naik dengan curam, namun di situlah maksimumnya.", facts: s => now('x', M.candX(s.c), M.h, M.dh) },
  concF: { text: "Merah di mana f cekung ke bawah (f″ < 0), biru di mana cekung ke atas (f″ > 0).", facts: s => { const x = M.concX(s.c); return [['x', f2(x)], ['f″(x)', at(M.d2f, x)], ['concave', M.d2f(x) > 0 ? 'up' : 'down']]; } },
  inflect: { text: `Di (${M.INFL[0]}, ${M.INFL[1]}) f″ berubah tanda, sehingga kecekungan berbalik. Di sini juga f′ paling kecil: f turun paling cepat.`, facts: () => [['f″(2)', `${M.d2f(2)}`], ['f′(2)', `${M.df(2)}`]] },
  concD: { text: "f″(x) = 6x − 12: negatif di kiri 2, positif di kanannya.", facts: s => [['x', f2(M.concX(s.c))], ['f″(x)', at(M.d2f, M.concX(s.c))]] },
  concNow: { text: "Celah yang diarsir berada di antara kurva dan garis singgungnya. Cekung ke atas, kurva berada di atas garis singgung (biru); cekung ke bawah, di bawahnya (merah).", facts: s => { const x = M.concX(s.c); return [['x', f2(x)], ['f″(x)', at(M.d2f, x)], ["kurva berada", M.d2f(x) > 0 ? "di atas garis singgungnya" : "di bawah garis singgungnya"]]; } },
  sdtF: { text: "f memiliki titik kritis di 1 dan 3, tempat f′ = 0. Uji turunan kedua menentukan masing-masing hanya dari lengkungannya.", facts: () => [['f″(1)', `${M.d2f(1)}`], ['f″(3)', `${M.d2f(3)}`]] },
  sdtCrit: { text: "Di x = 1, f″ < 0: bentuk topi, jadi maksimum relatif. Di x = 3, f″ > 0: bentuk cawan, minimum relatif.", facts: () => [['f(1)', `${M.f(1)} (max)`], ['f(3)', `${M.f(3)} (min)`]] },
  sdtNow: { text: "Parabola merah memiliki tinggi, kemiringan, dan turunan kedua yang sama dengan f di titik tersebut: q(x) = f(a) + f′(a)(x − a) + ½f″(a)(x − a)². Arah bukaannya ditentukan oleh tanda f″.", facts: s => { const x = M.sdtX(s.c); return [['a', f2(x)], ['f′(a)', at(M.df, x)], ['f″(a)', at(M.d2f, x)], ['opens', M.d2f(x) > 0 ? 'up' : 'down']]; } },
  readD: { text: "Grafik p′(x) = x(x − 3)²/4. Di bawah sumbu p turun; di atasnya p naik. Di mana p′ naik, p cekung ke atas; di mana p′ turun, cekung ke bawah.", facts: s => [['x', f2(M.readX(s.c))], ['p′(x)', at(M.dp, M.readX(s.c))]] },
  readF: { text: "p digambar dari kiri ke kanan, selalu bergerak mengikuti kemiringan yang diberikan p′ dan dimulai dari p(0) = 1. Setiap belokan dan lengkungan adalah akibat p′.", facts: s => now('x', M.readX(s.c), M.p, M.dp) },
  readKey: { text: "x = 0: p′ berubah dari − ke +, minimum relatif p. x = 1: p′ mencapai puncak, jadi p berubah dari cekung ke atas menjadi cekung ke bawah. x = 3: p′ turun hingga nol lalu naik lagi, jadi p memiliki titik belok datar, bukan ekstrem.", facts: () => [['p′(0)', '0'], ['p′(1)', f2(M.dp(1))], ['p′(3)', '0'], ["p″(1), p″(3)", '0, 0']] },
  readNow: { text: "Titik pada p′ dan garis singgung p memiliki x yang sama: tinggi yang satu adalah kemiringan yang lain.", facts: s => now('x', M.readX(s.c), M.p, M.dp) },
  river: { text: "Sungai membatasi satu sisi, jadi hanya tiga sisi yang memerlukan pagar.", facts: () => [['fence', `${M.FENCE} m`]] },
  field: { text: `Dua sisi sepanjang x dan satu sisi sepanjang ${M.FENCE} − 2x. Luas x(${M.FENCE} − 2x) bernilai nol di kedua ujung x dan terbesar di antaranya.`, facts: s => { const x = M.fenceX(s.c); return [['x', `${f2(x, 1)} m`], ["sisi lainnya", `${f2(M.FENCE - 2 * x, 1)} m`], ['area', `${f2(M.area(x), 0)} m²`]]; } },
  fence: { text: `Bagaimanapun ${M.FENCE} m itu dibagi, 2x + (${M.FENCE} − 2x) = ${M.FENCE}. Kendala itu mengubah dua variabel yang tak diketahui menjadi satu.`, facts: s => { const x = M.fenceX(s.c); return [['sides', `2 × ${f2(x, 1)} m`], ['front', `${f2(M.FENCE - 2 * x, 1)} m`]]; } },
  areaGraph: { text: `A(x) = ${M.FENCE}x − 2x² adalah parabola membuka ke bawah. Garis singgungnya datar di x = ${M.FX}, puncaknya: ${M.FAREA} m².`, facts: s => { const x = M.fenceX(s.c); return [['x', `${f2(x, 1)} m`], ['A(x)', `${f2(M.area(x), 0)} m²`], ["A′(x)", `${f2(M.darea(x), 1)} m²/m`]]; } },
  sheet: { text: `Lembaran ${M.SHEET} cm dengan persegi merah bersisi x dipotong dari setiap sudut. Sisanya dilipat ke atas: x menjadi tinggi, ${M.SHEET} − 2x menjadi alas.`, facts: s => [['x', `${f2(M.boxX(s.c), 2)} cm`]] },
  box: { text: "Kotak: alas (30 − 2x) kali (30 − 2x), tinggi x. Kotak dangkal memiliki alas besar dan tinggi kecil; kotak dalam sebaliknya.", facts: s => { const x = M.boxX(s.c); return [['x', `${f2(x)} cm`], ['base', `${f2(M.SHEET - 2 * x)} cm`], ['volume', `${f2(M.vol(x), 0)} cm³`]]; } },
  volGraph: { text: `V(x) = x(30 − 2x)². Garis singgungnya datar di x = ${M.BX} (maksimum, ${M.BVOL} cm³) dan lagi di x = 15, saat kotak tidak punya alas.`, facts: s => { const x = M.boxX(s.c); return [['x', `${f2(x)} cm`], ['V(x)', `${f2(M.vol(x), 0)} cm³`], ['V′(x)', `${f2(M.dvol(x), 1)} cm³/cm`]]; } },
  implC: { text: "x² − xy + y² = 3, sebuah elips miring. Tidak ada satu y = f(x) yang menggambarkannya, tetapi diferensiasi implisit memberi kemiringannya di setiap titik.", facts: s => { const [x, y] = M.ICURVE(M.implTh(s.c)); return [['point', `(${f2(x)}, ${f2(y)})`], ["x² − xy + y²", f2(M.F(x, y))]]; } },
  implH: { text: "Garis singgung mendatar di mana dy/dx = 0: y − 2x = 0. Garis y = 2x memotong kurva di (1, 2), titik tertinggi, dan (−1, −2), titik terendah.", facts: () => [["di (1, 2)", "dy/dx = 0"], ['d²y/dx²', "−2/3: maksimum"]] },
  implV: { text: "Garis singgung tegak di mana penyebut 2y − x = 0 (dan pembilangnya tidak): garis x = 2y memotong kurva di (2, 1) dan (−2, −1), titik paling kanan dan paling kiri.", facts: () => [["di (2, 1)", "dy/dx tidak terdefinisi"], ["pembilang y − 2x", `${M.VR[1] - 2 * M.VR[0]}`]] },
  implNow: { text: "Sebuah titik bergerak mengelilingi kurva bersama garis singgungnya. Kemiringan (y − 2x)/(2y − x) bernilai 0 di puncak dan dasar, dan membesar tak terhingga di sisi-sisinya.", facts: s => { const [x, y] = M.ICURVE(M.implTh(s.c)), d = 2 * y - x; return [['point', `(${f2(x)}, ${f2(y)})`], ['dy/dx', Math.abs(d) < 0.02 ? 'vertical' : f2(M.slope(x, y))]]; } },
};
