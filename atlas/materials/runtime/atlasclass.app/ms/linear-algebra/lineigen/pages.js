// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every number comes from model.js.
import * as M from './model.js';
import { SPOT } from './world.js';
import { tex } from '../engine/tex.js';

const g = (x, n = 2) => { const r = +x.toFixed(n); return (r < 0 ? '−' : '') + Math.abs(r); };
const n = (x, d = 3) => String(+x.toFixed(d) || 0);
const NL = String.raw` \\ `;
const mt = A => String.raw`\begin{bmatrix} ${A.map(r => r.map(x => n(x)).join(' & ')).join(NL)} \end{bmatrix}`;
const cv = v => String.raw`\begin{bmatrix} ${v.map(x => n(x)).join(NL)} \end{bmatrix}`;
const fr = x => { for (const d of [1, 2, 3, 6]) { const k = Math.round(x * d); if (Math.abs(k / d - x) < 1e-9) return d === 1 ? `${k}` : String.raw`${k < 0 ? '-' : ''}\tfrac{${Math.abs(k)}}{${d}}`; } return n(x); };
const mf = A => String.raw`\begin{bmatrix} ${A.map(r => r.map(fr).join(' & ')).join(NL)} \end{bmatrix}`;
const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 3 } = {}) => ({ target: [SPOT[k][0] + dx, SPOT[k][1] + dy, 0], az, el, dist: dist * 1.38 });
const P = (k, s) => M.phase(k, s);
const ang = v => `⟨${v.map(x => g(x)).join(', ')}⟩`;
const A = M.A;

