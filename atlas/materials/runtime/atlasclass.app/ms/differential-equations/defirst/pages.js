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
    kicker: "Bab 1", title: "Persamaan peringkat pertama", sub: "kadar yang bergantung pada kedudukan anda",
    body: `
      <p class="lede">Persamaan pembezaan memberitahu anda bagaimana suatu kuantiti berubah, dalam sebutan kuantiti itu sendiri. Menyelesaikannya bermaksud mencari setiap fungsi yang berubah dengan cara itu.</p>
      <p>Rajah ini ialah bola yang jatuh melalui udara. Graviti mempercepatkannya; rintangan udara, yang bertambah dengan laju, memperlahankannya:</p>
      <div class="eq">${tex(String.raw`\frac{dv}{dt} = ${M.G} - ${M.KF}\,v`)}</div>
      <p>Setiap tembereng pendek mempunyai cerun yang diberikan oleh persamaan pada titik itu. Bola yang dilepaskan dari rehat, atau dilontar ke bawah pada ${M.COVER_V0[1]} m/s, bertambah laju; yang dilontar pada ${M.COVER_V0[2]} atau ${M.COVER_V0[3]} m/s menjadi perlahan. Kesemuanya menghampiri ${M.VT} m/s, dan anda boleh melihatnya sebelum menyelesaikan apa-apa.</p>
      <p>Bab ini menyelesaikan persamaan peringkat pertama yang boleh diselesaikan dengan tangan (terpisahkan, linear dan tepat), bertanya bila penyelesaian wujud dan unik, dan mengira persamaan yang tidak dapat diselesaikan.</p>
`,
    cam: cam('cover', 25, { az: 20, el: 10 }), lit: 'coverSols', look: {}, scene: 'cover',
    fig: "Laju daripada empat permulaan",
  },
  {
    kicker: '1.1', title: "Persamaan pembezaan dan penyelesaiannya", sub: "peringkat, kelinearan dan nilai awal",
    body: `
      <p class="lede">Hukum kedua Newton menukar satu ayat tentang daya kepada persamaan tentang kadar. Bola itu berjisim ${M.MASS} kg, beratnya ialah <i>mg</i> = ${f(M.MASS * M.G, 0)} N ke bawah, dan udara menolak balik dengan γ<i>v</i>, dengan γ = ${M.GAMMA} kg/s:</p>
      <div class="eq">${tex(String.raw`\begin{aligned} m\frac{dv}{dt} &= mg - \gamma v \\ \frac{dv}{dt} &= ${M.G} - ${M.KF}\,v \end{aligned}`)}</div>
      <p>Persamaan dikelaskan melalui beberapa soalan.</p>
      <ul>
        <li><b>Biasa atau separa?</b> Satu pemboleh ubah tak bersandar (di sini <i>t</i>) menghasilkan persamaan pembezaan biasa (PPB). Beberapa pemboleh ubah, seperti dalam persamaan haba ${t(String.raw`u_t = u_{xx}`)}, menghasilkan persamaan separa (PPS).</li>
        <li><b>Peringkat:</b> terbitan tertinggi yang muncul. Persamaan ini peringkat pertama; ${t(String.raw`my'' + ky = 0`)} peringkat kedua.</li>
        <li><b>Linear?</b> Linear apabila yang tidak diketahui dan terbitannya hanya muncul pada kuasa pertama, didarab dengan fungsi <i>t</i> sahaja. ${t(String.raw`y' = y^2`)} dan ${t(String.raw`y'' + \sin y = 0`)} tak linear.</li>
      </ul>
      <p><b>Penyelesaian</b> ialah fungsi yang menjadikan persamaan benar pada suatu selang. Semak ${t(String.raw`v = ${M.VT}(1 - e^{-${M.KF}t})`)}: terbitannya ialah ${t(String.raw`${f(M.VT * M.KF, 1)}e^{-${M.KF}t}`)}, dan ${t(String.raw`${M.G} - ${M.KF}v`)} sama. <b>Syarat awal</b>, di sini <i>v</i>(0) = 0, memilih satu penyelesaian daripada keluarga itu. Selepas ${M.T_CHECK} s bola berada pada ${f(M.V_CHECK)} m/s.</p>
`,
    cam: cam('fall', 27, { az: -4, dx: -1.2 }), lit: 'net', look: {}, scene: 'fall',
    fig: "m dv/dt = mg − γv",
  },
  {
    kicker: '1.2', title: "Persamaan terpisahkan", sub: "semua y pada satu sisi, semua x pada sisi yang lain",
    body: `
      <p class="lede">Apabila sebelah kanan ialah fungsi <i>x</i> darab fungsi <i>y</i>, alihkan semua <i>y</i> ke satu sisi dan kamirkan kedua-duanya.</p>
      <p>Ambil ${t(String.raw`\frac{dy}{dx} = -\frac{x}{y}`)}:</p>
      <div class="eq">${tex(String.raw`y\,dy = -x\,dx \;\Rightarrow\; \frac{y^2}{2} = -\frac{x^2}{2} + C \;\Rightarrow\; x^2 + y^2 = r^2`)}</div>
      <p>Jawapannya <b>tersirat</b>: persamaan antara <i>x</i> dan <i>y</i>, bukan rumus untuk <i>y</i>. Lengkungnya ialah bulatan, dan medan itu menunjukkan sebabnya: setiap tembereng berserenjang dengan garis dari asalan.</p>
      <p>Penyelesaian mestilah fungsi, jadi satu bulatan mengandungi dua penyelesaian. Melalui (0, ${M.R_SEP}) penyelesaiannya ialah separuh atas, ${t(String.raw`y = \sqrt{4 - x^2}`)}, dan ia wujud hanya pada −2 &lt; <i>x</i> &lt; 2. Pada (±2, 0) cerun −<i>x</i>/<i>y</i> menjadi tak terhingga dan penyelesaian berhenti.</p>
      <p>Membahagi dengan faktor <i>y</i> boleh menyebabkan penyelesaian hilang: dalam ${t(String.raw`y' = 2xy`)} pemalar <i>y</i> = 0 ialah penyelesaian yang dilangkau oleh ${t(String.raw`\int dy/y`)}. Semak sifar faktor <i>y</i> secara berasingan.</p>
`,
    cam: cam('sep', 22, { az: 6 }), lit: 'upper', look: {}, scene: 'sep',
    fig: "dy/dx = −x/y",
  },
  {
    kicker: '1.3', title: "Persamaan linear", sub: "faktor pengamiran",
    body: `
      <p class="lede">Persamaan linear peringkat pertama boleh ditulis sebagai ${t(String.raw`y' + p(t)\,y = g(t)`)}. Darabkannya dengan ${t(String.raw`\mu(t) = e^{\int p\,dt}`)} dan sebelah kiri menjadi terbitan satu hasil darab.</p>
      <p>Ambil ${t(String.raw`y' + \tfrac12 y = \tfrac12 e^{t/3}`)}. Di sini <i>p</i> = ½, jadi ${t(String.raw`\mu = e^{t/2}`)}:</p>
      <div class="eq">${tex(String.raw`\begin{aligned} e^{t/2}y' + \tfrac12 e^{t/2}y &= \tfrac12 e^{5t/6} \\ \left(e^{t/2}y\right)' &= \tfrac12 e^{5t/6} \\ e^{t/2}y &= \tfrac35 e^{5t/6} + C \\ y &= \tfrac35 e^{t/3} + Ce^{-t/2} \end{aligned}`)}</div>
      <p>Baris kedua ialah petua hasil darab yang dijalankan secara terbalik; itulah keseluruhan helahnya. Satu pengamiran kemudian memberikan setiap penyelesaian, dengan satu pemalar <i>C</i>.</p>
      <p>Syarat awal <i>y</i>(0) = ${M.LIN_Y0} memberikan ${t(String.raw`\tfrac35 + C = 1`)}, jadi <i>C</i> = ${f(M.LIN_C0, 1)}. Apa pun nilai <i>C</i>, ${t(String.raw`Ce^{-t/2}`)} susut, dan setiap penyelesaian menghampiri lengkung biru ${t(String.raw`\tfrac35 e^{t/3}`)}.</p>
`,
    cam: cam('linear', 22, { az: -6 }), lit: 'linLive', look: {}, scene: 'linear',
    fig: "y′ + y/2 = ½e^(t/3)",
  },
  {
    kicker: '1.4', title: "Persamaan tepat", sub: "penyelesaian sebagai lengkung aras",
    body: `
      <p class="lede">Tulis persamaan sebagai ${t(String.raw`M(x, y) + N(x, y)\,y' = 0`)}. Jika wujud fungsi ψ dengan ${t(String.raw`\psi_x = M`)} dan ${t(String.raw`\psi_y = N`)}, persamaan itu menyatakan ${t(String.raw`\tfrac{d}{dx}\psi(x, y(x)) = 0`)}, jadi penyelesaiannya ialah lengkung aras ψ = <i>C</i>.</p>
      <p>ψ sedemikian wujud tepat apabila ${t(String.raw`M_y = N_x`)} (pada segi empat tepat yang kedua-duanya selanjar). Bagi</p>
      <div class="eq">${tex(String.raw`(2xy + 3) + (x^2 - 1)\,y' = 0`)}</div>
      <p>${t(String.raw`M_y = 2x`)} dan ${t(String.raw`N_x = 2x`)}: tepat. Kamirkan <i>M</i> terhadap <i>x</i>: ${t(String.raw`\psi = x^2y + 3x + h(y)`)}. Kemudian ${t(String.raw`\psi_y = x^2 + h'(y)`)} mestilah ${t(String.raw`x^2 - 1`)}, jadi <i>h</i> = −<i>y</i>:</p>
      <div class="eq">${tex(String.raw`x^2y + 3x - y = C \quad\Rightarrow\quad y = \frac{C - 3x}{x^2 - 1}`)}</div>
      <p>Melalui (2, 1): ψ = 4 + 6 − 1 = ${M.EX_C0}. Penyelesaian itu berjalan pada <i>x</i> &gt; 1 sahaja, kerana rumus itu gagal pada <i>x</i> = ±1, di mana <i>N</i> = 0.</p>
      <p>Apabila ${t(String.raw`M_y \ne N_x`)}, faktor pengamiran dalam <i>x</i> sahaja atau <i>y</i> sahaja kadangkala boleh menjadikan persamaan itu tepat.</p>
`,
    cam: cam('exact', 22, { az: 6 }), lit: 'exFamily', look: {}, scene: 'exact',
    fig: "ψ = x²y + 3x − y",
  },
  {
    kicker: '1.5', title: "Kewujudan dan keunikan", sub: "bila wujud tepat satu penyelesaian",
    body: `
      <p class="lede">Masalah nilai awal ${t(String.raw`y' = f(t, y),\ y(t_0) = y_0`)} mempunyai tepat satu penyelesaian berhampiran ${t('t_0')} jika <i>f</i> dan ${t(String.raw`\partial f/\partial y`)} selanjar pada segi empat tepat di sekeliling ${t(String.raw`(t_0, y_0)`)}.</p>
      <p>Teorem itu hanya menjamin penyelesaian pada suatu selang: ${t(String.raw`y' = y^2,\ y(0) = 1`)} mempunyai penyelesaian ${t(String.raw`1/(1 - t)`)}, yang menjadi tak terhingga pada <i>t</i> = 1, walaupun ${t('y^2')} licin sepenuhnya. Bagi persamaan linear, beritanya lebih baik: jika <i>p</i> dan <i>g</i> selanjar pada suatu selang, penyelesaian wujud pada keseluruhannya.</p>
      <p>Apabila syarat gagal, keunikan boleh gagal. Bagi</p>
      <div class="eq">${tex(String.raw`y' = 3y^{2/3}, \qquad y(0) = 0`)}</div>
      <p>${t(String.raw`\partial f/\partial y = 2y^{-1/3}`)} tidak tertakrif pada <i>y</i> = 0. Kedua-dua <i>y</i> = 0 dan <i>y</i> = <i>t</i>³ menyelesaikannya: ${t(String.raw`(t^3)' = 3t^2 = 3(t^3)^{2/3}`)}. Begitu juga setiap lengkung yang berehat pada 0 sehingga suatu <i>t</i> = <i>a</i> dan kemudian mengikut ${t(String.raw`(t - a)^3`)}: tak terhingga banyak penyelesaian melalui satu titik.</p>
      <p>Keunikan ada gambarannya: di mana ia berlaku, dua lengkung penyelesaian tidak akan bersilang atau bersentuhan.</p>
`,
    cam: cam('unique', 22, { az: -6 }), lit: 'uniLive', look: {}, scene: 'unique',
    fig: "Tak terhingga banyak penyelesaian melalui (0, 0)",
  },
  {
    kicker: '1.6', title: "Kaedah berangka", sub: "Euler, Euler yang diperbaiki dan Runge–Kutta",
    body: `
      <p class="lede">Kebanyakan persamaan tiada rumus untuk penyelesaiannya. Kaedah berangka melangkah di sepanjangnya sebaliknya, dalam langkah bersaiz <i>h</i>.</p>
      <p><b>Euler</b> mengikut cerun pada permulaan setiap langkah: ${t(String.raw`y_{n+1} = y_n + h\,f(t_n, y_n)`)}. <b>Euler yang diperbaiki</b> (Heun) turut mengambil cerun di tempat Euler akan mendarat dan memurnikan kedua-duanya secara purata. <b>RK4</b> memurnikan empat cerun secara purata, berpemberat 1, 2, 2, 1.</p>
      <p>Pada ${t(String.raw`y' = y,\ y(0) = 1`)}, setiap langkah mendarab <i>y</i> dengan faktor tetap, yang sepadan dengan sebutan pertama ${t(String.raw`e^h = 1 + h + \tfrac{h^2}{2} + \tfrac{h^3}{6} + \tfrac{h^4}{24} + \cdots`)}. Empat langkah <i>h</i> = ${M.NUM_H} sampai ke <i>t</i> = 1:</p>
      <table class="data">
        <tr><th><i>t</i></th>${M.EULER.map(([x]) => `<td>${x}</td>`).join('')}</tr>
        ${row("Euler", M.EULER)}${row("Diperbaiki", M.HEUN)}${row('RK4', M.RK)}
      </table>
      <p>Nilai sebenar ialah <i>e</i> ≈ ${f(M.EXACT_1, 5)}. Ralatnya ialah ${f(M.ERR.euler, 4)}, ${f(M.ERR.heun, 4)} dan ${f(M.ERR.rk4, 6)}. Mengurangkan <i>h</i> separuh mengurangkan ralat Euler kira-kira separuh (peringkat 1), kepada suku bagi Heun (peringkat 2) dan memotong ralat RK4 kira-kira 16 kali (peringkat 4).</p>
`,
    cam: cam('numeric', 22, { az: 6 }), lit: 'euler', look: {}, scene: 'numeric',
    fig: "Tiga kaedah, h = 0.25",
  },
];

const ff = (x, n = 2) => f(x, n);
const fallAt = s => { const t = M.fallT(M.clk(s, 'fall')); return { t, v: M.fall(t) }; };
export const PLATES = {
  coverField: { text: `Pada setiap titik (t, v) terdapat tembereng bercerun ${M.G} − ${M.KF}v. Di bawah ${M.VT} m/s ia naik, di atasnya ia turun, dan pada garis itu sendiri ia mendatar.`,
    facts: () => [['equation', `dv/dt = ${M.G} − ${M.KF}v`], ["mendatar di mana", `v = ${M.VT}`]] },
  coverSols: { text: "Empat laju permulaan, setiap penyelesaian mengikut tembereng. Ia tidak pernah bersilang, dan semuanya menghampiri laju yang sama.",
    facts: s => { const t = M.fallT(M.clk(s, 'cover')); return [['t', `${ff(t, 1)} s`], ...M.COVER_V0.map(v0 => [`daripada ${v0} m/s`, `${ff(M.fall(t, v0), 1)} m/s`])]; } },
  coverTerminal: { text: `Penyelesaian malar v = ${M.VT}: di situ dv/dt = 0, jadi bola yang jatuh pada laju ini tepat-tepat mengekalkannya.`,
    facts: () => [["laju terminal", `${M.VT} m/s`], ["= mg/γ", `${f(M.MASS * M.G, 0)}/${M.GAMMA}`]] },
  ball: { text: `Bola ${M.MASS} kg. Udara menolak balik berkadar dengan lajunya, γv dengan γ = ${M.GAMMA} kg/s.`,
    facts: s => [['speed', `${ff(fallAt(s).v, 1)} m/s`]] },
  weight: { text: "Graviti menarik dengan mg, sama pada setiap laju.", facts: () => [['mg', `${f(M.MASS * M.G, 0)} N`]] },
  drag: { text: "Rintangan udara, γv, menghala ke atas dan bertambah apabila bola bertambah laju.", facts: s => [['γv', `${ff(M.GAMMA * fallAt(s).v, 1)} N`]] },
  net: { text: "Apa yang tinggal, mg − γv, memecutkan bola. Ia mengecil menghampiri sifar apabila seretan mengejar berat.",
    facts: s => { const { v } = fallAt(s); return [["daya bersih", `${ff(M.MASS * M.G - M.GAMMA * v, 1)} N`], ['dv/dt', `${ff(M.fallRate(v))} m/s²`]]; } },
  speed: { text: `Penyelesaian dari rehat: v = ${M.VT}(1 − e^(−${M.KF}t)).`, facts: s => { const { t, v } = fallAt(s); return [['t', `${ff(t, 1)} s`], ['v', `${ff(v, 1)} m/s`]]; } },
  tangent: { text: "Cerun lengkung laju ialah pecutan, dan persamaan memberikannya daripada laju sahaja.",
    facts: s => [['dv/dt', `${ff(M.fallRate(fallAt(s).v))} m/s²`]] },
  limit: { text: `Berat dan seretan seimbang apabila γv = mg, pada v = ${M.VT} m/s.`, facts: () => [['v', `${M.VT} m/s`]] },
  sepField: { text: "Setiap tembereng −x/y berserenjang dengan garis dari asalan ke titiknya: medan itu sudah melukis bulatan.",
    facts: () => [['equation', "dy/dx = −x/y"], ["tidak tertakrif pada", "y = 0"]] },
  circles: { text: "Penyelesaian tersirat x² + y² = r², untuk r = 1, 2, 3. Setiap bulatan membawa dua penyelesaian, separuh atas dan separuh bawahnya.",
    facts: () => [['r', M.RADII.join(', ')]] },
  upper: { text: "Penyelesaian melalui (0, 2): separuh atas bulatan berjejari 2, tertakrif untuk −2 < x < 2.",
    facts: s => { const x = M.sepX(M.clk(s, 'sep')); return [['x', ff(x)], ['y', ff(M.sepUpper(x))]]; } },
  sepTangent: { text: "Cerun persamaan, −x/y, pada titik yang bergerak. Ia sepadan dengan tangen bulatan.",
    facts: s => { const x = M.sepX(M.clk(s, 'sep')), y = M.sepUpper(x); return [['−x/y', ff(M.SEP(x, y))]]; } },
  sepEnds: { text: "Pada (±2, 0) tangen adalah menegak dan −x/y tidak tertakrif. Penyelesaian tidak boleh diteruskan melepasi titik itu sebagai fungsi.",
    facts: () => [['ends', '(−2, 0), (2, 0)']] },
  linField: { text: "Medan bagi y′ = ½e^(t/3) − y/2.", facts: () => [['p(t)', '½'], ['g(t)', '½e^(t/3)']] },
  linFamily: { text: "Penyelesaian am untuk C = ±1, ±2, ±3. Sebutan Ce^(−t/2) menjadi separuh setiap 2 ln 2 ≈ 1.39 unit t.",
    facts: () => [['C', '±1, ±2, ±3']] },
  linPart: { text: "C = 0: penyelesaian khusus (3/5)e^(t/3), kelakuan jangka panjang bagi setiap penyelesaian.", facts: () => [["pada t = 6", ff(M.linPart(6), 3)]] },
  linLive: { text: "Satu ahli keluarga itu. Tempat ia bermula, y(0) = 3/5 + C.",
    facts: s => { const C = M.linC(M.clk(s, 'linear')); return [['C', ff(C)], ['y(0)', ff(0.6 + C)]]; } },
  exField: { text: "Medan bagi −(2xy + 3)/(x² − 1), menegak di sepanjang x = ±1 di mana N = 0.", facts: () => [['M', "2xy + 3"], ['N', "x² − 1"]] },
  exFamily: { text: "Lengkung aras bagi ψ = x²y + 3x − y untuk C = −6, −3, 0, 3, 6. Untuk C = ±3 satu daripada patahan itu terbatal: pada C = 3, y = −3/(x + 1).",
    facts: () => [['M_y', '2x'], ['N_x', '2x']] },
  exAsym: { text: "Di mana x² − 1 = 0 persamaan tidak boleh diselesaikan untuk y′. Penyelesaian wujud di antara garis-garis ini.", facts: () => [['x', '−1, 1']] },
  exPoint: { text: `Penyelesaian melalui (2, 1) ialah lengkung aras ψ = ${M.EX_C0}, pada x > 1.`, facts: () => [["ψ(2, 1)", `${M.EX_C0}`], ['y', "(9 − 3x)/(x² − 1)"]] },
  exLive: { text: "Satu lengkung aras, dengan C melalui nilai-nilainya.", facts: s => [['C', ff(M.exC(M.clk(s, 'exact')))]] },
  uniField: { text: "Medan bagi y′ = 3y^(2/3). Mendatar di sepanjang y = 0, semakin curam di atasnya.", facts: () => [['∂f/∂y', '2y^(−1/3)'], ["pada y = 0", 'undefined']] },
  uniZero: { text: "Penyelesaian malar y = 0. Ia memenuhi persamaan dan syarat awal.", facts: () => [['y′', '0'], ['3y^(2/3)', '0']] },
  uniFamily: { text: "Penyelesaian yang berehat pada 0 sehingga t = a, kemudian mengikut (t − a)³, untuk a = 0, 0.75, 1.5. Ia bercantum dengan y = 0 secara licin: cerun 0 pada t = a.",
    facts: () => [['a', M.UNI_A.join(', ')]] },
  uniLive: { text: "Satu lagi, untuk a yang bergerak. Setiap satu melalui (0, 0), jadi masalah nilai awal mempunyai tak terhingga banyak penyelesaian.",
    facts: s => [['a', ff(M.uniA(M.clk(s, 'unique')))]] },
  numExact: { text: "Penyelesaian sebenar bagi y′ = y, y(0) = 1.", facts: () => [["y(1) = e", ff(M.EXACT_1, 6)]] },
  euler: { text: "Euler: satu cerun setiap langkah, dari permulaannya. Pada y′ = y setiap langkah mendarab y dengan 1 + h = 1.25. Ia ketinggalan kerana e^t melengkung ke atas.",
    facts: () => [['y(1)', ff(M.EULER[4][1], 5)], ['error', ff(M.ERR.euler, 5)]] },
  heun: { text: "Euler yang diperbaiki: purata cerun pada permulaan dan pada titik pendaratan Euler. Setiap langkah mendarab dengan 1 + h + h²/2.",
    facts: () => [['y(1)', ff(M.HEUN[4][1], 5)], ['error', ff(M.ERR.heun, 5)]] },
  rk4: { text: "RK4: empat cerun setiap langkah, berpemberat 1, 2, 2, 1. Setiap langkah mendarab dengan 1 + h + h²/2 + h³/6 + h⁴/24, hampir e^h.",
    facts: () => [['y(1)', ff(M.RK[4][1], 6)], ['error', ff(M.ERR.rk4, 7)]] },
};
