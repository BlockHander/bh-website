// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { CENTER } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 2) => (x < -1e-12 ? '−' : '') + Math.abs(x).toFixed(n);
const t = s => tex.inline(s);
const cam = (k, dist, { az = 0, el = 4, dx = 0, dy = 0 } = {}) => ({ target: [CENTER[k][0] + dx, CENTER[k][1] + dy, 0], az, el, dist });
const row = (name, pts) => `<tr><th>${name}</th>${pts.map(([, y]) => `<td>${y.toFixed(4)}</td>`).join('')}</tr>`;

export const PAGES = [
  {
    kicker: "Bab 1", title: "Persamaan orde pertama", sub: "laju yang bergantung pada posisimu",
    body: `
      <p class="lede">Persamaan diferensial memberi tahu bagaimana suatu besaran berubah, dinyatakan dengan besaran itu sendiri. Menyelesaikannya berarti mencari setiap fungsi yang berubah dengan cara itu.</p>
      <p>Gambarnya adalah bola yang jatuh melalui udara. Gravitasi mempercepatnya; hambatan udara, yang membesar bersama kecepatan, memperlambatnya:</p>
      <div class="eq">${tex(String.raw`\frac{dv}{dt} = ${M.G} - ${M.KF}\,v`)}</div>
      <p>Setiap ruas pendek memiliki kemiringan yang diberikan persamaan di titik itu. Bola yang dijatuhkan dari diam, atau dilempar ke bawah dengan ${M.COVER_V0[1]} m/s, makin cepat; bola yang dilempar dengan ${M.COVER_V0[2]} atau ${M.COVER_V0[3]} m/s makin lambat. Semuanya mendekati ${M.VT} m/s, dan kamu bisa melihatnya sebelum menyelesaikan apa pun.</p>
      <p>Bab ini menyelesaikan persamaan orde pertama yang bisa diselesaikan dengan tangan (terpisahkan, linear, dan eksak), menanyakan kapan solusi ada dan satu-satunya, lalu menghitung persamaan yang tidak bisa diselesaikan.</p>`,
    cam: cam('cover', 25, { az: 20, el: 10 }), lit: 'coverSols', look: {}, scene: 'cover',
    fig: "Kecepatan dari empat titik awal",
  },
  {
    kicker: '1.1', title: "Persamaan diferensial dan solusinya", sub: "orde, kelinearan, dan nilai awal",
    body: `
      <p class="lede">Hukum kedua Newton mengubah kalimat tentang gaya menjadi persamaan tentang laju. Bola bermassa ${M.MASS} kg, beratnya <i>mg</i> = ${f(M.MASS * M.G, 0)} N ke bawah, dan udara mendorong balik dengan γ<i>v</i>, dengan γ = ${M.GAMMA} kg/s:</p>
      <div class="eq">${tex(String.raw`\begin{aligned} m\frac{dv}{dt} &= mg - \gamma v \\ \frac{dv}{dt} &= ${M.G} - ${M.KF}\,v \end{aligned}`)}</div>
      <p>Persamaan dikelompokkan dengan beberapa pertanyaan.</p>
      <ul>
        <li><b>Biasa atau parsial?</b> Satu variabel bebas (di sini <i>t</i>) menghasilkan persamaan diferensial biasa (PDB). Beberapa variabel, seperti pada persamaan kalor ${t(String.raw`u_t = u_{xx}`)}, menghasilkan persamaan diferensial parsial (PDP).</li>
        <li><b>Orde:</b> turunan tertinggi yang muncul. Persamaan ini berorde pertama; ${t(String.raw`my'' + ky = 0`)} berorde kedua.</li>
        <li><b>Linear?</b> Linear jika fungsi yang dicari dan turunannya hanya muncul berpangkat satu, dikalikan fungsi dari <i>t</i> saja. ${t(String.raw`y' = y^2`)} dan ${t(String.raw`y'' + \sin y = 0`)} nonlinear.</li>
      </ul>
      <p><b>Solusi</b> adalah fungsi yang membuat persamaan benar pada suatu interval. Periksa ${t(String.raw`v = ${M.VT}(1 - e^{-${M.KF}t})`)}: turunannya ${t(String.raw`${f(M.VT * M.KF, 1)}e^{-${M.KF}t}`)}, dan ${t(String.raw`${M.G} - ${M.KF}v`)} sama. <b>Syarat awal</b>, di sini <i>v</i>(0) = 0, memilih satu solusi dari keluarganya. Setelah ${M.T_CHECK} s bola bergerak ${f(M.V_CHECK)} m/s.</p>`,
    cam: cam('fall', 27, { az: -4, dx: -1.2 }), lit: 'net', look: {}, scene: 'fall',
    fig: "m dv/dt = mg − γv",
  },
  {
    kicker: '1.2', title: "Persamaan terpisahkan", sub: "semua y di satu sisi, semua x di sisi lain",
    body: `
      <p class="lede">Jika ruas kanan adalah fungsi dari <i>x</i> dikali fungsi dari <i>y</i>, pindahkan semua <i>y</i> ke satu sisi lalu integralkan kedua sisi.</p>
      <p>Ambil ${t(String.raw`\frac{dy}{dx} = -\frac{x}{y}`)}:</p>
      <div class="eq">${tex(String.raw`y\,dy = -x\,dx \;\Rightarrow\; \frac{y^2}{2} = -\frac{x^2}{2} + C \;\Rightarrow\; x^2 + y^2 = r^2`)}</div>
      <p>Jawabannya <b>implisit</b>: persamaan antara <i>x</i> dan <i>y</i>, bukan rumus untuk <i>y</i>. Kurvanya berupa lingkaran, dan medannya menunjukkan alasannya: setiap ruas tegak lurus terhadap garis dari titik asal.</p>
      <p>Solusi haruslah fungsi, sehingga satu lingkaran memuat dua solusi. Melalui (0, ${M.R_SEP}) solusinya adalah setengah bagian atas, ${t(String.raw`y = \sqrt{4 - x^2}`)}, dan hanya berlaku pada −2 &lt; <i>x</i> &lt; 2. Di (±2, 0) kemiringan −<i>x</i>/<i>y</i> membesar tak terhingga dan solusinya berhenti.</p>
      <p>Membagi dengan faktor <i>y</i> bisa menghilangkan solusi: pada ${t(String.raw`y' = 2xy`)} konstanta <i>y</i> = 0 adalah solusi yang dilewatkan ${t(String.raw`\int dy/y`)}. Periksa nol dari faktor <i>y</i> secara terpisah.</p>`,
    cam: cam('sep', 22, { az: 6 }), lit: 'upper', look: {}, scene: 'sep',
    fig: "dy/dx = −x/y",
  },
  {
    kicker: '1.3', title: "Persamaan linear", sub: "faktor integrasi",
    body: `
      <p class="lede">Persamaan linear orde pertama bisa ditulis sebagai ${t(String.raw`y' + p(t)\,y = g(t)`)}. Kalikan dengan ${t(String.raw`\mu(t) = e^{\int p\,dt}`)} dan ruas kiri menjadi turunan dari satu hasil kali.</p>
      <p>Ambil ${t(String.raw`y' + \tfrac12 y = \tfrac12 e^{t/3}`)}. Di sini <i>p</i> = ½, jadi ${t(String.raw`\mu = e^{t/2}`)}:</p>
      <div class="eq">${tex(String.raw`\begin{aligned} e^{t/2}y' + \tfrac12 e^{t/2}y &= \tfrac12 e^{5t/6} \\ \left(e^{t/2}y\right)' &= \tfrac12 e^{5t/6} \\ e^{t/2}y &= \tfrac35 e^{5t/6} + C \\ y &= \tfrac35 e^{t/3} + Ce^{-t/2} \end{aligned}`)}</div>
      <p>Baris kedua adalah aturan hasil kali yang dijalankan terbalik; hanya itu triknya. Satu kali integrasi lalu memberi setiap solusi, dengan satu konstanta <i>C</i>.</p>
      <p>Syarat awal <i>y</i>(0) = ${M.LIN_Y0} memberi ${t(String.raw`\tfrac35 + C = 1`)}, sehingga <i>C</i> = ${f(M.LIN_C0, 1)}. Berapa pun <i>C</i>, ${t(String.raw`Ce^{-t/2}`)} meluruh, dan setiap solusi mendekati kurva biru ${t(String.raw`\tfrac35 e^{t/3}`)}.</p>`,
    cam: cam('linear', 22, { az: -6 }), lit: 'linLive', look: {}, scene: 'linear',
    fig: "y′ + y/2 = ½e^(t/3)",
  },
  {
    kicker: '1.4', title: "Persamaan eksak", sub: "solusi sebagai kurva tingkat",
    body: `
      <p class="lede">Tulis persamaannya sebagai ${t(String.raw`M(x, y) + N(x, y)\,y' = 0`)}. Jika ada fungsi ψ dengan ${t(String.raw`\psi_x = M`)} dan ${t(String.raw`\psi_y = N`)}, persamaan itu berbunyi ${t(String.raw`\tfrac{d}{dx}\psi(x, y(x)) = 0`)}, sehingga solusinya adalah kurva tingkat ψ = <i>C</i>.</p>
      <p>ψ seperti itu ada tepat ketika ${t(String.raw`M_y = N_x`)} (pada persegi panjang tempat keduanya kontinu). Untuk</p>
      <div class="eq">${tex(String.raw`(2xy + 3) + (x^2 - 1)\,y' = 0`)}</div>
      <p>${t(String.raw`M_y = 2x`)} dan ${t(String.raw`N_x = 2x`)}: eksak. Integralkan <i>M</i> terhadap <i>x</i>: ${t(String.raw`\psi = x^2y + 3x + h(y)`)}. Maka ${t(String.raw`\psi_y = x^2 + h'(y)`)} harus sama dengan ${t(String.raw`x^2 - 1`)}, sehingga <i>h</i> = −<i>y</i>:</p>
      <div class="eq">${tex(String.raw`x^2y + 3x - y = C \quad\Rightarrow\quad y = \frac{C - 3x}{x^2 - 1}`)}</div>
      <p>Melalui (2, 1): ψ = 4 + 6 − 1 = ${M.EX_C0}. Solusi itu hanya berlaku pada <i>x</i> &gt; 1, karena rumusnya rusak di <i>x</i> = ±1, tempat <i>N</i> = 0.</p>
      <p>Bila ${t(String.raw`M_y \ne N_x`)}, faktor integrasi yang hanya bergantung pada <i>x</i> atau <i>y</i> kadang bisa membuat persamaan menjadi eksak.</p>`,
    cam: cam('exact', 22, { az: 6 }), lit: 'exFamily', look: {}, scene: 'exact',
    fig: "ψ = x²y + 3x − y",
  },
  {
    kicker: '1.5', title: "Keberadaan dan ketunggalan", sub: "kapan hanya ada satu solusi",
    body: `
      <p class="lede">Masalah nilai awal ${t(String.raw`y' = f(t, y),\ y(t_0) = y_0`)} memiliki tepat satu solusi di sekitar ${t('t_0')} jika <i>f</i> dan ${t(String.raw`\partial f/\partial y`)} kontinu pada persegi panjang di sekitar ${t(String.raw`(t_0, y_0)`)}.</p>
      <p>Teorema itu hanya menjamin solusi pada suatu interval: ${t(String.raw`y' = y^2,\ y(0) = 1`)} memiliki solusi ${t(String.raw`1/(1 - t)`)}, yang membesar tak terhingga di <i>t</i> = 1, padahal ${t('y^2')} semulus-mulusnya. Untuk persamaan linear kabarnya lebih baik: jika <i>p</i> dan <i>g</i> kontinu pada suatu interval, solusinya ada di seluruh interval itu.</p>
      <p>Bila syaratnya tidak terpenuhi, ketunggalan bisa gagal. Untuk</p>
      <div class="eq">${tex(String.raw`y' = 3y^{2/3}, \qquad y(0) = 0`)}</div>
      <p>${t(String.raw`\partial f/\partial y = 2y^{-1/3}`)} tidak terdefinisi di <i>y</i> = 0. Baik <i>y</i> = 0 maupun <i>y</i> = <i>t</i>³ menyelesaikannya: ${t(String.raw`(t^3)' = 3t^2 = 3(t^3)^{2/3}`)}. Begitu pula setiap kurva yang diam di 0 sampai suatu <i>t</i> = <i>a</i> lalu mengikuti ${t(String.raw`(t - a)^3`)}: tak terhingga banyaknya solusi melalui satu titik.</p>
      <p>Ketunggalan punya gambaran: di tempat ia berlaku, dua kurva solusi tidak akan pernah berpotongan atau bersinggungan.</p>`,
    cam: cam('unique', 22, { az: -6 }), lit: 'uniLive', look: {}, scene: 'unique',
    fig: "Tak terhingga banyaknya solusi melalui (0, 0)",
  },
  {
    kicker: '1.6', title: "Metode numerik", sub: "Euler, Euler yang diperbaiki, dan Runge–Kutta",
    body: `
      <p class="lede">Sebagian besar persamaan tidak punya rumus untuk solusinya. Metode numerik menyusuri solusinya langkah demi langkah, dengan ukuran langkah <i>h</i>.</p>
      <p><b>Euler</b> mengikuti kemiringan di awal setiap langkah: ${t(String.raw`y_{n+1} = y_n + h\,f(t_n, y_n)`)}. <b>Euler yang diperbaiki</b> (Heun) juga mengambil kemiringan di titik tempat Euler mendarat, lalu merata-ratakan keduanya. <b>RK4</b> merata-ratakan empat kemiringan, dengan bobot 1, 2, 2, 1.</p>
      <p>Pada ${t(String.raw`y' = y,\ y(0) = 1`)}, setiap langkah mengalikan <i>y</i> dengan faktor tetap, yang cocok dengan suku-suku pertama ${t(String.raw`e^h = 1 + h + \tfrac{h^2}{2} + \tfrac{h^3}{6} + \tfrac{h^4}{24} + \cdots`)}. Empat langkah dengan <i>h</i> = ${M.NUM_H} mencapai <i>t</i> = 1:</p>
      <table class="data">
        <tr><th><i>t</i></th>${M.EULER.map(([x]) => `<td>${x}</td>`).join('')}</tr>
        ${row("Euler", M.EULER)}${row("Diperbaiki", M.HEUN)}${row('RK4', M.RK)}
      </table>
      <p>Nilai sebenarnya adalah <i>e</i> ≈ ${f(M.EXACT_1, 5)}. Galatnya ${f(M.ERR.euler, 4)}, ${f(M.ERR.heun, 4)}, dan ${f(M.ERR.rk4, 6)}. Mengecilkan <i>h</i> menjadi setengahnya kira-kira menurunkan galat Euler setengahnya (orde 1), menjadi seperempat pada Heun (orde 2), dan memangkas galat RK4 sekitar 16 kali (orde 4).</p>`,
    cam: cam('numeric', 22, { az: 6 }), lit: 'euler', look: {}, scene: 'numeric',
    fig: "Tiga metode, h = 0.25",
  },
];

const ff = (x, n = 2) => f(x, n);
const fallAt = s => { const t = M.fallT(M.clk(s, 'fall')); return { t, v: M.fall(t) }; };
export const PLATES = {
  coverField: { text: `Di setiap titik (t, v) ada ruas dengan kemiringan ${M.G} − ${M.KF}v. Di bawah ${M.VT} m/s ruas-ruas itu naik, di atasnya turun, dan tepat pada garisnya mendatar.`,
    facts: () => [['equation', `dv/dt = ${M.G} − ${M.KF}v`], ["mendatar di", `v = ${M.VT}`]] },
  coverSols: { text: "Empat kecepatan awal, masing-masing solusi mengikuti ruas-ruas itu. Solusi-solusi itu tidak pernah berpotongan, dan semuanya mendekati kecepatan yang sama.",
    facts: s => { const t = M.fallT(M.clk(s, 'cover')); return [['t', `${ff(t, 1)} s`], ...M.COVER_V0.map(v0 => [`dari ${v0} m/s`, `${ff(M.fall(t, v0), 1)} m/s`])]; } },
  coverTerminal: { text: `Solusi konstan v = ${M.VT}: di sana dv/dt = 0, sehingga bola yang jatuh tepat dengan kecepatan ini mempertahankannya.`,
    facts: () => [["kecepatan terminal", `${M.VT} m/s`], ["= mg/γ", `${f(M.MASS * M.G, 0)}/${M.GAMMA}`]] },
  ball: { text: `Bola ${M.MASS} kg. Udara mendorong balik sebanding dengan kecepatannya, γv dengan γ = ${M.GAMMA} kg/s.`,
    facts: s => [['speed', `${ff(fallAt(s).v, 1)} m/s`]] },
  weight: { text: "Gravitasi menarik dengan mg, sama pada setiap kecepatan.", facts: () => [['mg', `${f(M.MASS * M.G, 0)} N`]] },
  drag: { text: "Hambatan udara, γv, mengarah ke atas dan membesar saat bola makin cepat.", facts: s => [['γv', `${ff(M.GAMMA * fallAt(s).v, 1)} N`]] },
  net: { text: "Sisanya, mg − γv, mempercepat bola. Selisih itu mengecil menuju nol saat hambatan menyusul berat.",
    facts: s => { const { v } = fallAt(s); return [["gaya total", `${ff(M.MASS * M.G - M.GAMMA * v, 1)} N`], ['dv/dt', `${ff(M.fallRate(v))} m/s²`]]; } },
  speed: { text: `Solusi dari keadaan diam: v = ${M.VT}(1 − e^(−${M.KF}t)).`, facts: s => { const { t, v } = fallAt(s); return [['t', `${ff(t, 1)} s`], ['v', `${ff(v, 1)} m/s`]]; } },
  tangent: { text: "Kemiringan kurva kecepatan adalah percepatan, dan persamaan memberikannya dari kecepatan saja.",
    facts: s => [['dv/dt', `${ff(M.fallRate(fallAt(s).v))} m/s²`]] },
  limit: { text: `Berat dan hambatan seimbang saat γv = mg, pada v = ${M.VT} m/s.`, facts: () => [['v', `${M.VT} m/s`]] },
  sepField: { text: "Setiap ruas −x/y tegak lurus terhadap garis dari titik asal ke titiknya: medan ini sudah menggambar lingkaran.",
    facts: () => [['equation', "dy/dx = −x/y"], ["tidak terdefinisi di", "y = 0"]] },
  circles: { text: "Solusi implisit x² + y² = r², untuk r = 1, 2, 3. Setiap lingkaran memuat dua solusi, yaitu setengah atas dan setengah bawahnya.",
    facts: () => [['r', M.RADII.join(', ')]] },
  upper: { text: "Solusi melalui (0, 2): setengah atas lingkaran berjari-jari 2, terdefinisi untuk −2 < x < 2.",
    facts: s => { const x = M.sepX(M.clk(s, 'sep')); return [['x', ff(x)], ['y', ff(M.sepUpper(x))]]; } },
  sepTangent: { text: "Kemiringan persamaan, −x/y, di titik yang bergerak. Nilainya sama dengan garis singgung lingkaran.",
    facts: s => { const x = M.sepX(M.clk(s, 'sep')), y = M.sepUpper(x); return [['−x/y', ff(M.SEP(x, y))]]; } },
  sepEnds: { text: "Di (±2, 0) garis singgungnya vertikal dan −x/y tidak terdefinisi. Solusi tidak bisa dilanjutkan melewati titik-titik itu sebagai fungsi.",
    facts: () => [['ends', '(−2, 0), (2, 0)']] },
  linField: { text: "Medan dari y′ = ½e^(t/3) − y/2.", facts: () => [['p(t)', '½'], ['g(t)', '½e^(t/3)']] },
  linFamily: { text: "Solusi umum untuk C = ±1, ±2, ±3. Suku Ce^(−t/2) menjadi setengahnya setiap 2 ln 2 ≈ 1.39 satuan t.",
    facts: () => [['C', '±1, ±2, ±3']] },
  linPart: { text: "C = 0: solusi khusus (3/5)e^(t/3), perilaku jangka panjang setiap solusi.", facts: () => [["pada t = 6", ff(M.linPart(6), 3)]] },
  linLive: { text: "Satu anggota keluarga ini. Di titik awalnya, y(0) = 3/5 + C.",
    facts: s => { const C = M.linC(M.clk(s, 'linear')); return [['C', ff(C)], ['y(0)', ff(0.6 + C)]]; } },
  exField: { text: "Medan dari −(2xy + 3)/(x² − 1), vertikal sepanjang x = ±1 tempat N = 0.", facts: () => [['M', "2xy + 3"], ['N', "x² − 1"]] },
  exFamily: { text: "Kurva tingkat ψ = x²y + 3x − y untuk C = −6, −3, 0, 3, 6. Untuk C = ±3 salah satu putusnya saling meniadakan: pada C = 3, y = −3/(x + 1).",
    facts: () => [['M_y', '2x'], ['N_x', '2x']] },
  exAsym: { text: "Di tempat x² − 1 = 0 persamaan tidak bisa diselesaikan untuk y′. Solusi berada di antara garis-garis ini.", facts: () => [['x', '−1, 1']] },
  exPoint: { text: `Solusi melalui (2, 1) adalah kurva tingkat ψ = ${M.EX_C0}, pada x > 1.`, facts: () => [["ψ(2, 1)", `${M.EX_C0}`], ['y', "(9 − 3x)/(x² − 1)"]] },
  exLive: { text: "Satu kurva tingkat, dengan C melewati nilai-nilainya.", facts: s => [['C', ff(M.exC(M.clk(s, 'exact')))]] },
  uniField: { text: "Medan dari y′ = 3y^(2/3). Mendatar sepanjang y = 0, makin curam di atasnya.", facts: () => [['∂f/∂y', '2y^(−1/3)'], ["pada y = 0", 'undefined']] },
  uniZero: { text: "Solusi konstan y = 0. Solusi ini memenuhi persamaan dan syarat awal.", facts: () => [['y′', '0'], ['3y^(2/3)', '0']] },
  uniFamily: { text: "Solusi yang diam di 0 sampai t = a, lalu mengikuti (t − a)³, untuk a = 0, 0.75, 1.5. Solusi-solusi itu menyambung mulus dengan y = 0: kemiringan 0 di t = a.",
    facts: () => [['a', M.UNI_A.join(', ')]] },
  uniLive: { text: "Satu lagi, untuk a yang bergerak. Semuanya melalui (0, 0), sehingga masalah nilai awalnya punya tak terhingga banyaknya solusi.",
    facts: s => [['a', ff(M.uniA(M.clk(s, 'unique')))]] },
  numExact: { text: "Solusi sebenarnya dari y′ = y, y(0) = 1.", facts: () => [["y(1) = e", ff(M.EXACT_1, 6)]] },
  euler: { text: "Euler: satu kemiringan per langkah, dari awalnya. Pada y′ = y setiap langkah mengalikan y dengan 1 + h = 1.25. Ia tertinggal karena e^t melengkung ke atas.",
    facts: () => [['y(1)', ff(M.EULER[4][1], 5)], ['error', ff(M.ERR.euler, 5)]] },
  heun: { text: "Euler yang diperbaiki: rata-rata kemiringan di awal dan di titik pendaratan Euler. Setiap langkah mengalikan dengan 1 + h + h²/2.",
    facts: () => [['y(1)', ff(M.HEUN[4][1], 5)], ['error', ff(M.ERR.heun, 5)]] },
  rk4: { text: "RK4: empat kemiringan per langkah, dengan bobot 1, 2, 2, 1. Setiap langkah mengalikan dengan 1 + h + h²/2 + h³/6 + h⁴/24, hampir e^h.",
    facts: () => [['y(1)', ff(M.RK[4][1], 6)], ['error', ff(M.ERR.rk4, 7)]] },
};
