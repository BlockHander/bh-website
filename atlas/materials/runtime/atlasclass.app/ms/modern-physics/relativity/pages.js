// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 1) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const split = (x, n) => { let e = Math.floor(Math.log10(Math.abs(x))), m = x / 10 ** e; if (+Math.abs(m).toFixed(n) >= 10) { e++; m /= 10; } return [m.toFixed(n), e]; };
const sci = (x, n = 2) => { const [m, e] = split(x, n); return `${m.replace('-', '−')} × 10<sup>${e < 0 ? '−' : ''}${Math.abs(e)}</sup>`; };
const ts = (x, n = 2) => { const [m, e] = split(x, n); return `${m}\\times 10^{${e}}`; };
const us = x => (x * 1e6).toFixed(2);

export const PAGES = [
  {
    kicker: "Bab 1", title: "Masa dan panjang", sub: "apa yang jam dan pembaris bergerak lakukan",
    body: `
      <p class="lede">Dua jam dibina dengan cara yang sama: denyut cahaya melantun antara dua cermin, satu detik bagi setiap pergi balik. Satu pegun. Satu lagi melintas pada ${M.LC.beta}<i>c</i>. Apabila diperhatikan dari darat, denyut jam yang bergerak mempunyai jarak lebih jauh pada setiap detik, pada laju yang sama, jadi jam yang bergerak berjalan perlahan.</p>
      <p>Dalam rajah, apabila jam pegun telah berdetik ${M.LC.run / M.LC.P} kali, yang bergerak telah berdetik ${M.LC.run / M.LC_PM}. Tiada apa yang salah dengannya: mana-mana jam yang bergerak bersamanya, termasuk degupan jantung penumpang, menjadi perlahan dengan faktor yang sama, ${f(M.LC_G, 2)}.</p>
      <p>Bab ini bermula daripada dua postulat, dan mengikutinya kepada tiga keputusan yang pernah kelihatan mustahil: jam bergerak berjalan perlahan, objek bergerak lebih pendek, dan dua peristiwa pada masa yang sama bagi seorang pemerhati boleh berlaku pada masa yang berbeza bagi pemerhati lain.</p>`,
    cam: { target: [ST.clock + 0.8, 0.9, 0], az: 0, el: 6, dist: 34 }, lit: 'moveclock', look: {}, scene: 'clock',
    fig: "Jam cahaya pegun dan satu yang bergerak pada 0.6c",
  },
  {
    kicker: '1.1', title: "Dua postulat", sub: "hukum fizik, dan laju cahaya, sama bagi semua orang",
    body: `
      <p class="lede">Sebelum 1905, cahaya disangka gelombang dalam medium yang tidak kelihatan, <b>eter</b>, sebagaimana bunyi ialah gelombang dalam udara. Bumi bergerak melalui ruang pada kira-kira 30 km/s, jadi cahaya patut bergerak lebih laju atau lebih perlahan merentasi makmal bergantung pada arahnya, seperti bunyi dalam angin.</p>
      <p>Pada 1887 Michelson dan Morley menguji ini. Interferometer mereka membahagikan alur cahaya kepada dua lengan bersudut tepat dan menyatukannya semula menjadi corak pinggir cerah dan gelap. Memutar radas akan mengubah lengan yang menghadap angin eter, dan menganjakkan pinggir. Dengan kira-kira ${M.MM.L} m lintasan cahaya dalam setiap lengan:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\Delta N &\approx \frac{2L}{\lambda}\,\frac{v^2}{c^2} \\ &= \frac{2(${M.MM.L})}{${ts(M.MM.lam, 1)}}\,(10^{-8}) \\ &= ${M.MM_SHIFT.toFixed(2)}\ \text{fringe}\end{aligned}`)}</div>
      <p>Mereka melihat kurang daripada satu per dua puluh daripada itu: tiada angin eter langsung. Einstein menerima keputusan itu sebagai hukum dan membina teori atas dua <b>postulat</b>:</p>
      <ol>
        <li>Hukum fizik adalah sama dalam setiap <b>kerangka inersia</b>, iaitu bagi setiap pemerhati yang bergerak pada halaju malar. Tiada eksperimen boleh menentukan yang mana “benar-benar” pegun.</li>
        <li>Laju cahaya dalam vakum adalah sama, <i>c</i> = ${sci(M.C, 3)} m/s, dalam setiap kerangka inersia, walau apa pun gerakan sumbernya atau pemerhati.</li>
      </ol>
      <p>Yang kedua kedengaran tidak berbahaya, tetapi ia bermakna dua pemerhati yang bergerak relatif antara satu sama lain mengukur laju yang sama bagi kilatan cahaya yang sama. Oleh kerana laju ialah jarak per masa, mereka mesti tidak bersetuju tentang jarak dan masa. Bahagian lain bab ini mengira berapa banyak bezanya.</p>`,
    cam: { target: [ST.mm + 0.2, 0.4, 0], az: 0, el: 30, dist: 33 }, lit: 'interferometer', look: {}, scene: 'mm',
    fig: "Interferometer berputar; pinggir tidak beranjak",
  },
  {
    kicker: '1.2', title: "Pemanjangan masa", sub: "jam yang bergerak berjalan perlahan sebanyak γ",
    body: `
      <p class="lede">Dalam jam cahaya, cermin berjarak <i>L</i>. Dalam kerangka jam itu sendiri, satu detik mengambil Δ<i>t</i><sub>0</sub> = 2<i>L</i>/<i>c</i>. Ini ialah <b>masa wajar</b>: masa antara dua peristiwa yang diukur oleh jam yang hadir pada kedua-duanya.</p>
      <p>Dilihat dari darat, jam bergerak pada <i>v</i>, dan dalam separuh detik denyut naik sementara jam bergerak <i>v</i>Δ<i>t</i>/2. Denyut itu menyusuri pepenjuru segi tiga bersudut tegak, pada <i>c</i> menurut postulat kedua:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\left(\frac{c\,\Delta t}{2}\right)^2 &= L^2 + \left(\frac{v\,\Delta t}{2}\right)^2 \\ \Delta t &= \frac{\Delta t_0}{\sqrt{1 - v^2/c^2}} = \gamma\,\Delta t_0\end{aligned}`)}</div>
      <p>γ, <b>faktor Lorentz</b>, ialah 1 apabila pegun dan membesar tanpa had apabila <i>v</i> menghampiri <i>c</i>:</p>
      <table class="data">
        <tr><th><i>v</i>/<i>c</i></th>${M.GTAB.map(([b]) => `<td>${b}</td>`).join('')}</tr>
        <tr><th>γ</th>${M.GTAB.map(([, g]) => `<td>${f(g, g < 10 ? 3 : 1)}</td>`).join('')}</tr>
      </table>
      <p><b>Contoh.</b> Sebuah kapal bergerak pada ${M.EX1.beta}<i>c</i>, jadi γ = 1/√(1 − ${M.EX1.beta}<sup>2</sup>) = ${f(M.EX1_G, 2)}. Semasa ${f(M.EX1.ship, 2)} tahun berlalu pada jam kapal, ${f(M.EX1.ship, 2)} × ${f(M.EX1_G, 2)} = ${f(M.EX1_EARTH, 2)} tahun berlalu di Bumi.</p>
      <p>Kesannya simetri: setiap pemerhati mendapati jam yang lain perlahan. Itu bukan percanggahan, kerana membandingkan dua jam yang terpisah memerlukan peraturan tentang apa yang berlaku “pada masa yang sama” di sana, dan bahagian 1.5 menunjukkan bahawa pemerhati tidak bersetuju tentang perkara itu.</p>`,
    cam: { target: [ST.clock + 0.8, 0.9, 0], az: 0, el: 6, dist: 34 }, lit: 'path', look: {}, scene: 'clock',
    fig: "Denyut yang bergerak menyusuri pepenjuru lebih panjang",
  },
  {
    kicker: '1.3', title: "Muon: pemanjangan masa diukur", sub: "zarah yang hidup terlalu lama",
    body: `
      <p class="lede">Sinar kosmik yang menghentam puncak atmosfera menghasilkan <b>muon</b>, saudara elektron yang lebih berat. Muon yang pegun mereput dengan hayat min τ = ${f(M.MU.tau * 1e6, 3)} μs.</p>
      <p>Muon yang terhasil ${f(M.MU.H / 1000, 0)} km di atas pada ${M.MU.beta}<i>c</i> mengambil, menurut jam darat,</p>
      <div class="eq">${tex(String.raw`\begin{aligned}t &= \frac{${ts(M.MU.H, 2)}\ \text{m}}{(${M.MU.beta})(${ts(M.C, 3)}\ \text{m/s})} \\ &= ${us(M.MU_T)}\ \mu\text{s}\end{aligned}`)}</div>
      <p>untuk sampai ke darat: ${f(M.MU_LIVES, 1)} hayat. Tanpa pemanjangan masa, pecahan yang bertahan ialah <i>e</i><sup>−${f(M.MU_LIVES, 1)}</sup> = ${sci(M.MU_SURV0)}, pada dasarnya tiada. Sebenarnya ramai yang tiba. Jam muon itu sendiri berjalan perlahan sebanyak γ = ${f(M.MU_G, 1)}, jadi ia hanya mengalami</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\Delta t_0 &= \frac{t}{\gamma} = \frac{${us(M.MU_T)}\ \mu\text{s}}{${f(M.MU_G, 2)}} = ${us(M.MU_TP)}\ \mu\text{s} \\ e^{-\Delta t_0/\tau} &= ${M.MU_SURV.toFixed(3)}\end{aligned}`)}</div>
      <p>Kira-kira satu perlima bertahan. Dalam rajah, ${M.MU.n} muon mula turun. Di sebelah kiri, setiap satu hidup sepanjang hayatnya sendiri menurut jam darat; di sebelah kanan, γ kali lebih lama. ${M.MU_REACH} daripada ${M.MU.n} sampai ke darat.</p>
      <p>Frisch dan Smith melakukan eksperimen ini pada 1963, mengira muon di puncak Gunung Washington dan di aras laut. Jauh lebih banyak bertahan semasa turun daripada yang dibenarkan oleh hayat muon, dengan faktor yang diramalkan oleh pemanjangan masa. Pemecut zarah melihat perkara yang sama setiap hari: zarah tidak stabil yang laju hidup γ kali lebih lama.</p>`,
    cam: { target: [ST.muon - 0.6, 0.6, 0], az: 0, el: 4, dist: 37 }, lit: 'dilated', look: {}, scene: 'muon',
    fig: "Muon melalui 10 km udara, dengan dan tanpa pemanjangan masa",
  },
  {
    kicker: '1.4', title: "Pengecutan panjang", sub: "objek yang bergerak lebih pendek sepanjang gerakannya",
    body: `
      <p class="lede">Dari sudut pandangan muon, ia pegun dan darat meluru ke atas pada ${M.MU.beta}<i>c</i>. Ia hidup ${f(M.MU.tau * 1e6, 2)} μs yang biasa. Supaya ia tetap sampai ke darat, atmosfera mesti lebih nipis dalam kerangkanya: ${f(M.MU.H / 1000, 0)} km ÷ ${f(M.MU_G, 2)} = ${f(M.MU_LC, 0)} m, yang dilaluinya dalam ${us(M.MU_TP)} μs.</p>
      <p>Secara amnya, objek dengan <b>panjang wajar</b> <i>L</i><sub>0</sub>, panjangnya dalam kerangka tempat ia pegun, mempunyai panjang lebih pendek dalam kerangka tempat ia bergerak pada <i>v</i>:</p>
      <div class="eq">${tex(String.raw`L = \frac{L_0}{\gamma} = L_0\sqrt{1 - \frac{v^2}{c^2}}`)}</div>
      <p>Hanya panjang sepanjang gerakan yang mengecut. Panjang merentasinya adalah sama bagi kedua-dua pemerhati; jika tidak, kedua-duanya dapat mengetahui siapa yang bergerak, bercanggah dengan postulat pertama.</p>
      <p><b>Contoh.</b> Kapal sepanjang ${M.LEN.L0} m ketika pegun melintas pada ${M.EX4.beta}<i>c</i> (γ = ${f(M.gamma(M.EX4.beta), 3)}). Diukur dari darat, panjangnya ialah ${M.LEN.L0} × √(1 − ${M.EX4.beta}<sup>2</sup>) = ${f(M.EX4_L, 1)} m.</p>
      <p>Mengukur panjang objek bergerak bermakna menanda kedua-dua hujungnya pada masa yang sama. Dalam rajah, laju kapal meningkat hingga ${M.LEN.bmax}<i>c</i> dan kembali, dan panjangnya pada pembaris darat mengecut dan pulih mengikut γ.</p>`,
    cam: { target: [ST.rod + 0.2, -0.8, 0], az: 0, el: 6, dist: 32 }, lit: 'ship', look: {}, scene: 'rod',
    fig: "Kapal 100 m, mengecut sepanjang gerakannya",
  },
  {
    kicker: '1.5', title: "Kerelatifan keserentakan", sub: "“pada masa yang sama” bergantung pada kerangka",
    body: `
      <p class="lede">Kilat menyambar kedua-dua hujung kereta api yang bergerak. Pemerhati di darat yang berdiri di tengah melihat dua kilatan tiba bersama, dan kerana cahaya daripada setiap satu melalui jarak yang sama pada laju yang sama, menyimpulkan bahawa sambaran itu <b>serentak</b>.</p>
      <p>Penumpang di tengah kereta api bergerak ke arah kilatan hadapan dan menjauhi kilatan belakang. Dia bertemu kilatan hadapan dahulu. Dalam kerangkanya dia juga berada di tengah antara sambaran, dan cahaya daripada setiap satu bergerak pada <i>c</i>, jadi dia menyimpulkan, dengan sama betul, bahawa bahagian hadapan disambar dahulu.</p>
      <p>Kedua-duanya betul. Dua peristiwa di tempat berbeza yang serentak dalam satu kerangka tidak serentak dalam kerangka yang bergerak sepanjang garis yang menghubungkannya. Peristiwa di hadapan (arah kerangka itu bergerak) berlaku dahulu, lebih awal sebanyak</p>
      <div class="eq">${tex(String.raw`\Delta t' = \frac{\gamma\, v\, \Delta x}{c^2}`)}</div>
      <p>dengan Δ<i>x</i> ialah jarak antara peristiwa dalam kerangka tempat ia serentak.</p>
      <p><b>Contoh.</b> Sambaran berjarak ${M.EX5.L} m di darat dan kereta api bergerak pada ${M.EX5.beta}<i>c</i> (γ = ${f(M.EX5_G, 2)}). Dalam kerangka kereta api, sambaran hadapan berlaku dahulu sebanyak</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\Delta t' &= \frac{(${f(M.EX5_G, 2)})(${M.EX5.beta}c)(${M.EX5.L}\ \text{m})}{c^2} \\ &= ${f(M.EX5_DT * 1e6, 3)}\ \mu\text{s}\end{aligned}`)}</div>
      <p>Inilah yang menyelesaikan teka-teki bahagian 1.2. Dakwaan setiap pemerhati bahawa jam yang lain berjalan perlahan bergantung pada pembacaan dua jam “pada masa yang sama”, dan mereka tidak bersetuju tentang saat yang mana satu.</p>`,
    cam: { target: [ST.train + 0.8, 0.0, 0], az: 0, el: 8, dist: 36 }, lit: 'flashes', look: {}, scene: 'train',
    fig: "Serentak bagi darat, tidak bagi kereta api",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
export const PLATES = {
  restclock: { text: "Jam cahaya pegun: denyut cahaya melantun antara dua cermin. Setiap pergi balik ialah satu detik, bermasa wajar 2L/c.", facts: s => [["detik dalam gelung ini", `${M.restTicks(M.phase(s.c, M.LC.run))}`], ["detik, dalam rajah", `${f(M.LC.P, 1)} s`]] },
  moveclock: { text: "Jam yang sama bergerak pada 0.6c. Dilihat dari darat, denyutnya menyusuri pepenjuru lebih panjang pada laju yang sama, jadi setiap detik mengambil γ kali lebih lama.", facts: s => [['γ', f(M.LC_G, 2)], ["detik, dalam rajah", `${f(M.LC_PM, 1)} s`], ["detik dalam gelung ini", `${M.moveTicks(M.phase(s.c, M.LC.run))}`]] },
  path: { text: "Lintasan denyut yang bergerak, seperti dilihat dari darat. Separuh detik ialah segi tiga bersudut tegak: L ke atas, vΔt/2 ke sisi, cΔt/2 pada pepenjuru.", facts: () => [['v', `${M.LC.beta}c`], ["Δt/Δt₀ = γ", f(M.LC_G, 2)]] },
  interferometer: { text: "Interferometer Michelson dan Morley (1887) di atas papak batu yang terapung dalam merkuri, supaya ia boleh diputar dengan lancar sambil memerhatikan pinggir.", facts: s => [['turned', `${M.mmAngle(s.c).toFixed(0)}°`], ["lintasan cahaya setiap lengan", `kira-kira ${M.MM.L} m`]] },
  wind: { text: "Halaju orbit Bumi. Jika cahaya bergerak melalui eter, ini akan menjadi angin eter merentasi radas.", facts: () => [['v', "30 km/s"], ['(v/c)²', '10⁻⁸']] },
  fringes: { text: "Anjakan pinggir yang akan diberikan oleh angin eter apabila radas diputar (kelabu), dan apa yang dilihat (merah): tiada.", facts: s => [["dijangka, puncak ke puncak", `${M.MM_SHIFT.toFixed(2)} fringe`], ['observed', "di bawah 0.02"], ['angle', `${M.mmAngle(s.c).toFixed(0)}°`]] },
  classic: { text: "Jika masa tidak memanjang, setiap muon akan hidup kira-kira 2.2 μs menurut jam darat dan bergerak hanya kira-kira 660 m: hampir tiada yang sampai ke darat.", facts: s => [['left', `${M.muLeft(M.muT(s.c), false)} of ${M.MU.n}`], ["jarak perjalanan satu hayat", `${f(M.MU_RANGE, 0)} m`]] },
  dilated: { text: "Apa yang diukur: jam setiap muon berjalan perlahan sebanyak γ ≈ 10, jadi dalam kerangka darat ia hidup sepuluh kali lebih lama dan kira-kira satu perlima sampai ke darat.", facts: s => [['left', `${M.muLeft(M.muT(s.c), true)} of ${M.MU.n}`], ['γ', f(M.MU_G, 2)], ["dijangka tiba", `${(M.MU_SURV * 100).toFixed(1)}%`]] },
  ship: { text: "Kapal berpanjang rehat 100 m, seperti diukur oleh darat: lebih pendek sepanjang gerakannya sebanyak 1/γ, tidak berubah merentasinya.", facts: s => { const b = M.lenBeta(s.c); return [['v', `${b.toFixed(2)}c`], ['γ', f(M.gamma(b), 3)], ['length', `${M.lenL(b).toFixed(1)} m`]]; } },
  restlen: { text: "Panjang wajar kapal: panjangnya dalam kerangka tempat ia pegun. Setiap pemerhati lain mengukurnya lebih pendek.", facts: () => [['L₀', `${M.LEN.L0} m`]] },
  gamma: { text: "Faktor Lorentz γ = 1/√(1 − v²/c²). Di bawah kira-kira 0.1c ia berada dalam lingkungan setengah peratus daripada 1, sebab itu kehidupan seharian tidak pernah menunjukkan kesan ini.", facts: s => { const b = M.lenBeta(s.c); return [['v/c', b.toFixed(2)], ['γ', f(M.gamma(b), 3)]]; } },
  ground: { text: "Pemerhati yang berdiri di darat di tengah antara tempat kilat menyambar. Kedua-dua kilatan sampai kepadanya bersama, jadi baginya sambaran itu serentak.", facts: () => [["kilatan tiba", `kedua-duanya ${f(M.TR_MID, 2)} s kemudian (rajah)`]] },
  train: { text: "Kereta api dan penumpang di tengahnya, bergerak ke kanan pada 0.6c. Dia bertemu kilatan hadapan sebelum kilatan belakang mengejarnya.", facts: () => [["kilatan hadapan selepas", `${f(M.TR_FRONT, 2)} s (rajah)`], ["kilatan belakang selepas", `${f(M.TR_BACK, 2)} s (rajah)`]] },
  flashes: { text: "Cahaya daripada setiap sambaran, bergerak pada c dalam setiap kerangka. Bagi kereta api, sambaran hadapan berlaku dahulu.", facts: () => [["Δt′ dalam contoh", `${f(M.EX5_DT * 1e6, 3)} μs`]] },
};
