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
    kicker: "Bab 1", title: "Waktu dan panjang", sub: "apa yang dilakukan jam dan penggaris yang bergerak",
    body: `
      <p class="lede">Dua jam dibuat dengan cara yang sama: sebuah pulsa cahaya yang memantul di antara dua cermin, satu detak untuk setiap pulang-pergi. Satu jam diam. Jam lainnya melaju melewatinya dengan laju ${M.LC.beta}<i>c</i>. Diamati dari darat, pulsa pada jam yang bergerak menempuh jarak lebih jauh pada setiap detak, dengan kelajuan yang sama, sehingga jam yang bergerak berjalan lebih lambat.</p>
      <p>Pada gambar, saat jam yang diam telah berdetak ${M.LC.run / M.LC.P} kali, jam yang bergerak baru berdetak ${M.LC.run / M.LC_PM} kali. Tidak ada yang salah dengannya: setiap jam yang bergerak bersamanya, termasuk detak jantung seorang penumpang, melambat dengan faktor yang sama, ${f(M.LC_G, 2)}.</p>
      <p>Bab ini dimulai dari dua postulat, lalu mengikutinya hingga tiga hasil yang dahulu tampak mustahil: jam yang bergerak berjalan lambat, benda yang bergerak lebih pendek, dan dua peristiwa yang terjadi bersamaan bagi satu pengamat dapat terjadi pada waktu berbeda bagi pengamat lain.</p>`,
    cam: { target: [ST.clock + 0.8, 0.9, 0], az: 0, el: 6, dist: 34 }, lit: 'moveclock', look: {}, scene: 'clock',
    fig: "Jam cahaya yang diam dan satu lagi yang bergerak dengan laju 0.6c",
  },
  {
    kicker: '1.1', title: "Dua postulat", sub: "hukum fisika, dan laju cahaya, sama bagi semua orang",
    body: `
      <p class="lede">Sebelum 1905, cahaya dianggap gelombang dalam medium yang tak terlihat, yaitu <b>eter</b>, seperti bunyi adalah gelombang dalam udara. Bumi bergerak melalui ruang dengan laju sekitar 30 km/s, sehingga cahaya semestinya bergerak lebih cepat atau lebih lambat melintasi laboratorium bergantung pada arahnya, seperti bunyi dalam angin.</p>
      <p>Pada 1887 Michelson dan Morley menguji hal ini. Interferometer mereka membelah berkas cahaya menjadi dua lengan yang saling tegak lurus lalu menyatukannya kembali menjadi pola pita terang dan gelap. Memutar alat akan mengubah lengan mana yang menghadap angin eter, dan menggeser pita-pita itu. Dengan lintasan cahaya sekitar ${M.MM.L} m pada setiap lengan:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\Delta N &\approx \frac{2L}{\lambda}\,\frac{v^2}{c^2} \\ &= \frac{2(${M.MM.L})}{${ts(M.MM.lam, 1)}}\,(10^{-8}) \\ &= ${M.MM_SHIFT.toFixed(2)}\ \text{fringe}\end{aligned}`)}</div>
      <p>Mereka melihat kurang dari seperdua puluh dari itu: sama sekali tidak ada angin eter. Einstein menjadikan hasil itu sebuah hukum dan membangun teori di atas dua <b>postulat</b>:</p>
      <ol>
        <li>Hukum fisika sama di setiap <b>kerangka acuan inersia</b>, yaitu bagi setiap pengamat yang bergerak dengan kecepatan tetap. Tidak ada eksperimen yang dapat memberi tahu mana yang "benar-benar" diam.</li>
        <li>Laju cahaya dalam ruang hampa sama, <i>c</i> = ${sci(M.C, 3)} m/s, di setiap kerangka acuan inersia, apa pun gerak sumbernya atau pengamatnya.</li>
      </ol>
      <p>Yang kedua terdengar tidak berbahaya, tetapi artinya dua pengamat yang bergerak relatif satu sama lain mengukur laju yang sama untuk kilatan cahaya yang sama. Karena laju adalah jarak dibagi waktu, keduanya harus berbeda pendapat tentang jarak dan waktu. Sisa bab ini menghitung seberapa besar bedanya.</p>`,
    cam: { target: [ST.mm + 0.2, 0.4, 0], az: 0, el: 30, dist: 33 }, lit: 'interferometer', look: {}, scene: 'mm',
    fig: "Interferometer berputar; pita-pita tidak bergeser",
  },
  {
    kicker: '1.2', title: "Dilatasi waktu", sub: "jam yang bergerak berjalan lambat sebesar γ",
    body: `
      <p class="lede">Pada jam cahaya, kedua cermin berjarak <i>L</i>. Dalam kerangka acuan jam itu sendiri, satu detak memerlukan Δ<i>t</i><sub>0</sub> = 2<i>L</i>/<i>c</i>. Inilah <b>waktu wajar</b>: selang waktu antara dua peristiwa yang diukur oleh jam yang hadir pada keduanya.</p>
      <p>Dilihat dari darat, jam bergerak dengan laju <i>v</i>, dan dalam setengah detak pulsa naik sementara jam bergerak sejauh <i>v</i>Δ<i>t</i>/2. Pulsa menempuh diagonal sebuah segitiga siku-siku, dengan laju <i>c</i> menurut postulat kedua:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\left(\frac{c\,\Delta t}{2}\right)^2 &= L^2 + \left(\frac{v\,\Delta t}{2}\right)^2 \\ \Delta t &= \frac{\Delta t_0}{\sqrt{1 - v^2/c^2}} = \gamma\,\Delta t_0\end{aligned}`)}</div>
      <p>γ, yaitu <b>faktor Lorentz</b>, bernilai 1 saat diam dan bertambah tanpa batas saat <i>v</i> mendekati <i>c</i>:</p>
      <table class="data">
        <tr><th><i>v</i>/<i>c</i></th>${M.GTAB.map(([b]) => `<td>${b}</td>`).join('')}</tr>
        <tr><th>γ</th>${M.GTAB.map(([, g]) => `<td>${f(g, g < 10 ? 3 : 1)}</td>`).join('')}</tr>
      </table>
      <p><b>Contoh.</b> Sebuah kapal melaju dengan ${M.EX1.beta}<i>c</i>, sehingga γ = 1/√(1 − ${M.EX1.beta}<sup>2</sup>) = ${f(M.EX1_G, 2)}. Ketika ${f(M.EX1.ship, 2)} tahun berlalu pada jam kapal, ${f(M.EX1.ship, 2)} × ${f(M.EX1_G, 2)} = ${f(M.EX1_EARTH, 2)} tahun berlalu di Bumi.</p>
      <p>Efek ini simetris: setiap pengamat mendapati jam pengamat lain berjalan lambat. Itu bukan kontradiksi, karena membandingkan dua jam yang terpisah memerlukan aturan tentang apa yang terjadi "pada saat yang sama" di sana, dan subbab 1.5 menunjukkan bahwa para pengamat berbeda pendapat tepat tentang hal itu.</p>`,
    cam: { target: [ST.clock + 0.8, 0.9, 0], az: 0, el: 6, dist: 34 }, lit: 'path', look: {}, scene: 'clock',
    fig: "Pulsa yang bergerak menempuh diagonal yang lebih panjang",
  },
  {
    kicker: '1.3', title: "Muon: dilatasi waktu yang terukur", sub: "partikel yang hidup terlalu lama",
    body: `
      <p class="lede">Sinar kosmik yang menghantam bagian atas atmosfer menghasilkan <b>muon</b>, kerabat elektron yang lebih berat. Muon yang diam meluruh dengan umur rata-rata τ = ${f(M.MU.tau * 1e6, 3)} μs.</p>
      <p>Muon yang dihasilkan pada ketinggian ${f(M.MU.H / 1000, 0)} km dengan laju ${M.MU.beta}<i>c</i> memerlukan, menurut jam di darat,</p>
      <div class="eq">${tex(String.raw`\begin{aligned}t &= \frac{${ts(M.MU.H, 2)}\ \text{m}}{(${M.MU.beta})(${ts(M.C, 3)}\ \text{m/s})} \\ &= ${us(M.MU_T)}\ \mu\text{s}\end{aligned}`)}</div>
      <p>untuk mencapai tanah: ${f(M.MU_LIVES, 1)} umur. Tanpa dilatasi waktu, pecahan yang bertahan adalah <i>e</i><sup>−${f(M.MU_LIVES, 1)}</sup> = ${sci(M.MU_SURV0)}, pada dasarnya tidak ada. Kenyataannya banyak yang tiba. Jam muon sendiri berjalan lambat sebesar γ = ${f(M.MU_G, 1)}, sehingga ia hanya mengalami</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\Delta t_0 &= \frac{t}{\gamma} = \frac{${us(M.MU_T)}\ \mu\text{s}}{${f(M.MU_G, 2)}} = ${us(M.MU_TP)}\ \mu\text{s} \\ e^{-\Delta t_0/\tau} &= ${M.MU_SURV.toFixed(3)}\end{aligned}`)}</div>
      <p>Sekitar seperlima bertahan. Pada gambar, ${M.MU.n} muon mulai turun. Di kiri, masing-masing hidup selama umurnya menurut jam di darat; di kanan, γ kali lebih lama. ${M.MU_REACH} dari ${M.MU.n} mencapai tanah.</p>
      <p>Frisch dan Smith melakukan eksperimen ini pada 1963, dengan menghitung muon di puncak Gunung Washington dan di permukaan laut. Jauh lebih banyak muon yang bertahan dalam penurunan itu daripada yang diizinkan oleh umurnya, sebesar faktor yang diprediksi dilatasi waktu. Akselerator partikel melihat hal yang sama setiap hari: partikel tak stabil yang cepat hidup γ kali lebih lama.</p>`,
    cam: { target: [ST.muon - 0.6, 0.6, 0], az: 0, el: 4, dist: 37 }, lit: 'dilated', look: {}, scene: 'muon',
    fig: "Muon melewati 10 km udara, dengan dan tanpa dilatasi waktu",
  },
  {
    kicker: '1.4', title: "Kontraksi panjang", sub: "benda yang bergerak lebih pendek searah geraknya",
    body: `
      <p class="lede">Dari sudut pandang muon, ia diam dan tanah menyongsong ke atas dengan laju ${M.MU.beta}<i>c</i>. Ia hidup selama ${f(M.MU.tau * 1e6, 2)} μs seperti biasa. Agar tetap dapat mencapai tanah, atmosfer harus lebih tipis dalam kerangka acuannya: ${f(M.MU.H / 1000, 0)} km ÷ ${f(M.MU_G, 2)} = ${f(M.MU_LC, 0)} m, yang ditempuhnya dalam ${us(M.MU_TP)} μs.</p>
      <p>Secara umum, benda dengan <b>panjang wajar</b> <i>L</i><sub>0</sub>, yaitu panjangnya dalam kerangka acuan tempat ia diam, memiliki panjang yang lebih pendek dalam kerangka acuan tempat ia bergerak dengan laju <i>v</i>:</p>
      <div class="eq">${tex(String.raw`L = \frac{L_0}{\gamma} = L_0\sqrt{1 - \frac{v^2}{c^2}}`)}</div>
      <p>Hanya panjang searah gerak yang mengalami kontraksi. Panjang yang tegak lurus pada gerak sama bagi kedua pengamat; jika tidak, keduanya dapat mengetahui siapa yang bergerak, yang bertentangan dengan postulat pertama.</p>
      <p><b>Contoh.</b> Sebuah kapal sepanjang ${M.LEN.L0} m saat diam melintas dengan laju ${M.EX4.beta}<i>c</i> (γ = ${f(M.gamma(M.EX4.beta), 3)}). Diukur dari darat, panjangnya ${M.LEN.L0} × √(1 − ${M.EX4.beta}<sup>2</sup>) = ${f(M.EX4_L, 1)} m.</p>
      <p>Mengukur panjang benda yang bergerak berarti menandai kedua ujungnya pada saat yang sama. Pada gambar, laju kapal naik hingga ${M.LEN.bmax}<i>c</i> lalu turun kembali, dan panjangnya pada penggaris di darat menyusut lalu pulih mengikuti γ.</p>`,
    cam: { target: [ST.rod + 0.2, -0.8, 0], az: 0, el: 6, dist: 32 }, lit: 'ship', look: {}, scene: 'rod',
    fig: "Kapal 100 m, memendek searah geraknya",
  },
  {
    kicker: '1.5', title: "Relativitas kesimultanan", sub: "\"pada saat yang sama\" bergantung pada kerangka acuan",
    body: `
      <p class="lede">Petir menyambar kedua ujung sebuah kereta yang bergerak. Pengamat di darat yang berdiri di tengah melihat kedua kilatan tiba bersamaan, dan karena cahaya dari masing-masing menempuh jarak yang sama dengan laju yang sama, ia menyimpulkan bahwa kedua sambaran itu <b>simultan</b>.</p>
      <p>Seorang penumpang di tengah kereta bergerak menuju kilatan depan dan menjauhi kilatan belakang. Ia menerima kilatan depan lebih dulu. Dalam kerangka acuannya, ia juga berada di tengah antara kedua sambaran, dan cahaya dari masing-masing bergerak dengan <i>c</i>, sehingga ia menyimpulkan, sama benarnya, bahwa bagian depan tersambar lebih dulu.</p>
      <p>Keduanya benar. Dua peristiwa di tempat berbeda yang simultan dalam satu kerangka acuan tidak simultan dalam kerangka acuan yang bergerak sepanjang garis yang menghubungkan keduanya. Peristiwa di depan (yang dituju kerangka acuan itu) terjadi lebih dulu, lebih awal sebesar</p>
      <div class="eq">${tex(String.raw`\Delta t' = \frac{\gamma\, v\, \Delta x}{c^2}`)}</div>
      <p>dengan Δ<i>x</i> adalah jarak antara kedua peristiwa dalam kerangka acuan tempat keduanya simultan.</p>
      <p><b>Contoh.</b> Kedua sambaran berjarak ${M.EX5.L} m di darat dan kereta bergerak dengan laju ${M.EX5.beta}<i>c</i> (γ = ${f(M.EX5_G, 2)}). Dalam kerangka acuan kereta, sambaran depan terjadi lebih dulu sebesar</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\Delta t' &= \frac{(${f(M.EX5_G, 2)})(${M.EX5.beta}c)(${M.EX5.L}\ \text{m})}{c^2} \\ &= ${f(M.EX5_DT * 1e6, 3)}\ \mu\text{s}\end{aligned}`)}</div>
      <p>Inilah yang menjawab teka-teki di subbab 1.2. Klaim setiap pengamat bahwa jam pengamat lain berjalan lambat bergantung pada pembacaan dua jam "pada saat yang sama", dan keduanya berbeda pendapat tentang saat mana itu.</p>`,
    cam: { target: [ST.train + 0.8, 0.0, 0], az: 0, el: 8, dist: 36 }, lit: 'flashes', look: {}, scene: 'train',
    fig: "Simultan bagi darat, tidak bagi kereta",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
export const PLATES = {
  restclock: { text: "Jam cahaya yang diam: pulsa cahaya yang memantul di antara dua cermin. Setiap pulang-pergi adalah satu detak, dengan waktu wajar 2L/c.", facts: s => [["detak pada putaran ini", `${M.restTicks(M.phase(s.c, M.LC.run))}`], ["detak, pada gambar", `${f(M.LC.P, 1)} s`]] },
  moveclock: { text: "Jam yang sama yang bergerak dengan laju 0.6c. Dilihat dari darat, pulsanya menempuh diagonal yang lebih panjang dengan laju yang sama, sehingga setiap detak berlangsung γ kali lebih lama.", facts: s => [['γ', f(M.LC_G, 2)], ["detak, pada gambar", `${f(M.LC_PM, 1)} s`], ["detak pada putaran ini", `${M.moveTicks(M.phase(s.c, M.LC.run))}`]] },
  path: { text: "Lintasan pulsa yang bergerak, seperti yang dilihat dari darat. Setengah detak adalah segitiga siku-siku: L ke atas, vΔt/2 ke samping, cΔt/2 pada diagonal.", facts: () => [['v', `${M.LC.beta}c`], ["Δt/Δt₀ = γ", f(M.LC_G, 2)]] },
  interferometer: { text: "Interferometer Michelson dan Morley (1887) pada lempeng batu yang mengapung di raksa, sehingga dapat diputar dengan mulus sambil mengamati pita-pita interferensi.", facts: s => [['turned', `${M.mmAngle(s.c).toFixed(0)}°`], ["lintasan cahaya per lengan", `sekitar ${M.MM.L} m`]] },
  wind: { text: "Kecepatan orbit Bumi. Jika cahaya merambat melalui eter, ini akan menjadi angin eter yang melintasi alat.", facts: () => [['v', "30 km/s"], ['(v/c)²', '10⁻⁸']] },
  fringes: { text: "Pergeseran pita yang akan diberikan angin eter saat alat diputar (abu-abu), dan yang teramati (merah): tidak ada.", facts: s => [["diharapkan, puncak ke puncak", `${M.MM_SHIFT.toFixed(2)} fringe`], ['observed', "di bawah 0.02"], ['angle', `${M.mmAngle(s.c).toFixed(0)}°`]] },
  classic: { text: "Jika waktu tidak melambat, setiap muon akan hidup sekitar 2.2 μs menurut jam di darat dan hanya menempuh sekitar 660 m: hampir tidak ada yang mencapai tanah.", facts: s => [['left', `${M.muLeft(M.muT(s.c), false)} of ${M.MU.n}`], ["jarak tempuh satu umur", `${f(M.MU_RANGE, 0)} m`]] },
  dilated: { text: "Yang terukur: jam setiap muon berjalan lambat sebesar γ ≈ 10, sehingga dalam kerangka acuan darat ia hidup sepuluh kali lebih lama dan sekitar seperlima mencapai tanah.", facts: s => [['left', `${M.muLeft(M.muT(s.c), true)} of ${M.MU.n}`], ['γ', f(M.MU_G, 2)], ["diharapkan tiba", `${(M.MU_SURV * 100).toFixed(1)}%`]] },
  ship: { text: "Sebuah kapal dengan panjang diam 100 m, seperti yang diukur dari darat: memendek searah geraknya sebesar 1/γ, tidak berubah pada arah yang tegak lurus.", facts: s => { const b = M.lenBeta(s.c); return [['v', `${b.toFixed(2)}c`], ['γ', f(M.gamma(b), 3)], ['length', `${M.lenL(b).toFixed(1)} m`]]; } },
  restlen: { text: "Panjang wajar kapal: panjangnya dalam kerangka acuan tempat ia diam. Setiap pengamat lain mengukurnya lebih pendek.", facts: () => [['L₀', `${M.LEN.L0} m`]] },
  gamma: { text: "Faktor Lorentz γ = 1/√(1 − v²/c²). Di bawah sekitar 0.1c nilainya berbeda kurang dari setengah persen dari 1, itulah sebabnya kehidupan sehari-hari tidak pernah memperlihatkan efek ini.", facts: s => { const b = M.lenBeta(s.c); return [['v/c', b.toFixed(2)], ['γ', f(M.gamma(b), 3)]]; } },
  ground: { text: "Pengamat yang berdiri di darat tepat di tengah antara tempat petir menyambar. Kedua kilatan sampai kepadanya bersamaan, sehingga baginya kedua sambaran itu simultan.", facts: () => [["kilatan tiba", `keduanya ${f(M.TR_MID, 2)} s kemudian (gambar)`]] },
  train: { text: "Kereta dan seorang penumpang di tengahnya, bergerak ke kanan dengan laju 0.6c. Ia menabrak kilatan depan sebelum kilatan belakang menyusul.", facts: () => [["kilatan depan setelah", `${f(M.TR_FRONT, 2)} s (gambar)`], ["kilatan belakang setelah", `${f(M.TR_BACK, 2)} s (gambar)`]] },
  flashes: { text: "Cahaya dari setiap sambaran, merambat dengan laju c di setiap kerangka acuan. Bagi kereta, sambaran depan terjadi lebih dulu.", facts: () => [["Δt′ pada contoh", `${f(M.EX5_DT * 1e6, 3)} μs`]] },
};
