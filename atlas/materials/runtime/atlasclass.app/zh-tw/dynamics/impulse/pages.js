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
    kicker: "第 4 章", title: "衝量與動量", sub: "力在一段時間內的作用",
    body: `
      <p class="lede">第 3 章沿著路徑對牛頓定律積分，得到功與能量。改為對時間積分，則得到力學的另一條重要記帳法則：力的<b>衝量</b>會改變其作用對象的<b>動量</b>。</p>
      <div class="eq">${tex(String.raw`\int_{t_1}^{t_2}\mathbf F\,dt = m\mathbf v_2 - m\mathbf v_1`)}</div>
      <p>當力又大又短暫，短到無法逐刻量測時，這就是最自然的工具。球棒擊中一顆以 ${M.BAT.u} m/s 飛來、質量 ${M.BAT.m} kg 的棒球，並以 ${M.BAT.v} m/s 將它打回。取向外的方向為正，則衝量為</p>
      <div class="eq">${tex(String.raw`\begin{gathered} J = m(v_2 - v_1) \\ = ${M.BAT.m}\,(${M.BAT.v} - (-${M.BAT.u})) = ${n(M.J_BAT, 2)}\text{ N}\cdot\text{s} \end{gathered}`)}</div>
      <p>在約 ${M.BAT.tau * 1000} ms 的接觸時間內，平均力為 ${tex.inline(String.raw`J/\Delta t \approx ${n(M.F_AVG / 1000, 1)}\text{ kN}`)}，接近一輛小型汽車的重量。真實的力有起有落：此處畫成面積相同的平滑脈衝，峰值約為 ${n(M.F_PK / 1000, 1)} kN。對球而言，只有面積才重要。</p>`,
    cam: cam('open', 19, { az: -3, el: 4 }), lit: 'bPulse', look: {}, scene: 'open',
    fig: "脈衝下的面積",
  },
  {
    kicker: '4.1', title: "線衝量與線動量", sub: "mv₁ + Σ∫F dt = mv₂",
    body: `
      <p class="lede">質點的<b>線動量</b>為 ${tex.inline(String.raw`\mathbf L = m\mathbf v`)}，是與速度同方向的向量，單位為 kg·m/s（與 N·s 相同）。將 ΣF = <i>m</i> d<b>v</b>/d<i>t</i> 寫出並積分：</p>
      <div class="eq">${tex(String.raw`m\mathbf v_1 + \sum\int_{t_1}^{t_2}\mathbf F\,dt = m\mathbf v_2`)}</div>
      <p>這是向量方程式，所以在每個方向上各自成立。當力以<b>時間</b>的函數給定時，這就是適用的工具，就像力以位置的函數給定時用功與能量一樣。</p>
      <p>一個 ${M.CR.m} kg 的木箱放在 μ = ${M.CR.mu} 的地板上。推力 ${tex.inline(String.raw`P = ${M.CR.k}t`)} N 作用 ${M.CR.T} s。摩擦力最多能承受 ${tex.inline(String.raw`\mu mg = ${n(M.F_FR, 2)}\text{ N}`)}，所以木箱要到 ${tex.inline(String.raw`t_0 = ${n(M.F_FR, 2)}/${M.CR.k} = ${n(M.T0, 3)}\text{ s}`)} 才開始滑動。此後，在水平方向上：</p>
      <div class="eq">${tex(String.raw`\begin{aligned} ${M.CR.m}\,v_2 &= \int_{t_0}^{4} ${M.CR.k}t\,dt - ${n(M.F_FR, 2)}\,(4 - t_0) \\ v_2 &= ${n(M.V_CR, 1)}\text{ m/s} \end{aligned}`)}</div>
      <p>光是推力就提供 ${tex.inline(String.raw`\int_0^4 ${M.CR.k}t\,dt = ${M.J_P}\text{ N}\cdot\text{s}`)}，但 <i>t</i><sub>0</sub> 之前的部分只是在抵抗靜摩擦力，之後摩擦力也會取走它的一份。在圖上，木箱的動量就是推力與摩擦力之間的面積。</p>`,
    cam: cam('crate', 21.5, { az: 2 }), lit: 'kImp', look: {}, scene: 'crate',
    fig: "動量是 P 與 f 之間的面積",
  },
  {
    kicker: '4.2', title: "線動量守恆", sub: "當外衝量為零時",
    body: `
      <p class="lede">兩個物體互相推擠時，兩力大小相等、方向相反，作用時間也相同，所以它們的衝量互相抵消。若在某個方向上，這一對物體以外沒有任何力給予衝量，則沿該方向的總動量不變：</p>
      <div class="eq">${tex(String.raw`\sum m\mathbf v_1 = \sum m\mathbf v_2`)}</div>
      <p>水平地面上的重量與正向力都是鉛直的，所以動量在水平方向守恆。又小又只在短暫碰撞期間作用的力（此處指滾動阻力），其衝量也可忽略。</p>
      <p>一輛 ${M.CPL.m1} kg 的貨車以 ${M.CPL.u1} m/s 滾行，撞上一輛靜止的 ${M.CPL.m2} kg 貨車，兩車連結在一起：</p>
      <div class="eq">${tex(String.raw`\begin{gathered} ${M.CPL.m1}(${M.CPL.u1}) + 0 = (${M.CPL.m1} + ${M.CPL.m2})\,v \\ v = ${n(M.V_CPL, 3)}\text{ m/s} \end{gathered}`)}</div>
      <p>動量保持不變，但能量不然：動能從 ${g(M.KE1 / 1000, 1)} kJ 降到 ${g(M.KE2 / 1000, 2)} kJ，其中 ${g(M.KE_LOST, 0)} J（${g(M.KE_LOST / M.KE1 * 100, 0)}%）轉為連結器的變形、噪音與熱。此處連功與能量都無法求出答案，因為沒有人知道連結力所作的功；動量則不需要它。</p>`,
    cam: cam('couple', 24, { az: -2, dx: 0.6, dy: -0.4 }), lit: 'uBars', look: {}, scene: 'couple',
    fig: "總量保持不變",
  },
  {
    kicker: '4.3', title: "碰撞", sub: "恢復係數",
    body: `
      <p class="lede">在<b>正向碰撞</b>中，兩物體沿著連接其質心的直線運動。動量在碰撞過程中守恆，但這只是一個方程式，卻有兩個未知的末速率。第二個方程式來自接觸的彈性程度。</p>
      <p><b>恢復係數</b>比較兩者分離時的速率與接近時的速率：</p>
      <div class="eq">${tex(String.raw`e = \frac{v'_B - v'_A}{u_A - u_B}`)}</div>
      <p>它取決於材料與碰撞速率，範圍從 1（完全<b>彈性</b>：沒有能量損失）到 0（完全<b>塑性</b>：兩者黏在一起，如同那兩輛貨車）。</p>
      <p>球 A 質量 ${M.CI.mA} kg、速率 ${M.CI.uA} m/s，撞上靜止的球 B（質量 ${M.CI.mB} kg），e = ${M.CI.e}：</p>
      <div class="eq">${tex(String.raw`\begin{aligned} ${M.CI.mA}(${M.CI.uA}) + 0 &= ${M.CI.mA}\,v'_A + ${M.CI.mB}\,v'_B \\ v'_B - v'_A &= ${M.CI.e}\,(${M.CI.uA}) = ${M.CI.e * M.CI.uA} \end{aligned}`)}</div>
      <p>所以 ${tex.inline(String.raw`v'_A = ${g(M.CI_OUT.v1)}`)} 且 ${tex.inline(String.raw`v'_B = ${g(M.CI_OUT.v2)}\text{ m/s}`)}：A 完全停住。動能從 ${g(M.CI_KE[0])} J 降到 ${g(M.CI_KE[1])} J。若 e = 1，A 會以 ${g(-M.CI_EL.v1)} m/s 彈回，B 則以 ${g(M.CI_EL.v2)} 離開；若 e = 0，兩者會以 ${g(M.CI_PL.v1)} 一起前進。圖中顯示了兩者之間的每一種情況。</p>`,
    cam: cam('central', 20, { az: 2, dy: 0.3 }), lit: 'eGraph', look: {}, scene: 'central',
    fig: "由 e 決定的反彈",
  },
  {
    kicker: '4.4', title: "斜向碰撞", sub: "沿碰撞線方向與垂直方向",
    body: `
      <p class="lede">當速度不沿著連心線時，將每個速度分成沿<b>碰撞線</b> <i>n</i>（接觸時通過兩個質心）的分量，以及與其垂直的分量 <i>t</i>。</p>
      <ul>
        <li><b>沿 n 方向</b>，碰撞作用於此：這一對物體的動量守恆，恢復係數的規則也成立，與正向碰撞相同。</li>
        <li><b>沿 t 方向</b>，光滑表面只沿 <i>n</i> 方向施力，所以每個物體自身的動量與速度都不變。</li>
      </ul>
      <p>兩個相同的光滑圓盤：A 以 ${M.OB.u} m/s 運動，撞擊靜止的 B，碰撞線與 A 的路徑夾 ${M.OB.deg}°，e = ${M.OB.e}。A 的速度沿 <i>n</i> 方向有 ${tex.inline(String.raw`${M.OB.u}\cos ${M.OB.deg}° = ${n(M.UN, 2)}`)}，垂直方向有 ${tex.inline(String.raw`${M.OB.u}\sin ${M.OB.deg}° = ${n(M.UT, 2)}`)}。沿 <i>n</i> 方向，質量相等時：</p>
      <div class="eq">${tex(String.raw`\begin{gathered} v'_{An} + v'_{Bn} = ${n(M.UN, 2)} \\ v'_{Bn} - v'_{An} = ${M.OB.e}\,(${n(M.UN, 2)}) \\ v'_{An} = ${n(M.VAN, 3)}, \quad v'_{Bn} = ${n(M.VBN, 3)}\text{ m/s} \end{gathered}`)}</div>
      <p>B 沿 <i>n</i> 方向以 ${g(M.VB_OB, 2)} m/s 離開。A 在垂直於該線的方向保持其 ${n(M.UT, 2)} m/s，所以它以 ${tex.inline(String.raw`\sqrt{${n(M.VAN, 3)}^2 + ${n(M.UT, 2)}^2} = ${n(M.VA_OB, 2)}\text{ m/s}`)} 離開，偏離 B。（當 e = 1 時，兩者會恰好以直角分開，撞球選手都知道這一點。）</p>`,
    cam: cam('oblique', 19, { el: 6 }), lit: 'qComp', look: {}, scene: 'oblique',
    fig: "兩個分量，兩條規則",
  },
  {
    kicker: '4.5', title: "角動量", sub: "動量矩",
    body: `
      <p class="lede">質點對 O 點的<b>角動量</b>，就是其線動量對 O 的力矩：</p>
      <div class="eq">${tex(String.raw`\mathbf H_O = \mathbf r\times m\mathbf v, \qquad \sum\mathbf M_O = \dot{\mathbf H}_O`)}</div>
      <p>在平面上，其大小為 <i>m v d</i>，其中 <i>d</i> 是 O 到速度作用線的垂直距離，單位為 kg·m²/s。對時間積分後，力矩的角衝量會改變它。所以若力<b>對 O 沒有力矩</b>，則 H<sub>O</sub> 守恆。</p>
      <p>一顆 ${M.ST.m} kg 的球在光滑桌面上，以 ${M.ST.v1} m/s 沿半徑 ${M.ST.r1} m 的圓滑動，由穿過一個孔的繩子拉住。然後將繩子往下拉，直到半徑變為 ${M.ST.r2} m。繩的拉力永遠指向孔，所以對孔沒有力矩：</p>
      <div class="eq">${tex(String.raw`\begin{gathered} m r_1 v_1 = m r_2 v_2 \\ v_2 = \frac{${M.ST.r1}\,(${M.ST.v1})}{${M.ST.r2}} = ${g(M.V2_ST)}\text{ m/s} \end{gathered}`)}</div>
      <p>半徑減半，速率加倍，每圈所需時間減為四分之一。能量不守恆：拉繩的手作了 ${tex.inline(String.raw`\tfrac12(${M.ST.m})(${g(M.V2_ST)}^2 - ${M.ST.v1}^2) = ${n(M.W_ST, 2)}\text{ J}`)} 的功。行星繞太陽時也以同樣的方式保持角動量不變，這就是克卜勒第二定律。</p>`,
    cam: cam('string', 15, { el: 8 }), lit: 'sVel', look: {}, scene: 'string',
    fig: "拉近後，轉得更快",
  },
  {
    kicker: '4.6', title: "變質量系統", sub: "火箭方程式",
    body: `
      <p class="lede">火箭推動排出的廢氣，廢氣也反推火箭。在短時間 d<i>t</i> 內，它以相對於自身 <i>u</i> 的速率拋出質量 d<i>m</i>。火箭加廢氣的動量，在沒有外力時，給出</p>
      <div class="eq">${tex(String.raw`m\,\frac{dv}{dt} = \dot m_e\,u`)}</div>
      <p>其中 ${tex.inline(String.raw`\dot m_e`)} 是廢氣離開的速率。右邊就是<b>推力</b>：它的作用像一個力，儘管火箭外部並沒有任何東西提供它。由於 ${tex.inline(String.raw`\dot m_e = -dm/dt`)}，從完整質量 <i>m</i><sub>0</sub> 到燃燒結束質量 <i>m</i><sub>f</sub> 分離變數並積分：</p>
      <div class="eq">${tex(String.raw`\Delta v = u\ln\frac{m_0}{m_f}`)}</div>
      <p>廢氣速率為 ${M.RK.u} m/s，且起始質量的四分之三是燃料（質量比為 ${M.RK.ratio}），得 ${tex.inline(String.raw`\Delta v = ${M.RK.u}\ln ${M.RK.ratio} = ${n(M.DV_RK, 0)}\text{ m/s}`)}，在沒有重力或阻力的空曠太空中。對數是太空飛行的難處：每多增加一個 <i>u</i> 的速率，質量比就要再乘以 <i>e</i> ≈ 2.72，這就是火箭要拋棄空的級段的原因。火箭可以比自己的廢氣更快：此處當起始質量的 ${g((1 - Math.exp(-1)) * 100, 0)}% 耗盡時，它超過 ${M.RK.u} m/s。</p>`,
    cam: cam('rocket', 20, { el: 3, dy: 0.3 }), lit: 'tCurve', look: {}, scene: 'rocket',
    fig: "速度與對數的關係",
  },
];

