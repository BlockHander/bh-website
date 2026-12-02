// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every number comes from model.js.
import * as M from './model.js';
import { SPOT } from './world.js';
import { tex } from '../engine/tex.js';

const g = (x, n = 3) => { const r = +x.toFixed(n); return (r < 0 ? '−' : '') + Math.abs(r); };
const n = (x, d = 3) => String(+x.toFixed(d) || 0);
const NL = String.raw` \\ `;
const mt = A => String.raw`\begin{bmatrix} ${A.map(r => r.map(x => n(x)).join(' & ')).join(NL)} \end{bmatrix}`;
const cv = v => String.raw`\begin{bmatrix} ${v.map(x => n(x)).join(NL)} \end{bmatrix}`;
const vec = v => `⟨${v.map(x => g(x)).join(', ')}⟩`;
const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 3 } = {}) => ({ target: [SPOT[k][0] + dx, SPOT[k][1] + dy, 0], az, el, dist: dist * 1.38 });
const P = (k, s) => M.phase(k, s);
const H = M.H90.map(r => r.map(x => +x.toFixed(9)));

export const PAGES = [
  {
    kicker: "2장", title: "행렬과 변환", sub: "모든 행렬은 공간의 함수이다",
    body: `
      <p class="lede">1단원에서는 행렬을 연립방정식을 저장하는 데 썼습니다. 이 단원은 반대로 읽습니다. 행렬은 벡터를 받아 다른 벡터 ${tex.inline(String.raw`\mathbf{x} \mapsto A\mathbf{x}`)}를 내놓는 기계입니다. 평면의 모든 벡터를 한꺼번에 넣으면 평면 전체가 움직입니다.</p>
      <p>그림은 모눈종이를 세 행렬, 곧 밀림, 늘이기, 회전에 차례로 통과시킵니다. 종이를 어떻게 밀어도 선은 곧게 유지되고, 평행선은 평행하게, 간격이 같은 선은 간격이 같게 남으며, 원점은 움직이지 않습니다. 이것이 <b>선형변환</b>의 특징입니다.</p>
      <p>빨간 화살표와 파란 화살표는 두 단위벡터 ${tex.inline(String.raw`\mathbf{e}_1 = ${cv([1, 0])}`)}과 ${tex.inline(String.raw`\mathbf{e}_2 = ${cv([0, 1])}`)}가 도착하는 곳입니다. 그것들이 행렬의 열이며, 나머지를 모두 결정합니다. 모눈의 각 점은 한 벡터의 몇 걸음과 다른 벡터의 몇 걸음으로 이루어져 있기 때문입니다.</p>
      <p>글꼴에서 영화 프레임까지, 컴퓨터가 2D나 3D로 그리는 모든 것은 좌표에 행렬을 곱하는 이 방식으로 배치됩니다.</p>`,
    cam: cam('open', 12.5, { az: -6, dy: 0.5 }), lit: 'oPaper', look: {}, scene: 'open',
    fig: "밀리고, 늘어나고, 회전한 평면",
  },
  {
    kicker: '2.1', title: "선형변환", sub: "합과 상수배가 그대로 통과한다",
    body: `
      <p class="lede">${tex.inline(String.raw`\mathbb{R}^n`)}에서 ${tex.inline(String.raw`\mathbb{R}^m`)}로의 <b>변환</b> <i>T</i>는 ${tex.inline(String.raw`\mathbb{R}^n`)}의 각 벡터 <b>x</b>에 ${tex.inline(String.raw`\mathbb{R}^m`)}의 <b>상</b> ${tex.inline(String.raw`T(\mathbf{x})`)}를 대응시킵니다. 모든 벡터와 스칼라에 대해</p>
      <div class="eq">${tex(String.raw`T(\mathbf{u} + \mathbf{v}) = T(\mathbf{u}) + T(\mathbf{v}), \qquad T(c\mathbf{u}) = cT(\mathbf{u})`)}</div>
      <p>이 성립하면 <b>선형</b>입니다. 모든 행렬 변환 ${tex.inline(String.raw`T(\mathbf{x}) = A\mathbf{x}`)}은 선형입니다. ${tex.inline(String.raw`A(\mathbf{u} + \mathbf{v}) = A\mathbf{u} + A\mathbf{v}`)}이고 ${tex.inline(String.raw`A(c\mathbf{u}) = cA\mathbf{u}`)}이기 때문입니다. 선형사상은 항상 <b>0</b>을 <b>0</b>으로 보내므로, 평행이동인 ${tex.inline(String.raw`T(\mathbf{x}) = \mathbf{x} + ${cv([1, 0])}`)}는 선형이 아닙니다.</p>
      <p>그림은 ${tex.inline(String.raw`A = ${mt(M.AL)}`)}을 ${tex.inline(String.raw`\mathbf{u} = ${cv(M.LU_)}`)}, ${tex.inline(String.raw`\mathbf{v} = ${cv(M.LV)}`)}, 그리고 그 합 ${tex.inline(cv(M.LW))}에 적용합니다.</p>
      <div class="eq">${tex(String.raw`A\mathbf{u} = ${cv(M.AU)},\quad A\mathbf{v} = ${cv(M.AV)},\quad A(\mathbf{u} + \mathbf{v}) = ${cv(M.AW)} = A\mathbf{u} + A\mathbf{v}`)}</div>
      <p><b>u</b>와 <b>v</b>가 만드는 평행사변형은 <i>A</i><b>u</b>와 <i>A</i><b>v</b>가 만드는 평행사변형으로, 그 대각선은 대각선으로 옮겨집니다. 선형성이 말하는 것은 이것이 전부이고, 그림으로 그리면 <b>선형사상은 평행사변형을 평행사변형으로 옮긴다</b>는 것입니다. 두 규칙을 합치면 ${tex.inline(String.raw`T(c_1\mathbf{v}_1 + \cdots + c_p\mathbf{v}_p) = c_1T(\mathbf{v}_1) + \cdots + c_pT(\mathbf{v}_p)`)}입니다. 선형사상은 모든 일차결합을 보존합니다. 공학에서는 이것을 <b>중첩의 원리</b>라고 부릅니다.</p>`,
    cam: cam('lin', 12, { az: 5, dy: 0.4 }), lit: 'lW', look: {}, scene: 'lin',
    fig: "A(u + v) = Au + Av",
  },
  {
    kicker: '2.2', title: "선형변환의 행렬", sub: "그 열은 e₁과 e₂의 상이다",
    body: `
      <p class="lede">모든 벡터는 단위벡터의 결합 ${tex.inline(String.raw`\mathbf{x} = x_1\mathbf{e}_1 + x_2\mathbf{e}_2`)}이므로 선형성에 의해 ${tex.inline(String.raw`T(\mathbf{x}) = x_1T(\mathbf{e}_1) + x_2T(\mathbf{e}_2)`)}입니다. 단위벡터가 어디로 가는지 알면 모든 것이 어디로 가는지 알 수 있습니다.</p>
      <p>따라서 ${tex.inline(String.raw`\mathbb{R}^n`)}에서 ${tex.inline(String.raw`\mathbb{R}^m`)}로의 모든 선형변환은 <b>표준행렬</b>에 의한 행렬 변환입니다.</p>
      <div class="eq">${tex(String.raw`A = \begin{bmatrix} T(\mathbf{e}_1) & T(\mathbf{e}_2) & \cdots & T(\mathbf{e}_n) \end{bmatrix}`)}</div>
      <p>행렬을 찾으려면 각 단위벡터가 어디에 도착하는지 묻고, 그 답을 열로 적으면 됩니다. 그림의 네 가지는 다음과 같습니다.</p>
      <ul>
        ${M.GALLERY.map(({ name, A }) => `<li><b>${name}</b>: ${tex.inline(mt(A.map(r => r.map(x => +x.toFixed(3)))))}</li>`).join('')}
      </ul>
      <p>회전의 열은 ${tex.inline(String.raw`\langle \cos 60^\circ, \sin 60^\circ \rangle`)}과 ${tex.inline(String.raw`\langle -\sin 60^\circ, \cos 60^\circ \rangle`)}이므로 정확한 성분은 ${tex.inline(String.raw`\tfrac12`)}과 ${tex.inline(String.raw`\pm\tfrac{\sqrt3}{2}`)}입니다.</p>
      <p>두 벡터가 같은 상을 갖지 않으면 변환은 <b>일대일</b>이며, 행렬에서는 열이 일차독립이라는 뜻입니다. ${tex.inline(String.raw`\mathbb{R}^m`)}의 모든 벡터가 어떤 벡터의 상이면 <b>위로의</b> 사상(전사)이며, 열이 ${tex.inline(String.raw`\mathbb{R}^m`)}를 생성한다는 뜻입니다. 사영은 둘 다 아닙니다. 평면을 <i>x</i>축 위로 납작하게 만들어 ⟨1, 0⟩과 ⟨1, 1⟩을 같은 곳으로 보내고, 축 밖의 점은 어느 것도 상이 되지 않습니다.</p>`,
    cam: cam('std', 15, { az: 3 }), lit: 'gshear', look: {}, scene: 'std',
    fig: "열로 나타낸 네 개의 표준행렬",
  },
  {
    kicker: '2.3', title: "행렬 연산", sub: "곱셈은 하나를 한 뒤 다른 하나를 하는 것",
    body: `
      <p class="lede">크기가 같은 행렬은 성분별로 더하고 성분별로 스칼라배를 합니다. 흥미로운 연산은 곱입니다. <i>B</i>를 적용한 다음 <i>A</i>를 적용하면 <b>x</b>가 ${tex.inline(String.raw`A(B\mathbf{x})`)}로 갑니다. 이 둘을 한꺼번에 하는 하나의 행렬이 <b>곱</b> <i>AB</i>이며, 그 열은 <i>B</i>의 열에 <i>A</i>를 곱한 것입니다.</p>
      <div class="eq">${tex(String.raw`AB = \begin{bmatrix} A\mathbf{b}_1 & A\mathbf{b}_2 & \cdots & A\mathbf{b}_p \end{bmatrix}`)}</div>
      <p>성분별로 쓰면 이것이 <b>행-열 규칙</b>입니다. <i>AB</i>의 (<i>i</i>, <i>j</i>) 성분은 <i>A</i>의 <i>i</i>행과 <i>B</i>의 <i>j</i>열의 내적입니다. <i>AB</i>는 <i>A</i>의 열 수가 <i>B</i>의 행 수와 같을 때 존재합니다. <i>m</i> × <i>n</i> 행렬과 <i>n</i> × <i>p</i> 행렬의 곱은 <i>m</i> × <i>p</i> 행렬입니다.</p>
      <p>순서가 중요합니다. <i>A</i>가 평면을 90° 돌리고 <i>B</i>가 평면을 미는 경우를 봅시다.</p>
      <div class="eq">${tex(String.raw`A = ${mt(M.PA)},\ B = ${mt(M.PB)}, \quad AB = ${mt(M.PAB)},\ BA = ${mt(M.PBA)}`)}</div>
      <p>밀고 나서 돌린 것(<i>AB</i>, 왼쪽)과 돌리고 나서 민 것(<i>BA</i>, 오른쪽)은 깃발을 서로 다른 곳에 놓습니다. 일반적으로 ${tex.inline(String.raw`AB \ne BA`)}이고, ${tex.inline(String.raw`AB = AC`)}라고 해서 ${tex.inline(String.raw`B = C`)}라는 뜻은 아닙니다. 성립하는 것은 ${tex.inline(String.raw`A(BC) = (AB)C`)}, ${tex.inline(String.raw`A(B + C) = AB + AC`)}이며, 항등행렬 <i>I</i>는 아무것도 바꾸지 않습니다.</p>
      <p><b>전치행렬</b> ${tex.inline(String.raw`A^T`)}는 행과 열을 맞바꾸며, 곱의 순서를 뒤집습니다. ${tex.inline(String.raw`(AB)^T = B^TA^T`)}. 거듭제곱은 반복된 곱입니다. ${tex.inline(String.raw`A^k = A \cdots A`)}.</p>`,
    cam: cam('prod', 14, { az: 0, dy: 0.4 }), lit: 'pAB', look: {}, scene: 'prod',
    fig: "AB와 BA: 같은 두 동작, 서로 다른 순서",
  },
  {
    kicker: '2.4', title: "행렬의 역행렬", sub: "변환을 되돌리기",
    body: `
      <p class="lede">정사각행렬 <i>A</i>는 어떤 행렬 ${tex.inline('A^{-1}')}가 그것을 되돌릴 때, 곧 ${tex.inline(String.raw`A^{-1}A = AA^{-1} = I`)}일 때 <b>가역</b>입니다. 그러면 ${tex.inline(String.raw`A\mathbf{x} = \mathbf{b}`)}은 각 <b>b</b>에 대해 해가 정확히 하나이며, ${tex.inline(String.raw`\mathbf{x} = A^{-1}\mathbf{b}`)}입니다.</p>
      <p>${tex.inline(String.raw`ad - bc \ne 0`)}인 2 × 2 행렬 ${tex.inline(String.raw`\begin{bmatrix} a & b \\ c & d \end{bmatrix}`)}에서는 대각 성분을 서로 바꾸고, 나머지에 부호를 바꾼 다음 ${tex.inline("ad - bc")}으로 나눕니다. 그림의 행렬은 ${tex.inline(`ad - bc = ${M.det(M.AI)}`)}입니다.</p>
      <div class="eq">${tex(String.raw`A = ${mt(M.AI)}, \quad A^{-1} = ${mt(M.AII)}, \quad A^{-1}${cv(M.IB)} = ${cv(M.IX)}`)}</div>
      <p>그림에서 <i>A</i>는 깃발과 점 <b>x</b> = ${vec(M.IX)}를 <b>b</b> = ${vec(M.IB)}로 옮기고, 이어서 ${tex.inline('A^{-1}')}가 둘을 모두 제자리로 돌려놓습니다.</p>
      <p>더 큰 행렬에서는 <i>A</i>를 <i>I</i>와 나란히 놓고 행 감소를 합니다. <i>A</i>가 <i>I</i>로 감소하면 같은 단계가 <i>I</i>를 ${tex.inline('A^{-1}')}로 바꾸고, 감소하지 않으면 <i>A</i>에는 역행렬이 없습니다.</p>
      <div class="eq">${tex(String.raw`\left[\begin{array}{rrr|rrr} 1 & 0 & 1 & 1 & 0 & 0 \\ 0 & 1 & 1 & 0 & 1 & 0 \\ 1 & 1 & 0 & 0 & 0 & 1 \end{array}\right] \to \left[\begin{array}{rrr|rrr} 1 & 0 & 0 & \frac12 & -\frac12 & \frac12 \\ 0 & 1 & 0 & -\frac12 & \frac12 & \frac12 \\ 0 & 0 & 1 & \frac12 & \frac12 & -\frac12 \end{array}\right]`)}</div>
      <p>역행렬은 양말과 신발을 벗을 때처럼 곱의 순서를 뒤집습니다. ${tex.inline(String.raw`(AB)^{-1} = B^{-1}A^{-1}`)}. 또한 ${tex.inline(String.raw`(A^{-1})^{-1} = A`)}와 ${tex.inline(String.raw`(A^T)^{-1} = (A^{-1})^T`)}도 성립합니다.</p>`,
    cam: cam('inv', 12, { az: -5, dy: 0.5 }), lit: 'nSolve', look: {}, scene: 'inv',
    fig: "A로 보낸 뒤 A⁻¹로 되돌린다",
  },
  {
    kicker: '2.5', title: "가역행렬 정리", sub: "많은 질문, 하나의 답",
    body: `
      <p class="lede"><i>n</i> × <i>n</i> 정사각행렬 <i>A</i>에 대해 다음은 <b>모두 참이거나 모두 거짓</b>입니다.</p>
      <ul>
        <li><i>A</i>가 가역이다.</li>
        <li><i>A</i>가 <i>I</i>로 행 감소된다. 피벗이 <i>n</i>개이다.</li>
        <li>${tex.inline(String.raw`A\mathbf{x} = \mathbf{0}`)}이 자명해만 갖는다. 열이 일차독립이다. ${tex.inline(String.raw`\mathbf{x} \mapsto A\mathbf{x}`)}가 일대일이다.</li>
        <li>${tex.inline(String.raw`A\mathbf{x} = \mathbf{b}`)}이 모든 <b>b</b>에 대해 해를 갖는다. 열이 ${tex.inline(String.raw`\mathbb{R}^n`)}를 생성한다. ${tex.inline(String.raw`\mathbf{x} \mapsto A\mathbf{x}`)}가 위로의 사상이다.</li>
        <li>${tex.inline('A^T')}가 가역이다. ${tex.inline(String.raw`\det A \ne 0`)} (3단원).</li>
      </ul>
      <p>따라서 정사각행렬에서는 일대일과 위로의 사상이 함께 성립합니다. 그림은 이것이 성립하지 않을 때의 모습을 보여 줍니다. ${tex.inline(String.raw`S = ${mt(M.SG)}`)}는 ${tex.inline(String.raw`${cv([2, 1])} = 2${cv([1, 0.5])}`)}이므로 열이 한 직선 위에 있습니다. 이 행렬은 평면 전체를 그 직선(파란색) 위로 짓누릅니다. 모든 출력이 ⟨2, 1⟩의 배수이므로, 그 직선 밖의 <b>b</b>에 대해서는 ${tex.inline(String.raw`S\mathbf{x} = \mathbf{b}`)}이 해를 갖지 않습니다.</p>
      <p>또한 일대일이 아닙니다. ${vec(M.SG_NULL)}의 모든 배수(빨강)가 <b>0</b>으로 가기 때문이며, ${tex.inline(String.raw`S${cv(M.SG_NULL)} = ${cv(M.app(M.SG, M.SG_NULL))}`)}입니다. 직선 전체의 점들이 한 점으로 무너집니다. 납작해진 평면을 펼 방법은 없으므로 <i>S</i>에는 역행렬이 없습니다.</p>`,
    cam: cam('imt', 12.5, { az: 4, dy: 0.2 }), lit: 'sNull', look: {}, scene: 'imt',
    fig: "특이행렬은 평면을 납작하게 만든다",
  },
  {
    kicker: '2.6', title: "LU 분해", sub: "소거 과정을 저장해 두고 다시 쓰기",
    body: `
      <p class="lede">교환이 없는 행 감소는 <i>A</i>를 <i>LU</i>로 씁니다. <i>U</i>는 사다리꼴, 곧 위삼각행렬이고, <i>L</i>은 대각 성분이 1인 아래삼각행렬로 소거에서 쓴 배수들을 담고 있습니다.</p>
      <div class="eq">${tex(String.raw`${mt(M.LA)} = ${mt(M.LL)}${mt(M.LUu)}`)}</div>
      <p>여기서 소거는 1행의 ${M.LL[1][0]}배를 2행에서 뺐고, 그 ${M.LL[1][0]}가 <i>L</i>에 들어 있습니다. 변환으로 보면 <i>A</i> = <i>LU</i>는 먼저 <i>U</i>(<i>x</i>축 방향의 늘이기와 밀림)가 작용하고, 그다음 <i>L</i>(<i>y</i>축 방향의 밀림)이 작용한다는 뜻이며, 그림이 이를 보여 줍니다.</p>
      <p>${tex.inline(String.raw`\mathbf{b} = ${cv(M.LB)}`)}일 때 ${tex.inline(String.raw`A\mathbf{x} = \mathbf{b}`)}을 풀려면 삼각 연립방정식 두 개를 각각 대입으로 풉니다.</p>
      <div class="eq">${tex(String.raw`L\mathbf{y} = \mathbf{b} \Rightarrow \mathbf{y} = ${cv(M.LY)}, \qquad U\mathbf{x} = \mathbf{y} \Rightarrow \mathbf{x} = ${cv(M.LX)}`)}</div>
      <p>확인: ${tex.inline(String.raw`${mt(M.LA)}${cv(M.LX)} = ${cv(M.app(M.LA, M.LX))}`)}. 왜 이렇게 할까요? <i>n</i> × <i>n</i> 행렬을 분해하는 데에는 한 번에 약 ${tex.inline(String.raw`\tfrac23 n^3`)}번의 산술 연산이 들고, 새로운 <b>b</b>마다 약 ${tex.inline('2n^2')}번만 듭니다. 같은 연립방정식을 수천 개의 우변(다리에 걸리는 하중, 회로의 입력)에 대해 푸는 공학 소프트웨어는 한 번 분해하고 <i>L</i>과 <i>U</i>를 다시 씁니다.</p>`,
    cam: cam('lu', 13, { az: 5, dy: 0.9 }), lit: 'uPaper', look: {}, scene: 'lu',
    fig: "먼저 U, 이어서 L: 합치면 A",
  },
  {
    kicker: '2.7', title: "컴퓨터 그래픽에서의 행렬", sub: "좌표 하나를 더하면 이동이 곱이 된다",
    body: `
      <p class="lede">2 × 2 행렬은 돌리고, 반사하고, 밀고, 늘일 수 있지만 미끄러뜨릴 수는 없습니다. 항상 원점을 고정하기 때문입니다. 그래픽에는 이동도 필요하므로 각 점에 세 번째 좌표 1을 줍니다. 이 <b>동차좌표</b>에서 (<i>x</i>, <i>y</i>)는 ${tex.inline(String.raw`(x, y, 1)`)}이고, (<i>h</i>, <i>k</i>)만큼의 이동은 행렬입니다.</p>
      <div class="eq">${tex(String.raw`\begin{bmatrix} 1 & 0 & h \\ 0 & 1 & k \\ 0 & 0 & 1 \end{bmatrix}${"\\begin{bmatrix} x \\\\ y \\\\ 1 \\end{bmatrix}"} = ${"\\begin{bmatrix} x + h \\\\ y + k \\\\ 1 \\end{bmatrix}"}`)}</div>
      <p>이제 모든 동작이 3 × 3 행렬이고, 연속된 동작은 곱 하나가 됩니다. 깃발을 원점이 아니라 점 (${M.HC.join(', ')}) 둘레로 ${M.HDEG}° 돌리려면 (${M.HC.join(', ')})를 원점으로 옮기고, 돌리고, 다시 되돌립니다. 오른쪽에서 왼쪽으로 읽으면</p>
      <div class="eq">${tex(String.raw`\begin{bmatrix} 1 & 0 & ${M.HC[0]} \\ 0 & 1 & ${M.HC[1]} \\ 0 & 0 & 1 \end{bmatrix}\begin{bmatrix} 0 & -1 & 0 \\ 1 & 0 & 0 \\ 0 & 0 & 1 \end{bmatrix}\begin{bmatrix} 1 & 0 & -${M.HC[0]} \\ 0 & 1 & -${M.HC[1]} \\ 0 & 0 & 1 \end{bmatrix} = ${mt(H)}`)}</div>
      <p>한 꼭짓점을 확인해 봅시다. 깃발의 꼭짓점 (3, 1)은 ${tex.inline(String.raw`${mt(H)}${"\\begin{bmatrix} 3 \\\\ 1 \\\\ 1 \\end{bmatrix}"} = ${cv([...M.happ(M.H90, [3, 1]).map(v => +v.toFixed(9)), 1])}`)}로 가며, 이는 (2, 1) 둘레의 4분의 1 회전입니다.</p>
      <p>3D 그래픽도 네 번째 좌표를 두고 4 × 4 행렬을 같은 방식으로 씁니다. 그래픽 칩은 프레임마다 수백만 개의 점에 이 행렬들을 곱합니다. 이 책의 그림도 그렇게 그려집니다.</p>`,
    cam: cam('homog', 12, { az: -5, dy: 0.5 }), lit: 'hFlag', look: {}, scene: 'homog',
    fig: "점 둘레의 회전을 3 × 3 곱 하나로",
  },
];

