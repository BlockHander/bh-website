// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 1) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const split = (x, n) => { let e = Math.floor(Math.log10(Math.abs(x))), m = x / 10 ** e; if (+Math.abs(m).toFixed(n) >= 10) { e++; m /= 10; } return [m.toFixed(n), e]; };
const sci = (x, n = 2) => { const [m, e] = split(x, n); return `${m.replace('-', '−')} × 10<sup>${e < 0 ? '−' : ''}${Math.abs(e)}</sup>`; };
const ts = (x, n = 2) => { const [m, e] = split(x, n); return `${m}\\times 10^{${e}}`; };
const BAR_CAM = { target: [ST.barrier, -0.6, 0], az: 0, el: 4, dist: 28 };

export const PAGES = [
  {
    kicker: "Bab 4", title: "Hamburan dan penerowongan", sub: "paket gelombang bebas, anak tangga, dan penghalang",
    body: `
      <p class="lede">Gulirkan bola ke bukit yang terlalu tinggi baginya, dan bola itu selalu menggelinding kembali. Kirim elektron ke penghalang energi yang terlalu tinggi baginya, dan kadang-kadang elektron itu ditemukan di sisi seberang. Tak ada yang mendorongnya melewati penghalang; gelombangnya tidak pernah berhenti di dinding.</p>
      <p>Gambar memperlihatkan gelombang itu: datang dari kiri, sebagian besar dipantulkan, meluruh secara eksponensial di dalam penghalang, lalu keluar di sebelah kanan dalam keadaan lebih kecil tetapi utuh. Peluang untuk menembus sama dengan perbandingan kuadrat amplitudo, yaitu <b>koefisien transmisi</b> <i>T</i>.</p>
      <p>Bab ini membahas partikel tak terikat: bagaimana paket gelombang bergerak dan menyebar, apa yang dilakukan anak tangga potensial, bagaimana penghalang diterobos, serta dua hal yang dijelaskan oleh penerowongan: mikroskop yang dapat melihat atom tunggal, dan peluruhan inti berat.</p>`,
    cam: BAR_CAM, lit: 'wave', look: {}, scene: 'barrier',
    fig: "Gelombang menembus dinding",
  },
  {
    kicker: '4.1', title: "Partikel bebas", sub: "paket gelombang, kecepatan grup, dan penyebaran",
    body: `
      <p class="lede">Dengan <i>V</i> = 0, keadaan stasioner berupa gelombang bidang <i>e</i><sup><i>i</i>(<i>kx</i> − ω<i>t</i>)</sup>, ω = ħ<i>k</i><sup>2</sup>/2<i>m</i>. Tidak satu pun dapat dinormalisasi, jadi tidak satu pun merupakan partikel nyata. Partikel adalah sebuah <b>paket gelombang</b>, yaitu superposisi pada rentang <i>k</i>:</p>
      <div class="eq">${tex(String.raw`\Psi(x,t) = \frac{1}{\sqrt{2\pi}}\int \phi(k)\,e^{i(kx - \hbar k^2 t/2m)}\,dk`)}</div>
      <p>Paket secara keseluruhan bergerak dengan <b>kecepatan grup</b> <i>d</i>ω/<i>dk</i> = ħ<i>k</i>/<i>m</i> = <i>p</i>/<i>m</i>, yaitu laju klasik. Puncak-puncaknya bergerak dengan kecepatan fase ω/<i>k</i>, setengah dari itu, sehingga bergeser mundur di dalam paket (titik biru terhadap titik merah).</p>
      <p>Karena setiap <i>k</i> bergerak dengan lajunya sendiri, paket itu menyebar. Gaussian dengan lebar awal σ melebar menurut</p>
      <div class="eq">${tex(String.raw`\sigma(t) = \sigma\sqrt{1 + \Big(\frac{\hbar t}{2m\sigma^2}\Big)^2}`)}</div>
      <p>lebarnya menjadi dua kali lipat dalam waktu 2<i>m</i>σ<sup>2</sup>√3/ħ. Semakin sempit awalnya, semakin lebar sebaran momentumnya dan semakin cepat ia menyebar: prinsip ketidakpastian yang sedang bekerja.</p>
      <p><b>Contoh.</b> Elektron yang terlokalisasi hingga σ = ${M.EL.s} nm: 2<i>m</i>σ<sup>2</sup>/ħ = ${sci(M.EL_TSTAR)} s, sepersekian femtodetik. Manik-manik ${M.BALL.m * 1000} g yang terlokalisasi hingga 1 μm: ${sci(M.BALL_TSTAR)} s, sekitar ${sci(M.BALL_TSTAR / M.YEAR, 0)} tahun, sehingga benda sehari-hari tetap di tempatnya.</p>`,
    cam: { target: [ST.free - 0.4, -0.4, 0], az: 0, el: 4, dist: 28 }, lit: 'speeds', look: {}, scene: 'free',
    fig: "Paket bergerak dan menyebar",
  },
  {
    kicker: '4.2', title: "Anak tangga potensial", sub: "pemantulan di tempat bola akan lewat",
    body: `
      <p class="lede">Partikel bertemu anak tangga: <i>V</i> = 0 untuk <i>x</i> &lt; 0, <i>V</i> = <i>V</i><sub>0</sub> untuk <i>x</i> &gt; 0. Tuliskan keadaan stasioner sebagai gelombang datang, gelombang pantul, dan gelombang transmisi, lalu cocokkan ψ dan ψ′ pada anak tangga.</p>
      <p><b>Di atas anak tangga</b> (<i>E</i> &gt; <i>V</i><sub>0</sub>), bilangan gelombang turun dari <i>k</i><sub>1</sub> = √(2<i>mE</i>)/ħ menjadi <i>k</i><sub>2</sub> = √(2<i>m</i>(<i>E</i> − <i>V</i><sub>0</sub>))/ħ, dan sebagian gelombang dipantulkan:</p>
      <div class="eq">${tex(String.raw`R = \Big(\frac{k_1 - k_2}{k_1 + k_2}\Big)^2, \qquad T = 1 - R = \frac{4k_1k_2}{(k_1 + k_2)^2}`)}</div>
      <p>Partikel klasik dengan energi lebih dari cukup akan selalu lewat. Dengan <i>E</i> = 2<i>V</i><sub>0</sub>, <i>k</i><sub>2</sub>/<i>k</i><sub>1</sub> = 1/√2 dan <i>R</i> = ${M.STEP_R.toFixed(4)}: sekitar 3% terpantul kembali. Di tempat gelombang pantul tumpang tindih dengan gelombang datang, |ψ|<sup>2</sup> beriak.</p>
      <p><b>Di bawah anak tangga</b> (<i>E</i> &lt; <i>V</i><sub>0</sub>), semuanya dipantulkan, <i>R</i> = 1, tetapi gelombang tetap masuk ke dalam anak tangga sebagai <i>e</i><sup>−κ<i>x</i></sup> dengan κ = √(2<i>m</i>(<i>V</i><sub>0</sub> − <i>E</i>))/ħ. Untuk elektron 1 eV di bawah puncak, kedalaman penetrasinya adalah 1/κ = ${M.STEP_DEPTH.toFixed(3)} nm. Di depan anak tangga, gelombang datang dan gelombang pantul membentuk gelombang berdiri.</p>
      <p>Di sini <i>T</i> bukan |<i>t</i>|<sup>2</sup>: ia adalah perbandingan arus probabilitas, yang memuat laju, sehingga <i>T</i> = (<i>k</i><sub>2</sub>/<i>k</i><sub>1</sub>)|<i>t</i>|<sup>2</sup>. Bila sisi seberang berpotensial sama, seperti pada penghalang, lajunya sama dan <i>T</i> = |<i>t</i>|<sup>2</sup>.</p>`,
    cam: { target: [ST.step, -1.2, 0], az: 0, el: 4, dist: 29 }, lit: 'above', look: {}, scene: 'step',
    fig: "Di atas anak tangga, dan di bawahnya",
  },
  {
    kicker: '4.3', title: "Penerowongan", sub: "menembus penghalang yang terlalu tinggi untuk didaki",
    body: `
      <p class="lede">Sekarang sebuah penghalang setinggi <i>V</i><sub>0</sub> dan selebar <i>a</i>, dengan <i>E</i> &lt; <i>V</i><sub>0</sub>. Di dalamnya ψ merupakan campuran <i>e</i><sup>κ<i>x</i></sup> dan <i>e</i><sup>−κ<i>x</i></sup>, dan apa yang sampai ke dinding seberang memicu gelombang transmisi. Pencocokan di kedua dinding memberikan secara tepat</p>
      <div class="eq">${tex(String.raw`T = \Big[1 + \frac{V_0^2\sinh^2(\kappa a)}{4E(V_0 - E)}\Big]^{-1} \approx \frac{16E(V_0 - E)}{V_0^2}\,e^{-2\kappa a}`)}</div>
      <p>dengan pendekatan yang berlaku bila κ<i>a</i> ≫ 1. Eksponensial adalah segalanya: <i>T</i> turun sebesar <i>e</i><sup>−2</sup> setiap kali penghalang menebal satu kedalaman penetrasi (kurva di bawah gambar).</p>
      <p><b>Contoh.</b> Elektron dengan ${M.EB.E} eV bertemu penghalang ${M.EB.V0} eV: κ = √(1 eV/(ħ<sup>2</sup>/2<i>m</i>)) = ${M.EB_K.toFixed(3)} nm<sup>−1</sup>.</p>
      <table class="data">
        <tr><th>lebar</th><th><i>T</i> eksak</th><th>pendekatan</th></tr>
        <tr><td>0.5 nm</td><td>${M.EB_T05.toFixed(4)}</td><td>${M.EB_APPROX05.toFixed(4)}</td></tr>
        <tr><td>1.0 nm</td><td>${sci(M.EB_T10)}</td><td></td></tr>
      </table>
      <p>Lebar yang digandakan memperkecil <i>T</i> dengan faktor sekitar ${f(M.EB_T05 / M.EB_T10, 0)}. Proton di tempat yang sama memiliki κ lebih besar sebesar √(<i>m</i><sub>p</sub>/<i>m</i><sub>e</sub>) ≈ 43, dan <i>T</i> ≈ 10<sup>${Math.round(M.PROTON_LOG10)}</sup> untuk 0.5 nm: penerowongan hanya berlaku untuk partikel ringan dan penghalang tipis.</p>
      <p>Energi tetap kekal di sepanjang proses: gelombang transmisi memiliki energi yang sama dengan gelombang datang, hanya saja yang sampai lebih sedikit. Penerowongan hanyalah apa yang dilakukan gelombang pada penghalang.</p>`,
    cam: BAR_CAM, lit: 'tcurve', look: {}, scene: 'barrier',
    fig: "Penghalang lebih tebal, yang menembus berkurang secara eksponensial",
  },
  {
    kicker: '4.4', title: "Mikroskop penerowongan payaran", sub: "melihat atom dengan arus penerowongan",
    body: `
      <p class="lede">Pada 1981 Gerd Binnig dan Heinrich Rohrer, di IBM Zürich, menahan ujung logam yang tajam beberapa persepuluh nanometer di atas permukaan penghantar dan memberi tegangan kecil. Elektron menerobos celah hampa, penghalang setinggi sekitar satu fungsi kerja, dan arusnya berubah menurut <i>e</i><sup>−2κ<i>d</i></sup> terhadap celah <i>d</i>.</p>
      <p>Dengan fungsi kerja φ ≈ ${M.STM.phi} eV, κ = √(2<i>m</i>φ)/ħ = ${M.STM_K.toFixed(1)} nm<sup>−1</sup>, sehingga</p>
      <div class="eq">${tex(String.raw`\frac{I(d - 0.1\ \text{nm})}{I(d)} = e^{2\kappa(0.1\ \text{nm})} = ${M.STM_GAIN.toFixed(1)}`)}</div>
      <p>Dekatkan ujung itu 0.1 nm, sekitar sepertiga lebar sebuah atom, dan arus naik hampir sembilan kali lipat. Kepekaan itulah seluruh triknya. Lingkar umpan balik menggerakkan ujung ke atas dan ke bawah untuk menjaga arus tetap konstan selama memayar, dan tinggi ujung, yang dicatat baris demi baris, adalah peta permukaan atom demi atom (jejak merah).</p>
      <p>Karena hampir seluruh arus mengalir lewat satu atom di ujung paling ujung, resolusinya jauh lebih halus daripada ujung itu sendiri. Binnig dan Rohrer berbagi Hadiah Nobel Fisika 1986 untuk penemuan ini. Ujung itu juga dapat memindahkan atom tunggal: pada 1989 tim IBM menuliskan “IBM” dengan 35 atom xenon.</p>`,
    cam: { target: [ST.stm, -0.6, 0], az: 0, el: 10, dist: 25 }, lit: 'trace', look: {}, scene: 'stm',
    fig: "Ujung yang merasakan atom",
  },
  {
    kicker: '4.5', title: "Peluruhan alfa", sub: "Penjelasan Gamow",
    body: `
      <p class="lede">Partikel alfa (dua proton dan dua neutron) di dalam inti berat ditahan oleh gaya kuat, sebuah sumur selebar beberapa femtometer. Di luar, inti sisanya menolaknya dengan gaya Coulomb, yang membentuk penghalang puluhan MeV lebih tinggi daripada energi partikel alfa.</p>
      <p>Secara klasik partikel alfa tidak mungkin keluar. Pada 1928 George Gamow, dan secara terpisah Ronald Gurney dan Edward Condon, memperlakukannya sebagai gelombang yang memantul di dalam inti, dengan peluang kecil untuk menerobos keluar pada setiap pantulan. Peluangnya adalah <i>e</i><sup>−2γ</sup> dengan γ = ∫κ <i>dr</i> melintasi penghalang, dan κ bergantung pada seberapa jauh energi berada di bawah puncak penghalang.</p>
      <p>Perubahan kecil pada energi mengubah tebal penghalang, dan eksponensial mengubahnya menjadi perubahan umur yang sangat besar:</p>
      <table class="data">
        <tr><th>inti</th><th>energi alfa</th><th>waktu paruh</th></tr>
        <tr><td>polonium-212</td><td>${M.PO.E} MeV</td><td>sekitar ${sci(M.PO.half, 1)} s</td></tr>
        <tr><td>uranium-238</td><td>${M.UR.E} MeV</td><td>${M.UR.half.toExponential(2).replace(/e\+(\d+)/, ' × 10<sup>$1</sup>')} tahun</td></tr>
      </table>
      <p>Energi dua kali lipat, dan waktu paruh sekitar ${sci(M.ALPHA_RATIO, 0)} kali lebih pendek. Aturan Geiger–Nuttall, yang ditemukan dari data pada 1911 (log waktu paruh turun tajam saat energi alfa naik), menunggu 17 tahun untuk penjelasan ini.</p>
      <p>Penerowongan yang sama, dijalankan terbalik, adalah cara Matahari bersinar: proton di intinya tidak punya cukup energi untuk mendaki penghalang Coulomb satu sama lain, dan bergabung hanya dengan menerobosnya.</p>`,
    cam: { target: [ST.alpha + 0.3, 0.6, 0], az: 0, el: 4, dist: 28 }, lit: 'awave', look: {}, scene: 'alpha',
    fig: "Partikel alfa bocor melewati penghalang Coulomb",
  },
];

