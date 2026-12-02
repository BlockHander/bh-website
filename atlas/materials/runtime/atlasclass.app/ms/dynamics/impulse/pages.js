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
    kicker: "Bab 4", title: "Impuls dan momentum", sub: "apa yang daya lakukan dalam suatu masa",
    body: `
      <p class="lede">Bab 3 mengamirkan hukum Newton sepanjang lintasan dan menghasilkan kerja dan tenaga. Mengamirkannya terhadap masa pula memberikan satu lagi peraturan perakaunan utama dalam mekanik: <b>impuls</b> suatu daya mengubah <b>momentum</b> jasad yang dikenakannya.</p>
      <div class="eq">${tex(String.raw`\int_{t_1}^{t_2}\mathbf F\,dt = m\mathbf v_2 - m\mathbf v_1`)}</div>
      <p>Ia alat yang paling sesuai apabila daya sangat besar dan singkat, sehingga tiada siapa dapat mengukurnya dari saat ke saat. Sebuah bat mengenai besbol ${M.BAT.m} kg yang datang pada ${M.BAT.u} m/s dan menghantarnya kembali pada ${M.BAT.v} m/s. Dengan mengambil arah keluar sebagai positif, impulsnya ialah</p>
      <div class="eq">${tex(String.raw`\begin{gathered} J = m(v_2 - v_1) \\ = ${M.BAT.m}\,(${M.BAT.v} - (-${M.BAT.u})) = ${n(M.J_BAT, 2)}\text{ N}\cdot\text{s} \end{gathered}`)}</div>
      <p>Sepanjang sentuhan lebih kurang ${M.BAT.tau * 1000} ms, itu ialah daya purata ${tex.inline(String.raw`J/\Delta t \approx ${n(M.F_AVG / 1000, 1)}\text{ kN}`)}, hampir menyamai berat sebuah kereta kecil. Daya sebenar naik dan turun: dilukis di sini sebagai denyut licin dengan luas yang sama, ia memuncak hampir ${n(M.F_PK / 1000, 1)} kN. Hanya luas yang penting bagi bola.</p>
`,
    cam: cam('open', 19, { az: -3, el: 4 }), lit: 'bPulse', look: {}, scene: 'open',
    fig: "Luas di bawah denyut",
  },
  {
    kicker: '4.1', title: "Impuls dan momentum linear", sub: "mv₁ + Σ∫F dt = mv₂",
    body: `
      <p class="lede"><b>Momentum linear</b> suatu zarah ialah ${tex.inline(String.raw`\mathbf L = m\mathbf v`)}, vektor dalam arah halajunya, diukur dalam kg·m/s (sama dengan N·s). Menulis ΣF = <i>m</i> d<b>v</b>/d<i>t</i> dan mengamirkan:</p>
      <div class="eq">${tex(String.raw`m\mathbf v_1 + \sum\int_{t_1}^{t_2}\mathbf F\,dt = m\mathbf v_2`)}</div>
      <p>Ia persamaan vektor, jadi ia benar bagi setiap arah secara berasingan. Ia alat yang tepat apabila daya diberikan sebagai fungsi <b>masa</b>, sebagaimana kerja dan tenaga apabila daya diberikan sebagai fungsi kedudukan.</p>
      <p>Sebuah peti ${M.CR.m} kg terletak di atas lantai dengan μ = ${M.CR.mu}. Tolakan ${tex.inline(String.raw`P = ${M.CR.k}t`)} N bertindak selama ${M.CR.T} s. Geseran boleh menahan sehingga ${tex.inline(String.raw`\mu mg = ${n(M.F_FR, 2)}\text{ N}`)}, jadi peti hanya mula menggelongsor pada ${tex.inline(String.raw`t_0 = ${n(M.F_FR, 2)}/${M.CR.k} = ${n(M.T0, 3)}\text{ s}`)}. Selepas itu, secara mengufuk:</p>
      <div class="eq">${tex(String.raw`\begin{aligned} ${M.CR.m}\,v_2 &= \int_{t_0}^{4} ${M.CR.k}t\,dt - ${n(M.F_FR, 2)}\,(4 - t_0) \\ v_2 &= ${n(M.V_CR, 1)}\text{ m/s} \end{aligned}`)}</div>
      <p>Tolakan sahaja menyampaikan ${tex.inline(String.raw`\int_0^4 ${M.CR.k}t\,dt = ${M.J_P}\text{ N}\cdot\text{s}`)}, tetapi bahagian sebelum <i>t</i><sub>0</sub> hanya melawan geseran statik, dan geseran mengambil bahagiannya selepas itu. Pada graf, momentum peti ialah luas antara tolakan dan geseran.</p>
`,
    cam: cam('crate', 21.5, { az: 2 }), lit: 'kImp', look: {}, scene: 'crate',
    fig: "Momentum ialah luas antara P dan f",
  },
  {
    kicker: '4.2', title: "Keabadian momentum linear", sub: "apabila impuls luar ialah sifar",
    body: `
      <p class="lede">Apabila dua jasad menolak satu sama lain, daya itu sama besar dan bertentangan arah serta bertindak selama masa yang sama, jadi impuls kedua-duanya saling membatalkan. Jika tiada apa-apa di luar pasangan itu memberikan impuls sepanjang sesuatu arah, jumlah momentum sepanjang arah itu tidak berubah:</p>
      <div class="eq">${tex(String.raw`\sum m\mathbf v_1 = \sum m\mathbf v_2`)}</div>
      <p>Berat dan daya normal pada tanah rata adalah menegak, jadi momentum terabadi secara mengufuk. Daya yang kecil dan hanya bertindak semasa perlanggaran singkat (rintangan golekan, di sini) juga memberikan impuls yang boleh diabaikan.</p>
      <p>Sebuah gerabak ${M.CPL.m1} kg yang bergolek pada ${M.CPL.u1} m/s melanggar gerabak ${M.CPL.m2} kg yang pegun, lalu kedua-duanya bergandingan:</p>
      <div class="eq">${tex(String.raw`\begin{gathered} ${M.CPL.m1}(${M.CPL.u1}) + 0 = (${M.CPL.m1} + ${M.CPL.m2})\,v \\ v = ${n(M.V_CPL, 3)}\text{ m/s} \end{gathered}`)}</div>
      <p>Momentum kekal, tetapi tenaga tidak: tenaga kinetik menurun daripada ${g(M.KE1 / 1000, 1)} kJ kepada ${g(M.KE2 / 1000, 2)} kJ, dan ${g(M.KE_LOST, 0)} J (${g(M.KE_LOST / M.KE1 * 100, 0)}%) pergi ke pengganding, bunyi dan haba. Kerja dan tenaga tidak dapat memberikan jawapan di sini, kerana tiada siapa tahu kerja oleh daya penggandingan; momentum tidak memerlukannya.</p>
`,
    cam: cam('couple', 24, { az: -2, dx: 0.6, dy: -0.4 }), lit: 'uBars', look: {}, scene: 'couple',
    fig: "Jumlahnya kekal",
  },
  {
    kicker: '4.3', title: "Hentaman", sub: "pekali restitusi",
    body: `
      <p class="lede">Dalam <b>hentaman memusat</b>, kedua-dua jasad bergerak sepanjang garis yang menyambungkan pusat jisimnya. Momentum terabadi sepanjang hentaman, tetapi itu hanya satu persamaan bagi dua laju akhir yang tidak diketahui. Persamaan kedua datang daripada seberapa kenyal sentuhan itu.</p>
      <p><b>Pekali restitusi</b> membandingkan laju ia berpisah dengan laju ia menghampiri:</p>
      <div class="eq">${tex(String.raw`e = \frac{v'_B - v'_A}{u_A - u_B}`)}</div>
      <p>Ia bergantung pada bahan dan laju hentaman, dan berjulat daripada 1 (<b>kenyal</b> sempurna: tiada tenaga hilang) hingga 0 (<b>plastik</b> sempurna: kedua-duanya melekat bersama, seperti gerabak keretapi tadi).</p>
      <p>Bola A, ${M.CI.mA} kg pada ${M.CI.uA} m/s, menghentam bola B, ${M.CI.mB} kg yang pegun, dengan e = ${M.CI.e}:</p>
      <div class="eq">${tex(String.raw`\begin{aligned} ${M.CI.mA}(${M.CI.uA}) + 0 &= ${M.CI.mA}\,v'_A + ${M.CI.mB}\,v'_B \\ v'_B - v'_A &= ${M.CI.e}\,(${M.CI.uA}) = ${M.CI.e * M.CI.uA} \end{aligned}`)}</div>
      <p>jadi ${tex.inline(String.raw`v'_A = ${g(M.CI_OUT.v1)}`)} dan ${tex.inline(String.raw`v'_B = ${g(M.CI_OUT.v2)}\text{ m/s}`)}: A berhenti serta-merta. Tenaga kinetik jatuh daripada ${g(M.CI_KE[0])} J kepada ${g(M.CI_KE[1])} J. Dengan e = 1, A akan melantun balik pada ${g(-M.CI_EL.v1)} m/s dan B bergerak pergi pada ${g(M.CI_EL.v2)}; dengan e = 0 kedua-duanya akan terus bergerak pada ${g(M.CI_PL.v1)}. Graf menunjukkan setiap kes di antaranya.</p>
`,
    cam: cam('central', 20, { az: 2, dy: 0.3 }), lit: 'eGraph', look: {}, scene: 'central',
    fig: "Lantunan, ditentukan oleh e",
  },
  {
    kicker: '4.4', title: "Hentaman serong", sub: "sepanjang garis hentaman, dan melintanginya",
    body: `
      <p class="lede">Apabila halaju tidak sepanjang garis yang menyambungkan pusat, leraikan setiap satu kepada bahagian sepanjang <b>garis hentaman</b> <i>n</i> (melalui kedua-dua pusat ketika sentuhan) dan bahagian melintanginya, <i>t</i>.</p>
      <ul>
        <li><b>Sepanjang n</b>, hentaman bertindak: momentum terabadi bagi pasangan itu, dan peraturan restitusi terpakai, sama seperti dalam hentaman memusat.</li>
        <li><b>Sepanjang t</b>, permukaan licin hanya menolak sepanjang <i>n</i>, jadi momentum setiap jasad, dan halajunya, tidak berubah.</li>
      </ul>
      <p>Dua cakera licin yang serupa: A bergerak pada ${M.OB.u} m/s dan menghentam B yang pegun, dengan garis hentaman ${M.OB.deg}° daripada lintasan A dan e = ${M.OB.e}. Halaju A mempunyai ${tex.inline(String.raw`${M.OB.u}\cos ${M.OB.deg}° = ${n(M.UN, 2)}`)} sepanjang <i>n</i> dan ${tex.inline(String.raw`${M.OB.u}\sin ${M.OB.deg}° = ${n(M.UT, 2)}`)} melintanginya. Sepanjang <i>n</i>, dengan jisim yang sama:</p>
      <div class="eq">${tex(String.raw`\begin{gathered} v'_{An} + v'_{Bn} = ${n(M.UN, 2)} \\ v'_{Bn} - v'_{An} = ${M.OB.e}\,(${n(M.UN, 2)}) \\ v'_{An} = ${n(M.VAN, 3)}, \quad v'_{Bn} = ${n(M.VBN, 3)}\text{ m/s} \end{gathered}`)}</div>
      <p>B bergerak pergi sepanjang <i>n</i> pada ${g(M.VB_OB, 2)} m/s. A mengekalkan ${n(M.UT, 2)} m/s melintangi garis itu, jadi ia bergerak pergi pada ${tex.inline(String.raw`\sqrt{${n(M.VAN, 3)}^2 + ${n(M.UT, 2)}^2} = ${n(M.VA_OB, 2)}\text{ m/s}`)}, terpesong menjauhi B. (Dengan e = 1 kedua-duanya akan bergerak pergi tepat pada sudut tegak, seperti yang diketahui pemain biliard.)</p>
`,
    cam: cam('oblique', 19, { el: 6 }), lit: 'qComp', look: {}, scene: 'oblique',
    fig: "Dua bahagian, dua peraturan",
  },
  {
    kicker: '4.5', title: "Momentum sudut", sub: "momen momentum",
    body: `
      <p class="lede"><b>Momentum sudut</b> suatu zarah pada titik O ialah momen momentum lurusnya pada O:</p>
      <div class="eq">${tex(String.raw`\mathbf H_O = \mathbf r\times m\mathbf v, \qquad \sum\mathbf M_O = \dot{\mathbf H}_O`)}</div>
      <p>Dalam satah, magnitudnya ialah <i>m v d</i>, dengan <i>d</i> jarak serenjang dari O ke garis halaju, dalam kg·m²/s. Apabila diamirkan terhadap masa, impuls sudut bagi momen mengubahnya. Jadi jika daya itu <b>tiada momen pada O</b>, H<sub>O</sub> terabadi.</p>
      <p>Sebiji bola ${M.ST.m} kg menggelongsor dalam bulatan berjejari ${M.ST.r1} m pada ${M.ST.v1} m/s di atas meja licin, dipegang oleh tali melalui lubang. Tali itu kemudian ditarik ke bawah sehingga jejarinya ${M.ST.r2} m. Tarikannya sentiasa menuju ke lubang, jadi ia tiada momen padanya:</p>
      <div class="eq">${tex(String.raw`\begin{gathered} m r_1 v_1 = m r_2 v_2 \\ v_2 = \frac{${M.ST.r1}\,(${M.ST.v1})}{${M.ST.r2}} = ${g(M.V2_ST)}\text{ m/s} \end{gathered}`)}</div>
      <p>Jejari yang separuh menggandakan laju, dan masa setiap pusingan jatuh kepada satu perempat. Tenaga tidak terabadi: tangan yang menarik tali melakukan kerja ${tex.inline(String.raw`\tfrac12(${M.ST.m})(${g(M.V2_ST)}^2 - ${M.ST.v1}^2) = ${n(M.W_ST, 2)}\text{ J}`)}. Planet mengekalkan momentum sudutnya pada matahari dengan cara yang sama, iaitu hukum kedua Kepler.</p>
`,
    cam: cam('string', 15, { el: 8 }), lit: 'sVel', look: {}, scene: 'string',
    fig: "Ditarik masuk, ia bertambah laju",
  },
  {
    kicker: '4.6', title: "Jisim berubah", sub: "persamaan roket",
    body: `
      <p class="lede">Roket menolak ekzosnya dan ekzos menolak balik. Dalam masa singkat d<i>t</i>, ia menyemburkan jisim d<i>m</i> pada laju <i>u</i> relatif kepada dirinya. Momentum roket ditambah ekzos, tanpa daya luar, memberikan</p>
      <div class="eq">${tex(String.raw`m\,\frac{dv}{dt} = \dot m_e\,u`)}</div>
      <p>dengan ${tex.inline(String.raw`\dot m_e`)} ialah kadar ekzos meninggalkan roket. Sebelah kanan ialah <b>tujah</b>: ia bertindak seperti daya, walaupun tiada apa di luar roket yang membekalkannya. Memandangkan ${tex.inline(String.raw`\dot m_e = -dm/dt`)}, dengan memisahkan pemboleh ubah dan mengamirkan dari jisim penuh <i>m</i><sub>0</sub> hingga jisim saat habis terbakar <i>m</i><sub>f</sub>:</p>
      <div class="eq">${tex(String.raw`\Delta v = u\ln\frac{m_0}{m_f}`)}</div>
      <p>Dengan ekzos pada ${M.RK.u} m/s dan tiga perempat jisim permulaan sebagai bahan api (nisbah jisim ${M.RK.ratio}), ${tex.inline(String.raw`\Delta v = ${M.RK.u}\ln ${M.RK.ratio} = ${n(M.DV_RK, 0)}\text{ m/s}`)}, dalam angkasa lapang tanpa graviti atau seretan. Logaritma ialah bahagian yang sukar dalam penerbangan angkasa: setiap tambahan laju <i>u</i> memerlukan nisbah jisim didarab dengan satu lagi <i>e</i> ≈ 2.72, sebab itulah roket menanggalkan peringkatnya yang kosong. Roket boleh bergerak lebih laju daripada ekzosnya sendiri: di sini ia melepasi ${M.RK.u} m/s apabila ${g((1 - Math.exp(-1)) * 100, 0)}% jisim permulaan telah habis.</p>
`,
    cam: cam('rocket', 20, { el: 3, dy: 0.3 }), lit: 'tCurve', look: {}, scene: 'rocket',
    fig: "Laju daripada logaritma",
  },
];

