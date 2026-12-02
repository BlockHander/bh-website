// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 1) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const OSC_CAM = { target: [ST.osc + 0.6, -0.2, 0], az: 0, el: 4, dist: 29 };
const S = M.FIN.states;

export const PAGES = [
  {
    kicker: "Bab 3", title: "Keadaan terikat", sub: "sumur, tingkat energi, dan osilator harmonik",
    body: `
      <p class="lede">Tahan partikel dalam suatu daerah, dengan dinding, pegas, atau tarikan, dan energinya tidak lagi dapat bernilai sembarang. Hanya gelombang berdiri tertentu yang muat, dan masing-masing memiliki energinya sendiri. Dari sinilah “kuantum” dalam mekanika kuantum berasal.</p>
      <p>Gambar memperlihatkan kasus yang paling sederhana: partikel terperangkap di antara dua dinding yang tak tertembus. Energi yang diizinkan bertambah sebagai 1, 4, 9, 16…, dan setiap keadaan yang diizinkan adalah gelombang berdiri dengan satu punggung gelombang lebih banyak daripada sebelumnya.</p>
      <p>Bab ini menyelesaikan persamaan Schrödinger tak bergantung waktu <i>Ĥ</i>ψ = <i>E</i>ψ untuk tiga potensial: sumur kuadrat tak hingga, sumur hingga, dan osilator harmonik, serta memperlihatkan bagaimana setiap keadaan dibangun dari keadaan-keadaan energi ini.</p>`,
    cam: { target: [ST.well - 0.4, 0.2, 0], az: 0, el: 4, dist: 28 }, lit: 'wstates', look: {}, scene: 'well',
    fig: "Partikel dalam kotak: tingkat pada n²",
  },
  {
    kicker: '3.1', title: "Sumur kuadrat tak hingga", sub: "Eₙ = n²π²ħ²/2mL²",
    body: `
      <p class="lede">Misalkan <i>V</i> = 0 untuk 0 &lt; <i>x</i> &lt; <i>L</i> dan <i>V</i> = ∞ di luarnya. Partikel tidak mungkin berada di dalam dinding, sehingga ψ = 0 di sana, dan karena ψ kontinu, ψ(0) = ψ(<i>L</i>) = 0. Di dalam, persamaannya −(ħ<sup>2</sup>/2<i>m</i>)ψ″ = <i>E</i>ψ, diselesaikan oleh sin <i>kx</i> dengan <i>E</i> = ħ<sup>2</sup><i>k</i><sup>2</sup>/2<i>m</i>.</p>
      <p>Agar lenyap di <i>x</i> = <i>L</i> diperlukan <i>kL</i> = <i>n</i>π: bilangan bulat setengah panjang gelombang melintasi kotak. Jadi</p>
      <div class="eq">${tex(String.raw`\psi_n(x) = \sqrt{\frac{2}{L}}\sin\frac{n\pi x}{L}, \qquad E_n = \frac{n^2\pi^2\hbar^2}{2mL^2}, \quad n = 1, 2, 3, \dots`)}</div>
      <p>Tidak ada <i>n</i> = 0: ψ akan lenyap di mana-mana. Energi terendah tidak nol, seperti yang dituntut prinsip ketidakpastian dari partikel yang terkurung.</p>
      <p><b>Contoh.</b> Elektron dalam kotak selebar ${M.L} nm:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}E_1 &= \frac{\pi^2(\hbar c)^2}{2m_ec^2L^2} = \frac{\pi^2(197.3\ \text{eV}\cdot\text{nm})^2}{2(511\,000\ \text{eV})(1\ \text{nm})^2} \\ &= ${M.E[0].toFixed(3)}\ \text{eV}\end{aligned}`)}</div>
      <p>sehingga <i>E</i><sub>2</sub> = ${M.E[1].toFixed(3)} eV dan <i>E</i><sub>3</sub> = ${M.E[2].toFixed(3)} eV. Turun dari 2 ke 1 melepaskan ${(M.E[1] - M.E[0]).toFixed(3)} eV, foton inframerah ${f(M.LAM21, 0)} nm. Kecilkan kotak setengahnya dan setiap tingkat naik empat kali lipat: itulah sebabnya titik kuantum yang lebih kecil berpendar lebih biru.</p>
      <p>Proton yang ditahan dalam kotak seukuran inti, ${M.NUC.L} fm, memiliki <i>E</i><sub>1</sub> = ${M.NUC_E1.toFixed(1)} MeV: massa yang lebih besar dan kotak yang jauh lebih kecil menggeser skala dari eV ke MeV, energi fisika inti.</p>`,
    cam: { target: [ST.well - 0.4, 0.2, 0], az: 0, el: 4, dist: 28 }, lit: 'wlevels', look: {}, scene: 'well',
    fig: "Tingkat pada 1, 4, 9, 16 kali E₁",
  },
  {
    kicker: '3.2', title: "Superposisi dan kelengkapan", sub: "setiap keadaan adalah jumlah φₙ",
    body: `
      <p class="lede">Keadaan-keadaan sumur bersifat <b>ortonormal</b>, ∫ψ<sub><i>m</i></sub>ψ<sub><i>n</i></sub> <i>dx</i> = δ<sub><i>mn</i></sub> (1 bila <i>m</i> = <i>n</i>, selain itu 0), dan <b>lengkap</b>: setiap fungsi yang diizinkan dalam kotak adalah jumlah keadaan-keadaan itu (deret sinus Fourier),</p>
      <div class="eq">${tex(String.raw`\Psi(x,0) = \sum_n c_n\psi_n(x), \qquad c_n = \int \psi_n(x)\,\Psi(x,0)\,dx`)}</div>
      <p>Setiap suku berevolusi dengan fasenya sendiri <i>e</i><sup>−<i>iE<sub>n</sub>t</i>/ħ</sup>, dan begitulah persamaan diselesaikan untuk keadaan awal apa pun. Dan koefisiennya bermakna: pengukuran energi memberikan <i>E</i><sub><i>n</i></sub> dengan probabilitas |<i>c</i><sub><i>n</i></sub>|<sup>2</sup>, sehingga</p>
      <div class="eq">${tex(String.raw`\sum_n |c_n|^2 = 1, \qquad \langle H\rangle = \sum_n |c_n|^2 E_n`)}</div>
      <p>Gambar membangun partikel yang tersebar merata di separuh kiri kotak, suku demi suku. Koefisien |<i>c</i><sub><i>n</i></sub>|<sup>2</sup> (biru) adalah peluang setiap energi, dan jumlahnya mendekati 1.</p>
      <p><b>Contoh.</b> Ψ = √(30/<i>L</i><sup>5</sup>) <i>x</i>(<i>L</i> − <i>x</i>) memiliki <i>c</i><sub><i>n</i></sub> = 8√15/(<i>n</i>π)<sup>3</sup> untuk <i>n</i> ganjil dan 0 untuk <i>n</i> genap (keadaan itu simetris terhadap tengah, sehingga keadaan antisimetris tidak ada). Maka</p>
      <div class="eq">${tex(String.raw`|c_1|^2 = \frac{960}{\pi^6} = ${M.PAR_C1SQ.toFixed(4)}, \qquad \langle H\rangle = \frac{5\hbar^2}{mL^2} = ${M.PAR_H.toFixed(4)}\,E_1`)}</div>
      <p>Parabola itu hampir persis keadaan dasar, dan energi rata-ratanya sedikit di atas <i>E</i><sub>1</sub>. Nilainya tidak pernah lebih rendah: tidak ada keadaan dengan ⟨<i>H</i>⟩ di bawah tingkat terendah, gagasan di balik metode variasional.</p>`,
    cam: { target: [ST.expand, -1.6, 0], az: 0, el: 4, dist: 28 }, lit: 'sum', look: {}, scene: 'expand',
    fig: "Membangun keadaan dari φₙ",
  },
  {
    kicker: '3.3', title: "Sumur kuadrat hingga", sub: "ekor di daerah terlarang",
    body: `
      <p class="lede">Jadikan dinding berhingga: <i>V</i> = 0 di dalam sumur selebar <i>L</i>, <i>V</i> = <i>V</i><sub>0</sub> di luar. Untuk keadaan terikat (<i>E</i> &lt; <i>V</i><sub>0</sub>), di dalam ψ berosilasi seperti sebelumnya. Di luar, tempat partikel klasik tidak mungkin berada, persamaannya menjadi ψ″ = κ<sup>2</sup>ψ dengan</p>
      <div class="eq">${tex(String.raw`\kappa = \frac{\sqrt{2m(V_0 - E)}}{\hbar}, \qquad \psi \propto e^{-\kappa|x|}`)}</div>
      <p>Gelombang bocor ke dalam dinding dan meluruh sepanjang <b>kedalaman penetrasi</b> 1/κ. Pencocokan ψ dan ψ′ pada dinding memberikan syarat yang hanya dipenuhi oleh energi tertentu. Dengan <i>z</i> = <i>kL</i>/2 dan <i>z</i><sub>0</sub> = (<i>L</i>/2)√(2<i>mV</i><sub>0</sub>)/ħ, keadaan genap memenuhi <i>z</i> tan <i>z</i> = √(<i>z</i><sub>0</sub><sup>2</sup> − <i>z</i><sup>2</sup>), keadaan ganjil −<i>z</i> cot <i>z</i> = √(<i>z</i><sub>0</sub><sup>2</sup> − <i>z</i><sup>2</sup>), diselesaikan secara numerik.</p>
      <p><b>Contoh.</b> Elektron dalam sumur sedalam ${M.FW.V0.toFixed(2)} eV dan selebar ${M.FW.L.toFixed(2)} nm: <i>z</i><sub>0</sub> = ${M.FIN.z0.toFixed(3)}, yang mengizinkan ${M.FIN_N} keadaan terikat (satu untuk setiap π/2 yang dilampaui <i>z</i><sub>0</sub>, dibulatkan ke atas):</p>
      <table class="data">
        <tr><th></th>${S.map((_, j) => `<td><i>n</i> = ${j + 1}</td>`).join('')}</tr>
        <tr><th><i>E</i> (eV)</th>${S.map(s => `<td>${s.E.toFixed(3)}</td>`).join('')}</tr>
        <tr><th>sumur tak hingga</th>${M.FIN_INF.map(e => `<td>${e.toFixed(3)}</td>`).join('')}</tr>
        <tr><th>1/κ (nm)</th>${M.FIN_DEPTH.map(d => `<td>${d.toFixed(3)}</td>`).join('')}</tr>
      </table>
      <p>Setiap tingkat berada di bawah tingkat sumur tak hingga: kebocoran membuat gelombang secara efektif lebih lebar, sehingga panjang gelombangnya lebih panjang. Keadaan teratas, yang paling dekat ke bibir sumur, bocor paling jauh. Sumur satu dimensi, betapa pun dangkalnya, selalu memuat setidaknya satu keadaan terikat.</p>`,
    cam: { target: [ST.finite + 0.3, -0.6, 0], az: 0, el: 4, dist: 28 }, lit: 'bound', look: {}, scene: 'finite',
    fig: "Tiga keadaan terikat, bocor ke dalam dinding",
  },
  {
    kicker: '3.4', title: "Osilator harmonik", sub: "Eₙ = (n + ½)ħω",
    body: `
      <p class="lede">Di dekat dasar lembah mulus mana pun, potensialnya berupa parabola, <i>V</i> = ½<i>m</i>ω<sup>2</sup><i>x</i><sup>2</sup>. Jadi osilator harmonik kuantum menggambarkan getaran molekul, atom dalam zat padat, dan, seperti dugaan Planck, setiap mode cahaya.</p>
      <p>Tingkat energinya berjarak sama:</p>
      <div class="eq">${tex(String.raw`E_n = \Big(n + \frac12\Big)\hbar\omega, \quad n = 0, 1, 2, \dots \qquad \psi_0 = \Big(\frac{m\omega}{\pi\hbar}\Big)^{1/4}e^{-m\omega x^2/2\hbar}`)}</div>
      <p>Keadaan dasarnya adalah Gaussian dengan <b>energi titik nol</b> ½ħω: osilator tidak pernah dapat benar-benar diam. Setiap φ<sub><i>n</i></sub> adalah polinomial Hermite berderajat <i>n</i> dikalikan Gaussian itu, dengan <i>n</i> simpul.</p>
      <p>Osilator klasik berenergi <i>E</i> berbalik di tempat <i>V</i> = <i>E</i>. Osilator kuantum ditemukan di luar <b>titik balik</b> itu: pada keadaan dasar, ${(100 * M.HO_OUTSIDE).toFixed(1)}% dari waktu (1 − erf 1, ekor merah).</p>
      <p><b>Contoh.</b> Karbon monoksida menyerap cahaya inframerah pada ${M.CO.nu} cm<sup>−1</sup>, lompatan dari <i>n</i> = 0 ke 1. Dengan memperlakukan ikatan sebagai pegas:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\hbar\omega &= hc\,\tilde\nu = ${M.CO_HW.toFixed(4)}\ \text{eV}, \quad \lambda = ${M.CO_LAM.toFixed(2)}\ \mu\text{m} \\ E_0 &= \tfrac12\hbar\omega = ${M.CO_ZPE.toFixed(3)}\ \text{eV} \\ \sqrt{\hbar/\mu\omega} &= ${M.CO_X0.toFixed(1)}\ \text{pm}\end{aligned}`)}</div>
      <p>dengan μ = ${(M.CO_MU / M.U).toFixed(3)} u, massa tereduksi C dan O. Bahkan pada nol mutlak kedua atom bergetar sekitar ${M.CO_X0.toFixed(0)} pm, dibandingkan dengan ikatan sepanjang 113 pm.</p>`,
    cam: OSC_CAM, lit: 'outside', look: {}, scene: 'osc',
    fig: "Tingkat berjarak sama dalam parabola",
  },
  {
    kicker: '3.5', title: "Operator tangga", sub: "a⁺ dan a⁻ menaiki tingkat-tingkat",
    body: `
      <p class="lede">Dirac menemukan tingkat energi osilator tanpa menyelesaikan persamaan diferensial. Definisikan</p>
      <div class="eq">${tex(String.raw`\hat a_\pm = \frac{1}{\sqrt{2\hbar m\omega}}\big(\mp i\hat p + m\omega\hat x\big)`)}</div>
      <p>Dari [<i>x̂</i>, <i>p̂</i>] = <i>i</i>ħ (bab 5) diperoleh</p>
      <div class="eq">${tex(String.raw`[\hat a_-, \hat a_+] = 1, \qquad \hat H = \hbar\omega\Big(\hat a_+\hat a_- + \frac12\Big)`)}</div>
      <p>sehingga <i>Ĥ</i>(<i>â</i><sub>+</sub>ψ) = (<i>E</i> + ħω)(<i>â</i><sub>+</sub>ψ): <i>â</i><sub>+</sub> mengubah keadaan berenergi <i>E</i> menjadi keadaan berenergi <i>E</i> + ħω, dan <i>â</i><sub>−</sub> menjadi keadaan berenergi <i>E</i> − ħω. Keduanya adalah <b>operator penaik dan penurun</b>. Dengan keadaan ternormalisasi |<i>n</i>⟩,</p>
      <div class="eq">${tex(String.raw`\hat a_+|n\rangle = \sqrt{n+1}\,|n+1\rangle, \qquad \hat a_-|n\rangle = \sqrt{n}\,|n-1\rangle`)}</div>
      <p>Tangga itu harus punya anak tangga terbawah, karena energi tidak dapat turun di bawah dasar potensial: <i>â</i><sub>−</sub>|0⟩ = 0. Persamaan orde pertama itu langsung memberikan keadaan dasar Gaussian, dan <i>Ĥ</i>|0⟩ = ½ħω|0⟩. Setiap keadaan lain adalah |<i>n</i>⟩ = (<i>â</i><sub>+</sub>)<sup><i>n</i></sup>|0⟩/√<i>n</i>!.</p>
      <p>Aljabar yang sama berlaku di seluruh fisika. Dalam teori kuantum cahaya, <i>â</i><sub>+</sub> menciptakan satu foton dalam suatu mode dan <i>â</i><sub>−</sub> memusnahkannya: paket energi Planck <i>nhf</i> adalah anak-anak tangga ini.</p>`,
    cam: OSC_CAM, lit: 'ladder', look: {}, scene: 'osc',
    fig: "Naik dengan a⁺, turun dengan a⁻",
  },
];

