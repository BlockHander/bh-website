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
    kicker: "第 6 章", title: "剛體平面動力學", sub: "力、力矩及其造成的運動",
    body: `
      <p class="lede">讓一個實心球、一個實心圓盤和一個圓環同時從斜面頂端出發。無論它們的質量與大小為何，它們每次到達底部的順序都相同：球、圓盤、然後圓環。</p>
      <p>第 2 章會說三者都以 <i>g</i> sin θ 加速。這對無摩擦滑動的滑塊是對的，但滾動的物體還必須被帶動旋轉，而這有多困難取決於質量的位置。<b>質量轉動慣量</b> <i>I</i> 衡量的就是這一點：圓環的所有質量都在邊緣，所以在相同質量與半徑下，它最難轉起來。</p>
      <p>本章在 ΣF = <i>ma</i> 之外加入力矩方程式。對傾斜 ${M.RACE.deg}°、長 ${M.RACE.L} m 的斜面，${tex.inline(String.raw`I = k\,mr^2`)} 的物體以 ${tex.inline(String.raw`a = \dfrac{g\sin\theta}{1 + k}`)} 滾下（第 6.4 頁說明原因）。加速度與到達底部的時間：</p>
      <div class="eq">${tex(String.raw`\begin{aligned} \text{sphere, } k = \tfrac25&: \ ${n(SP.a, 2)}\text{ m/s}^2,\ ${n(SP.t, 2)}\text{ s} \\ \text{disk, } k = \tfrac12&: \ ${n(DI.a, 2)}\text{ m/s}^2,\ ${n(DI.t, 2)}\text{ s} \\ \text{hoop, } k = 1&: \ ${n(HO.a, 2)}\text{ m/s}^2,\ ${n(HO.t, 2)}\text{ s} \end{aligned}`)}</div>
      <p>質量與半徑被消去；只有形狀有影響。無摩擦滑動的滑塊會贏過這三者，只需 ${n(M.T_SLIDE, 2)} s。</p>`,
    cam: cam('open', 21, { az: -3, el: 4 }), lit: 'oHoop', look: {}, scene: 'open',
    fig: "圓環總是輸",
  },
  {
    kicker: '6.1', title: "質量轉動慣量", sub: "質量如何抵抗轉動",
    body: `
      <p class="lede">對於轉動，轉動慣量扮演的角色，就像質量在直線運動中所扮演的。每一小塊質量的貢獻取決於它到軸的距離平方：</p>
      <div class="eq">${tex(String.raw`I = \int r^2\,dm`)}</div>
      <p>單位為 kg·m²。幾個一再出現的例子，皆對通過質心 G 的軸：細長桿，${tex.inline(String.raw`\tfrac1{12}mL^2`)}；實心圓盤或圓柱，${tex.inline(String.raw`\tfrac12 mr^2`)}；圓環或細環，${tex.inline(String.raw`mr^2`)}；實心球，${tex.inline(String.raw`\tfrac25 mr^2`)}。</p>
      <p>對與 G 相距 <i>d</i> 的任何平行軸，<b>平行軸定理</b>給出</p>
      <div class="eq">${tex(String.raw`I = I_G + md^2`)}</div>
      <p>一根 ${M.ROD.m} kg、長 ${M.ROD.L} m 的桿，${tex.inline(String.raw`I_G = \tfrac1{12}(${M.ROD.m})(${M.ROD.L})^2 = ${n(M.I_G, 2)}\text{ kg}\cdot\text{m}^2`)}。對其端點，${tex.inline(String.raw`I_O = ${n(M.I_G, 2)} + ${M.ROD.m}(${M.ROD.L / 2})^2 = ${n(M.I_END, 2)}\text{ kg}\cdot\text{m}^2`)}，是前者的四倍。同樣 ${M.TORQUE} N·m 的力矩，使第一根以 ${g(M.AL_G)} rad/s² 轉起來，第二根只有 ${g(M.AL_END)} rad/s²：圖中，繞中點轉的桿轉了四圈時，另一根只轉了一圈。</p>`,
    cam: cam('inertia', 20, { el: 4 }), lit: 'iMoment', look: {}, scene: 'inertia',
    fig: "相同力矩，轉速只有四分之一",
  },
  {
    kicker: '6.2', title: "平移", sub: "移動而不轉動",
    body: `
      <p class="lede">做平面運動的剛體遵守三個方程式：兩個用於質心，一個用於轉動，</p>
      <div class="eq">${tex(String.raw`\begin{gathered} \sum F_x = m(a_G)_x \\ \sum F_y = m(a_G)_y \\ \sum M_G = I_G\,\alpha \end{gathered}`)}</div>
      <p>當它只作平移時，α = 0，所以對 G 的力矩必須平衡。僅憑這個條件，就決定了載重如何在各支承之間分配。</p>
      <p>一個 ${M.CAB.m} kg 的櫃子，寬 ${M.CAB.w} m、高 ${M.CAB.h} m，G 在其中央，載在一輛以 ${M.CAB.a} m/s² 加速的卡車上。腳上的摩擦力必須給它向前的 ${tex.inline(String.raw`ma = ${M.F_CAB}\text{ N}`)}，作用在地板高度，位於 G 下方 ${M.CAB.h / 2} m。取 ${tex.inline(String.raw`N_r + N_f = mg`)} 並對 G 取力矩，</p>
      <div class="eq">${tex(String.raw`\begin{gathered} (N_r - N_f)\,\tfrac{${M.CAB.w}}{2} = ${M.F_CAB}\,(${M.CAB.h / 2}) \\ N_r = ${n(M.N_REAR, 2)}\text{ N}, \quad N_f = ${n(M.N_FRONT, 2)}\text{ N} \end{gathered}`)}</div>
      <p>後腳承受的力約為前腳的四倍。當 ${tex.inline(String.raw`a = g\,w/h = ${n(M.A_TIP, 2)}\text{ m/s}^2`)} 時，前腳的推力降為零，櫃子向後傾倒，只要摩擦力（在 2 m/s² 時 μ 大於 ${n(M.MU_MIN, 3)}）不使它先滑動。</p>`,
    cam: cam('tip', 20, { az: 2, el: 4 }), lit: 'tFeet', look: {}, scene: 'tip',
    fig: "後腳承受載重",
  },
  {
    kicker: '6.3', title: "繞固定軸轉動", sub: "繞銷轉動",
    body: `
      <p class="lede">繞固定銷 O 轉動的物體，其質心在圓上運動，所以 ${tex.inline(String.raw`(a_G)_t = \alpha r_G`)} 與 ${tex.inline(String.raw`(a_G)_n = \omega^2 r_G`)}。對銷取力矩，可使銷的未知推力不出現在方程式中：</p>
      <div class="eq">${tex(String.raw`\sum M_O = I_O\,\alpha`)}</div>
      <p>第 6.1 頁的桿，一端以銷固定，從水平位置放開。釋放瞬間 ω = 0，其重量作用在離銷 ${M.ROD.L / 2} m 處：</p>
      <div class="eq">${tex(String.raw`\begin{gathered} mg\,\tfrac{L}{2} = \tfrac13 mL^2\,\alpha \\ \alpha = \frac{3g}{2L} = ${n(M.AL0, 2)}\text{ rad/s}^2 \end{gathered}`)}</div>
      <p>所以 G 一開始以 ${tex.inline(String.raw`\alpha L/2 = ${n(M.AG0, 2)}\text{ m/s}^2`)} 向下，小於 <i>g</i>：銷仍然托著桿，提供 ${tex.inline(String.raw`mg - ma_G = ${n(M.A_T0, 2)}\text{ N}`)}，即其重量的四分之一。（自由端一開始以 1.5<i>g</i> 向下，比落下的球還快。）</p>
      <p>桿擺動時，同樣的兩個方程式給出銷在水平面下方每個角度 θ 的推力：垂直於桿的 ${tex.inline(String.raw`\tfrac14 mg\cos\theta`)} 與沿桿、指向銷的 ${tex.inline(String.raw`\tfrac52 mg\sin\theta`)}。</p>`,
    cam: cam('pinned', 17, { dx: -1.4, el: 4 }), lit: 'pPin', look: {}, scene: 'pinned',
    fig: "銷承受四分之一",
  },
  {
    kicker: '6.4', title: "一般平面運動", sub: "滾動，以及何時打滑",
    body: `
      <p class="lede">同時移動與轉動的物體需要全部三個方程式，再加上 a<sub>G</sub> 與 α 之間的運動學關係。對無滑動滾動，這個關係是 ${tex.inline(String.raw`a_G = \alpha r`)}。</p>
      <p>一個 ${M.DK.m} kg、半徑 ${M.DK.r} m 的圓盤，從靜止開始滾下 ${M.DK.deg}° 的斜面。沿斜面方向的方程式，以及對 G 取力矩（只有摩擦力 <i>F</i> 有力矩）：</p>
      <div class="eq">${tex(String.raw`\begin{gathered} mg\sin\theta - F = m a_G \\ F r = \tfrac12 m r^2\,\alpha \\ a_G = \tfrac23 g\sin\theta = ${n(M.A_DK, 2)}\text{ m/s}^2 \end{gathered}`)}</div>
      <p>得 α = ${n(M.AL_DK, 1)} rad/s²，摩擦力 ${tex.inline(String.raw`F = \tfrac13 mg\sin\theta = ${n(M.F_DK, 2)}\text{ N}`)} 沿斜面向上，並且 ${tex.inline(String.raw`N = mg\cos\theta = ${n(M.N_DK, 2)}\text{ N}`)}。摩擦力在此不作功（接觸點不滑動），但沒有它，圓盤根本無法轉動。</p>
      <p>只有在地板能提供那個摩擦力時，答案才成立：${tex.inline(String.raw`F \le \mu_s N`)}，所以 μ<sub>s</sub> 至少必須是 ${tex.inline(String.raw`\tfrac13\tan\theta = ${n(M.MU_DK, 3)}`)}。在更滑的斜面上，它會一邊轉一邊滑動。此時 <i>F</i> = μ<sub>k</sub><i>N</i>，滾動關係式也不再成立：當 μ<sub>k</sub> = ${M.MU_SL}，${tex.inline(String.raw`a_G = ${n(M.A_SL, 2)}\text{ m/s}^2`)}，但 α 只有 ${n(M.AL_SL, 2)} rad/s²。</p>`,
    cam: cam('incline', 19, { az: -2, el: 4 }), lit: 'dFric', look: {}, scene: 'incline',
    fig: "摩擦力使其轉動",
  },
  {
    kicker: '6.5', title: "功與能量", sub: "平移與轉動中的能量",
    body: `
      <p class="lede">剛體的動能包含質心運動的部分與轉動的部分：</p>
      <div class="eq">${tex(String.raw`T = \tfrac12 m v_G^2 + \tfrac12 I_G\,\omega^2`)}</div>
      <p>對於繞固定銷 O 的轉動，兩者合併為 ${tex.inline(String.raw`T = \tfrac12 I_O\,\omega^2`)}。有了它，第 3 章的 ${tex.inline(String.raw`T_1 + V_1 = T_2 + V_2`)} 對物體也如同對質點一樣有效，而且通常是求速率最快的方法。</p>
      <p>再看那根有銷的桿，從水平位置擺到鉛直位置。G 下降 ${M.ROD.L / 2} m：</p>
      <div class="eq">${tex(String.raw`\begin{gathered} mg\,\tfrac{L}{2} = \tfrac12\left(\tfrac13 mL^2\right)\omega^2 \\ \omega = \sqrt{\frac{3g}{L}} = ${n(M.W_BOT, 2)}\text{ rad/s} \end{gathered}`)}</div>
      <p>底部的 ${n(M.T_BOT, 2)} J 動能，正是釋出的全部位能。現在銷的推力可由 ΣF = <i>ma</i><sub>G</sub> 求得：G 以 ${tex.inline(String.raw`\omega^2 L/2`)} 朝銷在圓上運動，所以銷向上拉的力是 ${tex.inline(String.raw`mg + m\omega^2 L/2 = ${n(M.A_BOT, 2)}\text{ N}`)}，為重量的兩倍半。銷處沒有摩擦時，桿會一直擺到另一側的水平位置，再擺回來，永遠如此。</p>`,
    cam: cam('pinned', 21, { dx: 0.6, el: 4 }), lit: 'pBars', look: {}, scene: 'pinned',
    fig: "T 與 V 互換，總量不變",
  },
  {
    kicker: '6.6', title: "衝量與動量", sub: "對銷的角動量",
    body: `
      <p class="lede">對剛體而言，線動量是 ${tex.inline(String.raw`m\mathbf v_G`)}，對 G 的角動量是 ${tex.inline(String.raw`I_G\,\omega`)}。對固定銷 O 則是 ${tex.inline(String.raw`I_O\,\omega`)}。衝量改變它們，如同第 4 章：</p>
      <div class="eq">${tex(String.raw`I_O\,\omega_1 + \sum\int M_O\,dt = I_O\,\omega_2`)}</div>
      <p>在突然的打擊中，銷的衝量未知，但它對銷沒有力矩。所以對銷的角動量在碰撞過程中守恆，即使線動量並不守恆。</p>
      <p>一顆 ${M.HIT.m} kg 的球以 ${M.HIT.v} m/s 撞擊垂吊桿的末端並黏住。對銷：</p>
      <div class="eq">${tex(String.raw`\begin{gathered} ${M.HIT.m}(${M.HIT.v})(${M.ROD.L}) = \left(${n(M.I_END, 2)} + ${M.HIT.m}(${M.ROD.L})^2\right)\omega \\ \omega = \frac{${n(M.H_HIT, 2)}}{${n(M.I_HIT, 3)}} = ${n(M.W_HIT, 3)}\text{ rad/s} \end{gathered}`)}</div>
      <p>之後的能量使它升到 ${n(M.PHI_HIT * 180 / Math.PI, 1)}°。打擊期間，銷沿打擊方向給出了 ${n(M.J_PIN, 2)} N·s 的衝量。若改在銷下方 ${tex.inline(String.raw`\tfrac23 L = ${M.X_PERC}\text{ m}`)} 處撞擊，也就是<b>打擊中心</b>，銷就感受不到任何力：這就是球棒或槌柄的甜蜜點。</p>`,
    cam: cam('strike', 19, { el: 4 }), lit: 'sSwing', look: {}, scene: 'strike',
    fig: "對銷保持不變",
  },
];

