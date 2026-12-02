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
    kicker: "Bab 3", title: "Tenaga relativistik", sub: "momentum, E = mc² dan tindak balas zarah",
    body: `
      <p class="lede">Jika ruang dan masa berubah antara kerangka, momentum dan tenaga juga mesti berubah, jika tidak keabadian momentum akan berlaku dalam satu kerangka dan gagal dalam kerangka lain. Pembetulannya kecil pada laju seharian dan amat besar berhampiran <i>c</i>.</p>
      <p>Tumpuannya ialah rajah: segi tiga tegak. Satu sisi ialah tenaga rehat zarah <i>mc</i><sup>2</sup>, yang tidak pernah berubah. Sisi lagi ialah momentumnya didarab <i>c</i>, yang membesar apabila ia bertambah laju. Hipotenusnya ialah tenaga keseluruhannya <i>E</i>. Foton, tanpa jisim, ialah segi tiga yang dilepek: <i>E</i> = <i>pc</i>.</p>
      <p>Daripada ini datang tenaga yang terkunci dalam jisim, jisim yang hilang daripada sistem terikat seperti nukleus, dan pengiraan bagi setiap reputan dan perlanggaran zarah.</p>`,
    cam: { target: [ST.triangle - 0.8, -0.8, 0], az: 0, el: 4, dist: 32 }, lit: 'total', look: {}, scene: 'triangle',
    fig: "E² = (pc)² + (mc²)²",
  },
  {
    kicker: '3.1', title: "Momentum relativistik", sub: "p = γmv",
    body: `
      <p class="lede">Momentum Newton <i>mv</i> tidak abadi dalam perlanggaran yang dilihat dari kerangka berbeza, apabila penjelmaan Lorentz bagi halaju digunakan. Kuantiti yang abadi dalam setiap kerangka ialah</p>
      <div class="eq">${tex(String.raw`\vec p = \gamma m \vec v = \frac{m\vec v}{\sqrt{1 - v^2/c^2}}`)}</div>
      <p>Di sini <i>m</i> ialah jisim zarah, sama dalam setiap kerangka. Pada laju rendah γ ≈ 1 dan ini ialah <i>mv</i> Newton. Berhampiran <i>c</i>, momentum membesar tanpa had sementara laju kekal di bawah <i>c</i>.</p>
      <p><b>Contoh.</b> Elektron pada ${M.EX1.beta}<i>c</i> mempunyai γ = ${f(M.EX1_RATIO, 2)}, jadi momentumnya ialah ${f(M.EX1_RATIO, 2)} kali nilai Newton:</p>
      <div class="eq">${tex(String.raw`p = (${M.EX1_RATIO.toFixed(2)})(9.109\times 10^{-31})(${M.EX1.beta})(${(M.C / 1e8).toFixed(3)}\times 10^{8}) = ${ts(M.EX1_P)}\ \text{kg}\cdot\text{m/s}`)}</div>
      <p>Hukum kedua Newton kekal sebagai <i>F</i> = <i>dp</i>/<i>dt</i>. Daya mantap menyebabkan <i>p</i> membesar secara mantap, tetapi setiap unit momentum tambahan memberikan kurang laju. Dalam graf sebelah kanan daya malar bertindak dari keadaan pegun: laju Newton melepasi <i>c</i>; laju sebenar menghampirinya dan tidak pernah sampai. Itulah sebabnya tiada zarah berjisim boleh ditolak hingga laju cahaya.</p>`,
    cam: { target: [ST.momentum - 0.2, -0.6, 0], az: 0, el: 4, dist: 38 }, lit: 'prel', look: {}, scene: 'momentum',
    fig: "Momentum tanpa had, laju di bawah c",
  },
  {
    kicker: '3.2', title: "Tenaga dan jisim", sub: "E = γmc², dan tenaga rehat mc²",
    body: `
      <p class="lede">Kerja yang dilakukan memecut zarah dari keadaan pegun, menggunakan <i>F</i> = <i>dp</i>/<i>dt</i> dengan <i>p</i> = γ<i>mv</i>, ialah tenaga kinetiknya:</p>
      <div class="eq">${tex(String.raw`K = (\gamma - 1)\,mc^2`)}</div>
      <p>Ini mengajak kita memecahkannya sebagai <i>K</i> = γ<i>mc</i><sup>2</sup> − <i>mc</i><sup>2</sup>: <b>tenaga keseluruhan</b> <i>E</i> = γ<i>mc</i><sup>2</sup> tolak <b>tenaga rehat</b> <i>E</i><sub>0</sub> = <i>mc</i><sup>2</sup> yang dimiliki zarah walaupun pegun. Pada laju rendah (γ − 1)<i>mc</i><sup>2</sup> ≈ ½<i>mv</i><sup>2</sup>, nilai Newton. Berhampiran <i>c</i> ia membesar tanpa had.</p>
      <p><b>Contoh.</b> Elektron (<i>mc</i><sup>2</sup> = ${MV.e} MeV) dipecutkan dari keadaan pegun melalui ${f(M.EX2.K, 2)} MV, memperoleh <i>K</i> = ${f(M.EX2.K, 2)} MeV:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\gamma &= 1 + \frac{K}{mc^2} = 1 + \frac{${M.EX2.K.toFixed(2)}}{${MV.e}} = ${M.EX2_G.toFixed(3)} \\ \frac{v}{c} &= \sqrt{1 - 1/\gamma^2} = ${M.EX2_B.toFixed(3)}\end{aligned}`)}</div>
      <p>Tenaga keseluruhannya ialah ${f(M.EX2_E, 3)} MeV. ½<i>mv</i><sup>2</sup> = <i>K</i> Newton akan memberikan <i>v</i> = ${f(M.EX2_BCL, 2)}<i>c</i>, lebih laju daripada cahaya.</p>
      <p>Tenaga rehat itu besar: satu gram apa-apa sahaja mempunyai <i>mc</i><sup>2</sup> = (10<sup>−3</sup> kg)(${(M.C / 1e8).toFixed(3)} × 10<sup>8</sup> m/s)<sup>2</sup> = ${sci(M.GRAM_J)} J, tenaga kira-kira ${f(M.GRAM_TNT / 1000, 0)} ribu tan TNT. Ahli fizik zarah mengukur jisim dalam MeV/<i>c</i><sup>2</sup>: elektron ialah ${MV.e} MeV/<i>c</i><sup>2</sup>, proton ${MV.p}.</p>`,
    cam: { target: [ST.energy - 1.6, -0.8, 0], az: 0, el: 4, dist: 33 }, lit: 'krel', look: {}, scene: 'energy',
    fig: "Tenaga kinetik tanpa had apabila v → c",
  },
  {
    kicker: '3.3', title: "Tenaga dan momentum bersama", sub: "E² = (pc)² + (mc²)²",
    body: `
      <p class="lede">Menyingkirkan <i>v</i> antara <i>E</i> = γ<i>mc</i><sup>2</sup> dan <i>p</i> = γ<i>mv</i> memberikan hubungan yang paling kerap digunakan oleh ahli fizik:</p>
      <div class="eq">${tex(String.raw`E^2 = (pc)^2 + (mc^2)^2, \qquad \frac{v}{c} = \frac{pc}{E}`)}</div>
      <p>Ia ialah segi tiga tegak dalam rajah. Kelebihannya ialah ia tidak memerlukan laju: momentum diukur daripada kelengkungan lintasan dalam medan magnet, dan tenaga dalam kalorimeter. Momentum dinyatakan dalam MeV/<i>c</i>, jadi <i>pc</i> dalam MeV.</p>
      <p><b>Contoh.</b> Proton mempunyai momentum ${(M.EX3.p / 1000).toFixed(2)} GeV/<i>c</i> = ${M.EX3.p} MeV/<i>c</i>:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}E &= \sqrt{${M.EX3.p}^2 + ${MV.p}^2} = ${M.EX3_E.toFixed(0)}\ \text{MeV} \\ K &= E - mc^2 = ${M.EX3_K.toFixed(0)}\ \text{MeV} \\ v &= \frac{pc}{E}\,c = ${M.EX3_B.toFixed(3)}c\end{aligned}`)}</div>
      <p>Bagi zarah tanpa jisim, seperti foton, <i>E</i> = <i>pc</i>, dan <i>v</i>/<i>c</i> = <i>pc</i>/<i>E</i> = 1: ia mesti bergerak pada <i>c</i>. Apabila <i>pc</i> ≫ <i>mc</i><sup>2</sup>, mana-mana zarah mempunyai <i>E</i> ≈ <i>pc</i> dan bergerak pada hampir <i>c</i>: ia <b>ultrarelativistik</b>.</p>
      <p>Tenaga rehat adalah sama dalam setiap kerangka; <i>E</i> dan <i>p</i> berubah, tetapi <i>E</i><sup>2</sup> − (<i>pc</i>)<sup>2</sup> tidak, sama seperti sela ruang-masa tidak berubah.</p>`,
    cam: { target: [ST.triangle - 0.8, -0.8, 0], az: 0, el: 4, dist: 32 }, lit: 'pc', look: {}, scene: 'triangle',
    fig: "Segi tiga tenaga–momentum",
  },
  {
    kicker: '3.4', title: "Jisim dan tenaga ikatan", sub: "sistem terikat lebih ringan daripada bahagiannya",
    body: `
      <p class="lede">Tenaga mempunyai jisim: jisim sesuatu sistem ialah tenaga keseluruhannya dalam kerangka rehatnya sendiri, dibahagi dengan <i>c</i><sup>2</sup>. Apabila bahagian-bahagian terikat bersama dan melepaskan tenaga, sistem terikat mempunyai jisim lebih kecil daripada bahagian yang berpisah. Perbezaannya, didarab <i>c</i><sup>2</sup>, ialah <b>tenaga ikatan</b>: apa yang diperlukan untuk menarik sistem itu berpisah semula.</p>
      <p><b>Contoh.</b> Proton dan neutron menangkap satu sama lain untuk membentuk deuteron, nukleus hidrogen berat, dan memancarkan sinar gama. Dalam MeV/<i>c</i><sup>2</sup>:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}m_p + m_n &= ${MV.p} + ${MV.n} = ${(MV.p + MV.n).toFixed(3)} \\ m_d &= ${MV.d} \\ E_B &= ${(MV.p + MV.n).toFixed(3)} - ${MV.d} = ${M.D_B.toFixed(3)}\ \text{MeV}\end{aligned}`)}</div>
      <p>Itu ${f(M.D_FRAC * 100, 2)}% daripada jisim, dan sinar gama membawanya pergi. Menyinarkan sinar gama sekurang-kurangnya ${f(M.D_B, 2)} MeV pada deuteron boleh memisahkannya semula.</p>
      <p>Perkara yang sama berlaku bagi atom, tetapi ia terlalu kecil untuk disedari: ikatan 13.6 eV hidrogen ialah ${sci(M.H_FRAC)} daripada jisimnya. Ikatan nukleus kira-kira sejuta kali lebih besar bagi setiap zarah, sebab itu tindak balas nuklear membebaskan berjuta kali lebih banyak tenaga daripada tindak balas kimia (bab 6).</p>`,
    cam: { target: [ST.binding + 0.6, -0.6, 0], az: 0, el: 4, dist: 30 }, lit: 'massbars', look: {}, scene: 'binding',
    fig: "Deuteron lebih ringan daripada bahagiannya",
  },
  {
    kicker: '3.5', title: "Reputan zarah", sub: "tenaga dan momentum kedua-duanya abadi",
    body: `
      <p class="lede">Dalam reputan atau perlanggaran, tenaga keseluruhan (termasuk tenaga rehat) dan momentum keseluruhan kedua-duanya abadi. Jisim tidak: tenaga rehat boleh menjadi tenaga kinetik dan kembali.</p>
      <p><b>Contoh.</b> Pion positif pegun (${MV.pi} MeV/<i>c</i><sup>2</sup>) mereput menjadi muon (${MV.mu} MeV/<i>c</i><sup>2</sup>) dan neutrino (dianggap tanpa jisim). Pion itu tiada momentum, jadi kedua-duanya pergi dengan momentum <i>p</i> yang sama dan bertentangan. Keabadian tenaga:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}m_\pi c^2 &= \sqrt{(pc)^2 + (m_\mu c^2)^2} + pc \\ pc &= \frac{(m_\pi c^2)^2 - (m_\mu c^2)^2}{2\,m_\pi c^2} = ${M.PI_P.toFixed(1)}\ \text{MeV}\end{aligned}`)}</div>
      <p>Tenaga muon ialah √(${M.PI_P.toFixed(1)}<sup>2</sup> + ${MV.mu}<sup>2</sup>) = ${M.PI_EMU.toFixed(1)} MeV, jadi tenaga kinetiknya hanya ${f(M.PI_KMU, 2)} MeV dan ia bergerak pada <i>pc</i>/<i>E</i> = ${f(M.PI_BMU, 3)}<i>c</i>. Neutrino membawa ${M.PI_ENU.toFixed(1)} MeV pada hampir <i>c</i>. ${f(M.PI_Q, 1)} MeV tenaga rehat yang hilang dikongsi, tetapi sangat tidak sama rata: momentum yang sama bermakna zarah ringan mengambil kebanyakan tenaga.</p>
      <p>Reputan pada keadaan pegun hanya mungkin jika tenaga rehat induk sekurang-kurangnya sama dengan jumlah tenaga rehat hasilnya. Pengiraan yang sama menentukan tenaga <b>ambang</b> yang diperlukan pemecut untuk mencipta zarah baharu.</p>`,
    cam: { target: [ST.decay + 0.6, 0.3, 0], az: 0, el: 4, dist: 28 }, lit: 'muon', look: {}, scene: 'decay',
    fig: "Momentum sama, tenaga tidak sama",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
