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
    kicker: "7장", title: "선속, 스토크스, 발산", sub: "곡면을 통과하는 흐름",
    body: `
      <p class="lede">6장에서는 곡선을 <i>따라</i> 장을 더했습니다. 이 장에서는 곡면을 <i>통과하는</i> 양을 더합니다. 1초에 그물을 지나는 물의 양, 닫힌 상자에서 나가는 전기장의 양 같은 것입니다. 그 합이 <b>플럭스</b>입니다.</p>
      <p>그림은 반지름 2인 구에서 나가는 <b>F</b> = ⟨<i>x</i>, <i>y</i>, <i>z</i>⟩를 보여 줍니다. 각 점에서 장은 곡면을 정면으로 지납니다.</p>
      <p>장의 새 미분 두 가지, <b>발산</b>과 <b>회전</b>은 마지막 두 큰 정리로 이어집니다. <b>스토크스 정리</b>는 곡면을 통과하는 회전을 그 가장자리를 도는 순환과 연결합니다. <b>발산 정리</b>는 닫힌 곡면에서 나가는 플럭스를 그 안쪽의 발산과 연결합니다.</p>`,
    cam: cam('flux', [0, 0, 0], 140, 22, 15), lit: 'xArrows', look: {}, scene: 'flux',
    fig: "구에서 나가는 F = ⟨x, y, z⟩",
  },
  {
    kicker: '7.1', title: "회전과 발산", sub: "장이 어떻게 돌고 퍼지는가",
    body: `
      <p class="lede"><b>F</b> = ⟨<i>P</i>, <i>Q</i>, <i>R</i>⟩에 대해 ∇ = ⟨∂/∂<i>x</i>, ∂/∂<i>y</i>, ∂/∂<i>z</i>⟩를 벡터처럼 다룹니다. <b>F</b>와의 내적이 <b>발산</b>이고, 외적이 <b>회전</b>입니다.</p>
      <div class="eq">${tex(String.raw`\operatorname{div}\mathbf F = \nabla\cdot\mathbf F = P_x + Q_y + R_z`)}</div>
      <div class="eq">${tex(String.raw`\begin{aligned}\nabla\times\mathbf F = \langle &R_y - Q_z,\\ &P_z - R_x,\ Q_x - P_y\rangle\end{aligned}`)}</div>
      <p>발산은 수입니다. 한 점에서 흐름이 얼마나 빨리 퍼져 나가는지를 나타냅니다. 회전은 벡터입니다. 방향은 아주 작은 물레바퀴가 도는 축이고, 길이는 바퀴 회전 속도의 두 배입니다.</p>
      <p>나선형 장 <b>S</b> = ⟨<i>x</i> − <i>y</i>, <i>x</i> + <i>y</i>, 0⟩는 div <b>S</b> = 1 + 1 = 2, curl <b>S</b> = ⟨0, 0, 1 − (−1)⟩ = ⟨0, 0, 2⟩입니다. 입자들은 바깥으로 나선을 그리며 가고, 바퀴는 1라디안/초로 돕니다.</p>
      ${rows(['field', 'div', 'curl'], [["⟨<i>x</i>, <i>y</i>, <i>z</i>⟩", '3', '<b>0</b>'], ["⟨−<i>y</i>, <i>x</i>, 0⟩", '0', '⟨0, 0, 2⟩'], ["⟨<i>x</i> − <i>y</i>, <i>x</i> + <i>y</i>, 0⟩", '2', '⟨0, 0, 2⟩']])}
      <p>매끄러운 <i>f</i>와 <b>F</b>에 대해 두 항등식이 성립합니다. curl(∇<i>f</i>) = <b>0</b>이므로 기울기장은 결코 회전하지 않고, div(curl <b>F</b>) = 0입니다.</p>`,
    cam: cam('spiral', [0, 0, 0.3], 150, 50, 15), lit: 'dWheel', look: {}, scene: 'spiral',
    fig: "퍼지면서 동시에 돈다",
  },
  {
    kicker: '7.2', title: "매개변수 곡면과 넓이", sub: "직사각형에서 만든 곡면",
    body: `
      <p class="lede">곡선에는 매개변수가 하나, 곡면에는 둘이 필요합니다. <b>r</b>(<i>u</i>, <i>v</i>)는 <i>uv</i>평면의 영역을 공간의 곡면으로 보냅니다. <i>x</i>² + <i>y</i>² ≤ 1에서 포물면 <i>z</i> = <i>x</i>² + <i>y</i>²은 다음과 같습니다.</p>
      <div class="eq">${tex(String.raw`\mathbf r(u, \theta) = \langle u\cos\theta,\ u\sin\theta,\ u^2\rangle`)}</div>
      <p>여기서 0 ≤ <i>u</i> ≤ 1, 0 ≤ θ ≤ 2π입니다. 작은 Δ<i>u</i> × Δθ 직사각형은 변이 <b>r</b><sub><i>u</i></sub>Δ<i>u</i>, <b>r</b><sub>θ</sub>Δθ인 거의 평행사변형인 조각으로 옮겨집니다. 그 넓이는 |<b>r</b><sub><i>u</i></sub> × <b>r</b><sub>θ</sub>| Δ<i>u</i> Δθ이므로</p>
      <div class="eq">${tex(String.raw`\text{Area} = \iint_D |\mathbf r_u \times \mathbf r_\theta|\,du\,d\theta`)}</div>
      <p>여기서 <b>r</b><sub><i>u</i></sub> × <b>r</b><sub>θ</sub> = ⟨−2<i>u</i>² cos θ, −2<i>u</i>² sin θ, <i>u</i>⟩이고, 길이는 <i>u</i>√(1 + 4<i>u</i>²)입니다.</p>
      <div class="eq">${tex(String.raw`\begin{aligned}&\int_0^{2\pi}\!\!\int_0^1 u\sqrt{1+4u^2}\,du\,d\theta\\ &\quad= \frac{\pi(5\sqrt5 - 1)}{6} \approx ${f(M.PAR_AREA, 3)}\end{aligned}`)}</div>
      <p>벡터 <b>r</b><sub><i>u</i></sub> × <b>r</b><sub>θ</sub>는 곡면의 <b>법선</b>이기도 하며, 7.3에서 필요합니다. 그래프 <i>z</i> = <i>g</i>(<i>x</i>, <i>y</i>)에서는 공식이 ∬ √(1 + <i>g<sub>x</sub></i>² + <i>g<sub>y</sub></i>²) <i>dA</i>가 됩니다.</p>`,
    cam: cam('surf', [0, 0, 0.7], 150, 46, 14), lit: 'pVecs', look: {}, scene: 'surf',
    fig: "조각 하나: |r_u × r_θ| Δu Δθ",
  },
  {
    kicker: '7.3', title: "곡면을 통과하는 플럭스", sub: "F · n의 면적분",
    body: `
      <p class="lede"><b>F</b>가 유체의 속도라면, 작은 조각을 1초에 지나는 양은 <b>F</b>의 단위 법선 <b>n</b> 방향 성분에 조각의 넓이를 곱한 값입니다. 이것을 모두 더한 것이 <b>플럭스</b>입니다.</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\iint_S \mathbf F\cdot\mathbf n\,dS &= \iint_D \mathbf F(\mathbf r)\cdot(\mathbf r_u\times\mathbf r_v)\\ &\qquad du\,dv\end{aligned}`)}</div>
      <p>둘째 꼴에는 단위벡터가 필요 없습니다. <b>r</b><sub><i>u</i></sub> × <b>r</b><sub><i>v</i></sub>에 방향과 넓이가 모두 들어 있기 때문입니다. 곡면에는 한쪽 면을 고르는 <b>방향</b>이 있어야 하며, 닫힌 곡면에서는 바깥쪽입니다. <b>n</b>을 뒤집으면 부호가 바뀝니다.</p>
      <p><b>구에서 나가는 플럭스.</b> 반지름 2인 구에서 <b>F</b> = ⟨<i>x</i>, <i>y</i>, <i>z</i>⟩는 길이 2로 곧장 바깥을 향하므로 <b>F</b> · <b>n</b> = 2입니다. 플럭스는 2에 넓이 16π를 곱한 값입니다.</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\iint_S \mathbf F\cdot\mathbf n\,dS &= 2\cdot 16\pi = 32\pi\\ &\approx ${f(M.SPH_FLUX, 2)}\end{aligned}`)}</div>
      <p><b>포물면을 통해 위로.</b> <b>F</b> = ⟨0, 0, 1⟩이면 <b>F</b> · (<b>r</b><sub><i>u</i></sub> × <b>r</b><sub>θ</sub>) = <i>u</i>이고 ∬ <i>u du d</i>θ = π입니다. 일정한 수직 흐름은 그릇을 지나는 양이 그 밑의 평평한 원판을 지나는 양과 정확히 같습니다.</p>`,
    cam: cam('flux', [0, 0, 0], 150, 28, 14), lit: 'xPatch', look: {}, scene: 'flux',
    fig: "플럭스 = 2 × 16π",
  },
  {
    kicker: '7.4', title: "스토크스 정리", sub: "곡면을 통과하는 회전, 가장자리로부터",
    body: `
      <p class="lede"><i>S</i>를 방향이 있는 곡면이고 가장자리가 닫힌 곡선 <i>C</i>라 합시다. 그 방향은, 머리를 <b>n</b> 쪽으로 두고 <i>C</i>를 따라 걸을 때 <i>S</i>가 왼쪽에 오도록 잡습니다. 그러면</p>
      <div class="eq">${tex(String.raw`\oint_C \mathbf F\cdot d\mathbf r = \iint_S (\nabla\times\mathbf F)\cdot\mathbf n\,dS`)}</div>
      <p>이것은 평평한 영역을 공간으로 들어 올린 그린 정리입니다. 작은 조각 하나하나의 회전은 공유하는 변에서 이웃의 회전과 상쇄되어 바깥 가장자리만 남습니다.</p>
      <p>소용돌이 <b>F</b> = ⟨−<i>y</i>, <i>x</i>, 0⟩와, <i>xy</i>평면에서 위에서 볼 때 반시계 방향인 반지름 2인 원 <i>C</i>를 잡습니다. <i>C</i> 위에서 <b>F</b> · <b>r</b>′ = 4이므로 순환은 4 · 2π = 8π ≈ ${f(M.EDGE_WORK, 3)}입니다.</p>
      <p>오른쪽에서는 curl <b>F</b> = ⟨0, 0, 2⟩가 평평한 원판에서 완전한 반구까지 부풀어 오르는 곡면을 통과합니다. 각 조각은 바닥에 드리운 그림자의 2배만큼을 통과시킵니다. 그림자의 합은 늘 4π이므로, 회전의 플럭스는 매번 8π입니다.</p>
      <p>따라서 가장자리가 같은 두 곡면은 회전의 플럭스가 같습니다. 구멍이 없는 영역에서 회전이 없는 장은 모든 닫힌 곡선을 따른 순환이 0이며, 이것은 6.4의 보존장 판정법과 같은 이야기입니다.</p>`,
    cam: cam('stokes', [0, 0, 0.8], 135, 22, 15), lit: 'kCap', look: {}, scene: 'stokes',
    fig: "어떤 뚜껑이든 똑같은 8π",
  },
  {
    kicker: '7.5', title: "발산 정리", sub: "나가는 플럭스는 안에서 만들어진 양과 같다",
    body: `
      <p class="lede"><i>E</i>를 경계 <i>S</i>가 닫힌 곡면인 입체라 하고, <b>n</b>은 바깥쪽을 향한다고 합시다. 그러면</p>
      <div class="eq">${tex(String.raw`\iint_S \mathbf F\cdot\mathbf n\,dS = \iiint_E \operatorname{div}\mathbf F\,dV`)}</div>
      <p>발산은 한 점에서 유체가 만들어지는 비율입니다. 안에서 만들어진 것은 모두 곡면을 통해 나가야 합니다.</p>
      <p><b>공.</b> <b>F</b> = ⟨<i>x</i>, <i>y</i>, <i>z</i>⟩이면 div <b>F</b> = 3입니다. 반지름 2인 공에서 3에 부피 32π/3을 곱하면 32π이고, 이것은 7.3에서 구를 건드리지 않고 구한 플럭스입니다.</p>
      <p><b>정육면체.</b> [0, 1]³에서 <b>F</b> = ⟨<i>x</i>², <i>y</i>², <i>z</i>²⟩이면 ∭ (2<i>x</i> + 2<i>y</i> + 2<i>z</i>) <i>dV</i> = 1 + 1 + 1 = ${M.CUBE}입니다. 면별로 보면 <i>x</i>, <i>y</i>, <i>z</i> = 1인 면은 각각 1씩 내보내고, 0인 면은 아무것도 내보내지 않습니다.</p>
      <p>이 책의 모든 정리는 한 가지 꼴입니다. 영역 위에서 도함수를 적분한 값은 그 경계에서의 함수 값과 같습니다.</p>
      ${rows(['theorem', 'inside', 'boundary'], [['FTC', "∫ <i>f</i> ′ <i>dx</i>", "<i>f</i>(<i>b</i>) − <i>f</i>(<i>a</i>)"], ["선적분", "∫ ∇φ · <i>d</i><b>r</b>", "φ(끝) − φ(시작)"], ["그린 정리, 스토크스 정리", "∬ curl <b>F</b> · <b>n</b> <i>dS</i>", "∮ <b>F</b> · <i>d</i><b>r</b>"], ['divergence', "∭ div <b>F</b> <i>dV</i>", "∯ <b>F</b> · <b>n</b> <i>dS</i>"]])}`,
    cam: cam('div', [0, 0, 0], 140, 22, 15), lit: 'vFlow', look: {}, scene: 'div',
    fig: "안에서 만들어져 밖으로 흐른다",
  },
];

