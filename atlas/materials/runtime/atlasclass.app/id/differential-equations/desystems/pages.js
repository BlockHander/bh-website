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
    kicker: "Bab 6", title: "Sistem linear", sub: "potret fase dan nilai eigen",
    body: `
      <p class="lede">Dua besaran yang berubah bersama, masing-masing dengan laju yang ditentukan oleh keduanya, membentuk sistem. Ditulis dengan matriks, sistem linear adalah satu persamaan:</p>
      <div class="eq">${tex(String.raw`\mathbf{x}' = A\mathbf{x}, \qquad A = ${mat([['-\\tfrac12', '1'], ['-1', '-\\tfrac12']])}`)}</div>
      <p>Setiap titik pada bidang adalah suatu keadaan (<i>x</i>₁, <i>x</i>₂), dan sistem memberinya kecepatan: panah abu-abu. Solusi adalah lintasan yang mengikutinya, sebuah <b>trayektori</b>, dan semuanya bersama-sama adalah <b>potret fase</b>.</p>
      <p>Di sini setiap trayektori berputar spiral menuju titik asal. Bab ini menunjukkan bagaimana nilai eigen <i>A</i> menentukan gambarnya: pelana (6.2), simpul (6.3), spiral atau pusat (6.4), dan peta semuanya (6.5).</p>`,
    cam: cam('spiral', 22, { az: 14, el: 8 }), lit: 'spRun', look: {}, scene: 'spiral',
    fig: "Sebuah sink spiral",
  },
  {
    kicker: '6.1', title: "Sistem persamaan", sub: "dan bidang fase",
    body: `
      <p class="lede">Persamaan orde tinggi apa pun bisa ditulis sebagai sistem orde pertama. Untuk pegas pada bab 3, ${t(String.raw`y'' + 0.5y' + 4y = 0`)}, misalkan ${t(String.raw`x_1 = y`)} dan ${t(String.raw`x_2 = y'`)}:</p>
      <div class="eq">${tex(String.raw`\begin{aligned} x_1' &= x_2 \\ x_2' &= -4x_1 - 0.5x_2 \end{aligned}`)}</div>
      <div class="eq">${tex(String.raw`\mathbf{x}' = ${mat(M.A_CV)}\mathbf{x}`)}</div>
      <p>Keadaan (<i>y</i>, <i>y</i>′), posisi dan kecepatan bersama-sama, adalah sebuah titik pada <b>bidang fase</b> (kiri). Saat pegas berayun, titik itu berputar ke dalam, memotong sumbu-<i>y</i> setiap kali massa berada di puncak atau dasar ayunan (<i>y</i>′ = 0). Lembar kanan memplot koordinat pertamanya terhadap waktu: gelombang teredam yang sama seperti pada bab 3.</p>
      <p>Bidang fase menghilangkan waktu, tetapi menunjukkan sekilas ke mana setiap keadaan awal pergi. Sistem juga muncul langsung: dua tangki yang terhubung, dua spesies yang bersaing, arus pada rangkaian dua loop.</p>
      <p>Teori bab 3 berlaku juga di sini. Solusi ${t(String.raw`\mathbf{x}' = A\mathbf{x}`)} bisa dijumlahkan dan diskalakan, dan dua solusi bebas membentuk semuanya.</p>`,
    cam: pair('convP', 'convT', 36), lit: 'cvRun', look: {}, scene: 'convert',
    fig: "y″ + 0.5y′ + 4y = 0 pada bidang fase",
  },
  {
    kicker: '6.2', title: "Nilai eigen dan pelana", sub: "solusi garis lurus",
    body: `
      <p class="lede">Cari solusi yang bergerak sepanjang garis tetap: ${t(String.raw`\mathbf{x} = e^{\lambda t}\mathbf{v}`)}. Substitusi memberi ${t(String.raw`\lambda e^{\lambda t}\mathbf{v} = e^{\lambda t}A\mathbf{v}`)}, sehingga</p>
      <div class="eq">${tex(String.raw`A\mathbf{v} = \lambda\mathbf{v}, \qquad \det(A - \lambda I) = 0`)}</div>
      <p>λ adalah <b>nilai eigen</b> dan <b>v</b> adalah <b>vektor eigen</b>. Untuk ${t(String.raw`A = ${mat(M.A_SA)}`)}: ${t(String.raw`(1 - \lambda)^2 - 4 = 0`)}, sehingga λ = 3 dengan ${t(String.raw`\mathbf{v}_1 = (1, 2)`)}, dan λ = −1 dengan ${t(String.raw`\mathbf{v}_2 = (1, -2)`)}.</p>
      <div class="eq">${tex(String.raw`\mathbf{x} = c_1e^{3t}\begin{pmatrix}1\\2\end{pmatrix} + c_2e^{-t}\begin{pmatrix}1\\-2\end{pmatrix}`)}</div>
      <p>Pada garis biru melalui ${t(String.raw`\mathbf{v}_2`)} solusi mengecil menuju titik asal; pada garis melalui ${t(String.raw`\mathbf{v}_1`)} solusi membesar menjauhinya. Setiap solusi lain melakukan keduanya: ia datang sepanjang ${t(String.raw`\mathbf{v}_2`)} selama suku ${t('e^{-t}')} bertahan, lalu pergi sepanjang ${t(String.raw`\mathbf{v}_1`)}. Nilai eigen real dengan tanda berlawanan membentuk <b>pelana</b>, selalu tak stabil.</p>
      <p>Solusi merah mulai di (−1.2, 2.6): ${t(String.raw`c_1 = ${f(M.SA_P[0] / 2 + M.SA_P[1] / 4)}`)}, ${t(String.raw`c_2 = ${f(M.SA_P[0] / 2 - M.SA_P[1] / 4).replace('−', '-')}`)}.</p>`,
    cam: cam('saddle', 22, { az: -6 }), lit: 'saRun', look: {}, scene: 'saddle',
    fig: "Sebuah pelana: λ = 3, −1",
  },
  {
    kicker: '6.3', title: "Simpul", sub: "dua nilai eigen bertanda sama",
    body: `
      <p class="lede">Untuk ${t(String.raw`A = ${mat([['-3', '\\sqrt2'], ['\\sqrt2', '-2']])}`)}: ${t(String.raw`\lambda^2 + 5\lambda + 4 = 0`)}, sehingga λ = −1 dengan ${t(String.raw`\mathbf{v}_1 = (1, \sqrt2)`)} dan λ = −4 dengan ${t(String.raw`\mathbf{v}_2 = (-\sqrt2, 1)`)}.</p>
      <div class="eq">${tex(String.raw`\mathbf{x} = c_1e^{-t}\mathbf{v}_1 + c_2e^{-4t}\mathbf{v}_2`)}</div>
      <p>Kedua suku meluruh, sehingga setiap solusi menuju titik asal: <b>simpul stabil</b>, atau sink. Suku ${t('e^{-4t}')} padam jauh lebih cepat, sehingga di dekat titik asal yang tersisa adalah ${t(String.raw`c_1e^{-t}\mathbf{v}_1`)}: trayektori tiba menyinggung vektor eigen yang <b>lambat</b> ${t(String.raw`\mathbf{v}_1`)}. Di tempat jauh, bila dijalankan mundur, ia sejajar dengan yang cepat.</p>
      <p>Solusi merah dari (−2.6, 1.2) mula-mula turun cepat menuju garis ${t(String.raw`\mathbf{v}_1`)}, lalu meluncur masuk sepanjang garis itu.</p>
      <p>Bila kedua nilai eigen positif, panahnya berbalik: <b>simpul tak stabil</b>, atau sumber. Nilai eigen berulang memberi bintang (bila ada dua vektor eigen bebas) atau simpul tak wajar (bila hanya satu), batas antara simpul dan spiral.</p>`,
    cam: cam('node', 22, { az: 6 }), lit: 'noRun', look: {}, scene: 'node',
    fig: "Simpul stabil: λ = −1, −4",
  },
  {
    kicker: '6.4', title: "Nilai eigen kompleks", sub: "spiral dan pusat",
    body: `
      <p class="lede">Untuk ${t(String.raw`A = ${mat([['-\\tfrac12', '1'], ['-1', '-\\tfrac12']])}`)}: ${t(String.raw`(\lambda + \tfrac12)^2 + 1 = 0`)}, sehingga ${t(String.raw`\lambda = -\tfrac12 \pm i`)}. Tidak ada garis real untuk dilalui.</p>
      <p>Solusi kompleks ${t(String.raw`e^{\lambda t}\mathbf{v}`)} tetap berlaku, dan bagian real serta imajinernya adalah dua solusi real. Dengan ${t(String.raw`\lambda = \alpha \pm i\beta`)} keduanya adalah ${t(String.raw`e^{\alpha t}`)} kali kombinasi ${t(String.raw`\cos\beta t`)} dan ${t(String.raw`\sin\beta t`)}: rotasi dengan laju β sementara jaraknya berubah sebesar ${t(String.raw`e^{\alpha t}`)}.</p>
      <div class="eq">${tex(String.raw`\mathbf{x} = e^{-t/2}\begin{pmatrix} c_1\cos t + c_2\sin t \\ -c_1\sin t + c_2\cos t \end{pmatrix}`)}</div>
      <p>Di sini α = −½ &lt; 0: sebuah <b>sink spiral</b>. Satu putaran memerlukan 2π, dan setiap putaran mengecilkan jarak sebesar ${t(String.raw`e^{-\pi}`)} ≈ ${f(Math.exp(-Math.PI), 3)}. Arah putarannya berasal dari satu panah: di (1, 0), ${t(String.raw`\mathbf{x}' = (-\tfrac12, -1)`)} menunjuk ke bawah, sehingga spiral berputar searah jarum jam.</p>
      <p>Bila α &gt; 0 spiral membuka (sumber). Bila α = 0, seperti pada ${t(String.raw`x_1' = x_2,\ x_2' = -x_1`)}, trayektori berupa elips tertutup di sekitar <b>pusat</b>: pegas tanpa redaman.</p>`,
    cam: cam('spiral', 22, { az: -6 }), lit: 'spFamily', look: {}, scene: 'spiral',
    fig: "λ = −½ ± i",
  },
  {
    kicker: '6.5', title: "Bidang jejak–determinan", sub: "setiap potret pada satu peta",
    body: `
      <p class="lede">Nilai eigen matriks 2 × 2 hanya bergantung pada <b>jejak</b> <i>T</i> = <i>a</i> + <i>d</i> dan <b>determinan</b> <i>D</i> = <i>ad</i> − <i>bc</i>:</p>
      <div class="eq">${tex(String.raw`\lambda = \frac{T}{2} \pm \sqrt{\frac{T^2}{4} - D}`)}</div>
      <div class="eq">${tex(String.raw`T = \lambda_1 + \lambda_2, \qquad D = \lambda_1\lambda_2`)}</div>
      <p>Jadi satu titik (<i>T</i>, <i>D</i>) menentukan potretnya:</p>
      <ul>
        <li><i>D</i> &lt; 0: nilai eigen real bertanda berlawanan, sebuah <b>pelana</b>.</li>
        <li><i>D</i> &gt; 0 di bawah parabola ${t("T^2 = 4D")}: real, bertanda sama, sebuah <b>simpul</b>; sink bila <i>T</i> &lt; 0, sumber bila <i>T</i> &gt; 0.</li>
        <li>Di atas parabola: kompleks, sebuah <b>spiral</b>; sink bila <i>T</i> &lt; 0, sumber bila <i>T</i> &gt; 0, sebuah <b>pusat</b> pada <i>T</i> = 0.</li>
      </ul>
      <p>Titik asal stabil tepat ketika <i>T</i> &lt; 0 dan <i>D</i> &gt; 0, yaitu kiri atas. Titik merah mengelilingi lingkaran melewati setiap daerah, dan lembar di kanan menggambar ulang potret matriksnya: perhatikan simpul berubah menjadi spiral saat titik melewati parabola, dan sink menjadi sumber saat melewati <i>T</i> = 0.</p>`,
    cam: pair('trdet', 'live', 45), lit: 'tdNow', look: {}, scene: 'trdet',
    fig: "Jejak, determinan, dan potret",
  },
];

const ff = (x, n = 2) => f(x, n);
const ev = A => M.eig2(A).map(([re, im]) => im ? `${ff(re)} ${im > 0 ? '+' : '−'} ${ff(Math.abs(im))}i` : ff(re)).join(', ');
const run = (tab, key, T) => s => { const p = M.pos(tab, M.grow(M.clk(s, key), T)); return [['x₁', ff(p[0])], ['x₂', ff(p[1])]]; };
export const PLATES = {
  spField: { text: "Pada setiap titik arah gerak keadaan: (−½x₁ + x₂, −x₁ − ½x₂).", facts: () => [['eigenvalues', ev(M.A_SP)]] },
  spFamily: { text: "Trayektori dari enam titik awal, masing-masing berputar spiral searah jarum jam menuju titik asal.", facts: () => [["mengecil per putaran", ff(Math.exp(-Math.PI), 3)]] },
  spRun: { text: "Satu solusi, dari (2.6, 0), beserta jejaknya.", facts: run(M.SP_TAB, 'spiral', M.SP_T) },
  cvField: { text: "Medan arah pegas sebagai sistem: keadaan bergerak ke kanan bila y′ > 0.", facts: () => [['eigenvalues', ev(M.A_CV)]] },
  cvRun: { text: "Keadaan (y, y′) pegas, berputar spiral ke dalam saat ayunan meluruh.", facts: s => { const p = M.pos(M.CV_TAB, M.grow(M.clk(s, 'convert'), M.CV_T)); return [['y', ff(p[0])], ['y′', ff(p[1])]]; } },
  cvTime: { text: "Koordinat pertamanya y terhadap waktu: ayunan pada bab 3.", facts: s => [['t', ff(M.grow(M.clk(s, 'convert'), M.CV_T), 1)]] },
  saField: { text: "Medan dari A = [[1, 1], [4, 1]].", facts: () => [['eigenvalues', ev(M.A_SA)]] },
  saFamily: { text: "Trayektori datang sepanjang v₂ dan pergi sepanjang v₁: kurva menyerupai hiperbola.", facts: () => [['type', "pelana, tak stabil"]] },
  saEigen: { text: "Garis vektor eigen. Pada garis itu solusi bergerak lurus: keluar sepanjang v₁ = (1, 2), masuk sepanjang v₂ = (1, −2).", facts: () => [["v₁, λ = 3", '(1, 2)'], ["v₂, λ = −1", '(1, −2)']] },
  saRun: { text: "Solusi dari (−1.2, 2.6): 0.05e^(3t)v₁ − 1.25e^(−t)v₂.", facts: run(M.SA_TAB, 'saddle', M.SA_T) },
  noField: { text: "Medan dari A = [[−3, √2], [√2, −2]].", facts: () => [['eigenvalues', ev(M.A_NO)]] },
  noFamily: { text: "Setiap trayektori berakhir di titik asal, tiba menyinggung v₁.", facts: () => [['type', "simpul stabil"]] },
  noEigen: { text: "v₁ = (1, √2) untuk λ = −1, arah yang lambat; v₂ = (−√2, 1) untuk λ = −4, arah yang cepat. Keduanya saling tegak lurus, karena A simetris.", facts: () => [['v₁', '(1, √2)'], ['v₂', '(−√2, 1)']] },
  noRun: { text: "Solusi dari (−2.6, 1.2): ia kehilangan bagian v₂ dengan cepat, lalu meluncur masuk sepanjang v₁.", facts: run(M.NO_TAB, 'node', M.NO_T) },
  parabola: { text: "T² = 4D: tempat nilai eigen sama. Di bawahnya real, di atasnya kompleks.", facts: () => [["di atasnya", "λ = T/2, dua kali"]] },
  tdAxes: { text: "D = 0 memisahkan pelana dari yang lain; T = 0 (di atas D = 0) memisahkan sink dari sumber dan memuat pusat.", facts: () => [['stable', "T < 0, D > 0"]] },
  tdNow: { text: "Matriks yang bergerak [[T/2, 1], [T²/4 − D, T/2]], dibuat agar memiliki jejak dan determinan ini.",
    facts: s => { const [T, D] = M.tdAt(M.clk(s, 'trdet')); return [['T', ff(T)], ['D', ff(D)], ['eigenvalues', ev(M.matOf(T, D))], ['type', M.kindOf(T, D)]]; } },
  livePortrait: { text: "Potret fase matriks yang bergerak, digambar ulang setiap bingkai. Titik merah bergerak maju dalam waktu; garis biru adalah vektor eigen, bila real.",
    facts: s => { const [T, D] = M.tdAt(M.clk(s, 'trdet')); return [['type', M.kindOf(T, D)]]; } },
};
