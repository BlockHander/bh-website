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
    kicker: "Bab 3", title: "Keadaan terikat", sub: "telaga, aras dan pengayun harmonik",
    body: `
      <p class="lede">Tahan zarah dalam suatu kawasan, dengan dinding, spring atau tarikan, dan tenaganya tidak lagi boleh mengambil sebarang nilai. Hanya gelombang pegun tertentu yang muat, dan setiap satu mempunyai tenaganya sendiri. Dari sinilah datangnya “kuantum” dalam mekanik kuantum.</p>
      <p>Rajah menunjukkan kes paling ringkas: zarah terperangkap antara dua dinding yang tidak boleh ditembusi. Tenaga yang dibenarkan bertambah sebagai 1, 4, 9, 16…, dan setiap keadaan yang dibenarkan ialah gelombang pegun dengan satu bonggol lebih banyak daripada yang lalu.</p>
      <p>Bab ini menyelesaikan persamaan Schrödinger tak bersandar masa <i>Ĥ</i>ψ = <i>E</i>ψ bagi tiga keupayaan: telaga segi empat sama tak terhingga, telaga terhingga, dan pengayun harmonik, dan menunjukkan bagaimana sebarang keadaan dibina daripada keadaan tenaga ini.</p>`,
    cam: { target: [ST.well - 0.4, 0.2, 0], az: 0, el: 4, dist: 28 }, lit: 'wstates', look: {}, scene: 'well',
    fig: "Zarah dalam kotak: aras pada n²",
  },
  {
    kicker: '3.1', title: "Telaga segi empat sama tak terhingga", sub: "Eₙ = n²π²ħ²/2mL²",
    body: `
      <p class="lede">Biarkan <i>V</i> = 0 untuk 0 &lt; <i>x</i> &lt; <i>L</i> dan <i>V</i> = ∞ di luar. Zarah tidak boleh berada dalam dinding, jadi ψ = 0 di sana, dan oleh sebab ψ selanjar, ψ(0) = ψ(<i>L</i>) = 0. Di dalam, persamaannya ialah −(ħ<sup>2</sup>/2<i>m</i>)ψ″ = <i>E</i>ψ, diselesaikan oleh sin <i>kx</i> dengan <i>E</i> = ħ<sup>2</sup><i>k</i><sup>2</sup>/2<i>m</i>.</p>
      <p>Lenyap pada <i>x</i> = <i>L</i> memerlukan <i>kL</i> = <i>n</i>π: bilangan bulat separuh panjang gelombang merentasi kotak. Jadi</p>
      <div class="eq">${tex(String.raw`\psi_n(x) = \sqrt{\frac{2}{L}}\sin\frac{n\pi x}{L}, \qquad E_n = \frac{n^2\pi^2\hbar^2}{2mL^2}, \quad n = 1, 2, 3, \dots`)}</div>
      <p>Tiada <i>n</i> = 0: ψ akan lenyap di mana-mana. Tenaga terendah bukan sifar, seperti yang dikehendaki oleh prinsip ketakpastian bagi zarah terkurung.</p>
      <p><b>Contoh.</b> Elektron dalam kotak selebar ${M.L} nm:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}E_1 &= \frac{\pi^2(\hbar c)^2}{2m_ec^2L^2} = \frac{\pi^2(197.3\ \text{eV}\cdot\text{nm})^2}{2(511\,000\ \text{eV})(1\ \text{nm})^2} \\ &= ${M.E[0].toFixed(3)}\ \text{eV}\end{aligned}`)}</div>
      <p>jadi <i>E</i><sub>2</sub> = ${M.E[1].toFixed(3)} eV dan <i>E</i><sub>3</sub> = ${M.E[2].toFixed(3)} eV. Jatuh dari 2 ke 1 melepaskan ${(M.E[1] - M.E[0]).toFixed(3)} eV, foton inframerah ${f(M.LAM21, 0)} nm. Separuhkan kotak dan setiap aras naik empat kali ganda: sebab titik kuantum yang lebih kecil berpijar lebih biru.</p>
      <p>Proton yang ditahan dalam kotak sebesar nukleus, ${M.NUC.L} fm, mempunyai <i>E</i><sub>1</sub> = ${M.NUC_E1.toFixed(1)} MeV: jisim yang lebih berat dan kotak yang jauh lebih kecil mengalihkan skala dari eV ke MeV, tenaga fizik nuklear.</p>`,
    cam: { target: [ST.well - 0.4, 0.2, 0], az: 0, el: 4, dist: 28 }, lit: 'wlevels', look: {}, scene: 'well',
    fig: "Aras pada 1, 4, 9, 16 kali E₁",
  },
  {
    kicker: '3.2', title: "Superposisi dan kelengkapan", sub: "sebarang keadaan ialah hasil tambah φₙ",
    body: `
      <p class="lede">Keadaan telaga adalah <b>ortonormal</b>, ∫ψ<sub><i>m</i></sub>ψ<sub><i>n</i></sub> <i>dx</i> = δ<sub><i>mn</i></sub> (1 jika <i>m</i> = <i>n</i>, jika tidak 0), dan <b>lengkap</b>: sebarang fungsi yang dibenarkan dalam kotak ialah hasil tambah keadaan itu (siri sinus Fourier),</p>
      <div class="eq">${tex(String.raw`\Psi(x,0) = \sum_n c_n\psi_n(x), \qquad c_n = \int \psi_n(x)\,\Psi(x,0)\,dx`)}</div>
      <p>Setiap sebutan berevolusi dengan fasanya sendiri <i>e</i><sup>−<i>iE<sub>n</sub>t</i>/ħ</sup>, iaitu cara persamaan diselesaikan bagi sebarang keadaan permulaan. Dan pekali bermakna sesuatu: pengukuran tenaga memberi <i>E</i><sub><i>n</i></sub> dengan kebarangkalian |<i>c</i><sub><i>n</i></sub>|<sup>2</sup>, jadi</p>
      <div class="eq">${tex(String.raw`\sum_n |c_n|^2 = 1, \qquad \langle H\rangle = \sum_n |c_n|^2 E_n`)}</div>
      <p>Rajah membina zarah yang tersebar sekata di separuh kiri kotak, sebutan demi sebutan. Pekali |<i>c</i><sub><i>n</i></sub>|<sup>2</sup> (biru) ialah peluang setiap tenaga, dan jumlahnya menghampiri 1.</p>
      <p><b>Contoh.</b> Ψ = √(30/<i>L</i><sup>5</sup>) <i>x</i>(<i>L</i> − <i>x</i>) mempunyai <i>c</i><sub><i>n</i></sub> = 8√15/(<i>n</i>π)<sup>3</sup> bagi <i>n</i> ganjil dan 0 bagi <i>n</i> genap (keadaan itu simetri pada pertengahan, jadi keadaan antisimetri tidak ada). Maka</p>
      <div class="eq">${tex(String.raw`|c_1|^2 = \frac{960}{\pi^6} = ${M.PAR_C1SQ.toFixed(4)}, \qquad \langle H\rangle = \frac{5\hbar^2}{mL^2} = ${M.PAR_H.toFixed(4)}\,E_1`)}</div>
      <p>Parabola itu hampir tepat keadaan dasar, dan tenaga puratanya hanya sedikit di atas <i>E</i><sub>1</sub>. Ia tidak boleh berada di bawah: tiada keadaan dengan ⟨<i>H</i>⟩ di bawah aras terendah, idea di sebalik kaedah variasi.</p>`,
    cam: { target: [ST.expand, -1.6, 0], az: 0, el: 4, dist: 28 }, lit: 'sum', look: {}, scene: 'expand',
    fig: "Membina keadaan daripada φₙ",
  },
  {
    kicker: '3.3', title: "Telaga segi empat sama terhingga", sub: "ekor dalam kawasan terlarang",
    body: `
      <p class="lede">Jadikan dinding terhingga: <i>V</i> = 0 di dalam telaga selebar <i>L</i>, <i>V</i> = <i>V</i><sub>0</sub> di luar. Bagi keadaan terikat (<i>E</i> &lt; <i>V</i><sub>0</sub>), di dalam ψ berayun seperti dahulu. Di luar, tempat zarah klasik tidak mungkin berada, persamaan menjadi ψ″ = κ<sup>2</sup>ψ dengan</p>
      <div class="eq">${tex(String.raw`\kappa = \frac{\sqrt{2m(V_0 - E)}}{\hbar}, \qquad \psi \propto e^{-\kappa|x|}`)}</div>
      <p>Gelombang bocor ke dalam dinding dan mereput pada <b>kedalaman penembusan</b> 1/κ. Memadankan ψ dan ψ′ pada dinding memberi syarat yang hanya dipenuhi oleh tenaga tertentu. Dengan <i>z</i> = <i>kL</i>/2 dan <i>z</i><sub>0</sub> = (<i>L</i>/2)√(2<i>mV</i><sub>0</sub>)/ħ, keadaan genap memenuhi <i>z</i> tan <i>z</i> = √(<i>z</i><sub>0</sub><sup>2</sup> − <i>z</i><sup>2</sup>), keadaan ganjil −<i>z</i> cot <i>z</i> = √(<i>z</i><sub>0</sub><sup>2</sup> − <i>z</i><sup>2</sup>), diselesaikan secara berangka.</p>
      <p><b>Contoh.</b> Elektron dalam telaga sedalam ${M.FW.V0.toFixed(2)} eV dan selebar ${M.FW.L.toFixed(2)} nm: <i>z</i><sub>0</sub> = ${M.FIN.z0.toFixed(3)}, yang membenarkan ${M.FIN_N} keadaan terikat (satu bagi setiap π/2 yang dilebihi oleh <i>z</i><sub>0</sub>, dibundarkan ke atas):</p>
      <table class="data">
        <tr><th></th>${S.map((_, j) => `<td><i>n</i> = ${j + 1}</td>`).join('')}</tr>
        <tr><th><i>E</i> (eV)</th>${S.map(s => `<td>${s.E.toFixed(3)}</td>`).join('')}</tr>
        <tr><th>telaga tak terhingga</th>${M.FIN_INF.map(e => `<td>${e.toFixed(3)}</td>`).join('')}</tr>
        <tr><th>1/κ (nm)</th>${M.FIN_DEPTH.map(d => `<td>${d.toFixed(3)}</td>`).join('')}</tr>
      </table>
      <p>Setiap aras berada di bawah aras telaga tak terhingga: kebocoran menjadikan gelombang secara berkesan lebih lebar, jadi panjang gelombangnya lebih panjang. Keadaan teratas, paling hampir dengan bibir, bocor paling jauh. Telaga satu dimensi, walau betapa cetek, sentiasa memuatkan sekurang-kurangnya satu keadaan terikat.</p>`,
    cam: { target: [ST.finite + 0.3, -0.6, 0], az: 0, el: 4, dist: 28 }, lit: 'bound', look: {}, scene: 'finite',
    fig: "Tiga keadaan terikat, bocor ke dalam dinding",
  },
  {
    kicker: '3.4', title: "Pengayun harmonik", sub: "Eₙ = (n + ½)ħω",
    body: `
      <p class="lede">Berhampiran dasar mana-mana lembah licin, keupayaan ialah parabola, <i>V</i> = ½<i>m</i>ω<sup>2</sup><i>x</i><sup>2</sup>. Jadi pengayun harmonik kuantum memerihalkan getaran molekul, atom dalam pepejal dan, seperti yang diramal oleh Planck, setiap mod cahaya.</p>
      <p>Arasnya sama jaraknya:</p>
      <div class="eq">${tex(String.raw`E_n = \Big(n + \frac12\Big)\hbar\omega, \quad n = 0, 1, 2, \dots \qquad \psi_0 = \Big(\frac{m\omega}{\pi\hbar}\Big)^{1/4}e^{-m\omega x^2/2\hbar}`)}</div>
      <p>Keadaan dasar ialah Gaussian dengan <b>tenaga titik sifar</b> ½ħω: pengayun tidak pernah boleh sepenuhnya diam. Setiap φ<sub><i>n</i></sub> ialah polinomial Hermite berdarjah <i>n</i> didarab Gaussian itu, dengan <i>n</i> nod.</p>
      <p>Pengayun klasik dengan tenaga <i>E</i> berpatah balik di tempat <i>V</i> = <i>E</i>. Pengayun kuantum ditemui melepasi <b>titik pusingan</b> itu: dalam keadaan dasar, ${(100 * M.HO_OUTSIDE).toFixed(1)}% daripada masa (1 − erf 1, ekor merah).</p>
      <p><b>Contoh.</b> Karbon monoksida menyerap cahaya inframerah pada ${M.CO.nu} cm<sup>−1</sup>, lompatan dari <i>n</i> = 0 ke 1. Menganggap ikatan sebagai spring:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\hbar\omega &= hc\,\tilde\nu = ${M.CO_HW.toFixed(4)}\ \text{eV}, \quad \lambda = ${M.CO_LAM.toFixed(2)}\ \mu\text{m} \\ E_0 &= \tfrac12\hbar\omega = ${M.CO_ZPE.toFixed(3)}\ \text{eV} \\ \sqrt{\hbar/\mu\omega} &= ${M.CO_X0.toFixed(1)}\ \text{pm}\end{aligned}`)}</div>
      <p>dengan μ = ${(M.CO_MU / M.U).toFixed(3)} u jisim terturun C dan O. Walaupun pada sifar mutlak dua atom itu bergetar kira-kira ${M.CO_X0.toFixed(0)} pm, berbanding ikatan sepanjang 113 pm.</p>`,
    cam: OSC_CAM, lit: 'outside', look: {}, scene: 'osc',
    fig: "Aras sama jarak dalam parabola",
  },
  {
    kicker: '3.5', title: "Operator tangga", sub: "a⁺ dan a⁻ mendaki aras",
    body: `
      <p class="lede">Dirac menemui aras pengayun tanpa menyelesaikan persamaan pembezaan. Takrifkan</p>
      <div class="eq">${tex(String.raw`\hat a_\pm = \frac{1}{\sqrt{2\hbar m\omega}}\big(\mp i\hat p + m\omega\hat x\big)`)}</div>
      <p>Daripada [<i>x̂</i>, <i>p̂</i>] = <i>i</i>ħ (bab 5) diperoleh</p>
      <div class="eq">${tex(String.raw`[\hat a_-, \hat a_+] = 1, \qquad \hat H = \hbar\omega\Big(\hat a_+\hat a_- + \frac12\Big)`)}</div>
      <p>dan jadi <i>Ĥ</i>(<i>â</i><sub>+</sub>ψ) = (<i>E</i> + ħω)(<i>â</i><sub>+</sub>ψ): <i>â</i><sub>+</sub> menukar keadaan bertenaga <i>E</i> kepada keadaan bertenaga <i>E</i> + ħω, dan <i>â</i><sub>−</sub> kepada <i>E</i> − ħω. Ia ialah <b>operator penaik dan penurun</b>. Dengan keadaan ternormal |<i>n</i>⟩,</p>
      <div class="eq">${tex(String.raw`\hat a_+|n\rangle = \sqrt{n+1}\,|n+1\rangle, \qquad \hat a_-|n\rangle = \sqrt{n}\,|n-1\rangle`)}</div>
      <p>Tangga itu mesti mempunyai anak tangga paling bawah, kerana tenaga tidak boleh jatuh di bawah dasar keupayaan: <i>â</i><sub>−</sub>|0⟩ = 0. Persamaan peringkat pertama itu terus memberi keadaan dasar Gaussian, dan <i>Ĥ</i>|0⟩ = ½ħω|0⟩. Setiap keadaan lain ialah |<i>n</i>⟩ = (<i>â</i><sub>+</sub>)<sup><i>n</i></sup>|0⟩/√<i>n</i>!.</p>
      <p>Aljabar yang sama berjalan di seluruh fizik. Dalam teori kuantum cahaya, <i>â</i><sub>+</sub> mencipta foton dalam satu mod dan <i>â</i><sub>−</sub> memusnahkan satu: ketulan Planck <i>nhf</i> ialah anak tangga tangga ini.</p>`,
    cam: OSC_CAM, lit: 'ladder', look: {}, scene: 'osc',
    fig: "Naik dengan a⁺, turun dengan a⁻",
  },
];

