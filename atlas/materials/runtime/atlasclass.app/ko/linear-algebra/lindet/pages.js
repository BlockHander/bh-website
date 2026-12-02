// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every number comes from model.js.
import * as M from './model.js';
import { SPOT } from './world.js';
import { tex } from '../engine/tex.js';

const g = (x, n = 3) => { const r = +x.toFixed(n); return (r < 0 ? '−' : '') + Math.abs(r); };
const n = (x, d = 3) => String(+x.toFixed(d) || 0);
const NL = String.raw` \\ `;
const mt = A => String.raw`\begin{bmatrix} ${A.map(r => r.map(x => n(x)).join(' & ')).join(NL)} \end{bmatrix}`;
const dt = A => String.raw`\begin{vmatrix} ${A.map(r => r.map(x => n(x)).join(' & ')).join(NL)} \end{vmatrix}`;
const cv = v => String.raw`\begin{bmatrix} ${v.map(x => n(x)).join(NL)} \end{bmatrix}`;
const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 3 } = {}) => ({ target: [SPOT[k][0] + dx, SPOT[k][1] + dy, 0], az, el, dist: dist * 1.38 });
const P = (k, s) => M.phase(k, s);
const A = M.A3;

export const PAGES = [
  {
    kicker: "3장", title: "행렬식", sub: "행렬이 공간을 얼마나 늘이는가",
    body: `
      <p class="lede">정사각행렬에는 공간을 얼마나 늘이는지 알려 주는 수가 하나 있습니다. 바로 <b>행렬식</b>입니다. ${tex.inline(String.raw`A = ${mt(A)}`)}를 단위 정육면체에 적용하면 정육면체는 <i>A</i>의 열을 모서리로 하는 비스듬한 상자, 곧 <b>평행육면체</b>가 됩니다. 그 부피는 ${tex.inline(String.raw`|\det A| = ${M.D3}`)}입니다.</p>
      <p>정육면체뿐 아니라 모든 영역의 부피가 같은 배율로 변합니다. 부피가 2인 공은 부피가 ${2 * M.D3}인 찌그러진 공이 됩니다. 평면에서는 2 × 2 행렬식이 넓이를 배로 바꿉니다.</p>
      <p>부호는 행렬이 공간의 방향(손의 방향)을 유지하는지(양수), 거울상으로 바꾸는지(음수)를 알려 줍니다. 그리고 행렬식이 0이면 행렬이 공간을 납작하게 눌러 버린다는 뜻이며, 이것은 되돌릴 수 없는 경우와 정확히 같습니다. ${tex.inline(String.raw`\det A \ne 0`)}라는 이 한 가지 검사가 가역행렬 정리의 목록에 추가됩니다.</p>`,
    cam: cam('open', 11, { az: -30, el: 18, dy: 0.2 }), lit: 'oBox', look: {}, scene: 'open',
    fig: "단위 정육면체가 부피 5인 상자가 된다",
  },
  {
    kicker: '3.1', title: "넓이로 본 2 × 2 행렬식", sub: "직사각형에서 잘라 낸 ad − bc",
    body: `
      <p class="lede">${tex.inline(String.raw`A = \begin{bmatrix} a & b \\ c & d \end{bmatrix}`)}, ${tex.inline(String.raw`\det A = ad - bc`)}에서 ${tex.inline(String.raw`|\det A|`)}는 열 ${tex.inline(String.raw`\langle a, c\rangle`)}와 ${tex.inline(String.raw`\langle b, d\rangle`)}가 만드는 평행사변형의 넓이입니다.</p>
      <p>그림에서 ${tex.inline(String.raw`A = ${mt(M.AR)}`)}일 때를 확인합니다. 평행사변형을 둘러싼 직사각형은 ${tex.inline(`(a + b)(c + d) = ${M.BOX[0]} \\times ${M.BOX[1]} = ${M.BOX[0] * M.BOX[1]}`)}입니다. 평행사변형 바깥에는 넓이가 ${tex.inline(String.raw`\tfrac12 ac`)}인 삼각형 두 개, 넓이가 ${tex.inline(String.raw`\tfrac12 bd`)}인 삼각형 두 개, 넓이가 <i>bc</i>인 작은 직사각형 두 개가 있습니다.</p>
      <div class="eq">${tex(String.raw`(a + b)(c + d) - ac - bd - 2bc = ad - bc`)}</div>
      <p>이 수들에서는 ${tex.inline(`${M.BOX[0] * M.BOX[1]} - ${M.PIECE_SUM} = ${M.ARD} = 3(2) - 1(1)`)}입니다. 좌변을 전개하면 이 위치에 있는 모든 평행사변형에 대해 공식이 증명됩니다.</p>
      <p>표기: 행렬식은 직선 막대로 ${tex.inline(String.raw`${dt(M.AR)} = ${M.ARD}`)}처럼 쓰기도 합니다. 행렬 변환 ${tex.inline(String.raw`\mathbf{x} \mapsto A\mathbf{x}`)}는 모든 넓이를 ${tex.inline(String.raw`|\det A|`)}배로 만듭니다. 이 변환은 단위 정사각형을 이 평행사변형으로 보내며, 어떤 도형이든 작은 정사각형들로 덮을 수 있기 때문입니다.</p>`,
    cam: cam('area', 11.5, { az: 4, dy: 0.2 }), lit: 'aPar', look: {}, scene: 'area',
    fig: "ad − bc: 직사각형에서 모서리를 뺀 것",
  },
  {
    kicker: '3.2', title: "여인수 전개", sub: "임의 크기의 행렬식",
    body: `
      <p class="lede"><i>n</i> × <i>n</i> 행렬식은 (<i>n</i> − 1) × (<i>n</i> − 1) 행렬식들로 만들어집니다. <i>A</i>의 <i>i</i>행과 <i>j</i>열을 지워서 <b>소행렬식</b> ${tex.inline('A_{ij}')}를 얻고, <b>여인수</b>는 ${tex.inline(String.raw`C_{ij} = (-1)^{i+j}\det A_{ij}`)}이며 부호는 체스판 모양으로 번갈아 붙습니다. 그러면 첫째 행을 따라</p>
      <div class="eq">${tex(String.raw`\det A = a_{11}C_{11} + a_{12}C_{12} + \cdots + a_{1n}C_{1n}`)}</div>
      <p>첫머리의 행렬에 대해서는 다음과 같습니다.</p>
      <div class="eq">${tex(String.raw`\begin{aligned} ${dt(A)} &= ${A[0][0]}${dt(M.minor(A, 0, 0))} - ${A[0][1]}${dt(M.minor(A, 0, 1))} + ${A[0][2]}${dt(M.minor(A, 0, 2))} \\ &= ${A[0][0]}(${M.COF[0]}) - ${A[0][1]}(${-M.COF[1]}) + 0 = ${M.D3} \end{aligned}`)}</div>
      <p>어느 행이나 어느 열을 따라 전개해도 같은 수가 나오므로, 0이 가장 많은 것을 고릅니다. <b>삼각</b>행렬은 첫째 열을 따라 계속 전개하면 대각 성분의 곱 ${tex.inline(String.raw`\det\begin{bmatrix} 2 & 7 & 1 \\ 0 & 3 & 5 \\ 0 & 0 & 4 \end{bmatrix} = 2 \cdot 3 \cdot 4 = 24`)}만 남습니다.</p>
      <p>여인수 전개는 방법이 아니라 정의입니다. 25 × 25 행렬식에는 ${tex.inline("25! \\approx 1.6 \\times 10^{25}")}개의 항이 있습니다. 행 감소(다음 페이지)는 약 ${tex.inline(String.raw`\tfrac23 n^3`)}번의 연산이면 되며, <i>n</i> = 25일 때 대략 만 번입니다.</p>
      <p>그림에서 상자의 세 번째 모서리가 첫째 모서리와 평행하게 미끄러집니다. 상자는 기울어지지만 부피는 ${M.D3}로 그대로입니다. 한 열의 상수배를 다른 열에 더해도 행렬식은 변하지 않습니다.</p>`,
    cam: cam('cof', 11, { az: -34, el: 16, dy: 0.2 }), lit: 'cBox', look: {}, scene: 'cof',
    fig: "상자는 기울어지지만 부피는 5로 그대로",
  },
  {
    kicker: '3.3', title: "행렬식의 성질", sub: "행연산이 하는 일",
    body: `
      <p class="lede">행연산은 각각 행렬식을 정해진 방식으로 바꿉니다.</p>
      <ul>
        <li><b>치환</b>(한 행의 상수배를 다른 행에 더함): 변화 없음.</li>
        <li><b>교환</b>(두 행을 맞바꿈): 부호가 바뀝니다.</li>
        <li>한 행을 <i>k</i>배로 <b>스케일링</b>: 행렬식이 <i>k</i>배가 됩니다.</li>
      </ul>
      <p>${tex.inline(String.raw`\det A^T = \det A`)}이므로 열연산에도 같은 성질이 성립하며, 그림이 이를 보여 줍니다. ${tex.inline(String.raw`${mt(M.PR)}`)}에서 시작해 둘째 열을 둘째 열에서 첫째 열의 ⅓을 뺀 것으로 바꿉니다. 평행사변형이 똑바로 서도록 밀리지만 넓이는 ${M.det2(M.PR)}로 그대로입니다. 이어서 둘째 열을 두 배로 하면 넓이도 ${g(M.det2(M.PR_SCALED))}로 두 배가 됩니다.</p>
      <p>여기서 실용적인 계산법이 나옵니다. 치환과 교환만 써서 사다리꼴 <i>U</i>로 행 감소를 한 다음 ${tex.inline(String.raw`\det A = (-1)^r \cdot (\text{product of the diagonal of } U)`)}를 구합니다. 여기서 <i>r</i>은 교환 횟수입니다.</p>
      <div class="eq">${tex(String.raw`${dt([[1, 2, 3], [2, 5, 7], [1, 3, 5]])} = ${dt([[1, 2, 3], [0, 1, 1], [0, 1, 2]])} = ${dt([[1, 2, 3], [0, 1, 1], [0, 0, 1]])} = 1`)}</div>
      <p>또한 핵심 사실도 설명됩니다. 행 감소는 0이 아닌 행렬식을 0으로 만들거나 그 반대로 만들지 않으므로, <b>A가 가역인 것은 det A ≠ 0일 때와 같습니다</b>. 두 행이 같거나, 영행이 있거나, 열이 종속인 행렬은 행렬식이 0입니다. <i>n</i> × <i>n</i> 행렬에서 ${tex.inline(String.raw`\det(kA) = k^n \det A`)}도 기억해 두세요. 모든 행이 스케일링되기 때문입니다.</p>`,
    cam: cam('props', 11.5, { az: -4, dy: 0.5 }), lit: 'pPar', look: {}, scene: 'props',
    fig: "치환은 넓이를 유지하고, 스케일링은 넓이를 두 배로 한다",
  },
  {
    kicker: '3.4', title: "곱의 행렬식", sub: "늘어나는 배율은 곱해진다",
    body: `
      <p class="lede">크기가 같은 정사각행렬에 대해</p>
      <div class="eq">${tex(String.raw`\det(AB) = (\det A)(\det B)`)}</div>
      <p>늘이기로 보면 놀라운 일이 아닙니다. <i>AB</i>는 <i>B</i>를 적용한 다음 <i>A</i>를 적용합니다. <i>B</i>가 모든 넓이를 ${tex.inline(String.raw`|\det B|`)}배로 만들고, 이어서 <i>A</i>가 ${tex.inline(String.raw`|\det A|`)}배로 만듭니다. 그림에서</p>
      <div class="eq">${tex(String.raw`B = ${mt(M.PB)},\ \det B = ${M.det2(M.PB)}; \quad A = ${mt(M.PA)},\ \det A = ${M.det2(M.PA)}; \quad AB = ${mt(M.PAB)},\ \det AB = ${M.det2(M.PAB)}`)}</div>
      <p>단위 정사각형은 넓이 ${M.det2(M.PB)}인 평행사변형이 되었다가, 다시 넓이 ${M.det2(M.PAB)}인 평행사변형이 됩니다.</p>
      <p>결과: ${tex.inline(String.raw`\det(A^{-1}) = 1/\det A`)}, 왜냐하면 ${tex.inline(String.raw`\det A \cdot \det A^{-1} = \det I = 1`)}이기 때문이고, ${tex.inline(String.raw`\det(A^k) = (\det A)^k`)}입니다. 하지만 합은 이렇게 되지 않습니다. ${tex.inline(String.raw`\det(A + B)`)}는 대개 ${tex.inline(String.raw`\det A + \det B`)}가 아닙니다. 예를 들어 2 × 2 행렬에서 ${tex.inline(String.raw`\det I + \det I = 2`)}이지만 ${tex.inline(String.raw`\det(2I) = 4`)}입니다.</p>`,
    cam: cam('prod', 12, { az: 4, dy: 0.4 }), lit: 'mSq', look: {}, scene: 'prod',
    fig: "넓이 ×2, 이어서 ×3: 모두 합쳐 ×6",
  },
  {
    kicker: '3.5', title: "방향: 음의 행렬식", sub: "거울상",
    body: `
      <p class="lede">넓이는 음수가 될 수 없지만 행렬식은 음수일 수 있습니다. 부호는 <b>방향</b>을 나타냅니다. <b>e</b>₁에서 <b>e</b>₂로 가듯 첫째 열에서 둘째 열로 반시계 방향으로 돌면 행렬식이 양수이고, 시계 방향이면 음수입니다.</p>
      <p>그림은 행렬 ${tex.inline(String.raw`\begin{bmatrix} 1 - 2t & 0 \\ 0 & 1 \end{bmatrix}`)}을 거쳐 항등행렬을 반사 ${tex.inline(String.raw`${mt(M.REF)}`)} 쪽으로 미끄러뜨립니다. 행렬식은 1에서 0으로 줄고, 이때 깃발이 수직선 위로 짓눌리며, 이어서 −1이 되어 깃발이 거꾸로 읽히는 모양으로 다시 나타납니다. 한 방향에서 다른 방향으로 가는 행렬들의 연속적인 경로는 반드시 행렬식 0을 지나야 합니다. 늘이고 돌리기만 해서는 왼손을 오른손으로 바꿀 수 없습니다.</p>
      <p>두 열을 맞바꾸면 모서리의 순서가 바뀌므로 부호가 뒤집힙니다. 3차원에서 부호는 열들이 ${tex.inline(String.raw`\mathbf{e}_1, \mathbf{e}_2, \mathbf{e}_3`)}처럼 오른손 계를 이루는지 왼손 계를 이루는지를 알려 줍니다. 물리의 <b>외적</b>이 여기서 나옵니다. ${tex.inline(String.raw`\mathbf{u} \cdot (\mathbf{v} \times \mathbf{w}) = \det[\,\mathbf{u}\ \mathbf{v}\ \mathbf{w}\,]`)}은 부호 있는 부피입니다.</p>`,
    cam: cam('orient', 10.5, { az: 0, dy: 0.7 }), lit: 'rFlag', look: {}, scene: 'orient',
    fig: "행렬식 0을 지나 거울상으로",
  },
  {
    kicker: '3.6', title: "크래머 공식", sub: "행렬식의 비로 나타낸 해",
    body: `
      <p class="lede">가역인 <i>n</i> × <i>n</i> 행렬 <i>A</i>에 대해 ${tex.inline(String.raw`A\mathbf{x} = \mathbf{b}`)}의 해의 성분은</p>
      <div class="eq">${tex(String.raw`x_i = \frac{\det A_i(\mathbf{b})}{\det A}`)}</div>
      <p>여기서 ${tex.inline(String.raw`A_i(\mathbf{b})`)}는 <i>A</i>의 <i>i</i>열을 <b>b</b>로 바꾼 행렬입니다. ${tex.inline(String.raw`A = ${mt(M.CA)}`)}과 ${tex.inline(String.raw`\mathbf{b} = ${cv(M.CB)}`)}에 대해서는 다음과 같습니다.</p>
      <div class="eq">${tex(String.raw`x_1 = \frac{${dt(M.CA1)}}{${dt(M.CA)}} = \frac{${M.CD1}}{${M.CD}} = ${M.CD1 / M.CD}, \qquad x_2 = \frac{${dt(M.CA2)}}{${M.CD}} = \frac{${M.CD2}}{${M.CD}} = ${M.CD2 / M.CD}`)}</div>
      <p>그림은 ${tex.inline('x_1')}일 때 그 이유를 보여 줍니다. ${tex.inline(String.raw`\mathbf{a}_1, \mathbf{a}_2`)}이 만드는 파란 평행사변형의 넓이는 det <i>A</i>입니다. 첫째 변을 ${tex.inline(String.raw`x_1\mathbf{a}_1`)}로 늘이면 넓이는 ${tex.inline('x_1')}배가 됩니다. 이제 그 변을 ${tex.inline(String.raw`\mathbf{a}_2`)}를 따라 ${tex.inline(String.raw`\mathbf{b} = x_1\mathbf{a}_1 + x_2\mathbf{a}_2`)}에 닿을 때까지 미끄러뜨립니다. 이것은 넓이를 유지하는 밀림입니다. 따라서 <b>b</b>와 ${tex.inline(String.raw`\mathbf{a}_2`)}가 만드는 평행사변형의 넓이 ${tex.inline(String.raw`\det A_1(\mathbf{b})`)}은 파란 평행사변형의 ${tex.inline('x_1')}배입니다.</p>
      <p>크래머 공식은 2 × 2, 3 × 3 연립방정식과 증명에 좋은 도구입니다. 성분이 바뀔 때 해가 어떻게 변하는지 보여 주기 때문입니다. 큰 연립방정식에는 너무 느려서, 컴퓨터는 행 감소를 씁니다. <i>I</i>의 열들에 적용하면 <b>수반행렬 공식</b> ${tex.inline(String.raw`A^{-1} = \tfrac{1}{\det A}\operatorname{adj} A`)}이 나오며, 2 × 2일 때는 익숙한 “자리 바꾸고 부호 바꾸기”입니다.</p>`,
    cam: cam('cramer', 12.5, { az: 4, dy: 0.9 }), lit: 'kB', look: {}, scene: 'cramer',
    fig: "넓이의 비로 나타낸 x₁",
  },
];

