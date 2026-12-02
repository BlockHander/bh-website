// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 1) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const split = (x, n) => { let e = Math.floor(Math.log10(Math.abs(x))), m = x / 10 ** e; if (+Math.abs(m).toFixed(n) >= 10) { e++; m /= 10; } return [m.toFixed(n), e]; };
const sci = (x, n = 2) => { const [m, e] = split(x, n); return `${m.replace('-', '−')} × 10<sup>${e < 0 ? '−' : ''}${Math.abs(e)}</sup>`; };
const VEC_CAM = { target: [ST.vec + 0.2, -0.2, 0], az: 22, el: 14, dist: 30 };

export const PAGES = [
  {
    kicker: "Bab 5", title: "Formalisme", sub: "keadaan sebagai vektor, observabel sebagai operator",
    body: `
      <p class="lede">Fungsi gelombang dapat dijumlahkan, dikalikan skalar, dan memiliki tumpang tindih, seperti anak panah. Mekanika kuantum menerimanya secara harfiah: keadaan adalah vektor sepanjang 1 dalam ruang keadaan yang mungkin, besaran terukur adalah operator yang bekerja pada vektor-vektor itu, dan setiap probabilitas adalah kuadrat sebuah proyeksi.</p>
      <p>Gambar memperlihatkan sebuah keadaan dalam ruang dengan tiga keadaan basis. Komponennya sepanjang ketiga sumbu adalah amplitudo; kuadratnya, yaitu batang-batang itu, adalah peluang menemukan sistem pada tiap keadaan, dan jumlahnya selalu 1.</p>
      <p>Inilah bahasa setiap sistem kuantum, dari spin elektron (dua dimensi) sampai partikel pada garis lurus (dimensi tak hingga banyaknya). Bab ini menguraikan aturannya: notasi Dirac, operator Hermitian, postulat pengukuran, komutator dan prinsip ketidakpastian umum, serta evolusi waktu.</p>`,
    cam: VEC_CAM, lit: 'probs', look: {}, scene: 'vec',
    fig: "Keadaan adalah vektor satuan",
  },
  {
    kicker: '5.1', title: "Keadaan sebagai vektor", sub: "ket, bra, dan hasil kali dalam",
    body: `
      <p class="lede">Notasi Paul Dirac menulis keadaan sebagai sebuah <b>ket</b> |ψ⟩. Ket berada dalam ruang vektor kompleks dengan hasil kali dalam, yaitu <b>ruang Hilbert</b>. Untuk fungsi gelombang, hasil kali dalamnya berupa integral:</p>
      <div class="eq">${tex(String.raw`\langle\phi|\psi\rangle = \int \phi^*(x)\,\psi(x)\,dx, \qquad \langle\phi|\psi\rangle^* = \langle\psi|\phi\rangle`)}</div>
      <p>⟨φ| adalah sebuah <b>bra</b>: separuh kiri dari kurung itu. Keadaan ternormalisasi bila ⟨ψ|ψ⟩ = 1. Dengan basis ortonormal |<i>n</i>⟩ (⟨<i>m</i>|<i>n</i>⟩ = δ<sub><i>mn</i></sub>), setiap keadaan adalah jumlah ket basis, dengan komponen yang diperoleh melalui proyeksi:</p>
      <div class="eq">${tex(String.raw`|\psi\rangle = \sum_n c_n|n\rangle, \qquad c_n = \langle n|\psi\rangle, \qquad \sum_n |c_n|^2 = 1`)}</div>
      <p>φ<sub><i>n</i></sub> sumur pada bab 3 adalah salah satu basis seperti itu, dan <i>c</i><sub><i>n</i></sub> di sana tepat merupakan komponen-komponen ini.</p>
      <p><b>Contoh.</b> Dalam tiga dimensi, |ψ⟩ = (|1⟩ + 2|2⟩ + 3|3⟩)/√14. Probabilitasnya adalah</p>
      <div class="eq">${tex(String.raw`\frac{1}{14} = ${M.PROBS[0].toFixed(3)}, \quad \frac{4}{14} = ${M.PROBS[1].toFixed(3)}, \quad \frac{9}{14} = ${M.PROBS[2].toFixed(3)}`)}</div>
      <p>Dengan |φ⟩ = (|1⟩ + |2⟩)/√2, tumpang tindihnya adalah ⟨φ|ψ⟩ = (1 + 2)/√28 = ${M.OVERLAP.toFixed(3)}, dan |⟨φ|ψ⟩|<sup>2</sup> = 9/28 = ${M.OVERLAP2.toFixed(3)} adalah probabilitas bahwa sistem dalam |ψ⟩ ditemukan dalam |φ⟩.</p>`,
    cam: VEC_CAM, lit: 'comps', look: {}, scene: 'vec',
    fig: "Komponen adalah proyeksi",
  },
  {
    kicker: '5.2', title: "Observabel", sub: "operator Hermitian, nilai eigen real",
    body: `
      <p class="lede">Setiap besaran terukur, sebuah <b>observabel</b>, adalah operator linear <i>Â</i>. Nilai harapannya dalam |ψ⟩ adalah ⟨ψ|<i>Â</i>|ψ⟩, dan karena rata-rata terukur harus real untuk setiap keadaan, <i>Â</i> harus <b>Hermitian</b>, sama dengan transpos konjugatnya sendiri:</p>
      <div class="eq">${tex(String.raw`\langle\phi|\hat A\psi\rangle = \langle\hat A\phi|\psi\rangle, \qquad A_{mn} = A_{nm}^*`)}</div>
      <p>Keadaan istimewa sebuah operator adalah <b>vektor eigen</b>nya: <i>Â</i>|<i>a</i>⟩ = <i>a</i>|<i>a</i>⟩. Untuk operator Hermitian, nilai eigen <i>a</i> real, vektor eigen dengan nilai eigen berbeda saling ortogonal, dan semuanya membentuk basis lengkap. Gambar menerapkan</p>
      <div class="eq">${tex(String.raw`A = \begin{pmatrix}2 & 1\\ 1 & 2\end{pmatrix}`)}</div>
      <p>pada setiap vektor satuan. Kebanyakan hasilnya terputar sekaligus teregang. Dua arah hanya teregang: (1, 1)/√2 sebesar ${M.EIG[0].val}, dan (1, −1)/√2 sebesar ${M.EIG[1].val}. Itulah vektor eigen, dan keduanya saling tegak lurus.</p>
      <p>Operator yang dikenal: <i>x̂</i> mengalikan dengan <i>x</i>, <i>p̂</i> = −<i>i</i>ħ <i>d</i>/<i>dx</i>, dan Hamiltonian <i>Ĥ</i> = <i>p̂</i><sup>2</sup>/2<i>m</i> + <i>V</i>(<i>x̂</i>), yang vektor eigennya adalah keadaan stasioner pada bab 3. Posisi dan momentum memiliki spektrum kontinu: “fungsi eigen” keduanya, δ(<i>x</i> − <i>x</i><sub>0</sub>) dan <i>e</i><sup><i>ipx</i>/ħ</sup>, tidak dapat dinormalisasi, dan digunakan lewat integral, bukan jumlah.</p>`,
    cam: { target: [ST.herm, -0.4, 0], az: 0, el: 4, dist: 26 }, lit: 'test', look: {}, scene: 'herm',
    fig: "Vektor eigen mempertahankan arahnya",
  },
  {
    kicker: '5.3', title: "Pengukuran", sub: "satu nilai eigen, lalu keadaan baru",
    body: `
      <p class="lede">Postulat pengukuran, dalam tiga bagian:</p>
      <p>1. Pengukuran <i>A</i> memberikan salah satu nilai eigen <i>a</i><sub><i>n</i></sub> dari <i>Â</i>, dan tidak ada yang lain.<br>2. Pengukuran memberikan <i>a</i><sub><i>n</i></sub> dengan probabilitas |⟨<i>a</i><sub><i>n</i></sub>|ψ⟩|<sup>2</sup> (aturan Born).<br>3. Segera setelahnya keadaan menjadi |<i>a</i><sub><i>n</i></sub>⟩: mengukur lagi seketika memberikan hasil yang sama.</p>
      <p>Langkah 3, yaitu <b>keruntuhan</b> (kolaps), tidak dihasilkan oleh persamaan Schrödinger, dan makna fisisnya masih diperdebatkan (Kopenhagen, banyak dunia, dekoherensi). Aturan untuk menghitung apa yang akan teramati tidak diragukan.</p>
      <p><b>Contoh.</b> Ambil operator <i>A</i> pada halaman sebelumnya, dengan nilai eigen 3 dan 1, dan keadaan</p>
      <div class="eq">${tex(String.raw`|\psi\rangle = \frac{\sqrt3}{2}|a_1\rangle + \frac12|a_2\rangle`)}</div>
      <p>(gambar menggambarnya ${M.MS.th}° dari |<i>a</i><sub>1</sub>⟩). Setiap pengukuran memberikan 3 dengan probabilitas ${M.P1.toFixed(2)} atau 1 dengan probabilitas ${M.P2.toFixed(2)}, dan anak panah menjatuhkan diri ke sumbu itu. Untuk banyak salinan:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\langle A\rangle &= (0.75)(3) + (0.25)(1) = ${M.MEAN_A.toFixed(1)} \\ \sigma_A &= \sqrt{(0.75)(9) + (0.25)(1) - 2.5^2} = ${M.SIG_A.toFixed(3)}\end{aligned}`)}</div>
      <p>Tidak ada satu pengukuran pun yang memberikan 2.5. Bila |ψ⟩ adalah vektor eigen, σ<sub><i>A</i></sub> akan nol: hasilnya pasti.</p>`,
    cam: { target: [ST.measure, -0.2, 0], az: 0, el: 4, dist: 27 }, lit: 'mstate', look: {}, scene: 'measure',
    fig: "Terukur: keadaan jatuh ke satu sumbu",
  },
  {
    kicker: '5.4', title: "Komutator dan ketidakpastian", sub: "[x̂, p̂] = iħ",
    body: `
      <p class="lede">Operator tidak harus komut: <i>ÂB̂</i> mungkin berbeda dari <i>B̂Â</i>. Rotasi menunjukkannya (gambar memutar sebuah buku 90° mengelilingi <i>x</i> lalu <i>z</i>, dan <i>z</i> lalu <i>x</i>; hasil akhirnya berbeda). <b>Komutator</b> mengukur selisihnya:</p>
      <div class="eq">${tex(String.raw`[\hat A, \hat B] = \hat A\hat B - \hat B\hat A, \qquad [\hat x, \hat p] = i\hbar`)}</div>
      <p>Yang kedua diperoleh dengan bekerja pada sembarang <i>f</i>: <i>x</i>(−<i>i</i>ħ<i>f</i>′) − (−<i>i</i>ħ)(<i>xf</i>)′ = <i>i</i>ħ<i>f</i>. Untuk dua observabel apa pun, berlaku ketaksamaan Robertson (1929):</p>
      <div class="eq">${tex(String.raw`\sigma_A\,\sigma_B \ge \frac12\big|\langle[\hat A, \hat B]\rangle\big|`)}</div>
      <p>Dengan <i>x</i> dan <i>p</i>, inilah σ<sub><i>x</i></sub>σ<sub><i>p</i></sub> ≥ ħ/2 dari Heisenberg. Observabel yang komut bersifat <b>kompatibel</b>: keduanya berbagi basis vektor eigen dan dapat diketahui secara tepat sekaligus, seperti <i>Ĥ</i>, <i>L̂</i><sup>2</sup>, dan <i>L̂<sub>z</sub></i> pada hidrogen (bab 6). Yang tidak kompatibel tidak bisa: ketiga komponen momentum sudut memenuhi [<i>L̂<sub>x</sub></i>, <i>L̂<sub>y</sub></i>] = <i>i</i>ħ<i>L̂<sub>z</sub></i>, aturan yang sama dengan rotasi yang dibangkitkannya.</p>
      <p>Waktu bukan operator, tetapi hubungan <b>energi–waktu</b> berlaku dalam arti bahwa keadaan yang bertahan τ memiliki sebaran energi sekitar ħ/τ. Keadaan 2p hidrogen hidup τ = ${M.TAU2P * 1e9} ns, sehingga garisnya memiliki lebar alami ħ/τ = ${sci(M.WIDTH_EV)} eV, atau 1/(2πτ) ≈ ${f(M.WIDTH_HZ / 1e6, 0)} MHz.</p>`,
    cam: { target: [ST.commute, -1.0, 0], az: 18, el: 16, dist: 26 }, lit: 'zthenx', look: {}, scene: 'commute',
    fig: "Dua putaran, dua urutan, dua hasil",
  },
  {
    kicker: '5.5', title: "Evolusi waktu", sub: "Ehrenfest: rata-rata bergerak secara klasik",
    body: `
      <p class="lede">Persamaan Schrödinger <i>i</i>ħ <i>d</i>|ψ⟩/<i>dt</i> = <i>Ĥ</i>|ψ⟩ diselesaikan, untuk <i>Ĥ</i> yang tak bergantung waktu, oleh <b>operator evolusi waktu</b>:</p>
      <div class="eq">${tex(String.raw`|\psi(t)\rangle = e^{-i\hat Ht/\hbar}|\psi(0)\rangle = \sum_n c_n e^{-iE_nt/\hbar}|n\rangle`)}</div>
      <p>Operator ini uniter: ia memutar vektor keadaan tanpa mengubah panjangnya, sehingga probabilitas kekal. Setiap nilai harapan berubah menurut</p>
      <div class="eq">${tex(String.raw`\frac{d\langle Q\rangle}{dt} = \frac{i}{\hbar}\langle[\hat H, \hat Q]\rangle + \Big\langle\frac{\partial\hat Q}{\partial t}\Big\rangle`)}</div>
      <p>sehingga observabel yang komut dengan <i>Ĥ</i> bersifat <b>kekal</b>. Untuk <i>x</i> dan <i>p</i>, ini memberikan <b>teorema Ehrenfest</b> (1927):</p>
      <div class="eq">${tex(String.raw`\frac{d\langle x\rangle}{dt} = \frac{\langle p\rangle}{m}, \qquad \frac{d\langle p\rangle}{dt} = -\Big\langle\frac{\partial V}{\partial x}\Big\rangle`)}</div>
      <p>Rata-rata mematuhi hukum Newton, dengan gaya dirata-ratakan pada paket. Bila gaya nyaris tidak berubah melintasi paket, seperti untuk benda besar, pusatnya bergerak persis seperti partikel klasik. Untuk osilator harmonik, gayanya linear dalam <i>x</i>, sehingga berlaku tepat pada ukuran berapa pun: Gaussian keadaan dasar yang digeser (sebuah <b>keadaan koheren</b>, yaitu gambarnya) berayun bolak-balik dengan ⟨<i>x</i>⟩ = <i>x</i><sub>0</sub> cos ω<i>t</i>, dengan bentuk tetap. Cahaya laser berada dalam keadaan koheren semacam ini.</p>`,
    cam: { target: [ST.ehren, -0.6, 0], az: 0, el: 4, dist: 25 }, lit: 'cohere', look: {}, scene: 'ehren',
    fig: "Paket berayun bersama bola",
  },
];

export const PLATES = {
  basis: { text: "Tiga keadaan basis ortonormal: masing-masing sepanjang 1, masing-masing tegak lurus terhadap yang lain.", facts: () => [['⟨m|n⟩', 'δₘₙ']] },
  state: { text: "Keadaan |ψ⟩: vektor sepanjang 1. Arahnya adalah fisikanya; fase keseluruhannya bukan.", facts: s => [['|ψ⟩', `(${M.vecAt(s.c).map(c => c.toFixed(2)).join(', ')})`]] },
  comps: { text: "Komponen cₙ = ⟨n|ψ⟩: seberapa jauh |ψ⟩ menjangkau sepanjang setiap keadaan basis.", facts: s => M.vecAt(s.c).map((c, i) => [`c${'₁₂₃'[i]}`, c.toFixed(3)]) },
  probs: { text: "Probabilitas |cₙ|² menemukan setiap keadaan basis. Jumlahnya 1 karena |ψ⟩ sepanjang 1.", facts: s => M.vecAt(s.c).map((c, i) => [`|c${'₁₂₃'[i]}|²`, (c * c).toFixed(3)]) },
  circle: { text: "Setiap vektor satuan pada bidang.", facts: () => [] },
  ellipse: { text: "Apa yang dilakukan operator A pada masing-masing vektor itu: lingkaran menjadi elips yang sumbu-sumbunya adalah vektor eigen.", facts: () => [['semi-axes', "3 dan 1"]] },
  eigen: { text: "Vektor eigen A, saling tegak lurus. Sepanjang keduanya A hanya meregangkan, sebesar nilai eigen.", facts: () => M.EIG.map(e => [`eigenvalue ${e.val}`, `(${e.vec.map(x => x.toFixed(3)).join(', ')})`]) },
  test: { text: "Vektor uji v (biru) dan Av (merah), berputar bersama. Keduanya searah hanya pada vektor eigen.", facts: s => { const th = M.hermTh(s.c), v = [Math.cos(th), Math.sin(th)], w = M.apply(M.A, v); return [['v', `(${v.map(x => x.toFixed(2)).join(', ')})`], ["Av", `(${w.map(x => x.toFixed(2)).join(', ')})`]]; } },
  axes: { text: "Vektor eigen A: satu-satunya keadaan yang dapat ditinggalkan oleh pengukuran A.", facts: () => [['|a₁⟩', "nilai 3"], ['|a₂⟩', "nilai 1"]] },
  mstate: { text: "Setiap percobaan: salinan baru disiapkan 30° dari |a₁⟩, lalu diukur. Ia jatuh ke |a₁⟩ tiga kali dari empat.", facts: s => { const t = M.trialAt(s.c); return [['P(3)', M.P1.toFixed(2)], ['P(1)', M.P2.toFixed(2)], ["percobaan ini", t.snap > 0.5 ? `${t.out ? 1 : 3}` : '—']]; } },
  counts: { text: "Persentase setiap hasil sejauh ini, dibandingkan dengan prediksi 3/4 dan 1/4 (garis hitam).", facts: s => { const t = M.trialAt(s.c); return [['trials', `${t.n}`], ["hasil 3", `${t.n1}`]]; } },
  xthenz: { text: "Sebuah buku diputar 90° mengelilingi x, lalu 90° mengelilingi z.", facts: () => [['order', 'Rz·Rx']] },
  zthenx: { text: "Dua putaran yang sama dalam urutan lain: 90° mengelilingi z, lalu 90° mengelilingi x. Buku berakhir berbeda, karena rotasi tidak komut.", facts: () => [['order', 'Rx·Rz'], ["[Lx, Ly]", 'iħLz']] },
  raxes: { text: "Sumbu-sumbu tempat putaran dilakukan: x ke kanan, z ke arahmu.", facts: () => [] },
  well5: { text: "Potensial harmonik, V = ½mω²x².", facts: () => [] },
  cohere: { text: "Keadaan koheren: Gaussian keadaan dasar, bergeser, berayun bolak-balik tanpa menyebar. Pusatnya adalah ⟨x⟩.", facts: s => [['⟨x⟩', M.ehX(s.c).toFixed(2)]] },
  classic: { text: "Bola klasik yang dilepas dari tempat yang sama. Teorema Ehrenfest menjaga ⟨x⟩ tetap bersamanya secara tepat, karena gayanya linear dalam x.", facts: s => [['x', M.ehX(s.c).toFixed(2)]] },
};
