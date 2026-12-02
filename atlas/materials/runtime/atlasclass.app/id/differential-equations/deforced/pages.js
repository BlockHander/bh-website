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
    kicker: "Bab 4", title: "Osilasi paksa", sub: "mendorong pegas, dan resonansi",
    body: `
      <p class="lede">Dorong ayunan tepat saat ia berayun, dan ia melambung makin tinggi setiap kali. Persamaan paksa menambahkan suku pendorong pada ruas kanan:</p>
      <div class="eq">${tex(String.raw`my'' + cy' + ky = F(t)`)}</div>
      <p>Massa merah memiliki <i>m</i> = 1 dan <i>k</i> = 1, sehingga ia berayun alami pada ω₀ = 1 rad/s, dan didorong oleh cos <i>t</i>, tepat pada frekuensi itu, tanpa redaman sama sekali. Ayunannya membesar dengan jumlah tetap setiap siklus, tanpa batas.</p>
      <p>Bab ini mencari solusi khusus dengan dua cara (4.1, 4.2), lalu mempelajari apa yang dilakukan dorongan pada pegas: layangan (4.3), resonansi (4.4), dan respons tunak sistem teredam (4.5).</p>`,
    cam: cam('res', 31, { az: 12, el: 6, dx: -1.4, dy: 0.8 }), lit: 'resTrace', look: {}, scene: 'res',
    fig: "y″ + y = cos t",
  },
  {
    kicker: '4.1', title: "Koefisien tak tentu", sub: "menebak bentuk jawabannya",
    body: `
      <p class="lede">Setiap solusi persamaan linear paksa adalah satu solusi khusus <i>Y</i> ditambah solusi umum persamaan tanpa gaya:</p>
      <div class="eq">${tex(String.raw`y = c_1y_1 + c_2y_2 + Y`)}</div>
      <p>Bila gaya berupa polinomial, eksponensial, sinus atau kosinus, atau hasil kali semuanya, <i>Y</i> memiliki bentuk yang sama dengan koefisien yang belum diketahui:</p>
      <table class="data">
        <tr><th>gaya</th><th>coba</th></tr>
        <tr><td>${t('e^{at}')}</td><td>${t('Ae^{at}')}</td></tr>
        <tr><td>polinomial berderajat <i>n</i></td><td>${t(String.raw`A_nt^n + \cdots + A_0`)}</td></tr>
        <tr><td>${t(String.raw`\cos\beta t`)} atau ${t(String.raw`\sin\beta t`)}</td><td>${t(String.raw`A\cos\beta t + B\sin\beta t`)}</td></tr>
      </table>
      <p>Jika suatu suku dari tebakan sudah menyelesaikan persamaan tanpa gaya, kalikan tebakan dengan <i>t</i> (atau ${t('t^2')}).</p>
      <p>Untuk ${t(String.raw`y'' + 3y' + 2y = 2t + 3`)}, coba <i>Y</i> = <i>At</i> + <i>B</i>: ${t(String.raw`3A + 2At + 2B = 2t + 3`)}, sehingga <i>A</i> = ${M.UA}, <i>B</i> = ${M.UB}, dan <i>Y</i> = <i>t</i>. Dengan akar −1 dan −2,</p>
      <div class="eq">${tex(String.raw`y = t + c_1e^{-t} + c_2e^{-2t}`)}</div>
      <p>Eksponensialnya meluruh, sehingga setiap solusi akhirnya berada di sepanjang garis biru <i>Y</i> = <i>t</i>. Dari <i>y</i>(0) = 1, <i>y</i>′(0) = 0: ${t(String.raw`y = t + e^{-t}`)}.</p>`,
    cam: cam('undet', 23, { az: -5 }), lit: 'undLive', look: {}, scene: 'undet',
    fig: "y″ + 3y′ + 2y = 2t + 3",
  },
  {
    kicker: '4.2', title: "Variasi parameter", sub: "solusi khusus untuk gaya apa pun",
    body: `
      <p class="lede">Bila gayanya bukan salah satu bentuk itu, seperti sec <i>t</i>, biarkan konstantanya bervariasi: cari ${t(String.raw`Y = u_1(t)y_1 + u_2(t)y_2`)}.</p>
      <p>Mensyaratkan ${t(String.raw`u_1'y_1 + u_2'y_2 = 0`)} menjaga <i>Y</i>′ tetap sederhana, dan persamaan ${t(String.raw`y'' + p y' + q y = g`)} lalu memberi</p>
      <div class="eq">${tex(String.raw`u_1' = -\frac{y_2\,g}{W}, \qquad u_2' = \frac{y_1\,g}{W}`)}</div>
      <p>Untuk ${t(String.raw`y'' + y = \sec t`)} ambil ${t(String.raw`y_1 = \cos t,\ y_2 = \sin t`)}, dengan <i>W</i> = 1:</p>
      <div class="eq">${tex(String.raw`\begin{aligned} u_1' &= -\sin t\sec t = -\tan t &&\Rightarrow\; u_1 = \ln(\cos t) \\ u_2' &= \cos t\sec t = 1 &&\Rightarrow\; u_2 = t \end{aligned}`)}</div>
      <div class="eq">${tex(String.raw`Y = \cos t\,\ln(\cos t) + t\sin t, \qquad -\tfrac{\pi}{2} < t < \tfrac{\pi}{2}`)}</div>
      <p>Gambar menumpuk kedua bagian itu pada <i>t</i> yang bergerak: abu-abu ${t(String.raw`u_1\cos t`)}, lalu biru ${t(String.raw`u_2\sin t`)}, berakhir pada <i>Y</i> merah. Metode ini berlaku untuk setiap <i>g</i> yang kontinu; harganya adalah dua integral yang mungkin sulit.</p>`,
    cam: cam('varpar', 23, { az: 5 }), lit: 'vpNow', look: {}, scene: 'varpar',
    fig: "y″ + y = sec t",
  },
  {
    kicker: '4.3', title: "Layangan", sub: "dorongan mendekati frekuensi alami",
    body: `
      <p class="lede">Pegas tanpa redaman, ${t(String.raw`y'' + y = ${M.BF}\cos ${M.BW}t`)}, mulai dari keadaan diam. Frekuensi alaminya 1; dorongannya pada ${M.BW}.</p>
      <p>Koefisien tak tentu memberi ${t(String.raw`Y = \frac{F}{\omega_0^2 - \omega^2}\cos\omega t`)}, dan syarat awal menambahkan gerak alami:</p>
      <div class="eq">${tex(String.raw`y = \frac{${M.BF}}{1 - ${M.BW}^2}\left(\cos ${M.BW}t - \cos t\right) = ${f(M.BAMP)}\,\sin(0.1t)\,\sin(0.9t)`)}</div>
      <p>Bentuk kedua berasal dari ${t(String.raw`\cos A - \cos B = 2\sin\frac{B - A}{2}\sin\frac{A + B}{2}`)}. Ia adalah gelombang cepat, pada frekuensi rata-rata 0.9, di dalam selubung lambat ${t(String.raw`${f(M.BAMP)}\sin(0.1t)`)}.</p>
      <p>Ayunan membesar selama dorongan dan gerak searah, lalu padam menjadi nol saat keduanya bergeser keluar dari fase, setiap ${t(String.raw`\pi/0.1`)} ≈ ${f(M.BEAT_HALF, 1)} satuan waktu. Dua senar gitar yang sedikit tidak selaras menghasilkan pola yang sama pada bunyi: nada yang menguat lalu memudar.</p>`,
    cam: cam('beats', 22), lit: 'beatNow', look: {}, scene: 'beats',
    fig: "Layangan: ω = 0.8, ω₀ = 1",
  },
  {
    kicker: '4.4', title: "Resonansi", sub: "dorongan tepat pada frekuensi alami",
    body: `
      <p class="lede">Untuk ${t(String.raw`y'' + \omega_0^2y = F\cos\omega_0 t`)} tebakan ${t(String.raw`A\cos\omega_0t + B\sin\omega_0t`)} gagal: ia menyelesaikan persamaan tanpa gaya. Kalikan dengan <i>t</i>.</p>
      <div class="eq">${tex(String.raw`Y = \frac{F}{2\omega_0}\,t\sin\omega_0t`)}</div>
      <p>Dari keadaan diam, dengan <i>F</i> = ω₀ = 1, itulah seluruh solusinya: ${t(String.raw`y = \tfrac{t}{2}\sin t`)}. Selubung ±<i>t</i>/2 (biru) membesar tanpa batas. Ini adalah limit layangan saat ω → ω₀: periode layangan ${t(String.raw`2\pi/|\omega_0 - \omega|`)} menjadi tak hingga, dan ayunan tidak pernah sempat memudar.</p>
      <p>Setiap siklus dorongan searah dengan kecepatan, sehingga ia selalu melakukan usaha positif, dan energi terus naik. Pada struktur nyata sesuatu menyerah: redaman membatasi amplitudo (4.5), atau pegas berhenti mengikuti hukum Hooke, atau patah.</p>`,
    cam: cam('res', 24, { az: -8, dy: 0.5 }), lit: 'resEnvelope', look: {}, scene: 'res',
    fig: "y = (t/2) sin t",
  },
  {
    kicker: '4.5', title: "Gerak paksa teredam", sub: "transien, keadaan tunak, dan kurva respons",
    body: `
      <p class="lede">Tambahkan redaman: ${t(String.raw`y'' + ${M.SC}y' + y = \cos\omega t`)}. Bagian homogen kini meluruh, yaitu <b>transien</b>, dan yang tersisa adalah <b>keadaan tunak</b>, gelombang pada frekuensi pendorong:</p>
      <div class="eq">${tex(String.raw`Y = A(\omega)\cos(\omega t - \varphi), \quad A(\omega) = \frac{F}{\sqrt{(k - m\omega^2)^2 + (c\omega)^2}}`)}</div>
      <p>dengan keterlambatan ${t(String.raw`\tan\varphi = \frac{c\omega}{k - m\omega^2}`)}. Lembar atas memplot <i>A</i> terhadap ω; lembar bawah menunjukkan gaya (biru) dan respons (merah) untuk ω yang bergerak.</p>
      <ul>
        <li>Dorongan lambat: <i>A</i> → <i>F</i>/<i>k</i> = 1, sefase (φ → 0).</li>
        <li>Dekat ω₀: <i>A</i> mencapai puncak pada ω ≈ ${f(M.W_PEAK, 3)} dengan <i>A</i> ≈ ${f(M.A_PEAK)}; tepat pada ω = 1, <i>A</i> = 1/<i>c</i> = ${f(M.amp(1), 0)} dan φ = π/2.</li>
        <li>Dorongan cepat: <i>A</i> → 0, dan massa bergerak berlawanan dengan dorongan (φ → π).</li>
      </ul>
      <p>Redaman yang lebih kecil membuat puncak lebih tinggi dan lebih sempit. Persamaan yang sama menggerakkan rangkaian RLC, ${t(String.raw`Lq'' + Rq' + q/C = E(t)`)}, dengan induktansi sebagai massa, hambatan sebagai redaman, dan 1/<i>C</i> sebagai kekakuan: radio menala satu stasiun dengan menempatkan puncaknya pada frekuensi stasiun itu.</p>`,
    cam: both(24), lit: 'response', look: {}, scene: 'steady',
    fig: "A(ω) dan keadaan tunak",
  },
];

const ff = (x, n = 2) => f(x, n);
const tr = s => M.grow(M.clk(s, 'res'), M.RES_T);
export const PLATES = {
  mass: { text: "Massa tanpa redaman pada pegas, m = 1 dan k = 1: frekuensi alami 1 rad/s, periode 2π.", facts: s => [['y', ff(M.res(tr(s)))]] },
  push: { text: "Gaya pendorong cos t, tepat pada frekuensi alami.", facts: s => [['F(t)', ff(Math.cos(tr(s)))]] },
  resEnvelope: { text: "Garis ±t/2. Responsnya menyentuhnya sekali setiap ayunan.", facts: s => [['t/2', ff(tr(s) / 2)]] },
  resTrace: { text: "y = (t/2) sin t: setiap ayunan sedikit lebih besar dari sebelumnya.", facts: s => [['t', ff(tr(s), 1)], ['y', ff(M.res(tr(s)))]] },
  particular: { text: "Y = t: coba At + B, dan menyamakan suku t serta konstanta memberi A = 1, B = 0.", facts: () => [['A', `${M.UA}`], ['B', `${M.UB}`]] },
  undFamily: { text: "Solusi untuk syarat awal lain. Eksponensialnya memudar, sehingga semuanya bertemu dengan garis itu.", facts: () => [["(c₁, c₂)", M.UND_FAMILY.map(p => `(${p.map(v => ff(v, 0)).join(', ')})`).join(' ')]] },
  undIVP: { text: "Solusi dengan y(0) = 1, y′(0) = 0: c₁ = 1, c₂ = 0.", facts: () => [['y(5)', ff(M.UND_IVP(5), 4)]] },
  undLive: { text: "Satu solusi lagi saat c₁ dan c₂ mengelilingi lingkaran.", facts: s => { const [a, b] = M.undC(M.clk(s, 'undet')); return [['c₁', ff(a)], ['c₂', ff(b)]]; } },
  vpBasis: { text: "Solusi dari y″ + y = 0. Wronskian-nya adalah cos²t + sin²t = 1.", facts: () => [['W', '1']] },
  vpEdges: { text: "sec t tidak terdefinisi di ±π/2, sehingga solusinya berada di antara keduanya.", facts: () => [['π/2', ff(Math.PI / 2, 4)]] },
  vpY: { text: "Solusi khusus dari variasi parameter.", facts: s => { const t = M.vpT(M.clk(s, 'varpar')); return [['t', ff(t)], ['Y', ff(M.Yv(t), 3)]]; } },
  vpNow: { text: "u₁ cos t = cos t ln(cos t) (abu-abu) dan u₂ sin t = t sin t (biru), ditumpuk membentuk Y.",
    facts: s => { const t = M.vpT(M.clk(s, 'varpar')); return [["u₁ cos t", ff(M.u1(t) * Math.cos(t), 3)], ["u₂ sin t", ff(t * Math.sin(t), 3)]]; } },
  beatEnvelope: { text: `±${ff(M.BAMP)} sin(0.1t). Titik biru adalah tempat ia kembali ke nol, pada t = 10π.`, facts: () => [['amplitude', ff(M.BAMP)], ["hening setiap", ff(M.BEAT_HALF, 1)]] },
  beatSol: { text: "Solusi lengkap: gelombang pada 0.9 di dalam selubung.", facts: () => [['fast', '0.9'], ['slow', '0.1']] },
  beatNow: { text: "Respons seiring waktu berjalan.", facts: s => { const t = M.grow(M.clk(s, 'beats'), 63); return [['t', ff(t, 1)], ['y', ff(M.beats(t))]]; } },
  response: { text: "Amplitudo keadaan tunak terhadap frekuensi pendorong, untuk c = 0.25.", facts: () => [['A(0)', '1'], ['A(1)', ff(M.amp(1))]] },
  peak: { text: `Respons terbesar, pada ω = √(1 − c²/2) ≈ ${ff(M.W_PEAK, 4)}.`, facts: () => [['ω', ff(M.W_PEAK, 4)], ['A', ff(M.A_PEAK, 3)]] },
  drive: { text: "Frekuensi pendorong saat ini dan amplitudonya.", facts: s => { const w = M.steadyW(M.clk(s, 'steady')); return [['ω', ff(w)], ['A', ff(M.amp(w), 3)], ['φ', `${ff(M.phase(w), 3)} rad`]]; } },
  forcing: { text: "Dorongan, cos ωt.", facts: s => [['ω', ff(M.steadyW(M.clk(s, 'steady')))]] },
  steadyState: { text: "Yang tersisa setelah transien: frekuensi yang sama, diskalakan oleh A(ω) dan tertunda sebesar φ.", facts: s => { const w = M.steadyW(M.clk(s, 'steady')); return [['A', ff(M.amp(w), 3)], ['φ', `${ff(M.phase(w), 3)} rad`]]; } },
};
