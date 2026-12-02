// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every number comes from model.js.
import * as M from './model.js';
import { SPOT } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 2) => { const a = Math.abs(x).toFixed(n); return (x < 0 && +a ? '−' : '') + a; };
const T = tex, t = tex.inline;
// the camera: aimed at a page's sheet (dx, dy from its centre), from az/el degrees, dist metres
const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 3 } = {}) => ({ target: [SPOT[k][0] + dx, SPOT[k][1] + dy, 0], az, el, dist: dist * 1.38 });
const row = (xs, fn, n = 4) => xs.map(x => `<td>${f(fn(x), n)}</td>`).join('');
const xrow = xs => xs.map(x => `<td>${f(x, Math.max(1, -Math.floor(Math.log10(Math.abs(x)) + 1e-9)))}</td>`).join('');

export const PAGES = [
  {
    kicker: "Bab 1", title: "Had dan keselanjaran", sub: "menghampiri, tanpa sampai",
    body: `
      <p class="lede">Setiap idea dalam kalkulus bergantung pada satu soalan: apabila input menuju ke suatu titik, nilai apakah yang dituju oleh output? Nilai itu ialah <b>had</b>.</p>
      <p>Grafnya ialah ${t(String.raw`y = \dfrac{\sin x}{x}`)}. Pada <i>x</i> = 0 rumus itu menjadi 0/0, iaitu bukan nombor, jadi graf mempunyai lubang di situ. Namun dua titik yang bergerak dari kedua-dua belah naik menuju ketinggian yang sama, 1:</p>
      <div class="eq">${T(String.raw`\lim_{x \to 0} \frac{\sin x}{x} = 1`)}</div>
      <p>Fungsi itu tidak pernah mengambil nilai 1; ia hanya menghampirinya sedekat yang anda mahu. Had berkaitan dengan pendekatan, bukan ketibaan.</p>
      <p>Bab ini menunjukkan cara mencari had (daripada graf, jadual, algebra dan pengapitan), maksud fungsi yang <b>selanjar</b>, dan teorem pertama yang diperoleh daripada keselanjaran.</p>`,
    cam: cam('open', 16.5, { az: -12, el: 6, dy: 0.2 }), lit: 'sincPts', look: {}, scene: 'open',
    fig: "sin x / x berhampiran 0",
  },
  {
    kicker: '1.1', title: "Perubahan pada satu ketika", sub: "bolehkah kadar wujud pada satu saat sahaja?",
    body: `
      <p class="lede">Kadar perubahan membandingkan dua detik: berapa banyak output berubah berbanding berapa banyak input berubah. Pada satu saat tunggal, belum ada apa-apa yang berubah. Had menyelesaikan perkara ini.</p>
      <p>Pada ${t("y = x^2")}, <b>kadar perubahan purata</b> dari <i>x</i> = ${M.P1} hingga <i>x</i> = ${M.P1} + <i>h</i> ialah kecerunan sekan merah:</p>
      <div class="eq">${T(String.raw`\frac{(1+h)^2 - 1^2}{h} = \frac{2h + h^2}{h} = 2 + h`)}</div>
      <table class="data">
        <tr><th><i>h</i></th>${M.SEC_H.map(h => `<td>${h}</td>`).join('')}</tr>
        <tr><th>kecerunan</th>${row(M.SEC_H, M.secant, 3)}</tr>
      </table>
      <p>Menetapkan <i>h</i> = 0 memberikan 0/0, yang tidak bermakna. Tetapi apabila <i>h</i> → 0 kecerunan menghampiri ${M.TAN1}, dan sekan bertukar menjadi garis tangen putus-putus. Had itu, ${M.TAN1}, ialah <b>kadar perubahan seketika</b> pada <i>x</i> = ${M.P1}: kecerunan lengkung pada satu titik itu. Bab 2 menamakannya terbitan.</p>`,
    cam: cam('sec', 16.5, { az: -8 }), lit: 'secLine', look: {}, scene: 'sec',
    fig: "Sekan menghampiri tangen",
  },
  {
    kicker: '1.2', title: "Had", sub: "nilai yang didekati f(x), bukan nilai f(c)",
    body: `
      <p class="lede">${t(String.raw`\lim_{x\to c} f(x) = L`)} bermaksud <i>f</i>(<i>x</i>) kekal sedekat yang anda mahu dengan <i>L</i> apabila <i>x</i> cukup dekat dengan <i>c</i>, dengan <i>x</i> ≠ <i>c</i>.</p>
      <p>Bacanya “had <i>f</i>(<i>x</i>) apabila <i>x</i> menghampiri <i>c</i> ialah <i>L</i>.” Input menghampiri dari kedua-dua belah, dan had, jika wujud, ialah satu nombor terhingga.</p>
      <p>Di sini ${t(String.raw`f(x) = \dfrac{x^2 - 1}{x - 1}`)} untuk <i>x</i> ≠ ${M.A2}, dan <i>f</i>(${M.A2}) telah diberi nilai ${M.F2_AT}. Selain daripada ${M.A2}, <i>f</i>(<i>x</i>) = <i>x</i> + 1, jadi kedua-dua titik yang bergerak menuju ${M.L2}:</p>
      <div class="eq">${T(String.raw`\lim_{x \to ${M.A2}} f(x) = ${M.L2}, \qquad f(${M.A2}) = ${M.F2_AT}`)}</div>
      <p>Had tidak pernah melihat <i>x</i> = ${M.A2} itu sendiri. Ubah <i>f</i>(${M.A2}) kepada 100, atau biarkan tidak ditakrifkan, dan hadnya masih ${M.L2}. Nilai pada satu titik dan had pada titik itu ialah dua soalan yang berasingan; apabila kedua-duanya sama, fungsi itu <b>selanjar</b> di situ (1.11).</p>`,
    cam: cam('lim', 13.5, { az: 8 }), lit: 'limPts', look: {}, scene: 'lim',
    fig: "Had yang mengabaikan f(1)",
  },
  {
    kicker: '1.3', title: "Had daripada graf", sub: "satu sisi pada satu masa",
    body: `
      <p class="lede"><b>Had satu sisi</b> membenarkan <i>x</i> menghampiri dari satu sisi sahaja: ${t(String.raw`x \to c^-`)} dari kiri (<i>x</i> &lt; <i>c</i>), ${t(String.raw`x \to c^+`)} dari kanan.</p>
      <p>Grafnya ialah ${t(String.raw`g(x) = x^2/2 + 1`)} untuk <i>x</i> &lt; ${M.A3} dan ${t("g(x) = x - 1")} untuk <i>x</i> ≥ ${M.A3}. Ikuti lengkung menuju <i>x</i> = ${M.A3} dari setiap sisi dan baca ketinggian yang dituju:</p>
      <div class="eq">${T(String.raw`\begin{aligned} \lim_{x \to ${M.A3}^-} g(x) &= ${M.LEFT3} \\ \lim_{x \to ${M.A3}^+} g(x) &= ${M.RIGHT3} = g(${M.A3}) \end{aligned}`)}</div>
      <p>Had dua sisi wujud hanya apabila kedua-dua had satu sisi wujud dan sama. Di sini ${M.LEFT3} ≠ ${M.RIGHT3}, jadi ${t(String.raw`\lim_{x \to ${M.A3}} g(x)`)} tidak wujud.</p>
      <p>Membaca graf: bulatan kosong menandakan ketinggian yang dihampiri lengkung tetapi tidak diambil; titik penuh hanya memberikan nilai <i>g</i>(${M.A3}). Had juga boleh tidak wujud apabila graf membesar tanpa batas (1.14) atau berayun semakin laju, seperti ${t(String.raw`\sin(1/x)`)} berhampiran 0.</p>`,
    cam: cam('one', 15, { az: -8 }), lit: 'fromLeft', look: {}, scene: 'one',
    fig: "Had kiri dan had kanan yang tidak sama",
  },
  {
    kicker: '1.4', title: "Had daripada jadual", sub: "bukti sokongan, bukan bukti lengkap",
    body: `
      <p class="lede">Jadual menganggar had: ambil <i>x</i> semakin dekat dengan <i>c</i> dari kedua-dua belah dan perhatikan nilai <i>f</i>(<i>x</i>) menetap di mana.</p>
      <p>${t(String.raw`f(x) = (1 + x)^{1/x}`)} tidak ditakrifkan pada <i>x</i> = 0. Berhampirannya:</p>
      <table class="data">
        <tr><th><i>x</i></th>${xrow(M.TABLE4)}</tr>
        <tr><th><i>f</i>(<i>x</i>)</th>${row(M.TABLE4, M.e4)}</tr>
      </table>
      <p>Dari kiri nilai menurun, dari kanan nilai meningkat, dan kedua-dua belah menghampiri 2.718…, iaitu nombor <i>e</i>:</p>
      <div class="eq">${T(String.raw`\lim_{x \to 0} (1 + x)^{1/x} = e \approx ${Math.E.toFixed(4)}`)}</div>
      <p>Jadual ialah bukti sokongan, bukan pembuktian. Input yang dipilih dengan buruk boleh mengelirukan: ${t(String.raw`\sin(\pi/x)`)} tepat 0 pada <i>x</i> = 0.1, 0.01, 0.001, …, namun ia berayun antara −1 dan 1 sepanjang jalan, dan tiada had pada 0. Gunakan kedua-dua sisi, dan input yang tidak istimewa.</p>`,
    cam: cam('tab', 15, { az: 8 }), lit: 'tabPts', look: {}, scene: 'tab',
    fig: "Baris jadual, semakin menghampiri",
  },
  {
    kicker: '1.5', title: "Sifat had", sub: "had mematuhi operasi aritmetik",
    body: `
      <p class="lede">Jika ${t(String.raw`\lim_{x\to c} f(x) = L`)} dan ${t(String.raw`\lim_{x\to c} g(x) = M`)}, kedua-duanya terhingga, maka had melalui operasi aritmetik secara terus.</p>
      <p>Dengan ${t("f(x) = x^2/2")} dan ${t("g(x) = 3 - x")} pada <i>c</i> = ${M.C5}: <i>L</i> = ${M.LF5}, <i>M</i> = ${M.LG5}.</p>
      <table class="data">
        <tr><th>petua</th><th>had</th><th>di sini</th></tr>
        <tr><td>hasil tambah, hasil tolak</td><td><i>L</i> ± <i>M</i></td><td>${M.LF5 + M.LG5}, ${M.LF5 - M.LG5}</td></tr>
        <tr><td>gandaan pemalar</td><td><i>kL</i></td><td>5<i>f</i> → ${5 * M.LF5}</td></tr>
        <tr><td>hasil darab</td><td><i>LM</i></td><td>${M.LF5 * M.LG5}</td></tr>
        <tr><td>hasil bahagi (<i>M</i> ≠ 0)</td><td><i>L</i>/<i>M</i></td><td>${M.LF5 / M.LG5}</td></tr>
        <tr><td>kuasa</td><td><i>L</i><sup><i>n</i></sup></td><td><i>f</i>³ → ${M.LF5 ** 3}</td></tr>
        <tr><td>gubahan, <i>h</i> selanjar pada <i>M</i></td><td><i>h</i>(<i>M</i>)</td><td>√(<i>g</i> + 3) → ${Math.sqrt(M.LG5 + 3)}</td></tr>
      </table>
      <p>Oleh sebab ${t('x')} dan pemalar mempunyai had yang jelas, petua ini memberikan had bagi setiap polinomial melalui <b>penggantian terus</b>, dan bagi setiap fungsi nisbah juga di mana penyebutnya bukan 0: ${t(String.raw`\lim_{x\to 2}\,(x^2/2 + 3 - x) = ${M.LF5 + M.LG5}`)}, lengkung merah.</p>`,
    cam: cam('prop', 14.5, { az: -8 }), lit: 'propSum', look: {}, scene: 'prop',
    fig: "f, g dan f + g berhampiran x = 2",
  },
  {
    kicker: '1.6', title: "Manipulasi algebra", sub: "faktorkan, batalkan, rasionalkan",
    body: `
      <p class="lede">Apabila penggantian memberikan 0/0, ungkapan itu menyembunyikan faktor sepunya. Tulis semula sebagai fungsi yang sama dengannya di mana-mana kecuali pada <i>c</i>, kemudian gantikan.</p>
      <p><b>Faktorkan dan batalkan.</b></p>
      <div class="eq">${T(String.raw`\begin{aligned} &\lim_{x \to 2} \frac{x^2 + x - 6}{x - 2} \\ &= \lim_{x \to 2} \frac{(x - 2)(x + 3)}{x - 2} \\ &= \lim_{x \to 2} (x + 3) = ${M.L6F} \end{aligned}`)}</div>
      <p><b>Rasionalkan</b>: darabkan atas dan bawah dengan konjugat.</p>
      <div class="eq">${T(String.raw`\begin{aligned} &\lim_{x \to 4} \frac{x - 4}{\sqrt{x} - 2} \cdot \frac{\sqrt{x} + 2}{\sqrt{x} + 2} \\ &= \lim_{x \to 4} \frac{(x - 4)(\sqrt{x} + 2)}{x - 4} = ${M.L6R} \end{aligned}`)}</div>
      <p>Pembatalan dibenarkan kerana had pada <i>c</i> hanya menggunakan <i>x</i> ≠ <i>c</i>, di mana <i>x</i> − <i>c</i> ≠ 0. Graf menunjukkan kosnya: fungsi yang dipermudah ialah garis atau lengkung yang sama, tetapi yang asal mempunyai lubang pada <i>c</i>.</p>
      <p>Penulisan semula lain mengikut idea yang sama: gabungkan pecahan majmuk di bawah penyebut sepunya, atau gunakan identiti trigonometri seperti ${t(String.raw`\sin^2 x = 1 - \cos^2 x`)}.</p>`,
    cam: cam('alg', 24, { az: 6, dy: 0.3, dx: 0.6 }), lit: 'facCurve', look: {}, scene: 'alg',
    fig: "Dua had 0/0, ditulis semula",
  },
  {
    kicker: '1.7', title: "Memilih prosedur", sub: "gantikan dahulu, kemudian baca hasilnya",
    body: `
      <p class="lede">Cuba penggantian terus dahulu. Apa yang diberikannya menentukan langkah seterusnya.</p>
      <table class="data">
        <tr><th>penggantian memberikan</th><th>apa yang perlu dibuat</th></tr>
        <tr><td>satu nombor</td><td>itulah hadnya (fungsi selanjar di situ): ${t(String.raw`\lim_{x\to1} (x^2 + 1) = ${M.sub7(1)}`)}</td></tr>
        <tr><td>0/0</td><td>tak tentu: faktorkan, rasionalkan, guna identiti, atau apit. ${t(String.raw`\frac{x^2 - 1}{x - 1} = x + 1 \to 2`)}</td></tr>
        <tr><td><i>b</i>/0, <i>b</i> ≠ 0</td><td>tiada had terhingga: asimptot menegak. Semak tanda pada setiap sisi untuk ±∞. ${t(String.raw`\frac{1}{(x - 1)^2} \to \infty`)}</td></tr>
        <tr><td>patahan cebis demi cebis</td><td>ambil setiap had satu sisi daripada rumusnya sendiri, kemudian bandingkan</td></tr>
      </table>
      <p>Ketiga-tiga graf bertanya tentang <i>x</i> → 1, dan ketiga-tiganya bermula dengan cara yang sama. Perbezaannya hanyalah apa yang dikembalikan oleh penggantian. Ingat bahawa 0/0 bukan jawapan: ia bermaksud kerja belum selesai. Satu nombor dibahagi 0 ialah isyarat yang sama sekali berbeza: outputnya membesar tanpa batas.</p>`,
    cam: cam('pick', 20, { az: -6, dy: 0.2 }), lit: 'pickZero', look: {}, scene: 'pick',
    fig: "Nombor, 0/0, b/0",
  },
  {
    kicker: '1.8', title: "Teorem apit", sub: "terperangkap di antara dua fungsi yang bersetuju",
    body: `
      <p class="lede">Jika ${t(String.raw`g(x) \le f(x) \le h(x)`)} berhampiran <i>c</i>, dan ${t(String.raw`\lim_{x\to c} g(x) = \lim_{x\to c} h(x) = L`)}, maka ${t(String.raw`\lim_{x\to c} f(x) = L`)} juga.</p>
      <p><b>Atas:</b> ${t(String.raw`\sin(1/x)`)} tiada had pada 0, tetapi ia tidak pernah keluar daripada [−1, 1], jadi</p>
      <div class="eq">${T(String.raw`\begin{gathered} -x^2 \le x^2 \sin\tfrac{1}{x} \le x^2 \\ \lim_{x \to 0} x^2 \sin\tfrac{1}{x} = 0 \end{gathered}`)}</div>
      <p><b>Bawah:</b> gambar bulatan unit menunjukkan ${t(String.raw`\cos x \le \frac{\sin x}{x} \le 1`)} untuk 0 &lt; |<i>x</i>| &lt; π/2. Kedua-dua batas menuju 1, jadi</p>
      <div class="eq">${T(String.raw`\lim_{x \to 0} \frac{\sin x}{x} = 1, \quad \lim_{x \to 0} \frac{1 - \cos x}{x} = 0`)}</div>
      <table class="data">
        <tr><th><i>x</i></th>${M.SQ8.map(x => `<td>${x}</td>`).join('')}</tr>
        <tr><th>sin <i>x</i> / <i>x</i></th>${row(M.SQ8, M.sinc8, 5)}</tr>
      </table>
      <p>Dengan <i>x</i> dalam radian. Hirisan menegak menunjukkan pengapitan: tiga ketinggian pada setiap hirisan semakin rapat apabila ia bergerak masuk.</p>`,
    cam: cam('sqz', 21, { az: 6, dy: 0.05 }), lit: 'sqzWig', look: {}, scene: 'sqz',
    fig: "Diapit kepada suatu had",
  },
  {
    kicker: '1.9', title: "Pelbagai perwakilan", sub: "graf, jadual dan rumus bersetuju",
    body: `
      <p class="lede">Had boleh dibaca daripada graf, dianggar daripada jadual, atau dicari daripada rumus. Ketiga-tiganya mesti memberikan jawapan yang sama.</p>
      <p>Ambil ${t(String.raw`f(x) = \dfrac{\sin 3x}{x}`)} apabila <i>x</i> → 0.</p>
      <p><b>Graf:</b> lengkung menuju lubang pada ketinggian ${M.K9}.</p>
      <p><b>Jadual:</b></p>
      <table class="data">
        <tr><th><i>x</i></th>${M.TABLE9.map(x => `<td>${f(x, x === 0.1 || x === -0.1 ? 1 : 2)}</td>`).join('')}</tr>
        <tr><th><i>f</i>(<i>x</i>)</th>${row(M.TABLE9, M.s9)}</tr>
      </table>
      <p><b>Rumus:</b> sepadankan sudut dan penyebut, kemudian gunakan 1.8 dengan <i>u</i> = 3<i>x</i> → 0:</p>
      <div class="eq">${T(String.raw`\begin{aligned} \lim_{x \to 0} \frac{\sin 3x}{x} &= \lim_{x\to 0} 3 \cdot \frac{\sin 3x}{3x} \\ &= 3 \cdot 1 = ${M.K9} \end{aligned}`)}</div>
      <p>Jika paparan tidak sepadan, curigai paparan itu: jadual dengan baris terlalu sedikit, tetingkap graf yang terlalu kasar untuk menunjukkan lubang. Algebra ialah pembuktian; graf dan jadual ialah cara anda menyemaknya.</p>`,
    cam: cam('rep', 17.5, { az: -6 }), lit: 'repTable', look: {}, scene: 'rep',
    fig: "sin 3x / x dalam tiga cara",
  },
  {
    kicker: '1.10', title: "Jenis ketakselanjaran", sub: "boleh tanggal, lompatan, tak terhingga",
    body: `      <p class="lede">Satu fungsi adalah <b>tak selanjar</b> pada <i>c</i> apabila grafnya terputus di situ. Jenis putus itu dinamakan mengikut tingkah laku had.</p>
      <p><b>Boleh dialih keluar:</b> had wujud, tetapi <i>f</i>(<i>c</i>) tidak ditakrifkan atau berbeza. ${t(String.raw`\frac{x^2 - x - 2}{x - 2}`)} → ${M.L10R} apabila <i>x</i> → ${M.A10R}, dan rumus itu tidak ditakrifkan pada ${M.A10R}: satu lubang.</p>
      <p><b>Lompatan:</b> kedua-dua had sebelah wujud tetapi berbeza. <i>x</i> + 1 untuk <i>x</i> &lt; 1 dan <i>x</i> − 2 untuk <i>x</i> ≥ 1: dari kiri 2, dari kanan −1.</p>
      <p><b>Tak terhingga:</b> sekurang-kurangnya satu had sebelah ialah ±∞. ${t(String.raw`\frac{1}{x - 1}`)} → −∞ dari kiri dan +∞ dari kanan: satu asimptot mencancang.</p>
      <p>Hanya ketaksenaran boleh dialih keluar yang boleh dibaiki dengan menukar satu nilai (1.13). Lompatan atau asimptot ialah putus sebenar pada graf, apa pun nilai <i>f</i>(<i>c</i>).</p>`,
    cam: cam('disc', 20.5, { az: 6 }), lit: 'discJump', look: {}, scene: 'disc',
    fig: "Tiga cara terputus",
  },
  {
    kicker: '1.11', title: "Keselanjaran pada satu titik", sub: "tiga syarat, satu persamaan",
    body: `      <p class="lede"><i>f</i> adalah <b>selanjar pada</b> <i>x</i> = <i>c</i> apabila ${t(String.raw`\lim_{x\to c} f(x) = f(c)`)}. Satu persamaan itu mengandungi tiga syarat, yang masing-masing boleh gagal:</p>
      <ol class="rules">
        <li><i>f</i>(<i>c</i>) ditakrifkan;</li>
        <li>${t(String.raw`\lim_{x\to c} f(x)`)} wujud (kedua-dua had sebelah sepadan);</li>
        <li>kedua-duanya sama.</li>
      </ol>
      <p>Di sini <i>f</i>(<i>x</i>) = <i>x</i> + 1 untuk <i>x</i> ≤ ${M.A11} dan 3 − <i>x</i>² untuk <i>x</i> &gt; ${M.A11}. Semak setiap satu pada <i>c</i> = ${M.A11}:</p>
      <div class="eq">${T(String.raw`\begin{aligned} f(1) &= 2 \\ \lim_{x\to 1^-} (x + 1) &= 2 \\ \lim_{x\to 1^+} (3 - x^2) &= 2 \end{aligned}`)}</div>
      <p>Ketiga-tiganya dipenuhi, maka <i>f</i> selanjar pada ${M.A11}, walaupun ada bucu di situ. Keselanjaran bermaksud tiada putus, bukan licin.</p>
      <p>Graf terdahulu masing-masing gagal satu syarat: lubang dalam 1.6 gagal (1), lompatan dalam 1.3 gagal (2), dan titik tersasar dalam 1.2 gagal (3).</p>`,
    cam: cam('cont', 15.5, { az: 8 }), lit: 'contPoint', look: {}, scene: 'cont',
    fig: "Selanjar pada satu bucu",
  },
  {
    kicker: '1.12', title: "Keselanjaran pada suatu selang", sub: "tiada putus dari hujung ke hujung",
    body: `      <p class="lede"><i>f</i> selanjar pada selang terbuka apabila ia selanjar pada setiap titik dalamnya. Pada selang tertutup [<i>a</i>, <i>b</i>] titik hujung hanya memerlukan satu sebelah: ${t(String.raw`\lim_{x\to a^+} f(x) = f(a)`)} dan ${t(String.raw`\lim_{x\to b^-} f(x) = f(b)`)}.</p>
      <p>Seluruh keluarga fungsi selanjar pada setiap titik dalam domainnya: polinomial, fungsi nisbah, punca dan kuasa, sinus dan kosinus, eksponen dan logaritma. Begitu juga hasil tambah, hasil tolak, hasil darab, hasil bahagi (apabila penyebut bukan 0) dan fungsi gubahannya.</p>
      <p>${t(String.raw`\sqrt{9 - x^2}`)} mempunyai domain [−3, 3] dan selanjar pada seluruhnya; pada ±3 hanya had dalam wujud, dan ia sama dengan nilai 0. Pen melukisnya dalam satu goresan.</p>
      <p>${t(String.raw`r(x) = \dfrac{x + 1}{x^2 - 4}`)} ialah fungsi nisbah, maka ia selanjar di mana-mana kecuali di tempat ia tidak ditakrifkan: pada (−∞, −2), (−2, 2) dan (2, ∞).</p>`,
    cam: cam('ival', 17, { az: -6 }), lit: 'ivalPen', look: {}, scene: 'ival',
    fig: "Satu garisan dari −3 ke 3",
  },
  {
    kicker: '1.13', title: "Menghapuskan ketakselanjaran", sub: "memilih nilai yang menutup jurang",
    body: `      <p class="lede">Ketaksenaran boleh dialih keluar dibaiki dengan mentakrifkan <i>f</i>(<i>c</i>) sebagai had. Fungsi cebis demi cebis dijadikan selanjar dengan memilih pemalarnya supaya cebisan bertemu.</p>
      <p><b>Satu lubang.</b> ${t(String.raw`\frac{x^2 - x - 2}{x - 2}`)} menjadi selanjar pada 2 apabila nilainya di situ ditakrifkan sebagai ${M.L10R}, iaitu had.</p>
      <p><b>Satu pemalar.</b> Biar <i>f</i>(<i>x</i>) = <i>kx</i> + 1 untuk <i>x</i> &lt; ${M.A13} dan <i>x</i>² − 1 untuk <i>x</i> ≥ ${M.A13}. Nilai dan had kanan ialah ${M.right13(M.A13)}; had kiri ialah 2<i>k</i> + 1. Keselanjaran pada ${M.A13} memerlukan kedua-duanya sama:</p>
      <div class="eq">${T(String.raw`\begin{gathered} \lim_{x\to 2^-} (kx + 1) = f(2) \\ 2k + 1 = ${M.right13(M.A13)} \;\Rightarrow\; k = ${M.K13} \end{gathered}`)}</div>
      <p>Rajah memutar garis merah melalui (0, 1) apabila <i>k</i> berubah. Hanya pada <i>k</i> = ${M.K13} hujung terbukanya jatuh tepat pada titik berisi. Setiap <i>k</i> lain meninggalkan lompatan.</p>
      <p>Dengan dua pemalar tak diketahui dan dua titik putus, tulis satu persamaan sebegini pada setiap titik putus dan selesaikannya bersama.</p>`,
    cam: cam('fix', 15.5, { az: 8 }), lit: 'fixLeft', look: {}, scene: 'fix',
    fig: "Memutar k sehingga kepingan bertemu",
  },
  {
    kicker: '1.14', title: "Had tak terhingga", sub: "asimptot menegak",
    body: `      <p class="lede">${t(String.raw`\lim_{x\to c} f(x) = \infty`)} bermaksud <i>f</i>(<i>x</i>) membesar melepasi setiap batas apabila <i>x</i> → <i>c</i>. Had itu masih tidak wujud sebagai nombor; ∞ menerangkan bagaimana ia gagal.</p>
      <p>Garis <i>x</i> = <i>c</i> ialah <b>asimptot mencancang</b> apabila salah satu had sebelah pada <i>c</i> ialah ∞ atau −∞.</p>
      <p>Untuk ${t(String.raw`\dfrac{x + 1}{x - 2}`)} pada <i>x</i> = ${M.A14}, penggantian memberi 3/0: pengangka menuju 3, penyebut menuju 0. Tanda penyebut menentukan arah:</p>
      <table class="data">
        <tr><th><i>x</i></th><td>1.99</td><td>1.999</td><td>2.001</td><td>2.01</td></tr>
        <tr><th><i>f</i>(<i>x</i>)</th>${row([1.99, 1.999, 2.001, 2.01], M.r14, 0)}</tr>
      </table>
      <div class="eq">${T(String.raw`\begin{aligned} \lim_{x \to 2^-} \frac{x + 1}{x - 2} &= -\infty \\ \lim_{x \to 2^+} \frac{x + 1}{x - 2} &= \infty \end{aligned}`)}</div>
      <p>Bagi fungsi nisbah, sifar penyebut yang tidak terbatal memberi asimptot mencancang; yang terbatal dengan pengangka memberi lubang (1.10).</p>`,
    cam: cam('vert', 19.5, { az: -6 }), lit: 'vertAsym', look: {}, scene: 'vert',
    fig: "Asimptot menegak pada x = 2",
  },
  {
    kicker: '1.15', title: "Had pada infiniti", sub: "asimptot mengufuk dan kadar pertumbuhan",
    body: `      <p class="lede">${t(String.raw`\lim_{x\to\infty} f(x) = L`)} bermaksud <i>f</i>(<i>x</i>) menjadi sedekat mana pun dengan <i>L</i> yang anda mahu apabila <i>x</i> cukup besar. Maka <i>y</i> = <i>L</i> ialah <b>asimptot mengufuk</b>. Begitu juga untuk <i>x</i> → −∞.</p>
      <p>Bagi fungsi nisbah, bahagikan pengangka dan penyebut dengan kuasa tertinggi <i>x</i> dalam penyebut:</p>
      <div class="eq">${T(String.raw`\begin{aligned} \lim_{x\to\pm\infty} \frac{3x^2 + 4x}{x^2 + 1} &= \lim_{x\to\pm\infty} \frac{3 + 4/x}{1 + 1/x^2} \\ &= ${M.HA15} \end{aligned}`)}</div>
      <p>Darjah pengangka lebih rendah: had ialah 0. Sama: nisbah pekali pendahulu. Lebih tinggi: tiada asimptot mengufuk. Graf boleh merentas asimptotnya (yang ini merentas pada <i>x</i> = ${M.CROSS15}); asimptot hanya menerangkan hujung yang jauh: <i>f</i>(20) = ${f(M.f15(20), 3)}, <i>f</i>(−20) = ${f(M.f15(-20), 3)}.</p>
      <p><b>Kadar pertumbuhan.</b> Apabila <i>x</i> → ∞, setiap eksponen <i>b</i><sup><i>x</i></sup> (<i>b</i> &gt; 1) mengatasi setiap kuasa <i>x</i><sup><i>p</i></sup>, yang mengatasi ln <i>x</i>. Maka ${t(String.raw`\lim_{x\to\infty} x^3/e^x = 0`)} dan ${t(String.raw`\lim_{x\to\infty} \ln x / \sqrt{x} = 0`)}.</p>`,
    cam: cam('horiz', 25, { az: 6 }), lit: 'horizAsym', look: {}, scene: 'horiz',
    fig: "Mendatar pada y = 3",
  },
  {
    kicker: '1.16', title: "Teorem Nilai Pertengahan", sub: "graf selanjar tidak boleh melangkau suatu nilai",
    body: `      <p class="lede">Jika <i>f</i> selanjar pada [<i>a</i>, <i>b</i>] dan <i>N</i> ialah sebarang nombor antara <i>f</i>(<i>a</i>) dan <i>f</i>(<i>b</i>), maka <i>f</i>(<i>c</i>) = <i>N</i> untuk sekurang-kurangnya satu <i>c</i> dalam (<i>a</i>, <i>b</i>).</p>
      <p>Graf selanjar tidak boleh bergerak dari satu ketinggian ke ketinggian lain tanpa melalui setiap ketinggian di antaranya. Aras merah <i>N</i> bergerak antara ${M.FA16} dan ${M.FB16}; di mana pun ia berada, lengkung merentasinya.</p>
      <p><b>Contoh.</b> Adakah ${t("x^3 - x - 1 = 0")} mempunyai penyelesaian dalam (1, 2)? Biar ${t("f(x) = x^3 - x - 1")}.</p>
      <ul class="rules">
        <li><i>f</i> ialah polinomial, maka ia selanjar pada [1, 2].</li>
        <li><i>f</i>(1) = ${M.FA16} &lt; 0 dan <i>f</i>(2) = ${M.FB16} &gt; 0.</li>
        <li>0 berada di antara kedua-duanya, maka mengikut IVT terdapat <i>c</i> dalam (1, 2) dengan <i>f</i>(<i>c</i>) = 0.</li>
      </ul>
      <p>(Ia ialah <i>c</i> ≈ ${f(M.ROOT16, 4)}.) Teorem ini menyatakan penyelesaian wujud, bukan di mana ia berada atau berapa banyak. Dan keselanjaran adalah penting: 1/<i>x</i> bergerak dari −1 pada <i>x</i> = −1 ke 1 pada <i>x</i> = 1 tetapi tidak pernah 0.</p>`,
    cam: cam('ivt', 15.5, { az: -8 }), lit: 'ivtLevel', look: {}, scene: 'ivt',
    fig: "Setiap aras di antaranya dilalui",
  },
];

