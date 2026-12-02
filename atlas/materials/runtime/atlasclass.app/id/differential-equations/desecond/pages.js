// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { CENTER } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 2) => (x < -1e-12 ? '−' : '') + Math.abs(x).toFixed(n);
const t = s => tex.inline(s);
const cam = (k, dist, { az = 0, el = 4, dx = 0, dy = 0 } = {}) => ({ target: [CENTER[k][0] + dx, CENTER[k][1] + dy, 0], az, el, dist });
const [U, C, O] = M.DAMP;

export const PAGES = [
  {
    kicker: "Bab 3", title: "Persamaan linear orde kedua", sub: "pegas dan persamaan karakteristik",
    body: `
      <p class="lede">Massa pada pegas memenuhi persamaan dengan turunan kedua: percepatan bergantung pada posisi dan kecepatan. Persamaan linear orde kedua dengan koefisien konstan menggambarkan pegas, rangkaian listrik, bandul yang berayun kecil, dan bangunan saat gempa.</p>
      <div class="eq">${tex(String.raw`my'' + cy' + ky = 0`)}</div>
      <p>Semuanya bisa diselesaikan dengan cara yang sama: tebak ${t("y = e^{rt}")}, dan persamaan berubah menjadi kuadrat untuk <i>r</i>. Akar-akarnya, real, kompleks, atau berulang, menentukan apakah massa merayap kembali ke keadaan diam atau berayun melewatinya.</p>
      <p>Balok merah tergantung pada pegas dengan <i>m</i> = ${M.MS} kg, <i>k</i> = ${M.KS} N/m, dan sedikit redaman, <i>c</i> = ${M.CS} N·s/m. Ditarik ke atas 1 m lalu dilepas, ia menggambar posisinya sendiri terhadap waktu pada kertas di sampingnya.</p>`,
    cam: cam('spring', 27, { az: 14, el: 6, dx: -2.2, dy: 1.2 }), lit: 'trace', look: { forces: 0 }, scene: 'spring',
    fig: "Pegas teredam menggambar y(t)",
  },
  {
    kicker: '3.1', title: "Persamaan pegas–massa", sub: "Hukum Newton dengan dua gaya",
    body: `
      <p class="lede">Ukur <i>y</i> dari posisi diam. Dua gaya bekerja selain gaya-gaya yang seimbang.</p>
      <ul>
        <li><b>Pegas</b> menarik kembali sebanding dengan regangan: −<i>ky</i> (hukum Hooke). Panah biru.</li>
        <li><b>Peredam</b> (udara, gesekan, dashpot) melawan gerak: −<i>cy</i>′. Panah abu-abu.</li>
      </ul>
      <p>Hukum kedua Newton, <i>my</i>″ = −<i>ky</i> − <i>cy</i>′, disusun ulang menjadi</p>
      <div class="eq">${tex(String.raw`my'' + cy' + ky = 0`)}</div>
      <p>Persamaan ini <b>linear</b> (<i>y</i> dan turunannya berpangkat satu) dan <b>homogen</b> (ruas kanannya 0). Ia memerlukan dua syarat awal, posisi awal dan kecepatan awal: di sini <i>y</i>(0) = 1, <i>y</i>′(0) = 0.</p>
      <p>Tanpa redaman, massa berayun pada ${t(String.raw`\omega_0 = \sqrt{k/m} = ${Math.sqrt(M.KS / M.MS)}`)} rad/s, periode ${t(String.raw`2\pi/\omega_0 = \pi`)} ≈ ${f(Math.PI)} s. Redaman di sini memperlambat ayunan sedikit, menjadi ${f(M.SPRING.w, 3)} rad/s, dan mengecilkannya sebesar ${t('e^{-t/4}')}.</p>`,
    cam: cam('spring', 17, { az: 6, el: 4, dx: -4.2, dy: 1.6 }), lit: 'springForce', look: { forces: 1 }, scene: 'spring',
    fig: "my″ + cy′ + ky = 0",
  },
  {
    kicker: '3.2', title: "Persamaan karakteristik", sub: "dua akar real",
    body: `
      <p class="lede">Coba ${t("y = e^{rt}")} pada ${t(String.raw`ay'' + by' + cy = 0`)}. Setiap turunan memunculkan satu <i>r</i>, dan ${t('e^{rt}')} tidak pernah nol, sehingga</p>
      <div class="eq">${tex(String.raw`ar^2 + br + c = 0`)}</div>
      <p>Untuk ${t(String.raw`y'' + 5y' + 6y = 0`)} itu adalah ${t(String.raw`(r + 2)(r + 3) = 0`)}: <i>r</i> = −2 dan −3. Kedua eksponensial adalah solusi, begitu pula setiap kombinasinya:</p>
      <div class="eq">${tex(String.raw`y = c_1e^{-2t} + c_2e^{-3t}`)}</div>
      <p>Cocokkan syarat awalnya: ${t(String.raw`c_1 + c_2 = 1`)} dan ${t(String.raw`-2c_1 - 3c_2 = 0`)} memberi ${t(String.raw`c_1 = ${M.REAL.A},\ c_2 = ${M.REAL.B}`)}.</p>
      <p>Gambar menumpuk kedua suku pada setiap saat: biru ${t('3e^{-2t}')} ditambah abu-abu ${t('-2e^{-3t}')} adalah solusi merah. Suku yang lebih cepat padam lebih dulu, sehingga untuk <i>t</i> besar, ${t(String.raw`y \approx 3e^{-2t}`)}: akar yang terdekat dengan nol menentukan seberapa lambat solusi menetap.</p>`,
    cam: cam('real', 23), lit: 'realNow', look: {}, scene: 'real',
    fig: "y = 3e^(−2t) − 2e^(−3t)",
  },
  {
    kicker: '3.3', title: "Akar kompleks", sub: "peluruhan kali osilasi",
    body: `
      <p class="lede">Untuk ${t(String.raw`y'' + 2y' + 5y = 0`)}, persamaan karakteristik ${t(String.raw`r^2 + 2r + 5 = 0`)} memiliki akar ${t(String.raw`r = -1 \pm 2i`)}.</p>
      <p>Rumus Euler ${t(String.raw`e^{i\theta} = \cos\theta + i\sin\theta`)} mengubah ${t(String.raw`e^{(-1 + 2i)t}`)} menjadi ${t(String.raw`e^{-t}(\cos 2t + i\sin 2t)`)}, dan bagian real serta imajinernya masing-masing adalah solusi real. Untuk akar ${t(String.raw`\lambda \pm i\mu`)}:</p>
      <div class="eq">${tex(String.raw`y = e^{\lambda t}\left(c_1\cos\mu t + c_2\sin\mu t\right)`)}</div>
      <p>Dari <i>y</i>(0) = 1 dan <i>y</i>′(0) = 0: ${t("c_1 = 1")} dan ${t(String.raw`-c_1 + 2c_2 = 0`)}, sehingga ${t(String.raw`c_2 = \tfrac12`)}.</p>
      <p>Bagian real λ = −1 menentukan <b>selubung</b> (biru), ${t(String.raw`\pm\tfrac{\sqrt5}{2}e^{-t}`)}, tempat ayunan mengecil. Bagian imajiner μ = 2 menentukan <b>kuasi-frekuensi</b>: solusi menyentuh selubung setiap ${t(String.raw`2\pi/\mu = \pi`)}.</p>`,
    cam: cam('complex', 23, { az: 5 }), lit: 'cpxNow', look: {}, scene: 'complex',
    fig: "r = −1 ± 2i",
  },
  {
    kicker: '3.4', title: "Akar berulang", sub: "solusi kedua mendapat faktor t",
    body: `
      <p class="lede">Untuk ${t(String.raw`y'' + 4y' + 4y = 0`)}, ${t(String.raw`r^2 + 4r + 4 = (r + 2)^2`)}: satu akar, <i>r</i> = −2, dua kali. Ia hanya memberi satu eksponensial, ${t('e^{-2t}')}, dan persamaan orde kedua memerlukan dua solusi bebas.</p>
      <p>Solusi kedua adalah ${t('te^{-2t}')}. Periksa: dengan ${t("y = te^{-2t}")},</p>
      <div class="eq">${tex(String.raw`\begin{aligned} y' &= (1 - 2t)e^{-2t} \\ y'' &= (-4 + 4t)e^{-2t} \\ y'' + 4y' + 4y &= (-4 + 4t + 4 - 8t + 4t)\,e^{-2t} = 0 \end{aligned}`)}</div>
      <p>(Metode yang menemukannya, <b>reduksi orde</b>, mencoba ${t(String.raw`y = v(t)e^{-2t}`)} dan mendapat ${t(String.raw`v'' = 0`)}.) Jadi</p>
      <div class="eq">${tex(String.raw`y = (c_1 + c_2t)e^{-2t}`)}</div>
      <p>Dengan <i>y</i>(0) = 1, <i>y</i>′(0) = 0, ${t(String.raw`y = (1 + 2t)e^{-2t}`)}. Kurva merah semuanya mulai di 1 dengan kemiringan berbeda; faktor <i>t</i> membuat solusi bisa naik atau memotong nol sekali, tetapi tidak pernah berosilasi.</p>`,
    cam: cam('repeated', 23, { az: -5 }), lit: 'repLive', look: {}, scene: 'repeated',
    fig: "r = −2, dua kali",
  },
  {
    kicker: '3.5', title: "Superposisi dan Wronskian", sub: "dua solusi membentuk semuanya",
    body: `
      <p class="lede">Jika ${t('y_1')} dan ${t('y_2')} menyelesaikan persamaan linear homogen, begitu pula ${t(String.raw`c_1y_1 + c_2y_2`)}: <b>prinsip superposisi</b>.</p>
      <p>Keduanya memberi setiap solusi, sebuah <b>himpunan fundamental</b>, tepat ketika <b>Wronskian</b>-nya tidak nol:</p>
      <div class="eq">${tex(String.raw`W[y_1, y_2] = y_1y_2' - y_1'y_2 \neq 0`)}</div>
      <p>Itulah syarat untuk menyelesaikan ${t(String.raw`c_1y_1(t_0) + c_2y_2(t_0) = y_0`)}, ${t(String.raw`c_1y_1'(t_0) + c_2y_2'(t_0) = y_0'`)} untuk nilai awal apa pun. Menurut teorema Abel, <i>W</i> tidak pernah nol atau selalu nol pada suatu interval.</p>
      <p>Untuk ${t(String.raw`y'' + 4y = 0`)}, ${t(String.raw`W[\cos 2t, \sin 2t] = 2\cos^2 2t + 2\sin^2 2t = ${M.WRONSK}`)}. Setiap solusi adalah ${t(String.raw`c_1\cos 2t + c_2\sin 2t`)}, dan ia adalah satu gelombang:</p>
      <div class="eq">${tex(String.raw`c_1\cos 2t + c_2\sin 2t = R\cos(2t - \delta), \quad R = \sqrt{c_1^2 + c_2^2}`)}</div>
      <p>Misalnya ${t(String.raw`3\cos 2t + 4\sin 2t = 5\cos(2t - \delta)`)}, dengan ${t(String.raw`\tan\delta = \tfrac43`)}, δ ≈ ${f(M.EX5_D, 3)}. Pada gambar (${t('c_1')}, ${t('c_2')}) mengelilingi sebuah elips; gelombang merah mempertahankan frekuensinya, dan hanya tingginya <i>R</i> serta pergeseran δ yang berubah.</p>`,
    cam: cam('basis', 23), lit: 'combo', look: {}, scene: 'basis',
    fig: "c₁ cos 2t + c₂ sin 2t",
  },
  {
    kicker: '3.6', title: "Redaman", sub: "kurang, kritis, dan lewat",
    body: `
      <p class="lede">Untuk ${t(String.raw`my'' + cy' + ky = 0`)} akarnya adalah ${t(String.raw`r = \frac{-c \pm \sqrt{c^2 - 4mk}}{2m}`)}, dan tanda ${t(String.raw`c^2 - 4mk`)} mengelompokkan geraknya.</p>
      <p>Tiga massa, masing-masing <i>m</i> = 1 dan <i>k</i> = 4, ditarik ke atas 1 lalu dilepas. Redaman kritisnya adalah ${t(String.raw`c = 2\sqrt{mk} = ${M.C_CRIT}`)}.</p>
      <table class="data">
        <tr><th><i>c</i></th><th>akar</th><th>gerak</th></tr>
        <tr><td>${U.c}</td><td>${f(U.roots[0][0], 1)} ± ${f(U.w, 3)}<i>i</i></td><td>redaman kurang: melampaui, berosilasi</td></tr>
        <tr><td>${C.c}</td><td>${f(C.roots[0][0], 0)}, dua kali</td><td>redaman kritis</td></tr>
        <tr><td>${O.c}</td><td>${f(O.roots[0][0], 3)}, ${f(O.roots[1][0], 3)}</td><td>redaman lebih: tidak melampaui, lambat</td></tr>
      </table>
      <p>Redaman kritis kembali paling cepat tanpa melampaui. Redaman yang lebih besar justru lebih lambat: massa yang teredam lebih ditahan oleh akarnya yang terdekat dengan nol, ${t(String.raw`-3 + \sqrt5`)} ≈ ${f(O.roots[0][0], 3)}, dibandingkan −2 untuk yang kritis. Itulah sebabnya peredam kejut mobil disetel mendekati kritis.</p>`,
    cam: cam('damping', 31, { az: 8, dx: -2.6, dy: 0.8 }), lit: 'critical', look: {}, scene: 'damping',
    fig: "Kurang, kritis, dan lewat",
  },
];

const ff = (x, n = 2) => f(x, n);
const ts = s => M.grow(M.clk(s, 'spring'), M.SPRING_T);
export const PLATES = {
  mass: { text: `Massa ${M.MS} kg pada pegas dengan kekakuan ${M.KS} N/m, dengan redaman ringan. Ke atas positif; 0 adalah posisi saat ia menggantung diam.`,
    facts: s => [['y', `${ff(M.SPRING.y(ts(s)))} m`], ['y′', `${ff(M.SPRING.dy(ts(s)))} m/s`]] },
  trace: { text: "Posisinya terhadap waktu: osilasi yang mengecil.", facts: s => [['t', `${ff(ts(s), 1)} s`], ['y', ff(M.SPRING.y(ts(s)))]] },
  springForce: { text: "Hukum Hooke: pegas mendorong kembali ke posisi diam dengan −ky, makin besar makin jauh massa dari posisi diam.", facts: s => [['−ky', `${ff(-M.KS * M.SPRING.y(ts(s)))} N`]] },
  damperForce: { text: "Redaman melawan kecepatan dengan −cy′: nol di puncak dan dasar setiap ayunan, terbesar saat melewati posisi diam.", facts: s => [['−cy′', `${ff(-M.CS * M.SPRING.dy(ts(s)))} N`]] },
  realA: { text: "Suku dari r = −2. Ia meluruh dengan faktor e setiap setengah satuan waktu.", facts: () => [['c₁', `${M.REAL.A}`]] },
  realB: { text: "Suku dari r = −3: negatif, dan lebih cepat hilang.", facts: () => [['c₂', `${M.REAL.B}`]] },
  realSum: { text: "Jumlahnya, solusi dengan y(0) = 1 dan y′(0) = 0. Ia mulai mendatar, karena 3(−2) + (−2)(−3) = 0.", facts: () => [['y(1)', ff(M.REAL.y(1), 4)]] },
  realNow: { text: "Pada waktu yang bergerak: batang biru adalah 3e^(−2t), batang abu-abu −2e^(−3t) di atasnya, dan titik merah jumlahnya.",
    facts: s => { const t = M.grow(M.clk(s, 'real'), M.REAL_T); return [['t', ff(t)], ['3e^(−2t)', ff(3 * Math.exp(-2 * t), 3)], ['−2e^(−3t)', ff(-2 * Math.exp(-3 * t), 3)], ['y', ff(M.REAL.y(t), 3)]]; } },
  envelope: { text: "±(√5/2)e^(−t), ditentukan oleh bagian real akar. Solusi tetap berada di antaranya.", facts: () => [['√5/2', ff(M.CPX_AMP, 4)]] },
  cpxSol: { text: "Seluruh solusi e^(−t)(cos 2t + ½ sin 2t).", facts: () => [['λ', '−1'], ['μ', '2']] },
  cpxNow: { text: "Solusi, digambar seiring waktu berjalan.", facts: s => { const t = M.grow(M.clk(s, 'complex'), M.CPX_T); return [['t', ff(t)], ['y', ff(M.CPX.y(t), 3)]]; } },
  period: { text: "Tempat solusi menyentuh selubung, berjarak π: kuasi-periode 2π/μ.", facts: () => [['2π/μ', ff(Math.PI, 4)]] },
  repBasis: { text: "Dua solusi basis untuk akar berulang −2.", facts: () => [["W[e^(−2t), te^(−2t)]", 'e^(−4t)']] },
  repSol: { text: "Solusi dengan y(0) = 1, y′(0) = 0.", facts: () => [['c₁', '1'], ['c₂', '2']] },
  repLive: { text: "Solusi yang mulai di 1 dengan kemiringan b − 2. Nilai b yang cukup besar membuat massa naik sebelum menetap; nilai negatif membuatnya memotong 0 sekali.",
    facts: s => { const b = M.repB(M.clk(s, 'repeated')); return [['b', ff(b)], ['y′(0)', ff(b - 2)]]; } },
  cos: { text: "cos 2t menyelesaikan y″ + 4y = 0: turunan keduanya adalah −4 cos 2t.", facts: () => [['y₁(0)', '1'], ['y₁′(0)', '0']] },
  sin: { text: "sin 2t juga menyelesaikannya, dan bukan kelipatan cos 2t.", facts: () => [['y₂(0)', '0'], ['y₂′(0)', '2']] },
  combo: { text: "c₁ cos 2t + c₂ sin 2t untuk c₁ dan c₂ yang bergerak: selalu gelombang berperiode π.",
    facts: s => { const [a, b] = M.basis(M.clk(s, 'basis')); return [['c₁', ff(a)], ['c₂', ff(b)], ['R', ff(Math.hypot(a, b))]]; } },
  amplitude: { text: "Garis ±R, R = √(c₁² + c₂²): tinggi gelombang.", facts: s => [['R', ff(Math.hypot(...M.basis(M.clk(s, 'basis'))))]] },
  under: { text: `c = ${U.c}: c² = 1 < 16. Ia melampaui dan berosilasi pada ${ff(U.w, 3)} rad/s di dalam e^(−t/2).`, facts: s => [['y', ff(U.y(M.grow(M.clk(s, 'damping'), M.DAMP_T)), 3)]] },
  critical: { text: `c = ${C.c}: c² = 16 = 4mk. Ia kembali secepat mungkin tanpa melampaui: y = (1 + 2t)e^(−2t).`, facts: s => [['y', ff(C.y(M.grow(M.clk(s, 'damping'), M.DAMP_T)), 3)]] },
  over: { text: `c = ${O.c}: c² = 36 > 16. Dua akar real; yang lebih lambat, ${ff(O.roots[0][0], 3)}, membuatnya merayap kembali.`, facts: s => [['y', ff(O.y(M.grow(M.clk(s, 'damping'), M.DAMP_T)), 3)]] },
};
