// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { CENTER } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 2) => (x < -1e-12 ? '−' : '') + Math.abs(x).toFixed(n);
const t = s => tex.inline(s);
const cam = (k, dist, { az = 0, el = 4, dx = 0, dy = 0 } = {}) => ({ target: [CENTER[k][0] + dx, CENTER[k][1] + dy, 0], az, el, dist });
const pair = (a, b, dist, az = 0) => ({ target: [(CENTER[a][0] + CENTER[b][0]) / 2, (CENTER[a][1] + CENTER[b][1]) / 2, 0], az, el: 4, dist });
const [dRe, dIm] = M.eig2(M.jac(0))[0], [sU, sS] = M.eig2(M.jac(Math.PI)).map(e => e[0]).sort((a, b) => b - a);
const nodeEv = M.eig2(M.compJ(0.5, 0.5)).map(e => e[0]).sort((a, b) => b - a);

export const PAGES = [
  {
    kicker: "Bab 7", title: "Sistem nonlinear", sub: "kesetimbangan, linearisasi, dan siklus",
    body: `
      <p class="lede">Bandul memenuhi ${t(String.raw`\theta'' = -\sin\theta`)} (dengan panjang sama dengan <i>g</i>, dalam satuan apa pun). Sebagai sistem, dengan ω = θ′:</p>
      <div class="eq">${tex(String.raw`\theta' = \omega, \qquad \omega' = -\sin\theta`)}</div>
      <p>Fungsi sinus membuatnya <b>nonlinear</b>: tidak ada rumus untuk θ(<i>t</i>) dalam fungsi elementer. Tetapi bidang fase tetap menunjukkan segalanya. Kalikan ${t(String.raw`\omega' = -\sin\theta`)} dengan ω lalu integralkan: energi</p>
      <div class="eq">${tex(String.raw`E = \tfrac12\omega^2 - \cos\theta`)}</div>
      <p>konstan di sepanjang setiap lintasan, sehingga lintasan adalah kurva tingkatnya. Ayunan kecil (<i>E</i> &lt; 1) berupa lengkung tertutup di sekitar keadaan diam yang menggantung. Ayunan besar (<i>E</i> &gt; 1) melewati puncak dan terus ke samping: bandul berputar. Di antara keduanya, berwarna biru, adalah <b>separatriks</b> <i>E</i> = 1, ayunan yang tepat mencapai puncak.</p>
      <p>Dilepas dari 2 rad, bandul memerlukan ${f(M.PEND_PER)} untuk berayun kembali, bukan ${f(M.SMALL_PER)} seperti ayunan kecil: ayunan besar lebih lambat. Bab ini membaca gambar seperti itu tanpa menyelesaikannya: kesetimbangan (7.1), pemangsa (7.2), pesaing (7.3), dan siklus limit (7.4).</p>`,
    cam: cam('pend', 31, { az: 10, el: 8, dx: -2.3 }), lit: 'pendRun', look: {}, scene: 'pend',
    fig: "Bandul dalam bidang fasenya",
  },
  {
    kicker: '7.1', title: "Kesetimbangan dan linearisasi", sub: "memperbesar titik tetap",
    body: `
      <p class="lede">Tambahkan gesekan: ${t(String.raw`\theta'' + 0.5\theta' + \sin\theta = 0`)}. Sistem ${t(String.raw`\theta' = \omega,\ \omega' = -0.5\omega - \sin\theta`)} memiliki <b>kesetimbangan</b>, titik tempat kedua laju lenyap, pada ω = 0 dan ${t(String.raw`\sin\theta = 0`)}: menggantung ke bawah (θ = 0, 2π) dan seimbang di atas (θ = π).</p>
      <p>Di dekat kesetimbangan, sistem nonlinear berperilaku seperti sistem linear. Gantikan setiap laju dengan bidang singgungnya, yaitu suku Taylor orde pertamanya. Matriks turunan parsial itu adalah <b>Jacobian</b>:</p>
      <div class="eq">${tex(String.raw`J = \begin{pmatrix} \partial_\theta\theta' & \partial_\omega\theta' \\ \partial_\theta\omega' & \partial_\omega\omega' \end{pmatrix} = \begin{pmatrix} 0 & 1 \\ -\cos\theta & -0.5 \end{pmatrix}`)}</div>
      <ul>
        <li>Di (0, 0): ${t(String.raw`\lambda^2 + 0.5\lambda + 1 = 0`)}, ${t(String.raw`\lambda = ${f(dRe)} \pm ${f(Math.abs(dIm), 3)}i`)}. Sebuah <b>sink spiral</b>: ayunan meluruh.</li>
        <li>Di (π, 0): ${t(String.raw`\lambda^2 + 0.5\lambda - 1 = 0`)}, ${t(String.raw`\lambda = ${f(sU, 3)},\ ${f(sS, 3).replace('−', '-')}`)}. Sebuah <b>pelana</b>: seimbang di atas, ia jatuh.</li>
      </ul>
      <p>Jenis linearnya berlaku juga bagi sistem nonlinear bila nilai eigen memiliki bagian real tak nol (Hartman–Grobman); pusat tidak demikian, karena suku nonlinear kecil bisa mengubahnya menjadi spiral lambat. Bandul merah diputar sekali melewati puncak dan menetap di 2π, satu putaran kemudian.</p>`,
    cam: cam('damped', 23, { az: -8 }), lit: 'dEq', look: {}, scene: 'damped',
    fig: "Bandul teredam",
  },
  {
    kicker: '7.2', title: "Pemangsa dan mangsa", sub: "persamaan Lotka–Volterra",
    body: `
      <p class="lede">Mangsa <i>x</i> bertambah bila sendirian; pemangsa <i>y</i> punah bila sendirian; pertemuan, dengan laju sebanding dengan <i>xy</i>, memberi makan pemangsa dan merugikan mangsa:</p>
      <div class="eq">${tex(String.raw`\begin{aligned} x' &= x(1 - 0.5y) \\ y' &= y(-0.75 + 0.25x) \end{aligned}`)}</div>
      <p>Kesetimbangannya adalah (0, 0), sebuah pelana, dan (${M.LV_EQ.join(', ')}), tempat setiap populasi menjaga populasi lain tetap stabil. Di sana Jacobian-nya ${t(String.raw`\begin{pmatrix} 0 & -1.5 \\ 0.5 & 0 \end{pmatrix}`)}, ${t(String.raw`\lambda = \pm ${f(Math.sqrt(0.75), 3)}i`)}: sebuah pusat, yang tidak bisa dipercaya hanya dari linearisasi.</p>
      <p>Membagi persamaan lalu memisahkan variabel menyelesaikannya. Besaran</p>
      <div class="eq">${tex(String.raw`V = 0.25x - 0.75\ln x + 0.5y - \ln y`)}</div>
      <p>konstan pada setiap solusi, sehingga orbitnya adalah kurva tingkat tertutupnya. Populasi bersiklus selamanya: mangsa melonjak, pemangsa menyusul, mangsa anjlok, pemangsa kelaparan. Di kanan, mangsa (biru) mencapai puncak lebih dulu dan pemangsa (merah) setelahnya.</p>
      <p>Orbit merah dari (3, 4.5) memerlukan ${f(M.LV_PER)} untuk satu putaran; orbit kecil memerlukan ${t(String.raw`2\pi/\sqrt{0.75}`)} ≈ ${f(M.LV_SMALL_PER)}. Dirata-ratakan pada setiap siklus, populasinya sama dengan kesetimbangan (3, 2).</p>`,
    cam: { ...pair('lv', 'lvT', 34), target: [(CENTER.lv[0] + CENTER.lvT[0]) / 2 - 0.6, CENTER.lv[1], 0] }, lit: 'lvRun', look: {}, scene: 'lv',
    fig: "Pemangsa dan mangsa",
  },
  {
    kicker: '7.3', title: "Spesies yang bersaing", sub: "hidup berdampingan atau tersingkir",
    body: `
      <p class="lede">Dua spesies yang memakan makanan sama masing-masing tumbuh secara logistik dan saling berdesakan:</p>
      <div class="eq">${tex(String.raw`\begin{aligned} x' &= x(1 - x - y) \\ y' &= y(0.75 - y - 0.5x) \end{aligned}`)}</div>
      <p>Menetapkan kedua laju sama dengan nol memberi empat kesetimbangan. Jacobian-nya:</p>
      <ul>
        <li>(0, 0): λ = 1, 0.75, sebuah sumber. Populasi kecil bertambah.</li>
        <li>(1, 0) dan (0, 0.75): pelana (λ = −1, 0.25 dan 0.25, −0.75). Salah satu spesies yang sendirian bisa diserbu oleh yang lain.</li>
        <li>(0.5, 0.5): λ = ${f(nodeEv[0], 3)}, ${f(nodeEv[1], 3)}, sebuah <b>simpul stabil</b>.</li>
      </ul>
      <p>Setiap lintasan dengan kedua spesies hadir berakhir di (0.5, 0.5): keduanya <b>hidup berdampingan</b>. Yang merah mulai dengan <i>x</i> dekat daya dukungnya dan sedikit <i>y</i>; <i>y</i> menyerbu dan keduanya menetap bersama.</p>
      <p>Hasilnya bergantung pada seberapa keras tiap spesies menekan yang lain. Di sini salah satu spesies, pada daya dukungnya sendiri, masih menyisakan ruang bagi yang lain untuk menyerbu (kedua titik satu spesies adalah pelana), sehingga keduanya hidup berdampingan. Dengan persaingan yang lebih kuat titik-titik itu menjadi stabil, titik tengah menjadi pelana, dan satu spesies menang, yang mana bergantung pada awalnya: <b>eksklusi kompetitif</b>.</p>`,
    cam: cam('compete', 23, { az: 6 }), lit: 'cEq', look: {}, scene: 'compete',
    fig: "Dua spesies menetap bersama",
  },
  {
    kicker: '7.4', title: "Siklus limit", sub: "orbit tertutup yang terisolasi",
    body: `
      <p class="lede">Osilator van der Pol, mula-mula model rangkaian tabung hampa, memiliki redaman yang berganti tanda:</p>
      <div class="eq">${tex(String.raw`x'' - (1 - x^2)x' + x = 0 \qquad\text{or}\qquad x' = y,\quad y' = (1 - x^2)y - x`)}</div>
      <p>Untuk |<i>x</i>| &lt; 1 redamannya negatif dan memompa energi masuk; untuk |<i>x</i>| &gt; 1 redamannya positif dan menguras energi. Satu-satunya kesetimbangan, titik asal, memiliki ${t(String.raw`J = \begin{pmatrix} 0 & 1 \\ -1 & 1 \end{pmatrix}`)} dan ${t(String.raw`\lambda = \tfrac12 \pm ${f(Math.sqrt(0.75), 3)}i`)}: sebuah sumber spiral.</p>
      <p>Osilasi kecil membesar dan osilasi besar mengecil, sehingga keduanya mendekati satu orbit tertutup di antaranya, <b>siklus limit</b> berwarna biru. Tidak seperti orbit sebuah pusat, ia terisolasi: lintasan di dekatnya berputar spiral menuju ke sana, dari dalam maupun dari luar. Ia mengayunkan <i>x</i> antara ±${f(M.VDP_AMP)} dengan periode ${f(M.VDP_PER)}, apa pun awalnya.</p>
      <p><b>Teorema Poincaré–Bendixson</b> menyatakan bahwa ini satu-satunya hal baru di bidang: lintasan terbatas yang menjauhi kesetimbangan harus mendekati orbit tertutup. Dalam tiga dimensi ada ruang untuk lebih banyak, termasuk kekacauan.</p>`,
    cam: cam('cycle', 23, { az: -6 }), lit: 'limitCycle', look: {}, scene: 'cycle',
    fig: "Siklus limit van der Pol",
  },
];

const run = (tab, key, T, n = ['x', 'y']) => s => { const p = M.pos(tab, M.grow(M.clk(s, key), T)); return [[n[0], f(p[0])], [n[1], f(p[1])]]; };
export const PLATES = {
  pendField: { text: "Pada setiap keadaan (θ, ω) arah geraknya: (ω, −sin θ).", facts: () => [['equilibria', "θ = 0, ±π, ±2π"]] },
  pendFamily: { text: "Lintasan adalah kurva tingkat energi ω²/2 − cos θ: lengkung tertutup di bawah energi 1, kurva yang terus berjalan di atasnya.", facts: () => [["energi yang digambar", M.PEND_E.filter(e => e !== 1).map(e => f(e, 1)).join(', ')]] },
  separatrix: { text: "Energi tepat 1: ω = ±2cos(θ/2). Dibutuhkan waktu tak terhingga untuk mencapai puncak.", facts: () => [["puncak di", "θ = ±π"]] },
  pendEq: { text: "Menggantung ke bawah, θ = 0 dan ±2π: pusat. Seimbang di atas, θ = ±π: pelana.", facts: () => [['stable', 'hanging'], ['unstable', "di atas"]] },
  pendRun: { text: "Dilepas dari 2 rad dalam keadaan diam: energi −cos 2, satu lengkung tertutup.", facts: s => { const p = M.pos(M.PEND_TAB, M.loopT(M.clk(s, 'pend'), M.PEND_PER)); return [['θ', f(p[0])], ['ω', f(p[1])], ['period', f(M.PEND_PER)]]; } },
  pendulum: { text: "Bandulnya sendiri, berayun bersama titik merah.", facts: s => [['θ', f(M.pos(M.PEND_TAB, M.loopT(M.clk(s, 'pend'), M.PEND_PER))[0])]] },
  dField: { text: "Medan teredam: gesekan memiringkan setiap panah ke arah ω = 0.", facts: () => [['damping', '0.5']] },
  dFamily: { text: "Setiap lintasan berputar spiral menuju keadaan diam menggantung, beberapa setelah berputar melewati puncak.", facts: () => [['sinks', "θ = 0, 2π"]] },
  dEq: { text: "Sink spiral di (0, 0) dan (2π, 0); pelana di (π, 0).", facts: () => [["λ di 0", `${f(dRe)} ± ${f(Math.abs(dIm), 3)}i`], ["λ di π", `${f(sU, 3)}, ${f(sS, 3)}`]] },
  dRun: { text: "Dari (0.8, 2.8): sekali melewati puncak, lalu menetap di 2π.", facts: run(M.D_TAB, 'damped', M.D_T, ['θ', 'ω']) },
  lvField: { text: "Mangsa bertambah bila pemangsa di bawah 2; pemangsa bertambah bila mangsa di atas 3.", facts: () => [['equilibrium', '(3, 2)']] },
  lvFamily: { text: "Orbit tertutup di sekitar (3, 2), kurva tingkat V = 0.25x − 0.75 ln x + 0.5y − ln y.", facts: () => [["periode orbit kecil", f(M.LV_SMALL_PER)]] },
  lvEq: { text: "(3, 2): sebuah pusat, kedua populasi stabil. (0, 0): sebuah pelana.", facts: () => [["λ di (3, 2)", `±${f(Math.sqrt(0.75), 3)}i`]] },
  lvRun: { text: "Satu siklus dari (3, 4.5); V tetap sama sepanjang putarannya.", facts: s => { const p = M.pos(M.LV_TAB, M.loopT(M.clk(s, 'lv'), M.LV_PER)); return [['prey', f(p[0])], ['predators', f(p[1])], ['V', f(M.lvV(...p), 3)]]; } },
  lvTime: { text: "Siklus yang sama terhadap waktu: mangsa (biru) naik dan turun lebih dulu, pemangsa (merah) menyusul.", facts: () => [['period', f(M.LV_PER)]] },
  cField: { text: "Medan dua spesies yang bersaing.", facts: () => [['equilibria', '4']] },
  cFamily: { text: "Dengan kedua spesies hadir, setiap lintasan berakhir di (0.5, 0.5).", facts: () => [['outcome', 'coexistence']] },
  cEq: { text: "(0, 0) sebuah sumber; (1, 0) dan (0, 0.75) pelana (kosong); (0.5, 0.5) simpul stabil (terisi).", facts: () => [["λ di (0.5, 0.5)", nodeEv.map(v => f(v, 3)).join(', ')]] },
  cRun: { text: "Dari (1.3, 0.05): y menyerbu dan keduanya menetap di (0.5, 0.5).", facts: run(M.C_TAB, 'compete', M.C_T) },
  vField: { text: "Medan van der Pol: x′ = y, y′ = (1 − x²)y − x.", facts: () => [["λ di 0", `0.50 ± ${f(Math.sqrt(0.75), 3)}i`]] },
  limitCycle: { text: "Siklus limit: satu-satunya orbit tertutup, didekati dari kedua sisi.", facts: () => [['amplitude', f(M.VDP_AMP)], ['period', f(M.VDP_PER)]] },
  vIn: { text: "Dari (0.1, 0), dekat titik asal yang tak stabil: ia berputar spiral keluar menuju siklus.", facts: run(M.VDP_TAB_IN, 'cycle', M.VDP_T) },
  vOut: { text: "Dari (−0.5, 3.4), di luar: ia melilit ke dalam menuju siklus.", facts: run(M.VDP_TAB_OUT, 'cycle', M.VDP_T) },
};
