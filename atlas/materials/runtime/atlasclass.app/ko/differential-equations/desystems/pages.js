// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { CENTER } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 2) => (x < -1e-12 ? '−' : '') + Math.abs(x).toFixed(n);
const t = s => tex.inline(s);
const cam = (k, dist, { az = 0, el = 4, dx = 0, dy = 0 } = {}) => ({ target: [CENTER[k][0] + dx, CENTER[k][1] + dy, 0], az, el, dist });
const pair = (a, b, dist, az = 0) => ({ target: [(CENTER[a][0] + CENTER[b][0]) / 2, (CENTER[a][1] + CENTER[b][1]) / 2, 0], az, el: 4, dist });
const mat = A => String.raw`\begin{pmatrix} ${A[0].join(' & ')} \\ ${A[1].join(' & ')} \end{pmatrix}`;

export const PAGES = [
  {
    kicker: "6단원", title: "선형 연립방정식", sub: "위상 초상과 고유값",
    body: `
      <p class="lede">함께 변하는 두 양이 각각 둘 모두에 의해 정해지는 비율로 변하면 연립방정식을 이룹니다. 행렬로 쓰면 선형 연립방정식은 방정식 하나입니다.</p>
      <div class="eq">${tex(String.raw`\mathbf{x}' = A\mathbf{x}, \qquad A = ${mat([['-\\tfrac12', '1'], ['-1', '-\\tfrac12']])}`)}</div>
      <p>평면의 각 점은 상태 (<i>x</i>₁, <i>x</i>₂)이고, 연립방정식은 그 점에 속도를 줍니다. 회색 화살표입니다. 해는 그 화살표를 따르는 경로인 <b>궤적</b>이며, 모든 궤적을 모은 것이 <b>위상 초상</b>입니다.</p>
      <p>여기서는 모든 궤적이 원점으로 나선을 그리며 들어갑니다. 이 단원에서는 <i>A</i>의 고유값이 그림을 어떻게 결정하는지 보입니다. 안장점(6.2), 노드(6.3), 나선 또는 중심(6.4), 그리고 이들을 모두 담은 지도(6.5)입니다.</p>`,
    cam: cam('spiral', 22, { az: 14, el: 8 }), lit: 'spRun', look: {}, scene: 'spiral',
    fig: "나선 싱크",
  },
  {
    kicker: '6.1', title: "연립방정식", sub: "그리고 위상 평면",
    body: `
      <p class="lede">고계 방정식은 모두 1계 연립방정식으로 쓸 수 있습니다. 3장의 용수철 ${t(String.raw`y'' + 0.5y' + 4y = 0`)}에서 ${t(String.raw`x_1 = y`)}, ${t(String.raw`x_2 = y'`)}로 두면:</p>
      <div class="eq">${tex(String.raw`\begin{aligned} x_1' &= x_2 \\ x_2' &= -4x_1 - 0.5x_2 \end{aligned}`)}</div>
      <div class="eq">${tex(String.raw`\mathbf{x}' = ${mat(M.A_CV)}\mathbf{x}`)}</div>
      <p>상태 (<i>y</i>, <i>y</i>′), 즉 위치와 속도를 함께 나타낸 것은 <b>위상 평면</b>(왼쪽)의 한 점입니다. 용수철이 흔들리면 이 점은 안쪽으로 돌며, 질량이 흔들림의 맨 위나 맨 아래에 있을 때(<i>y</i>′ = 0) <i>y</i>축을 지납니다. 오른쪽 판은 첫 번째 좌표를 시간에 대해 그립니다. 3장과 같은 감쇠 파동입니다.</p>
      <p>위상 평면에는 시간이 빠져 있지만, 모든 출발 상태가 어디로 가는지를 한눈에 보여 줍니다. 연립방정식은 직접 나타나기도 합니다. 연결된 두 탱크, 경쟁하는 두 종, 두 고리 회로의 전류가 그렇습니다.</p>
      <p>3장의 이론이 그대로 이어집니다. ${t(String.raw`\mathbf{x}' = A\mathbf{x}`)}의 해는 더하고 상수배할 수 있으며, 서로 독립인 두 해로 모든 해를 만들 수 있습니다.</p>`,
    cam: pair('convP', 'convT', 36), lit: 'cvRun', look: {}, scene: 'convert',
    fig: "위상 평면에서의 y″ + 0.5y′ + 4y = 0",
  },
  {
    kicker: '6.2', title: "고유값과 안장점", sub: "직선 위의 해",
    body: `
      <p class="lede">고정된 직선을 따라 움직이는 해를 찾아봅니다. ${t(String.raw`\mathbf{x} = e^{\lambda t}\mathbf{v}`)}. 대입하면 ${t(String.raw`\lambda e^{\lambda t}\mathbf{v} = e^{\lambda t}A\mathbf{v}`)}이므로</p>
      <div class="eq">${tex(String.raw`A\mathbf{v} = \lambda\mathbf{v}, \qquad \det(A - \lambda I) = 0`)}</div>
      <p>λ는 <b>고유값</b>이고 <b>v</b>는 <b>고유벡터</b>입니다. ${t(String.raw`A = ${mat(M.A_SA)}`)}에서는 ${t(String.raw`(1 - \lambda)^2 - 4 = 0`)}이므로 λ = 3일 때 ${t(String.raw`\mathbf{v}_1 = (1, 2)`)}, λ = −1일 때 ${t(String.raw`\mathbf{v}_2 = (1, -2)`)}입니다.</p>
      <div class="eq">${tex(String.raw`\mathbf{x} = c_1e^{3t}\begin{pmatrix}1\\2\end{pmatrix} + c_2e^{-t}\begin{pmatrix}1\\-2\end{pmatrix}`)}</div>
      <p>${t(String.raw`\mathbf{v}_2`)}을 지나는 파란 직선 위에서는 해가 원점으로 줄어들고, ${t(String.raw`\mathbf{v}_1`)}를 지나는 직선 위에서는 원점에서 멀어집니다. 다른 모든 해는 둘 다 합니다. ${t('e^{-t}')} 항이 남아 있는 동안은 ${t(String.raw`\mathbf{v}_2`)}을 따라 들어오다가 ${t(String.raw`\mathbf{v}_1`)}을 따라 떠납니다. 부호가 반대인 실수 고유값은 <b>안장점</b>을 만들며, 언제나 불안정합니다.</p>
      <p>붉은 해는 (−1.2, 2.6)에서 출발합니다. ${t(String.raw`c_1 = ${f(M.SA_P[0] / 2 + M.SA_P[1] / 4)}`)}, ${t(String.raw`c_2 = ${f(M.SA_P[0] / 2 - M.SA_P[1] / 4).replace('−', '-')}`)}.</p>`,
    cam: cam('saddle', 22, { az: -6 }), lit: 'saRun', look: {}, scene: 'saddle',
    fig: "안장점: λ = 3, −1",
  },
  {
    kicker: '6.3', title: "노드", sub: "부호가 같은 두 고유값",
    body: `
      <p class="lede">${t(String.raw`A = ${mat([['-3', '\\sqrt2'], ['\\sqrt2', '-2']])}`)}에서는 ${t(String.raw`\lambda^2 + 5\lambda + 4 = 0`)}이므로 λ = −1일 때 ${t(String.raw`\mathbf{v}_1 = (1, \sqrt2)`)}, λ = −4일 때 ${t(String.raw`\mathbf{v}_2 = (-\sqrt2, 1)`)}입니다.</p>
      <div class="eq">${tex(String.raw`\mathbf{x} = c_1e^{-t}\mathbf{v}_1 + c_2e^{-4t}\mathbf{v}_2`)}</div>
      <p>두 항이 모두 감소하므로 모든 해가 원점으로 갑니다. <b>안정 노드</b>, 즉 싱크입니다. ${t('e^{-4t}')} 항이 훨씬 빨리 사라지므로 원점 근처에 남는 것은 ${t(String.raw`c_1e^{-t}\mathbf{v}_1`)}입니다. 궤적은 <b>느린</b> 고유벡터 ${t(String.raw`\mathbf{v}_1`)}에 접하며 도착합니다. 멀리서 시간을 거슬러 가면 빠른 고유벡터와 나란히 달립니다.</p>
      <p>(−2.6, 1.2)에서 출발한 붉은 해는 먼저 ${t(String.raw`\mathbf{v}_1`)} 직선을 향해 빠르게 내려온 다음, 그 직선을 따라 미끄러져 들어갑니다.</p>
      <p>두 고유값이 모두 양수이면 화살표가 반대가 됩니다. <b>불안정 노드</b>, 즉 소스입니다. 중복된 고유값은 별(독립인 고유벡터가 둘일 때) 또는 비정상 노드(하나뿐일 때)를 주며, 노드와 나선 사이의 경계입니다.</p>`,
    cam: cam('node', 22, { az: 6 }), lit: 'noRun', look: {}, scene: 'node',
    fig: "안정 노드: λ = −1, −4",
  },
  {
    kicker: '6.4', title: "복소 고유값", sub: "나선과 중심",
    body: `
      <p class="lede">${t(String.raw`A = ${mat([['-\\tfrac12', '1'], ['-1', '-\\tfrac12']])}`)}에서는 ${t(String.raw`(\lambda + \tfrac12)^2 + 1 = 0`)}이므로 ${t(String.raw`\lambda = -\tfrac12 \pm i`)}입니다. 따라서 따라 움직일 실수 직선이 없습니다.</p>
      <p>복소 해 ${t(String.raw`e^{\lambda t}\mathbf{v}`)}은 여전히 성립하며, 그 실수부와 허수부가 두 실수 해입니다. ${t(String.raw`\lambda = \alpha \pm i\beta`)}이면 이들은 ${t(String.raw`\cos\beta t`)}과 ${t(String.raw`\sin\beta t`)}의 결합에 ${t(String.raw`e^{\alpha t}`)}를 곱한 것입니다. 비율 β로 회전하면서 거리는 ${t(String.raw`e^{\alpha t}`)}만큼 변합니다.</p>
      <div class="eq">${tex(String.raw`\mathbf{x} = e^{-t/2}\begin{pmatrix} c_1\cos t + c_2\sin t \\ -c_1\sin t + c_2\cos t \end{pmatrix}`)}</div>
      <p>여기서 α = −½ &lt; 0이므로 <b>나선 싱크</b>입니다. 한 바퀴는 2π가 걸리고, 한 바퀴마다 거리가 ${t(String.raw`e^{-\pi}`)} ≈ ${f(Math.exp(-Math.PI), 3)}만큼 줄어듭니다. 도는 방향은 화살표 하나로 알 수 있습니다. (1, 0)에서 ${t(String.raw`\mathbf{x}' = (-\tfrac12, -1)`)}는 아래를 향하므로 나선은 시계 방향으로 돕니다.</p>
      <p>α &gt; 0이면 나선이 풀려 나갑니다(소스). α = 0이면, ${t(String.raw`x_1' = x_2,\ x_2' = -x_1`)}처럼, 궤적은 <b>중심</b> 둘레의 닫힌 타원이 됩니다. 감쇠 없는 용수철입니다.</p>`,
    cam: cam('spiral', 22, { az: -6 }), lit: 'spFamily', look: {}, scene: 'spiral',
    fig: "λ = −½ ± i",
  },
  {
    kicker: '6.5', title: "대각합–행렬식 평면", sub: "모든 초상을 한 장의 지도에",
    body: `
      <p class="lede">2 × 2 행렬의 고유값은 <b>대각합</b> <i>T</i> = <i>a</i> + <i>d</i>와 <b>행렬식</b> <i>D</i> = <i>ad</i> − <i>bc</i>에만 의존합니다.</p>
      <div class="eq">${tex(String.raw`\lambda = \frac{T}{2} \pm \sqrt{\frac{T^2}{4} - D}`)}</div>
      <div class="eq">${tex(String.raw`T = \lambda_1 + \lambda_2, \qquad D = \lambda_1\lambda_2`)}</div>
      <p>따라서 한 점 (<i>T</i>, <i>D</i>)이 초상을 결정합니다.</p>
      <ul>
        <li><i>D</i> &lt; 0: 부호가 반대인 실수 고유값, <b>안장점</b>.</li>
        <li>포물선 ${t("T^2 = 4D")} 아래의 <i>D</i> &gt; 0: 부호가 같은 실수 고유값, <b>노드</b>. <i>T</i> &lt; 0이면 싱크, <i>T</i> &gt; 0이면 소스.</li>
        <li>포물선 위: 복소 고유값, <b>나선</b>. <i>T</i> &lt; 0이면 싱크, <i>T</i> &gt; 0이면 소스, <i>T</i> = 0 위에서는 <b>중심</b>.</li>
      </ul>
      <p>원점이 안정인 것은 <i>T</i> &lt; 0이고 <i>D</i> &gt; 0일 때, 곧 왼쪽 위 영역일 때 그리고 그때에 한합니다. 붉은 점은 모든 영역을 지나는 고리를 돌고, 오른쪽 판은 그 행렬의 초상을 다시 그립니다. 점이 포물선을 지날 때 노드가 나선으로 바뀌고, <i>T</i> = 0을 지날 때 싱크가 소스로 바뀌는 것을 지켜보세요.</p>`,
    cam: pair('trdet', 'live', 45), lit: 'tdNow', look: {}, scene: 'trdet',
    fig: "대각합, 행렬식, 그리고 초상",
  },
];

const ff = (x, n = 2) => f(x, n);
const ev = A => M.eig2(A).map(([re, im]) => im ? `${ff(re)} ${im > 0 ? '+' : '−'} ${ff(Math.abs(im))}i` : ff(re)).join(', ');
const run = (tab, key, T) => s => { const p = M.pos(tab, M.grow(M.clk(s, key), T)); return [['x₁', ff(p[0])], ['x₂', ff(p[1])]]; };
export const PLATES = {
  spField: { text: "각 점에서 상태가 움직이는 방향: (−½x₁ + x₂, −x₁ − ½x₂).", facts: () => [['eigenvalues', ev(M.A_SP)]] },
  spFamily: { text: "여섯 출발점에서의 궤적이며, 각각 시계 방향으로 원점에 감겨 들어갑니다.", facts: () => [["한 바퀴마다 줄어드는 정도", ff(Math.exp(-Math.PI), 3)]] },
  spRun: { text: "(2.6, 0)에서 출발한 해 하나와 그 자취입니다.", facts: run(M.SP_TAB, 'spiral', M.SP_T) },
  cvField: { text: "연립방정식으로 쓴 용수철의 방향장: y′ > 0이면 상태가 오른쪽으로 움직입니다.", facts: () => [['eigenvalues', ev(M.A_CV)]] },
  cvRun: { text: "용수철의 상태 (y, y′)이며, 흔들림이 사라지면서 안쪽으로 감겨 들어갑니다.", facts: s => { const p = M.pos(M.CV_TAB, M.grow(M.clk(s, 'convert'), M.CV_T)); return [['y', ff(p[0])], ['y′', ff(p[1])]]; } },
  cvTime: { text: "첫 번째 좌표 y를 시간에 대해 그린 것: 3장의 흔들림입니다.", facts: s => [['t', ff(M.grow(M.clk(s, 'convert'), M.CV_T), 1)]] },
  saField: { text: "A = [[1, 1], [4, 1]]의 방향장입니다.", facts: () => [['eigenvalues', ev(M.A_SA)]] },
  saFamily: { text: "궤적은 v₂를 따라 들어오고 v₁을 따라 떠납니다. 쌍곡선 같은 곡선입니다.", facts: () => [['type', "안장점, 불안정"]] },
  saEigen: { text: "고유벡터 직선입니다. 그 위에서 해는 곧게 움직입니다. v₁ = (1, 2)를 따라 나가고, v₂ = (1, −2)를 따라 들어옵니다.", facts: () => [["v₁, λ = 3", '(1, 2)'], ["v₂, λ = −1", '(1, −2)']] },
  saRun: { text: "(−1.2, 2.6)에서 출발한 해: 0.05e^(3t)v₁ − 1.25e^(−t)v₂.", facts: run(M.SA_TAB, 'saddle', M.SA_T) },
  noField: { text: "A = [[−3, √2], [√2, −2]]의 방향장입니다.", facts: () => [['eigenvalues', ev(M.A_NO)]] },
  noFamily: { text: "모든 궤적이 v₁에 접하며 원점에 도착합니다.", facts: () => [['type', "안정 노드"]] },
  noEigen: { text: "λ = −1에 대한 v₁ = (1, √2)는 느린 방향이고, λ = −4에 대한 v₂ = (−√2, 1)은 빠른 방향입니다. A가 대칭이므로 둘은 수직입니다.", facts: () => [['v₁', '(1, √2)'], ['v₂', '(−√2, 1)']] },
  noRun: { text: "(−2.6, 1.2)에서 출발한 해: v₂ 성분을 빨리 잃고, 그 뒤 v₁을 따라 미끄러져 들어갑니다.", facts: run(M.NO_TAB, 'node', M.NO_T) },
  parabola: { text: "T² = 4D: 고유값이 같아지는 곳입니다. 그 아래에서는 실수, 위에서는 복소수입니다.", facts: () => [["그 위에", "λ = T/2, 중근"]] },
  tdAxes: { text: "D = 0은 안장점을 나머지와 가르고, T = 0(D = 0 위쪽)은 싱크와 소스를 가르며 중심을 품고 있습니다.", facts: () => [['stable', "T < 0, D > 0"]] },
  tdNow: { text: "움직이는 행렬 [[T/2, 1], [T²/4 − D, T/2]]이며, 이 대각합과 행렬식을 갖도록 만들었습니다.",
    facts: s => { const [T, D] = M.tdAt(M.clk(s, 'trdet')); return [['T', ff(T)], ['D', ff(D)], ['eigenvalues', ev(M.matOf(T, D))], ['type', M.kindOf(T, D)]]; } },
  livePortrait: { text: "움직이는 행렬의 위상 초상이며 매 프레임 다시 그립니다. 붉은 점은 시간이 흐르는 방향으로 움직이고, 파란 직선은 고유벡터이며 실수일 때만 나타납니다.",
    facts: s => { const [T, D] = M.tdAt(M.clk(s, 'trdet')); return [['type', M.kindOf(T, D)]]; } },
};
