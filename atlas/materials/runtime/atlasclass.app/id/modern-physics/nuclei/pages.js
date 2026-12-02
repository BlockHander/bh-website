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
    kicker: "Bab 6", title: "Inti atom", sub: "ukuran, energi ikat, peluruhan, fisi, dan fusi",
    body: `
      <p class="lede">Inti atom terdiri dari proton dan neutron, yang bersama-sama disebut <b>nukleon</b>, ditahan oleh gaya nuklir kuat melawan tolakan listrik antarproton. Inti ditulis <sup>A</sup>X: <i>Z</i> proton, <i>N</i> neutron, dan nomor massa <i>A</i> = <i>Z</i> + <i>N</i>.</p>
      <p>Gambar ini menunjukkan satu grafik yang menata seluruh bab: energi ikat per nukleon terhadap <i>A</i>. Grafik ini naik curam melalui inti-inti ringan, memuncak di dekat besi dan nikel pada sekitar 8.8 MeV, lalu perlahan melandai menuju uranium. Inti bergerak menanjak pada grafik ini bila bisa. Inti ringan melepaskan energi dengan bergabung, inti berat dengan membelah.</p>
      <p>Sepanjang bab: seberapa besar inti atom, mengapa sebagian inti terurai, hukum peluruhan radioaktif, dan angka-angka di balik tenaga nuklir dan bintang.</p>`,
    cam: { target: [ST.binding - 0.6, -0.4, 0], az: 0, el: 4, dist: 31 }, lit: 'curve', look: {}, scene: 'binding',
    fig: "Energi ikat per nukleon",
  },
  {
    kicker: '6.1', title: "Ukuran dan massa jenis", sub: "R = 1.2 fm A^(1/3)",
    body: `
      <p class="lede">Eksperimen hamburan seperti milik Rutherford, yang dilakukan dengan partikel yang lebih cepat, mengukur ukuran inti. Setiap inti memenuhi satu aturan:</p>
      <div class="eq">${tex(String.raw`R = R_0A^{1/3}, \qquad R_0 = 1.2\ \text{fm}`)}</div>
      <p>dengan 1 fm = 10<sup>−15</sup> m. Volumenya ∝ <i>R</i><sup>3</sup> ∝ <i>A</i>: setiap nukleon menempati ruang yang sama, seperti bola-bola yang dikemas dalam sebuah kantong. Materi nuklir adalah zat cair yang hampir tak termampatkan.</p>
      <p><b>Contoh.</b> Besi-56 memiliki <i>R</i> = 1.2 × 56<sup>1/3</sup> = ${f(M.radius(56), 2)} fm; uranium-238, ${f(M.radius(238), 2)} fm. Setiap inti memiliki massa jenis yang sama:</p>
      <div class="eq">${tex(String.raw`\rho = \frac{m_u}{\frac43\pi R_0^3} = \frac{1.66\times10^{-27}\ \text{kg}}{\frac43\pi(1.2\times10^{-15}\ \text{m})^3} = ${ts(M.DENS, 1)}\ \text{kg/m}^3`)}</div>
      <p>Satu sendok teh materi ini beratnya sekitar satu miliar ton. Bintang neutron tersusun dari materi seperti ini.</p>`,
    cam: { target: [ST.size - 0.6, -0.4, 0], az: 0, el: 4, dist: 31 }, lit: 'u238', look: {}, scene: 'size',
    fig: "Empat inti dengan skala sebenarnya",
  },
  {
    kicker: '6.2', title: "Energi ikat", sub: "kurva yang menentukan energi nuklir",
    body: `
      <p class="lede">Massa sebuah inti lebih kecil daripada massa proton dan neutron penyusunnya yang terpisah (bab 3). Selisihnya adalah energi ikat. Dengan memakai massa atom, sehingga elektron saling meniadakan,</p>
      <div class="eq">${tex(String.raw`B = \left(Zm_{\text{H}} + Nm_n - M\right)c^2, \qquad 1\ \text{u} = ${M.U}\ \text{MeV}/c^2`)}</div>
      <p><b>Contoh.</b> Helium-4: 2(${M.MH}) + 2(${M.MN}) − ${MS.He4} = ${f(2 * M.MH + 2 * M.MN - MS.He4, 6)} u, sehingga <i>B</i> = ${f(M.HE_B, 1)} MeV, atau ${f(M.HE_B / 4, 2)} MeV per nukleon: luar biasa kuat untuk inti seringan itu.</p>
      <p>Per nukleon, <i>B</i>/<i>A</i> naik cepat melalui inti-inti ringan, tempat setiap nukleon tambahan memiliki lebih banyak tetangga untuk berikatan, dan memuncak pada nikel-62 (${f(M.NI_BA, 3)} MeV) dan besi-56 (${f(M.FE_BA, 3)} MeV). Setelah itu, tolakan antarproton, yang menjangkau seluruh inti sementara gaya kuat hanya mencengkeram tetangga terdekat, perlahan menang: uranium-238 turun menjadi ${f(M.perN(92, 238, MS.U238), 2)} MeV.</p>
      <p>Kurva ini mendekati rumus Weizsäcker, yang memperlakukan inti sebagai tetesan bermuatan: suku volume, dikurangi suku permukaan, dikurangi tolakan Coulomb, dikurangi penalti untuk jumlah proton dan neutron yang tidak seimbang.</p>`,
    cam: { target: [ST.binding - 0.6, -0.4, 0], az: 0, el: 4, dist: 31 }, lit: 'iron', look: {}, scene: 'binding',
    fig: "Puncak di dekat besi",
  },
  {
    kicker: '6.3', title: "Peluruhan radioaktif", sub: "N = N₀e^(−λt)",
    body: `
      <p class="lede">Inti yang tidak stabil meluruh pada saat yang acak. Ia tidak menua: peluangnya meluruh dalam detik berikutnya adalah λ yang tetap, yaitu <b>tetapan peluruhan</b>. Jadi cuplikan menyusut secara eksponensial, dan berkurang setengah setiap <b>waktu paruh</b>:</p>
      <div class="eq">${tex(String.raw`N = N_0e^{-\lambda t}, \qquad T_{1/2} = \frac{\ln 2}{\lambda}`)}</div>
      <p><b>Aktivitas</b>, yaitu peluruhan per detik, adalah <i>A</i> = λ<i>N</i>, diukur dalam becquerel (1 Bq = 1 peluruhan/s). Aktivitas turun dengan waktu paruh yang sama.</p>
      <p><b>Contoh.</b> Satu gram radium-226 (<i>T</i><sub>½</sub> = ${M.RA.half} tahun) memuat <i>N</i> = ${sci(NRA)} inti, dengan λ = ln 2/(${M.RA.half} × 3.156 × 10<sup>7</sup> s) = ${sci(lam)} s<sup>−1</sup>:</p>
      <div class="eq">${tex(String.raw`A = \lambda N = ${ts(M.RA_ACT)}\ \text{Bq}`)}</div>
      <p>sekitar satu curie, yang dahulu didefinisikan dari radium. <b>Penanggalan karbon</b> memakai karbon-14 (<i>T</i><sub>½</sub> = ${M.C14.half} tahun): makhluk hidup menjaga kadarnya tetap, dan setelah mati karbon-14 meluruh. Tulang dengan 1/8 dari aktivitas makhluk hidup berumur tiga waktu paruh, ${M.EX3_T.toLocaleString('en-US')} tahun.</p>`,
    cam: { target: [ST.decay - 0.4, -0.4, 0], az: 0, el: 4, dist: 31 }, lit: 'law', look: {}, scene: 'decay',
    fig: "Tinggal setengah setelah setiap waktu paruh",
  },
  {
    kicker: '6.4', title: "Alfa, beta, dan gamma", sub: "tiga cara meluruh, masing-masing dengan Q-nya",
    body: `
      <p class="lede">Peluruhan hanya dapat terjadi bila massa hasilnya lebih kecil daripada massa induknya. Selisih massa itu adalah energi yang dilepaskan, <i>Q</i>.</p>
      <p><b>Peluruhan alfa</b>: inti berat melontarkan inti <sup>4</sup>He. Untuk uranium-238,</p>
      <div class="eq">${tex(String.raw`\begin{aligned}{}^{238}\text{U} &\to {}^{234}\text{Th} + \alpha \\ Q &= (${MS.U238} - ${MS.Th234} - ${MS.He4})(${M.U}) = ${M.QA.toFixed(2)}\ \text{MeV}\end{aligned}`)}</div>
      <p>Momentum dibagi sama besar, sehingga alfa yang ringan membawa sebagian besar energi: ${f(M.KA, 2)} MeV, setiap kali, berupa garis yang tajam.</p>
      <p><b>Peluruhan beta</b>: sebuah neutron menjadi proton, dan sebuah elektron serta sebuah antineutrino pergi. Karbon-14 → nitrogen-14 melepaskan ${f(M.QB * 1000, 0)} keV. Dengan tiga hasil, energi dapat terbagi dengan cara apa pun, sehingga elektron keluar dengan energi yang tersebar hingga <i>Q</i>. Sebaran itulah yang membuat Pauli, pada 1930, tahu bahwa sebuah partikel tak terlihat, yaitu neutrino, membawa sisanya. (Peluruhan β<sup>+</sup> mengubah proton menjadi neutron dan memancarkan positron.)</p>
      <p><b>Peluruhan gamma</b>: inti yang tertinggal dalam keadaan tereksitasi turun ke keadaan yang lebih rendah dan memancarkan foton, seperti atom, tetapi dengan energi sejuta kali lebih besar. Kobalt-60 meluruh beta menjadi nikel-60, yang kemudian memancarkan gamma sebesar ${M.CO60[0]} dan ${M.CO60[1]} MeV.</p>`,
    cam: { target: [ST.modes, -0.4, 0], az: 0, el: 4, dist: 33 }, lit: 'beta', look: {}, scene: 'modes',
    fig: "Alfa, beta, dan gamma",
  },
  {
    kicker: '6.5', title: "Fisi dan fusi", sub: "menanjak pada kurva dari kedua ujung",
    body: `
      <p class="lede">Inti uranium-235 yang menyerap neutron lambat bergetar, memanjang, dan terbelah dua, sambil melepaskan dua atau tiga neutron. Salah satu pembelahan yang khas:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}{}^{235}\text{U} + n &\to {}^{141}\text{Ba} + {}^{92}\text{Kr} + 3n \\ Q &= ${M.QF.toFixed(0)}\ \text{MeV}\end{aligned}`)}</div>
      <p>Pecahan radioaktif melepaskan lebih banyak energi saat meluruh, sekitar 200 MeV seluruhnya per fisi: ${sci(M.FISS_JKG, 1)} J dari setiap kilogram, jutaan kali lipat dari hasil pembakaran. Neutron yang dilepaskan dapat membelah lebih banyak inti, yaitu <b>reaksi berantai</b>, yang dikendalikan dalam reaktor.</p>
      <p>Di ujung yang ringan, inti melepaskan energi dengan bergabung. Reaktor fusi yang sedang dibangun memakai deuterium dan tritium:</p>
      <div class="eq">${tex(String.raw`{}^{2}\text{H} + {}^{3}\text{H} \to {}^{4}\text{He} + n, \qquad Q = ${M.QDT.toFixed(1)}\ \text{MeV}`)}</div>
      <p>Fusi sulit karena inti saling menolak: mereka harus bertumbukan cukup cepat untuk mencapai jangkauan gaya kuat, pada suhu sekitar 100 juta kelvin. Matahari berhasil melakukannya pada 15 juta kelvin, secara perlahan, lewat penerobosan (efek kuantum). Rantai proton–proton di Matahari mengubah empat proton menjadi helium-4, melepaskan ${f(M.QPP, 1)} MeV.</p>`,
    cam: { target: [ST.fission + 0.2, 0.2, 0], az: 0, el: 4, dist: 32 }, lit: 'fragments', look: {}, scene: 'fission',
    fig: "Uranium membelah; hidrogen bergabung",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const sz = (A, nm) => ({ text: `${nm}, digambar dengan skala yang sama dengan yang lain: proton abu-abu, neutron putih.`, facts: () => [['A', `${A}`], ['R', `${M.radius(A).toFixed(2)} fm`]] });
export const PLATES = {
  he4: sz(4, 'Helium-4'), c12: sz(12, 'Carbon-12'), fe56: sz(56, 'Iron-56'), u238: sz(238, 'Uranium-238'),
  scalebar: { text: "Skala 5 fm. Sebuah atom sekitar 100,000 kali lebih besar.", facts: () => [] },
  curve: { text: "Energi ikat per nukleon dari rumus Weizsäcker, di sepanjang lembah inti stabil.", facts: s => { const A = M.bcA(s.c); return [['A', A.toFixed(0)], ['B/A', `${M.semf(A).toFixed(2)} MeV`]]; } },
  data: { text: "Nilai terukur, dari massa atom.", facts: () => M.NUC.filter(n => ['⁴He', '⁵⁶Fe', '²³⁸U'].includes(n[0])).map(([nm, Z, A, m]) => [nm, `${M.perN(Z, A, m).toFixed(3)} MeV`]) },
  iron: { text: "Puncak kurva, di dekat A = 60. Tidak ada yang dapat melepaskan energi dengan berubah menjadi sesuatu yang lain setelah titik ini.", facts: () => [['⁶²Ni', `${M.NI_BA.toFixed(3)} MeV`], ['⁵⁶Fe', `${M.FE_BA.toFixed(3)} MeV`]] },
  arrows: { text: "Fusi menanjak di sisi kiri yang curam; fisi meluncur turun dari kanan, menuju bagian tengah kurva.", facts: () => [] },
  sample: { text: "144 inti radioaktif (biru). Masing-masing meluruh pada saat yang acak; titik abu-abu telah meluruh.", facts: s => { const t = M.deT(s.c); return [['left', `${M.LIFE.filter(l => l > t).length}`], ['t', `${t.toFixed(2)} T½`]]; } },
  law: { text: "Hukum eksponensial: tinggal setengah setelah satu waktu paruh, seperempat setelah dua, dan seterusnya.", facts: s => { const t = M.deT(s.c); return [["N/N₀ yang diharapkan", (2 ** -t).toFixed(3)]]; } },
  count: { text: "Jumlah sebenarnya dari cuplikan. Karena acak, jumlahnya berfluktuasi di sekitar kurva.", facts: s => { const t = M.deT(s.c); return [['N/N₀', (M.LIFE.filter(l => l > t).length / M.DE.n).toFixed(3)]]; } },
  alpha: { text: "Peluruhan alfa: inti ⁴He pergi dengan hampir seluruh Q.", facts: () => [['Q', `${M.QA.toFixed(2)} MeV`], ["Kα", `${M.KA.toFixed(2)} MeV`]] },
  beta: { text: "Peluruhan beta: neutron menjadi proton; elektron dan antineutrino berbagi energi.", facts: () => [['Q', `${(M.QB * 1000).toFixed(0)} keV`]] },
  gammad: { text: "Peluruhan gamma: inti yang tereksitasi memancarkan foton dan turun ke keadaan dasarnya.", facts: () => [['γ₁', `${M.CO60[0]} MeV`], ['γ₂', `${M.CO60[1]} MeV`]] },
  spectrum: { text: "Sebaran energi elektron pada peluruhan beta karbon-14: kontinu, dari nol hingga Q.", facts: () => [['Q', `${(M.QB * 1000).toFixed(0)} keV`]] },
  uranium: { text: "Uranium-235 (digambar dengan nukleon lebih sedikit daripada 235-nya).", facts: () => [['Z', '92'], ['N', '143']] },
  neutrons: { text: "Neutron: satu diserap, dua atau tiga dilepaskan.", facts: () => [] },
  fragments: { text: "Dua pecahan fisi, terdorong terpisah oleh tolakan listriknya: sebagian besar energi adalah energi kinetik keduanya.", facts: () => [["Q (segera)", `${M.QF.toFixed(0)} MeV`], ["total, dengan peluruhan", "≈ 200 MeV"]] },
  fusion: { text: "Deuterium dan tritium bergabung menjadi helium-4 dan sebuah neutron cepat.", facts: () => [['Q', `${M.QDT.toFixed(1)} MeV`], ['neutron', "14.1 MeV"], ['⁴He', "3.5 MeV"]] },
};
