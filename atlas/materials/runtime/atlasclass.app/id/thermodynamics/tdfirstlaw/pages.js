// The chapter, page by page (engineering thermodynamics, chapter 3: energy and the first law for closed systems): text
// on the left, and for the figure on the right the camera, the one lit thing and what is shown. Every number comes
// from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 1) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const P = M.PIST, A = M.AIR, [P0, P1, P13] = M.POLY;

export const PAGES = [
  {
    kicker: "Bab 3", title: "Energi dan hukum pertama", sub: "kalor, kerja, dan sistem tertutup",
    body: `
      <p class="lede">Energi tidak dapat diciptakan atau dimusnahkan, hanya dipindahkan dan diubah bentuknya. Bagi sebuah sistem, itu berarti satu pembukuan: energi apa pun yang masuk, dikurangi yang keluar, adalah yang diperoleh sistem. Itulah <b>hukum pertama termodinamika</b>.</p>
      <p>Di dalam silinder, ${f(P.m, 3)} kg udara dipanaskan dari ${P.T1} K sampai ${P.T2} K di bawah piston berbeban yang menahannya pada ${P.P} kPa. Sebanyak ${f(M.Q12, 1)} kJ kalor masuk. ${f(M.DU12, 1)} kJ di antaranya tinggal, sebagai molekul yang lebih cepat: energi dalam udara naik. Sisa ${f(M.W12, 1)} kJ keluar lagi sebagai kerja, mengangkat piston. Pada diagram <i>P</i>–<i>V</i>, kerja itu adalah luas di bawah lintasan.</p>
      <p>Bab ini membangun pembukuan untuk <b>sistem tertutup</b> (massa tetap): bentuk-bentuk energi, dua cara energi melintasi batas, cara menghitung kerja batas, dan kalor jenis yang mengubah perubahan suhu menjadi perubahan energi.</p>`,
    cam: { target: [ST.piston - 0.6, -0.2, 0], az: 4, el: 6, dist: 42 }, lit: 'bars', look: {}, scene: 'piston',
    fig: "Kalor masuk, kerja keluar, energi tersimpan",
  },
  {
    kicker: '3.1', title: "Bentuk-bentuk energi", sub: "kinetik, potensial, dan dalam",
    body: `
      <p class="lede">Energi total <i>E</i> sebuah sistem memiliki bagian yang dapat kita lihat, yaitu gerak dan ketinggian sistem secara keseluruhan, dan bagian yang tidak dapat kita lihat, yaitu energi molekul-molekulnya:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}E &= U + KE + PE \\ &= U + \frac{mV^2}{2} + mgz\end{aligned}`)}</div>
      <p><b>Energi dalam</b> <i>U</i> adalah jumlah semua bentuk mikroskopis: translasi, rotasi, dan vibrasi molekul (energi sensibel), gaya antarmolekul yang diatasi oleh perubahan fase (energi laten), serta ikatan kimia dan inti. Per satuan massa, <i>e</i> = <i>u</i> + <i>V</i>²/2 + <i>gz</i>. (Dalam buku ini <i>V</i> adalah kecepatan pada suku energi kinetik dan volume di tempat lain; konteks menunjukkan yang mana.)</p>
      <p><b>Contoh.</b> Bandingkan tiga perubahan pada ${f(M.FORM.m, 1)} kg air:</p>
      <ul><li>mempercepatnya sampai ${M.FORM.V} m/s: KE = ½(${M.FORM.m})(${M.FORM.V})² = ${f(M.KE * 1000, 0)} J = ${f(M.KE, 2)} kJ;</li>
      <li>mengangkatnya ${M.FORM.z} m: PE = (${M.FORM.m})(${M.G})(${M.FORM.z}) = ${f(M.PE * 1000, 0)} J = ${f(M.PE, 2)} kJ;</li>
      <li>menghangatkannya ${M.FORM.dT} K: Δ<i>U</i> = <i>mc</i>Δ<i>T</i> = (${M.FORM.m})(${M.C_WATER})(${M.FORM.dT}) = ${f(M.DU_W, 1)} kJ.</li></ul>
      <p>Bergerak pada ${M.FORM.V} m/s, secepat mobil balap, air itu hanya membawa energi sebanyak yang akan ditambahkan jika dihangatkan ${f(M.KE_dT, 1)} K. Itulah sebabnya perubahan energi kinetik dan energi potensial biasanya diabaikan dalam analisis teknik, kecuali jika lajunya tinggi, seperti pada nosel dan mesin jet (Bab 4).</p>`,
    cam: { target: [ST.forms - 2.2, -0.4, 0], az: 0, el: 6, dist: 35 }, lit: 'forms', look: {}, scene: 'forms',
    fig: "Tiga besaran energi",
  },
  {
    kicker: '3.2', title: "Kalor dan kerja", sub: "satu-satunya cara energi melintasi batas sistem tertutup",
    body: `
      <p class="lede">Untuk sistem tertutup, energi dapat melintasi batas dengan tepat dua cara. <b>Kalor</b> <i>Q</i> adalah energi yang dipindahkan karena perbedaan suhu. <b>Kerja</b> <i>W</i> adalah semua perpindahan lainnya: gaya sepanjang suatu jarak, poros yang berputar, arus listrik.</p>
      <p>Keduanya adalah <b>fenomena batas</b>: hanya ada selama melintas. Sebuah sistem mengandung energi, tidak pernah “kalor” atau “kerja”. Keduanya juga <b>fungsi lintasan</b>: besar yang melintas bergantung pada prosesnya, bukan hanya pada keadaan akhirnya, sehingga jumlah kecilnya ditulis δ<i>Q</i>, δ<i>W</i>, bukan d<i>Q</i>, d<i>W</i>.</p>
      <p>Konvensi tanda yang dipakai di sini, seperti pada kebanyakan buku teknik: <i>Q</i> positif <i>masuk ke</i> sistem dan <i>W</i> positif bila dilakukan <i>oleh</i> sistem. (Pelajaran fisika sering mengambil <i>W</i> sebagai kerja yang dilakukan <i>pada</i> sistem; fisikanya sama.) Dalam praktik, paling mudah menuliskan tiap perpindahan beserta arahnya, <i>Q</i><sub>in</sub>, <i>W</i><sub>out</sub>, dan menjaganya tetap positif.</p>
      <p>Bentuk kerja yang umum: kerja batas (halaman berikutnya), kerja poros <i>W</i><sub>sh</sub> = 2π<i>nT</i> untuk torsi <i>T</i> pada <i>n</i> putaran, dan kerja listrik <i>W</i><sub>e</sub> = <i>VI</i>Δ<i>t</i>. Pemanas di dalam tangki melakukan kerja listrik pada sistem; pemanas itu baru dihitung sebagai kalor jika berada di luar batas.</p>
      <p><b>Contoh.</b> Sebuah tangki kaku berisi udara memuat pemanas listrik ${M.TANK.heater} kW dan kincir pengaduk yang digerakkan pada ${M.TANK.paddle * 1000} W. Selama ${M.TANK.t} menit:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}W_{e,\text{in}} &= (${M.TANK.heater})(${M.TANK.t * 60}) = ${M.W_ELEC}\ \text{kJ} \\ W_{sh,\text{in}} &= (${M.TANK.paddle})(${M.TANK.t * 60}) = ${M.W_SHAFT}\ \text{kJ}\end{aligned}`)}</div>
      <p>Sementara itu ${M.TANK.Qout} kJ kalor bocor keluar melalui dinding, karena udara di dalamnya menjadi lebih hangat daripada ruangan. Dindingnya tidak bergerak, sehingga tidak ada kerja batas.</p>`,
    cam: { target: [ST.tank - 0.6, -0.2, 0], az: 8, el: 8, dist: 30 }, lit: 'works', look: {}, scene: 'tank',
    fig: "Kalor dan kerja melintasi batas",
  },
  {
    kicker: '3.3', title: "Kerja batas", sub: "luas di bawah kurva proses",
    body: `
      <p class="lede">Ketika gas mendorong piston keluar sejauh d<i>V</i> melawan tekanan <i>P</i>, gas melakukan kerja δ<i>W</i><sub>b</sub> = <i>P</i> d<i>V</i>. Pada proses kuasi-kesetimbangan,</p>
      <div class="eq">${tex(String.raw`W_b = \int_1^2 P\,dV`)}</div>
      <p>yaitu luas di bawah kurva proses pada diagram <i>P</i>–<i>V</i>. Positif untuk ekspansi (kerja dilakukan oleh gas), negatif untuk kompresi. Lintasan yang berbeda di antara dua keadaan yang sama melingkupi luas yang berbeda, itulah sebabnya kerja adalah fungsi lintasan.</p>
      <p>Banyak ekspansi dan kompresi nyata mengikuti proses <b>politropik</b>, <i>PV</i><sup><i>n</i></sup> = konstan, dengan integral yang diselesaikan sekali saja:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}n = 0:&\quad W_b = P(V_2 - V_1) \\ n = 1:&\quad W_b = P_1V_1\ln\frac{V_2}{V_1} \\ n \ne 1:&\quad W_b = \frac{P_2V_2 - P_1V_1}{1 - n}\end{aligned}`)}</div>
      <p><i>n</i> = 1 adalah gas ideal pada suhu konstan (<i>PV</i> = <i>mRT</i>).</p>
      <p><b>Contoh.</b> Gas pada ${M.BW.P1} kPa dan ${f(M.BW.V1, 2)} m³ memuai menjadi ${f(M.BW.V2, 2)} m³:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}n = 0:&\quad W_b = (${M.BW.P1})(${f(M.BW.V2 - M.BW.V1, 2)}) \\ &\quad\phantom{W_b} = ${f(P0.W, 1)}\ \text{kJ} \\ n = 1:&\quad W_b = (${M.BW.P1})(${f(M.BW.V1, 2)})\ln 3 \\ &\quad\phantom{W_b} = ${f(P1.W, 1)}\ \text{kJ} \\ n = 1.3:&\quad P_2 = ${M.BW.P1}\,(1/3)^{1.3} \\ &\quad\phantom{P_2} = ${f(P13.P2, 1)}\ \text{kPa} \\ &\quad W_b = \frac{${f(P13.P2 * M.BW.V2, 2)} - ${f(M.BW.P1 * M.BW.V1, 1)}}{1 - 1.3} \\ &\quad\phantom{W_b} = ${f(P13.W, 1)}\ \text{kJ}\end{aligned}`)}</div>
      <p>Keadaan awal sama, volume akhir sama: makin datar lintasannya, makin besar kerjanya. (kPa·m³ = kJ.)</p>`,
    cam: { target: [ST.bw - 0.3, -0.3, 0], az: 0, el: 4, dist: 24 }, lit: 'bwNow', look: {}, scene: 'bw',
    fig: "Tiga lintasan, tiga luas",
  },
  {
    kicker: '3.4', title: "Hukum pertama untuk sistem tertutup", sub: "Q − W = ΔE",
    body: `
      <p class="lede">Energi neto yang melintasi batas sama dengan perubahan energi sistem:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}E_\text{in} - E_\text{out} &= \Delta E_\text{system} \\ Q - W &= \Delta U + \Delta KE + \Delta PE\end{aligned}`)}</div>
      <p>Di sini <i>Q</i> adalah kalor neto yang masuk dan <i>W</i> kerja neto yang keluar. Untuk sistem diam, ΔKE = ΔPE = 0 dan hukumnya menjadi <i>Q</i> − <i>W</i> = Δ<i>U</i>. Untuk satu siklus sistem berakhir di tempat ia mulai, sehingga Δ<i>E</i> = 0 dan <i>Q</i><sub>net</sub> = <i>W</i><sub>net</sub>.</p>
      <p><b>Contoh 1.</b> Tangki pada halaman sebelumnya: ${M.W_ELEC} + ${M.W_SHAFT} kJ kerja masuk, ${M.TANK.Qout} kJ kalor keluar, sehingga Δ<i>U</i> = ${M.W_ELEC} + ${M.W_SHAFT} − ${M.TANK.Qout} = ${M.DU_TANK} kJ.</p>
      <p><b>Contoh 2.</b> Silinder: ${f(P.m, 3)} kg udara pada tekanan konstan ${P.P} kPa, ${P.T1} K → ${P.T2} K, <i>c</i><sub>v</sub> = ${A.cv} kJ/(kg·K), <i>R</i> = ${A.R}:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}V_1 &= \frac{mRT_1}{P} = ${f(M.V1, 4)}\ \text{m}^3 \\ V_2 &= ${f(M.V2, 4)}\ \text{m}^3 \\ W_b &= P(V_2 - V_1) = ${f(M.W12, 1)}\ \text{kJ} \\ \Delta U &= mc_v\Delta T \\ &= (${P.m})(${A.cv})(${P.T2 - P.T1}) = ${f(M.DU12, 1)}\ \text{kJ} \\ Q &= \Delta U + W_b = ${f(M.Q12, 1)}\ \text{kJ}\end{aligned}`)}</div>
      <p>Pada tekanan konstan, Δ<i>U</i> + <i>W</i><sub>b</sub> = Δ<i>U</i> + <i>P</i>Δ<i>V</i> = Δ<i>H</i>, perubahan <b>entalpi</b> <i>H</i> = <i>U</i> + <i>PV</i>. Jadi kalornya cukup <i>m</i>Δ<i>h</i> = <i>mc</i><sub>p</sub>Δ<i>T</i> = (${P.m})(${A.cp})(${P.T2 - P.T1}) = ${f(M.Q12_CP, 1)} kJ: jawaban yang sama dalam satu langkah.</p>`,
    cam: { target: [ST.piston - 0.6, -0.2, 0], az: 0, el: 4, dist: 40 }, lit: 'area', look: {}, scene: 'piston',
    fig: "Pembukuan untuk satu proses",
  },
  {
    kicker: '3.5', title: "Kalor jenis", sub: "c_v, c_p, serta u dan h gas ideal",
    body: `
      <p class="lede"><b>Kalor jenis</b> adalah energi yang diperlukan untuk menaikkan suhu 1 kg sebesar 1 K, dan nilainya bergantung pada cara pemanasan. Pada volume konstan seluruh energi tetap berada di dalam zat, <i>c</i><sub>v</sub> = (∂<i>u</i>/∂<i>T</i>)<sub>v</sub>. Pada tekanan konstan zat juga memuai dan melakukan kerja, sehingga memerlukan lebih banyak, <i>c</i><sub>p</sub> = (∂<i>h</i>/∂<i>T</i>)<sub>P</sub>.</p>
      <p>Untuk <b>gas ideal</b>, <i>u</i> dan <i>h</i> hanya bergantung pada suhu, dan</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\Delta u &= c_v\,\Delta T, \quad \Delta h = c_p\,\Delta T \\ c_p &= c_v + R, \quad k = \frac{c_p}{c_v}\end{aligned}`)}</div>
      <p>(dengan kalor jenis pada suhu rata-rata bila nilainya berubah). Nilai pada 300 K, dalam kJ/(kg·K):</p>
      <table class="data"><tr><th>gas</th><th><i>R</i></th><th><i>c</i><sub>p</sub></th><th><i>c</i><sub>v</sub></th><th><i>k</i></th></tr>
      ${Object.values(M.GAS).map(g => `<tr><td>${g.name}</td><td>${g.R}</td><td>${g.cp}</td><td>${g.cv}</td><td>${g.k}</td></tr>`).join('')}</table>
      <p>Hangatkan ${f(P.m, 3)} kg udara yang sama dari ${P.T1} K ke ${P.T2} K dengan kedua cara: tangki kaku memerlukan <i>mc</i><sub>v</sub>Δ<i>T</i> = ${f(M.QV, 1)} kJ, silinder <i>mc</i><sub>p</sub>Δ<i>T</i> = ${f(M.QP, 1)} kJ. Selisihnya, ${f(M.QP - M.QV, 1)} kJ = <i>mR</i>Δ<i>T</i>, adalah kerja batas. Keduanya berakhir dengan Δ<i>U</i> yang sama, karena <i>u</i> hanya bergantung pada <i>T</i>.</p>
      <p>Helium monoatomik menyimpan energi hanya sebagai translasi, sehingga <i>k</i>-nya 5/3; molekul udara juga berotasi, dan <i>k</i>-nya 1.4.</p>
      <p><b>Zat cair dan zat padat</b> hampir <b>tak termampatkan</b>: <i>c</i><sub>p</sub> = <i>c</i><sub>v</sub> = <i>c</i>, Δ<i>u</i> = <i>c</i>Δ<i>T</i> dan Δ<i>h</i> = <i>c</i>Δ<i>T</i> + <i>v</i>Δ<i>P</i>. Nilai <i>c</i> air adalah ${M.C_WATER} kJ/(kg·K).</p>`,
    cam: { target: [ST.cv - 2.0, -0.3, 0], az: 4, el: 6, dist: 27 }, lit: 'qbars', look: {}, scene: 'cv',
    fig: "Volume konstan dibandingkan tekanan konstan",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const kJ = x => `${f(x, 1)} kJ`;
export const PLATES = {
  air: { text: `${f(P.m, 3)} kg udara: sebuah sistem tertutup. Energi dalamnya hanya bergantung pada suhunya.`, facts: s => { const T = M.pistT(s.c); return [['T', `${T.toFixed(0)} K`], ['V', `${f(M.pistV(T), 4)} m³`], ["U − U₁", kJ(M.pistDU(T))]]; } },
  piston: { text: `Piston berbeban menjaga udara pada ${P.P} kPa. Saat udara memuai, udara mengangkat piston: kerja keluar.`, facts: () => [['P', `${P.P} kPa`]] },
  heat: { text: "Kalor melintasi dasar silinder karena pembakar lebih panas daripada udara (atau, saat kembali, lebih dingin).", facts: s => [["Q sejauh ini", kJ(M.pistQ(M.pistT(s.c)))]] },
  bars: { text: "Hukum pertama untuk udara, dari keadaan 1: kalor masuk dikurangi kerja keluar adalah perubahan energi dalam.", facts: s => { const T = M.pistT(s.c); return [['Q', kJ(M.pistQ(T))], ['W', kJ(M.pistW(T))], ["ΔU = Q − W", kJ(M.pistDU(T))]]; } },
  pv: { text: "Tekanan konstan: lintasan datar. Keadaan udara bergeser ke kanan saat memuai dan menghangat.", facts: s => [['P', `${P.P} kPa`], ['V', `${f(M.pistV(M.pistT(s.c)), 4)} m³`]] },
  area: { text: "Luas di bawah lintasan adalah kerja batas, di sini P(V − V₁).", facts: s => [['W_b', kJ(M.pistW(M.pistT(s.c)))]] },
  kilo: { text: `Satu kilogram air yang bergerak pada ${M.FORM.V} m/s.`, facts: () => [['KE', `${f(M.KE, 2)} kJ`]] },
  forms: { text: "Energi kinetik dan energi potensial seluruh massa kecil dibandingkan perubahan energi dalam yang dibawa pemanasan.", facts: () => [["KE pada 100 m/s", `${f(M.KE, 2)} kJ`], ["PE 100 m ke atas", `${f(M.PE, 2)} kJ`], ["ΔU untuk 10 K", `${f(M.DU_W, 1)} kJ`]] },
  tank: { text: "Tangki kaku berisi udara. Dindingnya tidak bergerak, jadi tidak ada kerja batas; tetapi kerja tetap dapat masuk lewat poros atau kawat.", facts: () => [["ΔU dalam 10 menit", `${M.DU_TANK} kJ`]] },
  paddle: { text: "Kincir pengaduk mengaduk udara: kerja poros masuk, yang oleh gesekan diubah menjadi energi dalam.", facts: () => [['power', `${M.TANK.paddle * 1000} W`], ["dalam 10 menit", `${M.W_SHAFT} kJ`]] },
  heater: { text: "Pemanas hambatan di dalam batas: arus yang melintasi batas adalah kerja listrik, bukan kalor.", facts: () => [['power', `${M.TANK.heater} kW`], ["dalam 10 menit", `${M.W_ELEC} kJ`]] },
  works: { text: "Kedua panah adalah kerja yang melintasi batas masuk ke sistem.", facts: () => [['electrical', `${M.W_ELEC} kJ`], ['shaft', `${M.W_SHAFT} kJ`]] },
  loss: { text: "Kalor keluar lewat dinding ke ruangan yang lebih dingin.", facts: () => [['Q_out', `${M.TANK.Qout} kJ`]] },
  ledger: { text: "Energi masuk dikurangi energi keluar selama sepuluh menit: perubahan energi dalam udara.", facts: () => [['in', `${M.W_ELEC + M.W_SHAFT} kJ`], ['out', `${M.TANK.Qout} kJ`], ['ΔU', `${M.DU_TANK} kJ`]] },
  paths: { text: "Tiga ekspansi dari keadaan yang sama ke volume akhir yang sama: n = 0 (datar), n = 1 dan n = 1.3 (lebih curam). Masing-masing berakhir pada tekanan yang berbeda.", facts: () => M.POLY.map(p => [`n = ${p.n}`, `W_b = ${f(p.W, 1)} kJ`]) },
  bwNow: { text: "Lintasan yang sedang dijalankan dan luas di bawahnya sejauh ini.", facts: s => { const p = M.POLY[M.bwStage(s.c)]; return [['path', p.name], ["W_b sejauh ini", kJ(M.bwWork(p, M.bwU(s.c)))], ["W_b seluruhnya", kJ(p.W)]]; } },
  rigid: { text: "Udara dihangatkan dalam tangki kaku: tanpa kerja, sehingga setiap kilojoule kalor menjadi energi dalam.", facts: s => [['Q', kJ(P.m * A.cv * (M.pistT(s.c) - 300))]] },
  free: { text: "Udara dihangatkan di bawah piston bebas: kenaikan energi dalam yang sama, ditambah kerja untuk mendorong piston ke atas.", facts: s => [['Q', kJ(P.m * A.cp * (M.pistT(s.c) - 300))], ['W', kJ(M.pistW(M.pistT(s.c)))]] },
  piston2: { text: "Beban menjaga tekanan tetap konstan.", facts: () => [['P', `${P.P} kPa`]] },
  heat2: { text: "Kalor yang masuk ke masing-masing, cukup untuk membawa keduanya dari 300 K ke suhu yang sama.", facts: s => [['T', `${M.pistT(s.c).toFixed(0)} K`]] },
  qbars: { text: "Kalor yang dibutuhkan masing-masing. Batang tekanan konstan lebih tinggi sebesar kerja yang dilakukan, mRΔT.", facts: () => [['Q_v', kJ(M.QV)], ['Q_p', kJ(M.QP)], ["c_p − c_v = R", `${f(A.cp - A.cv, 3)} kJ/(kg·K)`]] },
};
