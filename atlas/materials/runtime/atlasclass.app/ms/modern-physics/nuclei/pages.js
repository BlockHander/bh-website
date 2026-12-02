// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 1) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const split = (x, n) => { let e = Math.floor(Math.log10(Math.abs(x))), m = x / 10 ** e; if (+Math.abs(m).toFixed(n) >= 10) { e++; m /= 10; } return [m.toFixed(n), e]; };
const sci = (x, n = 2) => { const [m, e] = split(x, n); return `${m.replace('-', '−')} × 10<sup>${e < 0 ? '−' : ''}${Math.abs(e)}</sup>`; };
const ts = (x, n = 2) => { const [m, e] = split(x, n); return `${m}\\times 10^{${e}}`; };
const MS = M.MASS;
const lam = Math.LN2 / (M.RA.half * M.YEAR), NRA = M.NA / M.RA.A;

export const PAGES = [
  {
    kicker: "Bab 6", title: "Nukleus", sub: "saiz, ikatan, reputan, pembelahan dan pelakuran",
    body: `
      <p class="lede">Nukleus terdiri daripada proton dan neutron, bersama-sama dipanggil <b>nukleon</b>, dipegang oleh daya nuklear kuat melawan tolakan elektrik antara proton. Nukleus ditulis <sup>A</sup>X: <i>Z</i> proton, <i>N</i> neutron, dan nombor jisim <i>A</i> = <i>Z</i> + <i>N</i>.</p>
      <p>Rajah ini menunjukkan satu graf yang menyusun bab ini: tenaga ikatan per nukleon melawan <i>A</i>. Ia mendaki curam melalui nukleus ringan, memuncak berhampiran besi dan nikel pada kira-kira 8.8 MeV, dan perlahan-lahan menurun ke arah uranium. Nukleus bergerak mendaki padanya apabila boleh. Yang ringan membebaskan tenaga dengan berpadu, yang berat dengan berbelah.</p>
      <p>Sepanjang jalan: betapa besarnya nukleus, mengapa sesetengahnya berpecah, hukum reputan radioaktif, dan angka di sebalik tenaga nuklear dan bintang.</p>`,
    cam: { target: [ST.binding - 0.6, -0.4, 0], az: 0, el: 4, dist: 31 }, lit: 'curve', look: {}, scene: 'binding',
    fig: "Tenaga ikatan per nukleon",
  },
  {
    kicker: '6.1', title: "Saiz dan ketumpatan", sub: "R = 1.2 fm A^(1/3)",
    body: `
      <p class="lede">Eksperimen serakan seperti eksperimen Rutherford, yang dilakukan dengan zarah lebih laju, mengukur saiz nukleus. Setiap nukleus mematuhi satu peraturan:</p>
      <div class="eq">${tex(String.raw`R = R_0A^{1/3}, \qquad R_0 = 1.2\ \text{fm}`)}</div>
      <p>dengan 1 fm = 10<sup>−15</sup> m. Isi padu ∝ <i>R</i><sup>3</sup> ∝ <i>A</i>: setiap nukleon mengambil ruang yang sama, seperti bebola yang dipadatkan dalam beg. Jirim nuklear ialah cecair yang hampir tidak boleh dimampatkan.</p>
      <p><b>Contoh.</b> Ferum-56 mempunyai <i>R</i> = 1.2 × 56<sup>1/3</sup> = ${f(M.radius(56), 2)} fm; uranium-238, ${f(M.radius(238), 2)} fm. Setiap nukleus mempunyai ketumpatan yang sama:</p>
      <div class="eq">${tex(String.raw`\rho = \frac{m_u}{\frac43\pi R_0^3} = \frac{1.66\times10^{-27}\ \text{kg}}{\frac43\pi(1.2\times10^{-15}\ \text{m})^3} = ${ts(M.DENS, 1)}\ \text{kg/m}^3`)}</div>
      <p>Satu camca teh jirim ini beratnya kira-kira satu bilion tan. Bintang neutron dibuat daripadanya.</p>`,
    cam: { target: [ST.size - 0.6, -0.4, 0], az: 0, el: 4, dist: 31 }, lit: 'u238', look: {}, scene: 'size',
    fig: "Empat nukleus mengikut skala",
  },
  {
    kicker: '6.2', title: "Tenaga ikatan", sub: "lengkung yang menentukan tenaga nuklear",
    body: `
      <p class="lede">Nukleus lebih ringan daripada proton dan neutronnya yang berasingan (bab 3). Perbezaannya ialah tenaga ikatan. Dengan menggunakan jisim atom, supaya elektron saling membatalkan,</p>
      <div class="eq">${tex(String.raw`B = \left(Zm_{\text{H}} + Nm_n - M\right)c^2, \qquad 1\ \text{u} = ${M.U}\ \text{MeV}/c^2`)}</div>
      <p><b>Contoh.</b> Helium-4: 2(${M.MH}) + 2(${M.MN}) − ${MS.He4} = ${f(2 * M.MH + 2 * M.MN - MS.He4, 6)} u, jadi <i>B</i> = ${f(M.HE_B, 1)} MeV, atau ${f(M.HE_B / 4, 2)} MeV per nukleon: luar biasa ketat bagi nukleus seringan itu.</p>
      <p>Per nukleon, <i>B</i>/<i>A</i> meningkat pantas melalui nukleus ringan, yang setiap nukleon tambahan mempunyai lebih banyak jiran untuk diikat, dan memuncak pada nikel-62 (${f(M.NI_BA, 3)} MeV) dan ferum-56 (${f(M.FE_BA, 3)} MeV). Selepas itu, tolakan proton, yang menjangkau seluruh nukleus sedangkan daya kuat hanya mencengkam jiran dekat, perlahan-lahan menang: uranium-238 jatuh kepada ${f(M.perN(92, 238, MS.U238), 2)} MeV.</p>
      <p>Lengkung itu hampir dengan formula Weizsäcker, yang menganggap nukleus sebagai titisan bercas: sebutan isi padu, tolak sebutan permukaan, tolak tolakan Coulomb, tolak penalti bagi bilangan proton dan neutron yang tidak sama.</p>`,
    cam: { target: [ST.binding - 0.6, -0.4, 0], az: 0, el: 4, dist: 31 }, lit: 'iron', look: {}, scene: 'binding',
    fig: "Puncak berhampiran besi",
  },
  {
    kicker: '6.3', title: "Reputan radioaktif", sub: "N = N₀e^(−λt)",
    body: `
      <p class="lede">Nukleus tidak stabil mereput pada saat rawak. Ia tidak menua: peluangnya mereput dalam saat berikutnya ialah λ yang tetap, <b>pemalar reputan</b>. Jadi sampel mengecil secara eksponen, dan menjadi separuh setiap <b>separuh hayat</b>:</p>
      <div class="eq">${tex(String.raw`N = N_0e^{-\lambda t}, \qquad T_{1/2} = \frac{\ln 2}{\lambda}`)}</div>
      <p><b>Keaktifan</b>, bilangan reputan sesaat, ialah <i>A</i> = λ<i>N</i>, diukur dalam becquerel (1 Bq = 1 reputan/s). Ia menurun dengan separuh hayat yang sama.</p>
      <p><b>Contoh.</b> Satu gram radium-226 (<i>T</i><sub>½</sub> = ${M.RA.half} tahun) mengandungi <i>N</i> = ${sci(NRA)} nukleus, dengan λ = ln 2/(${M.RA.half} × 3.156 × 10<sup>7</sup> s) = ${sci(lam)} s<sup>−1</sup>:</p>
      <div class="eq">${tex(String.raw`A = \lambda N = ${ts(M.RA_ACT)}\ \text{Bq}`)}</div>
      <p>kira-kira satu curie, yang ditakrifkan daripada radium. <b>Penarikhan karbon</b> menggunakan karbon-14 (<i>T</i><sub>½</sub> = ${M.C14.half} tahun): benda hidup mengekalkan bahagian yang stabil, dan selepas mati ia mereput. Tulang dengan 1/8 keaktifan hidupan berusia tiga separuh hayat, ${M.EX3_T.toLocaleString('en-US')} tahun.</p>`,
    cam: { target: [ST.decay - 0.4, -0.4, 0], az: 0, el: 4, dist: 31 }, lit: 'law', look: {}, scene: 'decay',
    fig: "Separuh tinggal selepas setiap separuh hayat",
  },
  {
    kicker: '6.4', title: "Alfa, beta dan gama", sub: "tiga cara mereput, masing-masing dengan Q-nya",
    body: `
      <p class="lede">Reputan hanya boleh berlaku jika hasilnya lebih ringan daripada induk. Perbezaan jisim ialah tenaga yang dibebaskan, <i>Q</i>.</p>
      <p><b>Reputan alfa</b>: nukleus berat melontar keluar nukleus <sup>4</sup>He. Bagi uranium-238,</p>
      <div class="eq">${tex(String.raw`\begin{aligned}{}^{238}\text{U} &\to {}^{234}\text{Th} + \alpha \\ Q &= (${MS.U238} - ${MS.Th234} - ${MS.He4})(${M.U}) = ${M.QA.toFixed(2)}\ \text{MeV}\end{aligned}`)}</div>
      <p>Momentum dikongsi sama rata, jadi alfa yang ringan mengambil kebanyakan tenaga: ${f(M.KA, 2)} MeV, setiap kali, garis yang tajam.</p>
      <p><b>Reputan beta</b>: neutron menjadi proton, dan elektron serta antineutrino keluar. Karbon-14 → nitrogen-14 membebaskan ${f(M.QB * 1000, 0)} keV. Dengan tiga hasil, tenaga boleh dibahagi dengan apa jua cara, jadi elektron keluar dengan serakan tenaga sehingga <i>Q</i>. Serakan itulah yang membuat Pauli, pada 1930, tahu bahawa zarah yang tidak kelihatan, neutrino, membawa bakinya. (Reputan β<sup>+</sup> menukar proton menjadi neutron dan memancarkan positron.)</p>
      <p><b>Reputan gama</b>: nukleus yang tertinggal dalam keadaan teruja jatuh ke keadaan lebih rendah dan memancarkan foton, seperti atom, tetapi dengan tenaga sejuta kali ganda. Kobalt-60 mereput beta kepada nikel-60, yang kemudian memancarkan gama ${M.CO60[0]} dan ${M.CO60[1]} MeV.</p>`,
    cam: { target: [ST.modes, -0.4, 0], az: 0, el: 4, dist: 33 }, lit: 'beta', look: {}, scene: 'modes',
    fig: "Alfa, beta dan gama",
  },
  {
    kicker: '6.5', title: "Pembelahan dan pelakuran", sub: "mendaki lengkung dari kedua-dua hujung",
    body: `
      <p class="lede">Nukleus uranium-235 yang menyerap neutron perlahan bergoyang, meregang dan berbelah dua, membebaskan dua atau tiga neutron. Satu pembelahan biasa:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}{}^{235}\text{U} + n &\to {}^{141}\text{Ba} + {}^{92}\text{Kr} + 3n \\ Q &= ${M.QF.toFixed(0)}\ \text{MeV}\end{aligned}`)}</div>
      <p>Serpihan radioaktif membebaskan lebih banyak apabila mereput, kira-kira 200 MeV semuanya bagi setiap pembelahan: ${sci(M.FISS_JKG, 1)} J daripada setiap kilogram, berjuta kali ganda daripada pembakaran. Neutron yang dibebaskan boleh membelah lebih banyak nukleus, satu <b>tindak balas berantai</b>, yang dikawal dalam reaktor.</p>
      <p>Di hujung ringan, nukleus membebaskan tenaga dengan berpadu. Reaktor pelakuran yang sedang dibina menggunakan deuterium dan tritium:</p>
      <div class="eq">${tex(String.raw`{}^{2}\text{H} + {}^{3}\text{H} \to {}^{4}\text{He} + n, \qquad Q = ${M.QDT.toFixed(1)}\ \text{MeV}`)}</div>
      <p>Pelakuran sukar kerana nukleus saling menolak: ia mesti berlanggar cukup laju untuk masuk ke dalam jangkauan daya kuat, pada suhu kira-kira 100 juta kelvin. Matahari berjaya melakukannya pada 15 juta kelvin, secara perlahan, melalui penerowongan (kesan kuantum). Rantai proton–protonnya menukar empat proton menjadi helium-4, membebaskan ${f(M.QPP, 1)} MeV.</p>`,
    cam: { target: [ST.fission + 0.2, 0.2, 0], az: 0, el: 4, dist: 32 }, lit: 'fragments', look: {}, scene: 'fission',
    fig: "Uranium berbelah; hidrogen berpadu",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const sz = (A, nm) => ({ text: `${nm}, dilukis mengikut skala dengan yang lain: proton kelabu, neutron putih.`, facts: () => [['A', `${A}`], ['R', `${M.radius(A).toFixed(2)} fm`]] });
export const PLATES = {
  he4: sz(4, 'Helium-4'), c12: sz(12, 'Carbon-12'), fe56: sz(56, 'Iron-56'), u238: sz(238, 'Uranium-238'),
  scalebar: { text: "Bar skala 5 fm. Atom kira-kira 100,000 kali lebih besar.", facts: () => [] },
  curve: { text: "Tenaga ikatan per nukleon daripada formula Weizsäcker, sepanjang lembah nukleus stabil.", facts: s => { const A = M.bcA(s.c); return [['A', A.toFixed(0)], ['B/A', `${M.semf(A).toFixed(2)} MeV`]]; } },
  data: { text: "Nilai terukur, daripada jisim atom.", facts: () => M.NUC.filter(n => ['⁴He', '⁵⁶Fe', '²³⁸U'].includes(n[0])).map(([nm, Z, A, m]) => [nm, `${M.perN(Z, A, m).toFixed(3)} MeV`]) },
  iron: { text: "Puncak lengkung, berhampiran A = 60. Tiada apa-apa boleh membebaskan tenaga dengan bertukar menjadi sesuatu yang lain selepas ini.", facts: () => [['⁶²Ni', `${M.NI_BA.toFixed(3)} MeV`], ['⁵⁶Fe', `${M.FE_BA.toFixed(3)} MeV`]] },
  arrows: { text: "Pelakuran mendaki sebelah kiri yang curam; pembelahan menggelongsor turun dari kanan, ke arah tengah lengkung.", facts: () => [] },
  sample: { text: "144 nukleus radioaktif (biru). Setiap satu mereput pada saat rawak; titik kelabu telah mereput.", facts: s => { const t = M.deT(s.c); return [['left', `${M.LIFE.filter(l => l > t).length}`], ['t', `${t.toFixed(2)} T½`]]; } },
  law: { text: "Hukum eksponen: separuh tinggal selepas satu separuh hayat, suku selepas dua, dan seterusnya.", facts: s => { const t = M.deT(s.c); return [["N/N₀ dijangka", (2 ** -t).toFixed(3)]]; } },
  count: { text: "Bilangan sebenar daripada sampel. Rawak, jadi ia berliku di sekitar lengkung.", facts: s => { const t = M.deT(s.c); return [['N/N₀', (M.LIFE.filter(l => l > t).length / M.DE.n).toFixed(3)]]; } },
  alpha: { text: "Reputan alfa: nukleus ⁴He pergi dengan hampir semua Q.", facts: () => [['Q', `${M.QA.toFixed(2)} MeV`], ["Kα", `${M.KA.toFixed(2)} MeV`]] },
  beta: { text: "Reputan beta: neutron menjadi proton; elektron dan antineutrino berkongsi tenaga.", facts: () => [['Q', `${(M.QB * 1000).toFixed(0)} keV`]] },
  gammad: { text: "Reputan gama: nukleus teruja memancarkan foton dan menetap pada keadaan dasarnya.", facts: () => [['γ₁', `${M.CO60[0]} MeV`], ['γ₂', `${M.CO60[1]} MeV`]] },
  spectrum: { text: "Serakan tenaga elektron dalam reputan beta karbon-14: selanjar, dari sifar hingga Q.", facts: () => [['Q', `${(M.QB * 1000).toFixed(0)} keV`]] },
  uranium: { text: "Uranium-235 (dilukis dengan lebih sedikit nukleon daripada 235 sebenarnya).", facts: () => [['Z', '92'], ['N', '143']] },
  neutrons: { text: "Neutron: satu diserap, dua atau tiga dibebaskan.", facts: () => [] },
  fragments: { text: "Dua serpihan pembelahan, ditolak berpisah oleh tolakan elektriknya: kebanyakan tenaga ialah tenaga kinetiknya.", facts: () => [["Q (segera)", `${M.QF.toFixed(0)} MeV`], ["jumlah, dengan reputan", "≈ 200 MeV"]] },
  fusion: { text: "Deuterium dan tritium berpadu menjadi helium-4 dan neutron laju.", facts: () => [['Q', `${M.QDT.toFixed(1)} MeV`], ['neutron', "14.1 MeV"], ['⁴He', "3.5 MeV"]] },
};