const mstr = A => `[[${A.map(r => r.map(x => g(x, 2)).join(', ')).join('], [')}]]`;
const cur = (k, s, f) => mstr(f(P(k, s)));
export const PLATES = {
  oPaper: { text: "그 순간의 행렬에 의해 옮겨진 모눈종이. 선은 곧고 평행하며 간격이 같게 유지되고, 원점은 그대로입니다.", facts: s => [['matrix', cur('open', s, u => M.chain(u, M.OPEN))]] },
  oPaperCols: { text: "e₁(빨강)과 e₂(파랑)의 상: 행렬의 첫째 열과 둘째 열.", facts: s => { const A = M.chain(P('open', s), M.OPEN); return [["열 1", vec([A[0][0], A[1][0]].map(v => +v.toFixed(2)))], ["열 2", vec([A[0][1], A[1][1]].map(v => +v.toFixed(2)))]]; } },
  lGrid: { text: "A = [[2, −1], [1, 1]]에 의해 I에서 커졌다가 되돌아오는 모눈.", facts: s => [["현재의 행렬", cur('lin', s, u => M.lerpM(M.I2, M.AL, M.hold(u)))]] },
  lGhost: { text: "A가 작용하기 전의 u = ⟨1, 1⟩, v = ⟨1, −1⟩, u + v = ⟨2, 0⟩.", facts: () => [['u', vec(M.LU_)], ['v', vec(M.LV)], ["u + v", vec(M.LW)]] },
  lU: { text: "u의 상: A⟨1, 1⟩ = ⟨2 − 1, 1 + 1⟩.", facts: () => [["Au", vec(M.AU)]] },
  lV: { text: "v의 상: A⟨1, −1⟩ = ⟨2 + 1, 1 − 1⟩.", facts: () => [["Av", vec(M.AV)]] },
  lW: { text: "u + v의 상. Au와 Av가 만드는 평행사변형의 대각선입니다: A(u + v) = Au + Av.", facts: () => [['A(u + v)', vec(M.AW)], ["Au + Av", vec(M.add(M.AU, M.AV))]] },
  ...Object.fromEntries(M.GALLERY.flatMap(({ key, name, A }) => [[`g${key}`, { text: `${name}. Its columns are where e₁ and e₂ land.`, facts: () => [['matrix', mstr(A)], ['det', g(M.det(A), 3)]] }],
    [`g${key}Cols`, { text: "빨강은 T(e₁), 파랑은 T(e₂): 열로 읽어 냅니다.", facts: () => [['T(e₁)', vec([A[0][0], A[1][0]].map(v => +v.toFixed(3)))], ['T(e₂)', vec([A[0][1], A[1][1]].map(v => +v.toFixed(3)))]] }]])),
  pAB: { text: "AB: 먼저 밀기(B), 이어서 회전(A). 곱은 오른쪽에서 왼쪽으로 읽습니다.", facts: () => [['AB', mstr(M.PAB)]] },
  pABCols: { text: "지금까지의 곱의 열.", facts: s => { const A = M.prodAt(P('prod', s), M.PB, M.PA); return [["현재의 행렬", mstr(A)]]; } },
  pBA: { text: "BA: 먼저 회전(A), 이어서 밀기(B). 다른 행렬이므로 다른 곳에 놓입니다.", facts: () => [['BA', mstr(M.PBA)]] },
  pBACols: { text: "지금까지의 곱의 열.", facts: s => [["현재의 행렬", mstr(M.prodAt(P('prod', s), M.PA, M.PB))]] },
  nPaper: { text: "A = [[2, 1], [1, 1]]에 의한 종이, 이어서 되돌리는 A⁻¹ = [[1, −1], [−1, 2]]에 의한 종이.", facts: s => [["현재의 행렬", cur('inv', s, M.invAt)], ["det A", g(M.det(M.AI))]] },
  nPaperCols: { text: "그 순간의 행렬의 열.", facts: s => [["현재의 행렬", cur('inv', s, M.invAt)]] },
  nSolve: { text: "x = ⟨1, 1⟩은 Ax = b = ⟨3, 2⟩를 만족하는 유일한 벡터이며, A⁻¹는 b에서 그것을 찾아 줍니다.", facts: () => [['b', vec(M.IB)], ['A⁻¹b', vec(M.IX)]] },
  sDots: { text: "S = [[1, 2], [½, 1]]로 옮긴 5 × 5 점 격자. 모든 점이 ⟨2, 1⟩을 지나는 직선 위에 놓입니다.", facts: s => [["현재의 행렬", cur('imt', s, M.imtAt)], ["현재의 det", g(M.det(M.imtAt(P('imt', s))), 3)]] },
  sNull: { text: "⟨−2, 1⟩의 배수들. S는 이들을 모두 0으로 보냅니다: ⟨−2 + 2, −1 + 1⟩.", facts: () => [["S⟨−2, 1⟩", vec(M.app(M.SG, M.SG_NULL))]] },
  sCol: { text: "⟨2, 1⟩의 배수들의 직선, 곧 S의 모든 출력이 놓이는 곳. 그 밖의 벡터에는 도달하지 못합니다.", facts: () => [["S⟨1, 0⟩", vec(M.app(M.SG, [1, 0]))], ["S⟨0, 1⟩", vec(M.app(M.SG, [0, 1]))]] },
  uPaper: { text: "U에 이어 L을 통과한 종이. 두 행렬의 곱은 A = [[2, 1], [4, 5]]입니다.", facts: s => [["현재의 행렬", cur('lu', s, M.luAt)]] },
  uPaperCols: { text: "그 순간의 행렬의 열. 마지막에는 A의 열 ⟨2, 4⟩와 ⟨1, 5⟩.", facts: s => [["현재의 행렬", cur('lu', s, M.luAt)]] },
  hFlag: { text: "3 × 3 행렬 하나 T(2, 1) R T(−2, −1)로 (2, 1) 둘레로 돌린 깃발.", facts: s => [['angle', `${g(M.homogDeg(P('homog', s)), 1)}°`]] },
  hPivot: { text: "회전의 중심점. 제자리에 머뭅니다: 0으로 옮기고, 돌리고(0은 0 그대로), 다시 되돌립니다.", facts: () => [['pivot', '(2, 1)']] },
  hOrigin: { text: "원점. 2 × 2 행렬은 이 점 둘레로만 돌릴 수 있고, 동차좌표는 어느 점 둘레로도 돌릴 수 있습니다.", facts: () => [["(0, 0)이 가는 곳", `(${M.happ(M.H90, [0, 0]).map(v => g(v)).join(', ')})`]] },
};
