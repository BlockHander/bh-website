// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every number comes from model.js.
import * as M from './model.js';
import { SPOT } from './world.js';
import { tex } from '../engine/tex.js';

const g = (x, n = 3) => { const r = +x.toFixed(n); return (r < 0 ? '−' : '') + Math.abs(r); };
const n = (x, d = 3) => String(+x.toFixed(d));
const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 3 } = {}) => ({ target: [SPOT[k][0] + dx, SPOT[k][1] + dy, 0], az, el, dist: dist * 1.38 });

export const PAGES = [
  {
    kicker: "Bab 3", title: "Usaha dan energi", sub: "apa yang dilakukan gaya sepanjang jarak tertentu",
    body: `
      <p class="lede">ΣF = <i>ma</i> memberikan percepatan pada satu saat. Sering kali pertanyaannya hanyalah seberapa cepat sesuatu akan bergerak ketika sampai di suatu tempat: di dasar bukit, di ujung dorongan pegas. Mengintegralkan hukum Newton sepanjang lintasan menjawabnya langsung, tanpa waktu di dalamnya.</p>
      <p>Tuliskan bagian tangensial dari hukum itu sebagai ${tex.inline(String.raw`F_t = m v\,dv/ds`)} dan integralkan dari posisi 1 ke posisi 2:</p>
      <div class="eq">${tex(String.raw`\int_{s_1}^{s_2} F_t\,ds = \tfrac12 m v_2^2 - \tfrac12 m v_1^2`)}</div>
      <p>Ruas kiri adalah <b>usaha</b> yang dilakukan oleh gaya-gaya; ruas kanan adalah perubahan <b>energi kinetik</b> ${tex.inline(String.raw`T = \tfrac12 mv^2`)}. Keduanya skalar, diukur dalam joule (1 J = 1 N·m), sehingga tidak ada arah yang perlu diuraikan.</p>
      <p>Bandul ${M.PEN.m} kg yang panjangnya ${M.PEN.L} m dilepas dari ${M.PEN.deg}°. Gravitasi melakukan usaha ${g(M.PEN_E, 2)} J selama turun, sehingga di dasar ${tex.inline(String.raw`v = \sqrt{2(${n(M.PEN_E, 2)})/${M.PEN.m}} = ${n(M.PEN_V, 2)}\text{ m/s}`)}, apa pun bentuk busurnya. Kemudian bandul mengembalikan usaha itu saat naik. Batang-batang menunjukkan energi berpindah antara kinetik dan potensial sementara totalnya tetap.</p>`,
    cam: cam('open', 19, { az: -4, el: 5, dx: -0.2 }), lit: 'oBars', look: {}, scene: 'open',
    fig: "T dan V saling bertukar tempat",
  },
  {
    kicker: '3.1', title: "Usaha oleh sebuah gaya", sub: "gaya kali jarak, searah gerak",
    body: `
      <p class="lede">Gaya <b>F</b> melakukan usaha ${tex.inline(String.raw`U = \int \mathbf F\cdot d\mathbf r`)} saat titik tangkapnya bergerak. Hanya bagian gaya yang searah gerak yang dihitung: gaya yang tegak lurus gerak, seperti gaya normal pada benda yang meluncur di atas permukaan, tidak melakukan usaha.</p>
      <ul>
        <li><b>Gaya konstan</b> pada sudut θ terhadap gerak lurus Δ<i>s</i>: ${tex.inline(String.raw`U = F\cos\theta\,\Delta s`)}. Tarikan ${M.CF.F} N pada ${M.CF.deg}° sejauh ${M.CF.d} m melakukan usaha ${g(M.U_CF, 1)} J.</li>
        <li><b>Berat</b>: ${tex.inline(String.raw`U = -W\,\Delta y`)}, negatif saat naik, positif saat turun, apa pun lintasannya.</li>
        <li><b>Pegas</b> dengan kekakuan <i>k</i>, dengan regangan <i>s</i> dari panjang bebasnya: ${tex.inline(String.raw`U = -\tfrac12 k(s_2^2 - s_1^2)`)} pada benda yang terpasang padanya.</li>
        <li><b>Gesekan kinetik</b>: ${tex.inline(String.raw`U = -\mu_k N\,\Delta s`)}, selalu negatif, dan bergantung pada panjang lintasan.</li>
      </ul>
      <p>Pada grafik gaya terhadap posisi, usaha adalah luas di bawah kurva. Gaya pegas <i>ks</i> berupa garis lurus, sehingga usaha di antara dua regangan berupa trapesium. Menarik balok dari ${M.SPR.s1} m ke ${M.SPR.s2} m melawan pegas ${M.SPR.k} N/m, pegas melakukan usaha</p>
      <div class="eq">${tex(String.raw`U = -\tfrac12(${M.SPR.k})(${M.SPR.s2}^2 - ${M.SPR.s1}^2) = ${n(M.U_SPR, 2)}\text{ J}`)}</div>
      <p>pada balok. Nilainya negatif karena pegas menarik balik saat balok bergerak keluar; saat dibiarkan kembali, pegas melakukan usaha +${g(-M.U_SPR)} J. Usahanya bukan ½<i>k</i>(Δ<i>s</i>)², yang hanya akan memberikan ${g(0.5 * M.SPR.k * (M.SPR.s2 - M.SPR.s1) ** 2)} J: pegas sudah teregang sebelumnya.</p>`,
    cam: cam('work', 20, { az: 3, dy: 0.4 }), lit: 'wArea', look: {}, scene: 'work',
    fig: "Usaha adalah luas di bawah F",
  },
  {
    kicker: '3.2', title: "Prinsip usaha dan energi", sub: "T₁ + ΣU₁₋₂ = T₂",
    body: `
      <p class="lede">Menjumlahkan usaha setiap gaya pada sebuah partikel memberikan perubahan energi kinetiknya:</p>
      <div class="eq">${tex(String.raw`T_1 + \sum U_{1\to2} = T_2`)}</div>
      <p>Gambar diagram benda bebas, tentukan gaya mana yang melakukan usaha, jumlahkan usahanya sepanjang lintasan, dan lajunya diperoleh. Gaya yang tidak melakukan usaha (di sini gaya normal, reaksi sebuah pin) tidak pernah ikut serta.</p>
      <p>Bidang miring dari Bab 2 lagi: peti ${M.RAMP.m} kg dilepas pada lereng ${M.RAMP.deg}° dengan μ<sub>k</sub> = ${M.RAMP.mu}, setelah ${M.RAMP.d} m.</p>
      <div class="eq">${tex(String.raw`\begin{aligned} U_W &= mg\sin\theta\,d = ${n(M.U_W, 2)}\text{ J} \\ U_f &= -\mu_k mg\cos\theta\,d = ${n(M.U_F, 2)}\text{ J} \\ T_2 &= ${n(M.U_W, 2)} - ${n(-M.U_F, 2)} = ${n(M.T_END, 2)}\text{ J} \end{aligned}`)}</div>
      <p>jadi ${tex.inline(String.raw`v_2 = \sqrt{2T_2/m} = ${n(M.V_END, 2)}\text{ m/s}`)}, jawaban yang sama seperti yang diberikan ΣF = <i>ma</i>, tanpa mencari percepatan atau waktu. Batang-batang merekapnya saat peti meluncur: usaha berat (positif), usaha gesekan (negatif, ditunjukkan sebagai besarnya) dan energi kinetik yang tersisa dari keduanya.</p>
      <p>Prinsip ini berlaku juga untuk sistem partikel, jika usaha gaya-gaya dalam dihitung. Untuk benda-benda yang dihubungkan tali tak mulur yang kencang, usaha dalam itu saling meniadakan secara berpasangan.</p>`,
    cam: cam('ramp', 19.5, { az: -3, dx: -0.3 }), lit: 'rBars', look: {}, scene: 'ramp',
    fig: "Rekap usaha",
  },
  {
    kicker: '3.3', title: "Daya dan efisiensi", sub: "seberapa cepat usaha dilakukan",
    body: `
      <p class="lede"><b>Daya</b> adalah laju melakukan usaha. Untuk gaya pada partikel yang bergerak,</p>
      <div class="eq">${tex(String.raw`P = \frac{dU}{dt} = \mathbf F\cdot\mathbf v`)}</div>
      <p>diukur dalam watt (1 W = 1 J/s). Mesin dinilai dari daya yang dapat diberikannya, bukan dari usahanya: pengangkatan yang sama jika dilakukan lebih lambat membutuhkan motor yang lebih kecil.</p>
      <p>Sebuah takel mengangkat ${M.HOIST.m} kg dengan laju tetap ${M.HOIST.v} m/s. Pada laju konstan, tegangan kabel sama dengan berat, sehingga daya yang diberikan ke beban adalah</p>
      <div class="eq">${tex(String.raw`\begin{gathered} P_{\text{out}} = Tv = mgv \\ = (${M.HOIST.m})(${M.G})(${M.HOIST.v}) = ${n(M.P_OUT, 0)}\text{ W} \end{gathered}`)}</div>
      <p>Tidak ada mesin yang memberikan semua yang diterimanya; gesekan dan rugi-rugi listrik mengubah sebagian menjadi panas. <b>Efisiensi</b> adalah ${tex.inline(String.raw`\varepsilon = P_{\text{out}}/P_{\text{in}}`)}. Untuk motor yang efisiensinya ${g(M.HOIST.eff * 100)}%, ${tex.inline(String.raw`P_{\text{in}} = ${n(M.P_OUT, 0)}/${M.HOIST.eff} = ${n(M.P_IN / 1000, 2)}\text{ kW}`)}, dan ${g((M.P_IN - M.P_OUT) / 1000, 2)} kW hilang.</p>
      <p>Rumus yang sama menentukan ukuran mesin mobil: pada ${M.CAR.v} m/s melawan ${M.CAR.F} N hambatan udara dan hambatan gelinding, melaju stabil membutuhkan ${tex.inline(String.raw`Fv = ${n(M.P_CAR / 1000, 0)}\text{ kW}`)} pada roda, sekitar 20 tenaga kuda. Karena gaya hambat bertambah sebagai <i>v</i>², daya untuk melaju stabil bertambah sebagai <i>v</i>³.</p>`,
    cam: cam('hoist', 19.5, { az: 3, dx: -0.6 }), lit: 'hBars', look: {}, scene: 'hoist',
    fig: "Daya masuk, daya keluar",
  },
  {
    kicker: '3.4', title: "Gaya konservatif", sub: "usaha yang hanya bergantung pada titik ujung",
    body: `
      <p class="lede">Usaha gravitasi di antara dua titik adalah −<i>W</i>Δ<i>y</i> apa pun lintasannya; begitu juga usaha pegas, −½<i>k</i>(<i>s</i>₂² − <i>s</i>₁²). Gaya seperti ini bersifat <b>konservatif</b>, dan masing-masing memiliki <b>energi potensial</b> <i>V</i>, sehingga usahanya adalah ${tex.inline(String.raw`U_{1\to2} = V_1 - V_2`)}:</p>
      <div class="eq">${tex(String.raw`V_g = Wy \qquad V_e = \tfrac12 ks^2`)}</div>
      <p>Gaya adalah kemiringan potensial, menunjuk menuruni bukit: ${tex.inline(String.raw`\mathbf F = -\nabla V`)}. Gesekan dan gaya hambat tidak konservatif: usahanya bergantung pada seberapa jauh benda bergerak, dan selalu mengambil energi.</p>
      <p>Dua lintasan tanpa gesekan menghubungkan A, ${M.DROP.h} m di atas, ke B, ${M.DROP.w} m ke samping di bawah. Gravitasi melakukan usaha yang sama pada keduanya, sehingga bola tiba di B dengan laju yang sama pada kedua lintasan:</p>
      <div class="eq">${tex(String.raw`\begin{gathered} v_B = \sqrt{2gh} \\ = \sqrt{2(${M.G})(${M.DROP.h})} = ${n(M.V_DROP, 2)}\text{ m/s} \end{gathered}`)}</div>
      <p>Tetapi tidak pada waktu yang sama. Lintasan lurus memerlukan ${g(M.LINE.T, 2)} s; lintasan lengkung, yang menurun curam lebih dulu dan cepat mendapat laju, memerlukan ${g(M.CYC.T, 2)} s. Bentuknya adalah sikloid, lintasan tercepat di antara dua titik (brakistokron). Energi memberikan laju; hanya persamaan gerak yang memberikan waktu.</p>`,
    cam: cam('paths', 16.5, { az: -4 }), lit: 'cSpeed', look: {}, scene: 'paths',
    fig: "Penurunan sama, laju sama, waktu berbeda",
  },
  {
    kicker: '3.5', title: "Kekekalan energi", sub: "T₁ + V₁ = T₂ + V₂",
    body: `
      <p class="lede">Ketika setiap gaya yang melakukan usaha bersifat konservatif, usahanya dapat dipindahkan ke ruas lain sebagai energi potensial, dan yang tersisa adalah hukum kekekalan:</p>
      <div class="eq">${tex(String.raw`T_1 + V_1 = T_2 + V_2`)}</div>
      <p>Sebuah pegas peluncur, <i>k</i> = ${M.LAU.k} N/m, ditekan ${M.LAU.x} m terhadap balok ${M.LAU.m} kg dan dilepas ke lintasan licin yang melengkung ke atas. Semuanya dimulai sebagai energi pegas:</p>
      <div class="eq">${tex(String.raw`V_e = \tfrac12(${M.LAU.k})(${M.LAU.x})^2 = ${n(M.LAU_E, 1)}\text{ J}`)}</div>
      <p>Balok meninggalkan pegas pada ${tex.inline(String.raw`\sqrt{2(${n(M.LAU_E)})/${M.LAU.m}} = ${n(M.LAU_V0, 2)}\text{ m/s}`)}. Pada ${M.LAU_Y} m di atas lintasan, ${g(M.LAU.m * M.G * M.LAU_Y, 2)} J adalah energi gravitasi, sehingga</p>
      <div class="eq">${tex(String.raw`\begin{gathered} \tfrac12(${M.LAU.m})v^2 = ${n(M.LAU_E)} - ${n(M.LAU.m * M.G * M.LAU_Y, 3)} \\ \Rightarrow\ v = ${n(M.LAU_VY, 2)}\text{ m/s} \end{gathered}`)}</div>
      <p>Balok naik sampai seluruh ${g(M.LAU_E)} J menjadi energi gravitasi, pada ${tex.inline(String.raw`h = ${n(M.LAU_E)}/(${M.LAU.m} \cdot ${M.G}) = ${n(M.LAU_H, 2)}\text{ m}`)}, lalu meluncur kembali dan menekan pegas sejauh semula. Bentuk lintasan mengubah lamanya perjalanan, tetapi tidak mengubah setinggi apa balok mencapai.</p>
      <p>Dengan gesekan, tuliskan sebagai ${tex.inline(String.raw`T_1 + V_1 + U_{\text{nc}} = T_2 + V_2`)}, dengan usaha nonkonservatif <i>U</i><sub>nc</sub> bernilai negatif: energi yang menjadi panas.</p>`,
    cam: cam('launch', 21, { az: 3, dx: 0.8 }), lit: 'lBars', look: {}, scene: 'launch',
    fig: "Pegas, gravitasi, gerak: satu total",
  },
  {
    kicker: '3.6', title: "Energi dan gaya bersama: loop", sub: "seberapa tinggi harus mulai",
    body: `
      <p class="lede">Energi memberikan laju di setiap titik; persamaan arah normal kemudian memberikan gaya yang harus disediakan lintasan. Keduanya bersama-sama menjawab pertanyaan klasik: dari ketinggian berapa sebuah bola harus mulai agar dapat mengitari loop?</p>
      <p>Di puncak loop berjari-jari <i>R</i>, lintasan mendorong ke bawah dengan <i>N</i> dan gravitasi menarik ke bawah dengan <i>mg</i>; keduanya bersama-sama harus menyediakan <i>mv</i>²/<i>R</i>. Lintasan hanya dapat mendorong, sehingga <i>N</i> ≥ 0, dan laju paling lambat yang dapat dimiliki bola adalah</p>
      <div class="eq">${tex(String.raw`\begin{gathered} mg = \frac{mv_{\text{top}}^2}{R} \\ \Rightarrow\ v_{\text{top}} = \sqrt{gR} = ${n(M.V_TOP, 2)}\text{ m/s} \end{gathered}`)}</div>
      <p>untuk <i>R</i> = ${M.LOOP.R} m. Energi dari saat dilepas (diam, ketinggian <i>h</i>) sampai puncak (ketinggian 2<i>R</i>):</p>
      <div class="eq">${tex(String.raw`\begin{gathered} mgh = mg(2R) + \tfrac12 m(gR) \\ \Rightarrow\ h = 2.5R = ${n(M.H_MIN)}\text{ m} \end{gathered}`)}</div>
      <p>Lebih rendah dari itu dan bola meninggalkan lintasan sebelum mencapai puncak. Di dasar, lajunya ${g(M.V_BOT, 2)} m/s, dan lintasan harus mendorong ke atas dengan</p>
      <div class="eq">${tex(String.raw`\begin{gathered} N = mg + \frac{mv^2}{R} \\ = mg + 5mg = 6mg \end{gathered}`)}</div>
      <p>enam kali berat bola, untuk loop dan bola apa pun. (Bola yang sebenarnya juga menggelinding, dan sebagian energinya masuk ke putaran; Bab 6 memasukkannya kembali.)</p>`,
    cam: cam('loop', 22, { az: -2, dx: -0.4 }), lit: 'pNormal', look: {}, scene: 'loop',
    fig: "Tepat melewati loop",
  },
];

