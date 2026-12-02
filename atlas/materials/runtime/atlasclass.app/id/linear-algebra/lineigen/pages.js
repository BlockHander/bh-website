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
    kicker: "Bab 5", title: "Nilai eigen dan vektor eigen", sub: "arah-arah yang hanya diregangkan oleh matriks",
    body: `
      <p class="lede">Kirim sebuah vektor <b>x</b> satu putaran mengelilingi lingkaran satuan dan amati ${tex.inline(String.raw`A\mathbf{x}`)} untuk ${tex.inline(String.raw`A = ${mt(A)}`)}. Bayangannya bergerak mengelilingi sebuah elips, dan hampir selalu menunjuk ke arah yang berbeda dari <b>x</b>: matriks memutarnya.</p>
      <p>Hampir selalu. Sepanjang ${tex.inline(String.raw`\langle 1, 1\rangle`)}, ${tex.inline(String.raw`A\mathbf{x}`)} menunjuk ke arah yang sama dengan <b>x</b>, dengan panjang lima kali lipat; sepanjang ${tex.inline(String.raw`\langle 1, -2\rangle`)}, dua kali lipat. Arah-arah itu adalah <b>vektor eigen</b> matriks (bahasa Jerman <i>eigen</i>, "milik sendiri"), dan 5 dan 2 adalah <b>nilai eigen</b>-nya.</p>
      <p>Pada arah-arah itu, matriks yang rumit bekerja seperti perkalian biasa dengan sebuah bilangan. Itu membuat perpangkatan menjadi mudah, sehingga nilai eigen menentukan ke mana proses yang berulang berakhir: populasi, getaran, cuaca, peringkat halaman web.</p>`,
    cam: cam('open', 12.5, { az: 4, dy: 0.2 }), lit: 'oX', look: {}, scene: 'open',
    fig: "Ax sejajar dengan x hanya pada garis-garis biru",
  },
  {
    kicker: '5.1', title: "Vektor eigen dan nilai eigen", sub: "Ax = λx",
    body: `
      <p class="lede"><b>Vektor eigen</b> dari matriks <i>A</i> berukuran <i>n</i> × <i>n</i> adalah vektor <b>tak nol</b> <b>x</b> dengan ${tex.inline(String.raw`A\mathbf{x} = \lambda\mathbf{x}`)} untuk suatu skalar λ, yang kemudian disebut <b>nilai eigen</b> dari <i>A</i>. (Vektor nol dikecualikan, karena ${tex.inline(String.raw`A\mathbf{0} = \lambda\mathbf{0}`)} untuk setiap λ.)</p>
      <p>Memeriksanya cukup dengan satu perkalian:</p>
      <div class="eq">${tex(String.raw`${mt(A)}${cv(M.V1)} = ${cv(M.app(A, M.V1))} = ${M.L1}${cv(M.V1)}, \qquad ${mt(A)}${cv(M.V2)} = ${cv(M.app(A, M.V2))} = ${M.L2}${cv(M.V2)}`)}</div>
      <p>Mencari vektor eigen untuk λ yang diketahui berarti menyelesaikan ${tex.inline(String.raw`(A - \lambda I)\mathbf{x} = \mathbf{0}`)}. Untuk λ = 5, ${tex.inline(String.raw`A - 5I = ${mt(M.minusL(5))}`)}, yang kedua barisnya menyatakan ${tex.inline("x_1 = x_2")}. Penyelesaiannya membentuk ruang nol dari ${tex.inline("A - \\lambda I")}, sebuah subruang yang disebut <b>ruang eigen</b> untuk λ: di sini berupa garis melalui ${tex.inline(String.raw`\langle 1, 1\rangle`)}.</p>
      <p>Gambar membawa dua belas vektor dari <b>x</b> menuju <i>A</i><b>x</b>. Sepuluh di antaranya berputar sambil memanjang; keempat vektor pada garis biru hanya memanjang. Dan λ = 0 adalah nilai eigen tepat ketika ${tex.inline(String.raw`A\mathbf{x} = \mathbf{0}`)} memiliki penyelesaian tak nol, yaitu ketika <i>A</i> tidak dapat dibalik.</p>
      <p>Vektor eigen untuk nilai eigen yang berbeda selalu bebas linear. Untuk matriks <b>segitiga</b>, nilai eigennya adalah komponen-komponen diagonalnya.</p>`,
    cam: cam('eig', 12.5, { az: 4, dy: 0.2 }), lit: 'eVecs', look: {}, scene: 'eig',
    fig: "Kebanyakan vektor berputar; vektor eigen hanya meregang",
  },
  {
    kicker: '5.2', title: "Persamaan karakteristik", sub: "det(A − λI) = 0",
    body: `
      <p class="lede">λ adalah nilai eigen tepat ketika ${tex.inline(String.raw`(A - \lambda I)\mathbf{x} = \mathbf{0}`)} memiliki penyelesaian tak nol, yang terjadi tepat ketika ${tex.inline("A - \\lambda I")} tidak dapat dibalik:</p>
      <div class="eq">${tex(String.raw`\det(A - \lambda I) = 0`)}</div>
      <p>Ini adalah <b>persamaan karakteristik</b>. Untuk matriks kita,</p>
      <div class="eq">${tex(String.raw`\det\begin{bmatrix} 4 - \lambda & 1 \\ 2 & 3 - \lambda \end{bmatrix} = (4 - \lambda)(3 - \lambda) - 2 = \lambda^2 - ${M.TR}\lambda + ${M.DET} = (\lambda - ${M.L2})(\lambda - ${M.L1})`)}</div>
      <p>jadi nilai eigennya adalah ${M.L2} dan ${M.L1}. Gambar menggeser λ dari 0 ke ${M.LMAX}. Di sebelah kiri, kolom-kolom ${tex.inline("A - \\lambda I")} merentang jajargenjang dengan luas bertanda ${tex.inline('p(\\lambda)')}; di sebelah kanan, ${tex.inline('p(\\lambda)')} digambarkan grafiknya. Pada λ = ${M.L2} dan λ = ${M.L1}, jajargenjang runtuh menjadi ruas garis dan grafik memotong nol.</p>
      <p>Untuk matriks 2 × 2, ${tex.inline(String.raw`p(\lambda) = \lambda^2 - (\operatorname{tr} A)\lambda + \det A`)}, dengan <b>trace</b> tr <i>A</i> adalah jumlah diagonal: nilai-nilai eigen berjumlah trace (${M.L2} + ${M.L1} = ${M.TR}) dan hasil kalinya adalah determinan (${M.L2} × ${M.L1} = ${M.DET}). Matriks <i>n</i> × <i>n</i> memiliki polinomial berderajat <i>n</i>, sehingga paling banyak <i>n</i> nilai eigen; akar yang berulang dihitung sesuai <b>multiplisitas</b>-nya.</p>
      <p>Dua matriks <b>similar</b> (sebangun) jika ${tex.inline("B = P^{-1}AP")} untuk suatu <i>P</i> yang dapat dibalik. Matriks yang similar memiliki polinomial karakteristik yang sama, sehingga nilai eigennya sama.</p>`,
    cam: cam('char', 20, { az: 3, dx: 0.35, dy: 0.2 }), lit: 'cPar', look: {}, scene: 'char',
    fig: "Luas det(A − λI) bernilai 0 pada λ = 2 dan 5",
  },
  {
    kicker: '5.3', title: "Diagonalisasi", sub: "A = PDP⁻¹",
    body: `
      <p class="lede">Jika matriks <i>n</i> × <i>n</i> memiliki <i>n</i> vektor eigen yang bebas, letakkan vektor-vektor itu pada kolom-kolom <i>P</i> dan nilai-nilai eigen, dengan urutan yang sama, pada diagonal <i>D</i>. Maka ${tex.inline("AP = PD")}, kolom demi kolom, sehingga</p>
      <div class="eq">${tex(String.raw`A = PDP^{-1}: \quad ${mt(A)} = ${mt(M.P)}${mt(M.D)}${mf(M.PI)}`)}</div>
      <p>Bacalah dari kanan ke kiri: ${tex.inline('P^{-1}')} mencari koordinat sebuah vektor dalam basis vektor eigen, <i>D</i> meregangkan setiap koordinat sebesar nilai eigennya, dan <i>P</i> mengembalikan hasilnya ke koordinat standar. Pada gambar, sel pada ${tex.inline(String.raw`\tfrac12\mathbf{v}_1`)} dan ${tex.inline(String.raw`\tfrac12\mathbf{v}_2`)} diregangkan ${M.L1} kali ke satu arah dan ${M.L2} kali ke arah lain, dan tidak pernah tergeser (shear): dalam basis vektor eigen, <i>A</i> berbentuk diagonal.</p>
      <p>Manfaatnya adalah perpangkatan. ${tex.inline("A^2 = PDP^{-1}PDP^{-1} = PD^2P^{-1}")}, dan secara umum</p>
      <div class="eq">${tex(String.raw`A^k = PD^kP^{-1}, \qquad D^k = \begin{bmatrix} ${M.L1}^k & 0 \\ 0 & ${M.L2}^k \end{bmatrix}`)}</div>
      <p>sehingga ${tex.inline('A^{10}')} hanya memerlukan dua hasil kali matriks, bukan sembilan. Matriks <i>n</i> × <i>n</i> dengan <i>n</i> nilai eigen yang berbeda selalu dapat didiagonalisasi. Matriks dengan nilai eigen berulang mungkin tidak: ${tex.inline(String.raw`\begin{bmatrix} 1 & 1 \\ 0 & 1 \end{bmatrix}`)} memiliki λ = 1 dua kali tetapi hanya satu vektor eigen bebas, sehingga tidak dapat didiagonalisasi.</p>`,
    cam: cam('diag', 12, { az: 4, dy: 0.2 }), lit: 'dCell', look: {}, scene: 'diag',
    fig: "Dalam basis vektor eigen, A hanya meregang: 5 kali dan 2 kali",
  },
  {
    kicker: '5.4', title: "Nilai eigen kompleks", sub: "rotasi yang menyamar",
    body: `
      <p class="lede">Rotasi pada bidang tidak membiarkan satu arah pun tetap, sehingga tidak memiliki vektor eigen real. Persamaan karakteristiknya justru memiliki akar kompleks. Kasus tipikalnya adalah</p>
      <div class="eq">${tex(String.raw`C = \begin{bmatrix} a & -b \\ b & a \end{bmatrix}, \qquad \lambda = a \pm bi`)}</div>
      <p>karena ${tex.inline(String.raw`\det(C - \lambda I) = (a - \lambda)^2 + b^2`)}, yang bernilai 0 ketika ${tex.inline(String.raw`a - \lambda = \pm bi`)}. Tulis ${tex.inline(String.raw`r = |\lambda| = \sqrt{a^2 + b^2}`)} dan φ untuk sudut titik (<i>a</i>, <i>b</i>): maka <i>C</i> adalah rotasi sebesar φ yang diikuti penskalaan sebesar <i>r</i>.</p>
      <p>Gambar mengambil ${tex.inline(String.raw`C = ${mt(M.C)}`)}, dengan ${tex.inline(`\\lambda = ${M.CA} \\pm ${M.CB}i`)}, ${tex.inline(String.raw`r = \sqrt{0.89} \approx ${M.CR.toFixed(3)}`)} dan ${tex.inline(String.raw`\varphi = \arctan(0.5/0.8) \approx ${M.CPHI.toFixed(0)}^\circ`)}. Dimulai dari ${tex.inline(String.raw`\mathbf{x}_0 = ${cv(M.X0)}`)}, setiap langkah memutar sebesar ${M.CPHI.toFixed(0)}° dan menyusut sebesar ${M.CR.toFixed(3)}: titik-titik berspiral menuju titik asal. Setelah ${M.STEPS} langkah, panjangnya adalah ${tex.inline(String.raw`3(${M.CR.toFixed(3)})^{${M.STEPS}} \approx ${M.norm(M.ORBIT.at(-1)).toFixed(2)}`)}.</p>
      <p>Itulah gambaran umum untuk matriks 2 × 2 real dengan nilai eigen kompleks: dalam basis yang sesuai, matriks itu adalah rotasi-penskalaan. Dengan ${tex.inline("|\\lambda| < 1")} pangkat-pangkatnya berspiral ke dalam, dengan ${tex.inline("|\\lambda| > 1")} berspiral ke luar, dan dengan ${tex.inline("|\\lambda| = 1")} berputar terus pada kurva tertutup. Nilai eigen kompleks dari matriks real selalu muncul berpasangan sebagai konjugat.</p>`,
    cam: cam('cplx', 12, { az: 4, dy: 0.2 }), lit: 'xOrbit', look: {}, scene: 'cplx',
    fig: "Putar 32°, menyusut menjadi 0.943: sebuah spiral",
  },
  {
    kicker: '5.5', title: "Sistem dinamis diskret", sub: "ke mana langkah berulang akhirnya menetap",
    body: `
      <p class="lede"><b>Sistem dinamis diskret</b> adalah ${tex.inline(String.raw`\mathbf{x}_{k+1} = A\mathbf{x}_k`)}: keadaan setelah setiap langkah adalah matriks dikalikan keadaan sebelumnya. Jika ${tex.inline(String.raw`\mathbf{x}_0 = c_1\mathbf{v}_1 + c_2\mathbf{v}_2`)} dalam basis vektor eigen, maka</p>
      <div class="eq">${tex(String.raw`\mathbf{x}_k = c_1\lambda_1^k\mathbf{v}_1 + c_2\lambda_2^k\mathbf{v}_2`)}</div>
      <p>sehingga dalam jangka panjang nilai eigen terbesar menang, dan vektor eigennya adalah arah yang dituju sistem.</p>
      <p><b>Rantai Markov</b> adalah versi probabilitasnya. Misalkan hari cerah diikuti hari cerah dengan probabilitas 0.9, dan hari hujan diikuti hari cerah dengan probabilitas 0.5 (bilangan hipotetis). Dengan keadaan ${tex.inline(String.raw`\mathbf{x} = \langle \text{sunny}, \text{rainy}\rangle`)},</p>
      <div class="eq">${tex(String.raw`P = ${mt(M.MK)}, \qquad \mathbf{x}_{k+1} = P\mathbf{x}_k`)}</div>
      <p>Setiap kolom <b>matriks stokastik</b> seperti <i>P</i> adalah vektor probabilitas, sehingga λ = 1 selalu menjadi nilai eigen. Vektor eigennya, yang diskalakan agar jumlahnya 1, adalah <b>keadaan stasioner</b>: ${tex.inline(String.raw`P\mathbf{q} = \mathbf{q}`)} memberi ${tex.inline("0.1q_1 = 0.5q_2")}, sehingga ${tex.inline(String.raw`\mathbf{q} = \langle \tfrac56, \tfrac16\rangle`)}. Nilai eigen yang lain adalah ${tex.inline(`\\operatorname{tr} P - 1 = ${g(M.L_2)}`)}, sehingga mulai dari hari hujan, selisih terhadap <b>q</b> menyusut dengan faktor 0.4 per hari: ${tex.inline(String.raw`\langle 0, 1\rangle \to \langle 0.5, 0.5\rangle \to \langle 0.7, 0.3\rangle \to \langle 0.78, 0.22\rangle \to \cdots`)}. Dalam jangka panjang, 5 dari 6 hari cerah, apa pun keadaan hari ini.</p>
      <p>Pemeringkatan halaman web asli Google, <b>PageRank</b> (Brin dan Page, 1998), adalah keadaan stasioner sebuah rantai Markov: seorang peselancar imajiner yang biasanya mengikuti tautan acak dari halaman saat ini dan sesekali melompat ke halaman acak. Peringkat sebuah halaman adalah bagian waktu jangka panjang yang dihabiskan peselancar di sana.</p>`,
    cam: cam('markov', 13.5, { az: 4, dy: 0.2 }), lit: 'mNow', look: {}, scene: 'markov',
    fig: "Dari hari hujan, ramalan cuaca menetap pada ⟨5/6, 1/6⟩",
  },
];

