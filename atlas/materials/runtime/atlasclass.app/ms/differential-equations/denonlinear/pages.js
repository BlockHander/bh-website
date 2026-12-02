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
    kicker: "Bab 7", title: "Sistem tak linear", sub: "keseimbangan, pelinearan dan kitaran",
    body: `
      <p class="lede">Bandul mematuhi ${t(String.raw`\theta'' = -\sin\theta`)} (dengan panjang sama dengan <i>g</i>, dalam sebarang unit). Sebagai sistem, dengan ω = θ′:</p>
      <div class="eq">${tex(String.raw`\theta' = \omega, \qquad \omega' = -\sin\theta`)}</div>
      <p>Sinus menjadikannya <b>tak linear</b>: tiada rumus untuk θ(<i>t</i>) dalam fungsi unsur. Tetapi satah fasa masih menunjukkan segalanya. Darabkan ${t(String.raw`\omega' = -\sin\theta`)} dengan ω dan kamirkan: tenaganya</p>
      <div class="eq">${tex(String.raw`E = \tfrac12\omega^2 - \cos\theta`)}</div>
      <p>malar di sepanjang setiap trajektori, jadi trajektori ialah lengkung arasnya. Ayunan kecil (<i>E</i> &lt; 1) ialah gelung tertutup di sekeliling rehat tergantung. Yang besar (<i>E</i> &gt; 1) melintasi puncak dan terus ke tepi: bandul berputar. Di antaranya, dengan warna biru, ialah <b>separatriks</b> <i>E</i> = 1, ayunan yang hanya sampai ke puncak.</p>
      <p>Dilepaskan dari 2 rad, bandul mengambil masa ${f(M.PEND_PER)} untuk berayun kembali, bukan ${f(M.SMALL_PER)} bagi ayunan kecil: ayunan besar lebih perlahan. Bab ini membaca gambar sedemikian tanpa menyelesaikan: keseimbangan (7.1), pemangsa (7.2), pesaing (7.3) dan kitaran had (7.4).</p>
`,
    cam: cam('pend', 31, { az: 10, el: 8, dx: -2.3 }), lit: 'pendRun', look: {}, scene: 'pend',
    fig: "Bandul dalam satah fasanya",
  },
  {
    kicker: '7.1', title: "Keseimbangan dan pelinearan", sub: "mendekati titik tetap",
    body: `
      <p class="lede">Tambah geseran: ${t(String.raw`\theta'' + 0.5\theta' + \sin\theta = 0`)}. Sistem ${t(String.raw`\theta' = \omega,\ \omega' = -0.5\omega - \sin\theta`)} mempunyai <b>keseimbangan</b>, titik di mana kedua-dua kadar lenyap, pada ω = 0 dan ${t(String.raw`\sin\theta = 0`)}: tergantung ke bawah (θ = 0, 2π) dan seimbang di atas (θ = π).</p>
      <p>Berhampiran keseimbangan, sistem tak linear berkelakuan seperti sistem linear. Gantikan setiap kadar dengan satah tangennya, sebutan Taylor peringkat pertamanya. Matriks terbitan separa ialah <b>Jakobian</b>:</p>
      <div class="eq">${tex(String.raw`J = \begin{pmatrix} \partial_\theta\theta' & \partial_\omega\theta' \\ \partial_\theta\omega' & \partial_\omega\omega' \end{pmatrix} = \begin{pmatrix} 0 & 1 \\ -\cos\theta & -0.5 \end{pmatrix}`)}</div>
      <ul>
        <li>Pada (0, 0): ${t(String.raw`\lambda^2 + 0.5\lambda + 1 = 0`)}, ${t(String.raw`\lambda = ${f(dRe)} \pm ${f(Math.abs(dIm), 3)}i`)}. <b>Sink lingkaran</b>: ayunan susut.</li>
        <li>Pada (π, 0): ${t(String.raw`\lambda^2 + 0.5\lambda - 1 = 0`)}, ${t(String.raw`\lambda = ${f(sU, 3)},\ ${f(sS, 3).replace('−', '-')}`)}. <b>Pelana</b>: seimbang di atas, ia jatuh.</li>
      </ul>
      <p>Jenis linear terbawa apabila nilai eigen mempunyai bahagian nyata bukan sifar (Hartman–Grobman); pusat tidak, kerana sebutan tak linear yang kecil boleh mengubahnya menjadi lingkaran perlahan. Bandul merah diputar sekali melepasi puncak dan menetap pada 2π, satu pusingan kemudian.</p>
