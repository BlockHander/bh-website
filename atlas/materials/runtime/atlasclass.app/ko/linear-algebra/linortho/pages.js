// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every number comes from model.js.
import * as M from './model.js';
import { SPOT } from './world.js';
import { tex } from '../engine/tex.js';

const g = (x, n = 2) => { const r = +x.toFixed(n); return (r < 0 ? '−' : '') + Math.abs(r); };
const n = (x, d = 3) => String(+x.toFixed(d) || 0);
const NL = String.raw` \\ `;
const mt = A => String.raw`\begin{bmatrix} ${A.map(r => r.map(x => n(x)).join(' & ')).join(NL)} \end{bmatrix}`;
const cv = v => String.raw`\begin{bmatrix} ${v.map(x => n(x)).join(NL)} \end{bmatrix}`;
const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 3 } = {}) => ({ target: [SPOT[k][0] + dx, SPOT[k][1] + dy, 0], az, el, dist: dist * 1.38 });
const P = (k, s) => M.phase(k, s);
const ang = v => `⟨${v.map(x => g(x)).join(', ')}⟩`;
const XS = M.DATA.map(p => p[0]), YS = M.DATA.map(p => p[1]);
const DA = XS.map(x => [1, x]);

export const PAGES = [
  {
    kicker: "6단원", title: "직교성과 최소제곱법", sub: "가장 가까운 점은 수직인 점이다",
    body: `
      <p class="lede">측정값이 다섯 개 있습니다. ${M.DATA.map(p => `(${p[0]}, ${p[1]})`).join(', ')}. 이 모두를 지나는 직선은 없습니다. 행렬로 쓰면 모든 점을 지나는 직선 ${tex.inline("y = \\beta_0 + \\beta_1 x")}에 대한 연립방정식은 해가 없습니다. 그렇다면 <i>가장 좋은</i> 직선은 무엇일까요?</p>
      <p>그림은 시험 직선을 데이터의 중심을 지나게 흔들면서 각 점에서 직선이 놓치는 거리, 곧 <b>잔차</b>를 그립니다. 표준적인 답인 <b>최소제곱법</b>은 잔차의 제곱합이 가장 작아지는 직선을 고릅니다. 여기서는 ${tex.inline(`y = ${M.B0} + ${M.B1}x`)}이고, 제곱 오차의 합은 ${n(M.SSE)}입니다.</p>
      <p>그 뒤에는 기하학적 사실이 하나 있습니다. 직선이나 평면에서 주어진 점에 가장 가까운 점은 <b>수선</b>을 내려서 구하며, 선형대수는 몇 차원에서든 수선을 내릴 수 있습니다. 르장드르는 1805년에 이 방법을 발표했습니다. 가우스는 사라진 왜소행성 세레스가 어디에 다시 나타날지 예측하는 데 이 방법을 썼고, 세레스는 1801년 말에 다시 발견되었습니다.</p>`,
    cam: cam('open', 13.5, { az: 4, dy: 0.2 }), lit: 'oRes', look: {}, scene: 'open',
    fig: "시험 직선과 직선이 놓치는 것",
  },
  {
    kicker: '6.1', title: "내적, 길이, 직교성", sub: "u · v와 두 벡터 사이의 각",
    body: `
      <p class="lede">${tex.inline('\\mathbb{R}^n')}에서 <b>u</b>와 <b>v</b>의 <b>내적</b>(스칼라곱)은 ${tex.inline(String.raw`\mathbf{u} \cdot \mathbf{v} = \mathbf{u}^T\mathbf{v} = u_1v_1 + \cdots + u_nv_n`)}입니다. 이로부터 <b>길이</b> ${tex.inline(String.raw`\|\mathbf{v}\| = \sqrt{\mathbf{v} \cdot \mathbf{v}}`)}, <b>거리</b> ${tex.inline(String.raw`\|\mathbf{u} - \mathbf{v}\|`)}, 그리고 각이 나옵니다.</p>
      <div class="eq">${tex(String.raw`\mathbf{u} \cdot \mathbf{v} = \|\mathbf{u}\|\,\|\mathbf{v}\|\cos\theta`)}</div>
      <p>그림에서 ${tex.inline(String.raw`\mathbf{u} = ${cv(M.U)}`)}이고 ${tex.inline(String.raw`\|\mathbf{u}\| = \sqrt{10}`)}이며, 길이 ${M.VLEN}인 <b>v</b>가 돕니다. 내적은 θ가 예각인 동안 양수이고, 직각에서 0이며, 그 너머에서는 음수입니다. ${tex.inline(String.raw`\mathbf{u} \cdot \mathbf{v} = 0`)}일 때 <b>u</b>와 <b>v</b>는 <b>직교</b>합니다. ${tex.inline(String.raw`\langle -1, 3\rangle`)}의 경우는 ${tex.inline('3(-1) + 1(3) = 0')}입니다. 그러면 피타고라스 정리가 성립합니다. ${tex.inline(String.raw`\|\mathbf{u} + \mathbf{v}\|^2 = \|\mathbf{u}\|^2 + \|\mathbf{v}\|^2`)}.</p>
      <p>각의 공식에서 두 부등식이 나옵니다. ${tex.inline(String.raw`|\mathbf{u} \cdot \mathbf{v}| \le \|\mathbf{u}\|\,\|\mathbf{v}\|`)}(코시-슈바르츠)와 ${tex.inline(String.raw`\|\mathbf{u} + \mathbf{v}\| \le \|\mathbf{u}\| + \|\mathbf{v}\|`)}(삼각부등식)입니다.</p>
      <p>부분공간 <i>W</i>에 직교하는 모든 벡터의 집합은 그 <b>직교여공간</b> ${tex.inline('W^\\perp')}이며, 이것도 부분공간입니다. 그림에서 회색 직선은 Span{<b>u</b>}의 직교여공간입니다. ${tex.inline("A\\mathbf{x} = \\mathbf{0}")}의 각 방정식은 <i>A</i>의 한 행이 <b>x</b>에 직교한다는 뜻이므로</p>
      <div class="eq">${tex(String.raw`(\operatorname{Row} A)^\perp = \operatorname{Nul} A, \qquad (\operatorname{Col} A)^\perp = \operatorname{Nul} A^T`)}</div>
      <p>이 때문에 4단원에서 대칭행렬의 영직선이 열공간에 수직으로 서 있었습니다.</p>`,
    cam: cam('inner', 11, { az: 4, dy: 0.2 }), lit: 'iV', look: {}, scene: 'inner',
    fig: "u · v는 직각에서 부호가 바뀐다",
  },
  {
    kicker: '6.2', title: "직선 위로의 직교사영", sub: "ŷ = (y · u / u · u) u",
    body: `
      <p class="lede">영이 아닌 <b>u</b>가 주어지면 모든 <b>y</b>는 <b>u</b> 방향의 부분과 그에 직교하는 부분으로 나뉩니다. ${tex.inline(String.raw`\mathbf{y} = \hat{\mathbf{y}} + \mathbf{z}`)}. ${tex.inline(String.raw`(\mathbf{y} - c\mathbf{u}) \cdot \mathbf{u} = 0`)}를 요구하면 배수가 정해집니다.</p>
      <div class="eq">${tex(String.raw`\hat{\mathbf{y}} = \frac{\mathbf{y} \cdot \mathbf{u}}{\mathbf{u} \cdot \mathbf{u}}\,\mathbf{u}`)}</div>
      <p>${tex.inline(String.raw`\mathbf{y} = ${cv(M.PY)}`)}와 ${tex.inline(String.raw`\mathbf{u} = ${cv(M.PU)}`)}에서 ${tex.inline(String.raw`\mathbf{y} \cdot \mathbf{u} = 5`)}이고 ${tex.inline(String.raw`\mathbf{u} \cdot \mathbf{u} = 5`)}이므로 ${tex.inline(String.raw`\hat{\mathbf{y}} = ${cv(M.PYH)}`)}이고 ${tex.inline(String.raw`\mathbf{z} = ${cv(M.PZ)}`)}입니다. 확인: ${tex.inline(String.raw`\mathbf{z} \cdot \mathbf{u} = -2 + 2 = 0`)}. <b>y</b>에서 직선까지의 거리는 ${tex.inline(String.raw`\|\mathbf{z}\| = \sqrt5`)}입니다.</p>
      <p>그림에서 <b>y</b>가 돌아다니면 ŷ가 직선을 따라가고, 점선으로 그린 <b>z</b>는 항상 직선과 직각으로 만납니다.</p>
      <p>사영은 <b>직교기저</b>, 곧 벡터들이 서로 직교하는 기저에서 가장 간단합니다. 그러면 임의의 <b>y</b>의 계수는 행 감소 없이 내적에서 바로 나옵니다. ${tex.inline(String.raw`c_j = \frac{\mathbf{y} \cdot \mathbf{u}_j}{\mathbf{u}_j \cdot \mathbf{u}_j}`)}. 벡터의 길이도 1이면 <b>정규직교기저</b>이고, 열이 정규직교인 행렬 <i>U</i>는 ${tex.inline("U^TU = I")}을 만족합니다. 길이와 각을 보존하며, ${tex.inline(String.raw`\|U\mathbf{x}\| = \|\mathbf{x}\|`)}입니다. 정사각인 경우는 <b>직교행렬</b>이며 ${tex.inline("U^{-1} = U^T")}입니다.</p>`,
    cam: cam('pline', 10.5, { az: 4, dy: 0.2 }), lit: 'pHat', look: {}, scene: 'pline',
    fig: "ŷ는 y에서 내린 수선의 발이다",
  },
  {
    kicker: '6.3', title: "직교사영", sub: "부분공간에서의 최선의 근사",
    body: `
      <p class="lede">직교기저 ${tex.inline(String.raw`\{\mathbf{u}_1, \dots, \mathbf{u}_p\}`)}를 가진 임의의 부분공간 <i>W</i>에서도 같은 방법이 통합니다. 각 기저벡터로 사영하여 더합니다.</p>
      <div class="eq">${tex(String.raw`\hat{\mathbf{y}} = \operatorname{proj}_W \mathbf{y} = \frac{\mathbf{y} \cdot \mathbf{u}_1}{\mathbf{u}_1 \cdot \mathbf{u}_1}\mathbf{u}_1 + \cdots + \frac{\mathbf{y} \cdot \mathbf{u}_p}{\mathbf{u}_p \cdot \mathbf{u}_p}\mathbf{u}_p`)}</div>
      <p>그림의 평면은 ${tex.inline(String.raw`\mathbf{u}_1 = ${cv(M.W1)}`)}와 ${tex.inline(String.raw`\mathbf{u}_2 = ${cv(M.W2)}`)}가 생성하며, 이 둘은 직교합니다(${tex.inline('-4 + 5 - 1 = 0')}). ${tex.inline(String.raw`\mathbf{y} = ${cv(M.WY)}`)}에 대해</p>
      <div class="eq">${tex(String.raw`\hat{\mathbf{y}} = \frac{9}{30}\mathbf{u}_1 + \frac{3}{6}\mathbf{u}_2 = ${cv(M.WYH)}, \qquad \mathbf{z} = \mathbf{y} - \hat{\mathbf{y}} = ${cv(M.WZ)}`)}</div>
      <p>이고, <b>z</b>는 ${tex.inline('\\mathbf{u}_1')}와 ${tex.inline('\\mathbf{u}_2')} 모두에 직교하므로 평면 전체에 직교합니다.</p>
      <p><b>최선근사 정리.</b> ŷ는 <i>W</i>에서 <b>y</b>에 가장 가까운 점입니다. <i>W</i>의 다른 모든 <b>v</b>에 대해 ${tex.inline(String.raw`\|\mathbf{y} - \hat{\mathbf{y}}\| < \|\mathbf{y} - \mathbf{v}\|`)}입니다. 이유는 피타고라스 정리입니다. ${tex.inline(String.raw`\mathbf{y} - \mathbf{v} = (\mathbf{y} - \hat{\mathbf{y}}) + (\hat{\mathbf{y}} - \mathbf{v})`)}는 직교하는 두 부분의 합이므로 그 길이의 제곱은 두 부분의 제곱의 합입니다. 여기서 <b>y</b>에서 평면까지의 거리는 ${tex.inline(String.raw`\|\mathbf{z}\| = \sqrt{9.8} \approx ${M.norm(M.WZ).toFixed(2)}`)}입니다.</p>
      <p>정규직교기저를 <i>U</i>의 열로 하면 공식은 ${tex.inline(String.raw`\operatorname{proj}_W \mathbf{y} = UU^T\mathbf{y}`)}이 됩니다.</p>`,
    cam: cam('pplane', 11, { az: -30, el: 38, dy: 0.3 }), lit: 'wHat', look: {}, scene: 'pplane',
    fig: "y, 평면 위의 그림자 ŷ, 그리고 곧게 서 있는 z",
  },
  {
    kicker: '6.4', title: "그람-슈미트 과정", sub: "기저를 직교하게 만들기",
    body: `
      <p class="lede">모든 기저는 직교하게 만들 수 있습니다. 첫째 벡터는 그대로 두고, 이후의 각 벡터에서 이미 만든 벡터들로의 사영을 뺍니다. ${tex.inline(String.raw`\mathbf{x}_1 = ${cv(M.X1)}`)}와 ${tex.inline(String.raw`\mathbf{x}_2 = ${cv(M.X2)}`)}에 대해</p>
      <div class="eq">${tex(String.raw`\mathbf{v}_1 = \mathbf{x}_1, \qquad \mathbf{v}_2 = \mathbf{x}_2 - \frac{\mathbf{x}_2 \cdot \mathbf{v}_1}{\mathbf{v}_1 \cdot \mathbf{v}_1}\mathbf{v}_1 = ${cv(M.X2)} - \frac{4}{5}${cv(M.X1)} = ${cv(M.GV2)}`)}</div>
      <p>확인: ${tex.inline(String.raw`\mathbf{v}_1 \cdot \mathbf{v}_2 = -1.2 + 1.2 = 0`)}. 그림에서 ${tex.inline('\\mathbf{x}_2')}는 ${tex.inline('\\mathbf{x}_1')} 위에 그림자를 떨어뜨리고 직각으로 일어섭니다. 생성공간은 변하지 않습니다. ${tex.inline('\\mathbf{v}_2')}은 ${tex.inline('\\mathbf{x}_1')}와 ${tex.inline('\\mathbf{x}_2')}의 일차결합입니다.</p>
      <p>벡터가 더 많으면 새로 만드는 ${tex.inline('\\mathbf{v}_k')}마다 앞선 모든 ${tex.inline('\\mathbf{v}_j')}로의 사영을 뺍니다. 각각을 자기 길이로 나누면 정규직교기저가 됩니다. 여기서는 ${tex.inline(String.raw`\mathbf{q}_1 = \tfrac{1}{\sqrt5}${cv(M.X1)}`)}와 ${tex.inline(String.raw`\mathbf{q}_2 = \tfrac{1}{\sqrt5}${cv([-1, 2])}`)}입니다.</p>
      <p><b>QR 분해.</b> 이 과정을 행렬로 기록하면 ${tex.inline("A = QR")}이 되며, <i>Q</i>의 열은 정규직교이고 <i>R</i>은 위삼각행렬이며 ${tex.inline("R = Q^TA")}입니다.</p>
      <div class="eq">${tex(String.raw`${mt([M.X1, M.X2].map((_, i) => [M.X1[i], M.X2[i]]))} = \begin{bmatrix} \frac{2}{\sqrt5} & -\frac{1}{\sqrt5} \\ \frac{1}{\sqrt5} & \frac{2}{\sqrt5} \end{bmatrix}\begin{bmatrix} \sqrt5 & \frac{4}{\sqrt5} \\ 0 & \frac{3}{\sqrt5} \end{bmatrix}`)}</div>
      <p>컴퓨터는 최소제곱 문제를 풀거나 고윳값을 구할 때 QR을 씁니다.</p>`,
    cam: cam('gram', 10, { az: 4, dy: 0.2 }), lit: 'gV2', look: {}, scene: 'gram',
    fig: "x₂는 x₁ 위의 그림자를 잃고 직각으로 선다",
  },
  {
    kicker: '6.5', title: "최소제곱법", sub: "정규방정식 A<sup>T</sup>Ax̂ = A<sup>T</sup>b",
    body: `
      <p class="lede">${tex.inline("A\\mathbf{x} = \\mathbf{b}")}이 해를 갖지 않을 때, 차선책은 ${tex.inline('A\\hat{\\mathbf{x}}')}를 <b>b</b>에 최대한 가깝게 만드는 ${tex.inline('\\hat{\\mathbf{x}}')}를 찾는 것으로, 이것을 <b>최소제곱해</b>라고 합니다. ${tex.inline('A\\hat{\\mathbf{x}}')}는 Col <i>A</i> 전체를 움직이므로 6.3에 의해 가장 가까운 것은 <b>b</b>의 사영이며, 오차 ${tex.inline(String.raw`\mathbf{b} - A\hat{\mathbf{x}}`)}는 <i>A</i>의 모든 열에 직교합니다. 이는 ${tex.inline(String.raw`A^T(\mathbf{b} - A\hat{\mathbf{x}}) = \mathbf{0}`)}라는 뜻입니다.</p>
      <div class="eq">${tex(String.raw`A^TA\hat{\mathbf{x}} = A^T\mathbf{b}`)}</div>
      <p>이것이 <b>정규방정식</b>입니다. 첫머리의 (가상의) 데이터를 지나는 직선 ${tex.inline("y = \\beta_0 + \\beta_1x")}에서 <i>A</i>는 1로 이루어진 열과 <i>x</i> 값의 열을 가집니다.</p>
      <div class="eq">${tex(String.raw`A = ${mt(DA)}, \quad \mathbf{y} = ${cv(YS)}, \quad A^TA = ${mt(M.ATA)}, \quad A^T\mathbf{y} = ${cv(M.ATY)}`)}</div>
      <p>${tex.inline(String.raw`${mt(M.ATA)}\boldsymbol\beta = ${cv(M.ATY)}`)}을 풀면 ${tex.inline(`\\beta_0 = ${M.B0},\\ \\beta_1 = ${M.B1}`)}이 되며, 직선은 ${tex.inline(`y = ${M.B0} + ${M.B1}x`)}입니다. 잔차는 −0.4, 0.8, −1, 1.2, −0.6이고, 그 제곱의 합은 ${n(M.SSE)}입니다.</p>
      <p>그림은 각 잔차의 제곱을 실제 정사각형으로 그립니다. 시험 직선이 흔들리면 총 넓이는 파란 직선 양쪽에서 커지고, 그 위에서 가장 작습니다. 같은 정규방정식이 포물선, 평면, 그리고 미지 계수에 대해 선형인 모든 모형에 적용됩니다.</p>`,
    cam: cam('lsq', 13.5, { az: 4, dy: 0.2 }), lit: 'lSq', look: {}, scene: 'lsq',
    fig: "제곱들은 최소제곱 직선 위에서 가장 작다",
  },
  {
    kicker: '6.6', title: "대칭행렬과 특잇값 분해", sub: "모든 행렬은 회전, 늘이기, 회전이다",
    body: `
      <p class="lede"><b>대칭</b>행렬(${tex.inline("A^T = A")})은 가능한 한 가장 좋은 고유벡터를 가집니다. <b>스펙트럼 정리</b>: 고윳값은 실수이고, 서로 다른 고윳값의 고유벡터는 직교하며, 직교행렬 <i>P</i>로 ${tex.inline("A = PDP^T")}처럼 쓸 수 있습니다. 이 행렬은 서로 수직인 축을 따라 공간을 늘입니다.</p>
      <p>정사각이든 아니든 모든 행렬은 대칭행렬 ${tex.inline('A^TA')}를 통해 같은 방식으로 다룰 수 있습니다. ${tex.inline(String.raw`A = ${mt(M.SA)}`)}에 대해</p>
      <div class="eq">${tex(String.raw`A^TA = ${mt(M.SATA)}, \quad \text{eigenvalues } 45 \text{ and } 5, \quad \mathbf{v}_1 = \tfrac{1}{\sqrt2}${cv([1, 1])},\ \mathbf{v}_2 = \tfrac{1}{\sqrt2}${cv([1, -1])}`)}</div>
      <p><b>특잇값</b>은 그 제곱근인 ${tex.inline(String.raw`\sigma_1 = \sqrt{45} = 3\sqrt5 \approx ${M.SIG[0].toFixed(2)}`)}와 ${tex.inline(String.raw`\sigma_2 = \sqrt5 \approx ${M.SIG[1].toFixed(2)}`)}입니다. 서로 수직인 ${tex.inline("\\mathbf{v}_1, \\mathbf{v}_2")}는 서로 수직인 벡터 ${tex.inline(String.raw`A\mathbf{v}_i = \sigma_i\mathbf{u}_i`)}로 옮겨지며, ${tex.inline(String.raw`\mathbf{u}_1 = \tfrac{1}{\sqrt{10}}${cv([1, 3])}`)}와 ${tex.inline(String.raw`\mathbf{u}_2 = \tfrac{1}{\sqrt{10}}${cv([3, -1])}`)}이 됩니다. 이것이 그림에 있는 타원의 축입니다. 이것이 <b>특잇값 분해</b>입니다.</p>
      <div class="eq">${tex(String.raw`A = U\Sigma V^T, \qquad \Sigma = \begin{bmatrix} 3\sqrt5 & 0 \\ 0 & \sqrt5 \end{bmatrix}`)}</div>
      <p>오른쪽에서 왼쪽으로 읽습니다. ${tex.inline('V^T')}가 회전하고, Σ가 축을 따라 늘이며, <i>U</i>가 다시 회전합니다. 모든 <i>m</i> × <i>n</i> 행렬에는 SVD가 있습니다. 가장 큰 특잇값만 남기면 행렬의 가장 좋은 낮은 계수 근사를 얻으며, SVD가 이미지를 압축하고 데이터의 주된 방향(주성분 분석)을 찾는 방법이 이것입니다.</p>`,
    cam: cam('svd', 13.5, { az: 4, dy: 0.2 }), lit: 'vAxes', look: {}, scene: 'svd',
    fig: "원의 수직한 v₁, v₂는 타원의 축 위로 간다",
  },
];

