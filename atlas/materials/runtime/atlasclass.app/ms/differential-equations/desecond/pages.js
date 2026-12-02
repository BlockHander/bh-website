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
    kicker: "Bab 3", title: "Persamaan linear peringkat kedua", sub: "spring dan persamaan cirian",
    body: `
      <p class="lede">Jisim pada spring mematuhi persamaan dengan terbitan kedua: pecutan bergantung pada kedudukan dan halaju. Persamaan linear peringkat kedua dengan pekali malar memerihalkan spring, litar, bandul yang berayun sedikit, dan bangunan ketika gempa bumi.</p>
      <div class="eq">${tex(String.raw`my'' + cy' + ky = 0`)}</div>
      <p>Kesemuanya boleh diselesaikan dengan cara yang sama: teka ${t("y = e^{rt}")}, dan persamaan menjadi kuadratik untuk <i>r</i>. Puncanya, nyata, kompleks atau berulang, menentukan sama ada jisim merayap kembali ke rehat atau berayun melepasinya.</p>
      <p>Blok merah tergantung pada spring dengan <i>m</i> = ${M.MS} kg, <i>k</i> = ${M.KS} N/m dan sedikit lembapan, <i>c</i> = ${M.CS} N·s/m. Ditarik ke atas 1 m dan dilepaskan, ia melukis kedudukannya sendiri terhadap masa pada kertas di sebelahnya.</p>
`,
    cam: cam('spring', 27, { az: 14, el: 6, dx: -2.2, dy: 1.2 }), lit: 'trace', look: { forces: 0 }, scene: 'spring',
    fig: "Spring terlembap melukis y(t)",
  },
  {
    kicker: '3.1', title: "Persamaan spring–jisim", sub: "Hukum Newton dengan dua daya",
    body: `
      <p class="lede">Ukur <i>y</i> dari kedudukan rehat. Dua daya bertindak selain daya yang seimbang.</p>
      <ul>
        <li><b>Spring</b> menarik balik berkadar dengan regangan: −<i>ky</i> (hukum Hooke). Anak panah biru.</li>
        <li><b>Peredam</b> (udara, geseran, peredam hidraulik) menentang gerakan: −<i>cy</i>′. Anak panah kelabu.</li>
      </ul>
      <p>Hukum kedua Newton, <i>my</i>″ = −<i>ky</i> − <i>cy</i>′, disusun semula menjadi</p>
      <div class="eq">${tex(String.raw`my'' + cy' + ky = 0`)}</div>
      <p>Ia <b>linear</b> (<i>y</i> dan terbitannya muncul pada kuasa pertama) dan <b>homogen</b> (sebelah kanan ialah 0). Ia memerlukan dua syarat awal, kedudukan permulaan dan halaju permulaan: di sini <i>y</i>(0) = 1, <i>y</i>′(0) = 0.</p>
      <p>Tanpa lembapan jisim akan berayun pada ${t(String.raw`\omega_0 = \sqrt{k/m} = ${Math.sqrt(M.KS / M.MS)}`)} rad/s, tempoh ${t(String.raw`2\pi/\omega_0 = \pi`)} ≈ ${f(Math.PI)} s. Lembapan di sini memperlahankan ayunan sedikit, kepada ${f(M.SPRING.w, 3)} rad/s, dan mengecilkannya sebanyak ${t('e^{-t/4}')}.</p>
