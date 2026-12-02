// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every number comes from model.js.
import * as M from './model.js';
import { SPOT } from './world.js';
import { tex } from '../engine/tex.js';

const g = (x, n = 3) => { const r = +x.toFixed(n); return (r < 0 ? '−' : '') + Math.abs(r); };   // trailing zeros dropped
const n = (x, d = 3) => String(+x.toFixed(d) || 0);                                              // a number inside LaTeX
const vec = v => `⟨${v.map(x => g(x)).join(', ')}⟩`;
const NL = String.raw` \\ `;
const cv = v => String.raw`\begin{bmatrix} ${v.map(x => n(x)).join(NL)} \end{bmatrix}`;
const aug = A => String.raw`\left[\begin{array}{rr|r} ${A.map(r => r.map(x => n(x)).join(' & ')).join(NL)} \end{array}\right]`;
// the camera: aimed at a page's sheet (dx, dy from its center), from az/el degrees, dist metres
const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 3 } = {}) => ({ target: [SPOT[k][0] + dx, SPOT[k][1] + dy, 0], az, el, dist: dist * 1.38 });
const P = (k, s) => M.phase(k, s);

export const PAGES = [
  {
    kicker: "1장", title: "선형 방정식", sub: "직선, 평면, 그리고 그들이 만나는 곳",
    body: `
      <p class="lede">일차방정식은 각 미지수에 수를 곱해 더한 합을 어떤 수와 같다고 놓은 것입니다. ${tex.inline(String.raw`2x_1 - x_2 + 5x_3 = 7`)}. 제곱도, 미지수끼리의 곱도, 제곱근도 없습니다. <b>연립방정식</b>은 동시에 성립해야 하는 방정식 여러 개입니다.</p>
      <p>미지수가 셋인 방정식 하나하나는 공간의 평면입니다. 그림은 세 평면을 보여 줍니다.</p>
      <div class="eq">${tex(String.raw`\begin{aligned} x_1 + x_2 + x_3 &= ${M.B3[0]} \\ x_1 - x_2 + 2x_3 &= ${M.B3[1]} \\ 2x_1 + x_2 - x_3 &= ${M.B3[2]} \end{aligned}`)}</div>
      <p>우변이 바뀌면 평면들이 회전하지 않고 미끄러지고, 세 평면이 만나는 점도 함께 움직입니다. 평면들이 방정식이 정한 자리에 멈추면 정확히 한 점 ${tex.inline(String.raw`(${M.X3.map(x => n(x)).join(', ')})`)}에서 만납니다. 이 점이 세 방정식을 모두 만족하는지 확인해 보세요.</p>
      <p>선형대수는 이런 연립방정식과 그것을 나타내는 벡터와 행렬을 연구하는 학문입니다. 컴퓨터 그래픽, 데이터 근사, 검색 엔진, 기계 학습, 회로, 양자역학의 밑바탕에 있습니다. 많은 문제가 선형이거나 선형인 것으로 근사하여 풀리기 때문입니다.</p>`,
    cam: cam('open', 13, { az: -28, el: 18, dy: 0.6 }), lit: 'oPoint', look: {}, scene: 'open',
    fig: "세 평면, 한 점",
  },
  {
    kicker: '1.1', title: "연립일차방정식", sub: "해가 하나, 없음, 또는 무수히 많음",
    body: `
      <p class="lede">연립방정식의 <b>해</b>는 모든 방정식을 동시에 참으로 만드는 수의 목록입니다. <b>해집합</b>은 그 모든 해의 모임입니다. 해집합이 같은 두 연립방정식은 <b>동치</b>입니다.</p>
      <p>미지수가 둘이면 각 방정식은 직선이고, 해는 모든 직선 위에 있는 점입니다. 두 직선이 만나는 방식은 세 가지뿐이며, 그림에 왼쪽부터 차례로 나옵니다.</p>
      <ul>
        <li><b>한 번.</b> ${tex.inline("x + y = 3")}와 ${tex.inline("x - y = 1")}는 ${tex.inline(String.raw`(${M.CASE_X.join(', ')})`)}에서 만납니다. 해가 정확히 하나입니다.</li>
        <li><b>만나지 않음.</b> ${tex.inline("x + y = 3")}와 ${tex.inline("x + y = 1")}는 평행합니다. 합이 3이면서 1인 점은 없으므로 해가 없습니다. 이 연립방정식은 <b>불능</b>입니다.</li>
        <li><b>모든 점에서.</b> ${tex.inline("2x + 2y = 6")}는 첫째 방정식의 두 배로, 같은 직선입니다. 그 위의 모든 점이 해이므로 무수히 많습니다.</li>
      </ul>
      <p>회색 점은 첫째 직선 위를 움직입니다. 파란 직선 위에도 있는 곳에서만 연립방정식의 해가 됩니다.</p>
      <p>방정식과 미지수의 수가 몇 개이든 같은 세 가지 결과가 성립합니다. 일차연립방정식의 해는 <b>없거나, 정확히 하나이거나, 무수히 많습니다</b>. 정확히 두 개인 경우는 없습니다. 두 개가 있으면 그 두 해를 지나는 직선 위의 모든 점도 해가 되기 때문입니다.</p>`,
    cam: cam('cases', 22, { az: 4 }), lit: 'c0Sol', look: {}, scene: 'cases',
    fig: "두 직선은 한 번 만나거나, 만나지 않거나, 모든 점에서 만난다",
  },
  {
    kicker: '1.2', title: "행 감소와 사다리꼴", sub: "방정식은 간단하게, 해는 그대로",
    body: `
      <p class="lede">연립방정식은 <b>첨가행렬</b>로 저장합니다. 계수들, 막대, 우변의 순서입니다. 세 가지 <b>기본행연산</b>이 이것을 동치인 연립방정식으로 바꿉니다. 한 행을 자기 자신에 다른 행의 상수배를 더한 것으로 바꾸기(<b>치환</b>), 두 행을 서로 바꾸기(<b>교환</b>), 한 행에 0이 아닌 수를 곱하기(<b>스케일링</b>)입니다.</p>
      <p>각 연산은 되돌릴 수 있고 모든 해를 보존하므로 자유롭게 써서 간단하게 만들 수 있습니다. ${tex.inline("x + 2y = 5")}, ${tex.inline("3x - y = 1")}을 봅시다.</p>
      <div class="eq">${tex(String.raw`\begin{aligned} &${aug(M.AUG)} \\ \xrightarrow{R_2 - 3R_1} &${aug(M.STEP1)} \\ \xrightarrow{-\frac{1}{7}R_2} &${aug(M.STEP2)} \\ \xrightarrow{R_1 - 2R_2} &${aug(M.STEP3)} \end{aligned}`)}</div>
      <p>마지막 행렬은 ${tex.inline(String.raw`x = ${n(M.ROWX[0])},\ y = ${n(M.ROWX[1])}`)}를 나타냅니다. 그림에서는 연산마다 직선이 돌아가지만 언제나 같은 점 (1, 2)를 중심으로 돕니다. 새 행은 (1, 2)가 이미 만족하는 행들의 결합이기 때문입니다.</p>
      <p>영행이 모두 맨 아래에 있고 각 행의 첫 번째 0이 아닌 성분(<b>피벗</b>)이 바로 위 행의 피벗보다 오른쪽에 있으면 행렬은 <b>사다리꼴</b>입니다. <b>기약 사다리꼴</b>에서는 모든 피벗이 1이고, 피벗이 있는 열에서 0이 아닌 성분은 피벗뿐입니다. 모든 행렬은 정확히 하나의 기약 사다리꼴로 행 감소됩니다.</p>
      <p>피벗이 있는 열은 <b>기본변수</b>에 해당하고, 나머지는 <b>자유변수</b>로서 아무 값이나 가질 수 있습니다. 연립방정식이 일관되는 것은 ${tex.inline(String.raw`c \ne 0`)}이면서 ${tex.inline(String.raw`[\,0 \ \cdots \ 0 \mid c\,]`)}로 감소되는 행이 없을 때와 같습니다. 이때 자유변수가 없으면 해가 하나이고, 하나 이상 있으면 해가 무수히 많습니다. 이 절차가 <b>가우스 소거법</b>이지만, 중국 수학자들은 약 이천 년 전에 <i>구장산술</i>에서 산가지 판 위에서 이미 이것을 썼습니다.</p>`,
    cam: cam('rows', 12.5, { az: -6, dy: 0.4 }), lit: 'rSol', look: {}, scene: 'rows',
    fig: "행연산은 직선을 돌리지만 해는 그대로이다",
  },
  {
    kicker: '1.3', title: "벡터방정식", sub: "같은 연립방정식을 열을 따라 읽기",
    body: `
      <p class="lede">${tex.inline(String.raw`\mathbb{R}^n`)}의 <b>벡터</b>는 <i>n</i>개의 수의 목록이며 열로 씁니다. 벡터는 성분별로 더하고 성분별로 스칼라배합니다. ${tex.inline(String.raw`\mathbf{v}_1, \dots, \mathbf{v}_p`)}의 <b>일차결합</b>은 어떤 계수 ${tex.inline('c_i')}에 대한 ${tex.inline(String.raw`c_1\mathbf{v}_1 + \cdots + c_p\mathbf{v}_p`)}입니다.</p>
      <p>앞 페이지의 연립방정식은 그 열에 대한 계수를 구하라고 묻습니다.</p>
      <div class="eq">${tex(String.raw`x_1${cv(M.A1)} + x_2${cv(M.A2)} = ${cv(M.BV)}`)}</div>
      <p>가로로 읽으면 두 방정식 그대로입니다. 벡터로 읽으면 이렇게 묻습니다. ${tex.inline(String.raw`\mathbf{a}_1 = ${cv(M.A1)}`)}를 얼마, ${tex.inline(String.raw`\mathbf{a}_2 = ${cv(M.A2)}`)}를 얼마 더하면 <b>b</b>가 될까? 그림은 ${tex.inline(String.raw`x_1\mathbf{a}_1`)}와 ${tex.inline(String.raw`x_2\mathbf{a}_2`)}를 머리와 꼬리를 이어 붙입니다. 행 감소로 얻은 계수 ${tex.inline(String.raw`x_1 = ${n(M.W[0])}`)}와 ${tex.inline(String.raw`x_2 = ${n(M.W[1])}`)}을 쓰면 정확히 <b>b</b>에 도착합니다.</p>
      <div class="eq">${tex(String.raw`${n(M.W[0])}${cv(M.A1)} + ${n(M.W[1])}${cv(M.A2)} = ${cv(M.add(M.A1, M.scale(2, M.A2)))}`)}</div>
      <p>하나의 문제를 보는 두 가지 그림입니다. <b>행 그림</b>(교차하는 직선)과 <b>열 그림</b>(결합되는 화살표)입니다. 벡터방정식 ${tex.inline(String.raw`x_1\mathbf{a}_1 + \cdots + x_n\mathbf{a}_n = \mathbf{b}`)}의 해는 첨가행렬이 ${tex.inline(String.raw`[\,\mathbf{a}_1 \ \cdots \ \mathbf{a}_n \mid \mathbf{b}\,]`)}인 연립방정식의 해와 같습니다.</p>`,
    cam: cam('cols', 12.5, { az: 6, dy: 0.3 }), lit: 'vX1', look: {}, scene: 'cols',
    fig: "머리와 꼬리를 이은 x₁a₁ + x₂a₂ = b",
  },
  {
    kicker: '1.4', title: "행렬방정식 Ax = b", sub: "그리고 열의 생성공간",
    body: `
      <p class="lede">열이 ${tex.inline(String.raw`\mathbf{a}_1, \dots, \mathbf{a}_n`)}인 행렬 <i>A</i>와 ${tex.inline(String.raw`\mathbb{R}^n`)}의 벡터 <b>x</b>의 곱은 <b>x</b>의 성분을 계수로 하는 열들의 결합입니다. ${tex.inline(String.raw`A\mathbf{x} = x_1\mathbf{a}_1 + \cdots + x_n\mathbf{a}_n`)}. 따라서 연립방정식, 벡터방정식, <b>행렬방정식</b> ${tex.inline(String.raw`A\mathbf{x} = \mathbf{b}`)}은 하나의 문제를 쓰는 세 가지 방법입니다.</p>
      <p>벡터 집합의 <b>생성공간</b>은 그 벡터들의 모든 일차결합입니다. ${tex.inline(String.raw`A\mathbf{x} = \mathbf{b}`)}이 해를 갖는 것은 <b>b</b>가 <i>A</i>의 열의 생성공간에 속할 때와 같습니다.</p>
      <p>그림에서 ${tex.inline(String.raw`\mathbf{a}_1 = ${cv(M.S1)}`)}와 ${tex.inline(String.raw`\mathbf{a}_2 = ${cv(M.S2)}`)}는 원점을 지나는 평면 ${tex.inline("x_3 = x_1 + x_2")}을 생성합니다. 빨간 화살표는 계수가 움직이는 결합이며 평면을 벗어나지 않습니다. 벡터 ${tex.inline(String.raw`${cv(M.BIN)} = \mathbf{a}_1 + \mathbf{a}_2`)}은 그 위에 있습니다. 벡터 ${tex.inline(cv(M.BOUT))}는 ${tex.inline(`${M.BOUT[0]} + ${M.BOUT[1]} \\ne ${M.BOUT[2]}`)}이므로 그 위에 없으며, 행 감소도 같은 결론을 줍니다.</p>
      <div class="eq">${tex(String.raw`\left[\begin{array}{rr|r} 1 & 0 & 1 \\ 0 & 1 & 1 \\ 1 & 1 & 0 \end{array}\right] \xrightarrow{R_3 - R_1 - R_2} \left[\begin{array}{rr|r} 1 & 0 & 1 \\ 0 & 1 & 1 \\ 0 & 0 & ${n(M.offBy(M.BOUT))} \end{array}\right]`)}</div>
      <p>마지막 행은 ${tex.inline(`0 = ${n(M.offBy(M.BOUT))}`)}이므로 해가 없습니다. <i>m</i> × <i>n</i> 행렬에서 다음은 모두 참이거나 모두 거짓입니다. ${tex.inline(String.raw`A\mathbf{x} = \mathbf{b}`)}이 모든 <b>b</b>에 대해 해를 갖는다. 열이 ${tex.inline(String.raw`\mathbb{R}^m`)}를 생성한다. <i>A</i>의 모든 행에 피벗이 있다. 두 열은 ${tex.inline(String.raw`\mathbb{R}^3`)}를 생성할 수 없습니다. 세 행에 대해 피벗이 최대 두 개뿐이기 때문입니다.</p>`,
    cam: cam('span', 11.5, { az: -32, el: 20, dy: 0.2 }), lit: 'sComb', look: {}, scene: 'span',
    fig: "두 벡터가 R³의 평면을 생성한다",
  },
  {
    kicker: '1.5', title: "일차연립방정식의 해집합", sub: "특수해 하나와 동차해들의 합",
    body: `
      <p class="lede">${tex.inline(String.raw`A\mathbf{x} = \mathbf{0}`)} 꼴의 연립방정식은 <b>동차</b>입니다. 이것은 항상 <b>자명해</b> ${tex.inline(String.raw`\mathbf{x} = \mathbf{0}`)}을 가지며, 다른 해를 갖는 것은 자유변수가 있을 때뿐입니다.</p>
      <p>방정식 하나 ${tex.inline("x_1 + 2x_2 = 0")}를 봅시다. ${tex.inline("x_2 = t")}를 자유변수로 두면 ${tex.inline("x_1 = -2t")}이고, 모든 해는</p>
      <div class="eq">${tex(String.raw`\mathbf{x} = t${cv(M.NULLV)}`)}</div>
      <p>입니다. 이것이 <b>매개변수 벡터 꼴</b>이며, 원점을 지나는 직선이고 그림에서는 파란색입니다. 이제 우변을 ${M.EQ[2]}로 바꾸면 ${tex.inline(`x_1 + 2x_2 = ${M.EQ[2]}`)}입니다. 해 하나는 ${tex.inline(String.raw`\mathbf{p} = ${cv(M.PART)}`)}이며, ${tex.inline(`${M.PART[0]} + 2(${M.PART[1]}) = ${M.EQ[2]}`)}이기 때문입니다. 모든 해는</p>
      <div class="eq">${tex(String.raw`\mathbf{x} = \mathbf{p} + t\mathbf{v} = ${cv(M.PART)} + t${cv(M.NULLV)}`)}</div>
      <p>이고, 이것이 빨간 직선, 곧 파란 직선을 <b>p</b>만큼 옮긴 것입니다. 그림은 <i>t</i>를 움직입니다. 파란 화살표 ${tex.inline(String.raw`t\mathbf{v}`)}는 동차 해이고, 같은 화살표를 <b>p</b>의 끝에서 그으면 끝이 빨간 직선에 닿습니다.</p>
      <p>이것은 일관된 모든 연립방정식에서 참입니다. ${tex.inline(String.raw`A\mathbf{x} = \mathbf{b}`)}<b>의 해는 특수해 하나에</b> ${tex.inline(String.raw`A\mathbf{x} = \mathbf{0}`)}<b>의 모든 해를 더한 것입니다</b>. 이유는 한 줄입니다. ${tex.inline(String.raw`A\mathbf{p} = \mathbf{b}`)}이고 ${tex.inline(String.raw`A\mathbf{v} = \mathbf{0}`)}이면 ${tex.inline(String.raw`A(\mathbf{p} + \mathbf{v}) = \mathbf{b} + \mathbf{0} = \mathbf{b}`)}입니다.</p>`,
    cam: cam('sols', 14.5, { az: 5, dy: 0.2 }), lit: 'xT', look: {}, scene: 'sols',
    fig: "x = p + tv, 그리고 x = tv",
  },
  {
    kicker: '1.6', title: "일차독립", sub: "버려지는 벡터가 없을 때",
    body: `
      <p class="lede">${tex.inline(String.raw`c_1\mathbf{v}_1 + \cdots + c_p\mathbf{v}_p = \mathbf{0}`)}이 되게 하는 계수가 모두 0뿐이면 벡터 ${tex.inline(String.raw`\mathbf{v}_1, \dots, \mathbf{v}_p`)}는 <b>일차독립</b>입니다. 계수 중 0이 아닌 것이 있어도 합이 0이 되면 벡터들은 <b>일차종속</b>이고, 그 등식을 <b>종속 관계</b>라고 합니다.</p>
      <p>${tex.inline(String.raw`\mathbf{v}_1 = ${cv(M.V1)},\ \mathbf{v}_2 = ${cv(M.V2)},\ \mathbf{v}_3 = ${cv(M.V3)}`)}을 봅시다. ${tex.inline(String.raw`\mathbf{v}_3 = \mathbf{v}_1 + \mathbf{v}_2`)}이므로</p>
      <div class="eq">${tex(String.raw`\mathbf{v}_1 + \mathbf{v}_2 - \mathbf{v}_3 = \mathbf{0}`)}</div>
      <p>그림에서 계수를 곱한 세 벡터를 머리와 꼬리를 이어 놓으면 고리를 이루고 출발한 곳에서 끝납니다. 이것이 종속의 모습입니다. 벡터 하나가 나머지의 결합이어서 생성공간에 아무것도 더하지 않습니다. 여기서는 ${tex.inline(String.raw`\mathbf{v}_1`)}와 ${tex.inline(String.raw`\mathbf{v}_2`)}만으로도 이미 ${tex.inline(String.raw`\mathbb{R}^2`)} 전체를 생성합니다.</p>
      <p>이를 확인하는 방법은 행 감소입니다. <i>A</i>의 열이 일차독립인 것은 ${tex.inline(String.raw`A\mathbf{x} = \mathbf{0}`)}이 자명해만 가질 때이며, 이는 모든 열에 피벗이 있을 때와 같습니다. 몇 가지 지름길이 있습니다.</p>
      <ul>
        <li>두 벡터가 종속인 것은 하나가 다른 하나의 배수일 때뿐입니다.</li>
        <li><b>0</b>을 포함하는 집합은 항상 종속입니다.</li>
        <li>성분의 수보다 벡터가 많으면 항상 종속입니다. ${tex.inline("p > n")}일 때 ${tex.inline(String.raw`\mathbb{R}^n`)}의 <i>p</i>개 벡터는 행이 <i>n</i>개뿐이므로 모두 피벗을 가질 수 없습니다. 이 경우처럼 ${tex.inline(String.raw`\mathbb{R}^2`)}의 벡터 세 개는 계산하기 전에 이미 종속입니다.</li>
      </ul>`,
    cam: cam('indep', 11.5, { az: -6, dy: 0.3 }), lit: 'iL3', look: {}, scene: 'indep',
    fig: "고리를 이루는 종속 관계",
  },
];

