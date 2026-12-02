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
    kicker: "Bab 1", title: "Limit dan kekontinuan", sub: "mendekati, tanpa sampai",
    body: `
      <p class="lede">Setiap gagasan dalam kalkulus bertumpu pada satu pertanyaan: saat input menuju suatu titik, nilai apa yang dituju oleh output? Nilai itu adalah <b>limit</b>.</p>
      <p>Grafiknya adalah ${t(String.raw`y = \dfrac{\sin x}{x}`)}. Pada <i>x</i> = 0 rumusnya berbentuk 0/0, yang bukan bilangan sama sekali, sehingga grafik memiliki lubang di sana. Namun kedua titik yang bergeser dari kiri dan kanan naik menuju tinggi yang sama, yaitu 1:</p>
      <div class="eq">${T(String.raw`\lim_{x \to 0} \frac{\sin x}{x} = 1`)}</div>
      <p>Fungsi ini tidak pernah bernilai 1; ia hanya bisa sedekat yang kamu mau dengan nilai itu. Limit adalah soal pendekatan, bukan soal sampai.</p>
      <p>Bab ini menunjukkan cara mencari limit (dari grafik, tabel, aljabar, dan penjepitan), arti fungsi yang <b>kontinu</b>, dan teorema pertama yang diberikan oleh kekontinuan.</p>`,
    cam: cam('open', 16.5, { az: -12, el: 6, dy: 0.2 }), lit: 'sincPts', look: {}, scene: 'open',
    fig: "sin x / x di sekitar 0",
  },
  {
    kicker: '1.1', title: "Perubahan pada suatu saat", sub: "bisakah laju ada pada satu saat saja?",
    body: `
      <p class="lede">Laju perubahan membandingkan dua saat: seberapa besar output berubah dibanding seberapa besar input berubah. Pada satu saat saja, belum ada yang berubah. Limit menyelesaikan hal ini.</p>
      <p>Pada ${t("y = x^2")}, <b>laju perubahan rata-rata</b> dari <i>x</i> = ${M.P1} sampai <i>x</i> = ${M.P1} + <i>h</i> adalah kemiringan garis sekan merah:</p>
      <div class="eq">${T(String.raw`\frac{(1+h)^2 - 1^2}{h} = \frac{2h + h^2}{h} = 2 + h`)}</div>
      <table class="data">
        <tr><th><i>h</i></th>${M.SEC_H.map(h => `<td>${h}</td>`).join('')}</tr>
        <tr><th>kemiringan</th>${row(M.SEC_H, M.secant, 3)}</tr>
      </table>
      <p>Menetapkan <i>h</i> = 0 menghasilkan 0/0, yang tidak berarti apa-apa. Tetapi saat <i>h</i> → 0, kemiringannya mendekati ${M.TAN1}, dan garis sekan berubah menjadi garis singgung putus-putus. Limit itu, ${M.TAN1}, adalah <b>laju perubahan sesaat</b> pada <i>x</i> = ${M.P1}: kemiringan kurva di satu titik itu. Bab 2 menyebutnya turunan.</p>`,
    cam: cam('sec', 16.5, { az: -8 }), lit: 'secLine', look: {}, scene: 'sec',
    fig: "Garis sekan yang mendekati garis singgung",
  },
  {
    kicker: '1.2', title: "Limit", sub: "nilai yang didekati f(x), bukan nilai f(c)",
    body: `
      <p class="lede">${t(String.raw`\lim_{x\to c} f(x) = L`)} berarti <i>f</i>(<i>x</i>) tetap sedekat yang kamu mau dengan <i>L</i> asalkan <i>x</i> cukup dekat dengan <i>c</i>, dengan <i>x</i> ≠ <i>c</i>.</p>
      <p>Bacalah “limit <i>f</i>(<i>x</i>) saat <i>x</i> mendekati <i>c</i> adalah <i>L</i>.” Input mendekat dari kedua sisi, dan limit, jika ada, adalah satu bilangan hingga.</p>
      <p>Di sini ${t(String.raw`f(x) = \dfrac{x^2 - 1}{x - 1}`)} untuk <i>x</i> ≠ ${M.A2}, dan <i>f</i>(${M.A2}) diberi nilai ${M.F2_AT}. Jauh dari ${M.A2}, <i>f</i>(<i>x</i>) = <i>x</i> + 1, sehingga kedua titik yang bergeser menuju ${M.L2}:</p>
      <div class="eq">${T(String.raw`\lim_{x \to ${M.A2}} f(x) = ${M.L2}, \qquad f(${M.A2}) = ${M.F2_AT}`)}</div>
      <p>Limit tidak pernah memperhatikan <i>x</i> = ${M.A2} itu sendiri. Ubah <i>f</i>(${M.A2}) menjadi 100, atau biarkan tak terdefinisi, dan limitnya tetap ${M.L2}. Nilai di suatu titik dan limit di titik itu adalah dua pertanyaan yang terpisah; bila keduanya sama, fungsi itu <b>kontinu</b> di sana (1.11).</p>`,
    cam: cam('lim', 13.5, { az: 8 }), lit: 'limPts', look: {}, scene: 'lim',
    fig: "Limit yang mengabaikan f(1)",
  },
  {
    kicker: '1.3', title: "Limit dari grafik", sub: "satu sisi pada satu waktu",
    body: `
      <p class="lede"><b>Limit sepihak</b> membiarkan <i>x</i> mendekat dari satu sisi saja: ${t(String.raw`x \to c^-`)} dari kiri (<i>x</i> &lt; <i>c</i>), ${t(String.raw`x \to c^+`)} dari kanan.</p>
      <p>Grafiknya adalah ${t(String.raw`g(x) = x^2/2 + 1`)} untuk <i>x</i> &lt; ${M.A3} dan ${t("g(x) = x - 1")} untuk <i>x</i> ≥ ${M.A3}. Ikuti kurva menuju <i>x</i> = ${M.A3} dari tiap sisi dan bacalah tinggi yang dituju:</p>
      <div class="eq">${T(String.raw`\begin{aligned} \lim_{x \to ${M.A3}^-} g(x) &= ${M.LEFT3} \\ \lim_{x \to ${M.A3}^+} g(x) &= ${M.RIGHT3} = g(${M.A3}) \end{aligned}`)}</div>
      <p>Limit dua sisi hanya ada bila kedua limit sepihak ada dan sama. Di sini ${M.LEFT3} ≠ ${M.RIGHT3}, sehingga ${t(String.raw`\lim_{x \to ${M.A3}} g(x)`)} tidak ada.</p>
      <p>Membaca grafik: lingkaran kosong menandai tinggi yang didekati kurva tetapi tidak dicapai; titik penuh hanya memberi nilai <i>g</i>(${M.A3}). Limit juga bisa tidak ada bila grafik membesar tanpa batas (1.14) atau berosilasi makin cepat, seperti ${t(String.raw`\sin(1/x)`)} di dekat 0.</p>`,
    cam: cam('one', 15, { az: -8 }), lit: 'fromLeft', look: {}, scene: 'one',
    fig: "Limit kiri dan kanan yang berbeda",
  },
  {
    kicker: '1.4', title: "Limit dari tabel", sub: "bukti pendukung, bukan pembuktian",
    body: `
      <p class="lede">Tabel dapat menaksir limit: ambil <i>x</i> makin dekat ke <i>c</i> dari kedua sisi dan lihat ke mana <i>f</i>(<i>x</i>) menetap.</p>
      <p>${t(String.raw`f(x) = (1 + x)^{1/x}`)} tidak terdefinisi pada <i>x</i> = 0. Di dekatnya:</p>
      <table class="data">
        <tr><th><i>x</i></th>${xrow(M.TABLE4)}</tr>
        <tr><th><i>f</i>(<i>x</i>)</th>${row(M.TABLE4, M.e4)}</tr>
      </table>
      <p>Dari kiri nilainya turun, dari kanan naik, dan kedua sisi menjepit menuju 2.718…, yaitu bilangan <i>e</i>:</p>
      <div class="eq">${T(String.raw`\lim_{x \to 0} (1 + x)^{1/x} = e \approx ${Math.E.toFixed(4)}`)}</div>
      <p>Tabel adalah bukti pendukung, bukan bukti. Input yang dipilih dengan buruk bisa menyesatkan: ${t(String.raw`\sin(\pi/x)`)} tepat bernilai 0 pada <i>x</i> = 0.1, 0.01, 0.001, …, tetapi ia berayun antara −1 dan 1 sampai ke dalam, dan tidak punya limit di 0. Gunakan kedua sisi, dan input yang tidak istimewa.</p>`,
    cam: cam('tab', 15, { az: 8 }), lit: 'tabPts', look: {}, scene: 'tab',
    fig: "Baris-baris tabel, semakin mendekat",
  },
  {
    kicker: '1.5', title: "Sifat-sifat limit", sub: "limit mengikuti aturan aritmetika",
    body: `
      <p class="lede">Jika ${t(String.raw`\lim_{x\to c} f(x) = L`)} dan ${t(String.raw`\lim_{x\to c} g(x) = M`)}, keduanya hingga, maka limit dapat langsung diterapkan pada operasi aritmetika.</p>
      <p>Dengan ${t("f(x) = x^2/2")} dan ${t("g(x) = 3 - x")} pada <i>c</i> = ${M.C5}: <i>L</i> = ${M.LF5}, <i>M</i> = ${M.LG5}.</p>
      <table class="data">
        <tr><th>aturan</th><th>limit</th><th>di sini</th></tr>
        <tr><td>jumlah, selisih</td><td><i>L</i> ± <i>M</i></td><td>${M.LF5 + M.LG5}, ${M.LF5 - M.LG5}</td></tr>
        <tr><td>kelipatan konstanta</td><td><i>kL</i></td><td>5<i>f</i> → ${5 * M.LF5}</td></tr>
        <tr><td>hasil kali</td><td><i>LM</i></td><td>${M.LF5 * M.LG5}</td></tr>
        <tr><td>hasil bagi (<i>M</i> ≠ 0)</td><td><i>L</i>/<i>M</i></td><td>${M.LF5 / M.LG5}</td></tr>
        <tr><td>pangkat</td><td><i>L</i><sup><i>n</i></sup></td><td><i>f</i>³ → ${M.LF5 ** 3}</td></tr>
        <tr><td>komposisi, <i>h</i> kontinu di <i>M</i></td><td><i>h</i>(<i>M</i>)</td><td>√(<i>g</i> + 3) → ${Math.sqrt(M.LG5 + 3)}</td></tr>
      </table>
      <p>Karena ${t('x')} dan konstanta memiliki limit yang jelas, aturan-aturan ini memberi setiap polinomial limitnya melalui <b>substitusi langsung</b>, begitu juga setiap fungsi rasional di mana penyebutnya tidak 0: ${t(String.raw`\lim_{x\to 2}\,(x^2/2 + 3 - x) = ${M.LF5 + M.LG5}`)}, kurva merah.</p>`,
    cam: cam('prop', 14.5, { az: -8 }), lit: 'propSum', look: {}, scene: 'prop',
    fig: "f, g, dan f + g di sekitar x = 2",
  },
  {
    kicker: '1.6', title: "Manipulasi aljabar", sub: "faktorkan, sederhanakan, rasionalkan",
    body: `
      <p class="lede">Bila substitusi menghasilkan 0/0, ekspresi itu menyembunyikan faktor persekutuan. Tulis ulang sebagai fungsi yang sama dengannya di mana-mana kecuali di <i>c</i>, lalu substitusikan.</p>
      <p><b>Faktorkan dan sederhanakan.</b></p>
      <div class="eq">${T(String.raw`\begin{aligned} &\lim_{x \to 2} \frac{x^2 + x - 6}{x - 2} \\ &= \lim_{x \to 2} \frac{(x - 2)(x + 3)}{x - 2} \\ &= \lim_{x \to 2} (x + 3) = ${M.L6F} \end{aligned}`)}</div>
      <p><b>Rasionalkan</b>: kalikan pembilang dan penyebut dengan sekawannya.</p>
      <div class="eq">${T(String.raw`\begin{aligned} &\lim_{x \to 4} \frac{x - 4}{\sqrt{x} - 2} \cdot \frac{\sqrt{x} + 2}{\sqrt{x} + 2} \\ &= \lim_{x \to 4} \frac{(x - 4)(\sqrt{x} + 2)}{x - 4} = ${M.L6R} \end{aligned}`)}</div>
      <p>Pencoretan diperbolehkan karena limit di <i>c</i> hanya memakai <i>x</i> ≠ <i>c</i>, di mana <i>x</i> − <i>c</i> ≠ 0. Grafik menunjukkan akibatnya: fungsi yang disederhanakan berupa garis atau kurva yang sama, tetapi fungsi aslinya berlubang di <i>c</i>.</p>
      <p>Penulisan ulang lain mengikuti gagasan yang sama: samakan penyebut pada pecahan bersusun, atau gunakan identitas trigonometri seperti ${t(String.raw`\sin^2 x = 1 - \cos^2 x`)}.</p>`,
    cam: cam('alg', 24, { az: 6, dy: 0.3, dx: 0.6 }), lit: 'facCurve', look: {}, scene: 'alg',
    fig: "Dua limit 0/0, ditulis ulang",
  },
  {
    kicker: '1.7', title: "Memilih prosedur", sub: "substitusi dulu, lalu baca hasilnya",
    body: `
      <p class="lede">Selalu coba substitusi langsung lebih dulu. Hasilnya menentukan langkah berikutnya.</p>
      <table class="data">
        <tr><th>substitusi menghasilkan</th><th>yang dilakukan</th></tr>
        <tr><td>sebuah bilangan</td><td>itulah limitnya (fungsi kontinu di sana): ${t(String.raw`\lim_{x\to1} (x^2 + 1) = ${M.sub7(1)}`)}</td></tr>
        <tr><td>0/0</td><td>bentuk tak tentu: faktorkan, rasionalkan, gunakan identitas, atau jepit. ${t(String.raw`\frac{x^2 - 1}{x - 1} = x + 1 \to 2`)}</td></tr>
        <tr><td><i>b</i>/0, <i>b</i> ≠ 0</td><td>tidak ada limit hingga: asimtot vertikal. Periksa tanda di tiap sisi untuk ±∞. ${t(String.raw`\frac{1}{(x - 1)^2} \to \infty`)}</td></tr>
        <tr><td>patahan fungsi bagian</td><td>ambil tiap limit sepihak dari rumusnya sendiri, lalu bandingkan</td></tr>
      </table>
      <p>Ketiga grafik menanyakan <i>x</i> → 1, dan ketiganya dimulai dengan cara yang sama. Bedanya hanya pada hasil substitusi. Ingat bahwa 0/0 bukan jawaban: itu berarti pekerjaan belum selesai. Bilangan dibagi 0 adalah pertanda yang sama sekali berbeda: outputnya membesar tanpa batas.</p>`,
    cam: cam('pick', 20, { az: -6, dy: 0.2 }), lit: 'pickZero', look: {}, scene: 'pick',
    fig: "Bilangan, 0/0, b/0",
  },
  {
    kicker: '1.8', title: "Teorema apit", sub: "terapit di antara dua fungsi yang limitnya sama",
    body: `
      <p class="lede">Jika ${t(String.raw`g(x) \le f(x) \le h(x)`)} di dekat <i>c</i>, dan ${t(String.raw`\lim_{x\to c} g(x) = \lim_{x\to c} h(x) = L`)}, maka ${t(String.raw`\lim_{x\to c} f(x) = L`)} juga.</p>
      <p><b>Atas:</b> ${t(String.raw`\sin(1/x)`)} tidak punya limit di 0, tetapi tidak pernah keluar dari [−1, 1], sehingga</p>
      <div class="eq">${T(String.raw`\begin{gathered} -x^2 \le x^2 \sin\tfrac{1}{x} \le x^2 \\ \lim_{x \to 0} x^2 \sin\tfrac{1}{x} = 0 \end{gathered}`)}</div>
      <p><b>Bawah:</b> gambar lingkaran satuan menunjukkan ${t(String.raw`\cos x \le \frac{\sin x}{x} \le 1`)} untuk 0 &lt; |<i>x</i>| &lt; π/2. Kedua batas menuju 1, sehingga</p>
      <div class="eq">${T(String.raw`\lim_{x \to 0} \frac{\sin x}{x} = 1, \quad \lim_{x \to 0} \frac{1 - \cos x}{x} = 0`)}</div>
      <table class="data">
        <tr><th><i>x</i></th>${M.SQ8.map(x => `<td>${x}</td>`).join('')}</tr>
        <tr><th>sin <i>x</i> / <i>x</i></th>${row(M.SQ8, M.sinc8, 5)}</tr>
      </table>
      <p>Dengan <i>x</i> dalam radian. Irisan vertikal menunjukkan penjepitan: ketiga tinggi pada tiap irisan merapat saat irisan bergerak mendekat.</p>`,
    cam: cam('sqz', 21, { az: 6, dy: 0.05 }), lit: 'sqzWig', look: {}, scene: 'sqz',
    fig: "Terapit menuju suatu limit",
  },
  {
    kicker: '1.9', title: "Berbagai representasi", sub: "grafik, tabel, dan rumus sepakat",
    body: `
      <p class="lede">Limit dapat dibaca dari grafik, ditaksir dari tabel, atau dicari dari rumus. Ketiganya harus memberi jawaban yang sama.</p>
      <p>Ambil ${t(String.raw`f(x) = \dfrac{\sin 3x}{x}`)} saat <i>x</i> → 0.</p>
      <p><b>Grafik:</b> kurva menuju sebuah lubang pada tinggi ${M.K9}.</p>
      <p><b>Tabel:</b></p>
      <table class="data">
        <tr><th><i>x</i></th>${M.TABLE9.map(x => `<td>${f(x, x === 0.1 || x === -0.1 ? 1 : 2)}</td>`).join('')}</tr>
        <tr><th><i>f</i>(<i>x</i>)</th>${row(M.TABLE9, M.s9)}</tr>
      </table>
      <p><b>Rumus:</b> samakan sudut dan penyebutnya, lalu gunakan 1.8 dengan <i>u</i> = 3<i>x</i> → 0:</p>
      <div class="eq">${T(String.raw`\begin{aligned} \lim_{x \to 0} \frac{\sin 3x}{x} &= \lim_{x\to 0} 3 \cdot \frac{\sin 3x}{3x} \\ &= 3 \cdot 1 = ${M.K9} \end{aligned}`)}</div>
      <p>Jika ketiganya tidak cocok, curigai salah satunya: tabel dengan baris terlalu sedikit, atau jendela grafik yang terlalu kasar untuk menampakkan lubang. Aljabar adalah buktinya; grafik dan tabel adalah cara memeriksanya.</p>`,
    cam: cam('rep', 17.5, { az: -6 }), lit: 'repTable', look: {}, scene: 'rep',
    fig: "sin 3x / x dengan tiga cara",
  },
  {
    kicker: '1.10', title: "Jenis-jenis diskontinuitas", sub: "dapat dihapus, lompatan, tak hingga",
    body: `
      <p class="lede">Sebuah fungsi <b>diskontinu</b> di <i>c</i> ketika grafiknya terputus di sana. Jenis putusnya ditentukan oleh perilaku limitnya.</p>
      <p><b>Dapat dihapus:</b> limitnya ada, tetapi <i>f</i>(<i>c</i>) tidak terdefinisi atau berbeda. ${t(String.raw`\frac{x^2 - x - 2}{x - 2}`)} → ${M.L10R} saat <i>x</i> → ${M.A10R}, dan rumusnya tidak terdefinisi di ${M.A10R}: sebuah lubang.</p>
      <p><b>Loncatan:</b> kedua limit sepihak ada tetapi berbeda. <i>x</i> + 1 untuk <i>x</i> &lt; 1 dan <i>x</i> − 2 untuk <i>x</i> ≥ 1: dari kiri 2, dari kanan −1.</p>
      <p><b>Tak hingga:</b> setidaknya satu limit sepihak bernilai ±∞. ${t(String.raw`\frac{1}{x - 1}`)} → −∞ dari kiri dan +∞ dari kanan: sebuah asimtot vertikal.</p>
      <p>Hanya diskontinuitas yang dapat dihapus yang bisa diperbaiki dengan mengubah satu nilai (1.13). Loncatan atau asimtot adalah putusnya grafik yang sesungguhnya, berapa pun nilai <i>f</i>(<i>c</i>).</p>
    `,
    cam: cam('disc', 20.5, { az: 6 }), lit: 'discJump', look: {}, scene: 'disc',
    fig: "Tiga cara terputus",
  },
  {
    kicker: '1.11', title: "Kekontinuan di suatu titik", sub: "tiga syarat, satu persamaan",
    body: `
      <p class="lede"><i>f</i> <b>kontinu di</b> <i>x</i> = <i>c</i> ketika ${t(String.raw`\lim_{x\to c} f(x) = f(c)`)}. Satu persamaan itu memuat tiga syarat, dan masing-masing bisa gagal:</p>
      <ol class="rules">
        <li><i>f</i>(<i>c</i>) terdefinisi;</li>
        <li>${t(String.raw`\lim_{x\to c} f(x)`)} ada (kedua limit sepihak sama);</li>
        <li>keduanya sama besar.</li>
      </ol>
      <p>Di sini <i>f</i>(<i>x</i>) = <i>x</i> + 1 untuk <i>x</i> ≤ ${M.A11} dan 3 − <i>x</i>² untuk <i>x</i> &gt; ${M.A11}. Periksa masing-masing di <i>c</i> = ${M.A11}:</p>
      <div class="eq">${T(String.raw`\begin{aligned} f(1) &= 2 \\ \lim_{x\to 1^-} (x + 1) &= 2 \\ \lim_{x\to 1^+} (3 - x^2) &= 2 \end{aligned}`)}</div>
      <p>Ketiganya terpenuhi, jadi <i>f</i> kontinu di ${M.A11}, meskipun ada sudut di sana. Kekontinuan berarti tidak ada putus, bukan kehalusan.</p>
      <p>Grafik-grafik sebelumnya masing-masing gagal pada satu syarat: lubang pada 1.6 gagal pada (1), loncatan pada 1.3 gagal pada (2), dan titik yang salah tempat pada 1.2 gagal pada (3).</p>
    `,
    cam: cam('cont', 15.5, { az: 8 }), lit: 'contPoint', look: {}, scene: 'cont',
    fig: "Kontinu di sebuah sudut",
  },
  {
    kicker: '1.12', title: "Kekontinuan pada suatu interval", sub: "tanpa putus dari ujung ke ujung",
    body: `
      <p class="lede"><i>f</i> kontinu pada interval terbuka ketika ia kontinu di setiap titik pada interval itu. Pada interval tertutup [<i>a</i>, <i>b</i>], titik ujung hanya memerlukan satu sisi: ${t(String.raw`\lim_{x\to a^+} f(x) = f(a)`)} dan ${t(String.raw`\lim_{x\to b^-} f(x) = f(b)`)}.</p>
      <p>Seluruh keluarga fungsi kontinu di setiap titik pada daerah asalnya: polinomial, fungsi rasional, akar dan pangkat, sinus dan kosinus, eksponensial dan logaritma. Begitu pula jumlah, selisih, hasil kali, hasil bagi (di mana penyebutnya bukan 0), dan komposisinya.</p>
      <p>${t(String.raw`\sqrt{9 - x^2}`)} memiliki daerah asal [−3, 3] dan kontinu di seluruhnya; di ±3 hanya limit dari dalam yang ada, dan nilainya sama dengan nilai fungsi 0. Pena menggambarnya dalam satu goresan.</p>
      <p>${t(String.raw`r(x) = \dfrac{x + 1}{x^2 - 4}`)} adalah fungsi rasional, jadi ia kontinu di mana-mana kecuali di titik yang tidak terdefinisi: pada (−∞, −2), (−2, 2), dan (2, ∞).</p>
    `,
    cam: cam('ival', 17, { az: -6 }), lit: 'ivalPen', look: {}, scene: 'ival',
    fig: "Satu goresan dari −3 sampai 3",
  },
  {
    kicker: '1.13', title: "Menghilangkan diskontinuitas", sub: "memilih nilai yang menutup celah",
    body: `
      <p class="lede">Diskontinuitas yang dapat dihapus diperbaiki dengan mendefinisikan <i>f</i>(<i>c</i>) sebagai limitnya. Fungsi sepenggal dibuat kontinu dengan memilih konstanta-konstantanya agar potongan-potongannya bertemu.</p>
      <p><b>Sebuah lubang.</b> ${t(String.raw`\frac{x^2 - x - 2}{x - 2}`)} menjadi kontinu di 2 ketika nilainya di sana didefinisikan sebagai ${M.L10R}, yaitu limitnya.</p>
      <p><b>Sebuah konstanta.</b> Misalkan <i>f</i>(<i>x</i>) = <i>kx</i> + 1 untuk <i>x</i> &lt; ${M.A13} dan <i>x</i>² − 1 untuk <i>x</i> ≥ ${M.A13}. Nilai fungsi dan limit kanan adalah ${M.right13(M.A13)}; limit kirinya 2<i>k</i> + 1. Kekontinuan di ${M.A13} mengharuskan keduanya sama:</p>
      <div class="eq">${T(String.raw`\begin{gathered} \lim_{x\to 2^-} (kx + 1) = f(2) \\ 2k + 1 = ${M.right13(M.A13)} \;\Rightarrow\; k = ${M.K13} \end{gathered}`)}</div>
      <p>Gambar memutar garis merah melalui (0, 1) saat <i>k</i> berubah. Hanya pada <i>k</i> = ${M.K13} ujung terbukanya jatuh tepat di titik terisi. Setiap <i>k</i> yang lain menyisakan loncatan.</p>
      <p>Dengan dua konstanta tak diketahui dan dua titik putus, tulis satu persamaan seperti itu di setiap titik putus lalu selesaikan bersama.</p>
    `,
    cam: cam('fix', 15.5, { az: 8 }), lit: 'fixLeft', look: {}, scene: 'fix',
    fig: "Memutar k sampai kedua bagian bertemu",
  },
  {
    kicker: '1.14', title: "Limit tak hingga", sub: "asimtot tegak",
    body: `
      <p class="lede">${t(String.raw`\lim_{x\to c} f(x) = \infty`)} berarti <i>f</i>(<i>x</i>) tumbuh melampaui setiap batas saat <i>x</i> → <i>c</i>. Limitnya tetap tidak ada sebagai bilangan; tanda ∞ menunjukkan bagaimana ia gagal.</p>
      <p>Garis <i>x</i> = <i>c</i> adalah <b>asimtot vertikal</b> ketika salah satu limit sepihak di <i>c</i> adalah ∞ atau −∞.</p>
      <p>Untuk ${t(String.raw`\dfrac{x + 1}{x - 2}`)} di <i>x</i> = ${M.A14}, substitusi menghasilkan 3/0: pembilang menuju 3, penyebut menuju 0. Tanda penyebut menentukan arahnya:</p>
      <table class="data">
        <tr><th><i>x</i></th><td>1.99</td><td>1.999</td><td>2.001</td><td>2.01</td></tr>
        <tr><th><i>f</i>(<i>x</i>)</th>${row([1.99, 1.999, 2.001, 2.01], M.r14, 0)}</tr>
      </table>
      <div class="eq">${T(String.raw`\begin{aligned} \lim_{x \to 2^-} \frac{x + 1}{x - 2} &= -\infty \\ \lim_{x \to 2^+} \frac{x + 1}{x - 2} &= \infty \end{aligned}`)}</div>
      <p>Untuk fungsi rasional, nol penyebut yang tidak tereduksi menghasilkan asimtot vertikal; nol yang tereduksi dengan pembilang menghasilkan lubang (1.10).</p>
    `,
    cam: cam('vert', 19.5, { az: -6 }), lit: 'vertAsym', look: {}, scene: 'vert',
    fig: "Asimtot tegak di x = 2",
  },
  {
    kicker: '1.15', title: "Limit di tak hingga", sub: "asimtot datar dan laju pertumbuhan",
    body: `
      <p class="lede">${t(String.raw`\lim_{x\to\infty} f(x) = L`)} berarti <i>f</i>(<i>x</i>) sedekat yang kamu mau dengan <i>L</i> begitu <i>x</i> cukup besar. Maka <i>y</i> = <i>L</i> adalah <b>asimtot horizontal</b>. Hal yang sama berlaku untuk <i>x</i> → −∞.</p>
      <p>Untuk fungsi rasional, bagi pembilang dan penyebut dengan pangkat tertinggi <i>x</i> pada penyebut:</p>
      <div class="eq">${T(String.raw`\begin{aligned} \lim_{x\to\pm\infty} \frac{3x^2 + 4x}{x^2 + 1} &= \lim_{x\to\pm\infty} \frac{3 + 4/x}{1 + 1/x^2} \\ &= ${M.HA15} \end{aligned}`)}</div>
      <p>Derajat pembilang lebih rendah: limitnya 0. Sama: rasio koefisien utama. Lebih tinggi: tidak ada asimtot horizontal. Grafik boleh memotong asimtotnya (yang ini memotongnya di <i>x</i> = ${M.CROSS15}); asimtot hanya menggambarkan kedua ujung yang jauh: <i>f</i>(20) = ${f(M.f15(20), 3)}, <i>f</i>(−20) = ${f(M.f15(-20), 3)}.</p>
      <p><b>Laju pertumbuhan.</b> Saat <i>x</i> → ∞, setiap eksponensial <i>b</i><sup><i>x</i></sup> (<i>b</i> &gt; 1) tumbuh lebih cepat daripada setiap pangkat <i>x</i><sup><i>p</i></sup>, yang tumbuh lebih cepat daripada ln <i>x</i>. Jadi ${t(String.raw`\lim_{x\to\infty} x^3/e^x = 0`)} dan ${t(String.raw`\lim_{x\to\infty} \ln x / \sqrt{x} = 0`)}.</p>
    `,
    cam: cam('horiz', 25, { az: 6 }), lit: 'horizAsym', look: {}, scene: 'horiz',
    fig: "Mendatar di y = 3",
  },
  {
    kicker: '1.16', title: "Teorema Nilai Antara", sub: "grafik kontinu tidak bisa melewati suatu nilai",
    body: `
      <p class="lede">Jika <i>f</i> kontinu pada [<i>a</i>, <i>b</i>] dan <i>N</i> adalah bilangan apa pun di antara <i>f</i>(<i>a</i>) dan <i>f</i>(<i>b</i>), maka <i>f</i>(<i>c</i>) = <i>N</i> untuk setidaknya satu <i>c</i> di (<i>a</i>, <i>b</i>).</p>
      <p>Grafik kontinu tidak bisa pindah dari satu ketinggian ke ketinggian lain tanpa melewati setiap ketinggian di antaranya. Tingkat merah <i>N</i> bergerak di antara ${M.FA16} dan ${M.FB16}; di mana pun ia berada, kurva memotongnya.</p>
      <p><b>Contoh.</b> Apakah ${t("x^3 - x - 1 = 0")} punya penyelesaian di (1, 2)? Misalkan ${t("f(x) = x^3 - x - 1")}.</p>
      <ul class="rules">
        <li><i>f</i> adalah polinomial, jadi ia kontinu pada [1, 2].</li>
        <li><i>f</i>(1) = ${M.FA16} &lt; 0 dan <i>f</i>(2) = ${M.FB16} &gt; 0.</li>
        <li>0 berada di antara keduanya, jadi menurut Teorema Nilai Antara ada <i>c</i> di (1, 2) dengan <i>f</i>(<i>c</i>) = 0.</li>
      </ul>
      <p>(Nilainya <i>c</i> ≈ ${f(M.ROOT16, 4)}.) Teorema ini menyatakan bahwa penyelesaian ada, bukan di mana letaknya atau berapa banyaknya. Dan kekontinuan itu penting: 1/<i>x</i> bergerak dari −1 di <i>x</i> = −1 ke 1 di <i>x</i> = 1 tetapi tidak pernah bernilai 0.</p>
    `,
    cam: cam('ivt', 15.5, { az: -8 }), lit: 'ivtLevel', look: {}, scene: 'ivt',
    fig: "Setiap tingkat di antaranya dilewati",
  },
];

