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
      <p class="lede">Fungsi gelombang boleh ditambah, diskalakan dan mempunyai pertindihan, sama seperti anak panah. Mekanik kuantum mengambilnya secara harfiah: keadaan ialah vektor berpanjang 1 dalam ruang keadaan yang mungkin, kuantiti yang boleh diukur ialah operator yang bertindak pada vektor itu, dan setiap kebarangkalian ialah kuasa dua suatu unjuran.</p>
      <p>Rajah menunjukkan keadaan dalam ruang dengan tiga keadaan asas. Komponennya di sepanjang tiga paksi ialah amplitud; kuasa duanya, iaitu bar, ialah peluang menemui sistem dalam setiap satu, dan jumlahnya sentiasa 1.</p>
      <p>Ini ialah bahasa bagi setiap sistem kuantum, daripada spin elektron (dua dimensi) hingga zarah pada satu garisan (tak terhingga banyaknya). Bab ini menetapkan peraturannya: tatatanda Dirac, operator Hermit, postulat pengukuran, komutator dan prinsip ketakpastian am, serta evolusi masa.</p>`,
    cam: VEC_CAM, lit: 'probs', look: {}, scene: 'vec',
    fig: "Keadaan ialah vektor unit",
  },
  {
    kicker: '5.1', title: "Keadaan sebagai vektor", sub: "ket, bra dan hasil darab dalam",
    body: `
      <p class="lede">Tatatanda Paul Dirac menulis keadaan sebagai <b>ket</b> |ψ⟩. Ket wujud dalam ruang vektor kompleks dengan hasil darab dalam, iaitu <b>ruang Hilbert</b>. Bagi fungsi gelombang, hasil darab dalam ialah kamiran:</p>
      <div class="eq">${tex(String.raw`\langle\phi|\psi\rangle = \int \phi^*(x)\,\psi(x)\,dx, \qquad \langle\phi|\psi\rangle^* = \langle\psi|\phi\rangle`)}</div>
      <p>⟨φ| ialah <b>bra</b>: separuh kiri kurungan itu. Keadaan ternormal apabila ⟨ψ|ψ⟩ = 1. Diberi asas ortonormal |<i>n</i>⟩ (⟨<i>m</i>|<i>n</i>⟩ = δ<sub><i>mn</i></sub>), sebarang keadaan ialah hasil tambah ket asas, dengan komponen yang diperoleh melalui unjuran:</p>
      <div class="eq">${tex(String.raw`|\psi\rangle = \sum_n c_n|n\rangle, \qquad c_n = \langle n|\psi\rangle, \qquad \sum_n |c_n|^2 = 1`)}</div>
      <p>φ<sub><i>n</i></sub> telaga dalam bab 3 ialah satu asas sedemikian, dan <i>c</i><sub><i>n</i></sub> di sana ialah komponen ini dengan tepat.</p>
      <p><b>Contoh.</b> Dalam tiga dimensi, |ψ⟩ = (|1⟩ + 2|2⟩ + 3|3⟩)/√14. Kebarangkaliannya ialah</p>
      <div class="eq">${tex(String.raw`\frac{1}{14} = ${M.PROBS[0].toFixed(3)}, \quad \frac{4}{14} = ${M.PROBS[1].toFixed(3)}, \quad \frac{9}{14} = ${M.PROBS[2].toFixed(3)}`)}</div>
      <p>Dengan |φ⟩ = (|1⟩ + |2⟩)/√2, pertindihannya ialah ⟨φ|ψ⟩ = (1 + 2)/√28 = ${M.OVERLAP.toFixed(3)}, dan |⟨φ|ψ⟩|<sup>2</sup> = 9/28 = ${M.OVERLAP2.toFixed(3)} ialah kebarangkalian bahawa sistem dalam |ψ⟩ ditemui dalam |φ⟩.</p>`,
    cam: VEC_CAM, lit: 'comps', look: {}, scene: 'vec',
    fig: "Komponen ialah unjuran",
  },
  {
    kicker: '5.2', title: "Observabel", sub: "operator Hermit, nilai eigen nyata",
    body: `
      <p class="lede">Setiap kuantiti yang boleh diukur, sebuah <b>observabel</b>, ialah operator linear <i>Â</i>. Nilai jangkaannya dalam |ψ⟩ ialah ⟨ψ|<i>Â</i>|ψ⟩, dan oleh sebab purata yang diukur mestilah nyata bagi setiap keadaan, <i>Â</i> mestilah <b>Hermit</b>, sama dengan transposisi konjugatnya sendiri:</p>
      <div class="eq">${tex(String.raw`\langle\phi|\hat A\psi\rangle = \langle\hat A\phi|\psi\rangle, \qquad A_{mn} = A_{nm}^*`)}</div>
      <p>Keadaan istimewa sesuatu operator ialah <b>vektor eigen</b>nya: <i>Â</i>|<i>a</i>⟩ = <i>a</i>|<i>a</i>⟩. Bagi operator Hermit, nilai eigen <i>a</i> ialah nyata, vektor eigen dengan nilai eigen berbeza adalah ortogon, dan ia membentuk asas yang lengkap. Rajah menggunakan</p>
      <div class="eq">${tex(String.raw`A = \begin{pmatrix}2 & 1\\ 1 & 2\end{pmatrix}`)}</div>
      <p>pada setiap vektor unit. Kebanyakannya terhasil dalam keadaan diputar dan diregangkan. Dua arah terhasil hanya diregangkan: (1, 1)/√2 sebanyak ${M.EIG[0].val}, dan (1, −1)/√2 sebanyak ${M.EIG[1].val}. Itulah vektor eigen, dan ia berserenjang.</p>
      <p>Operator yang biasa: <i>x̂</i> mendarab dengan <i>x</i>, <i>p̂</i> = −<i>i</i>ħ <i>d</i>/<i>dx</i>, dan Hamiltonian <i>Ĥ</i> = <i>p̂</i><sup>2</sup>/2<i>m</i> + <i>V</i>(<i>x̂</i>), yang vektor eigennya ialah keadaan pegun bab 3. Kedudukan dan momentum mempunyai spektrum selanjar: “fungsi eigen” mereka δ(<i>x</i> − <i>x</i><sub>0</sub>) dan <i>e</i><sup><i>ipx</i>/ħ</sup> tidak boleh dinormalkan, dan digunakan melalui kamiran dan bukan hasil tambah.</p>`,
    cam: { target: [ST.herm, -0.4, 0], az: 0, el: 4, dist: 26 }, lit: 'test', look: {}, scene: 'herm',
    fig: "Vektor eigen mengekalkan arahnya",
  },
  {
    kicker: '5.3', title: "Pengukuran", sub: "satu nilai eigen, kemudian keadaan baharu",
    body: `
      <p class="lede">Postulat pengukuran, dalam tiga bahagian:</p>
      <p>1. Pengukuran <i>A</i> memberi salah satu nilai eigen <i>a</i><sub><i>n</i></sub> bagi <i>Â</i>, dan tiada yang lain.<br>2. Ia memberi <i>a</i><sub><i>n</i></sub> dengan kebarangkalian |⟨<i>a</i><sub><i>n</i></sub>|ψ⟩|<sup>2</sup> (petua Born).<br>3. Sejurus selepas itu keadaan ialah |<i>a</i><sub><i>n</i></sub>⟩: mengukur sekali lagi serta-merta memberi keputusan yang sama.</p>
      <p>Langkah 3, <b>keruntuhan</b>, tidak dihasilkan oleh persamaan Schrödinger, dan maksudnya secara fizik masih diperdebatkan (Copenhagen, banyak dunia, nyahkoheren). Peraturan untuk mengira apa yang akan diperhatikan tidak diragui.</p>
      <p><b>Contoh.</b> Ambil operator <i>A</i> halaman lepas, dengan nilai eigen 3 dan 1, dan keadaan</p>
      <div class="eq">${tex(String.raw`|\psi\rangle = \frac{\sqrt3}{2}|a_1\rangle + \frac12|a_2\rangle`)}</div>
      <p>(rajah melukisnya ${M.MS.th}° daripada |<i>a</i><sub>1</sub>⟩). Setiap pengukuran memberi 3 dengan kebarangkalian ${M.P1.toFixed(2)} atau 1 dengan kebarangkalian ${M.P2.toFixed(2)}, dan anak panah menjentik ke paksi itu. Pada banyak salinan:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\langle A\rangle &= (0.75)(3) + (0.25)(1) = ${M.MEAN_A.toFixed(1)} \\ \sigma_A &= \sqrt{(0.75)(9) + (0.25)(1) - 2.5^2} = ${M.SIG_A.toFixed(3)}\end{aligned}`)}</div>
      <p>Tiada pengukuran tunggal yang memberi 2.5. Jika |ψ⟩ ialah vektor eigen, σ<sub><i>A</i></sub> akan sifar: keputusannya pasti.</p>`,
    cam: { target: [ST.measure, -0.2, 0], az: 0, el: 4, dist: 27 }, lit: 'mstate', look: {}, scene: 'measure',
    fig: "Diukur: keadaan menjentik ke satu paksi",
  },
  {
    kicker: '5.4', title: "Komutator dan ketakpastian", sub: "[x̂, p̂] = iħ",
    body: `
      <p class="lede">Operator tidak semestinya kalis tukar tertib: <i>ÂB̂</i> mungkin berbeza daripada <i>B̂Â</i>. Putaran menunjukkannya (rajah memutar buku 90° pada <i>x</i> kemudian <i>z</i>, dan <i>z</i> kemudian <i>x</i>; kesudahannya berbeza). <b>Komutator</b> mengukur perbezaan itu:</p>
      <div class="eq">${tex(String.raw`[\hat A, \hat B] = \hat A\hat B - \hat B\hat A, \qquad [\hat x, \hat p] = i\hbar`)}</div>
      <p>Yang kedua diperoleh dengan bertindak pada sebarang <i>f</i>: <i>x</i>(−<i>i</i>ħ<i>f</i>′) − (−<i>i</i>ħ)(<i>xf</i>)′ = <i>i</i>ħ<i>f</i>. Bagi sebarang dua observabel, ketaksamaan Robertson (1929) berlaku:</p>
      <div class="eq">${tex(String.raw`\sigma_A\,\sigma_B \ge \frac12\big|\langle[\hat A, \hat B]\rangle\big|`)}</div>
      <p>Dengan <i>x</i> dan <i>p</i> ia ialah σ<sub><i>x</i></sub>σ<sub><i>p</i></sub> ≥ ħ/2 Heisenberg. Observabel yang berkomut ialah <b>serasi</b>: ia berkongsi asas vektor eigen dan kedua-duanya boleh diketahui dengan tepat, seperti <i>Ĥ</i>, <i>L̂</i><sup>2</sup> dan <i>L̂<sub>z</sub></i> bagi hidrogen (bab 6). Yang tidak serasi tidak boleh: tiga komponen momentum sudut memenuhi [<i>L̂<sub>x</sub></i>, <i>L̂<sub>y</sub></i>] = <i>i</i>ħ<i>L̂<sub>z</sub></i>, petua yang sama seperti putaran yang dijanakannya.</p>
      <p>Masa bukan operator, tetapi hubungan <b>tenaga–masa</b> berlaku dalam erti bahawa keadaan yang bertahan τ mempunyai serakan tenaga kira-kira ħ/τ. Keadaan 2p hidrogen hidup τ = ${M.TAU2P * 1e9} ns, jadi garisnya mempunyai lebar semula jadi ħ/τ = ${sci(M.WIDTH_EV)} eV, atau 1/(2πτ) ≈ ${f(M.WIDTH_HZ / 1e6, 0)} MHz.</p>`,
    cam: { target: [ST.commute, -1.0, 0], az: 18, el: 16, dist: 26 }, lit: 'zthenx', look: {}, scene: 'commute',
    fig: "Dua putaran, dua tertib, dua keputusan",
  },
  {
    kicker: '5.5', title: "Evolusi masa", sub: "Ehrenfest: purata bergerak secara klasik",
    body: `
      <p class="lede">Persamaan Schrödinger <i>i</i>ħ <i>d</i>|ψ⟩/<i>dt</i> = <i>Ĥ</i>|ψ⟩ diselesaikan, bagi <i>Ĥ</i> yang tidak bergantung pada masa, oleh <b>operator evolusi masa</b>:</p>
      <div class="eq">${tex(String.raw`|\psi(t)\rangle = e^{-i\hat Ht/\hbar}|\psi(0)\rangle = \sum_n c_n e^{-iE_nt/\hbar}|n\rangle`)}</div>
      <p>Ia unitari: ia memutar vektor keadaan tanpa mengubah panjangnya, jadi kebarangkalian kekal. Sebarang nilai jangkaan berubah sebagai</p>
      <div class="eq">${tex(String.raw`\frac{d\langle Q\rangle}{dt} = \frac{i}{\hbar}\langle[\hat H, \hat Q]\rangle + \Big\langle\frac{\partial\hat Q}{\partial t}\Big\rangle`)}</div>
      <p>jadi observabel yang berkomut dengan <i>Ĥ</i> adalah <b>terabadi</b>. Bagi <i>x</i> dan <i>p</i> ia memberi <b>teorem Ehrenfest</b> (1927):</p>
      <div class="eq">${tex(String.raw`\frac{d\langle x\rangle}{dt} = \frac{\langle p\rangle}{m}, \qquad \frac{d\langle p\rangle}{dt} = -\Big\langle\frac{\partial V}{\partial x}\Big\rangle`)}</div>
      <p>Purata mematuhi hukum Newton, dengan daya dipuratakan merentasi paket. Di tempat daya hampir tidak berubah merentasi paket, seperti bagi apa-apa yang besar, pusat bergerak tepat seperti zarah klasik. Bagi pengayun harmonik daya adalah linear dalam <i>x</i>, jadi ia benar dengan tepat pada sebarang saiz: Gaussian keadaan dasar yang teranjak (<b>keadaan koheren</b>, rajah) berayun ke depan dan ke belakang dengan ⟨<i>x</i>⟩ = <i>x</i><sub>0</sub> cos ω<i>t</i>, mengekalkan bentuknya. Cahaya laser berada dalam keadaan koheren sedemikian.</p>`,
    cam: { target: [ST.ehren, -0.6, 0], az: 0, el: 4, dist: 25 }, lit: 'cohere', look: {}, scene: 'ehren',
    fig: "Paket berayun bersama bola",
  },
];

