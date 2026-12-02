// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every number comes from model.js.
import * as M from './model.js';
import { SPOT } from './world.js';
import { tex } from '../engine/tex.js';

const g = (x, n = 3) => { const r = +x.toFixed(n); return (r < 0 ? '−' : '') + Math.abs(r); };
const n = (x, d = 3) => String(+x.toFixed(d));
const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 3 } = {}) => ({ target: [SPOT[k][0] + dx, SPOT[k][1] + dy, 0], az, el, dist: dist * 1.38 });
const [SP, DI, HO] = M.SHAPES;

export const PAGES = [
  {
    kicker: "Bab 6", title: "Kinetik satah jasad tegar", sub: "daya, momen dan gerakan yang disebabkannya",
    body: `
      <p class="lede">Biarkan sfera pepejal, cakera pepejal dan gelung bergerak bersama dari puncak cerun. Walau apa pun jisim dan saiznya, mereka sampai ke bawah dalam urutan yang sama setiap kali: sfera, kemudian cakera, kemudian gelung.</p>
      <p>Bab 2 akan mengatakan ketiga-tiganya memecut pada <i>g</i> sin θ. Itu betul bagi bongkah yang menggelongsor tanpa geseran, tetapi jasad yang bergolek juga mesti dibuat berputar, dan sukarnya bergantung pada kedudukan jisimnya. <b>Momen inersia jisim</b> <i>I</i> mengukurnya: gelung mempunyai semua jisimnya di bibir, jadi bagi jisim dan jejari yang sama ia paling sukar dipusingkan.</p>
      <p>Bab ini menambah persamaan momen kepada ΣF = <i>ma</i>. Bagi cerun ${M.RACE.deg}° dan ${M.RACE.L} m, jasad dengan ${tex.inline(String.raw`I = k\,mr^2`)} bergolek menuruni cerun dengan ${tex.inline(String.raw`a = \dfrac{g\sin\theta}{1 + k}`)} (halaman 6.4 menunjukkan sebabnya). Pecutan dan masa sampai ke bawah:</p>
      <div class="eq">${tex(String.raw`\begin{aligned} \text{sphere, } k = \tfrac25&: \ ${n(SP.a, 2)}\text{ m/s}^2,\ ${n(SP.t, 2)}\text{ s} \\ \text{disk, } k = \tfrac12&: \ ${n(DI.a, 2)}\text{ m/s}^2,\ ${n(DI.t, 2)}\text{ s} \\ \text{hoop, } k = 1&: \ ${n(HO.a, 2)}\text{ m/s}^2,\ ${n(HO.t, 2)}\text{ s} \end{aligned}`)}</div>
      <p>Jisim dan jejari terbatal; hanya bentuk yang penting. Bongkah yang menggelongsor tanpa geseran akan mengalahkan ketiga-tiganya, dalam ${n(M.T_SLIDE, 2)} s.</p>
`,
    cam: cam('open', 21, { az: -3, el: 4 }), lit: 'oHoop', look: {}, scene: 'open',
    fig: "Gelung sentiasa kalah",
  },
  {
    kicker: '6.1', title: "Momen inersia jisim", sub: "bagaimana jisim melawan putaran",
    body: `
      <p class="lede">Bagi putaran, momen inersia memainkan peranan yang dimainkan jisim bagi gerakan pada garis lurus. Setiap bahagian jisim dikira mengikut kuasa dua jaraknya dari paksi:</p>
      <div class="eq">${tex(String.raw`I = \int r^2\,dm`)}</div>
      <p>diukur dalam kg·m². Beberapa yang kerap muncul, masing-masing pada paksi melalui pusat jisim G: rod langsing, ${tex.inline(String.raw`\tfrac1{12}mL^2`)}; cakera atau silinder pepejal, ${tex.inline(String.raw`\tfrac12 mr^2`)}; gelung atau cincin nipis, ${tex.inline(String.raw`mr^2`)}; sfera pepejal, ${tex.inline(String.raw`\tfrac25 mr^2`)}.</p>
      <p>Pada sebarang paksi selari berjarak <i>d</i> dari G, <b>teorem paksi selari</b> memberikan</p>
      <div class="eq">${tex(String.raw`I = I_G + md^2`)}</div>
      <p>Rod ${M.ROD.m} kg, panjang ${M.ROD.L} m, mempunyai ${tex.inline(String.raw`I_G = \tfrac1{12}(${M.ROD.m})(${M.ROD.L})^2 = ${n(M.I_G, 2)}\text{ kg}\cdot\text{m}^2`)}. Pada hujungnya, ${tex.inline(String.raw`I_O = ${n(M.I_G, 2)} + ${M.ROD.m}(${M.ROD.L / 2})^2 = ${n(M.I_END, 2)}\text{ kg}\cdot\text{m}^2`)}, empat kali ganda. Momen ${M.TORQUE} N·m yang sama memutarkan yang pertama pada ${g(M.AL_G)} rad/s² dan yang kedua hanya pada ${g(M.AL_END)} rad/s²: dalam rajah, rod pada bahagian tengahnya membuat empat pusingan manakala yang satu lagi membuat satu.</p>
`,
    cam: cam('inertia', 20, { el: 4 }), lit: 'iMoment', look: {}, scene: 'inertia',
    fig: "Momen sama, suku daripada putaran",
  },
  {
    kicker: '6.2', title: "Translasi", sub: "bergerak tanpa berputar",
    body: `
      <p class="lede">Jasad tegar dalam gerakan satah mematuhi tiga persamaan: dua bagi pusat jisimnya dan satu bagi putarannya,</p>
      <div class="eq">${tex(String.raw`\begin{gathered} \sum F_x = m(a_G)_x \\ \sum F_y = m(a_G)_y \\ \sum M_G = I_G\,\alpha \end{gathered}`)}</div>
      <p>Apabila ia hanya bertranslasi, α = 0, jadi momen pada G mesti seimbang. Satu syarat itu menentukan bagaimana beban dikongsi antara penyokong.</p>
      <p>Kabinet ${M.CAB.m} kg, lebar ${M.CAB.w} m dan tinggi ${M.CAB.h} m dengan G pada bahagian tengahnya, berada di atas lori yang memecut pada ${M.CAB.a} m/s². Geseran pada kakinya mesti memberikan ${tex.inline(String.raw`ma = ${M.F_CAB}\text{ N}`)} ke hadapan, pada paras lantai, ${M.CAB.h / 2} m di bawah G. Dengan ${tex.inline(String.raw`N_r + N_f = mg`)} dan momen pada G,</p>
      <div class="eq">${tex(String.raw`\begin{gathered} (N_r - N_f)\,\tfrac{${M.CAB.w}}{2} = ${M.F_CAB}\,(${M.CAB.h / 2}) \\ N_r = ${n(M.N_REAR, 2)}\text{ N}, \quad N_f = ${n(M.N_FRONT, 2)}\text{ N} \end{gathered}`)}</div>
      <p>Kaki belakang menanggung kira-kira empat kali ganda berbanding kaki depan. Pada ${tex.inline(String.raw`a = g\,w/h = ${n(M.A_TIP, 2)}\text{ m/s}^2`)} tolakan kaki depan mencapai sifar dan kabinet terbalik ke belakang, selagi geseran (μ melebihi ${n(M.MU_MIN, 3)} pada 2 m/s²) menghalangnya daripada tergelincir dahulu.</p>
`,
    cam: cam('tip', 20, { az: 2, el: 4 }), lit: 'tFeet', look: {}, scene: 'tip',
    fig: "Kaki belakang menanggung beban",
  },
  {
    kicker: '6.3', title: "Putaran pada paksi tetap", sub: "berputar pada pin",
    body: `
      <p class="lede">Jasad yang berputar pada pin tetap O mempunyai pusat jisimnya pada bulatan, jadi ${tex.inline(String.raw`(a_G)_t = \alpha r_G`)} dan ${tex.inline(String.raw`(a_G)_n = \omega^2 r_G`)}. Mengambil momen pada pin mengeluarkan tolakan pin yang tidak diketahui daripada persamaan:</p>
      <div class="eq">${tex(String.raw`\sum M_O = I_O\,\alpha`)}</div>
      <p>Rod pada halaman 6.1 dipin pada satu hujung dan dilepaskan dari kedudukan mengufuk. Pada saat dilepaskan ω = 0, dan beratnya bertindak ${M.ROD.L / 2} m dari pin:</p>
      <div class="eq">${tex(String.raw`\begin{gathered} mg\,\tfrac{L}{2} = \tfrac13 mL^2\,\alpha \\ \alpha = \frac{3g}{2L} = ${n(M.AL0, 2)}\text{ rad/s}^2 \end{gathered}`)}</div>
      <p>Jadi G mula bergerak ke bawah pada ${tex.inline(String.raw`\alpha L/2 = ${n(M.AG0, 2)}\text{ m/s}^2`)}, kurang daripada <i>g</i>: pin masih menahan rod, dengan ${tex.inline(String.raw`mg - ma_G = ${n(M.A_T0, 2)}\text{ N}`)}, satu perempat daripada beratnya. (Hujung bebas mula bergerak ke bawah pada 1.5<i>g</i>, lebih laju daripada bola yang dijatuhkan.)</p>
      <p>Semasa ia berayun, dua persamaan yang sama memberikan tolakan pin pada setiap sudut θ di bawah ufuk: ${tex.inline(String.raw`\tfrac14 mg\cos\theta`)} melintangi rod dan ${tex.inline(String.raw`\tfrac52 mg\sin\theta`)} sepanjangnya, ke arah pin.</p>
`,
    cam: cam('pinned', 17, { dx: -1.4, el: 4 }), lit: 'pPin', look: {}, scene: 'pinned',
    fig: "Pin menahan suku daripadanya",
  },
  {
    kicker: '6.4', title: "Gerakan satah am", sub: "bergolek, dan apabila ia tergelincir",
    body: `
      <p class="lede">Jasad yang bergerak dan berputar serentak memerlukan ketiga-tiga persamaan, serta hubungan kinematik antara a<sub>G</sub> dan α. Bagi golekan tanpa gelinciran, hubungan itu ialah ${tex.inline(String.raw`a_G = \alpha r`)}.</p>
      <p>Cakera ${M.DK.m} kg berjejari ${M.DK.r} m bergolek dari keadaan rehat menuruni cerun ${M.DK.deg}°. Sepanjang cerun, dan momen pada G (hanya geseran <i>F</i> yang mempunyainya):</p>
      <div class="eq">${tex(String.raw`\begin{gathered} mg\sin\theta - F = m a_G \\ F r = \tfrac12 m r^2\,\alpha \\ a_G = \tfrac23 g\sin\theta = ${n(M.A_DK, 2)}\text{ m/s}^2 \end{gathered}`)}</div>
      <p>dengan α = ${n(M.AL_DK, 1)} rad/s², geseran ${tex.inline(String.raw`F = \tfrac13 mg\sin\theta = ${n(M.F_DK, 2)}\text{ N}`)} menaiki cerun dan ${tex.inline(String.raw`N = mg\cos\theta = ${n(M.N_DK, 2)}\text{ N}`)}. Geseran tidak melakukan kerja di sini (titik sentuhan tidak menggelongsor), tetapi tanpanya cakera langsung tidak dapat berputar.</p>
      <p>Jawapan itu hanya benar jika lantai dapat membekalkan geseran tersebut: ${tex.inline(String.raw`F \le \mu_s N`)}, jadi μ<sub>s</sub> mestilah sekurang-kurangnya ${tex.inline(String.raw`\tfrac13\tan\theta = ${n(M.MU_DK, 3)}`)}. Pada cerun yang lebih licin ia tergelincir semasa berputar. Maka <i>F</i> = μ<sub>k</sub><i>N</i> dan hubungan golekan tidak lagi benar: dengan μ<sub>k</sub> = ${M.MU_SL}, ${tex.inline(String.raw`a_G = ${n(M.A_SL, 2)}\text{ m/s}^2`)} tetapi α hanya ${n(M.AL_SL, 2)} rad/s².</p>
`,
    cam: cam('incline', 19, { az: -2, el: 4 }), lit: 'dFric', look: {}, scene: 'incline',
    fig: "Geseran membuatnya berputar",
  },
  {
    kicker: '6.5', title: "Kerja dan tenaga", sub: "tenaga dalam gerakan dan dalam putaran",
    body: `
      <p class="lede">Tenaga kinetik jasad tegar mempunyai satu bahagian bagi gerakan pusatnya dan satu bahagian bagi putarannya:</p>
      <div class="eq">${tex(String.raw`T = \tfrac12 m v_G^2 + \tfrac12 I_G\,\omega^2`)}</div>
      <p>Bagi putaran pada pin tetap O, kedua-duanya bergabung menjadi ${tex.inline(String.raw`T = \tfrac12 I_O\,\omega^2`)}. Dengan itu, ${tex.inline(String.raw`T_1 + V_1 = T_2 + V_2`)} dalam Bab 3 berfungsi bagi jasad sebagaimana bagi zarah, dan ia biasanya cara paling cepat untuk mendapatkan laju.</p>
      <p>Rod berpin itu sekali lagi, berayun ke bawah dari kedudukan mengufuk ke menegak. G jatuh ${M.ROD.L / 2} m:</p>
      <div class="eq">${tex(String.raw`\begin{gathered} mg\,\tfrac{L}{2} = \tfrac12\left(\tfrac13 mL^2\right)\omega^2 \\ \omega = \sqrt{\frac{3g}{L}} = ${n(M.W_BOT, 2)}\text{ rad/s} \end{gathered}`)}</div>
      <p>Tenaga kinetik ${n(M.T_BOT, 2)} J di bawah ialah semua tenaga keupayaan yang dilepaskan. Sekarang tolakan pin boleh diperoleh daripada ΣF = <i>ma</i><sub>G</sub>: G bergerak pada bulatan dengan ${tex.inline(String.raw`\omega^2 L/2`)} ke arah pin, jadi pin menarik ke atas dengan ${tex.inline(String.raw`mg + m\omega^2 L/2 = ${n(M.A_BOT, 2)}\text{ N}`)}, dua setengah kali berat. Tanpa geseran pada pin, rod berayun sepenuhnya ke kedudukan mengufuk yang satu lagi dan kembali, selama-lamanya.</p>
`,
    cam: cam('pinned', 21, { dx: 0.6, el: 4 }), lit: 'pBars', look: {}, scene: 'pinned',
    fig: "T dan V bertukar, jumlahnya kekal",
  },
  {
    kicker: '6.6', title: "Impuls dan momentum", sub: "momentum sudut pada pin",
    body: `
      <p class="lede">Bagi jasad tegar, momentum linear ialah ${tex.inline(String.raw`m\mathbf v_G`)} dan momentum sudut pada G ialah ${tex.inline(String.raw`I_G\,\omega`)}. Pada pin tetap O ia ialah ${tex.inline(String.raw`I_O\,\omega`)}. Impuls mengubahnya seperti dalam Bab 4:</p>
      <div class="eq">${tex(String.raw`I_O\,\omega_1 + \sum\int M_O\,dt = I_O\,\omega_2`)}</div>
      <p>Dalam pukulan mengejut, impuls pin tidak diketahui, tetapi ia tiada momen pada pin. Jadi momentum sudut pada pin terabadi sepanjang hentaman, walaupun momentum linear tidak.</p>
      <p>Bola ${M.HIT.m} kg pada ${M.HIT.v} m/s menghentam hujung rod yang tergantung dan melekat. Pada pin:</p>
      <div class="eq">${tex(String.raw`\begin{gathered} ${M.HIT.m}(${M.HIT.v})(${M.ROD.L}) = \left(${n(M.I_END, 2)} + ${M.HIT.m}(${M.ROD.L})^2\right)\omega \\ \omega = \frac{${n(M.H_HIT, 2)}}{${n(M.I_HIT, 3)}} = ${n(M.W_HIT, 3)}\text{ rad/s} \end{gathered}`)}</div>
      <p>Tenaga selepas itu membawanya naik ke ${n(M.PHI_HIT * 180 / Math.PI, 1)}°. Pin memberikan impuls ${n(M.J_PIN, 2)} N·s sepanjang pukulan semasa hentaman. Jika pukulan di ${tex.inline(String.raw`\tfrac23 L = ${M.X_PERC}\text{ m}`)} di bawah pin, iaitu <b>pusat perlanggaran</b>, pin tidak merasai apa-apa: titik terbaik pada bat atau pemegang penukul.</p>
`,
    cam: cam('strike', 19, { el: 4 }), lit: 'sSwing', look: {}, scene: 'strike',
    fig: "Dikekalkan pada pin",
  },
];