const P = (scene, s) => M.phase(scene, s);
const bt = s => M.batT(P('open', s));
const ct = s => (P('couple', s) - M.TC) * 3.2;
const it = s => P('central', s) - 0.45;
const it4 = s => P('oblique', s) - 0.42;

export const PLATES = {
  bBat: { text: "球棒在此固定不動：衝量改變的是球的運動。", facts: () => [['contact', `${M.BAT.tau * 1000} ms`]] },
  bBall: { text: `一顆 ${M.BAT.m} kg 的棒球。`, facts: s => [['v', `${g(M.batV(bt(s)), 1)} m/s`], ['mv', `${g(M.BAT.m * M.batV(bt(s)), 2)} kg·m/s`]] },
  bPulse: { text: "球棒對球的力隨時間的變化。其下面積就是衝量。", facts: s => [["目前的 F", `${g(M.batF(bt(s)) / 1000, 1)} kN`], ["目前累積的面積", `${g(M.batJ(bt(s)), 2)} N·s`], ['average', `${g(M.F_AVG / 1000, 2)} kN`]] },
  bVel: { text: "球的速度，隨面積累積而增加 J/m。", facts: () => [["Δv", `${M.BAT.u + M.BAT.v} m/s`]] },
  kCrate: { text: `質量 ${M.CR.m} kg 的木箱，位於 μ = ${M.CR.mu} 的地板上。`, facts: s => [['t', `${g(M.crT(P('crate', s)), 2)} s`], ['v', `${g(M.crV(M.crT(P('crate', s))), 2)} m/s`]] },
  kPush: { text: "推力每秒增加 100 N。", facts: s => [['P', `${g(M.CR.k * M.crT(P('crate', s)), 0)} N`]] },
  kFric: { text: "摩擦力：在達到 μmg 之前與推力相等，木箱一旦滑動，便穩定維持在 μmg。", facts: () => [['μmg', `${g(M.F_FR, 2)} N`], ["滑動自", `${g(M.T0, 3)} s`]] },
  kImp: { text: "推力與摩擦力之間的面積：淨衝量，等於木箱的動量。", facts: s => { const t = M.crT(P('crate', s)); return [['area', `${g(M.CR.m * M.crV(t), 1)} N·s`]]; } },
  uCar1: { text: `一輛 ${M.CPL.m1} kg 的貨車。`, facts: s => [['v', `${g(ct(s) < 0 ? M.CPL.u1 : M.V_CPL, 3)} m/s`]] },
  uCar2: { text: `一輛 ${M.CPL.m2} kg 的貨車，被撞之前靜止。`, facts: s => [['v', `${g(ct(s) < 0 ? 0 : M.V_CPL, 3)} m/s`]] },
  uBars: { text: "每輛車的動量以及總動量。連結使動量從一輛車傳到另一輛車，並保持總量不變。", facts: () => [['total', `${M.CPL.m1 * M.CPL.u1} kg·m/s`]] },
  uKE: { text: "碰撞前後的動能：連結碰撞中動能不守恆。", facts: () => [['before', `${g(M.KE1, 0)} J`], ['after', `${g(M.KE2, 0)} J`]] },
  eA: { text: `球 A，${M.CI.mA} kg。`, facts: s => [['v', `${g(it(s) < 0 ? M.CI.uA : M.CI_OUT.v1, 2)} m/s`]] },
  eB: { text: `球 B，${M.CI.mB} kg。`, facts: s => [['v', `${g(it(s) < 0 ? 0 : M.CI_OUT.v2, 2)} m/s`]] },
  eGraph: { text: "碰撞後的兩個速率，e 從 0（塑性）到 1（彈性）。圓點標示 e = 0.5。", facts: () => [["e = 0", `${g(M.CI_PL.v1)}, ${g(M.CI_PL.v2)} m/s`], ["e = 1", `${g(M.CI_EL.v1)}, ${g(M.CI_EL.v2)} m/s`]] },
  qLine: { text: "碰撞線 n：接觸時通過兩個質心。接觸力只沿此線作用。", facts: () => [["與 A 路徑的夾角", `${M.OB.deg}°`]] },
  qA: { text: "圓盤 A：其 t 方向分量不變；其 n 方向分量因碰撞而減小。", facts: s => [['speed', `${g(it4(s) < 0 ? M.OB.u : M.VA_OB, 3)} m/s`]] },
  qB: { text: "圓盤 B 沿 n 方向離開：它只受到沿 n 方向的力。", facts: s => [['speed', `${g(it4(s) < 0 ? 0 : M.VB_OB, 3)} m/s`]] },
  qComp: { text: "A 的速度，分解為沿碰撞線與垂直碰撞線的分量。", facts: s => it4(s) < 0 ? [['n', `${g(M.UN, 2)} m/s`], ['t', `${g(M.UT, 2)} m/s`]] : [['n', `${g(M.VAN, 3)} m/s`], ['t', `${g(M.UT, 2)} m/s`]] },
  sHole: { text: "孔 O。繩子朝向它拉，所以繩子對它沒有力矩。", facts: () => [['H_O', `${g(M.H_ST, 2)} kg·m²/s`]] },
  sBall: { text: `一顆 ${M.ST.m} kg 的球在光滑桌面上滑動。`, facts: s => { const r = M.stR(P('string', s)); return [['r', `${g(r, 3)} m`], ["m r v", `${g(M.H_ST, 2)} kg·m²/s`]]; } },
  sVel: { text: "速度在此永遠垂直於繩。r v 保持固定，所以 r 縮小時 v 變大。", facts: s => { const r = M.stR(P('string', s)); return [['v', `${g(M.H_ST / (M.ST.m * r), 2)} m/s`]]; } },
  sPull: { text: "繩的張力，朝向孔，大小為 mv²/r。繩被拉進時，它會作功。", facts: s => { const r = M.stR(P('string', s)), v = M.H_ST / (M.ST.m * r); return [['T', `${g(M.ST.m * v * v / r, 2)} N`]]; } },
  tRocket: { text: `一枚火箭，其排氣相對於火箭以 ${M.RK.u} m/s 離開。起始質量的四分之三是燃料。`, facts: s => [["剩餘質量", `${g(M.rkM(M.rkF(P('rocket', s))) * 100, 0)}%`]] },
  tThrust: { text: "推力：排氣離開的速率乘以其相對速率。", facts: () => [['u', `${M.RK.u} m/s`]] },
  tCurve: { text: "速率對已燃燒燃料：v = u ln(m₀/m)。火箭越輕，上升得越快。", facts: s => [['v', `${g(M.rkV(M.rkF(P('rocket', s))), 0)} m/s`], ["燃燒結束時", `${g(M.DV_RK, 0)} m/s`]] },
};
export const PRACTICE = {};   // the paid questions are in problems/impulse.mjs
