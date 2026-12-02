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
    kicker: "4장", title: "충격량과 운동량", sub: "힘이 시간에 걸쳐 하는 일",
    body: `
      <p class="lede">3장에서는 뉴턴의 법칙을 경로를 따라 적분하여 일과 에너지를 얻었습니다. 이것을 시간에 대해 적분하면 역학의 또 하나의 큰 장부 규칙이 나옵니다. 힘의 <b>충격량</b>이 힘을 받는 물체의 <b>운동량</b>을 바꾼다는 것입니다.</p>
      <div class="eq">${tex(String.raw`\int_{t_1}^{t_2}\mathbf F\,dt = m\mathbf v_2 - m\mathbf v_1`)}</div>
      <p>힘이 매우 크고 아주 짧게 작용해서 순간순간의 값을 잴 수 없을 때 쓰기 좋은 도구입니다. 배트가 ${M.BAT.u} m/s로 날아오는 ${M.BAT.m} kg 야구공을 맞혀 ${M.BAT.v} m/s로 되돌려 보냅니다. 바깥 방향을 양(+)으로 잡으면 충격량은 다음과 같습니다.</p>
      <div class="eq">${tex(String.raw`\begin{gathered} J = m(v_2 - v_1) \\ = ${M.BAT.m}\,(${M.BAT.v} - (-${M.BAT.u})) = ${n(M.J_BAT, 2)}\text{ N}\cdot\text{s} \end{gathered}`)}</div>
      <p>약 ${M.BAT.tau * 1000} ms의 접촉 동안 평균 힘은 ${tex.inline(String.raw`J/\Delta t \approx ${n(M.F_AVG / 1000, 1)}\text{ kN}`)}로, 소형차의 무게에 가깝습니다. 실제 힘은 커졌다 작아지는데, 같은 넓이를 갖는 매끄러운 펄스로 그리면 최댓값은 ${n(M.F_PK / 1000, 1)} kN 부근입니다. 공에게는 넓이만 중요합니다.</p>
    `,
    cam: cam('open', 19, { az: -3, el: 4 }), lit: 'bPulse', look: {}, scene: 'open',
    fig: "펄스 아래의 넓이",
  },
  {
    kicker: '4.1', title: "선형 충격량과 운동량", sub: "mv₁ + Σ∫F dt = mv₂",
    body: `
      <p class="lede">질점의 <b>선운동량</b>은 ${tex.inline(String.raw`\mathbf L = m\mathbf v`)}이며, 속도 방향의 벡터로 단위는 kg·m/s (N·s와 같음)입니다. ΣF = <i>m</i> d<b>v</b>/d<i>t</i>를 적분하면 다음과 같습니다.</p>
      <div class="eq">${tex(String.raw`m\mathbf v_1 + \sum\int_{t_1}^{t_2}\mathbf F\,dt = m\mathbf v_2`)}</div>
      <p>이것은 벡터 방정식이므로 각 방향에서 따로 성립합니다. 힘이 위치의 함수로 주어질 때 일과 에너지가 알맞듯이, 힘이 <b>시간</b>의 함수로 주어질 때는 이 식이 알맞은 도구입니다.</p>
      <p>${M.CR.m} kg의 상자가 μ = ${M.CR.mu}인 바닥 위에 놓여 있습니다. ${tex.inline(String.raw`P = ${M.CR.k}t`)} N의 힘이 ${M.CR.T} s 동안 작용합니다. 마찰력은 최대 ${tex.inline(String.raw`\mu mg = ${n(M.F_FR, 2)}\text{ N}`)}까지 버틸 수 있으므로 상자는 ${tex.inline(String.raw`t_0 = ${n(M.F_FR, 2)}/${M.CR.k} = ${n(M.T0, 3)}\text{ s}`)}에서야 미끄러지기 시작합니다. 그 후 수평 방향으로는 다음과 같습니다.</p>
      <div class="eq">${tex(String.raw`\begin{aligned} ${M.CR.m}\,v_2 &= \int_{t_0}^{4} ${M.CR.k}t\,dt - ${n(M.F_FR, 2)}\,(4 - t_0) \\ v_2 &= ${n(M.V_CR, 1)}\text{ m/s} \end{aligned}`)}</div>
      <p>미는 힘만으로는 ${tex.inline(String.raw`\int_0^4 ${M.CR.k}t\,dt = ${M.J_P}\text{ N}\cdot\text{s}`)}가 전달되지만, <i>t</i><sub>0</sub> 이전 부분은 정지 마찰력과 맞서기만 하고, 그 이후에는 마찰력이 자기 몫을 가져갑니다. 그래프에서 상자의 운동량은 미는 힘과 마찰력 사이의 넓이입니다.</p>
    `,
    cam: cam('crate', 21.5, { az: 2 }), lit: 'kImp', look: {}, scene: 'crate',
    fig: "운동량은 P와 f 사이의 넓이다",
  },
  {
    kicker: '4.2', title: "선운동량 보존", sub: "외부 충격량이 0일 때",
    body: `
      <p class="lede">두 물체가 서로 밀 때 힘은 크기가 같고 방향이 반대이며 같은 시간 동안 작용하므로, 두 충격량은 서로 상쇄됩니다. 어떤 방향으로 두 물체 바깥에서 오는 충격량이 없다면, 그 방향의 전체 운동량은 변하지 않습니다.</p>
      <div class="eq">${tex(String.raw`\sum m\mathbf v_1 = \sum m\mathbf v_2`)}</div>
      <p>평평한 지면에서 무게와 수직항력은 연직 방향이므로 수평 방향으로 운동량이 보존됩니다. 짧은 충돌 동안에만 작용하는 작은 힘(여기서는 구름 저항)이 주는 충격량도 무시할 수 있습니다.</p>
      <p>${M.CPL.u1} m/s로 구르는 ${M.CPL.m1} kg의 철도 차량이 정지해 있는 ${M.CPL.m2} kg의 차량과 부딪혀 연결됩니다.</p>
      <div class="eq">${tex(String.raw`\begin{gathered} ${M.CPL.m1}(${M.CPL.u1}) + 0 = (${M.CPL.m1} + ${M.CPL.m2})\,v \\ v = ${n(M.V_CPL, 3)}\text{ m/s} \end{gathered}`)}</div>
      <p>운동량은 보존되지만 에너지는 보존되지 않습니다. 운동 에너지는 ${g(M.KE1 / 1000, 1)} kJ에서 ${g(M.KE2 / 1000, 2)} kJ로 줄고, ${g(M.KE_LOST, 0)} J (${g(M.KE_LOST / M.KE1 * 100, 0)}%)이 연결기, 소음, 열로 사라집니다. 일과 에너지 원리로는 여기서 답을 구할 수도 없습니다. 연결 힘이 한 일을 아무도 모르기 때문입니다. 운동량은 그것이 필요하지 않습니다.</p>
    `,
    cam: cam('couple', 24, { az: -2, dx: 0.6, dy: -0.4 }), lit: 'uBars', look: {}, scene: 'couple',
    fig: "총량은 그대로다",
  },
  {
    kicker: '4.3', title: "충돌", sub: "반발계수",
    body: `
      <p class="lede"><b>중심 충돌</b>에서는 두 물체가 서로의 질량 중심을 잇는 선을 따라 움직입니다. 충돌 동안 운동량은 보존되지만, 이는 미지의 나중 속력 두 개에 대해 식이 하나뿐입니다. 두 번째 식은 접촉이 얼마나 잘 튀는지에서 나옵니다.</p>
      <p><b>반발계수</b>는 멀어지는 속력을 가까워지던 속력과 비교한 값입니다.</p>
      <div class="eq">${tex(String.raw`e = \frac{v'_B - v'_A}{u_A - u_B}`)}</div>
      <p>이 값은 재료와 충돌 속력에 따라 달라지며, 1 (완전 <b>탄성</b>: 에너지 손실 없음)에서 0 (완전 <b>비탄성</b>: 철도 차량처럼 달라붙음)까지의 값을 가집니다.</p>
      <p>${M.CI.uA} m/s로 움직이는 ${M.CI.mA} kg의 공 A가 정지해 있는 ${M.CI.mB} kg의 공 B를 e = ${M.CI.e}로 칩니다.</p>
      <div class="eq">${tex(String.raw`\begin{aligned} ${M.CI.mA}(${M.CI.uA}) + 0 &= ${M.CI.mA}\,v'_A + ${M.CI.mB}\,v'_B \\ v'_B - v'_A &= ${M.CI.e}\,(${M.CI.uA}) = ${M.CI.e * M.CI.uA} \end{aligned}`)}</div>
      <p>따라서 ${tex.inline(String.raw`v'_A = ${g(M.CI_OUT.v1)}`)}, ${tex.inline(String.raw`v'_B = ${g(M.CI_OUT.v2)}\text{ m/s}`)}이며 A는 그 자리에서 멈춥니다. 운동 에너지는 ${g(M.CI_KE[0])} J에서 ${g(M.CI_KE[1])} J로 줄어듭니다. e = 1이면 A는 ${g(-M.CI_EL.v1)} m/s로 되튀고 B는 ${g(M.CI_EL.v2)}로 떠나며, e = 0이면 둘 다 ${g(M.CI_PL.v1)}로 함께 갑니다. 그래프는 그 사이의 모든 경우를 보여 줍니다.</p>
    `,
    cam: cam('central', 20, { az: 2, dy: 0.3 }), lit: 'eGraph', look: {}, scene: 'central',
    fig: "e로 정해지는 튕김",
  },
  {
    kicker: '4.4', title: "경사 충돌", sub: "충돌선 방향과 그에 수직인 방향",
    body: `
      <p class="lede">속도가 두 중심을 잇는 선과 나란하지 않을 때는 각 속도를 <b>충돌선</b> <i>n</i> (접촉 시 두 중심을 지나는 선) 방향 성분과 그에 수직인 <i>t</i> 방향 성분으로 나눕니다.</p>
      <ul>
        <li><b>n 방향</b>에서는 충돌이 작용합니다. 중심 충돌과 마찬가지로 두 물체의 운동량이 보존되고 반발 법칙이 성립합니다.</li>
        <li><b>t 방향</b>에서는 매끄러운 면이 <i>n</i> 방향으로만 밀므로, 각 물체 자체의 운동량과 속도는 변하지 않습니다.</li>
      </ul>
      <p>질량이 같은 두 매끄러운 원판이 있습니다. A가 ${M.OB.u} m/s로 움직여 정지해 있는 B를 치는데, 충돌선은 A의 경로와 ${M.OB.deg}°를 이루고 e = ${M.OB.e}입니다. A의 속도는 <i>n</i> 방향 성분이 ${tex.inline(String.raw`${M.OB.u}\cos ${M.OB.deg}° = ${n(M.UN, 2)}`)}, 그에 수직인 성분이 ${tex.inline(String.raw`${M.OB.u}\sin ${M.OB.deg}° = ${n(M.UT, 2)}`)}입니다. 질량이 같으므로 <i>n</i> 방향에서는 다음과 같습니다.</p>
      <div class="eq">${tex(String.raw`\begin{gathered} v'_{An} + v'_{Bn} = ${n(M.UN, 2)} \\ v'_{Bn} - v'_{An} = ${M.OB.e}\,(${n(M.UN, 2)}) \\ v'_{An} = ${n(M.VAN, 3)}, \quad v'_{Bn} = ${n(M.VBN, 3)}\text{ m/s} \end{gathered}`)}</div>
      <p>B는 <i>n</i> 방향으로 ${g(M.VB_OB, 2)} m/s로 떠납니다. A는 선에 수직인 ${n(M.UT, 2)} m/s를 그대로 유지하므로 ${tex.inline(String.raw`\sqrt{${n(M.VAN, 3)}^2 + ${n(M.UT, 2)}^2} = ${n(M.VA_OB, 2)}\text{ m/s}`)}로 떠나며 B로부터 멀어지는 쪽으로 꺾입니다. (e = 1이면 두 원판은 정확히 직각으로 갈라지는데, 당구 선수들은 이를 잘 압니다.)</p>
    `,
    cam: cam('oblique', 19, { el: 6 }), lit: 'qComp', look: {}, scene: 'oblique',
    fig: "두 성분, 두 법칙",
  },
  {
    kicker: '4.5', title: "각운동량", sub: "운동량의 모멘트",
    body: `
      <p class="lede">점 O에 대한 질점의 <b>각운동량</b>은 선운동량의 O에 대한 모멘트입니다.</p>
      <div class="eq">${tex(String.raw`\mathbf H_O = \mathbf r\times m\mathbf v, \qquad \sum\mathbf M_O = \dot{\mathbf H}_O`)}</div>
      <p>평면에서 그 크기는 <i>m v d</i>이며, <i>d</i>는 O에서 속도 선까지의 수직 거리이고 단위는 kg·m²/s입니다. 시간에 대해 적분하면 모멘트의 각충격량이 각운동량을 바꿉니다. 따라서 힘이 <b>O에 대한 모멘트를 갖지 않으면</b> H<sub>O</sub>는 보존됩니다.</p>
      <p>${M.ST.m} kg의 공이 매끄러운 탁자 위에서 반지름 ${M.ST.r1} m인 원을 ${M.ST.v1} m/s로 돌고 있으며, 구멍을 통과한 줄에 매여 있습니다. 이제 반지름이 ${M.ST.r2} m가 될 때까지 줄을 아래로 당깁니다. 줄의 당기는 힘은 항상 구멍을 향하므로 구멍에 대한 모멘트가 없습니다.</p>
      <div class="eq">${tex(String.raw`\begin{gathered} m r_1 v_1 = m r_2 v_2 \\ v_2 = \frac{${M.ST.r1}\,(${M.ST.v1})}{${M.ST.r2}} = ${g(M.V2_ST)}\text{ m/s} \end{gathered}`)}</div>
      <p>반지름이 반으로 줄면 속력은 두 배가 되고, 한 바퀴 도는 시간은 네 배 줄어듭니다. 에너지는 보존되지 않습니다. 줄을 당기는 손이 ${tex.inline(String.raw`\tfrac12(${M.ST.m})(${g(M.V2_ST)}^2 - ${M.ST.v1}^2) = ${n(M.W_ST, 2)}\text{ J}`)}의 일을 하기 때문입니다. 행성이 태양에 대한 각운동량을 일정하게 유지하는 것도 같은 원리이며, 이것이 케플러의 면적속도 일정의 법칙입니다.</p>
    `,
    cam: cam('string', 15, { el: 8 }), lit: 'sVel', look: {}, scene: 'string',
    fig: "끌어당기면 빨라진다",
  },
  {
    kicker: '4.6', title: "가변 질량", sub: "로켓 방정식",
    body: `
      <p class="lede">로켓은 배기가스를 밀고 배기가스는 로켓을 되밉니다. 짧은 시간 d<i>t</i> 동안 로켓은 자신에 대한 상대 속력 <i>u</i>로 질량 d<i>m</i>을 내뿜습니다. 외력이 없을 때 로켓과 배기가스의 운동량은 다음 식을 줍니다.</p>
      <div class="eq">${tex(String.raw`m\,\frac{dv}{dt} = \dot m_e\,u`)}</div>
      <p>여기서 ${tex.inline(String.raw`\dot m_e`)}은 배기가스가 빠져나가는 비율입니다. 우변이 <b>추력</b>입니다. 로켓 밖에서 주어지는 것은 없지만 힘처럼 작용합니다. ${tex.inline(String.raw`\dot m_e = -dm/dt`)}이므로, 처음 질량 <i>m</i><sub>0</sub>에서 연소 종료 질량 <i>m</i><sub>f</sub>까지 변수를 분리하여 적분하면 다음과 같습니다.</p>
      <div class="eq">${tex(String.raw`\Delta v = u\ln\frac{m_0}{m_f}`)}</div>
      <p>배기 속력이 ${M.RK.u} m/s이고 처음 질량의 4분의 3이 연료이면(질량비 ${M.RK.ratio}), 중력도 항력도 없는 빈 공간에서 ${tex.inline(String.raw`\Delta v = ${M.RK.u}\ln ${M.RK.ratio} = ${n(M.DV_RK, 0)}\text{ m/s}`)}입니다. 로그가 우주 비행의 어려운 부분입니다. 속력 <i>u</i>를 더 얻을 때마다 질량비에 <i>e</i> ≈ 2.72를 한 번 더 곱해야 하며, 그래서 로켓은 빈 단을 버립니다. 로켓은 자신의 배기 속력보다 빨라질 수 있습니다. 여기서는 처음 질량의 ${g((1 - Math.exp(-1)) * 100, 0)}%가 사라졌을 때 ${M.RK.u} m/s를 지납니다.</p>
    `,
    cam: cam('rocket', 20, { el: 3, dy: 0.3 }), lit: 'tCurve', look: {}, scene: 'rocket',
    fig: "로그로 나오는 속력",
  },
];