const P = (scene, s) => M.phase(scene, s);
const bt = s => M.batT(P('open', s));
const ct = s => (P('couple', s) - M.TC) * 3.2;
const it = s => P('central', s) - 0.45;
const it4 = s => P('oblique', s) - 0.42;

export const PLATES = {
  bBat: { text: "Bat, dipegang diam di sini: bola yang gerakannya diubah oleh impuls.", facts: () => [['contact', `${M.BAT.tau * 1000} ms`]] },
  bBall: { text: `Besbol ${M.BAT.m} kg.`, facts: s => [['v', `${g(M.batV(bt(s)), 1)} m/s`], ['mv', `${g(M.BAT.m * M.batV(bt(s)), 2)} kg·m/s`]] },
  bPulse: { text: "Daya bat pada bola melawan masa. Luas di bawahnya ialah impuls.", facts: s => [["F kini", `${g(M.batF(bt(s)) / 1000, 1)} kN`], ["luas setakat ini", `${g(M.batJ(bt(s)), 2)} N·s`], ['average', `${g(M.F_AVG / 1000, 2)} kN`]] },
  bVel: { text: "Halaju bola, meningkat sebanyak J/m apabila luas bertambah.", facts: () => [["Δv", `${M.BAT.u + M.BAT.v} m/s`]] },
  kCrate: { text: `Peti ${M.CR.m} kg pada lantai dengan μ = ${M.CR.mu}.`, facts: s => [['t', `${g(M.crT(P('crate', s)), 2)} s`], ['v', `${g(M.crV(M.crT(P('crate', s))), 2)} m/s`]] },
  kPush: { text: "Tolakan, bertambah 100 N setiap saat.", facts: s => [['P', `${g(M.CR.k * M.crT(P('crate', s)), 0)} N`]] },
  kFric: { text: "Geseran: sama dengan tolakan sehingga mencapai μmg, kemudian malar pada μmg sebaik peti menggelongsor.", facts: () => [['μmg', `${g(M.F_FR, 2)} N`], ["menggelongsor dari", `${g(M.T0, 3)} s`]] },
  kImp: { text: "Luas antara tolakan dan geseran: impuls bersih, sama dengan momentum peti.", facts: s => { const t = M.crT(P('crate', s)); return [['area', `${g(M.CR.m * M.crV(t), 1)} N·s`]]; } },
  uCar1: { text: `Gerabak ${M.CPL.m1} kg.`, facts: s => [['v', `${g(ct(s) < 0 ? M.CPL.u1 : M.V_CPL, 3)} m/s`]] },
  uCar2: { text: `Gerabak ${M.CPL.m2} kg, pegun sehingga dilanggar.`, facts: s => [['v', `${g(ct(s) < 0 ? 0 : M.V_CPL, 3)} m/s`]] },
  uBars: { text: "Momentum setiap gerabak dan jumlahnya. Penggandingan memindahkan momentum dari satu gerabak ke gerabak yang lain dan mengekalkan jumlahnya.", facts: () => [['total', `${M.CPL.m1 * M.CPL.u1} kg·m/s`]] },
  uKE: { text: "Tenaga kinetik sebelum dan selepas: tidak terabadi dalam penggandingan.", facts: () => [['before', `${g(M.KE1, 0)} J`], ['after', `${g(M.KE2, 0)} J`]] },
  eA: { text: `Bola A, ${M.CI.mA} kg.`, facts: s => [['v', `${g(it(s) < 0 ? M.CI.uA : M.CI_OUT.v1, 2)} m/s`]] },
  eB: { text: `Bola B, ${M.CI.mB} kg.`, facts: s => [['v', `${g(it(s) < 0 ? 0 : M.CI_OUT.v2, 2)} m/s`]] },
  eGraph: { text: "Kedua-dua laju selepas hentaman, bagi setiap e daripada 0 (plastik) hingga 1 (kenyal). Titik menandakan e = 0.5.", facts: () => [["e = 0", `${g(M.CI_PL.v1)}, ${g(M.CI_PL.v2)} m/s`], ["e = 1", `${g(M.CI_EL.v1)}, ${g(M.CI_EL.v2)} m/s`]] },
  qLine: { text: "Garis hentaman, n: melalui kedua-dua pusat ketika sentuhan. Daya sentuhan hanya bertindak sepanjangnya.", facts: () => [["sudut dengan lintasan A", `${M.OB.deg}°`]] },
  qA: { text: "Cakera A: bahagian t-nya tidak berubah; bahagian n-nya berkurang akibat hentaman.", facts: s => [['speed', `${g(it4(s) < 0 ? M.OB.u : M.VA_OB, 3)} m/s`]] },
  qB: { text: "Cakera B bergerak pergi sepanjang n: ia hanya pernah merasai daya sepanjang n.", facts: s => [['speed', `${g(it4(s) < 0 ? 0 : M.VB_OB, 3)} m/s`]] },
  qComp: { text: "Halaju A, dileraikan sepanjang dan melintangi garis hentaman.", facts: s => it4(s) < 0 ? [['n', `${g(M.UN, 2)} m/s`], ['t', `${g(M.UT, 2)} m/s`]] : [['n', `${g(M.VAN, 3)} m/s`], ['t', `${g(M.UT, 2)} m/s`]] },
  sHole: { text: "Lubang, O. Tali menarik ke arahnya, jadi tali tiada momen padanya.", facts: () => [['H_O', `${g(M.H_ST, 2)} kg·m²/s`]] },
  sBall: { text: `Bola ${M.ST.m} kg menggelongsor di atas meja licin.`, facts: s => { const r = M.stR(P('string', s)); return [['r', `${g(r, 3)} m`], ["m r v", `${g(M.H_ST, 2)} kg·m²/s`]]; } },
  sVel: { text: "Halaju, sentiasa melintangi tali di sini. r v kekal tetap, jadi v bertambah apabila r mengecil.", facts: s => { const r = M.stR(P('string', s)); return [['v', `${g(M.H_ST / (M.ST.m * r), 2)} m/s`]]; } },
  sPull: { text: "Tegangan tali, mv²/r ke arah lubang. Ia melakukan kerja apabila tali ditarik masuk.", facts: s => { const r = M.stR(P('string', s)), v = M.H_ST / (M.ST.m * r); return [['T', `${g(M.ST.m * v * v / r, 2)} N`]]; } },
  tRocket: { text: `Roket yang ekzosnya keluar pada ${M.RK.u} m/s relatif kepadanya. Tiga perempat jisim permulaannya ialah bahan api.`, facts: s => [["jisim berbaki", `${g(M.rkM(M.rkF(P('rocket', s))) * 100, 0)}%`]] },
  tThrust: { text: "Tujah: kadar ekzos keluar darab laju relatifnya.", facts: () => [['u', `${M.RK.u} m/s`]] },
  tCurve: { text: "Laju melawan bahan api terbakar: v = u ln(m₀/m). Ia meningkat lebih pantas apabila roket menjadi lebih ringan.", facts: s => [['v', `${g(M.rkV(M.rkF(P('rocket', s))), 0)} m/s`], ["pada saat habis terbakar", `${g(M.DV_RK, 0)} m/s`]] },
};
export const PRACTICE = {};   // the paid questions are in problems/impulse.mjs