`,
    cam: cam('spring', 17, { az: 6, el: 4, dx: -4.2, dy: 1.6 }), lit: 'springForce', look: { forces: 1 }, scene: 'spring',
    fig: "my″ + cy′ + ky = 0",
  },
  {
    kicker: '3.2', title: "Persamaan cirian", sub: "dua punca nyata",
    body: `
      <p class="lede">Cuba ${t("y = e^{rt}")} dalam ${t(String.raw`ay'' + by' + cy = 0`)}. Setiap terbitan menurunkan satu <i>r</i>, dan ${t('e^{rt}')} tidak pernah sifar, jadi</p>
      <div class="eq">${tex(String.raw`ar^2 + br + c = 0`)}</div>
      <p>Bagi ${t(String.raw`y'' + 5y' + 6y = 0`)} itu ialah ${t(String.raw`(r + 2)(r + 3) = 0`)}: <i>r</i> = −2 dan −3. Kedua-dua eksponen ialah penyelesaian, begitu juga setiap gabungan:</p>
      <div class="eq">${tex(String.raw`y = c_1e^{-2t} + c_2e^{-3t}`)}</div>
      <p>Padankan syarat awal: ${t(String.raw`c_1 + c_2 = 1`)} dan ${t(String.raw`-2c_1 - 3c_2 = 0`)} memberikan ${t(String.raw`c_1 = ${M.REAL.A},\ c_2 = ${M.REAL.B}`)}.</p>
      <p>Rajah menyusun kedua-dua sebutan pada setiap ketika: biru ${t('3e^{-2t}')} tambah kelabu ${t('-2e^{-3t}')} ialah penyelesaian merah. Sebutan yang lebih pantas susut dahulu, jadi untuk <i>t</i> yang besar, ${t(String.raw`y \approx 3e^{-2t}`)}: punca yang paling hampir dengan sifar menentukan betapa perlahan penyelesaian menetap.</p>
`,
    cam: cam('real', 23), lit: 'realNow', look: {}, scene: 'real',
    fig: "y = 3e^(−2t) − 2e^(−3t)",
  },
  {
    kicker: '3.3', title: "Punca kompleks", sub: "reputan darab ayunan",
    body: `
      <p class="lede">Bagi ${t(String.raw`y'' + 2y' + 5y = 0`)}, persamaan cirian ${t(String.raw`r^2 + 2r + 5 = 0`)} mempunyai punca ${t(String.raw`r = -1 \pm 2i`)}.</p>
      <p>Rumus Euler ${t(String.raw`e^{i\theta} = \cos\theta + i\sin\theta`)} menukar ${t(String.raw`e^{(-1 + 2i)t}`)} kepada ${t(String.raw`e^{-t}(\cos 2t + i\sin 2t)`)}, dan bahagian nyata serta bahagian khayalnya masing-masing ialah penyelesaian nyata. Bagi punca ${t(String.raw`\lambda \pm i\mu`)}:</p>
      <div class="eq">${tex(String.raw`y = e^{\lambda t}\left(c_1\cos\mu t + c_2\sin\mu t\right)`)}</div>
      <p>Daripada <i>y</i>(0) = 1 dan <i>y</i>′(0) = 0: ${t("c_1 = 1")} dan ${t(String.raw`-c_1 + 2c_2 = 0`)}, jadi ${t(String.raw`c_2 = \tfrac12`)}.</p>
      <p>Bahagian nyata λ = −1 menentukan <b>sampul</b> (biru), ${t(String.raw`\pm\tfrac{\sqrt5}{2}e^{-t}`)}, tempat ayunan mengecil di dalamnya. Bahagian khayal μ = 2 menentukan <b>kuasi-frekuensi</b>: penyelesaian menyentuh sampul setiap ${t(String.raw`2\pi/\mu = \pi`)}.</p>