`,
    cam: cam('damped', 23, { az: -8 }), lit: 'dEq', look: {}, scene: 'damped',
    fig: "Bandul terlembap",
  },
  {
    kicker: '7.2', title: "Pemangsa dan mangsa", sub: "persamaan Lotka–Volterra",
    body: `
      <p class="lede">Mangsa <i>x</i> membiak apabila bersendirian; pemangsa <i>y</i> pupus apabila bersendirian; pertemuan, pada kadar berkadar dengan <i>xy</i>, memberi makan kepada pemangsa dan merugikan mangsa:</p>
      <div class="eq">${tex(String.raw`\begin{aligned} x' &= x(1 - 0.5y) \\ y' &= y(-0.75 + 0.25x) \end{aligned}`)}</div>
      <p>Keseimbangannya ialah (0, 0), pelana, dan (${M.LV_EQ.join(', ')}), di mana setiap populasi mengekalkan yang lain mantap. Di situ Jakobiannya ialah ${t(String.raw`\begin{pmatrix} 0 & -1.5 \\ 0.5 & 0 \end{pmatrix}`)}, ${t(String.raw`\lambda = \pm ${f(Math.sqrt(0.75), 3)}i`)}: pusat, yang tidak boleh dipercayai oleh pelinearan sahaja.</p>
      <p>Membahagi persamaan dan mengasingkan pemboleh ubah menyelesaikannya. Kuantiti</p>
      <div class="eq">${tex(String.raw`V = 0.25x - 0.75\ln x + 0.5y - \ln y`)}</div>
      <p>malar pada setiap penyelesaian, jadi orbit ialah lengkung aras tertutupnya. Populasi berkitar selama-lamanya: mangsa melonjak, pemangsa mengikut, mangsa runtuh, pemangsa kelaparan. Di sebelah kanan, mangsa (biru) memuncak dahulu dan pemangsa (merah) memuncak selepasnya.</p>
      <p>Orbit merah dari (3, 4.5) mengambil masa ${f(M.LV_PER)} untuk mengelilinginya; orbit kecil mengambil ${t(String.raw`2\pi/\sqrt{0.75}`)} ≈ ${f(M.LV_SMALL_PER)}. Dipurata ke atas sebarang kitaran, populasi sama dengan keseimbangan (3, 2).</p>
`,
    cam: { ...pair('lv', 'lvT', 34), target: [(CENTER.lv[0] + CENTER.lvT[0]) / 2 - 0.6, CENTER.lv[1], 0] }, lit: 'lvRun', look: {}, scene: 'lv',
    fig: "Pemangsa dan mangsa",
  },
  {
    kicker: '7.3', title: "Spesies bersaing", sub: "kewujudan bersama atau pengecualian",
    body: `
      <p class="lede">Dua spesies yang memakan makanan yang sama masing-masing membiak secara logistik dan menyesakkan satu sama lain:</p>
      <div class="eq">${tex(String.raw`\begin{aligned} x' &= x(1 - x - y) \\ y' &= y(0.75 - y - 0.5x) \end{aligned}`)}</div>
      <p>Menetapkan kedua-dua kadar kepada sifar memberikan empat keseimbangan. Jakobiannya:</p>
      <ul>
        <li>(0, 0): λ = 1, 0.75, punca. Populasi kecil membesar.</li>
        <li>(1, 0) dan (0, 0.75): pelana (λ = −1, 0.25 dan 0.25, −0.75). Salah satu spesies sahaja boleh diceroboh oleh yang lain.</li>
        <li>(0.5, 0.5): λ = ${f(nodeEv[0], 3)}, ${f(nodeEv[1], 3)}, <b>nod stabil</b>.</li>
      </ul>
      <p>Setiap trajektori dengan kedua-dua spesies hadir berakhir pada (0.5, 0.5): ia <b>hidup bersama</b>. Yang merah bermula dengan <i>x</i> hampir keupayaan tampungnya dan sedikit <i>y</i>; <i>y</i> menceroboh dan kedua-duanya menetap bersama.</p>
      <p>Hasilnya bergantung pada betapa kuat setiap spesies menekan yang lain. Di sini sama ada spesies, pada keupayaan tampungnya sendiri, masih meninggalkan ruang untuk yang lain menceroboh (kedua-dua titik satu spesies ialah pelana), jadi ia hidup bersama. Dengan persaingan yang lebih kuat titik itu menjadi stabil, titik tengah menjadi pelana, dan satu spesies menang, yang mana satu bergantung pada permulaan: <b>pengecualian persaingan</b>.</p>
