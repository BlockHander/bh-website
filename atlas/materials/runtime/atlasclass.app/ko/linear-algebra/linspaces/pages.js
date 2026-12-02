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
const fr = x => { for (const d of [1, 2, 3, 4, 6]) { const k = Math.round(x * d); if (Math.abs(k / d - x) < 1e-9) return d === 1 ? `${k}` : String.raw`${k < 0 ? '-' : ''}\tfrac{${Math.abs(k)}}{${d}}`; } return n(x); };
const mf = A => String.raw`\begin{bmatrix} ${A.map(r => r.map(fr).join(' & ')).join(NL)} \end{bmatrix}`;
const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 3 } = {}) => ({ target: [SPOT[k][0] + dx, SPOT[k][1] + dy, 0], az, el, dist: dist * 1.38 });
const P = (k, s) => M.phase(k, s);
const ang = v => `⟨${v.map(x => g(x)).join(', ')}⟩`;
const A = M.NA;

export const PAGES = [
  {
    kicker: "4장", title: "벡터공간", sub: "생성, 기저, 차원",
    body: `
      <p class="lede">공간의 두 벡터 ${tex.inline(String.raw`\mathbf{a} = ${cv(M.OA)}`)}와 ${tex.inline(String.raw`\mathbf{b} = ${cv(M.OB)}`)}를 잡고, 모든 결합 ${tex.inline(String.raw`s\mathbf{a} + t\mathbf{b}`)}를 만듭니다. 이 결합들은 원점을 지나는 평면 ${tex.inline("x_1 - 2x_2 + x_3 = 0")}을 채웁니다. 그림에서 계수는 이리저리 움직이지만 빨간 화살표는 평면을 벗어나지 않습니다.</p>
      <p>그 평면은 그 자체로 <b>벡터공간</b>입니다. 평면의 두 벡터를 더하거나 하나를 스칼라배해도 여전히 평면 안에 있습니다. 평면은 ${tex.inline('\\mathbb{R}^3')}의 <b>부분공간</b>이며, <b>a</b>와 <b>b</b>는 그 <b>기저</b>입니다. 이 둘은 평면을 생성하고 남는 벡터가 없습니다. 따라서 평면의 <b>차원</b>은 2입니다.</p>
      <p>이 단원은 이 말들을 정확하게 만들고, 모든 행렬이 가진 두 부분공간, 곧 행렬이 0으로 보내는 벡터들과 행렬이 도달할 수 있는 벡터들을 찾습니다. 두 차원의 합은 항상 열의 수와 같습니다.</p>`,
    cam: cam('open', 10.5, { az: -30, el: 18, dy: 0.4 }), lit: 'oComb', look: {}, scene: 'open',
    fig: "모든 s·a + t·b는 한 평면 위에 있다",
  },
  {
    kicker: '4.1', title: "벡터공간과 부분공간", sub: "합과 상수배에 대해 닫혀 있다",
    body: `
      <p class="lede"><b>벡터공간</b>은 더하고 스칼라배할 수 있는 대상들의 집합 <i>V</i>로서 열 가지 규칙(공리)을 따릅니다. 합과 상수배가 <i>V</i> 안에 머물고, 덧셈은 교환법칙과 결합법칙을 만족하며, 영벡터가 있고 모든 <b>u</b>에 음의 벡터가 있으며, 스칼라배는 분배법칙을 만족하고 수처럼 작동합니다. ${tex.inline('\\mathbb{R}^n')}이 모범적인 예이지만, 규칙을 따르기만 하면 무엇이든 대상이 될 수 있습니다. 차수가 <i>n</i> 이하인 다항식(${tex.inline('\\mathbb{P}_n')}), <i>m</i> × <i>n</i> 행렬, 구간에서 연속인 함수가 그 예입니다.</p>
      <p><i>V</i>의 <b>부분공간</b>은 세 가지 성질을 갖는 부분집합 <i>H</i>입니다.</p>
      <ul>
        <li><i>V</i>의 영벡터가 <i>H</i>에 속한다.</li>
        <li><i>H</i>가 덧셈에 대해 닫혀 있다: <b>u</b>, <b>v</b>가 <i>H</i>에 속하면 <b>u</b> + <b>v</b>도 <i>H</i>에 속한다.</li>
        <li><i>H</i>가 스칼라배에 대해 닫혀 있다: <b>u</b>가 <i>H</i>에 속하면 모든 스칼라 <i>c</i>에 대해 <i>c</i><b>u</b>도 <i>H</i>에 속한다.</li>
      </ul>
      <p>그림은 ${tex.inline('\\mathbb{R}^2')}의 직선 두 개를 검사합니다. 원점을 지나는 ${tex.inline("y = x/2")} 위에서는 두 점의 합이 다시 그 직선 위에 놓입니다. ${tex.inline("y = x/2 + 1")} 위에서는 절대 그렇지 않습니다. 합은 ${tex.inline("y = x/2 + 2")} 위에 놓입니다. 그 직선은 원점도 지나지 않으므로, 그것만으로도 부분공간이 될 수 없습니다.</p>
      <p>가장 많이 쓰이는 예: <i>V</i>의 임의의 ${tex.inline("\\mathbf{v}_1, \\dots, \\mathbf{v}_p")}에 대해 <b>생성공간</b> ${tex.inline("\\operatorname{Span}\\{\\mathbf{v}_1, \\dots, \\mathbf{v}_p\\}")}은 부분공간입니다. 일차결합의 합이나 상수배도 일차결합이기 때문입니다. ${tex.inline('\\mathbb{R}^2')}의 부분공간은 원점 하나, 원점을 지나는 직선, 그리고 ${tex.inline('\\mathbb{R}^2')} 자신뿐입니다.</p>`,
    cam: cam('sub', 15.5, { az: 4, dy: 0.2 }), lit: 'sSums', look: {}, scene: 'sub',
    fig: "합은 0을 지나는 직선 위에 머물고, 0을 지나지 않는 직선에서는 벗어난다",
  },
  {
    kicker: '4.2', title: "영공간과 열공간", sub: "행렬이 없애는 것과 도달하는 것",
    body: `
      <p class="lede"><i>m</i> × <i>n</i> 행렬 <i>A</i>는 두 부분공간을 가집니다. <b>영공간</b> ${tex.inline("\\operatorname{Nul} A")}은 ${tex.inline("A\\mathbf{x} = \\mathbf{0}")}의 해의 집합이며 ${tex.inline('\\mathbb{R}^n')}의 부분공간입니다. <b>열공간</b> ${tex.inline("\\operatorname{Col} A")}은 열의 생성공간으로, ${tex.inline("A\\mathbf{x} = \\mathbf{b}")}이 해를 갖는 모든 <b>b</b>의 집합이며 ${tex.inline('\\mathbb{R}^m')}의 부분공간입니다.</p>
      <p>세 번째 열이 첫째 열과 둘째 열의 합인 ${tex.inline(String.raw`A = ${mt(A)}`)}을 봅시다. 행 감소를 하면</p>
      <div class="eq">${tex(String.raw`${mt(A)} \sim \begin{bmatrix} 1 & 0 & 1 \\ 0 & 1 & 1 \\ 0 & 0 & 0 \end{bmatrix}`)}</div>
      <p>이므로 ${tex.inline("x_1 = -x_3")}, ${tex.inline("x_2 = -x_3")}이고 ${tex.inline('x_3')}는 자유이며, ${tex.inline(String.raw`\operatorname{Nul} A = \operatorname{Span}\left\{${cv(M.NULL)}\right\}`)}: 빨간 직선입니다. 피벗이 1열과 2열에 있으므로 <i>A</i>의 그 두 열이 ${tex.inline("\\operatorname{Col} A")}를 생성합니다. 파란 평면 ${tex.inline("x_3 = x_1 + x_2")}입니다.</p>
      <p>그림에서 점 <b>x</b>가 공간 전체를 돌아다니고, <i>A</i><b>x</b>(절반 크기로 그림)가 그것을 따라가지만 평면을 벗어나지 않습니다. ${tex.inline(String.raw`\langle 1, 1, 0\rangle`)}처럼 평면 밖에 있는 벡터 <b>b</b>는 ${tex.inline("A\\mathbf{x} = \\mathbf{b}")}를 모순되게 만듭니다.</p>
      <p>같은 용어가 모든 <b>선형변환</b> <i>T</i>에 적용됩니다. <b>핵</b>은 <b>0</b>으로 보내지는 모든 것이고, <b>치역</b>은 도달하는 모든 것입니다. ${tex.inline("T(\\mathbf{x}) = A\\mathbf{x}")}에서는 이것이 Nul <i>A</i>와 Col <i>A</i>입니다. 이 <i>A</i>는 자신의 전치와 같으므로 빨간 직선이 평면에 수직인 것은 우연이 아닙니다. 6단원에서 그 이유를 설명합니다.</p>`,
    cam: cam('nulcol', 10.5, { az: -36, el: 16, dy: 0.3 }), lit: 'nNul', look: {}, scene: 'nulcol',
    fig: "Nul A는 직선, Col A는 평면",
  },
  {
    kicker: '4.3', title: "기저", sub: "생성하기에 충분하고, 남는 것은 없다",
    body: `
      <p class="lede">부분공간 <i>H</i>의 <b>기저</b>는 일차독립이면서 <i>H</i>를 생성하는 벡터들의 집합입니다. 벡터가 너무 적으면 생성할 수 없고, 너무 많으면 일차독립일 수 없습니다. 기저는 그 균형점입니다.</p>
      <p>${tex.inline('\\mathbb{R}^n')}의 <b>표준기저</b>는 항등행렬의 열 ${tex.inline("\\mathbf{e}_1, \\dots, \\mathbf{e}_n")}입니다. 하지만 ${tex.inline('\\mathbb{R}^n')}의 일차독립인 벡터 <i>n</i>개는 어느 것이나 기저가 됩니다(역시 가역행렬 정리입니다). 그림은 ${tex.inline("\\mathbf{e}_1, \\mathbf{e}_2")}의 정사각 격자를 ${tex.inline(String.raw`\mathbf{b}_1 = ${cv(M.B1)}`)}와 ${tex.inline(String.raw`\mathbf{b}_2 = ${cv(M.B2)}`)}의 기울어진 격자로 바꿉니다. ${tex.inline(String.raw`\det ${mt(M.PB)} = ${n(M.PB[0][0] * M.PB[1][1] - M.PB[0][1] * M.PB[1][0])} \ne 0`)}이므로 이 둘은 일차독립이고, 따라서 격자는 여전히 평면 전체를 덮습니다.</p>
      <p><b>생성집합 정리.</b> 생성집합의 한 벡터가 나머지의 결합이면 그것을 지워도 생성공간은 변하지 않습니다. 계속 지우면 기저가 남습니다. 4.2의 행렬에서는 3열 = 1열 + 2열이므로</p>
      <div class="eq">${tex(String.raw`\operatorname{Col} A = \operatorname{Span}\left\{${cv(A.map(r => r[0]))}, ${cv(A.map(r => r[1]))}\right\}`)}</div>
      <p>일반적으로 <b><i>A</i>의 피벗 열은 Col <i>A</i>의 기저를 이룹니다</b>. 사다리꼴이 아니라 <i>A</i> 자신에서 열을 가져옵니다. 행연산은 열들 사이의 종속 관계는 보존하지만 열공간은 바꾸기 때문입니다.</p>
      <p>Nul <i>A</i>의 경우, ${tex.inline("A\\mathbf{x} = \\mathbf{0}")}을 매개변수 꼴로 풀면 자유변수마다 벡터가 하나씩 나오고, 이 벡터들은 자동으로 일차독립이며 기저입니다.</p>`,
    cam: cam('basis', 12.5, { az: 4, dy: 0.2 }), lit: 'bGrid', look: {}, scene: 'basis',
    fig: "기저의 격자는 여전히 평면을 덮는다",
  },
  {
    kicker: '4.4', title: "좌표계", sub: "같은 벡터, 다른 말로",
    body: `
      <p class="lede">${tex.inline(String.raw`\mathcal{B} = \{\mathbf{b}_1, \dots, \mathbf{b}_n\}`)}가 <i>V</i>의 기저이면 <i>V</i>의 모든 <b>x</b>는 단 하나의 계수 목록으로 ${tex.inline(String.raw`c_1\mathbf{b}_1 + \cdots + c_n\mathbf{b}_n`)}처럼 쓰입니다(서로 다른 두 목록이 있으면 <b>b</b>들 사이에 종속 관계가 생깁니다). 그 계수가 ${tex.inline('\\mathcal{B}')}에 대한 <b>x의 좌표</b>입니다.</p>
      <div class="eq">${tex(String.raw`[\mathbf{x}]_{\mathcal{B}} = \begin{bmatrix} c_1 \\ \vdots \\ c_n \end{bmatrix}`)}</div>
      <p>그림은 4.3의 기저로 이를 걸어서 보여 줍니다. ${tex.inline('\\mathbf{b}_1')}의 ${M.XC[0]}걸음과 ${tex.inline('\\mathbf{b}_2')}의 ${M.XC[1]}걸음으로 도착하는 곳은</p>
      <div class="eq">${tex(String.raw`${M.XC[0]}${cv(M.B1)} + ${M.XC[1]}${cv(M.B2)} = ${cv(M.XV)}`)}</div>
      <p>이므로 ${tex.inline(String.raw`[\mathbf{x}]_{\mathcal{B}} = ${cv(M.XC)}`)}이고, 같은 점의 표준 좌표는 ${tex.inline(String.raw`${cv(M.XV)}`)}입니다. b-격자에서 <b>x</b>는 한 교차점에 있습니다. 3칸 가로, 2칸 위입니다.</p>
      <p><b>좌표변환 행렬</b> ${tex.inline(String.raw`P_{\mathcal{B}} = [\,\mathbf{b}_1\ \mathbf{b}_2\,] = ${mt(M.PB)}`)}은 ${tex.inline('\\mathcal{B}')}-좌표를 표준 좌표로 바꿉니다. ${tex.inline(String.raw`\mathbf{x} = P_{\mathcal{B}}[\mathbf{x}]_{\mathcal{B}}`)}. 되돌아오려면 그 역행렬이 필요합니다.</p>
      <div class="eq">${tex(String.raw`[\mathbf{x}]_{\mathcal{B}} = P_{\mathcal{B}}^{-1}\mathbf{x} = ${mf(M.PBI)}${cv(M.XV)} = ${cv(M.app(M.PBI, M.XV))}`)}</div>
      <p>좌표를 쓰면 모든 <i>n</i>차원 공간이 ${tex.inline('\\mathbb{R}^n')}처럼 보입니다. 기저 ${tex.inline("\\{1, t, t^2\\}")}를 가진 ${tex.inline('\\mathbb{P}_2')}에서 다항식 ${tex.inline("3 - t + 4t^2")}의 좌표는 ${tex.inline(String.raw`\langle 3, -1, 4\rangle`)}이고, 다항식을 더하는 것은 좌표벡터를 더하는 것입니다. 사상 ${tex.inline(String.raw`\mathbf{x} \mapsto [\mathbf{x}]_{\mathcal{B}}`)}은 <b>동형사상</b>입니다. 일대일이고, 위로의 사상이며, 선형입니다.</p>`,
    cam: cam('coord', 14.5, { az: 4, dy: 0.2 }), lit: 'kWalk', look: {}, scene: 'coord',
    fig: "x = 3b₁ + 2b₂: 좌표 ⟨3, 2⟩",
  },
  {
    kicker: '4.5', title: "차원과 계수", sub: "계수 + 영공간의 차원 = 열의 수",
    body: `
      <p class="lede">벡터공간 <i>V</i>의 모든 기저는 같은 수의 벡터로 이루어집니다(기저보다 벡터가 많은 집합은 반드시 종속입니다). 그 수가 <i>V</i>의 <b>차원</b>입니다. ${tex.inline("\\dim \\mathbb{R}^n = n")}, ${tex.inline("\\dim \\mathbb{P}_n = n + 1")}이고, 원점을 지나는 평면의 차원은 2이며, ${tex.inline('\\{\\mathbf{0}\\}')}의 차원은 0입니다.</p>
      <p>행렬에서 <b>계수</b>는 ${tex.inline("\\dim \\operatorname{Col} A")}, 곧 피벗 열의 수이고, <b>영공간의 차원</b>(nullity)은 ${tex.inline("\\dim \\operatorname{Nul} A")}, 곧 자유변수의 수입니다. 모든 열은 둘 중 하나이므로 <i>m</i> × <i>n</i> 행렬에서는</p>
      <div class="eq">${tex(String.raw`\operatorname{rank} A + \dim \operatorname{Nul} A = n`)}</div>
      <p>이 성립하며, 이것이 <b>계수 정리</b>(rank–nullity 정리라고도 함)입니다. 4.2의 행렬에서는 ${tex.inline(`${M.RANK} + ${M.NULLITY} = 3`)}입니다. 그림은 정육면체를 채우는 ${M.LATTICE.length}개 점의 격자에 <i>A</i>를 적용합니다. 공간이 짓눌립니다. 격자 전체가 2차원 열공간 위에 놓이고, 영직선 위의 빨간 점들은 원점에 놓입니다. 한 차원만큼이 사라지며, 그것이 바로 영공간입니다.</p>
      <p>계수는 일차독립인 <b>행</b>의 수이기도 합니다. ${tex.inline("\\dim \\operatorname{Row} A = \\operatorname{rank} A")}이며, 사다리꼴의 영이 아닌 행들이 행공간의 기저이고 피벗마다 하나씩 있기 때문입니다. 따라서 ${tex.inline("\\operatorname{rank} A^T = \\operatorname{rank} A")}입니다.</p>
      <p>간단한 활용 두 가지. 5 × 7 행렬의 계수는 최대 5이므로 영공간의 차원은 적어도 2이고, ${tex.inline("A\\mathbf{x} = \\mathbf{0}")}은 자명하지 않은 해를 갖습니다. 그리고 <i>n</i> × <i>n</i> 행렬이 가역인 것은 계수가 <i>n</i>일 때, 또는 영공간이 ${tex.inline('\\{\\mathbf{0}\\}')}일 때와 같습니다. 가역행렬 정리에 항목이 두 개 더 생겼습니다.</p>`,
    cam: cam('rank', 10.5, { az: -32, el: 18, dy: 0.4 }), lit: 'rLattice', look: {}, scene: 'rank',
    fig: "R³ 전체가 평면 위로 간다: 2 + 1 = 3",
  },
];