`,
    cam: cam('complex', 23, { az: 5 }), lit: 'cpxNow', look: {}, scene: 'complex',
    fig: "r = −1 ± 2i",
  },
  {
    kicker: '3.4', title: "Punca berulang", sub: "penyelesaian kedua mendapat faktor t",
    body: `
      <p class="lede">Bagi ${t(String.raw`y'' + 4y' + 4y = 0`)}, ${t(String.raw`r^2 + 4r + 4 = (r + 2)^2`)}: satu punca, <i>r</i> = −2, dua kali. Ia hanya memberikan satu eksponen, ${t('e^{-2t}')}, dan persamaan peringkat kedua memerlukan dua penyelesaian tak bersandar.</p>
      <p>Yang kedua ialah ${t('te^{-2t}')}. Semaknya: dengan ${t("y = te^{-2t}")},</p>
      <div class="eq">${tex(String.raw`\begin{aligned} y' &= (1 - 2t)e^{-2t} \\ y'' &= (-4 + 4t)e^{-2t} \\ y'' + 4y' + 4y &= (-4 + 4t + 4 - 8t + 4t)\,e^{-2t} = 0 \end{aligned}`)}</div>
      <p>(Kaedah yang menemuinya, <b>penurunan peringkat</b>, mencuba ${t(String.raw`y = v(t)e^{-2t}`)} dan mendapati ${t(String.raw`v'' = 0`)}.) Jadi</p>
      <div class="eq">${tex(String.raw`y = (c_1 + c_2t)e^{-2t}`)}</div>
      <p>Dengan <i>y</i>(0) = 1, <i>y</i>′(0) = 0, ${t(String.raw`y = (1 + 2t)e^{-2t}`)}. Lengkung merah semuanya bermula pada 1 dengan cerun berbeza; faktor <i>t</i> membolehkan penyelesaian naik atau merentas sifar sekali, tetapi tidak pernah berayun.</p>
`,
    cam: cam('repeated', 23, { az: -5 }), lit: 'repLive', look: {}, scene: 'repeated',
    fig: "r = −2, dua kali",
  },
  {
    kicker: '3.5', title: "Superposisi dan Wronskian", sub: "dua penyelesaian membentuk kesemuanya",
    body: `
      <p class="lede">Jika ${t('y_1')} dan ${t('y_2')} menyelesaikan persamaan homogen linear, begitu juga ${t(String.raw`c_1y_1 + c_2y_2`)}: <b>prinsip superposisi</b>.</p>
      <p>Keduanya memberikan setiap penyelesaian, satu <b>set asas</b>, tepat apabila <b>Wronskian</b> mereka bukan sifar:</p>
      <div class="eq">${tex(String.raw`W[y_1, y_2] = y_1y_2' - y_1'y_2 \neq 0`)}</div>
      <p>Itulah syarat untuk menyelesaikan ${t(String.raw`c_1y_1(t_0) + c_2y_2(t_0) = y_0`)}, ${t(String.raw`c_1y_1'(t_0) + c_2y_2'(t_0) = y_0'`)} bagi sebarang nilai awal. Menurut teorem Abel, <i>W</i> sama ada tidak pernah sifar atau sentiasa sifar pada suatu selang.</p>
      <p>Bagi ${t(String.raw`y'' + 4y = 0`)}, ${t(String.raw`W[\cos 2t, \sin 2t] = 2\cos^2 2t + 2\sin^2 2t = ${M.WRONSK}`)}. Setiap penyelesaian ialah ${t(String.raw`c_1\cos 2t + c_2\sin 2t`)}, dan ia ialah satu gelombang:</p>
      <div class="eq">${tex(String.raw`c_1\cos 2t + c_2\sin 2t = R\cos(2t - \delta), \quad R = \sqrt{c_1^2 + c_2^2}`)}</div>
      <p>Sebagai contoh ${t(String.raw`3\cos 2t + 4\sin 2t = 5\cos(2t - \delta)`)}, dengan ${t(String.raw`\tan\delta = \tfrac43`)}, δ ≈ ${f(M.EX5_D, 3)}. Dalam rajah (${t('c_1')}, ${t('c_2')}) bergerak mengelilingi elips; gelombang merah mengekalkan frekuensinya, dan hanya ketinggian <i>R</i> dan anjakan δ yang berubah.</p>
