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
const fr = x => { for (const d of [1, 2, 3, 6]) { const k = Math.round(x * d); if (Math.abs(k / d - x) < 1e-9) return d === 1 ? `${k}` : String.raw`${k < 0 ? '-' : ''}\tfrac{${Math.abs(k)}}{${d}}`; } return n(x); };
const mf = A => String.raw`\begin{bmatrix} ${A.map(r => r.map(fr).join(' & ')).join(NL)} \end{bmatrix}`;
const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 3 } = {}) => ({ target: [SPOT[k][0] + dx, SPOT[k][1] + dy, 0], az, el, dist: dist * 1.38 });
const P = (k, s) => M.phase(k, s);
const ang = v => `⟨${v.map(x => g(x)).join(', ')}⟩`;
const A = M.A;

export const PAGES = [
  {
    kicker: "5장", title: "고윳값과 고유벡터", sub: "행렬이 늘이기만 하는 방향",
    body: `
      <p class="lede">벡터 <b>x</b>를 단위원 위에서 한 바퀴 돌리면서 ${tex.inline(String.raw`A = ${mt(A)}`)}에 대한 ${tex.inline(String.raw`A\mathbf{x}`)}를 지켜보세요. 그 상은 타원을 따라 돌고, 거의 언제나 <b>x</b>와 다른 방향을 가리킵니다. 행렬이 벡터를 돌려 놓는 것입니다.</p>
      <p>거의 언제나입니다. ${tex.inline(String.raw`\langle 1, 1\rangle`)} 방향에서는 ${tex.inline(String.raw`A\mathbf{x}`)}가 <b>x</b>와 같은 방향을 가리키며 길이는 5배입니다. ${tex.inline(String.raw`\langle 1, -2\rangle`)} 방향에서는 2배입니다. 이 방향들이 행렬의 <b>고유벡터</b>(독일어 <i>eigen</i>, “자기 자신의”)이고, 5와 2가 그 <b>고윳값</b>입니다.</p>
      <p>이 방향에서는 복잡한 행렬도 단순한 수 곱셈처럼 작용합니다. 그래서 거듭제곱이 쉬워지고, 고윳값이 반복되는 과정의 결말을 결정합니다. 인구, 진동, 날씨, 웹 페이지의 순위가 그렇습니다.</p>`,
    cam: cam('open', 12.5, { az: 4, dy: 0.2 }), lit: 'oX', look: {}, scene: 'open',
    fig: "Ax는 파란 직선 위에서만 x와 같은 방향이 된다",
  },
  {
    kicker: '5.1', title: "고유벡터와 고윳값", sub: "Ax = λx",
    body: `
      <p class="lede"><i>n</i> × <i>n</i> 행렬 <i>A</i>의 <b>고유벡터</b>는 어떤 스칼라 λ에 대해 ${tex.inline(String.raw`A\mathbf{x} = \lambda\mathbf{x}`)}를 만족하는 <b>영이 아닌</b> 벡터 <b>x</b>이며, 이때 λ를 <i>A</i>의 <b>고윳값</b>이라고 합니다. (영벡터는 제외합니다. 모든 λ에 대해 ${tex.inline(String.raw`A\mathbf{0} = \lambda\mathbf{0}`)}이기 때문입니다.)</p>
      <p>확인은 곱셈 한 번이면 됩니다.</p>
      <div class="eq">${tex(String.raw`${mt(A)}${cv(M.V1)} = ${cv(M.app(A, M.V1))} = ${M.L1}${cv(M.V1)}, \qquad ${mt(A)}${cv(M.V2)} = ${cv(M.app(A, M.V2))} = ${M.L2}${cv(M.V2)}`)}</div>
      <p>알려진 λ에 대한 고유벡터를 찾는 것은 ${tex.inline(String.raw`(A - \lambda I)\mathbf{x} = \mathbf{0}`)}을 푸는 일입니다. λ = 5일 때 ${tex.inline(String.raw`A - 5I = ${mt(M.minusL(5))}`)}이고, 두 행이 모두 ${tex.inline("x_1 = x_2")}라고 말합니다. 해는 ${tex.inline("A - \\lambda I")}의 영공간을 이루며, 이 부분공간을 λ의 <b>고유공간</b>이라고 합니다. 여기서는 ${tex.inline(String.raw`\langle 1, 1\rangle`)}을 지나는 직선입니다.</p>
      <p>그림은 <b>x</b>에서 <i>A</i><b>x</b> 쪽으로 열두 개의 벡터를 옮깁니다. 그 가운데 열 개는 커지면서 돌아가고, 파란 직선 위의 네 개는 늘어나기만 합니다. 그리고 λ = 0이 고윳값인 것은 ${tex.inline(String.raw`A\mathbf{x} = \mathbf{0}`)}이 영이 아닌 해를 가질 때, 곧 <i>A</i>가 가역이 아닐 때와 같습니다.</p>
      <p>서로 다른 고윳값에 대한 고유벡터는 항상 일차독립입니다. <b>삼각</b>행렬의 고윳값은 대각 성분입니다.</p>`,
    cam: cam('eig', 12.5, { az: 4, dy: 0.2 }), lit: 'eVecs', look: {}, scene: 'eig',
    fig: "대부분의 벡터는 회전하고, 고유벡터는 늘어나기만 한다",
  },
  {
    kicker: '5.2', title: "특성방정식", sub: "det(A − λI) = 0",
    body: `
      <p class="lede">λ가 고윳값인 것은 ${tex.inline(String.raw`(A - \lambda I)\mathbf{x} = \mathbf{0}`)}이 영이 아닌 해를 가질 때와 같고, 이는 ${tex.inline("A - \\lambda I")}가 가역이 아닐 때와 같습니다.</p>
      <div class="eq">${tex(String.raw`\det(A - \lambda I) = 0`)}</div>
      <p>이것이 <b>특성방정식</b>입니다. 이 행렬에서는</p>
      <div class="eq">${tex(String.raw`\det\begin{bmatrix} 4 - \lambda & 1 \\ 2 & 3 - \lambda \end{bmatrix} = (4 - \lambda)(3 - \lambda) - 2 = \lambda^2 - ${M.TR}\lambda + ${M.DET} = (\lambda - ${M.L2})(\lambda - ${M.L1})`)}</div>
      <p>이므로 고윳값은 ${M.L2}과 ${M.L1}입니다. 그림은 λ를 0에서 ${M.LMAX}까지 움직입니다. 왼쪽에서는 ${tex.inline("A - \\lambda I")}의 열이 부호 있는 넓이 ${tex.inline('p(\\lambda)')}인 평행사변형을 만들고, 오른쪽에는 ${tex.inline('p(\\lambda)')}의 그래프가 그려집니다. λ = ${M.L2}와 λ = ${M.L1}에서 평행사변형은 선분으로 찌그러지고 그래프는 0을 지납니다.</p>
      <p>2 × 2 행렬에서는 ${tex.inline(String.raw`p(\lambda) = \lambda^2 - (\operatorname{tr} A)\lambda + \det A`)}이며, 여기서 <b>대각합</b> tr <i>A</i>는 대각 성분의 합입니다. 고윳값의 합은 대각합과 같고 (${M.L2} + ${M.L1} = ${M.TR}), 고윳값의 곱은 행렬식과 같습니다 (${M.L2} × ${M.L1} = ${M.DET}). <i>n</i> × <i>n</i> 행렬의 특성다항식은 <i>n</i>차이므로 고윳값은 최대 <i>n</i>개이며, 중근은 그 <b>중복도</b>만큼 셉니다.</p>
      <p>어떤 가역행렬 <i>P</i>에 대해 ${tex.inline("B = P^{-1}AP")}이면 두 행렬은 <b>닮음</b>이라고 합니다. 닮은 행렬은 특성다항식이 같으므로 고윳값도 같습니다.</p>`,
    cam: cam('char', 20, { az: 3, dx: 0.35, dy: 0.2 }), lit: 'cPar', look: {}, scene: 'char',
    fig: "넓이 det(A − λI)는 λ = 2와 5에서 0이다",
  },
  {
    kicker: '5.3', title: "대각화", sub: "A = PDP⁻¹",
    body: `
      <p class="lede"><i>n</i> × <i>n</i> 행렬에 일차독립인 고유벡터가 <i>n</i>개 있으면, 이를 <i>P</i>의 열로 놓고 고윳값을 같은 순서로 <i>D</i>의 대각선에 놓습니다. 그러면 열마다 ${tex.inline("AP = PD")}이 성립하므로</p>
      <div class="eq">${tex(String.raw`A = PDP^{-1}: \quad ${mt(A)} = ${mt(M.P)}${mt(M.D)}${mf(M.PI)}`)}</div>
      <p>오른쪽에서 왼쪽으로 읽습니다. ${tex.inline('P^{-1}')}는 벡터의 고유벡터 기저에 대한 좌표를 구하고, <i>D</i>는 각 좌표를 그 고윳값만큼 늘이며, <i>P</i>는 그 결과를 다시 표준 좌표로 되돌립니다. 그림에서 ${tex.inline(String.raw`\tfrac12\mathbf{v}_1`)}와 ${tex.inline(String.raw`\tfrac12\mathbf{v}_2`)} 위의 칸은 한쪽으로 ${M.L1}배, 다른 쪽으로 ${M.L2}배 늘어나고 밀리지는 않습니다. 고유벡터 기저에서 <i>A</i>는 대각행렬입니다.</p>
      <p>이득은 거듭제곱에서 나옵니다. ${tex.inline("A^2 = PDP^{-1}PDP^{-1} = PD^2P^{-1}")}이고, 일반적으로</p>
      <div class="eq">${tex(String.raw`A^k = PD^kP^{-1}, \qquad D^k = \begin{bmatrix} ${M.L1}^k & 0 \\ 0 & ${M.L2}^k \end{bmatrix}`)}</div>
      <p>이므로 ${tex.inline('A^{10}')}은 행렬 곱 아홉 번 대신 두 번이면 됩니다. 서로 다른 고윳값이 <i>n</i>개인 <i>n</i> × <i>n</i> 행렬은 항상 대각화할 수 있습니다. 고윳값이 중복되면 대각화할 수 없을 수도 있습니다. ${tex.inline(String.raw`\begin{bmatrix} 1 & 1 \\ 0 & 1 \end{bmatrix}`)}은 λ = 1이 두 번이지만 일차독립인 고유벡터는 하나뿐이므로 대각화할 수 없습니다.</p>`,
    cam: cam('diag', 12, { az: 4, dy: 0.2 }), lit: 'dCell', look: {}, scene: 'diag',
    fig: "고유벡터 기저에서 A는 늘이기만 한다: 5배와 2배",
  },
  {
    kicker: '5.4', title: "복소 고유값", sub: "모습을 바꾼 회전",
    body: `
      <p class="lede">평면의 회전은 어떤 방향도 그대로 두지 않으므로 실수 고유벡터가 없습니다. 대신 특성방정식이 복소수 근을 갖습니다. 대표적인 경우는</p>
      <div class="eq">${tex(String.raw`C = \begin{bmatrix} a & -b \\ b & a \end{bmatrix}, \qquad \lambda = a \pm bi`)}</div>
      <p>입니다. ${tex.inline(String.raw`\det(C - \lambda I) = (a - \lambda)^2 + b^2`)}이고, 이것은 ${tex.inline(String.raw`a - \lambda = \pm bi`)}일 때 0이기 때문입니다. ${tex.inline(String.raw`r = |\lambda| = \sqrt{a^2 + b^2}`)}으로 쓰고 φ를 점 (<i>a</i>, <i>b</i>)의 각이라고 하면, <i>C</i>는 φ만큼의 회전 뒤에 <i>r</i>배 스케일링한 것입니다.</p>
      <p>그림은 ${tex.inline(String.raw`C = ${mt(M.C)}`)}를 택하며, ${tex.inline(`\\lambda = ${M.CA} \\pm ${M.CB}i`)}, ${tex.inline(String.raw`r = \sqrt{0.89} \approx ${M.CR.toFixed(3)}`)}, ${tex.inline(String.raw`\varphi = \arctan(0.5/0.8) \approx ${M.CPHI.toFixed(0)}^\circ`)}입니다. ${tex.inline(String.raw`\mathbf{x}_0 = ${cv(M.X0)}`)}에서 시작해 한 단계마다 ${M.CPHI.toFixed(0)}°씩 돌고 ${M.CR.toFixed(3)}배로 줄어들어, 점들이 원점으로 나선을 그리며 들어갑니다. ${M.STEPS}단계 뒤에 길이는 ${tex.inline(String.raw`3(${M.CR.toFixed(3)})^{${M.STEPS}} \approx ${M.norm(M.ORBIT.at(-1)).toFixed(2)}`)}입니다.</p>
      <p>이것이 복소 고윳값을 가진 실수 2 × 2 행렬의 일반적인 모습입니다. 알맞은 기저에서는 회전과 스케일링입니다. ${tex.inline("|\\lambda| < 1")}이면 거듭제곱이 안쪽으로 나선을 그리고, ${tex.inline("|\\lambda| > 1")}이면 바깥쪽으로, ${tex.inline("|\\lambda| = 1")}이면 닫힌 곡선 위를 영원히 돕니다. 실수 행렬의 복소 고윳값은 항상 켤레쌍으로 나타납니다.</p>`,
    cam: cam('cplx', 12, { az: 4, dy: 0.2 }), lit: 'xOrbit', look: {}, scene: 'cplx',
    fig: "32° 회전, 0.943배로 축소: 나선",
  },
  {
    kicker: '5.5', title: "이산 동역학계", sub: "반복하면 어디로 수렴하는가",
    body: `
      <p class="lede"><b>이산 동역학계</b>는 ${tex.inline(String.raw`\mathbf{x}_{k+1} = A\mathbf{x}_k`)}입니다. 각 단계 뒤의 상태는 행렬에 이전 상태를 곱한 것입니다. 고유벡터 기저에서 ${tex.inline(String.raw`\mathbf{x}_0 = c_1\mathbf{v}_1 + c_2\mathbf{v}_2`)}이면</p>
      <div class="eq">${tex(String.raw`\mathbf{x}_k = c_1\lambda_1^k\mathbf{v}_1 + c_2\lambda_2^k\mathbf{v}_2`)}</div>
      <p>이므로 오래 지나면 가장 큰 고윳값이 이기고, 그 고유벡터가 계가 수렴해 가는 방향입니다.</p>
      <p><b>마르코프 연쇄</b>는 이것의 확률 버전입니다. 맑은 날 다음에 맑을 확률이 0.9이고 비 오는 날 다음에 맑을 확률이 0.5라고 합시다(가상의 수입니다). 상태를 ${tex.inline(String.raw`\mathbf{x} = \langle \text{sunny}, \text{rainy}\rangle`)}로 쓰면</p>
      <div class="eq">${tex(String.raw`P = ${mt(M.MK)}, \qquad \mathbf{x}_{k+1} = P\mathbf{x}_k`)}</div>
      <p><i>P</i> 같은 <b>확률행렬</b>의 각 열은 확률벡터이므로 λ = 1은 항상 고윳값입니다. 그 고유벡터를 합이 1이 되게 조정한 것이 <b>정상상태</b>입니다. ${tex.inline(String.raw`P\mathbf{q} = \mathbf{q}`)}에서 ${tex.inline("0.1q_1 = 0.5q_2")}이므로 ${tex.inline(String.raw`\mathbf{q} = \langle \tfrac56, \tfrac16\rangle`)}입니다. 다른 고윳값은 ${tex.inline(`\\operatorname{tr} P - 1 = ${g(M.L_2)}`)}이므로, 비 오는 날에서 시작하면 <b>q</b>와의 차이가 하루마다 0.4배로 줄어듭니다. ${tex.inline(String.raw`\langle 0, 1\rangle \to \langle 0.5, 0.5\rangle \to \langle 0.7, 0.3\rangle \to \langle 0.78, 0.22\rangle \to \cdots`)}. 오래 지나면 오늘이 어떤 날이든 6일 중 5일이 맑습니다.</p>
      <p>구글의 초기 웹 페이지 순위 방식인 <b>페이지랭크</b>(Brin과 Page, 1998)는 마르코프 연쇄의 정상상태입니다. 가상의 서퍼가 대개 현재 페이지의 임의의 링크를 따라가고, 가끔 임의의 페이지로 건너뜁니다. 한 페이지의 순위는 서퍼가 그곳에서 오래 보내는 시간의 비율입니다.</p>`,
    cam: cam('markov', 13.5, { az: 4, dy: 0.2 }), lit: 'mNow', look: {}, scene: 'markov',
    fig: "비 오는 날에서 시작하면 예보는 ⟨5/6, 1/6⟩로 수렴한다",
  },
];