const g = (x, n = 3) => f(x, n);
const h = (s, h0 = 1.5) => M.gap(s.t, h0);
export const PLATES = {
  // opener
  sincCurve: { text: "Grafik sin x / x, dengan x dalam radian. Fungsinya genap, sehingga kedua sisinya saling mencerminkan, dan riaknya mengecil seperti 1/x menjauhi tengah.", facts: () => [["di x = π", '0'], ["untuk x → ±∞", '→ 0']] },
  sincHole: { text: "Di x = 0 rumusnya 0/0: tanpa nilai. Lubangnya berada pada ketinggian yang didekati grafik, yaitu 1.", facts: () => [['f(0)', 'undefined'], ['limit', '1']] },
  sincPts: { text: "Satu titik mendekat dari kiri, satu dari kanan. Ketinggian keduanya, yang dibawa ke sumbu y oleh garis abu-abu, sama-sama mendekati 1.", facts: s => [['x', `±${g(h(s, M.OPEN.h0), 4)}`], ["sin x / x", g(M.sinc(h(s, M.OPEN.h0)), 4)]] },
  // 1.1
  parab: { text: "y = x². Kecuramannya berubah dari titik ke titik, sehingga tidak ada satu kemiringan yang menggambarkannya.", facts: () => [["di x = 1", "y = 1"]] },
  instant: { text: "Titik P = (1, 1). Laju memerlukan perubahan, dan satu titik saja tidak menunjukkannya. Limit kemiringan garis sekan memberikannya.", facts: () => [['P', '(1, 1)'], ["kemiringan di sana", `${M.TAN1}`]] },
  secLine: { text: "Garis sekan melalui P dan Q = (1 + h, (1 + h)²). Kemiringannya, 2 + h, adalah laju perubahan rata-rata pada [1, 1 + h]. Saat Q bergeser menuju P, h → 0 dan kemiringannya → 2.", facts: s => [['h', g(h(s, M.H1))], ['slope', g(M.secant(h(s, M.H1)))]] },
  tanLine: { text: "Garis singgung di P, y = 2x − 1: garis yang menjadi tujuan garis-garis sekan. Kemiringannya adalah laju perubahan sesaat.", facts: () => [['slope', `${M.TAN1}`], ['equation', "y = 2x − 1"]] },
  // 1.2
  limCurve: { text: "(x² − 1)/(x − 1) = (x − 1)(x + 1)/(x − 1) = x + 1 untuk setiap x kecuali 1.", facts: () => [['equals', "x + 1, x ≠ 1"]] },
  limHole: { text: "Titik (1, 2) hilang dari kurva, tetapi ke sanalah kurva menuju dari kedua sisi. Ketinggian itu adalah limitnya.", facts: () => [['limit', `${M.L2}`]] },
  limValue: { text: "f(1) diberi nilai 3, di luar kurva. Ini sama sekali tidak mengubah limit: limit hanya memperhatikan x ≠ 1.", facts: () => [['f(1)', `${M.F2_AT}`], ['limit', `${M.L2}`]] },
  limPts: { text: "Masukan di kedua sisi 1, makin mendekat. Keluarannya mendekati 2, tidak pernah mendekati f(1) = 3.", facts: s => [['left', `f(${g(1 - h(s))}) = ${g(M.f2(1 - h(s)))}`], ['right', `f(${g(1 + h(s))}) = ${g(M.f2(1 + h(s)))}`]] },
  // 1.3
  oneLeft: { text: "Untuk x < 2, g(x) = x²/2 + 1. Nilainya menuju 2²/2 + 1 = 3, ditunjukkan oleh lingkaran terbuka: 3 didekati, tidak dicapai.", facts: () => [["x → 2⁻", `${M.LEFT3}`]] },
  oneRight: { text: "Untuk x ≥ 2, g(x) = x − 1, yang mencakup x = 2 itu sendiri: titik terisi, g(2) = 1.", facts: () => [["x → 2⁺", `${M.RIGHT3}`], ['g(2)', `${M.RIGHT3}`]] },
  fromLeft: { text: "Dari kiri, ketinggiannya mendekati 3. Itulah limit kiri.", facts: s => [['x', g(M.A3 - h(s, 1.8))], ['g(x)', g(M.g3(M.A3 - h(s, 1.8)))]] },
  fromRight: { text: "Dari kanan, ketinggiannya mendekati 1. Kedua sisi tidak sepakat, sehingga limit dua sisi tidak ada.", facts: s => [['x', g(M.A3 + h(s, 1.8))], ['g(x)', g(M.g3(M.A3 + h(s, 1.8)))]] },
  // 1.4
  tabCurve: { text: "(1 + x)^(1/x), terdefinisi untuk x > −1 kecuali di 0. Di kiri jauh nilainya melonjak naik; ke kanan naik perlahan.", facts: () => [['f(1)', '2'], ['f(−0.5)', '4']] },
  tabHole: { text: "Titik yang hilang berada pada ketinggian e = 2.71828…, bilangan dasar logaritma natural. Limit ini adalah salah satu cara mendefinisikan e.", facts: () => [['limit', Math.E.toFixed(5)]] },
  tabPts: { text: "Setiap posisi adalah satu baris tabel. Dari kiri nilainya turun menuju e, dari kanan nilainya naik menuju e.", facts: s => [['left', `f(${g(-h(s, M.H4), 4)}) = ${g(M.e4(-h(s, M.H4)), 4)}`], ['right', `f(${g(h(s, M.H4), 4)}) = ${g(M.e4(h(s, M.H4)), 4)}`]] },
  // 1.5
  propF: { text: "f(x) = x²/2, sebuah polinomial: limitnya di 2 adalah f(2) = 2.", facts: s => [['f(x)', g(M.f5(M.C5 - h(s, 1.8)))], ['limit', `${M.LF5}`]] },
  propG: { text: "g(x) = 3 − x: limitnya di 2 adalah g(2) = 1.", facts: s => [['g(x)', g(M.g5(M.C5 - h(s, 1.8)))], ['limit', `${M.LG5}`]] },
  propSum: { text: "Jumlahkan kedua ketinggian di setiap x dan kamu mendapat kurva merah. Limitnya adalah jumlah limit-limitnya, 2 + 1 = 3.", facts: s => { const x = M.C5 - h(s, 1.8); return [["f + g", g(M.f5(x) + M.g5(x))], ['f·g', g(M.f5(x) * M.g5(x))], ['f/g', g(M.f5(x) / M.g5(x))]]; } },
  // 1.6
  facCurve: { text: "x² + x − 6 = (x − 2)(x + 3). Coret x − 2 (boleh, karena x ≠ 2) dan yang tersisa adalah garis x + 3, dengan lubang di (2, 5).", facts: s => [['x', g(M.A6F - h(s))], ['value', g(M.fac6(M.A6F - h(s)))], ['limit', `${M.L6F}`]] },
  ratCurve: { text: "Kalikan dengan (√x + 2)/(√x + 2): penyebut menjadi x − 4, yang tereduksi. Yang tersisa adalah √x + 2, dengan lubang di (4, 4).", facts: s => [['x', g(M.A6R - h(s, 3))], ['value', g(M.rat6(M.A6R - h(s, 3)))], ['limit', `${M.L6R}`]] },
  // 1.7
  pickSub: { text: "x² + 1 adalah polinomial: substitusikan, 1² + 1 = 2, dan selesai.", facts: () => [['substitution', '2'], ['limit', '2']] },
  pickZero: { text: "(x² − 1)/(x − 1) menghasilkan 0/0 di x = 1. Faktorkan: (x − 1)(x + 1)/(x − 1) = x + 1 → 2.", facts: () => [['substitution', '0/0'], ['limit', '2']] },
  pickInf: { text: "1/(x − 1)² menghasilkan 1/0. Penyebutnya kuadrat, positif di kedua sisi, sehingga fungsi tumbuh menuju +∞ dari kedua sisi. Tidak ada limit berhingga.", facts: s => [['f(1 ± h)', g(M.inf7(1 - h(s, 1.2)), 1)], ['limit', "∞ (tidak ada)"]] },
  // 1.8
  sqzWig: { text: "x² sin(1/x) berosilasi tak hingga kali di dekat 0, tetapi ayunannya dibatasi oleh x². Jika didefinisikan 0 di x = 0, fungsi ini bahkan kontinu di sana.", facts: s => [['x', g(h(s, 0.9), 4)], ["x² sin(1/x)", g(M.wig8(h(s, 0.9)), 5)]] },
  sqzBounds: { text: "y = x² dan y = −x². Karena −1 ≤ sin(1/x) ≤ 1, gelombangnya tetap berada di antara keduanya, dan keduanya menuju 0.", facts: s => [['±x²', `±${g(h(s, 0.9) ** 2, 5)}`]] },
  sqzSinc: { text: "sin x / x, tidak terdefinisi di 0. Berada di antara cos x dan 1 di dekat 0, sehingga limitnya 1.", facts: s => [['x', g(h(s, 2.8), 4)], ["sin x / x", g(M.sinc8(h(s, 2.8)), 5)]] },
  sqzCos: { text: "Batas cos x dan 1. Untuk 0 < |x| < π/2, luas dua segitiga dan satu juring lingkaran satuan memberikan cos x ≤ sin x / x ≤ 1.", facts: s => [["cos x", g(Math.cos(h(s, 2.8)), 5)], ['upper', '1']] },
  sqzSlice: { text: "Irisan vertikal di x. Pada irisan itu, kurva tengah terapit di antara kedua batas. Saat irisan bergerak menuju 0, kedua batas saling mendekat, dan kurva tengah tidak punya pilihan lain.", facts: s => [["irisan atas x", g(h(s, 0.9), 4)], ["irisan bawah x", g(h(s, 2.8), 4)]] },
  // 1.9
  repCurve: { text: "sin 3x / x. Fungsi ini genap, dan menuju 3 di x = 0, tempat fungsi tidak terdefinisi.", facts: () => [['limit', `${M.K9}`]] },
  repTable: { text: "Titik-titik biru adalah baris tabel. Titik-titik itu mendekati lubang dari kedua sisi, dan yang lebih dekat berada lebih dekat ke 3.", facts: () => [1, 0.5, 0.25].map(x => [`x = ±${x}`, g(M.s9(x), 4)]) },
  repPts: { text: "Input yang mendekat dari kedua sisi. Outputnya sesuai dengan aljabar: 3 · (sin 3x)/(3x) → 3.", facts: s => [['x', `±${g(h(s, 2.2), 4)}`], ['f(x)', g(M.s9(h(s, 2.2)), 4)]] },
  // 1.10
  discRem: { text: "Lubang di (2, 3): limitnya ada (3) tetapi fungsi tidak terdefinisi di sana. Definisikan f(2) = 3 dan putusnya hilang.", facts: () => [['limit', `${M.L10R}`], ['f(2)', 'undefined']] },
  discJump: { text: "Dari kiri grafik menuju 2; dari kanan, dan di x = 1, grafik berada di −1. Kedua limit sepihak ada tetapi berbeda.", facts: () => [["x → 1⁻", '2'], ["x → 1⁺", '−1'], ['f(1)', '−1']] },
  discInf: { text: "1/(x − 1): penyebut → 0 sementara pembilang tetap 1. Negatif di kiri, positif di kanan.", facts: s => [["x → 1⁻", '−∞'], ["x → 1⁺", '+∞'], ['f(1 + h)', g(M.inf10(1 + h(s, 1.4)), 1)]] },
  // 1.11
  contCurve: { text: "Dua rumus bertemu di x = 1. Keduanya bertemu pada ketinggian yang sama, sehingga pena tidak terangkat, meskipun arahnya berubah tajam.", facts: () => [['left', "x + 1"], ['right', "3 − x²"]] },
  contPoint: { text: "f(1) = 1 + 1 = 2, dan kedua limit sepihak adalah 2. Ketiga syarat terpenuhi.", facts: () => [['f(1)', '2'], ['limit', '2'], ['continuous', 'yes']] },
  contPts: { text: "Titik-titik yang mendekat dari setiap sisi, pada rumus yang berbeda, mencapai ketinggian yang sama, yaitu 2.", facts: s => [['left', g(M.c11(M.A11 - h(s, 1.6)))], ['right', g(M.c11(M.A11 + h(s, 1.6)))]] },
  // 1.12
  ivalGraph: { text: "Setengah lingkaran atas dari x² + y² = 9. Domainnya [−3, 3]: di luar itu, 9 − x² negatif.", facts: () => [['domain', '[−3, 3]'], ['top', '(0, 3)']] },
  ivalPen: { text: "Pena menggambar seluruh grafik dari x = −3 sampai x = 3 tanpa terangkat: kontinu pada interval tertutup.", facts: s => [['x', g(M.pen12(s.t))], ['y', g(M.semi(M.pen12(s.t)))]] },
  ivalEnds: { text: "Di x = −3 hanya limit kanan yang ada, dan di x = 3 hanya limit kiri. Masing-masing sama dengan nilai 0, dan itulah yang dituntut kekontinuan pada [−3, 3] di titik-titik tersebut.", facts: () => [['f(±3)', '0']] },
  // 1.13
  fixLeft: { text: "Garis y = kx + 1 selalu melalui (0, 1); k memutarnya. Ujung terbukanya di x = 2 berada pada ketinggian 2k + 1.", facts: s => { const k = M.k13(s.clock); return [['k', g(k)], ["2k + 1", g(2 * k + 1)]]; } },
  fixRight: { text: "x² − 1 mulai dari x = 2, termasuk x = 2: f(2) = 3. Bagian kiri harus tiba di 3.", facts: () => [['f(2)', '3'], ["butuh k", `${M.K13}`]] },
  // 1.14
  vertCurve: { text: "(x + 1)/(x − 2): dua cabang, terpisah di x = 2.", facts: s => [['f(2 − h)', g(M.r14(2 - h(s, 2.5)), 1)], ['f(2 + h)', g(M.r14(2 + h(s, 2.5)), 1)]] },
  vertAsym: { text: "Garis x = 2. Pembilang (3) tetap sementara penyebut menyusut ke 0, sehingga output membesar tanpa batas: turun di kiri, naik di kanan.", facts: () => [["x → 2⁻", '−∞'], ["x → 2⁺", '+∞']] },
  vertHA: { text: "Garis y = 1: saat x → ±∞ rasio suku-suku berpangkat tertinggi adalah x/x = 1. Penjelasannya ada di halaman berikutnya.", facts: () => [["x → ±∞", '1']] },
  vertPts: { text: "Titik-titik yang mendekati x = 2. Yang merah menukik, yang biru menanjak, keduanya keluar dari bingkai.", facts: s => [['left', g(M.r14(2 - h(s, 2.5)), 1)], ['right', g(M.r14(2 + h(s, 2.5)), 1)]] },
  // 1.15
  horizCurve: { text: "(3x² + 4x)/(x² + 1). Grafik mencapai puncak di (2, 4), turun ke (−0.5, −1), memotong y = 3 di x = 0.75, dan mendatar menuju 3 ke kedua arah.", facts: () => [['max', '(2, 4)'], ['min', '(−0.5, −1)']] },
  horizAsym: { text: "Garis y = 3, rasio koefisien suku berpangkat tertinggi 3x²/x². Grafik berada di atasnya jauh di kanan dan di bawahnya jauh di kiri.", facts: s => { const x = M.far15(s.t); return [["f(x) − 3", g(M.f15(x) - 3, 4)], ["f(−x) − 3", g(M.f15(-x) - 3, 4)]]; } },
  horizPts: { text: "Titik-titik yang bergerak menjauh ke kiri dan kanan. Semakin jauh, semakin dekat mereka dengan y = 3.", facts: s => { const x = Math.min(M.far15(s.t), 19.9); return [['x', `±${g(x, 2)}`], ['f(x)', g(M.f15(x))], ['f(−x)', g(M.f15(-x))]]; } },
  // 1.16
  ivtCurve: { text: "x³ − x − 1, sebuah polinomial, sehingga kontinu di mana-mana, dan khususnya pada [1, 2].", facts: () => [['f(1)', `${M.FA16}`], ['f(2)', `${M.FB16}`]] },
  ivtEnds: { text: "Nilai di ujung-ujung [1, 2]: −1 dan 5. Setiap N di antaranya dicapai di suatu titik pada (1, 2).", facts: () => [['f(1)', `${M.FA16}`], ['f(2)', `${M.FB16}`]] },
  ivtLevel: { text: "Garis merah y = N dan titik tempat kurva memotongnya, x = c. Saat N bergerak di antara −1 dan 5, c bergerak melalui (1, 2), tetapi selalu ada.", facts: s => { const N = M.N16(s.clock), c = M.c16(N); return [['N', g(N)], ['c', g(c, 4)], ['f(c)', g(M.f16(c))]]; } },
};
