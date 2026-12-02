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
    kicker: "Bab 3", title: "Kerja dan tenaga", sub: "apa yang daya lakukan sepanjang jarak",
    body: `
      <p class="lede">ΣF = <i>ma</i> memberikan pecutan pada satu ketika. Selalunya soalannya hanyalah seberapa laju sesuatu akan bergerak apabila ia sampai ke suatu tempat: di bawah bukit, di hujung tolakan spring. Mengamirkan hukum Newton sepanjang lintasan menjawabnya secara terus, tanpa masa di dalamnya.</p>
      <p>Tulis bahagian tangen hukum itu sebagai ${tex.inline(String.raw`F_t = m v\,dv/ds`)} dan amirkan dari kedudukan 1 ke kedudukan 2:</p>
      <div class="eq">${tex(String.raw`\int_{s_1}^{s_2} F_t\,ds = \tfrac12 m v_2^2 - \tfrac12 m v_1^2`)}</div>
      <p>Sebelah kiri ialah <b>kerja</b> yang dilakukan oleh daya; sebelah kanan ialah perubahan <b>tenaga kinetik</b> ${tex.inline(String.raw`T = \tfrac12 mv^2`)}. Kedua-duanya skalar, diukur dalam joule (1 J = 1 N·m), jadi tiada arah yang perlu dileraikan.</p>
      <p>Bandul ${M.PEN.m} kg, panjang ${M.PEN.L} m, dilepaskan dari ${M.PEN.deg}°. Graviti melakukan kerja ${g(M.PEN_E, 2)} J semasa turun, jadi di bawah ${tex.inline(String.raw`v = \sqrt{2(${n(M.PEN_E, 2)})/${M.PEN.m}} = ${n(M.PEN_V, 2)}\text{ m/s}`)}, walau apa pun bentuk lengkungnya. Kemudian ia memulangkan kerja itu semasa naik. Bar menunjukkan tenaga bergerak antara kinetik dan keupayaan manakala jumlahnya kekal.</p>
`,
    cam: cam('open', 19, { az: -4, el: 5, dx: -0.2 }), lit: 'oBars', look: {}, scene: 'open',
    fig: "T dan V bertukar tempat",
  },
  {
    kicker: '3.1', title: "Kerja oleh daya", sub: "daya darab jarak, sepanjang gerakan",
    body: `
      <p class="lede">Daya <b>F</b> melakukan kerja ${tex.inline(String.raw`U = \int \mathbf F\cdot d\mathbf r`)} apabila titik tindakannya bergerak. Hanya bahagian daya sepanjang gerakan yang dikira: daya pada sudut tegak dengan gerakan, seperti daya normal pada jasad yang menggelongsor di atas permukaan, tidak melakukan kerja.</p>
      <ul>
        <li><b>Daya malar</b> pada sudut θ kepada gerakan lurus Δ<i>s</i>: ${tex.inline(String.raw`U = F\cos\theta\,\Delta s`)}. Tarikan ${M.CF.F} N pada ${M.CF.deg}° sejauh ${M.CF.d} m melakukan ${g(M.U_CF, 1)} J.</li>
        <li><b>Berat</b>: ${tex.inline(String.raw`U = -W\,\Delta y`)}, negatif ketika naik, positif ketika turun, walau apa pun lintasannya.</li>
        <li><b>Spring</b> berkekakuan <i>k</i>, dengan regangan <i>s</i> daripada panjang bebasnya: ${tex.inline(String.raw`U = -\tfrac12 k(s_2^2 - s_1^2)`)} pada jasad yang dipasang padanya.</li>
        <li><b>Geseran kinetik</b>: ${tex.inline(String.raw`U = -\mu_k N\,\Delta s`)}, sentiasa negatif, dan ia bergantung pada panjang lintasan.</li>
      </ul>
      <p>Pada graf daya melawan kedudukan, kerja ialah luas di bawah lengkung. Daya spring <i>ks</i> ialah garis lurus, jadi kerja antara dua regangan ialah trapezium. Menarik bongkah dari ${M.SPR.s1} m ke ${M.SPR.s2} m melawan spring ${M.SPR.k} N/m, spring melakukan</p>
      <div class="eq">${tex(String.raw`U = -\tfrac12(${M.SPR.k})(${M.SPR.s2}^2 - ${M.SPR.s1}^2) = ${n(M.U_SPR, 2)}\text{ J}`)}</div>
      <p>pada bongkah. Ia negatif kerana spring menarik balik manakala bongkah bergerak keluar; apabila dilepaskan kembali, spring melakukan +${g(-M.U_SPR)} J. Kerja itu bukan ½<i>k</i>(Δ<i>s</i>)², yang hanya akan memberikan ${g(0.5 * M.SPR.k * (M.SPR.s2 - M.SPR.s1) ** 2)} J: spring sudah pun diregang.</p>
`,
    cam: cam('work', 20, { az: 3, dy: 0.4 }), lit: 'wArea', look: {}, scene: 'work',
    fig: "Kerja ialah luas di bawah F",
  },
  {
    kicker: '3.2', title: "Prinsip kerja dan tenaga", sub: "T₁ + ΣU₁₋₂ = T₂",
    body: `
      <p class="lede">Menjumlahkan kerja setiap daya pada zarah memberikan perubahan tenaga kinetiknya:</p>
      <div class="eq">${tex(String.raw`T_1 + \sum U_{1\to2} = T_2`)}</div>
      <p>Lukis gambar rajah jasad bebas, tentukan daya mana yang melakukan kerja, jumlahkan kerjanya sepanjang lintasan, dan lajunya diperoleh. Daya yang tidak melakukan kerja (daya normal di sini, tindak balas pin) tidak pernah masuk.</p>
      <p>Satah condong dalam Bab 2 sekali lagi: peti ${M.RAMP.m} kg dilepaskan pada cerun ${M.RAMP.deg}° dengan μ<sub>k</sub> = ${M.RAMP.mu}, selepas ${M.RAMP.d} m.</p>
      <div class="eq">${tex(String.raw`\begin{aligned} U_W &= mg\sin\theta\,d = ${n(M.U_W, 2)}\text{ J} \\ U_f &= -\mu_k mg\cos\theta\,d = ${n(M.U_F, 2)}\text{ J} \\ T_2 &= ${n(M.U_W, 2)} - ${n(-M.U_F, 2)} = ${n(M.T_END, 2)}\text{ J} \end{aligned}`)}</div>
      <p>jadi ${tex.inline(String.raw`v_2 = \sqrt{2T_2/m} = ${n(M.V_END, 2)}\text{ m/s}`)}, jawapan yang sama seperti yang diberikan oleh ΣF = <i>ma</i>, tanpa mencari pecutan atau masa. Bar mengira jumlahnya semasa peti menggelongsor: kerja berat (positif), kerja geseran (negatif, ditunjukkan sebagai magnitudnya) dan tenaga kinetik yang tinggal daripadanya.</p>
      <p>Prinsip ini terpakai kepada sistem zarah juga, jika kerja daya dalaman dikira. Bagi jasad yang disambung oleh tali tak boleh regang yang tegang, kerja dalaman itu saling membatalkan secara berpasangan.</p>
`,
    cam: cam('ramp', 19.5, { az: -3, dx: -0.3 }), lit: 'rBars', look: {}, scene: 'ramp',
    fig: "Perkiraan kerja",
  },
  {
    kicker: '3.3', title: "Kuasa dan kecekapan", sub: "kadar kerja dilakukan",
    body: `
      <p class="lede"><b>Kuasa</b> ialah kadar melakukan kerja. Bagi daya pada zarah yang bergerak,</p>
      <div class="eq">${tex(String.raw`P = \frac{dU}{dt} = \mathbf F\cdot\mathbf v`)}</div>
      <p>diukur dalam watt (1 W = 1 J/s). Mesin dinilai berdasarkan kuasa yang boleh disalurkannya, bukan kerja: angkatan yang sama yang dilakukan perlahan-lahan memerlukan motor yang lebih kecil.</p>
      <p>Kerekan mengangkat ${M.HOIST.m} kg pada ${M.HOIST.v} m/s yang tetap. Pada laju malar, tegangan kabel sama dengan berat, jadi kuasa yang disalurkan kepada beban ialah</p>
      <div class="eq">${tex(String.raw`\begin{gathered} P_{\text{out}} = Tv = mgv \\ = (${M.HOIST.m})(${M.G})(${M.HOIST.v}) = ${n(M.P_OUT, 0)}\text{ W} \end{gathered}`)}</div>
      <p>Tiada mesin yang menyalurkan semua yang diterimanya; geseran dan kehilangan elektrik menukarkan sebahagian kepada haba. <b>Kecekapan</b> ialah ${tex.inline(String.raw`\varepsilon = P_{\text{out}}/P_{\text{in}}`)}. Bagi motor yang ${g(M.HOIST.eff * 100)}% cekap, ${tex.inline(String.raw`P_{\text{in}} = ${n(M.P_OUT, 0)}/${M.HOIST.eff} = ${n(M.P_IN / 1000, 2)}\text{ kW}`)}, dan ${g((M.P_IN - M.P_OUT) / 1000, 2)} kW hilang.</p>
      <p>Formula yang sama menentukan saiz enjin kereta: pada ${M.CAR.v} m/s melawan ${M.CAR.F} N seretan dan rintangan golekan, pelayaran memerlukan ${tex.inline(String.raw`Fv = ${n(M.P_CAR / 1000, 0)}\text{ kW}`)} pada roda, kira-kira 20 kuasa kuda. Oleh sebab seretan bertambah sebagai <i>v</i>², kuasa untuk belayar bertambah sebagai <i>v</i>³.</p>
`,
    cam: cam('hoist', 19.5, { az: 3, dx: -0.6 }), lit: 'hBars', look: {}, scene: 'hoist',
    fig: "Kuasa masuk, kuasa keluar",
  },
  {
    kicker: '3.4', title: "Daya konservatif", sub: "kerja yang hanya bergantung pada kedua-dua hujung",
    body: `
      <p class="lede">Kerja graviti antara dua titik ialah −<i>W</i>Δ<i>y</i> walau apa pun lintasan yang diambil; begitu juga kerja spring, −½<i>k</i>(<i>s</i>₂² − <i>s</i>₁²). Daya seperti ini ialah <b>konservatif</b>, dan masing-masing mempunyai <b>tenaga keupayaan</b> <i>V</i>, supaya kerjanya ialah ${tex.inline(String.raw`U_{1\to2} = V_1 - V_2`)}:</p>
      <div class="eq">${tex(String.raw`V_g = Wy \qquad V_e = \tfrac12 ks^2`)}</div>
      <p>Daya ialah kecerunan keupayaan, menghala menuruni bukit: ${tex.inline(String.raw`\mathbf F = -\nabla V`)}. Geseran dan seretan tidak konservatif: kerjanya bergantung pada sejauh mana jasad bergerak, dan ia sentiasa mengeluarkan tenaga.</p>
      <p>Dua landasan tanpa geseran menyambungkan A, ${M.DROP.h} m di atas, ke B, ${M.DROP.w} m melintang di bawah. Graviti melakukan kerja yang sama pada kedua-duanya, jadi bola sampai di B dengan laju yang sama sama ada melalui landasan mana pun:</p>
      <div class="eq">${tex(String.raw`\begin{gathered} v_B = \sqrt{2gh} \\ = \sqrt{2(${M.G})(${M.DROP.h})} = ${n(M.V_DROP, 2)}\text{ m/s} \end{gathered}`)}</div>
      <p>Tetapi tidak pada masa yang sama. Landasan lurus mengambil ${g(M.LINE.T, 2)} s; yang melengkung, yang menurun curam dahulu dan mendapat laju awal, mengambil ${g(M.CYC.T, 2)} s. Bentuknya ialah sikloid, laluan terpantas antara dua titik (brakistokron). Tenaga memberikan laju; hanya persamaan gerakan yang memberikan masa.</p>
`,
    cam: cam('paths', 16.5, { az: -4 }), lit: 'cSpeed', look: {}, scene: 'paths',
    fig: "Penurunan sama, laju sama, masa berbeza",
  },
  {
    kicker: '3.5', title: "Keabadian tenaga", sub: "T₁ + V₁ = T₂ + V₂",
    body: `
      <p class="lede">Apabila setiap daya yang melakukan kerja ialah konservatif, kerjanya boleh dipindahkan ke sebelah lagi sebagai tenaga keupayaan, dan yang tinggal ialah hukum keabadian:</p>
      <div class="eq">${tex(String.raw`T_1 + V_1 = T_2 + V_2`)}</div>
      <p>Spring pelancar, <i>k</i> = ${M.LAU.k} N/m, dimampatkan ${M.LAU.x} m terhadap bongkah ${M.LAU.m} kg dan dilepaskan ke landasan licin yang melengkung ke atas. Segala-galanya bermula sebagai tenaga spring:</p>
      <div class="eq">${tex(String.raw`V_e = \tfrac12(${M.LAU.k})(${M.LAU.x})^2 = ${n(M.LAU_E, 1)}\text{ J}`)}</div>
      <p>Ia meninggalkan spring pada ${tex.inline(String.raw`\sqrt{2(${n(M.LAU_E)})/${M.LAU.m}} = ${n(M.LAU_V0, 2)}\text{ m/s}`)}. Pada ${M.LAU_Y} m ke atas landasan, ${g(M.LAU.m * M.G * M.LAU_Y, 2)} J ialah tenaga graviti, jadi</p>
      <div class="eq">${tex(String.raw`\begin{gathered} \tfrac12(${M.LAU.m})v^2 = ${n(M.LAU_E)} - ${n(M.LAU.m * M.G * M.LAU_Y, 3)} \\ \Rightarrow\ v = ${n(M.LAU_VY, 2)}\text{ m/s} \end{gathered}`)}</div>
      <p>Ia mendaki sehingga seluruh ${g(M.LAU_E)} J menjadi tenaga graviti, pada ${tex.inline(String.raw`h = ${n(M.LAU_E)}/(${M.LAU.m} \cdot ${M.G}) = ${n(M.LAU_H, 2)}\text{ m}`)}, kemudian menggelongsor balik dan memampatkan spring sejauh ia bermula. Bentuk landasan mengubah berapa lama perjalanan itu, tetapi bukan ketinggian yang dicapai bongkah.</p>
      <p>Dengan geseran, tulis sebagai ${tex.inline(String.raw`T_1 + V_1 + U_{\text{nc}} = T_2 + V_2`)}, dengan kerja tak konservatif <i>U</i><sub>nc</sub> negatif: tenaga yang menjadi haba.</p>
`,
    cam: cam('launch', 21, { az: 3, dx: 0.8 }), lit: 'lBars', look: {}, scene: 'launch',
    fig: "Spring, graviti, gerakan: satu jumlah",
  },
  {
    kicker: '3.6', title: "Tenaga dan daya bersama: gelung", sub: "setinggi mana untuk bermula",
    body: `
      <p class="lede">Tenaga memberikan laju pada setiap titik; persamaan arah normal kemudian memberikan daya yang mesti dibekalkan oleh landasan. Bersama-sama, ia menjawab soalan klasik: dari ketinggian berapakah bola mesti bermula untuk melepasi gelung?</p>
      <p>Di puncak gelung berjejari <i>R</i>, landasan menolak ke bawah dengan <i>N</i> dan graviti menarik ke bawah dengan <i>mg</i>; bersama-sama kedua-duanya mesti membekalkan <i>mv</i>²/<i>R</i>. Landasan hanya boleh menolak, jadi <i>N</i> ≥ 0, dan laju paling perlahan yang boleh dicapai bola ialah</p>
      <div class="eq">${tex(String.raw`\begin{gathered} mg = \frac{mv_{\text{top}}^2}{R} \\ \Rightarrow\ v_{\text{top}} = \sqrt{gR} = ${n(M.V_TOP, 2)}\text{ m/s} \end{gathered}`)}</div>
      <p>bagi <i>R</i> = ${M.LOOP.R} m. Tenaga dari pelepasan (rehat, ketinggian <i>h</i>) ke puncak (ketinggian 2<i>R</i>):</p>
      <div class="eq">${tex(String.raw`\begin{gathered} mgh = mg(2R) + \tfrac12 m(gR) \\ \Rightarrow\ h = 2.5R = ${n(M.H_MIN)}\text{ m} \end{gathered}`)}</div>
      <p>Jika lebih rendah, bola meninggalkan landasan sebelum sampai ke puncak. Di bawah ia bergerak pada ${g(M.V_BOT, 2)} m/s, dan landasan mesti menolak ke atas dengan</p>
      <div class="eq">${tex(String.raw`\begin{gathered} N = mg + \frac{mv^2}{R} \\ = mg + 5mg = 6mg \end{gathered}`)}</div>
      <p>enam kali berat bola, bagi sebarang gelung dan sebarang bola. (Bola sebenar juga bergolek, dan sebahagian tenaganya menjadi putaran; Bab 6 meletakkannya semula.)</p>
`,
    cam: cam('loop', 22, { az: -2, dx: -0.4 }), lit: 'pNormal', look: {}, scene: 'loop',
    fig: "Tepat mengelilingi gelung",
  },
];