const sol = s => M.solve(M.P3, M.openB(P('open', s)));
const at = v => `(${v.map(x => g(x, 2)).join(', ')})`;
export const PLATES = {
  // opener
  oPlane0: { text: "x₁ + x₂ + x₃ = 6: 좌표의 합이 6인 모든 점. 그 법선 ⟨1, 1, 1⟩은 계수의 행입니다.", facts: () => [['normal', '⟨1, 1, 1⟩'], ["우변", `${M.B3[0]}`]] },
  oPlane1: { text: "x₁ − x₂ + 2x₃ = 5. 우변을 바꾸면 평면은 회전하지 않고 법선 ⟨1, −1, 2⟩을 따라 미끄러집니다.", facts: s => [['normal', '⟨1, −1, 2⟩'], ["현재의 우변", g(M.openB(P('open', s))[1], 2)]] },
  oPlane2: { text: "2x₁ + x₂ − x₃ = 1, 세 번째 평면. 두 평면은 서로 직선에서 만나고, 세 번째 평면이 그 직선을 한 점에서 자릅니다.", facts: s => [['normal', '⟨2, 1, −1⟩'], ["현재의 우변", g(M.openB(P('open', s))[2], 2)]] },
  oPoint: { text: "세 평면 위에 모두 있는 한 점. 어느 평면의 법선도 나머지 두 법선의 결합이 아니므로, 평면이 어디로 미끄러지든 이런 점은 항상 정확히 하나입니다.", facts: s => [["(x₁, x₂, x₃)", at(sol(s))], ["정지 상태", '(1, 2, 3)']] },
  // 1.1
  c0L1: { text: "x + y = 3: 좌표의 합이 3인 모든 점.", facts: () => [['slope', '−1'], ['y-intercept', '3']] },
  c0L2: { text: "x − y = 1, 기울기 1. 기울기가 다르므로 두 직선은 정확히 한 번 교차합니다.", facts: () => [['slope', '1'], ['y-intercept', '−1']] },
  c0Sol: { text: "두 직선 위에 모두 있는 한 점: 2 + 1 = 3, 2 − 1 = 1.", facts: () => [["(x, y)", '(2, 1)']] },
  c0Ride: { text: "x + y = 3을 따라 움직이는 점. (2, 1)에서만 연립방정식의 해가 됩니다.", facts: s => { const x = M.rideX(P('cases', s)); return [["(x, y)", at([x, 3 - x])], ["x − y", g(2 * x - 3, 2)]]; } },
  c1L1: { text: "x + y = 3.", facts: () => [['slope', '−1']] },
  c1L2: { text: "x + y = 1: 기울기는 같고 절편이 다릅니다. 평행한 직선은 만나지 않습니다.", facts: () => [['slope', '−1'], ['y-intercept', '1']] },
  c1Ride: { text: "첫째 직선 위의 모든 점은 x + y = 3이고 1이 될 수 없습니다. 연립방정식은 불능입니다.", facts: s => { const x = M.rideX(P('cases', s)); return [["x + y", '3'], ['needed', '1']]; } },
  c2L1: { text: "x + y = 3.", facts: () => [['slope', '−1']] },
  c2L2: { text: "2x + 2y = 6은 x + y = 3의 2배입니다. 같은 점들, 같은 직선입니다.", facts: () => [['slope', '−1'], ['y-intercept', '3']] },
  c2Ride: { text: "직선 위의 모든 점이 두 방정식의 해입니다. x마다 하나씩, 해가 무수히 많습니다.", facts: s => { const x = M.rideX(P('cases', s)); return [["(x, y)", at([x, 3 - x])], ["2x + 2y", '6']]; } },
  // 1.2
  rR1: { text: "1행. 마지막 단계에서 2행의 2배를 빼면 x = 1이 남습니다. 수직선입니다.", facts: s => [['row', `[${M.rowsAt(P('rows', s))[0].map(x => g(x, 2)).join(', ')}]`]] },
  rR2: { text: "2행. 1행의 3배를 빼면 x가 없어지고 −7y = −14가 남습니다. 수평선 y = 2입니다.", facts: s => [['row', `[${M.rowsAt(P('rows', s))[1].map(x => g(x, 2)).join(', ')}]`], ['step', M.rowStage(P('rows', s))]] },
  rSol: { text: "해. 행연산은 각각 한 행을 행들의 결합으로 바꾸며, (1, 2)가 만족하는 방정식들의 모든 결합은 (1, 2)도 만족합니다.", facts: () => [['x', '1'], ['y', '2']] },
  // 1.3
  vCols: { text: "계수행렬의 열 a₁ = ⟨1, 3⟩과 a₂ = ⟨2, −1⟩: x의 계수와 y의 계수.", facts: () => [['a₁', vec(M.A1)], ['a₂', vec(M.A2)]] },
  vX1: { text: "a₁의 x₁배. x₁이 커지면 a₁을 지나는 직선을 따라 미끄러집니다.", facts: s => [['x₁', g(M.wts(P('cols', s))[0], 2)], ['x₁a₁', vec(M.scale(M.wts(P('cols', s))[0], M.A1).map(v => +v.toFixed(2)))]] },
  vX2: { text: "x₁a₁이 끝나는 곳에서 시작하는 a₂의 x₂배. x₁ = 1, x₂ = 2일 때 둘이 합쳐 b에 도달합니다.", facts: s => [['x₂', g(M.wts(P('cols', s))[1], 2)], ['x₂a₂', vec(M.scale(M.wts(P('cols', s))[1], M.A2).map(v => +v.toFixed(2)))]] },
  vB: { text: "벡터로 나타낸 우변 b = ⟨5, 1⟩.", facts: () => [["1·a₁ + 2·a₂", vec(M.add(M.A1, M.scale(2, M.A2)))]] },
  // 1.4
  sPlane: { text: "a₁과 a₂의 모든 결합. 두 열이 모두 x₃ = x₁ + x₂를 만족하므로 각 점도 그렇습니다. 원점(두 계수가 모두 0)을 지납니다.", facts: () => [['equation', "x₃ = x₁ + x₂"], ['dimension', '2']] },
  sVecs: { text: "두 열. 어느 쪽도 상대의 배수가 아니므로 함께 직선이 아니라 평면을 생성합니다.", facts: () => [['a₁', vec(M.S1)], ['a₂', vec(M.S2)]] },
  sComb: { text: "s와 t가 움직이는 결합 s·a₁ + t·a₂. 계수가 어떻게 변해도 끝점은 평면 위에 머뭅니다.", facts: s => { const [a, b] = M.comb(P('span', s)); return [['s', g(a, 2)], ['t', g(b, 2)], ['sum', vec(M.add(M.scale(a, M.S1), M.scale(b, M.S2)).map(v => +v.toFixed(2)))]]; } },
  sIn: { text: "⟨1, 1, 2⟩ = a₁ + a₂. 생성공간에 있으므로 Ax = b는 해 x = ⟨1, 1⟩을 갖습니다.", facts: () => [["x₁ + x₂", '2'], ['x₃', '2']] },
  sOut: { text: "⟨1, 1, 0⟩은 평면 밖에 있습니다. 바로 위에서 평면의 높이는 2이고, 그곳에 ⟨1, 1, 2⟩가 있으며, 이 벡터의 높이는 0입니다. 어떤 계수로도 도달할 수 없습니다.", facts: () => [["x₁ + x₂", '2'], ['x₃', '0']] },
  // 1.5
  xHom: { text: "x₁ + 2x₂ = 0의 해: 방향 v = ⟨−2, 1⟩을 따라 원점을 지나는 직선.", facts: () => [['v', vec(M.NULLV)], ['through', '(0, 0)']] },
  xSol: { text: "x₁ + 2x₂ = 4의 해: 같은 방향으로 p를 지납니다. 동차 직선과 평행하고 원점을 지나지 않습니다.", facts: s => [['x', at(M.solAt(M.tSol(P('sols', s))))], ["x₁ + 2x₂", '4']] },
  xP: { text: "특수해 하나, p = ⟨2, 1⟩. 다른 어떤 것을 써도 됩니다. ⟨4, 0⟩도 같은 직선을 줍니다.", facts: () => [['p', vec(M.PART)]] },
  xT: { text: "동차방정식의 해 t·v를 원점에서, 그리고 p에서 다시 그린 것.", facts: s => [['t', g(M.tSol(P('sols', s)), 2)], ['t·v', at(M.homAt(M.tSol(P('sols', s))))]] },
  // 1.6
  iVecs: { text: "R²의 세 벡터. 각각 성분이 둘뿐이므로 피벗은 최대 둘이며, 반드시 종속입니다.", facts: () => [['v₁', vec(M.V1)], ['v₂', vec(M.V2)], ['v₃', vec(M.V3)]] },
  iL1: { text: "첫 구간, v₁에 계수 1.", facts: () => [['weight', '1']] },
  iL2: { text: "둘째 구간, v₁의 끝에서 v₂에 계수 1. 함께 ⟨3, 3⟩ = v₃에 도달합니다.", facts: () => [['weight', '1'], ["지금까지", vec(M.V3)]] },
  iL3: { text: "v₃에 계수 −1을 주면 경로가 제자리로 돌아옵니다. v₁ + v₂ − v₃ = 0, 종속 관계입니다.", facts: () => [['weight', '−1'], ['total', '⟨0, 0⟩']] },
};