export const PLATES = {
  basis: { text: "Tiga keadaan asas ortonormal: masing-masing berpanjang 1, masing-masing berserenjang dengan yang lain.", facts: () => [['⟨m|n⟩', 'δₘₙ']] },
  state: { text: "Keadaan |ψ⟩: vektor berpanjang 1. Arahnya ialah fizik; fasa keseluruhannya bukan.", facts: s => [['|ψ⟩', `(${M.vecAt(s.c).map(c => c.toFixed(2)).join(', ')})`]] },
  comps: { text: "Komponen cₙ = ⟨n|ψ⟩: sejauh mana |ψ⟩ menjangkau di sepanjang setiap keadaan asas.", facts: s => M.vecAt(s.c).map((c, i) => [`c${'₁₂₃'[i]}`, c.toFixed(3)]) },
  probs: { text: "Kebarangkalian |cₙ|² menemui setiap keadaan asas. Jumlahnya 1 kerana |ψ⟩ berpanjang 1.", facts: s => M.vecAt(s.c).map((c, i) => [`|c${'₁₂₃'[i]}|²`, (c * c).toFixed(3)]) },
  circle: { text: "Setiap vektor unit dalam satah.", facts: () => [] },
  ellipse: { text: "Apa yang dilakukan operator A pada setiap satu: bulatan menjadi elips yang paksinya ialah vektor eigen.", facts: () => [['semi-axes', "3 dan 1"]] },
  eigen: { text: "Vektor eigen A, berserenjang antara satu sama lain. Di sepanjangnya A hanya meregangkan, sebanyak nilai eigen.", facts: () => M.EIG.map(e => [`eigenvalue ${e.val}`, `(${e.vec.map(x => x.toFixed(3)).join(', ')})`]) },
  test: { text: "Vektor ujian v (biru) dan Av (merah), berputar bersama. Ia menuju arah yang sama hanya pada vektor eigen.", facts: s => { const th = M.hermTh(s.c), v = [Math.cos(th), Math.sin(th)], w = M.apply(M.A, v); return [['v', `(${v.map(x => x.toFixed(2)).join(', ')})`], ["Av", `(${w.map(x => x.toFixed(2)).join(', ')})`]]; } },
  axes: { text: "Vektor eigen A: satu-satunya keadaan yang boleh ditinggalkan oleh pengukuran A.", facts: () => [['|a₁⟩', "nilai 3"], ['|a₂⟩', "nilai 1"]] },
  mstate: { text: "Setiap percubaan: salinan baharu disediakan 30° daripada |a₁⟩, kemudian diukur. Ia menjentik ke |a₁⟩ tiga kali daripada empat.", facts: s => { const t = M.trialAt(s.c); return [['P(3)', M.P1.toFixed(2)], ['P(1)', M.P2.toFixed(2)], ["percubaan ini", t.snap > 0.5 ? `${t.out ? 1 : 3}` : '—']]; } },
  counts: { text: "Bahagian setiap hasil setakat ini, berbanding 3/4 dan 1/4 yang diramalkan (garis hitam).", facts: s => { const t = M.trialAt(s.c); return [['trials', `${t.n}`], ["beri 3", `${t.n1}`]]; } },
  xthenz: { text: "Buku diputar 90° pada x, kemudian 90° pada z.", facts: () => [['order', 'Rz·Rx']] },
  zthenx: { text: "Dua putaran yang sama dalam tertib lain: 90° pada z, kemudian 90° pada x. Buku berakhir secara berbeza, kerana putaran tidak berkomut.", facts: () => [['order', 'Rx·Rz'], ["[Lx, Ly]", 'iħLz']] },
  raxes: { text: "Paksi yang menjadi paksi putaran: x ke kanan, z ke arah anda.", facts: () => [] },
  well5: { text: "Keupayaan harmonik, V = ½mω²x².", facts: () => [] },
  cohere: { text: "Keadaan koheren: Gaussian keadaan dasar, teranjak, berayun ke depan dan ke belakang tanpa merebak. Pusatnya ialah ⟨x⟩.", facts: s => [['⟨x⟩', M.ehX(s.c).toFixed(2)]] },
  classic: { text: "Bola klasik yang dilepaskan dari tempat yang sama. Teorem Ehrenfest mengekalkan ⟨x⟩ bersamanya dengan tepat, kerana daya adalah linear dalam x.", facts: s => [['x', M.ehX(s.c).toFixed(2)]] },
};
