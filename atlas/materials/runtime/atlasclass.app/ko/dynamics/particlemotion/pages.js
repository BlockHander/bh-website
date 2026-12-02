// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every number comes from model.js.
import * as M from './model.js';
import { SPOT } from './world.js';
import { tex } from '../engine/tex.js';

const g = (x, n = 3) => { const r = +x.toFixed(n); return (r < 0 ? '−' : '') + Math.abs(r); };   // trailing zeros dropped
const n = (x, d = 3) => String(+x.toFixed(d));                                                    // a number inside LaTeX
const rows = (head, list) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${list.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 3 } = {}) => ({ target: [SPOT[k][0] + dx, SPOT[k][1] + dy, 0], az, el, dist: dist * 1.38 });

export const PAGES = [
  {
    kicker: "1장", title: "질점의 운동학", sub: "위치, 속력, 방향",
    body: `
      <p class="lede">동역학은 가속하는 물체를 다루는 역학의 한 분야입니다. 두 부분으로 나뉩니다. <b>운동학</b>은 운동의 기하학(위치, 속도, 가속도)으로 그 원인은 묻지 않고, <b>운동역학</b>은 그 운동을 원인이 되는 힘과 연결합니다. 이 챕터는 <b>질점</b>의 운동학입니다. 질점은 던진 질문에서 크기와 회전이 중요하지 않은 물체입니다.</p>
      <p>질점의 위치는 위치 벡터 <b>r</b>(<i>t</i>)입니다. 속도는 그것이 얼마나 빨리 변하는지이고, 가속도는 속도가 얼마나 빨리 변하는지입니다.</p>
      <div class="eq">${tex(String.raw`\mathbf v = \frac{d\mathbf r}{dt} \qquad \mathbf a = \frac{d\mathbf v}{dt} = \frac{d^2\mathbf r}{dt^2}`)}</div>
      <p>그림의 질점은 타원을 따라 돕니다. 속도(파란색)는 언제나 경로를 따라 놓입니다. 가속도(빨간색)는 그렇지 않습니다. 여기서는 한 바퀴 내내 타원의 중심을 향하므로, 한 바퀴 중 두 구간에서는 질점을 빠르게 하고 나머지 두 구간에서는 느리게 하며 동시에 방향도 틀어 줍니다.</p>
      <p>이 챕터는 문제에 맞는 좌표로 그 운동을 기술합니다. 직선을 따라, <i>x</i>와 <i>y</i>로, 경로를 따라 그리고 그에 수직으로, 회전하는 중심에서 바깥으로. 그다음 줄로 질점들을 연결하고 움직이는 두 관측자를 비교합니다.</p>
    `,
    cam: cam('open', 16.5, { az: -8, el: 6 }), lit: 'oAcc', look: {}, scene: 'open',
    fig: "속도는 경로를 따르고 가속도는 그렇지 않다",
  },
  {
    kicker: '1.1', title: "직선운동", sub: "직선 위의 위치, 속도, 가속도",
    body: `
      <p class="lede">직선에서 위치는 고정된 원점 O에서 잰 하나의 수 <i>s</i>이고, 속도와 가속도도 마찬가지입니다. 부호가 방향을 나타냅니다.</p>
      <div class="eq">${tex(String.raw`v = \frac{ds}{dt} \qquad a = \frac{dv}{dt} \qquad a\,ds = v\,dv`)}</div>
      <p>세 번째 관계는 앞의 두 식에서 <i>dt</i>를 소거해 얻습니다. <i>a</i>가 위치의 함수로 주어질 때 쓰는 식입니다.</p>
      <p>여기서 질점은 ${tex.inline(String.raw`0 \le t \le ${M.T1}`)} 동안 ${tex.inline(String.raw`s = t^3 - 9t^2 + 15t`)} (m, <i>t</i>는 s)로 움직입니다. 미분하면</p>
      <div class="eq">${tex(String.raw`v = 3t^2 - 18t + 15 = 3(t-1)(t-5) \qquad a = 6t - 18`)}</div>
      ${rows(["<i>t</i> (s)", '0', '1', '3', '5', '6'], [["<i>s</i> (m)", ...[0, 1, 3, 5, 6].map(t => g(M.s1(t)))], ["<i>v</i> (m/s)", ...[0, 1, 3, 5, 6].map(t => g(M.v1(t)))], ["<i>a</i> (m/s²)", ...[0, 1, 3, 5, 6].map(t => g(M.a1(t)))]])}
      <p>속도는 <i>t</i> = ${M.STOPS1[0]} s와 ${M.STOPS1[1]} s에서 0입니다. 질점이 멈췄다가 되돌아갑니다. 그래서 6 s 동안의 <b>변위</b> ${tex.inline(String.raw`s(6) - s(0) = ${n(M.DISP1)}\text{ m}`)}는 <b>이동 거리</b>와 같지 않습니다. 이동 거리는 각 구간을 부호 없이 더한 값입니다.</p>
      <div class="eq">${tex(String.raw`|${n(M.s1(1))} - 0| + |${n(M.s1(5))} - ${n(M.s1(1))}| + |${n(M.s1(6))} - (${n(M.s1(5))})| = ${n(M.DIST1)}\text{ m}`)}</div>
      <p>속도와 가속도의 부호가 같을 필요는 없습니다. 1 &lt; <i>t</i> &lt; 3 s에서는 <i>v</i> &lt; 0이고 <i>a</i> &lt; 0이므로 질점은 −<i>s</i> 방향으로 움직이며 빨라집니다. 3 &lt; <i>t</i> &lt; 5 s에서는 <i>v</i> &lt; 0인데 <i>a</i> &gt; 0이므로 느려집니다.</p>
    `,
    cam: cam('rect', 22, { az: -4, dy: 0.6 }), lit: 'rV', look: {}, scene: 'rect',
    fig: "한 질점의 s, v, a",
  },
  {
    kicker: '1.2', title: "등가속도", sub: "세 개의 식, 하나의 정지 거리",
    body: `
      <p class="lede"><i>a</i>가 상수 <i>a</i><sub>c</sub>일 때, 세 관계식은 <i>t</i> = 0에서 <i>s</i> = <i>s</i>₀, <i>v</i> = <i>v</i>₀로부터 닫힌 형태로 적분됩니다.</p>
      <div class="eq">${tex(String.raw`\begin{gathered} v = v_0 + a_c t \\ s = s_0 + v_0 t + \tfrac12 a_c t^2 \\ v^2 = v_0^2 + 2a_c(s - s_0) \end{gathered}`)}</div>
      <p>세 번째 식은 ${tex.inline(String.raw`v\,dv = a_c\,ds`)}에서 나오며 시간이 전혀 필요 없습니다. 이 식들은 <i>a</i>가 일정한 동안에만 성립합니다. 지면 근처의 중력, 일정한 제동 같은 경우입니다. 스프링, 항력, 로켓에는 맞지 않습니다.</p>
      <p>${M.BRAKE.v0} m/s로 달리는 자동차가 일정한 ${-M.BRAKE.a} m/s²로 제동합니다. <i>v</i> = 0으로 놓으면</p>
      <div class="eq">${tex(String.raw`t = \frac{v_0}{|a_c|} = \frac{${M.BRAKE.v0}}{${-M.BRAKE.a}} = ${n(M.T_STOP)}\text{ s} \qquad s - s_0 = \frac{v_0^2}{2|a_c|} = \frac{${M.BRAKE.v0 ** 2}}{${-2 * M.BRAKE.a}} = ${n(M.S_STOP)}\text{ m}`)}</div>
      <p><i>v</i> 대 <i>s</i> 그래프는 옆으로 누운 포물선입니다. 자동차는 ${g(M.S_HALF, 1)} m를 간 뒤에야, 즉 4분의 3 지점에서 속력이 절반으로 줄어듭니다. 운동 에너지는 <i>v</i>²에 비례하므로, 속력의 첫 절반을 줄이는 데 정지 거리의 4분의 3이 듭니다. 속력이 두 배가 되면 정지 거리는 네 배가 됩니다.</p>
    `,
    cam: cam('brake', 21.5, { az: 6 }), lit: 'bCurve', look: {}, scene: 'brake',
    fig: "제동: v–s",
  },
  {
    kicker: '1.3', title: "그래프로 보는 운동", sub: "기울기와 넓이",
    body: `
      <p class="lede">운동이 단계적으로 바뀔 때(가속, 순항, 제동)는 하나의 식으로 기술할 수 없습니다. 그래프가 그 일을 합니다. 읽는 법은 두 가지입니다.</p>
      <ul>
        <li><i>s</i>–<i>t</i> 그래프의 <b>기울기</b>는 <i>v</i>이고, <i>v</i>–<i>t</i> 그래프의 기울기는 <i>a</i>입니다.</li>
        <li><i>a</i>–<i>t</i> 그래프 아래의 <b>넓이</b>는 <i>v</i>의 변화량이고, <i>v</i>–<i>t</i> 그래프 아래의 넓이는 <i>s</i>의 변화량입니다.</li>
      </ul>
      <p>여기서 열차는 10 s 만에 20 m/s에 도달하고, 20 s 동안 유지한 뒤 5 s 만에 멈춥니다. 가속도는 세 기울기인 2, 0, −4 m/s²입니다. 이동 거리는 <i>v</i> 아래의 넓이이며 삼각형, 직사각형, 삼각형입니다.</p>
      <div class="eq">${tex(String.raw`\Delta s = \tfrac12(10)(20) + (20)(20) + \tfrac12(5)(20) = 100 + 400 + 50 = ${n(M.S_ER)}\text{ m}`)}</div>
      <p>아래에서는 그 넓이가 <i>s</i>(<i>t</i>)로 쌓여 가는 모습을 그렸습니다. <i>v</i>가 오르는 곳에서 <i>s</i>는 위로 휘고(포물선), <i>v</i>가 일정한 곳에서 <i>s</i>는 직선이며, 제동 구간에서는 아래로 꺾이면서 기울기인 속력이 0이 되는 ${g(M.S_ER)} m에서 평평해집니다.</p>
      <p>같은 읽기가 반대로도 통합니다. <i>a</i>–<i>s</i> 그래프는 ${tex.inline(String.raw`\tfrac12(v_2^2 - v_1^2) = \int a\,ds`)}를 통해 <i>v</i>를 줍니다. 그 아래의 넓이는 <i>v</i>² 변화량의 절반입니다.</p>
    `,
    cam: cam('erratic', 20, { az: 0, dy: 0 }), lit: 'eArea', look: {}, scene: 'erratic',
    fig: "v 아래의 넓이가 s이다",
  },
  {
    kicker: '1.4', title: "곡선운동: x와 y", sub: "두 개의 직선운동 문제를 동시에",
    body: `
      <p class="lede">평면에서 ${tex.inline(String.raw`\mathbf r = x\,\mathbf i + y\,\mathbf j`)}이고, <b>i</b>와 <b>j</b>는 변하지 않으므로 각 성분을 따로 미분합니다. ${tex.inline(String.raw`v_x = \dot x,\ a_x = \ddot x`)}이며 <i>y</i>도 마찬가지입니다. 곡선 운동이 같은 시계를 공유하는 두 개의 직선운동이 됩니다.</p>
      <p>포물체가 대표적인 경우입니다. 공기를 무시하면 ${tex.inline(String.raw`a_x = 0`)}이고 ${tex.inline(String.raw`a_y = -g`)}입니다. 공이 평지에서 수평 위쪽 ${M.PROJ.deg}° 방향으로 ${M.PROJ.v0} m/s로 떠납니다.</p>
      <div class="eq">${tex(String.raw`v_{x} = ${M.PROJ.v0}\cos ${M.PROJ.deg}^\circ = ${n(M.VX0, 2)}\text{ m/s} \qquad v_{y0} = ${M.PROJ.v0}\sin ${M.PROJ.deg}^\circ = ${n(M.VY0, 2)}\text{ m/s}`)}</div>
      <p>연직 방향은 등가속도 문제입니다. 공은 <i>y</i> = 0으로 다시 돌아올 때까지 공중에 있으며 ${tex.inline(String.raw`t = 2v_{y0}/g = ${n(M.T_FLIGHT, 3)}\text{ s}`)}이고, ${tex.inline(String.raw`h = v_{y0}^2/2g = ${n(M.H_MAX, 2)}\text{ m}`)}까지 올라갑니다. 수평 방향은 등속이므로 다음 거리에 떨어집니다.</p>
      <div class="eq">${tex(String.raw`R = v_x\,t = ${n(M.VX0, 2)}(${n(M.T_FLIGHT, 3)}) = ${n(M.RANGE, 1)}\text{ m}`)}</div>
      <p>떨어진 곳까지입니다. <i>t</i>를 소거하면 경로 ${tex.inline(String.raw`y = x\tan\theta_0 - \dfrac{g x^2}{2 v_0^2\cos^2\theta_0}`)}이 나오며 포물선입니다. 꼭대기에서 <i>v<sub>y</sub></i> = 0이지만 속력은 0이 아닙니다. 속력은 <i>v<sub>x</sub></i>, ${g(M.VX0, 2)} m/s이며 가속도는 여전히 연직 아래로 <i>g</i>입니다.</p>
    `,
    cam: cam('proj', 21, { az: 5 }), lit: 'pVel', look: {}, scene: 'proj',
    fig: "x와 y로 본 포물체",
  },
  {
    kicker: '1.5', title: "법선 및 접선 성분", sub: "경로 방향과 그 중심 방향",
    body: `
      <p class="lede">경로를 알고 있을 때(도로, 트랙)는 경로를 따라 재는 것이 가장 간단한 경우가 많습니다. <b>u</b><sub>t</sub>는 질점이 진행하는 방향, <b>u</b><sub>n</sub>은 곡률 중심 방향을 가리키게 합니다. 그러면</p>
      <div class="eq">${tex(String.raw`\mathbf v = v\,\mathbf u_t \qquad \mathbf a = \dot v\,\mathbf u_t + \frac{v^2}{\rho}\,\mathbf u_n`)}</div>
      <p>여기서 ρ는 그 지점에서 경로의 <b>곡률반지름</b>입니다. 두 성분은 하는 일이 다릅니다. <i>a<sub>t</sub></i> = <i>dv</i>/<i>dt</i>는 속력을 바꾸고, <i>a<sub>n</sub></i> = <i>v</i>²/ρ는 방향을 바꿉니다. 직선 도로에서는 ρ가 무한대여서 <i>a<sub>n</sub></i> = 0이고, 속력이 일정하면 <i>a<sub>t</sub></i> = 0이지만 곡선을 도는 질점은 여전히 가속합니다.</p>
      <p>반지름 ${M.NT.rho} m의 커브에서 자동차가 ${M.NT.v} m/s로 달리며 ${M.NT.at} m/s²로 속력이 붙고 있습니다.</p>
      <div class="eq">${tex(String.raw`a_n = \frac{v^2}{\rho} = \frac{${M.NT.v}^2}{${M.NT.rho}} = ${n(M.AN)}\text{ m/s}^2 \qquad a = \sqrt{${M.NT.at}^2 + ${n(M.AN)}^2} = ${n(M.A_NT, 2)}\text{ m/s}^2`)}</div>
      <p><i>y</i>(<i>x</i>)로 주어진 경로의 곡률반지름은</p>
      <div class="eq">${tex(String.raw`\rho = \frac{\left[1 + (dy/dx)^2\right]^{3/2}}{\left|d^2y/dx^2\right|}`)}</div>
      <p>그림에서 자동차는 한 바퀴의 절반 동안 빨라지고 나머지 절반 동안 느려집니다. <i>a<sub>t</sub></i>의 방향이 뒤집히는 동안 <i>a<sub>n</sub></i>은 항상 안쪽을 향하고, 자동차가 가장 빠른 곳에서 가장 길다는 것을 보세요.</p>
    `,
    cam: cam('nt', 16.5, { az: -6 }), lit: 'nA', look: {}, scene: 'nt',
    fig: "aₜ는 속력을, aₙ은 방향을 바꾼다",
  },
  {
    kicker: '1.6', title: "극좌표", sub: "중심에서 바깥쪽과 그 둘레 방향",
    body: `
      <p class="lede">질점의 위치를 한 점으로부터의 거리 <i>r</i>과 각도 θ로 나타낼 때(레이더, 회전하는 암, 행성), 바깥쪽을 향하는 <b>u</b><sub>r</sub>과 그에 직각이며 θ가 증가하는 방향인 <b>u</b><sub>θ</sub>를 씁니다. 둘 다 θ가 변할 때 함께 회전하며, 그 회전이 항을 추가합니다.</p>
      <div class="eq">${tex(String.raw`\begin{gathered} \mathbf v = \dot r\,\mathbf u_r + r\dot\theta\,\mathbf u_\theta \\ \mathbf a = (\ddot r - r\dot\theta^2)\,\mathbf u_r + (r\ddot\theta + 2\dot r\dot\theta)\,\mathbf u_\theta \end{gathered}`)}</div>
      <p>${tex.inline(String.raw`-r\dot\theta^2`)}은 안쪽을 향하는 구심 성분입니다. ${tex.inline(String.raw`2\dot r\dot\theta`)}는 <b>코리올리</b> 성분입니다. 회전하는 암을 따라 바깥으로 미끄러지는 칼라는 옆으로 밀어 주어야 하는데, 바깥쪽일수록 암이 더 빨리 움직이기 때문입니다.</p>
      <p>어느 순간 칼라가 <i>r</i> = ${M.PO.r} m에서 ${M.PO.rd} m/s로 바깥으로 미끄러지며 ${M.PO.rdd} m/s²로 빨라지고, 암은 일정하게 ${M.PO.thd} rad/s로 회전하고 있습니다.</p>
      <div class="eq">${tex(String.raw`\begin{gathered} v_r = ${n(M.VR)},\ v_\theta = (${M.PO.r})(${M.PO.thd}) = ${n(M.VTH)} \text{ m/s} \\ a_r = ${M.PO.rdd} - (${M.PO.r})(${M.PO.thd})^2 = ${n(M.AR)}\text{ m/s}^2 \\ a_\theta = 0 + 2(${M.PO.rd})(${M.PO.thd}) = ${n(M.ATH)}\text{ m/s}^2 \end{gathered}`)}</div>
      <p>따라서 칼라는 ${g(M.V_PO, 2)} m/s로 움직이고 ${g(M.A_PO, 2)} m/s²로 가속하는데, 암을 따라 바깥쪽으로 빨라지고 있음에도 대부분 안쪽 방향입니다.</p>
    `,
    cam: cam('polar', 15.5, { az: 5 }), lit: 'cAcc', look: {}, scene: 'polar',
    fig: "회전하는 암 위의 칼라",
  },
  {
    kicker: '1.7', title: "종속 운동", sub: "하나의 줄, 두 개의 블록",
    body: `
      <p class="lede">늘어나지 않는 줄로 연결된 질점들은 자유롭게 움직일 수 없습니다. 줄의 길이가 위치들 사이의 관계를 고정하기 때문입니다. 각 위치를 고정된 기준에서 재고, 줄의 구간들을 더한 다음 합을 상수와 같다고 놓습니다.</p>
      <p>여기서 줄은 천장에 묶여 내려와 블록 B를 단 도르래를 돌아 올라가 고정 도르래를 넘은 다음 블록 A까지 내려갑니다. <i>s<sub>A</sub></i>와 <i>s<sub>B</sub></i>를 천장에서 아래로 재면, 두 가닥이 B에 걸리고 한 가닥이 A에 걸립니다.</p>
      <div class="eq">${tex(String.raw`\begin{gathered} 2s_B + s_A = L \\ 2v_B + v_A = 0 \qquad 2a_B + a_A = 0 \end{gathered}`)}</div>
      <p>도르래에 감긴 줄의 길이는 일정하므로 미분하면 사라집니다. A를 ${M.PU.vA} m/s로 아래로 당기면 ${tex.inline(String.raw`v_B = -v_A/2 = ${n(M.VB)}\text{ m/s}`)}이며, B는 ${g(-M.VB)} m/s로 올라갑니다. B가 올라가는 거리는 절반인데, 1 m 올라갈 때마다 두 가닥에서 줄을 끌어오기 때문입니다.</p>
      <p>이 방법은 어떤 장치에도 통합니다. 줄마다 식이 하나이고, 필요한 만큼의 줄을 씁니다. <i>n</i>가닥의 도르래에 매달린 블록은 자유단보다 1/<i>n</i>의 속력으로 움직이며, 그래서 호이스트는 거리를 힘과 맞바꿉니다.</p>
    `,
    cam: cam('pulley', 15, { az: -5 }), lit: 'dCord', look: {}, scene: 'pulley',
    fig: "2s_B + s_A = L",
  },
  {
    kicker: '1.8', title: "상대운동", sub: "움직이는 관측자가 보는 것",
    body: `
      <p class="lede">A에서 본 B의 위치는 ${tex.inline(String.raw`\mathbf r_{B/A} = \mathbf r_B - \mathbf r_A`)}입니다. 회전하지 않고 움직이는 관측자에 대해 미분하면</p>
      <div class="eq">${tex(String.raw`\begin{gathered} \mathbf v_B = \mathbf v_A + \mathbf v_{B/A} \\ \mathbf a_B = \mathbf a_A + \mathbf a_{B/A} \end{gathered}`)}</div>
      <p>자동차 A는 ${M.REL.vA[0]} m/s로 동쪽으로, 자동차 B는 ${M.REL.vB[1]} m/s로 북쪽으로 달립니다. A에 탄 승객이 본 B의 속도는</p>
      <div class="eq">${tex(String.raw`\begin{gathered} \mathbf v_{B/A} = \mathbf v_B - \mathbf v_A = \langle ${M.VBA[0]}, ${M.VBA[1]} \rangle\text{ m/s} \\ |\mathbf v_{B/A}| = \sqrt{${-M.VBA[0]}^2 + ${M.VBA[1]}^2} = ${n(M.VBA_MAG)}\text{ m/s} \end{gathered}`)}</div>
      <p>서쪽에서 북쪽으로 ${tex.inline(String.raw`\tan^{-1}(${M.VBA[1]}/${-M.VBA[0]}) = ${n(M.VBA_DEG, 1)}^\circ`)} 방향입니다. 승객에게는 B가 ${g(M.VBA_MAG)} m/s로 뒤쪽과 옆쪽으로 미끄러지는 것으로 보이지만, 어느 차도 그렇게 빠르지는 않습니다.</p>
      <p>오른쪽의 벡터 삼각형은 이 식을 그린 것입니다. <b>v</b><sub>A</sub>의 끝에 <b>v</b><sub>B/A</sub>의 시작을 이으면 <b>v</b><sub>B</sub>가 됩니다. 움직이는 자동차 창문의 빗줄기, 바람 속을 나는 비행기, 해류를 건너는 배는 모두 같은 삼각형입니다. 관측자가 <i>회전</i>도 하면(회전하는 플랫폼) 추가 항이 생기며, 5장에서 강체에 대해 다룹니다.</p>
    `,
    cam: cam('rel', 22, { az: 4, dx: 0.9 }), lit: 'lTri', look: {}, scene: 'rel',
    fig: "v_B = v_A + v_B/A",
  },
];