export const PLATES = {
  oData: { text: "다섯 개의 점, 가상의 데이터. 모든 점을 지나는 직선은 모순된 연립방정식의 해가 될 것입니다.", facts: () => [["x̄, ȳ", `${M.XBAR}, ${M.YBAR}`]] },
  oLine: { text: "(2, 3)을 지나는 시험 직선. 기울기가 최소제곱 기울기 0.8 둘레로 흔들립니다.", facts: s => { const [b0, b1] = M.trial(P('open', s)); return [['line', `y = ${g(b0)} + ${g(b1)}x`], ["제곱합", g(M.sse(b0, b1))]]; } },
  oRes: { text: "잔차 yᵢ − ŷᵢ. 최소제곱법은 그 제곱합을 최소로 하며, 최선일 때 3.6입니다.", facts: s => { const [b0, b1] = M.trial(P('open', s)); return [["제곱합", g(M.sse(b0, b1))], ["가능한 최솟값", g(M.SSE)]]; } },
  iPerp: { text: "Span{u}⊥: u · v = 0인 모든 v, ⟨−1, 3⟩을 지나는 직선.", facts: () => [["u · ⟨−1, 3⟩", '0']] },
  iU: { text: "u = ⟨3, 1⟩.", facts: () => [['‖u‖', '√10 ≈ 3.16']] },
  iV: { text: "길이 2인 v가 회전합니다. u · v = ‖u‖‖v‖cos θ: θ가 예각이면 양수, 90°에서 0, 그 너머에서는 음수.", facts: s => { const v = M.vAt(P('inner', s)); return [['v', ang(v)], ["u · v", g(M.dot(M.U, v))], ['θ', `${g(M.angleDeg(M.U, v), 1)}°`]]; } },
  pLine: { text: "u = ⟨2, 1⟩이 생성하는 직선 L.", facts: () => [["u · u", '5']] },
  pY: { text: "⟨1, 3⟩ 둘레를 움직이는 y.", facts: s => [['y', ang(M.yAt(P('pline', s)))]] },
  pHat: { text: "ŷ = (y · u / u · u) u: L에서 y에 가장 가까운 점.", facts: s => { const y = M.yAt(P('pline', s)); return [["y · u", g(M.dot(y, M.PU))], ['ŷ', ang(M.proj(y, M.PU))]]; } },
  pZ: { text: "z = y − ŷ, y에서 L에 직교하는 부분. 그 길이는 y에서 L까지의 거리입니다.", facts: s => { const y = M.yAt(P('pline', s)), z = M.sub(y, M.proj(y, M.PU)); return [['z', ang(z)], ["z · u", g(M.dot(z, M.PU))], ['‖z‖', g(M.norm(z))]]; } },
  wPlane: { text: "직교하는 벡터 u₁ = ⟨2, 5, −1⟩과 u₂ = ⟨−2, 1, 1⟩이 생성하는 평면 W (줄여서 그림).", facts: () => [["u₁ · u₂", '0']] },
  wY: { text: "y가 평면에 수직으로 ⟨1, 2, 3⟩을 지나며 위아래로 움직입니다. 그림자 ŷ는 그대로입니다.", facts: s => [['y', ang(M.wyAt(P('pplane', s)))]] },
  wHat: { text: "ŷ = (9/30)u₁ + (3/6)u₂ = ⟨−0.4, 2, 0.2⟩, W에서 y에 가장 가까운 점.", facts: () => [['ŷ', ang(M.WYH)]] },
  wZ: { text: "z = y − ŷ, u₁과 u₂에 직교. y = ⟨1, 2, 3⟩일 때 ⟨1.4, 0, 2.8⟩이고 길이는 √9.8.", facts: s => { const y = M.wyAt(P('pplane', s)), z = M.sub(y, M.WYH); return [["z · u₁", g(M.dot(z, M.W1))], ["z · u₂", g(M.dot(z, M.W2))], ['‖z‖', g(M.norm(z))]]; } },
  gLine: { text: "x₁ = ⟨2, 1⟩, v₁으로 유지되며 그것이 생성하는 직선.", facts: () => [['v₁', '⟨2, 1⟩']] },
  gX2: { text: "x₂ = ⟨1, 2⟩, x₁과 약 37°를 이룹니다.", facts: () => [["x₁ · x₂", '4']] },
  gShadow: { text: "x₂의 x₁ 위로의 사영: (4/5)x₁ = ⟨1.6, 0.8⟩.", facts: () => [['coefficient', '4/5']] },
  gV2: { text: "x₂에서 그림자(의 일부)를 뺀 것. 전부 빼면 v₂ = ⟨−0.6, 1.2⟩이고 v₁에 직교합니다.", facts: s => { const v = M.gramAt(P('gram', s)); return [['v₂', ang(v)], ["v₁ · v₂", g(M.dot(M.X1, v))]]; } },
  lData: { text: "다섯 개의 데이터 점.", facts: () => [['n', '5']] },
  lBest: { text: "ŷ = 1.4 + 0.8x, A<sup>T</sup>Aβ = A<sup>T</sup>y에서.", facts: () => [['β₀', `${M.B0}`], ['β₁', `${M.B1}`], ["제곱합", g(M.SSE)]] },
  lTrial: { text: "(2, 3)을 지나는 시험 직선.", facts: s => { const [b0, b1] = M.trial(P('lsq', s)); return [['slope', g(b1)]]; } },
  lSq: { text: "각 잔차를 정사각형으로 그린 것. 그 총 넓이가 잔차 제곱의 합입니다.", facts: s => { const [b0, b1] = M.trial(P('lsq', s)); return [["총 넓이", g(M.sse(b0, b1))], ["가능한 최솟값", g(M.SSE)]]; } },
  vCircle: { text: "그 순간의 행렬에 의한 단위원(회색)과 그 상(빨강). I에서 A = [[3, 0], [4, 5]]까지.", facts: s => { const B = M.svdAt(P('svd', s)); return [['matrix', JSON.stringify(B.map(r => r.map(x => +x.toFixed(2))))]]; } },
  vAxes: { text: "v₁ = ⟨1, 1⟩/√2와 v₂ = ⟨1, −1⟩/√2의 상. 전체 크기에서 σ₁u₁과 σ₂u₂이며, 서로 수직이고 타원의 축입니다.", facts: s => { const B = M.svdAt(P('svd', s)), p = M.app(B, M.SV[0]), q = M.app(B, M.SV[1]); return [['‖Av₁‖', g(M.norm(p))], ['‖Av₂‖', g(M.norm(q))], ["Av₁ · Av₂", g(M.dot(p, q))]]; } },
};