`,
    cam: cam('basis', 23), lit: 'combo', look: {}, scene: 'basis',
    fig: "c₁ cos 2t + c₂ sin 2t",
  },
  {
    kicker: '3.6', title: "Lembapan", sub: "kurang, genting dan lebih",
    body: `
      <p class="lede">Bagi ${t(String.raw`my'' + cy' + ky = 0`)} puncanya ialah ${t(String.raw`r = \frac{-c \pm \sqrt{c^2 - 4mk}}{2m}`)}, dan tanda ${t(String.raw`c^2 - 4mk`)} menentukan gerakan.</p>
      <p>Tiga jisim, masing-masing <i>m</i> = 1 dan <i>k</i> = 4, ditarik ke atas 1 dan dilepaskan. Lembapan genting ialah ${t(String.raw`c = 2\sqrt{mk} = ${M.C_CRIT}`)}.</p>
      <table class="data">
        <tr><th><i>c</i></th><th>punca</th><th>gerakan</th></tr>
        <tr><td>${U.c}</td><td>${f(U.roots[0][0], 1)} ± ${f(U.w, 3)}<i>i</i></td><td>kurang terlembap: melampaui, berayun</td></tr>
        <tr><td>${C.c}</td><td>${f(C.roots[0][0], 0)}, dua kali</td><td>terlembap genting</td></tr>
        <tr><td>${O.c}</td><td>${f(O.roots[0][0], 3)}, ${f(O.roots[1][0], 3)}</td><td>lebih terlembap: tiada lampauan, perlahan</td></tr>
      </table>
      <p>Lembapan genting kembali paling pantas tanpa melampaui. Lembapan yang lebih banyak menjadi lebih perlahan, bukan lebih pantas: jisim lebih terlembap ditahan oleh puncanya yang paling hampir dengan sifar, ${t(String.raw`-3 + \sqrt5`)} ≈ ${f(O.roots[0][0], 3)}, berbanding −2 bagi yang genting. Itulah sebabnya penyerap hentak kereta ditala hampir genting.</p>
