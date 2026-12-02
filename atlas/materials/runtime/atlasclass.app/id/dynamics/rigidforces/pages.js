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
    kicker: "Bab 6", title: "Kinetika bidang benda tegar", sub: "gaya, momen, dan gerak yang ditimbulkannya",
    body: `
      <p class="lede">Biarkan sebuah bola pejal, sebuah cakram pejal, dan sebuah gelang meluncur bersama dari puncak lereng. Berapa pun massa dan ukurannya, mereka tiba di dasar dengan urutan yang sama setiap kali: bola, lalu cakram, lalu gelang.</p>
      <p>Bab 2 akan mengatakan ketiganya dipercepat dengan <i>g</i> sin θ. Itu benar untuk balok yang meluncur tanpa gesekan, tetapi benda yang menggelinding juga harus diputar, dan seberapa sulitnya bergantung pada letak massanya. <b>Momen inersia massa</b> <i>I</i> mengukurnya: seluruh massa gelang berada di tepi, sehingga untuk massa dan jari-jari yang sama, gelang paling sulit diputar.</p>
      <p>Bab ini menambahkan persamaan momen pada ΣF = <i>ma</i>. Untuk lereng ${M.RACE.deg}° dan ${M.RACE.L} m, benda dengan ${tex.inline(String.raw`I = k\,mr^2`)} menggelinding turun dengan ${tex.inline(String.raw`a = \dfrac{g\sin\theta}{1 + k}`)} (halaman 6.4 menunjukkan alasannya). Percepatan dan waktu sampai di dasar:</p>
      <div class="eq">${tex(String.raw`\begin{aligned} \text{sphere, } k = \tfrac25&: \ ${n(SP.a, 2)}\text{ m/s}^2,\ ${n(SP.t, 2)}\text{ s} \\ \text{disk, } k = \tfrac12&: \ ${n(DI.a, 2)}\text{ m/s}^2,\ ${n(DI.t, 2)}\text{ s} \\ \text{hoop, } k = 1&: \ ${n(HO.a, 2)}\text{ m/s}^2,\ ${n(HO.t, 2)}\text{ s} \end{aligned}`)}</div>
      <p>Massa dan jari-jari saling meniadakan; hanya bentuk yang menentukan. Balok yang meluncur tanpa gesekan akan mengalahkan ketiganya, dalam ${n(M.T_SLIDE, 2)} s.</p>`,
    cam: cam('open', 21, { az: -3, el: 4 }), lit: 'oHoop', look: {}, scene: 'open',
    fig: "Gelang selalu kalah",
  },
  {
    kicker: '6.1', title: "Momen inersia massa", sub: "bagaimana massa melawan putaran",
    body: `
      <p class="lede">Untuk gerak berputar, momen inersia memainkan peran seperti massa pada gerak lurus. Setiap bagian massa dihitung dengan kuadrat jaraknya dari sumbu:</p>
      <div class="eq">${tex(String.raw`I = \int r^2\,dm`)}</div>
      <p>diukur dalam kg·m². Beberapa yang sering muncul, masing-masing terhadap sumbu melalui pusat massa G: batang langsing, ${tex.inline(String.raw`\tfrac1{12}mL^2`)}; cakram atau silinder pejal, ${tex.inline(String.raw`\tfrac12 mr^2`)}; gelang atau cincin tipis, ${tex.inline(String.raw`mr^2`)}; bola pejal, ${tex.inline(String.raw`\tfrac25 mr^2`)}.</p>
      <p>Terhadap sumbu sejajar mana pun pada jarak <i>d</i> dari G, <b>teorema sumbu sejajar</b> memberikan</p>
      <div class="eq">${tex(String.raw`I = I_G + md^2`)}</div>
      <p>Batang ${M.ROD.m} kg yang panjangnya ${M.ROD.L} m memiliki ${tex.inline(String.raw`I_G = \tfrac1{12}(${M.ROD.m})(${M.ROD.L})^2 = ${n(M.I_G, 2)}\text{ kg}\cdot\text{m}^2`)}. Terhadap ujungnya, ${tex.inline(String.raw`I_O = ${n(M.I_G, 2)} + ${M.ROD.m}(${M.ROD.L / 2})^2 = ${n(M.I_END, 2)}\text{ kg}\cdot\text{m}^2`)}, empat kali lebih besar. Momen ${M.TORQUE} N·m yang sama memutar yang pertama dengan ${g(M.AL_G)} rad/s² dan yang kedua hanya ${g(M.AL_END)} rad/s²: pada gambar, batang yang berputar terhadap tengahnya membuat empat putaran sementara yang lain membuat satu.</p>`,
    cam: cam('inertia', 20, { el: 4 }), lit: 'iMoment', look: {}, scene: 'inertia',
    fig: "Momen sama, putarannya seperempat",
  },
  {
    kicker: '6.2', title: "Translasi", sub: "bergerak tanpa berputar",
    body: `
      <p class="lede">Benda tegar yang bergerak pada bidang memenuhi tiga persamaan: dua untuk pusat massanya dan satu untuk putarannya,</p>
      <div class="eq">${tex(String.raw`\begin{gathered} \sum F_x = m(a_G)_x \\ \sum F_y = m(a_G)_y \\ \sum M_G = I_G\,\alpha \end{gathered}`)}</div>
      <p>Ketika benda hanya bertranslasi, α = 0, sehingga momen-momen terhadap G harus seimbang. Satu syarat itu menentukan bagaimana beban dibagi di antara tumpuan.</p>
      <p>Sebuah lemari ${M.CAB.m} kg, lebar ${M.CAB.w} m dan tinggi ${M.CAB.h} m dengan G di tengahnya, berada di atas truk yang dipercepat ${M.CAB.a} m/s². Gesekan pada kaki-kakinya harus memberikan ${tex.inline(String.raw`ma = ${M.F_CAB}\text{ N}`)} ke depan, setinggi lantai, ${M.CAB.h / 2} m di bawah G. Dengan ${tex.inline(String.raw`N_r + N_f = mg`)} dan momen terhadap G,</p>
      <div class="eq">${tex(String.raw`\begin{gathered} (N_r - N_f)\,\tfrac{${M.CAB.w}}{2} = ${M.F_CAB}\,(${M.CAB.h / 2}) \\ N_r = ${n(M.N_REAR, 2)}\text{ N}, \quad N_f = ${n(M.N_FRONT, 2)}\text{ N} \end{gathered}`)}</div>
      <p>Kaki belakang menanggung kira-kira empat kali kaki depan. Pada ${tex.inline(String.raw`a = g\,w/h = ${n(M.A_TIP, 2)}\text{ m/s}^2`)} dorongan kaki depan mencapai nol dan lemari terguling ke belakang, selama gesekan (μ di atas ${n(M.MU_MIN, 3)} pada 2 m/s²) mencegahnya tergelincir lebih dulu.</p>`,
    cam: cam('tip', 20, { az: 2, el: 4 }), lit: 'tFeet', look: {}, scene: 'tip',
    fig: "Kaki belakang menanggung beban",
  },
  {
    kicker: '6.3', title: "Rotasi terhadap sumbu tetap", sub: "berputar terhadap sebuah pin",
    body: `
      <p class="lede">Benda yang berputar terhadap pin tetap O memiliki pusat massa pada sebuah lingkaran, sehingga ${tex.inline(String.raw`(a_G)_t = \alpha r_G`)} dan ${tex.inline(String.raw`(a_G)_n = \omega^2 r_G`)}. Mengambil momen terhadap pin menyingkirkan dorongan pin yang tidak diketahui dari persamaan:</p>
      <div class="eq">${tex(String.raw`\sum M_O = I_O\,\alpha`)}</div>
      <p>Batang pada halaman 6.1 dipasang pada pin di salah satu ujungnya dan dilepas dari posisi horizontal. Saat dilepas ω = 0, dan beratnya bekerja ${M.ROD.L / 2} m dari pin:</p>
      <div class="eq">${tex(String.raw`\begin{gathered} mg\,\tfrac{L}{2} = \tfrac13 mL^2\,\alpha \\ \alpha = \frac{3g}{2L} = ${n(M.AL0, 2)}\text{ rad/s}^2 \end{gathered}`)}</div>
      <p>Jadi G mulai bergerak turun dengan ${tex.inline(String.raw`\alpha L/2 = ${n(M.AG0, 2)}\text{ m/s}^2`)}, lebih kecil daripada <i>g</i>: pin masih menahan batang, dengan ${tex.inline(String.raw`mg - ma_G = ${n(M.A_T0, 2)}\text{ N}`)}, seperempat beratnya. (Ujung bebasnya mulai turun dengan 1.5<i>g</i>, lebih cepat daripada bola yang dijatuhkan.)</p>
      <p>Saat berayun, kedua persamaan yang sama memberikan dorongan pin pada setiap sudut θ di bawah horizontal: ${tex.inline(String.raw`\tfrac14 mg\cos\theta`)} tegak lurus batang dan ${tex.inline(String.raw`\tfrac52 mg\sin\theta`)} sepanjang batang, menuju pin.</p>`,
    cam: cam('pinned', 17, { dx: -1.4, el: 4 }), lit: 'pPin', look: {}, scene: 'pinned',
    fig: "Pin menahan seperempatnya",
  },
  {
    kicker: '6.4', title: "Gerak bidang umum", sub: "menggelinding, dan saat selip",
    body: `
      <p class="lede">Benda yang bergerak dan berputar sekaligus memerlukan ketiga persamaan, ditambah hubungan kinematik antara a<sub>G</sub> dan α. Untuk menggelinding tanpa selip, hubungan itu adalah ${tex.inline(String.raw`a_G = \alpha r`)}.</p>
      <p>Sebuah cakram ${M.DK.m} kg berjari-jari ${M.DK.r} m menggelinding dari keadaan diam menuruni lereng ${M.DK.deg}°. Sepanjang lereng, dan momen terhadap G (hanya gesekan <i>F</i> yang memilikinya):</p>
      <div class="eq">${tex(String.raw`\begin{gathered} mg\sin\theta - F = m a_G \\ F r = \tfrac12 m r^2\,\alpha \\ a_G = \tfrac23 g\sin\theta = ${n(M.A_DK, 2)}\text{ m/s}^2 \end{gathered}`)}</div>
      <p>dengan α = ${n(M.AL_DK, 1)} rad/s², gesekan ${tex.inline(String.raw`F = \tfrac13 mg\sin\theta = ${n(M.F_DK, 2)}\text{ N}`)} menaiki lereng dan ${tex.inline(String.raw`N = mg\cos\theta = ${n(M.N_DK, 2)}\text{ N}`)}. Gesekan tidak melakukan usaha di sini (titik kontak tidak tergelincir), tetapi tanpa gesekan cakram sama sekali tidak dapat berputar.</p>
      <p>Jawaban ini hanya berlaku jika lantai dapat menyediakan gesekan itu: ${tex.inline(String.raw`F \le \mu_s N`)}, sehingga μ<sub>s</sub> minimal harus ${tex.inline(String.raw`\tfrac13\tan\theta = ${n(M.MU_DK, 3)}`)}. Pada lereng yang lebih licin, cakram tergelincir sambil berputar. Maka <i>F</i> = μ<sub>k</sub><i>N</i> dan hubungan menggelinding tidak lagi berlaku: dengan μ<sub>k</sub> = ${M.MU_SL}, ${tex.inline(String.raw`a_G = ${n(M.A_SL, 2)}\text{ m/s}^2`)} tetapi α hanya ${n(M.AL_SL, 2)} rad/s².</p>`,
    cam: cam('incline', 19, { az: -2, el: 4 }), lit: 'dFric', look: {}, scene: 'incline',
    fig: "Gesekan membuatnya berputar",
  },
  {
    kicker: '6.5', title: "Usaha dan energi", sub: "energi dalam gerak dan dalam putaran",
    body: `
      <p class="lede">Energi kinetik benda tegar memiliki bagian untuk gerak pusatnya dan bagian untuk putarannya:</p>
      <div class="eq">${tex(String.raw`T = \tfrac12 m v_G^2 + \tfrac12 I_G\,\omega^2`)}</div>
      <p>Untuk rotasi terhadap pin tetap O, keduanya bergabung menjadi ${tex.inline(String.raw`T = \tfrac12 I_O\,\omega^2`)}. Dengan itu, ${tex.inline(String.raw`T_1 + V_1 = T_2 + V_2`)} dari Bab 3 berlaku untuk benda tegar seperti untuk partikel, dan biasanya itulah cara tercepat untuk mendapatkan laju.</p>
      <p>Sekali lagi batang yang dipasang pada pin, berayun turun dari horizontal ke vertikal. G turun ${M.ROD.L / 2} m:</p>
      <div class="eq">${tex(String.raw`\begin{gathered} mg\,\tfrac{L}{2} = \tfrac12\left(\tfrac13 mL^2\right)\omega^2 \\ \omega = \sqrt{\frac{3g}{L}} = ${n(M.W_BOT, 2)}\text{ rad/s} \end{gathered}`)}</div>
      <p>Energi kinetik ${n(M.T_BOT, 2)} J di dasar adalah seluruh energi potensial yang dilepaskan. Sekarang dorongan pin dapat diperoleh dari ΣF = <i>ma</i><sub>G</sub>: G bergerak pada lingkaran dengan ${tex.inline(String.raw`\omega^2 L/2`)} menuju pin, sehingga pin menarik ke atas dengan ${tex.inline(String.raw`mg + m\omega^2 L/2 = ${n(M.A_BOT, 2)}\text{ N}`)}, dua setengah kali beratnya. Tanpa gesekan pada pin, batang berayun sampai ke posisi horizontal di sisi lain dan kembali, selamanya.</p>`,
    cam: cam('pinned', 21, { dx: 0.6, el: 4 }), lit: 'pBars', look: {}, scene: 'pinned',
    fig: "T dan V saling bertukar, totalnya tetap",
  },
  {
    kicker: '6.6', title: "Impuls dan momentum", sub: "momentum sudut terhadap pin",
    body: `
      <p class="lede">Untuk benda tegar, momentum linear adalah ${tex.inline(String.raw`m\mathbf v_G`)} dan momentum sudut terhadap G adalah ${tex.inline(String.raw`I_G\,\omega`)}. Terhadap pin tetap O, momentum sudut adalah ${tex.inline(String.raw`I_O\,\omega`)}. Impuls mengubahnya seperti pada Bab 4:</p>
      <div class="eq">${tex(String.raw`I_O\,\omega_1 + \sum\int M_O\,dt = I_O\,\omega_2`)}</div>
      <p>Pada pukulan mendadak, impuls pin tidak diketahui, tetapi tidak memiliki momen terhadap pin. Jadi momentum sudut terhadap pin kekal selama tumbukan, meskipun momentum linear tidak.</p>
      <p>Sebuah bola ${M.HIT.m} kg dengan ${M.HIT.v} m/s menumbuk ujung batang yang menggantung dan menempel. Terhadap pin:</p>
      <div class="eq">${tex(String.raw`\begin{gathered} ${M.HIT.m}(${M.HIT.v})(${M.ROD.L}) = \left(${n(M.I_END, 2)} + ${M.HIT.m}(${M.ROD.L})^2\right)\omega \\ \omega = \frac{${n(M.H_HIT, 2)}}{${n(M.I_HIT, 3)}} = ${n(M.W_HIT, 3)}\text{ rad/s} \end{gathered}`)}</div>
      <p>Energi sesudahnya membawanya naik sampai ${n(M.PHI_HIT * 180 / Math.PI, 1)}°. Pin memberikan impuls sebesar ${n(M.J_PIN, 2)} N·s sepanjang arah pukulan selama tumbukan. Jika memukul pada ${tex.inline(String.raw`\tfrac23 L = ${M.X_PERC}\text{ m}`)} di bawah pin, yaitu <b>pusat perkusi</b>, pin tidak merasakan apa-apa: titik terbaik pada pemukul atau gagang palu.</p>`,
    cam: cam('strike', 19, { el: 4 }), lit: 'sSwing', look: {}, scene: 'strike',
    fig: "Kekal terhadap pin",
  },
];

