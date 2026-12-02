// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every number comes from model.js.
import * as M from './model.js';
import { SPOT } from './world.js';
import { tex } from '../engine/tex.js';

const g = (x, n = 3) => { const r = +x.toFixed(n); return (r < 0 ? '−' : '') + Math.abs(r); };
const n = (x, d = 3) => String(+x.toFixed(d));
const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 3 } = {}) => ({ target: [SPOT[k][0] + dx, SPOT[k][1] + dy, 0], az, el, dist: dist * 1.38 });
const W1 = M.W1, W2 = M.INC.m * M.G;

export const PAGES = [
  {
    kicker: "2장", title: "힘과 가속도", sub: "어떤 좌표계에서든 ΣF = ma",
    body: `
      <p class="lede">운동역학은 무엇이 질점을 가속시키는지 묻습니다. 뉴턴의 제2법칙은 한 줄로 답합니다. 질점에 작용하는 힘들의 벡터 합은 질량 곱하기 가속도와 같습니다.</p>
      <div class="eq">${tex(String.raw`\sum \mathbf F = m\mathbf a`)}</div>
      <p>이 법칙은 가속하거나 회전하지 않는 <b>관성 좌표계</b>에서 성립합니다. 지상의 기계와 차량에는 지구에 고정된 좌표계로 충분히 가깝습니다.</p>
      <p>이 챕터의 모든 문제는 두 개의 그림으로 시작합니다. <b>자유물체도</b>는 질점을 분리해서 작용하는 모든 힘을 그립니다. 무게와, 무언가 닿아 있는 곳마다의 힘입니다. 그 옆의 <b>운동도</b>는 <i>m</i><b>a</b>만 그립니다. 법칙에 따르면 두 그림은 벡터로서 같으므로, 어느 방향을 고르든 성분이 같습니다.</p>
      <p>경사면 위의 상자에는 세 힘이 작용하며 어느 것도 가속도 방향이 아니지만, 합하면 정확히 경사면 아래로 향하는 <i>m</i><b>a</b>가 됩니다. 그 합이 쉽게 나오는 좌표를 고르는 것(경사면에 평행한 방향과 수직인 방향, 곡선의 접선 방향과 중심 방향, 피벗에서 바깥쪽 방향)이 기술의 대부분입니다.</p>
    `,
    cam: cam('open', 24, { az: -3, el: 5, dx: 0.2 }), lit: 'fKin', look: {}, scene: 'open',
    fig: "자유물체도 = 운동도",
  },
  {
    kicker: '2.1', title: "운동방정식", sub: "두 성분, 두 방정식",
    body: `
      <p class="lede">직교좌표에서 벡터 법칙은 세 개의 스칼라 식 ${tex.inline(String.raw`\sum F_x = ma_x,\ \sum F_y = ma_y,\ \sum F_z = ma_z`)}이 되며, 방향마다 하나씩입니다. 질점이 어떤 방향으로 움직일 수 없다면 그 방향의 가속도는 0이고, 그 식은 대신 미지의 힘을 구해 줍니다.</p>
      <p>${M.PULL.m} kg의 상자가 μ<sub>k</sub> = ${M.PULL.mu}인 바닥 위에서 수평 위쪽 ${M.PULL.deg}° 방향으로 ${M.PULL.P} N의 줄에 끌립니다. 상자는 바닥을 떠날 수 없으므로 <i>a<sub>y</sub></i> = 0입니다.</p>
      <div class="eq">${tex(String.raw`\sum F_y = 0:\quad N + ${M.PULL.P}\sin ${M.PULL.deg}^\circ - ${n(W1, 1)} = 0 \quad\Rightarrow\quad N = ${n(M.N1, 1)}\text{ N}`)}</div>
      <p>당기는 힘의 위쪽 성분이 무게의 ${g(M.PY)} N을 떠받치므로 바닥이 되미는 힘이 줄고, 운동 마찰력 ${tex.inline(String.raw`f = \mu_k N = ${n(M.F1, 2)}\text{ N}`)}도 수평으로 당길 때보다 작아집니다. 바닥을 따라서는 다음과 같습니다.</p>
      <div class="eq">${tex(String.raw`\sum F_x = ma_x:\quad ${M.PULL.P}\cos ${M.PULL.deg}^\circ - ${n(M.F1, 2)} = ${M.PULL.m}\,a \quad\Rightarrow\quad a = ${n(M.A1, 2)}\text{ m/s}^2`)}</div>
      <p>순서가 중요합니다. 마찰력은 다른 식에서 나온 <i>N</i>에 의존합니다. 무게는 <i>mg</i> (<i>g</i> = ${M.G} m/s²)로 뉴턴 단위의 힘이고, 킬로그램 단위의 질량은 <i>m</i><b>a</b> 쪽에 속합니다.</p>
    `,
    cam: cam('pull', 15, { az: 5 }), lit: 'pNormal', look: {}, scene: 'pull',
    fig: "30°로 끌리는 상자",
  },
  {
    kicker: '2.2', title: "기울어진 축: 경사면", sub: "경사면 방향과 경사면에 수직인 방향",
    body: `
      <p class="lede">경사면에서 상자는 경사면을 따라서만 움직일 수 있으므로, <i>x</i>는 경사면 아래로, <i>y</i>는 경사면 바깥쪽으로 잡습니다. 그러면 <i>a<sub>y</sub></i> = 0이고 가속도는 모두 <i>x</i> 방향입니다. 나누어야 하는 것은 무게뿐입니다. 경사면 방향으로 <i>mg</i> sin θ, 경사면 안쪽으로 <i>mg</i> cos θ입니다.</p>
      <p>${M.INC.m} kg의 상자를 μ<sub>k</sub> = ${M.INC.mu}인 ${M.INC.deg}° 경사면에서 놓습니다.</p>
      <div class="eq">${tex(String.raw`\begin{gathered} \sum F_y = 0:\quad N = mg\cos\theta = ${n(M.N2, 1)}\text{ N} \\ \sum F_x = ma:\quad mg\sin\theta - \mu_k N = ma \\ a = g(\sin\theta - \mu_k\cos\theta) = ${n(M.A2, 3)}\text{ m/s}^2 \end{gathered}`)}</div>
      <p>질량은 약분됩니다. 같은 재질이면 어떤 상자든 똑같이 미끄러집니다. <i>a</i>가 일정하므로 경사면을 ${M.INC.d} m 내려가면 속력은 ${tex.inline(String.raw`v = \sqrt{2as} = ${n(M.V2, 2)}\text{ m/s}`)}이고, 놓은 지 ${g(M.T2, 2)} s 후입니다.</p>
      <p>애초에 움직이기 시작하는지는 정지 마찰력의 문제입니다. 정지 마찰력은 μ<sub>s</sub><i>N</i>까지 상자를 붙잡을 수 있으므로 μ<sub>s</sub> ≥ tan θ이면 상자는 정지해 있습니다. ${M.INC.deg}° 경사면에서는 μ<sub>s</sub>가 ${g(M.MU_TIP, 3)} 이상이면 됩니다. 일단 미끄러지기 시작하면 운동 마찰력이 작용하며, 보통 더 작습니다.</p>
    `,
    cam: cam('incline', 17.5, { az: -4, dy: 0.3 }), lit: 'iWeight', look: {}, scene: 'incline',
    fig: "경사면에 평행한 축과 수직인 축",
  },
  {
    kicker: '2.3', title: "연결된 질점", sub: "각각에 대한 자유물체도",
    body: `
      <p class="lede">줄이나 링크로 연결된 물체는 각각 자신의 자유물체도를 가집니다. 줄은 (가볍고 도르래에 마찰이 없다면) 각 물체를 같은 장력 <i>T</i>로 당기며, 줄의 운동학(1.7장)이 두 가속도를 서로 묶어 줍니다.</p>
      <p>블록 A (${M.PAIR.mA} kg)는 μ<sub>k</sub> = ${M.PAIR.mu}인 탁자 위에 있고, 가장자리 도르래에 걸린 줄이 블록 B (${M.PAIR.mB} kg)를 붙잡고 있습니다. B는 A가 미끄러지는 것과 같은 <i>a</i>로 떨어집니다.</p>
      <div class="eq">${tex(String.raw`\begin{aligned} \text{A:}\quad T - \mu_k m_A g &= m_A a \\ \text{B:}\quad m_B g - T &= m_B a \end{aligned}`)}</div>
      <p>두 식을 더하면 <i>T</i>가 소거됩니다.</p>
      <div class="eq">${tex(String.raw`a = \frac{m_B g - \mu_k m_A g}{m_A + m_B} = \frac{${n(M.PAIR.mB * M.G, 2)} - ${n(M.PAIR.mu * M.PAIR.mA * M.G, 3)}}{${M.PAIR.mA + M.PAIR.mB}} = ${n(M.A3, 3)}\text{ m/s}^2`)}</div>
      <p>어느 식에서든 ${tex.inline(String.raw`T = m_B(g - a) = ${n(M.T3, 2)}\text{ N}`)}가 나옵니다. 장력은 B의 무게 (${g(M.PAIR.mB * M.G, 2)} N)보다 작아야 하며, 그렇지 않으면 B가 아래로 가속하지 않습니다. 또한 A에 작용하는 마찰력 (${g(M.PAIR.mu * M.PAIR.mA * M.G, 3)} N)보다 커야 하며, 그렇지 않으면 A가 가속하지 않습니다.</p>
      <p>두 블록을 하나의 계로 보면 장력이 계의 내력이므로 같은 <i>a</i>가 한 줄에 나옵니다. 하지만 장력 자체를 구하려면 분리한 자유물체도 중 하나가 필요합니다.</p>
    `,
    cam: cam('pair', 15, { az: 4 }), lit: 'cCord', look: {}, scene: 'pair',
    fig: "하나의 줄, 두 개의 자유물체도",
  },
  {
    kicker: '2.4', title: "변하는 힘", sub: "항력과 종단 속도",
    body: `
      <p class="lede">힘이 운동에 의존하면 ΣF = <i>ma</i>는 미분방정식이 됩니다. 일상적인 속력에서 공기 항력은 속력의 제곱에 비례하여 커집니다. ${tex.inline(String.raw`F_D = cv^2`)}. 아래로 떨어지는 물체에서 <i>v</i>를 아래 방향으로 잡으면 다음과 같습니다.</p>
      <div class="eq">${tex(String.raw`m\frac{dv}{dt} = mg - cv^2`)}</div>
      <p>속력이 커질수록 가속도는 줄어들고, 항력이 무게와 균형을 이루는 <b>종단 속도</b>에서 0이 됩니다.</p>
      <div class="eq">${tex(String.raw`\begin{aligned} v_t &= \sqrt{\frac{mg}{c}} \\ &= \sqrt{\frac{${M.DRAG.m}(${M.G})}{${M.DRAG.c}}} = ${n(M.VT, 1)}\text{ m/s} \end{aligned}`)}</div>
      <p>배를 아래로 향하고 낙하하는 ${M.DRAG.m} kg의 스카이다이버의 경우입니다 (<i>c</i> = ${M.DRAG.c} kg/m, 약 194 km/h). 변수를 분리하고 정지 상태부터 적분하면 다음과 같습니다.</p>
      <div class="eq">${tex(String.raw`v = v_t \tanh\!\left(\frac{gt}{v_t}\right)`)}</div>
      <p>속력은 <i>v<sub>t</sub></i>에 정확히 도달하지는 않지만, ${tex.inline(String.raw`t = (v_t/g)\tanh^{-1}0.95 = ${n(M.T95, 1)}\text{ s}`)} 후에는 5% 이내에 들어옵니다. 항력이 없다면 같은 낙하는 그때쯤 ${g(M.G * M.T95, 0)} m/s일 것입니다.</p>
      <p>같은 방법이 스프링 힘 −<i>kx</i> (<i>a</i> = <i>v</i> d<i>v</i>/d<i>x</i> 사용)나 시간에 따라 변하는 추력에도 쓰입니다. 힘을 그것이 의존하는 변수의 함수로 쓴 다음 적분하면 됩니다.</p>
    `,
    cam: cam('drag', 15, { az: -4, dx: -0.4 }), lit: 'dForces', look: {}, scene: 'drag',
    fig: "항력이 무게와 같아질 때까지 커진다",
  },
  {
    kicker: '2.5', title: "법선과 접선 방향: 경사진 커브길", sub: "ΣFₙ = mv²/ρ",
    body: `
      <p class="lede">경로 방향과 그에 수직인 방향에서 법칙은 ${tex.inline(String.raw`\sum F_t = m\dot v`)}과 ${tex.inline(String.raw`\sum F_n = mv^2/\rho`)}입니다. 곡선 위의 질점에는 곡률 중심을 향하는 알짜힘이 필요하며, 무언가가 그것을 공급해야 합니다.</p>
      <p>반지름 ${M.BANK.R} m의 커브를 θ = ${M.BANK.deg}°로 경사지게 만든 도로에서는 수직항력이 안쪽으로 기울어 그것만으로 필요한 힘을 공급할 수 있습니다. 마찰이 없을 때 연직 방향과 안쪽 방향의 식은 다음을 줍니다.</p>
      <div class="eq">${tex(String.raw`\begin{gathered} N\cos\theta = mg,\quad N\sin\theta = \frac{mv^2}{R} \\ \Rightarrow\ v = \sqrt{gR\tan\theta} = ${n(M.V_DESIGN, 1)}\text{ m/s} \end{gathered}`)}</div>
      <p>이것이 <b>설계 속도</b>이며 약 ${g(M.V_DESIGN * 3.6, 0)} km/h입니다. 이보다 빠르면 마찰력이 경사면 아래를 향해 차가 돌도록 도와야 하고, 느리면 경사면 위를 향해 차가 안쪽으로 미끄러지는 것을 막습니다. μ<sub>s</sub> = ${M.BANK.mu}일 때 한계 마찰력이 안전한 속력의 범위를 줍니다.</p>
      <div class="eq">${tex(String.raw`\begin{gathered} v_{\max} = \sqrt{gR\,\frac{\sin\theta + \mu_s\cos\theta}{\cos\theta - \mu_s\sin\theta}} = ${n(M.V_MAX, 1)}\text{ m/s} \\ v_{\min} = ${n(M.V_MIN, 1)}\text{ m/s} \end{gathered}`)}</div>
      <p>그림에서 속력은 8에서 30 m/s까지 올라갔다가 되돌아옵니다. 마찰력 화살표가 ${g(M.V_DESIGN, 1)} m/s에서 0으로 줄었다가 방향이 뒤집히는 것을 보세요. ${g(M.V_MAX, 1)} m/s 위에서는 어떤 마찰로도 충분하지 않아 차가 위쪽 바깥으로 미끄러집니다.</p>
    `,
    cam: cam('bank', 14, { az: 3 }), lit: 'kForces', look: {}, scene: 'bank',
    fig: "뒤에서 본 경사진 커브길",
  },
  {
    kicker: '2.6', title: "극좌표", sub: "암은 옆으로만 밀 수 있다",
    body: `
      <p class="lede">1.6장의 극좌표 성분을 쓰면 법칙은 다음과 같이 됩니다.</p>
      <div class="eq">${tex(String.raw`\begin{gathered} \sum F_r = m(\ddot r - r\dot\theta^2) \\ \sum F_\theta = m(r\ddot\theta + 2\dot r\dot\theta) \end{gathered}`)}</div>
      <p>${M.COL.m} kg의 칼라가 수평면에서 일정하게 ${M.COL.w} rad/s로 회전하는 암 위를 마찰 없이 미끄러질 수 있습니다. 암은 칼라를 옆으로 밀 수는 있지만 암 방향으로는 밀 수 없으므로 ${tex.inline(String.raw`\sum F_r = 0`)}입니다.</p>
      <div class="eq">${tex(String.raw`\ddot r = r\dot\theta^2 \quad\Rightarrow\quad r = r_0\cosh(\dot\theta t)`)}</div>
      <p><i>r</i>₀ = ${M.COL.r0} m에서 놓으면 칼라는 바깥으로 튕겨 나가지만 바깥쪽으로 미는 것은 없습니다. 회전하는 암에서 보면 그렇게 보이지만, 지면에서 보면 칼라는 그저 직진하려는 것입니다. ${M.COL.t} s 후 칼라는 ${g(M.R6, 4)} m에서 ${g(M.RD6, 3)} m/s로 바깥쪽으로 움직이고 있으며, 암은 옆으로 다음 힘만큼 밀어야 합니다.</p>
      <div class="eq">${tex(String.raw`\begin{aligned} F_\theta &= m(2\dot r\dot\theta) \\ &= ${M.COL.m}(2)(${n(M.RD6, 3)})(${M.COL.w}) = ${n(M.F6, 2)}\text{ N} \end{aligned}`)}</div>
      <p>θ̈ = 0이므로 모두 코리올리 항입니다. 칼라가 바깥으로 빨라질수록 이 힘은 커지며, 1 m 길이의 암 끝을 ${g(M.T_OFF, 3)} s 후에 벗어납니다.</p>
    `,
    cam: cam('collar', 16, { az: -4 }), lit: 'rForce', look: {}, scene: 'collar',
    fig: "회전하는 암 위의 칼라, 위에서 본 모습",
  },
  {
    kicker: '2.7', title: "중심력 운동", sub: "궤도",
    body: `
      <p class="lede">유일한 힘이 인공위성에 대한 중력처럼 고정된 중심을 향할 때는 ${tex.inline(String.raw`F_\theta = 0`)}이고, θ 방향 식은 상수 ${tex.inline(String.raw`r^2\dot\theta = h`)}로 적분됩니다. 인공위성을 향한 선은 같은 시간에 같은 넓이를 쓸고 지나갑니다. 위성은 지구에 가장 가까운 점에서 가장 빠릅니다.</p>
      <p>반지름 <i>r</i>인 원궤도에서는 중력이 곧 법선 방향 힘 전체입니다.</p>
      <div class="eq">${tex(String.raw`\frac{GMm}{r^2} = \frac{mv^2}{r} \quad\Rightarrow\quad v = \sqrt{\frac{GM}{r}}`)}</div>
      <p>지구의 경우 ${tex.inline(String.raw`GM = 3.986\times10^{14}\text{ m}^3/\text{s}^2`)}입니다. 고도 ${M.ORB.h / 1000} km에서 <i>r</i> = ${M.R7 / 1000} km이고</p>
      <div class="eq">${tex(String.raw`\begin{gathered} v = \sqrt{\frac{3.986\times10^{14}}{${n(M.R7 / 1e6, 3)}\times10^{6}}} = ${n(M.V7, 0)}\text{ m/s} \\ T = \frac{2\pi r}{v} = ${n(M.P7 / 60, 1)}\text{ min} \end{gathered}`)}</div>
      <p>대략 국제우주정거장의 궤도입니다. 그곳의 중력은 여전히 ${g(M.G7, 2)} m/s²로 지상 값의 거의 90%입니다. 승무원이 떠 있는 것은 그들과 정거장이 함께 떨어지고 있기 때문입니다.</p>
      <p>같은 높이에서 더 빠르게 발사하면 그림처럼 지구를 한 초점으로 하는 타원이 됩니다. ${tex.inline(String.raw`\sqrt{2GM/r} = ${n(M.VESC / 1000, 2)}\text{ km/s}`)}에서는 경로가 포물선으로 열리고 위성은 탈출합니다.</p>
    `,
    cam: cam('orbit', 14, { az: 4 }), lit: 'oGrav', look: {}, scene: 'orbit',
    fig: "중력은 항상 중심을 향한다",
  },
];

