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
    kicker: "第6章", title: "剛体の平面運動力学", sub: "力、モーメント、それが引き起こす運動",
    body: `
      <p class="lede">中実球、中実円板、フープを、斜面の頂上から同時に転がす。質量や大きさにかかわらず、いつも同じ順で底に着く。球、円板、フープの順である。</p>
      <p>2 章なら、三つとも <i>g</i> sin θ で加速すると言うだろう。それは摩擦なしで滑るブロックには正しいが、転がる物体は回転もさせなければならず、その難しさは質量の位置で決まる。<b>質量慣性モーメント</b> <i>I</i> がそれを測る。フープは質量がすべてリムにあるので、同じ質量と半径なら、最も回転させにくい。</p>
      <p>この章では、ΣF = <i>ma</i> にモーメントの式を加える。${M.RACE.deg}° で ${M.RACE.L} m の斜面を、${tex.inline(String.raw`I = k\,mr^2`)} の物体が ${tex.inline(String.raw`a = \dfrac{g\sin\theta}{1 + k}`)} で転がり降りる (その理由は 6.4 ページで示す)。加速度と底に着くまでの時間は次のとおり。</p>
      <div class="eq">${tex(String.raw`\begin{aligned} \text{sphere, } k = \tfrac25&: \ ${n(SP.a, 2)}\text{ m/s}^2,\ ${n(SP.t, 2)}\text{ s} \\ \text{disk, } k = \tfrac12&: \ ${n(DI.a, 2)}\text{ m/s}^2,\ ${n(DI.t, 2)}\text{ s} \\ \text{hoop, } k = 1&: \ ${n(HO.a, 2)}\text{ m/s}^2,\ ${n(HO.t, 2)}\text{ s} \end{aligned}`)}</div>
      <p>質量と半径は打ち消され、形だけが効く。摩擦なしで滑るブロックは三つのどれよりも速く、${n(M.T_SLIDE, 2)} s で着く。</p>`,
    cam: cam('open', 21, { az: -3, el: 4 }), lit: 'oHoop', look: {}, scene: 'open',
    fig: "フープは必ず負ける",
  },
  {
    kicker: '6.1', title: "質量慣性モーメント", sub: "質量の回転しにくさ",
    body: `
      <p class="lede">回転では、慣性モーメントは、直線運動で質量が果たす役割を果たす。質量の各部分は、軸からの距離の 2 乗で効く。</p>
      <div class="eq">${tex(String.raw`I = \int r^2\,dm`)}</div>
      <p>単位は kg·m² である。何度も出てくるものを、それぞれ質量中心 G を通る軸まわりについて挙げる。細い棒は ${tex.inline(String.raw`\tfrac1{12}mL^2`)}、中実円板または円柱は ${tex.inline(String.raw`\tfrac12 mr^2`)}、フープまたは薄いリングは ${tex.inline(String.raw`mr^2`)}、中実球は ${tex.inline(String.raw`\tfrac25 mr^2`)} である。</p>
      <p>G から距離 <i>d</i> だけ離れた任意の平行な軸まわりでは、<b>平行軸の定理</b>から、</p>
      <div class="eq">${tex(String.raw`I = I_G + md^2`)}</div>
      <p>質量 ${M.ROD.m} kg、長さ ${M.ROD.L} m の棒は ${tex.inline(String.raw`I_G = \tfrac1{12}(${M.ROD.m})(${M.ROD.L})^2 = ${n(M.I_G, 2)}\text{ kg}\cdot\text{m}^2`)} である。端まわりでは ${tex.inline(String.raw`I_O = ${n(M.I_G, 2)} + ${M.ROD.m}(${M.ROD.L / 2})^2 = ${n(M.I_END, 2)}\text{ kg}\cdot\text{m}^2`)} で、4 倍になる。同じ ${M.TORQUE} N·m のモーメントは、前者を ${g(M.AL_G)} rad/s² で、後者を ${g(M.AL_END)} rad/s² でしか回転させない。図では、中央まわりの棒が 4 回転する間に、もう一方は 1 回転する。</p>`,
    cam: cam('inertia', 20, { el: 4 }), lit: 'iMoment', look: {}, scene: 'inertia',
    fig: "同じモーメントで、回転は 4 分の 1",
  },
  {
    kicker: '6.2', title: "並進", sub: "回らずに動く",
    body: `
      <p class="lede">平面運動をする剛体は三つの式に従う。質量中心について二つ、回転について一つである。</p>
      <div class="eq">${tex(String.raw`\begin{gathered} \sum F_x = m(a_G)_x \\ \sum F_y = m(a_G)_y \\ \sum M_G = I_G\,\alpha \end{gathered}`)}</div>
      <p>並進だけのときは α = 0 なので、G まわりのモーメントが釣り合わなければならない。この条件一つで、荷重が支えの間でどう分けられるかが決まる。</p>
      <p>質量 ${M.CAB.m} kg、幅 ${M.CAB.w} m、高さ ${M.CAB.h} m で、G が中央にあるキャビネットが、${M.CAB.a} m/s² で加速するトラックに載っている。脚の摩擦力は、床の高さで、G の ${M.CAB.h / 2} m 下で、前向きに ${tex.inline(String.raw`ma = ${M.F_CAB}\text{ N}`)} を与えなければならない。${tex.inline(String.raw`N_r + N_f = mg`)} と G まわりのモーメントから、</p>
      <div class="eq">${tex(String.raw`\begin{gathered} (N_r - N_f)\,\tfrac{${M.CAB.w}}{2} = ${M.F_CAB}\,(${M.CAB.h / 2}) \\ N_r = ${n(M.N_REAR, 2)}\text{ N}, \quad N_f = ${n(M.N_FRONT, 2)}\text{ N} \end{gathered}`)}</div>
      <p>後ろの脚は前の脚の約 4 倍を受け持つ。${tex.inline(String.raw`a = g\,w/h = ${n(M.A_TIP, 2)}\text{ m/s}^2`)} で前の脚の押す力がゼロになり、キャビネットは後ろ向きに倒れる。ただし、その前に摩擦力 (2 m/s² では μ が ${n(M.MU_MIN, 3)} より大きい場合) が滑りを防いでいればの話である。</p>`,
    cam: cam('tip', 20, { az: 2, el: 4 }), lit: 'tFeet', look: {}, scene: 'tip',
    fig: "後ろの脚が荷重を受ける",
  },
  {
    kicker: '6.3', title: "固定軸まわりの回転", sub: "ピンまわりの回転",
    body: `
      <p class="lede">固定されたピン O まわりに回る物体は、質量中心が円周上にあるので、${tex.inline(String.raw`(a_G)_t = \alpha r_G`)} と ${tex.inline(String.raw`(a_G)_n = \omega^2 r_G`)} になる。ピンまわりのモーメントをとると、未知のピンの押す力が式から除かれる。</p>
      <div class="eq">${tex(String.raw`\sum M_O = I_O\,\alpha`)}</div>
      <p>6.1 ページの棒を、一端でピン止めして、水平から放す。放した瞬間は ω = 0 で、重力はピンから ${M.ROD.L / 2} m の位置にはたらく。</p>
      <div class="eq">${tex(String.raw`\begin{gathered} mg\,\tfrac{L}{2} = \tfrac13 mL^2\,\alpha \\ \alpha = \frac{3g}{2L} = ${n(M.AL0, 2)}\text{ rad/s}^2 \end{gathered}`)}</div>
      <p>したがって G は ${tex.inline(String.raw`\alpha L/2 = ${n(M.AG0, 2)}\text{ m/s}^2`)} で下向きに動きだす。これは <i>g</i> より小さい。ピンがまだ棒を支えており、その力は ${tex.inline(String.raw`mg - ma_G = ${n(M.A_T0, 2)}\text{ N}`)} で、重力の 4 分の 1 である。(自由端は 1.5<i>g</i> で下向きに動きだし、落とされたボールより速い。)</p>
      <p>振れている間は、同じ二つの式から、水平より下の各角 θ でのピンの押す力が得られる。棒に直交する方向に ${tex.inline(String.raw`\tfrac14 mg\cos\theta`)}、棒に沿ってピンに向かう方向に ${tex.inline(String.raw`\tfrac52 mg\sin\theta`)} である。</p>`,
    cam: cam('pinned', 17, { dx: -1.4, el: 4 }), lit: 'pPin', look: {}, scene: 'pinned',
    fig: "ピンが 4 分の 1 を支える",
  },
  {
    kicker: '6.4', title: "一般平面運動", sub: "転がり、そして滑るとき",
    body: `
      <p class="lede">移動しながら同時に回転する物体には三つの式がすべて必要で、さらに a<sub>G</sub> と α を結ぶ運動学的な関係が要る。滑らない転がりでは、その関係は ${tex.inline(String.raw`a_G = \alpha r`)} である。</p>
      <p>質量 ${M.DK.m} kg、半径 ${M.DK.r} m の円板が、${M.DK.deg}° の斜面を静止状態から転がり降りる。斜面に沿う方向と、G まわりのモーメント (摩擦力 <i>F</i> だけがモーメントをもつ) から、</p>
      <div class="eq">${tex(String.raw`\begin{gathered} mg\sin\theta - F = m a_G \\ F r = \tfrac12 m r^2\,\alpha \\ a_G = \tfrac23 g\sin\theta = ${n(M.A_DK, 2)}\text{ m/s}^2 \end{gathered}`)}</div>
      <p>α = ${n(M.AL_DK, 1)} rad/s²、摩擦力は斜面の上向きに ${tex.inline(String.raw`F = \tfrac13 mg\sin\theta = ${n(M.F_DK, 2)}\text{ N}`)}、そして ${tex.inline(String.raw`N = mg\cos\theta = ${n(M.N_DK, 2)}\text{ N}`)} となる。ここで摩擦力は仕事をしない (接触点は滑らない) が、それがなければ円板はまったく回れない。</p>
      <p>この答えは、床がその摩擦力を供給できるときにだけ成り立つ。${tex.inline(String.raw`F \le \mu_s N`)} なので、μ<sub>s</sub> は少なくとも ${tex.inline(String.raw`\tfrac13\tan\theta = ${n(M.MU_DK, 3)}`)} が必要である。もっと滑りやすい斜面では、回りながら滑る。そのとき <i>F</i> = μ<sub>k</sub><i>N</i> で、転がりの関係はもう成り立たない。μ<sub>k</sub> = ${M.MU_SL} のとき、${tex.inline(String.raw`a_G = ${n(M.A_SL, 2)}\text{ m/s}^2`)} だが α は ${n(M.AL_SL, 2)} rad/s² にすぎない。</p>`,
    cam: cam('incline', 19, { az: -2, el: 4 }), lit: 'dFric', look: {}, scene: 'incline',
    fig: "摩擦が回転を生む",
  },
  {
    kicker: '6.5', title: "仕事とエネルギー", sub: "移動と回転のエネルギー",
    body: `
      <p class="lede">剛体の運動エネルギーには、中心の運動による部分と、回転による部分がある。</p>
      <div class="eq">${tex(String.raw`T = \tfrac12 m v_G^2 + \tfrac12 I_G\,\omega^2`)}</div>
      <p>固定されたピン O まわりの回転では、二つは ${tex.inline(String.raw`T = \tfrac12 I_O\,\omega^2`)} にまとめられる。これにより、3 章の ${tex.inline(String.raw`T_1 + V_1 = T_2 + V_2`)} が、質点のときと同じように物体にも使え、速さを求める最も速い方法になることが多い。</p>
      <p>再びピン止めされた棒が、水平から鉛直まで振れ下がる。G は ${M.ROD.L / 2} m 下がる。</p>
      <div class="eq">${tex(String.raw`\begin{gathered} mg\,\tfrac{L}{2} = \tfrac12\left(\tfrac13 mL^2\right)\omega^2 \\ \omega = \sqrt{\frac{3g}{L}} = ${n(M.W_BOT, 2)}\text{ rad/s} \end{gathered}`)}</div>
      <p>最下点での ${n(M.T_BOT, 2)} J の運動エネルギーは、手放した位置エネルギーのすべてである。ここで、ピンの押す力は ΣF = <i>ma</i><sub>G</sub> から求められる。G はピンに向かう ${tex.inline(String.raw`\omega^2 L/2`)} で円運動をするので、ピンは ${tex.inline(String.raw`mg + m\omega^2 L/2 = ${n(M.A_BOT, 2)}\text{ N}`)} で上向きに引き、これは重力の 2 倍半である。ピンに摩擦がなければ、棒はもう一方の水平位置まで振れ、永遠に往復する。</p>`,
    cam: cam('pinned', 21, { dx: 0.6, el: 4 }), lit: 'pBars', look: {}, scene: 'pinned',
    fig: "T と V が入れ替わり、総量は保たれる",
  },
  {
    kicker: '6.6', title: "力積と運動量", sub: "ピンまわりの角運動量",
    body: `
      <p class="lede">剛体の線運動量は ${tex.inline(String.raw`m\mathbf v_G`)}、G まわりの角運動量は ${tex.inline(String.raw`I_G\,\omega`)} である。固定されたピン O まわりでは ${tex.inline(String.raw`I_O\,\omega`)} である。力積は、4 章と同じようにそれらを変える。</p>
      <div class="eq">${tex(String.raw`I_O\,\omega_1 + \sum\int M_O\,dt = I_O\,\omega_2`)}</div>
      <p>突然の打撃では、ピンの力積は未知だが、ピンまわりにはモーメントをもたない。したがって、線運動量は保存されなくても、ピンまわりの角運動量は衝突を通して保存される。</p>
      <p>質量 ${M.HIT.m} kg のボールが ${M.HIT.v} m/s で、吊られた棒の端に当たって付着する。ピンまわりでは、</p>
      <div class="eq">${tex(String.raw`\begin{gathered} ${M.HIT.m}(${M.HIT.v})(${M.ROD.L}) = \left(${n(M.I_END, 2)} + ${M.HIT.m}(${M.ROD.L})^2\right)\omega \\ \omega = \frac{${n(M.H_HIT, 2)}}{${n(M.I_HIT, 3)}} = ${n(M.W_HIT, 3)}\text{ rad/s} \end{gathered}`)}</div>
      <p>その後のエネルギーにより、棒は ${n(M.PHI_HIT * 180 / Math.PI, 1)}° まで上がる。打撃の間、ピンは打撃の方向に ${n(M.J_PIN, 2)} N·s の力積を与えた。かわりに、ピンから ${tex.inline(String.raw`\tfrac23 L = ${M.X_PERC}\text{ m}`)} 下の<b>打撃の中心</b>を打てば、ピンには何も感じられない。バットやハンマーの柄の、最も打ちやすい点である。</p>`,
    cam: cam('strike', 19, { el: 4 }), lit: 'sSwing', look: {}, scene: 'strike',
    fig: "ピンまわりで保存される",
  },
];