export const PLATES = {
  walls: { text: "Dinding yang tak terhingga tingginya: zarah tidak boleh berada di dalamnya, jadi fungsi gelombangnya sifar pada kedua-dua hujung.", facts: () => [["lebar L", `${M.L} nm (elektron)`]] },
  wlevels: { text: "Tenaga yang dibenarkan, Eₙ = n²E₁, dilukis mengikut skala: 1, 4, 9, 16 kali ganda yang terendah.", facts: () => M.E.map((e, i) => [`E${'₁₂₃₄'[i]}`, `${e.toFixed(3)} eV`]) },
  wstates: { text: "Keadaan pegun, masing-masing dilukis pada arasnya sendiri: bilangan bulat separuh panjang gelombang merentasi kotak. Setiap satu bernafas pada frekuensinya sendiri Eₙ/ħ.", facts: () => [['φₙ', "√(2/L) sin(nπx/L)"], ["nod di dalam", "n − 1"]] },
  target: { text: "Keadaan yang hendak dibina: zarah tersebar sekata di separuh kiri kotak, ψ = √(2/L) di sana dan 0 di tempat lain.", facts: () => [['cₙ', "2(1 − cos(nπ/2))/(nπ)"]] },
  sum: { text: "Hasil tambah N sebutan pertama cₙφₙ. Setiap sebutan baharu menajamkan anak tangga; lajak pada lompatan tidak pernah hilang sepenuhnya (fenomena Gibbs).", facts: s => [['terms', `${M.expandN(s.c)}`]] },
  coefs: { text: "Setiap |cₙ|²: kebarangkalian bahawa pengukuran tenaga menemui Eₙ. Setiap sebutan keempat ialah sifar.", facts: s => { const N = M.expandN(s.c); return [['|c₁|²', (M.cHalf(1) ** 2).toFixed(3)], ['|c₂|²', (M.cHalf(2) ** 2).toFixed(3)], [`Σ hingga n = ${N}`, M.HALF_SUM(N).toFixed(3)]]; } },
  pot: { text: `Telaga terhingga: V = 0 di dalam, ${M.FW.V0.toFixed(2)} eV di luar.`, facts: () => [["kedalaman V₀", `${M.FW.V0.toFixed(2)} eV`], ['width', `${M.FW.L.toFixed(2)} nm`], ['z₀', M.FIN.z0.toFixed(3)]] },
  leak: { text: "Di tempat E < V, zarah klasik tidak mungkin berada. Zarah kuantum ditemui di sana, gelombangnya mereput sebagai e^(−κ|x|).", facts: () => S.map((s, j) => [`1/κ, aras ${j + 1}`, `${M.FIN_DEPTH[j].toFixed(3)} nm`]) },
  flevels: { text: "Aras terikat, tiga kesemuanya: tenaga yang ekor reput di setiap sisi dapat dipadankan dengan gelombang di dalam.", facts: () => S.map((s, j) => [`level ${j + 1}`, `${s.E.toFixed(3)} eV`]) },
  olevels: { text: "Aras pengayun, (n + ½)ħω: sama jarak, bermula setengah langkah di atas dasar.", facts: () => [['spacing', 'ħω'], ['lowest', '½ħω']] },
  ostates: { text: "Keadaan pegun φₙ, masing-masing pada arasnya: n nod, semakin lebar apabila n bertambah, masing-masing bernafas pada (n + ½)ω.", facts: () => [['φ₀', "Gaussian"], ['φₙ', 'Hₙ(ξ)e^(−ξ²/2)']] },
  inf: { text: "Dua aras pertama telaga tak terhingga dalam dengan lebar yang sama, sebagai perbandingan: aras telaga terhingga lebih rendah.", facts: () => M.FIN_INF.slice(0, 2).map((e, j) => [`level ${j + 1}`, `${e.toFixed(3)} eV`]) },
  bound: { text: "Keadaan terikat, masing-masing dilukis pada arasnya: kosinus atau sinus di dalam, eksponen mereput di luar.", facts: () => S.map((s, j) => [`E${'₁₂₃'[j]}`, `${s.E.toFixed(3)} eV`]) },
  parab: { text: "Keupayaan parabola, V = ½mω²x²: jisim pada spring, atau dasar mana-mana lembah licin.", facts: () => [['ξ', 'x/√(ħ/mω)']] },
  outside: { text: "Kebarangkalian keadaan dasar melepasi titik pusingan klasik (ξ = ±1), tempat V > E.", facts: () => [['probability', `${(100 * M.HO_OUTSIDE).toFixed(1)}%`]] },
  ladder: { text: "Operator penaik a⁺ menggerakkan keadaan naik satu anak tangga, ħω lebih tinggi; operator penurun a⁻ menggerakkannya turun. Di bawah |0⟩ tiada apa-apa: a⁻|0⟩ = 0.", facts: s => { const l = M.ladderAt(s.c); return [['state', `|${Math.round(l.n)}⟩`], ['energy', `${M.hoE(Math.round(l.n))} ħω`]]; } },
};
