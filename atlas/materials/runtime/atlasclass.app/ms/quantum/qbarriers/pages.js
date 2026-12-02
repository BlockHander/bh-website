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
    kicker: "Bab 4", title: "Serakan dan penerowongan", sub: "paket bebas, anak tangga dan sawar",
    body: `
      <p class="lede">Golekkan bola ke arah bukit yang terlalu tinggi baginya dan bola itu bergolek balik, setiap kali. Hantarkan elektron ke arah sawar tenaga yang terlalu tinggi baginya dan, kadang-kadang, ia ditemui di seberang. Tiada apa yang menolaknya melepasi; gelombangnya tidak pernah berhenti pada dinding itu.</p>
      <p>Rajah menunjukkan gelombang itu: tiba dari kiri, kebanyakannya dipantulkan, mereput secara eksponen di dalam sawar, dan keluar di sebelah kanan lebih kecil tetapi masih utuh. Peluang untuk melepasi ialah nisbah amplitud kuasa dua, iaitu <b>pekali penghantaran</b> <i>T</i>.</p>
      <p>Bab ini membincangkan zarah tak terikat: bagaimana paket bergerak dan merebak, apa yang dilakukan oleh anak tangga dalam keupayaan, bagaimana sawar diterowong, dan dua perkara yang dijelaskan oleh penerowongan: mikroskop yang melihat atom tunggal, dan pereputan nukleus berat.</p>`,
    cam: BAR_CAM, lit: 'wave', look: {}, scene: 'barrier',
    fig: "Gelombang melalui dinding",
  },
  {
    kicker: '4.1', title: "Zarah bebas", sub: "paket, halaju kumpulan dan perebakan",
    body: `
      <p class="lede">Dengan <i>V</i> = 0, keadaan pegun ialah gelombang satah <i>e</i><sup><i>i</i>(<i>kx</i> − ω<i>t</i>)</sup>, ω = ħ<i>k</i><sup>2</sup>/2<i>m</i>. Tiada satu pun yang boleh dinormalkan, maka tiada satu pun zarah sebenar. Zarah ialah <b>paket</b>, superposisi merentasi julat <i>k</i>:</p>
      <div class="eq">${tex(String.raw`\Psi(x,t) = \frac{1}{\sqrt{2\pi}}\int \phi(k)\,e^{i(kx - \hbar k^2 t/2m)}\,dk`)}</div>
      <p>Paket secara keseluruhan bergerak pada <b>halaju kumpulan</b> <i>d</i>ω/<i>dk</i> = ħ<i>k</i>/<i>m</i> = <i>p</i>/<i>m</i>, laju klasik. Puncaknya bergerak pada halaju fasa ω/<i>k</i>, separuh daripada itu, jadi puncak hanyut ke belakang melaluinya (titik biru berbanding merah).</p>
      <p>Oleh sebab setiap <i>k</i> bergerak dengan lajunya sendiri, paket itu merebak. Gaussian dengan lebar awal σ melebar sebagai</p>
      <div class="eq">${tex(String.raw`\sigma(t) = \sigma\sqrt{1 + \Big(\frac{\hbar t}{2m\sigma^2}\Big)^2}`)}</div>
      <p>menggandakan lebarnya dalam masa 2<i>m</i>σ<sup>2</sup>√3/ħ. Semakin sempit permulaannya, semakin luas julat momentumnya dan semakin cepat ia merebak: prinsip ketakpastian sedang bergerak.</p>
      <p><b>Contoh.</b> Elektron yang kedudukannya ditentukan hingga σ = ${M.EL.s} nm: 2<i>m</i>σ<sup>2</sup>/ħ = ${sci(M.EL_TSTAR)} s, sebahagian kecil femtosaat. Manik ${M.BALL.m * 1000} g yang kedudukannya ditentukan hingga 1 μm: ${sci(M.BALL_TSTAR)} s, kira-kira ${sci(M.BALL_TSTAR / M.YEAR, 0)} tahun, jadi objek harian kekal di tempatnya.</p>`,
    cam: { target: [ST.free - 0.4, -0.4, 0], az: 0, el: 4, dist: 28 }, lit: 'speeds', look: {}, scene: 'free',
    fig: "Paket bergerak dan merebak",
  },
  {
    kicker: '4.2', title: "Anak tangga keupayaan", sub: "pantulan di tempat bola akan melepasi",
    body: `
      <p class="lede">Zarah bertemu anak tangga: <i>V</i> = 0 untuk <i>x</i> &lt; 0, <i>V</i> = <i>V</i><sub>0</sub> untuk <i>x</i> &gt; 0. Tuliskan keadaan pegun sebagai gelombang tuju, gelombang pantulan dan gelombang terhantar, dan padankan ψ dan ψ′ pada anak tangga.</p>
      <p><b>Di atas anak tangga</b> (<i>E</i> &gt; <i>V</i><sub>0</sub>), nombor gelombang jatuh daripada <i>k</i><sub>1</sub> = √(2<i>mE</i>)/ħ kepada <i>k</i><sub>2</sub> = √(2<i>m</i>(<i>E</i> − <i>V</i><sub>0</sub>))/ħ, dan sebahagian gelombang dipantulkan:</p>
      <div class="eq">${tex(String.raw`R = \Big(\frac{k_1 - k_2}{k_1 + k_2}\Big)^2, \qquad T = 1 - R = \frac{4k_1k_2}{(k_1 + k_2)^2}`)}</div>
      <p>Zarah klasik yang bertenaga lebih daripada cukup akan sentiasa melepasi. Dengan <i>E</i> = 2<i>V</i><sub>0</sub>, <i>k</i><sub>2</sub>/<i>k</i><sub>1</sub> = 1/√2 dan <i>R</i> = ${M.STEP_R.toFixed(4)}: kira-kira 3% terpantul balik. Di tempat gelombang pantulan bertindih dengan gelombang tuju, |ψ|<sup>2</sup> beriak.</p>
      <p><b>Di bawah anak tangga</b> (<i>E</i> &lt; <i>V</i><sub>0</sub>), semuanya dipantulkan, <i>R</i> = 1, tetapi gelombang masih memasuki anak tangga sebagai <i>e</i><sup>−κ<i>x</i></sup> dengan κ = √(2<i>m</i>(<i>V</i><sub>0</sub> − <i>E</i>))/ħ. Bagi elektron 1 eV di bawah puncak, kedalaman penembusan ialah 1/κ = ${M.STEP_DEPTH.toFixed(3)} nm. Di hadapan anak tangga, gelombang tuju dan gelombang pantulan membentuk gelombang pegun.</p>
      <p><i>T</i> bukan |<i>t</i>|<sup>2</sup> di sini: ia ialah nisbah arus kebarangkalian, yang membawa laju, jadi <i>T</i> = (<i>k</i><sub>2</sub>/<i>k</i><sub>1</sub>)|<i>t</i>|<sup>2</sup>. Apabila bahagian seberang berkeupayaan sama, seperti pada sawar, lajunya sepadan dan <i>T</i> = |<i>t</i>|<sup>2</sup>.</p>`,
    cam: { target: [ST.step, -1.2, 0], az: 0, el: 4, dist: 29 }, lit: 'above', look: {}, scene: 'step',
    fig: "Di atas anak tangga, dan di bawahnya",
  },
  {
    kicker: '4.3', title: "Penerowongan", sub: "melalui sawar yang terlalu tinggi untuk didaki",
    body: `
      <p class="lede">Sekarang sawar dengan tinggi <i>V</i><sub>0</sub> dan lebar <i>a</i>, dengan <i>E</i> &lt; <i>V</i><sub>0</sub>. Di dalamnya ψ ialah campuran <i>e</i><sup>κ<i>x</i></sup> dan <i>e</i><sup>−κ<i>x</i></sup>, dan apa yang sampai ke dinding seberang menghasilkan gelombang terhantar. Pemadanan pada kedua-dua dinding memberi dengan tepat</p>
      <div class="eq">${tex(String.raw`T = \Big[1 + \frac{V_0^2\sinh^2(\kappa a)}{4E(V_0 - E)}\Big]^{-1} \approx \frac{16E(V_0 - E)}{V_0^2}\,e^{-2\kappa a}`)}</div>
      <p>penghampiran itu sah apabila κ<i>a</i> ≫ 1. Eksponen itulah segala-galanya: <i>T</i> jatuh sebanyak <i>e</i><sup>−2</sup> setiap kali sawar menebal satu kedalaman penembusan (lengkung di bawah rajah).</p>
      <p><b>Contoh.</b> Elektron dengan ${M.EB.E} eV bertemu sawar ${M.EB.V0} eV: κ = √(1 eV/(ħ<sup>2</sup>/2<i>m</i>)) = ${M.EB_K.toFixed(3)} nm<sup>−1</sup>.</p>
      <table class="data">
        <tr><th>lebar</th><th><i>T</i> tepat</th><th>penghampiran</th></tr>
        <tr><td>0.5 nm</td><td>${M.EB_T05.toFixed(4)}</td><td>${M.EB_APPROX05.toFixed(4)}</td></tr>
        <tr><td>1.0 nm</td><td>${sci(M.EB_T10)}</td><td></td></tr>
      </table>
      <p>Menggandakan lebar mengurangkan <i>T</i> dengan faktor kira-kira ${f(M.EB_T05 / M.EB_T10, 0)}. Proton di tempat yang sama mempunyai κ lebih besar sebanyak √(<i>m</i><sub>p</sub>/<i>m</i><sub>e</sub>) ≈ 43, dan <i>T</i> ≈ 10<sup>${Math.round(M.PROTON_LOG10)}</sup> untuk 0.5 nm: penerowongan berlaku pada zarah ringan dan sawar nipis.</p>
      <p>Tenaga kekal sepanjang proses: gelombang terhantar mempunyai tenaga yang sama dengan gelombang tuju, cuma kurang yang sampai. Penerowongan ialah perkara yang dilakukan oleh gelombang pada sawar.</p>`,
    cam: BAR_CAM, lit: 'tcurve', look: {}, scene: 'barrier',
    fig: "Sawar lebih tebal, eksponen lebih sedikit yang melepasi",
  },
  {
    kicker: '4.4', title: "Mikroskop penerowongan pengimbas", sub: "melihat atom dengan arus penerowongan",
    body: `
      <p class="lede">Pada 1981 Gerd Binnig dan Heinrich Rohrer, di IBM di Zürich, memegang hujung logam yang tajam beberapa persepuluh nanometer di atas permukaan konduktor dan menggunakan voltan kecil. Elektron menerowong merentasi jurang vakum, sawar setinggi kira-kira satu fungsi kerja, dan arus berubah sebagai <i>e</i><sup>−2κ<i>d</i></sup> dengan jurang <i>d</i>.</p>
      <p>Dengan fungsi kerja φ ≈ ${M.STM.phi} eV, κ = √(2<i>m</i>φ)/ħ = ${M.STM_K.toFixed(1)} nm<sup>−1</sup>, jadi</p>
      <div class="eq">${tex(String.raw`\frac{I(d - 0.1\ \text{nm})}{I(d)} = e^{2\kappa(0.1\ \text{nm})} = ${M.STM_GAIN.toFixed(1)}`)}</div>
      <p>Dekatkan hujung itu sebanyak 0.1 nm, kira-kira satu pertiga lebar atom, dan arus meningkat hampir sembilan kali ganda. Kepekaan itulah keseluruhan helahnya. Gelung suap balik menggerakkan hujung ke atas dan ke bawah untuk mengekalkan arus malar semasa mengimbas, dan ketinggian hujung, yang direkodkan baris demi baris, ialah peta permukaan atom demi atom (jejak merah).</p>
      <p>Oleh sebab hampir semua arus mengalir melalui satu atom di hujung paling hujung, resolusinya jauh lebih halus daripada hujung itu sendiri. Binnig dan Rohrer berkongsi Hadiah Nobel Fizik 1986 untuknya. Hujung itu juga boleh menolak atom tunggal: pada 1989 pasukan IBM mengeja “IBM” dengan 35 atom xenon.</p>`,
    cam: { target: [ST.stm, -0.6, 0], az: 0, el: 10, dist: 25 }, lit: 'trace', look: {}, scene: 'stm',
    fig: "Hujung yang merasai atom",
  },
  {
    kicker: '4.5', title: "Reputan alfa", sub: "Penjelasan Gamow",
    body: `
      <p class="lede">Zarah alfa (dua proton dan dua neutron) di dalam nukleus berat ditahan oleh daya kuat, telaga selebar beberapa femtometer. Di luar, nukleus yang tinggal menolaknya dengan daya Coulomb, yang menghasilkan sawar berbilang MeV lebih tinggi daripada tenaga alfa.</p>
      <p>Secara klasik alfa tidak mungkin keluar. Pada 1928 George Gamow, dan secara berasingan Ronald Gurney dan Edward Condon, menganggapnya sebagai gelombang yang melantun di dalam nukleus, dengan peluang kecil untuk menerowong keluar pada setiap lantunan. Peluangnya ialah <i>e</i><sup>−2γ</sup> dengan γ = ∫κ <i>dr</i> merentasi sawar, dan κ bergantung pada jauh mana tenaga berada di bawah puncak sawar.</p>
      <p>Perubahan kecil dalam tenaga mengubah ketebalan sawar, dan eksponen menukarkannya kepada perubahan besar dalam jangka hayat:</p>
      <table class="data">
        <tr><th>nukleus</th><th>tenaga alfa</th><th>separuh hayat</th></tr>
        <tr><td>polonium-212</td><td>${M.PO.E} MeV</td><td>kira-kira ${sci(M.PO.half, 1)} s</td></tr>
        <tr><td>uranium-238</td><td>${M.UR.E} MeV</td><td>${M.UR.half.toExponential(2).replace(/e\+(\d+)/, ' × 10<sup>$1</sup>')} tahun</td></tr>
      </table>
      <p>Tenaga dua kali ganda, dan separuh hayat kira-kira ${sci(M.ALPHA_RATIO, 0)} kali lebih pendek. Peraturan Geiger–Nuttall, yang ditemui daripada data pada 1911 (log separuh hayat jatuh dengan curam apabila tenaga alfa meningkat), telah menunggu 17 tahun untuk penjelasan ini.</p>
      <p>Penerowongan yang sama, secara songsang, ialah cara Matahari bersinar: proton di terasnya tidak mempunyai tenaga untuk mendaki sawar Coulomb antara satu sama lain, dan hanya bergabung dengan menerowong melaluinya.</p>`,
    cam: { target: [ST.alpha + 0.3, 0.6, 0], az: 0, el: 4, dist: 28 }, lit: 'awave', look: {}, scene: 'alpha',
    fig: "Alfa bocor melalui sawar Coulomb",
  },
];