export const PLATES = {
  rest: { text: "Tenaga rehat mc²: tenaga yang dimiliki zarah dalam kerangka rehatnya sendiri. Setiap pemerhati bersetuju mengenainya.", facts: () => [['electron', `${MV.e} MeV`], ['proton', `${MV.p} MeV`]] },
  pc: { text: "Momentum darab c. Ia membesar tanpa had apabila laju menghampiri c.", facts: s => { const p = M.triP(s.c); return [['p', `${p.toFixed(2)} mc`], ['v', `${(p / Math.hypot(p, 1)).toFixed(3)}c`]]; } },
  total: { text: "Tenaga keseluruhan E, hipotenus. Bahagian samar melebihi panjang mc² ialah tenaga kinetik.", facts: s => { const p = M.triP(s.c), e = Math.hypot(p, 1); return [['E', `${e.toFixed(3)} mc²`], ['K', `${(e - 1).toFixed(3)} mc²`], ["γ = E/mc²", e.toFixed(3)]]; } },
  photon: { text: "Foton tiada tenaga rehat: segi tiganya tiada sisi menegak, dan E = pc dengan tepat.", facts: () => [['mc²', '0'], ['v', 'c']] },
  prel: { text: "p = γmv melawan v. Ia sama dengan mv Newton pada laju rendah dan meningkat tanpa had ke arah c.", facts: s => { const b = M.momBeta(s.c); return [['v', `${b.toFixed(2)}c`], ['p', `${M.pRel(b).toFixed(2)} mc`], ['γ', M.gamma(b).toFixed(3)]]; } },
  pcl: { text: "Momentum Newton mv. Ia akan mencapai mc pada v = c dan terus meningkat.", facts: () => [] },
  push: { text: "Laju di bawah daya malar dari keadaan pegun: v/c = (Ft/mc)/√(1 + (Ft/mc)²). Garis lurus Newton melepasi c pada Ft = mc.", facts: s => { const t = 4 * M.phase(s.c, M.MOM.run) / M.MOM.run; return [['Ft/mc', t.toFixed(2)], ['v', `${M.vOfT(t).toFixed(3)}c`]]; } },
  krel: { text: "K = (γ − 1)mc² melawan v. Ia sepadan dengan ½mv² pada laju rendah dan meningkat tanpa had berhampiran c.", facts: s => { const b = M.eneBeta(s.c); return [['v', `${b.toFixed(2)}c`], ['K', `${M.kRel(b).toFixed(3)} mc²`], ['½mv²', `${M.kCl(b).toFixed(3)} mc²`]]; } },
  kcl: { text: "½mv² Newton. Pada v = c ia hanya ½mc².", facts: () => [] },
  ebar: { text: "Tenaga keseluruhan γmc² sebagai bar: tenaga rehat (kelabu) dan tenaga kinetik (merah) di atasnya.", facts: s => { const b = M.eneBeta(s.c); return [['E', `${M.gamma(b).toFixed(3)} mc²`], ['K', `${M.kRel(b).toFixed(3)} mc²`]]; } },
  nucleons: { text: "Proton (kelabu) dan neutron (putih). Berpisah dan pegun, jisimnya hanya bertambah.", facts: () => [["mp + mn", `${(MV.p + MV.n).toFixed(3)} MeV/c²`]] },
  gammaray: { text: "Sinar gama yang dibebaskan apabila keduanya terikat. Ia membawa pergi tenaga ikatan, dan bersamanya jisim yang hilang.", facts: () => [['E', `${M.D_B.toFixed(3)} MeV`]] },
  massbars: { text: "Jisim sebelum dan selepas, dari 1874.5 MeV/c² ke atas. Hirisan merah ialah jisim yang pergi sebagai sinar gama.", facts: () => [['before', `${(MV.p + MV.n).toFixed(3)} MeV/c²`], ['deuteron', `${MV.d} MeV/c²`], ["tenaga ikatan", `${M.D_B.toFixed(3)} MeV`]] },
  pion: { text: "Pion positif pegun, hampir mereput. Ia mempunyai tenaga tetapi tiada momentum.", facts: () => [['mπc²', `${MV.pi} MeV`], ['p', '0']] },
  muon: { text: "Muon. Berat, jadi momentumnya memberikan sedikit laju: kebanyakan tenaganya ialah tenaga rehat.", facts: () => [['p', `${M.PI_P.toFixed(2)} MeV/c`], ['E', `${M.PI_EMU.toFixed(2)} MeV`], ['K', `${M.PI_KMU.toFixed(2)} MeV`], ['v', `${M.PI_BMU.toFixed(3)}c`]] },
  neutrino: { text: "Neutrino, hampir tanpa jisim: momentum yang sama dengan muon, E = pc, pada hampir c.", facts: () => [['p', `${M.PI_P.toFixed(2)} MeV/c`], ['E', `${M.PI_ENU.toFixed(2)} MeV`]] },
};