const P = (scene, s) => M.phase(scene, s);
const pin = s => M.pinTh(P('pinned', s));

export const PLATES = {
  oSphere: { text: "實心球：質量遠離中心的部分最少。", facts: () => [['a', `${g(SP.a, 3)} m/s²`], ['time', `${g(SP.t, 2)} s`]] },
  oDisk: { text: "實心圓盤。", facts: () => [['a', `${g(DI.a, 3)} m/s²`], ['time', `${g(DI.t, 2)} s`]] },
  oHoop: { text: "圓環：所有質量都在邊緣，所以最多的能量轉為轉動。", facts: () => [['a', `${g(HO.a, 3)} m/s²`], ['time', `${g(HO.t, 2)} s`]] },
  oFinish: { text: `沿 ${M.RACE.deg}° 斜面下滑 ${M.RACE.L} m。`, facts: s => [['t', `${g(M.raceT(P('open', s)), 2)} s`]] },
  iMid: { text: "繞中點轉動的桿。", facts: s => [['α', `${g(M.AL_G)} rad/s²`], ['ω', `${g(M.inW(M.AL_G, P('inertia', s)), 2)} rad/s`]] },
  iEnd: { text: "同一根桿繞其端點轉動：I = I_G + m(L/2)²。", facts: s => [['α', `${g(M.AL_END)} rad/s²`], ['ω', `${g(M.inW(M.AL_END, P('inertia', s)), 2)} rad/s`]] },
  iMoment: { text: "每根桿受相同力矩，然後反向，使兩者回到靜止。", facts: () => [['M', `${M.TORQUE} N·m`]] },
  tTruck: { text: "卡車貨斗，正在加速。道路向後捲動得越來越快。", facts: s => [['a', `${M.tipOn(P('tip', s)) ? M.CAB.a : 0} m/s²`]] },
  tCab: { text: "櫃子，被帶著走，既不滑動也不傾倒。", facts: () => [["傾倒於", `${g(M.A_TIP, 2)} m/s²`]] },
  tFeet: { text: "每隻腳上的地板推力與摩擦力。只有摩擦力總和是固定的 (ma)，如何分配則不固定。", facts: s => { const a = M.tipOn(P('tip', s)) ? M.CAB.a : 0, nr = M.CAB.m * M.G / 2 + M.CAB.m * a * M.CAB.h / (2 * M.CAB.w); return [["N 後", `${g(nr, 1)} N`], ["N 前", `${g(M.CAB.m * M.G - nr, 1)} N`]]; } },
  tKin: { text: "G 處的重量，以及 ma：各力合成的效果。", facts: () => [['W', `${g(M.CAB.m * M.G, 1)} N`], ['ma', `${M.F_CAB} N`]] },
  pRod: { text: `${M.ROD.m} kg、${M.ROD.L} m 的桿，在無摩擦的銷上擺動。`, facts: s => { const th = pin(s); return [["水平面以下 θ", `${g(th * 180 / Math.PI, 1)}°`], ['ω', `${g(M.pinW(th), 2)} rad/s`], ['α', `${g(M.pinAl(th), 2)} rad/s²`]]; } },
  pPin: { text: "銷對桿的推力：垂直於桿 ¼mg cos θ，沿桿 2.5mg sin θ。", facts: s => { const th = pin(s); return [['across', `${g(M.pinAt(th), 2)} N`], ['along', `${g(M.pinAn(th), 2)} N`]]; } },
  pBars: { text: "動能 ½I_Oω²，以 G 的最低點為基準的位能，以及兩者之和。", facts: s => { const T = 0.5 * M.I_END * M.pinW(pin(s)) ** 2; return [['T', `${g(T, 2)} J`], ['V', `${g(M.T_BOT - T, 2)} J`]]; } },
  dDisk: { text: `一個 ${M.DK.m} kg、半徑 ${M.DK.r} m 的圓盤，無滑動滾動。`, facts: s => { const t = M.dkT(P('incline', s)); return [['v_G', `${g(M.A_DK * t, 2)} m/s`], ['ω', `${g(M.A_DK * t / M.DK.r, 2)} rad/s`]]; } },
  dForces: { text: "G 處的重量，以及通過 G 且垂直於斜面的正向力。", facts: () => [['W', `${g(M.DK.m * M.G, 1)} N`], ['N', `${g(M.N_DK, 2)} N`]] },
  dFric: { text: "接觸處的摩擦力，沿斜面向上（畫成三倍長）。只有它使圓盤轉動。", facts: () => [['F', `${g(M.F_DK, 2)} N`], ["需要 μ ≥", `${g(M.MU_DK, 3)}`]] },
  dAcc: { text: "質心的加速度，沿斜面向下。", facts: () => [['a_G', `${g(M.A_DK, 2)} m/s²`], ['α', `${g(M.AL_DK, 1)} rad/s²`]] },
  sRod: { text: `${M.ROD.m} kg 的桿，懸吊在銷上。`, facts: () => [['I_O', `${g(M.I_END, 2)} kg·m²`]] },
  sBall: { text: `一顆 ${M.HIT.m} kg 的球，速率 ${M.HIT.v} m/s。它對銷的角動量是 mvd。`, facts: () => [['H_O', `${g(M.H_HIT, 2)} kg·m²/s`]] },
  sSwing: { text: "撞擊後的桿與球，以及它們擺得多高。", facts: () => [["剛過後的 ω", `${g(M.W_HIT, 3)} rad/s`], ["擺到", `${g(M.PHI_HIT * 180 / Math.PI, 1)}°`]] },
  sPerc: { text: "打擊中心，在往下三分之二處。在此打擊，銷不受力。", facts: () => [["銷下方", `${M.X_PERC} m`]] },
};
export const PRACTICE = {};   // the paid questions are in problems/rigidforces.mjs
