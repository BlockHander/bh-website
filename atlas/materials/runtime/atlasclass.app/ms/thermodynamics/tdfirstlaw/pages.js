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
    kicker: "Bab 3", title: "Tenaga dan hukum pertama", sub: "haba, kerja dan sistem tertutup",
    body: `
      <p class="lede">Tenaga tidak boleh dicipta atau dimusnahkan, hanya dipindahkan dan diubah bentuknya. Bagi sesuatu sistem, itu bermakna satu perekodan: apa-apa tenaga yang masuk, tolak apa-apa yang keluar, ialah apa yang diperoleh oleh sistem. Itulah <b>hukum pertama termodinamik</b>.</p>
      <p>Dalam silinder, ${f(P.m, 3)} kg udara dipanaskan daripada ${P.T1} K kepada ${P.T2} K di bawah omboh berbeban yang mengekalkannya pada ${P.P} kPa. ${f(M.Q12, 1)} kJ haba masuk. ${f(M.DU12, 1)} kJ daripadanya kekal, sebagai molekul yang lebih laju: tenaga dalaman udara naik. Baki ${f(M.W12, 1)} kJ keluar semula sebagai kerja, mengangkat omboh. Pada rajah <i>P</i>–<i>V</i>, kerja itu ialah luas di bawah laluan.</p>
      <p>Bab ini membina perekodan itu bagi <b>sistem tertutup</b> (jisim tetap): bentuk-bentuk yang diambil oleh tenaga, dua cara tenaga merentasi sempadan, cara mengira kerja sempadan, dan haba tentu yang menukar perubahan suhu kepada perubahan tenaga.</p>`,
    cam: { target: [ST.piston - 0.6, -0.2, 0], az: 4, el: 6, dist: 42 }, lit: 'bars', look: {}, scene: 'piston',
    fig: "Haba masuk, kerja keluar, tenaga tersimpan",
  },
  {
    kicker: '3.1', title: "Bentuk tenaga", sub: "kinetik, keupayaan dan dalaman",
    body: `
      <p class="lede">Jumlah tenaga <i>E</i> sesuatu sistem mempunyai satu bahagian yang boleh kita lihat, iaitu gerakan dan ketinggian sistem secara keseluruhan, dan satu bahagian yang tidak, iaitu tenaga molekulnya:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}E &= U + KE + PE \\ &= U + \frac{mV^2}{2} + mgz\end{aligned}`)}</div>
      <p><b>Tenaga dalaman</b> <i>U</i> ialah jumlah semua bentuk mikroskopik: translasi, putaran dan getaran molekul (tenaga ternyata), daya antara molekul yang diatasi oleh perubahan fasa (tenaga pendam), dan ikatan kimia dan nuklear. Bagi seunit jisim, <i>e</i> = <i>u</i> + <i>V</i>²/2 + <i>gz</i>. (Dalam buku ini <i>V</i> ialah halaju dalam sebutan tenaga kinetik dan isi padu di tempat lain; konteks menunjukkan yang mana.)</p>
      <p><b>Contoh.</b> Bandingkan tiga perubahan pada ${f(M.FORM.m, 1)} kg air:</p>
      <ul><li>melajukannya kepada ${M.FORM.V} m/s: KE = ½(${M.FORM.m})(${M.FORM.V})² = ${f(M.KE * 1000, 0)} J = ${f(M.KE, 2)} kJ;</li>
      <li>mengangkatnya ${M.FORM.z} m: PE = (${M.FORM.m})(${M.G})(${M.FORM.z}) = ${f(M.PE * 1000, 0)} J = ${f(M.PE, 2)} kJ;</li>
      <li>memanaskannya ${M.FORM.dT} K: Δ<i>U</i> = <i>mc</i>Δ<i>T</i> = (${M.FORM.m})(${M.C_WATER})(${M.FORM.dT}) = ${f(M.DU_W, 1)} kJ.</li></ul>
      <p>Bergerak pada ${M.FORM.V} m/s, sepantas kereta lumba, air itu membawa tenaga sebanyak yang akan ditambah apabila ia dipanaskan ${f(M.KE_dT, 1)} K sahaja. Itulah sebabnya perubahan tenaga kinetik dan tenaga keupayaan biasanya diabaikan dalam analisis kejuruteraan, kecuali apabila laju tinggi, seperti dalam nozel dan enjin jet (Bab 4).</p>`,
    cam: { target: [ST.forms - 2.2, -0.4, 0], az: 0, el: 6, dist: 35 }, lit: 'forms', look: {}, scene: 'forms',
    fig: "Tiga jumlah tenaga",
  },
  {
    kicker: '3.2', title: "Haba dan kerja", sub: "satu-satunya cara tenaga merentasi sempadan tertutup",
    body: `
      <p class="lede">Bagi sistem tertutup, tenaga boleh merentasi sempadan dengan tepat dua cara. <b>Haba</b> <i>Q</i> ialah tenaga yang dipindahkan disebabkan oleh perbezaan suhu. <b>Kerja</b> <i>W</i> ialah setiap pemindahan yang lain: daya melalui suatu jarak, syaf yang berputar, arus elektrik.</p>
      <p>Kedua-duanya ialah <b>fenomena sempadan</b>: ia wujud hanya semasa merentas. Sesuatu sistem mengandungi tenaga, tidak pernah “haba” atau “kerja”. Kedua-duanya juga ialah <b>fungsi laluan</b>: jumlah yang merentas bergantung pada proses, bukan sekadar keadaan akhirnya, jadi jumlah kecilnya ditulis δ<i>Q</i>, δ<i>W</i>, bukan d<i>Q</i>, d<i>W</i>.</p>
      <p>Perjanjian tanda yang digunakan di sini, seperti dalam kebanyakan teks kejuruteraan: <i>Q</i> positif <i>ke dalam</i> sistem dan <i>W</i> positif apabila dilakukan <i>oleh</i> sistem. (Kursus fizik sering mengambil <i>W</i> sebagai kerja yang dilakukan <i>ke atas</i> sistem; fiziknya sama.) Dalam amalan, yang paling mudah ialah menulis setiap pemindahan dengan arahnya, <i>Q</i><sub>in</sub>, <i>W</i><sub>out</sub>, dan mengekalkannya positif.</p>
      <p>Bentuk kerja yang biasa: kerja sempadan (halaman seterusnya), kerja syaf <i>W</i><sub>sh</sub> = 2π<i>nT</i> bagi tork <i>T</i> pada <i>n</i> pusingan, dan kerja elektrik <i>W</i><sub>e</sub> = <i>VI</i>Δ<i>t</i>. Pemanas di dalam tangki melakukan kerja elektrik ke atas sistem; ia dikira sebagai haba hanya jika pemanas itu berada di luar sempadan.</p>
      <p><b>Contoh.</b> Sebuah tangki tegar berisi udara mengandungi pemanas elektrik ${M.TANK.heater} kW dan roda dayung yang dipacu pada ${M.TANK.paddle * 1000} W. Dalam masa ${M.TANK.t} minit:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}W_{e,\text{in}} &= (${M.TANK.heater})(${M.TANK.t * 60}) = ${M.W_ELEC}\ \text{kJ} \\ W_{sh,\text{in}} &= (${M.TANK.paddle})(${M.TANK.t * 60}) = ${M.W_SHAFT}\ \text{kJ}\end{aligned}`)}</div>
      <p>Sementara itu ${M.TANK.Qout} kJ haba bocor keluar melalui dinding, kerana udara di dalam menjadi lebih panas daripada bilik. Dinding tidak bergerak, jadi tiada kerja sempadan.</p>`,
    cam: { target: [ST.tank - 0.6, -0.2, 0], az: 8, el: 8, dist: 30 }, lit: 'works', look: {}, scene: 'tank',
    fig: "Haba dan kerja merentasi sempadan",
  },
  {
    kicker: '3.3', title: "Kerja sempadan", sub: "luas di bawah lengkung proses",
    body: `
      <p class="lede">Apabila gas menolak omboh keluar sebanyak d<i>V</i> melawan tekanan <i>P</i>, ia melakukan kerja δ<i>W</i><sub>b</sub> = <i>P</i> d<i>V</i>. Dalam proses separa keseimbangan,</p>
      <div class="eq">${tex(String.raw`W_b = \int_1^2 P\,dV`)}</div>
      <p>yang ialah luas di bawah lengkung proses pada rajah <i>P</i>–<i>V</i>. Positif bagi pengembangan (kerja dilakukan oleh gas), negatif bagi pemampatan. Laluan yang berbeza antara dua keadaan yang sama mengelilingi luas yang berbeza, itulah sebabnya kerja ialah fungsi laluan.</p>
      <p>Banyak pengembangan dan pemampatan sebenar mengikut proses <b>politropik</b>, <i>PV</i><sup><i>n</i></sup> = malar, dengan kamiran diselesaikan sekali sahaja:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}n = 0:&\quad W_b = P(V_2 - V_1) \\ n = 1:&\quad W_b = P_1V_1\ln\frac{V_2}{V_1} \\ n \ne 1:&\quad W_b = \frac{P_2V_2 - P_1V_1}{1 - n}\end{aligned}`)}</div>
      <p><i>n</i> = 1 ialah gas unggul pada suhu malar (<i>PV</i> = <i>mRT</i>).</p>
      <p><b>Contoh.</b> Gas pada ${M.BW.P1} kPa dan ${f(M.BW.V1, 2)} m³ mengembang kepada ${f(M.BW.V2, 2)} m³:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}n = 0:&\quad W_b = (${M.BW.P1})(${f(M.BW.V2 - M.BW.V1, 2)}) \\ &\quad\phantom{W_b} = ${f(P0.W, 1)}\ \text{kJ} \\ n = 1:&\quad W_b = (${M.BW.P1})(${f(M.BW.V1, 2)})\ln 3 \\ &\quad\phantom{W_b} = ${f(P1.W, 1)}\ \text{kJ} \\ n = 1.3:&\quad P_2 = ${M.BW.P1}\,(1/3)^{1.3} \\ &\quad\phantom{P_2} = ${f(P13.P2, 1)}\ \text{kPa} \\ &\quad W_b = \frac{${f(P13.P2 * M.BW.V2, 2)} - ${f(M.BW.P1 * M.BW.V1, 1)}}{1 - 1.3} \\ &\quad\phantom{W_b} = ${f(P13.W, 1)}\ \text{kJ}\end{aligned}`)}</div>
      <p>Permulaan sama, isi padu akhir sama: semakin mendatar laluannya, semakin banyak kerjanya. (kPa·m³ = kJ.)</p>`,
    cam: { target: [ST.bw - 0.3, -0.3, 0], az: 0, el: 4, dist: 24 }, lit: 'bwNow', look: {}, scene: 'bw',
    fig: "Tiga laluan, tiga luas",
  },
  {
    kicker: '3.4', title: "Hukum pertama bagi sistem tertutup", sub: "Q − W = ΔE",
    body: `
      <p class="lede">Tenaga bersih yang merentasi sempadan sama dengan perubahan tenaga sistem:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}E_\text{in} - E_\text{out} &= \Delta E_\text{system} \\ Q - W &= \Delta U + \Delta KE + \Delta PE\end{aligned}`)}</div>
      <p>Di sini <i>Q</i> ialah haba bersih masuk dan <i>W</i> ialah kerja bersih keluar. Bagi sistem pegun, ΔKE = ΔPE = 0 dan hukum itu ialah <i>Q</i> − <i>W</i> = Δ<i>U</i>. Bagi suatu kitar, sistem berakhir di tempat ia bermula, jadi Δ<i>E</i> = 0 dan <i>Q</i><sub>net</sub> = <i>W</i><sub>net</sub>.</p>
      <p><b>Contoh 1.</b> Tangki pada halaman yang lepas: ${M.W_ELEC} + ${M.W_SHAFT} kJ kerja masuk, ${M.TANK.Qout} kJ haba keluar, jadi Δ<i>U</i> = ${M.W_ELEC} + ${M.W_SHAFT} − ${M.TANK.Qout} = ${M.DU_TANK} kJ.</p>
      <p><b>Contoh 2.</b> Silinder: ${f(P.m, 3)} kg udara pada ${P.P} kPa malar, ${P.T1} K → ${P.T2} K, <i>c</i><sub>v</sub> = ${A.cv} kJ/(kg·K), <i>R</i> = ${A.R}:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}V_1 &= \frac{mRT_1}{P} = ${f(M.V1, 4)}\ \text{m}^3 \\ V_2 &= ${f(M.V2, 4)}\ \text{m}^3 \\ W_b &= P(V_2 - V_1) = ${f(M.W12, 1)}\ \text{kJ} \\ \Delta U &= mc_v\Delta T \\ &= (${P.m})(${A.cv})(${P.T2 - P.T1}) = ${f(M.DU12, 1)}\ \text{kJ} \\ Q &= \Delta U + W_b = ${f(M.Q12, 1)}\ \text{kJ}\end{aligned}`)}</div>
      <p>Pada tekanan malar, Δ<i>U</i> + <i>W</i><sub>b</sub> = Δ<i>U</i> + <i>P</i>Δ<i>V</i> = Δ<i>H</i>, iaitu perubahan <b>entalpi</b> <i>H</i> = <i>U</i> + <i>PV</i>. Jadi haba itu ialah <i>m</i>Δ<i>h</i> = <i>mc</i><sub>p</sub>Δ<i>T</i> = (${P.m})(${A.cp})(${P.T2 - P.T1}) = ${f(M.Q12_CP, 1)} kJ: jawapan yang sama dalam satu langkah.</p>`,
    cam: { target: [ST.piston - 0.6, -0.2, 0], az: 0, el: 4, dist: 40 }, lit: 'area', look: {}, scene: 'piston',
    fig: "Lejar bagi satu proses",
  },
  {
    kicker: '3.5', title: "Haba tentu", sub: "c_v, c_p, serta u dan h bagi gas unggul",
    body: `
      <p class="lede"><b>Haba tentu</b> ialah tenaga yang diperlukan untuk menaikkan suhu 1 kg sebanyak 1 K, dan ia bergantung pada cara pemanasan dilakukan. Pada isi padu malar, semua tenaga kekal dalam bahan itu, <i>c</i><sub>v</sub> = (∂<i>u</i>/∂<i>T</i>)<sub>v</sub>. Pada tekanan malar, bahan itu juga mengembang dan melakukan kerja, jadi ia memerlukan lebih banyak, <i>c</i><sub>p</sub> = (∂<i>h</i>/∂<i>T</i>)<sub>P</sub>.</p>
      <p>Bagi <b>gas unggul</b>, <i>u</i> dan <i>h</i> bergantung pada suhu sahaja, dan</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\Delta u &= c_v\,\Delta T, \quad \Delta h = c_p\,\Delta T \\ c_p &= c_v + R, \quad k = \frac{c_p}{c_v}\end{aligned}`)}</div>
      <p>(dengan haba tentu pada suhu purata apabila nilainya berubah). Nilai pada 300 K, dalam kJ/(kg·K):</p>
      <table class="data"><tr><th>gas</th><th><i>R</i></th><th><i>c</i><sub>p</sub></th><th><i>c</i><sub>v</sub></th><th><i>k</i></th></tr>
      ${Object.values(M.GAS).map(g => `<tr><td>${g.name}</td><td>${g.R}</td><td>${g.cp}</td><td>${g.cv}</td><td>${g.k}</td></tr>`).join('')}</table>
      <p>Panaskan ${f(P.m, 3)} kg udara yang sama daripada ${P.T1} K kepada ${P.T2} K dengan kedua-dua cara: tangki tegar memerlukan <i>mc</i><sub>v</sub>Δ<i>T</i> = ${f(M.QV, 1)} kJ, silinder memerlukan <i>mc</i><sub>p</sub>Δ<i>T</i> = ${f(M.QP, 1)} kJ. Perbezaannya, ${f(M.QP - M.QV, 1)} kJ = <i>mR</i>Δ<i>T</i>, ialah kerja sempadan. Kedua-duanya berakhir dengan Δ<i>U</i> yang sama, kerana <i>u</i> hanya bergantung pada <i>T</i>.</p>
      <p>Helium monoatom menyimpan tenaga hanya sebagai translasi, jadi nilai <i>k</i> ialah 5/3; molekul udara juga berputar, dan nilai <i>k</i> udara ialah 1.4.</p>
      <p><b>Cecair dan pepejal</b> hampir <b>tidak boleh dimampatkan</b>: <i>c</i><sub>p</sub> = <i>c</i><sub>v</sub> = <i>c</i>, Δ<i>u</i> = <i>c</i>Δ<i>T</i> dan Δ<i>h</i> = <i>c</i>Δ<i>T</i> + <i>v</i>Δ<i>P</i>. <i>c</i> bagi air ialah ${M.C_WATER} kJ/(kg·K).</p>`,
    cam: { target: [ST.cv - 2.0, -0.3, 0], az: 4, el: 6, dist: 27 }, lit: 'qbars', look: {}, scene: 'cv',
    fig: "Isi padu malar berbanding tekanan malar",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const kJ = x => `${f(x, 1)} kJ`;
export const PLATES = {
  air: { text: `${f(P.m, 3)} kg udara: sistem tertutup. Tenaga dalamannya bergantung pada suhunya sahaja.`, facts: s => { const T = M.pistT(s.c); return [['T', `${T.toFixed(0)} K`], ['V', `${f(M.pistV(T), 4)} m³`], ["U − U₁", kJ(M.pistDU(T))]]; } },
  piston: { text: `Omboh berbeban mengekalkan udara pada ${P.P} kPa. Apabila udara mengembang, ia mengangkat omboh: kerja keluar.`, facts: () => [['P', `${P.P} kPa`]] },
  heat: { text: "Haba merentasi dasar silinder kerana pembakar lebih panas daripada udara (atau, semasa kembali, lebih sejuk).", facts: s => [["Q setakat ini", kJ(M.pistQ(M.pistT(s.c)))]] },
  bars: { text: "Hukum pertama bagi udara, dari keadaan 1: haba masuk tolak kerja keluar ialah perubahan tenaga dalaman.", facts: s => { const T = M.pistT(s.c); return [['Q', kJ(M.pistQ(T))], ['W', kJ(M.pistW(T))], ["ΔU = Q − W", kJ(M.pistDU(T))]]; } },
  pv: { text: "Tekanan malar: laluan yang rata. Keadaan udara bergerak ke kanan apabila ia mengembang dan menjadi panas.", facts: s => [['P', `${P.P} kPa`], ['V', `${f(M.pistV(M.pistT(s.c)), 4)} m³`]] },
  area: { text: "Luas di bawah laluan ialah kerja sempadan, P(V − V₁) di sini.", facts: s => [['W_b', kJ(M.pistW(M.pistT(s.c)))]] },
  kilo: { text: `Satu kilogram air bergerak pada ${M.FORM.V} m/s.`, facts: () => [['KE', `${f(M.KE, 2)} kJ`]] },
  forms: { text: "Tenaga kinetik dan tenaga keupayaan seluruh jisim adalah kecil berbanding perubahan tenaga dalaman yang dibawa oleh pemanasan.", facts: () => [["KE pada 100 m/s", `${f(M.KE, 2)} kJ`], ["PE 100 m ke atas", `${f(M.PE, 2)} kJ`], ["ΔU bagi 10 K", `${f(M.DU_W, 1)} kJ`]] },
  tank: { text: "Sebuah tangki tegar berisi udara. Dindingnya tidak bergerak, jadi tiada kerja sempadan; tetapi kerja masih boleh masuk melalui syaf atau wayar.", facts: () => [["ΔU dalam 10 minit", `${M.DU_TANK} kJ`]] },
  paddle: { text: "Roda dayung yang mengacau udara: kerja syaf masuk, yang ditukar oleh geseran menjadi tenaga dalaman.", facts: () => [['power', `${M.TANK.paddle * 1000} W`], ["dalam 10 minit", `${M.W_SHAFT} kJ`]] },
  heater: { text: "Pemanas rintangan di dalam sempadan: arus yang merentasi sempadan ialah kerja elektrik, bukan haba.", facts: () => [['power', `${M.TANK.heater} kW`], ["dalam 10 minit", `${M.W_ELEC} kJ`]] },
  works: { text: "Kedua-dua anak panah ialah kerja yang merentasi sempadan masuk ke dalam sistem.", facts: () => [['electrical', `${M.W_ELEC} kJ`], ['shaft', `${M.W_SHAFT} kJ`]] },
  loss: { text: "Haba keluar melalui dinding ke bilik yang lebih sejuk.", facts: () => [['Q_out', `${M.TANK.Qout} kJ`]] },
  ledger: { text: "Tenaga masuk tolak tenaga keluar selama sepuluh minit: perubahan tenaga dalaman udara.", facts: () => [['in', `${M.W_ELEC + M.W_SHAFT} kJ`], ['out', `${M.TANK.Qout} kJ`], ['ΔU', `${M.DU_TANK} kJ`]] },
  paths: { text: "Tiga pengembangan daripada keadaan yang sama kepada isi padu akhir yang sama: n = 0 (rata), n = 1 dan n = 1.3 (lebih curam). Setiap satu berakhir pada tekanan yang berbeza.", facts: () => M.POLY.map(p => [`n = ${p.n}`, `W_b = ${f(p.W, 1)} kJ`]) },
  bwNow: { text: "Laluan yang sedang dijalankan dan luas di bawahnya setakat ini.", facts: s => { const p = M.POLY[M.bwStage(s.c)]; return [['path', p.name], ["W_b setakat ini", kJ(M.bwWork(p, M.bwU(s.c)))], ["W_b keseluruhan", kJ(p.W)]]; } },
  rigid: { text: "Udara dipanaskan dalam tangki tegar: tiada kerja, jadi setiap kilojoule haba masuk ke dalam tenaga dalaman.", facts: s => [['Q', kJ(P.m * A.cv * (M.pistT(s.c) - 300))]] },
  free: { text: "Udara dipanaskan di bawah omboh bebas: kenaikan tenaga dalaman yang sama, ditambah kerja menolak omboh ke atas.", facts: s => [['Q', kJ(P.m * A.cp * (M.pistT(s.c) - 300))], ['W', kJ(M.pistW(M.pistT(s.c)))]] },
  piston2: { text: "Pemberat mengekalkan tekanan malar.", facts: () => [['P', `${P.P} kPa`]] },
  heat2: { text: "Haba ke dalam setiap satu, cukup untuk membawa kedua-duanya daripada 300 K kepada suhu yang sama.", facts: s => [['T', `${M.pistT(s.c).toFixed(0)} K`]] },
  qbars: { text: "Haba yang diperlukan oleh setiap satu. Bar tekanan malar lebih tinggi sebanyak kerja yang dilakukan, mRΔT.", facts: () => [['Q_v', kJ(M.QV)], ['Q_p', kJ(M.QP)], ["c_p − c_v = R", `${f(A.cp - A.cv, 3)} kJ/(kg·K)`]] },
};
