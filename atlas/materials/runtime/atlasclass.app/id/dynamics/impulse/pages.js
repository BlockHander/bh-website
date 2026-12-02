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
    kicker: "Bab 4", title: "Impuls dan momentum", sub: "apa yang dilakukan gaya selama selang waktu tertentu",
    body: `
      <p class="lede">Bab 3 mengintegralkan hukum Newton sepanjang lintasan dan menghasilkan usaha dan energi. Jika diintegralkan terhadap waktu, kita mendapatkan aturan pencatatan besar lainnya dalam mekanika: <b>impuls</b> sebuah gaya mengubah <b>momentum</b> benda yang dikenainya.</p>
      <div class="eq">${tex(String.raw`\int_{t_1}^{t_2}\mathbf F\,dt = m\mathbf v_2 - m\mathbf v_1`)}</div>
      <p>Cara ini cocok ketika gaya sangat besar dan singkat, begitu singkat sehingga tak seorang pun dapat mengukurnya dari saat ke saat. Sebuah pemukul mengenai bola bisbol ${M.BAT.m} kg yang datang dengan laju ${M.BAT.u} m/s dan memukulnya kembali dengan laju ${M.BAT.v} m/s. Dengan arah keluar sebagai positif, impulsnya adalah</p>
      <div class="eq">${tex(String.raw`\begin{gathered} J = m(v_2 - v_1) \\ = ${M.BAT.m}\,(${M.BAT.v} - (-${M.BAT.u})) = ${n(M.J_BAT, 2)}\text{ N}\cdot\text{s} \end{gathered}`)}</div>
      <p>Selama kontak sekitar ${M.BAT.tau * 1000} ms, itu berarti gaya rata-rata ${tex.inline(String.raw`J/\Delta t \approx ${n(M.F_AVG / 1000, 1)}\text{ kN}`)}, hampir sama dengan berat sebuah mobil kecil. Gaya yang sebenarnya naik dan turun: digambar di sini sebagai pulsa mulus dengan luas yang sama, puncaknya mendekati ${n(M.F_PK / 1000, 1)} kN. Bagi bola, hanya luasnya yang penting.</p>`,
    cam: cam('open', 19, { az: -3, el: 4 }), lit: 'bPulse', look: {}, scene: 'open',
    fig: "Luas di bawah pulsa",
  },
  {
    kicker: '4.1', title: "Impuls dan momentum linear", sub: "mv₁ + Σ∫F dt = mv₂",
    body: `
      <p class="lede"><b>Momentum linear</b> sebuah partikel adalah ${tex.inline(String.raw`\mathbf L = m\mathbf v`)}, sebuah vektor searah kecepatannya, diukur dalam kg·m/s (sama dengan N·s). Dengan menuliskan ΣF = <i>m</i> d<b>v</b>/d<i>t</i> dan mengintegralkannya:</p>
      <div class="eq">${tex(String.raw`m\mathbf v_1 + \sum\int_{t_1}^{t_2}\mathbf F\,dt = m\mathbf v_2`)}</div>
      <p>Ini persamaan vektor, jadi berlaku untuk setiap arah secara terpisah. Ini alat yang tepat ketika gaya diberikan sebagai fungsi <b>waktu</b>, sebagaimana usaha dan energi tepat ketika gaya diberikan sebagai fungsi posisi.</p>
      <p>Sebuah peti ${M.CR.m} kg berada di atas lantai dengan μ = ${M.CR.mu}. Sebuah dorongan ${tex.inline(String.raw`P = ${M.CR.k}t`)} N bekerja selama ${M.CR.T} s. Gesekan dapat menahan hingga ${tex.inline(String.raw`\mu mg = ${n(M.F_FR, 2)}\text{ N}`)}, sehingga peti baru mulai meluncur pada ${tex.inline(String.raw`t_0 = ${n(M.F_FR, 2)}/${M.CR.k} = ${n(M.T0, 3)}\text{ s}`)}. Sejak saat itu, secara horizontal:</p>
      <div class="eq">${tex(String.raw`\begin{aligned} ${M.CR.m}\,v_2 &= \int_{t_0}^{4} ${M.CR.k}t\,dt - ${n(M.F_FR, 2)}\,(4 - t_0) \\ v_2 &= ${n(M.V_CR, 1)}\text{ m/s} \end{aligned}`)}</div>
      <p>Dorongan saja memberikan ${tex.inline(String.raw`\int_0^4 ${M.CR.k}t\,dt = ${M.J_P}\text{ N}\cdot\text{s}`)}, tetapi bagian sebelum <i>t</i><sub>0</sub> hanya melawan gesekan statis, dan sesudahnya gesekan mengambil bagiannya. Pada grafik, momentum peti adalah luas antara dorongan dan gesekan.</p>`,
    cam: cam('crate', 21.5, { az: 2 }), lit: 'kImp', look: {}, scene: 'crate',
    fig: "Momentum adalah luas antara P dan f",
  },
  {
    kicker: '4.2', title: "Kekekalan momentum linear", sub: "saat impuls luar sama dengan nol",
    body: `
      <p class="lede">Ketika dua benda saling mendorong, gayanya sama besar dan berlawanan arah serta bekerja selama waktu yang sama, sehingga impulsnya saling meniadakan. Jika tidak ada yang di luar pasangan itu memberikan impuls sepanjang suatu arah, momentum total sepanjang arah itu tidak berubah:</p>
      <div class="eq">${tex(String.raw`\sum m\mathbf v_1 = \sum m\mathbf v_2`)}</div>
      <p>Berat dan gaya normal di tanah datar bersifat vertikal, sehingga momentum kekal secara horizontal. Gaya yang kecil dan bekerja hanya selama tumbukan singkat (di sini, hambatan gelinding) juga memberikan impuls yang dapat diabaikan.</p>
      <p>Sebuah gerbong kereta ${M.CPL.m1} kg yang menggelinding dengan laju ${M.CPL.u1} m/s menabrak gerbong ${M.CPL.m2} kg yang diam, lalu keduanya terkait:</p>
      <div class="eq">${tex(String.raw`\begin{gathered} ${M.CPL.m1}(${M.CPL.u1}) + 0 = (${M.CPL.m1} + ${M.CPL.m2})\,v \\ v = ${n(M.V_CPL, 3)}\text{ m/s} \end{gathered}`)}</div>
      <p>Momentum terjaga, tetapi energi tidak: energi kinetik turun dari ${g(M.KE1 / 1000, 1)} kJ menjadi ${g(M.KE2 / 1000, 2)} kJ, dan ${g(M.KE_LOST, 0)} J (${g(M.KE_LOST / M.KE1 * 100, 0)}%) menjadi kopling, bunyi, dan panas. Usaha dan energi bahkan tidak dapat memberikan jawabannya di sini, karena tak seorang pun mengetahui usaha gaya kopling; momentum tidak memerlukannya.</p>`,
    cam: cam('couple', 24, { az: -2, dx: 0.6, dy: -0.4 }), lit: 'uBars', look: {}, scene: 'couple',
    fig: "Totalnya tetap",
  },
  {
    kicker: '4.3', title: "Tumbukan", sub: "koefisien restitusi",
    body: `
      <p class="lede">Pada <b>tumbukan sentral</b>, kedua benda bergerak sepanjang garis yang menghubungkan pusat massanya. Momentum kekal selama tumbukan, tetapi itu hanya satu persamaan untuk dua laju akhir yang tidak diketahui. Persamaan kedua berasal dari seberapa lenting kontaknya.</p>
      <p><b>Koefisien restitusi</b> membandingkan laju saat keduanya berpisah dengan laju saat keduanya saling mendekat:</p>
      <div class="eq">${tex(String.raw`e = \frac{v'_B - v'_A}{u_A - u_B}`)}</div>
      <p>Nilainya bergantung pada bahan dan laju tumbukan, dan berkisar dari 1 (<b>lenting</b> sempurna: tidak ada energi yang hilang) sampai 0 (<b>plastis</b> sempurna: keduanya menyatu, seperti gerbong kereta tadi).</p>
      <p>Bola A, ${M.CI.mA} kg dengan laju ${M.CI.uA} m/s, menumbuk bola B, ${M.CI.mB} kg yang diam, dengan e = ${M.CI.e}:</p>
      <div class="eq">${tex(String.raw`\begin{aligned} ${M.CI.mA}(${M.CI.uA}) + 0 &= ${M.CI.mA}\,v'_A + ${M.CI.mB}\,v'_B \\ v'_B - v'_A &= ${M.CI.e}\,(${M.CI.uA}) = ${M.CI.e * M.CI.uA} \end{aligned}`)}</div>
      <p>jadi ${tex.inline(String.raw`v'_A = ${g(M.CI_OUT.v1)}`)} dan ${tex.inline(String.raw`v'_B = ${g(M.CI_OUT.v2)}\text{ m/s}`)}: A berhenti total. Energi kinetik turun dari ${g(M.CI_KE[0])} J menjadi ${g(M.CI_KE[1])} J. Dengan e = 1, A akan terpental balik dengan laju ${g(-M.CI_EL.v1)} m/s dan B melaju dengan ${g(M.CI_EL.v2)}; dengan e = 0 keduanya akan bergerak bersama dengan ${g(M.CI_PL.v1)}. Grafik menunjukkan setiap kasus di antaranya.</p>`,
    cam: cam('central', 20, { az: 2, dy: 0.3 }), lit: 'eGraph', look: {}, scene: 'central',
    fig: "Pantulan, ditentukan oleh e",
  },
  {
    kicker: '4.4', title: "Tumbukan miring", sub: "sepanjang garis tumbukan, dan tegak lurus terhadapnya",
    body: `
      <p class="lede">Ketika kecepatan tidak searah dengan garis yang menghubungkan kedua pusat, uraikan masing-masing menjadi bagian sepanjang <b>garis tumbukan</b> <i>n</i> (melalui kedua pusat saat kontak) dan bagian yang tegak lurus terhadapnya, <i>t</i>.</p>
      <ul>
        <li><b>Sepanjang n</b>, tumbukan bekerja: momentum kekal untuk pasangan benda, dan aturan restitusi berlaku, sama seperti pada tumbukan sentral.</li>
        <li><b>Sepanjang t</b>, permukaan licin hanya mendorong sepanjang <i>n</i>, sehingga momentum masing-masing benda, dan kecepatannya, tidak berubah.</li>
      </ul>
      <p>Dua cakram licin yang sama: A bergerak dengan laju ${M.OB.u} m/s dan menumbuk B yang diam, dengan garis tumbukan membentuk sudut ${M.OB.deg}° terhadap lintasan A dan e = ${M.OB.e}. Kecepatan A memiliki ${tex.inline(String.raw`${M.OB.u}\cos ${M.OB.deg}° = ${n(M.UN, 2)}`)} sepanjang <i>n</i> dan ${tex.inline(String.raw`${M.OB.u}\sin ${M.OB.deg}° = ${n(M.UT, 2)}`)} tegak lurus terhadapnya. Sepanjang <i>n</i>, dengan massa yang sama:</p>
      <div class="eq">${tex(String.raw`\begin{gathered} v'_{An} + v'_{Bn} = ${n(M.UN, 2)} \\ v'_{Bn} - v'_{An} = ${M.OB.e}\,(${n(M.UN, 2)}) \\ v'_{An} = ${n(M.VAN, 3)}, \quad v'_{Bn} = ${n(M.VBN, 3)}\text{ m/s} \end{gathered}`)}</div>
      <p>B bergerak menjauh sepanjang <i>n</i> dengan laju ${g(M.VB_OB, 2)} m/s. A mempertahankan ${n(M.UT, 2)} m/s tegak lurus garis itu, sehingga ia bergerak menjauh dengan ${tex.inline(String.raw`\sqrt{${n(M.VAN, 3)}^2 + ${n(M.UT, 2)}^2} = ${n(M.VA_OB, 2)}\text{ m/s}`)}, menyimpang menjauhi B. (Dengan e = 1 keduanya akan bergerak persis saling tegak lurus, seperti yang diketahui pemain biliar.)</p>`,
    cam: cam('oblique', 19, { el: 6 }), lit: 'qComp', look: {}, scene: 'oblique',
    fig: "Dua bagian, dua aturan",
  },
  {
    kicker: '4.5', title: "Momentum sudut", sub: "momen dari momentum",
    body: `
      <p class="lede"><b>Momentum sudut</b> sebuah partikel terhadap titik O adalah momen dari momentum liniernya terhadap O:</p>
      <div class="eq">${tex(String.raw`\mathbf H_O = \mathbf r\times m\mathbf v, \qquad \sum\mathbf M_O = \dot{\mathbf H}_O`)}</div>
      <p>Pada bidang, besarnya adalah <i>m v d</i>, dengan <i>d</i> jarak tegak lurus dari O ke garis kecepatan, dalam kg·m²/s. Jika diintegralkan terhadap waktu, impuls sudut dari momen-momen gaya mengubahnya. Jadi jika gaya-gaya <b>tidak memiliki momen terhadap O</b>, H<sub>O</sub> kekal.</p>
      <p>Sebuah bola ${M.ST.m} kg meluncur melingkar dengan jari-jari ${M.ST.r1} m pada ${M.ST.v1} m/s di atas meja licin, ditahan oleh tali yang melewati sebuah lubang. Tali lalu ditarik ke bawah hingga jari-jarinya ${M.ST.r2} m. Tarikannya selalu mengarah ke lubang, sehingga tidak memiliki momen terhadapnya:</p>
      <div class="eq">${tex(String.raw`\begin{gathered} m r_1 v_1 = m r_2 v_2 \\ v_2 = \frac{${M.ST.r1}\,(${M.ST.v1})}{${M.ST.r2}} = ${g(M.V2_ST)}\text{ m/s} \end{gathered}`)}</div>
      <p>Jari-jari yang dibagi dua menggandakan laju, dan waktu per putaran turun menjadi seperempatnya. Energi tidak kekal: tangan yang menarik tali melakukan usaha ${tex.inline(String.raw`\tfrac12(${M.ST.m})(${g(M.V2_ST)}^2 - ${M.ST.v1}^2) = ${n(M.W_ST, 2)}\text{ J}`)}. Planet menjaga momentum sudutnya terhadap matahari dengan cara yang sama, yaitu hukum kedua Kepler.</p>`,
    cam: cam('string', 15, { el: 8 }), lit: 'sVel', look: {}, scene: 'string',
    fig: "Ditarik ke dalam, jadi makin cepat",
  },
  {
    kicker: '4.6', title: "Massa variabel", sub: "persamaan roket",
    body: `
      <p class="lede">Sebuah roket mendorong gas buangnya dan gas buang mendorong balik. Dalam selang waktu singkat d<i>t</i>, roket melontarkan massa d<i>m</i> dengan laju <i>u</i> relatif terhadap dirinya. Momentum roket ditambah gas buang, tanpa gaya luar, memberikan</p>
      <div class="eq">${tex(String.raw`m\,\frac{dv}{dt} = \dot m_e\,u`)}</div>
      <p>dengan ${tex.inline(String.raw`\dot m_e`)} adalah laju keluarnya gas buang. Ruas kanan adalah <b>gaya dorong</b> (thrust): ia bekerja seperti gaya, meskipun tidak ada yang di luar roket yang memberikannya. Karena ${tex.inline(String.raw`\dot m_e = -dm/dt`)}, dengan memisahkan variabel dan mengintegralkan dari massa penuh <i>m</i><sub>0</sub> sampai massa saat bahan bakar habis <i>m</i><sub>f</sub>:</p>
      <div class="eq">${tex(String.raw`\Delta v = u\ln\frac{m_0}{m_f}`)}</div>
      <p>Dengan gas buang ${M.RK.u} m/s dan tiga perempat massa awal berupa bahan bakar (rasio massa ${M.RK.ratio}), ${tex.inline(String.raw`\Delta v = ${M.RK.u}\ln ${M.RK.ratio} = ${n(M.DV_RK, 0)}\text{ m/s}`)}, di ruang hampa tanpa gravitasi atau hambatan. Logaritma adalah bagian tersulit dari penerbangan antariksa: setiap tambahan <i>u</i> pada laju memerlukan rasio massa dikalikan <i>e</i> ≈ 2.72 lagi, itulah sebabnya roket membuang tahap-tahapnya yang kosong. Sebuah roket dapat melaju lebih cepat daripada gas buangnya sendiri: di sini roket melampaui ${M.RK.u} m/s ketika ${g((1 - Math.exp(-1)) * 100, 0)}% massa awal telah habis.</p>`,
    cam: cam('rocket', 20, { el: 3, dy: 0.3 }), lit: 'tCurve', look: {}, scene: 'rocket',
    fig: "Kecepatan dari sebuah logaritma",
  },
];