export const PLATES = {
  dArrows: { text: "S = ⟨x − y, x + y, 0⟩을 원래 길이의 0.15배로 그렸습니다. 각 화살표는 일부는 원점에서 멀어지는 쪽, 일부는 원점을 도는 쪽을 향합니다.", facts: () => [["div S", '2'], ["curl S", '⟨0, 0, 2⟩']] },
  dFlow: { text: "속도 S로 움직이는 입자. 각각 r = r₀eᵗ로 바깥으로 나선을 그리며 1라디안/초로 돕니다. 입자 한 무리의 넓이는 단위 넓이당 div S = 2의 비율로 커집니다.", facts: () => [['r(t)', 'r₀eᵗ'], ['θ(t)', "θ₀ + t"]] },
  dWheel: { text: "흐름 속의 물레바퀴는 회전의 절반인 1라디안/초로, 회전 벡터를 축으로 돕니다.", facts: s => [['angle', `${f(s.spiral, 2)} rad`], ["curl S", '⟨0, 0, 2⟩']] },
  pSurf: { text: "r(u, θ)로 나타낸 x² + y² ≤ 1에서의 포물면 z = x² + y². 격자선은 u = 상수, θ = 상수입니다.", facts: () => [['area', `π(5√5 − 1)/6 ≈ ${f(M.PAR_AREA, 3)}`]] },
  pPatch: { text: "uθ평면의 작은 직사각형(1/5 × π/6)의 상. 거의 평행사변형입니다.", facts: s => { const u = s.surfU + 0.1; return [['u', f(u)], ["넓이 ≈", f(u * Math.sqrt(1 + 4 * u * u) * 0.2 * Math.PI / 6, 4)]]; } },
  pVecs: { text: "r_u와 r_θ(먹색)가 조각을 이룹니다. 두 벡터의 외적(빨강)은 곡면의 법선이고, 그 길이는 단위 u θ당 넓이입니다.", facts: s => { const u = s.surfU + 0.1; return [["|r_u × r_θ|", f(u * Math.sqrt(1 + 4 * u * u), 3)]]; } },
  xSphere: { text: "바깥쪽으로 방향을 잡은 반지름 2인 구.", facts: () => [['area', `16π ≈ ${f(M.SPH_AREA, 2)}`]] },
  xArrows: { text: "구 위의 점에서의 F = ⟨x, y, z⟩. 그곳에서 F는 2n과 같으므로 모든 점에서 F · n = 2입니다.", facts: () => [["F · n", '2'], ['flux', `32π ≈ ${f(M.SPH_FLUX, 2)}`]] },
  xPatch: { text: "구의 한 조각과 그 법선. 그것을 통과하는 플럭스는 F · n = 2에 조각의 넓이를 곱한 값입니다.", facts: s => [["조각의 넓이", f(4 * 0.4 * (Math.cos(s.fluxP) - Math.cos(s.fluxP + 0.32)), 3)]] },
  kCap: { text: "가장자리가 반지름 2인 원인 곡면. 높이가 0(원판)에서 2(반구)로 변합니다.", facts: s => [['top', f(M.RC * s.stokes)], ["∬ curl F · n dS", `8π ≈ ${f(M.CAP_FLUX, 3)}`]] },
  kCurl: { text: "곡면 위의 점에서의 curl F = ⟨0, 0, 2⟩. 각 조각에서 그 조각이 바닥에 드리운 그림자의 2배만큼을 나릅니다.", facts: () => [["그림자의 넓이", '4π']] },
  kEdge: { text: "위에서 볼 때 반시계 방향인 가장자리. 한 바퀴 내내 F · r′ = 4입니다.", facts: () => [["∮ F · dr", `8π ≈ ${f(M.EDGE_WORK, 3)}`]] },
  vBall: { text: "반지름 2인 공과 그 경계인 구.", facts: () => [['volume', `32π/3 ≈ ${f(32 * Math.PI / 3, 3)}`]] },
  vFlow: { text: "F = ⟨x, y, z⟩에 실린 입자들이 중심에서 쏟아져 나옵니다. 어디서나 div F = 3이므로 공은 1초에 3 × 32π/3 = 32π만큼을 만들고, 그 전부가 구를 통과합니다.", facts: () => [["∭ div F dV", `32π ≈ ${f(M.BALL, 2)}`]] },
};