const P = (scene, s) => M.phase(scene, s);
const pin = s => M.pinTh(P('pinned', s));

export const PLATES = {
  oSphere: { text: "中実球: 質量が中心から遠い部分が最も少ない。", facts: () => [['a', `${g(SP.a, 3)} m/s²`], ['time', `${g(SP.t, 2)} s`]] },
  oDisk: { text: "中実円板。", facts: () => [['a', `${g(DI.a, 3)} m/s²`], ['time', `${g(DI.t, 2)} s`]] },
  oHoop: { text: "フープ: 質量がすべてリムにあるので、エネルギーの最も多くが回転に使われる。", facts: () => [['a', `${g(HO.a, 3)} m/s²`], ['time', `${g(HO.t, 2)} s`]] },
  oFinish: { text: `${M.RACE.deg}° の斜面を ${M.RACE.L} m 下る。`, facts: s => [['t', `${g(M.raceT(P('open', s)), 2)} s`]] },
  iMid: { text: "中央まわりに回転する棒。", facts: s => [['α', `${g(M.AL_G)} rad/s²`], ['ω', `${g(M.inW(M.AL_G, P('inertia', s)), 2)} rad/s`]] },
  iEnd: { text: "同じ棒を端まわりに回す: I = I_G + m(L/2)²。", facts: s => [['α', `${g(M.AL_END)} rad/s²`], ['ω', `${g(M.inW(M.AL_END, P('inertia', s)), 2)} rad/s`]] },
  iMoment: { text: "それぞれの棒に同じモーメントを加え、その後は逆向きにして両方を静止に戻す。", facts: () => [['M', `${M.TORQUE} N·m`]] },
  tTruck: { text: "加速するトラックの荷台。道路は次第に速く後ろへ流れていく。", facts: s => [['a', `${M.tipOn(P('tip', s)) ? M.CAB.a : 0} m/s²`]] },
  tCab: { text: "キャビネットは、滑らず倒れずに運ばれる。", facts: () => [["転倒角", `${g(M.A_TIP, 2)} m/s²`]] },
  tFeet: { text: "各脚での床の押す力と摩擦力。固定されているのは摩擦力の合計 (ma) だけで、その配分ではない。", facts: s => { const a = M.tipOn(P('tip', s)) ? M.CAB.a : 0, nr = M.CAB.m * M.G / 2 + M.CAB.m * a * M.CAB.h / (2 * M.CAB.w); return [["後ろの N", `${g(nr, 1)} N`], ["前の N", `${g(M.CAB.m * M.G - nr, 1)} N`]]; } },
  tKin: { text: "G にはたらく重力と ma: 力の合計が表すもの。", facts: () => [['W', `${g(M.CAB.m * M.G, 1)} N`], ['ma', `${M.F_CAB} N`]] },
  pRod: { text: `摩擦のないピンで揺れる質量 ${M.ROD.m} kg、長さ ${M.ROD.L} m の棒。`, facts: s => { const th = pin(s); return [["水平から下向きに θ", `${g(th * 180 / Math.PI, 1)}°`], ['ω', `${g(M.pinW(th), 2)} rad/s`], ['α', `${g(M.pinAl(th), 2)} rad/s²`]]; } },
  pPin: { text: "ピンが棒を押す力: 棒に直交して ¼mg cos θ、棒に沿って 2.5mg sin θ。", facts: s => { const th = pin(s); return [['across', `${g(M.pinAt(th), 2)} N`], ['along', `${g(M.pinAn(th), 2)} N`]]; } },
  pBars: { text: "運動エネルギー ½I_Oω²、G の最下点を基準にした位置エネルギー、およびその和。", facts: s => { const T = 0.5 * M.I_END * M.pinW(pin(s)) ** 2; return [['T', `${g(T, 2)} J`], ['V', `${g(M.T_BOT - T, 2)} J`]]; } },
  dDisk: { text: `滑らずに転がる質量 ${M.DK.m} kg、半径 ${M.DK.r} m の円板。`, facts: s => { const t = M.dkT(P('incline', s)); return [['v_G', `${g(M.A_DK * t, 2)} m/s`], ['ω', `${g(M.A_DK * t / M.DK.r, 2)} rad/s`]]; } },
  dForces: { text: "G にはたらく重力と、G を通って斜面に垂直な垂直抗力。", facts: () => [['W', `${g(M.DK.m * M.G, 1)} N`], ['N', `${g(M.N_DK, 2)} N`]] },
  dFric: { text: "接触点での摩擦力、斜面の上向き (3 倍の長さで描画)。これだけが円板を回す。", facts: () => [['F', `${g(M.F_DK, 2)} N`], ["必要な μ ≥", `${g(M.MU_DK, 3)}`]] },
  dAcc: { text: "中心の加速度、斜面に沿って下向き。", facts: () => [['a_G', `${g(M.A_DK, 2)} m/s²`], ['α', `${g(M.AL_DK, 1)} rad/s²`]] },
  sRod: { text: `ピンから吊られた質量 ${M.ROD.m} kg の棒。`, facts: () => [['I_O', `${g(M.I_END, 2)} kg·m²`]] },
  sBall: { text: `${M.HIT.v} m/s の質量 ${M.HIT.m} kg のボール。ピンまわりの角運動量は mvd である。`, facts: () => [['H_O', `${g(M.H_HIT, 2)} kg·m²/s`]] },
  sSwing: { text: "衝突後の棒とボール、そしてどこまで振れ上がるか。", facts: () => [["直後の ω", `${g(M.W_HIT, 3)} rad/s`], ["振れ上がる角度", `${g(M.PHI_HIT * 180 / Math.PI, 1)}°`]] },
  sPerc: { text: "打撃の中心、上端から 3 分の 2 の位置。ここを打つとピンに力がかからない。", facts: () => [["ピンの下方", `${M.X_PERC} m`]] },
};
export const PRACTICE = {};   // the paid questions are in problems/rigidforces.mjs