`,
    cam: cam('compete', 23, { az: 6 }), lit: 'cEq', look: {}, scene: 'compete',
    fig: "Dua spesies menetap bersama",
  },
  {
    kicker: '7.4', title: "Kitaran had", sub: "orbit tertutup terpencil",
    body: `
      <p class="lede">Pengayun van der Pol, pada mulanya model litar tiub vakum, mempunyai lembapan yang bertukar tanda:</p>
      <div class="eq">${tex(String.raw`x'' - (1 - x^2)x' + x = 0 \qquad\text{or}\qquad x' = y,\quad y' = (1 - x^2)y - x`)}</div>
      <p>Untuk |<i>x</i>| &lt; 1 lembapan negatif dan mengepam tenaga masuk; untuk |<i>x</i>| &gt; 1 ia positif dan mengalirkannya keluar. Satu-satunya keseimbangan, asalan, mempunyai ${t(String.raw`J = \begin{pmatrix} 0 & 1 \\ -1 & 1 \end{pmatrix}`)} dan ${t(String.raw`\lambda = \tfrac12 \pm ${f(Math.sqrt(0.75), 3)}i`)}: punca lingkaran.</p>
      <p>Ayunan kecil membesar dan yang besar mengecil, jadi kedua-duanya menghampiri satu orbit tertutup di antaranya, <b>kitaran had</b> biru. Tidak seperti orbit pusat, ia terpencil: trajektori berhampiran berpusar ke arahnya, dari dalam dan dari luar. Ia mengayunkan <i>x</i> antara ±${f(M.VDP_AMP)} dengan tempoh ${f(M.VDP_PER)}, apa pun permulaannya.</p>
      <p><b>Teorem Poincaré–Bendixson</b> menyatakan ini satu-satunya perkara baharu dalam satah: trajektori terbatas yang menjauhi keseimbangan mesti menghampiri orbit tertutup. Dalam tiga dimensi terdapat ruang untuk lebih banyak lagi, termasuk kekacauan.</p>
