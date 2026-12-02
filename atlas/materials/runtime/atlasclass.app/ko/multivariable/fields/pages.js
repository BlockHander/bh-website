// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { AT } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 2) => (x < -0.5 * 10 ** -n ? '−' : '') + Math.abs(x).toFixed(n);
const rows = (head, list) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${list.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
// a camera on scene k, looking at math point (x, y, z): world X = x, Y = z, Z = −y
const cam = (k, [x, y, z], az = 135, el = 24, dist = 16) => ({ target: [AT[k][0] + x, z, -y], az, el, dist });

export const PAGES = [
  {
    kicker: "6단원", title: "벡터장과 선적분", sub: "모든 점의 화살표, 그리고 그 사이를 지나가며 한 일",
    body: `
      <p class="lede">바람, 강의 흐름, 중력, 전기장: 모두 공간의 <b>모든 점에 화살표 하나</b>를 놓습니다. 이렇게 하는 함수를 <b>벡터장</b>이라고 합니다.</p>
      <p>그림은 가장 간단한 장 중 하나인 <b>F</b> = ⟨−<i>y</i>, <i>x</i>⟩를 보여 줍니다. 빨간 입자는 각자 있는 곳의 화살표를 따라 움직이므로, 장이 입자들을 원을 그리며 나릅니다.</p>
      <p>이 장에서는 경로를 따라 장을 더합니다. <b>선적분</b>은 곡선을 따라 움직이는 물체에 힘이 한 일을 재는 값입니다. 어떤 장, 곧 <b>보존장</b>은 경로의 시작점과 끝점만 중요합니다. <b>그린 정리</b>는 닫힌 곡선을 도는 선적분을 그 안쪽 영역에 대한 이중적분으로 바꿔 줍니다.</p>`,
    cam: cam('field', [0, 0, 0], 150, 50, 15), lit: 'fFlow', look: {}, scene: 'field',
    fig: "F = ⟨−y, x⟩에 실려 가는 입자",
  },
  {
    kicker: '6.1', title: "벡터장", sub: "점마다 화살표 하나",
    body: `
      <p class="lede">평면의 <b>벡터장</b>은 각 점에 벡터 하나를 대응시킵니다.</p>
      <div class="eq">${tex(String.raw`\mathbf F(x, y) = \langle P(x, y),\ Q(x, y)\rangle`)}</div>
      <p>그리려면 점의 격자를 잡고 각 점에 <b>F</b>를 그립니다. 화살표끼리 겹치지 않게 줄여서 그립니다. 여기서는 <b>F</b> = ⟨−<i>y</i>, <i>x</i>⟩입니다. (1, 0)에서는 ⟨0, 1⟩로 곧장 위쪽이고, (0, 2)에서는 ⟨−2, 0⟩으로 왼쪽입니다.</p>
      <p>두 가지 사실이 눈에 보입니다. ⟨−<i>y</i>, <i>x</i>⟩ · ⟨<i>x</i>, <i>y</i>⟩ = 0이므로 모든 화살표는 <b>원점에서 그은 직선에 수직</b>입니다. 또 |<b>F</b>| = √(<i>x</i>² + <i>y</i>²)이므로 원점에서 멀수록 화살표가 길어집니다.</p>
      <p><b>흐름선</b>은 속도가 늘 장과 같은 경로입니다. <b>r</b>′(<i>t</i>) = <b>F</b>(<b>r</b>(<i>t</i>)). 이 장의 흐름선은 원이며, 한 바퀴를 도는 데 2π초가 걸립니다.</p>
      <p><b>기울기장</b>은 어떤 함수 <i>f</i>에 대한 ∇<i>f</i>입니다. 4장의 기울기 화살표와 같습니다. 뉴턴의 중력 <b>F</b> = −<i>GMm</i> <b>r</b>/|<b>r</b>|³도 기울기장이며, 질량을 향하고 1/<i>r</i>²로 약해집니다.</p>`,
    cam: cam('field', [0, 0, 0], 150, 62, 14), lit: 'fArrows', look: {}, scene: 'field',
    fig: "격자 위의 F = ⟨−y, x⟩",
  },
  {
    kicker: '6.2', title: "함수의 선적분", sub: "곡선을 따라 f를 더하기",
    body: `
      <p class="lede">곡선 <i>C</i>를 따라 함수 <i>f</i>를 더하려면, 곡선을 길이 Δ<i>s</i>의 짧은 조각으로 자르고, 각 조각에 그곳의 <i>f</i> 값을 곱해 합합니다. 극한을 취하면, <i>C</i>를 <i>a</i> ≤ <i>t</i> ≤ <i>b</i>에서 <b>r</b>(<i>t</i>)로 그릴 때 다음과 같습니다.</p>
      <div class="eq">${tex(String.raw`\int_C f\,ds = \int_a^b f(\mathbf r(t))\,|\mathbf r'(t)|\,dt`)}</div>
      <p><i>f</i>가 높이라면, 이것은 <i>C</i> 위에 세운 <b>울타리의 넓이</b>입니다. <i>C</i>를 사분원 <b>r</b> = ⟨2 cos <i>t</i>, 2 sin <i>t</i>⟩, 0 ≤ <i>t</i> ≤ π/2로 하고 <i>f</i> = 1 + <i>xy</i>/2라 합시다. 그러면 |<b>r</b>′| = 2이고 <i>f</i> = 1 + sin 2<i>t</i>입니다.</p>
      <div class="eq">${tex(String.raw`\int_0^{\pi/2} (1 + \sin 2t)\,2\,dt = \pi + 2 \approx ${f(M.FENCE_AREA, 3)}`)}</div>
      <p><i>f</i> = 1이면 답은 곡선의 길이 π입니다. <i>ds</i>는 늘 양수이므로 답은 <i>C</i>를 어떻게 그리든, 어느 방향으로 그리든 달라지지 않습니다.</p>
      <p><i>ds</i> 대신 <i>dx</i>에 대해 적분하면 달라집니다. 여기서 <i>dx</i> = −2 sin <i>t dt</i>이므로 ∫<sub><i>C</i></sub> <i>f dx</i> = −10/3입니다. 이 적분은 방향이 바뀌면 부호가 바뀝니다.</p>`,
    cam: cam('scalar', [1.1, 1.1, 0.8], 135, 22, 14), lit: 'sFence', look: {}, scene: 'scalar',
    fig: "∫ f ds는 울타리의 넓이",
  },
  {
    kicker: '6.3', title: "장의 일과 선적분", sub: "경로를 따른 F의 성분",
    body: `
      <p class="lede">힘 <b>F</b>가 물체를 <i>C</i>를 따라 움직이면 일을 합니다. <b>F</b> 중에서 경로를 따르는 성분 <b>F</b> · <b>T</b>만 셉니다. 여기서 <b>T</b>는 단위 접선벡터입니다.</p>
      <div class="eq">${tex(String.raw`W = \int_C \mathbf F\cdot d\mathbf r = \int_a^b \mathbf F(\mathbf r(t))\cdot \mathbf r'(t)\,dt`)}</div>
      <p>이것을 ∫<sub><i>C</i></sub> <i>P dx</i> + <i>Q dy</i>로도 씁니다. <b>F</b> = ⟨−<i>y</i>, <i>x</i>⟩를 (2, 0)에서 (0, 2)까지 두 가지 방법으로 계산해 봅시다.</p>
      <p><b>호</b> ⟨2 cos <i>t</i>, 2 sin <i>t</i>⟩: <b>F</b> · <b>r</b>′ = 4 sin² <i>t</i> + 4 cos² <i>t</i> = 4이므로 <i>W</i> = 4 · π/2 = 2π ≈ ${f(M.WORK_ARC, 3)}.</p>
      <p><b>직선</b> ⟨2 − 2<i>t</i>, 2<i>t</i>⟩, 0 ≤ <i>t</i> ≤ 1: <b>F</b> · <b>r</b>′ = 4<i>t</i> + (4 − 4<i>t</i>) = 4이므로 <i>W</i> = ${f(M.WORK_SEG, 0)}.</p>
      <p>끝점은 같지만 일은 다릅니다. 호에서는 <b>F</b>가 경로 방향을 곧바로 가리킵니다. 직선에서는 그 일부만 경로를 따릅니다. 경로를 거꾸로 돌면 일의 부호가 바뀝니다.</p>`,
    cam: cam('work', [1.1, 1.1, 0], 150, 55, 13), lit: 'wArc', look: {}, scene: 'work',
    fig: "호에서는 2π, 직선에서는 4",
  },
  {
    kicker: '6.4', title: "보존장", sub: "양 끝점만 중요하다",
    body: `
      <p class="lede">어떤 함수 φ, 곧 <b>퍼텐셜</b>에 대해 <b>F</b> = ∇φ이면 <b>F</b>는 <b>보존장</b>입니다. <b>선적분의 기본 정리</b>는 다음과 같이 말합니다.</p>
      <div class="eq">${tex(String.raw`\int_C \nabla\varphi\cdot d\mathbf r = \varphi(\text{end}) - \varphi(\text{start})`)}</div>
      <p>따라서 같은 두 끝점 사이의 <i>모든</i> 경로에서 일이 같고, 어떤 닫힌 곡선을 한 바퀴 돌아도 일은 0입니다.</p>
      <p><b>F</b> = ⟨<i>y</i>, <i>x</i>⟩는 ∇(<i>xy</i>)입니다. (0, 0)에서 (2, 1)까지 어느 경로로 가든 φ(2, 1) − φ(0, 0) = 2입니다.</p>
      ${rows(['path', 'work'], M.PATHS.map((p, i) => [p.name, f(M.WORKS[i], 3)]))}
      <p><b>판정법.</b> ⟨<i>P</i>, <i>Q</i>⟩ = ∇φ이면 <i>P<sub>y</sub></i> = φ<sub><i>xy</i></sub> = <i>Q<sub>x</sub></i>입니다. 구멍이 없는 열린 영역에서는 ∂<i>P</i>/∂<i>y</i> = ∂<i>Q</i>/∂<i>x</i>이기만 해도 충분합니다. ⟨<i>y</i>, <i>x</i>⟩에서는 둘 다 1입니다. 소용돌이 ⟨−<i>y</i>, <i>x</i>⟩에서는 −1과 1이고, 그래서 6.3에서 답이 두 개 나왔습니다.</p>
      <p>φ를 찾으려면 <i>P</i>를 <i>x</i>에 대해 적분합니다. ∫ <i>y dx</i> = <i>xy</i> + <i>g</i>(<i>y</i>). 그러면 φ<sub><i>y</i></sub> = <i>x</i> + <i>g</i>′(<i>y</i>)가 <i>Q</i> = <i>x</i>와 같아야 하므로 <i>g</i>는 상수입니다.</p>`,
    cam: cam('cons', [1.1, 0.8, 1.1], 40, 24, 14), lit: 'cPaths', look: {}, scene: 'cons',
    fig: "세 경로, 같은 높이만큼 오르기",
  },
  {
    kicker: '6.5', title: "그린 정리", sub: "안쪽의 회전에서 가장자리로",
    body: `
      <p class="lede"><i>C</i>를 영역 <i>D</i>를 둘러싸는 단순 닫힌 곡선이며 <b>반시계 방향</b>으로 그린 것이라 합시다. 그러면</p>
      <div class="eq">${tex(String.raw`\oint_C P\,dx + Q\,dy = \iint_D \left(\frac{\partial Q}{\partial x} - \frac{\partial P}{\partial y}\right) dA`)}</div>
      <p>피적분함수는 <b>회전(curl)</b>입니다. 각 점에 놓은 아주 작은 물레바퀴가 얼마나 빨리 돌지를 나타냅니다. 이웃한 칸의 회전은 공유하는 변에서 서로 상쇄되어, 바깥 가장자리만 남습니다.</p>
      <p>소용돌이 ⟨−<i>y</i>, <i>x</i>⟩에서는 어디서나 <i>Q<sub>x</sub></i> − <i>P<sub>y</sub></i> = 1 − (−1) = 2이고, 모든 바퀴가 초당 1라디안으로 돕니다. 반지름 2인 원판에서는</p>
      <div class="eq">${tex(String.raw`\oint_C \mathbf F\cdot d\mathbf r = 2 \cdot 4\pi = 8\pi \approx ${f(M.CIRC, 3)}`)}</div>
      <p>직접 계산해도, 원 위에서 <b>F</b> · <b>r</b>′ = 4에 2π를 곱하면 똑같이 8π입니다.</p>
      <p><b>가장자리로 구하는 넓이.</b> ½⟨−<i>y</i>, <i>x</i>⟩처럼 회전이 1인 장을 쓰면 넓이 = ½∮ <i>x dy</i> − <i>y dx</i>입니다. 타원 ⟨<i>a</i> cos <i>t</i>, <i>b</i> sin <i>t</i>⟩에서는 피적분함수가 <i>ab dt</i>이므로 넓이는 π<i>ab</i>입니다.</p>`,
    cam: cam('green', [0, 0, 0], 150, 55, 14), lit: 'gWheels', look: {}, scene: 'green',
    fig: "안쪽의 회전, 둘레의 순환",
  },
];

export const PLATES = {
  fArrows: { text: "F = ⟨−y, x⟩를 0.6 간격의 점에 원래 길이의 4분의 1로 그렸습니다. 각 화살표는 원점에서 그은 직선과 직각입니다.", facts: () => [['F(1, 0)', '⟨0, 1⟩'], ['|F|', "√(x² + y²)"]] },
  fFlow: { text: "속도 F로 움직이는 입자. 원을 그리며 초당 1라디안으로 돌므로, 가깝든 멀든 한 바퀴에 2π초가 걸립니다.", facts: s => [['time', `${f(2 * Math.PI, 2)}초 중 ${f(s.field, 1)}초`]] },
  sCurve: { text: "C: (2, 0)에서 (0, 2)까지의 사분원 ⟨2 cos t, 2 sin t⟩. 속력은 |r′| = 2입니다.", facts: () => [['length', `π ≈ ${f(Math.PI, 3)}`]] },
  sFence: { text: "C 위에 세운 높이 f = 1 + xy/2의 울타리이며, 수치 표시가 올라가는 만큼 지어집니다. 넓이는 ∫ f ds입니다.", facts: s => { const [x, y] = M.QC(s.scalar * Math.PI / 2); return [["여기서의 f", f(M.FENCE(x, y))], ["전체 넓이", `π + 2 ≈ ${f(M.FENCE_AREA, 3)}`]]; } },
  wField: { text: "참고용 소용돌이 F = ⟨−y, x⟩.", facts: () => [['curl', '2']] },
  wArc: { text: "호를 따라가면 F(파랑)는 경로와 정확히 같은 방향이며, 내내 |F| = 2입니다. 빨간 화살표 F · T는 F 전체입니다.", facts: s => [["지금까지 한 일", f(2 * Math.PI * s.work, 3)], ['total', `2π ≈ ${f(M.WORK_ARC, 3)}`]] },
  wSeg: { text: "직선을 따라가면 F(파랑)는 경로에서 기울어 있습니다. 먹색 부분 F · T = √2만 일을 합니다.", facts: s => [["지금까지 한 일", f(4 * s.work, 3)], ['total', f(M.WORK_SEG, 3)]] },
  cPhi: { text: "곡면으로 그린 퍼텐셜 φ = xy. 기울기는 ⟨y, x⟩ = F입니다.", facts: () => [['P_y', '1'], ['Q_x', '1']] },
  cPaths: { text: "(2, 1)로 가는 세 경로를 각각 φ 위로 들어 올린 모습. 경로를 따라 한 일은 들어 올린 곡선이 얼마나 오르는지입니다.", facts: () => M.PATHS.map((p, i) => [p.name, f(M.WORKS[i], 3)]) },
  cEnds: { text: "시작점과 끝점. 일 = φ(끝) − φ(시작), 어떤 경로든 같습니다.", facts: () => [["φ(0, 0)", '0'], ["φ(2, 1)", f(M.DPHI, 0)]] },
  gDisk: { text: "반지름 2인 원판 D.", facts: () => [['area', `4π ≈ ${f(M.AREA_G, 3)}`]] },
  gWheels: { text: "소용돌이 속의 물레바퀴. 각각 회전의 절반인 초당 1라디안으로 돌며, 어디서나 같습니다.", facts: () => [["Q_x − P_y", '2'], ["∬ curl dA", '8π']] },
  gEdge: { text: "반시계 방향의 가장자리. 한 바퀴 내내 F · r′ = 4이므로 순환은 4 · 2π입니다.", facts: () => [["∮ F · dr", `8π ≈ ${f(M.CIRC, 3)}`]] },
};