const mstr = X => `[[${X.map(r => r.map(x => g(x, 2)).join(', ')).join('], [')}]]`;
const vol = X => g(M.det3(X), 2);
export const PLATES = {
  oBox: { text: "A가 옮긴 단위 정육면체: A의 세 열이 만드는 상자. 부피가 1에서 |det A| = 5로 커집니다.", facts: s => { const X = M.openAt(P('open', s)); return [["현재 부피", vol(X)], ["det A", `${M.D3}`]]; } },
  oBoxCols: { text: "e₁, e₂, e₃의 상: A의 열 ⟨2, 0, 1⟩, ⟨1, 2, 0⟩, ⟨0, 1, 1⟩이 전체 크기로 나타남.", facts: () => [0, 1, 2].map(j => [`column ${j + 1}`, `⟨${M.col(A, j).join(', ')}⟩`]) },
  aPar: { text: "⟨3, 1⟩과 ⟨1, 2⟩가 만드는 평행사변형. 넓이는 3·2 − 1·1 = 5입니다.", facts: () => [['ad', '6'], ['bc', '1'], ['area', `${M.ARD}`]] },
  aCols: { text: "A의 두 열: ⟨a, c⟩와 ⟨b, d⟩.", facts: () => [["⟨a, c⟩", '⟨3, 1⟩'], ["⟨b, d⟩", '⟨1, 2⟩']] },
  aBox: { text: "평행사변형을 포함하는 직사각형, (a + b) × (c + d).", facts: () => [['size', `${M.BOX[0]} × ${M.BOX[1]}`], ['area', `${M.BOX[0] * M.BOX[1]}`]] },
  aCut: { text: "평행사변형 바깥 부분: 삼각형 네 개와 정사각형 두 개, 모두 합쳐 7제곱단위.", facts: () => M.PIECES.map((p, k) => [`${p.kind === 'tri' ? 'triangle' : 'square'} ${k + 1}`, g(p.area)]) },
  cBox: { text: "A의 열이 만드는 상자, 세 번째 열을 a₃ + s·a₁로 바꾼 것. 모서리를 따라 기울이면 밑면과 높이가 그대로이므로 부피도 그대로입니다.", facts: s => [['volume', vol(M.cofAt(P('cof', s)))]] },
  cBoxCols: { text: "열들. 세 번째 열이 첫째 열과 평행하게 미끄러집니다.", facts: s => { const X = M.cofAt(P('cof', s)); return [["세 번째 열", `⟨${M.col(X, 2).map(v => g(v, 2)).join(', ')}⟩`]]; } },
  pGhost: { text: "열연산을 하기 전의 [[3, 1], [1, 2]]의 평행사변형.", facts: () => [['area', '5']] },
  pPar: { text: "그 순간의 행렬의 평행사변형.", facts: s => { const X = M.propsAt(P('props', s)); return [['matrix', mstr(X)], ['det', g(M.det2(X), 2)], ['step', M.propsStage(P('props', s))]]; } },
  pCols: { text: "첫째 열 ⟨3, 1⟩은 고정, 둘째 열은 똑바로 서도록 밀린 뒤 두 배가 됨.", facts: s => { const X = M.propsAt(P('props', s)); return [["열 2", `⟨${M.col(X, 1).map(v => g(v, 2)).join(', ')}⟩`]]; } },
  mUnit: { text: "단위 정사각형, 넓이 1.", facts: () => [['area', '1']] },
  mSq: { text: "B에 의한 단위 정사각형, 이어서 A에 의한 것까지. 넓이는 두 배율의 곱입니다.", facts: s => [["현재 넓이", g(M.det2(M.prodAt(P('prod', s))), 2)], ["det B", `${M.det2(M.PB)}`], ["det AB", `${M.det2(M.PAB)}`]] },
  rGhost: { text: "변환 전의 깃발: 왼쪽에서 오른쪽으로 읽으며, 깃대는 왼쪽.", facts: () => [['det', '1']] },
  rFlag: { text: "[[1 − 2t, 0], [0, 1]]에 의한 깃발. t = ½에서는 선분(det 0)이고, t = 1에서는 거울상(det −1)입니다.", facts: s => [['det', g(M.det2(M.orientAt(P('orient', s))), 2)]] },
  rCols: { text: "첫째 열은 ⟨1, 0⟩에서 ⟨0, 0⟩을 지나 ⟨−1, 0⟩까지 움직입니다. 첫째 열에서 둘째 열로 도는 방향이 반시계에서 시계로 바뀝니다.", facts: s => [["열 1", `⟨${g(M.orientAt(P('orient', s))[0][0], 2)}, 0⟩`]] },
  kA: { text: "A의 열이 만드는 평행사변형, 넓이 det A = 5.", facts: () => [['a₁', '⟨2, 1⟩'], ['a₂', '⟨1, 3⟩'], ['area', `${M.CD}`]] },
  kB: { text: "첫째 변을 x₁a₁ = 2a₁로 늘린 뒤 a₂를 따라 b까지 미끄러뜨림. 늘이면 넓이가 두 배가 되고, 미끄러뜨리면 넓이가 유지됩니다.", facts: s => { const v = M.cramerSide(P('cramer', s)); return [["첫째 변", `⟨${v.map(x => g(x, 2)).join(', ')}⟩`], ['area', g(M.det2([[v[0], M.CA[0][1]], [v[1], M.CA[1][1]]]), 2)]]; } },
  kb: { text: "b = 2a₁ + a₂: 연립방정식의 우변.", facts: () => [['x₁', `${M.CX[0]}`], ['x₂', `${M.CX[1]}`]] },
  kCols: { text: "a₂, 두 평행사변형이 공유하는 변.", facts: () => [['a₂', '⟨1, 3⟩']] },
};
