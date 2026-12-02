// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 2) => (x < -0.5 * 10 ** -n ? '−' : '') + Math.abs(x).toFixed(n);
const g = (x, n = 3) => { const r = +x.toFixed(n); return (r < 0 ? '−' : '') + Math.abs(r); };   // trailing zeros dropped
const rows = (head, list) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${list.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const ang = th => ({ 0: '0', [Math.PI / 2]: 'π/2', [2 * Math.PI / 3]: '2π/3', [Math.PI]: 'π', [3 * Math.PI / 2]: '3π/2' })[th];
const WRONG_SQ = M.simpson(th => 0.5 * (M.R(th) - M.RC) ** 2, -M.THT, M.THT);   // ½∫(R − r)², the mistake

export const PAGES = [
  {
    kicker: "9장", title: "매개변수, 극좌표, 벡터", sub: "시간에 따라 그려지는 곡선",
    body: `
      <p class="lede">지금까지 곡선은 그래프, 즉 <i>x</i>의 함수인 <i>y</i>였습니다. 이 단원에서는 점이 움직이고, 그 <i>x</i>와 <i>y</i>가 각각 시간의 함수입니다.</p>
      <p>이 단원 전체는 <b>BC 전용</b>입니다. AP Calculus BC 9단원입니다.</p>
      <p>그림은 경로 <i>x</i> = <i>t</i>², <i>y</i> = <i>t</i>³ − 3<i>t</i>의 각 점을 시간 <i>t</i>만큼 종이 위로 들어 올립니다. 종이 위의 경로는 공간 곡선의 그림자이고, 그림자가 잃어버린 높이가 바로 시간입니다.</p>
      <p>이 단원에는 세 가지 언어가 나옵니다. <b>매개변수 방정식</b>(<i>t</i>로 나타낸 <i>x</i>와 <i>y</i>), <b>벡터</b>(화살표로 나타낸 위치, 속도, 가속도), <b>극좌표</b>(각 θ 방향의 거리 <i>r</i>)입니다. 질문은 기울기, 오목성, 길이, 넓이처럼 예전과 같고, 새로운 언어로 묻는 것뿐입니다.</p>`,
    cam: { target: [2, 0, 1.3], az: -40, el: 24, dist: 25 }, lit: 'lifted', look: {}, scene: 'lift',
    fig: "경로와 그 시간적 진행",
  },
  {
    kicker: '9.1', title: "매개변수 방정식", sub: "x와 y가 각각 t로 결정된다",
    body: `
      <p class="lede">방정식 쌍 <i>x</i> = <i>f</i>(<i>t</i>), <i>y</i> = <i>g</i>(<i>t</i>)는 매개변수 <i>t</i>의 값마다 점 하나를 줍니다. <i>t</i>가 변하면 점은 방향을 가지고 곡선을 그립니다. 여기서는 −2 ≤ <i>t</i> ≤ 2입니다.</p>
      <div class="eq">${tex(String.raw`x = t^2,\quad y = t^3 - 3t`)}</div>
      ${rows(["<i>t</i>", '−2', '−1', '0', '1', '2'], [["<i>x</i>", ...[-2, -1, 0, 1, 2].map(t => g(M.X(t)))], ["<i>y</i>", ...[-2, -1, 0, 1, 2].map(t => g(M.Y(t)))]])}
      <p>점은 (4, −2)에서 출발해 (1, 2)까지 올라가고, <i>t</i> = 0에서 원점을 지나, (1, −2)까지 내려갔다가 (4, 2)로 올라갑니다. 점 (3, 0)은 <i>t</i> = −√3와 <i>t</i> = √3에서 두 번 지납니다. 매개변수 곡선은 스스로 교차할 수 있지만, 함수의 그래프는 그럴 수 없습니다.</p>
      <p><b>매개변수 소거</b>: <i>y</i> = <i>t</i>(<i>t</i>² − 3)이므로 <i>y</i>² = <i>t</i>²(<i>t</i>² − 3)² = <i>x</i>(<i>x</i> − 3)²입니다. 이 식은 같은 점들을 나타내지만 방향과 시간 정보는 잃었습니다. 종이 위의 원뿔은 방향을, 들어 올린 곡선은 시간을 보여 줍니다.</p>`,
    cam: { target: [2, 0, 1.1], az: -24, el: 14, dist: 22 }, lit: 'path', look: {}, scene: 'lift',
    fig: "x = t², y = t³ − 3t",
  },
  {
    kicker: '9.2', title: "매개변수 곡선의 기울기", sub: "dy/dx = (dy/dt)/(dx/dt)",
    body: `
      <p class="lede">짧은 시간 <i>dt</i> 동안 점은 옆으로 <i>dx</i>, 위로 <i>dy</i>만큼 움직입니다. 기울기는 그 비이고, <i>dt</i>는 약분됩니다.</p>
      <div class="eq">${tex(String.raw`\frac{dy}{dx} = \frac{dy/dt}{dx/dt}, \qquad \frac{dx}{dt} \ne 0`)}</div>
      <p>이 고리에서 <i>dx</i>/<i>dt</i> = 2<i>t</i>, <i>dy</i>/<i>dt</i> = 3<i>t</i>² − 3입니다. <i>t</i> = ${M.TS}에서 점은 (${M.X(M.TS)}, ${M.Y(M.TS)})이고 <i>dx</i>/<i>dt</i> = ${M.DX(M.TS)}, <i>dy</i>/<i>dt</i> = ${M.DY(M.TS)}입니다.</p>
      <div class="eq">${tex(String.raw`\left.\frac{dy}{dx}\right|_{t=${M.TS}} = \frac{${M.DY(M.TS)}}{${M.DX(M.TS)}} = ${g(M.slope(M.TS))}`)}</div>
      <p>접선: <i>y</i> − ${M.Y(M.TS)} = ${g(M.slope(M.TS))}(<i>x</i> − ${M.X(M.TS)}). 파란 화살표는 단위 시간당 가로 변화 <i>dx</i>/<i>dt</i>와 세로 변화 <i>dy</i>/<i>dt</i>입니다.</p>
      <p><b>수평 접선</b>: <i>dy</i>/<i>dt</i> = 0이고 <i>dx</i>/<i>dt</i> ≠ 0인 <i>t</i> = ±${M.TH}, 즉 점 (1, −2)와 (1, 2)입니다. <b>수직 접선</b>: <i>dx</i>/<i>dt</i> = 0이고 <i>dy</i>/<i>dt</i> ≠ 0인 <i>t</i> = 0, 즉 원점입니다. (3, 0)에는 접선이 두 개 있으며 기울기는 ±√3 ≈ ±${f(M.slope(M.TC))}이고, 지나는 때마다 하나씩입니다.</p>`,
    cam: { target: [16.1, 0, 0], az: -8, el: 6, dist: 21 }, lit: 'sTangent', look: {}, scene: 'slope',
    fig: "단위 시간당 y의 증가량 대 x의 증가량",
  },
  {
    kicker: '9.3', title: "2계 도함수", sub: "기울기를 미분한 뒤 다시 dx/dt로 나눕니다",
    body: `
      <p class="lede"><i>d</i>²<i>y</i>/<i>dx</i>²는 <i>x</i>가 단위량만큼 변할 때 기울기가 얼마나 빨리 변하는지를 나타냅니다. 기울기를 <i>t</i>에 대해 미분한 다음, <i>dx</i>/<i>dt</i>로 한 번 더 나눕니다.</p>
      <div class="eq">${tex(String.raw`\frac{d^2y}{dx^2} = \frac{\dfrac{d}{dt}\!\left(\dfrac{dy}{dx}\right)}{dx/dt}`)}</div>
      <p>고리 곡선에서는 ${tex.inline(String.raw`\frac{dy}{dx} = \frac{3t^2 - 3}{2t} = \tfrac32 t - \tfrac32 t^{-1}`)}이고, 이를 <i>t</i>로 미분하면 ${tex.inline(String.raw`\tfrac32 + \tfrac{3}{2t^2}`)}입니다. 2<i>t</i>로 나누면 다음과 같습니다.</p>
      <div class="eq">${tex(String.raw`\frac{d^2y}{dx^2} = \frac{3(t^2+1)}{4t^3}`)}</div>
      <p><i>t</i> = ${M.TS}일 때 값은 15/32 ≈ ${f(M.d2(M.TS), 3)}이고 양수이므로 아래로 볼록입니다. 부호는 <i>t</i>의 부호와 같습니다. 빨간 쪽(<i>t</i> &gt; 0)은 위로 휘고, 파란 쪽(<i>t</i> &lt; 0)은 아래로 휩니다.</p>
      <p><b>함정</b>: (<i>d</i>²<i>y</i>/<i>dt</i>²)/(<i>d</i>²<i>x</i>/<i>dt</i>²) = 6<i>t</i>/2 = ${g(M.D2Y(M.TS) / M.D2X())} (<i>t</i> = ${M.TS}일 때)입니다. 이것은 <i>d</i>²<i>y</i>/<i>dx</i>²가 아닙니다.</p>`,
    cam: { target: [30.1, 0, 0], az: -8, el: 6, dist: 21 }, lit: 'cUp', look: {}, scene: 'concave',
    fig: "위로 볼록, 아래로 볼록",
  },
  {
    kicker: '9.4', title: "곡선의 길이", sub: "속력을 더해 나가기",
    body: `
      <p class="lede">짧은 시간 <i>dt</i> 동안 점은 ${tex.inline(String.raw`\sqrt{dx^2 + dy^2} = \sqrt{(dx/dt)^2 + (dy/dt)^2}\,dt`)}만큼 움직입니다. 이를 모두 더하면 다음과 같습니다.</p>
      <div class="eq">${tex(String.raw`L = \int_a^b \sqrt{\left(\frac{dx}{dt}\right)^2 + \left(\frac{dy}{dt}\right)^2}\,dt`)}</div>
      <p>이 식은 <i>t</i>가 <i>a</i>에서 <i>b</i>까지 변할 때 곡선이 한 번만 그려지는 경우에만 곡선의 길이를 정확히 셉니다. 고리는 −√3 ≤ <i>t</i> ≤ √3에서 한 번 그려집니다.</p>
      <div class="eq">${tex(String.raw`L = \int_{-\sqrt3}^{\sqrt3} \sqrt{4t^2 + (3t^2 - 3)^2}\,dt`)}</div>
      <p>값은 ${f(M.LOOP_L, 3)}입니다. 부정적분은 구할 수 없습니다. 대부분의 AP 곡선 길이 문제처럼 계산기로 적분해야 합니다. 빨간 현들은 이 공식이 어디서 나오는지 보여 줍니다. 현 하나의 길이는 ${tex.inline(String.raw`\sqrt{\Delta x^2 + \Delta y^2}`)}이고 ${tex.inline(String.raw`\sqrt{x'^2 + y'^2}\,\Delta t`)}에 가까우며, 현 길이의 합은 아래에서부터 곡선의 길이에 가까워집니다.</p>
      ${rows(['chords', ...[2, 4, 8, 24].map(String)], [['total', ...[2, 4, 8, 24].map(n => f(M.chordLen(n), 3))]])}`,
    cam: { target: [44.1, 0, 0], az: -8, el: 6, dist: 21 }, lit: 'aChords', look: {}, scene: 'arc',
    fig: "길이에 가까워지는 현들",
  },
  {
    kicker: '9.5', title: "벡터함수", sub: "위치, 속도, 가속도",
    body: `
      <p class="lede">움직이는 점을 하나의 대상, 곧 위치벡터 <b>r</b>(<i>t</i>) = ⟨<i>x</i>(<i>t</i>), <i>y</i>(<i>t</i>)⟩로 나타냅니다. 도함수는 성분별로 구합니다.</p>
      <div class="eq">${tex(String.raw`\begin{aligned} \mathbf r(t) &= \langle t^2,\ t^3 - 3t\rangle \\ \mathbf v(t) = \mathbf r'(t) &= \langle 2t,\ 3t^2 - 3\rangle \\ \mathbf a(t) = \mathbf v'(t) &= \langle 2,\ 6t\rangle \end{aligned}`)}</div>
      <p><i>t</i> = ${M.TS}일 때 <b>r</b> = ⟨${M.X(M.TS)}, ${M.Y(M.TS)}⟩, <b>v</b> = ⟨${M.DX(M.TS)}, ${M.DY(M.TS)}⟩, <b>a</b> = ⟨${M.D2X()}, ${M.D2Y(M.TS)}⟩입니다. <b>속력</b>은 속도벡터의 크기입니다.</p>
      <div class="eq">${tex(String.raw`|\mathbf v(${M.TS})| = \sqrt{${M.DX(M.TS)}^2 + ${M.DY(M.TS)}^2} = \sqrt{${M.DX(M.TS) ** 2 + M.DY(M.TS) ** 2}} \approx ${f(M.speed(M.TS), 3)}`)}</div>
      <p>속도는 경로에 접하고 입자가 나아가는 방향을 가리킵니다. 속도의 기울기 ${M.DY(M.TS)}/${M.DX(M.TS)}는 9.2의 <i>dy</i>/<i>dx</i>입니다. 가속도는 휘어지는 안쪽, 곧 오목한 쪽을 향합니다. 가속도 중 <b>v</b> 방향의 성분은 속력을 바꿉니다.</p>`,
    cam: { target: [58.3, 0.3, 0], az: -8, el: 6, dist: 23 }, lit: 'vVel', look: {}, scene: 'vec',
    fig: "r, v, a",
  },
  {
    kicker: '9.6', title: "벡터함수의 적분", sub: "속도에서 위치로 되돌아가기",
    body: `
      <p class="lede">벡터함수는 성분별로 적분합니다. 속도에서 위치로 되돌아갈 때는 +<i>C</i> 역할을 하는 시작점도 필요합니다.</p>
      <div class="eq">${tex(String.raw`\mathbf r(b) = \mathbf r(a) + \int_a^b \mathbf v(t)\,dt`)}</div>
      <p>굴러가는 바퀴 테두리 위의 점은 <b>v</b>(<i>t</i>) = ⟨1 − cos <i>t</i>, sin <i>t</i>⟩이고 <b>r</b>(0) = ⟨0, 0⟩에서 출발합니다. <i>t</i> = π일 때 이 점은 어디에 있을까요?</p>
      <div class="eq">${tex(String.raw`\begin{aligned} x(\pi) &= 0 + \int_0^\pi (1 - \cos t)\,dt = \pi \\ y(\pi) &= 0 + \int_0^\pi \sin t\,dt = 2 \end{aligned}`)}</div>
      <p>따라서 <b>r</b>(π) = ⟨π, 2⟩이고, 임의의 <i>t</i>에 대해 <b>r</b>(<i>t</i>) = ⟨<i>t</i> − sin <i>t</i>, 1 − cos <i>t</i>⟩입니다.</p>
      <p>그림은 같은 적분을 합으로 계산합니다. 짧은 걸음 <b>v</b>(<i>t</i><sub><i>k</i></sub>)Δ<i>t</i> ${M.STEPS}개를 머리와 꼬리를 이어 놓습니다. ${M.STEPS / 2}걸음 뒤의 합은 ⟨${f(M.sumPath(M.STEPS / 2)[M.STEPS / 2][0], 3)}, ${f(M.sumPath(M.STEPS / 2)[M.STEPS / 2][1], 3)}⟩이고 정확한 값은 ⟨π, 2⟩입니다. ${M.STEPS}걸음 뒤에는 ⟨2π, 0⟩에 도달합니다. 시작점이 다르면 경로 전체가 이동합니다. 적분은 변위만 알려 줍니다.</p>`,
    cam: { target: [73.3, 1.0, 0], az: -6, el: 6, dist: 17 }, lit: 'iSteps', look: {}, scene: 'integ',
    fig: "더해 모은 속도",
  },
  {
    kicker: '9.7', title: "평면에서의 운동", sub: "속력, 이동 거리, 변위",
    body: `
      <p class="lede">9.6의 테두리 위의 점은 운동하는 입자입니다. 반지름 1인 바퀴가 초당 1라디안으로 오른쪽으로 구르고, 그 점은 사이클로이드를 그립니다.</p>
      <div class="eq">${tex(String.raw`\begin{aligned} |\mathbf v| &= \sqrt{(1 - \cos t)^2 + \sin^2 t} \\ &= \sqrt{2 - 2\cos t} = 2\left|\sin\tfrac t2\right| \end{aligned}`)}</div>
      <p>속력은 <i>t</i> = 0과 2π, 곧 점이 땅에 닿는 순간에 0입니다. 잠깐 멈췄다가 곧장 위로 올라갑니다. 맨 위 <i>t</i> = π에서 ${f(M.cspeed(M.CTM), 0)}로 최대이며, 바퀴 중심 속력의 두 배입니다. <i>dy</i>/<i>dt</i> = sin <i>t</i> &gt; 0인 동안 위로 올라가고, 왼쪽으로는 결코 가지 않습니다. <i>dx</i>/<i>dt</i> = 1 − cos <i>t</i> ≥ 0이기 때문입니다.</p>
      ${rows(["한 개의 아치, 0 ≤ <i>t</i> ≤ 2π", "적분:", 'value'], [["이동 거리", "속력 |<b>v</b>|", `∫ 2 sin(<i>t</i>/2) <i>dt</i> = ${f(M.ARCH, 0)}`], ['displacement', "속도 <b>v</b>", `⟨2π, 0⟩, 크기 ${f(M.CT1, 3)}`]])}
      <p>거리는 속력을 적분하고, 변위는 속도를 적분합니다. 가속도 <b>a</b> = ⟨sin <i>t</i>, cos <i>t</i>⟩의 크기는 모든 순간에 1이며, 테두리 위의 점에서 바퀴 중심을 향합니다.</p>`,
    cam: { target: [87.5, 1.0, 0.3], az: -10, el: 9, dist: 21 }, lit: 'wVel', look: {}, scene: 'wheel',
    fig: "굴러가는 바퀴 테두리 위의 점",
  },
  {
    kicker: '9.8', title: "극좌표", sub: "어떤 각도 방향으로의 거리",
    body: `
      <p class="lede">점은 극(원점)으로부터의 거리 <i>r</i>와, 그 반직선이 양의 <i>x</i>축과 이루는 각 θ로 나타낼 수 있습니다.</p>
      <div class="eq">${tex(String.raw`\begin{gathered} x = r\cos\theta,\quad y = r\sin\theta \\ r^2 = x^2 + y^2,\quad \tan\theta = \tfrac yx \end{gathered}`)}</div>
      <p>극곡선은 <i>r</i>을 θ의 함수로 줍니다. 심장형 곡선 <i>r</i> = 2 + 2 cos θ를 봅시다.</p>
      ${rows(['θ', ...[0, Math.PI / 2, 2 * Math.PI / 3, Math.PI, 3 * Math.PI / 2].map(ang)], [["<i>r</i>", ...[0, Math.PI / 2, 2 * Math.PI / 3, Math.PI, 3 * Math.PI / 2].map(th => g(M.R(th)))], ["(<i>x</i>, <i>y</i>)", ...[0, Math.PI / 2, 2 * Math.PI / 3, Math.PI, 3 * Math.PI / 2].map(th => `(${g(M.PX(th) + 0)}, ${g(M.PY(th) + 0)})`)]])}
      <p>그 아래 <i>r</i>-θ 그래프에서 곡선을 읽어 보세요. 각 높이는 위쪽 파란 반직선의 길이입니다. θ가 0에서 π로 가면 <i>r</i>는 4에서 0으로 줄어 점이 극으로 미끄러져 들어가고, π에서 2π로 가면 다시 4까지 커지며 아래쪽 절반을 그립니다.</p>
      <p>음의 <i>r</i>는 반직선을 거꾸로 따라가 반대쪽 사분면으로 간다는 뜻입니다. (−2, π/3)은 점 (−1, −√3)입니다. 이 심장형 곡선에는 음의 값이 하나도 나타나지 않습니다.</p>`,
    cam: { target: [101.4, -2.3, 0], az: -5, el: 5, dist: 33 }, lit: 'pRay', look: {}, scene: 'polar',
    fig: "r = 2 + 2 cos θ",
  },
  {
    kicker: '9.9', title: "극곡선의 기울기", sub: "θ가 매개변수이다",
    body: `
      <p class="lede">극곡선은 θ에 대한 매개변수 곡선입니다. <i>x</i> = <i>r</i> cos θ, <i>y</i> = <i>r</i> sin θ이므로 <i>dy</i>/<i>dx</i> = (<i>dy</i>/<i>d</i>θ)/(<i>dx</i>/<i>d</i>θ)이고, 각각 곱의 미분법으로 구합니다.</p>
      <div class="eq">${tex(String.raw`\frac{dy}{dx} = \frac{\dfrac{dr}{d\theta}\sin\theta + r\cos\theta}{\dfrac{dr}{d\theta}\cos\theta - r\sin\theta}`)}</div>
      <p>심장형 곡선의 θ = π/2에서 <i>r</i> = ${f(M.R(M.THS), 0)}이고 <i>dr</i>/<i>d</i>θ = −2 sin θ = ${f(M.DR(M.THS), 0)}입니다.</p>
      <div class="eq">${tex(String.raw`\frac{dy}{dx} = \frac{(-2)(1) + (2)(0)}{(-2)(0) - (2)(1)} = ${f(M.pslope(M.THS), 0)}`)}</div>
      <p><b><i>dr</i>/<i>d</i>θ는 기울기가 아닙니다.</b> 그 부호는 점이 극에서 멀어지는지(<i>dr</i>/<i>d</i>θ &gt; 0) 가까워지는지(&lt; 0)를 알려 줍니다. 반직선 위의 파란 화살표가 그것입니다. θ = π/2에서는 라디안당 2만큼 극에 다가갑니다.</p>
      <p>수평 접선은 <i>dy</i>/<i>d</i>θ = 0이어야 합니다. θ = π/3에서 <i>r</i> = 3, <i>dr</i>/<i>d</i>θ = −√3이므로 <i>dy</i>/<i>d</i>θ = −√3·(√3/2) + 3·(1/2) = 0입니다. 심장형 곡선의 꼭대기 (${f(M.PX(M.THT), 1)}, ${f(M.PY(M.THT), 3)})입니다.</p>`,
    cam: { target: [117.4, 0, 0], az: -6, el: 6, dist: 22 }, lit: 'qRay', look: {}, scene: 'pslope',
    fig: "접선, 반직선, dr/dθ",
  },
  {
    kicker: '9.10', title: "극좌표에서의 넓이", sub: "직사각형이 아니라 부채꼴",
    body: `
      <p class="lede">극좌표에서의 넓이는 극에서 뻗는 얇은 부채꼴 조각으로 나눕니다. 반지름 <i>r</i>, 각 Δθ인 조각은 원의 부채꼴이므로 넓이가 ½<i>r</i>²Δθ입니다. 이를 모두 더합니다.</p>
      <div class="eq">${tex(String.raw`A = \frac12\int_\alpha^\beta r^2\,d\theta`)}</div>
      <p>심장형 곡선의 제1사분면 영역 0 ≤ θ ≤ π/2를 (2 + 2 cos θ)² = 6 + 8 cos θ + 2 cos 2θ를 이용해 구합니다.</p>
      <div class="eq">${tex(String.raw`\begin{aligned} A &= \tfrac12\int_0^{\pi/2}(2 + 2\cos\theta)^2\,d\theta \\ &= \tfrac12\Big[6\theta + 8\sin\theta + \sin 2\theta\Big]_0^{\pi/2} \\ &= \tfrac{3\pi}{2} + 4 \approx ${f(M.AQ, 3)} \end{aligned}`)}</div>
      ${rows(['wedges', ...M.WEDGE_NS.filter(n => n !== 16).map(String)], [["½Σ<i>r</i>²Δθ", ...M.WEDGE_NS.filter(n => n !== 16).map(n => f(M.wedgeSum(n), 3))]])}
      <p>심장형 곡선 전체, 0에서 2π까지의 넓이는 6π ≈ ${f(M.AFULL)}입니다. 적분 구간은 각도이며 영역을 정확히 한 번만 훑어야 합니다. 원 <i>r</i> = 3 cos θ는 0 ≤ θ ≤ π에서 한 번 그려지므로 0에서 2π까지 하면 두 번 세게 됩니다.</p>`,
    cam: { target: [131.4, 0, 0], az: -6, el: 8, dist: 22 }, lit: 'rWedges', look: {}, scene: 'parea',
    fig: "제1사분면을 채우는 부채꼴들",
  },
  {
    kicker: '9.11', title: "두 극곡선 사이의 넓이", sub: "바깥 곡선의 제곱 빼기 안쪽 곡선의 제곱",
    body: `
      <p class="lede">두 극곡선 사이에서는 각 조각이 바깥 곡선의 부채꼴에서 안쪽 곡선의 부채꼴을 뺀 것입니다.</p>
      <div class="eq">${tex(String.raw`A = \frac12\int_\alpha^\beta \left(R^2 - r^2\right)d\theta`)}</div>
      <p>심장형 곡선 <i>R</i> = 2 + 2 cos θ의 안쪽이면서 원 <i>r</i> = 3의 바깥쪽인 영역을 생각합시다. 두 곡선은 2 + 2 cos θ = 3, 곧 cos θ = ½, θ = ±π/3에서 만납니다.</p>
      <div class="eq">${tex(String.raw`\begin{aligned} A &= \tfrac12\int_{-\pi/3}^{\pi/3}\left[(2 + 2\cos\theta)^2 - 9\right]d\theta \\ &= \tfrac12\Big[-3\theta + 8\sin\theta + \sin 2\theta\Big]_{-\pi/3}^{\pi/3} \\ &= \tfrac{9\sqrt3 - 2\pi}{2} \approx ${f(M.AB, 3)} \end{aligned}`)}</div>
      <p>먼저 제곱하고 나서 뺍니다. ½∫(<i>R</i> − <i>r</i>)² <i>d</i>θ는 ${f(WRONG_SQ, 3)}가 되어 너무 작습니다. 조각의 넓이는 반지름의 제곱에 비례하기 때문입니다. 언제나 이렇게 합니다. 그림을 그리고, 곡선이 만나는 곳을 구하고, 어느 쪽이 바깥인지 정한 뒤 적분합니다.</p>`,
    cam: { target: [144.5, 0, 0], az: -6, el: 6, dist: 24 }, lit: 'bRegion', look: {}, scene: 'between',
    fig: "한 곡선의 안쪽, 다른 곡선의 바깥쪽",
  },
];

const pt = (x, y) => `(${f(x)}, ${f(y)})`;
export const PLATES = {
  // lift
  path: { text: "종이 위의 경로: −2 ≤ t ≤ 2에서 모든 점 (t², t³ − 3t). 원뿔은 진행 방향을 보여 주며, 이는 직교좌표 방정식으로는 나타낼 수 없습니다.", facts: s => [['t', f(s.lift)], ["(x, y)", pt(M.X(s.lift), M.Y(s.lift))], ["직교좌표 형태", "y² = x(x − 3)²"]] },
  lifted: { text: "각 점을 t에 비례하는 높이만큼 종이 위로 띄웠습니다. 위에서 보면 이 공간곡선이 경로이고, 옆에서 보면 높이가 시계입니다. 커튼이 둘을 이어 줍니다.", facts: s => [['t', f(s.lift)], ['height', `${f((s.lift - M.T0) * 0.75)} (t 한 단위당 0.75)`]] },
  particle: { text: "종이 위와 띄운 곡선 위에서 움직이는 점입니다. t = ±√3에서 (3, 0)을 두 번 지나지만 높이가 다릅니다. 같은 장소를 서로 다른 두 시각에 지나는 것입니다.", facts: s => [['t', f(s.lift)], ["x = t²", f(M.X(s.lift))], ["y = t³ − 3t", f(M.Y(s.lift))]] },
  // slope
  sCurve: { text: "다시 고리 곡선입니다. 한 점에서의 기울기는 y = f(x) 같은 식이 아니라, x와 y가 시간에 따라 변하는 빠르기에서 나옵니다. 이 곡선에는 그런 식이 없습니다.", facts: s => [['t', f(s.slope)], ["(x, y)", pt(M.X(s.slope), M.Y(s.slope))]] },
  sTangent: { text: "움직이는 점에서의 접선입니다. 기울기는 (dy/dt)/(dx/dt)이며, dy/dt = 0인 곳에서 수평이고 dx/dt = 0인 곳에서 수직입니다.", facts: s => [['dy/dt', f(M.DY(s.slope))], ['dx/dt', f(M.DX(s.slope))], ['dy/dx', Math.abs(M.DX(s.slope)) < 1e-6 ? "정의되지 않음(수직)" : f(M.slope(s.slope))]] },
  sRates: { text: "단위 시간당 수평 변화 dx/dt와 수직 변화 dy/dt를 같은 비율로 그렸습니다. 이 둘의 비가 기울기이며, 시간 단위는 약분됩니다.", facts: s => [["dx/dt = 2t", f(M.DX(s.slope))], ["dy/dt = 3t² − 3", f(M.DY(s.slope))]] },
  sSpecial: { text: "수평 접선은 dy/dt = 0(t = ∓1)이고 dx/dt ≠ 0인 (1, 2)와 (1, −2)에서 생깁니다. 수직 접선은 dx/dt = 0(t = 0)이고 dy/dt = −3 ≠ 0인 원점에서 생깁니다.", facts: () => [["t = −1", "dy/dt = 0, dx/dt = −2"], ["t = 1", "dy/dt = 0, dx/dt = 2"], ["t = 0", "dx/dt = 0, dy/dt = −3"]] },
  // concave
  cUp: { text: "0 < t ≤ 2에서 그려지는 절반입니다. 여기서 d²y/dx² = 3(t² + 1)/(4t³) > 0이므로 곡선은 위로 휘며 접선보다 위에 놓입니다.", facts: s => [['t', f(s.concave)], ['d²y/dx²', s.concave > 1e-3 ? f(M.d2(s.concave), 3) : "(다른 쪽 절반 위의 점)"]] },
  cDown: { text: "−2 ≤ t < 0에서 그려지는 절반으로, 빨간 절반을 x축에 대해 대칭이동한 모양입니다. 여기서 t³ < 0이므로 d²y/dx² < 0이고 아래로 오목합니다.", facts: s => [['t', f(s.concave)], ['d²y/dx²', s.concave < -1e-3 ? f(M.d2(s.concave), 3) : "(다른 쪽 절반 위의 점)"]] },
  cTangent: { text: "점이 움직이면 접선도 회전합니다. d²y/dx²는 x가 단위량 변할 때 기울기가 얼마나 빨리 변하는지를 나타냅니다. 기울기의 t에 대한 변화율을 dx/dt로 나눈 값입니다.", facts: s => [['t', f(s.concave)], ['dy/dx', Math.abs(s.concave) < 1e-6 ? 'undefined' : f(M.slope(s.concave))], ["d/dt (dy/dx)", f(1.5 + 1.5 / s.concave ** 2)], ['d²y/dx²', Math.abs(s.concave) < 1e-6 ? 'undefined' : f(M.d2(s.concave), 3)]] },
  // arc
  aLoop: { text: "t = −√3에서 t = √3까지의 고리입니다. (3, 0)에서 시작해 (3, 0)에서 끝나며, 그 사이에서는 정확히 한 번 그려집니다. 길이는 속력을 계산기로 적분한 값입니다.", facts: () => [['length', f(M.LOOP_L, 4)], ['integrand', "√(4t² + (3t² − 3)²)"]] },
  aChords: { text: "t에서 같은 간격으로 잡은 점들을 잇는 직선 현입니다. 각 현의 길이는 √(Δx² + Δy²)입니다. 직선이 가장 짧은 경로이므로 합은 항상 곡선의 길이보다 조금 작으며, 현이 짧아질수록 길이에 가까워집니다.", facts: s => [['chords', `${s.arc}`], ['total', f(M.chordLen(s.arc), 4)], ["부족한 길이:", f(M.LOOP_L - M.chordLen(s.arc), 4)]] },
  // vec
  vCurve: { text: "−2 ≤ t ≤ 2에서 r(t) = ⟨t², t³ − 3t⟩를 따라 움직이는 입자입니다.", facts: s => [['t', f(s.vec)], ['r(t)', `⟨${f(M.X(s.vec))}, ${f(M.Y(s.vec))}⟩`]] },
  vPos: { text: "원점에서 입자까지의 위치벡터입니다. 성분은 x(t)와 y(t)입니다.", facts: s => [['r', `⟨${f(M.X(s.vec))}, ${f(M.Y(s.vec))}⟩`], ["원점으로부터의 거리", f(Math.hypot(M.X(s.vec), M.Y(s.vec)))]] },
  vVel: { text: "입자에서 그린 속도 r′(t)입니다. 항상 경로에 접하며, 길이는 속력입니다.", facts: s => [['v', `⟨${f(M.DX(s.vec))}, ${f(M.DY(s.vec))}⟩`], ["속력 |v|", f(M.speed(s.vec))], ["v의 기울기", Math.abs(M.DX(s.vec)) < 1e-6 ? 'vertical' : f(M.slope(s.vec))]] },
  vAcc: { text: "가속도 v′(t)입니다. 경로가 휘는 안쪽을 향합니다. v 방향의 성분이 있으면(a · v > 0) 입자는 빨라지고, v와 반대 방향이면 느려집니다.", facts: s => { const t = s.vec, dot = M.DX(t) * 2 + M.DY(t) * 6 * t; return [['a', `⟨2, ${f(M.D2Y(t))}⟩`], ["a · v", f(dot)], ["속력은", dot > 1e-6 ? 'increasing' : dot < -1e-6 ? 'decreasing' : "순간적으로 일정하다"]]; } },
  // integ
  iPath: { text: "정확한 위치 r(t) = ⟨t − sin t, 1 − cos t⟩ = r(0) + ∫₀ᵗ v dt이고, r(0) = ⟨0, 0⟩입니다.", facts: () => [['r(π)', "⟨π, 2⟩ = ⟨3.142, 2⟩"], ['r(2π)', "⟨2π, 0⟩ = ⟨6.283, 0⟩"]] },
  iSteps: { text: `각 화살표는 v(tₖ)·Δt입니다. 짧은 시간 간격의 중간에서의 속도에 그 간격을 곱한 것입니다. 꼬리에서 머리로 이어 붙이면 변위가 되며, 각 성분에 대한 리만 합이 동시에 만들어집니다.`, facts: s => { const k = Math.min(Math.floor(s.integ), M.STEPS), [x, y] = M.sumPath(k)[k]; return [["이어 붙인 걸음", `${k} of ${M.STEPS}`], ['sum', `⟨${f(x, 3)}, ${f(y, 3)}⟩`], ["정확한 r(t)", `⟨${f(M.CX(k * M.CT1 / M.STEPS), 3)}, ${f(M.CY(k * M.CT1 / M.STEPS), 3)}⟩`]]; } },
  iEnds: { text: "시작점 r(0)은 초기 조건입니다. v의 적분은 위치의 변화량만 알려 줍니다. 빈 원은 r(π) = ⟨π, 2⟩와 r(2π) = ⟨2π, 0⟩을 나타냅니다.", facts: () => [['r(0)', '⟨0, 0⟩'], ["∫₀^π v dt", "⟨π, 2⟩"], ["∫₀^2π v dt", "⟨2π, 0⟩"]] },
  // wheel
  wWheel: { text: "반지름 1인 바퀴가 미끄러지지 않고 구릅니다. 바퀴 중심은 초당 1 단위로 오른쪽으로 움직이고, 바퀴는 초당 1 라디안씩 회전합니다. 중심은 (t, 1)에 있습니다.", facts: s => [['t', f(s.wheel)], ['hub', pt(s.wheel, 1)]] },
  wTrace: { text: "지금까지 그려진 사이클로이드입니다. 한 아치 0 ≤ t ≤ 2π의 길이는 8이지만, 양 끝점 사이의 거리는 2π ≈ 6.283뿐입니다.", facts: s => [["지금까지 이동한 거리", f(M.cdist(s.wheel), 3)], ["지금까지의 변위", f(Math.hypot(M.CX(s.wheel), M.CY(s.wheel)), 3)]] },
  wPoint: { text: "바퀴 테두리 위의 점입니다. 땅에 닿는 순간 속도는 0입니다. 구르는 바퀴의 맨 아래는 순간적으로 정지해 있습니다.", facts: s => [['r(t)', `⟨${f(M.CX(s.wheel))}, ${f(M.CY(s.wheel))}⟩`], ['speed', f(M.cspeed(s.wheel))]] },
  wVel: { text: "속도 ⟨1 − cos t, sin t⟩입니다. 그 크기 2|sin(t/2)|는 땅에서 0이고 꼭대기에서 2입니다.", facts: s => [['v', `⟨${f(M.CVX(s.wheel))}, ${f(M.CVY(s.wheel))}⟩`], ['speed', f(M.cspeed(s.wheel))], ['moving', M.CVY(s.wheel) > 1e-3 ? "위쪽 오른쪽" : M.CVY(s.wheel) < -1e-3 ? "아래쪽 오른쪽" : M.cspeed(s.wheel) > 1e-3 ? "오른쪽, 수평" : "정지 상태"]] },
  wAcc: { text: "가속도 ⟨sin t, cos t⟩는 크기가 항상 1이고 항상 바퀴 중심을 향합니다. 속도의 4분의 3 배율로 그렸습니다.", facts: s => [['a', `⟨${f(M.CAX(s.wheel))}, ${f(M.CAY(s.wheel))}⟩`], ['|a|', '1.00']] },
  // polar
  pCurve: { text: "θ가 0에서 2π까지 변할 때 그려지는 심장형 곡선 r = 2 + 2 cos θ입니다. 이 곡선은 θ = π에서 극과 한 번 만나며, 그때 r = 0입니다.", facts: s => [['θ', f(s.polar)], ['r', f(M.R(s.polar))]] },
  pRay: { text: "양의 x축에서 각 θ만큼 돈 반직선과, 그 위에서 거리 r에 있는 점입니다: x = r cos θ, y = r sin θ.", facts: s => [['θ', `${f(s.polar)} rad`], ['r', f(M.R(s.polar))], ["(x, y)", pt(M.PX(s.polar), M.PY(s.polar))]] },
  pGraph: { text: "같은 함수 r = 2 + 2 cos θ를 보통의 좌표축에 그린 것입니다. 가로는 θ, 세로는 r입니다. 각 높이는 극좌표 그림에서 반직선의 길이입니다.", facts: s => [['θ', f(s.polar)], ['r', f(M.R(s.polar))], ['dr/dθ', f(M.DR(s.polar))]] },
  // pslope
  qCurve: { text: "심장형 곡선을 x = (2 + 2 cos θ) cos θ, y = (2 + 2 cos θ) sin θ로 나타낸 것으로, θ에 대한 매개변수 곡선입니다.", facts: s => [['θ', f(s.pslope)], ["(x, y)", pt(M.PX(s.pslope), M.PY(s.pslope))]] },
  qTangent: { text: "움직이는 점에서의 접선이며, 기울기는 (dy/dθ)/(dx/dθ)입니다. 극(θ = π)에서는 둘 다 0이므로, 뾰족점에서는 이 공식으로 접선의 기울기를 구할 수 없습니다.", facts: s => [['dx/dθ', f(M.DXT(s.pslope))], ['dy/dθ', f(M.DYT(s.pslope))], ['dy/dx', Math.abs(M.DXT(s.pslope)) < 1e-6 ? 'undefined' : f(M.pslope(s.pslope))]] },
  qRay: { text: "그 점으로 향하는 반직선과, 그 위의 화살표로 나타낸 dr/dθ입니다. r이 커지면 바깥쪽, 줄어들면 안쪽을 향합니다. 접선이 어느 쪽을 향하는지는 알려 주지 않습니다.", facts: s => [['r', f(M.R(s.pslope))], ['dr/dθ', f(M.DR(s.pslope))], ["따라서 점은", M.DR(s.pslope) > 1e-6 ? "극에서 멀어지는 중" : M.DR(s.pslope) < -1e-6 ? "극에 가까워지는 중" : "순간적으로 거리가 일정함"]] },
  qSpecial: { text: "θ = π/3: r = 3, dy/dθ = 0이므로 꼭대기에서 접선이 수평입니다. θ = π/2: r = 2, 기울기 (−2)/(−2) = 1.", facts: () => [["θ = π/3", `(${f(M.PX(M.THT), 1)}, ${f(M.PY(M.THT), 3)}), 기울기 0`], ["θ = π/2", "(0, 2), 기울기 1"]] },
  // parea
  rCurve: { text: "심장형 곡선 전체: ½∫₀^2π (2 + 2 cos θ)² dθ = 6π.", facts: () => [['area', `6π ≈ ${f(M.AFULL, 3)}`]] },
  rRegion: { text: "θ = 0에서 θ = π/2까지 반직선이 쓸고 지나가는, 심장형 곡선까지의 영역입니다.", facts: () => [['area', `3π/2 + 4 ≈ ${f(M.AQ, 4)}`]] },
  rWedges: { text: "각 조각은 그 구간의 중간 각에서의 r을 반지름으로 하는 부채꼴이며, 넓이는 ½r²Δθ입니다. 조각들의 합은 ½∫r² dθ에 대한 리만 합입니다.", facts: s => { const n = M.WEDGE_NS[s.parea]; return [['wedges', `${n}`], ["Δθ", f(Math.PI / 2 / n, 4)], ['sum', f(M.wedgeSum(n), 4)], ['exact', f(M.AQ, 4)]]; } },
  // between
  bOuter: { text: "−π/3 < θ < π/3에서는 2 + 2 cos θ > 3이므로 심장형 곡선이 바깥쪽 곡선입니다.", facts: s => [['θ', f(s.between)], ['R', f(M.R(s.between))]] },
  bInner: { text: "원 r = 3은 이 영역의 안쪽 경계입니다.", facts: () => [['r', '3']] },
  bMeet: { text: "두 식을 같게 놓으면 2 + 2 cos θ = 3, cos θ = ½, θ = ±π/3입니다. 이 값들이 적분의 구간 끝입니다.", facts: () => [["θ = π/3", `(${f(M.PX(M.THT), 2)}, ${f(M.PY(M.THT), 3)})`], ["θ = −π/3", `(${f(M.PX(-M.THT), 2)}, ${f(M.PY(-M.THT), 3)})`]] },
  bRegion: { text: "θ = −π/3에서 시작한 반직선이 쓸고 지나간 영역입니다. 얇은 조각 하나는 ½(R² − r²)Δθ로, 바깥 부채꼴에서 안쪽 부채꼴을 뺀 것입니다.", facts: s => [['θ', f(s.between)], ["R² − r²", f(M.R(s.between) ** 2 - 9)], ["지금까지의 넓이", f(M.abSoFar(s.between), 3)], ['total', `(9√3 − 2π)/2 ≈ ${f(M.AB, 3)}`]] },
};