`,
    cam: cam('cycle', 23, { az: -6 }), lit: 'limitCycle', look: {}, scene: 'cycle',
    fig: "Kitaran had van der Pol",
  },
];

const run = (tab, key, T, n = ['x', 'y']) => s => { const p = M.pos(tab, M.grow(M.clk(s, key), T)); return [[n[0], f(p[0])], [n[1], f(p[1])]]; };
export const PLATES = {
  pendField: { text: "Pada setiap keadaan (θ, ω) arah ia bergerak: (ω, −sin θ).", facts: () => [['equilibria', "θ = 0, ±π, ±2π"]] },
  pendFamily: { text: "Trajektori ialah lengkung aras tenaga ω²/2 − cos θ: gelung tertutup di bawah tenaga 1, lengkung terbuka di atasnya.", facts: () => [["tenaga dilukis", M.PEND_E.filter(e => e !== 1).map(e => f(e, 1)).join(', ')]] },
  separatrix: { text: "Tenaga tepat 1: ω = ±2cos(θ/2). Ia mengambil masa selama-lamanya untuk sampai ke puncak.", facts: () => [["puncak pada", "θ = ±π"]] },
  pendEq: { text: "Tergantung ke bawah, θ = 0 dan ±2π: pusat. Seimbang di atas, θ = ±π: pelana.", facts: () => [['stable', 'hanging'], ['unstable', "di atas"]] },
  pendRun: { text: "Dilepaskan dari 2 rad pada rehat: tenaga −cos 2, satu gelung tertutup.", facts: s => { const p = M.pos(M.PEND_TAB, M.loopT(M.clk(s, 'pend'), M.PEND_PER)); return [['θ', f(p[0])], ['ω', f(p[1])], ['period', f(M.PEND_PER)]]; } },
  pendulum: { text: "Bandul itu sendiri, berayun bersama titik merah.", facts: s => [['θ', f(M.pos(M.PEND_TAB, M.loopT(M.clk(s, 'pend'), M.PEND_PER))[0])]] },
  dField: { text: "Medan terlembap: geseran mencondongkan setiap anak panah ke arah ω = 0.", facts: () => [['damping', '0.5']] },
  dFamily: { text: "Setiap trajektori berpusar ke rehat tergantung, sesetengahnya selepas berputar melepasi puncak.", facts: () => [['sinks', "θ = 0, 2π"]] },
  dEq: { text: "Sink lingkaran pada (0, 0) dan (2π, 0); pelana pada (π, 0).", facts: () => [["λ pada 0", `${f(dRe)} ± ${f(Math.abs(dIm), 3)}i`], ["λ pada π", `${f(sU, 3)}, ${f(sS, 3)}`]] },
  dRun: { text: "Dari (0.8, 2.8): melepasi puncak sekali, kemudian menetap pada 2π.", facts: run(M.D_TAB, 'damped', M.D_T, ['θ', 'ω']) },
  lvField: { text: "Mangsa bertambah apabila pemangsa di bawah 2; pemangsa bertambah apabila mangsa di atas 3.", facts: () => [['equilibrium', '(3, 2)']] },
  lvFamily: { text: "Orbit tertutup di sekeliling (3, 2), lengkung aras V = 0.25x − 0.75 ln x + 0.5y − ln y.", facts: () => [["tempoh orbit kecil", f(M.LV_SMALL_PER)]] },
  lvEq: { text: "(3, 2): pusat, kedua-dua populasi mantap. (0, 0): pelana.", facts: () => [["λ pada (3, 2)", `±${f(Math.sqrt(0.75), 3)}i`]] },
  lvRun: { text: "Satu kitaran dari (3, 4.5); V kekal sama sepanjang jalan.", facts: s => { const p = M.pos(M.LV_TAB, M.loopT(M.clk(s, 'lv'), M.LV_PER)); return [['prey', f(p[0])], ['predators', f(p[1])], ['V', f(M.lvV(...p), 3)]]; } },
  lvTime: { text: "Kitaran yang sama terhadap masa: mangsa (biru) naik dan turun dahulu, pemangsa (merah) mengikut.", facts: () => [['period', f(M.LV_PER)]] },
  cField: { text: "Medan dua spesies bersaing.", facts: () => [['equilibria', '4']] },
  cFamily: { text: "Dengan kedua-dua spesies hadir, setiap trajektori berakhir pada (0.5, 0.5).", facts: () => [['outcome', 'coexistence']] },
  cEq: { text: "(0, 0) punca; (1, 0) dan (0, 0.75) pelana (kosong); (0.5, 0.5) nod stabil (penuh).", facts: () => [["λ pada (0.5, 0.5)", nodeEv.map(v => f(v, 3)).join(', ')]] },
  cRun: { text: "Dari (1.3, 0.05): y menceroboh dan kedua-duanya menetap pada (0.5, 0.5).", facts: run(M.C_TAB, 'compete', M.C_T) },
  vField: { text: "Medan van der Pol: x′ = y, y′ = (1 − x²)y − x.", facts: () => [["λ pada 0", `0.50 ± ${f(Math.sqrt(0.75), 3)}i`]] },
  limitCycle: { text: "Kitaran had: satu orbit tertutup, dihampiri dari kedua-dua sisi.", facts: () => [['amplitude', f(M.VDP_AMP)], ['period', f(M.VDP_PER)]] },
  vIn: { text: "Dari (0.1, 0), berhampiran asalan tak stabil: ia berpusar keluar ke atas kitaran.", facts: run(M.VDP_TAB_IN, 'cycle', M.VDP_T) },
  vOut: { text: "Dari (−0.5, 3.4), di luar: ia berpusar masuk ke atas kitaran.", facts: run(M.VDP_TAB_OUT, 'cycle', M.VDP_T) },
};
