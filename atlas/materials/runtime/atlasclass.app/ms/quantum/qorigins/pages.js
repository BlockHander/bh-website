// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 1) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const split = (x, n) => { let e = Math.floor(Math.log10(Math.abs(x))), m = x / 10 ** e; if (+Math.abs(m).toFixed(n) >= 10) { e++; m /= 10; } return [m.toFixed(n), e]; };
const sci = (x, n = 2) => { const [m, e] = split(x, n); return `${m.replace('-', '−')} × 10<sup>${e < 0 ? '−' : ''}${Math.abs(e)}</sup>`; };
const ts = (x, n = 2) => { const [m, e] = split(x, n); return `${m}\\times 10^{${e}}`; };
const eV = (x, n = 2) => `${f(x, n)} eV`;

export const PAGES = [
  {
    kicker: "Bab 1", title: "Idea kuantum", sub: "tenaga dalam ketulan, zarah sebagai gelombang",
    body: `
      <p class="lede">Tembakkan elektron ke arah dua celah satu demi satu. Setiap satu mendarat pada satu titik, seperti zarah. Tetapi selepas beribu-ribu, titik itu bertimbun menjadi jalur: corak interferens gelombang yang melalui kedua-dua celah serentak.</p>
      <p>Tiada gambaran daripada kehidupan harian yang sesuai dengannya. Fizik klasik mengelaskan dunia kepada zarah, yang mempunyai kedudukan, dan gelombang, yang merebak dan berinterferens. Antara 1900 dan 1927 satu siri eksperimen menunjukkan bahawa cahaya dan jirim kedua-duanya, dan bukan kedua-duanya: ia bergerak seperti gelombang dan dikesan seperti zarah.</p>
      <p>Bab ini mengikuti siri itu: ketulan tenaga Planck, foton Einstein, gelombang jirim de Broglie, dua celah yang memaksa kita menambah <i>amplitud</i> dan bukan kebarangkalian, dan prinsip ketakpastian yang datang bersama penerangan zarah dengan gelombang.</p>`,
    cam: { target: [ST.slits - 0.6, -0.4, 0], az: 6, el: 6, dist: 32 }, lit: 'pattern', look: {}, scene: 'slits',
    fig: "Elektron, satu demi satu, membina jalur",
  },
  {
    kicker: '1.1', title: "Kuantum Planck", sub: "spektrum jasad hitam dan E = nhf",
    body: `
      <p class="lede">Objek panas berpijar dengan spektrum yang bergantung hanya pada suhunya. Sekitar 1900 fizik klasik tidak dapat menghasilkan lengkung itu.</p>
      <p>Anggap sinaran dalam rongga panas sebagai gelombang pegun, atau mod. Bilangan mod bagi setiap unit panjang gelombang bertambah sebagai 1/λ<sup>4</sup>, dan statistik klasik memberi setiap mod tenaga purata <i>kT</i>. Bersama-sama ia memberi <b>hukum Rayleigh–Jeans</b>, yang sepadan pada panjang gelombang panjang dan lari ke infiniti pada yang pendek, “malapetaka ultraungu” (biru dalam rajah).</p>
      <p>Pada 1900 Max Planck menemui lengkung yang sepadan (merah) dengan menganggap bahawa mod berfrekuensi <i>f</i> hanya boleh memegang tenaga dalam ketulan bulat:</p>
      <div class="eq">${tex(String.raw`E_n = nhf, \quad n = 0, 1, 2, \dots`)}</div>
      <p>Dengan memberi pemberat setiap <i>n</i> menggunakan faktor Boltzmann <i>e</i><sup>−<i>E</i><sub><i>n</i></sub>/<i>kT</i></sup>, tenaga purata mod menjadi</p>
      <div class="eq">${tex(String.raw`\langle E\rangle = \frac{hf}{e^{hf/kT} - 1}`)}</div>
      <p>Bagi <i>f</i> rendah, ketulan itu kecil berbanding <i>kT</i> dan ⟨<i>E</i>⟩ → <i>kT</i>, jawapan klasik. Bagi <i>f</i> tinggi, satu ketulan menelan lebih banyak daripada yang biasanya dapat dibekalkan oleh haba, jadi mod itu hampir kosong dan lengkung menurun.</p>
      <p><b>Contoh.</b> Permukaan Matahari kira-kira ${M.SUN.T} K. Ambil mod pada ${M.SUN.lam} nm:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}hf &= \frac{hc}{\lambda} = \frac{${M.HC.toFixed(1)}}{${M.SUN.lam}} = ${M.SUN_HF.toFixed(2)}\ \text{eV}, \quad kT = ${M.SUN_KT.toFixed(3)}\ \text{eV} \\ \langle E\rangle &= \frac{${M.SUN_HF.toFixed(2)}}{e^{${M.SUN_X.toFixed(2)}} - 1} = ${M.SUN_AVG.toFixed(4)}\ \text{eV}\end{aligned}`)}</div>
      <p>Fizik klasik akan memberi mod itu ${M.SUN_KT.toFixed(2)} eV, kira-kira ${f(M.SUN_RATIO, 0)} kali terlalu banyak. Puncaknya terletak pada λ<sub>max</sub> = <i>b</i>/<i>T</i> = ${f(M.SUN_PEAK, 0)} nm (hukum Wien, <i>b</i> = ${sci(M.WIEN, 3)} m·K), di tengah jalur nampak.</p>
      <p><i>h</i> = ${sci(M.H, 4)} J·s ialah <b>pemalar Planck</b>. Sejak 2019 ia tepat mengikut takrifan: kilogram kini ditakrifkan daripadanya.</p>`,
    cam: { target: [ST.bb, -0.1, 0], az: 0, el: 4, dist: 29 }, lit: 'rj', look: {}, scene: 'bb',
    fig: "Lengkung Planck, dan lengkung klasik",
  },
  {
    kicker: '1.2', title: "Foton", sub: "cahaya diserap satu kuantum pada satu masa",
    body: `
      <p class="lede">Pada 1905 Einstein melangkah lebih jauh daripada Planck: cahaya sendiri datang dalam kuantum, kemudian dinamakan <b>foton</b>, masing-masing dengan</p>
      <div class="eq">${tex(String.raw`E = hf = \frac{hc}{\lambda}, \qquad p = \frac{h}{\lambda}`)}</div>
      <p><b>Kesan fotoelektrik</b> menunjukkannya. Cahaya membebaskan elektron daripada logam hanya di atas frekuensi ambang, tidak kira betapa teranginya; di atasnya, tenaga elektron terpantas meningkat dengan frekuensi dan bukan dengan kecerahan. Satu foton memberi semua tenaganya kepada satu elektron, yang memerlukan <b>fungsi kerja</b> φ untuk terlepas:</p>
      <div class="eq">${tex(String.raw`K_\text{max} = hf - \phi`)}</div>
      <p><b>Contoh.</b> Logam dengan φ = ${eV(M.PE.phi)} dalam cahaya ${M.PE.lam} nm: <i>hf</i> = ${M.HC.toFixed(1)}/${M.PE.lam} = ${eV(M.PE_E)}, jadi <i>K</i><sub>max</sub> = ${eV(M.PE_K)} dan elektron terpantas keluar pada ${sci(M.PE_V)} m/s. Ambangnya ialah <i>f</i><sub>0</sub> = φ/<i>h</i> = ${sci(M.PE_F0)} Hz, atau λ = ${f(M.PE_LAM0, 0)} nm. Ukuran Millikan (1916) mengesahkan cerun garis itu ialah <i>h</i>, bagi setiap logam.</p>
      <p>Foton juga membawa momentum. Compton (1923) menyerakkan sinar-X daripada elektron dan mendapati panjang gelombang tersebar lebih panjang sebanyak</p>
      <div class="eq">${tex(String.raw`\Delta\lambda = \frac{h}{m_e c}(1 - \cos\theta), \qquad \frac{h}{m_e c} = ${M.COMPTON.toFixed(3)}\ \text{pm}`)}</div>
      <p>yang tepat seperti yang diberikan oleh perlanggaran bola biliard apabila foton membawa <i>p</i> = <i>h</i>/λ. Pada θ = ${M.CO.th}° anjakan ialah ${M.CO_SHIFT.toFixed(2)} pm: besar bagi sinar-X 0.07 nm, tidak kelihatan bagi cahaya 500 nm.</p>`,
    cam: { target: [ST.photo - 0.3, 0, 0], az: 0, el: 6, dist: 31 }, lit: 'kgraph', look: {}, scene: 'photo',
    fig: "Tiada elektron di bawah ambang",
  },
  {
    kicker: '1.3', title: "Gelombang jirim", sub: "λ = h/p untuk elektron juga",
    body: `
      <p class="lede">Pada 1924 Louis de Broglie mencadangkan sebaliknya: jika gelombang cahaya membawa momentum <i>p</i> = <i>h</i>/λ, maka zarah dengan momentum <i>p</i> mempunyai panjang gelombang</p>
      <div class="eq">${tex(String.raw`\lambda = \frac{h}{p}`)}</div>
      <p>Elektron yang dipecut dari rehat melalui voltan <i>V</i> mempunyai <i>p</i> = √(2<i>m</i><sub>e</sub><i>eV</i>), jadi λ = <i>h</i>/√(2<i>m</i><sub>e</sub><i>eV</i>) ≈ 1.226/√<i>V</i> nm (<i>V</i> dalam volt).</p>
      <p>Pada 1927 Clinton Davisson dan Lester Germer, di Bell Labs, menghalakan elektron ${M.DG.V} eV ke hablur nikel dan mengira elektron pada setiap sudut. Bilangan memuncak pada ${M.DG.th}°. Baris atom nikel di permukaan berjarak ${M.DG.d} nm, dan parutan berjarak <i>d</i> menghantar puncak pertamanya di tempat <i>d</i> sin θ = λ:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\lambda &= \frac{1.226}{\sqrt{${M.DG.V}}} = ${M.DG_LAM.toFixed(3)}\ \text{nm} \\ d\sin\theta &= ${M.DG.d}\sin ${M.DG.th}^\circ \\ &= ${M.DG_BRAGG.toFixed(3)}\ \text{nm}\end{aligned}`)}</div>
      <p>Keduanya sepadan hingga ${f(100 * M.DG_ERR, 1)}%. Pada tahun yang sama G. P. Thomson menghantar elektron melalui filem logam nipis dan melihat gelang pembelauan. Davisson dan Thomson berkongsi Hadiah Nobel 1937.</p>
      <p>Mengapa kita tidak melihatnya dalam kehidupan harian? Besbol berjisim ${M.BALL.m} kg pada ${M.BALL.v} m/s mempunyai λ = ${sci(M.BALL_LAM)} m, kira-kira 10<sup>19</sup> kali lebih kecil daripada proton. Kesan gelombang penting hanya apabila λ setanding dengan saiz di sekelilingnya: bagi elektron dalam atom, ia adalah segala-galanya.</p>`,
    cam: { target: [ST.dg - 1.0, 0.6, 0], az: 0, el: 6, dist: 30 }, lit: 'polar', look: {}, scene: 'dg',
    fig: "Elektron membelau pada hablur",
  },
  {
    kicker: '1.4', title: "Dua celah, satu elektron", sub: "tambah amplitud, kemudian kuasa duakan",
    body: `
      <p class="lede">Hantarkan elektron ke arah dua celah dengan begitu perlahan sehingga hanya satu berada dalam radas pada satu masa. Setiap satu mendarat pada satu titik. Namun titik itu membina pinggir cerah dan gelap. Claus Jönsson mula-mula melakukannya dengan elektron melalui celah sebenar pada 1961; pada 1989 pasukan Hitachi diketuai Akira Tonomura merekodkan pinggir itu terbina satu elektron pada satu masa.</p>
      <p>Jika setiap elektron melalui satu celah atau yang lain, coraknya ialah hasil tambah dua corak satu celah, |ψ<sub>1</sub>|<sup>2</sup> + |ψ<sub>2</sub>|<sup>2</sup>, tanpa pinggir gelap (biru). Sebaliknya, mekanik kuantum memberi setiap laluan satu <b>amplitud</b>, nombor kompleks, menambah amplitud itu, dan barulah menguasaduakannya:</p>
      <div class="eq">${tex(String.raw`P = |\psi_1 + \psi_2|^2 = |\psi_1|^2 + |\psi_2|^2 + 2\,\text{Re}(\psi_1^*\psi_2)`)}</div>
      <p>Sebutan terakhir ialah interferens: di tempat dua amplitud tiba tidak sefasa ia membatalkan yang lain, dan tiada elektron yang pernah mendarat.</p>
      <p><b>Contoh.</b> Elektron pada ${M.SL.V} eV mempunyai λ = 1.226/√${M.SL.V} = ${M.SL_LAM.toFixed(4)} nm. Dengan celah berjarak ${f(M.SL.d * 1e6, 1)} μm dan skrin sejauh ${f(M.SL.D, 1)} m, pinggir cerah berjarak</p>
      <div class="eq">${tex(String.raw`\Delta y = \frac{\lambda D}{d} = \frac{(${ts(M.SL_LAM * 1e-9, 3)})(${M.SL.D.toFixed(1)})}{${ts(M.SL.d, 1)}} = ${M.SL_DY.toFixed(1)}\ \mu\text{m}`)}</div>
      <p>Letakkan pengesan pada celah untuk mengetahui jalan mana yang diambil setiap elektron, dan pinggir lenyap: corak menjadi |ψ<sub>1</sub>|<sup>2</sup> + |ψ<sub>2</sub>|<sup>2</sup>. Mengetahui laluan mengeluarkan satu amplitud daripada hasil tambah.</p>`,
    cam: { target: [ST.slits - 0.6, -0.4, 0], az: 0, el: 4, dist: 31 }, lit: 'pattern', look: {}, scene: 'slits',
    fig: "Amplitud ditambah; kebarangkalian tidak",
  },
  {
    kicker: '1.5', title: "Prinsip ketakpastian", sub: "paket sempit memerlukan banyak panjang gelombang",
    body: `
      <p class="lede">Satu gelombang tunggal dengan nombor gelombang <i>k</i> mempunyai momentum tepat <i>p</i> = ħ<i>k</i> (ħ = <i>h</i>/2π) dan tersebar ke seluruh ruang. Untuk membuat zarah yang berada di suatu tempat, tambah gelombang dengan <i>k</i> berbeza: ia saling menguatkan di satu kawasan dan saling membatalkan di tempat lain, menghasilkan <b>paket gelombang</b>.</p>
      <p>Semakin sempit paket, semakin luas julat <i>k</i> yang diperlukannya (rajah memampat dan melonggarkan satu paket). Bagi paket Gaussian, dua serakan (sisihan piawai) bertambah tepat ½: σ<sub><i>x</i></sub>σ<sub><i>k</i></sub> = ½. Sebarang bentuk lain lebih teruk. Oleh sebab <i>p</i> = ħ<i>k</i>, ini ialah <b>prinsip ketakpastian</b> Heisenberg (1927; Kennard membuktikan bentuk tepat ini pada tahun yang sama):</p>
      <div class="eq">${tex(String.raw`\sigma_x\,\sigma_p \ge \frac{\hbar}{2}, \qquad \hbar = ${ts(M.HBAR, 4)}\ \text{J}\cdot\text{s}`)}</div>
      <p>Ia bukan had pada alat kita. Zarah dengan kedudukan tertentu dan momentum tertentu tidak wujud, sama seperti gelombang tidak boleh mempunyai satu panjang gelombang dan berada di satu tempat.</p>
      <p><b>Contoh.</b> Elektron yang ditahan dalam σ<sub><i>x</i></sub> = ${M.UN.dx} nm, kira-kira saiz atom:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\sigma_p &\ge \frac{\hbar}{2\sigma_x} = ${ts(M.UN_DP)}\ \text{kg}\cdot\text{m/s} \\ \sigma_v &= \frac{\sigma_p}{m_e} \ge ${ts(M.UN_DV)}\ \text{m/s} \\ \frac{\sigma_p^2}{2m_e} &\ge ${M.UN_KE.toFixed(2)}\ \text{eV}\end{aligned}`)}</div>
      <p>Pengurungan sahaja memerlukan kira-kira satu elektron-volt tenaga kinetik: skala kimia. Inilah sebabnya elektron tidak boleh jatuh ke dalam nukleus. Memampatkannya lebih dekat menaikkan tenaga kinetiknya lebih cepat daripada ia merendahkan tenaga keupayaannya.</p>`,
    cam: { target: [ST.packet, -0.6, 0], az: 0, el: 4, dist: 29 }, lit: 'widths', look: {}, scene: 'packet',
    fig: "Sempit dalam x, luas dalam k",
  },
];

const nm = x => `${f(x, 0)} nm`;
export const PLATES = {
  source: { text: `Senapang elektron: elektron dipecut melalui ${M.SL.V} V, dihantar dengan begitu perlahan sehingga hanya satu dalam perjalanan pada satu masa.`, facts: () => [["λ = h/p", `${M.SL_LAM.toFixed(4)} nm`]] },
  slits: { text: "Dua celah. Setiap satu memberi elektron satu laluan ke skrin, dan setiap laluan amplitudnya sendiri.", facts: () => [["jarak d", `${f(M.SL.d * 1e6, 1)} μm`], ["jarak pinggir", `${M.SL_DY.toFixed(1)} μm pada ${M.SL.D.toFixed(1)} m`]] },
  screen: { text: "Skrin, dilihat dari depan. Setiap elektron mendarat pada satu titik; tempat ia mendarat adalah rawak, dengan kebarangkalian |ψ₁ + ψ₂|².", facts: s => [["elektron setakat ini", `${M.dualN(s.c)}`]] },
  pattern: { text: "Merah: |ψ₁ + ψ₂|², corak yang dibina elektron, dengan pinggir gelap di tempat amplitud saling membatalkan. Biru: |ψ₁|² + |ψ₂|², apa yang akan diberikan oleh zarah yang melalui satu celah atau yang lain.", facts: () => [["sebutan interferens", "2 Re(ψ₁*ψ₂)"]] },
  band: { text: "Jalur nampak, 400 hingga 700 nm. Di bawah kira-kira 4000 K kebanyakan cahaya jasad hitam ialah inframerah.", facts: () => [] },
  planck: { text: "Hukum Planck: setiap mod memegang kuanta bulat hf. Mod berfrekuensi tinggi menelan lebih banyak daripada yang dapat dibekalkan oleh haba, jadi lengkung menurun. Kelabu: sama pada 4000 K.", facts: s => [['T', `${M.bbT(s.c).toFixed(0)} K`], ["λmax = b/T", nm(M.WIEN / M.bbT(s.c) * 1e9)]] },
  rj: { text: "Hukum Rayleigh–Jeans: setiap mod mendapat kT dan bilangan mod bertambah sebagai 1/λ⁴, jadi ia meramalkan kuasa tanpa had pada panjang gelombang pendek.", facts: () => [["purata setiap mod", 'kT'], ["pada 500 nm, 5800 K", `${M.SUN_RATIO.toFixed(0)} × Planck`]] },
  peak: { text: "Puncak, pada λmax = b/T: ia beralih ke panjang gelombang lebih pendek apabila suhu meningkat.", facts: s => [['λmax', nm(M.WIEN / M.bbT(s.c) * 1e9)]] },
  metal: { text: `Logam bersih dengan fungsi kerja φ = ${M.PE.phi.toFixed(2)} eV, tenaga paling sedikit yang membebaskan satu elektronnya.`, facts: () => [["ambang f₀", `${sci(M.PE_F0)} Hz`], ["λ terpanjang", nm(M.PE_LAM0)]] },
  light: { text: "Cahaya tiba sebagai foton, masing-masing bertenaga hf. Alur yang lebih cerah membawa lebih banyak foton, bukan foton yang lebih besar.", facts: s => [['f', `${sci(M.peF(s.c))} Hz`], ['hf', eV(M.H_EV * M.peF(s.c))]] },
  pelec: { text: "Elektron dibebaskan satu bagi setiap foton, dengan tenaga kinetik sehingga hf − φ. Di bawah ambang, tiada.", facts: s => { const k = M.kmax(M.peF(s.c)); return [['K_max', k > 0 ? eV(k) : "tiada yang bebas"]]; } },
  kgraph: { text: "K_maks melawan frekuensi: garis lurus dengan cerun h, sama bagi setiap logam. Ia memotong paksi pada f₀ dan, jika dipanjangkan, bertemu paksi K pada −φ.", facts: () => [["cerun h", `${sci(M.H_EV, 3)} eV·s`], ['f₀', `${sci(M.PE_F0)} Hz`]] },
  crystal: { text: `Hablur nikel. Baris atom di permukaannya, berjarak ${M.DG.d} nm, bertindak sebagai parutan bagi gelombang dengan panjang gelombang sekitar itu.`, facts: () => [["jarak baris d", `${M.DG.d} nm`]] },
  beam: { text: `Elektron dipecut melalui ${M.DG.V} V, menghentam hablur secara terus.`, facts: () => [["λ = h/√(2meV)", `${M.DG_LAM.toFixed(3)} nm`]] },
  polar: { text: "Berapa banyak elektron keluar pada setiap sudut (skema; jarak dari titik hentaman ialah bilangannya). Puncak pada 50°, tempat gelombang daripada baris bersebelahan tiba sefasa.", facts: () => [["puncak pada", `${M.DG.th}°`], ["d sin θ", `${M.DG_BRAGG.toFixed(3)} nm`], ["λ de Broglie", `${M.DG_LAM.toFixed(3)} nm`]] },
  detector: { text: "Pengesan, diayun dari sudut ke sudut untuk mengira elektron yang tersebar.", facts: s => [['angle', `${M.dgTh(s.c).toFixed(0)}°`]] },
  psi: { text: "Paket: bahagian nyata ψ (merah) di dalam sampulnya |ψ| (kelabu). Ia hasil tambah gelombang di bawah.", facts: s => [['σx', M.pkS(s.c).toFixed(2)]] },
  phik: { text: "Gelombang yang membina paket, satu bar bagi setiap gelombang: amplitudnya melawan nombor gelombang k = p/ħ.", facts: s => [["pusat k₀", `${M.PK.k0}`], ['σk', M.pkSk(M.pkS(s.c)).toFixed(2)]] },
  widths: { text: "Serakan kedudukan paket dan serakan nombor gelombangnya. Mampatkan satu dan yang lain melebar: hasil darabnya kekal ½.", facts: s => [['σx', M.pkS(s.c).toFixed(2)], ['σk', M.pkSk(M.pkS(s.c)).toFixed(2)], ['σx·σk', (M.pkS(s.c) * M.pkSk(M.pkS(s.c))).toFixed(2)]] },
};
