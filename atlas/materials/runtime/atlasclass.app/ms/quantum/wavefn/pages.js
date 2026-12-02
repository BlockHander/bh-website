// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 1) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const split = (x, n) => { let e = Math.floor(Math.log10(Math.abs(x))), m = x / 10 ** e; if (+Math.abs(m).toFixed(n) >= 10) { e++; m /= 10; } return [m.toFixed(n), e]; };
const sci = (x, n = 2) => { const [m, e] = split(x, n); return `${m.replace('-', '−')} × 10<sup>${e < 0 ? '−' : ''}${Math.abs(e)}</sup>`; };
const ts = (x, n = 2) => { const [m, e] = split(x, n); return `${m}\\times 10^{${e}}`; };
const PLANE_CAM = { target: [ST.plane - 0.4, -0.4, 0], az: 24, el: 14, dist: 30 };

export const PAGES = [
  {
    kicker: "Bab 2", title: "Fungsi gelombang", sub: "Petua Born dan persamaan Schrödinger",
    body: `
      <p class="lede">Dalam mekanik kuantum segala yang boleh diketahui tentang zarah terkandung dalam satu fungsi bernilai kompleks, <b>fungsi gelombang</b>nya Ψ(<i>x</i>, <i>t</i>). Ia bukan gelombang dalam sebarang medium, dan ia tidak dapat diukur secara langsung. Ia memberi kebarangkalian.</p>
      <p>Rajah melukis gelombang kompleks sebagai heliks: bahagian nyatanya ke atas halaman, bahagian khayalnya ke arah anda. Setiap titik mempunyai saiz dan fasa, dan apabila masa berlalu, fasa berputar.</p>
      <p>Bab ini menetapkan peraturannya: apa maksud Ψ (petua Born), bagaimana mendapatkan purata daripadanya (nilai jangkaan), bagaimana momentum masuk (sebagai operator), bagaimana Ψ berubah mengikut masa (persamaan Schrödinger), dan keadaan istimewa yang kebarangkaliannya tidak pernah berubah (keadaan pegun).</p>`,
    cam: PLANE_CAM, lit: 'wave1', look: {}, scene: 'plane',
    fig: "Gelombang kompleks, dilukis sebagai heliks",
  },
  {
    kicker: '2.1', title: "Petua Born", sub: "|Ψ|² ialah ketumpatan kebarangkalian",
    body: `
      <p class="lede">Tafsiran Max Born (1926): kebarangkalian menemui zarah antara <i>a</i> dan <i>b</i> pada masa <i>t</i> ialah luas di bawah |Ψ|<sup>2</sup> di sana,</p>
      <div class="eq">${tex(String.raw`P(a < x < b) = \int_a^b |\Psi(x,t)|^2\,dx, \qquad |\Psi|^2 = \Psi^*\Psi`)}</div>
      <p>Jadi |Ψ|<sup>2</sup> ialah kebarangkalian <i>per unit panjang</i>, dan Ψ mempunyai unit 1/√panjang. Oleh sebab zarah berada di suatu tempat, jumlahnya mestilah 1. Fungsi gelombang yang memenuhi ini adalah <b>ternormal</b>:</p>
      <div class="eq">${tex(String.raw`\int_{-\infty}^{\infty} |\Psi(x,t)|^2\,dx = 1`)}</div>
      <p><b>Menormalkan.</b> Ambil Ψ = <i>A x</i>(<i>L</i> − <i>x</i>) di dalam kotak dari 0 hingga <i>L</i>, sifar di luar. Maka ∫<i>A</i><sup>2</sup><i>x</i><sup>2</sup>(<i>L</i> − <i>x</i>)<sup>2</sup> <i>dx</i> = <i>A</i><sup>2</sup><i>L</i><sup>5</sup>/${M.NORM_A2}, jadi <i>A</i> = √(${M.NORM_A2}/<i>L</i><sup>5</sup>).</p>
      <p><b>Contoh.</b> Keadaan dalam rajah ialah zarah pada aras terendah kotak selebar <i>L</i>, ψ = √(2/<i>L</i>) sin(π<i>x</i>/<i>L</i>). Peluang menemuinya dalam suku pertama:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}P &= \frac{2}{L}\int_0^{L/4}\sin^2\frac{\pi x}{L}\,dx = \frac14 - \frac{1}{2\pi} \\ &= ${M.BORN_P.toFixed(4)}\end{aligned}`)}</div>
      <p>Kurang daripada suku, kerana |ψ|<sup>2</sup> kecil berhampiran dinding. Satu pengukuran memberi satu tempat yang pasti; petua Born mengatakan seberapa kerap setiap tempat muncul pada banyak zarah yang disediakan secara serupa.</p>`,
    cam: { target: [ST.born, -0.6, 0], az: 0, el: 4, dist: 27 }, lit: 'area', look: {}, scene: 'born',
    fig: "Luas di bawah |ψ|² ialah kebarangkalian",
  },
  {
    kicker: '2.2', title: "Nilai jangkaan", sub: "purata banyak pengukuran",
    body: `
      <p class="lede">Ukur <i>x</i> pada banyak zarah, semuanya disediakan dalam keadaan Ψ yang sama. Keputusan bertaburan, dan histogramnya mengisi |Ψ|<sup>2</sup>. Puratanya ialah <b>nilai jangkaan</b>:</p>
      <div class="eq">${tex(String.raw`\langle x\rangle = \int x\,|\Psi|^2\,dx, \qquad \langle x^2\rangle = \int x^2|\Psi|^2\,dx`)}</div>
      <p>dan serakannya ialah sisihan piawai</p>
      <div class="eq">${tex(String.raw`\sigma_x = \sqrt{\langle x^2\rangle - \langle x\rangle^2}`)}</div>
      <p>⟨<i>x</i>⟩ bukan apa yang dijangka diberikan oleh mana-mana satu pengukuran; ia mungkin juga tempat yang zarah tidak pernah ditemui (nod).</p>
      <p><b>Contoh.</b> Keadaan dasar kotak, |ψ|<sup>2</sup> = (2/<i>L</i>) sin<sup>2</sup>(π<i>x</i>/<i>L</i>):</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\langle x\rangle &= \frac{L}{2} \\ \langle x^2\rangle &= L^2\Big(\frac13 - \frac{1}{2\pi^2}\Big) = ${M.X2.toFixed(4)}\,L^2 \\ \sigma_x &= L\sqrt{\frac{1}{12} - \frac{1}{2\pi^2}} = ${M.SIGMA.toFixed(3)}\,L\end{aligned}`)}</div>
      <p>Bagi elektron dalam kotak selebar ${M.L} nm, σ<sub><i>x</i></sub> = ${M.SIGMA.toFixed(2)} nm. Rajah melukis ${M.EXP.n} pengukuran: min dan serakannya menetap pada nilai ini apabila bilangannya bertambah.</p>
      <p>Resipi yang sama berfungsi bagi sebarang fungsi <i>x</i>: ⟨<i>V</i>⟩ = ∫<i>V</i>(<i>x</i>)|Ψ|<sup>2</sup> <i>dx</i>, sebagai contoh.</p>`,
    cam: { target: [ST.expect, -0.4, 0], az: 0, el: 4, dist: 27 }, lit: 'mean', look: {}, scene: 'expect',
    fig: "Pengukuran mengisi |ψ|²",
  },
  {
    kicker: '2.3', title: "Momentum sebagai operator", sub: "p̂ = −iħ ∂/∂x",
    body: `
      <p class="lede">Gelombang dengan nombor gelombang tertentu, Ψ = <i>e</i><sup><i>i</i>(<i>kx</i> − ω<i>t</i>)</sup>, mempunyai momentum de Broglie <i>p</i> = ħ<i>k</i>. Membezakannya membawa <i>k</i> itu turun:</p>
      <div class="eq">${tex(String.raw`-i\hbar\frac{\partial}{\partial x}e^{i(kx-\omega t)} = \hbar k\,e^{i(kx-\omega t)}`)}</div>
      <p>Jadi dalam mekanik kuantum momentum menjadi <b>operator</b>, arahan yang bertindak pada Ψ:</p>
      <div class="eq">${tex(String.raw`\hat p = -i\hbar\frac{\partial}{\partial x}, \qquad \langle p\rangle = \int \Psi^*\Big(-i\hbar\frac{\partial\Psi}{\partial x}\Big)dx`)}</div>
      <p>Gelombang satah ialah <b>fungsi eigen</b> bagi <i>p̂</i>: bertindak padanya memberi semula fungsi yang sama didarab nombor, momentumnya. Perhatikan |Ψ|<sup>2</sup> = 1 di mana-mana: momentum tertentu bermakna kedudukan yang langsung tidak diketahui, seperti yang dituntut oleh prinsip ketakpastian.</p>
      <p><b>Contoh.</b> Elektron dengan λ = ${M.PW.lam} nm mempunyai <i>k</i> = 2π/λ = ${M.PW_K.toFixed(2)} nm<sup>−1</sup>, jadi</p>
      <div class="eq">${tex(String.raw`\begin{aligned}p &= \hbar k = ${ts(M.PW_P, 3)}\ \text{kg}\cdot\text{m/s} \\ E &= \frac{\hbar^2k^2}{2m_e} = ${M.PW_E.toFixed(2)}\ \text{eV}\end{aligned}`)}</div>
      <p>Fungsi gelombang nyata, seperti gelombang pegun dalam kotak, mempunyai ⟨<i>p</i>⟩ = 0: kamiran di atas kemudian menjadi khayalan tulen, dan nilai jangkaan mestilah nyata, jadi ia lenyap. Ia terdiri daripada <i>e</i><sup><i>ikx</i></sup> dan <i>e</i><sup>−<i>ikx</i></sup> yang sama banyak, bergerak ke kiri dan ke kanan.</p>`,
    cam: PLANE_CAM, lit: 'wave1', look: {}, scene: 'plane',
    fig: "Momentum tertentu: e^(ikx)",
  },
  {
    kicker: '2.4', title: "Persamaan Schrödinger", sub: "bagaimana Ψ berubah mengikut masa",
    body: `
      <p class="lede">Persamaan Erwin Schrödinger (1926) bagi mekanik kuantum seperti <i>F</i> = <i>ma</i> bagi mekanik: diberi Ψ sekarang dan tenaga keupayaan <i>V</i>(<i>x</i>), ia menentukan Ψ pada setiap masa kemudian.</p>
      <div class="eq">${tex(String.raw`i\hbar\frac{\partial\Psi}{\partial t} = -\frac{\hbar^2}{2m}\frac{\partial^2\Psi}{\partial x^2} + V(x)\Psi`)}</div>
      <p>Sebelah kanan ialah <b>Hamiltonian</b>, operator tenaga jumlah <i>Ĥ</i> = <i>p̂</i><sup>2</sup>/2<i>m</i> + <i>V</i>, yang bertindak pada Ψ.</p>
      <p>Bagi zarah bebas (<i>V</i> = 0) gelombang satah menyelesaikannya jika ħω = ħ<sup>2</sup><i>k</i><sup>2</sup>/2<i>m</i>, iaitu <i>E</i> = <i>p</i><sup>2</sup>/2<i>m</i>. Oleh sebab ω bertambah sebagai <i>k</i><sup>2</sup>, menggandakan nombor gelombang menjadikan fasa berputar empat kali lebih laju (dua heliks dalam rajah). Puncak bergerak pada <b>halaju fasa</b> ω/<i>k</i> = ħ<i>k</i>/2<i>m</i>, separuh laju zarah. Bagi elektron ${M.PW.lam} nm: <i>v</i> = <i>p</i>/<i>m</i> = ${sci(M.PW_V)} m/s, puncak pada ${sci(M.PW_VPH)} m/s. (Bab 4 menunjukkan bahawa paket, iaitu zarah itu sendiri, bergerak pada laju penuh.)</p>
      <p>Persamaan ini linear: jika Ψ<sub>1</sub> dan Ψ<sub>2</sub> ialah penyelesaian, begitu juga sebarang <i>c</i><sub>1</sub>Ψ<sub>1</sub> + <i>c</i><sub>2</sub>Ψ<sub>2</sub>. Itulah <b>prinsip superposisi</b> di sebalik dua celah. Dan ia mengekalkan jumlah kebarangkalian pada 1 sepanjang masa, jadi fungsi gelombang yang dinormalkan sekali kekal ternormal.</p>`,
    cam: PLANE_CAM, lit: 'wave2', look: {}, scene: 'plane',
    fig: "k dua kali ganda, ω empat kali ganda",
  },
  {
    kicker: '2.5', title: "Keadaan pegun", sub: "pemisahan pemboleh ubah",
    body: `
      <p class="lede">Apabila <i>V</i> tidak bergantung pada masa, cuba Ψ(<i>x</i>, <i>t</i>) = ψ(<i>x</i>)φ(<i>t</i>). Persamaan terbahagi dua: φ(<i>t</i>) = <i>e</i><sup>−<i>iEt</i>/ħ</sup>, dan ψ mesti memenuhi <b>persamaan Schrödinger tak bersandar masa</b></p>
      <div class="eq">${tex(String.raw`-\frac{\hbar^2}{2m}\frac{d^2\psi}{dx^2} + V\psi = E\psi, \quad\text{that is}\quad \hat H\psi = E\psi`)}</div>
      <p>Penyelesaiannya ialah keadaan bertenaga tertentu. Dalam setiap satu, hanya fasa berputar, jadi |Ψ|<sup>2</sup> = |ψ|<sup>2</sup> tidak pernah berubah: <b>keadaan pegun</b> (atas rajah). Setiap nilai jangkaan di dalamnya adalah malar.</p>
      <p>Apa-apa yang bergerak ialah superposisi keadaan pegun bertenaga berbeza. Bagi dua daripadanya,</p>
      <div class="eq">${tex(String.raw`|\Psi|^2 = \tfrac12\big[\psi_1^2 + \psi_2^2 + 2\psi_1\psi_2\cos\big((E_2 - E_1)t/\hbar\big)\big]`)}</div>
      <p>yang berayun ke depan dan ke belakang dengan kala <i>h</i>/(<i>E</i><sub>2</sub> − <i>E</i><sub>1</sub>) (bawah).</p>
      <p><b>Contoh.</b> Elektron dalam kotak ${M.L} nm mempunyai <i>E</i><sub>1</sub> = ${M.E1.toFixed(3)} eV dan <i>E</i><sub>2</sub> = 4<i>E</i><sub>1</sub> = ${M.E2.toFixed(3)} eV (bab 3). Dalam (ψ<sub>1</sub> + ψ<sub>2</sub>)/√2:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}T &= \frac{h}{E_2 - E_1} = \frac{${ts(M.H_EV, 3)}\ \text{eV}\cdot\text{s}}{${M.DE.toFixed(3)}\ \text{eV}} = ${M.PERIOD.toFixed(2)}\ \text{fs} \\ \langle x\rangle &= \frac{L}{2} - \frac{16L}{9\pi^2}\cos\omega t\end{aligned}`)}</div>
      <p>⟨<i>x</i>⟩ berayun ${M.XAMP.toFixed(3)}<i>L</i> pada kedua-dua belah pertengahan. Pengukuran tenaga memberi ${M.E1.toFixed(3)} eV atau ${M.E2.toFixed(3)} eV, masing-masing separuh masa, tidak pernah purata ${M.E_MEAN.toFixed(3)} eV.</p>`,
    cam: { target: [ST.slosh, -1.4, 0], az: 14, el: 8, dist: 30 }, lit: 'super', look: {}, scene: 'slosh',
    fig: "Satu keadaan pegun, dan dua yang berayun",
  },
];

export const PLATES = {
  wave1: { text: "Gelombang satah e^(i(kx − ωt)), dilukis sebagai heliks: bahagian nyata ke atas, bahagian khayalan ke arah anda. Anak panah di hujung kiri ialah ψ pada x = 0 sebagai titik dalam satah kompleks, berputar pada ω.", facts: () => [['momentum', "p = ħk"], ['|ψ|²', "1 di mana-mana"]] },
  wave2: { text: "Gelombang dengan nombor gelombang dua kali ganda: momentum dua kali ganda, tenaga empat kali ganda, jadi fasanya berputar empat kali lebih laju.", facts: () => [['k', '2k'], ["ω = ħk²/2m", '4ω']] },
  modsq: { text: "Ketumpatan kebarangkalian gelombang satah: sama pada setiap x. Momentum tertentu menjadikan kedudukan langsung tidak diketahui.", facts: () => [['|e^(iθ)|²', '1']] },
  walls: { text: "Dinding telaga segi empat sama tak terhingga: zarah tidak boleh berada di luarnya, jadi ψ ialah sifar di sana.", facts: () => [['width', 'L']] },
  psi: { text: "Fungsi gelombang itu sendiri. Nilainya bukan kebarangkalian; ia boleh negatif, atau kompleks.", facts: () => [['ψ(x)', "√(2/L) sin(πx/L)"], ['units', '1/√length']] },
  rho: { text: "Ketumpatan kebarangkalian |ψ|²: kebarangkalian per unit panjang. Jumlah luasnya 1.", facts: () => [['peak', "2/L pada x = L/2"], ['area', '1']] },
  area: { text: "Kebarangkalian menemui zarah antara 0 dan b: luas di bawah |ψ|² sehingga b.", facts: s => { const b = M.bornB(s.c); return [['b', `${b.toFixed(2)}L`], ['P(0 < x < b)', M.wellP(1, b, 1).toFixed(3)]]; } },
  hist: { text: "Histogram kedudukan yang diukur, masing-masing daripada zarah baharu dalam keadaan yang sama, diskalakan supaya luasnya 1.", facts: s => [['measurements', `${M.expN(s.c)}`]] },
  density: { text: "|ψ|², lengkung yang dihampiri oleh histogram apabila ukuran bertimbun.", facts: () => [['⟨x⟩', '0.5L'], ['σx', `${M.SIGMA.toFixed(3)}L`]] },
  mean: { text: "Min berjalan bagi ukuran, menghampiri ⟨x⟩ = ∫x|ψ|² dx = L/2.", facts: s => { const n = M.expN(s.c); return [["min setakat ini", n > 1 ? `${M.runMean(n).toFixed(3)}L` : '—'], ['⟨x⟩', '0.500L']]; } },
  spread: { text: "Satu sisihan piawai pada kedua-dua belah min, menghampiri σx.", facts: s => { const n = M.expN(s.c); return [["serakan setakat ini", n > 1 ? `${M.runSigma(n).toFixed(3)}L` : '—'], ['σx', `${M.SIGMA.toFixed(3)}L`]]; } },
  stat: { text: "Keadaan dasar Ψ₁ = φ₁(x)e^(−iE₁t/ħ). Bentuknya tidak pernah berubah; hanya fasanya berputar.", facts: () => [["E₁ (1 nm, elektron)", `${M.E1.toFixed(3)} eV`]] },
  statrho: { text: "|Ψ₁|² = |φ₁|²: fasa dibatalkan, jadi ketumpatan kebarangkalian sama pada setiap detik.", facts: () => [["berubah mengikut masa", 'no']] },
  super: { text: "|Ψ|² bagi (φ₁ + φ₂)/√2. Sebutan silang berputar pada (E₂ − E₁)/ħ, jadi kebarangkalian berayun dari satu sisi ke sisi lain.", facts: s => [['period', `${M.PERIOD.toFixed(2)} fs`], ["⟨x⟩ sekarang", `${M.xMean(M.sloshW(s.c)).toFixed(2)}L`]] },
  xmean: { text: "⟨x⟩ = L/2 − (16L/9π²) cos ωt, berayun mengelilingi pertengahan telaga.", facts: s => [['⟨x⟩', `${M.xMean(M.sloshW(s.c)).toFixed(3)}L`], ['amplitude', `${M.XAMP.toFixed(3)}L`]] },
};