export const PLATES = {
  oCircle: { text: "단위원(회색)과 A에 의한 그 상(빨강): 타원. 장축은 어느 고유벡터와도 나란하지 않습니다.", facts: () => [['A', '[[4, 1], [2, 3]]']] },
  oEig: { text: "⟨1, 1⟩과 ⟨1, −2⟩를 지나는 직선. x가 그중 하나 위에 있으면 Ax도 그 위에 있습니다.", facts: () => [["⟨1, 1⟩ 방향", "Ax = 5x"], ["⟨1, −2⟩ 방향", "Ax = 2x"]] },
  oX: { text: "단위원 위의 x(검정)와 Ax(빨강). 둘 사이의 각은 고유 방향에서만 0입니다.", facts: s => { const x = M.circ(P('open', s)); return [['x', ang(x)], ["Ax", ang(M.app(A, x))], ['turn', `${g(M.turn(x), 1)}°`]]; } },
  eLines: { text: "고유공간: Nul(A − 5I)는 ⟨1, 1⟩을 지나는 직선, Nul(A − 2I)는 ⟨1, −2⟩를 지나는 직선.", facts: () => [["λ = 5", "Span{⟨1, 1⟩}"], ["λ = 2", "Span{⟨1, −2⟩}"]] },
  eFan: { text: "30°씩 떨어진 열두 개의 단위벡터가 Av 쪽으로 일부 옮겨졌다가 되돌아옴. 고유 직선 밖에서는 모두 회전합니다.", facts: s => [["현재의 행렬", JSON.stringify(M.eigAt(P('eig', s)).map(r => r.map(x => +x.toFixed(2))))]] },
  eVecs: { text: "네 개의 단위 고유벡터 ±⟨1, 1⟩/√2와 ±⟨1, −2⟩/√5. 자기 직선 위에 머물며 5배, 2배로 늘어납니다.", facts: () => [['λ₁', `${M.L1}`], ['λ₂', `${M.L2}`]] },
  cPar: { text: "A − λI = [[4 − λ, 1], [2, 3 − λ]]의 열이 만드는 평행사변형. 부호 있는 넓이는 (4 − λ)(3 − λ) − 2입니다.", facts: s => { const l = M.lamAt(P('char', s)); return [['λ', g(l)], ['area', g(M.charP(l))]]; } },
  cGraph: { text: "p(λ) = λ² − 7λ + 10 = (λ − 2)(λ − 5). 그 근이 고윳값입니다.", facts: () => [['trace', `${M.TR}`], ['det', `${M.DET}`], ['roots', '2, 5']] },
  cLam: { text: "점 (λ, p(λ)), 근은 파란색으로 표시.", facts: s => { const l = M.lamAt(P('char', s)); return [['λ', g(l)], ['p(λ)', g(M.charP(l))]]; } },
  dLines: { text: "v₁ = ⟨1, 1⟩과 v₂ = ⟨1, −2⟩를 지나는 직선: P의 열.", facts: () => [['P', '[[1, 1], [1, −2]]']] },
  dCell: { text: "½v₁과 ½v₂ 위의 칸(회색)과 그 순간의 행렬에 의한 상(빨강). 직선을 따라 늘어나기만 하고 밀리지 않습니다.", facts: s => { const B = M.diagAt(P('diag', s)), r1 = M.app(B, M.V1)[0] / M.V1[0], r2 = M.app(B, M.V2)[0] / M.V2[0]; return [["v₁ 방향으로 늘어남", g(r1)], ["v₂ 방향으로 늘어남", g(r2)]]; } },
  dVecs: { text: "절반으로 줄인 v₁과 v₂를 A로 옮김: Av₁ = 5v₁, Av₂ = 2v₂.", facts: () => [['D', 'diag(5, 2)']] },
  xOrbit: { text: "C = [[0.8, −0.5], [0.5, 0.8]]에 의한 x₀ = ⟨3, 0⟩의 궤도: 원점으로 들어가는 나선.", facts: s => { const k = M.orbitAt(P('cplx', s)); return [['step', `${k}`], ['length', g(M.norm(M.ORBIT[k]), 3)]]; } },
  xNow: { text: "Cᵏx₀. 한 단계마다 길이가 |λ| = √0.89 ≈ 0.943배가 되고 약 32° 회전합니다.", facts: s => { const k = M.orbitAt(P('cplx', s)); return [['k', `${k}`], ['Cᵏx₀', ang(M.ORBIT[k])]]; } },
  mLine: { text: "모든 확률벡터 ⟨맑음, 비⟩, 성분은 0 이상이고 합이 1입니다. P는 상태를 이 선분 위에 둡니다.", facts: () => [['P', '[[0.9, 0.5], [0.1, 0.5]]']] },
  mSteady: { text: "q = ⟨5/6, 1/6⟩: λ = 1에 대한 P의 고유벡터를 합이 1이 되게 조정한 것. Pq = q.", facts: () => [['q', '⟨0.833, 0.167⟩']] },
  mDays: { text: "x₀ = ⟨0, 1⟩ (오늘 비)과 이어지는 예보 xₖ = Pᵏx₀.", facts: s => { const k = M.dayAt(P('markov', s)); return [['day', `${k}`], ['state', ang(M.STATES[k])]]; } },
  mNow: { text: "오늘의 예보 xₖ. q까지의 거리는 첫날의 0.4ᵏ배입니다.", facts: s => { const k = M.dayAt(P('markov', s)), x = M.STATES[k]; return [['day', `${k}`], ['P(sunny)', g(x[0], 3)], ["q와의 차이", g(M.norm(M.sub(x, M.Q)), 4)]]; } },
};