`,
    cam: cam('damping', 31, { az: 8, dx: -2.6, dy: 0.8 }), lit: 'critical', look: {}, scene: 'damping',
    fig: "Kurang, genting dan lebih",
  },
];

const ff = (x, n = 2) => f(x, n);
const ts = s => M.grow(M.clk(s, 'spring'), M.SPRING_T);
export const PLATES = {
  mass: { text: `Jisim ${M.MS} kg pada spring berkekakuan ${M.KS} N/m, dengan lembapan ringan. Ke atas positif; 0 ialah tempat ia tergantung pada rehat.`,
    facts: s => [['y', `${ff(M.SPRING.y(ts(s)))} m`], ['y′', `${ff(M.SPRING.dy(ts(s)))} m/s`]] },
  trace: { text: "Kedudukannya terhadap masa: ayunan yang mengecil.", facts: s => [['t', `${ff(ts(s), 1)} s`], ['y', ff(M.SPRING.y(ts(s)))]] },
  springForce: { text: "Hukum Hooke: spring menolak balik ke arah rehat dengan −ky, lebih besar semakin jauh jisim dari rehat.", facts: s => [['−ky', `${ff(-M.KS * M.SPRING.y(ts(s)))} N`]] },
  damperForce: { text: "Lembapan menentang halaju dengan −cy′: sifar di atas dan di bawah setiap ayunan, terbesar semasa melalui rehat.", facts: s => [['−cy′', `${ff(-M.CS * M.SPRING.dy(ts(s)))} N`]] },
  realA: { text: "Sebutan daripada r = −2. Ia mereput dengan faktor e setiap setengah unit masa.", facts: () => [['c₁', `${M.REAL.A}`]] },
  realB: { text: "Sebutan daripada r = −3: negatif, dan hilang lebih cepat.", facts: () => [['c₂', `${M.REAL.B}`]] },
  realSum: { text: "Hasil tambahnya, penyelesaian dengan y(0) = 1 dan y′(0) = 0. Ia bermula mendatar, kerana 3(−2) + (−2)(−3) = 0.", facts: () => [['y(1)', ff(M.REAL.y(1), 4)]] },
  realNow: { text: "Pada masa yang bergerak: palang biru ialah 3e^(−2t), palang kelabu −2e^(−3t) di atasnya, dan titik merah hasil tambahnya.",
    facts: s => { const t = M.grow(M.clk(s, 'real'), M.REAL_T); return [['t', ff(t)], ['3e^(−2t)', ff(3 * Math.exp(-2 * t), 3)], ['−2e^(−3t)', ff(-2 * Math.exp(-3 * t), 3)], ['y', ff(M.REAL.y(t), 3)]]; } },
  envelope: { text: "±(√5/2)e^(−t), ditentukan oleh bahagian nyata punca. Penyelesaian kekal di antara keduanya.", facts: () => [['√5/2', ff(M.CPX_AMP, 4)]] },
  cpxSol: { text: "Keseluruhan penyelesaian e^(−t)(cos 2t + ½ sin 2t).", facts: () => [['λ', '−1'], ['μ', '2']] },
  cpxNow: { text: "Penyelesaian, dilukis apabila masa berjalan.", facts: s => { const t = M.grow(M.clk(s, 'complex'), M.CPX_T); return [['t', ff(t)], ['y', ff(M.CPX.y(t), 3)]]; } },
  period: { text: "Di mana penyelesaian menyentuh sampul, berjarak π: kuasi-tempoh 2π/μ.", facts: () => [['2π/μ', ff(Math.PI, 4)]] },
  repBasis: { text: "Dua penyelesaian asas bagi punca berulang −2.", facts: () => [["W[e^(−2t), te^(−2t)]", 'e^(−4t)']] },
  repSol: { text: "Penyelesaian dengan y(0) = 1, y′(0) = 0.", facts: () => [['c₁', '1'], ['c₂', '2']] },
  repLive: { text: "Penyelesaian bermula pada 1 dengan cerun b − 2. Nilai b yang cukup besar membuat jisim naik sebelum menetap; yang negatif membuatnya merentas 0 sekali.",
    facts: s => { const b = M.repB(M.clk(s, 'repeated')); return [['b', ff(b)], ['y′(0)', ff(b - 2)]]; } },
  cos: { text: "cos 2t menyelesaikan y″ + 4y = 0: terbitan keduanya ialah −4 cos 2t.", facts: () => [['y₁(0)', '1'], ['y₁′(0)', '0']] },
  sin: { text: "sin 2t juga menyelesaikannya, dan bukan gandaan cos 2t.", facts: () => [['y₂(0)', '0'], ['y₂′(0)', '2']] },
  combo: { text: "c₁ cos 2t + c₂ sin 2t untuk c₁ dan c₂ yang bergerak: sentiasa gelombang bertempoh π.",
    facts: s => { const [a, b] = M.basis(M.clk(s, 'basis')); return [['c₁', ff(a)], ['c₂', ff(b)], ['R', ff(Math.hypot(a, b))]]; } },
  amplitude: { text: "Garis ±R, R = √(c₁² + c₂²): ketinggian gelombang.", facts: s => [['R', ff(Math.hypot(...M.basis(M.clk(s, 'basis'))))]] },
  under: { text: `c = ${U.c}: c² = 1 < 16. Ia melampaui dan berayun pada ${ff(U.w, 3)} rad/s di dalam e^(−t/2).`, facts: s => [['y', ff(U.y(M.grow(M.clk(s, 'damping'), M.DAMP_T)), 3)]] },
  critical: { text: `c = ${C.c}: c² = 16 = 4mk. Ia kembali sepantas mungkin tanpa melampaui: y = (1 + 2t)e^(−2t).`, facts: s => [['y', ff(C.y(M.grow(M.clk(s, 'damping'), M.DAMP_T)), 3)]] },
  over: { text: `c = ${O.c}: c² = 36 > 16. Dua punca nyata; yang lebih perlahan, ${ff(O.roots[0][0], 3)}, membuatnya merayap kembali.`, facts: s => [['y', ff(O.y(M.grow(M.clk(s, 'damping'), M.DAMP_T)), 3)]] },
};
