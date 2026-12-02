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
    kicker: "6단원", title: "강체의 평면 운동역학", sub: "힘, 모멘트, 그리고 그것이 일으키는 운동",
    body: `
      <p class="lede">속이 찬 구, 속이 찬 원판, 테를 경사면 꼭대기에서 함께 놓아 봅시다. 질량과 크기가 어떻든 이들은 언제나 같은 순서로 바닥에 닿습니다. 구, 그다음 원판, 그다음 테입니다.</p>
      <p>2장에 따르면 셋 모두 <i>g</i> sin θ로 가속할 것입니다. 마찰 없이 미끄러지는 블록에는 맞지만, 구르는 물체는 회전도 시켜야 하고 그것이 얼마나 어려운지는 질량이 어디에 있는지에 달려 있습니다. <b>질량 관성모멘트</b> <i>I</i>가 그것을 재는 양입니다. 테는 질량이 모두 테두리에 있으므로, 같은 질량과 반지름에서 회전시키기 가장 어렵습니다.</p>
      <p>이 챕터는 ΣF = <i>ma</i>에 모멘트 방정식을 더합니다. 경사 ${M.RACE.deg}°, 길이 ${M.RACE.L} m의 경사면에서 ${tex.inline(String.raw`I = k\,mr^2`)}는 ${tex.inline(String.raw`a = \dfrac{g\sin\theta}{1 + k}`)}으로 굴러 내려갑니다 (이유는 6.4쪽에서 보입니다). 가속도와 바닥까지 걸리는 시간은 다음과 같습니다.</p>
      <div class="eq">${tex(String.raw`\begin{aligned} \text{sphere, } k = \tfrac25&: \ ${n(SP.a, 2)}\text{ m/s}^2,\ ${n(SP.t, 2)}\text{ s} \\ \text{disk, } k = \tfrac12&: \ ${n(DI.a, 2)}\text{ m/s}^2,\ ${n(DI.t, 2)}\text{ s} \\ \text{hoop, } k = 1&: \ ${n(HO.a, 2)}\text{ m/s}^2,\ ${n(HO.t, 2)}\text{ s} \end{aligned}`)}</div>
      <p>질량과 반지름은 약분되고 형상만 중요합니다. 마찰 없이 미끄러지는 블록은 셋 모두를 이기며 ${n(M.T_SLIDE, 2)} s에 도착합니다.</p>
    `,
    cam: cam('open', 21, { az: -3, el: 4 }), lit: 'oHoop', look: {}, scene: 'open',
    fig: "테는 항상 진다",
  },
  {
    kicker: '6.1', title: "질량 관성모멘트", sub: "질량이 회전에 저항하는 정도",
    body: `
      <p class="lede">회전에서 관성모멘트는 직선운동에서 질량이 하는 역할을 합니다. 질량의 각 조각은 축으로부터 거리의 제곱으로 기여합니다.</p>
      <div class="eq">${tex(String.raw`I = \int r^2\,dm`)}</div>
      <p>단위는 kg·m²입니다. 자주 나오는 몇 가지를 질량 중심 G를 지나는 축에 대해 적으면 다음과 같습니다. 가는 막대 ${tex.inline(String.raw`\tfrac1{12}mL^2`)}, 속이 찬 원판 또는 원기둥 ${tex.inline(String.raw`\tfrac12 mr^2`)}, 테 또는 가는 고리 ${tex.inline(String.raw`mr^2`)}, 속이 찬 구 ${tex.inline(String.raw`\tfrac25 mr^2`)}.</p>
      <p>G로부터 거리 <i>d</i>만큼 떨어진 임의의 평행한 축에 대해서는 <b>평행축 정리</b>가 다음을 줍니다.</p>
      <div class="eq">${tex(String.raw`I = I_G + md^2`)}</div>
      <p>${M.ROD.m} kg, 길이 ${M.ROD.L} m의 막대는 ${tex.inline(String.raw`I_G = \tfrac1{12}(${M.ROD.m})(${M.ROD.L})^2 = ${n(M.I_G, 2)}\text{ kg}\cdot\text{m}^2`)}입니다. 끝에 대해서는 ${tex.inline(String.raw`I_O = ${n(M.I_G, 2)} + ${M.ROD.m}(${M.ROD.L / 2})^2 = ${n(M.I_END, 2)}\text{ kg}\cdot\text{m}^2`)}로 네 배입니다. 같은 ${M.TORQUE} N·m의 모멘트가 첫 번째는 ${g(M.AL_G)} rad/s²로, 두 번째는 겨우 ${g(M.AL_END)} rad/s²로 회전시킵니다. 그림에서 중간을 축으로 한 막대가 네 바퀴 도는 동안 다른 막대는 한 바퀴 돕니다.</p>
    `,
    cam: cam('inertia', 20, { el: 4 }), lit: 'iMoment', look: {}, scene: 'inertia',
    fig: "같은 모멘트, 4분의 1의 회전",
  },
  {
    kicker: '6.2', title: "병진", sub: "회전 없이 움직임",
    body: `
      <p class="lede">평면 운동을 하는 강체는 세 개의 방정식을 따릅니다. 질량 중심에 대해 둘, 회전에 대해 하나입니다.</p>
      <div class="eq">${tex(String.raw`\begin{gathered} \sum F_x = m(a_G)_x \\ \sum F_y = m(a_G)_y \\ \sum M_G = I_G\,\alpha \end{gathered}`)}</div>
      <p>병진만 할 때는 α = 0이므로 G에 대한 모멘트가 균형을 이루어야 합니다. 이 조건 하나가 하중이 지지점들 사이에 어떻게 나뉘는지를 정합니다.</p>
      <p>폭 ${M.CAB.w} m, 높이 ${M.CAB.h} m이며 G가 중앙에 있는 ${M.CAB.m} kg의 캐비닛이 ${M.CAB.a} m/s²로 가속하는 트럭에 실려 있습니다. 발의 마찰력이 바닥 높이에서 앞쪽으로 ${tex.inline(String.raw`ma = ${M.F_CAB}\text{ N}`)}를 내야 하고, 그 위치는 G보다 ${M.CAB.h / 2} m 아래입니다. ${tex.inline(String.raw`N_r + N_f = mg`)}와 G에 대한 모멘트로 쓰면</p>
      <div class="eq">${tex(String.raw`\begin{gathered} (N_r - N_f)\,\tfrac{${M.CAB.w}}{2} = ${M.F_CAB}\,(${M.CAB.h / 2}) \\ N_r = ${n(M.N_REAR, 2)}\text{ N}, \quad N_f = ${n(M.N_FRONT, 2)}\text{ N} \end{gathered}`)}</div>
      <p>뒷발은 앞발의 약 네 배를 떠받칩니다. ${tex.inline(String.raw`a = g\,w/h = ${n(M.A_TIP, 2)}\text{ m/s}^2`)}에서 앞발의 힘이 0에 이르러 캐비닛이 뒤로 넘어집니다. 그 전에 마찰력이 미끄러짐을 막아 준다면 (2 m/s²에서 μ가 ${n(M.MU_MIN, 3)} 이상) 그렇습니다.</p>
    `,
    cam: cam('tip', 20, { az: 2, el: 4 }), lit: 'tFeet', look: {}, scene: 'tip',
    fig: "뒷발이 하중을 받는다",
  },
  {
    kicker: '6.3', title: "고정축에 대한 회전", sub: "핀을 중심으로 회전",
    body: `
      <p class="lede">고정 핀 O를 중심으로 회전하는 물체는 질량 중심이 원 위에 있으므로 ${tex.inline(String.raw`(a_G)_t = \alpha r_G`)}이고 ${tex.inline(String.raw`(a_G)_n = \omega^2 r_G`)}입니다. 핀에 대해 모멘트를 취하면 미지의 핀 반력이 식에서 빠집니다.</p>
      <div class="eq">${tex(String.raw`\sum M_O = I_O\,\alpha`)}</div>
      <p>6.1쪽의 막대를 한쪽 끝에서 핀으로 고정하고 수평에서 놓습니다. 놓는 순간 ω = 0이고, 무게는 핀에서 ${M.ROD.L / 2} m 지점에 작용합니다.</p>
      <div class="eq">${tex(String.raw`\begin{gathered} mg\,\tfrac{L}{2} = \tfrac13 mL^2\,\alpha \\ \alpha = \frac{3g}{2L} = ${n(M.AL0, 2)}\text{ rad/s}^2 \end{gathered}`)}</div>
      <p>따라서 G는 ${tex.inline(String.raw`\alpha L/2 = ${n(M.AG0, 2)}\text{ m/s}^2`)}로 내려가기 시작하며 이는 <i>g</i>보다 작습니다. 핀이 아직 막대를 떠받치고 있어서이며, ${tex.inline(String.raw`mg - ma_G = ${n(M.A_T0, 2)}\text{ N}`)}로 무게의 4분의 1입니다. (자유단은 1.5<i>g</i>로 내려가기 시작하여 떨어뜨린 공보다 빠릅니다.)</p>
      <p>막대가 흔들리는 동안 같은 두 식이 수평 아래 각도 θ마다 핀의 반력을 줍니다. 막대에 수직으로 ${tex.inline(String.raw`\tfrac14 mg\cos\theta`)}, 막대 방향으로 핀 쪽을 향해 ${tex.inline(String.raw`\tfrac52 mg\sin\theta`)}입니다.</p>
    `,
    cam: cam('pinned', 17, { dx: -1.4, el: 4 }), lit: 'pPin', look: {}, scene: 'pinned',
    fig: "핀이 4분의 1을 떠받친다",
  },
  {
    kicker: '6.4', title: "일반 평면 운동", sub: "구름과 미끄러짐이 생길 때",
    body: `
      <p class="lede">이동하면서 동시에 회전하는 물체는 세 방정식이 모두 필요하며, a<sub>G</sub>와 α 사이의 운동학적 관계도 필요합니다. 미끄러짐 없이 구를 때 그 관계는 ${tex.inline(String.raw`a_G = \alpha r`)}입니다.</p>
      <p>반지름 ${M.DK.r} m, ${M.DK.m} kg의 원판이 ${M.DK.deg}° 경사면을 정지 상태에서 굴러 내려갑니다. 경사면 방향 식과 G에 대한 모멘트 식(모멘트를 갖는 것은 마찰력 <i>F</i>뿐)은 다음과 같습니다.</p>
      <div class="eq">${tex(String.raw`\begin{gathered} mg\sin\theta - F = m a_G \\ F r = \tfrac12 m r^2\,\alpha \\ a_G = \tfrac23 g\sin\theta = ${n(M.A_DK, 2)}\text{ m/s}^2 \end{gathered}`)}</div>
      <p>α = ${n(M.AL_DK, 1)} rad/s²이고, 마찰력은 경사면 위쪽으로 ${tex.inline(String.raw`F = \tfrac13 mg\sin\theta = ${n(M.F_DK, 2)}\text{ N}`)}, 그리고 ${tex.inline(String.raw`N = mg\cos\theta = ${n(M.N_DK, 2)}\text{ N}`)}입니다. 마찰력은 여기서 일을 하지 않지만(접촉점이 미끄러지지 않으므로) 그것이 없으면 원판은 전혀 회전할 수 없습니다.</p>
      <p>이 답은 바닥이 그만한 마찰력을 공급할 수 있을 때만 성립합니다. ${tex.inline(String.raw`F \le \mu_s N`)}이므로 μ<sub>s</sub>는 적어도 ${tex.inline(String.raw`\tfrac13\tan\theta = ${n(M.MU_DK, 3)}`)}이어야 합니다. 더 미끄러운 경사면에서는 회전하면서 미끄러집니다. 그러면 <i>F</i> = μ<sub>k</sub><i>N</i>이고 구름 관계는 더 이상 성립하지 않습니다. μ<sub>k</sub> = ${M.MU_SL}일 때 ${tex.inline(String.raw`a_G = ${n(M.A_SL, 2)}\text{ m/s}^2`)}이지만 α는 ${n(M.AL_SL, 2)} rad/s²에 그칩니다.</p>
    `,
    cam: cam('incline', 19, { az: -2, el: 4 }), lit: 'dFric', look: {}, scene: 'incline',
    fig: "마찰이 회전시킨다",
  },
  {
    kicker: '6.5', title: "일과 에너지", sub: "이동과 회전에 든 에너지",
    body: `
      <p class="lede">강체의 운동 에너지는 중심의 운동에 대한 부분과 회전에 대한 부분으로 이루어집니다.</p>
      <div class="eq">${tex(String.raw`T = \tfrac12 m v_G^2 + \tfrac12 I_G\,\omega^2`)}</div>
      <p>고정 핀 O에 대한 회전에서는 두 부분이 합쳐져 ${tex.inline(String.raw`T = \tfrac12 I_O\,\omega^2`)}이 됩니다. 이를 쓰면 3장의 ${tex.inline(String.raw`T_1 + V_1 = T_2 + V_2`)}가 질점에서처럼 물체에도 통하며, 속력을 구하는 가장 빠른 길인 경우가 많습니다.</p>
      <p>핀으로 고정된 막대가 다시 수평에서 연직까지 내려옵니다. G는 ${M.ROD.L / 2} m 내려갑니다.</p>
      <div class="eq">${tex(String.raw`\begin{gathered} mg\,\tfrac{L}{2} = \tfrac12\left(\tfrac13 mL^2\right)\omega^2 \\ \omega = \sqrt{\frac{3g}{L}} = ${n(M.W_BOT, 2)}\text{ rad/s} \end{gathered}`)}</div>
      <p>바닥에서의 ${n(M.T_BOT, 2)} J의 운동 에너지는 내어준 퍼텐셜 에너지 전부입니다. 이제 핀의 반력은 ΣF = <i>ma</i><sub>G</sub>에서 나옵니다. G는 ${tex.inline(String.raw`\omega^2 L/2`)}로 핀 쪽을 향해 원운동을 하므로 핀은 ${tex.inline(String.raw`mg + m\omega^2 L/2 = ${n(M.A_BOT, 2)}\text{ N}`)}로 위로 당기며, 무게의 두 배 반입니다. 핀에 마찰이 없으면 막대는 반대쪽 수평까지 끝까지 흔들렸다가 되돌아오기를 영원히 반복합니다.</p>
    `,
    cam: cam('pinned', 21, { dx: 0.6, el: 4 }), lit: 'pBars', look: {}, scene: 'pinned',
    fig: "T와 V가 서로 바뀌고 총량은 유지된다",
  },
  {
    kicker: '6.6', title: "충격량과 운동량", sub: "핀에 대한 각운동량",
    body: `
      <p class="lede">강체의 선운동량은 ${tex.inline(String.raw`m\mathbf v_G`)}이고 G에 대한 각운동량은 ${tex.inline(String.raw`I_G\,\omega`)}입니다. 고정 핀 O에 대해서는 ${tex.inline(String.raw`I_O\,\omega`)}입니다. 충격량은 4장에서처럼 이를 바꿉니다.</p>
      <div class="eq">${tex(String.raw`I_O\,\omega_1 + \sum\int M_O\,dt = I_O\,\omega_2`)}</div>
      <p>갑작스러운 타격에서 핀의 충격량은 알 수 없지만 핀에 대한 모멘트는 없습니다. 따라서 핀에 대한 각운동량은 충돌 동안 보존되며, 선운동량은 그렇지 않습니다.</p>
      <p>${M.HIT.m} kg의 공이 ${M.HIT.v} m/s로 매달린 막대의 끝을 쳐서 붙습니다. 핀에 대해 쓰면</p>
      <div class="eq">${tex(String.raw`\begin{gathered} ${M.HIT.m}(${M.HIT.v})(${M.ROD.L}) = \left(${n(M.I_END, 2)} + ${M.HIT.m}(${M.ROD.L})^2\right)\omega \\ \omega = \frac{${n(M.H_HIT, 2)}}{${n(M.I_HIT, 3)}} = ${n(M.W_HIT, 3)}\text{ rad/s} \end{gathered}`)}</div>
      <p>이후 에너지 관계로 ${n(M.PHI_HIT * 180 / Math.PI, 1)}°까지 올라갑니다. 타격하는 동안 핀은 타격 방향으로 ${n(M.J_PIN, 2)} N·s의 충격량을 주었습니다. 대신 핀 아래 ${tex.inline(String.raw`\tfrac23 L = ${M.X_PERC}\text{ m}`)} 지점, 곧 <b>타격 중심</b>을 치면 핀은 아무것도 느끼지 않습니다. 배트나 망치 자루의 스위트 스폿이 바로 이것입니다.</p>
    `,
    cam: cam('strike', 19, { el: 4 }), lit: 'sSwing', look: {}, scene: 'strike',
    fig: "핀에 대해 보존된다",
  },
];