const P = (scene, s) => M.phase(scene, s);
const pin = s => M.pinTh(P('pinned', s));

export const PLATES = {
  oSphere: { text: "Bola pejal: massa paling sedikit yang berada jauh dari pusatnya.", facts: () => [['a', `${g(SP.a, 3)} m/s²`], ['time', `${g(SP.t, 2)} s`]] },
  oDisk: { text: "Sebuah cakram pejal.", facts: () => [['a', `${g(DI.a, 3)} m/s²`], ['time', `${g(DI.t, 2)} s`]] },
  oHoop: { text: "Gelang: seluruh massanya di tepi, sehingga sebagian besar energinya masuk ke putaran.", facts: () => [['a', `${g(HO.a, 3)} m/s²`], ['time', `${g(HO.t, 2)} s`]] },
  oFinish: { text: `${M.RACE.L} m menuruni lereng ${M.RACE.deg}°.`, facts: s => [['t', `${g(M.raceT(P('open', s)), 2)} s`]] },
  iMid: { text: "Batang yang berputar terhadap tengahnya.", facts: s => [['α', `${g(M.AL_G)} rad/s²`], ['ω', `${g(M.inW(M.AL_G, P('inertia', s)), 2)} rad/s`]] },
  iEnd: { text: "Batang yang sama berputar terhadap ujungnya: I = I_G + m(L/2)².", facts: s => [['α', `${g(M.AL_END)} rad/s²`], ['ω', `${g(M.inW(M.AL_END, P('inertia', s)), 2)} rad/s`]] },
  iMoment: { text: "Momen yang sama pada setiap batang, lalu dibalik untuk membuat keduanya diam kembali.", facts: () => [['M', `${M.TORQUE} N·m`]] },
  tTruck: { text: "Bak truk, yang sedang dipercepat. Jalan bergulir mundur makin lama makin cepat.", facts: s => [['a', `${M.tipOn(P('tip', s)) ? M.CAB.a : 0} m/s²`]] },
  tCab: { text: "Lemari, terbawa tanpa tergelincir atau terguling.", facts: () => [["terguling pada", `${g(M.A_TIP, 2)} m/s²`]] },
  tFeet: { text: "Dorongan lantai dan gesekan pada setiap kaki. Hanya total gesekan yang tetap (ma), bukan pembagiannya.", facts: s => { const a = M.tipOn(P('tip', s)) ? M.CAB.a : 0, nr = M.CAB.m * M.G / 2 + M.CAB.m * a * M.CAB.h / (2 * M.CAB.w); return [["N belakang", `${g(nr, 1)} N`], ["N depan", `${g(M.CAB.m * M.G - nr, 1)} N`]]; } },
  tKin: { text: "Berat di G, dan ma: hasil penjumlahan gaya-gaya.", facts: () => [['W', `${g(M.CAB.m * M.G, 1)} N`], ['ma', `${M.F_CAB} N`]] },
  pRod: { text: `Batang ${M.ROD.m} kg, ${M.ROD.L} m, berayun pada pin tanpa gesekan.`, facts: s => { const th = pin(s); return [["θ di bawah horizontal", `${g(th * 180 / Math.PI, 1)}°`], ['ω', `${g(M.pinW(th), 2)} rad/s`], ['α', `${g(M.pinAl(th), 2)} rad/s²`]]; } },
  pPin: { text: "Dorongan pin pada batang: ¼mg cos θ tegak lurus batang, 2.5mg sin θ sepanjang batang.", facts: s => { const th = pin(s); return [['across', `${g(M.pinAt(th), 2)} N`], ['along', `${g(M.pinAn(th), 2)} N`]]; } },
  pBars: { text: "Energi kinetik ½I_Oω², energi potensial dari titik terendah G, dan jumlah keduanya.", facts: s => { const T = 0.5 * M.I_END * M.pinW(pin(s)) ** 2; return [['T', `${g(T, 2)} J`], ['V', `${g(M.T_BOT - T, 2)} J`]]; } },
  dDisk: { text: `Cakram ${M.DK.m} kg, jari-jari ${M.DK.r} m, menggelinding tanpa selip.`, facts: s => { const t = M.dkT(P('incline', s)); return [['v_G', `${g(M.A_DK * t, 2)} m/s`], ['ω', `${g(M.A_DK * t / M.DK.r, 2)} rad/s`]]; } },
  dForces: { text: "Berat, di G, dan gaya normal, tegak lurus lereng melalui G.", facts: () => [['W', `${g(M.DK.m * M.G, 1)} N`], ['N', `${g(M.N_DK, 2)} N`]] },
  dFric: { text: "Gesekan di titik kontak, menaiki lereng (digambar tiga kali lebih panjang). Hanya gesekan inilah yang memutar cakram.", facts: () => [['F', `${g(M.F_DK, 2)} N`], ["memerlukan μ ≥", `${g(M.MU_DK, 3)}`]] },
  dAcc: { text: "Percepatan pusat, menuruni lereng.", facts: () => [['a_G', `${g(M.A_DK, 2)} m/s²`], ['α', `${g(M.AL_DK, 1)} rad/s²`]] },
  sRod: { text: `Batang ${M.ROD.m} kg, menggantung pada sebuah pin.`, facts: () => [['I_O', `${g(M.I_END, 2)} kg·m²`]] },
  sBall: { text: `Bola ${M.HIT.m} kg dengan ${M.HIT.v} m/s. Momentum sudutnya terhadap pin adalah mvd.`, facts: () => [['H_O', `${g(M.H_HIT, 2)} kg·m²/s`]] },
  sSwing: { text: "Batang dan bola sesudah tumbukan, dan seberapa tinggi keduanya berayun.", facts: () => [["ω sesaat sesudah", `${g(M.W_HIT, 3)} rad/s`], ["berayun sampai", `${g(M.PHI_HIT * 180 / Math.PI, 1)}°`]] },
  sPerc: { text: "Pusat perkusi, dua pertiga ke bawah. Pukulan di sini membuat pin tidak terbebani.", facts: () => [["di bawah pin", `${M.X_PERC} m`]] },
};
export const PRACTICE = {};   // the paid questions are in problems/rigidforces.mjs
