// Chapter 1 of Statics, page by page: force vectors (after the order of a first engineering-mechanics course:
// scalars and vectors, the parallelogram law, components, Cartesian vectors, position vectors, the dot product).
// Text on the left page; on the right, the camera, the lit scene and what is shown. Numbers from model.js.
import * as M from './model.js';
import { STATIONS } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 1) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const P = M.PAR, C = M.CMP, CA = M.CART, PL = M.POLE, D = M.DOT;
const cam = (k, y, o = {}) => ({ target: [STATIONS[k] + (o.dx ?? 0), y, o.dz ?? 0], az: o.az ?? -8, el: o.el ?? 8, dist: o.dist ?? 13 });
const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;

export const PAGES = [
  {
    kicker: "1장", title: "힘 벡터", sub: "힘이란 무엇이며 힘은 어떻게 더해지는가",
    body: `
      <p class="lede"><b>정역학</b>은 가속하지 않는 물체, 즉 다리, 크레인, 선반, 뼈 등을 다루는 학문이다. 여기서 모든 문제는 하나의 요구로 귀결된다. 물체에 작용하는 힘이 균형을 이루어야 한다는 것이다.</p>
      <p>그러니 먼저 힘이 무엇인지 보자. 힘은 <b>벡터</b>이다. <b>크기</b>(얼마나 센가, 단위는 뉴턴), <b>방향</b>(각도 또는 힘이 작용하는 직선), <b>작용점</b>(물체에서 힘이 작용하는 곳)을 가진다.</p>
      <p>질량이나 길이 같은 스칼라는 크기만 있다. 스칼라 둘은 수처럼 더해지지만, 힘 둘은 그렇지 않다. 300 N의 당김과 400 N의 당김을 합하면 둘 사이의 각에 따라 100 N에서 700 N 사이의 어떤 값도 될 수 있다.</p>
      <p>그림에서는 ${M.EYE.F} N의 힘 하나가 아이볼트를 당기며, 그 방향이 <i>x</i>축에서 반시계 방향으로 잰 ${M.EYE.a0}°에서 ${M.EYE.a1}°까지 변한다. 크기는 변하지 않지만 볼트에 미치는 효과는 달라진다.</p>`,
    cam: cam('eyebolt', 1.3), lit: 'eyebolt', scene: 'eyebolt', look: {},
    fig: "아이볼트에 작용하는 하나의 힘",
  },
  {
    kicker: '1.1', title: "평행사변형 법칙", sub: "두 힘 더하기",
    body: `
      <p class="lede">한 점에 작용하는 두 힘은 그 둘이 만드는 평행사변형의 대각선으로 더해진다. 이 대각선이 <b>합력</b> <b>F</b><sub>R</sub>이다.</p>
      <p>평행사변형의 절반은 삼각형이다. <b>F</b><sub>2</sub>를 평행이동하여 꼬리를 <b>F</b><sub>1</sub>의 머리에 두면(머리와 꼬리를 잇는 방식), <b>F</b><sub>R</sub>은 처음 꼬리에서 마지막 머리까지 이어진다. 그러면 삼각형에 대한 두 법칙으로 답이 나온다.</p>
      <div class="eq">${tex(String.raw`F_R^2 = F_1^2 + F_2^2 - 2F_1F_2\cos\phi`)}</div>
      <div class="eq">${tex(String.raw`\frac{F_2}{\sin\alpha} = \frac{F_R}{\sin\phi}`)}</div>
      <p>여기서 φ는 삼각형에서 두 변 사이의 각으로, 이 경우 180° − ${P.between}° = ${P.inner}°이다.</p>
      ${tbl(['', 'magnitude', 'direction'], [["<b>F</b><sub>1</sub>", `${P.F1} N`, `${P.a1}°`], ["<b>F</b><sub>2</sub>", `${P.F2} N`, `${P.a2}°`], ["<b>F</b><sub>R</sub>", `${f(P.R)} N`, `${f(P.aR)}°`]])}
      <p>사인법칙에 따르면 <b>F</b><sub>R</sub>은 <b>F</b><sub>1</sub>보다 ${f(P.alpha)}° 더 나아가 있으므로 ${P.a1}° + ${f(P.alpha)}° = ${f(P.aR)}°이다. ${f(P.R)} N이 ${P.F1} + ${P.F2} = ${P.F1 + P.F2} N보다 작음에 주목하자. 각을 이루는 힘들은 서로 일부가 상쇄된다.</p>`,
    cam: cam('parallelogram', 1.5, { dx: -0.4 }), lit: 'parallelogram', scene: 'parallelogram', look: {},
    fig: "평행사변형 법칙",
  },
  {
    kicker: '1.2', title: "직교 성분", sub: "하나의 힘을 둘로",
    body: `
      <p class="lede">평면 안의 어떤 힘이든 서로 수직인 두 <b>성분</b>으로 바꿀 수 있고, 두 성분을 더하면 원래 힘이 된다. <b>F</b> = <i>F</i><sub>x</sub><b>i</b> + <i>F</i><sub>y</sub><b>j</b>.</p>
      <p><i>x</i>축에서 잰 각 θ가 있으면 <i>F</i><sub>x</sub> = <i>F</i> cos θ, <i>F</i><sub>y</sub> = <i>F</i> sin θ이다. 그림에는 각 대신 기울기 삼각형이 주어지는 경우가 많고, 그러면 삼각함수가 필요 없다. 각 성분은 힘에 (그 변)/(빗변)을 곱한 값이다.</p>
      <p>이 ${C.F} N 힘은 ${C.rise}-${C.run}-${C.hyp} 경사를 따라 작용한다.</p>
      <div class="eq">${tex(String.raw`F_x = 500\left(\tfrac{4}{5}\right) = 400\ \text{N}, \quad F_y = 500\left(\tfrac{3}{5}\right) = 300\ \text{N}`)}</div>
      <p>확인: √(${f(C.Fx, 0)}² + ${f(C.Fy, 0)}²) = ${f(Math.hypot(C.Fx, C.Fy), 0)} N이고, 각은 tan⁻¹(3/4) = ${f(C.a, 2)}°이다.</p>
      <p>성분의 부호는 방향을 나타낸다. 왼쪽을 향하는 힘은 <i>F</i><sub>x</sub>가 음수이다. 부호는 잊어버리기 쉬운 그림이 아니라 수에 담아 두자.</p>`,
    cam: cam('components', 1.3, { dx: -0.2 }), lit: 'components', scene: 'components', look: {},
    fig: "500 N 힘과 그 성분",
  },
  {
    kicker: '1.3', title: "여러 힘 더하기", sub: "성분끼리 더한다",
    body: `
      <p class="lede">힘이 셋 이상이면 평행사변형은 번거롭다. 모든 힘을 성분으로 분해하고, <i>x</i> 성분끼리, <i>y</i> 성분끼리 더한 다음, 하나의 합력으로 다시 합친다.</p>
      ${tbl(['force', "<i>F</i><sub>x</sub> (N)", "<i>F</i><sub>y</sub> (N)"], [
        ...M.SUM.map(s => [`${s.name} = ${s.F} N`, f(s.x), f(s.y)]),
        ["<b>합</b>", `<b>${f(M.SUMX)}</b>`, `<b>${f(M.SUMY)}</b>`]])}
      <p><b>F</b><sub>3</sub>은 12-5-13 경사를 따라 오른쪽 아래를 향하므로 그 성분은 260(12/13) = 240 N과 −260(5/13) = −100 N이다.</p>
      <div class="eq">${tex(String.raw`F_R = \sqrt{(\Sigma F_x)^2 + (\Sigma F_y)^2}, \quad \theta = \tan^{-1}\frac{\Sigma F_y}{\Sigma F_x}`)}</div>
      <p>따라서 <i>F</i><sub>R</sub> = ${f(M.SUMR)} N이고 <i>x</i>축 위로 ${f(M.SUMA)}°이다. 그림에서는 힘들을 머리와 꼬리로 이어 붙이면 빨간 합력이 다각형을 닫는다. 같은 답을 그림으로 그린 것이다.</p>`,
    cam: cam('sum', 1.4, { dx: -0.2 }), lit: 'sum', scene: 'sum', look: {},
    fig: "머리와 꼬리를 이어 더한 세 힘",
  },
  {
    kicker: '1.4', title: "3D 직교 벡터", sub: "세 성분과 세 각",
    body: `
      <p class="lede">공간에서 힘은 세 성분을 가진다. <b>F</b> = <i>F</i><sub>x</sub><b>i</b> + <i>F</i><sub>y</sub><b>j</b> + <i>F</i><sub>z</sub><b>k</b>이며, 이는 대각선이 그 힘인 상자의 모서리이다.</p>
      <p>방향은 +<i>x</i>, +<i>y</i>, +<i>z</i>축과 이루는 <b>좌표 방향각</b> α, β, γ로 주어진다. 이 각들의 코사인은 단위벡터 <b>u</b> = <b>F</b>/<i>F</i>의 성분이므로 서로 연결되어 있다.</p>
      <div class="eq">${tex(String.raw`\cos^2\alpha + \cos^2\beta + \cos^2\gamma = 1`)}</div>
      <p>이 ${CA.F} N 힘은 α = ${CA.alpha}°, β = ${CA.beta}°이다. 그러면 cos²γ = 1 − 0.25 − 0.5 = 0.25이므로 cos γ = ±0.5이고, 힘이 위를 향하므로 γ = ${f(CA.gamma, 0)}°이다.</p>
      ${tbl(['component', 'value'], [["<i>F</i><sub>x</sub> = <i>F</i> cos α", `${f(CA.Fx)} N`], ["<i>F</i><sub>y</sub> = <i>F</i> cos β", `${f(CA.Fy)} N`], ["<i>F</i><sub>z</sub> = <i>F</i> cos γ", `${f(CA.Fz)} N`]])}
      <p>정역학에서는 여기서처럼 <i>z</i>축을 위로 그린다. 3D 힘의 합성은 1.3과 똑같고, 열이 하나 더 늘 뿐이다.</p>`,
    cam: cam('cartesian', 1.0, { az: -32, el: 18, dist: 11 }), lit: 'cartesian', scene: 'cartesian', look: {},
    fig: "900 N 힘과 그 성분 상자",
  },
  {
    kicker: '1.5', title: "직선을 따르는 힘", sub: "위치벡터와 F = F u",
    body: `
      <p class="lede">케이블과 버팀대는 자기 길이를 따라 당긴다. 그림에 각 대신 두 점이 주어지면, 힘을 그 크기에 직선을 따르는 단위벡터를 곱한 것으로 쓴다.</p>
      <p>지지 케이블이 높이 ${PL.A[2]} m 기둥의 꼭대기 A (${PL.A.join(', ')}) m에서 닻 B (${PL.B.join(', ')}) m까지 이어져 ${f(PL.F / 1000)} kN으로 당긴다. A에서 B까지의 <b>위치벡터</b>는 머리에서 꼬리를 뺀 것이다.</p>
      <div class="eq">${tex(String.raw`\mathbf r_{AB} = \{4\,\mathbf i + 4\,\mathbf j - 7\,\mathbf k\}\ \text{m}`)}</div>
      <div class="eq">${tex(String.raw`r_{AB} = \sqrt{4^2+4^2+7^2} = 9\ \text{m}`)}</div>
      <p>길이로 나누면 단위벡터가 되고, 여기에 힘을 곱한다.</p>
      <div class="eq">${tex(String.raw`\mathbf F = 1800\left(\tfrac{4}{9}\mathbf i + \tfrac{4}{9}\mathbf j - \tfrac{7}{9}\mathbf k\right)\ \text{N}`)}</div>
      <div class="eq">${tex(String.raw`\mathbf F = \{800\,\mathbf i + 800\,\mathbf j - 1400\,\mathbf k\}\ \text{N}`)}</div>
      <p>케이블은 기둥 꼭대기를 닻 쪽으로, 곧 바깥쪽, 옆쪽, 아래쪽으로 당긴다. 아래로 향하는 ${f(-PL.Fv[2], 0)} N 성분 때문에 지지 케이블이 달린 기둥에는 단단한 기초가 필요하다.</p>`,
    cam: cam('cable', 1.4, { az: -30, el: 12, dist: 12 }), lit: 'cable', scene: 'cable', look: {},
    fig: "기둥에서 닻까지의 지지 케이블",
  },
  {
    kicker: '1.6', title: "내적", sub: "힘이 한 직선을 따라 얼마나 작용하는가",
    body: `
      <p class="lede">두 벡터의 <b>내적</b> <b>A</b> · <b>B</b> = <i>A</i><sub>x</sub><i>B</i><sub>x</sub> + <i>A</i><sub>y</sub><i>B</i><sub>y</sub> + <i>A</i><sub>z</sub><i>B</i><sub>z</sub> = <i>AB</i> cos θ는 정역학에 필요한 두 가지를 준다. 두 직선 사이의 각과, 힘의 한 직선 방향 성분이다.</p>
      <p>힘 <b>F</b> = {${D.F.map(c => f(c, 0)).join(', ')}} N이 (${D.u.join(', ')}) 방향으로 놓인 파이프에 작용하며, 그 단위벡터는 <b>u</b> = (2/7, 3/7, 6/7)이다. 파이프 방향 성분은 다음과 같다.</p>
      <div class="eq">${tex(String.raw`F_\parallel = \mathbf F\cdot\mathbf u = \tfrac{300(2) - 200(3) + 600(6)}{7}`)}</div>
      <div class="eq">${tex(String.raw`F_\parallel = \tfrac{3600}{7} = 514.3\ \text{N}`)}</div>
      <p>힘의 크기는 √(300² + 200² + 600²) = ${f(D.Fm, 0)} N이므로 힘과 파이프 사이의 각은 cos⁻¹(${f(D.par)}/${f(D.Fm, 0)}) = ${f(D.theta)}°이고, 파이프에 수직인 성분은 √(${f(D.Fm, 0)}² − ${f(D.par)}²) = ${f(D.perp)} N이다.</p>
      <p>파이프 방향 성분은 파이프를 길이 방향으로 당기고, 수직 성분은 파이프를 휘게 한다. 3장에서는 같은 곱으로 한 축에 대한 모멘트를 구한다.</p>`,
    cam: cam('dot', 2.0, { dx: -0.2, az: -26, el: 14, dist: 11 }), lit: 'dot', scene: 'dot', look: {},
    fig: "파이프에 투영한 힘",
  },
];

