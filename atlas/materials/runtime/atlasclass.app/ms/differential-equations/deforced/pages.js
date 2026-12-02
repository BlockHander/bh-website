// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { CENTER } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 2) => (x < -1e-12 ? '−' : '') + Math.abs(x).toFixed(n);
const t = s => tex.inline(s);
const cam = (k, dist, { az = 0, el = 4, dx = 0, dy = 0 } = {}) => ({ target: [CENTER[k][0] + dx, CENTER[k][1] + dy, 0], az, el, dist });
const CA = [CENTER.ampl, CENTER.steady];
const both = (dist, az = 0) => ({ target: [(CA[0][0] + CA[1][0]) / 2, (CA[0][1] + CA[1][1]) / 2, 0], az, el: 4, dist });

export const PAGES = [
  {
    kicker: "Bab 4", title: "Ayunan paksa", sub: "menolak spring, dan resonans",
    body: `
      <p class="lede">Tolak buaian selaras dengan ayunannya dan ia naik lebih tinggi setiap kali. Persamaan paksa menambah sebutan pemacu pada sebelah kanan:</p>
      <div class="eq">${tex(String.raw`my'' + cy' + ky = F(t)`)}</div>
      <p>Jisim merah itu mempunyai <i>m</i> = 1 dan <i>k</i> = 1, jadi ia berayun secara semula jadi pada ω₀ = 1 rad/s, dan ia ditolak oleh cos <i>t</i>, tepat pada frekuensi itu, tanpa lembapan langsung. Ayunannya bertambah dengan jumlah tetap setiap kitaran, tanpa had.</p>
      <p>Bab ini mencari penyelesaian khusus dengan dua cara (4.1, 4.2), kemudian mengkaji kesan pemacuan pada spring: rentak (4.3), resonans (4.4) dan sambutan mantap bagi sistem terlembap (4.5).</p>
`,
    cam: cam('res', 31, { az: 12, el: 6, dx: -1.4, dy: 0.8 }), lit: 'resTrace', look: {}, scene: 'res',
    fig: "y″ + y = cos t",
  },
  {
    kicker: '4.1', title: "Pekali tak tentu", sub: "teka bentuk jawapan",
    body: `
      <p class="lede">Setiap penyelesaian bagi persamaan linear terpaksa ialah satu penyelesaian khusus <i>Y</i> tambah penyelesaian am bagi persamaan tanpa paksaan:</p>
      <div class="eq">${tex(String.raw`y = c_1y_1 + c_2y_2 + Y`)}</div>
      <p>Apabila paksaan ialah polinomial, eksponen, sinus atau kosinus, atau hasil darab ini, <i>Y</i> mempunyai bentuk yang sama dengan pekali yang tidak diketahui:</p>
      <table class="data">
        <tr><th>paksaan</th><th>cuba</th></tr>
        <tr><td>${t('e^{at}')}</td><td>${t('Ae^{at}')}</td></tr>
        <tr><td>polinomial berdarjah <i>n</i></td><td>${t(String.raw`A_nt^n + \cdots + A_0`)}</td></tr>
        <tr><td>${t(String.raw`\cos\beta t`)} atau ${t(String.raw`\sin\beta t`)}</td><td>${t(String.raw`A\cos\beta t + B\sin\beta t`)}</td></tr>
      </table>
      <p>Jika satu sebutan tekaan sudah menyelesaikan persamaan tanpa paksaan, darabkan tekaan dengan <i>t</i> (atau ${t('t^2')}).</p>
      <p>Bagi ${t(String.raw`y'' + 3y' + 2y = 2t + 3`)}, cuba <i>Y</i> = <i>At</i> + <i>B</i>: ${t(String.raw`3A + 2At + 2B = 2t + 3`)}, jadi <i>A</i> = ${M.UA}, <i>B</i> = ${M.UB}, dan <i>Y</i> = <i>t</i>. Dengan punca −1 dan −2,</p>
      <div class="eq">${tex(String.raw`y = t + c_1e^{-t} + c_2e^{-2t}`)}</div>
      <p>Eksponen itu susut, jadi setiap penyelesaian akhirnya mengikut garis biru <i>Y</i> = <i>t</i>. Daripada <i>y</i>(0) = 1, <i>y</i>′(0) = 0: ${t(String.raw`y = t + e^{-t}`)}.</p>
`,
    cam: cam('undet', 23, { az: -5 }), lit: 'undLive', look: {}, scene: 'undet',
    fig: "y″ + 3y′ + 2y = 2t + 3",
  },
  {
    kicker: '4.2', title: "Pengubahan parameter", sub: "penyelesaian khusus untuk sebarang paksaan",
    body: `
      <p class="lede">Apabila paksaan bukan salah satu bentuk itu, seperti sek <i>t</i>, biarkan pemalar berubah: cari ${t(String.raw`Y = u_1(t)y_1 + u_2(t)y_2`)}.</p>
      <p>Mensyaratkan ${t(String.raw`u_1'y_1 + u_2'y_2 = 0`)} memastikan <i>Y</i>′ mudah, dan persamaan ${t(String.raw`y'' + p y' + q y = g`)} kemudian memberikan</p>
      <div class="eq">${tex(String.raw`u_1' = -\frac{y_2\,g}{W}, \qquad u_2' = \frac{y_1\,g}{W}`)}</div>
      <p>Bagi ${t(String.raw`y'' + y = \sec t`)} ambil ${t(String.raw`y_1 = \cos t,\ y_2 = \sin t`)}, dengan <i>W</i> = 1:</p>
      <div class="eq">${tex(String.raw`\begin{aligned} u_1' &= -\sin t\sec t = -\tan t &&\Rightarrow\; u_1 = \ln(\cos t) \\ u_2' &= \cos t\sec t = 1 &&\Rightarrow\; u_2 = t \end{aligned}`)}</div>
      <div class="eq">${tex(String.raw`Y = \cos t\,\ln(\cos t) + t\sin t, \qquad -\tfrac{\pi}{2} < t < \tfrac{\pi}{2}`)}</div>
      <p>Rajah menyusun kedua-dua bahagian pada <i>t</i> yang bergerak: kelabu ${t(String.raw`u_1\cos t`)}, kemudian biru ${t(String.raw`u_2\sin t`)}, berakhir pada <i>Y</i> merah. Kaedah ini berfungsi untuk sebarang <i>g</i> yang selanjar; harganya ialah dua kamiran yang mungkin sukar.</p>
`,
    cam: cam('varpar', 23, { az: 5 }), lit: 'vpNow', look: {}, scene: 'varpar',
    fig: "y″ + y = sek t",
  },
  {
    kicker: '4.3', title: "Rentak", sub: "pemacuan berhampiran frekuensi tabii",
    body: `
      <p class="lede">Spring tanpa lembapan, ${t(String.raw`y'' + y = ${M.BF}\cos ${M.BW}t`)}, bermula dari rehat. Frekuensi tabiinya ialah 1; tolakan pada ${M.BW}.</p>
      <p>Pekali tak tentu memberikan ${t(String.raw`Y = \frac{F}{\omega_0^2 - \omega^2}\cos\omega t`)}, dan syarat awal menambah gerakan tabii:</p>
      <div class="eq">${tex(String.raw`y = \frac{${M.BF}}{1 - ${M.BW}^2}\left(\cos ${M.BW}t - \cos t\right) = ${f(M.BAMP)}\,\sin(0.1t)\,\sin(0.9t)`)}</div>
      <p>Bentuk kedua datang daripada ${t(String.raw`\cos A - \cos B = 2\sin\frac{B - A}{2}\sin\frac{A + B}{2}`)}. Ia ialah gelombang pantas, pada frekuensi purata 0.9, di dalam sampul perlahan ${t(String.raw`${f(M.BAMP)}\sin(0.1t)`)}.</p>
      <p>Ayunan membesar selagi tolakan dan gerakan seiring, kemudian susut kepada kosong apabila keduanya tidak lagi seiring, setiap ${t(String.raw`\pi/0.1`)} ≈ ${f(M.BEAT_HALF, 1)} unit masa. Dua tali gitar yang sedikit tidak sepadan nada menghasilkan corak yang sama dalam bunyi: nada yang menguat dan memudar.</p>
`,
    cam: cam('beats', 22), lit: 'beatNow', look: {}, scene: 'beats',
    fig: "Rentak: ω = 0.8, ω₀ = 1",
  },
  {
    kicker: '4.4', title: "Resonans", sub: "pemacuan tepat pada frekuensi tabii",
    body: `
      <p class="lede">Bagi ${t(String.raw`y'' + \omega_0^2y = F\cos\omega_0 t`)} tekaan ${t(String.raw`A\cos\omega_0t + B\sin\omega_0t`)} gagal: ia menyelesaikan persamaan tanpa paksaan. Darabkan dengan <i>t</i>.</p>
      <div class="eq">${tex(String.raw`Y = \frac{F}{2\omega_0}\,t\sin\omega_0t`)}</div>
      <p>Dari rehat, dengan <i>F</i> = ω₀ = 1, itulah keseluruhan penyelesaian: ${t(String.raw`y = \tfrac{t}{2}\sin t`)}. Sampul ±<i>t</i>/2 (biru) bertambah tanpa batas. Ia ialah had rentak apabila ω → ω₀: tempoh rentak ${t(String.raw`2\pi/|\omega_0 - \omega|`)} menjadi tak terhingga, dan ayunan tidak pernah berpeluang memudar.</p>
      <p>Setiap kitaran tolakan seiring dengan halaju, jadi ia sentiasa melakukan kerja positif, dan tenaga terus meningkat. Dalam struktur sebenar sesuatu akan menyerah: lembapan menghadkan amplitud (4.5), atau spring berhenti mematuhi hukum Hooke, atau ia patah.</p>
`,
    cam: cam('res', 24, { az: -8, dy: 0.5 }), lit: 'resEnvelope', look: {}, scene: 'res',
    fig: "y = (t/2) sin t",
  },
  {
    kicker: '4.5', title: "Gerakan paksa terlembap", sub: "fana, keadaan mantap dan lengkung sambutan",
    body: `
      <p class="lede">Tambah lembapan: ${t(String.raw`y'' + ${M.SC}y' + y = \cos\omega t`)}. Bahagian homogen kini susut, iaitu <b>fana</b>, dan yang tinggal ialah <b>keadaan mantap</b>, gelombang pada frekuensi pemacu:</p>
      <div class="eq">${tex(String.raw`Y = A(\omega)\cos(\omega t - \varphi), \quad A(\omega) = \frac{F}{\sqrt{(k - m\omega^2)^2 + (c\omega)^2}}`)}</div>
      <p>dengan lengah ${t(String.raw`\tan\varphi = \frac{c\omega}{k - m\omega^2}`)}. Helaian atas memplot <i>A</i> terhadap ω; helaian bawah menunjukkan paksaan (biru) dan sambutan (merah) bagi ω yang bergerak.</p>
      <ul>
        <li>Pemacuan perlahan: <i>A</i> → <i>F</i>/<i>k</i> = 1, seiring (φ → 0).</li>
        <li>Berhampiran ω₀: <i>A</i> memuncak pada ω ≈ ${f(M.W_PEAK, 3)} dengan <i>A</i> ≈ ${f(M.A_PEAK)}; pada ω = 1 tepat, <i>A</i> = 1/<i>c</i> = ${f(M.amp(1), 0)} dan φ = π/2.</li>
        <li>Pemacuan pantas: <i>A</i> → 0, dan jisim bergerak berlawanan dengan tolakan (φ → π).</li>
      </ul>
      <p>Lembapan yang kurang menjadikan puncak lebih tinggi dan lebih sempit. Persamaan yang sama menjalankan litar RLC, ${t(String.raw`Lq'' + Rq' + q/C = E(t)`)}, dengan induktans sebagai ganti jisim, rintangan sebagai ganti lembapan dan 1/<i>C</i> sebagai ganti kekakuan: radio ditala kepada satu stesen dengan meletakkan puncaknya pada frekuensi stesen itu.</p>
`,
    cam: both(24), lit: 'response', look: {}, scene: 'steady',
    fig: "A(ω) dan keadaan mantap",
  },
];

const ff = (x, n = 2) => f(x, n);
const tr = s => M.grow(M.clk(s, 'res'), M.RES_T);
export const PLATES = {
  mass: { text: "Jisim tanpa lembapan pada spring, m = 1 dan k = 1: frekuensi tabii 1 rad/s, tempoh 2π.", facts: s => [['y', ff(M.res(tr(s)))]] },
  push: { text: "Daya pemacu cos t, tepat pada frekuensi tabii.", facts: s => [['F(t)', ff(Math.cos(tr(s)))]] },
  resEnvelope: { text: "Garis ±t/2. Sambutan menyentuhnya sekali setiap ayunan.", facts: s => [['t/2', ff(tr(s) / 2)]] },
  resTrace: { text: "y = (t/2) sin t: setiap ayunan sedikit lebih besar daripada yang sebelumnya.", facts: s => [['t', ff(tr(s), 1)], ['y', ff(M.res(tr(s)))]] },
  particular: { text: "Y = t: cuba At + B, dan memadankan sebutan t dan pemalar memberikan A = 1, B = 0.", facts: () => [['A', `${M.UA}`], ['B', `${M.UB}`]] },
  undFamily: { text: "Penyelesaian untuk syarat awal lain. Eksponen itu memudar, jadi semuanya bertemu dengan garis itu.", facts: () => [["(c₁, c₂)", M.UND_FAMILY.map(p => `(${p.map(v => ff(v, 0)).join(', ')})`).join(' ')]] },
  undIVP: { text: "Penyelesaian dengan y(0) = 1, y′(0) = 0: c₁ = 1, c₂ = 0.", facts: () => [['y(5)', ff(M.UND_IVP(5), 4)]] },
  undLive: { text: "Satu lagi penyelesaian apabila c₁ dan c₂ bergerak mengelilingi bulatan.", facts: s => { const [a, b] = M.undC(M.clk(s, 'undet')); return [['c₁', ff(a)], ['c₂', ff(b)]]; } },
  vpBasis: { text: "Penyelesaian bagi y″ + y = 0. Wronskiannya ialah cos²t + sin²t = 1.", facts: () => [['W', '1']] },
  vpEdges: { text: "sek t tidak tertakrif pada ±π/2, jadi penyelesaian wujud di antara kedua-duanya.", facts: () => [['π/2', ff(Math.PI / 2, 4)]] },
  vpY: { text: "Penyelesaian khusus daripada pengubahan parameter.", facts: s => { const t = M.vpT(M.clk(s, 'varpar')); return [['t', ff(t)], ['Y', ff(M.Yv(t), 3)]]; } },
  vpNow: { text: "u₁ cos t = cos t ln(cos t) (kelabu) dan u₂ sin t = t sin t (biru), disusun untuk membentuk Y.",
    facts: s => { const t = M.vpT(M.clk(s, 'varpar')); return [["u₁ cos t", ff(M.u1(t) * Math.cos(t), 3)], ["u₂ sin t", ff(t * Math.sin(t), 3)]]; } },
  beatEnvelope: { text: `±${ff(M.BAMP)} sin(0.1t). Titik biru ialah tempat ia kembali kepada sifar, pada t = 10π.`, facts: () => [['amplitude', ff(M.BAMP)], ["senyap setiap", ff(M.BEAT_HALF, 1)]] },
  beatSol: { text: "Penyelesaian penuh: gelombang pada 0.9 di dalam sampul.", facts: () => [['fast', '0.9'], ['slow', '0.1']] },
  beatNow: { text: "Sambutan apabila masa berjalan.", facts: s => { const t = M.grow(M.clk(s, 'beats'), 63); return [['t', ff(t, 1)], ['y', ff(M.beats(t))]]; } },
  response: { text: "Amplitud keadaan mantap terhadap frekuensi pemacu, untuk c = 0.25.", facts: () => [['A(0)', '1'], ['A(1)', ff(M.amp(1))]] },
  peak: { text: `Sambutan terbesar, pada ω = √(1 − c²/2) ≈ ${ff(M.W_PEAK, 4)}.`, facts: () => [['ω', ff(M.W_PEAK, 4)], ['A', ff(M.A_PEAK, 3)]] },
  drive: { text: "Frekuensi pemacu semasa dan amplitudnya.", facts: s => { const w = M.steadyW(M.clk(s, 'steady')); return [['ω', ff(w)], ['A', ff(M.amp(w), 3)], ['φ', `${ff(M.phase(w), 3)} rad`]]; } },
  forcing: { text: "Tolakan, cos ωt.", facts: s => [['ω', ff(M.steadyW(M.clk(s, 'steady')))]] },
  steadyState: { text: "Apa yang tinggal selepas fana: frekuensi yang sama, diskalakan oleh A(ω) dan dilewatkan oleh φ.", facts: s => { const w = M.steadyW(M.clk(s, 'steady')); return [['A', ff(M.amp(w), 3)], ['φ', `${ff(M.phase(w), 3)} rad`]]; } },
};