const P = (scene, s) => M.phase(scene, s);
export const PLATES = {
  fRamp: { text: `운동 마찰계수 ${M.INC.mu}인 ${M.INC.deg}° 경사면.`, facts: () => [["tan θ", g(M.MU_TIP, 3)]] },
  fCrate: { text: `경사면을 미끄러져 내려오는 ${M.INC.m} kg의 상자.`, facts: () => [['a', `${g(M.A2, 3)} m/s²`]] },
  fFBD: { text: "상자의 자유물체도: 무게, 경사면의 수직항력, 마찰력. 상자 위에 같은 축척으로 그렸다.", facts: () => [['W', `${g(W2, 1)} N`], ['N', `${g(M.N2, 1)} N`], ['f', `${g(M.F2, 2)} N`]] },
  fKin: { text: "운동도: 경사면 아래로 향하는 화살표 하나, ma. 세 힘의 합이 정확히 이것이다.", facts: () => [['ma', `${g(M.INC.m * M.A2, 1)} N`]] },
  pCrate: { text: `거친 바닥 위의 ${M.PULL.m} kg 상자.`, facts: s => [['moved', `${g(M.pullX(P('pull', s)), 2)} m`]] },
  pPull: { text: "줄의 장력과 그 두 성분.", facts: () => [["P cos 30°", `${g(M.PX, 2)} N`], ["P sin 30°", `${g(M.PY, 2)} N`]] },
  pNormal: { text: "무게는 아래로, 수직항력은 위로. 당기는 힘의 위쪽 성분 때문에 바닥이 받치는 힘은 전체 무게보다 작다.", facts: () => [['W', `${g(M.W1, 1)} N`], ['N', `${g(M.N1, 1)} N`]] },
  pFric: { text: "운동 마찰력 μk N, 운동 방향의 반대.", facts: () => [['f', `${g(M.F1, 2)} N`]] },
  pAcc: { text: "가속도: 앞쪽 알짜힘을 질량으로 나눈 값.", facts: () => [['ΣFₓ', `${g(M.PX - M.F1, 2)} N`], ['a', `${g(M.A1, 2)} m/s²`]] },
  iRamp: { text: `${M.INC.deg}° 경사면, μk = ${M.INC.mu}.`, facts: () => [] },
  iCrate: { text: `정지 상태에서 놓은 ${M.INC.m} kg의 상자.`, facts: s => { const t = M.T2 * M.head(P('incline', s)); return [['t', `${g(t, 2)} s`], ['v', `${g(M.A2 * t, 2)} m/s`]]; } },
  iWeight: { text: "기울어진 축을 따라 나눈 무게: 경사면 아래 방향과 경사면 안쪽 방향.", facts: () => [["mg sin θ", `${g(W2 * M.SIN, 2)} N`], ["mg cos θ", `${g(W2 * M.COS, 2)} N`]] },
  iNF: { text: "수직항력은 mg cos θ와 균형을 이룬다. 마찰력은 그 μk배이며 경사면 위쪽을 향한다.", facts: () => [['N', `${g(M.N2, 2)} N`], ['f', `${g(M.F2, 2)} N`]] },
  iAcc: { text: "경사면 아래로 향하는 가속도. 속도는 그 비율로 증가한다.", facts: () => [['a', `${g(M.A2, 3)} m/s²`], [`${M.INC.d} m 후의 v`, `${g(M.V2, 2)} m/s`]] },
  cPulley: { text: "가볍고 마찰 없는 도르래: 줄의 방향만 바꾸고 장력은 바꾸지 않는다.", facts: () => [] },
  cA: { text: `블록 A, ${M.PAIR.mA} kg: 장력은 앞쪽으로, 마찰력은 뒤쪽으로.`, facts: () => [['f', `${g(M.PAIR.mu * M.PAIR.mA * M.G, 3)} N`]] },
  cB: { text: `블록 B, ${M.PAIR.mB} kg: 무게는 아래로, 장력은 위로.`, facts: () => [["m_B g", `${g(M.PAIR.mB * M.G, 2)} N`]] },
  cCord: { text: "하나의 줄, 하나의 장력으로 각 블록을 도르래 쪽으로 당긴다.", facts: () => [['T', `${g(M.T3, 2)} N`]] },
  cForces: { text: "장력이 아닌 힘: B의 무게와 A에 작용하는 탁자의 마찰력.", facts: () => [] },
  cAcc: { text: "A와 B는 줄에 의해 정해지는 같은 크기의 가속도를 갖는다.", facts: () => [['a', `${g(M.A3, 3)} m/s²`]] },
  dBody: { text: `배를 아래로 향한 ${M.DRAG.m} kg의 스카이다이버.`, facts: s => { const t = M.dragT(P('drag', s)); return [['t', `${g(t, 1)} s`], ['v', `${g(M.dv(t), 1)} m/s`], ['fallen', `${g(M.ds(t), 0)} m`]]; } },
  dForces: { text: "무게는 그대로이고, 항력은 v²에 따라 커진다.", facts: s => { const v = M.dv(M.dragT(P('drag', s))); return [['W', `${g(M.DRAG.m * M.G, 1)} N`], ['F_D', `${g(M.DRAG.c * v * v, 1)} N`]]; } },
  dAcc: { text: "알짜힘을 질량으로 나눈 값: 처음에는 g이고 점점 작아진다.", facts: s => { const v = M.dv(M.dragT(P('drag', s))); return [['a', `${g(M.G - M.DRAG.c * v * v / M.DRAG.m, 2)} m/s²`]]; } },
  dCurve: { text: "속력이 v_t를 향해 올라가다가 평평해진다.", facts: () => [['v_t', `${g(M.VT, 1)} m/s`], ["이후 95%", `${g(M.T95, 1)} s`]] },
  kRoad: { text: `${M.BANK.deg}°로 경사지고 반지름 ${M.BANK.R} m로 휘는 도로.`, facts: () => [["설계 속도", `${g(M.V_DESIGN, 1)} m/s`]] },
  kCar: { text: "뒤에서 본 자동차. 지면 안쪽으로 향해 달린다.", facts: s => [['v', `${g(M.bankV(P('bank', s)), 1)} m/s`]] },
  kForces: { text: "무게, 수직항력, 마찰력 (킬로그램당). 마찰력은 설계 속도에서 0이고 그 지점에서 방향이 바뀐다.", facts: s => { const v = M.bankV(P('bank', s)), F = M.bankF(v); return [['N/m', `${g(M.bankN(v), 2)} N/kg`], ['f/m', `${g(Math.abs(F), 2)} N/kg ${F > 1e-3 ? "경사면 아래로" : F < -1e-3 ? "경사면 위로" : ''}`]]; } },
  kAcc: { text: "v²/R, 수평 방향으로 커브의 중심을 향한다. 경사면 방향이 아니다.", facts: s => { const v = M.bankV(P('bank', s)); return [['aₙ', `${g(v * v / M.BANK.R, 2)} m/s²`]]; } },
  rArm: { text: `수평면에서 ${M.COL.w} rad/s로 회전하는 암.`, facts: () => [] },
  rCollar: { text: `피벗에서 ${M.COL.r0} m 지점에 놓은 ${M.COL.m} kg의 칼라.`, facts: s => { const t = M.colT(P('collar', s)); return [['t', `${g(t, 3)} s`], ['r', `${g(M.colR(t), 3)} m`], ['ṙ', `${g(M.colRd(t), 3)} m/s`]]; } },
  rForce: { text: "암이 칼라에 가하는 힘 F_θ = 2mṙθ̇: 칼라가 바깥으로 빨라질수록 커진다.", facts: s => [['F_θ', `${g(M.colF(M.colT(P('collar', s))), 3)} N`]] },
  rVel: { text: "칼라의 속도: 암을 따라 바깥쪽으로, 그리고 암과 함께 도는 방향.", facts: s => { const t = M.colT(P('collar', s)); return [['v_r', `${g(M.colRd(t), 2)} m/s`], ['v_θ', `${g(M.colR(t) * M.COL.w, 2)} m/s`]]; } },
  oEarth: { text: "지구. GM = 3.986 × 10¹⁴ m³/s².", facts: () => [['radius', `${M.ORB.Re / 1000} km`]] },
  oPath: { text: "타원 궤도와 비교를 위한 원궤도 (흐리게).", facts: () => [["이심률 (그림 기준)", g(M.E7, 3)]] },
  oSat: { text: "인공위성. 지구 가까이에서 가장 빠르고 멀리서 가장 느리다.", facts: () => [["원궤도, 400 km", `${g(M.V7, 0)} m/s`], ['period', `${g(M.P7 / 60, 1)} min`]] },
  oGrav: { text: "유일한 힘인 중력: 지구 중심을 향하며 1/r²에 따라 약해진다.", facts: () => [["400 km에서의 g", `${g(M.G7, 2)} m/s²`]] },
};
export const PRACTICE = {};   // the paid questions are in problems/particleforces.mjs