const P = (scene, s) => M.phase(scene, s);
export const PLATES = {
  oPath: { text: "타원 x = 4 cos θ, y = 2.2 sin θ, θ는 일정한 비율로 증가한다.", facts: () => [['half-widths', `${M.OPEN.a} and ${M.OPEN.b}`]] },
  oParticle: { text: "질점. 위치 벡터는 중심에서 질점까지 이어진다.", facts: s => { const [x, y] = M.opos(2 * Math.PI * P('open', s)); return [['x', g(x, 2)], ['y', g(y, 2)]]; } },
  oVel: { text: "속도는 모든 지점에서 경로에 접한다: 질점은 향하는 방향으로 간다.", facts: s => { const v = M.ovel(2 * Math.PI * P('open', s)); return [["속력 (θ̇ 단위당)", g(Math.hypot(...v), 2)]]; } },
  oAcc: { text: "가속도는 중심을 향한다. 속도 방향의 성분은 속력을 바꾸고, 그에 수직인 성분은 질점의 방향을 튼다.", facts: s => { const th = 2 * Math.PI * P('open', s), v = M.ovel(th), a = M.oacc(th), along = (v[0] * a[0] + v[1] * a[1]) / Math.hypot(...v); return [["경로를 따라", g(along, 2)], [along > 1e-3 ? "빨라지고 있다" : along < -1e-3 ? "느려지고 있다" : 'steady', '']]; } },
  rParticle: { text: "직선 위의 질점. 파란 화살표가 속도이며, t = 1 s와 5 s에서 방향이 바뀐다.", facts: s => { const t = M.t1(P('rect', s)); return [['t', `${g(t, 2)} s`], ['s', `${g(M.s1(t), 2)} m`], ['v', `${g(M.v1(t), 2)} m/s`]]; } },
  rS: { text: "s(t) = t³ − 9t² + 15t. 최고점은 t = 1 s, 최저점은 t = 5 s이다.", facts: () => [['s(1)', `${g(M.s1(1))} m`], ['s(5)', `${g(M.s1(5))} m`], ['s(6)', `${g(M.s1(6))} m`]] },
  rV: { text: "v(t) = 3t² − 18t + 15, s의 기울기. 그 영점이 질점이 방향을 바꾸는 곳이다.", facts: s => { const t = M.t1(P('rect', s)); return [['v', `${g(M.v1(t), 2)} m/s`], ["거리, 0~6 s", `${M.DIST1} m`]]; } },
  rA: { text: "a(t) = 6t − 18, v의 기울기. t = 3 s 전에는 음, 후에는 양이다.", facts: s => { const t = M.t1(P('rect', s)); return [['a', `${g(M.a1(t), 2)} m/s²`]]; } },
  bCar: { text: `${M.BRAKE.v0} m/s에서 일정하게 ${-M.BRAKE.a} m/s²로 제동하는 자동차.`, facts: s => { const t = M.tb(P('brake', s)); return [['t', `${g(Math.min(t, M.T_STOP), 2)} s`], ['v', `${g(M.bv(t), 2)} m/s`], ['s', `${g(M.bs(t), 1)} m`]]; } },
  bCurve: { text: "거리 대 속력: v = √(v₀² + 2as). 끝에서 가파르다: 마지막 몇 미터에서 속력이 가장 많이 줄어든다.", facts: () => [["s = 31.25 m에서의 v", `${g(M.vOfS(M.S_STOP / 2), 2)} m/s`], ["v가 절반이 되는 지점", `${g(M.S_HALF, 2)} m`]] },
  bStop: { text: "자동차가 멈추는 곳: v₀²/(2|a|).", facts: () => [['distance', `${M.S_STOP} m`], ['time', `${M.T_STOP} s`]] },
  eV: { text: "세 개의 직선 구간으로 이루어진 속도. 각 기울기가 가속도이다.", facts: () => [["0–10 s", "2 m/s²"], ["10–30 s", '0'], ["30–35 s", "−4 m/s²"]] },
  eArea: { text: "0에서 t까지 v 아래의 넓이는 열차가 간 거리이다.", facts: s => { const t = M.te(P('erratic', s)); return [['t', `${g(t, 1)} s`], ['area', `${g(M.se(t), 1)} m`]]; } },
  eS: { text: "넓이로 쌓아 만든 s(t). 각 순간의 기울기는 v이다.", facts: () => [['total', `${M.S_ER} m`]] },
  pPath: { text: "공기 저항이 없을 때 공이 따라가는 포물선.", facts: () => [["비행 시간", `${g(M.T_FLIGHT, 3)} s`], ['range', `${g(M.RANGE, 2)} m`], ['top', `${g(M.H_MAX, 3)} m`]] },
  pBall: { text: `${M.PROJ.v0} m/s, ${M.PROJ.deg}°로 평지에서 발사된 공.`, facts: s => { const t = M.tp(P('proj', s)); return [['t', `${g(t, 2)} s`], ['x', `${g(M.px(t), 2)} m`], ['y', `${g(M.py(t), 2)} m`]]; } },
  pVel: { text: "속도와 그 성분. vₓ는 일정하고, v_y는 꼭대기에서 0으로 줄었다가 이후 아래로 커진다.", facts: s => { const t = M.tp(P('proj', s)); return [['vₓ', `${g(M.VX0, 2)} m/s`], ['v_y', `${g(M.pvy(t), 2)} m/s`]]; } },
  pAcc: { text: "중력: 유일한 가속도이며 비행 중 모든 지점에서 같다.", facts: () => [['g', `${M.G} m/s²`]] },
  nPath: { text: "원형 도로: 곡률반지름이 어디서나 같다.", facts: () => [['ρ', `${M.NT_R} m`]] },
  nCar: { text: `한 바퀴를 평균 ${M.NT_LAP} s에 도는 자동차. 한 바퀴 중 한쪽이 다른 쪽보다 빠르다.`, facts: s => { const u = P('nt', s); return [['speed', `${g(M.ntV(u), 2)} m/s`]]; } },
  nVel: { text: "uₜ, 진행 방향의 속도.", facts: s => [['v', `${g(M.ntV(P('nt', s)), 2)} m/s`]] },
  nAt: { text: "aₜ = dv/dt, 경로 방향: 자동차가 빨라지는 동안은 앞쪽, 느려지는 동안은 뒤쪽.", facts: s => [['aₜ', `${g(M.ntAt(P('nt', s)), 2)} m/s²`]] },
  nAn: { text: "aₙ = v²/ρ, 중심 방향. 속력이 일정해도 곡선에서는 결코 사라지지 않는다.", facts: s => [['aₙ', `${g(M.ntAn(P('nt', s)), 2)} m/s²`]] },
  nA: { text: "전체 가속도: 두 성분의 합. 곡선 안쪽을 향하며 반지름보다 앞이나 뒤에 놓인다.", facts: s => { const u = P('nt', s); return [['a', `${g(Math.hypot(M.ntAt(u), M.ntAn(u)), 2)} m/s²`]]; } },
  cArm: { text: `암은 O를 중심으로 일정한 비율로 ${M.PO_RUN} s마다 한 바퀴 돈다.`, facts: s => [['θ̇', `${g(M.poRates(P('polar', s)).thd, 3)} rad/s`]] },
  cCollar: { text: "칼라는 회전하는 동안 암을 따라 안팎으로 미끄러진다.", facts: s => { const q = M.poRates(P('polar', s)); return [['r', `${g(q.r, 2)} m`], ['ṙ', `${g(q.rd, 2)} m/s`]]; } },
  cVel: { text: "반지름 방향 성분 ṙ (암 방향)과 횡방향 성분 rθ̇ (암에 수직).", facts: s => { const q = M.poRates(P('polar', s)); return [['v_r', `${g(q.vr, 2)} m/s`], ['v_θ', `${g(q.vth, 2)} m/s`]]; } },
  cAcc: { text: "a_r = r̈ − rθ̇², a_θ = rθ̈ + 2ṙθ̇. 2ṙθ̇ 항이 코리올리 가속도이다.", facts: s => { const q = M.poRates(P('polar', s)); return [['a_r', `${g(q.ar, 2)} m/s²`], ['a_θ', `${g(q.ath, 2)} m/s²`]]; } },
  dFixed: { text: "고정 도르래는 줄의 방향만 모퉁이에서 바꾼다.", facts: () => [] },
  dCord: { text: "줄. 길이가 고정되어 있으므로 A와 B의 위치가 묶여 있다: 2s_B + s_A = L.", facts: () => [['v_B', "−v_A / 2"]] },
  dB: { text: "블록 B는 두 가닥에 매달려 있다. A의 절반 속력으로 반대 방향으로 움직인다.", facts: () => [["v_A = 2 m/s 아래 방향일 때", `B가 ${g(-M.VB)} m/s로 올라감`]] },
  dA: { text: "줄의 자유단에 있는 블록 A.", facts: s => [["A의 이동", `아래로 ${g(M.puA(P('pulley', s)), 2)} m`], ["B의 이동", `아래로 ${g(-M.puB(P('pulley', s)), 2)} m`]] },
  lRoads: { text: "직각으로 만나는 두 도로. 두 자동차가 같은 순간에 교차로를 지난다.", facts: () => [] },
  lA: { text: "동쪽으로 달리는 자동차 A.", facts: () => [['v_A', `동쪽으로 ${M.REL.vA[0]} m/s`]] },
  lB: { text: "북쪽으로 달리는 자동차 B.", facts: () => [['v_B', `북쪽으로 ${M.REL.vB[1]} m/s`]] },
  lTri: { text: "식 v_B = v_A + v_B/A를 끝과 시작을 이어 그린 것.", facts: () => [['v_B/A', `⟨${g(M.VBA[0])}, ${g(M.VBA[1])}⟩ m/s`]] },
  lSeen: { text: "A에 탄 승객이 본 B의 속도: 뒤쪽(서쪽)과 북쪽.", facts: () => [['speed', `${M.VBA_MAG} m/s`], ['direction', `서쪽에서 북쪽으로 ${g(M.VBA_DEG, 1)}°`]] },
};
export const PRACTICE = {};   // the paid questions are in problems/particlemotion.mjs
