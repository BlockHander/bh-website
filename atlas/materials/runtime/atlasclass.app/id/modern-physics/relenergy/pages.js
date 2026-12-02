// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 1) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const split = (x, n) => { let e = Math.floor(Math.log10(Math.abs(x))), m = x / 10 ** e; if (+Math.abs(m).toFixed(n) >= 10) { e++; m /= 10; } return [m.toFixed(n), e]; };
const sci = (x, n = 2) => { const [m, e] = split(x, n); return `${m.replace('-', '−')} × 10<sup>${e < 0 ? '−' : ''}${Math.abs(e)}</sup>`; };
const ts = (x, n = 2) => { const [m, e] = split(x, n); return `${m}\\times 10^{${e}}`; };
const MV = M.MEV;

export const PAGES = [
  {
    kicker: "Bab 3", title: "Energi relativistik", sub: "momentum, E = mc², dan reaksi partikel",
    body: `
      <p class="lede">Jika ruang dan waktu berubah antarkerangka acuan, momentum dan energi juga harus berubah, kalau tidak kekekalan momentum akan berlaku di satu kerangka acuan dan gagal di kerangka acuan lain. Perbaikannya kecil pada laju sehari-hari dan sangat besar mendekati <i>c</i>.</p>
      <p>Pusatnya adalah gambar ini: sebuah segitiga siku-siku. Satu sisi tegaknya adalah energi diam partikel <i>mc</i><sup>2</sup>, yang tidak pernah berubah. Sisi lainnya adalah momentumnya dikali <i>c</i>, yang bertambah seiring partikel makin cepat. Sisi miringnya adalah energi totalnya <i>E</i>. Foton, yang tidak bermassa, adalah segitiga yang terpipihkan datar: <i>E</i> = <i>pc</i>.</p>
      <p>Dari sini muncul energi yang terkunci dalam massa, massa yang hilang dari sistem terikat seperti inti atom, dan pembukuan setiap peluruhan dan tumbukan partikel.</p>`,
    cam: { target: [ST.triangle - 0.8, -0.8, 0], az: 0, el: 4, dist: 32 }, lit: 'total', look: {}, scene: 'triangle',
    fig: "E² = (pc)² + (mc²)²",
  },
  {
    kicker: '3.1', title: "Momentum relativistik", sub: "p = γmv",
    body: `
      <p class="lede">Momentum Newton <i>mv</i> tidak kekal dalam tumbukan yang dilihat dari kerangka acuan berbeda, begitu transformasi Lorentz untuk kecepatan dipakai. Besaran yang kekal di setiap kerangka acuan adalah</p>
      <div class="eq">${tex(String.raw`\vec p = \gamma m \vec v = \frac{m\vec v}{\sqrt{1 - v^2/c^2}}`)}</div>
      <p>Di sini <i>m</i> adalah massa partikel, sama di setiap kerangka acuan. Pada laju rendah γ ≈ 1 dan ini adalah <i>mv</i> milik Newton. Mendekati <i>c</i>, momentum bertambah tanpa batas sementara lajunya tetap di bawah <i>c</i>.</p>
      <p><b>Contoh.</b> Elektron pada ${M.EX1.beta}<i>c</i> memiliki γ = ${f(M.EX1_RATIO, 2)}, sehingga momentumnya ${f(M.EX1_RATIO, 2)} kali nilai Newton:</p>
      <div class="eq">${tex(String.raw`p = (${M.EX1_RATIO.toFixed(2)})(9.109\times 10^{-31})(${M.EX1.beta})(${(M.C / 1e8).toFixed(3)}\times 10^{8}) = ${ts(M.EX1_P)}\ \text{kg}\cdot\text{m/s}`)}</div>
      <p>Hukum kedua Newton tetap berlaku sebagai <i>F</i> = <i>dp</i>/<i>dt</i>. Gaya yang tetap membuat <i>p</i> bertambah secara tetap, tetapi setiap tambahan momentum menghasilkan tambahan laju yang makin kecil. Pada grafik sebelah kanan, gaya konstan bekerja dari keadaan diam: laju menurut Newton melewati <i>c</i>; laju yang sebenarnya mendekatinya dan tidak pernah sampai. Itulah sebabnya tidak ada partikel bermassa yang dapat didorong hingga laju cahaya.</p>`,
    cam: { target: [ST.momentum - 0.2, -0.6, 0], az: 0, el: 4, dist: 38 }, lit: 'prel', look: {}, scene: 'momentum',
    fig: "Momentum tanpa batas, laju di bawah c",
  },
  {
    kicker: '3.2', title: "Energi dan massa", sub: "E = γmc², dan energi diam mc²",
    body: `
      <p class="lede">Usaha yang dilakukan untuk mempercepat partikel dari keadaan diam, dengan <i>F</i> = <i>dp</i>/<i>dt</i> dan <i>p</i> = γ<i>mv</i>, adalah energi kinetiknya:</p>
      <div class="eq">${tex(String.raw`K = (\gamma - 1)\,mc^2`)}</div>
      <p>Ini mengundang kita memecahnya sebagai <i>K</i> = γ<i>mc</i><sup>2</sup> − <i>mc</i><sup>2</sup>: <b>energi total</b> <i>E</i> = γ<i>mc</i><sup>2</sup> dikurangi <b>energi diam</b> <i>E</i><sub>0</sub> = <i>mc</i><sup>2</sup> yang dimiliki partikel bahkan saat diam. Pada laju rendah (γ − 1)<i>mc</i><sup>2</sup> ≈ ½<i>mv</i><sup>2</sup>, nilai Newton. Mendekati <i>c</i> nilainya bertambah tanpa batas.</p>
      <p><b>Contoh.</b> Sebuah elektron (<i>mc</i><sup>2</sup> = ${MV.e} MeV) dipercepat dari keadaan diam melalui ${f(M.EX2.K, 2)} MV, memperoleh <i>K</i> = ${f(M.EX2.K, 2)} MeV:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\gamma &= 1 + \frac{K}{mc^2} = 1 + \frac{${M.EX2.K.toFixed(2)}}{${MV.e}} = ${M.EX2_G.toFixed(3)} \\ \frac{v}{c} &= \sqrt{1 - 1/\gamma^2} = ${M.EX2_B.toFixed(3)}\end{aligned}`)}</div>
      <p>Energi totalnya ${f(M.EX2_E, 3)} MeV. Menurut Newton, ½<i>mv</i><sup>2</sup> = <i>K</i> akan memberi <i>v</i> = ${f(M.EX2_BCL, 2)}<i>c</i>, lebih cepat daripada cahaya.</p>
      <p>Energi diam itu besar: satu gram benda apa pun memiliki <i>mc</i><sup>2</sup> = (10<sup>−3</sup> kg)(${(M.C / 1e8).toFixed(3)} × 10<sup>8</sup> m/s)<sup>2</sup> = ${sci(M.GRAM_J)} J, setara energi sekitar ${f(M.GRAM_TNT / 1000, 0)} ribu ton TNT. Fisikawan partikel mengukur massa dalam MeV/<i>c</i><sup>2</sup>: elektron ${MV.e} MeV/<i>c</i><sup>2</sup>, proton ${MV.p}.</p>`,
    cam: { target: [ST.energy - 1.6, -0.8, 0], az: 0, el: 4, dist: 33 }, lit: 'krel', look: {}, scene: 'energy',
    fig: "Energi kinetik tanpa batas saat v → c",
  },
  {
    kicker: '3.3', title: "Energi dan momentum bersama-sama", sub: "E² = (pc)² + (mc²)²",
    body: `
      <p class="lede">Menghilangkan <i>v</i> dari <i>E</i> = γ<i>mc</i><sup>2</sup> dan <i>p</i> = γ<i>mv</i> menghasilkan hubungan yang paling sering dipakai fisikawan:</p>
      <div class="eq">${tex(String.raw`E^2 = (pc)^2 + (mc^2)^2, \qquad \frac{v}{c} = \frac{pc}{E}`)}</div>
      <p>Itulah segitiga siku-siku pada gambar. Nilainya terletak pada kenyataan bahwa ia tidak memerlukan laju: momentum diukur dari kelengkungan jejak dalam medan magnet, dan energi dalam kalorimeter. Momentum dinyatakan dalam MeV/<i>c</i>, sehingga <i>pc</i> dalam MeV.</p>
      <p><b>Contoh.</b> Sebuah proton memiliki momentum ${(M.EX3.p / 1000).toFixed(2)} GeV/<i>c</i> = ${M.EX3.p} MeV/<i>c</i>:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}E &= \sqrt{${M.EX3.p}^2 + ${MV.p}^2} = ${M.EX3_E.toFixed(0)}\ \text{MeV} \\ K &= E - mc^2 = ${M.EX3_K.toFixed(0)}\ \text{MeV} \\ v &= \frac{pc}{E}\,c = ${M.EX3_B.toFixed(3)}c\end{aligned}`)}</div>
      <p>Untuk partikel tanpa massa, seperti foton, <i>E</i> = <i>pc</i>, dan <i>v</i>/<i>c</i> = <i>pc</i>/<i>E</i> = 1: ia harus bergerak dengan laju <i>c</i>. Bila <i>pc</i> ≫ <i>mc</i><sup>2</sup>, partikel apa pun memiliki <i>E</i> ≈ <i>pc</i> dan bergerak hampir dengan laju <i>c</i>: ia bersifat <b>ultra-relativistik</b>.</p>
      <p>Energi diam sama di setiap kerangka acuan; <i>E</i> dan <i>p</i> berubah, tetapi <i>E</i><sup>2</sup> − (<i>pc</i>)<sup>2</sup> tidak, sama seperti interval tidak berubah.</p>`,
    cam: { target: [ST.triangle - 0.8, -0.8, 0], az: 0, el: 4, dist: 32 }, lit: 'pc', look: {}, scene: 'triangle',
    fig: "Segitiga energi–momentum",
  },
  {
    kicker: '3.4', title: "Massa dan energi ikat", sub: "sistem terikat bermassa lebih kecil daripada bagian-bagiannya",
    body: `
      <p class="lede">Energi memiliki massa: massa sebuah sistem adalah energi totalnya dalam kerangka acuan diamnya sendiri, dibagi <i>c</i><sup>2</sup>. Ketika bagian-bagian berikatan dan melepaskan energi, sistem terikat bermassa lebih kecil daripada massa bagian-bagiannya saat terpisah. Selisihnya, dikali <i>c</i><sup>2</sup>, adalah <b>energi ikat</b>: yang diperlukan untuk menarik sistem itu terpisah kembali.</p>
      <p><b>Contoh.</b> Sebuah proton dan sebuah neutron saling menangkap membentuk deuteron, inti hidrogen berat, dan melepaskan sinar gamma. Dalam MeV/<i>c</i><sup>2</sup>:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}m_p + m_n &= ${MV.p} + ${MV.n} = ${(MV.p + MV.n).toFixed(3)} \\ m_d &= ${MV.d} \\ E_B &= ${(MV.p + MV.n).toFixed(3)} - ${MV.d} = ${M.D_B.toFixed(3)}\ \text{MeV}\end{aligned}`)}</div>
      <p>Itu ${f(M.D_FRAC * 100, 2)}% dari massa, dan sinar gamma membawanya pergi. Menyinari deuteron dengan sinar gamma paling sedikit ${f(M.D_B, 2)} MeV dapat membelahnya kembali.</p>
      <p>Hal yang sama berlaku untuk atom, tetapi jauh terlalu kecil untuk disadari: energi ikat hidrogen 13.6 eV adalah ${sci(M.H_FRAC)} dari massanya. Energi ikat inti sekitar sejuta kali lebih besar per partikel, itulah sebabnya reaksi nuklir melepaskan energi jutaan kali lebih besar daripada reaksi kimia (bab 6).</p>`,
    cam: { target: [ST.binding + 0.6, -0.6, 0], az: 0, el: 4, dist: 30 }, lit: 'massbars', look: {}, scene: 'binding',
    fig: "Deuteron lebih ringan daripada bagian-bagiannya",
  },
  {
    kicker: '3.5', title: "Peluruhan partikel", sub: "energi dan momentum sama-sama kekal",
    body: `
      <p class="lede">Dalam peluruhan atau tumbukan, energi total (termasuk energi diam) dan momentum total sama-sama kekal. Massa tidak kekal: energi diam dapat menjadi energi kinetik dan sebaliknya.</p>
      <p><b>Contoh.</b> Pion positif yang diam (${MV.pi} MeV/<i>c</i><sup>2</sup>) meluruh menjadi muon (${MV.mu} MeV/<i>c</i><sup>2</sup>) dan neutrino (dianggap tak bermassa). Pion tidak memiliki momentum, sehingga keduanya pergi dengan momentum <i>p</i> yang sama besar dan berlawanan arah. Kekekalan energi:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}m_\pi c^2 &= \sqrt{(pc)^2 + (m_\mu c^2)^2} + pc \\ pc &= \frac{(m_\pi c^2)^2 - (m_\mu c^2)^2}{2\,m_\pi c^2} = ${M.PI_P.toFixed(1)}\ \text{MeV}\end{aligned}`)}</div>
      <p>Energi muon adalah √(${M.PI_P.toFixed(1)}<sup>2</sup> + ${MV.mu}<sup>2</sup>) = ${M.PI_EMU.toFixed(1)} MeV, sehingga energi kinetiknya hanya ${f(M.PI_KMU, 2)} MeV dan ia bergerak dengan <i>pc</i>/<i>E</i> = ${f(M.PI_BMU, 3)}<i>c</i>. Neutrino membawa ${M.PI_ENU.toFixed(1)} MeV pada laju hampir <i>c</i>. Energi diam sebesar ${f(M.PI_Q, 1)} MeV yang hilang dibagi, tetapi sangat tidak merata: momentum yang sama besar berarti partikel yang ringan mengambil sebagian besar energi.</p>
      <p>Peluruhan dalam keadaan diam hanya mungkin bila energi diam induknya paling sedikit sama dengan total energi diam hasil peluruhan. Pembukuan yang sama menentukan energi <b>ambang</b> yang diperlukan akselerator untuk menciptakan partikel baru.</p>`,
    cam: { target: [ST.decay + 0.6, 0.3, 0], az: 0, el: 4, dist: 28 }, lit: 'muon', look: {}, scene: 'decay',
    fig: "Momentum sama, energi berbeda",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