export const PAGES = [
  {
    kicker: "Bab 5", title: "Nilai eigen dan vektor eigen", sub: "arah yang hanya diregangkan oleh matriks",
    body: `
      <p class="lede">Hantar vektor <b>x</b> satu pusingan mengelilingi bulatan unit dan perhatikan ${tex.inline(String.raw`A\mathbf{x}`)} bagi ${tex.inline(String.raw`A = ${mt(A)}`)}. Imejnya bergerak mengelilingi sebuah elips, dan hampir sentiasa menuju arah yang berbeza daripada <b>x</b>: matriks memutarkannya.</p>
      <p>Hampir sentiasa. Sepanjang ${tex.inline(String.raw`\langle 1, 1\rangle`)}, ${tex.inline(String.raw`A\mathbf{x}`)} menuju arah yang sama dengan <b>x</b>, lima kali ganda panjangnya; sepanjang ${tex.inline(String.raw`\langle 1, -2\rangle`)}, dua kali ganda panjangnya. Arah-arah itu ialah <b>vektor eigen</b> matriks tersebut (bahasa Jerman <i>eigen</i>, "sendiri"), dan 5 serta 2 ialah <b>nilai eigen</b>nya.</p>
      <p>Dalam arah-arah itu, matriks yang rumit bertindak seperti pendaraban biasa dengan satu nombor. Ini memudahkan kuasa, jadi nilai eigen menentukan ke mana proses berulang berakhir: populasi, getaran, cuaca, kedudukan halaman web.</p>`,
    cam: cam('open', 12.5, { az: 4, dy: 0.2 }), lit: 'oX', look: {}, scene: 'open',
    fig: "Ax sejajar dengan x hanya pada garis biru",
  },
  {
    kicker: '5.1', title: "Vektor eigen dan nilai eigen", sub: "Ax = λx",
    body: `
      <p class="lede"><b>Vektor eigen</b> bagi matriks <i>n</i> × <i>n</i> <i>A</i> ialah vektor <b>bukan sifar</b> <b>x</b> dengan ${tex.inline(String.raw`A\mathbf{x} = \lambda\mathbf{x}`)} bagi suatu skalar λ, dan λ itu ialah <b>nilai eigen</b> <i>A</i>. (Vektor sifar dikecualikan, kerana ${tex.inline(String.raw`A\mathbf{0} = \lambda\mathbf{0}`)} bagi setiap λ.)</p>
      <p>Menyemak hanya memerlukan satu pendaraban:</p>
      <div class="eq">${tex(String.raw`${mt(A)}${cv(M.V1)} = ${cv(M.app(A, M.V1))} = ${M.L1}${cv(M.V1)}, \qquad ${mt(A)}${cv(M.V2)} = ${cv(M.app(A, M.V2))} = ${M.L2}${cv(M.V2)}`)}</div>
      <p>Mencari vektor eigen bagi λ yang diketahui bermaksud menyelesaikan ${tex.inline(String.raw`(A - \lambda I)\mathbf{x} = \mathbf{0}`)}. Bagi λ = 5, ${tex.inline(String.raw`A - 5I = ${mt(M.minusL(5))}`)}, yang kedua-dua barisnya menyatakan ${tex.inline("x_1 = x_2")}. Penyelesaiannya membentuk ruang nul bagi ${tex.inline("A - \\lambda I")}, satu subruang yang dipanggil <b>ruang eigen</b> bagi λ: di sini ialah garis melalui ${tex.inline(String.raw`\langle 1, 1\rangle`)}.</p>
      <p>Rajah membawa dua belas vektor daripada <b>x</b> ke arah <i>A</i><b>x</b>. Sepuluh daripadanya berpusing apabila memanjang; empat yang berada pada garis biru hanya meregang. Dan λ = 0 ialah nilai eigen tepat apabila ${tex.inline(String.raw`A\mathbf{x} = \mathbf{0}`)} mempunyai penyelesaian bukan sifar, iaitu apabila <i>A</i> tidak boleh disongsangkan.</p>
      <p>Vektor eigen bagi nilai eigen yang berbeza sentiasa tak bersandar linear. Bagi matriks <b>segi tiga</b>, nilai eigen ialah unsur pepenjuru.</p>`,
    cam: cam('eig', 12.5, { az: 4, dy: 0.2 }), lit: 'eVecs', look: {}, scene: 'eig',
    fig: "Kebanyakan vektor berputar; vektor eigen hanya meregang",
  },
  {
    kicker: '5.2', title: "Persamaan cirian", sub: "det(A − λI) = 0",
    body: `
      <p class="lede">λ ialah nilai eigen tepat apabila ${tex.inline(String.raw`(A - \lambda I)\mathbf{x} = \mathbf{0}`)} mempunyai penyelesaian bukan sifar, iaitu tepat apabila ${tex.inline("A - \\lambda I")} tidak boleh disongsangkan:</p>
      <div class="eq">${tex(String.raw`\det(A - \lambda I) = 0`)}</div>
      <p>Ini ialah <b>persamaan cirian</b>. Bagi matriks kita,</p>
      <div class="eq">${tex(String.raw`\det\begin{bmatrix} 4 - \lambda & 1 \\ 2 & 3 - \lambda \end{bmatrix} = (4 - \lambda)(3 - \lambda) - 2 = \lambda^2 - ${M.TR}\lambda + ${M.DET} = (\lambda - ${M.L2})(\lambda - ${M.L1})`)}</div>
      <p>jadi nilai eigen ialah ${M.L2} dan ${M.L1}. Rajah menggelongsorkan λ daripada 0 ke ${M.LMAX}. Di sebelah kiri, lajur ${tex.inline("A - \\lambda I")} merentangkan segi empat selari berluas bertanda ${tex.inline('p(\\lambda)')}; di sebelah kanan, ${tex.inline('p(\\lambda)')} dilukis grafnya. Pada λ = ${M.L2} dan λ = ${M.L1}, segi empat selari itu runtuh menjadi satu tembereng dan graf memotong sifar.</p>
      <p>Bagi matriks 2 × 2, ${tex.inline(String.raw`p(\lambda) = \lambda^2 - (\operatorname{tr} A)\lambda + \det A`)}, dengan <b>surih</b> tr <i>A</i> ialah hasil tambah pepenjuru: nilai eigen berjumlah surih (${M.L2} + ${M.L1} = ${M.TR}) dan hasil darabnya ialah penentu (${M.L2} × ${M.L1} = ${M.DET}). Matriks <i>n</i> × <i>n</i> mempunyai polinomial berdarjah <i>n</i>, maka paling banyak <i>n</i> nilai eigen; punca yang berulang dikira mengikut <b>kepelbagaian</b>nya.</p>
      <p>Dua matriks adalah <b>serupa</b> jika ${tex.inline("B = P^{-1}AP")} bagi suatu <i>P</i> yang boleh disongsangkan. Matriks serupa mempunyai polinomial cirian yang sama, maka nilai eigen yang sama.</p>`,
    cam: cam('char', 20, { az: 3, dx: 0.35, dy: 0.2 }), lit: 'cPar', look: {}, scene: 'char',
    fig: "Luas det(A − λI) ialah 0 pada λ = 2 dan 5",
  },
  {
    kicker: '5.3', title: "Pepenjuruan", sub: "A = PDP⁻¹",
    body: `
      <p class="lede">Jika matriks <i>n</i> × <i>n</i> mempunyai <i>n</i> vektor eigen yang tak bersandar, letakkannya dalam lajur <i>P</i> dan nilai eigen, dengan susunan yang sama, pada pepenjuru <i>D</i>. Maka ${tex.inline("AP = PD")}, lajur demi lajur, jadi</p>
      <div class="eq">${tex(String.raw`A = PDP^{-1}: \quad ${mt(A)} = ${mt(M.P)}${mt(M.D)}${mf(M.PI)}`)}</div>
      <p>Baca dari kanan ke kiri: ${tex.inline('P^{-1}')} mencari koordinat sesuatu vektor dalam asas vektor eigen, <i>D</i> meregangkan setiap koordinat mengikut nilai eigennya, dan <i>P</i> menukar hasilnya kembali kepada koordinat piawai. Dalam rajah, sel pada ${tex.inline(String.raw`\tfrac12\mathbf{v}_1`)} dan ${tex.inline(String.raw`\tfrac12\mathbf{v}_2`)} diregangkan ${M.L1} kali dalam satu arah dan ${M.L2} kali dalam arah yang lain, dan tidak pernah diricih: dalam asas vektor eigen, <i>A</i> ialah matriks pepenjuru.</p>
      <p>Faedahnya ialah kuasa. ${tex.inline("A^2 = PDP^{-1}PDP^{-1} = PD^2P^{-1}")}, dan secara amnya</p>
      <div class="eq">${tex(String.raw`A^k = PD^kP^{-1}, \qquad D^k = \begin{bmatrix} ${M.L1}^k & 0 \\ 0 & ${M.L2}^k \end{bmatrix}`)}</div>
      <p>jadi ${tex.inline('A^{10}')} hanya memerlukan dua hasil darab matriks, bukan sembilan. Matriks <i>n</i> × <i>n</i> dengan <i>n</i> nilai eigen yang berbeza sentiasa boleh dipepenjurukan. Yang mempunyai nilai eigen berulang mungkin tidak boleh: ${tex.inline(String.raw`\begin{bmatrix} 1 & 1 \\ 0 & 1 \end{bmatrix}`)} mempunyai λ = 1 dua kali tetapi hanya satu vektor eigen yang tak bersandar, jadi ia tidak boleh dipepenjurukan.</p>`,
    cam: cam('diag', 12, { az: 4, dy: 0.2 }), lit: 'dCell', look: {}, scene: 'diag',
    fig: "Dalam asas vektor eigen, A hanya meregang: 5 dan 2",
  },
  {
    kicker: '5.4', title: "Nilai eigen kompleks", sub: "putaran, dalam penyamaran",
    body: `
      <p class="lede">Putaran pada satah tidak meninggalkan sebarang arah yang tetap, jadi ia tidak mempunyai vektor eigen nyata. Persamaan ciriannya mempunyai punca kompleks. Kes tipikalnya ialah</p>
      <div class="eq">${tex(String.raw`C = \begin{bmatrix} a & -b \\ b & a \end{bmatrix}, \qquad \lambda = a \pm bi`)}</div>
      <p>kerana ${tex.inline(String.raw`\det(C - \lambda I) = (a - \lambda)^2 + b^2`)}, yang bernilai 0 apabila ${tex.inline(String.raw`a - \lambda = \pm bi`)}. Tulis ${tex.inline(String.raw`r = |\lambda| = \sqrt{a^2 + b^2}`)} dan φ sebagai sudut titik (<i>a</i>, <i>b</i>): maka <i>C</i> ialah putaran sebanyak φ diikuti penskalaan sebanyak <i>r</i>.</p>
      <p>Rajah mengambil ${tex.inline(String.raw`C = ${mt(M.C)}`)}, dengan ${tex.inline(`\\lambda = ${M.CA} \\pm ${M.CB}i`)}, ${tex.inline(String.raw`r = \sqrt{0.89} \approx ${M.CR.toFixed(3)}`)} dan ${tex.inline(String.raw`\varphi = \arctan(0.5/0.8) \approx ${M.CPHI.toFixed(0)}^\circ`)}. Bermula daripada ${tex.inline(String.raw`\mathbf{x}_0 = ${cv(M.X0)}`)}, setiap langkah memutar ${M.CPHI.toFixed(0)}° dan mengecilkan sebanyak ${M.CR.toFixed(3)}: titik-titik itu berlingkar menuju asalan. Selepas ${M.STEPS} langkah, panjangnya ialah ${tex.inline(String.raw`3(${M.CR.toFixed(3)})^{${M.STEPS}} \approx ${M.norm(M.ORBIT.at(-1)).toFixed(2)}`)}.</p>
      <p>Itulah gambaran umum bagi matriks 2 × 2 nyata yang mempunyai nilai eigen kompleks: dalam asas yang sesuai, ia ialah putaran-penskalaan. Dengan ${tex.inline("|\\lambda| < 1")} kuasanya berlingkar ke dalam, dengan ${tex.inline("|\\lambda| > 1")} berlingkar ke luar, dan dengan ${tex.inline("|\\lambda| = 1")} ia berputar selama-lamanya pada lengkung tertutup. Nilai eigen kompleks bagi matriks nyata sentiasa muncul sebagai pasangan konjugat.</p>`,
    cam: cam('cplx', 12, { az: 4, dy: 0.2 }), lit: 'xOrbit', look: {}, scene: 'cplx',
    fig: "Putar 32°, kecil kepada 0.943: satu lingkaran",
  },
  {
    kicker: '5.5', title: "Sistem dinamik diskret", sub: "tempat langkah berulang menetap",
    body: `
      <p class="lede"><b>Sistem dinamik diskret</b> ialah ${tex.inline(String.raw`\mathbf{x}_{k+1} = A\mathbf{x}_k`)}: keadaan selepas setiap langkah ialah matriks darab keadaan sebelumnya. Jika ${tex.inline(String.raw`\mathbf{x}_0 = c_1\mathbf{v}_1 + c_2\mathbf{v}_2`)} dalam asas vektor eigen, maka</p>
      <div class="eq">${tex(String.raw`\mathbf{x}_k = c_1\lambda_1^k\mathbf{v}_1 + c_2\lambda_2^k\mathbf{v}_2`)}</div>
      <p>jadi dalam jangka panjang nilai eigen terbesar menang, dan vektor eigennya ialah arah yang dituju oleh sistem itu.</p>
      <p><b>Rantai Markov</b> ialah versi kebarangkalian. Katakan hari cerah diikuti hari cerah dengan kebarangkalian 0.9, dan hari hujan diikuti hari cerah dengan kebarangkalian 0.5 (nombor andaian). Dengan keadaan ${tex.inline(String.raw`\mathbf{x} = \langle \text{sunny}, \text{rainy}\rangle`)},</p>
      <div class="eq">${tex(String.raw`P = ${mt(M.MK)}, \qquad \mathbf{x}_{k+1} = P\mathbf{x}_k`)}</div>
      <p>Setiap lajur <b>matriks stokastik</b> seperti <i>P</i> ialah vektor kebarangkalian, jadi λ = 1 sentiasa nilai eigen. Vektor eigennya, yang diskalakan supaya berjumlah 1, ialah <b>keadaan mantap</b>: ${tex.inline(String.raw`P\mathbf{q} = \mathbf{q}`)} memberikan ${tex.inline("0.1q_1 = 0.5q_2")}, maka ${tex.inline(String.raw`\mathbf{q} = \langle \tfrac56, \tfrac16\rangle`)}. Nilai eigen yang satu lagi ialah ${tex.inline(`\\operatorname{tr} P - 1 = ${g(M.L_2)}`)}, jadi bermula daripada hari hujan, jurang ke <b>q</b> mengecil dengan faktor 0.4 setiap hari: ${tex.inline(String.raw`\langle 0, 1\rangle \to \langle 0.5, 0.5\rangle \to \langle 0.7, 0.3\rangle \to \langle 0.78, 0.22\rangle \to \cdots`)}. Dalam jangka panjang, 5 hari daripada 6 hari adalah cerah, walau bagaimanapun keadaan hari ini.</p>
      <p>Kedudukan halaman web yang asal oleh Google, <b>PageRank</b> (Brin dan Page, 1998), ialah keadaan mantap sebuah rantai Markov: seorang peselancar khayalan yang biasanya mengikut pautan rawak dari halaman semasa dan sekali-sekala melompat ke halaman rawak. Kedudukan sesebuah halaman ialah bahagian masa jangka panjang yang dihabiskan peselancar di situ.</p>`,
    cam: cam('markov', 13.5, { az: 4, dy: 0.2 }), lit: 'mNow', look: {}, scene: 'markov',
    fig: "Daripada hari hujan, ramalan menetap pada ⟨5/6, 1/6⟩",
  },
];