const P = (scene, s) => M.phase(scene, s);
const bt = s => M.batT(P('open', s));
const ct = s => (P('couple', s) - M.TC) * 3.2;
const it = s => P('central', s) - 0.45;
const it4 = s => P('oblique', s) - 0.42;

export const PLATES = {
  bBat: { text: "Pemukul, ditahan diam di sini: bola yang geraknya diubah oleh impuls.", facts: () => [['contact', `${M.BAT.tau * 1000} ms`]] },
  bBall: { text: `Sebuah bola bisbol ${M.BAT.m} kg.`, facts: s => [['v', `${g(M.batV(bt(s)), 1)} m/s`], ['mv', `${g(M.BAT.m * M.batV(bt(s)), 2)} kg·m/s`]] },
  bPulse: { text: "Gaya pemukul pada bola terhadap waktu. Luas di bawahnya adalah impuls.", facts: s => [["F saat ini", `${g(M.batF(bt(s)) / 1000, 1)} kN`], ["luas sejauh ini", `${g(M.batJ(bt(s)), 2)} N·s`], ['average', `${g(M.F_AVG / 1000, 2)} kN`]] },
  bVel: { text: "Kecepatan bola, naik sebesar J/m seiring bertambahnya luas.", facts: () => [["Δv", `${M.BAT.u + M.BAT.v} m/s`]] },
  kCrate: { text: `Peti ${M.CR.m} kg di atas lantai dengan μ = ${M.CR.mu}.`, facts: s => [['t', `${g(M.crT(P('crate', s)), 2)} s`], ['v', `${g(M.crV(M.crT(P('crate', s))), 2)} m/s`]] },
  kPush: { text: "Dorongan yang bertambah 100 N setiap detik.", facts: s => [['P', `${g(M.CR.k * M.crT(P('crate', s)), 0)} N`]] },
  kFric: { text: "Gesekan: sama dengan dorongan sampai mencapai μmg, lalu tetap pada μmg setelah peti meluncur.", facts: () => [['μmg', `${g(M.F_FR, 2)} N`], ["meluncur dari", `${g(M.T0, 3)} s`]] },
  kImp: { text: "Luas antara dorongan dan gesekan: impuls neto, sama dengan momentum peti.", facts: s => { const t = M.crT(P('crate', s)); return [['area', `${g(M.CR.m * M.crV(t), 1)} N·s`]]; } },
  uCar1: { text: `Sebuah gerbong kereta ${M.CPL.m1} kg.`, facts: s => [['v', `${g(ct(s) < 0 ? M.CPL.u1 : M.V_CPL, 3)} m/s`]] },
  uCar2: { text: `Sebuah gerbong kereta ${M.CPL.m2} kg, diam sampai ditabrak.`, facts: s => [['v', `${g(ct(s) < 0 ? 0 : M.V_CPL, 3)} m/s`]] },
  uBars: { text: "Momentum tiap gerbong dan totalnya. Kopling memindahkan momentum dari satu gerbong ke gerbong lain dan menjaga totalnya.", facts: () => [['total', `${M.CPL.m1 * M.CPL.u1} kg·m/s`]] },
  uKE: { text: "Energi kinetik sebelum dan sesudah: tidak kekal pada kopling.", facts: () => [['before', `${g(M.KE1, 0)} J`], ['after', `${g(M.KE2, 0)} J`]] },
  eA: { text: `Bola A, ${M.CI.mA} kg.`, facts: s => [['v', `${g(it(s) < 0 ? M.CI.uA : M.CI_OUT.v1, 2)} m/s`]] },
  eB: { text: `Bola B, ${M.CI.mB} kg.`, facts: s => [['v', `${g(it(s) < 0 ? 0 : M.CI_OUT.v2, 2)} m/s`]] },
  eGraph: { text: "Kedua laju sesudah tumbukan, untuk setiap e dari 0 (plastis) sampai 1 (lenting). Titik-titik menandai e = 0.5.", facts: () => [["e = 0", `${g(M.CI_PL.v1)}, ${g(M.CI_PL.v2)} m/s`], ["e = 1", `${g(M.CI_EL.v1)}, ${g(M.CI_EL.v2)} m/s`]] },
  qLine: { text: "Garis tumbukan, n: melalui kedua pusat saat kontak. Gaya kontak hanya bekerja sepanjang garis ini.", facts: () => [["sudut terhadap lintasan A", `${M.OB.deg}°`]] },
  qA: { text: "Cakram A: bagian t-nya tidak berubah; bagian n-nya berkurang akibat tumbukan.", facts: s => [['speed', `${g(it4(s) < 0 ? M.OB.u : M.VA_OB, 3)} m/s`]] },
  qB: { text: "Cakram B bergerak sepanjang n: ia hanya pernah merasakan gaya sepanjang n.", facts: s => [['speed', `${g(it4(s) < 0 ? 0 : M.VB_OB, 3)} m/s`]] },
  qComp: { text: "Kecepatan A, diuraikan sepanjang dan tegak lurus garis tumbukan.", facts: s => it4(s) < 0 ? [['n', `${g(M.UN, 2)} m/s`], ['t', `${g(M.UT, 2)} m/s`]] : [['n', `${g(M.VAN, 3)} m/s`], ['t', `${g(M.UT, 2)} m/s`]] },
  sHole: { text: "Lubang, O. Tali menarik ke arahnya, sehingga tali tidak memiliki momen terhadapnya.", facts: () => [['H_O', `${g(M.H_ST, 2)} kg·m²/s`]] },
  sBall: { text: `Sebuah bola ${M.ST.m} kg meluncur di atas meja licin.`, facts: s => { const r = M.stR(P('string', s)); return [['r', `${g(r, 3)} m`], ["m r v", `${g(M.H_ST, 2)} kg·m²/s`]]; } },
  sVel: { text: "Kecepatan, di sini selalu tegak lurus tali. r v tetap, jadi v membesar saat r mengecil.", facts: s => { const r = M.stR(P('string', s)); return [['v', `${g(M.H_ST / (M.ST.m * r), 2)} m/s`]]; } },
  sPull: { text: "Tegangan tali, mv²/r menuju lubang. Tegangan melakukan usaha saat tali ditarik masuk.", facts: s => { const r = M.stR(P('string', s)), v = M.H_ST / (M.ST.m * r); return [['T', `${g(M.ST.m * v * v / r, 2)} N`]]; } },
  tRocket: { text: `Sebuah roket dengan gas buang yang keluar pada ${M.RK.u} m/s relatif terhadapnya. Tiga perempat massa awalnya adalah bahan bakar.`, facts: s => [["massa tersisa", `${g(M.rkM(M.rkF(P('rocket', s))) * 100, 0)}%`]] },
  tThrust: { text: "Gaya dorong: laju keluarnya gas buang dikali laju relatifnya.", facts: () => [['u', `${M.RK.u} m/s`]] },
  tCurve: { text: "Laju terhadap bahan bakar yang terbakar: v = u ln(m₀/m). Naik makin cepat saat roket makin ringan.", facts: s => [['v', `${g(M.rkV(M.rkF(P('rocket', s))), 0)} m/s`], ["saat bahan bakar habis", `${g(M.DV_RK, 0)} m/s`]] },
};
export const PRACTICE = {};   // the paid questions are in problems/impulse.mjs