export const PLATES = {
  oCircle: { text: "Lingkaran satuan (abu-abu) dan bayangannya di bawah A (merah): sebuah elips. Sumbu panjangnya tidak sejajar dengan kedua vektor eigen.", facts: () => [['A', '[[4, 1], [2, 3]]']] },
  oEig: { text: "Garis-garis melalui ⟨1, 1⟩ dan ⟨1, −2⟩. Ketika x berada pada salah satunya, Ax juga berada di sana.", facts: () => [["sepanjang ⟨1, 1⟩", "Ax = 5x"], ["sepanjang ⟨1, −2⟩", "Ax = 2x"]] },
  oX: { text: "x pada lingkaran satuan (tinta) dan Ax (merah). Sudut di antara keduanya 0 hanya pada arah-arah eigen.", facts: s => { const x = M.circ(P('open', s)); return [['x', ang(x)], ["Ax", ang(M.app(A, x))], ['turn', `${g(M.turn(x), 1)}°`]]; } },
  eLines: { text: "Ruang-ruang eigen: Nul(A − 5I), garis melalui ⟨1, 1⟩, dan Nul(A − 2I), garis melalui ⟨1, −2⟩.", facts: () => [["λ = 5", "Span{⟨1, 1⟩}"], ["λ = 2", "Span{⟨1, −2⟩}"]] },
  eFan: { text: "Dua belas vektor satuan, berjarak 30°, dibawa sebagian jalan menuju Av lalu kembali. Di luar garis-garis eigen, setiap vektor berputar.", facts: s => [["matriks saat ini", JSON.stringify(M.eigAt(P('eig', s)).map(r => r.map(x => +x.toFixed(2))))]] },
  eVecs: { text: "Empat vektor eigen satuan, ±⟨1, 1⟩/√2 dan ±⟨1, −2⟩/√5. Mereka tetap pada garisnya, diregangkan 5 kali dan 2 kali.", facts: () => [['λ₁', `${M.L1}`], ['λ₂', `${M.L2}`]] },
  cPar: { text: "Jajargenjang pada kolom-kolom A − λI = [[4 − λ, 1], [2, 3 − λ]]. Luas bertandanya adalah (4 − λ)(3 − λ) − 2.", facts: s => { const l = M.lamAt(P('char', s)); return [['λ', g(l)], ['area', g(M.charP(l))]]; } },
  cGraph: { text: "p(λ) = λ² − 7λ + 10 = (λ − 2)(λ − 5). Akar-akarnya adalah nilai-nilai eigen.", facts: () => [['trace', `${M.TR}`], ['det', `${M.DET}`], ['roots', '2, 5']] },
  cLam: { text: "Titik (λ, p(λ)), dengan akar-akar ditandai biru.", facts: s => { const l = M.lamAt(P('char', s)); return [['λ', g(l)], ['p(λ)', g(M.charP(l))]]; } },
  dLines: { text: "Garis-garis melalui v₁ = ⟨1, 1⟩ dan v₂ = ⟨1, −2⟩: kolom-kolom P.", facts: () => [['P', '[[1, 1], [1, −2]]']] },
  dCell: { text: "Sel pada ½v₁ dan ½v₂ (abu-abu) dan bayangannya di bawah matriks saat ini (merah). Sel itu meregang sepanjang garis-garis dan tidak pernah tergeser.", facts: s => { const B = M.diagAt(P('diag', s)), r1 = M.app(B, M.V1)[0] / M.V1[0], r2 = M.app(B, M.V2)[0] / M.V2[0]; return [["regangan sepanjang v₁", g(r1)], ["regangan sepanjang v₂", g(r2)]]; } },
  dVecs: { text: "v₁ dan v₂, dipotong separuh, dibawa oleh A: Av₁ = 5v₁, Av₂ = 2v₂.", facts: () => [['D', 'diag(5, 2)']] },
  xOrbit: { text: "Orbit x₀ = ⟨3, 0⟩ di bawah C = [[0.8, −0.5], [0.5, 0.8]]: spiral menuju titik asal.", facts: s => { const k = M.orbitAt(P('cplx', s)); return [['step', `${k}`], ['length', g(M.norm(M.ORBIT[k]), 3)]]; } },
  xNow: { text: "Cᵏx₀. Setiap langkah mengalikan panjangnya dengan |λ| = √0.89 ≈ 0.943 dan memutarnya sekitar 32°.", facts: s => { const k = M.orbitAt(P('cplx', s)); return [['k', `${k}`], ['Cᵏx₀', ang(M.ORBIT[k])]]; } },
  mLine: { text: "Setiap vektor probabilitas ⟨cerah, hujan⟩, komponen ≥ 0 yang berjumlah 1. P menjaga keadaan tetap pada ruas ini.", facts: () => [['P', '[[0.9, 0.5], [0.1, 0.5]]']] },
  mSteady: { text: "q = ⟨5/6, 1/6⟩: vektor eigen P untuk λ = 1, diskalakan agar berjumlah 1. Pq = q.", facts: () => [['q', '⟨0.833, 0.167⟩']] },
  mDays: { text: "x₀ = ⟨0, 1⟩ (hujan hari ini) dan ramalan xₖ = Pᵏx₀ berikutnya.", facts: s => { const k = M.dayAt(P('markov', s)); return [['day', `${k}`], ['state', ang(M.STATES[k])]]; } },
  mNow: { text: "Ramalan hari ini xₖ. Jaraknya ke q adalah 0.4ᵏ kali jarak pada hari pertama.", facts: s => { const k = M.dayAt(P('markov', s)), x = M.STATES[k]; return [['day', `${k}`], ['P(sunny)', g(x[0], 3)], ["selisih ke q", g(M.norm(M.sub(x, M.Q)), 4)]]; } },
};