export const PLATES = {
  oCircle: { text: "Bulatan unit (kelabu) dan imejnya di bawah A (merah): sebuah elips. Paksi panjangnya tidak sepanjang mana-mana vektor eigen.", facts: () => [['A', '[[4, 1], [2, 3]]']] },
  oEig: { text: "Garis melalui ⟨1, 1⟩ dan ⟨1, −2⟩. Apabila x berada pada salah satunya, Ax juga berada padanya.", facts: () => [["sepanjang ⟨1, 1⟩", "Ax = 5x"], ["sepanjang ⟨1, −2⟩", "Ax = 2x"]] },
  oX: { text: "x pada bulatan unit (hitam) dan Ax (merah). Sudut antara keduanya ialah 0 hanya pada arah eigen.", facts: s => { const x = M.circ(P('open', s)); return [['x', ang(x)], ["Ax", ang(M.app(A, x))], ['turn', `${g(M.turn(x), 1)}°`]]; } },
  eLines: { text: "Ruang eigen: Nul(A − 5I), garis melalui ⟨1, 1⟩, dan Nul(A − 2I), garis melalui ⟨1, −2⟩.", facts: () => [["λ = 5", "Span{⟨1, 1⟩}"], ["λ = 2", "Span{⟨1, −2⟩}"]] },
  eFan: { text: "Dua belas vektor unit, berjarak 30°, dibawa sebahagian jalan ke Av dan kembali. Di luar garis eigen, setiap satu berputar.", facts: s => [["matriks kini", JSON.stringify(M.eigAt(P('eig', s)).map(r => r.map(x => +x.toFixed(2))))]] },
  eVecs: { text: "Empat vektor eigen unit, ±⟨1, 1⟩/√2 dan ±⟨1, −2⟩/√5. Ia kekal pada garisnya, diregangkan sebanyak 5 dan 2.", facts: () => [['λ₁', `${M.L1}`], ['λ₂', `${M.L2}`]] },
  cPar: { text: "Segi empat selari pada lajur A − λI = [[4 − λ, 1], [2, 3 − λ]]. Luas bertandanya ialah (4 − λ)(3 − λ) − 2.", facts: s => { const l = M.lamAt(P('char', s)); return [['λ', g(l)], ['area', g(M.charP(l))]]; } },
  cGraph: { text: "p(λ) = λ² − 7λ + 10 = (λ − 2)(λ − 5). Puncanya ialah nilai eigen.", facts: () => [['trace', `${M.TR}`], ['det', `${M.DET}`], ['roots', '2, 5']] },
  cLam: { text: "Titik (λ, p(λ)), dengan punca ditandakan berwarna biru.", facts: s => { const l = M.lamAt(P('char', s)); return [['λ', g(l)], ['p(λ)', g(M.charP(l))]]; } },
  dLines: { text: "Garis melalui v₁ = ⟨1, 1⟩ dan v₂ = ⟨1, −2⟩: lajur P.", facts: () => [['P', '[[1, 1], [1, −2]]']] },
  dCell: { text: "Sel pada ½v₁ dan ½v₂ (kelabu) dan imejnya di bawah matriks pada ketika ini (merah). Ia meregang sepanjang garis dan tidak pernah diricih.", facts: s => { const B = M.diagAt(P('diag', s)), r1 = M.app(B, M.V1)[0] / M.V1[0], r2 = M.app(B, M.V2)[0] / M.V2[0]; return [["regangan sepanjang v₁", g(r1)], ["regangan sepanjang v₂", g(r2)]]; } },
  dVecs: { text: "v₁ dan v₂, dibahagi dua, dibawa oleh A: Av₁ = 5v₁, Av₂ = 2v₂.", facts: () => [['D', 'diag(5, 2)']] },
  xOrbit: { text: "Orbit x₀ = ⟨3, 0⟩ di bawah C = [[0.8, −0.5], [0.5, 0.8]]: lingkaran menuju asalan.", facts: s => { const k = M.orbitAt(P('cplx', s)); return [['step', `${k}`], ['length', g(M.norm(M.ORBIT[k]), 3)]]; } },
  xNow: { text: "Cᵏx₀. Setiap langkah mendarabkan panjangnya dengan |λ| = √0.89 ≈ 0.943 dan memutarkannya kira-kira 32°.", facts: s => { const k = M.orbitAt(P('cplx', s)); return [['k', `${k}`], ['Cᵏx₀', ang(M.ORBIT[k])]]; } },
  mLine: { text: "Setiap vektor kebarangkalian ⟨cerah, hujan⟩, unsur ≥ 0 yang berjumlah 1. P mengekalkan keadaan pada tembereng ini.", facts: () => [['P', '[[0.9, 0.5], [0.1, 0.5]]']] },
  mSteady: { text: "q = ⟨5/6, 1/6⟩: vektor eigen P bagi λ = 1, diskalakan supaya berjumlah 1. Pq = q.", facts: () => [['q', '⟨0.833, 0.167⟩']] },
  mDays: { text: "x₀ = ⟨0, 1⟩ (hujan hari ini) dan ramalan xₖ = Pᵏx₀ yang menyusul.", facts: s => { const k = M.dayAt(P('markov', s)); return [['day', `${k}`], ['state', ang(M.STATES[k])]]; } },
  mNow: { text: "Ramalan hari ini xₖ. Jaraknya ke q ialah 0.4ᵏ kali jarak hari pertama.", facts: s => { const k = M.dayAt(P('markov', s)), x = M.STATES[k]; return [['day', `${k}`], ['P(sunny)', g(x[0], 3)], ["jurang ke q", g(M.norm(M.sub(x, M.Q)), 4)]]; } },
};