export const PLATES = {
  eyebolt: { text: `하나의 힘, 알아야 할 세 가지: ${M.EYE.F} N, <i>x</i>축에서 잰 각, 그리고 힘이 작용하는 아이볼트. 여기서는 각만 변한다.`,
    facts: s => { const a = M.eyeAt(M.T(s, 'eyebolt')), [x, y] = M.polar(M.EYE.F, a); return [['magnitude', `${M.EYE.F} N`], ['direction', `${f(a)}°`], ["<i>F</i><sub>x</sub>", `${f(x)} N`], ["<i>F</i><sub>y</sub>", `${f(y)} N`]]; } },
  parallelogram: { text: "한 점에 작용하는 두 힘과 그 합력: 두 힘이 만드는 평행사변형의 대각선, 또는 머리와 꼬리를 이은 삼각형의 세 번째 변.",
    facts: () => [["<i>F</i><sub>1</sub>", `${P.F1} N, ${P.a1}°`], ["<i>F</i><sub>2</sub>", `${P.F2} N, ${P.a2}°`], ["<i>F</i><sub>R</sub>", `${f(P.R)} N, ${f(P.aR)}°`]] },
  components: { text: "힘과, 더하면 원래 힘이 되는 서로 수직인 두 성분. 3-4-5 경사에서 두 성분은 힘의 4/5와 3/5이다.",
    facts: () => [["<i>F</i>", `${C.F} N`], ["<i>F</i><sub>x</sub> = <i>F</i>(4/5)", `${f(C.Fx, 0)} N`], ["<i>F</i><sub>y</sub> = <i>F</i>(3/5)", `${f(C.Fy, 0)} N`], ['angle', `${f(C.a, 2)}°`]] },
  sum: { text: "거싯 플레이트에 작용하는 세 힘을 머리와 꼬리로 이어 붙인 모습. 합력이 다각형을 닫으며, 합력의 성분은 각 힘의 성분을 더한 값이다.",
    facts: () => [["Σ<i>F</i><sub>x</sub>", `${f(M.SUMX)} N`], ["Σ<i>F</i><sub>y</sub>", `${f(M.SUMY)} N`], ["<i>F</i><sub>R</sub>", `${f(M.SUMR)} N`], ['direction', `${f(M.SUMA)}°`]] },
  cartesian: { text: "공간의 힘은 세 성분이 만드는 상자의 대각선이다. 방향각의 코사인은 그 단위벡터의 성분이다.",
    facts: () => [["α, β, γ", `${CA.alpha}°, ${CA.beta}°, ${f(CA.gamma, 0)}°`], ["<i>F</i><sub>x</sub>", `${f(CA.Fx)} N`], ["<i>F</i><sub>y</sub>", `${f(CA.Fy)} N`], ["<i>F</i><sub>z</sub>", `${f(CA.Fz)} N`]] },
  cable: { text: "기둥에 작용하는 케이블의 힘은 A에서 B를 향한다. 그 단위벡터는 r<sub>AB</sub>를 케이블의 길이로 나눈 것이다.",
    facts: () => [["<b>r</b><sub>AB</sub>", `(${PL.r.join(', ')}) m`], ['length', `${f(PL.L, 0)} m`], ["<b>F</b>", `(${PL.Fv.map(c => f(c, 0)).join(', ')}) N`]] },
  dot: { text: "힘은 파이프를 따르는 성분(F · u)과 파이프에 수직인 성분으로 나뉜다. 둘은 서로 수직이며 더하면 F가 된다.",
    facts: () => [["<i>F</i>", `${f(D.Fm, 0)} N`], ["파이프 방향", `${f(D.par)} N`], ["수직 방향", `${f(D.perp)} N`], ['angle', `${f(D.theta)}°`]] },
};