const g = (x, n = 3) => f(x, n);
const h = (s, h0 = 1.5) => M.gap(s.t, h0);
export const PLATES = {
  // opener
  sincCurve: { text: "Graf sin x / x, dengan x dalam radian. Ia genap, jadi kedua-dua sisi saling mencerminkan, dan riaknya mengecil seperti 1/x menjauhi tengah.", facts: () => [["pada x = π", '0'], ["apabila x → ±∞", '→ 0']] },
  sincHole: { text: "Pada x = 0 rumusnya ialah 0/0: tiada nilai. Lubang itu terletak pada ketinggian yang didekati graf, iaitu 1.", facts: () => [['f(0)', 'undefined'], ['limit', '1']] },
  sincPts: { text: "Satu titik menghampiri dari kiri, satu dari kanan. Ketinggian kedua-duanya, dibawa ke paksi-y oleh garis kelabu, menghampiri 1 bersama-sama.", facts: s => [['x', `±${g(h(s, M.OPEN.h0), 4)}`], ["sin x / x", g(M.sinc(h(s, M.OPEN.h0)), 4)]] },
  // 1.1
  parab: { text: "y = x². Kecuramannya berubah dari titik ke titik, jadi tiada satu kecerunan pun yang menerangkannya.", facts: () => [["pada x = 1", "y = 1"]] },
  instant: { text: "Titik P = (1, 1). Kadar memerlukan perubahan, dan satu titik sahaja tidak menunjukkannya. Had kecerunan sekan memberikannya.", facts: () => [['P', '(1, 1)'], ["kecerunan di situ", `${M.TAN1}`]] },
  secLine: { text: "Sekan melalui P dan Q = (1 + h, (1 + h)²). Kecerunannya, 2 + h, ialah kadar perubahan purata pada [1, 1 + h]. Apabila Q menggelongsor ke arah P, h → 0 dan kecerunan → 2.", facts: s => [['h', g(h(s, M.H1))], ['slope', g(M.secant(h(s, M.H1)))]] },
  tanLine: { text: "Tangen pada P, y = 2x − 1: garis yang menjadi tujuan sekan berputar. Kecerunannya ialah kadar perubahan seketika.", facts: () => [['slope', `${M.TAN1}`], ['equation', "y = 2x − 1"]] },
  // 1.2
  limCurve: { text: "(x² − 1)/(x − 1) = (x − 1)(x + 1)/(x − 1) = x + 1 untuk setiap x kecuali 1.", facts: () => [['equals', "x + 1, x ≠ 1"]] },
  limHole: { text: "Titik (1, 2) tiada pada lengkung, tetapi ke situlah lengkung menuju dari kedua-dua sisi. Ketinggian itu ialah had.", facts: () => [['limit', `${M.L2}`]] },
  limValue: { text: "f(1) diberi nilai 3, di luar lengkung. Ia tidak mengubah had langsung: had hanya melihat x ≠ 1.", facts: () => [['f(1)', `${M.F2_AT}`], ['limit', `${M.L2}`]] },
  limPts: { text: "Input pada setiap sisi 1, menghampiri. Outputnya menghampiri 2, tidak pernah menghampiri f(1) = 3.", facts: s => [['left', `f(${g(1 - h(s))}) = ${g(M.f2(1 - h(s)))}`], ['right', `f(${g(1 + h(s))}) = ${g(M.f2(1 + h(s)))}`]] },
  // 1.3
  oneLeft: { text: "Untuk x < 2, g(x) = x²/2 + 1. Ia menuju 2²/2 + 1 = 3, ditunjukkan oleh bulatan terbuka: 3 didekati, tidak dicapai.", facts: () => [["x → 2⁻", `${M.LEFT3}`]] },
  oneRight: { text: "Untuk x ≥ 2, g(x) = x − 1, yang termasuk x = 2 itu sendiri: titik berisi, g(2) = 1.", facts: () => [["x → 2⁺", `${M.RIGHT3}`], ['g(2)', `${M.RIGHT3}`]] },
  fromLeft: { text: "Datang dari kiri, ketinggian menghampiri 3. Itulah had kiri.", facts: s => [['x', g(M.A3 - h(s, 1.8))], ['g(x)', g(M.g3(M.A3 - h(s, 1.8)))]] },
  fromRight: { text: "Datang dari kanan, ketinggian menghampiri 1. Kedua-dua sisi tidak sepadan, maka had dua sisi tidak wujud.", facts: s => [['x', g(M.A3 + h(s, 1.8))], ['g(x)', g(M.g3(M.A3 + h(s, 1.8)))]] },
  // 1.4
  tabCurve: { text: "(1 + x)^(1/x), ditakrifkan untuk x > −1 kecuali pada 0. Di kiri jauh ia melonjak naik; ke kanan ia naik perlahan-lahan.", facts: () => [['f(1)', '2'], ['f(−0.5)', '4']] },
  tabHole: { text: "Titik yang hilang berada pada ketinggian e = 2.71828…, asas logaritma asli. Had ini ialah satu cara mentakrifkan e.", facts: () => [['limit', Math.E.toFixed(5)]] },
  tabPts: { text: "Setiap kedudukan ialah satu baris jadual. Dari kiri nilai turun ke e, dari kanan nilai naik ke e.", facts: s => [['left', `f(${g(-h(s, M.H4), 4)}) = ${g(M.e4(-h(s, M.H4)), 4)}`], ['right', `f(${g(h(s, M.H4), 4)}) = ${g(M.e4(h(s, M.H4)), 4)}`]] },
  // 1.5
  propF: { text: "f(x) = x²/2, satu polinomial: hadnya pada 2 ialah f(2) = 2.", facts: s => [['f(x)', g(M.f5(M.C5 - h(s, 1.8)))], ['limit', `${M.LF5}`]] },
  propG: { text: "g(x) = 3 − x: hadnya pada 2 ialah g(2) = 1.", facts: s => [['g(x)', g(M.g5(M.C5 - h(s, 1.8)))], ['limit', `${M.LG5}`]] },
  propSum: { text: "Tambah kedua-dua ketinggian pada setiap x dan anda mendapat lengkung merah. Hadnya ialah hasil tambah had, 2 + 1 = 3.", facts: s => { const x = M.C5 - h(s, 1.8); return [["f + g", g(M.f5(x) + M.g5(x))], ['f·g', g(M.f5(x) * M.g5(x))], ['f/g', g(M.f5(x) / M.g5(x))]]; } },
  // 1.6
  facCurve: { text: "x² + x − 6 = (x − 2)(x + 3). Batalkan x − 2 (dibenarkan, kerana x ≠ 2) dan yang tinggal ialah garis x + 3, dengan lubang pada (2, 5).", facts: s => [['x', g(M.A6F - h(s))], ['value', g(M.fac6(M.A6F - h(s)))], ['limit', `${M.L6F}`]] },
  ratCurve: { text: "Darabkan dengan (√x + 2)/(√x + 2): penyebut menjadi x − 4, yang terbatal. Yang tinggal ialah √x + 2, dengan lubang pada (4, 4).", facts: s => [['x', g(M.A6R - h(s, 3))], ['value', g(M.rat6(M.A6R - h(s, 3)))], ['limit', `${M.L6R}`]] },
  // 1.7
  pickSub: { text: "x² + 1 ialah polinomial: ganti nilai, 1² + 1 = 2, dan selesai.", facts: () => [['substitution', '2'], ['limit', '2']] },
  pickZero: { text: "(x² − 1)/(x − 1) memberi 0/0 pada x = 1. Faktorkan: (x − 1)(x + 1)/(x − 1) = x + 1 → 2.", facts: () => [['substitution', '0/0'], ['limit', '2']] },
  pickInf: { text: "1/(x − 1)² memberi 1/0. Penyebut ialah kuasa dua, positif pada kedua-dua sisi, jadi fungsi membesar ke +∞ dari kedua-dua sisi. Tiada had terhingga.", facts: s => [['f(1 ± h)', g(M.inf7(1 - h(s, 1.2)), 1)], ['limit', "∞ (tidak wujud)"]] },
  // 1.8
  sqzWig: { text: "x² sin(1/x) berayun tak terhingga kerap berhampiran 0, tetapi hayunannya dihadkan oleh x². Ditakrifkan sebagai 0 pada x = 0, ia malah selanjar di situ.", facts: s => [['x', g(h(s, 0.9), 4)], ["x² sin(1/x)", g(M.wig8(h(s, 0.9)), 5)]] },
  sqzBounds: { text: "y = x² dan y = −x². Kerana −1 ≤ sin(1/x) ≤ 1, lengkok itu kekal di antara keduanya, dan kedua-duanya menuju 0.", facts: s => [['±x²', `±${g(h(s, 0.9) ** 2, 5)}`]] },
  sqzSinc: { text: "sin x / x, tidak ditakrifkan pada 0. Berada antara cos x dan 1 berhampiran 0, maka hadnya ialah 1.", facts: s => [['x', g(h(s, 2.8), 4)], ["sin x / x", g(M.sinc8(h(s, 2.8)), 5)]] },
  sqzCos: { text: "Sempadan cos x dan 1. Untuk 0 < |x| < π/2, luas dua segi tiga dan satu sektor bulatan unit memberikan cos x ≤ sin x / x ≤ 1.", facts: s => [["cos x", g(Math.cos(h(s, 2.8)), 5)], ['upper', '1']] },
  sqzSlice: { text: "Satu keratan menegak pada x. Pada keratan itu, lengkung tengah terperangkap di antara dua sempadan. Apabila keratan bergerak ke arah 0, sempadan menjadi rapat, dan lengkung tengah tiada ke mana lagi untuk pergi.", facts: s => [["hirisan atas x", g(h(s, 0.9), 4)], ["hirisan bawah x", g(h(s, 2.8), 4)]] },
  // 1.9
  repCurve: { text: "sin 3x / x. Ia genap, dan menuju 3 pada x = 0, iaitu tempat ia tidak tertakrif.", facts: () => [['limit', `${M.K9}`]] },
  repTable: { text: "Titik biru ialah baris jadual. Titik-titik itu menghampiri lubang dari kedua-dua belah, dan yang lebih dekat berada lebih hampir dengan 3.", facts: () => [1, 0.5, 0.25].map(x => [`x = ±${x}`, g(M.s9(x), 4)]) },
  repPts: { text: "Input menghampiri dari kedua-dua belah. Output mereka sepadan dengan algebra: 3 · (sin 3x)/(3x) → 3.", facts: s => [['x', `±${g(h(s, 2.2), 4)}`], ['f(x)', g(M.s9(h(s, 2.2)), 4)]] },
  // 1.10
  discRem: { text: "Satu lubang pada (2, 3): had wujud (3) tetapi fungsi tidak tertakrif di situ. Takrifkan f(2) = 3 dan keputusan itu hilang.", facts: () => [['limit', `${M.L10R}`], ['f(2)', 'undefined']] },
  discJump: { text: "Dari kiri graf menuju 2; dari kanan, dan pada x = 1, ia berada pada −1. Kedua-dua had satu sisi wujud tetapi berbeza.", facts: () => [["x → 1⁻", '2'], ["x → 1⁺", '−1'], ['f(1)', '−1']] },
  discInf: { text: "1/(x − 1): penyebut → 0 manakala pengangka kekal 1. Negatif di sebelah kiri, positif di sebelah kanan.", facts: s => [["x → 1⁻", '−∞'], ["x → 1⁺", '+∞'], ['f(1 + h)', g(M.inf10(1 + h(s, 1.4)), 1)]] },
  // 1.11
  contCurve: { text: "Dua formula bercantum pada x = 1. Kedua-duanya bertemu pada ketinggian yang sama, jadi pen tidak terangkat, walaupun arahnya berubah secara mendadak.", facts: () => [['left', "x + 1"], ['right', "3 − x²"]] },
  contPoint: { text: "f(1) = 1 + 1 = 2, dan kedua-dua had satu sisi ialah 2. Ketiga-tiga syarat dipenuhi.", facts: () => [['f(1)', '2'], ['limit', '2'], ['continuous', 'yes']] },
  contPts: { text: "Titik yang menghampiri dari setiap sisi, pada formula yang berbeza, mencapai ketinggian yang sama, iaitu 2.", facts: s => [['left', g(M.c11(M.A11 - h(s, 1.6)))], ['right', g(M.c11(M.A11 + h(s, 1.6)))]] },
  // 1.12
  ivalGraph: { text: "Separuh atas bulatan x² + y² = 9. Domainnya ialah [−3, 3]: di luar domain itu, 9 − x² bernilai negatif.", facts: () => [['domain', '[−3, 3]'], ['top', '(0, 3)']] },
  ivalPen: { text: "Pen melukis keseluruhan graf dari x = −3 hingga x = 3 tanpa terangkat: selanjar pada selang tertutup.", facts: s => [['x', g(M.pen12(s.t))], ['y', g(M.semi(M.pen12(s.t)))]] },
  ivalEnds: { text: "Pada x = −3 hanya had kanan wujud, dan pada x = 3 hanya had kiri. Setiap satunya sama dengan nilai 0, iaitu semua yang diperlukan oleh keselanjaran pada [−3, 3] di situ.", facts: () => [['f(±3)', '0']] },
  // 1.13
  fixLeft: { text: "Garis y = kx + 1 sentiasa melalui (0, 1); k memutarkannya. Hujung terbukanya pada x = 2 berada pada ketinggian 2k + 1.", facts: s => { const k = M.k13(s.clock); return [['k', g(k)], ["2k + 1", g(2 * k + 1)]]; } },
  fixRight: { text: "x² − 1 dari x = 2 dan seterusnya, termasuk x = 2: f(2) = 3. Bahagian kiri mesti tiba pada 3.", facts: () => [['f(2)', '3'], ["memerlukan k", `${M.K13}`]] },
  // 1.14
  vertCurve: { text: "(x + 1)/(x − 2): dua cabang, dipisahkan pada x = 2.", facts: s => [['f(2 − h)', g(M.r14(2 - h(s, 2.5)), 1)], ['f(2 + h)', g(M.r14(2 + h(s, 2.5)), 1)]] },
  vertAsym: { text: "Garis x = 2. Pengangka (3) kekal tetap manakala penyebut mengecil kepada 0, jadi output membesar tanpa batas: ke bawah di sebelah kiri, ke atas di sebelah kanan.", facts: () => [["x → 2⁻", '−∞'], ["x → 2⁺", '+∞']] },
  vertHA: { text: "Garis y = 1: apabila x → ±∞ nisbah sebutan utama ialah x/x = 1. Kisahnya ada pada halaman seterusnya.", facts: () => [["x → ±∞", '1']] },
  vertPts: { text: "Titik-titik menghampiri x = 2. Yang merah menjunam, yang biru memanjat, kedua-duanya keluar dari bingkai.", facts: s => [['left', g(M.r14(2 - h(s, 2.5)), 1)], ['right', g(M.r14(2 + h(s, 2.5)), 1)]] },
  // 1.15
  horizCurve: { text: "(3x² + 4x)/(x² + 1). Ia memuncak pada (2, 4), jatuh ke (−0.5, −1), memotong y = 3 pada x = 0.75, dan mendatar menuju 3 ke kedua-dua arah.", facts: () => [['max', '(2, 4)'], ['min', '(−0.5, −1)']] },
  horizAsym: { text: "Garis y = 3, nisbah pekali utama 3x²/x². Graf berada di atasnya jauh di sebelah kanan dan di bawahnya jauh di sebelah kiri.", facts: s => { const x = M.far15(s.t); return [["f(x) − 3", g(M.f15(x) - 3, 4)], ["f(−x) − 3", g(M.f15(-x) - 3, 4)]]; } },
  horizPts: { text: "Titik-titik bergerak jauh ke kiri dan ke kanan. Semakin jauh mereka pergi, semakin dekat mereka dengan y = 3.", facts: s => { const x = Math.min(M.far15(s.t), 19.9); return [['x', `±${g(x, 2)}`], ['f(x)', g(M.f15(x))], ['f(−x)', g(M.f15(-x))]]; } },
  // 1.16
  ivtCurve: { text: "x³ − x − 1, satu polinomial, jadi selanjar di mana-mana, dan khususnya pada [1, 2].", facts: () => [['f(1)', `${M.FA16}`], ['f(2)', `${M.FB16}`]] },
  ivtEnds: { text: "Nilai pada hujung [1, 2]: −1 dan 5. Setiap N di antara keduanya dicapai di suatu tempat dalam (1, 2).", facts: () => [['f(1)', `${M.FA16}`], ['f(2)', `${M.FB16}`]] },
  ivtLevel: { text: "Garis merah y = N dan titik tempat lengkung memotongnya, x = c. Apabila N bergerak di antara −1 dan 5, c bergerak melalui (1, 2), tetapi ia sentiasa ada di situ.", facts: s => { const N = M.N16(s.clock), c = M.c16(N); return [['N', g(N)], ['c', g(c, 4)], ['f(c)', g(M.f16(c))]]; } },
};
