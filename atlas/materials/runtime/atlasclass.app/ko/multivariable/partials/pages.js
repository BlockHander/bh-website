// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { AT } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 2) => (x < -0.5 * 10 ** -n ? '−' : '') + Math.abs(x).toFixed(n);
const g = (x, n = 4) => { const r = +x.toFixed(n); return (r < 0 ? '−' : '') + Math.abs(r); };
const rows = (head, list) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${list.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
// a camera on scene k, looking at math point (x, y, z): world X = x, Y = z, Z = −y
const cam = (k, [x, y, z], az = 135, el = 24, dist = 19) => ({ target: [AT[k][0] + x, z, -y], az, el, dist });

export const PAGES = [
  {
    kicker: "3장", title: "편도함수", sub: "여러 방향의 기울기",
    body: `
      <p class="lede">방 안의 온도는 서 있는 위치에 따라 달라집니다. 언덕의 높이는 동쪽으로 얼마나, 북쪽으로 얼마나 떨어져 있는지 둘 다에 달려 있습니다. 대부분의 양은 한 가지보다 많은 것에 따라 달라집니다.</p>
      <p>두 변수의 함수 <i>z</i> = <i>f</i>(<i>x</i>, <i>y</i>)의 그래프는 <b>곡면</b>입니다. 그림에서 한 점이 바닥을 돌아다니고, 바닥 위의 높이가 <i>f</i>(<i>x</i>, <i>y</i>)입니다.</p>
      <p>일변수 미적분의 개념이 하나씩 넘어옵니다. 먼저 극한이 나오고, 이어서 각 방향의 기울기(<b>편도함수</b>), 접선을 대신하는 <b>접평면</b>, 곡면 위를 지나는 경로에 대한 <b>연쇄법칙</b>이 나옵니다.</p>`,
    cam: cam('graph', [0, 0, 1], 135, 26, 19), lit: 'gPoint', look: {}, scene: 'graph',
    fig: "언덕: 장소에 따른 높이",
  },
  {
    kicker: '3.1', title: "두 변수의 함수", sub: "바닥의 모든 점마다 높이 하나",
    body: `
      <p class="lede">두 변수의 함수는 <b>정의역</b>의 각 점 (<i>x</i>, <i>y</i>)마다 수 하나를 줍니다. 그림의 언덕은</p>
      <div class="eq">${tex(String.raw`f(x, y) = 3 - \frac{x^2}{4} - \frac{y^2}{2} + \frac{xy}{4}`)}</div>
      <p>(1, 1)에서는 3 − 1/4 − 1/2 + 1/4 = ${M.Z0}입니다. 언덕의 꼭대기는 <i>f</i> = 3인 원점에 있고, 원점에서 멀어지면 제곱항의 음수가 이기므로 언덕은 모든 방향으로 내려갑니다.</p>
      <p>어떤 함수는 스스로 정의역을 제한합니다. <i>f</i>(<i>x</i>, <i>y</i>) = √(9 − <i>x</i>² − <i>y</i>²)은 <i>x</i>² + <i>y</i>² ≤ 9, 곧 반지름 3인 원판이 필요하고, 그래프는 구의 윗반쪽입니다.</p>
      <p>방 안 각 점의 온도 <i>T</i>(<i>x</i>, <i>y</i>, <i>z</i>)처럼 세 변수의 함수는 그래프를 그리려면 4차원이 필요합니다. 그래서 <i>T</i>가 한 값을 갖는 곡면인 <b>등위면</b>으로 그립니다.</p>`,
    cam: cam('graph', [0, 0, 1], 125, 22, 18), lit: 'gSurf', look: {}, scene: 'graph',
    fig: "z = 3 − x²/4 − y²/2 + xy/4",
  },
  {
    kicker: '3.2', title: "등위선", sub: "언덕의 지도",
    body: `
      <p class="lede">수평면 <i>z</i> = <i>c</i>는 곡면을 한 곡선을 따라 자릅니다. 그 곡선을 바닥에 내리면 <b>등위선</b> <i>f</i>(<i>x</i>, <i>y</i>) = <i>c</i>입니다. <i>c</i>를 같은 간격으로 바꿔 가며 함께 그리면 등위선들이 <b>등고선 지도</b>를 이룹니다. 등산 지도의 선과 같습니다.</p>
      <p>이 언덕에서 각 등위선은 <i>xy</i>항 때문에 기울어진 타원입니다.</p>
      <div class="eq">${tex(String.raw`\frac{x^2}{4} + \frac{y^2}{2} - \frac{xy}{4} = 3 - c`)}</div>
      <p>그림에서는 평면 <i>z</i> = <i>c</i>가 언덕 위로 올라갑니다. <i>c</i>가 커질수록 타원이 작아지다가 <i>c</i> = 3에서 꼭대기로 오므라듭니다. 그보다 높으면 등위선이 아예 없습니다.</p>
      <p>지도는 가파른 정도도 보여 줍니다. 같은 간격의 등위선이 촘촘한 곳은 곡면이 가파릅니다. 넓게 퍼진 곳은 거의 평평합니다. 여기서는 <i>y</i>²/2항이 <i>x</i>²/4항보다 빨리 커지므로 <i>y</i> 방향으로 촘촘합니다.</p>`,
    cam: cam('level', [0, 0, 0.8], 140, 34, 19), lit: 'lMap', look: {}, scene: 'level',
    fig: "언덕 위와 바닥 위의 등위선",
  },
  {
    kicker: '3.3', title: "극한과 연속", sub: "모든 방향에서 다가가기",
    body: `
      <p class="lede">일변수에서 <i>x</i>는 <i>a</i>에 두 쪽에서만 다가갈 수 있습니다. 평면에서는 (<i>x</i>, <i>y</i>)가 (<i>a</i>, <i>b</i>)에 무수히 많은 경로로 다가갈 수 있고, 극한이 있으려면 모든 경로에서 같은 값이 나와야 합니다.</p>
      <p>원점 근처의 <i>g</i>(<i>x</i>, <i>y</i>) = 2<i>xy</i>/(<i>x</i>² + <i>y</i>²)을 봅시다. <i>x</i>축(<i>y</i> = 0)에서는 0입니다. 직선 <i>y</i> = <i>x</i> 위에서는 2<i>x</i>²/2<i>x</i>² = 1입니다. 두 경로가 서로 다른 답을 주므로</p>
      <div class="eq">${tex(String.raw`\lim_{(x,y)\to(0,0)} \frac{2xy}{x^2 + y^2}\ \text{does not exist}`)}</div>
      <p>극좌표로는 <i>g</i> = sin 2θ입니다. 각에만 의존하므로 각 반직선을 따라 끝까지 같은 높이를 유지합니다. 빨간 점들은 6개의 반직선을 따라 들어가지만 한 점으로 모이지 않습니다.</p>
      <p>극한이 <i>존재함</i>을 보이려면 조여 줍니다. <i>h</i> = <i>x</i>²<i>y</i>/(<i>x</i>² + <i>y</i>²)에서 분수 <i>x</i>²/(<i>x</i>² + <i>y</i>²)는 0과 1 사이이므로 |<i>h</i>| ≤ |<i>y</i>| → 0이고, 극한은 0입니다.</p>
      <p>(<i>a</i>, <i>b</i>)에서의 극한이 <i>f</i>(<i>a</i>, <i>b</i>)와 같으면 <i>f</i>는 거기서 <b>연속</b>입니다. 다항함수는 어디서나 연속이고, 유리함수는 분모가 0이 아닌 곳마다 연속입니다.</p>`,
    cam: cam('limit', [0, 0, 0.1], 120, 16, 17), lit: 'mRays', look: {}, scene: 'limit',
    fig: "z = sin 2θ: 반직선마다 다른 높이",
  },
  {
    kicker: '3.4', title: "편도함수", sub: "한 변수를 고정하기",
    body: `
      <p class="lede"><i>y</i>를 고정하면 <i>f</i>는 <i>x</i>만의 함수가 됩니다. 그 기울기가 <b>편도함수</b> ∂<i>f</i>/∂<i>x</i>이며, <i>x</i> 방향으로의 곡면의 기울기입니다. <i>x</i>를 고정하면 같은 방식으로 ∂<i>f</i>/∂<i>y</i>를 얻습니다.</p>
      <div class="eq">${tex(String.raw`\begin{aligned} f_x &= \frac{\partial f}{\partial x} = -\frac x2 + \frac y4 \\ f_y &= \frac{\partial f}{\partial y} = -y + \frac x4 \end{aligned}`)}</div>
      <p>그림에서 평면 <i>y</i> = 1은 언덕을 빨간 곡선 <i>z</i> = <i>f</i>(<i>x</i>, 1)을 따라 자릅니다. (1, 1)에서 그 기울기는 <i>f<sub>x</sub></i>(1, 1) = −1/2 + 1/4 = ${g(M.A0)}입니다. 먹색 곡선은 단면 <i>x</i> = 1이며 기울기는 <i>f<sub>y</sub></i>(1, 1) = −1 + 1/4 = ${g(M.B0)}입니다. 언덕은 북쪽(+<i>y</i>)으로 갈 때 동쪽(+<i>x</i>)으로 갈 때보다 3배 빠르게 내려갑니다.</p>
      <p>한 번 더 미분하면 <b>이계편도함수</b>가 나옵니다. <i>f<sub>xx</sub></i> = −1/2, <i>f<sub>yy</sub></i> = −1, 혼합편도함수는 <i>f<sub>xy</sub></i> = <i>f<sub>yx</sub></i> = 1/4입니다. <b>클레로 정리</b>에 따르면 혼합편도함수가 연속일 때 미분하는 순서는 중요하지 않습니다.</p>`,
    cam: cam('partial', [0.3, 0.6, 1.2], 165, 16, 18), lit: 'pX', look: {}, scene: 'partial',
    fig: "단면 y = 1과 그 기울기",
  },
  {
    kicker: '3.5', title: "접평면과 선형 근사", sub: "가까이서 본 곡면",
    body: `
      <p class="lede">매끄러운 곡면을 확대하면 평평해 보입니다. 그 평평한 것이 <b>접평면</b>이며, 3.4의 두 단면 접선을 모두 포함합니다.</p>
      <div class="eq">${tex(String.raw`z = f(a, b) + f_x(a,b)(x - a) + f_y(a,b)(y - b)`)}</div>
      <p>(1, 1, 2.5)에서는 <i>z</i> = 2.5 − ¼(<i>x</i> − 1) − ¾(<i>y</i> − 1)입니다. 이것을 함수로 보면 <b>선형화</b> <i>L</i>(<i>x</i>, <i>y</i>)이며, 그 점 근처에서 <i>f</i>의 가장 좋은 일차 추정입니다.</p>
      <div class="eq">${tex(String.raw`\begin{aligned} L(1.1,\ 0.9) &= 2.5 - 0.025 + 0.075 = ${g(M.LA)} \\ f(1.1,\ 0.9) &= ${g(M.FA)} \end{aligned}`)}</div>
      <p>그림의 파란 선분은 평면과 언덕 사이의 차이입니다. 이 차이는 그 점에서의 거리의 <i>제곱</i>처럼 줄어들므로 거리 자체보다 훨씬 빨리 0에 가까워집니다. 이것이 <b>미분가능</b>의 뜻입니다.</p>
      <p>같은 생각을 미분으로 쓰면 <i>dz</i> = <i>f<sub>x</sub></i> <i>dx</i> + <i>f<sub>y</sub></i> <i>dy</i> = ${g(M.DZ)}가 실제 변화량 Δ<i>z</i> = ${g(M.FA - M.Z0)}을 추정합니다.</p>`,
    cam: cam('tplane', [0.6, 0.6, 1.6], 150, 20, 15), lit: 'tGap', look: {}, scene: 'tplane',
    fig: "(1, 1)에서의 접평면",
  },
  {
    kicker: '3.6', title: "연쇄법칙", sub: "경로를 따른 변화율",
    body: `
      <p class="lede">바닥 위의 경로 (<i>x</i>(<i>t</i>), <i>y</i>(<i>t</i>))를 따라 걸으면 언덕 위의 높이는 <i>z</i>(<i>t</i>) = <i>f</i>(<i>x</i>(<i>t</i>), <i>y</i>(<i>t</i>))입니다. 각 방향은 그 방향의 기울기에 그쪽으로 움직이는 속도를 곱한 만큼 기여합니다.</p>
      <div class="eq">${tex(String.raw`\frac{dz}{dt} = \frac{\partial f}{\partial x}\frac{dx}{dt} + \frac{\partial f}{\partial y}\frac{dy}{dt}`)}</div>
      <p>걷는 사람이 <i>x</i> = 1.5 cos <i>t</i>, <i>y</i> = 1.5 sin <i>t</i>를 따라 돕니다. <i>t</i> = π/2에서 그는 (0, 1.5)에 있고, 거기서 <i>f<sub>x</sub></i> = 0.375, <i>f<sub>y</sub></i> = −1.5이며 <i>dx</i>/<i>dt</i> = −1.5, <i>dy</i>/<i>dt</i> = 0으로 움직입니다.</p>
      <div class="eq">${tex(String.raw`\frac{dz}{dt} = 0.375(-1.5) + (-1.5)(0) = ${g(M.dzdt(M.TC))}`)}</div>
      <p>그곳에서 걷는 사람은 내려가고 있습니다. 변수가 더 많으면 <i>z</i>에서 <i>t</i>까지 가는 경로마다 항이 하나씩 더 생깁니다.</p>
      <p>연쇄법칙은 <b>음함수 미분</b>도 줍니다. <i>F</i>(<i>x</i>, <i>y</i>) = 0이 <i>y</i>를 <i>x</i>의 함수로 정한다면 <i>F<sub>x</sub></i> + <i>F<sub>y</sub></i> <i>dy</i>/<i>dx</i> = 0이므로 <i>dy</i>/<i>dx</i> = −<i>F<sub>x</sub></i>/<i>F<sub>y</sub></i>입니다.</p>`,
    cam: cam('chain', [0, 0, 0.8], 140, 26, 19), lit: 'cVel', look: {}, scene: 'chain',
    fig: "언덕을 도는 산책",
  },
];

const gx = s => { const u = s.graph; return [1.6 * Math.sin(2 * Math.PI * u), 1.4 * Math.sin(4 * Math.PI * u)]; };
export const PLATES = {
  gSurf: { text: "f의 그래프: −2 ≤ x, y ≤ 2인 모든 점 (x, y, f(x, y)). 그 위의 격자선은 x = 상수, y = 상수인 단면입니다.", facts: () => [['top', '(0, 0, 3)'], ['f(1, 1)', `${M.Z0}`]] },
  gPoint: { text: "바닥 위의 입력 (x, y)와 높이로 나타낸 출력 f(x, y). 입력이 움직이면 빨간 점이 곡면 위를 따라갑니다.", facts: s => { const [x, y] = gx(s); return [["(x, y)", `(${f(x)}, ${f(y)})`], ['f(x, y)', f(M.F(x, y), 3)]]; } },
  lSurf: { text: "등위선이 비쳐 보이도록 흐리게 그린 언덕.", facts: () => [['top', "(0, 0)에서 z = 3"]] },
  lCurves: { text: "언덕이 높이 0.5, 1, 1.5, 2, 2.5에 있는 곡선들. 각각 기울어진 타원입니다.", facts: () => [['levels', M.LEVELS.join(', ')]] },
  lMap: { text: "같은 곡선을 바닥에 그린 것: 등고선 지도. 높이 간격이 같으므로 곡선이 촘촘한 곳은 언덕이 가파릅니다.", facts: () => [["높이 간격", '0.5']] },
  lPlane: { text: "위아래로 움직이는 평면 z = c. 언덕과 등위선 f(x, y) = c를 따라 만나고, c > 3이면 언덕과 아예 만나지 않습니다.", facts: s => [['c', f(s.level)], ["언덕과 만난다", s.level < 3 ? "타원을 따라" : "꼭대기에서만"]] },
  mSurf: { text: "g(x, y) = 2xy/(x² + y²) = sin 2θ. 원점에서 나가는 각 반직선을 따라 일정하므로 곡면은 비틀린 경사로이고, −1에서 1까지의 모든 높이가 원점에 몰립니다.", facts: () => [["y = x 위에서", '1'], ["y = −x 위에서", '−1'], ["축 위에서", '0']] },
  mRays: { text: "θ = 0, π/8, π/4, 3π/8, π/2, 3π/4인 반직선을 따라 원점으로 들어가는 6개의 점. 각각 자기 높이 sin 2θ를 끝까지 유지합니다.", facts: s => [["원점으로부터의 거리", f(s.limit)], ['heights', M.RAYS.map(t => f(Math.sin(2 * t))).join(', ')]] },
  mHole: { text: "−1과 1 사이의 모든 높이가 어떤 경로를 따른 극한이므로, 원점에서 g를 연속으로 만들 수 있는 값은 하나도 없습니다.", facts: () => [['limit', "존재하지 않음"]] },
  pSurf: { text: "언덕. 기울기는 바라보는 방향에 따라 달라지므로 하나의 “도함수”가 없고, 변수마다 편도함수가 하나씩 있습니다.", facts: () => [['f(1, 1)', `${M.Z0}`]] },
  pX: { text: "평면 y = 1은 언덕을 z = f(x, 1) = 2.5 − x²/4 + x/4를 따라 자릅니다. 이 곡선의 접선은 각 점에서 기울기 ∂f/∂x를 가집니다.", facts: s => [['x', f(s.partial)], ['f(x, 1)', f(M.F(s.partial, M.Y0), 3)], ['∂f/∂x', f(M.FX(s.partial, M.Y0), 3)]] },
  pY: { text: "평면 x = 1은 언덕을 z = f(1, y)를 따라 자릅니다. y = 1에서 그 접선의 기울기는 ∂f/∂y = −3/4입니다.", facts: () => [["f_y(1, 1)", '−0.75'], ["f_x(1, 1)", '−0.25']] },
  tSurf: { text: "사방에서 접평면으로부터 휘어 나가는 언덕: 위로 오목하지 않고 아래로 볼록합니다.", facts: () => [['f_xx', '−1/2'], ['f_yy', '−1']] },
  tPlane: { text: "(1, 1, 2.5)에서의 접평면. 두 단면의 접선을 모두 포함하므로 기울기가 f_x와 f_y입니다.", facts: () => [["x 방향 기울기", '−1/4'], ["y 방향 기울기", '−3/4']] },
  tGap: { text: "(1, 1)을 도는 점 위에서 평면과 언덕 사이의 수직 간격. 거리를 절반으로 줄이면 간격은 약 4분의 1로 줄어듭니다.", facts: s => { const [x, y] = s.tplane; return [["(1, 1)로부터의 거리", f(Math.hypot(x - 1, y - 1))], ["L − f", f(M.L(x, y) - M.F(x, y), 4)]]; } },
  cSurf: { text: "흐리게 그린 언덕과 그 위의 산책로.", facts: () => [['top', '(0, 0, 3)']] },
  cFloor: { text: "바닥 위의 경로: t가 0에서 2π까지 갈 때 한 바퀴 도는 반지름 1.5인 원.", facts: s => [["(x, y)", `(${f(M.PX(s.chain))}, ${f(M.PY(s.chain))})`]] },
  cLift: { text: "같은 경로를 언덕 위로 들어 올린 것. 언덕이 둥글지 않으므로 오르내립니다. 경로가 가파른 y 방향을 지나는 곳에서 가장 낮습니다.", facts: s => [['z', f(M.PZ(s.chain), 3)]] },
  cVel: { text: "걷는 사람의 속도를 원래 길이의 0.7배로 그렸습니다. 오르는 속도 dz/dt는 연쇄법칙에서 나옵니다: f_x dx/dt + f_y dy/dt.", facts: s => { const t = s.chain; return [['dx/dt', f(-M.RP * Math.sin(t))], ['dy/dt', f(M.RP * Math.cos(t))], ['dz/dt', f(M.dzdt(t), 3)]]; } },
};