const P = (scene, s) => M.phase(scene, s);
const pin = s => M.pinTh(P('pinned', s));

export const PLATES = {
  oSphere: { text: "Sfera pepejal: jisim paling sedikit jauh dari pusatnya.", facts: () => [['a', `${g(SP.a, 3)} m/s²`], ['time', `${g(SP.t, 2)} s`]] },
  oDisk: { text: "Cakera pepejal.", facts: () => [['a', `${g(DI.a, 3)} m/s²`], ['time', `${g(DI.t, 2)} s`]] },
  oHoop: { text: "Gelung: semua jisimnya di bibir, jadi tenaganya paling banyak menjadi putaran.", facts: () => [['a', `${g(HO.a, 3)} m/s²`], ['time', `${g(HO.t, 2)} s`]] },
  oFinish: { text: `${M.RACE.L} m menuruni cerun ${M.RACE.deg}°.`, facts: s => [['t', `${g(M.raceT(P('open', s)), 2)} s`]] },
  iMid: { text: "Rod berputar pada bahagian tengahnya.", facts: s => [['α', `${g(M.AL_G)} rad/s²`], ['ω', `${g(M.inW(M.AL_G, P('inertia', s)), 2)} rad/s`]] },
  iEnd: { text: "Rod yang sama berputar pada hujungnya: I = I_G + m(L/2)².", facts: s => [['α', `${g(M.AL_END)} rad/s²`], ['ω', `${g(M.inW(M.AL_END, P('inertia', s)), 2)} rad/s`]] },
  iMoment: { text: "Momen yang sama pada setiap rod, kemudian diterbalikkan untuk membawa kedua-duanya kembali ke keadaan rehat.", facts: () => [['M', `${M.TORQUE} N·m`]] },
  tTruck: { text: "Bak lori, memecut. Jalan bergerak ke belakang semakin laju.", facts: s => [['a', `${M.tipOn(P('tip', s)) ? M.CAB.a : 0} m/s²`]] },
  tCab: { text: "Kabinet, dibawa tanpa menggelongsor atau terbalik.", facts: () => [["hujung pada", `${g(M.A_TIP, 2)} m/s²`]] },
  tFeet: { text: "Tolakan lantai dan geseran pada setiap kaki. Hanya jumlah geseran yang tetap (ma), bukan bagaimana ia dibahagikan.", facts: s => { const a = M.tipOn(P('tip', s)) ? M.CAB.a : 0, nr = M.CAB.m * M.G / 2 + M.CAB.m * a * M.CAB.h / (2 * M.CAB.w); return [["N belakang", `${g(nr, 1)} N`], ["N depan", `${g(M.CAB.m * M.G - nr, 1)} N`]]; } },
  tKin: { text: "Berat pada G, dan ma: jumlah daya.", facts: () => [['W', `${g(M.CAB.m * M.G, 1)} N`], ['ma', `${M.F_CAB} N`]] },
  pRod: { text: `Rod ${M.ROD.m} kg, ${M.ROD.L} m, berayun pada pin tanpa geseran.`, facts: s => { const th = pin(s); return [["θ di bawah ufuk", `${g(th * 180 / Math.PI, 1)}°`], ['ω', `${g(M.pinW(th), 2)} rad/s`], ['α', `${g(M.pinAl(th), 2)} rad/s²`]]; } },
  pPin: { text: "Tolakan pin pada rod: ¼mg cos θ melintanginya, 2.5mg sin θ sepanjangnya.", facts: s => { const th = pin(s); return [['across', `${g(M.pinAt(th), 2)} N`], ['along', `${g(M.pinAn(th), 2)} N`]]; } },
  pBars: { text: "Tenaga kinetik ½I_Oω², tenaga keupayaan dari titik terendah G, dan jumlah kedua-duanya.", facts: s => { const T = 0.5 * M.I_END * M.pinW(pin(s)) ** 2; return [['T', `${g(T, 2)} J`], ['V', `${g(M.T_BOT - T, 2)} J`]]; } },
  dDisk: { text: `Cakera ${M.DK.m} kg, jejari ${M.DK.r} m, bergolek tanpa gelinciran.`, facts: s => { const t = M.dkT(P('incline', s)); return [['v_G', `${g(M.A_DK * t, 2)} m/s`], ['ω', `${g(M.A_DK * t / M.DK.r, 2)} rad/s`]]; } },
  dForces: { text: "Berat, pada G, dan daya normal, serenjang dengan cerun melalui G.", facts: () => [['W', `${g(M.DK.m * M.G, 1)} N`], ['N', `${g(M.N_DK, 2)} N`]] },
  dFric: { text: "Geseran pada titik sentuhan, menaiki cerun (dilukis tiga kali lebih panjang). Ia sahaja yang memutarkan cakera.", facts: () => [['F', `${g(M.F_DK, 2)} N`], ["memerlukan μ ≥", `${g(M.MU_DK, 3)}`]] },
  dAcc: { text: "Pecutan pusat, menuruni cerun.", facts: () => [['a_G', `${g(M.A_DK, 2)} m/s²`], ['α', `${g(M.AL_DK, 1)} rad/s²`]] },
  sRod: { text: `Rod ${M.ROD.m} kg, tergantung pada pin.`, facts: () => [['I_O', `${g(M.I_END, 2)} kg·m²`]] },
  sBall: { text: `Bola ${M.HIT.m} kg pada ${M.HIT.v} m/s. Momentum sudutnya pada pin ialah mvd.`, facts: () => [['H_O', `${g(M.H_HIT, 2)} kg·m²/s`]] },
  sSwing: { text: "Rod dan bola selepas hentaman, dan setinggi mana ia berayun.", facts: () => [["ω sejurus selepas", `${g(M.W_HIT, 3)} rad/s`], ["berayun ke", `${g(M.PHI_HIT * 180 / Math.PI, 1)}°`]] },
  sPerc: { text: "Pusat perlanggaran, dua pertiga ke bawah. Pukulan di sini tidak membebankan pin.", facts: () => [["di bawah pin", `${M.X_PERC} m`]] },
};
export const PRACTICE = {};   // the paid questions are in problems/rigidforces.mjs
