// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { CENTER } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 2) => (x < -1e-12 ? '−' : '') + Math.abs(x).toFixed(n);
const t = s => tex.inline(s);
const cam = (k, dist, { az = 0, el = 4, dx = 0, dy = 0 } = {}) => ({ target: [CENTER[k][0] + dx, CENTER[k][1] + dy, 0], az, el, dist });
const pair = (a, b, dist, az = 0) => ({ target: [(CENTER[a][0] + CENTER[b][0]) / 2, (CENTER[a][1] + CENTER[b][1]) / 2, 0], az, el: 4, dist });
const mat = A => String.raw`\begin{pmatrix} ${A[0].join(' & ')} \\ ${A[1].join(' & ')} \end{pmatrix}`;

export const PAGES = [
  {
    kicker: "Bab 6", title: "Sistem linear", sub: "potret fasa dan nilai eigen",
    body: `
      <p class="lede">Dua kuantiti yang berubah bersama, masing-masing pada kadar yang ditentukan oleh kedua-duanya, membentuk sistem. Ditulis dengan matriks, sistem linear ialah satu persamaan:</p>
      <div class="eq">${tex(String.raw`\mathbf{x}' = A\mathbf{x}, \qquad A = ${mat([['-\\tfrac12', '1'], ['-1', '-\\tfrac12']])}`)}</div>
      <p>Setiap titik pada satah ialah keadaan (<i>x</i>₁, <i>x</i>₂), dan sistem memberikannya halaju: anak panah kelabu. Penyelesaian ialah laluan yang mengikutinya, satu <b>trajektori</b>, dan kesemuanya bersama-sama ialah <b>potret fasa</b>.</p>
      <p>Di sini setiap trajektori berpusar ke asalan. Bab ini menunjukkan bagaimana nilai eigen <i>A</i> menentukan gambar itu: pelana (6.2), nod (6.3), lingkaran atau pusat (6.4), dan peta kesemuanya (6.5).</p>
`,
    cam: cam('spiral', 22, { az: 14, el: 8 }), lit: 'spRun', look: {}, scene: 'spiral',
    fig: "Sink lingkaran",
  },
  {
    kicker: '6.1', title: "Sistem persamaan", sub: "dan satah fasa",
    body: `
      <p class="lede">Sebarang persamaan peringkat lebih tinggi boleh ditulis sebagai sistem peringkat pertama. Bagi spring dalam bab 3, ${t(String.raw`y'' + 0.5y' + 4y = 0`)}, biarkan ${t(String.raw`x_1 = y`)} dan ${t(String.raw`x_2 = y'`)}:</p>
      <div class="eq">${tex(String.raw`\begin{aligned} x_1' &= x_2 \\ x_2' &= -4x_1 - 0.5x_2 \end{aligned}`)}</div>
      <div class="eq">${tex(String.raw`\mathbf{x}' = ${mat(M.A_CV)}\mathbf{x}`)}</div>
      <p>Keadaan (<i>y</i>, <i>y</i>′), kedudukan dan halaju bersama, ialah titik dalam <b>satah fasa</b> (kiri). Apabila spring berayun, titik itu berpusar masuk, merentas paksi-<i>y</i> setiap kali jisim berada di atas atau di bawah ayunan (<i>y</i>′ = 0). Helaian kanan memplot koordinat pertamanya terhadap masa: gelombang terlembap yang sama seperti bab 3.</p>
      <p>Satah fasa tidak mengambil kira masa, tetapi menunjukkan sepintas lalu ke mana setiap keadaan permulaan pergi. Sistem juga timbul secara langsung: dua tangki bersambung, dua spesies bersaing, arus dalam litar dua gelung.</p>
      <p>Teori bab 3 terbawa. Penyelesaian ${t(String.raw`\mathbf{x}' = A\mathbf{x}`)} boleh ditambah dan diskalakan, dan dua yang tak bersandar membentuk kesemuanya.</p>
`,
    cam: pair('convP', 'convT', 36), lit: 'cvRun', look: {}, scene: 'convert',
    fig: "y″ + 0.5y′ + 4y = 0 dalam satah fasa",
  },
  {
    kicker: '6.2', title: "Nilai eigen dan pelana", sub: "penyelesaian garis lurus",
    body: `
      <p class="lede">Cari penyelesaian yang bergerak di sepanjang garis tetap: ${t(String.raw`\mathbf{x} = e^{\lambda t}\mathbf{v}`)}. Penggantian memberikan ${t(String.raw`\lambda e^{\lambda t}\mathbf{v} = e^{\lambda t}A\mathbf{v}`)}, jadi</p>
      <div class="eq">${tex(String.raw`A\mathbf{v} = \lambda\mathbf{v}, \qquad \det(A - \lambda I) = 0`)}</div>
      <p>λ ialah <b>nilai eigen</b> dan <b>v</b> ialah <b>vektor eigen</b>. Bagi ${t(String.raw`A = ${mat(M.A_SA)}`)}: ${t(String.raw`(1 - \lambda)^2 - 4 = 0`)}, jadi λ = 3 dengan ${t(String.raw`\mathbf{v}_1 = (1, 2)`)}, dan λ = −1 dengan ${t(String.raw`\mathbf{v}_2 = (1, -2)`)}.</p>
      <div class="eq">${tex(String.raw`\mathbf{x} = c_1e^{3t}\begin{pmatrix}1\\2\end{pmatrix} + c_2e^{-t}\begin{pmatrix}1\\-2\end{pmatrix}`)}</div>
      <p>Pada garis biru melalui ${t(String.raw`\mathbf{v}_2`)} penyelesaian mengecil menghampiri asalan; pada garis melalui ${t(String.raw`\mathbf{v}_1`)} ia membesar menjauhinya. Setiap penyelesaian lain melakukan kedua-duanya: ia masuk di sepanjang ${t(String.raw`\mathbf{v}_2`)} selagi sebutan ${t('e^{-t}')} bertahan, kemudian keluar di sepanjang ${t(String.raw`\mathbf{v}_1`)}. Nilai eigen nyata berlawanan tanda membentuk <b>pelana</b>, sentiasa tak stabil.</p>
      <p>Penyelesaian merah bermula pada (−1.2, 2.6): ${t(String.raw`c_1 = ${f(M.SA_P[0] / 2 + M.SA_P[1] / 4)}`)}, ${t(String.raw`c_2 = ${f(M.SA_P[0] / 2 - M.SA_P[1] / 4).replace('−', '-')}`)}.</p>
`,
    cam: cam('saddle', 22, { az: -6 }), lit: 'saRun', look: {}, scene: 'saddle',
    fig: "Pelana: λ = 3, −1",
  },
  {
    kicker: '6.3', title: "Nod", sub: "dua nilai eigen bertanda sama",
    body: `
      <p class="lede">Bagi ${t(String.raw`A = ${mat([['-3', '\\sqrt2'], ['\\sqrt2', '-2']])}`)}: ${t(String.raw`\lambda^2 + 5\lambda + 4 = 0`)}, jadi λ = −1 dengan ${t(String.raw`\mathbf{v}_1 = (1, \sqrt2)`)} dan λ = −4 dengan ${t(String.raw`\mathbf{v}_2 = (-\sqrt2, 1)`)}.</p>
      <div class="eq">${tex(String.raw`\mathbf{x} = c_1e^{-t}\mathbf{v}_1 + c_2e^{-4t}\mathbf{v}_2`)}</div>
      <p>Kedua-dua sebutan mereput, jadi setiap penyelesaian menuju asalan: <b>nod stabil</b>, atau sink. Sebutan ${t('e^{-4t}')} susut jauh lebih cepat, jadi berhampiran asalan yang tinggal ialah ${t(String.raw`c_1e^{-t}\mathbf{v}_1`)}: trajektori tiba bertangen dengan vektor eigen <b>perlahan</b> ${t(String.raw`\mathbf{v}_1`)}. Jauh di luar, apabila dijalankan ke belakang, ia selari dengan yang pantas.</p>
      <p>Penyelesaian merah dari (−2.6, 1.2) mula-mula jatuh dengan pantas ke arah garis ${t(String.raw`\mathbf{v}_1`)}, kemudian menggelongsor masuk di sepanjangnya.</p>
      <p>Dengan kedua-dua nilai eigen positif anak panah terbalik: <b>nod tak stabil</b>, atau punca. Nilai eigen berulang memberikan bintang (jika ada dua vektor eigen tak bersandar) atau nod tak wajar (jika hanya satu), sempadan antara nod dan lingkaran.</p>
`,
    cam: cam('node', 22, { az: 6 }), lit: 'noRun', look: {}, scene: 'node',
    fig: "Nod stabil: λ = −1, −4",
  },
  {
    kicker: '6.4', title: "Nilai eigen kompleks", sub: "lingkaran dan pusat",
    body: `
      <p class="lede">Bagi ${t(String.raw`A = ${mat([['-\\tfrac12', '1'], ['-1', '-\\tfrac12']])}`)}: ${t(String.raw`(\lambda + \tfrac12)^2 + 1 = 0`)}, jadi ${t(String.raw`\lambda = -\tfrac12 \pm i`)}. Tiada garis nyata untuk bergerak di sepanjangnya.</p>
      <p>Penyelesaian kompleks ${t(String.raw`e^{\lambda t}\mathbf{v}`)} masih berfungsi, dan bahagian nyata serta bahagian khayalnya ialah dua penyelesaian nyata. Dengan ${t(String.raw`\lambda = \alpha \pm i\beta`)} ia ialah ${t(String.raw`e^{\alpha t}`)} kali gabungan ${t(String.raw`\cos\beta t`)} dan ${t(String.raw`\sin\beta t`)}: putaran pada kadar β manakala jarak berubah sebanyak ${t(String.raw`e^{\alpha t}`)}.</p>
      <div class="eq">${tex(String.raw`\mathbf{x} = e^{-t/2}\begin{pmatrix} c_1\cos t + c_2\sin t \\ -c_1\sin t + c_2\cos t \end{pmatrix}`)}</div>
      <p>Di sini α = −½ &lt; 0: <b>sink lingkaran</b>. Satu pusingan mengambil 2π, dan setiap pusingan mengecilkan jarak sebanyak ${t(String.raw`e^{-\pi}`)} ≈ ${f(Math.exp(-Math.PI), 3)}. Arah putaran datang daripada satu anak panah: pada (1, 0), ${t(String.raw`\mathbf{x}' = (-\tfrac12, -1)`)} menghala ke bawah, jadi lingkaran berputar ikut arah jam.</p>
      <p>Jika α &gt; 0 lingkaran terburai (punca). Jika α = 0, seperti bagi ${t(String.raw`x_1' = x_2,\ x_2' = -x_1`)}, trajektori ialah elips tertutup mengelilingi <b>pusat</b>: spring tanpa lembapan.</p>
`,
    cam: cam('spiral', 22, { az: -6 }), lit: 'spFamily', look: {}, scene: 'spiral',
    fig: "λ = −½ ± i",
  },
  {
    kicker: '6.5', title: "Satah surih–penentu", sub: "setiap potret pada satu peta",
    body: `
      <p class="lede">Nilai eigen matriks 2 × 2 hanya bergantung pada <b>surih</b> <i>T</i> = <i>a</i> + <i>d</i> dan <b>penentu</b> <i>D</i> = <i>ad</i> − <i>bc</i>:</p>
      <div class="eq">${tex(String.raw`\lambda = \frac{T}{2} \pm \sqrt{\frac{T^2}{4} - D}`)}</div>
      <div class="eq">${tex(String.raw`T = \lambda_1 + \lambda_2, \qquad D = \lambda_1\lambda_2`)}</div>
      <p>Jadi satu titik (<i>T</i>, <i>D</i>) menentukan potret:</p>
      <ul>
        <li><i>D</i> &lt; 0: nilai eigen nyata berlawanan tanda, <b>pelana</b>.</li>
        <li><i>D</i> &gt; 0 di bawah parabola ${t("T^2 = 4D")}: nyata, tanda sama, <b>nod</b>; sink jika <i>T</i> &lt; 0, punca jika <i>T</i> &gt; 0.</li>
        <li>Di atas parabola: kompleks, <b>lingkaran</b>; sink jika <i>T</i> &lt; 0, punca jika <i>T</i> &gt; 0, <b>pusat</b> pada <i>T</i> = 0.</li>
      </ul>
      <p>Asalan stabil tepat apabila <i>T</i> &lt; 0 dan <i>D</i> &gt; 0, kiri atas. Titik merah bergerak mengelilingi gelung melalui setiap kawasan, dan helaian di sebelah kanan melukis semula potret matriksnya: perhatikan nod bertukar menjadi lingkaran apabila titik merentas parabola, dan sink menjadi punca apabila ia merentas <i>T</i> = 0.</p>
`,
    cam: pair('trdet', 'live', 45), lit: 'tdNow', look: {}, scene: 'trdet',
    fig: "Surih, penentu dan potret",
  },
];

const ff = (x, n = 2) => f(x, n);
const ev = A => M.eig2(A).map(([re, im]) => im ? `${ff(re)} ${im > 0 ? '+' : '−'} ${ff(Math.abs(im))}i` : ff(re)).join(', ');
const run = (tab, key, T) => s => { const p = M.pos(tab, M.grow(M.clk(s, key), T)); return [['x₁', ff(p[0])], ['x₂', ff(p[1])]]; };
export const PLATES = {
  spField: { text: "Pada setiap titik arah gerakan keadaan: (−½x₁ + x₂, −x₁ − ½x₂).", facts: () => [['eigenvalues', ev(M.A_SP)]] },
  spFamily: { text: "Trajektori daripada enam permulaan, masing-masing berpusar ikut arah jam ke asalan.", facts: () => [["mengecil setiap pusingan", ff(Math.exp(-Math.PI), 3)]] },
  spRun: { text: "Satu penyelesaian, dari (2.6, 0), dengan jejaknya.", facts: run(M.SP_TAB, 'spiral', M.SP_T) },
  cvField: { text: "Medan arah spring sebagai sistem: keadaan bergerak ke kanan apabila y′ > 0.", facts: () => [['eigenvalues', ev(M.A_CV)]] },
  cvRun: { text: "Keadaan (y, y′) spring, berpusar masuk apabila ayunan susut.", facts: s => { const p = M.pos(M.CV_TAB, M.grow(M.clk(s, 'convert'), M.CV_T)); return [['y', ff(p[0])], ['y′', ff(p[1])]]; } },
  cvTime: { text: "Koordinat pertamanya y terhadap masa: ayunan bab 3.", facts: s => [['t', ff(M.grow(M.clk(s, 'convert'), M.CV_T), 1)]] },
  saField: { text: "Medan bagi A = [[1, 1], [4, 1]].", facts: () => [['eigenvalues', ev(M.A_SA)]] },
  saFamily: { text: "Trajektori masuk di sepanjang v₂ dan keluar di sepanjang v₁: lengkung seperti hiperbola.", facts: () => [['type', "pelana, tak stabil"]] },
  saEigen: { text: "Garis vektor eigen. Pada garis ini penyelesaian bergerak lurus: keluar di sepanjang v₁ = (1, 2), masuk di sepanjang v₂ = (1, −2).", facts: () => [["v₁, λ = 3", '(1, 2)'], ["v₂, λ = −1", '(1, −2)']] },
  saRun: { text: "Penyelesaian dari (−1.2, 2.6): 0.05e^(3t)v₁ − 1.25e^(−t)v₂.", facts: run(M.SA_TAB, 'saddle', M.SA_T) },
  noField: { text: "Medan bagi A = [[−3, √2], [√2, −2]].", facts: () => [['eigenvalues', ev(M.A_NO)]] },
  noFamily: { text: "Setiap trajektori berakhir pada asalan, tiba bertangen dengan v₁.", facts: () => [['type', "nod stabil"]] },
  noEigen: { text: "v₁ = (1, √2) untuk λ = −1, arah perlahan; v₂ = (−√2, 1) untuk λ = −4, arah pantas. Keduanya berserenjang, kerana A simetri.", facts: () => [['v₁', '(1, √2)'], ['v₂', '(−√2, 1)']] },
  noRun: { text: "Penyelesaian dari (−2.6, 1.2): ia cepat kehilangan bahagian v₂, kemudian menggelongsor masuk di sepanjang v₁.", facts: run(M.NO_TAB, 'node', M.NO_T) },
  parabola: { text: "T² = 4D: di mana nilai eigen sama. Di bawahnya ia nyata, di atasnya kompleks.", facts: () => [["di atasnya", "λ = T/2, dua kali"]] },
  tdAxes: { text: "D = 0 memisahkan pelana daripada yang lain; T = 0 (di atas D = 0) memisahkan sink daripada punca dan mengandungi pusat.", facts: () => [['stable', "T < 0, D > 0"]] },
  tdNow: { text: "Matriks yang bergerak [[T/2, 1], [T²/4 − D, T/2]], dibina untuk mempunyai surih dan penentu ini.",
    facts: s => { const [T, D] = M.tdAt(M.clk(s, 'trdet')); return [['T', ff(T)], ['D', ff(D)], ['eigenvalues', ev(M.matOf(T, D))], ['type', M.kindOf(T, D)]]; } },
  livePortrait: { text: "Potret fasa matriks yang bergerak, dilukis semula setiap bingkai. Titik merah bergerak ke hadapan dalam masa; garis biru ialah vektor eigen, apabila ia nyata.",
    facts: s => { const [T, D] = M.tdAt(M.clk(s, 'trdet')); return [['type', M.kindOf(T, D)]]; } },
};