export const PLATES = {
  oPlane: { text: "a와 b가 생성하는, 원점을 지나는 평면: 모든 점이 x₁ − 2x₂ + x₃ = 0을 만족합니다. 그 법선은 a × b = ⟨2, −4, 2⟩.", facts: () => [['equation', "x₁ − 2x₂ + x₃ = 0"], ['dimension', '2']] },
  oVecs: { text: "a = ⟨2, 1, 0⟩과 b = ⟨0, 1, 2⟩. 어느 쪽도 상대의 배수가 아니므로 일차독립이며, 평면의 기저입니다.", facts: () => [['a', ang(M.OA)], ['b', ang(M.OB)]] },
  oComb: { text: "계수가 움직이는 결합 s·a + t·b. s와 t가 무엇이든 x₁ − 2x₂ + x₃ = 0을 만족합니다.", facts: s => { const w = M.owts(P('open', s)), v = M.comb(w, [M.OA, M.OB]); return [["s, t", `${g(w[0])}, ${g(w[1])}`], ["s·a + t·b", ang(v)], ["x₁ − 2x₂ + x₃", g(v[0] - 2 * v[1] + v[2])]]; } },
  sLine: { text: "y = x/2, ⟨2, 1⟩의 배수: 원점을 지나는 직선이므로 부분공간.", facts: () => [["0을 포함한다", 'yes'], ['closed', 'yes']] },
  sOff: { text: "y = x/2 + 1: 같은 방향으로 위로 평행이동. 원점을 지나지 않으므로 부분공간이 아닙니다.", facts: () => [["0을 포함한다", 'no'], ['closed', 'no']] },
  sSums: { text: "각 직선 위의 두 점과 그 합. y = x/2에서는 합이 직선 위에 머물고, y = x/2 + 1에서는 이동량이 더해져서 합이 y = x/2 + 2 위에 놓입니다.", facts: s => { const [a, b] = M.subST(P('sub', s)), p = M.add(M.LOFF, M.scale(a, M.LD)), q = M.add(M.LOFF, M.scale(b, M.LD)), r = M.add(p, q); return [["이동된 직선 위의 합", ang(r)], ["y − x/2", g(r[1] - r[0] / 2)]]; } },
  nCol: { text: "피벗 열 ⟨1, 0, 1⟩과 ⟨0, 1, 1⟩이 생성하는 Col A: 평면 x₃ = x₁ + x₂. Ax = b가 일관되는 것은 b가 그 위에 있을 때뿐입니다.", facts: () => [['basis', '⟨1, 0, 1⟩, ⟨0, 1, 1⟩'], ["차원 (계수)", `${M.RANK}`]] },
  nNul: { text: "Ax = 0의 해인 Nul A: ⟨−1, −1, 1⟩의 모든 배수. 빨간 점이 그 위를 미끄러지며, A는 그 위의 모든 점을 0으로 보냅니다.", facts: s => { const x = M.scale(M.nullT(P('nulcol', s)), M.unit(M.NULL)); return [['x', ang(x)], ["Ax", ang(M.app(A, x).map(v => Math.abs(v) < 1e-9 ? 0 : v))], ["차원 (영공간의 차원)", `${M.NULLITY}`]]; } },
  nX: { text: "공간 전체를 돌아다니는 점 x(검정)와 절반 크기의 Ax(파랑). Ax는 평면 x₃ = x₁ + x₂ 위에 머뭅니다.", facts: s => { const x = M.wander(P('nulcol', s)), y = M.app(A, x); return [['x', ang(x)], ["Ax", ang(y)], ["Ax의 x₃ − x₁ − x₂", g(y[2] - y[0] - y[1])]]; } },
  bGrid: { text: "그 순간의 기저에 대한 직선 c₁ = 상수와 c₂ = 상수. R²의 기저는 항상 평면을 덮는 격자를 만듭니다.", facts: s => { const B = M.basisAt(P('basis', s)); return [["det [b₁ b₂]", g(B[0][0] * B[1][1] - B[0][1] * B[1][0])]]; } },
  bVecs: { text: "기저벡터가 e₁, e₂에서 b₁ = ⟨2, 1⟩, b₂ = ⟨−1, 1⟩로 옮겨짐.", facts: s => { const B = M.basisAt(P('basis', s)); return [['b₁', ang([B[0][0], B[1][0]])], ['b₂', ang([B[0][1], B[1][1]])]]; } },
  kGrid: { text: "기저 {b₁, b₂}의 격자. 교차점은 B-좌표가 정수인 점입니다.", facts: () => [['P_B', '[[2, −1], [1, 1]]']] },
  kBasis: { text: "b₁ = ⟨2, 1⟩과 b₂ = ⟨−1, 1⟩, 걸음의 단위.", facts: () => [['b₁', ang(M.B1)], ['b₂', ang(M.B2)]] },
  kWalk: { text: "0에서 x까지의 걸음: b₁ 3걸음(빨강), 이어서 b₂ 2걸음(파랑). 걸음 수가 [x]_B입니다.", facts: s => { const [a, b] = M.walk(P('coord', s)); return [['c₁', g(a)], ['c₂', g(b)], ['at', ang(M.comb([a, b], [M.B1, M.B2]))]]; } },
  kX: { text: "표준 좌표로 x = ⟨4, 5⟩이고 [x]_B = ⟨3, 2⟩. 한 점에 대한 두 가지 표현.", facts: () => [['x', ang(M.XV)], ['[x]_B', ang(M.XC)]] },
  rCol: { text: "평면 x₃ = x₁ + x₂인 Col A. 그 차원 2가 A의 계수입니다.", facts: () => [['rank', `${M.RANK}`]] },
  rLattice: { text: "좌표가 −1, 0, 1인 27개의 점을 A로 옮긴 것(¾ 크기로 그림). 전체 크기에서는 모두 Col A 위에 있습니다.", facts: s => { const X = M.rankAt(P('rank', s)); return [["평면 밖", `${M.LATTICE.filter(p => { const y = M.app(X, p); return Math.abs(y[2] - y[0] - y[1]) > 1e-6; }).length} of ${M.LATTICE.length}`]]; } },
  rNul: { text: "⟨−1, −1, 1⟩을 지나는 영직선. 그 점 ±⟨−1, −1, 1⟩(빨강)이 0으로 갑니다: A가 잃는 차원, 곧 영공간의 차원입니다.", facts: () => [['nullity', `${M.NULLITY}`], ["rank + nullity", `${M.RANK + M.NULLITY}`]] },
};