export const PLATES = {
  walls: { text: "Dinding setinggi tak hingga: partikel tidak pernah dapat berada di dalamnya, sehingga fungsi gelombangnya nol di kedua ujung.", facts: () => [["lebar L", `${M.L} nm (elektron)`]] },
  wlevels: { text: "Energi yang diizinkan, Eₙ = n²E₁, digambar sesuai skala: 1, 4, 9, 16 kali yang terendah.", facts: () => M.E.map((e, i) => [`E${'₁₂₃₄'[i]}`, `${e.toFixed(3)} eV`]) },
  wstates: { text: "Keadaan stasioner, masing-masing digambar pada tingkatnya sendiri: bilangan bulat setengah panjang gelombang melintasi kotak. Masing-masing berdenyut pada frekuensinya sendiri Eₙ/ħ.", facts: () => [['φₙ', "√(2/L) sin(nπx/L)"], ["simpul di dalam", "n − 1"]] },
  target: { text: "Keadaan yang akan dibangun: partikel tersebar merata di separuh kiri kotak, ψ = √(2/L) di sana dan 0 di tempat lain.", facts: () => [['cₙ', "2(1 − cos(nπ/2))/(nπ)"]] },
  sum: { text: "Jumlah N suku pertama cₙφₙ. Setiap suku baru mempertajam anak tangga; lonjakan di loncatan tidak pernah benar-benar hilang (fenomena Gibbs).", facts: s => [['terms', `${M.expandN(s.c)}`]] },
  coefs: { text: "Setiap |cₙ|²: probabilitas bahwa pengukuran energi mendapatkan Eₙ. Setiap suku keempat bernilai nol.", facts: s => { const N = M.expandN(s.c); return [['|c₁|²', (M.cHalf(1) ** 2).toFixed(3)], ['|c₂|²', (M.cHalf(2) ** 2).toFixed(3)], [`Σ sampai n = ${N}`, M.HALF_SUM(N).toFixed(3)]]; } },
  pot: { text: `Sumur hingga: V = 0 di dalam, ${M.FW.V0.toFixed(2)} eV di luar.`, facts: () => [["kedalaman V₀", `${M.FW.V0.toFixed(2)} eV`], ['width', `${M.FW.L.toFixed(2)} nm`], ['z₀', M.FIN.z0.toFixed(3)]] },
  leak: { text: "Di tempat E < V, partikel klasik tidak mungkin berada. Partikel kuantum ditemukan di sana, gelombangnya meluruh sebagai e^(−κ|x|).", facts: () => S.map((s, j) => [`1/κ, tingkat ${j + 1}`, `${M.FIN_DEPTH[j].toFixed(3)} nm`]) },
  flevels: { text: "Tingkat terikat, tiga buah: energi pada saat ekor yang meluruh di setiap sisi dapat dicocokkan dengan gelombang di dalam.", facts: () => S.map((s, j) => [`level ${j + 1}`, `${s.E.toFixed(3)} eV`]) },
  olevels: { text: "Tingkat osilator, (n + ½)ħω: berjarak sama, dimulai setengah langkah di atas dasar.", facts: () => [['spacing', 'ħω'], ['lowest', '½ħω']] },
  ostates: { text: "Keadaan stasioner φₙ, masing-masing pada tingkatnya: n simpul, makin lebar saat n bertambah, masing-masing berdenyut pada (n + ½)ω.", facts: () => [['φ₀', "sebuah Gaussian"], ['φₙ', 'Hₙ(ξ)e^(−ξ²/2)']] },
  inf: { text: "Dua tingkat pertama sumur sedalam tak hingga dengan lebar yang sama, sebagai pembanding: tingkat sumur hingga lebih rendah.", facts: () => M.FIN_INF.slice(0, 2).map((e, j) => [`level ${j + 1}`, `${e.toFixed(3)} eV`]) },
  bound: { text: "Keadaan terikat, masing-masing digambar pada tingkatnya: kosinus atau sinus di dalam, eksponensial meluruh di luar.", facts: () => S.map((s, j) => [`E${'₁₂₃'[j]}`, `${s.E.toFixed(3)} eV`]) },
  parab: { text: "Potensial parabola, V = ½mω²x²: massa pada pegas, atau dasar lembah mulus mana pun.", facts: () => [['ξ', 'x/√(ħ/mω)']] },
  outside: { text: "Probabilitas keadaan dasar di luar titik balik klasik (ξ = ±1), tempat V > E.", facts: () => [['probability', `${(100 * M.HO_OUTSIDE).toFixed(1)}%`]] },
  ladder: { text: "Operator penaik a⁺ menggeser keadaan naik satu anak tangga, ħω lebih tinggi; operator penurun a⁻ menggesernya turun. Di bawah |0⟩ tidak ada apa-apa: a⁻|0⟩ = 0.", facts: s => { const l = M.ladderAt(s.c); return [['state', `|${Math.round(l.n)}⟩`], ['energy', `${M.hoE(Math.round(l.n))} ħω`]]; } },
};