const P = (scene, s) => M.phase(scene, s);
const pen = s => M.penTh(P('open', s));
export const PLATES = {
  oPend: { text: `Ladung ${M.PEN.m} kg pada tali ${M.PEN.L} m, berayun dari ${M.PEN.deg}°.`, facts: s => [['angle', `${g(pen(s) * 180 / Math.PI, 1)}°`], ['height', `${g(M.PEN.L * (1 - Math.cos(pen(s))), 2)} m`]] },
  oVel: { text: "Halaju ladung, sepanjang lengkungnya.", facts: s => [['v', `${g(Math.sqrt(2 * Math.max(M.penT(pen(s)), 0) / M.PEN.m), 2)} m/s`]] },
  oBars: { text: "Tenaga kinetik T, tenaga keupayaan V (sifar di bawah), dan jumlah kedua-duanya.", facts: s => [['T', `${g(M.penT(pen(s)), 2)} J`], ['V', `${g(M.penV(pen(s)), 2)} J`], ["T + V", `${g(M.PEN_E, 2)} J`]] },
  wSpring: { text: `Spring berkekakuan ${M.SPR.k} N/m. Dayanya ialah ks, kembali ke arah panjang bebasnya.`, facts: s => [['s', `${g(M.sprS(P('work', s)), 3)} m`], ['F', `${g(M.SPR.k * M.sprS(P('work', s)), 1)} N`]] },
  wBlock: { text: "Bongkah, ditarik keluar dan dilepaskan kembali pada lantai licin.", facts: () => [] },
  wLine: { text: "Daya melawan regangan: F = ks.", facts: () => [['slope', `${M.SPR.k} N/m`]] },
  wArea: { text: "Luas di bawah garis dari s₁ ke regangan semasa: kerja yang dilakukan melawan spring setakat ini.", facts: s => { const sv = Math.max(M.sprS(P('work', s)), M.SPR.s1); return [['area', `${g(0.5 * M.SPR.k * (sv * sv - M.SPR.s1 ** 2), 2)} J`]]; } },
  rCrate: { text: "Peti, beratnya, daya normal (tiada kerja) dan geseran.", facts: s => [['s', `${g(M.rampS(P('ramp', s)), 2)} m`]] },
  rBars: { text: "Kerja oleh berat (+), kerja oleh geseran (−, dilukis mengikut magnitudnya), dan tenaga kinetik yang tinggal daripadanya.", facts: s => { const sd = M.rampS(P('ramp', s)), uw = M.U_W * sd / M.RAMP.d, uf = M.U_F * sd / M.RAMP.d; return [['U_W', `${g(uw, 1)} J`], ['U_f', `${g(uf, 1)} J`], ['T', `${g(uw + uf, 1)} J`]]; } },
  hMotor: { text: "Motor memutarkan dram yang menggulung kabel.", facts: () => [['P_in', `${g(M.P_IN / 1000, 2)} kW`], ['ε', `${M.HOIST.eff}`]] },
  hCrate: { text: `${M.HOIST.m} kg naik pada laju malar: tegangan sama dengan berat.`, facts: () => [['T', `${g(M.HOIST.m * M.G, 0)} N`], ['v', `${M.HOIST.v} m/s`]] },
  hBars: { text: "Kuasa masuk, kuasa ke beban, dan perbezaan yang hilang sebagai haba.", facts: () => [['P_out', `${g(M.P_OUT / 1000, 2)} kW`], ['lost', `${g((M.P_IN - M.P_OUT) / 1000, 3)} kW`]] },
  cLine: { text: "Landasan lurus tanpa geseran dari A ke B.", facts: () => [['time', `${g(M.LINE.T, 3)} s`]] },
  cCurve: { text: "Sikloid dari A ke B: curam dahulu, jadi ia mendapat laju lebih awal.", facts: () => [['time', `${g(M.CYC.T, 3)} s`]] },
  cSpeed: { text: `Penurunan ${M.DROP.h} m memberikan √(2gh) di bawah pada sebarang landasan tanpa geseran.`, facts: () => [['v_B', `${g(M.V_DROP, 2)} m/s`]] },
  lTrack: { text: "Landasan licin: rata, kemudian melengkung ke atas sebagai y = (x − 2.5)²/2.5.", facts: () => [["puncak dicapai", `${g(M.LAU_H, 2)} m`]] },
  lSpring: { text: `Spring ${M.LAU.k} N/m, dimampatkan ${M.LAU.x} m.`, facts: () => [['stored', `${g(M.LAU_E)} J`]] },
  lBlock: { text: `Bongkah ${M.LAU.m} kg.`, facts: s => { const [x, y] = M.lauPos(P('launch', s)); return [['height', `${g(y, 2)} m`], ['speed', `${g(M.lauV([x, y]), 2)} m/s`]]; } },
  lBars: { text: "Tenaga spring, tenaga graviti dan tenaga kinetik. Kesemuanya sentiasa berjumlah 40 J yang sama.", facts: s => { const [x, y] = M.lauPos(P('launch', s)), Ve = 0.5 * M.LAU.k * Math.max(-x, 0) ** 2, Vg = M.LAU.m * M.G * y; return [['V_e', `${g(Ve, 1)} J`], ['V_g', `${g(Vg, 1)} J`], ['T', `${g(Math.max(M.LAU_E - Ve - Vg, 0), 1)} J`]]; } },
  pTrack: { text: `Satah condong ke dalam gelung berjejari ${M.LOOP.R} m.`, facts: () => [["ketinggian mula terendah", `${M.H_MIN} m`]] },
  pBall: { text: "Bola dilepaskan dari keadaan rehat tepat pada 2.5R.", facts: s => { const [, y] = M.loopPos(P('loop', s)); return [['height', `${g(y, 2)} m`], ['speed', `${g(M.loopV([0, y]), 2)} m/s`]]; } },
  pNormal: { text: "Pada gelung: tolakan landasan dan berat. Di puncak tolakan ialah sifar; di bawah ia ialah 6mg.", facts: () => [["v di puncak", `${g(M.V_TOP, 2)} m/s`], ["N di bawah", `${g(M.N_BOT, 1)} N (bagi 1 kg)`]] },
  pBars: { text: "Tenaga graviti dan tenaga kinetik sepanjang perjalanan.", facts: () => [['total', `${g(M.LOOP.m * M.G * M.H_MIN, 2)} J`]] },
};
export const PRACTICE = {};   // the paid questions are in problems/workenergy.mjs