export const PLATES = {
  dens: { text: "Rapat probabilitas paket gelombang bebas: bergerak dengan laju klasik dan menyebar selama bergerak.", facts: s => { const t = M.freeT(s.c); return [['t', t.toFixed(1)], ['center', M.freeCenter(t).toFixed(1)], ['σ(t)', M.packetWidth(t, M.FREE.s).toFixed(2)]]; } },
  repart: { text: "Bagian real ψ: puncak-puncak gelombang di dalam paket. Puncak lebih pendek di depan, tempat komponen yang lebih cepat berkumpul.", facts: () => [['k₀', `${M.FREE.k0}`]] },
  speeds: { text: "Merah: pusat paket, bergerak dengan kecepatan grup ħk/m. Biru: satu puncak gelombang, bergerak dengan kecepatan fase ħk/2m, sehingga bergeser mundur melewati paket.", facts: () => [['group', 'ħk/m'], ['phase', 'ħk/2m']] },
  width: { text: "Lebar paket, yang bertambah menurut σ√(1 + (ħt/2mσ²)²).", facts: s => [['σ(t)', M.packetWidth(M.freeT(s.c), M.FREE.s).toFixed(2)], ["σ pada t = 0", `${M.FREE.s}`]] },
  above: { text: "Gelombang dengan energi dua kali tinggi anak tangga. Sebagian besar terus berjalan, lebih lambat (panjang gelombang lebih besar); sekitar 3% dipantulkan, dan tumpang tindihnya membuat |ψ|² beriak.", facts: () => [['R', M.SA.R.toFixed(4)], ['T', M.SA.T.toFixed(4)]] },
  below: { text: "Gelombang dengan energi setengah tinggi anak tangga. Semuanya dipantulkan, membentuk gelombang berdiri, tetapi ψ menjangkau ke dalam anak tangga sebagai ekor yang meluruh.", facts: () => [['R', '1'], ['inside', 'e^(−κx)']] },
  wall: { text: "Penghalang persegi panjang setinggi dua kali energi partikel, dengan lebar yang berubah-ubah.", facts: s => [["lebar a", M.barA(s.c).toFixed(2)], ['V₀/E', `${M.BAR.V0}`]] },
  wave: { text: "Keadaan hamburan stasioner, bagian realnya berputar menurut waktu: gelombang datang ditambah pantul di kiri, campuran yang meluruh di dalam, gelombang transmisi yang lebih kecil di kanan.", facts: s => { const S = M.barrier(M.barA(s.c)); return [["T = |t|²", S.T.toFixed(3)], ['R', S.R.toFixed(3)], ["R + T", (S.R + S.T).toFixed(3)]]; } },
  bdens: { text: "|ψ|²: beriak di kiri tempat gelombang datang dan pantul berinterferensi, turun melewati penghalang, datar di kanan tempat hanya satu gelombang yang merambat.", facts: s => [['beyond', M.barrier(M.barA(s.c)).T.toFixed(3)]] },
  tcurve: { text: "Transmisi eksak terhadap lebar penghalang, untuk E = V₀/2. Setiap penambahan satu satuan lebar memperkecilnya sekitar e^(−2κ).", facts: s => [['a', M.barA(s.c).toFixed(2)], ['T', M.barrier(M.barA(s.c)).T.toFixed(3)]] },
  surface: { text: "Permukaan penghantar: barisan atom, masing-masing berupa tonjolan pada rapat elektron.", facts: () => [["fungsi kerja", `≈ ${M.STM.phi} eV`]] },
  tip: { text: "Ujung logam yang tajam, berakhir pada satu atom, ditahan beberapa persepuluh nanometer di atas permukaan.", facts: () => [['κ', `${M.STM_K.toFixed(1)} nm⁻¹`]] },
  tunnel: { text: "Elektron menerobos celah hampa. Arus turun sebesar e^(−2κd): hampir sembilan kali lipat setiap 0.1 nm.", facts: () => [["per 0.1 nm", `× ${M.STM_GAIN.toFixed(1)}`]] },
  trace: { text: "Tinggi ujung saat umpan balik menjaga arus tetap konstan: profil atom-atom.", facts: s => [["ujung di", M.stmX(s.c).toFixed(2)]] },
  coulomb: { text: "Energi potensial partikel alfa: sumur dalam di dalam inti (gaya kuat) dan, di luar, penghalang Coulomb yang turun sebagai 1/r.", facts: () => [['outside', "V ∝ 1/r"]] },
  aenergy: { text: "Energi partikel alfa: di bawah puncak penghalang, sehingga secara klasik terperangkap.", facts: () => [['Po-212', `${M.PO.E} MeV`], ['U-238', `${M.UR.E} MeV`]] },
  awave: { text: "Gelombang partikel alfa, digambar secara skematis: berosilasi di dalam, meluruh melewati penghalang, keluar sebagai gelombang keluar yang kecil.", facts: () => [["lolos per pantulan", "e^(−2∫κ dr)"]] },
};