const P = (scene, s) => M.phase(scene, s);
const bt = s => M.batT(P('open', s));
const ct = s => (P('couple', s) - M.TC) * 3.2;
const it = s => P('central', s) - 0.45;
const it4 = s => P('oblique', s) - 0.42;

export const PLATES = {
  bBat: { text: "배트는 여기서 고정되어 있다. 충격량이 운동을 바꾸는 것은 공이다.", facts: () => [['contact', `${M.BAT.tau * 1000} ms`]] },
  bBall: { text: `${M.BAT.m} kg의 야구공.`, facts: s => [['v', `${g(M.batV(bt(s)), 1)} m/s`], ['mv', `${g(M.BAT.m * M.batV(bt(s)), 2)} kg·m/s`]] },
  bPulse: { text: "배트가 공에 가하는 힘 대 시간. 그 아래 넓이가 충격량이다.", facts: s => [["현재 F", `${g(M.batF(bt(s)) / 1000, 1)} kN`], ["지금까지의 넓이", `${g(M.batJ(bt(s)), 2)} N·s`], ['average', `${g(M.F_AVG / 1000, 2)} kN`]] },
  bVel: { text: "공의 속도. 넓이가 쌓이면서 J/m만큼 증가한다.", facts: () => [["Δv", `${M.BAT.u + M.BAT.v} m/s`]] },
  kCrate: { text: `μ = ${M.CR.mu}인 바닥 위의 ${M.CR.m} kg 상자.`, facts: s => [['t', `${g(M.crT(P('crate', s)), 2)} s`], ['v', `${g(M.crV(M.crT(P('crate', s))), 2)} m/s`]] },
  kPush: { text: "매초 100 N씩 커지는 힘.", facts: s => [['P', `${g(M.CR.k * M.crT(P('crate', s)), 0)} N`]] },
  kFric: { text: "마찰력: μmg에 이르기 전까지는 미는 힘과 같고, 상자가 미끄러지면 μmg로 일정하다.", facts: () => [['μmg', `${g(M.F_FR, 2)} N`], ["미끄러져 내려오는 위치", `${g(M.T0, 3)} s`]] },
  kImp: { text: "미는 힘과 마찰력 사이의 넓이: 합 충격량이며 상자의 운동량과 같다.", facts: s => { const t = M.crT(P('crate', s)); return [['area', `${g(M.CR.m * M.crV(t), 1)} N·s`]]; } },
  uCar1: { text: `${M.CPL.m1} kg의 철도 차량.`, facts: s => [['v', `${g(ct(s) < 0 ? M.CPL.u1 : M.V_CPL, 3)} m/s`]] },
  uCar2: { text: `${M.CPL.m2} kg의 철도 차량. 부딪히기 전까지 정지해 있다.`, facts: s => [['v', `${g(ct(s) < 0 ? 0 : M.V_CPL, 3)} m/s`]] },
  uBars: { text: "각 차량의 운동량과 그 총합. 연결로 운동량이 한 차량에서 다른 차량으로 옮겨 가지만 총합은 유지된다.", facts: () => [['total', `${M.CPL.m1 * M.CPL.u1} kg·m/s`]] },
  uKE: { text: "충돌 전후의 운동 에너지: 연결 과정에서는 보존되지 않는다.", facts: () => [['before', `${g(M.KE1, 0)} J`], ['after', `${g(M.KE2, 0)} J`]] },
  eA: { text: `공 A, ${M.CI.mA} kg.`, facts: s => [['v', `${g(it(s) < 0 ? M.CI.uA : M.CI_OUT.v1, 2)} m/s`]] },
  eB: { text: `공 B, ${M.CI.mB} kg.`, facts: s => [['v', `${g(it(s) < 0 ? 0 : M.CI_OUT.v2, 2)} m/s`]] },
  eGraph: { text: "e가 0 (비탄성)에서 1 (탄성)까지일 때 충돌 후 두 속력. 점은 e = 0.5를 나타낸다.", facts: () => [["e = 0", `${g(M.CI_PL.v1)}, ${g(M.CI_PL.v2)} m/s`], ["e = 1", `${g(M.CI_EL.v1)}, ${g(M.CI_EL.v2)} m/s`]] },
  qLine: { text: "충돌선 n: 접촉 시 두 중심을 지난다. 접촉력은 이 선을 따라서만 작용한다.", facts: () => [["A의 경로에 대한 각도", `${M.OB.deg}°`]] },
  qA: { text: "원판 A: t 성분은 그대로이고, n 성분은 충돌로 줄어든다.", facts: s => [['speed', `${g(it4(s) < 0 ? M.OB.u : M.VA_OB, 3)} m/s`]] },
  qB: { text: "원판 B는 n 방향으로 떠난다. n 방향의 힘만 받았기 때문이다.", facts: s => [['speed', `${g(it4(s) < 0 ? 0 : M.VB_OB, 3)} m/s`]] },
  qComp: { text: "A의 속도를 충돌선 방향과 그에 수직인 방향으로 나눈 것.", facts: s => it4(s) < 0 ? [['n', `${g(M.UN, 2)} m/s`], ['t', `${g(M.UT, 2)} m/s`]] : [['n', `${g(M.VAN, 3)} m/s`], ['t', `${g(M.UT, 2)} m/s`]] },
  sHole: { text: "구멍 O. 줄이 구멍 쪽으로 당기므로 줄은 구멍에 대한 모멘트가 없다.", facts: () => [['H_O', `${g(M.H_ST, 2)} kg·m²/s`]] },
  sBall: { text: `매끄러운 탁자 위를 미끄러지는 ${M.ST.m} kg의 공.`, facts: s => { const r = M.stR(P('string', s)); return [['r', `${g(r, 3)} m`], ["m r v", `${g(M.H_ST, 2)} kg·m²/s`]]; } },
  sVel: { text: "속도는 여기서 항상 줄에 수직이다. r v가 일정하므로 r이 줄어들면 v가 커진다.", facts: s => { const r = M.stR(P('string', s)); return [['v', `${g(M.H_ST / (M.ST.m * r), 2)} m/s`]]; } },
  sPull: { text: "줄의 장력, 구멍 쪽으로 mv²/r. 줄을 당겨 들이는 동안 일을 한다.", facts: s => { const r = M.stR(P('string', s)), v = M.H_ST / (M.ST.m * r); return [['T', `${g(M.ST.m * v * v / r, 2)} N`]]; } },
  tRocket: { text: `배기가스가 자신에 대해 ${M.RK.u} m/s로 빠져나가는 로켓. 처음 질량의 4분의 3이 연료이다.`, facts: s => [["남은 질량", `${g(M.rkM(M.rkF(P('rocket', s))) * 100, 0)}%`]] },
  tThrust: { text: "추력: 배기가스가 빠져나가는 비율에 상대 속력을 곱한 값.", facts: () => [['u', `${M.RK.u} m/s`]] },
  tCurve: { text: "연소한 연료 대 속력: v = u ln(m₀/m). 로켓이 가벼워질수록 더 빠르게 올라간다.", facts: s => [['v', `${g(M.rkV(M.rkF(P('rocket', s))), 0)} m/s`], ["연소 종료 시", `${g(M.DV_RK, 0)} m/s`]] },
};
export const PRACTICE = {};   // the paid questions are in problems/impulse.mjs