export const PLATES = {
  rest: { text: "Energi diam mc²: energi yang dimiliki partikel dalam kerangka acuan diamnya sendiri. Setiap pengamat sepakat tentangnya.", facts: () => [['electron', `${MV.e} MeV`], ['proton', `${MV.p} MeV`]] },
  pc: { text: "Momentum dikali c. Nilainya bertambah tanpa batas saat laju mendekati c.", facts: s => { const p = M.triP(s.c); return [['p', `${p.toFixed(2)} mc`], ['v', `${(p / Math.hypot(p, 1)).toFixed(3)}c`]]; } },
  total: { text: "Energi total E, sisi miringnya. Bagian samar di luar panjang mc² adalah energi kinetik.", facts: s => { const p = M.triP(s.c), e = Math.hypot(p, 1); return [['E', `${e.toFixed(3)} mc²`], ['K', `${(e - 1).toFixed(3)} mc²`], ["γ = E/mc²", e.toFixed(3)]]; } },
  photon: { text: "Foton tidak memiliki energi diam: segitiganya tidak memiliki sisi tegak, dan E = pc tepat.", facts: () => [['mc²', '0'], ['v', 'c']] },
  prel: { text: "p = γmv terhadap v. Nilainya sama dengan mv Newton pada laju rendah dan naik tanpa batas menuju c.", facts: s => { const b = M.momBeta(s.c); return [['v', `${b.toFixed(2)}c`], ['p', `${M.pRel(b).toFixed(2)} mc`], ['γ', M.gamma(b).toFixed(3)]]; } },
  pcl: { text: "Momentum Newton mv. Nilainya akan mencapai mc pada v = c dan terus bertambah.", facts: () => [] },
  push: { text: "Laju di bawah gaya konstan dari keadaan diam: v/c = (Ft/mc)/√(1 + (Ft/mc)²). Garis lurus Newton melewati c pada Ft = mc.", facts: s => { const t = 4 * M.phase(s.c, M.MOM.run) / M.MOM.run; return [['Ft/mc', t.toFixed(2)], ['v', `${M.vOfT(t).toFixed(3)}c`]]; } },
  krel: { text: "K = (γ − 1)mc² terhadap v. Nilainya sama dengan ½mv² pada laju rendah dan naik tanpa batas di dekat c.", facts: s => { const b = M.eneBeta(s.c); return [['v', `${b.toFixed(2)}c`], ['K', `${M.kRel(b).toFixed(3)} mc²`], ['½mv²', `${M.kCl(b).toFixed(3)} mc²`]]; } },
  kcl: { text: "½mv² menurut Newton. Pada v = c nilainya hanya ½mc².", facts: () => [] },
  ebar: { text: "Energi total γmc² sebagai sebuah batang: energi diam (abu-abu) dan energi kinetik (merah) di atasnya.", facts: s => { const b = M.eneBeta(s.c); return [['E', `${M.gamma(b).toFixed(3)} mc²`], ['K', `${M.kRel(b).toFixed(3)} mc²`]]; } },
  nucleons: { text: "Sebuah proton (abu-abu) dan sebuah neutron (putih). Saat terpisah dan diam, massa keduanya cukup dijumlahkan.", facts: () => [["mp + mn", `${(MV.p + MV.n).toFixed(3)} MeV/c²`]] },
  gammaray: { text: "Sinar gamma yang dilepaskan saat keduanya berikatan. Ia membawa pergi energi ikat, dan bersamanya massa yang hilang.", facts: () => [['E', `${M.D_B.toFixed(3)} MeV`]] },
  massbars: { text: "Massa sebelum dan sesudah, mulai dari 1874.5 MeV/c². Irisan merah adalah massa yang pergi sebagai sinar gamma.", facts: () => [['before', `${(MV.p + MV.n).toFixed(3)} MeV/c²`], ['deuteron', `${MV.d} MeV/c²`], ["energi ikat", `${M.D_B.toFixed(3)} MeV`]] },
  pion: { text: "Pion positif yang diam, hampir meluruh. Ia memiliki energi tetapi tidak memiliki momentum.", facts: () => [['mπc²', `${MV.pi} MeV`], ['p', '0']] },
  muon: { text: "Muon. Berat, sehingga momentumnya menghasilkan sedikit laju: sebagian besar energinya adalah energi diam.", facts: () => [['p', `${M.PI_P.toFixed(2)} MeV/c`], ['E', `${M.PI_EMU.toFixed(2)} MeV`], ['K', `${M.PI_KMU.toFixed(2)} MeV`], ['v', `${M.PI_BMU.toFixed(3)}c`]] },
  neutrino: { text: "Neutrino, hampir tak bermassa: momentum yang sama dengan muon, E = pc, dengan laju hampir c.", facts: () => [['p', `${M.PI_P.toFixed(2)} MeV/c`], ['E', `${M.PI_ENU.toFixed(2)} MeV`]] },
};