export const PLATES = {
  dens: { text: "Ketumpatan kebarangkalian paket bebas: ia bergerak pada laju klasik dan merebak semasa bergerak.", facts: s => { const t = M.freeT(s.c); return [['t', t.toFixed(1)], ['center', M.freeCenter(t).toFixed(1)], ['σ(t)', M.packetWidth(t, M.FREE.s).toFixed(2)]]; } },
  repart: { text: "Bahagian nyata ψ: puncak di dalam paket. Puncaknya lebih pendek di hadapan, tempat komponen yang lebih laju berkumpul.", facts: () => [['k₀', `${M.FREE.k0}`]] },
  speeds: { text: "Merah: pusat paket, bergerak pada halaju kumpulan ħk/m. Biru: satu puncak, bergerak pada halaju fasa ħk/2m, jadi ia tergelincir ke belakang melalui paket.", facts: () => [['group', 'ħk/m'], ['phase', 'ħk/2m']] },
  width: { text: "Lebar paket, bertambah sebagai σ√(1 + (ħt/2mσ²)²).", facts: s => [['σ(t)', M.packetWidth(M.freeT(s.c), M.FREE.s).toFixed(2)], ["σ pada t = 0", `${M.FREE.s}`]] },
  above: { text: "Gelombang bertenaga dua kali tinggi anak tangga. Kebanyakannya diteruskan, dengan lebih perlahan (panjang gelombang lebih panjang); kira-kira 3% dipantulkan, dan pertindihan menjadikan |ψ|² beriak.", facts: () => [['R', M.SA.R.toFixed(4)], ['T', M.SA.T.toFixed(4)]] },
  below: { text: "Gelombang bertenaga separuh tinggi anak tangga. Semuanya dipantulkan, membentuk gelombang pegun, tetapi ψ menjangkau ke dalam anak tangga sebagai ekor yang mereput.", facts: () => [['R', '1'], ['inside', 'e^(−κx)']] },
  wall: { text: "Sawar segi empat tepat dua kali lebih tinggi daripada tenaga zarah, lebarnya disapu.", facts: s => [["lebar a", M.barA(s.c).toFixed(2)], ['V₀/E', `${M.BAR.V0}`]] },
  wave: { text: "Keadaan serakan pegun, bahagian nyatanya berputar mengikut masa: tuju ditambah pantulan di sebelah kiri, campuran mereput di dalam, gelombang terhantar yang lebih kecil di sebelah kanan.", facts: s => { const S = M.barrier(M.barA(s.c)); return [["T = |t|²", S.T.toFixed(3)], ['R', S.R.toFixed(3)], ["R + T", (S.R + S.T).toFixed(3)]]; } },
  bdens: { text: "|ψ|²: beriak di kiri tempat gelombang tuju dan pantulan berinterferens, jatuh melalui sawar, rata di kanan tempat hanya satu gelombang bergerak.", facts: s => [['beyond', M.barrier(M.barA(s.c)).T.toFixed(3)]] },
  tcurve: { text: "Penghantaran tepat melawan lebar sawar, untuk E = V₀/2. Setiap unit lebar yang ditambah mengurangkannya kira-kira e^(−2κ).", facts: s => [['a', M.barA(s.c).toFixed(2)], ['T', M.barrier(M.barA(s.c)).T.toFixed(3)]] },
  surface: { text: "Permukaan konduktor: satu baris atom, masing-masing satu bonjolan dalam ketumpatan elektron.", facts: () => [["fungsi kerja", `≈ ${M.STM.phi} eV`]] },
  tip: { text: "Hujung logam tajam, berakhir pada satu atom, dipegang beberapa persepuluh nanometer di atas permukaan.", facts: () => [['κ', `${M.STM_K.toFixed(1)} nm⁻¹`]] },
  tunnel: { text: "Elektron menerowong merentasi jurang vakum. Arus jatuh sebanyak e^(−2κd): hampir sembilan kali ganda bagi setiap 0.1 nm.", facts: () => [["setiap 0.1 nm", `× ${M.STM_GAIN.toFixed(1)}`]] },
  trace: { text: "Ketinggian hujung semasa suap balik mengekalkan arus malar: profil atom.", facts: s => [["hujung pada", M.stmX(s.c).toFixed(2)]] },
  coulomb: { text: "Tenaga keupayaan alfa: telaga dalam di dalam nukleus (daya kuat) dan, di luar, sawar Coulomb yang jatuh sebagai 1/r.", facts: () => [['outside', "V ∝ 1/r"]] },
  aenergy: { text: "Tenaga alfa: di bawah puncak sawar, jadi terperangkap secara klasik.", facts: () => [['Po-212', `${M.PO.E} MeV`], ['U-238', `${M.UR.E} MeV`]] },
  awave: { text: "Gelombang alfa, dilukis secara skema: berayun di dalam, mereput melalui sawar, keluar sebagai gelombang keluar yang kecil.", facts: () => [["terlepas setiap lantunan", "e^(−2∫κ dr)"]] },
};