const P = (scene, s) => M.phase(scene, s);
const pin = s => M.pinTh(P('pinned', s));

export const PLATES = {
  oSphere: { text: "속이 찬 구: 질량이 중심에서 멀리 있는 부분이 가장 적다.", facts: () => [['a', `${g(SP.a, 3)} m/s²`], ['time', `${g(SP.t, 2)} s`]] },
  oDisk: { text: "속이 찬 원판.", facts: () => [['a', `${g(DI.a, 3)} m/s²`], ['time', `${g(DI.t, 2)} s`]] },
  oHoop: { text: "테: 질량이 모두 테두리에 있어서 에너지의 가장 많은 부분이 회전으로 간다.", facts: () => [['a', `${g(HO.a, 3)} m/s²`], ['time', `${g(HO.t, 2)} s`]] },
  oFinish: { text: `${M.RACE.deg}° 경사면을 ${M.RACE.L} m 내려감.`, facts: s => [['t', `${g(M.raceT(P('open', s)), 2)} s`]] },
  iMid: { text: "중심을 축으로 도는 막대.", facts: s => [['α', `${g(M.AL_G)} rad/s²`], ['ω', `${g(M.inW(M.AL_G, P('inertia', s)), 2)} rad/s`]] },
  iEnd: { text: "끝을 축으로 회전하는 같은 막대: I = I_G + m(L/2)².", facts: s => [['α', `${g(M.AL_END)} rad/s²`], ['ω', `${g(M.inW(M.AL_END, P('inertia', s)), 2)} rad/s`]] },
  iMoment: { text: "각 막대에 같은 모멘트를 가한 뒤, 반대로 가해 둘 다 정지시킨다.", facts: () => [['M', `${M.TORQUE} N·m`]] },
  tTruck: { text: "가속하는 트럭 적재함. 도로가 점점 더 빠르게 뒤로 스크롤된다.", facts: s => [['a', `${M.tipOn(P('tip', s)) ? M.CAB.a : 0} m/s²`]] },
  tCab: { text: "캐비닛은 미끄러지거나 넘어지지 않고 함께 실려 간다.", facts: () => [["끝단 속력", `${g(M.A_TIP, 2)} m/s²`]] },
  tFeet: { text: "각 발에서 바닥이 미는 힘과 마찰력. 마찰력의 합(ma)만 정해져 있고 어떻게 나뉘는지는 정해져 있지 않다.", facts: s => { const a = M.tipOn(P('tip', s)) ? M.CAB.a : 0, nr = M.CAB.m * M.G / 2 + M.CAB.m * a * M.CAB.h / (2 * M.CAB.w); return [["N 뒤", `${g(nr, 1)} N`], ["N 앞", `${g(M.CAB.m * M.G - nr, 1)} N`]]; } },
  tKin: { text: "G에 작용하는 무게와 ma: 힘들의 합이 만드는 것.", facts: () => [['W', `${g(M.CAB.m * M.G, 1)} N`], ['ma', `${M.F_CAB} N`]] },
  pRod: { text: `마찰 없는 핀에서 흔들리는 ${M.ROD.m} kg, ${M.ROD.L} m의 막대.`, facts: s => { const th = pin(s); return [["수평선 아래 θ", `${g(th * 180 / Math.PI, 1)}°`], ['ω', `${g(M.pinW(th), 2)} rad/s`], ['α', `${g(M.pinAl(th), 2)} rad/s²`]]; } },
  pPin: { text: "핀이 막대에 가하는 힘: 막대에 수직으로 ¼mg cos θ, 막대 방향으로 2.5mg sin θ.", facts: s => { const th = pin(s); return [['across', `${g(M.pinAt(th), 2)} N`], ['along', `${g(M.pinAn(th), 2)} N`]]; } },
  pBars: { text: "운동 에너지 ½I_Oω², G의 최저점에서 잰 퍼텐셜 에너지, 그리고 그 합.", facts: s => { const T = 0.5 * M.I_END * M.pinW(pin(s)) ** 2; return [['T', `${g(T, 2)} J`], ['V', `${g(M.T_BOT - T, 2)} J`]]; } },
  dDisk: { text: `미끄러짐 없이 구르는 ${M.DK.m} kg, 반지름 ${M.DK.r} m의 원판.`, facts: s => { const t = M.dkT(P('incline', s)); return [['v_G', `${g(M.A_DK * t, 2)} m/s`], ['ω', `${g(M.A_DK * t / M.DK.r, 2)} rad/s`]]; } },
  dForces: { text: "G에 작용하는 무게와, G를 지나 경사면에 수직인 수직항력.", facts: () => [['W', `${g(M.DK.m * M.G, 1)} N`], ['N', `${g(M.N_DK, 2)} N`]] },
  dFric: { text: "접촉점에서 경사면 위쪽으로 작용하는 마찰력 (세 배 길게 그림). 원판을 돌리는 것은 이것뿐이다.", facts: () => [['F', `${g(M.F_DK, 2)} N`], ["필요한 μ ≥", `${g(M.MU_DK, 3)}`]] },
  dAcc: { text: "중심의 가속도, 경사면 아래로.", facts: () => [['a_G', `${g(M.A_DK, 2)} m/s²`], ['α', `${g(M.AL_DK, 1)} rad/s²`]] },
  sRod: { text: `핀에 매달린 ${M.ROD.m} kg의 막대.`, facts: () => [['I_O', `${g(M.I_END, 2)} kg·m²`]] },
  sBall: { text: `${M.HIT.v} m/s로 움직이는 ${M.HIT.m} kg의 공. 핀에 대한 각운동량은 mvd이다.`, facts: () => [['H_O', `${g(M.H_HIT, 2)} kg·m²/s`]] },
  sSwing: { text: "충돌 후의 막대와 공, 그리고 얼마나 높이 올라가는지.", facts: () => [["직후의 ω", `${g(M.W_HIT, 3)} rad/s`], ["에 이르기까지 스윙", `${g(M.PHI_HIT * 180 / Math.PI, 1)}°`]] },
  sPerc: { text: "타격 중심은 아래로 3분의 2 지점이다. 여기를 치면 핀에 하중이 걸리지 않는다.", facts: () => [["핀 아래", `${M.X_PERC} m`]] },
};
export const PRACTICE = {};   // the paid questions are in problems/rigidforces.mjs