const P = (scene, s) => M.phase(scene, s);
const pen = s => M.penTh(P('open', s));
export const PLATES = {
  oPend: { text: `Bandul ${M.PEN.m} kg pada tali ${M.PEN.L} m, berayun dari ${M.PEN.deg}°.`, facts: s => [['angle', `${g(pen(s) * 180 / Math.PI, 1)}°`], ['height', `${g(M.PEN.L * (1 - Math.cos(pen(s))), 2)} m`]] },
  oVel: { text: "Kecepatan bandul, sepanjang busurnya.", facts: s => [['v', `${g(Math.sqrt(2 * Math.max(M.penT(pen(s)), 0) / M.PEN.m), 2)} m/s`]] },
  oBars: { text: "Energi kinetik T, energi potensial V (nol di dasar), dan jumlah keduanya.", facts: s => [['T', `${g(M.penT(pen(s)), 2)} J`], ['V', `${g(M.penV(pen(s)), 2)} J`], ["T + V", `${g(M.PEN_E, 2)} J`]] },
  wSpring: { text: `Pegas dengan kekakuan ${M.SPR.k} N/m. Gayanya ks, kembali menuju panjang bebasnya.`, facts: s => [['s', `${g(M.sprS(P('work', s)), 3)} m`], ['F', `${g(M.SPR.k * M.sprS(P('work', s)), 1)} N`]] },
  wBlock: { text: "Balok, ditarik keluar dan dilepas kembali di atas lantai licin.", facts: () => [] },
  wLine: { text: "Gaya terhadap regangan: F = ks.", facts: () => [['slope', `${M.SPR.k} N/m`]] },
  wArea: { text: "Luas di bawah garis dari s₁ sampai regangan saat ini: usaha yang dilakukan melawan pegas sejauh ini.", facts: s => { const sv = Math.max(M.sprS(P('work', s)), M.SPR.s1); return [['area', `${g(0.5 * M.SPR.k * (sv * sv - M.SPR.s1 ** 2), 2)} J`]]; } },
  rCrate: { text: "Peti, beratnya, gaya normal (tanpa usaha), dan gesekan.", facts: s => [['s', `${g(M.rampS(P('ramp', s)), 2)} m`]] },
  rBars: { text: "Usaha oleh berat (+), usaha oleh gesekan (−, digambar sebesar nilainya), dan energi kinetik yang tersisa dari keduanya.", facts: s => { const sd = M.rampS(P('ramp', s)), uw = M.U_W * sd / M.RAMP.d, uf = M.U_F * sd / M.RAMP.d; return [['U_W', `${g(uw, 1)} J`], ['U_f', `${g(uf, 1)} J`], ['T', `${g(uw + uf, 1)} J`]]; } },
  hMotor: { text: "Motor memutar drum yang menggulung kabel.", facts: () => [['P_in', `${g(M.P_IN / 1000, 2)} kW`], ['ε', `${M.HOIST.eff}`]] },
  hCrate: { text: `${M.HOIST.m} kg naik dengan laju konstan: tegangan sama dengan berat.`, facts: () => [['T', `${g(M.HOIST.m * M.G, 0)} N`], ['v', `${M.HOIST.v} m/s`]] },
  hBars: { text: "Daya masuk, daya ke beban, dan selisihnya yang hilang sebagai panas.", facts: () => [['P_out', `${g(M.P_OUT / 1000, 2)} kW`], ['lost', `${g((M.P_IN - M.P_OUT) / 1000, 3)} kW`]] },
  cLine: { text: "Lintasan lurus tanpa gesekan dari A ke B.", facts: () => [['time', `${g(M.LINE.T, 3)} s`]] },
  cCurve: { text: "Sikloid dari A ke B: curam lebih dulu, sehingga lajunya bertambah lebih awal.", facts: () => [['time', `${g(M.CYC.T, 3)} s`]] },
  cSpeed: { text: `Penurunan ${M.DROP.h} m memberikan √(2gh) di dasar pada lintasan tanpa gesekan mana pun.`, facts: () => [['v_B', `${g(M.V_DROP, 2)} m/s`]] },
  lTrack: { text: "Lintasan licin: datar, lalu melengkung naik sebagai y = (x − 2.5)²/2.5.", facts: () => [["titik puncak tercapai", `${g(M.LAU_H, 2)} m`]] },
  lSpring: { text: `Pegas ${M.LAU.k} N/m, ditekan ${M.LAU.x} m.`, facts: () => [['stored', `${g(M.LAU_E)} J`]] },
  lBlock: { text: `Balok ${M.LAU.m} kg.`, facts: s => { const [x, y] = M.lauPos(P('launch', s)); return [['height', `${g(y, 2)} m`], ['speed', `${g(M.lauV([x, y]), 2)} m/s`]]; } },
  lBars: { text: "Energi pegas, energi gravitasi, dan energi kinetik. Jumlahnya selalu sama, 40 J.", facts: s => { const [x, y] = M.lauPos(P('launch', s)), Ve = 0.5 * M.LAU.k * Math.max(-x, 0) ** 2, Vg = M.LAU.m * M.G * y; return [['V_e', `${g(Ve, 1)} J`], ['V_g', `${g(Vg, 1)} J`], ['T', `${g(Math.max(M.LAU_E - Ve - Vg, 0), 1)} J`]]; } },
  pTrack: { text: `Bidang miring menuju loop berjari-jari ${M.LOOP.R} m.`, facts: () => [["tinggi awal minimum", `${M.H_MIN} m`]] },
  pBall: { text: "Bola yang dilepas dari keadaan diam tepat pada 2.5R.", facts: s => { const [, y] = M.loopPos(P('loop', s)); return [['height', `${g(y, 2)} m`], ['speed', `${g(M.loopV([0, y]), 2)} m/s`]]; } },
  pNormal: { text: "Pada loop: dorongan lintasan dan berat. Di puncak dorongannya nol; di dasar 6mg.", facts: () => [["v di puncak", `${g(M.V_TOP, 2)} m/s`], ["N di dasar", `${g(M.N_BOT, 1)} N (untuk 1 kg)`]] },
  pBars: { text: "Energi gravitasi dan kinetik sepanjang jalan.", facts: () => [['total', `${g(M.LOOP.m * M.G * M.H_MIN, 2)} J`]] },
};
export const PRACTICE = {};   // the paid questions are in problems/workenergy.mjs
