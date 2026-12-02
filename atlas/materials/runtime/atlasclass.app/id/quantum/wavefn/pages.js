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
    kicker: "Bab 2", title: "Fungsi gelombang", sub: "aturan Born dan persamaan Schrödinger",
    body: `
      <p class="lede">Dalam mekanika kuantum, segala sesuatu yang dapat diketahui tentang partikel terkandung dalam satu fungsi bernilai kompleks, yaitu <b>fungsi gelombang</b>nya Ψ(<i>x</i>, <i>t</i>). Ia bukan gelombang dalam medium apa pun, dan tidak dapat diukur secara langsung. Ia memberikan probabilitas.</p>
      <p>Gambar menggambarkan gelombang kompleks sebagai heliks: bagian realnya naik ke atas halaman, bagian imajinernya ke arahmu. Setiap titik memiliki besar dan fase, dan seiring waktu berjalan, fase itu berputar.</p>
      <p>Bab ini menguraikan aturannya: apa arti Ψ (aturan Born), bagaimana mendapatkan rata-rata darinya (nilai harapan), bagaimana momentum masuk (sebagai operator), bagaimana Ψ berubah menurut waktu (persamaan Schrödinger), dan keadaan istimewa yang probabilitasnya tidak pernah berubah (keadaan stasioner).</p>`,
    cam: PLANE_CAM, lit: 'wave1', look: {}, scene: 'plane',
    fig: "Gelombang kompleks, digambar sebagai heliks",
  },
  {
    kicker: '2.1', title: "Aturan Born", sub: "|Ψ|² adalah rapat probabilitas",
    body: `
      <p class="lede">Tafsiran Max Born (1926): probabilitas menemukan partikel di antara <i>a</i> dan <i>b</i> pada waktu <i>t</i> adalah luas di bawah |Ψ|<sup>2</sup> di sana,</p>
      <div class="eq">${tex(String.raw`P(a < x < b) = \int_a^b |\Psi(x,t)|^2\,dx, \qquad |\Psi|^2 = \Psi^*\Psi`)}</div>
      <p>Jadi |Ψ|<sup>2</sup> adalah probabilitas <i>per satuan panjang</i>, dan Ψ bersatuan 1/√panjang. Karena partikel berada di suatu tempat, totalnya harus 1. Fungsi gelombang yang memenuhi ini <b>ternormalisasi</b>:</p>
      <div class="eq">${tex(String.raw`\int_{-\infty}^{\infty} |\Psi(x,t)|^2\,dx = 1`)}</div>
      <p><b>Menormalkan.</b> Ambil Ψ = <i>A x</i>(<i>L</i> − <i>x</i>) di dalam kotak dari 0 sampai <i>L</i>, nol di luar. Maka ∫<i>A</i><sup>2</sup><i>x</i><sup>2</sup>(<i>L</i> − <i>x</i>)<sup>2</sup> <i>dx</i> = <i>A</i><sup>2</sup><i>L</i><sup>5</sup>/${M.NORM_A2}, sehingga <i>A</i> = √(${M.NORM_A2}/<i>L</i><sup>5</sup>).</p>
      <p><b>Contoh.</b> Keadaan pada gambar adalah partikel pada tingkat terendah kotak selebar <i>L</i>, ψ = √(2/<i>L</i>) sin(π<i>x</i>/<i>L</i>). Peluang menemukannya di seperempat pertama:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}P &= \frac{2}{L}\int_0^{L/4}\sin^2\frac{\pi x}{L}\,dx = \frac14 - \frac{1}{2\pi} \\ &= ${M.BORN_P.toFixed(4)}\end{aligned}`)}</div>
      <p>Kurang dari seperempat, karena |ψ|<sup>2</sup> kecil di dekat dinding. Pengukuran memberikan satu tempat yang pasti; aturan Born menyatakan seberapa sering setiap tempat muncul pada banyak partikel yang disiapkan secara identik.</p>`,
    cam: { target: [ST.born, -0.6, 0], az: 0, el: 4, dist: 27 }, lit: 'area', look: {}, scene: 'born',
    fig: "Luas di bawah |ψ|² adalah probabilitas",
  },
  {
    kicker: '2.2', title: "Nilai harapan", sub: "rata-rata dari banyak pengukuran",
    body: `
      <p class="lede">Ukur <i>x</i> pada banyak partikel yang semuanya disiapkan dalam keadaan Ψ yang sama. Hasilnya tersebar, dan histogramnya mengisi |Ψ|<sup>2</sup>. Rata-ratanya adalah <b>nilai harapan</b>:</p>
      <div class="eq">${tex(String.raw`\langle x\rangle = \int x\,|\Psi|^2\,dx, \qquad \langle x^2\rangle = \int x^2|\Psi|^2\,dx`)}</div>
      <p>dan sebarannya adalah simpangan baku</p>
      <div class="eq">${tex(String.raw`\sigma_x = \sqrt{\langle x^2\rangle - \langle x\rangle^2}`)}</div>
      <p>⟨<i>x</i>⟩ bukan apa yang diharapkan diberikan oleh satu pengukuran; nilai itu bahkan mungkin tempat yang tidak pernah ditemukan partikelnya (sebuah simpul).</p>
      <p><b>Contoh.</b> Keadaan dasar kotak, |ψ|<sup>2</sup> = (2/<i>L</i>) sin<sup>2</sup>(π<i>x</i>/<i>L</i>):</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\langle x\rangle &= \frac{L}{2} \\ \langle x^2\rangle &= L^2\Big(\frac13 - \frac{1}{2\pi^2}\Big) = ${M.X2.toFixed(4)}\,L^2 \\ \sigma_x &= L\sqrt{\frac{1}{12} - \frac{1}{2\pi^2}} = ${M.SIGMA.toFixed(3)}\,L\end{aligned}`)}</div>
      <p>Untuk elektron dalam kotak selebar ${M.L} nm, σ<sub><i>x</i></sub> = ${M.SIGMA.toFixed(2)} nm. Gambar menggambarkan ${M.EXP.n} pengukuran: rata-rata dan sebarannya menetap pada nilai-nilai ini seiring bertambahnya cacah.</p>
      <p>Resep yang sama berlaku untuk fungsi apa pun dari <i>x</i>: misalnya ⟨<i>V</i>⟩ = ∫<i>V</i>(<i>x</i>)|Ψ|<sup>2</sup> <i>dx</i>.</p>`,
    cam: { target: [ST.expect, -0.4, 0], az: 0, el: 4, dist: 27 }, lit: 'mean', look: {}, scene: 'expect',
    fig: "Pengukuran mengisi |ψ|²",
  },
  {
    kicker: '2.3', title: "Momentum sebagai operator", sub: "p̂ = −iħ ∂/∂x",
    body: `
      <p class="lede">Gelombang dengan bilangan gelombang pasti, Ψ = <i>e</i><sup><i>i</i>(<i>kx</i> − ω<i>t</i>)</sup>, memiliki momentum de Broglie <i>p</i> = ħ<i>k</i>. Mendiferensialkannya membawa turun <i>k</i> itu:</p>
      <div class="eq">${tex(String.raw`-i\hbar\frac{\partial}{\partial x}e^{i(kx-\omega t)} = \hbar k\,e^{i(kx-\omega t)}`)}</div>
      <p>Jadi dalam mekanika kuantum, momentum menjadi sebuah <b>operator</b>, suatu instruksi yang bekerja pada Ψ:</p>
      <div class="eq">${tex(String.raw`\hat p = -i\hbar\frac{\partial}{\partial x}, \qquad \langle p\rangle = \int \Psi^*\Big(-i\hbar\frac{\partial\Psi}{\partial x}\Big)dx`)}</div>
      <p>Gelombang bidang adalah <b>fungsi eigen</b> dari <i>p̂</i>: bekerja padanya mengembalikan fungsi yang sama dikalikan bilangan, yaitu momentumnya. Perhatikan |Ψ|<sup>2</sup> = 1 di mana-mana: momentum yang pasti berarti posisi yang sama sekali tidak diketahui, seperti yang dituntut prinsip ketidakpastian.</p>
      <p><b>Contoh.</b> Elektron dengan λ = ${M.PW.lam} nm memiliki <i>k</i> = 2π/λ = ${M.PW_K.toFixed(2)} nm<sup>−1</sup>, sehingga</p>
      <div class="eq">${tex(String.raw`\begin{aligned}p &= \hbar k = ${ts(M.PW_P, 3)}\ \text{kg}\cdot\text{m/s} \\ E &= \frac{\hbar^2k^2}{2m_e} = ${M.PW_E.toFixed(2)}\ \text{eV}\end{aligned}`)}</div>
      <p>Fungsi gelombang real, seperti gelombang berdiri dalam kotak, memiliki ⟨<i>p</i>⟩ = 0: integral di atas kemudian murni imajiner, dan nilai harapan harus real, sehingga nilainya lenyap. Fungsi itu terdiri atas bagian yang sama besar <i>e</i><sup><i>ikx</i></sup> dan <i>e</i><sup>−<i>ikx</i></sup>, bergerak ke kiri dan ke kanan.</p>`,
    cam: PLANE_CAM, lit: 'wave1', look: {}, scene: 'plane',
    fig: "Momentum pasti: e^(ikx)",
  },
  {
    kicker: '2.4', title: "Persamaan Schrödinger", sub: "bagaimana Ψ berubah menurut waktu",
    body: `
      <p class="lede">Persamaan Erwin Schrödinger (1926) bagi mekanika kuantum adalah seperti <i>F</i> = <i>ma</i> bagi mekanika: dengan Ψ sekarang dan energi potensial <i>V</i>(<i>x</i>), persamaan itu menentukan Ψ pada setiap waktu berikutnya.</p>
      <div class="eq">${tex(String.raw`i\hbar\frac{\partial\Psi}{\partial t} = -\frac{\hbar^2}{2m}\frac{\partial^2\Psi}{\partial x^2} + V(x)\Psi`)}</div>
      <p>Ruas kanan adalah <b>Hamiltonian</b>, operator energi total <i>Ĥ</i> = <i>p̂</i><sup>2</sup>/2<i>m</i> + <i>V</i>, yang bekerja pada Ψ.</p>
      <p>Untuk partikel bebas (<i>V</i> = 0), gelombang bidang menyelesaikannya jika ħω = ħ<sup>2</sup><i>k</i><sup>2</sup>/2<i>m</i>, yaitu <i>E</i> = <i>p</i><sup>2</sup>/2<i>m</i>. Karena ω bertambah sebagai <i>k</i><sup>2</sup>, menggandakan bilangan gelombang membuat fase berputar empat kali lebih cepat (kedua heliks pada gambar). Puncak-puncak gelombang bergerak dengan <b>kecepatan fase</b> ω/<i>k</i> = ħ<i>k</i>/2<i>m</i>, setengah laju partikel. Untuk elektron ${M.PW.lam} nm: <i>v</i> = <i>p</i>/<i>m</i> = ${sci(M.PW_V)} m/s, puncak gelombang pada ${sci(M.PW_VPH)} m/s. (Bab 4 menunjukkan bahwa paket gelombang, yaitu partikel itu sendiri, bergerak dengan laju penuh.)</p>
      <p>Persamaan ini linear: bila Ψ<sub>1</sub> dan Ψ<sub>2</sub> adalah solusi, demikian pula <i>c</i><sub>1</sub>Ψ<sub>1</sub> + <i>c</i><sub>2</sub>Ψ<sub>2</sub>. Itulah <b>prinsip superposisi</b> di balik dua celah. Dan persamaan ini menjaga probabilitas total tetap 1 sepanjang waktu, sehingga fungsi gelombang yang sekali dinormalkan tetap ternormalisasi.</p>`,
    cam: PLANE_CAM, lit: 'wave2', look: {}, scene: 'plane',
    fig: "k dua kali, ω empat kali",
  },
  {
    kicker: '2.5', title: "Keadaan stasioner", sub: "pemisahan variabel",
    body: `
      <p class="lede">Bila <i>V</i> tidak bergantung pada waktu, coba Ψ(<i>x</i>, <i>t</i>) = ψ(<i>x</i>)φ(<i>t</i>). Persamaan terbagi menjadi dua: φ(<i>t</i>) = <i>e</i><sup>−<i>iEt</i>/ħ</sup>, dan ψ harus memenuhi <b>persamaan Schrödinger tak bergantung waktu</b></p>
      <div class="eq">${tex(String.raw`-\frac{\hbar^2}{2m}\frac{d^2\psi}{dx^2} + V\psi = E\psi, \quad\text{that is}\quad \hat H\psi = E\psi`)}</div>
      <p>Solusinya adalah keadaan-keadaan berenergi pasti. Pada masing-masing, hanya fase yang berputar, sehingga |Ψ|<sup>2</sup> = |ψ|<sup>2</sup> tidak pernah berubah: sebuah <b>keadaan stasioner</b> (bagian atas gambar). Setiap nilai harapan di dalamnya konstan.</p>
      <p>Apa pun yang bergerak adalah superposisi keadaan stasioner berenergi berbeda. Untuk dua di antaranya,</p>
      <div class="eq">${tex(String.raw`|\Psi|^2 = \tfrac12\big[\psi_1^2 + \psi_2^2 + 2\psi_1\psi_2\cos\big((E_2 - E_1)t/\hbar\big)\big]`)}</div>
      <p>yang bergoyang bolak-balik dengan periode <i>h</i>/(<i>E</i><sub>2</sub> − <i>E</i><sub>1</sub>) (bagian bawah).</p>
      <p><b>Contoh.</b> Elektron dalam kotak ${M.L} nm memiliki <i>E</i><sub>1</sub> = ${M.E1.toFixed(3)} eV dan <i>E</i><sub>2</sub> = 4<i>E</i><sub>1</sub> = ${M.E2.toFixed(3)} eV (bab 3). Dalam (ψ<sub>1</sub> + ψ<sub>2</sub>)/√2:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}T &= \frac{h}{E_2 - E_1} = \frac{${ts(M.H_EV, 3)}\ \text{eV}\cdot\text{s}}{${M.DE.toFixed(3)}\ \text{eV}} = ${M.PERIOD.toFixed(2)}\ \text{fs} \\ \langle x\rangle &= \frac{L}{2} - \frac{16L}{9\pi^2}\cos\omega t\end{aligned}`)}</div>
      <p>⟨<i>x</i>⟩ berayun ${M.XAMP.toFixed(3)}<i>L</i> di kedua sisi tengah. Pengukuran energi memberikan ${M.E1.toFixed(3)} eV atau ${M.E2.toFixed(3)} eV, masing-masing separuh waktu, tidak pernah rata-ratanya ${M.E_MEAN.toFixed(3)} eV.</p>`,
    cam: { target: [ST.slosh, -1.4, 0], az: 14, el: 8, dist: 30 }, lit: 'super', look: {}, scene: 'slosh',
    fig: "Satu keadaan stasioner, dan dua yang bergoyang",
  },
];

export const PLATES = {
  wave1: { text: "Gelombang bidang e^(i(kx − ωt)), digambar sebagai heliks: bagian real ke atas, bagian imajiner ke arahmu. Anak panah di ujung kiri adalah ψ pada x = 0 sebagai titik pada bidang kompleks, berputar pada ω.", facts: () => [['momentum', "p = ħk"], ['|ψ|²', "1 di mana-mana"]] },
  wave2: { text: "Gelombang dengan bilangan gelombang dua kali lipat: momentum dua kali lipat, energi empat kali lipat, sehingga fasenya berputar empat kali lebih cepat.", facts: () => [['k', '2k'], ["ω = ħk²/2m", '4ω']] },
  modsq: { text: "Rapat probabilitas gelombang bidang: sama di setiap x. Momentum yang pasti membuat posisi sama sekali tidak diketahui.", facts: () => [['|e^(iθ)|²', '1']] },
  walls: { text: "Dinding sumur kuadrat tak hingga: partikel tidak dapat berada di luarnya, sehingga ψ nol di sana.", facts: () => [['width', 'L']] },
  psi: { text: "Fungsi gelombang itu sendiri. Nilainya bukan probabilitas; ia dapat negatif, atau kompleks.", facts: () => [['ψ(x)', "√(2/L) sin(πx/L)"], ['units', '1/√length']] },
  rho: { text: "Rapat probabilitas |ψ|²: probabilitas per satuan panjang. Luas totalnya 1.", facts: () => [['peak', "2/L pada x = L/2"], ['area', '1']] },
  area: { text: "Probabilitas menemukan partikel antara 0 dan b: luas di bawah |ψ|² sampai b.", facts: s => { const b = M.bornB(s.c); return [['b', `${b.toFixed(2)}L`], ['P(0 < x < b)', M.wellP(1, b, 1).toFixed(3)]]; } },
  hist: { text: "Histogram posisi terukur, masing-masing dari partikel baru dalam keadaan yang sama, diskalakan sehingga luasnya 1.", facts: s => [['measurements', `${M.expN(s.c)}`]] },
  density: { text: "|ψ|², kurva yang didekati histogram saat pengukuran menumpuk.", facts: () => [['⟨x⟩', '0.5L'], ['σx', `${M.SIGMA.toFixed(3)}L`]] },
  mean: { text: "Rata-rata berjalan dari pengukuran, mendekati ⟨x⟩ = ∫x|ψ|² dx = L/2.", facts: s => { const n = M.expN(s.c); return [["rata-rata sejauh ini", n > 1 ? `${M.runMean(n).toFixed(3)}L` : '—'], ['⟨x⟩', '0.500L']]; } },
  spread: { text: "Satu simpangan baku di kedua sisi rata-rata, mendekati σx.", facts: s => { const n = M.expN(s.c); return [["sebaran sejauh ini", n > 1 ? `${M.runSigma(n).toFixed(3)}L` : '—'], ['σx', `${M.SIGMA.toFixed(3)}L`]]; } },
  stat: { text: "Keadaan dasar Ψ₁ = φ₁(x)e^(−iE₁t/ħ). Bentuknya tidak pernah berubah; hanya fasenya yang berputar.", facts: () => [["E₁ (1 nm, elektron)", `${M.E1.toFixed(3)} eV`]] },
  statrho: { text: "|Ψ₁|² = |φ₁|²: fase saling meniadakan, sehingga rapat probabilitas sama di setiap saat.", facts: () => [["berubah menurut waktu", 'no']] },
  super: { text: "|Ψ|² untuk (φ₁ + φ₂)/√2. Suku silang berputar pada (E₂ − E₁)/ħ, sehingga probabilitas bergoyang dari satu sisi ke sisi lain.", facts: s => [['period', `${M.PERIOD.toFixed(2)} fs`], ["⟨x⟩ sekarang", `${M.xMean(M.sloshW(s.c)).toFixed(2)}L`]] },
  xmean: { text: "⟨x⟩ = L/2 − (16L/9π²) cos ωt, berayun di sekitar tengah sumur.", facts: s => [['⟨x⟩', `${M.xMean(M.sloshW(s.c)).toFixed(3)}L`], ['amplitude', `${M.XAMP.toFixed(3)}L`]] },
};
