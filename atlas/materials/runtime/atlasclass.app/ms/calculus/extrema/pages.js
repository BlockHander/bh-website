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
    kicker: "Bab 5", title: "Menganalisis fungsi", sub: "apa yang dikatakan oleh terbitan",
    body: `
      <p class="lede">Terbitan ialah kecerunan sesuatu fungsi. Baca tandanya dan anda tahu di mana fungsi menaik dan menurun; baca tanda terbitan kedua dan anda tahu ke arah mana ia melengkung.</p>
      <p>Kebanyakan bab ini membaca satu fungsi, disusun di atas terbitan pertama dan keduanya:</p>
      ${D(R`\begin{aligned} f(x) &= x^3 - 6x^2 + 9x + 1 \\ f'(x) &= 3(x - 1)(x - 3) \\ f''(x) &= 6x - 12 \end{aligned}`)}
      <p>Di mana ${I(R`f'`)} ialah sifar, ${I('f')} adalah mendatar: satu puncak di (${M.MAX[0]}, ${M.MAX[1]}) dan satu lembah di (${M.MIN[0]}, ${M.MIN[1]}). Di mana ${I(R`f''`)} bertukar tanda, ${I('f')} bertukar cara ia melengkung: di (${M.INFL[0]}, ${M.INFL[1]}). Garis menegak menghubungkan setiap ciri dengan puncanya.</p>
      <p>Bab ini berakhir dengan hasilnya: medan terbesar yang boleh dipagari, kotak terbesar yang boleh dilipat daripada sehelai kepingan, dan titik tertinggi pada lengkung yang bukan fungsi.</p>`,
    cam: { target: [SC.stack + 0.3, 7.2, 0], az: -24, el: 8, dist: 46 }, lit: 'stackNow', look: {}, scene: 'stack',
    fig: "Fungsi di atas terbitannya",
  },
  {
    kicker: '5.1', title: "Teorem Nilai Min", sub: "di suatu tempat, seketika itu sama dengan purata",
    body: `
      <p class="lede">Jika ${I('f')} selanjar pada ${I("[a, b]")} dan boleh dibezakan pada ${I("(a, b)")}, maka pada suatu ${I('c')} di antaranya, tangen adalah selari dengan sekan:</p>
      ${D(R`f'(c) = \frac{f(b) - f(a)}{b - a}`)}
      <p>Pada ${I(`[${M.MA}, ${M.MB}]`)} sekan biru bermula dari (${M.MA}, ${M.f(M.MA)}) hingga (${M.MB}, ${M.f(M.MB)}), dengan kecerunan ${I(R`\tfrac{${M.f(M.MB)} - ${M.f(M.MA)}}{${M.MB} - ${M.MA}} = ${M.MS}`)}. Menetapkan ${I(R`3c^2 - 12c + 9 = ${M.MS}`)}:</p>
      ${D(R`c = 2 \pm \tfrac{2}{\sqrt3} \approx ${f2(c1, 3)},\ ${f2(c2, 3)}`)}
      <p>Kedua-duanya terletak di dalam, jadi di sini ada dua. Teorem ini menjamin sekurang-kurangnya satu; ia tidak menyatakan di mana.</p>
      <p><b>Teorem Rolle</b> ialah kes mendatar: jika ${I('f(a) = f(b)')} juga, wujud ${I(R`f'(c) = 0`)}. Di sini ${I(`f(${M.RA}) = f(${M.RB}) = ${M.f(M.RA)}`)}, dan ${I(R`f'(1) = 0`)}.</p>
      <p>Syarat itu penting: ${I('|x|')} pada ${I('[-1, 1]')} mempunyai hujung yang sama tetapi ada sudut tajam, dan tiada tangen mendatar di mana-mana.</p>`,
    cam: { target: [SC.mvt, 3.1, 0], az: -8, el: 5, dist: 25 }, lit: 'mvtTan', look: {}, scene: 'mvt',
    fig: "Sekan dan tangen selari",
  },
  {
    kicker: '5.2', title: "Nilai ekstrem", sub: "global dan tempatan, dan di mana hendak mencari",
    body: `
      <p class="lede">Maksimum <b>mutlak</b> (sejagat) ialah nilai terbesar pada seluruh domain yang dikaji. Maksimum <b>relatif</b> (setempat) ialah terbesar hanya dalam kalangan nilai berdekatan. Minimum juga begitu.</p>
      <p><b>Teorem Nilai Ekstrem.</b> Fungsi yang selanjar pada selang tertutup ${I("[a, b]")} mempunyai maksimum mutlak dan minimum mutlak di situ. Kedua-dua syarat penting: pada keseluruhan garis nombor nyata, ${I('f')} ini tidak mempunyai kedua-duanya, kerana ia menuju ke ${I(R`\pm\infty`)}.</p>
      <p>Nilai ekstrem hanya boleh berlaku pada <b>titik kritikal</b>, iaitu ${I('x')} di bahagian dalam di mana ${I(R`f'(x) = 0`)} atau ${I(R`f'(x)`)} tidak wujud, atau pada titik hujung. Bagi ${I('f')} kita:</p>
      ${D(R`f'(x) = 3(x - 1)(x - 3)`)}
      <p>ialah sifar pada ${I("x = 1")} dan ${I("x = 3")}, iaitu titik kritikal. Pada ${I(`[${M.EA}, ${M.EB}]`)} garis biru yang menurun menyentuh graf buat pertama kali pada ketinggian ${M.f(M.C1)} (maksimum mutlak, pada ${I("x = 1")}) dan buat terakhir pada ${M.f(M.C2)} (minimum mutlak, pada ${I("x = 3")}). Setiap satu juga ialah nilai ekstrem relatif.</p>
      <p>Titik kritikal hanyalah calon: ${I(R`f'`)} boleh jadi sifar tanpa nilai ekstrem (5.4).</p>`,
    cam: { target: [SC.evt, 3.1, 0], az: 7, el: 5, dist: 25 }, lit: 'interval', look: {}, scene: 'evt',
    fig: `f pada [${M.EA}, ${M.EB}]`,
  },
  {
    kicker: '5.3', title: "Menokok dan menyusut", sub: "tanda f′",
    body: `
      <p class="lede">Jika ${I(R`f'(x) > 0`)} pada suatu selang, ${I('f')} menokok di situ; jika ${I(R`f'(x) < 0`)}, menyusut. Tangen condong ke atas atau ke bawah, dan kecerunannya ialah ketinggian ${I(R`f'`)}.</p>
      <p>Untuk mencari selang itu, cari titik di mana ${I(R`f'`)} sama dengan sifar atau tidak tertakrif, kemudian uji satu titik dalam setiap bahagian. ${I(R`f'`)} hanya boleh bertukar tanda pada titik-titik itu.</p>
      <table class="data">
        <tr><th>selang</th><th>ujian</th><th>${I(R`f'`)}</th><th>${I('f')}</th></tr>
        <tr><td>${I("x < 1")}</td><td>${I(`f'(0) = ${M.df(0)}`)}</td><td>+</td><td>menokok</td></tr>
        <tr><td>${I("1 < x < 3")}</td><td>${I(`f'(2) = ${M.df(2)}`)}</td><td>−</td><td>menyusut</td></tr>
        <tr><td>${I("x > 3")}</td><td>${I(`f'(4) = ${M.df(4)}`)}</td><td>+</td><td>menokok</td></tr>
      </table>
      <p>Jadi ${I('f')} menokok pada ${I(R`(-\infty, 1]`)} dan ${I(R`[3, \infty)`)} serta menyusut pada ${I('[1, 3]')}. Biru ialah ke atas, merah ialah ke bawah, di atas dan di bawah.</p>
      <p>Dalam peperiksaan AP, wajarkan dengan tanda: “${I('f')} menyusut pada ${I('(1, 3)')} kerana ${I(R`f'(x) < 0`)} di situ.”</p>`,
    cam: { target: [SC.inc, 5.0, 0], az: -6, el: 4, dist: 35 }, lit: 'incNow', look: {}, scene: 'inc',
    fig: "Tanda f′",
  },
  {
    kicker: '5.4', title: "Ujian terbitan pertama", sub: "adakah tanda berubah?",
    body: `
      <p class="lede">Pada titik kritikal ${I('c')}, lihat tanda ${I(R`f'`)} di kedua-dua belah. Daripada + kepada −, ${I('f')} mempunyai maksimum relatif; daripada − kepada +, minimum relatif; jika tiada perubahan, bukan kedua-duanya.</p>
      <p>Ambil ${I(R`g(x) = \tfrac{x^4 - 4x^3}{9}`)}, maka</p>
      ${D(R`g'(x) = \frac{4x^2(x - 3)}{9}`)}
      <p>sifar pada ${I("x = 0")} dan ${I("x = 3")}. Uji setiap bahagian:</p>
      <table class="data">
        <tr><th></th><th>${I("x < 0")}</th><th>${I("0 < x < 3")}</th><th>${I("x > 3")}</th></tr>
        <tr><td>${I(R`g'`)}</td><td>${I(`g'(-1) = ${g(M.dg(-1))}`)}</td><td>${I(`g'(1) = ${g(M.dg(1))}`)}</td><td>${I(`g'(4) = ${g(M.dg(4))}`)}</td></tr>
        <tr><td>tanda</td><td>−</td><td>−</td><td>+</td></tr>
      </table>
      <p>Pada ${I("x = 0")} tangen adalah mendatar, tetapi ${I('g')} menurun sebelum dan selepasnya: tiada ekstremum. Pada ${I("x = 3")}, ${I(R`g'`)} berubah daripada − kepada +, maka ${I('g')} mempunyai minimum relatif, ${I(`g(3) = ${M.g(3)}`)}.</p>
      <p>Wajarkan dengan kata-kata ini: “${I('g')} mempunyai minimum relatif pada ${I("x = 3")} kerana ${I(R`g'`)} berubah daripada negatif kepada positif di situ.” Menyebut “${I(R`g'(3) = 0`)}” tidak mencukupi.</p>`,
    cam: { target: [SC.fdt + 0.1, 4.9, 0], az: 6, el: 4, dist: 35 }, lit: 'fdtMin', look: {}, scene: 'fdt',
    fig: "Perubahan tanda g′",
  },
  {
    kicker: '5.5', title: "Ujian calon", sub: "ekstrem mutlak pada selang tertutup",
    body: `
      <p class="lede">Pada selang tertutup, Teorem Nilai Ekstrem menjamin maksimum dan minimum mutlak, dan kedua-duanya hanya boleh berada pada titik kritikal atau titik hujung. Maka senaraikan calon-calon itu, nilaikan, dan bandingkan.</p>
      <p>Ambil ${I(R`h(x) = x - 2\sin x`)} pada ${I(R`[0, \pi]`)}. Maka ${I(R`h'(x) = 1 - 2\cos x = 0`)} apabila ${I(R`\cos x = \tfrac12`)}, pada ${I(R`x = \tfrac{\pi}{3}`)}.</p>
      <table class="data">
        <tr><th>calon</th><th>${I('h(x)')}</th></tr>
        <tr><td>${I("x = 0")} (titik hujung)</td><td>${I(`${g(M.h(0))}`)}</td></tr>
        <tr><td>${I(R`x = \tfrac{\pi}{3}`)} (kritikal)</td><td>${I(R`\tfrac{\pi}{3} - \sqrt3 \approx ${f2(hmin, 3)}`)}</td></tr>
        <tr><td>${I(R`x = \pi`)} (titik hujung)</td><td>${I(R`\pi \approx ${f2(M.HB, 3)}`)}</td></tr>
      </table>
      <p>Maksimum mutlak ialah ${I(R`\pi`)}, pada titik hujung ${I(R`x = \pi`)}, di mana ${I(R`h'`)} langsung bukan sifar. Minimum mutlak ialah ${I(R`\tfrac{\pi}{3} - \sqrt3`)}, pada ${I(R`x = \tfrac{\pi}{3}`)}. Bar-bar itu ialah tiga ketinggian tersebut.</p>
      <p>Carta tanda tidak diperlukan: hanya nilai-nilainya. Terlupa titik hujung ialah kesilapan klasik.</p>`,
    cam: { target: [SC.cand + 0.2, 1.5, 0], az: -10, el: 8, dist: 26 }, lit: 'candidates', look: {}, scene: 'cand',
    fig: "Tiga calon",
  },
  {
    kicker: '5.6', title: "Kecekungan", sub: "ke arah mana graf melengkung",
    body: `
      <p class="lede">${I('f')} adalah <b>cekung ke atas</b> di mana ${I(R`f'`)} menokok: kecerunan meningkat, dan graf terletak di atas tangennya. Ia <b>cekung ke bawah</b> di mana ${I(R`f'`)} menyusut. Jadi tanda ${I(R`f''`)} menentukannya.</p>
      ${D(R`f''(x) = 6x - 12\ \begin{cases} < 0, & x < 2 \\ > 0, & x > 2 \end{cases}`)}
      <p>maka ${I('f')} cekung ke bawah pada ${I(R`(-\infty, 2)`)} dan cekung ke atas pada ${I(R`(2, \infty)`)}.</p>
      <p><b>Titik lengkok balas</b> ialah titik di mana ${I('f')} selanjar dan kecekungan berubah: di sini ${I(`(${M.INFL[0]}, ${M.INFL[1]})`)}. Ruang berlorek antara lengkung dan tangennya bertukar sisi apabila melepasi titik itu.</p>
      <p>${I(R`f''(c) = 0`)} sahaja tidak mencukupi. Bagi ${I("y = x^4")}, ${I(R`y''(0) = 0`)}, namun ${I(R`y'' = 12x^2 \ge 0`)} di kedua-dua belah: cekung ke atas sepanjang, tiada titik lengkok balas. Seperti ekstrem, cari <b>perubahan tanda</b>.</p>`,
    cam: { target: [SC.conc, 5.0, 0], az: -6, el: 4, dist: 35 }, lit: 'concNow', look: {}, scene: 'conc',
    fig: "Cekung ke bawah, kemudian ke atas",
  },
  {
    kicker: '5.7', title: "Ujian terbitan kedua", sub: "penutup atau cawan",
    body: `
      <p class="lede">Di mana ${I(R`f'(c) = 0`)}, bentuk lengkung menentukan: jika ${I(R`f''(c) < 0`)} graf berbentuk penutup dan ${I('f(c)')} ialah maksimum relatif; jika ${I(R`f''(c) > 0`)}, berbentuk cawan dan minimum relatif.</p>
      ${D(R`\begin{aligned} f''(1) &= ${M.d2f(1)} < 0 &&\Rightarrow \text{max} \\ f''(3) &= ${M.d2f(3)} > 0 &&\Rightarrow \text{min} \end{aligned}`)}
      <p>maka ${I(`f(1) = ${M.f(1)}`)} ialah maksimum relatif dan ${I(`f(3) = ${M.f(3)}`)} ialah minimum relatif.</p>
      <p>Parabola merah berkongsi ketinggian, kecerunan dan terbitan kedua titik ini. Ia terbuka ke bawah di mana ${I(R`f'' < 0`)}, ke atas di mana ${I(R`f'' > 0`)}, dan terletak mendatar di atas puncak.</p>
      <p>Jika ${I(R`f''(c) = 0`)} ujian itu tidak memberi apa-apa kesimpulan. Bagi ${I('g')} pada halaman 5.4, ${I(R`g''(0) = 0`)} dan ${I("x = 0")} bukan ekstremum, tetapi ${I('x^4')} mempunyai ${I(R`y''(0) = 0`)} dan minimum. Gunakan ujian terbitan pertama.</p>
      <p>Jika fungsi selanjar hanya mempunyai satu titik kritikal pada suatu selang, dan ia ialah ekstrem relatif, ia juga ekstrem mutlak di situ. Pengoptimuman menggunakan ini.</p>`,
    cam: { target: [SC.sdt, 3.1, 0], az: 6, el: 5, dist: 25 }, lit: 'sdtNow', look: {}, scene: 'sdt',
    fig: "Parabola yang sepadan",
  },
  {
    kicker: '5.8', title: "Melakar f, f′ dan f″", sub: "satu jadual, tiga graf",
    body: `
      <p class="lede">Setiap graf ialah kecerunan bagi graf di atasnya. Letakkan tanda-tandanya dalam satu jadual dan bentuk ${I('f')} terhasil.</p>
      <table class="data">
        <tr><th></th><th>${I(R`f'`)}</th><th>${I(R`f''`)}</th><th>${I('f')}</th></tr>
        <tr><td>${I("x < 1")}</td><td>+</td><td>−</td><td>naik, cekung ke bawah</td></tr>
        <tr><td>${I("1 < x < 2")}</td><td>−</td><td>−</td><td>turun, cekung ke bawah</td></tr>
        <tr><td>${I("2 < x < 3")}</td><td>−</td><td>+</td><td>turun, cekung ke atas</td></tr>
        <tr><td>${I("x > 3")}</td><td>+</td><td>+</td><td>naik, cekung ke atas</td></tr>
      </table>
      <p>Sejajarkan ciri-cirinya sepanjang lajur:</p>
      <ul class="rules">
        <li>sifar ${I(R`f'`)} dengan perubahan tanda ↔ ekstrem ${I('f')}</li>
        <li>ekstrem ${I(R`f'`)} (sifar ${I(R`f''`)} dengan perubahan tanda) ↔ titik lengkok balas ${I('f')}</li>
        <li>${I(R`f'`)} positif ↔ ${I('f')} naik; ${I(R`f'`)} naik ↔ ${I('f')} cekung ke atas</li>
      </ul>
      <p>Melakar ${I(R`f'`)} daripada ${I('f')}: tandakan di mana ${I('f')} mendatar (sifar), kemudian di mana ia paling curam (puncak dan lembah ${I(R`f'`)}).</p>`,
    cam: { target: [SC.stack, 6.9, 0], az: 0, el: 3, dist: 48 }, lit: 'stackD', look: {}, scene: 'stack',
    fig: "f, f′ dan f″",
  },
  {
    kicker: '5.9', title: "Membaca f daripada f′", sub: "apabila yang ada hanyalah terbitan",
    body: `
      <p class="lede">Soalan AP selalunya hanya memberi graf terbitan. Segala-galanya tentang di mana ${I('p')} naik dan melengkung boleh dibaca daripadanya; hanya ketinggian ${I('p')} memerlukan satu nilai, iaitu ${I(`p(0) = ${M.P0}`)} di sini.</p>
      ${D(R`p'(x) = \tfrac14\,x(x - 3)^2`)}
      <ul class="rules">
        <li>${I(R`p' < 0`)} untuk ${I("x < 0")} dan ${I(R`p' > 0`)} selepas itu, kecuali ${I(R`p'(3) = 0`)}: ${I('p')} menyusut, kemudian menokok.</li>
        <li>Pada ${I("x = 0")}, ${I(R`p'`)} melintas daripada − kepada +: minimum relatif.</li>
        <li>Pada ${I("x = 3")}, ${I(R`p'`)} menyentuh sifar tanpa melintas: tiada ekstremum.</li>
        <li>${I(R`p'`)} menokok pada ${I(R`(-\infty, 1)`)} dan ${I(R`(3, \infty)`)}: ${I('p')} cekung ke atas di situ, cekung ke bawah pada ${I('(1, 3)')}.</li>
        <li>${I(R`p'`)} mempunyai maksimum pada ${I("x = 1")} dan minimum pada ${I("x = 3")}: ${I('p')} mempunyai titik lengkok balas pada kedua-duanya.</li>
      </ul>
      <p>Jadi titik mendatar pada ${I("x = 3")} bukan puncak tetapi titik lengkok balas dengan tangen mengufuk. Tangen merah pada ${I('p')} sentiasa mempunyai kecerunan yang ditunjukkan oleh titik merah pada ${I(R`p'`)}.</p>`,
    cam: { target: [SC.read, 4.8, 0], az: 6, el: 4, dist: 34 }, lit: 'readKey', look: {}, scene: 'read',
    fig: "Diberi p′, cari p",
  },
  {
    kicker: '5.10', title: "Pengenalan kepada pengoptimuman", sub: "satu kuantiti yang hendak dimaksimumkan",
    body: `
      <p class="lede">Masalah pengoptimuman meminta nilai terbesar atau terkecil bagi suatu kuantiti. Tulis sebagai fungsi satu pemboleh ubah, cari domain pemboleh ubah itu, dan gunakan ujian calon.</p>
      <p>Seorang petani mempunyai ${M.FENCE} m pagar untuk mengepung segi empat tepat di tepi sungai; bahagian tepi sungai tidak memerlukan pagar. Namakan dua sisi yang bertemu sungai sebagai ${I('x')}. Sisi bertentangan sungai mendapat bakinya, ${I(R`${M.FENCE} - 2x`)}:</p>
      ${D(R`A(x) = x(${M.FENCE} - 2x) = ${M.FENCE}x - 2x^2`)}
      <p>untuk ${I(R`0 \le x \le ${M.FENCE / 2}`)}. Maka</p>
      ${D(R`A'(x) = ${M.FENCE} - 4x = 0 \implies x = ${M.FX}`)}
      <table class="data">
        <tr><th>${I('x')} (m)</th><td>0</td><td>${M.FX}</td><td>${M.FENCE / 2}</td></tr>
        <tr><th>${I('A')} (m²)</th><td>0</td><td>${M.FAREA}</td><td>0</td></tr>
      </table>
      <p>Padang terbesar ialah ${M.FX} m kali ${M.FENCE - 2 * M.FX} m, ${M.FAREA} m². Perhatikan sisi di tepi sungai ialah dua kali ganda sisi yang lain. Padang dan titik pada graf bergerak bersama.</p>`,
    cam: { target: [SC.fence, 1.4, 0.4], az: -6, el: 26, dist: 31 }, lit: 'field', look: {}, scene: 'fence',
    fig: `${M.FENCE} m pagar`,
  },
  {
    kicker: '5.11', title: "Menyelesaikan masalah pengoptimuman", sub: "kotak terbuka",
    body: `
      <p class="lede">Sehelai kepingan segi empat sama ${M.SHEET} cm dipotong sebuah segi empat sama bersisi ${I('x')} dari setiap sudut, dan sisinya dilipat ke atas menjadi kotak terbuka. Yang manakah ${I('x')} memuatkan paling banyak?</p>
      <p>Tapaknya ${I(R`${M.SHEET} - 2x`)} pada sisi dan tingginya ${I('x')}, maka</p>
      ${D(R`V(x) = x(${M.SHEET} - 2x)^2, \quad 0 \le x \le ${M.SHEET / 2}`)}
      <p>Dengan petua hasil darab dan petua rantai,</p>
      ${D(R`\begin{aligned} V'(x) &= (${M.SHEET} - 2x)^2 - 4x(${M.SHEET} - 2x) \\ &= (${M.SHEET} - 2x)(${M.SHEET} - 6x) \end{aligned}`)}
      <p>${I(R`V' = 0`)} pada ${I(`x = ${M.BX}`)} dan ${I(`x = ${M.SHEET / 2}`)}, satu titik hujung. Calon-calonnya:</p>
      <table class="data">
        <tr><th>${I('x')} (cm)</th><td>0</td><td>${M.BX}</td><td>${M.SHEET / 2}</td></tr>
        <tr><th>${I('V')} (cm³)</th><td>0</td><td>${M.BVOL}</td><td>0</td></tr>
      </table>
      <p>Kotak terbesar: dalam ${M.BX} cm pada tapak segi empat sama ${M.SHEET - 2 * M.BX} cm, ${M.BVOL} cm³. Sebagai semakan, ${I(R`V' > 0`)} sebelum ${I(`x = ${M.BX}`)} dan ${I(R`V' < 0`)} selepas, maka ia satu-satunya maksimum relatif dan oleh itu maksimum mutlak.</p>
      <p>Terlalu cetek dan kotak menjadi dulang; terlalu dalam dan tapaknya lenyap.</p>`,
    cam: { target: [SC.box, 2.6, -0.8], az: -18, el: 20, dist: 31 }, lit: 'box', look: {}, scene: 'box',
    fig: "Kotak terbuka terbesar",
  },
  {
    kicker: '5.12', title: "Hubungan tersirat", sub: "tangen dan ekstrem tanpa y = f(x)",
    body: `
      <p class="lede">Lengkung seperti ${I(R`x^2 - xy + y^2 = ${M.K}`)} bukan graf sesuatu fungsi, tetapi pembezaan tersirat masih memberi kecerunannya, dan kecerunan itu masih mencari titik mendatar dan menegaknya.</p>
      ${D(R`2x - y - xy' + 2yy' = 0`)}
      ${D(R`\frac{dy}{dx} = \frac{y - 2x}{2y - x}`)}
      <p><b>Tangen mengufuk</b>: pengangka ialah 0, maka ${I("y = 2x")}. Dengan penggantian, ${I(R`x^2 - 2x^2 + 4x^2 = 3`)}, maka ${I(R`x = \pm 1`)}: (1, 2) dan (−1, −2).</p>
      <p><b>Tangen menegak</b>: penyebut ialah 0 (dan pengangka bukan 0), maka ${I("x = 2y")}: ${I(R`y = \pm1`)}, pada (2, 1) dan (−2, −1).</p>
      <p>Adakah (1, 2) titik tertinggi? Bezakan ${I(R`\frac{dy}{dx}`)} sekali lagi dengan petua hasil bahagi. Pada (1, 2) kedua-dua ${I(R`y'`)} dan ${I("y - 2x")} ialah 0, maka satu sebutan kekal:</p>
      ${D(R`\frac{d^2y}{dx^2} = \frac{(y' - 2)(2y - x)}{(2y - x)^2}`)}
      ${D(R`= \frac{(0 - 2)(4 - 1)}{(4 - 1)^2} = ${M.d2yTop < 0 ? '-' : ''}\tfrac{${Math.round(Math.abs(M.d2yTop) * 3)}}{3}`)}
      <p>Berbentuk penutup: ${I('y')} mempunyai maksimum relatif 2 di situ, ujian terbitan kedua, pada sebuah lengkung.</p>`,
    cam: { target: [SC.impl, 0, 0], az: -6, el: 5, dist: 27 }, lit: 'implNow', look: {}, scene: 'impl',
    fig: "x² − xy + y² = 3",
  },
];

const at = (fn, x) => `${f2(fn(x))}`;
const now = (name, x, fn, dfn) => [[name, f2(x)], ['height', at(fn, x)], ['slope', at(dfn, x)]];
export const PLATES = {
  stackF: { text: `Fungsi f(x) = x³ − 6x² + 9x + 1. Ia naik ke maksimum relatif (${M.MAX[0]}, ${M.MAX[1]}), turun ke minimum relatif (${M.MIN[0]}, ${M.MIN[1]}), dan mengubah kecekungan pada (${M.INFL[0]}, ${M.INFL[1]}).`, facts: s => now('x', M.stackX(s.c), M.f, M.df) },
  stackD: { text: "f′ ialah kecerunan f. Ia sifar di mana f mendatar (x = 1, 3), positif di mana f naik dan negatif di mana f turun. Titik terendahnya, pada x = 2, ialah tempat f turun paling laju: titik lengkok balas.", facts: s => [['x', f2(M.stackX(s.c))], ['f′(x)', at(M.df, M.stackX(s.c))], ["maka f ialah", M.df(M.stackX(s.c)) > 0 ? 'increasing' : 'decreasing']] },
  stackDD: { text: "f″ ialah kecerunan bagi f′. Negatif di sebelah kiri 2, di mana f cekung ke bawah; positif di sebelah kanan, cekung ke atas.", facts: s => [['x', f2(M.stackX(s.c))], ['f″(x)', at(M.d2f, M.stackX(s.c))], ["maka f ialah", M.d2f(M.stackX(s.c)) > 0 ? "cekung ke atas" : "cekung ke bawah"]] },
  stackNow: { text: "Nilai x yang sama pada ketiga-tiga graf. Tangen merah pada f mempunyai kecerunan yang sama dengan ketinggian titik pada f′; tangen biru pada f′ mempunyai kecerunan yang sama dengan ketinggian titik pada f″.", facts: s => { const x = M.stackX(s.c); return [['x', f2(x)], ['f(x)', at(M.f, x)], ['f′(x)', at(M.df, x)], ['f″(x)', at(M.d2f, x)]]; } },
  mvtF: { text: "f ialah polinomial, jadi ia selanjar pada [0, 4] dan boleh dibezakan pada (0, 4): Teorem Nilai Min terpakai.", facts: () => [['f(0)', `${M.f(0)}`], ['f(4)', `${M.f(4)}`]] },
  secant: { text: `Sekan menyambungkan hujung-hujung selang. Kecerunannya ialah kadar perubahan purata, (${M.f(M.MB)} − ${M.f(M.MA)})/(${M.MB} − ${M.MA}) = ${M.MS}.`, facts: () => [["kadar purata", `${M.MS}`]] },
  mvtC: { text: "Pada kedua-dua titik ini kadar seketika sama dengan kadar purata: f′(c) = 1. Teorem ini menjamin sekurang-kurangnya satu; f ini mempunyai dua.", facts: () => M.MC.map((c, i) => [`c${i + 1}`, `${f2(c, 3)}: f′ = ${f2(M.df(c), 3)}`]) },
  rolle: { text: "Teorem Rolle: f(0) = f(3) = 1, jadi di suatu tempat dalam (0, 3) tangennya mengufuk. Ia berada pada x = 1, iaitu puncak.", facts: () => [['f(0) = f(3)', `${M.f(0)}`], ['f′(1)', `${M.df(1)}`]] },
  mvtTan: { text: "Tangen menyusur merentasi selang. Kecerunannya naik dan turun; dua kali ia melalui kecerunan sekan, dan di situ ia selari dengan garis biru.", facts: s => { const x = M.mvtX(s.c); return [['x', f2(x)], ['f′(x)', f2(M.df(x))], ["kecerunan sekan", `${M.MS}`]]; } },
  interval: { text: `Pada selang tertutup [${M.EA}, ${M.EB}], f selanjar, jadi Teorem Nilai Ekstrem menjamin maksimum dan minimum mutlak. Kedua-duanya terdapat antara titik hujung dan titik genting.`, facts: () => M.ECAND.map(([x, y]) => [`f(${x})`, g(y)]) },
  outside: { text: "Di luar selang, f terus berlanjutan: ia naik tanpa batas ke kanan dan turun tanpa batas ke kiri, jadi pada semua nombor nyata ia tiada maksimum atau minimum mutlak.", facts: () => [['f(−0.5)', g(M.f(-0.5))], ['f(4.5)', g(M.f(4.5))]] },
  crit: { text: "Titik genting: di mana f′ = 0 (atau f′ tidak tertakrif) dalam domain. Di sini f′ = 3(x − 1)(x − 3), sifar pada 1 dan 3. Kedua-duanya ialah ekstrem relatif; pada selang ini, kedua-duanya juga ekstrem mutlak.", facts: () => [['f′(1)', `${M.df(1)}`], ['f(1)', `${M.f(1)}`], ['f′(3)', `${M.df(3)}`], ['f(3)', `${M.f(3)}`]] },
  level: { text: "Satu garis mengufuk jatuh melalui selang. Ketinggian pertama yang bertemu graf ialah maksimum mutlak; yang terakhir ialah minimum mutlak.", facts: s => { const y = M.evtY(s.c); return [["garis pada y", f2(y)], ["bertemu graf", y <= M.f(M.C1) && y >= M.f(M.C2) ? 'yes' : 'no']]; } },
  incr: { text: "Di mana f′ > 0 (rantau biru di atas paksi), f menaik (lengkung biru).", facts: () => [['f′(0)', `${M.df(0)}`], ['f′(4)', `${M.df(4)}`]] },
  decr: { text: "Di mana f′ < 0 (rantau merah di bawah paksi), f menyusut (lengkung merah).", facts: () => [['f′(2)', `${M.df(2)}`]] },
  incD: { text: "f′(x) = 3(x − 1)(x − 3) ialah sifar pada 1 dan 3, dan hanya boleh bertukar tanda di situ. Satu nilai ujian bagi setiap selang menentukan tandanya.", facts: s => [['x', f2(M.incX(s.c))], ['f′(x)', at(M.df, M.incX(s.c))]] },
  incNow: { text: "Tangen pada f dan titik pada f′ berkongsi x yang sama. Tangen ke atas, titik di atas paksi; tangen ke bawah, titik di bawah.", facts: s => { const x = M.incX(s.c), d = M.df(x); return [['x', f2(x)], ['f′(x)', f2(d)], ["f ialah", d > 0 ? 'increasing' : 'decreasing']]; } },
  fdtG: { text: "g(x) = (x⁴ − 4x³)/9. Merah ketika menurun, biru apabila menaik. Ia mempunyai dua titik mendatar tetapi hanya satu ekstrem.", facts: s => now('x', M.fdtX(s.c), M.g, M.dg) },
  fdtD: { text: "g′(x) = 4x²(x − 3)/9. Faktor x² tidak pernah bertukar tanda, jadi g′ menyentuh sifar pada 0 dan kekal negatif; faktor (x − 3) membalikkan tanda pada 3.", facts: s => [['x', f2(M.fdtX(s.c))], ['g′(x)', at(M.dg, M.fdtX(s.c))]] },
  shelf: { text: "Pada x = 0 tangennya mengufuk, tetapi g′ negatif pada kedua-dua belah: g terus menurun melalui satu langkah mendatar. Titik genting, bukan ekstrem.", facts: () => [['g′(−1)', g(M.dg(-1))], ['g′(0)', '0'], ['g′(1)', g(M.dg(1))]] },
  fdtMin: { text: "Pada x = 3, g′ berubah daripada negatif kepada positif: g berhenti menurun dan mula menaik. Minimum relatif, g(3) = −3.", facts: () => [['g′(2)', g(M.dg(2))], ['g′(3)', '0'], ['g′(4)', g(M.dg(4))], ['g(3)', g(M.g(3))]] },
  fdtNow: { text: "Tangen pada g dan titik pada g′ berkongsi x yang sama.", facts: s => now('x', M.fdtX(s.c), M.g, M.dg) },
  candH: { text: "h(x) = x − 2 sin x pada [0, π]: ia menurun dahulu, kemudian menaik. Selanjar pada selang tertutup, jadi ekstrem mutlaknya wujud.", facts: s => now('x', M.candX(s.c), M.h, M.dh) },
  candidates: { text: "Tiga calon: titik hujung 0 dan π, serta titik genting π/3 di mana h′ = 0. Bandingkan ketinggiannya; yang terbesar dan terkecil menang.", facts: () => [['h(0)', f2(M.h(0), 3)], ['h(π/3)', f2(hmin, 3)], ['h(π)', f2(M.h(Math.PI), 3)]] },
  candNow: { text: "Tangen mendatar hanya pada π/3. Pada titik hujung kanan ia masih menaik dengan curam, namun di situlah maksimumnya.", facts: s => now('x', M.candX(s.c), M.h, M.dh) },
  concF: { text: "Merah di mana f cekung ke bawah (f″ < 0), biru di mana ia cekung ke atas (f″ > 0).", facts: s => { const x = M.concX(s.c); return [['x', f2(x)], ['f″(x)', at(M.d2f, x)], ['concave', M.d2f(x) > 0 ? 'up' : 'down']]; } },
  inflect: { text: `Pada (${M.INFL[0]}, ${M.INFL[1]}) f″ bertukar tanda, jadi kecekungan berbalik. Di sini juga f′ paling kecil: f menurun paling pantas di sini.`, facts: () => [['f″(2)', `${M.d2f(2)}`], ['f′(2)', `${M.df(2)}`]] },
  concD: { text: "f″(x) = 6x − 12: negatif di kiri 2, positif di kanannya.", facts: s => [['x', f2(M.concX(s.c))], ['f″(x)', at(M.d2f, M.concX(s.c))]] },
  concNow: { text: "Ruang berlorek terletak antara lengkung dan tangennya. Cekung ke atas, lengkung berada di atas tangen (biru); cekung ke bawah, di bawahnya (merah).", facts: s => { const x = M.concX(s.c); return [['x', f2(x)], ['f″(x)', at(M.d2f, x)], ["lengkung ialah", M.d2f(x) > 0 ? "di atas tangennya" : "di bawah tangennya"]]; } },
  sdtF: { text: "f mempunyai titik genting pada 1 dan 3, di mana f′ = 0. Ujian terbitan kedua menentukan setiap satu daripada lenturan sahaja.", facts: () => [['f″(1)', `${M.d2f(1)}`], ['f″(3)', `${M.d2f(3)}`]] },
  sdtCrit: { text: "Pada x = 1, f″ < 0: bentuk penutup, jadi maksimum relatif. Pada x = 3, f″ > 0: bentuk cawan, minimum relatif.", facts: () => [['f(1)', `${M.f(1)} (max)`], ['f(3)', `${M.f(3)} (min)`]] },
  sdtNow: { text: "Parabola merah mempunyai ketinggian, kecerunan dan terbitan kedua yang sama dengan f pada titik itu: q(x) = f(a) + f′(a)(x − a) + ½f″(a)(x − a)². Arah bukaannya ialah tanda f″.", facts: s => { const x = M.sdtX(s.c); return [['a', f2(x)], ['f′(a)', at(M.df, x)], ['f″(a)', at(M.d2f, x)], ['opens', M.d2f(x) > 0 ? 'up' : 'down']]; } },
  readD: { text: "Graf p′(x) = x(x − 3)²/4. Di bawah paksi p menurun; di atasnya p menaik. Di mana ia mendaki, p cekung ke atas; di mana ia menurun, cekung ke bawah.", facts: s => [['x', f2(M.readX(s.c))], ['p′(x)', at(M.dp, M.readX(s.c))]] },
  readF: { text: "p dilukis dari kiri ke kanan, sentiasa bergerak mengikut kecerunan yang diberikan oleh p′ dan bermula daripada p(0) = 1. Setiap pusingan dan lenturan berpunca daripada p′.", facts: s => now('x', M.readX(s.c), M.p, M.dp) },
  readKey: { text: "x = 0: p′ bertukar daripada − kepada +, minimum relatif bagi p. x = 1: p′ memuncak, jadi p bertukar daripada cekung ke atas kepada ke bawah. x = 3: p′ jatuh ke sifar dan naik semula, jadi p mempunyai titik lengkok balas mendatar, bukan ekstrem.", facts: () => [['p′(0)', '0'], ['p′(1)', f2(M.dp(1))], ['p′(3)', '0'], ["p″(1), p″(3)", '0, 0']] },
  readNow: { text: "Titik pada p′ dan tangen pada p berkongsi x yang sama: ketinggian yang satu ialah kecerunan yang lain.", facts: s => now('x', M.readX(s.c), M.p, M.dp) },
  river: { text: "Sungai membatasi satu sisi, jadi hanya tiga sisi memerlukan pagar.", facts: () => [['fence', `${M.FENCE} m`]] },
  field: { text: `Dua sisi sepanjang x dan satu sepanjang ${M.FENCE} − 2x. Luas x(${M.FENCE} − 2x) ialah sifar pada kedua-dua hujung x dan terbesar di antaranya.`, facts: s => { const x = M.fenceX(s.c); return [['x', `${f2(x, 1)} m`], ["bahagian lain", `${f2(M.FENCE - 2 * x, 1)} m`], ['area', `${f2(M.area(x), 0)} m²`]]; } },
  fence: { text: `Walau bagaimana ${M.FENCE} m itu dibahagikan, 2x + (${M.FENCE} − 2x) = ${M.FENCE}. Kekangan itu menjadikan dua pemboleh ubah tidak diketahui kepada satu.`, facts: s => { const x = M.fenceX(s.c); return [['sides', `2 × ${f2(x, 1)} m`], ['front', `${f2(M.FENCE - 2 * x, 1)} m`]]; } },
  areaGraph: { text: `A(x) = ${M.FENCE}x − 2x² ialah parabola menghadap ke bawah. Tangennya mendatar pada x = ${M.FX}, iaitu puncak: ${M.FAREA} m².`, facts: s => { const x = M.fenceX(s.c); return [['x', `${f2(x, 1)} m`], ['A(x)', `${f2(M.area(x), 0)} m²`], ["A′(x)", `${f2(M.darea(x), 1)} m²/m`]]; } },
  sheet: { text: `Kepingan ${M.SHEET} cm dengan segi empat sama merah bersisi x dipotong dari setiap penjuru. Bahagian yang tinggal dilipat ke atas: x menjadi tinggi, ${M.SHEET} − 2x menjadi tapak.`, facts: s => [['x', `${f2(M.boxX(s.c), 2)} cm`]] },
  box: { text: "Kotak: tapak (30 − 2x) kali (30 − 2x), tinggi x. Kotak cetek mempunyai tapak besar dan tinggi kecil; kotak dalam sebaliknya.", facts: s => { const x = M.boxX(s.c); return [['x', `${f2(x)} cm`], ['base', `${f2(M.SHEET - 2 * x)} cm`], ['volume', `${f2(M.vol(x), 0)} cm³`]]; } },
  volGraph: { text: `V(x) = x(30 − 2x)². Tangennya mendatar pada x = ${M.BX} (maksimum, ${M.BVOL} cm³) dan sekali lagi pada x = 15, di mana kotak tiada tapak.`, facts: s => { const x = M.boxX(s.c); return [['x', `${f2(x)} cm`], ['V(x)', `${f2(M.vol(x), 0)} cm³`], ['V′(x)', `${f2(M.dvol(x), 1)} cm³/cm`]]; } },
  implC: { text: "x² − xy + y² = 3, sebuah elips condong. Tiada satu y = f(x) yang melukisnya, tetapi pembezaan tersirat memberikan kecerunannya pada setiap titik.", facts: s => { const [x, y] = M.ICURVE(M.implTh(s.c)); return [['point', `(${f2(x)}, ${f2(y)})`], ["x² − xy + y²", f2(M.F(x, y))]]; } },
  implH: { text: "Tangen mengufuk di mana dy/dx = 0: y − 2x = 0. Garis y = 2x bertemu lengkung pada (1, 2), titik tertinggi, dan (−1, −2), titik terendah.", facts: () => [["pada (1, 2)", "dy/dx = 0"], ['d²y/dx²', "−2/3: maksimum"]] },
  implV: { text: "Tangen mencancang di mana penyebut 2y − x = 0 (dan pengangkanya bukan sifar): garis x = 2y bertemu lengkung pada (2, 1) dan (−2, −1), titik paling kanan dan paling kiri.", facts: () => [["pada (2, 1)", "dy/dx tidak tertakrif"], ["pengangka y − 2x", `${M.VR[1] - 2 * M.VR[0]}`]] },
  implNow: { text: "Satu titik bergerak mengelilingi lengkung bersama tangennya. Kecerunan (y − 2x)/(2y − x) ialah 0 di atas dan di bawah, dan menjadi tak terhingga di bahagian tepi.", facts: s => { const [x, y] = M.ICURVE(M.implTh(s.c)), d = 2 * y - x; return [['point', `(${f2(x)}, ${f2(y)})`], ['dy/dx', Math.abs(d) < 0.02 ? 'vertical' : f2(M.slope(x, y))]]; } },
};
